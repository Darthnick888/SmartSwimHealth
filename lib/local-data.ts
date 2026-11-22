export type LocalStoreName = "pain_entries" | "recovery_entries";

type LocalRecord<T> = {
  ownerKey: string;
  entries: T[];
};

const DATABASE_NAME = "smart-swim-health";
const DATABASE_VERSION = 1;
const FALLBACK_PREFIX = "smart-swim-health";

function fallbackStorageKey(store: LocalStoreName, ownerKey: string): string {
  return `${FALLBACK_PREFIX}:${store}:${ownerKey}`;
}

export function getLocalStorageKey(store: LocalStoreName, ownerKey: string): string {
  return fallbackStorageKey(store, ownerKey);
}

function getFallbackEntries<T>(store: LocalStoreName, ownerKey: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const value = window.localStorage.getItem(fallbackStorageKey(store, ownerKey));
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFallbackEntries<T>(store: LocalStoreName, ownerKey: string, entries: T[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(fallbackStorageKey(store, ownerKey), JSON.stringify(entries));
  } catch {
    // Storage can be disabled or full. The in-memory page state still works.
  }
}

function openDatabase(): Promise<IDBDatabase> | null {
  if (typeof window === "undefined" || !window.indexedDB) return null;

  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains("entries")) {
        request.result.createObjectStore("entries", { keyPath: "ownerKey" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadLocalEntries<T>(store: LocalStoreName, ownerKey: string): Promise<T[]> {
  try {
    const database = await openDatabase();
    if (!database) return getFallbackEntries<T>(store, ownerKey);

    return await new Promise<T[]>((resolve, reject) => {
      const request = database.transaction("entries", "readonly").objectStore("entries").get(`${store}:${ownerKey}`);
      request.onsuccess = () => {
        const record = request.result as LocalRecord<T> | undefined;
        resolve(record?.entries ?? []);
      };
      request.onerror = () => reject(request.error);
    });
  } catch {
    return getFallbackEntries<T>(store, ownerKey);
  }
}

export async function saveLocalEntries<T>(store: LocalStoreName, ownerKey: string, entries: T[]): Promise<void> {
  try {
    const database = await openDatabase();
    if (!database) {
      saveFallbackEntries(store, ownerKey, entries);
      return;
    }

    await new Promise<void>((resolve, reject) => {
      const request = database
        .transaction("entries", "readwrite")
        .objectStore("entries")
        .put({ ownerKey: `${store}:${ownerKey}`, entries } satisfies LocalRecord<T>);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch {
    saveFallbackEntries(store, ownerKey, entries);
  }
}

export async function clearLocalEntries(store: LocalStoreName, ownerKey: string): Promise<void> {
  try {
    const database = await openDatabase();
    if (!database) {
      if (typeof window !== "undefined") window.localStorage.removeItem(fallbackStorageKey(store, ownerKey));
      return;
    }

    await new Promise<void>((resolve, reject) => {
      const request = database.transaction("entries", "readwrite").objectStore("entries").delete(`${store}:${ownerKey}`);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch {
    if (typeof window !== "undefined") window.localStorage.removeItem(fallbackStorageKey(store, ownerKey));
  }
}

export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (typeof navigator === "undefined" || !navigator.storage?.persist) return false;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

export function mergeLocalEntries<T extends { id: string }>(remoteEntries: T[], localEntries: T[]): T[] {
  const seen = new Set<string>();
  return [...remoteEntries, ...localEntries].filter((entry) => {
    if (seen.has(entry.id)) return false;
    seen.add(entry.id);
    return true;
  });
}
