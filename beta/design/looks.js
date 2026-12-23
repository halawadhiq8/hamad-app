/* محرك التلوين لقسم «تصميم»: كل ستايل ينخبز مرة وحدة بجدول 3D LUT (33³) مثل برامج المونتاج، والحساب بفضاء OKLab
   عشان نقدر نلمس لون بروحه (السما، البشرة، الشجر) بدون ما نخرب الباقي.
   الوصفة: ex تعريض · wb حرارة · mg ماجنتا/أخضر · cv منحنى الإضاءة · sat تشبع · hs [[زاوية اللون، العرض، لف، ضرب التشبع، إضاءة]]
   pull شد كل الألوان لقطبين (برتقالي/تيل) · sh/mid/hi [زاوية، قوة] تلوين الظلال والوسط والعالي · rgb منحنيات القنوات · mono أوزان الأبيض والأسود · vig/grain */
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const lin = v => v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4), gam = v => v <= .0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - .055;
const toLab = (r, g, b) => { const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; };
const toRGB = (L, a, b) => { const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]; };
const RAD = Math.PI / 180, dh = (a, b) => ((a - b + 540) % 360) - 180; // فرق زاويتين
function curve(pts){ // منحنى ناعم ما يتذبذب (Fritsch–Carlson)
  const n = pts.length, x = pts.map(p => p[0]), y = pts.map(p => p[1]), d = [], m = []; for(let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  for(let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
  return v => { v = clamp(v, x[0], x[n - 1]); let i = 0; while(i < n - 2 && v > x[i + 1]) i++; const h = x[i + 1] - x[i], t = (v - x[i]) / h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * y[i + 1] + (t3 - t2) * h * m[i + 1]; }; }

function grade(p){
  const cv = p.cv && curve(p.cv), rgb = p.rgb && p.rgb.map(c => c && curve(c)), ex = Math.pow(2, p.ex || 0), wb = p.wb || 0, mg = p.mg || 0, pol = (h, c) => [Math.cos(h * RAD) * c, Math.sin(h * RAD) * c], sh = p.sh && pol(...p.sh), mid = p.mid && pol(...p.mid), hi = p.hi && pol(...p.hi);
  return (r, g, b) => {
    if(p.mono){ const q = p.mono, y = clamp(q[0] * r + q[1] * g + q[2] * b); r = g = b = y; }
    let [L, A, B] = toLab(lin(r) * ex * (1 + .22 * wb + .05 * mg), lin(g) * ex * (1 - .1 * mg), lin(b) * ex * (1 - .26 * wb + .05 * mg));
    if(cv){ const n = cv(clamp(L)), k = L > .02 ? Math.pow(clamp(n / L, .3, 2.2), .55) : 1; L = n; A *= k; B *= k; }
    let C = Math.hypot(A, B), H = (Math.atan2(B, A) / RAD + 360) % 360; const cw = ss(.012, .05, C);
    if(p.hs) { let dH = 0, kS = 1, dL = 0; for(const [h, w, t, s, l] of p.hs){ const q = Math.abs(dh(H, h)) / w; if(q >= 1) continue; const e = (1 - q * q) ** 2 * cw; dH += t * e; kS *= 1 + (s - 1) * e; dL += (l || 0) * e * Math.min(1, C / .12); } H += dH; C *= kS; L += dL; }
    if(p.pull){ const [o, t, k] = p.pull, a = dh(H, o), c = dh(H, t), near = Math.abs(a) < Math.abs(c) ? a : c, edge = Math.min(1, Math.abs(Math.abs(a) - Math.abs(c)) / 60); H -= near * k * edge * cw; C *= 1 - (1 - edge) * k * .55; }
    C *= p.sat === undefined ? 1 : p.sat; if(C > .2) C = .2 + (C - .2) / (1 + (C - .2) * 4); // التشبع العالي يلين بدل ما ينحرق
    A = Math.cos(H * RAD) * C; B = Math.sin(H * RAD) * C;
    const skin = p.keep ? (1 - Math.min(1, Math.abs(dh(H, 55)) / 34)) * ss(.02, .07, C) * p.keep : 0, ws = (1 - ss(.12, .62, L)) * ss(0, .16, L) * (1 - skin), wh = ss(.5, .92, L) * (1 - ss(.97, 1.02, L) * .5), wm = ss(.15, .45, L) * (1 - ss(.6, .9, L)) * (1 - skin);
    if(sh){ A += sh[0] * ws; B += sh[1] * ws; } if(mid){ A += mid[0] * wm; B += mid[1] * wm; } if(hi){ A += hi[0] * wh; B += hi[1] * wh; }
    let o = toRGB(L, A, B), mx = Math.max(...o), mn = Math.min(...o); if((mx > 1 || mn < 0) && L < 1 && L > 0){ let k = 1; for(let i = 0; i < 8 && (mx > 1.002 || mn < -.002); i++){ k *= .88; o = toRGB(L, A * k, B * k); mx = Math.max(...o); mn = Math.min(...o); } }
    o = o.map(v => gam(clamp(v))); return rgb ? o.map((v, i) => rgb[i] ? clamp(rgb[i](v)) : v) : o; }; }

function classic(p){ // الفلاتر الـ13 الأولى بنفس معادلتها القديمة
  const bri = p.bri || 0, w = p.warm || 0, co = p.con || 0, gm = Math.pow(2, -bri * 1.3), con = co < 0 ? 1 + co * .7 : 1 + co * 1.2, f = p.fade || 0, sat = Math.max(0, 1 + (p.sat || 0)), M = [1 + .2 * w, 1 + .03 * w, 1 - .24 * w], Z = [0, 0, 0], sh = p.sh || Z, hi = p.hi || Z;
  return (...c) => { const o = c.map((v, i) => { v = clamp(((Math.pow(v, gm) - .5) * con + .5) * M[i]); v += sh[i] * (1 - v) * (1 - v) + hi[i] * v * v; return clamp(v * (1 - .24 * f) + .12 * f); }), l = .299 * o[0] + .587 * o[1] + .114 * o[2]; return o.map(v => clamp(l + (v - l) * sat)); }; }

const S1 = [[0, 0], [.22, .185], [.5, .51], [.78, .815], [1, 1]], S2 = [[0, 0], [.2, .14], [.45, .45], [.75, .82], [1, 1]], FILM = [[0, .06], [.18, .18], [.5, .52], [.8, .82], [1, .965]], FADE = [[0, .13], [.2, .235], [.5, .52], [.8, .79], [1, .94]];
export const GROUPS = [['all', 'الكل'], ['cin', 'سينما'], ['film', 'أفلام كاميرا'], ['nat', 'بر وطبيعة'], ['nit', 'ليل ونجوم'], ['bw', 'أبيض وأسود'], ['base', 'أساسية']];
// [الاسم، المجموعة، الوصفة]
export const LOOKS = {
  none:['الأصل', '*', null],
  ot:['Orange & Teal', 'cin', {cv:S1, sat:1.04, keep:.75, pull:[58, 212, .5], hs:[[58, 40, -2, 1.16, .012], [142, 48, 22, .55, -.03], [245, 50, -22, 1.05, -.03]], sh:[208, .04], hi:[66, .03], vig:.18}],
  block:['Blockbuster', 'cin', {cv:S2, sat:1.08, keep:.6, pull:[54, 208, .82], hs:[[54, 42, 0, 1.25, .015], [225, 60, 0, 1.15, -.05]], sh:[206, .062], hi:[68, .045], vig:.32}],
  bleach:['Bleach Bypass', 'cin', {cv:[[0, 0], [.18, .1], [.42, .42], [.72, .84], [1, 1]], sat:.42, sh:[235, .012], hi:[95, .008], grain:.16, vig:.22}],
  moody:['Moody', 'cin', {ex:-.28, cv:[[0, .075], [.2, .165], [.5, .455], [.8, .77], [1, .95]], sat:.8, keep:.5, hs:[[140, 60, 18, .42, -.05], [110, 35, -14, .7, -.02], [245, 45, -12, .6, -.04]], sh:[195, .02], hi:[72, .018], vig:.34}],
  emerald:['زمردي', 'cin', {ex:-.1, cv:S1, sat:.74, keep:.45, mg:-.25, hs:[[140, 70, 14, 1.1, -.03], [245, 50, -45, .75, -.02]], sh:[168, .042], mid:[165, .018], hi:[98, .022], vig:.3}],
  pastel:['Pastel', 'cin', {ex:.16, cv:[[0, .15], [.25, .335], [.5, .59], [.8, .85], [1, .975]], sat:.82, hs:[[245, 55, -28, .95, .04], [30, 40, -6, .95, .03], [142, 50, 10, .75, .03]], sh:[340, .016], hi:[85, .02]}],
  thriller:['إثارة باردة', 'cin', {ex:-.18, cv:S2, sat:.58, keep:.3, wb:-.28, sh:[238, .035], mid:[225, .014], hi:[205, .012], vig:.38, grain:.1}],
  portra:['Portra 400', 'film', {ex:.1, cv:FILM, sat:.93, wb:.1, hs:[[55, 40, 4, .96, .014], [142, 50, -10, .72, .01], [245, 50, -14, .78, .02], [25, 24, 8, .9, 0]], sh:[165, .011], hi:[75, .018], grain:.1}],
  gold:['Gold 200', 'film', {ex:.05, cv:FILM, sat:1.1, wb:.3, hs:[[95, 45, -8, 1.18, .01], [142, 45, -16, .85, 0], [245, 50, -18, .82, 0]], sh:[40, .012], hi:[84, .03], grain:.16}],
  ekta:['Ektar 100', 'film', {cv:S1, sat:1.24, hs:[[28, 34, -2, 1.14, 0], [245, 50, -8, 1.14, -.035], [142, 45, 6, 1.02, -.02]], sh:[245, .012], hi:[70, .008]}],
  velvia:['Velvia 50', 'film', {cv:S2, sat:1.34, mg:.12, hs:[[142, 48, -4, 1.18, -.02], [250, 50, 6, 1.16, -.045], [340, 45, 0, 1.12, 0]], sh:[290, .012]}],
  chrome:['Classic Chrome', 'film', {cv:[[0, .03], [.2, .165], [.5, .49], [.8, .83], [1, .975]], sat:.7, hs:[[245, 55, -18, .92, -.05], [28, 36, 4, .85, -.02], [142, 48, -12, .7, -.02]], sh:[215, .013], hi:[88, .008], grain:.08}],
  koda:['Kodachrome', 'film', {cv:S1, sat:1.12, wb:.1, hs:[[28, 34, 2, 1.22, -.02], [90, 34, -6, 1.12, .01], [245, 50, -10, .94, -.06], [142, 46, -8, .74, -.04]], sh:[25, .012], hi:[80, .015], grain:.14, vig:.15}],
  cs800:['CineStill 800T', 'film', {cv:[[0, .035], [.2, .185], [.5, .52], [.8, .84], [1, .99]], sat:1.02, wb:-.42, hs:[[28, 34, 0, 1.2, .015], [60, 34, -6, 1.1, 0]], sh:[215, .034], hi:[50, .022], grain:.26}],
  super8:['Super 8', 'film', {ex:.06, cv:FADE, sat:.86, wb:.36, hs:[[245, 55, -38, .7, 0]], sh:[20, .026], hi:[92, .036], vig:.5, grain:.5}],
  golden:['Golden Hour', 'nat', {ex:.06, cv:[[0, .025], [.2, .19], [.5, .525], [.8, .835], [1, .99]], sat:1.08, wb:.42, hs:[[80, 45, -10, 1.16, .015], [245, 45, -12, .8, 0], [142, 45, -26, .85, 0]], sh:[35, .016], mid:[62, .012], hi:[72, .042], vig:.12}],
  dune:['كثبان', 'nat', {ex:-.04, cv:S1, sat:.84, keep:.2, wb:.2, pull:[62, 225, .35], hs:[[70, 45, -6, 1.12, .01], [245, 50, -18, .6, -.02], [142, 50, -30, .5, 0]], sh:[40, .022], hi:[78, .034], vig:.22}],
  clean:['Travel نظيف', 'nat', {ex:.1, cv:[[0, 0], [.2, .205], [.5, .55], [.8, .86], [1, 1]], sat:1.1, hs:[[245, 50, -14, 1.2, -.03], [142, 45, 4, .9, .01], [58, 36, 0, 1.03, .015]], hi:[220, .004]}],
  forest:['شجر غامق', 'nat', {ex:-.12, cv:S1, sat:.92, hs:[[140, 60, 14, .78, -.075], [108, 34, -10, .95, 0], [245, 50, -10, .65, 0]], sh:[170, .022], hi:[82, .022], vig:.26}],
  autumn:['خريف', 'nat', {cv:S1, sat:1.02, wb:.16, hs:[[135, 62, -62, 1.15, 0], [245, 50, -12, .72, -.02]], sh:[30, .015], hi:[74, .022], vig:.14}],
  blueh:['Blue Hour', 'nit', {ex:-.12, cv:S1, sat:.98, wb:-.42, keep:.55, hs:[[60, 36, 0, 1.28, .02], [250, 50, 4, 1.1, -.02]], sh:[262, .044], mid:[258, .016], hi:[235, .01], vig:.2}],
  milky:['Milky Way', 'nit', {ex:.12, cv:[[0, 0], [.16, .105], [.36, .37], [.65, .74], [1, 1]], sat:1.22, wb:-.14, mg:.22, hs:[[60, 45, -8, 1.2, .01], [320, 60, 0, 1.25, 0], [142, 55, 60, .35, 0]], sh:[268, .024], hi:[230, .008]}],
  neon:['Cyberpunk', 'nit', {cv:S2, sat:1.22, pull:[345, 220, .62], hs:[[345, 60, 0, 1.2, .02], [220, 60, 0, 1.2, 0]], sh:[285, .055], hi:[205, .032], vig:.3}],
  camp:['ضو النار', 'nit', {ex:-.06, cv:S1, sat:1.06, wb:.3, hs:[[50, 46, 2, 1.22, .015], [245, 55, 0, .7, -.04]], sh:[255, .026], hi:[62, .05], vig:.42}],
  cine:['سينمائي', 'base', {con:.16, sat:-.06, sh:[-.07, .01, .07], hi:[.07, .02, -.06], vig:.35}], warm:['دافي', 'base', {warm:.5, sat:.08, bri:.05}], cold:['بارد', 'base', {warm:-.5, con:.06}],
  desert:['صحراوي', 'base', {warm:.35, con:.12, sat:.12, sh:[.05, .01, -.04], hi:[.05, .02, -.05]}], sunset:['غروب', 'base', {warm:.3, sat:.22, sh:[.06, -.03, .06], hi:[.1, .01, -.08]}], night:['ليلي', 'base', {bri:-.28, con:.12, sat:-.12, warm:-.25, sh:[-.05, -.01, .07], vig:.5}],
  vivid:['زاهي', 'base', {sat:.4, con:.14}], soft:['ناعم', 'base', {con:-.16, bri:.12, sat:-.08, fade:.25}], film:['فيلم', 'base', {con:.08, fade:.4, sat:-.1, sh:[0, .03, .02], hi:[.05, .03, -.04], grain:.35}], old:['قديم', 'base', {sat:-.45, warm:.45, fade:.55, vig:.45, grain:.45}], matte:['مطفي', 'base', {fade:.75, con:-.04, sat:-.2}],
  bw:['أبيض وأسود', 'bw', {base:1, sat:-1, con:.08}], noir:['أسود قوي', 'bw', {base:1, sat:-1, con:.42, vig:.5, grain:.3}],
  trix:['Tri-X 400', 'bw', {mono:[.36, .5, .14], cv:[[0, .015], [.2, .145], [.48, .49], [.78, .85], [1, .99]], grain:.42}],
  redf:['سما درامية', 'bw', {mono:[1.02, .16, -.18], cv:[[0, 0], [.22, .15], [.5, .48], [.78, .84], [1, 1]], vig:.2, grain:.14}],
  plat:['Platinum', 'bw', {mono:[.3, .56, .14], cv:[[0, .09], [.22, .25], [.5, .54], [.8, .82], [1, .965]], sh:[60, .014], mid:[68, .012], hi:[85, .012], grain:.1}],
  sepia:['Sepia', 'bw', {mono:[.36, .52, .12], cv:FILM, sh:[48, .035], mid:[60, .045], hi:[78, .035], vig:.3, grain:.2}]};

const N = 33, cache = {};
export const extra = key => { const p = LOOKS[key][2] || {}; return {vig:p.vig || 0, grain:p.grain || 0}; };
export function lut(key){ if(!LOOKS[key][2]) return null; if(cache[key]) return cache[key]; const [, g, p] = LOOKS[key], fn = g === 'base' || p.base ? classic(p) : grade(p), t = new Float32Array(N * N * N * 3); let i = 0;
  for(let b = 0; b < N; b++) for(let gg = 0; gg < N; gg++) for(let r = 0; r < N; r++){ const o = fn(r / 32, gg / 32, b / 32); t[i++] = o[0] * 255; t[i++] = o[1] * 255; t[i++] = o[2] * 255; } return cache[key] = t; }
const ADJ = ['bri', 'con', 'sat', 'warm', 'fade', 'vig', 'grain'];
/* d = بكسلات RGBA. adj تعديلات المستخدم أول، بعدها الستايل بقوة k، بعدها تغميق الأطراف والحبيبات */
export const seed = (key, t) => { if(!cache[key]) cache[key] = t; };
export function prep(key, k, adj, w, h){
  const a = {}; ADJ.forEach(n => a[n] = adj ? adj[n] : 0); const e = extra(key), T = k > .001 ? lut(key) : null, vig = clamp(a.vig + e.vig * k, 0, 1.2), gr = clamp(a.grain + e.grain * k, 0, 1.2) * 46, flat = !['bri', 'con', 'sat', 'warm', 'fade'].some(n => Math.abs(a[n]) > .001); const none = flat && !T && vig < .001 && gr < .05; if(none) return {none};
  const [R, G, B] = [0, 1, 2].map(c => { const t = new Float32Array(256), gm = Math.pow(2, -a.bri * 1.3), m = c === 0 ? 1 + .2 * a.warm : c === 2 ? 1 - .24 * a.warm : 1 + .03 * a.warm, con = a.con < 0 ? 1 + a.con * .7 : 1 + a.con * 1.2, f = clamp(a.fade, 0, 1.4); for(let i = 0; i < 256; i++){ let v = clamp(((Math.pow(i / 255, gm) - .5) * con + .5) * m); v = v * (1 - .24 * f) + .12 * f; t[i] = flat ? i : clamp(v) * 255; } return t; });
  return {R, G, B, T, vig, gr, sat:Math.max(0, 1 + a.sat), gs:1100 / Math.max(w, h)}; }
export function process(d, w, h, key, k, adj){
  const p = prep(key, k, adj, w, h); if(p.none) return false; const {R, G, B, T, vig, gr, sat, gs} = p, q = 32 / 255, hw = w / 2, hh = h / 2, dr = 3, dg = 99, db = 3267;
  for(let y = 0, i = 0; y < h; y++){ const dy = (y - hh) / hh, dy2 = dy * dy, ny = (y * gs) | 0;
    for(let x = 0; x < w; x++, i += 4){ let r = R[d[i]], g = G[d[i + 1]], b = B[d[i + 2]];
      if(sat !== 1){ const l = .299 * r + .587 * g + .114 * b; r = l + (r - l) * sat; g = l + (g - l) * sat; b = l + (b - l) * sat; r = r < 0 ? 0 : r > 255 ? 255 : r; g = g < 0 ? 0 : g > 255 ? 255 : g; b = b < 0 ? 0 : b > 255 ? 255 : b; }
      if(T){ const fr = r * q, fg = g * q, fb = b * q; let ir = fr | 0, ig = fg | 0, ib = fb | 0; if(ir > 31) ir = 31; if(ig > 31) ig = 31; if(ib > 31) ib = 31; const x1 = fr - ir, y1 = fg - ig, z1 = fb - ib, o = ir * dr + ig * dg + ib * db, z = o + dr + dg + db; // رباعي الأوجه
        let p1, p2, w0, w1, w2, w3; if(x1 >= y1){ if(y1 >= z1){ p1 = o + dr; p2 = p1 + dg; w0 = 1 - x1; w1 = x1 - y1; w2 = y1 - z1; w3 = z1; } else if(x1 >= z1){ p1 = o + dr; p2 = p1 + db; w0 = 1 - x1; w1 = x1 - z1; w2 = z1 - y1; w3 = y1; } else { p1 = o + db; p2 = p1 + dr; w0 = 1 - z1; w1 = z1 - x1; w2 = x1 - y1; w3 = y1; } }
        else if(z1 >= y1){ p1 = o + db; p2 = p1 + dg; w0 = 1 - z1; w1 = z1 - y1; w2 = y1 - x1; w3 = x1; } else if(z1 >= x1){ p1 = o + dg; p2 = p1 + db; w0 = 1 - y1; w1 = y1 - z1; w2 = z1 - x1; w3 = x1; } else { p1 = o + dg; p2 = p1 + dr; w0 = 1 - y1; w1 = y1 - x1; w2 = x1 - z1; w3 = z1; }
        r += (T[o] * w0 + T[p1] * w1 + T[p2] * w2 + T[z] * w3 - r) * k; g += (T[o + 1] * w0 + T[p1 + 1] * w1 + T[p2 + 1] * w2 + T[z + 1] * w3 - g) * k; b += (T[o + 2] * w0 + T[p1 + 2] * w1 + T[p2 + 2] * w2 + T[z + 2] * w3 - b) * k; }
      if(vig){ const dx = (x - hw) / hw, v = (dx * dx + dy2) * .5, f = 1 - vig * v * v * .95; r *= f; g *= f; b *= f; }
      if(gr){ let n = Math.imul(((x * gs) | 0) + 1, 374761393) + Math.imul(ny + 1, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); const v = (((n ^ (n >>> 16)) & 255) / 255 - .5) * gr; r += v; g += v; b += v; }
      d[i] = r; d[i + 1] = g; d[i + 2] = b; } }
  return true; }
