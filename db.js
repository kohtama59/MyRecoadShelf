// IndexedDB persistence layer. DB name, version, store names and key paths are
// names and key paths remain unchanged. Version 4 rechecks/repairs the shelfId index without clearing records.
const DB_NAME = "MyRecordShelfDB";
const DB_VERSION = 4;
const STORE_SHELVES = "shelves";
const STORE_ITEMS = "items";

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("このブラウザではIndexedDBを利用できません。通常のブラウズモードで開いてください。"));
      return;
    }

    let settled = false;
    let blockedTimer = null;
    const finishError = (error) => {
      if (settled) return;
      settled = true;
      if (blockedTimer) clearTimeout(blockedTimer);
      reject(error);
    };

    let request;
    try {
      request = indexedDB.open(DB_NAME, DB_VERSION);
    } catch (error) {
      finishError(error);
      return;
    }

    request.onblocked = () => {
      console.warn("IndexedDB open is blocked by another tab.");
      if (!blockedTimer) {
        blockedTimer = setTimeout(() => {
          finishError(new Error("別のタブがデータベースを使用中のため、読み込みが待機しています。他のMy Record Shelfタブを閉じて再試行してください。"));
        }, 10000);
      }
    };
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_SHELVES)) {
        db.createObjectStore(STORE_SHELVES, { keyPath: "id" });
      }
      let itemStore;
      if (!db.objectStoreNames.contains(STORE_ITEMS)) {
        itemStore = db.createObjectStore(STORE_ITEMS, { keyPath: "id" });
      } else {
        itemStore = event.target.transaction.objectStore(STORE_ITEMS);
      }
      if (!itemStore.indexNames.contains("shelfId")) {
        itemStore.createIndex("shelfId", "shelfId", { unique: false });
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      if (settled) {
        db.close();
        return;
      }
      settled = true;
      if (blockedTimer) clearTimeout(blockedTimer);
      db.onversionchange = () => db.close();
      resolve(db);
    };
    request.onerror = () => finishError(request.error || new Error("ローカルデータベースを開けませんでした。"));
  });
}

function runTransaction(storeNames, mode, operation) {
  return openDatabase().then((db) => new Promise((resolve, reject) => {
    let tx;
    const state = { value: undefined };
    let settled = false;
    const finish = (error) => {
      if (settled) return;
      settled = true;
      db.close();
      if (error) reject(error);
      else resolve(state.value);
    };

    try {
      tx = db.transaction(storeNames, mode);
      operation(tx, state);
    } catch (error) {
      try { tx?.abort(); } catch { /* transaction may already be inactive */ }
      db.close();
      reject(error);
      return;
    }

    tx.oncomplete = () => finish(null);
    tx.onerror = () => finish(tx.error || new Error("IndexedDB transaction failed."));
    tx.onabort = () => finish(tx.error || new Error("IndexedDB transaction was aborted."));
  }));
}

async function dbGetAll(storeName) {
  return runTransaction(storeName, "readonly", (tx, state) => {
    const request = tx.objectStore(storeName).getAll();
    request.onsuccess = () => { state.value = request.result || []; };
  });
}

async function dbGet(storeName, key) {
  return runTransaction(storeName, "readonly", (tx, state) => {
    const request = tx.objectStore(storeName).get(key);
    request.onsuccess = () => { state.value = request.result || null; };
  });
}

async function dbPut(storeName, value) {
  return runTransaction(storeName, "readwrite", (tx, state) => {
    const request = tx.objectStore(storeName).put(value);
    request.onsuccess = () => { state.value = request.result; };
  });
}

async function dbPutMany(storeName, values) {
  if (!Array.isArray(values)) throw new TypeError("dbPutMany expects an array.");
  return runTransaction(storeName, "readwrite", (tx) => {
    const store = tx.objectStore(storeName);
    values.forEach((value) => store.put(value));
    return undefined;
  });
}

async function dbWriteBatch(shelfRecords = [], itemRecords = []) {
  return runTransaction([STORE_SHELVES, STORE_ITEMS], "readwrite", (tx) => {
    const shelfStore = tx.objectStore(STORE_SHELVES);
    const itemStore = tx.objectStore(STORE_ITEMS);
    shelfRecords.forEach((record) => shelfStore.put(record));
    itemRecords.forEach((record) => itemStore.put(record));
    return undefined;
  });
}

// Replaces both stores in one atomic transaction. If any write fails, IndexedDB
// rolls the transaction back and the user's previous collection stays intact.
async function dbReplaceAll(shelfRecords, itemRecords) {
  if (!Array.isArray(shelfRecords) || !Array.isArray(itemRecords)) {
    throw new TypeError("dbReplaceAll expects arrays.");
  }
  return runTransaction([STORE_SHELVES, STORE_ITEMS], "readwrite", (tx) => {
    const shelfStore = tx.objectStore(STORE_SHELVES);
    const itemStore = tx.objectStore(STORE_ITEMS);
    shelfStore.clear();
    itemStore.clear();
    shelfRecords.forEach((record) => shelfStore.put(record));
    itemRecords.forEach((record) => itemStore.put(record));
    return undefined;
  });
}

async function dbClearStore(storeName) {
  return runTransaction(storeName, "readwrite", (tx) => {
    tx.objectStore(storeName).clear();
    return undefined;
  });
}

async function dbDelete(storeName, key) {
  return runTransaction(storeName, "readwrite", (tx) => {
    tx.objectStore(storeName).delete(key);
    return undefined;
  });
}

async function dbDeleteShelfWithItems(shelfId) {
  return runTransaction([STORE_SHELVES, STORE_ITEMS], "readwrite", (tx) => {
    const itemStore = tx.objectStore(STORE_ITEMS);
    const index = itemStore.index("shelfId");
    const request = index.openCursor(IDBKeyRange.only(shelfId));
    request.onsuccess = () => {
      const cursor = request.result;
      if (cursor) {
        cursor.delete();
        cursor.continue();
      }
    };
    tx.objectStore(STORE_SHELVES).delete(shelfId);
    return undefined;
  });
}

async function dbGetItemsByShelf(shelfId) {
  return runTransaction(STORE_ITEMS, "readonly", (tx, state) => {
    const request = tx.objectStore(STORE_ITEMS).index("shelfId").getAll(shelfId);
    request.onsuccess = () => {
      const list = request.result || [];
      list.sort((a, b) => {
        const orderA = typeof a.order === "number" ? a.order : Number.MAX_SAFE_INTEGER;
        const orderB = typeof b.order === "number" ? b.order : Number.MAX_SAFE_INTEGER;
        if (orderA !== orderB) return orderA - orderB;
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
      state.value = list;
    };
  });
}
