// التجريبي: يمسح بس كاشات beta-cache- القديمة، وما يلمس كاش التطبيق الأصلي
const CACHE_NAME = 'beta-cache-428';
// كاشات ثابتة ما تنمسح مع تحديث التطبيق عشان كل شي يشتغل بدون نت:
//  kashkoli-models-v1: إزالة الخلفية ونماذجها ومكتبات CDN · kashkoli-assets-v1: ملفات التطبيق اللي تتحمل مسبقاً
//  kashkoli-live-v1: آخر بيانات طقس وخرائط (تنعرض بدون نت لين يرجع)
const MODELS_CACHE = 'kashkoli-models-v1', LIVE_CACHE = 'kashkoli-live-v1';
// ملفات ثابتة بالإصدار: من الجهاز أول، وأول مرة من النت
const STATIC_HOSTS = ['cdn.jsdelivr.net', 'staticimgly.com', 'cdnjs.cloudflare.com', 'fonts.gstatic.com'];
// تتغير أحياناً: نعرض المحفوظ فوراً ونحدّثه بالخلفية
const SWR_HOSTS = ['fonts.googleapis.com', 'tiles.openfreemap.org', 'server.arcgisonline.com'];
// بيانات حية: من النت أول، ولو ما فيه نت آخر نسخة محفوظة
const LIVE_HOSTS = ['kashkoli-wx.kashkoli-wx.workers.dev', 'api.open-meteo.com', 'air-quality-api.open-meteo.com', 'api.bigdatacloud.net', 'api.rainviewer.com', 'tilecache.rainviewer.com', 'gibs.earthdata.nasa.gov'];
const APP_SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon-32.png', './favicon-16.png', './favicon.ico', './kashta/inl/hero.jpg', './kashta/inl/topbar.jpg', './kashta/inl/casio.jpg', './kashta/inl/moon.png', './lib/leaflet.min.js', './lib/leaflet.min.css', './lib/images/layers.png', './lib/images/layers-2x.png', './lib/images/marker-icon.png', './lib/images/marker-icon-2x.png', './lib/images/marker-shadow.png', './lib/maplibre-gl.js', './lib/maplibre-gl.css', './lib/leaflet-maplibre-gl.js', './lib/mapbox-gl-rtl-text.min.js', './lib/adhan.umd.min.js', './lib/suncalc.js', './lib/tesseract.min.js'];

/* صفحة التطبيق محفوظة بمكان ثاني (IndexedDB) غير الكاش: بالآيفون أول لمسة للكاش تنتظر يقرا كل خرايط TRACK ME المنزّلة
   (20 ألف مربع = 1.3 ثانية على الماك)، فكان التطبيق يطوّل لين يفتح. نقراها من هني أول، وأي خلل نرجع للكاش مثل قبل */
const SHELL_DB = 'kashkoli-shell' + new URL('./', self.location.href).pathname.replace(/\//g, '-');
function shellDb(){ return new Promise(function(ok, no){ const r = indexedDB.open(SHELL_DB, 1); r.onupgradeneeded = function(){ r.result.createObjectStore('f'); }; r.onsuccess = function(){ ok(r.result); }; r.onerror = r.onblocked = function(){ no(r.error); }; }); }
function shellPut(resp){ return resp.arrayBuffer().then(function(b){ if(b.byteLength < 5e5) return; return shellDb().then(function(db){ return new Promise(function(ok){ const t = db.transaction('f', 'readwrite'); t.objectStore('f').put(b, 'index'); t.oncomplete = t.onerror = t.onabort = function(){ db.close(); ok(); }; }); }); }).catch(function(){}); }
function shellGet(){ return Promise.race([shellDb().then(function(db){ return new Promise(function(ok, no){ const q = db.transaction('f').objectStore('f').get('index'); q.onsuccess = function(){ ok(q.result); db.close(); }; q.onerror = function(){ no(q.error); db.close(); }; }); }), new Promise(function(ok){ setTimeout(ok, 700); })])
  .then(function(b){ return b && b.byteLength > 5e5 ? new Response(b, {headers:{'Content-Type':'text/html; charset=utf-8'}}) : null; }).catch(function(){ return null; }); }

self.addEventListener('install', function(event){
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then(function(cache){ return cache.addAll(APP_SHELL.map(function(u){ return new Request(u, {cache:'reload'}); })).then(function(){ return cache.match(new URL('./index.html', self.location.href).href); }).then(function(r){ return r && shellPut(r); }).catch(function(){}); }));
});

self.addEventListener('activate', function(event){
  event.waitUntil(caches.keys().then(function(keys){
    const old = keys.filter(function(k){ return k !== CACHE_NAME && k.indexOf('beta-cache-') === 0; });
    // قبل ما نمسح الكاش القديم: أي ملف ما نزل بالنسخة الجديدة (نت ضعيف) ننقله منه، عشان التطبيق يفتح على طول حتى بعد التحديث
    return caches.open(CACHE_NAME).then(function(neu){
      return Promise.all(old.map(function(k){ return caches.open(k).then(function(c){ return c.keys().then(function(reqs){
        return Promise.all(reqs.map(function(r){ return neu.match(r).then(function(hit){ return hit ? null : c.match(r).then(function(resp){ return resp && neu.put(r, resp); }); }); }));
      }); }); }));
    }).catch(function(){}).then(function(){ return Promise.all(old.map(function(k){ return caches.delete(k); })); })
    .then(function(){ return caches.open(LIVE_CACHE).then(function(c){ return c.keys().then(function(ks){ return Promise.all(ks.filter(function(r){ return PASS.test(r.url); }).map(function(r){ return c.delete(r); })); }); }); }).catch(function(){});
  }));
  self.clients.claim();
});

const okResp = function(r){ return r && (r.status === 200 || r.type === 'opaque'); };
// beta 248: ندوّر بكاشات محددة بس. caches.match بدون تحديد يمر على كل الكاشات، ومنها خرايط TRACK ME (عشرات آلاف الصور)، فكان فتح التطبيق يبطّئ وايد
const ASSETS = 'kashkoli-assets-v1';
const FONTS_CACHE = 'kashkoli-fonts-v1';
const inCaches = function(req, names, opt){ return names.reduce(function(p, n){ return p.then(function(hit){ return hit || caches.open(n).then(function(c){ return c.match(req, opt); }); }); }, Promise.resolve(undefined)); };
// ملفات سيرفر كشكولي الكبيرة (حزم الخرايط، الارتفاعات، صور الغيوم): التطبيق يحفظها بنفسه، فالـSW ما يلمسها (قبل كانت تنحفظ مرتين)
const PASS = /kashkoli-wx\.workers\.dev\/(m|dem|eum)\//;

self.addEventListener('fetch', function(event){
  const req = event.request;
  if(req.method !== 'GET') return;
  let url; try { url = new URL(req.url); } catch(e){ return; }
  const h = url.hostname;
  if(PASS.test(req.url)) return;

  if(STATIC_HOSTS.indexOf(h) !== -1){
    event.respondWith(inCaches(req, [MODELS_CACHE, ASSETS, CACHE_NAME], {ignoreVary:true}).then(function(hit){
      return hit || fetch(req).then(function(resp){ if(okResp(resp)){ const c = resp.clone(); caches.open(MODELS_CACHE).then(function(cache){ cache.put(req, c); }); } return resp; });
    }));
    return;
  }
  if(SWR_HOSTS.indexOf(h) !== -1){
    event.respondWith(inCaches(req, [LIVE_CACHE, ASSETS, MODELS_CACHE], {ignoreVary:true}).then(function(hit){
      const net = fetch(req).then(function(resp){ if(okResp(resp)){ const c = resp.clone(); caches.open(LIVE_CACHE).then(function(cache){ cache.put(req, c); }); } return resp; }).catch(function(){ return hit; });
      return hit || net;
    }));
    return;
  }
  if(LIVE_HOSTS.indexOf(h) !== -1){
    // لو الخدمة رفضت (مثلاً وصلنا الحد اليومي 429) نعرض آخر بيانات محفوظة بدل الخطأ
    event.respondWith(fetch(req).then(function(resp){ if(okResp(resp)){ const c = resp.clone(); caches.open(LIVE_CACHE).then(function(cache){ cache.put(req, c); }); return resp; }
      return inCaches(req, [LIVE_CACHE], {ignoreVary:true}).then(function(hit){ return hit || resp; }); })
      .catch(function(){ return inCaches(req, [LIVE_CACHE], {ignoreVary:true}).then(function(hit){ return hit || Response.error(); }); }));
    return;
  }
  if(url.origin !== self.location.origin) return;
  if(url.pathname.indexOf('/design/stk/') !== -1) return;
  // خطوط قسم تصميم: مخزن ثابت ما ينمسح ولا ينسخ مع التحديثات (الملف ما يتغير، إذا تغيّر الخط نغيّر اسمه)
  if(/\/design\/fonts\/[^/]+\.woff2$/.test(url.pathname)){
    event.respondWith(inCaches(req, [FONTS_CACHE, CACHE_NAME], {ignoreVary:true, ignoreSearch:true}).then(function(hit){
      return hit || fetch(req).then(function(resp){ if(resp && resp.status === 200){ const c = resp.clone(); caches.open(FONTS_CACHE).then(function(cache){ return cache.put(req.url, c); }).catch(function(){}); } return resp; });
    }));
    return;
  }

  // ملفات التطبيق: النسخة المحفوظة بالجهاز على طول، والتحديث ينزل بالخلفية ويطلع بالفتحة الجاية.
  // قبل كنا ننتظر النت (الصفحة 2 ميقا) فكان الفتح يبطئ، وبالبر مع نت ضعيف يعلّق
  const root = new URL('./', self.location.href).pathname, isApp = req.mode === 'navigate' && (url.pathname === root || url.pathname === root + 'index.html');
  const key = isApp ? new URL('./index.html', self.location.href).href : req;
  let putP = Promise.resolve();
  const netP = fetch(new Request(req.url, {cache:'no-cache', credentials:'same-origin'})).then(function(networkResp){
    if(networkResp && networkResp.status === 200){ const clone = networkResp.clone(), sh = isApp ? networkResp.clone() : null; putP = Promise.all([sh && shellPut(sh), caches.open(CACHE_NAME).then(function(cache){ return cache.put(key, clone); })]); }
    return networkResp;
  });
  event.waitUntil(netP.then(function(){ return putP; }).catch(function(){}));
  // ندوّر بكاش التطبيق بس (مو بكل الكاشات، فيها أداة إزالة الخلفية ~120 ميقا): أول ما يصحى التطبيق كان ياخذ وقت هني
  // صفحة التطبيق نفسها بس (الجذر أو index.html). الإطارات مثل homeedit/design.html طلبها «navigate» بعد،
  // ولو رجعنا لها index.html ينفتح التطبيق داخل نفسه بلا نهاية ويعلّق الجوال
  event.respondWith((isApp ? shellGet() : Promise.resolve(null)).then(function(quick){ return quick || caches.open(CACHE_NAME).then(function(c){ return c.match(key, {ignoreSearch: isApp}); })
    .then(function(hit){ return hit || inCaches(req, [ASSETS, MODELS_CACHE], {ignoreVary:true}); }).then(function(cached){
    if(!cached && isApp) return netP.catch(function(){ return Response.error(); });
    // إطار أو صفحة ثانية بدون نت: نفس الملف حتى لو تغيّر رقم الإصدار بالرابط
    if(!cached && req.mode === 'navigate') return netP.catch(function(){ return inCaches(req, [CACHE_NAME, ASSETS], {ignoreSearch:true}).then(function(r){ return r || Response.error(); }); });
    if(!cached) return netP.catch(function(){ return Response.error(); });
    return cached;
  }); }));
});
