// استكرات: 200 صورة شفافة بأربع أقسام. الصور الصغيرة للقائمة، والكبيرة تنزل لما تنضاف
// مخزنها منفصل عن نسخة التطبيق، فتحديث التطبيق ما يمسحها وتشتغل بالبر بدون نت
const STORE = 'kashkoli-stk-1', N = 50, CATS = [['b', 'بر'], ['t', 'تراث ومعالم'], ['s', 'بحر'], ['f', 'أعلام وخرائط']];
const url = (n, big) => './design/stk/' + (big ? '' : 't/') + n + '.webp';
async function get(u){ let c = null; try{ c = await caches.open(STORE); const h = await c.match(u); if(h) return h.blob(); }catch(e){} const r = await fetch(u); if(!r.ok) throw r.status; const b = await r.blob(); if(c) c.put(u, new Response(b, {headers:{'Content-Type':'image/webp'}})).catch(() => {}); return b; }
export default function stickers({P, mk, add, say, isOpen, draw}){
  let cat = 'b', busy = ''; const TH = {}, pend = {}; let filling = false;
  function thumb(n){ if(TH[n]) return Promise.resolve(TH[n]); return pend[n] || (pend[n] = get(url(n)).then(b => TH[n] = URL.createObjectURL(b)).finally(() => delete pend[n])); }
  async function show(){ const c = cat, L = Array.from({length:N}, (_, i) => c + (i + 1)); let i = 0, bad = 0;
    await Promise.all([1, 2, 3, 4, 5, 6].map(async () => { while(i < L.length && cat === c){ const n = L[i++]; try{ const u = await thumb(n), im = P.querySelector(`[data-stk="${n}"] img`); if(im && !im.src) im.src = u; }catch(e){ bad++; } } }));
    if(bad && isOpen() && cat === c) say('في استكرات ما نزلت، تأكد من النت وافتح القسم مرة ثانية', 4500); else fill(); }
  /* ننزل الباقي بهدوء بعد ما يفتح القسم، واحد واحد، ونوقف إذا مشغّل توفير البيانات */
  async function fill(){ if(filling || navigator.connection?.saveData) return; filling = true; try{ const c = await caches.open(STORE), have = new Set((await c.keys()).map(r => r.url)); for(const [k] of CATS) for(let i = 1; i <= N; i++) for(const big of [0, 1]){ if(!isOpen()) return; const u = url(k + i, big); if(!have.has(new URL(u, location.href).href)) await get(u); } }catch(e){} finally{ filling = false; } }
  async function use(n){ if(busy) return; busy = n; P.querySelector(`[data-stk="${n}"]`)?.classList.add('ld'); try{ const u = URL.createObjectURL(await get(url(n, 1))), im = new Image(); try{ im.src = u; await im.decode(); const c = mk(im.naturalWidth, im.naturalHeight); c.getContext('2d').drawImage(im, 0, 0); add(c, .4); } finally { URL.revokeObjectURL(u); } }
    catch(e){ say(navigator.onLine === false ? 'هالستكر ما نزل على جهازك بعد، يحتاج نت أول مرة' : 'ما قدرت أفتح الستكر، جرب مرة ثانية', 4000); } finally{ busy = ''; P.querySelector(`[data-stk="${n}"]`)?.classList.remove('ld'); } }
  P.addEventListener('click', e => { const t = e.target.closest('[data-stc]'), b = e.target.closest('[data-stk]'); if(!t && !b) return; e.stopPropagation(); if(t){ if(cat !== t.dataset.stc){ cat = t.dataset.stc; draw(); } } else use(b.dataset.stk); }, true);
  return {html(){ setTimeout(show); return `<div class="dz-stc" role="tablist">${CATS.map(([k, n]) => `<button role="tab" aria-selected="${k === cat}" class="dz-chip${k === cat ? ' on' : ''}" data-stc="${k}">${n}</button>`).join('')}</div><div class="dz-stk">${Array.from({length:N}, (_, i) => { const n = cat + (i + 1); return `<button data-stk="${n}" aria-label="ستكر ${i + 1}"><img alt="" draggable="false"${TH[n] ? ` src="${TH[n]}"` : ''}></button>`; }).join('')}</div>`; }};
}
