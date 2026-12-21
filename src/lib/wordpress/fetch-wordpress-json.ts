export class NetworkError extends Error {}
export class WordPressHttpError extends Error {
  constructor(
    label: string,
    readonly status: number,
    readonly retryAfter: string | null,
    readonly code?: string,
  ) {
    super(`${label} request failed: ${status}`);
    this.name = "WordPressHttpError";
  }
}

export function readPaginationHeader(headers: Headers, name: string) {
  const raw = headers.get(name);
  const value = Number(raw);
  if (!raw || !/^\d+$/.test(raw) || !Number.isSafeInteger(value)) {
    throw new Error(`Invalid WordPress pagination header: ${name}`);
  }
  return value;
}

type RequestOptions = {
  label: string;
  cache?: RequestCache;
  signal?: AbortSignal;
  timeoutMs?: number;
};

function retryAfter(error: unknown) {
  if (!(error instanceof WordPressHttpError) || !error.retryAfter) return 0;
  const value = error.retryAfter;
  return Math.max(
    0,
    (/^\d+$/.test(value)
      ? Number(value) * 1000
      : Date.parse(value) - Date.now()) || 0,
  );
}
function retry(count: number, error: unknown) {
  if (count >= 2 || retryAfter(error) > 30000) return false;
  if (error instanceof WordPressHttpError)
    return [408, 429, 500, 502, 503, 504].includes(error.status);
  return (
    error instanceof NetworkError ||
    (error instanceof Error && error.name === "TimeoutError")
  );
}

function wait(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    signal?.throwIfAborted();
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", cancel);
      resolve();
    }, ms);
    function cancel() {
      clearTimeout(timer);
      reject(signal?.reason);
    }
    signal?.addEventListener("abort", cancel, { once: true });
  });
}

export async function fetchWordPressJson<T = unknown>(
  url: URL,
  options: RequestOptions & { parse: (data: unknown) => T },
): Promise<{ data: T; headers: Headers }>;
export async function fetchWordPressJson(
  url: URL,
  options: RequestOptions,
): Promise<{ data: unknown; headers: Headers }>;
export async function fetchWordPressJson(
  url: URL,
  options: RequestOptions & { parse?: (data: unknown) => unknown },
) {
  for (let attempt = 0; ; attempt++) {
    options.signal?.throwIfAborted();
    try {
      const { data, headers } = await requestJson(url, options);
      options.signal?.throwIfAborted();
      return { data: options.parse ? options.parse(data) : data, headers };
    } catch (error) {
      options.signal?.throwIfAborted();
      if (!retry(attempt, error)) throw error;
      await wait(
        Math.max(retryAfter(error), 500 * 2 ** attempt),
        options.signal,
      );
    }
  }
}

async function requestJson(
  url: URL,
  { label, cache = "no-store", signal, timeoutMs = 12000 }: RequestOptions,
) {
  if (
    !Number.isInteger(timeoutMs) ||
    timeoutMs < 1 ||
    timeoutMs > 2_147_483_647
  ) {
    throw new RangeError("timeoutMs must be a positive 32-bit integer");
  }

  const timeout = AbortSignal.timeout(timeoutMs);
  const response = await fetch(url, {
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    cache,
  }).catch((error: unknown) => {
    signal?.throwIfAborted();
    timeout.throwIfAborted();
    if (error instanceof TypeError)
      throw new NetworkError("Unable to connect to WordPress", {
        cause: error,
      });
    throw error;
  });
  if (!response.ok) {
    let code: unknown;
    if (
      response.status === 400 ||
      response.status === 401 ||
      response.status === 403
    ) {
      code = (await response.json().catch(() => null))?.code;
    } else {
      await response.body?.cancel().catch(() => undefined);
    }
    throw new WordPressHttpError(
      label,
      response.status,
      response.headers.get("Retry-After"),
      typeof code === "string" ? code : undefined,
    );
  }
  const data: unknown = await response.json().catch((error: unknown) => {
    signal?.throwIfAborted();
    timeout.throwIfAborted();
    if (error instanceof TypeError)
      throw new NetworkError("WordPress response interrupted", {
        cause: error,
      });
    if (error instanceof SyntaxError) {
      throw new Error(`${label} returned a non-JSON response`, {
        cause: error,
      });
    }
    throw error;
  });
  return { data, headers: response.headers };
}
