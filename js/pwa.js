// VALP Town as an app (PWA): registers sw.js, adds the manifest/icon tags, and shows a small
// "add to home screen" hint in town. Loaded on every page by js/valp.js (no page needs to change).
//
// Levers if anything goes wrong:
//   - OFF = true below and deploy: every visitor's worker and caches are removed on their next visit.
//   - KILL = true in sw.js: same, from the worker side (works even if this file is not loaded).
//   - One device: open reset.html, or any page with ?nosw=1 (?nosw=0 turns it back on).
// Test params: ?pwahint=1 shows the hint at once (ignores visits/dismissed).
window.VALPApp = (() => {
  const OFF = false;
  const me = document.currentScript && document.currentScript.src;
  const root = me ? new URL('../', me).href : new URL('./', location.href).href;
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
  const q = new URLSearchParams(location.search);
  if (q.has('nosw')) ls('valp_sw_off', q.get('nosw') === '0' ? null : '1');
  const off = OFF || ls('valp_sw_off') === '1';

  // ---- head tags (manifest, icons, theme colour) ----
  function addTag(tag, attrs, test) {
    if (document.head.querySelector(test)) return;
    const el = document.createElement(tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    document.head.appendChild(el);
  }
  try {
    addTag('link', { rel: 'manifest', href: root + 'manifest.json' }, 'link[rel="manifest"]');
    addTag('link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: root + 'images/app/favicon-32.png' }, 'link[rel~="icon"]');
    addTag('link', { rel: 'apple-touch-icon', href: root + 'images/app/apple-touch-icon.png' }, 'link[rel="apple-touch-icon"]');
    addTag('meta', { name: 'theme-color', content: '#1b1f2a' }, 'meta[name="theme-color"]');
    addTag('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }, 'meta[name="apple-mobile-web-app-capable"]');
    addTag('meta', { name: 'mobile-web-app-capable', content: 'yes' }, 'meta[name="mobile-web-app-capable"]');
    addTag('meta', { name: 'apple-mobile-web-app-title', content: 'VALP Town' }, 'meta[name="apple-mobile-web-app-title"]');
    addTag('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }, 'meta[name="apple-mobile-web-app-status-bar-style"]');
  } catch (e) {}

  // ---- service worker ----
  const sw = 'serviceWorker' in navigator && /^https?:$/.test(location.protocol) ? navigator.serviceWorker : null;
  async function removeAll() {
    if (sw) {
      try { for (const r of await sw.getRegistrations()) if (r.scope.startsWith(root)) await r.unregister(); } catch (e) {}
    }
    if (window.caches) {
      try { for (const k of await caches.keys()) if (k.startsWith('valp-')) await caches.delete(k); } catch (e) {}
    }
  }
  if (sw) {
    if (off) removeAll();
    else {
      const go = () => sw.register(root + 'sw.js', { scope: root, updateViaCache: 'none' }).catch(e => console.warn('VALP app: service worker not registered', e));
      if (document.readyState === 'complete') setTimeout(go, 1500); else addEventListener('load', () => setTimeout(go, 1500));
    }
  }

  // ---- install hint ----
  const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const inApp = /KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|Line\/|NAVER|DaumApps|Discord|wv\)/i.test(ua);
  let deferred = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
  addEventListener('appinstalled', () => { deferred = null; ls('valp_pwa_installed', String(Date.now())); hide(); });

  const TXT = {
    ko: { title: 'VALP Town을 앱처럼!', body: '홈 화면에 추가하면 아이콘 한 번으로 바로 열리고, 더 빨라져요.', add: '홈 화면에 추가', later: '나중에',
      ios: 'Safari 아래쪽 공유 버튼 <b>⬆️</b>을 누르고 <b>“홈 화면에 추가”</b>를 고르세요.',
      other: '브라우저 메뉴 <b>⋮</b>에서 <b>“홈 화면에 추가”</b> 또는 <b>“앱 설치”</b>를 고르세요.',
      inapp: '이 앱 안의 브라우저에서는 설치가 안 돼요. 오른쪽 위 메뉴에서 <b>“다른 브라우저로 열기”</b>(Chrome/Safari)를 누른 뒤 다시 해 주세요.', ok: '알겠어요' },
    en: { title: 'Get VALP Town as an app!', body: 'Add it to your home screen: one tap to open, and it loads faster.', add: 'Add to Home Screen', later: 'Later',
      ios: 'Tap the Share button <b>⬆️</b> at the bottom of Safari, then <b>“Add to Home Screen”</b>.',
      other: 'Open the browser menu <b>⋮</b> and choose <b>“Add to Home screen”</b> or <b>“Install app”</b>.',
      inapp: 'Apps can’t be installed from this in-app browser. Use the menu to <b>open in Chrome/Safari</b>, then try again.', ok: 'OK' },
    vi: { title: 'Cài VALP Town như ứng dụng!', body: 'Thêm vào màn hình chính: chạm một lần là mở, tải nhanh hơn.', add: 'Thêm vào màn hình chính', later: 'Để sau',
      ios: 'Nhấn nút Chia sẻ <b>⬆️</b> ở dưới Safari, rồi chọn <b>“Thêm vào MH chính”</b>.',
      other: 'Mở menu trình duyệt <b>⋮</b> và chọn <b>“Thêm vào màn hình chính”</b> hoặc <b>“Cài đặt ứng dụng”</b>.',
      inapp: 'Không cài được trong trình duyệt của ứng dụng này. Hãy mở bằng <b>Chrome/Safari</b> rồi thử lại.', ok: 'OK' }
  };
  const t = k => { const l = window.VALPLang ? VALPLang.get() : 'en'; return (TXT[l] || TXT.en)[k] || TXT.en[k]; };

  let box = null;
  function hide() { if (box) { box.remove(); box = null; } }
  function css() {
    if (document.getElementById('valpAppCss')) return;
    const s = document.createElement('style'); s.id = 'valpAppCss';
    s.textContent = `#valpAppHint{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 58px);transform:translateX(-50%);z-index:9000;
      width:min(340px,calc(100vw - 20px));box-sizing:border-box;background:#2a3040;color:#f3f1ea;border:3px solid #10131b;border-radius:14px;
      box-shadow:0 5px 0 #10131b;padding:12px 12px 10px;font:15px/1.4 system-ui,sans-serif;display:flex;gap:10px;align-items:flex-start;animation:valpAppIn .3s ease-out}
      #valpAppHint img{width:48px;height:48px;border-radius:11px;image-rendering:pixelated;flex:none}
      #valpAppHint b{color:#f6c445}#valpAppHint .tt{font-weight:700;margin-bottom:2px}#valpAppHint .row{display:flex;gap:8px;margin-top:9px}
      #valpAppHint button{font:inherit;font-size:14px;border:2px solid #10131b;border-radius:9px;padding:6px 12px;cursor:pointer}
      #valpAppHint .go{background:#f6c445;color:#1d2340;font-weight:700}#valpAppHint .no{background:#353c50;color:#f3f1ea}
      @keyframes valpAppIn{from{opacity:0;transform:translate(-50%,-12px)}to{opacity:1;transform:translate(-50%,0)}}`;
    document.head.appendChild(s);
  }
  function show(step) {
    hide(); css();
    box = document.createElement('div'); box.id = 'valpAppHint'; box.setAttribute('role', 'dialog');
    const how = step === 'how';
    const msg = how ? (inApp ? t('inapp') : isIOS ? t('ios') : t('other')) : t('body');
    box.innerHTML = `<img src="${root}images/app/icon-192.png" alt=""><div style="flex:1"><div class="tt">📲 ${t('title')}</div><div>${msg}</div>
      <div class="row">${how ? `<button class="go" data-a="ok">${t('ok')}</button>` : `<button class="go" data-a="add">${t('add')}</button><button class="no" data-a="later">${t('later')}</button>`}</div></div>`;
    box.addEventListener('click', e => {
      const a = e.target.closest('button') && e.target.closest('button').dataset.a;
      if (!a) return;
      if (a === 'add') install(); else { ls('valp_pwa_hint', String(Date.now())); hide(); }
    });
    document.body.appendChild(box);
  }
  async function install() {
    ls('valp_pwa_hint', String(Date.now()));
    if (deferred) {
      const p = deferred; deferred = null; hide();
      try { p.prompt(); await p.userChoice; } catch (e) {}
      return;
    }
    show('how');
  }

  // When to show the hint: town page, not already an app, a returning visitor (2nd day or later),
  // not dismissed in the last 30 days, 20 s after the town opened (after the first-visit tour).
  function maybeHint() {
    const force = q.get('pwahint') === '1';
    if (!force && (standalone() || !/town\.html$/.test(location.pathname))) return;
    const today = new Date().toISOString().slice(0, 10);
    let days = 0;
    try { const v = JSON.parse(ls('valp_pwa_visits') || '{}'); days = v.n || 0; if (v.d !== today) { days++; ls('valp_pwa_visits', JSON.stringify({ d: today, n: days })); } } catch (e) {}
    if (!force) {
      if (days < 2 || ls('valp_pwa_installed')) return;
      const last = +ls('valp_pwa_hint') || 0;
      if (Date.now() - last < 30 * 864e5) return;
    }
    setTimeout(() => {
      if (!force && (document.hidden || document.querySelector('#tour:not([hidden])'))) return;
      show('ask');
      if (!force) ls('valp_pwa_hint', String(Date.now() - 27 * 864e5));   // ignored -> ask again in 3 days
      setTimeout(() => { if (box && !box.matches(':hover')) hide(); }, 20000);
    }, force ? 300 : 20000);
  }
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', maybeHint); else maybeHint();

  return { install, canPrompt: () => !!deferred, isApp: standalone, showHint: () => show('ask'), reset: removeAll };
})();
