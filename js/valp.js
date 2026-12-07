// Shared helpers for VALP Town pages.
window.VALP = (() => {
  const cfg = window.VALP_CONFIG;
  const GUEST_PROFILE_KEY = 'valpGuestProfile';
  const guestCharacterIds = new Set(['guest_boy', 'guest_girl']);
  const sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey, {
    realtime: { params: { eventsPerSecond: 40 } }   // live games send many small updates
  });

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Pixel sprite <img>, or a "?" box when the member has no character yet
  function sprite(url, size = 96, alt = '') {
    if (!url) return `<div class="sprite empty" style="width:${size}px;height:${size}px">?</div>`;
    return `<img class="sprite" src="${esc(url)}" width="${size}" height="${size}" alt="${esc(alt)}"
              onerror="this.outerHTML='<div class=&quot;sprite empty&quot; style=&quot;width:${size}px;height:${size}px&quot;>?</div>'">`;
  }

  function cleanError(message) {
    const m = String(message || 'Something went wrong');
    if (/duplicate key.*game_name/i.test(m)) return 'A member with that name already exists.';
    if (/duplicate key.*character/i.test(m)) return 'That character already belongs to another member.';
    if (/Failed to fetch|NetworkError/i.test(m)) return 'Cannot reach the server. Check your internet connection.';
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
