/* صور RAW: نطلع النسخة الكاملة اللي داخل الملف إذا موجودة (CR3, ARW, NEF, RAF…)، وإذا صغيرة نفك الخام نفسه (DNG الدرون). كله داخل الجوال */
'use strict';
const SZ = {1:1,2:1,3:2,4:4,5:8,6:1,7:1,8:2,9:4,10:8,11:4,12:8,13:4};
function jpegs(u){ // كل نسخ JPEG العادية داخل الملف مع مقاسها
  const out = [], N = u.length; let i = 0;
  while((i = u.indexOf(0xff, i)) >= 0 && i < N - 12){
    if(u[i + 1] !== 0xd8 || u[i + 2] !== 0xff){ i++; continue; }
    let p = i + 2, or = 0; for(let n = 0; n < 60 && p < N - 10 && u[p] === 0xff; n++){ const k = u[p + 1], l = u[p + 2] << 8 | u[p + 3];
      if(k === 0xe1 && u[p + 4] === 0x45 && u[p + 5] === 0x78){ try{ or = (tiff(u, p + 10)[0] || {})[274]?.[0] || 0; }catch(e){} }
      if(k >= 0xc0 && k <= 0xc2){ const h = u[p + 5] << 8 | u[p + 6], w = u[p + 7] << 8 | u[p + 8]; if(u[p + 4] === 8 && (u[p + 9] === 3 || u[p + 9] === 1) && w > 300 && h > 200 && w < 20000 && h < 20000) out.push({at:i, w, h, or}); break; }
      if(k === 0xda || k === 0xc3 || l < 2) break; p += 2 + l; }
    i += 2; }
  return out;
}
function jend(u, s){ let p = s + 2; while(p < u.length - 3 && u[p] === 0xff){ const k = u[p + 1]; if(k === 0xd9) return p + 2; if(k === 0xff){ p++; continue; } p += 2 + (u[p + 2] << 8 | u[p + 3]); if(k !== 0xda) continue; for(;;){ p = u.indexOf(0xff, p); if(p < 0 || p > u.length - 2) return u.length; const m = u[p + 1]; if(m === 0 || (m >= 0xd0 && m <= 0xd7)){ p += 2; continue; } if(m === 0xff){ p++; continue; } break; } } return Math.min(u.length, Math.max(p, s + 4)); }
function tiff(u, b){ // كل الفهارس (IFD) ومعاها الفرعية
  const d = new DataView(u.buffer, u.byteOffset + b), le = d.getUint16(0) === 0x4949; if(!le && d.getUint16(0) !== 0x4d4d) return [];
  const q = [d.getUint32(4, le)], R = [], seen = new Set();
  while(q.length && R.length < 24){ const o = q.shift(); if(!o || seen.has(o) || o + 2 > d.byteLength) continue; seen.add(o); const n = d.getUint16(o, le), T = {at:o}; R.push(T);
    for(let i = 0; i < n; i++){ const e = o + 2 + i * 12; if(e + 12 > d.byteLength) break; const t = d.getUint16(e, le), y = d.getUint16(e + 2, le), c = d.getUint32(e + 4, le), z = (SZ[y] || 1) * c, p = z <= 4 ? e + 8 : d.getUint32(e + 8, le);
      if(p + z > d.byteLength) continue; if(y === 7 || y === 1 || y === 2 || y === 6){ T[t] = new Uint8Array(u.buffer, u.byteOffset + b + p, z); continue; } if(c > 70000) continue;
      const a = []; for(let j = 0; j < c; j++){ const x = p + j * SZ[y]; a.push(y === 3 ? d.getUint16(x, le) : y === 4 || y === 13 ? d.getUint32(x, le) : y === 8 ? d.getInt16(x, le) : y === 9 ? d.getInt32(x, le) : y === 11 ? d.getFloat32(x, le) : y === 12 ? d.getFloat64(x, le) : y === 5 ? d.getUint32(x, le) / (d.getUint32(x + 4, le) || 1) : y === 10 ? d.getInt32(x, le) / (d.getInt32(x + 4, le) || 1) : 0); }
      T[t] = a; if(t === 330) q.push(...a); }
    const nx = o + 2 + n * 12; if(nx + 4 <= d.byteLength) q.push(d.getUint32(nx, le)); }
  return R;
}
function orientOf(u){ if(u[4] === 0x66 && u[5] === 0x74){ for(let i = 0; i < 4096; i++) if(u[i] === 0x43 && u[i + 1] === 0x4d && u[i + 2] === 0x54 && u[i + 3] === 0x31) return (tiff(u, i + 4)[0] || {})[274]?.[0] || 1; return 1; }
  try{ return (tiff(u, 0)[0] || {})[274]?.[0] || 1; }catch(e){ return 1; } }
// Lossless JPEG (SOF3) ← مصفوفة 16 بت
function ljpeg(u, s, end){
  let p = s + 2, W = 0, H = 0, C = 0, P = 0, ss = 1, pt = 0, ri = 0; const HT = [], tb = [];
  for(;;){ if(u[p] !== 0xff) throw 'ljpeg'; const k = u[p + 1], l = u[p + 2] << 8 | u[p + 3];
    if(k === 0xc3){ P = u[p + 4]; H = u[p + 5] << 8 | u[p + 6]; W = u[p + 7] << 8 | u[p + 8]; C = u[p + 9]; }
    else if(k === 0xc4){ let q = p + 4; const e = p + 2 + l; while(q < e){ const id = u[q++] & 15, bits = u.subarray(q, q + 16); q += 16; const t = new Uint16Array(65536); let code = 0; for(let n = 1; n <= 16; n++){ for(let j = 0; j < bits[n - 1]; j++){ const v = u[q++], a = code << (16 - n); t.fill(n << 8 | v, a, a + (1 << (16 - n))); code++; } code <<= 1; } HT[id] = t; } }
    else if(k === 0xdd) ri = u[p + 4] << 8 | u[p + 5];
    else if(k === 0xda){ const n = u[p + 4]; for(let j = 0; j < n; j++) tb[j] = u[p + 6 + j * 2] >> 4; ss = u[p + 5 + n * 2]; pt = u[p + 7 + n * 2] & 15; p += 2 + l; break; }
    p += 2 + l; }
  if(ri || !W || !H || C > 4) throw 'ljpeg'; const R = W * C, o = new Uint16Array(R * H); let acc = 0, nb = 0;
  const fill = () => { while(nb <= 16){ let b = p < end ? u[p++] : 0; if(b === 0xff){ if(u[p] === 0) p++; else { p--; b = 0; if(p >= end - 2) p = end; else p = end; } } acc = (acc << 8 | b) >>> 0; nb += 8; } };
  const diff = t => { fill(); const c = t[acc << (32 - nb) >>> 16], n = c >> 8, v = c & 255; if(!n) throw 'code'; nb -= n; if(!v) return 0; if(v === 16) return 32768; if(nb < v) fill(); const x = (acc << (32 - nb) >>> (32 - v)); nb -= v; return x < 1 << (v - 1) ? x - (1 << v) + 1 : x; };
  const ini = 1 << (P - pt - 1);
  for(let y = 0, i = 0; y < H; y++) for(let x = 0; x < W; x++) for(let c = 0; c < C; c++, i++){ let q; if(!y) q = x ? o[i - C] : ini; else if(!x) q = o[i - R]; else { const a = o[i - C], b = o[i - R], d = o[i - R - C]; q = ss === 1 ? a : ss === 2 ? b : ss === 3 ? d : ss === 4 ? a + b - d : ss === 5 ? a + (b - d >> 1) : ss === 6 ? b + (a - d >> 1) : a + b >> 1; } o[i] = q + diff(HT[tb[c]]); }
  if(pt) for(let i = 0; i < o.length; i++) o[i] <<= pt; return {o, w:R, h:H};
}
function inv3(m){ const [a, b, c, d, e, f, g, h, i] = m, A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, D = 1 / (a * A + b * B + c * C); return [A * D, (c * h - b * i) * D, (b * f - c * e) * D, B * D, (a * i - c * g) * D, (c * d - a * f) * D, C * D, (b * g - a * h) * D, (a * e - b * d) * D]; }
function dng(u){ // ← {w, h, px:Uint16 (RGB خطي بعد توازن الأبيض)}
  const I = tiff(u, 0), M = I[0], T = I.filter(t => (t[262]?.[0] === 32803 || (t[262]?.[0] === 34892 && t[277]?.[0] === 3)) && (t[259]?.[0] === 7 || t[259]?.[0] === 1)).sort((a, b) => b[256][0] - a[256][0])[0]; if(!T) return null;
  const le = u[0] === 0x49, W = T[256][0], H = T[257][0], cf = T[33422], g = k => T[k] || M[k]; const N3 = T[262][0] === 34892 ? 3 : 1; if(N3 === 1 && (!cf || cf.length !== 4 || (T[277] && T[277][0] !== 1))) return null;
  const tw = T[322]?.[0] || W, th = T[323]?.[0] || T[278]?.[0] || H, off = T[324] || T[273], cnt = T[325] || T[279], ac = Math.ceil(W / tw), raw = new Uint16Array(W * H * N3), bits = T[258][0]; if(T[259][0] === 1 && bits !== 16) return null;
  off.forEach((o, n) => { const X = n % ac * tw, Y = (n / ac | 0) * th; let t; if(T[259][0] === 7){ const r = ljpeg(u, o, o + cnt[n]); t = r.o; if(r.w * r.h < tw * N3 * Math.min(th, H - Y)) throw 'tile'; } else { t = new Uint16Array(cnt[n] >> 1); for(let i = 0, p = o; i < t.length; i++, p += 2) t[i] = le ? u[p] | u[p + 1] << 8 : u[p] << 8 | u[p + 1]; }
    for(let y = 0; y < th && Y + y < H; y++) raw.set(t.subarray(y * tw * N3, (y * tw + Math.min(tw, W - X)) * N3), ((Y + y) * W + X) * N3); });
  const lin = T[50712]; if(lin) for(let i = 0; i < raw.length; i++) raw[i] = lin[Math.min(raw[i], lin.length - 1)];
  const ba = T[50714] || [0], bl = i => ba[ba.length === 4 ? i : 0], wh = T[50717]?.[0] || 65535, nz = M[50728] || [1, 1, 1], act = T[50829] || [0, 0, H, W], ox = act[1] & 1, oy = act[0] & 1;
  const hs = act[2] - act[0], ws = act[3] - act[1], half = ws >= 6000, w = half ? ws >> 1 : ws, h = half ? hs >> 1 : hs, px = new Uint16Array(w * h * 3), x0 = act[1], y0 = act[0];
  if(N3 === 3){ // ملون جاهز (ProRAW)
    const st = half ? 2 : 1, wt = c => (T[50717] || [65535])[Math.min(c, (T[50717]?.length || 1) - 1)], bk = c => ba[Math.min(c, ba.length - 1)], k = [0, 1, 2].map(c => 65535 / (wt(c) - bk(c)) / nz[c]);
    for(let y = 0, o = 0; y < h; y++) for(let x = 0; x < w; x++) for(let c = 0; c < 3; c++, o++){ const i = ((y0 + y * st) * W + x0 + x * st) * 3 + c, v = ((st === 1 ? raw[i] : (raw[i] + raw[i + 3] + raw[i + W * 3] + raw[i + W * 3 + 3]) / 4) - bk(c)) * k[c]; px[o] = v < 0 ? 0 : v > 65535 ? 65535 : v; }
  } else {
  const col = [0, 1, 2, 3].map(i => cf[((i >> 1) ^ oy) << 1 | ((i & 1) ^ ox)]), K = [0, 1, 2, 3].map(i => 65535 / (wh - bl(i)) / nz[col[i]]), B = [0, 1, 2, 3].map(bl);
  for(let y = 0, i = 0; y < H; y++) for(let x = 0; x < W; x++, i++){ const q = (y & 1) << 1 | (x & 1), v = (raw[i] - B[q]) * K[q]; raw[i] = v < 0 ? 0 : v > 65535 ? 65535 : v; }
  // الدقة العالية: كل ٤ خلايا بكسل. الدقة العادية: تلوين كامل (Malvar)
  const at = (y, x) => cf[(y & 1) << 1 | (x & 1)];
  if(half){ for(let y = 0, o = 0; y < h; y++) for(let x = 0; x < w; x++, o += 3){ const i = (y0 + y * 2) * W + x0 + x * 2; let G = 0; for(let q = 0; q < 4; q++){ const v = raw[i + (q >> 1) * W + (q & 1)], c = at(y0 + (q >> 1), x0 + (q & 1)); if(c === 1) G += v; else px[o + c] = v; } px[o + 1] = G >> 1; } }
  else { const cl = v => v < 0 ? 0 : v > 65535 ? 65535 : v; for(let y = 0, o = 0; y < h; y++) for(let x = 0; x < w; x++, o += 3){ const Y = Math.min(H - 3, Math.max(2, y0 + y)), X = Math.min(W - 3, Math.max(2, x0 + x)), Q = Y * W + X, c = at(Y, X), v = raw[Q], n = raw[Q - W], s = raw[Q + W], e = raw[Q + 1], l = raw[Q - 1], v2 = raw[Q - 2 * W] + raw[Q + 2 * W], h2 = raw[Q - 2] + raw[Q + 2], dg = raw[Q - W - 1] + raw[Q - W + 1] + raw[Q + W - 1] + raw[Q + W + 1];
      if(c !== 1){ px[o + c] = v; px[o + 1] = cl((4 * v + 2 * (n + s + e + l) - v2 - h2) / 8); px[o + 2 - c] = cl((6 * v + 2 * dg - 1.5 * (v2 + h2)) / 8); }
      else { px[o + 1] = v; const hc = at(Y, X + 1); px[o + hc] = cl((5 * v + 4 * (e + l) - h2 - dg + .5 * v2) / 8); px[o + 2 - hc] = cl((5 * v + 4 * (n + s) - v2 - dg + .5 * h2) / 8); } } }
  }
  // تصحيح العدسة: تعتيم الأطراف والانحناء
  let P = px, ob = T[51022]; if(ob){ const d = new DataView(ob.buffer, ob.byteOffset, ob.length); let r = 4; for(let n = d.getUint32(0); n--;){ const id = d.getUint32(r), L = d.getUint32(r + 12), b = r + 16; r = b + L;
      if(id === 9){ const I4 = k => d.getUint32(b + k * 4), pl = I4(4), np = I4(5), mv = I4(8), mh = I4(9), sv = d.getFloat64(b + 40), sh = d.getFloat64(b + 48), ov = d.getFloat64(b + 56), oh = d.getFloat64(b + 64), mp = d.getUint32(b + 72), G = (a, c, e) => d.getFloat32(b + 76 + ((a * mh + c) * mp + e) * 4), m = new Float32Array(mv * mh * mp); for(let i = 0; i < m.length; i++) m[i] = G(0, 0, i);
        for(let y = 0; y < h; y++){ const fy = Math.min(mv - 1, Math.max(0, ((y + .5) / h - ov) / sv)), y1 = Math.min(mv - 2, fy | 0), ty = fy - y1; for(let x = 0; x < w; x++){ const fx = Math.min(mh - 1, Math.max(0, ((x + .5) / w - oh) / sh)), x1 = Math.min(mh - 2, fx | 0), tx = fx - x1, a = (y1 * mh + x1) * mp, o = (y * w + x) * 3; for(let c = pl; c < Math.min(3, pl + np); c++){ const e = Math.min(mp - 1, c - pl), k = (m[a + e] * (1 - tx) + m[a + mp + e] * tx) * (1 - ty) + (m[a + mh * mp + e] * (1 - tx) + m[a + mh * mp + mp + e] * tx) * ty, v = P[o + c] * k; P[o + c] = v > 65535 ? 65535 : v; } } } }
      else if(id === 1){ const np = d.getUint32(b), F = k => d.getFloat64(b + 4 + k * 8), k = Array.from({length:3}, (_, c) => Array.from({length:6}, (_, j) => F(Math.min(c, np - 1) * 6 + j))); if(k.every(a => a[0] === 1 && a.slice(1).every(v => !v))) continue;
        const cx = F(np * 6) * w, cy = F(np * 6 + 1) * h, m = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)), O = new Uint16Array(P.length);
        for(let y = 0, o = 0; y < h; y++) for(let x = 0; x < w; x++, o += 3){ const dx = (x + .5 - cx) / m, dy = (y + .5 - cy) / m, r2 = dx * dx + dy * dy; for(let c = 0; c < 3; c++){ const q = k[c], f = q[0] + r2 * (q[1] + r2 * (q[2] + r2 * q[3])), sx = cx + m * (f * dx + 2 * q[4] * dx * dy + q[5] * (r2 + 2 * dx * dx)) - .5, sy = cy + m * (f * dy + 2 * q[5] * dx * dy + q[4] * (r2 + 2 * dy * dy)) - .5, X = Math.min(w - 2, Math.max(0, Math.floor(sx))), Y = Math.min(h - 2, Math.max(0, Math.floor(sy))), tx = Math.min(1, Math.max(0, sx - X)), ty = Math.min(1, Math.max(0, sy - Y)), a = (Y * w + X) * 3 + c; O[o + c] = (P[a] * (1 - tx) + P[a + 3] * tx) * (1 - ty) + (P[a + w * 3] * (1 - tx) + P[a + w * 3 + 3] * tx) * ty; } }
        P = O; } } }
  // ألوان الكاميرا ← sRGB
  const CM = M[50722] || M[50721], X = [.4124564, .3575761, .1804375, .2126729, .7151522, .072175, .0193339, .119192, .9503041]; let m = [1, 0, 0, 0, 1, 0, 0, 0, 1]; if(CM && CM.length === 9){ const r = Array(9).fill(0); for(let i = 0; i < 3; i++) for(let j = 0; j < 3; j++) for(let k = 0; k < 3; k++) r[i * 3 + j] += CM[i * 3 + k] * X[k * 3 + j]; for(let i = 0; i < 3; i++){ const t = r[i * 3] + r[i * 3 + 1] + r[i * 3 + 2]; for(let j = 0; j < 3; j++) r[i * 3 + j] /= t; } m = inv3(r); }
  for(let i = 0; i < P.length; i += 3){ const a = P[i], b = P[i + 1], c = P[i + 2]; for(let j = 0; j < 3; j++){ const v = m[j * 3] * a + m[j * 3 + 1] * b + m[j * 3 + 2] * c; P[i + j] = v < 0 ? 0 : v > 65535 ? 65535 : v; } }
  return {w, h, px:P};
}
const G16 = i => { const v = i / 65535; return v <= .0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - .055; };
// الإضاءة والألوان: كل قناة نطابق توزيعها مع نسخة الكاميرا الصغيرة، فتطلع مثل ما صورتها
async function tone(R, blob){ const n = 512, my = [0, 1, 2].map(() => new Float64Array(n)), st = Math.max(1, R.w / 480 | 0); let N = 0, cam = null, tot = 0;
  for(let y = 0; y + st <= R.h; y += st) for(let x = 0; x + st <= R.w; x += st){ const s = [0, 0, 0]; let c = 0; for(let j = 0; j < st; j += 2) for(let i = 0; i < st; i += 2){ const o = ((y + j) * R.w + x + i) * 3; s[0] += R.px[o]; s[1] += R.px[o + 1]; s[2] += R.px[o + 2]; c++; } for(let q = 0; q < 3; q++) my[q][Math.min(n - 1, G16(s[q] / c) * n | 0)]++; N++; }
  try{ const b = await createImageBitmap(blob), c = new OffscreenCanvas(480, 270), g = c.getContext('2d'); g.drawImage(b, 0, 0, 480, 270); const d = g.getImageData(0, 0, 480, 270).data; cam = [0, 1, 2].map(() => new Float64Array(256)); for(let i = 0; i < d.length; i += 4) for(let q = 0; q < 3; q++) cam[q][d[i + q]]++; tot = d.length / 4; }catch(e){ cam = null; }
  let pw = 1; if(!cam){ let a = 0, p = 0; while(p < n - 1 && (a += my[1][p]) < N / 2) p++; pw = Math.min(1, Math.max(.45, Math.log(.42) / Math.log(Math.min(.95, Math.max(.02, p / n))))); }
  return [0, 1, 2].map(q => { const L = new Float64Array(n), m = my[q]; if(!cam) for(let i = 0; i < n; i++) L[i] = 255 * Math.pow(i / (n - 1), pw);
    else { const C = cam[q]; let a = 0, t = 0, k = 0; for(let i = 0; i < n; i++){ const mid = (a + m[i] / 2) / N; a += m[i]; while(k < 255 && (t + C[k]) / tot < mid){ t += C[k]; k++; } L[i] = C[k] ? k - .5 + Math.min(1, Math.max(0, (mid * tot - t) / C[k])) : k; }
      let lo = 0, hi = n - 1; while(lo < n - 1 && !m[lo]) lo++; while(hi > 0 && !m[hi]) hi--; for(let i = 0; i < lo; i++) L[i] = L[lo] * i / lo; for(let i = hi + 1; i < n; i++) L[i] = L[hi] + (255 - L[hi]) * (i - hi) / (n - 1 - hi);
      for(let z = 0; z < 3; z++){ const s = L.slice(); for(let i = 0; i < n; i++){ const e = Math.min(8, i, n - 1 - i); let t = 0; for(let j = i - e; j <= i + e; j++) t += s[j]; L[i] = t / (2 * e + 1); } } }
    const T = new Uint8ClampedArray(65536); for(let i = 0; i < 65536; i++){ const f = G16(i) * (n - 1), k = Math.min(n - 2, f | 0); T[i] = L[k] + (L[k + 1] - L[k]) * (f - k); } return T; }); }
onmessage = async e => { try{ const u = new Uint8Array(await e.data.arrayBuffer()), or = orientOf(u), J = jpegs(u).sort((a, b) => b.w * b.h - a.w * a.h), j = J[0], cut = o => new Blob([u.slice(o.at, jend(u, o.at))], {type:'image/jpeg'});
    if(!j || Math.max(j.w, j.h) < 2400){ let R = null; try{ R = dng(u); }catch(_){ R = null; }
      if(R){ const T = await tone(R, j ? cut(j) : new Blob()), a = new Uint8ClampedArray(R.w * R.h * 4); for(let i = 0, o = 0; o < a.length; i += 3, o += 4){ a[o] = T[0][R.px[i]]; a[o + 1] = T[1][R.px[i + 1]]; a[o + 2] = T[2][R.px[i + 2]]; a[o + 3] = 255; } postMessage({px:a.buffer, w:R.w, h:R.h, or}, [a.buffer]); return; } }
    if(!j) throw u.length < 1000 ? 'empty' : 'none'; postMessage({jpg:cut(j), w:j.w, h:j.h, or:j.or ? 1 : or}); }catch(x){ postMessage({err:String(x)}); } };
