// VALP Town - VALP Defense (defense.html): a solo tower defense game (2026-12-20).
//   Frank's zombie army walks a road toward the VALP tower. The player places VALP friends next to the road
//   and they attack by themselves. 6 maps (Town Road, Snowy Park with ice, Frank's Lab with two doors,
//   Sunny Beach where the road crosses itself, Pumpkin Forest with quick zombies, Lava Mountain with a short road).
//   Modes: story (15-20 waves, stars), ♾️ endless on any map (best waves in 'valp_defense_endless'),
//   🏆 weekly challenge (one endless map + one rule for everybody, changes Monday 00:00 UTC; online board 'defense_week'
//   via js/scores.js, score = waves * 1000 + KOs up to 999; device best in 'valp_defense_week').
//   Friends: Blue Rabbit (fast carrots), Fruckee (slime = slow), Gaebulbul (bomb, splash),
//            Hohoia (long range sniper), Dont Sleeping (flame ring around), Tamgu (coins + gold every wave).
//   Zombies use the raid art (images/raid/*): walker, runner, healer (spitter), bike, Frank (boss, roars and stuns friends).
//   Stars per map (3 = 18+ lives left) in localStorage 'valp_defense_stars'; hub shows 'valp_best_defense' ("⭐ n/18").
//   Sound: tiny Web Audio blips (no files), mute in 'valp_defense_mute'.
//   Test hook (?test=1): window.__defSim(mapIndex, runs) plays whole games with a simple bot, no drawing.
(() => {
  const $ = id => document.getElementById(id);
  const L = window.VALPLang;
  const TEST = /[?&]test=1/.test(location.search);

  L.add({
    en: {
      'df.title': '🛡️ VALP Defense', 'df.back': 'Back to town', 'df.feedback': '💬 Feedback',
      'df.intro': 'Frank\'s zombie army is marching on VALP Town! Put <b>VALP friends</b> along the road. They attack by themselves. Do not let zombies reach the tower.',
      'df.total': 'Stars', 'df.howTitle': '📖 Friends and zombies',
      'df.howTips': 'Tap a friend at the bottom, then tap grass to place them. Tap a friend on the map to <b>upgrade</b> (up to ★★★) or sell. Start the next wave early for bonus gold.',
      'df.paused': '⏸ Paused', 'df.resume': '▶ Resume', 'df.restart': '🔄 Restart', 'df.menu': 'Menu', 'df.again': 'Play again',
      'df.rMap': 'Map', 'df.rWave': 'Waves cleared', 'df.rLives': 'Lives left', 'df.rKills': 'Zombies stopped', 'df.rMvp': 'Best friend',
      'df.win': '🎉 VALP Town is safe!', 'df.lose': '🧟 The zombies got in...', 'df.newStars': '🏅 New star record!', 'df.tryStars': '3 stars = 18 or more lives left',
      'df.waves': '{n} waves', 'df.easy': 'Easy', 'df.normal': 'Normal', 'df.hard': 'Hard',
      'df.m.town': 'Town Road', 'df.m.snow': 'Snowy Park', 'df.m.lab': 'Frank\'s Lab',
      'df.m.beach': 'Sunny Beach', 'df.m.forest': 'Pumpkin Forest', 'df.m.volcano': 'Lava Mountain', 'df.m.week': 'Weekly Challenge',
      'df.md.beach': 'The road crosses itself. Friends at the crossing hit twice!', 'df.md.forest': 'A long zigzag road, but quick zombies!', 'df.md.volcano': 'Short road, lava everywhere. Build smart!',
      'df.tabStory': '⭐ Maps', 'df.tabEndless': '♾️ Endless', 'df.endlessNote': 'Zombies never stop coming. How many waves can you hold?',
      'df.bestW': 'Best: wave {w}', 'df.noBest': 'Not played yet', 'df.weekTitle': '🏆 Weekly Challenge', 'df.weekMap': 'Map: {m}', 'df.mirror': '(flipped)',
      'df.weekRule': 'This week: {r}', 'df.weekMine': 'My best this week: wave {w}', 'df.weekNone': 'Not played this week', 'df.weekLeft': 'New map in {t}',
      'df.weekInfo': 'Everyone plays the same endless map this week. Hold the most waves to top the ranking!',
      'df.play': '▶ Play', 'df.rank': '🏆 Ranking', 'df.days': '{d}d {h}h', 'df.hours': '{h}h {m}m',
      'df.mod.fast': '⚡ Fast zombies (+15% speed)', 'df.mod.tough': '🛡️ Tough zombies (+25% health, +2 gold each)', 'df.mod.rich': '💰 Rich start (+200 gold, half wave bonus)',
      'df.mod.nocoin': '🚫 No Tamgu this week', 'df.mod.bikes': '🏍️ Bikers from wave 3',
      'df.over': '🧟 The run is over', 'df.held': '🌊 {w} waves', 'df.newRec': '🏅 New record!', 'df.weekBest': 'Best this week: wave {w}',
      'df.md.town': 'A long road. Good for learning.', 'df.md.snow': 'Ice makes zombies slide faster!', 'df.md.lab': 'Two doors. Zombies come from both!',
      'df.start': '▶ Wave 1', 'df.next': '⏭ Now +{g}', 'df.wave': '🌊 {w}/{n}', 'df.boss': '⚠️ FRANK IS COMING!',
      'df.waveIn': 'Wave {w}!', 'df.cleared': 'Wave {w} clear! +{g} 💰', 'df.tamgu': '🪙 Tamgu +{g}',
      'df.hint1': 'Tap a friend below, then tap the grass next to the road', 'df.hint2': 'Press ▶ to start the first wave',
      'df.tut1': '① Tap Blue Rabbit below 👇', 'df.tut2': '② Tap the shining spot next to the road (you can also drag a friend there)',
      'df.tut3': '③ Press ▶ to start! Friends attack by themselves', 'df.tut4': '💡 You have gold! Tap a friend on the map to upgrade it ⬆',
      'df.tut5': '👍 Great! Keep adding friends along the road', 'df.next2': 'Next', 'df.bWave': 'WAVE {w}', 'df.bBoss': 'BOSS WAVE {w}', 'df.bClear': 'CLEAR!',
      'df.noGold': 'Not enough gold 💰', 'df.noSpot': 'You can only build on empty ground', 'df.placed': 'Tap a friend on the map to upgrade',
      'df.up': '⬆ {c}', 'df.max': '★ MAX', 'df.sell': '💰 +{c}', 'df.lv': 'Lv {l}',
      'df.mode.first': '🎯 First', 'df.mode.strong': '🎯 Strong', 'df.mode.near': '🎯 Near',
      'df.st.dmg': 'Power {d}', 'df.st.rng': 'Range {r}', 'df.st.spd': '{s}/s', 'df.st.slow': 'Slow {p}%', 'df.st.gold': '+{g} 💰/wave', 'df.st.kills': 'KO {k}',
      'df.roar': '💫 ROAR!', 'df.rage': 'FRANK RAGE!', 'df.summon': 'Frank calls friends!',
      't.rabbit': 'Blue Rabbit', 't.fruckee': 'Fruckee', 't.bomb': 'Gaebulbul', 't.snipe': 'Hohoia', 't.flame': 'Dont Sleeping', 't.coin': 'Tamgu',
      'td.rabbit': 'Throws carrots very fast. Cheap and good.', 'td.fruckee': 'Slime makes zombies slow.',
      'td.bomb': 'Throws a bomb that hits a whole group.', 'td.snipe': 'Hits very hard from very far. Slow.',
      'td.flame': 'A flame ring burns every zombie close by.', 'td.coin': 'Throws coins and gives gold after every wave.',
      'e.walker': 'Zombie: normal.', 'e.runner': 'Runner: fast but weak.', 'e.healer': 'Healer: heals zombies near it. Hit it first!',
      'e.bike': 'Biker: super fast.', 'e.frank': 'Frank: the boss. ROARs to stun your friends, gets angry at half health.'
    },
    ko: {
      'df.title': '🛡️ 발프 디펜스', 'df.back': '마을로 돌아가기', 'df.feedback': '💬 의견',
      'df.intro': 'Frank의 좀비 군단이 발프타운으로 몰려와요! 길 옆에 <b>발프 친구들</b>을 세우면 알아서 공격해요. 좀비가 타워에 닿지 않게 막아요.',
      'df.total': '모은 별', 'df.howTitle': '📖 친구와 좀비 설명',
      'df.howTips': '아래 친구를 누르고 풀밭을 누르면 세워져요. 맵에 있는 친구를 누르면 <b>업그레이드</b>(★★★까지)나 팔기를 할 수 있어요. 다음 웨이브를 일찍 부르면 보너스 골드!',
      'df.paused': '⏸ 잠깐 멈춤', 'df.resume': '▶ 계속하기', 'df.restart': '🔄 다시 시작', 'df.menu': '메뉴', 'df.again': '다시 하기',
      'df.rMap': '맵', 'df.rWave': '막아낸 웨이브', 'df.rLives': '남은 생명', 'df.rKills': '물리친 좀비', 'df.rMvp': '최고의 친구',
      'df.win': '🎉 발프타운을 지켰어요!', 'df.lose': '🧟 좀비가 들어왔어요...', 'df.newStars': '🏅 별 신기록!', 'df.tryStars': '별 3개 = 생명 18개 이상 남기기',
      'df.waves': '{n} 웨이브', 'df.easy': '쉬움', 'df.normal': '보통', 'df.hard': '어려움',
      'df.m.town': '마을길', 'df.m.snow': '눈 덮인 공원', 'df.m.lab': 'Frank의 연구소',
      'df.m.beach': '햇살 해변', 'df.m.forest': '호박 숲', 'df.m.volcano': '용암 산', 'df.m.week': '주간 도전',
      'df.md.beach': '길이 서로 엇갈려요. 교차로 옆 친구는 두 번 공격해요!', 'df.md.forest': '꼬불꼬불 긴 길, 대신 좀비가 빨라요!', 'df.md.volcano': '짧은 길, 곳곳에 용암! 잘 생각해서 세워요.',
      'df.tabStory': '⭐ 맵', 'df.tabEndless': '♾️ 무한 모드', 'df.endlessNote': '좀비가 끝없이 와요. 몇 웨이브까지 버틸 수 있을까요?',
      'df.bestW': '최고: {w} 웨이브', 'df.noBest': '아직 안 해 봤어요', 'df.weekTitle': '🏆 주간 도전', 'df.weekMap': '맵: {m}', 'df.mirror': '(뒤집힘)',
      'df.weekRule': '이번 주 규칙: {r}', 'df.weekMine': '이번 주 내 최고: {w} 웨이브', 'df.weekNone': '이번 주 아직 안 했어요', 'df.weekLeft': '새 맵까지 {t}',
      'df.weekInfo': '이번 주는 모두 같은 무한 맵! 가장 많은 웨이브를 버티면 순위 1등!',
      'df.play': '▶ 도전', 'df.rank': '🏆 순위표', 'df.days': '{d}일 {h}시간', 'df.hours': '{h}시간 {m}분',
      'df.mod.fast': '⚡ 빠른 좀비 (속도 +15%)', 'df.mod.tough': '🛡️ 튼튼한 좀비 (체력 +25%, 처치 골드 +2)', 'df.mod.rich': '💰 부자 출발 (+200 골드, 웨이브 보너스 절반)',
      'df.mod.nocoin': '🚫 이번 주는 탐구 없음', 'df.mod.bikes': '🏍️ 3웨이브부터 오토바이',
      'df.over': '🧟 여기까지!', 'df.held': '🌊 {w} 웨이브', 'df.newRec': '🏅 신기록!', 'df.weekBest': '이번 주 최고: {w} 웨이브',
      'df.md.town': '긴 길이에요. 처음 하기 좋아요.', 'df.md.snow': '얼음 위에선 좀비가 미끄러져 빨라요!', 'df.md.lab': '문이 두 개! 양쪽에서 와요!',
      'df.start': '▶ 웨이브 1', 'df.next': '⏭ 바로 +{g}', 'df.wave': '🌊 {w}/{n}', 'df.boss': '⚠️ FRANK가 온다!',
      'df.waveIn': '웨이브 {w}!', 'df.cleared': '웨이브 {w} 통과! +{g} 💰', 'df.tamgu': '🪙 탐구 +{g}',
      'df.hint1': '아래 친구를 누르고, 길 옆 풀밭을 눌러요', 'df.hint2': '▶ 를 눌러 첫 웨이브 시작',
      'df.tut1': '① 아래 파란토끼를 눌러요 👇', 'df.tut2': '② 길 옆 반짝이는 자리를 눌러요 (끌어다 놓아도 돼요)',
      'df.tut3': '③ ▶ 를 눌러 시작! 친구가 알아서 공격해요', 'df.tut4': '💡 골드가 모였어요! 맵의 친구를 눌러 업그레이드 ⬆',
      'df.tut5': '👍 잘했어요! 길을 따라 친구를 더 세워요', 'df.next2': '다음', 'df.bWave': '웨이브 {w}', 'df.bBoss': '보스 웨이브 {w}', 'df.bClear': '통과!',
      'df.noGold': '골드가 모자라요 💰', 'df.noSpot': '빈 땅에만 세울 수 있어요', 'df.placed': '맵의 친구를 누르면 업그레이드!',
      'df.up': '⬆ {c}', 'df.max': '★ 최대', 'df.sell': '💰 +{c}', 'df.lv': 'Lv {l}',
      'df.mode.first': '🎯 앞쪽', 'df.mode.strong': '🎯 센 놈', 'df.mode.near': '🎯 가까이',
      'df.st.dmg': '공격 {d}', 'df.st.rng': '사거리 {r}', 'df.st.spd': '초당 {s}번', 'df.st.slow': '느리게 {p}%', 'df.st.gold': '웨이브마다 +{g} 💰', 'df.st.kills': '처치 {k}',
      'df.roar': '💫 으르렁!', 'df.rage': 'FRANK 분노!', 'df.summon': 'Frank가 부하를 불렀어요!',
      't.rabbit': '파란토끼', 't.fruckee': '프럭키', 't.bomb': '개불불', 't.snipe': '호호이아', 't.flame': 'Dont Sleeping', 't.coin': '탐구',
      'td.rabbit': '당근을 아주 빨리 던져요. 싸고 좋아요.', 'td.fruckee': '끈적한 침으로 좀비를 느리게 해요.',
      'td.bomb': '폭탄을 던져 좀비 무리를 한꺼번에 맞혀요.', 'td.snipe': '아주 멀리서 아주 세게! 대신 느려요.',
      'td.flame': '불꽃 고리로 가까이 온 좀비를 모두 태워요.', 'td.coin': '동전을 던지고, 웨이브마다 골드를 줘요.',
      'e.walker': '좀비: 보통이에요.', 'e.runner': '달리기 좀비: 빠르지만 약해요.', 'e.healer': '치료 좀비: 주변 좀비를 고쳐줘요. 먼저 잡아요!',
      'e.bike': '오토바이 좀비: 엄청 빨라요.', 'e.frank': 'Frank: 보스! 으르렁하면 친구들이 잠깐 멈추고, 체력이 반이 되면 화나요.'
    },
    // Tiếng Việt (no vi text = English)
    vi: {
      'df.title': '🛡️ Phòng thủ VALP', 'df.back': 'Về thị trấn', 'df.feedback': '💬 Góp ý', 'df.intro': 'Đội quân zombie của Frank đang tiến vào VALP Town! Đặt <b>các bạn VALP</b> dọc con đường. Họ tự tấn công. Đừng để zombie tới được tòa tháp.',
      'df.m.beach': 'Bãi Biển Nắng', 'df.m.forest': 'Rừng Bí Ngô', 'df.m.volcano': 'Núi Dung Nham', 'df.m.week': 'Thử thách tuần',
      'df.md.beach': 'Con đường tự cắt nhau. Bạn ở chỗ giao nhau đánh hai lần!', 'df.md.forest': 'Đường zigzag dài, nhưng zombie chạy nhanh!', 'df.md.volcano': 'Đường ngắn, dung nham khắp nơi. Đặt khéo nhé!',
      'df.tabStory': '⭐ Bản đồ', 'df.tabEndless': '♾️ Vô tận', 'df.endlessNote': 'Zombie đến mãi không ngừng. Bạn giữ được bao nhiêu đợt?',
      'df.bestW': 'Kỷ lục: đợt {w}', 'df.noBest': 'Chưa chơi', 'df.weekTitle': '🏆 Thử thách tuần', 'df.weekMap': 'Bản đồ: {m}', 'df.mirror': '(lật ngược)',
      'df.weekRule': 'Tuần này: {r}', 'df.weekMine': 'Kỷ lục tuần này: đợt {w}', 'df.weekNone': 'Tuần này chưa chơi', 'df.weekLeft': 'Bản đồ mới sau {t}',
      'df.weekInfo': 'Tuần này mọi người chơi cùng một bản đồ vô tận. Giữ được nhiều đợt nhất để đứng đầu!',
      'df.play': '▶ Chơi', 'df.rank': '🏆 Xếp hạng', 'df.days': '{d} ngày {h} giờ', 'df.hours': '{h} giờ {m} phút',
      'df.mod.fast': '⚡ Zombie nhanh (+15% tốc độ)', 'df.mod.tough': '🛡️ Zombie lì đòn (+25% máu, +2 vàng mỗi con)', 'df.mod.rich': '💰 Khởi đầu giàu (+200 vàng, nửa thưởng đợt)',
      'df.mod.nocoin': '🚫 Tuần này không có Tamgu', 'df.mod.bikes': '🏍️ Xe máy từ đợt 3',
      'df.over': '🧟 Hết lượt rồi', 'df.held': '🌊 {w} đợt', 'df.newRec': '🏅 Kỷ lục mới!', 'df.weekBest': 'Kỷ lục tuần này: đợt {w}',
      'df.total': 'Sao', 'df.howTitle': '📖 Bạn bè và zombie', 'df.howTips': 'Chạm vào một bạn ở dưới, rồi chạm vào bãi cỏ để đặt. Chạm vào bạn trên bản đồ để <b>nâng cấp</b> (tới ★★★) hoặc bán. Bắt đầu đợt tiếp theo sớm để được thêm vàng.',
      'df.paused': '⏸ Tạm dừng', 'df.resume': '▶ Tiếp tục', 'df.restart': '🔄 Chơi lại từ đầu', 'df.menu': 'Menu', 'df.again': 'Chơi lại',
      'df.rMap': 'Bản đồ', 'df.rWave': 'Số đợt vượt qua', 'df.rLives': 'Mạng còn lại', 'df.rKills': 'Zombie bị chặn', 'df.rMvp': 'Bạn giỏi nhất',
      'df.win': '🎉 VALP Town an toàn rồi!', 'df.lose': '🧟 Zombie đã tràn vào...', 'df.newStars': '🏅 Kỷ lục sao mới!',
      'df.tryStars': '3 sao = còn từ 18 mạng trở lên', 'df.waves': '{n} đợt', 'df.easy': 'Dễ', 'df.normal': 'Thường', 'df.hard': 'Khó',
      'df.m.town': 'Đường Thị Trấn', 'df.m.snow': 'Công Viên Tuyết', 'df.m.lab': 'Phòng Thí Nghiệm của Frank', 'df.md.town': 'Một con đường dài. Hợp để tập chơi.',
      'df.md.snow': 'Băng làm zombie trượt nhanh hơn!', 'df.md.lab': 'Hai cửa. Zombie đến từ cả hai phía!', 'df.start': '▶ Đợt 1',
      'df.next': '⏭ Ngay +{g}', 'df.wave': '🌊 {w}/{n}', 'df.boss': '⚠️ FRANK ĐANG ĐẾN!', 'df.waveIn': 'Đợt {w}!', 'df.cleared': 'Xong đợt {w}! +{g} 💰',
      'df.tamgu': '🪙 Tamgu +{g}', 'df.hint1': 'Chạm vào một bạn ở dưới, rồi chạm vào bãi cỏ cạnh đường', 'df.hint2': 'Bấm ▶ để bắt đầu đợt đầu tiên',
      'df.tut1': '① Chạm vào Blue Rabbit ở dưới 👇', 'df.tut2': '② Chạm vào chỗ sáng cạnh đường (cũng có thể kéo bạn tới đó)',
      'df.tut3': '③ Bấm ▶ để bắt đầu! Các bạn tự tấn công', 'df.tut4': '💡 Bạn có vàng rồi! Chạm vào bạn trên bản đồ để nâng cấp ⬆',
      'df.tut5': '👍 Tuyệt! Tiếp tục đặt thêm bạn dọc đường nhé', 'df.next2': 'Tiếp', 'df.bWave': 'ĐỢT {w}', 'df.bBoss': 'ĐỢT TRÙM {w}',
      'df.bClear': 'XONG!', 'df.noGold': 'Không đủ vàng 💰', 'df.noSpot': 'Chỉ được đặt trên đất trống', 'df.placed': 'Chạm vào bạn trên bản đồ để nâng cấp',
      'df.up': '⬆ {c}', 'df.max': '★ TỐI ĐA', 'df.sell': '💰 +{c}', 'df.lv': 'Lv {l}', 'df.mode.first': '🎯 Đầu tiên',
      'df.mode.strong': '🎯 Mạnh nhất', 'df.mode.near': '🎯 Gần nhất', 'df.st.dmg': 'Sức mạnh {d}', 'df.st.rng': 'Tầm {r}',
      'df.st.spd': '{s}/s', 'df.st.slow': 'Làm chậm {p}%', 'df.st.gold': '+{g} 💰/đợt', 'df.st.kills': 'Hạ {k}', 'df.roar': '💫 GẦM!',
      'df.rage': 'FRANK NỔI GIẬN!', 'df.summon': 'Frank gọi đồng bọn!', 't.rabbit': 'Blue Rabbit', 't.fruckee': 'Fruckee',
      't.bomb': 'Gaebulbul', 't.snipe': 'Hohoia', 't.flame': 'Dont Sleeping', 't.coin': 'Tamgu', 'td.rabbit': 'Ném cà rốt rất nhanh. Rẻ và tốt.',
      'td.fruckee': 'Chất nhờn làm zombie chậm lại.', 'td.bomb': 'Ném bom trúng cả một nhóm.', 'td.snipe': 'Bắn rất mạnh từ rất xa. Chậm.',
      'td.flame': 'Vòng lửa đốt mọi zombie ở gần.', 'td.coin': 'Ném đồng xu và cho vàng sau mỗi đợt.', 'e.walker': 'Zombie: bình thường.',
      'e.runner': 'Kẻ chạy: nhanh nhưng yếu.', 'e.healer': 'Kẻ hồi máu: hồi máu cho zombie gần nó. Đánh nó trước!', 'e.bike': 'Kẻ lái xe: siêu nhanh.',
      'e.frank': 'Frank: trùm cuối. GẦM làm choáng các bạn, nổi giận khi còn nửa máu.'
    }
  });
  const T = (k, v) => L.t('df.' + k, v);

  // ---------- data ----------
  // Path waypoints are tile coordinates on a 16 x 9 board (landscape). Portrait phones get the same map turned (x <-> y).
  const COLS = 16, ROWS = 9;
  const MAPS = [
    { id: 'town', emoji: '🏘️', diff: 'easy', waves: 15, gold: 230, hp: 1.12, theme: 'grass',
      paths: [[[-1, 1], [3, 1], [3, 6], [7, 6], [7, 2], [11, 2], [11, 7], [16, 7]]] },
    { id: 'snow', emoji: '⛄', diff: 'normal', waves: 20, gold: 230, hp: 1.25, theme: 'snow', ice: 1.18,
      paths: [[[-1, 4], [4, 4], [4, 1], [9, 1], [9, 7], [13, 7], [13, 3], [16, 3]]] },
    { id: 'lab', emoji: '🧪', diff: 'hard', waves: 20, gold: 260, hp: 1.12, theme: 'lab', extra: 0.3,
      paths: [[[-1, 1], [5, 1], [5, 4], [10, 4], [10, 7], [16, 7]], [[-1, 7], [3, 7], [3, 4], [5, 4], [10, 4], [10, 7], [16, 7]]] },
    // 2026-12-20 new maps
    { id: 'beach', emoji: '🏖️', diff: 'normal', waves: 20, gold: 230, hp: 1.7, theme: 'sand',   // the road crosses itself
      paths: [[[7, -1], [7, 7], [13, 7], [13, 4], [2, 4], [2, 9]]] },
    { id: 'forest', emoji: '🎃', diff: 'normal', waves: 20, gold: 240, hp: 1.6, theme: 'forest', fast: 1.22,  // long zigzag, quick zombies
      paths: [[[-1, 1], [2, 1], [2, 7], [5, 7], [5, 1], [8, 1], [8, 7], [11, 7], [11, 1], [14, 1], [14, 9]]] },
    { id: 'volcano', emoji: '🌋', diff: 'hard', waves: 20, gold: 300, hp: 1.85, theme: 'lava', deco: 15,     // short road, lava rocks
      paths: [[[-1, 4], [4, 4], [4, 2], [11, 2], [11, 6], [16, 6]]] }
  ];
  // Weekly challenge: everybody plays the same endless map for a week (Monday 00:00 UTC).
  // Layout = one of the 6 maps (mirrored every other cycle), plus one rule that changes the game.
  const MODS = {
    fast: { speed: 1.15 }, tough: { hp: 1.25, kill: 2 }, rich: { gold: 200, bonus: 0.5 },
    nocoin: { ban: 'coin' }, bikes: { bikes: true }
  };
  const MOD_IDS = ['fast', 'tough', 'rich', 'nocoin', 'bikes'];
  const weekNo = (ms = Date.now()) => Math.floor((Math.floor(ms / 86400000) + 3) / 7);   // day 0 (1970-01-01) was a Thursday
  function weekMap(wk = weekNo()) {
    const base = MAPS[wk % MAPS.length], mirror = Math.floor(wk / MAPS.length) % 2 === 1;
    const modId = MOD_IDS[wk % MOD_IDS.length];
    const paths = base.paths.map(p => p.map(([x, y]) => mirror ? [COLS - 1 - x, y] : [x, y]));
    return Object.assign({}, base, { id: 'week', layout: base.id, emoji: '🏆', waves: Infinity, endless: true, week: wk, mirror, modId, mod: MODS[modId], paths, seed: 500 + wk });
  }
  function endlessMap(mi) { return Object.assign({}, MAPS[mi], { waves: Infinity, endless: true }); }
  const getMap = key => key === 'week' ? weekMap() : typeof key === 'string' && key.startsWith('e') ? endlessMap(+key.slice(1)) : MAPS[key];
  // per level: dmg, range (tiles), rate (s between attacks), extra
  const TOWERS = {
    rabbit: { img: 'blue_rabbit', cost: 50, up: [55, 95], color: '#ff9f43',
      lv: [{ dmg: 9, range: 2.4, rate: 0.45 }, { dmg: 15, range: 2.6, rate: 0.38 }, { dmg: 25, range: 2.9, rate: 0.3 }] },
    fruckee: { img: 'fruckee', cost: 70, up: [65, 110], color: '#7bd35a',
      lv: [{ dmg: 5, range: 2.2, rate: 0.85, slow: 0.35 }, { dmg: 8, range: 2.4, rate: 0.75, slow: 0.45 }, { dmg: 13, range: 2.7, rate: 0.65, slow: 0.55, multi: 2 }] },
    bomb: { img: 'gaebulbul', cost: 100, up: [100, 160], color: '#ff6b6b',
      lv: [{ dmg: 20, range: 2.3, rate: 1.5, splash: 0.95 }, { dmg: 34, range: 2.5, rate: 1.35, splash: 1.05 }, { dmg: 56, range: 2.8, rate: 1.2, splash: 1.25 }] },
    snipe: { img: 'hohoia', cost: 120, up: [120, 190], color: '#c39bff',
      lv: [{ dmg: 55, range: 4.4, rate: 1.9 }, { dmg: 100, range: 5.0, rate: 1.7 }, { dmg: 180, range: 5.8, rate: 1.45 }] },
    flame: { img: 'dont_sleeping', cost: 110, up: [100, 160], color: '#ffb347',
      lv: [{ dmg: 16, range: 1.45, rate: 0.5 }, { dmg: 28, range: 1.6, rate: 0.5 }, { dmg: 46, range: 1.8, rate: 0.5 }] },
    coin: { img: 'tamgu', cost: 90, up: [90, 140], color: '#ffd166',
      lv: [{ dmg: 6, range: 2.2, rate: 1.0, gold: 15 }, { dmg: 10, range: 2.4, rate: 0.9, gold: 30 }, { dmg: 16, range: 2.6, rate: 0.8, gold: 50 }] }
  };
  const TORDER = ['rabbit', 'fruckee', 'bomb', 'snipe', 'flame', 'coin'];
  // hp at wave 1, speed tiles/s, gold, lives taken
  const ENEMIES = {
    walker: { img: 'raid_walker', hp: 42, speed: 1.0, gold: 5, leak: 1, size: 0.95 },
    runner: { img: 'raid_runner', hp: 26, speed: 1.75, gold: 5, leak: 1, size: 0.95 },
    healer: { img: 'raid_spitter', hp: 70, speed: 0.85, gold: 9, leak: 1, size: 0.95 },
    bike: { img: 'raid_bike', hp: 60, speed: 2.5, gold: 8, leak: 2, size: 1.05 },
    frank: { img: 'frank', hp: 1500, speed: 0.42, gold: 150, leak: 10, size: 1.75 }
  };
  const ELIST = ['walker', 'runner', 'healer', 'bike', 'frank'];
  const hpScale = w => 1 + 0.2 * (w - 1) + 0.017 * (w - 1) * (w - 1);
  const BEST_KEY = 'valp_best_defense', STARS_KEY = 'valp_defense_stars', MUTE_KEY = 'valp_defense_mute', TUT_KEY = 'valp_defense_tut';
  const ENDLESS_KEY = 'valp_defense_endless', WEEK_KEY = 'valp_defense_week';   // {mapId: best waves}, {wk, best (score), waves}
  const WEEK_BOARD = 'defense_week';
  const weekScore = (waves, kills) => waves * 1000 + Math.min(999, kills);       // same as scores_rule 'defense_week'

  // ---------- small helpers ----------
  const rnd = (a, b) => a + Math.random() * (b - a);
  const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
  function seeded(s) { return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  const getStars = () => store.get(STARS_KEY, {}) || {};

  // ---------- images ----------
  const IMG = {};
  function img(src) { if (!IMG[src]) { const i = new Image(); i.src = src; IMG[src] = i; } return IMG[src]; }
  const towerImg = id => img(`images/character/${TOWERS[id].img}_pixel.png`);
  const enemyImg = (id, rage) => img(id === 'frank' ? `images/raid/${rage ? 'frank_rage' : 'frank'}.png` : `images/raid/${ENEMIES[id].img}.png`);
  const baseImg = () => img('images/town/home_lotte_tower_m32.png');
  for (const id of TORDER) towerImg(id);
  for (const id of ELIST) enemyImg(id);
  enemyImg('frank', true); baseImg();

  // ---------- sound ----------
  let ac = null, muted = store.get(MUTE_KEY, false) === true;
  const soundBtn = $('soundBtn');
  const paintSound = () => { soundBtn.textContent = muted ? '🔇' : '🔊'; };
  paintSound();
  soundBtn.onclick = () => { muted = !muted; store.set(MUTE_KEY, muted); paintSound(); soundBtn.blur(); };
  let lastBeep = {};
  function beep(freq, dur, type = 'square', vol = 0.05, slide = 0, key = '') {
    if (muted || G.sim) return;
    const now = performance.now();
    if (key) { if (now - (lastBeep[key] || 0) < 70) return; lastBeep[key] = now; }
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = type; o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  const SFX = {
    shot: () => beep(880, 0.05, 'square', 0.025, -300, 'shot'),
    slime: () => beep(300, 0.09, 'sine', 0.05, -120, 'slime'),
    boom: () => beep(140, 0.22, 'sawtooth', 0.06, -90, 'boom'),
    snipe: () => beep(1400, 0.12, 'triangle', 0.05, -1100, 'snipe'),
    coin: () => { beep(988, 0.06, 'square', 0.03, 0, 'coin'); setTimeout(() => beep(1319, 0.08, 'square', 0.03), 60); },
    ko: () => beep(220, 0.08, 'square', 0.03, -120, 'ko'),
    leak: () => beep(110, 0.3, 'sawtooth', 0.07, -50),
    place: () => { beep(523, 0.06, 'square', 0.04); setTimeout(() => beep(784, 0.08, 'square', 0.04), 70); },
    up: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 0.07, 'square', 0.04), i * 60)),
    wave: () => [392, 523].forEach((f, i) => setTimeout(() => beep(f, 0.12, 'triangle', 0.06), i * 120)),
    roar: () => beep(90, 0.6, 'sawtooth', 0.09, -40),
    win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 0.14, 'square', 0.05), i * 110)),
    buzz: () => beep(150, 0.12, 'square', 0.04, -40, 'buzz'),
    clear: () => [659, 784, 988, 1319].forEach((f, i) => setTimeout(() => beep(f, 0.09, 'triangle', 0.05), i * 80)),
    siren: () => [0, 1, 2, 3].forEach(i => setTimeout(() => beep(i % 2 ? 620 : 880, 0.22, 'sawtooth', 0.035), i * 240)),
    stun: () => beep(520, 0.25, 'sine', 0.04, -320, 'stun'),
    lose: () => [392, 330, 262, 196].forEach((f, i) => setTimeout(() => beep(f, 0.2, 'triangle', 0.06), i * 180))
  };

  const vib = ms => { if (!muted && !G.sim && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) { /* ignore */ } };

  // ---------- game state ----------
  const fx = window.VALPFx ? VALPFx.create() : null;
  let G = { sim: false };

  function buildMap(m, seed, portrait) {
    const cols = portrait ? ROWS : COLS, rows = portrait ? COLS : ROWS;
    const grid = Array.from({ length: rows }, () => new Array(cols).fill(0)); // 0 free, 1 road, 2 decoration
    const paths = m.paths.map(p => p.map(([x, y]) => portrait ? [y, x] : [x, y]));
    const lines = paths.map(p => {
      const pts = p.map(([x, y]) => ({ x: x + 0.5, y: y + 0.5 }));
      const seg = []; let total = 0;
      for (let i = 1; i < pts.length; i++) { const l = dist(pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y); seg.push(l); total += l; }
      for (let i = 1; i < p.length; i++) {
        const [ax, ay] = p[i - 1], [bx, by] = p[i];
        const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay));
        for (let k = 0; k <= n; k++) {
          const x = ax + Math.sign(bx - ax) * k, y = ay + Math.sign(by - ay) * k;
          if (x >= 0 && y >= 0 && x < cols && y < rows) grid[y][x] = 1;
        }
      }
      return { pts, seg, total };
    });
    // a few trees / rocks that block building (same every game)
    const r = seeded(seed * 97 + 13), want = m.deco || 7;
    let deco = 0, tries = 0;
    while (deco < want && tries++ < 600) {
      const x = Math.floor(r() * cols), y = Math.floor(r() * rows);
      if (grid[y][x] !== 0) continue;
      let near = false;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const yy = y + dy, xx = x + dx; if (grid[yy] && grid[yy][xx] === 1) near = true; }
      if (near && r() < 0.8) continue;   // mostly keep the good spots next to the road free
      grid[y][x] = 2; deco++;
    }
    // where the road leaves the board = the VALP tower
    const last = paths[0][paths[0].length - 1], prev = paths[0][paths[0].length - 2];
    const base = { x: Math.min(cols - 1, Math.max(0, last[0])) + 0.5, y: Math.min(rows - 1, Math.max(0, last[1])) + 0.5 };
    if (last[0] === prev[0]) base.x = last[0] + 0.5;
    if (last[1] === prev[1]) base.y = last[1] + 0.5;
    return { cols, rows, grid, lines, base, portrait };
  }

  function newGame(key, opts = {}) {
    const m = getMap(key);
    const mi = m.seed != null ? m.seed : MAPS.findIndex(o => o.id === m.id);
    const portrait = opts.portrait != null ? opts.portrait : innerHeight > innerWidth * 1.1;
    const mod = m.mod || {};
    G = Object.assign({
      sim: !!opts.sim, key, mi, map: m, mod, order: TORDER.filter(id => id !== mod.ban), ...buildMap(m, mi, portrait),
      gold: m.gold + (mod.gold || 0), lives: 20, wave: 0, state: 'build', // build | wave | won | lost
      towers: [], enemies: [], shots: [], queue: [], waveT: 0, breakT: 0,
      kills: 0, banner: null, baseHit: 0, bad: null, tut: 0, speed: G.speed || 1, paused: false, sel: null, placing: null, hover: null, time: 0, nextId: 1, bossAlive: false
    }, {});
    if (fx) fx.clear();
  }

  // ---------- waves ----------
  function waveList(m, w) {
    const list = [], last = w === m.waves, mod = m.mod || {};
    const nPaths = m.paths.length;
    const count = Math.min(110, Math.round(6 + w * 1.5 + (m.extra || 0) * w));
    const gap = Math.max(0.42, 0.95 - w * 0.025);
    let t = 0;
    for (let i = 0; i < count; i++) {
      let type = 'walker';
      const r = (i * 7 + w * 3) % 10;
      if (w >= 3 && r < (m.fast ? 4 : 3)) type = 'runner';
      if (w >= 5 && r === 5) type = 'healer';
      if (w >= (mod.bikes ? 3 : 8) && (r === 8 || ((mod.bikes || w >= 14) && r === 9))) type = 'bike';
      if (w % 5 === 4 && i % 2 === 0) type = 'runner';      // a "rush" wave before each boss
      list.push({ t, type, path: i % nPaths });
      t += type === 'runner' ? gap * 0.6 : gap;
    }
    if (w % 5 === 0) {   // Frank: small one on waves 5/10/15, the real one on the last wave (endless: every 10th wave)
      // endless: a big Frank on waves 20, 30, 40... (a bit smaller than the story finale, the wave hp keeps growing anyway)
      const full = last || (m.endless && w >= 20 && w % 10 === 0);
      const big = last ? 1 : full ? 0.75 : Math.min(0.6, 0.22 + 0.06 * (w / 5));
      list.push({ t: t + 1.2, type: 'frank', path: 0, boss: big });
      if (full && nPaths > 1) list.push({ t: t + 6, type: 'frank', path: 1, boss: 0.5 });
    }
    return list;
  }

  function spawn(item) {
    const e = ENEMIES[item.type];
    const hp = Math.round(e.hp * hpScale(G.wave) * G.map.hp * (G.mod.hp || 1) * (item.boss || 1));
    const line = G.lines[item.path];
    const fast = (G.mod.speed || 1) * (G.map.fast && !item.boss ? G.map.fast : 1);
    G.enemies.push({ id: G.nextId++, type: item.type, hp, max: hp, speed: e.speed * fast, d: 0, path: item.path, line,
      x: line.pts[0].x, y: line.pts[0].y, slowT: 0, slowF: 0, burn: 0, heal: 2.5, roar: 4, rage: false, anim: Math.random() * 3,
      hit: 0, boss: item.type === 'frank', gold: e.gold + Math.floor(G.wave / 4) + (G.mod.kill || 0),
      leak: item.type === 'frank' && G.map.endless ? 5 : e.leak });   // endless runs: Frank takes 5 lives, not 10
    if (item.type === 'frank') {
      G.bossAlive = true;
      banner(T('boss'), '', '#ff6b6b'); SFX.roar(); vib([60, 40, 60]);
      if (fx) fx.shake(6, 0.5);
    }
  }

  function startWave() {
    if (G.state !== 'build') return;
    let bonus = 0;
    if (G.wave > 0 && G.breakT > 0) bonus = Math.ceil(G.breakT) * 2;
    G.gold += bonus;
    G.wave++;
    G.queue = waveList(G.map, G.wave);
    G.waveT = 0; G.state = 'wave'; G.breakT = 0;
    for (const t of G.towers) t.fresh = false;
    if (!G.sim) {
      const boss = G.wave % 5 === 0;
      (boss ? SFX.siren : SFX.wave)();
      banner(T(boss ? 'bBoss' : 'bWave', { w: G.wave }), bonus ? `+${bonus} 💰` : '', boss ? '#ff6b6b' : '#ffd166');
      if (G.tut > 0 && G.tut <= 3) setTut(4);
    }
    paintHud();
  }

  function waveDone() {
    const bonus = Math.round((20 + Math.min(G.wave, 40) * 2) * (G.mod.bonus || 1));
    let tam = 0;
    for (const t of G.towers) if (t.type === 'coin') tam += TOWERS.coin.lv[t.lv].gold;
    G.gold += bonus + tam;
    if (G.wave >= G.map.waves) { finish(true); return; }
    G.state = 'build'; G.breakT = 12;
    if (!G.sim) {
      banner(T('bClear'), `+${bonus} 💰` + (tam ? '  ' + T('tamgu', { g: tam }) : ''), '#7bd35a');
      SFX.clear(); if (tam) setTimeout(SFX.coin, 350);
      if (G.tut === 4 && G.towers.some(t => G.gold >= TOWERS[t.type].up[t.lv])) setTut(5);
      if (G.tut && G.tut < 5 && G.wave >= 3) setTut(0);
      for (const t of G.towers) if (t.type === 'coin' && fx) fx.text(t.x * TS, (t.y - 0.6) * TS, '+' + TOWERS.coin.lv[t.lv].gold, { color: '#ffd166', size: 14 });
    }
    paintHud();
  }

  // ---------- simulation ----------
  function posAt(line, d) {
    let rest = d;
    for (let i = 0; i < line.seg.length; i++) {
      if (rest <= line.seg[i]) { const a = line.pts[i], b = line.pts[i + 1], k = rest / line.seg[i]; return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }; }
      rest -= line.seg[i];
    }
    const p = line.pts[line.pts.length - 1]; return { x: p.x, y: p.y };
  }

  function damage(e, amount, tower) {
    if (e.hp <= 0) return;
    e.hp -= amount; e.hit = 0.12;
    if (tower) tower.dealt += Math.min(amount, e.hp + amount);
    if (e.boss && !e.rage && e.hp < e.max / 2) {
      e.rage = true; e.speed *= 1.45;
      if (!G.sim) { banner(T('rage'), T('summon'), '#ff3b3b'); SFX.roar(); vib(120); if (fx) { fx.shake(8, 0.6); fx.flash('#ff3b3b', 0.25, 0.25); } }
      // calls three runners right where he stands
      for (let i = 0; i < 3; i++) {
        const hp = Math.round(ENEMIES.runner.hp * hpScale(G.wave) * G.map.hp * (G.mod.hp || 1));
        G.enemies.push({ id: G.nextId++, type: 'runner', hp, max: hp, speed: ENEMIES.runner.speed, d: Math.max(0, e.d - 0.3 - i * 0.35), path: e.path, line: e.line,
          x: e.x, y: e.y, slowT: 0, slowF: 0, burn: 0, heal: 9, roar: 9, rage: false, anim: i, hit: 0, boss: false, gold: 3 });
      }
    }
    if (e.hp <= 0) {
      G.kills++; G.gold += e.gold;
      if (tower) tower.kills++;
      if (!G.sim) {
        SFX.ko();
        if (fx) {
          fx.burst(e.x * TS, e.y * TS, e.boss ? 'ult' : 'small');
          fx.text(e.x * TS, (e.y - 0.5) * TS, '+' + e.gold, { color: '#ffd166', size: e.boss ? 20 : 12 });
          if (e.boss) { fx.shake(10, 0.7); fx.flash('#ffffff', 0.2, 0.4); }
        }
      }
    }
  }

  function pickTarget(t, range, exclude) {
    let best = null, score = -Infinity;
    for (const e of G.enemies) {
      if (e.hp <= 0 || (exclude && exclude.includes(e))) continue;
      const dd = dist(t.x, t.y, e.x, e.y);
      if (dd > range) continue;
      const s = t.mode === 'strong' ? e.hp + e.d * 0.01 : t.mode === 'near' ? -dd : e.d;
      if (s > score) { score = s; best = e; }
    }
    return best;
  }

  function towerStep(t, dt) {
    const S = TOWERS[t.type].lv[t.lv];
    t.cd -= dt; t.bounce = Math.max(0, t.bounce - dt * 4);
    if (t.stun > 0) { t.stun -= dt; return; }
    if (t.cd > 0) return;
    if (t.type === 'flame') {
      let any = false;
      for (const e of G.enemies) if (e.hp > 0 && dist(t.x, t.y, e.x, e.y) <= S.range) { damage(e, S.dmg * S.rate, t); e.burn = 0.6; any = true; }
      if (any) { t.cd = S.rate; t.flare = 0.35; if (!G.sim && fx && Math.random() < 0.5) fx.ring(t.x * TS, t.y * TS, { color: '#ff9b3d', r: S.range * TS, life: 0.3, width: 3 }); }
      return;
    }
    const target = pickTarget(t, S.range);
    if (!target) return;
    t.cd = S.rate; t.bounce = 1; t.face = target.x < t.x ? -1 : 1;
    if (t.type === 'snipe') {
      damage(target, S.dmg, t);
      if (!G.sim) { SFX.snipe(); G.shots.push({ beam: true, x: t.x, y: t.y - 0.25, tx: target.x, ty: target.y, life: 0.15 }); if (fx) fx.sparks(target.x * TS, target.y * TS, { n: 6, color: '#d9c2ff' }); }
      return;
    }
    const targets = [target];
    if (S.multi) { const t2 = pickTarget(t, S.range, targets); if (t2) targets.push(t2); }
    for (const tg of targets) G.shots.push({ type: t.type, x: t.x, y: t.y - 0.25, target: tg, tx: tg.x, ty: tg.y, speed: t.type === 'bomb' ? 6 : 9, dmg: S.dmg, splash: S.splash, slow: S.slow, from: t, arc: t.type === 'bomb' });
    if (!G.sim) (t.type === 'fruckee' ? SFX.slime : t.type === 'bomb' ? SFX.boom : t.type === 'coin' ? SFX.coin : SFX.shot)();
  }

  function shotHit(s) {
    if (s.splash) {
      for (const e of G.enemies) if (e.hp > 0 && dist(s.tx, s.ty, e.x, e.y) <= s.splash) damage(e, dist(s.tx, s.ty, e.x, e.y) < 0.4 ? s.dmg : s.dmg * 0.75, s.from);
      if (!G.sim && fx) { fx.burst(s.tx * TS, s.ty * TS, 'heavy'); fx.ring(s.tx * TS, s.ty * TS, { color: '#ff7b5a', r: s.splash * TS, life: 0.3 }); fx.shake(2, 0.15); }
      return;
    }
    const e = s.target;
    if (e && e.hp > 0) {
      damage(e, s.dmg, s.from);
      if (s.slow) { const f = e.boss ? s.slow * 0.5 : s.slow; if (f >= e.slowF || e.slowT < 0.3) e.slowF = f; e.slowT = 1.6; }
      if (!G.sim && fx) fx.sparks(e.x * TS, e.y * TS, { n: 3, color: s.slow ? '#8fe36b' : s.type === 'coin' ? '#ffd166' : '#ffb26b', speed: 60 });
    }
  }

  function step(dt) {
    G.time += dt;
    if (G.state === 'build' && G.wave > 0 && G.breakT > 0) {
      G.breakT -= dt;
      if (G.breakT <= 0) { G.breakT = 0; startWave(); }
    }
    if (G.state === 'wave') {
      G.waveT += dt;
      while (G.queue.length && G.queue[0].t <= G.waveT) spawn(G.queue.shift());
    }
    // zombies
    for (const e of G.enemies) {
      if (e.hp <= 0) continue;
      let sp = e.speed;
      if (e.slowT > 0) { e.slowT -= dt; sp *= 1 - e.slowF; } else e.slowF = 0;
      if (G.map.ice) sp *= G.map.ice;
      e.d += sp * dt; e.anim += dt * sp * 4;
      const p = posAt(e.line, e.d); e.x = p.x; e.y = p.y;
      if (e.hit > 0) e.hit -= dt;
      if (e.burn > 0) e.burn -= dt;
      if (e.type === 'healer') {
        e.heal -= dt;
        if (e.heal <= 0) {
          e.heal = 3;
          let healed = false;
          for (const o of G.enemies) if (o !== e && o.hp > 0 && o.hp < o.max && dist(o.x, o.y, e.x, e.y) < 1.6) { o.hp = Math.min(o.max, o.hp + o.max * (o.boss ? 0.02 : 0.12)); healed = true; }
          if (healed && !G.sim && fx) { fx.ring(e.x * TS, e.y * TS, { color: '#6dff8a', r: 1.6 * TS, life: 0.45, width: 2 }); fx.text(e.x * TS, (e.y - 0.6) * TS, '+', { color: '#6dff8a', size: 16 }); }
        }
      }
      if (e.boss) {
        e.roar -= dt;
        if (e.roar <= 0) {
          e.roar = e.rage ? 5 : 7;
          const R = 2.3, stun = G.map.diff === 'easy' ? 1.5 : 2.2;
          let n = 0;
          for (const t of G.towers) if (dist(t.x, t.y, e.x, e.y) <= R) { t.stun = stun; n++; }
          if (n && !G.sim) setTimeout(SFX.stun, 250);
          if (!G.sim) { SFX.roar(); if (fx) { fx.ring(e.x * TS, e.y * TS, { color: '#ffef5a', r: R * TS, life: 0.5, width: 4 }); fx.shake(5, 0.4); if (n) fx.text(e.x * TS, (e.y - 1.2) * TS, T('roar'), { color: '#ffef5a', size: 16 }); } }
        }
      }
      if (e.d >= e.line.total) {
        e.hp = 0; e.leaked = true;
        G.lives = Math.max(0, G.lives - (e.leak || ENEMIES[e.type].leak));
        if (!G.sim) { SFX.leak(); vib(40); G.baseHit = 0.45; if (fx) { fx.flash('#ff2020', 0.25, 0.3); fx.shake(5, 0.3); fx.sparks(G.base.x * TS, G.base.y * TS, { n: 10, color: '#ff5a5a' }); } bumpLives(); }
      }
    }
    // friends
    for (const t of G.towers) towerStep(t, dt);
    // flying things
    for (const s of G.shots) {
      if (s.beam) { s.life -= dt; continue; }
      if (s.target && s.target.hp > 0) { s.tx = s.target.x; s.ty = s.target.y; }
      const dd = dist(s.x, s.y, s.tx, s.ty), mv = s.speed * dt;
      if (dd <= mv) { shotHit(s); s.done = true; } else { s.x += (s.tx - s.x) / dd * mv; s.y += (s.ty - s.y) / dd * mv; s.spin = (s.spin || 0) + dt * 12; }
    }
    G.shots = G.shots.filter(s => !s.done && !(s.beam && s.life <= 0));
    G.enemies = G.enemies.filter(e => e.hp > 0);
    G.bossAlive = G.enemies.some(e => e.boss);
    if (G.lives <= 0) { finish(false); return; }
    if (G.state === 'wave' && !G.queue.length && !G.enemies.length) waveDone();
  }

  // ---------- building ----------
  const canBuild = (x, y) => G.grid[y] && G.grid[y][x] === 0 && !G.towers.some(t => t.tx === x && t.ty === y);
  function build(type, x, y) {
    const c = TOWERS[type].cost;
    if (G.gold < c) return 'gold';
    if (!canBuild(x, y)) return 'spot';
    G.gold -= c;
    const t = { type, tx: x, ty: y, x: x + 0.5, y: y + 0.5, lv: 0, cd: 0, spent: c, mode: type === 'snipe' ? 'strong' : 'first', kills: 0, dealt: 0, stun: 0, bounce: 0, face: 1, fresh: true, flare: 0 };
    G.towers.push(t);
    if (!G.sim) { SFX.place(); if (fx) fx.dust(t.x * TS, (t.y + 0.35) * TS, {}); }
    return t;
  }
  function upgrade(t) {
    const D = TOWERS[t.type];
    if (t.lv >= 2) return false;
    const c = D.up[t.lv];
    if (G.gold < c) return false;
    G.gold -= c; t.spent += c; t.lv++;
    if (G.tut === 5 && !G.sim) { setTut(6); }
    if (!G.sim) { SFX.up(); if (fx) { fx.sparks(t.x * TS, t.y * TS, { n: 14, colors: ['#ffd166', '#fff'], up: true }); fx.text(t.x * TS, (t.y - 0.7) * TS, '★'.repeat(t.lv + 1), { color: '#ffd166', size: 16 }); } }
    return true;
  }
  const sellValue = t => t.fresh ? t.spent : Math.floor(t.spent * 0.7);
  function sell(t) {
    G.gold += sellValue(t);
    G.towers = G.towers.filter(o => o !== t);
    if (!G.sim) { SFX.coin(); if (fx) fx.dust(t.x * TS, t.y * TS, {}); }
  }

  // ---------- finishing ----------
  const mapName = m => m.id === 'week' ? `🏆 ${T('m.week')} · ${T('m.' + m.layout)}` : `${m.emoji} ${T('m.' + m.id)}` + (m.endless ? ' ♾️' : '');
  function finish(won) {
    G.state = won ? 'won' : 'lost';
    if (G.sim) return;
    const endless = !!G.map.endless, held = won ? G.wave : G.wave - 1;
    let stars = 0, before = 0, rec = '', big = '';
    if (endless) {
      // endless and weekly runs always end with a loss: the score is how many waves you held
      if (G.map.id === 'week') {
        const wk = store.get(WEEK_KEY, {}) || {}, score = weekScore(held, G.kills);
        const old = wk.wk === G.map.week ? wk.best || 0 : 0;
        if (score > old) store.set(WEEK_KEY, { wk: G.map.week, best: score, waves: held });
        rec = score > old && held > 0 ? T('newRec') : T('weekBest', { w: Math.floor(Math.max(old, score) / 1000) });
      } else {
        const all = store.get(ENDLESS_KEY, {}) || {}, old = all[G.map.id] || 0;
        if (held > old) { all[G.map.id] = held; store.set(ENDLESS_KEY, all); }
        rec = held > old && held > 0 ? T('newRec') : T('bestW', { w: Math.max(old, held) });
      }
      big = T('held', { w: held });
    } else {
      stars = won ? (G.lives >= 18 ? 3 : G.lives >= 10 ? 2 : 1) : 0;
      const all = getStars(); before = all[G.map.id] || 0;
      if (stars > before) { all[G.map.id] = stars; store.set(STARS_KEY, all); }
      saveBest();
      rec = stars > before ? T('newStars') : (won && stars < 3 ? T('tryStars') : '');
    }
    (won ? SFX.win : SFX.lose)();
    let mvp = null;
    for (const t of G.towers) if (!mvp || t.dealt > mvp.dealt) mvp = t;
    const m = G.map, kills = G.kills;
    setTimeout(() => {
      $('resultTitle').textContent = endless ? T('over') : won ? T('win') : T('lose');
      $('resultStars').textContent = endless ? big : won ? '⭐'.repeat(stars) + '☆'.repeat(3 - stars) : '💀';
      $('resultStars').classList.toggle('txt', endless);
      $('resultRec').textContent = rec;
      $('rMap').textContent = mapName(m);
      $('rWave').textContent = endless ? `${held}` : `${held}/${m.waves}`;
      $('rLives').textContent = '❤️ ' + G.lives;
      $('rKills').textContent = kills;
      $('rMvp').textContent = mvp ? `${L.t('t.' + mvp.type)} (${Math.round(mvp.dealt)})` : '-';
      const sl = $('resultScore'); sl.innerHTML = '';
      if (m.id === 'week' && held > 0 && window.VALPScores) VALPScores.show(WEEK_BOARD, weekScore(held, kills), sl, { inside: true, week: true });
      $('result').hidden = false;
      paintMenu();
    }, won ? 900 : 700);
  }
  function saveBest() {
    const all = getStars(); let sum = 0;
    for (const m of MAPS) sum += all[m.id] || 0;
    try { localStorage.setItem(BEST_KEY, `⭐ ${sum}/${MAPS.length * 3}`); } catch (e) { /* ignore */ }
    return sum;
  }

  // ---------- drawing ----------
  const cv = $('game'), ctx = cv.getContext('2d');
  let TS = 32, DPR = 1, bgLayer = null;
  function layout() {
    const vw = innerWidth, vh = innerHeight;
    const top = $('hud').getBoundingClientRect().height + 6;
    const bottom = $('bar').getBoundingClientRect().height + 6;
    const cols = G.cols || COLS, rows = G.rows || ROWS;
    TS = Math.max(12, Math.floor(Math.min((vw - 8) / cols, (vh - top - bottom) / rows)));
    DPR = Math.min(2, window.devicePixelRatio || 1);
    cv.style.width = cols * TS + 'px'; cv.style.height = rows * TS + 'px';
    cv.width = cols * TS * DPR; cv.height = rows * TS * DPR;
    cv.style.left = Math.round((vw - cols * TS) / 2) + 'px';
    cv.style.top = Math.round(top + (vh - top - bottom - rows * TS) / 2) + 'px';
    $('tip').style.bottom = Math.round(bottom + 4) + 'px';
    bgLayer = null;
  }

  const THEMES = {
    grass: { a: '#71c25c', b: '#69b955', road: '#dcbb7f', edge: '#b48d55', dots: '#5aa648' },
    snow: { a: '#eef4fa', b: '#e3ecf5', road: '#a9d3ef', edge: '#7fb2d6', dots: '#cfdbe8' },
    lab: { a: '#3c424c', b: '#363b44', road: '#262a31', edge: '#5fd36a', dots: '#4a515c' },
    sand: { a: '#f2dca0', b: '#ecd393', road: '#b98a52', edge: '#7d5530', dots: '#d9bd7c' },
    forest: { a: '#2f4a3a', b: '#2a4334', road: '#7a6148', edge: '#3e3326', dots: '#3d5d48' },
    lava: { a: '#4b3b3b', b: '#453535', road: '#2b2323', edge: '#ff6b2b', dots: '#5c4646' }
  };
  function drawBg() {
    const c = document.createElement('canvas');
    c.width = G.cols * TS * DPR; c.height = G.rows * TS * DPR;
    const g = c.getContext('2d'); g.scale(DPR, DPR);
    const th = THEMES[G.map.theme], r = seeded(G.mi * 31 + 7), s = TS;
    for (let y = 0; y < G.rows; y++) for (let x = 0; x < G.cols; x++) {
      g.fillStyle = (x + y) % 2 ? th.a : th.b; g.fillRect(x * s, y * s, s, s);
      g.fillStyle = th.dots;
      for (let k = 0; k < 3; k++) g.fillRect(x * s + r() * s * 0.9, y * s + r() * s * 0.9, Math.max(1, s / 16), Math.max(1, s / 16));
    }
    // road: edge then fill, along the lines (so corners are round and roads that start off-board look right)
    for (const pass of [[th.edge, 0.98], [th.road, 0.78]]) {
      g.strokeStyle = pass[0]; g.lineWidth = s * pass[1]; g.lineJoin = 'round'; g.lineCap = 'butt';
      for (const ln of G.lines) { g.beginPath(); ln.pts.forEach((p, i) => i ? g.lineTo(p.x * s, p.y * s) : g.moveTo(p.x * s, p.y * s)); g.stroke(); }
    }
    if (G.map.theme === 'snow') { // ice sparkles
      g.fillStyle = 'rgba(255,255,255,.7)';
      for (let y = 0; y < G.rows; y++) for (let x = 0; x < G.cols; x++) if (G.grid[y][x] === 1) g.fillRect(x * s + r() * s * 0.6 + s * 0.2, y * s + r() * s * 0.6 + s * 0.2, s / 8, s / 16);
    }
    if (G.map.theme === 'sand') { // planks on the boardwalk + sea foam along the top
      g.fillStyle = 'rgba(80,50,25,.35)';
      for (let y = 0; y < G.rows; y++) for (let x = 0; x < G.cols; x++) if (G.grid[y][x] === 1) { g.fillRect(x * s, y * s + s * 0.48, s, Math.max(1, s / 18)); g.fillRect(x * s + s * 0.48, y * s, Math.max(1, s / 18), s); }
    }
    if (G.map.theme === 'lava') { // glowing cracks
      g.strokeStyle = 'rgba(255,120,40,.55)'; g.lineWidth = Math.max(1, s / 16);
      for (let y = 0; y < G.rows; y++) for (let x = 0; x < G.cols; x++) if (G.grid[y][x] === 0 && r() < 0.18) { g.beginPath(); g.moveTo(x * s + r() * s, y * s + r() * s); g.lineTo(x * s + r() * s, y * s + r() * s); g.lineTo(x * s + r() * s, y * s + r() * s); g.stroke(); }
    }
    if (G.map.theme === 'forest') { // fallen leaves
      for (let y = 0; y < G.rows; y++) for (let x = 0; x < G.cols; x++) if (r() < 0.25) { g.fillStyle = r() < 0.5 ? '#c8651e' : '#a8431a'; g.fillRect(x * s + r() * s * 0.8, y * s + r() * s * 0.8, s / 8, s / 12); }
    }
    if (G.map.theme === 'lab') { // goo puddles
      g.fillStyle = 'rgba(95,211,106,.35)';
      for (let y = 0; y < G.rows; y++) for (let x = 0; x < G.cols; x++) if (G.grid[y][x] === 1 && r() < 0.3) { g.beginPath(); g.ellipse(x * s + s * (0.3 + r() * 0.4), y * s + s * (0.3 + r() * 0.4), s * 0.16, s * 0.1, 0, 0, 7); g.fill(); }
    }
    // decorations
    for (let y = 0; y < G.rows; y++) for (let x = 0; x < G.cols; x++) {
      if (G.grid[y][x] !== 2) continue;
      const cx = x * s + s / 2, cy = y * s + s / 2;
      if (G.map.theme === 'grass') {
        g.fillStyle = '#6b4a2b'; g.fillRect(cx - s * 0.07, cy + s * 0.05, s * 0.14, s * 0.35);
        g.fillStyle = '#2f8a3e'; g.beginPath(); g.arc(cx, cy - s * 0.05, s * 0.34, 0, 7); g.fill();
        g.fillStyle = '#3fa64f'; g.beginPath(); g.arc(cx - s * 0.08, cy - s * 0.12, s * 0.2, 0, 7); g.fill();
      } else if (G.map.theme === 'snow') {
        if ((x + y) % 2) {
          g.fillStyle = '#2c6e49'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(cx, cy - s * 0.42 + k * s * 0.2); g.lineTo(cx - s * (0.2 + k * 0.08), cy - s * 0.1 + k * s * 0.2); g.lineTo(cx + s * (0.2 + k * 0.08), cy - s * 0.1 + k * s * 0.2); g.fill(); }
          g.fillStyle = '#fff'; g.fillRect(cx - s * 0.2, cy - s * 0.1, s * 0.12, s * 0.05); g.fillRect(cx + s * 0.06, cy + s * 0.1, s * 0.14, s * 0.05);
        } else {
          g.fillStyle = '#fff'; g.strokeStyle = '#9fb3c8'; g.lineWidth = 1.5;
          g.beginPath(); g.arc(cx, cy + s * 0.16, s * 0.24, 0, 7); g.fill(); g.stroke();
          g.beginPath(); g.arc(cx, cy - s * 0.18, s * 0.16, 0, 7); g.fill(); g.stroke();
          g.fillStyle = '#222'; g.fillRect(cx - s * 0.07, cy - s * 0.22, s * 0.04, s * 0.04); g.fillRect(cx + s * 0.03, cy - s * 0.22, s * 0.04, s * 0.04);
          g.fillStyle = '#ff8c1a'; g.fillRect(cx - s * 0.02, cy - s * 0.17, s * 0.1, s * 0.04);
        }
      } else if (G.map.theme === 'sand') {
        if ((x + y) % 2) { // palm tree
          g.fillStyle = '#8a5a2b'; g.fillRect(cx - s * 0.05, cy - s * 0.15, s * 0.1, s * 0.5);
          g.fillStyle = '#2f9a4a';
          for (const a of [-2.6, -1.9, -1.2, -0.5]) { g.beginPath(); g.ellipse(cx + Math.cos(a) * s * 0.2, cy - s * 0.2 + Math.sin(a) * s * 0.08, s * 0.22, s * 0.07, a + 1.57 * 0, 0, 7); g.fill(); }
          g.fillStyle = '#6b3f1d'; g.beginPath(); g.arc(cx, cy - s * 0.15, s * 0.06, 0, 7); g.fill();
        } else { // beach umbrella
          g.fillStyle = '#ddd'; g.fillRect(cx - s * 0.03, cy - s * 0.2, s * 0.06, s * 0.55);
          g.fillStyle = '#ff5a5a'; g.beginPath(); g.arc(cx, cy - s * 0.15, s * 0.34, Math.PI, 0); g.fill();
          g.fillStyle = '#fff'; g.beginPath(); g.moveTo(cx, cy - s * 0.15); g.arc(cx, cy - s * 0.15, s * 0.34, Math.PI * 1.33, Math.PI * 1.66); g.fill();
        }
      } else if (G.map.theme === 'forest') {
        if ((x + y) % 2) { // dark pine
          g.fillStyle = '#1b3324'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(cx, cy - s * 0.44 + k * s * 0.2); g.lineTo(cx - s * (0.2 + k * 0.08), cy - s * 0.12 + k * s * 0.2); g.lineTo(cx + s * (0.2 + k * 0.08), cy - s * 0.12 + k * s * 0.2); g.fill(); }
        } else { // pumpkin lantern
          g.fillStyle = '#ff8c1a'; g.beginPath(); g.ellipse(cx, cy + s * 0.08, s * 0.3, s * 0.24, 0, 0, 7); g.fill();
          g.fillStyle = '#3f7a2b'; g.fillRect(cx - s * 0.04, cy - s * 0.24, s * 0.08, s * 0.1);
          g.fillStyle = '#ffe14d'; g.fillRect(cx - s * 0.15, cy, s * 0.08, s * 0.06); g.fillRect(cx + s * 0.07, cy, s * 0.08, s * 0.06); g.fillRect(cx - s * 0.1, cy + s * 0.14, s * 0.2, s * 0.05);
        }
      } else if (G.map.theme === 'lava') {
        if ((x * 3 + y) % 3) { // lava pool
          g.fillStyle = '#ff6b2b'; g.beginPath(); g.ellipse(cx, cy + s * 0.05, s * 0.4, s * 0.28, 0, 0, 7); g.fill();
          g.fillStyle = '#ffd166'; g.beginPath(); g.ellipse(cx - s * 0.08, cy, s * 0.16, s * 0.09, 0, 0, 7); g.fill();
        } else { // rock
          g.fillStyle = '#2a2020'; g.beginPath(); g.moveTo(cx - s * 0.36, cy + s * 0.3); g.lineTo(cx - s * 0.12, cy - s * 0.32); g.lineTo(cx + s * 0.2, cy - s * 0.18); g.lineTo(cx + s * 0.36, cy + s * 0.3); g.fill();
          g.fillStyle = '#ff6b2b'; g.fillRect(cx - s * 0.04, cy - s * 0.1, s * 0.06, s * 0.3);
        }
      } else {
        g.fillStyle = '#2b5e33'; g.fillRect(cx - s * 0.24, cy - s * 0.3, s * 0.48, s * 0.62);
        g.fillStyle = '#5fd36a'; g.fillRect(cx - s * 0.24, cy - s * 0.3, s * 0.48, s * 0.12);
        g.fillStyle = '#183a1e'; g.fillRect(cx - s * 0.24, cy + s * 0.02, s * 0.48, s * 0.05);
        g.fillStyle = '#ffe14d'; g.fillRect(cx - s * 0.05, cy - s * 0.1, s * 0.1, s * 0.1);
      }
    }
    // zombie doors at the start of each road
    for (const ln of G.lines) {
      const a = ln.pts[0], b = ln.pts[1];
      const dx = Math.sign(b.x - a.x), dy = Math.sign(b.y - a.y);
      const x = (a.x + dx * 0.9) * s, y = (a.y + dy * 0.9) * s;
      g.fillStyle = 'rgba(120,20,20,.55)'; g.beginPath(); g.arc(x, y, s * 0.45, 0, 7); g.fill();
      g.font = `${Math.round(s * 0.5)}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🧟', x, y);
    }
    return c;
  }

  function drawSprite(im, x, y, w, h, sx = 0, sw = null, flip = false) {
    if (!im.complete || !im.naturalWidth) return false;
    sw = sw || im.naturalWidth;
    ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
    ctx.drawImage(im, sx, 0, sw, im.naturalHeight, -w / 2, -h, w, h);
    ctx.restore(); return true;
  }

  function hpBar(x, y, w, k, boss) {
    ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - w / 2 - 1, y - 1, w + 2, boss ? 6 : 4);
    ctx.fillStyle = k > 0.5 ? '#5fe36a' : k > 0.25 ? '#ffd166' : '#ff5a5a';
    ctx.fillRect(x - w / 2, y, w * Math.max(0, k), boss ? 4 : 2);
  }

  function draw() {
    const s = TS;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, G.cols * s, G.rows * s);
    ctx.save();
    if (fx) fx.camera(ctx, G.cols * s, G.rows * s);
    if (!bgLayer) bgLayer = drawBg();
    ctx.drawImage(bgLayer, 0, 0, G.cols * s, G.rows * s);
    // the VALP tower
    const b = G.base;
    const bj = G.baseHit > 0 ? Math.sin(G.time * 60) * s * 0.06 : 0;
    drawSprite(baseImg(), b.x * s + bj, (b.y + 0.45) * s, s * 1.25, s * 1.25);
    if (G.baseHit > 0) { ctx.fillStyle = `rgba(255,60,60,${G.baseHit})`; ctx.beginPath(); ctx.arc(b.x * s, b.y * s, s * 0.6, 0, 7); ctx.fill(); }
    // tutorial: a bouncing arrow over a good spot
    if (G.tut === 2 && G.tutSpot && canBuild(G.tutSpot.x, G.tutSpot.y)) {
      const tx = (G.tutSpot.x + 0.5) * s, ty = G.tutSpot.y * s, k = (Math.sin(G.time * 6) + 1) / 2;
      ctx.fillStyle = `rgba(255,209,102,${0.25 + k * 0.35})`; ctx.fillRect(G.tutSpot.x * s + 2, ty + 2, s - 4, s - 4);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2; ctx.strokeRect(G.tutSpot.x * s + 2, ty + 2, s - 4, s - 4);
      ctx.font = `${Math.round(s * 0.7)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText('👇', tx, ty - k * s * 0.25 + 4);
    }
    if (G.bad && G.bad.t > 0) {
      ctx.strokeStyle = `rgba(255,70,70,${G.bad.t * 2})`; ctx.lineWidth = 3; const x0 = G.bad.x * s + 6, y0 = G.bad.y * s + 6, w0 = s - 12;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + w0, y0 + w0); ctx.moveTo(x0 + w0, y0); ctx.lineTo(x0, y0 + w0); ctx.stroke();
    }
    // free spots while placing
    if (G.placing) {
      ctx.fillStyle = 'rgba(255,255,255,.13)';
      for (let y = 0; y < G.rows; y++) for (let x = 0; x < G.cols; x++) if (canBuild(x, y)) ctx.fillRect(x * s + 2, y * s + 2, s - 4, s - 4);
    }
    // range circle
    const showR = (x, y, r, ok) => { ctx.fillStyle = ok ? 'rgba(255,255,255,.14)' : 'rgba(255,60,60,.18)'; ctx.strokeStyle = ok ? 'rgba(255,255,255,.7)' : 'rgba(255,80,80,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x * s, y * s, r * s, 0, 7); ctx.fill(); ctx.stroke(); };
    if (G.sel) showR(G.sel.x, G.sel.y, TOWERS[G.sel.type].lv[G.sel.lv].range, true);
    else if (!G.placing && G.hover && hoverMouse) { const ht = G.towers.find(o => o.tx === G.hover.x && o.ty === G.hover.y); if (ht) showR(ht.x, ht.y, TOWERS[ht.type].lv[ht.lv].range, true); }
    if (G.placing && G.hover) {
      const ok = canBuild(G.hover.x, G.hover.y);
      showR(G.hover.x + 0.5, G.hover.y + 0.5, TOWERS[G.placing].lv[0].range, ok);
      ctx.globalAlpha = 0.6; drawSprite(towerImg(G.placing), (G.hover.x + 0.5) * s, (G.hover.y + 0.95) * s, s * 0.95, s * 0.95); ctx.globalAlpha = 1;
    }
    // things sorted by y so the lower one is in front
    const things = [];
    for (const t of G.towers) things.push({ y: t.y, t });
    for (const e of G.enemies) things.push({ y: e.y + (e.boss ? 0.2 : 0), e });
    things.sort((a, c) => a.y - c.y);
    for (const it of things) {
      if (it.t) {
        const t = it.t, cx = t.x * s, by = (t.y + 0.42) * s;
        if (t.type === 'flame' && t.flare > 0) {
          t.flare -= 1 / 60;
          const R = TOWERS.flame.lv[t.lv].range * s;
          ctx.strokeStyle = `rgba(255,140,40,${Math.min(0.7, t.flare * 2)})`; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(cx, t.y * s, R * (1.05 - t.flare), 0, 7); ctx.stroke();
        }
        ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(cx, by, s * 0.36, s * 0.13, 0, 0, 7); ctx.fill();
        ctx.fillStyle = TOWERS[t.type].color; ctx.beginPath(); ctx.ellipse(cx, by - 1, s * 0.33, s * 0.11, 0, 0, 7); ctx.fill();
        const hop = t.bounce * s * 0.08, sz = s * (0.88 + t.lv * 0.07);
        drawSprite(towerImg(t.type), cx, by - hop, sz, sz, 0, null, t.face < 0);
        if (t.lv > 0) { ctx.fillStyle = '#ffd166'; ctx.font = `bold ${Math.max(8, Math.round(s * 0.28))}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText('★'.repeat(t.lv + 1), cx, by + 1); }
        if (t.stun > 0) { ctx.font = `${Math.round(s * 0.4)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('💫', cx + Math.sin(G.time * 8) * s * 0.15, by - sz - 2); }
        if (G.sel === t) { ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2; ctx.strokeRect(t.tx * s + 1, t.ty * s + 1, s - 2, s - 2); }
      } else {
        const e = it.e, D = ENEMIES[e.type], im = enemyImg(e.type, e.rage);
        const sz = s * D.size, cx = e.x * s, by = (e.y + (e.boss ? 0.55 : 0.4)) * s;
        ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(cx, by, sz * 0.3, sz * 0.1, 0, 0, 7); ctx.fill();
        let flip = false;
        const ahead = posAt(e.line, e.d + 0.1); if (ahead.x < e.x - 0.01) flip = true;
        const jig = e.hit > 0 ? (e.id % 2 ? 1 : -1) * Math.max(1, s / 24) : 0;   // a tiny shake when hit
        if (e.boss) {
          const wob = Math.sin(e.anim * 1.5) * s * 0.04;
          drawSprite(im, cx + jig, by + wob, sz, sz, 0, null, flip);
        } else {
          const frames = Math.max(1, Math.round(im.naturalWidth / 32)), f = Math.floor(e.anim) % frames;
          drawSprite(im, cx + jig, by, sz * (e.type === 'bike' ? 32 / 28 : 1), sz * (e.type === 'bike' ? 0.875 : 1), f * 32, 32, flip);
        }
        if (e.slowT > 0) { ctx.fillStyle = 'rgba(120,220,90,.45)'; ctx.beginPath(); ctx.ellipse(cx, by - 2, sz * 0.32, sz * 0.12, 0, 0, 7); ctx.fill(); }
        if (e.burn > 0) { ctx.font = `${Math.round(s * 0.3)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🔥', cx + Math.sin(G.time * 13 + e.id) * s * 0.15, by - sz * 0.9); }
        if (e.hp < e.max || e.boss) hpBar(cx, by - sz - 4, e.boss ? s * 1.4 : s * 0.7, e.hp / e.max, e.boss);
      }
    }
    // shots
    for (const sh of G.shots) {
      if (sh.beam) {
        ctx.strokeStyle = `rgba(210,180,255,${sh.life / 0.15})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(sh.x * s, sh.y * s); ctx.lineTo(sh.tx * s, sh.ty * s); ctx.stroke();
        continue;
      }
      const x = sh.x * s, y = sh.y * s;
      ctx.save(); ctx.translate(x, y); ctx.rotate(sh.spin || 0);
      if (sh.type === 'rabbit') { ctx.fillStyle = '#ff8c1a'; ctx.fillRect(-s * 0.12, -s * 0.04, s * 0.24, s * 0.08); ctx.fillStyle = '#3fae49'; ctx.fillRect(-s * 0.16, -s * 0.05, s * 0.06, s * 0.1); }
      else if (sh.type === 'fruckee') { ctx.fillStyle = '#7bd35a'; ctx.beginPath(); ctx.arc(0, 0, s * 0.1, 0, 7); ctx.fill(); ctx.fillStyle = '#c9f7a8'; ctx.fillRect(-s * 0.04, -s * 0.05, s * 0.04, s * 0.04); }
      else if (sh.type === 'bomb') { ctx.fillStyle = '#2b2b33'; ctx.beginPath(); ctx.arc(0, 0, s * 0.14, 0, 7); ctx.fill(); ctx.fillStyle = '#ff6b3d'; ctx.fillRect(-s * 0.03, -s * 0.2, s * 0.06, s * 0.08); }
      else { ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(0, 0, s * 0.09, 0, 7); ctx.fill(); ctx.strokeStyle = '#b8862b'; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.restore();
    }
    if (fx) fx.drawWorld(ctx);
    ctx.restore();
    if (fx) fx.drawScreen(ctx, G.cols * s, G.rows * s);
    // next wave preview (+ countdown)
    if (G.state === 'build') {
      if (!G.preview || G.preview.w !== G.wave + 1) {
        const cnt = {}; for (const it of waveList(G.map, G.wave + 1)) cnt[it.type] = (cnt[it.type] || 0) + 1;
        G.preview = { w: G.wave + 1, cnt };
      }
      const items = ELIST.filter(k => G.preview.cnt[k]);
      const icon = s * 0.62, fs = Math.max(10, Math.round(s * 0.34));
      ctx.font = `bold ${fs}px sans-serif`;
      const head = `${T('next2')} 🌊${G.wave + 1}` + (G.wave > 0 && G.breakT > 0 ? ` · ${Math.ceil(G.breakT)}s` : '');
      const hw = ctx.measureText(head).width + 8;
      const iw = items.reduce((a, k) => a + icon + ctx.measureText('×' + G.preview.cnt[k]).width + 6, 0);
      const w = hw + iw + 10, x0 = G.cols * s / 2 - w / 2, y0 = 4, h = icon + 6;
      ctx.fillStyle = 'rgba(16,19,27,.78)'; ctx.fillRect(x0, y0, w, h);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffd166';
      ctx.fillText(head, x0 + 6, y0 + h / 2);
      let x = x0 + 6 + hw;
      for (const k of items) {
        const im = enemyImg(k);
        if (im.complete && im.naturalWidth) {
          if (k === 'frank') ctx.drawImage(im, 0, 0, 64, 64, x, y0 + 3, icon, icon);
          else ctx.drawImage(im, 0, 0, 32, im.naturalHeight, x, y0 + 3 + icon * (1 - im.naturalHeight / 32), icon, icon * im.naturalHeight / 32);
        }
        x += icon;
        ctx.fillStyle = k === 'frank' ? '#ff6b6b' : '#fff'; const tx = '×' + G.preview.cnt[k];
        ctx.fillText(tx, x, y0 + h / 2 + 2); x += ctx.measureText(tx).width + 6;
      }
    }
    // Frank's big health bar
    const boss = G.enemies.find(e => e.boss);
    if (boss) {
      const w = Math.min(G.cols * s * 0.6, s * 8), x0 = G.cols * s / 2 - w / 2, y0 = 6, k = Math.max(0, boss.hp / boss.max);
      ctx.fillStyle = 'rgba(16,19,27,.85)'; ctx.fillRect(x0 - 4, y0 - 3, w + 8, s * 0.55);
      ctx.fillStyle = '#3a1418'; ctx.fillRect(x0, y0 + s * 0.22, w, s * 0.2);
      ctx.fillStyle = boss.rage ? (Math.floor(G.time * 8) % 2 ? '#ff3b3b' : '#ff8a3b') : '#c0392b'; ctx.fillRect(x0, y0 + s * 0.22, w * k, s * 0.2);
      ctx.fillStyle = '#fff'; ctx.font = `bold ${Math.max(9, Math.round(s * 0.24))}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(boss.rage ? '😡 FRANK' : '🧟 FRANK', G.cols * s / 2, y0 - 1);
    }
    // big wave banner
    const bn = G.banner;
    if (bn && bn.t < bn.dur) {
      const k = bn.t < 0.25 ? bn.t / 0.25 : bn.t > bn.dur - 0.35 ? (bn.dur - bn.t) / 0.35 : 1;
      const sc = bn.t < 0.25 ? 1.6 - 0.6 * k : 1, cy = G.rows * s * 0.42;
      ctx.save(); ctx.globalAlpha = Math.max(0, k);
      ctx.fillStyle = 'rgba(16,19,27,.55)'; ctx.fillRect(0, cy - s * 0.85, G.cols * s, s * (bn.sub ? 1.75 : 1.35));
      ctx.translate(G.cols * s / 2, cy); ctx.scale(sc, sc);
      const fs = Math.round(Math.min(s * 0.95, G.cols * s / Math.max(6, bn.text.length) * 1.3));
      ctx.font = `bold ${fs}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = Math.max(3, s / 8); ctx.strokeStyle = '#10131b'; ctx.strokeText(bn.text, 0, -s * 0.15); ctx.fillStyle = bn.color; ctx.fillText(bn.text, 0, -s * 0.15);
      if (bn.sub) { ctx.font = `bold ${Math.round(s * 0.42)}px sans-serif`; ctx.fillStyle = '#fff'; ctx.fillText(bn.sub, 0, s * 0.5); }
      ctx.restore();
    }
  }

  // ---------- HUD / panels ----------
  let toastTimer = 0;
  function toast(msg, sec = 1.5) {
    if (G.sim) return;
    const el = $('toast'); el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, sec * 1000);
  }
  function banner(text, sub = '', color = '#ffd166') { if (!G.sim) G.banner = { text, sub, color, t: 0, dur: 1.7 }; }
  const TIPS = { 1: 'tut1', 2: 'tut2', 3: 'tut3', 5: 'tut4', 6: 'tut5' };
  let tipTimer = 0;
  function setTut(n) {
    if (G.sim) return;
    G.tut = n;
    const el = $('tip');
    clearTimeout(tipTimer);
    if (TIPS[n]) { el.textContent = T(TIPS[n]); el.hidden = false; } else el.hidden = true;
    for (const c of document.querySelectorAll('.tcard')) c.classList.toggle('glow', n === 1 && c.dataset.id === 'rabbit');
    if (n === 5) tipTimer = setTimeout(() => { if (G.tut === 5) setTut(0); }, 10000);
    if (n === 6 || n === 0) { store.set(TUT_KEY, true); if (n === 6) tipTimer = setTimeout(() => { el.hidden = true; G.tut = 0; }, 3200); else G.tut = 0; }
    $('waveBtn').classList.toggle('pulse', G.wave === 0 && n !== 1 && n !== 2);
  }
  function bestSpot(type) {
    const samples = [];
    for (const ln of G.lines) for (let d = 0; d < ln.total; d += 0.25) samples.push(posAt(ln, d));
    const R = TOWERS[type].lv[0].range;
    let best = null, bs = -1;
    for (let y = 0; y < G.rows; y++) for (let x = 0; x < G.cols; x++) if (canBuild(x, y)) {
      // count only the first half of the road a little more, so the first friend meets zombies early
      let c = 0; for (const p of samples) if (dist(x + 0.5, y + 0.5, p.x, p.y) <= R) c++;
      if (c > bs) { bs = c; best = { x, y }; }
    }
    return best;
  }
  function bumpLives() { const el = $('hLives'); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  let lastHud = '';
  function paintHud() {
    if (G.sim || !G.map) return;
    const waveTxt = G.state === 'build' ? (G.wave === 0 ? T('start') : T('next', { g: Math.ceil(G.breakT) * 2 })) : '';
    const key = [G.lives, G.gold, G.wave, G.state, waveTxt, G.speed, L.get()].join('|');
    if (key === lastHud) return; lastHud = key;
    $('hLives').textContent = '❤️ ' + G.lives;
    $('hGold').textContent = '💰 ' + G.gold;
    if (G.gold >= (G.lastGold || 0) + 20) { const el = $('hGold'); el.classList.remove('gain'); void el.offsetWidth; el.classList.add('gain'); }
    G.lastGold = G.gold;
    $('hLives').classList.toggle('danger', G.lives <= 5);
    $('hWave').textContent = T('wave', { w: Math.max(1, G.wave), n: G.map.endless ? '∞' : G.map.waves });
    const wb = $('waveBtn');
    wb.hidden = G.state !== 'build';
    wb.textContent = waveTxt;
    wb.classList.toggle('pulse', G.wave === 0 && G.tut !== 1 && G.tut !== 2);
    $('speedBtn').textContent = '×' + G.speed;
    for (const el of document.querySelectorAll('.tcard')) el.classList.toggle('poor', G.gold < TOWERS[el.dataset.id].cost);
    if (G.sel) paintInfo();
  }
  function paintCards() {
    const box = $('cards'); box.innerHTML = '';
    G.order.forEach((id, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'tcard'; b.dataset.id = id;
      b.innerHTML = `<span class="key">${i + 1}</span><img alt="" src="${towerImg(id).src}"><span class="nm"></span><span class="c">💰${TOWERS[id].cost}</span>`;
      b.querySelector('.nm').textContent = L.t('t.' + id);
      b.addEventListener('pointerdown', ev => {
        ev.preventDefault();
        drag = { id, sx: ev.clientX, sy: ev.clientY, moved: false, was: G.placing === id };
        if (!drag.was) choose(id);
      });
      box.appendChild(b);
    });
  }
  let drag = null;
  addEventListener('pointermove', ev => {
    if (!drag) return;
    if (!drag.moved && Math.hypot(ev.clientX - drag.sx, ev.clientY - drag.sy) > 12) drag.moved = true;
    if (drag.moved) G.hover = tileAt(ev);
  });
  addEventListener('pointerup', ev => {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.moved) {
      const p = tileAt(ev);
      if (p && G.placing) tryPlace(p, true);
      if (G.placing) choose(G.placing);   // dragging places one friend, then stops placing
      G.hover = null;
    } else if (d.was) choose(d.id);       // tapping the chosen card again puts it back
  });
  addEventListener('pointercancel', () => { drag = null; });
  function choose(id) {
    if (!G.map || G.state === 'won' || G.state === 'lost' || !G.order.includes(id)) return;
    unselect();
    if (G.placing === id) { G.placing = null; } else {
      G.placing = id;
      if (G.gold < TOWERS[id].cost) { toast(T('noGold'), 1); SFX.buzz(); }
      if (G.tut === 1) setTut(2);
    }
    for (const el of document.querySelectorAll('.tcard')) el.classList.toggle('sel', el.dataset.id === G.placing);
  }
  function select(t) {
    G.placing = null; G.sel = t;
    for (const el of document.querySelectorAll('.tcard')) el.classList.remove('sel');
    $('cards').hidden = true; $('info').hidden = false;
    paintInfo();
  }
  function unselect() { G.sel = null; $('cards').hidden = false; $('info').hidden = true; }
  function paintInfo() {
    const t = G.sel; if (!t) return;
    const D = TOWERS[t.type], S = D.lv[t.lv];
    $('iImg').src = towerImg(t.type).src;
    $('iName').textContent = `${L.t('t.' + t.type)} ${'★'.repeat(t.lv + 1)}`;
    const bits = [], N = t.lv < 2 ? D.lv[t.lv + 1] : null;
    const ar = (a, b) => b != null && b !== a ? `${a}→${b}` : `${a}`;
    bits.push(T('st.dmg', { d: ar(S.dmg, N && N.dmg) }) + (t.type === 'flame' ? '/s' : ''));
    bits.push(T('st.rng', { r: ar(S.range, N && N.range) }));
    if (S.slow) bits.push(T('st.slow', { p: ar(Math.round(S.slow * 100), N && Math.round(N.slow * 100)) }));
    if (S.gold) bits.push(T('st.gold', { g: ar(S.gold, N && N.gold) }));
    bits.push(T('st.kills', { k: t.kills }));
    $('iStat').textContent = bits.join(' · ');
    const up = $('upBtn');
    if (t.lv >= 2) { up.textContent = T('max'); up.disabled = true; } else { up.textContent = T('up', { c: D.up[t.lv] }); up.disabled = G.gold < D.up[t.lv]; }
    $('modeBtn').hidden = t.type === 'flame';
    $('modeBtn').textContent = T('mode.' + t.mode);
    $('sellBtn').textContent = T('sell', { c: sellValue(t) });
  }
  $('upBtn').onclick = () => { if (G.sel && upgrade(G.sel)) { paintHud(); paintInfo(); } };
  $('modeBtn').onclick = () => { if (!G.sel) return; const m = ['first', 'strong', 'near']; G.sel.mode = m[(m.indexOf(G.sel.mode) + 1) % 3]; paintInfo(); };
  $('sellBtn').onclick = () => { if (G.sel) { sell(G.sel); unselect(); paintHud(); } };
  $('closeBtn').onclick = unselect;
  $('waveBtn').onclick = () => { if (G.state === 'build') { startWave(); paintHud(); } };
  $('speedBtn').onclick = () => { G.speed = G.speed === 1 ? 2 : G.speed === 2 ? 3 : 1; paintHud(); $('speedBtn').blur(); };
  $('pauseBtn').onclick = () => { if (G.state === 'wave' || G.state === 'build') { G.paused = true; $('pause').hidden = false; } };
  $('resumeBtn').onclick = () => { G.paused = false; $('pause').hidden = true; };
  $('restartBtn').onclick = () => { $('pause').hidden = true; begin(G.key); };
  $('quitBtn').onclick = () => { $('pause').hidden = true; G.paused = false; showMenu(); };
  $('againBtn').onclick = () => { $('result').hidden = true; begin(G.key); };
  $('menuBtn').onclick = () => { $('result').hidden = true; showMenu(); };

  // ---------- input ----------
  function tileAt(ev) {
    const r = cv.getBoundingClientRect();
    const x = Math.floor((ev.clientX - r.left) / TS), y = Math.floor((ev.clientY - r.top) / TS);
    return (x >= 0 && y >= 0 && x < G.cols && y < G.rows) ? { x, y } : null;
  }
  function tryPlace(p, dragged) {
    const r = build(G.placing, p.x, p.y);
    if (r === 'gold') { toast(T('noGold'), 1); SFX.buzz(); }
    else if (r === 'spot') { G.bad = { x: p.x, y: p.y, t: 0.5 }; SFX.buzz(); if (!G.towers.some(o => o.tx === p.x && o.ty === p.y)) toast(T('noSpot'), 1); }
    else {
      vib(15); paintHud();
      if (G.tut === 2) setTut(3);
      if (!dragged && G.gold < TOWERS[G.placing].cost) choose(G.placing);  // can't afford another: stop placing
    }
  }
  let hoverMouse = false;
  cv.addEventListener('pointermove', ev => { hoverMouse = ev.pointerType === 'mouse'; if (G.map && !drag) G.hover = tileAt(ev); });
  cv.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') G.hover = null; });
  cv.addEventListener('pointerdown', ev => {
    if (!G.map || G.paused || G.state === 'won' || G.state === 'lost') return;
    const p = tileAt(ev); if (!p) return;
    G.hover = p;
    const t = G.towers.find(o => o.tx === p.x && o.ty === p.y);
    if (t) { select(t); return; }
    if (G.placing) { tryPlace(p, false); return; }
    unselect();
  });
  addEventListener('keydown', ev => {
    if (!G.map || $('menu').hidden === false) return;
    const n = parseInt(ev.key, 10);
    if (n >= 1 && n <= G.order.length) choose(G.order[n - 1]);
    else if (ev.key === 'Escape') { unselect(); G.placing = null; for (const el of document.querySelectorAll('.tcard')) el.classList.remove('sel'); }
    else if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); $('waveBtn').click(); }
    else if (ev.key === 'u' && G.sel) $('upBtn').click();
  });

  // ---------- menu ----------
  let menuTab = store.get('valp_defense_tab', 'story') === 'endless' ? 'endless' : 'story';
  function timeLeft(wk) {
    const ms = Math.max(0, ((wk + 1) * 7 - 3) * 86400000 - Date.now());
    const d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24, mi = Math.floor(ms / 60000) % 60;
    return d ? T('days', { d, h }) : T('hours', { h, m: mi });
  }
  function paintWeek() {
    const m = weekMap(), box = $('week'), wk = store.get(WEEK_KEY, {}) || {};
    const mine = wk.wk === m.week ? Math.floor((wk.best || 0) / 1000) : 0;
    box.innerHTML = `<div class="wk-h"><b></b><span class="wk-left"></span></div><small class="wk-map"></small><small class="wk-rule"></small>
      <small class="wk-me"></small><div class="row"><button class="btn gold" type="button" id="weekPlay"></button><button class="btn" type="button" id="weekRank"></button></div>`;
    box.querySelector('b').textContent = T('weekTitle');
    box.querySelector('.wk-left').textContent = '⏳ ' + T('weekLeft', { t: timeLeft(m.week) });
    box.querySelector('.wk-map').textContent = T('weekMap', { m: `${MAPS.find(o => o.id === m.layout).emoji} ${T('m.' + m.layout)}${m.mirror ? ' ' + T('mirror') : ''}` });
    box.querySelector('.wk-rule').textContent = T('weekRule', { r: T('mod.' + m.modId) });
    box.querySelector('.wk-me').textContent = mine ? T('weekMine', { w: mine }) : T('weekNone') + ' · ' + T('weekInfo');
    $('weekPlay').textContent = T('play'); $('weekRank').textContent = T('rank');
    $('weekPlay').onclick = () => begin('week');
    $('weekRank').hidden = !window.VALPScores;
    $('weekRank').onclick = () => VALPScores.open(WEEK_BOARD, 'week', { periods: ['week', 'lastweek'] });
  }
  function paintMenu() {
    const all = getStars(), ends = store.get(ENDLESS_KEY, {}) || {}, box = $('maps'); box.innerHTML = '';
    paintWeek();
    for (const b of document.querySelectorAll('#tabs button')) b.classList.toggle('on', b.dataset.tab === menuTab);
    $('tabStory').textContent = T('tabStory'); $('tabEndless').textContent = T('tabEndless');
    $('endlessNote').hidden = menuTab !== 'endless'; $('endlessNote').textContent = T('endlessNote');
    MAPS.forEach((m, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn mapcard' + (i === 0 && menuTab === 'story' ? ' gold' : '');
      const st = all[m.id] || 0, best = ends[m.id] || 0;
      const right = menuTab === 'endless' ? (best ? `🌊 ${best}` : '') : `${'⭐'.repeat(st)}${'☆'.repeat(3 - st)}`;
      b.innerHTML = `<span class="em">${m.emoji}</span><span class="t"><b></b><small></small></span><span class="st">${right}</span>`;
      b.querySelector('b').textContent = `${T('m.' + m.id)} · ${T(m.diff)}`;
      b.querySelector('small').textContent = menuTab === 'endless' ? (best ? T('bestW', { w: best }) : T('noBest')) + ' · ' + T('md.' + m.id) : `${T('md.' + m.id)} ${T('waves', { n: m.waves })}`;
      b.onclick = () => begin(menuTab === 'endless' ? 'e' + i : i);
      box.appendChild(b);
    });
    $('starTotal').textContent = `⭐ ${saveBest()}/${MAPS.length * 3}`;
    const g = $('guide'); g.innerHTML = '';
    for (const id of TORDER) {
      const li = document.createElement('li');
      li.innerHTML = `<img alt="" src="${towerImg(id).src}"><span><b></b> 💰${TOWERS[id].cost}<br></span>`;
      li.querySelector('b').textContent = L.t('t.' + id);
      li.querySelector('span').appendChild(document.createTextNode(L.t('td.' + id)));
      g.appendChild(li);
    }
    for (const id of ['walker', 'runner', 'healer', 'bike', 'frank']) {
      const li = document.createElement('li');
      const c = document.createElement('canvas'); c.width = 32; c.height = 32; c.style.cssText = 'width:32px;height:32px;image-rendering:pixelated;flex:none';
      const im = enemyImg(id);
      const paint = () => { const g2 = c.getContext('2d'); g2.imageSmoothingEnabled = false; if (id === 'frank') g2.drawImage(im, 0, 0, 64, 64, 0, 0, 32, 32); else g2.drawImage(im, 0, 0, 32, im.naturalHeight, 0, 32 - im.naturalHeight, 32, im.naturalHeight); };
      if (im.complete) paint(); else im.addEventListener('load', paint, { once: true });
      li.appendChild(c);
      const sp = document.createElement('span'); sp.textContent = L.t('e.' + id); li.appendChild(sp);
      g.appendChild(li);
    }
  }
  function showMenu() {
    G = { sim: false, speed: G.speed };
    $('menu').hidden = false; $('hud').style.visibility = 'hidden'; $('bar').style.visibility = 'hidden';
    paintMenu();
  }
  function begin(key) {
    newGame(key);
    $('menu').hidden = true; $('result').hidden = true; $('pause').hidden = true;
    $('hud').style.visibility = ''; $('bar').style.visibility = '';
    unselect(); paintCards(); lastHud = ''; paintHud(); layout();
    G.lastGold = G.gold;
    $('tip').hidden = true;
    if (!store.get(TUT_KEY, false)) { G.tutSpot = bestSpot('rabbit'); setTut(1); } else setTut(-1);
    if (G.map.modId) toast(T('mod.' + G.map.modId), 3.5);
  }
  for (const b of document.querySelectorAll('#tabs button')) b.onclick = () => { menuTab = b.dataset.tab; store.set('valp_defense_tab', menuTab); paintMenu(); };
  L.onChange(() => { lastHud = ''; if ($('menu').hidden === false) paintMenu(); if (G.map) { paintCards(); paintHud(); } });
  addEventListener('resize', () => { if (G.map) layout(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && G.map && (G.state === 'wave' || G.state === 'build') && !G.paused) $('pauseBtn').click(); });

  // ---------- main loop ----------
  let lastT = performance.now();
  function frame(now) {
    const real = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    if (G.map) {
      if (!G.paused && (G.state === 'wave' || G.state === 'build')) {
        let left = real * G.speed;
        if (fx && fx.frozen && fx.frozen()) left = 0;
        while (left > 0) { const d = Math.min(1 / 60, left); step(d); left -= d; if (G.state === 'won' || G.state === 'lost') break; }
        paintHud();
      }
      if (fx) fx.update(real);
      if (G.banner) G.banner.t += real;
      if (G.baseHit > 0) G.baseHit = Math.max(0, G.baseHit - real);
      if (G.bad) G.bad.t -= real;
      draw();
    }
    requestAnimationFrame(frame);
  }

  showMenu();
  requestAnimationFrame(frame);

  // ---------- test hook: a simple bot plays whole games without drawing ----------
  if (TEST) {
    window.__def = () => G;
    window.__defMaps = MAPS;   // for balance tuning
    // key: 0-5 = story map, 'e0'..'e5' = endless on that map, 'week' = this week's challenge
    window.__defSim = (mi, runs = 3, plan = 'mixed', maxWave = 200) => {
      const out = [];
      const savedG = G;
      for (let r = 0; r < runs; r++) {
        newGame(mi, { sim: true, portrait: false });
        // tile scores: how much road is in range of each free tile
        const samples = [];
        for (const ln of G.lines) for (let d = 0; d < ln.total; d += 0.25) samples.push(posAt(ln, d));
        const cover = (x, y, R) => samples.filter(p => dist(x + 0.5, y + 0.5, p.x, p.y) <= R).length;
        const order = (plan === 'rabbit' ? ['rabbit'] : ['rabbit', 'fruckee', 'rabbit', 'bomb', 'coin', 'snipe', 'flame', 'bomb', 'rabbit', 'snipe', 'flame', 'bomb']).filter(id => G.order.includes(id));
        let k = r;   // different runs start at a different spot in the list
        const think = () => {
          for (let guard = 0; guard < 30; guard++) {
            const want = order[k % order.length];
            const upg = G.towers.filter(t => t.lv < 2).sort((a, b) => TOWERS[a.type].up[a.lv] - TOWERS[b.type].up[b.lv])[0];
            if (G.towers.length >= 6 + G.wave * 0.6 && upg && G.gold >= TOWERS[upg.type].up[upg.lv]) { upgrade(upg); continue; }
            if (G.gold < TOWERS[want].cost) break;
            let best = null, bs = -1;
            for (let y = 0; y < G.rows; y++) for (let x = 0; x < G.cols; x++) if (canBuild(x, y)) { const c = cover(x, y, TOWERS[want].lv[0].range) + Math.random(); if (c > bs) { bs = c; best = { x, y }; } }
            if (!best) break;
            build(want, best.x, best.y); k++;
          }
        };
        let guard = 0;
        while (G.state !== 'won' && G.state !== 'lost' && G.wave <= maxWave && guard++ < 2000000) {
          if (G.state === 'build') { think(); startWave(); }
          step(1 / 30);
          if (guard % 30 === 0) think();
        }
        out.push({ won: G.state === 'won', wave: G.wave, lives: G.lives, towers: G.towers.length, gold: G.gold, kills: G.kills });
      }
      G = savedG;
      return out;
    };
  }
})();
