// VALP Town - Fruckee's Big Hop (platform.html), a side-view platform adventure (2026-12-20).
//
// Frank stole the town's golden flies. Run, jump and lick your way through 6 worlds (3 stages each) and beat Frank
// on the roof of VALP Tower. Solo, no server, guests can play.
//   2026-12-21: worlds 4 Snowy Mountain (wind gusts, snowball rollers), 5 Under the Sea (you swim, jellyfish, bubble
//   vents), 6 VALP Tower Top (fans, lifts, a long drop); one hidden ⭐ star per stage (fake walls); a world-select map.
//
//   Move ← → / A D, jump Space / Z / W / ↑ (hold for a higher jump), tongue X / J / K, pause P / Esc.
//   Phone: ◀ ▶ on the left, 👅 and JUMP on the right (js/touchpad.js buttons).
//   Tongue: licks small enemies and items, and zips you to the red-berry hooks (it aims at the nearest hook ahead).
//   Hearts: 3. Water / goo / pits cost one heart (back to the last safe spot); 0 hearts = back to the checkpoint flag.
//   Boss: stomp Frank while he is dizzy after crashing into a wall, or lick one of his goo blobs and spit it back.
//
//   Save (this device): 'valp_platform_save' {st: {'1-1': {c: 1, m: golden-fly bitmask, t: best ms, o: best clovers, s: 1 = star}}, boss: {c, t}}
//   'valp_platform_stars' = hidden stars found (0..18).
//   'valp_best_platform' = golden flies found (shown on the arcade card), 'valp_platform_char' = chosen character.
//   Test hooks: window.__platform (start, state, step); ?test=1 unlocks every stage.
//   Stages live in js/platform_levels.js. Art: character walk sheets + Frank / zombie sprites from the town; the rest
//   is simple shapes drawn in code and emoji.
(() => {
  'use strict';
  const W = 480, H = 272, T = 16, ROWS = 17;   // W = the boss room's width (the view can be wider: VW)
  let VW = W;                                   // how wide the view is: 480..640, it follows the screen's shape
  const GRAV = 1700, JUMP_V = -500, RUN = 150, MAXFALL = 620;
  const SAVE_KEY = 'valp_platform_save', BEST_KEY = 'valp_best_platform', STAR_KEY = 'valp_platform_stars', CHAR_KEY = 'valp_platform_char', MUTE_KEY = 'valp_platform_mute';
  const HOOK_RANGE = 140;
  const $ = id => document.getElementById(id);
  const TEST = /[?&]test=1/.test(location.search);

  // ---------- texts ----------
  VALPLang.add({
    en: {
      'pf.title': '🍀 Fruckee\'s Big Hop', 'pf.story': 'Frank stole VALP Town\'s <b>golden flies</b>! Run, jump and lick through <b>6 worlds</b>, then beat Frank on the roof of VALP Tower.',
      'pf.pick': 'Who goes?', 'pf.map': 'World map', 'pf.w1': 'Lily Meadow', 'pf.w2': 'Snowflake Hills', 'pf.w3': 'Frank\'s Factory',
      'pf.w4': 'Snowy Mountain', 'pf.w5': 'Under the Sea', 'pf.w6': 'VALP Tower Top', 'pf.w7': 'Tower Roof',
      'pf.wLocked': '🔒 Clear the world before to open this one.', 'pf.tapWorld': 'Tap a world on the map',
      'pf.starsTot': '⭐ {n} / {m} hidden stars', 'pf.starGot': '⭐ Hidden star found!', 'pf.starNo': '⭐ Hidden star: not yet... look for cracked walls!',
      'pf.allStars': '🌟 Star hero! You found every hidden star.', 'pf.wind': '💨 Wind!',
      'pf.boss': '👹 Boss: Frank', 'pf.locked': 'Clear the stage before to open this one.',
      'pf.controls': 'PC: <b>← →</b> move · <b>Space</b> jump (hold = higher) · <b>X</b> tongue · <b>P</b> pause.<br>Phone: ◀ ▶ on the left, 👅 and JUMP on the right.',
      'pf.howto': '👅 The tongue licks bugs and items, and zips you to red-berry hooks. 🚩 Flags save your spot. ✨ Find 3 golden flies in each stage, and ⭐ one hidden star behind a secret wall!',
      'pf.back': 'Back to town', 'pf.feedback': '💬 Feedback', 'pf.paused': '⏸ Paused', 'pf.resume': '▶ Keep going', 'pf.toMap': '🗺️ Stages',
      'pf.retry': '↻ Again', 'pf.next': '▶ Next stage', 'pf.clear': '🎉 Stage clear!', 'pf.newTime': 'New best time!', 'pf.stars': '✨ Golden flies: {n} / 3',
      'pf.clovers': '🍀 Clovers: {n} / {m}', 'pf.time': '⏱ {t}', 'pf.bestT': 'best {t}', 'pf.total': '✨ {n} / {m} golden flies found',
      'pf.ouch': 'Ouch!', 'pf.oops': 'Back to the flag!', 'pf.check': 'Saved here!', 'pf.boing': 'Boing!', 'pf.tough': 'Too tough!',
      'pf.dizzy': 'Now! Stomp him!', 'pf.spit': 'Spit it! (👅)', 'pf.gulp': 'Gulp!', 'pf.rage': 'Frank is angry!',
      'pf.bossIn': 'Frank: "These golden flies are MINE!"', 'pf.bossTip': 'Tip: make him crash into a wall, then stomp his head. Or lick his goo and spit it back!',
      'pf.win': '🏆 You beat Frank!', 'pf.winSub': 'Frank ran away and the golden flies are back in VALP Town. Thank you, hero!',
      'pf.s.move': '→ Go right! Jump: Space / JUMP (hold to jump higher)', 'pf.s.clover': '🍀 Collect clovers. 🐞 Jump on bugs, or lick them with 👅 (X)!',
      'pf.s.gold': '✨ 3 golden flies hide in every stage. Can you find them all?', 'pf.s.hook': '👅 Jump, then press the tongue near a red-berry hook to zip across!',
      'pf.s.mush': '🍄 Bounce on the mushroom to jump really high', 'pf.s.ice': '🧊 Ice is slippery! Start braking early',
      'pf.s.crumble': '❄️ Cracked snow blocks fall after you stand on them. Keep moving!', 'pf.s.icicle': '⚠️ Icicles fall when you walk under them. Run!',
      'pf.s.conv': '⚙️ Conveyor belts push you along', 'pf.s.zombie': '🧟 Zombies are too big to lick. Stomp them!',
      'pf.s.spike': '⚠️ Spikes hurt! Use the ledges', 'pf.s.crush': '⚠️ Crushers slam down. Wait, then run under!',
      'pf.s.star': '⭐ Every stage hides one star behind a fake wall. Cracked walls are worth a look... (try the back of this hill!)',
      'pf.s.wind': '💨 Strong wind blows you back. When snow streaks appear, wait on solid ground!',
      'pf.s.roll': '⛄ Snowballs roll down the mountain. Jump over them, or stomp them!',
      'pf.s.swim': '🫧 Under the sea you swim! Tap JUMP again and again to swim up. Don\'t sink into the deep.',
      'pf.s.jelly': '🪼 Jellyfish sting from the side, but you can bounce on their heads!',
      'pf.s.bubble': '🫧 Bubble vents push you up high', 'pf.s.fan': '🌀 Stand over a fan and it blows you up into the sky',
      'pf.s.lift': '🛗 Ride the lifts across. Wait for a good moment!',
      'pf.jump': 'JUMP', 'pf.tongue': 'TONGUE', 'pf.hp': 'FRANK'
    },
    ko: {
      'pf.title': '🍀 프럭키 대모험', 'pf.story': '프랭크가 VALP 마을의 <b>황금 파리</b>를 훔쳐 갔어요! 달리고, 뛰고, 혀를 날려서 <b>6개의 세계</b>를 지나 VALP 타워 옥상의 프랭크를 혼내 주세요.',
      'pf.pick': '누가 갈까요?', 'pf.map': '월드 지도', 'pf.w1': '연잎 들판', 'pf.w2': '눈꽃 언덕', 'pf.w3': '프랭크 공장',
      'pf.w4': '눈 덮인 산', 'pf.w5': '바닷속', 'pf.w6': 'VALP 타워 꼭대기', 'pf.w7': '타워 옥상',
      'pf.wLocked': '🔒 앞 세계를 깨면 열려요.', 'pf.tapWorld': '지도에서 세계를 눌러요',
      'pf.starsTot': '⭐ 숨은 별 {n} / {m}', 'pf.starGot': '⭐ 숨은 별을 찾았어요!', 'pf.starNo': '⭐ 숨은 별: 아직... 금 간 벽을 찾아봐요!',
      'pf.allStars': '🌟 별 영웅! 숨은 별을 모두 찾았어요.', 'pf.wind': '💨 바람!',
      'pf.boss': '👹 보스: 프랭크', 'pf.locked': '앞 스테이지를 깨면 열려요.',
      'pf.controls': 'PC: <b>← →</b> 이동 · <b>Space</b> 점프 (길게 = 더 높이) · <b>X</b> 혀 · <b>P</b> 일시정지.<br>휴대폰: 왼쪽 ◀ ▶, 오른쪽 👅 와 JUMP.',
      'pf.howto': '👅 혀로 벌레와 아이템을 낚아채고, 빨간 열매 고리에 걸면 휙 날아가요. 🚩 깃발은 중간 저장. ✨ 스테이지마다 황금 파리 3마리, 그리고 비밀 벽 뒤에 ⭐ 숨은 별 1개가 있어요!',
      'pf.back': '마을로', 'pf.feedback': '💬 의견', 'pf.paused': '⏸ 일시정지', 'pf.resume': '▶ 계속하기', 'pf.toMap': '🗺️ 스테이지',
      'pf.retry': '↻ 다시', 'pf.next': '▶ 다음 스테이지', 'pf.clear': '🎉 스테이지 클리어!', 'pf.newTime': '최고 기록!', 'pf.stars': '✨ 황금 파리: {n} / 3',
      'pf.clovers': '🍀 클로버: {n} / {m}', 'pf.time': '⏱ {t}', 'pf.bestT': '최고 {t}', 'pf.total': '✨ 황금 파리 {n} / {m} 찾음',
      'pf.ouch': '아야!', 'pf.oops': '깃발로 돌아가요!', 'pf.check': '여기 저장!', 'pf.boing': '띠용!', 'pf.tough': '너무 단단해!',
      'pf.dizzy': '지금! 머리를 밟아요!', 'pf.spit': '뱉어요! (👅)', 'pf.gulp': '꿀꺽!', 'pf.rage': '프랭크가 화났어요!',
      'pf.bossIn': '프랭크: "황금 파리는 내 거야!"', 'pf.bossTip': '팁: 벽에 쿵 부딪히게 한 뒤 머리를 밟아요. 프랭크의 끈적이를 혀로 받아서 뱉어도 돼요!',
      'pf.win': '🏆 프랭크를 이겼어요!', 'pf.winSub': '프랭크는 도망갔고 황금 파리가 VALP 마을로 돌아왔어요. 고마워요, 영웅!',
      'pf.s.move': '→ 오른쪽으로! 점프: Space / JUMP (길게 누르면 더 높이)', 'pf.s.clover': '🍀 클로버를 모아요. 🐞 벌레는 밟거나 혀(👅, X)로 낚아채요!',
      'pf.s.gold': '✨ 스테이지마다 황금 파리 3마리가 숨어 있어요. 다 찾을 수 있을까요?', 'pf.s.hook': '👅 점프한 뒤 빨간 열매 고리 근처에서 혀를 쓰면 휙 건너가요!',
      'pf.s.mush': '🍄 버섯을 밟으면 아주 높이 뛰어요', 'pf.s.ice': '🧊 얼음은 미끄러워요! 미리 멈추세요',
      'pf.s.crumble': '❄️ 금 간 눈 블록은 밟으면 무너져요. 멈추지 말고 달려요!', 'pf.s.icicle': '⚠️ 고드름은 밑으로 지나가면 떨어져요. 뛰어요!',
      'pf.s.conv': '⚙️ 컨베이어 벨트가 몸을 밀어요', 'pf.s.zombie': '🧟 좀비는 너무 커서 혀로 못 먹어요. 밟아요!',
      'pf.s.spike': '⚠️ 가시는 아파요! 발판을 써요', 'pf.s.crush': '⚠️ 프레스가 쿵 내려와요. 기다렸다가 지나가요!',
      'pf.s.star': '⭐ 스테이지마다 가짜 벽 뒤에 별이 하나 숨어 있어요. 금 간 벽을 잘 봐요... (이 언덕 뒤쪽도!)',
      'pf.s.wind': '💨 센 바람이 뒤로 밀어요. 눈보라 줄이 보이면 땅 위에서 기다려요!',
      'pf.s.roll': '⛄ 눈덩이가 산에서 굴러와요. 뛰어넘거나 밟아요!',
      'pf.s.swim': '🫧 바닷속에서는 헤엄쳐요! 점프를 여러 번 눌러서 위로. 깊은 바다로 가라앉으면 안 돼요.',
      'pf.s.jelly': '🪼 해파리는 옆에서 닿으면 쏘지만, 머리 위는 통통 밟을 수 있어요!',
      'pf.s.bubble': '🫧 거품 구멍이 위로 쭉 밀어 올려요', 'pf.s.fan': '🌀 선풍기 위에 서면 하늘 높이 날아올라요',
      'pf.s.lift': '🛗 엘리베이터를 타고 건너요. 좋은 때를 기다려요!',
      'pf.jump': '점프', 'pf.tongue': '혀', 'pf.hp': '프랭크'
    },
    vi: {
      'pf.time': '⏱ {t}', 'pf.boing': 'Boing!', 'pf.gulp': 'Ực!', 'pf.hp': 'FRANK',
      'pf.title': '🍀 Cuộc phiêu lưu của Fruckee', 'pf.story': 'Frank đã lấy trộm <b>ruồi vàng</b> của Thị trấn VALP! Chạy, nhảy và dùng lưỡi băng qua <b>6 thế giới</b>, rồi hạ Frank trên nóc Tháp VALP.',
      'pf.pick': 'Ai sẽ đi?', 'pf.map': 'Bản đồ thế giới', 'pf.w1': 'Cánh đồng lá sen', 'pf.w2': 'Đồi hoa tuyết', 'pf.w3': 'Nhà máy của Frank',
      'pf.w4': 'Núi tuyết', 'pf.w5': 'Dưới đáy biển', 'pf.w6': 'Đỉnh Tháp VALP', 'pf.w7': 'Nóc tháp',
      'pf.wLocked': '🔒 Qua thế giới trước để mở.', 'pf.tapWorld': 'Chạm vào một thế giới trên bản đồ',
      'pf.starsTot': '⭐ {n} / {m} ngôi sao ẩn', 'pf.starGot': '⭐ Đã tìm thấy ngôi sao ẩn!', 'pf.starNo': '⭐ Ngôi sao ẩn: chưa có... tìm bức tường nứt!',
      'pf.allStars': '🌟 Anh hùng ngôi sao! Bạn đã tìm hết sao ẩn.', 'pf.wind': '💨 Gió!',
      'pf.boss': '👹 Boss: Frank', 'pf.locked': 'Qua màn trước để mở màn này.',
      'pf.controls': 'Máy tính: <b>← →</b> đi · <b>Space</b> nhảy (giữ = cao hơn) · <b>X</b> lưỡi · <b>P</b> tạm dừng.<br>Điện thoại: ◀ ▶ bên trái, 👅 và NHẢY bên phải.',
      'pf.howto': '👅 Lưỡi bắt bọ và vật phẩm, và kéo bạn tới móc quả đỏ. 🚩 Cờ lưu chỗ. ✨ Mỗi màn có 3 con ruồi vàng và ⭐ một ngôi sao ẩn sau bức tường bí mật!',
      'pf.back': 'Về thị trấn', 'pf.feedback': '💬 Góp ý', 'pf.paused': '⏸ Tạm dừng', 'pf.resume': '▶ Chơi tiếp', 'pf.toMap': '🗺️ Các màn',
      'pf.retry': '↻ Chơi lại', 'pf.next': '▶ Màn tiếp', 'pf.clear': '🎉 Qua màn!', 'pf.newTime': 'Kỷ lục mới!', 'pf.stars': '✨ Ruồi vàng: {n} / 3',
      'pf.clovers': '🍀 Cỏ ba lá: {n} / {m}', 'pf.total': '✨ Đã tìm {n} / {m} ruồi vàng', 'pf.bestT': 'tốt nhất {t}',
      'pf.ouch': 'Á!', 'pf.oops': 'Về lại lá cờ!', 'pf.check': 'Đã lưu!', 'pf.tough': 'Cứng quá!', 'pf.dizzy': 'Ngay bây giờ! Dẫm lên đầu!',
      'pf.spit': 'Nhổ ra! (👅)', 'pf.rage': 'Frank nổi giận!', 'pf.bossIn': 'Frank: "Ruồi vàng là của ta!"',
      'pf.bossTip': 'Mẹo: làm Frank đâm vào tường rồi dẫm lên đầu. Hoặc bắt cục nhớt của Frank rồi nhổ lại!',
      'pf.win': '🏆 Bạn đã hạ Frank!', 'pf.winSub': 'Frank bỏ chạy và ruồi vàng đã về lại Thị trấn VALP. Cảm ơn người hùng!',
      'pf.s.move': '→ Đi sang phải! Nhảy: Space / NHẢY (giữ để nhảy cao hơn)', 'pf.s.clover': '🍀 Nhặt cỏ ba lá. 🐞 Dẫm lên bọ hoặc bắt bằng lưỡi 👅 (X)!',
      'pf.s.gold': '✨ Mỗi màn giấu 3 con ruồi vàng!', 'pf.s.hook': '👅 Nhảy lên rồi dùng lưỡi gần móc quả đỏ để bay qua!',
      'pf.s.mush': '🍄 Nhảy lên nấm để bật thật cao', 'pf.s.ice': '🧊 Băng trơn lắm! Dừng sớm nhé',
      'pf.s.crumble': '❄️ Khối tuyết nứt sẽ rơi khi bạn đứng lên. Chạy tiếp!', 'pf.s.icicle': '⚠️ Cột băng rơi khi bạn đi bên dưới. Chạy!',
      'pf.s.conv': '⚙️ Băng chuyền đẩy bạn đi', 'pf.s.zombie': '🧟 Zombie quá to để liếm. Dẫm lên chúng!',
      'pf.s.spike': '⚠️ Gai nhọn rất đau! Dùng các bậc', 'pf.s.crush': '⚠️ Máy ép đập xuống. Chờ rồi chạy qua!',
      'pf.s.star': '⭐ Mỗi màn giấu một ngôi sao sau bức tường giả. Hãy để ý tường nứt... (thử phía sau ngọn đồi này!)',
      'pf.s.wind': '💨 Gió mạnh đẩy bạn lùi lại. Khi thấy vệt tuyết bay, hãy đứng chờ trên đất!',
      'pf.s.roll': '⛄ Quả cầu tuyết lăn xuống núi. Nhảy qua hoặc dẫm vỡ!',
      'pf.s.swim': '🫧 Dưới biển bạn bơi! Bấm NHẢY nhiều lần để bơi lên. Đừng chìm xuống vực sâu.',
      'pf.s.jelly': '🪼 Sứa chích khi chạm bên hông, nhưng bạn có thể nảy trên đầu sứa!',
      'pf.s.bubble': '🫧 Lỗ bong bóng đẩy bạn lên cao', 'pf.s.fan': '🌀 Đứng trên quạt để bay lên trời',
      'pf.s.lift': '🛗 Đi thang máy qua. Chờ lúc thích hợp!',
      'pf.jump': 'NHẢY', 'pf.tongue': 'LƯỠI'
    }
  });
  const t = (k, v) => VALPLang.t(k, v);

  // ---------- save ----------
  let SAVE = { st: {}, boss: {} };
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (s && s.st) SAVE = { st: s.st, boss: s.boss || {} }; } catch (e) { /* ignore */ }
  const IDS = PF_LEVELS.ids;
  const bits = m => { let n = 0; for (let i = 0; i < 3; i++) if (m & (1 << i)) n++; return n; };
  const totalStars = () => IDS.reduce((a, id) => a + bits((SAVE.st[id] || {}).m || 0), 0);     // golden flies
  const hiddenStars = () => IDS.reduce((a, id) => a + ((SAVE.st[id] || {}).s ? 1 : 0), 0);   // ⭐ secret stars
  function store() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE));
      localStorage.setItem(BEST_KEY, String(totalStars()));
      localStorage.setItem(STAR_KEY, String(hiddenStars()));
    } catch (e) { /* private mode */ }
  }
  const cleared = id => id === 'boss' ? !!SAVE.boss.c : !!(SAVE.st[id] && SAVE.st[id].c);
  function unlocked(id) {
    if (TEST) return true;
    if (id === 'boss') return cleared(IDS[IDS.length - 1]) || !!SAVE.boss.c;   // (beat Frank before worlds 4-6 came)
    const i = IDS.indexOf(id);
    return i <= 0 || cleared(IDS[i - 1]);
  }
  const fmtT = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}.${Math.floor((ms % 1000) / 100)}`; };

  // ---------- characters ----------
  const CHARS = [
    ['fruckee', 'Fruckee', '프럭키'], ['blue_rabbit', 'Blue Rabbit', '파란토끼'], ['hohoia', 'Hohoia', '호호이아'],
    ['gaebulbul', 'Gaebulbul', '개불불'], ['dont_sleeping', 'dont sleeping', 'dont sleeping'], ['tamgu', 'Tamgu', '탐구'],
    ['jummy1', 'Jummy 1', '젤리1'], ['jummy2', 'Jummy 2', '젤리2'], ['little_ghost', 'Little Ghost', '꼬마유령'],
    ['nuugets', 'Nuugets', '너겟'], ['dunkin', 'Dunkin', '던킨'], ['caster', 'Caster', '캐스터']
  ];
  let charId = 'fruckee';
  try { const c = localStorage.getItem(CHAR_KEY); if (CHARS.some(x => x[0] === c)) charId = c; } catch (e) { /* ignore */ }
  const sheets = {};
  CHARS.forEach(([id]) => { const im = new Image(); im.src = `images/character/${id}_walk.png`; sheets[id] = im; });
  const img = src => { const im = new Image(); im.src = src; return im; };
  const IMG = {
    frank: img('images/raid/frank.png'), frankW: img('images/raid/frank_windup.png'),
    rage: img('images/raid/frank_rage.png'), rageW: img('images/raid/frank_rage_windup.png'),
    zombie: img('images/raid/raid_walker.png'), spitter: img('images/raid/raid_spitter.png')
  };
  const ok = im => im.complete && im.naturalWidth > 0;

  function buildChars() {
    const box = $('chars'); box.innerHTML = '';
    CHARS.forEach(([id, en, ko]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = id === charId ? 'on' : '';
      const c = document.createElement('canvas'); c.width = 32; c.height = 32;
      const draw = () => { const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, 32, 32); g.drawImage(sheets[id], 0, 64, 32, 32, 0, 0, 32, 32); };
      if (sheets[id].complete) draw(); else sheets[id].addEventListener('load', draw);
      sheets[id].addEventListener('error', () => b.remove());
      const s = document.createElement('span'); s.textContent = VALPLang.get() === 'ko' ? ko : en;
      b.append(c, s);
      b.onclick = () => { charId = id; try { localStorage.setItem(CHAR_KEY, id); } catch (e) { /* ignore */ } buildChars(); sfx('pick'); };
      box.appendChild(b);
    });
  }

  // ---------- sound (tiny Web Audio blips, no files) ----------
  let actx = null, muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (e) { /* ignore */ }
  function tone(f0, f1, dur, type = 'square', vol = 0.05, delay = 0) {
    if (muted) return;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const now = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(f0, now); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), now + dur);
      g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      o.connect(g).connect(actx.destination); o.start(now); o.stop(now + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  function sfx(k, n = 0) {
    const up = Math.pow(1.06, Math.min(12, n));
    if (k === 'jump') tone(240, 480, 0.11, 'square', 0.04);
    else if (k === 'spring') { tone(280, 900, 0.25, 'square', 0.05); tone(560, 1400, 0.2, 'triangle', 0.04, 0.07); }
    else if (k === 'clover') tone(1046 * up, 1568 * up, 0.07, 'square', 0.03);
    else if (k === 'gold') [784, 988, 1175, 1568].forEach((f, i) => tone(f, f, 0.1, 'square', 0.04, i * 0.06));
    else if (k === 'stomp') { tone(200, 60, 0.13, 'sawtooth', 0.05); tone(500 * up, 1000 * up, 0.1, 'square', 0.035, 0.04); }
    else if (k === 'lick') tone(500, 900, 0.08, 'triangle', 0.05);
    else if (k === 'zip') tone(300, 1200, 0.2, 'sawtooth', 0.03);
    else if (k === 'hurt') tone(520, 90, 0.35, 'sawtooth', 0.055);
    else if (k === 'splash') { tone(400, 60, 0.45, 'triangle', 0.07); tone(1200, 200, 0.25, 'sine', 0.03, 0.05); }
    else if (k === 'check') [523, 784, 1046].forEach((f, i) => tone(f, f, 0.12, 'triangle', 0.05, i * 0.08));
    else if (k === 'clear') [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, f, 0.14, 'square', 0.045, i * 0.1));
    else if (k === 'boing') tone(180, 420, 0.18, 'sine', 0.07);
    else if (k === 'crumble') tone(160, 70, 0.2, 'triangle', 0.05);
    else if (k === 'crash') { tone(120, 40, 0.5, 'sawtooth', 0.08); tone(80, 30, 0.6, 'square', 0.05, 0.05); }
    else if (k === 'roar') { tone(140, 70, 0.7, 'sawtooth', 0.07); tone(210, 90, 0.6, 'square', 0.04, 0.1); }
    else if (k === 'bossHit') { tone(700, 120, 0.3, 'square', 0.07); tone(300, 60, 0.4, 'sawtooth', 0.05, 0.05); }
    else if (k === 'throw') tone(400, 160, 0.2, 'triangle', 0.04);
    else if (k === 'heart') [659, 880].forEach((f, i) => tone(f, f * 1.02, 0.1, 'triangle', 0.05, i * 0.08));
    else if (k === 'win') [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => tone(f, f, 0.18, 'square', 0.05, i * 0.12));
    else if (k === 'pick') tone(660, 660, 0.05, 'square', 0.03);
    else if (k === 'swim') tone(330, 520, 0.09, 'sine', 0.035);
    else if (k === 'star') [880, 1175, 1397, 1760, 2093].forEach((f, i) => tone(f, f * 1.01, 0.14, 'triangle', 0.05, i * 0.07));
    else if (k === 'wind') { tone(900, 300, 0.9, 'sawtooth', 0.012); tone(500, 200, 1.1, 'triangle', 0.02, 0.1); }
    else if (k === 'poof') tone(260, 90, 0.16, 'triangle', 0.05);
  }
  const muteBtn = $('muteBtn');
  const showMute = () => { muteBtn.textContent = muted ? '🔇' : '🔊'; };
  muteBtn.onclick = () => { muted = !muted; try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (e) { /* ignore */ } showMute(); muteBtn.blur(); };
  showMute();

  // ---------- canvas ----------
  const cv = $('game'), ctx = cv.getContext('2d');
  let k = 2;
  function resize() {
    // landscape (and PC): the picture fills the whole screen and simply shows more of the stage on wide screens;
    // the touch buttons sit on top of it, see-through. A phone held upright keeps the old layout (buttons under it).
    const upright = VALPTouch.isTouch && VALPTouch.portrait();
    VW = upright ? W : Math.max(W, Math.min(640, Math.round(H * innerWidth / innerHeight)));
    document.body.classList.toggle('wide', !upright && VALPTouch.isTouch);
    const fit = upright ? VALPTouch.place(cv, VW, H, { side: 150, bottom: 112, top: 52 }) : VALPTouch.place(cv, VW, H, { pad: false });
    const dpr = Math.min(devicePixelRatio || 1, 2);
    k = Math.max(1, Math.ceil(fit * dpr));
    cv.width = VW * k; cv.height = H * k;
  }
  addEventListener('resize', resize); resize();
  VALPTouch.onChange(resize);
  VALPTouch.preferLandscape();
  const fx = VALPFx.create();

  // emoji drawn once into small canvases
  const emo = {};
  function emoji(ch, size) {
    const key = ch + size;
    if (!emo[key]) {
      const c = document.createElement('canvas'); c.width = c.height = size + 4;
      const g = c.getContext('2d'); g.font = `${size}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, (size + 4) / 2, (size + 4) / 2 + 1);
      emo[key] = c;
    }
    return emo[key];
  }
  function drawEmoji(ch, x, y, size, flip) {
    const c = emoji(ch, size);
    if (flip) { ctx.save(); ctx.translate(Math.round(x), 0); ctx.scale(-1, 1); ctx.drawImage(c, -c.width / 2, Math.round(y - c.height / 2)); ctx.restore(); }
    else ctx.drawImage(c, Math.round(x - c.width / 2), Math.round(y - c.height / 2));
  }

  // ---------- world looks ----------
  const PAL = {
    1: { top: '#6fd14f', top2: '#3f9e3a', dirt: '#8a5a34', dirt2: '#6b4325', speck: '#a8744a', liq: '#3d8fd6', liq2: '#a7dcff', plank: '#b97c3f', spike: '#7a4a2a',
      walker: '🐞', flyer: '🐝', sky: ['#78c4ff', '#d9f2ff'] },
    2: { top: '#f5fbff', top2: '#c4dff0', dirt: '#7088ab', dirt2: '#56698a', speck: '#8ea4c4', liq: '#2c6d99', liq2: '#c4ecff', plank: '#9fd3ef', spike: '#d6f1ff',
      walker: '🐧', flyer: '🐦', sky: ['#8ea9d8', '#eef4ff'] },
    3: { top: '#a3abbe', top2: '#7c8597', dirt: '#4a5163', dirt2: '#3a3f4e', speck: '#5f677b', liq: '#5fcf3f', liq2: '#d2ff8f', plank: '#8f99ad', spike: '#cfd5e2',
      walker: '🐀', flyer: '🦇', sky: ['#2b1f40', '#6a3b5e'] },
    4: { top: '#ffffff', top2: '#cfe3f3', dirt: '#6f7d96', dirt2: '#55617a', speck: '#8d9ab2', liq: '#2a5f8c', liq2: '#cdeeff', plank: '#c8e6f5', spike: '#e6f6ff',
      walker: '🐐', flyer: '🦅', sky: ['#5f7fb8', '#e3eeff'] },
    5: { top: '#ead89c', top2: '#c9b06a', dirt: '#a8834a', dirt2: '#866535', speck: '#d6be80', liq: '#1b4f7a', liq2: '#7fd3ff', plank: '#ff8fa3', spike: '#8a55c9',
      walker: '🦀', flyer: '🐡', sky: ['#3fb6d9', '#0b3a68'] },
    6: { top: '#e3e7f0', top2: '#9aa3b5', dirt: '#5b6a8a', dirt2: '#3f4a63', speck: '#8a9abb', liq: '#5fcf3f', liq2: '#d2ff8f', plank: '#ffb347', spike: '#cfd5e2',
      walker: '🤖', flyer: '🛸', sky: ['#3f8fe8', '#dff1ff'] },
    7: { top: '#8d6a6a', top2: '#5f4444', dirt: '#3c2b33', dirt2: '#2c1f27', speck: '#4d3842', liq: '#5fcf3f', liq2: '#d2ff8f', plank: '#a07c6a', spike: '#cfd5e2',
      walker: '🐀', flyer: '🦇', sky: ['#260f24', '#a23b3b'] }
  };
  // how the ground is drawn: soil (grass/snow/sand top), metal (factory, roof), girder (tower)
  const STYLE = { 1: 'soil', 2: 'soil', 3: 'metal', 4: 'soil', 5: 'soil', 6: 'girder', 7: 'metal' };
  const WORLD_ICON = ['', '🌿', '❄️', '⚙️', '🏔️', '🐚', '🗼', '👹'];
  const NWORLDS = 6;

  // parallax layers, drawn once per world
  const bgCache = {};
  function bgLayers(w) {
    if (bgCache[w]) return bgCache[w];
    const mk = () => { const c = document.createElement('canvas'); c.width = 960; c.height = H; return c; };
    const far = mk(), near = mk(), f = far.getContext('2d'), n = near.getContext('2d');
    let seed = w * 99;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed % 1000) / 1000; };
    if (w === 1) {
      f.fillStyle = '#ffffffcc';
      for (let i = 0; i < 7; i++) { const x = i * 140 + rnd() * 60, y = 20 + rnd() * 50; [0, 14, 28].forEach((d, j) => { f.beginPath(); f.arc(x + d, y - (j === 1 ? 6 : 0), 12, 0, 7); f.fill(); }); }
      f.fillStyle = '#9ad98a'; for (let i = 0; i < 6; i++) { f.beginPath(); f.ellipse(i * 180 + 60, 250, 140, 90 + rnd() * 30, 0, 0, 7); f.fill(); }
      n.fillStyle = '#5daa52';
      for (let i = 0; i < 12; i++) { const x = i * 85 + rnd() * 30; n.beginPath(); n.ellipse(x, 252, 50, 34 + rnd() * 16, 0, 0, 7); n.fill(); }
      n.fillStyle = '#4a8f44';
      for (let i = 0; i < 6; i++) { const x = i * 165 + 40; n.fillRect(x - 3, 190, 6, 60); n.beginPath(); n.arc(x, 186, 22, 0, 7); n.fill(); }
    } else if (w === 2) {
      f.fillStyle = '#b7c8e6';
      for (let i = 0; i < 7; i++) { const x = i * 150 + rnd() * 40, hh = 90 + rnd() * 60; f.beginPath(); f.moveTo(x - 110, 272); f.lineTo(x, 272 - hh - 60); f.lineTo(x + 110, 272); f.fill(); }
      f.fillStyle = '#f3f7ff';
      for (let i = 0; i < 7; i++) { /* snow caps */ }
      n.fillStyle = '#3f6a63';
      for (let i = 0; i < 14; i++) {
        const x = i * 70 + rnd() * 30, b = 262;
        n.beginPath(); n.moveTo(x - 18, b); n.lineTo(x, b - 60); n.lineTo(x + 18, b); n.fill();
        n.fillStyle = '#eef6ff'; n.beginPath(); n.moveTo(x - 7, b - 38); n.lineTo(x, b - 60); n.lineTo(x + 7, b - 38); n.fill(); n.fillStyle = '#3f6a63';
      }
    } else if (w === 4) {
      // big far mountains with snow caps, then rocks and wind-bent pines
      for (let i = 0; i < 6; i++) {
        const x = i * 170 + rnd() * 50, hh = 150 + rnd() * 70;
        f.fillStyle = '#8b9cc4'; f.beginPath(); f.moveTo(x - 150, 272); f.lineTo(x, 272 - hh); f.lineTo(x + 150, 272); f.fill();
        f.fillStyle = '#f4f8ff'; f.beginPath(); f.moveTo(x - 42, 272 - hh + 42 * hh / 150); f.lineTo(x, 272 - hh); f.lineTo(x + 42, 272 - hh + 42 * hh / 150);
        f.lineTo(x + 20, 272 - hh + 36 * hh / 150); f.lineTo(x + 4, 272 - hh + 48 * hh / 150); f.lineTo(x - 16, 272 - hh + 34 * hh / 150); f.fill();
      }
      n.fillStyle = '#6d7d9c';
      for (let i = 0; i < 9; i++) { const x = i * 110 + rnd() * 40; n.beginPath(); n.moveTo(x - 60, 272); n.lineTo(x - 10, 200 - rnd() * 30); n.lineTo(x + 20, 215); n.lineTo(x + 60, 272); n.fill(); }
      for (let i = 0; i < 12; i++) {
        const x = i * 82 + rnd() * 30, b = 262;
        n.fillStyle = '#35554f'; n.beginPath(); n.moveTo(x - 14, b); n.lineTo(x + 3, b - 48); n.lineTo(x + 14, b); n.fill();
        n.fillStyle = '#f1f7ff'; n.beginPath(); n.moveTo(x - 4, b - 30); n.lineTo(x + 3, b - 48); n.lineTo(x + 8, b - 30); n.fill();
      }
    } else if (w === 5) {
      // under the sea: far rocks, light rays; near: kelp and coral
      f.fillStyle = 'rgba(255,255,255,.07)';
      for (let i = 0; i < 8; i++) { const x = i * 125 + rnd() * 40; f.beginPath(); f.moveTo(x, 0); f.lineTo(x + 30, 0); f.lineTo(x + 90, 272); f.lineTo(x + 40, 272); f.fill(); }
      f.fillStyle = '#145079';
      for (let i = 0; i < 9; i++) { const x = i * 110 + rnd() * 40, hh = 50 + rnd() * 70; f.beginPath(); f.ellipse(x, 272, 70, hh, 0, Math.PI, 0); f.fill(); }
      for (let i = 0; i < 16; i++) {
        const x = i * 60 + rnd() * 30, hh = 50 + rnd() * 70;
        n.strokeStyle = i % 2 ? '#2f8f5a' : '#3aa86a'; n.lineWidth = 5; n.beginPath(); n.moveTo(x, 272);
        for (let y = 0; y < hh; y += 10) n.lineTo(x + Math.sin(y * 0.12 + i) * 6, 272 - y);
        n.stroke();
      }
      const cor = ['#ff7f9e', '#ffb35c', '#c77dff'];
      for (let i = 0; i < 10; i++) {
        const x = i * 97 + rnd() * 30; n.fillStyle = cor[i % 3];
        for (let j = 0; j < 4; j++) { n.fillRect(x + j * 6 - 9, 262 - j % 2 * 8 - 10, 4, 22); n.beginPath(); n.arc(x + j * 6 - 7, 252 - j % 2 * 8, 4, 0, 7); n.fill(); }
      }
    } else if (w === 6) {
      // high above the town: clouds below, the town far down, other tower tops
      f.fillStyle = '#b9d9f5'; f.fillRect(0, 222, 960, 50);
      f.fillStyle = '#8fb3d6';
      for (let i = 0; i < 40; i++) { const x = i * 24 + rnd() * 10, hh = 4 + rnd() * 10; f.fillRect(x, 236 - hh, 14, hh + 40); }
      f.fillStyle = '#ffffffdd';
      for (let i = 0; i < 9; i++) { const x = i * 110 + rnd() * 40, y = 210 + rnd() * 30; [0, 18, 36, 54].forEach((d, j) => { f.beginPath(); f.arc(x + d, y - (j % 2 ? 7 : 0), 15, 0, 7); f.fill(); }); }
      f.fillStyle = '#ffffffaa';
      for (let i = 0; i < 6; i++) { const x = i * 160 + rnd() * 60, y = 30 + rnd() * 50; [0, 14, 28].forEach((d, j) => { f.beginPath(); f.arc(x + d, y - (j === 1 ? 6 : 0), 11, 0, 7); f.fill(); }); }
      n.strokeStyle = '#7f8faf'; n.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        const x = i * 250 + 60 + rnd() * 60;
        n.beginPath(); n.moveTo(x, 272); n.lineTo(x, 120); n.moveTo(x + 40, 272); n.lineTo(x + 40, 120);
        for (let y = 272; y > 120; y -= 24) { n.moveTo(x, y); n.lineTo(x + 40, y - 24); n.moveTo(x + 40, y); n.lineTo(x, y - 24); }
        n.moveTo(x + 20, 120); n.lineTo(x + 20, 80); n.stroke();
        n.fillStyle = '#ff5a5a'; n.fillRect(x + 18, 76, 5, 5);
      }
    } else {
      f.fillStyle = w === 7 ? '#3a1a2c' : '#3a2c4f';
      for (let i = 0; i < 10; i++) {
        const x = i * 100 + rnd() * 30, hh = 70 + rnd() * 80;
        f.fillRect(x, 272 - hh, 60 + rnd() * 30, hh);
        if (rnd() > 0.4) f.fillRect(x + 10, 272 - hh - 40, 10, 40);
      }
      f.fillStyle = w === 7 ? '#ff9a5a55' : '#ffd86a55';
      for (let i = 0; i < 40; i++) f.fillRect(Math.floor(rnd() * 960), 150 + Math.floor(rnd() * 100), 4, 5);
      n.strokeStyle = w === 7 ? '#55283a' : '#4b3f63'; n.lineWidth = 8;
      for (let i = 0; i < 5; i++) { const y = 120 + rnd() * 80; n.beginPath(); n.moveTo(i * 200, y); n.lineTo(i * 200 + 120, y); n.lineTo(i * 200 + 120, 272); n.stroke(); }
    }
    bgCache[w] = { far, near };
    return bgCache[w];
  }

  // ---------- the level ----------
  let G = null;     // the running stage
  const SOLID = ch => ch === '#' || ch === 'I' || ch === '<' || ch === '>';

  function load(id) {
    const def = PF_LEVELS.build(id);
    const rows = def.rows, cols = rows[0].length, world = def.world;
    const grid = rows.map(r => r.split(''));
    const g = {
      id, world, cols, grid, pal: PAL[world], time: 0, clovers: 0, cloverTotal: 0, gold: 0, goldMask: 0, deaths: 0,
      items: [], signs: [], flags: [], hooks: [], springs: [], enemies: [], plats: [], icicles: [], crushers: [], shots: [],
      crumble: {}, goal: null, start: null, check: null, banner: { text: '', t: 0 }, clear: 0, over: false, boss: null, hint: null,
      rollers: [], drafts: [], fakes: [], star: 0, starAt: null, sea: world === 5, wind: (def.opt || {}).wind || 0, gust: 0, gustWas: 0
    };
    const goldSpots = [];
    let signI = 0, platI = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < cols; c++) {
        const ch = grid[r][c], x = c * T + 8, y = r * T + 8, feet = (r + 1) * T;
        let keep = false;
        if (ch === 'P') g.start = { x, y: feet };
        else if (ch === 'o') g.items.push({ kind: 'clover', x, y });
        else if (ch === 'g') goldSpots.push({ kind: 'gold', x, y });
        else if (ch === 'h') g.items.push({ kind: 'heart', x, y });
        else if (ch === 'C') g.flags.push({ x, y: feet, on: false });
        else if (ch === 'E') g.goal = { x, y: feet };
        else if (ch === '?') g.signs.push({ x, y: feet, key: def.signs[signI++] });
        else if (ch === 'H') g.hooks.push({ x, y });
        else if (ch === 'M') g.springs.push({ x, y: feet, t: 0 });
        else if (ch === 'm' || ch === 'v') {
          const ph = (platI++ % 2) * Math.PI;
          g.plats.push({ kind: ch, x0: x, y0: r * T, x, y: r * T, w: 48, range: 48, ph, dx: 0, dy: 0 });
        } else if (ch === 'b') g.enemies.push({ kind: 'walker', x, y: feet, w: 14, h: 12, vx: -30, vy: 0, dir: -1, alive: true, t: Math.random() * 9 });
        else if (ch === 'z') g.enemies.push({ kind: 'zombie', x, y: feet, w: 16, h: 28, vx: -22, vy: 0, dir: -1, alive: true, t: Math.random() * 9, stun: 0 });
        else if (ch === 'f') g.enemies.push({ kind: 'flyer', x, y, y0: y, w: 14, h: 12, dir: -1, alive: true, t: Math.random() * 9 });
        else if (ch === 'n') g.enemies.push({ kind: 'thrower', x, y: feet, w: 16, h: 22, dir: -1, alive: true, t: 1 + Math.random(), vy: 0, vx: 0 });
        else if (ch === 'K') g.icicles.push({ x, y: r * T, st: 'hang', t: 0, vy: 0 });
        else if (ch === 'X') g.crushers.push({ x: x + 8, top: r * T, y: r * T, st: 'up', t: (g.crushers.length * 1.1) % 3, w: 28, h: 28 });
        else if (ch === 'S') { g.crumble[r * cols + c] = { on: true, t: -1, back: 0 }; keep = true; }
        else if (ch === '*') { const it = { kind: 'star', x, y }; g.items.push(it); g.starAt = it; grid[r][c] = '%'; g.fakes.push({ c, r }); keep = true; }
        else if (ch === '%') { g.fakes.push({ c, r }); keep = true; }
        else if (ch === 'r') g.rollers.push({ x, y: feet, t: 0.6 + g.rollers.length * 1.3 });
        else if (ch === 'U') g.drafts.push({ x, y: feet, top: feet - 10 * T });
        else if (ch === 'J') g.enemies.push({ kind: 'jelly', x, y: y + 7, y0: y + 7, w: 14, h: 14, dir: -1, alive: true, t: Math.random() * 9 });
        else keep = true;
        if (!keep) grid[r][c] = '.';
      }
    }
    // keep 3 golden flies spread over the stage, the other spots become clovers
    const n = goldSpots.length, pickIdx = new Set();
    for (let i = 0; i < Math.min(3, n); i++) pickIdx.add(Math.floor((i + 0.5) * n / 3));
    let gi = 0;
    goldSpots.forEach((s, i) => { if (pickIdx.has(i)) { s.idx = gi++; g.items.push(s); } else g.items.push({ kind: 'clover', x: s.x, y: s.y }); });
    g.cloverTotal = g.items.filter(i => i.kind === 'clover').length;
    g.levelW = cols * T;
    // fake walls that touch each other form one room: it fades as a whole when you step into any part of it
    const fk = {}; g.fakes.forEach(f => { fk[f.r * cols + f.c] = f; });
    let grp = 0;
    g.fakes.forEach(f => {
      if (f.grp != null) return;
      const todo = [f]; f.grp = grp;
      while (todo.length) { const q = todo.pop(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dr]) => { const n2 = fk[(q.r + dr) * cols + q.c + dc]; if (n2 && n2.grp == null && Math.abs(dc) + Math.abs(dr) === 1 && q.c + dc >= 0 && q.c + dc < cols) { n2.grp = grp; todo.push(n2); } }); }
      grp++;
    });
    g.fakeA = Array(grp).fill(1);
    g.tiles = renderTiles(g, false);
    g.tilesFake = g.fakes.length ? renderTiles(g, true) : null;   // the fake walls, drawn on top (they fade when you are inside)
    g.check = { x: g.start.x, y: g.start.y };
    if (id === 'boss') g.boss = makeBoss();
    return g;
  }

  // the still tiles of a stage, drawn once
  // fakeMode: draw only the fake walls ('%') as if they were ground, with a thin crack
  function renderTiles(g, fakeMode) {
    const c = document.createElement('canvas'); c.width = g.levelW; c.height = H;
    const b = c.getContext('2d'), p = g.pal, style = STYLE[g.world] || 'soil';
    const at = (cc, r) => { const ch = (g.grid[r] || [])[cc]; return ch === '%' ? '#' : ch; };
    for (let r = 0; r < ROWS; r++) for (let cc = 0; cc < g.cols; cc++) {
      const real = (g.grid[r] || [])[cc];
      if (fakeMode !== (real === '%')) continue;
      const ch = at(cc, r), x = cc * T, y = r * T;
      if (ch === '#' || ch === 'I') {
        const open = !SOLID(at(cc, r - 1) || '.') && at(cc, r - 1) !== 'S';
        const hash = (cc * 7 + r * 13) % 5;
        if (ch === 'I') {
          b.fillStyle = '#9fe3ff'; b.fillRect(x, y, T, T);
          b.fillStyle = '#d9f6ff'; b.fillRect(x + 2, y + 2, 5, 2); b.fillRect(x + 9, y + 8, 4, 2);
          b.fillStyle = '#6bc4ea'; b.fillRect(x, y + T - 2, T, 2);
          continue;
        }
        b.fillStyle = p.dirt; b.fillRect(x, y, T, T);
        if (fakeMode && (cc * 7 + r * 3) % 4 === 0) { b.fillStyle = 'rgba(0,0,0,.22)'; b.fillRect(x + 5, y + 4, 1, 4); b.fillRect(x + 6, y + 8, 1, 3); b.fillRect(x + 7, y + 11, 3, 1); }
        if (style === 'girder') {
          // steel tower girders: frame, cross brace, rivets, a bright plate on top
          b.fillStyle = p.dirt2; b.fillRect(x, y, T, 2); b.fillRect(x, y + T - 2, T, 2); b.fillRect(x, y, 2, T);
          b.strokeStyle = p.speck; b.lineWidth = 1.5; b.beginPath();
          if ((cc + r) % 2) { b.moveTo(x + 2, y + 2); b.lineTo(x + T - 2, y + T - 2); } else { b.moveTo(x + T - 2, y + 2); b.lineTo(x + 2, y + T - 2); }
          b.stroke();
          b.fillStyle = '#c3cce0'; b.fillRect(x + 3, y + 3, 1, 1); b.fillRect(x + T - 4, y + T - 4, 1, 1);
          if (open) { b.fillStyle = p.top; b.fillRect(x, y, T, 3); b.fillStyle = p.top2; b.fillRect(x, y + 3, T, 1); if (cc % 3 === 0) { b.fillStyle = '#ff5a5a'; b.fillRect(x + 6, y + 1, 3, 1); } }
        } else if (style === 'metal') {
          b.fillStyle = p.dirt2; b.fillRect(x, y + T - 2, T, 2); b.fillRect(x + T - 2, y, 2, T);
          b.fillStyle = p.speck; b.fillRect(x + 3, y + 3, 2, 2); b.fillRect(x + 11, y + 11, 2, 2);
          if (open) { b.fillStyle = p.top; b.fillRect(x, y, T, 4); b.fillStyle = p.top2; b.fillRect(x, y + 4, T, 1); if (g.world === 3 && cc % 2) { b.fillStyle = '#f2c94c'; b.fillRect(x + 2, y + 1, 5, 2); } }
        } else {
          b.fillStyle = p.speck; if (hash < 2) b.fillRect(x + 4 + hash * 5, y + 8, 2, 2); if (hash === 3) b.fillRect(x + 10, y + 12, 2, 2);
          b.fillStyle = p.dirt2; b.fillRect(x, y + T - 1, T, 1);
          if (open) {
            b.fillStyle = p.top; b.fillRect(x, y, T, 5);
            b.fillStyle = p.top2; b.fillRect(x, y + 5, T, 2);
            b.fillStyle = p.top; b.fillRect(x + 2 + hash, y + 5, 2, 2); b.fillRect(x + 10 - hash, y + 5, 2, 3);
            if (g.world === 1 && hash === 1) { b.fillStyle = '#ffe14d'; b.fillRect(x + 7, y - 2, 2, 2); }
            if (g.world === 5 && hash === 2) { b.fillStyle = '#ffffffcc'; b.fillRect(x + 6, y + 1, 3, 2); b.fillStyle = '#ff9ab4'; b.fillRect(x + 7, y + 1, 1, 1); }   // little shells
            if (g.world === 4 && hash === 4) { b.fillStyle = '#ffffff'; b.fillRect(x + 4, y + 5, 6, 3); }   // snow drift
          }
        }
      } else if (ch === '=') {
        b.fillStyle = p.plank; b.fillRect(x, y, T, 5);
        b.fillStyle = 'rgba(0,0,0,.25)'; b.fillRect(x, y + 5, T, 1); b.fillRect(x + T - 1, y, 1, 5);
        b.fillStyle = 'rgba(255,255,255,.35)'; b.fillRect(x, y, T, 1);
      } else if (ch === '^' || ch === 'V') {
        const dn = ch === 'V';   // V hangs from the ceiling
        if (g.world === 5) {     // sea urchins
          const cy = dn ? y + 5 : y + T - 5;
          b.strokeStyle = p.spike; b.lineWidth = 1;
          for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; b.beginPath(); b.moveTo(x + 8, cy); b.lineTo(x + 8 + Math.cos(a) * 8, cy + Math.sin(a) * 7); b.stroke(); }
          b.fillStyle = '#5b2f8f'; b.beginPath(); b.arc(x + 8, cy, 4.5, 0, 7); b.fill();
          b.fillStyle = '#c9a0ff'; b.fillRect(x + 6, cy - 2, 2, 1);
        } else {
          b.fillStyle = p.spike;
          for (let i = 0; i < 3; i++) { b.beginPath(); if (dn) { b.moveTo(x + i * 5 + 1, y); b.lineTo(x + i * 5 + 3.5, y + T - 6); b.lineTo(x + i * 5 + 6, y); } else { b.moveTo(x + i * 5 + 1, y + T); b.lineTo(x + i * 5 + 3.5, y + 6); b.lineTo(x + i * 5 + 6, y + T); } b.fill(); }
          b.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 3; i++) b.fillRect(x + i * 5 + 3, dn ? y + 2 : y + 7, 1, 3);
        }
      }
    }
    return c;
  }

  // ---------- tiles: what is where ----------
  const tileAt = (c, r) => { if (!G || r < 0 || r >= ROWS) return '.'; if (c < 0 || c >= G.cols) return '#'; return G.grid[r][c]; };
  function solid(c, r) {
    if (r < 0) return false;
    if (r >= ROWS) return false;
    if (c < 0 || c >= G.cols) return true;
    const ch = G.grid[r][c];
    if (SOLID(ch)) return true;
    if (ch === 'S') { const s = G.crumble[r * G.cols + c]; return s && s.on; }
    return false;
  }
  const solidP = (c, r) => solid(c, r);
  // enemies (and snowballs) treat the fake walls as real, so nobody walks into a secret room
  const solidE = (c, r) => solid(c, r) || (r >= 0 && r < ROWS && c >= 0 && c < G.cols && G.grid[r][c] === '%');

  // move a box {x (center), y (feet), w, h} with tile collisions
  function moveX(o, dx) {
    if (!dx) return false;
    const solid = o === P ? solidP : solidE;
    o.x += dx;
    const top = o.y - o.h + 0.5, bot = o.y - 0.5, r0 = Math.floor(top / T), r1 = Math.floor(bot / T);
    if (dx > 0) {
      const c = Math.floor((o.x + o.w / 2) / T);
      for (let r = r0; r <= r1; r++) if (solid(c, r)) { o.x = c * T - o.w / 2 - 0.01; return true; }
    } else {
      const c = Math.floor((o.x - o.w / 2) / T);
      for (let r = r0; r <= r1; r++) if (solid(c, r)) { o.x = (c + 1) * T + o.w / 2 + 0.01; return true; }
    }
    return false;
  }
  function moveY(o, dy, prevBot) {
    const solid = o === P ? solidP : solidE;
    o.y += dy;
    const c0 = Math.floor((o.x - o.w / 2 + 0.5) / T), c1 = Math.floor((o.x + o.w / 2 - 0.5) / T);
    if (dy > 0) {
      const r = Math.floor((o.y - 0.001) / T);
      for (let c = c0; c <= c1; c++) {
        const ch = tileAt(c, r);
        if (solid(c, r) || (ch === '=' && prevBot <= r * T + 0.5)) { o.y = r * T; return { c, r, ch }; }
      }
    } else if (dy < 0) {
      const r = Math.floor((o.y - o.h) / T);
      for (let c = c0; c <= c1; c++) if (solid(c, r)) { o.y = (r + 1) * T + o.h; return { ceil: true }; }
    }
    return null;
  }
  const overlap = (a, b) => Math.abs(a.x - b.x) * 2 < a.w + b.w && a.y - a.h < b.y && b.y - b.h < a.y;

  // ---------- input ----------
  const keys = {}, pad = {};
  let jumpPress = 0, tonguePress = 0;
  const KEYMAP = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd',
    Space: 'j', KeyZ: 'j', KeyX: 't', KeyJ: 't', KeyK: 't' };
  addEventListener('keydown', e => {
    if (e.code === 'KeyP' || e.code === 'Escape') { if (G && !G.over) togglePause(); return; }
    const m = KEYMAP[e.code]; if (!m) return;
    if (G && !paused) e.preventDefault();
    if (!e.repeat) { if (m === 'j' || m === 'u') jumpPress = 0.12; if (m === 't') tonguePress = 0.12; }
    keys[m] = 1;
  });
  addEventListener('keyup', e => { const m = KEYMAP[e.code]; if (m) keys[m] = 0; });
  VALPTouch.bindButtons('#pad .act', pad, k2 => { if (k2 === 'j') jumpPress = 0.12; if (k2 === 't') tonguePress = 0.12; });
  // ◀ ▶ are one pad: the side of the pad under the thumb wins, so sliding from one arrow to the other just works
  (() => {
    const dp = $('dpad'), bl = dp.querySelector('[data-k="l"]'), br = dp.querySelector('[data-k="r"]');
    let id = null;
    const set = (l, r) => {
      if ((l && !pad.l) || (r && !pad.r)) VALPTouch.buzz(8);
      pad.l = l ? 1 : 0; pad.r = r ? 1 : 0; bl.classList.toggle('on', !!l); br.classList.toggle('on', !!r);
    };
    const aim = e => {
      const a = bl.getBoundingClientRect(), b = br.getBoundingClientRect(), mid = (a.right + b.left) / 2;
      set(e.clientX < mid, e.clientX >= mid);
    };
    dp.addEventListener('pointerdown', e => { e.preventDefault(); id = e.pointerId; try { dp.setPointerCapture(id); } catch (err) { /* ignore */ } aim(e); });
    dp.addEventListener('pointermove', e => { if (e.pointerId === id) aim(e); });
    const end = e => { if (e.pointerId === id) { id = null; set(false, false); } };
    dp.addEventListener('pointerup', end); dp.addEventListener('pointercancel', end); dp.addEventListener('lostpointercapture', end);
    dp.addEventListener('contextmenu', e => e.preventDefault());
  })();
  const held = k2 => keys[k2] || pad[k2];

  // ---------- the player ----------
  let P = null;
  function newPlayer(x, y) {
    return { x, y, vx: 0, vy: 0, w: 14, h: 24, face: 1, ground: false, gch: '.', plat: null, coyote: 0, inv: 0, hearts: 3, tongue: null, zip: null,
      cd: 0, goo: false, anim: 0, safe: { x, y }, safeT: 0, sq: 0, dead: 0, prevBot: y };
  }
  function mouth() { return { x: P.x + P.face * 6, y: P.y - 14 }; }

  function hurt(fromX) {
    if (P.inv > 0 || P.dead || G.clear) return;
    P.hearts--; sfx('hurt'); VALPTouch.buzz(60);
    fx.shake(5, 0.25); fx.flash('#ff4d4d', 0.18, 0.35); fx.text(P.x, P.y - 30, t('pf.ouch'), { color: '#ff8080', size: 11 });
    P.tongue = null; P.zip = null;
    if (P.hearts <= 0) return lose();
    P.inv = 1.4; P.vy = -330; P.vx = (P.x < fromX ? -1 : 1) * 150;
  }
  function fall() {
    if (P.dead || G.clear) return;
    sfx('splash'); fx.sparks(P.x, Math.min(P.y, H - 20), { n: 14, color: G.pal.liq2, up: true, speed: 160 });
    P.hearts--; VALPTouch.buzz(60);
    if (P.hearts <= 0) return lose();
    P.x = P.safe.x; P.y = P.safe.y; P.vx = P.vy = 0; P.inv = 1.6; P.tongue = P.zip = null; P.plat = null;
    fx.text(P.x, P.y - 32, t('pf.ouch'), { color: '#ff8080', size: 11 });
  }
  function lose() {
    G.deaths++; P.dead = 1.1; P.vx = 0; P.vy = -380; P.tongue = P.zip = null;
    fx.text(P.x, P.y - 34, t('pf.oops'), { color: '#ffd166', size: 12, life: 1.2 });
  }
  function respawn() {
    const goo = false;
    G.irisIn = 0.5;
    const c = G.check;
    P = Object.assign(newPlayer(c.x, c.y), { goo });
    P.inv = 1.5;
    if (G.boss) G.boss.respawnHearts = 0;
    camX = clampCam(P.x - VW * 0.4);
  }

  // ---------- one game step (fixed 1/60 s) ----------
  const DT = 1 / 60;
  function step() {
    G.time += DT * 1000;
    if (G.irisIn > 0) G.irisIn -= DT;
    if (G.hudPop > 0) G.hudPop -= DT;
    if (G.banner.t > 0) G.banner.t -= DT;
    updatePlats();
    updateCrumble();
    updateWind();
    updateRollers();
    if (P.dead) {
      P.dead -= DT; P.vy = Math.min(P.vy + GRAV * DT, MAXFALL); P.y += P.vy * DT;
      if (P.dead <= 0) respawn();
      updateEnemies(); updateBoss();
      return;
    }
    if (G.clear) { G.clear += DT; P.vx = 60; P.face = 1; P.vy = Math.min(P.vy + GRAV * DT, MAXFALL); moveX(P, P.vx * DT); const pb = P.y; const hit = moveY(P, P.vy * DT, pb); if (hit) P.vy = 0; P.anim += DT; return; }
    if (P.inv > 0) P.inv -= DT;
    if (P.cd > 0) P.cd -= DT;
    if (jumpPress > 0) jumpPress -= DT;
    if (tonguePress > 0) tonguePress -= DT;

    // ride a moving ledge
    if (P.plat) { P.x += P.plat.dx; P.y = P.plat.y; moveX(P, 0); }
    const prevBot = P.y;
    P.prevBot = prevBot;

    // tongue / zip
    if (tonguePress > 0 && !P.tongue && P.cd <= 0) { tonguePress = 0; useTongue(); }
    if (P.zip) {
      const m = mouth(), dx = P.zip.x - m.x, dy = P.zip.y - m.y, d = Math.hypot(dx, dy);
      P.zip.t += DT;
      if (jumpPress > 0) { jumpPress = 0; release(-470); }
      else if (d < 10 || P.zip.t > 0.75) release(-430);   // (a bit more fling than before: kids rarely press jump here)
      else {
        P.vx = dx / d * 420; P.vy = dy / d * 420;
        P.face = dx >= 0 ? 1 : -1;
        const bx = moveX(P, P.vx * DT), by = moveY(P, P.vy * DT, prevBot);
        if (bx || by) release(by && !by.ceil ? 0 : -200);
        if (P.tongue) P.tongue.len = Math.hypot(P.zip.x - mouth().x, P.zip.y - mouth().y);
      }
    } else {
      // run
      const L = held('l'), R = held('r');
      const ice = P.ground && P.gch === 'I', sea = G.sea, RUNX = sea ? 118 : RUN;
      const acc = P.ground ? (ice ? 260 : 1300) : (sea ? 600 : 850), fric = P.ground ? (ice ? 90 : 1500) : (sea ? 260 : 300);
      // (holding the way you already fly never slows you down: a hook fling keeps its speed)
      if (L && !R) { P.vx = Math.min(P.vx < -RUNX ? P.vx : 1e9, Math.max(-RUNX, P.vx - acc * DT * (P.vx > 0 && !ice ? 2 : 1))); P.face = -1; }
      else if (R && !L) { P.vx = Math.max(P.vx > RUNX ? P.vx : -1e9, Math.min(RUNX, P.vx + acc * DT * (P.vx < 0 && !ice ? 2 : 1))); P.face = 1; }
      else { const s = Math.sign(P.vx); P.vx -= s * fric * DT; if (Math.sign(P.vx) !== s) P.vx = 0; }
      if (P.vx > RUNX + 1 || P.vx < -RUNX - 1) P.vx *= P.ground ? 0.96 : 0.99;   // the fling from a hook carries on in the air
      if (sea) {
        // swimming: every press is a stroke up (also in the water), you sink slowly, holding JUMP sinks even slower
        if (jumpPress > 0) {
          jumpPress = 0; P.vy = Math.min(P.vy, P.ground ? -280 : -235); P.ground = false; P.plat = null; P.sq = -0.2; sfx('swim');
          fx.sparks(P.x - P.face * 4, P.y - 6, { n: 3, color: '#cff3ff', speed: 40, gravity: -120, life: 0.6 });
        }
        const floaty = (held('j') || held('u')) && P.vy > -40 ? 0.45 : 1;
        P.vy = Math.min(P.vy + 560 * DT * floaty, 150);
        if (P.vy < -40) P.vy *= 0.985;   // water drag
        if (Math.random() < 0.02) fx.sparks(P.x + P.face * 6, P.y - 18, { n: 1, color: '#e6fbff', speed: 10, gravity: -90, life: 1.1, size: 2 });
      } else {
      // jump (with a little grace after leaving an edge, and a buffer before landing)
      if (P.ground) P.coyote = 0.1; else if (P.coyote > 0) P.coyote -= DT;
      if (jumpPress > 0 && P.coyote > 0) {
        jumpPress = 0; P.coyote = 0; P.vy = JUMP_V; P.ground = false; P.plat = null; P.sq = -0.25; sfx('jump');
        fx.dust(P.x, P.y, { n: 5 });
      }
      if (!held('j') && !held('u') && P.vy < -160) P.vy += GRAV * DT * 1.6;   // let go early = lower jump
      // a soft moment at the top of a held jump: easier to aim the landing
      const hang = (held('j') || held('u')) && Math.abs(P.vy) < 70 ? 0.55 : 1;
      P.vy = Math.min(P.vy + GRAV * DT * hang, MAXFALL);
      }
      // updrafts (bubble vents / fans) push you up
      for (const d of G.drafts) {
        if (Math.abs(P.x - d.x) < 13 && P.y <= d.y + 1 && P.y > d.top) {
          P.vy = Math.max(P.vy - (sea ? 1500 : 2700) * DT, sea ? -210 : -330); P.ground = false; P.plat = null; P.coyote = 0;
          if (Math.random() < 0.15) fx.sparks(P.x, P.y, { n: 1, color: sea ? '#e6fbff' : '#ffffff', speed: 30, gravity: -200, life: 0.4, size: 2 });
        }
      }
      // bumping a ceiling corner by a few pixels slides you around it instead of stopping the jump
      if (P.vy < 0) {
        const topR = Math.floor((P.y - P.h + P.vy * DT) / T);
        const lc = Math.floor((P.x - P.w / 2 + 0.5) / T), rc = Math.floor((P.x + P.w / 2 - 0.5) / T);
        if (lc !== rc && solid(lc, topR) !== solid(rc, topR)) {
          const shift = solid(lc, topR) ? (lc + 1) * T - (P.x - P.w / 2) + 0.1 : rc * T - (P.x + P.w / 2) - 0.1;
          if (Math.abs(shift) <= 5) P.x += shift;
        }
      }
      // conveyor push
      let push = 0;
      if (P.ground && (P.gch === '>' || P.gch === '<')) push = (P.gch === '>' ? 55 : -55);
      if (G.gust > 0) push -= G.wind * G.gust * (P.ground && P.gch === 'I' ? 1.25 : 1);   // a gust of wind blows you back
      moveX(P, (P.vx + push) * DT) && (P.vx = 0);
      const wasGround = P.ground;
      P.ground = false; P.plat = null;
      const hit = moveY(P, P.vy * DT, prevBot);
      if (hit && hit.ceil) P.vy = Math.max(P.vy, 30);
      else if (hit) land(hit.ch, wasGround, hit);
      // moving ledges (only from above)
      if (P.vy >= 0) for (const pl of G.plats) {
        if (Math.abs(P.x - pl.x) < pl.w / 2 + P.w / 2 - 2 && prevBot <= pl.y - pl.dy + 1 && P.y >= pl.y) {
          P.y = pl.y; P.plat = pl; land('=', wasGround, null); break;
        }
      }
    }
    // keep inside the stage (under the sea you can't swim out of the top of the screen)
    if (G.sea && P.y - P.h < 2) { P.y = P.h + 2; if (P.vy < 0) P.vy = 0; }
    if (P.x < 8) P.x = 8;
    if (P.x > G.levelW - 8) P.x = G.levelW - 8;

    // crumbling blocks under the feet
    if (P.ground && P.gcell != null) {
      const s = G.crumble[P.gcell];
      if (s && s.on && s.t < 0) { s.t = 0.45; }
    }
    // the last safe spot (back here after water or a pit)
    if (P.ground && !P.plat && (P.gch === '#' || P.gch === 'I') && P.inv <= 0) {
      P.safeT += DT;
      if (P.safeT > 0.25 && !nearHazard()) P.safe = { x: P.x, y: P.y };
    } else P.safeT = 0;

    // hazards
    tileHazards();
    if (P.y > H + 24) fall();

    if (P.tongue) updateTongue();
    springs();
    items();
    flagsAndGoal();
    updateEnemies();
    updateShots();
    updateIcicles();
    updateCrushers();
    updateBoss();
    P.anim += DT * (Math.abs(P.vx) > 10 ? Math.abs(P.vx) / 60 : 0);
    // little puffs from the feet while running, and a skid when turning around
    if (P.ground && Math.abs(P.vx) > 120 && Math.floor(G.time / 160) !== Math.floor((G.time - DT * 1000) / 160)) fx.dust(P.x - P.face * 5, P.y, { n: 1, size: 3, speed: 25, life: 0.3, color: G.world === 2 ? '#ffffff' : undefined });
    if (P.ground && Math.sign(P.vx) === -P.face && Math.abs(P.vx) > 60 && P.gch !== 'I' && Math.floor(G.time / 60) !== Math.floor((G.time - DT * 1000) / 60)) fx.dust(P.x, P.y, { n: 1, size: 4, speed: 15, life: 0.25 });
    if (P.sq < 0) P.sq = Math.min(0, P.sq + DT * 2); else if (P.sq > 0) P.sq = Math.max(0, P.sq - DT * 2);
  }

  function land(ch, wasGround, hit) {
    if (!wasGround && P.vy > 300) { fx.dust(P.x, P.y, { n: P.vy > 560 ? 9 : 6 }); P.sq = P.vy > 560 ? 0.32 : 0.25; }
    if (!wasGround) P.combo = 0;
    P.vy = 0; P.ground = true; P.gch = ch;
    P.gcell = hit && hit.ch === 'S' ? hit.r * G.cols + hit.c : null;
    // standing on two tiles: the one under the middle decides ice / conveyor
    if (hit) {
      const mid = tileAt(Math.floor(P.x / T), hit.r);
      if (SOLID(mid) || mid === 'S' || mid === '=') P.gch = mid;
      if (mid === 'S') P.gcell = hit.r * G.cols + Math.floor(P.x / T);
    }
  }
  function nearHazard() {
    const c = Math.floor(P.x / T), r = Math.floor(P.y / T);
    for (let dc = -1; dc <= 1; dc++) { const ch = tileAt(c + dc, r), up = tileAt(c + dc, r - 1); if (ch === '~' || ch === '^' || up === '^' || ch === 'S' || tileAt(c + dc, r - 2) === 'V') return true; if (!solid(c + dc, r) && ch !== '=') return true; }
    return false;
  }
  function tileHazards() {
    if (P.inv > 0 && P.inv < 1.3) { /* still check water */ }
    const c0 = Math.floor((P.x - P.w / 2 + 2) / T), c1 = Math.floor((P.x + P.w / 2 - 2) / T);
    const r0 = Math.floor((P.y - P.h + 2) / T), r1 = Math.floor((P.y - 0.5) / T);
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
      const ch = tileAt(c, r);
      if (ch === '~' && P.y > r * T + 5) { fall(); return; }
      if (ch === '^' && P.y > r * T + 7) { if (P.inv <= 0) { hurt(P.x - P.face * 10); P.vy = G.sea ? -260 : -420; } return; }
      if (ch === 'V' && P.y - P.h < (r + 1) * T - 7) { if (P.inv <= 0) { hurt(P.x - P.face * 10); P.vy = 200; } return; }
    }
  }

  // ---------- tongue ----------
  function useTongue() {
    const m = mouth();
    if (P.goo) {   // spit the goo back
      P.goo = false; sfx('throw');
      G.shots.push({ kind: 'spit', x: m.x, y: m.y, vx: P.face * 400, vy: 0, w: 12, h: 10, t: 0 });
      return;
    }
    // aim at the nearest hook ahead of us
    let best = null, bd = HOOK_RANGE;
    for (const hk of G.hooks) {
      const dx = hk.x - m.x, dy = hk.y - m.y, d = Math.hypot(dx, dy);
      if (dx * P.face < -10 || dy > 48 || d > bd) continue;
      best = hk; bd = d;
    }
    let ux = P.face, uy = 0;
    if (best) { ux = (best.x - m.x) / bd; uy = (best.y - m.y) / bd; }
    else if (held('u')) { ux = P.face * 0.7; uy = -0.7; }
    P.tongue = { ux, uy, len: 0, max: best ? bd : 72, out: true, hook: best };
    sfx('lick');
  }
  function updateTongue() {
    const tg = P.tongue;
    if (P.zip) return;
    const m = mouth();
    if (tg.out) {
      tg.len += 760 * DT;
      if (tg.len >= tg.max) {
        tg.len = tg.max;
        if (tg.hook) { P.zip = { x: tg.hook.x, y: tg.hook.y, t: 0 }; P.plat = null; P.ground = false; sfx('zip'); fx.sparks(tg.hook.x, tg.hook.y, { n: 6, color: '#ff6b6b' }); return; }
        tg.out = false;
      }
    } else {
      tg.len -= 900 * DT;
      if (tg.len <= 0) { P.tongue = null; P.cd = 0.12; return; }
    }
    // the tip licks things
    const tip = { x: m.x + tg.ux * tg.len, y: m.y + tg.uy * tg.len, w: 10, h: 10 };
    tip.y += 5;
    for (const it of G.items) if (!it.got && Math.abs(it.x - tip.x) < 10 && Math.abs(it.y - (tip.y - 5)) < 10) take(it);
    if (!tg.out && !tg.hit) return;
    for (const e of G.enemies) {
      if (!e.alive || !overlap(tip, e)) continue;
      if (e.kind === 'zombie' || e.kind === 'jelly') {
        e.stun = 0.8; e.x += P.face * 10; sfx('boing'); fx.text(e.x, e.y - 34, t('pf.boing'), { color: '#c4ff8a', size: 10 });
      } else { kill(e, 'lick'); }
      tg.out = false; return;
    }
    // boss goo
    for (const s of G.shots) {
      if (s.kind === 'goo' && !s.dead && Math.abs(s.x - tip.x) < 12 && Math.abs(s.y - (tip.y - 5)) < 12) {
        s.dead = true; P.goo = true; tg.out = false; sfx('lick');
        fx.text(P.x, P.y - 34, t('pf.spit'), { color: '#c4ff8a', size: 10, life: 1.2 });
        return;
      }
    }
  }
  function release(vy) {
    P.zip = null; P.tongue = null; P.cd = 0.1;
    if (vy) { P.vy = vy; P.vx = P.face * 205; }
    P.coyote = 0;
  }

  // ---------- things ----------
  function take(it) {
    it.got = true;
    if (it.kind === 'clover') {
      // clovers picked up close together climb the scale
      G.chain = G.time - (G.chainT || -1e9) < 450 ? (G.chain || 0) + 1 : 0; G.chainT = G.time;
      G.clovers++; sfx('clover', G.chain); fx.sparks(it.x, it.y, { n: 5, color: '#7ee36a' }); fx.ring(it.x, it.y, { color: '#c4ff8a', r: 10, life: 0.2, width: 2 });
    }
    else if (it.kind === 'gold') {
      G.gold++; G.goldMask |= 1 << it.idx; sfx('gold'); VALPTouch.buzz(30);
      fx.burst(it.x, it.y, 'heavy', '#ffd84d'); fx.text(it.x, it.y - 14, '✨ ' + G.gold + '/3', { color: '#ffd84d', size: 12 });
      fx.hitstop(0.06); fx.zoom(0.05, 0.3, it.x - camX, it.y); G.hudPop = 0.5; G.lastGold = it.idx;
    } else if (it.kind === 'star') {
      G.star = 1; sfx('star'); VALPTouch.buzz(40);
      fx.burst(it.x, it.y, 'ult', '#ffe066'); fx.flash('#fff6b0', 0.2, 0.4); fx.hitstop(0.08);
      fx.text(it.x, it.y - 16, t('pf.starGot'), { color: '#ffe066', size: 11, life: 1.6 });
      G.hudPop = 0.5; G.lastGold = -1;
    } else if (it.kind === 'heart') {
      if (P.hearts < 3) P.hearts++; sfx('heart'); fx.text(it.x, it.y - 12, '❤', { color: '#ff6b81', size: 13 });
    }
  }
  function items() {
    for (const it of G.items) {
      if (it.got) continue;
      if (Math.abs(it.x - P.x) < 6 + P.w / 2 && it.y > P.y - P.h - 6 && it.y < P.y + 6) take(it);
    }
    // a dropped heart in the boss room falls to the floor
    for (const it of G.items) if (it.fall && !it.got && it.y < 228) it.y += 60 * DT;
  }
  function springs() {
    for (const s of G.springs) {
      if (s.t > 0) s.t -= DT;
      if (P.vy >= 0 && !P.zip && Math.abs(P.x - s.x) < 10 && P.y >= s.y - 10 && P.y <= s.y + 1 && (P.ground || P.prevBot <= s.y - 4)) {
        P.y = s.y - 10; P.vy = held('j') || held('u') ? -860 : -790; P.ground = false; P.plat = null; s.t = 0.3; sfx('spring');
        fx.ring(s.x, s.y - 8, { color: '#fff', r: 18 });
      }
    }
  }
  function flagsAndGoal() {
    for (const f of G.flags) {
      if (!f.on && Math.abs(P.x - f.x) < 14 && Math.abs(P.y - f.y) < 40) {
        f.on = true; G.check = { x: f.x, y: f.y }; sfx('check'); P.hearts = Math.max(P.hearts, 3);
        fx.sparks(f.x, f.y - 30, { n: 14, color: '#7ee36a', up: true }); fx.text(f.x, f.y - 46, t('pf.check'), { color: '#7ee36a', size: 11 });
      }
    }
    G.hint = null;
    for (const s of G.signs) if (Math.abs(P.x - s.x) < 40) G.hint = s;
    if (G.goal && !G.clear && P.x > G.goal.x - 6) {
      G.clear = 0.001; sfx('clear'); VALPTouch.buzz(50);
      fx.burst(G.goal.x, G.goal.y - 50, 'ult', '#ffd84d');
      for (let i = 0; i < 4; i++) fx.sparks(G.goal.x, G.goal.y - 40, { n: 12, colors: ['#ffd84d', '#ff7bb0', '#7ee36a', '#6bc4ff'], up: true, speed: 200 });
      setTimeout(finish, 1500);
    }
  }

  function kill(e, how, combo = 1) {
    e.alive = false; e.dieT = 0.5;
    sfx(how === 'lick' ? 'lick' : 'stomp', combo - 1); VALPTouch.buzz(20);
    fx.burst(e.x, e.y - e.h / 2, combo > 1 ? 'heavy' : 'small', '#fde047');
    const word = how === 'lick' ? t('pf.gulp') || 'Gulp!' : combo >= 4 ? '★ x' + combo : combo === 3 ? 'x3!' : combo === 2 ? 'x2' : '+1';
    fx.text(e.x, e.y - e.h - 8, word, { color: combo > 1 ? '#ffd84d' : '#fff', size: 9 + Math.min(6, (combo - 1) * 2) });
  }

  // ---------- moving ledges, crumbling blocks ----------
  function updatePlats() {
    const tt = G.time / 1000;
    for (const p of G.plats) {
      const ox = p.x, oy = p.y;
      const s = Math.sin(tt * 1.5 + p.ph);
      if (p.kind === 'm') p.x = p.x0 + s * p.range; else p.y = p.y0 + s * p.range;
      p.dx = p.x - ox; p.dy = p.y - oy;
    }
  }
  function updateCrumble() {
    for (const key in G.crumble) {
      const s = G.crumble[key];
      if (s.on && s.t >= 0) {
        s.t -= DT;
        if (s.t <= 0) {
          s.on = false; s.t = -1; s.back = 3;
          const c = key % G.cols, r = Math.floor(key / G.cols);
          sfx('crumble'); fx.sparks(c * T + 8, r * T + 8, { n: 8, color: G.pal.top2, gravity: 600 });
        }
      } else if (!s.on) {
        s.back -= DT;
        const c = key % G.cols, r = Math.floor(key / G.cols);
        if (s.back <= 0 && !(Math.abs(P.x - (c * T + 8)) < 16 && P.y > r * T && P.y - P.h < r * T + T)) s.on = true;
      }
    }
  }

  // ---------- enemies ----------
  function updateEnemies() {
    for (const e of G.enemies) {
      e.t += DT;
      if (!e.alive) { if (e.dieT > 0) e.dieT -= DT; continue; }
      if (Math.abs(e.x - P.x) > W) continue;   // sleep while far away
      if (e.kind === 'walker' || e.kind === 'zombie') {
        if (e.stun > 0) { e.stun -= DT; }
        else {
          const sp = e.kind === 'zombie' ? 24 : 32;
          const ahead = Math.floor((e.x + e.dir * (e.w / 2 + 2)) / T), below = Math.floor((e.y + 2) / T);
          const edge = !solid(ahead, below) && tileAt(ahead, below) !== '=';
          if (moveX(e, e.dir * sp * DT) || edge) e.dir *= -1;
        }
        e.vy = Math.min((e.vy || 0) + GRAV * DT, MAXFALL);
        const hit = moveY(e, e.vy * DT, e.y);
        if (hit && !hit.ceil) e.vy = 0;
        if (e.y > H + 30) e.alive = false;
      } else if (e.kind === 'ball') {   // a rolling snowball
        e.spin = (e.spin || 0) + e.vx * DT / 8;
        if (moveX(e, e.vx * DT)) { popBall(e); continue; }
        e.vy = Math.min((e.vy || 0) + GRAV * DT, MAXFALL);
        const hit = moveY(e, e.vy * DT, e.y);
        if (hit && !hit.ceil) e.vy = 0;
        const under = tileAt(Math.floor(e.x / T), Math.floor((e.y - 2) / T));
        if (e.y > H + 30 || under === '~' || e.t > 14) { if (under === '~') fx.sparks(e.x, e.y - 4, { n: 6, color: G.pal.liq2, up: true }); e.alive = false; e.dieT = 0; continue; }
      } else if (e.kind === 'jelly') {
        e.y = e.y0 + Math.sin(e.t * 1.4) * 18;
        if (!P.dead && !G.clear && overlap(P, e)) {
          if (P.vy > -20 && P.prevBot <= e.y - e.h + 9) { P.vy = G.sea ? -330 : -560; P.ground = false; P.combo = 0; e.squish = 0.25; sfx('boing'); fx.ring(e.x, e.y - 8, { color: '#ffc6f0', r: 14, life: 0.25 }); }
          else hurt(e.x);
        }
        if (e.squish > 0) e.squish -= DT;
        continue;
      } else if (e.kind === 'flyer') {
        e.y = e.y0 + Math.sin(e.t * 2.2) * 26;
        e.x += Math.sin(e.t * 0.7) * 0.4; e.dir = Math.cos(e.t * 0.7) > 0 ? 1 : -1;
      } else if (e.kind === 'thrower') {
        e.dir = P.x < e.x ? -1 : 1;
        e.t -= DT * 2;
        if (e.t <= 0 && Math.abs(P.x - e.x) < 220) {
          e.t = 2.4; e.shoot = 0.3;
          const tx = P.x, dx = tx - e.x, T2 = 0.9;
          G.shots.push({ kind: G.world === 3 ? 'goo2' : 'snow', x: e.x + e.dir * 8, y: e.y - 18, vx: dx / T2, vy: (-40 - 0.5 * 700 * T2 * T2) / T2 + 30, w: 8, h: 8, t: 0, g: 700 });
          sfx('throw');
        }
        if (e.shoot > 0) e.shoot -= DT;
      }
      // touch the player
      if (!P.dead && !G.clear && overlap(P, e)) {
        if (P.vy > 40 && P.prevBot <= e.y - e.h + 8) {
          P.combo = (P.combo || 0) + 1;
          kill(e, 'stomp', P.combo); P.vy = held('j') || held('u') ? -520 : -360; P.ground = false; P.sq = -0.3;
          fx.hitstop(0.045); fx.dust(e.x, e.y, { n: 6 });
        } else hurt(e.x);
      }
    }
  }
  function popBall(e) {
    e.alive = false; e.dieT = 0; sfx('poof');
    if (Math.abs(e.x - P.x) < 300) fx.sparks(e.x, e.y - 8, { n: 10, color: '#ffffff', speed: 120 });
  }
  // snowball rollers: roll a ball to the left now and then while you are near (and on their left)
  function updateRollers() {
    for (const r of G.rollers) {
      r.t -= DT;
      const near = P && r.x - P.x < 420 && r.x - P.x > -40;
      if (r.t <= 0 && near) {
        r.t = 3.1;
        if (G.enemies.filter(e => e.kind === 'ball' && e.alive && e.from === r).length < 3) {
          G.enemies.push({ kind: 'ball', from: r, x: r.x - 12, y: r.y, w: 16, h: 16, vx: -88, vy: 0, dir: -1, alive: true, t: 0 });
          r.shake = 0.3; sfx('crumble');
        }
      }
      if (r.shake > 0) r.shake -= DT;
    }
    if (G.enemies.length > 80) G.enemies = G.enemies.filter(e => e.alive || e.dieT > 0);
  }
  // wind: calm, then snow streaks warn you, then a gust (G.gust 0..1). Starts calm for a while.
  function updateWind() {
    if (!G.wind) return;
    const ph = (G.time / 1000 + 3.5) % 8.5;   // 0-5.2 calm, 5.2-6.2 warning, 6.2-8.5 gust
    G.windWarn = ph > 5.2 && ph < 6.2;
    const want = ph >= 6.2 ? 1 : 0;
    G.gust += (want - G.gust) * Math.min(1, DT * 5);
    if (want && !G.gustWas) { sfx('wind'); G.banner = { text: t('pf.wind'), t: 1.2 }; }
    G.gustWas = want;
  }
  function updateShots() {
    for (const s of G.shots) {
      if (s.dead) continue;
      s.t += DT;
      if (s.kind === 'spit') {
        s.x += s.vx * DT;
        if (solid(Math.floor(s.x / T), Math.floor(s.y / T)) || s.t > 2) { s.dead = true; fx.sparks(s.x, s.y, { n: 8, color: '#8be05a' }); continue; }
        const B = G.boss;
        if (B && B.hp > 0 && B.st !== 'intro' && Math.abs(s.x - B.x) < B.w / 2 + 6 && s.y > B.y - B.h && s.y < B.y) { s.dead = true; bossHit('spit'); }
        continue;
      }
      if (s.kind === 'wave') {
        s.x += s.vx * DT;
        if (s.x < 20 || s.x > W - 20) s.dead = true;
        if (!P.dead && overlap(P, s)) hurt(s.x);
        continue;
      }
      if (s.st === 'puddle') {
        s.life -= DT; if (s.life <= 0) s.dead = true;
        if (!P.dead && overlap(P, { x: s.x, y: s.y, w: 18, h: 6 })) hurt(s.x);
        continue;
      }
      const py = s.y;
      s.vy += (s.g || 900) * DT; s.x += s.vx * DT; s.y += s.vy * DT;
      // lands on the floor or a ledge
      const r = Math.floor(s.y / T), c = Math.floor(s.x / T);
      if (s.vy > 0 && (solid(c, r) || (tileAt(c, r) === '=' && py <= r * T + 1))) {
        if (s.kind === 'goo') { s.st = 'puddle'; s.y = r * T; s.life = 2.2; }
        else { s.dead = true; fx.sparks(s.x, r * T, { n: 6, color: s.kind === 'snow' ? '#fff' : '#8be05a' }); }
        continue;
      }
      if (s.y > H + 20 || s.t > 4) { s.dead = true; continue; }
      if (!P.dead && overlap(P, { x: s.x, y: s.y + 4, w: s.w, h: s.h })) { s.dead = true; hurt(s.x); }
    }
    G.shots = G.shots.filter(s => !s.dead);
  }
  function updateIcicles() {
    for (const ic of G.icicles) {
      if (ic.st === 'hang' && Math.abs(P.x - ic.x) < 44 && P.y > ic.y) { ic.st = 'shake'; ic.t = 0.35; }
      else if (ic.st === 'shake') { ic.t -= DT; if (ic.t <= 0) ic.st = 'fall'; }
      else if (ic.st === 'fall') {
        ic.vy = Math.min(ic.vy + 1400 * DT, 700); ic.y += ic.vy * DT;
        if (solid(Math.floor(ic.x / T), Math.floor((ic.y + 14) / T))) { ic.st = 'gone'; sfx('crumble'); fx.sparks(ic.x, ic.y + 12, { n: 10, color: '#d9f6ff' }); }
        else if (!P.dead && overlap(P, { x: ic.x, y: ic.y + 16, w: 8, h: 14 })) { ic.st = 'gone'; hurt(ic.x); }
      }
    }
  }
  function updateCrushers() {
    for (const cr of G.crushers) {
      if (cr.floor == null) {   // find the ground below once
        let r = Math.floor((cr.top + 30) / T); while (r < ROWS && !solid(Math.floor(cr.x / T), r)) r++;
        cr.floor = r * T;
      }
      cr.t -= DT;
      if (cr.st === 'up' && cr.t <= 0) { cr.st = 'shake'; cr.t = 0.35; }
      else if (cr.st === 'shake' && cr.t <= 0) cr.st = 'drop';
      else if (cr.st === 'drop') {
        cr.y += 520 * DT;
        if (cr.y + cr.h >= cr.floor) { cr.y = cr.floor - cr.h; cr.st = 'down'; cr.t = 0.5; if (Math.abs(P.x - cr.x) < 200) { fx.shake(3, 0.15); sfx('crash'); } fx.dust(cr.x - 10, cr.floor, { n: 4 }); fx.dust(cr.x + 10, cr.floor, { n: 4 }); }
      } else if (cr.st === 'down' && cr.t <= 0) cr.st = 'rise';
      else if (cr.st === 'rise') { cr.y -= 70 * DT; if (cr.y <= cr.top) { cr.y = cr.top; cr.st = 'up'; cr.t = 1.1; } }
      if (!P.dead && (cr.st === 'drop' || cr.st === 'down') && overlap(P, { x: cr.x, y: cr.y + cr.h, w: cr.w - 2, h: cr.h + 8 })) hurt(cr.x);
      // the shaft above the crusher is solid for the player
    }
  }

  // ---------- boss: Frank ----------
  function makeBoss() {
    return { x: 360, y: -40, vx: 0, vy: 0, w: 36, h: 50, hp: 6, max: 6, st: 'intro', t: 2.2, dir: -1, rage: false, flash: 0, heartT: 16, landed: false, deadT: 0 };
  }
  function bossHit(how) {
    const B = G.boss;
    B.hp--; B.flash = 0.4; sfx('bossHit'); VALPTouch.buzz(80);
    fx.burst(B.x, B.y - B.h * 0.6, 'heavy', '#ffd84d'); fx.shake(6, 0.3); fx.hitstop(0.08);
    if (B.hp <= 0) {
      B.st = 'dead'; B.t = 2.4; B.vy = -400; sfx('win'); fx.slowmo(0.4, 1.2); fx.flash('#fff', 0.3, 0.7);
      return;
    }
    if (!B.rage && B.hp <= 3) { B.rage = true; G.banner = { text: t('pf.rage'), t: 2 }; sfx('roar'); fx.shake(8, 0.5); }
    if (how === 'stomp' || B.st === 'walk' || B.st === 'throw') { B.st = 'hurt'; B.t = 0.7; }
  }
  function updateBoss() {
    const B = G.boss;
    if (!B) return;
    if (B.flash > 0) B.flash -= DT;
    B.t -= DT;
    const floor = 15 * T;
    const sp = B.rage ? 1.3 : 1;
    if (B.st === 'dead') {
      B.vy += GRAV * 0.5 * DT; B.y += B.vy * DT; B.x += B.dir * 30 * DT;
      if (B.t <= 0 && !G.clear) { G.clear = 0.001; setTimeout(finish, 900); }
      return;
    }
    // gravity + floor
    B.vy += GRAV * DT; B.y += B.vy * DT;
    if (B.y >= floor) {
      if (!B.landed || B.st === 'slam') {
        fx.shake(B.st === 'slam' ? 8 : 6, 0.35); sfx('crash'); fx.dust(B.x - 14, floor, { n: 8 }); fx.dust(B.x + 14, floor, { n: 8 });
        if (B.st === 'slam') {
          G.shots.push({ kind: 'wave', x: B.x - 20, y: floor, vx: -220, w: 12, h: 14, t: 0 });
          G.shots.push({ kind: 'wave', x: B.x + 20, y: floor, vx: 220, w: 12, h: 14, t: 0 });
          B.st = 'walk'; B.t = 1.2;
        }
        if (!B.landed) { B.landed = true; sfx('roar'); G.banner = { text: t('pf.bossIn'), t: 2.6 }; }
      }
      B.y = floor; B.vy = 0;
    }
    const dx = P.x - B.x;
    if (B.st === 'intro') { if (B.t <= 0 && B.landed) { B.st = 'walk'; B.t = 1.5; G.banner = { text: t('pf.bossTip'), t: 4 }; } }
    else if (B.st === 'walk') {
      B.dir = dx < 0 ? -1 : 1;
      if (Math.abs(dx) > 24) B.x += B.dir * 46 * sp * DT;
      if (B.t <= 0) {
        const r = Math.random();
        if (B.rage && r < 0.3) { B.st = 'slam'; B.vy = -640; B.vx = Math.max(-200, Math.min(200, dx / 0.75)); B.landed = true; }
        else if (Math.abs(dx) > 90 && r < 0.65) { B.st = 'windup'; B.t = B.rage ? 0.5 : 0.75; sfx('roar'); }
        else { B.st = 'throw'; B.t = 0.55; }
      }
    } else if (B.st === 'slam') { B.x += B.vx * DT; }
    else if (B.st === 'windup') { if (B.t <= 0) { B.st = 'charge'; B.vx = B.dir * (B.rage ? 340 : 280); } }
    else if (B.st === 'charge') {
      B.x += B.vx * DT;
      if (Math.random() < 0.3) fx.dust(B.x - B.dir * 14, floor, { n: 1 });
      if (B.x - B.w / 2 <= T + 1 || B.x + B.w / 2 >= W - T - 1) {
        B.x = Math.max(T + B.w / 2 + 1, Math.min(W - T - B.w / 2 - 1, B.x));
        B.st = 'dazed'; B.t = B.rage ? 2.1 : 2.7; sfx('crash'); fx.shake(9, 0.4); VALPTouch.buzz(60);
        fx.burst(B.x + B.dir * 18, B.y - 36, 'heavy', '#fff');
        fx.text(Math.max(90, Math.min(W - 90, B.x)), B.y - 76, t('pf.dizzy'), { color: '#ffd84d', size: 12, life: 1.6 });
      }
    } else if (B.st === 'throw') {
      if (B.t <= 0) {
        const n = B.rage ? 5 : 3;
        for (let i = 0; i < n; i++) {
          const tx = Math.max(30, Math.min(W - 30, P.x + (i - (n - 1) / 2) * 46)), T2 = 0.95 + i * 0.12;
          G.shots.push({ kind: 'goo', x: B.x + B.dir * 10, y: B.y - 44, vx: (tx - B.x) / T2, vy: (P.y - 8 - (B.y - 44) - 0.5 * 900 * T2 * T2) / T2, w: 10, h: 10, t: 0, g: 900 });
        }
        sfx('throw'); B.st = 'walk'; B.t = (B.rage ? 1.5 : 2.1) + Math.random() * 0.7;
      }
    } else if (B.st === 'dazed' || B.st === 'hurt') { if (B.t <= 0) { B.st = 'walk'; B.t = 1.2; } }
    B.x = Math.max(T + B.w / 2, Math.min(W - T - B.w / 2, B.x));

    // touching Frank
    if (!P.dead && !G.clear && B.st !== 'intro' && overlap(P, B)) {
      const fromTop = P.vy > 0 && P.prevBot <= B.y - B.h + 12;
      if (fromTop && B.st === 'dazed') { bossHit('stomp'); P.vy = -520; P.ground = false; }
      else if (fromTop) { P.vy = -420; P.ground = false; sfx('boing'); fx.text(Math.max(50, Math.min(W - 50, B.x)), B.y - B.h - 10, t('pf.tough'), { color: '#fff', size: 10 }); }
      else if (B.st !== 'dazed' && B.st !== 'hurt') { hurt(B.x); P.vx = (P.x < B.x ? -1 : 1) * 220; }
      else P.x += (P.x < B.x ? -1 : 1) * 2;
    }
    // a heart now and then while you are hurt
    B.heartT -= DT;
    if (B.heartT <= 0) {
      B.heartT = 18;
      if (P.hearts < 3 && !G.items.some(i => i.kind === 'heart' && !i.got)) G.items.push({ kind: 'heart', x: 60 + Math.random() * (W - 120), y: -10, fall: true });
    }
  }

  // ---------- camera + drawing ----------
  let camX = 0;
  const clampCam = x => G.levelW <= VW ? (G.levelW - VW) / 2 : Math.max(0, Math.min(G.levelW - VW, x));
  function draw(dt) {
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (!G) { ctx.fillStyle = '#2a6f8f'; ctx.fillRect(0, 0, VW, H); return; }
    const look = P.face * 30 + P.vx * 0.15;
    const want = clampCam(P.x - VW / 2 + look);
    camX += (want - camX) * Math.min(1, dt * 6);
    camX = clampCam(camX);
    const cx = Math.round(camX);
    // sky + parallax
    const p = G.pal, sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, p.sky[0]); sky.addColorStop(1, p.sky[1]);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, VW, H);
    if (G.world === 1 || G.world === 6) { ctx.fillStyle = '#fff6b0'; ctx.beginPath(); ctx.arc(VW - 80, 46, G.world === 6 ? 26 : 22, 0, 7); ctx.fill(); }
    if (G.world === 4) { ctx.fillStyle = '#ffffffaa'; ctx.beginPath(); ctx.arc(VW - 110, 40, 16, 0, 7); ctx.fill(); }
    if (G.world === 3 || G.world === 7) { ctx.fillStyle = G.world === 7 ? '#ffd0a0' : '#f4f1d0'; ctx.beginPath(); ctx.arc(90, 50, 16, 0, 7); ctx.fill(); }
    const L = bgLayers(G.world);
    const par = (c, f, yOff) => { const o = Math.floor(-(cx * f) % 960); ctx.drawImage(c, o, yOff); ctx.drawImage(c, o + 960, yOff); };
    par(L.far, 0.2, 0); par(L.near, 0.45, 0);
    if (G.world === 2 || G.world === 4) {   // falling snow (on the mountain the wind blows it sideways)
      ctx.fillStyle = 'rgba(255,255,255,.8)';
      const tt = G.time / 1000, n = G.world === 4 ? 60 : 40;
      G.snowDrift = (G.snowDrift || 0) + (G.gust || 0) * 260 * (1 / 60);
      for (let i = 0; i < n; i++) { const x = ((i * 97 + tt * 14 * (1 + i % 3) - cx * 0.6 - G.snowDrift * (1 + i % 3) * 0.5) % VW + VW) % VW, y = ((i * 53 + tt * (22 + i % 5 * 6)) % H); ctx.fillRect(Math.floor(x), Math.floor(y), 2, 2); }
    }
    if (G.wind && (G.gust > 0.05 || G.windWarn)) {   // wind streaks: a few while it warns, many in a gust
      const tt = G.time / 1000, n = G.gust > 0.05 ? Math.round(26 * G.gust) : 6;
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      for (let i = 0; i < n; i++) { const x = VW - ((i * 131 + tt * (420 + i % 4 * 80)) % (VW + 80)), y = (i * 37 + 20) % (H - 30); ctx.fillRect(Math.floor(x), y, 18 + i % 3 * 8, 1); }
    }
    if (G.sea) {   // drifting light specks and bubbles
      const tt = G.time / 1000;
      ctx.fillStyle = 'rgba(220,250,255,.45)';
      for (let i = 0; i < 26; i++) { const x = ((i * 89 - cx * 0.5 + Math.sin(tt + i) * 8) % VW + VW) % VW, y = H - ((i * 61 + tt * (12 + i % 4 * 5)) % (H + 10)); ctx.fillRect(Math.floor(x), Math.floor(y), i % 5 ? 1 : 2, i % 5 ? 1 : 2); }
    }

    ctx.save();
    fx.camera(ctx, VW, H);
    ctx.translate(-cx, 0);
    { const sx = Math.max(0, cx), sw = Math.min(G.levelW, cx + VW) - sx; if (sw > 0) ctx.drawImage(G.tiles, sx, 0, sw, H, sx, 0, sw, H); }
    if (cx < 0) {   // a room narrower than the screen (the boss room): solid wall outside it
      ctx.fillStyle = G.pal.dirt; ctx.fillRect(cx, 0, -cx, H); ctx.fillRect(G.levelW, 0, -cx + 2, H);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < H; y += T) { ctx.fillRect(cx, y + T - 1, -cx, 1); ctx.fillRect(G.levelW, y + T - 1, -cx + 2, 1); }
    }
    drawLiquids(cx);
    drawConveyorsAndCrumble(cx);
    drawDraftsAndRollers(cx);
    drawThings(cx);
    drawEnemies(cx);
    drawBoss();
    drawPlayer();
    drawFakes(cx);
    drawShots();
    fx.drawWorld(ctx);
    ctx.restore();
    fx.drawScreen(ctx, VW, H);
    drawIris(cx);
    drawHud();
  }

  // fake walls: drawn over everything in the stage; see-through while you are inside or right next to them
  function drawFakes(cx) {
    if (!G.tilesFake) return;
    const tt = G.time / 1000, inG = {};
    for (const f of G.fakes) {   // which rooms is the player touching?
      const x = f.c * T, y = f.r * T;
      if (Math.abs(P.x - (x + 8)) < 8 + P.w / 2 + 3 && P.y > y - 3 && P.y - P.h < y + T + 3) inG[f.grp] = 1;
    }
    G.fakeA = G.fakeA.map((a, i) => a + ((inG[i] ? 0.25 : 1) - a) * 0.2);
    for (const f of G.fakes) {
      const x = f.c * T, y = f.r * T;
      if (x + T < cx || x > cx + VW) continue;
      ctx.globalAlpha = G.fakeA[f.grp]; ctx.drawImage(G.tilesFake, x, y, T, T, x, y, T, T); ctx.globalAlpha = 1;
    }
    // a tiny twinkle now and then shows where the secret star is
    const st = G.starAt;
    if (st && !st.got && Math.sin(tt * 2.1) > 0.93 && vis(st.x, cx)) { ctx.fillStyle = '#fff6b0'; ctx.fillRect(Math.round(st.x + 3), Math.round(st.y - 6), 2, 2); ctx.fillRect(Math.round(st.x + 2), Math.round(st.y - 5), 4, 0.8); }
  }
  // updrafts (bubble vents under the sea, fans on the tower) and snowball rollers
  function drawDraftsAndRollers(cx) {
    const tt = G.time / 1000;
    for (const d of G.drafts) {
      if (!vis(d.x, cx)) continue;
      if (G.sea) {
        ctx.fillStyle = '#6f5a3a'; ctx.beginPath(); ctx.ellipse(d.x, d.y - 3, 10, 5, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = 'rgba(230,251,255,.8)';
        for (let i = 0; i < 9; i++) { const k2 = (tt * 1.2 + i / 9) % 1, by = d.y - 6 - k2 * (d.y - d.top), bx = d.x + Math.sin(tt * 4 + i * 2) * 5; ctx.beginPath(); ctx.arc(bx, by, 1.5 + (i % 3), 0, 7); ctx.fill(); }
      } else {
        ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(d.x - 12, d.top, 24, d.y - d.top);
        ctx.fillStyle = 'rgba(255,255,255,.7)';
        for (let i = 0; i < 6; i++) { const k2 = (tt * 1.6 + i / 6) % 1; ctx.fillRect(Math.round(d.x - 9 + (i * 7) % 18), Math.round(d.y - 8 - k2 * (d.y - d.top)), 1, 7); }
        ctx.fillStyle = '#3f4a63'; ctx.fillRect(d.x - 11, d.y - 6, 22, 6);
        ctx.fillStyle = '#9aa3b5'; const sp = Math.floor(tt * 20) % 2;
        ctx.fillRect(d.x - 9, d.y - 5 + sp, 18, 1); ctx.fillRect(d.x - 9, d.y - 3 - sp, 18, 1);
      }
    }
    for (const r of G.rollers) {
      if (!vis(r.x, cx)) continue;
      const sh = r.shake > 0 ? Math.round(Math.sin(tt * 60)) : 0;
      ctx.fillStyle = '#eef6ff'; ctx.beginPath(); ctx.ellipse(r.x + sh, r.y - 6, 14, 9, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#cfe3f3'; ctx.fillRect(r.x - 12 + sh, r.y - 3, 24, 3);
      drawEmoji('⛄', r.x + 4 + sh, r.y - 14, 14);
    }
  }
  // a circle that closes on the player (lost all hearts, stage clear) and opens again (start, back at the flag)
  function drawIris(cx) {
    let u = 1;
    if (P.dead && P.dead < 0.45) u = P.dead / 0.45;
    else if (G.clear > 0.9) u = Math.max(0, 1 - (G.clear - 0.9) / 0.55);
    else if (G.irisIn > 0) u = 1 - G.irisIn / 0.5;
    if (u >= 1) return;
    const px = P.x - cx, py = P.y - 14, R = Math.max(0, u * u) * (VW + 80);
    ctx.save(); ctx.fillStyle = '#0d1018';
    ctx.beginPath(); ctx.rect(0, 0, VW, H); ctx.arc(px, py, R, 0, Math.PI * 2, true); ctx.fill();
    ctx.restore();
  }
  const vis = (x, cx, m = 40) => x > cx - m && x < cx + VW + m;
  function drawLiquids(cx) {
    const p = G.pal, tt = G.time / 1000;
    const c0 = Math.max(0, Math.floor(cx / T)), c1 = Math.min(G.cols - 1, Math.floor((cx + VW) / T));
    for (let r = 0; r < ROWS; r++) for (let c = c0; c <= c1; c++) {
      if (G.grid[r][c] !== '~') continue;
      const x = c * T, y = r * T, surf = tileAt(c, r - 1) !== '~';
      ctx.fillStyle = p.liq; ctx.fillRect(x, y + (surf ? 4 : 0), T, surf ? T - 4 : T);
      if (surf) {
        ctx.fillStyle = p.liq2;
        const off = Math.round(Math.sin(tt * 3 + c) * 1.5);
        ctx.fillRect(x, y + 4 + off, T, 2);
        if ((c + Math.floor(tt * 2)) % 4 === 0) ctx.fillRect(x + 5, y + 8, 4, 1);
        if (G.world === 3 && (c * 7 + Math.floor(tt * 3)) % 9 === 0) { ctx.beginPath(); ctx.arc(x + 8, y + 3 - (tt * 10 % 4), 2, 0, 7); ctx.fill(); }
      }
    }
  }
  function drawConveyorsAndCrumble(cx) {
    const tt = G.time / 1000;
    const c0 = Math.max(0, Math.floor(cx / T)), c1 = Math.min(G.cols - 1, Math.floor((cx + VW) / T));
    for (let r = 0; r < ROWS; r++) for (let c = c0; c <= c1; c++) {
      const ch = G.grid[r][c], x = c * T, y = r * T;
      if (ch === '<' || ch === '>') {
        ctx.fillStyle = '#3a3f4e'; ctx.fillRect(x, y, T, T);
        ctx.fillStyle = '#2a2e38'; ctx.fillRect(x, y + 2, T, 6);
        ctx.fillStyle = '#f2c94c';
        const d = ch === '>' ? 1 : -1, o = ((tt * 30 * d) % 8 + 8) % 8;
        for (let i = -1; i < 3; i++) { const ax = x + i * 8 + o; if (ax >= x - 2 && ax < x + T - 2) { ctx.fillRect(ax, y + 4, 3, 2); } }
        ctx.fillStyle = '#6b7286'; ctx.beginPath(); ctx.arc(x + 8, y + 12, 3, 0, 7); ctx.fill();
      } else if (ch === 'S') {
        const s = G.crumble[r * G.cols + c];
        if (!s || !s.on) continue;
        const sh = s.t >= 0 ? Math.round(Math.sin(tt * 60) * 1) : 0;
        ctx.fillStyle = G.pal.top; ctx.fillRect(x + sh, y, T, T);
        ctx.fillStyle = G.pal.top2; ctx.fillRect(x + sh, y + T - 3, T, 3);
        ctx.strokeStyle = '#8aa3c4'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 3 + sh, y + 2); ctx.lineTo(x + 7 + sh, y + 8); ctx.lineTo(x + 5 + sh, y + 13); ctx.moveTo(x + 7 + sh, y + 8); ctx.lineTo(x + 12 + sh, y + 9); ctx.stroke();
      }
    }
  }
  function drawThings(cx) {
    const tt = G.time / 1000;
    // moving ledges
    for (const pl of G.plats) {
      if (!vis(pl.x, cx, 60)) continue;
      const x = Math.round(pl.x - pl.w / 2), y = Math.round(pl.y);
      if (G.world === 1) {
        ctx.fillStyle = '#3f9e3a'; ctx.beginPath(); ctx.ellipse(x + 24, y + 3, 26, 6, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#6fd14f'; ctx.beginPath(); ctx.ellipse(x + 24, y + 2, 24, 5, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#ff9ec7'; ctx.fillRect(x + 34, y - 2, 4, 3);
      } else if (G.world === 6 && pl.kind === 'v') {   // a little lift cage
        ctx.fillStyle = '#3f4a63'; ctx.fillRect(x, y, pl.w, 7);
        ctx.fillStyle = '#ffb347'; ctx.fillRect(x, y, pl.w, 2);
        ctx.strokeStyle = '#7f8faf'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 4, y); ctx.lineTo(x + 4, 0); ctx.moveTo(x + pl.w - 4, y); ctx.lineTo(x + pl.w - 4, 0); ctx.stroke();
      } else {
        ctx.fillStyle = G.pal.plank; ctx.fillRect(x, y, pl.w, 6);
        ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(x, y + 5, pl.w, 2);
        ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(x, y, pl.w, 1);
        if (STYLE[G.world] !== 'soil') { ctx.fillStyle = '#f2c94c'; for (let i = 4; i < pl.w; i += 12) ctx.fillRect(x + i, y + 2, 5, 2); }
      }
    }
    // springs
    for (const s of G.springs) {
      if (!vis(s.x, cx)) continue;
      const sq = s.t > 0 ? 3 : 0, x = s.x, y = s.y;
      ctx.fillStyle = '#f4e9d8'; ctx.fillRect(x - 3, y - 7 + sq, 6, 7 - sq);
      ctx.fillStyle = ['', '#e8433f', '#5aa7ff', '#9aa3b5', '#5aa7ff', '#ff8fa3', '#9aa3b5', '#9aa3b5'][G.world] || '#e8433f';
      ctx.beginPath(); ctx.ellipse(x, y - 8 + sq, 9, 6 - sq / 2, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(x - 5, y - 12 + sq, 2, 2); ctx.fillRect(x + 2, y - 11 + sq, 2, 2);
    }
    // hooks (glow when the tongue can reach them)
    for (const hk of G.hooks) {
      if (!vis(hk.x, cx)) continue;
      const m = mouth(), d = Math.hypot(hk.x - m.x, hk.y - m.y), can = d < HOOK_RANGE && (hk.x - m.x) * P.face > -10 && hk.y - m.y <= 48;
      ctx.strokeStyle = '#4a8f44'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hk.x, 0); ctx.lineTo(hk.x, hk.y - 7); ctx.stroke();
      if (can) { ctx.fillStyle = `rgba(255,220,120,${0.25 + 0.15 * Math.sin(tt * 8)})`; ctx.beginPath(); ctx.arc(hk.x, hk.y, 12, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#e8433f'; ctx.beginPath(); ctx.arc(hk.x, hk.y, 6, 0, 7); ctx.fill();
      ctx.fillStyle = '#ff9a8a'; ctx.fillRect(hk.x - 3, hk.y - 3, 2, 2);
      ctx.fillStyle = '#6fd14f'; ctx.fillRect(hk.x - 1, hk.y - 9, 5, 3);
    }
    // signs
    for (const s of G.signs) {
      if (!vis(s.x, cx)) continue;
      ctx.fillStyle = '#7a4a2a'; ctx.fillRect(s.x - 1, s.y - 14, 3, 14);
      ctx.fillStyle = '#c98f55'; ctx.fillRect(s.x - 9, s.y - 22, 19, 11);
      ctx.fillStyle = '#7a4a2a'; ctx.fillRect(s.x - 9, s.y - 12, 19, 1);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 9px Galmuri11, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', s.x + 1, s.y - 16);
    }
    // checkpoint flags
    for (const f of G.flags) {
      if (!vis(f.x, cx)) continue;
      ctx.fillStyle = '#ddd'; ctx.fillRect(f.x - 1, f.y - 40, 2, 40);
      ctx.fillStyle = f.on ? '#45c35a' : '#8a8f9c';
      const wv = Math.round(Math.sin(tt * 5) * 1.5);
      ctx.beginPath(); ctx.moveTo(f.x + 1, f.y - 40); ctx.lineTo(f.x + 20, f.y - 34 + wv); ctx.lineTo(f.x + 1, f.y - 27); ctx.fill();
      if (f.on) drawEmoji('🐸', f.x + 8, f.y - 34, 8);
    }
    // goal
    if (G.goal && vis(G.goal.x, cx, 60)) {
      const g = G.goal;
      ctx.fillStyle = '#f4f1e0'; ctx.fillRect(g.x - 2, g.y - 72, 4, 72);
      ctx.fillStyle = '#ffd84d'; ctx.beginPath(); ctx.arc(g.x, g.y - 74, 5, 0, 7); ctx.fill();
      const wv = Math.sin(tt * 4) * 2;
      ctx.fillStyle = '#ffcf3f'; ctx.beginPath(); ctx.moveTo(g.x + 2, g.y - 70); ctx.lineTo(g.x + 34, g.y - 62 + wv); ctx.lineTo(g.x + 2, g.y - 50); ctx.fill();
      ctx.fillStyle = '#7a4a00'; ctx.font = 'bold 8px Galmuri11, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('VALP', g.x + 15, g.y - 61 + wv / 2);
      ctx.fillStyle = '#ffffff99';
      for (let i = 0; i < 3; i++) { const a = tt * 2 + i * 2.1; ctx.fillRect(Math.round(g.x + Math.cos(a) * 18), Math.round(g.y - 40 + Math.sin(a) * 18), 2, 2); }
    }
    // items
    for (const it of G.items) {
      if (it.got || !vis(it.x, cx)) continue;
      const bob = Math.round(Math.sin(tt * 3 + it.x * 0.05) * 2);
      if (it.kind === 'clover') drawEmoji('🍀', it.x, it.y + bob, 11);
      else if (it.kind === 'star') {
        ctx.fillStyle = `rgba(255,240,140,${0.3 + 0.2 * Math.sin(tt * 5)})`; ctx.beginPath(); ctx.arc(it.x, it.y + bob, 11, 0, 7); ctx.fill();
        drawEmoji('⭐', it.x, it.y + bob, 14);
      }
      else if (it.kind === 'heart') drawEmoji('❤️', it.x, it.y + bob, 12);
      else {
        const gl = 0.35 + 0.2 * Math.sin(tt * 6);
        ctx.fillStyle = `rgba(255,216,77,${gl})`; ctx.beginPath(); ctx.arc(it.x, it.y + bob, 10, 0, 7); ctx.fill();
        const wing = Math.sin(tt * 30) > 0 ? 4 : 2;
        ctx.fillStyle = '#ffffffdd'; ctx.fillRect(it.x - 6, it.y + bob - wing - 1, 5, wing); ctx.fillRect(it.x + 1, it.y + bob - wing - 1, 5, wing);
        ctx.fillStyle = '#ffcf1f'; ctx.beginPath(); ctx.ellipse(it.x, it.y + bob + 1, 5, 4, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#7a4a00'; ctx.fillRect(it.x - 3, it.y + bob, 1, 2); ctx.fillRect(it.x + 2, it.y + bob, 1, 2);
      }
    }
    // icicles
    for (const ic of G.icicles) {
      if (ic.st === 'gone' || !vis(ic.x, cx)) continue;
      const sh = ic.st === 'shake' ? Math.round(Math.sin(tt * 70)) : 0;
      ctx.fillStyle = '#c9f0ff'; ctx.beginPath(); ctx.moveTo(ic.x - 6 + sh, ic.y); ctx.lineTo(ic.x + 6 + sh, ic.y); ctx.lineTo(ic.x + sh, ic.y + 18); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(ic.x - 3 + sh, ic.y + 1, 2, 7);
    }
    // crushers
    for (const cr of G.crushers) {
      if (!vis(cr.x, cx)) continue;
      const sh = cr.st === 'shake' ? Math.round(Math.sin(tt * 70)) : 0, x = Math.round(cr.x - cr.w / 2) + sh, y = Math.round(cr.y);
      ctx.fillStyle = '#5b6274'; ctx.fillRect(cr.x - 3, cr.top, 6, Math.max(0, y - cr.top));
      ctx.fillStyle = '#7c8597'; ctx.fillRect(x, y, cr.w, cr.h);
      ctx.fillStyle = '#a3abbe'; ctx.fillRect(x, y, cr.w, 3);
      ctx.fillStyle = '#2a2e38'; ctx.fillRect(x + 6, y + 9, 5, 5); ctx.fillRect(x + cr.w - 11, y + 9, 5, 5);
      ctx.fillStyle = '#f2c94c'; for (let i = 0; i < cr.w; i += 8) ctx.fillRect(x + i, y + cr.h - 4, 4, 4);
      ctx.fillStyle = '#1f222b'; for (let i = 0; i < cr.w; i += 8) ctx.fillRect(x + i + 4, y + cr.h - 4, 4, 4);
    }
  }
  function drawEnemies(cx) {
    for (const e of G.enemies) {
      if (!vis(e.x, cx)) continue;
      if (!e.alive) {
        if (e.dieT > 0) { ctx.globalAlpha = e.dieT / 0.5; ctx.save(); ctx.translate(e.x, e.y); ctx.scale(1, 0.4); drawEnemyBody(e, 0, 0); ctx.restore(); ctx.globalAlpha = 1; }
        continue;
      }
      drawEnemyBody(e, e.x, e.y);
    }
  }
  function drawEnemyBody(e, x, y) {
    const p = G.pal, step = Math.floor(e.t * 6) % 2;
    if (e.kind === 'walker') drawEmoji(p.walker, x, y - 7 - step, 14, e.dir > 0 && G.world !== 1);
    else if (e.kind === 'ball') {
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y - 8, 8, 0, 7); ctx.fill();
      ctx.fillStyle = '#cfe3f3'; ctx.beginPath(); ctx.arc(x + 2, y - 6, 5, 0, 7); ctx.fill();
      const a = e.spin || 0; ctx.fillStyle = '#9fb8d6';
      ctx.fillRect(Math.round(x + Math.cos(a) * 4), Math.round(y - 8 + Math.sin(a) * 4), 2, 2); ctx.fillRect(Math.round(x - Math.cos(a) * 4), Math.round(y - 8 - Math.sin(a) * 4), 2, 2);
    } else if (e.kind === 'jelly') {
      const sq = e.squish > 0 ? 3 : 0;
      ctx.fillStyle = 'rgba(255,170,230,.85)'; ctx.beginPath(); ctx.ellipse(x, y - 10 + sq, 8 + sq / 2, 7 - sq, 0, Math.PI, 0); ctx.fill();
      ctx.fillRect(x - 8, y - 10 + sq, 16, 2);
      ctx.strokeStyle = 'rgba(255,190,240,.8)'; ctx.lineWidth = 1; ctx.beginPath();
      for (let i = -1; i <= 1; i++) { ctx.moveTo(x + i * 5, y - 8); ctx.lineTo(x + i * 5 + Math.sin(e.t * 5 + i) * 2, y + 4); }
      ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(x - 4, y - 14 + sq, 2, 2);
    }
    else if (e.kind === 'flyer') drawEmoji(p.flyer, x, y - 6, 14, e.dir > 0);
    else if (e.kind === 'zombie') {
      const im = IMG.zombie;
      if (ok(im)) { const f = e.stun > 0 ? 1 : Math.floor(e.t * 5) % 3; ctx.drawImage(im, f * 32, 0, 32, 32, Math.round(x - 16), Math.round(y - 31), 32, 32); }
      else { ctx.fillStyle = '#6aa84f'; ctx.fillRect(x - 8, y - 28, 16, 28); }
      if (e.stun > 0) drawEmoji('💫', x, y - 34, 10);
    } else if (e.kind === 'thrower') {
      if (G.world === 3 && ok(IMG.spitter)) {
        const f = e.shoot > 0 ? 2 : Math.floor(e.t * 2) % 2;
        ctx.save(); ctx.translate(Math.round(x), 0); if (e.dir < 0) ctx.scale(-1, 1);
        ctx.drawImage(IMG.spitter, f * 32, 0, 32, 32, -16, Math.round(y - 31), 32, 32); ctx.restore();
      } else drawEmoji('⛄', x, y - 12, 22);
    }
  }
  function drawShots() {
    for (const s of G.shots) {
      if (s.kind === 'snow') { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s.x, s.y + 4, 4, 0, 7); ctx.fill(); }
      else if (s.kind === 'goo2' || (s.kind === 'goo' && s.st !== 'puddle')) {
        ctx.fillStyle = '#5fcf3f'; ctx.beginPath(); ctx.arc(s.x, s.y + 4, s.kind === 'goo' ? 6 : 4, 0, 7); ctx.fill();
        ctx.fillStyle = '#d2ff8f'; ctx.fillRect(s.x - 2, s.y + 1, 2, 2);
      } else if (s.kind === 'goo') {
        const a = Math.min(1, s.life / 0.5);
        ctx.globalAlpha = a; ctx.fillStyle = '#5fcf3f'; ctx.beginPath(); ctx.ellipse(s.x, s.y - 2, 10, 3, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#d2ff8f'; ctx.fillRect(s.x - 5, s.y - 4, 3, 1); ctx.globalAlpha = 1;
      } else if (s.kind === 'spit') {
        ctx.fillStyle = '#8be05a'; ctx.beginPath(); ctx.arc(s.x, s.y, 6, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillRect(s.x - 2, s.y - 3, 2, 2);
      } else if (s.kind === 'wave') {
        ctx.fillStyle = '#ffb36b';
        ctx.beginPath(); ctx.moveTo(s.x - 7, s.y); ctx.lineTo(s.x, s.y - 14); ctx.lineTo(s.x + 7, s.y); ctx.fill();
        ctx.fillStyle = '#fff3c4'; ctx.fillRect(s.x - 1, s.y - 9, 2, 6);
      }
    }
  }
  function drawBoss() {
    const B = G.boss;
    if (!B) return;
    const wind = B.st === 'windup' || B.st === 'throw';
    const im = B.rage ? (wind ? IMG.rageW : IMG.rage) : (wind ? IMG.frankW : IMG.frank);
    const sh = B.st === 'windup' ? Math.round(Math.sin(G.time / 15)) * 2 : 0;
    ctx.save();
    ctx.translate(Math.round(B.x + sh), Math.round(B.y));
    if (B.st === 'dead') ctx.rotate(Math.min(1.4, (2.4 - B.t) * 1.2) * B.dir);
    if (B.dir > 0) ctx.scale(-1, 1);
    if (B.flash > 0 && Math.floor(B.flash * 20) % 2 === 0) ctx.globalAlpha = 0.45;
    if (ok(im)) ctx.drawImage(im, -36, -70, 72, 72);
    else { ctx.fillStyle = '#6a8f5a'; ctx.fillRect(-18, -50, 36, 50); }
    ctx.restore();
    if (B.st === 'dazed') {
      const tt = G.time / 1000;
      for (let i = 0; i < 3; i++) { const a = tt * 5 + i * 2.1; drawEmoji('⭐', B.x + Math.cos(a) * 16, B.y - 64 + Math.sin(a) * 5, 9); }
    }
  }
  function drawPlayer() {
    if (hiddenStars() === IDS.length && !P.dead && Math.abs(P.vx) > 40 && Math.random() < 0.25) fx.sparks(P.x - P.face * 6, P.y - 10, { n: 1, colors: ['#ffe066', '#fff6b0', '#ffd84d'], speed: 20, gravity: 40, life: 0.5, size: 2 });
    if (P.inv > 0 && !P.dead && Math.floor(P.inv * 12) % 2 === 0) return drawTongue();
    const sh = sheets[charId], row = P.face < 0 ? 1 : 2;
    let col = 1;
    if (!P.ground && !P.dead) col = P.vy < 0 ? 0 : 2;
    else if (Math.abs(P.vx) > 10) col = [0, 1, 2, 1][Math.floor(P.anim) % 4];
    const sx = 1 + P.sq * 0.6, sy = 1 - P.sq;
    ctx.save();
    ctx.translate(Math.round(P.x), Math.round(P.y));
    if (P.dead) ctx.rotate((1.1 - P.dead) * 6 * P.face);
    ctx.scale(sx, sy);
    if (sh && sh.complete && sh.naturalWidth) ctx.drawImage(sh, col * 32, row * 32, 32, 32, -16, -31, 32, 32);
    else { ctx.fillStyle = '#6fd14f'; ctx.fillRect(-7, -24, 14, 24); }
    ctx.restore();
    if (P.goo) { ctx.fillStyle = '#5fcf3f'; ctx.beginPath(); ctx.arc(P.x + P.face * 9, P.y - 13, 4, 0, 7); ctx.fill(); }
    drawTongue();
  }
  function drawTongue() {
    if (!P.tongue) return;
    const m = mouth(), tg = P.tongue;
    const tx = m.x + tg.ux * tg.len, ty = m.y + tg.uy * tg.len;
    ctx.strokeStyle = '#ff6f91'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.fillStyle = '#ff4f7b'; ctx.beginPath(); ctx.arc(tx, ty, 3.5, 0, 7); ctx.fill();
  }

  function drawHud() {
    ctx.textBaseline = 'middle';
    // hearts
    for (let i = 0; i < 3; i++) { ctx.globalAlpha = i < P.hearts ? 1 : 0.25; drawEmoji('❤️', 84 + i * 15, 14, 12); }
    ctx.globalAlpha = 1;
    // clovers + golden flies
    drawEmoji('🍀', 140, 14, 11);
    ctx.font = 'bold 11px Galmuri11, monospace'; ctx.textAlign = 'left';
    const txt = (s, x, y, col) => { ctx.fillStyle = '#10131b'; ctx.fillText(s, x + 1, y + 1); ctx.fillStyle = col; ctx.fillText(s, x, y); };
    txt(String(G.clovers), 149, 15, '#fff');
    for (let i = 0; i < 3; i++) {
      const got = G.goldMask & (1 << i);
      ctx.fillStyle = got ? '#ffd84d' : 'rgba(255,255,255,.25)';
      const pop = got && i === G.lastGold && G.hudPop > 0 ? 1 + G.hudPop * 1.4 : 1;
      ctx.beginPath(); ctx.ellipse(182 + i * 13, 15, 5 * pop, 4 * pop, 0, 0, 7); ctx.fill();
      if (got) { ctx.fillStyle = '#fff'; ctx.fillRect(179 + i * 13, 9, 3, 2); ctx.fillRect(183 + i * 13, 9, 3, 2); }
    }
    // the hidden star of this stage
    let sx2 = 226;
    if (G.starAt) {
      ctx.globalAlpha = G.star ? 1 : 0.25;
      const pop = G.star && G.lastGold === -1 && G.hudPop > 0 ? 1 + G.hudPop : 1;
      drawEmoji('⭐', 228, 14, Math.round(11 * pop)); ctx.globalAlpha = 1; sx2 = 242;
    }
    // stage + time
    ctx.textAlign = 'left';
    txt(`${G.id === 'boss' ? '👹' : G.id}  ${fmtT(G.time)}`, sx2, 15, '#ffe9a8');
    if (G.wind && (G.windWarn || G.gust > 0.3) && Math.floor(G.time / 200) % 2 === 0) drawEmoji('💨', sx2 + 92, 14, 13);
    // boss bar
    const B = G.boss;
    if (B && B.st !== 'intro' || (B && B.landed)) {
      const w = 150, x = (VW - w) / 2, y = 30;
      ctx.fillStyle = '#10131b'; ctx.fillRect(x - 2, y - 2, w + 4, 10);
      ctx.fillStyle = '#5a1f2a'; ctx.fillRect(x, y, w, 6);
      ctx.fillStyle = B.rage ? '#ff5a3c' : '#e8433f'; ctx.fillRect(x, y, w * Math.max(0, B.hp) / B.max, 6);
      ctx.font = 'bold 8px Galmuri11, monospace'; ctx.textAlign = 'center'; txt(t('pf.hp') === 'pf.hp' ? 'FRANK' : t('pf.hp'), VW / 2, y + 14, '#fff');
    }
    // banner / sign hint
    const msg = G.banner.t > 0 ? G.banner.text : G.hint ? t('pf.s.' + G.hint.key) : '';
    if (msg) {
      ctx.font = 'bold 10px Galmuri11, monospace'; ctx.textAlign = 'center';
      const lines = wrap(msg, VW - 60);
      const bh = lines.length * 14 + 10, by = G.boss ? 52 : 34;
      ctx.fillStyle = 'rgba(16,19,27,.82)'; ctx.fillRect(24, by, VW - 48, bh);
      ctx.strokeStyle = '#ffd84d'; ctx.lineWidth = 2; ctx.strokeRect(24, by, VW - 48, bh);
      lines.forEach((l, i) => { ctx.fillStyle = '#fff'; ctx.fillText(l, VW / 2, by + 12 + i * 14); });
    }
    // stage intro
    if (G.time < 1800 && !G.boss) {
      const a = Math.min(1, (1800 - G.time) / 400);
      ctx.globalAlpha = a; ctx.font = 'bold 18px Galmuri11, monospace'; ctx.textAlign = 'center';
      txt(`${G.id}  ${t('pf.w' + G.world)}`, VW / 2, H / 2 - 30, '#ffe9a8');
      ctx.globalAlpha = 1;
    }
  }
  function wrap(s, maxW) {
    const words = String(s).split(' '), out = []; let line = '';
    for (const w of words) { const tr = line ? line + ' ' + w : w; if (ctx.measureText(tr).width > maxW && line) { out.push(line); line = w; } else line = tr; }
    if (line) out.push(line);
    return out;
  }

  // ---------- screens ----------
  let paused = false, running = false, last = 0, acc = 0, current = null;
  function show(id) { ['menu', 'paused', 'over'].forEach(x => { $(x).hidden = x !== id; }); }
  function start(id) {
    if (!unlocked(id)) return;
    current = id;
    G = load(id);
    P = newPlayer(G.start.x, G.start.y);
    camX = clampCam(P.x - VW * 0.4);
    fx.clear();
    paused = false; running = true;
    show(null);
    $('pad').hidden = !VALPTouch.isTouch;
    $('pauseBtn').hidden = false;
    jumpPress = tonguePress = 0;
    if (id === 'boss') G.banner = { text: '', t: 0 };
    G.irisIn = 0.5;
  }
  function togglePause() {
    if (!G || G.clear) return;
    paused = !paused; show(paused ? 'paused' : null);
  }
  function finish() {
    if (!G || G.over) return;
    G.over = true; running = false;
    const id = G.id, ms = Math.round(G.time);
    let newT = false;
    if (id === 'boss') {
      const b = SAVE.boss; b.c = 1; if (!b.t || ms < b.t) { b.t = ms; newT = true; }
    } else {
      const s = SAVE.st[id] || (SAVE.st[id] = {});
      s.c = 1; s.m = (s.m || 0) | G.goldMask; if (!s.t || ms < s.t) { s.t = ms; newT = true; }
      s.o = Math.max(s.o || 0, G.clovers);
      if (G.star) s.s = 1;
    }
    store();
    $('overTitle').textContent = id === 'boss' ? t('pf.win') : t('pf.clear');
    const lines = [];
    if (id === 'boss') lines.push(t('pf.winSub'));
    else {
      lines.push(t('pf.stars', { n: bits(G.goldMask) })); lines.push(t('pf.clovers', { n: G.clovers, m: G.cloverTotal }));
      lines.push(G.star ? t('pf.starGot') : SAVE.st[id].s ? '⭐ ✓' : t('pf.starNo'));
    }
    const best = id === 'boss' ? SAVE.boss.t : SAVE.st[id].t;
    lines.push(`⏱ ${fmtT(ms)}` + (newT ? `  🎉 ${t('pf.newTime')}` : `  (${t('pf.bestT', { t: fmtT(best) })})`));
    lines.push(t('pf.total', { n: totalStars(), m: IDS.length * 3 }) + ' · ' + t('pf.starsTot', { n: hiddenStars(), m: IDS.length }));
    if (G.star && hiddenStars() === IDS.length) lines.push(t('pf.allStars'));
    $('overText').textContent = lines.join('\n');
    const i = IDS.indexOf(id), next = id === 'boss' ? null : (i < IDS.length - 1 ? IDS[i + 1] : 'boss');
    $('nextBtn').hidden = !next;
    $('nextBtn').onclick = () => start(next);
    $('pad').hidden = true; $('pauseBtn').hidden = true;
    show('over');
  }
  function toMenu() {
    running = false; G = null; P = null; paused = false;
    $('pad').hidden = true; $('pauseBtn').hidden = true;
    buildMap(); show('menu');
  }

  // ---------- world map (menu) ----------
  // 6 worlds on a little island map, Frank's roof on top of the tower; tap a world to see its 3 stages
  const MAPW = 360, MAPH = 180;
  const NODES = [null, [40, 142], [102, 106], [160, 144], [214, 96], [268, 146], [320, 104], [320, 34]];   // [x, y] per world, 7 = boss
  const worldIds = w => IDS.filter(id => PF_LEVELS.worldOf(id) === w);
  const worldOpen = w => w === 7 ? unlocked('boss') : unlocked(worldIds(w)[0]);
  let selWorld = 0, mapT = 0;
  function defaultWorld() {
    let best = 1;
    for (let w = 1; w <= NWORLDS; w++) if (worldOpen(w)) best = w;
    if (best === NWORLDS && worldIds(NWORLDS).every(cleared) && worldOpen(7)) best = 7;
    return best;
  }
  function drawWorldMap() {
    const c = $('wmap'); if (!c) return;
    const g = c.getContext('2d'), tt = mapT;
    g.setTransform(c.width / MAPW, 0, 0, c.height / MAPH, 0, 0); g.imageSmoothingEnabled = false;
    // sea + islands
    g.fillStyle = '#2f7fb0'; g.fillRect(0, 0, MAPW, MAPH);
    g.fillStyle = '#3f93c4'; for (let i = 0; i < 14; i++) g.fillRect((i * 53 + Math.floor(tt * 6)) % MAPW, 10 + (i * 29) % 160, 8, 1);
    const blob = (x, y, rx, ry, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
    blob(70, 150, 70, 36, '#e9d79a'); blob(66, 148, 64, 32, '#6fd14f'); blob(110, 112, 40, 24, '#eef6ff'); blob(165, 150, 42, 26, '#7c8597');
    blob(214, 112, 44, 30, '#8b9cc4');
    g.fillStyle = '#f4f8ff'; g.beginPath(); g.moveTo(190, 100); g.lineTo(214, 62); g.lineTo(238, 100); g.fill();
    g.fillStyle = '#8b9cc4'; g.beginPath(); g.moveTo(196, 100); g.lineTo(214, 76); g.lineTo(232, 100); g.fill();
    blob(268, 150, 34, 20, '#1b4f7a'); g.strokeStyle = '#7fd3ff'; g.lineWidth = 1; g.beginPath(); g.ellipse(268, 150, 22 + Math.sin(tt * 3) * 2, 11, 0, 0, 7); g.stroke();
    blob(320, 160, 34, 18, '#c9b06a');
    // VALP Tower: girders from the island up to the roof
    g.strokeStyle = '#5b6a8a'; g.lineWidth = 2; g.beginPath();
    g.moveTo(310, 160); g.lineTo(314, 44); g.moveTo(330, 160); g.lineTo(326, 44);
    for (let y = 156; y > 48; y -= 12) { g.moveTo(311, y); g.lineTo(329, y - 12); g.moveTo(329, y); g.lineTo(311, y - 12); }
    g.stroke(); g.fillStyle = '#3c2b33'; g.fillRect(306, 38, 28, 7); g.fillStyle = '#ff5a5a'; g.fillRect(319, 24, 2, 14); if (Math.sin(tt * 4) > 0) g.fillRect(318, 22, 4, 3);
    // the path between worlds
    for (let w = 1; w < 7; w++) {
      const a = NODES[w], b = NODES[w + 1], open = worldOpen(w + 1), n = 10;
      g.fillStyle = open ? '#ffd84d' : 'rgba(30,35,50,.55)';
      for (let i = 1; i < n; i++) { const u = i / n; g.fillRect(Math.round(a[0] + (b[0] - a[0]) * u) - 1, Math.round(a[1] + (b[1] - a[1]) * u - Math.sin(u * Math.PI) * 10) - 1, 3, 3); }
    }
    // the world circles
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let w = 1; w <= 7; w++) {
      const [x, y] = NODES[w], open = worldOpen(w), sel = w === selWorld;
      if (sel) { g.strokeStyle = '#ffd84d'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 15 + Math.sin(tt * 6) * 1.5, 0, 7); g.stroke(); }
      g.fillStyle = '#1d2340'; g.beginPath(); g.arc(x, y + 1, 12, 0, 7); g.fill();
      g.fillStyle = open ? (PAL[w].sky[w === 5 ? 0 : 1]) : '#8a8f9c'; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill();
      g.font = '12px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
      g.fillText(open ? WORLD_ICON[w] : '🔒', x, y + 1);
      // progress under the circle
      g.font = 'bold 7px Galmuri11, monospace';
      let lab = w === 7 ? (SAVE.boss.c ? '👑' : '') : (() => { const ids = worldIds(w); return ids.filter(i => (SAVE.st[i] || {}).s).length + '/3★'; })();
      if (w === 7 && !lab) lab = '';
      if (open && lab) {
        const done = w === 7 ? SAVE.boss.c : worldIds(w).every(cleared);
        g.fillStyle = '#10131b'; g.fillText(lab, x + 1, y + 19); g.fillStyle = done ? '#ffd84d' : '#ffffff'; g.fillText(lab, x, y + 18);
      }
    }
    // the chosen character stands on the chosen world
    const sh = sheets[charId], [px, py] = NODES[selWorld] || NODES[1];
    if (sh && sh.complete && sh.naturalWidth) g.drawImage(sh, 32, 64, 32, 32, px - 8, py - 32 - Math.abs(Math.sin(tt * 5)) * 3, 16, 16);
  }
  function mapPick(e) {
    const c = $('wmap'), r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * MAPW, y = (e.clientY - r.top) / r.height * MAPH;
    let best = 0, bd = 24;
    for (let w = 1; w <= 7; w++) { const d = Math.hypot(NODES[w][0] - x, NODES[w][1] - y); if (d < bd) { bd = d; best = w; } }
    if (!best) return;
    if (!worldOpen(best)) { $('lockMsg').textContent = t('pf.wLocked'); sfx('crumble'); return; }
    selWorld = best; sfx('pick'); buildMap();
  }
  function buildMap() {
    if (!selWorld || !worldOpen(selWorld)) selWorld = defaultWorld();
    $('lockMsg').textContent = '';
    const box = $('map'); box.innerHTML = '';
    const w = selWorld;
    const h = document.createElement('div'); h.className = 'wname';
    if (w === 7) h.textContent = '👹 ' + t('pf.w7');
    else {
      const ids = worldIds(w), fl = ids.reduce((a, id) => a + bits((SAVE.st[id] || {}).m || 0), 0), st = ids.filter(id => (SAVE.st[id] || {}).s).length;
      h.textContent = `${WORLD_ICON[w]} ${w}. ${t('pf.w' + w)}   ✨${fl}/9  ⭐${st}/3`;
    }
    box.appendChild(h);
    const row = document.createElement('div'); row.className = 'stages';
    if (w === 7) row.appendChild(stageBtn('boss'));
    else worldIds(w).forEach(id => row.appendChild(stageBtn(id)));
    box.appendChild(row);
    // after the last world, Frank's button sits right under it too
    if (w === NWORLDS && unlocked('boss')) { const r2 = document.createElement('div'); r2.className = 'stages'; r2.style.marginTop = '6px'; r2.appendChild(stageBtn('boss')); box.appendChild(r2); }
    $('totalLine').textContent = t('pf.total', { n: totalStars(), m: IDS.length * 3 }) + ' · ' + t('pf.starsTot', { n: hiddenStars(), m: IDS.length }) + (SAVE.boss.c ? ' · 👑' : '') + (hiddenStars() === IDS.length ? ' · 🌟' : '');
    drawWorldMap();
  }
  $('wmap').addEventListener('click', mapPick);
  addEventListener('keydown', e => {
    if ($('menu').hidden || G) return;
    if (e.code !== 'ArrowLeft' && e.code !== 'ArrowRight') return;
    const d = e.code === 'ArrowRight' ? 1 : -1;
    let w = selWorld + d;
    while (w >= 1 && w <= 7 && !worldOpen(w)) w += d;
    if (w >= 1 && w <= 7) { selWorld = w; sfx('pick'); buildMap(); }
  });
  function stageBtn(id) {
    const b = document.createElement('button'); b.type = 'button';
    const open = unlocked(id), s = SAVE.st[id] || {};
    b.className = 'stage' + (id === 'boss' ? ' boss' : '') + (cleared(id) ? ' done' : '') + (open ? '' : ' lock');
    if (id === 'boss') b.innerHTML = `<b>${open ? t('pf.boss') : '🔒 ' + t('pf.boss')}</b><small>${SAVE.boss.c ? '👑 ' + fmtT(SAVE.boss.t) : t('pf.w7')}</small>`;
    else {
      const m = s.m || 0, stars = [0, 1, 2].map(i => (m & (1 << i)) ? '✨' : '·').join('') + (s.s ? ' ⭐' : '');
      b.innerHTML = `<b>${open ? id : '🔒 ' + id}</b><small>${stars}</small>`;
    }
    b.onclick = () => { if (!open) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); $('lockMsg').textContent = t('pf.locked'); return; } sfx('pick'); start(id); };
    return b;
  }

  $('resumeBtn').onclick = () => togglePause();
  $('quitBtn').onclick = toMenu;
  $('pauseBtn').onclick = () => { togglePause(); $('pauseBtn').blur(); };
  $('againBtn').onclick = () => start(current);
  $('mapBtn').onclick = toMenu;
  VALPTouch.exitButton({ ask: () => running && G && !G.over });
  VALPLang.onChange && VALPLang.onChange(() => { buildChars(); buildMap(); });

  // ---------- main loop ----------
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - (last || now)) / 1000); last = now;
    if (G && running && !paused) {
      fx.update(dt);
      if (!fx.frozen()) {
        acc += dt * fx.speed();
        let n = 0;
        while (acc >= DT && n < 6) { step(); acc -= DT; n++; }
        if (n === 6) acc = 0;
      }
    } else if (G && G.over) fx.update(dt);
    if (!G && !$('menu').hidden) { mapT += dt; if (Math.floor(mapT * 12) !== Math.floor((mapT - dt) * 12)) drawWorldMap(); }
    draw(dt);
  }
  buildChars(); buildMap();
  requestAnimationFrame(frame);

  // ---------- test hooks ----------
  window.__platform = {
    start, toMenu,
    get G() { return G; }, get P() { return P; },
    step(n = 1) { for (let i = 0; i < n && G && !G.over; i++) step(); },
    keys, press(k2) { if (k2 === 'j') jumpPress = 0.12; if (k2 === 't') tonguePress = 0.12; },
    pause(v) { paused = v; },
    view(x) { G.irisIn = 0; G.time = Math.max(G.time, 5000); camX = x; P.x = x + VW / 2; const sv = P.face; P.face = 0; draw(0); P.face = sv; return cv; },
    save: () => SAVE,
    map: w => { selWorld = w; buildMap(); }
  };
})();
