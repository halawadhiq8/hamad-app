/* شغل الخلفية: صور الفلاتر الصغيرة وجداولها، وضغط الصورة للحفظ. عشان الشاشة ما توقف */
let cur = 0; const tick = () => new Promise(r => setTimeout(r));   // عشان طلب أحدث يدخل قبل
onmessage = async e => { const m = e.data; try{
  if(m.t === 'enc'){ const c = new OffscreenCanvas(m.bm.width, m.bm.height); c.getContext('2d').drawImage(m.bm, 0, 0); m.bm.close(); const b = await c.convertToBlob({type:m.type, quality:.95}); if(b.type !== m.type) throw 'type'; postMessage({t:'enc', id:m.id, b}); return; }
  if(m.t === 'th') cur = m.job; const L = await import(m.looks); (m.defs || []).forEach(L.regist);
  for(const k of m.keys || []){ if(m.job !== cur) return; const d = new Uint8ClampedArray(m.px.slice(0)); L.process(d, m.w, m.h, k, 1, null, 17); postMessage({t:'th', id:m.id, k, px:d}, [d.buffer]); await tick(); }
  for(const k of m.luts || []){ const t = L.lut(k); L.drop(k); if(t) postMessage({t:'lut', k, lut:t}, [t.buffer]); await tick(); }
}catch(x){ postMessage({t:m.t, id:m.id, err:String(x)}); } };
