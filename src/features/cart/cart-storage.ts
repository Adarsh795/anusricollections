import {
  type CartLine,
  readLine,
  sameLine,
} from "./cart-validation";

const itemKeyPrefix = "anusri:cart:v1:";
const listeners = new Set<() => void>();

// Preserve the original saved value across repeated failed edits.
interface PendingChange {
  base: CartLine | undefined;
  line: CartLine | undefined;
}
const pendingChanges = new Map<string, PendingChange>();
let snapshot: ReadonlyMap<string, CartLine> | undefined;

function updateLine(items: Map<string, CartLine>, id: string, line: CartLine | undefined) {
  if (line) items.set(id, line);
  else items.delete(id);
}

function readStorage(): ReadonlyMap<string, CartLine> {
  const items = new Map<string, CartLine>();
  try {
    const storage = window.localStorage;
    for (let index = 0; index < storage.length; index++) {
      const key = storage.key(index);
      if (key?.startsWith(itemKeyPrefix)) {
        const id = key.slice(itemKeyPrefix.length);
        updateLine(items, id, readLine(storage.getItem(key), id));
      }
    }
  } catch {
    if (snapshot) return snapshot;
  }

  for (const [id, { line }] of pendingChanges) updateLine(items, id, line);
  if (!snapshot || snapshot.size !== items.size) return items;
  for (const [id, line] of items) {
    if (!sameLine(line, snapshot.get(id))) return items;
  }
  return snapshot;
}

export function getSnapshot() {
  return (snapshot ??= readStorage());
}

function publish(next: ReadonlyMap<string, CartLine>) {
  if (snapshot === next) return;
  snapshot = next;
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  if (event.key === null) {
    publish(readStorage());
  } else if (event.key.startsWith(itemKeyPrefix)) {
    const id = event.key.slice(itemKeyPrefix.length);
    syncLine(id, currentLine(id));
  }
}

export function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    window.addEventListener("storage", handleStorage);
    snapshot = readStorage();
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorage);
      snapshot = undefined;
    }
  };
}

const counts = new WeakMap<ReadonlyMap<string, CartLine>, number>();

export function getItemCount() {
  const items = getSnapshot();
  const cached = counts.get(items);
  if (cached !== undefined) return cached;
  let count = 0;
  for (const { quantity } of items.values()) count += quantity;
  counts.set(items, count);
  return count;
}

export function hasUnsavedChanges() {
  return pendingChanges.size > 0;
}

export function currentLine(id: string) {
  const items = getSnapshot();
  if (pendingChanges.has(id)) return items.get(id);
  try {
    // A write in another tab can precede delivery of its storage event.
    return readLine(window.localStorage.getItem(itemKeyPrefix + id), id);
  } catch {
    return items.get(id);
  }
}

function persistLine(id: string, line: CartLine | undefined, pending?: PendingChange) {
  const key = itemKeyPrefix + id;
  if (pending) {
    const saved = readLine(window.localStorage.getItem(key), id);
    if (!sameLine(saved, pending.base)) return saved;
  }
  if (line) {
    window.localStorage.setItem(key, JSON.stringify(line));
  } else {
    window.localStorage.removeItem(key);
  }
  return line;
}

export function setLine(id: string, line: CartLine | undefined, base: CartLine | undefined) {
  const pending = pendingChanges.get(id);
  const hadUnsavedChanges = hasUnsavedChanges();
  try {
    line = persistLine(id, line, pending);
    pendingChanges.delete(id);
  } catch {
    pendingChanges.set(id, { base: pending ? pending.base : base, line });
  }
  syncLine(id, line, hadUnsavedChanges !== hasUnsavedChanges());
}

export function retryCartChanges() {
  for (const [id, { line, base }] of pendingChanges) setLine(id, line, base);
  return pendingChanges.size === 0;
}

export function syncLine(id: string, line: CartLine | undefined, persistenceChanged = false) {
  const items = getSnapshot();
  if (sameLine(items.get(id), line)) {
    if (persistenceChanged) listeners.forEach((listener) => listener());
    return;
  }
  const next = new Map(items);
  updateLine(next, id, line);
  publish(next);
}
