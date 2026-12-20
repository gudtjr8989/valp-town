// VALP Town - fishing (v2, 2026-12-20)
//   1. look at the fish shadows in the water, hold to charge, let go to cast near one
//   2. tiny nibbles (don't tap!) ... then a big bite "!" -> tap fast (very fast = PERFECT hook)
//   3. the fight: HOLD to reel in. When the fish shows "!!" and runs, LET GO or the line snaps.
//      Don't leave the line slack too long either, or the hook slips out.
//   + 16 fish and 3 kinds of junk/treasure, rarity, day/night fish, a fish book (도감), 3 daily requests (오늘의 의뢰).
//   Catches of the 7 original fish go to the server leaderboard exactly like before (record_catch).
//   New fish are saved on the server only after supabase/fishing_v2.sql is run; until then they stay in the book on this device.
VALPLang.add({
  en: {
    'fs.back': '⬅ Back to town', 'fs.lb': '🏆 Ranking', 'fs.feedback': '💬 Feedback', 'fs.loading': 'Loading...', 'fs.close': 'Close',
    'fs.lbTitle': '🏆 Fishing Leaderboard', 'fs.tabBig': 'Biggest fish', 'fs.tabCount': 'Most fish',
    'fs.tabDerby': '🎣 Weekly derby', 'fs.derbyRule': 'Biggest single fish this week wins! Everyone can join, visitors too.',
    'fs.derbyEnds': 'Ends in {d}d {h}h (Monday 09:00 Korea)', 'fs.derbyEndsH': 'Ends in {h}h {m}m (Monday 09:00 Korea)',
    'fs.derbyMine': 'My best this week: {v}', 'fs.derbyNoMine': 'You have no derby fish yet this week.',
    'fs.derbyLast': '🏆 Last week\'s champion: {n} ({v})', 'fs.derbyMore': 'Full ranking',
    'fs.derbyOn': '🎣 Weekly derby is on! Biggest fish wins', 'fs.derbyRank': '🎣 Derby: #{r} this week!', 'fs.derbyNew': '🎣 New derby record! (not online yet)',
    'fs.derbyStat': '🎣 Derby <b>{v}</b>', 'fs.derbySoon': 'The online derby board opens soon. Your best is kept on this device.',
    'fs.stats': 'Caught: <b>{n}</b> · Best: <b>{best}</b>', 'fs.statsNA': 'Stats unavailable', 'fs.none': 'No fish caught yet. Be the first!',
    'fs.nFish': '{n} fish', 'fs.cantLoad': 'Could not load: {err}',
    'fs.early': 'Too early! The fish got scared.', 'fs.slow': 'Too slow... it stole the bait.', 'fs.slipped': 'The line was slack - the hook slipped out.',
    'fs.snap': 'SNAP! The line broke.', 'fs.ranOut': 'It ran too far and got away!',
    'fs.guestNote': 'Guest catch - only on this device', 'fs.notSaved': 'Not saved: {err}', 'fs.bookOnly': 'Saved in your fish book',
    'fs.caught': 'You caught a', 'fs.oops': 'Hmm...', 'fs.junk': 'Junk! The pond is a bit cleaner now.',
    'fs.best': '★ NEW PERSONAL BEST ★', 'fs.again': 'Tap to fish again', 'fs.newDex': '📖 NEW in your fish book!',
    'fs.cast': 'Aim at a fish shadow · hold, then let go to cast', 'fs.farther': 'Let go when the bar is right!',
    'fs.wait': 'Wait... small nibbles are fake!', 'fs.now': 'BITE! TAP NOW!',
    'fs.perfect': 'PERFECT hook!', 'fs.good': 'Hooked!',
    'fs.fightHint': 'HOLD = reel in · "!!" = LET GO', 'fs.runHint': 'IT RUNS! LET GO!', 'fs.slackHint': 'Slack line! Hold to reel!', 'fs.danger': 'Line is about to snap!',
    'fs.dist': '{m} m', 'fs.night': '🌙 Night', 'fs.day': '☀️ Day',
    'fs.dexBtn': '📖 Fish book', 'fs.dexTitle': '📖 Fish Book', 'fs.dexCount': 'Found {n} / {all}', 'fs.dexUnknown': '???',
    'fs.dexBest': 'Best {cm} cm · caught {n}', 'fs.dexJunk': 'Found {n}',
    'fs.where.near': 'near the dock', 'fs.where.mid': 'middle of the pond', 'fs.where.far': 'far away', 'fs.where.any': 'anywhere',
    'fs.when.night': 'night only', 'fs.when.dec': 'December only', 'fs.when.any': '',
    'fs.questBtn': '📜 Requests', 'fs.questTitle': "📜 Today's requests", 'fs.questReset': 'New requests every day at 0:00 UTC.',
    'fs.questDone': '🎖️ All of today\'s requests done!', 'fs.questOne': 'Request done: {q}',
    'fs.q.count': 'Catch {n} fish', 'fs.q.rare': 'Catch {n} fish that are Uncommon or rarer', 'fs.q.size': 'Catch a fish of {cm} cm or more',
    'fs.q.perfect': 'Get {n} PERFECT hooks', 'fs.q.species': 'Catch a {fish}', 'fs.q.junk': 'Clean the pond: fish out {n} junk',
    'fs.sound': 'Sound', 'fs.bottleTitle': 'A note in the bottle says:',
    'fs.fish.crucian': 'Crucian Carp', 'fs.fish.bluegill': 'Bluegill', 'fs.fish.perch': 'Perch', 'fs.fish.carp': 'Carp', 'fs.fish.trout': 'Trout',
    'fs.fish.puffer': 'Puffer', 'fs.fish.catfish': 'Catfish', 'fs.fish.eel': 'Eel', 'fs.fish.pike': 'Pike', 'fs.fish.salmon': 'Salmon',
    'fs.fish.golden_koi': 'Golden Koi', 'fs.fish.lantern_fish': 'Lantern Fish', 'fs.fish.santa_fish': 'Santa Fish', 'fs.fish.zombie_fish': 'Zombie Fish',
    'fs.fish.sturgeon': 'Sturgeon', 'fs.fish.dragon_koi': 'Dragon Koi', 'fs.fish.boot': 'Old Boot', 'fs.fish.can': 'Tin Can', 'fs.fish.bottle': 'Bottle Letter',
    'fs.rar.Common': 'Common', 'fs.rar.Uncommon': 'Uncommon', 'fs.rar.Rare': 'Rare', 'fs.rar.Very rare': 'Very rare', 'fs.rar.Legendary': 'LEGENDARY', 'fs.rar.Junk': 'Junk',
    'fs.bottle.0': 'Drink water and stretch! - the VALP pond', 'fs.bottle.1': 'Say hi to someone in town today.', 'fs.bottle.2': 'The dragon koi only shows up far away...',
    'fs.bottle.3': 'At night, look for little lights in the water.', 'fs.bottle.4': 'Big fish get tired if you keep the line tight.', 'fs.bottle.5': 'Thank you for being part of VALP!',
    'fs.bottle.6': 'If the bar is red, let go!', 'fs.bottle.7': 'Fruckee was here. Ribbit.'
  },
  ko: {
    'fs.back': '⬅ 마을로 돌아가기', 'fs.lb': '🏆 순위', 'fs.feedback': '💬 의견', 'fs.loading': '불러오는 중...', 'fs.close': '닫기',
    'fs.lbTitle': '🏆 낚시 순위표', 'fs.tabBig': '가장 큰 물고기', 'fs.tabCount': '가장 많이 잡은 사람',
    'fs.tabDerby': '🎣 주간 대회', 'fs.derbyRule': '이번 주에 가장 큰 물고기 한 마리를 잡은 사람이 우승! 방문자도 참가할 수 있어요.',
    'fs.derbyEnds': '{d}일 {h}시간 남음 (월요일 오전 9시 마감)', 'fs.derbyEndsH': '{h}시간 {m}분 남음 (월요일 오전 9시 마감)',
    'fs.derbyMine': '이번 주 내 최고: {v}', 'fs.derbyNoMine': '이번 주에는 아직 대회 기록이 없어요.',
    'fs.derbyLast': '🏆 지난주 우승: {n} ({v})', 'fs.derbyMore': '전체 순위',
    'fs.derbyOn': '🎣 주간 낚시 대회 중! 가장 큰 물고기가 우승', 'fs.derbyRank': '🎣 대회: 이번 주 {r}위!', 'fs.derbyNew': '🎣 대회 신기록! (온라인은 곧 열려요)',
    'fs.derbyStat': '🎣 대회 <b>{v}</b>', 'fs.derbySoon': '온라인 대회 순위표는 곧 열려요. 기록은 이 기기에 저장돼요.',
    'fs.stats': '잡은 수: <b>{n}</b> · 최고: <b>{best}</b>', 'fs.statsNA': '기록을 불러올 수 없어요', 'fs.none': '아직 잡은 물고기가 없어요. 첫 번째가 되어 보세요!',
    'fs.nFish': '{n}마리', 'fs.cantLoad': '불러오지 못했어요: {err}',
    'fs.early': '너무 빨라요! 물고기가 놀라서 도망갔어요.', 'fs.slow': '너무 늦었어요... 미끼만 먹고 갔어요.', 'fs.slipped': '줄이 너무 느슨해서 바늘이 빠졌어요.',
    'fs.snap': '툭! 줄이 끊어졌어요.', 'fs.ranOut': '너무 멀리 도망가 버렸어요!',
    'fs.guestNote': '손님 기록 - 이 기기에만 저장', 'fs.notSaved': '저장 안 됨: {err}', 'fs.bookOnly': '도감에 저장했어요',
    'fs.caught': '잡았어요!', 'fs.oops': '음...', 'fs.junk': '쓰레기예요! 연못이 조금 깨끗해졌어요.',
    'fs.best': '★ 개인 최고 기록 ★', 'fs.again': '눌러서 다시 낚시하기', 'fs.newDex': '📖 도감에 새로 등록!',
    'fs.cast': '물고기 그림자를 노려요 · 누르고 있다가 떼면 던져요', 'fs.farther': '막대가 알맞을 때 손을 떼요!',
    'fs.wait': '기다려요... 톡톡은 가짜 입질!', 'fs.now': '입질! 지금 눌러요!',
    'fs.perfect': 'PERFECT 챔질!', 'fs.good': '걸렸다!',
    'fs.fightHint': '누르기 = 감기 · "!!" 뜨면 손 떼기', 'fs.runHint': '도망간다! 손 떼요!', 'fs.slackHint': '줄이 느슨해요! 눌러서 감아요!', 'fs.danger': '줄이 끊어지려 해요!',
    'fs.dist': '{m}m', 'fs.night': '🌙 밤', 'fs.day': '☀️ 낮',
    'fs.dexBtn': '📖 도감', 'fs.dexTitle': '📖 물고기 도감', 'fs.dexCount': '{n} / {all} 발견',
    'fs.dexUnknown': '???', 'fs.dexBest': '최고 {cm}cm · {n}마리', 'fs.dexJunk': '{n}개 발견',
    'fs.where.near': '선착장 가까이', 'fs.where.mid': '연못 가운데', 'fs.where.far': '아주 멀리', 'fs.where.any': '어디서나',
    'fs.when.night': '밤에만', 'fs.when.dec': '12월에만', 'fs.when.any': '',
    'fs.questBtn': '📜 의뢰', 'fs.questTitle': '📜 오늘의 의뢰', 'fs.questReset': '매일 오전 9시(한국)에 새 의뢰가 나와요.',
    'fs.questDone': '🎖️ 오늘의 의뢰를 모두 끝냈어요!', 'fs.questOne': '의뢰 완료: {q}',
    'fs.q.count': '물고기 {n}마리 잡기', 'fs.q.rare': '조금 귀함 이상 물고기 {n}마리 잡기', 'fs.q.size': '{cm}cm 넘는 물고기 잡기',
    'fs.q.perfect': 'PERFECT 챔질 {n}번', 'fs.q.species': '{fish} 잡기', 'fs.q.junk': '연못 청소: 쓰레기 {n}개 건지기',
    'fs.sound': '소리', 'fs.bottleTitle': '병 속 쪽지에 적힌 말:',
    'fs.fish.crucian': '붕어', 'fs.fish.bluegill': '블루길', 'fs.fish.perch': '농어', 'fs.fish.carp': '잉어', 'fs.fish.trout': '송어',
    'fs.fish.puffer': '복어', 'fs.fish.catfish': '메기', 'fs.fish.eel': '뱀장어', 'fs.fish.pike': '강꼬치고기', 'fs.fish.salmon': '연어',
    'fs.fish.golden_koi': '황금 비단잉어', 'fs.fish.lantern_fish': '초롱 물고기', 'fs.fish.santa_fish': '산타 물고기', 'fs.fish.zombie_fish': '좀비 물고기',
    'fs.fish.sturgeon': '철갑상어', 'fs.fish.dragon_koi': '용 비단잉어', 'fs.fish.boot': '낡은 장화', 'fs.fish.can': '깡통', 'fs.fish.bottle': '유리병 편지',
    'fs.rar.Common': '흔함', 'fs.rar.Uncommon': '조금 귀함', 'fs.rar.Rare': '귀함', 'fs.rar.Very rare': '아주 귀함', 'fs.rar.Legendary': '전설', 'fs.rar.Junk': '쓰레기',
    'fs.bottle.0': '물 마시고 기지개 켜요! - 발프 연못', 'fs.bottle.1': '오늘 마을에서 누군가에게 인사해 보세요.', 'fs.bottle.2': '용 비단잉어는 아주 먼 곳에만 나타난대요...',
    'fs.bottle.3': '밤에는 물속의 작은 불빛을 찾아보세요.', 'fs.bottle.4': '줄을 팽팽하게 유지하면 큰 물고기도 지쳐요.', 'fs.bottle.5': '발프와 함께해 줘서 고마워요!',
    'fs.bottle.6': '막대가 빨개지면 손을 떼요!', 'fs.bottle.7': '프럭키 다녀감. 개굴.'
  }
});
VALPLang.add({
  vi: {
    'fs.back': '⬅ Về thị trấn', 'fs.lb': '🏆 Xếp hạng', 'fs.feedback': '💬 Góp ý', 'fs.loading': 'Đang tải...', 'fs.close': 'Đóng',
    'fs.lbTitle': '🏆 Bảng xếp hạng câu cá', 'fs.tabBig': 'Cá to nhất', 'fs.tabCount': 'Nhiều cá nhất',
    'fs.tabDerby': '🎣 Giải câu cá tuần', 'fs.derbyRule': 'Ai câu được con cá to nhất tuần này sẽ thắng! Ai cũng chơi được, cả khách.',
    'fs.derbyEnds': 'Còn {d} ngày {h} giờ (9:00 thứ Hai, giờ Hàn)', 'fs.derbyEndsH': 'Còn {h} giờ {m} phút (9:00 thứ Hai, giờ Hàn)',
    'fs.derbyMine': 'Kỷ lục tuần này của bạn: {v}', 'fs.derbyNoMine': 'Tuần này bạn chưa có cá dự giải.',
    'fs.derbyLast': '🏆 Vô địch tuần trước: {n} ({v})', 'fs.derbyMore': 'Xem toàn bộ',
    'fs.derbyOn': '🎣 Giải câu cá tuần đang diễn ra! Cá to nhất thắng', 'fs.derbyRank': '🎣 Giải: hạng {r} tuần này!', 'fs.derbyNew': '🎣 Kỷ lục giải mới! (chưa lên mạng)',
    'fs.derbyStat': '🎣 Giải <b>{v}</b>', 'fs.derbySoon': 'Bảng giải trực tuyến sắp mở. Kỷ lục được lưu trên máy này.',
    'fs.stats': 'Đã câu: <b>{n}</b> · Kỷ lục: <b>{best}</b>', 'fs.statsNA': 'Không tải được số liệu', 'fs.none': 'Chưa ai câu được cá. Hãy là người đầu tiên!',
    'fs.nFish': '{n} con', 'fs.cantLoad': 'Không tải được: {err}',
    'fs.early': 'Sớm quá! Cá sợ chạy mất rồi.', 'fs.slow': 'Chậm quá... cá ăn mất mồi.', 'fs.slipped': 'Dây chùng quá - lưỡi câu tuột mất.',
    'fs.snap': 'PHỰT! Đứt dây rồi.', 'fs.ranOut': 'Cá chạy xa quá và thoát mất!',
    'fs.guestNote': 'Cá của khách - chỉ lưu trên máy này', 'fs.notSaved': 'Chưa lưu: {err}', 'fs.bookOnly': 'Đã lưu vào sổ cá',
    'fs.caught': 'Bạn câu được', 'fs.oops': 'Hừm...', 'fs.junk': 'Rác! Ao sạch hơn một chút rồi.',
    'fs.best': '★ KỶ LỤC MỚI ★', 'fs.again': 'Chạm để câu tiếp', 'fs.newDex': '📖 Loài MỚI trong sổ cá!',
    'fs.cast': 'Nhắm bóng cá · giữ rồi thả để quăng', 'fs.farther': 'Thả tay khi thanh vừa đẹp!',
    'fs.wait': 'Chờ đã... rỉa nhẹ là giả!', 'fs.now': 'CẮN CÂU! CHẠM NGAY!',
    'fs.perfect': 'Giật câu HOÀN HẢO!', 'fs.good': 'Dính rồi!',
    'fs.fightHint': 'GIỮ = cuốn dây · "!!" = THẢ TAY', 'fs.runHint': 'CÁ CHẠY! THẢ TAY!', 'fs.slackHint': 'Dây chùng! Giữ để cuốn!', 'fs.danger': 'Dây sắp đứt!',
    'fs.dist': '{m} m', 'fs.night': '🌙 Đêm', 'fs.day': '☀️ Ngày',
    'fs.dexBtn': '📖 Sổ cá', 'fs.dexTitle': '📖 Sổ Cá', 'fs.dexCount': 'Đã thấy {n} / {all}', 'fs.dexUnknown': '???',
    'fs.dexBest': 'Lớn nhất {cm} cm · câu {n}', 'fs.dexJunk': 'Đã nhặt {n}',
    'fs.where.near': 'gần bến', 'fs.where.mid': 'giữa ao', 'fs.where.far': 'thật xa', 'fs.where.any': 'mọi nơi',
    'fs.when.night': 'chỉ ban đêm', 'fs.when.dec': 'chỉ tháng 12', 'fs.when.any': '',
    'fs.questBtn': '📜 Nhờ vả', 'fs.questTitle': '📜 Nhờ vả hôm nay', 'fs.questReset': 'Nhờ vả mới mỗi ngày lúc 0:00 UTC.',
    'fs.questDone': '🎖️ Xong hết nhờ vả hôm nay!', 'fs.questOne': 'Xong nhờ vả: {q}',
    'fs.q.count': 'Câu {n} con cá', 'fs.q.rare': 'Câu {n} con cá Hơi hiếm trở lên', 'fs.q.size': 'Câu cá từ {cm} cm trở lên',
    'fs.q.perfect': 'Giật câu HOÀN HẢO {n} lần', 'fs.q.species': 'Câu một con {fish}', 'fs.q.junk': 'Dọn ao: vớt {n} món rác',
    'fs.sound': 'Âm thanh', 'fs.bottleTitle': 'Mẩu giấy trong chai viết:',
    'fs.fish.crucian': 'Cá diếc', 'fs.fish.bluegill': 'Cá thái dương', 'fs.fish.perch': 'Cá rô', 'fs.fish.carp': 'Cá chép', 'fs.fish.trout': 'Cá hồi suối',
    'fs.fish.puffer': 'Cá nóc', 'fs.fish.catfish': 'Cá trê', 'fs.fish.eel': 'Lươn', 'fs.fish.pike': 'Cá chó', 'fs.fish.salmon': 'Cá hồi',
    'fs.fish.golden_koi': 'Cá koi vàng', 'fs.fish.lantern_fish': 'Cá đèn lồng', 'fs.fish.santa_fish': 'Cá ông già Noel', 'fs.fish.zombie_fish': 'Cá thây ma',
    'fs.fish.sturgeon': 'Cá tầm', 'fs.fish.dragon_koi': 'Cá koi rồng', 'fs.fish.boot': 'Ủng cũ', 'fs.fish.can': 'Lon thiếc', 'fs.fish.bottle': 'Thư trong chai',
    'fs.rar.Common': 'Thường', 'fs.rar.Uncommon': 'Hơi hiếm', 'fs.rar.Rare': 'Hiếm', 'fs.rar.Very rare': 'Rất hiếm', 'fs.rar.Legendary': 'HUYỀN THOẠI', 'fs.rar.Junk': 'Rác',
    'fs.bottle.0': 'Uống nước và vươn vai nào! - ao VALP', 'fs.bottle.1': 'Hôm nay hãy chào một ai đó trong thị trấn.', 'fs.bottle.2': 'Cá koi rồng chỉ hiện ra ở thật xa...',
    'fs.bottle.3': 'Ban đêm, hãy tìm những đốm sáng nhỏ dưới nước.', 'fs.bottle.4': 'Giữ dây căng thì cá to cũng sẽ mệt.', 'fs.bottle.5': 'Cảm ơn bạn đã là một phần của VALP!',
    'fs.bottle.6': 'Thanh chuyển đỏ thì thả tay!', 'fs.bottle.7': 'Fruckee đã ghé đây. Ộp ộp.'
  }
});
(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const fishName = id => tr('fs.fish.' + id);
  const { esc, rpc } = VALP;
  const $ = id => document.getElementById(id);
  const cv = $('game'), ctx = cv.getContext('2d');
  const W = 320, H = 180;                       // game size in "pixels" (scaled up to fit the screen)
  const HORIZON = 88;
  const fx = VALPFx.create();
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (!me) { location.replace('login.html'); return; }
  const isGuest = me.is_guest === true;          // guests play, but nothing goes to the server

  // ---------- fish ----------
  //  min/max: size in cm (the server checks it) · w: how common [near, mid, far] · f: fight strength 0..1 · jump: how often it leaps
  //  night: only at night (local clock) · dec: only in December · grid: which pixel shape · mul: stretch sideways
  //  srv: the server already knows this fish (fishing.sql); the others need fishing_v2.sql
  const RARS = ['Common', 'Uncommon', 'Rare', 'Very rare', 'Legendary'];
  const FISH = {
    crucian:      { rar: 'Common',    min: 10, max: 30,  w: [30, 16, 6],   f: 0.2,  jump: 0.1, srv: 1, c: ['#b7a25a', '#e8dca0', '#8a7a3a'] },
    bluegill:     { rar: 'Common',    min: 8,  max: 25,  w: [26, 14, 5],   f: 0.15, jump: 0.1, c: ['#4a7ab0', '#e8c870', '#2a4a78'], ear: '#1a2448' },
    perch:        { rar: 'Common',    min: 15, max: 40,  w: [18, 22, 10],  f: 0.3,  jump: 0.15, srv: 1, c: ['#7fae4a', '#e8e2a8', '#d8743a'], stripes: '#3e5a24' },
    carp:         { rar: 'Common',    min: 25, max: 70,  w: [12, 20, 14],  f: 0.42, jump: 0.1, srv: 1, c: ['#9a7a4a', '#e0c890', '#6a5030'] },
    trout:        { rar: 'Uncommon',  min: 25, max: 60,  w: [3, 11, 13],   f: 0.5,  jump: 0.45, srv: 1, c: ['#8aa0b8', '#f0d8e0', '#5a6e88'], spots: '#e86a8a' },
    puffer:       { rar: 'Uncommon',  min: 10, max: 40,  w: [3, 5, 5],     f: 0.35, jump: 0.05, grid: 'puffer', c: ['#e8c860', '#fff4c0', '#b89030'] },
    catfish:      { rar: 'Uncommon',  min: 40, max: 120, w: [2, 7, 10],    f: 0.6,  jump: 0.05, srv: 1, night2: 1, c: ['#5a5a6a', '#c8c0b0', '#3a3a48'], whiskers: '#1d1420' },
    eel:          { rar: 'Uncommon',  min: 30, max: 100, w: [0, 7, 10],    f: 0.6,  jump: 0.05, night: 1, grid: 'eel', c: ['#4a5a3a', '#b8b070', '#2a3a20'] },
    pike:         { rar: 'Rare',      min: 40, max: 130, w: [0, 4, 8],     f: 0.75, jump: 0.3, mul: 1.35, c: ['#6a8a4a', '#e0e8b0', '#4a6a30'], spots: '#d8e8a0' },
    salmon:       { rar: 'Rare',      min: 40, max: 110, w: [0, 3, 8],     f: 0.7,  jump: 0.75, mul: 1.15, c: ['#c0c8d0', '#f8a080', '#8890a0'], spots: '#404850' },
    golden_koi:   { rar: 'Rare',      min: 30, max: 80,  w: [1, 3, 5],     f: 0.6,  jump: 0.3, srv: 1, c: ['#ffc83a', '#fff2c0', '#e0902a'], spots: '#e8402a', glow: 'rgba(255,220,120,.35)' },
    lantern_fish: { rar: 'Rare',      min: 10, max: 35,  w: [0, 3, 7],     f: 0.5,  jump: 0.1, night: 1, c: ['#2a3a6a', '#8ab0ff', '#1a2448'], lamp: 1 },
    santa_fish:   { rar: 'Rare',      min: 20, max: 60,  w: [1.5, 2, 2],   f: 0.45, jump: 0.35, dec: 1, c: ['#d83a3a', '#ffffff', '#2a8a3a'], hat: 1 },
    zombie_fish:  { rar: 'Very rare', min: 50, max: 150, w: [0.2, 1, 2.5], f: 0.85, jump: 0.2, srv: 1, c: ['#6abf5a', '#c8e8a0', '#3a7a3a'], zombie: 1, glow: 'rgba(140,255,120,.25)' },
    sturgeon:     { rar: 'Very rare', min: 80, max: 250, w: [0, 0.3, 2],   f: 1.0,  jump: 0.1, mul: 1.5, c: ['#7a8088', '#d8d0c0', '#4a5058'], plates: '#d8d0c0' },
    dragon_koi:   { rar: 'Legendary', min: 60, max: 160, w: [0, 0.05, 0.6], f: 1.0, jump: 0.5, mul: 1.2, c: ['#e84a3a', '#ffe0a0', '#ffc83a'], spots: '#ffd23a', whiskers: '#ffd23a', glow: 'rgba(255,200,60,.45)' },
    boot:         { rar: 'Junk', junk: 1, w: [5, 4, 3],       f: 0.1, grid: 'boot' },
    can:          { rar: 'Junk', junk: 1, w: [5, 4, 3],       f: 0.1, grid: 'can' },
    bottle:       { rar: 'Junk', junk: 1, w: [1, 1.5, 2],     f: 0.1, grid: 'bottle' }
  };
  const IDS = Object.keys(FISH);
  const RAR_COLOR = { Common: '#ffffff', Uncommon: '#7ad37a', Rare: '#5ab0ff', 'Very rare': '#c77dff', Legendary: '#ffd23a', Junk: '#9aa0b0' };
  const rarIdx = id => RARS.indexOf(FISH[id].rar);
  const isNight = () => { const h = new Date().getHours(); return h >= 19 || h < 6; };
  const isDec = () => new Date().getMonth() === 11;
  const canAppear = id => { const f = FISH[id]; return (!f.night || isNight()) && (!f.dec || isDec()); };
  function zoneOf(x) { return x < 175 ? 0 : x < 245 ? 1 : 2; }       // 0 near, 1 mid, 2 far
  let testForce = null;                             // (?test=1 only) always this fish
  function pickSpecies(zone) {
    if (testForce) return testForce;
    let sum = 0; const ws = [];
    for (const id of IDS) {
      if (!canAppear(id)) continue;
      let w = FISH[id].w[zone]; if (FISH[id].night2 && isNight()) w *= 2;
      if (w > 0) { ws.push([id, w]); sum += w; }
    }
    let r = Math.random() * sum;
    for (const [id, w] of ws) { r -= w; if (r <= 0) return id; }
    return 'crucian';
  }
  function rollSize(f) {                            // big ones are rarer
    const r = Math.random();
    return Math.round((f.min + (f.max - f.min) * r * r) * 10) / 10;
  }

  // ---------- pixel art (code-drawn like before; every fish shares one body shape + its own marks) ----------
  const GRIDS = {
    fish: ['......FF........', '....BBBBBB...F..', '..BBBBBBBBBB.FF.', '.BBEBBBBBBBBBFFF', 'BBBBBBBBBBBBBFF.', '.bbbbbbbbbbbbFFF', '..bbbbbbbbbb.FF.', '....bbbbbb...F..', '......FF........'],
    eel: ['..................FF..', '.BBBBBBBBBBBBBBBBBBFFF', 'BBEBBBBBBBBBBBBBBBBBFF', 'bbbbbbbbbbbbbbbbbbbbF.', '.bbbbbbbbbbbbbbbbbbF..'],
    puffer: ['...S.S.S.S...', '..BBBBBBBB...', '.BBBBBBBBBB.F', 'SBEBBBBBBBBFF', 'BBBBBBBBBBBFF', 'SbbbbbbbbbbFF', '.bbbbbbbbbb.F', '..bbbbbbbb...', '...S.S.S.S...'],
    boot: ['...BBBB.....', '...BLLB.....', '...BBBB.....', '...BBBB.....', '...BBBB.....', '...BBBBB....', '...BBBBBBB..', '..BBBBBBBBB.', '..SSSSSSSSS.'],
    can: ['.SSSSSS.', 'SLLLLLLS', 'SRRRRRRS', 'SRWWWWRS', 'SRRRRRRS', 'SRWWWWRS', 'SRRRRRRS', 'SLLLLLLS', '.SSSSSS.'],
    bottle: ['.GGGGGGG....', 'GGPPPPPGG...', 'GPPPPPPPGGGC', 'GPPPPPPPGGGC', 'GGPPPPPGG...', '.GGGGGGG....']
  };
  function shapeOf(id) {
    const f = FISH[id], g = GRIDS[f.grid || 'fish'];
    let col;
    if (id === 'boot') col = { B: '#6a4a30', L: '#c8a070', S: '#3a2a1a' };
    else if (id === 'can') col = { S: '#9aa0a8', L: '#d0d4da', R: '#c83a3a', W: '#f0f0f0' };
    else if (id === 'bottle') col = { G: '#6ac0a0', P: '#f4ecd8', C: '#a87a4a' };
    else col = { B: f.c[0], b: f.c[1], F: f.c[2], S: f.c[2], E: '#14101a' };
    return { g, col, gw: g[0].length, gh: g.length, mul: f.mul || 1 };
  }
  // draw a fish centered at (cx, cy); s = pixel size; opt { flip, mono (one color = silhouette), noOutline }
  function drawFishC(g2, id, cx, cy, s, opt = {}) {
    const f = FISH[id], sh = shapeOf(id), sx = s * sh.mul;
    const ox = -sh.gw * sx / 2, oy = -sh.gh * s / 2;
    g2.save(); g2.translate(cx, cy); if (opt.flip) g2.scale(-1, 1);
    const px = (i, j, w, h, c) => { g2.fillStyle = c; g2.fillRect(ox + i * sx, oy + j * s, w * sx, h * s); };
    const put = (dx, dy, mono) => sh.g.forEach((row, j) => { for (let i = 0; i < row.length; i++) {
      const ch = row[i]; if (ch !== '.') px(i + dx, j + dy, 1, 1, mono || sh.col[ch] || '#f0f');
    } });
    if (f.glow && !opt.mono) { g2.fillStyle = f.glow; g2.beginPath(); g2.ellipse(0, 0, sh.gw * sx * 0.72, sh.gh * s * 0.85, 0, 0, Math.PI * 2); g2.fill(); }
    if (!opt.noOutline) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put(dx * 0.6 / sh.mul, dy * 0.6, opt.mono ? 'rgba(0,0,0,.35)' : '#1d1420');
    put(0, 0, opt.mono);
    if (!opt.mono && !f.junk) {
      const eyeI = f.grid === 'eel' ? 2 : f.grid === 'puffer' ? 2 : 3;
      px(eyeI, 3 - (f.grid === 'eel' ? 1 : 0), 0.5, 0.5, '#ffffff');
      if (f.stripes) for (const i of [5, 8, 11]) px(i, 2, 1, 3, f.stripes);
      if (f.spots) for (const [i, j] of [[6, 2], [9, 4], [11, 2], [7, 5]]) px(i, j, 1, 1, f.spots);
      if (f.ear) px(5, 3, 1.5, 1.5, f.ear);
      if (f.whiskers) { px(-2, 5, 3, 0.5, f.whiskers); px(-2, 6, 2, 0.5, f.whiskers); }
      if (f.plates) for (const i of [4, 6, 8, 10, 12]) px(i, 1, 1, 1, f.plates);
      if (id === 'sturgeon') px(-2, 4, 2, 1, f.c[0]);
      if (f.zombie) {
        for (const i of [7, 9, 11]) px(i, 3, 0.5, 3, '#efe8d0');
        px(6, 4, 6, 0.5, '#efe8d0'); px(2, 3, 1, 1, '#c03030'); px(4, 1, 0.5, 2, '#2a3a2a');
      }
      if (f.lamp) {
        px(3, -2, 0.5, 2, '#1a2448'); px(1, -3, 2, 1, '#1a2448');
        g2.fillStyle = 'rgba(255,240,120,.45)'; g2.beginPath(); g2.arc(ox + 1 * sx, oy - 2.5 * s, 2.2 * s, 0, Math.PI * 2); g2.fill();
        px(0.5, -3, 1, 1, '#fff27a');
      }
      if (f.hat) { px(3, -1, 5, 1, '#ffffff'); px(4, -2, 3, 1, '#d83a3a'); px(5, -3, 2, 1, '#d83a3a'); px(7, -4, 1, 1, '#ffffff'); }
    }
    g2.restore();
    return { w: sh.gw * sx, h: sh.gh * s };
  }

  // ---------- sound (tiny Web Audio beeps, no files) ----------
  let soundOn = ls('valp_fish_sound') !== '0', AC = null;
  function tone(freq, dur, type = 'sine', vol = 0.08, to = 0, delay = 0) {
    if (!soundOn) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t0); if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
      g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  const SND = {
    cast: () => tone(700, 0.18, 'sine', 0.05, 300),
    plop: () => { tone(420, 0.1, 'sine', 0.12, 140); },
    nibble: () => tone(950, 0.03, 'square', 0.03),
    bite: () => { tone(260, 0.16, 'triangle', 0.14, 90); tone(1200, 0.06, 'square', 0.04, 0, 0.02); },
    hook: p => { tone(p ? 880 : 660, 0.08, 'square', 0.06); if (p) tone(1320, 0.1, 'square', 0.05, 0, 0.07); },
    tick: () => tone(1500, 0.012, 'square', 0.02),
    warn: () => tone(520, 0.07, 'sawtooth', 0.04),
    splash: () => tone(300, 0.2, 'triangle', 0.08, 80),
    snap: () => { tone(220, 0.25, 'sawtooth', 0.1, 50); },
    fail: () => tone(330, 0.25, 'triangle', 0.06, 160),
    win: r => { const n = [523, 659, 784, 1047, 1319]; for (let i = 0; i < 3 + Math.min(2, r); i++) tone(n[i], 0.14, 'square', 0.05, 0, i * 0.09); },
    dex: () => { for (const [i, f] of [[0, 784], [1, 988], [2, 1175], [3, 1568]]) tone(f, 0.12, 'triangle', 0.06, 0, 0.45 + i * 0.08); }
  };
  const buzz = ms => { try { VALPTouch.buzz(ms); } catch (e) { /* ignore */ } };

  // ---------- fish book (도감) + daily requests, saved on this device ----------
  const DEX_KEY = 'valp_fish_dex', Q_KEY = 'valp_fish_quests';
  let dex = {};
  try { dex = JSON.parse(ls(DEX_KEY) || '{}') || {}; } catch (e) { dex = {}; }
  const dexFound = () => IDS.filter(id => dex[id]).length;
  function saveDex() {
    lsSet(DEX_KEY, JSON.stringify(dex));
    lsSet('valp_best_fishing', `📖 ${dexFound()}/${IDS.length}`);      // shown on the Arcade card
  }
  function addToDex(id, size) {
    const isNew = !dex[id];
    const d = dex[id] || (dex[id] = { n: 0, best: 0 });
    d.n++; if (size > d.best) d.best = size;
    saveDex();
    return isNew;
  }
  if (dexFound()) saveDex();

  // daily requests: same 3 for everyone on a day (seeded by the UTC date)
  const dayKey = () => new Date().toISOString().slice(0, 10);
  function seeded(seedStr) { let h = 2166136261; for (const c of seedStr) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function makeQuests(day) {
    const r = seeded('fish' + day);
    const pool = [
      { t: 'count', n: 4 + Math.floor(r() * 4) }, { t: 'rare', n: 1 + Math.floor(r() * 2) }, { t: 'size', cm: [40, 50, 60][Math.floor(r() * 3)] },
      { t: 'perfect', n: 2 + Math.floor(r() * 2) }, { t: 'species', id: ['crucian', 'bluegill', 'perch', 'carp', 'trout'][Math.floor(r() * 5)] }, { t: 'junk', n: 2 }
    ];
    const out = [];
    while (out.length < 3) { const q = pool.splice(Math.floor(r() * pool.length), 1)[0]; out.push({ ...q, p: 0 }); }
    return out;
  }
  let quests;
  function loadQuests() {
    let q = null; try { q = JSON.parse(ls(Q_KEY) || 'null'); } catch (e) { q = null; }
    if (!q || q.day !== dayKey()) q = { day: dayKey(), list: makeQuests(dayKey()), all: false };
    quests = q;
  }
  loadQuests();
  const qGoal = q => q.t === 'size' || q.t === 'species' ? 1 : q.n;
  const qText = q => tr('fs.q.' + q.t, { n: q.n, cm: q.cm, fish: q.id ? fishName(q.id) : '' });
  function questEvent(ev) {                         // ev { id, size, perfect }
    if (quests.day !== dayKey()) loadQuests();
    const f = ev.id ? FISH[ev.id] : null;
    for (const q of quests.list) {
      if (q.p >= qGoal(q)) continue;
      let hit = false;
      if (ev.perfect && q.t === 'perfect') hit = true;
      if (f && !f.junk) {
        if (q.t === 'count') hit = true;
        if (q.t === 'rare' && rarIdx(ev.id) >= 1) hit = true;
        if (q.t === 'size' && ev.size >= q.cm) hit = true;
        if (q.t === 'species' && q.id === ev.id) hit = true;
      }
      if (f && f.junk && q.t === 'junk') hit = true;
      if (hit) { q.p++; if (q.p >= qGoal(q)) { fx.text(W / 2, 58, '📜 ' + tr('fs.questOne', { q: qText(q) }), { color: '#ffd166', size: 8, life: 2.6, rise: 14 }); SND.dex(); } }
    }
    if (!quests.all && quests.list.every(q => q.p >= qGoal(q))) {
      quests.all = true;
      setTimeout(() => { fx.text(W / 2, 74, tr('fs.questDone'), { color: '#ffd23a', size: 10, life: 3, rise: 10 }); confetti(W / 2, 70); SND.win(4); }, 900);
    }
    lsSet(Q_KEY, JSON.stringify(quests));
    showStats();
  }

  // ---------- my character ----------
  const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  let myImg = await loadImg(`images/character/${me.character_id}_walk.png`), mySheet = !!myImg;
  if (!myImg && me.sprite_url) myImg = await loadImg(me.sprite_url);

  // ---------- weekly fishing derby (주간 낚시 대회) ----------
  // Biggest single fish of the week (Monday 00:00 UTC = 09:00 Korea, same as the treasure hunt). Uses the shared
  // score boards (js/scores.js, board 'fish_derby'): score = size in mm * 100 + fish number, so bigger fish rank higher.
  // Members and visitors both join. The best of this week is also kept on this device (valp_derby) so we only send
  // a catch when it beats it. Before scores.sql is run, the board says "opens soon" and the device record still works.
  const DERBY = 'fish_derby';
  const SC = window.VALPScores || null;
  const FISH_N = IDS.filter(id => !FISH[id].junk);                 // fish number = place in this list (never reorder!)
  if (SC) SC.fishName = n => FISH_N[n] ? fishName(FISH_N[n]) : '';
  const weekKey = (d = new Date()) => { const u = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); u.setUTCDate(u.getUTCDate() - (u.getUTCDay() + 6) % 7); return u.toISOString().slice(0, 10); };
  const weekEnd = () => Date.parse(weekKey() + 'T00:00:00Z') + 7 * 864e5;
  const derbyScore = (id, cm) => Math.round(cm * 10) * 100 + FISH_N.indexOf(id);
  const derbyFmt = v => { const id = FISH_N[v % 100]; return (id ? fishName(id) + ' ' : '') + (Math.floor(v / 100) / 10).toFixed(1) + ' cm'; };
  function derbyMine() {
    try { const d = JSON.parse(ls('valp_derby') || 'null'); return d && d.wk === weekKey() ? d.best : 0; } catch (e) { return 0; }
  }
  async function derbyCatch(id, cm) {
    const v = derbyScore(id, cm);
    if (v <= derbyMine()) return null;
    lsSet('valp_derby', JSON.stringify({ wk: weekKey(), best: v }));
    const r = SC ? await SC.submit(DERBY, v) : null;
    return r && !r.error && r.week ? tr('fs.derbyRank', { r: r.week }) : tr('fs.derbyNew');
  }
  async function loadDerby(body) {
    const left = Math.max(0, weekEnd() - Date.now()), dd = Math.floor(left / 864e5), hh = Math.floor(left % 864e5 / 36e5), mm = Math.floor(left % 36e5 / 6e4);
    const mine = derbyMine();
    let html = `<p class="derby-rule">${esc(tr('fs.derbyRule'))}</p><p class="hint">⏳ ${esc(dd ? tr('fs.derbyEnds', { d: dd, h: hh }) : tr('fs.derbyEndsH', { h: hh, m: mm }))}<br>` +
      `${esc(mine ? tr('fs.derbyMine', { v: derbyFmt(mine) }) : tr('fs.derbyNoMine'))}</p>`;
    body.innerHTML = html + `<p class="hint">${esc(tr('fs.loading'))}</p>`;
    const [rows, last] = SC ? await Promise.all([SC.top(DERBY, 'week'), SC.top(DERBY, 'lastweek', 1)]) : [null, null];
    if (lbTab !== 'derby') return;
    if (last && last[0]) html += `<p class="derby-champ">${esc(tr('fs.derbyLast', { n: last[0].name, v: derbyFmt(last[0].score) }))}</p>`;
    if (!rows) html += `<p class="hint">${esc(tr('fs.derbySoon'))}</p>`;
    else if (!rows.length) html += `<p class="hint">${esc(tr('fs.none'))}</p>`;
    else html += `<table class="lb">${rows.map(r => `<tr${r.mine ? ' class="me"' : ''}><td>${r.rank <= 3 ? ['🥇', '🥈', '🥉'][r.rank - 1] : r.rank}</td><td>${esc(r.name)}${r.is_guest ? ' 🧳' : ''}</td>` +
      `<td>${esc(FISH_N[r.score % 100] ? fishName(FISH_N[r.score % 100]) : '')}</td><td class="r">${(Math.floor(r.score / 100) / 10).toFixed(1)} cm</td></tr>`).join('')}</table>` +
      `<div class="btns" style="margin:8px 0 0"><button class="btn small" type="button" id="derbyMore">${esc(tr('fs.derbyMore'))}</button></div>`;
    body.innerHTML = html;
    const more = $('derbyMore'); if (more) more.onclick = () => SC.open(DERBY, 'week', { periods: ['week', 'lastweek', 'all'] });
  }

  // ---------- stats + leaderboard (server, unchanged) ----------
  let myBest = null, myTotal = 0, statsOk = true;
  function showStats() {
    const qDone = quests.list.filter(q => q.p >= qGoal(q)).length;
    const base = statsOk ? tr('fs.stats', { n: myTotal, best: myBest ? esc(FISH[myBest.fish] ? fishName(myBest.fish) : myBest.fish) + ' ' + (+myBest.size).toFixed(1) + ' cm' : '-' }) : esc(tr('fs.statsNA'));
    const dv = derbyMine();
    $('stats').innerHTML = `${base} · 📖 <b>${dexFound()}/${IDS.length}</b> · 📜 <b>${qDone}/3</b>` +
      (dv ? ' · ' + tr('fs.derbyStat', { v: esc(derbyFmt(dv)) }) : '') + ` · ${esc(tr(isNight() ? 'fs.night' : 'fs.day'))}`;
  }
  function applyStats(rows) {
    const r = rows && rows[0]; if (!r) return;
    myTotal = +r.total || 0;
    myBest = r.best_fish ? { fish: r.best_fish, size: +r.best_size } : null;
    statsOk = true; showStats();
  }
  showStats();
  if (!isGuest) try { applyStats(await rpc('my_fish_stats')); } catch (e) { statsOk = false; showStats(); console.warn(e); }

  let lbTab = 'derby';
  async function loadLeaderboard() {
    const body = $('lbBody');
    body.innerHTML = `<p class="hint">${esc(tr('fs.loading'))}</p>`;
    if (lbTab === 'derby') return loadDerby(body);
    try {
      const mine = n => n && n.toLowerCase() === me.game_name.toLowerCase() ? ' class="me"' : '';
      if (lbTab === 'big') {
        const rows = await rpc('fish_top_biggest');
        body.innerHTML = rows.length ? `<table class="lb">${rows.map((r, i) =>
          `<tr${mine(r.game_name)}><td>${i + 1}</td><td>${esc(r.game_name)}</td><td>${esc(FISH[r.fish] ? fishName(r.fish) : r.fish)}</td><td class="r">${(+r.size_cm).toFixed(1)} cm</td></tr>`).join('')}</table>`
          : `<p class="hint">${esc(tr('fs.none'))}</p>`;
      } else {
        const rows = await rpc('fish_top_count');
        body.innerHTML = rows.length ? `<table class="lb">${rows.map((r, i) =>
          `<tr${mine(r.game_name)}><td>${i + 1}</td><td>${esc(r.game_name)}</td><td class="r">${esc(tr('fs.nFish', { n: r.total }))}</td></tr>`).join('')}</table>`
          : `<p class="hint">${esc(tr('fs.none'))}</p>`;
      }
    } catch (e) { body.innerHTML = `<p class="hint">${esc(tr('fs.cantLoad', { err: e.message || e }))}</p>`; }
  }

  // ---------- fish book + requests windows ----------
  function whereText(id) {
    const w = FISH[id].w, best = w.indexOf(Math.max(...w));
    const spread = Math.min(...w) > 0 && Math.max(...w) / Math.min(...w) < 2;
    return tr('fs.where.' + (spread ? 'any' : ['near', 'mid', 'far'][best]));
  }
  function renderDex() {
    $('dexCount').textContent = tr('fs.dexCount', { n: dexFound(), all: IDS.length });
    const grid = $('dexGrid'); grid.innerHTML = '';
    for (const id of IDS) {
      const f = FISH[id], d = dex[id];
      const card = document.createElement('div'); card.className = 'dexc' + (d ? '' : ' unk');
      const c = document.createElement('canvas'); c.width = 96; c.height = 56;
      const g2 = c.getContext('2d'); g2.imageSmoothingEnabled = false;
      const sh = shapeOf(id), s = Math.min(70 / (sh.gw * sh.mul), 34 / sh.gh);
      drawFishC(g2, id, 48, 30, s, d ? {} : { mono: '#2a3048', noOutline: true });
      const when = f.night ? tr('fs.when.night') : f.dec ? tr('fs.when.dec') : '';
      card.innerHTML = `<div class="nm" style="color:${d ? RAR_COLOR[f.rar] : '#8890a8'}">${esc(d ? fishName(id) : tr('fs.dexUnknown'))}</div>`;
      card.insertBefore(c, card.firstChild);
      const info = document.createElement('div'); info.className = 'inf';
      info.innerHTML = `<span class="rr" style="color:${RAR_COLOR[f.rar]}">${esc(tr('fs.rar.' + f.rar))}</span><br>` +
        (d ? esc(f.junk ? tr('fs.dexJunk', { n: d.n }) : tr('fs.dexBest', { cm: d.best.toFixed(1), n: d.n }))
           : esc(whereText(id) + (when ? ' · ' + when : '')));
      card.appendChild(info);
      grid.appendChild(card);
    }
  }
  function renderQuests() {
    if (quests.day !== dayKey()) loadQuests();
    $('qList').innerHTML = quests.list.map(q => {
      const g = qGoal(q), done = q.p >= g;
      return `<div class="qrow${done ? ' done' : ''}"><span>${done ? '✅' : '⬜'} ${esc(qText(q))}</span><b>${Math.min(q.p, g)}/${g}</b></div>`;
    }).join('') + (quests.all ? `<p class="qall">${esc(tr('fs.questDone'))}</p>` : '');
  }
  const openOv = id => { $(id).hidden = false; };
  const anyOverlay = () => ['lb', 'dex', 'quest'].some(id => !$(id).hidden);
  VALPLang.onChange(() => { showStats(); if (!$('lb').hidden) loadLeaderboard(); if (!$('dex').hidden) renderDex(); if (!$('quest').hidden) renderQuests(); });
  $('lbBtn').onclick = () => { openOv('lb'); loadLeaderboard(); };
  $('dexBtn').onclick = () => { renderDex(); openOv('dex'); };
  $('questBtn').onclick = () => { renderQuests(); openOv('quest'); };
  for (const id of ['lb', 'dex', 'quest']) {
    $(id).addEventListener('click', e => { if (e.target.id === id || e.target.classList.contains('closeBtn')) $(id).hidden = true; });
  }
  document.querySelectorAll('#lb .tabs .btn').forEach(b => b.onclick = () => {
    lbTab = b.dataset.tab;
    document.querySelectorAll('#lb .tabs .btn').forEach(x => x.classList.toggle('on', x === b));
    loadLeaderboard();
  });
  const sndBtn = $('sndBtn');
  const showSnd = () => { sndBtn.textContent = soundOn ? '🔊' : '🔇'; sndBtn.title = tr('fs.sound'); };
  sndBtn.onclick = () => { soundOn = !soundOn; lsSet('valp_fish_sound', soundOn ? '1' : '0'); showSnd(); if (soundOn) SND.plop(); };
  showSnd();

  // ---------- fish shadows swimming in the pond ----------
  //  each shadow already knows which fish it is, so the player can aim at big or sparkling ones
  const shadows = [];
  function shadowSize(id) { const f = FISH[id]; if (f.junk) return 6; const m = f.max; return m <= 40 ? 7 : m <= 80 ? 10 : m <= 130 ? 13 : 17; }
  function spawnShadow(fromEdge) {
    const x = fromEdge ? (Math.random() < 0.5 ? 112 : 318) : rnd(118, 312);
    const id = pickSpecies(zoneOf(x));
    shadows.push({ id, x, y: rnd(100, 172), tx: rnd(118, 312), ty: rnd(100, 172), v: rnd(5, 10) * (FISH[id].junk ? 0 : 1),
      sz: shadowSize(id), face: 1, a: fromEdge ? 0 : 1, flee: 0, wig: Math.random() * 6, mode: 'swim' });
  }
  for (let i = 0; i < 6; i++) spawnShadow(false);
  function updateShadows(dt) {
    for (let i = shadows.length - 1; i >= 0; i--) {
      const s = shadows[i];
      s.wig += dt * (s.mode === 'come' ? 9 : 5);
      if (s.flee > 0) {                                     // scared away
        s.flee -= dt; s.x += s.face * 60 * dt; s.a = Math.max(0, s.a - dt * 1.5);
        if (s.a <= 0 || s.x < 100 || s.x > 330) shadows.splice(i, 1);
        continue;
      }
      s.a = Math.min(1, s.a + dt);
      if (s.mode === 'hooked') continue;
      let tx = s.tx, ty = s.ty, sp = s.v;
      if (s.mode === 'come' || s.mode === 'nibble') { tx = bob.tx + s.side * (s.sz * 0.55); ty = bob.ty + 6; sp = s.mode === 'come' ? 13 : 3; }
      const dx = tx - s.x, dy = ty - s.y, d = Math.hypot(dx, dy);
      if (d < 1.5) { if (s.mode === 'swim') { s.tx = clamp(s.x + rnd(-60, 60), 116, 314); s.ty = rnd(100, 172); } }
      else {
        const k = Math.min(d, sp * dt) / d; s.x += dx * k; s.y += dy * k;
        if (s.mode === 'come' || s.mode === 'nibble') s.face = -s.side; else if (Math.abs(dx) > 0.5) s.face = dx > 0 ? 1 : -1;
      }
    }
    while (shadows.filter(s => s.flee <= 0).length < 6) spawnShadow(true);
  }
  function drawShadow(s, night) {
    const f = FISH[s.id], a = s.a * (s.mode === 'hooked' ? 0 : 1);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a * 0.55; ctx.translate(s.x, s.y); ctx.scale(s.face, 1);
    ctx.fillStyle = night ? '#050a18' : '#0e2c4c';
    if (f.junk) { ctx.fillRect(-s.sz / 2, -2, s.sz, 4); ctx.restore(); return; }
    const L = s.sz, Hh = s.sz * 0.36 * (f.grid === 'eel' ? 0.55 : f.grid === 'puffer' ? 1.5 : 1);
    ctx.beginPath(); ctx.ellipse(0, 0, L / 2, Hh, 0, 0, Math.PI * 2); ctx.fill();
    const tw = Math.sin(s.wig) * Hh * 0.6;
    ctx.beginPath(); ctx.moveTo(-L / 2 + 1, 0); ctx.lineTo(-L / 2 - L * 0.28, -Hh * 0.9 + tw); ctx.lineTo(-L / 2 - L * 0.28, Hh * 0.9 + tw); ctx.fill();
    ctx.restore();
    // rare fish give themselves away with a twinkle (or a little lamp at night)
    if (rarIdx(s.id) >= 2 && Math.sin(t * 3 + s.wig) > 0.7) {
      ctx.fillStyle = f.rar === 'Legendary' ? '#ffd23a' : '#ffffff'; ctx.globalAlpha = a * 0.8;
      ctx.fillRect(s.x - 0.5, s.y - s.sz * 0.5 - 2, 1, 3); ctx.fillRect(s.x - 1.5, s.y - s.sz * 0.5 - 1, 3, 1);
      ctx.globalAlpha = 1;
    }
    if (f.lamp) { ctx.fillStyle = `rgba(255,240,120,${0.5 + 0.3 * Math.sin(t * 4)})`; ctx.fillRect(s.x + s.face * (s.sz / 2 + 1), s.y - 3, 1.5, 1.5); }
  }

  // ---------- game state ----------
  //  idle -> charge -> fly -> wait -> bite -> fight -> result   (or -> idle with a message)
  let st = 'idle', stT = 0, t = 0;
  let power = 0, castP = 0;
  let bob = { x: 0, y: 0, sx: 0, sy: 0, tx: 0, ty: 0, dip: 0 };
  let target = null, waitT = 0, nibblesLeft = 0, nextNib = 0;
  let fishId = null, size = 0, perfect = false;
  let fight = null, result = null, msg = '', msgT = 0, held = false, tickT = 0;
  let jumpAnim = null;
  const ROD_TIP = { x: 96, y: 62 };
  const setState = s => { st = s; stT = 0; };
  const say = (m, dur = 2.2) => { msg = m; msgT = dur; };
  if (ls('valp_derby_seen') !== weekKey()) { lsSet('valp_derby_seen', weekKey()); say(tr('fs.derbyOn'), 5); }     // once a week
  const lose = (m, snd = SND.fail) => { say(m); snd(); if (target) { target.mode = 'swim'; target.flee = 2; } target = null; setState('idle'); };

  function press() {
    if (anyOverlay()) return;
    held = true;
    if (st === 'idle') { setState('charge'); power = 0; }
    else if (st === 'wait') {
      if (target && target.mode === 'nibble') { buzz(30); lose(tr('fs.early')); }
    }
    else if (st === 'bite') hookFish();
    else if (st === 'result' && stT > 0.7) { result = null; setState('idle'); }
  }
  function release() {
    held = false;
    if (st === 'charge') {
      castP = power;
      bob.sx = ROD_TIP.x; bob.sy = ROD_TIP.y;
      bob.tx = 126 + castP * 180; bob.ty = 152 - castP * 46;
      SND.cast();
      setState('fly');
    }
  }
  function landBobber() {
    SND.plop(); fx.ring(bob.tx, bob.ty + 2, { color: 'rgba(255,255,255,.7)', r: 10, life: 0.5, width: 1 });
    fx.sparks(bob.tx, bob.ty, { n: 6, color: '#cfeaff', speed: 30, life: 0.35, gravity: 120, size: 1, up: 1 });
    target = null; waitT = 0;
    // shadows close to the bobber notice it; you scare ones you hit right on the head
    for (const s of shadows) {
      if (s.flee > 0) continue;
      const d = Math.hypot((s.x - bob.tx) / 1.2, s.y - bob.ty - 6);
      if (d < 5 && !FISH[s.id].junk) { s.flee = 2; s.face = s.x > bob.tx ? 1 : -1; }
    }
    const near = shadows.filter(s => s.flee <= 0 && s.mode === 'swim').map(s => ({ s, d: Math.hypot((s.x - bob.tx) / 1.3, s.y - bob.ty - 6) })).filter(o => o.d < 42).sort((a, b) => a.d - b.d);
    if (near.length) { target = near[0].s; waitT = rnd(0.4, 1.4) + near[0].d / 30; }
    else waitT = rnd(2.5, 4.5);                         // nobody near: someone wanders over (picked by distance zone)
    setState('wait');
  }
  function beginApproach() {
    if (!target) {                                       // a new fish swims in from the side
      spawnShadow(true); target = shadows[shadows.length - 1];
      target.id = pickSpecies(zoneOf(bob.tx)); target.sz = shadowSize(target.id);
      target.x = bob.tx + (Math.random() < 0.5 ? -50 : 50); target.y = bob.ty + rnd(-10, 14); target.a = 0.4;
    }
    target.mode = 'come'; target.side = target.x < bob.tx ? -1 : 1;
    const r = rarIdx(target.id);
    nibblesLeft = Math.floor(rnd(0, 3)) + (r >= 2 ? 1 : 0);
    nextNib = rnd(0.5, 1.0);
  }
  function hookFish() {
    const reactT = stT;
    perfect = reactT < 0.28;
    fishId = target.id;
    const f = FISH[fishId];
    size = f.junk ? 0 : rollSize(f);
    const big = f.junk ? 0 : (size - f.min) / (f.max - f.min);
    const force = f.f * (0.85 + 0.3 * big);
    fight = { dist: 1, ten: perfect ? 0.15 : 0.3, sta: perfect ? 0.8 : 1, force, phase: 'calm', pT: rnd(1.0, 1.8), slack: 0, hold0: 0 };
    target.mode = 'hooked';
    SND.hook(perfect); buzz(perfect ? [20, 30, 20] : 25);
    fx.text(bob.tx, bob.ty - 16, tr(perfect ? 'fs.perfect' : 'fs.good'), { color: perfect ? '#ffd23a' : '#ffffff', size: perfect ? 10 : 8, life: 1, rise: 12 });
    if (perfect) { fx.burst(bob.tx, bob.ty, 'small', '#ffd23a'); questEvent({ perfect: true }); }
    fx.shake(2, 0.2);
    setState('fight');
  }
  const fishPos = () => {
    const x = 104 + (bob.tx - 104) * fight.dist, y = 96 + (bob.ty - 96) * fight.dist;
    return { x, y };
  };
  async function landFish() {
    const f = FISH[fishId];
    const isNew = addToDex(fishId, size);
    result = { id: fishId, size, best: false, note: '', isNew, bottle: fishId === 'bottle' ? Math.floor(Math.random() * 8) : -1 };
    const gone = shadows.indexOf(target); if (gone >= 0) shadows.splice(gone, 1);      // it's in the bucket now
    target = null;
    setState('result');
    const p = fishPos();
    fx.sparks(p.x, p.y, { n: 14, color: '#cfeaff', speed: 50, life: 0.5, gravity: 140, size: 1.2, up: 1 });
    SND.splash();
    if (!f.junk) { SND.win(rarIdx(fishId)); if (rarIdx(fishId) >= 2) { confetti(W / 2, 60); fx.flash('#fff', 0.15, 0.35); } }
    if (isNew) SND.dex();
    buzz(f.junk ? 15 : [30, 40, 60]);
    questEvent({ id: fishId, size });
    if (f.junk) return;
    const caughtId = fishId, caughtSize = size, res = result;
    derbyCatch(caughtId, caughtSize).then(m => { if (m) { res.derby = m; showStats(); } }).catch(e => console.warn('derby', e));
    if (isGuest) {                                       // count it for this visit only
      myTotal++;
      if (!myBest || size > myBest.size) { result.best = true; myBest = { fish: fishId, size }; }
      result.note = tr('fs.guestNote');
      showStats();
      return;
    }
    try {
      const prevBest = myBest ? myBest.size : 0;
      applyStats(await rpc('record_catch', { p_fish: fishId, p_size: size }));
      if (size > prevBest) result.best = true;
    } catch (e) {
      const m = String(e.message || e);
      result.note = /Unknown fish/i.test(m) ? tr('fs.bookOnly') : tr('fs.notSaved', { err: m });
    }
  }
  function confetti(x, y) {
    fx.sparks(x, y, { n: 30, colors: ['#ffd23a', '#ff6b8a', '#7ad37a', '#5ab0ff', '#c77dff'], speed: 90, life: 1.2, gravity: 120, size: 1.6, up: 1 });
  }

  // input: mouse / touch on the game, Space or Enter on the keyboard
  cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); press(); });
  cv.addEventListener('pointerup', release);
  cv.addEventListener('pointercancel', release);
  addEventListener('keydown', e => {
    if (anyOverlay()) { if (e.key === 'Escape') for (const id of ['lb', 'dex', 'quest']) $(id).hidden = true; return; }
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); }
  });
  addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') release(); });
  addEventListener('blur', () => { if (held) release(); });

  // ---------- update ----------
  function update(dt) {
    t += dt; stT += dt; if (msgT > 0) msgT -= dt;
    updateShadows(dt);
    bob.dip = Math.max(0, bob.dip - dt * 12);
    if (jumpAnim) { jumpAnim.t += dt; if (jumpAnim.t > jumpAnim.dur) { const j = jumpAnim; jumpAnim = null; fx.sparks(j.x, j.y, { n: 10, color: '#cfeaff', speed: 45, life: 0.45, gravity: 140, size: 1.2, up: 1 }); SND.splash(); } }
    if (st === 'charge') power = 0.5 - 0.5 * Math.cos(stT * 2.4);
    else if (st === 'fly') {
      const k = Math.min(1, stT / 0.7);
      bob.x = bob.sx + (bob.tx - bob.sx) * k;
      bob.y = bob.sy + (bob.ty - bob.sy) * k - Math.sin(k * Math.PI) * 50;
      if (k >= 1) landBobber();
    }
    else if (st === 'wait') {
      if (!target || target.mode === 'swim') {
        if (target && target.flee > 0) target = null;
        if (stT >= waitT) beginApproach();
      } else if (target.mode === 'come') {
        if (Math.hypot(target.x - (bob.tx + target.side * target.sz * 0.55), target.y - bob.ty - 6) < 2) { target.mode = 'nibble'; stT = 0; }
      } else if (target.mode === 'nibble') {
        nextNib -= dt;
        if (nextNib <= 0) {
          if (nibblesLeft > 0) { nibblesLeft--; bob.dip = 2; SND.nibble(); buzz(8); nextNib = rnd(0.45, 1.1); fx.ring(bob.tx, bob.ty + 2, { color: 'rgba(255,255,255,.5)', r: 5, life: 0.3, width: 0.8 }); }
          else { setState('bite'); bob.dip = 4; SND.bite(); buzz([40, 30, 40]); fx.shake(1.5, 0.2); fx.sparks(bob.tx, bob.ty, { n: 8, color: '#cfeaff', speed: 35, life: 0.35, gravity: 120, size: 1, up: 1 }); }
        }
      }
    }
    else if (st === 'bite') {
      bob.dip = 4;
      const win = rarIdx(target.id) >= 3 ? 0.7 : rarIdx(target.id) >= 2 ? 0.85 : 1.0;
      if (stT > win) lose(tr('fs.slow'));
    }
    else if (st === 'fight') updateFight(dt);
  }
  function updateFight(dt) {
    const F = fight, f = FISH[fishId];
    F.pT -= dt;
    // the fish's mood: calm (pulls a little) -> warn ("!!", 0.45 s) -> run (pulls hard) -> calm ...
    if (F.pT <= 0) {
      if (F.phase === 'calm' && !f.junk) {
        // very rare fish sometimes run with no warning at all (watch the tension bar!)
        const sneaky = Math.random() < [0, 0, 0.1, 0.3, 0.35][rarIdx(fishId)];
        F.phase = 'warn'; F.pT = sneaky ? 0.001 : 0.5 - Math.min(0.15, F.force * 0.15);
        if (!sneaky) { SND.warn(); buzz(20); }
      } else if (F.phase === 'warn') {
        F.phase = 'run'; F.pT = rnd(0.6, 1.2) * (0.6 + 0.6 * F.force) * (0.55 + 0.45 * F.sta);
        fx.shake(1.5 + F.force * 2, 0.3);
        if (Math.random() < f.jump) { const p = fishPos(); jumpAnim = { x: p.x, y: p.y, t: 0, dur: 0.7 }; SND.splash(); }
      } else { F.phase = 'calm'; F.pT = rnd(1.0, 2.4) / (0.6 + F.force * 0.8); }
    }
    if (held) {
      F.slack = 0;
      if (F.phase === 'run') F.ten += (0.75 + F.force * 0.8) * dt;
      else { const goal = 0.32 + F.force * 0.3 + (F.phase === 'warn' ? 0.08 : 0); F.ten += (goal - F.ten) * Math.min(1, dt * 2.5); }
      if (F.phase !== 'run') F.dist -= (0.17 + (perfect ? 0.02 : 0) - F.force * 0.05) * dt * (f.junk ? 0.7 : 1);
      else F.dist += 0.03 * dt;
      F.sta = Math.max(0, F.sta - 0.1 * dt);
      tickT -= dt; if (tickT <= 0) { SND.tick(); tickT = 0.08; }
    } else {
      F.ten = Math.max(0, F.ten - 1.3 * dt);
      if (F.phase === 'run') F.dist += (0.07 + F.force * 0.1) * (0.35 + 0.65 * F.sta) * dt;
      else F.slack += dt;
    }
    if (F.ten >= 1) { buzz([60, 40, 80]); fx.shake(4, 0.35); fx.flash('#ff4a4a', 0.15, 0.3); lose(tr('fs.snap'), SND.snap); return; }
    if (F.dist >= 1.22) { lose(tr('fs.ranOut')); return; }
    if (F.slack > 1.7 && !f.junk) { lose(tr('fs.slipped')); return; }
    if (F.dist <= 0) landFish();
  }

  // ---------- draw ----------
  let S = 1;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    S = Math.min(innerWidth / W, (innerHeight - 50) / H);
    cv.style.width = Math.round(W * S) + 'px'; cv.style.height = Math.round(H * S) + 'px';
    cv.width = Math.round(W * S * dpr); cv.height = Math.round(H * S * dpr);
    ctx.imageSmoothingEnabled = false;
  }
  addEventListener('resize', resize); resize();
  VALPTouch.preferLandscape();
  VALPTouch.exitButton({ gear: false });

  function text(s, x, y, size, color, align = 'center', outline = true) {
    ctx.font = `bold ${size}px Galmuri11, Trebuchet MS, sans-serif`;
    ctx.textAlign = align; ctx.textBaseline = 'middle';
    if (outline) { ctx.lineWidth = 3; ctx.strokeStyle = '#1d2340'; ctx.strokeText(s, x, y); }
    ctx.fillStyle = color; ctx.fillText(s, x, y);
  }

  function drawScene(night) {
    const g = ctx.createLinearGradient(0, 0, 0, HORIZON);
    if (night) { g.addColorStop(0, '#0b1230'); g.addColorStop(1, '#2a3a6a'); } else { g.addColorStop(0, '#7cc4f2'); g.addColorStop(1, '#d4efff'); }
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, HORIZON);
    if (night) {
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 26; i++) { const x = (i * 97) % W, y = (i * 53) % 62; if (Math.sin(t * 2 + i) > -0.6) ctx.fillRect(x, y, 1, 1); }
      ctx.fillStyle = '#f4f0d0'; ctx.beginPath(); ctx.arc(266, 24, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0b1230'; ctx.beginPath(); ctx.arc(270, 21, 8, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.arc(268, 26, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      for (const [cx, cy] of [[60, 22], [170, 14], [230, 40]]) {
        const x = ((cx + t * 4) % (W + 60)) - 30;
        ctx.fillRect(x, cy, 26, 6); ctx.fillRect(x + 5, cy - 4, 14, 4);
      }
    }
    // far shore
    ctx.fillStyle = night ? '#1e3a2a' : '#4f8a46'; ctx.fillRect(0, 74, W, 14);
    ctx.fillStyle = night ? '#152a20' : '#3c6e38';
    for (let x = 0; x < W; x += 12) { const h = 8 + ((x * 37) % 9); ctx.fillRect(x, 74 - h, 10, h); ctx.fillRect(x + 3, 74 - h - 3, 4, 3); }
    // water (lighter near the top so the shadows show)
    const w = ctx.createLinearGradient(0, HORIZON, 0, H);
    if (night) { w.addColorStop(0, '#24406a'); w.addColorStop(1, '#0e1e3a'); } else { w.addColorStop(0, '#5aaee0'); w.addColorStop(1, '#2a6aa8'); }
    ctx.fillStyle = w; ctx.fillRect(0, HORIZON, W, H - HORIZON);
    if (night) { ctx.fillStyle = 'rgba(244,240,208,.18)'; for (let i = 0; i < 6; i++) ctx.fillRect(256 + Math.sin(t * 2 + i) * 3, 92 + i * 6, 20 - i * 2, 1); }
    ctx.fillStyle = 'rgba(255,255,255,.3)';
    for (let i = 0; i < 18; i++) {
      const y = 94 + (i * 47) % 84, x = ((i * 83) + t * (6 + i % 4)) % (W + 20) - 10;
      ctx.fillRect(x, y, 6 + (i % 3) * 3, 1);
    }
    // lily pads + reeds
    for (const [lx, ly] of [[150, 170], [300, 112], [212, 160]]) {
      ctx.fillStyle = night ? '#24503a' : '#3f9a4a'; ctx.beginPath(); ctx.ellipse(lx, ly, 7, 2.6, 0, 0.3, Math.PI * 2 - 0.1); ctx.fill();
    }
    ctx.fillStyle = night ? '#ffb0c8' : '#ff8fb0'; ctx.fillRect(299, 110, 2, 2);
    ctx.fillStyle = night ? '#24402a' : '#4a7a3a';
    for (const rx of [310, 314, 318]) { const sw = Math.sin(t * 1.5 + rx) * 1; ctx.fillRect(rx + sw, 150, 1, 30); }
    ctx.fillStyle = '#7a4a2a'; ctx.fillRect(313, 146, 2, 5);
  }
  function drawDock() {
    ctx.fillStyle = '#5a3a22'; for (const x of [10, 44, 78]) ctx.fillRect(x, 96, 5, 40);
    ctx.fillStyle = '#9a6a3a'; ctx.fillRect(0, 90, 92, 7);
    ctx.fillStyle = '#7a5030'; for (let x = 0; x < 92; x += 10) ctx.fillRect(x, 90, 1, 7);
    ctx.fillStyle = '#5a3a22'; ctx.fillRect(0, 96, 92, 2);
    // bucket with today's catch count
    ctx.fillStyle = '#6a7a8a'; ctx.fillRect(22, 82, 10, 8); ctx.fillStyle = '#8a9aaa'; ctx.fillRect(21, 81, 12, 2);
  }
  function drawMe() {
    const x = 60, y = 90;
    if (myImg) {
      if (mySheet) ctx.drawImage(myImg, 0, 2 * 32, 32, 32, x - 16, y - 31, 32, 32);
      else ctx.drawImage(myImg, 0, 0, myImg.width, myImg.height, x - 16, y - 31, 32, 32);
    }
    let bend = st === 'bite' ? 3 : 0, wob = 0;
    if (st === 'fight') { bend = 3 + fight.ten * 12; if (fight.phase === 'run') wob = Math.sin(t * 40) * 1.5; }
    const tip = { x: ROD_TIP.x - bend * 0.3, y: ROD_TIP.y + bend + wob };
    ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(70, 78); ctx.quadraticCurveTo(84, 66 + bend * 0.3, tip.x, tip.y); ctx.stroke();
    ctx.strokeStyle = '#c89a5a'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(70, 78); ctx.quadraticCurveTo(84, 66 + bend * 0.3, tip.x, tip.y); ctx.stroke();
    return tip;
  }
  function drawLineAndBobber(tip) {
    if (st === 'fight') {
      const p = fishPos(), F = fight;
      const col = F.ten > 0.85 ? '#ff5a5a' : F.ten > 0.6 ? '#ffd166' : 'rgba(255,255,255,.85)';
      ctx.strokeStyle = col; ctx.lineWidth = 0.7;
      const sag = Math.max(0, 1 - F.ten * 1.6) * 14;
      ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.quadraticCurveTo((tip.x + p.x) / 2, (tip.y + p.y) / 2 + sag, p.x, p.y); ctx.stroke();
      // thrashing fish shadow + splashes
      const th = F.phase === 'run' ? 2.5 : 1;
      ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = '#0e2c4c';
      const L = shadowSize(fishId) + 2;
      ctx.translate(p.x + 4 + Math.sin(t * 18) * th, p.y + 3); ctx.rotate(Math.sin(t * 14) * 0.25 * th);
      ctx.beginPath(); ctx.ellipse(0, 0, L / 2, L * 0.3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 0.8;
      const r = 3 + ((t * (F.phase === 'run' ? 14 : 6)) % 6);
      ctx.beginPath(); ctx.ellipse(p.x, p.y + 2, r, r / 3, 0, 0, Math.PI * 2); ctx.stroke();
      if (F.phase === 'run' && Math.random() < 0.3) fx.sparks(p.x, p.y, { n: 1, color: '#cfeaff', speed: 25, life: 0.3, gravity: 100, size: 1, up: 1 });
      if (F.phase === 'warn') text('!!', p.x, p.y - 14 - Math.abs(Math.sin(t * 16)) * 2, 13, '#ff5a5a');
      return;
    }
    if (!['fly', 'wait', 'bite'].includes(st)) return;
    let bx = bob.x, by = bob.y;
    if (st !== 'fly') { bx = bob.tx; by = bob.ty + Math.sin(t * 3) * 0.6 + bob.dip; }
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 0.6;
    ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.quadraticCurveTo((tip.x + bx) / 2, Math.max(tip.y, by) + 10, bx, by); ctx.stroke();
    if (st !== 'fly') {
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 0.8;
      const r = 4 + ((t * 6) % 6);
      ctx.beginPath(); ctx.ellipse(bx, by + 2, r, r / 3, 0, 0, Math.PI * 2); ctx.stroke();
    }
    if (st === 'bite') {
      ctx.fillStyle = '#e83a3a'; ctx.fillRect(bx - 2, by - 1, 4, 1);
      text('!', bx, by - 14 - Math.abs(Math.sin(t * 12)) * 3, 18, '#ffd166');
    } else {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(bx - 2, by, 4, 2);
      ctx.fillStyle = '#e83a3a'; ctx.fillRect(bx - 2, by - 3, 4, 3);
      ctx.fillStyle = '#1d2340'; ctx.fillRect(bx - 0.5, by - 5, 1, 2);
    }
  }
  function drawAim() {                                 // where the bobber will land
    const x = 126 + power * 180, y = 152 - power * 46;
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 0.8; ctx.setLineDash([2, 2]);
    ctx.beginPath(); ctx.ellipse(x, y + 2, 9, 3.5, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(x - 0.5, y - 1, 1, 5);
    const bx = 34, by = 40, bw = 52, bh = 7;
    ctx.fillStyle = '#1d2340'; ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
    ctx.fillStyle = '#3a4060'; ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = power > 0.66 ? '#c77dff' : power > 0.33 ? '#5ab0ff' : '#7ad37a';
    ctx.fillRect(bx, by, bw * power, bh);
    ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(bx + bw / 3, by, 1, bh); ctx.fillRect(bx + bw * 2 / 3, by, 1, bh);
  }
  function drawFightUI() {
    const F = fight;
    // tension bar
    const x = 92, y = 30, w = 136, h = 8;
    ctx.fillStyle = '#1d2340'; ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
    ctx.fillStyle = '#3a4060'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(122,211,122,.35)'; ctx.fillRect(x + w * 0.25, y, w * 0.45, h);  // the comfy zone
    const c = F.ten > 0.85 ? (Math.sin(t * 30) > 0 ? '#ff3a3a' : '#ffd166') : F.ten > 0.6 ? '#ffd166' : '#7ad37a';
    ctx.fillStyle = c; ctx.fillRect(x, y + 2, w * Math.min(1, F.ten), h - 4);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x + w * Math.min(1, F.ten) - 1, y - 1, 2, h + 2);
    text('🧵', x - 8, y + 4, 8, '#ffffff', 'center', false);
    // distance
    const m = Math.max(0, Math.round(F.dist * (8 + castP * 22)));
    text(tr('fs.dist', { m }), x + w + 16, y + 4, 8, '#ffffff');
    // stamina hearts of the fish
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x, y + h + 4, w, 2);
    ctx.fillStyle = '#ff8fb0'; ctx.fillRect(x, y + h + 4, w * F.sta, 2);
    let hint = tr('fs.fightHint'), hc = '#ffffff';
    if (F.ten > 0.85) { hint = tr('fs.danger'); hc = '#ff5a5a'; }
    else if (F.phase === 'run' || F.phase === 'warn') { hint = tr('fs.runHint'); hc = '#ffd166'; }
    else if (F.slack > 0.8) { hint = tr('fs.slackHint'); hc = '#ffd166'; }
    text(hint, 160, 16, 10, hc);
  }
  function drawJump() {
    if (!jumpAnim) return;
    const k = jumpAnim.t / jumpAnim.dur, x = jumpAnim.x + k * 10, y = jumpAnim.y - Math.sin(k * Math.PI) * 28;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.6 + k * 1.2);
    drawFishC(ctx, fishId, 0, 0, 1, { flip: true });
    ctx.restore();
  }
  function drawResult() {
    const r = result, f = FISH[r.id];
    const bw = 210, bh = r.derby ? 132 : 122, bx = (W - bw) / 2, by = 24 + Math.max(0, 10 - stT * 60);
    ctx.fillStyle = '#1d2340'; ctx.fillRect(bx - 3, by - 3, bw + 6, bh + 6);
    ctx.fillStyle = '#f4ecd8'; ctx.fillRect(bx, by, bw, bh);
    if (rarIdx(r.id) >= 2) { ctx.strokeStyle = RAR_COLOR[f.rar]; ctx.lineWidth = 2; ctx.strokeRect(bx + 2, by + 2, bw - 4, bh - 4); }
    ctx.fillStyle = rarIdx(r.id) >= 3 ? 'rgba(199,125,255,.3)' : 'rgba(255,209,102,.35)';
    ctx.save(); ctx.translate(W / 2, by + 44); ctx.rotate(t * 0.6);
    for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.fillRect(-2, 0, 4, 34); }
    ctx.restore();
    const sh = shapeOf(r.id), s = Math.min(3, 70 / (sh.gw * sh.mul));
    drawFishC(ctx, r.id, W / 2, by + 44 + Math.sin(t * 3) * 1.5, s);
    if (r.isNew) text(tr('fs.newDex'), W / 2, by + 10, 8, '#e0902a', 'center', false);
    else text(tr(f.junk ? 'fs.oops' : 'fs.caught'), W / 2, by + 10, 9, '#1d2340', 'center', false);
    text(fishName(r.id), W / 2, by + 76, 13, RAR_COLOR[f.rar]);
    if (r.bottle >= 0) {
      text(tr('fs.bottleTitle'), W / 2, by + 90, 7, '#6a5030', 'center', false);
      text(tr('fs.bottle.' + r.bottle).slice(0, 46), W / 2, by + 101, 8, '#1d2340', 'center', false);
    } else {
      const stars = '★'.repeat(rarIdx(r.id) + 1);
      text(f.junk ? tr('fs.junk').slice(0, 44) : `${r.size.toFixed(1)} cm · ${tr('fs.rar.' + f.rar)} ${stars}`, W / 2, by + 92, 9, '#1d2340', 'center', false);
      if (r.best) text(tr('fs.best'), W / 2, by + 106, 8, '#e0902a', 'center', false);
      else if (r.note) text(r.note.slice(0, 44), W / 2, by + 106, 7, r.note === tr('fs.bookOnly') || r.note === tr('fs.guestNote') ? '#6a7a8a' : '#c83a3a', 'center', false);
    }
    if (r.derby) text(r.derby.slice(0, 40), W / 2, by + 120, 8, '#2a7ab0', 'center', false);
    if (stT > 0.7) text(tr('fs.again'), W / 2, by + bh + 14, 9, '#ffffff');
  }

  function render(dt) {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    ctx.setTransform(S * dpr, 0, 0, S * dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const night = isNight();
    ctx.save();
    fx.camera(ctx, W, H);
    drawScene(night);
    for (const s of shadows) drawShadow(s, night);
    drawDock();
    const tip = drawMe();
    drawLineAndBobber(tip);
    drawJump();
    if (st === 'charge') drawAim();
    fx.drawWorld(ctx);
    ctx.restore();
    if (st === 'fight') drawFightUI();
    if (st === 'result') drawResult();
    if (st === 'idle') text(msgT > 0 ? msg : tr('fs.cast'), 160, 16, 10, msgT > 0 ? '#ffd166' : '#ffffff');
    else if (st === 'charge') text(tr('fs.farther'), 160, 16, 10, '#ffffff');
    else if (st === 'wait') text(tr('fs.wait'), 160, 16, 10, '#ffffff');
    else if (st === 'bite') text(tr('fs.now'), 160, 16, 13, '#ffd166');
    ctx.setTransform(S * dpr, 0, 0, S * dpr, 0, 0);
    fx.drawScreen(ctx, W, H);
  }

  // test hook (?test=1): lets the automatic test drive the game
  if (/[?&]test=1/.test(location.search)) window.__fish = { get st() { return st; }, get msg() { return msg; }, get fight() { return fight; }, get target() { return target; }, shadows, FISH, dex: () => dex, quests: () => quests, force: id => { testForce = id; for (const sh of shadows) { sh.id = id; sh.sz = shadowSize(id); } },
    land: (id, cm) => { fishId = id; size = cm; target = null; fight = { dist: 0 }; return landFish(); }, get result() { return result; } };

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    fx.update(dt);
    update(dt); render(dt);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
