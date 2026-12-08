// VALP Town - one shared English / 한국어 switch for every page.
// (The idea comes from KDY's lang.js in "The Way of the Fist"; written again here for VALP.)
//
//   The choice is saved in localStorage 'valp_lang'. The games that keep their own text tables
//   (Scout, Arena, Fruckdoku, Raid, feedback, wallet) read the same key, so one switch changes everything.
//
//   VALPLang.add({ en: { key: 'text' }, ko: { key: '글' } })   add a page's texts
//   VALPLang.t('key', { name: 'Fruckee' })                       text in the current language ({name} is filled in)
//   VALPLang.pick({ en: '...', ko: '...' })                      a text written as a pair (town_text.js); a plain string is used as it is
//   VALPLang.onChange(fn)                                        run fn(lang) after the language changes
//   In HTML: data-t="key" (text), data-t-html="key" (HTML), data-t-ph="key" (placeholder), data-t-title="key" (tooltip).
//   Any button with data-lang-btn switches the language.
window.VALPLang = (() => {
  const KEY = 'valp_lang', LANGS = ['en', 'ko'];
  const dict = { en: {}, ko: {} };
  const listeners = [];
  const fromBrowser = () => /^ko/i.test(navigator.language || '') ? 'ko' : 'en';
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
    const s = v[cur] != null ? v[cur] : (v.en != null ? v.en : v.ko);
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
    r.querySelectorAll('[data-lang-btn]').forEach(b => {   // the button names the language you switch TO
      b.textContent = cur === 'ko' ? '🌐 English' : '🌐 한국어';
      b.title = cur === 'ko' ? 'Switch to English' : '한국어로 바꾸기';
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
  const toggle = () => set(cur === 'ko' ? 'en' : 'ko');
  const onChange = fn => { if (typeof fn === 'function' && !listeners.includes(fn)) listeners.push(fn); };

  document.addEventListener('click', e => {
    const b = e.target && e.target.closest && e.target.closest('[data-lang-btn]');
    if (!b) return;
    e.preventDefault(); toggle(); b.blur();       // blur: so Space / Enter go back to the game
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => apply());
  else apply();

  return { t, pick, add, apply, set, toggle, onChange, get: () => cur, KEY };
})();
