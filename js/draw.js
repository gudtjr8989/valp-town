// VALP Draw & Guess (draw.html).
//   Anyone (members and guests) can open a room. Players take turns: the drawer picks one of 3 secret words and draws it,
//   everyone else types guesses in Korean or English. The room opener's browser is the referee (keeps the turn order,
//   the clock, checks guesses and keeps the scores). The referee plays too, but its screen never shows the word unless it draws.
//
//   Channels (Supabase realtime, broadcast + presence, no database):
//     'draw-lobby'          presence: who is here, and which rooms are open
//     'draw-room-<id>'      presence: the players in the room
//        'st'   referee -> all : the screen everyone should show (sent only when it changes)
//        'pk'   drawer -> referee : the word I picked { tn, k }
//        'gs'   player -> referee : a guess or a chat line { t }
//        'chat' referee -> all : a wrong guess / chat line to show, or "X guessed it!"
//        'ink'  drawer -> all : new pen points, batched every 150 ms while the pen moves (about 6 small sends a second)
//        'undo' / 'clr'  drawer -> all
//        'sync' referee -> newcomers : the whole drawing so far
//        'kick' referee -> one player : leave this room (the opener tapped ✕, or the room is locked)
//   Room ids are 4-letter codes (js/party.js): players can type the code or open an invite link draw.html?room=CODE.
//   A 6-player game with 2 rounds is roughly 12 turns x (40 ink + 10 other) sends: far below the realtime limits.
//   Practice drawing alone works without any connection.
VALPLang.add({
  en: {
    'dr.exit': '✕ Town', 'dr.title': '🎨 Draw & Guess',
    'dr.intro': 'One player draws a <b>secret word</b>, everyone else types guesses. You can guess in <b>Korean or English</b>! Faster guesses score more, and the drawer scores for every right guess.',
    'dr.openTitle': 'Rooms open now', 'dr.connecting': 'Connecting...', 'dr.noRooms': 'No room is open right now. Open one and call your friends!',
    'dr.offline': 'Cannot reach the server. You can still practice drawing alone.',
    'dr.hostBtn': '🎨 Open a room', 'dr.soloTitle': 'Draw alone', 'dr.soloBtn': '✏️ Practice drawing', 'dr.back': 'Back to town',
    'dr.roomOf': "{name}'s room", 'dr.roomInfo': '{n} players · {state}', 'dr.stWait': 'waiting', 'dr.stPlay': 'playing', 'dr.join': 'Join', 'dr.full': 'Full',
    'dr.waiting': 'Waiting for {name} to start...', 'dr.hostWait': 'Call your friends! Start when 2 or more are in.',
    'dr.howRounds': 'Rounds (everyone draws once per round):', 'dr.howLong': 'Seconds to draw:',
    'dr.players': 'Players in the room: {n}', 'dr.need2': 'Players in the room: {n} (need 2 or more)', 'dr.start': '▶ Start', 'dr.leave': 'Leave', 'dr.host': '👑 Room owner',
    'dr.round': 'Round {r}/{R}', 'dr.isDrawing': '✏️ {name} is drawing', 'dr.youDraw': '✏️ Your turn to draw!',
    'dr.pickTitle': 'Pick a word to draw:', 'dr.picking': '{name} is picking a word...',
    'dr.drawThis': 'Draw this:', 'dr.letters': '{ko} letters · {en} letters',
    'dr.wordWas': 'The word was', 'dr.nobody': 'Nobody got it this time!', 'dr.everyone': 'Everyone got it! 🎉',
    'dr.guessPh': 'Type your guess...', 'dr.chatPh': 'Say something...', 'dr.drawerPh': 'You are drawing! No hints in chat 🤫', 'dr.gotPh': 'You got it! Wait for the others 😄',
    'dr.send': 'Send', 'dr.gotIt': '🎉 {name} guessed it!', 'dr.youGot': '🎉 You got it! +{n}', 'dr.near': '{t} ← so close!',
    'dr.joined': '{name} came in', 'dr.left': '{name} left', 'dr.drawerLeft': 'The drawer left, next turn!',
    'dr.pen': 'Pen', 'dr.eraser': '🧽', 'dr.undo': '↶ Undo', 'dr.clear': '🗑 Clear',
    'dr.newWord': '🎲 New word', 'dr.save': '💾 Save picture', 'dr.soloHint': 'Practice: draw the word, then save it or try a new one!',
    'dr.finalTitle': '🎉 Final results', 'dr.finalMe': 'You: {place} · {n} points', 'dr.again': 'Play again', 'dr.menu': 'Menu',
    'dr.hostLeft': 'The room owner left, so the game ended.', 'dr.cantJoin': 'Could not join that room.',
    'dr.p1': '1st', 'dr.p2': '2nd', 'dr.p3': '3rd', 'dr.pn': '{n}th', 'dr.you': ' (you)'
  },
  ko: {
    'dr.exit': '✕ 마을', 'dr.title': '🎨 그림 맞히기',
    'dr.intro': '한 명이 <b>비밀 단어</b>를 그리면, 나머지가 맞혀요. <b>한국어나 영어</b> 둘 다 정답이에요! 빨리 맞힐수록 점수가 높고, 그린 사람도 맞힌 사람마다 점수를 받아요.',
    'dr.openTitle': '지금 열린 방', 'dr.connecting': '연결 중...', 'dr.noRooms': '아직 열린 방이 없어요. 방을 열고 친구들을 불러 보세요!',
    'dr.offline': '서버에 연결할 수 없어요. 혼자 그리기는 할 수 있어요.',
    'dr.hostBtn': '🎨 방 열기', 'dr.soloTitle': '혼자 그려 보기', 'dr.soloBtn': '✏️ 그리기 연습', 'dr.back': '마을로 돌아가기',
    'dr.roomOf': '{name}의 방', 'dr.roomInfo': '{n}명 · {state}', 'dr.stWait': '대기 중', 'dr.stPlay': '게임 중', 'dr.join': '참가', 'dr.full': '꽉 참',
    'dr.waiting': '{name}님이 시작하기를 기다리는 중...', 'dr.hostWait': '친구들을 불러 주세요! 2명 이상 모이면 시작할 수 있어요.',
    'dr.howRounds': '라운드 수 (한 라운드에 모두 한 번씩 그려요):', 'dr.howLong': '그리는 시간(초):',
    'dr.players': '들어온 사람: {n}명', 'dr.need2': '들어온 사람: {n}명 (2명 이상 필요)', 'dr.start': '▶ 시작', 'dr.leave': '나가기', 'dr.host': '👑 방장',
    'dr.round': '{r}/{R} 라운드', 'dr.isDrawing': '✏️ {name}님이 그리는 중', 'dr.youDraw': '✏️ 내가 그릴 차례!',
    'dr.pickTitle': '그릴 단어를 고르세요:', 'dr.picking': '{name}님이 단어를 고르는 중...',
    'dr.drawThis': '이걸 그리세요:', 'dr.letters': '{ko}글자 · {en} letters',
    'dr.wordWas': '정답은', 'dr.nobody': '이번엔 아무도 못 맞혔어요!', 'dr.everyone': '모두 맞혔어요! 🎉',
    'dr.guessPh': '정답을 입력하세요...', 'dr.chatPh': '채팅하기...', 'dr.drawerPh': '그리는 중이에요! 채팅으로 힌트 금지 🤫', 'dr.gotPh': '맞혔어요! 다른 사람을 기다려요 😄',
    'dr.send': '보내기', 'dr.gotIt': '🎉 {name}님이 맞혔어요!', 'dr.youGot': '🎉 정답! +{n}', 'dr.near': '{t} ← 거의 맞았어요!',
    'dr.joined': '{name}님이 들어왔어요', 'dr.left': '{name}님이 나갔어요', 'dr.drawerLeft': '그리는 사람이 나가서 다음 차례로 넘어가요!',
    'dr.pen': '펜', 'dr.eraser': '🧽', 'dr.undo': '↶ 되돌리기', 'dr.clear': '🗑 지우기',
    'dr.newWord': '🎲 다른 단어', 'dr.save': '💾 그림 저장', 'dr.soloHint': '연습: 단어를 그려 보고, 저장하거나 다른 단어를 골라 보세요!',
    'dr.finalTitle': '🎉 최종 결과', 'dr.finalMe': '나: {place} · {n}점', 'dr.again': '다시 하기', 'dr.menu': '메뉴',
    'dr.hostLeft': '방장이 나가서 게임이 끝났어요.', 'dr.cantJoin': '그 방에 들어갈 수 없어요.',
    'dr.p1': '1등', 'dr.p2': '2등', 'dr.p3': '3등', 'dr.pn': '{n}등', 'dr.you': ' (나)'
  },
  // Tiếng Việt (no vi text = English)
  vi: {
    'dr.exit': '✕ Thị trấn', 'dr.title': '🎨 Vẽ và Đoán', 'dr.intro': 'Một người vẽ một <b>từ bí mật</b>, những người khác gõ để đoán. Bạn có thể đoán bằng <b>tiếng Anh hoặc tiếng Hàn</b>! Đoán càng nhanh càng nhiều điểm, và người vẽ được điểm mỗi khi có người đoán đúng.',
    'dr.openTitle': 'Phòng đang mở', 'dr.connecting': 'Đang kết nối...', 'dr.noRooms': 'Hiện chưa có phòng nào mở. Hãy mở một phòng và gọi bạn bè!',
    'dr.offline': 'Không kết nối được máy chủ. Bạn vẫn có thể tập vẽ một mình.', 'dr.hostBtn': '🎨 Mở phòng', 'dr.soloTitle': 'Vẽ một mình',
    'dr.soloBtn': '✏️ Tập vẽ', 'dr.back': 'Về thị trấn', 'dr.roomOf': 'Phòng của {name}', 'dr.roomInfo': '{n} người · {state}',
    'dr.stWait': 'đang chờ', 'dr.stPlay': 'đang chơi', 'dr.join': 'Vào', 'dr.full': 'Đầy', 'dr.waiting': 'Đang chờ {name} bắt đầu...',
    'dr.hostWait': 'Gọi bạn bè đi! Bắt đầu khi có từ 2 người trở lên.', 'dr.howRounds': 'Số vòng (mỗi vòng ai cũng vẽ một lần):',
    'dr.howLong': 'Số giây để vẽ:', 'dr.players': 'Người trong phòng: {n}', 'dr.need2': 'Người trong phòng: {n} (cần từ 2 người)',
    'dr.start': '▶ Bắt đầu', 'dr.leave': 'Rời đi', 'dr.host': '👑 Chủ phòng', 'dr.round': 'Vòng {r}/{R}', 'dr.isDrawing': '✏️ {name} đang vẽ',
    'dr.youDraw': '✏️ Đến lượt bạn vẽ!', 'dr.pickTitle': 'Chọn một từ để vẽ:', 'dr.picking': '{name} đang chọn từ...',
    'dr.drawThis': 'Hãy vẽ:', 'dr.letters': '{ko} chữ (Hàn) · {en} chữ cái (Anh)', 'dr.wordWas': 'Từ đó là', 'dr.nobody': 'Lần này không ai đoán được!',
    'dr.everyone': 'Ai cũng đoán đúng! 🎉', 'dr.guessPh': 'Gõ câu trả lời...', 'dr.chatPh': 'Nói gì đó...', 'dr.drawerPh': 'Bạn đang vẽ! Không được gợi ý trong chat 🤫',
    'dr.gotPh': 'Bạn đoán đúng rồi! Chờ mọi người nhé 😄', 'dr.send': 'Gửi', 'dr.gotIt': '🎉 {name} đoán đúng!', 'dr.youGot': '🎉 Bạn đoán đúng! +{n}',
    'dr.near': '{t} ← gần đúng rồi!', 'dr.joined': '{name} đã vào', 'dr.left': '{name} đã rời đi', 'dr.drawerLeft': 'Người vẽ đã rời đi, sang lượt tiếp!',
    'dr.pen': 'Bút', 'dr.eraser': '🧽', 'dr.undo': '↶ Hoàn tác', 'dr.clear': '🗑 Xóa hết', 'dr.newWord': '🎲 Từ mới',
    'dr.save': '💾 Lưu tranh', 'dr.soloHint': 'Luyện tập: vẽ từ được cho, rồi lưu lại hoặc thử từ mới!', 'dr.finalTitle': '🎉 Kết quả cuối cùng',
    'dr.finalMe': 'Bạn: hạng {place} · {n} điểm', 'dr.again': 'Chơi lại', 'dr.menu': 'Menu', 'dr.hostLeft': 'Chủ phòng đã rời đi nên trò chơi kết thúc.',
    'dr.cantJoin': 'Không vào được phòng đó.', 'dr.p1': '1', 'dr.p2': '2', 'dr.p3': '3', 'dr.pn': '{n}', 'dr.you': ' (bạn)'
  }
});

(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const params = new URLSearchParams(location.search);
  const TEST = params.get('test') && !/github\.io$/i.test(location.hostname);

  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (!me && TEST) me = { game_name: params.get('name') || 'Tester', character_id: 'fruckee', sprite_url: null, is_guest: false };
  if (!me) { location.replace('login.html'); return; }
  const ME = me.game_name;
  const MY_SPRITE = me.sprite_url || (me.character_id ? `images/character/${me.character_id}_pixel.png` : 'images/character/guest_boy_pixel.png');
  const sb = VALP.sb;
  const GAME = 'draw', KIT = VALPParty.sfx(() => soundOn);
  const fmt = n => Number(n || 0).toLocaleString('en-US');
  const placeText = p => p === 1 ? tr('dr.p1') : p === 2 ? tr('dr.p2') : p === 3 ? tr('dr.p3') : tr('dr.pn', { n: p });
  const MAX_PLAYERS = 12, PICK_MS = 15000, REVEAL_MS = 5000;

  // ---------- words ----------
  const WORDS = (window.VALP_DRAW_WORDS || []).map(s => {
    const [ko, en] = String(s).split('/');
    return { ko: ko.split('|').map(x => x.trim()).filter(Boolean), en: (en || '').split('|').map(x => x.trim()).filter(Boolean) };
  }).filter(w => w.ko.length && w.en.length);
  const norm = s => String(s || '').normalize('NFC').toLowerCase().replace(/[^0-9a-z\uac00-\ud7a3\u3131-\u318e]/g, '');
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 9;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  // 'hit' = right, 'near' = one letter off, '' = no
  function check(guess, w) {
    const g = norm(guess); if (!g) return '';
    let near = false;
    for (const t of [...w.ko, ...w.en].map(norm)) {
      if (!t) continue;
      if (g === t || g === t + 's' || g + 's' === t || g === t + 'es') return 'hit';
      if (t.length >= 3 && lev(g, t) === 1) near = true;
    }
    return near ? 'near' : '';
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wordLabel = w => w ? `${w.ko[0]} / ${w.en[0]}` : '';

  // ---------- little sounds (Web Audio, no files) ----------
  let soundOn = localStorage.getItem('valp_draw_sound') !== 'off', actx = null;
  const soundLabel = () => { $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; };
  soundLabel();
  $('soundBtn').onclick = () => { soundOn = !soundOn; localStorage.setItem('valp_draw_sound', soundOn ? 'on' : 'off'); soundLabel(); };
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
    turn: () => beep([[523, .09], [784, .12]]), tick: () => beep([[880, .04, 'triangle']]),
    ok: () => KIT.ding(), mine: () => KIT.good(),
    reveal: () => beep([[392, .1], [330, .16]]), end: () => KIT.fanfare()
  };
  function confetti() {
    const em = ['🎉', '🎨', '🐸', '✨', '🖍️'];
    for (let k = 0; k < 26; k++) {
      const d = document.createElement('div'); d.className = 'confetti'; d.textContent = em[k % em.length];
      d.style.left = Math.random() * 100 + 'vw'; d.style.animationDuration = (1.8 + Math.random() * 1.8) + 's'; d.style.animationDelay = Math.random() * .6 + 's';
      document.body.appendChild(d); setTimeout(() => d.remove(), 4400);
    }
  }

  // ---------- the canvas (coordinates 0-1000 on the wire, 800 px inside the canvas) ----------
  const cv = $('cv'), cx = cv.getContext('2d');
  const SCALE = cv.width / 1000;
  const COLORS = ['#1d2340', '#ffffff', '#e5533d', '#f39c34', '#ffd23f', '#5cc45c', '#2e9e5b', '#4aa3ff', '#2e5cc7', '#9b5de5', '#ff8fc8', '#8b5a2b', '#9aa1ad'];
  const SIZES = [4, 10, 22, 44];
  let strokes = [];            // [{ id, c, w, p: [x, y, x, y, ...] }]
  let pen = { c: COLORS[0], w: SIZES[1], eraser: false };
  let canDraw = false;
  function clearCanvas() { cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); }
  function drawSeg(s, from) {   // draw stroke s from point index `from` (in pairs)
    const p = s.p; if (p.length < 2) return;
    cx.strokeStyle = s.c; cx.fillStyle = s.c; cx.lineWidth = s.w * SCALE; cx.lineCap = 'round'; cx.lineJoin = 'round';
    const n = p.length / 2;
    if (n === 1 || (from === 0 && n === 1)) { cx.beginPath(); cx.arc(p[0] * SCALE, p[1] * SCALE, s.w * SCALE / 2, 0, Math.PI * 2); cx.fill(); return; }
    const i0 = Math.max(0, from - 1);
    cx.beginPath(); cx.moveTo(p[i0 * 2] * SCALE, p[i0 * 2 + 1] * SCALE);
    for (let i = i0 + 1; i < n; i++) cx.lineTo(p[i * 2] * SCALE, p[i * 2 + 1] * SCALE);
    cx.stroke();
  }
  function redraw() { clearCanvas(); for (const s of strokes) drawSeg(s, 0); }
  clearCanvas();

  // drawing with mouse / finger / pen
  let curStroke = null, pending = null, flushTimer = null, strokeSeq = 0, inkTurn = 0;
  const toPt = e => { const r = cv.getBoundingClientRect(); return [Math.round(Math.max(0, Math.min(1000, (e.clientX - r.left) / r.width * 1000))), Math.round(Math.max(0, Math.min(1000, (e.clientY - r.top) / r.height * 1000)))]; };
  cv.addEventListener('pointerdown', e => {
    if (!canDraw) return;
    e.preventDefault(); cv.setPointerCapture(e.pointerId);
    const [x, y] = toPt(e);
    curStroke = { id: ME + ':' + (++strokeSeq), c: pen.eraser ? '#ffffff' : pen.c, w: pen.eraser ? Math.max(22, pen.w) : pen.w, p: [x, y] };
    strokes.push(curStroke); drawSeg(curStroke, 0);
    pending = { s: curStroke.id, c: curStroke.c, w: curStroke.w, p: [x, y] };
    scheduleFlush();
  });
  cv.addEventListener('pointermove', e => {
    if (!curStroke || !canDraw) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) {
      const [x, y] = toPt(ev), p = curStroke.p, lx = p[p.length - 2], ly = p[p.length - 1];
      if (Math.abs(x - lx) + Math.abs(y - ly) < 5) continue;
      const before = p.length / 2;
      p.push(x, y); drawSeg(curStroke, before);
      if (!pending) pending = { s: curStroke.id, c: curStroke.c, w: curStroke.w, p: [] };
      pending.p.push(x, y);
    }
    scheduleFlush();
  });
  const endStroke = () => { if (curStroke) { curStroke = null; flushInk(); } };
  cv.addEventListener('pointerup', endStroke); cv.addEventListener('pointercancel', endStroke); cv.addEventListener('lostpointercapture', endStroke);
  function scheduleFlush() { if (!flushTimer) flushTimer = setTimeout(flushInk, 150); }
  function flushInk() {
    clearTimeout(flushTimer); flushTimer = null;
    if (!pending || !pending.p.length) { pending = null; return; }
    if (mode === 'host' || mode === 'player') roomSend('ink', { tn: inkTurn, ...pending });
    pending = null;
  }
  function onInk(m) {
    if (!m || m.tn !== inkTurn || !Array.isArray(m.p) || typeof m.s !== 'string') return;
    let s = strokes.find(x => x.id === m.s);
    const pts = m.p.slice(0, 4000).map(v => Math.max(0, Math.min(1000, Number(v) || 0)));
    if (!s) { s = { id: m.s, c: /^#[0-9a-f]{6}$/i.test(m.c) ? m.c : '#1d2340', w: Math.max(1, Math.min(60, Number(m.w) || 8)), p: [] }; strokes.push(s); }
    const before = s.p.length / 2;
    for (let i = 0; i + 1 < pts.length; i += 2) s.p.push(pts[i], pts[i + 1]);
    drawSeg(s, before);
  }
  function onUndo(m) { if (!m || m.tn !== inkTurn) return; strokes = strokes.filter(x => x.id !== m.s); redraw(); }
  function onClr(m) { if (!m || m.tn !== inkTurn) return; strokes = []; redraw(); }
  function onSync(m) {
    if (!m || !Array.isArray(m.to) || !m.to.includes(ME) || m.tn !== inkTurn || !Array.isArray(m.strokes)) return;
    strokes = []; for (const s of m.strokes) onInk({ tn: inkTurn, s: s.id, c: s.c, w: s.w, p: s.p });
  }

  // the drawing tools
  function buildTools() {
    const box = $('tools'); box.innerHTML = '';
    for (const c of COLORS) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sw' + (!pen.eraser && pen.c === c ? ' on' : '');
      b.style.background = c; b.onclick = () => { pen.c = c; pen.eraser = false; buildTools(); };
      box.appendChild(b);
    }
    for (const w of SIZES) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sz' + (pen.w === w ? ' on' : '');
      const d = Math.max(4, Math.round(w / 2)); b.innerHTML = `<i style="width:${d}px;height:${d}px"></i>`;
      b.onclick = () => { pen.w = w; buildTools(); };
      box.appendChild(b);
    }
    const er = document.createElement('button'); er.type = 'button'; er.className = 'btn ' + (pen.eraser ? 'gold' : 'ghost'); er.textContent = tr('dr.eraser');
    er.onclick = () => { pen.eraser = !pen.eraser; buildTools(); }; box.appendChild(er);
    const un = document.createElement('button'); un.type = 'button'; un.className = 'btn ghost'; un.textContent = tr('dr.undo');
    un.onclick = () => {
      if (!canDraw) return;
      const mine = [...strokes].reverse().find(s => s.id.startsWith(ME + ':')); if (!mine) return;
      flushInk(); strokes = strokes.filter(s => s !== mine); redraw();
      if (mode !== 'solo') roomSend('undo', { tn: inkTurn, s: mine.id });
    };
    box.appendChild(un);
    const cl = document.createElement('button'); cl.type = 'button'; cl.className = 'btn red'; cl.textContent = tr('dr.clear');
    cl.onclick = () => { if (!canDraw) return; flushInk(); strokes = []; redraw(); if (mode !== 'solo') roomSend('clr', { tn: inkTurn }); };
    box.appendChild(cl);
  }
  function setDrawing(on) {
    canDraw = on; cv.classList.toggle('view', !on); $('tools').hidden = !on;
    if (on) buildTools(); else endStroke();
  }
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'z' && canDraw) { e.preventDefault(); const u = [...$('tools').querySelectorAll('.btn')][1]; if (u) u.click(); }
  });

  // ---------- screens ----------
  const show = id => { ['menu', 'wait', 'game', 'final'].forEach(x => { $(x).hidden = x !== id; }); drawCodeUI(); };
  let mode = 'menu';          // menu | solo | host | player
  let view = null;            // the latest screen from the referee
  let endAt = 0, lastSec = -1, myWord = null, myChoices = null, clockTimer = null;

  function chatLine(html, cls) {
    const box = $('chat'), d = document.createElement('div');
    if (cls) d.className = cls;
    d.innerHTML = html; box.appendChild(d);
    while (box.children.length > 80) box.firstChild.remove();
    box.scrollTop = box.scrollHeight;
  }

  // ---------- practice alone ----------
  function soloWord() {
    myWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    strokes = []; redraw(); renderSolo();
  }
  function renderSolo() {
    $('roundText').textContent = ''; $('drawerText').textContent = tr('dr.soloHint'); $('clock').textContent = '';
    $('word').innerHTML = `<small>${esc(tr('dr.drawThis'))}</small>${esc(wordLabel(myWord))}`;
    $('plist').innerHTML = ''; $('chat').hidden = true; $('guessForm').hidden = true; $('soloBtns').hidden = false; $('overlay').hidden = true;
  }
  function soloStart() {
    leaveRoom(); mode = 'solo'; inkTurn = 0; show('game'); setDrawing(true); soloWord();
  }
  $('newWordBtn').onclick = soloWord;
  $('saveBtn').onclick = () => {
    const a = document.createElement('a');
    a.download = 'valp_drawing_' + (myWord ? myWord.en[0].replace(/\W+/g, '_') : 'art') + '.png';
    a.href = cv.toDataURL('image/png'); a.click();
  };

  // ---------- lobby ----------
  let lobby = null, lobbyReady = false, myRoomId = null, lastTracked = '';
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const hosting = mode === 'host' && myRoomId;
    const info = { name: ME, sprite: MY_SPRITE, room: hosting ? myRoomId : null, n: hosting ? people().length : 0, ph: hosting ? H.ph : null, lock: hosting && H.locked ? 1 : 0 };
    const key = JSON.stringify(info);
    if (key === lastTracked) return;
    lastTracked = key;
    lobby.track(info).catch(() => { lastTracked = ''; });
  }
  // a note that stays on the menu until the next room (kicked, locked, no such code)
  let lobbyNote = '';
  const setNote = t => { lobbyNote = t || ''; $('lobbyHint').textContent = lobbyNote; };
  const lobbyRooms = () => lobby ? Object.values(lobby.presenceState()).map(a => a[a.length - 1]).filter(x => x && x.room && x.name !== ME) : [];
  function renderLobby() {
    if (!lobby) return;
    const list = lobbyRooms();
    if (mode === 'menu') $('lobbyHint').textContent = lobbyNote || (list.length ? '' : tr('dr.noRooms'));
    const ul = $('roomList'); ul.innerHTML = '';
    for (const x of list) {
      const li = document.createElement('li');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(tr('dr.roomOf', { name: x.name }))} <span class="pt-chip">${esc(x.room)}</span><br><i class="hint">${x.lock ? '🔒 ' : ''}${esc(tr('dr.roomInfo', { n: x.n || 0, state: x.ph === 'wait' ? tr('dr.stWait') : tr('dr.stPlay') }))}</i></span>`;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small gold';
      const full = (x.n || 0) >= MAX_PLAYERS;
      b.textContent = x.lock ? '🔒' : full ? tr('dr.full') : tr('dr.join'); b.disabled = full || !!x.lock;
      b.onclick = () => joinRoom(x.room, x.name);
      li.appendChild(b); ul.appendChild(li);
    }
    tryCode();
  }
  // join by code: typed in the menu, or from an invite link (?room=CODE). Waits a few seconds for the lobby to fill.
  let wantCode = VALPParty.wantedRoom(), wantUntil = Date.now() + 8000;
  function tryCode(final) {
    if (!wantCode || mode !== 'menu' || !lobbyReady) return;
    const x = lobbyRooms().find(r => String(r.room).toUpperCase() === wantCode);
    if (x) {
      wantCode = '';
      if (x.lock) setNote(tr('pt.locked'));
      else if ((x.n || 0) >= MAX_PLAYERS) setNote(tr('dr.cantJoin'));
      else joinRoom(x.room, x.name);
      return;
    }
    if (final || Date.now() > wantUntil) { setNote(tr('pt.noCode', { c: wantCode })); wantCode = ''; }
    else setNote(tr('pt.lookFor', { c: wantCode }));
  }
  setInterval(() => { if (wantCode) tryCode(); }, 1000);
  $('codeForm').onsubmit = e => {
    e.preventDefault();
    const c = VALPParty.cleanCode($('codeIn').value); if (!c) return;
    $('codeIn').value = ''; $('codeIn').blur();
    wantCode = c; wantUntil = Date.now() + (lobbyReady ? 2500 : 8000); tryCode();
  };
  function startLobby() {
    try {
      lobby = sb.channel('draw-lobby', { config: { presence: { key: ME } } });
      lobby.on('presence', { event: 'sync' }, renderLobby)
        .subscribe(st => {
          if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
          else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('dr.offline');
        });
    } catch (e) { $('lobbyHint').textContent = tr('dr.offline'); }
  }

  // ---------- a room ----------
  let room = null, hostName = null, sawHost = false, known = new Set(), roomCode = '';
  function rawPeople() {
    if (!room) return [];
    return Object.values(room.presenceState()).map(a => a[a.length - 1]).filter(x => x && x.name);
  }
  // the room opener leaves out anyone it removed (or newcomers while the room is locked)
  const people = () => rawPeople().filter(x => mode !== 'host' || x.host || H.ok(x.name));
  function roomSend(ev, payload) { if (room) room.send({ type: 'broadcast', event: ev, payload: { from: ME, ...payload } }).catch(() => {}); }
  function leaveRoom() {
    lobbyNote = '';
    if (room) { try { room.untrack(); sb.removeChannel(room); } catch (e) { /* ignore */ } }
    room = null; hostName = null; sawHost = false; myRoomId = null; view = null; known = new Set(); roomCode = '';
    clearInterval(clockTimer); clearInterval(H.timer); H.timer = null; VALPParty.stopCountdown();
    setDrawing(false); $('chat').innerHTML = '';
    trackLobby();
  }
  function backToMenu(note) {
    leaveRoom(); mode = 'menu'; show('menu'); renderLobby();
    if (note) setNote(note);
  }
  function openChannel(id, onReady) {
    room = sb.channel('draw-room-' + id, { config: { presence: { key: ME }, broadcast: { self: false } } });
    roomCode = String(id);
    const r = room, on = (ev, fn) => r.on('broadcast', { event: ev }, ({ payload }) => { if (r === room && payload) fn(payload); });
    r.on('presence', { event: 'sync' }, () => { if (r === room) onPeople(); });
    on('st', p => { if (mode === 'player' && p.host === hostName) onState(p); });
    on('chat', p => { if (p.from === hostName) onChat(p); });
    on('ink', p => { if (view && p.from === view.dr) onInk(p); });
    on('undo', p => { if (view && p.from === view.dr) onUndo(p); });
    on('clr', p => { if (view && p.from === view.dr) onClr(p); });
    on('sync', p => { if (p.from === hostName) onSync(p); });
    on('pk', p => { if (mode === 'host') H.onPick(p); });
    on('gs', p => { if (mode === 'host') H.onGuess(p); });
    on('kick', p => {
      if (mode !== 'player' || p.from !== hostName || p.to !== ME) return;
      VALPParty.markKicked(GAME, roomCode); KIT.kick(); backToMenu(tr(p.why === 'lock' ? 'pt.locked' : 'pt.kicked'));
    });
    r.subscribe(st => {
      if (r !== room) return;
      if (st === 'SUBSCRIBED') { r.track({ name: ME, sprite: MY_SPRITE, host: mode === 'host' }); onReady && onReady(); }
      else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('dr.offline'));
    });
  }
  function drawWait() {
    const list = people();
    $('playerCount').textContent = tr(list.length < 2 ? 'dr.need2' : 'dr.players', { n: list.length });
    $('waitList').innerHTML = list.slice().sort((a, b) => (b.host ? 1 : 0) - (a.host ? 1 : 0)).map(x =>
      `<li>${VALP.sprite(x.sprite, 36, x.name)}<span>${esc(x.name)}${x.host ? ' · ' + esc(tr('dr.host')) : ''}${x.name === ME ? esc(tr('dr.you')) : ''}</span>${mode === 'host' && !x.host ? VALPParty.kickBtn(x.name) : ''}</li>`).join('');
    if (mode === 'host') $('startBtn').disabled = list.length < 2;
    drawCodeUI();
  }
  // the room code: big in the waiting room, a small chip in the top bar during the game (tap = share the invite link)
  function drawCodeUI() {
    const inRoom = (mode === 'host' || mode === 'player') && !!roomCode;
    $('codeBox').hidden = !inRoom || $('wait').hidden;
    $('codeChip').hidden = !inRoom || !$('wait').hidden || !$('final').hidden;
    if (!inRoom) return;
    $('codeBig').textContent = roomCode; $('codeChip').textContent = '# ' + roomCode;
    $('lockBtn').hidden = mode !== 'host';
    $('lockBtn').textContent = H.locked ? tr('pt.unlock') : tr('pt.lock');
    $('lockBtn').classList.toggle('on', H.locked);
  }
  $('shareBtn').onclick = () => { if (roomCode) VALPParty.share(roomCode); };
  $('codeChip').onclick = () => { if (roomCode) VALPParty.share(roomCode); };
  $('lockBtn').onclick = () => { if (mode === 'host') H.setLock(!H.locked); };
  VALPParty.onKick(name => { if (mode === 'host') H.kick(name); });
  function onPeople() {
    const list = people(), names = new Set(list.map(x => x.name));
    if (mode === 'player') {
      if (names.has(hostName)) sawHost = true;
      else if (sawHost) { backToMenu(tr('dr.hostLeft')); return; }
    }
    if (!$('game').hidden) {
      for (const n of names) if (!known.has(n) && known.size) chatLine(esc(tr('dr.joined', { name: n })), 'sys');
      for (const n of known) if (!names.has(n)) chatLine(esc(tr('dr.left', { name: n })), 'sys');
    }
    const fresh = [...names].filter(n => !known.has(n));
    if (known.size && fresh.some(n => n !== ME)) KIT.join();
    else if ([...known].some(n => !names.has(n))) KIT.leave();
    known = names;
    if (!$('wait').hidden) drawWait();
    if (mode === 'host') { for (const x of rawPeople()) if (!x.host && !H.ok(x.name)) H.sendKick(x.name, H.banned.has(x.name) ? 'kick' : 'lock'); H.onPeople(fresh); }
  }
  $('waitCancel').onclick = () => backToMenu();
  $('leaveBtn').onclick = () => backToMenu();

  // ---------- what everyone shows (from the referee's 'st') ----------
  function onState(s) {
    if (!s || typeof s.ph !== 'string') return;
    const prev = view; view = s;
    if (s.ph === 'wait') { setDrawing(false); show('wait'); drawWait(); return; }
    if (s.ph === 'count') {
      setDrawing(false); show('wait'); drawWait();
      if (!prev || prev.ph !== 'count') VALPParty.countdown(Math.max(1, Math.round((Number(s.left) || 3000) / 1000)), KIT, tr('pt.ready'));
      return;
    }
    if (s.ph === 'end') { setDrawing(false); showFinal(s.board || []); return; }
    endAt = Date.now() + Math.max(0, Number(s.left) || 0);
    if (!prev || prev.tn !== s.tn) {               // a new turn: clean paper
      inkTurn = s.tn; strokes = []; redraw(); myWord = null; myChoices = null;
      if (s.ph === 'pick') { KIT.whoosh(); VALPParty.toast(s.dr === ME ? tr('dr.youDraw') : tr('dr.isDrawing', { name: s.dr }), s.dr === ME ? 'gold' : ''); }
    }
    if (s.ph === 'pick' && s.dr === ME && Array.isArray(s.ch)) myChoices = s.ch;
    if (s.ph === 'draw' && s.dr === ME && !myWord && myChoices && myChoices[s.wk]) myWord = myChoices[s.wk];
    const newReveal = s.ph === 'reveal' && (!prev || prev.ph !== 'reveal' || prev.tn !== s.tn);
    if ($('game').hidden) show('game');
    setDrawing(s.ph === 'draw' && s.dr === ME);
    render();
    startClock();
    if (newReveal) {
      const okN = (s.board || []).filter(r => r[4]).length, others = (s.board || []).length - 1;
      VALPParty.enter($('overlay').querySelector('.reveal'));
      if (okN === 0) SND.reveal(); else if (okN >= others) { KIT.good(); VALPParty.flash('gold'); } else KIT.ding();
    }
  }
  function render() {
    const s = view; if (!s || mode === 'solo') return;
    $('chat').hidden = false; $('guessForm').hidden = false; $('soloBtns').hidden = true;
    $('roundText').textContent = tr('dr.round', { r: s.r, R: s.R });
    $('drawerText').textContent = s.dr === ME ? tr('dr.youDraw') : tr('dr.isDrawing', { name: s.dr });
    // the word line
    const w = $('word');
    if (s.ph === 'draw' && s.dr === ME && myWord) w.innerHTML = `<small>${esc(tr('dr.drawThis'))}</small>${esc(myWord.ko[0])} / <span class="en">${esc(myWord.en[0])}</span>`;
    else if ((s.ph === 'draw' || s.ph === 'reveal') && s.mask) {
      const m = s.ph === 'reveal' && s.w ? { k: s.w.ko[0], e: s.w.en[0] } : s.mask;
      const sp = t => esc(String(t).split('').join(' ')).replace(/ {3}/g, '&nbsp;&nbsp;&nbsp;');
      w.innerHTML = `${sp(m.k)} &nbsp;/&nbsp; <span class="en">${sp(m.e)}</span><small>${esc(tr('dr.letters', { ko: s.len ? s.len[0] : '', en: s.len ? s.len[1] : '' }))}</small>`;
    } else w.innerHTML = '&nbsp;';
    // the overlay over the paper
    const ov = $('overlay');
    if (s.ph === 'pick') {
      ov.hidden = false;
      if (s.dr === ME && myChoices) {
        ov.innerHTML = `<div>${esc(tr('dr.pickTitle'))}</div><div class="choices"></div>`;
        myChoices.forEach((cw, k) => {
          const b = document.createElement('button'); b.type = 'button'; b.className = 'btn gold'; b.textContent = wordLabel(cw);
          b.onclick = () => { if (mode === 'host') H.onPick({ from: ME, tn: s.tn, k }); else roomSend('pk', { tn: s.tn, k }); ov.querySelectorAll('button').forEach(x => { x.disabled = true; }); };
          ov.querySelector('.choices').appendChild(b);
        });
      } else {
        const p = (s.board || []).find(r => r[0] === s.dr);
        ov.innerHTML = `${p ? VALP.sprite(p[3], 64, s.dr) : ''}<div>${esc(tr('dr.picking', { name: s.dr }))}</div>`;
      }
    } else if (s.ph === 'reveal') {
      ov.hidden = false;
      const okN = (s.board || []).filter(r => r[4]).length, others = (s.board || []).length - 1;
      ov.innerHTML = `<div>${esc(tr('dr.wordWas'))}</div><div class="reveal">${esc(wordLabel(s.w))}</div><div>${esc(s.gone ? tr('dr.drawerLeft') : okN === 0 ? tr('dr.nobody') : okN >= others ? tr('dr.everyone') : '')}</div>`;
    } else ov.hidden = true;
    // players
    $('plist').innerHTML = (s.board || []).map(r => `<li class="${r[4] ? 'ok' : ''} ${r[0] === ME ? 'me' : ''}">${VALP.sprite(r[3], 28, r[0])}<span>${r[0] === s.dr ? '✏️ ' : r[4] ? '✅ ' : ''}${esc(r[0])}</span>${r[2] ? `<i>+${fmt(r[2])}</i>` : ''}<b>${fmt(r[1])}</b>${mode === 'host' && r[0] !== ME ? VALPParty.kickBtn(r[0]) : ''}</li>`).join('');
    // the guess box
    const mineRow = (s.board || []).find(r => r[0] === ME), inp = $('guessIn');
    const locked = s.ph === 'draw' && (s.dr === ME || (mineRow && mineRow[4]));
    inp.disabled = !!locked; $('guessForm').querySelector('button').disabled = !!locked;
    inp.placeholder = s.ph !== 'draw' ? tr('dr.chatPh') : s.dr === ME ? tr('dr.drawerPh') : mineRow && mineRow[4] ? tr('dr.gotPh') : tr('dr.guessPh');
  }
  function startClock() {
    clearInterval(clockTimer);
    const paint = () => {
      const s = view; if (!s) return;
      const left = Math.max(0, endAt - Date.now()), sec = Math.ceil(left / 1000);
      $('clock').textContent = s.ph === 'draw' || s.ph === 'pick' ? '⏱ ' + sec : '';
      $('clock').classList.toggle('low', s.ph === 'draw' && sec <= 10);
      if (s.ph === 'draw' && sec !== lastSec) { lastSec = sec; if (sec > 0 && sec <= 5) SND.tick(); }
    };
    paint(); clockTimer = setInterval(paint, 250);
  }
  function onChat(m) {
    if (m.to && m.to !== ME) return;
    if (m.ok) {
      if (m.n === ME) { chatLine(esc(tr('dr.youGot', { n: fmt(m.gain) })), 'ok'); SND.mine(); VALPParty.flash('good'); VALPParty.pop('+' + fmt(m.gain), $('cv')); }
      else {
        chatLine(esc(tr('dr.gotIt', { name: m.n })), 'ok'); SND.ok();
        if (view && view.dr === ME) VALPParty.pop('+50 🎨', $('cv'), 'gold');
      }
    } else if (m.near) chatLine(esc(tr('dr.near', { t: m.t })), 'near');
    else if (typeof m.t === 'string') chatLine(`<b>${esc(m.n)}:</b> ${esc(window.VALPFilter ? VALPFilter.clean(m.t) : m.t)}`);   // 🙊 word filter
  }
  let lastGuessAt = 0;
  $('guessForm').onsubmit = e => {
    e.preventDefault();
    const inp = $('guessIn'), t = inp.value.trim().slice(0, 40);
    if (!t || Date.now() - lastGuessAt < 600) return;
    lastGuessAt = Date.now(); inp.value = '';
    if (mode === 'host') H.onGuess({ from: ME, t });
    else if (mode === 'player') roomSend('gs', { t });
  };

  function showFinal(board) {
    clearInterval(clockTimer);
    show('final');
    const top = board.slice(0, 3), order = [1, 0, 2].filter(i => top[i]);
    $('podium').innerHTML = order.map(i => `<div class="p${i + 1}">${VALP.sprite(top[i][3], 56, top[i][0])}<div class="nm">${esc(top[i][0])}</div><div class="step">${i + 1}<br><small>${fmt(top[i][1])}</small></div></div>`).join('');
    const myIdx = board.findIndex(r => r[0] === ME);
    $('finalMe').textContent = myIdx >= 0 ? tr('dr.finalMe', { place: placeText(myIdx + 1), n: fmt(board[myIdx][1]) }) : '';
    $('finalList').innerHTML = board.map(r => `<li>${VALP.sprite(r[3], 30, r[0])}<span>${esc(r[0])}${r[0] === ME ? esc(tr('dr.you')) : ''}</span><b>${fmt(r[1])}</b></li>`).join('');
    $('againBtn').hidden = mode !== 'host';
    $('quickBtn').hidden = mode !== 'host';
    $('finalHint').hidden = mode !== 'player';
    $('finalList').querySelectorAll('li').forEach((li, i) => { li.classList.add('pt-in'); li.style.animationDelay = (1.6 + i * 0.08) + 's'; });
    VALPParty.podium($('podium'), KIT);
    if (myIdx === 0) setTimeout(confetti, 1400);
    if (myIdx >= 0) { const k = 'valp_best_draw', b = Number(localStorage.getItem(k) || 0); if (board[myIdx][1] > b) localStorage.setItem(k, String(board[myIdx][1])); }
  }

  // ---------- the referee (the room opener's browser) ----------
  const H = {
    ph: 'wait', R: 2, T: 80000, r: 1, tn: 0, order: [], turn: -1, dr: null, ch: [], wk: -1, word: null,
    endAt: 0, startAt: 0, scores: new Map(), got: new Map(), drawerGain: 0, hints: 0, open: { k: new Set(), e: new Set() }, gone: false, timer: null,
    banned: new Set(), locked: false, allowed: new Set(), kickedAt: new Map(),
    ok(name) { return !this.banned.has(name) && !(this.locked && !this.allowed.has(name)); },
    sendKick(name, why) {
      const t = this.kickedAt.get(name) || 0; if (Date.now() - t < 3000) return;
      this.kickedAt.set(name, Date.now());
      roomSend('kick', { to: name, why });
    },
    kick(name) {
      if (!name || name === ME) return;
      this.banned.add(name); this.kickedAt.delete(name); this.sendKick(name, 'kick');
      this.scores.delete(name); this.got.delete(name);
      this.order = this.order.filter(n => n !== name);
      KIT.kick(); VALPParty.toast(tr('pt.removed', { name }), 'bad');
      onPeople();
    },
    setLock(on) {
      this.locked = on; this.allowed = new Set(rawPeople().map(x => x.name));
      if (on) VALPParty.toast(tr('pt.lockHint'));
      drawCodeUI(); trackLobby();
    },
    names() { return people().map(x => x.name); },
    spriteOf(n) { const p = people().find(x => x.name === n); return p ? p.sprite : (this.scores.get(n) || {}).sp; },
    board() {
      for (const p of people()) if (!this.scores.has(p.name)) this.scores.set(p.name, { s: 0, sp: p.sprite });
      const here = new Set(this.names());
      return [...this.scores.entries()].filter(([n]) => here.has(n) || this.ph === 'end')
        .map(([n, x]) => [n, x.s, n === this.dr ? this.drawerGain : (this.got.get(n) || 0), x.sp, this.got.has(n) ? 1 : 0])
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    },
    mask() {
      const m = (t, open) => t.split('').map((c, i) => c === ' ' ? ' ' : open.has(i) ? c : '_').join('');
      return { k: m(this.word.ko[0], this.open.k), e: m(this.word.en[0], this.open.e) };
    },
    payload() {
      const p = { ph: this.ph, host: ME, r: this.r, R: this.R, tn: this.tn, dr: this.dr, left: Math.max(0, this.endAt - Date.now()), board: this.board() };
      if (this.ph === 'pick') p.ch = this.ch;
      if (this.ph === 'draw') { p.wk = this.wk; p.mask = this.mask(); }
      if (this.ph === 'draw' || this.ph === 'reveal') p.len = [this.word.ko[0].replace(/ /g, '').length, this.word.en[0].replace(/ /g, '').length];
      if (this.ph === 'reveal') { p.w = this.word; p.mask = this.mask(); p.gone = this.gone; }
      return p;
    },
    send() { const p = this.payload(); roomSend('st', p); onState(p); trackLobby(); },
    chat(m) { roomSend('chat', m); onChat({ from: ME, ...m }); },
    openRoom() {
      leaveRoom(); mode = 'host';
      this.ph = 'wait'; this.scores = new Map(); this.got = new Map(); this.dr = null;
      this.banned = new Set(); this.locked = false; this.kickedAt = new Map();
      myRoomId = VALPParty.newCode(lobbyRooms().map(x => x.room)); hostName = ME;
      $('waitHost').textContent = tr('dr.roomOf', { name: ME });
      $('waitText').textContent = tr('dr.hostWait');
      $('hostOpts').hidden = false; $('startBtn').hidden = false;
      drawOpts(); show('wait'); drawWait();
      openChannel(myRoomId, () => { this.send(); });
    },
    // 3-2-1 for everyone, then the first turn
    start() {
      if (people().length < 2 || this.ph === 'count') return;
      this.ph = 'count'; this.endAt = Date.now() + 3000;
      this.send();
      setTimeout(() => { if (mode === 'host' && this.ph === 'count') this.go(); }, 3400);
    },
    go() {
      if (people().length < 2) { this.ph = 'wait'; this.send(); return; }
      this.scores = new Map(); this.order = shuffle(this.names()); this.turn = -1; this.r = 1; this.board();
      clearInterval(this.timer); this.timer = setInterval(() => this.tick(), 250);
      this.nextTurn();
    },
    nextTurn() {
      const here = new Set(this.names());
      for (const n of here) if (!this.order.includes(n)) this.order.push(n);
      if (here.size < 2) { this.finish(); return; }
      do {
        this.turn++;
        if (this.turn >= this.order.length) { this.turn = 0; this.r++; }
        if (this.r > this.R) { this.finish(); return; }
      } while (!here.has(this.order[this.turn]));
      this.tn++; this.dr = this.order[this.turn]; this.got = new Map(); this.drawerGain = 0; this.word = null; this.wk = -1; this.gone = false;
      this.ch = shuffle(WORDS).slice(0, 3);
      this.ph = 'pick'; this.endAt = Date.now() + PICK_MS;
      this.send();
    },
    onPick(m) {
      if (this.ph !== 'pick' || !m || m.from !== this.dr || m.tn !== this.tn) return;
      const k = Number(m.k); if (!(k >= 0 && k < this.ch.length)) return;
      this.beginDraw(k);
    },
    beginDraw(k) {
      this.wk = k; this.word = this.ch[k]; this.open = { k: new Set(), e: new Set() }; this.hints = 0;
      this.ph = 'draw'; this.startAt = Date.now(); this.endAt = this.startAt + this.T;
      this.send();
    },
    hint() {
      for (const [key, txt] of [['k', this.word.ko[0]], ['e', this.word.en[0]]]) {
        const closed = txt.split('').map((c, i) => i).filter(i => txt[i] !== ' ' && !this.open[key].has(i));
        if (closed.length >= 2) this.open[key].add(closed[Math.floor(Math.random() * closed.length)]);
      }
      this.hints++; this.send();
    },
    tick() {
      const now = Date.now();
      if (this.ph === 'pick' && now >= this.endAt) this.beginDraw(Math.floor(Math.random() * this.ch.length));
      else if (this.ph === 'draw') {
        const done = (now - this.startAt) / this.T;
        if ((this.hints === 0 && done >= 0.5) || (this.hints === 1 && done >= 0.75 && this.word.en[0].length >= 5)) this.hint();
        else if (now >= this.endAt) this.reveal();
      } else if (this.ph === 'reveal' && now >= this.endAt) this.nextTurn();
    },
    reveal() {
      if (this.ph !== 'draw' && this.ph !== 'pick') return;
      if (!this.word) this.word = this.ch[0];
      this.ph = 'reveal'; this.endAt = Date.now() + REVEAL_MS;
      this.send();
    },
    onGuess(m) {
      if (!m || typeof m.t !== 'string' || typeof m.from !== 'string') return;
      const n = m.from, t = m.t.trim().slice(0, 40); if (!t || !this.names().includes(n)) return;
      if (this.ph !== 'draw') { this.chat({ n, t }); return; }
      if (n === this.dr || this.got.has(n)) return;      // the drawer and those who got it stay quiet
      const res = check(t, this.word);
      if (res === 'hit') {
        const left = Math.max(0, this.endAt - Date.now());
        const gain = 50 + Math.round(250 * left / this.T) + Math.max(0, 50 - 15 * this.got.size);
        this.got.set(n, gain);
        const sc = this.scores.get(n) || { s: 0, sp: this.spriteOf(n) }; sc.s += gain; this.scores.set(n, sc);
        const ds = this.scores.get(this.dr); if (ds) { ds.s += 50; this.drawerGain += 50; }
        this.chat({ n, ok: 1, gain });
        const guessers = this.names().filter(x => x !== this.dr);
        if (guessers.every(x => this.got.has(x))) this.reveal(); else this.send();
      } else if (res === 'near') this.chat({ n, t, near: 1, to: n });
      else this.chat({ n, t });
    },
    onPeople(fresh) {
      trackLobby();
      if (this.ph === 'wait' || this.ph === 'count') { this.send(); return; }
      if (this.ph === 'end') return;
      const here = new Set(this.names());
      if ((this.ph === 'pick' || this.ph === 'draw') && !here.has(this.dr)) { this.gone = true; this.reveal(); return; }
      if (here.size < 2) { this.finish(); return; }
      if (fresh.length) {
        this.send();
        if (strokes.length) roomSend('sync', { to: fresh, tn: this.tn, strokes: strokes.map(s => ({ id: s.id, c: s.c, w: s.w, p: s.p })) });
      } else if (this.ph === 'draw') {
        const guessers = this.names().filter(x => x !== this.dr);
        if (guessers.length && guessers.every(x => this.got.has(x))) this.reveal(); else this.send();
      } else this.send();
    },
    finish() {
      clearInterval(this.timer); this.timer = null;
      this.ph = 'end'; this.dr = null; this.got = new Map(); this.send();
    }
  };
  function drawOpts() {
    $('roundOpts').innerHTML = '';
    for (const n of [1, 2, 3]) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost' + (n === H.R ? ' on' : '');
      b.textContent = n; b.onclick = () => { H.R = n; drawOpts(); };
      $('roundOpts').appendChild(b);
    }
    $('timeOpts').innerHTML = '';
    for (const s of [60, 80, 100, 120]) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost' + (s * 1000 === H.T ? ' on' : '');
      b.textContent = s; b.onclick = () => { H.T = s * 1000; drawOpts(); };
      $('timeOpts').appendChild(b);
    }
  }
  $('startBtn').onclick = () => { if (mode === 'host' && H.ph === 'wait') H.start(); };
  $('quickBtn').onclick = () => { if (mode === 'host') { $('againBtn').click(); H.start(); } };

  function joinRoom(id, host) {
    if (VALPParty.wasKicked(GAME, id)) { setNote(tr('pt.kicked')); return; }
    leaveRoom(); mode = 'player'; hostName = host;
    $('waitHost').textContent = tr('dr.roomOf', { name: host });
    $('waitText').textContent = tr('dr.waiting', { name: host });
    $('hostOpts').hidden = true; $('startBtn').hidden = true;
    show('wait'); drawWait();
    openChannel(id);
    setTimeout(() => { if (mode === 'player' && room && !sawHost) backToMenu(tr('dr.cantJoin')); }, 12000);
  }

  // ---------- menu ----------
  $('soloBtn').onclick = soloStart;
  $('hostBtn').onclick = () => H.openRoom();
  $('againBtn').onclick = () => { if (mode === 'host') { H.ph = 'wait'; H.scores = new Map(); H.dr = null; show('wait'); drawWait(); H.send(); } };
  $('menuBtn').onclick = () => backToMenu();
  VALPLang.onChange(() => {
    renderLobby();
    if (!$('wait').hidden) { drawWait(); if (mode === 'host') { drawOpts(); $('waitText').textContent = tr('dr.hostWait'); } else if (hostName) $('waitText').textContent = tr('dr.waiting', { name: hostName }); }
    if (!$('game').hidden) { if (mode === 'solo') renderSolo(); else render(); if (canDraw) buildTools(); }
    drawCodeUI();
  });
  if (TEST) window.__drawDbg = () => ({ mode, ph: view && view.ph, dr: view && view.dr, strokes: strokes.length, pts: strokes.reduce((a, s) => a + s.p.length / 2, 0), word: H.word, myWord, board: view && view.board });
  startLobby();
})();
