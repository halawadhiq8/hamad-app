/* تلوين الصورة على كرت الشاشة (WebGL2). نفس حساب looks.js بالضبط: منحنيات، تشبع، LUT رباعي الأوجه، تغميق الأطراف، حبيبات */
const VS = '#version 300 es\nvoid main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }';
const FS = `#version 300 es
precision highp float; precision highp int; precision highp sampler3D;
uniform sampler2D src, cur; uniform sampler3D T; uniform vec2 sz; uniform float sat, k, vig, gr, gs; uniform bool useT; out vec4 o;
void main(){ int X = int(gl_FragCoord.x), Y = int(sz.y) - 1 - int(gl_FragCoord.y); vec4 s = texelFetch(src, ivec2(X, Y), 0); ivec3 q = ivec3(s.rgb * 255. + .5);
  vec3 c = vec3(texelFetch(cur, ivec2(q.r, 0), 0).r, texelFetch(cur, ivec2(q.g, 0), 0).g, texelFetch(cur, ivec2(q.b, 0), 0).b);
  if(sat != 1.){ float l = dot(c, vec3(.299, .587, .114)); c = clamp(l + (c - l) * sat, 0., 255.); }
  if(useT){ vec3 f = c * (32. / 255.); ivec3 i = min(ivec3(f), ivec3(31)); vec3 d = f - vec3(i); ivec3 a, b; vec4 w;
    if(d.x >= d.y){ if(d.y >= d.z){ a = ivec3(1, 0, 0); b = ivec3(1, 1, 0); w = vec4(1. - d.x, d.x - d.y, d.y - d.z, d.z); } else if(d.x >= d.z){ a = ivec3(1, 0, 0); b = ivec3(1, 0, 1); w = vec4(1. - d.x, d.x - d.z, d.z - d.y, d.y); } else { a = ivec3(0, 0, 1); b = ivec3(1, 0, 1); w = vec4(1. - d.z, d.z - d.x, d.x - d.y, d.y); } }
    else if(d.z >= d.y){ a = ivec3(0, 0, 1); b = ivec3(0, 1, 1); w = vec4(1. - d.z, d.z - d.y, d.y - d.x, d.x); } else if(d.z >= d.x){ a = ivec3(0, 1, 0); b = ivec3(0, 1, 1); w = vec4(1. - d.y, d.y - d.z, d.z - d.x, d.x); } else { a = ivec3(0, 1, 0); b = ivec3(1, 1, 0); w = vec4(1. - d.y, d.y - d.x, d.x - d.z, d.z); }
    c += (texelFetch(T, i, 0).rgb * w.x + texelFetch(T, i + a, 0).rgb * w.y + texelFetch(T, i + b, 0).rgb * w.z + texelFetch(T, i + 1, 0).rgb * w.w - c) * k; }
  if(vig > 0.){ vec2 h = sz * .5, e = (vec2(X, Y) - h) / h; float v = dot(e, e) * .5; c *= 1. - vig * v * v * .95; }
  if(gr > 0.){ int n = (int(float(X) * gs) + 1) * 374761393 + (int(float(Y) * gs) + 1) * 668265263; n = (n ^ int(uint(n) >> 13)) * 1274126177; c += (float((n ^ int(uint(n) >> 16)) & 255) / 255. - .5) * gr; }
  o = vec4(clamp(c / 255., 0., 1.) * s.a, s.a); }`;
export function gpu(prep){
  let cv = null, gl = null, U, tx, bad = 0, MAX = 0, sent = null; const L3 = new Map();
  function boot(){ L3.clear(); sent = null; cv = document.createElement('canvas'); gl = cv.getContext('webgl2', {alpha:true, premultipliedAlpha:true, antialias:false, depth:false, stencil:false, powerPreference:'high-performance'}); if(!gl) throw 0;
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; }); const pr = gl.createProgram(); [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(pr, h); }); gl.linkProgram(pr); if(!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw gl.getProgramInfoLog(pr); gl.useProgram(pr);
    U = Object.fromEntries(['src', 'cur', 'T', 'sz', 'sat', 'k', 'vig', 'gr', 'gs', 'useT'].map(n => [n, gl.getUniformLocation(pr, n)])); gl.uniform1i(U.src, 0); gl.uniform1i(U.cur, 1); gl.uniform1i(U.T, 2); MAX = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
    const mk = (u, t) => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(t, x); near(t); return x; }; tx = [mk(0, gl.TEXTURE_2D), mk(1, gl.TEXTURE_2D)]; one = new Float32Array(1024); l3('', new Float32Array(3), 1); }
  let one; const near = t => { [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(p => gl.texParameteri(t, p, gl.NEAREST)); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(p => gl.texParameteri(t, p, gl.CLAMP_TO_EDGE)); };
  function l3(key, t, n){ gl.activeTexture(gl.TEXTURE2); let x = L3.get(key); if(x){ gl.bindTexture(gl.TEXTURE_3D, x); return; } if(L3.size > 14){ const [a, b] = [...L3][1]; gl.deleteTexture(b); L3.delete(a); } x = gl.createTexture(); L3.set(key, x); gl.bindTexture(gl.TEXTURE_3D, x); near(gl.TEXTURE_3D); const d = new Float32Array(n * n * n * 4); for(let i = 0, j = 0; j < d.length; i += 3, j += 4){ d[j] = t[i]; d[j + 1] = t[i + 1]; d[j + 2] = t[i + 2]; } gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA32F, n, n, n, 0, gl.RGBA, gl.FLOAT, d); }
  /* s = الصورة قبل التلوين، stamp يتغير لما تتغير الصورة، g = وين نرسم. ترجع false إذا ما يقدر */
  return function(s, stamp, g, key, k, adj){ if(bad > 2) return false; const w = s.width, h = s.height; try{ if(!gl || gl.isContextLost()) boot(); if(w > MAX || h > MAX) return false; const p = prep(key, k, adj, w, h);
      if(cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; } if(gl.drawingBufferWidth !== w || gl.drawingBufferHeight !== h) return false; gl.viewport(0, 0, w, h);
      if(sent !== stamp || !stamp){ gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tx[0]); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); sent = stamp; }
      for(let i = 0; i < 256; i++){ one[i * 4] = p.R[i]; one[i * 4 + 1] = p.G[i]; one[i * 4 + 2] = p.B[i]; } gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tx[1]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 256, 1, 0, gl.RGBA, gl.FLOAT, one);
      if(p.T) l3(key, p.T, 33); else l3('', null, 1); gl.uniform1i(U.useT, p.T ? 1 : 0); gl.uniform2f(U.sz, w, h); for(const n of ['sat', 'k', 'vig', 'gr', 'gs']) gl.uniform1f(U[n], n === 'k' ? k : n === 'vig' && p.vig < .001 ? 0 : p[n]);
      gl.drawArrays(gl.TRIANGLES, 0, 3); if(gl.getError() || gl.isContextLost()) throw 'gl'; g.globalCompositeOperation = 'copy'; g.drawImage(cv, 0, 0); g.globalCompositeOperation = 'source-over'; if(w * h > 4e6){ cv.width = cv.height = 1; sent = null; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tx[0]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); } return true;
    }catch(e){ console.warn('dz gpu', e); bad++; gl = null; return false; } }; }
