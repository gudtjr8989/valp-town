// VALP Town - Frank Boss Raid (solo version; online rooms come next)
// Choose a class (Fighter / Shooter / Rider), fight Frank and his zombie waves for up to 3 minutes.
// Frank never dies: when his bar empties a new one starts (x2, x3...). The team's grade (C-SS) is how much
// of his health it took in total (100% = one full bar), and the reward goes by that grade.
//   0:00-1:00 slow stomps + walkers · 1:00-2:00 goo, slams, runners, spitters · 2:00-3:00 RAGE (faster, charges)
// Downed players lie with ✖ eyes; a teammate revives them by standing next to them for 3 s (2 revives each).
// Test hooks: ?demo=1&cls=fighter&t=130 starts at once (t = start time); &bot=1 lets a simple bot play.
// v3 (2026-12-21): concrete pillars (Frank crashes into them), kickable 🛢 barrels that blow up on Frank, Frank's goo bubble
// traps a player until a teammate touches them (or they wiggle out), Frank's 🦘 leap, 👟/🫧 pickups, sound effects.
(async () => {
  const $ = id => document.getElementById(id);
  const cv = $('game'), ctx = cv.getContext('2d');
  const Q = new URLSearchParams(location.search);
  const W = 480, H = 300;                                  // world size (pixels)
  const LEFT = 14, RIGHT = 466, TOP = 70, BOT = 292;       // where feet can go
  const F = 32, CYCLE = [1, 0, 2, 0], DIR = { down: 0, left: 1, right: 2, up: 3 };
  const DUR = 180;                                         // 3 minutes
  const MAX_ZOMBIES = 28;
  const GUARD_R = 80;                                      // Fighter's Guard: teammates inside this ground ellipse (r x r*0.6) are safe
  const GUARD_SAFE = 1;                                    //   ...for this many seconds
  const BLOCK = 0.3;                                       // Fighter's shield: chance to block a hit completely
  const ARMOR = 0.8;                                       // Fighter's armour: takes 20% less damage (hits and puddles)
  const BIG = { charge: 1, speed: 210, range: 240, r: 60, frank: 250, zombie: 90, protect: 64, bonus: 1.15 };   // Shooter's big shot
  // team grade by how much of Frank's health the team took (100% = one full bar; he never dies, a new bar starts)
  const GRADES = [
    { g: 'SS', pct: 150, rw: { gold: 50, wood: 10, metal: 8, power: 5, ruby: 1 } },
    { g: 'S', pct: 100, rw: { gold: 40, wood: 8, metal: 6, power: 4 } },
    { g: 'A', pct: 80, rw: { gold: 25, wood: 6, metal: 4, power: 2 } },
    { g: 'B', pct: 50, rw: { gold: 15, wood: 4, metal: 2 } },
    { g: 'C', pct: 25, rw: { gold: 8, wood: 2 } }
  ];
  const RES_ICON = { gold: '🪙', wood: '🪵', metal: '⚙️', power: '🔋', ruby: '💎' };
  // 2026-12-20 additions
  const COIL = { first: 22, every: 34, life: 22, r: 24, rate: 0.25, dmg: 0.05, stun: 3 };   // Tesla coil: stand on it to zap Frank
  const STUN_MUL = 1.4;                                    // dizzy Frank takes 40% more damage
  const DROP = 0.06;                                       // chance a zombie drops a pickup
  const POWER_T = 8;                                       // ⚡ power-up: attacks 1.7x faster for this long
  const DAILY_PAID = 5;                                    // rewards are paid for this many raids a day (server checks)
  // 2026-12-21 v3 additions
  const TRAP = { t: 4, wig: 0.28, pop: 22, inv: 1.2, touch: 22 };   // goo bubble trap: seconds, wiggle cut, damage when it pops, safety after
  const BUBBLE = { speed: 100, turn: 2.4, life: 3.6, r: 14 };       // Frank's flying goo bubbles
  const BARREL = { speed: 250, blast: 50, frank: 100, zombie: 45, stun: 1.4, every: 9, first: 5 };
  const PILLAR = { r: 13, hp: 3 };
  const LEAP = { r: 56, dmg: 22, air: 1.4, follow: 0.5 };
  const FAST_T = 8, SHIELD_T = 20;                         // 👟 speed for 8 s · 🫧 shield until a hit (or 20 s)
  const PICK_KINDS = ['heal', 'power', 'speed', 'shield'];
  // pillar layouts (feet positions); one is picked for each raid. Frank starts at 240,150 and players at 240,250.
  const LAYOUTS = [
    [[120, 128], [360, 128], [140, 252], [340, 252]],
    [[84, 190], [396, 190], [240, 96], [240, 212]],
    [[170, 104], [310, 104], [96, 236], [384, 236]]
  ];

  // ---------- text ----------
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
        pick: '💚 heals · ⚡ attacks faster - walk over them', brute: '💪 A Brute zombie! Beat it for items', power: '⚡ POWER! Faster attacks for 8 s',
        barrel: '🛢 Walk into a barrel to kick it - it blows up on Frank!', bubble: '🟢 Goo bubbles! Hide behind a pillar or dodge',
        trapped: '🟢 You are stuck! Wiggle left-right - or a friend can touch you', leap: '🦘 Frank jumps! Run out of the red circle',
        pillar: '🧱 Make Frank charge into a pillar - he gets dizzy', friend: '🟢 A friend is stuck! Touch them to free them' },
      wiggle: '↔ WIGGLE!', rescue: '🤝 Rescued!', popped: 'POP!', kicked: 'KICK!', barrelHit: '🛢 BOOM!', fastTxt: '👟 FAST!', shieldTxt: '🫧 SHIELD!', blocked: '🫧 Blocked!',
      rBarrel: 'Barrels blown on Frank', rRescue: 'Friends rescued',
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
        ['🛢', '<b>Barrels</b> - walk into one to kick it. It rolls and <b>blows up on Frank</b> (big damage + dizzy). His stomp or leap next to a barrel blows it up on himself!'],
        ['🧱', '<b>Pillars</b> - stand behind one to block goo bubbles. If Frank charges into a pillar he crashes and gets dizzy (3 crashes break it).'],
        ['🫧', '<b>Goo bubble</b> (minute 2+) - it traps you for 4 s. A friend touches you to free you, or wiggle left-right to break out.'],
        ['🦘', '<b>Leap</b> - Frank jumps and lands on someone. Run out of the red circle that follows you.'],
        ['👟', '<b>More items</b> - 👟 run faster for 8 s · 🫧 a bubble shield that blocks one hit or one goo bubble.'],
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
        pick: '💚 hồi máu · ⚡ đánh nhanh hơn - đi qua để nhặt', brute: '💪 Zombie khổng lồ! Hạ nó để lấy vật phẩm', power: '⚡ SỨC MẠNH! Đánh nhanh hơn trong 8 giây',
        barrel: '🛢 Đi vào thùng để đá nó - nó nổ vào Frank!', bubble: '🟢 Bong bóng nhờn! Nấp sau cột hoặc né đi',
        trapped: '🟢 Bạn bị kẹt! Lắc trái-phải - hoặc bạn bè chạm vào bạn', leap: '🦘 Frank nhảy! Chạy ra khỏi vòng đỏ',
        pillar: '🧱 Dụ Frank lao vào cột - hắn sẽ bị choáng', friend: '🟢 Bạn bè bị kẹt! Chạm vào để cứu' },
      wiggle: '↔ LẮC ĐI!', rescue: '🤝 Đã cứu!', popped: 'BỤP!', kicked: 'ĐÁ!', barrelHit: '🛢 BÙM!', fastTxt: '👟 NHANH!', shieldTxt: '🫧 KHIÊN!', blocked: '🫧 Đã chặn!',
      rBarrel: 'Thùng nổ vào Frank', rRescue: 'Bạn bè được cứu',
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
        ['🛢', '<b>Thùng nổ</b> - đi vào thùng để đá. Nó lăn và <b>nổ vào Frank</b> (sát thương lớn + choáng). Frank dậm đất hoặc nhảy cạnh thùng cũng làm nó nổ vào chính hắn!'],
        ['🧱', '<b>Cột</b> - đứng sau cột để chặn bong bóng nhờn. Frank lao vào cột sẽ đâm sầm và choáng (3 lần thì cột vỡ).'],
        ['🫧', '<b>Bong bóng nhờn</b> (từ phút 2) - nhốt bạn 4 giây. Bạn bè chạm vào để cứu, hoặc lắc trái-phải để thoát.'],
        ['🦘', '<b>Nhảy</b> - Frank nhảy lên và đáp xuống chỗ ai đó. Chạy ra khỏi vòng đỏ đang đuổi theo bạn.'],
        ['👟', '<b>Thêm vật phẩm</b> - 👟 chạy nhanh 8 giây · 🫧 khiên bong bóng chặn một đòn hoặc một bong bóng nhờn.'],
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
        pick: '💚 회복 · ⚡ 공격 빨라짐 - 밟으면 먹어요', brute: '💪 거대 좀비 등장! 쓰러뜨리면 아이템이 나와요', power: '⚡ 파워! 8초 동안 공격이 빨라져요',
        barrel: '🛢 드럼통으로 걸어가면 뻥 차요 - 프랭크에게 맞으면 펑!', bubble: '🟢 점액 방울! 기둥 뒤에 숨거나 피하세요',
        trapped: '🟢 갇혔어요! 좌우로 흔들어 빠져나오거나 친구가 건드려 주면 풀려요', leap: '🦘 프랭크가 점프! 따라오는 빨간 원 밖으로 도망쳐요',
        pillar: '🧱 프랭크가 기둥에 돌진하게 만들면 기절해요', friend: '🟢 친구가 갇혔어요! 건드려서 꺼내 주세요' },
      wiggle: '↔ 흔들어!', rescue: '🤝 구출!', popped: '퐁!', kicked: '뻥!', barrelHit: '🛢 펑!', fastTxt: '👟 빨라짐!', shieldTxt: '🫧 보호막!', blocked: '🫧 막았다!',
      rBarrel: '프랭크에게 터뜨린 드럼통', rRescue: '구출한 친구',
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
        ['🛢', '<b>드럼통</b> - 걸어서 부딪히면 뻥 차요. 굴러가서 <b>프랭크에게 맞으면 펑!</b> (큰 피해 + 기절). 프랭크가 드럼통 옆에서 쿵이나 점프를 해도 자기가 맞아요!'],
        ['🧱', '<b>기둥</b> - 뒤에 숨으면 점액 방울을 막아 줘요. 프랭크가 돌진하다 기둥에 부딪히면 쾅 하고 기절 (3번 부딪히면 부서져요).'],
        ['🫧', '<b>점액 방울</b> (2분부터) - 맞으면 4초 동안 갇혀요. 친구가 건드려 주면 풀리고, 혼자면 좌우로 흔들어서 빠져나와요.'],
        ['🦘', '<b>점프</b> - 프랭크가 뛰어올라 누군가에게 떨어져요. 따라오는 빨간 원 밖으로 도망쳐요.'],
        ['👟', '<b>새 아이템</b> - 👟 8초 동안 빨라짐 · 🫧 공격 한 번이나 점액 방울 한 번을 막는 보호막.'],
        ['🤝', '<b>협동</b> - 쓰러진 친구 옆에 서 있으면 살아나요. 세 직업이 다 있으면 피해 +10%.']]
    }
  };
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
  const phaseOf = t => t < 60 ? 1 : t < 120 ? 2 : 3;

  function newPlayer(name, charId, cls, look) {
    const c = CLASSES[cls];
    return { name, charId, cls, look, shot: SHOT_OF[(window.VALP && VALP.guestBase ? VALP.guestBase(charId) : charId)] || SHOT_OF.default,   /* guest colours share their character's shot */
      x: 240, y: 250, dir: DIR.up, face: 1, hp: c.hp, maxHp: c.hp, moving: false, anim: 0,
      input: { mx: 0, my: 0, skill: false }, atkT: 0.6, skillCd: 0, guard: 0, roll: 0, rvx: 0, rvy: 0, burst: 0, burstT: 0,
      charge: 0, cvx: 0, cvy: 0, chargeHit: new Set(), inv: 0, down: false, out: false, downs: 0, revive: 0,
      dmgFrank: 0, dmgZombie: 0, kills: 0, swing: null, contact: new Map(), kvx: 0, kvy: 0, lastMx: 0, lastMy: -1,
      aura: 0, blockFx: 0, charging: 0, aim: -Math.PI / 2, protected: false, power: 0,
      trap: 0, wig: 0, wigX: 0, fast: 0, shieldT: 0, rescues: 0, barrelHits: 0 };
  }
  function newGame(players, startT = 0, lay = Math.floor(Math.random() * LAYOUTS.length)) {
    const n = players.length;
    const hp = Math.round(5000 * (1 + 0.75 * (n - 1)));
    const classes = new Set(players.map(p => p.cls));
    return {
      t: startT, over: false, endT: 0, reason: '', players,
      frank: { x: 240, y: 150, hp, maxHp: hp, layer: 1, atk: null, next: 2.5, anim: 0, flash: 0, charge: null, step: 0, stun: 0 },
      coil: null, coilNext: COIL.first, pickups: [], pid: 0,
      lay, pillars: LAYOUTS[lay % LAYOUTS.length].map(([x, y]) => ({ x, y, hp: PILLAR.hp, fx: 0 })),
      barrels: [], bid: 0, barrelNext: BARREL.first, bubbles: [],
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
    if (guarded(p) || p.trap > 0) return false;           // inside a goo bubble the goo shell keeps hits off (it pops later)
    if (p.shieldT > 0) {                                     // 🫧 the bubble shield takes the whole hit
      p.shieldT = 0; p.inv = 0.5;
      G.fx.push({ type: 'num', x: p.x, y: p.y - 34, text: L().blocked, color: '#7ad3ff', age: 0, dur: 0.9 });
      return false;
    }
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
    if (p.down || p.out || p.guard > 0 || p.charge > 0 || p.trap > 0 || guarded(p)) return;
    if (p.cls === 'fighter') amount *= ARMOR;
    p.hp -= amount; G.taken.puddle = (G.taken.puddle || 0) + amount;
    if (p.hp <= 0) knockDown(p);
  }
  function knockDown(p) {
    p.hp = 0; p.down = true; p.downs++; p.revive = 0; p.guard = 0; p.aura = 0; p.charge = 0; p.roll = 0; p.burst = 0; p.charging = 0; p.trap = 0;
    if (p.downs >= 3) p.out = true;                // 2 revives, then out for good
  }
  function hitFrank(p, d) {
    const f = G.frank;
    d *= G.bonus * (f.stun > 0 ? STUN_MUL : 1); f.hp -= d; G.dealt += d; p.dmgFrank += d; f.flash = 0.08;
    while (f.hp <= 0) {                            // he never dies: a new bar starts
      f.hp += f.maxHp; f.layer++;
      G.fx.push({ type: 'shock', x: f.x, y: f.y, r: 110, age: 0, dur: 0.8 }); G.shake = 0.3;
      G.banner = { text: `${L().frank} ${L().layer(f.layer)}!`, t: 1.6, rage: false };
      spawnZombie('brute', true);                  // a Brute comes out, and two heals drop for the team
      dropPickup('heal', f.x - 40, f.y + 20); dropPickup('heal', f.x + 40, f.y + 20);
    }
    G.fx.push({ type: 'hit', x: f.x + rnd(-14, 14), y: f.y - 46 + rnd(-14, 10), dmg: Math.round(d), crit: d >= 20, age: 0, dur: 0.7 });
  }
  function hitZombie(p, z, d, kx = 0, ky = 0) {
    if (z.hp <= 0) return;
    d *= G.bonus; z.hp -= d; p.dmgZombie += d; z.flash = 0.08; z.kvx += kx; z.kvy += ky;
    if (z.hp <= 0) {
      p.kills++; G.kills++; G.fx.push({ type: 'poof', x: z.x, y: z.y - 10, age: 0, dur: z.kind === 'brute' ? 0.7 : 0.45, big: z.kind === 'brute' ? 1 : 0 });
      if (z.kind === 'brute') { dropPickup('heal', z.x - 10, z.y); dropPickup('power', z.x + 10, z.y); }
      else if (Math.random() < DROP) dropPickup(randomPick(), z.x, z.y);
    }
  }
  const randomPick = () => { const r = Math.random(); return r < 0.34 ? 'heal' : r < 0.62 ? 'power' : r < 0.84 ? 'speed' : 'shield'; };
  // pickups: walk over them. heal = +35% health, power = faster attacks for a while, speed = run faster, shield = blocks one hit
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
        } else if (k.kind === 'power') {
          p.power = POWER_T; G.fx.push({ type: 'num', x: p.x, y: p.y - 34, text: '⚡ POWER!', color: '#ffe14a', age: 0, dur: 1 });
        } else if (k.kind === 'speed') {
          p.fast = FAST_T; G.fx.push({ type: 'num', x: p.x, y: p.y - 34, text: L().fastTxt, color: '#5ab4ff', age: 0, dur: 1 });
        } else {
          p.shieldT = SHIELD_T; G.fx.push({ type: 'num', x: p.x, y: p.y - 34, text: L().shieldTxt, color: '#aee6ff', age: 0, dur: 1 });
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
    if (f.hp > 0 && !frankAir()) { const d = dist(p.x, p.y, f.x, f.y) - 22; if (d < range) best = { kind: 'frank', x: f.x, y: f.y - 36, d }; }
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
    p.fast = Math.max(0, p.fast - dt); p.shieldT = Math.max(0, p.shieldT - dt);
    if (p.trap > 0) { updateTrapped(p, dt); return; }
    const pw = p.power > 0;
    if (!Number.isFinite(inp.mx) || !Number.isFinite(inp.my)) { inp.mx = 0; inp.my = 0; }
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
    const spd = c.speed * (p.fast > 0 ? 1.35 : 1);
    let vx = mx * spd, vy = my * spd;
    if (p.guard > 0) { vx *= 0.35; vy *= 0.35; }
    if (p.roll > 0) { p.roll -= dt; vx = p.rvx; vy = p.rvy; }
    if (p.charge > 0) {
      p.charge -= dt; vx = p.cvx; vy = p.cvy;
      for (const z of G.zombies) if (z.hp > 0 && !p.chargeHit.has(z) && dist(p.x, p.y, z.x, z.y) < 18) {
        p.chargeHit.add(z); const a = Math.atan2(z.y - p.y, z.x - p.x); hitZombie(p, z, 42, Math.cos(a) * 160, Math.sin(a) * 160);
      }
      if (!p.chargeHit.has('frank') && !frankAir() && dist(p.x, p.y, G.frank.x, G.frank.y) < 36) { p.chargeHit.add('frank'); hitFrank(p, 54); }
      for (const b of G.barrels) if (!b.vx && !b.vy && dist(p.x, p.y, b.x, b.y) < 18) kickBarrel(b, p, p.cvx, p.cvy, 340);
      G.fx.push({ type: 'trail', x: p.x, y: p.y, ang: Math.atan2(p.cvy, p.cvx), age: 0, dur: 0.18 });
    }
    vx += p.kvx; vy += p.kvy; p.kvx *= Math.pow(0.02, dt); p.kvy *= Math.pow(0.02, dt);
    p.x = Math.max(LEFT, Math.min(RIGHT, p.x + vx * dt)); p.y = Math.max(TOP, Math.min(BOT, p.y + vy * dt));
    if (p.charge <= 0) pushOutOfFrank(p);
    pushOutOfPillars(p, 9);
    if (ml > 0.2 && p.charge <= 0) for (const b of G.barrels) {         // walk into a barrel = kick it the way you are going
      if (b.vx || b.vy || dist(p.x, p.y, b.x, b.y) > 17) continue;
      const bx = b.x - p.x, by = b.y - p.y, bl = Math.hypot(bx, by) || 1;
      if ((bx * mx + by * my) / bl > 0.45) kickBarrel(b, p, mx, my, BARREL.speed);
    }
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
          if (!frankAir() && (tg.kind === 'frank' || dist(p.x, p.y, G.frank.x, G.frank.y) < 56)) hitFrank(p, 18);
          for (const b of G.barrels) if (!b.vx && !b.vy && dist(p.x, p.y, b.x, b.y) < 30) kickBarrel(b, p, b.x - p.x, b.y - p.y, BARREL.speed);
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
      if (sp > 40 && !frankAir() && dist(p.x, p.y, G.frank.x, G.frank.y) < 44 && (p.contact.get('frank') || 0) <= now) { p.contact.set('frank', now + (pw ? 0.24 : 0.4)); hitFrank(p, 15); }
    }
  }
  // ---------- v3: goo bubble trap ----------
  // Stuck: no moving or attacking. A standing teammate who touches you frees you at once; alone, wiggle the stick left-right.
  // If the time runs out the bubble pops and hurts.
  function updateTrapped(p, dt) {
    const inp = p.input, sx = Math.sign(Math.abs(inp.mx) > 0.35 ? inp.mx : 0) || Math.sign(Math.abs(inp.my) > 0.35 ? inp.my * 2 : 0);
    p.wig = Math.max(0, p.wig - dt);
    if (sx && sx !== p.wigX) { if (p.wigX) { p.trap -= TRAP.wig; p.wig = 0.15; } p.wigX = sx; }
    p.trap -= dt; p.moving = false; p.swing = null; p.charging = 0; inp.skill = false;
    const friend = G.players.find(o => o !== p && !o.down && !o.out && o.trap <= 0 && dist(o.x, o.y, p.x, p.y) < TRAP.touch);
    if (friend) { freeTrap(p, friend); return; }
    if (p.trap <= 0) {                                       // popped by itself
      p.trap = 0; p.inv = 0;
      G.fx.push({ type: 'tpop', x: p.x, y: p.y - 15, age: 0, dur: 0.4 });
      G.fx.push({ type: 'num', x: p.x, y: p.y - 40, text: L().popped, color: '#b4ef8e', age: 0, dur: 0.8 });
      if (p.trap <= 0 && p.wig > 0) { p.inv = TRAP.inv; return; }           // wiggled out: no damage
      hurt(p, TRAP.pop, p.x, p.y - 1, 40, 'bubble');
    }
  }
  function trapPlayer(p) {
    if (p.down || p.out || p.trap > 0 || p.inv > 0 || p.guard > 0 || p.charge > 0 || guarded(p)) return false;
    if (p.shieldT > 0) { p.shieldT = 0; p.inv = 0.5; G.fx.push({ type: 'num', x: p.x, y: p.y - 34, text: L().blocked, color: '#7ad3ff', age: 0, dur: 0.9 }); return false; }
    p.trap = TRAP.t; p.wigX = 0; p.wig = 0; p.charging = 0; p.charge = 0;
    G.fx.push({ type: 'trap', x: p.x, y: p.y - 15, age: 0, dur: 0.5 });
    return true;
  }
  function freeTrap(p, friend) {
    p.trap = 0; p.inv = TRAP.inv; friend.rescues++;
    G.fx.push({ type: 'tfree', x: p.x, y: p.y - 15, age: 0, dur: 0.5 });
    G.fx.push({ type: 'num', x: p.x, y: p.y - 40, text: L().rescue, color: '#6fe36a', age: 0, dur: 1.1 });
  }
  function updateBubbles(dt) {
    for (const b of G.bubbles) {
      b.life -= dt;
      const tg = G.players[b.tg];
      if (tg && !tg.down && tg.trap <= 0) {                  // gently follows its target
        const want = Math.atan2(tg.y - b.y, tg.x - b.x), cur = Math.atan2(b.vy, b.vx);
        const na = cur + Math.max(-BUBBLE.turn * dt, Math.min(BUBBLE.turn * dt, angDiff(want, cur)));
        b.vx = Math.cos(na) * BUBBLE.speed; b.vy = Math.sin(na) * BUBBLE.speed;
      }
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < LEFT - 10 || b.x > RIGHT + 10 || b.y < TOP - 6 || b.y > BOT + 10) b.life = 0;
      if (G.pillars.some(o => o.hp > 0 && Math.hypot(b.x - o.x, (b.y - o.y) / 0.6) < PILLAR.r + 4)) { b.life = 0; G.fx.push({ type: 'tpop', x: b.x, y: b.y - 14, age: 0, dur: 0.3 }); continue; }
      if (G.players.some(o => o.cls === 'fighter' && o.aura > 0 && !o.down && inGuard(b, o))) { b.life = 0; G.fx.push({ type: 'tpop', x: b.x, y: b.y - 14, age: 0, dur: 0.3 }); continue; }
      for (const p of standing()) {
        if (b.life <= 0 || p.trap > 0 || dist(p.x, p.y, b.x, b.y) > BUBBLE.r) continue;
        b.life = 0; if (!trapPlayer(p)) G.fx.push({ type: 'tpop', x: b.x, y: b.y - 14, age: 0, dur: 0.3 });
      }
    }
    G.bubbles = G.bubbles.filter(b => b.life > 0);
  }
  // ---------- v3: pillars ----------
  function pushOutOfPillars(o, r) {
    for (const q of G.pillars) {
      if (q.hp <= 0) continue;
      const dx = o.x - q.x, dy = (o.y - q.y) / 0.6, d = Math.hypot(dx, dy), min = PILLAR.r + r;
      if (d < min) { const k = d ? min / d : 1; o.x = q.x + (d ? dx * k : min); o.y = q.y + (d ? dy * k : 0) * 0.6; }
    }
  }
  function hitPillar(q) {
    q.hp--; q.fx = 0.3;
    G.fx.push({ type: 'dust', x: q.x, y: q.y - 10, age: 0, dur: 0.5 });
    if (q.hp <= 0) { G.fx.push({ type: 'crumble', x: q.x, y: q.y, age: 0, dur: 0.7 }); for (let i = 0; i < 3; i++) G.fx.push({ type: 'dust', x: q.x + rnd(-14, 14), y: q.y + rnd(-6, 6), age: 0, dur: 0.6 }); }
  }
  // ---------- v3: barrels ----------
  function spawnBarrel() {
    const f = G.frank, max = G.players.length > 1 ? 4 : 3;
    if (G.barrels.length >= max) return;
    for (let i = 0; i < 25; i++) {
      const x = rnd(LEFT + 24, RIGHT - 24), y = rnd(TOP + 24, BOT - 14);
      if (Math.hypot(x - f.x, y - f.y) < 90) continue;
      if (G.pillars.some(q => q.hp > 0 && dist(x, y, q.x, q.y) < 34)) continue;
      if (G.barrels.some(b => dist(x, y, b.x, b.y) < 40) || G.players.some(p => dist(x, y, p.x, p.y) < 30)) continue;
      G.barrels.push({ id: ++G.bid, x, y, vx: 0, vy: 0, by: null, life: 30 });
      G.fx.push({ type: 'dust', x, y, age: 0, dur: 0.4 });
      return;
    }
  }
  function kickBarrel(b, p, dx, dy, speed) {
    const l = Math.hypot(dx, dy) || 1;
    b.vx = dx / l * speed; b.vy = dy / l * speed; b.by = p; b.life = 30;
    G.fx.push({ type: 'kick', x: b.x, y: b.y - 10, age: 0, dur: 0.3 });
    G.fx.push({ type: 'num', x: b.x, y: b.y - 28, text: L().kicked, color: '#ffd166', age: 0, dur: 0.6 });
  }
  function blowBarrel(b, by) {
    if (b.done) return;
    b.done = true;
    const f = G.frank, who = by || b.by || standing()[0] || G.players[0];
    G.fx.push({ type: 'boom', x: b.x, y: b.y, r: BARREL.blast, age: 0, dur: 0.6 }); G.shake = Math.max(G.shake, 0.3);
    for (const z of G.zombies) if (z.hp > 0 && Math.hypot(z.x - b.x, (z.y - b.y) / 0.6) < BARREL.blast) {
      const a = Math.atan2(z.y - b.y, z.x - b.x); hitZombie(who, z, BARREL.zombie, Math.cos(a) * 200, Math.sin(a) * 200);
    }
    if (!frankAir() && Math.hypot(f.x - b.x, (f.y - b.y) / 0.6) < BARREL.blast + 26) {
      hitFrank(who, BARREL.frank); who.barrelHits++;
      f.stun = Math.max(f.stun, BARREL.stun); if (!f.charge) f.atk = null; f.next = Math.max(f.next, 1);
      G.fx.push({ type: 'num', x: f.x, y: f.y - 104, text: L().barrelHit, color: '#ffb347', age: 0, dur: 1.1 });
    }
    for (const p of standing()) {                            // players are only pushed (barrels never hurt the team)
      const d = Math.hypot(p.x - b.x, (p.y - b.y) / 0.6);
      if (d < BARREL.blast && p.charge <= 0) { const a = Math.atan2(p.y - b.y, p.x - b.x); p.kvx += Math.cos(a) * 160; p.kvy += Math.sin(a) * 160; }
    }
    for (const o of G.barrels) if (!o.done && dist(o.x, o.y, b.x, b.y) < BARREL.blast + 6) blowBarrel(o, who);   // chain
  }
  function updateBarrels(dt) {
    G.barrelNext -= dt;
    if (G.barrelNext <= 0 && G.t < DUR - 5) { G.barrelNext = BARREL.every * rnd(0.85, 1.15); spawnBarrel(); }
    const f = G.frank;
    for (const b of G.barrels) {
      if (b.done) continue;
      if (!b.vx && !b.vy) { b.life -= dt; if (b.life <= 0) b.done = true; continue; }
      const sub = 3;                                          // small steps so a fast barrel can't skip through things
      for (let i = 0; i < sub && !b.done; i++) {
        b.x += b.vx * dt / sub; b.y += b.vy * dt / sub;
        if (!frankAir() && Math.hypot(b.x - f.x, (b.y - f.y) / 0.6) < 30) { blowBarrel(b); break; }
        if (G.zombies.some(z => z.hp > 0 && dist(z.x, z.y, b.x, b.y) < 12)) { blowBarrel(b); break; }
        const wall = b.x < LEFT + 2 || b.x > RIGHT - 2 || b.y < TOP + 4 || b.y > BOT;
        const pil = G.pillars.find(q => q.hp > 0 && Math.hypot(b.x - q.x, (b.y - q.y) / 0.6) < PILLAR.r + 8);
        if (wall || pil) {                                    // stops with a thud (kick it again)
          b.x = Math.max(LEFT + 3, Math.min(RIGHT - 3, b.x - b.vx * dt / sub)); b.y = Math.max(TOP + 5, Math.min(BOT - 1, b.y - b.vy * dt / sub));
          b.vx = 0; b.vy = 0; b.life = 30; G.fx.push({ type: 'dust', x: b.x, y: b.y, age: 0, dur: 0.3 });
        }
      }
    }
    G.barrels = G.barrels.filter(b => !b.done);
  }
  const frankAir = () => !!(G.frank.atk && G.frank.atk.type === 'leap' && G.frank.atk.fired && G.frank.atk.air > 0 && G.frank.atk.t < G.frank.atk.warn + G.frank.atk.air);
  const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
  function pushOutOfFrank(o) {
    if (frankAir()) return;
    const f = G.frank, dx = o.x - f.x, dy = (o.y - f.y) * 1.6, d = Math.hypot(dx, dy), min = 30;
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
      if (!boom && !frankAir() && Math.hypot(b.x - f.x, (b.y - f.y) / 0.6) < 30) boom = true;
      if (!boom) for (const z of G.zombies) if (z.hp > 0 && dist(b.x, b.y, z.x, z.y) < 12) { boom = true; break; }
      if (!boom && G.barrels.some(o => dist(o.x, o.y, b.x, b.y) < 12)) boom = true;
      if (!boom && G.pillars.some(q => q.hp > 0 && Math.hypot(b.x - q.x, (b.y - q.y) / 0.6) < PILLAR.r)) boom = true;
      if (!boom) continue;
      b.done = true;
      for (const o of G.barrels) if (dist(o.x, o.y, b.x, b.y) < BIG.r) blowBarrel(o, b.owner);
      for (const z of G.zombies) if (z.hp > 0 && Math.hypot(z.x - b.x, (z.y - b.y) / 0.6) < BIG.r) {
        const a = Math.atan2(z.y - b.y, z.x - b.x); hitZombie(b.owner, z, BIG.zombie * b.mul, Math.cos(a) * 180, Math.sin(a) * 180);
      }
      if (!frankAir() && Math.hypot(f.x - b.x, (f.y - b.y) / 0.6) < BIG.r + 24) hitFrank(b.owner, BIG.frank * b.mul);
      G.fx.push({ type: 'boom', x: b.x, y: b.y, r: BIG.r, age: 0, dur: 0.6 }); G.shake = Math.max(G.shake, 0.2);
    }
    G.bigs = G.bigs.filter(b => !b.done);
  }
  function updateShots(dt) {
    const f = G.frank;
    for (const s of G.shots) {
      s.t += dt; s.life -= dt; s.spin += dt * 14;
      if (s.homing && s.target) {
        const tx = s.target.kind === 'frank' ? f.x : s.target.z.x, ty = s.target.kind === 'frank' ? f.y - 36 : s.target.z.y - 12;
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
      if (s.life > 0 && f.hp > 0 && !frankAir() && !s.hit.has('frank') && dist(s.x, s.y, f.x, f.y - 38) < s.r + 28) { s.hit.add('frank'); hitFrank(s.owner, s.dmg); if (--s.pierce <= 0) s.life = 0; }
    }
    G.shots = G.shots.filter(s => s.life > 0);
  }

  // ---------- Frank ----------
  const standing = () => G.players.filter(p => !p.down && !p.out);
  function frankTarget() {
    let best = null, bd = Infinity;
    for (const p of standing()) { const d = dist(p.x, p.y, G.frank.x, G.frank.y) + (p.trap > 0 ? 400 : 0); if (d < bd) { bd = d; best = p; } }
    return best;
  }
  function startAttack(phase) {
    const f = G.frank, tg = frankTarget(), rage = phase === 3;
    const pools = { 1: ['stomp', 'stomp', 'summon', 'leap'], 2: ['stomp', 'goo', 'slam', 'zap', 'charge', 'summon', 'bubble', 'leap'],
      3: ['stomp', 'goo', 'zap', 'slam', 'charge', 'bubble', 'charge', 'zap', 'leap', 'bubble'] };
    let type = pools[phase][Math.floor(Math.random() * pools[phase].length)];
    if (f.lastType === type && type !== 'goo') type = pools[phase][Math.floor(Math.random() * pools[phase].length)];   // fewer repeats
    if (Q.get('atk') && (Q.get('demo') || Q.get('sim'))) type = Q.get('atk');      // test hook: &atk=leap|bubble|...
    if (!tg) type = 'summon';
    f.lastType = type;
    const a = { type, t: 0, fired: false, rage };
    if (type === 'stomp') Object.assign(a, { warn: rage ? 0.75 : 1.1, after: 0.5, x: f.x, y: f.y, r: 78 });
    else if (type === 'summon') Object.assign(a, { warn: 0.6, after: 0.4 });
    else if (type === 'zap') Object.assign(a, { warn: 0.8, after: (rage ? 6 : 4) * 0.4 + 0.8, n: rage ? 6 : 4, k: 0, strikes: [] });
    else if (type === 'bubble') Object.assign(a, { warn: 0.9, after: 0.6 });
    else if (type === 'leap') Object.assign(a, { warn: 0.45, air: rage ? LEAP.air * 0.8 : LEAP.air, after: (rage ? LEAP.air * 0.8 : LEAP.air) + 0.55, tg: G.players.indexOf(tg), lx: tg.x, ly: tg.y, sx: f.x, sy: f.y });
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
    G.fx.push({ type: 'warn', kind: type, age: 0, dur: 0.05 });          // sound cue for everyone
  }
  function fireAttack(a) {
    const f = G.frank;
    if (a.type === 'stomp') {
      for (const p of standing()) { const dx = p.x - a.x, dy = (p.y - a.y) / 0.6; if (Math.hypot(dx, dy) < a.r) hurt(p, 22, a.x, a.y, 260, 'stomp'); }
      G.fx.push({ type: 'shock', x: a.x, y: a.y, r: a.r, age: 0, dur: 0.5 }); G.shake = 0.3;
      for (const b of G.barrels) if (Math.hypot(b.x - a.x, (b.y - a.y) / 0.6) < a.r) blowBarrel(b);      // his own stomp sets barrels off next to him
    } else if (a.type === 'bubble') {
      const st = standing().filter(p => p.trap <= 0);
      const n = a.rage ? st.length : Math.min(st.length, 2);
      st.sort(() => Math.random() - 0.5).slice(0, n).forEach((p, i) => {
        const ang = Math.atan2(p.y - f.y, p.x - f.x) + (i % 2 ? 0.3 : -0.3);
        G.bubbles.push({ x: f.x + Math.cos(ang) * 20, y: f.y + 4, vx: Math.cos(ang) * BUBBLE.speed, vy: Math.sin(ang) * BUBBLE.speed, life: BUBBLE.life, tg: G.players.indexOf(p) });
      });
      if (a.rage && st.length === 1) { const p = st[0], ang = Math.atan2(p.y - f.y, p.x - f.x) + 0.9; G.bubbles.push({ x: f.x, y: f.y + 4, vx: Math.cos(ang) * BUBBLE.speed, vy: Math.sin(ang) * BUBBLE.speed, life: BUBBLE.life, tg: G.players.indexOf(p) }); }
    } else if (a.type === 'leap') {
      a.sx = f.x; a.sy = f.y; f.charge = null;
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
  // Leap: the red circle follows the target for a moment, then locks; Frank flies over and lands on it
  function leapTick(a, dt) {
    const f = G.frank, k = (a.t - a.warn) / a.air, tg = G.players[a.tg];
    if (a.t - a.warn < LEAP.follow * (a.air / LEAP.air) && tg && !tg.down) {
      const kf = Math.min(1, dt * 5); a.lx += (tg.x - a.lx) * kf; a.ly += (tg.y - a.ly) * kf;
      a.lx = Math.max(LEFT + 20, Math.min(RIGHT - 20, a.lx)); a.ly = Math.max(TOP + 20, Math.min(BOT - 10, a.ly));
    }
    if (k < 1) { const e = k * k * (3 - 2 * k); f.x = a.sx + (a.lx - a.sx) * e; f.y = a.sy + (a.ly - a.sy) * e; return; }
    if (a.landed) return;
    a.landed = true; f.x = a.lx; f.y = a.ly;
    for (const p of standing()) if (Math.hypot(p.x - f.x, (p.y - f.y) / 0.6) < LEAP.r) hurt(p, LEAP.dmg, f.x, f.y, 280, 'leap');
    for (const z of G.zombies) if (Math.hypot(z.x - f.x, (z.y - f.y) / 0.6) < LEAP.r) { const g = Math.atan2(z.y - f.y, z.x - f.x); z.kvx += Math.cos(g) * 160; z.kvy += Math.sin(g) * 160; }
    for (const q of G.pillars) if (q.hp > 0 && Math.hypot(q.x - f.x, (q.y - f.y) / 0.6) < 34) hitPillar(q);
    G.fx.push({ type: 'shock', x: f.x, y: f.y, r: LEAP.r, age: 0, dur: 0.5 }); G.fx.push({ type: 'land', x: f.x, y: f.y, age: 0, dur: 0.05 }); G.shake = 0.45;
    for (const b of G.barrels) if (Math.hypot(b.x - f.x, (b.y - f.y) / 0.6) < LEAP.r) blowBarrel(b);
    pushOutOfPillars(f, 18);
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
      for (const b of G.barrels) if (Math.hypot(b.x - f.x, (b.y - f.y) / 0.6) < 30) blowBarrel(b);
      const pil = G.pillars.find(q => q.hp > 0 && Math.hypot(f.x - q.x, (f.y - q.y) / 0.6) < PILLAR.r + 20);
      if (pil) { hitPillar(pil); f.x -= c.vx * dt * 2; f.y -= c.vy * dt * 2; }
      if (wx !== f.x || wy !== f.y || pil) {         // he ran into the wall or a pillar: CRASH, dizzy for a while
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
      if (a.fired && a.type === 'leap') leapTick(a, dt);
      if (a.fired && a.t >= a.warn + a.after && !f.charge) { f.atk = null; f.next = phase === 1 ? 3.0 : phase === 2 ? 2.3 : 1.6; }
      return;
    }
    const tg = frankTarget();
    if (tg) {                                      // lumber toward the nearest player
      const d = dist(tg.x, tg.y, f.x, f.y);
      if (d > 52) { const sp = phase === 3 ? 28 : 20; f.x += (tg.x - f.x) / d * sp * dt; f.y += (tg.y - f.y) / d * sp * dt; f.step += dt; }
    }
    f.y = Math.max(TOP + 20, f.y);
    pushOutOfPillars(f, 18);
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
      for (const p of st) { if (p.trap > 0) continue; const d = dist(p.x, p.y, z.x, z.y) - (p.guard > 0 && dist(p.x, p.y, z.x, z.y) < 140 ? 1000 : 0); if (d < bd) { bd = d; tg = p; } }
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
      pushOutOfFrank(z); pushOutOfPillars(z, z.kind === 'brute' ? 10 : 6);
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
      if (G.pillars.some(q => q.hp > 0 && Math.hypot(s.x - q.x, (s.y + 12 - q.y) / 0.6) < PILLAR.r + 2)) { s.life = 0; s.landed = true; continue; }
      for (const p of standing()) if (p.trap <= 0 && dist(p.x, p.y - 12, s.x, s.y) < 11) { hurt(p, 8, s.x, s.y, 50, 'spit'); s.life = 0; G.puddles.push({ x: p.x, y: p.y, r: 12, life: 3, max: 3, dps: 5 }); break; }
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
    if (c.charge >= 1 && frankAir()) c.charge = 0.98;           // wait until he lands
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
      if (ph > 1) { G.fx.push({ type: 'roar', age: 0, dur: 0.05 }); spawnBarrel(); }
    }
    G.banner.t -= dt; G.shake = Math.max(0, G.shake - dt);
    for (const p of G.players) updatePlayer(p, dt);
    updateFrank(dt); spawnWaves(dt); updateZombies(dt); updateShots(dt); updateBigs(dt); updateSpits(dt); updatePuddles(dt);
    updateCoil(dt); updatePickups(dt); updateBarrels(dt); updateBubbles(dt);
    for (const q of G.pillars) q.fx = Math.max(0, q.fx - dt);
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
    const d = dist(p.x, p.y, f.x, f.y) || 1;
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
    // v3: barrels, goo bubbles, leaps, stuck friends
    if (!(a && !a.fired)) {
      const kick = G.barrels.find(b => !b.vx && !b.vy && dist(b.x, b.y, f.x, f.y) < 190 && dist(b.x, b.y, p.x, p.y) < 110);
      if (kick && !c && p.cls !== 'shooter') {                                              // stand behind the barrel, then walk through it toward Frank
        const ux = (f.x - kick.x) / (dist(f.x, f.y, kick.x, kick.y) || 1), uy = (f.y - kick.y) / (dist(f.x, f.y, kick.x, kick.y) || 1);
        const bx = kick.x - ux * 16, by = kick.y - uy * 16, db = dist(p.x, p.y, bx, by);
        if (db > 5) { mx = (bx - p.x) / db; my = (by - p.y) / db; } else { mx = ux; my = uy; }
      }
    }
    const mate = G.players.find(o => o !== p && o.trap > 0 && !o.down && dist(o.x, o.y, p.x, p.y) < 170);
    if (mate) { const dm = dist(p.x, p.y, mate.x, mate.y) || 1; mx = (mate.x - p.x) / dm; my = (mate.y - p.y) / dm; }
    if (a && a.type === 'leap' && a.fired && !a.landed && Math.hypot(p.x - a.lx, (p.y - a.ly) / 0.6) < LEAP.r + 14) {
      let bs = -1;                                                   // pick the way out that ends farthest from the circle (walls stop you)
      for (let i = 0; i < 8; i++) {
        const ux = Math.cos(i * Math.PI / 4), uy = Math.sin(i * Math.PI / 4);
        const nx = Math.max(LEFT, Math.min(RIGHT, p.x + ux * 60)), ny = Math.max(TOP, Math.min(BOT, p.y + uy * 60));
        const sc = Math.hypot(nx - a.lx, (ny - a.ly) / 0.6) - (G.pillars.some(q => q.hp > 0 && dist(nx, ny, q.x, q.y) < 24) ? 40 : 0);
        if (sc > bs) { bs = sc; mx = ux; my = uy; }
      }
    }
    for (const b of G.bubbles) {
      const db = dist(p.x, p.y, b.x, b.y);
      if (db < 55) { const s2 = Math.sign(-b.vy * (p.x - b.x) + b.vx * (p.y - b.y)) || 1; mx = -b.vy / BUBBLE.speed * s2; my = b.vx / BUBBLE.speed * s2; }
    }
    if (p.trap > 0) { mx = Math.floor(G.t * 7) % 2 ? 1 : -1; my = 0; }   // wiggle
    p.input.mx = mx; p.input.my = my;
    const shooterOk = p.cls !== 'shooter' || (d > 90 && d < 220 && !(a && !a.fired) && !(a && a.type === 'leap') && !G.bubbles.length);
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
    if (p.shieldT > 0) RaidArt.shieldBubble(ctx, p.x, p.y, t);
    if (p.fast > 0 && p.moving && Math.floor(t * 12) % 2) { ctx.fillStyle = 'rgba(90,180,255,.6)'; ctx.fillRect(p.x - p.face * 9 - 2, p.y - 3, 4, 2); }
    if (p.trap > 0) {
      RaidArt.trapBubble(ctx, p.x, p.y, t, p.trap / TRAP.t, p.wig);
      if (p === myP()) txt(L().wiggle, p.x, p.y - 46, 8, Math.floor(t * 6) % 2 ? '#b4ef8e' : '#ffffff');
    }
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
    const wind = f.atk && !f.atk.fired && (f.atk.type === 'slam' || f.atk.type === 'stomp' || f.atk.type === 'leap' || f.atk.type === 'bubble');
    const img = rage ? (wind ? IMG.frankRageWind : IMG.frankRage) : (wind ? IMG.frankWind : IMG.frank);
    const lift = leapLift();                         // how high he is during a leap (0 on the ground)
    drawShadow(f.x, f.y, 34 * (1 - lift / 260), 9 * (1 - lift / 260));
    if (!img) return;
    const bob = (f.charge ? 0 : Math.round(Math.sin(f.step * 5) * 1.5)) - Math.round(lift);
    ctx.save();
    if (f.hp <= 0) { ctx.globalAlpha = Math.max(0, 1 - G.endT); ctx.translate(f.x, f.y); ctx.rotate(Math.min(1.3, G.endT * 2)); ctx.translate(-f.x, -f.y); }
    if (f.flash > 0) ctx.filter = 'brightness(1.45)';
    if (wind && f.atk.t > f.atk.warn - 0.25) ctx.translate(rnd(-1, 1), 0);        // shaking just before it lands
    if (f.stun > 0) { ctx.translate(f.x, f.y); ctx.rotate(Math.sin(t * 6) * 0.06); ctx.translate(-f.x, -f.y); }
    ctx.drawImage(img, Math.round(f.x - 48), Math.round(f.y - 92 + bob), 96, 96);
    ctx.restore();
    if (f.stun > 0) RaidArt.dizzy(ctx, f.x, Math.max(74, f.y - 92), t);
    if (f.atk && f.atk.type === 'zap' && !f.atk.fired) RaidArt.neckSparks(ctx, f.x, f.y - 58, t);
  }
  function leapLift() {
    const a = G.frank.atk;
    if (!a || a.type !== 'leap' || !a.fired || !a.air) return 0;
    const k = (a.t - a.warn) / a.air;
    return k > 0 && k < 1 ? Math.sin(k * Math.PI) * 95 : 0;
  }
  function drawWarnings(t) {
    const a = G.frank.atk, f = G.frank;
    if (a && a.type === 'leap' && a.air && a.t < a.warn + a.air) RaidArt.warnCircle(ctx, a.lx, a.ly, LEAP.r, Math.max(0, Math.min(1, (a.t - a.warn) / a.air)), t);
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
    else if (e.type === 'trap' || e.type === 'tfree' || e.type === 'tpop' || e.type === 'kick') {
      const col = e.type === 'kick' ? '255,209,102' : e.type === 'tfree' ? '111,227,106' : '180,255,140';
      ctx.strokeStyle = `rgba(${col},${1 - k})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(e.x, e.y, (e.type === 'kick' ? 4 : 10) + k * 16, 0, Math.PI * 2); ctx.stroke();
    } else if (e.type === 'crumble') {
      ctx.fillStyle = `rgba(141,138,124,${1 - k})`;
      for (let i = 0; i < 8; i++) { const a = i * 0.8; ctx.fillRect(e.x + Math.cos(a) * (6 + k * 20) - 3, e.y - 20 + Math.sin(a) * 10 + k * k * 30, 6, 5); }
    }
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
    const f = G.frank, rage = phaseOf(G.t) === 3, T = L();
    // Frank's health
    const bw = 220, bx = W / 2 - bw / 2, by = 8;
    ctx.fillStyle = '#10131b'; ctx.fillRect(bx - 3, by - 3, bw + 6, 14);
    const LAYER = ['#7dff4a', '#ffd166', '#ff9a3d', '#ff5ea8', '#b48cff', '#5ee0ff'];
    const col = i => LAYER[(i - 1) % LAYER.length];
    ctx.fillStyle = f.layer > 1 ? col(f.layer - 1) : '#3a1418'; ctx.fillRect(bx, by, bw, 8);           // the bar already taken shows underneath
    if (f.layer > 1) { ctx.fillStyle = 'rgba(16,19,27,.55)'; ctx.fillRect(bx, by, bw, 8); }
    ctx.fillStyle = rage && Math.floor(t * 6) % 2 ? '#ff3030' : col(f.layer); ctx.fillRect(bx, by, bw * f.hp / f.maxHp, 8);
    if (f.layer > 1) txt(T.layer(f.layer), bx + bw + 16, by + 4, 10, col(f.layer));
    txt(`${T.frank}${rage ? '  ' + T.rage : ''}  ${Math.ceil(f.hp)}`, W / 2, by + 20, 9, rage ? '#ff6b5e' : '#e8ffc8');
    // time left
    const left = Math.max(0, DUR - G.t), mm = Math.floor(left / 60), ss = Math.floor(left % 60);
    txt(`${mm}:${String(ss).padStart(2, '0')}`, W - 30, 16, 13, left < 30 ? '#ff6b5e' : '#ffd166');
    // me
    const p = myP(), c = CLASSES[p.cls];
    const hx = 8, hy = 44;                          // in the lab wall at the top (nobody walks there)
    ctx.fillStyle = 'rgba(16,19,27,.75)'; ctx.fillRect(hx - 4, hy - 14, 150, 30);
    txt(`${c.icon} ${p.name}`, hx, hy - 6, 8, '#ffd166', 'left');
    ctx.fillStyle = '#10131b'; ctx.fillRect(hx - 1, hy + 2, 102, 8);
    ctx.fillStyle = p.hp / p.maxHp < 0.3 ? '#ff6b5e' : '#6fe36a'; ctx.fillRect(hx, hy + 3, 100 * Math.max(0, p.hp) / p.maxHp, 6);
    txt(`${Math.ceil(Math.max(0, p.hp))}`, hx + 112, hy + 6, 7, '#fff', 'left');
    txt(T.revives(Math.max(0, 2 - Math.max(0, p.downs - (p.down ? 1 : 0)))), hx + 70, hy - 6, 6, '#aab1c5', 'left');
    // skill
    const sx = 172, sy = 46, cdMax = c.cd, ready = p.skillCd <= 0;
    ctx.fillStyle = 'rgba(16,19,27,.75)'; ctx.beginPath(); ctx.arc(sx, sy - 4, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = ready ? '#ffd166' : '#555c6e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(sx, sy - 4, 13, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - p.skillCd / cdMax)); ctx.stroke();
    txt(ready ? T.ready : String(Math.ceil(p.skillCd)), sx, sy - 4, ready ? 6 : 9, ready ? '#ffd166' : '#fff');
    txt(T.classes[p.cls].skill, sx + 26, sy - 4, 6, '#aab1c5', 'left');
    // the team's share of Frank's health so far, and the grade it is worth
    const pct = teamPct(), gr = gradeOf(pct);
    txt(`⚔ ${pct}%${gr ? '  ' + gr.g : ''}`, W - 8, 40, 10, gr ? '#ffd166' : '#fff', 'right');
    if (f.stun > 0) txt(T.stunned, W / 2 + 34, by + 32, 9, Math.floor(t * 8) % 2 ? '#ffd166' : '#ffffff', 'left');
    if (p.power > 0) txt(`⚡ ${Math.ceil(p.power)}`, hx + 128, hy - 6, 7, '#ffe14a', 'left');
    if (p.fast > 0) txt(`👟 ${Math.ceil(p.fast)}`, hx + 128, hy + 6, 7, '#5ab4ff', 'left');
    if (p.shieldT > 0) txt('🫧', hx + 150, hy + 6, 8, '#aee6ff', 'left');
    // banner
    if (G.banner.t > 0) txt(G.banner.text, W / 2, 110, G.banner.rage ? 20 : 14, G.banner.rage ? '#ff3030' : '#ffd166');
    // a one-time tip the first time something new shows up (first few raids on this device)
    if (tip.t > 0) {
      ctx.font = 'bold 8px Galmuri11, monospace'; const w = Math.min(W - 16, ctx.measureText(tip.text).width + 16);
      ctx.globalAlpha = Math.min(1, tip.t * 2);
      ctx.fillStyle = 'rgba(16,19,27,.82)'; ctx.fillRect(W / 2 - w / 2, H - 26, w, 18);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 1; ctx.strokeRect(W / 2 - w / 2 + 0.5, H - 25.5, w - 1, 17);
      txt(tip.text, W / 2, H - 17, 8, '#fff');
      ctx.globalAlpha = 1;
    }
  }
  // ---------- tips: shown once per raid page visit, for the first few raids on a device ----------
  let tip = { text: '', t: 0 }, tipSeen = new Set(), tipQueue = [];
  const tipsOn = () => { try { return Number(localStorage.getItem('valp_raid_plays') || 0) < 6; } catch (e) { return true; } };
  function tipCheck(dt) {
    if (!G || G.over) return;
    const f = G.frank, a = f.atk, want = k => { if (!tipSeen.has(k)) { tipSeen.add(k); tipQueue.push(k); } };
    if (tipsOn()) {
      if (a && a.type !== 'summon') want(a.type);
      if (G.coil) want('coil');
      if (f.stun > 0) want('stun');
      if (G.pickups.length) want('pick');
      if (G.zombies.some(z => z.kind === 'brute')) want('brute');
      if (G.barrels.length) want('barrel');
      if (a && a.type === 'charge' && G.pillars.some(q => q.hp > 0)) want('pillar');
      const mine = myP();
      if (mine && mine.trap > 0) want('trapped');
      else if (G.players.some(o => o !== mine && o.trap > 0)) want('friend');
    }
    const me = myP(); if (me && me.power > POWER_T - 0.2) { tipSeen.delete('power'); want('power'); }
    tip.t -= dt;
    if (myP() && myP().trap > 0 && tipSeen.has('trapped') && tipQueue[0] === 'trapped') tip.t = 0;   // being stuck is urgent
    if (tip.t <= 0 && tipQueue.length) { const k = tipQueue.shift(); tip = { text: L().tips[k], t: k === 'power' ? 1.6 : 3.2 }; }
  }
  // ---------- game feel (js/juice.js): only drawing, the raid itself is not changed ----------
  // Each effect in G.fx is "felt" once (the host makes them; guests get the same ones in the state messages).
  const juice = VALPFx.create();
  // ---------- sound effects (made by code, no files; the site-wide 🔊 setting in sound_master.js sets the volume) ----------
  let ac = null, noiseBuf = null;
  const audio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; } return ac; };
  addEventListener('pointerdown', audio, { once: true }); addEventListener('keydown', audio, { once: true });
  const soundOn = () => !Q.get('sim') && !(window.VALPSound && !VALPSound.get().on);
  function tone(f0, f1, dur, type = 'square', vol = 0.1, delay = 0) {
    if (!soundOn() || !audio()) return;
    try {
      const o = ac.createOscillator(), g = ac.createGain(), s0 = ac.currentTime + delay;
      o.type = type; o.frequency.setValueAtTime(f0, s0); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), s0 + dur);
      g.gain.setValueAtTime(vol, s0); g.gain.exponentialRampToValueAtTime(0.001, s0 + dur);
      o.connect(g); g.connect(ac.destination); o.start(s0); o.stop(s0 + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  function noise(dur, vol, freq, delay = 0) {
    if (!soundOn() || !audio()) return;
    try {
      if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.8, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      const src = ac.createBufferSource(), g = ac.createGain(), fl = ac.createBiquadFilter(), at = ac.currentTime + delay;
      src.buffer = noiseBuf; fl.type = 'lowpass'; fl.frequency.setValueAtTime(freq, at); fl.frequency.exponentialRampToValueAtTime(80, at + dur);
      g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.001, at + dur);
      src.connect(fl); fl.connect(g); g.connect(ac.destination); src.start(at); src.stop(at + dur);
    } catch (e) { /* no audio */ }
  }
  const sndLast = {};
  const once = (k, gap) => { if (clock - (sndLast[k] || -9) < gap) return false; sndLast[k] = clock; return true; };
  const SND = {
    hit: () => once('hit', 0.07) && tone(520 + Math.random() * 120, 260, 0.05, 'square', 0.035),
    crit: () => once('crit', 0.06) && (tone(180, 70, 0.14, 'square', 0.09), noise(0.08, 0.08, 2400)),
    poof: () => once('poof', 0.05) && tone(380, 140, 0.12, 'triangle', 0.06),
    boom: () => { noise(0.5, 0.3, 1800); tone(110, 38, 0.4, 'sine', 0.22); },
    stomp: () => { noise(0.35, 0.22, 700); tone(90, 40, 0.3, 'sine', 0.2); },
    breakBar: () => { noise(0.6, 0.25, 2600); [392, 523, 659, 784].forEach((f, i) => tone(f, f, 0.14, 'square', 0.06, 0.1 + i * 0.08)); },
    strike: () => once('strike', 0.05) && (noise(0.15, 0.12, 5000), tone(1400, 300, 0.12, 'sawtooth', 0.04)),
    coil: () => { noise(0.4, 0.22, 6000); tone(1800, 200, 0.35, 'sawtooth', 0.07); },
    pick: () => { tone(660, 990, 0.1, 'triangle', 0.09); tone(990, 1480, 0.12, 'triangle', 0.07, 0.08); },
    hurt: () => once('hurt', 0.12) && tone(300, 110, 0.16, 'square', 0.07),
    block: () => tone(1500, 1100, 0.08, 'triangle', 0.07),
    trap: () => { tone(260, 520, 0.18, 'sine', 0.09); tone(520, 300, 0.2, 'sine', 0.06, 0.12); },
    free: () => { tone(400, 900, 0.12, 'triangle', 0.08); tone(900, 1400, 0.12, 'triangle', 0.06, 0.1); },
    pop: () => once('pop', 0.05) && (noise(0.15, 0.15, 3000), tone(700, 160, 0.18, 'square', 0.05)),
    kick: () => { tone(160, 60, 0.1, 'square', 0.1); noise(0.08, 0.08, 900); },
    crumble: () => { noise(0.6, 0.2, 900); tone(120, 50, 0.4, 'triangle', 0.1); },
    crash: () => { noise(0.4, 0.25, 1200); tone(140, 40, 0.35, 'square', 0.12); },
    down: () => [440, 330, 220].forEach((f, i) => tone(f, f * 0.95, 0.18, 'triangle', 0.08, i * 0.14)),
    up: () => [523, 659, 784].forEach((f, i) => tone(f, f, 0.1, 'triangle', 0.07, i * 0.07)),
    roar: () => { tone(160, 70, 0.8, 'sawtooth', 0.09); noise(0.7, 0.12, 500); },
    land: () => { noise(0.45, 0.3, 900); tone(80, 30, 0.4, 'sine', 0.26); },
    end: good => (good ? [523, 659, 784, 1047] : [392, 330, 262]).forEach((f, i) => tone(f, f, 0.18, 'square', 0.06, i * 0.12)),
    warn: kind => {
      if (kind === 'stomp' || kind === 'slam') tone(70, 110, 0.4, 'sawtooth', 0.05);
      else if (kind === 'charge') { tone(200, 90, 0.5, 'sawtooth', 0.08); noise(0.3, 0.06, 800); }
      else if (kind === 'leap') tone(150, 600, 0.45, 'triangle', 0.08);
      else if (kind === 'bubble') { for (let i = 0; i < 4; i++) tone(200 + i * 70, 380 + i * 70, 0.09, 'sine', 0.06, i * 0.12); }
      else if (kind === 'zap') noise(0.5, 0.07, 7000);
      else if (kind === 'goo') tone(300, 120, 0.35, 'sine', 0.06);
      else if (kind === 'summon') tone(110, 160, 0.35, 'sawtooth', 0.05);
    }
  };
  const felt = new WeakSet();
  let feltG = null, wasDown = false, lastStar = 0;
  function feel(e) {
    if (e.type === 'warn') { SND.warn(e.kind); return; }
    if (e.type === 'roar') { SND.roar(); return; }
    if (e.type === 'land') { SND.land(); return; }
    if (e.type === 'trap') { SND.trap(); juice.ring(e.x, e.y, { color: '#b4ef8e', r: 24, life: 0.35, width: 3 }); return; }
    if (e.type === 'tfree') { SND.free(); juice.sparks(e.x, e.y, { n: 12, colors: ['#6fe36a', '#ffffff'], speed: 150, life: 0.45, up: true }); return; }
    if (e.type === 'tpop') { SND.pop(); juice.sparks(e.x, e.y, { n: 8, colors: ['#b4ef8e', '#7dff4a', '#ffffff'], speed: 130, life: 0.35 }); return; }
    if (e.type === 'kick') { SND.kick(); return; }
    if (e.type === 'crumble') { SND.crumble(); juice.shake(3, 0.25); return; }
    if (e.type === 'hit') SND[e.crit ? 'crit' : 'hit']();
    else if (e.type === 'poof') SND.poof();
    else if (e.type === 'boom') SND.boom();
    else if (e.type === 'shock') (e.r >= 110 ? SND.breakBar : e.r === 60 ? SND.crash : SND.stomp)();
    else if (e.type === 'strike') SND.strike();
    else if (e.type === 'coilzap') SND.coil();
    else if (e.type === 'pick') SND.pick();
    else if (e.type === 'num' && e.color === '#7ad3ff') SND.block();
    else if (e.type === 'num' && e.color === '#ff6b5e' && G && myP() && Math.hypot(e.x - myP().x, e.y + 30 - myP().y) < 30) SND.hurt();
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
      SND.down();
      juice.flash('#ff3b3b', 0.4, 0.45); juice.shake(6, 0.4); juice.burst(me.x, me.y - 14, 'heavy', '#ff6b6b');
      if (mode === 'solo') juice.hitstop(0.1);
      VALPTouch.buzz(90);
    } else if (!down && wasDown && me && !me.out) {          // back on my feet
      SND.up();
      juice.ring(me.x, me.y - 10, { color: '#6fe36a', r: 40, life: 0.45, width: 3 });
      juice.sparks(me.x, me.y - 10, { n: 12, colors: ['#6fe36a', '#ffffff'], speed: 160, life: 0.5, up: true });
    }
    wasDown = down;
  }

  function render(t) {
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (G && G.shake > 0 && !(window.VALPAccess && VALPAccess.calm())) ctx.translate(rnd(-2, 2), rnd(-2, 2));
    juice.camera(ctx, W, H);
    ctx.drawImage(bg, 0, 0);
    if (!G) return;
    feelAll();
    for (const u of G.puddles) RaidArt.puddle(ctx, u.x, u.y, u.r, t, u.life / u.max);
    if (G.coil) RaidArt.coil(ctx, G.coil.x, G.coil.y, COIL.r, G.coil.charge, t, G.coil.on > 0, G.coil.life < 4);
    for (const k of G.pickups) (k.kind === 'heal' || k.kind === 'power' ? RaidArt.pickup : RaidArt.pickup2)(ctx, k.x, k.y, k.kind, t, k.life < 3);
    for (const p of G.players) if (p.aura > 0) RaidArt.guardArea(ctx, p.x, p.y, GUARD_R, p.aura / GUARD_SAFE, t);
    for (const p of G.players) if (p.cls === 'shooter' && !p.down && (p.charging > 0 || p.skillCd <= 0))
      RaidArt.aimLine(ctx, p.x, p.y, p.aim, p.charging > 0 ? aimReach(p) : 50, t, p.charging > 0);
    drawWarnings(t);
    const list = [];
    for (const p of G.players) list.push({ y: p.y - (p.down ? 20 : 0), d: () => drawPlayer(p, t) });
    for (const z of G.zombies) list.push({ y: z.y, d: () => drawZombie(z) });
    list.push({ y: G.frank.y + (leapLift() > 20 ? 400 : 0), d: () => drawFrank(t) });       // in the air he is drawn over everything
    for (const q of G.pillars) if (q.hp > 0) list.push({ y: q.y, d: () => RaidArt.pillar(ctx, q.x, q.y, q.hp, PILLAR.hp, t, q.fx) });
    for (const b of G.barrels) list.push({ y: b.y, d: () => RaidArt.barrel(ctx, b.x, b.y, t, !!(b.vx || b.vy), false) });
    list.sort((a, b) => a.y - b.y).forEach(o => o.d());
    const f = G.frank;                              // anyone standing behind Frank shows through his body
    for (const p of G.players) if (!p.down && p.y < f.y && Math.abs(p.x - f.x) < 40 && p.y > f.y - 80) { ctx.globalAlpha = 0.55; drawPlayer(p, t); ctx.globalAlpha = 1; }
    for (const s of G.shots) drawShot(s);
    for (const b of G.bigs) { drawShadow(b.x, b.y, 8); RaidArt.bigShot(ctx, b.x, b.y - 14, t); }
    for (const s of G.spits) RaidArt.spit(ctx, s.x, s.y, s.ang, t);
    for (const b of G.bubbles) RaidArt.gooBubble(ctx, b.x, b.y, t);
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

  // ---------- menu / results ----------
  function applyText() {
    const T = L();
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-gt]').forEach(el => { const v = T[el.dataset.gt]; if (typeof v === 'string') el.textContent = v; });
    $('classes').innerHTML = Object.keys(CLASSES).map(k => {
      const c = CLASSES[k], ct = T.classes[k];
      return `<button class="cls ${k === chosen ? 'on' : ''}" type="button" data-cls="${k}"><div class="ic">${c.icon}</div><b>${ct.name}</b><small>${ct.role}</small>
        <small>${ct.desc}</small><div class="st">${T.hp}: ${T[c.stats[0]]} · ${T.speed}: ${T[c.stats[1]]}</div></button>`;
    }).join('');
    $('classes').querySelectorAll('[data-cls]').forEach(b => b.onclick = () => { chosen = b.dataset.cls; try { localStorage.setItem('valp_raid_class', chosen); } catch (e) { /* ignore */ } applyText(); });
    skillBtn.textContent = G ? T.classes[myP().cls].skill : '';
    $('movesList').innerHTML = T.movesList.map(([i, x]) => `<i>${i}</i><span>${x}</span>`).join('');
    const b = bestPct();
    $('myBest').textContent = b > 0 ? `${T.best}: ${b}%${gradeOf(b) ? ' (' + gradeOf(b).g + ')' : ''}` : '';
    if ($('boardBox').open) loadBoard();
    trackLobby();
  }
  // ---------- my best, the saved ranking, and rewards (supabase/raid.sql) ----------
  const isMember = !!(me && !me.is_guest && me.game_name);
  const bestPct = () => { try { return Number(localStorage.getItem('valp_best_raid')) || 0; } catch (e) { return 0; } };
  const notSetUp = msg => /function|schema cache|does not exist|not find/i.test(String(msg || ''));
  async function loadBoard() {
    const T = L(), el = $('boardList');
    if (!window.VALP || !VALP.rpc) { el.textContent = T.boardOff; return; }
    el.textContent = T.boardLoading;
    try {
      const rows = await VALP.rpc('raid_top');
      el.innerHTML = rows && rows.length ? `<table class="board">${rows.map((r, i) => `<tr><td>${['🥇', '🥈', '🥉'][i] || (i + 1) + '.'}</td><td>${esc(r.game_name)}<br><i class="hint">${CLASSES[r.cls] ? CLASSES[r.cls].icon : ''} ${T.players(r.players)} · ${esc(r.grade || '-')}</i></td><td class="r">${r.pct}%</td></tr>`).join('')}</table>` : T.boardEmpty;
    } catch (e) { el.textContent = notSetUp(e.message) ? T.boardOff : T.boardOff; }
  }
  $('boardBox').addEventListener('toggle', () => { if ($('boardBox').open) loadBoard(); });
  // members: save this raid on the server, which pays the grade's reward (5 raids a day) and keeps the ranking
  async function claimReward(pct, secs) {
    const T = L(), line = $('payLine'), g = G;
    if (!isMember || !window.VALP || !VALP.rpc) { line.textContent = isMember ? T.notYet : T.guestReward; return; }
    if (secs < 20) { line.textContent = gradeOf(pct) ? '' : T.noGradeNoPay; return; }
    line.textContent = T.paying;
    try {
      const rows = await VALP.rpc('raid_claim', { p_pct: pct, p_secs: secs, p_players: g.players.length, p_cls: myP().cls });
      const r = rows && rows[0];
      if (g !== G) return;
      if (!r) { line.textContent = T.payFail; return; }
      line.textContent = r.paid ? T.paid(r.today, DAILY_PAID) : r.grade ? T.capped(DAILY_PAID) : T.noGradeNoPay;
    } catch (e) { if (g === G) line.textContent = notSetUp(e.message) ? T.notYet : T.payFail; }
  }
  function countPlay() {
    if (Q.get('demo') || Q.get('sim')) return;
    try { localStorage.setItem('valp_raid_plays', String(Number(localStorage.getItem('valp_raid_plays') || 0) + 1)); } catch (e) { /* ignore */ }
  }
  if (window.VALPLang) VALPLang.onChange(l => { lang = TEXT[l] ? l : 'en'; applyText(); });
  // every raid starts with "Get ready!" and 3 seconds to get a grip on the controls (nothing moves until GO)
  let holdUntil = 0;
  const held = () => performance.now() < holdUntil;
  function readyGo() {
    if (Q.get('demo') || Q.get('sim') || Q.get('rt')) return;       // test pages start at once
    holdUntil = performance.now() + 3000;
    const T = L();
    VALPTouch.countdown([touch
      ? { en: 'Drag on the screen to move · attacks are automatic', ko: '화면을 끌어서 이동 · 공격은 자동이에요', vi: 'Kéo trên màn hình để di chuyển · tấn công tự động' }
      : { en: 'WASD / arrows to move · attacks are automatic', ko: 'WASD / 방향키로 이동 · 공격은 자동이에요', vi: 'WASD / mũi tên để di chuyển · tấn công tự động' },
      (touch ? { en: 'Skill button: ', ko: '스킬 버튼: ', vi: 'Nút kỹ năng: ' } : { en: 'Space: ', ko: 'Space: ', vi: 'Space: ' })[lang] + T.classes[myP().cls].skill]);
  }
  function startSolo(startT = 0) {
    const p = newPlayer(myName, myChar, chosen, myLook);
    G = newGame([p], startT, Q.get('lay') && Q.get('demo') ? Number(Q.get('lay')) : undefined);
    state = 'play'; countPlay();
    $('menu').hidden = true; $('result').hidden = true;
    skillBtn.style.display = touch ? 'block' : 'none';
    applyText();
    readyGo();
  }
  $('startSolo').onclick = () => startSolo();
  $('again').onclick = () => { if (mode === 'solo') startSolo(); else leaveToMenu(); };
  $('toMenu').onclick = () => { if (mode !== 'solo') { leaveToMenu(); return; } $('result').hidden = true; $('menu').hidden = false; state = 'menu'; skillBtn.style.display = 'none'; };
  function showResult() {
    if (state === 'result' || !G) return;
    const T = L(), p = myP();
    state = 'result'; skillBtn.style.display = 'none';
    if (mode !== 'solo') setTimeout(() => leaveRoom(true), 1500);
    const pct = teamPct(), gr = gradeOf(pct);
    $('resTitle').textContent = G.reason === 'host' ? T.hostLeft : G.reason === 'time' ? T.time : T.down;
    const secs = Math.min(DUR, Math.floor(G.t));
    const oldBest = bestPct(), isBest = pct > oldBest && pct > 0 && !Q.get('demo') && !Q.get('sim');
    if (isBest) { try { localStorage.setItem('valp_best_raid', String(pct)); } catch (e) { /* ignore */ } }
    $('resBig').textContent = (gr ? `${T.grade} ${gr.g}` : T.noGrade) + (isBest ? `  ${T.newBest}` : '');
    SND.end(!!gr);
    if (isBest) VALPFx && juice.sparks && juice.sparks(W / 2, H / 2, { n: 30, colors: ['#ffd166', '#ffffff'], speed: 220, life: 0.8 });
    $('payLine').textContent = '';
    if (!Q.get('demo') && !Q.get('sim')) claimReward(pct, secs);
    const rw = gr ? Object.entries(gr.rw).map(([k, v]) => `${RES_ICON[k]} ${v}`).join(' · ') : '-';
    const rows = [[T.rTeam, `${pct}%`], [T.reward, rw], [T.rMine, Math.round(p.dmgFrank).toLocaleString()], [T.rZomb, Math.round(p.dmgZombie).toLocaleString()], [T.rKills, p.kills],
      [T.rTime, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`], [T.rClass, `${CLASSES[p.cls].icon} ${T.classes[p.cls].name}`], [T.best, `${Math.max(pct, oldBest)}%`]];
    if (p.barrelHits) rows.push([T.rBarrel, p.barrelHits]);
    if (G.players.length > 1) rows.push([T.rRescue, p.rescues]);
    if (G.bonus > 1) rows.push([T.rBonus, '+10%']);
    if (G.players.length > 1) {                     // everyone's damage to Frank, the top one is the MVP
      rows.push([`<b>${T.rTeamDmg}</b>`, '']);
      const best = Math.max(...G.players.map(o => o.dmgFrank));
      [...G.players].sort((a, b) => b.dmgFrank - a.dmgFrank).forEach(o => rows.push([`${CLASSES[o.cls].icon} ${esc(o.name)}${o === p ? T.youTag : ''}${o.dmgFrank === best && best > 0 ? ' ' + T.mvp : ''}`, Math.round(o.dmgFrank).toLocaleString()]));
    }
    $('resTable').innerHTML = rows.map(([a, b]) => `<tr><td>${a}</td><td class="r">${b}</td></tr>`).join('') + '';
    $('result').hidden = false;
  }

  // ---------- online rooms (2-4 players) ----------
  // Like Zombie Volley: the room owner (host) runs the raid for everyone and sends what is happening 15 times a second.
  // The others send their stick and skill presses, move their own character on their screen at once
  // (gently corrected by the host's copy), and draw everything else from what the host sends.
  const sb = window.VALP && VALP.sb, esc = (window.VALP && VALP.esc) || (x => String(x));
  let mode = 'solo', myIdx = 0, lobby = null, lobbyReady = false, room = null, roomId = null, hostName = null, roomCount = 1;
  let started = false, joinedAt = 0, sawHost = false, connectTimer = null, startTimer = null, acked = new Set();
  let skSeq = 0, lastSk = {}, sendT = 0, lastInp = '', lastInpAt = 0, lastStateAt = 0;
  const myP = () => G.players[myIdx];
  const ZK = { w: 'walker', r: 'runner', s: 'spitter', b: 'brute' };
  const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
  const charImg = (c, url) => `<img src="${esc(url && /^https:\/\//.test(url) ? url : `images/character/${/^[a-z0-9_]+$/.test(c || '') ? c : 'guest_boy'}_pixel.png`)}" alt="" width="32" height="32" style="image-rendering:pixelated">`;

  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'host' && roomId && !started;
    lobby.track({ name: myName, char: myChar, sprite: mySprite, cls: chosen, room: open ? roomId : null, count: roomCount }).catch(() => {});
  }
  function renderLobby() {
    if (!lobby) return;
    const T = L(), ul = $('roomList'), seen = new Set();
    const list = Object.values(lobby.presenceState()).map(a => a[a.length - 1])
      .filter(x => x && x.name && x.room && x.name !== myName && !seen.has(x.name) && seen.add(x.name));
    ul.innerHTML = '';
    list.forEach(x => {
      const li = document.createElement('li'), full = (x.count || 1) >= 4;
      li.innerHTML = `${charImg(x.char, x.sprite)}<span>${esc(T.roomOf(x.name))}<br><i class="hint">${Math.min(4, x.count || 1)}/4</i></span>`;
      const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = T.join;
      b.disabled = state !== 'menu' || full; b.onclick = () => openRoom('guest', String(x.room), x.name);
      li.appendChild(b); ul.appendChild(li);
    });
    $('roomHint').textContent = list.length ? T.roomsOpen : T.noRooms;
  }
  function setupLobby() {
    if (!sb) { $('roomHint').textContent = L().offline; $('createRoom').disabled = true; return; }
    $('roomHint').textContent = L().connecting;
    lobby = sb.channel('raid-lobby', { config: { presence: { key: myName } } });
    lobby.on('presence', { event: 'sync' }, renderLobby).subscribe(st => {
      if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
      else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('roomHint').textContent = L().offline;
    });
  }
  $('createRoom').onclick = () => { if (state === 'menu') openRoom('host', Math.random().toString(36).slice(2, 10), myName); };
  $('waitCancel').onclick = () => leaveToMenu();
  $('waitStart').onclick = () => hostBegin();

  // people in the room: the owner first, then in the order they came in
  function roomPeople() {
    if (!room) return [];
    const seen = new Set();
    return Object.values(room.presenceState()).map(a => a[a.length - 1])
      .filter(x => x && x.name && !seen.has(x.name) && seen.add(x.name))
      .sort((a, b) => (a.name === hostName ? -1 : b.name === hostName ? 1 : (a.t || 0) - (b.t || 0)));
  }
  function onRoomPresence() {
    const people = roomPeople(), T = L();
    if (people.some(x => x.name === hostName)) sawHost = true;
    if (started) return;
    $('waitList').innerHTML = people.slice(0, 4).map(x => `<li>${charImg(x.char, x.sprite)}<span>${esc(x.name)}${x.name === myName ? T.youTag : ''}${x.name === hostName ? ' 👑' : ''}<br><i class="hint">${CLASSES[x.cls] ? CLASSES[x.cls].icon + ' ' + T.classes[x.cls].name : ''}</i></span></li>`).join('');
    if (mode === 'host') {
      roomCount = Math.min(4, people.length); trackLobby();
      if (people.length >= 4) hostBegin();                      // full: start now
    } else if (mode === 'guest') {
      if (sawHost && !people.some(x => x.name === hostName)) leaveToMenu(T.roomClosed);
      else if (sawHost) $('waitText').textContent = T.waitGuest(hostName);
    }
  }
  function openRoom(role, id, host) {
    if (!sb) return;
    mode = role; roomId = id; hostName = host; started = false; sawHost = false; acked = new Set(); lastSk = {}; skSeq = 0; roomCount = 1;
    joinedAt = Date.now(); state = 'wait'; G = null;
    $('menu').hidden = true; $('result').hidden = true; $('wait').hidden = false; $('waitStart').hidden = role !== 'host';
    $('waitList').innerHTML = ''; $('waitText').textContent = role === 'host' ? L().waitHost : L().joining(host);
    room = sb.channel('raid-room-' + id, { config: { presence: { key: myName }, broadcast: { self: false } } });
    const r = room;
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('presence', { event: 'leave' }, ({ key }) => { if (r === room && started && !Object.keys(r.presenceState()).includes(key)) someoneLeft(key); })
      .on('broadcast', { event: 'start' }, ({ payload }) => { if (r === room && mode === 'guest' && !started) guestBegin(payload); })
      .on('broadcast', { event: 'input' }, ({ payload }) => { if (r === room && mode === 'host') takeInput(payload); })
      .on('broadcast', { event: 'state' }, ({ payload }) => { if (r === room && mode === 'guest' && started) applyState(payload); })
      .on('broadcast', { event: 'bye' }, ({ payload }) => { if (r === room) { if (started) someoneLeft(payload && payload.n); else onRoomPresence(); } })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') r.track({ name: myName, char: myChar, sprite: mySprite, cls: chosen, t: joinedAt });
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') leaveToMenu(L().noConnect);
      });
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (!started && mode === 'guest' && !sawHost) leaveToMenu(L().roomClosed); }, 12000);
  }
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer);
    if (!room) return;
    const r = room; room = null;
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { n: myName } }).catch(() => {});
    setTimeout(() => sb.removeChannel(r), 300);
  }
  function leaveToMenu(msg) {
    leaveRoom(true);
    mode = 'solo'; started = false; roomId = null; state = 'menu'; G = null; myIdx = 0;
    $('wait').hidden = true; $('result').hidden = true; $('menu').hidden = false; skillBtn.style.display = 'none';
    trackLobby(); renderLobby();
    if (msg) $('roomHint').textContent = msg;
  }
  addEventListener('beforeunload', () => { if (room) room.send({ type: 'broadcast', event: 'bye', payload: { n: myName } }); });

  // seats: [{ n: name, c: character id, s: picture url, k: class }] in player order (the owner is 0)
  function seatPlayers(seats) {
    return Promise.all(seats.map(async st => {
      const cid = /^[a-z0-9_]+$/.test(st.c || '') ? st.c : 'guest_boy';
      const look = st.n === myName ? myLook : await loadLook(cid, /^https:\/\//.test(st.s || '') ? st.s : null);
      return newPlayer(String(st.n).slice(0, 40), cid, CLASSES[st.k] ? st.k : 'fighter', look);
    }));
  }
  async function hostBegin() {
    if (started || mode !== 'host' || !room) return;
    started = true; trackLobby();
    const people = roomPeople().filter(x => x.name !== myName).slice(0, 3);
    const seats = [{ n: myName, c: myChar, s: mySprite, k: chosen }, ...people.map(x => ({ n: x.name, c: x.char, s: x.sprite, k: x.cls }))];
    const payload = { seats, lay: Math.floor(Math.random() * LAYOUTS.length) };
    const tell = () => { if (room && mode === 'host') room.send({ type: 'broadcast', event: 'start', payload }); };
    tell();
    let n = 0; clearInterval(startTimer);
    startTimer = setInterval(() => {                      // repeat until each of them has sent a stick message
      const waiting = seats.some((s, i) => i > 0 && !acked.has(i));
      if (!waiting || ++n > 25 || !room) clearInterval(startTimer); else tell();
    }, 400);
    myIdx = 0;
    beginRaid(await seatPlayers(seats), payload.lay);
  }
  async function guestBegin(payload) {
    const seats = payload && payload.seats;
    if (!Array.isArray(seats) || seats.length < 1 || seats.length > 4) return;
    const i = seats.findIndex(st => st && st.n === myName);
    if (i < 0) { leaveToMenu(L().roomFull); return; }
    started = true; clearTimeout(connectTimer); myIdx = i;
    const players = await seatPlayers(seats);
    beginRaid(players, Number(payload.lay) || 0);
    lastStateAt = performance.now();
  }
  function beginRaid(players, lay) {
    G = newGame(players, 0, lay); state = 'play'; sendT = 0; countPlay();
    $('wait').hidden = true; $('menu').hidden = true; $('result').hidden = true;
    skillBtn.style.display = touch ? 'block' : 'none';
    applyText();
    readyGo();
  }
  // ✕ in the corner of every screen (menu, waiting room, raid, results): back to town (asks first during a raid)
  VALPTouch.exitButton({ ask: () => state === 'play' && !!G && !G.over, onExit: () => leaveRoom(true) });
  function someoneLeft(name) {
    if (!name || !G || G.over) return;
    if (mode === 'guest') { if (name === hostName) hostGone(); return; }
    const p = G.players.find(o => o.name === name);
    if (!p || p === G.players[0] || p.left) return;
    p.left = true; p.out = true; p.down = true; p.hp = 0;
    G.fx.push({ type: 'num', x: p.x, y: p.y - 34, text: `${p.name} ${L().leftTxt}`, color: '#aab1c5', age: 0, dur: 1.6 });
  }
  function hostGone() { if (G.over) return; G.over = true; G.reason = 'host'; G.endT = 0; leaveRoom(false); setTimeout(showResult, 300); }

  // host side: a guest's stick + skill presses
  function takeInput(m) {
    if (!m || !Number.isInteger(m.i) || m.i < 1) return;
    acked.add(m.i);
    const p = G && G.players[m.i];
    if (!p || p.left) return;
    const cl = v => Math.max(-1.5, Math.min(1.5, Number(v) || 0));
    p.input.mx = cl(m.mx); p.input.my = cl(m.my);
    if (Number(m.sk) > (lastSk[m.i] || 0)) { lastSk[m.i] = Number(m.sk); p.input.skill = true; }
  }
  function packState() {
    const f = G.frank, a = f.atk;
    const fx = G.fx.filter(e => !e.sent); fx.forEach(e => { e.sent = true; });
    return {
      t: r1(G.t), dl: Math.round(G.dealt), ov: G.over ? G.reason : '', sh: r1(G.shake),
      bn: G.banner.t > 0 ? [G.banner.text, r1(G.banner.t), G.banner.rage ? 1 : 0] : null,
      f: [r1(f.x), r1(f.y), Math.round(f.hp), f.layer, f.flash > 0 ? 1 : 0, r1(f.step), f.charge ? 1 : 0, r1(f.stun)],
      fa: a ? { ty: a.type, t: r2(a.t), w: a.warn, fd: a.fired ? 1 : 0, x: r1(a.x || 0), y: r1(a.y || 0), r: a.r || 0, an: r2(a.ang || 0), l: a.len || 0, wd: a.width || 0,
        sp: a.spots ? a.spots.map(o => [r1(o.x), r1(o.y), o.r]) : null, zs: a.strikes ? a.strikes.filter(o => !o.done).map(o => [r1(o.x), r1(o.y), r2(o.at)]) : null,
        ai: a.air || 0, lx: r1(a.lx || 0), ly: r1(a.ly || 0) } : null,
      p: G.players.map(p => [r1(p.x), r1(p.y), p.dir, p.face, r1(p.hp), p.moving ? 1 : 0, p.down ? 1 : 0, p.out ? 1 : 0, p.downs, r2(p.revive),
        r2(p.guard), r2(p.aura), r2(p.charging), r2(p.aim), r1(p.skillCd), p.swing ? r2(p.swing.ang) : null, p.swing ? r2(p.swing.age) : 0,
        r2(p.blockFx), r2(p.inv), r2(p.charge), Math.round(p.cvx), Math.round(p.cvy), Math.round(p.dmgFrank), Math.round(p.dmgZombie), p.kills, p.left ? 1 : 0, r1(p.power),
        r2(p.trap), r2(p.wig), r1(p.fast), r1(p.shieldT), p.rescues, p.barrelHits]),
      z: G.zombies.map(z => [z.id, z.kind[0], r1(z.x), r1(z.y), Math.round(z.hp), Math.round(z.maxHp), z.face, z.flash > 0 ? 1 : 0, z.spitAnim > 0 ? 1 : 0]),
      s: G.shots.map(o => [o.kind, r1(o.x), r1(o.y), Math.round(o.vx), Math.round(o.vy), o.r]),
      b: G.bigs.map(o => [r1(o.x), r1(o.y), Math.round(o.vx), Math.round(o.vy)]),
      sp: G.spits.map(o => [r1(o.x), r1(o.y), Math.round(o.vx), Math.round(o.vy), r2(o.ang)]),
      pu: G.puddles.map(u => [r1(u.x), r1(u.y), u.r, r1(u.life), u.max]),
      co: G.coil ? [r1(G.coil.x), r1(G.coil.y), r2(G.coil.charge), r1(G.coil.life), G.coil.on] : null,
      pk: G.pickups.map(k => [k.id, Math.max(0, PICK_KINDS.indexOf(k.kind)), r1(k.x), r1(k.y), r1(k.life)]),
      pl: G.pillars.map(q => q.hp),
      br: G.barrels.map(b => [b.id, r1(b.x), r1(b.y), Math.round(b.vx), Math.round(b.vy)]),
      bu: G.bubbles.map(b => [r1(b.x), r1(b.y), Math.round(b.vx), Math.round(b.vy)]),
      fx
    };
  }
  // guest side: take the host's copy
  function applyState(s) {
    if (!s || !G || !Array.isArray(s.p) || s.p.length !== G.players.length) return;
    lastStateAt = performance.now();
    G.t = s.t; G.dealt = s.dl; G.shake = Math.max(G.shake, s.sh || 0);
    if (s.bn) G.banner = { text: String(s.bn[0]), t: s.bn[1], rage: !!s.bn[2] };
    const f = G.frank;
    f.tx = s.f[0]; f.ty = s.f[1]; f.hp = s.f[2]; f.layer = s.f[3]; if (s.f[4]) f.flash = 0.08; f.step = s.f[5]; f.charge = s.f[6] ? {} : null; f.stun = s.f[7] || 0;
    const fa = s.fa;
    f.atk = fa ? { type: fa.ty, t: fa.t, warn: fa.w, fired: !!fa.fd, x: fa.x, y: fa.y, r: fa.r, ang: fa.an, len: fa.l, width: fa.wd,
      spots: Array.isArray(fa.sp) ? fa.sp.map(([x, y, r]) => ({ x, y, r })) : [],
      strikes: Array.isArray(fa.zs) ? fa.zs.map(([x, y, at]) => ({ x, y, at, done: false })) : null,
      air: Number(fa.ai) || 0, lx: fa.lx, ly: fa.ly } : null;
    s.p.forEach((a, i) => {
      const p = G.players[i];
      if (i === myIdx) {                                 // my own character: keep my quick local movement, drift toward the host's copy
        const ex = a[0] - p.x, ey = a[1] - p.y;
        if (Math.hypot(ex, ey) > 48 || a[6]) { p.x = a[0]; p.y = a[1]; } else { p.x += ex * 0.2; p.y += ey * 0.2; }
      } else { p.tx = a[0]; p.ty = a[1]; p.dir = a[2]; p.face = a[3]; p.moving = !!a[5]; p.aim = a[13]; }
      p.hp = a[4]; p.down = !!a[6]; p.out = !!a[7]; p.downs = a[8]; p.revive = a[9]; p.guard = a[10]; p.aura = a[11]; p.charging = a[12];
      p.skillCd = a[14]; p.swing = a[15] == null ? null : { ang: a[15], age: a[16] }; p.blockFx = a[17]; p.inv = a[18];
      p.charge = a[19]; p.cvx = a[20]; p.cvy = a[21]; p.dmgFrank = a[22]; p.dmgZombie = a[23]; p.kills = a[24]; p.left = !!a[25]; p.power = a[26] || 0;
      p.trap = a[27] || 0; p.wig = a[28] || 0; p.fast = a[29] || 0; p.shieldT = a[30] || 0; p.rescues = a[31] || 0; p.barrelHits = a[32] || 0;
    });
    const old = new Map(G.zombies.map(z => [z.id, z]));
    G.zombies = (s.z || []).map(([id, k, x, y, hp, maxHp, face, fl, sp]) => {
      const z = old.get(id) || { id, kind: ZK[k] || 'walker', x, y, anim: Math.random() * 4, flash: 0, spitAnim: 0 };
      z.tx = x; z.ty = y; z.hp = hp; z.maxHp = maxHp; z.face = face; if (fl) z.flash = 0.08; z.spitAnim = sp ? 0.2 : 0;
      return z;
    });
    G.shots = (s.s || []).map(([kind, x, y, vx, vy, r], i) => ({ kind, x, y, vx, vy, r, spin: clock * 14 + i, t: clock }));
    G.bigs = (s.b || []).map(([x, y, vx, vy]) => ({ x, y, vx, vy }));
    G.spits = (s.sp || []).map(([x, y, vx, vy, ang]) => ({ x, y, vx, vy, ang }));
    G.puddles = (s.pu || []).map(([x, y, r, life, max]) => ({ x, y, r, life, max }));
    G.coil = Array.isArray(s.co) ? { x: s.co[0], y: s.co[1], charge: s.co[2], life: s.co[3], on: s.co[4] } : null;
    G.pickups = (s.pk || []).map(([id, k, x, y, life]) => ({ id, kind: PICK_KINDS[k] || 'heal', x, y, life }));
    if (Array.isArray(s.pl)) s.pl.forEach((hp, i) => { const q = G.pillars[i]; if (q) { if (hp < q.hp) q.fx = 0.3; q.hp = hp; } });
    const oldB = new Map(G.barrels.map(b => [b.id, b]));
    G.barrels = (s.br || []).map(([id, x, y, vx, vy]) => { const b = oldB.get(id) || { id, x, y }; b.tx = x; b.ty = y; b.vx = vx; b.vy = vy; return b; });
    G.bubbles = (s.bu || []).map(([x, y, vx, vy]) => ({ x, y, vx, vy }));
    if (Array.isArray(s.fx)) for (const e of s.fx) if (e && typeof e.type === 'string') G.fx.push(e);
    if (s.ov && !G.over) { G.over = true; G.reason = s.ov; G.endT = 0; setTimeout(showResult, 1400); }
  }
  function guestTick(dt) {
    const k = Math.min(1, dt * 12);
    if (!G.over) G.t += dt; else G.endT += dt;
    G.shake = Math.max(0, G.shake - dt); G.banner.t -= dt;
    const f = G.frank;
    if (f.tx != null) { f.x += (f.tx - f.x) * k; f.y += (f.ty - f.y) * k; }
    f.anim += dt; f.flash = Math.max(0, f.flash - dt);
    if (f.atk) f.atk.t += dt;
    f.stun = Math.max(0, f.stun - dt);
    if (G.coil) G.coil.life -= dt;
    for (const k of G.pickups) k.life -= dt;
    G.players.forEach((p, i) => {
      if (i !== myIdx) {
        if (p.tx != null) { p.x += (p.tx - p.x) * k; p.y += (p.ty - p.y) * k; }
        if (p.moving) p.anim += dt * 9;
      }
      if (p.swing) { p.swing.age += dt; if (p.swing.age > 0.25) p.swing = null; }
      for (const key of ['guard', 'aura', 'blockFx', 'inv', 'charge', 'skillCd', 'power', 'fast', 'shieldT', 'wig']) p[key] = Math.max(0, p[key] - dt);
      if (p.trap > 0) p.trap = Math.max(0.01, p.trap - dt);
      if (p.charging > 0) p.charging = Math.max(0.001, p.charging - dt);
    });
    for (const z of G.zombies) {
      if (z.tx != null) { z.x += (z.tx - z.x) * k; z.y += (z.ty - z.y) * k; }
      z.anim += dt * (z.kind === 'runner' ? 10 : 5); z.flash = Math.max(0, z.flash - dt);
    }
    for (const o of G.shots) { o.x += o.vx * dt; o.y += o.vy * dt; o.t += dt; o.spin += dt * 14; }
    for (const o of G.bigs) { o.x += o.vx * dt; o.y += o.vy * dt; }
    for (const o of G.barrels) { if (o.tx != null) { o.x += (o.tx - o.x) * k; o.y += (o.ty - o.y) * k; } }
    for (const o of G.bubbles) { o.x += o.vx * dt; o.y += o.vy * dt; }
    for (const q of G.pillars) q.fx = Math.max(0, q.fx - dt);
    for (const o of G.spits) { o.x += o.vx * dt; o.y += o.vy * dt; }
    for (const u of G.puddles) u.life = Math.max(0.01, u.life - dt);
    G.fx.forEach(e => { e.age += dt; }); G.fx = G.fx.filter(e => e.age < e.dur);
    // my character moves on my screen right away
    const p = myP();
    if (bot) { botInput(p); if (p.input.skill) { p.input.skill = false; skSeq++; } } else readInput(p);
    if (!p.down && !p.out && !G.over && p.trap <= 0) {
      let mx = p.input.mx, my = p.input.my; const ml = Math.hypot(mx, my);
      if (ml > 1) { mx /= ml; my /= ml; }
      if (ml > 0.2) { p.lastMx = mx; p.lastMy = my; }
      if (p.cls === 'shooter') { if (p.charging > 0) { if (ml > 0.2) p.aim = Math.atan2(my, mx); mx = 0; my = 0; } else p.aim = Math.atan2(p.lastMy, p.lastMx); }
      const c = CLASSES[p.cls], spd = c.speed * (p.fast > 0 ? 1.35 : 1);
      let vx = mx * spd, vy = my * spd;
      if (p.guard > 0) { vx *= 0.35; vy *= 0.35; }
      if (p.charge > 0) { vx = p.cvx; vy = p.cvy; }
      p.x = Math.max(LEFT, Math.min(RIGHT, p.x + vx * dt)); p.y = Math.max(TOP, Math.min(BOT, p.y + vy * dt));
      if (p.charge <= 0) pushOutOfFrank(p);
      pushOutOfPillars(p, 9);
      p.speedNow = Math.hypot(vx, vy); p.moving = p.speedNow > 8;
      if (p.moving) {
        p.anim += dt * 9;
        if (Math.abs(vx) > 4) p.face = vx < 0 ? -1 : 1;
        p.dir = Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? DIR.left : DIR.right) : (vy < 0 ? DIR.up : DIR.down);
      }
    }
    // send my stick and skill presses (when they change, and at least 4 times a second)
    const now = performance.now(), msg = { i: myIdx, mx: r2(p.input.mx), my: r2(p.input.my), sk: skSeq }, key = `${msg.mx},${msg.my},${msg.sk}`;
    if (room && ((key !== lastInp && now - lastInpAt > 45) || now - lastInpAt > 250)) {
      room.send({ type: 'broadcast', event: 'input', payload: msg }); lastInp = key; lastInpAt = now;
    }
    if (!G.over && now - lastStateAt > 8000) hostGone();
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
    if (G && state === 'play' && held()) {
      // "Get ready!": nothing moves yet (the host keeps everyone's screen in step)
      if (mode === 'host' && room && (sendT += dt) >= 1 / 15) { sendT = 0; room.send({ type: 'broadcast', event: 'state', payload: packState() }); }
    } else if (G && state === 'play') {
      if (mode === 'guest') guestTick(dt);
      else {
        if (bot) botInput(G.players[0]); else readInput(G.players[0]);
        // solo only: a short freeze and slow motion on big moments (the host keeps normal speed for everyone)
        if (mode !== 'solo') update(dt);
        else if (!juice.frozen()) update(dt * juice.speed());
        if (mode === 'host' && room && (sendT += dt) >= 1 / 15) { sendT = 0; room.send({ type: 'broadcast', event: 'state', payload: packState() }); }
      }
    }
    render(clock);
    requestAnimationFrame(loop);
  }
  applyText();
  if (!Q.get('demo') && !Q.get('sim')) setupLobby();
  // online test: ?rt=<room>&role=host|guest&name=..&host=..&cls=..&bot=1 (the host starts after &wait= seconds)
  if (Q.get('rt') && sb) {
    if (CLASSES[Q.get('cls')]) chosen = Q.get('cls');
    if (Q.get('role') === 'host') { openRoom('host', Q.get('rt'), myName); setTimeout(hostBegin, (Number(Q.get('wait')) || 8) * 1000); }
    else openRoom('guest', Q.get('rt'), Q.get('host') || '');
    window.__raidDbg = () => ({ state, mode, myIdx, n: G && G.players.length, t: G && Math.round(G.t), pct: G && teamPct(), z: G && G.zombies.length,
      ps: G && G.players.map(p => [p.name, p.cls, Math.round(p.x), Math.round(p.y), Math.round(p.hp), Math.round(p.dmgFrank), p.rescues, p.barrelHits, r1(p.trap)]) });
  }
  if (Q.get('demo')) {
    if (CLASSES[Q.get('cls')]) chosen = Q.get('cls');
    startSolo(Number(Q.get('t')) || 0);
    const warp = Number(Q.get('warp')) || 0;            // test hook: play this many seconds at once (bot or standing still)
    for (let i = 0; i < warp * 60 && !G.over; i++) { if (bot) botInput(G.players[0]); update(1 / 60); }
    if (Q.get('hit')) hitFrank(G.players[0], Number(Q.get('hit')));      // test: pretend this much damage was done
    window.__raid = { G: () => G, step: (sec, inp) => { for (let i = 0; i < sec * 60 && !G.over; i++) { if (inp) Object.assign(G.players[0].input, inp(i)); else if (bot) botInput(G.players[0]); update(1 / 60); } } };
    if (Q.get('skill')) {                                               // test: use the skill now, then play &after= seconds
      const p = G.players[0]; p.skillCd = 0; p.input.skill = true;
      for (let i = 0; i < (Number(Q.get('after')) || 0) * 60 && !G.over; i++) { if (bot) botInput(p); update(1 / 60); }
    }
  }
  // fast balance test: ?sim=1&cls=... runs a whole raid with the bot instantly and writes the result into the title
  if (Q.get('sim')) {
    if (CLASSES[Q.get('cls')]) chosen = Q.get('cls');
    const runs = Number(Q.get('sim')) || 1, out = [];
    for (let r = 0; r < runs; r++) {
      startSolo(0); const p = G.players[0];
      for (let i = 0; i < 20000 && !G.over; i++) { botInput(p); update(1 / 60); }
      out.push(`${G.reason}:${Math.round(G.t)}s:${teamPct()}%:F${Math.round(p.dmgFrank)}:Z${Math.round(p.dmgZombie)}:K${p.kills}:B${p.barrelHits}:hp${Math.round(G.frank.hp)}:${Object.entries(G.taken).map(([k, v]) => k + Math.round(v)).join(',')}`);
      G.over = true;
    }
    state = 'menu'; document.title = 'SIM ' + out.join(' | ');
    const pre = document.createElement('pre'); pre.id = 'simOut'; pre.textContent = out.join('\n'); pre.style.cssText = 'position:fixed;z-index:99;color:#fff;background:#000;top:40px;left:8px'; document.body.appendChild(pre);
  }
  requestAnimationFrame(loop);
})();
