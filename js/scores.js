// VALP Town - online score leaderboards (온라인 점수 순위표), shared by the arcade's solo games.
//
//   VALPScores.show(game, score, anchorEl)   one call on a game's end screen: sends the score and puts a line
//                                            "🏆 오늘 3위 · 전체 12위 [순위표]" right after anchorEl
//                                            ({inside: true}: at the end of anchorEl, for boxes that are refilled).
//   VALPScores.submit(game, score)           -> {today, all, best_today, best_all} or null (offline / SQL not run yet)
//   VALPScores.top(game, 'today' | 'week' | 'lastweek' | 'all')    -> [{rank, name, is_guest, sprite_url, score, mine}] or null
//   VALPScores.leaders([games])              -> {game: {name, is_guest, score}} (all-time #1) or null
//   VALPScores.open(game[, period, {periods}]) opens the top-10 board (today / all-time tabs, or the periods given)
//
// Server: supabase/scores.sql (game_scores table + scores_* functions). Until Harry runs it every call answers null,
// the line says "online ranking is coming", and games keep their own device best (valp_best_<id>) as before.
// Needs js/valp.js (VALP.sb) and js/lang.js. Visitors (not logged in) play too: a nickname + random token on this
// device (localStorage valp_scores_nick / valp_scores_token). Days change at 00:00 UTC (09:00 Korea).
window.VALPScores = (() => {
  const L = window.VALPLang;
  L.add({
    en: {
      'sc.sending': '🏆 Sending your score…', 'sc.rank': '🏆 Today #{d} · All-time #{a}', 'sc.board': 'Ranking',
      'sc.notReady': '🏆 Online ranking is coming soon (your best is saved on this device)', 'sc.offline': '🏆 Offline: your best is saved on this device',
      'sc.title': '🏆 {g} ranking', 'sc.today': 'Today', 'sc.all': 'All-time', 'sc.empty': 'No scores yet. Be the first!',
      'sc.loading': 'Loading…', 'sc.close': 'Close', 'sc.you': 'you', 'sc.guest': 'visitor',
      'sc.nick': 'My name:', 'sc.save': 'Save', 'sc.saved': 'Saved!', 'sc.dayNote': 'A new day starts at 00:00 UTC (09:00 Korea).',
      'sc.err.name': 'That name belongs to a member. Pick another.', 'sc.err.len': 'Names are 2-16 letters.',
      'sc.err.range': 'That score could not be checked, so it stays on this device.', 'sc.err.busy': 'Too many players right now. Try again later.',
      'sc.err': 'Could not send the score.',
      'sc.week': 'This week', 'sc.lastweek': 'Last week', 'sc.waves': '🌊 {w} · {k} KO', 'sc.rankWeek': '🏆 This week #{w}', 'sc.weekNote': 'A new week starts Monday 00:00 UTC (09:00 Korea).'
    },
    ko: {
      'sc.sending': '🏆 점수 올리는 중…', 'sc.rank': '🏆 오늘 {d}위 · 전체 {a}위', 'sc.board': '순위표',
      'sc.notReady': '🏆 온라인 순위표는 곧 열려요 (기록은 이 기기에 저장)', 'sc.offline': '🏆 오프라인: 기록은 이 기기에 저장돼요',
      'sc.title': '🏆 {g} 순위', 'sc.today': '오늘', 'sc.all': '전체', 'sc.empty': '아직 기록이 없어요. 첫 1등이 되어 보세요!',
      'sc.loading': '불러오는 중…', 'sc.close': '닫기', 'sc.you': '나', 'sc.guest': '방문자',
      'sc.nick': '내 이름:', 'sc.save': '저장', 'sc.saved': '저장했어요!', 'sc.dayNote': '하루는 한국 시간 오전 9시(UTC 0시)에 새로 시작해요.',
      'sc.err.name': '연맹원 이름이에요. 다른 이름을 골라 주세요.', 'sc.err.len': '이름은 2~16글자예요.',
      'sc.err.range': '확인할 수 없는 점수라서 이 기기에만 저장했어요.', 'sc.err.busy': '지금 사람이 너무 많아요. 잠시 뒤에 다시 해 주세요.',
      'sc.err': '점수를 보내지 못했어요.',
      'sc.week': '이번 주', 'sc.lastweek': '지난주', 'sc.waves': '🌊 {w} · {k}마리', 'sc.rankWeek': '🏆 이번 주 {w}위', 'sc.weekNote': '매주 월요일 오전 9시(한국, UTC 0시)에 새 주가 시작돼요.'
    },
    vi: {
      'sc.sending': '🏆 Đang gửi điểm…', 'sc.rank': '🏆 Hôm nay #{d} · Mọi lúc #{a}', 'sc.board': 'Bảng xếp hạng',
      'sc.notReady': '🏆 Bảng xếp hạng online sắp có (điểm được lưu trên máy này)', 'sc.offline': '🏆 Ngoại tuyến: điểm được lưu trên máy này',
      'sc.title': '🏆 Xếp hạng {g}', 'sc.today': 'Hôm nay', 'sc.all': 'Mọi lúc', 'sc.empty': 'Chưa có điểm. Hãy là người đầu tiên!',
      'sc.loading': 'Đang tải…', 'sc.close': 'Đóng', 'sc.you': 'bạn', 'sc.guest': 'khách',
      'sc.nick': 'Tên tôi:', 'sc.save': 'Lưu', 'sc.saved': 'Đã lưu!', 'sc.dayNote': 'Ngày mới bắt đầu lúc 00:00 UTC (09:00 Hàn Quốc).',
      'sc.err.name': 'Tên này là của thành viên. Hãy chọn tên khác.', 'sc.err.len': 'Tên dài 2-16 ký tự.',
      'sc.err.range': 'Không kiểm tra được điểm này, nên chỉ lưu trên máy.', 'sc.err.busy': 'Đang quá đông. Thử lại sau nhé.',
      'sc.err': 'Không gửi được điểm.',
      'sc.week': 'Tuần này', 'sc.lastweek': 'Tuần trước', 'sc.waves': '🌊 {w} · hạ {k}', 'sc.rankWeek': '🏆 Tuần này #{w}', 'sc.weekNote': 'Tuần mới bắt đầu thứ Hai 00:00 UTC (09:00 Hàn Quốc).'
    }
  });
  const t = (k, v) => L.t(k, v);

  // board id -> [emoji, English name, Korean name, unit]; unit 'ms' = smaller is better
  const GAMES = {
    jump: ['🐸', 'Fruckee Jump', '프럭키 점프'], flies: ['🪰', 'Fly Catcher', '파리 잡기'], merge: ['🧩', 'VALP Merge', '발프 합치기'],
    breaker: ['🧱', 'Tower Breaker', '타워 브레이커'], balloon: ['🎈', 'Balloon Bunny', '풍선 토끼'], blocks: ['🟦', 'VALP Blocks', '발프 블록'],
    hop: ['🐸', 'Road Hop', '폴짝 건너기'], reaction: ['⚡', 'Reaction Test', '반응속도', 'ms'], reaction_trap: ['⚡', 'Reaction Test (trap)', '반응속도 (함정)', 'ms'],
    typing_ko: ['⌨️', 'Typing Race (Korean)', '타자 레이스 (한글)', 'spm'], typing_en: ['⌨️', 'Typing Race (English)', '타자 레이스 (영어)', 'spm'],
    typing_mix: ['⌨️', 'Typing Race (mixed)', '타자 레이스 (섞어서)', 'spm'],
    fish_derby: ['🎣', 'Weekly Fishing Derby', '주간 낚시 대회', 'fish'],
    run: ['🏃', 'VALP Dash', '발프 질주'],
    defense_week: ['🛡️', 'Defense Weekly Challenge', '디펜스 주간 도전', 'wave']
  };
  // unit 'fish': score = size in mm * 100 + fish number. A page can set VALPScores.fishName = n => 'name' to show the fish.
  const fishText = v => {
    const cm = (Math.floor(v / 100) / 10).toFixed(1) + ' cm', fn = api.fishName && api.fishName(v % 100);
    return fn ? fn + ' ' + cm : cm;
  };
  // which board an arcade card shows
  const CARD_BOARD = { typing: 'typing_ko' };
  const gameName = g => { const r = GAMES[g]; return r ? (L.get() === 'ko' ? r[2] : r[1]) : g; };
  const fmt = (g, v) => {
    const u = GAMES[g] && GAMES[g][3], n = Number(v).toLocaleString();
    if (u === 'fish') return fishText(Number(v));
    if (u === 'wave') return t('sc.waves', { w: Math.floor(v / 1000), k: v % 1000 });   // waves * 1000 + KOs
    return u === 'ms' ? n + 'ms' : u === 'spm' ? (L.get() === 'ko' ? n + '타' : n + ' spm') : n;
  };

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };

  function token() {
    let v = ls.get('valp_scores_token');
    if (!v || !/^[0-9a-f-]{36}$/.test(v)) {
      v = crypto.randomUUID ? crypto.randomUUID()
        : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (crypto.getRandomValues(new Uint8Array(1))[0] & 15).toString(16));
      ls.set('valp_scores_token', v);
    }
    return v;
  }
  function nick() {
    let n = ls.get('valp_scores_nick');
    if (n && n.length >= 2 && n.length <= 16) return n;
    const gp = window.VALP && VALP.getGuestProfile && VALP.getGuestProfile();
    n = gp ? gp.game_name.slice(0, 16) : 'Guest ' + token().slice(0, 4).toUpperCase();
    ls.set('valp_scores_nick', n);
    return n;
  }

  const sb = () => (window.VALP && VALP.sb) || null;
  let state = null;           // null = unknown, 'ok', 'missing' (SQL not run yet), 'offline'
  let member;                 // undefined = not checked yet, null = visitor
  const isMissing = m => /Could not find the function|schema cache|does not exist|PGRST202|404/i.test(String(m || ''));
  const isNet = m => /offline|Failed to fetch|NetworkError|Load failed/i.test(String(m || ''));
  async function call(name, args) {
    const c = sb();
    if (!c || c.offline) { state = 'offline'; return { error: 'offline' }; }
    let r;
    try { r = await c.rpc(name, args); } catch (e) { r = { error: { message: String(e && e.message || e) } }; }
    if (r.error) {
      const m = r.error.message || r.error;
      if (isMissing(m) || isMissing(r.error.code)) state = 'missing';
      else if (isNet(m)) state = 'offline';
      return { error: m };
    }
    state = 'ok';
    return { data: r.data };
  }
  async function isMember() {
    if (member !== undefined) return member;
    try {
      const c = sb();
      const s = c && !c.offline ? (await c.auth.getSession()).data.session : null;
      member = s ? await VALP.getProfile() : null;
    } catch (e) { member = null; }
    return member;
  }

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function submit(game, score) {
    score = Math.round(Number(score));
    if (!GAMES[game] || !Number.isFinite(score) || score <= 0) return null;
    const args = { p_game: game, p_score: score };
    if (!(await isMember())) { args.p_guest_name = nick(); args.p_guest_token = token(); }
    let r = await call('scores_submit', args);
    if (r.error && /Too fast/i.test(r.error)) { await sleep(3200); r = await call('scores_submit', args); }
    if (r.error) return state === 'ok' || state === null ? { error: r.error } : null;
    return r.data;
  }
  async function top(game, period = 'today', limit = 10) {
    const r = await call('scores_top', { p_game: game, p_period: period, p_limit: limit, p_guest_token: token() });
    return r.error ? null : (r.data || []);
  }
  async function leaders(games) {
    const r = await call('scores_leaders', { p_games: games });
    if (r.error) return null;
    const out = {};
    for (const row of r.data || []) out[row.game] = { name: row.name, is_guest: row.is_guest, score: row.score };
    return out;
  }

  // ---------- look ----------
  const css = `
  .vs-line { margin: 8px auto 0; font-size: 14px; line-height: 1.4; color: #ffe27a; text-align: center; max-width: 340px; }
  .vs-line .vs-btn { margin-left: 6px; padding: 4px 10px; border-radius: 999px; border: 2px solid #ffe27a; background: rgba(0,0,0,.25);
    color: #ffe27a; font: inherit; font-weight: 700; cursor: pointer; }
  .vs-line.dim { color: rgba(255,255,255,.75); font-size: 12px; }
  .vs-ov { position: fixed; inset: 0; z-index: 9999; background: rgba(10,14,30,.72); display: flex; align-items: center; justify-content: center; padding: 12px; }
  .vs-box { width: min(380px, 100%); max-height: 92vh; overflow: auto; background: #1d2440; color: #fff; border: 3px solid #ffe27a; border-radius: 14px;
    padding: 14px 14px 12px; font: 15px/1.35 system-ui, sans-serif; box-shadow: 0 10px 40px rgba(0,0,0,.5); }
  .vs-box h3 { margin: 0 0 10px; font-size: 18px; text-align: center; }
  .vs-tabs { display: flex; gap: 6px; margin-bottom: 10px; }
  .vs-tabs button { flex: 1; padding: 7px; border-radius: 10px; border: 2px solid #4b5788; background: #283056; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
  .vs-tabs button.on { background: #ffe27a; color: #1d2440; border-color: #ffe27a; }
  .vs-list { list-style: none; margin: 0; padding: 0; min-height: 120px; }
  .vs-list li { display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 8px; }
  .vs-list li:nth-child(odd) { background: rgba(255,255,255,.05); }
  .vs-list li.me { background: rgba(255,226,122,.22); outline: 2px solid #ffe27a; }
  .vs-list .rk { width: 28px; text-align: center; font-weight: 800; }
  .vs-list .nm { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .vs-list .nm small { opacity: .7; font-size: 11px; margin-left: 4px; }
  .vs-list .sc { font-weight: 800; color: #ffe27a; }
  .vs-list img { width: 24px; height: 24px; image-rendering: pixelated; object-fit: contain; }
  .vs-msg { text-align: center; opacity: .8; padding: 26px 0; }
  .vs-nick { display: flex; gap: 6px; align-items: center; margin-top: 10px; font-size: 13px; flex-wrap: wrap; }
  .vs-nick input { flex: 1; min-width: 100px; padding: 6px 8px; border-radius: 8px; border: 2px solid #4b5788; background: #11162b; color: #fff; font: inherit; }
  .vs-nick button, .vs-close { padding: 6px 12px; border-radius: 8px; border: 0; background: #6cc4e8; color: #11162b; font: inherit; font-weight: 800; cursor: pointer; }
  .vs-note { font-size: 11px; opacity: .65; margin: 8px 0 0; text-align: center; }
  .vs-err { color: #ff9a9a; font-size: 12px; width: 100%; }
  .vs-close { display: block; width: 100%; margin-top: 10px; background: #ffe27a; }`;
  let styled = false;
  function style() { if (styled) return; styled = true; const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); }

  function errText(m) {
    m = String(m || '');
    if (/No board for this game/i.test(m)) return t('sc.notReady');   // new board, scores.sql not re-run yet
    if (/belongs to a member/i.test(m)) return t('sc.err.name');
    if (/2-16/.test(m)) return t('sc.err.len');
    if (/out of range/i.test(m)) return t('sc.err.range');
    if (/Too many/i.test(m)) return t('sc.err.busy');
    return t('sc.err');
  }

  // one line after the end-screen anchor; each new game result replaces it
  const lines = new WeakMap();
  let seq = 0;
  function show(game, score, anchor, opts = {}) {
    if (!anchor || !GAMES[game]) return;
    style();
    let el = lines.get(anchor);
    if (!el || !el.isConnected) {
      el = document.createElement('div'); el.className = 'vs-line';
      if (opts.inside) anchor.appendChild(el); else anchor.insertAdjacentElement('afterend', el);
      lines.set(anchor, el);
      // keep taps on the line from restarting the game underneath
      ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach(ev => el.addEventListener(ev, e => e.stopPropagation()));
    }
    const my = ++seq;
    el.classList.remove('dim'); el.textContent = t('sc.sending');
    const btn = () => `<button type="button" class="vs-btn">${esc(t('sc.board'))}</button>`;
    // opts.week: weekly boards show this week's rank and open on the week tabs
    const wire = () => { const b = el.querySelector('.vs-btn'); if (b) b.onclick = e => { e.stopPropagation(); opts.week ? open(game, 'week', { periods: ['week', 'lastweek'] }) : open(game); }; };
    submit(game, score).then(r => {
      if (my !== seq) return;
      if (r && !r.error) { el.innerHTML = esc(opts.week && r.week ? t('sc.rankWeek', { w: r.week }) : t('sc.rank', { d: r.today, a: r.all })) + btn(); wire(); return; }
      el.classList.add('dim');
      if (r && r.error) { el.innerHTML = esc(errText(r.error)) + btn(); wire(); return; }
      el.textContent = state === 'missing' ? t('sc.notReady') : t('sc.offline');
    });
  }

  // ---------- board ----------
  let ov = null;
  let lastFocus = null;
  function close() { if (ov) { ov.remove(); ov = null; if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) { /* gone */ } } }
  async function open(game, period = 'today', opts = {}) {
    const periods = opts.periods || ['today', 'all'];
    if (!periods.includes(period)) period = periods[0];
    style(); close();
    ov = document.createElement('div'); ov.className = 'vs-ov';
    const g = GAMES[game] || ['🏆'];
    ov.innerHTML = `<div class="vs-box" role="dialog" aria-modal="true" tabindex="-1">
      <h3>${esc(t('sc.title', { g: g[0] + ' ' + gameName(game) }))}</h3>
      <div class="vs-tabs">${periods.map(p => `<button type="button" data-p="${p}">${esc(t('sc.' + p))}</button>`).join('')}</div>
      <ol class="vs-list"></ol><div class="vs-foot"></div>
      <p class="vs-note">${esc(t(periods.some(p => /week/.test(p)) ? 'sc.weekNote' : 'sc.dayNote'))}</p>
      <button type="button" class="vs-close">${esc(t('sc.close'))}</button></div>`;
    document.body.appendChild(ov);
    // the game underneath must not react to taps or keys while the board is open
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'click', 'keyup'].forEach(ev => ov.addEventListener(ev, e => e.stopPropagation()));
    ov.addEventListener('keydown', e => { if (e.key === 'Escape') close(); e.stopPropagation(); });
    lastFocus = document.activeElement;
    ov.querySelector('.vs-box').focus({ preventScroll: true });
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    ov.querySelector('.vs-close').onclick = close;
    const list = ov.querySelector('.vs-list'), tabs = ov.querySelectorAll('.vs-tabs button');
    let cur = period;
    async function load(p) {
      cur = p;
      tabs.forEach(b => b.classList.toggle('on', b.dataset.p === p));
      list.innerHTML = `<li class="vs-msg">${esc(t('sc.loading'))}</li>`;
      const rows = await top(game, p);
      if (!ov || cur !== p) return;
      if (!rows) { list.innerHTML = `<li class="vs-msg">${esc(state === 'missing' ? t('sc.notReady') : t('sc.offline'))}</li>`; return; }
      if (!rows.length) { list.innerHTML = `<li class="vs-msg">${esc(t('sc.empty'))}</li>`; return; }
      const medal = r => r === 1 ? '🥇' : r === 2 ? '🥈' : r === 3 ? '🥉' : r;
      list.innerHTML = rows.map(r => `<li class="${r.mine ? 'me' : ''}"><span class="rk">${medal(r.rank)}</span>
        ${r.sprite_url ? `<img src="${esc(r.sprite_url)}" alt="">` : `<span>${r.is_guest ? '🧳' : '🙂'}</span>`}
        <span class="nm">${esc(window.VALPFilter ? VALPFilter.clean(r.name) : r.name)}${r.mine ? `<small>(${esc(t('sc.you'))})</small>` : r.is_guest ? `<small>${esc(t('sc.guest'))}</small>` : ''}</span>
        <span class="sc">${esc(fmt(game, r.score))}</span></li>`).join('');
    }
    tabs.forEach(b => { b.onclick = () => load(b.dataset.p); });
    load(period);
    // visitors can choose the name shown on the board
    if (!(await isMember()) && ov && state !== 'missing' && state !== 'offline') {
      const foot = ov.querySelector('.vs-foot');
      foot.innerHTML = `<div class="vs-nick"><span>${esc(t('sc.nick'))}</span><input maxlength="16" value="${esc(nick())}"><button type="button">${esc(t('sc.save'))}</button><span class="vs-err"></span></div>`;
      const inp = foot.querySelector('input'), err = foot.querySelector('.vs-err');
      foot.querySelector('button').onclick = async () => {
        let v = inp.value.replace(/\s+/g, ' ').trim();
        if (window.VALPFilter) v = VALPFilter.clean(v);   // 🙊 word filter
        if (v.length < 2 || v.length > 16) { err.textContent = t('sc.err.len'); return; }
        const r = await call('scores_rename', { p_guest_name: v, p_guest_token: token() });
        if (r.error) { err.textContent = errText(r.error); return; }
        ls.set('valp_scores_nick', v); err.textContent = t('sc.saved'); load(cur);
      };
    }
  }

  const api = { show, submit, top, leaders, open, close, games: Object.keys(GAMES), CARD_BOARD, fmt, gameName, fishName: null, get state() { return state; } };
  return api;
})();
