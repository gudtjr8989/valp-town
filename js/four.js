// VALP Town - Frog Four (🐸 drop frogs into the pond, 4 in a row wins). vs the computer, 2 players on one screen,
// or online with a member. Rules and the computer player live in js/four_engine.js.
//
// Online: lobby presence channel 'four-lobby' lists open ponds (rooms); a room is the channel 'four-room-<id>'.
// Both players run the same rules. Each 'move' message carries the WHOLE list of moves so far (at most 42 small
// numbers), so a lost or late message can never leave the two boards different. The host (who made the room)
// says who starts each game ('start'); the starter alternates every rematch. Messages go over a direct line
// when possible (js/net.js), else through Supabase. About 1 message per move: very light on the realtime quota.
VALPLang.add({
  en: {
    'f4.title': '🐸 Frog Four', 'f4.intro': 'Take turns dropping frogs into the pond. The first to line up <b>4 frogs in a row</b> (across, up-down or slanted) wins!',
    'f4.vsCpu': 'vs Computer', 'f4.easy': 'Easy', 'f4.normal': 'Normal', 'f4.hard': 'Hard',
    'f4.local': '2 players, one screen', 'f4.localBtn': '👫 Play together here', 'f4.online': 'Online with members',
    'f4.createRoom': '➕ Make a pond (room)', 'f4.connecting': 'Connecting...', 'f4.offline': 'Online play is not available right now.',
    'f4.howBtn': '❓ How', 'f4.back': 'Back to town', 'f4.feedback': '💬 Feedback', 'f4.waiting': 'Waiting...', 'f4.cancel': 'Cancel',
    'f4.again': 'Play again', 'f4.look': 'See the board', 'f4.menu': 'Menu', 'f4.leave': 'Leave', 'f4.close': 'Close',
    'f4.howTitle': '❓ How to play',
    'f4.howList': '<li>Tap a column. Your frog drops to the lowest empty spot.</li><li>Players take turns. 🟢 green frogs go first.</li><li>Make 4 of your frogs in a row: across ➖, up-down ⬆, or slanted ↗ ↘.</li><li>If the pond fills up with no 4-in-a-row, it is a draw.</li><li>Tip: block your friend when they have 3 in a row!</li>',
    'f4.keys': 'Keyboard: ← → to move, Enter or Space to drop, 1-7 to drop in a column.',
    'f4.rec': 'Your record vs the computer: {w} wins · {l} losses · {d} draws. Best win streak (Normal/Hard): <b>{best}</b>',
    'f4.openRooms': 'Open ponds:', 'f4.noRooms': 'No open ponds yet. Make one!', 'f4.nobody': 'Nobody else is here right now. Make a pond and wait, or play the computer.',
    'f4.roomOf': "{name}'s pond", 'f4.playing': 'playing', 'f4.looking': 'looking around', 'f4.join': 'Join', 'f4.full': 'That pond is full.',
    'f4.open': 'Your pond is open! Waiting for a member to join...', 'f4.joining': "Joining {name}'s pond...", 'f4.cantJoin': 'Could not join. The pond may be closed.',
    'f4.cantConnect': 'Could not connect. Try again.', 'f4.closed': 'The pond was closed.', 'f4.you': ' (you)', 'f4.host': '👑 host',
    'f4.yourTurn': 'Your turn!', 'f4.theirTurn': "{name}'s turn...", 'f4.thinking': '{name} is thinking...', 'f4.turnOf': "{name}'s turn",
    'f4.youWin': '🎉 You win!', 'f4.youLose': '😢 You lost...', 'f4.draw': '🤝 Draw!', 'f4.wins': '🎉 {name} wins!',
    'f4.streak': 'Win streak: {n}', 'f4.newBest': '🏆 New best streak: {n}!', 'f4.left': '{name} left the game. You win!',
    'f4.hostLeft': '{name} left the pond.', 'f4.waitAgain': 'Waiting for {name} to press Play again...', 'f4.wantsAgain': '{name} wants to play again!',
    'f4.p1': 'Green', 'f4.p2': 'Pink', 'f4.cpu': 'CPU ({lv})', 'f4.direct': '⚡ direct', 'f4.server': '🌐 server',
    'f4.hint': '💡 Hint {n}', 'f4.undo': '↩ Undo', 'f4.tut': 'Tap a column to drop your frog!', 'f4.tutTouch': 'Slide your finger to aim, let go to drop!',
    'f4.me': 'YOU', 'f4.noStreak': '(Undo was used, so this win does not count for the streak.)', 'f4.lastMove': 'last move'
  },
  ko: {
    'f4.title': '🐸 개구리 사목', 'f4.intro': '번갈아 가며 연못에 개구리를 떨어뜨려요. 개구리 <b>4마리를 한 줄로</b> (가로, 세로, 대각선) 먼저 놓으면 이겨요!',
    'f4.vsCpu': '컴퓨터와 대결', 'f4.easy': '쉬움', 'f4.normal': '보통', 'f4.hard': '어려움',
    'f4.local': '한 화면에서 2명', 'f4.localBtn': '👫 여기서 같이 하기', 'f4.online': '멤버와 온라인 대결',
    'f4.createRoom': '➕ 연못(방) 만들기', 'f4.connecting': '연결 중...', 'f4.offline': '지금은 온라인 대결을 할 수 없어요.',
    'f4.howBtn': '❓ 방법', 'f4.back': '마을로 돌아가기', 'f4.feedback': '💬 의견', 'f4.waiting': '기다리는 중...', 'f4.cancel': '취소',
    'f4.again': '한 판 더', 'f4.look': '판 보기', 'f4.menu': '메뉴', 'f4.leave': '나가기', 'f4.close': '닫기',
    'f4.howTitle': '❓ 하는 방법',
    'f4.howList': '<li>세로 줄을 누르면 개구리가 맨 아래 빈칸으로 떨어져요.</li><li>번갈아 가며 해요. 🟢 초록 개구리가 먼저 해요.</li><li>내 개구리 4마리를 한 줄로: 가로 ➖, 세로 ⬆, 대각선 ↗ ↘.</li><li>연못이 꽉 찼는데 4줄이 없으면 비겨요.</li><li>팁: 상대가 3마리를 놓으면 막아요!</li>',
    'f4.keys': '키보드: ← → 이동, Enter 또는 Space 떨어뜨리기, 1-7 바로 떨어뜨리기.',
    'f4.rec': '컴퓨터와 기록: {w}승 · {l}패 · {d}무. 최고 연승 (보통/어려움): <b>{best}</b>',
    'f4.openRooms': '열린 연못:', 'f4.noRooms': '아직 열린 연못이 없어요. 하나 만들어 보세요!', 'f4.nobody': '지금은 아무도 없어요. 연못을 만들고 기다리거나 컴퓨터와 해 보세요.',
    'f4.roomOf': '{name}의 연못', 'f4.playing': '게임 중', 'f4.looking': '둘러보는 중', 'f4.join': '들어가기', 'f4.full': '그 연못은 꽉 찼어요.',
    'f4.open': '연못이 열렸어요! 멤버가 들어오기를 기다리는 중...', 'f4.joining': '{name}의 연못에 들어가는 중...', 'f4.cantJoin': '들어갈 수 없어요. 연못이 닫혔을 수 있어요.',
    'f4.cantConnect': '연결하지 못했어요. 다시 해 보세요.', 'f4.closed': '연못이 닫혔어요.', 'f4.you': ' (나)', 'f4.host': '👑 방장',
    'f4.yourTurn': '내 차례!', 'f4.theirTurn': '{name}의 차례...', 'f4.thinking': '{name}가 생각 중...', 'f4.turnOf': '{name}의 차례',
    'f4.youWin': '🎉 이겼어요!', 'f4.youLose': '😢 졌어요...', 'f4.draw': '🤝 비겼어요!', 'f4.wins': '🎉 {name} 승리!',
    'f4.streak': '연승: {n}', 'f4.newBest': '🏆 최고 연승 기록: {n}!', 'f4.left': '{name}가 나갔어요. 내가 이겼어요!',
    'f4.hostLeft': '{name}가 연못을 나갔어요.', 'f4.waitAgain': '{name}가 "한 판 더"를 누르기를 기다리는 중...', 'f4.wantsAgain': '{name}가 한 판 더 하고 싶대요!',
    'f4.p1': '초록', 'f4.p2': '분홍', 'f4.cpu': 'CPU ({lv})', 'f4.direct': '⚡ 직접', 'f4.server': '🌐 서버',
    'f4.hint': '💡 힌트 {n}', 'f4.undo': '↩ 무르기', 'f4.tut': '세로 줄을 눌러서 개구리를 떨어뜨려요!', 'f4.tutTouch': '손가락으로 끌어서 조준하고, 떼면 떨어져요!',
    'f4.me': '나', 'f4.noStreak': '(무르기를 써서 이번 승리는 연승에 안 들어가요.)', 'f4.lastMove': '방금 둔 곳'
  },
  // Tiếng Việt (no vi text = English)
  vi: {
    'f4.title': '🐸 Ếch Bốn', 'f4.intro': 'Lần lượt thả ếch xuống ao. Ai xếp được <b>4 con ếch liên tiếp</b> (ngang, dọc hoặc chéo) trước sẽ thắng!',
    'f4.vsCpu': 'Đấu với máy', 'f4.easy': 'Dễ', 'f4.normal': 'Thường', 'f4.hard': 'Khó', 'f4.local': '2 người, một màn hình',
    'f4.localBtn': '👫 Chơi cùng nhau ở đây', 'f4.online': 'Chơi online với thành viên', 'f4.createRoom': '➕ Tạo ao (phòng)',
    'f4.connecting': 'Đang kết nối...', 'f4.offline': 'Hiện chưa thể chơi online.', 'f4.howBtn': '❓ Cách chơi', 'f4.back': 'Về thị trấn',
    'f4.feedback': '💬 Góp ý', 'f4.waiting': 'Đang chờ...', 'f4.cancel': 'Hủy', 'f4.again': 'Chơi lại', 'f4.look': 'Xem bàn',
    'f4.menu': 'Menu', 'f4.leave': 'Rời đi', 'f4.close': 'Đóng', 'f4.howTitle': '❓ Cách chơi', 'f4.howList': '<li>Chạm vào một cột. Ếch của bạn rơi xuống ô trống thấp nhất.</li><li>Hai người lần lượt chơi. 🟢 ếch xanh đi trước.</li><li>Xếp 4 ếch của bạn liên tiếp: ngang ➖, dọc ⬆, hoặc chéo ↗ ↘.</li><li>Nếu ao đầy mà không ai có 4 con liên tiếp thì hòa.</li><li>Mẹo: chặn bạn mình khi họ có 3 con liên tiếp!</li>',
    'f4.keys': 'Bàn phím: ← → để di chuyển, Enter hoặc Space để thả, 1-7 để thả vào cột.', 'f4.rec': 'Thành tích với máy: thắng {w} · thua {l} · hòa {d}. Chuỗi thắng dài nhất (Thường/Khó): <b>{best}</b>',
    'f4.openRooms': 'Ao đang mở:', 'f4.noRooms': 'Chưa có ao nào. Hãy tạo một ao!', 'f4.nobody': 'Hiện không có ai khác ở đây. Tạo ao rồi chờ, hoặc chơi với máy.',
    'f4.roomOf': 'Ao của {name}', 'f4.playing': 'đang chơi', 'f4.looking': 'đang dạo quanh', 'f4.join': 'Vào', 'f4.full': 'Ao đó đã đủ người.',
    'f4.open': 'Ao của bạn đã mở! Đang chờ thành viên vào...', 'f4.joining': 'Đang vào ao của {name}...', 'f4.cantJoin': 'Không vào được. Có thể ao đã đóng.',
    'f4.cantConnect': 'Không kết nối được. Thử lại nhé.', 'f4.closed': 'Ao đã đóng.', 'f4.you': ' (bạn)', 'f4.host': '👑 chủ phòng',
    'f4.yourTurn': 'Đến lượt bạn!', 'f4.theirTurn': 'Lượt của {name}...', 'f4.thinking': '{name} đang suy nghĩ...', 'f4.turnOf': 'Lượt của {name}',
    'f4.youWin': '🎉 Bạn thắng!', 'f4.youLose': '😢 Bạn thua rồi...', 'f4.draw': '🤝 Hòa!', 'f4.wins': '🎉 {name} thắng!',
    'f4.streak': 'Chuỗi thắng: {n}', 'f4.newBest': '🏆 Chuỗi thắng kỷ lục mới: {n}!', 'f4.left': '{name} đã rời ván. Bạn thắng!',
    'f4.hostLeft': '{name} đã rời ao.', 'f4.waitAgain': 'Đang chờ {name} bấm Chơi lại...', 'f4.wantsAgain': '{name} muốn chơi lại!',
    'f4.p1': 'Xanh', 'f4.p2': 'Hồng', 'f4.cpu': 'Máy ({lv})', 'f4.direct': '⚡ trực tiếp', 'f4.server': '🌐 máy chủ',
    'f4.hint': '💡 Gợi ý {n}', 'f4.undo': '↩ Đi lại', 'f4.tut': 'Chạm vào một cột để thả ếch!', 'f4.tutTouch': 'Trượt ngón tay để nhắm, thả ra để thả ếch!',
    'f4.me': 'BẠN', 'f4.noStreak': '(Đã dùng Đi lại, nên trận thắng này không tính vào chuỗi.)', 'f4.lastMove': 'nước vừa đi'
  }
});

(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const $ = id => document.getElementById(id);
  const { sb, esc } = VALP;
  const F = VALPFour;
  const { COLS, ROWS } = F;
  const params = new URLSearchParams(location.search);
  const TEST = params.get('test') && !/github\.io$/i.test(location.hostname);   // ?test=1: local test page only

  // who am I: a member, this tab's guest, or (not logged in at all) a random pond visitor; everyone can play
  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (TEST && params.get('name')) me = { game_name: params.get('name'), character_id: 'guest_boy', sprite_url: null };
  if (!me) {
    let n = null;
    try { n = localStorage.getItem('valp_four_name'); } catch (e) { /* private mode */ }
    if (!n) { n = 'Frog' + String(Math.floor(1000 + Math.random() * 9000)); try { localStorage.setItem('valp_four_name', n); } catch (e) { /* ignore */ } }
    me = { game_name: n, character_id: 'guest_boy', sprite_url: null };
  }
  const spriteOf = (url, charId) => url || (charId ? `images/character/${charId}_pixel.png` : 'images/character/guest_boy_pixel.png');
  const MY_SPRITE = spriteOf(me.sprite_url, me.character_id);
  const CPU_SPRITE = 'images/character/fruckee_pixel.png';

  // ---------- records (this device only) ----------
  const STATS_KEY = 'valp_four_stats', BEST_KEY = 'valp_best_four';
  function loadStats() {
    try { const s = JSON.parse(localStorage.getItem(STATS_KEY)); if (s && typeof s === 'object') return s; } catch (e) { /* ignore */ }
    return { w: 0, l: 0, d: 0, streak: 0, ow: 0, ol: 0, od: 0 };
  }
  let stats = loadStats();
  const best = () => { try { return Math.max(0, parseInt(localStorage.getItem(BEST_KEY), 10) || 0); } catch (e) { return 0; } };
  const saveStats = () => { try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch (e) { /* ignore */ } };
  function showRecord() {
    $('recText').innerHTML = tr('f4.rec', { w: stats.w || 0, l: stats.l || 0, d: stats.d || 0, best: best() });
  }

  // ---------- little sounds (made in code, no files) ----------
  let soundOn = true;
  try { soundOn = localStorage.getItem('valp_four_sound') !== 'off'; } catch (e) { /* ignore */ }
  let actx = null;
  function beep(freq, dur, type = 'sine', vol = 0.15, slide = 0, delay = 0) {
    if (!soundOn) return;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const t = actx.currentTime + delay, o = actx.createOscillator(), gn = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
      gn.gain.setValueAtTime(vol, t); gn.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(gn).connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch (e) { /* no sound */ }
  }
  const sPlop = p => { beep(p === 1 ? 520 : 440, 0.12, 'sine', 0.18, -260); beep(180, 0.08, 'triangle', 0.1, -60, 0.02); };
  const sWin = () => [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.18, 'square', 0.07, 0, i * 0.11));
  const sLose = () => [392, 330, 262].forEach((f, i) => beep(f, 0.22, 'triangle', 0.12, 0, i * 0.15));
  const sTick = () => beep(880, 0.04, 'square', 0.03);
  function setSoundBtn() { $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; }
  $('soundBtn').onclick = () => { soundOn = !soundOn; try { localStorage.setItem('valp_four_sound', soundOn ? 'on' : 'off'); } catch (e) { /* ignore */ } setSoundBtn(); };
  setSoundBtn();

  // ---------- screens ----------
  const show = id => ['menu', 'wait', 'result'].forEach(x => { $(x).hidden = x !== id; });
  let mode = 'menu';              // menu | cpu | local | online
  let level = 'normal';
  let g = F.newGame();
  let myColor = 1;                // cpu / online: which frog I am (1 green, 2 pink); local: both
  let names = ['', '', ''];       // names[1], names[2]
  let sprites = ['', '', ''];
  let busy = false;               // the computer is thinking
  let overShown = false, resultTimer = null, cpuTimer = null;
  let lookMode = false;           // result window hidden to look at the board

  $('helpBtn').onclick = $('helpBtn2').onclick = () => { $('help').hidden = false; };
  $('helpClose').onclick = () => { $('help').hidden = true; };

  // ---------- drawing ----------
  const cv = $('game'), ctx = cv.getContext('2d');
  const fx = VALPFx.create();
  let W = 0, H = 0, DPR = 1, cell = 40, bx = 0, by = 0;
  function layout() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    const top = 92, bottom = 66;
    cell = Math.floor(Math.max(24, Math.min((W - 16) / COLS, (H - top - bottom) / (ROWS + 1.05), 92)));
    bx = Math.round((W - cell * COLS) / 2);
    by = Math.round(top + cell * 1.05 + Math.max(0, (H - top - bottom - cell * (ROWS + 1.05)) / 2));
  }
  window.addEventListener('resize', layout);
  layout();

  const imgs = {};
  function img(src) {
    if (!src) return null;
    if (!imgs[src]) { const i = new Image(); i.src = src; imgs[src] = i; }
    const i = imgs[src];
    return i.complete && i.naturalWidth ? i : null;
  }
  const COLORS = { 1: { body: '#5fcf5c', dark: '#2f8a3a', belly: '#bff0a8' }, 2: { body: '#ff8fb8', dark: '#c74b7d', belly: '#ffd6e6' } };
  const cx = c => bx + c * cell + cell / 2;
  const cy = r => by + (ROWS - 1 - r) * cell + cell / 2;

  function drawFrog(x, y, rad, p, t, blink, sq) {
    const C = COLORS[p];
    ctx.save();
    ctx.translate(x, y);
    if (sq) { ctx.translate(0, rad * sq * 0.6); ctx.scale(1 + sq, 1 - sq); }
    // body
    ctx.fillStyle = C.dark; ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C.body; ctx.beginPath(); ctx.arc(0, -rad * 0.04, rad * 0.88, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C.belly; ctx.beginPath(); ctx.ellipse(0, rad * 0.38, rad * 0.5, rad * 0.32, 0, 0, Math.PI * 2); ctx.fill();
    // eyes on top
    for (const s of [-1, 1]) {
      ctx.fillStyle = C.dark; ctx.beginPath(); ctx.arc(s * rad * 0.4, -rad * 0.42, rad * 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s * rad * 0.4, -rad * 0.44, rad * 0.24, 0, Math.PI * 2); ctx.fill();
      if (blink) { ctx.strokeStyle = '#1d2340'; ctx.lineWidth = Math.max(1.5, rad * 0.08); ctx.beginPath(); ctx.moveTo(s * rad * 0.4 - rad * 0.16, -rad * 0.44); ctx.lineTo(s * rad * 0.4 + rad * 0.16, -rad * 0.44); ctx.stroke(); }
      else { ctx.fillStyle = '#1d2340'; ctx.beginPath(); ctx.arc(s * rad * 0.4 + s * rad * 0.03, -rad * 0.42, rad * 0.11, 0, Math.PI * 2); ctx.fill(); }
    }
    // cheeks + smile
    ctx.fillStyle = 'rgba(255, 110, 140, .55)';
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * rad * 0.58, rad * 0.05, rad * 0.13, rad * 0.08, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = '#1d2340'; ctx.lineWidth = Math.max(1.5, rad * 0.07); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, -rad * 0.02, rad * 0.32, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
    ctx.restore();
  }

  // frogs still falling (the rules already placed them; they appear in the board when they land)
  let falling = [];
  const fallingAt = new Set();
  const squash = {};              // 'c,r' -> when it landed (a short squish)
  function startFall(c, r, p) {
    const k = c + ',' + r;
    fallingAt.add(k);
    falling.push({ c, r, p, k, y: by - cell * 0.55, vy: 0, bounced: false });
  }
  function updateFalling(dt) {
    const grav = cell * 95;
    for (const f of falling) {
      f.vy += grav * dt; f.y += f.vy * dt;
      const ty = cy(f.r);
      if (f.y >= ty) {
        f.y = ty;
        if (!f.bounced && f.vy > cell * 8) {
          f.vy = -f.vy * 0.22; f.bounced = true; sPlop(f.p);
          fx.dust(cx(f.c), ty + cell * 0.4, { n: 6 });
          fx.ring(cx(f.c), ty, { color: 'rgba(150, 230, 255, .7)', r: cell * 0.55, life: 0.35, width: 3 });
          squash[f.k] = performance.now();
        }
        else { f.done = true; if (!f.bounced) sPlop(f.p); }
      }
    }
    const landed = falling.filter(f => f.done);
    if (landed.length) {
      falling = falling.filter(f => !f.done);
      landed.forEach(f => fallingAt.delete(f.k));
      afterLand();
    }
  }

  let hoverCol = 3, pointerIn = false;
  function myTurnNow() {
    if (g.winner || busy || falling.length || mode === 'menu') return false;
    if (mode === 'local') return true;
    return g.turn === myColor && (mode !== 'online' || started);
  }

  function statusText() {
    if (mode === 'menu') return '';
    if (g.winner) return g.winner === 3 ? tr('f4.draw') : (mode === 'local' ? tr('f4.wins', { name: names[g.winner] }) : g.winner === myColor ? tr('f4.youWin') : tr('f4.youLose'));
    if (mode === 'local') return tr('f4.turnOf', { name: names[g.turn] });
    if (g.turn === myColor) return tr('f4.yourTurn');
    return mode === 'cpu' ? tr('f4.thinking', { name: names[g.turn] }) : tr('f4.theirTurn', { name: names[g.turn] });
  }

  function drawPond(now) {
    const grd = ctx.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, '#16343a'); grd.addColorStop(1, '#0c1d22');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);
    // slow ripples and lily pads in the background
    ctx.strokeStyle = 'rgba(140, 220, 210, .08)'; ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const x = (i * 197 + 60) % Math.max(1, W), y = (i * 131 + 90) % Math.max(1, H), k = ((now / 4000 + i * 0.37) % 1);
      ctx.beginPath(); ctx.ellipse(x, y, 20 + k * 60, (20 + k * 60) * 0.4, 0, 0, Math.PI * 2); ctx.globalAlpha = 1 - k; ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(70, 150, 80, .22)';
    for (let i = 0; i < 5; i++) {
      const x = (i * 263 + 30) % Math.max(1, W), y = (i * 173 + H * 0.6) % Math.max(1, H), s = 26 + (i % 3) * 10;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, s, 0.2, Math.PI * 2 - 0.2); ctx.closePath(); ctx.fill();
    }
  }

  function drawPlayers() {
    if (mode === 'menu') return;
    const y = 52, h = 32, gap = 10, w = Math.min(190, (W - 40) / 2);
    for (const p of [1, 2]) {
      const x = p === 1 ? W / 2 - gap / 2 - w : W / 2 + gap / 2;
      const on = !g.winner && g.turn === p;
      ctx.fillStyle = on ? (p === 1 ? '#2f6b39' : '#7a3456') : 'rgba(20, 28, 36, .85)';
      ctx.strokeStyle = on ? '#ffd166' : '#10131b'; ctx.lineWidth = 3;
      ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h);
      drawFrog(x + 17, y + h / 2, 11, p, 0, false);
      const im = img(sprites[p]);
      if (im) { ctx.imageSmoothingEnabled = false; ctx.drawImage(im, x + w - 30, y + 2, 28, 28); }
      ctx.fillStyle = '#f3f1ea'; ctx.font = '13px Galmuri11, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      let n = names[p] || '';
      const maxW = w - 36 - (im ? 32 : 4);
      while (n.length > 2 && ctx.measureText(n).width > maxW) n = n.slice(0, -2) + '…';
      ctx.fillText(n, x + 32, y + h / 2 + 1);
      if ((mode === 'cpu' || mode === 'online') && p === myColor) {
        ctx.fillStyle = '#ffd166'; ctx.fillRect(x - 2, y - 9, 30, 14);
        ctx.fillStyle = '#1d2340'; ctx.font = 'bold 10px Galmuri11, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(tr('f4.me'), x + 13, y - 2);
      }
    }
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffd166'; ctx.font = 'bold 15px Galmuri11, sans-serif';
    ctx.fillText(statusText(), W / 2, y + h + 12);
    // first game ever: show how to play right on the board
    if (tutOn && myTurnNow()) {
      const ty = by - cell * 1.35;
      ctx.font = 'bold 14px Galmuri11, sans-serif';
      const msg = tr(touchSeen ? 'f4.tutTouch' : 'f4.tut'), tw = ctx.measureText(msg).width + 20;
      ctx.fillStyle = 'rgba(16, 19, 27, .85)'; ctx.fillRect(W / 2 - tw / 2, ty - 14, tw, 26);
      ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText(msg, W / 2, ty);
      const fxp = cx(hoverCol) + Math.sin(performance.now() / 500) * cell * 0.8;
      ctx.font = Math.round(cell * 0.5) + 'px sans-serif';
      ctx.fillText('👆', fxp, by + cell * 0.6);
    }
  }

  function drawBoard(now) {
    const r0 = cell * 0.4;
    // the hover frog above the board
    if (myTurnNow()) {
      const hop = Math.sin(now / 180) * cell * 0.05;
      ctx.globalAlpha = F.canDrop(g, hoverCol) ? 0.9 : 0.35;
      drawFrog(cx(hoverCol), by - cell * 0.55 + hop, r0, g.turn, now, false);
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(255, 209, 102, .10)';
      ctx.fillRect(bx + hoverCol * cell, by, cell, cell * ROWS);
    }
    // the water behind the holes
    ctx.fillStyle = '#0e2a33'; ctx.fillRect(bx, by, cell * COLS, cell * ROWS);
    // frogs in the board
    const winSet = new Set((g.winner && g.winner !== 3 && !falling.length && g.line ? g.line : []).map(q => q[0] + ',' + q[1]));
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
      const p = g.cells[r * COLS + c], k = c + ',' + r;
      if (!p || fallingAt.has(k)) continue;
      const win = winSet.has(k);
      const hop = win ? -Math.abs(Math.sin(now / 160 + c * 0.6)) * cell * 0.12 : 0;
      const blink = ((now / 1000 + c * 1.7 + r * 2.3) % 4.2) < 0.12;
      let sq = 0;
      if (squash[k]) { const e = (now - squash[k]) / 220; if (e >= 1) delete squash[k]; else sq = Math.sin(e * Math.PI) * 0.18; }
      drawFrog(cx(c), cy(r) + hop, r0, p, now, blink, sq);
    }
    for (const f of falling) drawFrog(cx(f.c), f.y, r0, f.p, now, false);
    // the board (a log frame with holes)
    ctx.save();
    ctx.beginPath();
    ctx.rect(bx - 8, by - 6, cell * COLS + 16, cell * ROWS + 14);
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) { ctx.moveTo(cx(c) + cell * 0.43, cy(r)); ctx.arc(cx(c), cy(r), cell * 0.43, 0, Math.PI * 2, true); }
    ctx.fillStyle = '#3e7a5a'; ctx.fill('evenodd');
    ctx.restore();
    ctx.strokeStyle = '#10131b'; ctx.lineWidth = 4; ctx.strokeRect(bx - 8, by - 6, cell * COLS + 16, cell * ROWS + 14);
    ctx.fillStyle = '#2c5a42'; ctx.fillRect(bx - 8, by + cell * ROWS + 4, cell * COLS + 16, 4);
    // hole rims
    ctx.strokeStyle = 'rgba(16, 19, 27, .55)'; ctx.lineWidth = 2;
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) { ctx.beginPath(); ctx.arc(cx(c), cy(r), cell * 0.43, 0, Math.PI * 2); ctx.stroke(); }
    // the frog that was dropped last: a small pulsing marker, so you can see what the other player did
    if (!g.winner && g.moves.length && !falling.length) {
      const lc = g.moves[g.moves.length - 1], lr = g.height[lc] - 1;
      ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.55 + Math.sin(now / 200) * 0.3) + ')'; ctx.lineWidth = 3;
      ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(cx(lc), cy(lr), cell * 0.46, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    }
    // hint: a bouncing arrow over the suggested column
    if (hintCol >= 0 && myTurnNow()) {
      const yy = by - cell * 1.05 + Math.abs(Math.sin(now / 150)) * -6;
      ctx.font = Math.round(cell * 0.42) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('💡', cx(hintCol), yy);
      ctx.fillStyle = 'rgba(255, 209, 102, ' + (0.18 + Math.sin(now / 150) * 0.08) + ')';
      ctx.fillRect(bx + hintCol * cell, by, cell, cell * ROWS);
    }
    // golden rings on the winning frogs
    if (winSet.size) {
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4 + Math.sin(now / 120) * 1.5;
      for (const k of winSet) { const [c, r] = k.split(',').map(Number); ctx.beginPath(); ctx.arc(cx(c), cy(r), cell * 0.45, 0, Math.PI * 2); ctx.stroke(); }
      const a = g.line[0], b = g.line[3];
      ctx.strokeStyle = 'rgba(255, 209, 102, .85)'; ctx.lineWidth = cell * 0.1; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx(a[0]), cy(a[1])); ctx.lineTo(cx(b[0]), cy(b[1])); ctx.stroke();
    }
    // column numbers (keyboard)
    ctx.fillStyle = 'rgba(243, 241, 234, .35)'; ctx.font = '11px Galmuri11, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (let c = 0; c < COLS; c++) ctx.fillText(String(c + 1), cx(c), by + cell * ROWS + 11);
  }

  function drawNetLabel() {
    if (mode !== 'online' || !net || !started || !otherName) return;
    const d = net.isDirect(otherName);
    ctx.font = '10px Galmuri11, monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
    ctx.fillStyle = d ? '#8fe3a0' : '#ffd166';
    ctx.fillText(tr(d ? 'f4.direct' : 'f4.server'), W - 8, H - 58);
  }

  // speech bubbles for quick reactions
  let bubbles = [];
  function drawBubbles(dt) {
    bubbles = bubbles.filter(b => (b.t -= dt) > 0);
    for (const b of bubbles) {
      const x = b.p === 1 ? W / 2 - 60 : W / 2 + 60, y = 104 + (1 - Math.min(1, b.t)) * -8;
      ctx.globalAlpha = Math.min(1, b.t * 2);
      ctx.font = '28px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(b.e, x, y);
      ctx.globalAlpha = 1;
    }
  }

  let lastT = performance.now(), keyUsed = false;
  function frame(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    fx.update(dt);
    updateFalling(dt);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    drawPond(now);
    ctx.save();
    fx.camera(ctx, W, H);
    if (mode !== 'menu') drawBoard(now);
    fx.drawWorld(ctx);
    ctx.restore();
    drawPlayers();
    drawBubbles(dt);
    drawNetLabel();
    fx.drawScreen(ctx, W, H);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ---------- input ----------
  const colAt = x => Math.floor((x - bx) / cell);
  function insideBoard(x, y) { return x >= bx - 8 && x <= bx + cell * COLS + 8 && y >= by - cell * 1.1 && y <= by + cell * ROWS + 20; }
  cv.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && insideBoard(e.clientX, e.clientY)) {
      const c = colAt(e.clientX);
      if (c >= 0 && c < COLS) { if (c !== hoverCol && myTurnNow()) sTick(); hoverCol = c; pointerIn = true; }
    }
  });
  // mouse: click drops. finger: touch to aim, slide to change the column, lift to drop (no more wrong-column taps)
  let aiming = null;
  cv.addEventListener('pointerdown', e => {
    if (!insideBoard(e.clientX, e.clientY)) return;
    const c = colAt(e.clientX);
    if (c < 0 || c >= COLS) return;
    hoverCol = c;
    if (e.pointerType === 'mouse') { humanDrop(c); return; }
    touchSeen = true;
    aiming = e.pointerId;
    try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  });
  cv.addEventListener('pointermove', e => {
    if (aiming !== e.pointerId) return;
    const c = Math.max(0, Math.min(COLS - 1, colAt(e.clientX)));
    if (c !== hoverCol) { hoverCol = c; if (myTurnNow()) { sTick(); if (navigator.vibrate) try { navigator.vibrate(8); } catch (err) { /* ignore */ } } }
  });
  const endAim = (e, drop) => {
    if (aiming !== e.pointerId) return;
    aiming = null;
    if (drop && e.clientY > by - cell * 2.2) humanDrop(hoverCol);    // lifting far above the pond cancels
  };
  cv.addEventListener('pointerup', e => endAim(e, true));
  cv.addEventListener('pointercancel', e => endAim(e, false));
  window.addEventListener('keydown', e => {
    if (mode === 'menu' || !$('result').hidden || !$('help').hidden) return;
    keyUsed = true;
    if (e.key === 'ArrowLeft') { hoverCol = Math.max(0, hoverCol - 1); sTick(); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { hoverCol = Math.min(COLS - 1, hoverCol + 1); sTick(); e.preventDefault(); }
    else if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { humanDrop(hoverCol); e.preventDefault(); }
    else if (/^[1-7]$/.test(e.key)) { hoverCol = +e.key - 1; humanDrop(hoverCol); }
  });

  function place(c) {
    const p = g.turn, r = F.drop(g, c);
    if (r < 0) return false;
    startFall(c, r, p);
    return true;
  }
  function humanDrop(c) {
    if (!myTurnNow() || !F.canDrop(g, c)) return;
    if (!place(c)) return;
    hintCol = -1;
    if (tutOn) { tutOn = false; try { localStorage.setItem('valp_four_tut', '1'); } catch (e) { /* ignore */ } }
    updateTools();
    if (mode === 'online') sendMoves();
  }

  // called whenever a falling frog lands
  function afterLand() {
    if (falling.length) return;
    if (g.winner) { finish(); return; }
    if (mode === 'cpu' && g.turn !== myColor) cpuTurn();
  }
  function cpuTurn() {
    busy = true;
    clearTimeout(cpuTimer);
    cpuTimer = setTimeout(() => {
      if (mode !== 'cpu' || g.winner) { busy = false; return; }
      const c = F.cpuMove(g, level);
      busy = false;
      place(c);
    }, 450 + Math.random() * 350);
  }

  // ---------- game over ----------
  function finish() {
    if (overShown) return;
    overShown = true;
    const iWon = mode !== 'local' && g.winner === myColor, draw = g.winner === 3;
    if (g.line && !draw) {
      for (const [c, r] of g.line) fx.sparks(cx(c), cy(r), { n: 10, colors: ['#ffd166', '#fff', COLORS[g.winner].body] });
      fx.shake(4, 0.3);
      if (mode === 'local' || g.winner === myColor) {
        fx.flash('#fff', 0.15, 0.35); fx.zoom(0.06, 0.4, W / 2, H / 2);
        for (let i = 0; i < 6; i++) setTimeout(() => fx.sparks(W * (0.1 + Math.random() * 0.8), H * 0.25, { n: 18, up: 1, speed: 260, gravity: 420, life: 1.4, colors: ['#ffd166', '#5fcf5c', '#ff8fb8', '#8fd0f0', '#fff'] }), i * 180);
        const [ac, ar] = g.line[0], [zc, zr] = g.line[3];
        fx.text((cx(ac) + cx(zc)) / 2, (cy(ar) + cy(zr)) / 2, '4!', { color: '#ffd166', size: 46, life: 1.2, rise: 50 });
      }
    }
    if (draw) beep(440, 0.3, 'triangle', 0.1);
    else if (mode === 'local' || iWon) sWin(); else sLose();
    let note = '';
    if (mode === 'cpu') {
      if (draw) stats.d = (stats.d || 0) + 1;
      else if (iWon) {
        stats.w = (stats.w || 0) + 1;
        if (usedUndo) note = tr('f4.noStreak');
        else if (level !== 'easy') {
          stats.streak = (stats.streak || 0) + 1;
          note = tr('f4.streak', { n: stats.streak });
          if (stats.streak > best()) { try { localStorage.setItem(BEST_KEY, String(stats.streak)); } catch (e) { /* ignore */ } note = tr('f4.newBest', { n: stats.streak }); }
        }
      } else { stats.l = (stats.l || 0) + 1; stats.streak = 0; }
      saveStats();
    } else if (mode === 'online') {
      if (draw) stats.od = (stats.od || 0) + 1; else if (iWon) stats.ow = (stats.ow || 0) + 1; else stats.ol = (stats.ol || 0) + 1;
      saveStats();
    }
    updateTools();
    resultTimer = setTimeout(() => showResult(statusText(), note), 1700);
  }
  function showResult(text, note) {
    $('resultText').textContent = text;
    $('resultNote').textContent = note || '';
    $('againBtn').hidden = false; $('againBtn').disabled = false;
    lookMode = false;
    show('result');
  }
  $('lookBtn').onclick = () => { $('result').hidden = true; lookMode = true; $('topbar').hidden = false; peekBtn(true); };
  // while looking at the board, the Leave button becomes "back to the result"
  function peekBtn(on) {
    $('leaveBtn').textContent = on ? '⬅ ' + tr('f4.menu') : tr('f4.leave');
  }
  $('againBtn').onclick = () => {
    if (mode === 'online') { wantAgain(); return; }
    newRound(mode === 'cpu' ? 3 - firstColor : 1);
  };
  $('menuBtn').onclick = toMenu;
  $('leaveBtn').onclick = () => {
    if (lookMode) { lookMode = false; peekBtn(false); show('result'); return; }
    toMenu();
  };

  // ---------- hint and undo (vs computer, one screen) ----------
  let hintCol = -1, hintsLeft = 3, usedUndo = false, tutOn = false, touchSeen = matchMedia('(pointer: coarse)').matches;
  try { tutOn = !localStorage.getItem('valp_four_tut'); } catch (e) { /* ignore */ }
  function updateTools() {
    const on = mode === 'cpu' || mode === 'local';
    $('tools').hidden = !on;
    if (!on) return;
    $('hintBtn').textContent = tr('f4.hint', { n: hintsLeft });
    $('undoBtn').textContent = tr('f4.undo');
    $('hintBtn').disabled = !hintsLeft || !myTurnNow();
    const mine = mode === 'local' ? g.moves.length : g.moves.length - (myColor === 2 ? 1 : 0);
    $('undoBtn').disabled = !!g.winner || mine < 1 || busy || falling.length > 0;
  }
  setInterval(() => { if (mode === 'cpu' || mode === 'local') updateTools(); }, 250);
  $('hintBtn').onclick = () => {
    if (!hintsLeft || !myTurnNow()) return;
    hintsLeft--;
    hintCol = F.cpuMove(g, 'hard');
    hoverCol = hintCol;
    beep(988, 0.08, 'sine', 0.1); beep(1319, 0.12, 'sine', 0.08, 0, 0.08);
    updateTools();
  };
  $('undoBtn').onclick = () => {
    if (g.winner || busy || falling.length) return;
    // vs computer: take back my frog and the computer's answer, so it is my turn again
    let n = 1;
    if (mode === 'cpu') n = g.turn === myColor ? 2 : 1;
    const keep = g.moves.length - n;
    if (keep < (mode === 'cpu' && myColor === 2 ? 1 : 0)) return;
    g = F.replay(g.moves.slice(0, keep));
    usedUndo = true; hintCol = -1;
    beep(330, 0.1, 'triangle', 0.1, 120);
    updateTools();
  };

  // ---------- starting games ----------
  let firstColor = 1;     // vs computer: who moved first last game (1 = me)
  function resetBoard() {
    clearTimeout(resultTimer); clearTimeout(cpuTimer);
    g = F.newGame(); falling = []; fallingAt.clear(); busy = false; overShown = false; lookMode = false; peekBtn(false);
    hintCol = -1; hintsLeft = 3; usedUndo = false;
    fx.clear(); hoverCol = 3;
  }
  function newRound(first) {
    resetBoard();
    show(null); $('topbar').hidden = false;
    if (mode === 'cpu') {
      // I am green (moves first) when first === 1; otherwise the computer is green
      firstColor = first;
      myColor = first === 1 ? 1 : 2;
      const cpuName = tr('f4.cpu', { lv: tr('f4.' + level) });
      names[myColor] = me.game_name; sprites[myColor] = MY_SPRITE;
      names[3 - myColor] = cpuName; sprites[3 - myColor] = CPU_SPRITE;
      if (myColor === 2) cpuTurn();
    } else if (mode === 'local') {
      names[1] = '🟢 ' + tr('f4.p1'); names[2] = '🩷 ' + tr('f4.p2'); sprites[1] = sprites[2] = '';
    }
    updateTools();
  }
  document.querySelectorAll('[data-ai]').forEach(b => { b.onclick = () => { mode = 'cpu'; level = b.dataset.ai; trackLobby(); newRound(1); }; });
  $('localBtn').onclick = () => { mode = 'local'; trackLobby(); newRound(1); };

  function toMenu() {
    if (mode === 'online') leaveRoom(true);
    resetBoard();
    mode = 'menu'; started = false;
    $('topbar').hidden = true; $('react').hidden = true; $('tools').hidden = true;
    show('menu');
    showRecord();
    trackLobby(); renderLobby();
  }

  // ---------- online: the lobby ----------
  let lobby = null, lobbyReady = false, myRoomId = null, started = false;
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'online' && isHost && myRoomId && !started;
    lobby.track({ name: me.game_name, sprite: MY_SPRITE, room: open ? myRoomId : null, busy: mode !== 'menu' }).catch(() => {});
  }
  function renderLobby() {
    if (!lobby) return;
    const list = Object.values(lobby.presenceState()).map(a => a[a.length - 1]).filter(x => x && x.name && x.name !== me.game_name);
    const seen = new Set(), ul = $('lobbyList');
    ul.innerHTML = '';
    let rooms = 0;
    list.sort((a, b) => (b.room ? 1 : 0) - (a.room ? 1 : 0)).forEach(x => {
      if (seen.has(x.name)) return; seen.add(x.name);
      const li = document.createElement('li');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.room ? tr('f4.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(x.room ? '🐸 1/2' : tr(x.busy ? 'f4.playing' : 'f4.looking'))}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('f4.join');
        b.disabled = mode !== 'menu';
        b.onclick = () => startOnline(false, x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = tr(rooms ? 'f4.openRooms' : (seen.size ? 'f4.noRooms' : 'f4.nobody'));
  }
  function setupLobby() {
    lobby = sb.channel('four-lobby', { config: { presence: { key: me.game_name } } });
    lobby.on('presence', { event: 'sync' }, () => { if (mode === 'menu') renderLobby(); })
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('f4.offline');
      });
  }
  const newRoomId = () => Math.random().toString(36).slice(2, 10);
  $('createRoom').onclick = () => { if (mode === 'menu') startOnline(true, newRoomId(), me.game_name); };
  $('waitCancel').onclick = toMenu;

  // ---------- online: a room ----------
  let room = null, net = null, isHost = false, hostName = null, otherName = null, otherSprite = '', sawHost = false;
  let gameNo = 0, iWant = false, theyWant = false, connectTimer = null, startTimer = null, okGot = false;
  function roomPeople() {
    if (!room) return [];
    const seen = new Set();
    return Object.values(room.presenceState()).map(a => a[a.length - 1])
      .filter(x => x && x.name && !seen.has(x.name) && seen.add(x.name))
      .sort((a, b) => (a.name === hostName ? -1 : b.name === hostName ? 1 : (a.t || 0) - (b.t || 0)));
  }
  function onRoomPresence() {
    const people = roomPeople();
    if (people.some(x => x.name === hostName)) sawHost = true;
    if (!started) {
      $('waitList').innerHTML = people.slice(0, 2).map(x =>
        `<li>${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.name)}${x.name === me.game_name ? esc(tr('f4.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(tr('f4.host')) : ''}</i></span></li>`).join('');
      if (isHost) {
        const guest = people.find(x => x.name !== me.game_name);
        if (guest) { otherName = guest.name; otherSprite = guest.sprite || spriteOf(null, null); hostStart(); }
      } else if (sawHost && !people.some(x => x.name === hostName)) backToMenu(tr('f4.closed'));
      else if (sawHost) $('waitText').textContent = tr('f4.joining', { name: hostName });
    }
  }
  function backToMenu(msg) { toMenu(); if (msg) $('lobbyHint').textContent = msg; }

  function startOnline(host, roomId, hName) {
    mode = 'online'; isHost = host; started = false; sawHost = false; hostName = hName; gameNo = 0; okGot = false;
    otherName = host ? null : hName; otherSprite = '';
    myRoomId = host ? roomId : null;
    const joinedAt = Date.now();
    $('waitList').innerHTML = '';
    $('waitText').textContent = host ? tr('f4.open') : tr('f4.joining', { name: hName });
    show('wait');
    room = sb.channel('four-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    net = VALPNet.attach(r, { me: me.game_name, host: hostName });
    // guest: the host says a game starts
    net.on('start', (m, from) => {
      if (r !== room || isHost || !m || from !== hostName) return;
      if (!Array.isArray(m.names) || !m.names.includes(me.game_name)) { backToMenu(tr('f4.full')); return; }
      net.send('ok', { g: m.g }, [hostName]);
      if (started && m.g === gameNo) return;           // a repeat of the same start
      otherSprite = m.sprites ? m.sprites[m.names.indexOf(hostName)] : '';
      beginGame(m.g, m.names);
    });
    net.on('ok', (m, from) => { if (r === room && isHost && m && m.g === gameNo && from === otherName) okGot = true; });
    net.on('move', (m, from) => {
      if (r !== room || !m || from !== otherName || m.g !== gameNo || !Array.isArray(m.ms)) return;
      syncMoves(m.ms.map(Number));
    });
    net.on('again', (m, from) => {
      if (r !== room || !m || from !== otherName || m.g !== gameNo) return;
      theyWant = true;
      if (!$('result').hidden || lookMode) $('resultNote').textContent = iWant ? '' : tr('f4.wantsAgain', { name: otherName });
      if (isHost && iWant) hostStart();
    });
    net.on('ask', (m, from) => {
      if (r !== room || !m || from !== otherName || m.g !== gameNo) return;
      if (g.moves.length > (m.n | 0)) sendMoves();
    });
    net.on('emo', (m, from) => {
      if (r !== room || !m || from !== otherName || typeof m.e !== 'string' || !EMOS.includes(m.e)) return;
      bubbles.push({ e: m.e, p: names[1] === otherName ? 1 : 2, t: 2 });
    });
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('presence', { event: 'leave' }, ({ key }) => {
        if (r !== room || !started) return;
        if (key === otherName && !Object.keys(r.presenceState()).includes(key)) otherLeft();
      })
      .on('broadcast', { event: 'bye' }, ({ payload }) => { if (r === room && payload && payload.n === otherName) otherLeft(); })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: me.game_name, sprite: MY_SPRITE, t: joinedAt }); net.ready(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('f4.cantConnect'));
      });
    trackLobby();
    if (!host) connectTimer = setTimeout(() => { if (!started && mode === 'online') backToMenu(tr(sawHost ? 'f4.full' : 'f4.cantJoin')); }, 12000);
  }

  // host: start game number gameNo+1; green (moves first) alternates
  function hostStart() {
    if (!isHost || !room || !otherName) return;
    if (started && !g.winner) return;
    const n = gameNo + 1;
    const list = n % 2 === 1 ? [me.game_name, otherName] : [otherName, me.game_name];
    const spr = list.map(x => x === me.game_name ? MY_SPRITE : otherSprite);
    beginGame(n, list, spr);
    okGot = false;
    const tell = () => { if (room && isHost && gameNo === n) net.send('start', { g: n, names: list, sprites: spr }, [otherName]); };
    tell();
    let k = 0;
    clearInterval(startTimer);
    startTimer = setInterval(() => { if (okGot || ++k > 10 || !room || gameNo !== n) clearInterval(startTimer); else tell(); }, 1000);
    trackLobby();
  }
  function beginGame(n, list, spr) {
    clearTimeout(connectTimer);
    started = true; gameNo = n; iWant = false; theyWant = false;
    if (!isHost) otherName = hostName;
    resetBoard();
    names[1] = list[0]; names[2] = list[1];
    sprites[1] = list[0] === me.game_name ? MY_SPRITE : (spr ? spr[0] : otherSprite);
    sprites[2] = list[1] === me.game_name ? MY_SPRITE : (spr ? spr[1] : otherSprite);
    if (!sprites[1]) sprites[1] = spriteOf(null, null);
    if (!sprites[2]) sprites[2] = spriteOf(null, null);
    myColor = list[0] === me.game_name ? 1 : 2;
    show(null); $('topbar').hidden = false; $('react').hidden = false;
    trackLobby();
  }
  function sendMoves() {
    if (!net || !otherName) return;
    net.send('move', { g: gameNo, ms: g.moves.slice() }, [otherName]);
  }
  // the other player's list of moves: play the ones I do not have yet
  function syncMoves(ms) {
    if (ms.length <= g.moves.length) return;
    for (let i = 0; i < g.moves.length; i++) if (ms[i] !== g.moves[i]) { console.warn('Frog Four: boards differ'); return; }
    for (let i = g.moves.length; i < ms.length; i++) if (!place(ms[i])) return;
  }
  function wantAgain() {
    iWant = true;
    $('againBtn').disabled = true;
    $('resultNote').textContent = tr('f4.waitAgain', { name: otherName });
    net.send('again', { g: gameNo }, [otherName]);
    if (isHost && theyWant) hostStart();
  }
  function otherLeft() {
    if (mode !== 'online') return;
    const name = otherName || hostName;
    const playing = started && !g.winner;
    leaveRoom(false);
    if (playing) {
      stats.ow = (stats.ow || 0) + 1; saveStats();
      g.winner = myColor; overShown = true;
      sWin();
      showResult(tr('f4.youWin'), tr('f4.left', { name }));
    } else {
      showResult($('resultText').textContent || tr('f4.closed'), tr('f4.hostLeft', { name }));
    }
    $('againBtn').hidden = true;
    mode = 'online-over';
  }
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer);
    if (!room) return;
    const r = room; room = null;
    if (net) { net.close(); net = null; }
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { n: me.game_name } }).catch(() => {});
    setTimeout(() => sb.removeChannel(r), 300);
  }
  // quick reactions (at most one every 1.5 s)
  const EMOS = ['👍', '😮', '😂', '🐸'];
  let lastEmo = 0;
  document.querySelectorAll('#react [data-e]').forEach(b => {
    b.onclick = () => {
      if (mode !== 'online' || !net || !otherName || Date.now() - lastEmo < 1500) return;
      lastEmo = Date.now();
      net.send('emo', { e: b.dataset.e }, [otherName]);
      bubbles.push({ e: b.dataset.e, p: myColor, t: 2 });
    };
  });

  // online safety net: if I have waited a while for the other player's move, ask for the move list again
  // (a lost message, or my phone slept). At most one small message every 6 s, only while waiting.
  let waitSince = 0, lastAsk = 0;
  function askIfStuck(force) {
    if (mode !== 'online' || !net || !started || !otherName || g.winner || falling.length) { waitSince = 0; return; }
    if (g.turn === myColor) { waitSince = 0; return; }
    const now = Date.now();
    if (!waitSince) waitSince = now;
    if (force || (now - waitSince > 6000 && now - lastAsk > 6000)) { lastAsk = now; net.send('ask', { g: gameNo, n: g.moves.length }, [otherName]); }
  }
  setInterval(() => askIfStuck(false), 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) askIfStuck(true); });

  window.addEventListener('beforeunload', () => { if (room) leaveRoom(true); });
  VALPLang.onChange(() => { if (mode === 'menu') { renderLobby(); showRecord(); } peekBtn(lookMode); updateTools(); });
  showRecord();
  if (!TEST || params.get('online')) setupLobby(); else $('lobbyHint').textContent = '';
  // 🏆 tournament link four.html?room=CODE&vs=A|B (js/room_link.js)
  if (window.VALPRoomLink) VALPRoomLink.auto({ me: () => me.game_name, ready: () => lobbyReady, rooms: () => lobby ? Object.values(lobby.presenceState()).map(a => a[a.length - 1]) : [], idle: () => mode === 'menu', host: c => startOnline(true, c, me.game_name), join: (c, h) => startOnline(false, c, h) });
  if (TEST) window.__fourDbg = () => ({ mode, g, myColor, names, started, gameNo, otherName });
  if (TEST && params.get('auto')) { mode = 'cpu'; level = params.get('auto'); newRound(1); }
})();
