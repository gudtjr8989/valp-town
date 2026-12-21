// VALP Town - Arcade hub (arcade.html): one page with a card for every minigame.
//
//   GAMES below already lists every planned page (roadmap/wave_brief.md). A page that is not on the
//   site yet is checked with a HEAD request and its card stays hidden, so a new game shows up here by
//   itself the moment its page is pushed. To add a game that is not listed, add ONE row to GAMES.
//   Best score: each game saves it in localStorage 'valp_best_<id>' (a number or a short text); it is shown on the card.
//   Online #1 (👑 name score) comes from js/scores.js (VALPScores.leaders, cached in 'valp_scores_leaders'); hidden until supabase/scores.sql is run.
//
//   v2 (2026-12-20): tabs Home / Solo / Together / Daily / Tools / All, so 30+ games are easy to pick.
//   Home = today's pick (same for everyone on a date) + "start with these 3" for first-timers or
//   "recently played" for returning players + NEW games (added in the last 3 days and not played yet).
//   Tabs come from `kind`: solo tab = solo + cpu, together tab = online + coop + cpu. `group` daily/tool pick those tabs.
//   Keys: valp_arcade_recent (JSON list of ids, newest first), valp_arcade_live (ids seen last visit, for an instant first paint),
//   sessionStorage valp_arcade_tab (the Back button returns to the same tab).
//   2026-12-21: 🏆 game of the week card on top of Home (js/gotw.js): this week's game, time left, top 3, medal rewards.
VALPLang.add({
  en: {
    'ar.back': '⬅ Back to town', 'ar.random': '🎲 Random game', 'ar.title': '🕹️ VALP ARCADE',
    'ar.sub': 'Every VALP game in one place. Pick one and have fun!', 'ar.loading': 'Turning on the machines...',
    'ar.foot': 'More games are coming soon. Your best scores are saved on this device.',
    'ar.home': '⭐ For you', 'ar.all': '🗂️ All', 'ar.solo': '🙂 Solo', 'ar.together': '👥 Together', 'ar.online': '👥 With friends',
    'ar.daily': '📅 Daily', 'ar.tool': '🧰 Tools', 'ar.town': '🏘️ Town games',
    'ar.best': '🏆 Best: {v}', 'ar.top1': '👑 {name} {v}', 'ar.new': 'NEW', 'ar.last': 'Last played', 'ar.none': 'No games here yet. Coming soon!',
    'ar.today': "⭐ Today's pick", 'ar.todayHint': 'A new pick every day!', 'ar.play': '▶ Play',
    'ar.starter': '🐣 New here? Start with these 3', 'ar.recent': '🕘 Played recently', 'ar.fresh': '✨ Just arrived',
    'ar.more': 'See all {n} games ➜', 'ar.soloHint': 'Play alone (or against the computer).',
    'ar.togetherHint': 'Play with friends online. Games with 🤖 also have a computer player.',
    'ar.dailyHint': 'Something new every day.', 'ar.toolHint': 'Not games, but fun things to do.',
    'k.solo': 'Solo', 'k.online': 'Online', 'k.coop': 'Co-op', 'k.daily': 'Daily', 'k.tool': 'Tool', 'k.cpu': 'Online + 🤖', 'k.town': 'In town'
  },
  ko: {
    'ar.back': '⬅ 마을로', 'ar.random': '🎲 아무 게임', 'ar.title': '🕹️ VALP 오락실',
    'ar.sub': 'VALP의 모든 게임이 여기 있어요. 골라서 신나게 놀아요!', 'ar.loading': '오락기 켜는 중...',
    'ar.foot': '새 게임이 계속 들어와요. 최고 점수는 이 기기에 저장돼요.',
    'ar.home': '⭐ 추천', 'ar.all': '🗂️ 전체', 'ar.solo': '🙂 혼자', 'ar.together': '👥 같이', 'ar.online': '👥 친구랑',
    'ar.daily': '📅 매일', 'ar.tool': '🧰 도구', 'ar.town': '🏘️ 마을 게임',
    'ar.best': '🏆 최고: {v}', 'ar.top1': '👑 {name} {v}', 'ar.new': 'NEW', 'ar.last': '최근 플레이', 'ar.none': '아직 게임이 없어요. 곧 나와요!',
    'ar.today': '⭐ 오늘의 추천', 'ar.todayHint': '매일 바뀌어요!', 'ar.play': '▶ 하기',
    'ar.starter': '🐣 처음이라면 이 3개부터!', 'ar.recent': '🕘 최근에 한 게임', 'ar.fresh': '✨ 새로 들어왔어요',
    'ar.more': '게임 {n}개 모두 보기 ➜', 'ar.soloHint': '혼자 해요 (컴퓨터랑 겨루기도 돼요).',
    'ar.togetherHint': '친구랑 온라인으로 해요. 🤖 표시는 컴퓨터랑도 할 수 있어요.',
    'ar.dailyHint': '매일 새로운 게 나와요.', 'ar.toolHint': '게임은 아니지만 재밌는 것들.',
    'k.solo': '혼자', 'k.online': '온라인', 'k.coop': '협동', 'k.daily': '매일', 'k.tool': '도구', 'k.cpu': '온라인 + 🤖', 'k.town': '마을'
  },
  vi: {
    'ar.back': '⬅ Về thị trấn', 'ar.random': '🎲 Trò ngẫu nhiên', 'ar.title': '🕹️ KHU TRÒ CHƠI VALP',
    'ar.sub': 'Mọi trò chơi của VALP ở một chỗ. Chọn một trò và chơi thật vui nhé!', 'ar.loading': 'Đang bật máy...',
    'ar.foot': 'Sắp có thêm trò chơi mới. Điểm cao nhất được lưu trên thiết bị này. Trong trò chơi, chữ chưa dịch sẽ hiện tiếng Anh.',
    'ar.home': '⭐ Gợi ý', 'ar.all': '🗂️ Tất cả', 'ar.solo': '🙂 Solo', 'ar.together': '👥 Nhóm', 'ar.online': '👥 Với bạn bè',
    'ar.daily': '📅 Mỗi ngày', 'ar.tool': '🧰 Tiện ích', 'ar.town': '🏘️ Trò trong thị trấn',
    'ar.best': '🏆 Cao nhất: {v}', 'ar.top1': '👑 {name} {v}', 'ar.new': 'MỚI', 'ar.last': 'Vừa chơi', 'ar.none': 'Chưa có trò chơi nào. Sắp ra mắt!',
    'ar.today': '⭐ Gợi ý hôm nay', 'ar.todayHint': 'Mỗi ngày một gợi ý mới!', 'ar.play': '▶ Chơi',
    'ar.starter': '🐣 Mới đến? Bắt đầu với 3 trò này', 'ar.recent': '🕘 Vừa chơi gần đây', 'ar.fresh': '✨ Mới về',
    'ar.more': 'Xem cả {n} trò chơi ➜', 'ar.soloHint': 'Chơi một mình (hoặc đấu với máy).',
    'ar.togetherHint': 'Chơi online với bạn bè. Trò có 🤖 cũng chơi được với máy.',
    'ar.dailyHint': 'Mỗi ngày một điều mới.', 'ar.toolHint': 'Không phải trò chơi, nhưng rất vui.',
    'k.solo': 'Một mình', 'k.online': 'Online', 'k.coop': 'Hợp tác', 'k.daily': 'Mỗi ngày', 'k.tool': 'Tiện ích', 'k.cpu': 'Online + 🤖', 'k.town': 'Thị trấn'
  }
});

(() => {
  // group: solo | online | daily | tool | town.  kind: solo | online | coop | cpu | daily | tool (the tag + which tab).
  // [id, page, emoji, English name, Korean name, English line, Korean line, group, kind, added (YYYYMMDD, NEW for 3 days)]
  const GAMES = [
    ['poker', 'poker.html', '🃏', "VALP Hold'em", 'VALP 홀덤', 'Poker with friends and CPUs', '친구, 컴퓨터와 포커', 'online', 'cpu', 20261220],
    ['cards', 'cards.html', '🎴', 'VALP Card Clash', 'VALP 카드 대결', 'Collect resident cards, battle', '주민 카드 모아서 대결', 'online', 'cpu', 20261220],
    ['platform', 'platform.html', '🍀', "Fruckee's Big Hop", '프럭키 대모험', 'Side-view adventure, beat Frank', '옆으로 달리는 모험, 프랭크를 혼내요', 'solo', 'solo', 20261220],
    ['kart', 'kart.html', '🏎️', 'VALP Kart', '발프 카트', 'Kart race with items', '아이템 카트 경주', 'online', 'cpu', 20261220],
    ['run', 'run.html', '🏃', 'VALP Dash', '발프 질주', '3-lane runner: jump, slide, coins', '3줄 달리기: 점프, 슬라이드, 동전', 'solo', 'solo', 20261220],
    ['bombs', 'bombs.html', '💣', 'Boom Berry Maze', '펑펑 열매 미로', 'Jam bubbles, rescues and 2v2 berry bomb battles', '잼 방울 구출 + 2:2 팀 열매 폭탄 대결', 'online', 'cpu', 20261221],
    ['blocks', 'blocks.html', '🟦', 'VALP Blocks', '발프 블록', 'Fill a line, pop it!', '줄을 채워 펑!', 'solo', 'solo', 20261220],
    ['ski', 'ski.html', '⛷️', 'Snow Slope', '눈썰매 스키', 'Ski down, flags and tricks', '깃발 통과, 점프 묘기', 'solo', 'solo', 20261220],
    ['hop', 'hop.html', '🐸', 'Road Hop', '폴짝 건너기', 'Cross roads and rivers', '길과 강을 건너요', 'solo', 'solo', 20261220],
    ['match', 'match.html', '🍬', 'VALP Match 3', '발프 3매치', 'Swap and match three', '바꿔서 3개 맞추기', 'solo', 'solo', 20261220],
    ['redlight', 'redlight.html', '🚦', 'Red Light, Green Light', '무궁화 꽃이 피었습니다', 'Run, then freeze!', '달리다가 멈춰!', 'online', 'online', 20261220],
    ['defense', 'defense.html', '🛡️', 'VALP Defense', '발프 디펜스', 'Stop Frank\'s zombie army', 'Frank 좀비 군단을 막아요', 'solo', 'solo', 20261220],
    ['escape', 'escape.html', '🗝️', 'Escape Room', '탈출방', 'Talk with a friend, solve puzzles, get out', '친구와 말로 협력해서 퍼즐 풀고 탈출', 'online', 'coop', 20261220],
    ['cook', 'cook.html', '🍳', 'VALP Diner', '발프 식당', 'Cook together, serve the orders', '다 같이 요리해서 주문 맞추기', 'online', 'coop', 20261220],
    ['worldboss', 'worldboss.html', '👹', 'Weekend World Boss', '주말 월드보스', 'Everyone vs one Giant Frank (weekends)', '모두 함께 거대 프랭크 잡기 (주말)', 'online', 'coop', 20261220],
    ['jump', 'jump.html', '🐸', 'Fruckee Jump', '프럭키 점프', 'Hop higher and higher', '높이높이 뛰어올라요', 'solo', 'solo', 0],
    ['memory', 'memory.html', '🃏', 'Match the Pairs', '캐릭터 짝맞추기', 'Find the VALP twins', '같은 캐릭터 찾기', 'solo', 'solo', 0],
    ['flies', 'flies.html', '🪰', 'Fly Catcher', '파리 잡기', 'Catch flies with your tongue', '혀로 파리를 잡아요', 'solo', 'solo', 0],
    ['rhythm', 'rhythm.html', '🥁', 'Rhythm Tap', '리듬 탭', 'Tap to the beat', '박자에 맞춰 톡톡', 'solo', 'solo', 0],
    ['typing', 'typing.html', '⌨️', 'Typing Race', '타자 레이스', 'Type fast, win the race', '빨리 쳐서 1등 하기', 'online', 'online', 0],
    ['merge', 'merge.html', '🧩', 'VALP Merge', '발프 합치기', 'Merge friends into bigger ones', '합쳐서 더 크게', 'solo', 'solo', 0],
    ['breaker', 'breaker.html', '🧱', 'Tower Breaker', '타워 브레이커', 'Break every brick', '벽돌을 모두 깨요', 'solo', 'solo', 0],
    ['balloon', 'balloon.html', '🎈', 'Balloon Bunny', '풍선 토끼', 'Float up, dodge the spikes', '가시를 피해 둥실둥실', 'solo', 'solo', 0],
    ['reaction', 'reaction.html', '⚡', 'Reaction Test', '반응속도', 'How fast are you?', '얼마나 빠를까?', 'solo', 'solo', 0],
    ['four', 'four.html', '🔴', 'Frog Four', '개구리 사목', 'Four in a row', '네 개를 나란히', 'online', 'cpu', 0],
    ['omok', 'omok.html', '⚫', 'Omok', '오목', 'Five in a row', '다섯 개를 나란히', 'online', 'cpu', 0],
    ['yut', 'yut.html', '🎲', 'Yut Nori', '윷놀이', 'Throw the sticks, race home', '윷을 던져 집으로', 'online', 'cpu', 0],
    ['snowball', 'snowball.html', '❄️', 'Snowball Fight', '눈싸움', 'Team up and throw snow', '편을 나눠 눈 던지기', 'online', 'coop', 0],
    ['pond', 'pond.html', '🛡️', 'Guard the Pond', '연못 지키기', 'Protect the pond together', '다 같이 연못을 지켜요', 'online', 'coop', 0],
    ['quiz', 'quiz.html', '❓', 'VALP Quiz', '발프 퀴즈', 'Live quiz show', '실시간 퀴즈 대회', 'online', 'online', 0],
    ['draw', 'draw.html', '🎨', 'Draw & Guess', '그림 맞히기', 'Draw it, guess it', '그리고 맞혀요', 'online', 'online', 0],
    ['bingo', 'bingo.html', '🔢', 'Bingo Night', '빙고 나이트', 'Bingo with everyone', '다 같이 빙고', 'online', 'online', 0],
    ['word', 'word.html', '🔤', 'Word of the Day', '오늘의 단어', 'One new puzzle a day', '하루 한 문제', 'daily', 'daily', 0],
    ['fortune', 'fortune.html', '🥠', "Today's Fortune", '오늘의 운세', 'Open a fortune cookie', '포춘쿠키를 열어요', 'daily', 'daily', 0],
    ['compose', 'compose.html', '🎼', 'Music Maker', 'VALP 작곡실', 'Make an 8-bar song, share a link', '8마디 노래 만들고 링크로 공유', 'tool', 'tool', 20261221],
    ['photo', 'photo.html', '📸', 'Photo Booth', '포토부스', 'Take a photo with friends', '친구랑 사진 찍기', 'tool', 'tool', 0],
    ['guestbook', 'guestbook.html', '📖', 'Guestbook', '방명록', 'Leave a message', '한마디 남기기', 'tool', 'tool', 0],
    ['gallery', 'gallery.html', '👥', 'Resident Book', '주민 도감', 'Meet every resident', '모든 주민 만나기', 'tool', 'tool', 0],
    ['calendar', 'calendar.html', '📅', 'Event Calendar', '행사 달력', 'What is happening when', '언제 무슨 행사?', 'tool', 'tool', 0],
    ['me', 'me.html', '🏅', 'My Badges', '내 배지', 'Collect 30 badges', '배지 30개 모으기', 'tool', 'tool', 20261220],
    ['stamps', 'stamps.html', '📮', 'Stamp Card', '출석 도장', 'One stamp a day, earn badges', '하루 한 번 도장 쾅', 'tool', 'tool', 20261220],
    ['host', 'host.html', '🎤', 'VALP Night Host Kit', 'VALP 나이트 진행 도구', 'Plan, room links, timer, announcements', '순서표, 방 링크, 타이머, 공지', 'tool', 'tool', 20261220],
    ['tournament', 'tournament.html', '🏆', 'Tournament Bracket', '토너먼트 대진표', '4-32 players, room links, champion', '4~32명 대진표, 방 링크, 우승자', 'tool', 'tool', 20261221],
    ['pixel', 'pixel.html', '🖌️', 'Pixel Board', '픽셀 그림판', 'Draw 32x32 pixel art, try it on your character', '32x32 픽셀 그림, 내 캐릭터에 입혀 보기', 'tool', 'tool', 20261221],
    ['guide', 'guide.html', '📖', 'Player Guide', '마을 안내서', 'Everything in VALP Town, with pictures', 'VALP 마을의 모든 것, 그림으로', 'tool', 'tool', 20261220],
    // games that already have a place in town (also playable from here)
    ['scout', 'scout.html', '🕹️', 'Scout Survivor', '스카우트 서바이버', 'Survive the bug swarm', '벌레 떼에서 살아남기', 'town', 'solo', 0],
    ['fruckdoku', 'fruckdoku.html', '🐸', 'Fruckdoku', '프럭도쿠', '500-level puzzle', '퍼즐 500단계', 'town', 'solo', 0],
    ['volley', 'volley.html', '🏐', 'Zombie Volley', '좀비 배구', 'Volleyball vs zombies', '좀비랑 배구', 'town', 'cpu', 0],
    ['fishing', 'fishing.html', '🎣', 'Fishing', '낚시', 'Catch fish by the pond', '연못에서 물고기 잡기', 'town', 'solo', 0],
    ['fight', 'fight.html', '🥊', 'Arena', '아레나', 'Fight your friends', '친구와 한판 승부', 'town', 'online', 0],
    ['raid', 'raid.html', '🧟‍♂️', 'Frank Boss Raid', '프랭크 보스 레이드', 'Beat the boss together', '다 같이 보스 잡기', 'town', 'coop', 0]
  ].map(([id, page, ic, en, ko, dEn, dKo, group, kind, added]) => ({ id, page, ic, en, ko, dEn, dKo, group, kind, added }));
  // Tiếng Việt names and lines: [name, line]. A game missing here shows its English name.
  const VI = {
    cards: ['Đấu Thẻ VALP', 'Sưu tầm thẻ cư dân và đấu'],
    platform: ['Cuộc phiêu lưu của Fruckee', 'Phiêu lưu màn ngang, hạ Frank'], run: ['VALP Chạy Nhanh', 'Chạy 3 làn: nhảy, trượt, nhặt xu'], poker: ["VALP Hold'em", 'Poker với bạn bè và máy'], cook: ['Quán ăn VALP', 'Cùng nấu ăn, giao món'], escape: ['Phòng Thoát Hiểm', 'Cùng bạn nói chuyện, giải đố, thoát ra'], blocks: ['Khối VALP', 'Lấp đầy hàng, nổ tung!'],
    hop: ['Nhảy qua đường', 'Băng qua đường và sông'], ski: ['Dốc tuyết', 'Trượt tuyết qua cờ, nhào lộn'], match: ['VALP Ghép 3', 'Đổi chỗ để ghép ba'],
    defense: ['Phòng thủ VALP', 'Chặn đội quân zombie của Frank'], redlight: ['Đèn đỏ, đèn xanh', 'Chạy, rồi đứng im!'], jump: ['Fruckee Nhảy', 'Nhảy cao, cao nữa'],
    memory: ['Lật hình tìm cặp', 'Tìm cặp nhân vật VALP'], flies: ['Bắt ruồi', 'Dùng lưỡi bắt ruồi'],
    rhythm: ['Gõ theo nhịp', 'Chạm theo nhịp nhạc'], typing: ['Đua gõ phím', 'Gõ nhanh để thắng'],
    merge: ['VALP Gộp', 'Gộp bạn bè thành bạn to hơn'], breaker: ['Phá tháp', 'Phá hết mọi viên gạch'],
    balloon: ['Thỏ bóng bay', 'Bay lên, né gai nhọn'], reaction: ['Thử phản xạ', 'Bạn nhanh cỡ nào?'],
    four: ['Bốn chú ếch', 'Bốn quân thẳng hàng'], omok: ['Cờ Omok', 'Năm quân thẳng hàng'],
    yut: ['Yut Nori', 'Tung que, chạy về nhà'], snowball: ['Ném tuyết', 'Lập đội và ném tuyết'],
    pond: ['Bảo vệ ao', 'Cùng nhau bảo vệ ao'], quiz: ['Đố vui VALP', 'Đố vui trực tiếp'],
    draw: ['Vẽ và đoán', 'Vẽ đi, đoán đi'], bingo: ['Đêm Bingo', 'Chơi bingo với mọi người'],
    word: ['Từ của ngày', 'Mỗi ngày một câu đố'], fortune: ['Vận may hôm nay', 'Mở bánh may mắn'],
    pixel: ['Bảng vẽ pixel', 'Vẽ pixel 32x32, thử lên nhân vật'],
    photo: ['Buồng chụp ảnh', 'Chụp ảnh cùng bạn bè'], guestbook: ['Sổ lưu bút', 'Để lại lời nhắn'],
    gallery: ['Sổ cư dân', 'Gặp gỡ mọi cư dân'], calendar: ['Lịch sự kiện', 'Khi nào có gì?'], stamps: ['Thẻ tem', 'Mỗi ngày một tem, nhận huy hiệu'], guide: ['Hướng dẫn thị trấn', 'Mọi thứ ở Thị trấn VALP, kèm hình'], me: ['Huy hiệu của tôi', 'Sưu tầm 30 huy hiệu'], tournament: ['Nhánh đấu giải', '4-32 người, link phòng, nhà vô địch'],
    compose: ['Phòng sáng tác VALP', 'Làm bài 8 ô nhịp, chia sẻ link'],
    scout: ['Scout Survivor', 'Sống sót trước bầy bọ'], fruckdoku: ['Fruckdoku', 'Câu đố 500 màn'],
    volley: ['Bóng chuyền Zombie', 'Bóng chuyền với zombie'], fishing: ['Câu cá', 'Câu cá bên ao'],
    fight: ['Đấu trường', 'Đấu với bạn bè'], raid: ['Đánh Boss Frank', 'Cùng nhau hạ boss'], worldboss: ['Trùm cuối tuần', 'Cả thị trấn hạ Frank khổng lồ (cuối tuần)']
  };
  const LAST_KEY = 'valp_arcade_last', RECENT_KEY = 'valp_arcade_recent', LIVE_KEY = 'valp_arcade_live', TAB_KEY = 'valp_arcade_tab';
  const TABS = ['home', 'solo', 'together', 'daily', 'tool', 'all'];
  const ALL_GROUPS = ['solo', 'online', 'daily', 'tool', 'town'];     // sections of the "All" tab
  const NEW_DAYS = 3;
  const STARTERS = ['jump', 'memory', 'blocks', 'balloon', 'flies', 'hop'];   // easy first games, first 3 that exist

  const $ = id => document.getElementById(id);
  const t = (k, v) => VALPLang.t(k, v);
  const ko = () => VALPLang.get() === 'ko';
  const nameOf = g => VALPLang.get() === 'vi' && VI[g.id] ? VI[g.id][0] : ko() ? g.ko : g.en;
  const lineOf = g => VALPLang.get() === 'vi' && VI[g.id] ? VI[g.id][1] : ko() ? g.dKo : g.dEn;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const ssGet = k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  const ssSet = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const readList = k => { try { const a = JSON.parse(ls(k) || '[]'); return Array.isArray(a) ? a.filter(x => typeof x === 'string') : []; } catch (e) { return []; } };

  // one row per id (a game thread may add a row that is already listed: the first one wins)
  const seen = new Set();
  const games = GAMES.filter(g => g && g.id && !seen.has(g.id) && seen.add(g.id));
  const byId = id => games.find(g => g.id === id);

  let live = [];                       // the games whose page exists
  let tab = ssGet(TAB_KEY) || 'home';
  if (!TABS.includes(tab)) tab = 'home';

  // Does the page exist? 404 = no. A network error (offline, flaky wifi) is NOT proof the page is missing,
  // so the game stays visible then (the audit found games vanishing on a bad connection).
  async function exists(page) {
    try {
      let r = await fetch(page, { method: 'HEAD', cache: 'no-store' });
      if (r.status === 405 || r.status === 501) r = await fetch(page, { cache: 'no-store' });
      return r.ok;
    } catch (e) { return null; }
  }

  // recently played, newest first. Older visits only had valp_arcade_last: start the list from it.
  function recent() {
    let a = readList(RECENT_KEY);
    const last = ls(LAST_KEY);
    if (!a.length && last) a = [last];
    return a;
  }
  function played(id) {
    const a = [id, ...recent().filter(x => x !== id)].slice(0, 8);
    lsSet(RECENT_KEY, JSON.stringify(a)); lsSet(LAST_KEY, id);
  }

  // online #1 per game (js/scores.js + supabase/scores.sql). Painted from last visit's copy, then refreshed once.
  const LEAD_KEY = 'valp_scores_leaders';
  let leaders = {};
  try { leaders = JSON.parse(ls(LEAD_KEY) || '{}') || {}; } catch (e) { leaders = {}; }
  const boardOf = id => { const S = window.VALPScores; if (!S) return null; const b = S.CARD_BOARD[id] || id; return S.games.includes(b) ? b : null; };
  function topText(id) {
    const b = boardOf(id), L1 = b && leaders[b];
    return L1 ? t('ar.top1', { name: String(L1.name).slice(0, 12), v: VALPScores.fmt(b, L1.score) }) : '';
  }
  async function loadLeaders() {
    if (!window.VALPScores) return;
    const ids = VALPScores.games.filter(b => live.some(g => boardOf(g.id) === b));
    if (!ids.length) return;
    const r = await VALPScores.leaders(ids);
    if (!r) return;
    leaders = r; lsSet(LEAD_KEY, JSON.stringify(r)); render();
  }

  function bestText(id) {
    const v = ls('valp_best_' + id);
    if (v == null || v === '') return '';
    const n = Number(v);
    return Number.isFinite(n) ? n.toLocaleString() : String(v).slice(0, 24);
  }
  // NEW = added in the last 3 days and not played yet on this device
  const isNew = g => {
    if (!g.added || recent().includes(g.id)) return false;
    const s = String(g.added), d = new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8));
    return Date.now() - d.getTime() < NEW_DAYS * 864e5;
  };
  const inTab = (g, tb) => tb === 'all' ? true
    : tb === 'solo' ? (g.kind === 'solo' || g.kind === 'cpu')
    : tb === 'together' ? (g.kind === 'online' || g.kind === 'coop' || g.kind === 'cpu')
    : tb === 'daily' ? (g.group === 'daily' || g.kind === 'daily')
    : tb === 'tool' ? (g.group === 'tool' || g.kind === 'tool') : false;
  const playable = () => live.filter(g => g.group !== 'tool' && g.kind !== 'tool');

  // same pick for everyone on the same local date (simple string hash of the date)
  function todayPick(skip) {
    const pool = playable().filter(g => g.group !== 'daily' && g.id !== skip);
    if (!pool.length) return null;
    const d = new Date(), key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    let h = 7;
    for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return pool[h % pool.length];
  }

  function card(g, last) {
    const best = bestText(g.id);
    const kindClass = g.kind === 'daily' ? 'daily' : (g.kind === 'solo' || g.kind === 'tool') ? '' : 'online';
    const gw = window.VALPGotw && VALPGotw.current().id === g.id;
    const badge = gw ? `<span class="badge gwb">🏆</span>` : isNew(g) ? `<span class="badge">${esc(t('ar.new'))}</span>`
      : last === g.id ? `<span class="badge last">${esc(t('ar.last'))}</span>` : '';
    return `<a class="card" href="${esc(g.page)}" data-id="${esc(g.id)}">${badge}
      <span class="ic">${g.ic}</span>
      <span class="nm">${esc(nameOf(g))}</span>
      <span class="ds">${esc(lineOf(g))}</span>
      ${best ? `<span class="best">${esc(t('ar.best', { v: best }))}</span>` : ''}
      ${topText(g.id) ? `<span class="top1">${esc(topText(g.id))}</span>` : ''}
      <span class="kd ${kindClass}">${esc(t('k.' + g.kind))}</span></a>`;
  }
  const grid = (list, last, cls = '') => `<div class="grid ${cls}">${list.map(g => card(g, last)).join('')}</div>`;

  function hero(g) {
    const best = bestText(g.id);
    return `<a class="hero" href="${esc(g.page)}" data-id="${esc(g.id)}">
      <span class="ic">${g.ic}</span>
      <span class="hx"><span class="ht">${esc(t('ar.today'))} <small>${esc(t('ar.todayHint'))}</small></span>
        <span class="nm">${esc(nameOf(g))}</span>
        <span class="ds">${esc(lineOf(g))}</span>
        ${best ? `<span class="best">${esc(t('ar.best', { v: best }))}</span>` : ''}
        ${topText(g.id) ? `<span class="top1">${esc(topText(g.id))}</span>` : ''}</span>
      <span class="go">${esc(t('ar.play'))}</span></a>`;
  }

  // 🏆 game of the week (js/gotw.js): same game for everyone, new one every Monday 00:00 UTC; top 3 get wardrobe medals
  const GW = () => window.VALPGotw || null;
  const gotwGame = () => { const W = GW(), g = W && W.current(); return g ? live.find(x => x.id === g.id) || null : null; };
  function gotwHtml() {
    const W = GW(), g = gotwGame();
    if (!g) return '';
    const cur = W.current(), nx = W.next(), won = gotwWon;
    return `<div class="gotw" data-gw="${esc(g.id)}">
      <div class="gw-h"><span class="gw-t">${esc(W.L('title'))}</span><span class="gw-left">⏳ ${esc(W.L('left', { d: W.left() }))}</span></div>
      <a class="gw-game" href="${esc(g.page)}" data-id="${esc(g.id)}"><span class="ic">${g.ic}</span><span class="nm">${esc(nameOf(g))}</span><span class="go">${esc(W.L('play'))}</span></a>
      ${won ? `<p class="gw-won">${esc(W.wonText(won))}</p>` : ''}
      <div class="gw-top"><b>${esc(W.L('top'))}</b><button type="button" class="gw-board" data-board="${esc(cur.board)}">${esc(W.L('board'))}</button></div>
      <ol class="gw-list">${gotwRows ? W.rowsHtml(gotwRows.rows, cur.board) : ''}</ol>
      <p class="gw-rw">${esc(W.L('reward'))}</p>
      <p class="gw-next">${esc(W.L('next', { g: nx.emoji + ' ' + W.nameOf(nx) }))}</p></div>`;
  }
  let gotwRows = null, gotwWon = null, gotwBusy = false;
  async function loadGotw() {
    const W = GW();
    if (!W || gotwBusy || !gotwGame()) return;
    gotwBusy = true;
    try {
      const [rows, won] = await Promise.all([W.thisWeekTop(), W.checkReward()]);
      gotwRows = { rows }; gotwWon = won || null;
      if (won && won.fresh) W.toastShown(won);
    } catch (e) { gotwRows = { rows: null }; }
    gotwBusy = false;
    if (tab === 'home') render();
  }

  function homeHtml(last) {
    let html = gotwHtml();
    const gw = gotwGame();
    const pick = todayPick(gw && gw.id), shown = new Set(pick ? [pick.id] : []);
    if (gw) shown.add(gw.id);
    if (pick) html += hero(pick);
    const rec = recent().map(id => live.find(g => g.id === id)).filter(Boolean);
    if (rec.length) {
      rec.slice(0, 3).forEach(g => shown.add(g.id));
      html += `<h3 class="sec">${esc(t('ar.recent'))}</h3>` + grid(rec.slice(0, 3), last, 'row3');
    } else {
      const st = STARTERS.map(id => live.find(g => g.id === id)).filter(g => g && g !== pick && g !== gw).slice(0, 3);
      st.forEach(g => shown.add(g.id));
      if (st.length) html += `<h3 class="sec">${esc(t('ar.starter'))}</h3>` + grid(st, last, 'row3 starter');
    }
    const fresh = live.filter(g => isNew(g) && !shown.has(g.id));
    if (fresh.length) html += `<h3 class="sec">${esc(t('ar.fresh'))}</h3>` + grid(fresh, last);
    html += `<button type="button" class="more" data-tab="all">${esc(t('ar.more', { n: live.length }))}</button>`;
    return html;
  }

  // '📅 Mỗi ngày' -> emoji + words in their own spans, so the phone tab row can put the emoji above one unbroken line
  function tabLabel(label) {
    const m = /^(\S+)\s+(.+)$/u.exec(label || '');
    return m && !/[\p{L}\p{N}]/u.test(m[1]) ? `<i class="em">${esc(m[1])}</i> <span class="tx">${esc(m[2])}</span>` : esc(label);
  }

  function render() {
    const last = ls(LAST_KEY);
    const tabsLive = TABS.filter(tb => tb === 'home' || live.some(g => inTab(g, tb)));
    if (!tabsLive.includes(tab)) tab = 'home';
    $('filters').innerHTML = tabsLive.map(tb => {
      const n = tb === 'home' ? 0 : live.filter(g => inTab(g, tb)).length;
      return `<button type="button" role="tab" aria-selected="${tb === tab}" data-tab="${tb}" class="${tb === tab ? 'on' : ''}">${tabLabel(t('ar.' + tb))}${n ? ` <b>${n}</b>` : ''}</button>`;
    }).join('');
    let html = '';
    if (!live.length) html = '';
    else if (tab === 'home') html = homeHtml(last);
    else if (tab === 'all') {
      html = ALL_GROUPS.map(gr => {
        const list = live.filter(g => g.group === gr);
        return list.length ? `<h3 class="sec">${esc(t('ar.' + gr))}</h3>` + grid(list, last) : '';
      }).join('');
    } else {
      html = `<p class="hint">${esc(t('ar.' + tab + 'Hint'))}</p>` + grid(live.filter(g => inTab(g, tab)), last);
    }
    $('list').innerHTML = html || `<p class="empty">${esc(t('ar.none'))}</p>`;
    $('randomBtn').style.display = live.length < 2 ? 'none' : '';
  }

  function setTab(tb) {
    tab = tb; ssSet(TAB_KEY, tab); render();
    const f = $('filters').querySelector('.on');
    if (f && f.scrollIntoView) f.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  $('filters').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]');
    if (b) setTab(b.dataset.tab);
  });
  $('list').addEventListener('click', e => {
    const bd = e.target.closest('.gw-board');
    if (bd) { if (window.VALPScores) VALPScores.open(bd.dataset.board, 'week', { periods: ['week', 'lastweek'] }); return; }
    const m = e.target.closest('.more[data-tab]');
    if (m) { setTab(m.dataset.tab); window.scrollTo(0, 0); return; }
    const a = e.target.closest('[data-id]');
    if (a) played(a.dataset.id);
  });
  $('randomBtn').onclick = () => {
    const pool = playable().length ? playable() : live;
    const g = pool[Math.floor(Math.random() * pool.length)];
    if (!g) return;
    played(g.id); location.href = g.page;
  };
  VALPLang.onChange(render);
  // coming back with the browser's Back button: scores and recent games may have changed
  window.addEventListener('pageshow', e => { if (e.persisted && live.length) render(); });

  // Paint at once from last visit's list, then check every page and paint again.
  const cached = readList(LIVE_KEY).map(byId).filter(Boolean);
  if (cached.length) { live = cached; $('loading').hidden = true; render(); }
  // pages.json is written at deploy time (tools/stamp_versions.mjs): one request tells which pages exist.
  // Without it (local copy, old deploy) every game page is asked about, as before.
  async function siteList() {
    try {
      const r = await fetch('pages.json', { cache: 'no-cache' });
      if (!r.ok) return null;
      const a = await r.json();
      return Array.isArray(a) && a.includes('arcade.html') ? a : null;
    } catch (e) { return null; }
  }
  (async () => {
    const list = await siteList();
    const ok = list ? games.map(g => list.includes(g.page)) : await Promise.all(games.map(g => exists(g.page)));
    // null = could not check (offline): keep it if it was there last time, or if nothing was ever checked
    live = games.filter((g, i) => ok[i] === true || (ok[i] === null && (!cached.length || cached.includes(g))));
    lsSet(LIVE_KEY, JSON.stringify(live.map(g => g.id)));
    $('loading').hidden = true;
    render();
    loadLeaders();
    loadGotw();
  })();
  if (cached.length) loadGotw();
})();
