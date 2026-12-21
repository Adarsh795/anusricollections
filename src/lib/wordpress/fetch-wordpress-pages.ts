import {
  fetchWordPressJson,
  readPaginationHeader,
} from "./fetch-wordpress-json";

const PAGE_CONCURRENCY = 3;

export async function fetchWordPressPages<T>(
  url: URL,
  parse: (data: unknown) => readonly T[],
  {
    label,
    signal,
    maxPages = 20,
    timeoutMs,
    cache,
  }: {
    signal?: AbortSignal;
    label: string;
    maxPages?: number;
    timeoutMs?: number;
    cache?: RequestCache;
  },
): Promise<T[]> {
  if (!Number.isSafeInteger(maxPages) || maxPages < 1)
    throw new RangeError("Invalid maxPages");
  const controller = new AbortController();

  async function fetchPage(page: number) {
    const pageUrl = new URL(url);
    pageUrl.searchParams.set("page", String(page));

    const { data, headers } = await fetchWordPressJson(pageUrl, {
      label,
      timeoutMs,
      cache,
      parse,
      signal: signal
        ? AbortSignal.any([controller.signal, signal])
        : controller.signal,
    });
    return { items: data, headers };
  }

  try {
    const { items, headers } = await fetchPage(1);
    const totalPages = readPaginationHeader(headers, "X-WP-TotalPages");
    if (totalPages > maxPages) {
      throw new Error(`Invalid pagination for ${label}`);
    }

    const allItems = [...items];
    for (let start = 2; start <= totalPages; start += PAGE_CONCURRENCY) {
      const length = Math.min(PAGE_CONCURRENCY, totalPages - start + 1);
      const pages = await Promise.all(
        Array.from({ length }, (_, i) => fetchPage(start + i)),
      );
      for (const page of pages) allItems.push(...page.items);
    }
    return allItems;
  } catch (error) {
    controller.abort();
    throw error;
  }
}
