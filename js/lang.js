// VALP Town - one shared language switch for every page: English / 한국어 / Tiếng Việt.
// (The idea comes from KDY's lang.js in "The Way of the Fist"; written again here for VALP.)
//
//   The choice is saved in localStorage 'valp_lang'. The games that keep their own text tables
//   (Scout, Arena, Fruckdoku, Raid, feedback, wallet) read the same key, so one switch changes everything.
//
//   VALPLang.add({ en: { key: 'text' }, ko: { key: '글' }, vi: { key: 'chữ' } })   add a page's texts
//   VALPLang.t('key', { name: 'Fruckee' })                       text in the current language ({name} is filled in)
//   VALPLang.pick({ en: '...', ko: '...', vi: '...' })           a text written as a pair (town_text.js); a plain string is used as it is
//   Vietnamese (vi): a text with no vi version falls back to English, so a page without vi texts simply shows English.
//   VALPLang.onChange(fn)                                        run fn(lang) after the language changes
//   In HTML: data-t="key" (text), data-t-html="key" (HTML), data-t-ph="key" (placeholder), data-t-title="key" (tooltip).
//   Any button with data-lang-btn opens a small menu to pick the language.
window.VALPLang = (() => {
  const KEY = 'valp_lang', LANGS = ['en', 'ko', 'vi'];
  const NAMES = { en: 'English', ko: '한국어', vi: 'Tiếng Việt' };
  const SHORT = { en: 'EN', ko: 'KO', vi: 'VI' };
  const dict = { en: {}, ko: {}, vi: {} };
  const listeners = [];
  const fromBrowser = () => { const n = navigator.language || ''; return /^ko/i.test(n) ? 'ko' : /^vi/i.test(n) ? 'vi' : 'en'; };
  let cur = fromBrowser();
  try { const saved = localStorage.getItem(KEY); if (LANGS.includes(saved)) cur = saved; } catch (e) { /* private mode */ }

  const fill = (s, vars) => vars ? String(s).replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m) : String(s);
  function t(key, vars) {
    let s = dict[cur][key];
    if (s == null) s = dict.en[key];
    if (s == null) s = dict.ko[key];
    if (s == null) return key;
    return typeof s === 'function' ? s(vars || {}) : fill(s, vars);
  }
  function pick(v, vars) {
    if (v == null) return '';
    if (typeof v !== 'object') return fill(v, vars);
    const s = v[cur] != null ? v[cur] : (v.en != null ? v.en : (v.ko != null ? v.ko : v.vi));
    return s == null ? '' : fill(s, vars);
  }
  function add(d) { for (const l of LANGS) if (d && d[l]) Object.assign(dict[l], d[l]); }

  function apply(root) {
    const r = root || document;
    document.documentElement.lang = cur;
    r.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    r.querySelectorAll('[data-t-html]').forEach(el => { el.innerHTML = t(el.dataset.tHtml); });
    r.querySelectorAll('[data-t-ph]').forEach(el => { el.placeholder = t(el.dataset.tPh); });
    r.querySelectorAll('[data-t-title]').forEach(el => { el.title = t(el.dataset.tTitle); });
    r.querySelectorAll('[data-lang-btn]').forEach(b => {   // the button shows the language now in use; tap it for the menu
      b.textContent = '🌐 ' + SHORT[cur];
      b.title = 'Language · 언어 · Ngôn ngữ';
      b.setAttribute('aria-haspopup', 'true');
    });
  }
  function set(l) {
    if (!LANGS.includes(l)) return cur;
    cur = l;
    try { localStorage.setItem(KEY, l); } catch (e) { /* private mode */ }
    apply();
    listeners.forEach(fn => { try { fn(cur); } catch (e) { console.warn(e); } });
    return cur;
  }
  const toggle = () => set(LANGS[(LANGS.indexOf(cur) + 1) % LANGS.length]);

  // the small menu under a 🌐 button: English / 한국어 / Tiếng Việt
  let menu = null;
  function closeMenu() { if (menu) { menu.remove(); menu = null; } }
  function openMenu(btn) {
    closeMenu();
    menu = document.createElement('div');
    menu.setAttribute('role', 'menu');
    menu.style.cssText = 'position:fixed;z-index:10000;background:#fffaf0;border:3px solid #1d2340;border-radius:10px;padding:4px;' +
      'box-shadow:0 4px 0 #1d2340;display:flex;flex-direction:column;gap:2px;min-width:150px;font:inherit;font-size:15px';
    for (const l of LANGS) {
      const it = document.createElement('button');
      it.type = 'button'; it.setAttribute('role', 'menuitemradio'); it.setAttribute('aria-checked', String(l === cur));
      it.dataset.langPick = l;
      it.textContent = (l === cur ? '✓ ' : '\u2003') + NAMES[l];
      it.style.cssText = 'all:unset;cursor:pointer;padding:8px 12px;border-radius:6px;color:#1d2340;white-space:nowrap;' +
        (l === cur ? 'font-weight:bold;background:#ffe39a' : '');
      menu.appendChild(it);
    }
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect(), mw = menu.offsetWidth, mh = menu.offsetHeight;
    let x = Math.min(Math.max(6, r.right - mw), innerWidth - mw - 6), y = r.bottom + 6;
    if (y + mh > innerHeight - 6) y = Math.max(6, r.top - mh - 6);   // no room below: open above
    menu.style.left = x + 'px'; menu.style.top = y + 'px';
  }
  const onChange = fn => { if (typeof fn === 'function' && !listeners.includes(fn)) listeners.push(fn); };

  document.addEventListener('click', e => {
    const el = e.target && e.target.closest ? e.target : null;
    const pickBtn = el && el.closest('[data-lang-pick]');
    if (pickBtn && menu && menu.contains(pickBtn)) {
      e.preventDefault(); e.stopPropagation(); closeMenu(); set(pickBtn.dataset.langPick); return;
    }
    const b = el && el.closest('[data-lang-btn]');
    if (!b) { closeMenu(); return; }
    e.preventDefault(); b.blur();                 // blur: so Space / Enter go back to the game
    if (menu) closeMenu(); else openMenu(b);
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu) { closeMenu(); e.stopPropagation(); } }, true);
  addEventListener('resize', closeMenu);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => apply());
  else apply();

  return { t, pick, add, apply, set, toggle, onChange, get: () => cur, KEY, LANGS, NAMES };
})();
