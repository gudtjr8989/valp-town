// VALP Town page test. Runs on GitHub Actions before every deploy (after site_check.mjs).
// Opens EVERY .html page in headless Chrome, with a fake server (tools/page_test_fake_supabase.js),
// on a computer screen and on a phone screen, and fails (red X, no deploy) when a page:
//   - throws a JavaScript error, or writes console.error
//   - cannot load one of its own .js / .css / .html files (404)
//   - does not finish loading, or freezes (stops answering) - e.g. an endless loop
// town.html is also opened as a signed-in member and as the leader, and must get past "Entering VALP Town...".
//
// Built not to fail by accident: no real network (all outside requests are blocked or faked),
// and a page that fails is opened again once in a fresh browser tab; only a failure that happens
// twice stops the deploy. A failure that does not repeat is printed as a warning.
//
// Run it yourself:   npm i --no-save playwright-core   then   node tools/page_test.mjs .
//   ONLY=town.html,arcade.html   test only these pages
//   CHROME=/path/to/chrome       which Chrome to use (default: Playwright's own, or /usr/bin/google-chrome)
//   WORKERS=4                    pages tested at the same time
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(process.argv[2] || '.');
const HERE = path.dirname(new URL(import.meta.url).pathname);
const FAKE = fs.readFileSync(path.join(HERE, 'page_test_fake_supabase.js'), 'utf8');
const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
const WORKERS = Math.max(1, +process.env.WORKERS || 4);
const ORIGIN = 'http://valp.test';
const SETTLE_MS = 2500;        // let the page run a little after "load" (timers, first frames)
const LOAD_TIMEOUT = 30000;    // page must finish loading within this
const FREEZE_TIMEOUT = 10000;  // page must answer a ping within this
const CASE_TIMEOUT = 75000;    // hard cap for one page, whatever happens

// ---------- Playwright (playwright-core in CI, full playwright on a dev machine) ----------
async function loadPlaywright() {
  for (const m of ['playwright-core', 'playwright', '/opt/node22/lib/node_modules/playwright/index.mjs']) {
    try { return await import(m.startsWith('/') ? pathToFileURL(m).href : m); } catch (e) {}
  }
  // The test tool itself is missing: say so loudly, but do not block the deploy for a tool problem.
  console.log('::warning::page_test: Playwright not found, pages were NOT tested. (npm i --no-save playwright-core)'); process.exit(0);
}
const { chromium } = await loadPlaywright();
function chromePath() {
  if (process.env.CHROME) return process.env.CHROME;
  for (const p of ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser']) if (fs.existsSync(p)) return p;
  return undefined;   // Playwright's own browser
}

// ---------- what to test ----------
const pages = fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && (!ONLY || ONLY.has(f))).sort();
const VIEWS = { desk: { width: 1280, height: 800, mobile: false }, phone: { width: 390, height: 844, mobile: true } };
const cases = [];
for (const p of pages) for (const v of ['desk', 'phone']) cases.push({ page: p, view: v, role: 'guest' });
const SIGNED_IN = { 'town.html': ['member', 'leader'], 'leader.html': ['leader'], 'letters.html': ['member'], 'me.html': ['member'],
  'stamps.html': ['member'], 'gallery.html': ['member'], 'guestbook.html': ['member'], 'tower.html': ['member'] };
for (const [p, roles] of Object.entries(SIGNED_IN)) if (pages.includes(p)) for (const r of roles) cases.push({ page: p, view: 'desk', role: r });
const READY = { 'town.html': () => !document.getElementById('loading') };   // page-specific "it really started" checks

// ---------- serve the site from disk at http://valp.test/ ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.mjs': 'application/javascript', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.woff2': 'font/woff2', '.txt': 'text/plain', '.ico': 'image/x-icon' };
const cache = new Map();
function readSite(rel) {
  if (cache.has(rel)) return cache.get(rel);
  const f = path.join(ROOT, rel);
  let v = null;
  if (f.startsWith(ROOT + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile()) {
    v = fs.readFileSync(f);
    // The fake server library cannot match the real one's integrity hash: drop integrity= in the test copy only.
    if (rel.endsWith('.html')) v = Buffer.from(v.toString('utf8').replace(/\sintegrity="[^"]*"/g, ''));
  }
  cache.set(rel, v); return v;
}
const isLocal = u => u.startsWith(ORIGIN + '/');
const isCode = u => /\.(m?js|css|html)(\?|#|$)/i.test(new URL(u).pathname) || new URL(u).pathname.endsWith('/');

async function makeContext(browser, c) {
  const vp = VIEWS[c.view];
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile,
    deviceScaleFactor: 1, locale: 'ko-KR', timezoneId: 'Asia/Seoul', serviceWorkers: 'block' });
  await ctx.addInitScript((role) => {
    window.__VALP_TEST_ROLE = role;
    try {
      localStorage.setItem('valp_lang', 'ko');
      if (role === 'guest') sessionStorage.setItem('valpGuestProfile', JSON.stringify({ game_name: 'Guest ABCDEF12', character_id: 'guest_boy' }));
    } catch (e) {}
  }, c.role);
  await ctx.route('**/*', async r => {
    const u = r.request().url();
    if (/^https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'application/javascript', body: FAKE });
    if (isLocal(u)) {
      let rel = decodeURIComponent(new URL(u).pathname).replace(/^\/+/, '');
      if (!rel || rel.endsWith('/')) rel += 'index.html';
      const body = readSite(rel);
      if (!body) return r.fulfill({ status: 404, contentType: 'text/plain', body: 'not found' });
      return r.fulfill({ status: 200, contentType: MIME[path.extname(rel).toLowerCase()] || 'application/octet-stream', body: r.request().method() === 'HEAD' ? '' : body });
    }
    if (u.startsWith('data:') || u.startsWith('blob:')) return r.continue();
    return r.abort('blockedbyclient');   // no real internet in the test: fonts, CDNs, the real server
  });
  return ctx;
}

const withTimeout = (p, ms, what) => Promise.race([p, new Promise((_, bad) => setTimeout(() => bad(new Error(what)), ms))]);

async function runCase(browser, c) {
  const problems = [], notes = [];
  const ctx = await makeContext(browser, c);
  try {
    const pg = await ctx.newPage();
    pg.on('dialog', d => d.dismiss().catch(() => {}));
    pg.on('pageerror', e => problems.push('JavaScript error: ' + String(e.message || e).split('\n')[0].slice(0, 200)));
    pg.on('console', m => {
      if (m.type() !== 'error') return;
      const t = m.text(), at = (m.location() && m.location().url) || '';
      if (/^Failed to load resource/.test(t)) return;                 // counted below from the response itself
      if (/ERR_BLOCKED_BY_CLIENT|net::ERR_FAILED/.test(t) && !isLocal(at)) return;   // outside request the test blocked
      problems.push('console.error: ' + t.split('\n')[0].slice(0, 200));
    });
    pg.on('response', r => {
      if (r.status() !== 404 || r.request().method() === 'HEAD' || !isLocal(r.url())) return;
      const rel = r.url().slice(ORIGIN.length);
      (isCode(r.url()) ? problems : notes).push('missing file (404): ' + rel.slice(0, 120));
    });
    try { await pg.goto(`${ORIGIN}/${c.page}`, { waitUntil: 'load', timeout: LOAD_TIMEOUT }); }
    catch (e) { problems.push('page did not finish loading in ' + LOAD_TIMEOUT / 1000 + 's (' + String(e.message).split('\n')[0].slice(0, 80) + ')'); }
    await pg.waitForTimeout(SETTLE_MS);
    // still alive? (an endless loop never answers)
    try { await withTimeout(pg.evaluate(() => new Promise(ok => setTimeout(() => ok(1), 30))), FREEZE_TIMEOUT, 'freeze'); }
    catch (e) { problems.push('page froze (did not answer for ' + FREEZE_TIMEOUT / 1000 + 's)'); return { problems, notes }; }
    const ready = READY[c.page];
    if (ready && new URL(pg.url()).pathname.endsWith('/' + c.page)) {
      try { await pg.waitForFunction(ready, null, { timeout: 25000, polling: 250 }); }
      catch (e) { problems.push('page stuck: never finished starting (still on the loading screen after 25s)'); }
    }
    if (c.role !== 'guest' && !new URL(pg.url()).pathname.endsWith('/' + c.page))
      problems.push('signed-in ' + c.role + ' was sent away to ' + new URL(pg.url()).pathname);
    await pg.waitForTimeout(800);   // catch errors from the first moments of play
  } finally {
    await ctx.close().catch(() => {});
  }
  return { problems: [...new Set(problems)], notes: [...new Set(notes)] };
}

// ---------- run (a few pages at a time), retry failures once ----------
const label = c => `${c.page} [${c.view}${c.role === 'guest' ? '' : ', ' + c.role}]`;
let browser;
const launch = async () => chromium.launch({ executablePath: chromePath(), args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-gpu'] });
try { browser = await launch(); }
catch (e) {   // Chrome could not start: a problem of the test machine, not of the site. Warn, do not block the deploy.
  console.log('::warning::page_test: Chrome could not start, pages were NOT tested: ' + String(e.message).split('\n')[0]); process.exit(0);
}
async function attempt(c) {
  try { return await withTimeout(runCase(browser, c), CASE_TIMEOUT, 'case timeout'); }
  catch (e) {
    if (!browser.isConnected()) { try { browser = await launch(); } catch (e2) {} }   // browser crashed: start a new one
    return { problems: ['test could not finish this page: ' + String(e.message).split('\n')[0].slice(0, 120)], notes: [] };
  }
}
const t0 = Date.now();
const results = [];
let next = 0;
async function worker() {
  while (next < cases.length) {
    const c = cases[next++];
    let r = await attempt(c);
    if (r.problems.length) {
      const again = await attempt(c);
      if (!again.problems.length) r = { problems: [], notes: r.notes, flaky: r.problems };
      else r = { problems: again.problems, notes: again.notes, first: r.problems };
    }
    results.push({ c, ...r });
    process.stdout.write(r.problems.length ? 'X' : r.flaky ? '~' : '.');
  }
}
await Promise.all(Array.from({ length: Math.min(WORKERS, cases.length) }, worker));
await browser.close().catch(() => {});
console.log(`\n\nVALP page test: ${pages.length} pages, ${cases.length} checks in ${Math.round((Date.now() - t0) / 1000)}s\n`);

results.sort((a, b) => label(a.c).localeCompare(label(b.c)));
const bad = results.filter(r => r.problems.length);
for (const r of results.filter(r => r.flaky)) console.log(`WARNING (only once, passed when opened again) ${label(r.c)}:\n  - ${r.flaky.join('\n  - ')}`);
for (const r of results.filter(r => r.notes.length)) console.log(`note ${label(r.c)}: ${r.notes.join('; ')}`);
for (const r of bad) console.log(`\nFAILED ${label(r.c)} (failed twice):\n  - ${r.problems.join('\n  - ')}`);
if (bad.length) {
  console.log(`\n${bad.length} check(s) failed. The site was NOT published. Fix the page(s) above and push again.`);
  console.log('Tip: run it on your computer with  ONLY=<page.html> node tools/page_test.mjs .');
  process.exit(1);
}
console.log('All pages opened without errors.');
