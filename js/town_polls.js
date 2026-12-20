// VALP Town - Town polls (마을 투표) on City Hall Plaza.
//
//   A poll board stands on the right side of City Hall Plaza (the treasure-hunt board is on the left).
//   The leader makes a poll there (question + 2-6 choices + how long), e.g. "Which game for the next event night?".
//   Every member has 1 vote per poll and may change it while the poll is open. Everyone (guests too) sees result bars.
//   A small 🗳️ bubble floats over the board while there is an open poll I have not voted in.
//
//   Server: supabase/polls.sql (polls_get, polls_vote, polls_create, polls_close, polls_remove).
//   If that SQL is not run yet, the board says "getting ready" and nothing breaks.
//   Art: images/town/poll_board.png (built from the PixelLab hunt board by tools/polls/make_poll_board.py).
//
//   town.js calls: init(), spotName(s), interact(s), draw(list), drawScreen(toS), minimap(...).
//   Test: town.html?pollsfake=1 uses made-up polls on this device only (no server); pollsfake=lead also shows the leader tools.
window.VALPPolls = (() => {
  const L = (v, vars) => VALPLang.pick(v, vars);
  const TX = {
    board:    { en: 'Town Polls', ko: '마을 투표', vi: 'Bình chọn' },
    title:    { en: '🗳️ Town Polls', ko: '🗳️ 마을 투표', vi: '🗳️ Bình chọn của thị trấn' },
    intro:    { en: 'Help decide what happens in VALP Town! Every member has 1 vote per poll. You can change it until the poll ends.',
                ko: '발프타운의 일을 함께 정해요! 멤버는 투표마다 1표씩 있어요. 투표가 끝나기 전까지는 바꿀 수 있어요.',
                vi: 'Cùng quyết định chuyện của VALP Town! Mỗi thành viên có 1 phiếu cho mỗi cuộc bình chọn và có thể đổi trước khi kết thúc.' },
    none:     { en: 'No poll right now. Check back later!', ko: '지금은 진행 중인 투표가 없어요. 나중에 다시 와 보세요!', vi: 'Hiện chưa có bình chọn nào. Hãy quay lại sau!' },
    off:      { en: 'The poll board is getting ready. Come back soon!', ko: '투표 게시판을 준비하고 있어요. 곧 열려요!', vi: 'Bảng bình chọn đang được chuẩn bị. Sắp mở rồi!' },
    open:     { en: 'Open polls', ko: '진행 중인 투표', vi: 'Đang bình chọn' },
    past:     { en: 'Finished polls', ko: '끝난 투표', vi: 'Đã kết thúc' },
    left:     { en: 'Ends in {t}', ko: '{t} 뒤에 끝나요', vi: 'Kết thúc sau {t}' },
    ended:    { en: 'Ended {d}', ko: '{d} 종료', vi: 'Kết thúc {d}' },
    votes:    { en: '{n} votes', ko: '{n}표', vi: '{n} phiếu' },
    tapVote:  { en: 'Tap a choice to vote:', ko: '고르고 싶은 것을 누르세요:', vi: 'Chạm vào lựa chọn để bỏ phiếu:' },
    myVote:   { en: '✔ my vote', ko: '✔ 내 표', vi: '✔ phiếu của tôi' },
    change:   { en: 'Change my vote', ko: '내 표 바꾸기', vi: 'Đổi phiếu' },
    thanks:   { en: '🗳️ Vote saved. Thank you!', ko: '🗳️ 투표했어요. 고마워요!', vi: '🗳️ Đã lưu phiếu. Cảm ơn bạn!' },
    winner:   { en: '🏆 {o}', ko: '🏆 {o}', vi: '🏆 {o}' },
    tie:      { en: '🤝 Tie', ko: '🤝 동점', vi: '🤝 Hòa' },
    guest:    { en: 'Guests can see the results. Log in as a member to vote.', ko: '손님은 결과를 볼 수 있어요. 투표는 멤버로 로그인하면 할 수 있어요.', vi: 'Khách xem được kết quả. Hãy đăng nhập thành viên để bỏ phiếu.' },
    fail:     { en: 'Could not save: {e}', ko: '저장하지 못했어요: {e}', vi: 'Không lưu được: {e}' },
    // leader
    lead:     { en: '👑 Leader', ko: '👑 리더', vi: '👑 Trưởng nhóm' },
    newBtn:   { en: '➕ New poll', ko: '➕ 새 투표 만들기', vi: '➕ Tạo bình chọn' },
    tplBtn:   { en: '🎮 Next event game', ko: '🎮 다음 이벤트 게임 고르기', vi: '🎮 Chọn trò cho sự kiện tới' },
    tplQ:     { en: 'Which game should we play at the next event night?', ko: '다음 이벤트 밤에 어떤 게임을 할까요?', vi: 'Đêm sự kiện tới mình chơi trò gì?' },
    q:        { en: 'Question', ko: '질문', vi: 'Câu hỏi' },
    opt:      { en: 'Choice {n}', ko: '선택지 {n}', vi: 'Lựa chọn {n}' },
    addOpt:   { en: '+ choice', ko: '+ 선택지', vi: '+ lựa chọn' },
    howLong:  { en: 'Open for', ko: '투표 기간', vi: 'Mở trong' },
    h:        { en: '{n} hours', ko: '{n}시간', vi: '{n} giờ' },
    d:        { en: '{n} days', ko: '{n}일', vi: '{n} ngày' },
    create:   { en: 'Start the poll', ko: '투표 시작', vi: 'Bắt đầu' },
    cancel:   { en: 'Cancel', ko: '취소', vi: 'Hủy' },
    need:     { en: 'Write a question and at least 2 choices.', ko: '질문과 선택지 2개 이상을 써 주세요.', vi: 'Hãy viết câu hỏi và ít nhất 2 lựa chọn.' },
    closeNow: { en: 'End now', ko: '지금 끝내기', vi: 'Kết thúc ngay' },
    remove:   { en: 'Delete', ko: '삭제', vi: 'Xóa' },
    sureEnd:  { en: 'End this poll now? The result stays.', ko: '이 투표를 지금 끝낼까요? 결과는 남아요.', vi: 'Kết thúc bình chọn này ngay? Kết quả vẫn được giữ.' },
    sureDel:  { en: 'Delete this poll and all its votes?', ko: '이 투표와 모든 표를 지울까요?', vi: 'Xóa bình chọn này và tất cả phiếu?' },
    made:     { en: '🗳️ Poll started!', ko: '🗳️ 투표를 시작했어요!', vi: '🗳️ Đã bắt đầu bình chọn!' },
    toast:    { en: '🗳️ New town poll: "{q}" Vote at the board on City Hall Plaza!', ko: '🗳️ 새 마을 투표: "{q}" 시청 광장 게시판에서 투표해 주세요!', vi: '🗳️ Bình chọn mới: "{q}" Hãy bỏ phiếu ở bảng tại Quảng trường Tòa thị chính!' },
    dh:       { en: '{d}d {h}h', ko: '{d}일 {h}시간', vi: '{d} ngày {h} giờ' },
    hm:       { en: '{h}h {m}m', ko: '{h}시간 {m}분', vi: '{h} giờ {m} phút' },
    m:        { en: '{m}m', ko: '{m}분', vi: '{m} phút' }
  };
  // ideas for the "next event game" template (online games that work well for a group night)
  const TPL_GAMES = [
    { en: 'VALP Quiz', ko: '발프 퀴즈', vi: 'Đố vui VALP' },
    { en: 'Draw & Guess', ko: '그림 맞히기', vi: 'Vẽ & Đoán' },
    { en: 'Bingo Night', ko: '빙고 나이트', vi: 'Đêm Bingo' },
    { en: 'Yut-nori', ko: '윷놀이', vi: 'Yut-nori' }
  ];
  const BOARD = { tx: 50, ty: 55 };               // tile of the board's feet: City Hall Plaza, right side (hunt board is at 42,55)
  const COLORS = ['#56b262', '#f0b048', '#6096de', '#e06c8c', '#a77be0', '#4cc4c0'];

  let o = null, img = null, spot = null, polls = [], serverOk = false, busy = false, fake = false;
  let view = 'list', changing = -1, flash = '';
  const now = () => { try { return o.time(); } catch (e) { return 0; } };
  const T = () => o.T;

  // ---------- server ----------
  async function load() {
    if (fake) return;
    try {
      const r = await o.rpc('polls_get');
      polls = Array.isArray(r) ? r : [];
      serverOk = true;
    } catch (e) { serverOk = false; console.warn('polls off', e); }
  }
  async function call(fn, args) {
    if (fake) return fakeCall(fn, args);
    return o.rpc(fn, args);
  }

  // ?pollsfake=1: made-up polls kept in memory, so the board can be tried without the SQL
  function fakeSetup() {
    const h = 3600e3, t = Date.now();
    polls = [
      { id: 1, q: L(TX.tplQ), opts: TPL_GAMES.map(g => L(g)), created: new Date(t - 5 * h).toISOString(), ends: new Date(t + 52 * h).toISOString(), open: true, counts: [4, 7, 2, 5], mine: null },
      { id: 2, q: 'Christmas party time? / 크리스마스 파티 시간?', opts: ['8 PM', '9 PM', '10 PM'], created: new Date(t - 80 * h).toISOString(), ends: new Date(t - 8 * h).toISOString(), open: false, counts: [3, 9, 4], mine: 1 }
    ];
    serverOk = true;
  }
  function fakeCall(fn, a) {
    if (fn === 'polls_vote') { const p = polls.find(x => x.id === a.p_poll); if (p.mine != null) p.counts[p.mine]--; p.counts[a.p_choice]++; p.mine = a.p_choice; }
    if (fn === 'polls_create') { const id = Math.max(0, ...polls.map(p => p.id)) + 1; polls.unshift({ id, q: a.p_question, opts: a.p_options.filter(Boolean), created: new Date().toISOString(), ends: new Date(Date.now() + a.p_hours * 3600e3).toISOString(), open: true, counts: a.p_options.filter(Boolean).map(() => 0), mine: null }); return id; }
    if (fn === 'polls_close') { const p = polls.find(x => x.id === a.p_poll); p.open = false; p.ends = new Date().toISOString(); }
    if (fn === 'polls_remove') polls = polls.filter(x => x.id !== a.p_poll);
    return { result: 'ok' };
  }

  const openPolls = () => polls.filter(p => p.open);
  const waiting = () => !o.isGuest && openPolls().some(p => p.mine == null);   // an open poll I have not voted in

  async function init(opts) {
    o = Object.assign({}, opts);
    fake = /[?&]pollsfake=(1|lead)\b/.test(location.search);
    if (/[?&]pollsfake=lead\b/.test(location.search)) { o.isGuest = false; o.isLeader = true; }   // test only: pretend leader (server still checks)
    img = await o.loadImg('images/town/poll_board.png');
    if (!img) return false;
    o.setSolid(BOARD.tx, BOARD.ty, 1);
    spot = { id: 'poll_board', polls: true, px: (BOARD.tx + 0.5) * T(), py: (BOARD.ty + 1.5) * T(), rad: 1.3 * T(), name: 'TOWN POLLS' };
    o.spots.push(spot);
    if (fake) fakeSetup(); else await load();
    setInterval(() => { if (!document.hidden && view === 'list') load(); }, 120e3);   // one small read every 2 minutes
    showToast();
    return true;
  }

  // one toast per new poll I have not voted in (after the hunt toast, so they do not overlap)
  function showToast() {
    const p = !o.isGuest && openPolls().find(x => x.mine == null);
    if (!p) return;
    const key = 'valp_poll_toast';
    try { if (localStorage.getItem(key) === String(p.id)) return; localStorage.setItem(key, String(p.id)); } catch (e) { /* ignore */ }
    const d = document.createElement('div');
    d.textContent = L(TX.toast, { q: p.q });
    d.className = 'townToast'; d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);max-width:min(92vw,520px);z-index:30;'
      + 'background:rgba(22,38,60,.95);color:#fff;border:2px solid #6096de;border-radius:10px;padding:10px 14px;'
      + 'font:13px/1.45 Galmuri11,Trebuchet MS,sans-serif;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.4);cursor:pointer;transition:opacity .6s';
    d.onclick = () => d.remove();
    setTimeout(() => document.body.appendChild(d), 21000);
    setTimeout(() => { d.style.opacity = '0'; }, 30000);
    setTimeout(() => d.remove(), 30700);
  }

  // ---------- panel ----------
  const spotName = () => L(TX.board);
  async function interact() {
    view = 'list'; changing = -1; flash = '';
    await load();
    render();
  }

  function timeText(ms) {
    const m = Math.max(1, Math.floor(ms / 60e3)), h = Math.floor(m / 60), d = Math.floor(h / 24);
    return d >= 1 ? L(TX.dh, { d, h: h % 24 }) : h >= 1 ? L(TX.hm, { h, m: m % 60 }) : L(TX.m, { m });
  }
  function dateText(iso) {
    const lc = { ko: 'ko-KR', vi: 'vi-VN' }[VALPLang.get()] || 'en-US';
    return new Date(iso).toLocaleDateString(lc, { month: 'short', day: 'numeric' });
  }

  function pollHtml(p) {
    const esc = o.esc, total = p.counts.reduce((a, b) => a + b, 0), max = Math.max(...p.counts);
    const canVote = p.open && !o.isGuest && serverOk && (p.mine == null || changing === p.id);
    let h = `<div style="background:#1e2438;border:2px solid ${p.open ? '#6096de' : '#3a4260'};border-radius:10px;padding:10px 12px;margin:8px 0">`;
    h += `<div style="font-weight:bold;font-size:15px;margin-bottom:2px">${esc(p.q)}</div>`;
    h += `<div class="hint" style="margin-bottom:6px">${esc(p.open ? L(TX.left, { t: timeText(new Date(p.ends) - Date.now()) }) : L(TX.ended, { d: dateText(p.ends) }))} · ${esc(L(TX.votes, { n: total }))}</div>`;
    if (canVote) h += `<div class="hint" style="margin-bottom:4px">${esc(L(TX.tapVote))}</div>`;
    p.opts.forEach((opt, i) => {
      const n = p.counts[i] || 0, pct = total ? Math.round(n * 100 / total) : 0, col = COLORS[i % COLORS.length];
      const win = !p.open && total > 0 && n === max;
      const mine = p.mine === i;
      if (canVote) {
        h += `<button type="button" class="btn ghost" data-vote="${p.id}:${i}" style="display:block;width:100%;text-align:left;margin:4px 0;padding:9px 12px;border-left:8px solid ${col}${mine ? ';outline:2px solid #ffd166' : ''}">${esc(opt)}</button>`;
      } else {
        h += `<div style="margin:5px 0">`
          + `<div style="display:flex;justify-content:space-between;gap:8px;font-size:14px"><span>${win ? '🏆 ' : ''}${esc(opt)}${mine ? ` <b style="color:#ffd166">${esc(L(TX.myVote))}</b>` : ''}</span><span style="white-space:nowrap">${pct}% (${n})</span></div>`
          + `<div style="height:12px;background:#2a2f45;border-radius:6px;overflow:hidden;margin-top:2px"><div style="height:100%;width:${pct}%;background:${col};border-radius:6px;transition:width .5s"></div></div>`
          + `</div>`;
      }
    });
    if (!p.open && total > 0) {
      const wins = p.opts.filter((_, i) => p.counts[i] === max);
      h += `<div style="margin-top:6px;font-weight:bold">${esc(wins.length > 1 ? L(TX.tie) + ': ' + wins.join(', ') : L(TX.winner, { o: wins[0] }))}</div>`;
    }
    const btns = [];
    if (p.open && !o.isGuest && serverOk && p.mine != null && changing !== p.id) btns.push(`<button type="button" class="btn small ghost" data-change="${p.id}">${esc(L(TX.change))}</button>`);
    if (o.isLeader && serverOk) {
      if (p.open) btns.push(`<button type="button" class="btn small ghost" data-close="${p.id}">${esc(L(TX.closeNow))}</button>`);
      btns.push(`<button type="button" class="btn small ghost" data-remove="${p.id}" style="color:#ff9b9b">${esc(L(TX.remove))}</button>`);
    }
    if (btns.length) h += `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${btns.join('')}</div>`;
    return h + '</div>';
  }

  function render() {
    if (view === 'new') return renderForm();
    const esc = o.esc;
    let h = '';
    if (flash) h += `<p style="font-size:15px"><b>${esc(flash)}</b></p>`;
    h += `<p class="hint">${esc(L(TX.intro))}</p>`;
    if (!serverOk) h += `<p><b>${esc(L(TX.off))}</b></p>`;
    else {
      if (o.isLeader) h += `<div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0"><span class="tag gold">${esc(L(TX.lead))}</span>`
        + `<button type="button" class="btn small gold" id="pollNew">${esc(L(TX.newBtn))}</button>`
        + `<button type="button" class="btn small ghost" id="pollTpl">${esc(L(TX.tplBtn))}</button></div>`;
      const op = openPolls(), past = polls.filter(p => !p.open);
      h += `<h3 style="margin:10px 0 2px">${esc(L(TX.open))}</h3>`;
      h += op.length ? op.map(pollHtml).join('') : `<p class="hint">${esc(L(TX.none))}</p>`;
      if (past.length) h += `<h3 style="margin:12px 0 2px">${esc(L(TX.past))}</h3>` + past.map(pollHtml).join('');
    }
    if (o.isGuest) h += `<p class="hint">${esc(L(TX.guest))}</p>`;
    o.openPanel(L(TX.title), h);
    wire();
  }

  function wire() {
    const body = document.getElementById('panelBody'); if (!body) return;
    body.querySelectorAll('[data-vote]').forEach(b => { b.onclick = () => { const [id, i] = b.dataset.vote.split(':').map(Number); vote(id, i); }; });
    body.querySelectorAll('[data-change]').forEach(b => { b.onclick = () => { changing = +b.dataset.change; flash = ''; render(); }; });
    body.querySelectorAll('[data-close]').forEach(b => { b.onclick = () => { if (confirm(L(TX.sureEnd))) act('polls_close', +b.dataset.close); }; });
    body.querySelectorAll('[data-remove]').forEach(b => { b.onclick = () => { if (confirm(L(TX.sureDel))) act('polls_remove', +b.dataset.remove); }; });
    const nb = document.getElementById('pollNew'); if (nb) nb.onclick = () => { view = 'new'; draft = { q: '', opts: ['', ''], hours: 72 }; render(); };
    const tb = document.getElementById('pollTpl'); if (tb) tb.onclick = () => { view = 'new'; draft = { q: L(TX.tplQ), opts: TPL_GAMES.map(g => L(g)), hours: 72 }; render(); };
  }

  async function vote(id, i) {
    if (busy) return; busy = true;
    try {
      await call('polls_vote', { p_poll: id, p_choice: i });
      flash = L(TX.thanks); changing = -1;
      await load();
    } catch (e) { flash = L(TX.fail, { e: (e && e.message) || e }); }
    busy = false; render();
  }
  async function act(fn, id) {
    if (busy) return; busy = true;
    try { await call(fn, { p_poll: id }); flash = ''; await load(); }
    catch (e) { flash = L(TX.fail, { e: (e && e.message) || e }); }
    busy = false; render();
  }

  // ---------- leader: new poll form ----------
  let draft = { q: '', opts: ['', ''], hours: 72 };
  const HOURS = [6, 24, 72, 168];
  function renderForm(err) {
    const esc = o.esc;
    let h = `<label class="hint">${esc(L(TX.q))}</label>`
      + `<input id="pollQ" maxlength="120" value="${esc(draft.q)}" style="width:100%;box-sizing:border-box;margin:2px 0 8px">`;
    draft.opts.forEach((v, i) => {
      h += `<input class="pollOpt" data-i="${i}" maxlength="40" placeholder="${esc(L(TX.opt, { n: i + 1 }))}" value="${esc(v)}" `
        + `style="width:100%;box-sizing:border-box;margin:3px 0;border-left:8px solid ${COLORS[i]}">`;
    });
    if (draft.opts.length < 6) h += `<button type="button" class="btn small ghost" id="pollAdd" style="margin:4px 0">${esc(L(TX.addOpt))}</button>`;
    h += `<div style="margin:10px 0 4px" class="hint">${esc(L(TX.howLong))}</div><div style="display:flex;gap:6px;flex-wrap:wrap">`
      + HOURS.map(n => `<button type="button" class="btn small ${draft.hours === n ? 'gold' : 'ghost'}" data-hours="${n}">${esc(n < 24 ? L(TX.h, { n }) : L(TX.d, { n: n / 24 }))}</button>`).join('')
      + `</div>`;
    if (err) h += `<p style="color:#ff9b9b"><b>${esc(err)}</b></p>`;
    h += `<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="btn gold" id="pollGo" style="flex:1">${esc(L(TX.create))}</button>`
      + `<button type="button" class="btn ghost" id="pollCancel">${esc(L(TX.cancel))}</button></div>`;
    o.openPanel(L(TX.newBtn), h);
    const body = document.getElementById('panelBody');
    const keep = () => {
      draft.q = document.getElementById('pollQ').value;
      body.querySelectorAll('.pollOpt').forEach(el => { draft.opts[+el.dataset.i] = el.value; });
    };
    // typing here must not move the player or close the panel (town listens to keys on the window)
    body.querySelectorAll('input').forEach(el => el.addEventListener('keydown', e => e.stopPropagation()));
    const add = document.getElementById('pollAdd'); if (add) add.onclick = () => { keep(); draft.opts.push(''); renderForm(); };
    body.querySelectorAll('[data-hours]').forEach(b => { b.onclick = () => { keep(); draft.hours = +b.dataset.hours; renderForm(); }; });
    document.getElementById('pollCancel').onclick = () => { view = 'list'; render(); };
    document.getElementById('pollGo').onclick = async () => {
      keep();
      const q = draft.q.trim(), opts = draft.opts.map(s => s.trim()).filter(Boolean);
      if (!q || opts.length < 2) return renderForm(L(TX.need));
      if (busy) return; busy = true;
      try {
        await call('polls_create', { p_question: q, p_options: opts, p_hours: draft.hours });
        view = 'list'; flash = L(TX.made); await load(); busy = false; render();
      } catch (e) { busy = false; renderForm(L(TX.fail, { e: (e && e.message) || e })); }
    };
  }

  // ---------- drawing ----------
  function draw(list) {
    if (!img) return;
    const ctx = o.ctx, Tt = T(), x = Math.round((BOARD.tx + 0.5) * Tt - img.width / 2), y = (BOARD.ty + 1) * Tt - img.height;
    list.push({ y: (BOARD.ty + 1) * Tt - 2, x: 0, building: true, draw: () => ctx.drawImage(img, x, y) });
  }
  function drawScreen(toS) {
    if (!img || !waiting()) return;            // 🗳️ bubble over the board while an open poll waits for my vote
    const ctx = o.ctx, Tt = T(), bob = Math.sin(now() * 3) * 3;
    const [sx, sy] = toS((BOARD.tx + 0.5) * Tt, (BOARD.ty + 1) * Tt - img.height - 14 + bob);
    ctx.save();
    ctx.fillStyle = 'rgba(22,38,60,.92)'; ctx.strokeStyle = '#6096de'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx, sy, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff';
    ctx.fillText('🗳️', sx, sy + 1);
    ctx.restore();
  }
  function minimap(ctx, mx, my, s) {
    const x = mx + (BOARD.tx + 0.5) * T() * s, y = my + (BOARD.ty + 1) * T() * s;
    ctx.fillStyle = '#6096de'; ctx.fillRect(x - 2, y - 3, 4, 4);
  }

  // for tests: VALPPolls._debug()
  const _debug = () => ({ serverOk, fake, polls: polls.map(p => ({ id: p.id, open: p.open, counts: p.counts, mine: p.mine })) });
  return { init, spotName, interact, draw, drawScreen, minimap, _debug };
})();
