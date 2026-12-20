// VALP Town - Red Light, Green Light / 무궁화 꽃이 피었습니다 (redlight.html), a party race (2026-12-20).
//
//   Giant Fruckee stands at the far end with his back turned and sings "무궁화 꽃이 피었습니다".
//   Hold (screen / Space / ↑) to run while he sings. When the song ends he turns around and watches:
//   anyone still moving after a short moment is OUT. First across the finish line wins. 75 s limit.
//   The song speed changes every time (even, fast, slow-then-fast, or a sneaky pause in the middle).
//
//   Fair and cheap online: the host sends ONE 'start' { seed, players, cpus }. Every screen builds the same
//   song timetable and the same CPU friends from the seed (fixed 1/60 s steps), and each player judges
//   their own running. Players only send 'p' { n, s, y, st, ft } about twice a second while moving
//   (and right away when out / finished). Lobby presence 'redlight-lobby', room 'redlight-room-<id>'.
//   Solo works without any network (and when Supabase is not reachable).
//   Records: 'valp_redlight_best_t' (fastest finish, seconds), 'valp_best_redlight' (same as text for the arcade),
//   'valp_redlight_wins'. Mute: 'valp_redlight_mute'. CPU count: 'valp_redlight_cpus'. Test hook: window.__rl.
(async () => {
  const L = window.VALPLang;
  L.add({
    en: {
      'rl.title': '🚦 Red Light, Green Light', 'rl.back': 'Back to town', 'rl.feedback': '💬 Feedback',
      'rl.intro': 'Fruckee sings <b>"무궁화 꽃이 피었습니다"</b> with his back to you. <b>Hold</b> the screen (or Space) to run while he sings. When the song ends he turns around: <b>let go and freeze!</b> Anyone still moving is out. First to the finish line wins!',
      'rl.tip': 'Watch the song bar: sometimes he sings fast, sometimes slow, sometimes he stops in the middle!',
      'rl.cpus': 'CPU friends', 'rl.solo': '▶ Play with CPU friends', 'rl.online': '🌐 Play with members', 'rl.make': '➕ Make a room',
      'rl.connecting': 'Connecting...', 'rl.offline': 'Online rooms are not available right now. CPU friends still work!',
      'rl.openRooms': 'Open rooms:', 'rl.noRooms': 'No open rooms yet. Make one!', 'rl.nobody': 'Nobody else is here right now. Make a room and wait, or play with CPU friends.',
      'rl.roomOf': "{name}'s field", 'rl.roomNote': '{n} waiting', 'rl.playing': 'playing', 'rl.looking': 'looking around', 'rl.join': 'Join',
      'rl.bestT': 'Fastest finish', 'rl.wins': 'Wins', 'rl.fill': 'Fill empty lanes with CPU friends (up to 6 runners)',
      'rl.start': '▶ Start', 'rl.leave': 'Leave', 'rl.open': 'Your room is open! Press Start when everyone is here.', 'rl.joining': "Joining {name}'s room...",
      'rl.inRoom': 'Waiting for {name} to start...', 'rl.you': ' (you)', 'rl.host': '👑 host', 'rl.hostLeft': 'The host left the room.',
      'rl.cantJoin': "Couldn't join that room. Try again.", 'rl.again': 'Play again', 'rl.menu': 'Menu', 'rl.backRoom': '▶ Back to the room',
      'rl.hold': 'HOLD to run', 'rl.freeze': 'FREEZE!', 'rl.out': 'OUT!', 'rl.goal': 'GOAL!', 'rl.time': 'TIME', 'rl.youOut': 'You moved! Out...',
      'rl.watching': '👀 watching...', 'rl.win': '🏆 You won!', 'rl.place': 'You came #{n}', 'rl.lost': 'Out this time...', 'rl.timeUp': "Time's up!",
      'rl.newBest': '🎉 Fastest finish ever!', 'rl.left': 'left', 'rl.runOn': 'Run while he sings!',
      'rl.lives': 'Rules', 'rl.lives1': '❤ 1: caught = out (classic)', 'rl.lives3': '❤❤❤ 3: caught = back to the start',
      'rl.seen': '👀 Fruckee saw you move!', 'rl.seenSub': 'When the song ends, let go and stand still.', 'rl.backStart': 'Back to the start line!',
      'rl.close': '😅 Close one!', 'rl.safe': '✓ safe', 'rl.letGo': '✋ LET GO!', 'rl.watchOut': '👀 out, watching', 'rl.whyOut': 'You were still moving when Fruckee looked. Let go as soon as the song ends!',
      'rl.caughtN': 'caught {n}x'
    },
    ko: {
      'rl.title': '🚦 무궁화 꽃이 피었습니다', 'rl.back': '마을로', 'rl.feedback': '💬 의견',
      'rl.intro': '거인 프럭키가 뒤돌아서 <b>"무궁화 꽃이 피었습니다"</b>를 불러요. 노래하는 동안 화면(또는 스페이스)을 <b>꾹 누르고</b> 달려요. 노래가 끝나면 프럭키가 돌아봐요: <b>손을 떼고 멈춰!</b> 움직이면 탈락. 결승선에 먼저 닿으면 승리!',
      'rl.tip': '노래 막대를 잘 봐요. 빠르게, 느리게, 중간에 멈칫할 때도 있어요!',
      'rl.cpus': '컴퓨터 친구', 'rl.solo': '▶ 컴퓨터 친구랑 하기', 'rl.online': '🌐 멤버들이랑 하기', 'rl.make': '➕ 방 만들기',
      'rl.connecting': '연결 중...', 'rl.offline': '지금은 온라인 방을 쓸 수 없어요. 컴퓨터 친구랑은 할 수 있어요!',
      'rl.openRooms': '열린 방:', 'rl.noRooms': '아직 열린 방이 없어요. 하나 만들어 보세요!', 'rl.nobody': '지금 다른 사람이 없어요. 방을 만들고 기다리거나 컴퓨터 친구랑 해요.',
      'rl.roomOf': '{name}의 운동장', 'rl.roomNote': '{n}명 대기', 'rl.playing': '게임 중', 'rl.looking': '둘러보는 중', 'rl.join': '참가',
      'rl.bestT': '가장 빠른 도착', 'rl.wins': '우승', 'rl.fill': '빈 자리는 컴퓨터 친구로 채우기 (최대 6명)',
      'rl.start': '▶ 시작', 'rl.leave': '나가기', 'rl.open': '방이 열렸어요! 다 모이면 시작을 눌러요.', 'rl.joining': '{name}의 방에 들어가는 중...',
      'rl.inRoom': '{name}님이 시작하길 기다리는 중...', 'rl.you': ' (나)', 'rl.host': '👑 방장', 'rl.hostLeft': '방장이 나갔어요.',
      'rl.cantJoin': '방에 못 들어갔어요. 다시 해 보세요.', 'rl.again': '다시 하기', 'rl.menu': '메뉴', 'rl.backRoom': '▶ 방으로 돌아가기',
      'rl.hold': '꾹 눌러서 달리기', 'rl.freeze': '멈춰!', 'rl.out': '탈락!', 'rl.goal': '도착!', 'rl.time': '시간', 'rl.youOut': '움직였어요! 탈락...',
      'rl.watching': '👀 보는 중...', 'rl.win': '🏆 1등!', 'rl.place': '{n}등 했어요', 'rl.lost': '이번엔 탈락...', 'rl.timeUp': '시간 끝!',
      'rl.newBest': '🎉 가장 빠른 기록!', 'rl.left': '나감', 'rl.runOn': '노래할 때 달려요!',
      'rl.lives': '규칙', 'rl.lives1': '❤ 1개: 걸리면 탈락 (원래 규칙)', 'rl.lives3': '❤❤❤ 3개: 걸리면 출발선으로',
      'rl.seen': '👀 프럭키한테 들켰어요!', 'rl.seenSub': '노래가 끝나면 손을 떼고 멈춰요.', 'rl.backStart': '출발선으로 돌아가요!',
      'rl.close': '😅 아슬아슬!', 'rl.safe': '✓ 멈춤', 'rl.letGo': '✋ 손 떼!', 'rl.watchOut': '👀 탈락, 구경 중', 'rl.whyOut': '프럭키가 돌아봤을 때 아직 움직이고 있었어요. 노래가 끝나면 바로 손을 떼요!',
      'rl.caughtN': '{n}번 걸림'
    },
    // Tiếng Việt (no vi text = English)
    vi: {
      'rl.title': '🚦 Đèn đỏ, Đèn xanh', 'rl.back': 'Về thị trấn', 'rl.feedback': '💬 Góp ý', 'rl.intro': 'Fruckee quay lưng lại và hát <b>"무궁화 꽃이 피었습니다"</b>. <b>Giữ</b> màn hình (hoặc Space) để chạy khi cậu ấy hát. Khi bài hát kết thúc cậu ấy quay lại: <b>thả tay ra và đứng im!</b> Ai còn cử động sẽ bị loại. Ai về đích trước sẽ thắng!',
      'rl.tip': 'Để ý thanh bài hát: có lúc hát nhanh, có lúc hát chậm, có lúc dừng giữa chừng!', 'rl.cpus': 'Bạn máy',
      'rl.solo': '▶ Chơi với bạn máy', 'rl.online': '🌐 Chơi với thành viên', 'rl.make': '➕ Tạo phòng', 'rl.connecting': 'Đang kết nối...',
      'rl.offline': 'Hiện chưa thể chơi phòng online. Vẫn chơi với bạn máy được!', 'rl.openRooms': 'Phòng đang mở:', 'rl.noRooms': 'Chưa có phòng nào. Hãy tạo một phòng!',
      'rl.nobody': 'Hiện không có ai khác ở đây. Tạo phòng rồi chờ, hoặc chơi với bạn máy.', 'rl.roomOf': 'Sân của {name}',
      'rl.roomNote': '{n} người chờ', 'rl.playing': 'đang chơi', 'rl.looking': 'đang dạo quanh', 'rl.join': 'Vào', 'rl.bestT': 'Về đích nhanh nhất',
      'rl.wins': 'Số lần thắng', 'rl.fill': 'Thêm bạn máy vào làn trống (tối đa 6 người chạy)', 'rl.start': '▶ Bắt đầu',
      'rl.leave': 'Rời đi', 'rl.open': 'Phòng của bạn đã mở! Bấm Bắt đầu khi mọi người đã đến.', 'rl.joining': 'Đang vào phòng của {name}...',
      'rl.inRoom': 'Đang chờ {name} bắt đầu...', 'rl.you': ' (bạn)', 'rl.host': '👑 chủ phòng', 'rl.hostLeft': 'Chủ phòng đã rời phòng.',
      'rl.cantJoin': 'Không vào được phòng đó. Thử lại nhé.', 'rl.again': 'Chơi lại', 'rl.menu': 'Menu', 'rl.backRoom': '▶ Quay lại phòng',
      'rl.hold': 'GIỮ để chạy', 'rl.freeze': 'ĐỨNG IM!', 'rl.out': 'LOẠI!', 'rl.goal': 'VỀ ĐÍCH!', 'rl.time': 'THỜI GIAN',
      'rl.youOut': 'Bạn đã cử động! Bị loại...', 'rl.watching': '👀 đang xem...', 'rl.win': '🏆 Bạn thắng!', 'rl.place': 'Bạn về hạng {n}',
      'rl.lost': 'Lần này bị loại rồi...', 'rl.timeUp': 'Hết giờ!', 'rl.newBest': '🎉 Về đích nhanh nhất từ trước đến nay!',
      'rl.left': 'đã rời', 'rl.runOn': 'Chạy khi cậu ấy đang hát!',
      'rl.lives': 'Luật chơi', 'rl.lives1': '❤ 1: bị bắt = bị loại (luật gốc)', 'rl.lives3': '❤❤❤ 3: bị bắt = về vạch xuất phát',
      'rl.seen': '👀 Fruckee thấy bạn cử động!', 'rl.seenSub': 'Khi bài hát kết thúc, hãy thả tay và đứng im.', 'rl.backStart': 'Về lại vạch xuất phát!',
      'rl.close': '😅 Suýt nữa!', 'rl.safe': '✓ an toàn', 'rl.letGo': '✋ THẢ TAY!', 'rl.watchOut': '👀 bị loại, đang xem', 'rl.whyOut': 'Bạn vẫn đang chạy khi Fruckee quay lại. Hãy thả tay ngay khi bài hát kết thúc!',
      'rl.caughtN': 'bị bắt {n} lần'
    }
  });
  const t = (k, v) => L.t(k, v);
  const BOLD = () => (L.get && L.get() === 'vi' ? '' : 'bold ');
  const ROMAN = ['mu', 'gung', 'hwa', 'kkot', 'i', 'pi', 'eot', 'seum', 'ni', 'da'];

  // ---------- setup ----------
  const W = 360, H = 600, RES = 2, STEP = 1 / 60, LIMIT = 75, TRACK = 100, VMAX = 6.2, ACC = 24, DEC = 34, GRACE = 0.12;
  const Y0 = H - 64, Y1 = 178;                     // screen y of the start line / finish line
  const cv = document.getElementById('game'), ctx = cv.getContext('2d');
  cv.width = W * RES; cv.height = H * RES;
  const fx = VALPFx.create();
  const $ = id => document.getElementById(id);
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const sheetCache = {};
  const sheet = src => { if (!sheetCache[src]) { const im = new Image(); im.src = src; sheetCache[src] = im; } return sheetCache[src]; };
  const TAGGER = sheet('images/character/fruckee_walk.png');

  function fit() { VALPTouch.place(cv, W, H, { pad: false }); }
  addEventListener('resize', fit); fit();
  VALPTouch.exitButton({ ask: () => R && R.started && !R.over, onExit: () => leaveRoom(true) });

  // ---------- who am I ----------
  const V = window.VALP, sb = V && V.sb;
  let me = null;
  try { me = V ? await V.getPlayer() : null; } catch (e) { me = null; }
  if (!me) {
    let n = null;
    try { n = sessionStorage.getItem('valp_typing_guest'); } catch (e) { /* private mode */ }
    if (!n) { n = 'Guest ' + Math.floor(1000 + Math.random() * 9000); try { sessionStorage.setItem('valp_typing_guest', n); } catch (e) { /* ignore */ } }
    me = { game_name: n, character_id: 'guest_boy', sprite_url: null, is_guest: true };
  }
  const MY_CHAR = me.character_id || 'guest_boy';
  const pixelOf = ch => `images/character/${ch}_pixel.png`;
  const walkOf = ch => `images/character/${ch}_walk.png`;
  // CPU names stay the same on every screen (online games find players by name); only the shown text changes:
  // Hangul for Korean, the romanized name for English / Tiếng Việt
  const CPU_ROMAN = { '토비': 'Tobi', '미아': 'Mia', '렉스': 'Rex', '점미': 'Jummy', '토끼': 'Bunny', '개불': 'Gaebul', '탐구': 'Tamgu', '호호': 'Hoho' };
  const cpuShow = n => { const s = String(n == null ? '' : n); return window.VALPLang && VALPLang.get() === 'ko' ? s : s.replace(/^CPU (\S+)$/, (m, k) => 'CPU ' + (CPU_ROMAN[k] || k)); };
  const CPU_CHARS = [['토비', 'guest_boy'], ['미아', 'guest_girl'], ['렉스', 'little_ghost'], ['점미', 'jummy1'], ['토끼', 'blue_rabbit'], ['개불', 'gaebulbul'], ['탐구', 'tamgu'], ['호호', 'hohoia']];

  // ---------- sound ----------
  let ac = null, muted = lsGet('valp_redlight_mute') === '1';
  const soundBtn = $('soundBtn');
  const paintSound = () => { soundBtn.textContent = muted ? '🔇' : '🔊'; };
  paintSound();
  soundBtn.onclick = e => { e.stopPropagation(); muted = !muted; lsSet('valp_redlight_mute', muted ? '1' : '0'); paintSound(); soundBtn.blur(); };
  function tone(f0, f1, dur, type = 'square', vol = 0.1, delay = 0) {
    if (muted) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + delay;
      o.type = type; o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), s + dur);
      g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(0.001, s + dur);
      o.connect(g); g.connect(ac.destination); o.start(s); o.stop(s + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  // the tune of the chant (one note per syllable)
  const TUNE = [392, 392, 392, 440, 392, 330, 392, 392, 330, 294];
  const SND = {
    syl: i => tone(TUNE[i], TUNE[i] * 1.005, 0.16, 'triangle', 0.11),
    turn: () => { tone(900, 300, 0.18, 'sawtooth', 0.06); tone(1400, 1400, 0.08, 'square', 0.05, 0.2); },
    out: () => { tone(220, 110, 0.35, 'sawtooth', 0.12); tone(200, 100, 0.35, 'square', 0.06, 0.05); },
    otherOut: () => tone(330, 200, 0.15, 'triangle', 0.06),
    goal: () => [0, 0.1, 0.2, 0.3].forEach((d, i) => tone(523 * Math.pow(1.26, i), 523 * Math.pow(1.26, i), 0.14, 'triangle', 0.1, d)),
    step: () => tone(160, 120, 0.03, 'triangle', 0.025)
  };
  const SYL = ['무', '궁', '화', '꽃', '이', '피', '었', '습', '니', '다'];

  // ---------- seeded randomness + the song timetable ----------
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  const hash01 = (...ns) => rng(ns.reduce((h, n) => (Math.imul(h ^ (n >>> 0), 2654435761) + 0x9e3779b9) >>> 0, 7))();
  function makeSchedule(seed) {
    const r = rng(seed), out = [];
    let tm = 0, k = 0;
    while (tm < LIMIT + 5) {
      const early = k < 2;
      const d = early ? 3.2 + r() * 1.2 : 1.7 + r() * 2.8;
      const kind = early ? 'even' : ['even', 'even', 'fast', 'slowfast', 'pause'][Math.floor(r() * 5)];
      const fr = [];
      for (let i = 0; i < 10; i++) {
        const u = i / 9;
        let f = u;
        if (kind === 'fast') f = u;                                   // (the whole song is short)
        if (kind === 'slowfast') f = Math.pow(u, 0.55);               // slow start, the end rushes
        if (kind === 'pause') f = i < 5 ? u * 0.6 : 0.6 + (u - 5 / 9) / (4 / 9) * 0.4;
        fr.push(f);
      }
      const d2 = kind === 'fast' ? d * 0.6 : d, pause = kind === 'pause' ? 0.6 + r() * 0.6 : 0;
      const syl = fr.map((f, i) => tm + f * d2 + (i >= 5 ? pause : 0));
      const end = syl[9] + 0.18;
      out.push({ type: 'chant', t0: tm, t1: end, syl, k });
      const watch = 1.3 + r() * 1.6;
      out.push({ type: 'turn', t0: end, t1: end + 0.35, k });
      out.push({ type: 'watch', t0: end + 0.35, t1: end + 0.35 + watch, k });
      out.push({ type: 'back', t0: end + 0.35 + watch, t1: end + 0.65 + watch, k });
      tm = end + 0.65 + watch; k++;
    }
    return out;
  }
  const phaseAt = (S, tm) => S.find(p => tm >= p.t0 && tm < p.t1) || S[S.length - 1];

  // ---------- a round ----------
  //   runner = { name, ch, me, cpu, remote, y, v, hold, st: 0 run | 1 out | 2 goal, ft, outT, shown, skill, lastSent }
  let R = null;
  function newRound(seed, players, cpus, online, lives) {
    const runners = players.map(p => ({ name: p.name, ch: p.ch || 'guest_boy', me: p.name === me.game_name, remote: online && p.name !== me.game_name, y: 0, v: 0, hold: false, st: 0, ft: null, shown: 0, c: 0 }));
    for (let i = 0; i < cpus; i++) {
      const [nm, ch] = CPU_CHARS[(i + (seed % 8)) % CPU_CHARS.length];
      runners.push({ name: 'CPU ' + nm, ch, cpu: true, idx: i, skill: 0.35 + hash01(seed, i, 99) * 0.6, y: 0, v: 0, hold: false, st: 0, ft: null, shown: 0, c: 0 });
    }
    // the order of the lanes is mixed (but the same on every screen)
    const r = rng(seed ^ 0xabc);
    for (let i = runners.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [runners[i], runners[j]] = [runners[j], runners[i]]; }
    R = { seed, S: makeSchedule(seed), runners, online, lives: lives === 3 ? 3 : 1, tm: 0, acc: 0, started: false, over: false, lastSyl: -1, lastType: '', endAt: null, place: 0, banner: null };
    fx.clear();
  }
  const mine = () => R && R.runners.find(x => x.me);

  function cpuHold(x, tm) {
    const ph = phaseAt(R.S, tm);
    if (ph.type !== 'chant') return false;
    const react = 0.12 + (1 - x.skill) * 0.35 + hash01(R.seed, x.idx, ph.k, 1) * 0.2;
    if (tm < ph.t0 + react) return false;
    // when to let go: careful friends stop early; now and then someone gets greedy (and maybe caught)
    let margin = 0.05 + hash01(R.seed, x.idx, ph.k, 2) * 0.5 * (1.2 - x.skill);
    if (ph.k >= 2 && hash01(R.seed, x.idx, ph.k, 3) < 0.2 * (1.15 - x.skill)) margin = -0.3 - hash01(R.seed, x.idx, ph.k, 4) * 0.35;
    // the sneaky pause fools the impatient ones a little
    return ph.t1 - tm > margin;
  }

  function simStep() {
    const tm = R.tm, ph = phaseAt(R.S, tm);
    for (const x of R.runners) {
      if (x.remote) continue;
      if (x.st !== 0) { x.v = Math.max(0, x.v - DEC * STEP); continue; }
      if (x.ret != null) {                               // walking back to the start line
        x.hold = false; x.v = 0;
        if (tm >= x.ret) { x.ret = null; x.y = 0; }
        continue;
      }
      if (x.cpu) x.hold = cpuHold(x, tm);
      if (x.me) { if (x.hold && !holding && x.v > 0.3) x.relT = tm; x.hold = holding; }
      const target = x.hold ? (x.cpu ? VMAX * (0.84 + x.skill * 0.2) : VMAX) : 0;
      x.v = target > x.v ? Math.min(target, x.v + ACC * STEP) : Math.max(target, x.v - DEC * STEP);
      x.y += x.v * STEP;
      if (x.y >= TRACK) { x.y = TRACK; x.st = 2; x.ft = Math.round(tm * 10) / 10; x.v = 0; onGoal(x); continue; }
      if (ph.type === 'watch' && tm - ph.t0 > GRACE && x.v > 0.25) caught(x, tm);
    }
    R.tm += STEP;
  }
  function caught(x, tm) {
    x.c = (x.c || 0) + 1;
    if (x.c >= R.lives) { x.st = 1; x.outT = tm; onOut(x); return; }
    x.retFrom = x.y; x.retAt = tm; x.ret = tm + 1.1; x.v = 0; x.y = 0;
    onBack(x);
  }
  function onBack(x) {
    const sx = laneX(R.runners.indexOf(x)), sy = yOf(x.retFrom != null ? x.retFrom : x.shown);
    fx.text(sx, sy - 40, '❗', { color: '#ff6b6b', size: x.me ? 26 : 16, life: 0.9 });
    fx.dust(sx, sy, { n: x.me ? 10 : 5 });
    if (x.me) {
      SND.out(); fx.shake(6, 0.3); fx.flash('#ff3b3b', 0.2, 0.3); VALPTouch.buzz(120); sendMe(true);
      R.banner = { a: t('rl.seen'), b: t('rl.backStart') + '  ' + '❤️'.repeat(Math.max(0, R.lives - x.c)) + '🤍'.repeat(Math.min(R.lives, x.c)), t: 2.2 };
    } else SND.otherOut();
  }
  function onOut(x) {
    const sx = laneX(R.runners.indexOf(x)), sy = yOf(x.y);
    fx.text(sx, sy - 40, t('rl.out'), { color: '#ff6b6b', size: x.me ? 24 : 15, life: 1.2 });
    if (x.me) { SND.out(); fx.shake(8, 0.35); fx.flash('#ff3b3b', 0.25, 0.35); VALPTouch.buzz(150); sendMe(true); R.banner = { a: t('rl.seen'), b: t('rl.seenSub'), t: 2.6 }; fx.slowmo && fx.slowmo(0.5, 0.4); }
    else SND.otherOut();
  }
  function onGoal(x) {
    R.place++; x.place = R.place;
    const sx = laneX(R.runners.indexOf(x));
    fx.sparks(sx, Y1, { n: x.me ? 30 : 10, colors: ['#ffd166', '#9bd77a', '#ff7aa2', '#fff'], speed: 200 });
    if (x.me) { SND.goal(); fx.text(sx, Y1 - 30, t('rl.goal'), { color: '#ffd166', size: 24 }); fx.zoom(0.06, 0.4, sx, Y1); fx.ring(sx, Y1, { color: '#ffd166', r: 50, life: 0.5 }); VALPTouch.buzz(80); sendMe(true); }
  }

  function update(dt) {
    if (!R || !R.started || R.over) return;
    R.acc += dt;
    while (R.acc >= STEP) { R.acc -= STEP; simStep(); }
    // remote players glide toward what they told us
    for (const x of R.runners) {
      if (x.ret != null && x.retFrom != null) { const u = Math.min(1, (R.tm - x.retAt) / (x.ret - x.retAt)); x.shown = x.retFrom * (1 - u * u * (3 - 2 * u)); }
      else if (x.remote || x.slideBack) { x.shown += (x.y - x.shown) * Math.min(1, dt * (x.slideBack ? 3 : 6)); if (Math.abs(x.y - x.shown) < 0.3) x.slideBack = false; }
      else x.shown = x.y;
      // little dust puffs behind runners
      const moving = x.remote ? x.y - x.shown > 0.05 : x.v > 1.5;
      if (moving && x.st === 0 && Math.floor(clock * 8 + R.runners.indexOf(x)) !== Math.floor((clock - dt) * 8 + R.runners.indexOf(x)))
        fx.dust(laneX(R.runners.indexOf(x)), yOf(x.shown) + 2, { n: x.me ? 3 : 2, size: 4, speed: 30, life: 0.35 });
    }
    if (R.banner) { R.banner.t -= dt; if (R.banner.t <= 0) R.banner = null; }
    const tm = R.tm, ph = phaseAt(R.S, tm);
    // song sounds
    if (ph.type === 'chant') {
      let n = -1; ph.syl.forEach((s, i) => { if (tm >= s) n = i; });
      const key = ph.k * 10 + n;
      if (n >= 0 && key !== R.lastSyl) {
        R.lastSyl = key; SND.syl(n);
        const m0 = mine();
        if (n >= 8 && m0 && m0.st === 0 && m0.ret == null) VALPTouch.buzz(n === 9 ? 25 : 12);   // "니", "다": get ready to stop
      }
    }
    if (ph.type !== R.lastType) {
      if (ph.type === 'turn') { SND.turn(); const m = mine(); if (m && m.st === 0 && m.ret == null) fx.text(W / 2, Y1 + 70, t('rl.freeze'), { color: '#ff6b6b', size: 30, life: 0.9 }); }
      if (ph.type === 'watch') {
        // stopped in time: a little "safe" stamp, or "close one!" when you let go at the very last moment
        const m = mine();
        if (m && m.st === 0 && m.ret == null && m.y > 0.5 && m.v <= 0.25) {
          const turn = R.S.find(p => p.type === 'turn' && p.k === ph.k), close = m.relT != null && turn && m.relT > turn.t0 - 0.3;
          const sx = laneX(R.runners.indexOf(m)), sy = yOf(m.shown);
          fx.text(sx, sy - 52, close ? t('rl.close') : t('rl.safe'), { color: close ? '#ffd166' : '#c4ff8a', size: close ? 16 : 12, life: 1 });
          if (close) { tone(660, 990, 0.12, 'triangle', 0.07); fx.ring(sx, sy - 20, { color: '#ffd166', r: 30 }); }
        }
      }
      R.lastType = ph.type;
    }
    const m = mine();
    if (m && m.st === 0 && m.v > 0.1 && Math.floor(tm * 6) !== Math.floor((tm - dt) * 6)) SND.step();
    if (m) sendMe(false);
    // the end: everyone is out or home, or time is up
    const alive = R.runners.filter(x => x.st === 0 && !x.gone);
    if (tm >= LIMIT || alive.length === 0) finish();
    else if (!alive.some(x => !x.cpu)) {
      // no people left running: let the CPU friends run 2 more seconds, then stop
      if (R.endAt == null) R.endAt = tm + 2;
      if (tm >= R.endAt) finish();
    }
  }

  // ---------- drawing ----------
  const laneW = () => Math.min(56, (W - 20) / R.runners.length);
  const laneX = i => W / 2 + (i - (R.runners.length - 1) / 2) * laneW();
  const yOf = y => Y0 - (Y0 - Y1) * (y / TRACK);
  let clock = 0;
  function drawField(c) {
    c.fillStyle = '#7fcf62'; c.fillRect(0, 0, W, H);
    // far: a big tree with Fruckee in front of it
    c.fillStyle = '#5bb04b'; c.fillRect(0, 0, W, Y1 - 8);
    c.fillStyle = '#4d9a3f'; for (let x = -20; x < W + 30; x += 46) { c.beginPath(); c.arc(x, Y1 - 50, 30 + (x * 13 % 12), Math.PI, 0); c.fill(); }
    c.fillStyle = '#7a4b2a'; c.fillRect(W / 2 - 14, 40, 28, Y1 - 60);
    c.fillStyle = '#2f8a43'; c.beginPath(); c.arc(W / 2, 46, 46, 0, 7); c.arc(W / 2 - 36, 66, 30, 0, 7); c.arc(W / 2 + 36, 66, 30, 0, 7); c.fill();
    // lanes
    const n = R.runners.length, lw = laneW();
    for (let i = 0; i < n; i++) {
      const x = laneX(i) - lw / 2;
      c.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.04)'; c.fillRect(x, Y1, lw, Y0 - Y1 + 30);
      const R0 = R.runners[i]; if (R0.me) { c.fillStyle = 'rgba(255,214,102,.16)'; c.fillRect(x, Y1, lw, Y0 - Y1 + 30); }
    }
    // distance marks
    c.fillStyle = 'rgba(255,255,255,.25)';
    for (let d = 25; d < TRACK; d += 25) { const y = yOf(d); c.fillRect(8, y, W - 16, 2); }
    // finish line (checkers) and start line
    for (let x = 0; x < W; x += 10) { c.fillStyle = (x / 10) % 2 ? '#fff' : '#20232c'; c.fillRect(x, Y1 - 6, 10, 6); c.fillStyle = (x / 10) % 2 ? '#20232c' : '#fff'; c.fillRect(x, Y1, 10, 6); }
    c.fillStyle = '#fff'; c.fillRect(0, Y0 + 14, W, 4);
  }
  function drawTagger(c, ph) {
    const looking = ph.type === 'watch' || (ph.type === 'turn' && (R.tm - ph.t0) > 0.17) || (ph.type === 'back' && (R.tm - ph.t0) < 0.15);
    const S = 104, x = W / 2, y = Y1 - 20;
    c.save(); c.imageSmoothingEnabled = false;
    let lit = -1; if (ph.type === 'chant') ph.syl.forEach((q, i) => { if (R.tm >= q) lit = i; });
    const wob = ph.type === 'chant' ? (lit >= 8 ? Math.sin(R.tm * 40) * 3 : Math.sin(R.tm * 10) * 2) : 0;
    if (lit >= 8) { c.fillStyle = `rgba(255,80,80,${lit === 9 ? 0.16 : 0.08})`; c.fillRect(0, Y1, W, Y0 - Y1 + 40); }
    if (TAGGER.complete && TAGGER.naturalWidth) c.drawImage(TAGGER, 32, (looking ? 0 : 3) * 32, 32, 32, x - S / 2 + wob, y - S, S, S);
    c.restore();
    if (looking) {
      c.fillStyle = `rgba(255,40,40,${0.35 + 0.25 * Math.sin(clock * 20)})`;
      c.beginPath(); c.arc(x - 16, y - S * 0.62, 7, 0, 7); c.arc(x + 16, y - S * 0.62, 7, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,40,40,.08)'; c.fillRect(0, Y1, W, Y0 - Y1 + 40);
    }
  }
  function drawRunners(c) {
    const ph = phaseAt(R.S, R.tm);
    const order = R.runners.map((x, i) => [x, i]).sort((a, b) => b[0].shown - a[0].shown);
    for (const [x, i] of order) {
      const sx = laneX(i), sy = yOf(x.shown), S = Math.min(44, laneW() * 0.95);
      const im = sheet(walkOf(x.ch));
      c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(sx, sy + 2, S * 0.3, 4, 0, 0, 7); c.fill();
      c.save(); c.imageSmoothingEnabled = false;
      if (x.st === 1) { c.globalAlpha = 0.55; c.translate(sx, sy - 6); c.rotate(Math.PI / 2); c.translate(-sx, -(sy - 6)); }
      const back = x.ret != null || x.slideBack;
      const moving = back || (x.remote ? Math.abs(x.y - x.shown) > 0.05 : x.v > 0.3);
      const frame = moving ? [0, 1, 2, 1][Math.floor(clock * (back ? 14 : 10) + i) % 4] : 1;
      const row = x.st === 2 || back ? 0 : 3;
      if (x.me && x.st === 0 && !back) { c.fillStyle = 'rgba(255,214,102,.35)'; c.beginPath(); c.ellipse(sx, sy + 2, S * 0.42, 6, 0, 0, 7); c.fill(); }
      if (im.complete && im.naturalWidth) c.drawImage(im, frame * 32, row * 32, 32, 32, sx - S / 2, sy - S, S, S);
      else { c.fillStyle = '#ccc'; c.fillRect(sx - 10, sy - 24, 20, 24); }
      c.restore();
      if (x.st === 1) { c.font = 'bold 16px sans-serif'; c.textAlign = 'center'; c.fillStyle = '#ff4d4d'; c.fillText('✖', sx, sy - S - 2); }
      if (x.st === 2 && x.place) { c.font = BOLD() + '13px Galmuri11, monospace'; c.textAlign = 'center'; c.fillStyle = '#ffd166'; c.fillText(x.place === 1 ? '🥇' : x.place === 2 ? '🥈' : x.place === 3 ? '🥉' : '#' + x.place, sx, sy - S - 2); }
      // name (short)
      c.font = (x.me ? BOLD() : '') + '9px Galmuri11, monospace'; c.textAlign = 'center'; c.textBaseline = 'top';
      const nm = x.me ? '▲ ' + t('rl.you').replace(/[()]/g, '').trim() : cpuShow(x.name).length > 7 ? cpuShow(x.name).slice(0, 6) + '…' : cpuShow(x.name);
      c.fillStyle = 'rgba(0,0,0,.5)'; c.fillText(nm, sx + 1, sy + 5); c.fillStyle = x.me ? '#ffd166' : '#fff'; c.fillText(nm, sx, sy + 4);
      c.textBaseline = 'middle';
      if (x.gone) { c.fillStyle = '#ddd'; c.fillText(t('rl.left'), sx, sy - S - 4); }
    }
    return ph;
  }
  function drawSong(c, ph) {
    // the 10 syllables, lit one by one, plus a bar that shows how much song is left
    const tm = R.tm, x0 = 18, w = W - 36, y = 22;
    c.fillStyle = 'rgba(16,19,27,.72)'; c.fillRect(8, 6, W - 16, 52);
    let lit = -1;
    if (ph.type === 'chant') ph.syl.forEach((s, i) => { if (tm >= s) lit = i; });
    else if (ph.type !== 'back') lit = 9;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    const roman = !(L.get && L.get() === 'ko');
    // the last two syllables shake a little: he is about to turn around!
    SYL.forEach((s, i) => {
      const x = x0 + (i + 0.5) * w / 10;
      const on = i <= lit, cur = i === lit && ph.type === 'chant';
      c.font = `bold ${cur ? 22 : 17}px Galmuri11, sans-serif`;
      c.fillStyle = on ? (i === 9 ? '#ff6b6b' : '#ffd166') : 'rgba(255,255,255,.3)';
      c.fillText(s, x, y + (cur ? -2 : 0) - (roman ? 4 : 0));
      if (roman) { c.font = '8px Galmuri11, sans-serif'; c.fillText(ROMAN[i], x, y + 13); }
    });
    let frac = 0;
    if (ph.type === 'chant') frac = Math.min(1, (tm - ph.t0) / (ph.t1 - ph.t0));
    else if (ph.type !== 'back') frac = 1;
    c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(x0, 44, w, 6);
    c.fillStyle = ph.type === 'chant' ? (frac > 0.8 ? '#ff9f43' : '#9bd77a') : '#ff4d4d'; c.fillRect(x0, 44, w * frac, 6);
    // status line
    c.font = BOLD() + '12px Galmuri11, monospace';
    const m = mine();
    const status = m && m.st === 1 ? t('rl.watchOut') : ph.type === 'chant' ? '🟢 ' + t('rl.runOn') : ph.type === 'back' ? '' : '🔴 ' + t('rl.watching');
    c.fillStyle = '#10131b'; c.fillText(status, W / 2 + 1, 70 + 1); c.fillStyle = '#fff'; c.fillText(status, W / 2, 70);
    c.textAlign = 'right'; c.fillStyle = '#10131b'; c.fillText(`${t('rl.time')} ${Math.max(0, Math.ceil(LIMIT - tm))}`, W - 12, 88);
    // my hearts (❤❤❤ rule)
    if (m && R.lives > 1) { c.textAlign = 'left'; c.font = '13px sans-serif'; c.fillText('❤️'.repeat(Math.max(0, R.lives - (m.c || 0))) + '🤍'.repeat(Math.min(R.lives, m.c || 0)), 12, 88); }
  }
  function drawBanner(c) {
    const b = R.banner; if (!b) return;
    const a = Math.min(1, b.t * 3), y = Y1 + 120, pop = 1 + Math.max(0, b.t - 2) * 0.6;
    c.save(); c.globalAlpha = a; c.translate(W / 2, y); c.scale(pop, pop);
    c.font = BOLD() + '17px Galmuri11, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const wa = c.measureText(b.a).width;
    c.font = BOLD() + '11px Galmuri11, monospace';
    const w = Math.min(W - 10, Math.max(220, c.measureText(b.b).width + 30, wa + 30));
    c.fillStyle = 'rgba(16,19,27,.88)'; c.fillRect(-w / 2, -30, w, 60);
    c.strokeStyle = '#ff6b6b'; c.lineWidth = 3; c.strokeRect(-w / 2, -30, w, 60);
    c.font = BOLD() + '17px Galmuri11, monospace'; c.fillStyle = '#ff8a8a'; c.fillText(b.a, 0, -10);
    c.font = BOLD() + '11px Galmuri11, monospace'; c.fillStyle = '#fff'; c.fillText(b.b, 0, 14);
    c.restore();
  }
  function drawButton(c) {
    const m = mine(); if (!m || m.st !== 0 || !R.started) return;
    const x = W / 2, y = H - 26, on = holding;
    const ph = phaseAt(R.S, R.tm), danger = on && (ph.type === 'turn' || ph.type === 'watch');
    if (danger) {
      c.fillStyle = `rgba(255,60,60,${0.85 + 0.15 * Math.sin(clock * 30)})`; c.beginPath(); c.roundRect ? c.roundRect(x - 90, y - 18, 180, 36, 18) : c.rect(x - 90, y - 18, 180, 36); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
      c.font = BOLD() + '16px Galmuri11, monospace'; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText(t('rl.letGo'), x, y + 1);
      return;
    }
    // a gentle pulse when the song starts and you are not running yet
    const nudge = !on && ph.type === 'chant' && m.ret == null ? 1 + 0.05 * Math.sin(clock * 9) : 1;
    c.save(); c.translate(x, y); c.scale(nudge, nudge); c.translate(-x, -y);
    c.fillStyle = on ? 'rgba(155,215,122,.9)' : 'rgba(16,19,27,.6)'; c.beginPath(); c.roundRect ? c.roundRect(x - 90, y - 18, 180, 36, 18) : c.rect(x - 90, y - 18, 180, 36); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
    c.font = BOLD() + '14px Galmuri11, monospace'; c.textAlign = 'center'; c.fillStyle = on ? '#10131b' : '#fff';
    c.fillText((on ? '🏃 ' : '✋ ') + t('rl.hold'), x, y + 1);
    c.restore();
  }
  function draw() {
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    if (!R) { ctx.fillStyle = '#7fcf62'; ctx.fillRect(0, 0, W, H); return; }
    ctx.save(); fx.camera(ctx, W, H);
    drawField(ctx);
    const ph = phaseAt(R.S, R.tm);
    drawTagger(ctx, ph);
    drawRunners(ctx);
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    if (R.started) drawSong(ctx, ph);
    drawButton(ctx);
    drawBanner(ctx);
    fx.drawScreen(ctx, W, H);
  }

  // ---------- loop ----------
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    clock += dt; fx.update(dt);
    update(dt);
    draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ---------- input: hold to run ----------
  let holding = false;
  const downs = new Set();
  addEventListener('pointerdown', e => {
    if (!R || !R.started || R.over) return;
    if (e.target.closest && e.target.closest('button, a, .overlay, #vtSet, input, label')) return;
    e.preventDefault(); downs.add(e.pointerId); holding = true; tone(1, 1, 0.01, 'sine', 0.0001);
  });
  const up = e => { downs.delete(e.pointerId); if (!downs.size && !keyHold) holding = false; };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  let keyHold = false;
  addEventListener('keydown', e => {
    if (['Space', 'ArrowUp', 'KeyW'].includes(e.code) && R && R.started && !R.over) { e.preventDefault(); keyHold = true; holding = true; }
  });
  addEventListener('keyup', e => { if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) { keyHold = false; if (!downs.size) holding = false; } });
  addEventListener('blur', () => { keyHold = false; downs.clear(); holding = false; });
  document.addEventListener('visibilitychange', () => { last = performance.now(); if (document.hidden) { holding = false; downs.clear(); keyHold = false; } });

  // ---------- start / finish ----------
  let mode = 'menu';      // menu | solo | host | guest
  let cpuN = Math.max(1, Math.min(7, +lsGet('valp_redlight_cpus') || 5));
  function paintCpu() { $('cpuN').textContent = cpuN; }
  $('cpuDown').onclick = () => { cpuN = Math.max(1, cpuN - 1); lsSet('valp_redlight_cpus', cpuN); paintCpu(); };
  $('cpuUp').onclick = () => { cpuN = Math.min(7, cpuN + 1); lsSet('valp_redlight_cpus', cpuN); paintCpu(); };
  paintCpu();
  // rules: ❤❤❤ (caught = back to the start, 3rd time out) or ❤ (caught = out)
  let lives = lsGet('valp_redlight_lives') === '1' ? 1 : 3;
  function paintLives() { document.querySelectorAll('.lifeBtn').forEach(b => b.classList.toggle('on', +b.dataset.lives === lives)); }
  document.querySelectorAll('.lifeBtn').forEach(b => { b.onclick = () => { lives = +b.dataset.lives; lsSet('valp_redlight_lives', String(lives)); paintLives(); }; });
  paintLives();

  async function go() {
    holding = false; downs.clear(); keyHold = false;
    show(null);
    tone(1, 1, 0.01, 'sine', 0.0001);
    await VALPTouch.countdown([t('rl.runOn')], 3);
    last = performance.now(); R.acc = 0; R.started = true;
  }
  function startSolo() {
    mode = 'solo';
    newRound(((Math.random() * 2 ** 32) >>> 0) || 1, [{ name: me.game_name, ch: MY_CHAR }], cpuN, false, lives);
    go();
  }
  $('soloBtn').onclick = startSolo;

  function finish() {
    if (R.over) return;
    R.over = true; holding = false;
    sendMe(true);
    const m = mine();
    const rows = R.runners.slice().sort((a, b) => (a.st === 2 ? 0 : 1) - (b.st === 2 ? 0 : 1) || (a.ft != null && b.ft != null ? a.ft - b.ft : 0) || (a.st === 1) - (b.st === 1) || b.y - a.y);
    let title = '', rec = '';
    if (m) {
      if (m.st === 2) {
        const place = rows.indexOf(m) + 1;
        title = place === 1 ? t('rl.win') : t('rl.place', { n: place });
        if (place === 1) lsSet('valp_redlight_wins', String((+lsGet('valp_redlight_wins') || 0) + 1));
        const best = +lsGet('valp_redlight_best_t') || 0;
        if (!best || m.ft < best) { lsSet('valp_redlight_best_t', String(m.ft)); lsSet('valp_best_redlight', m.ft.toFixed(1) + 's'); rec = t('rl.newBest'); }
      } else { title = m.st === 1 ? t('rl.lost') : t('rl.timeUp'); if (m.st === 1) rec = t('rl.whyOut'); }
    }
    $('resultTitle').textContent = title;
    $('resultRec').textContent = rec;
    $('resultTable').innerHTML = rows.map((x, k) => {
      const res = (x.st === 2 ? x.ft.toFixed(1) + 's' : x.st === 1 ? '✖ ' + Math.floor(x.y) + 'm' : x.gone ? t('rl.left') : Math.floor(x.y) + 'm')
        + (R.lives > 1 && x.c ? ' · ' + t('rl.caughtN', { n: x.c }) : '');
      const medal = x.st === 2 ? (k === 0 ? '🥇' : k === 1 ? '🥈' : k === 2 ? '🥉' : k + 1) : '-';
      return `<tr class="${x.me ? 'me' : ''}"><td>${medal}</td><td><img src="${esc(pixelOf(x.ch))}" alt="">${esc(cpuShow(x.name))}${x.me ? esc(t('rl.you')) : ''}</td><td class="r">${esc(res)}</td></tr>`;
    }).join('');
    $('againBtn').textContent = mode === 'solo' ? t('rl.again') : t('rl.backRoom');
    $('againBtn').hidden = mode === 'guest' && !room;
    setTimeout(() => show('result'), 900);
    trackLobby();
  }
  $('againBtn').onclick = () => {
    if (mode === 'solo') startSolo();
    else if (room) { R = null; show('wait'); paintWait(); trackLobby(); }
    else toMenu();
  };
  $('menuBtn').onclick = () => { leaveRoom(true); toMenu(); };
  function show(id) { ['menu', 'wait', 'result'].forEach(k => { $(k).hidden = k !== id; }); }
  function toMenu() {
    mode = 'menu'; R = null; show('menu'); paintRecords(); trackLobby(); renderLobby();
  }
  function paintRecords() {
    const b = +lsGet('valp_redlight_best_t') || 0;
    $('bestMenu').textContent = b ? b.toFixed(1) + 's' : '-';
    $('winsMenu').textContent = +lsGet('valp_redlight_wins') || 0;
  }

  // ---------- online: lobby ----------
  let lobby = null, lobbyReady = false, myRoomId = null;
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'host' && room && (!R || R.over);
    lobby.track({ name: me.game_name, ch: MY_CHAR, room: open ? myRoomId : null, count: open ? Math.max(1, roomPeople().length) : 0, busy: mode !== 'menu' }).catch(() => {});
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
      const note = x.room ? t('rl.roomNote', { n: x.count || 1 }) : t(x.busy ? 'rl.playing' : 'rl.looking');
      li.innerHTML = `<img src="${esc(pixelOf(x.ch || 'guest_boy'))}" alt=""><span>${esc(x.room ? t('rl.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(note)}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = t('rl.join');
        b.onclick = () => joinRoom('guest', x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = t(rooms ? 'rl.openRooms' : (seen.size ? 'rl.noRooms' : 'rl.nobody'));
  }
  function setupLobby() {
    if (!sb) { $('lobbyHint').textContent = t('rl.offline'); $('makeRoom').disabled = true; return; }
    lobby = sb.channel('redlight-lobby', { config: { presence: { key: me.game_name } } });
    lobby.on('presence', { event: 'sync' }, renderLobby)
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { $('lobbyHint').textContent = t('rl.offline'); }
      });
  }
  $('makeRoom').onclick = () => { if (mode === 'menu' && sb) joinRoom('host', Math.random().toString(36).slice(2, 10), me.game_name); };
  $('waitCancel').onclick = () => { leaveRoom(true); toMenu(); };

  // ---------- online: a room ----------
  let room = null, hostName = null, joinedAt = 0, sawHost = false, connectTimer = null, startTimer = null, lastSeed = 0;
  function roomPeople() {
    if (!room) return [];
    const seen = new Set();
    return Object.values(room.presenceState()).map(a => a[a.length - 1])
      .filter(x => x && x.name && !seen.has(x.name) && seen.add(x.name))
      .sort((a, b) => (a.name === hostName ? -1 : b.name === hostName ? 1 : (a.t || 0) - (b.t || 0)));
  }
  function paintWait() {
    const people = roomPeople();
    $('waitTitle').textContent = t('rl.roomOf', { name: hostName });
    $('waitList').innerHTML = people.map(x =>
      `<li><img src="${esc(pixelOf(x.ch || 'guest_boy'))}" alt=""><span>${esc(x.name)}${x.name === me.game_name ? esc(t('rl.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(t('rl.host')) : ''}</i></span></li>`).join('');
    $('waitStart').hidden = mode !== 'host'; $('fillRow').hidden = mode !== 'host';
    if (mode === 'host') $('waitText').textContent = t('rl.open');
    else if (sawHost) $('waitText').textContent = t('rl.inRoom', { name: hostName });
  }
  function onRoomPresence() {
    const people = roomPeople();
    if (people.some(x => x.name === hostName)) sawHost = true;
    if (mode === 'guest' && sawHost && !people.some(x => x.name === hostName) && (!R || R.over)) { hostGone(); return; }
    if (R && R.online && !R.over) R.runners.forEach(x => { if (!x.me && !x.cpu && !people.some(p => p.name === x.name)) x.gone = true; });
    if (!R || R.over) { if (!$('wait').hidden) paintWait(); trackLobby(); }
  }
  function hostGone() { leaveRoom(false); if (!R) { toMenu(); $('lobbyHint').textContent = t('rl.hostLeft'); } else $('againBtn').hidden = true; }
  function joinRoom(role, roomId, host) {
    mode = role; sawHost = false; R = null; lastSeed = 0;
    hostName = host; myRoomId = role === 'host' ? roomId : null; joinedAt = Date.now();
    $('waitList').innerHTML = '';
    $('waitText').textContent = role === 'host' ? t('rl.open') : t('rl.joining', { name: host });
    show('wait'); paintWait();
    room = sb.channel('redlight-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('broadcast', { event: 'start' }, ({ payload: m }) => {
        if (r !== room || mode !== 'guest' || !m || !m.seed || m.seed === lastSeed || !Array.isArray(m.players)) return;
        if (!m.players.some(p => p.name === me.game_name)) return;
        begin(m);
      })
      .on('broadcast', { event: 'p' }, ({ payload: m }) => {
        if (r !== room || !R || !R.online || !m || m.s !== R.seed) return;
        const x = R.runners.find(q => q.name === m.n && q.remote); if (!x) return;
        if ((m.c | 0) > (x.c || 0) && x.st === 0 && m.st === 0) {        // caught and sent back to the start (❤❤❤ rule)
          x.c = m.c | 0; x.retFrom = x.shown; x.y = Math.max(0, Math.min(TRACK, +m.y || 0)); x.slideBack = true; onBack(x); x.retFrom = null;
        } else if (typeof m.y === 'number') x.y = Math.max(x.y, Math.min(TRACK, m.y));
        if (m.st === 1 && x.st === 0) { x.st = 1; onOut(x); }
        if (m.st === 2 && x.st === 0) { x.st = 2; x.y = TRACK; x.ft = +m.ft || R.tm; onGoal(x); }
      })
      .on('broadcast', { event: 'bye' }, ({ payload: m }) => {
        if (r !== room || !m) return;
        if (m.name === hostName && mode === 'guest' && (!R || R.over)) { hostGone(); return; }
        if (R && R.online) { const x = R.runners.find(q => q.name === m.name && !q.me); if (x) x.gone = true; }
      })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') r.track({ name: me.game_name, ch: MY_CHAR, t: joinedAt }).catch(() => {});
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { leaveRoom(false); toMenu(); $('lobbyHint').textContent = t('rl.cantJoin'); }
      });
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (mode === 'guest' && !sawHost) { leaveRoom(false); toMenu(); $('lobbyHint').textContent = t('rl.cantJoin'); } }, 12000);
  }
  function hostStart() {
    if (mode !== 'host' || !room) return;
    const people = roomPeople().slice(0, 8);
    const fill = $('fillCpu').checked ? Math.max(0, 6 - people.length) : (people.length < 2 ? 1 : 0);
    const m = { seed: ((Math.random() * 2 ** 32) >>> 0) || 1, cpus: fill, lv: lives, players: people.map(p => ({ name: p.name, ch: p.ch || 'guest_boy' })) };
    begin(m);
    let n = 0;
    const tell = () => { if (room && mode === 'host') room.send({ type: 'broadcast', event: 'start', payload: m }).catch(() => {}); };
    tell(); clearInterval(startTimer);
    startTimer = setInterval(() => { if (++n > 3 || !room) clearInterval(startTimer); else tell(); }, 700);   // again, for slow phones
  }
  $('waitStart').onclick = hostStart;
  function begin(m) {
    lastSeed = m.seed; clearTimeout(connectTimer);
    newRound(m.seed, m.players, Math.max(0, Math.min(7, m.cpus | 0)), true, m.lv === 3 ? 3 : 1);
    go(); trackLobby();
  }
  // my position, about twice a second while it changes (right away when out / home)
  function sendMe(now) {
    const x = mine();
    if (!room || !R || !R.online || !x) return;
    const tm = performance.now();
    const changed = x.y !== x.lastY || x.st !== x.lastSt || x.c !== x.lastC;
    if (!changed) return;
    if (!now && x.st === x.lastSt && x.c === x.lastC && tm - (x.lastSent || 0) < 480) return;
    x.lastSent = tm; x.lastY = x.y; x.lastSt = x.st; x.lastC = x.c;
    room.send({ type: 'broadcast', event: 'p', payload: { n: me.game_name, s: R.seed, y: Math.round(x.y * 10) / 10, st: x.st, ft: x.ft, c: x.c } }).catch(() => {});
  }
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer);
    if (!room) return;
    const r = room; room = null; myRoomId = null;
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { name: me.game_name } }).catch(() => {});
    setTimeout(() => { try { sb.removeChannel(r); } catch (e) { /* ignore */ } }, 300);
  }
  addEventListener('pagehide', () => leaveRoom(true));

  L.onChange(() => { renderLobby(); if (!$('wait').hidden) paintWait(); paintRecords(); });
  const params = new URLSearchParams(location.search);
  if (params.get('offline') !== '1') setupLobby(); else $('lobbyHint').textContent = t('rl.offline');
  toMenu();
  // a field to look at behind the menu
  newRound(12345, [{ name: me.game_name, ch: MY_CHAR }], 5, false); R.started = false;
  window.__rl = { get R() { return R; }, set hold(v) { holding = v; }, makeSchedule, phaseAt };
})();
