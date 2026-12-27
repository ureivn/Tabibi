// Tabibi の保存先：この端末の中（IndexedDB）。サーバーには何も送らない。
// 試作（Claude上）と同じ形の db / assets を用意して、アプリ本体をそのまま使えるようにしている。
(() => {
  'use strict';
  const NAME = 'tabibi', VERSION = 1;
  let opening = null;

  function open() {
    if (!opening) {
      opening = new Promise((resolve, reject) => {
        if (!('indexedDB' in window)) return reject(new Error('IndexedDB なし'));
        const req = indexedDB.open(NAME, VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('docs')) db.createObjectStore('docs');
          if (!db.objectStoreNames.contains('blobs')) db.createObjectStore('blobs');
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    return opening;
  }

  // 1回の読み書き（成功したら結果を返す）
  function run(store, mode, fn) {
    return open().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(store, mode);
      let result;
      const req = fn(tx.objectStore(store));
      if (req) req.onsuccess = () => { result = req.result; };
      tx.oncomplete = () => resolve(result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    }));
  }

  // ---- 写真・動画 ----
  const urls = new Map(); // asset id → 表示用の一時URL
  // iPhoneのSafariは、選んだファイルをそのまま保存すると失敗することがあるので、
  // 8MBずつのデータに分けて保存し、表示するときにつなぎ直す
  const CHUNK = 8 * 1024 * 1024;
  async function ensureUrl(id) {
    if (urls.has(id)) return;
    const v = await run('blobs', 'readonly', s => s.get(id));
    if (!v) return;
    if (v instanceof Blob) { urls.set(id, URL.createObjectURL(v)); return; }
    if (v && v.chunks) {
      const parts = [];
      for (let i = 0; i < v.chunks; i++) parts.push(await run('blobs', 'readonly', s => s.get(id + ':' + i)));
      if (parts.some(p => !p)) return;
      urls.set(id, URL.createObjectURL(new Blob(parts, { type: v.type || '' })));
    }
  }
  const assets = {
    async upload(file, type) {
      const id = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)).replace(/-/g, '');
      const n = Math.max(1, Math.ceil(file.size / CHUNK));
      try {
        for (let i = 0; i < n; i++) {
          const buf = await file.slice(i * CHUNK, (i + 1) * CHUNK).arrayBuffer();
          await run('blobs', 'readwrite', s => s.put(buf, id + ':' + i));
        }
        await run('blobs', 'readwrite', s => s.put({ chunks: n, type: type || file.type || '', size: file.size }, id));
      } catch (e) {
        for (let i = 0; i < n; i++) await run('blobs', 'readwrite', s => s.delete(id + ':' + i)).catch(() => {});
        throw e;
      }
      await ensureUrl(id);
      return { id };
    },
    // 書き出し用：保存している写真・動画を1つのデータに戻して返す
    async blob(id) {
      const v = await run('blobs', 'readonly', s => s.get(id));
      if (!v) return null;
      if (v instanceof Blob) return v;
      const parts = [];
      for (let i = 0; i < (v.chunks || 0); i++) { const p = await run('blobs', 'readonly', s => s.get(id + ':' + i)); if (!p) return null; parts.push(p); }
      return new Blob(parts, { type: v.type || '' });
    },
    async delete(id) {
      const v = await run('blobs', 'readonly', s => s.get(id)).catch(() => null);
      if (v && v.chunks) for (let i = 0; i < v.chunks; i++) await run('blobs', 'readwrite', s => s.delete(id + ':' + i));
      await run('blobs', 'readwrite', s => s.delete(id));
      const u = urls.get(id);
      if (u) { URL.revokeObjectURL(u); urls.delete(id); }
    }
  };

  // ---- 予定・持ち物・記録 ----
  const listeners = new Map(); // コレクション名 → 変化を知らせる先
  const colOf = path => path.includes('/') ? path.split('/')[0] : '';

  async function list(col) {
    const range = IDBKeyRange.bound(col + '/', col + '/\uffff');
    const [keys, vals] = await Promise.all([
      run('docs', 'readonly', s => s.getAllKeys(range)),
      run('docs', 'readonly', s => s.getAll(range))
    ]);
    return keys.map((k, i) => ({ id: k.slice(col.length + 1), v: vals[i] }));
  }
  async function notify(col) {
    const set = listeners.get(col);
    if (!set || !set.size) return;
    const rows = await list(col);
    await Promise.all(rows.map(r => r.v && r.v.asset ? ensureUrl(r.v.asset).catch(() => {}) : null));
    const snap = { docs: rows.map(r => ({ id: r.id, data: () => r.v })) };
    set.forEach(fn => { try { fn.ok(snap); } catch (e) { /* 表示側の失敗は無視 */ } });
  }

  const db = {
    doc(path) {
      return {
        async get() {
          const v = await run('docs', 'readonly', s => s.get(path));
          return { exists: v !== undefined, data: () => v };
        },
        async set(value) {
          await run('docs', 'readwrite', s => s.put(value, path));
          notify(colOf(path));
        },
        async update(patch) {
          const cur = await run('docs', 'readonly', s => s.get(path));
          if (cur === undefined) throw new Error('見つかりません');
          await run('docs', 'readwrite', s => s.put(Object.assign({}, cur, patch), path));
          notify(colOf(path));
        },
        async delete() {
          await run('docs', 'readwrite', s => s.delete(path));
          notify(colOf(path));
        }
      };
    },
    collection(col) {
      return {
        onSnapshot(ok, fail) {
          if (!listeners.has(col)) listeners.set(col, new Set());
          const entry = { ok };
          listeners.get(col).add(entry);
          list(col).then(() => notify(col)).catch(e => fail && fail(e));
          return () => listeners.get(col).delete(entry);
        }
      };
    }
  };

  window.TabiStore = {
    ready: open().then(() => ({ db, assets })).catch(() => null),
    url: id => urls.get(id) || '',
    ensure: id => ensureUrl(id).catch(() => {})
  };
})();
