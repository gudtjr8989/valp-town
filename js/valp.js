// Shared helpers for VALP Town pages.
window.VALP = (() => {
  const cfg = window.VALP_CONFIG;
  const GUEST_PROFILE_KEY = 'valpGuestProfile';
  // Guest looks (2026-12-20): a guest character + a shirt colour. The colour is part of the character id
  // (guest_boy_red, guest_girl_sky ...) so every page that loads images/character/<id>_walk.png / _pixel.png
  // or images/fight/<id>_fight.png shows it, and others see it through presence 'char' with no new messages.
  // A character's own colour keeps the plain id. Pictures: backup tools/guest_looks.py (recolours, no new art).
  // To add a character: put its sprites in images/character/, run guest_looks.py for it, add a row here.
  const GUEST_CHARS = [
    { id: 'guest_boy', own: 'green', name: { en: 'Boy', ko: '소년', vi: 'Bé trai' } },
    { id: 'guest_girl', own: 'pink', name: { en: 'Girl', ko: '소녀', vi: 'Bé gái' } },
    { id: 'guest_rain', own: 'yellow', name: { en: 'Raincoat', ko: '우비', vi: 'Áo mưa' } },      // PixelLab 2026-12-20 (no Arena sheet: picks boy/girl there)
    { id: 'guest_winter', own: 'green', name: { en: 'Beanie', ko: '털모자', vi: 'Mũ len' } }
  ];
  const GUEST_COLORS = [
    { id: 'red', hex: '#d9534f' }, { id: 'orange', hex: '#f0913a' }, { id: 'yellow', hex: '#f2d43d' }, { id: 'green', hex: '#3fae6a' },
    { id: 'sky', hex: '#5ab8e6' }, { id: 'blue', hex: '#4a62d8' }, { id: 'purple', hex: '#9b59d0' }, { id: 'pink', hex: '#ef7fb0' }
  ];
  const guestCharacterIds = new Set();
  for (const c of GUEST_CHARS) for (const k of GUEST_COLORS) guestCharacterIds.add(k.id === c.own ? c.id : `${c.id}_${k.id}`);
  const GUEST_LOOK_KEY = 'valp_guest_look';            // the look picked on this device (kept between visits)
  const isGuestCharacter = id => guestCharacterIds.has(id);
  // guest_boy_red -> guest_boy (for pages that keep per-character settings, e.g. Arena moves, Raid shots)
  function guestBase(id) {
    if (!isGuestCharacter(id)) return id;
    const c = GUEST_CHARS.find(g => id === g.id || id.startsWith(g.id + '_'));
    return c ? c.id : id;
  }
  function guestLookOf(id) {                          // -> { char, color } or null
    if (!isGuestCharacter(id)) return null;
    const c = GUEST_CHARS.find(g => g.id === guestBase(id));
    return { char: c.id, color: id === c.id ? c.own : id.slice(c.id.length + 1) };
  }
  function guestLookId(char, color) {
    const c = GUEST_CHARS.find(g => g.id === char) || GUEST_CHARS[0];
    const k = GUEST_COLORS.some(x => x.id === color) ? color : c.own;
    return k === c.own ? c.id : `${c.id}_${k}`;
  }
  function savedGuestLook() {                          // the look this device picked before, or null
    let v = null;
    try { v = localStorage.getItem(GUEST_LOOK_KEY); } catch (e) { /* private mode */ }
    return isGuestCharacter(v) ? v : null;
  }
  // remember the look on this device and put it on this tab's guest (if there is one)
  function setGuestLook(id) {
    if (!isGuestCharacter(id)) throw new Error('Choose a guest character.');
    try { localStorage.setItem(GUEST_LOOK_KEY, id); } catch (e) { /* private mode */ }
    const raw = sessionStorage.getItem(GUEST_PROFILE_KEY);
    if (raw) {
      try { const p = JSON.parse(raw); if (p && typeof p === 'object') { p.character_id = id; sessionStorage.setItem(GUEST_PROFILE_KEY, JSON.stringify(p)); } }
      catch (e) { /* broken profile: getGuestProfile cleans it */ }
    }
    return id;
  }
  // If the server library could not load (blocked network, ad blocker, CDN down), use a stand-in that answers
  // "offline", so solo and vs-computer games still work instead of the whole page stopping.
  function offlineClient() {
    const off = { message: 'Cannot reach the server (offline).' };
    const q = { select() { return q; }, eq() { return q; }, order() { return q; }, limit() { return q; }, in() { return q; },
      maybeSingle: async () => ({ data: null, error: off }), single: async () => ({ data: null, error: off }),
      then(ok, bad) { return Promise.resolve({ data: null, error: off }).then(ok, bad); } };
    return {
      offline: true,
      auth: { getSession: async () => ({ data: { session: null } }), getUser: async () => ({ data: { user: null } }),
        onAuthStateChange() { return { data: { subscription: { unsubscribe() {} } } }; },
        signInWithPassword: async () => ({ data: null, error: off }), signUp: async () => ({ data: null, error: off }),
        signOut: async () => ({ error: null }) },
      rpc: async () => ({ data: null, error: off }),
      from() { return q; },
      channel() {
        const ch = { on() { return ch; }, subscribe(cb) { setTimeout(() => cb && cb('CHANNEL_ERROR', off), 0); return ch; },
          send: async () => 'error', track: async () => 'error', untrack: async () => 'error', unsubscribe: async () => 'ok',
          presenceState: () => ({}) };
        return ch;
      },
      removeChannel: async () => 'ok', removeAllChannels: async () => []
    };
  }
  let sb;
  try {
    sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey, {
      realtime: { params: { eventsPerSecond: 40 } }   // live games send many small updates
    });
  } catch (e) {
    console.warn('VALP: server library not loaded, playing offline', e);
    sb = offlineClient();
  }

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Pixel sprite <img>, or a "?" box when the member has no character yet
  function sprite(url, size = 96, alt = '') {
    if (!url) return `<div class="sprite empty" style="width:${size}px;height:${size}px">?</div>`;
    return `<img class="sprite" src="${esc(url)}" width="${size}" height="${size}" alt="${esc(alt)}"
              onerror="this.outerHTML='<div class=&quot;sprite empty&quot; style=&quot;width:${size}px;height:${size}px&quot;>?</div>'">`;
  }

  // error texts in English / 한국어 (when the page loads js/lang.js)
  const ERR = {
    en: { dupName: 'A member with that name already exists.', dupChar: 'That character already belongs to another member.',
          net: 'Cannot reach the server. Check your internet connection.', wrong: 'Something went wrong' },
    ko: { dupName: '그 이름의 멤버가 이미 있어요.', dupChar: '그 캐릭터는 이미 다른 멤버의 캐릭터예요.',
          net: '서버에 연결할 수 없어요. 인터넷 연결을 확인해 주세요.', wrong: '문제가 생겼어요' }
  };
  ERR.vi = { dupName: 'Đã có thành viên trùng tên này.', dupChar: 'Nhân vật này đã thuộc về thành viên khác.',
          net: 'Không kết nối được máy chủ. Hãy kiểm tra internet.', wrong: 'Có lỗi xảy ra' };
  const errText = k => (ERR[window.VALPLang ? VALPLang.get() : 'en'] || ERR.en)[k];
  function cleanError(message) {
    const m = String(message || errText('wrong'));
    if (/duplicate key.*game_name/i.test(m)) return errText('dupName');
    if (/duplicate key.*character/i.test(m)) return errText('dupChar');
    if (/Failed to fetch|NetworkError/i.test(m)) return errText('net');
    return m;
  }

  async function rpc(name, args = {}) {
    const { data, error } = await sb.rpc(name, args);
    if (error) throw new Error(cleanError(error.message));
    return data;
  }

  // The signed-in member's profile, or null
  async function getProfile() {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) return null;
    const rows = await rpc('get_my_profile');
    return (rows && rows[0]) || null;
  }

  function createGuestProfile(characterId) {
    if (!guestCharacterIds.has(characterId)) throw new Error('Choose a guest character.');
    const bytes = crypto.getRandomValues(new Uint8Array(4));
    const suffix = Array.from(bytes, x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
    const profile = { game_name: `Guest ${suffix}`, character_id: characterId };
    sessionStorage.setItem(GUEST_PROFILE_KEY, JSON.stringify(profile));
    return profile;
  }

  function getGuestProfile() {
    const raw = sessionStorage.getItem(GUEST_PROFILE_KEY);
    if (!raw) return null;
    let profile;
    try { profile = JSON.parse(raw); }
    catch {
      sessionStorage.removeItem(GUEST_PROFILE_KEY);
      return null;
    }
    if (!profile || !guestCharacterIds.has(profile.character_id) ||
        typeof profile.game_name !== 'string' || !/^Guest [A-F0-9]{8}$/.test(profile.game_name)) return null;
    return { game_name: profile.game_name, character_id: profile.character_id, sprite_url: null, role: 'guest', is_guest: true };
  }

  function clearGuestProfile() {
    sessionStorage.removeItem(GUEST_PROFILE_KEY);
  }

  // The signed-in member, or else this tab's guest visitor, or null
  async function getPlayer() {
    let member = null;
    try { member = await getProfile(); } catch { member = null; }
    return member || getGuestProfile();
  }

  // A hidden, random internal login id (members only ever type their in-game name)
  function randomLoginEmail() {
    const b = new Uint8Array(12);
    crypto.getRandomValues(b);
    return 'm' + Array.from(b, x => x.toString(16).padStart(2, '0')).join('') + '@' + cfg.loginDomain;
  }

  // ---------- page error collection (supabase/errors.sql, read on leader.html) ----------
  // When something breaks on a player's device, send ONE short, anonymous note: page, error text, file:line,
  // device kind (phone/tablet/desktop + browser). No name, account, address or query string. Same error only once
  // per page visit, at most 5 notes per visit. Not sent from file://, localhost or ?test=1 pages. If the server
  // or the SQL is not there yet, the note is simply dropped (the page never notices).
  const errSeen = new Set();
  let errSent = 0;
  const errOn = !sb.offline && location.protocol !== 'file:' &&
    !/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname) && !/[?&]test=1\b/.test(location.search);
  const errPage = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const errDevice = (() => {
    const ua = navigator.userAgent || '';
    const kind = /iPad|Tablet|Android(?!.*Mobile)/i.test(ua) ? 'tablet' : /Mobi|iPhone|Android/i.test(ua) ? 'phone' : 'desktop';
    const br = /SamsungBrowser/i.test(ua) ? 'samsung' : /KAKAOTALK/i.test(ua) ? 'kakao' : /Edg\//.test(ua) ? 'edge'
      : /Firefox|FxiOS/i.test(ua) ? 'firefox' : /Chrome|CriOS/i.test(ua) ? 'chrome' : /Safari/i.test(ua) ? 'safari' : 'other';
    return kind + '/' + br;
  })();
  const errClean = (s, max) => String(s ?? '')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/g, '[email]')
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, '[id]')
    .replace(/[?#][^\s)'"]*/g, '')
    .replace(/[A-Za-z0-9_-]{24,}/g, '[token]')
    .replace(/\s+/g, ' ').trim().slice(0, max);
  // "file.js:12:5" from a file address, or from the first line of a stack that points at our own files
  function errWhere(file, line, col, stack) {
    if (!file && stack) {
      const m = String(stack).match(/([\w.-]+\.(?:js|html))(?:\?[^:\s)]*)?:(\d+):(\d+)/);
      if (m) return `${m[1]}:${m[2]}:${m[3]}`;
    }
    const f = String(file || '').split(/[?#]/)[0].split('/').pop();
    return f ? `${errClean(f, 50)}:${line || 0}:${col || 0}` : '';
  }
  // ignore noise that is not our bug: other sites' scripts, browser extensions, lost internet
  const ERR_IGNORE = /^Script error\.?$|ResizeObserver loop|Failed to fetch|NetworkError|Load failed|network connection was lost|chrome-extension|moz-extension|safari-extension|AbortError|The play\(\) request was interrupted|play\(\) failed because the user didn't interact/i;
  function reportError(kind, message, where = '') {
    if (!errOn || errSent >= 5) return;
    const msg = errClean(message, 200);
    if (msg.length < 2 || ERR_IGNORE.test(msg) || /extension:\/\//.test(where)) return;
    const key = kind + '|' + msg + '|' + where;
    if (errSeen.has(key)) return;
    errSeen.add(key); errSent++;
    setTimeout(() => {
      try {
        Promise.resolve(sb.rpc('log_client_error', { p_page: errPage, p_kind: kind, p_message: msg, p_where: errClean(where, 80), p_device: errDevice }))
          .then(() => {}, () => {});
      } catch (e) { /* never let the reporter break the page */ }
    }, 300);
  }
  if (errOn) {
    window.addEventListener('error', e => {
      if (!(e instanceof ErrorEvent)) return;                 // image/sound failed to load: not a code error
      const err = e.error;
      reportError('error', e.message || (err && err.message), errWhere(e.filename, e.lineno, e.colno, err && err.stack));
    });
    window.addEventListener('unhandledrejection', e => {
      const r = e.reason;
      const msg = r && r.message ? (r.name && r.name !== 'Error' ? r.name + ': ' : '') + r.message : String(r);
      reportError('promise', msg, errWhere('', 0, 0, r && r.stack));
    });
  }

  return { cfg, sb, esc, sprite, rpc, getProfile, getPlayer, getGuestProfile, createGuestProfile, clearGuestProfile, cleanError, randomLoginEmail, reportError,
    GUEST_CHARS, GUEST_COLORS, isGuestCharacter, guestBase, guestLookOf, guestLookId, savedGuestLook, setGuestLook };
})();

// "Who is online and where" (js/online_here.js): every page says which page it is on, for the town's 👥 list.
(() => {
  if (window.VALPOnline || document.querySelector('script[src*="online_here.js"]')) return;
  const s = document.createElement('script');
  const me = document.currentScript && document.currentScript.src;
  s.src = me ? new URL('online_here.js?v=20261220a', me).href : 'js/online_here.js?v=20261220a'; s.async = true;
  (document.head || document.documentElement).appendChild(s);
})();

// App mode (js/pwa.js): installable app, faster revisits, "add to home screen" hint in town.
(() => {
  if (window.VALPApp || document.querySelector('script[src*="pwa.js"]')) return;
  const s = document.createElement('script');
  const me = document.currentScript && document.currentScript.src;
  s.src = me ? new URL('pwa.js', me).href : 'js/pwa.js'; s.async = true;
  (document.head || document.documentElement).appendChild(s);
})();

// 🎯 Daily quests (js/quests.js): game pages note "played today"; the town shows the 3 quests in 📋 Today.
(() => {
  if (window.VALPQuests || document.querySelector('script[src*="quests.js"]')) return;
  const s = document.createElement('script');
  const me = document.currentScript && document.currentScript.src;
  s.src = me ? new URL('quests.js?v=20261220b', me).href : 'js/quests.js?v=20261220b'; s.async = true;
  (document.head || document.documentElement).appendChild(s);
})();

// 🙊 Kid-safe word filter (js/word_list.js + js/word_filter.js -> window.VALPFilter): hides bad words, phone numbers, e-mails.
(() => {
  if (window.VALPFilter || document.querySelector('script[src*="word_filter.js"]')) return;
  const me = document.currentScript && document.currentScript.src;
  for (const f of ['word_list.js?v=20261221a', 'word_filter.js?v=20261221a']) {
    const s = document.createElement('script');
    s.src = me ? new URL(f, me).href : 'js/' + f; s.async = false;   // in order: the list first
    (document.head || document.documentElement).appendChild(s);
  }
})();

// 🔤 Font pieces (css/valp.css): the pixel font is split by language and the browser fetches a piece only when HTML text
// needs it. Canvas text does not ask for it, so after the page has loaded we fetch the Korean pieces once (names and
// Korean titles drawn in games then use the pixel font too). Off the start-up path, so the page shows first.
(() => {
  if (!document.fonts || !document.fonts.load) return;
  const go = () => setTimeout(() => {
    for (const w of ['400', '700']) document.fonts.load(w + ' 12px Galmuri11', '가A').catch(() => {});
  }, 800);
  if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
})();
