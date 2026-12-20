// VALP Town - Yut-nori (윷놀이) page (2026-12-20).
// 2-4 players. Solo: you + computer players. Online: like VALP Hold'em (poker.js): a lobby presence channel
// 'yut-lobby' lists open rooms; a room is the channel 'yut-room-<id>'. The host's browser owns the game
// (js/yut_engine.js), guests send "throw" / "move" and get the whole state back after every change
// (one small message per action, no timers spamming). Empty or left seats are played by the computer.
VALPLang.add({
  en: {
    'yt.title': '🎲 Yut-nori', 'yt.intro': 'Throw the four <b>yut sticks</b>, move your pieces around the board and bring them <b>all home first</b>. Catch other pieces to send them back!',
    'yt.optPlayers': 'Players', 'yt.optPieces': 'Pieces each', 'yt.optBackdo': 'Back-do', 'yt.on': 'On', 'yt.off': 'Off',
    'yt.vsCpu': 'vs Computer', 'yt.playCpu': '▶ Play now', 'yt.online': 'Online with members', 'yt.createRoom': '➕ Make a room',
    'yt.seatNote': 'Up to 4 players. Empty seats are played by the computer.', 'yt.connecting': 'Connecting...',
    'yt.rulesBtn': '📖 Rules', 'yt.back': 'Back to town', 'yt.feedback': '💬 Feedback', 'yt.leave': 'Leave',
    'yt.waiting': 'Waiting...', 'yt.start': '▶ Start', 'yt.cancel': 'Cancel', 'yt.again': 'Play again', 'yt.menu': 'Menu', 'yt.close': 'OK!',
    'yt.throw': '🎲 Throw!', 'yt.newPiece': '🐾 New piece out', 'yt.rulesTitle': '📖 How to play',
    'yt.wins': '🏆 You won {n} times', 'yt.wins0': '🏆 No wins yet',
    'r.-1': 'Back-do', 'r.1': 'Do', 'r.2': 'Gae', 'r.3': 'Geol', 'r.4': 'Yut', 'r.5': 'Mo',
    'yt.yourTurn': '<b>Your turn!</b> Throw the sticks.', 'yt.pickPiece': '<b>{roll}</b>: tap a glowing piece to move it {n}.',
    'yt.pickBack': '<b>Back-do</b>: tap a piece to move it 1 step back.',
    'yt.theirTurn': '<b>{name}</b> is playing...', 'yt.again1': '{roll}! <b>Throw again!</b>', 'yt.caught': 'Caught! <b>Throw again!</b>',
    'yt.stuck': 'No piece can move. Next player!', 'yt.home': 'Home! 🏠', 'yt.stack': 'Piggyback! {n} pieces together',
    'yt.won': '🎉 {name} wins!', 'yt.youWon': '🎉 You win!', 'yt.you': ' (you)', 'yt.host': 'Room owner',
    'yt.homeN': '{n}/{t} home', 'yt.cpu': 'Computer', 'yt.away': 'left - computer plays',
    'yt.open': 'Your room is open. Wait for members, or press Start (the computer fills empty seats).',
    'yt.joining': 'Joining {name}\'s room...', 'yt.inRoom': 'In {name}\'s room. Waiting for the start...',
    'yt.roomOf': '{name}\'s room', 'yt.seats': '{n}/{size} players', 'yt.join': 'Join', 'yt.playing': 'playing', 'yt.looking': 'in the lobby',
    'yt.openRooms': 'Open rooms:', 'yt.noRooms': 'No open rooms yet. Make one!', 'yt.nobody': 'Nobody is here right now. Make a room and wait, or play the computer.',
    'yt.offline': 'Online play is not available right now.', 'yt.cantJoin': 'Could not join that room.', 'yt.cantConnect': 'Could not connect.',
    'yt.closed': 'The room was closed.', 'yt.full': 'That room is full.', 'yt.hostLeft': 'The room owner left. The game is over.',
    'yt.loginOnline': 'Log in (or come as a guest) to play online.', 'yt.optsNote': '{pieces} pieces each · back-do {bd}',
    'yt.direct': '⚡ direct', 'yt.server': '🌐 via server', 'yt.hurry': '{s}s left', 'yt.auto': 'Only one way to go: moving...',
    'yt.rule1': 'If you stop on a <b>corner</b> or the <b>middle</b>, next time you take the <b>short cut</b> (the diagonal line).',
    'yt.rule2': 'Stop on another player\'s piece = <b>catch</b> it! It goes back to the start and you <b>throw again</b>.',
    'yt.rule3': 'Stop on your own piece = <b>piggyback</b>: they move together from now on.',
    'yt.rule4': 'Yut and Mo give you <b>another throw</b>. Use your throws in any order.',
    'yt.rule5': 'Bring <b>all</b> your pieces past the start corner (출발) to win!',
    'yt.rb': 'one marked stick only: 1 step <b>back</b>',
    'cpu.fruckee': 'Fruckee', 'cpu.blue_rabbit': 'Blue Rabbit', 'cpu.hohoia': 'Hohoia', 'cpu.gaebulbul': 'Gaebulbul',
    'yt.me': 'Me', 'yt.start1': 'START'
  },
  ko: {
    'yt.title': '🎲 윷놀이', 'yt.intro': '<b>윷가락 4개</b>를 던져서 말을 움직여요. 내 말을 <b>모두 먼저 집에</b> 보내면 우승! 다른 사람 말을 잡을 수도 있어요.',
    'yt.optPlayers': '인원', 'yt.optPieces': '말 개수', 'yt.optBackdo': '빽도', 'yt.on': '켜기', 'yt.off': '끄기',
    'yt.vsCpu': '컴퓨터랑 하기', 'yt.playCpu': '▶ 바로 시작', 'yt.online': '연맹원이랑 온라인', 'yt.createRoom': '➕ 방 만들기',
    'yt.seatNote': '최대 4명. 빈자리는 컴퓨터가 해요.', 'yt.connecting': '연결 중...',
    'yt.rulesBtn': '📖 규칙', 'yt.back': '마을로', 'yt.feedback': '💬 의견', 'yt.leave': '나가기',
    'yt.waiting': '기다리는 중...', 'yt.start': '▶ 시작', 'yt.cancel': '취소', 'yt.again': '한 판 더', 'yt.menu': '메뉴', 'yt.close': '알겠어요!',
    'yt.throw': '🎲 윷 던지기!', 'yt.newPiece': '🐾 새 말 내보내기', 'yt.rulesTitle': '📖 윷놀이 하는 법',
    'yt.wins': '🏆 {n}번 우승', 'yt.wins0': '🏆 아직 우승 없음',
    'r.-1': '빽도', 'r.1': '도', 'r.2': '개', 'r.3': '걸', 'r.4': '윷', 'r.5': '모',
    'yt.yourTurn': '<b>내 차례!</b> 윷을 던져요.', 'yt.pickPiece': '<b>{roll}</b>: 반짝이는 말을 눌러요 ({n}칸).',
    'yt.pickBack': '<b>빽도</b>: 말을 눌러 1칸 뒤로 가요.',
    'yt.theirTurn': '<b>{name}</b> 차례...', 'yt.again1': '{roll}! <b>한 번 더 던져요!</b>', 'yt.caught': '잡았다! <b>한 번 더 던져요!</b>',
    'yt.stuck': '움직일 말이 없어요. 다음 사람!', 'yt.home': '집에 도착! 🏠', 'yt.stack': '업었다! 말 {n}개가 같이 가요',
    'yt.won': '🎉 {name} 우승!', 'yt.youWon': '🎉 우승했어요!', 'yt.you': ' (나)', 'yt.host': '방장',
    'yt.homeN': '{n}/{t} 도착', 'yt.cpu': '컴퓨터', 'yt.away': '나감 - 컴퓨터가 대신',
    'yt.open': '방을 열었어요. 연맹원을 기다리거나 시작을 누르세요 (빈자리는 컴퓨터).',
    'yt.joining': '{name}님 방에 들어가는 중...', 'yt.inRoom': '{name}님 방이에요. 시작을 기다려요...',
    'yt.roomOf': '{name}님의 방', 'yt.seats': '{n}/{size}명', 'yt.join': '들어가기', 'yt.playing': '게임 중', 'yt.looking': '로비에 있음',
    'yt.openRooms': '열린 방:', 'yt.noRooms': '아직 열린 방이 없어요. 방을 만들어 보세요!', 'yt.nobody': '지금은 아무도 없어요. 방을 만들고 기다리거나 컴퓨터랑 해요.',
    'yt.offline': '지금은 온라인을 쓸 수 없어요.', 'yt.cantJoin': '방에 들어가지 못했어요.', 'yt.cantConnect': '연결하지 못했어요.',
    'yt.closed': '방이 닫혔어요.', 'yt.full': '방이 꽉 찼어요.', 'yt.hostLeft': '방장이 나가서 게임이 끝났어요.',
    'yt.loginOnline': '온라인은 로그인(또는 손님 입장) 후에 할 수 있어요.', 'yt.optsNote': '말 {pieces}개씩 · 빽도 {bd}',
    'yt.direct': '⚡ 직접 연결', 'yt.server': '🌐 서버 경유', 'yt.hurry': '{s}초 남음', 'yt.auto': '갈 수 있는 길이 하나뿐: 움직여요...',
    'yt.rule1': '<b>모서리</b>나 <b>가운데</b>에 멈추면, 다음에 <b>지름길</b>(대각선)로 가요.',
    'yt.rule2': '다른 사람 말 위에 멈추면 <b>잡기</b>! 그 말은 처음으로 돌아가고, 나는 <b>한 번 더</b> 던져요.',
    'yt.rule3': '내 말 위에 멈추면 <b>업기</b>: 이제 같이 움직여요.',
    'yt.rule4': '윷이나 모가 나오면 <b>한 번 더</b> 던져요. 나온 것들은 원하는 순서로 써요.',
    'yt.rule5': '내 말이 <b>모두</b> 출발점을 지나 집에 가면 우승!',
    'yt.rb': '표시된 윷 하나만 엎어짐: <b>1칸 뒤로</b>',
    'cpu.fruckee': '프럭키', 'cpu.blue_rabbit': '파란토끼', 'cpu.hohoia': '호호이아', 'cpu.gaebulbul': '개불불',
    'yt.me': '나', 'yt.start1': '출발'
  },
  // Tiếng Việt (no vi text = English)
  vi: {
    'yt.title': '🎲 Yut-nori', 'yt.intro': 'Tung bốn <b>que yut</b>, đi quân quanh bàn và đưa <b>tất cả quân về nhà trước</b>. Bắt quân của người khác để đẩy họ về lại vạch xuất phát!',
    'yt.optPlayers': 'Số người chơi', 'yt.optPieces': 'Số quân mỗi người', 'yt.optBackdo': 'Back-do (lùi)', 'yt.on': 'Bật',
    'yt.off': 'Tắt', 'yt.vsCpu': 'Đấu với máy', 'yt.playCpu': '▶ Chơi ngay', 'yt.online': 'Chơi online với thành viên',
    'yt.createRoom': '➕ Tạo phòng', 'yt.seatNote': 'Tối đa 4 người. Ghế trống sẽ do máy chơi.', 'yt.connecting': 'Đang kết nối...',
    'yt.rulesBtn': '📖 Luật chơi', 'yt.back': 'Về thị trấn', 'yt.feedback': '💬 Góp ý', 'yt.leave': 'Rời phòng', 'yt.waiting': 'Đang chờ...',
    'yt.start': '▶ Bắt đầu', 'yt.cancel': 'Hủy', 'yt.again': 'Chơi lại', 'yt.menu': 'Menu', 'yt.close': 'OK!', 'yt.throw': '🎲 Tung!',
    'yt.newPiece': '🐾 Ra quân mới', 'yt.rulesTitle': '📖 Cách chơi', 'yt.wins': '🏆 Bạn đã thắng {n} lần', 'yt.wins0': '🏆 Chưa thắng lần nào',
    'r.-1': 'Back-do', 'r.1': 'Do', 'r.2': 'Gae', 'r.3': 'Geol', 'r.4': 'Yut', 'r.5': 'Mo', 'yt.yourTurn': '<b>Đến lượt bạn!</b> Tung que đi.',
    'yt.pickPiece': '<b>{roll}</b>: chạm vào quân đang sáng để đi {n} bước.', 'yt.pickBack': '<b>Back-do</b>: chạm vào một quân để lùi 1 bước.',
    'yt.theirTurn': '<b>{name}</b> đang chơi...', 'yt.again1': '{roll}! <b>Tung thêm lần nữa!</b>', 'yt.caught': 'Bắt được rồi! <b>Tung thêm lần nữa!</b>',
    'yt.stuck': 'Không quân nào đi được. Đến người tiếp theo!', 'yt.home': 'Về nhà! 🏠', 'yt.stack': 'Cõng nhau! {n} quân đi cùng',
    'yt.won': '🎉 {name} thắng!', 'yt.youWon': '🎉 Bạn thắng!', 'yt.you': ' (bạn)', 'yt.host': 'Chủ phòng', 'yt.homeN': '{n}/{t} về nhà',
    'yt.cpu': 'Máy', 'yt.away': 'đã rời - máy chơi thay', 'yt.open': 'Phòng của bạn đã mở. Chờ thành viên, hoặc bấm Bắt đầu (máy sẽ chơi ở ghế trống).',
    'yt.joining': 'Đang vào phòng của {name}...', 'yt.inRoom': 'Đang ở phòng của {name}. Chờ bắt đầu...', 'yt.roomOf': 'Phòng của {name}',
    'yt.seats': '{n}/{size} người', 'yt.join': 'Vào', 'yt.playing': 'đang chơi', 'yt.looking': 'ở sảnh chờ', 'yt.openRooms': 'Phòng đang mở:',
    'yt.noRooms': 'Chưa có phòng nào. Hãy tạo một phòng!', 'yt.nobody': 'Hiện không có ai ở đây. Tạo phòng rồi chờ, hoặc chơi với máy.',
    'yt.offline': 'Hiện chưa thể chơi online.', 'yt.cantJoin': 'Không vào được phòng đó.', 'yt.cantConnect': 'Không kết nối được.',
    'yt.closed': 'Phòng đã đóng.', 'yt.full': 'Phòng đó đã đủ người.', 'yt.hostLeft': 'Chủ phòng đã rời đi. Ván chơi kết thúc.',
    'yt.loginOnline': 'Đăng nhập (hoặc vào với tư cách khách) để chơi online.', 'yt.optsNote': '{pieces} quân mỗi người · back-do {bd}',
    'yt.direct': '⚡ trực tiếp', 'yt.server': '🌐 qua máy chủ', 'yt.hurry': 'còn {s}s', 'yt.auto': 'Chỉ có một đường đi: đang di chuyển...',
    'yt.rule1': 'Nếu dừng ở <b>góc</b> hoặc <b>chính giữa</b>, lần sau bạn đi <b>đường tắt</b> (đường chéo).', 'yt.rule2': 'Dừng lên quân của người khác = <b>bắt</b> quân đó! Quân đó về lại vạch xuất phát và bạn được <b>tung thêm</b>.',
    'yt.rule3': 'Dừng lên quân của mình = <b>cõng nhau</b>: từ giờ chúng đi cùng nhau.', 'yt.rule4': 'Yut và Mo cho bạn <b>thêm một lần tung</b>. Dùng các lần tung theo thứ tự nào cũng được.',
    'yt.rule5': 'Đưa <b>tất cả</b> quân vượt qua góc xuất phát (출발) để thắng!', 'yt.rb': 'chỉ que có đánh dấu: <b>lùi</b> 1 bước',
    'cpu.fruckee': 'Fruckee', 'cpu.blue_rabbit': 'Blue Rabbit', 'cpu.hohoia': 'Hohoia', 'cpu.gaebulbul': 'Gaebulbul',
    'yt.me': 'Tôi', 'yt.start1': 'START'
  }
});

(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const $ = id => document.getElementById(id);
  const { sb, esc } = VALP;
  const Y = VALPYut;
  const params = new URLSearchParams(location.search);
  const TEST = params.get('test') && !/github\.io$/i.test(location.hostname);   // ?test=1: local test page only

  let me = null;
  try { me = await VALP.getPlayer(); } catch (e) { me = null; }
  if (!me && TEST) me = { game_name: params.get('name') || 'Tester', character_id: 'guest_boy', sprite_url: null, is_guest: true };
  const canOnline = !!me && !!sb;
  if (!me) me = { game_name: '__me', character_id: 'guest_boy', sprite_url: null, is_guest: true, local: true };   // play the computer without logging in
  const spriteOf = (url, charId) => url || (charId ? `images/character/${charId}_pixel.png` : 'images/character/guest_boy_pixel.png');
  const MY_SPRITE = spriteOf(me.sprite_url, me.character_id);
  const nameOf = p => p.cpu ? tr('cpu.' + p.key) : (p.name === '__me' ? tr('yt.me') : p.name);

  // computer players: VALP friends
  const CPUS = [
    { key: 'fruckee', cpu: 'normal' }, { key: 'blue_rabbit', cpu: 'easy' }, { key: 'hohoia', cpu: 'wild' }, { key: 'gaebulbul', cpu: 'timid' }
  ].map(c => ({ ...c, name: 'CPU ' + c.key, sprite: `images/character/${c.key}_pixel.png` }));
  const EMO = { '-1': '↩️', 1: '🐷', 2: '🐶', 3: '🐑', 4: '🐮', 5: '🐴' };
  const rollName = v => tr('r.' + v);

  // ---------- sound (tiny Web Audio beeps, no files) ----------
  let actx = null;
  function beep(freq, dur = 0.08, type = 'square', vol = 0.05, slide = 0) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const t = actx.currentTime, o = actx.createOscillator(), gn = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.linearRampToValueAtTime(freq + slide, t + dur);
      gn.gain.setValueAtTime(vol, t); gn.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(gn); gn.connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch (e) { /* no sound */ }
  }
  // a short burst of filtered noise sounds like wood hitting wood
  function knock(freq = 1400, dur = 0.06, vol = 0.35, q = 6) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const t = actx.currentTime, n = Math.floor(actx.sampleRate * dur), buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
      const src = actx.createBufferSource(), bp = actx.createBiquadFilter(), gn = actx.createGain();
      src.buffer = buf; bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = q; gn.gain.value = vol;
      src.connect(bp); bp.connect(gn); gn.connect(actx.destination); src.start(t);
    } catch (e) { /* no sound */ }
  }
  const SND = {
    clack: () => knock(1100 + Math.random() * 900, 0.05, 0.3),
    whoosh: () => { try { knock(500, 0.35, 0.12, 0.8); } catch (e) { /* ignore */ } },
    land: () => { [0, 45, 80, 130, 190].forEach((ms, k) => setTimeout(() => knock(900 + Math.random() * 1200, 0.05, k ? 0.22 : 0.4), ms)); },
    step: () => { knock(2200, 0.03, 0.18, 4); beep(520, 0.04, 'triangle', 0.025); },
    good: () => { beep(660, 0.09); setTimeout(() => beep(880, 0.12), 90); },
    catch: () => { beep(300, 0.08, 'sawtooth', 0.05, 300); setTimeout(() => beep(900, 0.15, 'square', 0.05), 90); },
    home: () => { [523, 659, 784].forEach((f, i) => setTimeout(() => beep(f, 0.1), i * 80)); },
    // a little pentatonic (궁상각치우) fanfare
    win: () => { [[523, 0], [587, 140], [659, 280], [784, 420], [880, 560], [784, 760], [880, 900], [1046, 1040]].forEach(([f, ms], i) =>
      setTimeout(() => { beep(f, i === 7 ? 0.5 : 0.16, 'triangle', 0.07); beep(f / 2, 0.12, 'square', 0.02); if (i % 2) knock(1600, 0.04, 0.2); }, ms)); }
  };

  // ---------- options (menu) ----------
  let OPT = { players: 2, pieces: 4, backdo: true };
  try { Object.assign(OPT, JSON.parse(localStorage.getItem('valp_yut_opts') || '{}')); } catch (e) { /* ignore */ }
  const saveOpt = () => { try { localStorage.setItem('valp_yut_opts', JSON.stringify(OPT)); } catch (e) { /* ignore */ } };
  function optButtons() {
    const mk = (el, list, key, label) => {
      el.innerHTML = '';
      list.forEach(v => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost' + (OPT[key] === v ? ' on' : '');
        b.textContent = label ? label(v) : v;
        b.onclick = () => { OPT[key] = v; saveOpt(); optButtons(); if (mode === 'host') { trackLobby(); onRoomPresence(); } };
        el.appendChild(b);
      });
    };
    mk($('optPlayers'), [2, 3, 4], 'players');
    mk($('optPieces'), [2, 3, 4], 'pieces');
    mk($('optBackdo'), [true, false], 'backdo', v => tr(v ? 'yt.on' : 'yt.off'));
  }
  optButtons();
  function winsNote() {
    let n = 0; try { n = +localStorage.getItem('valp_best_yut') || 0; } catch (e) { /* ignore */ }
    $('winsNote').textContent = n ? tr('yt.wins', { n }) : tr('yt.wins0');
  }
  winsNote();

  // ---------- rules window ----------
  function openRules() {
    $('rulesTable').innerHTML = [1, 2, 3, 4, 5, -1].map(v => {
      const extra = v === 4 || v === 5 ? VALPLang.pick({ en: ' + throw again!', ko: ' + 한 번 더!', vi: ' + tung thêm lần nữa!' }) : '';
      const desc = v < 0 ? tr('yt.rb') : VALPLang.pick({ en: `${v} step${v > 1 ? 's' : ''}${extra}`, ko: `${v}칸${extra}`, vi: `${v} bước${extra}` });
      return `<tr><td>${EMO[v]}</td><td><b>${esc(rollName(v))}</b></td><td>${desc}</td></tr>`;
    }).join('');
    $('rulesList').innerHTML = [1, 2, 3, 4, 5].map(k => `<li>${tr('yt.rule' + k)}</li>`).join('');
    $('rules').hidden = false;
  }
  $('rulesBtn').onclick = openRules; $('rulesBtn2').onclick = openRules;
  $('rulesClose').onclick = () => { $('rules').hidden = true; };

  // ---------- screens ----------
  const show = id => ['menu', 'wait', 'result'].forEach(x => { $(x).hidden = x !== id; });
  let mode = 'menu';           // menu | solo | host | guest
  let G = null;                // the game as I see it (solo / host: the real one)
  let mySeat = -1;
  let shownSeq = -1;

  // ---------- board geometry (0..1) ----------
  const P = {};
  (function () {
    const m = 0.1, a = m, b = 1 - m, side = b - a;
    const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    for (let i = 0; i < 20; i++) {
      const s = Math.floor(i / 5), k = i % 5, d = side * k / 5;
      P['o' + i] = s === 0 ? [b, b - d] : s === 1 ? [b - d, a] : s === 2 ? [a, a + d] : [a + d, b];
    }
    P.C = [0.5, 0.5];
    P.A1 = lerp(P.o5, P.C, 1 / 3); P.A2 = lerp(P.o5, P.C, 2 / 3); P.A3 = lerp(P.C, P.o15, 1 / 3); P.A4 = lerp(P.C, P.o15, 2 / 3);
    P.B1 = lerp(P.o10, P.C, 1 / 3); P.B2 = lerp(P.o10, P.C, 2 / 3); P.B3 = lerp(P.C, P.o0, 1 / 3); P.B4 = lerp(P.C, P.o0, 2 / 3);
    P.S = [1.0, 0.96]; P.H = [0.97, 1.0];
  })();
  const BIG = new Set(['o0', 'o5', 'o10', 'o15', 'C']);

  // ---------- canvases ----------
  const cv = $('board'), ctx = cv.getContext('2d');
  const sc = $('sticks'), sctx = sc.getContext('2d');
  let BS = 400, dpr = 1, stickH = 96;
  function resize() {
    const vw = innerWidth, vh = innerHeight;
    const portrait = vh > vw * 1.05;
    $('app').classList.toggle('portrait', portrait);
    stickH = vh < 560 || portrait ? 70 : 96;
    $('sticks').style.height = stickH + 'px';
    if (portrait) {
      BS = Math.floor(Math.max(200, Math.min(vw - 12, vh - 380, 640)));
      $('side').style.width = Math.min(vw - 12, 560) + 'px';
      $('side').style.maxHeight = (vh - BS - 66) + 'px';
    } else {
      const sideW = Math.max(230, Math.min(320, vw * 0.34));
      BS = Math.floor(Math.max(200, Math.min(vh - 12, vw - sideW - 26, 760)));
      $('side').style.width = sideW + 'px';
      $('side').style.maxHeight = (vh - 12) + 'px';
    }
    dpr = devicePixelRatio || 1;
    cv.style.width = cv.style.height = BS + 'px';
    cv.width = cv.height = Math.round(BS * dpr);
    const sw = $('stickBox').clientWidth || 260;
    sc.width = Math.round(sw * dpr); sc.height = Math.round(stickH * dpr);
  }
  addEventListener('resize', resize);
  resize();

  const imgs = {};
  function img(src) {
    if (!src) return null;
    if (!imgs[src]) { const im = new Image(); im.src = src; imgs[src] = im; }
    return imgs[src].complete && imgs[src].naturalWidth ? imgs[src] : null;
  }

  const fx = VALPFx.create();

  // ---------- animation state ----------
  let anim = null;         // { p, ids, from, path, t0, dur, caught }
  let stickAnim = null;    // { t0, sticks }  (the small sticks in the side panel)
  let toss = null;         // { t0, sticks, v, seed }  the big throw over the board
  const TOSS_MS = 820;
  let banner = null;       // { text, t0, color }
  let busyUntil = 0;       // no taps until the animation ends
  const STEP_MS = 170;
  const pos = n => { const q = P[n] || P.S; return [q[0] * BS, q[1] * BS]; };

  // a new state arrived (or the local game changed): start the animations for what happened
  function apply(g) {
    const prevSeq = shownSeq;
    G = g;
    if (g.ev && g.ev.seq > prevSeq) {
      shownSeq = g.ev.seq;
      const ev = g.ev, now = performance.now();
      if (ev.type === 'throw') {
        stickAnim = { t0: now, sticks: ev.sticks };
        toss = { t0: now, sticks: ev.sticks, v: ev.v, seed: Math.random() * 6 };
        busyUntil = now + TOSS_MS + 80;
        setTimeout(SND.whoosh, 0);
        setTimeout(() => { SND.land(); fx.dust(BS * 0.42, BS * 0.62); fx.dust(BS * 0.58, BS * 0.62); }, TOSS_MS - 40);
        setTimeout(() => {
          const big = ev.v === 4 || ev.v === 5;
          banner = { text: `${EMO[ev.v]} ${rollName(ev.v)}!`, t0: performance.now(), color: big ? '#ffd166' : ev.v < 0 ? '#ff8fa3' : '#fff' };
          if (big) { SND.good(); fx.sparks(BS / 2, BS / 2, { n: 26, colors: ['#ffd166', '#fff', '#ff8fa3'], speed: 260 }); fx.shake(4, 0.2); }
          else beep(ev.v < 0 ? 300 : 600, 0.08);
          if (ev.stuck) flashMsg(tr('yt.stuck'));
          VALPTouch.buzz && VALPTouch.buzz(big ? 30 : 12);
          refreshUI();
        }, TOSS_MS);
      } else if (ev.type === 'move') {
        const dur = Math.max(1, ev.path.length) * STEP_MS;
        anim = { ...ev, t0: now, dur };
        busyUntil = now + dur + 120;
        ev.path.forEach((_, k) => setTimeout(SND.step, k * STEP_MS + STEP_MS * 0.8));
        setTimeout(() => landed(ev), dur);
      }
    }
    refreshUI();
  }
  function landed(ev) {
    const [x, y] = pos(ev.to === 'H' ? 'o0' : ev.to);
    if (ev.caught && ev.caught.length) {
      SND.catch(); fx.burst(x, y, 'heavy', '#ffd166'); fx.shake(7, 0.3); fx.zoom(0.05, 0.3, x, y);
      fx.sparks(x, y, { n: 30, colors: ['#ff6b6b', '#ffd166', '#fff'], speed: 300 });
      banner = { text: VALPLang.pick({ en: 'Caught!', ko: '잡았다!', vi: 'Bắt được rồi!' }), t0: performance.now(), color: '#ff6b6b' };
      VALPTouch.buzz && VALPTouch.buzz(40);
    } else if (ev.home) {
      SND.home(); fx.sparks(x, y, { n: 24, colors: ['#69db7c', '#ffd166', '#fff'], speed: 220 }); fx.text(x, y - 20, tr('yt.home'), { color: '#ffd166', size: 18 });
    } else if (G && G.pieces[ev.p].filter(p => p.at === ev.to).length > 1) {
      SND.good(); fx.ring(x, y, { color: '#ffd166', r: 30 }); fx.text(x, y - 22, tr('yt.stack', { n: G.pieces[ev.p].filter(p => p.at === ev.to).length }), { color: '#fff', size: 13 });
    } else fx.dust(x, y + 8);
    if (ev.stuck) flashMsg(tr('yt.stuck'));
    anim = null;
    refreshUI();
    if (G && G.phase === 'over') setTimeout(showResult, 900);
  }

  // ---------- drawing ----------
  function drawBoard(now) {
    const s = BS;
    ctx.save();
    // the mat
    ctx.fillStyle = '#3a2a1c'; ctx.fillRect(0, 0, s, s);
    const r0 = s * 0.035;
    ctx.fillStyle = '#e9c98f';
    roundRect(ctx, s * 0.03, s * 0.03, s * 0.94, s * 0.94, r0); ctx.fill();
    ctx.strokeStyle = 'rgba(122,75,38,.18)'; ctx.lineWidth = 1;
    for (let k = 1; k < 24; k++) { const t = s * 0.03 + k * s * 0.94 / 24; ctx.beginPath(); ctx.moveTo(t, s * 0.03); ctx.lineTo(t, s * 0.97); ctx.stroke(); }
    // lines
    ctx.strokeStyle = '#7a4b26'; ctx.lineWidth = Math.max(2, s * 0.008); ctx.lineCap = 'round';
    const L = (a, b) => { const p = pos(a), q = pos(b); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); };
    L('o0', 'o5'); L('o5', 'o10'); L('o10', 'o15'); L('o15', 'o0'); L('o5', 'o15'); L('o10', 'o0');
    // spots
    for (const n in P) {
      if (n === 'S' || n === 'H') continue;
      const [x, y] = pos(n), big = BIG.has(n), r = s * (big ? 0.045 : 0.03);
      ctx.fillStyle = big ? '#c0392b' : '#fff6e0';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#7a4b26'; ctx.lineWidth = Math.max(2, s * 0.006); ctx.stroke();
      if (big) { ctx.fillStyle = '#fff6e0'; ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, Math.PI * 2); ctx.fill(); }
    }
    // start label + arrow
    const [sx, sy] = pos('o0');
    ctx.fillStyle = '#7a1f12'; ctx.font = `bold ${Math.round(s * 0.03)}px Galmuri11, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.font = `bold ${Math.round(s * 0.022)}px Galmuri11, sans-serif`; ctx.textBaseline = 'middle';
    const lbl = tr('yt.start1'), lw = ctx.measureText(lbl).width, maxW = s * 0.075;
    if (lw > maxW) ctx.font = `bold ${Math.round(s * 0.022 * maxW / lw)}px Galmuri11, sans-serif`;
    ctx.fillText(lbl, sx, sy);
    ctx.fillStyle = '#7a1f12'; ctx.font = `bold ${Math.round(s * 0.04)}px sans-serif`;
    ctx.fillText('↑', sx + s * 0.065, sy - s * 0.03);
    ctx.restore();

    // what can I move now? (glow + where it would land)
    const opts = myOptions();
    const sel = selectedRoll();
    const pulse = 0.5 + 0.5 * Math.sin(now / 180);
    if (opts.length && !anim && now > busyUntil) {
      const shown = opts.filter(o => o.v === sel);
      // the road each piece would take: dotted line + small step numbers
      for (const o of shown) {
        const col = G.players[G.turn].color;
        const pts = [pos(o.from === 'S' ? 'o0' : o.from), ...o.path.map(n => pos(n === 'H' ? 'o0' : n))];
        ctx.save();
        ctx.strokeStyle = col; ctx.lineWidth = Math.max(3, s * 0.012); ctx.lineCap = 'round'; ctx.setLineDash([2, s * 0.022]);
        ctx.lineDashOffset = -now / 40; ctx.globalAlpha = 0.85;
        ctx.beginPath(); pts.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
        ctx.setLineDash([]);
        o.path.forEach((n, k) => {
          if (k === o.path.length - 1 || n === 'H') return;
          const [x, y] = pos(n);
          ctx.fillStyle = '#10131b'; ctx.globalAlpha = 0.7; ctx.beginPath(); ctx.arc(x, y, s * 0.016, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1; ctx.fillStyle = '#fff'; ctx.font = `bold ${Math.round(s * 0.02)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(String(k + 1), x, y + 1);
        });
        ctx.restore();
      }
      for (const o of shown) {
        const [tx, ty] = pos(o.to === 'H' ? 'o0' : o.to);
        ctx.save();
        ctx.setLineDash([5, 4]); ctx.strokeStyle = o.to === 'H' ? '#2f9e44' : '#1c7ed6'; ctx.lineWidth = 3;
        ctx.globalAlpha = 0.6 + 0.4 * pulse;
        ctx.beginPath(); ctx.arc(tx, ty, s * 0.05, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(28,126,214,.22)'; ctx.fill();
        // what happens there: catch / piggyback / home
        let icon = o.to === 'H' ? '🏠' : '';
        if (o.to !== 'H' && o.to !== 'S') {
          if (G.pieces.some((l, pi) => pi !== G.turn && l.some(p => p.at === o.to))) icon = '💥';
          else if (G.pieces[G.turn].some(p => p.at === o.to)) icon = '🤝';
        }
        if (icon) {
          const bob = Math.sin(now / 160) * s * 0.006;
          ctx.globalAlpha = 1; ctx.font = `${Math.round(s * 0.042)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(icon, tx + s * 0.045, ty - s * 0.05 + bob);
        }
        ctx.restore();
        if (o.from !== 'S') {
          const [fx0, fy0] = pos(o.from);
          ctx.save(); ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4; ctx.globalAlpha = 0.5 + 0.5 * pulse;
          ctx.beginPath(); ctx.arc(fx0, fy0, s * 0.058, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        }
      }
    }

    // pieces on the board
    if (!G) return;
    G.pieces.forEach((list, pi) => {
      const groups = {};
      list.forEach((p, k) => {
        if (p.at === 'S' || p.at === 'H') return;
        if (anim && anim.p === pi && anim.ids.includes(k)) return;
        (groups[p.at] = groups[p.at] || []).push(k);
      });
      for (const n in groups) { const [x, y] = pos(n); drawToken(pi, x, y, groups[n].length, 1); }
    });
    if (anim) {
      // the caught pieces stay on their spot until the mover lands
      const caughtBy = {};
      (anim.caught || []).forEach(([pi]) => { caughtBy[pi] = (caughtBy[pi] || 0) + 1; });
      for (const pi in caughtBy) { const [x, y] = pos(anim.to); drawToken(+pi, x, y, caughtBy[pi], 1); }
      const t = Math.min(0.999, (now - anim.t0) / anim.dur), f = t * anim.path.length, k = Math.floor(f), u = f - k;
      const a = k === 0 ? (anim.from === 'S' ? pos('o0') : pos(anim.from)) : pos(anim.path[k - 1] === 'H' ? 'o0' : anim.path[k - 1]);
      const b = pos(anim.path[k] === 'H' ? 'o0' : anim.path[k]);
      const x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u - Math.sin(u * Math.PI) * BS * 0.05;
      drawToken(anim.p, x, y, anim.ids.length, 1.12);
    }
  }
  function drawToken(pi, x, y, n, scale) {
    const pl = G.players[pi], r = BS * 0.042 * scale;
    if (scale === 1 && G.phase !== 'over' && pi === G.turn) y -= Math.abs(Math.sin(performance.now() / 260)) * BS * 0.008;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, y + r * 0.85, r * 0.9, r * 0.32, 0, 0, Math.PI * 2); ctx.fill();
    for (let k = Math.min(n, 4) - 1; k >= 0; k--) {
      const yy = y - k * r * 0.28;
      ctx.fillStyle = pl.color; ctx.beginPath(); ctx.arc(x, yy, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(2, r * 0.14); ctx.stroke();
      ctx.strokeStyle = '#10131b'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, yy, r + ctx.lineWidth, 0, Math.PI * 2); ctx.stroke();
    }
    const top = y - (Math.min(n, 4) - 1) * r * 0.28;
    const im = img(pl.sprite);
    if (im) { ctx.imageSmoothingEnabled = false; ctx.drawImage(im, x - r * 0.85, top - r * 0.9, r * 1.7, r * 1.7); }
    if (n > 1) {
      ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.arc(x + r * 0.85, top - r * 0.75, r * 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd166'; ctx.font = `bold ${Math.round(r * 0.7)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('×' + n, x + r * 0.85, top - r * 0.73);
    }
    ctx.restore();
  }
  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function drawBanner(now) {
    if (!banner) return;
    const t = (now - banner.t0) / 1300;
    if (t > 1) { banner = null; return; }
    const sc0 = t < 0.15 ? 0.6 + t / 0.15 * 0.5 : t < 0.25 ? 1.1 - (t - 0.15) : 1;
    ctx.save();
    ctx.globalAlpha = t > 0.75 ? (1 - t) / 0.25 : 1;
    ctx.translate(BS / 2, BS * 0.34); ctx.scale(sc0, sc0);
    ctx.font = `bold ${Math.round(BS * 0.11)}px Galmuri11, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = BS * 0.02; ctx.strokeStyle = '#10131b'; ctx.strokeText(banner.text, 0, 0);
    ctx.fillStyle = banner.color; ctx.fillText(banner.text, 0, 0);
    ctx.restore();
  }
  // one yut stick, centred on (0, 0): flat side = light wood with X marks, round side = dark wood
  function paintStick(c, sw, sh, flat, marked) {
    c.fillStyle = flat ? '#f4d9a0' : '#a0622d';
    roundRect(c, -sw / 2, -sh / 2, sw, sh, sw * 0.45); c.fill();
    c.strokeStyle = '#10131b'; c.lineWidth = Math.max(2, sw * 0.06); c.stroke();
    if (flat) {
      c.strokeStyle = '#7a4b26'; c.lineWidth = Math.max(1.5, sw * 0.05);
      for (let k = -1; k <= 1; k++) {
        const yy = k * sh * 0.28, d = sw * 0.18;
        c.beginPath(); c.moveTo(-d, yy - d); c.lineTo(d, yy + d); c.moveTo(d, yy - d); c.lineTo(-d, yy + d); c.stroke();
      }
      if (marked) { c.fillStyle = '#e03131'; c.beginPath(); c.arc(0, -sh * 0.42 + sw * 0.12, Math.max(3, sw * 0.1), 0, Math.PI * 2); c.fill(); }
    } else {
      c.fillStyle = 'rgba(255,255,255,.16)'; roundRect(c, -sw * 0.3, -sh * 0.42, sw * 0.16, sh * 0.84, sw * 0.08); c.fill();
      c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(sw * 0.12, -sh * 0.36); c.lineTo(sw * 0.12, sh * 0.36); c.stroke();
    }
  }
  // the big throw: the sticks fly up over the board, spin, and clatter down in the middle
  function drawToss(now) {
    if (!toss) return;
    const t = (now - toss.t0) / TOSS_MS;
    const hold = (now - toss.t0 - TOSS_MS) / 900;     // after landing they stay for a moment, then fade
    if (hold > 1) { toss = null; return; }
    const sw = BS * 0.07, sh = BS * 0.27, gap = sw * 1.55;
    ctx.save();
    if (hold > 0.6) ctx.globalAlpha = 1 - (hold - 0.6) / 0.4;
    toss.sticks.forEach((flat, i) => {
      const q = Math.min(1, t), r = toss.seed + i * 1.7;
      const x = BS / 2 + (i - 1.5) * gap + (1 - q) * Math.sin(r * 3) * BS * 0.12;
      const lift = q < 1 ? Math.sin(q * Math.PI) * BS * 0.32 * (0.85 + 0.3 * Math.sin(r)) : 0;
      const yLand = BS * 0.6 + Math.sin(r * 5) * BS * 0.015;
      const y = yLand - lift;
      // shadow
      ctx.fillStyle = 'rgba(0,0,0,' + (0.28 - lift / BS * 0.5) + ')';
      ctx.beginPath(); ctx.ellipse(x, yLand + sh * 0.45, sw * (0.9 - lift / BS), sw * 0.25, 0, 0, Math.PI * 2); ctx.fill();
      ctx.save();
      ctx.translate(x, y);
      const spin = q < 1 ? (1 - q) * (6 + i) : 0;
      ctx.rotate(spin + (q >= 1 ? Math.sin(r * 7) * 0.12 : 0));
      // while flying they flip: squash the width to look like turning over
      const flip = q < 1 ? Math.cos(now / 45 + i * 1.3) : 1;
      ctx.scale(Math.max(0.15, Math.abs(flip)), 1);
      paintStick(ctx, sw, sh, q < 1 ? flip > 0 : flat, i === 0 && G && G.backdo);
      ctx.restore();
    });
    ctx.restore();
  }
  // the four sticks
  function drawSticks(now) {
    const w = sc.width / dpr, h = sc.height / dpr;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.fillStyle = '#2b2218'; sctx.fillRect(0, 0, w, h);
    const last = G && G.last;
    let sticks = last ? last.sticks : [true, false, true, false];
    let t = 1;
    if (stickAnim) {
      t = (now - stickAnim.t0) / TOSS_MS;
      if (t >= 1) { stickAnim = null; t = 1; }
      else sticks = stickAnim.sticks.map((s, i) => Math.floor(now / 70 + i * 2) % 2 === 0);
    }
    const sw = Math.min(46, w / 6.2), sh = h * 0.72, gap = (w - sw * 4) / 5;
    sticks.forEach((flat, i) => {
      const x = gap + i * (sw + gap);
      const hop = t < 1 ? Math.abs(Math.sin((t * 3 + i * 0.4) * Math.PI)) * h * 0.18 * (1 - t) : 0;
      const y = (h - sh) / 2 - hop;
      sctx.save();
      sctx.translate(x + sw / 2, y + sh / 2);
      if (t < 1) sctx.rotate(Math.sin(now / 60 + i) * 0.25 * (1 - t));
      paintStick(sctx, sw, sh, flat, i === 0 && G && G.backdo);
      sctx.restore();
    });
    if (!stickAnim && last) {
      sctx.font = 'bold 14px Galmuri11, sans-serif'; sctx.textAlign = 'right'; sctx.textBaseline = 'bottom';
      sctx.fillStyle = '#ffd166'; sctx.fillText(`${EMO[last.v]} ${rollName(last.v)}`, w - 4, h - 2);
    }
  }

  // ---------- what may I do ----------
  const isMyTurn = () => !!G && G.phase !== 'over' && G.turn === mySeat && !G.players[mySeat].cpu;
  function myOptions() { return isMyTurn() && G.phase === 'move' ? Y.options(G) : []; }
  let selV = null;   // which throw result I am using (its value)
  function selectedRoll() {
    if (!G || G.phase !== 'move') return null;
    const usable = [...new Set(Y.options(G).map(o => o.v))];
    if (selV == null || !G.rolls.includes(selV) || !usable.includes(selV)) selV = usable.length ? usable[0] : G.rolls[0];
    return selV;
  }

  // ---------- the side panel ----------
  let msgOverride = null, msgTimer = null;
  function flashMsg(html) { msgOverride = html; clearTimeout(msgTimer); msgTimer = setTimeout(() => { msgOverride = null; refreshUI(); }, 1800); refreshUI(); }
  function refreshUI() {
    if (!G) return;
    // players
    $('plist').innerHTML = G.players.map((p, i) => {
      const list = G.pieces[i], home = list.filter(x => x.at === 'H').length, wait = list.filter(x => x.at === 'S').length;
      const pcs = '★'.repeat(home) + '●'.repeat(list.length - home - wait) + '○'.repeat(wait);
      const sub = p.gone ? tr('yt.away') : p.cpu && !p.gone ? tr('yt.cpu') : (i === mySeat ? tr('yt.you').replace(/[()\s]/g, '') : '');
      return `<li class="${i === G.turn && G.phase !== 'over' ? 'turn' : ''}${p.gone ? ' gone' : ''}"><span class="dot" style="background:${p.color}"></span>
        ${p.sprite ? `<img src="${esc(p.sprite)}" alt="">` : ''}<span class="nm">${esc(nameOf(p))}<small>${esc(sub)}</small></span>
        <span class="pcs" style="color:${p.color}" title="${esc(tr('yt.homeN', { n: home, t: list.length }))}">${pcs}</span></li>`;
    }).join('');
    // message
    const mine = isMyTurn(), busy = performance.now() < busyUntil;
    let m;
    if (msgOverride) m = msgOverride;
    else if (G.phase === 'over') m = G.winner === mySeat ? tr('yt.youWon') : tr('yt.won', { name: esc(nameOf(G.players[G.winner])) });
    else if (!mine) m = tr('yt.theirTurn', { name: esc(nameOf(G.players[G.turn])) });
    else if (G.phase === 'throw') {
      const lastV = G.rolls.length ? G.rolls[G.rolls.length - 1] : null;
      m = lastV === 4 || lastV === 5 ? tr('yt.again1', { roll: esc(rollName(lastV)) }) : G.bonus > 0 ? tr('yt.caught') : tr('yt.yourTurn');
    } else {
      const v = selectedRoll();
      m = v < 0 ? tr('yt.pickBack') : tr('yt.pickPiece', { roll: `${EMO[v]} ${esc(rollName(v))}`, n: v });
    }
    if (timerLeft != null && mine && timerLeft <= 10) m += `<br><small class="hint">⏱ ${tr('yt.hurry', { s: timerLeft })}</small>`;
    $('msg').innerHTML = m;
    // throw button
    const canThrow = mine && G.phase === 'throw' && !busy;
    $('throwBtn').disabled = !canThrow;
    $('throwBtn').classList.toggle('go', canThrow);
    // throws waiting to be used
    const opts = mine ? Y.options(G) : [];
    const usable = new Set(opts.map(o => o.v)), sel = selectedRoll();
    $('rolls').innerHTML = (G.rolls || []).map((v, i) =>
      `<button class="btn ghost${mine && v === sel ? ' on' : ''}${mine && G.phase === 'move' && !usable.has(v) ? ' bad' : ''}" type="button" data-v="${v}" ${mine && G.phase === 'move' ? '' : 'disabled'}>${EMO[v]} ${esc(rollName(v))}</button>`).join('');
    $('rolls').querySelectorAll('button').forEach(b => { b.onclick = () => { selV = +b.dataset.v; refreshUI(); }; });
    // new piece button
    const startOpt = mine && G.phase === 'move' && opts.find(o => o.from === 'S' && o.v === sel);
    $('newBtn').hidden = !startOpt;
    $('newBtn').disabled = busy;
    maybeAuto();
  }

  // ---------- first-time helper: a bouncing 👆 shows what to press (until you did it 3 times) ----------
  const TUT_KEY = 'valp_yut_tut';
  let tut = { t: 0, m: 0 };
  try { Object.assign(tut, JSON.parse(localStorage.getItem(TUT_KEY) || '{}')); } catch (e) { /* ignore */ }
  const tutDone = k => tut[k] >= 3;
  function tutCount(k) { tut[k] = (tut[k] || 0) + 1; try { localStorage.setItem(TUT_KEY, JSON.stringify(tut)); } catch (e) { /* ignore */ } }
  const hand = document.createElement('div');
  hand.id = 'tutHand'; hand.textContent = '👆'; hand.hidden = true;
  document.body.appendChild(hand);
  function placeHand(now) {
    let target = null;
    if (G && isMyTurn() && mode !== 'menu' && now > busyUntil && $('menu').hidden && $('rules').hidden) {
      if (G.phase === 'throw' && !tutDone('t')) { const r = $('throwBtn').getBoundingClientRect(); target = [r.left + r.width * 0.72, r.top + r.height * 0.6]; }
      else if (G.phase === 'move' && !tutDone('m')) {
        const o = myOptions().filter(x => x.v === selectedRoll());
        const ob = o.find(x => x.from !== 'S');
        if (ob) { const c = cv.getBoundingClientRect(), [x, y] = pos(ob.from); target = [c.left + x, c.top + y + BS * 0.03]; }
        else if (o.length && !$('newBtn').hidden) { const r = $('newBtn').getBoundingClientRect(); target = [r.left + r.width * 0.72, r.top + r.height * 0.6]; }
      }
    }
    hand.hidden = !target;
    if (target) hand.style.transform = `translate(${target[0] - 14}px, ${target[1] + Math.abs(Math.sin(now / 220)) * 10}px)`;
  }

  // ---------- my actions ----------
  function doThrow() {
    if (!isMyTurn() || G.phase !== 'throw' || performance.now() < busyUntil) return;
    if (actx && actx.state === 'suspended') actx.resume();
    tutCount('t');
    act({ k: 'throw' });
  }
  function doMove(from) {
    if (!isMyTurn() || G.phase !== 'move' || performance.now() < busyUntil) return;
    const v = selectedRoll();
    if (!Y.options(G).some(o => o.v === v && o.from === from)) return;
    tutCount('m');
    act({ k: 'move', v, from });
  }
  $('throwBtn').onclick = doThrow;
  $('stickBox').onclick = doThrow;
  $('newBtn').onclick = () => doMove('S');
  addEventListener('keydown', e => {
    if (!G || mode === 'menu') return;
    if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); doThrow(); }
    const n = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Digit5: 4, Digit6: 5 }[e.code];
    if (n != null && G.rolls[n] != null) { selV = G.rolls[n]; refreshUI(); }
    if (e.code === 'KeyN') doMove('S');
  });
  // tap on the board: a glowing piece, or the spot where it would land
  cv.addEventListener('pointerdown', e => {
    const opts = myOptions();
    if (!opts.length) return;
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const v = selectedRoll(), list = opts.filter(o => o.v === v);
    let best = null, bd = BS * 0.075;
    for (const o of list) {
      const spots = [o.to === 'H' ? 'o0' : o.to];
      if (o.from !== 'S') spots.push(o.from);
      for (const s of spots) {
        const [px, py] = pos(s), d = Math.hypot(px - x, py - y) - (s === o.from ? 6 : 0);   // the piece itself wins a tie
        if (d < bd) { bd = d; best = o; }
      }
    }
    if (best) doMove(best.from);
  });

  // only one possible move: do it by itself (little kids do not need to think)
  let autoTimer = null, resendTimer = null;
  function maybeAuto() {
    clearTimeout(autoTimer);
    if (!isMyTurn() || G.phase !== 'move') return;
    const opts = Y.options(G);
    const kinds = new Set(opts.map(o => o.v + '|' + o.from));
    if (kinds.size !== 1) return;
    const wait = Math.max(0, busyUntil - performance.now()) + 900;
    autoTimer = setTimeout(() => { if (isMyTurn() && G.phase === 'move') { const o = Y.options(G)[0]; if (o) { selV = o.v; doMove(o.from); } } }, wait);
  }

  // an action by me: solo / host play it at once, a guest sends it to the host
  function act(a) {
    if (mode === 'guest') {
      if (!net) return;
      const seq = G.seq, msg = { ...a, seq };
      net.send('act', msg, [hostName]);
      busyUntil = performance.now() + 400;
      // nothing came back? send it once more, then ask for the whole state again
      clearTimeout(resendTimer);
      resendTimer = setTimeout(() => {
        if (mode !== 'guest' || !net || !G || G.seq !== seq) return;
        net.send('act', msg, [hostName]);
        resendTimer = setTimeout(() => { if (mode === 'guest' && net && G && G.seq === seq) net.send('need', {}, [hostName]); }, 2500);
      }, 2500);
      return;
    }
    hostAct(mySeat, a);
  }
  // the owner of the game runs every action here (mine, a guest's, the computer's)
  function hostAct(seat, a) {
    if (!G || G.phase === 'over' || G.turn !== seat) return false;
    let ok = false;
    if (a.k === 'throw') ok = !!Y.throwSticks(G);
    else if (a.k === 'move') {
      const r = G.rolls.indexOf(+a.v);
      ok = r >= 0 && Y.move(G, r, String(a.from));
    }
    if (!ok) return false;
    turnStart = Date.now();
    if (G.phase === 'over') recordWin();
    apply(G);
    push();
    return true;
  }
  function recordWin() {
    if (G.winner === mySeat) { try { localStorage.setItem('valp_best_yut', String((+localStorage.getItem('valp_best_yut') || 0) + 1)); } catch (e) { /* ignore */ } }
  }

  // ---------- the computer players (solo + host only) ----------
  let nextCpuAt = 0, turnStart = Date.now(), timerLeft = null;
  const TURN_LIMIT = 30;     // online: a person who does nothing for 30 s gets one move made for them
  function cpuTick() {
    if (!G || G.phase === 'over' || (mode !== 'solo' && mode !== 'host')) { timerLeft = null; return; }
    const now = performance.now();
    const p = G.players[G.turn];
    const isCpu = !!p.cpu || p.gone;
    if (!isCpu) {
      if (mode === 'host') {
        const left = TURN_LIMIT - Math.floor((Date.now() - turnStart) / 1000);
        if (G.turn === mySeat) { if (left !== timerLeft) { timerLeft = left; refreshUI(); } } else timerLeft = null;
        if (left <= 0) robot(G.turn, p.cpu || 'normal');
      }
      return;
    }
    timerLeft = null;
    if (now < busyUntil + 150 || now < nextCpuAt) return;
    robot(G.turn, p.cpu || 'normal');
  }
  function robot(seat, style) {
    const now = performance.now();
    if (G.phase === 'throw') { hostAct(seat, { k: 'throw' }); nextCpuAt = now + 900; }
    else if (G.phase === 'move') {
      const o = Y.cpuPick(G, style);
      if (o) hostAct(seat, { k: 'move', v: o.v, from: o.from }); else { Y.pass(G); apply(G); push(); }
      nextCpuAt = now + 700;
    }
  }
  setInterval(cpuTick, 120);
  // guests: show the turn timer of their own turn too (from the host's clock, roughly)
  setInterval(() => {
    if (mode !== 'guest' || !G || G.phase === 'over' || G.turn !== mySeat) { if (mode === 'guest') timerLeft = null; return; }
    const left = TURN_LIMIT - Math.floor((Date.now() - turnStart) / 1000);
    if (left !== timerLeft) { timerLeft = left; refreshUI(); }
  }, 500);

  // ---------- start / end ----------
  function newGameFor(players) {
    const g = Y.newGame({ players, pieces: OPT.pieces, backdo: OPT.backdo });
    g.players.forEach((p, i) => { p.key = players[i].key || null; });
    g.turn = Math.floor(Math.random() * players.length);
    g.id = Math.random().toString(36).slice(2, 8);
    mySeat = g.players.findIndex(p => p.name === me.game_name && !p.cpu);
    shownSeq = -1; selV = null; anim = null; banner = null; stickAnim = null; toss = null; turnStart = Date.now(); nextCpuAt = performance.now() + 1200;
    fx.clear();
    apply(g);
    push();
  }
  function firstRules() {
    try { if (!localStorage.getItem('valp_yut_seen')) { localStorage.setItem('valp_yut_seen', '1'); setTimeout(openRules, 300); } } catch (e) { /* ignore */ }
  }
  function startSolo() {
    mode = 'solo';
    firstRules();
    const players = [{ name: me.game_name, sprite: MY_SPRITE }];
    for (let k = 0; players.length < OPT.players; k++) players.push({ ...CPUS[k] });
    show(null);
    newGameFor(players);
  }
  $('cpuStart').onclick = startSolo;

  function showResult() {
    if (!G || G.phase !== 'over') return;
    const won = G.winner === mySeat;
    $('resultText').textContent = won ? tr('yt.youWon') : tr('yt.won', { name: nameOf(G.players[G.winner]) });
    const order = G.players.map((p, i) => ({ p, i, home: G.pieces[i].filter(x => x.at === 'H').length }))
      .sort((a, b) => (b.i === G.winner) - (a.i === G.winner) || b.home - a.home);
    $('resultList').innerHTML = order.map((x, k) =>
      `<li>${VALP.sprite(x.p.sprite, 40, '')}<span>${k + 1}. ${esc(nameOf(x.p))}${x.i === mySeat ? esc(tr('yt.you')) : ''}<br><i class="hint">${esc(tr('yt.homeN', { n: x.home, t: G.nPieces }))}</i></span>${x.i === G.winner ? '🏆' : ''}</li>`).join('');
    $('againBtn').hidden = mode === 'guest';
    show('result');
    if (won) { SND.win(); fx.flash('#ffd166', 0.3, 0.4); for (let k = 0; k < 5; k++) setTimeout(() => fx.sparks(Math.random() * BS, Math.random() * BS * 0.6, { n: 24, colors: ['#ff6b6b', '#ffd166', '#69db7c', '#4dabf7'], speed: 280 }), k * 220); }
    winsNote();
  }
  $('againBtn').onclick = () => {
    if (mode === 'solo') startSolo();
    else if (mode === 'host' && G) { show(null); newGameFor(G.players.map(p => ({ name: p.name, sprite: p.sprite, cpu: p.cpu, key: p.key }))); }
  };
  function toMenu() {
    if (mode === 'host' || mode === 'guest') leaveRoom(true);
    mode = 'menu'; G = null; mySeat = -1; timerLeft = null; clearTimeout(autoTimer);
    show('menu'); winsNote(); optButtons();
    trackLobby(); renderLobby();
  }
  $('menuBtn').onclick = toMenu;
  $('leaveBtn').onclick = () => { if (!G || G.phase === 'over' || confirm(VALPTouch.tx('exitAsk'))) toMenu(); };
  VALPTouch.exitButton({
    ask: () => !!(G && G.phase !== 'over' && mode !== 'menu'),
    onExit: () => { if (mode === 'host' || mode === 'guest') leaveRoom(true); }
  });

  // ---------- online: the lobby ----------
  let lobby = null, lobbyReady = false, myRoomId = null, started = false;
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'host' && myRoomId && !started;
    lobby.track({ name: me.game_name, sprite: MY_SPRITE, room: open ? myRoomId : null, size: OPT.players, pieces: OPT.pieces,
                  count: open ? roomPeople().length || 1 : 0, busy: mode !== 'menu' }).catch(() => {});
  }
  function renderLobby() {
    if (!canOnline) { $('lobbyHint').textContent = tr('yt.loginOnline'); return; }
    if (!lobby) return;
    const list = Object.values(lobby.presenceState()).map(a => a[a.length - 1]).filter(x => x && x.name && x.name !== me.game_name);
    const seen = new Set(), ul = $('lobbyList');
    ul.innerHTML = '';
    let rooms = 0;
    list.sort((a, b) => (b.room ? 1 : 0) - (a.room ? 1 : 0)).forEach(x => {
      if (seen.has(x.name)) return; seen.add(x.name);
      const li = document.createElement('li');
      const note = x.room ? tr('yt.seats', { n: Math.max(1, x.count || 1), size: x.size || 4 }) : tr(x.busy ? 'yt.playing' : 'yt.looking');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.room ? tr('yt.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(note)}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('yt.join');
        b.disabled = mode !== 'menu' || (x.count || 1) >= (x.size || 4);
        b.onclick = () => startOnline('guest', x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = tr(rooms ? 'yt.openRooms' : (seen.size ? 'yt.noRooms' : 'yt.nobody'));
  }
  function setupLobby() {
    if (!canOnline) { renderLobby(); return; }
    lobby = sb.channel('yut-lobby', { config: { presence: { key: me.game_name } } });
    lobby.on('presence', { event: 'sync' }, renderLobby)
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('yt.offline');
      });
  }
  const newRoomId = () => Math.random().toString(36).slice(2, 10);
  $('createRoom').onclick = () => {
    if (!canOnline) { location.href = 'login.html'; return; }
    if (mode === 'menu') startOnline('host', newRoomId(), me.game_name);
  };
  $('waitCancel').onclick = toMenu;

  // ---------- online: a room ----------
  let room = null, net = null, hostName = null, joinedAt = 0, sawHost = false, connectTimer = null, startTimer = null;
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
    if (started) return;
    $('waitList').innerHTML = people.slice(0, OPT.players).map(x =>
      `<li>${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.name)}${x.name === me.game_name ? esc(tr('yt.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(tr('yt.host')) : ''}</i></span></li>`).join('')
      + Array.from({ length: Math.max(0, OPT.players - people.length) }, (_, k) => `<li><span>🤖 ${esc(tr('cpu.' + CPUS[k].key))}</span></li>`).join('');
    $('waitOpts').textContent = mode === 'host' ? tr('yt.optsNote', { pieces: OPT.pieces, bd: tr(OPT.backdo ? 'yt.on' : 'yt.off') }) : '';
    if (mode === 'host') { trackLobby(); if (people.length >= OPT.players) hostBegin(); }
    else if (mode === 'guest') {
      if (sawHost && !people.some(x => x.name === hostName)) backToMenu(tr('yt.closed'));
      else if (sawHost) $('waitText').textContent = tr('yt.inRoom', { name: hostName });
    }
  }
  function backToMenu(msg) { toMenu(); if (msg) $('lobbyHint').textContent = msg; }
  function push() {
    if (mode !== 'host' || !net || !G) return;
    const to = G.players.filter((p, i) => !p.cpu && !p.gone && i !== mySeat).map(p => p.name);
    if (to.length) net.send('state', { g: G, ts: turnStart }, to);
  }
  function startOnline(role, roomId, host) {
    mode = role; started = false; sawHost = false; G = null;
    hostName = host; myRoomId = role === 'host' ? roomId : null;
    joinedAt = Date.now();
    $('waitStart').hidden = role !== 'host';
    $('waitList').innerHTML = '';
    $('waitText').textContent = role === 'host' ? tr('yt.open') : tr('yt.joining', { name: host });
    show('wait');
    room = sb.channel('yut-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    net = VALPNet.attach(r, { me: me.game_name, host: hostName });
    net.on('state', m => {
      if (r !== room || mode !== 'guest' || !m || !m.g || !Array.isArray(m.g.players)) return;
      if (!started) beginGuest();
      if (G && m.g.id === G.id && m.g.seq < G.seq) return;
      if (!G || m.g.id !== G.id) { shownSeq = -1; selV = null; anim = null; }
      mySeat = m.g.players.findIndex(p => p.name === me.game_name && !p.cpu);
      if (!G || G.turn !== m.g.turn) turnStart = Date.now();
      if (m.g.phase !== 'over') show(null);
      apply(m.g);
    });
    net.on('act', (m, from) => {
      if (r !== room || mode !== 'host' || !G || !m) return;
      const i = G.players.findIndex(p => p.name === from && !p.cpu);
      if (i < 0 || G.players[i].gone) return;
      if (m.seq != null && m.seq !== G.seq) { push(); return; }        // an old or repeated tap: just resend the state
      if (!hostAct(i, { k: String(m.k), v: m.v, from: m.from })) push();
    });
    net.on('need', () => { if (r === room && mode === 'host') push(); });

    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('presence', { event: 'leave' }, ({ key }) => {
        if (r !== room || !started) return;
        if (!Object.keys(r.presenceState()).includes(key)) playerLeft(key);
      })
      .on('broadcast', { event: 'start' }, ({ payload }) => {
        if (r !== room || mode !== 'guest' || started || !payload || !Array.isArray(payload.seats)) return;
        if (!payload.seats.includes(me.game_name)) backToMenu(tr('yt.full'));
      })
      .on('broadcast', { event: 'bye' }, ({ payload }) => { if (r === room && started) playerLeft(payload && payload.n); })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: me.game_name, sprite: MY_SPRITE, t: joinedAt }); net.ready(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('yt.cantConnect'));
      });
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (!started && mode === 'guest' && !sawHost) backToMenu(tr('yt.cantJoin')); }, 12000);
  }
  function hostBegin() {
    if (started || mode !== 'host' || !room) return;
    started = true; clearTimeout(connectTimer);
    const people = roomPeople().slice(0, OPT.players);
    if (!people.some(p => p.name === me.game_name)) people.unshift({ name: me.game_name, sprite: MY_SPRITE });
    const players = people.map(p => ({ name: p.name, sprite: p.sprite || MY_SPRITE }));
    for (let k = 0; players.length < OPT.players; k++) players.push({ ...CPUS[k] });
    const seats = players.map(p => p.name);
    show(null);
    newGameFor(players);
    trackLobby();
    const tell = () => { if (room && mode === 'host') { room.send({ type: 'broadcast', event: 'start', payload: { seats } }).catch(() => {}); push(); } };
    tell();
    let n = 0;
    clearInterval(startTimer);
    startTimer = setInterval(() => { if (++n > 5 || !room) clearInterval(startTimer); else tell(); }, 1000);
  }
  $('waitStart').onclick = hostBegin;
  function beginGuest() { started = true; clearTimeout(connectTimer); show(null); trackLobby(); firstRules(); }
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer);
    if (!room) return;
    const r = room; room = null;
    if (net) { net.close(); net = null; }
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { n: me.game_name } }).catch(() => {});
    setTimeout(() => sb.removeChannel(r), 300);
  }
  // someone left: the computer plays their pieces; if the room owner leaves, the game ends
  function playerLeft(name) {
    if (!name) return;
    if (mode === 'guest') {
      if (name === hostName && !(G && G.phase === 'over')) {
        leaveRoom(false);
        $('resultText').textContent = tr('yt.hostLeft'); $('resultList').innerHTML = ''; $('againBtn').hidden = true; show('result');
      }
      return;
    }
    if (mode !== 'host' || !G) return;
    const i = G.players.findIndex(p => p.name === name && !p.cpu);
    if (i < 0 || i === mySeat) return;
    G.players[i].gone = true;
    refreshUI(); push();
  }
  function netLabel() {
    if (!net || !started || !G) { $('netLabel').textContent = ''; return; }
    const names = mode === 'host' ? G.players.filter((p, i) => !p.cpu && !p.gone && i !== mySeat).map(p => p.name) : [hostName];
    $('netLabel').textContent = names.map(n => `${tr(net.isDirect(n) ? 'yt.direct' : 'yt.server')} · ${n}`).join('  ');
  }
  setInterval(netLabel, 2000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || !net || !started) return;
    if (mode === 'guest') net.send('need', {}, [hostName]);
    else if (mode === 'host') push();
  });

  // ---------- main loop ----------
  let lastT = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
    fx.update(dt);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.save();
    fx.camera(ctx, BS, BS);
    drawBoard(now);
    fx.drawWorld(ctx);
    ctx.restore();
    drawToss(now);
    drawBanner(now);
    fx.drawScreen(ctx, BS, BS);
    drawSticks(now);
    placeHand(now);
    // the throw button wakes up again when the animation ends
    if (G && isMyTurn()) {
      const busy = now < busyUntil;
      if (busy !== lastBusy) { lastBusy = busy; refreshUI(); }
    }
    requestAnimationFrame(frame);
  }
  let lastBusy = false;
  // a quiet board behind the menu
  G = Y.newGame({ players: [{ name: me.game_name, sprite: MY_SPRITE }, { ...CPUS[0] }], pieces: OPT.pieces, backdo: OPT.backdo });
  G.players[1].key = CPUS[0].key; mySeat = 0;
  refreshUI();
  requestAnimationFrame(frame);
  VALPLang.onChange(() => { optButtons(); winsNote(); if (mode === 'menu') renderLobby(); refreshUI(); });
  if (!TEST || params.get('online')) setupLobby(); else $('lobbyHint').textContent = '';
  if (TEST) window.__yutDbg = () => ({ mode, G, mySeat, Y, doMove, sel: selectedRoll() });
  if (params.get('autostart')) { OPT.players = +params.get('autostart') || 2; startSolo(); }
})();
