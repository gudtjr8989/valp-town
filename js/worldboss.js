// VALP Town - 👹 Weekend World Boss: Giant Frank (worldboss.html) - 2026-12-20
// Every weekend (Saturday 00:00 - Monday 00:00 Korea time) a GIANT Frank appears. His health is ONE number on the
// server that every member and visitor chips at: each personal run is 60 seconds, and the damage you did is added
// to the shared bar (supabase/worldboss.sql). When the bar hits zero the whole town celebrates (js/town_worldboss.js)
// and everyone who hit him that weekend gets the 👹 Frank horns for the wardrobe (js/town_wear.js, key valp_wb_slayer).
// The fight itself is the Frank Boss Raid engine (js/raid.js) squeezed into 60 s: 0:00-0:20 calm, 0:20-0:40 angry,
// 0:40-1:00 RAGE. Outside the weekend (or before the SQL is run) runs are practice and nothing is sent.
// Test hooks (same as raid): ?demo=1&cls=fighter&t=30 starts at once; &bot=1 lets a bot play; ?sim=5&cls=rider balance runs;
//   ?wbclock=2026-12-26T10:00:00 pretends it is that local time (weekend check when the server is not set up).
(async () => {
  const $ = id => document.getElementById(id);
  const cv = $('game'), ctx = cv.getContext('2d');
  const Q = new URLSearchParams(location.search);
  const W = 480, H = 300;                                  // world size (pixels)
  const LEFT = 14, RIGHT = 466, TOP = 70, BOT = 292;       // where feet can go
  const F = 32, CYCLE = [1, 0, 2, 0], DIR = { down: 0, left: 1, right: 2, up: 3 };
  const DUR = 60;                                          // one personal run: 60 seconds
  const MAX_ZOMBIES = 22;
  const GIANT = 1.45;                                      // Giant Frank is drawn this much bigger than in the raid
  const GUARD_R = 80;                                      // Fighter's Guard: teammates inside this ground ellipse (r x r*0.6) are safe
  const GUARD_SAFE = 1;                                    //   ...for this many seconds
  const BLOCK = 0.3;                                       // Fighter's shield: chance to block a hit completely
  const ARMOR = 0.8;                                       // Fighter's armour: takes 20% less damage (hits and puddles)
  const BIG = { charge: 1, speed: 210, range: 240, r: 60, frank: 250, zombie: 90, protect: 64, bonus: 1.15 };   // Shooter's big shot
  const GRADES = [];                                       // (raid grades are not used here: damage goes to the shared bar)
  const RES_ICON = { gold: '🪙', wood: '🪵', metal: '⚙️', power: '🔋', ruby: '💎' };
  const COIL = { first: 14, every: 26, life: 16, r: 24, rate: 0.3, dmg: 0.05, stun: 3 };   // Tesla coil: stand on it to zap Frank
  const STUN_MUL = 1.4;                                    // dizzy Frank takes 40% more damage
  const DROP = 0.08;                                       // chance a zombie drops a pickup
  const POWER_T = 8;                                       // ⚡ power-up: attacks 1.7x faster for this long
  const DAILY_PAID = 0;

  // ---------- text (the raid's own text; world-boss lines are in WB below) ----------
  const TEXT = {
    en: {
      back: '⬅ Back to town', title: '🧟‍♂️ Frank Boss Raid',
      intro: 'Frank, the VALP mutant, is loose! Pick your class and deal as much damage as you can in 3 minutes. It gets harder every minute.',
      solo: '▶ Start (solo)', online: '🌐 Online raid (2-4 players)', createRoom: '➕ Create a room', connecting: 'Connecting...', join: 'Join', start: '▶ Start', cancel: 'Leave',
      roomOf: n => `${n}'s raid`, roomsOpen: 'Open rooms - press Join. You bring the class chosen above.', noRooms: 'No open rooms right now. Create one and tell your friends!',
      offline: 'Online play is unavailable right now. Refresh the page to try again.', waitTitle: '🧟‍♂️ Raid room',
      waitHost: 'Your room is open (up to 4 players). Press Start when everyone is in.', waitGuest: n => `In ${n}'s room. Waiting for ${n} to start...`,
      joining: n => `Joining ${n}'s room...`, roomClosed: 'That room was closed.', roomFull: 'That room is full or has already started.',
      noConnect: 'Could not connect. Please try again.', hostLeft: '📡 The room owner left', leftTxt: 'left', youTag: ' (you)', mvp: '👑 MVP', rTeamDmg: 'Damage to Frank by player',
      controls: 'Controls', keys: 'Move: WASD / arrows · Skill: Space · You attack automatically. On a phone: drag on the left to move, tap the skill button.',
      again: 'Play again', change: 'Change class', classes: {
        fighter: { name: 'Fighter', role: 'Melee · sword & shield', desc: 'Sword swings up close; armour takes 20% less damage and the shield blocks 30% of hits. Skill: Guard - 2 s shield for you and 1 s of safety for every teammate inside the blue circle.', skill: 'GUARD' },
        shooter: { name: 'Shooter', role: 'Ranged', desc: 'Fires your character\'s own shots from far away. Skill: Big Shot - stand still 1 s to charge, then a huge exploding shot where you aim (+15% if a teammate is close).', skill: 'BIG SHOT' },
        rider: { name: 'Rider', role: 'Spiked motorbike', desc: 'Very fast; the spikes hurt everything you ride into. Revives teammates twice as fast. Skill: Charge - a long dash through everything.', skill: 'CHARGE' } },
      hp: 'HP', speed: 'Speed', low: 'Low', mid: 'Medium', high: 'High', vhigh: 'Very fast', normal: 'Normal',
      frank: 'FRANK', rage: 'RAGE!', m1: 'Minute 1', m2: 'Minute 2: Frank gets angry!', m3: 'RAGE MODE!',
      win: '🎉 Frank defeated!', time: '⏱ Time\'s up!', down: '💀 You went down!', total: n => `${n} damage`,
      teamPct: p => `Team damage: ${p}% of Frank's health`, grade: 'Grade', reward: 'Reward', noGrade: 'No grade yet - reach 25% for grade C',
      rewardSoon: 'Rewards go into members\' Bags soon (guests get a grade only).', layer: n => `x${n}`, guardTxt: 'Guard!', protect: '🤝 Protected!',
      rTeam: 'Frank\'s health taken', rMine: 'My damage to Frank',
      rFrank: 'Damage to Frank', rZomb: 'Damage to zombies', rKills: 'Zombies defeated', rTime: 'Time survived', rClass: 'Class', rBonus: 'Mixed squad bonus',
      soon: 'Leaderboards are coming soon.', revives: n => `Revives left: ${n}`, ready: 'READY',
      tips: { stomp: '🔴 Stomp! Get out of the red circle', goo: '🟢 Goo is coming - step away from the marks', slam: '🟥 Slam! Step sideways out of the red strip',
        charge: '💨 Charge! Dodge sideways next to a wall - he crashes and gets dizzy', zap: '⚡ Lightning follows you - keep moving!',
        coil: '🔋 Stand on the coil to charge a lightning bolt at Frank (friends make it faster)', stun: '💫 Frank is dizzy! Hit him now: +40% damage',
        pick: '💚 heals · ⚡ attacks faster - walk over them', brute: '💪 A Brute zombie! Beat it for items', power: '⚡ POWER! Faster attacks for 8 s' },
      stunned: '💫 DIZZY! +40%', crash: 'CRASH!', coilZap: '⚡ ZAP!', healed: n => `+${n}`, brute: '💪 Brute!',
      moves: '📖 Frank\'s moves & tips', newBest: '🏅 New best!', best: 'My best', board: '🏆 Raid ranking (best team %)', boardEmpty: 'No raids recorded yet. Be the first!',
      boardLoading: 'Loading...', boardOff: 'The ranking opens after the next server update.', players: n => n > 1 ? `${n} players` : 'solo',
      paid: (n, max) => `🎒 Sent to your Bag! (today ${n}/${max})`, capped: max => `Today's ${max} rewarded raids are used up - the ranking still counts.`,
      guestReward: 'Guests get a grade only - join VALP Town to earn rewards.', paying: 'Sending the reward...', notYet: 'Rewards go into members\' Bags soon.',
      noGradeNoPay: 'Reach grade C (25%) for a reward.', payFail: 'Could not save this raid. Rewards will come next time.',
      movesList: [['🔴', '<b>Stomp</b> - a red circle around Frank. Walk out before it fills.'],
        ['🟥', '<b>Slam / Charge</b> - a red strip toward someone. Step sideways. If he charges into a <b>wall</b> he crashes and gets <b>dizzy</b>.'],
        ['🟢', '<b>Goo</b> - green blobs land on the marks and leave poison puddles.'],
        ['⚡', '<b>Lightning</b> (minute 2+) - marks follow you for a few seconds. Keep moving!'],
        ['🔋', '<b>Tesla coil</b> - stand on the pad to charge it. Full = lightning hits Frank hard and he is dizzy for 3 s. More friends on it = faster.'],
        ['💫', '<b>Dizzy Frank</b> takes +40% damage. Everyone attack!'],
        ['💪', '<b>Brute</b> - a big zombie each minute and when Frank\'s bar breaks. It drops 💚 and ⚡.'],
        ['💚', '<b>Items</b> - 💚 heals 35%, ⚡ makes your attacks much faster for 8 s.'],
        ['🤝', '<b>Teamwork</b> - revive friends by standing next to them; all 3 classes in a team = +10% damage.']]
    },
    vi: {
      back: '⬅ Về thị trấn', title: '🧟‍♂️ Đánh trùm Frank',
      intro: 'Frank, quái vật đột biến của VALP, đã xổng ra! Chọn nghề và gây càng nhiều sát thương càng tốt trong 3 phút. Mỗi phút lại khó hơn.',
      solo: '▶ Bắt đầu (một mình)', online: '🌐 Đánh trùm online (2-4 người)', createRoom: '➕ Tạo phòng', connecting: 'Đang kết nối...', join: 'Vào', start: '▶ Bắt đầu', cancel: 'Rời đi',
      roomOf: n => `Phòng đánh trùm của ${n}`, roomsOpen: 'Phòng đang mở - bấm Vào. Bạn dùng nghề đã chọn ở trên.', noRooms: 'Chưa có phòng nào. Hãy tạo phòng và rủ bạn bè!',
      offline: 'Hiện không chơi online được. Tải lại trang để thử lại.', waitTitle: '🧟‍♂️ Phòng đánh trùm',
      waitHost: 'Phòng của bạn đã mở (tối đa 4 người). Bấm Bắt đầu khi mọi người đã vào.', waitGuest: n => `Đang ở phòng của ${n}. Chờ ${n} bắt đầu...`,
      joining: n => `Đang vào phòng của ${n}...`, roomClosed: 'Phòng đó đã đóng.', roomFull: 'Phòng đã đủ người hoặc đã bắt đầu.',
      noConnect: 'Không kết nối được. Hãy thử lại.', hostLeft: '📡 Chủ phòng đã rời đi', leftTxt: 'đã rời', youTag: ' (bạn)', mvp: '👑 MVP', rTeamDmg: 'Sát thương lên Frank theo người chơi',
      controls: 'Điều khiển', keys: 'Di chuyển: WASD / mũi tên · Kỹ năng: Space · Bạn tự động tấn công. Trên điện thoại: kéo bên trái để di chuyển, chạm nút kỹ năng.',
      again: 'Chơi lại', change: 'Đổi nghề', classes: {
        fighter: { name: 'Chiến binh', role: 'Cận chiến · kiếm và khiên', desc: 'Chém kiếm ở gần; giáp giảm 20% sát thương và khiên chặn 30% đòn. Kỹ năng: Phòng thủ - khiên 2 giây cho bạn và 1 giây an toàn cho mọi đồng đội trong vòng xanh.', skill: 'PHÒNG THỦ' },
        shooter: { name: 'Xạ thủ', role: 'Đánh xa', desc: 'Bắn đạn riêng của nhân vật bạn từ xa. Kỹ năng: Phát bắn lớn - đứng yên 1 giây để tích, rồi bắn một quả đạn nổ lớn vào chỗ bạn nhắm (+15% nếu có đồng đội ở gần).', skill: 'BẮN LỚN' },
        rider: { name: 'Tay lái', role: 'Xe máy gắn gai', desc: 'Rất nhanh; gai làm đau mọi thứ bạn lao vào. Hồi sinh đồng đội nhanh gấp đôi. Kỹ năng: Lao tới - một cú lao dài xuyên qua mọi thứ.', skill: 'LAO TỚI' } },
      hp: 'Máu', speed: 'Tốc độ', low: 'Thấp', mid: 'Vừa', high: 'Cao', vhigh: 'Rất nhanh', normal: 'Thường',
      frank: 'FRANK', rage: 'NỔI ĐIÊN!', m1: 'Phút 1', m2: 'Phút 2: Frank nổi giận!', m3: 'CHẾ ĐỘ NỔI ĐIÊN!',
      win: '🎉 Đã hạ Frank!', time: '⏱ Hết giờ!', down: '💀 Bạn đã gục!', total: n => `${n} sát thương`,
      teamPct: p => `Cả đội: ${p}% máu của Frank`, grade: 'Hạng', reward: 'Phần thưởng', noGrade: 'Chưa có hạng - đạt 25% để được hạng C',
      rewardSoon: 'Phần thưởng sắp được gửi vào Túi của thành viên (khách chỉ nhận hạng).', layer: n => `x${n}`, guardTxt: 'Đỡ!', protect: '🤝 Được bảo vệ!',
      rTeam: 'Máu Frank đã mất', rMine: 'Sát thương của tôi lên Frank',
      rFrank: 'Sát thương lên Frank', rZomb: 'Sát thương lên zombie', rKills: 'Zombie đã hạ', rTime: 'Thời gian sống sót', rClass: 'Nghề', rBonus: 'Thưởng đội đủ nghề',
      soon: 'Bảng xếp hạng sắp có.', revives: n => `Lượt hồi sinh còn: ${n}`, ready: 'SẴN SÀNG',
      tips: { stomp: '🔴 Dậm đất! Ra khỏi vòng đỏ', goo: '🟢 Chất nhờn đang tới - tránh xa các dấu', slam: '🟥 Đập xuống! Bước sang ngang ra khỏi dải đỏ',
        charge: '💨 Lao tới! Né sang ngang cạnh tường - hắn sẽ đâm vào tường và choáng', zap: '⚡ Sét đuổi theo bạn - cứ di chuyển!',
        coil: '🔋 Đứng trên cuộn điện để nạp tia sét đánh Frank (đứng cùng bạn bè thì nhanh hơn)', stun: '💫 Frank bị choáng! Đánh ngay: +40% sát thương',
        pick: '💚 hồi máu · ⚡ đánh nhanh hơn - đi qua để nhặt', brute: '💪 Zombie khổng lồ! Hạ nó để lấy vật phẩm', power: '⚡ SỨC MẠNH! Đánh nhanh hơn trong 8 giây' },
      stunned: '💫 CHOÁNG! +40%', crash: 'RẦM!', coilZap: '⚡ XẸT!', healed: n => `+${n}`, brute: '💪 Khổng lồ!',
      moves: '📖 Chiêu của Frank và mẹo', newBest: '🏅 Kỷ lục mới!', best: 'Kỷ lục của tôi', board: '🏆 Xếp hạng đánh trùm (% tốt nhất của đội)', boardEmpty: 'Chưa có lượt nào. Hãy là người đầu tiên!',
      boardLoading: 'Đang tải...', boardOff: 'Bảng xếp hạng sẽ mở sau lần cập nhật máy chủ tới.', players: n => n > 1 ? `${n} người` : 'một mình',
      paid: (n, max) => `🎒 Đã gửi vào Túi! (hôm nay ${n}/${max})`, capped: max => `Đã dùng hết ${max} lượt có thưởng hôm nay - bảng xếp hạng vẫn tính.`,
      guestReward: 'Khách chỉ nhận hạng - hãy tham gia VALP Town để nhận thưởng.', paying: 'Đang gửi phần thưởng...', notYet: 'Phần thưởng sắp được gửi vào Túi của thành viên.',
      noGradeNoPay: 'Đạt hạng C (25%) để nhận thưởng.', payFail: 'Không lưu được lượt này. Lần sau sẽ có thưởng.',
      movesList: [['🔴', '<b>Dậm đất</b> - một vòng đỏ quanh Frank. Đi ra trước khi vòng đầy.'],
        ['🟥', '<b>Đập / Lao tới</b> - một dải đỏ hướng về ai đó. Bước sang ngang. Nếu hắn lao vào <b>tường</b>, hắn sẽ đâm sầm và bị <b>choáng</b>.'],
        ['🟢', '<b>Chất nhờn</b> - cục nhờn xanh rơi xuống chỗ đánh dấu và để lại vũng độc.'],
        ['⚡', '<b>Sét</b> (từ phút 2) - dấu sét đuổi theo bạn vài giây. Cứ di chuyển!'],
        ['🔋', '<b>Cuộn Tesla</b> - đứng trên tấm để nạp. Đầy = sét đánh mạnh vào Frank và hắn choáng 3 giây. Càng nhiều bạn đứng cùng = càng nhanh.'],
        ['💫', '<b>Frank bị choáng</b> nhận thêm 40% sát thương. Mọi người cùng đánh!'],
        ['💪', '<b>Zombie khổng lồ</b> - xuất hiện mỗi phút và khi thanh máu của Frank vỡ. Nó rơi ra 💚 và ⚡.'],
        ['💚', '<b>Vật phẩm</b> - 💚 hồi 35% máu, ⚡ giúp bạn đánh nhanh hơn nhiều trong 8 giây.'],
        ['🤝', '<b>Đồng đội</b> - đứng cạnh bạn bè đã gục để hồi sinh họ; đội có đủ 3 nghề = +10% sát thương.']]
    },
    ko: {
      back: '⬅ 마을로', title: '🧟‍♂️ 프랭크 보스 레이드',
      intro: 'VALP 돌연변이 프랭크가 풀려났어요! 직업을 고르고 3분 동안 최대한 많은 피해를 주세요. 1분마다 더 어려워져요.',
      solo: '▶ 시작 (혼자)', online: '🌐 온라인 레이드 (2-4명)', createRoom: '➕ 방 만들기', connecting: '연결 중...', join: '참가', start: '▶ 시작', cancel: '나가기',
      roomOf: n => `${n}의 레이드`, roomsOpen: '열린 방이에요 - 참가를 누르세요. 위에서 고른 직업으로 들어가요.', noRooms: '지금 열린 방이 없어요. 방을 만들고 친구에게 알려 주세요!',
      offline: '지금은 온라인에 연결할 수 없어요. 새로고침해 보세요.', waitTitle: '🧟‍♂️ 레이드 방',
      waitHost: '방이 열렸어요 (최대 4명). 모두 들어오면 시작을 누르세요.', waitGuest: n => `${n}님의 방이에요. ${n}님이 시작하기를 기다리는 중...`,
      joining: n => `${n}님의 방에 들어가는 중...`, roomClosed: '방이 닫혔어요.', roomFull: '방이 꽉 찼거나 이미 시작했어요.',
      noConnect: '연결하지 못했어요. 다시 해 보세요.', hostLeft: '📡 방장이 나갔어요', leftTxt: '나감', youTag: ' (나)', mvp: '👑 MVP', rTeamDmg: '사람별 프랭크 피해',
      controls: '조작법', keys: '이동: WASD / 방향키 · 스킬: 스페이스 · 공격은 자동이에요. 휴대폰: 왼쪽을 드래그해서 이동, 스킬 버튼을 눌러요.',
      again: '다시 하기', change: '직업 바꾸기', classes: {
        fighter: { name: '파이터', role: '근접 · 칼과 방패', desc: '가까이서 칼 공격, 갑옷이 피해를 20% 줄이고 방패가 30% 확률로 공격을 막아요. 스킬: 가드 - 나는 2초 방패, 파란 원 안의 팀원은 1초 무적.', skill: '가드' },
        shooter: { name: '슈터', role: '원거리', desc: '멀리서 내 캐릭터만의 공격을 쏴요. 스킬: 대형탄 - 1초 동안 서서 모은 뒤 조준한 곳에 터지는 큰 탄 (팀원이 가까이 있으면 +15%).', skill: '대형탄' },
        rider: { name: '라이더', role: '가시 오토바이', desc: '아주 빨라요. 가시로 부딪히는 모든 것에 피해. 팀원을 2배 빨리 살려요. 스킬: 돌진 - 모든 것을 뚫고 길게 돌진.', skill: '돌진' } },
      hp: '체력', speed: '속도', low: '낮음', mid: '보통', high: '높음', vhigh: '아주 빠름', normal: '보통',
      frank: '프랭크', rage: '분노!', m1: '1분', m2: '2분: 프랭크가 화났어요!', m3: '분노 모드!',
      win: '🎉 프랭크 처치!', time: '⏱ 시간 종료!', down: '💀 쓰러졌어요!', total: n => `피해량 ${n}`,
      teamPct: p => `팀이 프랭크 체력의 ${p}%를 깎았어요`, grade: '등급', reward: '보상', noGrade: '아직 등급이 없어요 - 25%를 깎으면 C 등급',
      rewardSoon: '보상은 곧 멤버의 가방에 들어가요 (손님은 등급만).', layer: n => `x${n}`, guardTxt: 'Guard!', protect: '🤝 보호!',
      rTeam: '깎은 프랭크 체력', rMine: '내가 프랭크에게 준 피해',
      rFrank: '프랭크에게 준 피해', rZomb: '좀비에게 준 피해', rKills: '처치한 좀비', rTime: '버틴 시간', rClass: '직업', rBonus: '혼합 분대 보너스',
      soon: '리더보드는 곧 나와요.', revives: n => `남은 부활: ${n}`, ready: '준비',
      tips: { stomp: '🔴 쿵! 빨간 원 밖으로 피하세요', goo: '🟢 점액이 날아와요 - 표시에서 비켜요', slam: '🟥 내려치기! 빨간 줄에서 옆으로 피하세요',
        charge: '💨 돌진! 벽 앞에서 옆으로 피하면 프랭크가 벽에 쾅 - 기절해요', zap: '⚡ 번개가 따라와요 - 멈추지 말고 계속 움직여요!',
        coil: '🔋 발전기 위에 서 있으면 번개가 프랭크를 때려요 (친구랑 같이 서면 더 빨라요)', stun: '💫 프랭크 기절! 지금 때리면 피해 +40%',
        pick: '💚 회복 · ⚡ 공격 빨라짐 - 밟으면 먹어요', brute: '💪 거대 좀비 등장! 쓰러뜨리면 아이템이 나와요', power: '⚡ 파워! 8초 동안 공격이 빨라져요' },
      stunned: '💫 기절! +40%', crash: '쾅!', coilZap: '⚡ 번개!', healed: n => `+${n}`, brute: '💪 거대 좀비!',
      moves: '📖 프랭크의 공격과 꿀팁', newBest: '🏅 최고 기록!', best: '내 최고 기록', board: '🏆 레이드 랭킹 (팀 최고 %)', boardEmpty: '아직 기록이 없어요. 첫 번째가 되어 보세요!',
      boardLoading: '불러오는 중...', boardOff: '랭킹은 다음 서버 업데이트 뒤에 열려요.', players: n => n > 1 ? `${n}명` : '혼자',
      paid: (n, max) => `🎒 가방에 보상이 들어갔어요! (오늘 ${n}/${max})`, capped: max => `오늘 보상 ${max}번을 다 받았어요 - 랭킹 기록은 남아요.`,
      guestReward: '손님은 등급만 받아요 - 발프타운에 가입하면 보상을 받아요.', paying: '보상을 보내는 중...', notYet: '보상은 곧 멤버의 가방에 들어가요.',
      noGradeNoPay: 'C 등급(25%)부터 보상이 있어요.', payFail: '이번 기록을 저장하지 못했어요. 다음에 다시 받을 수 있어요.',
      movesList: [['🔴', '<b>쿵 (발구르기)</b> - 프랭크 주위에 빨간 원. 다 차기 전에 밖으로 나가요.'],
        ['🟥', '<b>내려치기 / 돌진</b> - 누군가를 향한 빨간 줄. 옆으로 피해요. 돌진하다 <b>벽</b>에 부딪히면 프랭크가 <b>기절</b>해요.'],
        ['🟢', '<b>점액</b> - 표시된 곳에 초록 점액이 떨어지고 독 웅덩이가 남아요.'],
        ['⚡', '<b>번개</b> (2분부터) - 몇 초 동안 표시가 나를 따라와요. 계속 움직여요!'],
        ['🔋', '<b>발전기</b> - 판 위에 서 있으면 충전돼요. 가득 차면 번개가 프랭크를 크게 때리고 3초 기절. 친구가 같이 서면 더 빨라요.'],
        ['💫', '<b>기절한 프랭크</b>는 피해를 40% 더 받아요. 모두 공격!'],
        ['💪', '<b>거대 좀비</b> - 1분마다, 그리고 프랭크 체력 줄이 깨질 때 나와요. 💚와 ⚡를 떨어뜨려요.'],
        ['💚', '<b>아이템</b> - 💚 체력 35% 회복, ⚡ 8초 동안 공격이 훨씬 빨라져요.'],
        ['🤝', '<b>협동</b> - 쓰러진 친구 옆에 서 있으면 살아나요. 세 직업이 다 있으면 피해 +10%.']]
    }
  };
  // ---------- world-boss text (en / ko / vi) ----------
  const WB = {
    en: {
      title: '👹 Weekend World Boss', intro: 'Every weekend a GIANT Frank stomps into town. His health is shared by everyone: each 60-second run adds your damage to the town\'s total. Beat him together!',
      fight: '▶ Fight! (60 s)', practice: '▶ Practice run (60 s)', loading: 'Checking the boss...',
      live: 'LIVE this weekend', ends: t => `Ends in ${t}`, starts: t => `Next Giant Frank in ${t}`, closed: 'Giant Frank is asleep until the weekend.',
      practiceNote: 'Practice only: damage is not sent until the weekend.', offline: 'The boss server is not ready yet - practice runs only.',
      hpLine: (l, m) => `${l} / ${m} HP left`, killed: k => `🎉 DEFEATED${k ? ' - last hit by ' + k : ''}! Runs still count for the ranking.`,
      lastWeek: (ok, d, m) => ok ? `Last weekend: Giant Frank was defeated! (${d} dmg)` : `Last weekend: ${d} of ${m} HP taken. He got away...`,
      people: (n, r) => `👥 ${n} fighters · ${r} runs`, mine: (d, r, k) => d > 0 ? `My damage this weekend: ${d} (${r} runs${k ? ', #' + k : ''})` : 'You have not hit him yet this weekend.',
      board: '🏆 Who hit Frank the most', boardEmpty: 'Nobody yet. Be the first!', boardOff: 'The ranking opens after the next server update.', you: 'you', visitor: 'visitor',
      runs: n => `${n} runs`, myDmg: 'MY DMG', giant: 'GIANT FRANK', practiceTag: 'PRACTICE', armor: '💥 ARMOR BREAK!',
      rTime: '⏱ 60 seconds - done!', rDown: '💀 You went down!', rDmg: 'Damage to Giant Frank', rZomb: 'Zombies defeated', rClass: 'Class', rBest: 'My best run',
      sending: 'Adding your damage to the town bar...', sent: (t, m) => `✅ Added! Town total: ${t} / ${m}`, rank: k => `You are #${k} this weekend.`,
      killNow: '🎉🎉 YOU LANDED THE FINAL HIT! Giant Frank is defeated!', killDone: '🎉 Giant Frank is defeated! Everyone who hit him gets 👹 Frank horns.',
      horns: '👹 Frank horns are in your wardrobe (in town: 👒).', sendFail: 'Could not send this run. Try again in a moment.', tooFast: 'Wait a few seconds between runs.',
      newBest: '🏅 New best!', again: 'Fight again', menu: 'Menu',
      m1: 'GO! Giant Frank is here!', m2: '0:20 - Frank is angry!', m3: '0:40 - RAGE!'
    },
    ko: {
      title: '👹 주말 월드보스', intro: '주말마다 거대 프랭크가 마을에 나타나요. 체력은 모두가 함께 깎아요: 60초 도전 한 번 할 때마다 내 피해가 마을 전체 합계에 더해져요. 다 같이 쓰러뜨려요!',
      fight: '▶ 도전! (60초)', practice: '▶ 연습하기 (60초)', loading: '보스 확인 중...',
      live: '이번 주말 출현 중', ends: t => `남은 시간 ${t}`, starts: t => `다음 거대 프랭크까지 ${t}`, closed: '거대 프랭크는 주말까지 자고 있어요.',
      practiceNote: '연습 모드: 주말이 아니라서 피해가 기록되지 않아요.', offline: '보스 서버가 아직 준비 중이에요 - 지금은 연습만 할 수 있어요.',
      hpLine: (l, m) => `남은 체력 ${l} / ${m}`, killed: k => `🎉 처치 완료${k ? ' - 마지막 일격: ' + k : ''}! 계속 도전하면 랭킹에 더해져요.`,
      lastWeek: (ok, d, m) => ok ? `지난 주말: 거대 프랭크 처치 성공! (피해 ${d})` : `지난 주말: ${m} 중 ${d} 깎았어요. 아깝게 놓쳤어요...`,
      people: (n, r) => `👥 ${n}명 참여 · ${r}번 도전`, mine: (d, r, k) => d > 0 ? `이번 주말 내 피해: ${d} (${r}번${k ? ', ' + k + '위' : ''})` : '이번 주말 아직 도전하지 않았어요.',
      board: '🏆 프랭크를 가장 많이 때린 사람', boardEmpty: '아직 아무도 없어요. 첫 번째가 되어 보세요!', boardOff: '다음 서버 업데이트 후에 랭킹이 열려요.', you: '나', visitor: '방문자',
      runs: n => `${n}번`, myDmg: '내 피해', giant: '거대 프랭크', practiceTag: '연습', armor: '💥 갑옷 부서짐!',
      rTime: '⏱ 60초 끝!', rDown: '💀 쓰러졌어요!', rDmg: '거대 프랭크에게 준 피해', rZomb: '물리친 좀비', rClass: '직업', rBest: '내 최고 기록',
      sending: '마을 체력바에 내 피해를 더하는 중...', sent: (t, m) => `✅ 더했어요! 마을 합계: ${t} / ${m}`, rank: k => `이번 주말 ${k}위예요.`,
      killNow: '🎉🎉 마지막 일격! 네가 거대 프랭크를 쓰러뜨렸어요!', killDone: '🎉 거대 프랭크 처치! 때린 사람 모두 👹 프랭크 뿔을 받아요.',
      horns: '👹 프랭크 뿔이 옷장에 들어왔어요 (마을에서 👒).', sendFail: '이번 기록을 보내지 못했어요. 잠시 후 다시 해 보세요.', tooFast: '도전 사이에 몇 초만 기다려 주세요.',
      newBest: '🏅 최고 기록!', again: '다시 도전', menu: '메뉴',
      m1: '시작! 거대 프랭크 등장!', m2: '0:20 - 프랭크가 화났어요!', m3: '0:40 - 분노 모드!'
    },
    vi: {
      title: '👹 Trùm Thế Giới Cuối Tuần', intro: 'Mỗi cuối tuần, Frank KHỔNG LỒ xuất hiện. Máu của hắn là của chung: mỗi lượt 60 giây cộng sát thương của bạn vào tổng của cả thị trấn. Cùng nhau hạ hắn!',
      fight: '▶ Chiến! (60 giây)', practice: '▶ Luyện tập (60 giây)', loading: 'Đang kiểm tra trùm...',
      live: 'Đang xuất hiện cuối tuần này', ends: t => `Kết thúc sau ${t}`, starts: t => `Frank khổng lồ tiếp theo sau ${t}`, closed: 'Frank khổng lồ đang ngủ tới cuối tuần.',
      practiceNote: 'Chỉ luyện tập: chưa tới cuối tuần nên sát thương không được gửi.', offline: 'Máy chủ trùm chưa sẵn sàng - hiện chỉ luyện tập được.',
      hpLine: (l, m) => `Còn ${l} / ${m} máu`, killed: k => `🎉 ĐÃ HẠ${k ? ' - đòn cuối: ' + k : ''}! Các lượt vẫn được tính vào bảng xếp hạng.`,
      lastWeek: (ok, d, m) => ok ? `Cuối tuần trước: đã hạ Frank khổng lồ! (${d} sát thương)` : `Cuối tuần trước: lấy được ${d} / ${m} máu. Hắn đã thoát...`,
      people: (n, r) => `👥 ${n} người · ${r} lượt`, mine: (d, r, k) => d > 0 ? `Sát thương của tôi cuối tuần này: ${d} (${r} lượt${k ? ', hạng ' + k : ''})` : 'Bạn chưa đánh hắn cuối tuần này.',
      board: '🏆 Ai đánh Frank nhiều nhất', boardEmpty: 'Chưa có ai. Hãy là người đầu tiên!', boardOff: 'Bảng xếp hạng sẽ mở sau lần cập nhật máy chủ tới.', you: 'bạn', visitor: 'khách',
      runs: n => `${n} lượt`, myDmg: 'SÁT THƯƠNG', giant: 'FRANK KHỔNG LỒ', practiceTag: 'LUYỆN TẬP', armor: '💥 VỠ GIÁP!',
      rTime: '⏱ Hết 60 giây!', rDown: '💀 Bạn đã gục!', rDmg: 'Sát thương lên Frank khổng lồ', rZomb: 'Zombie đã hạ', rClass: 'Nghề', rBest: 'Lượt tốt nhất',
      sending: 'Đang cộng sát thương vào thanh máu chung...', sent: (t, m) => `✅ Đã cộng! Tổng thị trấn: ${t} / ${m}`, rank: k => `Bạn đứng hạng ${k} cuối tuần này.`,
      killNow: '🎉🎉 BẠN RA ĐÒN CUỐI! Frank khổng lồ đã bị hạ!', killDone: '🎉 Đã hạ Frank khổng lồ! Ai đã đánh hắn đều nhận 👹 Sừng Frank.',
      horns: '👹 Sừng Frank đã vào tủ đồ của bạn (trong thị trấn: 👒).', sendFail: 'Không gửi được lượt này. Hãy thử lại sau.', tooFast: 'Hãy chờ vài giây giữa các lượt.',
      newBest: '🏅 Kỷ lục mới!', again: 'Chiến tiếp', menu: 'Menu',
      m1: 'BẮT ĐẦU! Frank khổng lồ đây rồi!', m2: '0:20 - Frank nổi giận!', m3: '0:40 - NỔI ĐIÊN!'
    }
  };
  // v2 polish (2026-12-20): first-visit "how it works" card, reward box, my share of the town bar, practice countdown
  Object.assign(WB.en, {
    howBtn: '❓ How it works', howTitle: '👹 How the World Boss works', howOk: 'Got it - let\'s fight!',
    how: [['📅', '<b>Weekends only</b> (Sat-Sun, Korea time): Giant Frank appears. On weekdays you can practice.'],
      ['⚔️', '<b>60-second runs</b>: pick a class, dodge his attacks, hit him as much as you can.'],
      ['📊', '<b>One shared health bar</b>: every run from every player is added up. You don\'t need to beat him alone!'],
      ['👹', '<b>Reward</b>: if the town beats him, everyone who hit him at least once gets the <b>Frank horns</b> hat (wardrobe 👒 in town).'],
      ['🏆', 'The ranking shows who hit him the most this weekend.']],
    rwTitle: '🎁 Reward', rwHave: '👹 Frank horns - earned! Wear them in town (👒).', rwNeed: '👹 Frank horns: hit him once + the town beats him',
    rwWait: '👹 Frank horns: he is defeated - one hit now still earns them!', share: p => `That is ${p}% of Giant Frank's health`,
    practiceAt: t => `Practice run. Giant Frank comes in ${t} - then your damage counts!`, questHint: '🎯 Today\'s quest: fight the World Boss once - done after 20 s!'
  });
  Object.assign(WB.ko, {
    howBtn: '❓ 방법', howTitle: '👹 월드보스는 이렇게 해요', howOk: '알겠어요 - 싸우러 가요!',
    how: [['📅', '<b>주말에만</b> (토-일, 한국 시간) 거대 프랭크가 나타나요. 평일에는 연습할 수 있어요.'],
      ['⚔️', '<b>한 번에 60초</b>: 직업을 고르고, 공격을 피하면서 최대한 많이 때려요.'],
      ['📊', '<b>체력바 하나를 모두 함께</b> 깎아요. 모든 사람의 도전이 더해지니 혼자 잡을 필요 없어요!'],
      ['👹', '<b>보상</b>: 마을이 프랭크를 쓰러뜨리면, 한 번이라도 때린 사람 모두 <b>프랭크 뿔</b> 모자를 받아요 (마을 옷장 👒).'],
      ['🏆', '랭킹에서 이번 주말 가장 많이 때린 사람을 볼 수 있어요.']],
    rwTitle: '🎁 보상', rwHave: '👹 프랭크 뿔 - 받았어요! 마을에서 써 보세요 (👒).', rwNeed: '👹 프랭크 뿔: 한 번 때리고 + 마을이 처치하면',
    rwWait: '👹 프랭크 뿔: 이미 처치됐어요 - 지금 한 번만 때려도 받아요!', share: p => `거대 프랭크 체력의 ${p}%를 깎았어요`,
    practiceAt: t => `연습 도전이었어요. ${t} 뒤에 거대 프랭크가 오면 진짜로 기록돼요!`, questHint: '🎯 오늘의 퀘스트: 월드보스 한 판 - 20초만 하면 완료!'
  });
  Object.assign(WB.vi, {
    howBtn: '❓ Cách chơi', howTitle: '👹 Trùm Thế Giới chơi thế nào', howOk: 'Hiểu rồi - chiến thôi!',
    how: [['📅', '<b>Chỉ cuối tuần</b> (T7-CN, giờ Hàn Quốc): Frank khổng lồ xuất hiện. Ngày thường có thể luyện tập.'],
      ['⚔️', '<b>Mỗi lượt 60 giây</b>: chọn nghề, né đòn và đánh hắn nhiều nhất có thể.'],
      ['📊', '<b>Một thanh máu chung</b>: mọi lượt của mọi người được cộng lại. Không cần hạ hắn một mình!'],
      ['👹', '<b>Phần thưởng</b>: nếu thị trấn hạ hắn, ai đã đánh ít nhất một lần đều nhận mũ <b>Sừng Frank</b> (tủ đồ 👒).'],
      ['🏆', 'Bảng xếp hạng cho thấy ai đánh nhiều nhất cuối tuần này.']],
    rwTitle: '🎁 Phần thưởng', rwHave: '👹 Sừng Frank - đã nhận! Đội trong thị trấn (👒).', rwNeed: '👹 Sừng Frank: đánh một lần + thị trấn hạ hắn',
    rwWait: '👹 Sừng Frank: hắn đã bị hạ - đánh một lần bây giờ vẫn nhận được!', share: p => `Bằng ${p}% máu của Frank khổng lồ`,
    practiceAt: t => `Lượt luyện tập. Frank khổng lồ tới sau ${t} - lúc đó sát thương được tính!`, questHint: '🎯 Nhiệm vụ hôm nay: đánh Trùm một lượt - xong sau 20 giây!'
  });
  const WT = () => WB[lang] || WB.en;
  // the raid's minute banners become 20-second banners here
  for (const k of Object.keys(TEXT)) { const w = WB[k] || WB.en; Object.assign(TEXT[k], { m1: w.m1, m2: w.m2, m3: w.m3, frank: w.giant }); }
  // the language comes from the shared 🌐 menu (js/lang.js): English / 한국어 / Tiếng Việt for the whole site
  let lang = (() => { const l = window.VALPLang ? VALPLang.get() : 'en'; return TEXT[l] ? l : 'en'; })();
  const L = () => TEXT[lang];

  // ---------- classes and signature shots ----------
  const CLASSES = {
    fighter: { hp: 150, speed: 72, icon: '🗡️', cd: 9, stats: ['high', 'normal'] },
    shooter: { hp: 80, speed: 76, icon: '🏹', cd: 8, stats: ['low', 'normal'] },
    rider:   { hp: 110, speed: 125, icon: '🏍️', cd: 5, stats: ['mid', 'vhigh'] }
  };
  // each character's own shot (the Arena specials); others throw a ball
  const SHOT_OF = {
    fruckee:     { kind: 'bubble',  n: 1, dmg: 13, speed: 180, r: 8, pierce: 3 },
    blue_rabbit: { kind: 'carrots', n: 3, dmg: 4.5, speed: 260, r: 5, spread: 0.1 },
    hohoia:      { kind: 'petals',  n: 4, dmg: 3.4, speed: 230, r: 5, spread: 0.18 },
    nezuko523:   { kind: 'flames',  n: 3, dmg: 4.5, speed: 190, r: 6, spread: 0.35, homing: 3 },
    jummy1:      { kind: 'zzz',     n: 3, dmg: 4.5, speed: 170, r: 6, spread: 0.22 },
    tamgu:       { kind: 'frogs',   n: 2, dmg: 6.5, speed: 190, r: 7, spread: 0.14 },
    barbie_loli: { kind: 'cleaver', n: 1, dmg: 13, speed: 200, r: 7 },
    guest_girl:  { kind: 'hearts',  n: 2, dmg: 6.5, speed: 210, r: 6, spread: 0.14 },
    default:     { kind: 'ball',    n: 1, dmg: 12, speed: 220, r: 7 }
  };
  const ZT = {
    walker:  { hp: 30, speed: 22, dmg: 8, r: 8 },
    runner:  { hp: 20, speed: 62, dmg: 6, r: 8 },
    spitter: { hp: 24, speed: 19, dmg: 0, r: 8 },
    brute:   { hp: 200, speed: 17, dmg: 16, r: 12 }        // a big walker (mini-boss) when Frank's bar breaks and each new minute
  };

  // ---------- loading ----------
  const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  const V = '?v=20261208a';
  const IMG = {};
  await Promise.all(Object.entries({
    frank: 'frank', frankWind: 'frank_windup', frankRage: 'frank_rage', frankRageWind: 'frank_rage_windup',
    walker: 'raid_walker', runner: 'raid_runner', spitter: 'raid_spitter', bike: 'raid_bike'
  }).map(async ([k, f]) => { IMG[k] = await loadImg(`images/raid/${f}.png${V}`); }));
  // the Brute: the walker picture with a purple-red tint (drawn bigger)
  IMG.brute = IMG.walker && (() => {
    const c = document.createElement('canvas'); c.width = IMG.walker.width; c.height = IMG.walker.height;
    const g = c.getContext('2d'); g.drawImage(IMG.walker, 0, 0);
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(150, 40, 120, .38)'; g.fillRect(0, 0, c.width, c.height);
    return c;
  })();

  let me = null;
  if (!Q.get('demo')) { try { me = await VALP.getPlayer(); } catch (e) { me = null; } }
  const myName = (me && me.game_name) || Q.get('name') || ('Guest ' + Math.random().toString(16).slice(2, 6).toUpperCase());
  const mySprite = (me && me.sprite_url) || null;
  const myChar = (me && me.character_id) || Q.get('char') || 'guest_boy';

  // a character's look: walk sheet (4 directions x 3 frames), a still front frame, and the downed version
  async function loadLook(charId, spriteUrl) {
    let sheet = await loadImg(`images/character/${charId}_walk.png`);
    let single = sheet ? null : await loadImg(spriteUrl || `images/character/${charId}_pixel.png`);
    if (!sheet && !single) { sheet = await loadImg('images/character/guest_boy_walk.png'); charId = 'guest_boy'; }
    const still = document.createElement('canvas'); still.width = F; still.height = F;
    const s = still.getContext('2d'); s.imageSmoothingEnabled = false;
    if (sheet) s.drawImage(sheet, 0, 0, F, F, 0, 0, F, F); else s.drawImage(single, 0, 0, single.width, single.height, 0, 0, F, F);
    let downed = still;
    try { downed = RaidArt.downed(still, charId); } catch (e) { /* a picture from another site can't be read back; keep it standing */ }
    return { sheet, still, downed };
  }
  const myLook = await loadLook(myChar, me && me.sprite_url);

  // ---------- arena background (drawn once) ----------
  const bg = (() => {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    g.fillStyle = '#5f5b4b'; g.fillRect(0, 0, W, H);
    for (let y = 60; y < H; y += 24) for (let x = (y / 24) % 2 ? 0 : 16; x < W; x += 32) {   // cracked concrete slabs
      g.fillStyle = rnd() < 0.5 ? '#625e4e' : '#5a5647'; g.fillRect(x, y, 31, 23);
    }
    g.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 500; i++) g.fillRect(Math.floor(rnd() * W), 60 + Math.floor(rnd() * (H - 60)), 1, 1);
    g.strokeStyle = '#3f3c31'; g.lineWidth = 1;
    for (let i = 0; i < 14; i++) {                                                         // cracks
      let x = rnd() * W, y = 70 + rnd() * (H - 80); g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 4; k++) { x += (rnd() - 0.5) * 30; y += (rnd() - 0.5) * 16; g.lineTo(x, y); }
      g.stroke();
    }
    for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(40, 70, 30, .35)'; g.beginPath(); g.ellipse(rnd() * W, 90 + rnd() * 190, 10 + rnd() * 14, 5 + rnd() * 5, 0, 0, Math.PI * 2); g.fill(); }   // old goo stains
    // the ruined lab wall at the top
    g.fillStyle = '#3a3d47'; g.fillRect(0, 0, W, 58);
    g.fillStyle = '#2c2f37'; for (let x = 0; x < W; x += 24) g.fillRect(x, 0, 2, 58);
    g.fillStyle = '#4a4e5a'; g.fillRect(0, 0, W, 4);
    for (let x = 30; x < W; x += 90) {                                                    // broken windows glowing green
      g.fillStyle = '#10131b'; g.fillRect(x, 14, 34, 22);
      g.fillStyle = 'rgba(125,255,74,.25)'; g.fillRect(x + 2, 16, 30, 18);
      g.fillStyle = '#10131b'; g.fillRect(x + 16, 14, 2, 22); g.fillRect(x, 24, 34, 2);
    }
    for (let x = 0; x < W; x += 16) { g.fillStyle = (x / 16) % 2 ? '#ffd166' : '#10131b'; g.fillRect(x, 52, 16, 6); }   // hazard stripe
    g.fillStyle = '#10131b'; g.fillRect(0, 58, W, 3);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 61, W, 8);                              // the wall's shadow
    return c;
  })();

  // ---------- game state ----------
  let G = null, state = 'menu', chosen = (() => { try { return localStorage.getItem('valp_raid_class') || 'fighter'; } catch (e) { return 'fighter'; } })();
  if (!CLASSES[chosen]) chosen = 'fighter';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
  const phaseOf = t => t < 20 ? 1 : t < 40 ? 2 : 3;          // 20-second phases (the raid has 1-minute ones)

  function newPlayer(name, charId, cls, look) {
    const c = CLASSES[cls];
    return { name, charId, cls, look, shot: SHOT_OF[(window.VALP && VALP.guestBase ? VALP.guestBase(charId) : charId)] || SHOT_OF.default,   /* guest colours share their character's shot */
      x: 240, y: 250, dir: DIR.up, face: 1, hp: c.hp, maxHp: c.hp, moving: false, anim: 0,
      input: { mx: 0, my: 0, skill: false }, atkT: 0.6, skillCd: 0, guard: 0, roll: 0, rvx: 0, rvy: 0, burst: 0, burstT: 0,
      charge: 0, cvx: 0, cvy: 0, chargeHit: new Set(), inv: 0, down: false, out: false, downs: 0, revive: 0,
      dmgFrank: 0, dmgZombie: 0, kills: 0, swing: null, contact: new Map(), kvx: 0, kvy: 0, lastMx: 0, lastMy: -1,
      aura: 0, blockFx: 0, charging: 0, aim: -Math.PI / 2, protected: false, power: 0 };
  }
  function newGame(players, startT = 0) {
    const n = players.length;
    const hp = Math.round(5000 * (1 + 0.75 * (n - 1)));
    const classes = new Set(players.map(p => p.cls));
    return {
      t: startT, over: false, endT: 0, reason: '', players,
      frank: { x: 240, y: 165, hp, maxHp: hp, layer: 1, atk: null, next: 2.5, anim: 0, flash: 0, charge: null, step: 0, stun: 0 },
      coil: null, coilNext: COIL.first, pickups: [], pid: 0,
      dealt: 0, taken: {}, zombies: [], shots: [], bigs: [], spits: [], blobs: [], puddles: [], fx: [], kills: 0, shake: 0,
      spawn: { walker: 1.5, runner: 3, spitter: 4 }, banner: { text: '', t: 0 }, lastPhase: 0, zid: 0,
      bonus: classes.size === 3 ? 1.1 : 1
    };
  }

  // ---------- damage ----------
  // inside a guarding Fighter's blue circle (the same ellipse that is drawn on the ground)
  const inGuard = (p, o) => Math.hypot(p.x - o.x, (p.y - o.y) / 0.6) < GUARD_R;
  const guarded = p => G.players.some(o => o !== p && o.cls === 'fighter' && o.aura > 0 && !o.down && !o.out && inGuard(p, o));
  const teamPct = () => Math.floor(G.dealt / G.frank.maxHp * 100);
  const gradeOf = pct => GRADES.find(g => pct >= g.pct) || null;
  function hurt(p, dmg, fromX, fromY, push = 0, src = '?') {
    if (p.down || p.out || p.inv > 0 || p.guard > 0 || p.charge > 0 || p.roll > 0) return false;
    if (guarded(p)) return false;
    if (p.cls === 'fighter' && Math.random() < BLOCK) {          // the shield blocks the whole hit
      p.inv = 0.3; p.blockFx = 0.35;
      G.fx.push({ type: 'num', x: p.x, y: p.y - 34, text: L().guardTxt, color: '#7ad3ff', age: 0, dur: 0.8 });
      return false;
    }
    if (p.cls === 'fighter') dmg *= ARMOR;
    p.hp -= dmg; p.inv = 0.45; G.taken[src] = (G.taken[src] || 0) + dmg;
    if (push) { const a = Math.atan2(p.y - fromY, p.x - fromX); p.kvx += Math.cos(a) * push; p.kvy += Math.sin(a) * push; }
    G.fx.push({ type: 'num', x: p.x, y: p.y - 30, text: '-' + Math.round(dmg), color: '#ff6b5e', age: 0, dur: 0.8 });
    if (p.hp <= 0) knockDown(p);
    return true;
  }
  function drain(p, amount) {                     // poison puddles: a little every frame
    if (p.down || p.out || p.guard > 0 || p.charge > 0 || guarded(p)) return;
    if (p.cls === 'fighter') amount *= ARMOR;
    p.hp -= amount; G.taken.puddle = (G.taken.puddle || 0) + amount;
    if (p.hp <= 0) knockDown(p);
  }
  function knockDown(p) {
    p.hp = 0; p.down = true; p.downs++; p.revive = 0; p.guard = 0; p.aura = 0; p.charge = 0; p.roll = 0; p.burst = 0; p.charging = 0;
    if (p.downs >= 3) p.out = true;                // 2 revives, then out for good
  }
  function hitFrank(p, d) {
    const f = G.frank;
    d *= G.bonus * (f.stun > 0 ? STUN_MUL : 1); f.hp -= d; G.dealt += d; p.dmgFrank += d; f.flash = 0.08;
    while (f.hp <= 0) {                            // he never dies: a new bar starts
      f.hp += f.maxHp; f.layer++;
      G.fx.push({ type: 'shock', x: f.x, y: f.y, r: 110, age: 0, dur: 0.8 }); G.shake = 0.3;
      G.banner = { text: WT().armor, t: 1.6, rage: false };
      spawnZombie('brute', true);                  // a Brute comes out, and two heals drop for the team
      dropPickup('heal', f.x - 40, f.y + 20); dropPickup('heal', f.x + 40, f.y + 20);
    }
    G.fx.push({ type: 'hit', x: f.x + rnd(-14, 14), y: f.y - 62 + rnd(-18, 14), dmg: Math.round(d), crit: d >= 20, age: 0, dur: 0.7 });
  }
  function hitZombie(p, z, d, kx = 0, ky = 0) {
    if (z.hp <= 0) return;
    d *= G.bonus; z.hp -= d; p.dmgZombie += d; z.flash = 0.08; z.kvx += kx; z.kvy += ky;
    if (z.hp <= 0) {
      p.kills++; G.kills++; G.fx.push({ type: 'poof', x: z.x, y: z.y - 10, age: 0, dur: z.kind === 'brute' ? 0.7 : 0.45, big: z.kind === 'brute' ? 1 : 0 });
      if (z.kind === 'brute') { dropPickup('heal', z.x - 10, z.y); dropPickup('power', z.x + 10, z.y); }
      else if (Math.random() < DROP) dropPickup(Math.random() < 0.5 ? 'heal' : 'power', z.x, z.y);
    }
  }
  // pickups: walk over them. heal = +35% health, power = faster attacks for a while
  function dropPickup(kind, x, y) {
    if (G.pickups.length >= 6) return;
    G.pickups.push({ id: ++G.pid, kind, x: Math.max(LEFT + 6, Math.min(RIGHT - 6, x)), y: Math.max(TOP + 12, Math.min(BOT - 2, y)), life: 11 });
  }
  function updatePickups(dt) {
    for (const k of G.pickups) {
      k.life -= dt;
      for (const p of standing()) {
        if (k.life <= 0 || dist(p.x, p.y, k.x, k.y) > 15) continue;
        k.life = 0;
        if (k.kind === 'heal') {
          const add = Math.min(p.maxHp - p.hp, Math.round(p.maxHp * 0.35));
          p.hp += add; G.fx.push({ type: 'num', x: p.x, y: p.y - 34, text: L().healed(Math.round(add)), color: '#6fe36a', age: 0, dur: 0.9 });
        } else {
          p.power = POWER_T; G.fx.push({ type: 'num', x: p.x, y: p.y - 34, text: '⚡ POWER!', color: '#ffe14a', age: 0, dur: 1 });
        }
        G.fx.push({ type: 'pick', x: k.x, y: k.y - 10, kind: k.kind, age: 0, dur: 0.4 });
        break;
      }
    }
    G.pickups = G.pickups.filter(k => k.life > 0);
  }
  // the nearest thing to attack: { kind:'frank'|'zombie', z, x, y, d }
  function nearestTarget(p, range) {
    let best = null;
    const f = G.frank;
    if (f.hp > 0) { const d = dist(p.x, p.y, f.x, f.y) - 30; if (d < range) best = { kind: 'frank', x: f.x, y: f.y - 50, d }; }
    for (const z of G.zombies) {
      if (z.hp <= 0) continue;
      const d = dist(p.x, p.y, z.x, z.y);
      if (d < range && (!best || d < best.d)) best = { kind: 'zombie', z, x: z.x, y: z.y - 12, d };
    }
    return best;
  }

  // ---------- players ----------
  function updatePlayer(p, dt) {
    if (p.out) return;
    if (p.down) {                                  // wait for a teammate to stand next to you
      const helpers = G.players.filter(o => o !== p && !o.down && !o.out && dist(o.x, o.y, p.x, p.y) < 26);
      const secs = helpers.some(o => o.cls === 'rider') ? 1.5 : 3;      // a Rider revives twice as fast
      p.revive = helpers.length ? p.revive + dt / secs : Math.max(0, p.revive - dt * 0.5);
      if (p.revive >= 1) { p.down = false; p.hp = p.maxHp * 0.5; p.inv = 1.5; p.revive = 0; }
      return;
    }
    const c = CLASSES[p.cls], inp = p.input;
    p.inv = Math.max(0, p.inv - dt); p.guard = Math.max(0, p.guard - dt); p.skillCd = Math.max(0, p.skillCd - dt);
    p.aura = Math.max(0, p.aura - dt); p.blockFx = Math.max(0, p.blockFx - dt); p.power = Math.max(0, p.power - dt);
    const pw = p.power > 0;
    let mx = inp.mx, my = inp.my; const ml = Math.hypot(mx, my);
    if (ml > 1) { mx /= ml; my /= ml; }
    if (ml > 0.2) { p.lastMx = mx; p.lastMy = my; }

    // skill
    if (inp.skill && p.skillCd <= 0 && p.charging <= 0) {
      inp.skill = false; p.skillCd = c.cd;
      const ax = ml > 0.2 ? mx : p.lastMx, ay = ml > 0.2 ? my : p.lastMy, al = Math.hypot(ax, ay) || 1;
      if (p.cls === 'fighter') { p.guard = 2; p.aura = GUARD_SAFE; }
      else if (p.cls === 'shooter') { p.charging = BIG.charge; p.aim = Math.atan2(ay, ax); p.protected = false; }
      else { p.charge = 0.55; p.cvx = ax / al * 330; p.cvy = ay / al * 330; p.chargeHit.clear(); }
    }
    inp.skill = false;

    // Shooter charging the big shot: stands still, the stick only turns the aim
    if (p.cls === 'shooter') {
      if (p.charging > 0) {
        if (ml > 0.2) p.aim = Math.atan2(my, mx);
        if (G.players.some(o => o !== p && !o.down && !o.out && dist(o.x, o.y, p.x, p.y) < BIG.protect)) p.protected = true;
        p.charging -= dt;
        if (p.charging <= 0) fireBig(p);
        mx = 0; my = 0;
      } else p.aim = Math.atan2(p.lastMy, p.lastMx);
    }

    // movement
    let vx = mx * c.speed, vy = my * c.speed;
    if (p.guard > 0) { vx *= 0.35; vy *= 0.35; }
    if (p.roll > 0) { p.roll -= dt; vx = p.rvx; vy = p.rvy; }
    if (p.charge > 0) {
      p.charge -= dt; vx = p.cvx; vy = p.cvy;
      for (const z of G.zombies) if (z.hp > 0 && !p.chargeHit.has(z) && dist(p.x, p.y, z.x, z.y) < 18) {
        p.chargeHit.add(z); const a = Math.atan2(z.y - p.y, z.x - p.x); hitZombie(p, z, 42, Math.cos(a) * 160, Math.sin(a) * 160);
      }
      if (!p.chargeHit.has('frank') && dist(p.x, p.y, G.frank.x, G.frank.y) < 36) { p.chargeHit.add('frank'); hitFrank(p, 54); }
      G.fx.push({ type: 'trail', x: p.x, y: p.y, ang: Math.atan2(p.cvy, p.cvx), age: 0, dur: 0.18 });
    }
    vx += p.kvx; vy += p.kvy; p.kvx *= Math.pow(0.02, dt); p.kvy *= Math.pow(0.02, dt);
    p.x = Math.max(LEFT, Math.min(RIGHT, p.x + vx * dt)); p.y = Math.max(TOP, Math.min(BOT, p.y + vy * dt));
    if (p.charge <= 0) pushOutOfFrank(p);
    p.speedNow = Math.hypot(vx, vy);
    p.moving = p.speedNow > 8;
    if (p.moving) {
      p.anim += dt * 9;
      if (Math.abs(vx) > 4) p.face = vx < 0 ? -1 : 1;
      p.dir = Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? DIR.left : DIR.right) : (vy < 0 ? DIR.up : DIR.down);
    }

    // attacks (automatic)
    p.atkT -= dt;
    if (p.cls === 'fighter') {
      if (p.swing) { p.swing.age += dt; if (p.swing.age > 0.25) p.swing = null; }
      if (p.atkT <= 0) {
        const tg = nearestTarget(p, 36);
        if (tg) {
          const ang = Math.atan2(tg.y + 12 - p.y, tg.x - p.x);
          p.swing = { ang, age: 0 }; p.atkT = pw ? 0.3 : 0.5;
          for (const z of G.zombies) {
            if (z.hp <= 0) continue;
            const d = dist(p.x, p.y, z.x, z.y), a = Math.atan2(z.y - p.y, z.x - p.x);
            if (d < 38 && Math.abs(angDiff(a, ang)) < 1.15) hitZombie(p, z, 18, Math.cos(a) * 90, Math.sin(a) * 90);
          }
          if (tg.kind === 'frank' || dist(p.x, p.y, G.frank.x, G.frank.y) < 56) hitFrank(p, 18);
        }
      }
    } else if (p.cls === 'shooter') {
      if (p.burst > 0 && p.roll <= 0) {
        p.burstT -= dt;
        if (p.burstT <= 0) { p.burst--; p.burstT = 0.08; const tg = nearestTarget(p, 300); if (tg) fire(p, tg, 1); }
      } else if (p.atkT <= 0 && p.charging <= 0) {
        const tg = nearestTarget(p, 270);
        if (tg) { fire(p, tg, p.shot.n); p.atkT = pw ? 0.31 : 0.52; }
      }
    } else {                                       // rider: the bike's spikes hurt whatever it rides into (more when fast)
      const sp = Math.hypot(vx, vy), now = G.t;
      if (sp > 40) for (const z of G.zombies) {
        if (z.hp <= 0 || dist(p.x, p.y, z.x, z.y) > 21) continue;
        if ((p.contact.get(z) || 0) > now) continue;
        p.contact.set(z, now + (pw ? 0.2 : 0.35));
        const a = Math.atan2(z.y - p.y, z.x - p.x); hitZombie(p, z, (5 + sp / 25) * 1.5, Math.cos(a) * 70, Math.sin(a) * 70);
      }
      if (sp > 40 && dist(p.x, p.y, G.frank.x, G.frank.y) < 44 && (p.contact.get('frank') || 0) <= now) { p.contact.set('frank', now + (pw ? 0.24 : 0.4)); hitFrank(p, 15); }
    }
  }
  const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
  function pushOutOfFrank(o) {
    const f = G.frank, dx = o.x - f.x, dy = (o.y - f.y) * 1.6, d = Math.hypot(dx, dy), min = 38;   // he is bigger
    if (d < min) { const k = d ? min / d : 1; o.x = f.x + (d ? dx * k : min); o.y = f.y + (d ? dy * k : 0) / 1.6; }
  }
  function fire(p, tg, n) {
    const s = p.shot, base = Math.atan2(tg.y - (p.y - 14), tg.x - p.x);
    for (let i = 0; i < n; i++) {
      const off = n > 1 ? (i - (n - 1) / 2) * (s.spread || 0.12) : 0, a = base + off;
      G.shots.push({ owner: p, kind: s.kind, x: p.x, y: p.y - 14, vx: Math.cos(a) * s.speed, vy: Math.sin(a) * s.speed, r: s.r, dmg: s.dmg * 1.15,
        life: 1.6, pierce: s.pierce || 1, homing: s.homing || 0, target: tg, hit: new Set(), spin: 0, t: 0 });
    }
  }
  // the Shooter's big shot travels along the ground (drawn 14 px up) and explodes on the first thing it meets
  function fireBig(p) {
    p.charging = 0;
    G.bigs.push({ owner: p, x: p.x, y: p.y, vx: Math.cos(p.aim) * BIG.speed, vy: Math.sin(p.aim) * BIG.speed, went: 0, mul: p.protected ? BIG.bonus : 1 });
    if (p.protected) G.fx.push({ type: 'num', x: p.x, y: p.y - 40, text: L().protect, color: '#6fe36a', age: 0, dur: 1.1 });
  }
  function updateBigs(dt) {
    const f = G.frank;
    for (const b of G.bigs) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.went += BIG.speed * dt;
      let boom = b.went >= BIG.range || b.x < LEFT || b.x > RIGHT || b.y < TOP || b.y > BOT + 6;
      if (!boom && Math.hypot(b.x - f.x, (b.y - f.y) / 0.6) < 30) boom = true;
      if (!boom) for (const z of G.zombies) if (z.hp > 0 && dist(b.x, b.y, z.x, z.y) < 12) { boom = true; break; }
      if (!boom) continue;
      b.done = true;
      for (const z of G.zombies) if (z.hp > 0 && Math.hypot(z.x - b.x, (z.y - b.y) / 0.6) < BIG.r) {
        const a = Math.atan2(z.y - b.y, z.x - b.x); hitZombie(b.owner, z, BIG.zombie * b.mul, Math.cos(a) * 180, Math.sin(a) * 180);
      }
      if (Math.hypot(f.x - b.x, (f.y - b.y) / 0.6) < BIG.r + 24) hitFrank(b.owner, BIG.frank * b.mul);
      G.fx.push({ type: 'boom', x: b.x, y: b.y, r: BIG.r, age: 0, dur: 0.6 }); G.shake = Math.max(G.shake, 0.2);
    }
    G.bigs = G.bigs.filter(b => !b.done);
  }
  function updateShots(dt) {
    const f = G.frank;
    for (const s of G.shots) {
      s.t += dt; s.life -= dt; s.spin += dt * 14;
      if (s.homing && s.target) {
        const tx = s.target.kind === 'frank' ? f.x : s.target.z.x, ty = s.target.kind === 'frank' ? f.y - 50 : s.target.z.y - 12;
        const want = Math.atan2(ty - s.y, tx - s.x), cur = Math.atan2(s.vy, s.vx), sp = Math.hypot(s.vx, s.vy);
        const na = cur + Math.max(-s.homing * dt, Math.min(s.homing * dt, angDiff(want, cur)));
        s.vx = Math.cos(na) * sp; s.vy = Math.sin(na) * sp;
      }
      s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.x < -20 || s.x > W + 20 || s.y < -20 || s.y > H + 20) s.life = 0;
      for (const z of G.zombies) {
        if (s.life <= 0) break;
        if (z.hp <= 0 || s.hit.has(z)) continue;
        if (dist(s.x, s.y, z.x, z.y - 12) < s.r + 8) { s.hit.add(z); hitZombie(s.owner, z, s.dmg, s.vx * 0.15, s.vy * 0.15); if (--s.pierce <= 0) s.life = 0; }
      }
      if (s.life > 0 && f.hp > 0 && !s.hit.has('frank') && dist(s.x, s.y, f.x, f.y - 50) < s.r + 38) { s.hit.add('frank'); hitFrank(s.owner, s.dmg); if (--s.pierce <= 0) s.life = 0; }
    }
    G.shots = G.shots.filter(s => s.life > 0);
  }

  // ---------- Frank ----------
  const standing = () => G.players.filter(p => !p.down && !p.out);
  function frankTarget() {
    let best = null, bd = Infinity;
    for (const p of standing()) { const d = dist(p.x, p.y, G.frank.x, G.frank.y); if (d < bd) { bd = d; best = p; } }
    return best;
  }
  function startAttack(phase) {
    const f = G.frank, tg = frankTarget(), rage = phase === 3;
    const pools = { 1: ['stomp', 'stomp', 'summon'], 2: ['stomp', 'goo', 'slam', 'zap', 'charge', 'summon'], 3: ['stomp', 'goo', 'zap', 'slam', 'charge', 'goo', 'charge', 'zap'] };
    let type = pools[phase][Math.floor(Math.random() * pools[phase].length)];
    if (f.lastType === type && type !== 'goo') type = pools[phase][Math.floor(Math.random() * pools[phase].length)];   // fewer repeats
    if (!tg) type = 'summon';
    f.lastType = type;
    const a = { type, t: 0, fired: false, rage };
    if (type === 'stomp') Object.assign(a, { warn: rage ? 0.75 : 1.1, after: 0.5, x: f.x, y: f.y, r: 78 });
    else if (type === 'summon') Object.assign(a, { warn: 0.6, after: 0.4 });
    else if (type === 'zap') Object.assign(a, { warn: 0.8, after: (rage ? 6 : 4) * 0.4 + 0.8, n: rage ? 6 : 4, k: 0, strikes: [] });
    else if (type === 'goo') {
      const spots = [];
      for (const p of standing()) { spots.push({ x: p.x + rnd(-10, 10), y: p.y + rnd(-6, 6) }); if (phase >= 2) spots.push({ x: p.x + rnd(-45, 45), y: p.y + rnd(-25, 25) }); }
      for (let i = 0; i < (rage ? 3 : 1); i++) spots.push({ x: rnd(60, 420), y: rnd(100, 280) });
      spots.forEach(s => { s.x = Math.max(LEFT, Math.min(RIGHT, s.x)); s.y = Math.max(TOP + 10, Math.min(BOT, s.y)); s.r = 22; });
      Object.assign(a, { warn: rage ? 1.1 : 1.4, after: 0.3, spots });
    } else {                                     // slam / charge: a line toward the target
      const ang = Math.atan2(tg.y - f.y, tg.x - f.x);
      const len = type === 'slam' ? 170 : 280;
      Object.assign(a, { warn: type === 'slam' ? (rage ? 0.7 : 1.0) : (rage ? 0.7 : 0.9), after: type === 'slam' ? 0.5 : 0.3, ang, len, width: type === 'slam' ? 36 : 40 });
    }
    f.atk = a;
  }
  function fireAttack(a) {
    const f = G.frank;
    if (a.type === 'stomp') {
      for (const p of standing()) { const dx = p.x - a.x, dy = (p.y - a.y) / 0.6; if (Math.hypot(dx, dy) < a.r) hurt(p, 22, a.x, a.y, 260, 'stomp'); }
      G.fx.push({ type: 'shock', x: a.x, y: a.y, r: a.r, age: 0, dur: 0.5 }); G.shake = 0.3;
    } else if (a.type === 'summon') {
      for (let i = 0; i < (a.rage ? 5 : 3); i++) spawnZombie('walker');
    } else if (a.type === 'goo') {
      for (const s of a.spots) {
        for (const p of standing()) { const dx = p.x - s.x, dy = (p.y - s.y) / 0.6; if (Math.hypot(dx, dy) < s.r) hurt(p, 14, s.x, s.y, 80, 'goo'); }
        G.puddles.push({ x: s.x, y: s.y, r: 22, life: 6, max: 6, dps: 7 });
      }
    } else if (a.type === 'slam') {
      for (const p of standing()) if (inLine(p, f.x, f.y, a.ang, a.len, a.width)) hurt(p, 28, f.x, f.y, 220, 'slam');
      for (let i = 1; i <= 5; i++) G.fx.push({ type: 'dust', x: f.x + Math.cos(a.ang) * a.len * i / 5, y: f.y + Math.sin(a.ang) * a.len * i / 5, age: 0, dur: 0.5 });
      G.shake = 0.35;
    } else if (a.type === 'charge') {
      f.charge = { vx: Math.cos(a.ang) * 330, vy: Math.sin(a.ang) * 330, t: a.len / 330, hit: new Set() };
      a.after = a.len / 330 + 0.3;
    }
  }
  // Zap: every 0.4 s a lightning mark appears under each standing player; it lands 0.7 s later
  const ZAP_WARN = 0.7, ZAP_R = 17;
  function zapTick(a) {
    const since = a.t - a.warn;
    while (a.k < a.n && since >= a.k * 0.4) {
      a.k++;
      for (const p of standing()) a.strikes.push({ x: Math.max(LEFT, Math.min(RIGHT, p.x + rnd(-5, 5))), y: Math.max(TOP + 4, Math.min(BOT, p.y + rnd(-3, 3))), at: a.t + ZAP_WARN, done: false });
    }
    for (const s of a.strikes) {
      if (s.done || a.t < s.at) continue;
      s.done = true;
      for (const p of standing()) if (Math.hypot(p.x - s.x, (p.y - s.y) / 0.6) < ZAP_R) hurt(p, 15, s.x, s.y, 90, 'zap');
      G.fx.push({ type: 'strike', x: s.x, y: s.y, seed: Math.floor(Math.random() * 999), age: 0, dur: 0.45 });
    }
  }
  function inLine(p, x, y, ang, len, width) {
    const dx = p.x - x, dy = p.y - y, along = dx * Math.cos(ang) + dy * Math.sin(ang), across = -dx * Math.sin(ang) + dy * Math.cos(ang);
    return along > 0 && along < len && Math.abs(across) < width / 2;
  }
  function updateFrank(dt) {
    const f = G.frank, phase = phaseOf(G.t);
    f.anim += dt; f.flash = Math.max(0, f.flash - dt);
    if (f.hp <= 0) return;
    if (f.charge) {
      const c = f.charge; c.t -= dt;
      const wx = f.x + c.vx * dt, wy = f.y + c.vy * dt;
      f.x = Math.max(LEFT + 20, Math.min(RIGHT - 20, wx)); f.y = Math.max(TOP + 20, Math.min(BOT - 10, wy));
      for (const p of standing()) if (!c.hit.has(p) && dist(p.x, p.y, f.x, f.y) < 34) { c.hit.add(p); hurt(p, 24, f.x, f.y, 300, 'charge'); }
      for (const z of G.zombies) if (dist(z.x, z.y, f.x, f.y) < 30) { const a = Math.atan2(z.y - f.y, z.x - f.x); z.kvx += Math.cos(a) * 30; z.kvy += Math.sin(a) * 30; }
      if (wx !== f.x || wy !== f.y) {                // he ran into the wall: CRASH, dizzy for a while
        f.charge = null; f.atk = null; f.stun = 2.6; f.next = 1.2;
        G.fx.push({ type: 'shock', x: f.x, y: f.y, r: 60, age: 0, dur: 0.5 });
        G.fx.push({ type: 'num', x: f.x, y: f.y - 100, text: L().crash, color: '#ffd166', age: 0, dur: 1 });
        G.shake = 0.4;
      } else if (c.t <= 0) f.charge = null;
    }
    if (f.stun > 0) { f.stun = Math.max(0, f.stun - dt); return; }
    if (f.atk) {
      const a = f.atk; a.t += dt;
      if (!a.fired && a.t >= a.warn) { a.fired = true; fireAttack(a); }
      if (a.fired && a.type === 'zap') zapTick(a);
      if (a.fired && a.t >= a.warn + a.after && !f.charge) { f.atk = null; f.next = phase === 1 ? 3.0 : phase === 2 ? 2.3 : 1.6; }
      return;
    }
    const tg = frankTarget();
    if (tg) {                                      // lumber toward the nearest player
      const d = dist(tg.x, tg.y, f.x, f.y);
      if (d > 52) { const sp = phase === 3 ? 24 : 16; f.x += (tg.x - f.x) / d * sp * dt; f.y += (tg.y - f.y) / d * sp * dt; f.step += dt; }
    }
    f.y = Math.max(TOP + 20, f.y);
    f.next -= dt;
    if (f.next <= 0) startAttack(phase);
  }

  // ---------- zombies ----------
  function spawnZombie(kind, force = false) {
    if (G.zombies.length >= MAX_ZOMBIES && !force) return;
    const side = Math.floor(Math.random() * 3);
    const x = side === 0 ? LEFT - 4 : side === 1 ? RIGHT + 4 : rnd(LEFT, RIGHT);
    const y = side === 2 ? BOT + 6 : rnd(TOP + 10, BOT);
    const t = ZT[kind], hpMul = 1 + (phaseOf(G.t) - 1) * 0.25;
    G.zombies.push({ id: ++G.zid, kind, x, y, hp: t.hp * hpMul, maxHp: t.hp * hpMul, anim: Math.random() * 4, flash: 0, kvx: 0, kvy: 0, hitT: 0, spitT: rnd(1.5, 3), spitAnim: 0, face: 1 });
  }
  function spawnWaves(dt) {
    const ph = phaseOf(G.t), n = G.players.length, mul = 0.6 + 0.4 * n;
    const every = { 1: { walker: 3.2 }, 2: { walker: 2.2, runner: 4.5, spitter: 8 }, 3: { walker: 1.4, runner: 2.6, spitter: 5.5 } }[ph];
    for (const k of ['walker', 'runner', 'spitter']) {
      if (!every[k]) continue;
      G.spawn[k] -= dt * mul;
      if (G.spawn[k] <= 0) { G.spawn[k] = every[k] * rnd(0.8, 1.2); spawnZombie(k); }
    }
  }
  function updateZombies(dt) {
    const st = standing();
    for (const z of G.zombies) {
      if (z.hp <= 0) continue;
      const t = ZT[z.kind];
      z.flash = Math.max(0, z.flash - dt); z.hitT -= dt; z.spitAnim = Math.max(0, z.spitAnim - dt);
      // target: a guarding Fighter nearby pulls zombies in; otherwise the nearest standing player
      let tg = null, bd = Infinity;
      for (const p of st) { const d = dist(p.x, p.y, z.x, z.y) - (p.guard > 0 && dist(p.x, p.y, z.x, z.y) < 140 ? 1000 : 0); if (d < bd) { bd = d; tg = p; } }
      let vx = 0, vy = 0;
      if (tg) {
        const d = dist(tg.x, tg.y, z.x, z.y), ux = (tg.x - z.x) / (d || 1), uy = (tg.y - z.y) / (d || 1);
        if (z.kind === 'spitter') {
          if (d > 150) { vx = ux * t.speed; vy = uy * t.speed; } else if (d < 100) { vx = -ux * t.speed; vy = -uy * t.speed; }
          z.spitT -= dt;
          if (z.spitT <= 0 && d < 200) {
            z.spitT = rnd(2.8, 3.6); z.spitAnim = 0.4;
            const a = Math.atan2(tg.y - 10 - (z.y - 16), tg.x - z.x);
            G.spits.push({ x: z.x + Math.cos(a) * 8, y: z.y - 16, vx: Math.cos(a) * 120, vy: Math.sin(a) * 120, life: 2.2, ang: a });
          }
        } else {
          const pull = tg.guard > 0 ? 1.4 : 1;
          vx = ux * t.speed * pull; vy = uy * t.speed * pull;
          const fastBike = tg.cls === 'rider' && (tg.speedNow || 0) > 60;          // a speeding bike can't be bitten
          if (d < 14 && z.hitT <= 0 && !fastBike) { z.hitT = 0.9; hurt(tg, t.dmg, z.x, z.y, 60, z.kind); }
        }
      }
      if (Math.abs(vx) > 1) z.face = vx < 0 ? -1 : 1;
      z.x += (vx + z.kvx) * dt; z.y += (vy + z.kvy) * dt;
      z.kvx *= Math.pow(0.01, dt); z.kvy *= Math.pow(0.01, dt);
      z.x = Math.max(LEFT - 6, Math.min(RIGHT + 6, z.x)); z.y = Math.max(TOP, Math.min(BOT + 8, z.y));
      z.anim += dt * (z.kind === 'runner' ? 10 : 5);
      pushOutOfFrank(z);
    }
    // keep them from stacking on one spot
    for (let i = 0; i < G.zombies.length; i++) for (let j = i + 1; j < G.zombies.length; j++) {
      const a = G.zombies[i], b = G.zombies[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d > 0 && d < 12) { const k = (12 - d) / 2 / d; a.x -= dx * k; a.y -= dy * k; b.x += dx * k; b.y += dy * k; }
    }
    G.zombies = G.zombies.filter(z => z.hp > 0);
  }
  function updateSpits(dt) {
    for (const s of G.spits) {
      s.life -= dt; s.x += s.vx * dt; s.y += s.vy * dt;
      for (const p of standing()) if (dist(p.x, p.y - 12, s.x, s.y) < 11) { hurt(p, 8, s.x, s.y, 50, 'spit'); s.life = 0; G.puddles.push({ x: p.x, y: p.y, r: 12, life: 3, max: 3, dps: 5 }); break; }
      if (s.life <= 0 && s.life > -1) { /* hit or fell */ }
    }
    for (const s of G.spits) if (s.life <= 0 && !s.landed) { s.landed = true; if (s.y > TOP) G.puddles.push({ x: s.x, y: s.y + 10, r: 12, life: 3, max: 3, dps: 5 }); }
    G.spits = G.spits.filter(s => s.life > 0);
  }
  function updatePuddles(dt) {
    for (const u of G.puddles) {
      u.life -= dt;
      for (const p of standing()) { const dx = p.x - u.x, dy = (p.y - u.y) / 0.55; if (Math.hypot(dx, dy) < u.r) drain(p, u.dps * dt); }
    }
    G.puddles = G.puddles.filter(u => u.life > 0);
  }

  // ---------- the Tesla coil (team objective) ----------
  // A coil pad appears now and then, away from Frank. Standing on it charges it (faster with more people on it);
  // when full, lightning hits Frank for a slice of his health and he is dizzy for 3 s (+50% damage).
  function spawnCoil() {
    const f = G.frank;
    let x = 240, y = 200;
    for (let i = 0; i < 20; i++) { x = rnd(LEFT + 40, RIGHT - 40); y = rnd(TOP + 40, BOT - 20); if (Math.hypot(x - f.x, y - f.y) > 130) break; }
    G.coil = { x, y, charge: 0, life: COIL.life, on: 0 };
  }
  function updateCoil(dt) {
    if (!G.coil) { G.coilNext -= dt; if (G.coilNext <= 0 && G.t < DUR - 8) spawnCoil(); return; }
    const c = G.coil, f = G.frank;
    c.life -= dt;
    const on = standing().filter(p => Math.hypot(p.x - c.x, (p.y - c.y) / 0.6) < COIL.r);
    c.on = on.length;
    if (on.length) c.charge = Math.min(1, c.charge + dt * COIL.rate * on.length);
    else c.charge = Math.max(0, c.charge - dt * 0.04);
    if (c.charge >= 1) {                          // ZAP: the people on the pad share the credit
      const d = f.maxHp * COIL.dmg / G.bonus / on.length;
      for (const p of on) hitFrank(p, d);
      f.stun = COIL.stun; f.atk = null; f.charge = null; f.next = 1.2;
      G.fx.push({ type: 'coilzap', x: c.x, y: c.y - 46, x2: f.x, y2: f.y - 60, seed: Math.floor(Math.random() * 999), age: 0, dur: 0.7 });
      G.fx.push({ type: 'shock', x: f.x, y: f.y, r: 80, age: 0, dur: 0.6 });
      G.fx.push({ type: 'num', x: f.x, y: f.y - 104, text: L().coilZap, color: '#ffe14a', age: 0, dur: 1.2 });
      G.shake = 0.4;
      G.coil = null; G.coilNext = COIL.every;
    } else if (c.life <= 0) { G.coil = null; G.coilNext = COIL.every * 0.5; }
  }

  // ---------- the round ----------
  function update(dt) {
    if (G.over) { G.endT += dt; G.fx.forEach(e => { e.age += dt; }); G.fx = G.fx.filter(e => e.age < e.dur); return; }
    G.t += dt;
    const ph = phaseOf(G.t);
    if (ph !== G.lastPhase) {
      G.lastPhase = ph; G.banner = { text: [L().m1, L().m2, L().m3][ph - 1], t: 2.2, rage: ph === 3 };
      if (ph > 1) for (let i = 0; i < (G.players.length > 2 ? 2 : 1); i++) spawnZombie('brute', true);   // each new minute brings a Brute
    }
    G.banner.t -= dt; G.shake = Math.max(0, G.shake - dt);
    for (const p of G.players) updatePlayer(p, dt);
    updateFrank(dt); spawnWaves(dt); updateZombies(dt); updateShots(dt); updateBigs(dt); updateSpits(dt); updatePuddles(dt);
    updateCoil(dt); updatePickups(dt);
    G.fx.forEach(e => { e.age += dt; }); G.fx = G.fx.filter(e => e.age < e.dur);
    if (G.t >= DUR) end('time');
    else if (!G.players.some(p => !p.down && !p.out)) {
      // everyone is down: over at once when nobody could ever revive (solo, or all are out)
      end('down');
    }
  }
  function end(reason) {
    if (G.over) return;
    G.over = true; G.reason = reason; G.endT = 0;
    if (reason === 'win') G.fx.push({ type: 'shock', x: G.frank.x, y: G.frank.y, r: 120, age: 0, dur: 0.9 });
    setTimeout(showResult, 1400);
  }

  // ---------- input ----------
  const keys = {};
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase(); keys[k] = true;
    if (k.startsWith('arrow') || k === ' ') e.preventDefault();
    if ((k === ' ' || k === 'k' || k === 'j') && G && state === 'play' && !held()) pressSkill();
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  const touch = VALPTouch.isTouch;
  const joy = { on: false, id: null, bx: 0, by: 0, x: 0, y: 0 };
  const ghost = touch ? VALPTouch.ghost() : null;     // "drag here to move", until you start dragging
  // the stick you are dragging, drawn over everything (so it also shows outside the arena on an upright phone)
  const joyRing = touch ? (() => {
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;z-index:8;pointer-events:none;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.45);display:none';
    const k = document.createElement('div');
    k.style.cssText = 'position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(255,209,102,.9)';
    el.appendChild(k); document.body.appendChild(el);
    return { show(on) { el.style.display = on ? 'block' : 'none'; },
      at(bx, by, x, y) { el.style.left = bx + 'px'; el.style.top = by + 'px'; const dx = x - bx, dy = y - by, l = Math.hypot(dx, dy), m = l > 40 ? 40 / l : 1; k.style.transform = `translate(${dx * m}px, ${dy * m}px)`; } };
  })() : null;
  if (ghost) ghost.show(false);
  // drag anywhere that is not a button: on the arena, or on the empty space around it (a phone held upright)
  addEventListener('pointerdown', e => {
    if (state !== 'play' || joy.on) return;
    if (e.target !== cv && e.target !== document.body && e.target !== document.documentElement) return;
    const left = VALPTouch.settings().left;          // left-hand mode: move on the right side, skill button on the left
    if (left ? e.clientX < innerWidth * 0.35 : e.clientX > innerWidth * 0.65) return;
    joy.on = true; joy.id = e.pointerId; joy.bx = joy.x = e.clientX; joy.by = joy.y = e.clientY;
  });
  addEventListener('pointermove', e => { if (joy.on && e.pointerId === joy.id) { joy.x = e.clientX; joy.y = e.clientY; } });
  const joyEnd = e => { if (e.pointerId === joy.id) joy.on = false; };
  addEventListener('pointerup', joyEnd); addEventListener('pointercancel', joyEnd);
  const skillBtn = $('skillBtn');
  skillBtn.addEventListener('pointerdown', e => { e.preventDefault(); if (G && state === 'play' && !held()) { VALPTouch.buzz(20); pressSkill(); } });
  skillBtn.addEventListener('contextmenu', e => e.preventDefault());
  function pressSkill() { if (mode === 'guest') skSeq++; else myP().input.skill = true; }
  function readInput(p) {
    let mx = 0, my = 0;
    if (keys['a'] || keys['arrowleft']) mx--; if (keys['d'] || keys['arrowright']) mx++;
    if (keys['w'] || keys['arrowup']) my--; if (keys['s'] || keys['arrowdown']) my++;
    if (joy.on) { const jx = (joy.x - joy.bx) / 40, jy = (joy.y - joy.by) / 40; if (Math.hypot(jx, jy) > 0.2) { mx += jx; my += jy; } }
    p.input.mx = mx; p.input.my = my;
  }
  // a simple bot for testing (?bot=1): keeps a sensible distance and steps out of red warnings
  function botInput(p) {
    const f = G.frank; let mx = 0, my = 0;
    const want = p.cls === 'fighter' ? 40 : p.cls === 'shooter' ? 130 : 90;
    const d = dist(p.x, p.y, f.x, f.y);
    if (p.cls === 'rider') { const a = Math.atan2(p.y - f.y, p.x - f.x) + (d > 40 ? 3.0 : 1.7); mx = Math.cos(a); my = Math.sin(a); }
    else { mx = (f.x - p.x) / d * (d > want ? 1 : -1); my = (f.y - p.y) / d * (d > want ? 1 : -1); }
    const a = f.atk;
    if (a && !a.fired) {
      if (a.type === 'stomp' && Math.hypot(p.x - a.x, (p.y - a.y) / 0.6) < a.r + 10) { mx = (p.x - a.x) / d; my = (p.y - a.y) / d; }
      if ((a.type === 'slam' || a.type === 'charge') && inLine(p, f.x, f.y, a.ang, a.len, a.width + 16)) { mx = -Math.sin(a.ang); my = Math.cos(a.ang); }
      if (a.type === 'goo') for (const s of a.spots) if (dist(p.x, p.y, s.x, s.y) < 30) { mx = (p.x - s.x) || 1; my = (p.y - s.y); }
    }
    for (const u of G.puddles) if (dist(p.x, p.y, u.x, u.y) < u.r + 6) { mx += (p.x - u.x) / 10; my += (p.y - u.y) / 10; }
    if (p.cls !== 'rider') for (const z of G.zombies) {                     // step away from zombies that get close
      const d2 = dist(p.x, p.y, z.x, z.y), keep = p.cls === 'fighter' ? 16 : 45;
      if (d2 < keep && d2 > 0) { mx += (p.x - z.x) / d2 * 1.5; my += (p.y - z.y) / d2 * 1.5; }
    }
    if (p.y > BOT - 10) my = -1; if (p.y < TOP + 10) my = 1; if (p.x < LEFT + 10) mx = 1; if (p.x > RIGHT - 10) mx = -1;
    if (p.cls === 'shooter' && p.charging > 0) { mx = (f.x - p.x) / d; my = (f.y - p.y) / d; }
    const c = G.coil;                                                        // go stand on the Tesla coil (unless something is about to land)
    if (c && !(a && !a.fired)) { const dc = dist(p.x, p.y, c.x, c.y); if (dc > 10) { mx = (c.x - p.x) / dc; my = (c.y - p.y) / dc; } else { mx = 0; my = 0; } }
    if (f.stun > 0 && p.cls === 'fighter') { mx = (f.x - p.x) / d; my = (f.y - p.y) / d; }
    for (const k of G.pickups) if (dist(p.x, p.y, k.x, k.y) < 60 && (k.kind === 'power' || p.hp < p.maxHp * 0.7)) { const dk = dist(p.x, p.y, k.x, k.y) || 1; mx = (k.x - p.x) / dk; my = (k.y - p.y) / dk; break; }
    if (a && a.type === 'zap' && a.fired) {                                  // lightning: keep moving, away from the marks
      let ex = 0, ey = 0; for (const s of a.strikes) if (!s.done && dist(p.x, p.y, s.x, s.y) < 26) { ex += p.x - s.x; ey += p.y - s.y; }
      if (ex || ey) { const l = Math.hypot(ex, ey); mx = ex / l; my = ey / l; } else if (Math.hypot(mx, my) < 0.3) { mx = Math.cos(G.t * 2); my = Math.sin(G.t * 2); }
    }
    p.input.mx = mx; p.input.my = my;
    const shooterOk = p.cls !== 'shooter' || (d > 90 && d < 220 && !(a && !a.fired));
    if (p.skillCd <= 0 && shooterOk && (p.cls !== 'fighter' || p.hp < p.maxHp * 0.6)) p.input.skill = true;
  }

  // ---------- drawing ----------
  let scale = 1, dpr = 1;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    // on a phone the skill button gets room at the side (landscape) or below the arena (upright): js/touchpad.js
    scale = VALPTouch.place(cv, W, H, { side: 108, bottom: 120, top: 52 });
    cv.width = Math.round(W * scale * dpr); cv.height = Math.round(H * scale * dpr);
  }
  addEventListener('resize', resize); resize();
  VALPTouch.onChange(resize);
  VALPTouch.preferLandscape();

  // Fighter's sword and shield: [sword hand x,y, idle angle, shield x,y, gear behind the body?] for each facing
  const GEAR = { 0: [-9, -11, -Math.PI / 2 - 0.4, 9, -10, false], 3: [9, -11, -Math.PI / 2 + 0.4, -9, -10, true],
    1: [-8, -11, -Math.PI / 2 - 0.6, 5, -11, false], 2: [8, -11, -Math.PI / 2 + 0.6, -5, -11, false] };
  function drawSword(p) {
    const [hx, hy, idle] = GEAR[p.dir];
    const ang = p.swing ? p.swing.ang - 1.2 + 2.4 * Math.min(1, p.swing.age / 0.25 * 1.6) : idle;
    RaidArt.sword(ctx, p.x + hx, p.y + hy, ang, p.swing ? 15 : 12);
  }
  function drawBuckler(p) { const g = GEAR[p.dir]; RaidArt.buckler(ctx, p.x + g[3], p.y + g[4], p.blockFx / 0.35); }
  // how far the big shot can fly before it leaves the arena (it explodes there)
  function aimReach(p) {
    const cx = Math.cos(p.aim), cy = Math.sin(p.aim); let len = BIG.range;
    if (cx > 0.001) len = Math.min(len, (RIGHT - p.x) / cx); if (cx < -0.001) len = Math.min(len, (LEFT - p.x) / cx);
    if (cy > 0.001) len = Math.min(len, (BOT + 6 - p.y) / cy); if (cy < -0.001) len = Math.min(len, (TOP - p.y) / cy);
    return Math.max(12, len);
  }
  function drawShadow(x, y, rx, ry = rx * 0.35) { ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); }
  function drawPlayer(p, t) {
    if (p.down) {
      drawShadow(p.x, p.y, 14);
      ctx.globalAlpha = p.out ? 0.45 : 1;
      ctx.drawImage(p.look.downed, Math.round(p.x - 16), Math.round(p.y - 30));
      ctx.globalAlpha = 1;
      if (!p.out && G.players.length > 1) RaidArt.drawRevive(ctx, p.x, p.y - 22, t, p.revive, lang);
      return;
    }
    if (p.inv > 0 && p.blockFx <= 0 && Math.floor(t * 20) % 2) ctx.globalAlpha = 0.5;
    if (p.cls === 'rider') {
      drawShadow(p.x, p.y, 20, 5);
      if (p.charge > 0) RaidArt.chargeTrail(ctx, p.x, p.y - 12, Math.atan2(p.cvy, p.cvx), t);
      ctx.save(); ctx.translate(Math.round(p.x), Math.round(p.y)); if (p.face < 0) ctx.scale(-1, 1);
      const bob = p.moving ? Math.round(Math.sin(p.anim * 2)) : 0;
      ctx.drawImage(p.look.still, 0, 0, F, 22, -25, -38 + bob, F, 22);
      if (IMG.bike) ctx.drawImage(IMG.bike, (Math.floor(p.anim) % 2) * 48, 0, 48, 28, -24, -28, 48, 28);
      RaidArt.bikeSpikes(ctx, Math.floor(p.anim) % 2);
      ctx.restore();
    } else {
      drawShadow(p.x, p.y, 10);
      const fighter = p.cls === 'fighter', back = fighter && GEAR[p.dir][5], side = p.dir === 1 || p.dir === 2;
      if (back) { drawSword(p); drawBuckler(p); }                     // seen from behind: gear behind the body
      else if (fighter && side) drawBuckler(p);                       // side view: shield on the far arm
      const frame = p.moving ? CYCLE[Math.floor(p.anim) % 4] : 0;
      if (p.look.sheet) ctx.drawImage(p.look.sheet, frame * F, p.dir * F, F, F, Math.round(p.x - 16), Math.round(p.y - 31), F, F);
      else ctx.drawImage(p.look.still, Math.round(p.x - 16), Math.round(p.y - 31));
      if (fighter && !back) { if (!side) drawBuckler(p); drawSword(p); }
      if (p.swing) RaidArt.swing(ctx, p.x, p.y - 12, p.swing.ang, p.swing.age / 0.25, 22);
      if (p.guard > 0) RaidArt.shield(ctx, p.x, p.y - 14, t, 19);
      if (p.charging > 0) RaidArt.chargeGlow(ctx, p.x, p.y - 14, 1 - p.charging / BIG.charge, t);
    }
    if (p.power > 0) RaidArt.powerAura(ctx, p.x, p.y, t);
    if (G.players.length > 1 && !p.down) txt(p.name, p.x, p.y - (p.cls === 'rider' ? 44 : 38), 6, p === myP() ? '#ffd166' : '#b4ef8e');
    if (p.cls !== 'fighter' && guarded(p)) RaidArt.shield(ctx, p.x, p.y - 14, t, p.cls === 'rider' ? 24 : 16);   // safe in a Guard circle
    ctx.globalAlpha = 1;
  }
  function drawZombie(z) {
    const img = IMG[z.kind]; if (!img) return;
    const big = z.kind === 'brute', s = big ? 1.5 : 0.85, sz = F * s;
    drawShadow(z.x, z.y, big ? 14 : 8);
    const frame = z.kind === 'spitter' && z.spitAnim > 0 ? 2 : [0, 1, 0, 2][Math.floor(z.anim) % 4];
    ctx.save(); ctx.translate(Math.round(z.x), Math.round(z.y)); if (z.face < 0) ctx.scale(-1, 1);
    if (z.flash > 0) ctx.filter = 'brightness(2.2)';
    ctx.drawImage(img, frame * F, 0, F, F, -sz / 2, -sz + 1, sz, sz);
    ctx.restore();
    const bw = big ? 30 : 18, by = big ? z.y - 50 : z.y - 30;
    if (z.hp < z.maxHp || big) { ctx.fillStyle = '#10131b'; ctx.fillRect(z.x - bw / 2, by, bw, 3); ctx.fillStyle = big ? '#c45cff' : '#ff6b5e'; ctx.fillRect(z.x - bw / 2, by, bw * Math.max(0, z.hp / z.maxHp), 3); }
  }
  function drawFrank(t) {
    const f = G.frank, rage = phaseOf(G.t) === 3;
    const wind = f.atk && !f.atk.fired && (f.atk.type === 'slam' || f.atk.type === 'stomp');
    const img = rage ? (wind ? IMG.frankRageWind : IMG.frankRage) : (wind ? IMG.frankWind : IMG.frank);
    drawShadow(f.x, f.y, 34 * GIANT, 9 * GIANT);
    if (!img) return;
    const bob = f.charge ? 0 : Math.round(Math.sin(f.step * 5) * 1.5);
    ctx.save();
    if (f.hp <= 0) { ctx.globalAlpha = Math.max(0, 1 - G.endT); ctx.translate(f.x, f.y); ctx.rotate(Math.min(1.3, G.endT * 2)); ctx.translate(-f.x, -f.y); }
    if (f.flash > 0) ctx.filter = 'brightness(1.45)';
    if (wind && f.atk.t > f.atk.warn - 0.25) ctx.translate(rnd(-1, 1), 0);        // shaking just before it lands
    if (f.stun > 0) { ctx.translate(f.x, f.y); ctx.rotate(Math.sin(t * 6) * 0.06); ctx.translate(-f.x, -f.y); }
    const S = Math.round(96 * GIANT); ctx.drawImage(img, Math.round(f.x - S / 2), Math.round(f.y - S * 0.96 + bob), S, S);
    ctx.restore();
    if (f.stun > 0) RaidArt.dizzy(ctx, f.x, Math.max(74, f.y - 92 * GIANT), t);
    if (f.atk && f.atk.type === 'zap' && !f.atk.fired) RaidArt.neckSparks(ctx, f.x, f.y - 58 * GIANT, t);
  }
  function drawWarnings(t) {
    const a = G.frank.atk, f = G.frank;
    if (a && a.type === 'zap' && a.strikes) for (const s of a.strikes) if (!s.done) RaidArt.zapMark(ctx, s.x, s.y, ZAP_R, Math.max(0, Math.min(1, 1 - (s.at - a.t) / ZAP_WARN)), t);
    if (!a || a.fired) return;
    const pr = Math.min(1, a.t / a.warn);
    if (a.type === 'stomp') RaidArt.warnCircle(ctx, a.x, a.y, a.r, pr, t);
    else if (a.type === 'goo') a.spots.forEach(s => RaidArt.warnCircle(ctx, s.x, s.y, s.r, pr, t));
    else if (a.type === 'slam' || a.type === 'charge') RaidArt.warnLine(ctx, f.x, f.y, a.ang, a.len, a.width, pr, t);
  }
  function drawGooFlight(t) {                    // blobs fly from the tank during the last 0.7 s of the warning
    const a = G.frank.atk, f = G.frank;
    if (!a || a.type !== 'goo' || a.fired) return;
    const k = (a.t - (a.warn - 0.7)) / 0.7; if (k < 0) return;
    for (const s of a.spots) {
      const sx = f.x + 16, sy = f.y - 4;
      const x = sx + (s.x - sx) * k, y = sy + (s.y - sy) * k, h = 70 + Math.sin(k * Math.PI) * 70 - 70 * k;
      RaidArt.gooBlob(ctx, x, y, Math.max(0, h + (1 - k) * 0), t, 6);
    }
  }
  function drawShot(s) {
    ctx.save(); ctx.translate(Math.round(s.x), Math.round(s.y));
    const ang = Math.atan2(s.vy, s.vx), k = s.kind;
    if (k === 'bubble') {
      ctx.fillStyle = 'rgba(150,220,255,.5)'; ctx.beginPath(); ctx.arc(0, 0, s.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#10131b'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.fillRect(-4, -5, 2, 2);
    } else if (k === 'petals') {
      ctx.rotate(s.spin); ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.ellipse(0, 0, 5.5, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d6334a'; ctx.beginPath(); ctx.ellipse(0, 0, 4.2, 2.4, 0, 0, Math.PI * 2); ctx.fill();
    } else if (k === 'hearts') {
      const heart = sz => { ctx.beginPath(); ctx.moveTo(0, sz * 0.9); ctx.bezierCurveTo(-sz * 1.3, -sz * 0.1, -sz * 0.7, -sz * 1.1, 0, -sz * 0.4); ctx.bezierCurveTo(sz * 0.7, -sz * 1.1, sz * 1.3, -sz * 0.1, 0, sz * 0.9); ctx.closePath(); };
      ctx.fillStyle = '#10131b'; heart(7); ctx.fill(); ctx.fillStyle = '#ff6fa8'; heart(5.5); ctx.fill();
    } else if (k === 'zzz') {
      ctx.translate(0, Math.round(Math.sin(s.t * 10) * 2));
      const z = w => { ctx.beginPath(); ctx.moveTo(-4, -4); ctx.lineTo(4, -4); ctx.lineTo(-4, 4); ctx.lineTo(4, 4); ctx.lineWidth = w; ctx.stroke(); };
      ctx.strokeStyle = '#10131b'; z(4.5); ctx.strokeStyle = '#d9d2ff'; z(2);
    } else if (k === 'frogs') {
      ctx.translate(0, -Math.round(Math.abs(Math.sin(s.t * 12)) * 5)); if (s.vx < 0) ctx.scale(-1, 1);
      ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.ellipse(0, 0, 7, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-3, -4.5, 3, 0, Math.PI * 2); ctx.arc(3.5, -4.5, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#86d95a'; ctx.beginPath(); ctx.ellipse(0, 0, 5.8, 4.3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-3, -4.5, 2, 0, Math.PI * 2); ctx.arc(3.5, -4.5, 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#10131b'; ctx.fillRect(-4, -5, 1.5, 1.5); ctx.fillRect(3, -5, 1.5, 1.5);
    } else if (k === 'flames') {
      ctx.rotate(ang);
      ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-4, -8, 6, 0); ctx.quadraticCurveTo(-4, 8, -15, 0); ctx.fill();
      ctx.fillStyle = '#ff4f9a'; ctx.beginPath(); ctx.moveTo(-13, 0); ctx.quadraticCurveTo(-4, -6, 4, 0); ctx.quadraticCurveTo(-4, 6, -13, 0); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 2, 0, Math.PI * 2); ctx.fill();
    } else if (k === 'cleaver') {                // Barbie Loli's spinning cleaver
      ctx.rotate(s.spin);
      ctx.fillStyle = '#10131b'; ctx.fillRect(-7, -6, 12, 10); ctx.fillRect(4, -2, 6, 3);
      ctx.fillStyle = '#d6dce5'; ctx.fillRect(-6, -5, 10, 8); ctx.fillStyle = '#f4f8ff'; ctx.fillRect(-6, -5, 10, 2);
      ctx.fillStyle = '#8a5a2b'; ctx.fillRect(5, -1, 4, 1.5);
    } else if (k === 'carrots') {
      ctx.rotate(ang);
      ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.moveTo(9, 0); ctx.lineTo(-5, -4.5); ctx.lineTo(-5, 4.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ff8a2a'; ctx.beginPath(); ctx.moveTo(7, 0); ctx.lineTo(-4, -3); ctx.lineTo(-4, 3); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#5cb85c'; ctx.fillRect(-8, -2, 4, 1.5); ctx.fillRect(-8, 1, 4, 1.5);
    } else {                                     // ball
      ctx.rotate(s.spin);
      ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.arc(0, 0, s.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, s.r - 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1d2340'; ctx.fillRect(-2, -2, 4, 4); ctx.fillRect(-6, -1, 2, 2); ctx.fillRect(4, -1, 2, 2);
    }
    ctx.restore();
  }
  function drawFx(e, t) {
    const k = e.age / e.dur;
    if (e.type === 'shock') RaidArt.shockwave(ctx, e.x, e.y, e.r * (0.4 + 0.6 * k), k);
    else if (e.type === 'boom') RaidArt.explosion(ctx, e.x, e.y, e.r, k);
    else if (e.type === 'hit') RaidArt.hit(ctx, e.x, e.y, e.dmg, k, e.crit);
    else if (e.type === 'strike') RaidArt.strike(ctx, e.x, e.y, k, e.seed || 1);
    else if (e.type === 'coilzap') { if (k < 0.6) RaidArt.boltLine(ctx, e.x, e.y, e.x2, e.y2, (e.seed || 1) + Math.floor(k * 14), 5, 1 - k / 0.6); }
    else if (e.type === 'pick') { ctx.strokeStyle = e.kind === 'heal' ? `rgba(111,227,106,${1 - k})` : `rgba(255,225,74,${1 - k})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(e.x, e.y, 6 + k * 16, 0, Math.PI * 2); ctx.stroke(); }
    else if (e.type === 'trail') { ctx.globalAlpha = 1 - k; RaidArt.chargeTrail(ctx, e.x, e.y - 12, e.ang, t); ctx.globalAlpha = 1; }
    else if (e.type === 'poof' || e.type === 'dust') {
      ctx.fillStyle = e.type === 'poof' ? `rgba(160, 200, 140, ${1 - k})` : `rgba(150, 130, 100, ${1 - k})`;
      const m = e.big ? 2 : 1;
      for (let i = 0; i < 6; i++) { const a = i * 1.05; ctx.beginPath(); ctx.arc(e.x + Math.cos(a) * (4 + k * 12) * m, e.y + Math.sin(a) * (3 + k * 7) * m - k * 6, (3 + k * 3) * m, 0, Math.PI * 2); ctx.fill(); }
    } else if (e.type === 'num') {
      ctx.save(); ctx.globalAlpha = 1 - k; ctx.font = 'bold 10px Galmuri11, sans-serif'; ctx.textAlign = 'center';
      ctx.lineWidth = 3; ctx.strokeStyle = '#10131b'; ctx.fillStyle = e.color;
      ctx.strokeText(e.text, e.x, e.y - k * 14); ctx.fillText(e.text, e.x, e.y - k * 14); ctx.restore();
    }
  }
  function txt(s, x, y, size, color, align = 'center') {
    ctx.font = `bold ${size}px Galmuri11, monospace`; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.lineWidth = Math.max(3, size / 4); ctx.strokeStyle = '#10131b'; ctx.strokeText(s, x, y);
    ctx.fillStyle = color; ctx.fillText(s, x, y);
  }
  function drawHud(t) {
    const f = G.frank, rage = phaseOf(G.t) === 3, T = L(), w = WT(), p0 = myP();
    // the town's shared bar: what was left when the run began, minus what I have done so far
    const bw = 260, bx = W / 2 - bw / 2, by = 8;
    ctx.fillStyle = '#10131b'; ctx.fillRect(bx - 3, by - 3, bw + 6, 14);
    if (srv.live) {
      const left = Math.max(0, srv.maxHp - srv.dealt - (G.counts ? p0.dmgFrank : 0)), k = left / srv.maxHp;
      ctx.fillStyle = '#3a1418'; ctx.fillRect(bx, by, bw, 8);
      ctx.fillStyle = rage && Math.floor(t * 6) % 2 ? '#ff3030' : '#c45cff'; ctx.fillRect(bx, by, bw * k, 8);
      ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(bx, by, bw * k, 2);
      txt(`👹 ${w.giant}${rage ? ' ' + T.rage : ''}  ${Math.ceil(left).toLocaleString()}`, W / 2 + 20, by + 20, 9, rage ? '#ff6b5e' : '#f1d4ff');
    } else {                                          // practice: the raid's own armour bar
      ctx.fillStyle = '#3a1418'; ctx.fillRect(bx, by, bw, 8);
      ctx.fillStyle = rage && Math.floor(t * 6) % 2 ? '#ff3030' : '#7dff4a'; ctx.fillRect(bx, by, bw * f.hp / f.maxHp, 8);
      txt(`👹 ${w.giant} · ${w.practiceTag}${rage ? '  ' + T.rage : ''}`, W / 2, by + 20, 9, '#e8ffc8');
    }
    // time left
    const left = Math.max(0, DUR - G.t), ss = Math.ceil(left);
    txt(`0:${String(Math.min(59, ss)).padStart(2, '0')}`, W - 30, 16, 13, left < 10 ? '#ff6b5e' : '#ffd166');
    // me
    const p = p0, c = CLASSES[p.cls];
    const hx = 8, hy = 44;
    ctx.fillStyle = 'rgba(16,19,27,.75)'; ctx.fillRect(hx - 4, hy - 14, 150, 30);
    txt(`${c.icon} ${p.name}`, hx, hy - 6, 8, '#ffd166', 'left');
    ctx.fillStyle = '#10131b'; ctx.fillRect(hx - 1, hy + 2, 102, 8);
    ctx.fillStyle = p.hp / p.maxHp < 0.3 ? '#ff6b5e' : '#6fe36a'; ctx.fillRect(hx, hy + 3, 100 * Math.max(0, p.hp) / p.maxHp, 6);
    txt(`${Math.ceil(Math.max(0, p.hp))}`, hx + 112, hy + 6, 7, '#fff', 'left');
    // skill
    const sx = 162, sy = 48, cdMax = c.cd, ready = p.skillCd <= 0;
    ctx.fillStyle = 'rgba(16,19,27,.75)'; ctx.beginPath(); ctx.arc(sx, sy - 4, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = ready ? '#ffd166' : '#555c6e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(sx, sy - 4, 13, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - p.skillCd / cdMax)); ctx.stroke();
    txt(ready ? T.ready : String(Math.ceil(p.skillCd)), sx, sy - 4, ready ? 6 : 9, ready ? '#ffd166' : '#fff');
    txt(T.classes[p.cls].skill, sx + 26, sy - 4, 6, '#aab1c5', 'left');
    // my damage this run
    txt(`⚔ ${w.myDmg} ${Math.round(p.dmgFrank).toLocaleString()}`, W - 8, 40, 10, '#ffd166', 'right');
    if (f.stun > 0) txt(T.stunned, W / 2 + 34, by + 32, 9, Math.floor(t * 8) % 2 ? '#ffd166' : '#ffffff', 'left');
    if (p.power > 0) txt(`⚡ ${Math.ceil(p.power)}`, hx + 128, hy - 6, 7, '#ffe14a', 'left');
    if (G.banner.t > 0) txt(G.banner.text, W / 2, 110, G.banner.rage ? 20 : 14, G.banner.rage ? '#ff3030' : '#ffd166');
    if (tip.t > 0) {
      ctx.font = 'bold 8px Galmuri11, monospace'; const tw = Math.min(W - 16, ctx.measureText(tip.text).width + 16);
      ctx.globalAlpha = Math.min(1, tip.t * 2);
      ctx.fillStyle = 'rgba(16,19,27,.82)'; ctx.fillRect(W / 2 - tw / 2, H - 26, tw, 18);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 1; ctx.strokeRect(W / 2 - tw / 2 + 0.5, H - 25.5, tw - 1, 17);
      txt(tip.text, W / 2, H - 17, 8, '#fff');
      ctx.globalAlpha = 1;
    }
  }
  // ---------- tips: shown once per run, for the first few raids on a device ----------
  let tip = { text: '', t: 0 }, tipSeen = new Set(), tipQueue = [];
  const tipsOn = () => { try { return Number(localStorage.getItem('valp_wb_plays') || 0) < 6; } catch (e) { return true; } };
  function tipCheck(dt) {
    if (!G || G.over) return;
    const f = G.frank, a = f.atk, want = k => { if (!tipSeen.has(k)) { tipSeen.add(k); tipQueue.push(k); } };
    if (tipsOn()) {
      if (a && a.type !== 'summon') want(a.type);
      if (G.coil) want('coil');
      if (f.stun > 0) want('stun');
      if (G.pickups.length) want('pick');
      if (G.zombies.some(z => z.kind === 'brute')) want('brute');
    }
    const me = myP(); if (me && me.power > POWER_T - 0.2) { tipSeen.delete('power'); want('power'); }
    tip.t -= dt;
    if (tip.t <= 0 && tipQueue.length) { const k = tipQueue.shift(); tip = { text: L().tips[k], t: k === 'power' ? 1.6 : 3.2 }; }
  }
  // ---------- game feel (js/juice.js): only drawing, the raid itself is not changed ----------
  // Each effect in G.fx is "felt" once (the host makes them; guests get the same ones in the state messages).
  const juice = VALPFx.create();
  const felt = new WeakSet();
  let feltG = null, wasDown = false, lastStar = 0;
  function feel(e) {
    if (e.type === 'hit') {                                  // a hit on Frank
      if (e.crit) {
        juice.burst(e.x, e.y, 'heavy');
        juice.sparks(e.x, e.y, { n: 10, colors: ['#ffd166', '#ffffff', '#ff8a5c'], speed: 200, life: 0.35 });
        juice.shake(2, 0.12);
      } else if (clock - lastStar > 0.05) {                  // fast weapons: at most ~20 stars a second
        lastStar = clock;
        juice.burst(e.x, e.y, 'small');
        juice.sparks(e.x, e.y, { n: 4, colors: ['#ffd166', '#ffffff'], speed: 120, life: 0.25, size: 2 });
      }
    } else if (e.type === 'poof') {                          // a zombie is gone
      juice.sparks(e.x, e.y, { n: 8, colors: ['#9fd88c', '#5c8f4a', '#ffffff'], speed: 130, life: 0.4, gravity: 260 });
      juice.ring(e.x, e.y, { color: '#b4ef8e', r: 18, life: 0.25, width: 2 });
    } else if (e.type === 'boom') {                          // the Shooter's big shot
      juice.burst(e.x, e.y, 'heavy', '#ffb347');
      juice.sparks(e.x, e.y, { n: 18, colors: ['#ffb347', '#ffd166', '#ffffff'], speed: 240, life: 0.5 });
      juice.shake(4, 0.3); juice.zoom(0.04, 0.3, e.x, e.y);
    } else if (e.type === 'shock') {
      juice.dust(e.x, e.y, { n: 10, speed: 110, size: 7 });
      juice.shake(e.r >= 110 ? 7 : 4, 0.35);
      if (e.r >= 110) {                                      // Frank's health bar broke (or the raid was won)
        juice.flash('#ffffff', 0.3, 0.6); juice.zoom(0.08, 1.0, e.x, e.y - 30);
        juice.burst(e.x, e.y - 36, 'counter');
        juice.sparks(e.x, e.y - 36, { n: 30, colors: ['#ffd166', '#ffffff', '#ff6b6b'], speed: 300, life: 0.8 });
        if (mode === 'solo') { juice.hitstop(0.14); juice.slowmo(0.35, 0.9); }
        VALPTouch.buzz(80);
      }
    } else if (e.type === 'strike') {                        // Frank's lightning lands
      juice.sparks(e.x, e.y, { n: 6, colors: ['#ffe14a', '#fffbe0', '#7a5cff'], speed: 150, life: 0.3, size: 2 });
      juice.shake(1.5, 0.1);
    } else if (e.type === 'coilzap') {                       // the Tesla coil hits Frank
      juice.flash('#fff6b0', 0.35, 0.4); juice.shake(5, 0.35); juice.zoom(0.05, 0.6, e.x2, e.y2);
      juice.burst(e.x2, e.y2, 'counter', '#ffe14a');
      juice.sparks(e.x2, e.y2, { n: 24, colors: ['#ffe14a', '#ffffff', '#7a5cff'], speed: 260, life: 0.6 });
      if (mode === 'solo') juice.hitstop(0.1);
      VALPTouch.buzz(60);
    } else if (e.type === 'pick') {
      juice.sparks(e.x, e.y, { n: 10, colors: e.kind === 'heal' ? ['#6fe36a', '#ffffff'] : ['#ffe14a', '#ffffff'], speed: 120, life: 0.4, up: true });
    } else if (e.type === 'dust') {                          // Frank's slam
      juice.dust(e.x, e.y, { n: 4, speed: 90 });
    } else if (e.type === 'num' && G) {
      const me = myP(), close = me && Math.hypot(e.x - me.x, e.y + 30 - me.y) < 30;
      if (e.color === '#ff6b5e') {                           // someone got hurt
        juice.sparks(e.x, e.y + 16, { n: 6, colors: ['#ff6b5e', '#ffffff'], speed: 140, life: 0.3, size: 2 });
        if (close) { juice.flash('#ff3b3b', 0.14, 0.22); VALPTouch.buzz(25); }
      } else if (e.color === '#7ad3ff') {                    // the shield blocked it
        juice.burst(e.x, e.y + 16, 'parry');
        if (close) VALPTouch.buzz(10);
      }
    }
  }
  function feelAll() {
    if (G !== feltG) { feltG = G; juice.clear(); wasDown = false; }
    for (const e of G.fx) if (!felt.has(e)) { felt.add(e); feel(e); }
    const me = myP(), down = !!(me && me.down);
    if (down && !wasDown) {                                  // I went down
      juice.flash('#ff3b3b', 0.4, 0.45); juice.shake(6, 0.4); juice.burst(me.x, me.y - 14, 'heavy', '#ff6b6b');
      if (mode === 'solo') juice.hitstop(0.1);
      VALPTouch.buzz(90);
    } else if (!down && wasDown && me && !me.out) {          // back on my feet
      juice.ring(me.x, me.y - 10, { color: '#6fe36a', r: 40, life: 0.45, width: 3 });
      juice.sparks(me.x, me.y - 10, { n: 12, colors: ['#6fe36a', '#ffffff'], speed: 160, life: 0.5, up: true });
    }
    wasDown = down;
  }

  function render(t) {
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (G && G.shake > 0) ctx.translate(rnd(-2, 2), rnd(-2, 2));
    juice.camera(ctx, W, H);
    ctx.drawImage(bg, 0, 0);
    if (!G) return;
    feelAll();
    for (const u of G.puddles) RaidArt.puddle(ctx, u.x, u.y, u.r, t, u.life / u.max);
    if (G.coil) RaidArt.coil(ctx, G.coil.x, G.coil.y, COIL.r, G.coil.charge, t, G.coil.on > 0, G.coil.life < 4);
    for (const k of G.pickups) RaidArt.pickup(ctx, k.x, k.y, k.kind, t, k.life < 3);
    for (const p of G.players) if (p.aura > 0) RaidArt.guardArea(ctx, p.x, p.y, GUARD_R, p.aura / GUARD_SAFE, t);
    for (const p of G.players) if (p.cls === 'shooter' && !p.down && (p.charging > 0 || p.skillCd <= 0))
      RaidArt.aimLine(ctx, p.x, p.y, p.aim, p.charging > 0 ? aimReach(p) : 50, t, p.charging > 0);
    drawWarnings(t);
    const list = [];
    for (const p of G.players) list.push({ y: p.y - (p.down ? 20 : 0), d: () => drawPlayer(p, t) });
    for (const z of G.zombies) list.push({ y: z.y, d: () => drawZombie(z) });
    list.push({ y: G.frank.y, d: () => drawFrank(t) });
    list.sort((a, b) => a.y - b.y).forEach(o => o.d());
    const f = G.frank;                              // anyone standing behind Frank shows through his body
    for (const p of G.players) if (!p.down && p.y < f.y && Math.abs(p.x - f.x) < 40 && p.y > f.y - 80) { ctx.globalAlpha = 0.55; drawPlayer(p, t); ctx.globalAlpha = 1; }
    for (const s of G.shots) drawShot(s);
    for (const b of G.bigs) { drawShadow(b.x, b.y, 8); RaidArt.bigShot(ctx, b.x, b.y - 14, t); }
    for (const s of G.spits) RaidArt.spit(ctx, s.x, s.y, s.ang, t);
    drawGooFlight(t);
    for (const e of G.fx) drawFx(e, t);
    juice.drawWorld(ctx);
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    juice.drawScreen(ctx, W, H);
    drawHud(t);
    if (joy.on && !joyRing) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const r = cv.getBoundingClientRect(), bx = joy.bx - r.left, by = joy.by - r.top;
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(bx, by, 40, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      const jx = joy.x - joy.bx, jy = joy.y - joy.by, l = Math.hypot(jx, jy), m = l > 40 ? 40 / l : 1;
      ctx.fillStyle = 'rgba(255,209,102,.85)'; ctx.beginPath(); ctx.arc(bx + jx * m, by + jy * m, 16, 0, Math.PI * 2); ctx.fill();
    }
  }


  // ---------- the shared boss on the server (supabase/worldboss.sql) ----------
  const mode = 'solo', myIdx = 0, room = null;
  let skSeq = 0;
  const myP = () => G.players[myIdx];
  const esc = (window.VALP && VALP.esc) || (x => String(x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };
  const sbc = () => (window.VALP && VALP.sb && !VALP.sb.offline) ? VALP.sb : null;
  const fmt = n => Math.round(Number(n) || 0).toLocaleString();
  // visitors share the leaderboard token + nickname with js/scores.js (same keys)
  function token() {
    let v = ls.get('valp_scores_token');
    if (!v || !/^[0-9a-f-]{36}$/i.test(v)) {
      v = (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
      ls.set('valp_scores_token', v);
    }
    return v;
  }
  const nick = () => String(ls.get('valp_scores_nick') || myName || 'Guest').slice(0, 16);
  const isMember = !!(me && !me.is_guest && me.game_name);
  const guestArgs = () => isMember ? {} : { p_guest_name: nick(), p_guest_token: token() };
  // srv.live = the weekend boss is up and the server answers: runs count. Otherwise runs are practice.
  const srv = { state: 'loading', live: false, active: false, maxHp: 0, dealt: 0, killedAt: null, killer: '', startsAt: 0, endsAt: 0,
    week: null, players: 0, runs: 0, myDmg: 0, myRuns: 0, myRank: 0 };
  // Korea-time weekend, used only when the server can't tell us (offline / SQL not run yet)
  const nowMs = () => Q.get('wbclock') ? new Date(Q.get('wbclock')).getTime() + (performance.now() - pageT0) : Date.now();
  const pageT0 = performance.now();
  function localWeekend() {
    const k = new Date(nowMs() + 9 * 3600e3), dow = k.getUTCDay();          // 0 Sun .. 6 Sat, in Korea time
    const day0 = Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate()) - 9 * 3600e3;   // Korea midnight today (as UTC ms)
    const sat = dow === 6 ? day0 : dow === 0 ? day0 - 86400e3 : day0 + (6 - dow) * 86400e3;
    return { active: dow === 6 || dow === 0, startsAt: sat, endsAt: sat + 2 * 86400e3 };
  }
  async function loadStatus() {
    const c = sbc();
    const lw = localWeekend();
    Object.assign(srv, { active: lw.active, startsAt: lw.startsAt, endsAt: lw.endsAt });
    if (!c || Q.get('demo') || Q.get('sim')) { srv.state = 'off'; srv.live = false; return; }
    try {
      const { data, error } = await c.rpc('worldboss_status', { p_guest_token: isMember ? null : token() });
      if (error) throw error;
      const r = (data && data[0]) || null;
      if (!r) throw new Error('empty');
      Object.assign(srv, { state: 'ok', active: !!r.active, startsAt: Date.parse(r.starts_at), endsAt: Date.parse(r.ends_at), week: r.week,
        maxHp: Number(r.max_hp) || 0, dealt: Number(r.dealt) || 0, killedAt: r.killed_at, killer: r.killer || '', players: r.players || 0, runs: r.runs || 0,
        myDmg: Number(r.my_dmg) || 0, myRuns: r.my_runs || 0, myRank: r.my_rank || 0 });
      srv.live = srv.active && srv.maxHp > 0;
      if (srv.killedAt && srv.myDmg > 0) giveHorns();
    } catch (e) { srv.state = 'off'; srv.live = false; }
  }
  // everyone who hit a Giant Frank that was defeated keeps the 👹 Frank horns (js/town_wear.js reads this key)
  function giveHorns() { if (ls.get('valp_wb_slayer') !== '1') { ls.set('valp_wb_slayer', '1'); return true; } return false; }
  async function loadBoard() {
    const w = WT(), el = $('boardList'), c = sbc();
    if (!c || srv.state !== 'ok') { el.textContent = w.boardOff; return; }
    el.textContent = L().boardLoading;
    try {
      const { data, error } = await c.rpc('worldboss_top', { p_week: srv.week, p_guest_token: isMember ? null : token() });
      if (error) throw error;
      el.innerHTML = data && data.length ? `<table class="board">${data.map(r => `<tr class="${r.mine ? 'mine' : ''}"><td>${['🥇', '🥈', '🥉'][r.rank - 1] || r.rank + '.'}</td><td>${esc(r.name)}${r.mine ? ` <i class="hint">(${w.you})</i>` : r.is_guest ? ` <i class="hint">${w.visitor}</i>` : ''}<br><i class="hint">${w.runs(r.runs)}</i></td><td class="r">${fmt(r.dmg)}</td></tr>`).join('')}</table>` : w.boardEmpty;
    } catch (e) { el.textContent = w.boardOff; }
  }
  $('boardBox').addEventListener('toggle', () => { if ($('boardBox').open) loadBoard(); });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function sendRun(dmg, secs) {
    const c = sbc(), w = WT(), line = $('payLine'), g = G;
    const args = Object.assign({ p_dmg: dmg, p_secs: secs, p_cls: myP().cls }, guestArgs());
    line.textContent = w.sending;
    let res = null, err = null;
    for (let i = 0; i < 2; i++) {
      try { const { data, error } = await c.rpc('worldboss_hit', args); if (error) throw error; res = data && data[0]; err = null; break; }
      catch (e) { err = String(e && e.message || e); if (/Too fast/i.test(err) && i === 0) { await sleep(6000); continue; } break; }
    }
    if (g !== G) return;
    if (!res) { line.textContent = /Too fast/i.test(err || '') ? w.tooFast : /weekend/i.test(err || '') ? w.practiceNote : w.sendFail; loadStatus(); return; }
    Object.assign(srv, { dealt: Number(res.dealt) || srv.dealt, maxHp: Number(res.max_hp) || srv.maxHp, killedAt: res.killed_at, myDmg: Number(res.my_dmg) || srv.myDmg, myRank: res.my_rank || srv.myRank });
    srv.myRuns++;
    const lines = [w.sent(fmt(Math.min(srv.dealt, srv.maxHp)), fmt(srv.maxHp)), srv.myRank ? w.rank(srv.myRank) : ''];
    if (res.killed_now) { lines.unshift(w.killNow); celebrate(true); }
    if (srv.killedAt && giveHorns()) { lines.push(w.horns); if (!res.killed_now) celebrate(false); }
    line.innerHTML = lines.filter(Boolean).map(esc).join('<br>');
    renderStatus();
    loadStatus().then(renderStatus);              // fighters / runs / my rank, fresh from the server
  }
  function celebrate(big) {
    juice.flash('#ffffff', 0.5, 0.8); juice.shake(big ? 8 : 4, 0.6);
    for (let i = 0; i < (big ? 6 : 3); i++) setTimeout(() => juice.sparks(rnd(80, W - 80), rnd(60, H - 80), { n: 30, colors: ['#ffd166', '#ffffff', '#c45cff', '#7dff4a', '#ff6b6b'], speed: 260, life: 1 }), i * 260);
    VALPTouch.buzz([60, 40, 120]);
  }

  // ---------- menu ----------
  const pad2 = n => String(n).padStart(2, '0');
  function dur(ms) {
    ms = Math.max(0, ms); const d = Math.floor(ms / 86400e3), h = Math.floor(ms / 3600e3) % 24, m = Math.floor(ms / 60e3) % 60, s = Math.floor(ms / 1e3) % 60;
    return d > 0 ? `${d}d ${h}h` .replace('d', lang === 'ko' ? '일' : lang === 'vi' ? ' ngày' : 'd').replace('h', lang === 'ko' ? '시간' : 'h') : `${h}:${pad2(m)}:${pad2(s)}`;
  }
  function renderStatus() {
    const w = WT(), now = Date.now();
    const box = $('bossBox'), bar = $('bossFill'), hp = $('bossHp'), info = $('bossInfo'), when = $('bossWhen'), mineEl = $('bossMine');
    const killed = !!srv.killedAt;
    box.classList.toggle('dead', killed && srv.state === 'ok');
    if (srv.state === 'loading') { hp.textContent = w.loading; info.textContent = ''; when.textContent = ''; mineEl.textContent = ''; bar.style.width = '100%'; }
    else if (srv.state !== 'ok') {
      hp.textContent = w.offline; bar.style.width = '100%'; info.textContent = ''; mineEl.textContent = '';
      when.textContent = srv.active ? '' : w.starts(dur(srv.startsAt - nowMs()));
    } else if (srv.active) {
      const left = Math.max(0, srv.maxHp - srv.dealt);
      bar.style.width = (srv.maxHp ? left / srv.maxHp * 100 : 0) + '%';
      hp.textContent = killed ? w.killed(srv.killer) : w.hpLine(fmt(left), fmt(srv.maxHp));
      info.textContent = `🔴 ${w.live} · ` + w.people(srv.players, srv.runs);
      when.textContent = w.ends(dur(srv.endsAt - now));
      mineEl.textContent = w.mine(fmt(srv.myDmg), srv.myRuns, srv.myRank);
    } else {
      bar.style.width = srv.week ? (killed ? 0 : Math.max(0, srv.maxHp - srv.dealt) / (srv.maxHp || 1) * 100) + '%' : '100%';
      hp.textContent = srv.week ? w.lastWeek(killed, fmt(Math.min(srv.dealt, srv.maxHp)), fmt(srv.maxHp)) : w.closed;
      info.textContent = srv.week ? w.people(srv.players, srv.runs) : '';
      when.textContent = w.starts(dur(srv.startsAt - now));
      mineEl.textContent = '';
    }
    const rw = $('bossReward');
    if (rw) {
      const have = ls.get('valp_wb_slayer') === '1';
      rw.textContent = `${w.rwTitle}: ` + (have ? w.rwHave : killed && srv.live && srv.myDmg <= 0 ? w.rwWait : w.rwNeed);
      rw.classList.toggle('got', have);
    }
    const qh = $('questHint');
    if (qh) { const q = window.VALPQuests && VALPQuests.state && VALPQuests.state(); qh.textContent = q && Array.isArray(q.q) && q.q.includes('boss') && !q.g.includes('worldboss') ? w.questHint : ''; }
    $('startSolo').textContent = srv.live ? w.fight : w.practice;
    $('practiceNote').textContent = srv.state === 'ok' && !srv.live ? w.practiceNote : '';
    const b = bestDmg(); $('myBest').textContent = b > 0 ? `${w.rBest}: ${fmt(b)}` : '';
  }
  setInterval(() => { if (state === 'menu') renderStatus(); }, 1000);
  setInterval(() => { if (state === 'menu' && !document.hidden) loadStatus().then(renderStatus); }, 60000);   // the shared bar, once a minute while the menu is open

  function applyText() {
    const T = L(), w = WT();
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-gt]').forEach(el => { const v = T[el.dataset.gt]; if (typeof v === 'string') el.textContent = v; });
    document.querySelectorAll('[data-wt]').forEach(el => { const v = w[el.dataset.wt]; if (typeof v === 'string') el.textContent = v; });
    $('classes').innerHTML = Object.keys(CLASSES).map(k => {
      const c = CLASSES[k], ct = T.classes[k];
      return `<button class="cls ${k === chosen ? 'on' : ''}" type="button" data-cls="${k}"><div class="ic">${c.icon}</div><b>${ct.name}</b><small>${ct.role}</small>
        <small>${ct.desc}</small><div class="st">${T.hp}: ${T[c.stats[0]]} · ${T.speed}: ${T[c.stats[1]]}</div></button>`;
    }).join('');
    $('classes').querySelectorAll('[data-cls]').forEach(b => b.onclick = () => { chosen = b.dataset.cls; ls.set('valp_raid_class', chosen); applyText(); });
    skillBtn.textContent = G ? T.classes[myP().cls].skill : '';
    $('howList').innerHTML = w.how.map(([i, x]) => `<i>${i}</i><span>${x}</span>`).join('');
    $('movesList').innerHTML = T.movesList.filter(([i]) => i !== '🤝').map(([i, x]) => `<i>${i}</i><span>${x}</span>`).join('');
    renderStatus();
    if ($('boardBox').open) loadBoard();
  }
  const bestDmg = () => Number(ls.get('valp_best_worldboss')) || 0;
  function countPlay() {
    if (Q.get('demo') || Q.get('sim')) return;
    ls.set('valp_raid_plays', String(Number(ls.get('valp_raid_plays') || 0) + 1));
    ls.set('valp_wb_plays', String(Number(ls.get('valp_wb_plays') || 0) + 1));
  }
  if (window.VALPLang) VALPLang.onChange(l => { lang = TEXT[l] ? l : 'en'; applyText(); });
  let holdUntil = 0;
  const held = () => performance.now() < holdUntil;
  function readyGo() {
    if (Q.get('demo') || Q.get('sim')) return;
    holdUntil = performance.now() + 3000;
    const T = L();
    VALPTouch.countdown([touch
      ? { en: 'Drag on the screen to move · attacks are automatic', ko: '화면을 끌어서 이동 · 공격은 자동이에요', vi: 'Kéo trên màn hình để di chuyển · tấn công tự động' }
      : { en: 'WASD / arrows to move · attacks are automatic', ko: 'WASD / 방향키로 이동 · 공격은 자동이에요', vi: 'WASD / mũi tên để di chuyển · tấn công tự động' },
      (touch ? { en: 'Skill button: ', ko: '스킬 버튼: ', vi: 'Nút kỹ năng: ' } : { en: 'Space: ', ko: 'Space: ', vi: 'Space: ' })[lang] + T.classes[myP().cls].skill]);
  }
  function startSolo(startT = 0) {
    const p = newPlayer(myName, myChar, chosen, myLook);
    G = newGame([p], startT);
    G.counts = srv.live;                            // decided when the run starts: a run that began on Sunday 23:59 still counts
    state = 'play'; countPlay();
    $('menu').hidden = true; $('result').hidden = true;
    skillBtn.style.display = touch ? 'block' : 'none';
    applyText();
    readyGo();
  }
  $('startSolo').onclick = () => startSolo();
  $('again').onclick = () => startSolo();
  $('toMenu').onclick = () => { $('result').hidden = true; $('menu').hidden = false; state = 'menu'; skillBtn.style.display = 'none'; applyText(); };
  function showResult() {
    if (state === 'result' || !G) return;
    const T = L(), w = WT(), p = myP();
    state = 'result'; skillBtn.style.display = 'none';
    const dmg = Math.round(p.dmgFrank), secs = Math.max(1, Math.min(DUR, Math.round(G.t)));
    $('resTitle').textContent = G.reason === 'time' ? w.rTime : w.rDown;
    const oldBest = bestDmg(), isBest = dmg > oldBest && !Q.get('demo') && !Q.get('sim');
    if (isBest) ls.set('valp_best_worldboss', String(dmg));
    $('resBig').textContent = `⚔ ${fmt(dmg)}` + (isBest ? `  ${w.newBest}` : '');
    if (isBest) juice.sparks(W / 2, H / 2, { n: 30, colors: ['#ffd166', '#ffffff'], speed: 220, life: 0.8 });
    $('payLine').textContent = G.counts ? '' : srv.active ? (srv.state === 'ok' ? w.practiceNote : w.offline) : w.practiceAt(dur(srv.startsAt - nowMs()));
    const share = G.counts && srv.maxHp > 0 && dmg > 0 ? Math.max(0.01, dmg / srv.maxHp * 100) : 0;
    $('shareLine').textContent = share ? w.share(share < 1 ? share.toFixed(2) : share.toFixed(1)) : '';
    if (G.counts && dmg > 0 && !Q.get('demo') && !Q.get('sim')) sendRun(dmg, secs);
    const rows = [[w.rDmg, fmt(dmg)], [T.rZomb, fmt(p.dmgZombie)], [w.rZomb, p.kills],
      [T.rTime, `0:${pad2(Math.min(59, secs))}${secs >= 60 ? ' ✔' : ''}`], [w.rClass, `${CLASSES[p.cls].icon} ${T.classes[p.cls].name}`], [w.rBest, fmt(Math.max(dmg, oldBest))]];
    $('resTable').innerHTML = rows.map(([a, b]) => `<tr><td>${a}</td><td class="r">${b}</td></tr>`).join('');
    $('result').hidden = false;
  }

  // ---------- loop ----------
  let last = performance.now(), clock = 0;
  const bot = Q.get('bot') === '1';
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; clock += dt;
    juice.update(dt);
    if (G && state === 'play' && !held()) tipCheck(dt);
    if (ghost) ghost.show(state === 'play' && !joy.on && !(G && G.over));
    if (joyRing) { const on = state === 'play' && joy.on; joyRing.show(on); if (on) joyRing.at(joy.bx, joy.by, joy.x, joy.y); }
    if (G && state === 'play' && !held()) {
      if (bot) botInput(G.players[0]); else readInput(G.players[0]);
      if (!juice.frozen()) update(dt * juice.speed());
    }
    render(clock);
    requestAnimationFrame(loop);
  }
  // the how-to opens by itself only on the first visit: it counts as seen the moment it shows, however it is closed
  function showHow(on) { $('howto').hidden = !on; ls.set('valp_wb_intro', '1'); }
  $('howBtn').onclick = () => showHow(true);
  $('howOk').onclick = () => showHow(false);
  $('howto').addEventListener('click', e => { if (e.target === $('howto')) showHow(false); });   // tap outside the card closes it
  addEventListener('keydown', e => { if (e.key === 'Escape' && !$('howto').hidden) showHow(false); });
  applyText();
  if (ls.get('valp_wb_intro') !== '1' && !Q.get('demo') && !Q.get('sim')) showHow(true);
  loadStatus().then(applyText);
  window.__wbDbg = () => ({ state, srv: Object.assign({}, srv), t: G && Math.round(G.t), dmg: G && Math.round(myP().dmgFrank), over: G && G.over });
  if (Q.get('demo')) {
    if (CLASSES[Q.get('cls')]) chosen = Q.get('cls');
    startSolo(Number(Q.get('t')) || 0);
    if (Q.get('live')) { Object.assign(srv, { live: true, maxHp: 150000, dealt: 61234 }); G.counts = true; }   // test: draw the shared bar
    const warp = Number(Q.get('warp')) || 0;
    for (let i = 0; i < warp * 60 && !G.over; i++) { if (bot) botInput(G.players[0]); update(1 / 60); }
    if (Q.get('hit')) hitFrank(G.players[0], Number(Q.get('hit')));
  }
  // fast balance test: ?sim=5&cls=... runs whole 60 s runs with the bot instantly and writes the results into the title
  if (Q.get('sim')) {
    if (CLASSES[Q.get('cls')]) chosen = Q.get('cls');
    const runs = Number(Q.get('sim')) || 1, out = [];
    for (let r = 0; r < runs; r++) {
      startSolo(0); const p = G.players[0];
      for (let i = 0; i < 20000 && !G.over; i++) { botInput(p); update(1 / 60); }
      out.push(`${G.reason}:${Math.round(G.t)}s:F${Math.round(p.dmgFrank)}:Z${Math.round(p.dmgZombie)}:K${p.kills}`);
      G.over = true;
    }
    state = 'menu'; document.title = 'SIM ' + out.join(' | ');
    const pre = document.createElement('pre'); pre.id = 'simOut'; pre.textContent = out.join('\n'); pre.style.cssText = 'position:fixed;z-index:99;color:#fff;background:#000;top:40px;left:8px'; document.body.appendChild(pre);
  }
  requestAnimationFrame(loop);
})();
