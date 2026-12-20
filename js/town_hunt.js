// VALP Town - Weekly treasure hunt (주간 보물찾기).
//
//   Every week (Monday 00:00 UTC = Monday 9 AM in Korea) 5 clue scrolls and 1 treasure chest are hidden around town.
//   Start at the treasure-map board on City Hall Plaza: it gives clue 1. Each clue is a little riddle about a place
//   and which side of it to look (left / right / in front). Walk over the scroll there to get the next clue.
//   Clue 5 leads to the chest. Members who open it get their name on "This week's explorers" (in finding order).
//   Guests can play the whole hunt too; only the name list is for members.
//
//   The 6 spots of a week are picked from the week's date (same for everyone, no server needed).
//   Server: supabase/hunt.sql (get_hunt, find_treasure). If that SQL is not run yet, the hunt still works,
//   only the explorer list stays empty. Progress (which clue you are on) is kept on this device.
//   Art: PixelLab map-objects (art/pixellab/hunt): board, scroll, chest.
//
//   town.js calls: init(), spotName(s), interact(s), update(p), draw(list), drawScreen(toS), minimap(...).
window.VALPHunt = (() => {
  const L = v => VALPLang.pick(v);
  const TX = {
    board:    { en: 'Treasure Hunt', ko: '보물찾기', vi: 'Truy tìm kho báu' },
    title:    { en: '🗺️ Weekly Treasure Hunt', ko: '🗺️ 주간 보물찾기', vi: '🗺️ Truy tìm kho báu hằng tuần' },
    intro:    { en: 'Every week 5 clue scrolls 📜 and one treasure chest are hidden around town. Read a clue, go to the place it means, and walk over the scroll. Clue 5 leads to the chest!',
                ko: '매주 마을 곳곳에 단서 두루마리 📜 5개와 보물상자 1개가 숨겨져요. 단서를 읽고 그 장소로 가서 두루마리 위를 지나가세요. 5번째 단서가 보물상자로 안내해요!',
                vi: 'Mỗi tuần có 5 cuộn manh mối 📜 và 1 rương kho báu được giấu quanh thị trấn. Đọc manh mối, đi tới nơi nó nói và bước qua cuộn giấy. Manh mối thứ 5 dẫn tới rương!' },
    week:     { en: 'This week: {a} - {b} (new hunt in {left})', ko: '이번 주: {a} - {b} (새 보물찾기까지 {left})', vi: 'Tuần này: {a} - {b} (cuộc săn mới sau {left})' },
    clueN:    { en: 'Clue {k} of 5', ko: '단서 {k} / 5', vi: 'Manh mối {k} / 5' },
    clueLast: { en: 'Last clue - the treasure!', ko: '마지막 단서 - 보물상자!', vi: 'Manh mối cuối - kho báu!' },
    look:     { en: 'Look on its {side}.', ko: '그곳 {side}을 찾아보세요.', vi: 'Hãy tìm ở {side} của nơi đó.' },
    lookChest:{ en: 'The chest is on its {side}.', ko: '보물상자는 그곳 {side}에 있어요.', vi: 'Rương nằm ở {side} của nơi đó.' },
    sideW:    { en: 'left side', ko: '왼쪽', vi: 'bên trái' },
    sideE:    { en: 'right side', ko: '오른쪽', vi: 'bên phải' },
    sideS:    { en: 'front (just below)', ko: '바로 앞(아래쪽)', vi: 'phía trước (ngay bên dưới)' },
    showName: { en: '💡 Show the place name', ko: '💡 장소 이름 보기', vi: '💡 Xem tên nơi đó' },
    placeIs:  { en: 'It is: {name}', ko: '정답: {name}', vi: 'Đó là: {name}' },
    start:    { en: '▶ Start the hunt', ko: '▶ 보물찾기 시작', vi: '▶ Bắt đầu săn' },
    found:    { en: '📜 Clue {k} found!', ko: '📜 단서 {k} 찾았다!', vi: '📜 Đã tìm thấy manh mối {k}!' },
    open:     { en: '💰 You found the treasure!', ko: '💰 보물을 찾았어요!', vi: '💰 Bạn đã tìm thấy kho báu!' },
    rankMsg:  { en: 'You are explorer #{n} this week!', ko: '이번 주 {n}번째 탐험가예요!', vi: 'Bạn là nhà thám hiểm thứ {n} tuần này!' },
    doneMsg:  { en: '✅ You found this week\'s treasure. A new hunt starts on Monday!', ko: '✅ 이번 주 보물을 찾았어요. 월요일에 새 보물찾기가 시작돼요!', vi: '✅ Bạn đã tìm thấy kho báu tuần này. Thứ Hai sẽ có cuộc săn mới!' },
    guestNote:{ en: 'Guests can hunt too. Only members get their name on the explorer list.', ko: '손님도 보물찾기를 할 수 있어요. 탐험가 명단에는 멤버 이름만 올라가요.', vi: 'Khách cũng săn được. Chỉ thành viên mới có tên trong danh sách nhà thám hiểm.' },
    explorers:{ en: '🏅 This week\'s explorers', ko: '🏅 이번 주 탐험가', vi: '🏅 Nhà thám hiểm tuần này' },
    nobody:   { en: 'Nobody yet. Be the first!', ko: '아직 아무도 없어요. 첫 번째가 되어 보세요!', vi: 'Chưa có ai. Hãy là người đầu tiên!' },
    lastWeek: { en: 'Last week\'s first 3', ko: '지난주 먼저 찾은 3명', vi: '3 người đầu tuần trước' },
    off:      { en: 'The explorer list is getting ready. You can still hunt!', ko: '탐험가 명단은 준비 중이에요. 보물찾기는 지금도 할 수 있어요!', vi: 'Danh sách đang được chuẩn bị. Bạn vẫn săn được!' },
    hot:      { en: '🔥 Very close!', ko: '🔥 아주 가까워요!', vi: '🔥 Rất gần rồi!' },
    warm:     { en: '♨️ Warm', ko: '♨️ 가까워지고 있어요', vi: '♨️ Ấm rồi' },
    cold:     { en: '❄️ Cold', ko: '❄️ 멀어요', vi: '❄️ Còn xa' },
    toast:    { en: '🗺️ A new treasure hunt this week! Find the treasure-map board on City Hall Plaza and follow 5 clues.',
                ko: '🗺️ 이번 주 보물찾기가 시작됐어요! 시청 광장의 보물지도 게시판에서 단서 5개를 따라가 보세요.',
                vi: '🗺️ Cuộc săn kho báu tuần này đã bắt đầu! Tìm bảng bản đồ kho báu ở Quảng trường Tòa thị chính và theo 5 manh mối.' },
    hudBtn:   { en: 'Clue', ko: '단서', vi: 'Manh mối' },
    fail:     { en: 'Could not save: {err}', ko: '저장하지 못했어요: {err}', vi: 'Không lưu được: {err}' },
    day:      { en: '{n}d {h}h', ko: '{n}일 {h}시간', vi: '{n} ngày {h} giờ' },
    hours:    { en: '{h}h', ko: '{h}시간', vi: '{h} giờ' }
  };
  // Places a clue can point to: id (name from town_text.js "names" when it has one), door position in tiles, riddle.
  const PLACES = [
    ['infirmary', 6.5, 33.6, { en: 'Where hurt heroes rest and get better.', ko: '다친 영웅들이 쉬면서 낫는 곳.', vi: 'Nơi các anh hùng bị thương nghỉ ngơi và hồi phục.' }],
    ['hunter_s_cabin', 15, 33.6, { en: 'A wooden home of someone who tracks animals.', ko: '동물 발자국을 쫓는 사람의 나무집.', vi: 'Ngôi nhà gỗ của người lần theo dấu thú.' }],
    ['tavern', 24, 33.6, { en: 'Noisy, cozy, and full of cards and chips.', ko: '시끌벅적하고 카드와 칩이 가득한 곳.', vi: 'Ồn ào, ấm cúng, đầy bài và chip.' }],
    ['kitchen', 33.5, 33.6, { en: 'Something always smells yummy here.', ko: '언제나 맛있는 냄새가 나는 곳.', vi: 'Ở đây lúc nào cũng thơm mùi đồ ăn.' }],
    ['lumber_yard', 15, 43.6, { en: 'Logs and planks are piled up high.', ko: '통나무와 널빤지가 잔뜩 쌓인 곳.', vi: 'Gỗ tròn và ván gỗ chất cao.' }],
    ['power_plant', 24, 43.6, { en: 'It gives the whole town its electricity.', ko: '마을 전체에 전기를 주는 곳.', vi: 'Nơi cấp điện cho cả thị trấn.' }],
    ['assembly_hall', 33.5, 43.6, { en: 'A big hall for big meetings.', ko: '큰 회의를 여는 커다란 건물.', vi: 'Một hội trường lớn cho những cuộc họp lớn.' }],
    ['black_market', 6.5, 60.6, { en: 'Shh... things are traded in secret here.', ko: '쉿... 몰래 물건을 사고파는 곳.', vi: 'Suỵt... nơi mua bán bí mật.' }],
    ['armory', 6.5, 76.6, { en: 'Where the weapons are kept safe.', ko: '무기를 안전하게 보관하는 곳.', vi: 'Nơi cất giữ vũ khí an toàn.' }],
    ['radar', 24.5, 60.6, { en: 'A dish that watches the sky all day.', ko: '하루 종일 하늘을 살피는 접시 안테나.', vi: 'Chiếc chảo ăng-ten canh trời cả ngày.' }],
    ['warehouse', 32, 60.6, { en: 'Boxes, boxes, and more boxes.', ko: '상자, 상자, 또 상자.', vi: 'Thùng, thùng và thêm nhiều thùng.' }],
    ['alliance_hall', 19, 69.6, { en: 'The home of our alliance, where we gather.', ko: '우리 연맹이 모이는 회관.', vi: 'Ngôi nhà của liên minh, nơi chúng ta tụ họp.' }],
    ['medical_workshop', 30, 68.6, { en: 'Bandages and medicine are made here.', ko: '붕대와 약을 만드는 곳.', vi: 'Nơi làm băng gạc và thuốc.' }],
    ['radio_station', 55.5, 60.6, { en: 'Beep... beep... messages fly through the air.', ko: '삐... 삐... 무전이 오가는 곳.', vi: 'Bíp... bíp... tin nhắn bay qua không trung.' }],
    ['exploration_camp', 44.5, 67.6, { en: 'Explorers pitch their tents here.', ko: '탐험가들이 텐트를 치는 곳.', vi: 'Các nhà thám hiểm dựng lều ở đây.' }],
    ['research_lab', 55, 68.6, { en: 'Scientists mix strange things here.', ko: '과학자들이 이상한 것을 섞어 보는 곳.', vi: 'Các nhà khoa học pha trộn những thứ lạ.' }],
    ['special_mission', 66, 60.6, { en: 'Top secret jobs start here.', ko: '일급 비밀 임무가 시작되는 곳.', vi: 'Nhiệm vụ tối mật bắt đầu ở đây.' }],
    ['training_ground', 73, 60.6, { en: 'Run, jump, train! Get stronger here.', ko: '달리고 뛰고 훈련! 강해지는 곳.', vi: 'Chạy, nhảy, luyện tập! Mạnh hơn ở đây.' }],
    ['helipad', 73, 68.6, { en: 'Whirr! Helicopters land here.', ko: '두두두! 헬리콥터가 내려앉는 곳.', vi: 'Phành phạch! Trực thăng hạ cánh ở đây.' }],
    ['garage', 66, 76.6, { en: 'Where the cars take a nap.', ko: '자동차들이 낮잠 자는 곳.', vi: 'Nơi những chiếc xe ngủ trưa.' }],
    ['library', 73, 76.6, { en: 'Shelves and shelves of books.', ko: '책장마다 책이 가득한 곳.', vi: 'Những kệ sách đầy ắp.' }],
    ['military_center', 66, 84.6, { en: 'Generals plan their moves here.', ko: '장군들이 작전을 짜는 곳.', vi: 'Các tướng lên kế hoạch ở đây.' }],
    ['emergency_center', 73, 84.6, { en: 'Call here when something goes wrong!', ko: '큰일이 나면 연락하는 곳!', vi: 'Gọi tới đây khi có chuyện!' }],
    ['fountain', 6, 22.6, { en: 'Water jumps up and splashes down.', ko: '물이 솟아올랐다가 떨어지는 곳.', vi: 'Nước phun lên rồi rơi xuống.' }],
    ['arena', 16.5, 24.6, { en: 'A cage where fighters meet.', ko: '싸움꾼들이 만나는 철창.', vi: 'Chiếc lồng nơi các võ sĩ gặp nhau.' }],
    ['rally_plaza', 50, 76, { en: 'The square where we fight the big zombie boss.', ko: '다 같이 좀비 보스와 싸우는 광장.', vi: 'Quảng trường nơi cùng đánh trùm zombie.' }],
    ['fishing_spot', 88.5, 66.5, { en: 'Cast your line and wait for a bite.', ko: '낚싯줄을 던지고 입질을 기다리는 곳.', vi: 'Thả câu và chờ cá cắn.' }],
    ['city_gate', 39, 92.6, { en: 'The big gate where guests come into town.', ko: '손님들이 마을로 들어오는 큰 문.', vi: 'Cổng lớn nơi khách vào thị trấn.' }],
    ['arcade', 28.5, 32.6, { en: 'A machine that goes beep-boop with games inside.', ko: '삑뽁 소리 나는 게임 기계.', vi: 'Cỗ máy kêu bíp bốp, bên trong toàn trò chơi.' }],
    ['mailbox', 57.5, 37.5, { en: 'Drop your ideas in here!', ko: '아이디어를 넣는 상자!', vi: 'Bỏ ý tưởng của bạn vào đây!' }],
    ['valp_tower', 45.5, 38.6, { en: 'The tallest lighthouse in town.', ko: '마을에서 가장 높은 등대.', vi: 'Ngọn hải đăng cao nhất thị trấn.' }]
  ];
  const SIDES = [['W', -2.6, 0.5], ['E', 2.6, 0.5], ['S', 0, 2.3], ['W', -3.4, 1.2], ['E', 3.4, 1.2], ['S', 0.8, 3]];
  const BOARD = { tx: 42, ty: 55 };               // tile of the board's feet (City Hall Plaza, left of where you arrive)

  let o = null, imgs = {}, spot = null;
  let week = '', targets = [], step = 0, started = false, done = false;   // step 0-4 = looking for scroll k+1, 5 = the chest
  let serverOk = false, board = { finders: [], last: [] }, busy = false, lastLoad = -99, nameShown = -1;
  const fx = [];
  const T = () => o.T;
  const now = () => { try { return o.time(); } catch (e) { return 0; } };

  // ---------- the week and its spots ----------
  function weekStart(d) {                         // Monday 00:00 UTC of the week of d
    const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7));
    return x;
  }
  function rng(seed) {                            // mulberry32 on a string hash
    let h = 1779033703;
    for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const D = () => window.TOWN_DATA;
  const freeTile = (tx, ty) => { const r = D().solid[ty]; return !!r && r[tx] === '0'; };
  // a hiding point next to a place: the tile and its 4 neighbours must be open ground, away from other things
  function hidePoint(pl, r) {
    const order = SIDES.map(s => [s, r()]).sort((a, b) => a[1] - b[1]).map(a => a[0]);
    for (const [side, dx, dy] of order) {
      const x = pl[1] + dx, y = pl[2] + dy, tx = Math.floor(x), ty = Math.floor(y);
      if (!(freeTile(tx, ty) && freeTile(tx - 1, ty) && freeTile(tx + 1, ty) && freeTile(tx, ty - 1) && freeTile(tx, ty + 1))) continue;
      if (o.spots.some(s => s !== spot && Math.hypot(s.px / T() - x, s.py / T() - y) < 1.3)) continue;
      return { x: tx + 0.5, y: ty + 0.7, side };
    }
    return null;
  }
  function pickTargets(wk) {
    const r = rng('valp-hunt-' + wk), pool = PLACES.slice();
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const out = [];
    let prev = { x: BOARD.tx, y: BOARD.ty };
    for (const minGap of [14, 9, 0]) {            // spread out: each spot far from the one before (relax if needed)
      for (const pl of pool) {
        if (out.length >= 6) break;
        if (out.some(t => t.id === pl[0])) continue;
        const h = hidePoint(pl, r);
        if (!h || Math.hypot(h.x - prev.x, h.y - prev.y) < minGap) continue;
        out.push({ id: pl[0], riddle: pl[3], ...h }); prev = h;
      }
    }
    return out.slice(0, 6);
  }

  // ---------- saving progress on this device ----------
  const KEY = 'valp_hunt';
  let lastWeekCheck = 0;
  function loadProgress() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); if (s.w === week) { step = Math.min(5, +s.s || 0); started = !!s.on; done = !!s.d; } } catch (e) { /* ignore */ }
  }
  function saveProgress() { try { localStorage.setItem(KEY, JSON.stringify({ w: week, s: step, on: started, d: done })); } catch (e) { /* ignore */ } }

  async function load() {
    lastLoad = now();
    try {
      const r = await o.rpc('get_hunt');
      board = { finders: r.finders || [], last: r.last || [] };
      serverOk = true;
      if (r.mine && !o.isGuest) { done = true; step = 5; started = true; saveProgress(); }
    } catch (e) { console.warn('hunt list off', e); }
  }

  async function init(opts) {
    o = opts;
    const [b, c, s] = await Promise.all(['board', 'chest', 'scroll'].map(n => o.loadImg('images/town/hunt_' + n + '.png')));
    imgs = { board: b, chest: c, scroll: s };
    if (!b) return false;
    o.setSolid(BOARD.tx, BOARD.ty, 1);
    spot = { id: 'hunt_board', hunt: true, px: (BOARD.tx + 0.5) * T(), py: (BOARD.ty + 1.5) * T(), rad: 1.3 * T(), name: 'TREASURE HUNT' };
    o.spots.push(spot);
    week = weekStart(new Date()).toISOString().slice(0, 10);
    targets = pickTargets(week);
    loadProgress();
    await load();
    showToast();
    makeButton();
    return true;
  }

  function showToast() {
    if (started) return;
    const key = 'valp_hunt_toast';
    try { if (localStorage.getItem(key) === week) return; localStorage.setItem(key, week); } catch (e) { /* ignore */ }
    const d = document.createElement('div');
    d.textContent = L(TX.toast);
    d.className = 'townToast'; d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);max-width:min(92vw,520px);z-index:30;'
      + 'background:rgba(40,30,15,.95);color:#fff;border:2px solid #e0a84e;border-radius:10px;padding:10px 14px;'
      + 'font:13px/1.45 Galmuri11,Trebuchet MS,sans-serif;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.4);cursor:pointer;transition:opacity .6s';
    d.onclick = () => d.remove();
    setTimeout(() => { if (!started) document.body.appendChild(d); }, 10500);      // after the Christmas toast, if any
    setTimeout(() => { d.style.opacity = '0'; }, 19500);
    setTimeout(() => d.remove(), 20200);
  }

  // a small 🗺️ button on screen while you hunt: shows the clue you are on, from anywhere
  let btn = null;
  function makeButton() {
    const hud = document.getElementById('hud'); if (!hud) return;
    btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'huntBtn'; btn.className = 'btn';
    btn.style.cssText = 'background:#5a3c1a;color:#ffe2a8;border-color:#e0a84e';
    btn.title = L(TX.hudBtn);
    btn.onclick = () => openPanel();
    const g = document.getElementById('guideBtn');
    hud.insertBefore(btn, g ? g.nextSibling : null);
    refreshButton();
  }
  function refreshButton() {
    if (!btn) return;
    const want = !started || done;
    if (btn.hidden !== want) btn.hidden = want;
    const txt = '🗺️ ' + (step >= 5 ? '💰' : (step + 1) + '/5');
    if (btn.textContent !== txt) btn.textContent = txt;
  }

  const push = (x, y, text, color) => fx.push({ x, y, text, color: color || '#ffd166', born: now() });
  const target = () => targets[step];
  const placeName = id => {
    const n = window.TOWN_TEXT && TOWN_TEXT.names && TOWN_TEXT.names[id];
    return n ? L(n) : id.replace(/_/g, ' ');
  };

  // ---------- walking over the scroll / chest ----------
  function update(p) {
    if (now() - lastWeekCheck > 30) {           // stayed in town past Monday 00:00 UTC: start the new week's hunt
      lastWeekCheck = now();
      const wk = weekStart(new Date()).toISOString().slice(0, 10);
      if (wk !== week) { week = wk; targets = pickTargets(week); step = 0; started = false; done = false; nameShown = -1; loadProgress(); load(); }
    }
    refreshButton();
    if (now() - lastLoad > 90 && !document.hidden) load();
    if (!started || done || busy) return;
    const tg = target(); if (!tg) return;
    if (Math.hypot(tg.x * T() - p.x, tg.y * T() - p.y) > 0.8 * T()) return;
    if (step < 5) {
      step++; nameShown = -1; saveProgress();
      push(tg.x * T(), tg.y * T() - 40, L(TX.found).replace('{k}', step));
      const msg = L(TX.found).replace('{k}', step);
      setTimeout(() => openPanel(msg), 500);
    } else openChest(tg);
  }

  async function openChest(tg) {
    busy = true; done = true; saveProgress();
    push(tg.x * T(), tg.y * T() - 46, L(TX.open), '#ffe066');
    for (let i = 0; i < 14; i++) push(tg.x * T() + (Math.random() - 0.5) * 60, tg.y * T() - 20 - Math.random() * 30, ['💰', '✨', '💎', '🪙'][i % 4], '#fff');
    let msg = L(TX.open);
    if (!o.isGuest) {
      try {
        const r = await o.rpc('find_treasure');
        if (r && r.rank) msg = L(TX.open) + ' ' + L(TX.rankMsg).replace('{n}', r.rank);
        await load();
      } catch (e) { console.warn(e); if (serverOk) msg += ' ' + L(TX.fail).replace('{err}', (e && e.message) || e); }
    }
    busy = false;
    setTimeout(() => openPanel(msg), 900);
  }

  // ---------- the board / clue panel ----------
  const spotName = () => L(TX.board);
  function interact() {
    if (!started) { started = true; step = 0; saveProgress(); }
    openPanel();
  }
  function timeLeft() {
    const end = weekStart(new Date()); end.setUTCDate(end.getUTCDate() + 7);
    const h = Math.max(0, Math.floor((end - Date.now()) / 3600e3));
    return h >= 24 ? L(TX.day).replace('{n}', Math.floor(h / 24)).replace('{h}', h % 24) : L(TX.hours).replace('{h}', h);
  }
  function openPanel(extra) {
    const esc = o.esc;
    const a = new Date(week + 'T00:00:00Z'), b = new Date(a); b.setUTCDate(b.getUTCDate() + 6);
    const lc = { ko: 'ko-KR', vi: 'vi-VN' }[VALPLang.get()] || 'en-US';
    const fmt = d => d.toLocaleDateString(lc, { month: 'short', day: 'numeric', timeZone: 'UTC' });
    let html = '';
    if (extra) html += `<p style="font-size:15px"><b>${esc(extra)}</b></p>`;
    if (!started || done) html += `<p class="hint">${esc(L(TX.intro))}</p>`;
    html += `<p class="hint">${esc(L(TX.week).replace('{a}', fmt(a)).replace('{b}', fmt(b)).replace('{left}', timeLeft()))}</p>`;
    if (done) html += `<p><b>${esc(L(TX.doneMsg))}</b></p>`;
    else if (started && target()) {
      const tg = target(), last = step >= 5;
      const side = L(TX['side' + tg.side]);
      html += `<div style="background:#f3e2b8;color:#3a2a12;border:3px solid #8a5a2b;border-radius:8px;padding:10px 12px;margin:8px 0">`
        + `<div style="font-weight:bold;margin-bottom:4px">📜 ${esc(last ? L(TX.clueLast) : L(TX.clueN).replace('{k}', step + 1))}</div>`
        + `<div style="font-size:15px">${esc(L(tg.riddle))}</div>`
        + `<div style="margin-top:4px">${esc(L(last ? TX.lookChest : TX.look).replace('{side}', side))}</div>`
        + (nameShown === step ? `<div style="margin-top:6px;color:#7a3d00">${esc(L(TX.placeIs).replace('{name}', placeName(tg.id)))}</div>`
          : `<button class="btn small ghost" type="button" id="huntName" style="margin-top:6px">${esc(L(TX.showName))}</button>`)
        + `</div>`;
      html += `<div style="display:flex;gap:4px;margin:4px 0">${[0, 1, 2, 3, 4, 5].map(i => `<span style="flex:1;text-align:center;padding:3px 0;border-radius:5px;background:${i < step ? '#3fae5a' : i === step ? '#e0a84e' : '#2a2f45'}">${i < 5 ? '📜' : '💰'}</span>`).join('')}</div>`;
    }
    if (o.isGuest) html += `<p class="hint">${esc(L(TX.guestNote))}</p>`;
    html += `<p style="margin-top:10px"><b>${esc(L(TX.explorers))}</b></p>`;
    if (!serverOk) html += `<p class="hint">${esc(L(TX.off))}</p>`;
    else if (!board.finders.length) html += `<p class="hint">${esc(L(TX.nobody))}</p>`;
    else html += `<ol style="margin:4px 0 0 18px;padding:0">` + board.finders.map((r, i) => `<li>${i < 3 ? ['🥇', '🥈', '🥉'][i] + ' ' : ''}${esc(r.n)}</li>`).join('') + '</ol>';
    if (serverOk && board.last.length) html += `<p class="hint" style="margin-top:8px">${esc(L(TX.lastWeek))}: ${board.last.map(r => esc(r.n)).join(', ')}</p>`;
    o.openPanel(L(TX.title), html);
    const nb = document.getElementById('huntName');
    if (nb) nb.onclick = () => { nameShown = step; openPanel(extra); };
  }

  // ---------- drawing ----------
  const near = (tg, pp, d) => Math.hypot(tg.x * T() - pp.x, tg.y * T() - pp.y) < d * T();
  function draw(list) {
    const ctx = o.ctx, t = now(), Tt = T();
    if (imgs.board) {
      const im = imgs.board, x = Math.round((BOARD.tx + 0.5) * Tt - im.width / 2), y = (BOARD.ty + 1) * Tt - im.height;
      list.push({ y: (BOARD.ty + 1) * Tt - 2, x: 0, building: true, draw: () => ctx.drawImage(im, x, y) });
    }
    const tg = target(), pp = o.player();
    if (!started || done || !tg || !near(tg, pp, 7)) return;     // only the spot you are looking for, once you are close
    const im = step < 5 ? imgs.scroll : imgs.chest; if (!im) return;
    const bob = step < 5 ? Math.round(Math.sin(t * 3) * 2) : 0;
    const x = Math.round(tg.x * Tt - im.width / 2), y = Math.round(tg.y * Tt - im.height + 4 + bob);
    list.push({ y: tg.y * Tt - 4, x: tg.x * Tt, building: true, draw: () => ctx.drawImage(im, x, y) });
  }

  function drawScreen(toS) {
    const ctx = o.ctx, t = now(), tg = target(), pp = o.player();
    if (started && !done && tg) {
      if (near(tg, pp, 7)) {                                       // sparkles over the scroll / chest
        const [sx, sy] = toS(tg.x * T() + 12, tg.y * T() - 28);
        ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 5); ctx.fillText('✨', sx, sy); ctx.globalAlpha = 1;
      }
      const d = Math.hypot(tg.x * T() - pp.x, tg.y * T() - pp.y) / T();   // hot / cold over my head
      const [hx, hy] = toS(pp.x, pp.y - 70);
      o.tag(hx, hy - 4, L(d < 6 ? TX.hot : d < 16 ? TX.warm : TX.cold), d < 6 ? '#ff9b5a' : d < 16 ? '#ffd166' : '#9fd8ff');
    }
    for (let i = fx.length - 1; i >= 0; i--) {
      const f = fx[i], age = t - f.born;
      if (age > 2.8) { fx.splice(i, 1); continue; }
      const [sx, sy] = toS(f.x, f.y);
      ctx.globalAlpha = Math.min(1, (2.8 - age) / 0.6);
      o.tag(sx, sy - age * 14, f.text, f.color);
      ctx.globalAlpha = 1;
    }
  }

  function minimap(ctx, mx, my, s) {
    const x = mx + (BOARD.tx + 0.5) * T() * s, y = my + (BOARD.ty + 1) * T() * s;
    ctx.fillStyle = '#e0a84e'; ctx.fillRect(x - 2, y - 3, 4, 4);   // the board (the hidden spots are not shown)
  }

  // for tests: VALPHunt._debug()
  const _debug = wk => ({ week, step, started, done, targets: (wk ? pickTargets(wk) : targets).map(t => ({ id: t.id, x: t.x, y: t.y, side: t.side })) });
  return { init, update, spotName, interact, draw, drawScreen, minimap, _debug };
})();
