// VALP Town - ❄️ Snowball Fight (2026-12-20).
//
// Two teams on a snowy field split by a line in the middle. Throw snowballs at the other team: every hit is 1 point
// for your team, and the one who is hit gets dizzy for a moment. After the round (3 minutes) the team with more points wins.
//   Solo: you (+ bot buddies) against snowman bots.
//   Online (2-8 people): "Team battle" splits people into red and blue, "Together" puts everyone on one team against the bots.
//   Empty spots are filled by snowman bots.
//
// Online works like VALP Hold'em / Zombie Volley: lobby presence channel 'snowball-lobby' lists open rooms; a room is the
// channel 'snowball-room-<id>' and js/net.js (VALPNet) carries the game messages, straight between browsers when it can.
// To keep the message count low (see the infra plan):
//   - the host's computer runs the game and sends a small snapshot 10x a second on a direct line, only 4x a second when it
//     has to go through Supabase; between snapshots everyone moves the players on by their speed (dead reckoning);
//   - each guest moves their own player on their own screen and only sends their position when their direction changes
//     (plus a slow beat), and one message per throw;
//   - nothing is saved to the database. Best result: localStorage 'valp_best_snowball'.
(() => {
  VALPLang.add({
    en: {
      'sb.title': '❄️ Snowball Fight', 'sb.leave': 'Leave', 'sb.throwBtn': 'THROW',
      'sb.intro': 'Two teams, one snowy field. Hit the other team with snowballs! Each hit = <b>1 point</b>. After <b>3 minutes</b> the team with more points wins.',
      'sb.vsBots': 'Play now (with snowman bots)', 'sb.teamSize': 'Players per team:', 'sb.botLevel': 'Snowman bots:',
      'sb.playNow': '▶ Play now', 'sb.online': 'Online with members (2-8 people)', 'sb.createRoom': '➕ Make a room',
      'sb.roomNote': 'Team battle (people split into red and blue) or all together against the snowman bots. Empty spots are filled by bots.',
      'sb.connecting': 'Connecting...', 'sb.controls': 'Controls',
      'sb.controlsText': 'Move: arrows or WASD · Throw: click where to throw, or Space (aims at the nearest player).<br>Phone: joystick + ❄️ button. Snowballs come back by themselves (5 at most).',
      'sb.back': 'Back to town', 'sb.feedback': '💬 Feedback', 'sb.waiting': 'Waiting...', 'sb.modeLbl': 'Game:', 'sb.timeLbl': 'Time:',
      'sb.start': '▶ Start', 'sb.cancel': 'Cancel', 'sb.again': 'Play again', 'sb.menu': 'Menu',
      'sb.easy': 'Easy', 'sb.normal': 'Normal', 'sb.hard': 'Hard', 'sb.min': '{n} min',
      'sb.modeTeam': '🔴 vs 🔵 Team battle', 'sb.modeCoop': '🤝 Together vs bots',
      'sb.ruleTeam': 'People split red, blue, red, blue as they joined. Up to {max} people.',
      'sb.ruleCoop': 'Everyone is on the red team against the snowman bots. Up to {max} people.',
      'sb.red': 'Red', 'sb.blue': 'Blue', 'sb.us': 'Us', 'sb.bots': 'Bots',
      'sb.you': ' (you)', 'sb.host': 'host', 'sb.bot': 'snowman bot',
      'sb.open': 'Your room is open! Waiting for friends...', 'sb.joining': "Joining {name}'s room...", 'sb.inRoom': "In {name}'s room. The host starts the game.",
      'sb.roomOf': "{name}'s room", 'sb.seatsNote': '{n}/{max} people · {mode}', 'sb.join': 'Join', 'sb.looking': 'looking around', 'sb.playing': 'playing',
      'sb.openRooms': 'Open rooms:', 'sb.noRooms': 'No open rooms yet. Make one!', 'sb.nobody': 'Nobody else is here right now. Make a room and wait, or play with the bots.',
      'sb.offline': 'Online play is not available right now.', 'sb.cantConnect': 'Could not connect to the room.', 'sb.cantJoin': 'Could not join (the room may be closed).',
      'sb.closed': 'The host closed the room.', 'sb.full': 'The room is full.', 'sb.hostLeft': 'The host left, so the game ended.',
      'sb.lost': 'Lost the connection to the host.', 'sb.direct': '⚡ direct', 'sb.server': '🌐 server',
      'sb.redWins': '🔴 Red team wins!', 'sb.blueWins': '🔵 Blue team wins!', 'sb.draw': '🤝 Draw!', 'sb.weWin': '🎉 Your team wins!', 'sb.weLose': '😢 Your team lost...',
      'sb.score': '{a} : {b}', 'sb.hits': '{n} hits', 'sb.mvp': '⭐ MVP', 'sb.best': 'Your best: {n} hits in one round.', 'sb.newBest': '🏆 New best: {n} hits!',
      'sb.waitHost': 'Waiting for the host to start another round...', 'sb.ready1': 'Arrows / WASD move · click or Space throws',
      'sb.ready1t': 'Joystick moves · ❄️ throws (hold to keep throwing)', 'sb.ready2': 'Hit the other team! Snowballs come back by themselves.',
      'sb.you2': 'YOU', 'sb.empty': 'No snowballs! Wait a moment...',
      'sb.ready3': '⭐ Step on a snow pile for 3 GIANT snowballs. Last 30 seconds = double points!',
      'sb.giant': '⭐ 3 giant snowballs!', 'sb.blizzard': '🌨️ Blizzard time! Hits are worth 2 points', 'sb.x2': 'x2',
      'sb.combo2': 'Double!', 'sb.combo3': 'Triple!', 'sb.comboN': '{n} in a row!'
    },
    ko: {
      'sb.title': '❄️ 눈싸움', 'sb.leave': '나가기', 'sb.throwBtn': '던지기',
      'sb.intro': '두 팀이 눈밭에서 눈싸움! 상대 팀을 눈덩이로 맞히면 <b>1점</b>이에요. <b>3분</b>이 지나면 점수가 많은 팀이 이겨요.',
      'sb.vsBots': '바로 하기 (눈사람 봇과)', 'sb.teamSize': '팀당 인원:', 'sb.botLevel': '눈사람 봇:',
      'sb.playNow': '▶ 바로 시작', 'sb.online': '멤버들과 온라인 (2~8명)', 'sb.createRoom': '➕ 방 만들기',
      'sb.roomNote': '팀 대결(사람들이 빨강/파랑으로 나뉨) 또는 다 같이 눈사람 봇과 싸우기. 빈자리는 봇이 채워요.',
      'sb.connecting': '연결 중...', 'sb.controls': '조작',
      'sb.controlsText': '이동: 방향키 또는 WASD · 던지기: 던질 곳을 클릭, 또는 Space (가장 가까운 상대를 노려요).<br>휴대폰: 조이스틱 + ❄️ 버튼. 눈덩이는 저절로 다시 생겨요 (최대 5개).',
      'sb.back': '마을로', 'sb.feedback': '💬 의견', 'sb.waiting': '기다리는 중...', 'sb.modeLbl': '게임 방식:', 'sb.timeLbl': '시간:',
      'sb.start': '▶ 시작', 'sb.cancel': '취소', 'sb.again': '한 판 더', 'sb.menu': '메뉴',
      'sb.easy': '쉬움', 'sb.normal': '보통', 'sb.hard': '어려움', 'sb.min': '{n}분',
      'sb.modeTeam': '🔴 vs 🔵 팀 대결', 'sb.modeCoop': '🤝 다 같이 vs 봇',
      'sb.ruleTeam': '들어온 순서대로 빨강, 파랑, 빨강, 파랑으로 나뉘어요. 최대 {max}명.',
      'sb.ruleCoop': '모두 빨강 팀이 되어 눈사람 봇과 싸워요. 최대 {max}명.',
      'sb.red': '빨강', 'sb.blue': '파랑', 'sb.us': '우리 팀', 'sb.bots': '봇 팀',
      'sb.you': ' (나)', 'sb.host': '방장', 'sb.bot': '눈사람 봇',
      'sb.open': '방을 열었어요! 친구들을 기다리는 중...', 'sb.joining': '{name}님의 방에 들어가는 중...', 'sb.inRoom': '{name}님의 방이에요. 방장이 시작해요.',
      'sb.roomOf': '{name}님의 방', 'sb.seatsNote': '{n}/{max}명 · {mode}', 'sb.join': '참가', 'sb.looking': '둘러보는 중', 'sb.playing': '게임 중',
      'sb.openRooms': '열린 방:', 'sb.noRooms': '아직 열린 방이 없어요. 방을 만들어 보세요!', 'sb.nobody': '지금은 다른 사람이 없어요. 방을 만들어 기다리거나 봇과 놀아요.',
      'sb.offline': '지금은 온라인 게임을 할 수 없어요.', 'sb.cantConnect': '방에 연결하지 못했어요.', 'sb.cantJoin': '들어가지 못했어요 (방이 닫혔을 수 있어요).',
      'sb.closed': '방장이 방을 닫았어요.', 'sb.full': '방이 꽉 찼어요.', 'sb.hostLeft': '방장이 나가서 게임이 끝났어요.',
      'sb.lost': '방장과 연결이 끊겼어요.', 'sb.direct': '⚡ 직접', 'sb.server': '🌐 서버',
      'sb.redWins': '🔴 빨강 팀 승리!', 'sb.blueWins': '🔵 파랑 팀 승리!', 'sb.draw': '🤝 무승부!', 'sb.weWin': '🎉 우리 팀 승리!', 'sb.weLose': '😢 우리 팀이 졌어요...',
      'sb.score': '{a} : {b}', 'sb.hits': '{n}번 맞힘', 'sb.mvp': '⭐ MVP', 'sb.best': '내 최고 기록: 한 판에 {n}번 맞힘.', 'sb.newBest': '🏆 새 기록: {n}번 맞힘!',
      'sb.waitHost': '방장이 한 판 더 시작하기를 기다리는 중...', 'sb.ready1': '방향키 / WASD 이동 · 클릭이나 Space로 던지기',
      'sb.ready1t': '조이스틱 이동 · ❄️ 던지기 (누르고 있으면 계속 던져요)', 'sb.ready2': '상대 팀을 맞혀요! 눈덩이는 저절로 다시 생겨요.',
      'sb.you2': '나', 'sb.empty': '눈덩이가 없어요! 잠깐 기다려요...',
      'sb.ready3': '⭐ 눈더미를 밟으면 큰 눈덩이 3개! 마지막 30초는 점수 2배!',
      'sb.giant': '⭐ 큰 눈덩이 3개!', 'sb.blizzard': '🌨️ 눈보라 타임! 맞히면 2점', 'sb.x2': 'x2',
      'sb.combo2': '더블!', 'sb.combo3': '트리플!', 'sb.comboN': '{n}연속!'
    },
    // Tiếng Việt (no vi text = English)
    vi: {
      'sb.title': '❄️ Ném tuyết', 'sb.leave': 'Rời đi', 'sb.throwBtn': 'NÉM', 'sb.intro': 'Hai đội, một bãi tuyết. Ném bóng tuyết trúng đội kia! Mỗi lần trúng = <b>1 điểm</b>. Sau <b>3 phút</b>, đội nhiều điểm hơn sẽ thắng.',
      'sb.vsBots': 'Chơi ngay (với người tuyết máy)', 'sb.teamSize': 'Số người mỗi đội:', 'sb.botLevel': 'Người tuyết máy:',
      'sb.playNow': '▶ Chơi ngay', 'sb.online': 'Chơi online với thành viên (2-8 người)', 'sb.createRoom': '➕ Tạo phòng',
      'sb.roomNote': 'Đấu đội (chia thành đỏ và xanh) hoặc tất cả cùng đấu với người tuyết máy. Chỗ trống sẽ có máy chơi.',
      'sb.connecting': 'Đang kết nối...', 'sb.controls': 'Điều khiển', 'sb.controlsText': 'Di chuyển: phím mũi tên hoặc WASD · Ném: bấm chuột vào chỗ muốn ném, hoặc Space (nhắm vào người gần nhất).<br>Điện thoại: cần điều khiển + nút ❄️. Bóng tuyết tự hồi lại (tối đa 5 quả).',
      'sb.back': 'Về thị trấn', 'sb.feedback': '💬 Góp ý', 'sb.waiting': 'Đang chờ...', 'sb.modeLbl': 'Chế độ:', 'sb.timeLbl': 'Thời gian:',
      'sb.start': '▶ Bắt đầu', 'sb.cancel': 'Hủy', 'sb.again': 'Chơi lại', 'sb.menu': 'Menu', 'sb.easy': 'Dễ', 'sb.normal': 'Thường',
      'sb.hard': 'Khó', 'sb.min': '{n} phút', 'sb.modeTeam': '🔴 vs 🔵 Đấu đội', 'sb.modeCoop': '🤝 Cùng nhau đấu máy',
      'sb.ruleTeam': 'Người chơi được chia đỏ, xanh, đỏ, xanh theo thứ tự vào phòng. Tối đa {max} người.', 'sb.ruleCoop': 'Mọi người cùng ở đội đỏ đấu với người tuyết máy. Tối đa {max} người.',
      'sb.red': 'Đỏ', 'sb.blue': 'Xanh', 'sb.us': 'Đội ta', 'sb.bots': 'Máy', 'sb.you': ' (bạn)', 'sb.host': 'chủ phòng',
      'sb.bot': 'người tuyết máy', 'sb.open': 'Phòng của bạn đã mở! Đang chờ bạn bè...', 'sb.joining': 'Đang vào phòng của {name}...',
      'sb.inRoom': 'Đang ở phòng của {name}. Chủ phòng sẽ bắt đầu trận.', 'sb.roomOf': 'Phòng của {name}', 'sb.seatsNote': '{n}/{max} người · {mode}',
      'sb.join': 'Vào', 'sb.looking': 'đang dạo quanh', 'sb.playing': 'đang chơi', 'sb.openRooms': 'Phòng đang mở:', 'sb.noRooms': 'Chưa có phòng nào. Hãy tạo một phòng!',
      'sb.nobody': 'Hiện không có ai khác ở đây. Tạo phòng rồi chờ, hoặc chơi với máy.', 'sb.offline': 'Hiện chưa thể chơi online.',
      'sb.cantConnect': 'Không kết nối được với phòng.', 'sb.cantJoin': 'Không vào được (có thể phòng đã đóng).', 'sb.closed': 'Chủ phòng đã đóng phòng.',
      'sb.full': 'Phòng đã đủ người.', 'sb.hostLeft': 'Chủ phòng đã rời đi nên trận đấu kết thúc.', 'sb.lost': 'Mất kết nối với chủ phòng.',
      'sb.direct': '⚡ trực tiếp', 'sb.server': '🌐 máy chủ', 'sb.redWins': '🔴 Đội Đỏ thắng!', 'sb.blueWins': '🔵 Đội Xanh thắng!',
      'sb.draw': '🤝 Hòa!', 'sb.weWin': '🎉 Đội bạn thắng!', 'sb.weLose': '😢 Đội bạn thua rồi...', 'sb.score': '{a} : {b}',
      'sb.hits': 'trúng {n} lần', 'sb.mvp': '⭐ MVP', 'sb.best': 'Kỷ lục của bạn: trúng {n} lần trong một trận.', 'sb.newBest': '🏆 Kỷ lục mới: trúng {n} lần!',
      'sb.waitHost': 'Đang chờ chủ phòng bắt đầu trận mới...', 'sb.ready1': 'Mũi tên / WASD để đi · bấm chuột hoặc Space để ném',
      'sb.ready1t': 'Cần điều khiển để đi · ❄️ để ném (giữ để ném liên tục)', 'sb.ready2': 'Ném trúng đội kia! Bóng tuyết tự hồi lại.',
      'sb.you2': 'BẠN', 'sb.empty': 'Hết bóng tuyết! Chờ một chút...', 'sb.ready3': '⭐ Giẫm lên đống tuyết để có 3 quả bóng tuyết KHỔNG LỒ. 30 giây cuối = điểm gấp đôi!',
      'sb.giant': '⭐ 3 quả bóng tuyết khổng lồ!', 'sb.blizzard': '🌨️ Bão tuyết! Mỗi lần trúng được 2 điểm', 'sb.x2': 'x2',
      'sb.combo2': 'Liên tiếp 2!', 'sb.combo3': 'Liên tiếp 3!', 'sb.comboN': 'Trúng {n} lần liên tiếp!'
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
  const BEST_KEY = 'valp_best_snowball';
  const getBest = () => { try { return +localStorage.getItem(BEST_KEY) || 0; } catch (e) { return 0; } };

  // ---------- the field ----------
  const W = 640, H = 360, HUD = 30;
  const FX0 = 8, FX1 = W - 8, FY0 = HUD + 6, FY1 = H - 6, MID = W / 2;
  const PR = 9;                      // player radius (feet)
  const SPEED = 92, DIZZY_SLOW = 0.45;
  const BALL_SPEED = 290, RANGE = 330, BALL_R = 4, HIT_R = 13;
  const MAX_AMMO = 5, REGEN = 0.85, THROW_CD = 0.32, DIZZY = 1.1, SAFE = 0.8;
  const BIG_SPEED = 245, BIG_R = 7, BIG_HIT = 22, GIANT = 3, PILE_EVERY = 16, BLIZZ = 30;   // ⭐ snow piles, giant snowballs, last-30-s blizzard
  const TEAM_COL = ['#ff6b6b', '#4dabf7'], TEAM_DARK = ['#c92a2a', '#1864ab'];
  // snow forts (cover), the same on both sides
  const WALLS = [];
  for (const [x, y, w, h] of [[108, 76, 46, 16], [196, 168, 16, 46], [108, 284, 46, 16], [40, 178, 30, 14]]) {
    WALLS.push({ x, y, w, h }, { x: W - x - w, y, w, h });
  }
  WALLS.push({ x: MID - 9, y: 50, w: 18, h: 34 }, { x: MID - 9, y: H - 46 - 22, w: 18, h: 34 });
  const SPAWN = [[[90, 190], [150, 130], [150, 250], [60, 110], [60, 270], [230, 110], [230, 270], [250, 190]]];
  SPAWN.push(SPAWN[0].map(([x, y]) => [W - x, y]));
  const LEVELS = { easy: { rate: 0.55, noise: 0.24, sp: 0.72, dodge: 0.25 }, normal: { rate: 1.0, noise: 0.12, sp: 0.9, dodge: 0.55 }, hard: { rate: 1.5, noise: 0.06, sp: 1, dodge: 0.85 } };

  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function halfOf(team) { return team === 0 ? [FX0 + PR, MID - PR - 2] : [MID + PR + 2, FX1 - PR]; }
  function hitsWall(x, y, r) {
    for (const w of WALLS) if (x + r > w.x && x - r < w.x + w.w && y + r > w.y && y - r < w.y + w.h) return w;
    return null;
  }
  // move a player by (dx, dy), stopping at forts, the edge and the middle line
  function slide(p, dx, dy) {
    const [x0, x1] = halfOf(p.team);
    let nx = clamp(p.x + dx, x0, x1);
    if (!hitsWall(nx, p.y, PR)) p.x = nx;
    let ny = clamp(p.y + dy, FY0 + PR + 4, FY1 - PR);
    if (!hitsWall(p.x, ny, PR)) p.y = ny;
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
  // a little snowman (our own drawing) with a hat in the team's colour, 2 frames (hop)
  function makeSnowman(team) {
    const c = document.createElement('canvas'); c.width = 64; c.height = 32;
    const g = c.getContext('2d');
    for (let f = 0; f < 2; f++) {
      const ox = f * 32, oy = f ? -1 : 0;
      const ball = (x, y, r) => {
        g.fillStyle = '#1d2340'; g.beginPath(); g.arc(ox + x, oy + y, r + 1, 0, 7); g.fill();
        g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ox + x, oy + y, r, 0, 7); g.fill();
        g.fillStyle = '#d6e6f5'; g.beginPath(); g.arc(ox + x + r * 0.3, oy + y + r * 0.35, r * 0.6, 0, 7); g.fill();
        g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ox + x - r * 0.15, oy + y - r * 0.1, r * 0.75, 0, 7); g.fill();
      };
      ball(16, 24, 7); ball(16, 13, 5.5);
      g.fillStyle = TEAM_COL[team]; g.fillRect(ox + 10, oy + 17, 12, 3);           // scarf
      g.fillRect(ox + 18, oy + 19, 3, 5);
      g.fillStyle = '#1d2340'; g.fillRect(ox + 10, oy + 6, 12, 2);                  // hat
      g.fillStyle = TEAM_DARK[team]; g.fillRect(ox + 12, oy + 1, 8, 6);
      g.fillStyle = '#1d2340'; g.fillRect(ox + 13, oy + 12, 2, 2); g.fillRect(ox + 18, oy + 12, 2, 2);   // eyes
      g.fillStyle = '#ff922b'; g.fillRect(ox + 15, oy + 14, 4, 2);                  // carrot
      g.fillStyle = '#1d2340'; g.fillRect(ox + 15, oy + 22, 2, 2); g.fillRect(ox + 15, oy + 26, 2, 2);
    }
    return c;
  }
  const SNOWMAN = [makeSnowman(0), makeSnowman(1)];

  // ---------- canvas ----------
  const cv = $('game'), ctx = cv.getContext('2d');
  let k = 2;
  function resize() {
    const fit = VALPZoom.fit(cv, W, H, VALPTouch.place(cv, W, H, { side: 150, bottom: 150, top: 52 }), { top: 52, bottom: 150 });   // upright phone: bigger, follows me
    k = Math.max(1, Math.ceil(fit * Math.min(devicePixelRatio || 1, 2)));
    cv.width = W * k; cv.height = H * k;
  }
  addEventListener('resize', resize); resize();
  VALPTouch.onChange(resize);
  VALPTouch.preferLandscape();
  const fx = VALPFx.create();

  // the snowy ground, drawn once
  const BG = document.createElement('canvas'); BG.width = W; BG.height = H;
  (() => {
    const g = BG.getContext('2d');
    g.fillStyle = '#eaf3fb'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,107,107,.07)'; g.fillRect(0, HUD, MID, H - HUD);
    g.fillStyle = 'rgba(77,171,247,.08)'; g.fillRect(MID, HUD, MID, H - HUD);
    let seed = 7; const rr = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 900; i++) { g.fillStyle = rr() < 0.5 ? '#d7e6f4' : '#ffffff'; g.fillRect(Math.floor(rr() * W), HUD + Math.floor(rr() * (H - HUD)), 2, 1); }
    for (let i = 0; i < 26; i++) {               // soft snow drifts
      const x = rr() * W, y = HUD + 10 + rr() * (H - HUD - 20);
      g.fillStyle = 'rgba(200,220,240,.35)'; g.beginPath(); g.ellipse(x, y, 14 + rr() * 20, 4 + rr() * 3, 0, 0, 7); g.fill();
    }
    g.strokeStyle = '#9db6d3'; g.lineWidth = 2; g.setLineDash([6, 6]);
    g.beginPath(); g.moveTo(MID, HUD + 2); g.lineTo(MID, H); g.stroke(); g.setLineDash([]);
    g.strokeStyle = '#b9cde3'; g.lineWidth = 3; g.strokeRect(FX0 - 2, FY0 - 2, FX1 - FX0 + 4, FY1 - FY0 + 4);
    // little pine trees in the corners
    const tree = (x, y) => {
      g.fillStyle = '#5c3d2e'; g.fillRect(x - 2, y, 4, 5);
      for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? '#2f9e44' : '#2b8a3e'; g.beginPath(); g.moveTo(x, y - 18 + i * 5); g.lineTo(x - 9 + i, y + 1 - (2 - i) * 4); g.lineTo(x + 9 - i, y + 1 - (2 - i) * 4); g.fill(); }
      g.fillStyle = '#fff'; g.fillRect(x - 3, y - 17, 6, 2); g.fillRect(x - 6, y - 8, 4, 2); g.fillRect(x + 3, y - 4, 4, 2);
    };
    [[18, 58], [622, 58], [18, 352], [622, 352]].forEach(([x, y]) => tree(x, y));
  })();
  function drawWall(w) {
    ctx.fillStyle = 'rgba(80,110,150,.25)'; ctx.fillRect(w.x + 2, w.y + w.h - 2, w.w, 5);
    ctx.fillStyle = '#1d2340'; ctx.fillRect(w.x - 1, w.y - 6, w.w + 2, w.h + 7);
    ctx.fillStyle = '#cfe0f0'; ctx.fillRect(w.x, w.y - 5, w.w, w.h + 5);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(w.x, w.y - 5, w.w, Math.min(8, w.h));
    ctx.fillStyle = '#b4c9df';
    for (let yy = w.y + 4; yy < w.y + w.h; yy += 6) ctx.fillRect(w.x + 1, yy, w.w - 2, 1);
  }

  // ---------- sound (tiny Web Audio beeps, no files) ----------
  let AC = null, soundOn = true;
  try { soundOn = localStorage.getItem('valp_snow_sound') !== '0'; } catch (e) { /* ignore */ }
  const paintSound = () => { $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; };
  paintSound();
  $('soundBtn').onclick = () => { soundOn = !soundOn; try { localStorage.setItem('valp_snow_sound', soundOn ? '1' : '0'); } catch (e) { /* ignore */ } paintSound(); };
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  addEventListener('pointerdown', () => ac(), { once: true });
  addEventListener('keydown', () => ac(), { once: true });
  function tone(f0, f1, dur, type = 'square', vol = 0.06, delay = 0) {
    if (!soundOn) return; const a = ac(); if (!a) return;
    const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function whoosh() {
    if (!soundOn) return; const a = ac(); if (!a) return;
    const n = Math.floor(a.sampleRate * 0.12), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    f.type = 'bandpass'; f.frequency.value = 1400; g.gain.value = 0.12;
    s.buffer = buf; s.connect(f); f.connect(g); g.connect(a.destination); s.start();
  }
  const SND = {
    throw: whoosh,
    hit: () => tone(700, 180, 0.13, 'square', 0.05),
    ouch: () => { tone(300, 90, 0.25, 'sawtooth', 0.05); },
    splat: () => tone(220, 120, 0.06, 'triangle', 0.04),
    tick: () => tone(880, 880, 0.05, 'square', 0.03),
    win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.16, 'square', 0.05, i * 0.12)),
    lose: () => [392, 330, 262].forEach((f, i) => tone(f, f * 0.98, 0.2, 'triangle', 0.06, i * 0.16))
  };

  // ---------- input ----------
  const keys = {};
  const pad = { t: 0 };
  let clickAim = null;            // { x, y } where the player clicked / tapped
  addEventListener('keydown', e => {
    keys[e.key.toLowerCase()] = true;
    if (e.key.startsWith('Arrow') || e.key === ' ') e.preventDefault();
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  addEventListener('blur', () => { for (const x in keys) keys[x] = false; pad.t = 0; });
  const isTouch = VALPTouch.isTouch;
  const stick = VALPTouch.stick($('stick'));
  VALPTouch.bindButtons('#pad button', pad);
  cv.addEventListener('pointerdown', e => {
    if (!G || G.phase !== 'play') return;
    const r = cv.getBoundingClientRect();
    clickAim = { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
    e.preventDefault();
  });
  cv.addEventListener('contextmenu', e => e.preventDefault());
  let mouseAim = null;            // where the mouse is (desktop): the aiming line points there
  cv.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = cv.getBoundingClientRect();
    mouseAim = { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H, at: performance.now() };
  });
  cv.addEventListener('pointerleave', () => { mouseAim = null; });
  function moveInput() {
    let x = 0, y = 0;
    if (keys['arrowleft'] || keys['a']) x -= 1;
    if (keys['arrowright'] || keys['d']) x += 1;
    if (keys['arrowup'] || keys['w']) y -= 1;
    if (keys['arrowdown'] || keys['s']) y += 1;
    if (stick.on && Math.hypot(stick.x, stick.y) > 0.22) {
      // 16 directions only (fewer "my direction changed" messages online)
      const a = Math.round(Math.atan2(stick.y, stick.x) / (Math.PI / 8)) * (Math.PI / 8);
      const m = Math.min(1, Math.hypot(stick.x, stick.y)) > 0.7 ? 1 : 0.6;
      x = Math.cos(a) * m; y = Math.sin(a) * m;
      if (Math.abs(x) < 1e-6) x = 0; if (Math.abs(y) < 1e-6) y = 0;
    } else { const l = Math.hypot(x, y); if (l > 0) { x /= l; y /= l; } }
    return { x, y };
  }
  const autoHeld = () => !!(keys[' '] || keys['j'] || keys['enter'] || pad.t);

  // ---------- the game ----------
  // G.seats[i]: { n, team, bot, char, sprite, x, y, vx, vy, face, ammo, regen, cd, dz, inv, hits, anim, net }
  let G = null;
  let mode = 'menu';           // menu | solo | host | guest
  let ballN = 0, hitN = 0;

  function newGame(seats, opt) {
    const per = [0, 0];
    const g = {
      seats: seats.map(s => {
        const sp = SPAWN[s.team][per[s.team]++ % 8];
        return { n: s.n, team: s.team, bot: !!s.bot, char: s.char || null, sprite: s.sprite || null,
          x: sp[0], y: sp[1], vx: 0, vy: 0, face: s.team === 0 ? 2 : 1, ammo: MAX_AMMO, giant: 0, regen: 0, cd: 0, dz: 0, inv: 0, hits: 0, anim: 0,
          ai: { tx: sp[0], ty: sp[1], think: rnd(0.2, 1), want: rnd(0.3, 1) }, spr: s.bot ? null : charSprite(s.char, s.sprite) };
      }),
      balls: new Map(), score: [0, 0], dur: opt.dur, tLeft: opt.dur, phase: 'cd', cdLeft: 3,
      hits: [], seenHits: new Set(), piles: [], pileT: 6, pileN: 0, splats: [], streak: {}, blizz: false, mode: opt.mode, level: opt.level, gid: opt.gid || 0, mySeat: -1
    };
    g.mySeat = g.seats.findIndex(s => !s.bot && s.n === me.game_name);
    return g;
  }
  const myTeam = () => (G && G.mySeat >= 0 ? G.seats[G.mySeat].team : 0);

  function throwBall(g, i, ang, id, from) {
    const p = g.seats[i];
    if (!p || p.dz > 0 || (p.ammo <= 0 && !(p.giant > 0))) return null;
    const big = p.giant > 0, spd = big ? BIG_SPEED : BALL_SPEED;
    if (big) p.giant--; else { p.ammo--; p.regen = Math.min(p.regen, REGEN * 0.5); }
    p.cd = THROW_CD;
    const sx = from ? from.x : p.x, sy = from ? from.y : p.y;
    const b = { id: id || ('h' + (++ballN)), x: sx + Math.cos(ang) * 10, y: sy + Math.sin(ang) * 10, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      life: RANGE / spd, max: RANGE / spd, team: p.team, from: i, born: performance.now(), big };
    g.balls.set(b.id, b);
    p.face = faceOf(Math.cos(ang), Math.sin(ang), p.face);
    p.throwT = 0.18;
    return b;
  }
  // where to aim at someone: their position plus a bit of where they are going
  function aimAt(p, q, lead, noise) {
    const d = Math.hypot(q.x - p.x, q.y - p.y), t = d / BALL_SPEED * lead;
    return Math.atan2(q.y + q.vy * t - p.y, q.x + q.vx * t - p.x) + (noise ? rnd(-noise, noise) : 0);
  }
  function nearestEnemy(g, p, maxD = 9999) {
    let best = null, bd = maxD;
    for (const q of g.seats) {
      if (q.team === p.team || q.gone) continue;
      const d = Math.hypot(q.x - p.x, q.y - p.y) + (q.dz > 0 || q.inv > 0 ? 160 : 0);
      if (d < bd) { bd = d; best = q; }
    }
    return best;
  }

  function botStep(g, i, dt) {
    const p = g.seats[i], L = LEVELS[g.level] || LEVELS.normal, ai = p.ai;
    const [x0, x1] = halfOf(p.team);
    ai.think -= dt;
    if (ai.think <= 0) {
      ai.think = rnd(0.7, 1.6);
      const pile = g.piles.find(q => q.team === p.team);
      if (pile && !p.giant && Math.random() < 0.55) { ai.tx = pile.x; ai.ty = pile.y; return botMove(g, p, L, dt); }
      const front = p.team === 0 ? x1 : x0;
      // mostly the middle of the half, sometimes close to the line, sometimes behind a fort
      const r = Math.random();
      if (r < 0.25) { const w = WALLS[Math.floor(Math.random() * WALLS.length)]; const wx = w.x + w.w / 2; if (wx > x0 && wx < x1) { ai.tx = wx + (p.team === 0 ? -22 : 22); ai.ty = w.y + w.h / 2; } }
      else if (r < 0.45) { ai.tx = front + (p.team === 0 ? -rnd(20, 60) : rnd(20, 60)); ai.ty = rnd(FY0 + 20, FY1 - 20); }
      else { ai.tx = rnd(x0 + 30, x1 - 30); ai.ty = rnd(FY0 + 20, FY1 - 20); }
    }
    botMove(g, p, L, dt);
  }
  function botMove(g, p, L, dt) {
    const ai = p.ai, i = g.seats.indexOf(p);
    let mx = ai.tx - p.x, my = ai.ty - p.y;
    const md = Math.hypot(mx, my);
    if (md < 6) { mx = 0; my = 0; } else { mx /= md; my /= md; }
    // dodge a snowball that is coming at me
    for (const b of g.balls.values()) {
      if (b.team === p.team) continue;
      const bs = Math.hypot(b.vx, b.vy) || 1;
      const rx = p.x - b.x, ry = p.y - b.y, along = (rx * b.vx + ry * b.vy) / bs;
      if (along < 0 || along > 90) continue;
      const side = (rx * b.vy - ry * b.vx) / bs;
      if (Math.abs(side) < (b.big ? 28 : 18) && (ai.dodgeId === b.id || Math.random() < L.dodge * dt * 8)) {
        ai.dodgeId = b.id;
        const s = side >= 0 ? 1 : -1;
        mx = -b.vy / bs * s; my = b.vx / bs * s;
        break;
      }
    }
    const sp = SPEED * L.sp * (p.dz > 0 ? DIZZY_SLOW : 1);
    p.vx = mx * sp; p.vy = my * sp;
    slide(p, p.vx * dt, p.vy * dt);
    p.face = faceOf(p.vx, p.vy, p.face);
    if ((p.ammo > 0 || p.giant > 0) && p.cd <= 0 && p.dz <= 0 && g.phase === 'play' && Math.random() < L.rate * dt * (p.ammo >= MAX_AMMO ? 2 : 1)) {
      const q = nearestEnemy(g, p, 320);
      if (q && q.inv <= 0 && q.dz <= 0) { if (throwBall(g, i, aimAt(p, q, 0.8, L.noise))) whooshNear(p); }
    }
  }
  function whooshNear(p) { if (G && G.mySeat >= 0) { const m = G.seats[G.mySeat]; if (Math.hypot(m.x - p.x, m.y - p.y) < 200) SND.throw(); } }

  // things every player does each step (timers, snowballs coming back)
  function tickTimers(p, dt) {
    p.cd = Math.max(0, p.cd - dt); p.dz = Math.max(0, p.dz - dt); p.inv = Math.max(0, p.inv - dt);
    if (p.throwT) p.throwT = Math.max(0, p.throwT - dt);
    if (p.ammo < MAX_AMMO) { p.regen += dt; if (p.regen >= REGEN) { p.regen = 0; p.ammo++; } } else p.regen = 0;
    if (p.wasDz && p.dz <= 0) { p.inv = SAFE; }
    p.wasDz = p.dz > 0;
    p.anim += dt * (Math.hypot(p.vx, p.vy) > 5 ? 1 : 0);
  }

  // my own player (every mode): move and throw from my own keys / joystick
  let lastAutoAt = 0;
  function myStep(g, dt) {
    const i = g.mySeat; if (i < 0) return;
    const p = g.seats[i];
    const m = g.phase === 'play' ? moveInput() : { x: 0, y: 0 };
    const sp = SPEED * (p.dz > 0 ? DIZZY_SLOW : 1);
    p.vx = m.x * sp; p.vy = m.y * sp;
    slide(p, p.vx * dt, p.vy * dt);
    if (!p.throwT) p.face = faceOf(p.vx, p.vy, p.face);
    if (g.phase !== 'play') { clickAim = null; return; }
    let ang = null;
    if (clickAim) { ang = Math.atan2(clickAim.y - p.y + 8, clickAim.x - p.x); clickAim = null; }
    else if (autoHeld() && p.cd <= 0) {
      const q = nearestEnemy(g, p);
      if (q) ang = aimAt(p, q, 0.6, 0);
    }
    if (ang == null) return;
    if (p.ammo <= 0 && !p.giant) { if (performance.now() - lastAutoAt > 900) { lastAutoAt = performance.now(); fx.text(p.x, p.y - 44, tr('sb.empty'), { color: '#1d2340', size: 9, life: 0.9 }); SND.splat(); } return; }
    if (p.cd > 0 || p.dz > 0) return;
    if (mode === 'guest') {
      const id = g.mySeat + '.' + (++ballN);
      const b = throwBall(g, i, ang, id);
      if (b) { b.mine = true; SND.throw(); VALPTouch.buzz(8); sendNet('th', { id, x: Math.round(p.x), y: Math.round(p.y), a: +ang.toFixed(3) }, false); guestThrewAt = performance.now(); }
    } else if (throwBall(g, i, ang)) { SND.throw(); VALPTouch.buzz(8); }
  }

  // snowballs fly; on the host they also hit players
  function ballsStep(g, dt, judge) {
    for (const b of [...g.balls.values()]) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if (b.life <= 0 || b.x < FX0 || b.x > FX1 || b.y < FY0 || b.y > FY1 || hitsWall(b.x, b.y, 1)) {
        g.balls.delete(b.id);
        addSplat(g, b.x, b.y, b.big ? 9 : 5);
        if (b.life > 0.02) { fx.sparks(b.x, b.y - ballH(b), { n: 6, colors: ['#ffffff', '#d0e4f7'], speed: 70, life: 0.35, size: 2, gravity: 200 }); }
        else fx.sparks(b.x, b.y, { n: 4, colors: ['#ffffff', '#d0e4f7'], speed: 40, life: 0.3, size: 2, gravity: 100 });
        continue;
      }
      if (!judge) continue;
      const pts = g.tLeft <= BLIZZ ? 2 : 1, sp = Math.hypot(b.vx, b.vy) || 1;
      let hitAny = false;
      for (let j = 0; j < g.seats.length; j++) {
        const q = g.seats[j];
        if (q.team === b.team || q.gone || q.dz > 0 || q.inv > 0) continue;
        if (Math.hypot(q.x - b.x, q.y - 8 - b.y) < (b.big ? BIG_HIT : HIT_R)) {
          hitAny = true;
          q.dz = DIZZY; q.vx = 0; q.vy = 0;
          const th = g.seats[b.from]; if (th) th.hits++;
          g.score[b.team] += pts;
          const kb = b.big ? 22 : 12;
          const h = { id: ++hitN, v: j, x: Math.round(q.x), y: Math.round(q.y), f: b.from, b: b.id, p: pts,
            kx: Math.round(b.vx / sp * kb), ky: Math.round(b.vy / sp * kb), big: b.big ? 1 : 0, at: performance.now() };
          if (q.bot || j === g.mySeat) slide(q, h.kx, h.ky);   // a guest pushes themselves back on their own screen
          g.hits.push(h);
          showHit(g, h);
          if (!b.big) break;
        }
      }
      if (hitAny) g.balls.delete(b.id);
    }
  }
  const ballH = b => Math.sin(Math.PI * (1 - Math.max(0, b.life) / b.max)) * 12 + 6;
  function showHit(g, h) {
    if (g.seenHits.has(h.id)) return;
    g.seenHits.add(h.id);
    g.balls.delete(h.b);
    const q = g.seats[h.v], th = g.seats[h.f];
    const x = q ? q.x : h.x, y = q ? q.y : h.y;
    fx.sparks(x, y - 16, { n: h.big ? 26 : 16, colors: ['#ffffff', '#e3f2ff', '#bfe6ff'], speed: h.big ? 190 : 130, life: 0.5, size: 3, gravity: 260 });
    fx.ring(x, y - 14, { color: '#ffffff', r: h.big ? 30 : 18, life: 0.3, width: 2 });
    addSplat(g, x + (h.kx || 0) * 0.6, y + (h.ky || 0) * 0.6, h.big ? 11 : 7);
    if (mode === 'guest' && h.v === g.mySeat && q && (h.kx || h.ky)) slide(q, h.kx, h.ky);
    if (th) {
      fx.text(x, y - 46, '+' + (h.p || 1), { color: TEAM_COL[th.team], size: h.p > 1 ? 17 : 14, life: 0.8 });
      // hits in a row by the same thrower (each one within 3 s of the last)
      const now = performance.now(), st = g.streak[h.f] || { n: 0, at: 0 };
      st.n = now - st.at < 3000 ? st.n + 1 : 1; st.at = now; g.streak[h.f] = st;
      if (st.n >= 2) fx.text(th.x, th.y - 58, st.n === 2 ? tr('sb.combo2') : st.n === 3 ? tr('sb.combo3') : tr('sb.comboN', { n: st.n }), { color: '#ffd166', size: 12, life: 1 });
    }
    if (h.v === g.mySeat) { fx.shake(4, 0.25); fx.flash('#bfe6ff', 0.18, 0.4); SND.ouch(); VALPTouch.buzz(60); }
    else if (h.f === g.mySeat) { SND.hit(); fx.zoom(0.03, 0.15, x, y); VALPTouch.buzz(20); }
    else SND.splat();
  }

  // snow marks on the ground (fade away)
  function addSplat(g, x, y, r) {
    g.splats.push({ x, y, r, t: 5, rot: Math.random() * 3 });
    if (g.splats.length > 60) g.splats.shift();
  }
  function spawnPile(g, team) {
    const [x0, x1] = halfOf(team);
    for (let n = 0; n < 30; n++) {
      const x = rnd(x0 + 30, x1 - 30), y = rnd(FY0 + 30, FY1 - 24);
      if (hitsWall(x, y, 16)) continue;
      if (g.seats.some(s => s.team === team && Math.hypot(s.x - x, s.y - y) < 40)) continue;
      g.piles.push({ id: ++g.pileN, x: Math.round(x), y: Math.round(y), team });
      fx.sparks(x, y - 6, { n: 10, colors: ['#ffd166', '#ffffff'], speed: 70, life: 0.5, up: true });
      return;
    }
  }
  function gotGiant(g, p, q) {
    fx.sparks(q.x, q.y - 8, { n: 18, colors: ['#ffd166', '#ffffff', '#bfe6ff'], speed: 120, life: 0.6, up: true });
    if (p === g.seats[g.mySeat]) {
      fx.text(p.x, p.y - 58, tr('sb.giant'), { color: '#ffd166', size: 11, life: 1.2 });
      [523, 784, 1046].forEach((f, i) => tone(f, f, 0.1, 'square', 0.04, i * 0.07)); VALPTouch.buzz(30);
    }
  }
  function checkBlizzard(g) {
    const on = g.phase === 'play' && g.tLeft <= BLIZZ && g.tLeft > 0;
    if (on && !g.blizz) {
      g.blizz = true;
      fx.text(MID, HUD + 50, tr('sb.blizzard'), { color: '#1864ab', size: 14, life: 2.4, rise: 10 });
      fx.flash('#ffffff', 0.3, 0.5);
      [392, 523, 659].forEach((f, i) => tone(f, f * 1.01, 0.18, 'triangle', 0.06, i * 0.1));
    }
  }

  // the host's / solo step (the real game)
  function hostStep(g, dt) {
    if (g.phase === 'cd') { g.cdLeft -= dt; if (g.cdLeft <= 0) g.phase = 'play'; }
    else if (g.phase === 'play') {
      const before = Math.ceil(g.tLeft);
      g.tLeft -= dt;
      if (Math.ceil(g.tLeft) !== before && g.tLeft <= 10 && g.tLeft > 0) SND.tick();
      if (g.tLeft <= 0) { g.tLeft = 0; endRound(g); return; }
      g.pileT -= dt;
      if (g.pileT <= 0) { g.pileT = PILE_EVERY; for (const t of [0, 1]) if (!g.piles.some(q => q.team === t)) spawnPile(g, t); }
      for (const q of [...g.piles]) {
        const who = g.seats.find(s => s.team === q.team && !s.gone && s.dz <= 0 && Math.hypot(s.x - q.x, s.y - q.y) < 16);
        if (who) { who.giant = GIANT; g.piles.splice(g.piles.indexOf(q), 1); gotGiant(g, who, q); }
      }
    }
    checkBlizzard(g);
    const now = performance.now();
    for (let i = 0; i < g.seats.length; i++) {
      const p = g.seats[i];
      tickTimers(p, dt);
      if (i === g.mySeat) continue;
      if (p.bot) { if (g.phase === 'play') botStep(g, i, dt); else { p.vx = 0; p.vy = 0; } continue; }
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
    myStep(g, dt);
    ballsStep(g, dt, g.phase === 'play');
    g.hits = g.hits.filter(h => now - h.at < 1500);
  }

  // a guest's step: my player for real, the others carried along between snapshots
  function guestStep(g, dt) {
    const now = performance.now();
    if (g.phase === 'cd') g.cdLeft = Math.max(0, g.cdLeft - dt);
    if (g.phase === 'play') {
      const before = Math.ceil(g.tLeft);
      g.tLeft = Math.max(0, g.tLeft - dt);
      checkBlizzard(g);
      if (Math.ceil(g.tLeft) !== before && g.tLeft <= 10 && g.tLeft > 0) SND.tick();
    }
    for (let i = 0; i < g.seats.length; i++) {
      const p = g.seats[i];
      p.cd = Math.max(0, p.cd - dt); p.dz = Math.max(0, p.dz - dt); p.inv = Math.max(0, p.inv - dt);
      if (p.throwT) p.throwT = Math.max(0, p.throwT - dt);
      if (i === g.mySeat) {
        if (p.ammo < MAX_AMMO) { p.regen += dt; if (p.regen >= REGEN) { p.regen = 0; p.ammo++; } }
        if (p.wasDz && p.dz <= 0) p.inv = Math.max(p.inv, SAFE);
        p.wasDz = p.dz > 0;
        p.anim += dt * (Math.hypot(p.vx, p.vy) > 5 ? 1 : 0);
        continue;
      }
      p.anim += dt * (Math.hypot(p.vx, p.vy) > 5 ? 1 : 0);
      const n = p.net; if (!n) continue;
      const age = Math.min(0.5, (now - n.at) / 1000);
      const tx = n.x + n.vx * age, ty = n.y + n.vy * age;
      const f = Math.min(1, dt * 12);
      p.x += (tx - p.x) * f; p.y += (ty - p.y) * f;
      p.vx = n.vx; p.vy = n.vy;
    }
    myStep(g, dt);
    ballsStep(g, dt, false);
    if (gotSnap && now - lastSnapAt > 7000 && g.phase !== 'over') lostHost(tr('sb.lost'));
  }

  // ---------- snapshots (host -> guests) ----------
  const r1 = v => Math.round(v);
  function packSnap(g) {
    return {
      g: g.gid, ph: g.phase, t: Math.round(g.tLeft * 1000), c: Math.round(g.cdLeft * 1000), s: g.score,
      p: g.seats.map(s => [r1(s.x), r1(s.y), r1(s.vx), r1(s.vy), s.face, s.ammo, r1(s.dz * 1000), r1(s.inv * 1000), s.hits, s.bot ? 1 : 0, s.throwT ? 1 : 0, s.giant || 0]),
      b: [...g.balls.values()].map(b => [b.id, r1(b.x), r1(b.y), r1(b.vx), r1(b.vy), r1(b.life * 1000), b.team, b.from, b.big ? 1 : 0]),
      u: g.piles.map(q => [q.id, q.x, q.y, q.team]),
      h: g.hits.map(h => [h.id, h.v, h.x, h.y, h.f, h.b, h.p, h.kx, h.ky, h.big])
    };
  }
  let gotSnap = false, lastSnapAt = 0, guestThrewAt = 0;
  function applySnap(v) {
    const g = G;
    if (!g || v.g !== g.gid) return;
    gotSnap = true; lastSnapAt = performance.now();
    const now = lastSnapAt;
    if (g.phase === 'cd' && v.ph === 'play') g.cdLeft = 0;
    if (g.phase !== 'over') g.phase = v.ph;
    g.tLeft = v.t / 1000; if (v.ph === 'cd') g.cdLeft = v.c / 1000;
    g.score = v.s;
    v.p.forEach((a, i) => {
      const s = g.seats[i]; if (!s) return;
      s.dz = a[6] / 1000; s.inv = a[7] / 1000; s.hits = a[8]; s.bot = !!a[9];
      if (i === g.mySeat) {
        if (now - guestThrewAt > 500 && Math.abs(a[5] - s.ammo) > 1) s.ammo = a[5];
        const gi = a[11] || 0;
        if (gi > (s.giant || 0) && now - guestThrewAt > 500) gotGiant(g, s, s);
        if (now - guestThrewAt > 500 || gi > (s.giant || 0)) s.giant = gi;
        return;
      }
      s.net = { x: a[0], y: a[1], vx: a[2], vy: a[3], at: now };
      s.face = a[4]; s.ammo = a[5]; s.giant = a[11] || 0;
      if (a[10]) s.throwT = 0.15;
      if (Math.hypot(a[0] - s.x, a[1] - s.y) > 80) { s.x = a[0]; s.y = a[1]; }
    });
    for (const h of v.h) showHit(g, { id: h[0], v: h[1], x: h[2], y: h[3], f: h[4], b: h[5], p: h[6], kx: h[7], ky: h[8], big: h[9] });
    const had = new Set(g.piles.map(q => q.id));
    g.piles = (v.u || []).map(q => ({ id: q[0], x: q[1], y: q[2], team: q[3] }));
    for (const q of g.piles) if (!had.has(q.id)) fx.sparks(q.x, q.y - 6, { n: 10, colors: ['#ffd166', '#ffffff'], speed: 70, life: 0.5, up: true });
    const ids = new Set();
    for (const a of v.b) {
      const id = String(a[0]); ids.add(id);
      let b = g.balls.get(id);
      if (!b) {
        if (v.h.some(h => String(h[5]) === id)) continue;
        b = { id, x: a[1], y: a[2], vx: a[3], vy: a[4], life: a[5] / 1000, max: RANGE / (a[8] ? BIG_SPEED : BALL_SPEED), team: a[6], from: a[7], born: now, big: !!a[8] };
        g.balls.set(id, b);
        if (a[7] !== g.mySeat) whooshNear(g.seats[a[7]] || { x: a[1], y: a[2] });
      } else {
        if (b.big !== !!a[8]) { b.big = !!a[8]; b.max = RANGE / (b.big ? BIG_SPEED : BALL_SPEED); }
        if (!b.mine) { b.x += (a[1] - b.x) * 0.5; b.y += (a[2] - b.y) * 0.5; b.life = a[5] / 1000; }
      }
    }
    for (const b of [...g.balls.values()]) if (!ids.has(b.id) && now - b.born > 450) g.balls.delete(b.id);
    if (v.ph === 'over') { g.phase = 'over'; finish(g); }
  }

  // ---------- rendering ----------
  function drawPlayer(g, p, i, now) {
    const x = Math.round(p.x), y = Math.round(p.y);
    if (p.inv > 0 && Math.floor(now / 90) % 2) ctx.globalAlpha = 0.45;
    ctx.fillStyle = 'rgba(40,70,110,.22)'; ctx.beginPath(); ctx.ellipse(x, y + 1, 11, 4, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = TEAM_COL[p.team]; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y + 1, 12, 5, 0, 0, 7); ctx.stroke();
    const moving = Math.hypot(p.vx, p.vy) > 5;
    if (p.bot) {
      const f = moving ? Math.floor(p.anim * 6) % 2 : 0;
      ctx.drawImage(SNOWMAN[p.team], f * 32, 0, 32, 32, x - 20, y - 38, 40, 40);
    } else if (p.spr && p.spr.img) {
      if (p.spr.sheet) {
        const fr = moving ? [1, 0, 2, 0][Math.floor(p.anim * 8) % 4] : 0;
        ctx.drawImage(p.spr.img, fr * 32, p.face * 32, 32, 32, x - 20, y - 38, 40, 40);
      } else ctx.drawImage(p.spr.img, 0, 0, p.spr.img.width, p.spr.img.height, x - 20, y - 38, 40, 40);
    } else {
      ctx.fillStyle = TEAM_COL[p.team]; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y - 14, 10, 0, 7); ctx.fill(); ctx.stroke();
    }
    if (p.throwT) {                 // the throwing arm: a little snowball in the air above the hand
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 1;
      const hx = x + (p.face === 1 ? -12 : p.face === 2 ? 12 : 8), hy = y - 30;
      ctx.beginPath(); ctx.arc(hx, hy, 3, 0, 7); ctx.fill(); ctx.stroke();
    }
    if (p.dz > 0) {                 // covered in snow + dizzy stars
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      [[-6, -20, 6], [5, -26, 5], [2, -12, 5], [-3, -32, 4]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, 7); ctx.fill(); });
      ctx.font = '9px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let s = 0; s < 3; s++) { const a = now / 220 + s * 2.1; ctx.fillText('⭐', x + Math.cos(a) * 11, y - 42 + Math.sin(a) * 3); }
    }
    ctx.globalAlpha = 1;
    const label = i === g.mySeat ? '▼ ' + tr('sb.you2') : (p.bot ? '⛄ ' : '') + p.n;
    tag(x, y - 46 - (p.dz > 0 ? 6 : 0), label.length > 14 ? label.slice(0, 13) + '…' : label, i === g.mySeat ? '#ffd166' : TEAM_COL[p.team]);
  }
  function tag(x, y, text, color) {
    ctx.font = 'bold 9px Galmuri11, monospace';
    const w = ctx.measureText(text).width + 6;
    ctx.fillStyle = 'rgba(16,19,27,.72)'; ctx.fillRect(Math.round(x - w / 2), Math.round(y - 6), Math.round(w), 12);
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, Math.round(x), Math.round(y));
  }
  function drawBall(b) {
    const h = ballH(b);
    const r = b.big ? BIG_R : BALL_R;
    ctx.fillStyle = 'rgba(40,70,110,.25)'; ctx.beginPath(); ctx.ellipse(b.x, b.y, r, r / 2, 0, 0, 7); ctx.fill();
    if (b.big) { ctx.fillStyle = 'rgba(255,209,102,.45)'; ctx.beginPath(); ctx.arc(b.x, b.y - h, r + 3, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(b.x, b.y - h, r, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#dbe9f6'; ctx.beginPath(); ctx.arc(b.x + r * 0.3, b.y - h + r * 0.3, r * 0.45, 0, 7); ctx.fill();
    ctx.fillStyle = TEAM_COL[b.team]; ctx.fillRect(b.x - 1, b.y - h - 1, 2, 2);
  }
  // a ⭐ snow pile: step on it for giant snowballs
  function drawPile(q, now) {
    const bob = Math.sin(now / 250 + q.id) * 1.5;
    ctx.fillStyle = 'rgba(40,70,110,.22)'; ctx.beginPath(); ctx.ellipse(q.x, q.y + 2, 15, 5, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#1d2340'; ctx.beginPath(); ctx.ellipse(q.x, q.y - 4, 15, 10, 0, Math.PI, 0); ctx.lineTo(q.x + 15, q.y); ctx.lineTo(q.x - 15, q.y); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(q.x, q.y - 4, 14, 9, 0, Math.PI, 0); ctx.lineTo(q.x + 14, q.y - 1); ctx.lineTo(q.x - 14, q.y - 1); ctx.fill();
    ctx.fillStyle = '#d6e6f5'; ctx.fillRect(q.x - 12, q.y - 4, 24, 3);
    ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('⭐', q.x, q.y - 20 + bob);
    if (Math.floor(now / 400) % 2) { ctx.fillStyle = '#ffd166'; ctx.fillRect(q.x + 9, q.y - 14, 2, 2); ctx.fillRect(q.x - 11, q.y - 9, 2, 2); }
  }
  // aiming help: a dotted line to the mouse (desktop) and a ring on the player that Space / ❄️ will aim at
  function drawAim(g, now) {
    if (g.phase !== 'play' || g.mySeat < 0) return;
    const p = g.seats[g.mySeat];
    if (p.dz > 0) return;
    const ready = p.ammo > 0 || p.giant > 0;
    const q = nearestEnemy(g, p);
    if (q && !(mouseAim && now - mouseAim.at < 1500)) {
      const pulse = 1 + Math.sin(now / 120) * 0.12;
      ctx.strokeStyle = ready ? 'rgba(255,209,102,.95)' : 'rgba(120,130,150,.6)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(q.x, q.y + 1, 15 * pulse, 6 * pulse, 0, 0, 7); ctx.stroke();
    }
    if (!isTouch && mouseAim && now - mouseAim.at < 1500) {
      const ty = mouseAim.y + 8, a = Math.atan2(ty - p.y, mouseAim.x - p.x);
      const len = Math.min(RANGE, Math.hypot(mouseAim.x - p.x, ty - p.y));
      ctx.strokeStyle = ready ? 'rgba(29,35,64,.45)' : 'rgba(29,35,64,.18)'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 5]);
      ctx.beginPath(); ctx.moveTo(p.x + Math.cos(a) * 12, p.y - 8 + Math.sin(a) * 12); ctx.lineTo(p.x + Math.cos(a) * len, p.y - 8 + Math.sin(a) * len); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(p.x + Math.cos(a) * len, p.y - 8 + Math.sin(a) * len, 4, 0, 7); ctx.stroke();
    }
  }
  // falling snow over everything (much more in the blizzard)
  const FLAKES = Array.from({ length: 90 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: rnd(0.5, 1.6), d: Math.random() * 6 }));
  let snowT = performance.now();
  function drawSnow(g) {
    const now = performance.now(), dt = Math.min(0.1, (now - snowT) / 1000); snowT = now;
    const n = g.blizz ? 90 : 30, wind = g.blizz ? 70 : 10;
    ctx.fillStyle = '#ffffff';
    for (let j = 0; j < n; j++) {
      const f = FLAKES[j];
      f.y += (18 + f.s * 22) * (g.blizz ? 2 : 1) * dt; f.x += (wind + Math.sin(now / 900 + f.d) * 8) * dt;
      if (f.y > H) { f.y = HUD; f.x = Math.random() * W; } if (f.x > W) f.x -= W;
      ctx.globalAlpha = 0.55 + f.s * 0.25; ctx.fillRect(f.x, f.y, f.s > 1.1 ? 2 : 1, f.s > 1.1 ? 2 : 1);
      if (g.blizz && f.s > 1.3) { ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(f.x - 3, f.y - 1, 3, 1); ctx.fillStyle = '#ffffff'; }
    }
    ctx.globalAlpha = 1;
    if (g.blizz) { ctx.fillStyle = 'rgba(220,235,250,.12)'; ctx.fillRect(0, HUD, W, H - HUD); }
  }
  let padShown = '';
  function paintPad(g) {
    if (!isTouch || $('pad').hidden || !g || g.mySeat < 0) return;
    const p = g.seats[g.mySeat], txt = p.giant > 0 ? '⭐' + p.giant : String(p.ammo);
    if (txt !== padShown) { padShown = txt; $('ammoNum').textContent = txt; $('ammoNum').classList.toggle('big', p.giant > 0); $('ammoNum').classList.toggle('zero', !p.giant && !p.ammo); }
  }
  function fmtTime(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function drawHud(g, now) {
    ctx.fillStyle = '#1d2340'; ctx.fillRect(0, 0, W, HUD);
    ctx.fillStyle = TEAM_COL[0]; ctx.fillRect(0, HUD - 3, MID, 3);
    ctx.fillStyle = TEAM_COL[1]; ctx.fillRect(MID, HUD - 3, MID, 3);
    const coop = g.mode === 'coop' || g.mode === 'solo';
    const names = coop ? [tr('sb.us'), tr('sb.bots')] : [tr('sb.red'), tr('sb.blue')];
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 12px Galmuri11, monospace';
    ctx.textAlign = 'right'; ctx.fillStyle = TEAM_COL[0]; ctx.fillText(names[0] + ' ●', MID - 84, 15);
    ctx.textAlign = 'left'; ctx.fillStyle = TEAM_COL[1]; ctx.fillText('● ' + names[1], MID + 84, 15);
    ctx.font = 'bold 20px Galmuri11, monospace';
    ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.fillText(String(g.score[0]), MID - 48, 15);
    ctx.textAlign = 'left'; ctx.fillText(String(g.score[1]), MID + 48, 15);
    ctx.textAlign = 'center';
    const warn = g.phase === 'play' && g.tLeft <= 10;
    ctx.fillStyle = warn && Math.floor(now / 250) % 2 ? '#ff6b6b' : '#ffd166';
    ctx.font = 'bold 15px Galmuri11, monospace'; ctx.fillText(fmtTime(g.tLeft), MID, 15);
    if (g.blizz) { ctx.fillStyle = '#ffd166'; ctx.font = 'bold 10px Galmuri11, monospace'; ctx.fillText('🌨️ ' + tr('sb.x2'), MID, 26); }
    // my snowballs
    if (g.mySeat >= 0) {
      const p = g.seats[g.mySeat];
      const bx = isTouch ? MID - 52 : 12, by = H - 14;
      ctx.fillStyle = 'rgba(29,35,64,.72)'; ctx.fillRect(bx - 6, by - 10, 116, 20);
      for (let i = 0; i < MAX_AMMO; i++) {
        const cx = bx + 6 + i * 21;
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
        if (i < p.ammo) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx, by, 6, 0, 7); ctx.fill(); }
        else if (i === p.ammo) {
          ctx.beginPath(); ctx.arc(cx, by, 6, 0, 7); ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.moveTo(cx, by); ctx.arc(cx, by, 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (p.regen / REGEN)); ctx.fill();
        } else { ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.arc(cx, by, 6, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
      }
      if (p.giant > 0) {
        ctx.fillStyle = 'rgba(29,35,64,.72)'; ctx.fillRect(bx + 112, by - 10, 46, 20);
        ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Galmuri11, monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText('⭐x' + p.giant, bx + 116, by + 1);
      }
    }
  }
  function drawNetLabel(g) {
    if (!net || mode === 'solo') return;
    const names = mode === 'host' ? g.seats.filter((s, i) => !s.bot && i !== g.mySeat).map(s => s.n) : [hostName];
    ctx.font = '8px Galmuri11, monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
    names.slice(0, 7).forEach((n, j) => {
      const d = net.isDirect(n);
      ctx.fillStyle = d ? '#2b8a3e' : '#e67700';
      ctx.fillText(tr(d ? 'sb.direct' : 'sb.server') + ' · ' + n, W - 12, HUD + 4 + j * 10);
    });
  }
  function render(now) {
    if (G && G.mySeat >= 0 && G.seats[G.mySeat]) VALPZoom.follow(cv, G.seats[G.mySeat].x); else VALPZoom.follow(cv, null);
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(BG, 0, 0);
    if (!G) return;
    ctx.save();
    fx.camera(ctx, W, H);
    G.splats.forEach(sp => {
      ctx.globalAlpha = Math.min(1, sp.t / 1.5) * 0.85;
      ctx.fillStyle = '#ffffff';
      for (let j = 0; j < 5; j++) { const a = sp.rot + j * 1.26, d = j ? sp.r * 0.75 : 0; ctx.beginPath(); ctx.ellipse(sp.x + Math.cos(a) * d, sp.y + Math.sin(a) * d * 0.5, j ? sp.r * 0.45 : sp.r * 0.7, j ? sp.r * 0.25 : sp.r * 0.4, 0, 0, 7); ctx.fill(); }
    });
    ctx.globalAlpha = 1;
    drawAim(G, now);
    const list = [];
    WALLS.forEach(w => list.push({ y: w.y + w.h, d: () => drawWall(w) }));
    G.piles.forEach(q => list.push({ y: q.y, d: () => drawPile(q, now) }));
    G.seats.forEach((p, i) => { if (!p.gone) list.push({ y: p.y, d: () => drawPlayer(G, p, i, now) }); });
    G.balls.forEach(b => list.push({ y: b.y, d: () => drawBall(b) }));
    list.sort((a, b) => a.y - b.y).forEach(o => o.d());
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(k, 0, 0, k, 0, 0);
    drawSnow(G);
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
  const SIZES = [[1, '1'], [2, '2'], [3, '3'], [4, '4']];
  const LVL = [['easy', () => tr('sb.easy')], ['normal', () => tr('sb.normal')], ['hard', () => tr('sb.hard')]];
  const TIMES = [[60, () => tr('sb.min', { n: 1 })], [120, () => tr('sb.min', { n: 2 })], [180, () => tr('sb.min', { n: 3 })]];
  const MODES = [['team', () => tr('sb.modeTeam')], ['coop', () => tr('sb.modeCoop')]];
  let soloSize = 2, soloLevel = 'easy';
  const room0 = { mode: 'team', size: 2, dur: 180, level: 'normal' };
  const roomMax = () => room0.mode === 'team' ? room0.size * 2 : room0.size;
  function paintOpts() {
    opts($('soloSize'), SIZES, () => soloSize, v => { soloSize = v; });
    opts($('soloLevel'), LVL, () => soloLevel, v => { soloLevel = v; });
    const changed = () => { paintOpts(); if (mode === 'host') { trackLobby(); onRoomPresence(); } };
    opts($('roomMode'), MODES, () => room0.mode, v => { room0.mode = v; changed(); });
    opts($('roomSize'), SIZES, () => room0.size, v => { room0.size = v; changed(); });
    opts($('roomTime'), TIMES, () => room0.dur, v => { room0.dur = v; });
    opts($('roomLevel'), LVL, () => room0.level, v => { room0.level = v; });
    $('roomRule').textContent = tr(room0.mode === 'team' ? 'sb.ruleTeam' : 'sb.ruleCoop', { max: roomMax() });
    const b = getBest();
    $('bestLine').textContent = b ? tr('sb.best', { n: b }) : '';
  }
  paintOpts();

  function enterGame() {
    show(null); $('topbar').hidden = false; $('pad').hidden = !isTouch;
    fx.clear();
    VALPTouch.countdown([isTouch ? tr('sb.ready1t') : tr('sb.ready1'), tr('sb.ready2'), tr('sb.ready3')]);
    trackLobby();
  }
  function startSolo() {
    leaveRoom(true);
    mode = 'solo';
    const seats = [{ n: me.game_name, team: 0, char: me.character_id, sprite: MY_SPRITE }];
    for (let j = 1; j < soloSize; j++) seats.push({ n: botName(0, j), team: 0, bot: true });
    for (let j = 0; j < soloSize; j++) seats.push({ n: botName(1, j), team: 1, bot: true });
    G = newGame(seats, { dur: 180, mode: 'solo', level: soloLevel });
    overShown = false;
    enterGame();
  }
  const BOT_NAMES = [['Frosty', 'Snowy', 'Flake', 'Chilly'], ['Blizzy', 'Icy', 'Sleet', 'Puff']];
  const botName = (team, j) => BOT_NAMES[team][j % 4];
  $('soloStart').onclick = startSolo;

  let overShown = false;
  function endRound(g) {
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
    const s = g.score, mt = myTeam();
    const coop = g.mode === 'coop' || g.mode === 'solo';
    let title;
    if (s[0] === s[1]) title = tr('sb.draw');
    else if (g.mySeat >= 0) title = (s[0] > s[1]) === (mt === 0) ? tr('sb.weWin') : tr('sb.weLose');
    else title = s[0] > s[1] ? tr('sb.redWins') : tr('sb.blueWins');
    const won = s[0] !== s[1] && (s[0] > s[1]) === (mt === 0);
    setTimeout(() => (won ? SND.win : SND.lose)(), 150);
    if (won) { const p = g.mySeat >= 0 ? g.seats[g.mySeat] : null; for (let j = 0; j < 4; j++) setTimeout(() => fx.sparks(rnd(100, 540), rnd(80, 200), { n: 18, colors: ['#ffd166', '#ff6b6b', '#4dabf7', '#ffffff'], speed: 160, life: 0.8 }), j * 200); if (p) fx.text(p.x, p.y - 56, '🎉', { size: 20, life: 1.2 }); }
    const sideName = t => coop ? (t === 0 ? tr('sb.us') : tr('sb.bots')) : (t === 0 ? tr('sb.red') : tr('sb.blue'));
    const mine = g.mySeat >= 0 ? g.seats[g.mySeat].hits : 0;
    const best = getBest();
    let note = (coop ? '' : (s[0] === s[1] ? '' : (s[0] > s[1] ? tr('sb.redWins') : tr('sb.blueWins')) + ' · ')) + `${sideName(0)} ${s[0]} : ${s[1]} ${sideName(1)}`;
    if (g.mySeat >= 0 && mine > best) { try { localStorage.setItem(BEST_KEY, String(mine)); } catch (e) { /* ignore */ } note += ' · ' + tr('sb.newBest', { n: mine }); }
    const top = Math.max(...g.seats.map(p => p.hits));
    const order = g.seats.map((p, i) => ({ p, i })).sort((a, b) => b.p.hits - a.p.hits);
    setTimeout(() => {
      $('resultText').textContent = title;
      $('resultNote').textContent = note;
      $('resultList').innerHTML = order.map(({ p, i }) => `<li class="${p.team ? 'blue' : 'red'}">${p.bot ? '<span style="flex:0;font-size:28px">⛄</span>' : VALP.sprite(spriteOf(p.sprite, p.char), 40, p.n)}<span>${esc(p.n)}${i === g.mySeat ? esc(tr('sb.you')) : ''}${p.bot ? ' <i class="hint">' + esc(tr('sb.bot')) + '</i>' : ''}<br><i class="hint">${esc(tr('sb.hits', { n: p.hits }))}${p.hits === top && top > 0 ? ' · ' + esc(tr('sb.mvp')) : ''}</i></span></li>`).join('');
      $('againBtn').hidden = mode === 'guest';
      $('againBtn').textContent = tr('sb.again');
      if (mode === 'guest') $('resultNote').textContent = note + ' — ' + tr('sb.waitHost');
      $('pad').hidden = true;
      show('result');
    }, 1300);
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
      max: roomMax(), mode: room0.mode, count: open ? roomPeople().length || 1 : 0, busy: mode !== 'menu' }).catch(() => {});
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
      const note = x.room ? tr('sb.seatsNote', { n: Math.max(1, x.count || 1), max: x.max || 4, mode: tr(x.mode === 'coop' ? 'sb.modeCoop' : 'sb.modeTeam') }) : tr(x.busy ? 'sb.playing' : 'sb.looking');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.room ? tr('sb.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(note)}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('sb.join');
        b.disabled = mode !== 'menu' || (x.count || 1) >= (x.max || 4);
        b.onclick = () => startOnline('guest', x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = tr(rooms ? 'sb.openRooms' : (seen.size ? 'sb.noRooms' : 'sb.nobody'));
  }
  function setupLobby() {
    lobby = sb.channel('snowball-lobby', { config: { presence: { key: me.game_name } } });
    lobby.on('presence', { event: 'sync' }, renderLobby)
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('sb.offline');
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
    const max = mode === 'host' ? roomMax() : 8;
    $('waitList').innerHTML = people.slice(0, max).map((x, j) => {
      const team = (mode === 'host' && room0.mode === 'coop') ? 0 : j % 2;
      return `<li class="${mode === 'host' ? (team ? 'blue' : 'red') : ''}">${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.name)}${x.name === me.game_name ? esc(tr('sb.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(tr('sb.host')) : ''}</i></span></li>`;
    }).join('');
    if (mode === 'host') trackLobby();
    else if (mode === 'guest') {
      if (sawHost && !people.some(x => x.name === hostName)) backToMenu(tr('sb.closed'));
      else if (sawHost) $('waitText').textContent = tr('sb.inRoom', { name: hostName });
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
    $('waitStart').hidden = role !== 'host'; $('hostOpts').hidden = role !== 'host'; $('roomRule').hidden = role !== 'host';
    $('waitList').innerHTML = '';
    $('waitText').textContent = role === 'host' ? tr('sb.open') : tr('sb.joining', { name: host });
    paintOpts();
    show('wait');
    room = sb.channel('snowball-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    net = VALPNet.attach(r, { me: me.game_name, host: hostName });
    // guest side
    net.on('setup', v => {
      if (r !== room || mode !== 'guest' || !v || !Array.isArray(v.seats)) return;
      if (G && G.gid === v.gid) return;
      if (!v.seats.some(s => !s.b && s.n === me.game_name)) { backToMenu(tr('sb.full')); return; }
      started = true; clearTimeout(connectTimer);
      G = newGame(v.seats.map(s => ({ n: s.n, team: s.t, bot: s.b, char: s.c, sprite: s.sp })), { dur: v.dur, mode: v.mode, level: v.lvl, gid: v.gid });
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
      p.net = { x: +m.x || 0, y: +m.y || 0, vx: clamp(+m.vx || 0, -SPEED, SPEED), vy: clamp(+m.vy || 0, -SPEED, SPEED), f: m.f | 0, at: performance.now() };
    });
    net.on('th', (m, from) => {
      if (r !== room || mode !== 'host' || !G || !m || G.phase !== 'play') return;
      const i = G.seats.findIndex(s => !s.bot && s.n === from); if (i < 0) return;
      const p = G.seats[i];
      const near = Math.hypot((+m.x || 0) - p.x, (+m.y || 0) - p.y) < 50 ? { x: +m.x, y: +m.y } : null;
      if (throwBall(G, i, +m.a || 0, String(m.id).slice(0, 12), near)) whooshNear(p);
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
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('sb.cantConnect'));
      });
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (!started && mode === 'guest' && !sawHost) backToMenu(tr('sb.cantJoin')); }, 12000);
  }
  let lastAsk = 0;
  function askSetup() { const t = performance.now(); if (t - lastAsk > 1000) { lastAsk = t; sendNet('hi', {}, true); } }
  let gidN = 0;
  function sendSetup(to) {
    if (!G) return;
    sendNet('setup', { gid: G.gid, dur: G.dur, mode: G.mode, lvl: G.level,
      seats: G.seats.map(s => ({ n: s.n, t: s.team, b: s.bot ? 1 : 0, c: s.char, sp: s.sprite })) }, true, to);
  }
  function hostBegin() {
    if (started || mode !== 'host' || !room) return;
    started = true; clearTimeout(connectTimer);
    let people = roomPeople();
    if (!people.some(p => p.name === me.game_name)) people.unshift({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE });
    people = people.slice(0, roomMax());
    const size = room0.size;
    const seats = people.map((p, j) => ({ n: p.name, team: room0.mode === 'coop' ? 0 : j % 2, char: p.char || null, sprite: p.sprite || spriteOf(null, p.char) }));
    for (const t of [0, 1]) {
      let have = seats.filter(s => s.team === t).length, j = 0;
      while (have < size) { seats.push({ n: botName(t, j++), team: t, bot: true }); have++; }
    }
    G = newGame(seats, { dur: room0.dur, mode: room0.mode, level: room0.level, gid: Date.now() % 1e9 + (++gidN) });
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
    if (mode === 'guest') { if (name === hostName && G && G.phase !== 'over') lostHost(tr('sb.hostLeft')); else if (name === hostName && !G) backToMenu(tr('sb.closed')); return; }
    if (mode !== 'host' || !G) return;
    const p = G.seats.find(s => !s.bot && s.n === name);
    if (p && p.n !== me.game_name) { p.bot = true; p.ai = { tx: p.x, ty: p.y, think: 0, want: 1 }; p.net = null; }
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
      const gap = G.phase === 'over' ? 1000 : direct ? 100 : 250;    // 10/s direct, 4/s through Supabase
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
      } else if (G) ballsStep(G, STEP, false);
    }
    netTick(now);
    if (G) { for (const sp of G.splats) sp.t -= realDt; G.splats = G.splats.filter(sp => sp.t > 0); paintPad(G); }
    fx.update(realDt);
    render(now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  VALPLang.onChange(() => { paintOpts(); if (mode === 'menu') renderLobby(); });
  if (!TEST || params.get('online')) setupLobby(); else $('lobbyHint').textContent = '';
  window.__snowDbg = () => ({ mode, started, phase: G && G.phase, score: G && G.score, mySeat: G && G.mySeat, tLeft: G && G.tLeft,
    seats: G && G.seats.map(s => ({ n: s.n, team: s.team, bot: s.bot, x: Math.round(s.x), y: Math.round(s.y), hits: s.hits, ammo: s.ammo })),
    balls: G ? G.balls.size : 0, net: net && net.status() });
  if (TEST) window.__snowG = () => G;
  if (params.get('autostart')) { soloSize = +params.get('autostart') || 2; startSolo(); }
})();
