// VALP Town - badges + best scores saved to the member's account (2026-12-20)
//   Used by me.html (js/me.js). Server side: supabase/badges.sql (records_sync).
//   Members: this device's records are sent, the server merges them with the account (the better record wins,
//   earned badges are never taken away) and sends the merged result back. So a phone and a PC show the same badges.
//   Guests, or before badges.sql is run, or offline: nothing changes, the page uses this device's records only.
//
//   Rules that keep local records safe:
//   - A device record is NEVER made worse. The account only adds records this device lacks, or replaces a plain
//     number / short text record with a better one from another device (same game wrote both, so same format).
//   - Records saved as an object (typing, breaker, omok: {"..."}) are only written when this device has none,
//     because some of them hold counts (omok wins) that must not be replaced.
//   - Only valp_best_* keys are ever written. Other game data (fish book, word stats, ...) is never touched;
//     its badge progress travels as a number per badge (vals) instead.
//   Own key: valp_me_acct  {who, recs, vals, earned, at}  last merged account copy (shown when offline)
window.VALPMeSync = (() => {
  const LOW = new Set(['valp_best_reaction', 'valp_best_reaction_trap', 'valp_best_bingo', 'valp_best_kart', 'valp_best_redlight', 'reaction']);
  const CACHE = 'valp_me_acct';
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };

  // seconds from "41.2s", "1:05", "1:23.4"
  const secs = s => {
    const m = String(s).match(/(\d+):(\d+(?:\.\d+)?)/);
    if (m) return +m[1] * 60 + +m[2];
    const n = String(s).match(/\d+(\.\d+)?/);
    return n ? +n[0] : 0;
  };
  const MEM_RANK = { '🐣': 1, '🐸': 2, '🔥': 3 };
  // One number per record so two devices can be compared (bigger = better, except LOW keys).
  function score(key, raw) {
    if (raw == null) return 0;
    const s = String(raw).trim();
    if (!s || s === 'null' || s === '{}') return 0;
    if (s[0] === '{') {
      let o; try { o = JSON.parse(s); } catch (e) { return 0; }
      if (!o || typeof o !== 'object') return 0;
      if (key === 'valp_best_typing') return +o.spm || 0;
      if (key === 'valp_best_breaker') return +o.score || +o.level || 0;
      if (key === 'valp_best_omok') {   // {easy:[w,l], normal:[w,l], hard:[w,l], online:[w,l]} -> weighted wins
        const w = k => (Array.isArray(o[k]) ? +o[k][0] || 0 : 0);
        return w('hard') * 1e6 + w('online') * 1e4 + w('normal') * 100 + w('easy');
      }
      const first = Object.values(o).find(v => typeof v === 'number' && v > 0);
      return first || 0;
    }
    if (key === 'valp_best_memory') {   // "🔥 41.2s": harder level first, then faster time
      const icon = Object.keys(MEM_RANK).find(i => s.startsWith(i));
      const t = secs(s);
      return icon && t ? MEM_RANK[icon] * 1e5 - Math.min(t, 9999) * 10 : 0;
    }
    if (key === 'valp_best_kart' || key === 'valp_best_redlight') return secs(s);
    const n = s.match(/\d+(\.\d+)?/);
    return n ? +n[0] : 0;
  }
  const better = (key, a, b) => (a > 0) && (!(b > 0) || (LOW.has(key) ? a < b : a > b));
  const isPlain = s => !!s && String(s).trim()[0] !== '{';

  // this device's best records: {key: {v, s}}
  function localRecs() {
    const out = {};
    let n = 0;
    try { n = localStorage.length; } catch (e) { n = 0; }
    for (let i = 0; i < n; i++) {
      const k = localStorage.key(i);
      if (!/^valp_best_[a-z0-9_]{1,30}$/.test(k) || k === 'valp_best_me') continue;
      const s = ls(k), v = score(k, s);
      if (v > 0 && s.length <= 600) out[k] = { v: Math.round(v * 1000) / 1000, s };
    }
    return out;
  }

  // Put account records into this device where they help (see the rules at the top). Returns keys written.
  function writeBack(acct) {
    const wrote = [];
    if (!acct || !acct.recs) return wrote;
    Object.entries(acct.recs).forEach(([k, r]) => {
      if (!/^valp_best_[a-z0-9_]{1,30}$/.test(k) || k === 'valp_best_me' || !r || typeof r.s !== 'string') return;
      const cur = ls(k);
      const curV = score(k, cur);
      if (!(curV > 0)) { if (lsSet(k, r.s)) wrote.push(k); return; }
      if (isPlain(cur) && isPlain(r.s) && better(k, score(k, r.s), curV)) { if (lsSet(k, r.s)) wrote.push(k); }
    });
    return wrote;
  }

  let state = null;   // 'ok' | 'guest' | 'missing' (SQL not run yet) | 'offline'
  let who = null;
  const isMissing = m => /Could not find the function|schema cache|does not exist|PGRST202|404/i.test(String(m || ''));

  function cached() {
    try { const c = JSON.parse(ls(CACHE) || 'null'); return c && who && c.who === who ? c : null; } catch (e) { return null; }
  }

  // vals {badgeId: number} and earned {badgeId: 'YYYY-MM-DD'} come from js/me.js (this device only).
  // Resolves {state, acct}. acct = merged account records (or the last saved copy when offline), null for guests.
  async function sync(vals, earned) {
    const c = window.VALP && VALP.sb;
    if (!c || c.offline) { state = 'offline'; return { state, acct: null }; }
    let prof = null;
    try {
      const s = (await c.auth.getSession()).data.session;
      prof = s ? await VALP.getProfile() : null;
    } catch (e) { prof = null; }
    if (!prof) { state = 'guest'; who = null; return { state, acct: null }; }
    who = String(prof.id || prof.game_name);
    let r;
    try { r = await c.rpc('records_sync', { p_recs: localRecs(), p_vals: vals || {}, p_earned: earned || {} }); }
    catch (e) { r = { error: { message: String(e && e.message || e) } }; }
    if (r.error || !r.data) {
      state = isMissing(r.error && (r.error.message || r.error.code)) ? 'missing' : 'offline';
      return { state, acct: state === 'offline' ? cached() : null };
    }
    state = 'ok';
    const acct = { who, recs: r.data.recs || {}, vals: r.data.vals || {}, earned: r.data.earned || {}, at: r.data.updated_at || '' };
    lsSet(CACHE, JSON.stringify(acct));
    return { state, acct };
  }

  return { sync, writeBack, localRecs, score, better, low: k => LOW.has(k), state: () => state };
})();
