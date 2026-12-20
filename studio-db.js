/* 소화 놀이터 통합 작품 저장소 (IndexedDB: sohwa-studio-works)
 * 색칠(color)·야광(glow)·스티커(sticker) 3개 창작 모드의 편집 가능한 작품을
 * 개수 제한 없이 실시간 자동 저장·복원·복사·이관합니다.
 */
(function () {
  const DB_NAME = 'sohwa-studio-works';
  const DB_VER = 1;
  const STORE = 'works';
  const LEGACY_COLOR_DB = 'sohwa-color-drafts';
  const LEGACY_COLOR_STORE = 'drafts';

  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(resolve => {
      try {
        if (!('indexedDB' in window)) return resolve(null);
        const req = indexedDB.open(DB_NAME, DB_VER);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE)) {
            const os = db.createObjectStore(STORE, { keyPath: 'id' });
            os.createIndex('scope', 'scope', { unique: false });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
    return dbPromise;
  }

  function scope() {
    try {
      const p = JSON.parse(localStorage.getItem('rp-profile') || '{}');
      return (p && p.name) ? p.name : 'default';
    } catch (e) { return 'default'; }
  }

  async function list(sc) {
    const db = await openDB();
    if (!db) return [];
    const target = sc || scope();
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).getAll();
        req.onsuccess = () => {
          const all = Array.isArray(req.result) ? req.result : [];
          const mine = all.filter(w => w && w.scope === target);
          mine.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
          resolve(mine);
        };
        req.onerror = () => resolve([]);
      } catch (e) { resolve([]); }
    });
  }

  async function get(id) {
    if (!id) return null;
    const db = await openDB();
    if (!db) return null;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  }

  async function put(work) {
    if (!work || !work.id) return false;
    const db = await openDB();
    if (!db) return false;
    const rec = Object.assign({}, work, {
      scope: work.scope || scope(),
      updatedAt: work.updatedAt || Date.now(),
    });
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put(rec);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (e) { resolve(false); }
    });
  }

  async function del(id) {
    if (!id) return false;
    const db = await openDB();
    if (!db) return false;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).delete(id);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (e) { resolve(false); }
    });
  }

  function deepClone(obj) {
    try { return structuredClone(obj); }
    catch (e) { return JSON.parse(JSON.stringify(obj)); }
  }

  async function duplicate(id) {
    const orig = await get(id);
    if (!orig) return null;
    const copy = deepClone(orig);
    const rand = Math.random().toString(36).slice(2, 6);
    copy.id = `${orig.mode}:${orig.scope}:${Date.now()}-${rand}`;
    copy.title = String(orig.title || '내 작품').replace(/ \(복사.*\)$/, '') + ' (복사)';
    copy.updatedAt = Date.now();
    const ok = await put(copy);
    return ok ? copy : null;
  }

  async function renameScope(oldScope, newScope) {
    if (!oldScope || !newScope || oldScope === newScope) return 0;
    const db = await openDB();
    if (!db) return 0;
    const items = await list(oldScope);
    if (!items.length) return 0;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE, 'readwrite');
        const os = tx.objectStore(STORE);
        for (const w of items) {
          const updated = Object.assign({}, w, { scope: newScope });
          os.put(updated);
        }
        tx.oncomplete = () => {
          ['color', 'glow', 'sticker'].forEach(m => {
            try {
              const oldK = `rp-last-work:${oldScope}:${m}`;
              const val = localStorage.getItem(oldK);
              if (val) {
                localStorage.setItem(`rp-last-work:${newScope}:${m}`, val);
                localStorage.removeItem(oldK);
              }
            } catch (e) {}
          });
          resolve(items.length);
        };
        tx.onerror = () => resolve(0);
      } catch (e) { resolve(0); }
    });
  }

  function getLastWorkId(sc, mode) {
    try { return localStorage.getItem(`rp-last-work:${sc || scope()}:${mode}`) || ''; }
    catch (e) { return ''; }
  }

  function setLastWorkId(sc, mode, id) {
    try {
      const k = `rp-last-work:${sc || scope()}:${mode}`;
      if (id) localStorage.setItem(k, id);
      else localStorage.removeItem(k);
    } catch (e) {}
  }

  function openLegacyColorDB() {
    return new Promise(resolve => {
      try {
        if (!('indexedDB' in window)) return resolve(null);
        // 기존 DB가 있을 때만 열고 싶지만 indexedDB.databases() 미지원 환경을 위해 versionCheck 안전 처리
        if (typeof indexedDB.databases === 'function') {
          indexedDB.databases().then(dbs => {
            const exists = (dbs || []).some(d => d && d.name === LEGACY_COLOR_DB);
            if (!exists) return resolve(null);
            const req = indexedDB.open(LEGACY_COLOR_DB, 1);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
          }).catch(() => resolve(null));
          return;
        }
        const req = indexedDB.open(LEGACY_COLOR_DB);
        req.onsuccess = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(LEGACY_COLOR_STORE)) {
            db.close();
            return resolve(null);
          }
          resolve(db);
        };
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  }

  async function migrateLegacyColorDrafts(sc, pages) {
    const target = sc || scope();
    try {
      const ldb = await openLegacyColorDB();
      if (!ldb) return 0;
      const entries = await new Promise(resolve => {
        try {
          if (!ldb.objectStoreNames.contains(LEGACY_COLOR_STORE)) return resolve([]);
          const tx = ldb.transaction(LEGACY_COLOR_STORE, 'readonly');
          const os = tx.objectStore(LEGACY_COLOR_STORE);
          const keysReq = os.getAllKeys();
          keysReq.onsuccess = () => {
            const keys = Array.isArray(keysReq.result) ? keysReq.result : [];
            const prefix = target + ':';
            const myKeys = keys.filter(k => typeof k === 'string' && k.startsWith(prefix));
            if (!myKeys.length) return resolve([]);
            const out = [];
            let left = myKeys.length;
            myKeys.forEach(k => {
              const gr = os.get(k);
              gr.onsuccess = () => {
                if (gr.result && gr.result.png) out.push({ key: k, pageId: k.slice(prefix.length), rec: gr.result });
                if (--left === 0) resolve(out);
              };
              gr.onerror = () => { if (--left === 0) resolve(out); };
            });
          };
          keysReq.onerror = () => resolve([]);
        } catch (e) { resolve([]); }
      });
      try { ldb.close(); } catch (e) {}

      let migrated = 0;
      const pageMap = Array.isArray(pages)
        ? new Map(pages.map(p => [p.id, p]))
        : null;

      for (const item of entries) {
        const newId = `color:${target}:${item.pageId}`;
        const existing = await get(newId);
        const pInfo = pageMap && pageMap.get(item.pageId);
        if (existing) {
          // index.html에서 제목 없이 이관된 레코드를 studio.html에서 실제 도안 이름으로 보강
          if (pInfo && (!existing.title || existing.title === item.pageId)) {
            existing.title = pInfo.name;
            await put(existing);
          }
          continue;
        }
        const title = item.pageId === '__blank__'
          ? '자유 도화지'
          : (pInfo ? pInfo.name : item.pageId);
        const ok = await put({
          id: newId,
          scope: target,
          mode: 'color',
          pageId: item.pageId,
          title,
          paintPng: item.rec.png,
          thumb: item.rec.png,
          updatedAt: item.rec.at || Date.now(),
        });
        if (ok) migrated++;
      }
      return migrated;
    } catch (e) { return 0; }
  }

  window.StudioDB = {
    scope,
    list,
    get,
    put,
    del,
    duplicate,
    renameScope,
    getLastWorkId,
    setLastWorkId,
    migrateLegacyColorDrafts,
  };
})();
