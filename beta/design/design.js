/* ================= قسم «تصميم»: كتابة فوق الصور (خطوط، لون، ظل، حد، فلاتر). كله داخل الجوال =================
   الملف ينطلب بس لما ينفتح القسم. الخط ينزل لما تختاره. الفلاتر حسابية (ctx.filter ما يشتغل بالآيفون) */
export default async function start(host, VER){
  let pj = null; // المشروع المفتوح
  const [FONTS, {LOOKS, GROUPS, process:gradePx, prep, seed, has, regist, unregist, drop, fxOf}, {default:home}, PJ, {gpu}, {tuner, tuned, tkey, neutral, autoWB, D0}, {default:logos}, {default:stickers}, {default:presets}] = await Promise.all([fetch('./design/fonts.json?v=' + VER).then(r => r.json()), import('./looks.js?v=' + VER), import('./home.js?v=' + VER), import('./proj.js?v=' + VER), import('./gpu.js?v=' + VER), import('./tune.js?v=' + VER), import('./logo.js?v=' + VER), import('./stickers.js?v=' + VER), import('./presets.js?v=' + VER)]);
  const I = {
    photo:'<path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"/>',
    undo:'<path d="M9 14l-4 -4l4 -4"/><path d="M5 10h11a4 4 0 1 1 0 8h-1"/>',
    eye:'<path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"/>', back:'<path d="M5 12l14 0"/><path d="M13 18l6 -6"/><path d="M13 6l6 6"/>',
    plus:'<path d="M12 5l0 14"/><path d="M5 12l14 0"/>', pick:'<path d="M11 7l6 6"/><path d="M4 16l11.7 -11.7a1 1 0 0 1 1.4 0l2.6 2.6a1 1 0 0 1 0 1.4l-11.7 11.7h-4v-4z"/>',
    t_font:'<path d="M4 20l3 0"/><path d="M14 20l7 0"/><path d="M6.9 15l6.9 0"/><path d="M10.2 6.3l5.8 13.7"/><path d="M5 20l6 -16l2 0l7 16"/>',
    t_color:'<path d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25"/><path d="M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>',
    t_shadow:'<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M13 12h5"/><path d="M13 15h4"/><path d="M13 18h1"/><path d="M13 9h4"/><path d="M13 6h1"/>',
    t_stroke:'<path d="M8.56 3.69a9 9 0 0 0 -2.92 1.95"/><path d="M3.69 8.56a9 9 0 0 0 -.69 3.44"/><path d="M3.69 15.44a9 9 0 0 0 1.95 2.92"/><path d="M8.56 20.31a9 9 0 0 0 3.44 .69"/><path d="M15.44 20.31a9 9 0 0 0 2.92 -1.95"/><path d="M20.31 15.44a9 9 0 0 0 .69 -3.44"/><path d="M20.31 8.56a9 9 0 0 0 -1.95 -2.92"/><path d="M15.44 3.69a9 9 0 0 0 -3.44 -.69"/>',
    t_kash:'<path d="M7 8l-4 4l4 4"/><path d="M17 8l4 4l-4 4"/><path d="M3 12l18 0"/>',
    t_place:'<path d="M4 11v8a1 1 0 0 0 1 1h8m-9 -14v-1a1 1 0 0 1 1 -1h1m5 0h2m5 0h1a1 1 0 0 1 1 1v1m0 5v2m0 5v1a1 1 0 0 1 -1 1h-1"/><path d="M4 12h7a1 1 0 0 1 1 1v7"/>',
    t_mx:'<path d="M19 3h-4a2 2 0 0 0 -2 2v12a4 4 0 0 0 8 0v-12a2 2 0 0 0 -2 -2"/><path d="M13 7.35l-2 -2a2 2 0 0 0 -2.828 0l-2.828 2.828a2 2 0 0 0 0 2.828l9 9"/><path d="M7.3 13h-2.3a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h12"/><path d="M17 17l0 .01"/>', t_filter:'<path d="M12 8m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><path d="M8 11a5 5 0 1 0 3.998 1.997"/><path d="M12.002 19.003a5 5 0 1 0 3.998 -8.003"/>',
    t_noise:'<path d="M4.5 9.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M9.5 4.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M9.5 14.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M4.5 19.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M14.5 9.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M19.5 4.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M14.5 19.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M19.5 14.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>',
    t_lt:'<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"/>', t_cl:'<path d="M10 13.5a4 4 0 1 0 4 0v-8.5a2 2 0 0 0 -4 0v8.5"/><path d="M10 9l4 0"/>',
    t_fx:'<path d="M21 12a9 9 0 1 1 -18 0a9 9 0 0 1 18 0"/><path d="M7.02 12h-.01"/><path d="M12.02 7h-.01"/><path d="M17.02 12h-.01"/><path d="M12.02 17h-.01"/><path d="M8.483 8.468l-.007 -.007"/><path d="M15.554 8.468l-.007 -.007"/><path d="M15.554 15.539l-.007 -.007"/><path d="M8.483 15.539l-.007 -.007"/>',
    t_bl:'<path d="M7.502 19.423c2.602 2.105 6.395 2.105 8.996 0c2.602 -2.105 3.262 -5.708 1.566 -8.546l-4.89 -7.26c-.42 -.625 -1.287 -.803 -1.936 -.397a1.376 1.376 0 0 0 -.41 .397l-4.893 7.26c-1.695 2.838 -1.035 6.441 1.567 8.546"/>',
    t_dt:'<path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0"/>',
    t_adj:'<path d="M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 6l8 0"/><path d="M16 6l4 0"/><path d="M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 12l2 0"/><path d="M10 12l10 0"/><path d="M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 18l11 0"/><path d="M19 18l1 0"/>',
    skin:'<path d="M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M14 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M14 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/>',
    letter:'<path d="M6 4l12 0"/><path d="M12 4l0 16"/>',
    x:'<path d="M18 6l-12 12"/><path d="M6 6l12 12"/>', check:'<path d="M5 12l5 5l10 -10"/>', bk:'<path d="M9 6l6 6l-6 6"/>', adj:'<path d="M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 6l8 0"/><path d="M16 6l4 0"/><path d="M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 12l2 0"/><path d="M10 12l10 0"/><path d="M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 18l11 0"/><path d="M19 18l1 0"/>', down:'<path d="M6 9l6 6l6 -6"/>',
    dl:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/>', crop:'<path d="M8 5v10a1 1 0 0 0 1 1h10"/><path d="M5 8h10a1 1 0 0 1 1 1v10"/>',
    trash:'<path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/>',
    layers:'<path d="M12 4l-8 4l8 4l8 -4l-8 -4"/><path d="M4 12l8 4l8 -4"/><path d="M4 16l8 4l8 -4"/>', addimg:'<path d="M15 8h.01"/><path d="M12.5 21h-6.5a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v6.5"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l4 4"/><path d="M14 14l1 -1c.67 -.644 1.45 -.824 2.182 -.54"/><path d="M16 19h6"/><path d="M19 16v6"/>',
    flip:'<path d="M12 3l0 18"/><path d="M16 7l0 10l5 0l-5 -10"/><path d="M8 7l0 10l-5 0l5 -10"/>', up:'<path d="M6 15l6 -6l6 6"/>', dn:'<path d="M6 9l6 6l6 -6"/>', copy:'<path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z"/><path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"/>',
    eyeoff:'<path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"/><path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"/><path d="M3 3l18 18"/>', mid:'<path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 3l0 4"/><path d="M12 17l0 4"/><path d="M3 12l4 0"/><path d="M17 12l4 0"/>',
    star:'<path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z"/>',
    edit:'<path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/>',
    ar:'<path d="M4 6l16 0"/><path d="M10 12l10 0"/><path d="M6 18l14 0"/>', ac:'<path d="M4 6l16 0"/><path d="M8 12l8 0"/><path d="M6 18l12 0"/>', al:'<path d="M4 6l16 0"/><path d="M4 12l10 0"/><path d="M4 18l14 0"/>'};
  I.grip = '<path d="M4 8h16"/><path d="M4 12h16"/><path d="M4 16h16"/>';
  I.stk = '<path d="M20 12l-2 .5a6 6 0 0 1 -6.5 -6.5l.5 -2l8 8" /><path d="M20 12a8 8 0 1 1 -8 -8" />';
  I.logo = '<path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10"/><path d="M6 9h4"/><path d="M8 9v6"/><path d="M13 15v-6l2 3l2 -3v6"/>';
  const ic = k => '<svg viewBox="0 0 24 24">' + I[k] + '</svg>';
  const BG = ['#111111', '#ffffff', '#efe6d6', '#c8a27a', '#1f3a5f', '#2f4a3a', '#7a1f2b', '#F4B860'];
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
  const MOUSE = document.documentElement.classList.contains('pc'), HOW = MOUSE ? 'اسحبها بالماوس، والعجلة تكبّرها، ومع Shift تلفّها' : 'حرّكها بصبعك، وكبّرها ولفّها بصبعين';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- الخطوط ---------- */
  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
  const R_AR = 'U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200F,U+FB50-FDFF,U+FE70-FEFC', R_LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-200B,U+2010-206F,U+20AC,U+2122';
  const byId = {}, ready = {}; FONTS.forEach(f => byId[f.id] = f);
  const files = f => [f.ar && ['ar', R_AR], f.la && ['la', R_LA]].filter(Boolean).map(([s, r]) => ['./design/fonts/' + f.id + '-' + s + '.woff2', r]);
  // سفاري يعيد ترتيب الصفحة كلها مع كل خط ينضاف: نجهز الملفات قبل (faces) ونضيفها دفعة وحدة وقت الاختيار
  const faces = {}, getFaces = id => faces[id] || (faces[id] = Promise.all(files(byId[id]).map(([u, r]) => new FontFace('dz-' + id, 'url(' + u + ')', {unicodeRange:r, weight:byId[id].w ? byId[id].w.join(' ') : '400'}).load())).catch(e => { delete faces[id]; throw e; }));
  // كل الخطوط تنحفظ بالجوال بهدوء بعد أول فتحة للقسم بالنت (~16 ميقا مرة وحدة)، عشان تشتغل كلها بالبر بدون نت
  async function keepFonts(){
    if(!('caches' in window) || !navigator.onLine || navigator.connection?.saveData) return;
    try{ const c = await caches.open('kashkoli-fonts-v1'), abs = u => new URL(u, location.href).href, have = new Set((await c.keys()).map(r => r.url)), todo = FONTS.filter(f => !f.own).flatMap(files).map(([u]) => abs(u)).filter(u => !have.has(u)); if(!todo.length) return;
      let bad = 0; await Promise.all([0, 1, 2, 3].map(async () => { while(todo.length && bad < 8){ const u = todo.shift(); try{ const r = await fetch(u); if(r.status !== 200) throw 0; await c.put(u, r); }catch(e){ bad++; } } }));
      if(!bad) say('الخطوط انحفظت بجوالك، تشتغل بدون نت'); }catch(e){}
  }
  setTimeout(keepFonts, 4000); addEventListener('online', () => setTimeout(keepFonts, 3000));
  function loadFont(id){
    const f = byId[id]; if(!f) return Promise.resolve(); if(f.own) return loadOwn(id);
    return ready[id] || (ready[id] = getFaces(id).then(l => { l.forEach(x => document.fonts.add(x)); fontGen++; if(S.img) dirty(); }).catch(e => { delete ready[id]; throw e; }));
  }
  // الخطوط اللي جدامك بالقائمة تنزل بهدوء قبل ما تضغطها: 4 مع بعض، وبس اللي وقفت عندها
  let preN = 0; const preQ = new Set(), preT = new WeakMap(), pump = () => { while(preN < 4 && preQ.size){ const id = [...preQ].pop(); preQ.delete(id); if(faces[id] || ready[id]) continue; preN++; getFaces(id).catch(() => {}).then(() => { preN--; pump(); }); } };
  const near = new IntersectionObserver(es => es.forEach(e => { const id = e.target.dataset.f; clearTimeout(preT.get(e.target)); if(e.isIntersecting) preT.set(e.target, setTimeout(() => { preQ.add(id); pump(); }, 200)); else preQ.delete(id); }));
  const preload = box => { near.disconnect(); if(navigator.connection?.saveData) return; box.querySelectorAll('[data-f]').forEach(b => { const f = byId[b.dataset.f]; if(f && !f.own) near.observe(b); }); };
  let previews = null;
  const loadPreviews = () => previews || (previews = (async () => { const ls = FONTS.filter(f => f.p), all = []; for(let i = 0; i < ls.length; i += 24){ all.push(...await Promise.all(ls.slice(i, i + 24).map(f => new FontFace('dzp-' + f.id, b64(f.p)).load().catch(() => null)))); await new Promise(r => setTimeout(r, 0)); } all.forEach(x => x && document.fonts.add(x)); })());
  // خطوط المستخدم: تنحفظ بالجوال (IndexedDB)
  const db = (mode, fn) => new Promise((ok, no) => { const r = indexedDB.open('kash_design', 1); r.onupgradeneeded = () => r.result.createObjectStore('fonts', {keyPath:'id'}); r.onerror = () => no(r.error);
    r.onsuccess = () => { const t = r.result.transaction('fonts', mode), q = fn(t.objectStore('fonts')); t.oncomplete = () => { ok(q.result); r.result.close(); }; t.onerror = t.onabort = () => { no(t.error); r.result.close(); }; }; });
  // الفهرس '_idx' بسجل واحد، وملف الخط نفسه ينقرا بس لما يظهر زره أو ينختار (يتحمل مئات الخطوط)
  const loadOwn = id => ready[id] || (ready[id] = db('readonly', s => s.get(id)).then(async o => { const ff = new FontFace('dz-' + id, o.buf); await ff.load(); document.fonts.add(ff); }).catch(e => { delete ready[id]; throw e; }));
  const regOwn = o => { if(byId[o.id]) return; byId[o.id] = {id:o.id, n:o.n, l:o.l || 'ar', g:'own', own:true}; FONTS.push(byId[o.id]); };
  const langOf = buf => { // يقرا جدول cmap: فيه حرف السين = عربي
    try{ const v = new DataView(buf), n = v.getUint16(4); for(let i = 0; i < n; i++){ const e = 12 + i * 16; if(v.getUint32(e) !== 0x636d6170) continue; const c = v.getUint32(e + 8), k = v.getUint16(c + 2);
        for(let j = 0; j < k; j++){ const t = c + v.getUint32(c + 8 + j * 8); if(v.getUint16(t) !== 4) continue; const g = v.getUint16(t + 6); for(let q = 0; q < g; q += 2) if(v.getUint16(t + 14 + q) >= 0x633) return v.getUint16(t + 16 + g + q) <= 0x633 ? 'ar' : 'en'; } return 'en'; } }catch(e){} return 'ar'; };
  const saveOwn = ls => db('readwrite', s => { ls.forEach(o => s.put(o)); return s.put({id:'_idx', list:[...FONTS.filter(f => f.own).map(f => ({id:f.id, n:f.n, l:f.l})), ...ls.filter(o => !byId[o.id]).map(o => ({id:o.id, n:o.n, l:o.l}))]}); });
  async function unpack(file){ // ملف .kfonts: مجموعة خطوط بملف واحد (build/my_pack.py)
    const buf = await file.arrayBuffer(), n = new DataView(buf).getUint32(5), z = 9 + n; return JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 9, n))).map(o => ({id:o.id, n:o.n, l:o.l, buf:buf.slice(z + o.o, z + o.o + o.s)})); }
  // خطوط خاصة مشفرة: تنزل بالرمز قطعة قطعة، وتكمل من وين وقفت (build: ~/VideoWork/kashkoli-fonts-import/encrypt.mjs)
  const PK = 'https://kashkoli-wx.kashkoli-wx.workers.dev/m/my-fn/', PKON = !/^demo\./.test(location.hostname); let fpk = {}, pkBusy = false; try{ fpk = JSON.parse(localStorage.getItem('dz_pack') || '{}'); }catch(e){}
  async function packRun(code){
    if(pkBusy) return; code = (code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if(code.length < 4){ say('اكتب رمز خطوطك', 4000); return; }
    pkBusy = true; const b64u = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
    try{ say('أتأكد من الرمز…', 60000);
      const m = await fetch(PK + 'm.json', {cache:'no-store'}).then(r => { if(!r.ok) throw 0; return r.json(); });
      const key = await crypto.subtle.deriveKey({name:'PBKDF2', hash:'SHA-256', salt:b64u(m.salt), iterations:m.it}, await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']), {name:'AES-GCM', length:256}, false, ['decrypt']);
      const dec = u => crypto.subtle.decrypt({name:'AES-GCM', iv:u.slice(0, 12)}, key, u.slice(12));
      try{ await dec(b64u(m.chk)); }catch(e){ say('الرمز غلط', 4000); return; }
      if(fpk.v !== m.v) fpk = {v:m.v, done:[]}; fpk.code = code; fpk.all = m.files.length; let n = 0; const keepPk = () => { try{ localStorage.setItem('dz_pack', JSON.stringify(fpk)); }catch(e){} }; keepPk();
      if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      for(const f of m.files){ if(!fpk.done.includes(f.f)){ say('أنزل خطوطك… ' + Math.round(n / m.n * 100) + '%', 120000);
          const r = await fetch(PK + f.f + '.bin'); if(!r.ok) throw 0; const ls = await unpack(new Blob([await dec(new Uint8Array(await r.arrayBuffer()))]));
          try{ await saveOwn(ls); }catch(e){ say('مساحة الجوال ما تكفي لكل الخطوط', 5000); return; } ls.forEach(regOwn); fpk.done.push(f.f); keepPk(); } n += f.n; }
      lang = 'own'; say('كل خطوطك صارت بجوالك: ' + m.n + ' خط', 4000);
    }catch(e){ say('انقطع التنزيل. تأكد من النت واضغط «كمّل التنزيل»', 6000); }
    finally{ pkBusy = false; if(panel === 'font') render(); } }
  const pkRow = () => !PKON || (fpk.all && fpk.done.length >= fpk.all) ? '' : fpk.code ? `<div class="dz-off"><span>خطوطك الخاصة: نزل ${Math.round(fpk.done.length / fpk.all * 100)}%</span><button class="dz-chip" data-pack>كمّل التنزيل</button></div>` : '<div class="dz-off dz-code"><input id="dzCode" dir="ltr" maxlength="24" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="عندك رمز خطوط؟"><button class="dz-chip" data-pack>نزّلها</button></div>';
  try{ const x = await db('readonly', s => s.get('_idx')); if(x) x.list.forEach(regOwn); else { const old = await db('readonly', s => s.getAll()); if(old.length){ old.forEach(o => { o.l = langOf(o.buf); regOwn(o); }); await saveOwn([]); } } }catch(e){}

  /* ---------- الحالة ---------- */
  const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
  const MAXPX = IOS ? 12e6 : 24e6;
  /* القياسات: الاسم، النسبة، كتابتها. أصغر عرض للحفظ 1080 (قياس الانستقرام)، وغلاف اليوتيوب 1920×1080 وأقل من 2 ميقا */
  const RAT = {orig:['الأصل', 0, 'بدون قص'], post:['بوست', 4 / 5, '4:5'], p34:['بوست طويل', 3 / 4, '3:4'], sq:['مربع', 1, '1:1'], land:['بالعرض', 1080 / 566, '1.91:1'], story:['ستوري', 9 / 16, '9:16'], reel:['غلاف ريلز', 9 / 16, '9:16'], prof:['بروفايل', 1, '1:1'], yt:['غلاف يوتيوب', 16 / 9, '16:9']};
  const rtile = (k, on) => { const r = RAT[k][1] || 4 / 5, h = r > 1 ? 30 / r : 30, w = r > 1 ? 30 : 30 * r; return `<button data-r="${k}" class="rt${on ? ' on' : ''}"><i class="${k}" style="width:${w.toFixed(1)}px;height:${h.toFixed(1)}px"></i><b>${RAT[k][0]}</b><small dir="${k === 'orig' ? 'rtl' : 'ltr'}">${RAT[k][2]}</small></button>`; }; let want = null;
  const S = {img:null, ratio:'orig', z:1, cx:.5, cy:.5, preset:'none', k:1, adj:{...D0}, dn:{y:0, c:0, d:0}, layers:[], sel:-1};
  let FAV = []; try{ FAV = JSON.parse(localStorage.getItem('dz_fav') || '[]'); }catch(e){}
  const favT = id => { FAV = FAV.includes(id) ? FAV.filter(x => x !== id) : [...FAV, id]; try{ localStorage.setItem('dz_fav', JSON.stringify(FAV)); }catch(e){} return FAV.includes(id); };
  // المفضلة ثلاث أقسام: عربي وإنجليزي وخطوطي. تفتح على آخر قسم اختاره، أو أول قسم فيه خطوط
  const favK = f => f.own ? 'own' : f.g[0] === 'e' ? 'en' : 'ar', favL = k => FONTS.filter(f => FAV.includes(f.id) && favK(f) === k), favG = () => fgroup.fav || ['ar', 'en', 'own'].find(k => favL(k).length) || 'ar';
  // زر المفضلة بشريط الرجوع: ثابت وما ينزل مع الخطوط
  const favB = () => { const b = host.querySelector('[data-favb]'), o = L(), on = !!o && !o.im && panel === 'font'; b.hidden = !on; if(!on) return; const f = FAV.includes(o.font); b.classList.toggle('on', f); b.setAttribute('aria-pressed', f); b.innerHTML = ic('star') + (f ? 'بالمفضلة' : 'أضف للمفضلة'); };
  let panel = 'font', lang = 'ar', fgroup = {ar:'all', en:'all', own:'ar', fav:''}, target = 'c1', picking = null, name = 'تصميم';
  const L = () => S.layers[S.sel];
  const newLayer = (t, from) => Object.assign({font:'lalezar', w:700, size:.15, rot:0, align:'center', lh:1.15, op:1, c1:'#ffffff', c2:null, gv:true, sh:{m:'soft', c:'#000000', d:.05, a:90, b:.14, op:.6}, st:{w:0, c:'#000000'}, ka:false, kw:[]}, from ? structuredClone(from) : {}, {t, x:.5, y:.5});

  /* ---------- الفلاتر ---------- */
  // الوصفات ومحرك التلوين بملف looks.js
  let lgroup = 'cin'; const params = (key, k, adj) => [key, k, fxOf(key, k, adj)];
  function process(g, w, h, p){ const im = g.getImageData(0, 0, w, h); if(gradePx(im.data, w, h, ...p)) g.putImageData(im, 0, 0); }

  /* ---------- إزالة الـ Noise: على الصورة الأصلية بكامل دقتها، موزعة على شرايح وعدة Workers (dn.js) ---------- */
  const noisy = () => panel === 'dt' && dtab !== 's';
  const DNURL = './design/dn.js?v=' + VER, DNP = [['None', [0, 0, 0]], ['Light', [.28, .45, .1]], ['Medium', [.5, .65, .2]], ['Strong', [.75, .85, .3]], ['Max', [1, 1, .35]]];
  let pool = null, mid = 0, clean = null, cleanKey = '', job = 0, dnJob = Promise.resolve(), profP = null; const wait = {};
  function workers(){ if(pool) return pool; return pool = Array.from({length:clamp((navigator.hardwareConcurrency || 4) - 1, 1, 4)}, () => { const w = new Worker(DNURL); w.onmessage = e => { const q = wait[e.data.id]; delete wait[e.data.id]; if(q) e.data.err ? q[1](e.data.err) : q[0](e.data.r); }; w.onerror = e => { Object.keys(wait).forEach(i => { wait[i][1](e.message); delete wait[i]; }); pool = null; }; return w; }); }
  const ask = (w, m, tr) => new Promise((ok, no) => { m.id = ++mid; wait[m.id] = [ok, no]; w.postMessage(m, tr); });
  const px = (x, y, w, h) => S.img.getContext('2d').getImageData(x, y, w, h).data.buffer;
  function noiseProfile(){ if(profP) return profP; const W = S.img.width, H = S.img.height, w = Math.min(256, W) & ~15, h = Math.min(256, H) & ~15, t = []; for(let j = 0; j < 4; j++) for(let i = 0; i < 5; i++) t.push({w, h, buf:px(Math.round((W - w) * i / 4), Math.round((H - h) * j / 3), w, h)});
    return profP = ask(workers()[0], {t:'profile', tiles:t}, t.map(x => x.buf)).catch(e => { profP = null; throw e; }); }
  const dnOn = () => S.dn.y > 0 || S.dn.c > 0 || S.dn.d > 0, photo = () => dnOn() && clean && cleanKey ? clean : S.img;
  function dnSync(){ const key = dnOn() ? JSON.stringify(S.dn) : ''; if(!key){ job++; hint.classList.add('off'); cleanKey = ''; dirty(true); return; } if(key !== cleanKey) dnJob = dnRun(key, ++job); }
  async function dnRun(key, me){ const img = S.img, W = img.width, H = img.height, s = {...S.dn}, STEP = 384, PAD = 96; try{ // الشرايح مضاعفات 24 عشان ما يبين مكان اللصق
      say('أنظّف الصورة…', 60000); const pf = await noiseProfile(); if(me !== job) return; if(!clean || clean.width !== W || clean.height !== H) clean = mk(W, H); cleanKey = ''; const g = clean.getContext('2d'); let y = 0, done = 0;
      await Promise.all(workers().map(async w => { while(y < H && me === job){ const y0 = y, h = Math.min(STEP, H - y0); y += STEP; const t = Math.max(0, y0 - PAD), hh = Math.min(H, y0 + h + PAD) - t, b = px(0, t, W, hh), o = await ask(w, {t:'run', buf:b, w:W, h:hh, pf, s}, [b]); if(me !== job) return;
          g.putImageData(new ImageData(new Uint8ClampedArray(o), W, hh), 0, t - 0, 0, y0 - t, W, h); done += h; say('أنظّف الصورة… ' + Math.round(done / H * 100) + '%', 60000); } }));
      if(me !== job) return; cleanKey = key; hint.classList.add('off'); dirty(true);
    }catch(e){ if(me !== job) return; S.dn = {y:0, c:0, d:0}; cleanKey = ''; say('ما قدرت أنظف هالصورة. سكّر التطبيق وافتحه وجرب مرة ثانية', 5000); if(noisy()) render(); dirty(true); } }
  // مربعين «قبل» و«بعد» مكبّرين من نفس المكان، يتحدثون وإنت تحرك القوة
  let spot = null, tBusy = false, tNext = false;
  async function tiles(){ const A = P.querySelector('#dzB4'), B = P.querySelector('#dzAf'); if(!A || !S.img) return; if(tBusy){ tNext = true; return; } tBusy = true; tNext = false;
    try{ const dpr = Math.min(devicePixelRatio || 1, 3), cw = Math.round(A.clientWidth * dpr), ch = Math.round(A.clientHeight * dpr), W = S.img.width, H = S.img.height, w = Math.min(W, Math.round(cw / 2)), h = Math.min(H, Math.round(ch / 2)), k = crop(); if(!spot) spot = [k.x + k.w / 2, k.y + k.h / 2];
      spot[0] = clamp(spot[0], w / 2, W - w / 2); spot[1] = clamp(spot[1], h / 2, H - h / 2); const x = Math.round(spot[0] - w / 2), y = Math.round(spot[1] - h / 2), x0 = Math.max(0, x - 48), y0 = Math.max(0, y - 48), w2 = Math.min(W, x + w + 48) - x0, h2 = Math.min(H, y + h + 48) - y0, raw = px(x0, y0, w2, h2);
      const show = (c, buf) => { const t = mk(w2, h2), g = t.getContext('2d'), d = new Uint8ClampedArray(buf); gradePx(d, w2, h2, S.preset, S.k, {...S.adj, nofx:true}); g.putImageData(new ImageData(d, w2, h2), 0, 0); c.width = cw; c.height = ch; const q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(t, x - x0, y - y0, w, h, 0, 0, cw, ch); };
      show(A, raw.slice(0)); if(dnOn()) show(B, await ask(workers()[0], {t:'run', buf:raw, w:w2, h:h2, pf:await noiseProfile(), s:{...S.dn}}, [raw])); else show(B, raw.slice(0));
      const pf = await noiseProfile(), lv = P.querySelector('#dzLv'); if(lv) lv.textContent = 'Noise level: ' + (pf.level < .9 ? 'Low' : pf.level < 3.2 ? 'Medium' : 'High'); }catch(e){} tBusy = false; if(tNext) tiles(); }

  /* ---------- الرسم ---------- */
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  function crop(){ const iw = S.img.width, ih = S.img.height, r = RAT[S.ratio][1] || iw / ih; let w = iw, h = iw / r; if(h > ih){ h = ih; w = ih * r; } w /= S.z; h /= S.z;
    S.cx = clamp(S.cx, w / 2 / iw, 1 - w / 2 / iw); S.cy = clamp(S.cy, h / 2 / ih, 1 - h / 2 / ih); return {x:S.cx * iw - w / 2, y:S.cy * ih - h / 2, w, h, r}; }
  /* القص ينرسم مرة وينحفظ (cut)، وتحريك الأشرطة يعيد التلوين بس. وإنت تحرك الصورة نستخدم نسخة أخف (lite) */
  const tune = tuner(); let strict = false, tuneBad = false;
  const onGPU = gpu(prep), ids = new WeakMap(); let idn = 0, cut = null, cutKey = '', lite = null; const idOf = o => ids.get(o) || (ids.set(o, ++idn), idn);
  let warmed = false; const warm = () => { if(warmed) return; warmed = true; const a = mk(8, 8), b = mk(8, 8); onGPU(a, '', b.getContext('2d'), 'none', 1, {...D0, bri:.1}); try{ a.getContext('2d').fillRect(0, 0, 8, 8); tune(a, '', {...D0, ex:.1, tx:.1, gw:.1}); }catch(e){} }; // أول تشغيل لكرت الشاشة ياخذ وقت، فنسويه قبل ما تحتاجه
  function liteOf(im){ if(Math.max(im.width, im.height) <= 2200) return im; if(lite && lite.of === im && lite.k === cleanKey) return lite.c; const q = 1800 / Math.max(im.width, im.height), c = lite ? lite.c : mk(1, 1); c.width = Math.round(im.width * q); c.height = Math.round(im.height * q); const g = c.getContext('2d'); g.imageSmoothingQuality = 'medium'; g.drawImage(im, 0, 0, c.width, c.height); lite = {of:im, k:cleanKey, c}; return c; }
  function drawPhoto(c, p){ if(S.bg){ c.getContext('2d').clearRect(0, 0, c.width, c.height); return; } const live = c === base, im = photo(), k = crop(), fast = live && touching && pts.size > 0, key = [idOf(im), im === clean ? cleanKey : '', k.x, k.y, k.w, k.h, c.width, c.height, fast].join(), none = prep(p[0], p[1], p[2], c.width, c.height).none, tk = tkey(p[2]); let t = c;
    if(live){ cut = cut || mk(1, 1); t = cut; } else if(!none || tk) t = mk(c.width, c.height);
    if(!live || key !== cutKey){ if(t.width !== c.width || t.height !== c.height){ t.width = c.width; t.height = c.height; } const s = fast ? liteOf(im) : im, q = s.width / im.width, g = t.getContext('2d'); g.clearRect(0, 0, t.width, t.height); g.imageSmoothingQuality = fast ? 'medium' : 'high'; g.drawImage(s, k.x * q, k.y * q, k.w * q, k.h * q, 0, 0, t.width, t.height); if(live) cutKey = key; }
    if(t === c) return; const g = c.getContext('2d'); let from = t, st = live ? 'L' + key : ''; const copy = () => { if(from === c) return; g.globalCompositeOperation = 'copy'; g.drawImage(from, 0, 0); g.globalCompositeOperation = 'source-over'; };
    if(tk) try{ if(live){ from = tune(t, st, p[2]); st += '|' + tk; } else { tune(t, '', p[2], g); from = c; } }catch(e){ if(strict) throw e; from = t; if(!tuneBad){ tuneBad = true; say('جهازك ما قدر يطبق تعديل Light و Color. سكّر التطبيق وافتحه وجرب مرة ثانية', 5000); } }
    if(none) copy(); else if(!onGPU(from, st, g, ...p)){ copy(); process(g, c.width, c.height, p); } if(!live) t.width = t.height = 0; }
  const scratch = mk(1, 1), tint = mk(1, 1);
  const fontStr = (o, fs) => { const f = byId[o.font]; return (f && f.w ? clamp(o.w, f.w[0], f.w[1]) : 400) + ' ' + fs + 'px "dz-' + o.font + '","Readex Pro",sans-serif'; };
  /* المد (الكشيدة): «ـ» بين حرفين يتصلون، قبل آخر حرف بالكلمة. التلقائي يمد السطور القصيرة لين تصير بطول أطول سطر */
  const KNJ = 'اأإآٱدذرزوؤةءـ', KAR = /[\u0620-\u064A\u066E-\u06D3\u06FA-\u06FC]/, KMK = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;
  function kSpot(w){ const c = [...w]; let at = -1; for(let i = 0; i < c.length; i++){ if(!KAR.test(c[i]) || KNJ.includes(c[i])) continue; let j = i + 1; while(j < c.length && KMK.test(c[j])) j++; if(j >= c.length) break;
      const b = c[j]; if(!KAR.test(b) || b === 'ء' || b === 'ـ' || (c[i] === 'ل' && 'اأإآٱ'.includes(b))) continue; at = j; } return at; }
  const kIns = (w, at, n) => { if(at < 0 || n <= 0) return w; const c = [...w]; c.splice(at, 0, 'ـ'.repeat(n)); return c.join(''); };
  const kWords = t => t.split(/\s+/).filter(Boolean);
  function kashLines(o, g){ let wi = 0; const kw = o.kw || [];
    const L = o.t.split('\n').map(ln => ln.split(/(\s+)/).map(p => { if(!p || /^\s+$/.test(p)) return {p, s:-1, n:0}; const i = wi++, s = kSpot(p); return {p, s, n:s < 0 ? 0 : clamp(kw[i] || 0, 0, 40), w:1}; }));
    const str = ln => ln.map(t => kIns(t.p, t.s, t.n)).join('');
    if(o.ka && L.length > 1){ const Wd = L.map(ln => g.measureText(str(ln)).width), M = Math.max(...Wd), tw = Math.max(1, g.measureText('ـ').width);
      L.forEach((ln, i) => { const el = ln.filter(t => t.s >= 0); if(!el.length || Wd[i] >= M - tw) return; let n = Math.min(200, Math.floor((M - Wd[i]) / tw)), k = el.length - 1; while(n-- > 0){ el[k].n++; k = (k - 1 + el.length) % el.length; }
        let guard = 0; while(g.measureText(str(ln)).width > M + .5 && guard++ < 200){ const t = [...el].reverse().find(t => t.n > 0); if(!t) break; t.n--; } }); }
    return L.map(str); }
  /* صور فوق الصورة: الملف نفسه بـ IMGS، والطبقة فيها رقمه بس (عشان Undo) */
  const IMGS = {}; let imgN = 0;
  function drawLayer(g, o, W, H){ if(o.hid){ o.box = null; return; } if(!o.im) return drawText(g, o, W, H); const c = IMGS[o.im]; if(!c){ o.box = null; return; }
    const w = o.size * W, h = w * c.height / c.width; o.box = {w, h}; g.save(); g.translate(o.x * W, o.y * H); g.rotate(o.rot); g.globalAlpha = o.op; if(o.flip) g.scale(-1, 1); g.imageSmoothingQuality = 'high'; g.drawImage(c, -w / 2, -h / 2, w, h); g.restore(); }
  /* الكلمة تنرسم مرة بظلها وحدّها، والسحب يحرك الصورة الجاهزة. التكبير بصبعين يمد نفس الرسمة لين تشيل صبعك */
  const TX = new WeakMap(); let fontGen = 0; document.fonts.addEventListener('loadingdone', e => { if([...(e.fontfaces || [])].some(f => !f.family.includes('dzp-'))){ fontGen++; if(S.img) dirty(); } });
  function liveLayer(o, W, H){ if(o.hid || o.im || !o.t.trim()) return drawLayer(cx, o, W, H); const look = JSON.stringify([o.font, o.w, o.align, o.lh, o.op, o.c1, o.c2, o.gv, o.sh, o.st, o.ka, o.kw, o.t, W, fontGen]), X = o.x * W, Y = o.y * H; let e = TX.get(o);
    if(!e || e.look !== look || e.size !== o.size || e.rot !== o.rot){ const q = e && e.look === look && pts.size > 1 ? o.size / e.size : 0; if(q > .5 && q < 1.9){ cx.save(); cx.translate(X, Y); cx.rotate(o.rot - e.rot); cx.scale(q, q); cx.drawImage(e.c, -e.x, -e.y); cx.restore(); o.box = {w:e.box.w * q, h:e.box.h * q}; return; }
      const n = {c:e ? e.c : mk(1, 1), look, size:o.size, rot:o.rot}; if(!drawText(cx, o, W, H, n)){ TX.delete(o); return; } n.box = o.box; TX.set(o, e = n); }
    o.box = {...e.box}; cx.drawImage(e.c, Math.round(X) - e.x, Math.round(Y) - e.y); }
  function drawText(g, o, W, H, off){
    if(!o.t.trim()){ o.box = {w:W * .2, h:W * .1}; return; }
    const fs = o.size * W, rtl = /[֐-ࣿ]/.test(o.t) ? 'rtl' : 'ltr', sg = scratch.getContext('2d');
    sg.font = fontStr(o, fs); sg.direction = rtl; sg.textAlign = 'center'; const lines = kashLines(o, sg);
    const ms = lines.map(t => sg.measureText(t || ' ')), tw = Math.max(...ms.map(m => Math.max(m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight)));
    const up = Math.max(ms[0].actualBoundingBoxAscent, fs * .5), dn = Math.max(ms[ms.length - 1].actualBoundingBoxDescent, fs * .08), lh = fs * o.lh, pad = Math.ceil(fs * .35 + o.st.w * fs + 4);
    const w = Math.ceil(tw + pad * 2), h = Math.ceil(up + dn + lh * (lines.length - 1) + pad * 2);
    scratch.width = w; scratch.height = h; sg.font = fontStr(o, fs); sg.direction = rtl; sg.textAlign = 'center'; sg.textBaseline = 'alphabetic'; sg.lineJoin = 'round'; sg.miterLimit = 2;
    const at = i => [o.align === 'center' ? w / 2 : o.align === 'right' ? w - pad - ms[i].width / 2 : pad + ms[i].width / 2, pad + up + lh * i];
    if(o.st.w > 0){ sg.lineWidth = o.st.w * fs * 2; sg.strokeStyle = o.st.c; lines.forEach((t, i) => sg.strokeText(t, ...at(i))); }
    if(o.c2){ const q = o.gv ? sg.createLinearGradient(0, pad, 0, h - pad) : sg.createLinearGradient(w - pad, 0, pad, 0); q.addColorStop(.1, o.c1); q.addColorStop(.9, o.c2); sg.fillStyle = q; } else sg.fillStyle = o.c1;
    lines.forEach((t, i) => sg.fillText(t, ...at(i)));
    o.box = {w:w - pad * 2 + fs * .2, h:h - pad * 2 + fs * .2};
    g.save(); g.globalAlpha = o.op; const a = o.sh.a * Math.PI / 180, dx = Math.cos(a) * o.sh.d * fs, dy = Math.sin(a) * o.sh.d * fs, cs = Math.abs(Math.cos(o.rot)), sn = Math.abs(Math.sin(o.rot)); let X = o.x * W, Y = o.y * H, ok = false;
    if(off){ const m = o.sh.m === 'none' ? 2 : 4 + (Math.abs(o.sh.d) + (o.sh.b || 0) * (o.sh.m === 'neon' ? 3.8 : 1.6)) * fs, bw = Math.ceil(w * cs + h * sn + m * 2), bh = Math.ceil(w * sn + h * cs + m * 2); if(bw < 4096 && bh < 4096 && bw * bh < 6e6){ g.restore(); off.c.width = bw; off.c.height = bh; off.x = bw >> 1; off.y = bh >> 1; X = off.x; Y = off.y; g = off.c.getContext('2d'); g.save(); g.globalAlpha = o.op; ok = true; } }
    const put = (c, ox, oy) => { g.setTransform(1, 0, 0, 1, X + ox, Y + oy); g.rotate(o.rot); g.drawImage(c, -w / 2, -h / 2); };
    if(o.sh.m === '3d'){ tint.width = w; tint.height = h; const tg = tint.getContext('2d'); tg.drawImage(scratch, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = o.sh.c; tg.fillRect(0, 0, w, h);
      const n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / Math.max(1, fs / 90))); g.globalAlpha = o.op * (o.sh.op > .98 ? 1 : o.sh.op); for(let i = n; i > 0; i--) put(tint, dx * i / n, dy * i / n); g.globalAlpha = o.op; }
    else if(o.sh.m !== 'none'){ const n = parseInt(o.sh.c.slice(1), 16); g.shadowColor = 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + o.sh.op + ')'; g.shadowOffsetX = dx; g.shadowOffsetY = dy; g.shadowBlur = o.sh.b * fs;
      if(o.sh.m === 'neon'){ put(scratch, 0, 0); g.shadowBlur = o.sh.b * fs * 2.4; } }
    put(scratch, 0, 0); g.restore(); return ok;
  }

  /* ---------- الواجهة ---------- */
  const TABS = [['font', 'الخط', 'text'], ['color', 'اللون', 'text'], ['shadow', 'الظل', 'text'], ['stroke', 'الحد', 'text'], ['kash', 'المدّ', 'text'], ['place', 'الحجم', 'text'], ['filter', 'Filters', 'photo'], ['lt', 'Light', 'photo'], ['cl', 'Color', 'photo'], ['mx', 'HSL', 'photo'], ['bl', 'Blur', 'photo'], ['fx', 'Effects', 'photo'], ['dt', 'Detail', 'photo']];
  const SKINS = [['pro', 'احترافي', 'الصورة تعبي الشاشة، والأدوات أيقونات تحت مثل تطبيقات التصميم'], ['9', 'مرصد', 'أدوات مربعة تحت الصورة، مقسومة كتابة وصورة'], ['8', 'البطاقات', 'كل أداة بطاقة تبين لك اختيارك الحالي'], ['7', 'العدسة', 'شكل كاميرا: زوايا وشبكة وأزرار دائرية'], ['2', 'الشريط الجانبي', 'الأدوات بعمود على طرف الصورة']];
  const lastTab = {text:'font', photo:'filter'};
  let skin = 'pro'; try{ const v = localStorage.getItem('dz_skin2'); if(SKINS.some(x => x[0] === v)) skin = v; }catch(e){}
  const PRO = () => skin === 'pro'; let pm = 'main', po = false, ftab = 'e', dtab = 's';
  host.dataset.skin = skin; host.dataset.m = 'text'; host.dataset.pm = 'main';
  host.innerHTML = `<input type="file" accept="image/*" id="dzFile" hidden><input type="file" id="dzOwn" multiple hidden><input type="file" accept="image/*" id="dzAddImg" hidden>
    <div id="dzHome"></div>
    <div class="dz-top" hidden><button class="dz-ic" id="dzOut" aria-label="مشاريعي"><svg viewBox="0 0 24 24"><path d="M6 9l6 6l6 -6"/></svg></button><button class="dz-ic" id="dzNew" aria-label="غيّر الصورة">${ic('photo')}</button><div class="dz-rt">${Object.entries(RAT).map(([k, v]) => `<button data-r="${k}">${v[0]}</button>`).join('')}</div><button class="dz-save" id="dzSave">حفظ</button><button class="dz-ic dz-skb" id="dzSkin" aria-label="شكل القسم">${ic('skin')}</button></div>
    <div class="dz-mode" hidden><button data-m="text">${ic('letter')}الكتابة</button><button data-m="photo">${ic('photo')}الصورة</button></div>
    <div class="dz-tx" hidden><textarea id="dzText" rows="1" dir="auto" placeholder="اكتب كلمتك" autocomplete="off" autocorrect="off" spellcheck="false"></textarea><button class="dz-tok" id="dzTok" aria-label="تم">${ic('check')}</button><button class="dz-add" id="dzAdd">كلمة${ic('plus')}</button></div>
    <div class="dz-stage" hidden><canvas id="dzC"></canvas><i class="dz-gd" hidden></i><button class="dz-undo" id="dzUndo" data-undo dir="ltr" disabled>${ic('undo')}Undo</button><button class="dz-undo dz-see" id="dzSee">${ic('eye')}معاينة</button><span class="dz-hint off" id="dzHint"></span></div>
    <div class="dz-tabs" hidden>${TABS.map(([k, n, m]) => `<button data-p="${k}" data-g="${m}">${ic('t_' + k)}<span>${n}</span><small></small></button>`).join('')}</div>
    <div class="dz-bkr"><button aria-label="رجوع">${ic('bk')}</button><button class="dz-chip dz-fav" data-favb hidden></button><span class="dz-mxh" hidden><b></b><button class="dz-rst">Reset</button></span></div><div class="dz-panel" hidden></div>
    <div class="dz-pt" hidden><div class="m"><button data-pa="exit" aria-label="مشاريعي">${ic('down')}</button><button data-pa="undo" data-undo disabled aria-label="تراجع">${ic('undo')}</button><button data-pa="layers" aria-label="الطبقات">${ic('layers')}</button><button data-pa="see" aria-label="معاينة">${ic('eye')}</button><button data-pa="skin" aria-label="شكل القسم">${ic('skin')}</button><button data-pa="del" class="del" aria-label="حذف">${ic('trash')}</button><button data-pa="save" class="sv" aria-label="حفظ">${ic('dl')}</button></div>
      <div class="p"><button data-pa="cancel" aria-label="إلغاء">${ic('x')}</button><button data-pa="undo" data-undo disabled aria-label="تراجع">${ic('undo')}</button><b>Edit</b><button data-pa="ok" class="ok" aria-label="تم">${ic('check')}</button></div></div>
    <div class="dz-pn" hidden><div data-g="main"><button data-t="img">${ic('t_filter')}<span>Filters</span></button><button data-t="adj">${ic('adj')}<span>Adjustments</span></button><button data-t="txt">${ic('letter')}<span>الكتابة</span></button><button data-t="addimg">${ic('addimg')}<span>صورة فوق</span></button><button data-t="logo">${ic('logo')}<span>LOGO</span></button><button data-t="ratio">${ic('crop')}<span>Ratio</span></button><button data-t="new">${ic('photo')}<span>صورة ثانية</span></button></div>
      <div data-g="text"><button data-t="done">${ic('check')}<span>تم</span></button><button data-t="edit">${ic('edit')}<span>تعديل</span></button>${TABS.filter(t => t[2] === 'text').map(([k, n]) => `<button data-t="${k}">${ic('t_' + k)}<span>${n}</span></button>`).join('')}<button data-t="txt">${ic('plus')}<span>كتابة ثانية</span></button></div>
      <div data-g="image"><button data-t="done">${ic('check')}<span>تم</span></button><button data-t="iop">${ic('t_adj')}<span>الشفافية</span></button><button data-t="iflip">${ic('flip')}<span>قلب</span></button><button data-t="imid">${ic('mid')}<span>بالنص</span></button><button data-t="idup">${ic('copy')}<span>نسخ</span></button><button data-t="layers">${ic('layers')}<span>الطبقات</span></button></div>
      <div data-g="photo">${TABS.slice(-6).map(([k, n]) => `<button data-t="${k}">${ic('t_' + k)}<span>${n}</span></button>`).join('')}</div></div>`;
  const $ = s => host.querySelector(s), cv = $('#dzC'), cx = cv.getContext('2d'), txt = $('#dzText'), P = $('.dz-panel'), hint = $('#dzHint'), base = mk(1, 1);
  let hT = 0; const say = (t, ms = 2600) => { hint.textContent = t; hint.classList.remove('off'); clearTimeout(hT); hT = setTimeout(() => hint.classList.add('off'), ms); };

  function fit(){ // القسم يعبّي المسافة بين الشريط اللي فوق وشريط الأقسام
    const full = PRO() && !!S.img && !!host.offsetParent; const hm = !S.img && !!host.offsetParent; document.body.classList.toggle('dz-full', full); document.body.classList.toggle('dz-home', hm); if(!host.offsetParent) return; if(full || hm) scrollTo(0, 0); const top = host.getBoundingClientRect().top + scrollY, tb = document.querySelector('.tabbar'), bot = tb && tb.offsetHeight < innerHeight / 2 ? tb.getBoundingClientRect().height : 0;
    if(document.activeElement !== txt) host.style.height = (full ? innerHeight - top : hm ? innerHeight - top - bot : Math.max(470, innerHeight - top - bot - 12)) + 'px'; layout(); }
  let CW = 0, CH = 0;
  function layout(){ if(!S.img) return; const st = $('.dz-stage'), r = crop().r, w = Math.min(st.clientWidth, st.clientHeight * r), h = w / r, k = Math.min(devicePixelRatio || 1, 3, 1300 / Math.max(w, h)); if(w < 5) return;
    CW = w; CH = h; cv.style.width = w + 'px'; cv.style.height = h + 'px'; const gd = $('.dz-gd'); gd.hidden = S.ratio !== 'reel' && S.ratio !== 'prof'; gd.dataset.k = S.ratio; gd.style.cssText = `left:${cv.offsetLeft}px;top:${cv.offsetTop}px;width:${w}px;height:${h}px`; st.style.setProperty('--cw', w + 'px'); st.style.setProperty('--ch', h + 'px'); const pw = Math.round(w * k), ph = Math.round(h * k); if(cv.width !== pw || cv.height !== ph){ cv.width = base.width = pw; cv.height = base.height = ph; } dirty(true); }
  let raf = 0, dBase = false, guide = [0, 0], touching = false;
  /* Undo: لقطة من كل الإعدادات بعد كل تغيير يهدأ (السحبة الوحدة = خطوة وحدة)، لكل اللوحات والكلمات والقص */
  const hist = []; let last = '', hTm = 0, held = false;
  /* بريسيت المستخدم ينحفظ مع المشروع، فلو حذفه من الفلاتر المشروع ما يتغير */
  const uRec = () => { const d = LOOKS[S.preset]; return d && d[2] && d[2].xmp || undefined; }, uFix = o => { if(!LOOKS[o.preset]){ if(o.pu && 'u:' + o.pu.id === o.preset) regist(o.pu); else o.preset = 'none'; } delete o.pu; return o; };
  const snap = () => JSON.stringify({bg:S.bg || 0, ratio:S.ratio, z:S.z, cx:S.cx, cy:S.cy, preset:S.preset, pu:uRec(), k:S.k, adj:S.adj, dn:S.dn, layers:S.layers.map(o => ({...o, box:undefined}))});
  const undoBtn = () => { host.querySelectorAll('[data-undo]').forEach(b => b.disabled = !hist.length); };
  function commit(){ clearTimeout(hTm); if(!S.img || !last) return; const n = snap(); if(n === last) return; hist.push([last, lastSel]); if(hist.length > 80) hist.shift(); last = n; lastSel = S.sel; undoBtn(); touch(); }
  let lastSel = -1; const later = () => { clearTimeout(hTm); hTm = setTimeout(() => held ? later() : commit(), 450); };
  function resetHist(){ clearTimeout(hTm); hist.length = 0; last = snap(); lastSel = S.sel; undoBtn(); }
  function undo(){ commit(); const h = hist.pop(); if(!h) return; picking = null; hint.classList.add('off'); const o = uFix(JSON.parse(h[0])); Object.assign(S, o); setAl(); last = h[0]; S.sel = Math.min(h[1], S.layers.length - 1); lastSel = S.sel;
    ratio(S.ratio); const y = P.scrollTop, g = lang; select(S.sel); lang = g; render(); P.scrollTop = y; dirty(true); undoBtn(); dnSync(); touch(); }
  host.addEventListener('pointerdown', () => held = true, true); ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, () => held = false, true));
  $('#dzUndo').onclick = undo;
  function dirty(b){ later(); if(b) dBase = true; if(!raf) raf = requestAnimationFrame(() => { raf = 0; paint(); }); }
  function paint(){ if(!S.img) return; if(dBase){ dBase = false; drawPhoto(base, params(S.preset, S.k, S.adj)); }
    const W = cv.width, H = cv.height, k = W / CW; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, W, H); cx.drawImage(base, 0, 0); S.layers.forEach(o => liveLayer(o, W, H));
    const o = L(); if(o && o.box){ cx.save(); cx.translate(o.x * W, o.y * H); cx.rotate(o.rot); cx.lineWidth = 1.2 * k; cx.strokeStyle = 'rgba(255,255,255,.95)'; cx.shadowColor = 'rgba(0,0,0,.6)'; cx.shadowBlur = 3 * k; const bw = o.box.w / 2, bh = o.box.h / 2; cx.strokeRect(-bw, -bh, bw * 2, bh * 2); cx.fillStyle = '#fff';
      [[-bw, -bh], [bw, -bh], [-bw, bh], [bw, bh]].forEach(([x, y]) => { cx.beginPath(); cx.arc(x, y, 4.5 * k, 0, 7); cx.fill(); }); cx.restore(); }
    drawRing(W, H, k);
    if(touching){ cx.save(); cx.strokeStyle = '#F4B860'; cx.lineWidth = 1.2 * k; cx.beginPath(); if(guide[0]){ cx.moveTo(W / 2, 0); cx.lineTo(W / 2, H); } if(guide[1]){ cx.moveTo(0, H / 2); cx.lineTo(W, H / 2); } cx.stroke(); cx.restore(); } }

  /* ---------- اللمس: صبع يحرّك، صبعين يكبّر ويلف ---------- */
  const pts = new Map(), TAP = MOUSE ? 4 : 8; let g0 = null, moved = 0;
  const loc = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  function hit([x, y]){ const k = cv.width / CW; for(let i = S.layers.length - 1; i >= 0; i--){ const o = S.layers[i]; if(!o.box) continue; const dx = (x - o.x) * cv.width, dy = (y - o.y) * cv.height, c = Math.cos(-o.rot), s = Math.sin(-o.rot);
      if(Math.abs(dx * c - dy * s) < Math.max(o.box.w / 2, 24 * k) && Math.abs(dx * s + dy * c) < Math.max(o.box.h / 2, 24 * k)) return i; } return -1; }
  function grab(){ const a = [...pts.values()], o = L(); g0 = {a:a.map(p => [...p]), o:o && {x:o.x, y:o.y, size:o.size, rot:o.rot}, z:S.z, cx:S.cx, cy:S.cy, b:{...S.adj}, photo:g0 ? g0.photo : false}; }
  cv.addEventListener('pointerdown', e => { e.preventDefault(); if(document.activeElement === txt) txt.blur(); const p = loc(e);
    if(picking && picking.raw && cut){ const f = picking, x = clamp(p[0] * cut.width | 0, 3, cut.width - 4), y = clamp(p[1] * cut.height | 0, 3, cut.height - 4), q = cut.getContext('2d').getImageData(x - 3, y - 3, 7, 7).data, m = [0, 0, 0]; for(let i = 0; i < q.length; i += 4) for(let j = 0; j < 3; j++) m[j] += q[i + j] / 49; picking = null; f(m); return; }
    if(picking){ const d = base.getContext('2d').getImageData(clamp(p[0] * base.width | 0, 0, base.width - 1), clamp(p[1] * base.height | 0, 0, base.height - 1), 1, 1).data, f = picking; picking = null; f('#' + [0, 1, 2].map(i => d[i].toString(16).padStart(2, '0')).join('')); return; }
    try{ cv.setPointerCapture(e.pointerId); }catch(_){} pts.set(e.pointerId, p); touching = true;
    if(pts.size === 1){ moved = 0; const i = PRO() && pm === 'photo' ? -1 : hit(p); g0 = {photo:i < 0, tap:i, was:i >= 0 && i === S.sel}; if(i >= 0 && i !== S.sel) select(i); clearTimeout(pkT); if(i < 0 && S.img) pkT = setTimeout(() => { if(pts.size === 1 && moved < TAP) peek(true); }, 380); } else { clearTimeout(pkT); peek(false); } grab(); });
  /* Blur مفتوح: السحب يحرك مكان التركيز، وصبعين يكبرونه (ويلفون الخط)، والضغطة تنقله */
  const focus = () => PRO() && pm === 'photo' && po && panel === 'bl' && S.adj.bt < 2; let ringT = 0; const ring = () => { ringT = Date.now() + 1100; setTimeout(() => dirty(), 1150); }, blOn = () => { if(!S.adj.bl) S.adj.bl = .45; };
  function drawRing(W, H, k){ if(!focus() || !S.adj.bl || Date.now() > ringT) return; const a = S.adj, U = Math.max(W, H), r = a.bs * .7 * U, f = r + (.03 + a.bf * .6) * U; cx.save(); cx.translate(a.bx * W, a.by * H); cx.lineWidth = 1.5 * k; cx.strokeStyle = '#fff'; cx.shadowColor = 'rgba(0,0,0,.7)'; cx.shadowBlur = 4 * k;
    if(a.bt === 1){ cx.rotate(a.ba * Math.PI / 180); for(const [q, d] of [[r, 0], [f, 1]]){ cx.setLineDash(d ? [6 * k, 6 * k] : []); cx.globalAlpha = d ? .6 : 1; cx.beginPath(); for(const s of [-q, q]){ cx.moveTo(-2 * U, s); cx.lineTo(2 * U, s); } cx.stroke(); } } else for(const [q, d] of [[r, 0], [f, 1]]){ cx.setLineDash(d ? [6 * k, 6 * k] : []); cx.globalAlpha = d ? .6 : 1; cx.beginPath(); cx.arc(0, 0, q, 0, 7); cx.stroke(); }
    cx.setLineDash([]); cx.globalAlpha = 1; cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(0, 0, 3.5 * k, 0, 7); cx.fill(); cx.restore(); }
  /* ضغط مطوّل على الصورة: يبيّن الأصل قبل التعديلات، وتشيل صبعك ترجع */
  let pkT = 0, pk = null, pking = false;
  function peek(on){ if(!on){ if(pk) pk.hidden = true; pking = false; return; } if(!S.img || S.bg) return;
    if(!pk){ pk = document.createElement('div'); pk.className = 'dz-peek'; pk.innerHTML = '<canvas></canvas><span>الأصل</span>'; cv.parentNode.append(pk); }
    const c = pk.firstChild, k = crop(); c.width = cv.width; c.height = cv.height; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(S.img, k.x, k.y, k.w, k.h, 0, 0, c.width, c.height);
    Object.assign(pk.style, {left:cv.offsetLeft + 'px', top:cv.offsetTop + 'px', width:cv.offsetWidth + 'px', height:cv.offsetHeight + 'px'}); pk.hidden = false; pking = true; }
  cv.addEventListener('pointermove', e => { if(!pts.has(e.pointerId) || !g0) return; pts.set(e.pointerId, loc(e)); const a = [...pts.values()], o = L(), px = p => [p[0] * CW, p[1] * CH];
    const c0 = g0.a.length > 1 ? [(g0.a[0][0] + g0.a[1][0]) / 2, (g0.a[0][1] + g0.a[1][1]) / 2] : g0.a[0], c1 = a.length > 1 ? [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2] : a[0], dx = c1[0] - c0[0], dy = c1[1] - c0[1];
    if(pking) return; moved = Math.max(moved, Math.hypot(dx * CW, dy * CH)); if(moved >= TAP) clearTimeout(pkT); if(moved < TAP && a.length < 2) return;
    let k = 1, r = 0; if(a.length > 1 && g0.a.length > 1){ moved = 99; const [p, q] = g0.a.map(px), [u, v] = a.map(px); k = Math.hypot(u[0] - v[0], u[1] - v[1]) / Math.max(1, Math.hypot(p[0] - q[0], p[1] - q[1])); r = Math.atan2(v[1] - u[1], v[0] - u[0]) - Math.atan2(q[1] - p[1], q[0] - p[0]); }
    if(o && (!g0.photo || a.length > 1)){ o.size = clamp(g0.o.size * k, .02, o.im ? 4 : 1.2); let t = g0.o.rot + r; if(a.length > 1){ const s = Math.round(t / (Math.PI / 4)) * Math.PI / 4; if(Math.abs(t - s) < .06) t = s; o.rot = Math.atan2(Math.sin(t), Math.cos(t)); }
      let x = clamp(g0.o.x + dx, -.1, 1.1), y = clamp(g0.o.y + dy, -.1, 1.1); guide = [Math.abs(x - .5) < .014, Math.abs(y - .5) < .014]; o.x = guide[0] ? .5 : x; o.y = guide[1] ? .5 : y; dirty(); }
    else if(g0.photo && focus()){ blOn(); const q = g0.b; S.adj.bx = clamp(q.bx + dx, 0, 1); S.adj.by = clamp(q.by + dy, 0, 1); if(a.length > 1){ S.adj.bs = clamp((q.bs + .05) * k - .05, 0, 1); if(S.adj.bt === 1) S.adj.ba = Math.round(((q.ba + r * 180 / Math.PI + 90) % 180 + 180) % 180 - 90); } ring(); dirty(true); }
    else if(g0.photo && !S.bg){ S.z = clamp(g0.z * k, 1, 5); const c = crop(); S.cx = g0.cx - dx * c.w / S.img.width; S.cy = g0.cy - dy * c.h / S.img.height; crop(); dirty(true); } });
  const up = e => { if(!pts.delete(e.pointerId)) return; clearTimeout(pkT); if(pking){ peek(false); if(!pts.size){ touching = false; g0 = null; dirty(true); lastTap = [-2, 0]; } else grab(); return; } if(pts.size){ grab(); return; } if(g0 && g0.photo && focus()){ if(moved < TAP){ blOn(); const p = loc(e); S.adj.bx = clamp(p[0], 0, 1); S.adj.by = clamp(p[1], 0, 1); } ring(); const y = P.scrollTop; render(); P.scrollTop = y; } const reopen = PRO() && g0 && g0.was && moved < TAP && L() && !L().im; if(g0 && moved < TAP && g0.photo && S.sel >= 0 && !(PRO() && pm === 'photo')) select(-1); touching = false; const ph = g0 && g0.photo; guide = [0, 0]; g0 = null; dirty(ph); if(panel === 'place') render(); const now = Date.now(), tapI = moved < TAP && L() && !L().im ? S.sel : -2; wantTE = reopen || (tapI >= 0 && tapI === lastTap[0] && now - lastTap[1] < 450); lastTap = [tapI, now]; };
  /* ضغطة برا الصورة (المساحة السودا أو فراغ الشريط اللي فوق) تشيل التحديد مثل الضغط على الصورة. الأزرار ما تتأثر */
  let out0 = null; const outOf = e => S.img && S.sel >= 0 && !picking && !(PRO() && pm === 'photo') && !e.target.closest('canvas,button,input,label,textarea,.dz-panel,.dz-tx') && !!e.target.closest('.dz-stage,.dz-pt');
  host.addEventListener('pointerdown', e => { out0 = outOf(e) && hit(loc(e)) < 0 ? [e.pointerId, e.clientX, e.clientY] : null; });
  host.addEventListener('pointerup', e => { const o = out0; out0 = null; if(!o || o[0] !== e.pointerId || Math.hypot(e.clientX - o[1], e.clientY - o[2]) > 12) return; if(document.activeElement === txt) txt.blur(); select(-1); });
  host.addEventListener('pointercancel', () => { out0 = null; });
  let wantTE = false, lastTap = [-2, 0];
  const goTE = () => { if(wantTE && PRO() && L() && !L().im){ wantTE = false; lastTap = [-2, 0]; te(false); } }; cv.addEventListener('touchend', goTE); cv.addEventListener('click', goTE);
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('dblclick', () => { if(L() && !PRO()) txt.focus(); });
  if(MOUSE) addEventListener('keydown', e => { if(!(e.metaKey || e.ctrlKey) || e.shiftKey || e.code !== 'KeyZ' || !document.body.classList.contains('dz-full') || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) return; e.preventDefault(); if(hist.length || S.img) undo(); });
  cv.addEventListener('wheel', e => { e.preventDefault(); const o = L(), dl = e.deltaY || e.deltaX, k = dl < 0 ? 1.06 : .94; if(o && e.shiftKey){ o.rot += (dl < 0 ? -1 : 1) * Math.PI / 90; dirty(); return; } if(o) o.size = clamp(o.size * k, .02, o.im ? 4 : 1.2); else if(focus()){ blOn(); S.adj.bs = clamp((S.adj.bs + .05) * k - .05, 0, 1); ring(); render(); } else S.z = clamp(S.z * k, 1, 5); dirty(!o); }, {passive:false});

  /* ---------- الكلمات ---------- */
  const PHT = 'اكتب هني';
  /* كلمة انضافت وما انكتب فيها شي: تنشال أول ما يطلع منها */
  function prune(i){ const j = S.layers.findIndex((o, k) => o.ph && o.t === PHT && k !== i); if(j < 0) return i; S.layers.splice(j, 1); return i > j ? i - 1 : i; }
  function select(i){ i = prune(i); S.sel = i; const o = L(), lf = o && byId[o.font]; if(lf) lang = lf.own ? 'own' : lf.g[0] === 'e' ? 'en' : 'ar'; if(lf && lf.own) fgroup.own = lf.l; txt.value = o && !o.im && !(PRO() && o.t === PHT) ? o.t : ''; txt.disabled = !o || !!o.im; txt.placeholder = o ? 'اكتب كلمتك' : 'اضغط على الكلمة عشان تعدلها'; grow(); if(!PH(panel)) render(); dirty(); proSel(); }
  const grow = () => { txt.style.height = '42px'; txt.style.height = Math.min(88, Math.max(42, txt.scrollHeight + 2)) + 'px'; };
  txt.oninput = () => { const o = L(); if(o){ o.t = PRO() ? txt.value.trim() ? txt.value : PHT : txt.value; if(o.t === PHT) o.ph = 1; else delete o.ph; dirty(); } const h = txt.offsetHeight; grow(); if(h !== txt.offsetHeight) layout(); };
  txt.onfocus = () => { if(PRO()){ wrOn(); return; } if(txt.value === PHT) txt.select(); };
  txt.onblur = () => { if(PRO()){ wrOff(); return; } setTimeout(() => { scrollTo(0, 0); fit(); }, 60); };
  /* الكتابة على الصورة: وقت الكيبورد القسم يصير بمقاس المساحة اللي فوقه (الصورة والخانة بس)، وبعده ترجع الخطوط تحت */
  const vv = window.visualViewport; let wr = false, fullH = 0, wrT = 0, h0 = '';
  const kbUp = () => !!vv && vv.height < fullH * .8;
  /* الآيفون يعطي offsetTop قديم بعد ما ترجع الصفحة مكانها، فكان القسم ينزل وتروح خانة الكتابة تحت شريط الكيبورد. نثبت فوق ونرجع الصفحة للصفر.
     وقبل ما يطلع الكيبورد نحجز مكانه، عشان الآيفون ما يسحب الصفحة */
  let kbH = 0, kbT = [];
  function wrFit(){ if(!wr) return; const k = kbUp(), e = !k && kbH; host.classList.toggle('kb', k || !!e); if(k){ kbH = 0; if(scrollY || scrollX || vv.offsetTop) scrollTo(0, 0); try{ localStorage.setItem('dz_kb', JSON.stringify([innerWidth, Math.round(vv.height)])); }catch(x){} }
    host.style.top = k || e ? '0px' : ''; host.style.height = k ? vv.height + 'px' : e ? e + 'px' : h0; layout(); }
  function kbGuess(){ if(!vv || !navigator.maxTouchPoints || MOUSE || kbUp()) return 0; let g = null; try{ g = JSON.parse(localStorage.getItem('dz_kb')); }catch(x){} return g && g[0] === innerWidth && g[1] < fullH * .8 ? g[1] : Math.round(fullH * .5); }
  function wrOn(){ clearTimeout(wrT); if(!wr){ fullH = Math.max(innerHeight, vv ? vv.height : 0); h0 = host.style.height; } else if(kbUp()){ grow(); wrFit(); return; } wr = true; host.classList.add('wr'); kbH = kbGuess(); grow(); wrFit(); kbT.forEach(clearTimeout); kbT = [150, 350, 600, 900, 1400].map((t, i, a) => setTimeout(() => { if(i === a.length - 1) kbH = 0; wrFit(); }, t)); }
  /* الخانة ما تختفي إلا بعد ما ينزل الكيبورد كامل، وإلا يعلق شريطه بالآيفون */
  function wrOff(){ kbH = 0; kbT.forEach(clearTimeout); const t0 = Date.now(), go = () => { if(document.activeElement === txt) return; if(kbUp() && Date.now() - t0 < 1200){ wrT = setTimeout(go, 60); return; } wr = false; host.classList.remove('wr', 'kb'); host.style.top = ''; scrollTo(0, 0); fit(); }; clearTimeout(wrT); wrT = setTimeout(go, 60); }
  const kbDown = async () => { const a = document.activeElement; if(a && /^(INPUT|TEXTAREA)$/.test(a.tagName)) a.blur(); for(let i = 0; i < 25 && wr; i++) await new Promise(r => setTimeout(r, 60)); };
  if(vv){ vv.addEventListener('resize', wrFit); vv.addEventListener('scroll', wrFit); }
  $('#dzTok').onpointerdown = e => e.preventDefault(); $('#dzTok').onclick = () => txt.blur();
  $('#dzAdd').onclick = () => { const p = lastTxt(), o = newLayer('', p); o.y = clamp((p ? p.y : .3) + .18, .12, .88); o.rot = 0; S.layers.push(o); select(S.layers.length - 1); txt.focus(); };
  let pickN = 0;
  async function setFont(id){ const o = L(); if(!o) return; const n = ++pickN, mark = x => P.querySelectorAll('.dz-f').forEach(b => b.classList.toggle('on', b.dataset.f === x)); mark(id);
    const b = P.querySelector('[data-f="' + id + '"]'), slow = setTimeout(() => b && b.classList.add('ld'), 120);
    try{ await Promise.race([loadFont(id), new Promise((_, no) => setTimeout(no, 12000))]); if(n === pickN){ o.font = id; const f = byId[id]; if(f.w) o.w = clamp(o.w, f.w[0], f.w[1]); dirty(); favB();
      if((f.g[0] === 'e' || f.l === 'en') && /[\u0600-\u06FF]/.test(o.t)) say('هالخط إنجليزي، اكتب الكلمة بالإنجليزي'); } }
    catch(e){ if(n === pickN) mark(o.font); say('هالخط ما نزل بعد، يحتاج نت أول مرة'); } clearTimeout(slow); if(b) b.classList.remove('ld'); }

  /* ---------- اللوحات ---------- */
  const SW = ['#ffffff', '#000000', '#F4B860', '#E9D3A7', '#C98B4B', '#8A4B2A', '#E5302A', '#FF6B4A', '#FFD23F', '#7DDC9B', '#2E7D5B', '#4CC9F0', '#2563EB', '#7C4DFF', '#FF5CA8', '#9AA0A6'];
  const sws = (cur, key) => `<div class="dz-row sws" data-k="${key}"><label class="dz-sw dz-any" aria-label="أي لون"><input type="color" value="${cur}"></label><button class="dz-sw dz-drop" data-pick aria-label="لون من الصورة">${ic('pick')}</button>${SW.map(c => `<button class="dz-sw${c.toLowerCase() === cur.toLowerCase() ? ' on' : ''}" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`;
  const SL = {}; // اسم الشريط → [العنوان, أقل, أكثر, خطوة, قراءة, كتابة, عرض]
  const PH = p => TABS.some(t => t[0] === p && t[2] === 'photo');
  /* أشرطة التعديل: الاسم فوق والرقم يمينه والشريط بعرض الشاشة. ضغطتين على الاسم ترجعه للأصل */
  const sg = v => (v > 0 ? '+ ' : v < 0 ? '− ' : '') + Math.abs(v), lrs = {};
  const lr = (k, n, a, b, o = {}) => { const m = o.m || 100, d = lrs[k] = {k, m, def:o.def !== undefined ? o.def : D0[k], neg:o.neg ? -1 : 1, show:o.show || (a < 0 ? sg : v => v), z:(Math.max(a, o.z || 0) - a) / (b - a) * 100, a, b}, v = Math.round(S.adj[k] * m * d.neg * 100) / 100;
    SL[k] = [n, a, b, 1, null, x => { S.adj[k] = x / m * d.neg; }, d.show]; return `<label class="dz-lr${o.c ? ' c-' + o.c : ''}"><span data-lr="${k}">${n}</span><input type="range" min="${a}" max="${b}" step="${o.st || 1}" value="${v}" data-s="${k}" aria-label="${n}" style="--z:${d.z};--p:${(v - a) / (b - a) * 100}"><output>${d.show(v)}</output></label>`; };
  const old = l => l.filter(([k]) => S.adj[k]).map(([k, n]) => lr(k, n, -100, 100)).join('');   // أشرطة المشاريع القديمة: تطلع بس إذا المشروع مستخدمها
  const stab = (key, l) => `<div class="dz-st">${l.map(([k, n, ks]) => `<button data-st="${key}${k}" class="${(key === 'f' ? ftab : dtab) === k ? 'on' : ''}">${n}${ks() ? '<i></i>' : ''}</button>`).join('')}</div>`;
  let mxi = 0; const MXC = [['Red', '#d8453c', '#cf3f86', '#dd7a2e'], ['Orange', '#e08a34', '#d8453c', '#dcc23a'], ['Yellow', '#dcc83c', '#e08a34', '#5fae48'], ['Green', '#55a94a', '#dcc83c', '#3fb3ad'], ['Aqua', '#3fb6b2', '#55a94a', '#3f7fd6'], ['Blue', '#3f7fd6', '#3fb6b2', '#8a5bd0'], ['Purple', '#8a5bd0', '#3f7fd6', '#cf4f9f'], ['Magenta', '#cf4f9f', '#8a5bd0', '#d8453c']];
  const moved0 = (...ks) => ks.some(k => Math.abs(S.adj[k] - D0[k]) > 1e-4), KEYS = {lt:['ex', 'ct', 'hl', 'shd', 'wh', 'bk', 'bri', 'con'], cl:['tp', 'tn', 'vb', 'st', 'warm', 'sat'], fx:['tx', 'cl', 'dh', 'fade', 'vig', 'vm', 'vf', 'vr', 'grain', 'gz', 'gh', 'gw', 'gwr'], dt:['shp', 'sr', 'sd', 'sm'], bl:['bl', 'bs', 'bf', 'bx', 'by', 'bt', 'ba'], mx:[...'hsl'].flatMap(c => MXC.map((_, i) => c + i))}, ACT = {...KEYS, bl:['bl'], fx:['tx', 'cl', 'dh', 'fade', 'vig', 'grain', 'gw'], dt:['shp']};
  const rst = k => `<button class="dz-rst" data-rs="${k}"${moved0(...KEYS[k]) || (k === 'dt' && dnOn()) ? '' : ' disabled'}>Reset</button>`;
  const WBS = [['As shot', 0, 0], ['Auto'], ['Daylight', .1, 0], ['Cloudy', .2, .02], ['Shade', .32, .04], ['Tungsten', -.45, 0], ['Fluorescent', -.3, .12], ['Flash', .13, 0]]; let wbAuto = null;
  const wbNow = () => { const {tp, tn} = S.adj; if(wbAuto && wbAuto.tp === tp && wbAuto.tn === tn && (tp || tn)) return 1; return WBS.findIndex(w => w.length > 1 && w[1] === tp && w[2] === tn); };
  function setWB(o){ Object.assign(S.adj, o); render(); dirty(true); mods(); }
  function mods(){ host.querySelectorAll('.dz-pn [data-g=photo] [data-t]').forEach(b => { const k = b.dataset.t; b.classList.toggle('mod', ACT[k] ? moved0(...ACT[k]) || (k === 'dt' && dnOn()) : k === 'filter' ? S.preset !== 'none' : false); }); const mb = (t, v) => { const b = host.querySelector(`.dz-pn [data-g=main] [data-t=${t}]`); if(b) b.classList.toggle('mod', !!v); }; mb('img', S.preset !== 'none'); mb('adj', Object.keys(ACT).some(k => moved0(...ACT[k])) || dnOn()); const x = P.querySelector('.dz-rst'); if(x) x.disabled = !(moved0(...KEYS[x.dataset.rs]) || (x.dataset.rs === 'dt' && dnOn())); mxH(); }
  function mxH(){ const h = host.querySelector('.dz-mxh'); h.hidden = panel !== 'mx'; if(!h.hidden){ h.firstChild.textContent = MXC[mxi][0]; h.lastChild.disabled = !moved0(...KEYS.mx); } }
  const sl = (key, ...d) => { SL[key] = d; const [n, a, b, st, get, , show] = d, v = Math.round(get() * 10) / 10; return `<label class="dz-sl"><span>${n}</span><input type="range" min="${a}" max="${b}" step="${st}" value="${v}" data-s="${key}"><output>${show ? show(v) : v}</output></label>`; };
  const pc = v => Math.round(v) + '%', no = '<div class="dz-no">اضغط على الكلمة بالصورة عشان تعدلها،<br>أو أضف كلمة جديدة</div>';
  const SHM = {none:['بدون'], soft:['ناعم', {d:.05, b:.14, op:.6, c:'#000000'}], strong:['قوي', {d:.06, b:.2, op:1, c:'#000000'}], hard:['حاد', {d:.06, b:0, op:1, a:45}], '3d':['ثلاثي الأبعاد', {d:.14, b:0, op:1, a:45}], neon:['نيون', {d:0, b:.3, op:1}]};
  const VIEW = {
    font(){ const o = L(); if(!o) return no; const own = lang === 'own', fv = lang === 'fav', cur = fv ? favG() : fgroup[lang], mine = FONTS.filter(f => f.own), isF = FAV.includes(o.font);
      const G = {ar:[['all', 'الكل'], ['b', 'عريض'], ['k', 'كوفي'], ['n', 'نسخ'], ['h', 'خط يد ورقعة'], ['s', 'بسيط']], en:[['all', 'الكل'], ['eb', 'عريض'], ['es', 'خط يد'], ['ec', 'كلاسيك'], ['em', 'بسيط'], ['ed', 'ديكور']], own:mine.length ? [['ar', 'عربي'], ['en', 'إنجليزي']] : [], fav:[['ar', 'عربي'], ['en', 'إنجليزي'], ['own', 'خطوطي']]}[lang];
      const ls = fv ? favL(cur) : own ? mine.filter(f => f.l === cur) : FONTS.filter(f => !f.own && (f.g[0] === 'e') === (lang === 'en') && (cur === 'all' || f.g === cur)); let off = false; try{ off = localStorage.getItem('dz_fonts_off') === VER; }catch(e){}
      return `<div class="dz-lang">${[['fav', 'المفضلة'], ['ar', 'عربي'], ['en', 'إنجليزي'], ['own', 'خطوطي']].map(([k, n]) => `<button class="${k === lang ? 'on' : ''}" data-lang="${k}">${n}</button>`).join('')}</div>` + `<div class="dz-row">${PRO() ? '' : `<button class="dz-chip dz-fav${isF ? ' on' : ''}" data-fav>${ic('star')}${isF ? 'بالمفضلة' : 'أضف للمفضلة'}</button>`}${own ? `<button class="dz-chip" data-own>${ic('plus')}أضف خطوط</button>` : ''}${G.map(([k, n]) => `<button class="dz-chip${k === cur ? ' on' : ''}" data-g="${k}">${n}</button>`).join('')}</div>` + (fv && !ls.length ? '<div class="dz-no">ما عندك خطوط هني للحين.<br>اختار خط واضغط «أضف للمفضلة»</div>' : '') +
        `<div class="dz-fonts${lang === 'en' || (fv && cur === 'en') ? ' en' : ''}">${ls.map(f => `<button class="dz-f${f.id === o.font ? ' on' : ''}${f.own ? ' own' : ''}" data-f="${f.id}"${f.own ? '' : ` style="font-family:'dzp-${f.id}'${f.n.length > 9 ? ';font-size:16px' : ''}"`}>${f.own ? `<span style="font-family:'dz-${f.id}'">${f.l === 'en' ? 'Desert' : 'كشتة'}</span><small dir="auto">${esc(f.n)}</small>` : esc(f.n)}</button>`).join('')}</div>` +
        (fv ? '' : own ? `<div class="dz-off"><span>${mine.length ? 'محفوظة بجوالك بس، وتشتغل بدون نت.' : 'عندك خطوط (TTF أو OTF)؟ أضفها، تقدر تختار أكثر من ملف مرة وحدة. تظل محفوظة بجوالك.'}</span></div>` + pkRow() : `<div class="dz-off"><span>${off ? 'كل الخطوط محفوظة، تشتغل بدون نت' : 'الخط ينزل لما تختاره. بتطلع البر؟ نزّلهم كلهم.'}</span>${off ? '' : '<button class="dz-chip" data-all>نزّل الكل · ' + (FONTS.reduce((a, f) => a + (f.kb || 0), 0) / 1024).toFixed(1) + ' ميقا</button>'}</div>`); },
    color(){ const o = L(); if(!o) return no; if(!o.c2) target = 'c1'; return `<div class="dz-row"><button class="dz-chip${o.c2 ? '' : ' on'}" data-x="one">لون واحد</button><button class="dz-chip${o.c2 ? ' on' : ''}" data-x="two">لونين متدرجين</button>${o.c2 ? `<button class="dz-chip" data-x="dir">${o.gv ? 'من فوق لتحت' : 'من اليمين لليسار'}</button>` : ''}</div>` +
      (o.c2 ? `<div class="dz-row"><button class="dz-chip${target === 'c1' ? ' on' : ''}" data-x="c1">اللون الأول</button><button class="dz-chip${target === 'c2' ? ' on' : ''}" data-x="c2">اللون الثاني</button></div>` : '') + sws(o[target], 'text') + sl('op', 'الشفافية', 0, 95, 1, () => 100 - o.op * 100, v => o.op = 1 - v / 100, pc); },
    shadow(){ const o = L(); if(!o) return no; const s = o.sh, d3 = s.m === '3d'; return `<div class="dz-row">${Object.entries(SHM).map(([k, v]) => `<button class="dz-chip${s.m === k ? ' on' : ''}" data-sh="${k}">${v[0]}</button>`).join('')}</div>` + (s.m === 'none' ? '' : sws(s.c, 'shadow') +
      sl('sop', 'القوة', 5, 100, 1, () => s.op * 100, v => s.op = v / 100, pc) + (d3 ? '' : sl('sb', 'النعومة', 0, 60, 1, () => s.b * 100, v => s.b = v / 100, v => v)) + sl('sd', d3 ? 'العمق' : 'البعد', 0, 50, 1, () => s.d * 100, v => s.d = v / 100, v => v) + sl('sa', 'الاتجاه', 0, 360, 5, () => s.a, v => s.a = v, v => v + '°')); },
    stroke(){ const o = L(); if(!o) return no; return sl('stw', 'سماكة الحد', 0, 20, 1, () => o.st.w * 100, v => o.st.w = v / 100, v => v || 'بدون') + sws(o.st.c, 'stroke'); },
    kash(){ const o = L(); if(!o) return no; const ws = kWords(o.t), kw = o.kw || [];
      if(!ws.some(w => kSpot(w) >= 0)) return `<div class="dz-no">المدّ للحروف العربية اللي تتصل ببعض.<br>اكتب كلمة عربية وجرب</div>`;
      return `<div class="dz-kh"><span>${ic('t_kash')}المدّ التلقائي<small>يمد السطور القصيرة لين تصير بطول أطول سطر</small></span><button class="dz-tg${o.ka ? ' on' : ''}" data-ka aria-label="المد التلقائي"><i></i></button></div>
        <div class="dz-kw">${ws.map((w, i) => { const at = kSpot(w), n = kw[i] || 0; return `<div class="dz-kc${at < 0 ? ' off' : ''}"><button data-kp="${i}"${at < 0 || n >= 40 ? ' disabled' : ''} aria-label="مد أكثر">${ic('plus')}</button><span style="font-family:'dz-${o.font}','Readex Pro'">${esc(kIns(w, at, n))}</span><button data-km="${i}"${n <= 0 ? ' disabled' : ''} aria-label="مد أقل"><svg viewBox="0 0 24 24"><path d="M5 12l14 0"/></svg></button></div>`; }).join('')}</div>`; },
    place(){ const o = L(); if(!o) return no; const f = byId[o.font] || {}; return `<div class="dz-row">${[['right', 'ar'], ['center', 'ac'], ['left', 'al']].map(([k, i]) => `<button class="dz-chip${o.align === k ? ' on' : ''}" data-al="${k}" aria-label="محاذاة">${ic(i)}</button>`).join('')}<button class="dz-chip" data-do="mid">بالنص</button><button class="dz-chip" data-do="dup">نسخ</button><button class="dz-chip" data-do="front">قدّام</button><button class="dz-chip" data-do="del">حذف</button></div>` +
      sl('size', 'الحجم', 2, 80, .5, () => Math.min(80, o.size * 100), v => o.size = v / 100, v => Math.round(v)) + (f.w ? sl('w', 'سماكة الخط', f.w[0], f.w[1], 10, () => clamp(o.w, ...f.w), v => o.w = v, v => v) : '') + sl('rot', 'الميلان', -180, 180, 1, () => Math.round(o.rot * 180 / Math.PI), v => o.rot = v * Math.PI / 180, v => v + '°') + sl('lh', 'بين السطور', 60, 250, 5, () => o.lh * 100, v => o.lh = v / 100, pc); },
    filter(){ if(lgroup !== 'fav' && !FL.groups().some(g => g[0] === lgroup)) lgroup = (FL.groups()[0] || ['fav'])[0]; const ls = ['none', ...FL.list(lgroup)], hid = S.preset !== 'none' && !ls.includes(S.preset) && (LOOKS[S.preset][1] === '-' ? lgroup === 'all' || lgroup === 'base' : LOOKS[S.preset][1] === '~' && !FL.isOwn(S.preset)); if(hid) ls.push(S.preset);
      return `<div class="dz-row"><button class="dz-chip fm" data-fm="main" aria-label="أقسام الفلاتر">${ic('t_adj')}</button><button class="dz-chip fm st${lgroup === 'fav' ? ' on' : ''}" data-lg="fav" aria-label="المفضلة">${ic('star')}</button>${FL.groups().map(([k, n]) => `<button class="dz-chip${k === lgroup ? ' on' : ''}" data-lg="${FL.esc(k)}"><span dir="auto">${FL.esc(n)}</span></button>`).join('')}</div><div class="dz-row" data-keep style="margin-bottom:6px">${ls.map(k => { const n = FL.short(k, lgroup); return `<button class="dz-fl${S.preset === k ? ' on' : ''}" data-fl="${k}"><canvas width="132" height="156"></canvas><span dir="auto"${n.length > 9 ? ' class="lg"' : ''}>${FL.esc(n)}</span>${k !== 'none' && FL.isFav(k) ? `<em>${ic('star')}</em>` : ''}</button>` + (k === 'none' && lgroup === 'nit' ? `<button class="dz-fl dz-ncl${dnOn() ? ' on' : ''}" data-dn="${dnOn() ? 0 : 2}"><i>${ic('t_noise')}</i><span dir="auto" >Noise</span></button>` : ''); }).join('')}${ls.length < 2 ? `<p class="dz-fe">${lgroup === 'fav' ? 'اختار فلتر واضغط النجمة عشان ينضاف هني' : 'القسم فاضي'}</p>` : ''}</div>` + (S.preset === 'none' ? (PRO() ? '<div class="dz-slph">Choose a filter</div>' : '') : `<div class="dz-fk">${sl('k', 'Amount', 0, 100, 1, () => S.k * 100, v => S.k = v / 100, pc)}<button data-fm="fav" class="${FL.isFav(S.preset) ? 'on' : ''}" aria-label="المفضلة" aria-pressed="${FL.isFav(S.preset)}">${ic('star')}</button><button data-fm="one" aria-label="خيارات الفلتر">${ic('layers')}</button></div>`); },
    lt(){ return `<div class="dz-lh">${rst('lt')}</div>` + lr('ex', 'Exposure', -5, 5, {m:1, st:.05, show:v => (v > 0 ? '+ ' : v < 0 ? '− ' : '') + Math.abs(v).toFixed(2) + ' EV'}) + lr('ct', 'Contrast', -100, 100) + lr('hl', 'Highlights', -100, 100) + lr('shd', 'Shadows', -100, 100) + lr('wh', 'Whites', -100, 100) + lr('bk', 'Blacks', -100, 100) + old([['bri', 'Brightness'], ['con', 'Contrast 2']]); },
    cl(){ const w = wbNow(); return `<div class="dz-lh wb"><span>White balance</span><select data-wb aria-label="White balance">${w < 0 ? '<option selected>Custom</option>' : ''}${WBS.map(([n], i) => `<option value="${i}"${i === w ? ' selected' : ''}>${n}</option>`).join('')}</select><button class="dz-pk" data-wp aria-label="White balance selector">${ic('pick')}</button>${rst('cl')}</div>` +
      lr('tp', 'Temp', -100, 100, {c:'tp'}) + lr('tn', 'Tint', -100, 100, {c:'tn'}) + lr('vb', 'Vibrance', -100, 100, {c:'st'}) + lr('st', 'Saturation', -100, 100, {c:'st'}) + old([['warm', 'Warmth'], ['sat', 'Saturation 2']]); },
    mx(){ const [n, c, p, q] = MXC[mxi]; return `<div hidden>${rst('mx')}</div><div class="dz-mx" role="group" aria-label="Color">${MXC.map(([n, c], i) => `<button data-mx="${i}" class="${i === mxi ? 'on' : ''}" aria-label="${n}" aria-pressed="${i === mxi}" style="--c:${c}"><i></i><u${moved0('h' + i, 's' + i, 'l' + i) ? ' class="m"' : ''}></u></button>`).join('')}</div>` +
      `<div class="dz-mxs" style="--c:${c};--a:${p};--b:${q}">` + lr('h' + mxi, 'Hue', -100, 100, {c:'hh'}) + lr('s' + mxi, 'Saturation', -100, 100, {c:'hs'}) + lr('l' + mxi, 'Luminance', -100, 100, {c:'hl'}) + `</div>`; },
    bl(){ const t = S.adj.bt; return `<div class="dz-lh bl">${['Circle', 'Linear', 'Full'].map((n, i) => `<button class="dz-chip${i === t ? ' on' : ''}" data-bt="${i}">${n}</button>`).join('')}${rst('bl')}</div>` + lr('bl', 'Amount', 0, 100) + (t === 2 ? '' : lr('bs', 'Size', 0, 100) + lr('bf', 'Feather', 0, 100) + (t === 1 ? lr('ba', 'Angle', -90, 90, {m:1, show:v => v + '°'}) : '')); },
    fx(){ const T = {e:() => lr('tx', 'Texture', -100, 100) + lr('cl', 'Clarity', -100, 100) + lr('dh', 'Dehaze', -100, 100) + lr('fade', 'Fade', 0, 100),
        v:() => lr('vig', 'Amount', -100, 100, {neg:1}) + lr('vm', 'Midpoint', 0, 100) + lr('vr', 'Roundness', -100, 100) + lr('vf', 'Feather', 0, 100), g:() => lr('grain', 'Amount', 0, 100) + lr('gz', 'Size', 0, 100) + lr('gh', 'Roughness', 0, 100), w:() => lr('gw', 'Amount', 0, 100) + lr('gwr', 'Radius', 0, 100)};
      return stab('f', [['e', 'Effects', () => moved0('tx', 'cl', 'dh', 'fade')], ['v', 'Vignette', () => moved0('vig')], ['g', 'Grain', () => moved0('grain')], ['w', 'Glow', () => moved0('gw')]]) + T[ftab]() + `<div class="dz-lh end">${rst('fx')}</div>`; },
    dt(){ const d = S.dn, set = (k, v) => { d[k] = v / 100; P.querySelectorAll('[data-dn]').forEach(b => b.classList.remove('on')); tiles(); }, dl = (k, n) => { SL['dn' + k] = [n, 0, 100, 1, null, v => set(k, v), v => v]; const v = Math.round(d[k] * 100); return `<label class="dz-lr"><span data-lr="dn${k}">${n}</span><input type="range" min="0" max="100" value="${v}" data-s="dn${k}" aria-label="${n}" style="--z:0;--p:${v}"><output>${v}</output></label>`; };
      const T = {s:() => lr('shp', 'Sharpening', 0, 150, {c:'sh'}) + lr('sr', 'Radius', .5, 3, {m:1, st:.1, show:v => v.toFixed(1), z:.5}) + lr('sd', 'Detail', 0, 100) + lr('sm', 'Masking', 0, 100),
        n:() => dl('y', 'Noise reduction') + dl('d', 'Detail'), c:() => dl('c', 'Color noise reduction')};
      return stab('d', [['s', 'Sharpening', () => moved0('shp')], ['n', 'Noise', () => d.y > 0], ['c', 'Color noise', () => d.c > 0]]) + (dtab === 'n' ? `<div class="dz-row dz-dnr">${DNP.map(([n, v], i) => `<button class="dz-chip${v[0] === d.y && v[1] === d.c && v[2] === d.d ? ' on' : ''}" data-dn="${i}">${n}</button>`).join('')}</div>` : '') + T[dtab]() + (dtab === 's' ? '' : `<div class="dz-ba"><figure><canvas id="dzB4"></canvas><figcaption>Before</figcaption></figure><figure><canvas id="dzAf"></canvas><figcaption>After</figcaption></figure></div><p class="dz-lv" id="dzLv"></p>`) + `<div class="dz-lh end">${rst('dt')}</div>`; },
    iop(){ const o = L(); if(!o || !o.im) return ''; return sl('iop', 'الشفافية', 0, 95, 1, () => 100 - o.op * 100, v => o.op = 1 - v / 100, pc) + sl('isz', 'الحجم', 2, 300, 1, () => Math.round(o.size * 100), v => o.size = v / 100, v => Math.round(v)) + sl('irot', 'الميلان', -180, 180, 1, () => Math.round(o.rot * 180 / Math.PI), v => o.rot = v * Math.PI / 180, v => v + '°'); },
    logo(){ return LG.html(); }, stk(){ return SK.html(); },
    layers(){ const n = S.layers.length; return `<div class="dz-lyadd"><button class="dz-chip" data-la="txt">${ic('letter')}الكتابة</button><button class="dz-chip" data-la="img">${ic('addimg')}صورة فوق</button><button class="dz-chip" data-la="logo">${ic('logo')}LOGO</button></div>` +
      (n ? S.layers.map((o, i) => [o, i]).reverse().map(([o, i]) => `<div class="dz-ly${i === S.sel ? ' on' : ''}${o.hid ? ' hid' : ''}" data-ly="${i}"><span class="th">${o.im ? `<img src="${thumbOf(o.im)}" alt="">` : `<i style="font-family:'dz-${o.font}','dzp-${o.font}','Readex Pro';color:${o.c1}">${esc((o.t || 'نص').trim().slice(0, 2) || 'نص')}</i>`}</span><b dir="auto">${o.im ? 'صورة ' + o.im.slice(2) : esc((o.t || '').split('\n')[0].slice(0, 26) || 'نص فاضي')}</b>
        <button data-lh="${i}" aria-label="إخفاء">${ic(o.hid ? 'eyeoff' : 'eye')}</button><button data-lx="${i}" aria-label="مسح">${ic('trash')}</button><span class="gr" aria-label="اسحب عشان تغير الترتيب">${ic('grip')}</span></div>`).join('') : '') +
      (S.bg === 2 ? `<div class="dz-ly base"><span class="th"></span><b>من غير خلفية</b><button class="dz-chip nb" data-lh="bgadd">${ic('photo')}أضف خلفية</button></div>` : `<div class="dz-ly base${S.bg ? ' hid' : ''}" data-lbase><span class="th"><img src="${thumbOf('base')}" alt=""></span><b>الخلفية</b><small>اضغطها وعدّلها</small><button data-lh="bg" aria-label="إخفاء الخلفية">${ic(S.bg ? 'eyeoff' : 'eye')}</button><button data-lx="bg" aria-label="مسح الخلفية">${ic('trash')}</button></div>`); },
    crop(){ return `<div class="dz-row dz-crp">${Object.keys(RAT).map(k => rtile(k, S.ratio === k)).join('')}</div><p class="dz-cap">${MOUSE ? 'اسحب الصورة بالماوس، وكبّرها بالعجلة' : 'حرّك الصورة بصبع، وكبّرها بصبعين'}</p>`; } };
  let tall = ''; const fitNames = () => { const r = [...P.querySelectorAll('.dz-f:not(.own)')].map(b => { const t = document.createRange(); t.selectNodeContents(b); return [b, t.getBoundingClientRect().width, b.clientWidth - 12]; }); r.forEach(([b, w, m]) => { if(w > m && m > 0) b.style.fontSize = Math.max(9, parseFloat(getComputedStyle(b).fontSize) * m / w) + 'px'; }); };
  /* صور الفلاتر الصغيرة وجداولها تنحسب بخلفية (gradew.js) أول ما تنزل الصورة، فتكون جاهزة قبل ما تفتح القائمة */
  const FL = await presets({host, ic, LOOKS, GROUPS, regist, unregist, uid:PJ.uid, say, cur:() => S.preset, thumb:(c, k) => { const g = c.getContext('2d'); if(TC[k]){ const t = mk(132, 156); t.getContext('2d').putImageData(TC[k], 0, 0); g.drawImage(t, 0, 0, 44, 52); return; } if(!thumb) return; g.drawImage(thumb, 0, 0, 44, 52); const d = g.getImageData(0, 0, 44, 52); gradePx(d.data, 44, 52, k, 1, null, 17); if(k.startsWith('u:')) drop(k + '@17'); g.putImageData(d, 0, 0); }, changed:g => { if(g && S.preset === 'none') lgroup = g; if(po && panel === 'filter'){ bakeRun(); render(); P.querySelector('.dz-row .dz-chip.on')?.scrollIntoView({inline:'center', block:'nearest'}); } } });
  let thumb = null, TC = {}, bakeId = 0, GW = null; const GWURL = './design/gradew.js?v=' + VER, LKURL = new URL('./looks.js?v=' + VER, import.meta.url).href;
  const put1 = (k, px) => { TC[k] = new ImageData(px, 132, 156); if(panel === 'filter'){ const c = P.querySelector('[data-fl="' + k + '"] canvas'); if(c) c.getContext('2d').putImageData(TC[k], 0, 0); } };
  async function slow(id, keys, buf){ for(const k of keys){ if(id !== bakeId) return; if(TC[k]) continue; const d = new Uint8ClampedArray(buf.slice(0)); gradePx(d, 132, 156, k, 1, null, 17); put1(k, d); await new Promise(z => setTimeout(z, 24)); } }
  function bake(){ if(thumb || !S.img) return; const iw = S.img.width, ih = S.img.height, r = 132 / 156; let w = iw, h = iw / r; if(h > ih){ h = ih; w = h * r; } thumb = mk(132, 156); const g = thumb.getContext('2d', {willReadFrequently:true}); g.imageSmoothingQuality = 'high'; g.drawImage(S.img, (iw - w) / 2, (ih - h) / 2, w, h, 0, 0, 132, 156);
    TC = {}; const id = ++bakeId, buf = g.getImageData(0, 0, 132, 156).data.buffer; bq = [id, buf]; bakeRun(); }
  // القسم المفتوح أول، وبعده الباقي. لما تبدل القسم نرتب الدور من جديد
  let bq = null, jobN = 0;
  const defs = ks => ks.filter(k => k.startsWith('u:') && LOOKS[k]).map(k => LOOKS[k][2].xmp);
  function bakeRun(){ if(!bq || bq[0] !== bakeId) return; const [id, buf] = bq, now = FL.list(lgroup), nw = new Set([...now, S.preset]); Object.keys(TC).forEach(k => { if(k.startsWith('u:') && !nw.has(k)) delete TC[k]; }); const keys = [...new Set([...nw, ...Object.keys(LOOKS).filter(k => !k.startsWith('u:'))])].filter(k => LOOKS[k] && !TC[k]); if(!keys.length) return luts();
    try{ if(!GW){ GW = new Worker(GWURL); GW.onmessage = e => { const m = e.data; if(m.err){ GW.fail && GW.fail(); return; } if(m.lut){ seed(m.k, m.lut); return; } if(m.id === bakeId) put1(m.k, m.px); }; GW.onerror = () => { const f = GW && GW.fail; GW = null; f && f(); }; } GW.fail = () => slow(id, keys, buf); GW.postMessage({t:'th', id, job:++jobN, keys, defs:defs(keys), px:buf, w:132, h:156, looks:LKURL}); luts(); }catch(e){ slow(id, keys, buf); } }
  /* جداول القسم المفتوح تنحسب بالخلفية، فيطلع الفلتر على طول أول ما تضغطه */
  const luts = () => { if(!GW || !thumb) return; const ks = [...new Set([...FL.list(lgroup).filter(k => !k.startsWith('u:')), S.preset])].filter(k => LOOKS[k] && LOOKS[k][2] && !has(k)); if(ks.length) GW.postMessage({t:'lut', looks:LKURL, luts:ks, defs:defs(ks)}); };
  /* ضغط الصور الكبيرة بخلفية ثانية */
  let EW = null, encN = 0; const encQ = {};
  async function encode(c, type){ const plain = () => new Promise(r => c.toBlob(r, type, .95)); if(c.width * c.height < 1.5e6 || typeof OffscreenCanvas === 'undefined' || EW === false) return plain();
    try{ const bm = await createImageBitmap(c); if(!EW){ EW = new Worker(GWURL); EW.onmessage = e => { const q = encQ[e.data.id]; delete encQ[e.data.id]; if(q) e.data.err ? q[1](e.data.err) : q[0](e.data.b); }; EW.onerror = () => { Object.values(encQ).forEach(q => q[1]('w')); for(const k in encQ) delete encQ[k]; EW = false; }; }
      return await new Promise((ok, no) => { const id = ++encN; encQ[id] = [ok, no]; EW.postMessage({t:'enc', id, bm, type}, [bm]); }); }catch(e){ return c.width ? plain() : null; } }
  const see = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ see.unobserve(e.target); loadOwn(e.target.dataset.f).catch(() => e.target.classList.add('bad')); } }), {root:P, rootMargin:'120px'});
  function vals(){ mods(); if(PRO()) return; const o = L() && !L().im ? L() : null, f = o && byId[o.font], v = {font:f ? f.n : '', color:o ? (o.c2 ? 'متدرج' : '<i style="background:' + o.c1 + '"></i>') : '', shadow:o ? SHM[o.sh.m][0] : '', stroke:o ? (o.st.w ? Math.round(o.st.w * 100) : 'بدون') : '',
      kash:o ? (o.ka ? 'تلقائي' : ((o.kw || []).reduce((a, b) => a + (b || 0), 0) || 'بدون')) : '', place:o ? Math.round(o.size * 100) + '%' : '', filter:FL.esc((LOOKS[S.preset] || ['بدون'])[0]), ...Object.fromEntries(['lt', 'bl', 'cl', 'mx', 'fx', 'dt'].map(k => [k, ACT[k].filter(x => moved0(x)).length || '0']))};
    host.querySelectorAll('.dz-tabs button').forEach(b => { const x = b.querySelector('small'); if(x) x.innerHTML = o || b.dataset.g === 'photo' ? v[b.dataset.p] : '—'; }); }
  /* لما ترجع لأي قائمة تنفتح على اللي اخترته: كل صف يتحرك لين يصير المختار بالنص، والقوائم الطويلة تنزل له */
  function toSel(){ requestAnimationFrame(() => requestAnimationFrame(() => {
    const up = (el, ax) => { let r = el.parentElement; while(r && !(ax === 'x' ? r.scrollWidth > r.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(r).overflowX) : r.scrollHeight > r.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(r).overflowY))){ if(r === P) return null; r = r.parentElement; } return r; };
    P.querySelectorAll('.on').forEach(el => { if(el.closest('.dz-tabs') || !el.offsetParent) return;
      const x = up(el, 'x'); if(x){ const a = el.getBoundingClientRect(), b = x.getBoundingClientRect(); x.scrollLeft += (a.left + a.width / 2) - (b.left + b.width / 2); return; }
      const y = up(el, 'y'); if(y){ const a = el.getBoundingClientRect(), b = y.getBoundingClientRect(); if(a.top < b.top || a.bottom > b.bottom) y.scrollTop += (a.top + a.height / 2) - (b.top + b.height / 2); } }); })); }
  /* مجموعة الفلاتر: لو الفلتر المختار مو بالمجموعة المفتوحة، نفتح مجموعته */
  const selGroup = () => { if(panel === 'filter' && S.preset !== 'none' && lgroup !== 'all' && LOOKS[S.preset] && !FL.list(lgroup).includes(S.preset)) lgroup = LOOKS[S.preset][1] === '-' ? 'base' : FL.home(S.preset) || lgroup; };   // '-' = فلاتر قديمة مخفية، تطلع بس إذا المشروع مستخدمها
  function render(){ P.dataset.v = panel; host.querySelectorAll('.dz-tabs button').forEach(b => b.classList.toggle('on', b.dataset.p === panel)); const tb = TABS.find(t => t[0] === panel); if(tb){ P.dataset.t = tb[1]; lastTab[tb[2]] = panel; mode(tb[2], true); } vals(); const hh = {font:'tall', lt:'tall', bl:'tall', cl:'tall', mx:'tall', fx:'tall', dt:'tall', filter:'mid'}[panel] || ''; P.dir = 'lt cl mx bl fx dt'.includes(panel) ? 'ltr' : ''; if(hh !== tall){ tall = hh; P.classList.toggle('tall', hh === 'tall'); P.classList.toggle('mid', hh === 'mid'); layout(); } favB(); mxH(); P.innerHTML = L() && L().im && TABS.some(t => t[0] === panel && t[2] === 'text') ? '' : VIEW[panel](); if(panel === 'font'){ loadPreviews().then(fitNames); preload(P); } see.disconnect(); if(panel === 'font' && (lang === 'own' || lang === 'fav')) P.querySelectorAll('.dz-f.own').forEach(b => see.observe(b));
    if(noisy()){ tiles(); const ba = P.querySelector('.dz-ba'); let st = null; ba.onpointerdown = e => { st = [e.clientX, e.clientY, ...(spot || [0, 0])]; ba.setPointerCapture(e.pointerId); }; ba.onpointermove = e => { if(!st) return; spot = [st[2] - (e.clientX - st[0]) * 1.5, st[3] - (e.clientY - st[1]) * 1.5]; tiles(); }; ba.onpointerup = ba.onpointercancel = () => st = null; }
    if(panel === 'filter'){ bake(); P.querySelectorAll('.dz-fl[data-fl]').forEach(b => { const g = b.firstChild.getContext('2d'), t = TC[b.dataset.fl]; t ? g.putImageData(t, 0, 0) : g.drawImage(thumb, 0, 0); }); } }
  host.querySelector('.dz-mxh').onclick = () => { const b = P.querySelector('.dz-rst'); if(b) b.click(); };
  host.querySelector('.dz-tabs').onclick = e => { const b = e.target.closest('button'); if(b){ panel = b.dataset.p; picking = null; selGroup(); render(); P.scrollTop = 0; toSel(); b.scrollIntoView({inline:'nearest', block:'nearest'}); } };
  /* شكل القسم: ٤ تصاميم، الاختيار ينحفظ */
  function mode(m, quiet){ host.dataset.m = m; host.querySelectorAll('.dz-mode button').forEach(b => b.classList.toggle('on', b.dataset.m === m)); if(!quiet){ panel = lastTab[m]; picking = null; selGroup(); render(); P.scrollTop = 0; toSel(); } }
  host.querySelector('.dz-mode').onclick = e => { const b = e.target.closest('button'); if(b && b.dataset.m !== host.dataset.m) mode(b.dataset.m); };
  function setSkin(v){ skin = v; host.dataset.skin = v; try{ localStorage.setItem('dz_skin2', v); }catch(e){} po = false; host.dataset.po = ''; if(PRO()){ pm = 'main'; proSel(); } else if(!TABS.some(t => t[0] === panel)) panel = 'font'; render(); fit(); }
  $('#dzSkin').onclick = () => { if(document.querySelector('.dz-skins')) return; const o = document.createElement('div'); o.className = 'dz-skins'; o.innerHTML = `<div class="bx"><b>شكل القسم</b>${SKINS.map(([k, n, d]) => `<button data-k="${k}" class="${k === skin ? 'on' : ''}"><span>${n}<small>${d}</small></span><i>${k}</i></button>`).join('')}</div>`; document.body.append(o);
    o.onclick = e => { const b = e.target.closest('button'); if(b) setSkin(b.dataset.k); if(b || e.target === o) o.remove(); }; };
  const setColor = (key, c) => { const o = L(); if(!o) return; if(key === 'text') o[target] = c; else if(key === 'shadow') o.sh.c = c; else o.st.c = c; dirty(); };
  P.addEventListener('input', e => { const t = e.target; if(t.dataset.s){ const d = SL[t.dataset.s], v = +t.value; d[5](v); t.nextElementSibling.textContent = d[6] ? d[6](v) : v; if(t.style.getPropertyValue('--z')) t.style.setProperty('--p', (v - t.min) / (t.max - t.min) * 100); if(panel === 'bl' && t.dataset.s !== 'bl') ring(); dirty(PH(panel) && !t.dataset.s.startsWith('dn')); if(panel === 'mx'){ const u = P.querySelector('.dz-mx .on u'); if(u) u.classList.toggle('m', moved0('h' + mxi, 's' + mxi, 'l' + mxi)); } vals(); }
    else if(t.type === 'color'){ const k = t.closest('[data-k]'); setColor(k.dataset.k, t.value); k.querySelectorAll('.on').forEach(x => x.classList.remove('on')); t.parentElement.classList.add('on'); } });
  /* ترتيب الطبقات بالسحب: من المقبض على طول، ومن أي مكان بالطبقة بعد ضغطة خفيفة */
  let ld = null, ldT = 0, ldClick = 0;
  const ldMove = () => { const {row, rows, from, h, y0, st0} = ld, dy = clamp(ld.y - y0 + P.scrollTop - st0, -from * h, (rows.length - 1 - from) * h); ld.to = clamp(from + Math.round(dy / h), 0, rows.length - 1); row.style.transform = `translateY(${dy}px) scale(1.02)`;
    rows.forEach((x, i) => { if(x !== row) x.style.transform = i > from && i <= ld.to ? `translateY(${-h}px)` : i < from && i >= ld.to ? `translateY(${h}px)` : ''; }); };
  const ldRoll = () => { if(!ld || !ld.on) return; const b = P.getBoundingClientRect(), v = ld.y < b.top + 44 ? -7 : ld.y > b.bottom - 44 ? 7 : 0; if(v){ const t = P.scrollTop; P.scrollTop += v; if(P.scrollTop !== t) ldMove(); } requestAnimationFrame(ldRoll); };
  const ldGo = () => { if(!ld || ld.on) return; ld.on = true; ld.rows = [...P.querySelectorAll('.dz-ly[data-ly]')]; ld.from = ld.to = ld.rows.indexOf(ld.row); ld.h = ld.rows[1] ? ld.rows[1].offsetTop - ld.rows[0].offsetTop : ld.row.offsetHeight; ld.y0 = ld.y; ld.st0 = P.scrollTop; P.classList.add('ldg'); ld.row.classList.add('mv'); try{ P.setPointerCapture(ld.id); navigator.vibrate && navigator.vibrate(8); }catch(e){} ldRoll(); };
  const ldEnd = ok => { clearTimeout(ldT); if(!ld) return; const {on, row, rows, from, to} = ld; ld = null; if(!on) return; ldClick = Date.now(); P.classList.remove('ldg'); rows.forEach(x => x.style.transform = ''); row.classList.remove('mv');
    if(ok && to !== from){ const n = rows.length, s0 = S.layers[S.sel], x = S.layers.splice(n - 1 - from, 1)[0]; S.layers.splice(n - 1 - to, 0, x); S.sel = s0 ? S.layers.indexOf(s0) : -1; const y = P.scrollTop; render(); P.scrollTop = y; dirty(); commit(); } };
  P.addEventListener('pointerdown', e => { const row = e.target.closest('.dz-ly[data-ly]'); if(!row || e.target.closest('button') || ld || (e.pointerType === 'mouse' && e.button)) return; ld = {row, id:e.pointerId, x0:e.clientX, yy:e.clientY, y:e.clientY, on:false}; if(e.target.closest('.gr')) ldGo(); else if(e.pointerType !== 'mouse') ldT = setTimeout(ldGo, 190); });
  P.addEventListener('pointermove', e => { if(!ld || e.pointerId !== ld.id) return; ld.y = e.clientY; if(ld.on) return ldMove(); if(Math.hypot(e.clientX - ld.x0, e.clientY - ld.yy) > 7){ if(e.pointerType === 'mouse') ldGo(); else ldEnd(false); } });
  P.addEventListener('pointerup', () => ldEnd(true)); P.addEventListener('pointercancel', e => { if(ld && ld.on && e.pointerType === 'touch') return; ldEnd(false); }); P.addEventListener('touchend', () => ldEnd(true)); P.addEventListener('touchcancel', () => ldEnd(false));
  P.addEventListener('touchstart', () => {}, {passive:false}); P.addEventListener('touchmove', e => { if(!ld || !ld.on) return; if(e.cancelable) e.preventDefault(); ld.y = e.touches[0].clientY; ldMove(); }, {passive:false}); P.addEventListener('contextmenu', e => { if(e.target.closest('.dz-ly')) e.preventDefault(); });
  P.addEventListener('click', e => { if(Date.now() - ldClick < 350 && e.target.closest('.dz-ly')){ e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  /* ضغطتين على نقطة الشريط ترجعه للأصل */
  const DEF = {op:() => 0, iop:() => 0, rot:() => 0, irot:() => 0, stw:() => 0, k:() => 100, size:() => 15, lh:() => 115, w:() => 700, isz:() => (L().s0 || .6) * 100, sop:() => SHM[L().sh.m][1].op * 100, sb:() => SHM[L().sh.m][1].b * 100, sd:() => SHM[L().sh.m][1].d * 100, sa:() => SHM[L().sh.m][1].a ?? 90};
  const defOf = k => lrs[k] ? lrs[k].def * lrs[k].m * lrs[k].neg : k.startsWith('dn') ? 0 : DEF[k] ? DEF[k]() : null;
  let rt = null, rd = null;
  P.addEventListener('pointerdown', e => { const t = e.target; rd = null; if(t.type !== 'range') return; const b = t.getBoundingClientRect(), f = (t.value - t.min) / (t.max - t.min), x = b.left + 13 + f * (b.width - 26); rd = {k:t.dataset.s, x:e.clientX, y:e.clientY, near:Math.abs(e.clientX - x) < 28}; }, true);
  addEventListener('pointerup', e => { const d = rd; rd = null; if(!d || !d.near || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8){ rt = null; return; } const n = Date.now(); if(!rt || rt.k !== d.k || n - rt.t > 420){ rt = {k:d.k, t:n}; return; } rt = null;
    setTimeout(() => { const t = P.querySelector(`input[data-s="${d.k}"]`), v = defOf(d.k); if(!t || v == null) return; t.value = v; t.dispatchEvent(new Event('input', {bubbles:true})); t.dispatchEvent(new Event('change', {bubbles:true})); try{ navigator.vibrate && navigator.vibrate(8); }catch(e){} later(); }, 30); }, true);
  let tapN = ['', 0];
  P.addEventListener('click', e => { const x = e.target.closest('[data-lr]'); if(!x) return; e.preventDefault(); const k = x.dataset.lr, n = Date.now(); if(tapN[0] === k && n - tapN[1] < 420){ tapN = ['', 0]; if(k.startsWith('dn')){ S.dn[k[2]] = 0; dnSync(); } else S.adj[k] = D0[k]; const y = P.scrollTop; render(); P.scrollTop = y; dirty(true); } else tapN = [k, n]; });
  P.addEventListener('change', e => { if('wb' in e.target.dataset){ const i = +e.target.value; if(i === 1) setWB(wbAuto = autoWB(cut || S.img)); else if(WBS[i]) setWB({tp:WBS[i][1], tn:WBS[i][2]}); } });
  P.addEventListener('change', e => { if((e.target.dataset.s || '').startsWith('dn')) dnSync(); });
  P.addEventListener('click', async e => { const b = e.target.closest('button'); if(!b) return; const o = L(), d = b.dataset, keep = () => { const y = P.scrollTop, r = [...P.querySelectorAll('.dz-row')].map(x => x.scrollLeft); render(); P.scrollTop = y; P.querySelectorAll('.dz-row').forEach((x, i) => x.scrollLeft = r[i] || 0); };
    if(d.lh === 'bgadd'){ $('#dzFile').click(); return; } if(d.lh === 'bg'){ setBg(S.bg ? 0 : 1); return; }
    if(d.lx){ if(d.lx === 'bg') return delBg(); const i = +d.lx, y = P.scrollTop; if(!S.layers[i]) return; S.layers.splice(i, 1); select(-1); dirty(); render(); P.scrollTop = y; say('انمسحت، وتقدر ترجعها بـ Undo', 2200); return; }
    if(d.lh || d.la){ if(d.la){ if(d.la === 'img') $('#dzAddImg').click(); else if(d.la === 'logo' || d.la === 'stk') popen(d.la, true); else te(true); return; }
      const i = +d.lh, x = S.layers[i]; if(!x) return;
      x.hid = !x.hid; if(x.hid && S.sel === i) S.sel = -1;
      dirty(); keep(); proSel(); return; }
    if(d.lang){ lang = d.lang; render(); P.scrollTop = 0; } else if(d.g){ fgroup[lang] = d.g; render(); P.scrollTop = 0; } else if(d.f) setFont(d.f); else if(d.c){ setColor(b.parentElement.dataset.k, d.c); keep(); }
    else if('pick' in d){ const k = b.parentElement.dataset.k; b.classList.add('on'); say('اضغط على اللون اللي تبيه بالصورة', 6000); picking = c => { setColor(k, c); hint.classList.add('off'); keep(); }; }
    else if(d.x){ if(d.x === 'one') o.c2 = null; else if(d.x === 'two'){ o.c2 = o.c2 || '#F4B860'; target = 'c2'; } else if(d.x === 'dir') o.gv = !o.gv; else target = d.x; keep(); dirty(); }
    else if(d.sh){ o.sh.m = d.sh; Object.assign(o.sh, SHM[d.sh][1] || {}); if(d.sh === 'neon') o.sh.c = o.c1.toLowerCase() === '#ffffff' ? '#4CC9F0' : o.c1; keep(); dirty(); }
    else if('ka' in d){ o.ka = !o.ka; keep(); dirty(); } else if(d.kp || d.km){ const i = +(d.kp || d.km); o.kw = (o.kw || []).slice(); for(let j = 0; j <= i; j++) o.kw[j] = o.kw[j] || 0; o.kw[i] = clamp(o.kw[i] + (d.kp ? 1 : -1), 0, 40); keep(); dirty(); }
    else if(d.r){ S.z = 1; S.cx = S.cy = .5; ratio(d.r); keep(); } else if(d.st){ if(d.st[0] === 'f') ftab = d.st[1]; else dtab = d.st[1]; render(); P.scrollTop = 0; } else if(d.mx){ mxi = +d.mx; const y = P.scrollTop; render(); P.scrollTop = y; } else if(d.bt){ S.adj.bt = +d.bt; blOn(); ring(); keep(); dirty(true); mods(); } else if(d.rs){ KEYS[d.rs].forEach(k => S.adj[k] = D0[k]); if(d.rs === 'dt'){ S.dn = {y:0, c:0, d:0}; dnSync(); } keep(); dirty(true); } else if('wp' in d){ b.classList.add('on'); say('اضغط على شي أبيض أو رمادي بالصورة', 8000); picking = c => { hint.classList.add('off'); setWB(neutral(c)); }; picking.raw = true; } else if(d.al){ o.align = d.al; keep(); dirty(); } else if(d.fl){ S.preset = d.fl; S.k = 1; keep(); dirty(true); } else if(d.fm){ if(d.fm === 'fav'){ const x = P.querySelector('[data-keep]').scrollLeft; FL.fav(S.preset); render(); P.querySelector('[data-keep]').scrollLeft = x; } else if(d.fm === 'one' && (FL.isOwn(S.preset) || LOOKS[S.preset][1] !== '~')) FL.open('one', {k:S.preset}); else FL.open(); } else if(d.lg){ lgroup = d.lg; bakeRun(); const x = P.querySelector('.dz-row').scrollLeft; render(); P.querySelector('.dz-row').scrollLeft = x; } else if(d.dn){ const v = DNP[+d.dn][1]; S.dn = {y:v[0], c:v[1], d:v[2]}; keep(); if(panel === 'filter') render(); dirty(); dnSync(); }
    else if(d.do === 'mid'){ o.x = o.y = .5; dirty(); } else if(d.do === 'dup'){ const n = newLayer(o.t, o); n.x = clamp(o.x + .04, 0, 1); n.y = clamp(o.y + .1, 0, .95); S.layers.push(n); select(S.layers.length - 1); } else if(d.do === 'front'){ S.layers.splice(S.sel, 1); S.layers.push(o); S.sel = S.layers.length - 1; dirty(); }
    else if(d.do === 'del'){ if(!b.classList.contains('warn')){ b.classList.add('warn'); b.textContent = 'تأكيد الحذف'; setTimeout(() => { if(b.isConnected){ b.classList.remove('warn'); b.textContent = 'حذف'; } }, 2500); return; } S.layers.splice(S.sel, 1); select(-1); }
    else if('fav' in d){ if(o){ favT(o.font); keep(); } }
    else if('own' in d) $('#dzOwn').click(); else if('pack' in d){ const c = $('#dzCode'); if(c) c.blur(); packRun(c ? c.value : fpk.code); }
    else if('all' in d){ b.disabled = true; const ls = FONTS.filter(f => !f.own).flatMap(files).map(x => x[0]); let i = 0, n = 0, bad = 0; await Promise.all(Array.from({length:5}, async () => { while(i < ls.length){ const u = ls[i++]; try{ const r = await fetch(u); if(!r.ok) throw 0; await r.arrayBuffer(); }catch(e){ bad++; } n++; b.textContent = Math.round(n / ls.length * 100) + '%'; } }));
      if(!bad) try{ localStorage.setItem('dz_fonts_off', VER); }catch(e){} say(bad ? 'بعض الخطوط ما نزلت، جرب مرة ثانية' : 'كل الخطوط صارت بجوالك'); if(panel === 'font') keep(); } });

  /* ---------- الصورة ---------- */
  const open = () => $('#dzFile').click(); $('#dzNew').onclick = open;
  $('#dzFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if(f) take(f); };
  $('#dzOwn').onchange = async e => { const fs = [...e.target.files]; e.target.value = ''; if(!fs.length) return; let ls = [], bad = 0; say('لحظة، أضيف الخطوط…', 60000);
    for(const f of fs) try{ const h = new TextDecoder().decode(await f.slice(0, 5).arrayBuffer()); if(h === 'KFNT1'){ ls.push(...await unpack(f)); continue; }
        const buf = await f.arrayBuffer(); await new FontFace('dz-try', buf.slice(0)).load(); ls.push({id:'own' + Date.now() + ls.length, n:f.name.replace(/\.[^.]+$/, '').slice(0, 34), l:langOf(buf), buf}); }catch(_){ bad++; }
    if(!ls.length){ say('هالملف مو خط. اختار TTF أو OTF'); return; }
    try{ for(let i = 0; i < ls.length; i += 40){ const part = ls.slice(i, i + 40); await saveOwn(part); part.forEach(regOwn); } if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); }catch(_){ say('ما انحفظت كل الخطوط. يمكن مساحة الجوال ما تكفي', 5000); lang = 'own'; render(); return; }
    lang = 'own'; fgroup.own = ls[0].l; panel = 'font'; render(); say((ls.length === 1 ? 'انضاف الخط' : 'انضاف ' + ls.length + ' خط') + (bad ? '، و' + bad + ' ملف مو خط' : ''), 4000); if(ls.length === 1) setFont(ls[0].id); };
  // صور RAW من الكاميرا والدرون: raw.js يطلع الصورة، وباقي الصور تنفتح عادي
  const RAWX = 'dng cr3 cr2 crw arw srf sr2 nef nrw raf rw2 orf pef srw 3fr fff iiq rwl gpr x3f'.split(' '), RAWURL = './design/raw.js?v=' + VER, isRaw = f => RAWX.includes(f.name.split('.').pop().toLowerCase()) || /dng|x-(canon|sony|nikon|fuji|panasonic|olympus|adobe)/.test(f.type);
  ['#dzFile', '#dzAddImg'].forEach(q => $(q).accept = 'image/*,' + RAWX.map(x => '.' + x).join());
  // نعرف RAW من محتوى الملف بعد، لأن الايباد والآيفون مرات يعطون الملف بدون امتداد
  async function rawHead(f){ try{ const b = new Uint8Array(await f.slice(0, 16).arrayBuffer()), t = String.fromCharCode(...b); return /^(II\*\0|MM\0\*|IIRO|IIRS|IIU\0|MMOR|FUJIFILM|FOVb)/.test(t) || t.slice(4, 11) === 'ftypcrx'; }catch(e){ return false; } }
  async function native(f){ const url = URL.createObjectURL(f), im = new Image(); im.src = url; try{ try{ await im.decode(); }catch(e){ await new Promise((ok, no) => { if(im.complete && im.naturalWidth) return ok(); im.onload = ok; im.onerror = no; setTimeout(no, 8000); im.src = url; }); } return {im, w:im.naturalWidth, h:im.naturalHeight, done(){ URL.revokeObjectURL(url); }}; }catch(e){ URL.revokeObjectURL(url); throw 'type'; } }
  async function picOf(f){ if(!f.size) throw 'empty'; if(!isRaw(f) && !await rawHead(f)) return native(f);
    try{ return await rawPic(f); }catch(e){ let n = null; try{ n = await native(f); }catch(_){} if(n && n.w >= 900) return n; throw typeof e === 'string' ? e : 'raw'; } }
  const why = (f, e) => { const x = (f.name.match(/\.([^.]{2,5})$/) || [])[1] || f.type || '؟'; return e === 'empty' ? 'الصورة ما وصلت كاملة. افتحها أول بالصور أو الملفات لين تنزل من iCloud، وجرب مرة ثانية' : 'ما قدرت أفتح هالصورة (' + x.toUpperCase() + ' · ' + (f.size / 1e6).toFixed(1) + 'MB · ' + String(e).slice(0, 40) + ')'; };
  async function rawPic(f){
    const note = (t, ms) => S.img ? say(t, ms) : HM.toast(t, ms); note('أفتح صورة RAW…', 60000); let w;
    const run = () => new Promise((ok, no) => { w = new Worker(RAWURL); w.onmessage = e => e.data.err ? no(e.data.err) : ok(e.data); w.onerror = no; w.postMessage(f); });
    try{ const d = await run().catch(e => { if(typeof e === 'string') throw e; w.terminate(); return new Promise(z => setTimeout(z, 700)).then(run); }); let c;
      if(d.px){ c = mk(d.w, d.h); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px), d.w, d.h), 0, 0); } else { const url = URL.createObjectURL(d.jpg), im = new Image(); im.src = url; try{ await im.decode(); const k = Math.min(1, 4096 / Math.max(im.naturalWidth, im.naturalHeight)); c = mk(im.naturalWidth * k, im.naturalHeight * k); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, c.width, c.height); } finally { URL.revokeObjectURL(url); } }
      if(d.or === 3 || d.or === 6 || d.or === 8){ const t = d.or === 3 ? mk(c.width, c.height) : mk(c.height, c.width), g = t.getContext('2d'); g.translate(t.width / 2, t.height / 2); g.rotate(d.or === 3 ? Math.PI : d.or === 6 ? Math.PI / 2 : -Math.PI / 2); g.drawImage(c, -c.width / 2, -c.height / 2); c.width = c.height = 1; c = t; }
      note(Math.max(c.width, c.height) < 1500 ? 'هالملف داخله نسخة صغيرة بس: ' + c.width + '×' + c.height : 'انفتحت', Math.max(c.width, c.height) < 1500 ? 4500 : 900); return {im:c, w:c.width, h:c.height, done(){ c.width = c.height = 1; }}; } finally { w.terminate(); } }
  async function take(f){ let p; try{ p = await picOf(f); }catch(e){ S.img ? say(why(f, e), 7000) : HM.toast(why(f, e), 7000); return; }
    const k = Math.min(1, 4096 / Math.max(p.w, p.h), Math.sqrt(MAXPX / (p.w * p.h))), c = mk(p.w * k, p.h * k), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(p.im, 0, 0, c.width, c.height); p.done(); await use(c, f.name); }
  // بدون صورة: خلفية سادة 9:16 تكتب عليها على طول
  function blank(col){ const c = mk(1440, 2560), g = c.getContext('2d'); if(col !== 'none'){ g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); } return use(c, 'تصميم', true); }
  // من غير خلفية (أو صورة شفافة): مربعات بالمحرر، والحفظ PNG شفاف
  /* الخلفية طبقة مثل غيرها: S.bg ‏0 ظاهرة · 1 مخفية · 2 ممسوحة. تنحفظ بالمشروع وUndo يرجعها */
  function setBg(v){ S.bg = v; setAl(); dirty(true); if(po && panel === 'layers'){ const y = P.scrollTop; render(); P.scrollTop = y; } }
  const delBg = () => { setBg(2); say(S.layers.length ? 'انمسحت الخلفية، وتقدر ترجعها بـ Undo' : 'التصميم الحين من غير خلفية', 2800); };
  let al = false; function setAl(){ al = !!S.bg || seeThru(S.img); cv.classList.toggle('al', al); }
  async function use(c, nm, flat){
    const first = !S.img; if(S.img) S.img.width = S.img.height = 0; S.img = c; S.bg = 0; setAl(); thumb = null; job++; clean = null; cleanKey = ''; profP = null; spot = null; S.dn = {y:0, c:0, d:0}; S.z = 1; S.cx = S.cy = .5; name = (nm || 'صورة').replace(/\.[^.]+$/, '');
    if(first){ pj = {id:PJ.uid(), name:'', auto:true, created:Date.now(), base:'', ims:{}, mark:null}; parts(true); S.layers = [newLayer('اكتب هني')]; await loadFont('lalezar').catch(() => {}); select(0); }
    pj.base = ''; pj.flat = !!flat; if(first && want) S.ratio = want === 'orig' && flat ? 'story' : want; want = null; ratio(S.ratio); render(); resetHist(); touch(1); setTimeout(() => { warm(); bake(); }, 350); if(first) say(HOW, 4200); }
  function ratio(r){ S.ratio = r; host.querySelectorAll('[data-r]').forEach(b => b.classList.toggle('on', b.dataset.r === r)); fit(); }
  $('.dz-rt').onclick = e => { const b = e.target.closest('button'); if(b){ S.z = 1; S.cx = S.cy = .5; ratio(b.dataset.r); } };

  /* الصورة النهائية كاملة بكل التعديلات، للمعاينة وللحفظ */
  async function compose(minW, maxSide){ await document.fonts.ready; await dnJob; const k = crop(); let w = Math.max(k.w, minW), h = w / k.r; const q = Math.min(1, maxSide / Math.max(w, h), Math.sqrt(MAXPX / (w * h))); w *= q; h *= q;
    const c = mk(w, h); strict = true; try{ drawPhoto(c, params(S.preset, S.k, S.adj)); } finally { strict = false; } const g = c.getContext('2d'); S.layers.forEach(o => drawLayer(g, o, c.width, c.height)); return c; }
  $('#dzSee').onclick = async () => { const b = $('#dzSee'); if(b.disabled || !S.img) return; b.disabled = true; txt.blur(); await new Promise(r => setTimeout(r, 30));
    try{ const c = await compose(1080, 2400); dirty(); const o = document.createElement('div'); o.className = 'dz-view'; o.innerHTML = `<div class="im"></div><button>${ic('back')}رجوع</button>`; c.classList.toggle('al', al); o.firstChild.append(c); document.body.append(o);
      const size = () => { const m = o.firstChild, q = Math.min(m.clientWidth / c.width, m.clientHeight / c.height); c.style.width = c.width * q + 'px'; c.style.height = c.height * q + 'px'; }; size(); addEventListener('resize', size);
      o.querySelector('button').onclick = () => { removeEventListener('resize', size); o.remove(); c.width = c.height = 0; }; }catch(e){ say('ما قدرت أعرض الصورة، جرب مرة ثانية'); } b.disabled = false; };

  /* ---------- الحفظ: بدقة الصورة الأصلية ---------- */
  $('#dzSave').onclick = async () => { const b = $('#dzSave'); if(b.disabled) return; b.disabled = true; b.textContent = '…'; await new Promise(r => setTimeout(r, 30));
    try{ let c = await compose(1080, 4096); const yt = S.ratio === 'yt'; if(yt){ const q = mk(1920, 1080), g = q.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, 1920, 1080); c.width = c.height = 0; c = q; } const dim = c.width + '×' + c.height;
      let blob = await encode(c, al ? 'image/png' : 'image/jpeg'); if(yt && !al) for(let q = .92; blob && blob.size > 1.95e6 && q > .5; q -= .07) blob = await new Promise(r => c.toBlob(r, 'image/jpeg', q)); c.width = c.height = 0; dirty(); if(!blob) throw 0; const file = new File([blob], name + '-kashkoli.' + (al ? 'png' : 'jpg'), {type:blob.type}), url = URL.createObjectURL(blob);
      const can = navigator.canShare && navigator.canShare({files:[file]}), o = document.createElement('div'); o.className = 'dz-out'; o.id = 'dzOut'; o.innerHTML = `<img${al ? ' class="al"' : ''} alt="التصميم النهائي"><p>${dim} · ${(blob.size / 1048576).toFixed(1)} ميقا</p><span class="dz-saved" hidden><svg viewBox="0 0 24 24"><path d="M5 12l5 5l10 -10"/></svg>تم الحفظ</span><div><button class="no">رجوع</button><button class="ok">${can ? 'حفظ أو مشاركة' : 'تنزيل'}</button></div>`;
      o.querySelector('img').src = url; document.body.append(o);
      o.querySelector('.no').onclick = () => { o.remove(); URL.revokeObjectURL(url); };
      /* بعد الحفظ تطلع «تم الحفظ». لو سكّر قائمة المشاركة بدون ما يحفظ ما تطلع */
      const done = () => { const d = o.querySelector('.dz-saved'); d.hidden = false; d.classList.add('on'); clearTimeout(d._t); d._t = setTimeout(() => { d.hidden = true; d.classList.remove('on'); }, 2400); };
      o.querySelector('.ok').onclick = () => { if(can) navigator.share({files:[file]}).then(done).catch(() => {}); else { const a = document.createElement('a'); a.href = url; a.download = file.name; a.click(); done(); } };
    }catch(e){ say('ما قدرت أحفظ، جرب صورة أصغر'); } b.disabled = false; b.textContent = 'حفظ'; };


  /* ---------- الشكل «احترافي»: الصورة تعبي الشاشة، أيقونات تحت، والأداة تنفتح فوقها وتتسكر ---------- */
  function navOn(){ host.querySelectorAll('.dz-pn [data-t]').forEach(b => b.classList.toggle('on', po && b.dataset.t === panel)); }
  function popen(p, force){ if(po && panel === p && !force) po = false; else { panel = p; po = true; picking = null; selGroup(); render(); P.scrollTop = 0; } host.dataset.po = po ? '1' : ''; navOn(); if(po) toSel(); }
  function pclose(){ po = false; host.dataset.po = ''; navOn(); }
  function pmode(m){ if(pm !== m && !(po && panel === 'layers')) pclose(); pm = m; host.dataset.pm = m; }
  function proSel(){ if(!PRO() || pm === 'photo') return; pmode(S.sel >= 0 ? (L().im ? 'image' : 'text') : 'main'); }
  const lastTxt = () => L() && !L().im ? L() : [...S.layers].reverse().find(x => !x.im);
  let snapP = null;
  let lastAdj = 'lt';
  function photoIn(p = 'filter'){ if(S.bg === 2 && p !== 'crop'){ say('ما في خلفية. أضف صورة من الطبقات', 3000); return; } if(S.bg === 1 && p !== 'crop') setBg(0); const g = p === 'filter' ? 'filter' : p === 'crop' ? 'crop' : 'adj'; host.dataset.pg = g; host.querySelector('.dz-pt .p b').textContent = {filter:'Filters', adj:'Adjustments', crop:'Ratio'}[g]; snapP = JSON.stringify({preset:S.preset, k:S.k, adj:S.adj, dn:S.dn, ratio:S.ratio, z:S.z, cx:S.cx, cy:S.cy}); if(S.sel >= 0) select(-1); pmode('photo'); popen(p, true); mods(); }
  function photoOut(ok){ if(!ok && snapP){ Object.assign(S, JSON.parse(snapP)); ratio(S.ratio); dnSync(); dirty(true); } snapP = null; pm = 'x'; pmode(S.sel >= 0 ? 'text' : 'main'); }
  host.querySelector('.dz-pn').onclick = e => { const b = e.target.closest('[data-t]'); if(!b) return; const t = b.dataset.t;
    const o = L();
    if(ACT[t]) lastAdj = t; if(t === 'adj') photoIn(lastAdj); else if(t === 'addimg') $('#dzAddImg').click(); else if(t === 'iflip' && o){ o.flip = !o.flip; dirty(); } else if(t === 'imid' && o){ o.x = o.y = .5; o.rot = 0; dirty(); }
    else if(t === 'idup' && o){ const n = {...o, x:clamp(o.x + .05, 0, 1), y:clamp(o.y + .05, 0, 1), box:null}; S.layers.splice(S.sel + 1, 0, n); select(S.sel + 1); }
    else if(t === 'img') photoIn(); else if(t === 'ratio') photoIn('crop'); else if(t === 'txt') te(true); else if(t === 'edit') te(false); else if(t === 'new') $('#dzFile').click(); else if(t === 'done') select(-1); else { popen(t); if(t === 'bl' && po){ if(S.adj.bl) ring(); dirty(); say('حرّك مكان التركيز بصبعك، وكبّره بصبعين', 3200); } } };
  /* رجوع: من أدوات الصورة يرد للقائمة والتعديل يبقى، ومن غيرها يسكر الأداة */
  host.querySelector('[data-favb]').onclick = () => { const o = L(); if(!o || o.im) return; favT(o.font); if(lang === 'fav'){ const y = P.scrollTop; render(); P.scrollTop = y; } else favB(); };
  host.querySelector('.dz-bkr button').onclick = () => { if(pm === 'photo') photoOut(true); else pclose(); };
  host.querySelector('.dz-pt').onclick = e => { const b = e.target.closest('[data-pa]'); if(!b || b.disabled) return; const a = b.dataset.pa;
    if(a === 'undo') undo(); else if(a === 'see') $('#dzSee').click(); else if(a === 'skin') $('#dzSkin').click(); else if(a === 'save'){ $('#dzSave').click(); }
    else if(a === 'del'){ const one = S.sel >= 0, bgd = !one && S.bg !== 2;
      if(!b.classList.contains('warn')){ b.classList.add('warn'); say(one ? (L().im ? 'اضغط مرة ثانية عشان تحذف الصورة المحددة' : 'اضغط مرة ثانية عشان تحذف الكلام المحدد') : bgd ? 'اضغط مرة ثانية عشان تمسح الخلفية' : 'اضغط مرة ثانية عشان تحذف المشروع كله', 2500); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('warn'), 2500); return; }
      b.classList.remove('warn'); clearTimeout(b._t); hint.classList.add('off');
      if(one){ S.layers.splice(S.sel, 1); select(-1); dirty(); } else if(bgd) delBg(); else kill(); }
    else if(a === 'layers') popen('layers');
    else if(a === 'cancel') photoOut(false); else if(a === 'ok') photoOut(true);
    else if(a === 'exit') leave(); };
  new ResizeObserver(() => { if(S.img) layout(); }).observe($('.dz-stage'));
  const tabEl = host.closest('.tab'); if(tabEl) new MutationObserver(() => fit()).observe(tabEl, {attributes:true, attributeFilter:['class']});
  /* صورة فوق الصورة */
  const TH = {}; function thumbOf(id){ if(id === 'base'){ if(!S.img) return ''; const c = mk(56, 56), g = c.getContext('2d'), s = Math.min(S.img.width, S.img.height); g.drawImage(S.img, (S.img.width - s) / 2, (S.img.height - s) / 2, s, s, 0, 0, 56, 56); return c.toDataURL(al ? 'image/png' : 'image/jpeg', .7); }
    if(TH[id]) return TH[id]; const im = IMGS[id]; if(!im) return ''; const k = 56 / Math.max(im.width, im.height), c = mk(im.width * k, im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return TH[id] = c.toDataURL('image/png'); }
  $('#dzAddImg').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if(!f || !S.img) return; let p; try{ p = await picOf(f); }catch(e){ say(why(f, e), 7000); return; }
    const k = Math.min(1, 2048 / Math.max(p.w, p.h)), c = mk(p.w * k, p.h * k), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(p.im, 0, 0, c.width, c.height); p.done();
    addPic(c, .6); };
  function addPic(c, big){ if(!S.img) return; const id = 'im' + (++imgN); IMGS[id] = c; const r = crop().r, ar = c.height / c.width; let size = big; if(size * ar * r > big) size = big / (ar * r);
    if(pm === 'photo') photoOut(true); S.layers.push({im:id, x:.5, y:.5, size, s0:size, rot:0, op:1, flip:false}); select(S.layers.length - 1); dirty(); if(po && panel === 'layers') render(); say(HOW); }
  const SK = stickers({P, mk, add:addPic, say, isOpen:() => po && panel === 'stk', draw:() => { if(po && panel === 'stk') render(); }});
  const LG = logos({host, P, ic, mk, uid:PJ.uid, decode:picOf, seeThru:c => seeThru(c), add:addPic, say, why, isOpen:() => po && panel === 'logo', draw:() => { if(po && panel === 'logo'){ const y = P.scrollTop; render(); P.scrollTop = y; } }});
  P.addEventListener('click', e => { if(e.target.closest('button,.gr')) return; const r = e.target.closest('[data-ly]'); if(r){ const i = +r.dataset.ly; if(S.layers[i] && S.layers[i].hid){ S.layers[i].hid = false; dirty(); } select(i); return; } if(e.target.closest('[data-lbase]')){ pclose(); photoIn(); } });
  const parts = on => ['.dz-top', '.dz-mode', '.dz-tx', '.dz-stage', '.dz-tabs', '.dz-panel', '.dz-pt', '.dz-pn'].forEach(s => $(s).hidden = !on) || ($('#dzHome').hidden = on);
  function wipe(){ clearTimeout(wrT); kbH = 0; kbT.forEach(clearTimeout); wr = false; host.classList.remove('wr', 'kb'); host.style.top = ''; if(S.img) S.img.width = S.img.height = 0; for(const id in IMGS){ IMGS[id].width = 0; delete IMGS[id]; delete TH[id]; } imgN = 0; pj = null; clearTimeout(svT);
    S.img = null; thumb = null; job++; clean = null; cleanKey = ''; profP = null; spot = null;
    Object.assign(S, {bg:0, ratio:'orig', z:1, cx:.5, cy:.5, preset:'none', k:1, adj:{...D0}, dn:{y:0, c:0, d:0}, layers:[], sel:-1});
    clearTimeout(hTm); hist.length = 0; last = ''; undoBtn(); pm = 'main'; host.dataset.pm = 'main'; pclose(); ratio('orig'); parts(false); fit(); }

  /* ---------- المشاريع: كل تغيير ينحفظ بروحه ---------- */
  let svT = 0, svQ = Promise.resolve(), todo = false, asked = false;
  function touch(now){ if(!pj) return; todo = true; clearTimeout(svT); const go = () => { if(held || pts.size){ svT = setTimeout(go, 500); return; } save(); }; svT = setTimeout(go, now ? 400 : 1200); }
  const toBuf = async (c, png) => { const b = await encode(c, png ? 'image/png' : 'image/jpeg'); if(!b) throw 0; return {id:PJ.uid(), type:b.type, buf:await b.arrayBuffer()}; };
  const seeThru = c => { const t = mk(64, 64), g = t.getContext('2d'); g.drawImage(c, 0, 0, 64, 64); const d = g.getImageData(0, 0, 64, 64).data; for(let i = 3; i < d.length; i += 4) if(d[i] < 250) return true; return false; };
  function save(){ clearTimeout(svT); if(!todo || !pj || !S.img) return svQ; todo = false; const p = pj, st = JSON.stringify({...JSON.parse(snap()), sel:S.sel}), im = S.img;
    return svQ = svQ.then(async () => { const md = []; if(pj !== p) return;
      const t = S.layers.find(o => !o.im && o.t.trim() && o.t !== 'اكتب هني'); if(p.auto && t) p.name = t.t.trim().replace(/\s+/g, ' ').slice(0, 24); if(!p.name) p.name = 'تصميم ' + ((await PJ.list()).length + 1);
      if(!p.base){ const m = await toBuf(im, p.flat || seeThru(im)); md.push(m); if(im === S.img) p.base = m.id; }
      for(const o of S.layers) if(o.im && !p.ims[o.im] && IMGS[o.im]){ const m = await toBuf(IMGS[o.im], seeThru(IMGS[o.im])); md.push(m); p.ims[o.im] = m.id; }
      if(pj !== p) return; await document.fonts.ready; const k = crop(), q = Math.min(1, 1080 / Math.max(k.w, k.h)), c = mk(k.w * q, k.h * q), bx = S.layers.map(o => [o, o.box]); drawPhoto(c, params(S.preset, S.k, S.adj)); const g = c.getContext('2d'); S.layers.forEach(o => drawLayer(g, o, c.width, c.height)); bx.forEach(([o, b]) => o.box = b);
      const tr = al, th = await toBuf(c, tr), used = new Set(JSON.parse(st).layers.map(o => o.im)); c.width = 0; if(pj !== p) return;
      await PJ.save({id:p.id, name:p.name, auto:p.auto, created:p.created, updated:Date.now(), base:p.base || md[0].id, ims:Object.fromEntries(Object.entries(p.ims).filter(([k]) => used.has(k))), st, mark:p.mark, fr:p.fr, th:th.buf, al:tr}, md);
      if(!asked){ asked = true; navigator.storage?.persist?.().catch(() => {}); }
    }).catch(e => { console.error('dz save', e); todo = true; say(e && e.name === 'QuotaExceededError' ? 'مساحة الجوال ممتلية، ما انحفظ آخر تعديل' : 'ما انحفظ آخر تعديل، بجرب مع التعديل الجاي', 4000); }); }
  const flush = () => { commit(); return save(); };
  let busy = false;
  async function leave(){ if(busy || !S.img) return; busy = true; await kbDown(); if(S.layers.some(o => o.ph && o.t === PHT)) select(-1);
    /* الخلفية ممسوحة وطلع من المشروع: الصورة نفسها تنشال من التخزين */
    if(S.bg === 2 && !pj.gone){ commit(); const q = Math.min(1, 2560 / Math.max(S.img.width, S.img.height)), c = mk(S.img.width * q, S.img.height * q); await svQ; S.img.width = S.img.height = 0; S.img = c; clean = null; cleanKey = ''; pj.base = ''; pj.flat = pj.gone = true; resetHist(); todo = true; }
    await flush(); busy = false; if(todo){ const b = $('[data-pa="exit"]'); if(!b.dataset.w){ b.dataset.w = 1; setTimeout(() => delete b.dataset.w, 4000); say('ما انحفظ آخر تعديل. اضغط ˅ مرة ثانية إذا تبي تطلع', 4000); return; } } wipe(); HM.first(); await HM.refresh(); }
  async function kill(){ const id = pj && pj.id; pj = null; await svQ; wipe(); if(id) await PJ.del(id); HM.first(); await HM.refresh(); HM.toast('انحذف المشروع'); }
  async function canvasOf(id){ const m = await PJ.media(id); if(!m) throw 0; const u = URL.createObjectURL(new Blob([m.buf], {type:m.type})), im = new Image(); im.src = u; try{ await im.decode(); const c = mk(im.naturalWidth, im.naturalHeight); c.getContext('2d').drawImage(im, 0, 0); return c; } finally { URL.revokeObjectURL(u); } }
  async function openP(id){ if(busy || S.img) return; busy = true;
    try{ const r = await PJ.get(id), o = JSON.parse(r.st), img = await canvasOf(r.base); for(const k in r.ims){ IMGS[k] = await canvasOf(r.ims[k]); imgN = Math.max(imgN, +k.slice(2) || 0); }
      await Promise.all([...new Set(o.layers.filter(l => l.font).map(l => l.font))].map(f => Promise.resolve(loadFont(f)).catch(() => {})));
      pj = {id:r.id, name:r.name, auto:r.auto, created:r.created, base:r.base, ims:r.ims, mark:r.mark, fr:r.fr}; S.img = img; name = r.name; thumb = null; job++; clean = null; cleanKey = ''; profP = null; spot = null; Object.assign(S, uFix(o)); setAl(); pj.gone = S.bg === 2; S.adj = {...D0, ...S.adj}; S.sel = -1; parts(true);
      pm = 'main'; host.dataset.pm = 'main'; pclose(); ratio(S.ratio); select(-1); resetHist(); dnSync(); dirty(true); setTimeout(() => { warm(); bake(); }, 350); }
    catch(e){ console.error('dz open', e); wipe(); HM.toast('ما قدرت أفتح هالمشروع', 2600); } busy = false; }
  const urls = {}; const HM = home($('#dzHome'), {BG, open:openP, RAT, rtile, pick:k => { want = k; open(); }, blank:(c, k) => { want = k; return blank(c); }, exit:() => window.goToTab && goToTab('tab-home'),
    list:async () => (await PJ.list()).map(r => { const k = r.id + r.updated; if(urls[r.id]?.k !== k){ if(urls[r.id]) URL.revokeObjectURL(urls[r.id].u); urls[r.id] = {k, u:URL.createObjectURL(new Blob([r.th], {type:'image/jpeg'}))}; } return {id:r.id, n:r.name, updated:r.updated, mark:r.mark, fr:r.fr, al:r.al, url:urls[r.id].u}; }),
    rename:(id, v) => PJ.patch(id, {name:v, auto:false}), mark:(id, m) => PJ.patch(id, {mark:m}), frame:(id, fr) => PJ.patch(id, {fr}), dup:PJ.dup, del:PJ.del}, VER);
  $('#dzOut').onclick = leave; addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if(document.hidden) flush(); });
  /* «الكتابة»: تكتب على الصورة نفسها والخطوط تحتها. لو فيه «اكتب هني» ما انلمست نكتب فيها بدل ما نضيف وحدة */
  function te(isNew){
    if(isNew){ const e = S.layers.findIndex(o => !o.im && o.t === PHT && !o.hid); if(e >= 0) select(e);
      else { const p = lastTxt(), o = newLayer(PHT, p); o.x = .5; o.y = p ? clamp(p.y + .18, .12, .88) : .5; o.rot = 0; o.kw = []; o.ph = 1; S.layers.push(o); select(S.layers.length - 1); } }
    if(!L() || L().im) return; if(!po || panel !== 'font') popen('font', true); wrOn(); txt.focus({preventScroll:true}); const n = txt.value.length; txt.setSelectionRange(n, n); }

  setTimeout(() => { fetch(DNURL).catch(() => {}); fetch(RAWURL).catch(() => {}); fetch(GWURL).catch(() => {}); }, 4000); // ينحفظ عشان يشتغل بدون نت
  addEventListener('resize', fit); setTimeout(loadPreviews, 1500); fit();
  HM.refresh().catch(e => { console.error(e); HM.toast('ما قدرت أقرا المشاريع المحفوظة', 4000); }); PJ.clean().catch(() => {});
  return {fit, take, S, dirty, home:HM, open:openP, leave, flush};
}
