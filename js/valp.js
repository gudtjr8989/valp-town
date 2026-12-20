// Shared helpers for VALP Town pages.
window.VALP = (() => {
  const cfg = window.VALP_CONFIG;
  const GUEST_PROFILE_KEY = 'valpGuestProfile';
  const guestCharacterIds = new Set(['guest_boy', 'guest_girl']);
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

  return { cfg, sb, esc, sprite, rpc, getProfile, getPlayer, getGuestProfile, createGuestProfile, clearGuestProfile, cleanError, randomLoginEmail };
})();
