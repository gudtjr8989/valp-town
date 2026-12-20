// VALP Town - leader page v2 (leader.html): tabs, daily statistics, member activity,
// and moderation of guestbook / town chat / letters / online scores.
// Server side: supabase/leader.sql (stats), guestbook.sql, chat.sql, scores.sql, letters.sql.
// Every part works on its own: a part whose SQL is not run yet shows a short note instead.
window.VALPLeaderAdmin = (function () {
  const L = window.VALPLang;
  const { esc, sprite, rpc } = window.VALP;
  const $ = id => document.getElementById(id);
  const tr = (k, v) => L.t(k, v);
  const isKo = () => L.get() === 'ko';

  L.add({
    en: {
      'la.tabStats': '📊 Stats', 'la.tabMod': '🛡️ Moderation', 'la.tabPeople': '👥 Members', 'la.tabTown': '🎒 Resources & feedback', 'la.tabMore': '🛠️ More (errors…)',
      'la.stats': '📊 Daily statistics', 'la.statsHint': 'A day starts at 09:00 Korea time (00:00 UTC), the same as stamps. Visits count each person once a day.',
      'la.days': '{n} days', 'la.today': 'Today', 'la.vsYday': 'yesterday {n}',
      'la.cMembers': 'Members visited', 'la.cGuests': 'Visitors', 'la.cHits': 'Page opens', 'la.cStamps': 'Stamps', 'la.cPlays': 'Game plays',
      'la.cGuestbook': 'Guestbook notes', 'la.cChat': 'Chat messages', 'la.cLetters': 'Letters',
      'la.chartTitle': 'Who came each day', 'la.legendM': 'members', 'la.legendG': 'visitors',
      'la.thDay': 'Day', 'la.topGames': '🎮 Most played (last 7 days)', 'la.noGames': 'No online scores yet.', 'la.players': '{n} players',
      'la.act': '👣 Member activity', 'la.actHint': 'Last visit and how many days each member came. Use it to say hello to people who have been away.',
      'la.fAll': 'All', 'la.fAway': 'Away 7+ days', 'la.fNever': 'Never came', 'la.fNoSign': 'Not signed up',
      'la.thLast': 'Last visit', 'la.th7': '7 days', 'la.th30': '30 days', 'la.thStamps': 'Stamps',
      'la.never': 'not yet', 'la.todayW': 'today', 'la.daysAgo': '{n} days ago', 'la.active7': '{a} of {b} members came in the last 7 days',
      'la.notSigned': 'not signed up',
      'la.needSql': 'Statistics start after the leader runs <b>supabase/leader.sql</b> once (guide: project files leader/HOW_TO_RUN_SQL.md). Counting starts from that moment.',
      'la.notReady': 'Not set up yet ({what}).',
      'la.gb': '📖 Guestbook', 'la.gbHint': 'Newest first. 🗑️ removes a note for everyone.', 'la.more': 'Load more', 'la.filter': 'Search…',
      'la.visitor': 'visitor', 'la.del': 'Delete', 'la.delAsk': 'Delete this?\n\n"{t}"', 'la.deleted': 'Deleted.', 'la.empty': 'Nothing here.',
      'la.chat': '💬 Town chat (last 3 days)', 'la.chatHint': 'Town chat keeps messages for 3 days. Remove anything rude.',
      'la.letters': '✉️ Letters', 'la.lettersHint': 'Letters are private. You only see a letter\'s text when someone reports it.',
      'la.lTotal': 'Letters sent', 'la.lToday': 'Today', 'la.lReports': 'Open reports', 'la.lBlocks': 'Blocks',
      'la.lFrom': '{a} → {b}', 'la.lReason': 'Reason', 'la.lBy': 'reported by {n}', 'la.lRemove': 'Remove letter', 'la.lKeep': 'Keep (dismiss)',
      'la.lNoReports': 'No open reports. 👍',
      'la.scores': '🏆 Online scores', 'la.scoresHint': 'If a score looks cheated, 🗑️ removes every score of that name in that game.',
      'la.pToday': 'Today', 'la.pAll': 'All time', 'la.scDelAsk': 'Remove ALL scores of {n} in {g}?',
      'la.scRemoved': 'Removed {n} rows.', 'la.reload': 'Reload'
    },
    ko: {
      'la.tabStats': '📊 통계', 'la.tabMod': '🛡️ 관리', 'la.tabPeople': '👥 멤버', 'la.tabTown': '🎒 자원·의견', 'la.tabMore': '🛠️ 기타 (오류…)',
      'la.stats': '📊 일별 통계', 'la.statsHint': '하루는 한국 시간 오전 9시(UTC 0시)에 시작해요 (도장과 같아요). 방문은 하루에 한 사람을 한 번만 세요.',
      'la.days': '{n}일', 'la.today': '오늘', 'la.vsYday': '어제 {n}',
      'la.cMembers': '방문한 멤버', 'la.cGuests': '손님', 'la.cHits': '페이지 열기', 'la.cStamps': '도장', 'la.cPlays': '게임 판수',
      'la.cGuestbook': '방명록', 'la.cChat': '채팅', 'la.cLetters': '편지',
      'la.chartTitle': '날마다 온 사람', 'la.legendM': '멤버', 'la.legendG': '손님',
      'la.thDay': '날짜', 'la.topGames': '🎮 많이 한 게임 (최근 7일)', 'la.noGames': '아직 온라인 점수가 없어요.', 'la.players': '{n}명',
      'la.act': '👣 멤버 활동', 'la.actHint': '멤버마다 마지막 방문과 온 날 수예요. 한동안 안 온 멤버에게 인사할 때 쓰세요.',
      'la.fAll': '전체', 'la.fAway': '7일 이상 안 옴', 'la.fNever': '한 번도 안 옴', 'la.fNoSign': '가입 안 함',
      'la.thLast': '마지막 방문', 'la.th7': '7일', 'la.th30': '30일', 'la.thStamps': '도장',
      'la.never': '아직 없음', 'la.todayW': '오늘', 'la.daysAgo': '{n}일 전', 'la.active7': '최근 7일 동안 멤버 {b}명 중 {a}명이 왔어요',
      'la.notSigned': '가입 전',
      'la.needSql': '리더가 <b>supabase/leader.sql</b>을 한 번 실행하면 통계가 시작돼요 (안내: 프로젝트 파일 leader/HOW_TO_RUN_SQL.md). 그때부터 세기 시작해요.',
      'la.notReady': '아직 준비 안 됨 ({what}).',
      'la.gb': '📖 방명록', 'la.gbHint': '최신 글이 먼저 나와요. 🗑️를 누르면 모두에게서 지워져요.', 'la.more': '더 보기', 'la.filter': '검색…',
      'la.visitor': '손님', 'la.del': '삭제', 'la.delAsk': '이 글을 지울까요?\n\n"{t}"', 'la.deleted': '지웠어요.', 'la.empty': '아무것도 없어요.',
      'la.chat': '💬 마을 채팅 (최근 3일)', 'la.chatHint': '마을 채팅은 3일 동안만 남아요. 무례한 말은 지워 주세요.',
      'la.letters': '✉️ 편지', 'la.lettersHint': '편지는 비밀이에요. 누군가 신고한 편지만 내용이 보여요.',
      'la.lTotal': '보낸 편지', 'la.lToday': '오늘', 'la.lReports': '처리 안 한 신고', 'la.lBlocks': '차단',
      'la.lFrom': '{a} → {b}', 'la.lReason': '이유', 'la.lBy': '신고: {n}', 'la.lRemove': '편지 지우기', 'la.lKeep': '그대로 두기',
      'la.lNoReports': '처리할 신고가 없어요. 👍',
      'la.scores': '🏆 온라인 점수', 'la.scoresHint': '점수가 조작된 것 같으면 🗑️로 그 게임에서 그 이름의 점수를 모두 지워요.',
      'la.pToday': '오늘', 'la.pAll': '전체', 'la.scDelAsk': '{g}에서 {n}의 점수를 모두 지울까요?',
      'la.scRemoved': '{n}줄을 지웠어요.', 'la.reload': '새로고침'
    }
  });

  // ---------- helpers ----------
  const missing = e => /could not find the function|schema cache|does not exist|PGRST202|42883|404/i.test(String(e && e.message || e));
  const num = n => Number(n || 0).toLocaleString();
  const when = t => { try { return new Date(t).toLocaleString(isKo() ? 'ko-KR' : undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch (e) { return String(t); } };
  const dayLabel = d => { const [, m, dd] = String(d).split('-'); return `${Number(m)}/${Number(dd)}`; };
  const todayUtc = () => new Date().toISOString().slice(0, 10);
  const daysSince = d => Math.round((Date.parse(todayUtc()) - Date.parse(d)) / 86400000);
  function note(el, html, kind = 'info') { el.innerHTML = `<p class="msg ${kind}">${html}</p>`; }

  function injectStyle() {
    if ($('laStyle')) return;
    const s = document.createElement('style'); s.id = 'laStyle';
    s.textContent = `
      .laTabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px;position:sticky;top:0;z-index:5;padding:8px 0;background:var(--bg)}
      .laTabs button{border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;padding:7px 12px;border-radius:10px;cursor:pointer}
      .laTabs button.on{background:var(--gold);color:#222;font-weight:bold}
      .laCards{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:8px;margin:10px 0}
      .laCard{background:var(--card2);border:2px solid var(--line);border-radius:10px;padding:8px 10px}
      .laCard b{display:block;font-size:24px;color:var(--gold)} .laCard small{color:var(--muted)}
      .laCard .up{color:#7ee08f} .laCard .down{color:#ff8a7a}
      .laRow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}
      .laRow .on{outline:2px solid var(--gold)}
      .laChart{width:100%;height:auto;display:block;background:var(--card2);border-radius:10px;border:2px solid var(--line)}
      .laLegend{font-size:13px;color:var(--muted)} .laLegend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin:0 4px 0 10px}
      .laScroll{overflow-x:auto} .laScroll table{min-width:560px}
      .laTable td,.laTable th{padding:5px 6px;text-align:right;white-space:nowrap} .laTable td:first-child,.laTable th:first-child{text-align:left}
      .laHeat{border-radius:4px;padding:1px 6px}
      .laBar{height:10px;background:var(--green);border-radius:4px;min-width:2px}
      .laGames div{display:grid;grid-template-columns:150px 1fr 90px;gap:8px;align-items:center;margin:4px 0;font-size:14px}
      .laList{list-style:none;margin:8px 0 0;padding:0;max-height:520px;overflow:auto}
      .laList li{display:flex;gap:10px;align-items:flex-start;padding:8px;border-bottom:1px solid var(--line)}
      .laList li .t{flex:1;min-width:0;word-break:break-word} .laList li small{color:var(--muted)}
      .laAway td{color:#ffb4a8}
      .laLetter{background:var(--card2);border:2px solid var(--line);border-radius:10px;padding:10px;margin:8px 0}
      .laLetter q{display:block;margin:6px 0;white-space:pre-wrap}
      .laMod{display:grid;grid-template-columns:1fr 1fr;gap:14px} @media (max-width:820px){.laMod{grid-template-columns:1fr}}
      input.laFilter{max-width:220px;margin:0}`;
    document.head.appendChild(s);
  }

  // ---------- tabs ----------
  const TABS = [['stats', 'la.tabStats'], ['mod', 'la.tabMod'], ['people', 'la.tabPeople'], ['town', 'la.tabTown'], ['more', 'la.tabMore']];
  let curTab = null;
  function tabOf(sec) { return sec.dataset.tab || 'more'; }
  function buildTabs(app) {
    let bar = $('laTabs');
    if (!bar) { bar = document.createElement('nav'); bar.id = 'laTabs'; bar.className = 'laTabs'; app.prepend(bar); }
    const secs = [...app.children].filter(x => x !== bar && x.tagName === 'SECTION');
    const used = new Set(secs.map(tabOf));
    bar.innerHTML = TABS.filter(([id]) => used.has(id))
      .map(([id, k]) => `<button type="button" data-tab="${id}">${esc(tr(k))}</button>`).join('');
    bar.onclick = e => { const b = e.target.closest('button[data-tab]'); if (b) show(b.dataset.tab); };
    let want = curTab || (location.hash || '').slice(1);
    if (!used.has(want)) { try { want = localStorage.getItem('valp_leader_tab'); } catch (e) { want = null; } }
    if (!used.has(want)) want = 'stats';
    show(want);
  }
  function show(id) {
    curTab = id;
    try { localStorage.setItem('valp_leader_tab', id); } catch (e) { /* ignore */ }
    const app = $('app'), bar = $('laTabs');
    [...app.children].forEach(x => { if (x !== bar && x.tagName === 'SECTION') x.style.display = tabOf(x) === id ? '' : 'none'; });
    bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.tab === id));
    if (id === 'stats' && !statsLoaded) loadStats();
    if (id === 'mod' && !modLoaded) loadMod();
  }

  // ---------- statistics ----------
  let statsLoaded = false, range = 14, stats = null, games = null, letterStats = null, activity = null, actFilter = 'all';
  async function loadStats() {
    statsLoaded = true;
    const el = $('laStats'); el.innerHTML = `<p class="hint">…</p>`;
    try {
      stats = await rpc('leader_daily_stats', { p_days: range });
    } catch (e) {
      stats = null;
      note(el, missing(e) ? tr('la.needSql') : esc(e.message), missing(e) ? 'info' : 'err');
      $('laAct').innerHTML = ''; return;
    }
    try { games = await rpc('leader_top_games', { p_days: 7 }); } catch (e) { games = null; }
    try { letterStats = await rpc('letters_admin_stats'); } catch (e) { letterStats = null; }
    renderStats();
    loadActivity();
  }

  function card(label, today, yday) {
    const d = today - yday;
    const cls = d > 0 ? 'up' : d < 0 ? 'down' : '';
    return `<div class="laCard"><small>${esc(label)}</small><b>${num(today)}</b>
      <small class="${cls}">${d > 0 ? '▲' : d < 0 ? '▼' : '·'} ${esc(tr('la.vsYday', { n: num(yday) }))}</small></div>`;
  }

  function chart(rows) {
    const data = rows.slice().reverse();                       // oldest → newest
    const W = 640, H = 200, padL = 28, padB = 22, padT = 10;
    const max = Math.max(4, ...data.map(r => r.members + r.guests));
    const n = data.length, bw = (W - padL - 6) / n;
    const y = v => H - padB - (v / max) * (H - padB - padT);
    let s = `<svg class="laChart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(tr('la.chartTitle'))}">`;
    for (const t of [0, 0.5, 1]) {
      const v = Math.round(max * t), yy = y(v);
      s += `<line x1="${padL}" x2="${W - 4}" y1="${yy}" y2="${yy}" stroke="#ffffff22"/><text x="${padL - 4}" y="${yy + 4}" fill="#aab1c5" font-size="11" text-anchor="end">${v}</text>`;
    }
    data.forEach((r, i) => {
      const x = padL + i * bw + bw * 0.15, w = bw * 0.7;
      const ym = y(r.members), yg = y(r.members + r.guests);
      s += `<rect x="${x}" y="${ym}" width="${w}" height="${H - padB - ym}" fill="#3f9f5a"><title>${esc(r.day)}: ${r.members} ${esc(tr('la.legendM'))}</title></rect>`;
      if (r.guests) s += `<rect x="${x}" y="${yg}" width="${w}" height="${ym - yg}" fill="#2e86de"><title>${esc(r.day)}: ${r.guests} ${esc(tr('la.legendG'))}</title></rect>`;
      if (r.members + r.guests) s += `<text x="${x + w / 2}" y="${yg - 3}" fill="#f3f1ea" font-size="10" text-anchor="middle">${r.members + r.guests}</text>`;
      if (n <= 16 || i % Math.ceil(n / 15) === 0 || i === n - 1)
        s += `<text x="${x + w / 2}" y="${H - 6}" fill="#aab1c5" font-size="10" text-anchor="middle">${esc(dayLabel(r.day))}</text>`;
    });
    return s + '</svg>';
  }

  function heat(v, max, color) {
    if (!v) return `<span class="hint">0</span>`;
    const a = Math.max(0.15, Math.min(1, v / (max || 1)));
    return `<span class="laHeat" style="background:rgba(${color},${(a * 0.6).toFixed(2)})">${num(v)}</span>`;
  }

  function renderStats() {
    const el = $('laStats');
    if (!stats) return;
    const t = stats[0] || {}, y = stats[1] || {};
    const cols = [['members', 'la.cMembers', '63,159,90'], ['guests', 'la.cGuests', '46,134,222'], ['hits', 'la.cHits', '170,177,197'],
      ['stamps', 'la.cStamps', '255,209,102'], ['plays', 'la.cPlays', '192,57,43'], ['guestbook', 'la.cGuestbook', '255,209,102'],
      ['chat', 'la.cChat', '170,177,197'], ['letters', 'la.cLetters', '255,138,122']];
    const max = {}; cols.forEach(([k]) => { max[k] = Math.max(...stats.map(r => r[k] || 0)); });
    el.innerHTML = `
      <div class="laRow">${[7, 14, 30].map(d => `<button type="button" class="btn small ghost ${d === range ? 'on' : ''}" data-range="${d}">${esc(tr('la.days', { n: d }))}</button>`).join('')}
        <button type="button" class="btn small ghost" data-range="${range}">↻</button></div>
      <h3 style="margin:6px 0 0">${esc(tr('la.today'))} (${esc(dayLabel(t.day || todayUtc()))})</h3>
      <div class="laCards">${cols.map(([k, lab]) => card(tr(lab), t[k] || 0, y[k] || 0)).join('')}</div>
      ${letterStats ? `<p class="hint">✉️ ${esc(tr('la.lTotal'))} ${num(letterStats.total)} · ${esc(tr('la.lReports'))} <b>${num(letterStats.open_reports)}</b></p>` : ''}
      <h3 style="margin:14px 0 6px">${esc(tr('la.chartTitle'))} <span class="laLegend"><i style="background:#3f9f5a"></i>${esc(tr('la.legendM'))}<i style="background:#2e86de"></i>${esc(tr('la.legendG'))}</span></h3>
      ${chart(stats)}
      <div class="laScroll" style="margin-top:12px"><table class="table laTable">
        <thead><tr><th>${esc(tr('la.thDay'))}</th>${cols.map(([, lab]) => `<th>${esc(tr(lab))}</th>`).join('')}</tr></thead>
        <tbody>${stats.map(r => `<tr><td>${esc(dayLabel(r.day))}</td>${cols.map(([k, , c]) => `<td>${heat(r[k], max[k], c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>
      <h3 style="margin:16px 0 6px">${esc(tr('la.topGames'))}</h3>
      <div class="laGames">${games && games.length ? (() => {
        const gm = Math.max(...games.map(g => g.plays));
        return games.slice(0, 12).map(g => `<div><span>${esc(gameName(g.game))}</span><div class="laBar" style="width:${(g.plays / gm * 100).toFixed(1)}%"></div>
          <small>${num(g.plays)} · ${esc(tr('la.players', { n: g.players }))}</small></div>`).join('');
      })() : `<p class="hint">${esc(tr('la.noGames'))}</p>`}</div>`;
    el.querySelectorAll('[data-range]').forEach(b => { b.onclick = () => { range = Number(b.dataset.range); loadStats(); }; });
  }

  async function loadActivity() {
    const el = $('laAct');
    try { activity = await rpc('leader_member_activity'); }
    catch (e) { activity = null; note(el, missing(e) ? tr('la.needSql') : esc(e.message), missing(e) ? 'info' : 'err'); return; }
    renderActivity();
  }
  function renderActivity() {
    const el = $('laAct');
    if (!activity) return;
    const signed = activity.filter(m => m.verified);
    const came7 = signed.filter(m => m.days7 > 0).length;
    const F = {
      all: () => true,
      away: m => m.verified && m.last_visit && daysSince(m.last_visit) >= 7,
      never: m => m.verified && !m.last_visit,
      nosign: m => !m.verified
    };
    const list = activity.filter(F[actFilter] || F.all);
    const lastTxt = m => !m.verified ? tr('la.notSigned') : !m.last_visit ? tr('la.never')
      : daysSince(m.last_visit) <= 0 ? tr('la.todayW') : tr('la.daysAgo', { n: daysSince(m.last_visit) });
    el.innerHTML = `
      <p><b>${esc(tr('la.active7', { a: came7, b: signed.length }))}</b></p>
      <div class="laRow">${[['all', 'la.fAll'], ['away', 'la.fAway'], ['never', 'la.fNever'], ['nosign', 'la.fNoSign']].map(([k, lab]) =>
        `<button type="button" class="btn small ghost ${k === actFilter ? 'on' : ''}" data-f="${k}">${esc(tr(lab))} (${activity.filter(F[k]).length})</button>`).join('')}</div>
      <div class="laScroll"><table class="table laTable">
        <thead><tr><th></th><th style="text-align:left">${esc(tr('ld.thName'))}</th><th>${esc(tr('la.thLast'))}</th><th>${esc(tr('la.th7'))}</th><th>${esc(tr('la.th30'))}</th><th>${esc(tr('la.thStamps'))}</th></tr></thead>
        <tbody>${list.map(m => `<tr class="${F.away(m) ? 'laAway' : ''}"><td>${sprite(m.sprite_url, 32, m.game_name)}</td>
          <td style="text-align:left"><b>${esc(m.game_name)}</b>${m.honorary ? ` <span class="tag green">${esc(tr('ld.honorary'))}</span>` : ''}</td>
          <td>${esc(lastTxt(m))}</td><td>${num(m.days7)}</td><td>${num(m.days30)}</td><td>${num(m.stamps)}</td></tr>`).join('')
          || `<tr><td colspan="6" class="hint">${esc(tr('la.empty'))}</td></tr>`}</tbody>
      </table></div>`;
    el.querySelectorAll('[data-f]').forEach(b => { b.onclick = () => { actFilter = b.dataset.f; renderActivity(); }; });
  }

  // ---------- moderation ----------
  let modLoaded = false;
  function loadMod() { modLoaded = true; loadGuestbook(true); loadChat(); loadLetters(); loadScores(); }

  // guestbook
  let gbRows = [], gbDone = false, gbQ = '', gbOk = false;
  async function loadGuestbook(reset) {
    const el = $('laGb');
    if (reset) { gbRows = []; gbDone = false; }
    try {
      const before = gbRows.length ? gbRows[gbRows.length - 1].id : null;
      const rows = await rpc('guestbook_list', { p_before: before, p_limit: 50, p_guest_token: null });
      gbRows = gbRows.concat(rows || []); gbDone = !rows || rows.length < 50; gbOk = true;
    } catch (e) { note(el, esc(missing(e) ? tr('la.notReady', { what: 'guestbook.sql' }) : e.message), missing(e) ? 'info' : 'err'); return; }
    renderGuestbook();
  }
  function renderGuestbook() {
    const el = $('laGb');
    const q = gbQ.toLowerCase();
    const rows = gbRows.filter(r => !q || (r.name + ' ' + r.body).toLowerCase().includes(q));
    el.innerHTML = `
      <div class="laRow"><input class="laFilter" id="laGbQ" placeholder="${esc(tr('la.filter'))}" value="${esc(gbQ)}">
        <button type="button" class="btn small ghost" id="laGbRe">↻</button></div>
      <ul class="laList">${rows.map(r => `<li>${sprite(r.sprite_url, 32, r.name)}<div class="t">
          <b>${esc(r.sticker)} ${esc(r.name)}</b>${r.is_guest ? ` <span class="tag blue">🧳 ${esc(tr('la.visitor'))}</span>` : ''} <small>${esc(when(r.created_at))}</small>
          <div>${esc(r.body)}</div></div>
          <button type="button" class="btn small red" data-gb="${r.id}" title="${esc(tr('la.del'))}">🗑️</button></li>`).join('')
        || `<li class="hint">${esc(tr('la.empty'))}</li>`}</ul>
      ${gbDone ? '' : `<div class="btns"><button type="button" class="btn small ghost" id="laGbMore">${esc(tr('la.more'))}</button></div>`}
      <p class="msg" id="laGbMsg"></p>`;
    const qi = $('laGbQ');
    qi.oninput = () => { gbQ = qi.value; const pos = qi.selectionStart; renderGuestbook(); const n = $('laGbQ'); n.focus(); n.setSelectionRange(pos, pos); };
    $('laGbRe').onclick = () => loadGuestbook(true);
    if ($('laGbMore')) $('laGbMore').onclick = () => loadGuestbook(false);
    el.querySelectorAll('[data-gb]').forEach(b => {
      b.onclick = async () => {
        const r = gbRows.find(x => String(x.id) === b.dataset.gb);
        if (!r || !confirm(tr('la.delAsk', { t: r.body.slice(0, 80) }))) return;
        try { await rpc('guestbook_delete', { p_id: r.id, p_guest_token: null }); gbRows = gbRows.filter(x => x !== r); renderGuestbook(); }
        catch (e) { const m = $('laGbMsg'); m.className = 'msg err'; m.textContent = e.message; }
      };
    });
  }

  // town chat
  async function loadChat() {
    const el = $('laChat');
    let rows;
    try { rows = await rpc('get_chat'); }
    catch (e) { note(el, esc(missing(e) ? tr('la.notReady', { what: 'chat.sql' }) : e.message), missing(e) ? 'info' : 'err'); return; }
    rows = (rows || []).slice().reverse();
    el.innerHTML = `<div class="laRow"><button type="button" class="btn small ghost" id="laChatRe">↻</button></div>
      <ul class="laList">${rows.map(r => `<li><div class="t"><b>${esc(r.game_name)}</b> <small>${esc(when(r.created_at))}</small><div>${esc(r.message)}</div></div>
        <button type="button" class="btn small red" data-chat="${r.id}" title="${esc(tr('la.del'))}">🗑️</button></li>`).join('')
        || `<li class="hint">${esc(tr('la.empty'))}</li>`}</ul><p class="msg" id="laChatMsg"></p>`;
    $('laChatRe').onclick = loadChat;
    el.querySelectorAll('[data-chat]').forEach(b => {
      b.onclick = async () => {
        const r = rows.find(x => String(x.id) === b.dataset.chat);
        if (!r || !confirm(tr('la.delAsk', { t: r.message }))) return;
        try { await rpc('admin_delete_chat', { p_id: r.id }); loadChat(); }
        catch (e) { const m = $('laChatMsg'); m.className = 'msg err'; m.textContent = e.message; }
      };
    });
  }

  // letters (supabase/letters.sql: letters_admin_stats / letters_admin_reports / letters_admin_resolve)
  async function loadLetters() {
    const el = $('laLetters');
    let st, reps;
    try { st = await rpc('letters_admin_stats'); reps = await rpc('letters_admin_reports'); }
    catch (e) { note(el, esc(missing(e) ? tr('la.notReady', { what: 'letters.sql' }) : e.message), missing(e) ? 'info' : 'err'); return; }
    st = st || {};
    el.innerHTML = `
      <div class="laCards">
        <div class="laCard"><small>${esc(tr('la.lTotal'))}</small><b>${num(st.total)}</b></div>
        <div class="laCard"><small>${esc(tr('la.lToday'))}</small><b>${num(st.today)}</b></div>
        <div class="laCard"><small>${esc(tr('la.lReports'))}</small><b>${num(st.open_reports)}</b></div>
        <div class="laCard"><small>${esc(tr('la.lBlocks'))}</small><b>${num(st.blocks)}</b></div>
      </div>
      ${(reps || []).map(r => `<div class="laLetter">
          <b>${esc(tr('la.lFrom', { a: r.from_name, b: r.to_name }))}</b> <small class="hint">${esc(when(r.created_at))}</small>
          <q>${esc(r.body)}</q>
          <small class="hint">${esc(tr('la.lReason'))}: ${esc(r.reason || '-')} · ${esc(tr('la.lBy', { n: r.reporter || '?' }))} · ${esc(when(r.reported_at))}</small>
          <div class="btns"><button type="button" class="btn small red" data-lr="${r.report_id}" data-rm="1">${esc(tr('la.lRemove'))}</button>
            <button type="button" class="btn small ghost" data-lr="${r.report_id}" data-rm="0">${esc(tr('la.lKeep'))}</button></div>
        </div>`).join('') || `<p class="hint">${esc(tr('la.lNoReports'))}</p>`}
      <p class="msg" id="laLMsg"></p>`;
    el.querySelectorAll('[data-lr]').forEach(b => {
      b.onclick = async () => {
        try { await rpc('letters_admin_resolve', { p_report_id: Number(b.dataset.lr), p_remove: b.dataset.rm === '1' }); loadLetters(); }
        catch (e) { const m = $('laLMsg'); m.className = 'msg err'; m.textContent = e.message; }
      };
    });
  }

  // online scores (supabase/scores.sql)
  const GAMES = {
    jump: ['🐸', 'Fruckee Jump', '프럭키 점프'], flies: ['🪰', 'Fly Catcher', '파리 잡기'], merge: ['🧩', 'VALP Merge', '발프 합치기'],
    breaker: ['🧱', 'Tower Breaker', '타워 브레이커'], balloon: ['🎈', 'Balloon Bunny', '풍선 토끼'], blocks: ['🟦', 'VALP Blocks', '발프 블록'],
    hop: ['🐸', 'Road Hop', '폴짝 건너기'], reaction: ['⚡', 'Reaction Test', '반응속도'], reaction_trap: ['⚡', 'Reaction Test (trap)', '반응속도 (함정)'],
    typing_ko: ['⌨️', 'Typing Race (Korean)', '타자 레이스 (한글)'], typing_en: ['⌨️', 'Typing Race (English)', '타자 레이스 (영어)'],
    typing_mix: ['⌨️', 'Typing Race (mixed)', '타자 레이스 (섞어서)']
  };
  function gameName(id) { const g = GAMES[id]; return g ? `${g[0]} ${isKo() ? g[2] : g[1]}` : id; }
  let scGame = 'jump', scPeriod = 'all';
  async function loadScores() {
    const el = $('laScores');
    const ids = Object.keys(GAMES);
    (games || []).forEach(g => { if (!ids.includes(g.game)) ids.push(g.game); });
    let rows;
    try { rows = await rpc('scores_top', { p_game: scGame, p_period: scPeriod, p_limit: 20, p_guest_token: null }); }
    catch (e) { note(el, esc(missing(e) ? tr('la.notReady', { what: 'scores.sql' }) : e.message), missing(e) ? 'info' : 'err'); return; }
    el.innerHTML = `
      <div class="laRow"><select id="laScG" style="max-width:240px;margin:0">${ids.map(id => `<option value="${esc(id)}" ${id === scGame ? 'selected' : ''}>${esc(gameName(id))}</option>`).join('')}</select>
        <button type="button" class="btn small ghost ${scPeriod === 'today' ? 'on' : ''}" data-p="today">${esc(tr('la.pToday'))}</button>
        <button type="button" class="btn small ghost ${scPeriod === 'all' ? 'on' : ''}" data-p="all">${esc(tr('la.pAll'))}</button></div>
      <ul class="laList">${(rows || []).map(r => `<li><b style="width:28px">#${r.rank}</b>${sprite(r.sprite_url, 32, r.name)}
          <div class="t"><b>${esc(r.name)}</b>${r.is_guest ? ` <span class="tag blue">🧳 ${esc(tr('la.visitor'))}</span>` : ''}<div>${num(r.score)}</div></div>
          <button type="button" class="btn small red" data-sc="${esc(r.name)}" title="${esc(tr('la.del'))}">🗑️</button></li>`).join('')
        || `<li class="hint">${esc(tr('la.empty'))}</li>`}</ul><p class="msg" id="laScMsg"></p>`;
    $('laScG').onchange = () => { scGame = $('laScG').value; loadScores(); };
    el.querySelectorAll('[data-p]').forEach(b => { b.onclick = () => { scPeriod = b.dataset.p; loadScores(); }; });
    el.querySelectorAll('[data-sc]').forEach(b => {
      b.onclick = async () => {
        const name = b.dataset.sc;
        if (!confirm(tr('la.scDelAsk', { n: name, g: gameName(scGame) }))) return;
        const m = $('laScMsg');
        try { const n = await rpc('scores_delete', { p_game: scGame, p_name: name }); await loadScores(); const m2 = $('laScMsg'); m2.className = 'msg ok'; m2.textContent = tr('la.scRemoved', { n }); }
        catch (e) { m.className = 'msg err'; m.textContent = e.message; }
      };
    });
  }

  // ---------- mount ----------
  function mount() {
    injectStyle();
    buildTabs($('app'));
    // boxes other scripts add later (e.g. js/errors_admin.js) join the tabs too
    new MutationObserver(muts => {
      if (muts.some(m => [...m.addedNodes].some(n => n.tagName === 'SECTION'))) buildTabs($('app'));
    }).observe($('app'), { childList: true });
    L.onChange(() => {
      buildTabs($('app'));
      if (stats) renderStats();
      if (activity) renderActivity();
      if (modLoaded) { if (gbOk) renderGuestbook(); loadChat(); loadLetters(); loadScores(); }
    });
  }
  return { mount, reloadStats: loadStats, reloadMod: loadMod };
})();
