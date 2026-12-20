// VALP Bingo Night (bingo.html).
//   The host (any signed-in member) opens a room and draws numbers 1-75. Everyone else joins from the list and gets
//   their own 5x5 card, which checks itself as the numbers come.
//
//   Nobody can swap cards: a card is made from (room, round, player name), so the host's browser makes the very same
//   card for every player and checks the BINGOs itself. Players never need to send anything.
//
//   Channels (Supabase realtime, broadcast + presence, no database):
//     'bingo-lobby'          presence: who is here, and which bingo rooms are open
//     'bingo-room-<id>'      presence: the players in the room
//                            'st'  host -> all : the whole game (numbers drawn, winners). Sent once per draw, and when someone joins.
//   So a full 75-ball game is about 75 small messages in total, whatever the number of players.
//
//                            'kick' host -> one player : leave this room (the host tapped ✕, or the room is locked)
//   Room ids are 4-letter codes (js/party.js): players can type the code or open an invite link bingo.html?room=CODE.
//
//   Practice mode (the computer draws) works without any connection. Best = fewest balls to one line ('valp_best_bingo').
VALPLang.add({
  en: {
    'bg.exit': '✕ Town', 'bg.title': '🔢 VALP Bingo Night',
    'bg.intro': 'Bingo for events! The <b>host</b> draws the numbers and everyone gets their own card. <b>Cards check themselves</b>, and the first to finish the goal wins.',
    'bg.openTitle': 'Bingo rooms open now', 'bg.connecting': 'Connecting...', 'bg.noRooms': 'No bingo room is open right now. When the host opens one, it shows up here.',
    'bg.offline': 'Cannot reach the server. You can still practice alone.',
    'bg.hostTitle': '🎤 Host a bingo night', 'bg.hostNote': 'For Harry and R4s: open a room, wait for everyone, then draw the numbers.',
    'bg.hostGuest': 'Guests can play. Sign in as a member to host a bingo room.',
    'bg.hostBtn': '🎤 Open a bingo room', 'bg.soloTitle': 'Try it alone', 'bg.soloBtn': '▶ Practice (the computer draws)',
    'bg.best': 'Your fastest practice bingo: {n} balls', 'bg.back': 'Back to town', 'bg.arcade': '🕹 Arcade',
    'bg.roomOf': "{name}'s bingo", 'bg.roomInfo': '{n} players · {state}', 'bg.rWait': 'waiting', 'bg.rPlay': 'playing',
    'bg.join': 'Join', 'bg.waiting': 'Waiting for the host to start...', 'bg.hostWait': 'Players are joining. Start when everyone is in!',
    'bg.goalQ': 'To win you need:', 'bg.winQ': 'How many winners (prizes):', 'bg.autoQ': 'Draw numbers:',
    'bg.g1': '1 line', 'bg.g2': '2 lines', 'bg.g3': '3 lines', 'bg.g12': 'Full card',
    'bg.manual': 'By hand', 'bg.everyS': 'Every {n}s',
    'bg.players': 'Players in the room: {n}', 'bg.start': '▶ Start bingo', 'bg.leave': 'Leave', 'bg.host': '🎤 Host', 'bg.you': ' (you)',
    'bg.goal': 'Goal: <b>{g}</b> · {w} winner(s)', 'bg.count': 'Ball {n} / 75', 'bg.draw': '🎱 Draw a number',
    'bg.autoOn': '⏸ Auto {n}s', 'bg.autoOff': '▶ Auto', 'bg.endNow': 'End', 'bg.winners': '🏆 Winners', 'bg.noWin': 'No winner yet.',
    'bg.hostPlayers': '👥 Players: {n}', 'bg.hostTip': "Read each number out loud. Players' cards check themselves, and the host's screen checks every BINGO.",
    'bg.left': '{n} to go', 'bg.oneLeft': '🔥 1 to go!', 'bg.won': '🏆 BINGO',
    'bg.stLeft': '{n} more to go', 'bg.stOne': '🔥 Just one more number!', 'bg.stWin': '🎉 BINGO! You are winner #{p}!',
    'bg.stWinSolo': '🎉 BINGO in {n} balls!', 'bg.stWait': 'Get ready! The host is about to draw.', 'bg.stFull': 'All 75 numbers are out!',
    'bg.finalTitle': '🎉 Bingo results', 'bg.finalMe': 'You: winner #{p} 🎉', 'bg.finalNot': 'No bingo this time. Next round!',
    'bg.finalSolo': 'BINGO in {n} balls!', 'bg.newBest': '🎉 New best!', 'bg.place': '#{p}', 'bg.ballN': 'ball {n}',
    'bg.again': 'Play again', 'bg.menu': 'Menu',
    'bg.hostLeft': 'The host left, so the bingo ended.', 'bg.full': 'Could not join that bingo room.', 'bg.speak': '{l}, {n}', 'bg.someoneWon': '{name} got BINGO!'
  },
  ko: {
    'bg.exit': '✕ 마을', 'bg.title': '🔢 발프 빙고 나이트',
    'bg.intro': '행사용 빙고예요! <b>방장</b>이 번호를 뽑으면 모두 자기 빙고판을 받아요. <b>판은 자동으로 체크</b>되고, 목표를 먼저 채운 사람이 이겨요.',
    'bg.openTitle': '지금 열린 빙고', 'bg.connecting': '연결 중...', 'bg.noRooms': '아직 열린 빙고가 없어요. 방장이 방을 열면 여기에 나타나요.',
    'bg.offline': '서버에 연결할 수 없어요. 혼자 연습은 할 수 있어요.',
    'bg.hostTitle': '🎤 빙고 열기 (방장)', 'bg.hostNote': 'Harry와 R4용이에요. 방을 열고, 모두 들어오면 번호를 뽑으세요.',
    'bg.hostGuest': '손님도 참가할 수 있어요. 방을 열려면 멤버로 로그인하세요.',
    'bg.hostBtn': '🎤 빙고 방 열기', 'bg.soloTitle': '혼자 해 보기', 'bg.soloBtn': '▶ 연습하기 (컴퓨터가 뽑아요)',
    'bg.best': '내 연습 최고 기록: {n}개 만에 빙고', 'bg.back': '마을로 돌아가기', 'bg.arcade': '🕹 오락실',
    'bg.roomOf': '{name}의 빙고', 'bg.roomInfo': '{n}명 · {state}', 'bg.rWait': '대기 중', 'bg.rPlay': '진행 중',
    'bg.join': '참가', 'bg.waiting': '방장이 시작하기를 기다리는 중...', 'bg.hostWait': '참가자가 들어오고 있어요. 다 모이면 시작하세요!',
    'bg.goalQ': '이기는 조건:', 'bg.winQ': '당첨자 수 (상품 개수):', 'bg.autoQ': '번호 뽑기:',
    'bg.g1': '1줄', 'bg.g2': '2줄', 'bg.g3': '3줄', 'bg.g12': '판 전체',
    'bg.manual': '직접 누르기', 'bg.everyS': '{n}초마다 자동',
    'bg.players': '들어온 사람: {n}명', 'bg.start': '▶ 빙고 시작', 'bg.leave': '나가기', 'bg.host': '🎤 방장', 'bg.you': ' (나)',
    'bg.goal': '목표: <b>{g}</b> · 당첨 {w}명', 'bg.count': '{n}번째 공 / 75', 'bg.draw': '🎱 번호 뽑기',
    'bg.autoOn': '⏸ 자동 {n}초', 'bg.autoOff': '▶ 자동', 'bg.endNow': '끝내기', 'bg.winners': '🏆 당첨자', 'bg.noWin': '아직 당첨자가 없어요.',
    'bg.hostPlayers': '👥 참가자: {n}명', 'bg.hostTip': '번호를 소리 내어 불러 주세요. 참가자 판은 자동으로 체크되고, 빙고는 방장 화면이 직접 확인해요.',
    'bg.left': '{n}개 남음', 'bg.oneLeft': '🔥 1개 남음!', 'bg.won': '🏆 빙고',
    'bg.stLeft': '빙고까지 {n}개 남았어요', 'bg.stOne': '🔥 한 개만 더 나오면 빙고!', 'bg.stWin': '🎉 빙고! {p}등 당첨!',
    'bg.stWinSolo': '🎉 {n}개 만에 빙고!', 'bg.stWait': '준비하세요! 곧 방장이 번호를 뽑아요.', 'bg.stFull': '75개 번호가 모두 나왔어요!',
    'bg.finalTitle': '🎉 빙고 결과', 'bg.finalMe': '나: {p}등 당첨 🎉', 'bg.finalNot': '이번엔 아쉽게 꽝! 다음 판에 도전!',
    'bg.finalSolo': '{n}개 만에 빙고!', 'bg.newBest': '🎉 최고 기록!', 'bg.place': '{p}등', 'bg.ballN': '{n}번째 공',
    'bg.again': '다시 하기', 'bg.menu': '메뉴',
    'bg.hostLeft': '방장이 나가서 빙고가 끝났어요.', 'bg.full': '그 빙고 방에 들어갈 수 없어요.', 'bg.speak': '{l}, {n}', 'bg.someoneWon': '{name}님 빙고!'
  },
  // Tiếng Việt (no vi text = English)
  vi: {
    'bg.exit': '✕ Thị trấn', 'bg.title': '🔢 Đêm Bingo VALP', 'bg.intro': 'Bingo cho sự kiện! <b>Người dẫn</b> quay số và mỗi người có một tấm thẻ riêng. <b>Thẻ tự đánh dấu</b>, ai hoàn thành mục tiêu trước sẽ thắng.',
    'bg.openTitle': 'Phòng bingo đang mở', 'bg.connecting': 'Đang kết nối...', 'bg.noRooms': 'Hiện chưa có phòng bingo nào mở. Khi người dẫn mở phòng, nó sẽ hiện ở đây.',
    'bg.offline': 'Không kết nối được máy chủ. Bạn vẫn có thể luyện tập một mình.', 'bg.hostTitle': '🎤 Dẫn đêm bingo',
    'bg.hostNote': 'Dành cho Harry và R4: mở phòng, chờ mọi người, rồi quay số.', 'bg.hostGuest': 'Khách có thể chơi. Đăng nhập thành viên để mở phòng bingo.',
    'bg.hostBtn': '🎤 Mở phòng bingo', 'bg.soloTitle': 'Chơi thử một mình', 'bg.soloBtn': '▶ Luyện tập (máy quay số)',
    'bg.best': 'Bingo luyện tập nhanh nhất: {n} số', 'bg.back': 'Về thị trấn', 'bg.arcade': '🕹 Khu trò chơi', 'bg.roomOf': 'Bingo của {name}',
    'bg.roomInfo': '{n} người · {state}', 'bg.rWait': 'đang chờ', 'bg.rPlay': 'đang chơi', 'bg.join': 'Vào', 'bg.waiting': 'Đang chờ người dẫn bắt đầu...',
    'bg.hostWait': 'Mọi người đang vào phòng. Bắt đầu khi đủ người nhé!', 'bg.goalQ': 'Để thắng cần:', 'bg.winQ': 'Số người thắng (giải thưởng):',
    'bg.autoQ': 'Quay số:', 'bg.g1': '1 hàng', 'bg.g2': '2 hàng', 'bg.g3': '3 hàng', 'bg.g12': 'Kín cả thẻ', 'bg.manual': 'Bằng tay',
    'bg.everyS': 'Mỗi {n}s', 'bg.players': 'Người trong phòng: {n}', 'bg.start': '▶ Bắt đầu bingo', 'bg.leave': 'Rời đi',
    'bg.host': '🎤 Người dẫn', 'bg.you': ' (bạn)', 'bg.goal': 'Mục tiêu: <b>{g}</b> · {w} người thắng', 'bg.count': 'Số {n} / 75',
    'bg.draw': '🎱 Quay một số', 'bg.autoOn': '⏸ Tự động {n}s', 'bg.autoOff': '▶ Tự động', 'bg.endNow': 'Kết thúc', 'bg.winners': '🏆 Người thắng',
    'bg.noWin': 'Chưa có ai thắng.', 'bg.hostPlayers': '👥 Người chơi: {n}', 'bg.hostTip': 'Đọc to từng số. Thẻ của người chơi tự đánh dấu, và màn hình người dẫn tự kiểm tra mọi BINGO.',
    'bg.left': 'còn {n}', 'bg.oneLeft': '🔥 còn 1!', 'bg.won': '🏆 BINGO', 'bg.stLeft': 'Còn {n} số nữa', 'bg.stOne': '🔥 Chỉ còn một số nữa!',
    'bg.stWin': '🎉 BINGO! Bạn là người thắng thứ {p}!', 'bg.stWinSolo': '🎉 BINGO sau {n} số!', 'bg.stWait': 'Sẵn sàng! Người dẫn sắp quay số.',
    'bg.stFull': 'Đã ra hết 75 số!', 'bg.finalTitle': '🎉 Kết quả bingo', 'bg.finalMe': 'Bạn: người thắng thứ {p} 🎉',
    'bg.finalNot': 'Lần này chưa bingo. Vòng sau nhé!', 'bg.finalSolo': 'BINGO sau {n} số!', 'bg.newBest': '🎉 Kỷ lục mới!',
    'bg.place': '#{p}', 'bg.ballN': 'số {n}', 'bg.again': 'Chơi lại', 'bg.menu': 'Menu', 'bg.hostLeft': 'Người dẫn đã rời đi nên bingo kết thúc.',
    'bg.full': 'Không vào được phòng bingo đó.', 'bg.speak': '{l}, {n}', 'bg.someoneWon': '{name} đã BINGO!'
  }
});

(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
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
  const BEST_KEY = 'valp_best_bingo';
  const LETTERS = ['B', 'I', 'N', 'G', 'O'];
  const GOALS = [1, 2, 3, 12];          // lines needed; 12 = every line = the full card
  const WINS = [1, 3, 5];
  const AUTOS = [0, 5, 8, 12];          // seconds between automatic draws (0 = by hand)
  const sb = VALP.sb;
  const GAME = 'bingo', KIT = VALPParty.sfx(() => soundOn);
  const colOf = n => Math.floor((n - 1) / 15);
  const letterOf = n => LETTERS[colOf(n)];

  // ---------- the card maths ----------
  // a number from a text (same text -> same number on every phone)
  function hash(str) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    return h1 >>> 0;
  }
  function rng(seed) {    // mulberry32
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  // 5x5 card, index = row*5 + col; column B has 1-15, I 16-30 ... O 61-75; the middle (12) is free (0)
  function makeCard(seedText) {
    const r = rng(hash(seedText)), card = new Array(25);
    for (let c = 0; c < 5; c++) {
      const pool = Array.from({ length: 15 }, (_, k) => c * 15 + k + 1);
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      for (let row = 0; row < 5; row++) card[row * 5 + c] = pool[row];
    }
    card[12] = 0;
    return card;
  }
  const cardFor = (roomId, round, name) => makeCard(`valp-bingo|${roomId}|${round}|${String(name).toLowerCase()}`);
  const LINES = [];
  for (let i = 0; i < 5; i++) { LINES.push([0, 1, 2, 3, 4].map(k => i * 5 + k)); LINES.push([0, 1, 2, 3, 4].map(k => k * 5 + i)); }
  LINES.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
  const LINE_MASK = LINES.map(l => l.reduce((m, i) => m | (1 << i), 0));
  const bits = m => { let n = 0; while (m) { m &= m - 1; n++; } return n; };
  // every way to pick k lines, as the cells they cover together
  const COMBOS = {};
  for (const k of GOALS) {
    COMBOS[k] = [];
    for (let s = 1; s < 4096; s++) if (bits(s) === k) {
      let m = 0; for (let i = 0; i < 12; i++) if (s & (1 << i)) m |= LINE_MASK[i];
      COMBOS[k].push(m);
    }
  }
  const hitMask = (card, drawnSet) => card.reduce((m, n, i) => (n === 0 || drawnSet.has(n)) ? m | (1 << i) : m, 0);
  // how many more numbers this card needs, which cells would finish it, and which lines are done
  function progress(card, drawnSet, goal) {
    const hit = hitMask(card, drawnSet);
    let left = 99, need = 0;
    for (const m of COMBOS[goal]) {
      const miss = m & ~hit, n = bits(miss);
      if (n < left) { left = n; need = miss; } else if (n === left) need |= miss;
    }
    let lineCells = 0, lines = 0;
    for (const m of LINE_MASK) if ((m & hit) === m) { lineCells |= m; lines++; }
    return { hit, left, need: left === 1 ? need : 0, lineCells, lines };
  }

  // ---------- sounds and voice ----------
  let soundOn = localStorage.getItem('valp_bingo_sound') !== 'off', actx = null;
  const soundLabel = () => { $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; };
  soundLabel();
  $('soundBtn').onclick = () => { soundOn = !soundOn; localStorage.setItem('valp_bingo_sound', soundOn ? 'on' : 'off'); soundLabel(); };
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
    ball: () => { KIT.whoosh(); setTimeout(KIT.ding, 230); },
    stamp: () => beep([[180, .05, 'sawtooth'], [660, .08]]),
    hot: () => beep([[880, .06], [880, .06]]),
    bingo: () => { KIT.good(); setTimeout(KIT.fanfare, 450); },
    other: () => KIT.good()
  };
  // the voice reads the numbers (default: on for the host, off for players so one room is not too noisy)
  const canSpeak = 'speechSynthesis' in window;
  let voiceOn = false;
  const voiceKey = () => 'valp_bingo_voice_' + (mode === 'host' ? 'host' : 'player');
  function setVoiceDefault() { const v = localStorage.getItem(voiceKey()); voiceOn = canSpeak && (v ? v === 'on' : mode === 'host'); voiceLabel(); }
  const voiceLabel = () => { $('voiceBtn').textContent = voiceOn ? '🗣' : '🤐'; $('voiceBtn').hidden = !canSpeak; };
  $('voiceBtn').onclick = () => { voiceOn = !voiceOn; localStorage.setItem(voiceKey(), voiceOn ? 'on' : 'off'); voiceLabel(); if (!voiceOn && canSpeak) speechSynthesis.cancel(); };
  function say(n) {
    if (!voiceOn || !canSpeak || !n) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(tr('bg.speak', { l: letterOf(n), n }));
      u.lang = VALPLang.get() === 'ko' ? 'ko-KR' : 'en-US'; u.rate = .9;
      speechSynthesis.speak(u);
    } catch (e) { /* no voice */ }
  }
  function confetti() {
    const em = ['🎉', '⭐', '🐸', '✨', '🎊', '🔢'];
    for (let k = 0; k < 30; k++) {
      const d = document.createElement('div'); d.className = 'confetti'; d.textContent = em[k % em.length];
      d.style.left = Math.random() * 100 + 'vw'; d.style.animationDuration = (1.8 + Math.random() * 1.8) + 's'; d.style.animationDelay = Math.random() * .6 + 's';
      document.body.appendChild(d); setTimeout(() => d.remove(), 4400);
    }
  }
  function banner() {
    const b = $('banner'); b.classList.remove('go'); void b.offsetWidth; b.classList.add('go');
  }

  // ---------- screens ----------
  const show = id => { ['menu', 'wait', 'play', 'final'].forEach(x => { $(x).hidden = x !== id; }); drawCodeUI(); };
  let mode = 'menu';          // menu | solo | host | player
  // what the game screen shows (the same shape for host, players and practice)
  let G = null;               // { id, round, goal, maxWin, drawn: [], winners: [[name, sprite, balls]], ph }
  let myCard = null, myKey = '', myLast = null;   // my card, which round it is for, and my last progress

  const goalName = g => tr('bg.g' + g);
  function updateBest() {
    const b = parseInt(localStorage.getItem(BEST_KEY), 10);
    $('bestLine').textContent = b ? tr('bg.best', { n: b }) : '';
  }

  function drawBall(roll) {
    const d = G ? G.drawn : [], last = d[d.length - 1], ball = $('ball');
    ball.className = 'ball' + (last ? ' c' + colOf(last) : ' empty');
    ball.innerHTML = last ? `<span class="l">${letterOf(last)}</span><span class="n">${last}</span>` : '<span class="l">?</span><span class="n">--</span>';
    if (roll && last) { void ball.offsetWidth; ball.classList.add('roll'); }
    $('recent').innerHTML = d.slice(-5, -1).reverse().map(n => `<div class="mini c${colOf(n)}">${n}</div>`).join('');
    $('countLine').textContent = tr('bg.count', { n: d.length });
    $('goalLine').innerHTML = G ? tr('bg.goal', { g: esc(goalName(G.goal)), w: G.maxWin }) : '';
  }
  function drawBoard() {
    const set = new Set(G ? G.drawn : []), last = G && G.drawn[G.drawn.length - 1];
    let h = '';
    for (let c = 0; c < 5; c++) {
      h += `<div class="h">${LETTERS[c]}</div>`;
      for (let k = 1; k <= 15; k++) { const n = c * 15 + k; h += `<div class="x c${c}${set.has(n) ? ' on' : ''}${n === last ? ' last' : ''}">${n}</div>`; }
    }
    $('board').innerHTML = h;
  }
  let toastWin = 0;
  function drawWinners() {
    const w = G ? G.winners : [];
    if (mode !== 'solo' && w.length > toastWin) {
      for (const x of w.slice(toastWin)) if (x[0] !== ME) VALPParty.toast('🎉 ' + tr('bg.someoneWon', { name: x[0] }), 'gold');
      if (w.slice(toastWin).some(x => x[0] !== ME)) KIT.good();
    }
    toastWin = w.length;
    $('winBox').hidden = mode === 'solo';
    $('winList').innerHTML = w.length ? winnerRows(w) : `<li class="hint">${esc(tr('bg.noWin'))}</li>`;
  }
  function winnerRows(w) {
    // winners who finished on the same ball share the place
    return w.map((x, i) => {
      const place = 1 + w.findIndex(y => y[2] === x[2]);
      return `<li class="${x[0] === ME ? 'me' : ''}"><b>${esc(tr('bg.place', { p: place }))}</b>${VALP.sprite(x[1], 30, x[0])}<span>${esc(x[0])}${x[0] === ME ? esc(tr('bg.you')) : ''}</span><i>${esc(tr('bg.ballN', { n: x[2] }))}</i></li>`;
    }).join('');
  }
  function drawCard(fresh) {
    if (mode === 'host' || !G) return;
    const key = G.id + '|' + G.round;
    if (myKey !== key) { myKey = key; myCard = cardFor(G.id, G.round, ME); myLast = null; fresh = new Set(); }
    const set = new Set(G.drawn), p = progress(myCard, set, G.goal);
    const box = $('card');
    if (!box.firstChild || box.dataset.key !== key) {
      box.dataset.key = key;
      box.innerHTML = LETTERS.map((l, c) => `<div class="hd c${c}">${l}</div>`).join('') +
        myCard.map((n, i) => `<div class="cell${n ? '' : ' free'}" data-i="${i}">${n || '⭐<br>FREE'}<span class="st"></span></div>`).join('');
    }
    box.querySelectorAll('.cell').forEach(el => {
      const i = +el.dataset.i, b = 1 << i;
      el.classList.toggle('hit', !!(p.hit & b));
      el.classList.toggle('line', !!(p.lineCells & b));
      el.classList.toggle('need', !!(p.need & b));
      el.classList.toggle('new', !!(fresh && fresh.has && fresh.has(myCard[i]) && myCard[i]));
    });
    // status line + sounds when something changed for me
    const st = $('status'); st.className = 'status';
    const myWin = G.winners.findIndex(x => x[0] === ME);
    if (mode === 'solo' && p.left === 0) { st.textContent = tr('bg.stWinSolo', { n: soloBalls || G.drawn.length }); st.classList.add('good'); }
    else if (myWin >= 0) { st.textContent = tr('bg.stWin', { p: 1 + G.winners.findIndex(y => y[2] === G.winners[myWin][2]) }); st.classList.add('good'); }
    else if (!G.drawn.length) st.textContent = tr('bg.stWait');
    else if (p.left === 0) { st.textContent = '🎉 BINGO!'; st.classList.add('good'); }
    else if (G.ph === 'full') st.textContent = tr('bg.stFull');
    else if (p.left === 1) { st.textContent = tr('bg.stOne'); st.classList.add('hot'); }
    else st.textContent = tr('bg.stLeft', { n: p.left });
    if (myLast && fresh && fresh.size) {
      const hitNew = [...fresh].some(n => myCard.includes(n));
      if (p.left === 0 && myLast.left > 0) { SND.bingo(); banner(); confetti(); }
      else if (p.left === 1 && myLast.left > 1) SND.hot();
      else if (hitNew) setTimeout(SND.stamp, 250);
    }
    myLast = p;
    return p;
  }
  const smallScreen = () => innerWidth < 760 || innerHeight < 520;
  function drawGame(fresh) {
    if (!G) return;
    show('play');
    const host = mode === 'host';
    $('hostBar').hidden = !host; $('hostPanel').hidden = !host; $('cardPanel').hidden = host;
    $('boardBox').hidden = !host && smallScreen();
    drawBall(fresh && fresh.size);
    drawBoard(); drawWinners(); drawCard(fresh);
    if (host) H.drawPanel();
  }
  addEventListener('resize', () => { if (!$('play').hidden) $('boardBox').hidden = mode !== 'host' && smallScreen(); });

  function showFinal() {
    stopTimers();
    show('final');
    const w = G ? G.winners : [];
    const mine = w.findIndex(x => x[0] === ME);
    if (mode === 'solo') {
      const best = parseInt(localStorage.getItem(BEST_KEY), 10) || 0;
      let line = esc(tr('bg.finalSolo', { n: soloBalls }));
      if (!best || soloBalls < best) { localStorage.setItem(BEST_KEY, soloBalls + ' / 75'); line += '<br>' + esc(tr('bg.newBest')); }
      $('finalMe').innerHTML = line; $('finalList').innerHTML = '';
      confetti(); updateBest();
    } else {
      $('finalMe').textContent = mode === 'host' ? '' : mine >= 0 ? tr('bg.finalMe', { p: 1 + w.findIndex(y => y[2] === w[mine][2]) }) : tr('bg.finalNot');
      $('finalList').innerHTML = w.length ? winnerRows(w) : `<li class="hint">${esc(tr('bg.noWin'))}</li>`;
      if (mine >= 0 || mode === 'host') confetti();
    }
    $('againBtn').hidden = mode === 'player';
    $('quickBtn').hidden = mode !== 'host';
    $('finalHint').hidden = mode !== 'player';
    $('finalList').querySelectorAll('li').forEach((li, i) => { li.classList.add('pt-in'); li.style.animationDelay = (0.25 + i * 0.18) + 's'; });
    SND.bingo();
  }

  // ---------- practice alone ----------
  let soloTimer = null, soloBalls = 0;
  function stopTimers() { clearInterval(soloTimer); soloTimer = null; H.stopAuto(); }
  function soloStart() {
    leaveRoom(); mode = 'solo'; setVoiceDefault();
    G = { id: 'solo' + Math.random().toString(36).slice(2, 8), round: 1, goal: 1, maxWin: 1, drawn: [], winners: [], ph: 'play', bag: shuffledBag() };
    soloBalls = 0; myKey = '';
    drawGame();
    soloTimer = setInterval(() => {
      if (mode !== 'solo' || !G) { clearInterval(soloTimer); return; }
      const n = G.bag.pop(); if (!n) { clearInterval(soloTimer); return; }
      G.drawn.push(n); SND.ball(); say(n);
      drawGame(new Set([n]));
      if (myLast && myLast.left === 0) { soloBalls = G.drawn.length; clearInterval(soloTimer); drawCard(); setTimeout(() => { if (mode === 'solo') showFinal(); }, 2600); }
    }, 1300);
  }
  function shuffledBag() {
    const a = Array.from({ length: 75 }, (_, k) => k + 1);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // ---------- lobby: who is hosting ----------
  let lobby = null, lobbyReady = false, myRoomId = null, lastTracked = '';
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const hosting = mode === 'host' && myRoomId;
    const info = { name: ME, sprite: MY_SPRITE, room: hosting ? myRoomId : null, n: hosting ? H.players().length : 0, ph: hosting ? H.ph : null, lock: hosting && H.locked ? 1 : 0 };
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
    if (mode === 'menu') $('lobbyHint').textContent = lobbyNote || (list.length ? '' : tr('bg.noRooms'));
    const ul = $('roomList'); ul.innerHTML = '';
    for (const x of list) {
      const li = document.createElement('li');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(tr('bg.roomOf', { name: x.name }))} <span class="pt-chip">${esc(x.room)}</span><br><i class="hint">${x.lock ? '🔒 ' : ''}${esc(tr('bg.roomInfo', { n: x.n || 0, state: x.ph === 'wait' ? tr('bg.rWait') : tr('bg.rPlay') }))}</i></span>`;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small gold'; b.textContent = x.lock ? '🔒' : tr('bg.join');
      b.disabled = !!x.lock;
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
    if (x) { wantCode = ''; if (x.lock) setNote(tr('pt.locked')); else joinRoom(x.room, x.name); return; }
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
      lobby = sb.channel('bingo-lobby', { config: { presence: { key: ME } } });
      lobby.on('presence', { event: 'sync' }, renderLobby)
        .subscribe(st => {
          if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
          else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('bg.offline');
        });
    } catch (e) { $('lobbyHint').textContent = tr('bg.offline'); }
  }

  // ---------- a bingo room ----------
  let room = null, hostName = null, sawHost = false, roomCode = '', seen = new Set();
  function people() {
    if (!room) return [];
    return Object.values(room.presenceState()).map(a => a[a.length - 1]).filter(x => x && x.name);
  }
  function leaveRoom() {
    lobbyNote = '';
    if (room) { try { room.untrack(); sb.removeChannel(room); } catch (e) { /* ignore */ } }
    room = null; hostName = null; sawHost = false; myRoomId = null; G = null; myKey = ''; myLast = null; roomCode = ''; seen = new Set(); toastWin = 0;
    stopTimers(); VALPParty.stopCountdown();
    trackLobby();
  }
  function backToMenu(note) {
    leaveRoom(); mode = 'menu'; show('menu'); updateBest(); renderLobby();
    if (note) setNote(note);
  }
  function openChannel(id, onReady) {
    room = sb.channel('bingo-room-' + id, { config: { presence: { key: ME }, broadcast: { self: false } } });
    roomCode = String(id);
    const r = room;
    r.on('presence', { event: 'sync' }, () => { if (r === room) onPeople(); })
      .on('broadcast', { event: 'kick' }, ({ payload: k }) => {
        if (r !== room || mode !== 'player' || !k || k.from !== hostName || k.to !== ME) return;
        VALPParty.markKicked(GAME, roomCode); KIT.kick(); backToMenu(tr(k.why === 'lock' ? 'pt.locked' : 'pt.kicked'));
      })
      .on('broadcast', { event: 'st' }, ({ payload }) => { if (r === room && mode === 'player') P.onState(payload); })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: ME, sprite: MY_SPRITE, host: mode === 'host' }); onReady && onReady(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('bg.offline'));
      });
  }
  function drawWait() {
    const list = people();
    $('playerCount').textContent = tr('bg.players', { n: list.filter(x => !x.host).length });
    $('waitList').innerHTML = list.filter(x => x.host || mode !== 'host' || H.ok(x.name)).sort((a, b) => (b.host ? 1 : 0) - (a.host ? 1 : 0)).map(x =>
      `<li>${VALP.sprite(x.sprite, 32, x.name)}<span>${esc(x.name)}${x.host ? ' · ' + esc(tr('bg.host')) : ''}${x.name === ME ? esc(tr('bg.you')) : ''}</span>${mode === 'host' && !x.host ? VALPParty.kickBtn(x.name) : ''}</li>`).join('');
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
    const list = people();
    if (mode === 'player') {
      if (list.some(x => x.name === hostName)) sawHost = true;
      else if (sawHost) { backToMenu(tr('bg.hostLeft')); return; }
    }
    // a little sound when someone comes in or leaves (only for people allowed in)
    const names = new Set(list.filter(x => !x.host && (mode !== 'host' || H.ok(x.name))).map(x => x.name));
    if (seen.size || names.size) {
      if ([...names].some(n => !seen.has(n) && n !== ME)) KIT.join();
      else if ([...seen].some(n => !names.has(n))) KIT.leave();
    }
    seen = names;
    if (!$('wait').hidden) drawWait();
    if (mode === 'host') H.onPeople(list);
  }
  $('waitCancel').onclick = () => backToMenu();

  // ----- host (the caller and the referee) -----
  const H = {
    ph: 'wait', round: 0, goal: 1, maxWin: 3, auto: 0, autoOn: false, autoTimer: null,
    drawn: [], bag: [], winners: [], known: new Set(),
    banned: new Set(), locked: false, allowed: new Set(), kickedAt: new Map(),
    ok(name) { return !this.banned.has(name) && !(this.locked && !this.allowed.has(name)); },
    players() { return people().filter(x => !x.host && this.ok(x.name)); },
    // tell one player to leave (sent again if they come back while still removed)
    sendKick(name, why) {
      const t = this.kickedAt.get(name) || 0; if (Date.now() - t < 3000) return;
      this.kickedAt.set(name, Date.now());
      if (room) room.send({ type: 'broadcast', event: 'kick', payload: { from: ME, to: name, why } }).catch(() => {});
    },
    kick(name) {
      if (!name || name === ME) return;
      this.banned.add(name); this.kickedAt.delete(name); this.sendKick(name, 'kick');
      KIT.kick(); VALPParty.toast(tr('pt.removed', { name }), 'bad');
      this.winners = this.winners.filter(w => w[0] !== name);
      if (this.ph !== 'wait') { this.syncView(); this.send(); if (!$('play').hidden) drawGame(); } else this.send();
      onPeople();
    },
    setLock(on) {
      this.locked = on; this.allowed = new Set(people().map(x => x.name));
      if (on) VALPParty.toast(tr('pt.lockHint'));
      drawCodeUI(); trackLobby();
    },
    payload() { return { ph: this.ph, host: ME, id: myRoomId, round: this.round, goal: this.goal, maxWin: this.maxWin, drawn: this.drawn, winners: this.winners }; },
    send() {
      if (room) room.send({ type: 'broadcast', event: 'st', payload: this.payload() }).catch(() => {});
      this.known = new Set(this.players().map(x => x.name));
      trackLobby();
    },
    syncView() { G = { ...this.payload() }; },
    open() {
      if (!CAN_HOST) return;
      leaveRoom(); mode = 'host'; setVoiceDefault();
      this.ph = 'wait'; this.drawn = []; this.winners = []; this.banned = new Set(); this.locked = false; this.kickedAt = new Map();
      myRoomId = VALPParty.newCode(lobbyRooms().map(x => x.room)); hostName = ME;
      $('waitHost').textContent = tr('bg.roomOf', { name: ME });
      $('waitText').textContent = tr('bg.hostWait');
      $('hostOpts').hidden = false; $('startBtn').hidden = false;
      drawOpts(); show('wait'); drawWait();
      openChannel(myRoomId, () => { this.send(); });
    },
    // 3-2-1 for everyone, then the first screen of the game
    start() {
      if (this.ph === 'count') return;
      this.ph = 'count';
      if (room) room.send({ type: 'broadcast', event: 'st', payload: { ph: 'count', host: ME, id: myRoomId, left: 3000 } }).catch(() => {});
      trackLobby();
      VALPParty.countdown(3, KIT, tr('pt.ready')).then(() => { if (mode === 'host' && this.ph === 'count') this.go(); });
    },
    go() {
      this.round++; this.ph = 'play'; this.drawn = []; this.winners = []; this.bag = shuffledBag();
      this.autoOn = this.auto > 0;
      this.syncView(); this.send(); drawGame(); this.armAuto();
    },
    again(now) {
      VALPParty.stopCountdown(); this.stopAuto();
      this.ph = 'wait'; this.drawn = []; this.winners = []; this.send();
      $('hostOpts').hidden = false; $('startBtn').hidden = false; drawOpts(); show('wait'); drawWait();
      if (now) this.start();
    },
    draw() {
      if (this.ph !== 'play' || !this.bag.length) return;
      const n = this.bag.pop();
      this.drawn = this.drawn.concat(n);
      this.checkWinners();
      if (!this.bag.length && this.ph === 'play') this.ph = 'full';
      this.syncView(); this.send();
      SND.ball(); say(n); drawGame(new Set([n]));
      if (this.ph === 'end') setTimeout(() => { if (mode === 'host' && this.ph === 'end') showFinal(); }, 3200);
      else this.armAuto();
    },
    // every card is checked here: the host's browser makes each player's card itself
    checkWinners() {
      const set = new Set(this.drawn), have = new Set(this.winners.map(w => w[0]));
      const fresh = [];
      for (const p of this.players()) {
        if (have.has(p.name)) continue;
        if (progress(cardFor(myRoomId, this.round, p.name), set, this.goal).left === 0) fresh.push([p.name, p.sprite, this.drawn.length]);
      }
      if (fresh.length) {
        fresh.sort((a, b) => a[0].localeCompare(b[0]));
        this.winners = this.winners.concat(fresh);     // everyone who finished on the same ball wins together
        SND.other();
        const all = this.players().every(p => this.winners.some(w => w[0] === p.name));
        if (this.winners.length >= this.maxWin || all) { this.ph = 'end'; this.stopAuto(); }
      }
    },
    finish() { this.ph = 'end'; this.stopAuto(); this.syncView(); this.send(); showFinal(); },
    armAuto() {
      clearTimeout(this.autoTimer); this.autoTimer = null;
      if (mode === 'host' && this.ph === 'play' && this.autoOn && this.auto > 0) this.autoTimer = setTimeout(() => this.draw(), this.auto * 1000);
      this.drawButtons();
    },
    stopAuto() { clearTimeout(this.autoTimer); this.autoTimer = null; },
    drawButtons() {
      $('drawBtn').disabled = this.ph !== 'play';
      $('autoBtn').hidden = !this.auto || this.ph !== 'play';
      $('autoBtn').textContent = this.autoOn ? tr('bg.autoOn', { n: this.auto }) : tr('bg.autoOff');
    },
    drawPanel() {
      const set = new Set(this.drawn), pl = this.players(), won = new Set(this.winners.map(w => w[0]));
      $('hostPlayers').textContent = tr('bg.hostPlayers', { n: pl.length });
      const rows = pl.map(p => ({ p, left: won.has(p.name) ? 0 : progress(cardFor(myRoomId, this.round, p.name), set, this.goal).left }))
        .sort((a, b) => a.left - b.left || a.p.name.localeCompare(b.p.name));
      $('hostList').innerHTML = rows.map(({ p, left }) => {
        const tag = won.has(p.name) ? tr('bg.won') : left === 1 ? tr('bg.oneLeft') : tr('bg.left', { n: left });
        return `<li class="${won.has(p.name) ? 'won' : left === 1 ? 'hot' : ''}">${VALP.sprite(p.sprite, 32, p.name)}<span>${esc(p.name)}<br><i>${esc(tag)}</i></span>${VALPParty.kickBtn(p.name)}</li>`;
      }).join('');
      this.drawButtons();
    },
    onPeople(list) {
      // removed players, or newcomers while the room is locked, are asked to leave
      for (const x of list) if (!x.host && !this.ok(x.name)) this.sendKick(x.name, this.banned.has(x.name) ? 'kick' : 'lock');
      if (!$('wait').hidden) drawWait();
      if (!$('play').hidden) this.drawPanel();
      trackLobby();
      // someone new came in: send them the whole game so far
      if (list.some(x => !x.host && !this.known.has(x.name))) this.send();
    }
  };
  function drawOpts() {
    const make = (boxId, values, cur, label, set) => {
      const box = $(boxId); box.innerHTML = '';
      for (const v of values) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost' + (v === cur ? ' on' : '');
        b.textContent = label(v); b.onclick = () => { set(v); drawOpts(); };
        box.appendChild(b);
      }
    };
    make('goalOpts', GOALS, H.goal, goalName, v => { H.goal = v; });
    make('winOpts', WINS, H.maxWin, v => String(v), v => { H.maxWin = v; });
    make('autoOpts', AUTOS, H.auto, v => v ? tr('bg.everyS', { n: v }) : tr('bg.manual'), v => { H.auto = v; });
  }
  $('startBtn').onclick = () => { if (mode === 'host' && H.ph === 'wait') H.start(); };
  $('quickBtn').onclick = () => { if (mode === 'host') H.again(true); };
  $('drawBtn').onclick = () => { if (mode === 'host') H.draw(); };
  $('autoBtn').onclick = () => { if (mode === 'host') { H.autoOn = !H.autoOn; H.armAuto(); } };
  $('endBtn').onclick = () => { if (mode === 'host') H.finish(); };
  document.addEventListener('keydown', e => {
    if (mode !== 'host' || $('play').hidden || e.target.tagName === 'INPUT') return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); H.draw(); }
  });

  // ----- player -----
  const P = {
    onState(s) {
      if (!s || typeof s.ph !== 'string') return;
      if (s.host && hostName && s.host !== hostName) return;
      if (s.ph === 'count') { G = null; show('wait'); drawWait(); VALPParty.countdown(Math.max(1, Math.round((Number(s.left) || 3000) / 1000)), KIT, tr('pt.ready')); return; }
      if (!Array.isArray(s.drawn)) return;
      if (s.ph === 'wait') { G = null; show('wait'); drawWait(); return; }
      const drawn = s.drawn.map(Number).filter(n => n >= 1 && n <= 75);
      const old = G && G.round === s.round ? new Set(G.drawn) : null;
      const fresh = new Set(old ? drawn.filter(n => !old.has(n)) : []);
      const wasEnd = G && G.round === s.round && G.ph === 'end';
      G = { id: String(s.id || ''), round: Number(s.round) || 1, goal: GOALS.includes(s.goal) ? s.goal : 1, maxWin: Number(s.maxWin) || 1,
            drawn, winners: Array.isArray(s.winners) ? s.winners : [], ph: s.ph };
      if (s.ph === 'end' && wasEnd) return;
      drawGame(fresh);
      if (fresh.size) { SND.ball(); say(drawn[drawn.length - 1]); }
      if (s.ph === 'end') setTimeout(() => { if (mode === 'player' && G && G.ph === 'end') showFinal(); }, 3200);
    }
  };
  function joinRoom(id, host) {
    if (VALPParty.wasKicked(GAME, id)) { setNote(tr('pt.kicked')); return; }
    leaveRoom(); mode = 'player'; setVoiceDefault();
    hostName = host;
    $('waitHost').textContent = tr('bg.roomOf', { name: host });
    $('waitText').textContent = tr('bg.waiting');
    $('hostOpts').hidden = true; $('startBtn').hidden = true;
    show('wait'); drawWait();
    openChannel(id);
    setTimeout(() => { if (mode === 'player' && room && !sawHost) backToMenu(tr('bg.full')); }, 12000);
  }

  // ---------- menu ----------
  $('soloBtn').onclick = soloStart;
  $('hostBtn').onclick = () => H.open();
  $('hostBtn').hidden = !CAN_HOST;
  $('hostNote').textContent = CAN_HOST ? tr('bg.hostNote') : tr('bg.hostGuest');
  $('againBtn').onclick = () => {
    if (mode === 'solo') soloStart();
    else if (mode === 'host') H.again(false);
  };
  $('menuBtn').onclick = () => backToMenu();
  VALPLang.onChange(() => {
    $('hostNote').textContent = CAN_HOST ? tr('bg.hostNote') : tr('bg.hostGuest');
    updateBest(); renderLobby();
    if (!$('play').hidden) drawGame();
    if (!$('wait').hidden) { drawWait(); if (mode === 'host') drawOpts(); }
    drawCodeUI();
  });
  voiceLabel();
  updateBest();
  startLobby();
})();
