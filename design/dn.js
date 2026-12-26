/* إزالة الـ Noise لقسم «تصميم» (Web Worker، كله داخل الجوال).
   الطريقة: نقيس بصمة التشويش من أنعم مناطق الصورة نفسها (لكل تردد ولكل درجة إضاءة)، وبعدها DCT 8×8 متداخل على عدة مقاسات:
   اللي أضعف من التشويش ينشال واللي أقوى (حواف، نجوم، تفاصيل) يبقى. الإضاءة والألوان كل وحدة بقوتها. */
(() => {
  const c = k => .5 * Math.cos(k * Math.PI / 16), C1 = c(1), C2 = c(2), C3 = c(3), C5 = c(5), C6 = c(6), C7 = c(7), K = Math.SQRT1_2 / 2;
  function fwd(a){ for(let pass = 0; pass < 2; pass++){ const s = pass ? 8 : 1, t = pass ? 1 : 8; for(let i = 0, o = 0; i < 8; i++, o += t){
      const x0 = a[o], x1 = a[o + s], x2 = a[o + 2 * s], x3 = a[o + 3 * s], x4 = a[o + 4 * s], x5 = a[o + 5 * s], x6 = a[o + 6 * s], x7 = a[o + 7 * s], s0 = x0 + x7, s1 = x1 + x6, s2 = x2 + x5, s3 = x3 + x4, d0 = x0 - x7, d1 = x1 - x6, d2 = x2 - x5, d3 = x3 - x4, t0 = s0 + s3, t1 = s1 + s2, t2 = s0 - s3, t3 = s1 - s2;
      a[o] = (t0 + t1) * K; a[o + 4 * s] = (t0 - t1) * K; a[o + 2 * s] = t2 * C2 + t3 * C6; a[o + 6 * s] = t2 * C6 - t3 * C2;
      a[o + s] = C1 * d0 + C3 * d1 + C5 * d2 + C7 * d3; a[o + 3 * s] = C3 * d0 - C7 * d1 - C1 * d2 - C5 * d3; a[o + 5 * s] = C5 * d0 - C1 * d1 + C7 * d2 + C3 * d3; a[o + 7 * s] = C7 * d0 - C5 * d1 + C3 * d2 - C1 * d3; } } }
  function inv(a){ for(let pass = 0; pass < 2; pass++){ const s = pass ? 8 : 1, t = pass ? 1 : 8; for(let i = 0, o = 0; i < 8; i++, o += t){
      const X0 = a[o], X1 = a[o + s], X2 = a[o + 2 * s], X3 = a[o + 3 * s], X4 = a[o + 4 * s], X5 = a[o + 5 * s], X6 = a[o + 6 * s], X7 = a[o + 7 * s], p = (X0 + X4) * K, q = (X0 - X4) * K, r = C2 * X2 + C6 * X6, u = C6 * X2 - C2 * X6, s0 = p + r, s3 = p - r, s1 = q + u, s2 = q - u,
        o0 = C1 * X1 + C3 * X3 + C5 * X5 + C7 * X7, o1 = C3 * X1 - C7 * X3 - C1 * X5 - C5 * X7, o2 = C5 * X1 - C1 * X3 + C7 * X5 + C3 * X7, o3 = C7 * X1 - C5 * X3 + C3 * X5 - C1 * X7;
      a[o] = s0 + o0; a[o + 7 * s] = s0 - o0; a[o + s] = s1 + o1; a[o + 6 * s] = s1 - o1; a[o + 2 * s] = s2 + o2; a[o + 5 * s] = s2 - o2; a[o + 3 * s] = s3 + o3; a[o + 4 * s] = s3 - o3; } } }
  const down = p => { const w = p.w >> 1, h = p.h >> 1, o = new Float32Array(w * h), d = p.d; for(let y = 0, i = 0; y < h; y++) for(let x = 0, j = y * 2 * p.w; x < w; x++, j += 2) o[i++] = (d[j] + d[j + 1] + d[j + p.w] + d[j + p.w + 1]) * .25; return {w, h, d:o}; };
  function up(p){ const {w, h, d} = p, W = w * 2, H = h * 2, o = new Float32Array(W * H); for(let y = 0; y < H; y++){ const m = y >> 1, n = y & 1 ? Math.min(h - 1, m + 1) : Math.max(0, m - 1), a = m * w, b = n * w, r = y * W;
      for(let x = 0; x < w; x++){ const l = x ? x - 1 : 0, g = x < w - 1 ? x + 1 : x, v = d[a + x] * .75 + d[b + x] * .25; o[r + 2 * x] = v * .75 + (d[a + l] * .75 + d[b + l] * .25) * .25; o[r + 2 * x + 1] = v * .75 + (d[a + g] * .75 + d[b + g] * .25) * .25; } } return {w:W, h:H, d:o}; }
  // RGBA → Y و Cb و Cr، والمقاسات تتكمل لمضاعفات 16
  function planes(a, w, h){ const W = (w + 15) & ~15, H = (h + 15) & ~15, Y = new Float32Array(W * H), U = new Float32Array(W * H), V = new Float32Array(W * H);
    for(let y = 0, i = 0; y < H; y++){ const r = Math.min(y, h - 1) * w; for(let x = 0; x < W; x++, i++){ const j = (r + (x < w ? x : w - 1)) * 4, R = a[j], G = a[j + 1], B = a[j + 2], l = .299 * R + .587 * G + .114 * B; Y[i] = l; U[i] = (B - l) * .564; V[i] = (R - l) * .713; } }
    return [Y, U, V].map(d => ({w:W, h:H, d})); }
  const buf = new Float32Array(64);
  function dct(p, guide, prof, gain, k){ // تنظيف مستوى واحد
    const {w, h, d} = p, out = new Float32Array(w * h), wt = new Float32Array(w * h), T = new Float32Array(64), g = guide.d, ys = [], xs = []; for(let i = 0; i < 64; i++) T[i] = (k * prof[i]) ** 2;
    for(let y = 0; y < h - 8; y += 3) ys.push(y); ys.push(h - 8); for(let x = 0; x < w - 8; x += 3) xs.push(x); xs.push(w - 8);
    for(const y of ys) for(const x of xs){ const o = y * w + x; for(let j = 0, n = 0, q = o; j < 8; j++, q += w) for(let i = 0; i < 8; i++) buf[n++] = d[q + i]; fwd(buf);
      const l = (g[o + 2 * w + 2] + g[o + 2 * w + 5] + g[o + 5 * w + 2] + g[o + 5 * w + 5]) * .25 / 32, b = l < 0 ? 0 : l > 6.99 ? 6.99 : l, bi = b | 0, gn = gain[bi] + (gain[bi + 1] - gain[bi]) * (b - bi), g2 = gn * gn; let nz = 1;
      for(let i = 1; i < 64; i++){ const v = buf[i], e = v * v, t = T[i] * g2; if(e <= t) buf[i] = 0; else { buf[i] = v * (1 - t / e); nz++; } }
      const W = 1 / nz; if(nz === 1){ const v = buf[0] * .125; for(let j = 0, q = o; j < 8; j++, q += w) for(let i = 0; i < 8; i++){ out[q + i] += v; wt[q + i] += 1; } } else { inv(buf); for(let j = 0, n = 0, q = o; j < 8; j++, q += w) for(let i = 0; i < 8; i++){ out[q + i] += buf[n++] * W; wt[q + i] += W; } } }
    for(let i = 0; i < out.length; i++) out[i] /= wt[i]; return {w, h, d:out}; }
  function multi(p, guide, prof, gain, k, lv){ // من الأصغر للأكبر: البقع الكبيرة تنشال من المقاس الصغير
    const D = dct(p, guide, prof[lv], gain, k); if(lv === 2 || p.w < 32 || p.h < 32) return D; const low = multi(down(p), down(guide), prof, gain, k, lv + 1), a = up(down(D)), b = up(low); for(let i = 0; i < D.d.length; i++) D.d[i] += b.d[i] - a.d[i]; return D; }

  /* بصمة التشويش من مربعات موزعة على الصورة */
  function profile(tiles){ const acc = [0, 1, 2].map(() => [[], [], []]);
    for(const t of tiles){ const pl = planes(new Uint8ClampedArray(t.buf), t.w, t.h); pl.forEach((p, ch) => { let g = pl[0]; if(ch){ p = down(p); g = down(g); }
        for(let lv = 0; lv < 3; lv++){ const st = lv ? 4 : 8; for(let y = 0; y <= p.h - 8; y += st) for(let x = 0; x <= p.w - 8; x += st){ const c8 = new Float32Array(64); let l = 0; for(let j = 0; j < 8; j++) for(let i = 0; i < 8; i++){ const q = (y + j) * p.w + x + i; c8[j * 8 + i] = p.d[q]; l += g.d[q]; } l /= 64; if(l < 2 || l > 251) continue;
              fwd(c8); let e = 0; for(let i = 0; i < 64; i++) if((i >> 3) + (i & 7) >= 3) e += c8[i] * c8[i]; if(e > .02) acc[ch][lv].push({c8, e, l}); } if(lv < 2){ p = down(p); g = down(g); } } }); }
    const med = a => { a.sort((x, y) => x - y); return a[a.length >> 1] || 0; };
    const prof = acc.map(ch => ch.map(bl => { const o = new Float32Array(64); if(bl.length < 12) return o; bl.sort((a, b) => a.e - b.e); const sel = bl.slice(Math.floor(bl.length * .02), Math.max(12, Math.ceil(bl.length * .12)));
      for(let i = 1; i < 64; i++) o[i] = med(sel.map(b => Math.abs(b.c8[i]))) / .6745 * 1.12; const mid = []; for(let i = 1; i < 64; i++){ const s = (i >> 3) + (i & 7); if(s >= 3 && s <= 5) mid.push(o[i]); } const cap = 1.35 * med(mid); for(const i of [1, 2, 8, 9, 16]) o[i] = Math.min(o[i], cap); for(let i = 1; i < 64; i++) o[i] = Math.max(o[i], cap * .12); return o; }));
    const gain = acc.map(ch => { const bl = ch[0], G = new Float32Array(8).fill(0), ref = bl.length ? Math.sqrt(bl[Math.floor(bl.length * .07)].e) : 1; for(let b = 0; b < 8; b++){ const e = bl.filter(q => Math.abs(q.l / 32 - b) < .75).map(q => q.e).sort((x, y) => x - y); if(e.length > 24) G[b] = Math.sqrt(e[Math.floor(e.length * .1)]) / ref; }
      for(let b = 0; b < 8; b++) if(!G[b]){ let n = 1; for(let k = 1; k < 8; k++){ if(G[b - k] > 0){ n = G[b - k]; break; } if(G[b + k] > 0){ n = G[b + k]; break; } } G[b] = -n; } return G.map(v => Math.min(2.4, Math.max(.8, Math.abs(v)))); });
    let s = 0; for(let i = 1; i < 64; i++) s += prof[0][0][i] ** 2; return {prof, gain, level:Math.sqrt(s / 63) * gain[0].reduce((a, b) => a + b) / 8}; }

  /* s = {y قوة التنظيف, c بقع الألوان, d حدة التفاصيل} كلها 0..1 */
  function clean(a, w, h, pf, s){ let [Y, U, V] = planes(a, w, h); const g = Y, {prof, gain} = pf;
    if(s.c > 0){ const gh = down(g), k = 1.2 + 5.3 * s.c, m = Math.min(1, s.c * 5); [U, V] = [U, V].map((p, i) => { const n = up(multi(down(p), gh, prof[i + 1], gain[i + 1], k, 0)); if(m < 1) for(let j = 0; j < n.d.length; j++) n.d[j] = p.d[j] + (n.d[j] - p.d[j]) * m; return n; }); }
    if(s.y > 0) Y = multi(Y, g, prof[0], gain[0], 4.6 * s.y, 0);
    if(s.d > 0){ const {w:W, h:H, d} = Y, o = new Float32Array(d); for(let y = 1; y < H - 1; y++) for(let x = 1, i = y * W + 1; x < W - 1; x++, i++){ const bl = (d[i - W - 1] + d[i - W + 1] + d[i + W - 1] + d[i + W + 1] + 2 * (d[i - 1] + d[i + 1] + d[i - W] + d[i + W]) + 4 * d[i]) / 16; let e = (d[i] - bl) * 2.2 * s.d; o[i] += e > 22 ? 22 : e < -22 ? -22 : e; } Y = {w:W, h:H, d:o}; }
    const W = Y.w, o = new Uint8ClampedArray(w * h * 4); for(let y = 0, i = 0; y < h; y++) for(let x = 0, j = y * W; x < w; x++, j++, i += 4){ const l = Y.d[j], u = U.d[j] / .564, v = V.d[j] / .713; o[i] = l + v; o[i + 2] = l + u; o[i + 1] = l - .50937 * v - .19421 * u; o[i + 3] = 255; } return o; }
  self.dnCore = {profile, clean};
  self.onmessage = e => { const m = e.data; try{ if(m.t === 'profile') self.postMessage({id:m.id, r:profile(m.tiles)}); else { const o = clean(new Uint8ClampedArray(m.buf), m.w, m.h, m.pf, m.s); self.postMessage({id:m.id, r:o.buffer}, [o.buffer]); } }catch(x){ self.postMessage({id:m.id, err:String(x)}); } };
})();
