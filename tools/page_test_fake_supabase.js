// TEST ONLY (tools/page_test.mjs). Never loaded by the real site.
// A stand-in for supabase-js so pages can be opened in a headless browser without the real server.
//  - realtime broadcast + presence work inside the page (BroadcastChannel)
//  - window.__VALP_TEST_ROLE = 'guest' (default): nobody is signed in, every server call answers "offline"
//  - 'member' / 'leader': a signed-in member "Tester"; get_my_profile and get_residents answer,
//    other server calls answer "function does not exist" (like SQL that was not run yet)
window.supabase = { createClient() {
  const role = window.__VALP_TEST_ROLE || 'guest';
  const signedIn = role === 'member' || role === 'leader';
  const user = { id: '00000000-0000-4000-8000-000000000001', email: 'tester@users.valp.town' };
  const session = signedIn ? { user, access_token: 'test', refresh_token: 'test', expires_at: 9999999999 } : null;
  const me = { id: '00000000-0000-4000-8000-0000000000aa', game_name: 'Tester', character_id: 'fruckee',
    sprite_url: 'images/character/fruckee_pixel.png', bio: 'test bio', role };
  const residents = [
    { game_name: 'Tester', character_id: 'fruckee', sprite_url: 'images/character/fruckee_pixel.png', verified: true, honorary: false, home_with: null },
    { game_name: 'Friend', character_id: 'blue_rabbit', sprite_url: null, verified: true, honorary: false, home_with: null }
  ];
  const ANSWERS = signedIn ? { get_my_profile: [me], get_residents: residents, get_member_bios: [{ game_name: 'Tester', bio: 'test bio' }] }
                           : { get_residents: residents };
  const off = { message: signedIn ? 'function does not exist' : 'offline', code: signedIn ? 'PGRST202' : '' };
  const answer = (data, error) => ({ data, error });
  const q = { select() { return q; }, eq() { return q; }, neq() { return q; }, order() { return q; }, limit() { return q; },
    in() { return q; }, gte() { return q; }, lte() { return q; }, range() { return q; }, insert() { return q; }, update() { return q; },
    upsert() { return q; }, delete() { return q; },
    maybeSingle: async () => answer(null, off), single: async () => answer(null, off),
    then(ok, bad) { return Promise.resolve(answer(null, off)).then(ok, bad); } };
  const listeners = [];
  return {
    auth: {
      getSession: async () => ({ data: { session }, error: null }),
      getUser: async () => ({ data: { user: signedIn ? user : null }, error: null }),
      onAuthStateChange(fn) { listeners.push(fn); return { data: { subscription: { unsubscribe() {} } } }; },
      signInWithPassword: async () => answer(null, off), signUp: async () => answer(null, off),
      signOut: async () => ({ error: null }), updateUser: async () => answer(null, off),
      refreshSession: async () => ({ data: { session }, error: null })
    },
    rpc: async (name) => name in ANSWERS ? answer(JSON.parse(JSON.stringify(ANSWERS[name])), null) : answer(null, off),
    from() { return q; },
    channel(name, opts) {
      const key = (opts && opts.config && opts.config.presence && opts.config.presence.key) || Math.random().toString(36);
      const selfB = !(opts && opts.config && opts.config.broadcast && opts.config.broadcast.self === false);
      const bc = new BroadcastChannel('fake-' + name);
      const handlers = []; const state = {}; let mine = null;
      const fire = (type, filter, arg) => handlers.filter(h => h.type === type && (!filter || h.filter.event === filter)).forEach(h => h.fn(arg));
      const sync = () => fire('presence', 'sync');
      bc.onmessage = ({ data: m }) => {
        if (m.k === 'b') fire('broadcast', m.event, { payload: m.payload });
        else if (m.k === 'track') { const isNew = !state[m.key]; state[m.key] = [m.meta]; sync(); if (isNew && mine) bc.postMessage({ k: 'track', key, meta: mine }); }
        else if (m.k === 'leave') { delete state[m.key]; sync(); }
        else if (m.k === 'hello' && mine) bc.postMessage({ k: 'track', key, meta: mine });
      };
      const ch = {
        on(type, filter, fn) { handlers.push({ type, filter: filter || {}, fn }); return ch; },
        subscribe(cb) { setTimeout(() => { bc.postMessage({ k: 'hello' }); cb && cb('SUBSCRIBED'); }, 50); return ch; },
        async track(meta) { mine = meta; state[key] = [meta]; bc.postMessage({ k: 'track', key, meta }); sync(); return 'ok'; },
        async untrack() { mine = null; delete state[key]; bc.postMessage({ k: 'leave', key }); return 'ok'; },
        async send(m) { bc.postMessage({ k: 'b', event: m.event, payload: m.payload }); if (selfB) fire('broadcast', m.event, { payload: m.payload }); return 'ok'; },
        async unsubscribe() { try { bc.close(); } catch (e) {} return 'ok'; },
        presenceState() { return JSON.parse(JSON.stringify(state)); },
        _close() { try { bc.close(); } catch (e) {} }
      };
      return ch;
    },
    removeChannel: async (ch) => { try { ch._close(); } catch (e) {} return 'ok'; },
    removeAllChannels: async () => []
  };
} };
