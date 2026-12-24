// قسم LOGO: صور المستخدم الشفافة (شعاره، سيارته…). قاعدة خاصة فيها، فحذف المشاريع ما يمسحها، وحذف الشعار ما يأثر على مشروع قديم
let dbP = null;
const db = () => dbP || (dbP = new Promise((ok, no) => { const r = indexedDB.open('kash_design_logos', 1); r.onupgradeneeded = () => r.result.createObjectStore('logo', {keyPath:'id'});
  r.onsuccess = () => { r.result.onclose = () => dbP = null; ok(r.result); }; r.onerror = () => { dbP = null; no(r.error); }; }));
async function tx(mode, fn){ const t = (await db()).transaction('logo', mode), end = new Promise((ok, no) => { t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); }), q = fn(t.objectStore('logo')); await end; return q.result; }

export default function logos({host, P, ic, mk, uid, decode, seeThru, add, say, why, isOpen, draw}){
  let L = null, edit = false, sure = '', busy = 0; const MAX = 2048;
  const load = async () => { if(L) return; try{ L = (await tx('readonly', s => s.getAll())).sort((a, b) => b.at - a.at).map(r => ({...r, url:URL.createObjectURL(new Blob([r.buf], {type:r.type}))})); }catch(e){ L = []; say('ما قدرت أفتح شعاراتك المحفوظة', 4000); } if(isOpen()) draw(); };
  /* نقص الفراغ الشفاف حوالين الشعار عشان ينمسك ويتكبر على قده */
  function trim(c){ const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = -1, y1 = -1; for(let y = 0, i = 3; y < h; y++) for(let x = 0; x < w; x++, i += 4) if(d[i] > 8){ if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; y1 = y; }
    if(x1 < 0) return null; if(x0 === 0 && y0 === 0 && x1 === w - 1 && y1 === h - 1) return c; const o = mk(x1 - x0 + 1, y1 - y0 + 1); o.getContext('2d').drawImage(c, -x0, -y0); c.width = c.height = 0; return o; }
  async function svg(f){ const u = URL.createObjectURL(f), im = new Image(); try{ im.src = u; await im.decode(); const a = im.naturalWidth || 512, b = im.naturalHeight || 512, k = 1600 / Math.max(a, b), c = mk(a * k, b * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c; } finally { URL.revokeObjectURL(u); } }
  async function read(f){ if(/svg/.test(f.type) || /\.svg$/i.test(f.name)) return svg(f); const p = await decode(f), k = Math.min(1, MAX / Math.max(p.w, p.h)), c = mk(p.w * k, p.h * k), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(p.im, 0, 0, c.width, c.height); p.done(); return c; }
  async function take(files){ let ok = 0, solid = 0, bad = ''; busy = files.length; draw(); await load();
    for(const f of files){ try{ let c = await read(f); const see = seeThru(c); if(see) c = trim(c); if(!c) throw 'فاضية'; const b = await new Promise(r => c.toBlob(r, see ? 'image/png' : 'image/jpeg', .94)); c.width = c.height = 0; if(!b) throw 'حفظ';
        const r = {id:uid(), at:Date.now() + ok, type:b.type, buf:await b.arrayBuffer()}; await tx('readwrite', s => s.put(r)); L.unshift({...r, url:URL.createObjectURL(b)}); ok++; if(!see) solid++; }
      catch(e){ bad = e && e.name === 'QuotaExceededError' ? 'مساحة الجوال ممتلية، ما انحفظت الصورة' : why(f, e); } busy--; if(isOpen()) draw(); }
    busy = 0; if(isOpen()) draw(); if(ok) navigator.storage?.persist?.().catch(() => {});
    say(bad || (solid ? (ok === 1 ? 'انحفظت، بس لها خلفية' : 'انحفظوا، بس فيهم ' + (solid === 1 ? 'صورة لها خلفية' : solid + ' لهم خلفية')) + '. شيلها من قسم «إزالة الخلفية» وارفعها مرة ثانية' : ok > 1 ? 'انحفظوا بقسم LOGO' : 'انحفظت بقسم LOGO. اضغطها عشان تنضاف'), bad || solid ? 6500 : 3000); }
  async function use(id){ const r = L.find(x => x.id === id); if(!r) return; const im = new Image(); im.src = r.url; try{ await im.decode(); }catch(e){ say('ما قدرت أفتح هالصورة', 4000); return; } const c = mk(im.naturalWidth, im.naturalHeight); c.getContext('2d').drawImage(im, 0, 0); add(c, .36); }
  async function drop(id){ try{ await tx('readwrite', s => s.delete(id)); }catch(e){ say('ما انحذفت، جرب مرة ثانية', 3500); return; } const i = L.findIndex(x => x.id === id); if(i >= 0){ URL.revokeObjectURL(L[i].url); L.splice(i, 1); } sure = ''; if(!L.length) edit = false; draw(); }
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*,.svg'; inp.multiple = true; inp.hidden = true; inp.id = 'dzLogo'; host.append(inp); inp.onchange = () => { const f = [...inp.files]; inp.value = ''; if(f.length) take(f); };
  host.addEventListener('click', e => { const b = e.target.closest('[data-logo]'); if(!b || !P.contains(b)) return; e.stopPropagation(); const v = b.dataset.logo;
    if(v === '+') inp.click(); else if(v === 'edit'){ edit = !edit; sure = ''; draw(); } else if(edit){ if(sure === v) drop(v); else { sure = v; draw(); } } else use(v); }, true);
  return {html(){ if(!L){ load(); return '<div class="dz-lgh"><b>LOGO</b></div>'; }
    return `<div class="dz-lgh"><b>LOGO</b><small>${edit ? 'اضغط اللي تبي تحذفه' : L.length ? 'اضغط الصورة وتنضاف على تصميمك' : ''}</small>${L.length ? `<button class="dz-chip${edit ? ' on' : ''}" data-logo="edit">${edit ? 'تم' : 'حذف'}</button>` : ''}</div><div class="dz-lgs${edit ? ' ed' : ''}"><button class="n" data-logo="+">${ic('plus')}<span>${busy ? 'أحفظ…' : 'أضف صورة'}</span></button>${L.map(r => `<button data-logo="${r.id}" aria-label="${edit ? 'احذف' : 'أضف على التصميم'}"${sure === r.id ? ' class="sure"' : ''}><img src="${r.url}" alt="" draggable="false">${edit ? `<i>${sure === r.id ? 'أكيد؟' : ic('trash')}</i>` : ''}</button>`).join('')}</div>${L.length ? '' : '<p class="dz-lge">ارفع شعارك أو سيارتك أو أي صورة بدون خلفية (PNG أو SVG). تنحفظ هني وتحطها على أي تصميم.</p>'}`; }};
}
