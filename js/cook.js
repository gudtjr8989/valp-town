// VALP Town - 🍳 VALP Diner (2026-12-20). A co-op kitchen game: 1-4 cooks (people + frog chef helpers) make the dishes
// on the order tickets before the guests give up, for 2½-3 minutes. No losing: the team earns coins and 1-3 stars.
//
//   📦 boxes give food · 🔪 the board chops (stand next to it) · 🔥 the stove cooks by itself (and burns if you forget!)
//   🍽️ plates take finished food · 🛎️ the window takes a finished dish · 🗑️ the bin throws food away.
//   One button does everything (Space / E / 🖐️): pick up, put down, chop, put on a plate, serve.
//   A counter can hold one thing, so friends can pass food across. The "split" kitchen has a counter wall in the middle.
//
// Online works like 🛡️ Guard the Pond: presence channel 'cook-lobby' lists open rooms, a room is 'cook-room-<id>' and
// js/net.js (VALPNet) carries the game messages, straight between browsers when it can. To keep messages low:
//   - the host's computer runs the kitchen and sends a small snapshot 8x a second on a direct line, 3x a second
//     through Supabase (plus one extra right after something changes, at most ~5x a second);
//   - each guest moves their own cook and sends their position only when the direction changes (plus a slow beat),
//     and one message per button press. Everything else (chopping, cooking, orders) is worked out on the host.
//   - nothing is saved to the database. Best: localStorage 'valp_best_cook' (best team coins in one game).
(() => {
  VALPLang.add({
    en: {
      'ck.title': '🍳 VALP Diner', 'ck.leave': 'Leave', 'ck.actBtn': 'USE',
      'ck.intro': 'Hungry guests are lining up! Cook together and serve the orders before the time runs out.',
      'ck.steps': '📦 Grab food from a box → 🔪 chop it on the board → 🔥 cook it on the stove → 🍽️ put it on a plate → 🛎️ bring it to the window',
      'ck.solo': 'Play now', 'ck.helpers': 'Frog chef helpers:', 'ck.level': 'Menu:', 'ck.kitchen': 'Kitchen:', 'ck.playNow': '▶ Play now',
      'ck.online': 'Together online (2-4 people)', 'ck.createRoom': '➕ Make a room',
      'ck.roomNote': 'More cooks = more guests. Pass food across the counter to each other!',
      'ck.connecting': 'Connecting...', 'ck.controls': 'Controls',
      'ck.controlsText': 'Move: arrows or WASD. Space (or E): pick up / put down / chop / serve.<br>Mouse: click a box, board or stove and you walk there and use it. Phone: joystick + 🖐️ button (or tap a spot).',
      'ck.back': 'Back to town', 'ck.feedback': '💬 Feedback', 'ck.waiting': 'Waiting...', 'ck.start': '▶ Start', 'ck.cancel': 'Cancel',
      'ck.again': 'Play again', 'ck.menu': 'Menu', 'ck.easy': 'Easy', 'ck.normal': 'Normal', 'ck.hard': 'Busy',
      'ck.open': 'Open', 'ck.split': 'Split',
      'ck.you': ' (you)', 'ck.host': 'host', 'ck.bot': 'frog chef', 'ck.you2': 'YOU',
      'ck.opened': 'Your room is open! Waiting for friends...', 'ck.joining': "Joining {name}'s room...", 'ck.inRoom': "In {name}'s room. The host starts the game.",
      'ck.roomOf': "{name}'s room", 'ck.seatsNote': '{n}/4 people', 'ck.join': 'Join', 'ck.looking': 'looking around', 'ck.playing': 'playing',
      'ck.openRooms': 'Open rooms:', 'ck.noRooms': 'No open rooms yet. Make one!', 'ck.nobody': 'Nobody else is here right now. Make a room and wait, or play now.',
      'ck.offline': 'Online play is not available right now.', 'ck.cantConnect': 'Could not connect to the room.', 'ck.cantJoin': 'Could not join (the room may be closed).',
      'ck.closed': 'The host closed the room.', 'ck.full': 'The room is full.', 'ck.hostLeft': 'The host left, so the game ended.',
      'ck.lost': 'Lost the connection to the host.', 'ck.direct': '⚡ direct', 'ck.server': '🌐 server',
      'ck.ready1': 'Arrows / WASD move · Space = use', 'ck.ready1t': 'Joystick moves · 🖐️ = use', 'ck.ready2': 'Make the dishes on the tickets at the top!',
      'ck.r.salad': 'Salad', 'ck.r.burger': 'Burger', 'ck.r.cheese': 'Cheeseburger', 'ck.r.sushi': 'Sushi', 'ck.r.big': 'Big burger',
      'ck.h.none': 'Walk to a 📦 box and press {k} to grab food', 'ck.h.chop': 'Put it on the 🔪 board and stay there to chop',
      'ck.h.cook': 'Put it on the 🔥 stove', 'ck.h.plate': 'Put it on a 🍽️ plate (take one from the plate stack)',
      'ck.h.more': 'Add the rest of the dish to this plate', 'ck.h.serve': 'Bring it to the 🛎️ window!', 'ck.h.burnt': 'Burnt! Throw it in the 🗑️ bin',
      'ck.needPlate': 'Put it on a plate first 🍽️', 'ck.noChop': "This doesn't need chopping", 'ck.noCook': "This can't go on the stove now",
      'ck.noFit': "That doesn't go in this dish", 'ck.bad': 'Nobody ordered that!', 'ck.miss': 'A guest left 😢 -5',
      'ck.burnt': 'Burnt! 💨', 'ck.cooked': 'Done!', 'ck.new': 'New order!',
      'ck.end': "Time's up!", 'ck.coins': '{n} coins', 'ck.served': '{n} dishes served', 'ck.missed': '{n} guests left', 'ck.servedBy': '{n} dishes',
      'ck.best': 'Your best: {n} coins.', 'ck.newBest': '🏆 New best: {n} coins!', 'ck.next': 'Next star at {n} coins',
      'ck.waitHost': 'Waiting for the host to start another game...', 'ck.mvp': '⭐ MVP',
      'ck.guideOn': '🧭 Arrow: on', 'ck.guideOff': '🧭 Arrow: off', 'ck.ready': 'Dish ready! ✨', 'ck.last10': '10 seconds left!',
      'ck.s0': 'Good try! Let\'s cook again!', 'ck.s1': 'Nice cooking!', 'ck.s2': 'Great team!', 'ck.s3': 'Master chefs! 👑'
    },
    ko: {
      'ck.title': '🍳 발프 식당', 'ck.leave': '나가기', 'ck.actBtn': '쓰기',
      'ck.intro': '배고픈 손님들이 줄을 섰어요! 다 같이 요리해서 시간이 끝나기 전에 주문을 맞춰요.',
      'ck.steps': '📦 상자에서 재료 집기 → 🔪 도마에서 썰기 → 🔥 불에 굽기 → 🍽️ 접시에 담기 → 🛎️ 창구로 내기',
      'ck.solo': '바로 하기', 'ck.helpers': '개구리 요리사 도우미:', 'ck.level': '메뉴:', 'ck.kitchen': '주방:', 'ck.playNow': '▶ 바로 시작',
      'ck.online': '친구들과 온라인 (2~4명)', 'ck.createRoom': '➕ 방 만들기',
      'ck.roomNote': '요리사가 많을수록 손님도 많아요. 조리대 너머로 재료를 서로 건네줘요!',
      'ck.connecting': '연결 중...', 'ck.controls': '조작',
      'ck.controlsText': '이동: 방향키 또는 WASD. Space (또는 E): 집기 / 내려놓기 / 썰기 / 내기.<br>마우스: 상자, 도마, 불을 클릭하면 걸어가서 써요. 휴대폰: 조이스틱 + 🖐️ 버튼 (또는 갈 곳을 톡).',
      'ck.back': '마을로', 'ck.feedback': '💬 의견', 'ck.waiting': '기다리는 중...', 'ck.start': '▶ 시작', 'ck.cancel': '취소',
      'ck.again': '한 판 더', 'ck.menu': '메뉴', 'ck.easy': '쉬움', 'ck.normal': '보통', 'ck.hard': '바쁨',
      'ck.open': '넓은 주방', 'ck.split': '나뉜 주방',
      'ck.you': ' (나)', 'ck.host': '방장', 'ck.bot': '개구리 요리사', 'ck.you2': '나',
      'ck.opened': '방을 열었어요! 친구들을 기다리는 중...', 'ck.joining': '{name}님의 방에 들어가는 중...', 'ck.inRoom': '{name}님의 방이에요. 방장이 시작해요.',
      'ck.roomOf': '{name}님의 방', 'ck.seatsNote': '{n}/4명', 'ck.join': '참가', 'ck.looking': '둘러보는 중', 'ck.playing': '게임 중',
      'ck.openRooms': '열린 방:', 'ck.noRooms': '아직 열린 방이 없어요. 방을 만들어 보세요!', 'ck.nobody': '지금은 다른 사람이 없어요. 방을 만들어 기다리거나 바로 해 봐요.',
      'ck.offline': '지금은 온라인 게임을 할 수 없어요.', 'ck.cantConnect': '방에 연결하지 못했어요.', 'ck.cantJoin': '들어가지 못했어요 (방이 닫혔을 수 있어요).',
      'ck.closed': '방장이 방을 닫았어요.', 'ck.full': '방이 꽉 찼어요.', 'ck.hostLeft': '방장이 나가서 게임이 끝났어요.',
      'ck.lost': '방장과 연결이 끊겼어요.', 'ck.direct': '⚡ 직접', 'ck.server': '🌐 서버',
      'ck.ready1': '방향키 / WASD 이동 · Space = 쓰기', 'ck.ready1t': '조이스틱 이동 · 🖐️ = 쓰기', 'ck.ready2': '위쪽 주문표의 요리를 만들어요!',
      'ck.r.salad': '샐러드', 'ck.r.burger': '버거', 'ck.r.cheese': '치즈버거', 'ck.r.sushi': '초밥', 'ck.r.big': '왕버거',
      'ck.h.none': '📦 상자로 가서 {k}로 재료를 집어요', 'ck.h.chop': '🔪 도마에 올리고 옆에 서 있으면 썰어요',
      'ck.h.cook': '🔥 불 위에 올려요', 'ck.h.plate': '🍽️ 접시에 담아요 (접시 더미에서 하나 집어요)',
      'ck.h.more': '나머지 재료도 이 접시에 담아요', 'ck.h.serve': '🛎️ 창구로 가져가요!', 'ck.h.burnt': '탔어요! 🗑️ 쓰레기통에 버려요',
      'ck.needPlate': '먼저 접시에 담아요 🍽️', 'ck.noChop': '이건 안 썰어도 돼요', 'ck.noCook': '이건 지금 불에 못 올려요',
      'ck.noFit': '이 요리에 안 들어가요', 'ck.bad': '아무도 안 시킨 요리예요!', 'ck.miss': '손님이 갔어요 😢 -5',
      'ck.burnt': '탔어요! 💨', 'ck.cooked': '다 됐다!', 'ck.new': '새 주문!',
      'ck.end': '영업 끝!', 'ck.coins': '{n}코인', 'ck.served': '{n}접시 냈어요', 'ck.missed': '손님 {n}명이 갔어요', 'ck.servedBy': '{n}접시',
      'ck.best': '내 최고 기록: {n}코인.', 'ck.newBest': '🏆 새 기록: {n}코인!', 'ck.next': '다음 별까지 {n}코인',
      'ck.waitHost': '방장이 한 판 더 시작하기를 기다리는 중...', 'ck.mvp': '⭐ MVP',
      'ck.guideOn': '🧭 화살표: 켜짐', 'ck.guideOff': '🧭 화살표: 꺼짐', 'ck.ready': '요리 완성! ✨', 'ck.last10': '10초 남았어요!',
      'ck.s0': '잘했어요! 다시 요리해 봐요!', 'ck.s1': '맛있게 잘 만들었어요!', 'ck.s2': '멋진 팀이에요!', 'ck.s3': '최고의 요리사들! 👑'
    },
    // Tiếng Việt (no vi text = English)
    vi: {
      'ck.title': '🍳 Quán ăn VALP', 'ck.leave': 'Rời đi', 'ck.actBtn': 'DÙNG', 'ck.intro': 'Khách đói đang xếp hàng! Cùng nấu ăn và phục vụ các món trước khi hết giờ.',
      'ck.steps': '📦 Lấy nguyên liệu từ thùng → 🔪 thái trên thớt → 🔥 nấu trên bếp → 🍽️ cho vào đĩa → 🛎️ mang ra cửa sổ phục vụ',
      'ck.solo': 'Chơi ngay', 'ck.helpers': 'Đầu bếp ếch giúp sức:', 'ck.level': 'Thực đơn:', 'ck.kitchen': 'Bếp:', 'ck.playNow': '▶ Chơi ngay',
      'ck.online': 'Cùng chơi online (2-4 người)', 'ck.createRoom': '➕ Tạo phòng', 'ck.roomNote': 'Càng nhiều đầu bếp = càng nhiều khách. Chuyền đồ ăn cho nhau qua quầy nhé!',
      'ck.connecting': 'Đang kết nối...', 'ck.controls': 'Điều khiển', 'ck.controlsText': 'Di chuyển: phím mũi tên hoặc WASD. Space (hoặc E): nhặt / đặt xuống / thái / phục vụ.<br>Chuột: bấm vào thùng, thớt hoặc bếp là bạn sẽ đi tới và dùng nó. Điện thoại: cần điều khiển + nút 🖐️ (hoặc chạm vào một chỗ).',
      'ck.back': 'Về thị trấn', 'ck.feedback': '💬 Góp ý', 'ck.waiting': 'Đang chờ...', 'ck.start': '▶ Bắt đầu', 'ck.cancel': 'Hủy',
      'ck.again': 'Chơi lại', 'ck.menu': 'Menu', 'ck.easy': 'Dễ', 'ck.normal': 'Thường', 'ck.hard': 'Đông khách', 'ck.open': 'Mở',
      'ck.split': 'Chia đôi', 'ck.you': ' (bạn)', 'ck.host': 'chủ phòng', 'ck.bot': 'đầu bếp ếch', 'ck.you2': 'BẠN', 'ck.opened': 'Phòng của bạn đã mở! Đang chờ bạn bè...',
      'ck.joining': 'Đang vào phòng của {name}...', 'ck.inRoom': 'Đang ở phòng của {name}. Chủ phòng sẽ bắt đầu.', 'ck.roomOf': 'Phòng của {name}',
      'ck.seatsNote': '{n}/4 người', 'ck.join': 'Vào', 'ck.looking': 'đang dạo quanh', 'ck.playing': 'đang chơi', 'ck.openRooms': 'Phòng đang mở:',
      'ck.noRooms': 'Chưa có phòng nào. Hãy tạo một phòng!', 'ck.nobody': 'Hiện không có ai khác ở đây. Tạo phòng rồi chờ, hoặc chơi ngay.',
      'ck.offline': 'Hiện chưa thể chơi online.', 'ck.cantConnect': 'Không kết nối được với phòng.', 'ck.cantJoin': 'Không vào được (có thể phòng đã đóng).',
      'ck.closed': 'Chủ phòng đã đóng phòng.', 'ck.full': 'Phòng đã đủ người.', 'ck.hostLeft': 'Chủ phòng đã rời đi nên trò chơi kết thúc.',
      'ck.lost': 'Mất kết nối với chủ phòng.', 'ck.direct': '⚡ trực tiếp', 'ck.server': '🌐 máy chủ', 'ck.ready1': 'Mũi tên / WASD để đi · Space = dùng',
      'ck.ready1t': 'Cần điều khiển để đi · 🖐️ = dùng', 'ck.ready2': 'Làm các món trên phiếu gọi món ở phía trên!', 'ck.r.salad': 'Salad',
      'ck.r.burger': 'Burger', 'ck.r.cheese': 'Burger phô mai', 'ck.r.sushi': 'Sushi', 'ck.r.big': 'Burger lớn', 'ck.h.none': 'Đi tới thùng 📦 và bấm {k} để lấy nguyên liệu',
      'ck.h.chop': 'Đặt lên thớt 🔪 và đứng đó để thái', 'ck.h.cook': 'Đặt lên bếp 🔥', 'ck.h.plate': 'Cho vào đĩa 🍽️ (lấy đĩa từ chồng đĩa)',
      'ck.h.more': 'Thêm phần còn lại của món vào đĩa này', 'ck.h.serve': 'Mang ra cửa sổ phục vụ 🛎️!', 'ck.h.burnt': 'Cháy rồi! Bỏ vào thùng rác 🗑️',
      'ck.needPlate': 'Cho vào đĩa trước đã 🍽️', 'ck.noChop': 'Món này không cần thái', 'ck.noCook': 'Món này chưa thể cho lên bếp',
      'ck.noFit': 'Cái đó không thuộc món này', 'ck.bad': 'Không ai gọi món đó!', 'ck.miss': 'Một vị khách đã bỏ đi 😢 -5',
      'ck.burnt': 'Cháy rồi! 💨', 'ck.cooked': 'Chín rồi!', 'ck.new': 'Có món mới!', 'ck.end': 'Hết giờ!', 'ck.coins': '{n} xu',
      'ck.served': 'Đã phục vụ {n} món', 'ck.missed': '{n} khách bỏ đi', 'ck.servedBy': '{n} món', 'ck.best': 'Kỷ lục của bạn: {n} xu.',
      'ck.newBest': '🏆 Kỷ lục mới: {n} xu!', 'ck.next': 'Sao tiếp theo ở mức {n} xu', 'ck.waitHost': 'Đang chờ chủ phòng bắt đầu trận mới...',
      'ck.mvp': '⭐ MVP', 'ck.s0': 'Cố gắng tốt lắm! Nấu lại nào!', 'ck.s1': 'Nấu ngon đấy!', 'ck.s2': 'Đội tuyệt vời!',
      'ck.s3': 'Siêu đầu bếp! 👑', 'ck.guideOn': '🧭 Mũi tên: bật', 'ck.guideOff': '🧭 Mũi tên: tắt', 'ck.ready': 'Món đã xong! ✨',
      'ck.last10': 'Còn 10 giây!'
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
  const BEST_KEY = 'valp_best_cook';
  const getBest = () => { try { return parseInt(localStorage.getItem(BEST_KEY), 10) || 0; } catch (e) { return 0; } };

  // ---------- the kitchen ----------
  const W = 640, H = 360, TS = 32, COLS = 20, ROWS = 10, OY = 40;
  const SPEED = 112, BOT_SPEED = 100, REACH = 46, CHOP = 2.2, MAX_SEATS = 4;
  // . floor  # counter  K chopping board  S stove  P plates  W serving window  X bin
  // food boxes: L lettuce  T tomato  M meat  B bun  C cheese  F fish  R rice (a box the menu does not use is a plain counter)
  const MAPS = {
    open: [
      '#LTMBCFR##KKK##SSSS#',
      '#..................#',
      '#..................W',
      '#.......####.......W',
      '#.......####.......#',
      '#..................#',
      'P..................#',
      'P...##........##...X',
      '#..................#',
      '####################'
    ],
    split: [
      '#LTMBCFR#####SSSS###',
      'K........#.........W',
      'K........#.........W',
      '#........#.........#',
      '#........#.........P',
      '#........#.........P',
      '#........#.........#',
      '#..................#',
      '#..................X',
      '####################'
    ]
  };
  const SPAWNS = { open: [[7, 5], [12, 5], [9, 6], [10, 2]], split: [[4, 4], [14, 4], [5, 7], [13, 7]] };
  // food: emoji, chop?, cook?, final state (0 raw, 1 chopped, 2 cooked; 3 = burnt)
  const ING = {
    L: { e: '🥬', chop: 1, fin: 1 }, T: { e: '🍅', chop: 1, fin: 1 }, C: { e: '🧀', chop: 1, fin: 1 }, F: { e: '🐟', chop: 1, fin: 1 },
    B: { e: '🍞', fin: 0 }, M: { e: '🥩', chop: 1, cook: 1, fin: 2 }, R: { e: '🌾', cook: 1, fin: 2 }
  };
  const RECIPES = {
    salad: { e: '🥗', i: ['L1', 'T1'] },
    burger: { e: '🍔', i: ['B0', 'M2'] },
    cheese: { e: '🍔', b: '🧀', i: ['B0', 'C1', 'M2'] },
    sushi: { e: '🍣', i: ['F1', 'R2'] },
    big: { e: '🍔', b: '🥬', i: ['B0', 'L1', 'M2', 'T1'] }
  };
  for (const r of Object.values(RECIPES)) r.key = '@' + r.i.slice().sort().join('');
  // stars: coins for 1/2/3 stars with one cook; more cooks need more (see starsFor)
  const LEVELS = {
    easy: { menu: ['salad', 'burger'], orderT: 95, gap: 19, cook: 5, burn: 20, time: 150, stars: [40, 100, 160] },
    normal: { menu: ['salad', 'burger', 'cheese', 'sushi'], orderT: 85, gap: 18, cook: 5, burn: 14, time: 150, stars: [40, 100, 160] },
    hard: { menu: ['salad', 'burger', 'cheese', 'sushi', 'big'], orderT: 75, gap: 16, cook: 6, burn: 10, time: 180, stars: [40, 100, 160] }
  };
  const HELP_NAMES = ['Ribbit', 'Croaky', 'Hoppy'];

  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const tc = ti => [(ti % COLS) * TS + 16, OY + Math.floor(ti / COLS) * TS + 16];

  // food codes: 'M1' = meat, chopped. A plate is '@' + its food codes sorted, e.g. '@B0M2' (a burger), '@' = empty plate
  const isPlate = c => !!c && c[0] === '@';
  const items = c => c.slice(1).match(/../g) || [];
  const plateOf = list => '@' + list.slice().sort().join('');
  const isFinal = c => !!c && !isPlate(c) && +c[1] === ING[c[0]].fin;
  const needsChop = c => !!c && !isPlate(c) && +c[1] === 0 && !!ING[c[0]].chop;
  const needsCook = c => !!c && !isPlate(c) && !!ING[c[0]].cook && +c[1] === (ING[c[0]].chop ? 1 : 0);
  const burnt = c => !!c && !isPlate(c) && +c[1] === 3;
  function sub(a, b) { const m = {}; b.forEach(x => { m[x] = (m[x] || 0) + 1; }); return a.every(x => (m[x] = (m[x] || 0) - 1) >= 0); }
  const fitsAny = (list, rids) => rids.some(r => sub(list, RECIPES[r].i));
  const canAdd = (plate, item, rids) => isFinal(item) && fitsAny([...items(plate), item], rids);
  const recipeOf = plate => Object.keys(RECIPES).find(r => RECIPES[r].key === plate) || null;
  const faceOf = (vx, vy, f) => (Math.abs(vx) < 1 && Math.abs(vy) < 1) ? f : Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? 1 : 2) : (vy < 0 ? 3 : 0);
  const DIRS = [[0, 1], [-1, 0], [1, 0], [0, -1]];     // face 0 down, 1 left, 2 right, 3 up (walk sheet rows)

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
  // a frog chef (our own drawing), 2 frames (hop)
  function makeFrog() {
    const c = document.createElement('canvas'); c.width = 64; c.height = 32;
    const g = c.getContext('2d');
    for (let f = 0; f < 2; f++) {
      const ox = f * 32, oy = f ? -2 : 0;
      const blob = (x, y, rx, ry, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(ox + x, oy + y, rx, ry, 0, 0, 7); g.fill(); };
      blob(16, 23, 11, 8, '#1d2340'); blob(16, 23, 10, 7, '#51cf66');
      blob(16, 26, 6, 3.5, '#ffffff');                            // apron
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
    const fit = VALPZoom.fit(cv, W, H, VALPTouch.place(cv, W, H, { side: 150, bottom: 150, top: 46 }), { top: 46, bottom: 150 });   // upright phone: bigger, follows me
    k = Math.max(1, Math.ceil(fit * Math.min(devicePixelRatio || 1, 2)));
    cv.width = W * k; cv.height = H * k;
    bgKey = '';
  }
  let bgKey = '';
  addEventListener('resize', resize); resize();
  VALPTouch.onChange(resize);
  VALPTouch.preferLandscape();
  const isTouch = VALPTouch.isTouch;
  if (isTouch) document.body.classList.add('touch');
  const fx = VALPFx.create();

  function em(e, x, y, size, c = ctx) {
    c.font = `${Math.round(size)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(e, x, y + size * 0.06);
  }

  // the kitchen floor and furniture, drawn once per game (at full resolution so the emoji stay sharp)
  const BG = document.createElement('canvas');
  function paintKitchen(g) {
    const key = g.kitchen + '|' + g.level + '|' + k;
    if (bgKey === key) return;
    bgKey = key;
    BG.width = W * k; BG.height = H * k;
    const c = BG.getContext('2d');
    c.setTransform(k, 0, 0, k, 0, 0);
    c.fillStyle = '#2b2f45'; c.fillRect(0, 0, W, H);
    g.tiles.forEach((T, ti) => {
      const x = (ti % COLS) * TS, y = OY + Math.floor(ti / COLS) * TS;
      if (T.c === '.') {
        const tx = ti % COLS, ty = Math.floor(ti / COLS);
        c.fillStyle = (tx + ty) % 2 ? '#f3e3c3' : '#e9d3a7'; c.fillRect(x, y, TS, TS);
        c.fillStyle = 'rgba(120,90,50,.12)'; c.fillRect(x, y + TS - 1, TS, 1); c.fillRect(x + TS - 1, y, 1, TS);
        return;
      }
      // every station sits on a wooden counter
      c.fillStyle = '#7a4a24'; c.fillRect(x, y, TS, TS);
      c.fillStyle = '#c98b4f'; c.fillRect(x + 1, y + 1, TS - 2, TS - 5);
      c.fillStyle = '#dba36a'; c.fillRect(x + 2, y + 2, TS - 4, 2);
      c.fillStyle = '#9c6232'; c.fillRect(x + 1, y + TS - 4, TS - 2, 3);
      const cx = x + 16, cy = y + 14;
      if (ING[T.c]) {
        c.fillStyle = '#5c3a1b'; c.fillRect(x + 4, y + 4, TS - 8, TS - 10);
        c.fillStyle = '#a5703d'; c.fillRect(x + 5, y + 5, TS - 10, TS - 12);
        c.fillStyle = '#8b5a2b'; c.fillRect(x + 5, y + 14, TS - 10, 2);
        em(ING[T.c].e, cx, cy, 17, c);
      } else if (T.c === 'K') {
        c.fillStyle = '#5c3a1b'; c.fillRect(x + 3, y + 4, TS - 6, TS - 10);
        c.fillStyle = '#f1d6a8'; c.fillRect(x + 4, y + 5, TS - 8, TS - 12);
        c.fillStyle = '#ced4da'; c.fillRect(x + 21, y + 6, 6, 2); c.fillStyle = '#5c3a1b'; c.fillRect(x + 26, y + 6, 3, 2);
      } else if (T.c === 'S') {
        c.fillStyle = '#343a40'; c.fillRect(x + 1, y + 1, TS - 2, TS - 5);
        c.fillStyle = '#212529'; c.beginPath(); c.arc(cx, cy, 11, 0, 7); c.fill();
        c.strokeStyle = '#868e96'; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, 8, 0, 7); c.stroke();
        c.beginPath(); c.arc(cx, cy, 4, 0, 7); c.stroke();
      } else if (T.c === 'P') {
        for (let j = 0; j < 3; j++) {
          c.fillStyle = '#adb5bd'; c.beginPath(); c.ellipse(cx, cy + 4 - j * 3, 11, 6, 0, 0, 7); c.fill();
          c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(cx, cy + 3 - j * 3, 10, 5, 0, 0, 7); c.fill();
        }
      } else if (T.c === 'W') {
        c.fillStyle = '#f08c00'; c.fillRect(x + 1, y + 1, TS - 2, TS - 5);
        c.fillStyle = '#ffd43b'; c.fillRect(x + 3, y + 3, TS - 6, TS - 9);
        em('🛎️', cx, cy, 16, c);
      } else if (T.c === 'X') {
        c.fillStyle = '#495057'; c.fillRect(x + 7, y + 5, 18, 21);
        c.fillStyle = '#868e96'; c.fillRect(x + 6, y + 4, 20, 4);
        c.fillStyle = '#343a40'; c.fillRect(x + 11, y + 10, 2, 13); c.fillRect(x + 15, y + 10, 2, 13); c.fillRect(x + 19, y + 10, 2, 13);
      }
    });
    c.fillStyle = '#1d2340'; c.fillRect(0, 0, W, OY);
  }

  // food on a counter, in a hand or on a ticket
  function drawItem(code, x, y, s = 18) {
    if (isPlate(code)) { drawPlate(code, x, y, s); return; }
    const t = code[0], n = +code[1], I = ING[t];
    if (n === 3) {
      ctx.fillStyle = '#212529'; ctx.beginPath(); ctx.ellipse(x, y + 2, s * 0.45, s * 0.3, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#495057'; ctx.beginPath(); ctx.ellipse(x - 2, y, s * 0.2, s * 0.12, 0, 0, 7); ctx.fill();
      return;
    }
    if (t === 'M' && n > 0) {
      ctx.fillStyle = '#1d2340'; ctx.beginPath(); ctx.ellipse(x, y + 1, s * 0.46, s * 0.32, 0, 0, 7); ctx.fill();
      ctx.fillStyle = n === 1 ? '#f783ac' : '#8b5a2b'; ctx.beginPath(); ctx.ellipse(x, y, s * 0.42, s * 0.28, 0, 0, 7); ctx.fill();
      ctx.fillStyle = n === 1 ? '#fcc2d7' : '#5c3a1b';
      if (n === 1) { ctx.fillRect(x - s * 0.2, y - s * 0.1, 2, 2); ctx.fillRect(x + s * 0.1, y, 2, 2); }
      else for (let j = -1; j <= 1; j++) ctx.fillRect(x - s * 0.28, y + j * s * 0.1 - 0.5, s * 0.56, 1);
      return;
    }
    if (t === 'R') { em(n === 2 ? '🍚' : '🌾', x, y, s); return; }
    if (n === 0 || !I.chop) { em(I.e, x, y, s); return; }
    em(I.e, x - s * 0.26, y + s * 0.14, s * 0.56); em(I.e, x + s * 0.26, y + s * 0.14, s * 0.56); em(I.e, x, y - s * 0.16, s * 0.56);
  }
  let readySet = new Set();                         // plate codes that match a ticket right now
  function sparkle(x, y, now) {
    const t = now / 160;
    for (let j = 0; j < 3; j++) {
      const a = t + j * 2.1, r = 12 + Math.sin(t * 1.3 + j) * 2;
      const sx = x + Math.cos(a) * r, sy = y + Math.sin(a) * r * 0.6, z = 1 + (Math.sin(t * 2 + j) + 1);
      ctx.fillStyle = '#fff3bf'; ctx.fillRect(sx - z / 2, sy - z * 1.5, z, z * 3); ctx.fillRect(sx - z * 1.5, sy - z / 2, z * 3, z);
    }
  }
  function drawPlate(code, x, y, s) {
    ctx.fillStyle = '#868e96'; ctx.beginPath(); ctx.ellipse(x, y + 3, s * 0.72, s * 0.42, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(x, y + 2, s * 0.7, s * 0.4, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#e9ecef'; ctx.beginPath(); ctx.ellipse(x, y + 2, s * 0.45, s * 0.24, 0, 0, 7); ctx.fill();
    const r = recipeOf(code);
    if (r) {
      em(RECIPES[r].e, x, y - 1, s);
      if (RECIPES[r].b) em(RECIPES[r].b, x + s * 0.45, y - s * 0.38, s * 0.5);
      return;
    }
    const its = items(code);
    its.forEach((c, j) => drawItem(c, x + (j - (its.length - 1) / 2) * s * 0.42, y, s * 0.62));
  }

  // ---------- sound (tiny Web Audio beeps, no files) ----------
  let AC = null, soundOn = true, quiet = false;
  try { soundOn = localStorage.getItem('valp_cook_sound') !== '0'; } catch (e) { /* ignore */ }
  const paintSound = () => { $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; };
  paintSound();
  $('soundBtn').onclick = () => { soundOn = !soundOn; try { localStorage.setItem('valp_cook_sound', soundOn ? '1' : '0'); } catch (e) { /* ignore */ } paintSound(); };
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
    pick: () => tone(500, 760, 0.06, 'square', 0.035),
    put: () => tone(420, 300, 0.06, 'square', 0.035),
    add: () => [660, 880].forEach((f, i) => tone(f, f, 0.06, 'triangle', 0.05, i * 0.05)),
    chop: () => noise(0.04, 3200, 0.07),
    done: () => tone(880, 880, 0.12, 'triangle', 0.05),
    trash: () => noise(0.18, 600, 0.1),
    serve: () => [784, 988, 1318].forEach((f, i) => tone(f, f, 0.14, 'triangle', 0.06, i * 0.07)),
    bad: () => tone(180, 140, 0.2, 'sawtooth', 0.04),
    miss: () => [330, 262].forEach((f, i) => tone(f, f * 0.97, 0.18, 'triangle', 0.05, i * 0.14)),
    burn: () => { noise(0.4, 900, 0.1); tone(220, 110, 0.3, 'sawtooth', 0.03); },
    warn: () => tone(1200, 1200, 0.05, 'square', 0.025),
    sizzle: () => noise(0.14, 4200, 0.018),
    tick: () => tone(1500, 1500, 0.03, 'square', 0.03),
    ready: () => [1046, 1318, 1568].forEach((f, i) => tone(f, f, 0.07, 'sine', 0.04, i * 0.05)),
    coin: () => tone(1318, 1760, 0.08, 'square', 0.03),
    order: () => [1046, 1318].forEach((f, i) => tone(f, f, 0.09, 'sine', 0.05, i * 0.1)),
    end: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.16, 'square', 0.05, i * 0.12))
  };

  // ---------- input ----------
  const keys = {};
  const pad = { a: 0 };
  let actPressed = false;
  let walkTo = null;              // { path: [tile...], ti }: click / tap to walk (and use what was clicked)
  addEventListener('keydown', e => {
    const key = e.key.toLowerCase();
    if (e.key.startsWith('Arrow') || e.key === ' ') e.preventDefault();
    if (!e.repeat && (key === ' ' || key === 'e' || key === 'j' || key === 'enter') && G && mode !== 'menu') actPressed = true;
    keys[key] = true;
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  addEventListener('blur', () => { for (const x in keys) keys[x] = false; pad.a = 0; });
  const stick = VALPTouch.stick($('stick'));
  VALPTouch.bindButtons('#pad button', pad, () => { actPressed = true; });
  cv.addEventListener('pointerdown', e => {
    const g = G; if (!g || g.phase !== 'play' || g.mySeat < 0) return;
    const r = cv.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    const tx = Math.floor(x / TS), ty = Math.floor((y - OY) / TS);
    if (tx < 0 || ty < 0 || tx >= COLS || ty >= ROWS) return;
    const ti = ty * COLS + tx, p = g.seats[g.mySeat];
    if (g.tiles[ti].c !== '.' && distTo(p, ti) < REACH) { walkTo = null; faceTile(p, ti); doAct(g, ti); }
    else {
      const path = pathTo(g, p, ti);
      walkTo = path ? { path, ti: g.tiles[ti].c === '.' ? -1 : ti } : null;
    }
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
    } else if (walkTo) {
      while (walkTo.path.length) {
        const [cx, cy] = tc(walkTo.path[0]);
        const dx = cx - p.x, dy = cy + 4 - p.y;
        if (Math.hypot(dx, dy) < 4) { walkTo.path.shift(); continue; }
        const a = Math.atan2(dy, dx); x = Math.cos(a); y = Math.sin(a);
        if (Math.hypot(dx, dy) < 10) { x *= 0.5; y *= 0.5; }
        break;
      }
    } else { const l = Math.hypot(x, y); if (l > 0) { x /= l; y /= l; } }
    return { x, y };
  }

  // ---------- grid helpers ----------
  const tileAt = (x, y) => { const tx = Math.floor(x / TS), ty = Math.floor((y - OY) / TS); return (tx < 0 || ty < 0 || tx >= COLS || ty >= ROWS) ? -1 : ty * COLS + tx; };
  const isFloor = (g, ti) => ti >= 0 && g.tiles[ti].c === '.';
  function blocked(g, x, y) {
    for (const px of [x - 9, x + 9]) for (const py of [y - 8, y + 4]) if (!isFloor(g, tileAt(px, py))) return true;
    return false;
  }
  function moveP(g, p, dx, dy) {
    if (dx && !blocked(g, p.x + dx, p.y)) p.x += dx;
    if (dy && !blocked(g, p.x, p.y + dy)) p.y += dy;
  }
  const distTo = (p, ti) => { const [cx, cy] = tc(ti); return Math.hypot(cx - p.x, cy - (p.y - 6)); };
  function faceTile(p, ti) {
    const [cx, cy] = tc(ti), dx = cx - p.x, dy = cy - (p.y - 6), l = Math.hypot(dx, dy) || 1;
    p.dx = dx / l; p.dy = dy / l; p.face = faceOf(dx, dy, p.face);
  }
  const near4 = ti => { const x = ti % COLS, y = Math.floor(ti / COLS), out = []; for (const [dx, dy] of DIRS) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < COLS && ny < ROWS) out.push(ny * COLS + nx); } return out; };
  // the station my cook is looking at (the one in front, else the nearest one around me)
  function targetOf(g, p) {
    const ax = p.x + p.dx * 22, ay = p.y - 6 + p.dy * 22;
    const t0 = tileAt(ax, ay);
    if (t0 >= 0 && g.tiles[t0].c !== '.' && distTo(p, t0) < REACH) return t0;
    const px = Math.floor(p.x / TS), py = Math.floor((p.y - 6 - OY) / TS);
    let best = -1, bd = 1e9;
    for (let yy = py - 1; yy <= py + 1; yy++) for (let xx = px - 1; xx <= px + 1; xx++) {
      if (xx < 0 || yy < 0 || xx >= COLS || yy >= ROWS) continue;
      const ti = yy * COLS + xx; if (g.tiles[ti].c === '.' || distTo(p, ti) >= REACH) continue;
      const [cx, cy] = tc(ti), d = Math.hypot(cx - ax, cy - ay);
      if (d < bd) { bd = d; best = ti; }
    }
    return best;
  }
  // shortest walk (tile by tile) to a floor tile, or to a floor tile next to a station
  function pathTo(g, p, ti) {
    let start = tileAt(p.x, p.y);
    if (!isFloor(g, start)) start = tileAt(p.x, p.y - 8);
    if (!isFloor(g, start)) return null;
    const goals = new Set(g.tiles[ti].c === '.' ? [ti] : near4(ti).filter(n => isFloor(g, n)));
    if (!goals.size) return null;
    const prev = new Map([[start, -1]]), q = [start];
    while (q.length) {
      const c = q.shift();
      if (goals.has(c)) { const path = []; for (let n = c; n !== -1; n = prev.get(n)) path.unshift(n); return path; }
      for (const n of near4(c)) if (!prev.has(n) && isFloor(g, n)) { prev.set(n, c); q.push(n); }
    }
    return null;
  }

  // ---------- the game ----------
  // G.seats[i]: { n, bot, char, sprite, x, y, vx, vy, face, dx, dy, hold, busy, served, anim, net, ai }
  // G.tiles[ti]: { c (kind), h (what lies there), p (chop / cook progress 0..1), b (burn progress 0..1) }
  let G = null;
  let mode = 'menu';           // menu | solo | host | guest
  let evN = 0, myTarget = -1;
  const crowdOf = g => 0.6 + 0.4 * g.seats.length;
  const maxOrders = g => Math.min(5, 2 + g.seats.length);
  const starsFor = g => g.L.stars.map(v => Math.round(v * (0.55 + 0.45 * g.seats.length) * (g.kitchen === 'split' ? 0.75 : 1) / 5) * 5);

  function newGame(seats, opt) {
    const L = LEVELS[opt.level] || LEVELS.normal, kitchen = MAPS[opt.kitchen] ? opt.kitchen : 'open', map = MAPS[kitchen];
    const used = new Set(L.menu.flatMap(r => RECIPES[r].i.map(c => c[0])));
    const tiles = [];
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      let c = map[y][x] || '#';
      if (ING[c] && !used.has(c)) c = '#';
      tiles.push({ c, h: null, p: 0, b: 0 });
    }
    tiles.forEach((T, ti) => { T.reach = T.c !== '.' && near4(ti).some(n => tiles[n].c === '.'); });   // stations a cook can stand next to
    const sp = SPAWNS[kitchen];
    const g = {
      seats: seats.slice(0, MAX_SEATS).map((s, i) => {
        const [tx, ty] = sp[i % sp.length];
        return { n: s.n, bot: !!s.bot, char: s.char || null, sprite: s.sprite || null, x: tx * TS + 16, y: OY + ty * TS + 20, vx: 0, vy: 0,
          face: 0, dx: 0, dy: 1, hold: null, busy: -1, served: 0, anim: 0, net: null, ai: { ti: -1, path: null, think: 0.4 + i * 0.2, age: 0, want: null },
          spr: s.bot ? null : charSprite(s.char, s.sprite) };
      }),
      tiles, kitchen, level: opt.level in LEVELS ? opt.level : 'normal', L, orders: [], orderN: 0, nextOrder: 0.5, second: true,
      time: L.time, score: 0, served: 0, missed: 0, phase: 'cd', t: 3, ev: [], seenEv: new Set(), gid: opt.gid || 0, mySeat: -1, dirty: true
    };
    g.mySeat = g.seats.findIndex(s => !s.bot && s.n === me.game_name);
    return g;
  }

  function pushEv(g, e) { e.id = ++evN; e.at = performance.now(); g.ev.push(e); g.dirty = true; showEv(g, e); }

  // one button press on a station: everything the cooks can do is in here (host / solo only)
  function act(g, i, ti) {
    const p = g.seats[i], T = g.tiles[ti];
    if (!T || T.c === '.' || g.phase !== 'play') return false;
    p.busy = -1;
    const h = p.hold, c = T.c, menu = g.L.menu;
    const [x, y] = tc(ti);
    const done = t => { g.dirty = true; if (t) pushEv(g, { t, x, y, by: i }); return true; };
    const hint = t => { pushEv(g, { t: 'hint', k: t, x, y, by: i }); return false; };
    if (ING[c]) {                                   // a food box
      if (!h) { p.hold = c + '0'; return done('pick'); }
      if (h === c + '0') { p.hold = null; return done('put'); }
      return false;
    }
    if (c === 'P') {                                // the plate stack
      if (!h) { p.hold = '@'; return done('pick'); }
      if (h === '@') { p.hold = null; return done('put'); }
      if (isFinal(h) && fitsAny([h], menu)) { p.hold = plateOf([h]); return done('add'); }
      return isPlate(h) ? false : hint(isFinal(h) ? 'noFit' : 'needPlate');
    }
    if (c === 'X') {                                // the bin (a plate is kept, only the food goes)
      if (!h || h === '@') return false;
      p.hold = isPlate(h) ? '@' : null;
      return done('trash');
    }
    if (c === 'W') {                                // the serving window
      if (!h) return false;
      if (!isPlate(h)) return hint('needPlate');
      const oi = g.orders.findIndex(o => RECIPES[o.r].key === h);
      if (oi < 0) { pushEv(g, { t: 'bad', x, y, by: i }); return false; }
      const o = g.orders[oi], pts = 20 + Math.round(10 * clamp(o.t / o.T, 0, 1));
      g.orders.splice(oi, 1);
      g.score += pts; g.served++; p.served++; p.hold = null;
      g.dirty = true; pushEv(g, { t: 'srv', n: pts, r: o.r, x, y, by: i });
      return true;
    }
    if (c === 'K') {                                // chopping board
      if (!T.h) {
        if (h && needsChop(h)) { T.h = h; T.p = 0; p.hold = null; p.busy = ti; return done('put'); }
        if (h && !isPlate(h)) return hint('noChop');
        return false;
      }
      if (!h) {
        if (needsChop(T.h)) { p.busy = ti; g.dirty = true; return true; }
        p.hold = T.h; T.h = null; T.p = 0; return done('pick');
      }
      if (isPlate(h) && canAdd(h, T.h, menu)) { p.hold = plateOf([...items(h), T.h]); T.h = null; T.p = 0; return done('add'); }
      return false;
    }
    if (c === 'S') {                                // stove
      if (!T.h) {
        if (h && needsCook(h)) { T.h = h; T.p = 0; T.b = 0; p.hold = null; return done('put'); }
        if (h && !isPlate(h)) return hint('noCook');
        return false;
      }
      if (!h) { p.hold = T.h; T.h = null; T.p = 0; T.b = 0; return done('pick'); }
      if (isPlate(h) && canAdd(h, T.h, menu)) { p.hold = plateOf([...items(h), T.h]); T.h = null; T.p = 0; T.b = 0; return done('add'); }
      return isPlate(h) && !burnt(T.h) && !isFinal(T.h) ? false : (isPlate(h) ? hint('noFit') : false);
    }
    // a plain counter: holds one thing
    if (!T.h && h) { T.h = h; p.hold = null; return done('put'); }
    if (T.h && !h) { p.hold = T.h; T.h = null; return done('pick'); }
    if (T.h && h) {
      if (isPlate(T.h) && !isPlate(h)) { if (canAdd(T.h, h, menu)) { T.h = plateOf([...items(T.h), h]); p.hold = null; return done('add'); } return hint(isFinal(h) ? 'noFit' : 'needPlate'); }
      if (isPlate(h) && !isPlate(T.h)) { if (canAdd(h, T.h, menu)) { p.hold = plateOf([...items(h), T.h]); T.h = null; return done('add'); } return hint(isFinal(T.h) ? 'noFit' : 'needPlate'); }
    }
    return false;
  }

  // ---------- orders, chopping, cooking (host / solo) ----------
  function newOrder(g) {
    const menu = g.L.menu, counts = {};
    g.orders.forEach(o => { counts[o.r] = (counts[o.r] || 0) + 1; });
    const pool = menu.filter(r => (counts[r] || 0) < 2);
    const r = (pool.length ? pool : menu)[Math.floor(Math.random() * (pool.length ? pool.length : menu.length))];
    const T = Math.round(g.L.orderT * (RECIPES[r].i.length >= 3 ? 1.15 : 1));
    g.orders.push({ id: ++g.orderN, r, t: T, T });
    g.dirty = true;
  }
  function hostStep(g, dt) {
    const now = performance.now();
    if (g.phase === 'cd') { g.t -= dt; if (g.t <= 0) { g.phase = 'play'; g.dirty = true; } }
    else if (g.phase === 'play') {
      g.time -= dt;
      if (g.time <= 0) { g.time = 0; endGame(g); return; }
      // guests
      g.nextOrder -= dt;
      if (g.nextOrder <= 0 && g.orders.length < maxOrders(g)) {
        newOrder(g);
        g.nextOrder = g.second ? 5 : g.L.gap * rnd(0.85, 1.15) / crowdOf(g);
        g.second = false;
      }
      if (!g.orders.length) g.nextOrder = Math.min(g.nextOrder, 1.5);
      for (let j = g.orders.length - 1; j >= 0; j--) {
        const o = g.orders[j]; o.t -= dt;
        if (o.t <= 0) { g.orders.splice(j, 1); g.missed++; g.score = Math.max(0, g.score - 5); pushEv(g, { t: 'miss', r: o.r, x: 60 + j * 92, y: 24, by: -1 }); }
      }
      // chopping: only while a cook stands at the board
      for (let i = 0; i < g.seats.length; i++) {
        const p = g.seats[i]; if (p.busy < 0) continue;
        const T = g.tiles[p.busy];
        if (!T.h || !needsChop(T.h) || distTo(p, p.busy) > REACH + 6) { p.busy = -1; g.dirty = true; continue; }
        const was = T.p;
        T.p += dt / CHOP;
        if (Math.floor(was * 6) !== Math.floor(T.p * 6)) { const [x, y] = tc(p.busy); if (!quiet) SND.chop(); if (!quiet) fx.sparks(x, y, { n: 3, colors: ['#ffffff', '#8ce99a'], speed: 50, life: 0.3, size: 1.5 }); }
        if (T.p >= 1) { const [x, y] = tc(p.busy); T.h = T.h[0] + '1'; T.p = 0; p.busy = -1; pushEv(g, { t: 'chopped', x, y, by: i }); }
      }
      // stoves: cook by themselves, then burn
      g.tiles.forEach((T, ti) => {
        if (T.c !== 'S' || !T.h) return;
        if (needsCook(T.h)) {
          T.p += dt / g.L.cook;
          if (T.p >= 1) { T.h = T.h[0] + '2'; T.p = 0; T.b = 0; const [x, y] = tc(ti); pushEv(g, { t: 'cooked', x, y, by: -1 }); }
        } else if (+T.h[1] === 2) {
          const was = T.b;
          T.b += dt / g.L.burn;
          if (was < 0.5 && T.b >= 0.5) g.dirty = true;
          if (T.b >= 1) { T.h = T.h[0] + '3'; T.b = 0; const [x, y] = tc(ti); pushEv(g, { t: 'burnt', x, y, by: -1 }); }
        }
      });
    }
    // cooks
    for (let i = 0; i < g.seats.length; i++) {
      const p = g.seats[i];
      p.anim += dt * (Math.hypot(p.vx, p.vy) > 5 ? 1 : 0);
      if (i === g.mySeat && !autoMe) continue;
      if (p.bot || (i === g.mySeat && autoMe)) { if (g.phase === 'play') botStep(g, i, dt); else { p.vx = p.vy = 0; } continue; }
      // a guest: they move themselves; here we carry them along by their last speed until the next note
      const n = p.net;
      if (n) {
        const age = Math.min(0.6, (now - n.at) / 1000);
        const tx = n.x + n.vx * age, ty = n.y + n.vy * age;
        p.vx = n.vx; p.vy = n.vy;
        const f = Math.min(1, dt * 14);
        moveP(g, p, (tx - p.x) * f, (ty - p.y) * f);
        if (Math.hypot(tx - p.x, ty - p.y) > 40) { p.x = n.x; p.y = n.y; }   // stuck on a corner: jump to where they say they are
        p.face = n.f != null ? n.f : faceOf(p.vx, p.vy, p.face);
        p.dx = DIRS[p.face][0]; p.dy = DIRS[p.face][1];
      }
    }
    if (!autoMe) myStep(g, dt);
    g.ev = g.ev.filter(e => now - e.at < 1500);
  }

  // ---------- frog chefs (and the test bot) ----------
  // Each think picks ONE next step from what the kitchen looks like now, so a frog never gets stuck on an old plan.
  function decide(g, i) {
    const p = g.seats[i], h = p.hold, rids = g.orders.map(o => o.r);
    const claimed = new Set(g.seats.filter((s, j) => j !== i && s.ai && s.ai.ti >= 0).map(s => s.ai.ti));
    const chopping = new Set(g.seats.filter((s, j) => j !== i && s.busy >= 0).map(s => s.busy));
    const md = ti => { const [cx, cy] = tc(ti); return Math.abs(cx - p.x) + Math.abs(cy - p.y); };
    const find = (pred, shared) => {
      let best = -1, bd = 1e9;
      g.tiles.forEach((T, ti) => { if (T.reach && (shared || !claimed.has(ti)) && pred(T, ti)) { const d = md(ti); if (d < bd) { bd = d; best = ti; } } });
      return best;
    };
    const useful = list => fitsAny(list, rids);
    const freeBoard = () => find(T => T.c === 'K' && !T.h);
    const freeStove = () => find(T => T.c === 'S' && !T.h);
    const park = () => { const e = find(T => T.c === '#' && !T.h); return e >= 0 ? { ti: e } : null; };
    const bin = () => ({ ti: find(T => T.c === 'X', true) });
    if (h) {
      if (isPlate(h)) {
        const r = recipeOf(h);
        if (r && rids.includes(r)) return { ti: find(T => T.c === 'W', true) };
        const its = items(h);
        if (its.length && !useful(its)) return bin();
        const fits = T => T.h && !isPlate(T.h) && canAdd(h, T.h, rids) && useful([...its, T.h]);
        let f = find(T => T.c === 'S' && fits(T));                    // cooked food first (it burns)
        if (f < 0) f = find(T => (T.c === '#' || T.c === 'K') && fits(T));
        if (f >= 0) return { ti: f };
        if (!its.length) return { ti: find(T => T.c === 'P', true) };
        return park();
      }
      if (burnt(h)) return bin();
      if (isFinal(h)) {
        if (!useful([h])) return bin();
        const f = find(T => T.c === '#' && T.h && isPlate(T.h) && canAdd(T.h, h, rids) && useful([...items(T.h), h]));
        if (f >= 0) return { ti: f };
        return park();
      }
      if (needsChop(h)) { const f = freeBoard(); if (f >= 0) return { ti: f }; }
      if (needsCook(h)) { const f = freeStove(); if (f >= 0) return { ti: f }; }
      return park();
    }
    // empty hands, most urgent first
    let f = find(T => T.c === '#' && T.h && isPlate(T.h) && rids.includes(recipeOf(T.h)));                 // a dish is ready
    if (f >= 0) return { ti: f };
    f = find(T => T.c === 'S' && burnt(T.h));                                                              // smoke!
    if (f >= 0) return { ti: f };
    const loose = g.tiles.filter(T => T.h && !isPlate(T.h) && isFinal(T.h) && useful([T.h]));
    const cookedWaiting = loose.some(T => T.c === 'S');
    if (cookedWaiting) {                                                                                     // save it before it burns
      f = find(T => T.c === '#' && T.h && isPlate(T.h) && loose.some(l => l.c === 'S' && canAdd(T.h, l.h, rids) && useful([...items(T.h), l.h])));
      return { ti: f >= 0 ? f : find(T => T.c === 'P', true) };
    }
    f = find((T, ti) => T.c === 'K' && T.h && needsChop(T.h) && !chopping.has(ti));                         // finish chopping
    if (f >= 0) return { ti: f };
    if (freeStove() >= 0) { f = find(T => T.c !== 'S' && T.h && needsCook(T.h) && useful([T.h[0] + '2'])); if (f >= 0) return { ti: f }; }
    if (freeBoard() >= 0) { f = find(T => T.c === '#' && T.h && needsChop(T.h) && useful([T.h[0] + ING[T.h[0]].fin])); if (f >= 0) return { ti: f }; }
    const need = unmet(g, i);                                                                                // start the slow food first
    if (need && need !== 'B') { const c = find(T => T.c === need, true); if (c >= 0) return { ti: c, want: need }; }
    if (loose.length) {                                                                                      // food is ready: bring a plate
      f = find(T => T.c === '#' && T.h && isPlate(T.h) && loose.some(l => canAdd(T.h, l.h, rids) && useful([...items(T.h), l.h])));
      return { ti: f >= 0 ? f : find(T => T.c === 'P', true) };
    }
    if (need) { const c = find(T => T.c === need, true); if (c >= 0) return { ti: c, want: need }; }
    f = find(T => T.c === '#' && T.h && isPlate(T.h) && items(T.h).length && !useful(items(T.h)));         // tidy up an old plate
    if (f >= 0) return { ti: f };
    return null;
  }
  // the first food (oldest order first) that nobody has started yet
  function unmet(g, i) {
    const need = {};
    for (const o of g.orders) for (const it of RECIPES[o.r].i) need[it[0]] = (need[it[0]] || 0) + 1;
    const have = c => { if (!c) return; if (isPlate(c)) items(c).forEach(have); else if (!burnt(c)) need[c[0]] = (need[c[0]] || 0) - 1; };
    g.tiles.forEach(T => have(T.h));
    g.seats.forEach((s, j) => { have(s.hold); if (j !== i && s.ai && s.ai.want && s.ai.ti >= 0) need[s.ai.want] = (need[s.ai.want] || 0) - 1; });
    const slow = c => (ING[c[0]].chop ? 1 : 0) + (ING[c[0]].cook ? 1 : 0);
    for (const o of g.orders) for (const it of RECIPES[o.r].i.slice().sort((a, b) => slow(b) - slow(a))) if (need[it[0]] > 0) return it[0];
    return null;
  }
  function botStep(g, i, dt) {
    const p = g.seats[i], ai = p.ai;
    p.vx = 0; p.vy = 0;
    if (p.busy >= 0) { faceTile(p, p.busy); return; }               // chopping: stay at the board
    if (ai.ti < 0) {
      if ((ai.think -= dt) > 0) return;
      ai.think = 0.2;
      const d = decide(g, i);
      if (!d || d.ti < 0) { ai.think = 0.6; return; }
      ai.path = pathTo(g, p, d.ti);
      if (!ai.path) { ai.think = 0.8; return; }
      ai.ti = d.ti; ai.want = d.want || null; ai.age = 0;
    }
    ai.age += dt;
    if (ai.age > 9) { ai.ti = -1; ai.path = null; ai.want = null; return; }
    if (ai.path.length) {
      const [cx, cy] = tc(ai.path[0]);
      const dx = cx - p.x, dy = cy + 4 - p.y, d = Math.hypot(dx, dy);
      if (d < 2) { p.x = cx; p.y = cy + 4; ai.path.shift(); return; }
      const s = Math.min(BOT_SPEED, d / dt);
      p.vx = dx / d * s; p.vy = dy / d * s;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.face = faceOf(p.vx, p.vy, p.face); p.dx = dx / d; p.dy = dy / d;
      return;
    }
    faceTile(p, ai.ti);
    const before = p.hold, T0 = g.tiles[ai.ti].h;
    const ok = act(g, i, ai.ti);
    if (TEST && window.__trace) window.__trace.push([Math.round(g.time), i, g.tiles[ai.ti].c + ai.ti, before, T0, '->', p.hold, g.tiles[ai.ti].h, ok, g.orders.map(o => o.r).join('/')].join(' '));
    ai.ti = -1; ai.path = null; ai.want = null; ai.think = ok ? 0.12 : 0.5;
  }

  // ---------- my own cook (every mode) ----------
  let autoMe = false;
  function myStep(g, dt) {
    const i = g.mySeat; if (i < 0) return;
    const p = g.seats[i];
    const playing = g.phase === 'play';
    const m = playing ? moveInput(p) : { x: 0, y: 0 };
    p.vx = m.x * SPEED; p.vy = m.y * SPEED;
    const ox = p.x, oy = p.y;
    moveP(g, p, p.vx * dt, p.vy * dt);
    if (walkTo && Math.hypot(p.x - ox, p.y - oy) < 0.01 && (m.x || m.y)) walkTo.stuck = (walkTo.stuck || 0) + dt;
    if (walkTo && walkTo.stuck > 0.4) walkTo = null;
    if (m.x || m.y) { const l = Math.hypot(m.x, m.y); p.dx = m.x / l; p.dy = m.y / l; p.face = faceOf(m.x, m.y, p.face); }
    if (walkTo && !walkTo.path.length) {
      const ti = walkTo.ti; walkTo = null;
      if (ti >= 0 && playing) { faceTile(p, ti); doAct(g, ti); }
    }
    myTarget = playing ? targetOf(g, p) : -1;
    if (actPressed) {
      actPressed = false;
      let ti = myTarget;
      if (playing && ti < 0) {                     // nothing right in front: take the nearest station a step away
        let bd = REACH + 14;
        g.tiles.forEach((T, j) => { if (T.c !== '.' && T.reach) { const d = distTo(p, j); if (d < bd) { bd = d; ti = j; } } });
        if (ti >= 0) faceTile(p, ti);
      }
      if (playing && ti >= 0) doAct(g, ti);
    }
  }
  let lastActAt = 0;
  function doAct(g, ti) {
    if (ti < 0) return;
    if (mode === 'guest') {
      const now = performance.now(); if (now - lastActAt < 120) return; lastActAt = now;
      const p = g.seats[g.mySeat];
      sendNet('act', { ti, x: Math.round(p.x), y: Math.round(p.y), f: p.face }, true);
      SND.pick();
    } else act(g, g.mySeat, ti);
    VALPTouch.buzz(10);
  }

  // a guest's step: my cook for real, the others carried along between snapshots, stoves keep cooking on screen
  function guestStep(g, dt) {
    const now = performance.now();
    if (g.phase === 'cd') g.t = Math.max(0, g.t - dt);
    if (g.phase === 'play') { g.time = Math.max(0, g.time - dt); g.orders.forEach(o => { o.t = Math.max(0, o.t - dt); }); }
    for (let i = 0; i < g.seats.length; i++) {
      const p = g.seats[i];
      p.anim += dt * (Math.hypot(p.vx, p.vy) > 5 ? 1 : 0);
      if (i === g.mySeat) continue;
      const n = p.net; if (!n) continue;
      const age = Math.min(0.5, (now - n.at) / 1000);
      const tx = n.x + n.vx * age, ty = n.y + n.vy * age;
      const f = Math.min(1, dt * 12);
      p.x += (tx - p.x) * f; p.y += (ty - p.y) * f;
      p.vx = n.vx; p.vy = n.vy;
    }
    if (g.phase === 'play') g.tiles.forEach(T => {
      if (T.c === 'S' && T.h && needsCook(T.h)) T.p = Math.min(0.99, T.p + dt / g.L.cook);
      else if (T.c === 'S' && T.h && +T.h[1] === 2) T.b = Math.min(0.99, T.b + dt / g.L.burn);
      else if (T.c === 'K' && T.h && g.seats.some(s => s.busy >= 0 && g.tiles[s.busy] === T)) T.p = Math.min(0.99, T.p + dt / CHOP);
    });
    myStep(g, dt);
    if (gotSnap && now - lastSnapAt > 7000 && g.phase !== 'over') lostHost(tr('ck.lost'));
  }

  // ---------- what happened (sounds, texts, sparkles) ----------
  function showEv(g, e) {
    if (g.seenEv.has(e.id)) return;
    g.seenEv.add(e.id);
    if (quiet) return;
    const mine = e.by === g.mySeat;
    switch (e.t) {
      case 'pick': if (mine) SND.pick(); break;
      case 'put': if (mine) SND.put(); break;
      case 'add': SND.add(); fx.sparks(e.x, e.y, { n: 6, colors: ['#ffffff', '#ffd166'], speed: 60, life: 0.4 }); break;
      case 'trash': SND.trash(); fx.dust(e.x, e.y); break;
      case 'chopped': SND.done(); fx.text(e.x, e.y - 14, '✓', { color: '#2b8a3e', size: 12, life: 0.7 }); break;
      case 'cooked': SND.done(); fx.text(e.x, e.y - 14, tr('ck.cooked'), { color: '#e67700', size: 10, life: 0.9 }); break;
      case 'burnt': SND.burn(); fx.sparks(e.x, e.y, { n: 14, colors: ['#495057', '#868e96', '#212529'], speed: 40, life: 1, up: 1 }); fx.text(e.x, e.y - 16, tr('ck.burnt'), { color: '#c92a2a', size: 11, life: 1.2 }); break;
      case 'srv':
        SND.serve(); VALPTouch.buzz(25);
        fx.sparks(e.x, e.y, { n: 22, colors: ['#ffd43b', '#ffffff', '#ff922b'], speed: 120, life: 0.7 });
        fx.text(e.x - 30, e.y - 10, '+' + e.n + ' 🪙', { color: '#e67700', size: 13, life: 1.2 });
        for (let j = 0; j < 4; j++) coins.push({ x: e.x + rnd(-6, 6), y: e.y + rnd(-6, 6), at: performance.now() + j * 70 });
        fx.zoom(0.03, 0.2, e.x, e.y);
        break;
      case 'bad': SND.bad(); if (mine) fx.text(e.x - 40, e.y - 12, tr('ck.bad'), { color: '#c92a2a', size: 10, life: 1.2 }); break;
      case 'miss': SND.miss(); fx.text(clamp(e.x, 60, 400), 58, tr('ck.miss'), { color: '#c92a2a', size: 11, life: 1.4 }); break;
      case 'hint': if (mine) { SND.bad(); fx.text(e.x, e.y - 14, tr('ck.' + e.k), { color: '#1d2340', size: 9, life: 1.3 }); } break;
    }
  }

  // ---------- snapshots (host -> guests) ----------
  const r1 = v => Math.round(v);
  function packSnap(g) {
    return {
      g: g.gid, ph: g.phase, t: r1(g.t * 10), tm: r1(g.time * 10), sc: g.score, sv: g.served, ms: g.missed,
      o: g.orders.map(o => [o.id, o.r, r1(o.t * 10), o.T]),
      s: g.seats.map(p => [r1(p.x), r1(p.y), r1(p.vx), r1(p.vy), p.face, p.hold || '', p.busy, p.served, p.bot ? 1 : 0]),
      c: g.tiles.map((T, ti) => (T.h || T.p) ? [ti, T.h || '', r1(T.p * 100), r1(T.b * 100)] : null).filter(Boolean),
      e: g.ev.map(e => [e.id, e.t, r1(e.x), r1(e.y), e.by, e.n || 0, e.k || ''])
    };
  }
  let gotSnap = false, lastSnapAt = 0;
  function applySnap(v) {
    const g = G; if (!g) return;
    gotSnap = true; lastSnapAt = performance.now();
    if (v.ph === 'play' && g.phase === 'cd') VALPTouch.stopCountdown();
    if (g.phase !== 'over') g.phase = v.ph;
    g.t = (v.t || 0) / 10; g.time = (v.tm || 0) / 10; g.score = v.sc | 0; g.served = v.sv | 0; g.missed = v.ms | 0;
    if (Array.isArray(v.o)) g.orders = v.o.map(a => ({ id: a[0], r: RECIPES[a[1]] ? a[1] : 'salad', t: a[2] / 10, T: a[3] || 60 }));
    if (Array.isArray(v.s)) v.s.forEach((a, i) => {
      const p = g.seats[i]; if (!p || !Array.isArray(a)) return;
      p.hold = a[5] || null; p.busy = a[6] | 0; p.served = a[7] | 0;
      if (a[8] && !p.bot) p.bot = true;
      if (i === g.mySeat) { if (Math.hypot(a[0] - p.x, a[1] - p.y) > 90) { p.x = a[0]; p.y = a[1]; } return; }
      p.net = { x: a[0], y: a[1], vx: a[2], vy: a[3], f: a[4], at: performance.now() };
      p.face = a[4] | 0;
    });
    if (Array.isArray(v.c)) {
      g.tiles.forEach(T => { T.h = null; T.p = 0; T.b = 0; });
      v.c.forEach(a => { const T = g.tiles[a[0]]; if (T) { T.h = a[1] || null; T.p = (a[2] || 0) / 100; T.b = (a[3] || 0) / 100; } });
    }
    if (Array.isArray(v.e)) v.e.forEach(a => showEv(g, { id: a[0], t: a[1], x: a[2], y: a[3], by: a[4], n: a[5], k: a[6] }));
    if (v.ph === 'over') { g.phase = 'over'; finish(g); }
  }

  // ---------- drawing ----------
  function tag(x, y, text, color) {
    ctx.font = 'bold 9px Galmuri11, monospace';
    const w = ctx.measureText(text).width + 6;
    ctx.fillStyle = 'rgba(16,19,27,.72)'; ctx.fillRect(Math.round(x - w / 2), Math.round(y - 6), Math.round(w), 12);
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, Math.round(x), Math.round(y));
  }
  function bar(x, y, w, v, col) {
    ctx.fillStyle = '#1d2340'; ctx.fillRect(x - w / 2 - 1, y - 1, w + 2, 5);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x - w / 2, y, w, 3);
    ctx.fillStyle = col; ctx.fillRect(x - w / 2, y, w * clamp(v, 0, 1), 3);
  }
  function drawStations(g, now) {
    g.tiles.forEach((T, ti) => {
      const [x, y] = tc(ti);
      if (T.c === 'S' && T.h && !burnt(T.h)) {             // the flame under the pan
        const fl = 0.6 + 0.4 * Math.sin(now / 70 + ti);
        ctx.fillStyle = `rgba(255,${120 + 60 * fl | 0},40,.85)`;
        for (let j = 0; j < 6; j++) { const a = j / 6 * Math.PI * 2 + now / 400; ctx.fillRect(x + Math.cos(a) * 9 - 1, y - 2 + Math.sin(a) * 9 - 1, 3, 3); }
        ctx.fillStyle = '#495057'; ctx.beginPath(); ctx.ellipse(x, y - 2, 11, 9, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#212529'; ctx.beginPath(); ctx.ellipse(x, y - 2, 9, 7, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#343a40'; ctx.fillRect(x + 9, y - 3, 7, 2);
        if (needsCook(T.h) || +T.h[1] === 2) for (let j = 0; j < 2; j++) {     // steam
          const t = ((now / 1100) + j / 2 + ti * 0.13) % 1;
          ctx.fillStyle = `rgba(255,255,255,${0.45 * (1 - t)})`;
          ctx.beginPath(); ctx.arc(x - 3 + j * 6 + Math.sin(t * 7 + j) * 2, y - 10 - t * 16, 2 + t * 3, 0, 7); ctx.fill();
        }
      }
      if (T.h) {
        let wob = 0;
        if (T.c === 'K' && T.p > 0 && g.seats.some(s => s.busy === ti)) wob = Math.sin(now / 40) * 1.2;
        drawItem(T.h, x + wob, y - 3, T.c === '#' || T.c === 'K' ? 18 : 17);
        if (readySet.has(T.h)) sparkle(x, y - 3, now);
      }
      if (T.c === 'K' && T.h && T.p > 0) bar(x, y - 18, 22, T.p, '#40c057');
      if (T.c === 'S' && T.h && needsCook(T.h)) bar(x, y - 18, 22, T.p, '#ff922b');
      if (T.c === 'S' && T.h && +T.h[1] === 2 && T.b > 0.35) {
        const blink = Math.floor(now / (T.b > 0.7 ? 120 : 250)) % 2;
        if (blink) em('⚠️', x + 10, y - 16, 11);
        if (mode !== 'guest' && blink && T.b > 0.6 && (now - (T.warnAt || 0)) > 600) { T.warnAt = now; SND.warn(); }
      }
      if (T.c === 'S' && burnt(T.h)) {                     // smoke
        for (let j = 0; j < 3; j++) {
          const t = ((now / 900) + j / 3) % 1;
          ctx.fillStyle = `rgba(80,80,90,${0.5 * (1 - t)})`;
          ctx.beginPath(); ctx.arc(x + Math.sin(t * 6 + j) * 4, y - 8 - t * 20, 3 + t * 5, 0, 7); ctx.fill();
        }
      }
    });
    // what I am looking at
    if (myTarget >= 0 && g.phase === 'play') {
      const x = (myTarget % COLS) * TS, y = OY + Math.floor(myTarget / COLS) * TS;
      ctx.strokeStyle = Math.floor(now / 300) % 2 ? '#ffd43b' : '#ffffff'; ctx.lineWidth = 2;
      ctx.strokeRect(x + 1, y + 1, TS - 2, TS - 2);
    }
  }
  function drawCook(g, p, i, now) {
    const x = Math.round(p.x), y = Math.round(p.y);
    ctx.fillStyle = 'rgba(60,40,20,.22)'; ctx.beginPath(); ctx.ellipse(x, y + 1, 10, 4, 0, 0, 7); ctx.fill();
    if (i === g.mySeat) { ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y + 1, 11, 5, 0, 0, 7); ctx.stroke(); }
    const moving = Math.hypot(p.vx, p.vy) > 5;
    let top = y - 36;
    if (p.bot) {
      const f = moving ? Math.floor(p.anim * 6) % 2 : 0;
      ctx.drawImage(FROG, f * 32, 0, 32, 32, x - 16, y - 30, 32, 32);
      top = y - 24 - f * 2;
    } else if (p.spr && p.spr.img) {
      if (p.spr.sheet) {
        const fr = moving ? [1, 0, 2, 0][Math.floor(p.anim * 8) % 4] : 0;
        ctx.drawImage(p.spr.img, fr * 32, p.face * 32, 32, 32, x - 18, y - 34, 36, 36);
      } else ctx.drawImage(p.spr.img, 0, 0, p.spr.img.width, p.spr.img.height, x - 18, y - 34, 36, 36);
    } else {
      ctx.fillStyle = '#ffd166'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y - 14, 10, 0, 7); ctx.fill(); ctx.stroke();
    }
    // chef hat
    ctx.fillStyle = '#1d2340'; ctx.fillRect(x - 7, top - 2, 14, 6);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 6, top - 1, 12, 4);
    ctx.beginPath(); ctx.arc(x - 4, top - 4, 4, 0, 7); ctx.arc(x + 4, top - 4, 4, 0, 7); ctx.arc(x, top - 6, 4.5, 0, 7); ctx.fill();
    // what I carry: in my hands, in front of me
    if (p.hold) { drawItem(p.hold, x + p.dx * 8, y - 12 + (p.dy < -0.5 ? -6 : 0), 15); if (readySet.has(p.hold)) sparkle(x + p.dx * 8, y - 12, now); }
    if (p.busy >= 0) {                                      // the knife going up and down
      const [bx, by] = tc(p.busy), up = Math.floor(now / 110) % 2;
      ctx.fillStyle = '#ced4da'; ctx.fillRect(bx + 4, by - 10 + (up ? -4 : 0), 2, 9);
      ctx.fillStyle = '#5c3a1b'; ctx.fillRect(bx + 4, by - 13 + (up ? -4 : 0), 2, 3);
    }
    const label = i === g.mySeat ? '▼ ' + tr('ck.you2') : (p.bot ? '🐸 ' : '') + p.n;
    tag(x, Math.max(OY + 7, top - 16), label.length > 14 ? label.slice(0, 13) + '…' : label, i === g.mySeat ? '#ffd166' : p.bot ? '#8ce99a' : '#ffffff');
  }
  function drawHud(g, now) {
    ctx.fillStyle = '#1d2340'; ctx.fillRect(0, 0, W, OY);
    // order tickets (upright phone: on the part of the field that is on screen)
    const V = VALPZoom.view(W), step = Math.min(92, Math.max(56, (V.w - 124) / Math.max(1, g.orders.length)));
    g.orders.forEach((o, j) => {
      if (!born.has(o.id)) born.set(o.id, now);
      const pop = clamp((now - born.get(o.id)) / 280, 0, 1);
      const x = V.x0 + 4 + j * step, y = 3 - (1 - pop) * 36, R = RECIPES[o.r], left = clamp(o.t / o.T, 0, 1);
      const shake = left < 0.25 ? Math.sin(now / 50) * 1 : 0;
      ctx.fillStyle = '#0b0e17'; ctx.fillRect(x + shake, y, 88, 34);
      ctx.fillStyle = '#fff8e7'; ctx.fillRect(x + 1 + shake, y + 1, 86, 32);
      em(R.e, x + 15 + shake, y + 14, 20);
      if (R.b) em(R.b, x + 25 + shake, y + 6, 10);
      R.i.forEach((c, n) => drawItem(c, x + 38 + n * 13 + shake, y + 14, 12));
      ctx.fillStyle = '#dee2e6'; ctx.fillRect(x + 4 + shake, y + 27, 80, 4);
      ctx.fillStyle = left > 0.5 ? '#40c057' : left > 0.25 ? '#fab005' : '#fa5252';
      ctx.fillRect(x + 4 + shake, y + 27, 80 * left, 4);
    });
    // clock and coins
    const s = Math.ceil(g.time), mm = Math.floor(s / 60), ss = String(s % 60).padStart(2, '0');
    ctx.font = 'bold 13px Galmuri11, monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillStyle = g.time < 20 && Math.floor(now / 300) % 2 ? '#ff6b6b' : '#ffffff';
    ctx.fillText(`⏱ ${mm}:${ss}`, V.x1 - 46, 12);
    const pulse = clamp(1 - (now - scorePulse) / 300, 0, 1);
    ctx.font = `bold ${13 + Math.round(pulse * 4)}px Galmuri11, monospace`;
    ctx.fillStyle = pulse > 0 ? '#ffffff' : '#ffd43b'; ctx.fillText(`🪙 ${g.score}`, V.x1 - 46, 29);
    if (g.phase === 'play' && g.time <= 10 && g.time > 0) {
      ctx.font = `bold ${Math.round(40 + 14 * (g.time % 1))}px Galmuri11, monospace`; ctx.textAlign = 'center';
      ctx.fillStyle = `rgba(255,107,107,${0.25 + 0.35 * (g.time % 1)})`; ctx.fillText(String(Math.ceil(g.time)), W / 2, OY + 150);
      ctx.textAlign = 'right';
    }
    const st = starsFor(g), got = st.filter(v => g.score >= v).length;
    ctx.font = '10px sans-serif'; ctx.fillStyle = '#ffd43b'; ctx.textAlign = 'right';
    ctx.fillText('★'.repeat(got) + '☆'.repeat(3 - got), V.x1 - 112, 29);
    if (net && mode !== 'solo') {
      const names = mode === 'host' ? g.seats.filter((x, i) => !x.bot && i !== g.mySeat).map(x => x.n) : [hostName];
      ctx.font = '8px Galmuri11, monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      names.slice(0, 3).forEach((n, j) => { const d = net.isDirect(n); ctx.fillStyle = d ? '#2b8a3e' : '#e67700'; ctx.fillText(tr(d ? 'ck.direct' : 'ck.server') + ' ' + n, W - 6, H - 2 - j * 10); });
    }
  }
  // a small "what to do next" line at the bottom, for my cook
  function drawHint(g) {
    if (g.mySeat < 0 || g.phase !== 'play') return;
    const h = g.seats[g.mySeat].hold;
    let key = 'ck.h.none';
    if (h) {
      if (isPlate(h)) key = recipeOf(h) ? 'ck.h.serve' : 'ck.h.more';
      else if (burnt(h)) key = 'ck.h.burnt';
      else if (needsChop(h)) key = 'ck.h.chop';
      else if (needsCook(h)) key = 'ck.h.cook';
      else key = 'ck.h.plate';
    } else if (games > 2) return;
    const text = tr(key, { k: isTouch ? '🖐️' : 'Space' });
    ctx.font = '9px Galmuri11, monospace';
    const w = ctx.measureText(text).width + 12;
    ctx.fillStyle = 'rgba(16,19,27,.7)'; ctx.fillRect(W / 2 - w / 2, H - 15, w, 13);
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, W / 2, H - 8);
  }
  let lastReadyHold = null, lastOrderIds = '', scorePulse = 0, guideTi = -1, guideAt = 0, sizzleAt = 0, lastSec = 0;
  const born = new Map(), coins = [];
  let guideOn = true;
  // the next place to go, worked out by the frog chef brain for my own cook (first games, or 🧭 on)
  function drawGuide(g, now) {
    if (!guideOn || g.mySeat < 0 || g.phase !== 'play') { guideTi = -1; return; }
    if (now - guideAt > 400) {
      guideAt = now;
      const p = g.seats[g.mySeat], saved = p.ai.ti;
      p.ai.ti = -1;
      let d = null; try { d = decide(g, g.mySeat); } catch (e) { d = null; }
      p.ai.ti = saved;
      guideTi = d && d.ti >= 0 ? d.ti : -1;
    }
    if (guideTi < 0 || guideTi === myTarget) return;
    const [x, y] = tc(guideTi), b = Math.abs(Math.sin(now / 180)) * 5;
    const up = guideTi < COLS ? -1 : 1;              // top row: the arrow sits below and points up (the tickets are above)
    const tip = up > 0 ? y - 18 - b : y + 18 + b, base = tip - up * 10;
    ctx.fillStyle = '#1d2340';
    ctx.beginPath(); ctx.moveTo(x - 7, base - up); ctx.lineTo(x + 7, base - up); ctx.lineTo(x, tip + up); ctx.fill();
    ctx.fillStyle = '#ffd43b';
    ctx.beginPath(); ctx.moveTo(x - 5, base); ctx.lineTo(x + 5, base); ctx.lineTo(x, tip - up); ctx.fill();
    ctx.strokeStyle = 'rgba(255,212,59,.8)'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    ctx.strokeRect((guideTi % COLS) * TS + 2.5, OY + Math.floor(guideTi / COLS) * TS + 2.5, TS - 5, TS - 5);
    ctx.setLineDash([]);
  }
  function drawCoins(now) {
    for (let j = coins.length - 1; j >= 0; j--) {
      const c = coins[j], t = (now - c.at) / 600;
      if (t < 0) continue;
      if (t >= 1) { coins.splice(j, 1); scorePulse = now; if (!quiet) SND.coin(); continue; }
      const ex = VALPZoom.view(W).x1 - 90, ey = 29, mx = (c.x + ex) / 2, my = Math.min(c.y, ey) - 60;
      const x = (1 - t) * (1 - t) * c.x + 2 * (1 - t) * t * mx + t * t * ex, y = (1 - t) * (1 - t) * c.y + 2 * (1 - t) * t * my + t * t * ey;
      em('🪙', x, y, 12);
    }
  }
  function render(now) {
    if (G && G.mySeat >= 0 && G.seats[G.mySeat]) VALPZoom.follow(cv, G.seats[G.mySeat].x); else VALPZoom.follow(cv, null);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (!G) { ctx.fillStyle = '#2b2f45'; ctx.fillRect(0, 0, cv.width, cv.height); return; }
    paintKitchen(G);
    ctx.drawImage(BG, 0, 0);
    ctx.setTransform(k, 0, 0, k, 0, 0);
    const ids = G.orders.map(o => o.id).join(',');
    if (ids !== lastOrderIds) { const was = lastOrderIds.split(',').map(Number); if (G.orders.some(o => !was.includes(o.id)) && G.phase === 'play' && !quiet) SND.order(); lastOrderIds = ids; }
    // dishes that match a ticket: sparkle, and a little chime the moment one is finished
    const nextReady = new Set(G.orders.map(o => RECIPES[o.r].key));
    if (G.mySeat >= 0) { const h = G.seats[G.mySeat].hold; if (h && nextReady.has(h) && !readySet.has(h) && h !== lastReadyHold && !quiet) { SND.ready(); const p = G.seats[G.mySeat]; fx.text(p.x, p.y - 30, tr('ck.ready'), { color: '#e67700', size: 10, life: 1 }); } lastReadyHold = h && nextReady.has(h) ? h : null; }
    readySet = nextReady;
    if (G.phase === 'play' && !quiet) {
      if (now - sizzleAt > 380 && G.tiles.some(T => T.c === 'S' && T.h && needsCook(T.h))) { sizzleAt = now; SND.sizzle(); }
      const sec = Math.ceil(G.time);
      if (sec !== lastSec) { if (sec <= 10 && sec > 0) { SND.tick(); if (sec === 10) fx.text(W / 2, OY + 110, tr('ck.last10'), { color: '#c92a2a', size: 14, life: 1.4 }); } lastSec = sec; }
    }
    ctx.save();
    fx.camera(ctx, W, H);
    drawStations(G, now);
    drawGuide(G, now);
    G.seats.map((p, i) => ({ p, i })).sort((a, b) => a.p.y - b.p.y).forEach(({ p, i }) => drawCook(G, p, i, now));
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(k, 0, 0, k, 0, 0);
    drawHud(G, now);
    drawCoins(now);
    drawHint(G);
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
  const LVL = [['easy', () => tr('ck.easy')], ['normal', () => tr('ck.normal')], ['hard', () => tr('ck.hard')]];
  const KIT = [['open', () => tr('ck.open')], ['split', () => tr('ck.split')]];
  let soloHelp = 1, soloLevel = 'easy', soloKit = 'open', games = 0, guidePref = null;
  try {
    const s = JSON.parse(localStorage.getItem('valp_cook_opts') || '{}');
    if (s.h >= 0 && s.h <= 3) soloHelp = s.h; if (LEVELS[s.l]) soloLevel = s.l; if (MAPS[s.k]) soloKit = s.k; games = s.n | 0; if (typeof s.g === 'boolean') guidePref = s.g;
  } catch (e) { /* ignore */ }
  const room0 = { level: 'easy', kitchen: 'open', help: 0 };
  const saveOpts = () => { try { localStorage.setItem('valp_cook_opts', JSON.stringify({ h: soloHelp, l: soloLevel, k: soloKit, n: games, g: guidePref })); } catch (e) { /* ignore */ } };
  function paintBook(level) {
    const how = c => { const I = ING[c[0]]; return (c[0] === 'R' ? '🌾' : I.e) + (I.chop && +c[1] >= 1 ? '🔪' : '') + (I.cook && +c[1] >= 2 ? '🔥' : ''); };
    $('book').innerHTML = LEVELS[level].menu.map(r => `<div><b>${RECIPES[r].e}${RECIPES[r].b || ''}</b>${esc(tr('ck.r.' + r))}<br><span class="hint">${RECIPES[r].i.map(how).join(' + ')}</span></div>`).join('');
  }
  function paintOpts() {
    opts($('soloHelp'), HELPS, () => soloHelp, v => { soloHelp = v; saveOpts(); });
    opts($('soloLevel'), LVL, () => soloLevel, v => { soloLevel = v; saveOpts(); paintBook(v); });
    opts($('soloKit'), KIT, () => soloKit, v => { soloKit = v; saveOpts(); });
    opts($('roomLevel'), LVL, () => room0.level, v => { room0.level = v; });
    opts($('roomKit'), KIT, () => room0.kitchen, v => { room0.kitchen = v; });
    opts($('roomHelp'), HELPS.slice(0, 3), () => room0.help, v => { room0.help = v; });
    paintBook(soloLevel);
    const b = getBest();
    $('bestLine').textContent = b ? tr('ck.best', { n: b }) : '';
  }
  paintOpts();
  function paintGuide() { $('guideBtn').textContent = tr(guideOn ? 'ck.guideOn' : 'ck.guideOff'); $('guideBtn').classList.toggle('ghost', !guideOn); }
  $('guideBtn').onclick = () => { guideOn = !guideOn; guidePref = guideOn; saveOpts(); paintGuide(); };

  function enterGame() {
    show(null); $('topbar').hidden = false; $('pad').hidden = !isTouch;
    fx.clear(); walkTo = null; actPressed = false; lastOrderIds = ''; bgKey = ''; born.clear(); coins.length = 0; lastSec = 0; guideTi = -1;
    guideOn = guidePref != null ? guidePref : games < 3; paintGuide();
    VALPTouch.countdown([isTouch ? tr('ck.ready1t') : tr('ck.ready1'), tr('ck.ready2')]);
    trackLobby();
  }
  function startSolo() {
    leaveRoom(true);
    mode = 'solo';
    const seats = [{ n: me.game_name, char: me.character_id, sprite: MY_SPRITE }];
    for (let j = 0; j < soloHelp; j++) seats.push({ n: HELP_NAMES[j], bot: true });
    G = newGame(seats, { level: soloLevel, kitchen: soloKit });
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
    games++; saveOpts();
    SND.end();
    const st = starsFor(g), got = st.filter(v => g.score >= v).length;
    for (let j = 0; j < got * 2; j++) setTimeout(() => fx.sparks(rnd(120, 520), rnd(90, 260), { n: 18, colors: ['#ffd43b', '#ff922b', '#8ce99a', '#ffffff'], speed: 160, life: 0.8 }), j * 180);
    const best = getBest();
    let note = tr('ck.served', { n: g.served });
    if (g.missed) note += ' · ' + tr('ck.missed', { n: g.missed });
    if (got < 3) note += ' · ' + tr('ck.next', { n: st[got] });
    if (g.score > best && g.mySeat >= 0) { try { localStorage.setItem(BEST_KEY, String(g.score)); } catch (e) { /* ignore */ } note += ' · ' + tr('ck.newBest', { n: g.score }); }
    const top = Math.max(...g.seats.map(p => p.served));
    const order = g.seats.map((p, i) => ({ p, i })).sort((a, b) => b.p.served - a.p.served);
    setTimeout(() => {
      $('resultStars').innerHTML = '<b>★</b>'.repeat(got) + '<i>★</i>'.repeat(3 - got);
      $('resultText').textContent = tr('ck.end') + ' ' + tr('ck.coins', { n: g.score }) + ' — ' + tr('ck.s' + got);
      $('resultNote').textContent = note;
      $('resultList').innerHTML = order.map(({ p, i }) => `<li>${p.bot ? '<span style="flex:0;font-size:28px">🐸</span>' : VALP.sprite(spriteOf(p.sprite, p.char), 40, p.n)}<span>${esc(p.n)}${i === g.mySeat ? esc(tr('ck.you')) : ''}${p.bot ? ' <i class="hint">' + esc(tr('ck.bot')) + '</i>' : ''}<br><i class="hint">${esc(tr('ck.servedBy', { n: p.served }))}${p.served === top && top > 0 && g.seats.length > 1 ? ' · ' + esc(tr('ck.mvp')) : ''}</i></span></li>`).join('');
      $('againBtn').hidden = mode === 'guest';
      if (mode === 'guest') $('resultNote').textContent = note + ' — ' + tr('ck.waitHost');
      $('pad').hidden = true;
      show('result');
    }, 1200);
  }
  function toMenu() {
    leaveRoom(true);
    mode = 'menu'; G = null; overShown = false; VALPTouch.stopCountdown();
    show('menu'); $('topbar').hidden = true; $('pad').hidden = true;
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
      const note = x.room ? tr('ck.seatsNote', { n: Math.max(1, x.count || 1) }) : tr(x.busy ? 'ck.playing' : 'ck.looking');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.room ? tr('ck.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(note)}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('ck.join');
        b.disabled = mode !== 'menu' || (x.count || 1) >= MAX_SEATS;
        b.onclick = () => startOnline('guest', x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = tr(rooms ? 'ck.openRooms' : (seen.size ? 'ck.noRooms' : 'ck.nobody'));
  }
  function setupLobby() {
    lobby = sb.channel('cook-lobby', { config: { presence: { key: me.game_name } } });
    lobby.on('presence', { event: 'sync' }, renderLobby)
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('ck.offline');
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
    $('waitList').innerHTML = people.slice(0, MAX_SEATS).map(x =>
      `<li>${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.name)}${x.name === me.game_name ? esc(tr('ck.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(tr('ck.host')) : ''}</i></span></li>`).join('');
    if (mode === 'host') trackLobby();
    else if (mode === 'guest') {
      if (sawHost && !people.some(x => x.name === hostName)) backToMenu(tr('ck.closed'));
      else if (sawHost) $('waitText').textContent = tr('ck.inRoom', { name: hostName });
    }
  }
  function backToMenu(msg) { toMenu(); if (msg) $('lobbyHint').textContent = msg; }
  function lostHost(msg) {
    if (!G) return;
    leaveRoom(false);
    G.phase = 'over'; overShown = true;
    $('resultStars').innerHTML = '';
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
    $('waitText').textContent = role === 'host' ? tr('ck.opened') : tr('ck.joining', { name: host });
    paintOpts();
    show('wait');
    room = sb.channel('cook-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    net = VALPNet.attach(r, { me: me.game_name, host: hostName });
    // guest side
    net.on('setup', v => {
      if (r !== room || mode !== 'guest' || !v || !Array.isArray(v.seats)) return;
      if (G && G.gid === v.gid) return;
      if (!v.seats.some(s => !s.b && s.n === me.game_name)) { backToMenu(tr('ck.full')); return; }
      started = true; clearTimeout(connectTimer);
      G = newGame(v.seats.map(s => ({ n: s.n, bot: s.b, char: s.c, sprite: s.sp })), { level: v.lvl, kitchen: v.kit, gid: v.gid });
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
      p.net = { x: +m.x || 0, y: +m.y || 0, vx: clamp(+m.vx || 0, -SPEED * 1.4, SPEED * 1.4), vy: clamp(+m.vy || 0, -SPEED * 1.4, SPEED * 1.4), f: clamp(m.f | 0, 0, 3), at: performance.now() };
    });
    net.on('act', (m, from) => {
      if (r !== room || mode !== 'host' || !G || !m || G.phase !== 'play') return;
      const i = G.seats.findIndex(s => !s.bot && s.n === from); if (i < 0) return;
      const p = G.seats[i], ti = m.ti | 0;
      if (ti < 0 || ti >= G.tiles.length) return;
      if (Math.hypot((+m.x || 0) - p.x, (+m.y || 0) - p.y) < 60 && !blocked(G, +m.x || 0, +m.y || 0)) { p.x = +m.x; p.y = +m.y; }
      if (distTo(p, ti) > REACH + 14) return;
      p.face = clamp(m.f | 0, 0, 3);
      act(G, i, ti);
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
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('ck.cantConnect'));
      });
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (!started && mode === 'guest' && !sawHost) backToMenu(tr('ck.cantJoin')); }, 12000);
  }
  let lastAsk = 0;
  function askSetup() { const t = performance.now(); if (t - lastAsk > 1000) { lastAsk = t; sendNet('hi', {}, true); } }
  let gidN = 0;
  function sendSetup(to) {
    if (!G) return;
    sendNet('setup', { gid: G.gid, lvl: G.level, kit: G.kitchen, seats: G.seats.map(s => ({ n: s.n, b: s.bot ? 1 : 0, c: s.char, sp: s.sprite })) }, true, to);
  }
  function hostBegin() {
    if (started || mode !== 'host' || !room) return;
    started = true; clearTimeout(connectTimer);
    let people = roomPeople();
    if (!people.some(p => p.name === me.game_name)) people.unshift({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE });
    people = people.slice(0, MAX_SEATS);
    const seats = people.map(p => ({ n: p.name, char: p.char || null, sprite: p.sprite || spriteOf(null, p.char) }));
    for (let j = 0; j < room0.help && seats.length < MAX_SEATS; j++) seats.push({ n: HELP_NAMES[j], bot: true });
    G = newGame(seats, { level: room0.level, kitchen: room0.kitchen, gid: Date.now() % 1e9 + (++gidN) });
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
    if (mode === 'guest') { if (name === hostName && G && G.phase !== 'over') lostHost(tr('ck.hostLeft')); else if (name === hostName && !G) backToMenu(tr('ck.closed')); return; }
    if (mode !== 'host' || !G) return;
    // a person who leaves becomes a frog chef, so the others are not left alone
    const p = G.seats.find(s => !s.bot && s.n === name);
    if (p && p.n !== me.game_name) { p.bot = true; p.ai = { ti: -1, path: null, think: 0.5, age: 0, want: null }; p.net = null; p.busy = -1; G.dirty = true; }
  }
  addEventListener('beforeunload', () => { if (room) room.send({ type: 'broadcast', event: 'bye', payload: { n: me.game_name } }); });

  // ---------- main loop ----------
  const STEP = 1 / 60;
  let acc = 0, last = performance.now(), snapAt = 0, meSentAt = 0, meKey = '', meX = 0, meY = 0;
  function netTick(now) {
    if (!net || !G || !room) return;
    if (mode === 'host') {
      const to = G.seats.filter((s, i) => !s.bot && i !== G.mySeat).map(s => s.n);
      if (!to.length || G.phase === 'over') return;
      const direct = to.every(n => net.isDirect(n));
      const gap = direct ? 125 : 330;               // 8/s direct, 3/s through Supabase
      const soon = direct ? 70 : 200;               // something changed: send sooner (at most ~5/s through Supabase)
      if (now - snapAt >= gap || (G.dirty && now - snapAt >= soon)) { snapAt = now; G.dirty = false; net.send('snap', packSnap(G), to, { fast: true }); }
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
    fx.update(realDt);
    render(now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  VALPLang.onChange(() => { paintOpts(); if (mode === 'menu') renderLobby(); });
  if (!TEST || params.get('online')) setupLobby(); else $('lobbyHint').textContent = '';
  window.__cookDbg = () => ({ mode, started, phase: G && G.phase, time: G && Math.round(G.time), score: G && G.score, served: G && G.served,
    missed: G && G.missed, mySeat: G && G.mySeat, orders: G && G.orders.map(o => o.r),
    seats: G && G.seats.map(s => ({ n: s.n, bot: s.bot, x: Math.round(s.x), y: Math.round(s.y), hold: s.hold, served: s.served })), net: net && net.status() });
  if (TEST) {
    window.__cookG = () => G;
    window.__cookAct = ti => { if (G) doAct(G, ti); };
    window.__cookGuide = () => guideTi;
    window.__cookWalk = () => walkTo && { path: walkTo.path.slice(), ti: walkTo.ti, stuck: walkTo.stuck };
    // balance check: whole games with frog chefs only (my seat played by the frog brain), fast, no drawing
    window.__cookSim = (level, kitchen, cooks, runs = 4) => {
      const out = [];
      const saved = { G, mode }; quiet = true; autoMe = true;
      for (let r = 0; r < runs; r++) {
        const seats = [{ n: me.game_name, char: me.character_id, sprite: MY_SPRITE }];
        for (let j = 1; j < cooks; j++) seats.push({ n: 'F' + j, bot: true });
        const g = newGame(seats, { level, kitchen }); mode = 'solo'; G = g; overShown = false;
        let t = 0;
        while (g.phase !== 'over' && t < 400) { hostStep(g, STEP); t += STEP; if ((t * 60 | 0) % 600 === 0) fx.clear(); }
        out.push({ score: g.score, served: g.served, missed: g.missed, stars: starsFor(g).filter(v => g.score >= v).length, need: starsFor(g) });
      }
      G = saved.G; mode = saved.mode; quiet = false; autoMe = false; overShown = false; fx.clear();
      return out;
    };
  }
  if (params.get('autostart')) { soloHelp = +params.get('autostart') || 0; if (params.get('kit')) soloKit = params.get('kit'); if (params.get('lvl')) soloLevel = params.get('lvl'); startSolo(); }
  if (params.get('auto')) autoMe = true;
})();
