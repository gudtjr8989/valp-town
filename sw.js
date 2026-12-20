// VALP Town service worker (makes the site installable and revisits faster).
//
// ===== KILL SWITCH =====
// If this file ever breaks the site: change KILL to true and deploy. On every phone's next visit the
// browser fetches this file again (it is never cached, see js/pwa.js updateViaCache 'none'), the new
// copy deletes all VALP caches and unregisters itself. The site then works exactly as before the app
// feature existed. Best: also set OFF = true in js/pwa.js so pages stop registering it again.
// One person only: open reset.html, or add ?nosw=1 to any page address.
const KILL = false;
//
// What is cached, and how:
//  - pages (.html, navigations): NETWORK FIRST, always asking the server for a fresh copy.
//    The saved copy is used only when there is no internet. So an old page version can never stick.
//  - .js/.css whose address carries an automatic fingerprint ?v=3f9a1c07 (tools/stamp_versions.mjs):
//    CACHE FIRST. A changed file gets a new fingerprint = a new address, so this is always safe.
//  - other .js/.css/.json (no fingerprint, e.g. hand-written ?v=20261220a): network first.
//  - images: shown from the cache at once, refreshed in the background (at most every 10 minutes).
//  - audio, video, partial (Range) requests, other websites (Supabase, CDN): not touched at all.

const CACHES = { page: 'valp-page-v1', asset: 'valp-asset-v1', fresh: 'valp-fresh-v1', img: 'valp-img-v1' };
const KEEP = Object.values(CACHES);
const IMG_MAX = 500;            // images kept (oldest dropped first)
const IMG_RECHECK_MS = 10 * 60 * 1000;
const SCOPE = new URL(self.registration.scope).pathname;   // e.g. /valp-town/

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    if (KILL) {
      await Promise.all(keys.filter(k => k.startsWith('valp-')).map(k => caches.delete(k)));
      await self.registration.unregister();   // open tabs keep working; next load goes straight to the network
      return;
    }
    await Promise.all(keys.filter(k => k.startsWith('valp-') && !KEEP.includes(k)).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

const FINGERPRINT = /^[0-9a-f]{8}$/;
function kindOf(req, url) {
  const p = url.pathname.toLowerCase();
  if (req.mode === 'navigate' || req.destination === 'document' || p.endsWith('.html') || p.endsWith('/')) return 'page';
  if (/\.(js|css)$/.test(p)) {
    const v = url.searchParams.get('v') || '';
    return FINGERPRINT.test(v) && /[a-f]/.test(v) ? 'asset' : 'fresh';   // all-digit = hand-written date, not a fingerprint
  }
  if (/\.(png|jpe?g|webp|gif|svg|ico)$/.test(p)) return 'img';
  if (p.endsWith('.json')) return 'fresh';
  return null;
}

if (!KILL) self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE)) return;
  const rest = url.pathname.slice(SCOPE.length);
  if (rest === 'sw.js' || rest === 'reset.html' || url.searchParams.has('nosw')) return;
  const kind = kindOf(req, url);
  if (!kind) return;
  const work = kind === 'asset' ? cacheFirst(req, url)
    : kind === 'img' ? staleWhileRevalidate(req, e)
    : networkFirst(req, kind === 'page' ? CACHES.page : CACHES.fresh);
  // Any mistake inside this worker falls back to a plain network request.
  e.respondWith(work.catch(() => fetch(req)));
});

const okToStore = res => res && res.ok && res.type === 'basic' && res.status === 200;
async function put(name, req, res) {
  try { const c = await caches.open(name); await c.put(req, res); } catch (err) { /* storage full: ignore */ }
}

async function networkFirst(req, name) {
  try {
    // cache: 'no-cache' = ask the server every time (304 if unchanged), never the 10-minute HTTP cache.
    const res = await fetch(new Request(req, { cache: 'no-cache' }));
    if (okToStore(res)) put(name, req, res.clone());
    return res;
  } catch (err) {
    const hit = await caches.match(req, { cacheName: name, ignoreSearch: name === CACHES.page })
      || await caches.match(req, { cacheName: name });
    if (hit) return hit;
    if (name === CACHES.page) return offlinePage();
    throw err;
  }
}

async function cacheFirst(req, url) {
  const cache = await caches.open(CACHES.asset);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (okToStore(res)) {
    await put(CACHES.asset, req, res.clone());
    // drop older fingerprints of the same file
    try {
      for (const k of await cache.keys()) {
        const ku = new URL(k.url);
        if (ku.pathname === url.pathname && ku.search !== url.search) await cache.delete(k);
      }
    } catch (err) {}
  }
  return res;
}

async function staleWhileRevalidate(req, e) {
  const cache = await caches.open(CACHES.img);
  const hit = await cache.match(req);
  const refresh = async () => {
    const res = await fetch(new Request(req, { cache: 'no-cache' }));
    if (okToStore(res)) { await put(CACHES.img, req, res.clone()); trimImages(); }
    return res;
  };
  if (hit) {
    const age = Date.now() - (Date.parse(hit.headers.get('date') || '') || 0);
    if (age > IMG_RECHECK_MS) e.waitUntil(refresh().catch(() => {}));
    return hit;
  }
  return refresh();
}

let trimming = false;
async function trimImages() {
  if (trimming) return; trimming = true;
  try {
    const cache = await caches.open(CACHES.img);
    const keys = await cache.keys();
    for (let i = 0; i < keys.length - IMG_MAX; i++) await cache.delete(keys[i]);
  } catch (err) {} finally { trimming = false; }
}

function offlinePage() {
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>VALP Town</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#1b1f2a;color:#f3f1ea;font:18px/1.5 system-ui,sans-serif;text-align:center}
button{font:inherit;padding:10px 22px;border:0;border-radius:10px;background:#f6c445;color:#1d2340;cursor:pointer}</style></head>
<body><div><div style="font-size:56px">📡</div><p>인터넷에 연결되어 있지 않아요.<br>You are offline.</p>
<button onclick="location.reload()">다시 시도 · Retry</button></div></body></html>`;
  return new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
