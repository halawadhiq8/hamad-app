/* شغل الخلفية: صور الفلاتر الصغيرة وجداولها، وضغط الصورة للحفظ. عشان الشاشة ما توقف */
onmessage = async e => { const m = e.data; try{
  if(m.t === 'enc'){ const c = new OffscreenCanvas(m.bm.width, m.bm.height); c.getContext('2d').drawImage(m.bm, 0, 0); m.bm.close(); const b = await c.convertToBlob({type:m.type, quality:.95}); if(b.type !== m.type) throw 'type'; postMessage({t:'enc', id:m.id, b}); return; }
  const L = await import(m.looks); for(const k of m.keys){ const d = new Uint8ClampedArray(m.px.slice(0)); L.process(d, m.w, m.h, k, 1); const t = m.luts ? L.lut(k) : null; postMessage({t:'th', id:m.id, k, px:d, lut:t}, [d.buffer]); await 0; }
}catch(x){ postMessage({t:m.t, id:m.id, err:String(x)}); } };
