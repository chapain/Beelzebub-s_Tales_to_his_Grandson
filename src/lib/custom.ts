import type { CustomChapter } from '../types';

/**
 * Imported chapters can be large (a long chapter is well over 100 KB), so they
 * live in IndexedDB rather than localStorage. Everything stays on this device.
 */

const DB_NAME = 'all-and-everything';
const STORE = 'custom-chapters';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) {
        req.result.createObjectStore(STORE, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Could not open local storage.'));
  });
}

function tx<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const t = db.transaction(STORE, mode);
        const req = run(t.objectStore(STORE));
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error ?? new Error('Storage request failed.'));
        t.oncomplete = () => db.close();
      }),
  );
}

export const customKey = (book: string, n: number) => `${book}:${n}`;

export async function listCustom(): Promise<CustomChapter[]> {
  const all = await tx<CustomChapter[]>('readonly', (s) => s.getAll());
  return all.sort((a, b) => a.book.localeCompare(b.book) || a.n - b.n);
}

export function getCustom(key: string): Promise<CustomChapter | undefined> {
  return tx<CustomChapter | undefined>('readonly', (s) => s.get(key));
}

export function putCustom(chapter: CustomChapter): Promise<IDBValidKey> {
  return tx('readwrite', (s) => s.put(chapter));
}

export function deleteCustom(key: string): Promise<undefined> {
  return tx('readwrite', (s) => s.delete(key));
}
