// VALP Town - 🏆 Game of the Week (2026-12-21)
//
//   One arcade game with an online score board is "the game of the week". It changes by itself every
//   Monday 00:00 UTC (09:00 Korea), the same moment the score boards start a new week (supabase/scores.sql
//   scores_top(game, 'week' | 'lastweek')). Everyone sees the same game: it comes from the week number,
//   not from a server, so there is NO new SQL.
//   The top 3 of last week's game (that week's board) get a medal for the town wardrobe (js/town_wear.js):
//     #1 🥇 gold medal, #2 or better 🥈 silver, #3 or better 🥉 bronze. Cosmetic only, kept for good.
//   Shown in: arcade.html home tab (js/arcade.js, big card + top 3) and the town event banner (js/town_events.js)
//   when no real event is close. The reward is checked once per week on either page.
//
//   To change the line-up: edit ROT (only games that have a board in js/scores.js GAMES, and whose board fits
//   everyone: typing is Korean-only, so it is left out). Past weeks keep their winners (the check uses the
//   week's own game).
//   Keys: valp_gotw_best (best rank ever won, 1-3), valp_gotw_wins (JSON [{w: 'YYYY-MM-DD', g: id, r: rank}]),
//         valp_gotw_checked (Monday date of the last week whose result was read), valp_gotw_toast (week of the last toast).
//   Test: ?gotwclock=2026-12-29T10:00:00Z pretends a time; ?gotwtest=2 pretends you were #2 last week (this device only).
window.VALPGotw = (() => {
  const WEEK = 7 * 864e5;
  const FIRST = Date.UTC(2026, 11, 21);            // Monday 2026-12-21: the first game of the week (no rewards before it)
  // [arcade id, score board, page, emoji, en, ko, vi]
  const POOL = {
    blocks:   ['blocks', 'blocks.html', '🟦', 'VALP Blocks', '발프 블록', 'Khối VALP'],
    jump:     ['jump', 'jump.html', '🐸', 'Fruckee Jump', '프럭키 점프', 'Fruckee Nhảy'],
    balloon:  ['balloon', 'balloon.html', '🎈', 'Balloon Bunny', '풍선 토끼', 'Thỏ bóng bay'],
    merge:    ['merge', 'merge.html', '🧩', 'VALP Merge', '발프 합치기', 'VALP Gộp'],
    run:      ['run', 'run.html', '🏃', 'VALP Dash', '발프 질주', 'VALP Chạy Nhanh'],
    flies:    ['flies', 'flies.html', '🪰', 'Fly Catcher', '파리 잡기', 'Bắt ruồi'],
    hop:      ['hop', 'hop.html', '🐸', 'Road Hop', '폴짝 건너기', 'Nhảy qua đường'],
    breaker:  ['breaker', 'breaker.html', '🧱', 'Tower Breaker', '타워 브레이커', 'Phá tháp'],
    reaction: ['reaction', 'reaction.html', '⚡', 'Reaction Test', '반응속도', 'Thử phản xạ']
  };
  // the order the games take turns in (puzzle / action / reflex mixed so two similar games never follow each other)
  const ROT = ['blocks', 'jump', 'balloon', 'merge', 'run', 'flies', 'breaker', 'hop', 'reaction'];
  const MEDAL = { 1: '🥇', 2: '🥈', 3: '🥉' };

  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const Q = (() => { try { return new URLSearchParams(location.search); } catch (e) { return new URLSearchParams(); } })();
  const offset = (() => { const v = Q.get('gotwclock'), t = v ? Date.parse(v) : NaN; return isFinite(t) ? t - Date.now() : 0; })();
  const now = () => Date.now() + offset;

  const lang = () => (window.VALPLang && VALPLang.get && VALPLang.get()) || 'en';
  const TX = {
    title:  { en: '🏆 Game of the Week', ko: '🏆 이번 주 게임', vi: '🏆 Trò chơi của tuần' },
    left:   { en: 'ends in {d}', ko: '{d} 남음', vi: 'còn {d}' },
    reward: { en: 'This week\'s top 3 win a medal for the town wardrobe 🥇🥈🥉', ko: '이번 주 1~3위는 마을 옷장에 메달을 받아요 🥇🥈🥉', vi: 'Top 3 tuần này nhận huy chương cho tủ đồ thị trấn 🥇🥈🥉' },
    play:   { en: 'Play ▶', ko: '도전 ▶', vi: 'Chơi ▶' },
    board:  { en: 'Ranking', ko: '순위표', vi: 'Xếp hạng' },
    top:    { en: 'This week\'s top 3', ko: '이번 주 1~3위', vi: 'Top 3 tuần này' },
    empty:  { en: 'No scores yet this week. The first score is #1!', ko: '이번 주 기록이 아직 없어요. 첫 기록이 바로 1등!', vi: 'Tuần này chưa có điểm. Điểm đầu tiên là #1!' },
    off:    { en: 'Ranking could not load (offline?)', ko: '순위를 불러오지 못했어요 (오프라인?)', vi: 'Không tải được xếp hạng (ngoại tuyến?)' },
    banner: { en: '🏆 Game of the week: {g} · {d} left', ko: '🏆 이번 주 게임: {g} · {d} 남음', vi: '🏆 Trò của tuần: {g} · còn {d}' },
    won:    { en: '🎉 Last week you were #{r} in {g}! {m} is in your wardrobe 👒', ko: '🎉 지난주 {g} {r}위! 옷장에 {m} 메달이 들어왔어요 👒', vi: '🎉 Tuần trước bạn hạng {r} ở {g}! {m} đã vào tủ đồ 👒' },
    next:   { en: 'Next week: {g}', ko: '다음 주: {g}', vi: 'Tuần sau: {g}' },
    you:    { en: 'you', ko: '나', vi: 'bạn' },
    d: { en: '{n}d', ko: '{n}일', vi: '{n} ngày' }, h: { en: '{n}h', ko: '{n}시간', vi: '{n} giờ' }, m: { en: '{n}m', ko: '{n}분', vi: '{n} phút' }
  };
  const L = (k, v = {}) => { const o = TX[k] || {}; let s = o[lang()] || o.en || k; for (const n in v) s = s.split('{' + n + '}').join(v[n]); return s; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Monday 00:00 UTC of the week that holds time t
  function weekStart(t) {
    const d = new Date(t), day = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    return day - ((d.getUTCDay() + 6) % 7) * 864e5;
  }
  const iso = ms => new Date(ms).toISOString().slice(0, 10);
  function gameAt(start) {
    const i = Math.round((start - FIRST) / WEEK), id = ROT[((i % ROT.length) + ROT.length) % ROT.length], p = POOL[id];
    return { id, board: p[0], page: p[1], emoji: p[2], en: p[3], ko: p[4], vi: p[5], start, end: start + WEEK, week: iso(start) };
  }
  const current = () => gameAt(weekStart(now()));
  const previous = () => gameAt(weekStart(now()) - WEEK);
  const next = () => gameAt(weekStart(now()) + WEEK);
  const nameOf = g => g ? (lang() === 'ko' ? g.ko : lang() === 'vi' ? g.vi : g.en) : '';
  function dur(ms) {
    const m = Math.max(0, Math.floor(ms / 6e4)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
    if (d) return L('d', { n: d }) + ' ' + L('h', { n: h });
    if (h) return L('h', { n: h }) + ' ' + L('m', { n: m % 60 });
    return L('m', { n: Math.max(1, m) });
  }
  const left = () => dur(current().end - now());
  const fmt = (board, v) => window.VALPScores && VALPScores.fmt ? VALPScores.fmt(board, v) : Number(v).toLocaleString();

  // top list of a board: through js/scores.js when the page has it, else straight to the same RPC
  async function top(board, period, n = 3) {
    if (window.VALPScores && VALPScores.top) return VALPScores.top(board, period, n);
    const c = window.VALP && VALP.sb;
    if (!c || c.offline) return null;
    const tok = ls.get('valp_scores_token');
    try {
      const { data, error } = await c.rpc('scores_top', { p_game: board, p_period: period, p_limit: n, p_guest_token: tok && /^[0-9a-f-]{36}$/i.test(tok) ? tok : null });
      return error ? null : (data || []);
    } catch (e) { return null; }
  }
  // the cached top 3 of this week (one request per page view, refreshed after 2 minutes)
  let topCache = null;
  async function thisWeekTop() {
    const g = current();
    if (topCache && topCache.week === g.week && Date.now() - topCache.at < 120e3) return topCache.rows;
    const rows = await top(g.board, 'week', 3);
    if (rows) topCache = { week: g.week, at: Date.now(), rows };
    return rows;
  }

  // ---------- rewards ----------
  const best = () => { const n = +ls.get('valp_gotw_best'); return n >= 1 && n <= 3 ? n : 0; };
  const wins = () => { try { const a = JSON.parse(ls.get('valp_gotw_wins') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const WEAR = { 1: 'gold', 2: 'silver', 3: 'bronze' };   // wardrobe ids (js/town_wear.js)
  function grant(g, rank) {
    if (!(rank >= 1 && rank <= 3)) return null;
    const b = best();
    if (!b || rank < b) ls.set('valp_gotw_best', String(rank));
    const w = wins().filter(x => x && x.w !== g.week);
    w.unshift({ w: g.week, g: g.id, r: rank });
    ls.set('valp_gotw_wins', JSON.stringify(w.slice(0, 20)));
    // medals up to the rank: #1 gets all three
    try { if (window.VALPWear && VALPWear.give) for (let r = 3; r >= rank; r--) VALPWear.give(WEAR[r]); } catch (e) { /* no wardrobe on this page */ }
    return { game: g, rank, medal: MEDAL[rank] };
  }
  // Looks at last week's board once per week. Answers {game, rank, medal, fresh} when you were in the top 3.
  let checking = null;
  function checkReward() {
    if (checking) return checking;
    checking = (async () => {
      const g = previous();
      if (g.start < FIRST) return null;
      const fake = +Q.get('gotwtest');
      if (fake >= 1 && fake <= 3) {
        const r = grant(g, fake);
        return r && Object.assign(r, { fresh: ls.get('valp_gotw_toast') !== g.week + 't' });
      }
      const done = wins().find(x => x && x.w === g.week);
      if (ls.get('valp_gotw_checked') === g.week) return done ? { game: g, rank: done.r, medal: MEDAL[done.r], fresh: ls.get('valp_gotw_toast') !== g.week } : null;
      const rows = await top(g.board, 'lastweek', 3);
      if (!rows) return null;                     // offline or no board yet: try again next visit
      ls.set('valp_gotw_checked', g.week);
      const mine = rows.find(r => r && r.mine && r.rank <= 3);
      const r = mine ? grant(g, Number(mine.rank)) : null;
      return r && Object.assign(r, { fresh: ls.get('valp_gotw_toast') !== g.week });
    })();
    return checking;
  }
  // a reward line was shown to the player: do not pop it again (town toast)
  const toastShown = r => { if (r && r.game) ls.set('valp_gotw_toast', r.game.week + (Q.get('gotwtest') ? 't' : '')); };
  const wonText = r => L('won', { r: r.rank, g: r.game.emoji + ' ' + nameOf(r.game), m: r.medal });

  // the top-3 rows as html (shared by the arcade card and the town banner card)
  function rowsHtml(rows, board) {
    if (!rows) return `<li class="gw-msg">${esc(L('off'))}</li>`;
    if (!rows.length) return `<li class="gw-msg">${esc(L('empty'))}</li>`;
    return rows.slice(0, 3).map(r => `<li class="${r.mine ? 'me' : ''}"><b>${MEDAL[r.rank] || r.rank}</b>`
      + `<span class="n">${esc(r.name)}${r.mine ? ` <small>(${esc(L('you'))})</small>` : ''}</span><span class="s">${esc(fmt(board, r.score))}</span></li>`).join('');
  }

  return { current, previous, next, weekStart, nameOf, left, dur, now, top, thisWeekTop, checkReward, toastShown, wonText, rowsHtml,
    L, best, wins, MEDAL, WEAR, ROT, POOL, FIRST };
})();
