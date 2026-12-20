// VALP Town - 🛡️ Guard the Pond (2026-12-20). A co-op game: 1-4 people (+ frog helper bots) keep the bugs away from
// Fruckee's pond for 10 waves.
//
//   Walk next to a bug and you swat it by yourself (no aiming, so little kids can play too).
//   💦 Splash (Space / button) hits every bug around you, then refills for a few seconds.
//   Standing close to a friend (a person or a frog helper) makes both of you swat faster: 💞 (alone: always, Fruckee cheers).
//   Fruckee sits on his lily pad in the middle and sometimes catches a bug with his tongue.
//   A bug that reaches the water takes a bite out of the pond. Pond at 0 = game over. Every cleared wave heals it a bit.
//
// Online works like ❄️ Snowball Fight: presence channel 'pond-lobby' lists open rooms, a room is 'pond-room-<id>' and
// js/net.js (VALPNet) carries the game messages, straight between browsers when it can. To keep messages low:
//   - the host's computer runs the game and sends a small snapshot 8x a second on a direct line, 3x a second through
//     Supabase. A bug is sent as (angle, distance to the pond); every screen moves bugs on by itself between snapshots,
//     so bugs look smooth even at 3 snapshots a second;
//   - each guest moves their own player and sends their position only when the direction changes (plus a slow beat),
//     and one message per splash. Swatting is worked out on the host, so it costs no messages.
//   - nothing is saved to the database. Best: localStorage 'valp_best_pond' (bugs I caught in one game).
(() => {
  VALPLang.add({
    en: {
      'pd.title': '🛡️ Guard the Pond', 'pd.leave': 'Leave', 'pd.splashBtn': 'SPLASH',
      'pd.intro': "Bugs are coming to Fruckee's pond! Walk next to a bug and you swat it by yourself. Keep the pond safe for <b>10 waves</b>.",
      'pd.solo': 'Play now', 'pd.helpers': 'Frog helpers:', 'pd.level': 'Bugs:', 'pd.playNow': '▶ Play now',
      'pd.online': 'Together online (2-4 people)', 'pd.createRoom': '➕ Make a room',
      'pd.roomNote': 'More friends = more bugs, but standing close to a friend makes you both swat faster!',
      'pd.connecting': 'Connecting...', 'pd.controls': 'Controls',
      'pd.controlsText': 'Move: arrows or WASD (or click where to walk). Swatting is automatic.<br>💦 Splash (Space): hits every bug around you, then needs a few seconds to refill. Phone: joystick + 💦 button.',
      'pd.back': 'Back to town', 'pd.feedback': '💬 Feedback', 'pd.waiting': 'Waiting...', 'pd.start': '▶ Start', 'pd.cancel': 'Cancel',
      'pd.again': 'Play again', 'pd.menu': 'Menu', 'pd.easy': 'Easy', 'pd.normal': 'Normal', 'pd.hard': 'Hard',
      'pd.you': ' (you)', 'pd.host': 'host', 'pd.bot': 'frog helper', 'pd.you2': 'YOU',
      'pd.open': 'Your room is open! Waiting for friends...', 'pd.joining': "Joining {name}'s room...", 'pd.inRoom': "In {name}'s room. The host starts the game.",
      'pd.roomOf': "{name}'s room", 'pd.seatsNote': '{n}/4 people', 'pd.join': 'Join', 'pd.looking': 'looking around', 'pd.playing': 'playing',
      'pd.openRooms': 'Open rooms:', 'pd.noRooms': 'No open rooms yet. Make one!', 'pd.nobody': 'Nobody else is here right now. Make a room and wait, or play now.',
      'pd.offline': 'Online play is not available right now.', 'pd.cantConnect': 'Could not connect to the room.', 'pd.cantJoin': 'Could not join (the room may be closed).',
      'pd.closed': 'The host closed the room.', 'pd.full': 'The room is full.', 'pd.hostLeft': 'The host left, so the game ended.',
      'pd.lost': 'Lost the connection to the host.', 'pd.direct': '⚡ direct', 'pd.server': '🌐 server',
      'pd.wave': 'Wave {n}/{max}', 'pd.waveGo': 'Wave {n}!', 'pd.waveBoss': 'Wave {n}: a big beetle is coming!', 'pd.waveDone': 'Wave {n} cleared! 💧+{h}', 'pd.waveDone0': 'Wave {n} cleared!',
      'pd.win': '🎉 The pond is safe!', 'pd.lose': '😢 The bugs got the pond...', 'pd.reached': 'Reached wave {n}/{max}',
      'pd.caught': '{n} bugs', 'pd.mvp': '⭐ MVP', 'pd.team': 'Together: {n} bugs caught', 'pd.best': 'Your best: {n} bugs in one game.', 'pd.newBest': '🏆 New best: {n} bugs!',
      'pd.waitHost': 'Waiting for the host to start another game...',
      'pd.ready1': 'Arrows / WASD move · swatting is automatic · Space = 💦 splash', 'pd.ready1t': 'Joystick moves · swatting is automatic · 💦 = splash',
      'pd.ready2': 'Stand close to a friend to swat faster 💞', 'pd.notYet': 'Splash is refilling...', 'pd.fruckee': 'Fruckee',
      'pd.pick': 'Pick a power-up! (1 · 2 · 3)', 'pd.pickT': 'Pick a power-up!', 'pd.combo': 'Combo x{n}!', 'pd.bestCombo': 'best combo x{n}',
      'pd.tut1': 'Walk next to a bug!', 'pd.tut2': 'Press 💦 to splash them all!',
      'pd.pk.swat': 'Quick hands', 'pd.pkd.swat': 'Swat 15% faster', 'pd.pk.reach': 'Long arms', 'pd.pkd.reach': 'Reach 20% farther',
      'pd.pk.big': 'Big splash', 'pd.pkd.big': 'Splash 18% bigger', 'pd.pk.fast': 'Quick refill', 'pd.pkd.fast': 'Splash refills 20% faster',
      'pd.pk.shoe': 'Fast shoes', 'pd.pkd.shoe': 'Walk 12% faster', 'pd.pk.heal': 'Fresh water', 'pd.pkd.heal': 'Pond +3 (for everyone)'
    },
    ko: {
      'pd.title': '🛡️ 연못 지키기', 'pd.leave': '나가기', 'pd.splashBtn': '물폭탄',
      'pd.intro': '벌레들이 프럭키 연못으로 몰려와요! 벌레 옆으로 가면 저절로 탁 잡아요. <b>10번의 공격</b>을 막아 연못을 지켜요.',
      'pd.solo': '바로 하기', 'pd.helpers': '개구리 도우미:', 'pd.level': '벌레:', 'pd.playNow': '▶ 바로 시작',
      'pd.online': '친구들과 온라인 (2~4명)', 'pd.createRoom': '➕ 방 만들기',
      'pd.roomNote': '친구가 많을수록 벌레도 많아요. 대신 친구 가까이 있으면 둘 다 더 빨리 잡아요!',
      'pd.connecting': '연결 중...', 'pd.controls': '조작',
      'pd.controlsText': '이동: 방향키 또는 WASD (또는 갈 곳을 클릭). 벌레 잡기는 저절로 돼요.<br>💦 물폭탄 (Space): 내 주변 벌레를 모두 때려요. 쓰고 나면 몇 초 기다려야 해요. 휴대폰: 조이스틱 + 💦 버튼.',
      'pd.back': '마을로', 'pd.feedback': '💬 의견', 'pd.waiting': '기다리는 중...', 'pd.start': '▶ 시작', 'pd.cancel': '취소',
      'pd.again': '한 판 더', 'pd.menu': '메뉴', 'pd.easy': '쉬움', 'pd.normal': '보통', 'pd.hard': '어려움',
      'pd.you': ' (나)', 'pd.host': '방장', 'pd.bot': '개구리 도우미', 'pd.you2': '나',
      'pd.open': '방을 열었어요! 친구들을 기다리는 중...', 'pd.joining': '{name}님의 방에 들어가는 중...', 'pd.inRoom': '{name}님의 방이에요. 방장이 시작해요.',
      'pd.roomOf': '{name}님의 방', 'pd.seatsNote': '{n}/4명', 'pd.join': '참가', 'pd.looking': '둘러보는 중', 'pd.playing': '게임 중',
      'pd.openRooms': '열린 방:', 'pd.noRooms': '아직 열린 방이 없어요. 방을 만들어 보세요!', 'pd.nobody': '지금은 다른 사람이 없어요. 방을 만들어 기다리거나 바로 해 봐요.',
      'pd.offline': '지금은 온라인 게임을 할 수 없어요.', 'pd.cantConnect': '방에 연결하지 못했어요.', 'pd.cantJoin': '들어가지 못했어요 (방이 닫혔을 수 있어요).',
      'pd.closed': '방장이 방을 닫았어요.', 'pd.full': '방이 꽉 찼어요.', 'pd.hostLeft': '방장이 나가서 게임이 끝났어요.',
      'pd.lost': '방장과 연결이 끊겼어요.', 'pd.direct': '⚡ 직접', 'pd.server': '🌐 서버',
      'pd.wave': '{n}/{max} 웨이브', 'pd.waveGo': '{n}번째 공격!', 'pd.waveBoss': '{n}번째 공격: 커다란 딱정벌레가 와요!', 'pd.waveDone': '{n}번째 공격 막음! 💧+{h}', 'pd.waveDone0': '{n}번째 공격 막음!',
      'pd.win': '🎉 연못을 지켰어요!', 'pd.lose': '😢 벌레들이 연못을 차지했어요...', 'pd.reached': '{n}/{max} 웨이브까지 갔어요',
      'pd.caught': '{n}마리', 'pd.mvp': '⭐ MVP', 'pd.team': '다 같이 {n}마리 잡았어요', 'pd.best': '내 최고 기록: 한 판에 {n}마리.', 'pd.newBest': '🏆 새 기록: {n}마리!',
      'pd.waitHost': '방장이 한 판 더 시작하기를 기다리는 중...',
      'pd.ready1': '방향키 / WASD 이동 · 벌레 잡기는 자동 · Space = 💦 물폭탄', 'pd.ready1t': '조이스틱 이동 · 벌레 잡기는 자동 · 💦 = 물폭탄',
      'pd.ready2': '친구 가까이 있으면 더 빨리 잡아요 💞', 'pd.notYet': '물폭탄 채우는 중...', 'pd.fruckee': '프럭키',
      'pd.pick': '능력을 하나 골라요! (1 · 2 · 3)', 'pd.pickT': '능력을 하나 골라요!', 'pd.combo': '콤보 x{n}!', 'pd.bestCombo': '최고 콤보 x{n}',
      'pd.tut1': '벌레 옆으로 가요!', 'pd.tut2': '💦 물폭탄을 눌러 봐요!',
      'pd.pk.swat': '빠른 손', 'pd.pkd.swat': '15% 더 빨리 잡아요', 'pd.pk.reach': '긴 팔', 'pd.pkd.reach': '20% 더 멀리 닿아요',
      'pd.pk.big': '큰 물폭탄', 'pd.pkd.big': '물폭탄이 18% 커져요', 'pd.pk.fast': '빠른 충전', 'pd.pkd.fast': '물폭탄이 20% 빨리 차요',
      'pd.pk.shoe': '날쌘 신발', 'pd.pkd.shoe': '12% 더 빨리 걸어요', 'pd.pk.heal': '맑은 물', 'pd.pkd.heal': '연못 +3 (모두에게)'
    },
    // Tiếng Việt (no vi text = English)
    vi: {
      'pd.title': '🛡️ Bảo vệ ao', 'pd.leave': 'Rời đi', 'pd.splashBtn': 'TẠT NƯỚC', 'pd.intro': 'Bọ đang kéo đến ao của Fruckee! Đi lại gần con bọ là bạn tự đập nó. Giữ ao an toàn qua <b>10 đợt</b>.',
      'pd.solo': 'Chơi ngay', 'pd.helpers': 'Ếch giúp sức:', 'pd.level': 'Bọ:', 'pd.playNow': '▶ Chơi ngay', 'pd.online': 'Cùng chơi online (2-4 người)',
      'pd.createRoom': '➕ Tạo phòng', 'pd.roomNote': 'Càng nhiều bạn = càng nhiều bọ, nhưng đứng gần bạn bè sẽ giúp cả hai đập nhanh hơn!',
      'pd.connecting': 'Đang kết nối...', 'pd.controls': 'Điều khiển', 'pd.controlsText': 'Di chuyển: phím mũi tên hoặc WASD (hoặc bấm chuột vào chỗ muốn đi). Tự động đập bọ.<br>💦 Tạt nước (Space): trúng mọi con bọ quanh bạn, rồi cần vài giây để nạp lại. Điện thoại: cần điều khiển + nút 💦.',
      'pd.back': 'Về thị trấn', 'pd.feedback': '💬 Góp ý', 'pd.waiting': 'Đang chờ...', 'pd.start': '▶ Bắt đầu', 'pd.cancel': 'Hủy',
      'pd.again': 'Chơi lại', 'pd.menu': 'Menu', 'pd.easy': 'Dễ', 'pd.normal': 'Thường', 'pd.hard': 'Khó', 'pd.you': ' (bạn)',
      'pd.host': 'chủ phòng', 'pd.bot': 'ếch giúp sức', 'pd.you2': 'BẠN', 'pd.open': 'Phòng của bạn đã mở! Đang chờ bạn bè...',
      'pd.joining': 'Đang vào phòng của {name}...', 'pd.inRoom': 'Đang ở phòng của {name}. Chủ phòng sẽ bắt đầu trận.',
      'pd.roomOf': 'Phòng của {name}', 'pd.seatsNote': '{n}/4 người', 'pd.join': 'Vào', 'pd.looking': 'đang dạo quanh',
      'pd.playing': 'đang chơi', 'pd.openRooms': 'Phòng đang mở:', 'pd.noRooms': 'Chưa có phòng nào. Hãy tạo một phòng!',
      'pd.nobody': 'Hiện không có ai khác ở đây. Tạo phòng rồi chờ, hoặc chơi ngay.', 'pd.offline': 'Hiện chưa thể chơi online.',
      'pd.cantConnect': 'Không kết nối được với phòng.', 'pd.cantJoin': 'Không vào được (có thể phòng đã đóng).', 'pd.closed': 'Chủ phòng đã đóng phòng.',
      'pd.full': 'Phòng đã đủ người.', 'pd.hostLeft': 'Chủ phòng đã rời đi nên trận đấu kết thúc.', 'pd.lost': 'Mất kết nối với chủ phòng.',
      'pd.direct': '⚡ trực tiếp', 'pd.server': '🌐 máy chủ', 'pd.wave': 'Đợt {n}/{max}', 'pd.waveGo': 'Đợt {n}!', 'pd.waveBoss': 'Đợt {n}: một con bọ cánh cứng khổng lồ đang đến!',
      'pd.waveDone': 'Xong đợt {n}! 💧+{h}', 'pd.waveDone0': 'Xong đợt {n}!', 'pd.win': '🎉 Ao đã an toàn!', 'pd.lose': '😢 Bọ đã chiếm ao rồi...',
      'pd.reached': 'Đến được đợt {n}/{max}', 'pd.caught': '{n} con bọ', 'pd.mvp': '⭐ MVP', 'pd.team': 'Cả đội: bắt được {n} con bọ',
      'pd.best': 'Kỷ lục của bạn: {n} con bọ trong một trận.', 'pd.newBest': '🏆 Kỷ lục mới: {n} con bọ!', 'pd.waitHost': 'Đang chờ chủ phòng bắt đầu trận mới...',
      'pd.ready1': 'Mũi tên / WASD để đi · tự động đập bọ · Space = 💦 tạt nước', 'pd.ready1t': 'Cần điều khiển để đi · tự động đập bọ · 💦 = tạt nước',
      'pd.ready2': 'Đứng gần bạn bè để đập nhanh hơn 💞', 'pd.notYet': 'Đang nạp nước...', 'pd.fruckee': 'Fruckee', 'pd.pick': 'Chọn một năng lực! (1 · 2 · 3)',
      'pd.pickT': 'Chọn một năng lực!', 'pd.combo': 'Combo x{n}!', 'pd.bestCombo': 'combo cao nhất x{n}', 'pd.tut1': 'Đi lại gần một con bọ!',
      'pd.tut2': 'Bấm 💦 để tạt nước tất cả!', 'pd.pk.swat': 'Tay nhanh', 'pd.pkd.swat': 'Đập nhanh hơn 15%', 'pd.pk.reach': 'Tay dài',
      'pd.pkd.reach': 'Với xa hơn 20%', 'pd.pk.big': 'Tạt lớn', 'pd.pkd.big': 'Vùng tạt nước lớn hơn 18%', 'pd.pk.fast': 'Nạp nhanh',
      'pd.pkd.fast': 'Nạp nước nhanh hơn 20%', 'pd.pk.shoe': 'Giày nhanh', 'pd.pkd.shoe': 'Đi nhanh hơn 12%', 'pd.pk.heal': 'Nước mát',
      'pd.pkd.heal': 'Ao +3 (cho mọi người)'
    }
  });
})();

(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const $ = id => document.getElementById(id);
  const { sb, esc } = VALP;
  const params = new URLSearchParams(location.search);
  const TEST = params.get('test') && !/github\.io$/i.test(location.hostname);   // ?test=1: local test page only

  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (!me && TEST) me = { game_name: params.get('name') || 'Tester', character_id: 'guest_boy', sprite_url: null, is_guest: true };
  if (!me) { location.replace('login.html'); return; }
  const spriteOf = (url, charId) => url || (charId ? `images/character/${charId}_pixel.png` : 'images/character/guest_boy_pixel.png');
  const MY_SPRITE = spriteOf(me.sprite_url, me.character_id);
  const BEST_KEY = 'valp_best_pond';
  const getBest = () => { try { return parseInt(localStorage.getItem(BEST_KEY), 10) || 0; } catch (e) { return 0; } };

  // ---------- the field ----------
  const W = 640, H = 360, HUD = 30;
  const PX = 320, PY = 200, RX = 66, RY = 42;       // the pond (an ellipse)
  const PR = 9;                                     // player radius (feet)
  const SPEED = 104;
  const SWAT_R = 40, SWAT_CD = 0.55, SWAT_CD_FRIEND = 0.36, FRIEND_R = 72;
  const SPLASH_R = 66, SPLASH_DMG = 2, SPLASH_CD = 5;
  const TONGUE_R = 120, TONGUE_CD = 2.6;
  const WAVES = 10, PICK_T = 9;
  // bug kinds: emoji, hit points, speed, bite (pond damage), size, wobble size and wobble speed
  const KINDS = [
    { e: '🪰', hp: 1, sp: 50, bite: 1, size: 17, amp: 10, wf: 0.09 },
    { e: '🐞', hp: 2, sp: 36, bite: 1, size: 18, amp: 4, wf: 0.05 },
    { e: '🦟', hp: 1, sp: 64, bite: 1, size: 17, amp: 22, wf: 0.07 },
    { e: '🐛', hp: 3, sp: 23, bite: 2, size: 19, amp: 6, wf: 0.04 },
    { e: '🪲', hp: 10, sp: 17, bite: 5, size: 30, amp: 0, wf: 0 }
  ];
  const LEVELS = {
    easy: { count: 0.6, sp: 0.8, pond: 20 },
    normal: { count: 0.85, sp: 1, pond: 15 },
    hard: { count: 1.05, sp: 1.1, pond: 12 }
  };
  const HELP_NAMES = ['Ribbit', 'Croaky', 'Hoppy'];
  // between waves everyone picks 1 of 3 power-ups for themselves (at most 3 of each); 'heal' helps the whole team
  const PERKS = [['swat', '🖐️'], ['reach', '📏'], ['big', '🌊'], ['fast', '⏱️'], ['shoe', '👟'], ['heal', '💧']];
  const PERK_EMOJI = Object.fromEntries(PERKS);
  const pk0 = () => ({ swat: 0, reach: 0, big: 0, fast: 0, shoe: 0 });
  const swatCd = p => (p.friend ? SWAT_CD_FRIEND : SWAT_CD) * Math.pow(0.85, p.pk.swat);
  const swatR = p => SWAT_R * (1 + 0.2 * p.pk.reach);
  const splashR = p => SPLASH_R * (1 + 0.18 * p.pk.big);
  const splashCd = p => SPLASH_CD * Math.pow(0.8, p.pk.fast);
  const speedOf = p => SPEED * (1 + 0.12 * p.pk.shoe);

  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const rnd = (a, b) => a + Math.random() * (b - a);
  // distance from the pond centre to the water's edge, in direction a
  const edgeAt = a => RX * RY / Math.sqrt((RY * Math.cos(a)) ** 2 + (RX * Math.sin(a)) ** 2);
  // distance from the pond centre to just outside the field, in direction a (where bugs start)
  function startAt(a) {
    const c = Math.cos(a), s = Math.sin(a);
    const tx = c > 1e-6 ? (W + 12 - PX) / c : c < -1e-6 ? (-12 - PX) / c : 1e9;
    const ty = s > 1e-6 ? (H + 12 - PY) / s : s < -1e-6 ? (HUD - 6 - PY) / s : 1e9;
    return Math.min(tx, ty);
  }
  // a bug is stored as (angle, distance to the centre); its wobble only depends on the distance, so every screen agrees
  function bugXY(b) {
    const K = KINDS[b.k], c = Math.cos(b.a), s = Math.sin(b.a);
    const fade = clamp((b.d - b.r) / 40, 0, 1);
    const w = K.amp * Math.sin(b.d * K.wf + b.ph) * fade;
    return [PX + c * b.d - s * w, PY + s * b.d + c * w];
  }
  // keep a player on the grass: inside the field and out of the water
  function slide(p, dx, dy) {
    p.x = clamp(p.x + dx, 10, W - 10);
    p.y = clamp(p.y + dy, HUD + 44, H - 6);
    const ex = (p.x - PX) / (RX + PR), ey = (p.y - PY) / (RY + PR * 0.6), e = Math.hypot(ex, ey);
    if (e < 1) {
      const a = Math.atan2(ey, ex);
      p.x = PX + Math.cos(a) * (RX + PR); p.y = PY + Math.sin(a) * (RY + PR * 0.6);
    }
  }
  const faceOf = (vx, vy, f) => (Math.abs(vx) < 1 && Math.abs(vy) < 1) ? f : Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? 1 : 2) : (vy < 0 ? 3 : 0);

  // ---------- sprites ----------
  const loadImg = src => new Promise(res => {
    if (!src) return res(null);
    const i = new Image(); let done = false;
    const fin = r => { if (done) return; done = true; clearTimeout(tm); res(r); };
    const tm = setTimeout(() => fin(null), 5000);
    i.onload = () => fin(i); i.onerror = () => fin(null); i.src = src;
  });
  const sprCache = new Map();
  function charSprite(charId, url) {
    const key = (charId || '') + '|' + (url || '');
    if (sprCache.has(key)) return sprCache.get(key);
    const s = { img: null, sheet: false };
    sprCache.set(key, s);
    (async () => {
      if (charId) { const im = await loadImg(`images/character/${charId}_walk.png`); if (im) { s.img = im; s.sheet = true; return; } }
      const im = await loadImg(url || spriteOf(null, charId)); if (im) s.img = im;
    })();
    return s;
  }
  const FRUCKEE = charSprite('fruckee', null);
  // a little frog helper (our own drawing), 2 frames (hop)
  function makeFrog() {
    const c = document.createElement('canvas'); c.width = 64; c.height = 32;
    const g = c.getContext('2d');
    for (let f = 0; f < 2; f++) {
      const ox = f * 32, oy = f ? -2 : 0;
      const blob = (x, y, rx, ry, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(ox + x, oy + y, rx, ry, 0, 0, 7); g.fill(); };
      blob(16, 23, 11, 8, '#1d2340'); blob(16, 23, 10, 7, '#51cf66');
      blob(16, 26, 6, 3.5, '#d3f9d8');
      blob(10, 15, 5, 5, '#1d2340'); blob(22, 15, 5, 5, '#1d2340');
      blob(10, 15, 4, 4, '#51cf66'); blob(22, 15, 4, 4, '#51cf66');
      blob(10, 15, 2.6, 2.6, '#ffffff'); blob(22, 15, 2.6, 2.6, '#ffffff');
      blob(10.5, 15.5, 1.3, 1.3, '#1d2340'); blob(22.5, 15.5, 1.3, 1.3, '#1d2340');
      g.strokeStyle = '#1d2340'; g.lineWidth = 1; g.beginPath(); g.arc(ox + 16, oy + 21, 4, 0.3, Math.PI - 0.3); g.stroke();
      g.fillStyle = '#ff8787'; g.fillRect(ox + 7, oy + 20, 2, 1); g.fillRect(ox + 23, oy + 20, 2, 1);
      blob(7, 30, 4, 2, '#2f9e44'); blob(25, 30, 4, 2, '#2f9e44');
    }
    return c;
  }
  const FROG = makeFrog();

  // ---------- canvas ----------
  const cv = $('game'), ctx = cv.getContext('2d');
  let k = 2;
  function resize() {
    const fit = VALPTouch.place(cv, W, H, { side: 150, bottom: 150, top: 52 });
    k = Math.max(1, Math.ceil(fit * Math.min(devicePixelRatio || 1, 2)));
    cv.width = W * k; cv.height = H * k;
  }
  addEventListener('resize', resize); resize();
  VALPTouch.onChange(resize);
  VALPTouch.preferLandscape();
  const fx = VALPFx.create();

  // the meadow and the pond, drawn once
  const BG = document.createElement('canvas'); BG.width = W; BG.height = H;
  (() => {
    const g = BG.getContext('2d');
    g.fillStyle = '#7cc46a'; g.fillRect(0, 0, W, H);
    let seed = 11; const rr = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 40; i++) {               // lighter and darker grass patches
      const x = rr() * W, y = HUD + rr() * (H - HUD);
      g.fillStyle = rr() < 0.5 ? 'rgba(255,255,255,.07)' : 'rgba(30,80,30,.08)';
      g.beginPath(); g.ellipse(x, y, 20 + rr() * 30, 8 + rr() * 8, 0, 0, 7); g.fill();
    }
    for (let i = 0; i < 700; i++) { g.fillStyle = rr() < 0.5 ? '#6bb35a' : '#8fd17c'; g.fillRect(Math.floor(rr() * W), HUD + Math.floor(rr() * (H - HUD)), 1, 2 + Math.floor(rr() * 2)); }
    const flowerCols = ['#ffffff', '#ffd43b', '#ff8787', '#e599f7'];
    for (let i = 0; i < 46; i++) {                // little flowers
      const x = Math.floor(rr() * W), y = HUD + 8 + Math.floor(rr() * (H - HUD - 12));
      if (Math.hypot((x - PX) / (RX + 20), (y - PY) / (RY + 16)) < 1) continue;
      g.fillStyle = flowerCols[Math.floor(rr() * 4)];
      g.fillRect(x - 1, y, 1, 1); g.fillRect(x + 1, y, 1, 1); g.fillRect(x, y - 1, 1, 1); g.fillRect(x, y + 1, 1, 1);
      g.fillStyle = '#ffd43b'; g.fillRect(x, y, 1, 1);
    }
    // the pond: sand edge, water, lighter middle
    g.fillStyle = '#d9c28a'; g.beginPath(); g.ellipse(PX, PY, RX + 6, RY + 5, 0, 0, 7); g.fill();
    g.fillStyle = '#1d2340'; g.beginPath(); g.ellipse(PX, PY, RX + 1, RY + 1, 0, 0, 7); g.fill();
    g.fillStyle = '#3b8fd9'; g.beginPath(); g.ellipse(PX, PY, RX, RY, 0, 0, 7); g.fill();
    g.fillStyle = '#5aa9ea'; g.beginPath(); g.ellipse(PX - 6, PY - 4, RX - 14, RY - 10, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.35)';
    [[-34, -14, 10], [20, -22, 8], [30, 12, 12], [-20, 18, 7]].forEach(([dx, dy, w]) => g.fillRect(PX + dx, PY + dy, w, 1));
    // lily pads (the middle one is Fruckee's)
    const pad = (x, y, r) => {
      g.fillStyle = '#1d2340'; g.beginPath(); g.ellipse(x, y, r + 1, r * 0.6 + 1, 0, 0, 7); g.fill();
      g.fillStyle = '#40c057'; g.beginPath(); g.ellipse(x, y, r, r * 0.6, 0, 0.35, Math.PI * 2 - 0.05); g.lineTo(x, y); g.fill();
      g.fillStyle = '#69db7c'; g.beginPath(); g.ellipse(x - r * 0.2, y - r * 0.12, r * 0.5, r * 0.28, 0, 0, 7); g.fill();
    };
    pad(PX, PY + 6, 17); pad(PX - 42, PY - 10, 8); pad(PX + 40, PY + 16, 7); pad(PX + 30, PY - 22, 6);
    g.fillStyle = '#ffa8d9'; g.fillRect(PX + 29, PY - 25, 3, 3); g.fillStyle = '#fff'; g.fillRect(PX + 30, PY - 24, 1, 1);
    // reeds around the edge
    for (const [dx, dy] of [[-70, -10], [-66, 4], [68, -6], [64, 10], [-20, -44], [24, 44], [-40, 38]]) {
      for (let j = 0; j < 3; j++) {
        const x = PX + dx + j * 3 - 3, y = PY + dy;
        g.fillStyle = '#2b8a3e'; g.fillRect(x, y - 12 - j * 2, 1, 12 + j * 2);
        if (j === 1) { g.fillStyle = '#8b5a2b'; g.fillRect(x - 1, y - 18, 3, 6); }
      }
    }
  })();

  // ---------- sound (tiny Web Audio beeps, no files) ----------
  let AC = null, soundOn = true, quiet = false;
  try { soundOn = localStorage.getItem('valp_pond_sound') !== '0'; } catch (e) { /* ignore */ }
  const paintSound = () => { $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; };
  paintSound();
  $('soundBtn').onclick = () => { soundOn = !soundOn; try { localStorage.setItem('valp_pond_sound', soundOn ? '1' : '0'); } catch (e) { /* ignore */ } paintSound(); };
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  addEventListener('pointerdown', () => ac(), { once: true });
  addEventListener('keydown', () => ac(), { once: true });
  function tone(f0, f1, dur, type = 'square', vol = 0.06, delay = 0) {
    if (!soundOn || quiet) return; const a = ac(); if (!a) return;
    const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, freq, vol) {
    if (!soundOn || quiet) return; const a = ac(); if (!a) return;
    const n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
    s.buffer = buf; s.connect(f); f.connect(g); g.connect(a.destination); s.start();
  }
  const SND = {
    swat: () => noise(0.05, 2500, 0.08),
    pop: () => tone(520, 900, 0.08, 'square', 0.04),
    splash: () => { noise(0.3, 700, 0.16); tone(300, 120, 0.25, 'sine', 0.06); },
    tongue: () => tone(200, 700, 0.1, 'triangle', 0.05),
    bite: () => tone(260, 80, 0.22, 'sawtooth', 0.05),
    wave: () => [440, 554, 659].forEach((f, i) => tone(f, f, 0.12, 'square', 0.04, i * 0.09)),
    clear: () => [523, 659, 784].forEach((f, i) => tone(f, f, 0.14, 'triangle', 0.06, i * 0.1)),
    win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.16, 'square', 0.05, i * 0.12)),
    lose: () => [392, 330, 262].forEach((f, i) => tone(f, f * 0.98, 0.2, 'triangle', 0.06, i * 0.16))
  };

  // ---------- little bits of state for the extras ----------
  let combo = 0, lastKillAt = 0, bestCombo = 0;
  let tut = 0;                    // first game only: 1 = walk to a bug, 2 = try the splash, 0 = done
  const TUT_KEY = 'valp_pond_tut';
  function tutStart() { try { tut = localStorage.getItem(TUT_KEY) ? 0 : 1; } catch (e) { tut = 0; } }
  function tutNext(n) { tut = n; if (!n) { try { localStorage.setItem(TUT_KEY, '1'); } catch (e) { /* ignore */ } } }
  let perkShownFor = 0, perkOffer = [];

  // ---------- input ----------
  const keys = {};
  const pad = { t: 0 };
  let walkTo = null;              // { x, y } where the player clicked (desktop: click to walk)
  addEventListener('keydown', e => {
    keys[e.key.toLowerCase()] = true;
    if (e.key.startsWith('Arrow') || e.key === ' ') e.preventDefault();
    if (!$('perks').hidden && /^[123]$/.test(e.key)) choosePerk(perkOffer[+e.key - 1]);
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  addEventListener('blur', () => { for (const x in keys) keys[x] = false; pad.t = 0; });
  const isTouch = VALPTouch.isTouch;
  const stick = VALPTouch.stick($('stick'));
  VALPTouch.bindButtons('#pad button', pad);
  cv.addEventListener('pointerdown', e => {
    if (!G || G.phase === 'over' || isTouch) return;
    const r = cv.getBoundingClientRect();
    walkTo = { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
    e.preventDefault();
  });
  cv.addEventListener('contextmenu', e => e.preventDefault());
  function moveInput(p) {
    let x = 0, y = 0;
    if (keys['arrowleft'] || keys['a']) x -= 1;
    if (keys['arrowright'] || keys['d']) x += 1;
    if (keys['arrowup'] || keys['w']) y -= 1;
    if (keys['arrowdown'] || keys['s']) y += 1;
    if (x || y) walkTo = null;
    if (stick.on && Math.hypot(stick.x, stick.y) > 0.22) {
      // 16 directions only (fewer "my direction changed" messages online)
      const a = Math.round(Math.atan2(stick.y, stick.x) / (Math.PI / 8)) * (Math.PI / 8);
      const m = Math.min(1, Math.hypot(stick.x, stick.y)) > 0.7 ? 1 : 0.6;
      x = Math.cos(a) * m; y = Math.sin(a) * m;
      if (Math.abs(x) < 1e-6) x = 0; if (Math.abs(y) < 1e-6) y = 0;
      walkTo = null;
    } else if (walkTo && p) {
      const dx = walkTo.x - p.x, dy = walkTo.y - p.y + 6, d = Math.hypot(dx, dy);
      if (d < 4) walkTo = null;
      else { const a = Math.round(Math.atan2(dy, dx) / (Math.PI / 8)) * (Math.PI / 8); x = Math.cos(a); y = Math.sin(a); }
    } else { const l = Math.hypot(x, y); if (l > 0) { x /= l; y /= l; } }
    return { x, y };
  }
  const splashHeld = () => !!(keys[' '] || keys['j'] || keys['enter'] || pad.t);

  // ---------- the game ----------
  // G.seats[i]: { n, bot, char, sprite, x, y, vx, vy, face, cd, scd, caught, anim, net, ai, friend }
  // G.bugs: Map id -> { id, k, a, d, r, ph, hp, max, sp }
  let G = null;
  let mode = 'menu';           // menu | solo | host | guest
  let bugN = 0, evN = 0;

  function newGame(seats, opt) {
    const L = LEVELS[opt.level] || LEVELS.normal;
    const g = {
      seats: seats.map((s, i) => {
        const a = -Math.PI / 2 + i * (Math.PI * 2 / seats.length) + 0.4;
        const x = PX + Math.cos(a) * (RX + 30), y = PY + Math.sin(a) * (RY + 26);
        return { n: s.n, bot: !!s.bot, char: s.char || null, sprite: s.sprite || null, x, y, vx: 0, vy: 0, face: 0,
          cd: 0, scd: 0, caught: 0, anim: 0, friend: false, home: a, pk: pk0(), picked: 0, ai: { think: 0, tid: null }, spr: s.bot ? null : charSprite(s.char, s.sprite) };
      }),
      bugs: new Map(), level: opt.level, L, pond: L.pond, pondMax: L.pond, wave: 0, phase: 'cd', t: 3,
      spawnLeft: 0, spawnT: 0, spawnGap: 1, focus: newFocus(), caught: 0, tongue: 1.5, waveT: 0, frog: null,
      ev: [], seenEv: new Set(), gid: opt.gid || 0, mySeat: -1, won: false
    };
    g.mySeat = g.seats.findIndex(s => !s.bot && s.n === me.game_name);
    return g;
  }

  // ---- waves ----
  function waveKinds(w) {
    const list = [0];
    if (w >= 2) list.push(1);
    if (w >= 3) list.push(2);
    if (w >= 4) list.push(3);
    return list;
  }
  // the two sides most bugs of the next wave come from (shown as arrows before it starts)
  function newFocus() { const a0 = rnd(0, Math.PI * 2); return [a0, a0 + Math.PI * rnd(0.6, 1.4)]; }
  function perkOffers(g, p) {
    const pool = PERKS.map(x => x[0]).filter(id => id === 'heal' ? g.pond < g.pondMax : p.pk[id] < 3);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    return pool.slice(0, 3);
  }
  // host / solo: give seat i the power-up it picked after wave w
  function applyPerk(g, i, id, w) {
    const p = g.seats[i];
    if (!p || p.picked >= w || !PERK_EMOJI[id]) return;
    p.picked = w;
    if (id === 'heal') g.pond = Math.min(g.pondMax, g.pond + 3);
    else p.pk[id] = Math.min(3, p.pk[id] + 1);
    pushEv(g, { t: 'p', by: i, pk: id });
  }
  function startWave(g) {
    g.wave++;
    const crowd = 0.25 + 0.75 * g.seats.length;      // 1 player 1x, 2 = 1.75x, 4 = 3.25x
    // later waves grow a bit faster, because everyone has power-ups by then
    g.spawnLeft = Math.round((3 + g.wave * 2.2) * (1 + 0.045 * (g.wave - 1)) * crowd * g.L.count);
    g.spawnGap = (12 + g.wave * 1.4) / g.spawnLeft;
    g.spawnT = 0.6;
    g.boss = g.wave === 5 ? 1 : g.wave === WAVES ? (g.seats.length > 1 ? 2 : 1) : g.wave >= 8 ? 1 : 0;
    g.phase = 'wave'; g.waveT = 0;
    pushEv(g, { t: 'w', w: g.wave, b: g.boss ? 1 : 0 });
  }
  function spawnBug(g, kind) {
    const L = g.L, K = KINDS[kind];
    const a = Math.random() < 0.3 ? rnd(0, Math.PI * 2) : g.focus[bugN % 2] + rnd(-0.45, 0.45);
    const extraHp = kind === 4 ? 2 * (g.seats.length - 1) + Math.floor(g.wave / 5) * 2 : (g.wave >= 7 && kind !== 2 && Math.random() < 0.3 ? 1 : 0);
    const b = { id: ++bugN, k: kind, a, d: startAt(a), r: edgeAt(a), ph: rnd(0, 6.28), hp: K.hp + extraHp, max: K.hp + extraHp, sp: K.sp * L.sp * (1 + 0.015 * (g.wave - 1)) * rnd(0.9, 1.1) };
    g.bugs.set(b.id, b);
  }
  function pushEv(g, e) { e.id = ++evN; e.at = performance.now(); g.ev.push(e); showEv(g, e); }

  // hurt a bug; by = seat index, or -1 for Fruckee
  function hurt(g, b, dmg, by, how) {
    b.hp -= dmg;
    const [x, y] = bugXY(b);
    const dead = b.hp <= 0;
    if (dead) {
      g.bugs.delete(b.id);
      g.caught++;
      if (by >= 0 && g.seats[by]) g.seats[by].caught++;
    }
    pushEv(g, { t: 'h', b: b.id, by, x: Math.round(x), y: Math.round(y), k: dead ? 1 : 0, h: how, kind: b.k });
  }
  function nearestBug(g, x, y, r) {
    let best = null, bd = r;
    for (const b of g.bugs.values()) {
      const [bx, by] = bugXY(b);
      const d = Math.hypot(bx - x, by - (y - 6));
      if (d < bd) { bd = d; best = b; }
    }
    return best;
  }
  function splashAt(g, i) {
    const p = g.seats[i];
    if (!p || p.scd > 0) return false;
    p.scd = splashCd(p);
    const r = splashR(p);
    pushEv(g, { t: 's', by: i, x: Math.round(p.x), y: Math.round(p.y), r: Math.round(r) });
    for (const b of [...g.bugs.values()]) {
      const [bx, by] = bugXY(b);
      if (Math.hypot(bx - p.x, by - (p.y - 6)) < r) hurt(g, b, SPLASH_DMG, i, 1);
    }
    return true;
  }

  // helper frog: go to the bug that will reach the pond first (and is not too far away), splash when it pays off
  function botStep(g, i, dt) {
    const p = g.seats[i], ai = p.ai;
    ai.think -= dt;
    if (ai.think <= 0 || (ai.tid && !g.bugs.has(ai.tid))) {
      ai.think = rnd(0.25, 0.5);
      let best = null, bs = 1e9;
      for (const b of g.bugs.values()) {
        const [bx, by] = bugXY(b);
        // time until it bites + time for me to get there; others already chasing it count against it
        let s = (b.d - b.r) / b.sp + Math.hypot(bx - p.x, by - p.y) / SPEED * 1.2;
        for (let j = 0; j < g.seats.length; j++) if (j !== i && g.seats[j].ai.tid === b.id) s += 2.5;
        if (s < bs) { bs = s; best = b; }
      }
      ai.tid = best ? best.id : null;
    }
    let tx, ty;
    const b = ai.tid && g.bugs.get(ai.tid);
    if (b) {
      const [bx, by] = bugXY(b);
      // stand a little on the pond side of the bug
      tx = bx - Math.cos(b.a) * 10; ty = by - Math.sin(b.a) * 10 + 6;
    } else {
      tx = PX + Math.cos(p.home) * (RX + 34); ty = PY + Math.sin(p.home) * (RY + 30);
    }
    let mx = tx - p.x, my = ty - p.y;
    const md = Math.hypot(mx, my);
    if (md < 8) { mx = 0; my = 0; } else { mx /= md; my /= md; }
    p.vx = mx * speedOf(p) * 0.92; p.vy = my * speedOf(p) * 0.92;
    slide(p, p.vx * dt, p.vy * dt);
    p.face = faceOf(p.vx, p.vy, p.face);
    if (p.scd <= 0) {
      let n = 0;
      for (const q of g.bugs.values()) { const [bx, by] = bugXY(q); if (Math.hypot(bx - p.x, by - (p.y - 6)) < splashR(p) * 0.85) n++; }
      if (n >= 3 || (n >= 1 && g.pond <= 3)) splashAt(g, i);
    }
  }

  // every player (people and frogs) swats the nearest bug by themselves
  function autoSwat(g, dt) {
    for (let i = 0; i < g.seats.length; i++) {
      const p = g.seats[i];
      if (p.gone) continue;
      p.friend = g.seats.length === 1 || g.seats.some((q, j) => j !== i && !q.gone && Math.hypot(q.x - p.x, q.y - p.y) < FRIEND_R);
      p.cd = Math.max(0, p.cd - dt);
      p.scd = Math.max(0, p.scd - dt);
      if (p.cd > 0 || g.phase !== 'wave') continue;
      const b = nearestBug(g, p.x, p.y, swatR(p));
      if (!b) continue;
      p.cd = swatCd(p);
      const [bx] = bugXY(b);
      p.face = bx < p.x ? 1 : 2;
      p.swatT = 0.15;
      hurt(g, b, 1, i, 0);
    }
  }

  // bugs crawl / fly in; on the host a bug that reaches the water bites the pond
  function bugsStep(g, dt, judge) {
    for (const b of [...g.bugs.values()]) {
      b.d = Math.max(b.r, b.d - b.sp * dt);
      if (b.d <= b.r + 0.5) {
        if (!judge) continue;
        g.bugs.delete(b.id);
        g.pond = Math.max(0, g.pond - KINDS[b.k].bite);
        const [x, y] = bugXY(b);
        pushEv(g, { t: 'b', b: b.id, x: Math.round(x), y: Math.round(y), n: KINDS[b.k].bite });
      }
    }
  }

  // ---- events (also how guests learn what happened) ----
  function showEv(g, e) {
    if (g.seenEv.has(e.id)) return;
    g.seenEv.add(e.id);
    if (e.t === 'h') {
      if (!e.k) { const b = g.bugs.get(e.b); if (b) b.flash = 0.12; }
      else { g.bugs.delete(e.b); g.seenEv.add('dead' + e.b); }
      const mine = e.by === g.mySeat && e.by >= 0;
      if (e.h === 2) {               // Fruckee's tongue
        g.tongueFx = { x: e.x, y: e.y, t: 0.22 };
        if (!quiet) SND.tongue();
      }
      if (e.k) {
        fx.sparks(e.x, e.y, { n: e.kind === 4 ? 26 : 10, colors: ['#ffffff', '#ffe066', '#b2f2bb'], speed: 90, life: 0.4, size: 2, gravity: 120 });
        fx.text(e.x, e.y - 8, e.kind === 4 ? '💥' : '✨', { size: e.kind === 4 ? 18 : 10, life: 0.6, rise: 18 });
        if (mine) {
          // a combo: bugs caught quickly one after another
          const t = performance.now();
          combo = t - lastKillAt < 1300 ? combo + 1 : 1; lastKillAt = t; bestCombo = Math.max(bestCombo, combo);
          if (!quiet) tone(520 + Math.min(combo, 10) * 55, 900 + Math.min(combo, 10) * 80, 0.08, 'square', 0.04);
          VALPTouch.buzz(10);
          const me1 = g.seats[g.mySeat];
          if (combo >= 3 && me1) fx.text(me1.x, me1.y - 58, tr('pd.combo', { n: combo }), { color: combo >= 8 ? '#ff922b' : '#ffd166', size: 9 + Math.min(combo, 9), life: 0.8, rise: 20 });
          if (tut === 1) tutNext(2);
          if (e.kind === 4) { fx.shake(3, 0.2); fx.zoom(0.04, 0.2, e.x, e.y); }
        }
        if (e.kind === 4) g.frog = { e: '😆', t: 1.4 };
      } else {
        fx.sparks(e.x, e.y, { n: 4, colors: ['#ffffff'], speed: 50, life: 0.25, size: 2, gravity: 0 });
        if (mine) SND.swat();
      }
      if (e.h === 0) {               // the swat: a little white arc at the player's hand
        const p = g.seats[e.by];
        if (p) { p.swatT = 0.15; p.face = e.x < p.x ? 1 : 2; }
      }
    } else if (e.t === 's') {
      const r = e.r || SPLASH_R;
      fx.ring(e.x, e.y - 6, { color: '#a5d8ff', r, life: 0.4, width: 4 });
      fx.ring(e.x, e.y - 6, { color: '#ffffff', r: r * 0.6, life: 0.3, width: 2 });
      fx.sparks(e.x, e.y - 6, { n: 26, colors: ['#74c0fc', '#a5d8ff', '#ffffff'], speed: 160, life: 0.5, size: 3, gravity: 220, up: 60 });
      if (!quiet) SND.splash();
      if (e.by === g.mySeat) VALPTouch.buzz(30);
    } else if (e.t === 'b') {
      g.bugs.delete(e.b); g.seenEv.add('dead' + e.b);
      fx.sparks(e.x, e.y, { n: 12, colors: ['#ff6b6b', '#74c0fc', '#ffffff'], speed: 80, life: 0.45, size: 2, gravity: 150 });
      fx.text(e.x, e.y - 10, '-' + e.n + '💧', { color: '#ff6b6b', size: 11, life: 0.9 });
      fx.shake(2 + e.n, 0.2); if (!quiet) SND.bite(); VALPTouch.buzz(25);
      g.pondHit = 0.3;
      g.frog = { e: '😣', t: 1.2 };
    } else if (e.t === 'p') {
      const p = g.seats[e.by];
      if (p) fx.text(p.x, p.y - 60, PERK_EMOJI[e.pk] || '✨', { size: 16, life: 1.1, rise: 24 });
      if (e.pk === 'heal') fx.sparks(PX, PY, { n: 14, colors: ['#74c0fc', '#ffffff'], speed: 90, life: 0.5, size: 2, gravity: 60 });
    } else if (e.t === 'w') {
      g.waveT = 0;
      if (tut && e.w >= 4) tutNext(0);
      g.banner = { text: e.b ? tr('pd.waveBoss', { n: e.w }) : tr('pd.waveGo', { n: e.w }), t: 1.8 };
      if (!quiet) SND.wave();
    } else if (e.t === 'c') {
      g.banner = { text: tr(e.h ? 'pd.waveDone' : 'pd.waveDone0', { n: e.w, h: e.h }), t: 2.2 };
      if (!quiet) SND.clear();
      g.frog = { e: '🎵', t: 1.8 };
      fx.sparks(PX, PY, { n: 20, colors: ['#74c0fc', '#ffffff', '#ffe066'], speed: 120, life: 0.6, size: 3, gravity: 80 });
    }
  }

  // the host's / solo step (the real game)
  function hostStep(g, dt) {
    const now = performance.now();
    if (g.phase === 'cd') { g.t -= dt; if (g.t <= 0) startWave(g); }
    else if (g.phase === 'break') {
      g.t -= dt;
      // everyone has picked: no need to wait for the clock
      if (g.t > 1.2 && g.seats.every(p => p.bot || p.gone || p.picked >= g.wave)) g.t = 1.2;
      if (g.t <= 0) startWave(g);
    }
    else if (g.phase === 'wave') {
      g.spawnT -= dt;
      while (g.spawnLeft > 0 && g.spawnT <= 0) {
        g.spawnT += g.spawnGap;
        g.spawnLeft--;
        if (g.boss && g.spawnLeft < Math.round(g.spawnGap ? 8 / g.spawnGap : 4) + g.boss * 2) { g.boss--; spawnBug(g, 4); }
        else { const ks = waveKinds(g.wave); spawnBug(g, ks[Math.floor(Math.random() * ks.length)]); }
      }
      if (g.spawnLeft <= 0 && g.bugs.size === 0 && g.pond > 0) {
        if (g.wave >= WAVES) { g.won = true; endGame(g); return; }
        const heal = Math.min(2, g.pondMax - g.pond);
        g.pond += heal;
        g.phase = 'break'; g.t = PICK_T;
        g.focus = newFocus();
        pushEv(g, { t: 'c', w: g.wave, h: heal });
        g.seats.forEach((p, i) => { if (p.bot || (i === g.mySeat && autoMe)) { const o = perkOffers(g, p); if (o.length) applyPerk(g, i, o[Math.floor(Math.random() * o.length)], g.wave); } });
      }
    }
    for (let i = 0; i < g.seats.length; i++) {
      const p = g.seats[i];
      if (p.swatT) p.swatT = Math.max(0, p.swatT - dt);
      p.anim += dt * (Math.hypot(p.vx, p.vy) > 5 ? 1 : 0);
      if (i === g.mySeat && !autoMe) continue;
      if (p.bot || (i === g.mySeat && autoMe)) { botStep(g, i, dt); continue; }
      // a guest: they move themselves; here we carry them along by their last speed until the next note
      const n = p.net;
      if (n) {
        const age = Math.min(0.6, (now - n.at) / 1000);
        const tx = n.x + n.vx * age, ty = n.y + n.vy * age;
        p.vx = n.vx; p.vy = n.vy;
        const f = Math.min(1, dt * 14);
        slide(p, (tx - p.x) * f, (ty - p.y) * f);
        p.face = n.f != null ? n.f : faceOf(p.vx, p.vy, p.face);
      }
    }
    if (!autoMe) myStep(g, dt);
    bugsStep(g, dt, true);
    autoSwat(g, dt);
    // Fruckee helps a little from his lily pad
    if (g.phase === 'wave') {
      g.tongue -= dt;
      if (g.tongue <= 0) {
        const b = nearestBug(g, PX, PY + 6, TONGUE_R);
        if (b) { g.tongue = TONGUE_CD; hurt(g, b, 1, -1, 2); } else g.tongue = 0.3;
      }
    }
    if (g.pond <= 0) { g.won = false; endGame(g); return; }
    g.ev = g.ev.filter(e => now - e.at < 1500);
    tickLocal(g, dt);
  }
  function tickLocal(g, dt) {
    if (g.phase === 'wave') g.waveT += dt;
    if (g.frog) { g.frog.t -= dt; if (g.frog.t <= 0) g.frog = null; }
    if (g.banner) { g.banner.t -= dt; if (g.banner.t <= 0) g.banner = null; }
    if (g.tongueFx) { g.tongueFx.t -= dt; if (g.tongueFx.t <= 0) g.tongueFx = null; }
    if (g.pondHit) g.pondHit = Math.max(0, g.pondHit - dt);
    for (const b of g.bugs.values()) if (b.flash) b.flash = Math.max(0, b.flash - dt);
  }

  // my own player (every mode): move, and splash from my own keys / button
  let lastWarnAt = 0, autoMe = false;
  function myStep(g, dt) {
    const i = g.mySeat; if (i < 0) return;
    const p = g.seats[i];
    const m = g.phase !== 'over' ? moveInput(p) : { x: 0, y: 0 };
    p.vx = m.x * speedOf(p); p.vy = m.y * speedOf(p);
    slide(p, p.vx * dt, p.vy * dt);
    if (!p.swatT) p.face = faceOf(p.vx, p.vy, p.face);
    if (!splashHeld() || g.phase === 'over' || g.phase === 'cd') return;
    if (p.scd > 0) { if (performance.now() - lastWarnAt > 1200) { lastWarnAt = performance.now(); fx.text(p.x, p.y - 44, tr('pd.notYet'), { color: '#1d2340', size: 9, life: 0.9 }); } return; }
    if (mode === 'guest') {
      p.scd = splashCd(p);
      showEv(g, { id: 'mine' + (++evN), t: 's', by: i, x: Math.round(p.x), y: Math.round(p.y), r: splashR(p) });
      sendNet('sp', { x: Math.round(p.x), y: Math.round(p.y) }, true);
    } else splashAt(g, i);
    if (tut === 2) tutNext(0);
  }

  // a guest's step: my player for real, bugs and the others carried along between snapshots
  function guestStep(g, dt) {
    const now = performance.now();
    if (g.phase === 'cd' || g.phase === 'break') g.t = Math.max(0, g.t - dt);
    for (let i = 0; i < g.seats.length; i++) {
      const p = g.seats[i];
      if (p.swatT) p.swatT = Math.max(0, p.swatT - dt);
      p.anim += dt * (Math.hypot(p.vx, p.vy) > 5 ? 1 : 0);
      if (i === g.mySeat) { p.scd = Math.max(0, p.scd - dt); continue; }
      const n = p.net; if (!n) continue;
      const age = Math.min(0.5, (now - n.at) / 1000);
      const tx = n.x + n.vx * age, ty = n.y + n.vy * age;
      const f = Math.min(1, dt * 12);
      p.x += (tx - p.x) * f; p.y += (ty - p.y) * f;
      p.vx = n.vx; p.vy = n.vy;
    }
    myStep(g, dt);
    bugsStep(g, dt, false);
    tickLocal(g, dt);
    if (gotSnap && now - lastSnapAt > 7000 && g.phase !== 'over') lostHost(tr('pd.lost'));
  }

  // ---------- snapshots (host -> guests) ----------
  const r1 = v => Math.round(v);
  function packSnap(g) {
    return {
      g: g.gid, ph: g.phase, w: g.wave, t: Math.round(g.t * 1000), hp: g.pond, hm: g.pondMax, c: g.caught, won: g.won ? 1 : 0, f: g.focus.map(a => Math.round(a * 1000)),
      p: g.seats.map(s => [r1(s.x), r1(s.y), r1(s.vx), r1(s.vy), s.face, r1(s.scd * 10), s.caught, s.bot ? 1 : 0]),
      b: [...g.bugs.values()].map(b => [b.id, b.k, Math.round(b.a * 1000), r1(b.d), b.hp, b.max, Math.round(b.ph * 100), r1(b.sp)]),
      e: g.ev.map(e => e.t === 'h' ? ['h', e.id, e.b, e.by, e.x, e.y, e.k, e.h, e.kind] : e.t === 's' ? ['s', e.id, e.by, e.x, e.y, e.r] : e.t === 'p' ? ['p', e.id, e.by, e.pk]
        : e.t === 'b' ? ['b', e.id, e.b, e.x, e.y, e.n] : e.t === 'w' ? ['w', e.id, e.w, e.b] : ['c', e.id, e.w, e.h])
    };
  }
  function unpackEv(a) {
    switch (a[0]) {
      case 'h': return { t: 'h', id: a[1], b: a[2], by: a[3], x: a[4], y: a[5], k: a[6], h: a[7], kind: a[8] };
      case 's': return { t: 's', id: a[1], by: a[2], x: a[3], y: a[4], r: a[5] };
      case 'p': return { t: 'p', id: a[1], by: a[2], pk: a[3] };
      case 'b': return { t: 'b', id: a[1], b: a[2], x: a[3], y: a[4], n: a[5] };
      case 'w': return { t: 'w', id: a[1], w: a[2], b: a[3] };
      default: return { t: 'c', id: a[1], w: a[2], h: a[3] };
    }
  }
  let gotSnap = false, lastSnapAt = 0;
  function applySnap(v) {
    const g = G;
    if (!g || v.g !== g.gid) return;
    gotSnap = true; lastSnapAt = performance.now();
    const now = lastSnapAt;
    if (g.phase !== 'over') g.phase = v.ph;
    g.wave = v.w; g.t = v.t / 1000; if (Array.isArray(v.f)) g.focus = v.f.map(a => a / 1000); g.pond = v.hp; g.pondMax = v.hm; g.caught = v.c; g.won = !!v.won;
    v.p.forEach((a, i) => {
      const s = g.seats[i]; if (!s) return;
      s.caught = a[6]; s.bot = !!a[7];
      if (i === g.mySeat) return;
      s.net = { x: a[0], y: a[1], vx: a[2], vy: a[3], at: now };
      s.face = a[4]; s.scd = a[5] / 10;
      if (Math.hypot(a[0] - s.x, a[1] - s.y) > 80) { s.x = a[0]; s.y = a[1]; }
    });
    for (const a of v.e || []) {
      const e = unpackEv(a);
      if (e.t === 's' && e.by === g.mySeat) { g.seenEv.add(e.id); continue; }   // I already showed my own splash
      showEv(g, e);
    }
    const ids = new Set();
    for (const a of v.b) {
      const id = a[0]; ids.add(id);
      if (g.seenEv.has('dead' + id)) continue;
      let b = g.bugs.get(id);
      const d = a[3];
      if (!b) {
        const ang = a[2] / 1000;
        b = { id, k: a[1], a: ang, d, r: edgeAt(ang), ph: a[6] / 100, hp: a[4], max: a[5], sp: a[7], born: now };
        g.bugs.set(id, b);
      } else {
        b.hp = a[4]; b.max = a[5];
        if (Math.abs(b.d - d) > 30) b.d = d; else b.d += (d - b.d) * 0.5;
      }
    }
    for (const b of [...g.bugs.values()]) if (!ids.has(b.id) && now - (b.born || 0) > 500) g.bugs.delete(b.id);
    if (v.ph === 'over') { g.phase = 'over'; finish(g); }
  }

  // ---------- rendering ----------
  function drawPlayer(g, p, i, now) {
    const x = Math.round(p.x), y = Math.round(p.y);
    ctx.fillStyle = 'rgba(20,60,20,.25)'; ctx.beginPath(); ctx.ellipse(x, y + 1, 11, 4, 0, 0, 7); ctx.fill();
    if (i === g.mySeat) { ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y + 1, 12, 5, 0, 0, 7); ctx.stroke(); }
    const moving = Math.hypot(p.vx, p.vy) > 5;
    if (p.bot) {
      const f = moving ? Math.floor(p.anim * 6) % 2 : 0;
      ctx.drawImage(FROG, f * 32, 0, 32, 32, x - 18, y - 34, 36, 36);
    } else if (p.spr && p.spr.img) {
      if (p.spr.sheet) {
        const fr = moving ? [1, 0, 2, 0][Math.floor(p.anim * 8) % 4] : 0;
        ctx.drawImage(p.spr.img, fr * 32, p.face * 32, 32, 32, x - 20, y - 38, 40, 40);
      } else ctx.drawImage(p.spr.img, 0, 0, p.spr.img.width, p.spr.img.height, x - 20, y - 38, 40, 40);
    } else {
      ctx.fillStyle = '#ffd166'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y - 14, 10, 0, 7); ctx.fill(); ctx.stroke();
    }
    if (p.swatT) {                  // the swat: a white swoosh on the side the player faces
      const dir = p.face === 1 ? -1 : 1;
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x + dir * 10, y - 14, 16, dir > 0 ? -1.2 : Math.PI - 0.6, dir > 0 ? 0.6 : Math.PI + 1.2); ctx.stroke();
    }
    if (p.friend && g.phase === 'wave') {
      ctx.font = '8px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('💞', x + 13, y - 34 + Math.sin(now / 200 + i) * 1.5);
    }
    const label = i === g.mySeat ? '▼ ' + tr('pd.you2') : (p.bot ? '🐸 ' : '') + p.n;
    tag(x, y - 44, label.length > 14 ? label.slice(0, 13) + '…' : label, i === g.mySeat ? '#ffd166' : p.bot ? '#8ce99a' : '#ffffff');
    // my splash refill ring under me
    if (i === g.mySeat && p.scd > 0) {
      ctx.strokeStyle = 'rgba(165,216,255,.9)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y - 52, 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - p.scd / splashCd(p))); ctx.stroke();
    }
  }
  function tag(x, y, text, color) {
    ctx.font = 'bold 9px Galmuri11, monospace';
    const w = ctx.measureText(text).width + 6;
    ctx.fillStyle = 'rgba(16,19,27,.72)'; ctx.fillRect(Math.round(x - w / 2), Math.round(y - 6), Math.round(w), 12);
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, Math.round(x), Math.round(y));
  }
  function drawBug(b, now) {
    const K = KINDS[b.k];
    const [x, y] = bugXY(b);
    const flying = b.k === 0 || b.k === 2;
    const hop = flying ? Math.sin(now / 60 + b.id) * 1.5 : 0;
    ctx.fillStyle = 'rgba(20,60,20,.25)'; ctx.beginPath(); ctx.ellipse(x, y + K.size * 0.45 + (flying ? 5 : 0), K.size * 0.4, 2, 0, 0, 7); ctx.fill();
    ctx.save();
    ctx.translate(x, y + hop);
    // face the pond: the emoji looks left, so flip it when the pond is to the right
    if (Math.cos(b.a) < 0) ctx.scale(-1, 1);
    if (b.flash) ctx.globalAlpha = 0.5;
    ctx.font = K.size + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(K.e, 0, 0);
    ctx.restore();
    if (b.max > 1) {               // hit points as little dots
      const w = Math.min(28, b.max * 4);
      ctx.fillStyle = 'rgba(16,19,27,.6)'; ctx.fillRect(Math.round(x - w / 2) - 1, Math.round(y - K.size * 0.7) - 1, w + 2, 4);
      ctx.fillStyle = '#ff6b6b'; ctx.fillRect(Math.round(x - w / 2), Math.round(y - K.size * 0.7), Math.round(w * Math.max(0, b.hp) / b.max), 2);
    }
  }
  function drawPondLife(g, now) {
    // Fruckee on his lily pad
    const bob = Math.sin(now / 500) * 1;
    if (g.pondHit) { ctx.fillStyle = `rgba(255,107,107,${g.pondHit})`; ctx.beginPath(); ctx.ellipse(PX, PY, RX, RY, 0, 0, 7); ctx.fill(); }
    // ripples
    for (let j = 0; j < 2; j++) {
      const t = ((now / 1800) + j * 0.5) % 1;
      ctx.strokeStyle = `rgba(255,255,255,${0.35 * (1 - t)})`; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(PX, PY + 8, 18 + t * 30, (18 + t * 30) * 0.55, 0, 0, 7); ctx.stroke();
    }
    if (g.tongueFx) {
      ctx.strokeStyle = '#ff8fab'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(PX, PY - 6 + bob); ctx.lineTo(g.tongueFx.x, g.tongueFx.y); ctx.stroke();
      ctx.fillStyle = '#ff8fab'; ctx.beginPath(); ctx.arc(g.tongueFx.x, g.tongueFx.y, 2.5, 0, 7); ctx.fill();
    }
    let fx0 = 0, fy0 = 0;
    if (g.frog && g.frog.e === '😣' && g.frog.t > 0.6) fx0 = Math.sin(now / 25) * 2;              // ouch: shakes
    if (g.frog && (g.frog.e === '🎵' || g.frog.e === '😆')) fy0 = -Math.abs(Math.sin(now / 130)) * 5;   // happy: hops
    ctx.save(); ctx.translate(fx0, fy0);
    if (FRUCKEE.img) {
      if (FRUCKEE.sheet) ctx.drawImage(FRUCKEE.img, 0, 0, 32, 32, PX - 18, PY - 24 + bob, 36, 36);
      else ctx.drawImage(FRUCKEE.img, 0, 0, FRUCKEE.img.width, FRUCKEE.img.height, PX - 18, PY - 24 + bob, 36, 36);
    } else ctx.drawImage(FROG, 0, 0, 32, 32, PX - 16, PY - 22 + bob, 32, 32);
    ctx.restore();
    if (g.frog) {                   // a little speech bubble
      const bx = PX + 20, by = PY - 32;
      ctx.globalAlpha = Math.min(1, g.frog.t * 3);
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(bx, by, 10, 8, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx - 7, by + 5); ctx.lineTo(bx - 11, by + 11); ctx.lineTo(bx - 3, by + 7); ctx.fill();
      ctx.font = '10px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#1d2340';
      ctx.fillText(g.frog.e, bx, by + 1);
      ctx.globalAlpha = 1;
    }
  }
  // red arrows at the edge: where the next bugs come from
  function drawArrows(g, now) {
    if (!(g.phase === 'cd' || g.phase === 'break' || (g.phase === 'wave' && g.waveT < 2.5))) return;
    const pulse = 0.55 + 0.45 * Math.abs(Math.sin(now / 180));
    for (const a of g.focus) {
      const d = startAt(a) - 30, c = Math.cos(a), s = Math.sin(a);
      const x = clamp(PX + c * d, 22, W - 22), y = clamp(PY + s * d, HUD + 22, H - 22);
      ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = '#ff6b6b'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-6, -11); ctx.lineTo(-2, 0); ctx.lineTo(-6, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      ctx.globalAlpha = pulse;
      ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🪰', x - c * 4, y - s * 4 - 14);
      ctx.globalAlpha = 1;
    }
  }
  // first game only: show a new player what to do
  function drawTutorial(g, now) {
    if (!tut || g.phase !== 'wave' || g.mySeat < 0) return;
    const p = g.seats[g.mySeat];
    let text = null;
    if (tut === 1) {
      text = tr('pd.tut1');
      const b = nearestBug(g, p.x, p.y, 999);
      if (b) {
        const [bx, by] = bugXY(b);
        ctx.strokeStyle = 'rgba(255,209,102,.9)'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.lineDashOffset = -now / 40;
        ctx.beginPath(); ctx.moveTo(p.x, p.y - 12); ctx.lineTo(bx, by); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = '#ffd166'; ctx.beginPath(); ctx.arc(bx, by, 12 + Math.sin(now / 150) * 2, 0, 7); ctx.stroke();
      }
    } else if (tut === 2 && p.scd <= 0) {
      let n = 0;
      for (const b of g.bugs.values()) { const [bx, by] = bugXY(b); if (Math.hypot(bx - p.x, by - (p.y - 6)) < splashR(p)) n++; }
      if (n >= 2) text = tr('pd.tut2');
    }
    if (!text) return;
    ctx.font = 'bold 11px Galmuri11, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(text).width + 14, y = p.y - 66 + Math.sin(now / 200) * 2;
    ctx.fillStyle = '#ffd166'; ctx.fillRect(Math.round(p.x - w / 2), Math.round(y - 9), Math.round(w), 18);
    ctx.fillStyle = '#1d2340'; ctx.fillText(text, Math.round(p.x), Math.round(y));
  }
  function drawHud(g, now) {
    ctx.fillStyle = '#1d2340'; ctx.fillRect(0, 0, W, HUD);
    ctx.textBaseline = 'middle';
    // wave
    // (the corners stay empty: the Leave / sound / ✕ buttons sit there)
    ctx.font = 'bold 12px Galmuri11, monospace'; ctx.textAlign = 'right'; ctx.fillStyle = '#ffd166';
    ctx.fillText('🌊 ' + tr('pd.wave', { n: Math.max(1, g.wave), max: WAVES }), W / 2 - 74, 15);
    // pond health
    const bx = W / 2 - 64, bw = 128;
    ctx.fillStyle = '#0b0f1c'; ctx.fillRect(bx - 2, 8, bw + 4, 14);
    const f = g.pond / g.pondMax;
    const low = f <= 0.3 && Math.floor(now / 250) % 2;
    ctx.fillStyle = low ? '#ff6b6b' : '#4dabf7'; ctx.fillRect(bx, 10, Math.round(bw * f), 10);
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(bx, 10, Math.round(bw * f), 3);
    ctx.font = 'bold 10px Galmuri11, monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff';
    ctx.fillText('💧 ' + g.pond + ' / ' + g.pondMax, W / 2, 15);
    // bugs caught together
    ctx.font = 'bold 12px Galmuri11, monospace'; ctx.textAlign = 'left'; ctx.fillStyle = '#b2f2bb';
    ctx.fillText('🪰 ' + g.caught, W / 2 + 74, 15);
    // between waves: the next one comes in...
    if (g.phase === 'break') {
      ctx.font = 'bold 10px Galmuri11, monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff';
      ctx.fillText('⏳ ' + Math.ceil(g.t), W / 2, HUD + 12);
    }
    if (g.banner) {
      const a = Math.min(1, g.banner.t * 2);
      ctx.globalAlpha = a;
      ctx.font = 'bold 18px Galmuri11, monospace'; ctx.textAlign = 'center';
      const w = ctx.measureText(g.banner.text).width + 24;
      ctx.fillStyle = 'rgba(16,19,27,.75)'; ctx.fillRect(W / 2 - w / 2, 64, w, 30);
      ctx.fillStyle = '#ffd166'; ctx.fillText(g.banner.text, W / 2, 80);
      ctx.globalAlpha = 1;
    }
    // my splash
    if (g.mySeat >= 0) {
      const p = g.seats[g.mySeat];
      const cx = isTouch ? W / 2 : 26, cy = H - 22;
      ctx.fillStyle = 'rgba(29,35,64,.75)'; ctx.beginPath(); ctx.arc(cx, cy, 15, 0, 7); ctx.fill();
      const ready = p.scd <= 0;
      ctx.strokeStyle = ready ? '#74c0fc' : 'rgba(165,216,255,.6)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, 13, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - p.scd / splashCd(p))); ctx.stroke();
      ctx.globalAlpha = ready ? 1 : 0.45;
      ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('💦', cx, cy + 1);
      ctx.globalAlpha = 1;
      if (!isTouch) { ctx.font = '8px Galmuri11, monospace'; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.fillText('Space', cx + 19, cy); }
      // my power-ups so far
      const got = Object.entries(p.pk).filter(([, v]) => v > 0);
      if (got.length) {
        ctx.font = '10px sans-serif'; ctx.textAlign = 'left';
        const txt = got.map(([id, v]) => PERK_EMOJI[id] + v).join(' ');
        const tx = cx + (isTouch ? 22 : 50), w = ctx.measureText(txt).width + 8;
        ctx.fillStyle = 'rgba(29,35,64,.72)'; ctx.fillRect(tx - 4, cy - 9, w, 18);
        ctx.fillStyle = '#ffffff'; ctx.fillText(txt, tx, cy + 1);
      }
    }
  }
  function drawNetLabel(g) {
    if (!net || mode === 'solo') return;
    const names = mode === 'host' ? g.seats.filter((s, i) => !s.bot && i !== g.mySeat).map(s => s.n) : [hostName];
    ctx.font = '8px Galmuri11, monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
    names.slice(0, 4).forEach((n, j) => {
      const d = net.isDirect(n);
      ctx.fillStyle = d ? '#2b8a3e' : '#e67700';
      ctx.fillText(tr(d ? 'pd.direct' : 'pd.server') + ' · ' + n, W - 12, HUD + 4 + j * 10);
    });
  }
  function render(now) {
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(BG, 0, 0);
    if (!G) return;
    ctx.save();
    fx.camera(ctx, W, H);
    drawPondLife(G, now);
    drawArrows(G, now);
    const list = [];
    G.seats.forEach((p, i) => { if (!p.gone) list.push({ y: p.y, d: () => drawPlayer(G, p, i, now) }); });
    G.bugs.forEach(b => list.push({ y: bugXY(b)[1] + 6, d: () => drawBug(b, now) }));
    list.sort((a, b) => a.y - b.y).forEach(o => o.d());
    fx.drawWorld(ctx);
    drawTutorial(G, now);
    ctx.restore();
    ctx.setTransform(k, 0, 0, k, 0, 0);
    drawHud(G, now);
    drawNetLabel(G);
    fx.drawScreen(ctx, W, H);
  }

  // ---------- screens ----------
  const show = id => ['menu', 'wait', 'result'].forEach(x => { $(x).hidden = x !== id; });
  function opts(el, list, get, set) {
    el.innerHTML = '';
    for (const [v, label] of list) {
      const b = document.createElement('button'); b.type = 'button';
      b.className = 'btn ghost' + (v === get() ? ' on' : ''); b.textContent = typeof label === 'function' ? label() : label;
      b.onclick = () => { set(v); opts(el, list, get, set); };
      el.appendChild(b);
    }
  }
  const HELPS = [[0, '0'], [1, '1 🐸'], [2, '2 🐸'], [3, '3 🐸']];
  const LVL = [['easy', () => tr('pd.easy')], ['normal', () => tr('pd.normal')], ['hard', () => tr('pd.hard')]];
  let soloHelp = 1, soloLevel = 'easy';
  try { const s = JSON.parse(localStorage.getItem('valp_pond_opts') || '{}'); if (s.h >= 0 && s.h <= 3) soloHelp = s.h; if (LEVELS[s.l]) soloLevel = s.l; } catch (e) { /* ignore */ }
  const room0 = { level: 'normal', help: 0 };
  function paintOpts() {
    const save = () => { try { localStorage.setItem('valp_pond_opts', JSON.stringify({ h: soloHelp, l: soloLevel })); } catch (e) { /* ignore */ } };
    opts($('soloHelp'), HELPS, () => soloHelp, v => { soloHelp = v; save(); });
    opts($('soloLevel'), LVL, () => soloLevel, v => { soloLevel = v; save(); });
    opts($('roomLevel'), LVL, () => room0.level, v => { room0.level = v; });
    opts($('roomHelp'), HELPS.slice(0, 3), () => room0.help, v => { room0.help = v; });
    const b = getBest();
    $('bestLine').textContent = b ? tr('pd.best', { n: b }) : '';
  }
  paintOpts();

  // the power-up cards between waves (my own pick)
  function syncPerkUI() {
    const g = G;
    const p = g && g.mySeat >= 0 ? g.seats[g.mySeat] : null;
    const want = !!(p && g.phase === 'break' && p.picked < g.wave && !autoMe);
    if (!want) { if (perkShownFor) { perkShownFor = 0; $('perks').hidden = true; } return; }
    if (perkShownFor !== g.wave) {
      perkShownFor = g.wave; perkOffer = perkOffers(g, p);
      if (!perkOffer.length) { p.picked = g.wave; return; }
      $('perkTitle').textContent = tr(isTouch ? 'pd.pickT' : 'pd.pick');
      $('perkBtns').innerHTML = perkOffer.map((id, j) => `<button type="button" data-j="${j}"><b>${PERK_EMOJI[id]}</b>${esc(tr('pd.pk.' + id))}${id !== 'heal' && p.pk[id] ? ' <span class="lv">Lv' + (p.pk[id] + 1) + '</span>' : ''}<small>${esc(tr('pd.pkd.' + id))}</small></button>`).join('');
      $('perkBtns').querySelectorAll('button').forEach(b => { b.onclick = () => choosePerk(perkOffer[+b.dataset.j]); });
      $('perks').hidden = false;
    }
    if (g.t < 0.7) choosePerk(perkOffer[Math.floor(Math.random() * perkOffer.length)]);   // time is up: pick for them
  }
  function choosePerk(id) {
    const g = G; if (!g || g.mySeat < 0 || !id || g.phase !== 'break') return;
    const p = g.seats[g.mySeat]; if (p.picked >= g.wave) return;
    if (mode === 'guest') {
      p.picked = g.wave;
      if (id !== 'heal') p.pk[id] = Math.min(3, p.pk[id] + 1);
      sendNet('pk', { w: g.wave, id }, true);
    } else applyPerk(g, g.mySeat, id, g.wave);
    if (!quiet) [660, 880].forEach((f, i) => tone(f, f, 0.1, 'square', 0.05, i * 0.08));
    VALPTouch.buzz(15);
    $('perks').hidden = true;
  }

  function enterGame() {
    combo = 0; bestCombo = 0; perkShownFor = 0; $('perks').hidden = true; tutStart();
    show(null); $('topbar').hidden = false; $('pad').hidden = !isTouch;
    fx.clear(); walkTo = null;
    VALPTouch.countdown([isTouch ? tr('pd.ready1t') : tr('pd.ready1'), tr('pd.ready2')]);
    trackLobby();
  }
  function startSolo() {
    leaveRoom(true);
    mode = 'solo';
    const seats = [{ n: me.game_name, char: me.character_id, sprite: MY_SPRITE }];
    for (let j = 0; j < soloHelp; j++) seats.push({ n: HELP_NAMES[j], bot: true });
    G = newGame(seats, { level: soloLevel });
    overShown = false;
    enterGame();
  }
  $('soloStart').onclick = startSolo;

  let overShown = false;
  function endGame(g) {
    if (g.phase === 'over') return;
    g.phase = 'over';
    if (mode === 'host') {
      const fin = packSnap(g);
      sendNet('over', fin, true);
      setTimeout(() => sendNet('over', fin, true), 600);
    }
    finish(g);
  }
  function finish(g) {
    if (overShown) return;
    overShown = true;
    if (quiet) return;
    const won = g.won;
    setTimeout(() => (won ? SND.win : SND.lose)(), 150);
    if (won) for (let j = 0; j < 5; j++) setTimeout(() => fx.sparks(rnd(100, 540), rnd(80, 220), { n: 18, colors: ['#ffd166', '#74c0fc', '#8ce99a', '#ffffff'], speed: 160, life: 0.8 }), j * 200);
    const mine = g.mySeat >= 0 ? g.seats[g.mySeat].caught : 0;
    const best = getBest();
    let note = (won ? '' : tr('pd.reached', { n: g.wave, max: WAVES }) + ' · ') + tr('pd.team', { n: g.caught });
    if (bestCombo >= 3) note += ' · ' + tr('pd.bestCombo', { n: bestCombo });
    if (g.mySeat >= 0 && mine > best) { try { localStorage.setItem(BEST_KEY, String(mine)); } catch (e) { /* ignore */ } note += ' · ' + tr('pd.newBest', { n: mine }); }
    const top = Math.max(...g.seats.map(p => p.caught));
    const order = g.seats.map((p, i) => ({ p, i })).sort((a, b) => b.p.caught - a.p.caught);
    setTimeout(() => {
      $('resultText').textContent = won ? tr('pd.win') : tr('pd.lose');
      $('resultNote').textContent = note;
      $('resultList').innerHTML = order.map(({ p, i }) => `<li>${p.bot ? '<span style="flex:0;font-size:28px">🐸</span>' : VALP.sprite(spriteOf(p.sprite, p.char), 40, p.n)}<span>${esc(p.n)}${i === g.mySeat ? esc(tr('pd.you')) : ''}${p.bot ? ' <i class="hint">' + esc(tr('pd.bot')) + '</i>' : ''}<br><i class="hint">${esc(tr('pd.caught', { n: p.caught }))}${p.caught === top && top > 0 && g.seats.length > 1 ? ' · ' + esc(tr('pd.mvp')) : ''}</i></span></li>`).join('');
      $('againBtn').hidden = mode === 'guest';
      if (mode === 'guest') $('resultNote').textContent = note + ' — ' + tr('pd.waitHost');
      $('pad').hidden = true;
      show('result');
    }, 1300);
  }
  function toMenu() {
    leaveRoom(true);
    mode = 'menu'; G = null; overShown = false; VALPTouch.stopCountdown();
    show('menu'); $('topbar').hidden = true; $('pad').hidden = true; $('perks').hidden = true; perkShownFor = 0;
    paintOpts(); trackLobby(); renderLobby();
  }
  $('leaveBtn').onclick = () => { if (!G || G.phase === 'over' || confirm(VALPTouch.tx('exitAsk'))) toMenu(); };
  $('menuBtn').onclick = toMenu;
  $('againBtn').onclick = () => {
    if (mode === 'host' && room) { overShown = false; started = false; hostBegin(); }
    else { overShown = false; startSolo(); }
  };
  VALPTouch.exitButton({ ask: () => !!(G && G.phase !== 'over'), onExit: () => leaveRoom(true) });

  // ---------- online: the lobby ----------
  const MAX_PEOPLE = 4;
  let lobby = null, lobbyReady = false, myRoomId = null, started = false;
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'host' && myRoomId && !started;
    lobby.track({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE, room: open ? myRoomId : null,
      count: open ? roomPeople().length || 1 : 0, busy: mode !== 'menu' }).catch(() => {});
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
      const note = x.room ? tr('pd.seatsNote', { n: Math.max(1, x.count || 1) }) : tr(x.busy ? 'pd.playing' : 'pd.looking');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.room ? tr('pd.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(note)}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('pd.join');
        b.disabled = mode !== 'menu' || (x.count || 1) >= MAX_PEOPLE;
        b.onclick = () => startOnline('guest', x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = tr(rooms ? 'pd.openRooms' : (seen.size ? 'pd.noRooms' : 'pd.nobody'));
  }
  function setupLobby() {
    lobby = sb.channel('pond-lobby', { config: { presence: { key: me.game_name } } });
    lobby.on('presence', { event: 'sync' }, renderLobby)
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('pd.offline');
      });
  }
  const newRoomId = () => Math.random().toString(36).slice(2, 10);
  $('createRoom').onclick = () => { if (mode === 'menu') startOnline('host', newRoomId(), me.game_name); };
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
    $('waitList').innerHTML = people.slice(0, MAX_PEOPLE).map(x =>
      `<li>${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.name)}${x.name === me.game_name ? esc(tr('pd.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(tr('pd.host')) : ''}</i></span></li>`).join('');
    if (mode === 'host') trackLobby();
    else if (mode === 'guest') {
      if (sawHost && !people.some(x => x.name === hostName)) backToMenu(tr('pd.closed'));
      else if (sawHost) $('waitText').textContent = tr('pd.inRoom', { name: hostName });
    }
  }
  function backToMenu(msg) { toMenu(); if (msg) $('lobbyHint').textContent = msg; }
  function lostHost(msg) {
    if (!G) return;
    leaveRoom(false);
    G.phase = 'over'; overShown = true;
    $('resultText').textContent = msg; $('resultNote').textContent = ''; $('resultList').innerHTML = '';
    $('againBtn').hidden = true; $('pad').hidden = true; mode = 'menu';
    show('result');
  }
  function sendNet(ev, data, sure, to) {
    if (!net || !room) return;
    const names = to || (mode === 'host' ? (G ? G.seats.filter((s, i) => !s.bot && i !== G.mySeat).map(s => s.n) : []) : [hostName]);
    if (names.length) net.send(ev, data, names, { fast: !sure });
  }
  function startOnline(role, roomId, host) {
    leaveRoom(true);
    mode = role; started = false; sawHost = false; overShown = false; G = null; gotSnap = false;
    hostName = host; myRoomId = role === 'host' ? roomId : null;
    joinedAt = Date.now();
    $('waitStart').hidden = role !== 'host'; $('hostOpts').hidden = role !== 'host';
    $('waitList').innerHTML = '';
    $('waitText').textContent = role === 'host' ? tr('pd.open') : tr('pd.joining', { name: host });
    paintOpts();
    show('wait');
    room = sb.channel('pond-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    net = VALPNet.attach(r, { me: me.game_name, host: hostName });
    // guest side
    net.on('setup', v => {
      if (r !== room || mode !== 'guest' || !v || !Array.isArray(v.seats)) return;
      if (G && G.gid === v.gid) return;
      if (!v.seats.some(s => !s.b && s.n === me.game_name)) { backToMenu(tr('pd.full')); return; }
      started = true; clearTimeout(connectTimer);
      G = newGame(v.seats.map(s => ({ n: s.n, bot: s.b, char: s.c, sprite: s.sp })), { level: v.lvl, gid: v.gid });
      overShown = false; gotSnap = false; lastSnapAt = performance.now();
      enterGame();
    });
    net.on('snap', v => { if (r === room && mode === 'guest' && v) { if (!G || G.gid !== v.g) askSetup(); else applySnap(v); } });
    net.on('over', v => {
      if (r !== room || mode !== 'guest' || !G || !v || v.g !== G.gid) return;
      applySnap(v); G.phase = 'over'; finish(G);
    });
    // host side
    net.on('me', (m, from) => {
      if (r !== room || mode !== 'host' || !G || !m) return;
      const p = G.seats.find(s => !s.bot && s.n === from); if (!p) return;
      p.net = { x: +m.x || 0, y: +m.y || 0, vx: clamp(+m.vx || 0, -SPEED * 1.4, SPEED * 1.4), vy: clamp(+m.vy || 0, -SPEED * 1.4, SPEED * 1.4), f: m.f | 0, at: performance.now() };
    });
    net.on('sp', (m, from) => {
      if (r !== room || mode !== 'host' || !G || !m || G.phase === 'over' || G.phase === 'cd') return;
      const i = G.seats.findIndex(s => !s.bot && s.n === from); if (i < 0) return;
      const p = G.seats[i];
      if (Math.hypot((+m.x || 0) - p.x, (+m.y || 0) - p.y) < 50) { p.x = +m.x; p.y = +m.y; }
      if (p.scd > 0 && p.scd < 0.6) p.scd = 0;          // a little slack for lag
      splashAt(G, i);
    });
    net.on('pk', (m, from) => {
      if (r !== room || mode !== 'host' || !G || !m) return;
      const i = G.seats.findIndex(s => !s.bot && s.n === from);
      if (i >= 0 && (m.w | 0) >= 1 && (m.w | 0) <= G.wave) applyPerk(G, i, String(m.id), m.w | 0);
    });
    net.on('hi', (m, from) => { if (r === room && mode === 'host' && G) sendSetup([from]); });
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('presence', { event: 'leave' }, ({ key }) => {
        if (r !== room || !started) return;
        if (!Object.keys(r.presenceState()).includes(key)) playerLeft(key);
      })
      .on('broadcast', { event: 'bye' }, ({ payload }) => { if (r === room) playerLeft(payload && payload.n); })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE, t: joinedAt }); net.ready(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('pd.cantConnect'));
      });
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (!started && mode === 'guest' && !sawHost) backToMenu(tr('pd.cantJoin')); }, 12000);
  }
  let lastAsk = 0;
  function askSetup() { const t = performance.now(); if (t - lastAsk > 1000) { lastAsk = t; sendNet('hi', {}, true); } }
  let gidN = 0;
  function sendSetup(to) {
    if (!G) return;
    sendNet('setup', { gid: G.gid, lvl: G.level, seats: G.seats.map(s => ({ n: s.n, b: s.bot ? 1 : 0, c: s.char, sp: s.sprite })) }, true, to);
  }
  function hostBegin() {
    if (started || mode !== 'host' || !room) return;
    started = true; clearTimeout(connectTimer);
    let people = roomPeople();
    if (!people.some(p => p.name === me.game_name)) people.unshift({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE });
    people = people.slice(0, MAX_PEOPLE);
    const seats = people.map(p => ({ n: p.name, char: p.char || null, sprite: p.sprite || spriteOf(null, p.char) }));
    for (let j = 0; j < room0.help; j++) seats.push({ n: HELP_NAMES[j], bot: true });
    G = newGame(seats, { level: room0.level, gid: Date.now() % 1e9 + (++gidN) });
    overShown = false;
    enterGame();
    sendSetup();
    let n = 0; clearInterval(startTimer);
    startTimer = setInterval(() => { if (++n > 3 || !room || !G) clearInterval(startTimer); else if (G.phase === 'cd') sendSetup(); }, 900);
  }
  $('waitStart').onclick = hostBegin;
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer);
    if (!room) return;
    const r = room; room = null;
    if (net) { net.close(); net = null; }
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { n: me.game_name } }).catch(() => {});
    setTimeout(() => sb.removeChannel(r), 300);
    myRoomId = null; started = false;
    trackLobby();
  }
  function playerLeft(name) {
    if (!name) return;
    if (mode === 'guest') { if (name === hostName && G && G.phase !== 'over') lostHost(tr('pd.hostLeft')); else if (name === hostName && !G) backToMenu(tr('pd.closed')); return; }
    if (mode !== 'host' || !G) return;
    // a person who leaves becomes a frog helper, so the others are not left alone
    const p = G.seats.find(s => !s.bot && s.n === name);
    if (p && p.n !== me.game_name) { p.bot = true; p.ai = { think: 0, tid: null }; p.net = null; }
  }
  addEventListener('beforeunload', () => { if (room) room.send({ type: 'broadcast', event: 'bye', payload: { n: me.game_name } }); });

  // ---------- main loop ----------
  const STEP = 1 / 60;
  let acc = 0, last = performance.now(), snapAt = 0, meSentAt = 0, meKey = '', meX = 0, meY = 0;
  function netTick(now) {
    if (!net || !G || !room) return;
    if (mode === 'host') {
      const to = G.seats.filter((s, i) => !s.bot && i !== G.mySeat).map(s => s.n);
      if (!to.length) return;
      const direct = to.every(n => net.isDirect(n));
      const gap = direct ? 125 : 330;               // 8/s direct, 3/s through Supabase
      if (now - snapAt >= gap && G.phase !== 'over') { snapAt = now; net.send('snap', packSnap(G), to, { fast: true }); }
    } else if (mode === 'guest' && G.mySeat >= 0 && G.phase !== 'over') {
      const p = G.seats[G.mySeat];
      const direct = net.isDirect(hostName);
      const key = Math.round(p.vx) + ',' + Math.round(p.vy);
      const moving = Math.abs(p.vx) + Math.abs(p.vy) > 1;
      const since = now - meSentAt;
      const drift = Math.hypot(p.x - (meX + p.vx * since / 1000), p.y - (meY + p.vy * since / 1000));
      if ((key !== meKey && since >= (direct ? 80 : 200)) || drift > 10 || since >= (moving ? (direct ? 400 : 800) : 2500)) {
        meSentAt = now; meKey = key; meX = p.x; meY = p.y;
        net.send('me', { x: Math.round(p.x), y: Math.round(p.y), vx: Math.round(p.vx), vy: Math.round(p.vy), f: p.face }, [hostName], { fast: true });
      }
    }
  }
  function frame(now) {
    const realDt = Math.min(0.1, (now - last) / 1000);
    acc += Math.min(250, now - last); last = now;
    while (acc >= STEP * 1000) {
      acc -= STEP * 1000;
      if (G && G.phase !== 'over') {
        if (mode === 'guest') guestStep(G, STEP);
        else if (mode === 'host' || mode === 'solo') hostStep(G, STEP);
      }
    }
    netTick(now);
    if (G && mode !== 'menu') syncPerkUI();
    fx.update(realDt);
    render(now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  VALPLang.onChange(() => { paintOpts(); if (mode === 'menu') renderLobby(); });
  if (!TEST || params.get('online')) setupLobby(); else $('lobbyHint').textContent = '';
  window.__pondDbg = () => ({ mode, started, phase: G && G.phase, wave: G && G.wave, pond: G && G.pond, caught: G && G.caught, mySeat: G && G.mySeat,
    seats: G && G.seats.map(s => ({ n: s.n, bot: s.bot, x: Math.round(s.x), y: Math.round(s.y), caught: s.caught })),
    bugs: G ? G.bugs.size : 0, net: net && net.status() });
  if (TEST) {
    window.__pondG = () => G;
    // balance check: play whole games with frogs only (my seat played by the frog brain), fast, no drawing
    window.__pondSim = (level, people, helpers, runs = 5) => {
      const out = [];
      const saved = { G, mode }; quiet = true; autoMe = true;
      for (let r = 0; r < runs; r++) {
        const seats = [{ n: me.game_name, char: me.character_id, sprite: MY_SPRITE }];
        for (let j = 1; j < people; j++) seats.push({ n: 'P' + j, bot: true });
        for (let j = 0; j < helpers; j++) seats.push({ n: HELP_NAMES[j], bot: true });
        const g = newGame(seats, { level }); mode = 'solo'; G = g; overShown = false;
        let t = 0;
        while (g.phase !== 'over' && t < 900) { hostStep(g, STEP); t += STEP; if ((t * 60 | 0) % 600 === 0) fx.clear(); }
        out.push({ won: g.won, wave: g.wave, pond: g.pond, caught: g.caught, secs: Math.round(t) });
      }
      G = saved.G; mode = saved.mode; quiet = false; autoMe = false; overShown = false; fx.clear();
      return out;
    };
  }
  if (params.get('autostart')) { soloHelp = +params.get('autostart') || 0; startSolo(); }
  if (params.get('auto')) autoMe = true;
})();
