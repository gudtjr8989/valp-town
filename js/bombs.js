// VALP Town - Boom Berry Maze (bombs.html), a maze battle with berry bombs (2026-12-20).
//
//   A garden maze seen from above. Drop boom berries: after 2.5 s they pop in a cross (+ shape).
//   The blast breaks bushes / gift boxes, sets off other berries, and knocks out anyone standing in it.
//   It flies over the pond water, but stone and ice walls stop it. Last one standing wins the round.
//   From 1:15 the pond floods the maze from the outside in (sudden end), so a round never lasts forever.
//   Items hide in some bushes:
//     🌶️ Hot Pepper  - blast reaches 1 tile further (max 7)
//     🫐 Berry Pouch - 1 more berry at a time (max 6)
//     👟 Quick Shoes - walk faster (max 4)
//   Maps: 'garden' (bushes, a pond in the middle) and 'snow' (gift boxes, a more open checker of ice walls).
//
//   Online (2-4 people + CPU rivals): lobby presence 'bombs-lobby', room 'bombs-room-<id>'.
//   The host sends 'start' { seed, cs (match seed: picks the CPUs), map, players, cpus, lvl, scores, round, winTo } on the room channel (a few times).
//   The map and the hidden items come from the seed, so every screen builds the same maze.
//   js/net.js (VALPNet), star host <-> guests:
//     guest -> host  'me'    [x*100, y*100, dir, moving]   10/s on a direct line, 3/s through Supabase
//     host -> guests 'snap'  every player [x*100, y*100, dir, moving, alive, range, bombs, shoes]  same rates
//     guest -> host  'bomb' {c, r}   'got' {c, r} (I stand on an item)   'dead' {by} (a blast / the flood got me)
//     host -> all    'ev' {t:'bomb'|'boom'|'item'|'dead'|'round'}
//   The host owns berries, blasts, items and the CPUs; every player moves their own character and says when
//   they were caught (what you see on your own screen is what counts for you).
//   Solo works with no network at all.
//   Records: 'valp_bombs_wins' (matches won), 'valp_bombs_rounds' (rounds won), 'valp_best_bombs' (text for the arcade).
//   Mute 'valp_bombs_mute', CPU count 'valp_bombs_cpus', level 'valp_bombs_lvl', map 'valp_bombs_map', wins 'valp_bombs_winto'.
//   Test hook: window.__bombs. ?name=X&ch=Y test names, ?auto=1 my player is driven by the CPU brain.
(async () => {
  const L = window.VALPLang;
  L.add({
    en: {
      'bm.title': '💣 Boom Berry Maze', 'bm.back': 'Back to town', 'bm.feedback': '💬 Feedback',
      'bm.intro': 'Drop <b>boom berries</b> in the garden maze! They pop in a cross after a moment. Break the bushes, find items, and catch the others in the blast. Last one standing wins the round.',
      'bm.i1': '🌶️ <b>Hot Pepper</b>: your blast reaches one tile further.',
      'bm.i2': '🫐 <b>Berry Pouch</b>: drop one more berry at a time.',
      'bm.i3': '👟 <b>Quick Shoes</b>: walk faster.',
      'bm.map': 'Map:', 'bm.garden': '🌿 Pond Garden', 'bm.snow': '🎁 Snowy Yard', 'bm.cpus': 'CPU rivals', 'bm.level': 'CPU level:',
      'bm.easy': '🐣 Easy', 'bm.normal': '🐸 Normal', 'bm.hard': '🔥 Hard', 'bm.solo': '▶ Play the CPU',
      'bm.online': '🌐 Play with members (2-4)', 'bm.make': '➕ Make a room', 'bm.connecting': 'Connecting...',
      'bm.offline': 'Online rooms are not available right now. CPU games still work!',
      'bm.openRooms': 'Open rooms:', 'bm.noRooms': 'No open rooms yet. Make one!', 'bm.nobody': 'Nobody else is here right now. Make a room and wait, or play the CPU.',
      'bm.roomOf': "{name}'s maze", 'bm.roomNote': '{n} waiting', 'bm.playing': 'playing', 'bm.looking': 'looking around', 'bm.join': 'Join',
      'bm.controls': 'Keys: arrows / WASD move · Space drops a berry. Phone: joystick + 💣.',
      'bm.rec': 'Matches won: {m} · Rounds won: {r}', 'bm.winsTo': 'Wins to take the match:',
      'bm.fill': 'Fill empty spots with CPU rivals (4 players)', 'bm.start': '▶ Start', 'bm.leave': 'Leave',
      'bm.open': 'Your room is open! Press Start when everyone is here (4 people at most).', 'bm.joining': "Joining {name}'s room...",
      'bm.inRoom': 'Waiting for {name} to start...', 'bm.you': ' (you)', 'bm.host': '👑 host', 'bm.hostLeft': 'The host left the room.',
      'bm.cantJoin': "Couldn't join that room. Try again.", 'bm.full': 'That room is full.',
      'bm.again': 'Play again', 'bm.menu': 'Menu', 'bm.backRoom': '▶ Back to the room', 'bm.bombBtn': 'BOMB',
      'bm.ready': 'Move: arrows / joystick · Space / 💣 drops a berry', 'bm.ready2': 'Hide around a corner when it pops!',
      'bm.round': 'Round {n}', 'bm.roundWin': '{name} wins the round!', 'bm.youWinRound': 'You win the round! 🎉', 'bm.draw': 'Nobody is left. Draw!',
      'bm.matchWin': '🏆 {name} wins the match!', 'bm.youWin': '🏆 You won the match!', 'bm.out': 'Out!', 'bm.flood': '💧 The pond is flooding!',
      'bm.pepper': 'Hot Pepper!', 'bm.pouch': 'Berry Pouch!', 'bm.shoes': 'Quick Shoes!', 'bm.ko': '{a} caught {b}!', 'bm.self': '{b} got caught in their own blast!',
      'bm.tip1': '1️⃣ Drop a berry: Space (phone: 💣 button) next to a bush',
      'bm.tip2': '2️⃣ Red tiles are about to pop! Step around a corner, out of the cross',
      'bm.tip3': '3️⃣ Nice! Bushes can hide items: 🌶️ bigger blast · 🫐 more berries · 👟 faster',
      'bm.wins': 'wins', 'bm.left': 'left', 'bm.watch': 'You are out. Watch the others!', 'bm.newRec': '🎉 Another match win!', 'bm.cpu': 'CPU'
    },
    ko: {
      'bm.title': '💣 펑펑 열매 미로', 'bm.back': '마을로', 'bm.feedback': '💬 의견',
      'bm.intro': '정원 미로에 <b>펑펑 열매</b>를 놓아요! 잠시 뒤 십자 모양으로 펑 터져요. 덤불을 부수고 아이템을 찾고, 다른 사람을 폭발에 가둬요. 마지막까지 남으면 라운드 승리!',
      'bm.i1': '🌶️ <b>매운 고추</b>: 폭발이 한 칸 더 멀리 가요.',
      'bm.i2': '🫐 <b>열매 주머니</b>: 열매를 한 번에 하나 더 놓아요.',
      'bm.i3': '👟 <b>날쌘 신발</b>: 더 빨리 걸어요.',
      'bm.map': '맵:', 'bm.garden': '🌿 연못 정원', 'bm.snow': '🎁 눈 내린 마당', 'bm.cpus': '컴퓨터 상대', 'bm.level': '컴퓨터 실력:',
      'bm.easy': '🐣 쉬움', 'bm.normal': '🐸 보통', 'bm.hard': '🔥 어려움', 'bm.solo': '▶ 컴퓨터랑 하기',
      'bm.online': '🌐 멤버들이랑 하기 (2~4명)', 'bm.make': '➕ 방 만들기', 'bm.connecting': '연결 중...',
      'bm.offline': '지금은 온라인 방을 쓸 수 없어요. 컴퓨터랑은 할 수 있어요!',
      'bm.openRooms': '열린 방:', 'bm.noRooms': '아직 열린 방이 없어요. 하나 만들어 보세요!', 'bm.nobody': '지금 다른 사람이 없어요. 방을 만들고 기다리거나 컴퓨터랑 해요.',
      'bm.roomOf': '{name}의 미로', 'bm.roomNote': '{n}명 대기', 'bm.playing': '게임 중', 'bm.looking': '둘러보는 중', 'bm.join': '참가',
      'bm.controls': '키보드: 방향키 / WASD 이동 · 스페이스 열매 놓기. 휴대폰: 조이스틱 + 💣.',
      'bm.rec': '매치 승리 {m}번 · 라운드 승리 {r}번', 'bm.winsTo': '몇 번 이기면 우승:',
      'bm.fill': '빈 자리는 컴퓨터로 채우기 (4명)', 'bm.start': '▶ 시작', 'bm.leave': '나가기',
      'bm.open': '방이 열렸어요! 다 모이면 시작을 눌러요 (최대 4명).', 'bm.joining': '{name}의 방에 들어가는 중...',
      'bm.inRoom': '{name}님이 시작하길 기다리는 중...', 'bm.you': ' (나)', 'bm.host': '👑 방장', 'bm.hostLeft': '방장이 나갔어요.',
      'bm.cantJoin': '방에 못 들어갔어요. 다시 해 보세요.', 'bm.full': '방이 꽉 찼어요.',
      'bm.again': '다시 하기', 'bm.menu': '메뉴', 'bm.backRoom': '▶ 방으로 돌아가기', 'bm.bombBtn': '열매',
      'bm.ready': '이동: 방향키 / 조이스틱 · 스페이스 / 💣 열매 놓기', 'bm.ready2': '터질 때는 모퉁이 뒤로 숨어요!',
      'bm.round': '{n}라운드', 'bm.roundWin': '{name} 라운드 승리!', 'bm.youWinRound': '라운드 승리! 🎉', 'bm.draw': '모두 잡혔어요. 무승부!',
      'bm.matchWin': '🏆 {name} 우승!', 'bm.youWin': '🏆 우승했어요!', 'bm.out': '잡혔다!', 'bm.flood': '💧 연못 물이 차올라요!',
      'bm.pepper': '매운 고추!', 'bm.pouch': '열매 주머니!', 'bm.shoes': '날쌘 신발!', 'bm.ko': '{a}님이 {b}님을 잡았어요!', 'bm.self': '{b}님이 자기 열매에 잡혔어요!',
      'bm.tip1': '1️⃣ 열매 놓기: 덤불 옆에서 스페이스 (휴대폰: 💣 버튼)',
      'bm.tip2': '2️⃣ 빨간 칸은 곧 터져요! 십자 밖, 모퉁이 뒤로 피해요',
      'bm.tip3': '3️⃣ 잘했어요! 덤불 속 아이템: 🌶️ 큰 폭발 · 🫐 열매 추가 · 👟 빨라짐',
      'bm.wins': '승', 'bm.left': '나감', 'bm.watch': '잡혔어요. 다른 사람 구경해요!', 'bm.newRec': '🎉 매치 승리 +1!', 'bm.cpu': '컴'
    },
    // Tiếng Việt (no vi text = English)
    vi: {
      'bm.title': '💣 Mê cung Quả Nổ', 'bm.back': 'Về thị trấn', 'bm.feedback': '💬 Góp ý', 'bm.intro': 'Thả <b>quả nổ</b> trong mê cung khu vườn! Sau một lúc chúng nổ hình chữ thập. Phá bụi cây, tìm vật phẩm, và cho người khác dính vụ nổ. Ai trụ lại cuối cùng sẽ thắng hiệp.',
      'bm.i1': '🌶️ <b>Ớt Cay</b>: vụ nổ lan xa thêm một ô.', 'bm.i2': '🫐 <b>Túi Quả</b>: thả thêm được một quả cùng lúc.',
      'bm.i3': '👟 <b>Giày Nhanh</b>: đi nhanh hơn.', 'bm.map': 'Bản đồ:', 'bm.garden': '🌿 Vườn Ao', 'bm.snow': '🎁 Sân Tuyết',
      'bm.cpus': 'Đối thủ máy', 'bm.level': 'Mức của máy:', 'bm.easy': '🐣 Dễ', 'bm.normal': '🐸 Thường', 'bm.hard': '🔥 Khó',
      'bm.solo': '▶ Chơi với máy', 'bm.online': '🌐 Chơi với thành viên (2-4)', 'bm.make': '➕ Tạo phòng', 'bm.connecting': 'Đang kết nối...',
      'bm.offline': 'Hiện chưa thể chơi phòng online. Vẫn chơi với máy được!', 'bm.openRooms': 'Phòng đang mở:', 'bm.noRooms': 'Chưa có phòng nào. Hãy tạo một phòng!',
      'bm.nobody': 'Hiện không có ai khác ở đây. Tạo phòng rồi chờ, hoặc chơi với máy.', 'bm.roomOf': 'Mê cung của {name}',
      'bm.roomNote': '{n} người chờ', 'bm.playing': 'đang chơi', 'bm.looking': 'đang dạo quanh', 'bm.join': 'Vào', 'bm.controls': 'Phím: mũi tên / WASD để đi · Space thả quả nổ. Điện thoại: cần điều khiển + 💣.',
      'bm.rec': 'Trận thắng: {m} · Hiệp thắng: {r}', 'bm.winsTo': 'Số hiệp thắng để thắng trận:', 'bm.fill': 'Thêm đối thủ máy vào chỗ trống (4 người)',
      'bm.start': '▶ Bắt đầu', 'bm.leave': 'Rời đi', 'bm.open': 'Phòng của bạn đã mở! Bấm Bắt đầu khi mọi người đã đến (tối đa 4 người).',
      'bm.joining': 'Đang vào phòng của {name}...', 'bm.inRoom': 'Đang chờ {name} bắt đầu...', 'bm.you': ' (bạn)', 'bm.host': '👑 chủ phòng',
      'bm.hostLeft': 'Chủ phòng đã rời phòng.', 'bm.cantJoin': 'Không vào được phòng đó. Thử lại nhé.', 'bm.full': 'Phòng đó đã đủ người.',
      'bm.again': 'Chơi lại', 'bm.menu': 'Menu', 'bm.backRoom': '▶ Quay lại phòng', 'bm.bombBtn': 'BOM', 'bm.ready': 'Đi: mũi tên / cần điều khiển · Space / 💣 thả quả nổ',
      'bm.ready2': 'Nấp sau góc tường khi nó nổ!', 'bm.round': 'Hiệp {n}', 'bm.roundWin': '{name} thắng hiệp này!', 'bm.youWinRound': 'Bạn thắng hiệp này! 🎉',
      'bm.draw': 'Không còn ai. Hòa!', 'bm.matchWin': '🏆 {name} thắng trận!', 'bm.youWin': '🏆 Bạn thắng trận!', 'bm.out': 'Bị loại!',
      'bm.flood': '💧 Ao đang tràn nước!', 'bm.pepper': 'Ớt Cay!', 'bm.pouch': 'Túi Quả!', 'bm.shoes': 'Giày Nhanh!', 'bm.ko': '{a} đã hạ {b}!',
      'bm.self': '{b} dính vụ nổ của chính mình!', 'bm.wins': 'thắng', 'bm.left': 'đã rời', 'bm.watch': 'Bạn bị loại rồi. Xem mọi người chơi nhé!',
      'bm.newRec': '🎉 Thêm một trận thắng!', 'bm.cpu': 'Máy', 'bm.tip1': '1️⃣ Thả quả nổ: Space (điện thoại: nút 💣) cạnh bụi cây',
      'bm.tip2': '2️⃣ Ô đỏ sắp nổ! Bước qua góc, ra khỏi hình chữ thập', 'bm.tip3': '3️⃣ Giỏi lắm! Bụi cây có thể giấu vật phẩm: 🌶️ nổ xa hơn · 🫐 thêm quả · 👟 nhanh hơn'
    }
  });
  const t = (k, v) => L.t(k, v);

  // ---------- setup ----------
  const COLS = 17, ROWS = 13, T = 32, HUD = 36, W = COLS * T, H = ROWS * T + HUD, RES = 2, STEP = 1 / 60;
  const FUSE = 2.5, FIRE = 0.6, SPD = [3.3, 3.9, 4.5, 5.0, 5.4], MAXRG = 7, MAXCAP = 6, MAXSHOE = 4;
  const FLOOD_AT = 75, FLOOD_STEP = 0.32, LIMIT = 190, MAXP = 4;
  const EMPTY = 0, WALL = 1, BLOCK = 2, WATER = 3;
  const ITEMS = ['pepper', 'pouch', 'shoes'], ICON = { pepper: '🌶️', pouch: '🫐', shoes: '👟' };
  const DIRS = [[0, 1], [-1, 0], [1, 0], [0, -1]];   // the same order as the rows of a walk sheet: down, left, right, up
  const cv = document.getElementById('game'), ctx = cv.getContext('2d');
  cv.width = W * RES; cv.height = H * RES;
  const fx = VALPFx.create();
  const $ = id => document.getElementById(id);
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const sheetCache = {};
  const sheet = src => { if (!sheetCache[src]) { const im = new Image(); im.src = src; sheetCache[src] = im; } return sheetCache[src]; };
  const isTouch = VALPTouch.isTouch;
  const idx = (c, r) => r * COLS + c;
  const inside = (c, r) => c >= 0 && r >= 0 && c < COLS && r < ROWS;

  function fit() { VALPTouch.place(cv, W, H, { side: 150, bottom: 150, top: 52 }); }
  addEventListener('resize', fit); fit(); VALPTouch.onChange(fit);
  VALPTouch.exitButton({ ask: () => R && R.started && !R.over, onExit: () => leaveRoom(true) });

  // ---------- who am I ----------
  const V = window.VALP, sb = V && V.sb;
  let me = null;
  try { me = V ? await V.getPlayer() : null; } catch (e) { me = null; }
  if (!me) {
    let n = null;
    try { n = sessionStorage.getItem('valp_typing_guest'); } catch (e) { /* private mode */ }
    if (!n) { n = 'Guest ' + Math.floor(1000 + Math.random() * 9000); try { sessionStorage.setItem('valp_typing_guest', n); } catch (e) { /* ignore */ } }
    me = { game_name: n, character_id: 'guest_boy', is_guest: true };
  }
  const params = new URLSearchParams(location.search);
  if (params.get('name')) me = { game_name: params.get('name'), character_id: params.get('ch') || 'guest_girl', is_guest: true };   // tests
  const MY_CHAR = me.character_id || 'guest_boy';
  const pixelOf = ch => `images/character/${ch}_pixel.png`;
  const walkOf = ch => `images/character/${ch}_walk.png`;
  // CPU names stay the same on every screen (online games find players by name); only the shown text changes:
  // Hangul for Korean, the romanized name for English / Tiếng Việt
  const CPU_ROMAN = { '토비': 'Tobi', '미아': 'Mia', '렉스': 'Rex', '점미': 'Jummy', '토끼': 'Bunny', '개불': 'Gaebul', '탐구': 'Tamgu', '호호': 'Hoho' };
  const cpuShow = n => { const s = String(n == null ? '' : n); return window.VALPLang && VALPLang.get() === 'ko' ? s : s.replace(/^CPU (\S+)$/, (m, k) => 'CPU ' + (CPU_ROMAN[k] || k)); };
  const CPU_CHARS = [['토비', 'guest_boy'], ['미아', 'guest_girl'], ['렉스', 'little_ghost'], ['점미', 'jummy1'], ['토끼', 'blue_rabbit'], ['개불', 'gaebulbul'], ['탐구', 'tamgu'], ['호호', 'hohoia']];
  const COLORS = ['#ff6b6b', '#4dabf7', '#ffd43b', '#b197fc'];

  // ---------- sound (made by code, no files) ----------
  let ac = null, muted = lsGet('valp_bombs_mute') === '1';
  const soundBtn = $('soundBtn');
  const paintSound = () => { soundBtn.textContent = muted ? '🔇' : '🔊'; };
  paintSound();
  soundBtn.onclick = e => { e.stopPropagation(); muted = !muted; lsSet('valp_bombs_mute', muted ? '1' : '0'); paintSound(); soundBtn.blur(); };
  const audio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; } return ac; };
  function tone(f0, f1, dur, type = 'square', vol = 0.1, delay = 0) {
    if (muted || !audio()) return;
    try {
      const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + delay;
      o.type = type; o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), s + dur);
      g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(0.001, s + dur);
      o.connect(g); g.connect(ac.destination); o.start(s); o.stop(s + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  let noiseBuf = null;
  function noise(dur, vol, freq) {
    if (muted || !audio()) return;
    try {
      if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.6, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(), at = ac.currentTime;
      s.buffer = noiseBuf; f.type = 'lowpass'; f.frequency.setValueAtTime(freq, at); f.frequency.exponentialRampToValueAtTime(80, at + dur);
      g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.001, at + dur);
      s.connect(f); f.connect(g); g.connect(ac.destination); s.start(at); s.stop(at + dur);
    } catch (e) { /* no audio */ }
  }
  const SND = {
    drop: () => tone(300, 180, 0.09, 'triangle', 0.1),
    boom: near => { noise(0.45, near ? 0.32 : 0.16, 1800); tone(120, 40, 0.35, 'sine', near ? 0.22 : 0.1); },
    got: () => { tone(660, 990, 0.1, 'triangle', 0.09); tone(990, 1480, 0.12, 'triangle', 0.07, 0.08); },
    out: () => { tone(500, 90, 0.5, 'sawtooth', 0.08); },
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.16, 'square', 0.06, i * 0.11)),
    flood: () => tone(220, 110, 0.6, 'sine', 0.08),
    tick: () => tone(880, 880, 0.03, 'square', 0.03),
    chain: n => { for (let k = 1; k < Math.min(n, 5); k++) tone(200 + k * 60, 60, 0.18, 'square', 0.05, k * 0.05); },
    reveal: () => { tone(1320, 1760, 0.08, 'sine', 0.05); tone(1760, 2350, 0.1, 'sine', 0.04, 0.07); },
    start: () => [392, 523, 659].forEach((f, i) => tone(f, f * 1.01, 0.12, 'triangle', 0.07, i * 0.09)),
    step: () => tone(150 + Math.random() * 40, 90, 0.04, 'triangle', 0.025),
    coach: () => tone(880, 1175, 0.12, 'sine', 0.06)
  };

  // ---------- the maze ----------
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  const SPAWNS = [[1, 1], [COLS - 2, ROWS - 2], [COLS - 2, 1], [1, ROWS - 2]];
  const MAPS = {
    garden: { ground: ['#79c25a', '#71b853'], border: '#2f6b3a', wall: '#8b93a3', wallTop: '#aab2c0', fill: 0.72 },
    snow: { ground: ['#e8f1fb', '#dde9f6'], border: '#9cb6d6', wall: '#8fd0f0', wallTop: '#c9ecff', fill: 0.66 }
  };
  function buildMap(seed, mapId) {
    const rnd = rng(seed ^ 0x9e3779b9), g = new Uint8Array(COLS * ROWS), hid = new Map();
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const edge = c === 0 || r === 0 || c === COLS - 1 || r === ROWS - 1;
      let pillar = c % 2 === 0 && r % 2 === 0;
      if (mapId === 'snow' && pillar) pillar = (c + r) % 4 === 0;
      g[idx(c, r)] = edge || pillar ? WALL : EMPTY;
    }
    if (mapId === 'garden') { const mc = (COLS - 1) / 2, mr = (ROWS - 1) / 2; for (const c of [mc - 1, mc, mc + 1]) g[idx(c, mr)] = WATER; }
    const safe = new Set();
    for (const [sc, sr] of SPAWNS) for (const [dc, dr] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) safe.add(idx(sc + dc, sr + dr));
    const fill = MAPS[mapId].fill;
    for (let r = 1; r < ROWS - 1; r++) for (let c = 1; c < COLS - 1; c++) {
      const i = idx(c, r);
      if (g[i] !== EMPTY || safe.has(i)) continue;
      if (rnd() < fill) {
        g[i] = BLOCK;
        const u = rnd();
        if (u < 0.36) { const v = rnd(); hid.set(i, v < 0.36 ? 'pepper' : v < 0.72 ? 'pouch' : 'shoes'); }
      }
    }
    // the order the flood takes: a spiral from the outside in
    const order = [];
    let c0 = 1, r0 = 1, c1 = COLS - 2, r1 = ROWS - 2;
    while (c0 <= c1 && r0 <= r1) {
      for (let c = c0; c <= c1; c++) order.push(idx(c, r0));
      for (let r = r0 + 1; r <= r1; r++) order.push(idx(c1, r));
      if (r0 < r1) for (let c = c1 - 1; c >= c0; c--) order.push(idx(c, r1));
      if (c0 < c1) for (let r = r1 - 1; r > r0; r--) order.push(idx(c0, r));
      c0++; r0++; c1--; r1--;
    }
    return { g, hid, flood: order.filter(i => g[i] !== WALL && g[i] !== WATER) };
  }

  // ---------- a round ----------
  let R = null, clock = 0;
  function newRound(m, online) {
    const map = MAPS[m.map] ? m.map : 'garden';
    const B = buildMap(m.seed, map);
    const people = m.players.slice(0, MAXP);
    const list = people.map(p => ({ name: p.name, ch: p.ch || 'guest_boy', cpu: false }));
    const used = new Set(list.map(p => p.ch)), rnd = rng(m.cs || m.seed);   // cs: one seed for the whole match, so the CPUs stay the same
    const pool = CPU_CHARS.filter(([, ch]) => !used.has(ch));
    for (let i = 0; i < m.cpus && list.length < MAXP; i++) {
      const [nm, ch] = pool.length ? pool.splice(Math.floor(rnd() * pool.length), 1)[0] : CPU_CHARS[i];
      list.push({ name: 'CPU ' + nm, ch, cpu: true });
    }
    const players = list.map((p, i) => {
      const [c, r] = SPAWNS[i];
      return { ...p, color: COLORS[i], x: c + 0.5, y: r + 0.5, sx: c + 0.5, sy: r + 0.5, dir: 0, moving: false, alive: true,
        rg: 2, cap: 1, shoe: 0, me: p.name === me.game_name, remote: online && !p.cpu && p.name !== me.game_name,
        anim: 0, outAt: 0, gone: false, ai: { path: [], think: 0, bombCd: 0 } };
    });
    R = {
      seed: m.seed, map, g: B.g, hid: B.hid, floodOrder: B.flood, flooded: 0, items: new Map(), bombs: [], nextBomb: 1,
      fireUntil: new Float32Array(COLS * ROWS), fireBy: new Array(COLS * ROWS).fill(''),
      players, itemBorn: new Map(), tm: 0, acc: 0, started: false, over: false, online, endAt: 0, lvl: m.lvl || 'normal',
      calm: 4, coach: 0, coachT: 0,
      scores: { ...(m.scores || {}) }, round: m.round || 1, winTo: m.winTo || 2, banner: null, floodSaid: false, lastSecs: -1
    };
    for (const p of players) if (R.scores[p.name] == null) R.scores[p.name] = 0;
    // first time ever: a short guide in round 1, and the CPUs leave you alone a bit longer
    if (lsGet('valp_bombs_tut') !== '1' && !autoMe && m.seed !== 4242) { R.coach = 1; R.calm = 14; }   // until the guide is finished once
    groundCanvas = null;
    fx.clear();
  }
  const mine = () => R && R.players.find(p => p.me);
  const byName = n => R && R.players.find(p => p.name === n);
  const bombAt = (c, r) => R.bombs.find(b => b.c === c && b.r === r);
  const overlaps = (p, c, r) => Math.abs(p.x - (c + 0.5)) < 0.9 && Math.abs(p.y - (r + 0.5)) < 0.9;
  function open(c, r, p) {
    if (!inside(c, r) || R.g[idx(c, r)] !== EMPTY) return false;
    const b = bombAt(c, r);
    return !b || (p && b.pass.has(p.name));
  }

  // ---------- moving (grid lanes, with a gentle push around corners) ----------
  function stepMove(p, dx, dy, d) {
    if (!dx && !dy) return;
    const horiz = dx !== 0, dir = horiz ? dx : dy;
    let along = horiz ? p.x : p.y, perp = horiz ? p.y : p.x;
    const ac = Math.floor(along), pc = Math.floor(perp), off = perp - (pc + 0.5);
    const at = (a, b) => horiz ? open(a, b, p) : open(b, a, p);
    let lane = pc;
    if (!at(ac + dir, pc) && Math.abs(off) > 0.12) {              // blocked: slide into the next lane if it is free
      const alt = pc + Math.sign(off);
      if (at(ac + dir, alt) && at(ac, alt)) lane = alt;
    }
    if (lane === pc && !at(ac + dir, pc)) {                       // a wall ahead: walk up to the middle of my tile
      const mid = ac + 0.5;
      along = dir > 0 ? Math.min(mid, along + d) : Math.max(mid, along - d);
      if ((along - mid) * dir < 0 || Math.abs(along - mid) < 1e-6) { /* keep */ }
      // also settle into the middle of the lane
      const pm = pc + 0.5; perp += clamp(pm - perp, -d, d);
    } else {
      const target = lane + 0.5, gap = target - perp;
      if (Math.abs(gap) > 1e-3) { const m = Math.min(d, Math.abs(gap)); perp += Math.sign(gap) * m; d -= m; }
      if (d > 0) {
        along += dir * d;
        const cur = Math.floor(along);
        if (!at(cur + dir, lane) && (along - (cur + 0.5)) * dir > 0) along = cur + 0.5;
      }
    }
    if (horiz) { p.x = along; p.y = perp; } else { p.y = along; p.x = perp; }
  }
  const speedOf = p => SPD[clamp(p.shoe, 0, MAXSHOE)];

  // ---------- input ----------
  const keys = {}, pad = {}, held = [];
  const KEYDIR = { ArrowDown: 0, KeyS: 0, ArrowLeft: 1, KeyA: 1, ArrowRight: 2, KeyD: 2, ArrowUp: 3, KeyW: 3 };
  let stick = null, stickAxis = null;
  let autoMe = params.get('auto') === '1';
  function myDir() {
    if (stick && stick.on && Math.hypot(stick.x, stick.y) > 0.3) {
      const ax = Math.abs(stick.x), ay = Math.abs(stick.y);
      // keep the axis you are on until the other one is clearly stronger (no jitter at a diagonal)
      if (stickAxis === 'x' ? ay > ax * 1.3 : stickAxis === 'y' ? ax > ay * 1.3 : true) stickAxis = ax > ay ? 'x' : 'y';
      return stickAxis === 'x' ? (stick.x < 0 ? 1 : 2) : (stick.y < 0 ? 3 : 0);
    }
    stickAxis = null;
    for (let i = held.length - 1; i >= 0; i--) if (keys[held[i]]) return KEYDIR[held[i]];
    return -1;
  }
  addEventListener('keydown', e => {
    if (!R || !R.started || R.over) return;
    if (KEYDIR[e.code] != null || e.code === 'Space') e.preventDefault();
    if (KEYDIR[e.code] != null && !keys[e.code]) { const i = held.indexOf(e.code); if (i >= 0) held.splice(i, 1); held.push(e.code); }
    keys[e.code] = true;
    if ((e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyX') && !e.repeat) tryBomb();
  });
  addEventListener('keyup', e => { keys[e.code] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; for (const k in pad) pad[k] = 0; });
  document.addEventListener('visibilitychange', () => { last = performance.now(); });

  function tryBomb() {
    const m = mine(); if (!R || !R.started || R.over || !m || !m.alive) return;
    const c = Math.floor(m.x), r = Math.floor(m.y);
    if (mode === 'guest') {
      if (bombAt(c, r) || R.bombs.filter(b => b.by === m.name).length >= m.cap) return;
      if (net) net.send('bomb', { c, r }, [hostName]);
      SND.drop(); VALPTouch.buzz(12);
    } else if (placeBomb(m, c, r)) VALPTouch.buzz(12);
  }

  // ---------- berries and blasts (the host / solo decides) ----------
  function placeBomb(p, c, r) {
    if (!p.alive || !inside(c, r) || R.g[idx(c, r)] !== EMPTY || bombAt(c, r)) return null;
    if (R.bombs.filter(b => b.by === p.name).length >= p.cap) return null;
    const b = { id: R.nextBomb++, c, r, rg: p.rg, by: p.name, t: FUSE, born: R.tm, pass: new Set([p.name]) };
    for (const q of R.players) if (q.alive && overlaps(q, c, r)) b.pass.add(q.name);
    R.bombs.push(b);
    if (p.me || !R.online) SND.drop();
    if (R.online) tellAll({ t: 'bomb', id: b.id, c, r, rg: b.rg, by: b.by });
    return b;
  }
  function blastCells(b, g) {
    const cells = [[b.c, b.r]];
    for (const [dc, dr] of DIRS) {
      for (let i = 1; i <= b.rg; i++) {
        const c = b.c + dc * i, r = b.r + dr * i;
        if (!inside(c, r)) break;
        const v = g[idx(c, r)];
        if (v === WALL) break;
        cells.push([c, r]);
        if (v === BLOCK) break;
        if (v === EMPTY && R.bombs.some(o => o !== b && o.c === c && o.r === r)) break;
      }
    }
    return cells;
  }
  function explode(first) {
    const queue = [first], fire = new Set(), broke = new Set(), ids = [], by = [];
    while (queue.length) {
      const b = queue.shift(); if (b.done) continue;
      b.done = true; ids.push(b.id); by.push(b.by);
      for (const [c, r] of blastCells(b, R.g)) {
        const i = idx(c, r);
        fire.add(i);
        if (R.g[i] === BLOCK) broke.add(i);
        const o = R.bombs.find(q => !q.done && q.c === c && q.r === r);
        if (o) queue.push(o);
      }
    }
    // who owns each fire tile: the first berry that reached it (good enough for "who caught whom")
    const own = {};
    for (const id of ids) { const b = R.bombs.find(q => q.id === id); if (b) for (const [c, r] of blastCells(b, R.g)) if (own[idx(c, r)] == null) own[idx(c, r)] = b.by; }
    const ev = { t: 'boom', ids, fire: [...fire], broke: [...broke], own: [...fire].map(i => own[i] || first.by) };
    applyBoom(ev);
    if (R.online) tellAll(ev);
  }
  function applyBoom(ev) {
    if (!R || !Array.isArray(ev.fire)) return;
    const ids = new Set(ev.ids || []);
    const popped = R.bombs.filter(b => ids.has(b.id));
    for (const b of popped) {
      const bx = (b.c + 0.5) * T, by = (b.r + 0.5) * T + HUD;
      fx.burst(bx, by, popped.length > 1 ? 'heavy' : 'small', '#ffd166');
      fx.ring(bx, by, { color: '#ff922b', r: 22 + b.rg * 6, life: 0.35, width: 3 });
    }
    if (popped.length > 1) SND.chain(popped.length);
    R.bombs = R.bombs.filter(b => !ids.has(b.id));
    const m = mine();
    let near = false;
    ev.fire.forEach((i, k) => {
      i = i | 0; if (i < 0 || i >= COLS * ROWS) return;
      R.items.delete(i);
      R.fireUntil[i] = R.tm + FIRE;
      R.fireBy[i] = (ev.own && ev.own[k]) || '';
      const c = i % COLS, r = Math.floor(i / COLS);
      if (m && Math.abs(m.x - c - 0.5) + Math.abs(m.y - r - 0.5) < 4) near = true;
      if (Math.random() < 0.35) fx.sparks((c + 0.5) * T, (r + 0.5) * T + HUD, { n: 3, colors: ['#ffd166', '#ff922b', '#fff'], speed: 90, life: 0.4 });
    });
    for (let i of ev.broke || []) {
      i = i | 0; if (R.g[i] !== BLOCK) continue;
      R.g[i] = EMPTY;
      const c = i % COLS, r = Math.floor(i / COLS);
      fx.sparks((c + 0.5) * T, (r + 0.5) * T + HUD, { n: 8, colors: R.map === 'snow' ? ['#ff6b6b', '#63e6be', '#fff'] : ['#5aa64a', '#ff9ec7', '#3d7a34'], speed: 120, life: 0.5 });
      const it = R.hid.get(i);
      if (it) { R.items.set(i, it); R.itemBorn.set(i, R.tm); fx.sparks((c + 0.5) * T, (r + 0.5) * T + HUD, { n: 10, colors: ['#ffd166', '#fff'], speed: 70, life: 0.6, up: 40 }); if (m && Math.abs(m.x - c - 0.5) + Math.abs(m.y - r - 0.5) < 6) SND.reveal(); }
    }
    SND.boom(near);
    fx.shake(near ? 5 : 2, 0.2);
    if (near) VALPTouch.buzz(25);
  }
  function giveItem(p, i, k) {
    R.items.delete(i);
    fx.sparks((i % COLS + 0.5) * T, (Math.floor(i / COLS) + 0.5) * T + HUD, { n: 12, colors: ['#ffd166', '#9bd77a', '#fff'], speed: 110, life: 0.5 });
    if (p.me && R.coach === 3) R.coachT = Math.min(R.coachT, R.tm + 1.5);
    if (k === 'pepper') p.rg = Math.min(MAXRG, p.rg + 1);
    else if (k === 'pouch') p.cap = Math.min(MAXCAP, p.cap + 1);
    else if (k === 'shoes') p.shoe = Math.min(MAXSHOE, p.shoe + 1);
    if (p.me) {
      SND.got();
      fx.text(p.x * T, p.y * T + HUD - 22, ICON[k] + ' ' + t('bm.' + k), { color: '#ffd166', size: 14, life: 1.1 });
      VALPTouch.buzz(20);
    }
    paintBombNum();
  }
  function knockOut(p, by) {
    if (!p.alive) return;
    p.alive = false; p.outAt = R.tm; p.moving = false;
    fx.sparks(p.x * T, p.y * T + HUD, { n: 18, colors: ['#fff', '#ffd166', p.color], speed: 150 });
    fx.ring(p.x * T, p.y * T + HUD, { color: p.color, r: 26, life: 0.5 });
    if (p.me) { SND.out(); fx.flash('#ff6b6b', 0.25, 0.3); VALPTouch.buzz(120); fx.text(p.x * T, p.y * T + HUD - 26, t('bm.out'), { color: '#ff6b6b', size: 20, life: 1.6 }); }
    const msg = !by ? '' : by === p.name ? t('bm.self', { b: shortName(p.name) }) : t('bm.ko', { a: shortName(by), b: shortName(p.name) });
    if (msg) R.feed = { text: msg, until: R.tm + 2.4 };
  }
  const shortName = n => cpuShow(n).replace(/^CPU /, '');
  function isFire(i) { return R.fireUntil[i] > R.tm; }

  // ---------- the flood (both host and guests count it from their own round clock) ----------
  function tickFlood() {
    if (R.tm < FLOOD_AT) return;
    if (!R.floodSaid) { R.floodSaid = true; SND.flood(); R.feed = { text: t('bm.flood'), until: R.tm + 3 }; }
    const want = Math.min(R.floodOrder.length, Math.floor((R.tm - FLOOD_AT) / FLOOD_STEP) + 1);
    while (R.flooded < want) {
      const i = R.floodOrder[R.flooded++];
      R.g[i] = WATER; R.items.delete(i);
      if (mode !== 'guest') { const b = R.bombs.find(q => idx(q.c, q.r) === i); if (b) R.bombs = R.bombs.filter(q => q !== b); }
      else R.bombs = R.bombs.filter(q => idx(q.c, q.r) !== i);
      fx.sparks((i % COLS + 0.5) * T, (Math.floor(i / COLS) + 0.5) * T + HUD, { n: 4, colors: ['#74c0fc', '#d0ebff'], speed: 60, life: 0.4 });
    }
  }
  const floodSoon = i => {                // seconds until this tile floods (Infinity if not soon)
    if (R.tm < FLOOD_AT - 3) return Infinity;
    const k = R.floodOrder.indexOf(i);
    if (k < 0) return Infinity;
    const at = FLOOD_AT + k * FLOOD_STEP - R.tm;
    return at < 3.5 ? Math.max(0, at) : Infinity;
  };

  // ---------- CPU brain ----------
  const LVL = { easy: { think: 0.42, oops: 0.12, aggro: 0.35, items: 4 }, normal: { think: 0.22, oops: 0.03, aggro: 0.7, items: 7 }, hard: { think: 0.1, oops: 0, aggro: 1, items: 10 } };
  function dangerMap(extra) {
    const d = new Float32Array(COLS * ROWS).fill(Infinity);
    const list = R.bombs.map(b => ({ b, t: b.t }));
    if (extra) list.push({ b: extra, t: extra.t });
    const cellsOf = list.map(x => blastCells(x.b, R.g));
    for (let pass = 0; pass < 3; pass++) {          // a berry in another berry's blast pops when that one pops
      list.forEach((x, k) => {
        for (const [c, r] of cellsOf[k]) list.forEach((y, j) => { if (j !== k && y.b.c === c && y.b.r === r && x.t < y.t) y.t = x.t; });
      });
    }
    list.forEach((x, k) => { for (const [c, r] of cellsOf[k]) { const i = idx(c, r); d[i] = Math.min(d[i], x.t); } });
    for (let i = 0; i < d.length; i++) {
      if (isFire(i)) d[i] = 0;
      const f = floodSoon(i); if (f < d[i]) d[i] = f;
    }
    return d;
  }
  // breadth-first walk from my tile. fn(i, dist) -> true to stop. Returns the path to the stop tile, or null.
  function walk(p, danger, careful, fn, extraBlock) {
    const sc = Math.floor(p.x), sr = Math.floor(p.y), start = idx(sc, sr), spd = speedOf(p);
    const prev = new Int16Array(COLS * ROWS).fill(-1), dist = new Int16Array(COLS * ROWS).fill(-1);
    dist[start] = 0;
    const q = [start];
    while (q.length) {
      const i = q.shift(), c = i % COLS, r = (i / COLS) | 0;
      if (fn(i, dist[i])) {
        const path = []; let k = i;
        while (k !== start) { path.unshift(k); k = prev[k]; }
        return path;
      }
      for (const [dc, dr] of DIRS) {
        const nc = c + dc, nr = r + dr, n = idx(nc, nr);
        if (!inside(nc, nr) || dist[n] >= 0 || R.g[n] !== EMPTY || bombAt(nc, nr) || n === extraBlock) continue;
        const arrive = (dist[i] + 1) / spd + 0.15;
        if (isFire(n)) continue;
        if (careful && danger[n] < Infinity && danger[n] < arrive + 0.35 && danger[n] + FIRE > arrive - 0.6) continue;
        dist[n] = dist[i] + 1; prev[n] = i; q.push(n);
      }
    }
    return null;
  }
  function inLine(c, r, rg, tc, tr) {
    if (c !== tc && r !== tr) return false;
    const n = Math.abs(tc - c) + Math.abs(tr - r);
    if (n > rg) return false;
    const dc = Math.sign(tc - c), dr = Math.sign(tr - r);
    for (let k = 1; k < n; k++) { const v = R.g[idx(c + dc * k, r + dr * k)]; if (v === WALL || v === BLOCK) return false; }
    return true;
  }
  function safeToBomb(p, c, r, lv) {
    if (Math.random() < lv.oops) return true;
    const extra = { c, r, rg: p.rg, t: FUSE, by: p.name };
    const d = dangerMap(extra);
    return !!walk(p, d, true, i => d[i] === Infinity && R.g[i] === EMPTY, -1);
  }
  function cpuThink(p) {
    const lv = LVL[R.lvl] || LVL.normal, ai = p.ai;
    const c = Math.floor(p.x), r = Math.floor(p.y), here = idx(c, r);
    const danger = dangerMap(null);
    const foes = R.players.filter(q => q !== p && q.alive);
    // 1. in danger: run to the nearest safe tile
    if (danger[here] < Infinity) {
      ai.path = walk(p, danger, true, i => danger[i] === Infinity, -1) || walk(p, danger, false, i => danger[i] === Infinity, -1) || [];
      return;
    }
    const mineCount = R.bombs.filter(b => b.by === p.name).length;
    const canBomb = mineCount < p.cap && !bombAt(c, r) && ai.bombCd <= 0;
    // 2. a good spot right here: a bush next to me, or someone in my blast line
    if (canBomb) {
      const bush = DIRS.some(([dc, dr]) => R.g[idx(c + dc, r + dr)] === BLOCK);
      const calm = R.tm < R.calm;
      const foeHit = !calm && foes.some(q => inLine(c, r, p.rg, Math.floor(q.x), Math.floor(q.y)));
      const foeNear = !calm && foes.some(q => Math.abs(q.x - p.x) + Math.abs(q.y - p.y) < 2.2);
      if ((bush || (foeHit && Math.random() < lv.aggro) || (foeNear && Math.random() < lv.aggro * 0.6)) && safeToBomb(p, c, r, lv)) {
        placeBomb(p, c, r); ai.bombCd = 0.5;
        const d2 = dangerMap(null);
        ai.path = walk(p, d2, true, i => d2[i] === Infinity, -1) || [];
        return;
      }
    }
    // 3. somewhere to go: an item close by, a tile next to a bush, or a rival
    const blocksLeft = R.g.some(v => v === BLOCK);
    let best = null, bestScore = Infinity;
    walk(p, danger, true, (i, dist) => {
      if (danger[i] < Infinity || dist > 14) return false;
      const ic = i % COLS, ir = (i / COLS) | 0;
      let s = Infinity;
      if (R.items.has(i) && dist <= lv.items) s = dist - 5;
      else if (dist > 0 && mineCount < p.cap && DIRS.some(([dc, dr]) => R.g[idx(ic + dc, ir + dr)] === BLOCK)) s = dist + (blocksLeft ? 0 : 99);
      else if (dist > 0 && R.tm >= R.calm && foes.some(q => inLine(ic, ir, p.rg, Math.floor(q.x), Math.floor(q.y)))) s = dist + (blocksLeft ? 3 : -2) + (1 - lv.aggro) * 4;
      if (s < bestScore) { bestScore = s; best = i; }
      return false;
    }, -1);
    if (best != null) { ai.path = walk(p, danger, true, i => i === best, -1) || []; return; }
    // 4. nothing to do: wander to a random safe neighbour
    const opts = DIRS.map(([dc, dr]) => idx(c + dc, r + dr)).filter(i => R.g[i] === EMPTY && !bombAt(i % COLS, (i / COLS) | 0) && danger[i] === Infinity);
    ai.path = opts.length ? [opts[Math.floor(Math.random() * opts.length)]] : [];
  }
  function cpuMove(p, dt) {
    const lv = LVL[R.lvl] || LVL.normal, ai = p.ai;
    ai.think -= dt; ai.bombCd -= dt;
    const c = Math.floor(p.x), r = Math.floor(p.y);
    if (ai.path.length && ai.path[0] === idx(c, r) && Math.abs(p.x - c - 0.5) < 0.12 && Math.abs(p.y - r - 0.5) < 0.12) { ai.path.shift(); if (!ai.path.length) ai.think = 0; }
    if (ai.think <= 0) { ai.think = lv.think * (0.8 + Math.random() * 0.4); cpuThink(p); }
    const next = ai.path[0];
    if (next == null) { p.moving = false; return; }
    const nc = next % COLS, nr = (next / COLS) | 0;
    let dx = Math.sign(nc - c), dy = Math.sign(nr - r);
    if (!dx && !dy) { dx = Math.sign(nc + 0.5 - p.x); dy = Math.sign(nr + 0.5 - p.y); if (Math.abs(nc + 0.5 - p.x) < 0.05) dx = 0; if (Math.abs(nr + 0.5 - p.y) < 0.05) dy = 0; }
    if (Math.abs(nc - c) + Math.abs(nr - r) > 1) { ai.path = []; ai.think = 0; return; }   // pushed off the path
    if (dx && dy) dy = 0;
    if (!dx && !dy) { p.moving = false; return; }
    const d = dx < 0 ? 1 : dx > 0 ? 2 : dy < 0 ? 3 : 0;
    p.dir = d; p.moving = true;
    const bx = p.x, by = p.y;
    stepMove(p, dx, dy, speedOf(p) * dt);
    if (Math.abs(p.x - bx) + Math.abs(p.y - by) < 1e-4) { ai.stuck = (ai.stuck || 0) + dt; if (ai.stuck > 0.4) { ai.stuck = 0; ai.path = []; ai.think = 0; } } else ai.stuck = 0;
  }

  // ---------- the game step ----------
  function moveMe(m, dt) {
    if (!m || !m.alive) return;
    if (autoMe) { cpuMove(m, dt); return; }
    const d = myDir();
    if (d < 0) { m.moving = false; m.lastMove = -1; return; }
    m.dir = d; m.moving = true;
    const dist = speedOf(m) * dt, [dx, dy] = DIRS[d];
    // turn buffer: pressing a side that is still a wall keeps you walking the way you were going,
    // and you turn by yourself at the next opening (so you never have to hit the corner exactly)
    const try1 = { name: m.name, x: m.x, y: m.y };
    stepMove(try1, dx, dy, dist);
    const progress = (try1.x - m.x) * dx + (try1.y - m.y) * dy;
    const lm = m.lastMove;
    if (progress < 1e-4 && lm >= 0 && (lm === 0 || lm === 3) !== (d === 0 || d === 3)) {
      const bx = m.x, by = m.y;
      stepMove(m, DIRS[lm][0], DIRS[lm][1], dist);
      if (Math.abs(m.x - bx) + Math.abs(m.y - by) > 1e-4) { m.dir = lm; return; }
    }
    m.x = try1.x; m.y = try1.y;
    if (progress >= 1e-4) { m.lastMove = d; m.stepT = (m.stepT || 0) - dt; if (m.stepT <= 0) { m.stepT = 0.3 - m.shoe * 0.03; SND.step(); } }
  }
  function freePasses() {
    for (const b of R.bombs) for (const n of [...b.pass]) { const p = byName(n); if (!p || !p.alive || !overlaps(p, b.c, b.r)) b.pass.delete(n); }
  }
  function simStep() {
    R.tm += STEP;
    tickFlood();
    const m = mine();
    moveMe(m, STEP);
    if (mode !== 'guest') {
      for (const p of R.players) if (p.cpu && p.alive) cpuMove(p, STEP);
      // berries
      for (const b of R.bombs.slice()) { if (b.done) continue; b.t -= STEP; if (b.t <= 0) explode(b); }
    } else for (const b of R.bombs) b.t = Math.max(0.05, b.t - STEP);
    freePasses();
    // who is caught: the host / solo judges itself and the CPUs; every guest judges themself
    for (const p of R.players) {
      if (!p.alive || p.remote) continue;
      if (mode === 'guest' && !p.me) continue;
      const i = idx(Math.floor(p.x), Math.floor(p.y));
      if (isFire(i) || R.g[i] === WATER) {
        const by = isFire(i) ? R.fireBy[i] : '';
        if (mode === 'guest') { knockOut(p, by); if (net) net.send('dead', { by }, [hostName]); }
        else { knockOut(p, by); if (R.online) tellAll({ t: 'dead', name: p.name, by }); }
      }
    }
    // items
    for (const p of R.players) {
      if (!p.alive) continue;
      const i = idx(Math.floor(p.x), Math.floor(p.y)), k = R.items.get(i);
      if (!k) continue;
      if (mode === 'guest') { if (p.me && R.asked !== i) { R.asked = i; if (net) net.send('got', { i }, [hostName]); } }
      else if (!p.remote) { giveItem(p, i, k); if (R.online) tellAll({ t: 'item', i, to: p.name, k }); }
    }
    if (mode !== 'guest') checkRoundEnd();
  }
  function checkRoundEnd() {
    if (R.over) return;
    const alive = R.players.filter(p => p.alive);
    if ((alive.length <= 1 || R.tm > LIMIT) && !R.endAt) R.endAt = R.tm + 1.0;
    if (R.endAt && R.tm >= R.endAt) {
      const left = R.players.filter(p => p.alive);
      finishRound(left.length === 1 ? left[0].name : null);
    }
  }
  function finishRound(win) {
    if (R.over) return;
    R.over = true;
    if (win && R.scores[win] != null) R.scores[win]++;
    if (mode !== 'guest' && R.online) tellAll({ t: 'round', win, scores: R.scores });
    const m = mine();
    const wp = win && byName(win);
    if (wp) fx.sparks(wp.x * T, wp.y * T + HUD - 10, { n: 40, colors: ['#ffd166', '#9bd77a', '#ff7aa2', '#74c0fc', '#fff'], speed: 200, up: 120 });
    if (win && m && win === m.name) { SND.win(); lsSet('valp_bombs_rounds', String((+lsGet('valp_bombs_rounds') || 0) + 1)); }
    const champ = Object.keys(R.scores).find(n => R.scores[n] >= R.winTo);
    R.banner = { text: !win ? t('bm.draw') : m && win === m.name ? t('bm.youWinRound') : t('bm.roundWin', { name: shortName(win) }), at: clock, champ };
    $('pad').hidden = true;
    setTimeout(() => {
      if (!R || R.banner == null) return;
      if (champ) endMatch(champ);
      else if (mode === 'solo') nextSoloRound();
      else if (mode === 'host') hostStart(true);
    }, 2600);
  }
  function update(dt) {
    if (!R || !R.started) return;
    for (const p of R.players) p.anim += dt * (p.moving ? 1 : 0);
    if (!R.over) {
      R.acc += dt;
      let n = 0;
      while (R.acc >= STEP && n < 8) { simStep(); R.acc -= STEP; n++; if (R.over) break; }
      if (n === 8) R.acc = 0;
      netTick();
      if (R.coach) tickCoach();
      const secs = Math.ceil(FLOOD_AT - R.tm);
      if (secs <= 5 && secs > 0 && secs !== R.lastSecs) { R.lastSecs = secs; SND.tick(); }
    } else R.tm += dt;
    // smooth the players I only hear about
    const k = Math.min(1, dt * 14);
    for (const p of R.players) {
      if (p.remote || (mode === 'guest' && !p.me)) {
        if (p.rx != null) { if (Math.abs(p.rx - p.x) + Math.abs(p.ry - p.y) > 2.5) { p.x = p.rx; p.y = p.ry; } else { p.x += (p.rx - p.x) * k; p.y += (p.ry - p.y) * k; } }
        if (p.moving) p.anim += dt;
      }
    }
    paintBombNum();
  }

  function tickCoach() {
    const m = mine(); if (!m) return;
    const mineB = R.bombs.some(b => b.by === m.name);
    if (!m.alive) { R.coach = 0; return; }                       // caught: the guide comes back next round
    if (R.coach === 3 && R.tm > R.coachT) { R.coach = 0; lsSet('valp_bombs_tut', '1'); return; }
    if (R.coach === 1 && mineB) { R.coach = 2; SND.coach(); }
    else if (R.coach === 2 && !mineB) { R.coach = 3; R.coachT = R.tm + 6; SND.coach(); }
  }
  function drawCoach() {
    const text = t('bm.tip' + R.coach);
    ctx.font = 'bold 13px sans-serif';
    const w = Math.min(W - 16, ctx.measureText(text).width + 28), y = H - 40 + Math.sin(clock * 5) * 2;
    ctx.fillStyle = 'rgba(29,35,64,.92)'; ctx.fillRect(W / 2 - w / 2, y, w, 28);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2; ctx.strokeRect(W / 2 - w / 2, y, w, 28);
    ctx.fillStyle = '#ffd166'; ctx.fillText(text, W / 2, y + 19, w - 16);
  }

  // ---------- drawing ----------
  let groundCanvas = null;
  function drawGround() {
    const M = MAPS[R.map];
    groundCanvas = document.createElement('canvas'); groundCanvas.width = W * RES; groundCanvas.height = (H - HUD) * RES;
    const g = groundCanvas.getContext('2d'); g.setTransform(RES, 0, 0, RES, 0, 0);
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      g.fillStyle = M.ground[(c + r) % 2]; g.fillRect(c * T, r * T, T, T);
      if (R.map === 'garden' && (c * 7 + r * 13) % 5 === 0) { g.fillStyle = '#5fa846'; g.fillRect(c * T + 8, r * T + 20, 2, 5); g.fillRect(c * T + 12, r * T + 18, 2, 7); }
      if (R.map === 'snow' && (c * 5 + r * 3) % 7 === 0) { g.fillStyle = '#ffffff'; g.fillRect(c * T + 20, r * T + 9, 3, 3); }
    }
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const v = R.g[idx(c, r)];
      if (v !== WALL) continue;
      const x = c * T, y = r * T, edge = c === 0 || r === 0 || c === COLS - 1 || r === ROWS - 1;
      if (edge) {
        g.fillStyle = M.border; g.fillRect(x, y, T, T);
        if (R.map === 'garden') { g.fillStyle = '#3c8447'; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x + 6 + k * 10, y + 12 + (k % 2) * 6, 7, 0, 7); g.fill(); } }
        else { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + 10, y + 12, 9, 0, 7); g.arc(x + 22, y + 18, 9, 0, 7); g.fill(); }
      } else {
        g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + 3, y + 6, T - 4, T - 4);
        g.fillStyle = M.wall; roundRect(g, x + 2, y + 2, T - 4, T - 4, 6); g.fill();
        g.fillStyle = M.wallTop; roundRect(g, x + 4, y + 3, T - 8, T - 14, 5); g.fill();
        if (R.map === 'garden') { g.fillStyle = '#6aa84f'; g.fillRect(x + 6, y + 4, 8, 3); g.fillRect(x + 18, y + 22, 6, 3); }
        else { g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(x + 8, y + 6, 4, 8); }
      }
    }
  }
  function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function drawBlock(c, r) {
    const x = c * T, y = r * T + HUD;
    if (R.map === 'snow') {
      const red = (c + r) % 2 === 0;
      ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(x + 4, y + 7, T - 6, T - 7);
      ctx.fillStyle = red ? '#e85d5d' : '#3fb68b'; ctx.fillRect(x + 3, y + 4, T - 6, T - 7);
      ctx.fillStyle = red ? '#c94444' : '#2f9670'; ctx.fillRect(x + 3, y + T - 10, T - 6, 7);
      ctx.fillStyle = '#ffe08a'; ctx.fillRect(x + T / 2 - 2, y + 4, 4, T - 7); ctx.fillRect(x + 3, y + 13, T - 6, 4);
      ctx.beginPath(); ctx.arc(x + T / 2 - 5, y + 4, 4, 0, 7); ctx.arc(x + T / 2 + 5, y + 4, 4, 0, 7); ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.beginPath(); ctx.ellipse(x + 16, y + 27, 13, 4, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#3f8f3a';
      ctx.beginPath(); ctx.arc(x + 10, y + 18, 9, 0, 7); ctx.arc(x + 22, y + 18, 9, 0, 7); ctx.arc(x + 16, y + 11, 10, 0, 7); ctx.fill();
      ctx.fillStyle = '#56a84b'; ctx.beginPath(); ctx.arc(x + 13, y + 10, 5, 0, 7); ctx.arc(x + 21, y + 15, 4, 0, 7); ctx.fill();
      const fl = ['#ff9ec7', '#fff3a0', '#ffffff'][(c * 3 + r) % 3];
      ctx.fillStyle = fl; ctx.fillRect(x + 8 + (c % 3) * 4, y + 15, 3, 3); ctx.fillRect(x + 19, y + 9 + (r % 3) * 3, 3, 3);
    }
  }
  function drawWater(c, r) {
    const x = c * T, y = r * T + HUD;
    ctx.fillStyle = '#4a9fe0'; ctx.fillRect(x, y, T, T);
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2;
    const w = Math.sin(clock * 2 + c + r) * 3;
    ctx.beginPath(); ctx.moveTo(x + 5 + w, y + 10); ctx.lineTo(x + 13 + w, y + 10); ctx.moveTo(x + 17 - w, y + 22); ctx.lineTo(x + 26 - w, y + 22); ctx.stroke();
    if (R.map === 'garden' && R.flooded === 0 && (c + r) % 2 === 0) { ctx.fillStyle = '#4fae4a'; ctx.beginPath(); ctx.arc(x + 16, y + 16, 7, 0.3, 6); ctx.lineTo(x + 16, y + 16); ctx.fill(); }
  }
  function drawBomb(b) {
    const x = (b.c + 0.5) * T, y = (b.r + 0.5) * T + HUD, left = Math.max(0, b.t);
    const age = R.tm - (b.born || 0), land = age < 0.18 ? 1.35 - age * 2 : 1;
    const pulse = land * (1 + Math.sin(clock * (8 + (FUSE - left) * 8)) * 0.07 * (1 + (FUSE - left)));
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(x, y + 11, 10, 4, 0, 0, 7); ctx.fill();
    ctx.save(); ctx.translate(x, y + 2); ctx.scale(pulse, pulse);
    ctx.fillStyle = left < 0.7 && Math.floor(clock * 12) % 2 ? '#ff6b6b' : '#6b3fa0';
    ctx.beginPath(); ctx.arc(0, 0, 11, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.arc(-4, -4, 3.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#4fae4a'; ctx.beginPath(); ctx.ellipse(4, -11, 6, 3, -0.5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -10); ctx.quadraticCurveTo(-3, -15, -1, -18); ctx.stroke();
    ctx.fillStyle = Math.floor(clock * 20) % 2 ? '#ffd166' : '#fff'; ctx.beginPath(); ctx.arc(-1, -19, 2.5 + Math.random(), 0, 7); ctx.fill();
    ctx.restore();
  }
  // where the berries will pop: faint red tiles that get stronger near the end (helps new players)
  function drawDanger() {
    const seen = new Float32Array(COLS * ROWS);
    for (const b of R.bombs) {
      const k = clamp(1 - b.t / FUSE, 0, 1);
      for (const [c, r] of blastCells(b, R.g)) { const i = idx(c, r); seen[i] = Math.max(seen[i], k); }
    }
    for (let i = 0; i < seen.length; i++) {
      if (!seen[i]) continue;
      const k = seen[i], a = 0.07 + 0.28 * k * k + (k > 0.75 ? 0.08 * Math.sin(clock * 25) : 0);
      ctx.fillStyle = `rgba(255,70,70,${a.toFixed(3)})`;
      ctx.fillRect((i % COLS) * T + 2, ((i / COLS) | 0) * T + HUD + 2, T - 4, T - 4);
    }
  }
  function drawFire(i) {
    const c = i % COLS, r = (i / COLS) | 0, x = c * T, y = r * T + HUD;
    const k = clamp((R.fireUntil[i] - R.tm) / FIRE, 0, 1), s = 0.55 + 0.45 * Math.sin(k * Math.PI);
    const linkH = (dc) => R.fireUntil[idx(c + dc, r)] > R.tm, linkV = (dr) => R.fireUntil[idx(c, r + dr)] > R.tm;
    ctx.globalAlpha = 0.35 + 0.65 * k;
    ctx.fillStyle = '#ff7b2e';
    const pad = (1 - s) * 10 + 3;
    ctx.fillRect(x + (linkH(-1) ? 0 : pad), y + pad, T - (linkH(-1) ? 0 : pad) - (linkH(1) ? 0 : pad), T - 2 * pad);
    ctx.fillRect(x + pad, y + (linkV(-1) ? 0 : pad), T - 2 * pad, T - (linkV(-1) ? 0 : pad) - (linkV(1) ? 0 : pad));
    ctx.fillStyle = '#ffd166';
    const p2 = pad + 5;
    ctx.fillRect(x + (linkH(-1) ? 0 : p2), y + p2, T - (linkH(-1) ? 0 : p2) - (linkH(1) ? 0 : p2), T - 2 * p2);
    ctx.fillRect(x + p2, y + (linkV(-1) ? 0 : p2), T - 2 * p2, T - (linkV(-1) ? 0 : p2) - (linkV(1) ? 0 : p2));
    ctx.fillStyle = '#fffbe6'; ctx.beginPath(); ctx.arc(x + 16, y + 16, 4 * s, 0, 7); ctx.fill();
    ctx.globalAlpha = 1;
  }
  function drawItem(i, k) {
    const c = i % COLS, r = (i / COLS) | 0, x = (c + 0.5) * T, y = (r + 0.5) * T + HUD + Math.sin(clock * 4 + i) * 2;
    const born = R.itemBorn.get(i), s = born == null ? 1 : clamp((R.tm - born) / 0.25, 0.2, 1);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(x, y + 12, 9, 3, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill(); ctx.stroke();
    ctx.font = '16px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(ICON[k], x, y + 1);
    ctx.restore();
  }
  function drawPlayer(p) {
    let alpha = 1, rise = 0;
    if (!p.alive) { const s = R.tm - p.outAt; if (s > 1.2) return; alpha = 1 - s / 1.2; rise = s * 20; }
    const x = p.x * T, y = p.y * T + HUD;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color; ctx.globalAlpha = alpha * 0.55;
    ctx.beginPath(); ctx.ellipse(x, y + 11, 11, 4.5, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = alpha;
    const im = sheet(walkOf(p.ch));
    const col = p.moving ? [0, 1, 2, 1][Math.floor(p.anim * 8) % 4] : 1;
    if (im.complete && im.naturalWidth) ctx.drawImage(im, col * 32, p.dir * 32, 32, 32, Math.round(x - 16), Math.round(y - 22 - rise), 32, 32);
    else { ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(x, y - 6 - rise, 10, 0, 7); ctx.fill(); }
    if (p.alive && (R.players.length > 1)) {
      ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      const label = p.me ? '▼' : shortName(p.name).slice(0, 6);
      ctx.fillStyle = 'rgba(20,24,36,.65)'; const w = ctx.measureText(label).width + 6; ctx.fillRect(x - w / 2, y - 35, w, 11);
      ctx.fillStyle = p.me ? '#ffd166' : '#fff'; ctx.fillText(label, x, y - 26.5);
    }
    ctx.globalAlpha = 1;
  }
  function drawHud() {
    ctx.fillStyle = '#1d2340'; ctx.fillRect(0, 0, W, HUD);
    const n = R.players.length, cw = Math.min(124, (W - 70) / n);
    R.players.forEach((p, k) => {
      const x = 4 + k * cw;
      ctx.globalAlpha = p.alive ? 1 : 0.4;
      ctx.fillStyle = p.color; ctx.fillRect(x, 4, 4, HUD - 8);
      const im = sheet(pixelOf(p.ch));
      if (im.complete && im.naturalWidth) ctx.drawImage(im, x + 6, 4, 28, 28);
      ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = p.me ? '#ffd166' : '#fff';
      const wins = R.scores[p.name] || 0;
      ctx.fillText(shortName(p.name).slice(0, 7) + (p.alive ? '' : ' ✖'), x + 36, 15);
      ctx.font = '10px sans-serif'; ctx.fillStyle = '#ffd166';
      ctx.fillText('★'.repeat(wins) + '☆'.repeat(Math.max(0, R.winTo - wins)), x + 36, 29);
      ctx.fillStyle = '#c9d1e6'; ctx.font = '9px sans-serif';
      const st = `🌶${p.rg} 🫐${p.cap} 👟${p.shoe}`;
      if (cw > 110) ctx.fillText(st, x + 36 + 8 * Math.max(R.winTo, 1) + 4, 29);
      ctx.globalAlpha = 1;
    });
    // clock: time until the flood
    const left = Math.max(0, FLOOD_AT - R.tm);
    ctx.textAlign = 'right'; ctx.font = 'bold 14px sans-serif';
    ctx.fillStyle = left <= 10 ? '#74c0fc' : '#fff';
    ctx.fillText(left > 0 ? `💧 ${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}` : '💧 !!', W - 8, 23);
  }
  function draw() {
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    if (!R) { ctx.fillStyle = '#6fb552'; ctx.fillRect(0, 0, W, H); return; }
    if (!groundCanvas) drawGround();
    ctx.fillStyle = '#1d2340'; ctx.fillRect(0, 0, W, H);
    ctx.save(); fx.camera(ctx, W, H);
    ctx.drawImage(groundCanvas, 0, HUD, W, H - HUD);
    for (let i = 0; i < COLS * ROWS; i++) {
      const v = R.g[i]; if (v === BLOCK) drawBlock(i % COLS, (i / COLS) | 0); else if (v === WATER) drawWater(i % COLS, (i / COLS) | 0);
    }
    for (const [i, k] of R.items) drawItem(i, k);
    drawDanger();
    for (const b of R.bombs) drawBomb(b);
    for (let i = 0; i < COLS * ROWS; i++) if (R.fireUntil[i] > R.tm) drawFire(i);
    R.players.slice().sort((a, b) => a.y - b.y).forEach(drawPlayer);
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    drawHud();
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    if (R.feed && R.feed.until > R.tm && !R.banner) {
      ctx.font = 'bold 13px sans-serif'; const w = ctx.measureText(R.feed.text).width + 20;
      ctx.fillStyle = 'rgba(20,24,36,.8)'; ctx.fillRect(W / 2 - w / 2, HUD + 6, w, 22);
      ctx.fillStyle = '#fff'; ctx.fillText(R.feed.text, W / 2, HUD + 21);
    }
    const m = mine();
    if (R.started && !R.over && m && !m.alive && R.tm - m.outAt > 1.5) {
      ctx.font = 'bold 13px sans-serif'; ctx.fillStyle = 'rgba(20,24,36,.75)'; ctx.fillRect(W / 2 - 150, H - 30, 300, 22);
      ctx.fillStyle = '#ffd166'; ctx.fillText(t('bm.watch'), W / 2, H - 15);
    }
    if (R.coach && R.started && !R.over && !R.banner) drawCoach();
    if (R.banner) {
      const s = Math.min(1, (clock - R.banner.at) * 4);
      ctx.fillStyle = `rgba(20,24,36,${0.7 * s})`; ctx.fillRect(0, H / 2 - 40, W, 80);
      ctx.font = `bold ${Math.round(16 + 10 * s)}px sans-serif`; ctx.fillStyle = '#ffd166';
      ctx.fillText(R.banner.text, W / 2, H / 2 + 4);
      ctx.font = '13px sans-serif'; ctx.fillStyle = '#fff';
      ctx.fillText(R.players.map(p => `${shortName(p.name).slice(0, 6)} ${'★'.repeat(R.scores[p.name] || 0)}`).join('   '), W / 2, H / 2 + 26);
    }
    fx.drawScreen(ctx, W, H);
  }

  // ---------- loop ----------
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    clock += dt; fx.update(dt);
    if (pad.b && !padWas) tryBomb();
    padWas = !!pad.b;
    update(dt);
    draw();
    requestAnimationFrame(frame);
  }
  let padWas = false;
  requestAnimationFrame(frame);

  // ---------- phone controls ----------
  stick = VALPTouch.stick($('stick'));
  VALPTouch.bindButtons('#pad button', pad);
  function paintBombNum() {
    const m = mine(), el = $('bombNum'); if (!m || !el) return;
    const n = Math.max(0, m.cap - R.bombs.filter(b => b.by === m.name).length);
    if (el.textContent !== String(n)) el.textContent = n;
    el.classList.toggle('zero', n === 0);
  }

  // ---------- start / finish ----------
  let mode = 'menu';      // menu | solo | host | guest
  let mapSel = MAPS[lsGet('valp_bombs_map')] ? lsGet('valp_bombs_map') : 'garden';
  let cpuN = clamp(+lsGet('valp_bombs_cpus') || 3, 1, 3);
  let lvlSel = LVL[lsGet('valp_bombs_lvl')] ? lsGet('valp_bombs_lvl') : 'normal';
  let winTo = clamp(+lsGet('valp_bombs_winto') || 2, 1, 3);
  function optButtons(id, list, cur, label, set) {
    $(id).innerHTML = list.map(k => `<button class="btn ${k === cur ? 'on' : 'ghost'}" type="button" data-v="${k}">${esc(label(k))}</button>`).join('');
    $(id).querySelectorAll('button').forEach(b => { b.onclick = () => { set(b.dataset.v); paintOpts(); }; });
  }
  function paintOpts() {
    $('cpuN').textContent = cpuN;
    const setMap = v => { mapSel = v; lsSet('valp_bombs_map', v); if (mode === 'menu' || !R || !R.started) preview(); };
    optButtons('mapOpts', Object.keys(MAPS), mapSel, k => t('bm.' + k), setMap);
    optButtons('roomMap', Object.keys(MAPS), mapSel, k => t('bm.' + k), setMap);
    optButtons('lvlOpts', Object.keys(LVL), lvlSel, k => t('bm.' + k), v => { lvlSel = v; lsSet('valp_bombs_lvl', v); });
    optButtons('winOpts', ['1', '2', '3'], String(winTo), k => '★'.repeat(+k), v => { winTo = +v; lsSet('valp_bombs_winto', v); });
  }
  $('cpuDown').onclick = () => { cpuN = Math.max(1, cpuN - 1); lsSet('valp_bombs_cpus', cpuN); paintOpts(); };
  $('cpuUp').onclick = () => { cpuN = Math.min(3, cpuN + 1); lsSet('valp_bombs_cpus', cpuN); paintOpts(); };

  async function go() {
    for (const k in keys) keys[k] = false;
    for (const k in pad) pad[k] = 0;
    show(null);
    $('pad').hidden = !isTouch;
    audio();
    const lines = R.round === 1 ? [t('bm.round', { n: 1 }), t('bm.ready'), t('bm.ready2')] : [t('bm.round', { n: R.round })];
    const r = R;
    await VALPTouch.countdown(lines, R.round === 1 ? 3 : 2);
    if (R !== r || R.started) return;
    last = performance.now(); R.acc = 0; R.started = true;
    SND.start();
    for (const p of R.players) fx.ring(p.x * T, p.y * T + HUD, { color: p.color, r: 24, life: 0.5, width: 3 });
    paintBombNum();
  }
  let soloCs = 1;
  function startSolo() {
    mode = 'solo';
    soloCs = ((Math.random() * 2 ** 32) >>> 0) || 1;
    newRound({ seed: ((Math.random() * 2 ** 32) >>> 0) || 1, cs: soloCs, map: mapSel, players: [{ name: me.game_name, ch: MY_CHAR }], cpus: cpuN, lvl: lvlSel, scores: {}, round: 1, winTo }, false);
    go();
  }
  function nextSoloRound() {
    const scores = R.scores, round = R.round + 1;
    newRound({ seed: ((Math.random() * 2 ** 32) >>> 0) || 1, cs: soloCs, map: mapSel, players: [{ name: me.game_name, ch: MY_CHAR }], cpus: cpuN, lvl: lvlSel, scores, round, winTo }, false);
    go();
  }
  $('soloBtn').onclick = startSolo;

  function endMatch(champ) {
    const m = mine();
    let rec = '';
    if (m && champ === m.name && R.players.length > 1) {
      const n = (+lsGet('valp_bombs_wins') || 0) + 1;
      lsSet('valp_bombs_wins', String(n)); lsSet('valp_best_bombs', '🏆 ' + n);
      rec = t('bm.newRec');
    }
    $('resultTitle').textContent = m && champ === m.name ? t('bm.youWin') : t('bm.matchWin', { name: shortName(champ) });
    $('resultRec').textContent = rec;
    const rows = R.players.slice().sort((a, b) => (R.scores[b.name] || 0) - (R.scores[a.name] || 0));
    $('resultTable').innerHTML = rows.map((p, i) => {
      const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1;
      const res = p.gone ? t('bm.left') : `${R.scores[p.name] || 0} ${t('bm.wins')}`;
      return `<tr class="${p.me ? 'me' : ''}"><td>${medal}</td><td><img src="${esc(pixelOf(p.ch))}" alt="">${esc(p.cpu ? t('bm.cpu') + ' ' + shortName(p.name) : p.name)}${p.me ? esc(t('bm.you')) : ''}</td><td class="r">${esc(res)}</td></tr>`;
    }).join('');
    $('againBtn').textContent = mode === 'solo' ? t('bm.again') : t('bm.backRoom');
    $('againBtn').hidden = mode === 'guest' && !room;
    R.banner = null;
    if (m && champ === m.name) fx.sparks(W / 2, H / 2, { n: 50, colors: ['#ffd166', '#9bd77a', '#ff7aa2', '#fff'], speed: 240 });
    show('result');
    trackLobby();
  }
  $('againBtn').onclick = () => {
    if (mode === 'solo') startSolo();
    else if (room) { preview(); show('wait'); paintWait(); trackLobby(); }
    else toMenu();
  };
  $('menuBtn').onclick = () => { leaveRoom(true); toMenu(); };
  function show(id) { ['menu', 'wait', 'result'].forEach(k => { $(k).hidden = k !== id; }); if (id) $('pad').hidden = true; }
  function toMenu() { mode = 'menu'; preview(); show('menu'); paintRecords(); paintOpts(); trackLobby(); renderLobby(); }
  function preview() {
    newRound({ seed: 4242, map: mapSel, players: [{ name: me.game_name, ch: MY_CHAR }], cpus: 3, scores: {}, round: 1, winTo }, false);
    R.started = false;
  }
  function paintRecords() {
    $('recLine').textContent = t('bm.rec', { m: +lsGet('valp_bombs_wins') || 0, r: +lsGet('valp_bombs_rounds') || 0 });
  }

  // ---------- online: lobby ----------
  let lobby = null, lobbyReady = false, myRoomId = null;
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const openRoom = mode === 'host' && room && (!R || !R.started || !$('wait').hidden);
    lobby.track({ name: me.game_name, ch: MY_CHAR, room: openRoom ? myRoomId : null, count: openRoom ? Math.max(1, roomPeople().length) : 0, busy: mode !== 'menu' }).catch(() => {});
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
      const note = x.room ? t('bm.roomNote', { n: x.count || 1 }) : t(x.busy ? 'bm.playing' : 'bm.looking');
      li.innerHTML = `<img src="${esc(pixelOf(x.ch || 'guest_boy'))}" alt=""><span>${esc(x.room ? t('bm.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(note)}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = t('bm.join');
        if ((x.count || 1) >= MAXP) { b.disabled = true; b.textContent = t('bm.full'); }
        b.onclick = () => joinRoom('guest', x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = t(rooms ? 'bm.openRooms' : (seen.size ? 'bm.noRooms' : 'bm.nobody'));
  }
  function setupLobby() {
    $('lobbyHint').textContent = t('bm.connecting');
    if (!sb || !sb.channel) { $('lobbyHint').textContent = t('bm.offline'); $('makeRoom').disabled = true; return; }
    try {
      lobby = sb.channel('bombs-lobby', { config: { presence: { key: me.game_name } } });
      lobby.on('presence', { event: 'sync' }, renderLobby)
        .subscribe(st => {
          if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
          else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { $('lobbyHint').textContent = t('bm.offline'); }
        });
    } catch (e) { $('lobbyHint').textContent = t('bm.offline'); $('makeRoom').disabled = true; }
  }
  $('makeRoom').onclick = () => { if (mode === 'menu' && sb) joinRoom('host', Math.random().toString(36).slice(2, 10), me.game_name); };
  $('waitCancel').onclick = () => { leaveRoom(true); toMenu(); };

  // ---------- online: a room ----------
  let room = null, net = null, hostName = null, joinedAt = 0, sawHost = false, connectTimer = null, startTimer = null, lastSeed = 0;
  function roomPeople() {
    if (!room) return [];
    const seen = new Set();
    return Object.values(room.presenceState()).map(a => a[a.length - 1])
      .filter(x => x && x.name && !seen.has(x.name) && seen.add(x.name))
      .sort((a, b) => (a.name === hostName ? -1 : b.name === hostName ? 1 : (a.t || 0) - (b.t || 0)));
  }
  const others = () => roomPeople().map(p => p.name).filter(n => n !== me.game_name);
  function paintWait() {
    const people = roomPeople();
    $('waitTitle').textContent = t('bm.roomOf', { name: hostName });
    $('waitList').innerHTML = people.map((x, i) =>
      `<li><img src="${esc(pixelOf(x.ch || 'guest_boy'))}" alt=""><span>${esc(x.name)}${x.name === me.game_name ? esc(t('bm.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(t('bm.host')) : i >= MAXP ? esc(t('bm.full')) : ''}</i></span></li>`).join('');
    $('waitStart').hidden = mode !== 'host'; $('hostOpts').hidden = mode !== 'host';
    if (mode === 'host') $('waitText').textContent = t('bm.open');
    else if (sawHost) $('waitText').textContent = t('bm.inRoom', { name: hostName });
  }
  function onRoomPresence() {
    const people = roomPeople();
    if (people.some(x => x.name === hostName)) sawHost = true;
    if (mode === 'guest' && sawHost && !people.some(x => x.name === hostName)) { hostGone(); return; }
    if (R && R.online && R.started && !R.over && mode === 'host') R.players.forEach(p => {
      if (p.remote && !p.gone && !people.some(q => q.name === p.name)) { p.gone = true; if (p.alive) { knockOut(p, ''); tellAll({ t: 'dead', name: p.name, by: '' }); } }
    });
    if (!R || !R.started || R.over) { if (!$('wait').hidden) paintWait(); trackLobby(); }
  }
  function hostGone() {
    const playing = R && R.online && R.started;
    leaveRoom(false);
    if (playing) { if (R) R.banner = null; toMenu(); $('lobbyHint').textContent = t('bm.hostLeft'); }
    else if ($('result').hidden) { toMenu(); $('lobbyHint').textContent = t('bm.hostLeft'); }
    else $('againBtn').hidden = true;
  }
  function joinRoom(role, roomId, host) {
    mode = role; sawHost = false; lastSeed = 0;
    hostName = host; myRoomId = role === 'host' ? roomId : null; joinedAt = Date.now();
    $('waitList').innerHTML = '';
    $('waitText').textContent = role === 'host' ? t('bm.open') : t('bm.joining', { name: host });
    show('wait'); paintOpts(); paintWait();
    room = sb.channel('bombs-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    net = VALPNet.attach(r, { me: me.game_name, host });
    net.on('me', (d, from) => { if (r === room && mode === 'host') gotState(from, d); });
    net.on('snap', d => { if (r === room && mode === 'guest') gotSnap(d); });
    net.on('bomb', (d, from) => { if (r === room && mode === 'host' && R && R.online && R.started && !R.over && d) { const p = byName(from); if (p && p.remote) placeBomb(p, d.c | 0, d.r | 0); } });
    net.on('got', (d, from) => {
      if (r !== room || mode !== 'host' || !R || !R.online || R.over || !d) return;
      const p = byName(from), i = d.i | 0, k = R.items.get(i);
      if (p && p.remote && p.alive && k) { giveItem(p, i, k); tellAll({ t: 'item', i, to: p.name, k }); }
    });
    net.on('dead', (d, from) => {
      if (r !== room || mode !== 'host' || !R || !R.online || R.over) return;
      const p = byName(from); if (!p || !p.remote || !p.alive) return;
      const by = d && typeof d.by === 'string' ? d.by : '';
      knockOut(p, by); tellAll({ t: 'dead', name: p.name, by });
    });
    net.on('ev', d => { if (r === room && mode === 'guest') gotEvent(d); });
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('broadcast', { event: 'start' }, ({ payload: m }) => {
        if (r !== room || mode !== 'guest' || !m || !m.seed || m.seed === lastSeed || !Array.isArray(m.players) || !MAPS[m.map]) return;
        if (!m.players.some(p => p.name === me.game_name)) return;
        begin(m);
      })
      .on('broadcast', { event: 'bye' }, ({ payload: m }) => {
        if (r !== room || !m) return;
        if (m.name === hostName && mode === 'guest') { hostGone(); return; }
        if (R && R.online && mode === 'host') { const p = R.players.find(q => q.name === m.name && q.remote); if (p) { p.gone = true; if (p.alive && R.started && !R.over) { knockOut(p, ''); tellAll({ t: 'dead', name: p.name, by: '' }); } } }
      })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: me.game_name, ch: MY_CHAR, t: joinedAt }).catch(() => {}); net.ready(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { leaveRoom(false); toMenu(); $('lobbyHint').textContent = t('bm.cantJoin'); }
      });
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (mode === 'guest' && !sawHost) { leaveRoom(false); toMenu(); $('lobbyHint').textContent = t('bm.cantJoin'); } }, 12000);
  }
  let matchPlayers = null, matchCpus = 0, matchCs = 1;
  function hostStart(nextRound) {
    if (mode !== 'host' || !room) return;
    let m;
    if (nextRound && R && matchPlayers) {
      const still = new Set(roomPeople().map(p => p.name));
      const players = matchPlayers.filter(p => p.name === me.game_name || still.has(p.name));
      m = { seed: ((Math.random() * 2 ** 32) >>> 0) || 1, cs: matchCs, map: mapSel, cpus: matchCpus, lvl: R.lvl, players, scores: R.scores, round: R.round + 1, winTo: R.winTo };
    } else {
      const people = roomPeople().slice(0, MAXP);
      matchCpus = $('fillCpu').checked ? Math.max(0, MAXP - people.length) : (people.length < 2 ? 1 : 0);
      matchCs = ((Math.random() * 2 ** 32) >>> 0) || 1;
      matchPlayers = people.map(p => ({ name: p.name, ch: p.ch || 'guest_boy' }));
      m = { seed: ((Math.random() * 2 ** 32) >>> 0) || 1, cs: matchCs, map: mapSel, cpus: matchCpus, lvl: lvlSel, players: matchPlayers, scores: {}, round: 1, winTo };
    }
    begin(m);
    let n = 0;
    const tell = () => { if (room && mode === 'host') room.send({ type: 'broadcast', event: 'start', payload: m }).catch(() => {}); };
    tell(); clearInterval(startTimer);
    startTimer = setInterval(() => { if (++n > 3 || !room) clearInterval(startTimer); else tell(); }, 700);   // again, for slow phones
  }
  $('waitStart').onclick = () => hostStart(false);
  function begin(m) {
    lastSeed = m.seed; clearTimeout(connectTimer);
    newRound(m, true);
    go(); trackLobby();
  }

  // ---------- online: messages ----------
  const packP = p => [Math.round(p.x * 100), Math.round(p.y * 100), p.dir, p.moving ? 1 : 0, p.alive ? 1 : 0, p.rg, p.cap, p.shoe];
  function gotState(from, d) {
    if (!R || !R.online || R.over || !Array.isArray(d) || d.length < 4) return;
    const p = R.players.find(q => q.name === from && q.remote); if (!p || !p.alive) return;
    const x = +d[0] / 100, y = +d[1] / 100;
    if (!isFinite(x) || !isFinite(y)) return;
    p.rx = clamp(x, 1, COLS - 1); p.ry = clamp(y, 1, ROWS - 1); p.dir = clamp(d[2] | 0, 0, 3); p.moving = !!d[3];
  }
  function gotSnap(d) {
    if (!R || !R.online || !d || d.s !== R.seed || !Array.isArray(d.p)) return;
    d.p.forEach((row, i) => {
      const p = R.players[i]; if (!p || !Array.isArray(row)) return;
      p.rg = row[5] | 0 || p.rg; p.cap = row[6] | 0 || p.cap; p.shoe = row[7] | 0;
      if (p.me) return;
      p.rx = +row[0] / 100; p.ry = +row[1] / 100; p.dir = clamp(row[2] | 0, 0, 3); p.moving = !!row[3];
      if (!row[4] && p.alive) knockOut(p, '');
    });
  }
  function tellAll(ev) {
    if (!R || !R.online || mode !== 'host' || !net) return;
    const to = others(); if (to.length) net.send('ev', ev, to);
  }
  function gotEvent(d) {
    if (!R || !d) return;
    if (d.t === 'bomb') {
      if (R.bombs.some(b => b.id === d.id) || bombAt(d.c, d.r)) return;
      const b = { id: d.id, c: d.c | 0, r: d.r | 0, rg: d.rg | 0, by: String(d.by), t: FUSE, born: R.tm, pass: new Set() };
      const m = mine(); if (m && overlaps(m, b.c, b.r)) b.pass.add(m.name);
      R.bombs.push(b);
    } else if (d.t === 'boom') applyBoom(d);
    else if (d.t === 'item') { const p = byName(d.to); if (p && ITEMS.includes(d.k)) giveItem(p, d.i | 0, d.k); }
    else if (d.t === 'dead') { const p = byName(d.name); if (p && !p.me) knockOut(p, typeof d.by === 'string' ? d.by : ''); }
    else if (d.t === 'round') {
      if (R.over) return;
      if (d.scores && typeof d.scores === 'object') { for (const n in R.scores) R.scores[n] = +d.scores[n] || 0; }
      const win = d.win || null;
      if (win && R.scores[win] != null) R.scores[win]--;          // finishRound adds it back
      finishRound(win);
    }
  }
  // how often: 10 a second on a direct line, 3 a second through Supabase
  let lastSendFast = 0, lastSendSlow = 0;
  function netTick() {
    if (!R.online || !net || !room) return;
    const now = performance.now(), fastDue = now - lastSendFast >= 100, slowDue = now - lastSendSlow >= 330;
    if (!fastDue && !slowDue) return;
    if (mode === 'guest') {
      const m = mine(); if (!m || !m.alive) return;
      const direct = net.isDirect(hostName);
      if ((direct && fastDue) || slowDue) { net.send('me', [Math.round(m.x * 100), Math.round(m.y * 100), m.dir, m.moving ? 1 : 0], [hostName], { fast: true }); lastSendFast = now; if (slowDue) lastSendSlow = now; }
    } else if (mode === 'host') {
      const to = others(); if (!to.length) return;
      const snap = { s: R.seed, p: R.players.map(packP) };
      const fast = to.filter(n => net.isDirect(n)), slow = to.filter(n => !net.isDirect(n));
      if (fastDue && fast.length) { net.send('snap', snap, fast, { fast: true }); lastSendFast = now; }
      if (slowDue) { if (slow.length) net.send('snap', snap, slow, { fast: true }); lastSendSlow = now; if (!fast.length) lastSendFast = now; }
    }
  }
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer);
    if (!room) return;
    const r = room, n = net; room = null; net = null; myRoomId = null;
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { name: me.game_name } }).catch(() => {});
    setTimeout(() => { try { if (n) n.close(); sb.removeChannel(r); } catch (e) { /* ignore */ } }, 300);
  }
  addEventListener('pagehide', () => leaveRoom(true));

  L.onChange(() => { renderLobby(); if (!$('wait').hidden) paintWait(); paintRecords(); paintOpts(); });
  if (params.get('offline') !== '1') setupLobby(); else { $('lobbyHint').textContent = t('bm.offline'); $('makeRoom').disabled = true; }
  toMenu();
  window.__bombs = {
    get R() { return R; }, get mode() { return mode; }, set auto(v) { autoMe = v; }, keys, pad, startSolo, hostStart, tryBomb, buildMap,
    sim(sec) { const n = Math.round(sec / STEP); for (let i = 0; i < n && R && !R.over; i++) simStep(); }
  };
})();
