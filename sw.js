/* MrElectroAI: التطبيق بيشتغل بلا إنترنت.
   - مع الإنترنت: دايماً بيجيب آخر نسخة من الموقع (وبيحفظها).
   - بلا إنترنت: بيفتح آخر نسخة محفوظة.
   - ما منحفظ ملفات APK ولا فيديوهات ولا طلبات قاعدة البيانات. */
const V = 'mea-offline-v29';
const BASE = '/mrelectroai/';
const PRE = [
  'app/', 'app/path.js', 'app/acc.js', 'app/jsQR.js', 'app/icon-192.png', 'app/apple-touch-icon.png', 'app/manifest.webmanifest', 'app/rules.json',
  'glass.css', 'glass.js', 'gloss.js', 'lang.js', 't.js', 'appgate.js', 'open.html',
  'lab/', 'panel/', 'panel/catalog.js', 'panel/engine.js', 'panel/fix.js', 'panel/parts.js', 'panel/projects.js', 'panel/refs.js', 'panel/guide.js',
  'sim/', 'sim/catalog.js', 'sim/projects.js', 'sim/wire.js',
  'course/', 'course/style.css', 'course/app.js', 'course/questions.js',
  'classic/', 'classic/style.css', 'classic/app.js', 'classic/figs.js', 'classic/questions.js',
  'solar/', 'solar/style.css', 'solar/app.js', 'solar/figs.js', 'solar/questions.js',
  'knx/', 'knx/style.css', 'knx/app.js', 'knx/questions.js', 'knx/lab/',
  'train/gate.js', ...['deye','deye5','deye110','felicity','growatt','growattog','sofar','solis','huawei','sungrow','goodwe','deye16','deye3p','sofarh','voltronic','must','sumry','parallel','battery','agri','dongle'].flatMap(d => ['train/'+d+'/', 'train/'+d+'/icon.webp']), ...['bat','data','flt','gen','grid','led','menu','prj','prot','pump','read','scr','time','wire','work','xfer'].map(i => 'train/img/'+i+'.webp'), 'train/agri/d-ve.webp', 'train/agri/d-vk.webp', 'train/agri/d-us.webp', ...['c-acc','c-add','c-dev','c-flt','c-hero','c-led','c-mail','c-net','d-dl1','d-dl1z','d-fel','d-felz','d-gdw','d-gdwz','d-hua','d-huaz','d-lsw','d-lswz','d-plg','d-plgz','d-shw','d-shwz','d-sfr','d-sfrz','d-sls','d-slsz','d-slx','d-slxz','d-ssk','d-vol','d-volz','d-wns','d-wnsz'].map(i => 'train/dongle/'+i+'.webp'),
  'app/img/sims.webp',
  'offer/', 'offer/sample.html', 'offer/switch.jpg', 'offer/gateway.jpg', 'knx/cover.jpg',
  'app/img/cover-course.webp', 'app/img/lab-panel.webp', 'app/img/lab-solar.webp', 'app/img/lab-knx.webp', 'app/img/lab-parts.webp', 'app/img/tl-jobs-w.webp', 'app/img/cover-classic.webp', 'app/img/cover-solar.webp', 'app/img/cover-knx.webp'
].map(p => BASE + p);
const SKIP = /\.(apk|aab|mp4|webm|zip)(\?|$)/i;
const FONTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c => Promise.all(PRE.map(u =>
    fetch(u, { cache: 'no-store' }).then(r => { if (r.ok) return c.put(u, r); }).catch(() => {})
  ))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('mea-offline-') && k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function fromNet(req, timeoutMs) {
  return new Promise((ok, no) => {
    const t = setTimeout(() => no(new Error('timeout')), timeoutMs);
    fetch(req).then(r => { clearTimeout(t); ok(r); }, err => { clearTimeout(t); no(err); });
  });
}

async function fromCache(req) {
  const c = await caches.open(V);
  return (await c.match(req)) || (await c.match(req, { ignoreSearch: true }));
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // الخطوط: من المحفوظ أول شي
  if (FONTS.test(req.url)) {
    e.respondWith(fromCache(req).then(hit => hit || fetch(req).then(r => {
      const copy = r.clone(); caches.open(V).then(c => c.put(req, copy)); return r;
    })));
    return;
  }

  if (url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
  if (SKIP.test(url.pathname)) return;
  // ملفات بتتغيّر كل شوي (نسخة التطبيق والأخبار): من الشبكة بس، وإذا ما في نت من المحفوظ
  const nav = req.mode === 'navigate';

  e.respondWith((async () => {
    try {
      const r = await fromNet(req, nav ? 6000 : 8000);
      if (r && r.ok && r.type === 'basic') {
        const copy = r.clone();
        caches.open(V).then(c => c.put(req, copy)).catch(() => {});
      }
      return r;
    } catch (err) {
      const hit = await fromCache(req);
      if (hit) return hit;
      if (nav) {
        const app = await fromCache(new Request(BASE + 'app/'));
        if (app) return app;
      }
      return new Response('', { status: 504, statusText: 'offline' });
    }
  })());
});
