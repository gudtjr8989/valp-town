// VALP Town - inside a home: one room with a bed and a desk, and slots where the owner puts things.
//   HomeRoom.open({ owner, ownerSprite, me, mySprite, ownerOnline, onClose })
//   The owner can decorate (saved with save_my_home_items) and choose who may visit (set_my_home_access).
//   Who may come in is checked by the server (get_home).
// English / 한국어 texts of the room (js/lang.js)
VALPLang.add({
  en: {
    'room.feedback': '💬 Feedback', 'room.leave': 'Leave', 'room.doneDeco': '✔ Done decorating', 'room.deco': '🛋️ Decorate',
    'room.access': '🔑 Who can visit', 'room.tapBox': 'Tap a yellow box to put something there.', 'room.empty': 'Empty',
    'room.saving': 'Saving...', 'room.saved': 'Saved ✓', 'room.cantSave': 'Could not save: {err}',
    'room.whoTitle': 'Who can visit your home?', 'room.anyone': 'Anyone (members and guests)', 'room.onlyList': 'Only the people on my list',
    'room.listLabel': 'My list: one in-game name per line (up to 30)', 'room.save': 'Save',
    'room.opening': 'Opening the door...', 'room.cantOpen': 'Could not open this home: {err}',
    'room.locked': '🔒 {name} only lets in people on their list.',
    'room.welcome': 'Welcome home! Use Decorate to put things in your room. ',
    'room.sleeping1': '{names} is sleeping. Shh... ', 'room.sleeping2': '{names} are sleeping. Shh... ', 'room.visiting': 'You are visiting {names}. ',
    'room.walk': 'Walk: WASD / arrows or tap the floor. Leave through the door.',
    'room.item.lamp': 'Desk lamp', 'room.item.cactus': 'Cactus', 'room.item.books': 'Stack of books', 'room.item.clock': 'Alarm clock',
    'room.item.fishbowl': 'Fish bowl', 'room.item.trophy': 'Trophy', 'room.item.teddy': 'Teddy bear', 'room.item.painting': 'Painting',
    'room.item.poster': 'Poster', 'room.item.flag': 'VALP flag', 'room.item.plant': 'Big plant', 'room.item.guitar': 'Guitar',
    'room.item.chest': 'Treasure chest', 'room.item.rug_red': 'Red rug', 'room.item.rug_blue': 'Blue rug', 'room.item.rug_round': 'Round rug',
    'room.slot.0': 'Desk (left)', 'room.slot.1': 'Desk (right)', 'room.slot.2': 'Shelf (left)', 'room.slot.3': 'Shelf (right)',
    'room.slot.4': 'Wall above the bed', 'room.slot.5': 'Wall by the window', 'room.slot.6': 'Floor (left)', 'room.slot.7': 'Floor (right)', 'room.slot.8': 'Rug'
  },
  ko: {
    'room.feedback': '💬 의견', 'room.leave': '나가기', 'room.doneDeco': '✔ 꾸미기 끝', 'room.deco': '🛋️ 꾸미기',
    'room.access': '🔑 방문 허용', 'room.tapBox': '노란 상자를 눌러 물건을 놓아 보세요.', 'room.empty': '비우기',
    'room.saving': '저장 중...', 'room.saved': '저장했어요 ✓', 'room.cantSave': '저장하지 못했어요: {err}',
    'room.whoTitle': '누가 우리 집에 올 수 있나요?', 'room.anyone': '누구나 (멤버와 손님)', 'room.onlyList': '내 목록에 있는 사람만',
    'room.listLabel': '내 목록: 한 줄에 게임 닉네임 하나 (최대 30명)', 'room.save': '저장',
    'room.opening': '문을 여는 중...', 'room.cantOpen': '이 집을 열지 못했어요: {err}',
    'room.locked': '🔒 {name}님은 목록에 있는 사람만 들여보내요.',
    'room.welcome': '어서 와요! 꾸미기로 방에 물건을 놓아 보세요. ',
    'room.sleeping1': '{names}님이 자고 있어요. 쉿... ', 'room.sleeping2': '{names}님이 자고 있어요. 쉿... ', 'room.visiting': '{names}님 집에 놀러 왔어요. ',
    'room.walk': '걷기: WASD / 방향키 또는 바닥을 눌러요. 문으로 나가요.',
    'room.item.lamp': '책상 스탠드', 'room.item.cactus': '선인장', 'room.item.books': '책 더미', 'room.item.clock': '자명종',
    'room.item.fishbowl': '어항', 'room.item.trophy': '트로피', 'room.item.teddy': '곰 인형', 'room.item.painting': '그림',
    'room.item.poster': '포스터', 'room.item.flag': 'VALP 깃발', 'room.item.plant': '큰 화분', 'room.item.guitar': '기타',
    'room.item.chest': '보물 상자', 'room.item.rug_red': '빨간 러그', 'room.item.rug_blue': '파란 러그', 'room.item.rug_round': '둥근 러그',
    'room.slot.0': '책상 (왼쪽)', 'room.slot.1': '책상 (오른쪽)', 'room.slot.2': '선반 (왼쪽)', 'room.slot.3': '선반 (오른쪽)',
    'room.slot.4': '침대 위 벽', 'room.slot.5': '창문 옆 벽', 'room.slot.6': '바닥 (왼쪽)', 'room.slot.7': '바닥 (오른쪽)', 'room.slot.8': '러그'
  }
});
// free placement (drag furniture anywhere; needs supabase/home_items.sql)
VALPLang.add({
  en: { 'room.freeHint': 'Pick something below to add it, then drag it where you like.', 'room.flip': '↔ Flip', 'room.remove': '🗑 Remove',
    'room.count': '{n}/{max} things', 'room.full': 'Your room is full ({max} things). Remove something first.',
    'room.tab.all': 'All', 'room.tab.floor': 'Furniture', 'room.tab.small': 'Small things', 'room.tab.wall': 'Wall', 'room.tab.rug': 'Rugs',
    'room.updated': '{name} just redecorated!' },
  ko: { 'room.freeHint': '아래에서 물건을 고르면 방에 나와요. 끌어서 원하는 곳에 놓아요.', 'room.flip': '↔ 뒤집기', 'room.remove': '🗑 치우기',
    'room.count': '{n}/{max}개', 'room.full': '방이 꽉 찼어요 ({max}개). 하나를 먼저 치워 주세요.',
    'room.tab.all': '전체', 'room.tab.floor': '가구', 'room.tab.small': '소품', 'room.tab.wall': '벽', 'room.tab.rug': '러그',
    'room.updated': '{name}님이 방을 새로 꾸몄어요!' },
  vi: { 'room.freeHint': 'Chọn một món bên dưới để thêm vào, rồi kéo nó đến chỗ bạn thích.', 'room.flip': '↔ Lật', 'room.remove': '🗑 Cất đi',
    'room.count': '{n}/{max} món', 'room.full': 'Phòng đã đầy ({max} món). Hãy cất bớt một món trước.',
    'room.tab.all': 'Tất cả', 'room.tab.floor': 'Nội thất', 'room.tab.small': 'Đồ nhỏ', 'room.tab.wall': 'Tường', 'room.tab.rug': 'Thảm',
    'room.updated': '{name} vừa trang trí lại phòng!' }
});
// 2026-12-20 polish: easier placing (tap to put, nudge arrows, undo, copy, clear), visits (👣 footprints, ❤️ likes,
//   ✉️ letter, 🏠 next home), 📬 new letters in my home. Footprints/likes need supabase/home_visits.sql (hidden until then).
VALPLang.add({
  en: { 'room.tapPut': 'Tap where it should go (or drag it).', 'room.undo': '↶ Undo', 'room.copy': '⧉ Copy', 'room.clear': '🧹 Clear all',
    'room.clearAsk': 'Tap again to clear the room', 'room.cleared': 'Room cleared. ↶ Undo brings it back.', 'room.nudge': 'Move a little',
    'room.like': '❤️ Like', 'room.liked': '❤️ Liked', 'room.likes': '❤️ {n}', 'room.likeGuest': 'Log in to give a ❤️.',
    'room.write': '✉️ Write to {name}', 'room.next': '🏠 Next home ▶', 'room.mail': '📬 {n} new letter(s)!',
    'room.visToday': '👣 Visitors today: {names}', 'room.visNone': '👣 No visitors yet today.', 'room.visWeek': '{n} this week',
    'room.visNote': '👣 Visiting leaves a footprint the owner can see.' },
  ko: { 'room.tapPut': '놓고 싶은 곳을 누르세요 (끌어도 돼요).', 'room.undo': '↶ 되돌리기', 'room.copy': '⧉ 복사', 'room.clear': '🧹 모두 치우기',
    'room.clearAsk': '한 번 더 누르면 방을 비워요', 'room.cleared': '방을 비웠어요. ↶ 되돌리기로 돌아와요.', 'room.nudge': '조금씩 옮기기',
    'room.like': '❤️ 좋아요', 'room.liked': '❤️ 좋아요 했어요', 'room.likes': '❤️ {n}', 'room.likeGuest': '로그인하면 ❤️를 줄 수 있어요.',
    'room.write': '✉️ {name}에게 편지', 'room.next': '🏠 다음 집 ▶', 'room.mail': '📬 새 편지 {n}통!',
    'room.visToday': '👣 오늘 놀러 온 사람: {names}', 'room.visNone': '👣 오늘은 아직 손님이 없어요.', 'room.visWeek': '이번 주 {n}명',
    'room.visNote': '👣 놀러 오면 집주인이 볼 수 있는 발자국이 남아요.' },
  vi: { 'room.tapPut': 'Chạm vào chỗ muốn đặt (hoặc kéo nó).', 'room.undo': '↶ Hoàn tác', 'room.copy': '⧉ Sao chép', 'room.clear': '🧹 Dọn hết',
    'room.clearAsk': 'Chạm lần nữa để dọn trống phòng', 'room.cleared': 'Đã dọn phòng. ↶ Hoàn tác để lấy lại.', 'room.nudge': 'Dịch từng chút',
    'room.like': '❤️ Thích', 'room.liked': '❤️ Đã thích', 'room.likes': '❤️ {n}', 'room.likeGuest': 'Đăng nhập để tặng ❤️.',
    'room.write': '✉️ Viết cho {name}', 'room.next': '🏠 Nhà tiếp ▶', 'room.mail': '📬 {n} thư mới!',
    'room.visToday': '👣 Khách hôm nay: {names}', 'room.visNone': '👣 Hôm nay chưa có khách.', 'room.visWeek': '{n} tuần này',
    'room.visNote': '👣 Ghé thăm sẽ để lại dấu chân mà chủ nhà thấy được.' }
});
window.HomeRoom = (() => {
  const W = 200, H = 140, F = 32;                 // room size in pixels (scaled up), sprite frame size
  const { esc, rpc } = VALP;
  const tr = (key, vars) => VALPLang.t(key, vars);

  // ---------- things you can put in a home (all drawn in code) ----------
  //   kinds: which slots they fit.  small = desk or shelf, wall, floor, rug = the rug spot
  //   draw(R, x, y): small/floor/teddy -> x,y = bottom centre; wall/rug -> x,y = centre
  const ITEMS = {
    lamp: { name: 'Desk lamp', kinds: ['small'], draw(R, x, y) {
      R(x - 4, y - 2, 8, 2, '#5a3a22'); R(x - 1, y - 10, 2, 8, '#3a2a20');
      R(x - 6, y - 16, 12, 6, '#1d2340'); R(x - 5, y - 15, 10, 4, '#ffd166'); R(x - 3, y - 15, 6, 1, '#fff2c0'); } },
    cactus: { name: 'Cactus', kinds: ['small'], draw(R, x, y) {
      R(x - 4, y - 5, 8, 5, '#1d2340'); R(x - 3, y - 4, 6, 4, '#c46d3a');
      R(x - 2, y - 13, 4, 8, '#2f7d3a'); R(x - 1, y - 13, 1, 7, '#5cbf5a');
      R(x - 5, y - 10, 3, 2, '#2f7d3a'); R(x - 5, y - 13, 2, 3, '#2f7d3a'); R(x + 2, y - 9, 3, 2, '#2f7d3a'); R(x + 3, y - 12, 2, 3, '#2f7d3a');
      R(x, y - 14, 1, 1, '#ff9eb8'); } },
    books: { name: 'Stack of books', kinds: ['small', 'floor'], draw(R, x, y) {
      R(x - 7, y - 3, 14, 3, '#c0392b'); R(x - 6, y - 6, 12, 3, '#2e86de'); R(x - 7, y - 9, 13, 3, '#3f9f5a');
      R(x - 6, y - 2, 12, 1, '#f7f2ea'); R(x - 5, y - 5, 10, 1, '#f7f2ea'); R(x - 6, y - 8, 11, 1, '#f7f2ea'); } },
    clock: { name: 'Alarm clock', kinds: ['small'], draw(R, x, y) {
      R(x - 5, y - 11, 10, 11, '#1d2340'); R(x - 4, y - 10, 8, 9, '#f7f2ea');
      R(x, y - 8, 1, 4, '#1d2340'); R(x, y - 5, 3, 1, '#1d2340');
      R(x - 6, y - 12, 3, 2, '#e84a6a'); R(x + 3, y - 12, 3, 2, '#e84a6a'); } },
    fishbowl: { name: 'Fish bowl', kinds: ['small'], draw(R, x, y) {
      R(x - 6, y - 9, 12, 9, '#1d2340'); R(x - 5, y - 8, 10, 7, '#8fd3ff'); R(x - 5, y - 8, 10, 1, '#d8f2ff');
      R(x - 2, y - 5, 3, 2, '#ff8c3a'); R(x + 1, y - 6, 1, 4, '#ff8c3a'); R(x - 4, y - 2, 8, 1, '#d9c28f'); } },
    trophy: { name: 'Trophy', kinds: ['small'], draw(R, x, y) {
      R(x - 4, y - 2, 8, 2, '#6b4a2f'); R(x - 1, y - 5, 2, 3, '#e0a92a');
      R(x - 5, y - 12, 10, 7, '#ffd166'); R(x - 7, y - 11, 2, 4, '#e0a92a'); R(x + 5, y - 11, 2, 4, '#e0a92a'); R(x - 3, y - 11, 2, 4, '#fff2c0'); } },
    teddy: { name: 'Teddy bear', kinds: ['small', 'floor'], draw(R, x, y) {
      R(x - 5, y - 7, 10, 7, '#a0703f'); R(x - 4, y - 13, 8, 6, '#a0703f');
      R(x - 5, y - 14, 3, 3, '#a0703f'); R(x + 2, y - 14, 3, 3, '#a0703f');
      R(x - 1, y - 10, 3, 2, '#e8c89a'); R(x - 2, y - 11, 1, 1, '#1d2340'); R(x + 2, y - 11, 1, 1, '#1d2340');
      R(x - 2, y - 5, 4, 4, '#d9b38c'); R(x - 3, y - 7, 6, 1, '#e84a6a'); } },
    painting: { name: 'Painting', kinds: ['wall'], draw(R, x, y) {
      R(x - 11, y - 8, 22, 16, '#6b4a2f'); R(x - 9, y - 6, 18, 12, '#8fd3ff');
      R(x - 9, y + 1, 18, 5, '#5f9a4c'); R(x - 5, y - 1, 8, 2, '#4f8540'); R(x + 3, y - 4, 3, 3, '#ffd166'); } },
    poster: { name: 'Poster', kinds: ['wall'], draw(R, x, y) {
      R(x - 8, y - 10, 16, 20, '#1d2340'); R(x - 7, y - 9, 14, 18, '#ff9ec0');
      R(x - 5, y - 7, 10, 2, '#ffffff'); R(x - 4, y - 2, 8, 7, '#7a5cc0'); R(x - 2, y, 4, 3, '#ffd166'); } },
    flag: { name: 'VALP flag', kinds: ['wall'], draw(R, x, y) {
      R(x - 11, y - 9, 1, 18, '#5a3a22'); R(x - 10, y - 9, 20, 12, '#2e86de'); R(x - 10, y - 9, 20, 1, '#7cc4ff');
      R(x - 3, y - 6, 6, 6, '#ffd166'); R(x - 1, y - 4, 2, 2, '#2e86de'); } },
    plant: { name: 'Big plant', kinds: ['floor'], draw(R, x, y) {
      R(x - 6, y - 8, 12, 8, '#1d2340'); R(x - 5, y - 7, 10, 7, '#c46d3a'); R(x - 5, y - 7, 10, 1, '#e08a55');
      R(x - 9, y - 19, 6, 11, '#2f7d3a'); R(x - 2, y - 25, 5, 17, '#3f9f5a'); R(x + 3, y - 19, 6, 11, '#2f7d3a');
      R(x - 1, y - 23, 1, 10, '#6ccb6a'); R(x - 8, y - 17, 1, 6, '#4fae4a'); R(x + 7, y - 17, 1, 6, '#4fae4a'); } },
    guitar: { name: 'Guitar', kinds: ['floor'], draw(R, x, y) {
      R(x - 5, y - 11, 10, 11, '#c46d3a'); R(x - 4, y - 15, 8, 4, '#c46d3a'); R(x - 4, y - 11, 8, 1, '#a0522d');
      R(x - 1, y - 8, 2, 2, '#3a2a20'); R(x - 1, y - 26, 2, 12, '#5a3a22'); R(x - 2, y - 28, 4, 3, '#3a2a20'); } },
    chest: { name: 'Treasure chest', kinds: ['floor'], draw(R, x, y) {
      R(x - 10, y - 13, 20, 13, '#1d2340'); R(x - 9, y - 12, 18, 11, '#8e5a2e'); R(x - 9, y - 12, 18, 4, '#a0703f');
      R(x - 9, y - 8, 18, 1, '#5a3a22'); R(x - 1, y - 9, 3, 3, '#ffd166'); } },
    rug_red: { name: 'Red rug', kinds: ['rug'], draw(R, x, y) {
      R(x - 24, y - 7, 48, 14, '#b03a2e'); R(x - 22, y - 5, 44, 10, '#e8a33d'); R(x - 20, y - 3, 40, 6, '#b03a2e');
      for (let i = -18; i < 18; i += 6) R(x + i, y - 1, 3, 2, '#ffd166'); } },
    rug_blue: { name: 'Blue rug', kinds: ['rug'], draw(R, x, y) {
      R(x - 24, y - 7, 48, 14, '#2f4878'); R(x - 22, y - 5, 44, 10, '#5a8fd6');
      for (let i = -20; i < 20; i += 8) R(x + i, y - 5, 4, 10, '#7cc4ff'); } },
    rug_round: { name: 'Round rug', kinds: ['rug'], draw(R, x, y) {
      const rows = [16, 22, 24, 24, 24, 22, 16];
      rows.forEach((hw, i) => { R(x - hw, y - 7 + i * 2, hw * 2, 2, '#c9a0ff'); R(x - hw + 4, y - 7 + i * 2, hw * 2 - 8, 2, i % 2 ? '#e2ccff' : '#c9a0ff'); }); } }
  };
  // furniture pictures made with PixelLab (images/home/<id>.png). x,y of an item = bottom centre (floor/small) or centre (wall/rug).
  //   { id, kind: 'floor' | 'small' | 'wall' | 'rug', w, h (size in room pixels), en, ko, vi }
  const ART = [   // made with PixelLab 2026-12-20 (art/pixellab/home in the backup repo)
    { id: 'sofa', kind: 'floor', w: 54, h: 26, en: 'Sofa', ko: '소파', vi: 'Ghế sofa' },
    { id: 'armchair', kind: 'floor', w: 25, h: 29, en: 'Armchair', ko: '안락의자', vi: 'Ghế bành' },
    { id: 'beanbag', kind: 'floor', w: 25, h: 28, en: 'Bean bag', ko: '빈백', vi: 'Ghế lười' },
    { id: 'round_table', kind: 'floor', w: 20, h: 25, en: 'Round table', ko: '둥근 탁자', vi: 'Bàn tròn' },
    { id: 'low_table', kind: 'floor', w: 38, h: 27, en: 'Tea table', ko: '찻상', vi: 'Bàn trà' },
    { id: 'chair', kind: 'floor', w: 19, h: 31, en: 'Chair', ko: '의자', vi: 'Ghế' },
    { id: 'bookshelf', kind: 'floor', w: 26, h: 48, en: 'Bookshelf', ko: '책장', vi: 'Kệ sách' },
    { id: 'wardrobe', kind: 'floor', w: 36, h: 57, en: 'Wardrobe', ko: '옷장', vi: 'Tủ quần áo' },
    { id: 'tv_stand', kind: 'floor', w: 37, h: 42, en: 'TV', ko: 'TV', vi: 'TV' },
    { id: 'piano', kind: 'floor', w: 40, h: 34, en: 'Piano', ko: '피아노', vi: 'Đàn piano' },
    { id: 'floor_lamp', kind: 'floor', w: 19, h: 52, en: 'Floor lamp', ko: '스탠드 조명', vi: 'Đèn cây' },
    { id: 'aquarium', kind: 'floor', w: 36, h: 32, en: 'Aquarium', ko: '수족관', vi: 'Bể cá' },
    { id: 'palm', kind: 'floor', w: 29, h: 48, en: 'Palm plant', ko: '야자 화분', vi: 'Chậu cọ' },
    { id: 'xmas_tree', kind: 'floor', w: 28, h: 51, en: 'Christmas tree', ko: '크리스마스 트리', vi: 'Cây thông Noel' },
    { id: 'fireplace', kind: 'floor', w: 40, h: 37, en: 'Fireplace', ko: '벽난로', vi: 'Lò sưởi' },
    { id: 'gifts', kind: 'small', w: 29, h: 26, en: 'Presents', ko: '선물 더미', vi: 'Quà tặng' },
    { id: 'snowman', kind: 'small', w: 22, h: 28, en: 'Snowman doll', ko: '눈사람 인형', vi: 'Búp bê người tuyết' },
    { id: 'frog_doll', kind: 'small', w: 14, h: 18, en: 'Frog doll', ko: '개구리 인형', vi: 'Búp bê ếch' },
    { id: 'mirror', kind: 'wall', w: 26, h: 32, en: 'Mirror', ko: '거울', vi: 'Gương' },
    { id: 'wall_clock', kind: 'wall', w: 24, h: 25, en: 'Wall clock', ko: '벽시계', vi: 'Đồng hồ treo' },
    { id: 'wall_shelf', kind: 'wall', w: 35, h: 23, en: 'Wall shelf', ko: '벽 선반', vi: 'Kệ treo' },
    { id: 'frog_poster', kind: 'wall', w: 24, h: 31, en: 'Frog poster', ko: '개구리 포스터', vi: 'Tranh ếch' },
    { id: 'string_lights', kind: 'wall', w: 54, h: 19, en: 'String lights', ko: '꼬마전구', vi: 'Dây đèn' },
    { id: 'rug_oval', kind: 'rug', w: 60, h: 34, en: 'Oval rug', ko: '타원 러그', vi: 'Thảm bầu dục' },
    { id: 'rug_stripe', kind: 'rug', w: 64, h: 34, en: 'Striped rug', ko: '줄무늬 러그', vi: 'Thảm sọc' }
  ];
  // speed: the 25 furniture pictures are not needed until a home is opened, so they wait until the town has
  // finished loading (or a home opens first), instead of slowing down the town map download.
  let artAsked = false;
  const loadArt = () => { if (artAsked) return; artAsked = true; for (const a of ART) ITEMS[a.id].img.src = 'images/home/' + a.id + '.png?v=1'; };
  if (document.readyState === 'complete') setTimeout(loadArt, 3000); else addEventListener('load', () => setTimeout(loadArt, 3000), { once: true });
  for (const a of ART) {
    const img = new Image();
    img.onload = () => { if (st) draw(); };
    ITEMS[a.id] = { name: a.en, kinds: [a.kind], img, w: a.w, h: a.h, art: a, draw(R, x, y) {
      if (!img.complete || !img.naturalWidth) return;
      const top = a.kind === 'wall' || a.kind === 'rug' ? y - a.h / 2 : y - a.h;
      ctx.drawImage(img, Math.round(x - a.w / 2), Math.round(top), a.w, a.h);
    } };
  }
  const itemName = id => { const a = ITEMS[id] && ITEMS[id].art; return a ? VALPLang.pick({ en: a.en, ko: a.ko, vi: a.vi }) : tr('room.item.' + id); };
  // ---------- free placement ----------
  const MAX_THINGS = 40;
  // how an item behaves: rug (flat, under everything), wall (hangs), floor (big furniture you bump into), small (sits anywhere, also on the desk, bed or shelf)
  const kindOf = id => { const k = ITEMS[id].kinds; return k.includes('rug') ? 'rug' : k.includes('wall') ? 'wall' : (k.includes('floor') && !k.includes('small')) ? 'floor' : 'small'; };
  const boxes = {};
  function itemBox(id) {                           // [x1, y1, x2, y2] around the item, relative to its x,y
    if (boxes[id]) return boxes[id];
    const it = ITEMS[id];
    if (it.art) { const w = it.w / 2, k = kindOf(id); return (boxes[id] = k === 'wall' || k === 'rug' ? [-w, -it.h / 2, w, it.h / 2] : [-w, -it.h, w, 0]); }
    const b = [1e9, 1e9, -1e9, -1e9];
    it.draw((x, y, w, h) => { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x + w); b[3] = Math.max(b[3], y + h); }, 0, 0);
    return (boxes[id] = b);
  }
  // things a small item can stand on: drawn just after that furniture
  const SURFACES = [
    { x1: 136, x2: 192, y1: 24, y2: 38, snap: 31, z: -1 },        // wall shelf (drawn with the wall)
    { x1: 134, x2: 194, y1: 64, y2: 78, snap: 70, z: 102.5 },     // desk
    { x1: 10, x2: 60, y1: 62, y2: 104, snap: null, z: 111.5 }     // bed
  ];
  const surfaceAt = (x, y) => SURFACES.find(s => x >= s.x1 && x <= s.x2 && y >= s.y1 && y <= s.y2);
  const DOOR_BOX = [80, 118, 120, 141];
  // keep a thing inside the part of the room it belongs to (and big furniture off the door mat)
  function placeThing(t) {
    const k = kindOf(t.i), b = itemBox(t.i);
    t.x = Math.round(Math.max(2 - b[0], Math.min(W - 2 - b[2], t.x)));
    if (k === 'wall') t.y = Math.max(2 - b[1], Math.min(57 - b[3], t.y));
    else if (k === 'rug') t.y = Math.max(66 - b[1], Math.min(H - 2 - b[3], t.y));
    else {
      const s = k === 'small' && surfaceAt(t.x, t.y);
      if (s && s.snap != null) t.y = s.snap;
      else if (!s) t.y = Math.max(68, Math.min(H - 3, t.y));
      if (k === 'floor' && t.x + b[2] > DOOR_BOX[0] && t.x + b[0] < DOOR_BOX[2] && t.y > DOOR_BOX[1]) t.y = DOOR_BOX[1];
    }
    t.y = Math.round(t.y);
    return t;
  }
  function cleanLayout(list) {
    const out = [];
    for (const t of Array.isArray(list) ? list : []) {
      if (!t || !ITEMS[t.i] || !Number.isFinite(+t.x) || !Number.isFinite(+t.y) || out.length >= MAX_THINGS) continue;
      out.push(placeThing({ i: t.i, x: +t.x, y: +t.y, f: t.f ? 1 : 0 }));
    }
    return out;
  }
  // an old slot-decorated home (before free placement) turned into free things
  const fromSlots = items => Object.keys(items).map(k => ({ i: items[k], x: SLOTS[k].x, y: SLOTS[k].y, f: 0 }));
  function drawThing(t) {
    const it = ITEMS[t.i]; if (!it) return;
    if (!t.f) return it.draw(R, t.x, t.y);
    ctx.save(); ctx.translate(t.x * 2, 0); ctx.scale(-1, 1); it.draw(R, t.x, t.y); ctx.restore();
  }
  // depth used to sort: things further down the floor are drawn later (in front)
  function thingZ(t) {
    const k = kindOf(t.i);
    if (k === 'small') { const s = surfaceAt(t.x, t.y); if (s) return s.z; }
    return t.y;
  }

  // places in the room (index = slot number saved in the database)
  const SLOTS = [
    { x: 150, y: 70, kind: 'small', name: 'Desk (left)' }, { x: 176, y: 70, kind: 'small', name: 'Desk (right)' },
    { x: 150, y: 31, kind: 'small', name: 'Shelf (left)' }, { x: 178, y: 31, kind: 'small', name: 'Shelf (right)' },
    { x: 34, y: 24, kind: 'wall', name: 'Wall above the bed' }, { x: 122, y: 24, kind: 'wall', name: 'Wall by the window' },
    { x: 74, y: 104, kind: 'floor', name: 'Floor (left)' }, { x: 128, y: 104, kind: 'floor', name: 'Floor (right)' },
    { x: 100, y: 120, kind: 'rug', name: 'Rug' }
  ];
  function slotBox(s) {                            // clickable area of a slot
    if (s.kind === 'wall') return [s.x - 12, s.y - 11, 24, 22];
    if (s.kind === 'rug') return [s.x - 25, s.y - 8, 50, 16];
    if (s.kind === 'floor') return [s.x - 11, s.y - 28, 22, 28];
    return [s.x - 9, s.y - 18, 18, 18];
  }

  // ---------- page parts (made once) ----------
  const css = document.createElement('style');
  css.textContent = `
    #room .box { width: auto; max-width: 96vw; }
    #roomCv { display: block; margin: 8px auto; image-rendering: pixelated; border: 4px solid var(--line); background: #1b1f2a; cursor: default; }
    #roomCv.edit { cursor: pointer; }
    #roomTools { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
    #roomSide { margin-top: 10px; }
    #roomSide .picks { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 6px; }
    #roomSide .pick { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 6px 4px; font-size: 12px; }
    #roomSide .pick canvas { width: 48px; height: 48px; image-rendering: pixelated; }
    #roomSide .pick.on { outline: 3px solid var(--gold); }
    #roomMsg { min-height: 1.2em; text-align: center; }
    #roomCv.edit { touch-action: none; }
    #roomSide .selbar, #roomSide .tabs { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; justify-content: center; margin-bottom: 6px; }
    #roomSide .picks { max-height: 34vh; overflow-y: auto; }
    #roomSide .nudge { display: inline-flex; gap: 3px; }
    #roomSide .nudge button { min-width: 34px; padding: 4px 6px; }
    #roomInfo { text-align: center; margin: 6px 0 0; min-height: 0; }
    #roomInfo:empty { display: none; }`;
  document.head.appendChild(css);
  const wrap = document.createElement('div');
  wrap.id = 'room'; wrap.className = 'overlay'; wrap.hidden = true;
  wrap.innerHTML = `<div class="box">
      <div class="btns" style="margin:0;float:right"><button class="btn small" type="button" data-feedback="home" data-t="room.feedback">💬 Feedback</button><button class="btn small ghost" id="roomClose" type="button" data-t="room.leave">Leave</button></div>
      <h2 id="roomTitle"></h2>
      <canvas id="roomCv" width="${W}" height="${H}"></canvas>
      <p id="roomMsg" class="hint"></p>
      <div id="roomTools"></div>
      <p id="roomInfo" class="hint"></p>
      <div id="roomSide"></div>
    </div>`;
  document.body.appendChild(wrap);
  VALPLang.apply(wrap);
  const $ = id => document.getElementById(id);
  const cv = $('roomCv'), ctx = cv.getContext('2d');
  const R = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };

  let st = null;                                   // the open room: { opt, data, items: {slot: id}, edit, pick }

  // ---------- drawing ----------
  function drawRoom() {
    // wall
    R(0, 0, W, 64, '#e9d8b8');
    for (let x = 4; x < W; x += 10) R(x, 3, 1, 55, '#dcc8a4');
    R(0, 0, W, 3, '#c9a87a'); R(0, 58, W, 6, '#8a6a4a'); R(0, 58, W, 1, '#a8845a');
    // floor
    R(0, 64, W, H - 64, '#b98a5a');
    for (let y = 72, n = 0; y < H; y += 9, n++) { R(0, y, W, 1, '#a0744a'); for (let x = (n % 2) * 24 + 10; x < W; x += 48) R(x, y - 8, 1, 8, '#a0744a'); }
    // window + curtains
    R(74, 10, 32, 32, '#6b4a2f'); R(76, 12, 28, 28, '#8fd3ff'); R(76, 32, 28, 8, '#bfe6ff');
    R(80, 16, 8, 3, '#ffffff'); R(95, 20, 6, 2, '#ffffff');
    R(89, 12, 2, 28, '#6b4a2f'); R(76, 25, 28, 2, '#6b4a2f'); R(72, 41, 36, 3, '#8a6a4a');
    R(69, 8, 7, 37, '#e84a6a'); R(104, 8, 7, 37, '#e84a6a'); R(69, 8, 42, 2, '#b8364f');
    // shelf
    R(136, 31, 56, 3, '#8a6a4a'); R(136, 31, 56, 1, '#a8845a'); R(140, 34, 2, 4, '#6b4a2f'); R(186, 34, 2, 4, '#6b4a2f');
    // door mat
    R(86, 131, 28, 7, '#8a6a3a'); R(88, 133, 24, 3, '#a8845a');
  }
  // sleepers: [sprite or null, ...] by bed side (a single bed has one side; a couple's double bed: 0 = left, 1 = right)
  function drawBed(sleepers, double) {
    R(5, 39, 60, 27, '#1d2340'); R(7, 41, 56, 23, '#8e5a2e'); R(7, 41, 56, 3, '#a0703f');
    if (double) { R(31, 46, 8, 8, '#a0703f'); R(32, 47, 2, 2, '#ff6fa8'); R(36, 47, 2, 2, '#ff6fa8'); R(33, 49, 4, 2, '#ff6fa8'); R(34, 51, 2, 1, '#ff6fa8'); }   // heart on the headboard
    R(6, 62, 58, 44, '#1d2340'); R(8, 63, 54, 41, '#f7f2ea');
    const pillows = double ? [[10, 25], [35, 25]] : [[13, 44]];
    for (const [px, pw] of pillows) { R(px, 64, pw, 11, '#1d2340'); R(px + 1, 65, pw - 2, 9, '#ffffff'); }
    const head = (s, dx) => {                       // a sleeper's head on the pillow (the middle 24 px of the sprite when two share)
      if (!s || !s.img) return;
      const sw = double ? 24 : F, sx = double ? 4 : 0;
      if (s.sheet) ctx.drawImage(s.img, sx, 0, sw, 18, dx, 58, sw, 18);
      else ctx.drawImage(s.img, s.img.width * sx / 32, 0, s.img.width * sw / 32, s.img.height * 18 / 32, dx, 58, sw, 18);
    };
    if (double) { head(sleepers[0], 10); head(sleepers[1], 36); } else head(sleepers[0], 19);
    R(8, 76, 54, 28, double ? '#d65a8a' : '#5a8fd6'); R(8, 76, 54, 3, double ? '#ee86ac' : '#7aa8e8'); R(8, 90, 54, 1, double ? '#b8466f' : '#4a7ac0');
    R(5, 104, 60, 7, '#6b4a2f'); R(7, 111, 3, 3, '#4e3422'); R(60, 111, 3, 3, '#4e3422');
    if (sleepers.some(Boolean)) {                   // "z z" above the bed
      for (const [zx, zy] of [[50, 52], [56, 45]]) { R(zx, zy, 3, 1, '#1d2340'); R(zx + 1, zy + 1, 1, 1, '#1d2340'); R(zx, zy + 2, 3, 1, '#1d2340'); }
    }
  }
  // who is asleep in the bed: residents who are not online in town, not me, and not walking in this room
  function sleepersNow(room) {
    const o = room.opt, list = o.residents || [{ name: o.owner, sprite: o.ownerSprite, online: o.ownerOnline }];
    return list.map(r => (!r.online && r.name.toLowerCase() !== o.myName.toLowerCase() && !room.others.has(r.name.toLowerCase())) ? (r.sprite || {}) : null);
  }
  function drawDesk() {
    R(133, 69, 62, 7, '#1d2340'); R(134, 70, 60, 5, '#8e5a2e'); R(134, 70, 60, 1, '#a0703f');
    R(176, 75, 17, 27, '#1d2340'); R(177, 75, 15, 26, '#7a4e2a'); R(177, 87, 15, 1, '#5a3a22'); R(183, 80, 3, 2, '#ffd166'); R(183, 93, 3, 2, '#ffd166');
    R(136, 75, 3, 27, '#6b4a2f');
  }
  function drawChair() {
    R(147, 79, 16, 14, '#1d2340'); R(148, 80, 14, 12, '#8e5a2e'); R(150, 82, 10, 1, '#a0703f');
    R(145, 92, 20, 4, '#1d2340'); R(146, 92, 18, 3, '#6b4a2f'); R(147, 96, 2, 10, '#4e3422'); R(161, 96, 2, 10, '#4e3422');
  }
  // a walking person; x,y = feet. dir: 0 down, 1 left, 2 right, 3 up
  function drawPerson(spr, x, y, dir = 0, frame = 0) {
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x, y - 1, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
    if (!spr || !spr.img) { R(x - 6, y - 20, 12, 18, '#ffd166'); return; }
    if (spr.sheet) ctx.drawImage(spr.img, frame * F, dir * F, F, F, Math.round(x - F / 2), Math.round(y - F + 1), F, F);
    else ctx.drawImage(spr.img, 0, 0, spr.img.width, spr.img.height, Math.round(x - F / 2), Math.round(y - F + 1), F, F);
  }
  function drawItemAt(id, s) { const it = ITEMS[id]; if (it) it.draw(R, s.x, s.y); }
  function nameTag(x, y, text, color) {           // drawn at screen size so it stays sharp
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.font = 'bold 12px Galmuri11, Trebuchet MS, sans-serif';
    const w = ctx.measureText(text).width + 10, sx = x * scale, sy = y * scale;
    ctx.fillStyle = 'rgba(20,24,36,.85)'; ctx.fillRect(Math.round(sx - w / 2), Math.round(sy - 9), Math.round(w), 17);
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, Math.round(sx), Math.round(sy));
    ctx.restore();
  }
  const frameOf = p => p.moving ? CYCLE[Math.floor(p.anim * 8) % 4] : 0;
  function draw() {
    if (!st) return;
    ctx.setTransform(scale, 0, 0, scale, 0, 0); ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, H);
    drawRoom();
    const things = st.free ? st.layout.map((t, n) => ({ t, n, k: kindOf(t.i), z: thingZ(t) })) : [];
    for (const f of things) if (f.k === 'rug') drawThing(f.t);
    for (const f of things) if (f.k === 'wall' || (f.k === 'small' && f.z < 0)) drawThing(f.t);
    if (!st.free) {
    if (st.items[8]) drawItemAt(st.items[8], SLOTS[8]);
    for (let i = 2; i < 6; i++) if (st.items[i]) drawItemAt(st.items[i], SLOTS[i]);      // shelf + wall
    }
    // everything standing on the floor, back to front
    const list = [
      { y: 111, draw: () => drawBed(st.sleepers, (st.opt.residents || []).length > 1) },
      { y: 102, draw: () => { drawDesk(); if (!st.free) for (const i of [0, 1]) if (st.items[i]) drawItemAt(st.items[i], SLOTS[i]); } },
      { y: 106, draw: drawChair }
    ];
    if (!st.free) { for (const i of [6, 7]) if (st.items[i]) list.push({ y: SLOTS[i].y, draw: () => drawItemAt(st.items[i], SLOTS[i]) }); }
    for (const f of things) if ((f.k === 'floor' || f.k === 'small') && f.z >= 0) list.push({ y: f.z + f.n * 0.001, draw: () => drawThing(f.t) });
    const people = [];
    if (st.ready) people.push({ p: st.me, spr: st.opt.mySprite, name: st.opt.myName, color: '#ffd166' });
    for (const o of st.others.values()) people.push({ p: o, spr: o.spr, name: o.name, color: '#7ad3ff' });
    for (const q of people) list.push({ y: q.p.y, draw: () => drawPerson(q.spr, q.p.x, q.p.y, q.p.dir, frameOf(q.p)) });
    list.sort((a, b) => a.y - b.y).forEach(d => d.draw());
    if (st.target && st.ready) { R(st.target.x - 2, st.target.y, 5, 1, '#ffd166'); R(st.target.x, st.target.y - 2, 1, 5, '#ffd166'); }
    if (st.edit && st.free) st.layout.forEach((t, n) => {     // dotted corners around every thing, pink box around the chosen one
      const b = itemBox(t.i), x = t.x + (t.f ? -b[2] : b[0]), y = t.y + b[1], w = b[2] - b[0], h = b[3] - b[1];
      if (n === st.sel) { const c = '#ff4fa3'; R(x - 1, y - 1, w + 2, 1, c); R(x - 1, y + h, w + 2, 1, c); R(x - 1, y - 1, 1, h + 2, c); R(x + w, y - 1, 1, h + 2, c); }
      else { const c = 'rgba(255,209,102,.8)'; R(x - 1, y - 1, 3, 1, c); R(x - 1, y - 1, 1, 3, c); R(x + w - 2, y + h, 3, 1, c); R(x + w, y + h - 2, 1, 3, c); }
    });
    if (st.edit && !st.free) SLOTS.forEach((s, i) => {
      const [x, y, w, h] = slotBox(s), c = i === st.pick ? '#ff4fa3' : '#ffd166';
      R(x, y, w, 1, c); R(x, y + h - 1, w, 1, c); R(x, y, 1, h, c); R(x + w - 1, y, 1, h, c);
      if (!st.items[i]) { R(x + w / 2 - 2, y + h / 2, 5, 1, c); R(x + w / 2, y + h / 2 - 2, 1, 5, c); }
    });
    for (const q of people) nameTag(q.p.x, q.p.y - 35, q.name, q.color);
    if (st.edit && st.free && st.layout[st.sel]) {   // what the chosen thing is, above it
      const t = st.layout[st.sel], b = itemBox(t.i);
      nameTag(t.x + (t.f ? -(b[0] + b[2]) / 2 : (b[0] + b[2]) / 2), Math.max(6, t.y + b[1] - 6), itemName(t.i), '#ff9ecf');
    }
  }
  let scale = 2;
  function fitCanvas() {
    scale = Math.max(2, Math.floor(Math.min((innerWidth - 60) / W, (innerHeight - 260) / H)));
    cv.width = W * scale; cv.height = H * scale;
    const cssW = Math.min(W * scale, innerWidth - 44);            // small phones: shrink to fit instead of running off the side
    cv.style.width = cssW + 'px'; cv.style.height = Math.round(cssW * H / W) + 'px';
    draw();
  }

  // ---------- walking ----------
  const CYCLE = [1, 0, 2, 0], SPEED = 62, DOOR = [84, 116];   // room px per second; the door mat x range
  // furniture you cannot walk through (feet position): [x1, y1, x2, y2]
  function blockers() {
    const b = [[0, 0, W, 70], [3, 58, 68, 114], [131, 66, 197, 104], [143, 76, 167, 108]];
    if (!st.free) for (const i of [6, 7]) if (st.items[i]) { const s = SLOTS[i]; b.push([s.x - 10, s.y - 9, s.x + 10, s.y + 2]); }
    return b;
  }
  function thingBlockers() {                       // big furniture placed freely: its bottom strip
    if (!st.free) return [];
    return st.layout.filter(t => kindOf(t.i) === 'floor').map(t => {
      const b = itemBox(t.i), x1 = t.x + (t.f ? -b[2] : b[0]), x2 = t.x + (t.f ? -b[0] : b[2]);
      return [x1 + 3, t.y - 7, x2 - 3, t.y];
    });
  }
  function free(x, y, skipThings) {
    const door = x >= DOOR[0] && x <= DOOR[1];
    if (x < 7 || x > W - 7 || y > (door ? H + 4 : H - 6)) return false;
    return !blockers().concat(skipThings ? [] : thingBlockers()).some(([x1, y1, x2, y2]) => x > x1 - 5 && x < x2 + 5 && y > y1 - 2 && y < y2 + 2);
  }
  const keys = {};
  function update(dt) {
    const p = st.me;
    let dx = (keys.arrowright || keys.d ? 1 : 0) - (keys.arrowleft || keys.a ? 1 : 0);
    let dy = (keys.arrowdown || keys.s ? 1 : 0) - (keys.arrowup || keys.w ? 1 : 0);
    if (dx || dy) st.target = null;
    else if (st.target) {
      const tx = st.target.x - p.x, ty = st.target.y - p.y, d = Math.hypot(tx, ty);
      if (d < 2) st.target = null; else { dx = tx / d; dy = ty / d; }
    }
    const len = Math.hypot(dx, dy);
    p.moving = len > 0;
    if (p.moving) {
      dx /= len; dy /= len;
      p.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0);
      const nx = p.x + dx * SPEED * dt, ny = p.y + dy * SPEED * dt;
      let moved = false;
      const stuck = !free(p.x, p.y);                // furniture was put on top of me: let me walk out
      if (free(nx, p.y, stuck)) { p.x = nx; moved = true; }
      if (free(p.x, ny, stuck)) { p.y = ny; moved = true; }
      if (!moved) st.target = null;
      p.anim += dt;
      if (p.y > H + 1) { close(); return; }        // walked out of the door
    }
    for (const o of st.others.values()) {           // smooth the others towards their last position
      const k = Math.min(1, dt * 10);
      o.x += (o.tx - o.x) * k; o.y += (o.ty - o.y) * k;
      if (o.moving) o.anim += dt;
    }
    sendPos(false);
  }
  let last = 0;
  function loop(t, room) {                         // one loop per open room; it stops when that room closes
    if (st !== room) return;
    const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
    if (st.ready) update(dt);
    if (st === room) { draw(); requestAnimationFrame(t2 => loop(t2, room)); }
  }
  addEventListener('keydown', e => {
    if (!st || !st.ready || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (st.edit && st.free) {                       // decorating: arrows move the chosen thing, Ctrl+Z undoes, Delete removes
      const d = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[k];
      if (d && st.sel != null) { e.preventDefault(); if (!e.repeat) snap(); const m = e.shiftKey ? 5 : 1; nudge(d[0] * m, d[1] * m); return; }
      if (k === 'z' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); undo(); return; }
      if ((k === 'delete' || k === 'backspace') && st.sel != null && $('roomDel')) { e.preventDefault(); $('roomDel').click(); return; }
    }
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) { keys[k] = true; e.preventDefault(); }
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

  // ---------- live: see who else is in this room ----------
  let lastSent = 0, sentMoving = false;
  function sendPos(force) {
    if (!st || !st.live || !st.joined) return;
    const p = st.me, now = performance.now();
    const every = p.moving ? 100 : 2000;                                // ~10 per second while walking, else a heartbeat
    if (!force && now - lastSent < every && p.moving === sentMoving) return;
    lastSent = now; sentMoving = p.moving;
    st.live.send({ type: 'broadcast', event: 'pos', payload: { n: st.opt.myName, x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10, d: p.dir, m: p.moving } });
  }
  function joinLive() {
    const o = st.opt, room = st;
    const ch = VALP.sb.channel('home-' + o.owner.toLowerCase(), { config: { presence: { key: o.myName }, broadcast: { self: false } } });
    room.live = ch;
    ch.on('presence', { event: 'sync' }, () => {
        if (st !== room) return;
        const here = new Map();
        for (const arr of Object.values(ch.presenceState())) { const m = arr[arr.length - 1]; if (m && m.name && m.name !== o.myName) here.set(m.name.toLowerCase(), m); }
        for (const k of [...room.others.keys()]) if (!here.has(k)) room.others.delete(k);
        for (const [k, m] of here) if (!room.others.has(k)) {
          const other = { name: m.name, x: 100, y: 128, tx: 100, ty: 128, dir: 3, moving: false, anim: 0, spr: null };
          room.others.set(k, other);
          o.getSprite(m.char, m.sprite).then(s => { other.spr = s; });
        }
        room.sleepers = sleepersNow(room);
        sendPos(true);                                                   // so newcomers see where I am
      })
      .on('broadcast', { event: 'deco' }, async ({ payload: m }) => {   // the owner moved things: load the new room
        if (st !== room || !room.free || (room.data && room.data.owner)) return;
        try {
          const d = await rpc('get_home', { p_owner: o.owner });
          if (st !== room || !d || !Array.isArray(d.layout)) return;
          room.layout = cleanLayout(d.layout);
          if (m && m.n) msg(tr('room.updated', { name: String(m.n).slice(0, 24) }));
        } catch (e) { /* keep the old room */ }
      })
      .on('broadcast', { event: 'pos' }, ({ payload: m }) => {
        if (st !== room || !m || !m.n) return;
        const other = room.others.get(String(m.n).toLowerCase());
        if (!other || !Number.isFinite(+m.x) || !Number.isFinite(+m.y)) return;
        other.tx = +m.x; other.ty = +m.y; other.dir = [0, 1, 2, 3].includes(m.d) ? m.d : 0; other.moving = !!m.m;
        if (!other.known) { other.x = other.tx; other.y = other.ty; other.known = true; }
      })
      .subscribe(async status => {
        if (st !== room || status !== 'SUBSCRIBED') return;
        await ch.track({ name: o.myName, char: o.myChar || null, sprite: o.mySpriteUrl || null });
        room.joined = true; sendPos(true);
      });
  }
  function itemIcon(id) {                          // a small picture of an item for the picker
    const c = document.createElement('canvas'); c.width = 32; c.height = 32;
    const g = c.getContext('2d'), it = ITEMS[id];
    if (it.art) {                                   // a PixelLab picture: fit it into the icon
      g.imageSmoothingEnabled = false;
      const put = () => { const k = Math.min(32 / it.w, 32 / it.h), w = it.w * k, h = it.h * k; g.clearRect(0, 0, 32, 32); g.drawImage(it.img, (32 - w) / 2, (32 - h) / 2, w, h); };
      if (it.img.complete && it.img.naturalWidth) put(); else it.img.addEventListener('load', put, { once: true });
      return c;
    }
    const r = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), w, h); };
    if (it.kinds.includes('rug')) { g.scale(0.62, 0.62); it.draw(r, 26, 26); }
    else if (it.kinds.includes('wall')) it.draw(r, 16, 16);
    else it.draw(r, 16, 30);
    return c;
  }

  // ---------- owner tools ----------
  const msg = (t, kind = 'hint') => { $('roomMsg').textContent = t || ''; $('roomMsg').className = kind === 'hint' ? 'hint' : 'msg ' + kind; };
  function renderTools() {
    const tools = $('roomTools');
    renderInfo();
    if (!st.data || !st.data.owner) { renderVisitorTools(); return; }
    const mail = st.opt.unread ? st.opt.unread() | 0 : 0;
    tools.innerHTML = `
      <button class="btn ${st.edit ? 'gold' : 'green'}" id="roomEdit" type="button">${esc(tr(st.edit ? 'room.doneDeco' : 'room.deco'))}</button>
      <button class="btn ghost" id="roomAccess" type="button">${esc(tr('room.access'))}</button>
      ${mail > 0 && !st.edit ? `<a class="btn gold" href="letters.html">${esc(tr('room.mail', { n: mail }))}</a>` : ''}`;
    $('roomEdit').onclick = () => { st.edit = !st.edit; st.pick = null; st.sel = null; st.fresh = null; $('roomSide').innerHTML = ''; cv.classList.toggle('edit', st.edit);
      if (st.free && !st.edit) saveNow();
      msg(st.edit ? tr(st.free ? 'room.freeHint' : 'room.tapBox') : ''); renderTools(); if (st.edit && st.free) renderCatalog(); draw(); };
    $('roomAccess').onclick = renderAccess;
  }
  // ---------- visiting: ❤️ like, ✉️ letter, 🏠 next home; owner sees 👣 who came ----------
  function renderVisitorTools() {
    const tools = $('roomTools'), o = st.opt, b = [];
    if (st.visit) b.push(`<button class="btn ${st.visit.liked ? 'gold' : 'ghost'}" id="roomLike" type="button">${esc(tr(st.visit.liked ? 'room.liked' : 'room.like'))} · ${st.visit.likes | 0}</button>`);
    if (!o.isGuest && st.data) for (const r of (o.residents || [{ name: o.owner }]).slice(0, 2))
      if (r.name.toLowerCase() !== String(o.myName).toLowerCase())
        b.push(`<a class="btn ghost" href="letters.html?to=${encodeURIComponent(r.name)}">${esc(tr('room.write', { name: r.name }))}</a>`);
    if (o.nextHome) b.push(`<button class="btn green" id="roomNext" type="button">${esc(tr('room.next'))}</button>`);
    tools.innerHTML = b.join('');
    if ($('roomNext')) $('roomNext').onclick = () => { const go = st.opt.nextHome; close(); go(); };
    if ($('roomLike')) $('roomLike').onclick = like;
  }
  async function like() {
    const room = st;
    if (!room || !room.visit) return;
    if (room.opt.isGuest) { msg(tr('room.likeGuest')); return; }
    const on = !room.visit.liked;
    room.visit.liked = on; room.visit.likes = Math.max(0, (room.visit.likes | 0) + (on ? 1 : -1)); renderTools();
    try { const n = await rpc('home_like', { p_owner: room.opt.owner, p_on: on }); if (st === room && Number.isFinite(+n)) { room.visit.likes = +n; renderTools(); } }
    catch (e) { if (st === room) { room.visit.liked = !on; room.visit.likes = Math.max(0, room.visit.likes + (on ? -1 : 1)); renderTools(); msg(tr('room.cantSave', { err: e.message || e }), 'err'); } }
  }
  function renderInfo() {
    const box = $('roomInfo'); if (!box) return;
    if (!st || !st.data) { box.textContent = ''; return; }
    if (st.data.owner) {
      const g = st.guests;
      if (!g) { box.textContent = ''; return; }
      const names = (g.today || []).slice(0, 20).map(n => String(n).slice(0, 24));
      box.textContent = (names.length ? tr('room.visToday', { names: names.join(', ') }) : tr('room.visNone'))
        + ' · ' + tr('room.visWeek', { n: g.week | 0 }) + ' · ' + tr('room.likes', { n: g.likes | 0 });
    } else box.textContent = st.visit && !st.opt.isGuest ? tr('room.visNote') : '';
  }
  // after the room opens: footprint + likes (visitor) or who came (owner). Quietly nothing before home_visits.sql runs.
  async function loadVisits(room) {
    try {
      if (room.data.owner) { if (!room.opt.isGuest) room.guests = await rpc('home_my_visitors'); }
      else { const v = await rpc('home_visit', { p_owner: room.opt.owner }); if (v && typeof v === 'object') room.visit = { likes: +v.likes || 0, liked: !!v.liked }; }
    } catch (e) { return; }
    if (st === room) renderTools();
  }
  function renderPicker(i) {
    const s = SLOTS[i], ids = Object.keys(ITEMS).filter(id => ITEMS[id].kinds.includes(s.kind));
    const side = $('roomSide');
    side.innerHTML = `<h3 style="margin:0 0 6px">${esc(tr('room.slot.' + i))}</h3><div class="picks"></div>`;
    const grid = side.querySelector('.picks');
    const add = (label, id) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn ghost pick' + ((st.items[i] || null) === id ? ' on' : '');
      if (id) b.appendChild(itemIcon(id)); else b.insertAdjacentHTML('beforeend', '<span style="font-size:28px;line-height:48px">✖</span>');
      b.insertAdjacentHTML('beforeend', `<span>${esc(label)}</span>`);
      b.onclick = () => setSlot(i, id);
      grid.appendChild(b);
    };
    ids.forEach(id => add(tr('room.item.' + id), id));
    add(tr('room.empty'), null);
  }
  async function setSlot(i, id) {
    const before = { ...st.items };
    if (id) st.items[i] = id; else delete st.items[i];
    draw(); renderPicker(i); msg(tr('room.saving'));
    const list = Object.keys(st.items).map(k => ({ slot: +k, item: st.items[k] }));
    try { await rpc('save_my_home_items', { p_items: list }); msg(tr('room.saved'), 'ok'); }
    catch (e) { st.items = before; draw(); renderPicker(i); msg(tr('room.cantSave', { err: e.message || e }), 'err'); }
  }
  // ---------- free placement: catalog, choose, drag, flip, remove ----------
  let tab = 'all';
  function renderCatalog() {
    const side = $('roomSide');
    const tabs = ['all', 'floor', 'small', 'wall', 'rug'];
    side.innerHTML = `
      <div class="selbar"><span class="hint" id="roomCount"></span>
        <button class="btn small ghost" id="roomUndo" type="button">${esc(tr('room.undo'))}</button>
        <button class="btn small ghost" id="roomClear" type="button">${esc(tr('room.clear'))}</button></div>
      <div class="selbar"><button class="btn small ghost" id="roomFlip" type="button">${esc(tr('room.flip'))}</button>
        <button class="btn small ghost" id="roomCopy" type="button">${esc(tr('room.copy'))}</button>
        <button class="btn small ghost" id="roomDel" type="button">${esc(tr('room.remove'))}</button>
        <span class="nudge" title="${esc(tr('room.nudge'))}">${[['◀', -1, 0], ['▲', 0, -1], ['▼', 0, 1], ['▶', 1, 0]]
          .map(([a, dx, dy]) => `<button class="btn small ghost" type="button" data-nx="${dx}" data-ny="${dy}" aria-label="${esc(tr('room.nudge'))} ${a}">${a}</button>`).join('')}</span></div>
      <div class="tabs">${tabs.map(k => `<button class="btn small ${k === tab ? 'gold' : 'ghost'}" data-tab="${k}" type="button">${esc(tr('room.tab.' + k))}</button>`).join('')}</div>
      <div class="picks"></div>`;
    side.querySelectorAll('[data-tab]').forEach(b => { b.onclick = () => { tab = b.dataset.tab; renderCatalog(); }; });
    $('roomFlip').onclick = () => { const t = st.layout[st.sel]; if (!t) return; snap(); t.f = t.f ? 0 : 1; placeThing(t); changed(); };
    $('roomDel').onclick = () => { if (st.sel == null || !st.layout[st.sel]) return; snap(); st.layout.splice(st.sel, 1); st.sel = null; changed(); };
    $('roomCopy').onclick = () => {
      const t = st.layout[st.sel]; if (!t) return;
      if (st.layout.length >= MAX_THINGS) { msg(tr('room.full', { max: MAX_THINGS }), 'err'); return; }
      snap(); st.layout.push(placeThing({ i: t.i, x: t.x + 12, y: t.y + (kindOf(t.i) === 'wall' ? 0 : 3), f: t.f }));
      st.sel = st.layout.length - 1; st.fresh = st.sel; changed();
    };
    $('roomUndo').onclick = undo;
    let clearAsk = 0;
    $('roomClear').onclick = () => {
      if (!st.layout.length) return;
      if (Date.now() - clearAsk > 3000) { clearAsk = Date.now(); $('roomClear').textContent = tr('room.clearAsk'); return; }
      clearAsk = 0; snap(); st.layout = []; st.sel = null; changed(); msg(tr('room.cleared'));
      $('roomClear').textContent = tr('room.clear');
    };
    side.querySelectorAll('[data-nx]').forEach(b => {          // hold to keep moving
      let timer = 0;
      const step = () => nudge(+b.dataset.nx * 2, +b.dataset.ny * 2);
      const stop = () => { clearInterval(timer); timer = 0; };
      b.addEventListener('pointerdown', e => { e.preventDefault(); if (st.sel == null) return; snap(); step(); stop(); timer = setInterval(step, 110); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, stop));
      b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (st.sel != null) { snap(); step(); } } });
    });
    const grid = side.querySelector('.picks');
    for (const id of Object.keys(ITEMS).sort((a, b) => (ITEMS[b].art ? 1 : 0) - (ITEMS[a].art ? 1 : 0))) {   // new pictures first
      if (tab !== 'all' && kindOf(id) !== tab) continue;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn ghost pick';
      b.appendChild(itemIcon(id));
      b.insertAdjacentHTML('beforeend', `<span>${esc(itemName(id))}</span>`);
      b.onclick = () => addThing(id);
      grid.appendChild(b);
    }
    updateSelBar();
  }
  function updateSelBar() {                        // only the count and the flip/remove buttons change (the list keeps its scroll)
    if (!$('roomCount')) return;
    const has = !!(st && st.sel != null && st.layout[st.sel]);
    $('roomCount').textContent = tr('room.count', { n: st.layout.length, max: MAX_THINGS });
    $('roomFlip').disabled = !has; $('roomDel').disabled = !has; $('roomCopy').disabled = !has;
    $('roomUndo').disabled = !st.undo.length; $('roomClear').disabled = !st.layout.length;
    document.querySelectorAll('#roomSide [data-nx]').forEach(b => { b.disabled = !has; });
  }
  // ---------- undo + nudge ----------
  function snap() {                                // remember the room before a change (up to 30 steps back)
    st.undo.push(JSON.stringify(st.layout));
    if (st.undo.length > 30) st.undo.shift();
  }
  function undo() {
    if (!st || !st.undo.length) return;
    st.layout = cleanLayout(JSON.parse(st.undo.pop()));
    st.sel = null; st.fresh = null; changed();
  }
  function nudge(dx, dy) {
    const t = st && st.layout[st.sel]; if (!t) return;
    const s = dy && kindOf(t.i) === 'small' ? surfaceAt(t.x, t.y) : null;
    t.x += dx; t.y += dy;
    if (s && s.snap != null) {                     // on a shelf/desk the height is fixed: step down off it, or up to the shelf above
      const up = SURFACES.find(u => u.snap != null && u.snap < s.snap && t.x >= u.x1 && t.x <= u.x2);
      t.y = dy > 0 ? s.y2 + 1 : (up ? up.snap : s.snap);
    }
    placeThing(t); st.fresh = null; changed();
  }
  const START = { wall: [40, 22], rug: [100, 112], floor: [100, 100], small: [100, 96] };
  function addThing(id) {
    if (st.layout.length >= MAX_THINGS) { msg(tr('room.full', { max: MAX_THINGS }), 'err'); return; }
    const [x, y] = START[kindOf(id)];
    // a little offset when the same spot is taken, so new things don't hide each other
    const k = st.layout.filter(t => Math.abs(t.x - x) < 6 && Math.abs(t.y - y) < 6).length;
    snap();
    st.layout.push(placeThing({ i: id, x: x + (k % 5) * 12, y: y + (kindOf(id) === 'wall' ? 0 : (k % 3) * 4), f: 0 }));
    st.sel = st.layout.length - 1; st.fresh = st.sel;
    changed(); msg(tr('room.tapPut'));
  }
  // the thing under a point: the one drawn last (in front) wins
  function thingAt(x, y, pad = 2) {
    let best = null, bestZ = -1e9;
    st.layout.forEach((t, n) => {
      const b = itemBox(t.i), x1 = t.x + (t.f ? -b[2] : b[0]), x2 = t.x + (t.f ? -b[0] : b[2]);
      if (x < x1 - pad || x > x2 + pad || y < t.y + b[1] - pad || y > t.y + b[3] + pad) return;
      const k = kindOf(t.i), z = (k === 'rug' ? -2000 : k === 'wall' ? -1000 : thingZ(t)) + n * 0.001;
      if (z > bestZ) { bestZ = z; best = n; }
    });
    return best;
  }
  let saveTimer = 0, dirty = false;
  function changed() { dirty = true; updateSelBar(); draw(); clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 900); }
  async function saveNow() {
    clearTimeout(saveTimer);
    if (!st || !st.free || !dirty) return;
    const room = st, layout = st.layout.map(t => ({ i: t.i, x: t.x, y: t.y, f: t.f }));
    dirty = false; msg(tr('room.saving'));
    try {
      await rpc('save_my_home_layout', { p_layout: layout });
      if (st === room) msg(tr('room.saved'), 'ok');
      if (room.live && room.joined) room.live.send({ type: 'broadcast', event: 'deco', payload: { n: room.opt.myName } });
    } catch (e) { if (st === room) { dirty = true; msg(tr('room.cantSave', { err: e.message || e }), 'err'); } }
  }
  let drag = null;
  const roomXY = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  cv.addEventListener('pointerdown', e => {
    if (!st || !st.ready || !st.free || !st.edit) return;
    const [x, y] = roomXY(e), n = thingAt(x, y, e.pointerType === 'touch' ? 5 : 2);
    drag = null;
    // just picked from the list: a tap on an empty spot puts it there (centre of the thing under the finger)
    if (n == null && st.fresh != null && st.layout[st.fresh]) {
      const t = st.layout[st.fresh], b = itemBox(t.i);
      snap(); t.x = x; t.y = y - (b[1] + b[3]) / 2; placeThing(t);
      st.sel = st.fresh; changed(); msg(tr('room.freeHint')); e.preventDefault();
      drag = { n: st.sel, dx: t.x - x, dy: t.y - y, moved: false, snapped: true };
      cv.setPointerCapture(e.pointerId);
      return;
    }
    st.sel = n; if (n !== st.fresh) st.fresh = null;
    if (n != null) {
      const t = st.layout[n];
      drag = { n, dx: t.x - x, dy: t.y - y, moved: false };
      cv.setPointerCapture(e.pointerId);
      e.preventDefault();
    }
    updateSelBar(); draw();
  });
  cv.addEventListener('pointermove', e => {
    if (!drag || !st || !st.layout[drag.n]) return;
    const [x, y] = roomXY(e), t = st.layout[drag.n];
    if (!drag.snapped) { snap(); drag.snapped = true; }
    t.x = x + drag.dx; t.y = y + drag.dy; placeThing(t); drag.moved = true; st.fresh = null; draw();
  });
  const endDrag = () => { if (drag && drag.moved) changed(); drag = null; };
  cv.addEventListener('pointerup', endDrag);
  cv.addEventListener('pointercancel', endDrag);

  function renderAccess() {
    if (st.free) saveNow();
    st.edit = false; st.pick = null; st.sel = null; cv.classList.remove('edit'); renderTools(); draw(); msg('');
    const d = st.data, list = (d.allowed_names || []).join('\n');
    $('roomSide').innerHTML = `
      <h3 style="margin:0 0 6px">${esc(tr('room.whoTitle'))}</h3>
      <label class="check"><input type="radio" name="roomMode" value="all" ${d.mode !== 'list' ? 'checked' : ''}> ${esc(tr('room.anyone'))}</label>
      <label class="check"><input type="radio" name="roomMode" value="list" ${d.mode === 'list' ? 'checked' : ''}> ${esc(tr('room.onlyList'))}</label>
      <label for="roomNames">${esc(tr('room.listLabel'))}</label>
      <textarea id="roomNames" rows="4" maxlength="800">${esc(list)}</textarea>
      <div class="btns"><button class="btn green" id="roomSaveAccess" type="button">${esc(tr('room.save'))}</button></div>`;
    $('roomSaveAccess').onclick = async () => {
      const mode = (document.querySelector('input[name=roomMode]:checked') || {}).value || 'all';
      const names = $('roomNames').value.split(/[\n,]/).map(n => n.trim()).filter(Boolean);
      try {
        await rpc('set_my_home_access', { p_mode: mode, p_names: names });
        d.mode = mode; d.allowed_names = names; msg(tr('room.saved'), 'ok');
      } catch (e) { msg(tr('room.cantSave', { err: e.message || e }), 'err'); }
    };
  }
  cv.addEventListener('click', e => {
    if (!st || !st.ready) return;
    const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    if (!st.edit) { st.target = { x: Math.max(8, Math.min(W - 8, x)), y: Math.max(72, Math.min(H - 4, y)) }; return; }   // walk there
    if (st.free) return;                            // free placement uses the pointer handlers above
    // smaller boxes win when they overlap (e.g. desk items over the rug)
    const hit = SLOTS.map((s, i) => [i, slotBox(s)]).filter(([, b]) => x >= b[0] && x < b[0] + b[2] && y >= b[1] && y < b[1] + b[3])
      .sort((a, b) => a[1][2] * a[1][3] - b[1][2] * b[1][3])[0];
    if (!hit) return;
    st.pick = hit[0]; renderPicker(hit[0]); draw();
  });

  // ---------- open / close ----------
  function close() {
    if (!st) return;
    if (st.free) saveNow();
    const done = st.opt.onClose, live = st.live;
    st = null; wrap.hidden = true;
    for (const k in keys) keys[k] = false;
    if (live) VALP.sb.removeChannel(live);
    if (done) done();
  }
  addEventListener('beforeunload', () => { if (st && st.live) VALP.sb.removeChannel(st.live); });
  $('roomClose').onclick = close;
  wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
  addEventListener('keydown', e => {
    if (!st || e.key !== 'Escape' || e.target.tagName === 'TEXTAREA') return;
    e.preventDefault(); close();
  });
  addEventListener('resize', () => { if (st) fitCanvas(); });

  async function open(opt) {
    loadArt();
    const isOwner = !!opt.isOwner;
    drag = null; dirty = false; clearTimeout(saveTimer);
    st = { opt, data: null, items: {}, free: false, layout: [], sel: null, edit: false, pick: null, ready: false, target: null, sleepers: [],
           me: { x: 100, y: 128, dir: 3, moving: false, anim: 0 }, others: new Map(), live: null, joined: false,
           undo: [], fresh: null, visit: null, guests: null };
    st.sleepers = sleepersNow(st);
    const room = st; last = 0; requestAnimationFrame(t => loop(t, room));
    $('roomTitle').textContent = opt.title;
    $('roomTools').innerHTML = ''; $('roomSide').innerHTML = ''; $('roomInfo').textContent = ''; cv.classList.remove('edit');
    cv.hidden = false; msg(tr('room.opening'));
    wrap.hidden = false; fitCanvas(); draw();
    let data;
    try { data = await rpc('get_home', { p_owner: opt.owner }); }
    catch (e) { if (st && st.opt === opt) msg(tr('room.cantOpen', { err: e.message || e }), 'err'); return; }
    if (!st || st.opt !== opt) return;                // closed while loading
    if (!data || !data.allowed) {
      cv.hidden = true;
      msg(tr('room.locked', { name: opt.owner }), 'err');
      renderVisitorTools();                          // 🏠 next home still works
      return;
    }
    st.data = data;
    for (const it of data.items || []) if (ITEMS[it.item] && SLOTS[it.slot]) st.items[it.slot] = it.item;
    // free placement once supabase/home_items.sql has run (get_home then returns a layout); a home still decorated the old way starts from its slots
    if (Array.isArray(data.layout)) { st.free = true; st.layout = cleanLayout(data.layout.length ? data.layout : fromSlots(st.items)); }
    // names partner first, like the house name ("Jummy & Fruckee")
    const asleep = (opt.residents || [{ name: opt.owner }]).filter((r, i) => st.sleepers[i]).map(r => r.name).reverse();
    const hosts = (opt.residents || [{ name: opt.owner }]).map(r => r.name).reverse().join(' & ');
    msg((data.owner ? tr('room.welcome')
        : (asleep.length ? tr(asleep.length > 1 ? 'room.sleeping2' : 'room.sleeping1', { names: asleep.join(' & ') }) : tr('room.visiting', { names: hosts })))
      + tr('room.walk'));
    st.ready = true;
    renderTools(); draw();
    loadVisits(st);
    try { joinLive(); } catch (e) { console.warn('Room live view unavailable', e); }
  }

  return { open, close, isOpen: () => !!st };
})();
