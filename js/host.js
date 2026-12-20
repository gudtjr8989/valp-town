// VALP Town - 🎤 VALP Night Host Kit (host.html), 2026-12-20.
//   A page for the R4/R5 who run an event. Nothing here goes over the network; everything is saved on this device.
//   📋 Plan      tonight's run sheet: start time in Korea time (KST = UTC+9), steps that follow each other, ✓ done, "now" card.
//   🔗 Links     a link for each game in the plan. Quiz / Bingo / Draw rooms have a 4-letter code (js/party.js):
//                the host opens the game, makes the room, types the code here, and the kit makes the invite link game.html?room=CODE.
//                "Copy" buttons give the whole plan with times and links in Korean, English or Vietnamese.
//   ⏱️ Timer     big countdown (full screen for screen sharing), beeps at the end, survives a page reload.
//   📣 Announce  ready texts in 한국어 / English / Tiếng Việt, filled from the plan, editable before copying.
//   Keys: localStorage valp_host_plan (the plan), valp_host_timer (the running timer), sessionStorage valp_host_tab.
//   To add a game: one row in ITEMS. code: true only for pages that read ?room= (quiz, bingo, draw).
//   🔗 Extras box (Plan tab, 2026-12-21): 🏆 tournament.html (bracket, host's device only), 🏅 Game of the Week
//                (js/gotw.js, the game of the plan's week; no network used here) and 📰 recap.html?week=now.
//                Each can be added to the plan as a step and has its own announcement.
//   🎉 90 min template = the run sheet of the first VALP Night kit (Claude Doc), no date is filled in for you.
(() => {
  const L = window.VALPLang;
  const T = (k, v) => L.t(k, v);
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  L.add({
    en: {
      'hk.back': '⬅ Town', 'hk.arcade': '🕹️ Arcade', 'hk.cal': '📅 Calendar', 'hk.tour': '🏆 Tournament',
      'hk.title': 'VALP Night Host Kit', 'hk.tagline': 'For R4/R5 who run an event: the plan, room links, a timer and ready-made announcements.',
      'hk.you': '🕒 You', 'hk.kst': '🇰🇷 KST', 'hk.utc': '🌐 UTC',
      'hk.tPlan': '📋 Plan', 'hk.tLinks': '🔗 Room links', 'hk.tTimer': '⏱️ Timer', 'hk.tAnn': '📣 Announce',
      'hk.planTitle': "Tonight's plan", 'hk.evName': 'Event name', 'hk.start': 'Start (Korea time)', 'hk.startLocal': '= {t} your time',
      'hk.templates': 'Start from:', 'hk.tplQuick': '⚡ 30 min', 'hk.tplFull': '🌙 60 min', 'hk.tplKids': '🧒 Kids 45 min', 'hk.tplNight': '🎉 VALP Night 90 min',
      'hk.recap': '📰 Recap', 'hk.xTitle': '🔗 Tournament · Game of the Week · Recap',
      'hk.xHint': 'Extras for the night. ➕ puts the step in the plan (before the winners), 📣 opens a ready text.',
      'hk.xTour': '🏆 Tournament bracket', 'hk.xTourD': '4 to 32 players, one room link per match (Omok, Frog Four, Kart, Card Clash). Open it on this device and post each match link in the chat. Names must match the town names.',
      'hk.xGotw': '🏅 Game of the Week', 'hk.xGotwD': 'Now: {g}, ends in {d}. The top 3 on Monday 09:00 KST get a wardrobe medal 🥇🥈🥉.', 'hk.xGotwOn': 'On the event day ({date}) it will be: {g}.',
      'hk.xRecap': '📰 Weekly recap', 'hk.xRecapD': "This week's town news: game #1s, tree, world boss. Open it after the night, save the image and post it in Discord.",
      'hk.xAdd': '➕ Add', 'hk.xAdded': 'Added to the plan.', 'hk.xPlay': '↗ Play', 'hk.hostTag': 'host only',
      'hk.aTour': '🏆 Tournament', 'hk.aGotw': '🏅 Game of the Week', 'hk.aRecap': '📰 Recap',
      'hk.tplAsk': 'Replace the plan with this template?', 'hk.add': '➕ Add', 'hk.addPick': '— add a step —',
      'hk.planHint': 'Times follow each other from the start time. ▲▼ to move, ✕ to remove. Everything is saved on this device only.',
      'hk.total': 'Total {m} min · ends {kst} KST ({loc} your time)', 'hk.empty': 'No steps yet. Pick a template above or add a step.',
      'hk.min': 'min', 'hk.label': 'Text', 'hk.open': '↗ Open', 'hk.codePh': 'CODE', 'hk.del': 'Remove (tap twice)',
      'hk.nowLab': '▶ NOW', 'hk.nextLab': 'NEXT', 'hk.beforeLab': 'Starts in {d}', 'hk.allDone': 'All done! 🎉 Thank everyone and post the winners.',
      'hk.doneNext': '✓ Done, next', 'hk.timeIt': '⏱️ Time it', 'hk.annIt': '📣 Announce', 'hk.undo': '↩ Back one',
      'hk.linksTitle': 'Game room links',
      'hk.linksHint': '1. Tap <b>↗ Open</b> to open the game in a new tab and make the room there. 2. Games with a <b>code</b> (Quiz, Bingo, Draw): type the 4-letter room code here, the invite link is made for you. 3. Other games: players tap the room in the game\'s list.',
      'hk.copyLink': '📋 Link', 'hk.copy3': '📋 All 3', 'hk.copyAllHint': 'Copies the whole plan with times and links, ready to paste in the alliance chat.',
      'hk.noLinks': 'No games in the plan yet.', 'hk.codeTag': 'code', 'hk.listTag': 'room list',
      'hk.tGo': '▶ Start', 'hk.tPause': '⏸ Pause', 'hk.tReset': '↺ Reset', 'hk.tPlus': '+1 min', 'hk.tFull': '⛶ Big screen',
      'hk.tSet': 'Set', 'hk.tStep': '= this step', 'hk.tSound': 'Beep at the end', 'hk.tUp': "⏰ Time's up!",
      'hk.annTitle': 'Announcements', 'hk.annHint': 'You can edit the text before copying. Changing a field above writes it again.',
      'hk.fEvent': 'Event', 'hk.fMins': 'Minutes', 'hk.fGame': 'Game', 'hk.fWin': 'Winners (1st, 2nd, 3rd)', 'hk.fWinPh': 'e.g. Fruckee, Hohoia, Tamgu',
      'hk.aSoon': '⏰ Starts soon', 'hk.aStart': '🎉 Starting now', 'hk.aNext': '▶ Next game', 'hk.aBreak': '☕ Break', 'hk.aWin': '🏆 Winners', 'hk.aBye': '👋 Thanks', 'hk.aPlan': '📋 Full plan',
      'hk.copied': 'Copied! Paste it in the chat.', 'hk.copyFail': 'Could not copy. Select the text and copy it by hand.'
    },
    ko: {
      'hk.back': '⬅ 마을', 'hk.arcade': '🕹️ 오락실', 'hk.cal': '📅 달력', 'hk.tour': '🏆 토너먼트',
      'hk.title': 'VALP 나이트 진행 도구', 'hk.tagline': '행사를 진행하는 R4/R5용이에요: 순서표, 게임 방 링크, 타이머, 공지 문구.',
      'hk.you': '🕒 내 시간', 'hk.kst': '🇰🇷 한국', 'hk.utc': '🌐 UTC',
      'hk.tPlan': '📋 순서표', 'hk.tLinks': '🔗 방 링크', 'hk.tTimer': '⏱️ 타이머', 'hk.tAnn': '📣 공지',
      'hk.planTitle': '오늘 순서표', 'hk.evName': '행사 이름', 'hk.start': '시작 (한국 시간)', 'hk.startLocal': '= 내 시간 {t}',
      'hk.templates': '틀 고르기:', 'hk.tplQuick': '⚡ 30분', 'hk.tplFull': '🌙 60분', 'hk.tplKids': '🧒 어린이 45분', 'hk.tplNight': '🎉 VALP 나이트 90분',
      'hk.recap': '📰 주간 소식', 'hk.xTitle': '🔗 토너먼트 · 이번 주 게임 · 주간 소식',
      'hk.xHint': '행사에 곁들이기 좋은 것들이에요. ➕는 순서표에 넣고(시상 앞), 📣는 공지 문구를 열어요.',
      'hk.xTour': '🏆 토너먼트 대진표', 'hk.xTourD': '4~32명, 경기마다 방 링크가 나와요 (오목, 개구리 사목, 카트, 카드 대결). 이 기기에서 열고 경기 링크를 채팅에 올려 주세요. 이름은 마을 캐릭터 이름과 같아야 해요.',
      'hk.xGotw': '🏅 이번 주 게임', 'hk.xGotwD': '지금: {g}, {d} 남음. 월요일 오전 9시(한국)에 1~3위가 옷장 메달 🥇🥈🥉을 받아요.', 'hk.xGotwOn': '행사 날({date})에는 {g} 차례예요.',
      'hk.xRecap': '📰 주간 소식', 'hk.xRecapD': '이번 주 마을 소식: 게임 1등, 트리, 월드 보스. 행사가 끝나고 열어서 이미지로 저장해 디스코드에 올려 주세요.',
      'hk.xAdd': '➕ 넣기', 'hk.xAdded': '순서표에 넣었어요.', 'hk.xPlay': '↗ 도전', 'hk.hostTag': '진행자만',
      'hk.aTour': '🏆 토너먼트', 'hk.aGotw': '🏅 이번 주 게임', 'hk.aRecap': '📰 주간 소식',
      'hk.tplAsk': '지금 순서표를 이 틀로 바꿀까요?', 'hk.add': '➕ 추가', 'hk.addPick': '— 순서 추가 —',
      'hk.planHint': '시간은 시작 시간부터 이어서 계산돼요. ▲▼로 순서 바꾸기, ✕로 지우기. 모두 이 기기에만 저장돼요.',
      'hk.total': '총 {m}분 · {kst} (한국) 끝 · 내 시간 {loc}', 'hk.empty': '아직 순서가 없어요. 위에서 틀을 고르거나 하나씩 추가하세요.',
      'hk.min': '분', 'hk.label': '내용', 'hk.open': '↗ 열기', 'hk.codePh': '코드', 'hk.del': '지우기 (두 번 누르기)',
      'hk.nowLab': '▶ 지금', 'hk.nextLab': '다음', 'hk.beforeLab': '{d} 후 시작', 'hk.allDone': '모두 끝! 🎉 고맙다고 인사하고 우승자를 알려 주세요.',
      'hk.doneNext': '✓ 끝, 다음', 'hk.timeIt': '⏱️ 타이머', 'hk.annIt': '📣 공지', 'hk.undo': '↩ 하나 전',
      'hk.linksTitle': '게임 방 링크',
      'hk.linksHint': '1. <b>↗ 열기</b>를 눌러 새 탭에서 게임을 열고 방을 만드세요. 2. <b>코드</b>가 있는 게임(퀴즈, 빙고, 그림 맞히기)은 방 코드 4글자를 여기에 적으면 초대 링크가 만들어져요. 3. 다른 게임은 참가자가 게임 안의 방 목록에서 들어와요.',
      'hk.copyLink': '📋 링크', 'hk.copy3': '📋 3개 언어 모두', 'hk.copyAllHint': '시간과 링크가 들어간 전체 순서표를 복사해요. 연맹 채팅에 붙여 넣으세요.',
      'hk.noLinks': '순서표에 게임이 아직 없어요.', 'hk.codeTag': '코드', 'hk.listTag': '방 목록',
      'hk.tGo': '▶ 시작', 'hk.tPause': '⏸ 멈춤', 'hk.tReset': '↺ 처음으로', 'hk.tPlus': '+1분', 'hk.tFull': '⛶ 크게 보기',
      'hk.tSet': '맞추기', 'hk.tStep': '= 지금 순서', 'hk.tSound': '끝나면 소리', 'hk.tUp': '⏰ 시간 끝!',
      'hk.annTitle': '공지 문구', 'hk.annHint': '복사하기 전에 글을 고쳐도 돼요. 위 칸을 바꾸면 글이 다시 써져요.',
      'hk.fEvent': '행사', 'hk.fMins': '몇 분', 'hk.fGame': '게임', 'hk.fWin': '우승자 (1, 2, 3등)', 'hk.fWinPh': '예: 프럭키, 호호이아, 탐구',
      'hk.aSoon': '⏰ 곧 시작', 'hk.aStart': '🎉 지금 시작', 'hk.aNext': '▶ 다음 게임', 'hk.aBreak': '☕ 쉬는 시간', 'hk.aWin': '🏆 우승자', 'hk.aBye': '👋 마무리', 'hk.aPlan': '📋 전체 순서',
      'hk.copied': '복사했어요! 채팅에 붙여 넣으세요.', 'hk.copyFail': '복사가 안 됐어요. 글을 직접 선택해서 복사해 주세요.'
    },
    vi: {
      'hk.back': '⬅ Thị trấn', 'hk.arcade': '🕹️ Trò chơi', 'hk.cal': '📅 Lịch', 'hk.tour': '🏆 Giải đấu',
      'hk.title': 'Bộ dẫn chương trình VALP Night', 'hk.tagline': 'Dành cho R4/R5 tổ chức sự kiện: lịch trình, link phòng chơi, đồng hồ và thông báo soạn sẵn.',
      'hk.you': '🕒 Giờ của bạn', 'hk.kst': '🇰🇷 KST', 'hk.utc': '🌐 UTC',
      'hk.tPlan': '📋 Lịch trình', 'hk.tLinks': '🔗 Link phòng', 'hk.tTimer': '⏱️ Đồng hồ', 'hk.tAnn': '📣 Thông báo',
      'hk.planTitle': 'Lịch trình tối nay', 'hk.evName': 'Tên sự kiện', 'hk.start': 'Bắt đầu (giờ Hàn Quốc)', 'hk.startLocal': '= {t} giờ của bạn',
      'hk.templates': 'Mẫu có sẵn:', 'hk.tplQuick': '⚡ 30 phút', 'hk.tplFull': '🌙 60 phút', 'hk.tplKids': '🧒 Trẻ em 45 phút', 'hk.tplNight': '🎉 VALP Night 90 phút',
      'hk.recap': '📰 Tin tuần', 'hk.xTitle': '🔗 Giải đấu · Trò của tuần · Tin tuần',
      'hk.xHint': 'Những thứ thêm cho buổi tối. ➕ đưa vào lịch trình (trước phần trao giải), 📣 mở thông báo soạn sẵn.',
      'hk.xTour': '🏆 Bảng đấu giải', 'hk.xTourD': '4 đến 32 người, mỗi trận có link phòng (Cờ Omok, Bốn chú ếch, Đua xe, Đấu bài). Mở trên thiết bị này và gửi link từng trận vào chat. Tên phải giống tên trong thị trấn.',
      'hk.xGotw': '🏅 Trò chơi của tuần', 'hk.xGotwD': 'Bây giờ: {g}, còn {d}. Top 3 lúc 09:00 thứ Hai (giờ Hàn) nhận huy chương tủ đồ 🥇🥈🥉.', 'hk.xGotwOn': 'Vào ngày sự kiện ({date}) sẽ là: {g}.',
      'hk.xRecap': '📰 Tin tuần', 'hk.xRecapD': 'Tin thị trấn tuần này: hạng 1 các trò, cây thông, boss thế giới. Mở sau buổi tối, lưu ảnh và gửi lên Discord.',
      'hk.xAdd': '➕ Thêm', 'hk.xAdded': 'Đã thêm vào lịch trình.', 'hk.xPlay': '↗ Chơi', 'hk.hostTag': 'chỉ người dẫn',
      'hk.aTour': '🏆 Giải đấu', 'hk.aGotw': '🏅 Trò của tuần', 'hk.aRecap': '📰 Tin tuần',
      'hk.tplAsk': 'Thay lịch trình hiện tại bằng mẫu này?', 'hk.add': '➕ Thêm', 'hk.addPick': '— thêm một mục —',
      'hk.planHint': 'Giờ được tính nối tiếp từ giờ bắt đầu. ▲▼ để đổi thứ tự, ✕ để xoá. Mọi thứ chỉ lưu trên thiết bị này.',
      'hk.total': 'Tổng {m} phút · kết thúc {kst} KST ({loc} giờ của bạn)', 'hk.empty': 'Chưa có mục nào. Chọn một mẫu ở trên hoặc thêm từng mục.',
      'hk.min': 'phút', 'hk.label': 'Nội dung', 'hk.open': '↗ Mở', 'hk.codePh': 'MÃ', 'hk.del': 'Xoá (bấm hai lần)',
      'hk.nowLab': '▶ BÂY GIỜ', 'hk.nextLab': 'TIẾP THEO', 'hk.beforeLab': 'Bắt đầu sau {d}', 'hk.allDone': 'Xong hết rồi! 🎉 Cảm ơn mọi người và công bố người thắng.',
      'hk.doneNext': '✓ Xong, tiếp', 'hk.timeIt': '⏱️ Hẹn giờ', 'hk.annIt': '📣 Thông báo', 'hk.undo': '↩ Lùi lại',
      'hk.linksTitle': 'Link phòng chơi',
      'hk.linksHint': '1. Bấm <b>↗ Mở</b> để mở trò chơi ở tab mới và tạo phòng ở đó. 2. Trò có <b>mã</b> (Đố vui, Bingo, Vẽ và đoán): nhập mã phòng 4 chữ vào đây, link mời sẽ tự tạo. 3. Trò khác: người chơi chọn phòng trong danh sách của trò chơi.',
      'hk.copyLink': '📋 Link', 'hk.copy3': '📋 Cả 3 thứ tiếng', 'hk.copyAllHint': 'Sao chép cả lịch trình kèm giờ và link, dán vào chat liên minh.',
      'hk.noLinks': 'Chưa có trò chơi nào trong lịch trình.', 'hk.codeTag': 'mã', 'hk.listTag': 'danh sách phòng',
      'hk.tGo': '▶ Bắt đầu', 'hk.tPause': '⏸ Dừng', 'hk.tReset': '↺ Đặt lại', 'hk.tPlus': '+1 phút', 'hk.tFull': '⛶ Toàn màn hình',
      'hk.tSet': 'Đặt', 'hk.tStep': '= mục này', 'hk.tSound': 'Kêu khi hết giờ', 'hk.tUp': '⏰ Hết giờ!',
      'hk.annTitle': 'Thông báo', 'hk.annHint': 'Bạn có thể sửa chữ trước khi sao chép. Đổi ô ở trên sẽ viết lại.',
      'hk.fEvent': 'Sự kiện', 'hk.fMins': 'Số phút', 'hk.fGame': 'Trò chơi', 'hk.fWin': 'Người thắng (hạng 1, 2, 3)', 'hk.fWinPh': 'VD: Fruckee, Hohoia, Tamgu',
      'hk.aSoon': '⏰ Sắp bắt đầu', 'hk.aStart': '🎉 Bắt đầu', 'hk.aNext': '▶ Trò tiếp theo', 'hk.aBreak': '☕ Giải lao', 'hk.aWin': '🏆 Người thắng', 'hk.aBye': '👋 Cảm ơn', 'hk.aPlan': '📋 Cả lịch trình',
      'hk.copied': 'Đã sao chép! Dán vào chat nhé.', 'hk.copyFail': 'Không sao chép được. Hãy chọn chữ và sao chép bằng tay.'
    }
  });

  // ---------- games and other steps ----------
  // [key, emoji, en, ko, vi, page or '', code?]
  const ITEMS = [
    ['open', '👋', 'Hello & roll call', '인사 · 출석', 'Chào hỏi · điểm danh', 'town.html', false],
    ['quiz', '❓', 'VALP Quiz', '발프 퀴즈', 'Đố vui VALP', 'quiz.html', true],
    ['bingo', '🔢', 'Bingo Night', '빙고 나이트', 'Đêm Bingo', 'bingo.html', true],
    ['draw', '🎨', 'Draw & Guess', '그림 맞히기', 'Vẽ và đoán', 'draw.html', true],
    ['redlight', '🚦', 'Red Light, Green Light', '무궁화 꽃이 피었습니다', 'Đèn đỏ, đèn xanh', 'redlight.html', false],
    ['typing', '⌨️', 'Typing Race', '타자 레이스', 'Đua gõ phím', 'typing.html', false],
    ['snowball', '❄️', 'Snowball Fight', '눈싸움', 'Ném tuyết', 'snowball.html', false],
    ['pond', '🛡️', 'Guard the Pond', '연못 지키기', 'Bảo vệ ao', 'pond.html', false],
    ['cook', '🍳', 'VALP Diner', '발프 식당', 'Quán ăn VALP', 'cook.html', false],
    ['kart', '🏎️', 'VALP Kart', '발프 카트', 'Đua xe VALP', 'kart.html', false],
    ['bombs', '💣', 'Boom Berry Maze', '펑펑 열매 미로', 'Mê cung quả nổ', 'bombs.html', false],
    ['raid', '🧟‍♂️', 'Frank Boss Raid', '프랭크 보스 레이드', 'Đánh Boss Frank', 'raid.html', false],
    ['poker', '🃏', "VALP Hold'em", 'VALP 홀덤', "VALP Hold'em", 'poker.html', false],
    ['yut', '🎲', 'Yut Nori', '윷놀이', 'Yut Nori', 'yut.html', false],
    ['omok', '⚫', 'Omok', '오목', 'Cờ Omok', 'omok.html', false],
    ['four', '🔴', 'Frog Four', '개구리 사목', 'Bốn chú ếch', 'four.html', false],
    ['fight', '🥊', 'Arena', '아레나', 'Đấu trường', 'fight.html', false],
    ['tree', '🎄', 'Christmas tree ornaments', '크리스마스 트리 꾸미기', 'Trang trí cây thông', 'town.html', false],
    ['tour', '🏆', 'Tournament', '토너먼트', 'Giải đấu', 'tournament.html', false],
    ['gotw', '🏅', 'Game of the Week', '이번 주 게임', 'Trò chơi của tuần', '@gotw', false],
    ['recap', '📰', 'Weekly recap', '주간 소식', 'Tin tuần', 'recap.html?week=now', false],
    ['photo', '📸', 'Group photo', '단체 사진', 'Chụp ảnh nhóm', 'photo.html', false],
    ['break', '☕', 'Break', '쉬는 시간', 'Giải lao', '', false],
    ['awards', '🏆', 'Winners & prizes', '시상 · 우승자 발표', 'Trao giải', '', false],
    ['free', '✏️', 'Custom step', '직접 쓰기', 'Mục tự viết', '', false]
  ];
  const ITEM = {};
  for (const [key, e, en, ko, vi, page, code] of ITEMS) ITEM[key] = { key, e, en, ko, vi, page, code };
  const isGame = k => !!(ITEM[k] && ITEM[k].page) && !['open', 'photo', 'recap'].includes(k);
  const HOST_ONLY = { tour: 1 };   // the bracket lives on the host's device: players get match links from it, not this page

  const TEMPLATES = {
    quick: [['open', 5], ['quiz', 10], ['bingo', 10], ['awards', 5]],
    full: [['open', 5], ['quiz', 12], ['draw', 12], ['break', 5], ['bingo', 15], ['photo', 5], ['awards', 6]],
    kids: [['open', 5], ['redlight', 10], ['snowball', 10], ['cook', 10], ['photo', 5], ['awards', 5]],
    // the 90-minute run sheet of the first VALP Night kit (Claude Doc 'First VALP Night event kit')
    night: [['open', 8], ['quiz', 15], ['redlight', 12], ['break', 5], ['draw', 15], ['snowball', 12], ['bingo', 15], ['photo', 5], ['awards', 3]]
  };

  // ---------- time helpers (KST = UTC+9, no summer time) ----------
  const KST = 9 * 3600e3;
  const pad = n => String(n).padStart(2, '0');
  const hmKst = ms => { const d = new Date(ms + KST); return pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()); };
  const hmUtc = ms => { const d = new Date(ms); return pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()); };
  const hmLoc = ms => { const d = new Date(ms); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const kstToday = () => { const d = new Date(Date.now() + KST); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); };
  function startMs() {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(plan.date || ''), t = /^(\d{1,2}):(\d{2})/.exec(plan.time || '');
    if (!m || !t) return Date.now();
    return Date.UTC(+m[1], +m[2] - 1, +m[3], +t[1], +t[2]) - KST;
  }
  const dur = ms => {
    const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), mi = Math.floor(s % 3600 / 60);
    return h ? h + 'h ' + pad(mi) + 'm' : mi + 'm ' + pad(s % 60) + 's';
  };

  // ---------- plan state ----------
  const PLAN_KEY = 'valp_host_plan', TIMER_KEY = 'valp_host_timer', TAB_KEY = 'valp_host_tab';
  const uid = () => Math.random().toString(36).slice(2, 9);
  const mkStep = (k, min) => ({ id: uid(), k, min, done: false, code: '', label: '' });
  function defaultPlan() {
    return { name: '', date: kstToday(), time: '21:00', steps: TEMPLATES.night.map(([k, m]) => mkStep(k, m)) };
  }
  let plan;
  try { plan = JSON.parse(localStorage.getItem(PLAN_KEY) || 'null'); } catch (e) { plan = null; }
  if (!plan || !Array.isArray(plan.steps)) plan = defaultPlan();
  plan.steps = plan.steps.filter(s => s && ITEM[s.k]);
  const save = () => { try { localStorage.setItem(PLAN_KEY, JSON.stringify(plan)); } catch (e) { /* private mode */ } };

  const lang = () => (L.get ? L.get() : 'en');
  const nameIn = (s, l) => {
    const it = ITEM[s.k];
    if (s.k === 'free') return s.label || it[l] || it.en;
    if (s.k === 'gotw') { const g = gotwAt(startMs()); if (g) return (it[l] || it.en) + ': ' + g.emoji + ' ' + (g[l] || g.en); }
    return it[l] || it.en;
  };
  // Game of the Week of the week that holds time t (same rotation as js/gotw.js; null when gotw.js is missing)
  function gotwAt(t) {
    const G = window.VALPGotw;
    if (!G || !G.weekStart || !G.ROT || !G.POOL) return null;
    try {
      const st = G.weekStart(t), i = Math.round((st - G.FIRST) / (7 * 864e5)), id = G.ROT[((i % G.ROT.length) + G.ROT.length) % G.ROT.length], p = G.POOL[id];
      return p ? { id, page: p[1], emoji: p[2], en: p[3], ko: p[4], vi: p[5], end: st + 7 * 864e5 } : null;
    } catch (e) { return null; }
  }
  function pageOf(s) {
    const it = ITEM[s.k];
    if (it.page !== '@gotw') return it.page;
    const g = gotwAt(startMs()); return g ? g.page : 'arcade.html';
  }
  const evName = l => plan.name.trim() || ({ ko: 'VALP 나이트', en: 'VALP Night', vi: 'VALP Night' }[l]);
  const BASE = location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, '');
  function linkOf(s) {
    const it = ITEM[s.k];
    if (!it.page || HOST_ONLY[s.k]) return '';
    const code = (s.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    return BASE + pageOf(s) + (it.code && code ? '?room=' + code : '');
  }
  function times() {   // start ms of each step
    let t = startMs(); const out = [];
    for (const s of plan.steps) { out.push(t); t += (Number(s.min) || 0) * 60e3; }
    out.push(t);
    return out;
  }
  const curIndex = () => plan.steps.findIndex(s => !s.done);

  // ---------- clocks ----------
  function drawClocks() {
    const n = Date.now();
    $('clocks').innerHTML = `<span>${esc(T('hk.you'))} <b>${hmLoc(n)}</b></span><span>${esc(T('hk.kst'))} <b>${hmKst(n)}</b></span><span>${esc(T('hk.utc'))} <b>${hmUtc(n)}</b></span>`;
  }

  // ---------- tabs ----------
  const tabs = [...document.querySelectorAll('.tabs button')];
  function showTab(name) {
    tabs.forEach(b => b.classList.toggle('on', b.dataset.tab === name));
    document.querySelectorAll('.pane').forEach(p => { p.hidden = p.id !== 'pane-' + name; });
    try { sessionStorage.setItem(TAB_KEY, name); } catch (e) { /* ignore */ }
    if (name === 'links') drawLinks();
    if (name === 'ann') drawAnn(true);
  }
  tabs.forEach(b => { b.onclick = () => showTab(b.dataset.tab); });

  // ---------- plan view ----------
  let armedDel = '';
  function drawPlan() {
    const l = lang(), ts = times(), ci = curIndex();
    $('evName').value = plan.name; $('evName').placeholder = evName(l);
    $('evDate').value = plan.date; $('evTime').value = plan.time;
    $('startLocal').textContent = T('hk.startLocal', { t: new Date(startMs()).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) });
    const ul = $('steps'); ul.innerHTML = '';
    if (!plan.steps.length) ul.innerHTML = `<li class="hint">${esc(T('hk.empty'))}</li>`;
    plan.steps.forEach((s, i) => {
      const it = ITEM[s.k], li = document.createElement('li');
      li.className = 'step' + (s.done ? ' done' : '') + (i === ci ? ' cur' : '');
      const tag = it.code ? `<span class="tag">${esc(T('hk.codeTag'))}</span>` : '';
      li.innerHTML =
        `<button type="button" class="chk" aria-label="done">${s.done ? '✓' : ''}</button>` +
        `<div class="tm"><b>${hmKst(ts[i])}</b><br>${hmLoc(ts[i])}</div>` +
        `<div class="nm">${it.e} ${esc(nameIn(s, l))}${tag}</div>` +
        `<div class="ctl"><input type="number" min="1" max="180" value="${Number(s.min) || 5}" aria-label="${esc(T('hk.min'))}"><span class="hint" style="margin:0">${esc(T('hk.min'))}</span>` +
        `<button type="button" data-a="up" aria-label="up">▲</button><button type="button" data-a="down" aria-label="down">▼</button>` +
        `<button type="button" data-a="del" title="${esc(T('hk.del'))}">${armedDel === s.id ? '?' : '✕'}</button></div>`;
      const extra = [];
      if (s.k === 'free') extra.push(`<input class="lbl" maxlength="40" placeholder="${esc(T('hk.label'))}" value="${esc(s.label)}">`);
      if (it.code) extra.push(`<input class="code" maxlength="8" placeholder="${esc(T('hk.codePh'))}" value="${esc(s.code)}" autocapitalize="characters" autocomplete="off">`);
      if (it.page) extra.push(`<a class="btn small ghost" href="${esc(pageOf(s))}" target="_blank" rel="noopener">${esc(T('hk.open'))}</a>`);
      if (extra.length) li.insertAdjacentHTML('beforeend', `<div class="extra">${extra.join('')}</div>`);
      li.querySelector('.chk').onclick = () => { s.done = !s.done; save(); drawAll(); };
      li.querySelector('.ctl input').onchange = e => { s.min = Math.max(1, Math.min(180, Math.round(+e.target.value || 5))); save(); drawAll(); };
      li.querySelectorAll('.ctl button').forEach(b => {
        b.onclick = () => {
          const a = b.dataset.a;
          if (a === 'up' && i > 0) [plan.steps[i - 1], plan.steps[i]] = [plan.steps[i], plan.steps[i - 1]];
          if (a === 'down' && i < plan.steps.length - 1) [plan.steps[i + 1], plan.steps[i]] = [plan.steps[i], plan.steps[i + 1]];
          if (a === 'del') {
            if (armedDel !== s.id) { armedDel = s.id; drawPlan(); setTimeout(() => { if (armedDel === s.id) { armedDel = ''; drawPlan(); } }, 2500); return; }
            plan.steps.splice(i, 1); armedDel = '';
          }
          save(); drawAll();
        };
      });
      const lbl = li.querySelector('.lbl'); if (lbl) lbl.oninput = () => { s.label = lbl.value; save(); };
      const code = li.querySelector('.code');
      if (code) code.oninput = () => { s.code = code.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); save(); };
      ul.appendChild(li);
    });
    const total = plan.steps.reduce((a, s) => a + (Number(s.min) || 0), 0), end = ts[ts.length - 1];
    $('total').textContent = plan.steps.length ? T('hk.total', { m: total, kst: hmKst(end), loc: hmLoc(end) }) : '';
    drawNow();
  }
  function fillAddSel() {
    const l = lang(), sel = $('addSel');
    sel.innerHTML = `<option value="">${esc(T('hk.addPick'))}</option>` + ITEMS.map(([k]) => `<option value="${k}">${ITEM[k].e} ${esc(ITEM[k][l] || ITEM[k].en)}</option>`).join('');
  }
  $('addBtn').onclick = () => {
    const k = $('addSel').value; if (!k) return;
    plan.steps.push(mkStep(k, ['break', 'awards', 'open', 'photo'].includes(k) ? 5 : 10));
    $('addSel').value = ''; save(); drawAll();
  };
  $('evName').oninput = () => { plan.name = $('evName').value; save(); };
  $('evDate').onchange = () => { plan.date = $('evDate').value || kstToday(); save(); drawAll(); };
  $('evTime').onchange = () => { plan.time = $('evTime').value || '21:00'; save(); drawAll(); };
  document.querySelectorAll('[data-tpl]').forEach(b => {
    b.onclick = () => {
      if (plan.steps.length && !confirmSoft(b)) return;
      plan.steps = TEMPLATES[b.dataset.tpl].map(([k, m]) => mkStep(k, m)); save(); drawAll();
    };
  });
  // tap twice to replace the plan (no browser dialog)
  let armedTpl = null;
  function confirmSoft(b) {
    if (armedTpl === b) { armedTpl = null; return true; }
    armedTpl = b; toast(T('hk.tplAsk') + ' ↻');
    setTimeout(() => { if (armedTpl === b) armedTpl = null; }, 3000);
    return false;
  }

  // ---------- "now" card ----------
  let nowHtml = '';
  function drawNow() {
    const box = $('nowBox'), l = lang(), ci = curIndex(), ts = times();
    if (!plan.steps.length) { box.hidden = true; nowHtml = ''; return; }
    box.hidden = false;
    let html;
    if (ci < 0) {
      html = `<div class="emo">🎉</div><div class="name">${esc(T('hk.allDone'))}</div><div></div>` +
        `<div class="acts"><button class="btn ghost" type="button" data-n="undo">${esc(T('hk.undo'))}</button><button class="btn gold" type="button" data-n="win">${esc(T('hk.aWin'))}</button></div>`;
    } else {
      const s = plan.steps[ci], it = ITEM[s.k], nx = plan.steps[ci + 1];
      const before = ts[ci] - Date.now();
      const lab = before > 0 && !plan.steps.some(x => x.done) ? T('hk.beforeLab', { d: dur(before) }) : T('hk.nowLab') + ' · ' + hmKst(ts[ci]) + ' KST';
      html = `<div class="emo">${it.e}</div><div class="lab">${esc(lab)}</div>` +
        `<div><div class="name">${esc(nameIn(s, l))} <small class="hint">${Number(s.min)} ${esc(T('hk.min'))}</small></div>` +
        (nx ? `<div class="hint" style="margin:2px 0 0">${esc(T('hk.nextLab'))}: ${ITEM[nx.k].e} ${esc(nameIn(nx, l))}</div>` : '') + '</div>' +
        `<div class="acts"><button class="btn gold" type="button" data-n="next">${esc(T('hk.doneNext'))}</button>` +
        `<button class="btn ghost" type="button" data-n="time">${esc(T('hk.timeIt'))}</button>` +
        `<button class="btn ghost" type="button" data-n="ann">${esc(T('hk.annIt'))}</button>` +
        (it.page ? `<a class="btn ghost" href="${esc(pageOf(s))}" target="_blank" rel="noopener">${esc(T('hk.open'))}</a>` : '') +
        (ci > 0 ? `<button class="btn ghost" type="button" data-n="undo">${esc(T('hk.undo'))}</button>` : '') + '</div>';
    }
    if (html === nowHtml) return;
    nowHtml = html; box.innerHTML = html;
    box.querySelectorAll('[data-n]').forEach(b => {
      b.onclick = () => {
        const n = b.dataset.n, i = curIndex();
        if (n === 'next' && i >= 0) {
          plan.steps[i].done = true; save(); drawAll();
          const j = curIndex(); if (j >= 0) timerSet(plan.steps[j].min * 60e3, j, true);
        }
        if (n === 'undo') { const k = (i < 0 ? plan.steps.length : i) - 1; if (k >= 0) { plan.steps[k].done = false; save(); drawAll(); } }
        if (n === 'time' && i >= 0) { timerSet(plan.steps[i].min * 60e3, i, false); showTab('timer'); }
        if (n === 'ann') { const k = plan.steps[i].k; annSel = ANN_OF[k] || (ITEM[k].page && isGame(k) ? 'next' : (k === 'break' ? 'brk' : 'start')); annGame = plan.steps[i].id; showTab('ann'); }
        if (n === 'win') { annSel = 'win'; showTab('ann'); }
      };
    });
  }

  // ---------- links ----------
  function drawLinks() {
    const l = lang(), ul = $('links'), ts = times(); ul.innerHTML = '';
    const games = plan.steps.map((s, i) => [s, i]).filter(([s]) => ITEM[s.k].page);
    if (!games.length) { ul.innerHTML = `<li class="hint">${esc(T('hk.noLinks'))}</li>`; return; }
    for (const [s, i] of games) {
      const it = ITEM[s.k], li = document.createElement('li');
      const tagT = it.code ? T('hk.codeTag') : HOST_ONLY[s.k] ? T('hk.hostTag') : isGame(s.k) ? T('hk.listTag') : '';
      li.innerHTML = `<span class="nm"><b>${hmKst(ts[i])}</b> ${it.e} ${esc(nameIn(s, l))}${tagT ? `<span class="tag">${esc(tagT)}</span>` : ''}</span>` +
        (it.code ? `<input class="code" maxlength="8" placeholder="${esc(T('hk.codePh'))}" value="${esc(s.code)}" autocapitalize="characters" autocomplete="off">` : '') +
        `<a class="btn small ghost" href="${esc(pageOf(s))}" target="_blank" rel="noopener">${esc(T('hk.open'))}</a>` +
        (HOST_ONLY[s.k] ? '' : `<button class="btn small gold" type="button">${esc(T('hk.copyLink'))}</button>`) +
        `<span class="url">${esc(HOST_ONLY[s.k] ? T('hk.xTourD') : linkOf(s))}</span>`;
      const code = li.querySelector('.code');
      if (code) code.oninput = () => { s.code = code.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); code.value = s.code; save(); li.querySelector('.url').textContent = linkOf(s); };
      const cb = li.querySelector('button'); if (cb) cb.onclick = () => copy(linkOf(s));
      ul.appendChild(li);
    }
  }
  // the whole plan as one chat message
  const HEAD = {
    ko: (n, d, k, u) => `🌙 ${n} 순서표 (${d}, 한국 시간 ${k} 시작 · UTC ${u})`,
    en: (n, d, k, u) => `🌙 ${n} plan (${d}, starts ${k} KST · ${u} UTC)`,
    vi: (n, d, k, u) => `🌙 Lịch trình ${n} (${d}, bắt đầu ${k} KST · ${u} UTC)`
  };
  const CODE_W = { ko: '코드', en: 'code', vi: 'mã' };
  const FOOT = {
    ko: b => `🕒 내 시간으로 보기: ${b}calendar.html`, en: b => `🕒 See it in your own time: ${b}calendar.html`, vi: b => `🕒 Xem theo giờ của bạn: ${b}calendar.html`
  };
  function planText(l) {
    const ts = times(), st = startMs();
    const lines = [HEAD[l](evName(l), plan.date, hmKst(st), hmUtc(st))];
    plan.steps.forEach((s, i) => {
      const it = ITEM[s.k], link = linkOf(s);
      let line = `${hmKst(ts[i])} ${it.e} ${nameIn(s, l)}`;
      if (it.code && s.code) line += ` (${CODE_W[l]} ${s.code})`;
      if (link) line += ` → ${link}`;
      lines.push(line);
    });
    lines.push(FOOT[l](BASE));
    return lines.join('\n');
  }
  $('copyAllKo').onclick = () => copy(planText('ko'));
  $('copyAllEn').onclick = () => copy(planText('en'));
  $('copyAllVi').onclick = () => copy(planText('vi'));
  $('copyAll3').onclick = () => copy(['ko', 'en', 'vi'].map(planText).join('\n\n'));

  // ---------- timer ----------
  // state: { total, endAt (running) or left (paused), step (index or -1) }
  let tm;
  try { tm = JSON.parse(localStorage.getItem(TIMER_KEY) || 'null'); } catch (e) { tm = null; }
  if (!tm || !(tm.total > 0)) tm = { total: 5 * 60e3, left: 5 * 60e3, endAt: 0, step: -1 };
  const tSave = () => { try { localStorage.setItem(TIMER_KEY, JSON.stringify(tm)); } catch (e) { /* ignore */ } };
  const leftMs = () => (tm.endAt ? tm.endAt - Date.now() : tm.left);
  let rang = leftMs() <= 0, lastSec = -1;
  function timerSet(ms, step, run) {
    tm = { total: ms, left: ms, endAt: run ? Date.now() + ms : 0, step: step ?? -1 };
    rang = false; tSave(); drawTimer();
  }
  function drawTimer() {
    const left = leftMs(), s = Math.max(0, Math.ceil(left / 1000));
    const big = $('tBig');
    big.textContent = (s >= 3600 ? Math.floor(s / 3600) + ':' + pad(Math.floor(s % 3600 / 60)) : pad(Math.floor(s / 60))) + ':' + pad(s % 60);
    big.classList.toggle('warn', s > 0 && s <= 30);
    big.classList.toggle('end', s === 0);
    $('tBar').style.width = Math.min(100, Math.max(0, 100 - left / tm.total * 100)) + '%';
    const st = plan.steps[tm.step];
    $('tWhat').textContent = s === 0 ? T('hk.tUp') : (st ? ITEM[st.k].e + ' ' + nameIn(st, lang()) : '');
    $('tStart').textContent = tm.endAt && left > 0 ? T('hk.tPause') : T('hk.tGo');
    if (tm.endAt && left <= 0 && !rang) { rang = true; if ($('tSound').checked) chime(); if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
    if (tm.endAt && s > 0 && s <= 5 && s !== lastSec && $('tSound').checked) tick();
    lastSec = s;
  }
  $('tStart').onclick = () => {
    unlockAudio();
    const left = leftMs();
    if (tm.endAt && left > 0) { tm.left = left; tm.endAt = 0; }
    else if (left > 0) { tm.endAt = Date.now() + left; }
    else { tm.left = tm.total; tm.endAt = Date.now() + tm.total; rang = false; }
    tSave(); drawTimer();
  };
  $('tReset').onclick = () => { tm.left = tm.total; tm.endAt = 0; rang = false; tSave(); drawTimer(); };
  $('tPlus').onclick = () => {
    if (tm.endAt) tm.endAt = Math.max(Date.now(), tm.endAt) + 60e3; else tm.left = Math.max(0, tm.left) + 60e3;
    tm.total += 60e3; rang = false; tSave(); drawTimer();
  };
  document.querySelectorAll('[data-min]').forEach(b => { b.onclick = () => timerSet(+b.dataset.min * 60e3, -1, false); });
  $('tSet').onclick = () => timerSet(Math.max(1, Math.min(180, +$('tCustom').value || 5)) * 60e3, -1, false);
  $('tStep').onclick = () => { const i = curIndex(); if (i >= 0) timerSet(plan.steps[i].min * 60e3, i, false); };
  $('tFull').onclick = () => {
    const el = $('timerBox');
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
  };

  // sound (Web Audio, no files)
  let ac = null;
  function unlockAudio() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; } }
  function beep(f, t0, len, vol) {
    if (!ac) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + t0;
    o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + len + 0.02);
  }
  const tick = () => beep(880, 0, 0.08, 0.05);
  const chime = () => { [523, 659, 784, 1047].forEach((f, i) => beep(f, i * 0.16, 0.3, 0.08)); beep(1047, 0.8, 0.6, 0.08); };

  // ---------- announcements ----------
  let annSel = 'soon', annGame = '', annMins = 10, annWin = '';
  const ANN = [['soon', 'hk.aSoon'], ['start', 'hk.aStart'], ['next', 'hk.aNext'], ['brk', 'hk.aBreak'], ['tour', 'hk.aTour'], ['gotw', 'hk.aGotw'],
    ['win', 'hk.aWin'], ['bye', 'hk.aBye'], ['recap', 'hk.aRecap'], ['plan', 'hk.aPlan']];
  const ANN_OF = { tour: 'tour', gotw: 'gotw', recap: 'recap', awards: 'win' };
  function annStep() {
    let s = plan.steps.find(x => x.id === annGame && ITEM[x.k].page);
    if (!s) { const i = curIndex(); s = plan.steps.slice(Math.max(0, i)).find(x => ITEM[x.k].page && isGame(x.k)) || plan.steps.find(x => ITEM[x.k].page); }
    return s || null;
  }
  function annText(kind, l) {
    const st = startMs(), ev = evName(l), s = annStep(), first = plan.steps.find(x => ITEM[x.k].page && isGame(x.k));
    const g = x => x ? ITEM[x.k].e + ' ' + nameIn(x, l) : '';
    const codeBit = x => (x && ITEM[x.k].code && x.code ? ({ ko: ` (방 코드 ${x.code})`, en: ` (room code ${x.code})`, vi: ` (mã phòng ${x.code})` }[l]) : '');
    const back = hmKst(Date.now() + annMins * 60e3), backU = hmUtc(Date.now() + annMins * 60e3);
    const wins = annWin.split(/[,，、\n]/).map(x => x.trim()).filter(Boolean);
    const medal = ['🥇', '🥈', '🥉'];
    const winLine = wins.length ? wins.slice(0, 3).map((w, i) => medal[i] + ' ' + w).join('  ') : '🥇 ___  🥈 ___  🥉 ___';
    const site = BASE + 'town.html';
    const gw = gotwAt(Date.now()), gwName = gw ? gw.emoji + ' ' + (gw[l] || gw.en) : '', gwLink = BASE + (gw ? gw.page : 'arcade.html');
    const recapLink = BASE + 'recap.html?week=now', nl = s ? linkOf(s) : '';
    const X = {
      tour: {
        ko: `🏆 ${ev} 토너먼트 시작! 대진표 순서대로 경기해요.\n경기마다 진행자가 방 링크를 채팅에 올려요. 내 차례가 되면 링크를 누르면 돼요 (마을 캐릭터 이름과 같은 이름이어야 자동으로 들어가요).`,
        en: `🏆 ${ev} tournament starts now! Matches go in bracket order.\nThe host posts a room link for each match: when it is your turn, just tap it (your name must match your town character name).`,
        vi: `🏆 Giải đấu ${ev} bắt đầu! Các trận đấu theo thứ tự bảng đấu.\nNgười dẫn sẽ gửi link phòng cho từng trận: đến lượt bạn thì bấm link (tên phải giống tên nhân vật trong thị trấn).`
      },
      gotw: {
        ko: `🏅 이번 주 게임은 ${gwName}!\n월요일 오전 9시(한국)까지 1~3위는 마을 옷장 메달 🥇🥈🥉을 받아요. 행사 끝나고 도전해 보세요!\n👉 ${gwLink}`,
        en: `🏅 This week's game is ${gwName}!\nTop 3 by Monday 00:00 UTC (09:00 KST) win a medal for the town wardrobe 🥇🥈🥉. Give it a go after the event!\n👉 ${gwLink}`,
        vi: `🏅 Trò chơi của tuần là ${gwName}!\nTop 3 đến 09:00 thứ Hai giờ Hàn (00:00 UTC) nhận huy chương tủ đồ 🥇🥈🥉. Chơi thử sau sự kiện nhé!\n👉 ${gwLink}`
      },
      recap: {
        ko: `📰 이번 주 발프타운 소식! 게임별 1등, 트리, 월드 보스 기록을 한눈에 봐요.\n👉 ${recapLink}\n(새 주간 소식은 월요일 오전 9시에 나와요)`,
        en: `📰 This week in VALP Town: game #1s, the tree and the world boss at a glance.\n👉 ${recapLink}\n(A fresh recap comes out every Monday 09:00 KST)`,
        vi: `📰 Tuần này ở VALP Town: hạng 1 các trò, cây thông và boss thế giới.\n👉 ${recapLink}\n(Tin tuần mới ra mỗi thứ Hai 09:00 giờ Hàn)`
      },
      soon: {
        ko: `⏰ ${ev}, ${annMins}분 뒤에 시작해요! (한국 ${hmKst(st)} · UTC ${hmUtc(st)})\n발프타운에 미리 들어와 주세요 👉 ${site}`,
        en: `⏰ ${ev} starts in ${annMins} minutes! (${hmKst(st)} KST · ${hmUtc(st)} UTC)\nCome into VALP Town now 👉 ${site}`,
        vi: `⏰ ${ev} sẽ bắt đầu sau ${annMins} phút! (${hmKst(st)} KST · ${hmUtc(st)} UTC)\nVào VALP Town trước nhé 👉 ${site}`
      },
      start: {
        ko: `🎉 ${ev} 지금 시작합니다! 다들 와 주셔서 고마워요.\n첫 게임: ${g(first)}${codeBit(first)}${first ? '\n👉 ' + linkOf(first) : ''}`,
        en: `🎉 ${ev} is starting now! Thanks for coming, everyone.\nFirst game: ${g(first)}${codeBit(first)}${first ? '\n👉 ' + linkOf(first) : ''}`,
        vi: `🎉 ${ev} bắt đầu rồi! Cảm ơn mọi người đã đến.\nTrò đầu tiên: ${g(first)}${codeBit(first)}${first ? '\n👉 ' + linkOf(first) : ''}`
      },
      next: {
        ko: `▶ 다음 게임은 ${g(s)}!${codeBit(s)}${nl ? '\n👉 ' + nl + '\n링크를 누르고 방에 들어와 주세요.' : ''}`,
        en: `▶ Next game: ${g(s)}!${codeBit(s)}${nl ? '\n👉 ' + nl + '\nTap the link and join the room.' : ''}`,
        vi: `▶ Trò tiếp theo: ${g(s)}!${codeBit(s)}${nl ? '\n👉 ' + nl + '\nBấm link và vào phòng nhé.' : ''}`
      },
      brk: {
        ko: `☕ ${annMins}분 쉬어요! 한국 ${back} (UTC ${backU})에 다시 시작해요.`,
        en: `☕ ${annMins}-minute break! We start again at ${back} KST (${backU} UTC).`,
        vi: `☕ Giải lao ${annMins} phút! Chúng ta bắt đầu lại lúc ${back} KST (${backU} UTC).`
      },
      win: {
        ko: `🏆 ${ev} 우승자 발표!\n${winLine}\n모두 축하해요! 함께해 준 모든 분께 박수 👏`,
        en: `🏆 ${ev} winners!\n${winLine}\nCongratulations! And a big clap for everyone who played 👏`,
        vi: `🏆 Người thắng ${ev}!\n${winLine}\nChúc mừng! Và một tràng pháo tay cho tất cả mọi người 👏`
      },
      bye: {
        ko: `👋 오늘 ${ev}에 와 주셔서 정말 고마워요! 사진은 포토부스에, 한마디는 방명록에 남겨 주세요.\n📖 ${BASE}guestbook.html\n다음 행사는 달력에서 확인해요 📅 ${BASE}calendar.html\n📰 이번 주 소식 ${recapLink}`,
        en: `👋 Thank you so much for coming to ${ev} tonight! Leave a note in the guestbook.\n📖 ${BASE}guestbook.html\nNext events are on the calendar 📅 ${BASE}calendar.html\n📰 This week in town ${recapLink}`,
        vi: `👋 Cảm ơn mọi người rất nhiều vì đã đến ${ev} tối nay! Hãy để lại lời nhắn trong sổ lưu bút.\n📖 ${BASE}guestbook.html\nSự kiện tiếp theo có trong lịch 📅 ${BASE}calendar.html\n📰 Tin tuần ${recapLink}`
      }
    };
    if (kind === 'plan') return planText(l);
    return X[kind][l];
  }
  function drawAnn(rewrite) {
    $('annTpl').innerHTML = ANN.map(([k, key]) => `<button type="button" data-k="${k}" class="${k === annSel ? 'on' : ''}">${esc(T(key))}</button>`).join('');
    $('annTpl').querySelectorAll('button').forEach(b => { b.onclick = () => { annSel = b.dataset.k; drawAnn(true); }; });
    const l = lang(), f = [];
    f.push(`<label>${esc(T('hk.fEvent'))}<input id="fEv" maxlength="40" value="${esc(plan.name)}" placeholder="${esc(evName(l))}"></label>`);
    if (annSel === 'soon' || annSel === 'brk') f.push(`<label>${esc(T('hk.fMins'))}<input id="fMin" type="number" min="1" max="120" value="${annMins}"></label>`);
    if (annSel === 'next') {
      const s = annStep();
      const opts = plan.steps.filter(x => ITEM[x.k].page).map(x => `<option value="${x.id}"${s && s.id === x.id ? ' selected' : ''}>${ITEM[x.k].e} ${esc(nameIn(x, l))}</option>`).join('');
      f.push(`<label>${esc(T('hk.fGame'))}<select id="fGame">${opts}</select></label>`);
      if (s && ITEM[s.k].code) f.push(`<label>${esc(T('hk.codeTag'))}<input id="fCode" class="code" maxlength="8" value="${esc(s.code)}" placeholder="${esc(T('hk.codePh'))}" style="text-transform:uppercase;letter-spacing:2px"></label>`);
    }
    if (annSel === 'win') f.push(`<label style="grid-column:1/-1">${esc(T('hk.fWin'))}<input id="fWin" maxlength="80" value="${esc(annWin)}" placeholder="${esc(T('hk.fWinPh'))}"></label>`);
    $('annFields').innerHTML = f.join('');
    const re = () => fillAnn();
    $('fEv').oninput = () => { plan.name = $('fEv').value; save(); re(); };
    if ($('fMin')) $('fMin').oninput = () => { annMins = Math.max(1, Math.min(120, Math.round(+$('fMin').value || 10))); re(); };
    if ($('fGame')) $('fGame').onchange = () => { annGame = $('fGame').value; drawAnn(true); };
    if ($('fCode')) $('fCode').oninput = () => { const s = annStep(); if (s) { s.code = $('fCode').value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); save(); } re(); };
    if ($('fWin')) $('fWin').oninput = () => { annWin = $('fWin').value; re(); };
    if (rewrite) fillAnn();
  }
  function fillAnn() {
    $('annKo').value = annText(annSel, 'ko');
    $('annEn').value = annText(annSel, 'en');
    $('annVi').value = annText(annSel, 'vi');
  }
  document.querySelectorAll('[data-copy]').forEach(b => {
    b.onclick = () => {
      const w = b.dataset.copy;
      copy(w === 'all' ? [$('annKo').value, $('annEn').value, $('annVi').value].join('\n\n') : $({ ko: 'annKo', en: 'annEn', vi: 'annVi' }[w]).value);
    };
  });

  // ---------- extras: tournament, game of the week, recap ----------
  function addStep(k, min) {
    const st = mkStep(k, min), a = plan.steps.findIndex(x => x.k === 'awards' && !x.done);
    if (a >= 0) plan.steps.splice(a, 0, st); else plan.steps.push(st);
    save(); drawAll(); toast(T('hk.xAdded'));
  }
  function drawExtras() {
    const l = lang(), box = $('extras'); if (!box) return;
    const now = gotwAt(Date.now()), on = gotwAt(startMs()), G = window.VALPGotw;
    const nm = g => g ? g.emoji + ' ' + (g[l] || g.en) : '?';
    let gd = now ? T('hk.xGotwD', { g: nm(now), d: G && G.dur ? G.dur(now.end - Date.now()) : '' }) : '';
    if (now && on && on.id !== now.id) gd += ' ' + T('hk.xGotwOn', { date: plan.date, g: nm(on) });
    const row = (k, title, desc, href, openKey, min) =>
      `<li><span class="nm"><b>${esc(title)}</b></span>` +
      `<a class="btn small ghost" href="${esc(href)}" target="_blank" rel="noopener">${esc(T(openKey))}</a>` +
      `<button class="btn small" type="button" data-x-add="${k}" data-min="${min}">${esc(T('hk.xAdd'))}</button>` +
      `<button class="btn small ghost" type="button" data-x-ann="${k}">📣</button>` +
      `<span class="url">${esc(desc)}</span></li>`;
    const html = row('tour', T('hk.xTour'), T('hk.xTourD'), 'tournament.html', 'hk.open', 20) +
      row('gotw', T('hk.xGotw'), gd, now ? now.page : 'arcade.html', 'hk.xPlay', 5) +
      row('recap', T('hk.xRecap'), T('hk.xRecapD'), 'recap.html?week=now', 'hk.open', 3);
    if (box.dataset.h === html) return;
    box.dataset.h = html; box.innerHTML = html;
    box.querySelectorAll('[data-x-add]').forEach(b => { b.onclick = () => addStep(b.dataset.xAdd, +b.dataset.min); });
    box.querySelectorAll('[data-x-ann]').forEach(b => { b.onclick = () => { annSel = b.dataset.xAnn; showTab('ann'); }; });
  }

  // ---------- copy + toast ----------
  let toastT = 0;
  function toast(text) {
    const el = $('toast'); el.textContent = text; el.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 2200);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast(T('hk.copied')); return; } catch (e) { /* fall back */ }
    const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    t.remove(); toast(ok ? T('hk.copied') : T('hk.copyFail'));
  }

  // ---------- start ----------
  function drawAll() {
    drawPlan();
    drawExtras();
    if (!$('pane-links').hidden) drawLinks();
    if (!$('pane-ann').hidden) drawAnn(true);
    drawTimer();
  }
  L.apply && L.apply();
  fillAddSel();
  drawClocks(); drawAll();
  if (L.onChange) L.onChange(() => { fillAddSel(); drawClocks(); drawAll(); });
  let saved = 'plan'; try { saved = sessionStorage.getItem(TAB_KEY) || 'plan'; } catch (e) { /* ignore */ }
  showTab(['plan', 'links', 'timer', 'ann'].includes(saved) ? saved : 'plan');
  setInterval(() => { drawClocks(); drawTimer(); if (!$('pane-plan').hidden) { drawNow(); drawExtras(); } }, 250);
  window.addEventListener('storage', e => { if (e.key === TIMER_KEY) { try { tm = JSON.parse(e.newValue) || tm; } catch (er) { /* ignore */ } drawTimer(); } });
})();
