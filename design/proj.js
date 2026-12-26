// قسم «تصميم»: حفظ المشاريع على الجهاز. قاعدة خاصة فيها، ما لها دخل بقاعدة الخطوط (kash_design)
let dbP = null;
const db = () => dbP || (dbP = new Promise((ok, no) => { const r = indexedDB.open('kash_design_projects', 1); r.onupgradeneeded = () => { r.result.createObjectStore('proj', {keyPath:'id'}); r.result.createObjectStore('media', {keyPath:'id'}); };
  r.onsuccess = () => { r.result.onclose = () => dbP = null; ok(r.result); }; r.onerror = () => { dbP = null; no(r.error); }; }));
const rq = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function tx(mode, fn){ const t = (await db()).transaction(['proj', 'media'], mode), end = new Promise((ok, no) => { t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); }); const out = await fn(t.objectStore('proj'), t.objectStore('media')); await end; return out; }
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
// المشروع وصوره ينحفظون بعملية وحدة: يا كلهم يا ولا شي
export const save = (rec, media) => tx('readwrite', (p, m) => { media.forEach(x => m.put(x)); p.put(rec); });
export const get = id => tx('readonly', p => rq(p.get(id)));
export const media = id => tx('readonly', (p, m) => rq(m.get(id)));
export const list = async () => (await tx('readonly', p => rq(p.getAll()))).sort((a, b) => b.updated - a.updated);
export const patch = (id, o) => tx('readwrite', async p => { const r = await rq(p.get(id)); if(r) p.put(Object.assign(r, o)); });
export const dup = id => tx('readwrite', async p => { const r = await rq(p.get(id)); if(r) p.put({...r, id:uid(), name:r.name + ' 2', auto:false, created:Date.now(), updated:Date.now()}); });
const sweep = async (p, m) => { const use = new Set((await rq(p.getAll())).flatMap(r => [r.base, ...Object.values(r.ims)])); (await rq(m.getAllKeys())).forEach(k => use.has(k) || m.delete(k)); };
export const del = id => tx('readwrite', async (p, m) => { await rq(p.delete(id)); await sweep(p, m); });
export const clean = () => tx('readwrite', sweep);
