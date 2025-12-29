import { HistoryItem } from '../types';

const DB_NAME = 'DMP_AI_DB';
const DB_VERSION = 4; // Upgraded for Library Store
const HISTORY_STORE = 'history';
const LIBRARY_STORE = 'library';

export const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(HISTORY_STORE)) {
        db.createObjectStore(HISTORY_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(LIBRARY_STORE)) {
        db.createObjectStore(LIBRARY_STORE, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const initStoragePersistence = async () => {
  if (navigator.storage && navigator.storage.persist) {
    const isPersisted = await navigator.storage.persisted();
    if (!isPersisted) {
      const granted = await navigator.storage.persist();
      console.log(`Storage persistence granted: ${granted}`);
    } else {
      console.log('Storage is already persistent.');
    }
  }
};

// Generic helper
const performTransaction = (storeName: string, mode: IDBTransactionMode, callback: (store: IDBObjectStore) => IDBRequest | void): Promise<any> => {
    return new Promise(async (resolve, reject) => {
        try {
            const db = await openDB();
            const tx = db.transaction(storeName, mode);
            const store = tx.objectStore(storeName);
            const request = callback(store);
            
            if (request) {
                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            } else {
                tx.oncomplete = () => resolve(undefined);
                tx.onerror = () => reject(tx.error);
            }
        } catch (error) {
            reject(error);
        }
    });
};

// --- HISTORY OPERATIONS ---

export const saveHistory = (item: HistoryItem): Promise<void> => {
    return performTransaction(HISTORY_STORE, 'readwrite', (store) => store.put(item));
};

export const getHistory = (): Promise<HistoryItem[]> => {
    return performTransaction(HISTORY_STORE, 'readonly', (store) => store.getAll()).then((items: HistoryItem[]) => {
        return items.sort((a, b) => b.timestamp - a.timestamp);
    });
};

export const deleteHistoryItem = (id: string): Promise<void> => {
    return performTransaction(HISTORY_STORE, 'readwrite', (store) => store.delete(id));
};

// --- LIBRARY OPERATIONS ---

export const saveToLibrary = (item: HistoryItem): Promise<void> => {
    // We reuse HistoryItem type for Library items as they have the same structure
    const libraryItem = { ...item, timestamp: Date.now() }; 
    return performTransaction(LIBRARY_STORE, 'readwrite', (store) => store.put(libraryItem));
};

export const getLibrary = (): Promise<HistoryItem[]> => {
    return performTransaction(LIBRARY_STORE, 'readonly', (store) => store.getAll()).then((items: HistoryItem[]) => {
        return items.sort((a, b) => b.timestamp - a.timestamp);
    });
};

export const deleteFromLibrary = (id: string): Promise<void> => {
    return performTransaction(LIBRARY_STORE, 'readwrite', (store) => store.delete(id));
};
