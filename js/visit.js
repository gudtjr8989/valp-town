// VALP Town - visit counter for the leader page statistics (supabase/leader.sql: visit_ping).
// Sends at most one tiny request per 20 minutes per device. Members are counted by account,
// visitors by a random token kept on this device (no name, no IP, nothing else).
// Silent: if the SQL is not run yet or the network fails, nothing happens.
(function () {
  const TOKEN = 'valp_visit_token', LAST = 'valp_visit_last';
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  function token() {
    let v = ls.get(TOKEN);
    if (!v || !/^[0-9a-f-]{36}$/.test(v)) {
      v = (crypto.randomUUID ? crypto.randomUUID()
        : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16)));
      ls.set(TOKEN, v);
    }
    return v;
  }
  async function ping() {
    try {
      if (!window.VALP || !VALP.sb || !VALP.sb.rpc) return;
      const last = Number(ls.get(LAST)) || 0;
      if (Date.now() - last < 20 * 60 * 1000) return;
      ls.set(LAST, String(Date.now()));
      await VALP.sb.rpc('visit_ping', { p_guest_token: token() });
    } catch (e) { /* ignore */ }
  }
  setTimeout(ping, 4000);
  // a town tab left open all day still counts the next day
  setInterval(ping, 21 * 60 * 1000);
})();
