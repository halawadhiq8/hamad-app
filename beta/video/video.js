/* قسم «فيديو» (التجريبي بس): مونتاج مقاطع + تعديل ألوان + LUTs + ايفكتات + انتقالات، والرسم كله WebGL2 والتصدير من الكانفس نفسه */
export default async function start(host, VER){
  const {LOOKS, GROUPS, lut:lookLut, process:gradePx} = await import('../design/looks.js?v=' + VER);
  const I = {
    play:'<path d="M7 4v16l13 -8z"/>', pause:'<path d="M6 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M14 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/>',
    cut:'<path d="M6 7m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M6 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M8.6 8.6l10.4 10.4"/><path d="M8.6 15.4l10.4 -10.4"/>',
    vol:'<path d="M15 8a5 5 0 0 1 0 8"/><path d="M17.7 5a9 9 0 0 1 0 14"/><path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"/>',
    speed:'<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M13.41 10.59l2.59 -2.59"/><path d="M7 12a5 5 0 0 1 5 -5"/>',
    fx:'<path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z"/>',
    tr:'<path d="M21 17l-18 0"/><path d="M6 10l-3 -3l3 -3"/><path d="M3 7l18 0"/><path d="M18 20l3 -3l-3 -3"/>',
    add:'<path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M8 4l0 16"/><path d="M16 4l0 16"/><path d="M4 8l4 0"/><path d="M4 16l4 0"/><path d="M4 12l16 0"/><path d="M16 8l4 0"/><path d="M16 16l4 0"/>',
    left:'<path d="M15 6l-6 6l6 6"/>', right:'<path d="M9 6l6 6l-6 6"/>', down:'<path d="M6 9l6 6l6 -6"/>',
    copy:'<path d="M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z"/><path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"/>',
    ratio:'<path d="M3 5m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/><path d="M7 12v-3h3"/><path d="M17 12v3h-3"/>',
    up:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 9l5 -5l5 5"/><path d="M12 4l0 12"/>',
    undo:'<path d="M9 14l-4 -4l4 -4"/><path d="M5 10h11a4 4 0 1 1 0 8h-1"/>', dl:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/>',
    trash:'<path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/>',
    lut:'<path d="M12 8m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><path d="M8 11a5 5 0 1 0 3.998 1.997"/><path d="M12.002 19.003a5 5 0 1 0 3.998 -8.003"/>',
    adj:'<path d="M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 6l8 0"/><path d="M16 6l4 0"/><path d="M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 12l2 0"/><path d="M10 12l10 0"/><path d="M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 18l11 0"/><path d="M19 18l1 0"/>',
    check:'<path d="M5 12l5 5l10 -10"/>'};
  const ic = k => '<svg viewBox="0 0 24 24">' + I[k] + '</svg>', $ = s => host.querySelector(s), clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
  const fmt = t => { t = Math.max(0, t); const m = t / 60 | 0, s = t % 60; return String(m).padStart(2, '0') + ':' + (s < 10 ? '0' : '') + s.toFixed(1); };

  // التعديلات (‎-100..100) والايفكتات (0..100)
  const ADJ = [['exp', 'التعريض', -100], ['con', 'التباين', -100], ['hi', 'الإضاءات', -100], ['sh', 'الظلال', -100], ['wh', 'الأبيض', -100], ['bk', 'الأسود', -100], ['sat', 'التشبع', -100], ['vib', 'الحيوية', -100], ['temp', 'الحرارة', -100], ['tint', 'الصبغة', -100], ['fade', 'البهتان', 0], ['sharp', 'الحدة', 0]];
  const FX = [['grain', 'حبيبات فيلم', 40], ['vig', 'تغميق الأطراف', 45], ['glow', 'توهج', 45], ['leak', 'تسريب ضوء', 55], ['bars', 'أشرطة سينما', 100], ['rgb', 'فصل ألوان', 40], ['vhs', 'VHS', 60], ['glitch', 'جلتش', 45], ['shake', 'اهتزاز', 35], ['blur', 'ضبابية', 40]];
  const TRS = [['none', 'بدون'], ['black', 'أسود'], ['white', 'فلاش أبيض'], ['zoom', 'زووم'], ['blur', 'ضبابي']], TRI = {none:0, black:1, white:2, zoom:3, blur:4};
  const RATIOS = [['orig', 'الأصل', 0], ['9:16', '9:16', 9 / 16], ['4:5', '4:5', .8], ['1:1', '1:1', 1], ['16:9', '16:9', 16 / 9]];
  const SPEEDS = [.25, .5, .75, 1, 1.5, 2, 3, 4];
  const zeroG = () => Object.fromEntries(ADJ.map(a => [a[0], 0])), zeroF = () => Object.fromEntries(FX.map(a => [a[0], 0]));

  host.innerHTML = `<div class="vd-empty" id="vdEmpty"><div class="ic">${ic('add')}</div><b>مونتاج الفيديو</b><p>اختار مقطع أو أكثر، وقص ورتب وعدّل الألوان<br>وحط LUTs وايفكتات، وبعدها صدّر الفيديو</p><button class="vd-pick">${ic('add')}اختر فيديو</button></div>
    <div class="vd-ed" hidden>
      <div class="vd-top"><button data-a="exit" aria-label="خروج">${ic('down')}</button><button data-a="undo" aria-label="تراجع" disabled>${ic('undo')}</button><span></span><button data-a="del" class="del" aria-label="مشروع جديد">${ic('trash')}</button><button data-a="save" class="sv" aria-label="تصدير">${ic('dl')}</button></div>
      <div class="vd-stage"><canvas id="vdC"></canvas><span class="vd-hint" hidden></span></div>
      <div class="vd-bar" dir="ltr"><span class="tm">00:00.0</span><button class="pl" aria-label="تشغيل">${ic('play')}</button><span class="du">00:00.0</span></div>
      <div class="vd-tlw"><div class="vd-tl" dir="ltr"><div class="vd-track"></div></div><i class="vd-head"></i></div>
      <div class="vd-panel" hidden></div>
      <div class="vd-tools"></div>
    </div>
    <input type="file" id="vdFile" accept="video/*" multiple hidden><input type="file" id="vdCube" accept=".cube,.CUBE" hidden>`;
  const ed = $('.vd-ed'), cv = $('#vdC'), stage = $('.vd-stage'), tl = $('.vd-tl'), track = $('.vd-track'), panel = $('.vd-panel'), tools = $('.vd-tools'), hint = $('.vd-hint');

  // ---------- WebGL2 ----------
  const gl = cv.getContext('webgl2', {preserveDrawingBuffer:true, premultipliedAlpha:false, antialias:false});
  if(!gl){ host.innerHTML = '<p style="padding:60px 20px;text-align:center;color:var(--muted);line-height:1.9">جهازك ما يدعم محرك الفيديو (WebGL2).<br>حدّث النظام وجرب مرة ثانية.</p>'; return {fit(){}}; }
  const VS = `#version 300 es
in vec2 a; out vec2 uv; void main(){ uv = vec2(a.x * .5 + .5, .5 - a.y * .5); gl_Position = vec4(a, 0., 1.); }`;
  const FS = `#version 300 es
precision highp float; precision highp sampler3D;
in vec2 uv; out vec4 o;
uniform sampler2D V; uniform sampler3D L; uniform float lutK, lutN, T, tr, A; uniform int trT; uniform vec2 sc, px;
uniform float exp_, con, hi, sh, wh, bk, sat, vib, temp, tint, fade, sharp;
uniform float fGrain, fVig, fGlow, fLeak, fBars, fRgb, fVhs, fGlitch, fShake, fBlur;
float h1(float n){ return fract(sin(n) * 43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 tap(vec2 p){ if(p.x < 0. || p.y < 0. || p.x > 1. || p.y > 1.) return vec3(0.); return texture(V, p).rgb; }
void main(){
  vec2 q = uv;
  if(fShake > 0.) q += fShake * .012 * vec2(sin(T * 23.) + .5 * sin(T * 37.), cos(T * 29.) + .5 * sin(T * 41.));
  float z = 1. + fShake * .03 + (trT == 3 ? .4 * tr : 0.);
  vec2 p = (q - .5) / z * sc + .5;
  if(fGlitch > 0.){ float k = floor(T * 12.), s = floor(q.y * 22. + k * 7.); p.x += step(1. - .3 * fGlitch, h1(s + k)) * (h1(s * 3.1) - .5) * .14 * fGlitch; }
  if(fVhs > 0.) p.x += (h2(vec2(floor(q.y * 240.), floor(T * 30.))) - .5) * .004 * fVhs + sin(q.y * 26. + T * 3.) * .0016 * fVhs;
  float bl = fBlur * 5. + (trT == 4 ? tr * 16. : 0.);
  vec3 c;
  if(bl > .01){ c = vec3(0.); float w = 0.; for(int i = -3; i <= 3; i++) for(int j = -3; j <= 3; j++){ vec2 d = vec2(float(i), float(j)); float k = exp(-dot(d, d) / 7.); c += tap(p + d * px * bl / 2.) * k; w += k; } c /= w; }
  else c = tap(p);
  float ca = fRgb * .007 + fGlitch * .004 + fVhs * .002;
  if(ca > 0.){ c.r = mix(c.r, tap(p + vec2(ca, 0.)).r, 1.); c.b = tap(p - vec2(ca, 0.)).b; }
  if(sharp > 0.){ vec3 n = tap(p + vec2(px.x, 0.)) + tap(p - vec2(px.x, 0.)) + tap(p + vec2(0., px.y)) + tap(p - vec2(0., px.y)); c += (c - n * .25) * sharp * 1.6; }
  c = max(c, 0.);
  c *= exp2(exp_ * 1.6);
  c *= vec3(1. + temp * .16 + tint * .05, 1. - tint * .12, 1. - temp * .2 + tint * .05);
  float l = dot(c, vec3(.2126, .7152, .0722));
  c += sh * .32 * (1. - smoothstep(0., .55, l)) * (.25 + l);
  c += hi * .3 * smoothstep(.45, 1., l);
  c = c * (1. + wh * .25 * smoothstep(.6, 1., l));
  c = c + bk * .12 * (1. - smoothstep(0., .3, l));
  c = clamp(c, 0., 2.);
  vec3 s = c * c * (3. - 2. * clamp(c, 0., 1.));
  c = con >= 0. ? mix(c, s, con) : mix(c, vec3(.5) + (c - .5) * .55, -con);
  l = dot(c, vec3(.2126, .7152, .0722));
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
  c = mix(vec3(l), c, 1. + sat + vib * (1. - (mx - mn)) * 1.1);
  c = mix(c, c * .84 + .11, fade);
  c = clamp(c, 0., 1.);
  if(lutK > 0.) c = mix(c, texture(L, c * (lutN - 1.) / lutN + .5 / lutN).rgb, lutK);
  if(fGlow > 0.){ vec3 g = vec3(0.); for(int i = 0; i < 12; i++){ float a = float(i) * .5236; for(int r = 1; r <= 2; r++) g += max(tap(p + vec2(cos(a), sin(a)) * px * float(r) * 9.) - .55, 0.); } c += g / 24. * fGlow * 2.2; }
  if(fLeak > 0.){ vec2 lp = vec2(.08 + .18 * sin(T * .45), .18 + .1 * cos(T * .3)); float d = distance(vec2(q.x, q.y * 1.4), lp); vec3 lk = vec3(1., .42, .12) * smoothstep(.95, 0., d) + vec3(1., .75, .35) * .35 * smoothstep(.5, 0., distance(q, vec2(1.05, .9 + .1 * sin(T * .6)))); c = 1. - (1. - c) * (1. - clamp(lk * fLeak, 0., 1.)); }
  if(fVhs > 0.){ c *= 1. - .1 * fVhs * (.5 + .5 * sin(q.y * 900.)); c = mix(c, vec3(dot(c, vec3(.3, .59, .11))), .18 * fVhs); c += vec3(.03, 0., .05) * fVhs; }
  if(fVig > 0.){ vec2 d = q - .5; d.x *= mix(1., A, .5); c *= 1. - fVig * smoothstep(.25, .85, length(d) * 1.25); }
  if(fGrain > 0.){ float n = h2(q * vec2(997., 571.) + fract(T * 7.31) * 91.) - .5; c += n * .2 * fGrain * (1. - .4 * l); }
  if(trT == 1) c *= 1. - tr; else if(trT == 2) c = mix(c, vec3(1.), tr);
  if(fBars > 0.){ float b = max(0., 1. - A / 2.39) * .5 * fBars; if(A > 2.2) b = .06 * fBars; if(q.y < b || q.y > 1. - b) c = vec3(0.); }
  o = vec4(clamp(c, 0., 1.), 1.);
}`;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if(!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aLoc = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['V', 'L', 'lutK', 'lutN', 'T', 'tr', 'A', 'trT', 'sc', 'px', 'exp_', ...ADJ.map(a => a[0]).filter(k => k !== 'exp'), 'fGrain', 'fVig', 'fGlow', 'fLeak', 'fBars', 'fRgb', 'fVhs', 'fGlitch', 'fShake', 'fBlur'].forEach(k => U[k] = gl.getUniformLocation(prog, k));
  gl.uniform1i(U.V, 0); gl.uniform1i(U.L, 1);
  const vtex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, vtex);
  [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
  const ltex = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_3D, ltex);
  [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_3D, a, b));
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  let lutOn = '', lutSize = 2;
  // LUTs: الستايلات الجاهزة من looks.js + ملفات .cube اللي يرفعها المستخدم
  let CUBES = []; try{ CUBES = JSON.parse(localStorage.getItem('vd_cubes') || '[]'); }catch(e){}
  const cubeData = {}; CUBES.forEach(c => { try{ cubeData[c.id] = {n:c.n, d:Uint8Array.from(atob(c.b), x => x.charCodeAt(0))}; }catch(e){} });
  function lutBytes(key){ if(key.startsWith('cube:')){ const c = cubeData[key.slice(5)]; return c ? [c.n, c.d] : null; }
    if(!LOOKS[key] || !LOOKS[key][2]) return null; const f = lookLut(key), u = new Uint8Array(f.length); for(let i = 0; i < f.length; i++) u[i] = clamp(Math.round(f[i]), 0, 255); return [33, u]; }
  function bindLut(key){ if(key === lutOn) return lutSize > 2; const b = lutBytes(key); gl.activeTexture(gl.TEXTURE1);
    if(b){ gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGB8, b[0], b[0], b[0], 0, gl.RGB, gl.UNSIGNED_BYTE, b[1]); lutSize = b[0]; } else { gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGB8, 2, 2, 2, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(24)); lutSize = 2; }
    lutOn = key; return !!b; }
  function parseCube(txt){ let n = 0; const v = []; for(const line of txt.split(/\r?\n/)){ const s = line.trim(); if(!s || s[0] === '#') continue; const m = s.match(/^LUT_3D_SIZE\s+(\d+)/i); if(m){ n = +m[1]; continue; } if(/^[A-Z_]/i.test(s)) continue; const p = s.split(/\s+/).map(Number); if(p.length >= 3 && p.every(x => !isNaN(x))) v.push(p[0], p[1], p[2]); }
    if(!n || n > 65 || v.length < n * n * n * 3) return null; const u = new Uint8Array(n * n * n * 3); for(let i = 0; i < u.length; i++) u[i] = clamp(Math.round(v[i] * 255), 0, 255); return {n, d:u}; }

  // ---------- المشروع ----------
  const SRC = {}; let sid = 0, cid = 0;
  const P = {clips:[], ratio:'orig', fit:'cover', sel:-1};
  let t = 0, playing = false, ci = 0, actx = null, master = null, dirtyF = true;
  const newClip = (s, a, b) => ({id:++cid, s, in:a, out:b, sp:1, vol:1, g:zeroG(), lut:'none', lk:1, fx:zeroF(), tr:'none'});
  const dur = c => (c.out - c.in) / c.sp, total = () => P.clips.reduce((a, c) => a + dur(c), 0);
  const starts = () => { let a = 0; return P.clips.map(c => { const s = a; a += dur(c); return s; }); };
  function at(time){ const st = starts(); for(let i = 0; i < P.clips.length; i++) if(time < st[i] + dur(P.clips[i]) - 1e-4 || i === P.clips.length - 1) return [i, st[i]]; return [0, 0]; }
  const outRatio = () => { const r = RATIOS.find(x => x[0] === P.ratio)[2]; if(r) return r; const c = P.clips[0], s = c && SRC[c.s]; return s && s.w ? s.w / s.h : 9 / 16; };

  // تراجع
  const hist = []; let last = '';
  const snap = () => JSON.stringify({clips:P.clips, ratio:P.ratio, fit:P.fit});
  function commit(){ const s = snap(); if(s === last) return; if(last) hist.push(last); if(hist.length > 60) hist.shift(); last = s; $('[data-a="undo"]').disabled = !hist.length; }
  function undo(){ if(!hist.length) return; pause(); last = hist.pop(); const o = JSON.parse(last); P.clips = o.clips; P.ratio = o.ratio; P.fit = o.fit; P.sel = -1; $('[data-a="undo"]').disabled = !hist.length; t = Math.min(t, total()); layout(); renderTL(); seek(t); tool(); }

  // ---------- استيراد ----------
  function loadSrc(file){ return new Promise(res => { const id = 's' + (++sid), url = URL.createObjectURL(file), v = document.createElement('video');
    v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.crossOrigin = 'anonymous'; v.src = url; v.className = 'vd-src'; document.body.append(v);
    const done = ok => { if(!ok){ v.remove(); URL.revokeObjectURL(url); return res(null); } SRC[id] = {id, url, v, dur:v.duration, w:v.videoWidth, h:v.videoHeight, th:[], name:file.name}; v.addEventListener('seeked', () => dirtyF = true); res(SRC[id]); };
    v.onloadedmetadata = () => { if(!isFinite(v.duration) || !v.videoWidth) return done(false); done(true); }; v.onerror = () => done(false); setTimeout(() => !SRC[id] && done(false), 20000); }); }
  async function thumbs(s){ const n = clamp(Math.ceil(s.dur / 1.5), 1, 40), v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.src = s.url; v.className = 'vd-src'; document.body.append(v);
    await new Promise(r => { v.onloadeddata = r; v.onerror = r; setTimeout(r, 8000); }); const h = 48, w = Math.round(h * clamp(s.w / s.h, .5, 2));
    for(let i = 0; i < n; i++){ const tt = Math.min(s.dur - .05, (i + .5) * s.dur / n); await new Promise(r => { const f = () => { v.removeEventListener('seeked', f); r(); }; v.addEventListener('seeked', f); v.currentTime = tt; setTimeout(r, 1500); });
      const c = document.createElement('canvas'); c.width = w; c.height = h; try{ c.getContext('2d').drawImage(v, 0, 0, w, h); }catch(e){} s.th.push({t:tt, c}); if(i % 4 === 3) renderTL(); }
    v.remove(); renderTL(); }
  async function addFiles(files){ const list = [...files].filter(f => /^video\//.test(f.type) || /\.(mp4|mov|m4v|webm)$/i.test(f.name)); if(!list.length) return; say('لحظة… أجهز المقاطع'); pause();
    const first = !P.clips.length; let pos = first ? 0 : at(t)[0] + 1;
    for(const f of list){ const s = await loadSrc(f); if(!s){ say('ما قدرت أفتح ' + f.name); continue; } P.clips.splice(pos++, 0, newClip(s.id, 0, s.dur)); thumbs(s); }
    if(!P.clips.length){ say('ما قدرت أفتح الفيديو'); return; }
    if(first) openEd(); commit(); layout(); renderTL(); seek(first ? 0 : t); tool(); say(''); }
  $('#vdFile').onchange = e => { const f = e.target.files; if(f && f.length) addFiles(f); e.target.value = ''; };
  $('.vd-pick').onclick = () => $('#vdFile').click();
  $('#vdCube').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if(!f) return; const c = parseCube(await f.text()); if(!c){ say('ملف LUT مو صالح (لازم .cube ثلاثي الأبعاد)'); return; }
    const id = 'c' + Date.now().toString(36), name = f.name.replace(/\.cube$/i, '').slice(0, 24); cubeData[id] = c; CUBES.push({id, name, n:c.n}); let b = ''; for(let i = 0; i < c.d.length; i += 8192) b += String.fromCharCode.apply(null, c.d.subarray(i, i + 8192));
    try{ const all = CUBES.map(x => ({...x, b:x.id === id ? btoa(b) : JSON.parse(localStorage.getItem('vd_cubes') || '[]').find(y => y.id === x.id)?.b})).filter(x => x.b); localStorage.setItem('vd_cubes', JSON.stringify(all)); }catch(er){ say('انضاف، بس ما انحفظ للمرة الجاية (المساحة)'); }
    setVal(c2 => { c2.lut = 'cube:' + id; c2.lk = 1; }); view('lut'); };

  // ---------- الصوت ----------
  function audio(){ if(actx) return; try{ actx = new (window.AudioContext || window.webkitAudioContext)(); master = actx.createGain(); master.connect(actx.destination);
      Object.values(SRC).forEach(hookAudio); }catch(e){ actx = null; } }
  function hookAudio(s){ if(!actx || s.node) return; try{ s.node = actx.createGain(); actx.createMediaElementSource(s.v).connect(s.node); s.node.connect(master); }catch(e){} }

  // ---------- التشغيل ----------
  function seek(time){ t = clamp(time, 0, Math.max(0, total() - .001)); if(!P.clips.length) return; const [i, st] = at(t), c = P.clips[i], v = SRC[c.s].v; ci = i;
    const lt = c.in + (t - st) * c.sp; if(Math.abs(v.currentTime - lt) > .03) v.currentTime = lt; dirtyF = true; syncUI(); }
  function startClip(i, lt){ const c = P.clips[i], s = SRC[c.s]; ci = i; Object.values(SRC).forEach(o => { if(o !== s && !o.v.paused) o.v.pause(); });
    s.v.playbackRate = c.sp; if(s.node) s.node.gain.value = c.vol; else s.v.volume = Math.min(1, c.vol); if(Math.abs(s.v.currentTime - lt) > .05) s.v.currentTime = lt; const p = s.v.play(); if(p) p.catch(() => {}); }
  function play(){ if(!P.clips.length) return; audio(); Object.values(SRC).forEach(hookAudio); if(actx && actx.state === 'suspended') actx.resume();
    prime(); if(t >= total() - .05) t = 0; playing = true; const [i, st] = at(t), c = P.clips[i]; startClip(i, c.in + (t - st) * c.sp); syncUI(); }
  // الآيفون ما يشغّل فيديو بصوت إلا من ضغطة: أول ضغطة تشغيل نفتح فيها كل المقاطع بصوت مكتوم وبعدين نوقفها
  function prime(){ Object.values(SRC).forEach(s => { if(s.ok) return; s.ok = 1; const g = s.node && s.node.gain.value; if(s.node) s.node.gain.value = 0; else s.v.muted = true;
      const p = s.v.play(), back = () => { if(!(playing && P.clips[ci] && P.clips[ci].s === s.id)) s.v.pause(); if(s.node) s.node.gain.value = g; else s.v.muted = false; }; if(p) p.then(back, back); else back(); }); }
  function pause(){ playing = false; Object.values(SRC).forEach(o => o.v.pause()); syncUI(); }
  let onEnd = null;
  function step(){ if(!playing || !P.clips.length) return; const c = P.clips[ci], v = SRC[c.s].v, st = starts()[ci];
    if(v.currentTime >= c.out - .04 || v.ended){ if(ci + 1 < P.clips.length){ const n = P.clips[ci + 1]; t = st + dur(c); startClip(ci + 1, n.in); }
      else { t = total(); pause(); if(onEnd) onEnd(); return; } }
    else t = st + Math.max(0, v.currentTime - c.in) / c.sp;
    const nx = P.clips[ci + 1]; if(nx && nx.s !== c.s){ const nv = SRC[nx.s].v; if(nv.paused && Math.abs(nv.currentTime - nx.in) > .1 && c.out - v.currentTime < 1.2) nv.currentTime = nx.in; } }

  // ---------- الرسم ----------
  function trAmt(){ const st = starts(), D = .5; let a = 0, ty = 0; const i = ci, c = P.clips[i], s0 = st[i], e0 = s0 + dur(c);
    if(c.tr !== 'none' && i > 0 && t - s0 < D / 2){ a = 1 - (t - s0) / (D / 2); ty = TRI[c.tr]; }
    const n = P.clips[i + 1]; if(n && n.tr !== 'none' && e0 - t < D / 2){ a = 1 - (e0 - t) / (D / 2); ty = TRI[n.tr]; }
    return [clamp(a, 0, 1), ty]; }
  function draw(){ if(!P.clips.length) return; const c = P.clips[ci], s = SRC[c.s], v = s.v; gl.viewport(0, 0, cv.width, cv.height);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, vtex); if(v.readyState >= 2){ try{ gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v); }catch(e){} }
    const R = cv.width / cv.height, va = (v.videoWidth || s.w) / (v.videoHeight || s.h); let sx = 1, sy = 1; const cover = P.fit === 'cover';
    if(va > R){ if(cover) sx = R / va; else sy = va / R; } else { if(cover) sy = va / R; else sx = R / va; }
    gl.uniform2f(U.sc, sx, sy); gl.uniform2f(U.px, 1 / (v.videoWidth || s.w), 1 / (v.videoHeight || s.h)); gl.uniform1f(U.A, R); gl.uniform1f(U.T, performance.now() / 1000);
    const g = c.g; gl.uniform1f(U.exp_, g.exp / 100); ADJ.forEach(([k]) => { if(k !== 'exp') gl.uniform1f(U[k], g[k] / 100); });
    const f = c.fx; gl.uniform1f(U.fGrain, f.grain / 100); gl.uniform1f(U.fVig, f.vig / 100); gl.uniform1f(U.fGlow, f.glow / 100); gl.uniform1f(U.fLeak, f.leak / 100); gl.uniform1f(U.fBars, f.bars / 100);
    gl.uniform1f(U.fRgb, f.rgb / 100); gl.uniform1f(U.fVhs, f.vhs / 100); gl.uniform1f(U.fGlitch, f.glitch / 100); gl.uniform1f(U.fShake, f.shake / 100); gl.uniform1f(U.fBlur, f.blur / 100);
    const on = c.lut !== 'none' && bindLut(c.lut); gl.uniform1f(U.lutK, on ? c.lk : 0); gl.uniform1f(U.lutN, lutSize);
    const [a, ty] = trAmt(); gl.uniform1f(U.tr, a); gl.uniform1i(U.trT, ty); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  const anim = c => c && (c.fx.grain || c.fx.leak || c.fx.vhs || c.fx.glitch || c.fx.shake);
  let raf = 0; function loop(){ raf = requestAnimationFrame(loop); if(!host.offsetParent && !exporting) return; step(); const c = P.clips[ci];
    if(playing || dirtyF || anim(c)){ dirtyF = false; draw(); } if(playing) syncUI(); }
  loop();

  // ---------- الشكل ----------
  let pps = 46; // بكسل لكل ثانية بالتايملاين
  function layout(){ if(!P.clips.length) return; const r = outRatio(), w = Math.min(stage.clientWidth - 16, (stage.clientHeight - 8) * r), h = w / r; if(w < 10) return;
    cv.style.width = w + 'px'; cv.style.height = h + 'px'; if(!exporting){ const k = Math.min(devicePixelRatio || 1, 2), pw = Math.round(w * k), ph = Math.round(h * k); if(cv.width !== pw || cv.height !== ph){ cv.width = pw; cv.height = ph; } } dirtyF = true; }
  function fit(){ const full = !!P.clips.length && !!host.offsetParent; document.body.classList.toggle('vd-full', full); if(!host.offsetParent){ pause(); return; }
    if(full) scrollTo(0, 0); const top = host.getBoundingClientRect().top + scrollY, tb = document.querySelector('.tabbar'), bot = tb && tb.offsetHeight < innerHeight / 2 ? tb.getBoundingClientRect().height : 0;
    host.style.height = (full ? innerHeight - top : Math.max(470, innerHeight - top - bot - 12)) + 'px'; layout(); syncUI(); }
  addEventListener('resize', fit); new ResizeObserver(layout).observe(stage);
  const tab = host.closest('.tab'); if(tab) new MutationObserver(fit).observe(tab, {attributes:true, attributeFilter:['class']});
  function openEd(){ $('#vdEmpty').hidden = true; ed.hidden = false; fit(); }
  function wipe(){ pause(); Object.values(SRC).forEach(s => { s.v.removeAttribute('src'); s.v.load(); s.v.remove(); URL.revokeObjectURL(s.url); delete SRC[s.id]; });
    P.clips = []; P.sel = -1; P.ratio = 'orig'; P.fit = 'cover'; t = 0; hist.length = 0; last = ''; $('[data-a="undo"]').disabled = true; ed.hidden = true; $('#vdEmpty').hidden = false; panel.hidden = true; cur = ''; fit(); }

  // ---------- التايملاين ----------
  let tlSet = -1, tlUser = false, tlUT = 0;
  function renderTL(){ const st = starts(), half = tl.clientWidth / 2; track.style.padding = `0 ${half}px`;
    track.innerHTML = P.clips.map((c, i) => `<div class="vd-clip${i === P.sel ? ' on' : ''}" data-i="${i}" style="width:${Math.max(8, dur(c) * pps)}px">${c.tr !== 'none' && i ? `<em class="trm">${ic('tr')}</em>` : ''}<canvas></canvas><span>${c.sp !== 1 ? c.sp + 'x · ' : ''}${fmt(dur(c)).replace(/^00:/, '')}${c.vol === 0 ? ' · 🔇' : ''}</span>${i === P.sel ? '<b class="hl"></b><b class="hr"></b>' : ''}</div>`).join('');
    track.querySelectorAll('.vd-clip').forEach(el => { const c = P.clips[+el.dataset.i], s = SRC[c.s], cvs = el.querySelector('canvas'), W = Math.max(8, Math.round(dur(c) * pps)), H = 48; cvs.width = W; cvs.height = H;
      const g = cvs.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, W, H); if(!s.th.length) return; const tw = s.th[0].c.width;
      for(let x = 0; x < W; x += tw){ const tt = c.in + (x + tw / 2) / pps * c.sp; let best = s.th[0]; for(const th of s.th) if(Math.abs(th.t - tt) < Math.abs(best.t - tt)) best = th; g.drawImage(best.c, x, 0); } });
    $('.du').textContent = fmt(total()); syncUI(); }
  function syncUI(){ $('.tm').textContent = fmt(t); $('.pl').innerHTML = ic(playing ? 'pause' : 'play'); if(!tlUser){ tl.scrollLeft = t * pps; tlSet = tl.scrollLeft; } }
  tl.addEventListener('scroll', () => { if(Math.abs(tl.scrollLeft - tlSet) < 1) return; tlUser = true; clearTimeout(tlUT); tlUT = setTimeout(() => tlUser = false, 200); if(playing) pause(); seek(tl.scrollLeft / pps); }, {passive:true});
  $('.pl').onclick = () => playing ? pause() : play();
  // اختيار مقطع + سحب أطرافه للقص
  let drag = null;
  track.addEventListener('pointerdown', e => { const h = e.target.closest('.hl,.hr'); if(!h) return; e.preventDefault(); e.stopPropagation(); pause(); const c = P.clips[P.sel];
    drag = {side:h.classList.contains('hl') ? 'l' : 'r', x:e.clientX, a:c.in, b:c.out, id:e.pointerId}; try{ h.setPointerCapture(e.pointerId); }catch(_){} tl.style.overflowX = 'hidden'; });
  track.addEventListener('pointermove', e => { if(!drag || e.pointerId !== drag.id) return; const c = P.clips[P.sel], s = SRC[c.s], d = (e.clientX - drag.x) / pps * c.sp;
    if(drag.side === 'l') c.in = clamp(drag.a + d, 0, c.out - .2); else c.out = clamp(drag.b + d, c.in + .2, s.dur);
    const el = track.querySelector('.vd-clip.on'); if(el){ el.style.width = Math.max(8, dur(c) * pps) + 'px'; el.querySelector('span').textContent = fmt(dur(c)).replace(/^00:/, ''); }
    const v = s.v; v.currentTime = drag.side === 'l' ? c.in : c.out - .05; ci = P.sel; dirtyF = true; });
  const dEnd = e => { if(!drag) return; drag = null; tl.style.overflowX = ''; commit(); renderTL(); seek(starts()[P.sel] + (P.clips[P.sel] ? 0 : 0)); };
  track.addEventListener('pointerup', dEnd); track.addEventListener('pointercancel', dEnd);
  track.addEventListener('click', e => { if(e.target.closest('.hl,.hr')) return; const el = e.target.closest('.vd-clip'); if(!el) return; const i = +el.dataset.i; P.sel = P.sel === i ? -1 : i; if(P.sel >= 0){ const st = starts()[i]; if(t < st || t >= st + dur(P.clips[i])){ pause(); seek(st + .01); } } renderTL(); tool(); });
  stage.addEventListener('click', () => { if(P.sel >= 0){ P.sel = -1; renderTL(); tool(); } });
  // ضغط مطوّل على الفيديو: يبيّن الأصل بدون ألوان وايفكتات
  let pk = 0, saved = null; cv.addEventListener('pointerdown', () => { clearTimeout(pk); pk = setTimeout(() => { const c = P.clips[ci]; if(!c) return; saved = {g:c.g, fx:c.fx, lut:c.lut}; c.g = zeroG(); c.fx = zeroF(); c.lut = 'none'; dirtyF = true; say('الأصل'); }, 380); });
  const pkEnd = () => { clearTimeout(pk); if(saved){ const c = P.clips[ci]; if(c) Object.assign(c, saved); saved = null; dirtyF = true; say(''); } };
  cv.addEventListener('pointerup', pkEnd); cv.addEventListener('pointercancel', pkEnd); cv.addEventListener('pointerleave', pkEnd);

  // ---------- الأدوات ----------
  const MAIN = [['add', 'add', 'إضافة'], ['ratio', 'ratio', 'المقاس'], ['adj', 'adj', 'الألوان'], ['lut', 'lut', 'LUTs'], ['fx', 'fx', 'ايفكتات'], ['tr', 'tr', 'انتقال']];
  const CLIP = [['done', 'check', 'تم'], ['split', 'cut', 'قص'], ['speed', 'speed', 'السرعة'], ['vol', 'vol', 'الصوت'], ['adj', 'adj', 'الألوان'], ['lut', 'lut', 'LUTs'], ['fx', 'fx', 'ايفكتات'], ['tr', 'tr', 'انتقال'], ['ml', 'left', 'قدّام'], ['mr', 'right', 'ورا'], ['dup', 'copy', 'تكرار'], ['rm', 'trash', 'حذف']];
  let cur = '';
  function tool(){ const L = P.sel >= 0 ? CLIP : MAIN; tools.innerHTML = L.map(([k, i, n]) => `<button data-t="${k}" class="${k === cur ? 'on' : ''}">${ic(i)}<span>${n}</span></button>`).join('');
    if(cur && !L.some(x => x[0] === cur)) view(''); else if(cur) view(cur); }
  tools.onclick = e => { const b = e.target.closest('[data-t]'); if(!b) return; const k = b.dataset.t, c = P.clips[P.sel];
    if(k === 'add') return $('#vdFile').click();
    if(k === 'done'){ P.sel = -1; view(''); renderTL(); return tool(); }
    if(k === 'split'){ const st = starts()[P.sel], lt = c.in + (t - st) * c.sp; if(lt - c.in < .15 || c.out - lt < .15){ say('حرّك الخط الأبيض لمكان القص داخل المقطع'); return; }
      pause(); const n = {...JSON.parse(JSON.stringify(c)), id:++cid, in:lt, tr:'none'}; c.out = lt; P.clips.splice(P.sel + 1, 0, n); P.sel++; commit(); renderTL(); seek(t); return say('انقص'); }
    if(k === 'ml' || k === 'mr'){ const j = P.sel + (k === 'ml' ? -1 : 1); if(j < 0 || j >= P.clips.length) return; pause(); [P.clips[P.sel], P.clips[j]] = [P.clips[j], P.clips[P.sel]]; P.sel = j; commit(); renderTL(); return seek(starts()[j]); }
    if(k === 'dup'){ const n = {...JSON.parse(JSON.stringify(c)), id:++cid}; P.clips.splice(P.sel + 1, 0, n); commit(); return renderTL(); }
    if(k === 'rm'){ if(P.clips.length === 1){ say('هذا آخر مقطع. للمشروع الجديد استخدم زر الحذف فوق'); return; } pause(); P.clips.splice(P.sel, 1); P.sel = -1; commit(); renderTL(); seek(Math.min(t, total())); view(''); return tool(); }
    view(cur === k ? '' : k); };
  // اللوحات: التعديل يروح للمقطع المختار، أو لكل المقاطع إذا ما فيه اختيار
  const target = () => P.sel >= 0 ? P.clips[P.sel] : P.clips[ci];
  function setVal(fn){ const L = P.sel >= 0 ? [P.clips[P.sel]] : P.clips; L.forEach(fn); dirtyF = true; cTm(); }
  let cT = 0; const cTm = () => { clearTimeout(cT); cT = setTimeout(commit, 400); };
  let adjK = 'exp', fxK = 'grain', lutG = 'all';
  const scope = () => `<div class="vd-scope">${P.sel >= 0 ? 'على هالمقطع بس' : P.clips.length > 1 ? 'على كل المقاطع · اختار مقطع من تحت عشان تعدله بروحه' : ''}</div>`;
  const slider = (v, a, b, lab) => `<div class="vd-sl"><input type="range" min="${a}" max="${b}" value="${v}"><output>${lab}</output></div>`;
  function view(k){ cur = k; tools.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === k)); if(!k){ panel.hidden = true; layout(); return; }
    const c = target(); if(!c) return; let h = '';
    if(k === 'adj') h = scope() + `<div class="vd-chips">${ADJ.map(([n, l]) => `<button data-adj="${n}" class="${n === adjK ? 'on' : ''}${c.g[n] ? ' set' : ''}">${l}</button>`).join('')}<button data-rst="g" class="rst">تصفير</button></div>` + slider(c.g[adjK], ADJ.find(a => a[0] === adjK)[2], 100, c.g[adjK]);
    else if(k === 'fx') h = scope() + `<div class="vd-chips">${FX.map(([n, l]) => `<button data-fx="${n}" class="${n === fxK ? 'on' : ''}${c.fx[n] ? ' set' : ''}">${l}</button>`).join('')}<button data-rst="fx" class="rst">بدون</button></div>` + slider(c.fx[fxK], 0, 100, c.fx[fxK]);
    else if(k === 'lut'){ const ks = Object.keys(LOOKS).filter(x => lutG === 'all' || LOOKS[x][1] === lutG || x === 'none');
      h = scope() + `<div class="vd-chips sm">${[['mine', 'ملفاتي'], ...GROUPS].map(([g, n]) => `<button data-lg="${g}" class="${g === lutG ? 'on' : ''}">${n}</button>`).join('')}</div>
        <div class="vd-luts">${lutG === 'mine' ? `<button class="vd-lt imp" data-imp>${ic('up')}<span>رفع .cube</span></button>` + CUBES.map(x => `<button class="vd-lt${c.lut === 'cube:' + x.id ? ' on' : ''}" data-lut="cube:${x.id}"><i class="cb">${x.n}³</i><span>${esc(x.name)}</span></button>`).join('')
          : ks.map(x => `<button class="vd-lt${c.lut === x ? ' on' : ''}" data-lut="${x}"><canvas data-th="${x}" width="64" height="80"></canvas><span>${esc(LOOKS[x][0])}</span></button>`).join('')}</div>` + (c.lut !== 'none' ? slider(Math.round(c.lk * 100), 0, 100, Math.round(c.lk * 100) + '%') : ''); }
    else if(k === 'tr') h = `<div class="vd-scope">${P.sel > 0 ? 'الانتقال قبل هالمقطع' : P.sel === 0 ? 'أول مقطع ما قبله انتقال. اختار مقطع ثاني' : 'على كل القصات بين المقاطع'}</div><div class="vd-chips">${TRS.map(([n, l]) => `<button data-tr="${n}" class="${(P.sel >= 0 ? c.tr : (P.clips[1] || c).tr) === n ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    else if(k === 'speed') h = `<div class="vd-chips">${SPEEDS.map(s => `<button data-sp="${s}" class="${c.sp === s ? 'on' : ''}">${s}x</button>`).join('')}</div>`;
    else if(k === 'vol') h = `<div class="vd-chips"><button data-mute class="${c.vol === 0 ? 'on' : ''}">كتم الصوت</button></div>` + slider(Math.round(c.vol * 100), 0, 200, Math.round(c.vol * 100) + '%');
    else if(k === 'ratio') h = `<div class="vd-chips">${RATIOS.map(([n, l]) => `<button data-rt="${n}" class="${P.ratio === n ? 'on' : ''}">${l}</button>`).join('')}</div><div class="vd-chips"><button data-fit="cover" class="${P.fit === 'cover' ? 'on' : ''}">ملء الإطار</button><button data-fit="contain" class="${P.fit === 'contain' ? 'on' : ''}">الفيديو كامل</button></div>`;
    panel.innerHTML = h; panel.dataset.v = k; panel.hidden = false; layout(); if(k === 'lut') lutThumbs(); }
  let thJob = 0; async function lutThumbs(){ const job = ++thJob, c = P.clips[ci], v = c && SRC[c.s].v; if(!v || v.readyState < 2) return; const W = 64, H = 80, b = document.createElement('canvas'); b.width = W; b.height = H; const g = b.getContext('2d', {willReadFrequently:true});
    const va = v.videoWidth / v.videoHeight, r = W / H; let sw = v.videoWidth, sh2 = v.videoHeight; if(va > r) sw = sh2 * r; else sh2 = sw / r; g.drawImage(v, (v.videoWidth - sw) / 2, (v.videoHeight - sh2) / 2, sw, sh2, 0, 0, W, H); const src = g.getImageData(0, 0, W, H);
    for(const el of panel.querySelectorAll('canvas[data-th]')){ if(job !== thJob) return; const k = el.dataset.th, d = new ImageData(new Uint8ClampedArray(src.data), W, H); if(k !== 'none') gradePx(d.data, W, H, k, 1, null); el.getContext('2d').putImageData(d, 0, 0); await new Promise(r2 => setTimeout(r2, 0)); } }
  panel.addEventListener('input', e => { if(e.target.type !== 'range') return; const v = +e.target.value, o = e.target.nextElementSibling;
    if(cur === 'adj'){ setVal(c => c.g[adjK] = v); o.textContent = v; panel.querySelector(`[data-adj="${adjK}"]`).classList.toggle('set', !!v); }
    else if(cur === 'fx'){ setVal(c => c.fx[fxK] = v); o.textContent = v; panel.querySelector(`[data-fx="${fxK}"]`).classList.toggle('set', !!v); }
    else if(cur === 'lut'){ setVal(c => c.lk = v / 100); o.textContent = v + '%'; }
    else if(cur === 'vol'){ setVal(c => c.vol = v / 100); o.textContent = v + '%'; const c = P.clips[ci], s = SRC[c.s]; if(s.node) s.node.gain.value = c.vol; renderTL(); } });
  panel.addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; const d = b.dataset, c = target();
    if(d.adj){ adjK = d.adj; return view('adj'); } if(d.fx){ fxK = d.fx; if(!c.fx[fxK]) setVal(x => x.fx[fxK] = FX.find(f => f[0] === fxK)[2]); return view('fx'); }
    if(d.rst){ setVal(x => { if(d.rst === 'g') x.g = zeroG(); else x.fx = zeroF(); }); return view(cur); }
    if(d.lg){ lutG = d.lg; return view('lut'); } if('imp' in d) return $('#vdCube').click();
    if(d.lut){ setVal(x => { x.lut = d.lut; x.lk = 1; }); return view('lut'); }
    if(d.tr){ if(P.sel >= 0) setVal(x => x.tr = d.tr); else P.clips.forEach((x, i) => { if(i) x.tr = d.tr; }); cTm(); renderTL(); seek(t); return view('tr'); }
    if(d.sp){ pause(); const st = starts()[P.sel]; const lt = c.in + (t - st) * c.sp; c.sp = +d.sp; commit(); renderTL(); seek(starts()[P.sel] + (lt - c.in) / c.sp); return view('speed'); }
    if('mute' in d){ c.vol = c.vol === 0 ? 1 : 0; commit(); renderTL(); return view('vol'); }
    if(d.rt){ P.ratio = d.rt; commit(); layout(); return view('ratio'); } if(d.fit){ P.fit = d.fit; commit(); dirtyF = true; return view('ratio'); } });

  // ---------- الشريط اللي فوق ----------
  let delArm = 0;
  $('.vd-top').onclick = e => { const b = e.target.closest('[data-a]'); if(!b) return; const a = b.dataset.a;
    if(a === 'undo') undo();
    else if(a === 'exit'){ pause(); document.body.classList.remove('vd-full'); if(window.goToTab) goToTab('tab-home'); }
    else if(a === 'del'){ if(Date.now() - delArm < 2500){ delArm = 0; b.classList.remove('warn'); wipe(); } else { delArm = Date.now(); b.classList.add('warn'); say('اضغط مرة ثانية عشان تمسح المشروع وتبدأ جديد'); setTimeout(() => b.classList.remove('warn'), 2500); } }
    else if(a === 'save') exportVid(); };
  let sT = 0; function say(m){ clearTimeout(sT); hint.textContent = m; hint.hidden = !m; if(m && m !== 'الأصل') sT = setTimeout(() => hint.hidden = true, 2600); }

  // ---------- التصدير ----------
  let exporting = false;
  function pickMime(){ const L = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'];
    return window.MediaRecorder ? L.find(m => MediaRecorder.isTypeSupported(m)) || '' : null; }
  async function exportVid(){ if(exporting || !P.clips.length) return; const mime = pickMime(); if(mime === null || !cv.captureStream){ say('جهازك ما يدعم تصدير الفيديو من المتصفح'); return; }
    pause(); P.sel = -1; view(''); tool(); renderTL(); audio(); Object.values(SRC).forEach(hookAudio); if(actx && actx.state === 'suspended') await actx.resume();
    const r = outRatio(), L = 1920, W = r >= 1 ? L : Math.round(L * r / 2) * 2, H = r >= 1 ? Math.round(L / r / 2) * 2 : L, T0 = total();
    const o = document.createElement('div'); o.className = 'vd-out'; o.innerHTML = `<b>جاري التصدير…</b><p>${W}×${H} · ${fmt(T0)}<br>خل الشاشة مفتوحة لين يخلص</p><i><s></s></i><div><button class="no">إلغاء</button></div>`; document.body.append(o);
    exporting = true; cv.width = W; cv.height = H; dirtyF = true;
    const vs = cv.captureStream(30), dest = actx ? actx.createMediaStreamDestination() : null; if(dest) master.connect(dest);
    const ms = new MediaStream([...vs.getVideoTracks(), ...(dest ? dest.stream.getAudioTracks() : [])]), chunks = [];
    let rec; try{ rec = new MediaRecorder(ms, mime ? {mimeType:mime, videoBitsPerSecond:16e6, audioBitsPerSecond:192e3} : {videoBitsPerSecond:16e6}); }catch(e){ rec = new MediaRecorder(ms); }
    let cancel = false; const fin = () => { exporting = false; onEnd = null; clearInterval(pi); if(dest) try{ master.disconnect(dest); }catch(e){} vs.getTracks().forEach(x => x.stop()); layout(); };
    rec.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
    rec.onstop = () => { fin(); if(cancel){ o.remove(); return; } const type = (rec.mimeType || mime || 'video/mp4').split(';')[0], ext = /mp4/.test(type) ? 'mp4' : 'webm', blob = new Blob(chunks, {type}), url = URL.createObjectURL(blob), file = new File([blob], 'kashkoli-video.' + ext, {type});
      const can = navigator.canShare && navigator.canShare({files:[file]}); o.innerHTML = `<video src="${url}" controls playsinline></video><p>${W}×${H} · ${(blob.size / 1048576).toFixed(1)} ميقا${can ? '<br>اضغط حفظ، وبعدها اختار «حفظ الفيديو»' : ''}</p><div><button class="no">رجوع</button><button class="ok">${can ? 'حفظ أو مشاركة' : 'تنزيل'}</button></div>`;
      o.querySelector('.no').onclick = () => { o.remove(); URL.revokeObjectURL(url); };
      o.querySelector('.ok').onclick = () => { if(can) navigator.share({files:[file]}).catch(() => {}); else { const a = document.createElement('a'); a.href = url; a.download = file.name; a.click(); } }; };
    o.querySelector('.no').onclick = () => { cancel = true; pause(); try{ rec.stop(); }catch(e){ fin(); o.remove(); } };
    const pi = setInterval(() => { const s = o.querySelector('s'); if(s) s.style.width = (t / T0 * 100).toFixed(1) + '%'; }, 200);
    seek(0); await new Promise(r2 => setTimeout(r2, 350)); draw(); rec.start(500); onEnd = () => setTimeout(() => { try{ rec.stop(); }catch(e){} }, 150); play(); }

  // ---------- يوم ينفتح القسم ----------
  tool();
  return {fit, pause};
}
