// VALP Town - Omok (⚫ five in a row). vs the computer (easy / normal), or online with another member.
// Rules + computer: js/omok_ai.js. This file draws the board, reads taps/clicks, and runs online rooms.
//
// Online (like poker): lobby presence channel 'omok-lobby' lists open rooms; a room is the channel 'omok-room-<id>'.
// The person who made the room is the host: it picks who plays black and starts each game. During a game each
// player sends the whole move list after their own move ('moves'), so a lost message is fixed by the next one.
// One message per move, nothing on a timer. Direct line when possible (js/net.js), else through Supabase.
VALPLang.add({
  en: {
    'om.title': '⚫ Omok', 'om.intro': 'Make <b>5 in a row</b> (across, down or diagonal) before the other player! Black goes first. 6 or more in a row also wins.',
    'om.vsCpu': 'vs Computer', 'om.easy': '🐣 Easy', 'om.normal': '🦊 Normal', 'om.iBlack': '⚫ I go first', 'om.iWhite': '⚪ CPU goes first',
    'om.playCpu': '▶ Play', 'om.online': 'Online with a member', 'om.createRoom': '➕ Make a room', 'om.connecting': 'Connecting...',
    'om.offline': 'Online rooms are not available right now.', 'om.back': 'Back to town', 'om.feedback': '💬 Feedback',
    'om.cancel': 'Cancel', 'om.again': 'Play again', 'om.look': 'See the board', 'om.menu': 'Menu', 'om.undo': '↩ Undo', 'om.resign': '🏳 Give up',
    'om.resignAsk': 'Give up this game?', 'om.leaveAsk': 'Leave this game? It counts as a loss.',
    'om.record': 'My record: 🐣 Easy <b>{ew}</b> wins {el} losses · 🦊 Normal <b>{nw}</b> wins {nl} losses · 🌐 Online <b>{ow}</b> wins {ol} losses',
    'om.loginOnline': 'Log in (or enter as a guest) to play online.',
    'om.openRooms': 'Open rooms:', 'om.noRooms': 'No open rooms yet. Make one!', 'om.nobody': 'Nobody else is here right now. Make a room and wait, or play the computer.',
    'om.roomOf': "{name}'s room", 'om.playing': 'playing', 'om.looking': 'looking around', 'om.waitingFor': 'waiting for a player', 'om.join': 'Join',
    'om.open': 'Your room is open! The game starts when a member joins.', 'om.joining': "Joining {name}'s room...",
    'om.closed': 'That room closed.', 'om.cantJoin': "Couldn't join that room. It may have closed - try again.", 'om.full': 'That room is already playing.',
    'om.cantConnect': 'Could not connect. Try again.', 'om.you': ' (you)', 'om.host': '👑 host',
    'om.black': 'Black', 'om.white': 'White', 'om.yourTurn': 'Your turn!', 'om.tapAgain': 'Tap the same spot again to place it',
    'om.cpuThinks': 'The computer is thinking...', 'om.theirTurn': "{name}'s turn", 'om.moveN': 'Move {n}',
    'om.win': '🏆 You win!', 'om.lose': 'You lost...', 'om.draw': 'Draw - the board is full!', 'om.winBy': '{name} made 5 in a row!',
    'om.gaveUp': '{name} gave up.', 'om.left': '{name} left the game.', 'om.waitAgain': 'Waiting for {name}...', 'om.wantsAgain': '{name} wants to play again!',
    'om.ready1': 'Black goes first', 'om.ready2': 'Make 5 in a row!', 'om.direct': '⚡ Direct', 'om.server': '🌐 Server', 'om.cpuName': 'CPU {lv}',
    'om.hard': '🐉 Hard', 'om.hint': '💡 Hint {n}', 'om.helpOn': '🛡 Warnings: on', 'om.helpOff': '🛡 Warnings: off', 'om.hintHere': '💡 Try the green spot!',
    'om.danger': '⚠️ Watch out! Block the red spot or you lose!', 'om.danger4': '⚠️ The other player has 3 in a row with open ends - block the orange spot!',
    'om.howBtn': '📖 How to play', 'om.howTitle': '📖 How to play Omok', 'om.gotIt': 'Got it!', 'om.five': '5 in a row!',
    'om.how1': 'Take turns placing stones on the <b>crossing lines</b>. Black goes first.',
    'om.how2': 'Make <b>5 stones in a row</b> - across, down or diagonal - to win.',
    'om.how3': 'Watch the other player too! When they have <b>3 or 4 in a row</b>, put your stone at the end to block them. 🛡 shows the dangerous spots in red/orange.',
    'om.how4': 'On a phone: <b>tap once</b> to aim, <b>tap the same spot again</b> to place. Stuck? Press 💡 for a hint (3 per game vs the computer).',
    'om.record2': 'My record: 🐣 <b>{ew}</b>W {el}L · 🦊 <b>{nw}</b>W {nl}L · 🐉 <b>{hw}</b>W {hl}L · 🌐 <b>{ow}</b>W {ol}L'
  },
  ko: {
    'om.title': '⚫ 오목', 'om.intro': '가로, 세로, 대각선으로 <b>돌 5개를 한 줄</b>로 먼저 놓으면 이겨요! 흑이 먼저 둬요. 6개 이상 이어져도 이겨요.',
    'om.vsCpu': '컴퓨터와 하기', 'om.easy': '🐣 쉬움', 'om.normal': '🦊 보통', 'om.iBlack': '⚫ 내가 먼저', 'om.iWhite': '⚪ 컴퓨터가 먼저',
    'om.playCpu': '▶ 시작', 'om.online': '멤버와 온라인', 'om.createRoom': '➕ 방 만들기', 'om.connecting': '연결 중...',
    'om.offline': '지금은 온라인 방을 쓸 수 없어요.', 'om.back': '마을로 돌아가기', 'om.feedback': '💬 의견',
    'om.cancel': '취소', 'om.again': '다시 하기', 'om.look': '판 보기', 'om.menu': '메뉴', 'om.undo': '↩ 무르기', 'om.resign': '🏳 기권',
    'om.resignAsk': '이 판을 기권할까요?', 'om.leaveAsk': '게임을 나갈까요? 진 걸로 쳐요.',
    'om.record': '내 기록: 🐣 쉬움 <b>{ew}</b>승 {el}패 · 🦊 보통 <b>{nw}</b>승 {nl}패 · 🌐 온라인 <b>{ow}</b>승 {ol}패',
    'om.loginOnline': '온라인은 로그인(또는 게스트 입장) 후에 할 수 있어요.',
    'om.openRooms': '열린 방:', 'om.noRooms': '아직 열린 방이 없어요. 하나 만들어 보세요!', 'om.nobody': '지금 다른 사람이 없어요. 방을 만들고 기다리거나 컴퓨터와 해 보세요.',
    'om.roomOf': '{name}의 방', 'om.playing': '게임 중', 'om.looking': '둘러보는 중', 'om.waitingFor': '상대를 기다려요', 'om.join': '참가',
    'om.open': '방을 열었어요! 멤버가 들어오면 바로 시작해요.', 'om.joining': '{name}의 방에 들어가는 중...',
    'om.closed': '그 방이 닫혔어요.', 'om.cantJoin': '그 방에 들어가지 못했어요. 닫혔을 수도 있어요 - 다시 해 보세요.', 'om.full': '그 방은 이미 게임 중이에요.',
    'om.cantConnect': '연결하지 못했어요. 다시 해 보세요.', 'om.you': ' (나)', 'om.host': '👑 방장',
    'om.black': '흑', 'om.white': '백', 'om.yourTurn': '내 차례!', 'om.tapAgain': '같은 자리를 한 번 더 누르면 놓아요',
    'om.cpuThinks': '컴퓨터가 생각 중...', 'om.theirTurn': '{name}의 차례', 'om.moveN': '{n}수',
    'om.win': '🏆 이겼어요!', 'om.lose': '졌어요...', 'om.draw': '무승부 - 판이 꽉 찼어요!', 'om.winBy': '{name}이(가) 5목을 만들었어요!',
    'om.gaveUp': '{name}이(가) 기권했어요.', 'om.left': '{name}이(가) 나갔어요.', 'om.waitAgain': '{name}을(를) 기다리는 중...', 'om.wantsAgain': '{name}이(가) 한 판 더 하고 싶어해요!',
    'om.ready1': '흑이 먼저 둬요', 'om.ready2': '5개를 한 줄로!', 'om.direct': '⚡ 직접 연결', 'om.server': '🌐 서버 경유', 'om.cpuName': 'CPU {lv}',
    'om.hard': '🐉 어려움', 'om.hint': '💡 힌트 {n}', 'om.helpOn': '🛡 위험 표시: 켜짐', 'om.helpOff': '🛡 위험 표시: 꺼짐', 'om.hintHere': '💡 초록색 자리에 둬 보세요!',
    'om.danger': '⚠️ 조심! 빨간 자리를 막지 않으면 져요!', 'om.danger4': '⚠️ 상대가 양쪽이 열린 3목이에요 - 주황색 자리를 막아요!',
    'om.howBtn': '📖 하는 방법', 'om.howTitle': '📖 오목 하는 방법', 'om.gotIt': '알겠어요!', 'om.five': '5목!',
    'om.how1': '번갈아 가며 <b>선이 만나는 곳</b>에 돌을 놓아요. 흑이 먼저 둬요.',
    'om.how2': '가로, 세로, 대각선 중 하나로 <b>돌 5개를 한 줄</b>로 만들면 이겨요.',
    'om.how3': '상대 돌도 잘 봐요! 상대가 <b>3개나 4개</b>를 이으면 그 끝에 돌을 놓아 막아요. 🛡 위험 표시가 위험한 자리를 빨강/주황으로 알려 줘요.',
    'om.how4': '휴대폰: <b>한 번 누르면</b> 자리가 표시되고, <b>같은 자리를 한 번 더</b> 누르면 놓여요. 막히면 💡 힌트 (컴퓨터와 할 때 한 판에 3번).',
    'om.record2': '내 기록: 🐣 <b>{ew}</b>승 {el}패 · 🦊 <b>{nw}</b>승 {nl}패 · 🐉 <b>{hw}</b>승 {hl}패 · 🌐 <b>{ow}</b>승 {ol}패'
  },
  // Tiếng Việt (no vi text = English)
  vi: {
    'om.title': '⚫ Cờ caro (Omok)', 'om.intro': 'Xếp <b>5 quân liên tiếp</b> (ngang, dọc hoặc chéo) trước đối thủ! Quân Đen đi trước. 6 quân liên tiếp trở lên cũng thắng.',
    'om.vsCpu': 'Đấu với máy', 'om.easy': '🐣 Dễ', 'om.normal': '🦊 Thường', 'om.iBlack': '⚫ Tôi đi trước', 'om.iWhite': '⚪ Máy đi trước',
    'om.playCpu': '▶ Chơi', 'om.online': 'Chơi online với thành viên', 'om.createRoom': '➕ Tạo phòng', 'om.connecting': 'Đang kết nối...',
    'om.offline': 'Hiện chưa thể chơi phòng online.', 'om.back': 'Về thị trấn', 'om.feedback': '💬 Góp ý', 'om.cancel': 'Hủy',
    'om.again': 'Chơi lại', 'om.look': 'Xem bàn cờ', 'om.menu': 'Menu', 'om.undo': '↩ Đi lại', 'om.resign': '🏳 Đầu hàng',
    'om.resignAsk': 'Đầu hàng ván này?', 'om.leaveAsk': 'Rời ván này? Sẽ tính là thua.', 'om.record': 'Thành tích: 🐣 Dễ thắng <b>{ew}</b> thua {el} · 🦊 Thường thắng <b>{nw}</b> thua {nl} · 🌐 Online thắng <b>{ow}</b> thua {ol}',
    'om.loginOnline': 'Đăng nhập (hoặc vào với tư cách khách) để chơi online.', 'om.openRooms': 'Phòng đang mở:', 'om.noRooms': 'Chưa có phòng nào. Hãy tạo một phòng!',
    'om.nobody': 'Hiện không có ai khác ở đây. Tạo phòng rồi chờ, hoặc chơi với máy.', 'om.roomOf': 'Phòng của {name}',
    'om.playing': 'đang chơi', 'om.looking': 'đang dạo quanh', 'om.waitingFor': 'đang chờ người chơi', 'om.join': 'Vào',
    'om.open': 'Phòng của bạn đã mở! Ván cờ bắt đầu khi có thành viên vào.', 'om.joining': 'Đang vào phòng của {name}...',
    'om.closed': 'Phòng đó đã đóng.', 'om.cantJoin': 'Không vào được phòng đó. Có thể phòng đã đóng - thử lại nhé.',
    'om.full': 'Phòng đó đang chơi rồi.', 'om.cantConnect': 'Không kết nối được. Thử lại nhé.', 'om.you': ' (bạn)', 'om.host': '👑 chủ phòng',
    'om.black': 'Đen', 'om.white': 'Trắng', 'om.yourTurn': 'Đến lượt bạn!', 'om.tapAgain': 'Chạm lại cùng chỗ đó để đặt quân',
    'om.cpuThinks': 'Máy đang suy nghĩ...', 'om.theirTurn': 'Lượt của {name}', 'om.moveN': 'Nước {n}', 'om.win': '🏆 Bạn thắng!',
    'om.lose': 'Bạn thua rồi...', 'om.draw': 'Hòa - bàn cờ đã kín!', 'om.winBy': '{name} đã xếp được 5 quân liên tiếp!',
    'om.gaveUp': '{name} đã đầu hàng.', 'om.left': '{name} đã rời ván.', 'om.waitAgain': 'Đang chờ {name}...', 'om.wantsAgain': '{name} muốn chơi lại!',
    'om.ready1': 'Quân Đen đi trước', 'om.ready2': 'Xếp 5 quân liên tiếp!', 'om.direct': '⚡ Trực tiếp', 'om.server': '🌐 Máy chủ',
    'om.cpuName': 'Máy {lv}', 'om.hard': '🐉 Khó', 'om.hint': '💡 Gợi ý {n}', 'om.helpOn': '🛡 Cảnh báo: bật', 'om.helpOff': '🛡 Cảnh báo: tắt',
    'om.hintHere': '💡 Thử ô màu xanh lá!', 'om.danger': '⚠️ Cẩn thận! Chặn ô màu đỏ nếu không sẽ thua!', 'om.danger4': '⚠️ Đối thủ có 3 quân liên tiếp hai đầu trống - chặn ô màu cam!',
    'om.howBtn': '📖 Cách chơi', 'om.howTitle': '📖 Cách chơi cờ caro', 'om.gotIt': 'Hiểu rồi!', 'om.five': '5 quân liên tiếp!',
    'om.how1': 'Lần lượt đặt quân lên <b>giao điểm</b> của các đường kẻ. Quân Đen đi trước.', 'om.how2': 'Xếp <b>5 quân liên tiếp</b> - ngang, dọc hoặc chéo - để thắng.',
    'om.how3': 'Hãy để ý cả đối thủ! Khi họ có <b>3 hoặc 4 quân liên tiếp</b>, đặt quân vào đầu hàng để chặn. 🛡 tô ô nguy hiểm bằng màu đỏ/cam.',
    'om.how4': 'Trên điện thoại: <b>chạm một lần</b> để nhắm, <b>chạm lại cùng chỗ</b> để đặt. Bí rồi? Bấm 💡 để xem gợi ý (3 lần mỗi ván khi đấu với máy).',
    'om.record2': 'Thành tích: 🐣 <b>{ew}</b>T {el}B · 🦊 <b>{nw}</b>T {nl}B · 🐉 <b>{hw}</b>T {hl}B · 🌐 <b>{ow}</b>T {ol}B'
  }
});

(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const $ = id => document.getElementById(id);
  const { sb, esc } = VALP;
  const O = VALPOmok, N = O.N;
  const params = new URLSearchParams(location.search);
  const TEST = params.get('test') && !/github\.io$/i.test(location.hostname);   // ?test=1: local test page only

  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (!me && TEST && params.get('name')) me = { game_name: params.get('name'), character_id: 'guest_boy', sprite_url: null, is_guest: true };
  const canOnline = !!me && !!sb;
  if (!me) me = { game_name: VALPLang.pick({ en: 'Me', ko: '나', vi: 'Tôi' }), character_id: 'guest_boy', sprite_url: null, is_guest: true, local: true };
  const spriteOf = (url, charId) => url || (charId ? `images/character/${charId}_pixel.png` : 'images/character/guest_boy_pixel.png');
  const MY_SPRITE = spriteOf(me.sprite_url, me.character_id);
  const CPU_SPRITE = { easy: 'images/character/guest_girl_pixel.png', normal: 'images/character/guest_boy_pixel.png', hard: 'images/character/guest_boy_pixel.png' };

  // ---------- record (this device) ----------
  const REC_KEY = 'valp_best_omok';
  const loadRec = () => { try { return Object.assign({ easy: [0, 0], normal: [0, 0], hard: [0, 0], online: [0, 0] }, JSON.parse(localStorage.getItem(REC_KEY) || '{}')); } catch { return { easy: [0, 0], normal: [0, 0], hard: [0, 0], online: [0, 0] }; } };
  function addRec(kind, won) {
    const r = loadRec(); r[kind] = r[kind] || [0, 0]; r[kind][won ? 0 : 1]++;
    try { localStorage.setItem(REC_KEY, JSON.stringify(r)); } catch (e) { /* ignore */ }
  }
  function showRec() {
    const r = loadRec();
    $('record').innerHTML = tr('om.record2', { ew: r.easy[0], el: r.easy[1], nw: r.normal[0], nl: r.normal[1], hw: r.hard[0], hl: r.hard[1], ow: r.online[0], ol: r.online[1] });
  }

  // ---------- menu choices ----------
  let level = ['easy', 'hard'].includes(localStorage.getItem('valp_omok_level')) ? localStorage.getItem('valp_omok_level') : 'normal', myCpuColor = 1;
  function paintPicks() {
    document.querySelectorAll('#lvPick .btn').forEach(b => b.classList.toggle('on', b.dataset.lv === level));
    document.querySelectorAll('#colPick .btn').forEach(b => b.classList.toggle('on', +b.dataset.col === myCpuColor));
  }
  document.querySelectorAll('#lvPick .btn').forEach(b => { b.onclick = () => { level = b.dataset.lv; try { localStorage.setItem('valp_omok_level', level); } catch (e) { /* ignore */ } paintPicks(); }; });
  document.querySelectorAll('#colPick .btn').forEach(b => { b.onclick = () => { myCpuColor = +b.dataset.col; paintPicks(); }; });
  paintPicks(); showRec();

  // ---------- state ----------
  const show = id => ['menu', 'wait', 'result'].forEach(x => { $(x).hidden = x !== id; });
  let mode = 'menu';          // menu | cpu | host | guest
  let g = O.newGame();
  let myColor = 1;            // 1 black, 2 white
  let names = { 1: '', 2: '' }, sprites = { 1: '', 2: '' };
  let gameNo = 0, ended = false, endText = '', endNote = '';
  let aim = null;             // touch: the spot tapped once (tap it again to place)
  let hover = null;           // mouse: the spot under the pointer
  let cpuTimer = null;
  let placedAt = 0;           // when the newest stone was put down (for its little drop)
  let hintSpot = null, hintUntil = 0, hintsLeft = 3;
  let helpOn = localStorage.getItem('valp_omok_help') !== '0';   // 🛡 show dangerous spots (on unless turned off)
  let danger = [];            // spots where the other player is about to win (worked out once per move)
  const fx = VALPFx.create();

  // ---------- sound: a little wooden "tok" (Web Audio, no files) ----------
  let ac = null;
  const audio = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  function tok(hi) {           // a stone hitting a wooden board: a short click of noise + a hollow knock
    try {
      const a = audio(), t = a.currentTime;
      const buf = a.createBuffer(1, Math.floor(a.sampleRate * 0.03), a.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      const n = a.createBufferSource(), f = a.createBiquadFilter(), ng = a.createGain();
      n.buffer = buf; f.type = 'bandpass'; f.frequency.value = hi ? 3200 : 2400; ng.gain.value = 0.5;
      n.connect(f).connect(ng).connect(a.destination); n.start(t);
      const o = a.createOscillator(), gn = a.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(hi ? 520 : 400, t); o.frequency.exponentialRampToValueAtTime(hi ? 260 : 190, t + 0.09);
      gn.gain.setValueAtTime(0.32, t); gn.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      o.connect(gn).connect(a.destination); o.start(t); o.stop(t + 0.15);
    } catch (e) { /* no sound */ }
  }
  function tune(notes, step = 0.11, type = 'square', vol = 0.08) {   // little chiptune jingles
    try {
      const a = audio(), t0 = a.currentTime;
      notes.forEach((hz, i) => {
        if (!hz) return;
        const t = t0 + i * step, o = a.createOscillator(), gn = a.createGain();
        o.type = type; o.frequency.value = hz;
        gn.gain.setValueAtTime(vol, t); gn.gain.exponentialRampToValueAtTime(0.001, t + step * 1.6);
        o.connect(gn).connect(a.destination); o.start(t); o.stop(t + step * 1.7);
      });
    } catch (e) { /* no sound */ }
  }
  const SND = {
    win: () => tune([523, 659, 784, 1047, 0, 784, 1047], 0.1),
    lose: () => tune([392, 330, 262, 196], 0.17, 'triangle', 0.12),
    draw: () => tune([440, 440, 330], 0.15, 'triangle', 0.1),
    warn: () => tune([880, 0, 880], 0.07, 'square', 0.05),
    hint: () => tune([660, 880], 0.08, 'sine', 0.12),
    emo: () => tune([990], 0.06, 'sine', 0.08)
  };

  // ---------- board drawing ----------
  const cv = $('board'), ctx = cv.getContext('2d');
  let S = 600, cell = 40, pad = 40, dpr = 1;
  function resize() {
    const land = matchMedia('(orientation: landscape) and (max-height: 560px)').matches;
    const availW = land ? innerWidth - 2 * 222 - 20 : innerWidth - 12;
    const availH = land ? innerHeight - 12 : innerHeight - 190;
    S = Math.max(220, Math.floor(Math.min(availW, availH, 640)));
    dpr = devicePixelRatio || 1;
    cv.style.width = S + 'px'; cv.style.height = S + 'px';
    cv.width = Math.round(S * dpr); cv.height = Math.round(S * dpr);
    cell = S / (N + 1); pad = cell;
  }
  addEventListener('resize', resize); resize();
  const px = i => pad + i * cell;

  function drawStone(x, y, c, alpha = 1, lift = 0) {
    const r = cell * 0.44 * (1 + lift * 0.35), cx = px(x), cy = px(y) - lift * cell * 0.25;
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.arc(px(x) + 1.5 + lift * 4, px(y) + 2 + lift * 4, cell * 0.44, 0, Math.PI * 2); ctx.fill();
    const gr = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
    if (c === 1) { gr.addColorStop(0, '#6a6a72'); gr.addColorStop(1, '#0c0c10'); }
    else { gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#c9c6bd'); }
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function render(now) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.save();
    fx.camera(ctx, S, S);
    // wood
    ctx.fillStyle = '#dcae62'; ctx.fillRect(-20, -20, S + 40, S + 40);
    ctx.fillStyle = 'rgba(120,70,20,.08)';
    for (let k = 0; k < 14; k++) ctx.fillRect(0, (k * 37 + 11) % S, S, 2 + (k % 3));
    // lines
    ctx.strokeStyle = '#4a3214'; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      ctx.moveTo(Math.round(px(0)) + .5, Math.round(px(i)) + .5); ctx.lineTo(Math.round(px(N - 1)) + .5, Math.round(px(i)) + .5);
      ctx.moveTo(Math.round(px(i)) + .5, Math.round(px(0)) + .5); ctx.lineTo(Math.round(px(i)) + .5, Math.round(px(N - 1)) + .5);
    }
    ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeRect(px(0), px(0), px(N - 1) - px(0), px(N - 1) - px(0));
    ctx.fillStyle = '#4a3214';
    for (const [x, y] of [[3, 3], [11, 3], [7, 7], [3, 11], [11, 11]]) { ctx.beginPath(); ctx.arc(px(x), px(y), Math.max(2, cell * 0.1), 0, Math.PI * 2); ctx.fill(); }
    // the five: a soft golden glow under the stones
    if (g.line) {
      const pulse = 0.55 + 0.45 * Math.sin(now / 160);
      ctx.fillStyle = `rgba(255, 209, 102, ${0.35 + 0.35 * pulse})`;
      for (const [x, y] of g.line) { ctx.beginPath(); ctx.arc(px(x), px(y), cell * (0.56 + 0.06 * pulse), 0, Math.PI * 2); ctx.fill(); }
    }
    // stones (the newest one drops in)
    const last = g.moves[g.moves.length - 1];
    const e = Math.min(1, (now - placedAt) / 150), lift = (1 - e) * (1 - e);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const v = g.board[y * N + x];
      if (v) drawStone(x, y, v, 1, last && last[0] === x && last[1] === y ? lift : 0);
    }
    // 🛡 dangerous spots (my turn only)
    if (myTurn() && helpOn && danger.length) {
      const pulse = 0.5 + 0.5 * Math.sin(now / 140);
      for (const d of danger) {
        ctx.strokeStyle = d.k === 'five' ? '#ff3b3b' : '#ff9f1c'; ctx.lineWidth = 2 + pulse * 2;
        ctx.globalAlpha = 0.55 + 0.45 * pulse;
        ctx.beginPath(); ctx.arc(px(d.x), px(d.y), cell * 0.36, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    // 💡 hint
    if (hintSpot && now < hintUntil && myTurn() && !g.board[hintSpot[1] * N + hintSpot[0]]) {
      const pulse = 0.5 + 0.5 * Math.sin(now / 110);
      ctx.fillStyle = `rgba(80, 220, 120, ${0.25 + 0.35 * pulse})`; ctx.strokeStyle = '#3ddc84'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(px(hintSpot[0]), px(hintSpot[1]), cell * 0.42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // last move
    if (last) { ctx.fillStyle = '#e8423a'; ctx.beginPath(); ctx.arc(px(last[0]), px(last[1]), cell * 0.12, 0, Math.PI * 2); ctx.fill(); }
    // the five
    if (g.line) {
      const a = g.line[0], b = g.line[g.line.length - 1];
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = Math.max(3, cell * 0.16); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(px(a[0]), px(a[1])); ctx.lineTo(px(b[0]), px(b[1])); ctx.stroke();
    }
    // where my stone would go
    const spot = myTurn() ? (aim || hover) : null;
    if (spot && !g.board[spot[1] * N + spot[0]]) {
      drawStone(spot[0], spot[1], myColor, aim ? 0.75 : 0.45);
      if (aim) { ctx.strokeStyle = '#e8423a'; ctx.lineWidth = 2; ctx.strokeRect(px(spot[0]) - cell / 2, px(spot[1]) - cell / 2, cell, cell); }
    }
    fx.drawWorld(ctx);
    ctx.restore();
    fx.drawScreen(ctx, S, S);
  }

  // ---------- side panels + status ----------
  function panel(el, c) {
    const label = c === 1 ? tr('om.black') : tr('om.white');
    const youTag = c === myColor ? tr('om.you') : '';
    el.innerHTML = `<span class="stone ${c === 1 ? 'b' : 'w'}"></span>${VALP.sprite(sprites[c], 36, names[c])}<span class="nm">${esc(names[c])}${esc(youTag)}<small>${esc(label)}</small></span>`;
    el.classList.toggle('turn', !g.win && !g.draw && !ended && g.turn === c);
  }
  function updateUi() {
    panel($('plB'), 1); panel($('plW'), 2);
    let s = '';
    if (ended || g.win || g.draw) s = endText;
    else if (myTurn() && aim) s = tr('om.tapAgain');
    else if (myTurn() && hintSpot && performance.now() < hintUntil) s = tr('om.hintHere');
    else if (myTurn() && helpOn && danger.some(d => d.k === 'five')) s = tr('om.danger');
    else if (myTurn() && helpOn && danger.length) s = tr('om.danger4');
    else if (myTurn()) s = tr('om.yourTurn');
    else s = mode === 'cpu' ? tr('om.cpuThinks') : tr('om.theirTurn', { name: names[g.turn] });
    $('status').textContent = s + (g.moves.length ? '  · ' + tr('om.moveN', { n: g.moves.length }) : '');
    $('undoBtn').hidden = mode !== 'cpu';
    $('undoBtn').disabled = !(mode === 'cpu' && !ended && myTurn() && g.moves.length >= (myColor === 1 ? 2 : 3));
    $('resignBtn').disabled = ended || !!g.win || g.draw;
    $('hintBtn').hidden = mode !== 'cpu';
    $('hintBtn').textContent = tr('om.hint', { n: hintsLeft });
    $('hintBtn').disabled = !(myTurn() && hintsLeft > 0);
    $('helpBtn').textContent = tr(helpOn ? 'om.helpOn' : 'om.helpOff');
    $('helpBtn').classList.toggle('on', helpOn);
    $('emoBar').hidden = !(mode === 'host' || mode === 'guest') || !opponent;
    drawNetLabel();
  }
  const myTurn = () => mode !== 'menu' && !ended && !g.win && !g.draw && g.turn === myColor;

  // ---------- input ----------
  function spotAt(ev) {
    const r = cv.getBoundingClientRect();
    const x = Math.round(((ev.clientX - r.left) - pad) / cell), y = Math.round(((ev.clientY - r.top) - pad) / cell);
    return x >= 0 && y >= 0 && x < N && y < N ? [x, y] : null;
  }
  cv.addEventListener('pointermove', ev => { if (ev.pointerType === 'mouse') { hover = spotAt(ev); } });
  cv.addEventListener('pointerleave', () => { hover = null; });
  cv.addEventListener('pointerdown', ev => {
    if (!myTurn()) return;
    const s = spotAt(ev);
    if (!s || g.board[s[1] * N + s[0]]) { aim = null; updateUi(); return; }
    if (ev.pointerType !== 'mouse' && !(aim && aim[0] === s[0] && aim[1] === s[1])) {   // finger: first tap aims
      aim = s; VALPTouch.buzz(8); updateUi(); return;
    }
    aim = null;
    placeMine(s[0], s[1]);
  });

  function afterMove(byMe) {
    const last = g.moves[g.moves.length - 1];
    placedAt = performance.now(); hintSpot = null;
    setTimeout(() => tok(g.board[last[1] * N + last[0]] === 2), 90);   // the click when it lands
    danger = (g.win || g.draw) ? [] : O.dangers(g.board, g.turn);
    if (!byMe && helpOn && g.turn === myColor && danger.some(d => d.k === 'five')) setTimeout(SND.warn, 250);
    fx.ring(px(last[0]), px(last[1]), { color: '#ffffff', r: cell * 0.8, life: 0.3, width: 2 });
    if (byMe) VALPTouch.buzz(10);
    if (g.win || g.draw) finish();
    updateUi();
  }
  function placeMine(x, y) {
    if (!O.play(g, x, y)) return;
    afterMove(true);
    if (mode === 'cpu') cpuTurn();
    else if (net) { pendingN = g.moves.length; sendTo('moves', { g: gameNo, m: g.moves }); }
  }

  // ---------- vs computer ----------
  function cpuTurn() {
    clearTimeout(cpuTimer);
    if (mode !== 'cpu' || ended || g.win || g.draw || g.turn === myColor) return;
    cpuTimer = setTimeout(() => {
      if (mode !== 'cpu' || ended || g.turn === myColor) return;
      const m = O.cpuMove(g, level);
      if (m && O.play(g, m.x, m.y)) afterMove(false);
    }, 350 + Math.random() * 450);
  }
  function startCpu() {
    mode = 'cpu'; ended = false; g = O.newGame(); aim = null; fx.clear(); hintsLeft = 3; hintSpot = null; danger = [];
    myColor = myCpuColor;
    names = { [myColor]: me.game_name, [3 - myColor]: tr('om.cpuName', { lv: tr('om.' + level) }) };
    sprites = { [myColor]: MY_SPRITE, [3 - myColor]: CPU_SPRITE[level] };
    show(null); $('play').hidden = false; resize();
    updateUi(); trackLobby();
    cpuTurn();
  }
  $('cpuStart').onclick = startCpu;
  $('undoBtn').onclick = () => {
    if (mode !== 'cpu' || !myTurn()) return;
    clearTimeout(cpuTimer);
    g = O.undo(g, 2); aim = null; placedAt = 0; danger = O.dangers(g.board, g.turn); updateUi();
  };
  $('hintBtn').onclick = () => {
    if (mode !== 'cpu' || !myTurn() || hintsLeft <= 0) return;
    const m = O.cpuMove(g, 'normal');
    if (!m) return;
    hintsLeft--; hintSpot = [m.x, m.y]; hintUntil = performance.now() + 4000; SND.hint();
    updateUi(); setTimeout(updateUi, 4050);
  };
  $('helpBtn').onclick = () => {
    helpOn = !helpOn;
    try { localStorage.setItem('valp_omok_help', helpOn ? '1' : '0'); } catch (e) { /* ignore */ }
    updateUi();
  };

  // ---------- the end ----------
  function finish(kind, who) {
    if (ended) return;
    ended = true; clearTimeout(cpuTimer); aim = null;
    let won = null;
    if (kind === 'resign') { won = who !== myColor; endNote = tr('om.gaveUp', { name: names[who] }); }
    else if (kind === 'left') { won = true; endNote = tr('om.left', { name: names[3 - myColor] }); }
    else if (g.win) { won = g.win === myColor; endNote = tr('om.winBy', { name: names[g.win] }); }
    else endNote = '';
    endText = won === true ? tr('om.win') : won === false ? tr('om.lose') : tr('om.draw');
    if (won !== null) addRec(mode === 'cpu' ? level : 'online', won);
    danger = []; hintSpot = null;
    if (g.line) {
      const mid = g.line[Math.floor(g.line.length / 2)];
      fx.text(px(mid[0]), px(mid[1]) - cell, tr('om.five'), { color: '#ffd166', size: Math.max(18, cell * 0.9), life: 1.4, rise: cell * 1.2 });
    }
    if (won && g.line) {
      SND.win();
      g.line.forEach(([x, y], i) => setTimeout(() => {
        fx.sparks(px(x), px(y), { n: 16, colors: ['#ffd166', '#ffffff', '#ff8a5c', '#7fe3ff'], speed: 190, life: 0.9 });
        fx.ring(px(x), px(y), { color: '#ffd166', r: cell * 1.1, life: 0.45, width: 3 });
      }, i * 90));
      setTimeout(() => { for (let k = 0; k < 3; k++) fx.sparks(S * (0.2 + 0.3 * k), S * 0.2, { n: 24, colors: ['#ffd166', '#ff8a5c', '#7fe3ff', '#b8f28c'], speed: 240, life: 1.1 }); }, 500);
      fx.zoom(0.05, 0.4, S / 2, S / 2); VALPTouch.buzz(60);
    } else if (won === true) { SND.win(); VALPTouch.buzz(60); }
    else if (won === false) { SND.lose(); fx.shake(4, 0.3); }
    else SND.draw();
    againWanted = false; theyWantAgain = false;
    updateUi();
    setTimeout(() => { if (ended && mode !== 'menu') openResult(); }, g.line ? 1400 : 300);
  }
  function openResult() {
    $('resultText').textContent = endText;
    $('resultNote').textContent = theyWantAgain ? tr('om.wantsAgain', { name: names[3 - myColor] }) : endNote;
    $('againBtn').disabled = (mode === 'host' || mode === 'guest') && (!room || againWanted);
    show('result');
  }
  $('lookBtn').onclick = () => { show(null); };
  $('status').onclick = () => { if (ended) openResult(); };
  $('resignBtn').onclick = () => {
    if (ended || g.win || g.draw || !confirm(tr('om.resignAsk'))) return;
    if (net) sendTo('resign', { g: gameNo });
    finish('resign', myColor);
  };
  function toMenu() {
    if (mode === 'host' || mode === 'guest') leaveRoom(true);
    clearTimeout(cpuTimer);
    mode = 'menu'; ended = false; g = O.newGame(); aim = null; fx.clear();
    show('menu'); $('play').hidden = true;
    showRec(); trackLobby(); renderLobby();
  }
  const inGame = () => mode !== 'menu' && !ended && g.moves.length > 0;
  $('leaveBtn').onclick = () => {
    if (inGame() && !confirm(tr('om.leaveAsk'))) return;
    if (inGame()) { if (net) sendTo('resign', { g: gameNo }); addRec(mode === 'cpu' ? level : 'online', false); ended = true; }
    toMenu();
  };
  $('menuBtn').onclick = toMenu;
  let againWanted = false, theyWantAgain = false;
  $('againBtn').onclick = () => {
    if (mode === 'cpu') { startCpu(); return; }
    againWanted = true; $('againBtn').disabled = true;
    $('resultNote').textContent = tr('om.waitAgain', { name: names[3 - myColor] });
    if (mode === 'guest') sendTo('again', { g: gameNo });
    else hostMaybeRestart();
  };
  VALPTouch.exitButton({
    ask: () => inGame(),
    onExit: () => { if (inGame() && net) sendTo('resign', { g: gameNo }); if (mode === 'host' || mode === 'guest') leaveRoom(true); }
  });

  // ---------- how to play ----------
  const openGuide = () => { VALPLang.apply && VALPLang.apply($('guide')); $('guide').hidden = false; };
  $('guideBtn').onclick = openGuide;
  $('guideOk').onclick = () => { $('guide').hidden = true; try { localStorage.setItem('valp_omok_seen', '1'); } catch (e) { /* ignore */ } };
  if (!localStorage.getItem('valp_omok_seen') && !params.get('noguide')) openGuide();

  // ---------- online: emoji reactions (one message per tap; a short rest between taps) ----------
  function popEmoji(c, emo) {
    const r = $(c === 1 ? 'plB' : 'plW').getBoundingClientRect();
    const el = document.createElement('div'); el.className = 'emoPop'; el.textContent = emo;
    el.style.left = (r.left + r.width / 2) + 'px'; el.style.top = (r.top - 6) + 'px';
    document.body.appendChild(el); setTimeout(() => el.remove(), 1700);
  }
  document.querySelectorAll('#emoBar .emo').forEach(b => {
    b.onclick = () => {
      if (!net || !opponent) return;
      const emo = b.textContent;
      sendTo('emo', { e: emo }); popEmoji(myColor, emo); SND.emo();
      document.querySelectorAll('#emoBar .emo').forEach(x => { x.disabled = true; });
      setTimeout(() => document.querySelectorAll('#emoBar .emo').forEach(x => { x.disabled = false; }), 1500);
    };
  });
  const EMOS = ['👍', '😮', '😂', '🔥'];

  // ---------- online: the lobby ----------
  let lobby = null, lobbyReady = false, myRoomId = null;
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'host' && myRoomId && !opponent;
    lobby.track({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE, room: open ? myRoomId : null, busy: mode !== 'menu' }).catch(() => {});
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
      const note = x.room ? tr('om.waitingFor') : tr(x.busy ? 'om.playing' : 'om.looking');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.room ? tr('om.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(note)}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('om.join');
        b.disabled = mode !== 'menu';
        b.onclick = () => startOnline('guest', x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = tr(rooms ? 'om.openRooms' : (seen.size ? 'om.noRooms' : 'om.nobody'));
  }
  function setupLobby() {
    lobby = sb.channel('omok-lobby', { config: { presence: { key: me.game_name } } });
    lobby.on('presence', { event: 'sync' }, renderLobby)
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('om.offline');
      });
  }
  const newRoomId = () => Math.random().toString(36).slice(2, 10);
  $('createRoom').onclick = () => { if (mode === 'menu') startOnline('host', newRoomId(), me.game_name); };
  $('waitCancel').onclick = toMenu;

  // ---------- online: a room ----------
  let room = null, net = null, hostName = null, opponent = null, oppInfo = null, joinedAt = 0, sawHost = false;
  let connectTimer = null, startTimer = null, startAcked = 0;
  let pendingN = 0, resendTimer = null;   // my newest move until the other player says they got it
  const sendTo = (ev, data) => { if (net && opponent) net.send(ev, data, [opponent]); };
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
    if (!opponent) {
      $('waitList').innerHTML = people.slice(0, 2).map(x =>
        `<li>${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.name)}${x.name === me.game_name ? esc(tr('om.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(tr('om.host')) : ''}</i></span></li>`).join('');
    }
    if (mode === 'host' && !opponent) {
      const other = people.find(x => x.name !== me.game_name);
      if (other) { opponent = other.name; oppInfo = other; trackLobby(); hostStart(1 + Math.floor(Math.random() * 2)); }
    } else if (mode === 'guest' && sawHost && !people.some(x => x.name === hostName) && !opponent) backToMenu(tr('om.closed'));
  }
  function backToMenu(msg) { toMenu(); if (msg) $('lobbyHint').textContent = msg; }

  function startOnline(role, roomId, host) {
    mode = role; sawHost = false; opponent = null; oppInfo = null; gameNo = 0; ended = false; g = O.newGame();
    hostName = host; myRoomId = role === 'host' ? roomId : null; joinedAt = Date.now();
    $('waitList').innerHTML = '';
    $('waitText').textContent = role === 'host' ? tr('om.open') : tr('om.joining', { name: host });
    show('wait');
    room = sb.channel('omok-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    net = VALPNet.attach(r, { me: me.game_name, host: hostName });
    net.onStatus(drawNetLabel);
    // guest: the host starts a game
    net.on('start', (m, from) => {
      if (r !== room || mode !== 'guest' || from !== hostName || !m) return;
      if (m.black !== me.game_name && m.white !== me.game_name) { backToMenu(tr('om.full')); return; }
      net.send('ok', { g: m.g }, [hostName]);
      if (m.g === gameNo) return;
      clearTimeout(connectTimer);
      opponent = hostName;
      beginGame(m.g, m.black, m.white, m.bs, m.ws);
    });
    net.on('ok', (m, from) => { if (r === room && mode === 'host' && from === opponent && m && m.g === gameNo) { startAcked = gameNo; clearInterval(startTimer); } });
    net.on('moves', (m, from) => {
      if (r !== room || from !== opponent || !m || m.g !== gameNo || !Array.isArray(m.m) || ended) return;
      if (m.m.length <= g.moves.length) { net.send('got', { g: gameNo, n: g.moves.length }, [from]); return; }
      const same = g.moves.every((p, i) => m.m[i] && m.m[i][0] === p[0] && m.m[i][1] === p[1]);
      if (!same) return;
      const ng = O.fromMoves(m.m.slice(0, N * N));
      if (ng.moves.length !== Math.min(m.m.length, N * N)) return;
      // only the opponent's stones may be new
      for (let i = g.moves.length; i < ng.moves.length; i++) if ((i % 2 === 0 ? 1 : 2) === myColor) return;
      g = ng; aim = null;
      net.send('got', { g: gameNo, n: g.moves.length }, [from]);
      afterMove(false);
    });
    net.on('got', (m, from) => { if (r === room && from === opponent && m && m.g === gameNo && m.n >= pendingN) pendingN = 0; });
    net.on('emo', (m, from) => {
      if (r !== room || from !== opponent || !m || !EMOS.includes(m.e)) return;
      popEmoji(3 - myColor, m.e); SND.emo();
    });
    // if my move was lost on the way, send the move list again (every 3 s, only while not confirmed)
    clearInterval(resendTimer);
    resendTimer = setInterval(() => {
      if (r !== room) { clearInterval(resendTimer); return; }
      if (pendingN && !ended && pendingN === g.moves.length) sendTo('moves', { g: gameNo, m: g.moves });
    }, 3000);
    net.on('resign', (m, from) => { if (r === room && from === opponent && m && m.g === gameNo && !ended) finish('resign', 3 - myColor); });
    net.on('again', (m, from) => {
      if (r !== room || from !== opponent || !m || m.g !== gameNo) return;
      theyWantAgain = true;
      if (!$('result').hidden && !againWanted) $('resultNote').textContent = tr('om.wantsAgain', { name: opponent });
      if (mode === 'host') hostMaybeRestart();
    });
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('presence', { event: 'leave' }, ({ key }) => {
        if (r !== room || !opponent) return;
        if (!Object.keys(r.presenceState()).includes(key)) theyLeft(key);
      })
      .on('broadcast', { event: 'bye' }, ({ payload }) => { if (r === room) theyLeft(payload && payload.n); })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE, t: joinedAt }); net.ready(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('om.cantConnect'));
      });
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (mode === 'guest' && !opponent) backToMenu(tr('om.cantJoin')); }, 12000);
  }
  // host: start game number n+1 with black = 1 (me) or 2 (them)
  function hostStart(blackIsMe) {
    if (mode !== 'host' || !opponent) return;
    gameNo++;
    const black = blackIsMe === 1 ? me.game_name : opponent, white = black === me.game_name ? opponent : me.game_name;
    const oppSprite = spriteOf(oppInfo && oppInfo.sprite, oppInfo && oppInfo.char);
    const msg = { g: gameNo, black, white, bs: black === me.game_name ? MY_SPRITE : oppSprite, ws: white === me.game_name ? MY_SPRITE : oppSprite };
    beginGame(msg.g, msg.black, msg.white, msg.bs, msg.ws);
    let n = 0;
    clearInterval(startTimer);
    const tell = () => { if (startAcked === gameNo || ++n > 8 || !net) { clearInterval(startTimer); return; } sendTo('start', msg); };
    tell();
    startTimer = setInterval(tell, 1000);
  }
  function hostMaybeRestart() {
    if (mode === 'host' && ended && againWanted && theyWantAgain) hostStart(myColor === 1 ? 2 : 1);   // the colors swap each game
  }
  function beginGame(no, black, white, bs, ws) {
    gameNo = no; ended = false; g = O.newGame(); aim = null; fx.clear(); againWanted = false; theyWantAgain = false; pendingN = 0; danger = []; hintSpot = null;
    myColor = black === me.game_name ? 1 : 2;
    names = { 1: black, 2: white }; sprites = { 1: bs, 2: ws };
    show(null); $('play').hidden = false; resize();
    VALPTouch.countdown([tr('om.ready1'), tr('om.ready2')], 2);
    updateUi(); trackLobby();
  }
  function theyLeft(name) {
    if (!name || name !== opponent) return;
    if (!ended && gameNo) finish('left');
    leaveRoom(false);
    if (!$('result').hidden) $('againBtn').disabled = true;
  }
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer); clearInterval(resendTimer); pendingN = 0;
    if (!room) return;
    const r = room; room = null;
    if (net) { net.close(); net = null; }
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { n: me.game_name } }).catch(() => {});
    setTimeout(() => sb.removeChannel(r), 300);
    drawNetLabel();
  }
  function drawNetLabel() {
    const el = $('netLbl');
    if (!net || !opponent) { el.textContent = ''; return; }
    el.textContent = (net.isDirect(opponent) ? tr('om.direct') : tr('om.server')) + ' · ' + opponent;
  }

  // ---------- main loop ----------
  let lastT = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
    fx.update(dt);
    if (!$('play').hidden) render(now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  VALPLang.onChange(() => { if (mode === 'menu') renderLobby(); showRec(); if (mode !== 'menu') updateUi(); });
  if (canOnline && (!TEST || params.get('online'))) setupLobby();
  else if (!canOnline) { $('createRoom').disabled = true; $('lobbyHint').innerHTML = `<a href="login.html">${esc(tr('om.loginOnline'))}</a>`; }
  // 🏆 tournament link omok.html?room=CODE&vs=A|B (js/room_link.js)
  if (window.VALPRoomLink) VALPRoomLink.auto({ canOnline, me: () => me.game_name, ready: () => lobbyReady, rooms: () => lobby ? Object.values(lobby.presenceState()).map(a => a[a.length - 1]) : [], idle: () => mode === 'menu', host: c => startOnline('host', c, me.game_name), join: (c, h) => startOnline('guest', c, h) });
  else $('lobbyHint').textContent = '';
  if (TEST) window.__omokDbg = () => ({ mode, g, myColor, gameNo, ended, opponent, pendingN, danger, hintsLeft });
})();
