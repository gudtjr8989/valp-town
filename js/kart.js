// VALP Town - VALP Kart (kart.html), a kart race seen from behind your kart (2026-12-20; top-down until v3).
//
//   3 laps on a closed track. Chase camera: the flat track picture is drawn in perspective (see drawFloor),
//   and you only steer (the kart drives by itself; ↓ brakes). Off the road (grass / snow) you are slow.
//   Drive through 🍀 clover bubbles for an item:
//     🪷 Lily Dash   - a burst of speed (also over grass)
//     🍯 Honey Drop  - a sticky puddle behind you; whoever drives in is slowed for a moment
//     💤 Snore Cloud - flies to the kart just ahead of you and makes it sleepy (slow + wobbly). Dashing karts dodge it.
//   Racers far behind get Lily Dash / Snore more often; the leader gets more Honey.
//   Tracks: 'pond' (Frog Pond Circuit) and 'snow' (Snowflake Circuit, slippery).
//
//   Online (2-6 people + CPU racers to fill 6 karts): lobby presence 'kart-lobby', room 'kart-room-<id>'.
//   The host sends one 'start' { seed, track, players, cpus } on the room channel (repeated a few times).
//   js/net.js (VALPNet) carries the race messages straight between browsers when it can (star: host <-> guests):
//     guest -> host  'me'   [x, y, a, v, prog, ft, eff]   10/s on a direct line, 3/s through Supabase
//     host -> guests 'snap' every kart (host + CPUs + guests)  same rates (per guest)
//     'use' (honey / zzz), 'hit' (I drove into puddle id) guest -> host;  'ev' host -> all (puddle added/removed, zzz)
//     'end' host -> all: the final order.
//   The host drives the CPU racers and decides puddles and Snore targets; every player drives their own kart.
//   Solo works with no network at all.
//   Records: 'valp_kart_best_<track>' (seconds), 'valp_best_kart' (best time as text, for the arcade), 'valp_kart_wins'.
//   Mute 'valp_kart_mute', CPU count 'valp_kart_cpus', last track 'valp_kart_track'. Test hook: window.__kart.
(async () => {
  const L = window.VALPLang;
  L.add({
    en: {
      'kt.title': '🏎️ VALP Kart', 'kt.back': 'Back to town', 'kt.feedback': '💬 Feedback',
      'kt.intro': 'Race 3 laps around the track! Your kart drives by itself: you <b>steer</b>. Drive through <b>🍀 clover bubbles</b> to get an item.',
      'kt.i1': '🪷 <b>Lily Dash</b>: a big burst of speed (it even works on grass).',
      'kt.i2': '🍯 <b>Honey Drop</b>: leaves a sticky honey puddle behind you.',
      'kt.i3': '💤 <b>Snore Cloud</b>: flies to the kart just ahead of you and makes it sleepy and slow.',
      'kt.track': 'Track:', 'kt.pond': '🐸 Frog Pond', 'kt.snow': '❄️ Snowflake', 'kt.cpus': 'CPU racers', 'kt.solo': '▶ Race the CPU',
      'kt.online': '🌐 Race with members (2-6)', 'kt.make': '➕ Make a room', 'kt.connecting': 'Connecting...',
      'kt.offline': 'Online rooms are not available right now. CPU races still work!',
      'kt.openRooms': 'Open rooms:', 'kt.noRooms': 'No open rooms yet. Make one!', 'kt.nobody': 'Nobody else is here right now. Make a room and wait, or race the CPU.',
      'kt.roomOf': "{name}'s garage", 'kt.roomNote': '{n} waiting', 'kt.playing': 'racing', 'kt.looking': 'looking around', 'kt.join': 'Join', 'kt.tourHost': '🏆 Tournament room made. When your opponent is in the list, press Start.',
      'kt.controls': 'Keys: ← → steer · ↓ brake · Space item. Phone: ◀ ▶ buttons + 🎁.',
      'kt.rec': 'Best time: Frog Pond {a} · Snowflake {b} · Wins {w}',
      'kt.fill': 'Fill empty spots with CPU racers (6 karts)', 'kt.start': '▶ Start', 'kt.leave': 'Leave',
      'kt.open': 'Your room is open! Press Start when everyone is here (6 people at most).', 'kt.joining': "Joining {name}'s room...",
      'kt.inRoom': 'Waiting for {name} to start...', 'kt.you': ' (you)', 'kt.host': '👑 host', 'kt.hostLeft': 'The host left the room.',
      'kt.cantJoin': "Couldn't join that room. Try again.", 'kt.full': 'That room is full.',
      'kt.again': 'Race again', 'kt.menu': 'Menu', 'kt.backRoom': '▶ Back to the room', 'kt.itemBtn': 'ITEM',
      'kt.lap': 'LAP', 'kt.final': 'FINAL LAP!', 'kt.goal': 'FINISH!', 'kt.wrong': '↩ Wrong way!', 'kt.ready': 'Steer with ← → (phone: ◀ ▶)',
      'kt.ready2': 'Get items from 🍀 bubbles', 'kt.win': '🏆 You won!', 'kt.place': 'You came #{n}', 'kt.dnf': "Time's up!",
      'kt.newBest': '🎉 New best time!', 'kt.left': 'left', 'kt.lily': 'Lily Dash!', 'kt.honey': 'Honey Drop!', 'kt.zzz': 'Snore Cloud!',
      'kt.sleepy': 'Zzz... sleepy!', 'kt.sticky': 'Sticky!', 'kt.dodge': 'Dodged!', 'kt.waitOthers': 'Waiting for the others...',
      'kt.cpu': 'CPU',
      'kt.howTitle': '🏁 How to race', 'kt.how1': '<b>Steer</b> with ← → or the ◀ ▶ buttons. You can also press the <b>left or right half of the screen</b>. The kart drives by itself!',
      'kt.how2': 'Stay on the <b>road</b>. Grass and snow make you slow.', 'kt.how3': 'Drive through <b>🍀 bubbles</b>, then press <b>🎁 / Space</b> to use your item.',
      'kt.howGo': "▶ Let's race!", 'kt.howAgain': '❓ How to play',
      'kt.tipSteer': '◀ ▶ Steer to stay on the road', 'kt.tipBubble': '🍀 Drive through a bubble for an item!', 'kt.tipItem': '🎁 Use your item! ({key})',
      'kt.tipRoad': '🛣️ Back to the road! Grass is slow', 'kt.up': '▲ {p}', 'kt.laps': 'Laps: {list}', 'kt.onLap': 'lap {n}/{m}', 'kt.bestLap': 'best lap'
    },
    ko: {
      'kt.title': '🏎️ 발프 카트', 'kt.back': '마을로', 'kt.feedback': '💬 의견',
      'kt.intro': '트랙을 3바퀴 달려요! 카트는 알아서 앞으로 가고, 나는 <b>방향만</b> 돌려요. <b>🍀 클로버 방울</b>을 지나가면 아이템이 생겨요.',
      'kt.i1': '🪷 <b>연잎 대시</b>: 엄청 빨라져요 (풀밭에서도 빨라요).',
      'kt.i2': '🍯 <b>꿀 웅덩이</b>: 뒤에 끈적한 꿀을 떨어뜨려요.',
      'kt.i3': '💤 <b>쿨쿨 구름</b>: 바로 앞 카트에게 날아가서 졸리고 느리게 만들어요.',
      'kt.track': '트랙:', 'kt.pond': '🐸 개구리 연못', 'kt.snow': '❄️ 눈꽃 언덕', 'kt.cpus': '컴퓨터 레이서', 'kt.solo': '▶ 컴퓨터랑 경주',
      'kt.online': '🌐 멤버들이랑 경주 (2~6명)', 'kt.make': '➕ 방 만들기', 'kt.connecting': '연결 중...',
      'kt.offline': '지금은 온라인 방을 쓸 수 없어요. 컴퓨터랑은 경주할 수 있어요!',
      'kt.openRooms': '열린 방:', 'kt.noRooms': '아직 열린 방이 없어요. 하나 만들어 보세요!', 'kt.nobody': '지금 다른 사람이 없어요. 방을 만들고 기다리거나 컴퓨터랑 경주해요.',
      'kt.roomOf': '{name}의 차고', 'kt.roomNote': '{n}명 대기', 'kt.playing': '경주 중', 'kt.looking': '둘러보는 중', 'kt.join': '참가', 'kt.tourHost': '🏆 경기 방을 만들었어요. 상대가 목록에 보이면 시작을 눌러 주세요.',
      'kt.controls': '키보드: ← → 방향 · ↓ 브레이크 · 스페이스 아이템. 휴대폰: ◀ ▶ 버튼 + 🎁.',
      'kt.rec': '최고 기록: 개구리 연못 {a} · 눈꽃 언덕 {b} · 우승 {w}번',
      'kt.fill': '빈 자리는 컴퓨터 레이서로 채우기 (카트 6대)', 'kt.start': '▶ 시작', 'kt.leave': '나가기',
      'kt.open': '방이 열렸어요! 다 모이면 시작을 눌러요 (최대 6명).', 'kt.joining': '{name}의 방에 들어가는 중...',
      'kt.inRoom': '{name}님이 시작하길 기다리는 중...', 'kt.you': ' (나)', 'kt.host': '👑 방장', 'kt.hostLeft': '방장이 나갔어요.',
      'kt.cantJoin': '방에 못 들어갔어요. 다시 해 보세요.', 'kt.full': '방이 꽉 찼어요.',
      'kt.again': '다시 경주', 'kt.menu': '메뉴', 'kt.backRoom': '▶ 방으로 돌아가기', 'kt.itemBtn': '아이템',
      'kt.lap': '바퀴', 'kt.final': '마지막 바퀴!', 'kt.goal': '골인!', 'kt.wrong': '↩ 거꾸로 가요!', 'kt.ready': '← → 로 방향 (휴대폰: ◀ ▶)',
      'kt.ready2': '🍀 방울에서 아이템 얻기', 'kt.win': '🏆 1등!', 'kt.place': '{n}등 했어요', 'kt.dnf': '시간 끝!',
      'kt.newBest': '🎉 최고 기록!', 'kt.left': '나감', 'kt.lily': '연잎 대시!', 'kt.honey': '꿀 웅덩이!', 'kt.zzz': '쿨쿨 구름!',
      'kt.sleepy': '쿨쿨... 졸려!', 'kt.sticky': '끈적끈적!', 'kt.dodge': '피했다!', 'kt.waitOthers': '다른 사람 기다리는 중...',
      'kt.cpu': '컴',
      'kt.howTitle': '🏁 이렇게 해요', 'kt.how1': '← → 키나 ◀ ▶ 버튼으로 <b>방향</b>을 돌려요. <b>화면 왼쪽/오른쪽</b>을 눌러도 돼요. 카트는 알아서 앞으로 가요!',
      'kt.how2': '<b>길</b> 위로 달려요. 풀밭이나 눈밭은 느려요.', 'kt.how3': '<b>🍀 방울</b>을 지나간 다음 <b>🎁 / 스페이스</b>로 아이템을 써요.',
      'kt.howGo': '▶ 출발!', 'kt.howAgain': '❓ 하는 방법',
      'kt.tipSteer': '◀ ▶ 방향을 돌려 길 위로 달려요', 'kt.tipBubble': '🍀 방울을 지나가면 아이템!', 'kt.tipItem': '🎁 아이템을 써 봐요! ({key})',
      'kt.tipRoad': '🛣️ 길로 돌아가요! 풀밭은 느려요', 'kt.up': '▲ {p}', 'kt.laps': '바퀴 기록: {list}', 'kt.onLap': '{n}/{m}바퀴', 'kt.bestLap': '가장 빠른 바퀴'
    },
    // Tiếng Việt (no vi text = English)
    vi: {
      'kt.title': '🏎️ VALP Kart', 'kt.back': 'Về thị trấn', 'kt.feedback': '💬 Góp ý', 'kt.intro': 'Đua 3 vòng quanh đường đua! Xe tự chạy: bạn chỉ cần <b>lái</b>. Chạy qua <b>🍀 bong bóng cỏ ba lá</b> để nhận vật phẩm.',
      'kt.i1': '🪷 <b>Lướt Hoa Súng</b>: tăng tốc cực mạnh (chạy trên cỏ cũng được).', 'kt.i2': '🍯 <b>Giọt Mật Ong</b>: để lại một vũng mật dính phía sau bạn.',
      'kt.i3': '💤 <b>Mây Ngáy Ngủ</b>: bay tới xe ngay trước bạn, làm nó buồn ngủ và chạy chậm.', 'kt.track': 'Đường đua:',
      'kt.pond': '🐸 Ao Ếch', 'kt.snow': '❄️ Bông Tuyết', 'kt.cpus': 'Xe máy', 'kt.solo': '▶ Đua với máy', 'kt.online': '🌐 Đua với thành viên (2-6)',
      'kt.make': '➕ Tạo phòng', 'kt.connecting': 'Đang kết nối...', 'kt.offline': 'Hiện chưa thể chơi phòng online. Vẫn đua với máy được!',
      'kt.openRooms': 'Phòng đang mở:', 'kt.noRooms': 'Chưa có phòng nào. Hãy tạo một phòng!', 'kt.nobody': 'Hiện không có ai khác ở đây. Tạo phòng rồi chờ, hoặc đua với máy.',
      'kt.roomOf': 'Gara của {name}', 'kt.roomNote': '{n} người chờ', 'kt.playing': 'đang đua', 'kt.looking': 'đang dạo quanh',
      'kt.join': 'Vào', 'kt.tourHost': '🏆 Đã tạo phòng thi đấu. Khi đối thủ có trong danh sách, hãy bấm Bắt đầu.', 'kt.controls': 'Phím: ← → lái · ↓ phanh · Space dùng vật phẩm. Điện thoại: nút ◀ ▶ + 🎁.', 'kt.rec': 'Thời gian tốt nhất: Ao Ếch {a} · Bông Tuyết {b} · Thắng {w}',
      'kt.fill': 'Thêm xe máy vào chỗ trống (6 xe)', 'kt.start': '▶ Bắt đầu', 'kt.leave': 'Rời đi', 'kt.open': 'Phòng của bạn đã mở! Bấm Bắt đầu khi mọi người đã đến (tối đa 6 người).',
      'kt.joining': 'Đang vào phòng của {name}...', 'kt.inRoom': 'Đang chờ {name} bắt đầu...', 'kt.you': ' (bạn)', 'kt.host': '👑 chủ phòng',
      'kt.hostLeft': 'Chủ phòng đã rời phòng.', 'kt.cantJoin': 'Không vào được phòng đó. Thử lại nhé.', 'kt.full': 'Phòng đó đã đủ người.',
      'kt.again': 'Đua lại', 'kt.menu': 'Menu', 'kt.backRoom': '▶ Quay lại phòng', 'kt.itemBtn': 'VẬT PHẨM', 'kt.lap': 'VÒNG',
      'kt.final': 'VÒNG CUỐI!', 'kt.goal': 'VỀ ĐÍCH!', 'kt.wrong': '↩ Đi ngược rồi!', 'kt.ready': 'Lái bằng ← → (điện thoại: ◀ ▶)',
      'kt.ready2': 'Lấy vật phẩm từ bong bóng 🍀', 'kt.win': '🏆 Bạn thắng!', 'kt.place': 'Bạn về hạng {n}', 'kt.dnf': 'Hết giờ!',
      'kt.newBest': '🎉 Thời gian tốt nhất mới!', 'kt.left': 'đã rời', 'kt.lily': 'Lướt Hoa Súng!', 'kt.honey': 'Giọt Mật Ong!',
      'kt.zzz': 'Mây Ngáy Ngủ!', 'kt.sleepy': 'Zzz... buồn ngủ quá!', 'kt.sticky': 'Dính quá!', 'kt.dodge': 'Né được rồi!',
      'kt.waitOthers': 'Đang chờ những người khác...', 'kt.cpu': 'Máy', 'kt.howTitle': '🏁 Cách đua', 'kt.how1': '<b>Lái</b> bằng ← → hoặc nút ◀ ▶. Bạn cũng có thể chạm vào <b>nửa trái hoặc nửa phải màn hình</b>. Xe tự chạy!',
      'kt.how2': 'Hãy đi trên <b>đường</b>. Cỏ và tuyết làm bạn chậm lại.', 'kt.how3': 'Chạy qua <b>bong bóng 🍀</b>, rồi bấm <b>🎁 / Space</b> để dùng vật phẩm.',
      'kt.howGo': '▶ Đua thôi!', 'kt.howAgain': '❓ Cách chơi', 'kt.tipSteer': '◀ ▶ Lái để đi đúng đường', 'kt.tipBubble': '🍀 Chạy qua bong bóng để nhận vật phẩm!',
      'kt.tipItem': '🎁 Dùng vật phẩm đi! ({key})', 'kt.tipRoad': '🛣️ Quay lại đường! Đi trên cỏ chậm lắm', 'kt.up': '▲ {p}',
      'kt.laps': 'Các vòng: {list}', 'kt.onLap': 'vòng {n}/{m}', 'kt.bestLap': 'vòng nhanh nhất'
    }
  });
  const t = (k, v) => L.t(k, v);

  // ---------- setup ----------
  let W = 640, H = 400;   // the picture; a phone held upright gets a tall picture instead (see fit)
  let CX = W / 2, LW = 320, LH = 200, HOR = 64, FK = 1;   // view: centre, floor picture size, horizon row, lens factor (setView)
  const RES = 2, STEP = 1 / 60, LAPS = 3, LIMIT = 240, HW = 44, WALL = HW + 70;
  const VMAX = 225, VBOOST = 410, VOFF = 0.45, ACC = 170, TURN = 2.5, KR = 11;   // VMAX was 250 until 2026-12-21 (Harry: too hard, slower please)
  const T_BOOST = 1.6, T_HONEY = 1.3, T_SLEEP = 1.9, BOX_BACK = 3, AFTER_FIRST = 25;
  const cv = document.getElementById('game'), ctx = cv.getContext('2d');
  const fx = VALPFx.create();
  const $ = id => document.getElementById(id);
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const wrapA = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
  const sheetCache = {};
  const sheet = src => { if (!sheetCache[src]) { const im = new Image(); im.src = src; sheetCache[src] = im; } return sheetCache[src]; };
  const isTouch = VALPTouch.isTouch;

  // Upright phone: a tall 360x520 picture (narrower view, bigger karts, more sky) so the race fills the screen
  //   instead of a thin strip at the top. Sideways / desktop: the normal 640x400 picture.
  let tall = null, fctx = null, fimg = null, fbuf = null;
  function fit() {
    const up = isTouch && VALPTouch.portrait();
    if (up !== tall) {
      tall = up;
      W = up ? 360 : 640; H = up ? 520 : 400;
      cv.width = W * RES; cv.height = H * RES;
      if (fbuf) setView();
    }
    VALPTouch.place(cv, W, H, { side: 120, bottom: 110, top: 52 });
  }
  addEventListener('resize', fit); fit(); VALPTouch.onChange(fit);
  VALPTouch.preferLandscape();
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
  const COLORS = ['#ff6b6b', '#4dabf7', '#ffd43b', '#b197fc', '#ff922b', '#63e6be', '#f783ac', '#a9e34b'];

  // ---------- sound ----------
  let ac = null, muted = lsGet('valp_kart_mute') === '1', engine = null;
  const soundBtn = $('soundBtn');
  const paintSound = () => { soundBtn.textContent = muted ? '🔇' : '🔊'; };
  paintSound();
  soundBtn.onclick = e => { e.stopPropagation(); muted = !muted; lsSet('valp_kart_mute', muted ? '1' : '0'); paintSound(); soundBtn.blur(); if (muted) stopEngine(); };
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
  function startEngine() {
    if (muted || engine || !audio()) return;
    try {
      const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
      o.type = 'sawtooth'; o.frequency.value = 60; f.type = 'lowpass'; f.frequency.value = 500; g.gain.value = 0.025;
      o.connect(f); f.connect(g); g.connect(ac.destination); o.start();
      engine = { o, g, f };
    } catch (e) { engine = null; }
  }
  function stopEngine() { if (engine) { try { engine.o.stop(); } catch (e) { /* ignore */ } engine = null; } }
  const SND = {
    box: () => { tone(700, 1200, 0.08, 'triangle', 0.08); tone(1000, 1600, 0.08, 'triangle', 0.06, 0.07); },
    roll: () => tone(900, 900, 0.03, 'square', 0.03),
    got: () => tone(660, 990, 0.15, 'triangle', 0.09),
    boost: () => { tone(200, 900, 0.4, 'sawtooth', 0.07); tone(400, 1400, 0.3, 'triangle', 0.05, 0.05); },
    honey: () => tone(300, 120, 0.25, 'triangle', 0.1),
    stuck: () => { tone(180, 90, 0.3, 'square', 0.08); },
    zzz: () => [0, 0.15, 0.3].forEach(d => tone(500, 300, 0.12, 'sine', 0.07, d)),
    sleepy: () => tone(400, 150, 0.6, 'sine', 0.1),
    bump: () => tone(140, 70, 0.12, 'square', 0.08),
    beep: hi => tone(hi ? 1046 : 523, hi ? 1046 : 523, hi ? 0.35 : 0.14, 'square', 0.07),
    skid: () => tone(1300, 900, 0.12, 'sawtooth', 0.025),
    rumble: () => tone(90, 60, 0.09, 'triangle', 0.05),
    up: () => tone(880, 1320, 0.1, 'triangle', 0.06),
    splash: () => { tone(600, 200, 0.2, 'sine', 0.08); tone(300, 150, 0.25, 'triangle', 0.05, 0.05); },
    lap: () => { tone(784, 784, 0.1, 'triangle', 0.09); tone(1046, 1046, 0.16, 'triangle', 0.09, 0.1); },
    goal: () => [0, 0.12, 0.24, 0.36, 0.5].forEach((d, i) => tone(523 * Math.pow(1.19, i), 523 * Math.pow(1.19, i), 0.16, 'triangle', 0.1, d))
  };

  // ---------- tracks ----------
  //   Each track = control points of a closed loop (smoothed into a curve), drawn once into a big picture.
  const TRACKS = {
    pond: { pts: [[330, 260], [760, 190], [1180, 210], [1430, 380], [1420, 640], [1210, 800], [960, 720], [800, 560], [620, 640], [560, 880], [300, 900], [170, 700], [190, 430]],
      ground: '#79c25a', ground2: '#6db552', road: '#7d7887', grip: 12, snow: false },
    snow: { pts: [[260, 320], [560, 170], [900, 280], [1160, 170], [1450, 300], [1480, 600], [1250, 760], [1290, 960], [980, 1010], [760, 840], [520, 960], [250, 900], [330, 640], [160, 500]],
      ground: '#eef4fb', ground2: '#dde8f5', road: '#8a93a6', grip: 4.5, snow: true }
  };
  const BUILT = {}, SCALE = 1.25;     // (bigger = longer laps)
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  function buildTrack(id) {
    if (BUILT[id]) return BUILT[id];
    const T = TRACKS[id], P = T.pts.map(p => [p[0] * SCALE, p[1] * SCALE]), n = P.length, raw = [];
    for (let i = 0; i < n; i++) {
      const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
      for (let s = 0; s < 40; s++) {
        const u = s / 40, u2 = u * u, u3 = u2 * u;
        const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3);
        raw.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
      }
    }
    // even spacing (8 px) so that "index" = distance
    const pts = [];
    let carry = 0;
    for (let i = 0; i < raw.length; i++) {
      const a = raw[i], b = raw[(i + 1) % raw.length], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      let s = carry;
      while (s < d) { const u = s / d; pts.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); s += 8; }
      carry = s - d;
    }
    const N = pts.length;
    const S = pts.map((p, i) => {
      const a = pts[(i - 2 + N) % N], b = pts[(i + 2) % N], ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      return { x: p[0], y: p[1], a: ang, nx: -Math.sin(ang), ny: Math.cos(ang) };
    });
    // how sharp the road bends ahead of each point (CPU racers slow down a little before sharp bends)
    S.forEach((s, i) => { s.bend = Math.abs(wrapA(S[(i + 18) % N].a - s.a)); });
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    pts.forEach(p => { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); });
    const M = 260, ox = Math.floor(x0 - M), oy = Math.floor(y0 - M), ww = Math.ceil(x1 - x0 + 2 * M), wh = Math.ceil(y1 - y0 + 2 * M);
    const B = { id, T, S, N, ox, oy, ww, wh, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
    B.boxes = [0.2, 0.47, 0.74].flatMap(f => [-24, 0, 24].map(o => { const s = S[Math.floor(N * f)]; return { x: s.x + s.nx * o, y: s.y + s.ny * o, back: 0 }; }));
    B.img = drawTrack(B);
    B.tex = new Uint32Array(B.img.getContext('2d').getImageData(0, 0, B.ww, B.wh).data.buffer);
    const px = col => { const c1 = document.createElement('canvas'); c1.width = c1.height = 1; const g = c1.getContext('2d'); g.fillStyle = col; g.fillRect(0, 0, 1, 1); return new Uint32Array(g.getImageData(0, 0, 1, 1).data.buffer)[0]; };
    B.groundPx = px(B.T.ground); B.hazePx = px(B.T.snow ? '#dfe8f3' : '#cdeefc');
    BUILT[id] = B;
    return B;
  }
  function nearest(B, x, y, hint) {
    const S = B.S, N = B.N;
    let best = -1, bd = 1e18;
    if (hint == null || hint < 0) { for (let i = 0; i < N; i += 2) { const d = (S[i].x - x) ** 2 + (S[i].y - y) ** 2; if (d < bd) { bd = d; best = i; } } hint = best; }
    for (let k = -40; k <= 40; k++) { const i = (hint + k + N) % N, d = (S[i].x - x) ** 2 + (S[i].y - y) ** 2; if (d < bd) { bd = d; best = i; } }
    const s = S[best];
    return { i: best, lat: (x - s.x) * s.nx + (y - s.y) * s.ny, d: Math.sqrt(bd) };
  }
  function drawTrack(B) {
    const c0 = document.createElement('canvas'); c0.width = B.ww; c0.height = B.wh;
    const c = c0.getContext('2d'), T = B.T, S = B.S, N = B.N, r = rng(B.id === 'pond' ? 7 : 11);
    c.translate(-B.ox, -B.oy);
    c.fillStyle = T.ground; c.fillRect(B.ox, B.oy, B.ww, B.wh);
    for (let k = 0; k < 260; k++) { c.fillStyle = T.ground2; const x = B.ox + r() * B.ww, y = B.oy + r() * B.wh; c.fillRect(Math.round(x), Math.round(y), 6 + r() * 14, 3); }
    const path = () => { c.beginPath(); S.forEach((s, i) => (i ? c.lineTo(s.x, s.y) : c.moveTo(s.x, s.y))); c.closePath(); };
    const far = (x, y, m) => { const q = nearest(B, x, y, null); return q.d > HW + m; };
    // things in the middle of the field (drawn under the road)
    if (!T.snow) {
      // the frog pond inside the loop
      const px = 1120 * SCALE, py = 480 * SCALE;
      c.fillStyle = '#3b8fd1'; c.beginPath(); c.ellipse(px, py, 150, 90, -0.2, 0, 7); c.fill();
      c.fillStyle = '#5aa9e6'; c.beginPath(); c.ellipse(px - 10, py - 8, 120, 66, -0.2, 0, 7); c.fill();
      for (let k = 0; k < 7; k++) { const a = k * 0.9, x = px + Math.cos(a) * 80, y = py + Math.sin(a) * 42; c.fillStyle = '#3f9e3a'; c.beginPath(); c.arc(x, y, 11, 0.4, Math.PI * 2 - 0.1); c.lineTo(x, y); c.fill(); }
      c.font = '30px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🐸', px + 20, py - 4);
    } else {
      // a frozen lake
      const px = 1010 * SCALE, py = 520 * SCALE;
      c.fillStyle = '#b8dcf5'; c.beginPath(); c.ellipse(px, py, 150, 80, 0.15, 0, 7); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(px - 90 + k * 40, py - 30); c.lineTo(px - 70 + k * 40, py + 10); c.stroke(); }
    }
    // the road: curbs, asphalt, middle line
    c.lineJoin = 'round'; c.lineCap = 'round';
    path(); c.strokeStyle = T.snow ? '#c3d0e0' : '#5aa346'; c.lineWidth = HW * 2 + 40; c.stroke();
    path(); c.strokeStyle = '#fff'; c.lineWidth = HW * 2 + 12; c.stroke();
    path(); c.setLineDash([18, 18]); c.strokeStyle = '#ef4b4b'; c.lineWidth = HW * 2 + 12; c.stroke(); c.setLineDash([]);
    path(); c.strokeStyle = T.road; c.lineWidth = HW * 2; c.stroke();
    for (let k = 0; k < 500; k++) { const s = S[Math.floor(r() * N)], o = (r() * 2 - 1) * (HW - 4); c.fillStyle = 'rgba(0,0,0,.07)'; c.fillRect(s.x + s.nx * o, s.y + s.ny * o, 3, 3); }
    path(); c.setLineDash([16, 22]); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 3; c.stroke(); c.setLineDash([]);
    // start / finish checkers across the road at point 0
    const s0 = S[0];
    c.save(); c.translate(s0.x, s0.y); c.rotate(s0.a);
    for (let row = 0; row < 2; row++) for (let k = -HW; k < HW; k += 8) { c.fillStyle = ((k + HW) / 8 + row) % 2 ? '#fff' : '#20232c'; c.fillRect(-8 + row * 8, k, 8, 8); }
    c.restore();
    // start grid marks
    for (let g = 0; g < 8; g++) { const s = S[(N - 5 - Math.floor(g / 2) * 5) % N], o = g % 2 ? 18 : -18; c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(s.x + s.nx * o - 6, s.y + s.ny * o - 1, 12, 2); }
    // trees, flowers, little houses / snowmen (only where they are not on the road)
    const deco = [];
    for (let k = 0; k < 1600 && deco.length < 260; k++) {
      const x = B.ox + 40 + r() * (B.ww - 80), y = B.oy + 40 + r() * (B.wh - 80);
      if (!far(x, y, 46)) continue;
      if (deco.some(d => Math.hypot(d[0] - x, d[1] - y) < 40)) continue;
      deco.push([x, y, r()]);
    }
    B.deco = []; B.posts = [];
    for (let i = 0; i < N; i += 6) for (const sg of [-1, 1]) { const sv = S[i]; B.posts.push([sv.x + sv.nx * sg * (WALL + 8), sv.y + sv.ny * sg * (WALL + 8)]); }
    deco.sort((a, b) => a[1] - b[1]).forEach(([x, y, q]) => {
      const beyond = nearest(B, x, y, null).d > WALL + 22;
      if (beyond && !T.snow && (q < 0.55 || q >= 0.85)) { B.deco.push([x, y, q, q < 0.55 ? 'tree' : 'house']); return; }
      if (beyond && T.snow && q < 0.8) { B.deco.push([x, y, q, q < 0.6 ? 'pine' : 'snowman']); return; }
      if (!T.snow && (q < 0.55 || q >= 0.85)) q = 0.6 + q * 0.2;     // too close to the road for a tree: flowers instead
      if (T.snow && q < 0.8) q = 0.9;
      if (!T.snow) {
        if (q < 0.55) { c.fillStyle = 'rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(x + 4, y + 14, 16, 6, 0, 0, 7); c.fill();
          c.fillStyle = '#7a4b2a'; c.fillRect(x - 3, y, 6, 14); c.fillStyle = q < 0.3 ? '#2f8a43' : '#3fa34f'; c.beginPath(); c.arc(x, y - 4, 16, 0, 7); c.fill();
          c.fillStyle = 'rgba(255,255,255,.15)'; c.beginPath(); c.arc(x - 5, y - 9, 6, 0, 7); c.fill(); }
        else if (q < 0.85) { for (let f = 0; f < 4; f++) { c.fillStyle = ['#ffd43b', '#ff8fab', '#fff', '#b197fc'][f]; c.fillRect(x + (f % 2) * 9 - 4, y + Math.floor(f / 2) * 8 - 4, 4, 4); } }
        else { c.fillStyle = '#e9c46a'; c.fillRect(x - 14, y - 8, 28, 20); c.fillStyle = '#d1495b'; c.beginPath(); c.moveTo(x - 18, y - 8); c.lineTo(x, y - 24); c.lineTo(x + 18, y - 8); c.fill(); c.fillStyle = '#5b3a29'; c.fillRect(x - 4, y + 2, 8, 10); }
      } else {
        if (q < 0.6) { c.fillStyle = 'rgba(0,0,0,.1)'; c.beginPath(); c.ellipse(x + 4, y + 16, 14, 5, 0, 0, 7); c.fill();
          c.fillStyle = '#2b6a47'; c.beginPath(); c.moveTo(x, y - 26); c.lineTo(x + 16, y + 10); c.lineTo(x - 16, y + 10); c.fill();
          c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, y - 26); c.lineTo(x + 8, y - 8); c.lineTo(x - 8, y - 8); c.fill(); c.fillStyle = '#6b4a2b'; c.fillRect(x - 3, y + 10, 6, 6); }
        else if (q < 0.8) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y + 6, 11, 0, 7); c.arc(x, y - 8, 8, 0, 7); c.fill(); c.strokeStyle = '#c3d0e0'; c.lineWidth = 2; c.stroke();
          c.fillStyle = '#ff922b'; c.fillRect(x, y - 9, 6, 2); c.fillStyle = '#20232c'; c.fillRect(x - 3, y - 11, 2, 2); c.fillRect(x + 2, y - 11, 2, 2); }
        else { c.fillStyle = '#c3d0e0'; c.beginPath(); c.arc(x, y, 5 + q * 6, 0, 7); c.fill(); }
      }
    });
    return c0;
  }

  // ---------- a race ----------
  //   kart = { name, ch, col, me, cpu, remote, x, y, a, md, v, steer, idx, laps, prog, ft, item, roll, boost, honey, sleep, done, place, gone }
  let R = null;
  const ITEMS = ['lily', 'honey', 'zzz'], ICON = { lily: '🪷', honey: '🍯', zzz: '💤' };
  function newRace(seed, trackId, players, cpus, online) {
    const B = buildTrack(trackId), N = B.N, rnd = rng(seed);
    const karts = players.map(p => ({ name: p.name, ch: p.ch || 'guest_boy', me: p.name === me.game_name, remote: online && p.name !== me.game_name }));
    for (let i = 0; i < cpus; i++) {
      const [nm, ch] = CPU_CHARS[(i + (seed % 8)) % CPU_CHARS.length];
      karts.push({ name: 'CPU ' + nm, ch, cpu: true, waitItem: 1, skill: 0.85 + rnd() * 0.09, lane: (rnd() * 2 - 1) * 18, phase: rnd() * 6 });
    }
    // grid order: the people at the back, the CPUs mixed in front (the same on every screen)
    for (let i = karts.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [karts[i], karts[j]] = [karts[j], karts[i]]; }
    karts.forEach((k, g) => {
      if (k.lane == null) { k.lane = 0; k.phase = g; k.skill = 1; }
      const s = B.S[(N - 5 - Math.floor(g / 2) * 5) % N], o = g % 2 ? 18 : -18;
      Object.assign(k, { col: COLORS[g % COLORS.length], x: s.x + s.nx * o, y: s.y + s.ny * o, a: s.a, md: s.a, v: 0, steer: 0, idx: (N - 5 - Math.floor(g / 2) * 5) % N,
        laps: -1, prog: 0, ft: null, item: null, roll: 0, boost: 0, honey: 0, sleep: 0, done: false, place: g + 1, wrong: 0, itemAt: 0,
        sx: s.x + s.nx * o, sy: s.y + s.ny * o, sa: s.a, rx: null, lapShown: 0 });
      k.prog = k.laps * N + k.idx;
    });
    R = { seed, B, karts, online, tm: 0, acc: 0, started: false, over: false, puddles: [], clouds: [], pudId: 1, firstAt: null, rnd: rng(seed ^ 0x5eed), cam: karts.find(k => k.me) || karts[0] };
    R.camA = R.cam.a;
    B.boxes.forEach(b => { b.back = 0; });
    fx.clear();
  }
  const mine = () => R && R.karts.find(k => k.me);
  const humanKarts = () => R.karts.filter(k => !k.cpu && !k.gone);

  // item odds: the further back you are, the better the item
  function rollItem(k) {
    const n = R.karts.length, q = n > 1 ? (k.place - 1) / (n - 1) : 0, u = R.rnd();
    const lily = 0.3 + q * 0.25, zzz = k.place === 1 ? 0 : 0.12 + q * 0.3;
    return u < lily ? 'lily' : u < lily + zzz ? 'zzz' : 'honey';
  }

  // ---------- driving ----------
  const keys = {}, pad = {};
  let autoDrive = params.get('auto') === '1';     // tests: my kart drives itself
  function myInput() {
    if (autoDrive) return cpuInput(mine());
    let s = 0;
    if (keys.ArrowLeft || keys.KeyA || pad.l || pad.tl) s -= 1;
    if (keys.ArrowRight || keys.KeyD || pad.r || pad.tr) s += 1;
    return { s, brake: !!(keys.ArrowDown || keys.KeyS || pad.b) };
  }
  function cpuInput(k) {
    const B = R.B, N = B.N;
    const look = 12 + Math.floor(k.v / 30);
    const s = B.S[(k.idx + look) % N];
    const lane = clamp(k.lane + Math.sin(R.tm * 0.4 + k.phase) * 14, -HW + 12, HW - 12);
    let tx = s.x + s.nx * lane, ty = s.y + s.ny * lane;
    // step around a honey puddle just ahead
    for (const p of R.puddles) { const d = Math.hypot(p.x - tx, p.y - ty); if (d < 30) { const side = ((p.x - s.x) * s.nx + (p.y - s.y) * s.ny) > 0 ? -1 : 1; tx += s.nx * side * 28; ty += s.ny * side * 28; } }
    const want = Math.atan2(ty - k.y, tx - k.x), d = wrapA(want - k.a);
    const bend = B.S[k.idx].bend;
    return { s: clamp(d * 3, -1, 1), brake: bend > 0.9 && k.v > 200 };
  }
  // rubber band: CPUs far ahead of every person ease off, far behind they push a little
  function cpuPace(k) {
    const hs = R.karts.filter(x => !x.cpu && !x.gone);
    if (!hs.length) return 1;
    const N = R.B.N, best = Math.max(...hs.map(x => x.prog)), worst = Math.min(...hs.map(x => x.prog));
    if (k.prog > best + N * 0.15) return 0.88;
    if (k.prog < worst - N * 0.25) return 1.08;
    return 1;
  }
  function drive(k, inp) {
    const B = R.B, N = B.N, dt = STEP;
    if (k.done) { k.v = Math.max(0, k.v - 120 * dt); inp = { s: 0, brake: false }; }
    k.boost = Math.max(0, k.boost - dt); k.honey = Math.max(0, k.honey - dt); k.sleep = Math.max(0, k.sleep - dt);
    const q = nearest(B, k.x, k.y, k.idx);
    const off = Math.abs(q.lat) > HW + 4;
    k.off = off; k.offT = off && !k.done ? (k.offT || 0) + dt : 0;
    let top = VMAX * (k.cpu ? k.skill * cpuPace(k) : 1);
    if (off) top *= k.cpu ? VOFF : 0.55;   // people lose a little less on the grass
    if (k.honey > 0) top = Math.min(top, 90);
    if (k.sleep > 0) top *= 0.55;
    if (k.boost > 0) top = VBOOST;
    if (k.done) top = 0;
    let s = inp.s;
    if (k.sleep > 0) s += Math.sin(R.tm * 7 + k.place) * 0.6;
    if (k.cpu || k.remote) k.steer += (s - k.steer) * Math.min(1, dt * 12);
    else {
      // people: the wheel turns in gently (a short tap = a small turn) and comes back to the middle quickly
      const back = s === 0 || Math.sign(s) !== Math.sign(k.steer);
      k.steer += clamp(s - k.steer, -1, 1) * Math.min(1, dt * (back ? 9 : 6));
      // steering help: with no key held on the road, the kart slowly lines up with the road
      if (s === 0 && !off && !k.done && k.v > 40) {
        const d = wrapA(B.S[(q.i + 8) % N].a - k.a);
        if (Math.abs(d) < 0.7) k.a = wrapA(k.a + clamp(d, -1, 1) * Math.min(1, dt * 1.0));
      }
    }
    if (k.v < top) k.v = Math.min(top, k.v + (k.boost > 0 ? 500 : ACC) * dt);
    else k.v = Math.max(top, k.v - (off ? 380 : 220) * dt);
    if (inp.brake) k.v = Math.max(0, k.v - 380 * dt);
    k.a = wrapA(k.a + k.steer * TURN * dt * clamp(k.v / 110, 0.25, 1) * (k.boost > 0 ? 0.85 : 1));
    // the kart's movement follows its nose (slowly on snow, so it slides; people slide a little less)
    k.md = wrapA(k.md + wrapA(k.a - k.md) * Math.min(1, dt * (k.cpu ? B.T.grip : Math.max(B.T.grip, 6.5))));
    k.x += Math.cos(k.md) * k.v * dt; k.y += Math.sin(k.md) * k.v * dt;
    trailFx(k, off);
    // fences far from the road
    const q2 = nearest(B, k.x, k.y, q.i);
    if (Math.abs(q2.lat) > WALL) {
      const sv = B.S[q2.i], sg = Math.sign(q2.lat);
      k.x = sv.x + sv.nx * sg * WALL; k.y = sv.y + sv.ny * sg * WALL; k.v *= 0.5;
      if (k.me) { SND.bump(); fx.shake(3, 0.15); }
    }
    // laps: going past point 0 forward adds a lap, backward takes it away
    const ni = q2.i;
    if (ni - k.idx < -N / 2) k.laps++;
    else if (ni - k.idx > N / 2) k.laps--;
    k.idx = ni; k.prog = k.laps * N + ni;
    // wrong way?
    const dirOk = Math.cos(wrapA(k.a - B.S[ni].a)) > -0.2;
    k.wrong = dirOk || k.v < 30 ? 0 : k.wrong + dt;
    if (k.me && k.laps > (k.lapsSeen == null ? 0 : k.lapsSeen) && k.laps >= 1) { (k.lapTimes = k.lapTimes || []).push(Math.round((R.tm - (k.lapStart || 0)) * 10) / 10); k.lapStart = R.tm; }
    if (k.me) k.lapsSeen = Math.max(k.lapsSeen || 0, k.laps);
    if (!k.done && k.laps >= LAPS) finishKart(k);
    else if (k.me && k.laps > k.lapShown && k.laps >= 1) { k.lapShown = k.laps; SND.lap(); fxw.text(k.x, k.y, k.laps === LAPS - 1 ? t('kt.final') : `${t('kt.lap')} ${k.laps + 1}/${LAPS}`, { color: k.laps === LAPS - 1 ? '#ff6b6b' : '#ffd166', size: 20, life: 1.4 }); }
  }
  function finishKart(k, ft) {
    if (k.done) return;
    k.done = true; k.ft = ft != null ? ft : Math.round(R.tm * 10) / 10;
    if (R.firstAt == null && !k.cpu) R.firstAt = R.tm;
    if (k.me) { SND.goal(); fxw.text(k.x, k.y, t('kt.goal'), { color: '#ffd166', size: 26, life: 2 }); fxw.sparks(k.x, k.y, { n: 40, colors: ['#ffd166', '#9bd77a', '#ff7aa2', '#fff'], speed: 220 }); VALPTouch.buzz(80);
      confetti = 2.5; fx.flash('#fff', 0.2, 0.35); }
  }
  // dust on the grass, snow spray, skid marks when the kart slides (only karts near my camera)
  const skids = [];
  function trailFx(k, off) {
    if (!k.me && Math.hypot(k.x - R.cam.x, k.y - R.cam.y) > 420) return;
    const slip = Math.abs(wrapA(k.a - k.md)), back = [k.x - Math.cos(k.a) * 12, k.y - Math.sin(k.a) * 12];
    k.fxT = (k.fxT || 0) - STEP;
    if (k.fxT > 0 || k.v < 60) return;
    k.fxT = 0.07;
    if (off) {
      fxw.dust(back[0], back[1], { n: 2, color: R.B.T.snow ? '#ffffff' : '#a8d483', speed: 40, life: 0.45 });
      if (k.me && Math.floor(R.tm * 8) !== Math.floor((R.tm - 0.07) * 8)) SND.rumble();
    }
    if (slip > 0.18 && k.v > 120) {
      const nx = -Math.sin(k.a) * 8, ny = Math.cos(k.a) * 8;
      skids.push({ x: back[0] + nx, y: back[1] + ny, a: k.md, t: R.tm }, { x: back[0] - nx, y: back[1] - ny, a: k.md, t: R.tm });
      if (skids.length > 300) skids.splice(0, skids.length - 300);
      if (k.me && R.tm - (k.skidT || 0) > 0.35) { k.skidT = R.tm; SND.skid(); }
    }
    if (k.boost > 0) fxw.sparks(back[0], back[1], { n: 1, colors: ['#ffd166', '#ff922b'], speed: 60, life: 0.25 });
  }
  function bumpKarts() {
    // I push myself away from others; the host / solo game also pushes the CPUs
    const ks = R.karts.filter(k => !k.gone);
    for (const a of ks) {
      if (a.remote) continue;
      for (const b of ks) {
        if (a === b) continue;
        const bx = b.remote ? b.sx : b.x, by = b.remote ? b.sy : b.y, dx = a.x - bx, dy = a.y - by, d = Math.hypot(dx, dy);
        if (d > 0.01 && d < KR * 2) {
          const push = (KR * 2 - d) * (b.remote ? 1 : 0.5);
          a.x += dx / d * push; a.y += dy / d * push;
          if (a.me && Math.abs(a.v - (b.v || 0)) > 60 && R.tm - (a.bumpT || 0) > 0.4) {
            a.bumpT = R.tm; SND.bump(); a.v *= 0.85; VALPTouch.buzz(25); fx.shake(3, 0.12);
            fxw.sparks((a.x + bx) / 2, (a.y + by) / 2, { n: 6, colors: ['#fff', '#ffd166'], speed: 110, life: 0.25 });
          }
        }
      }
    }
  }
  function places() {
    const sorted = R.karts.slice().sort((a, b) => (a.done && b.done ? a.ft - b.ft : a.done ? -1 : b.done ? 1 : b.prog - a.prog));
    sorted.forEach((k, i) => { k.place = i + 1; });
  }

  // ---------- items ----------
  function pickups(k) {
    if (k.item || k.roll > 0 || k.done) return;
    for (const b of R.B.boxes) {
      if (b.back > R.tm) continue;
      if (Math.hypot(b.x - k.x, b.y - k.y) < 20) {
        b.back = R.tm + BOX_BACK;     // (each screen keeps its own bubbles: no messages needed)
        k.roll = k.me ? 1.0 : 0.6; k.rolled = rollItem(k);
        if (k.me) SND.box();
        fxw.sparks(b.x, b.y, { n: 10, colors: ['#9bd77a', '#fff'], speed: 120 });
        return;
      }
    }
  }
  function tickItem(k) {
    if (k.roll > 0) {
      k.roll -= STEP;
      if (k.me && Math.floor(k.roll * 14) !== Math.floor((k.roll + STEP) * 14)) SND.roll();
      if (k.roll <= 0) { k.roll = 0; k.item = k.rolled; k.itemAt = R.tm; if (k.me) { SND.got(); paintPadItem(); } }
    }
    if (k.cpu && k.item && R.tm - k.itemAt > k.waitItem) cpuUse(k);
  }
  function cpuUse(k) {
    const B = R.B;
    if (k.item === 'lily' && B.S[(k.idx + 20) % B.N].bend > 0.6) return;    // dash on a straight bit
    if (k.item === 'honey' && R.tm - k.itemAt < 6 && !R.karts.some(o => o !== k && o.prog < k.prog && k.prog - o.prog < 30)) return;
    useItem(k);
  }
  function useItem(k) {
    if (!k.item || k.done || !R.started || R.over) return;
    const it = k.item; k.item = null; k.waitItem = 0.6 + R.rnd() * 2.2;
    if (k.me) paintPadItem();
    if (it === 'lily') {
      k.boost = T_BOOST;
      fxw.ring(k.x, k.y, { color: '#9bd77a', r: 30, life: 0.4 });
      if (k.me) { SND.boost(); fxw.text(k.x, k.y, t('kt.lily'), { color: '#9bd77a', size: 16 }); VALPTouch.buzz(30); }
      return;
    }
    const x = k.x - Math.cos(k.a) * 26, y = k.y - Math.sin(k.a) * 26;
    if (it === 'honey' && k.me) { SND.honey(); fxw.text(k.x, k.y, t('kt.honey'), { color: '#ffb703', size: 16 }); }
    if (it === 'zzz' && k.me) { SND.zzz(); fxw.text(k.x, k.y, t('kt.zzz'), { color: '#b197fc', size: 16 }); }
    if (!R.online || mode === 'host') hostItem(k.name, it, x, y);
    else if (net) net.send('use', { k: it, x: Math.round(x), y: Math.round(y) }, [hostName]);
  }
  // the host (or the solo game) decides what an item does
  function hostItem(name, it, x, y) {
    const k = R.karts.find(q => q.name === name); if (!k) return;
    if (it === 'honey') {
      const p = { id: R.pudId++, x, y, by: name, until: R.tm + 25 };
      addPuddle(p); tellAll({ t: 'pud', id: p.id, x: Math.round(x), y: Math.round(y), by: name });
    } else if (it === 'zzz') {
      places();
      const target = R.karts.find(q => q.place === k.place - 1 && !q.done) || R.karts.filter(q => q.place < k.place && !q.done).sort((a, b) => b.place - a.place)[0];
      if (!target) return;
      sendCloud(name, target.name); tellAll({ t: 'zzz', from: name, to: target.name });
    }
  }
  function addPuddle(p) { if (!R.puddles.some(q => q.id === p.id)) R.puddles.push({ ...p, born: R.tm, until: R.tm + 25 }); }
  function sendCloud(from, to) {
    const a = R.karts.find(q => q.name === from), b = R.karts.find(q => q.name === to);
    if (!a || !b) return;
    R.clouds.push({ from: a, to: b, t: 0 });
  }
  function tickPuddles() {
    R.puddles = R.puddles.filter(p => p.until > R.tm);
    for (const k of R.karts) {
      if (k.remote || k.done || k.gone) continue;
      if (k.cpu && R.online && mode !== 'host') continue;
      for (const p of R.puddles) {
        if (Math.hypot(p.x - k.x, p.y - k.y) > 18) continue;
        if (p.by === k.name && R.tm - p.born < 1) continue;
        removePuddle(p.id);
        if (k.boost > 0) { if (k.me) fxw.text(k.x, k.y, t('kt.dodge'), { color: '#9bd77a', size: 14 }); }
        else {
          k.honey = T_HONEY; k.v *= 0.5;
          fxw.sparks(k.x, k.y, { n: 10, colors: ['#ffb703', '#ffd166'], speed: 120 });
          if (k.me) { SND.splash(); SND.stuck(); fxw.text(k.x, k.y, t('kt.sticky'), { color: '#ffb703', size: 18 }); fx.shake(5, 0.25); VALPTouch.buzz(100); }
        }
        if (R.online) { if (mode === 'host') tellAll({ t: 'unpud', id: p.id }); else if (net) net.send('hit', { id: p.id }, [hostName]); }
        break;
      }
    }
  }
  function removePuddle(id) {
    const p = R.puddles.find(q => q.id === id); if (!p) return;
    R.puddles = R.puddles.filter(q => q.id !== id);
    fxw.sparks(p.x, p.y, { n: 8, colors: ['#ffb703', '#ffd166'], speed: 90 });
  }
  function tickClouds(dt) {
    for (const c of R.clouds) {
      c.t += dt / 0.8;
      if (c.t >= 1 && !c.hit) {
        c.hit = true;
        const k = c.to;
        // only the owner of the kart puts it to sleep (the others see it in the snapshots)
        const mineToDo = k.me || (k.cpu && (!R.online || mode === 'host'));
        if (mineToDo && !k.done) {
          if (k.boost > 0) { if (k.me) fxw.text(k.x, k.y, t('kt.dodge'), { color: '#9bd77a', size: 14 }); }
          else { k.sleep = T_SLEEP; if (k.me) { SND.sleepy(); fxw.text(k.x, k.y, t('kt.sleepy'), { color: '#b197fc', size: 18 }); VALPTouch.buzz(120); } }
        }
      }
    }
    R.clouds = R.clouds.filter(c => c.t < 1.3);
  }

  // ---------- the race loop ----------
  function simStep() {
    for (const k of R.karts) {
      if (k.remote || k.gone) continue;
      if (k.cpu && R.online && mode !== 'host') continue;     // guests see the host's CPUs
      const inp = k.cpu ? cpuInput(k) : myInput();
      drive(k, inp);
      pickups(k); tickItem(k);
    }
    bumpKarts();
    tickPuddles();
    R.tm += STEP;
  }
  function update(dt) {
    if (!R) return;
    // other screens' karts glide toward where they said they are
    for (const k of R.karts) {
      if (k.remote || (k.cpu && R.online && mode !== 'host')) {
        if (k.rx == null) continue;
        const age = Math.min(0.5, (performance.now() - k.rt) / 1000);
        const px = k.rx + Math.cos(k.ra) * k.v * age, py = k.ry + Math.sin(k.ra) * k.v * age, f = Math.min(1, dt * 10);
        if (Math.hypot(px - k.sx, py - k.sy) > 120) { k.sx = px; k.sy = py; } else { k.sx += (px - k.sx) * f; k.sy += (py - k.sy) * f; }
        k.sa = wrapA(k.sa + wrapA(k.ra - k.sa) * f);
        k.x = k.sx; k.y = k.sy; k.a = k.sa;
      } else { k.sx = k.x; k.sy = k.y; k.sa = k.a; }
    }
    if (!R.started || R.over) return;
    R.acc += dt;
    let n = 0;
    while (R.acc >= STEP && n++ < 8) { R.acc -= STEP; simStep(); }
    if (n >= 8) R.acc = 0;
    tickClouds(dt);
    places();
    const m = mine();
    if (engine && m) {
      try {
        const tgt = 50 + m.v * (m.boost > 0 ? 0.42 : 0.33), now = ac.currentTime;
        engine.o.frequency.setTargetAtTime(tgt, now, 0.05);
        engine.f.frequency.setTargetAtTime(m.off ? 260 : m.boost > 0 ? 1100 : 600, now, 0.08);
        engine.g.gain.setTargetAtTime(m.done ? 0.008 : 0.022 + Math.min(0.015, m.v / 20000), now, 0.1);
      } catch (e) { /* ignore */ }
    }
    netTick();
    // the end: every person home, or AFTER_FIRST seconds after the first person, or the time limit
    if (!R.online || mode === 'host') {
      const hs = humanKarts();
      if (R.tm >= LIMIT || (hs.length && hs.every(k => k.done)) || (R.firstAt != null && R.tm - R.firstAt > AFTER_FIRST)) endRace();
    }
  }

  // ---------- drawing: a chase camera behind my kart ----------
  //   The ground is the flat track picture seen in perspective (row by row into a small 320x200 picture,
  //   then scaled up, for a chunky pixel look). Trees, houses, fence posts, bubbles and karts are drawn
  //   standing up, smaller when far away, from far to near. Mountains in the sky turn with the camera.
  let clock = 0;
  const CAM_H = 30, CAM_D = 140, FAR = 1600;
  const floorCv = document.createElement('canvas');
  function setView() {   // the floor picture is half the size of the screen picture (chunky pixels)
    CX = W / 2; LW = W / 2; LH = H / 2; HOR = tall ? 104 : 64; FK = tall ? 0.78 : 1;
    floorCv.width = LW; floorCv.height = LH;
    fctx = floorCv.getContext('2d'); fimg = fctx.createImageData(LW, LH); fbuf = new Uint32Array(fimg.data.buffer);
  }
  setView();
  const cam = { x: 0, y: 0, a: 0, cs: 1, sn: 0, f: 260 };
  function setCam() {
    const k = R.cam;
    cam.a = R.camA; cam.cs = Math.cos(cam.a); cam.sn = Math.sin(cam.a); cam.f = (R.fov || 260) * FK;
    cam.x = k.sx - cam.cs * CAM_D; cam.y = k.sy - cam.sn * CAM_D;
  }
  // world point (and height above the ground) -> screen point + scale (screen px per world unit); null when behind me
  function proj(x, y, hgt = 0) {
    const dx = x - cam.x, dy = y - cam.y, z = dx * cam.cs + dy * cam.sn;
    if (z < 12) return null;
    const xr = -dx * cam.sn + dy * cam.cs, s = cam.f / z;
    return { x: (LW / 2 + xr * s) * 2, y: (HOR + (CAM_H - hgt) * s) * 2, s: s * 2, z };
  }
  // effects are drawn on the screen: put them where the world point is right now
  const fxw = {
    text(x, y, str, o) { const p = proj(x, y); fx.text(p ? p.x : CX, (p ? p.y : H * 0.66) - 72, str, o); },
    sparks(x, y, o) { const p = proj(x, y, 4); if (p) fx.sparks(p.x, p.y, o); },
    dust(x, y, o) { const p = proj(x, y); if (p) fx.dust(p.x, p.y, o); },
    ring(x, y, o) { const p = proj(x, y, 6); if (p) fx.ring(p.x, p.y, o); }
  };
  function drawFloor() {
    const B = R.B, tex = B.tex, tw = B.ww, th = B.wh, gp = B.groundPx, hp = B.hazePx, f = cam.f, half = LW / 2;
    const rx = -cam.sn, ry = cam.cs;
    for (let y = HOR + 1; y < LH; y++) {
      const z = CAM_H * f / (y - HOR), row = y * LW;
      if (z > FAR) { fbuf.fill(hp, row, row + LW); continue; }
      const st = z / f, sx = rx * st, sy = ry * st;
      let wx = cam.x + cam.cs * z - sx * half - B.ox, wy = cam.y + cam.sn * z - sy * half - B.oy;
      for (let x = 0; x < LW; x++) {
        const ix = Math.floor(wx), iy = Math.floor(wy);
        fbuf[row + x] = (ix >= 0 && iy >= 0 && ix < tw && iy < th) ? tex[iy * tw + ix] : gp;
        wx += sx; wy += sy;
      }
    }
    fctx.putImageData(fimg, 0, 0);
  }
  function drawSky(c) {
    const T = R.B.T, hy = HOR * 2;
    const g = c.createLinearGradient(0, 0, 0, hy);
    g.addColorStop(0, T.snow ? '#8fa9c9' : '#5fb3f0'); g.addColorStop(1, T.snow ? '#dfe8f3' : '#cdeefc');
    c.fillStyle = g; c.fillRect(0, 0, W, hy + 4);
    // the view is fovA wide, so one full turn = P screen px: shapes with whole waves per turn join up seamlessly
    const fovA = 2 * Math.atan(LW / 2 / cam.f), P = W * 2 * Math.PI / fovA, off = cam.a / (2 * Math.PI) * P;
    const ridge = (amp, base, ks, col, cap) => {
      c.fillStyle = col; c.beginPath(); c.moveTo(0, hy + 2);
      for (let x = 0; x <= W; x += 4) {
        const u = (x + off) / P * 2 * Math.PI;
        c.lineTo(x, hy - base - amp * ks.reduce((s, [k, w, ph]) => s + w * Math.sin(k * u + ph), 0));
      }
      c.lineTo(W, hy + 2); c.fill();
      if (cap) {   // snowy tops
        c.fillStyle = 'rgba(255,255,255,.85)';
        for (let x = 0; x <= W; x += 4) {
          const u = (x + off) / P * 2 * Math.PI, h = base + amp * ks.reduce((s, [k, w, ph]) => s + w * Math.sin(k * u + ph), 0);
          if (h > base + amp * 0.55) c.fillRect(x, hy - h, 4, (h - base - amp * 0.55) * 0.8 + 2);
        }
      }
    };
    ridge(26, 18, [[5, 0.6, 0], [11, 0.3, 1.3], [23, 0.15, 2]], T.snow ? '#9db0c8' : '#8fb7d6', T.snow);
    ridge(12, 4, [[7, 0.5, 2], [17, 0.35, 0.4], [29, 0.2, 1]], T.snow ? '#c9d6e6' : '#5f9f58', false);
    // a few clouds
    c.font = '22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 0; i < 6; i++) { let x = ((i * P / 6 - off * 0.9 + clock * 3) % P + P) % P; if (x < W + 40) c.fillText('☁️', x - 20, 22 + (i * 37) % 60); }
  }
  // ---- standing things
  function tree(c, p, q) {
    const s = p.s;
    c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(p.x, p.y, 14 * s, Math.max(1, 14 * s * CAM_H / p.z), 0, 0, 7); c.fill();
    c.fillStyle = '#7a4b2a'; c.fillRect(p.x - 3 * s, p.y - 16 * s, 6 * s, 16 * s);
    c.fillStyle = q < 0.3 ? '#2f8a43' : '#3fa34f'; c.beginPath(); c.arc(p.x, p.y - 30 * s, 17 * s, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.arc(p.x - 6 * s, p.y - 36 * s, 6 * s, 0, 7); c.fill();
  }
  function pine(c, p) {
    const s = p.s;
    c.fillStyle = '#6b4a2b'; c.fillRect(p.x - 3 * s, p.y - 8 * s, 6 * s, 8 * s);
    c.fillStyle = '#2b6a47'; c.beginPath(); c.moveTo(p.x, p.y - 48 * s); c.lineTo(p.x + 17 * s, p.y - 6 * s); c.lineTo(p.x - 17 * s, p.y - 6 * s); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(p.x, p.y - 48 * s); c.lineTo(p.x + 8 * s, p.y - 28 * s); c.lineTo(p.x - 8 * s, p.y - 28 * s); c.fill();
  }
  function house(c, p, q) {
    const s = p.s;
    c.fillStyle = q > 0.93 ? '#cfe3f5' : '#e9c46a'; c.fillRect(p.x - 16 * s, p.y - 22 * s, 32 * s, 22 * s);
    c.fillStyle = '#d1495b'; c.beginPath(); c.moveTo(p.x - 20 * s, p.y - 22 * s); c.lineTo(p.x, p.y - 38 * s); c.lineTo(p.x + 20 * s, p.y - 22 * s); c.fill();
    c.fillStyle = '#5b3a29'; c.fillRect(p.x - 4 * s, p.y - 12 * s, 8 * s, 12 * s);
    c.fillStyle = '#9fd3ff'; c.fillRect(p.x + 7 * s, p.y - 17 * s, 6 * s, 6 * s); c.fillRect(p.x - 13 * s, p.y - 17 * s, 6 * s, 6 * s);
  }
  function snowman(c, p) {
    const s = p.s;
    c.fillStyle = '#fff'; c.strokeStyle = '#c3d0e0'; c.lineWidth = Math.max(1, s);
    c.beginPath(); c.arc(p.x, p.y - 10 * s, 10 * s, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.arc(p.x, p.y - 25 * s, 7 * s, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#ff922b'; c.fillRect(p.x, p.y - 25 * s, 6 * s, 2 * s);
    c.fillStyle = '#20232c'; c.fillRect(p.x - 3 * s, p.y - 28 * s, 2 * s, 2 * s); c.fillRect(p.x + 2 * s, p.y - 28 * s, 2 * s, 2 * s);
  }
  function post(c, p, snow) {
    const s = p.s;
    c.fillStyle = snow ? '#8a6a4a' : '#9a6b3f'; c.fillRect(p.x - 1.6 * s, p.y - 11 * s, 3.2 * s, 11 * s);
    c.fillStyle = snow ? '#fff' : '#ef4b4b'; c.fillRect(p.x - 1.6 * s, p.y - 11 * s, 3.2 * s, 3 * s);
  }
  function bubble(c, p) {
    const s = p.s, r = 9 * s;
    c.fillStyle = 'rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(p.x, p.y, r, Math.max(1, r * CAM_H / p.z), 0, 0, 7); c.fill();
    const y = p.y - (14 + Math.sin(clock * 3 + p.z) * 2) * s;
    c.fillStyle = 'rgba(155,215,122,.45)'; c.beginPath(); c.arc(p.x, y, r, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = Math.max(1, s * 0.8); c.stroke();
    if (r > 4) { c.font = `${Math.round(r * 1.2)}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🍀', p.x, y + 1); }
  }
  function puddle(c, p) {
    const s = p.s, fl = CAM_H / p.z;
    c.fillStyle = '#e09f1f'; c.beginPath(); c.ellipse(p.x, p.y, 17 * s, Math.max(1, 17 * s * fl), 0, 0, 7); c.fill();
    c.fillStyle = '#ffc94a'; c.beginPath(); c.ellipse(p.x - 2 * s, p.y - 1, 11 * s, Math.max(1, 10 * s * fl), 0, 0, 7); c.fill();
  }
  // a kart seen from behind, the side or the front (whichever way it faces the camera)
  function kart3d(c, k, p) {
    const s = p.s, rel = wrapA(k.sa - Math.atan2(k.sy - cam.y, k.sx - cam.x)), ar = Math.abs(rel);
    const view = ar < 0.75 ? 'back' : ar > 2.4 ? 'front' : 'side', right = rel > 0;
    const bob = k.v > 40 ? Math.sin(clock * 22 + p.z) * 0.6 * s : 0;
    c.save(); c.translate(p.x, p.y);
    if (k.sleep > 0 || k.eSleep) c.rotate(Math.sin(clock * 9) * 0.1);
    else if (k.me) c.rotate(-k.steer * 0.06);
    // shadow (and honey under the wheels)
    c.fillStyle = (k.honey > 0 || k.eHoney) ? 'rgba(255,183,3,.7)' : 'rgba(0,0,0,.28)';
    c.beginPath(); c.ellipse(0, 0, (view === 'side' ? 19 : 14) * s, Math.max(1.5, 6 * s * CAM_H / p.z + 1.5 * s), 0, 0, 7); c.fill();
    const im = sheet(walkOf(k.ch)), row = view === 'back' ? 3 : view === 'front' ? 0 : right ? 2 : 1;
    const body = (x, y, w, h) => { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, Math.min(w, h) * 0.3) : c.rect(x, y, w, h); c.fill(); };
    const driver = (dx) => { c.imageSmoothingEnabled = false; if (im.complete && im.naturalWidth) c.drawImage(im, 32, row * 32, 32, 32, dx - 10 * s, -27 * s + bob, 20 * s, 20 * s); };
    if (view === 'side') {
      const d = right ? 1 : -1;
      c.fillStyle = '#20232c'; c.beginPath(); c.arc(-11 * s, -3.5 * s, 4 * s, 0, 7); c.arc(11 * s, -3.5 * s, 4 * s, 0, 7); c.fill();
      driver(-2 * d * s);
      c.fillStyle = k.col; body(-16 * s, -11 * s + bob, 32 * s, 7 * s);
      c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(-12 * s, -10 * s + bob, 22 * s, 2 * s);
      c.fillStyle = '#20232c'; c.fillRect(d > 0 ? 12 * s : -15 * s, -13 * s + bob, 3 * s, 4 * s);
      c.fillStyle = '#20232c'; c.beginPath(); c.arc(-11 * s, -3.5 * s, 3.2 * s, 0, 7); c.arc(11 * s, -3.5 * s, 3.2 * s, 0, 7); c.fill();
      c.fillStyle = '#bbb'; c.beginPath(); c.arc(-11 * s, -3.5 * s, 1.3 * s, 0, 7); c.arc(11 * s, -3.5 * s, 1.3 * s, 0, 7); c.fill();
      if (k.boost > 0 || k.eBoost) { c.fillStyle = ['#ffd166', '#ff922b'][Math.floor(clock * 20) % 2]; c.beginPath(); c.moveTo(-16 * d * s, -9 * s); c.lineTo(-(26 + Math.random() * 6) * d * s, -7 * s); c.lineTo(-16 * d * s, -5 * s); c.fill(); }
    } else {
      c.fillStyle = '#20232c'; c.fillRect(-14 * s, -7 * s, 6 * s, 7 * s); c.fillRect(8 * s, -7 * s, 6 * s, 7 * s);
      if (view === 'back') driver(0);
      c.fillStyle = k.col; body(-12 * s, -12 * s + bob, 24 * s, 9 * s);
      c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(-9 * s, -11 * s + bob, 18 * s, 2 * s);
      if (view === 'back') {
        c.fillStyle = '#20232c'; c.fillRect(-10 * s, -5 * s + bob, 20 * s, 2 * s);
        c.fillStyle = '#ff6b6b'; c.fillRect(-11 * s, -9 * s + bob, 3 * s, 2 * s); c.fillRect(8 * s, -9 * s + bob, 3 * s, 2 * s);
        if (k.boost > 0 || k.eBoost) { c.fillStyle = ['#ffd166', '#ff922b'][Math.floor(clock * 20) % 2]; for (const ex of [-5, 5]) { c.beginPath(); c.moveTo((ex - 2) * s, -5 * s); c.lineTo(ex * s, (2 + Math.random() * 5) * s); c.lineTo((ex + 2) * s, -5 * s); c.fill(); } }
      } else {
        c.fillStyle = '#fff6b0'; c.fillRect(-10 * s, -9 * s + bob, 4 * s, 3 * s); c.fillRect(6 * s, -9 * s + bob, 4 * s, 3 * s);
        driver(0);
      }
    }
    c.restore();
  }
  function drawWorld(c) {
    const B = R.B, list = [];
    const add = (p, fn) => { if (p && p.z < FAR && p.x > -200 && p.x < W + 200) list.push([p.z, fn, p]); };
    for (const d of B.deco) add(proj(d[0], d[1]), d[3]);
    for (const q of B.posts) { const p = proj(q[0], q[1]); if (p && p.z < 900) add(p, 'post'); }
    for (const b of B.boxes) if (b.back <= R.tm) add(proj(b.x, b.y), 'bubble');
    for (const pd of R.puddles) add(proj(pd.x, pd.y), 'puddle');
    for (const k of R.karts) if (!k.gone) { const p = proj(k.sx, k.sy); if (p) { p.k = k; add(p, 'kart'); } }
    list.sort((a, b) => b[0] - a[0]);
    // skid marks lie flat on the road (under everything)
    for (const sk of skids) {
      const age = R.tm - sk.t; if (age > 4 || age < 0) continue;
      const p = proj(sk.x, sk.y); if (!p || p.z > 500) continue;
      c.fillStyle = `rgba(30,30,40,${0.3 * (1 - age / 4)})`; c.fillRect(p.x - 2 * p.s, p.y, 4 * p.s, Math.max(1, 6 * p.s * CAM_H / p.z));
    }
    const snow = B.T.snow;
    // anything between the camera and MY kart that covers it is drawn see-through, so I never lose my kart
    const mk = list.find(e => e[1] === 'kart' && e[2].k.me), mp = mk && mk[2];
    const myBox = mp && [mp.x - 22 * mp.s, mp.y - 34 * mp.s, mp.x + 22 * mp.s, mp.y + 6 * mp.s];
    const SIZE = { tree: [18, 48], pine: [18, 49], house: [21, 39], snowman: [11, 33], post: [2, 11], bubble: [10, 25], puddle: [18, 3], kart: [20, 46] };
    const covers = (fn, p) => {
      if (!myBox || p === mp || p.z >= mp.z) return false;
      const [w, h] = SIZE[fn] || [20, 40];
      return p.x + w * p.s > myBox[0] && p.x - w * p.s < myBox[2] && p.y > myBox[1] && p.y - h * p.s < myBox[3];
    };
    for (const [, fn, p] of list) {
      const see = covers(fn, p);
      if (see) c.globalAlpha = 0.3;
      if (fn === 'tree') tree(c, p, p.z % 1);
      else if (fn === 'pine') pine(c, p);
      else if (fn === 'house') house(c, p, 0.5);
      else if (fn === 'snowman') snowman(c, p);
      else if (fn === 'post') post(c, p, snow);
      else if (fn === 'bubble') bubble(c, p);
      else if (fn === 'puddle') puddle(c, p);
      else if (fn === 'kart') {
        const k = p.k;
        kart3d(c, k, p);
        c.textAlign = 'center'; c.textBaseline = 'middle';
        if (k.sleep > 0 || k.eSleep) { c.font = `${Math.max(10, Math.round(8 * p.s))}px sans-serif`; c.fillText('💤', p.x + 10 * p.s, p.y - (36 + Math.sin(clock * 4) * 2) * p.s); }
        if (!k.me && p.z < 900) {
          c.font = '10px Galmuri11, monospace';
          const nm = cpuShow(k.name).length > 8 ? cpuShow(k.name).slice(0, 7) + '…' : cpuShow(k.name), ny = p.y - 36 * p.s - 6;
          c.fillStyle = 'rgba(0,0,0,.55)'; c.fillText(nm, p.x + 1, ny + 1); c.fillStyle = k.cpu ? '#ffffff' : '#ffd166'; c.fillText(nm, p.x, ny);
        }
      }
      if (see) c.globalAlpha = 1;
    }
    // Snore clouds flying to their target
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const cl of R.clouds) {
      const u = Math.min(1, cl.t), x = cl.from.sx + (cl.to.sx - cl.from.sx) * u, y = cl.from.sy + (cl.to.sy - cl.from.sy) * u;
      const p = proj(x, y, 30 + 20 * Math.sin(u * Math.PI)); if (!p) continue;
      c.font = `${Math.max(12, Math.min(60, Math.round(14 * p.s)))}px sans-serif`; c.fillText(cl.t < 1 ? '☁️' : '💤', p.x, p.y);
    }
  }
  const ord = n => (L.get() === 'ko' ? n + '등' : L.get() === 'vi' ? '#' + n : n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'));
  const fmtT = s => s == null ? '-' : `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
  let confetti = 0;
  const conf = [];
  function drawScreenFx(c, dt) {
    const m = mine(); if (!m) return;
    // speed lines while dashing
    if (m.boost > 0 || m.v > VMAX * 1.05) {
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2;
      for (let i = 0; i < 14; i++) {
        const sd = (i * 97.3) % 1, x = (i * 53 + 17) % W, y = ((clock * 900 + i * 131) % (H + 80)) - 40;
        if (Math.abs(x - CX) < 70) continue;
        c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 26 + sd * 20); c.stroke();
      }
    }
    // confetti after my finish
    if (confetti > 0) {
      confetti -= dt;
      for (let i = 0; i < 4; i++) conf.push({ x: Math.random() * W, y: -10, vx: (Math.random() - 0.5) * 60, vy: 80 + Math.random() * 120, c: COLORS[Math.floor(Math.random() * COLORS.length)], r: Math.random() * 6 });
    }
    for (const p of conf) { p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 6; c.fillStyle = p.c; c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillRect(-3, -2, 6, 4); c.restore(); }
    for (let i = conf.length - 1; i >= 0; i--) if (conf[i].y > H + 10) conf.splice(i, 1);
  }
  // one short help line for beginners (first races) under the top bar
  let tipText = '', tipUntil = 0;
  function tip(txt, secs = 3) { tipText = txt; tipUntil = clock + secs; }
  function tutorTick() {
    const m = mine(); if (!m || !R.started || R.over || m.done) return;
    if (!R.tutor) return;
    const T = R.tutor;
    if (!T.steer && R.tm > 0.2) { T.steer = 1; tip(t('kt.tipSteer'), 4); }
    if (!T.bubble && R.tm > 4.5) { T.bubble = 1; tip(t('kt.tipBubble'), 4); }
    if (m.item && !T.used) { if (clock > tipUntil - 0.2) tip(t('kt.tipItem', { key: isTouch ? '🎁' : 'Space' }), 1.5); }
    if (!m.item && m.itemAt && !T.used) T.used = 1;
    if (m.offT > 1.6 && clock > tipUntil) tip(t('kt.tipRoad'), 2.5);
  }
  function drawTip(c) {
    if (!tipText || clock > tipUntil || !R.started || R.over) return;
    c.font = 'bold 14px Galmuri11, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const w = c.measureText(tipText).width + 28, a = Math.min(1, (tipUntil - clock) * 3);
    c.globalAlpha = a; c.fillStyle = 'rgba(16,19,27,.78)'; c.beginPath(); const ty = tall ? 152 : 70;   // upright: under the little map
    c.roundRect ? c.roundRect(CX - w / 2, ty, w, 28, 14) : c.rect(CX - w / 2, ty, w, 28); c.fill();
    c.fillStyle = '#ffd166'; c.fillText(tipText, CX, ty + 15); c.globalAlpha = 1;
  }
  function drawHud(c) {
    const m = mine(); if (!m) return;
    const pill = (x, y, w, h) => { c.fillStyle = 'rgba(16,19,27,.7)'; c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, 8) : c.rect(x, y, w, h); c.fill(); };
    // place (big) + lap + time
    pill(54, 8, 150, 50);
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.font = 'bold 30px Galmuri11, monospace'; c.fillStyle = m.place === 1 ? '#ffd166' : '#fff'; c.fillText(ord(m.place), 64, 33);
    c.font = '12px Galmuri11, monospace'; c.fillStyle = '#cfe8ff';
    c.fillText(`${t('kt.lap')} ${clamp(m.laps + 1, 1, LAPS)}/${LAPS}`, 134, 23);
    c.fillText(fmtT(m.done ? m.ft : R.tm), 134, 43);
    // item slot
    const ix = W - 128, iy = 8;
    pill(ix, iy, 56, 56);
    c.strokeStyle = m.item ? '#ffd166' : 'rgba(255,255,255,.3)'; c.lineWidth = m.item ? 2 + Math.abs(Math.sin(clock * 5)) * 2 : 2; c.strokeRect(ix + 6, iy + 6, 44, 44);
    c.textAlign = 'center'; c.font = '28px sans-serif';
    if (m.roll > 0) c.fillText(ICON[ITEMS[Math.floor(clock * 14) % 3]], ix + 28, iy + 30);
    else if (m.item) c.fillText(ICON[m.item], ix + 28, iy + 30 + Math.sin(clock * 6) * 1.5);
    if (!isTouch && m.item) { c.font = '9px Galmuri11, monospace'; c.fillStyle = '#fff'; c.fillText('Space', ix + 28, iy + 66); }
    drawMap(c);
    if (m.wrong > 0.8 && !m.done) {
      c.font = 'bold 22px Galmuri11, monospace'; c.fillStyle = ['#ff6b6b', '#fff'][Math.floor(clock * 4) % 2]; c.fillText(t('kt.wrong'), W / 2, 118);
    }
    if (m.done && !R.over) { c.font = 'bold 16px Galmuri11, monospace'; c.fillStyle = '#ffd166'; c.fillText(`${t('kt.goal')} ${fmtT(m.ft)} · ${t('kt.waitOthers')}`, W / 2, 84); }
    // a speed bar
    const sp = clamp(m.v / VBOOST, 0, 1);
    c.fillStyle = 'rgba(16,19,27,.6)'; c.fillRect(W / 2 - 60, H - 14, 120, 6);
    c.fillStyle = m.boost > 0 ? '#9bd77a' : '#ffd166'; c.fillRect(W / 2 - 60, H - 14, 120 * sp, 6);
  }
  function drawMap(c) {
    const B = R.B, sz = isTouch ? 80 : 92, s = sz / Math.max(B.ww, B.wh), x0 = isTouch ? 54 : 8, y0 = isTouch ? 64 : H - sz - 10;     // (phones: up top, away from the buttons)
    c.fillStyle = 'rgba(16,19,27,.55)'; c.fillRect(x0, y0, sz, sz);
    const mx = x => x0 + (x - B.ox) * s + (sz - B.ww * s) / 2, my = y => y0 + (y - B.oy) * s + (sz - B.wh * s) / 2;
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath();
    B.S.forEach((p, i) => (i % 4 ? null : i ? c.lineTo(mx(p.x), my(p.y)) : c.moveTo(mx(p.x), my(p.y)))); c.closePath(); c.stroke();
    for (const k of R.karts) { if (k.gone) continue; c.fillStyle = k.me ? '#fff' : k.col; c.beginPath(); c.arc(mx(k.sx), my(k.sy), k.me ? 3.5 : 2.5, 0, 7); c.fill(); if (k.me) { c.strokeStyle = '#20232c'; c.lineWidth = 1; c.stroke(); } }
  }
  function draw() {
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    if (!R) { ctx.fillStyle = '#5fb3f0'; ctx.fillRect(0, 0, W, H); return; }
    setCam();
    ctx.save(); fx.camera(ctx, W, H);
    drawSky(ctx);
    drawFloor();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(floorCv, 0, HOR + 1, LW, LH - HOR - 1, 0, (HOR + 1) * 2, W, (LH - HOR - 1) * 2);
    // haze toward the horizon
    const hz = ctx.createLinearGradient(0, HOR * 2, 0, HOR * 2 + 70);
    hz.addColorStop(0, R.B.T.snow ? 'rgba(223,232,243,1)' : 'rgba(205,238,252,.95)'); hz.addColorStop(1, 'rgba(205,238,252,0)');
    ctx.fillStyle = hz; ctx.fillRect(0, HOR * 2, W, 70);
    drawWorld(ctx);
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    if (R.started) { drawScreenFx(ctx, frameDt); drawHud(ctx); drawTip(ctx); }
    fx.drawScreen(ctx, W, H);
  }

  // ---------- loop ----------
  let last = performance.now(), frameDt = 0;
  // "▲ 2nd" when I pass someone
  function placeWatch() {
    const m = mine(); if (!m || m.done || R.tm < 2) return;
    if (m.lastPlace && m.place < m.lastPlace) { SND.up(); fxw.text(m.x, m.y, t('kt.up', { p: ord(m.place) }), { color: '#9bd77a', size: 16, life: 0.9 }); }
    m.lastPlace = m.place;
  }
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    clock += dt; fx.update(dt); frameDt = dt;
    update(dt);
    if (R && R.started && !R.over) { tutorTick(); placeWatch(); }
    if (R) {
      if (!R.started) { R.camA += dt * 0.15; }        // the menu: the camera slowly turns
      else R.camA = wrapA(R.camA + wrapA(R.cam.sa - R.camA) * Math.min(1, dt * 3.5));   // calmer camera swing
      // the view gets a little wider when you go fast
      const ft = 270 - clamp((R.cam.v || 0) / VBOOST, 0, 1) * 60;
      R.fov = (R.fov || ft) + (ft - (R.fov || ft)) * Math.min(1, dt * 2);
    }
    draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ---------- input ----------
  addEventListener('keydown', e => {
    if (!R || !R.started || R.over) return;
    if (['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Space', 'KeyA', 'KeyD', 'KeyS'].includes(e.code)) e.preventDefault();
    keys[e.code] = true;
    if ((e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'KeyX') && !e.repeat) { const m = mine(); if (m) useItem(m); }
  });
  addEventListener('keyup', e => { keys[e.code] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; for (const k in pad) pad[k] = 0; });
  document.addEventListener('visibilitychange', () => { last = performance.now(); });
  // phones: pressing the left / right half of the game picture also steers
  const halves = new Map();
  const halfSync = () => { pad.tl = [...halves.values()].includes('l') ? 1 : 0; pad.tr = [...halves.values()].includes('r') ? 1 : 0; };
  cv.addEventListener('pointerdown', e => {
    if (!R || !R.started || R.over) return;
    e.preventDefault(); const r = cv.getBoundingClientRect();
    halves.set(e.pointerId, e.clientX < r.left + r.width / 2 ? 'l' : 'r'); halfSync();
    try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  });
  cv.addEventListener('pointermove', e => { if (!halves.has(e.pointerId)) return; const r = cv.getBoundingClientRect(); halves.set(e.pointerId, e.clientX < r.left + r.width / 2 ? 'l' : 'r'); halfSync(); });
  const halfUp = e => { halves.delete(e.pointerId); halfSync(); };
  cv.addEventListener('pointerup', halfUp); cv.addEventListener('pointercancel', halfUp); cv.addEventListener('lostpointercapture', halfUp);
  VALPTouch.bindButtons('#pad button', pad, k => { if (k === 'i') { const m = mine(); if (m) useItem(m); } });
  function paintPadItem() { const m = mine(); $('padItem').textContent = m && m.item ? ICON[m.item] : '🎁'; }

  // ---------- start / finish ----------
  let mode = 'menu';      // menu | solo | host | guest
  let trackSel = TRACKS[lsGet('valp_kart_track')] ? lsGet('valp_kart_track') : 'pond';
  let cpuN = clamp(+lsGet('valp_kart_cpus') || 5, 1, 5);
  function paintOpts() {
    $('cpuN').textContent = cpuN;
    for (const id of ['trackOpts', 'roomTrack']) {
      $(id).innerHTML = Object.keys(TRACKS).map(k => `<button class="btn ${k === trackSel ? 'on' : 'ghost'}" type="button" data-tr="${k}">${esc(t('kt.' + k))}</button>`).join('');
      $(id).querySelectorAll('button').forEach(b => { b.onclick = () => { trackSel = b.dataset.tr; lsSet('valp_kart_track', trackSel); paintOpts(); if (mode === 'menu') preview(); }; });
    }
  }
  $('cpuDown').onclick = () => { cpuN = Math.max(1, cpuN - 1); lsSet('valp_kart_cpus', cpuN); paintOpts(); };
  $('cpuUp').onclick = () => { cpuN = Math.min(5, cpuN + 1); lsSet('valp_kart_cpus', cpuN); paintOpts(); };

  async function go() {
    for (const k in keys) keys[k] = false;
    for (const k in pad) pad[k] = 0;
    show(null); paintPadItem();
    $('pad').hidden = !isTouch;
    audio();
    [0, 1, 2].forEach(i => tone(523, 523, 0.14, 'square', 0.07, i));
    tone(1046, 1046, 0.35, 'square', 0.07, 3);
    await VALPTouch.countdown([t('kt.ready'), t('kt.ready2')], 3);
    if (!R || R.started) return;
    R.tutor = (+lsGet('valp_kart_races') || 0) < 3 ? {} : null;
    lsSet('valp_kart_races', String((+lsGet('valp_kart_races') || 0) + 1));
    halves.clear(); halfSync();
    last = performance.now(); R.acc = 0; R.started = true;
    startEngine();
  }
  function startSolo() {
    if (lsGet('valp_kart_seen') !== '1') { showHow(startSolo); return; }
    mode = 'solo';
    newRace(((Math.random() * 2 ** 32) >>> 0) || 1, trackSel, [{ name: me.game_name, ch: MY_CHAR }], cpuN, false);
    go();
  }
  $('soloBtn').onclick = startSolo;
  // the 3-step "how to race" card (before the very first race, and from the menu button)
  function showHow(then) {
    $('howList').innerHTML = [1, 2, 3].map(i => `<li>${t('kt.how' + i)}</li>`).join('');
    $('howTitle').textContent = t('kt.howTitle'); $('howGo').textContent = t('kt.howGo');
    show('how');
    $('howGo').onclick = () => { lsSet('valp_kart_seen', '1'); if (then) then(); else show(mode === 'menu' ? 'menu' : 'wait'); };
  }
  $('howBtn').onclick = () => showHow(null);

  function resultRows() {
    places();
    return R.karts.slice().sort((a, b) => a.place - b.place).map(k => ({ name: k.name, ch: k.ch, ft: k.done ? k.ft : null, gone: !!k.gone, me: k.me, cpu: !!k.cpu }));
  }
  function endRace(rows) {
    if (!R || R.over) return;
    R.over = true; stopEngine();
    $('pad').hidden = true;
    if (!rows) rows = resultRows();
    if (R.online && mode === 'host') tellAll({ t: 'end', rows: rows.map(r => [r.name, r.ft]) });
    const myRow = rows.findIndex(r => r.name === me.game_name), m = mine();
    let title = '', rec = '';
    if (m && m.done) {
      const place = myRow + 1;
      title = place === 1 ? t('kt.win') : t('kt.place', { n: place });
      if (place === 1 && rows.length > 1) lsSet('valp_kart_wins', String((+lsGet('valp_kart_wins') || 0) + 1));
      const key = 'valp_kart_best_' + R.B.id, best = +lsGet(key) || 0;
      if (!best || m.ft < best) { lsSet(key, String(m.ft)); rec = t('kt.newBest'); }
      if (m.lapTimes && m.lapTimes.length) {
        const lt = m.lapTimes.slice(0, LAPS), fast = Math.min(...lt);
        rec = (rec ? rec + ' · ' : '') + t('kt.laps', { list: lt.map(x => (x === fast ? '⚡' : '') + x.toFixed(1) + 's').join(' / ') });
      }
      const all = Object.keys(TRACKS).map(id => +lsGet('valp_kart_best_' + id) || 0).filter(Boolean);
      if (all.length) lsSet('valp_best_kart', fmtT(Math.min(...all)));
    } else title = t('kt.dnf');
    $('resultTitle').textContent = title;
    $('resultRec').textContent = rec;
    $('resultTable').innerHTML = rows.map((r, i) => {
      const medal = r.ft != null ? (i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1) : '-';
      const kk = R.karts.find(k => k.name === r.name);
      const res = r.ft != null ? fmtT(r.ft) : r.gone ? t('kt.left') : kk ? t('kt.onLap', { n: clamp(kk.laps + 1, 1, LAPS), m: LAPS }) : '…';
      const ch = r.ch || (R.karts.find(k => k.name === r.name) || {}).ch || 'guest_boy';
      return `<tr class="${r.name === me.game_name ? 'me' : ''}"><td>${medal}</td><td><img src="${esc(pixelOf(ch))}" alt="">${esc(cpuShow(r.name))}${r.name === me.game_name ? esc(t('kt.you')) : ''}</td><td class="r">${esc(res)}</td></tr>`;
    }).join('');
    $('againBtn').textContent = mode === 'solo' ? t('kt.again') : t('kt.backRoom');
    $('againBtn').hidden = mode === 'guest' && !room;
    setTimeout(() => show('result'), 1200);
    trackLobby();
  }
  $('againBtn').onclick = () => {
    if (mode === 'solo') startSolo();
    else if (room) { preview(); show('wait'); paintWait(); trackLobby(); }
    else toMenu();
  };
  $('menuBtn').onclick = () => { leaveRoom(true); toMenu(); };
  function show(id) { ['menu', 'wait', 'result', 'how'].forEach(k => { $(k).hidden = k !== id; }); if (id) $('pad').hidden = true; }
  function toMenu() { mode = 'menu'; stopEngine(); preview(); show('menu'); paintRecords(); paintOpts(); trackLobby(); renderLobby(); }
  function preview() {
    newRace(4242, trackSel, [{ name: me.game_name, ch: MY_CHAR }], 5, false);
    R.started = false;
  }
  function paintRecords() {
    const f = id => fmtT(+lsGet('valp_kart_best_' + id) || null);
    $('recLine').textContent = t('kt.rec', { a: f('pond'), b: f('snow'), w: +lsGet('valp_kart_wins') || 0 });
  }

  // ---------- online: lobby ----------
  let lobby = null, lobbyReady = false, myRoomId = null;
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'host' && room && (!R || !R.started || R.over);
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
      const note = x.room ? t('kt.roomNote', { n: x.count || 1 }) : t(x.busy ? 'kt.playing' : 'kt.looking');
      li.innerHTML = `<img src="${esc(pixelOf(x.ch || 'guest_boy'))}" alt=""><span>${esc(x.room ? t('kt.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(note)}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = t('kt.join');
        if ((x.count || 1) >= 6) { b.disabled = true; b.textContent = t('kt.full'); }
        b.onclick = () => joinRoom('guest', x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = t(rooms ? 'kt.openRooms' : (seen.size ? 'kt.noRooms' : 'kt.nobody'));
  }
  function setupLobby() {
    if (!sb || !sb.channel) { $('lobbyHint').textContent = t('kt.offline'); $('makeRoom').disabled = true; return; }
    try {
      lobby = sb.channel('kart-lobby', { config: { presence: { key: me.game_name } } });
      lobby.on('presence', { event: 'sync' }, renderLobby)
        .subscribe(st => {
          if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
          else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { $('lobbyHint').textContent = t('kt.offline'); }
        });
    } catch (e) { $('lobbyHint').textContent = t('kt.offline'); $('makeRoom').disabled = true; }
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
    $('waitTitle').textContent = t('kt.roomOf', { name: hostName });
    $('waitList').innerHTML = people.map((x, i) =>
      `<li><img src="${esc(pixelOf(x.ch || 'guest_boy'))}" alt=""><span>${esc(x.name)}${x.name === me.game_name ? esc(t('kt.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(t('kt.host')) : i >= 6 ? esc(t('kt.full')) : ''}</i></span></li>`).join('');
    $('waitStart').hidden = mode !== 'host'; $('hostOpts').hidden = mode !== 'host';
    if (mode === 'host') $('waitText').textContent = t('kt.open');
    else if (sawHost) $('waitText').textContent = t('kt.inRoom', { name: hostName });
  }
  function onRoomPresence() {
    const people = roomPeople();
    if (people.some(x => x.name === hostName)) sawHost = true;
    if (mode === 'guest' && sawHost && !people.some(x => x.name === hostName)) { hostGone(); return; }
    if (R && R.online && R.started && !R.over) R.karts.forEach(k => { if (!k.me && !k.cpu && !people.some(p => p.name === k.name)) k.gone = true; });
    if (!R || !R.started || R.over) { if (!$('wait').hidden) paintWait(); trackLobby(); }
  }
  function hostGone() {
    const racing = R && R.online && R.started && !R.over;
    leaveRoom(false);
    if (racing) { endRace(); $('againBtn').hidden = true; $('resultRec').textContent = t('kt.hostLeft'); }
    else if (!R || !R.over) { toMenu(); $('lobbyHint').textContent = t('kt.hostLeft'); }
    else $('againBtn').hidden = true;
  }
  function joinRoom(role, roomId, host) {
    mode = role; sawHost = false; lastSeed = 0;
    hostName = host; myRoomId = role === 'host' ? roomId : null; joinedAt = Date.now();
    $('waitList').innerHTML = '';
    $('waitText').textContent = role === 'host' ? t('kt.open') : t('kt.joining', { name: host });
    show('wait'); paintOpts(); paintWait();
    room = sb.channel('kart-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    net = VALPNet.attach(r, { me: me.game_name, host });
    net.on('me', (d, from) => { if (r === room && mode === 'host') gotState(from, d); });
    net.on('snap', d => { if (r === room && mode === 'guest') gotSnap(d); });
    net.on('use', (d, from) => { if (r === room && mode === 'host' && R && R.online && !R.over && d && ITEMS.includes(d.k)) hostItem(from, d.k, +d.x || 0, +d.y || 0); });
    net.on('hit', d => { if (r === room && mode === 'host' && R && d) { removePuddle(d.id); tellAll({ t: 'unpud', id: d.id }); } });
    net.on('ev', d => { if (r === room && mode === 'guest') gotEvent(d); });
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('broadcast', { event: 'start' }, ({ payload: m }) => {
        if (r !== room || mode !== 'guest' || !m || !m.seed || m.seed === lastSeed || !Array.isArray(m.players) || !TRACKS[m.track]) return;
        if (!m.players.some(p => p.name === me.game_name)) return;
        begin(m);
      })
      .on('broadcast', { event: 'bye' }, ({ payload: m }) => {
        if (r !== room || !m) return;
        if (m.name === hostName && mode === 'guest') { hostGone(); return; }
        if (R && R.online) { const k = R.karts.find(q => q.name === m.name && !q.me && !q.cpu); if (k) k.gone = true; }
      })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: me.game_name, ch: MY_CHAR, t: joinedAt }).catch(() => {}); net.ready(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { leaveRoom(false); toMenu(); $('lobbyHint').textContent = t('kt.cantJoin'); }
      });
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (mode === 'guest' && !sawHost) { leaveRoom(false); toMenu(); $('lobbyHint').textContent = t('kt.cantJoin'); } }, 12000);
  }
  function hostStart() {
    if (mode !== 'host' || !room) return;
    const people = roomPeople().slice(0, 6);
    const cpus = $('fillCpu').checked ? Math.max(0, 6 - people.length) : (people.length < 2 ? 1 : 0);
    const m = { seed: ((Math.random() * 2 ** 32) >>> 0) || 1, track: trackSel, cpus, players: people.map(p => ({ name: p.name, ch: p.ch || 'guest_boy' })) };
    begin(m);
    let n = 0;
    const tell = () => { if (room && mode === 'host') room.send({ type: 'broadcast', event: 'start', payload: m }).catch(() => {}); };
    tell(); clearInterval(startTimer);
    startTimer = setInterval(() => { if (++n > 3 || !room) clearInterval(startTimer); else tell(); }, 700);   // again, for slow phones
  }
  $('waitStart').onclick = hostStart;
  function begin(m) {
    lastSeed = m.seed; clearTimeout(connectTimer);
    newRace(m.seed, m.track, m.players, clamp(m.cpus | 0, 0, 5), true);
    go(); trackLobby();
  }

  // ---------- online: race messages ----------
  //   effects packed in one number: 1 = dashing, 2 = honey, 4 = sleepy
  const effOf = k => (k.boost > 0 ? 1 : 0) | (k.honey > 0 ? 2 : 0) | (k.sleep > 0 ? 4 : 0);
  const packK = k => [Math.round(k.x), Math.round(k.y), Math.round(k.a * 100) / 100, Math.round(k.v), k.prog, k.done ? k.ft : -1, effOf(k)];
  function applyK(k, d, now) {
    if (!Array.isArray(d) || d.length < 7) return;
    k.rx = +d[0]; k.ry = +d[1]; k.ra = +d[2]; k.v = +d[3]; k.prog = +d[4]; k.rt = now;
    if (k.sx == null || !isFinite(k.sx)) { k.sx = k.rx; k.sy = k.ry; k.sa = k.ra; }
    k.idx = ((k.prog % R.B.N) + R.B.N) % R.B.N; k.laps = Math.floor(k.prog / R.B.N);
    if (+d[5] >= 0 && !k.done) { k.done = true; k.ft = +d[5]; if (R.firstAt == null && !k.cpu) R.firstAt = R.tm; }
    const e = +d[6] | 0; k.eBoost = !!(e & 1); k.eHoney = !!(e & 2); k.eSleep = !!(e & 4);
  }
  function gotState(from, d) {
    if (!R || !R.online || R.over) return;
    const k = R.karts.find(q => q.name === from && q.remote); if (!k) return;
    applyK(k, d, performance.now());
  }
  function gotSnap(d) {
    if (!R || !R.online || R.over || !d || d.s !== R.seed || !Array.isArray(d.k)) return;
    const now = performance.now();
    d.k.forEach((row, i) => { const k = R.karts[i]; if (k && !k.me) applyK(k, row, now); });
  }
  function tellAll(ev) {
    if (!R || !R.online || mode !== 'host' || !net) return;
    const to = others(); if (to.length) net.send('ev', ev, to);
  }
  function gotEvent(d) {
    if (!R || !d) return;
    if (d.t === 'pud') addPuddle({ id: d.id, x: +d.x, y: +d.y, by: d.by });
    else if (d.t === 'unpud') removePuddle(d.id);
    else if (d.t === 'zzz') sendCloud(d.from, d.to);
    else if (d.t === 'end' && Array.isArray(d.rows)) {
      const rows = d.rows.map(([name, ft]) => { const k = R.karts.find(q => q.name === name) || {}; return { name, ft: ft == null ? null : +ft, ch: k.ch, gone: !!k.gone }; });
      endRace(rows);
    }
  }
  // how often: 10 a second on a direct line, 3 a second through Supabase
  let lastSendFast = 0, lastSendSlow = 0;
  function netTick() {
    if (!R.online || !net || !room) return;
    const now = performance.now(), fastDue = now - lastSendFast >= 100, slowDue = now - lastSendSlow >= 330;
    if (!fastDue && !slowDue) return;
    if (mode === 'guest') {
      const m = mine(); if (!m) return;
      const direct = net.isDirect(hostName);
      if ((direct && fastDue) || slowDue) { net.send('me', packK(m), [hostName], { fast: true }); lastSendFast = now; if (slowDue) lastSendSlow = now; }
    } else if (mode === 'host') {
      const to = others(); if (!to.length) return;
      const snap = { s: R.seed, k: R.karts.map(packK) };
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
  if (params.get('offline') !== '1') setupLobby(); else $('lobbyHint').textContent = t('kt.offline');
  toMenu();
  // 🏆 tournament link kart.html?room=CODE&vs=A|B (js/room_link.js); the room maker still presses Start
  if (window.VALPRoomLink) VALPRoomLink.auto({ me: () => me.game_name, ready: () => lobbyReady && !!sb, rooms: () => lobby ? Object.values(lobby.presenceState()).map(a => a[a.length - 1]) : [], idle: () => mode === 'menu', host: c => joinRoom('host', c, me.game_name), join: (c, h) => joinRoom('guest', c, h), hostHint: t('kt.tourHost') });
  window.__kart = { get R() { return R; }, set auto(v) { autoDrive = v; }, keys, pad, buildTrack, useItem: () => { const m = mine(); if (m) useItem(m); }, startSolo, hostStart, get mode() { return mode; } };
})();
