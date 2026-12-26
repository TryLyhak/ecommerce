// Reads and writes the browser's storage safely.
// Some browsers block storage ("block all cookies"), and then even touching localStorage throws
// an error. It can also be full. In both cases the value is kept in memory instead, so the shop
// still works until the page is reloaded or closed.
// Never print a value from here: one of them is the sign-in token.

// 'local' = localStorage (stays), 'session' = sessionStorage (gone when the tab is closed)
export type StorageArea = 'local' | 'session';

// The values the browser refused to save
const memory: Record<StorageArea, Map<string, string>> = { local: new Map(), session: new Map() };

// This line throws when storage is blocked, so it is only called inside try/catch
function browserStorage(area: StorageArea): Storage {
  return area === 'local' ? window.localStorage : window.sessionStorage;
}

export function readStored(key: string, area: StorageArea = 'local'): string | null {
  // A value in memory is newer than the saved one (saving it did not work)
  const kept = memory[area].get(key);
  if (kept !== undefined) {
    return kept;
  }
  try {
    return browserStorage(area).getItem(key);
  } catch {
    return null; // blocked: nothing was saved
  }
}

export function writeStored(key: string, value: string, area: StorageArea = 'local'): void {
  try {
    browserStorage(area).setItem(key, value);
    memory[area].delete(key); // saved: the copy in memory is not needed any more
  } catch {
    memory[area].set(key, value);
  }
}

export function removeStored(key: string, area: StorageArea = 'local'): void {
  memory[area].delete(key);
  try {
    browserStorage(area).removeItem(key);
  } catch {
    // blocked: there is nothing to remove
  }
}

// Signing out: forget everything that was kept in memory
export function clearMemoryFallback(): void {
  memory.local.clear();
  memory.session.clear();
}
