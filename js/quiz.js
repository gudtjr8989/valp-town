// VALP Quiz Night (quiz.html).
//   The host (Harry or an R4, any signed-in member) opens a room. Everyone else joins from the list and answers on
//   their own screen. The host's browser is the referee: it picks and mixes the questions, keeps the clock and the scores.
//
//   Channels (Supabase realtime, broadcast + presence, no database):
//     'quiz-lobby'           presence: who is here, and which quiz rooms are open
//     'quiz-room-<id>'       presence: the players in the room
//                            'st'  host -> all : the screen everyone should show (sent only when it changes, or when someone joins)
//                            'ans' player -> host : my answer { i, k, ms }  (one per player per question)
//   So a 20-question quiz with 10 players is about 20 x (2 + 10) small messages: far below the realtime limits.
//
//   Questions live in js/quiz_questions.js (window.VALP_QUIZ). Practice mode works without any connection.
VALPLang.add({
  en: {
    'qz.exit': '✕ Town', 'qz.title': '❓ VALP Quiz Night',
    'qz.intro': 'A quiz for events! The <b>host</b> (Harry or an R4) opens a quiz room and reads the questions; everyone answers on their own phone. <b>Faster right answers score more.</b>',
    'qz.openTitle': 'Quizzes open now', 'qz.connecting': 'Connecting...', 'qz.noRooms': 'No quiz is open right now. When the host opens one, it shows up here.',
    'qz.offline': 'Cannot reach the server. You can still practice alone.',
    'qz.hostTitle': '🎤 Host a quiz', 'qz.hostNote': 'For Harry and R4s: open a quiz room, then press Start when everyone is in.',
    'qz.hostGuest': 'Guests can join a quiz. Sign in as a member to host one.',
    'qz.hostBtn': '🎤 Open a quiz room', 'qz.soloTitle': 'Practice alone', 'qz.soloBtn': '▶ Practice (10 questions)',
    'qz.best': 'Your best practice score: {n}', 'qz.back': 'Back to town',
    'qz.quizOf': "{name}'s quiz", 'qz.roomInfo': '{n} players · {state}', 'qz.stWait': 'waiting', 'qz.stPlay': 'playing',
    'qz.join': 'Join', 'qz.waiting': 'Waiting for the host to start...', 'qz.hostWait': 'Players are joining. Start when everyone is in!',
    'qz.howMany': 'How many questions:', 'qz.howLong': 'Seconds per question:', 'qz.all': 'All ({n})',
    'qz.players': 'Players in the room: {n}', 'qz.start': '▶ Start the quiz', 'qz.leave': 'Leave', 'qz.host': '🎤 Host',
    'qz.qnum': 'Q {i}/{n}', 'qz.score': '⭐ {n}', 'qz.reveal': 'Show answer', 'qz.next': 'Next ▶', 'qz.lastNext': 'See results 🏆',
    'qz.endNow': 'End quiz', 'qz.top': '🏆 Top players',
    'qz.answered': 'Answered: {a} / {n}', 'qz.locked': 'Answer sent! Waiting for the others...', 'qz.pick': 'Pick an answer! (keys 1-4)',
    'qz.right': '⭕ Right! +{n}', 'qz.wrong': '❌ Not this time', 'qz.late': '⏰ Time is up', 'qz.watch': 'Read the question out loud! Players answer on their phones.',
    'qz.finalTitle': '🎉 Final results', 'qz.finalMe': 'You: {place} · {n} points', 'qz.finalSolo': 'Your score: {n} points ({r}/{q} right)',
    'qz.newBest': '🎉 New best!', 'qz.again': 'Play again', 'qz.menu': 'Menu',
    'qz.hostLeft': 'The host left, so the quiz ended.', 'qz.ended': 'The quiz ended.', 'qz.full': 'Could not join that quiz.',
    'qz.p1': '1st', 'qz.p2': '2nd', 'qz.p3': '3rd', 'qz.pn': '{n}th', 'qz.you': ' (you)', 'qz.lateJoin': 'You joined in the middle: you start at 0 points.'
  },
  ko: {
    'qz.exit': '✕ 마을', 'qz.title': '❓ 발프 퀴즈 나이트',
    'qz.intro': '행사용 퀴즈예요! <b>방장</b>(Harry 또는 R4)이 퀴즈 방을 열고 문제를 읽어 주면, 모두 자기 폰으로 답해요. <b>빨리 맞힐수록 점수가 높아요.</b>',
    'qz.openTitle': '지금 열린 퀴즈', 'qz.connecting': '연결 중...', 'qz.noRooms': '아직 열린 퀴즈가 없어요. 방장이 방을 열면 여기에 나타나요.',
    'qz.offline': '서버에 연결할 수 없어요. 혼자 연습은 할 수 있어요.',
    'qz.hostTitle': '🎤 퀴즈 열기 (방장)', 'qz.hostNote': 'Harry와 R4용이에요. 퀴즈 방을 연 뒤, 모두 들어오면 시작을 누르세요.',
    'qz.hostGuest': '손님도 퀴즈에 참가할 수 있어요. 방장은 멤버로 로그인해야 할 수 있어요.',
    'qz.hostBtn': '🎤 퀴즈 방 열기', 'qz.soloTitle': '혼자 연습하기', 'qz.soloBtn': '▶ 연습하기 (10문제)',
    'qz.best': '내 연습 최고 점수: {n}', 'qz.back': '마을로 돌아가기',
    'qz.quizOf': '{name}의 퀴즈', 'qz.roomInfo': '{n}명 · {state}', 'qz.stWait': '대기 중', 'qz.stPlay': '진행 중',
    'qz.join': '참가', 'qz.waiting': '방장이 시작하기를 기다리는 중...', 'qz.hostWait': '참가자가 들어오고 있어요. 다 모이면 시작하세요!',
    'qz.howMany': '문제 수:', 'qz.howLong': '문제당 시간(초):', 'qz.all': '전부 ({n})',
    'qz.players': '들어온 사람: {n}명', 'qz.start': '▶ 퀴즈 시작', 'qz.leave': '나가기', 'qz.host': '🎤 방장',
    'qz.qnum': '{i}/{n}번 문제', 'qz.score': '⭐ {n}', 'qz.reveal': '정답 공개', 'qz.next': '다음 문제 ▶', 'qz.lastNext': '최종 결과 보기 🏆',
    'qz.endNow': '퀴즈 끝내기', 'qz.top': '🏆 현재 순위',
    'qz.answered': '답한 사람: {a} / {n}', 'qz.locked': '답을 보냈어요! 다른 사람을 기다리는 중...', 'qz.pick': '답을 고르세요! (키보드 1-4)',
    'qz.right': '⭕ 정답! +{n}', 'qz.wrong': '❌ 아쉬워요, 오답!', 'qz.late': '⏰ 시간이 끝났어요', 'qz.watch': '문제를 소리 내어 읽어 주세요! 참가자는 각자 폰으로 답해요.',
    'qz.finalTitle': '🎉 최종 결과', 'qz.finalMe': '나: {place} · {n}점', 'qz.finalSolo': '내 점수: {n}점 ({r}/{q} 정답)',
    'qz.newBest': '🎉 최고 기록!', 'qz.again': '다시 하기', 'qz.menu': '메뉴',
    'qz.hostLeft': '방장이 나가서 퀴즈가 끝났어요.', 'qz.ended': '퀴즈가 끝났어요.', 'qz.full': '그 퀴즈에 들어갈 수 없어요.',
    'qz.p1': '1등', 'qz.p2': '2등', 'qz.p3': '3등', 'qz.pn': '{n}등', 'qz.you': ' (나)', 'qz.lateJoin': '중간에 들어왔어요. 0점부터 시작해요.'
  }
});

(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const pick = v => VALPLang.pick(v);
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const params = new URLSearchParams(location.search);
  const TEST = params.get('test') && !/github\.io$/i.test(location.hostname);   // ?test=1&name=X: local test page only

  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (!me && TEST) me = { game_name: params.get('name') || 'Tester', character_id: params.get('guest') ? 'guest_girl' : 'fruckee', sprite_url: null, is_guest: !!params.get('guest') };
  if (!me) { location.replace('login.html'); return; }
  const ME = me.game_name;
  const spriteOf = (url, charId) => url || (charId ? `images/character/${charId}_pixel.png` : 'images/character/guest_boy_pixel.png');
  const MY_SPRITE = spriteOf(me.sprite_url, me.character_id);
  const CAN_HOST = !me.is_guest;
  const BANK = ((window.VALP_QUIZ && window.VALP_QUIZ.questions) || []).filter(q => q && q.q && Array.isArray(q.a) && q.a.length >= 2 && q.c >= 0 && q.c < q.a.length);
  const BEST_KEY = 'valp_best_quiz';
  const KEYS = ['1', '2', '3', '4'];
  const placeText = p => p === 1 ? tr('qz.p1') : p === 2 ? tr('qz.p2') : p === 3 ? tr('qz.p3') : tr('qz.pn', { n: p });
  const fmt = n => Number(n || 0).toLocaleString('en-US');
  const sb = VALP.sb;

  // ---------- little sounds (Web Audio, no files) ----------
  let soundOn = localStorage.getItem('valp_quiz_sound') !== 'off', actx = null;
  const soundLabel = () => { $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; };
  soundLabel();
  $('soundBtn').onclick = () => { soundOn = !soundOn; localStorage.setItem('valp_quiz_sound', soundOn ? 'on' : 'off'); soundLabel(); };
  function beep(notes) {
    if (!soundOn) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      let t = actx.currentTime;
      for (const [f, d, type] of notes) {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = type || 'square'; o.frequency.value = f;
        g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d);
        t += d * 0.9;
      }
    } catch (e) { /* no sound */ }
  }
  const SND = {
    q: () => beep([[523, .09], [784, .12]]), tick: () => beep([[880, .04, 'triangle']]), lock: () => beep([[660, .06]]),
    right: () => beep([[523, .08], [659, .08], [784, .16]]), wrong: () => beep([[220, .18, 'sawtooth']]),
    end: () => beep([[523, .1], [659, .1], [784, .1], [1047, .3]])
  };
  function confetti() {
    const em = ['🎉', '⭐', '🐸', '✨', '🎊'];
    for (let k = 0; k < 26; k++) {
      const d = document.createElement('div'); d.className = 'confetti'; d.textContent = em[k % em.length];
      d.style.left = Math.random() * 100 + 'vw'; d.style.animationDuration = (1.8 + Math.random() * 1.8) + 's'; d.style.animationDelay = Math.random() * .6 + 's';
      document.body.appendChild(d); setTimeout(() => d.remove(), 4400);
    }
  }

  // ---------- screens ----------
  const show = id => ['menu', 'wait', 'play', 'final'].forEach(x => { $(x).hidden = x !== id; });
  let mode = 'menu';          // menu | solo | host | player
  let view = null;            // what the question screen shows: { ph: 'q'|'reveal', i, n, tag, q, a, t, endAt, c, cnt, board }
  let myAns = null;           // { i, k, ms } my answer to the current question
  let shownAt = 0;            // when the current question appeared on my screen
  let tickTimer = null;

  function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // pick n questions and mix each one's answers (the right answer moves too)
  function makeSet(n) {
    return shuffle(BANK).slice(0, n).map(src => {
      const order = shuffle(src.a.map((_, k) => k));
      return { tag: src.tag || '', q: src.q, a: order.map(k => src.a[k]), c: order.indexOf(src.c) };
    });
  }
  const gainFor = (ms, t) => 500 + Math.round(500 * Math.max(0, 1 - ms / t));

  function updateBest() {
    const b = Number(localStorage.getItem(BEST_KEY) || 0);
    $('bestLine').textContent = b ? tr('qz.best', { n: fmt(b) }) : '';
  }

  // ---------- the question screen (same for everyone) ----------
  function drawQuestion() {
    const v = view; if (!v) return;
    $('qNum').textContent = tr('qz.qnum', { i: v.i + 1, n: v.n });
    $('qTag').textContent = pick(v.tag) || '❓'; $('qTag').hidden = !v.tag;
    $('qText').textContent = pick(v.q);
    const box = $('answers'); box.innerHTML = '';
    const total = v.cnt ? v.cnt.reduce((s, x) => s + x, 0) : 0;
    v.a.forEach((txt, k) => {
      const b = document.createElement('button'); b.type = 'button';
      b.className = 'ans a' + k;
      b.innerHTML = `<span class="k">${k + 1}</span>${esc(pick(txt))}<span class="bar"></span><span class="n"></span>`;
      const mine = myAns && myAns.i === v.i && myAns.k === k;
      if (mine) b.classList.add('mine');
      if (v.ph === 'reveal') {
        b.classList.add(k === v.c ? 'right' : 'dim');
        if (v.cnt) { b.querySelector('.n').textContent = v.cnt[k] || 0; setTimeout(() => { b.querySelector('.bar').style.width = (total ? 100 * (v.cnt[k] || 0) / total : 0) + '%'; }, 30); }
      } else if (myAns && myAns.i === v.i && !mine) b.classList.add('dim');
      b.disabled = mode === 'host' || v.ph !== 'q' || !!(myAns && myAns.i === v.i);
      b.onclick = () => answer(k);
      box.appendChild(b);
    });
    $('hostBar').hidden = mode !== 'host';
    if (mode === 'host') {
      $('revealBtn').hidden = v.ph !== 'q';
      $('nextBtn').hidden = v.ph !== 'reveal';
      $('nextBtn').textContent = v.i + 1 >= v.n ? tr('qz.lastNext') : tr('qz.next');
    }
    drawStatus(); drawRank(); tick();
  }
  function drawStatus() {
    const v = view, st = $('status'); st.className = 'status';
    if (!v) return;
    if (mode === 'host') {
      st.textContent = v.ph === 'q' ? tr('qz.answered', { a: H.answers.size, n: H.players().length }) + ' · ' + tr('qz.watch') : '';
      return;
    }
    const mine = myAns && myAns.i === v.i ? myAns : null;
    if (v.ph === 'q') st.textContent = mine ? tr('qz.locked') : tr('qz.pick');
    else if (!mine) { st.textContent = tr('qz.late'); st.classList.add('bad'); }
    else if (mine.k === v.c) { st.textContent = tr('qz.right', { n: v.gain != null ? v.gain : gainFor(mine.ms, v.t) }); st.classList.add('good'); }
    else { st.textContent = tr('qz.wrong'); st.classList.add('bad'); }
    const myRow = (v.board || []).find(r => r[0] === ME);
    $('qScore').textContent = mode === 'solo' ? tr('qz.score', { n: fmt(S.score) }) : myRow ? tr('qz.score', { n: fmt(myRow[1]) }) : '';
  }
  function rankRows(board, max) {
    return board.slice(0, max).map(r => `<li class="${r[0] === ME ? 'me' : ''}">${VALP.sprite(r[3], 30, r[0])}<span>${esc(r[0])}${r[0] === ME ? esc(tr('qz.you')) : ''}</span><i>${r[2] ? '+' + fmt(r[2]) : ''}</i><b>${fmt(r[1])}</b></li>`).join('');
  }
  function drawRank() {
    const v = view, show = v && v.ph === 'reveal' && v.board && v.board.length && mode !== 'solo';
    $('miniRank').hidden = !show;
    if (show) $('miniRankList').innerHTML = rankRows(v.board, mode === 'host' ? 10 : 5);
  }
  // the clock bar (the host's clock is the real one; mine only draws it)
  function tick() {
    clearInterval(tickTimer);
    const v = view, bar = $('timer');
    const paint = () => {
      if (!view || view !== v) return;
      const left = v.ph === 'q' ? Math.max(0, v.endAt - Date.now()) : 0;
      bar.firstElementChild.style.width = (v.ph === 'q' ? 100 * left / v.t : 0) + '%';
      bar.classList.toggle('low', left < 4000);
      if (v.ph === 'q') {
        const sec = Math.ceil(left / 1000);
        if (sec !== v.lastSec) { v.lastSec = sec; if (sec > 0 && sec <= 3) SND.tick(); }
      }
      if (v.ph === 'q' && left <= 0) {
        clearInterval(tickTimer);
        if (mode === 'host') H.reveal(); else if (mode === 'solo') soloReveal();
      }
    };
    paint();
    if (v && v.ph === 'q') tickTimer = setInterval(paint, 200);
  }

  function answer(k) {
    const v = view;
    if (!v || v.ph !== 'q' || mode === 'host' || (myAns && myAns.i === v.i) || k >= v.a.length) return;
    const ms = Math.min(v.t, Math.max(0, Date.now() - shownAt));
    myAns = { i: v.i, k, ms };
    SND.lock();
    if (mode === 'solo') { soloReveal(); return; }
    P.send(myAns);
    drawQuestion();
  }
  document.addEventListener('keydown', e => {
    if ($('play').hidden || e.target.tagName === 'INPUT') return;
    const k = KEYS.indexOf(e.key);
    if (k >= 0) { answer(k); return; }
    if (mode === 'host' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); (view.ph === 'q' ? $('revealBtn') : $('nextBtn')).click(); }
  });

  function showFinal(board, extraLine) {
    clearInterval(tickTimer);
    show('final');
    const top = board.slice(0, 3);
    const order = [1, 0, 2].filter(i => top[i]);
    $('podium').innerHTML = order.map(i => `<div class="p${i + 1}">${VALP.sprite(top[i][3], 56, top[i][0])}<div class="nm">${esc(top[i][0])}</div><div class="step">${i + 1}<br><small>${fmt(top[i][1])}</small></div></div>`).join('');
    $('podium').hidden = mode === 'solo';
    const myIdx = board.findIndex(r => r[0] === ME);
    $('finalMe').innerHTML = extraLine || (myIdx >= 0 ? esc(tr('qz.finalMe', { place: placeText(myIdx + 1), n: fmt(board[myIdx][1]) })) : '');
    $('finalList').innerHTML = mode === 'solo' ? '' : rankRows(board.map(r => [r[0], r[1], 0, r[3]]), 50);
    $('againBtn').hidden = mode === 'player';
    SND.end();
    if (mode === 'solo' || myIdx === 0 || mode === 'host') confetti();
  }

  // ---------- practice alone ----------
  const S = { set: [], i: 0, score: 0, right: 0 };
  function soloStart() {
    leaveRoom(); mode = 'solo';
    S.set = makeSet(Math.min(10, BANK.length)); S.i = 0; S.score = 0; S.right = 0;
    show('play'); soloQuestion();
  }
  function soloQuestion() {
    const q = S.set[S.i];
    view = { ph: 'q', i: S.i, n: S.set.length, tag: q.tag, q: q.q, a: q.a, t: 15000, endAt: Date.now() + 15000 };
    myAns = null; shownAt = Date.now(); SND.q(); drawQuestion();
  }
  function soloReveal() {
    const v = view; if (!v || v.ph !== 'q') return;
    const q = S.set[S.i];
    v.ph = 'reveal'; v.c = q.c; v.cnt = null;
    if (myAns && myAns.k === q.c) { v.gain = gainFor(myAns.ms, v.t); S.score += v.gain; S.right++; SND.right(); } else SND.wrong();
    drawQuestion();
    setTimeout(() => {
      if (mode !== 'solo' || view !== v) return;
      S.i++;
      if (S.i < S.set.length) { soloQuestion(); return; }
      const best = Number(localStorage.getItem(BEST_KEY) || 0);
      let line = esc(tr('qz.finalSolo', { n: fmt(S.score), r: S.right, q: S.set.length }));
      if (S.score > best) { localStorage.setItem(BEST_KEY, String(S.score)); line += '<br>' + esc(tr('qz.newBest')); }
      view = null; showFinal([], line); updateBest();
    }, 1800);
  }

  // ---------- lobby: who is hosting ----------
  let lobby = null, lobbyReady = false, myRoomId = null, lastTracked = '';
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const hosting = mode === 'host' && myRoomId;
    const info = { name: ME, sprite: MY_SPRITE, room: hosting ? myRoomId : null, n: hosting ? H.players().length : 0, ph: hosting ? H.ph : null };
    const key = JSON.stringify(info);
    if (key === lastTracked) return;     // nothing changed: send nothing
    lastTracked = key;
    lobby.track(info).catch(() => { lastTracked = ''; });
  }
  function renderLobby() {
    if (!lobby) return;
    const list = Object.values(lobby.presenceState()).map(a => a[a.length - 1]).filter(x => x && x.room && x.name !== ME);
    $('lobbyHint').textContent = list.length ? '' : tr('qz.noRooms');
    const ul = $('roomList'); ul.innerHTML = '';
    for (const x of list) {
      const li = document.createElement('li');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(tr('qz.quizOf', { name: x.name }))}<br><i class="hint">${esc(tr('qz.roomInfo', { n: x.n || 0, state: x.ph === 'wait' ? tr('qz.stWait') : tr('qz.stPlay') }))}</i></span>`;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small gold'; b.textContent = tr('qz.join');
      b.onclick = () => joinRoom(x.room, x.name);
      li.appendChild(b); ul.appendChild(li);
    }
  }
  function startLobby() {
    try {
      lobby = sb.channel('quiz-lobby', { config: { presence: { key: ME } } });
      lobby.on('presence', { event: 'sync' }, renderLobby)
        .subscribe(st => {
          if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
          else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('qz.offline');
        });
    } catch (e) { $('lobbyHint').textContent = tr('qz.offline'); }
  }

  // ---------- a quiz room ----------
  let room = null, hostName = null, sawHost = false;
  function people() {
    if (!room) return [];
    return Object.values(room.presenceState()).map(a => a[a.length - 1]).filter(x => x && x.name);
  }
  function leaveRoom() {
    if (room) { try { room.untrack(); sb.removeChannel(room); } catch (e) { /* ignore */ } }
    room = null; hostName = null; sawHost = false; myRoomId = null; view = null; myAns = null;
    clearInterval(tickTimer);
    trackLobby();
  }
  function backToMenu(note) {
    leaveRoom(); mode = 'menu'; show('menu'); updateBest(); renderLobby();
    if (note) $('lobbyHint').textContent = note;
  }
  function openChannel(id, onReady) {
    room = sb.channel('quiz-room-' + id, { config: { presence: { key: ME }, broadcast: { self: false } } });
    const r = room;
    r.on('presence', { event: 'sync' }, () => { if (r === room) onPeople(); })
      .on('broadcast', { event: 'st' }, ({ payload }) => { if (r === room && mode === 'player') P.onState(payload); })
      .on('broadcast', { event: 'ans' }, ({ payload }) => { if (r === room && mode === 'host') H.onAnswer(payload); })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: ME, sprite: MY_SPRITE, host: mode === 'host' }); onReady && onReady(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('qz.offline'));
      });
  }
  function drawWait() {
    const list = people();
    const pl = list.filter(x => !x.host);
    $('playerCount').textContent = tr('qz.players', { n: pl.length });
    $('waitList').innerHTML = list.sort((a, b) => (b.host ? 1 : 0) - (a.host ? 1 : 0)).map(x =>
      `<li>${VALP.sprite(x.sprite, 36, x.name)}<span>${esc(x.name)}${x.host ? ' · ' + esc(tr('qz.host')) : ''}${x.name === ME ? esc(tr('qz.you')) : ''}</span></li>`).join('');
  }
  function onPeople() {
    const list = people();
    if (mode === 'player') {
      if (list.some(x => x.name === hostName)) sawHost = true;
      else if (sawHost) { backToMenu(tr('qz.hostLeft')); return; }
    }
    if (!$('wait').hidden) drawWait();
    if (mode === 'host') H.onPeople(list);
  }
  $('waitCancel').onclick = () => backToMenu();

  // ----- host (the referee) -----
  const H = {
    ph: 'wait', set: [], i: 0, t: 15000, count: 20, endAt: 0,
    answers: new Map(),      // name -> { k, ms } for the current question
    scores: new Map(),       // name -> { s, sp, gain }
    known: new Set(),        // names already sent the current screen (so a newcomer gets it)
    players() { return people().filter(x => !x.host); },
    board() {
      for (const p of this.players()) if (!this.scores.has(p.name)) this.scores.set(p.name, { s: 0, sp: p.sprite, gain: 0 });
      return [...this.scores.entries()].map(([n, x]) => [n, x.s, x.gain, x.sp]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    },
    payload() {
      const base = { ph: this.ph, n: this.set.length, i: this.i, host: ME };
      if (this.ph === 'wait') return base;
      if (this.ph === 'end') return { ...base, board: this.board() };
      const q = this.set[this.i];
      const p = { ...base, tag: q.tag, q: q.q, a: q.a, t: this.t, left: Math.max(0, this.endAt - Date.now()) };
      if (this.ph === 'reveal') {
        const cnt = q.a.map(() => 0); for (const x of this.answers.values()) if (cnt[x.k] != null) cnt[x.k]++;
        Object.assign(p, { c: q.c, cnt, board: this.board() });
      }
      return p;
    },
    send() { if (room) room.send({ type: 'broadcast', event: 'st', payload: this.payload() }).catch(() => {}); this.known = new Set(this.players().map(x => x.name)); trackLobby(); },
    open() {
      if (!CAN_HOST || !BANK.length) return;
      leaveRoom(); mode = 'host';
      this.ph = 'wait'; this.set = []; this.i = 0; this.scores = new Map(); this.answers = new Map();
      myRoomId = Math.random().toString(16).slice(2, 8); hostName = ME;
      $('waitTitle').textContent = pick(window.VALP_QUIZ.title);
      $('waitHost').textContent = tr('qz.quizOf', { name: ME });
      $('waitText').textContent = tr('qz.hostWait');
      $('hostOpts').hidden = false; $('startBtn').hidden = false;
      drawOpts(); show('wait'); drawWait();
      openChannel(myRoomId, () => { this.send(); });
    },
    start() {
      this.set = makeSet(Math.min(this.count, BANK.length)); this.i = -1;
      this.scores = new Map(); this.board();
      this.next();
    },
    next() {
      if (this.ph === 'q') return;
      this.i++;
      if (this.i >= this.set.length) { this.finish(); return; }
      this.ph = 'q'; this.answers = new Map(); this.endAt = Date.now() + this.t;
      for (const x of this.scores.values()) x.gain = 0;
      this.send();
      const q = this.set[this.i];
      view = { ph: 'q', i: this.i, n: this.set.length, tag: q.tag, q: q.q, a: q.a, t: this.t, endAt: this.endAt };
      myAns = null; SND.q(); show('play'); drawQuestion();
    },
    onAnswer(m) {
      if (this.ph !== 'q' || !m || m.i !== this.i || typeof m.from !== 'string') return;
      const p = this.players().find(x => x.name === m.from);
      if (!p || this.answers.has(m.from)) return;
      const q = this.set[this.i], k = Number(m.k), ms = Math.min(this.t, Math.max(0, Number(m.ms) || 0));
      if (!(k >= 0 && k < q.a.length)) return;
      this.answers.set(m.from, { k, ms });
      if (!this.scores.has(m.from)) this.scores.set(m.from, { s: 0, sp: p.sprite, gain: 0 });
      drawStatus();
      if (this.answers.size >= this.players().length) this.reveal();   // everyone answered: no need to wait
    },
    reveal() {
      if (this.ph !== 'q') return;
      this.ph = 'reveal'; this.endAt = Date.now();
      const q = this.set[this.i];
      for (const [n, a] of this.answers) {
        const x = this.scores.get(n);
        if (x) { x.gain = a.k === q.c ? gainFor(a.ms, this.t) : 0; x.s += x.gain; }
      }
      this.send();
      const p = this.payload();
      view = { ...view, ph: 'reveal', c: p.c, cnt: p.cnt, board: p.board };
      SND.right(); drawQuestion();
    },
    finish() {
      this.ph = 'end'; this.send();
      showFinal(this.board());
    },
    onPeople(list) {
      if (!$('wait').hidden) drawWait();
      if (this.ph === 'q') drawStatus();
      trackLobby();
      // someone new came in: send them the current screen
      const fresh = list.some(x => !x.host && !this.known.has(x.name));
      if (fresh) this.send();
      // the last one still thinking left: reveal now
      if (this.ph === 'q' && this.players().length && this.answers.size >= this.players().length) this.reveal();
    }
  };
  function drawOpts() {
    const counts = [10, 15, 20].filter(n => n < BANK.length).concat([BANK.length]);
    if (!counts.includes(H.count)) H.count = Math.min(20, BANK.length);
    $('countOpts').innerHTML = '';
    for (const n of counts) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost' + (n === H.count ? ' on' : '');
      b.textContent = n === BANK.length ? tr('qz.all', { n }) : n;
      b.onclick = () => { H.count = n; drawOpts(); };
      $('countOpts').appendChild(b);
    }
    $('timeOpts').innerHTML = '';
    for (const s of [10, 15, 20, 30]) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost' + (s * 1000 === H.t ? ' on' : '');
      b.textContent = s; b.onclick = () => { H.t = s * 1000; drawOpts(); };
      $('timeOpts').appendChild(b);
    }
  }
  $('startBtn').onclick = () => { if (mode === 'host' && H.ph === 'wait') H.start(); };
  $('revealBtn').onclick = () => H.reveal();
  $('nextBtn').onclick = () => H.next();
  $('endBtn').onclick = () => { if (mode === 'host') H.finish(); };

  // ----- player -----
  const P = {
    lastKey: '',
    send(a) { if (room) room.send({ type: 'broadcast', event: 'ans', payload: { from: ME, i: a.i, k: a.k, ms: a.ms } }).catch(() => {}); },
    onState(s) {
      if (!s || typeof s.ph !== 'string') return;
      if (s.host && hostName && s.host !== hostName) return;
      const key = s.ph + ':' + s.i;
      if (s.ph === 'wait') { show('wait'); drawWait(); this.lastKey = key; return; }
      if (s.ph === 'end') { if (this.lastKey !== key) { this.lastKey = key; view = null; showFinal(s.board || []); } return; }
      if (!Array.isArray(s.a)) return;
      const same = this.lastKey === key;
      const t = Math.max(1000, Number(s.t) || 15000);
      if (s.ph === 'q' && !same) {
        view = { ph: 'q', i: s.i, n: s.n, tag: s.tag, q: s.q, a: s.a, t, endAt: Date.now() + Math.min(t, Number(s.left) || 0) };
        shownAt = Date.now();   // answer speed counts from when the question reached my screen
        myAns = null;
        SND.q(); show('play'); drawQuestion();
      } else if (s.ph === 'reveal' && !same) {
        const mine = myAns && myAns.i === s.i;
        const row = (s.board || []).find(r => r[0] === ME);
        view = { ph: 'reveal', i: s.i, n: s.n, tag: s.tag, q: s.q, a: s.a, t, endAt: 0, c: s.c, cnt: s.cnt, board: s.board, gain: row ? row[2] : null };
        if (mine && myAns.k === s.c) SND.right(); else SND.wrong();
        show('play'); drawQuestion();
      }
      this.lastKey = key;
    }
  };
  function joinRoom(id, host) {
    leaveRoom(); mode = 'player'; P.lastKey = '';
    hostName = host;
    $('waitTitle').textContent = pick(window.VALP_QUIZ.title);
    $('waitHost').textContent = tr('qz.quizOf', { name: host });
    $('waitText').textContent = tr('qz.waiting');
    $('hostOpts').hidden = true; $('startBtn').hidden = true;
    show('wait'); drawWait();
    openChannel(id);
    // if the host never shows up, go back
    setTimeout(() => { if (mode === 'player' && room && !sawHost) backToMenu(tr('qz.full')); }, 12000);
  }

  // ---------- menu ----------
  $('soloBtn').onclick = soloStart;
  $('hostBtn').onclick = () => H.open();
  $('hostBtn').hidden = !CAN_HOST;
  $('hostNote').textContent = CAN_HOST ? tr('qz.hostNote') : tr('qz.hostGuest');
  $('againBtn').onclick = () => { if (mode === 'solo') soloStart(); else if (mode === 'host') { H.ph = 'wait'; H.set = []; H.send(); show('wait'); drawWait(); } };
  $('menuBtn').onclick = () => backToMenu();
  VALPLang.onChange(() => {
    $('hostNote').textContent = CAN_HOST ? tr('qz.hostNote') : tr('qz.hostGuest');
    updateBest(); renderLobby();
    if (!$('play').hidden) drawQuestion();
    if (!$('wait').hidden) { drawWait(); if (mode === 'host') drawOpts(); }
  });
  updateBest();
  startLobby();
})();
