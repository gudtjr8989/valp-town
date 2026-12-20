// VALP Town - 📰 "What's new" list for the City Hall news board (js/town_news.js)
//
// HOW TO ADD NEWS (Harry / any thread that ships something players should know about):
//   copy one { ... } block, put it at the TOP of the list, change it, save, push.
//   id    : short unique word, never reuse one (players' "already read" marks use it)
//   day   : the day it came out, 'YYYY-MM-DD' (Korea date is fine)
//   emoji : one emoji
//   title : { en, ko, vi }  short name of the feature
//   body  : { en, ko, vi }  one or two short lines: what it is and how to find it
//   page  : (optional) a page to open, e.g. 'cards.html'  -> [Play ▶] / [Open ▶] button
//   spot  : (optional) a town place id to walk to (same ids as the 🧭 Guide, e.g. 'arcade', 'city_hall_plaza')
//   menu  : (optional) true = "find it in the ☰ menu" hint instead of a button
//   big   : (optional) true = shown first on the welcome card (pick the 2-3 biggest of the day)
//
// WAITING FOR SQL (add these when Harry has run the morning SQL bundle, so players never meet a "getting ready" screen):
//   🗳️ town polls (polls.sql), 💌 letters (letters.sql), 🛋️ home decorating (home_items.sql), 🌱 garden (garden.sql),
//   👹 weekend world boss (worldboss.sql).
//
// A player sees the small welcome card once, the first time they open the town after new items appear
// (items from the last 7 days they have not seen yet). They can reread everything on the board on City Hall Plaza.
// Keep real names, private info and money out of this file: it is public on the website.
window.VALP_NEWS = [
  { id: 'snowman', day: '2026-12-21', emoji: '⛄', big: true,
    title: { en: 'Build snowmen together', ko: '다 같이 눈사람 만들기', vi: 'Cùng làm người tuyết' },
    body: { en: 'Snow on the west meadow (below the Lumber Yard)! Roll snowballs, stack 3 into a snowman. Friends rolling next to you = much faster. Your names stay on it until 00:00 UTC.',
            ko: '서쪽 풀밭(목재소 아래)에 눈이 쌓였어요! 눈덩이를 굴려서 3개를 쌓으면 눈사람 완성. 친구랑 같이 굴리면 훨씬 빨라요. 만든 사람 이름이 오전 9시(한국)까지 남아요.',
            vi: 'Tuyết ở bãi cỏ phía tây (dưới Xưởng gỗ)! Lăn cầu tuyết, chồng 3 quả thành người tuyết. Bạn bè lăn cạnh bạn = nhanh hơn nhiều. Tên bạn ở lại tới 00:00 UTC.' },
    spot: 'snowman_2' },
  { id: 'recap', day: '2026-12-21', emoji: '🏆', big: true,
    title: { en: 'Weekly town recap', ko: '주간 마을 소식', vi: 'Bản tin tuần của thị trấn' },
    body: { en: "Every Monday: the champion of each game, the stamp king, new residents, the tree and the world boss. Save it as a picture for Discord! Blue board on City Hall Plaza.",
            ko: '매주 월요일: 게임별 챔피언, 출석왕, 새 주민, 트리와 월드보스 소식. 그림으로 저장해서 디스코드에 올려요! 시청 광장 파란 게시판.',
            vi: 'Mỗi thứ Hai: nhà vô địch từng trò, vua điểm danh, cư dân mới, cây thông và trùm. Lưu thành ảnh để đăng Discord! Bảng xanh ở Quảng trường.' },
    page: 'recap.html' },
  { id: 'platform6', day: '2026-12-21', emoji: '🏔️', big: true,
    title: { en: "Big Hop: 3 new worlds", ko: '프럭키 대모험: 새 세계 3개', vi: 'Cú nhảy lớn: 3 thế giới mới' },
    body: { en: 'Snowy mountain, under the sea (you swim!) and the top of VALP Tower. Every stage now hides a ⭐ star behind a secret wall.',
            ko: '눈 덮인 산, 바닷속(헤엄쳐요!), VALP 타워 꼭대기가 열렸어요. 모든 스테이지 비밀 벽 뒤에 ⭐ 별이 숨어 있어요.',
            vi: 'Núi tuyết, đáy biển (bạn bơi!) và đỉnh Tháp VALP. Mỗi màn giờ giấu một ⭐ ngôi sao sau bức tường bí mật.' },
    page: 'platform.html' },
  { id: 'defense_week', day: '2026-12-21', emoji: '🛡️',
    title: { en: 'VALP Defense: 3 new maps + weekly challenge', ko: '발프 디펜스: 새 맵 3개 + 주간 도전', vi: 'Phòng thủ VALP: 3 bản đồ mới + thử thách tuần' },
    body: { en: 'Sunny Beach, Pumpkin Forest and Lava Mountain, ♾️ endless mode on every map, and one 🏆 weekly map with a ranking.',
            ko: '햇살 해변, 호박 숲, 용암 산 추가! 모든 맵에 ♾️ 무한 모드, 그리고 순위가 있는 🏆 주간 도전 맵.',
            vi: 'Bãi Biển Nắng, Rừng Bí Ngô, Núi Dung Nham, chế độ ♾️ vô tận cho mọi bản đồ và 🏆 bản đồ tuần có xếp hạng.' },
    page: 'defense.html' },
  { id: 'npc_stories', day: '2026-12-21', emoji: '📖',
    title: { en: 'Townsfolk stories', ko: '주민 이야기', vi: 'Chuyện của dân làng' },
    body: { en: 'Pip, Mina, Gus and Bori each tell a 7-day story, one chapter a day (look for 📖). Hear the end for a wardrobe hat!',
            ko: '피피, 미나, 거스, 보리가 하루에 한 편씩 7일 이야기를 들려줘요 (머리 위 📖). 끝까지 들으면 옷장 모자를 받아요!',
            vi: 'Pip, Mina, Gus và Bori kể chuyện 7 ngày, mỗi ngày một chương (tìm 📖). Nghe hết để nhận mũ cho tủ đồ!' } },
  { id: 'news_board', day: '2026-12-20', emoji: '📰',
    title: { en: "What's new board", ko: '새 소식 게시판', vi: 'Bảng tin mới' },
    body: { en: 'This board on City Hall Plaza lists every new thing in town. Come back any time to reread it.',
            ko: '시청 광장의 이 게시판에서 마을의 새 기능을 모두 볼 수 있어요. 언제든 다시 와서 읽어 보세요.',
            vi: 'Bảng này ở Quảng trường Tòa thị chính ghi mọi thứ mới trong thị trấn. Ghé lại đọc bất cứ lúc nào.' },
    spot: 'city_hall_plaza' },
  { id: 'cards', day: '2026-12-20', emoji: '🎴', big: true,
    title: { en: 'VALP Card Clash', ko: 'VALP 카드 배틀', vi: 'Đấu thẻ VALP' },
    body: { en: 'Build a deck of town characters and battle the CPU or a friend online.',
            ko: '마을 캐릭터 카드로 덱을 만들어 컴퓨터나 친구와 온라인으로 대결해요.',
            vi: 'Xếp bộ thẻ nhân vật thị trấn rồi đấu với máy hoặc bạn bè online.' },
    page: 'cards.html' },
  { id: 'escape', day: '2026-12-20', emoji: '🗝️', big: true,
    title: { en: 'Escape Room (2 players)', ko: '방탈출 (2인)', vi: 'Phòng thoát hiểm (2 người)' },
    body: { en: 'Each player sees different clues. Talk to each other to open all the locks.',
            ko: '두 사람이 서로 다른 단서를 봐요. 대화하면서 자물쇠를 모두 열어요.',
            vi: 'Mỗi người thấy manh mối khác nhau. Trò chuyện để mở hết các ổ khóa.' },
    page: 'escape.html' },
  { id: 'run', day: '2026-12-20', emoji: '🏃', big: true,
    title: { en: 'VALP Dash', ko: 'VALP 대시', vi: 'VALP Dash' },
    body: { en: 'Run down 3 lanes, jump and slide past obstacles, and collect coins.',
            ko: '3줄 길을 달리며 장애물을 점프하고 미끄러져 피하고 코인을 모아요.',
            vi: 'Chạy trên 3 làn, nhảy và trượt qua chướng ngại, nhặt xu.' },
    page: 'run.html' },
  { id: 'platform', day: '2026-12-20', emoji: '🐸',
    title: { en: "Fruckee's Big Hop", ko: '프럭키의 대모험', vi: 'Cú nhảy lớn của Fruckee' },
    body: { en: '9 side-scrolling stages and a Frank boss. Use your tongue to swing!',
            ko: '옆으로 가는 9개 스테이지와 프랭크 보스. 혀로 매달려 날아가요!',
            vi: '9 màn đi ngang và trùm Frank. Dùng lưỡi để đu qua!' },
    page: 'platform.html' },
  { id: 'pet', day: '2026-12-20', emoji: '🐾',
    title: { en: 'Town pets', ko: '마을 펫', vi: 'Thú cưng' },
    body: { en: 'Pick a pet that follows you around town. Find it in the ☰ menu.',
            ko: '마을에서 나를 따라다니는 펫을 골라요. ☰ 메뉴에 있어요.',
            vi: 'Chọn một thú cưng đi theo bạn khắp thị trấn. Có trong menu ☰.' },
    menu: true },
  { id: 'quests', day: '2026-12-20', emoji: '🎯',
    title: { en: 'Daily quests', ko: '오늘의 퀘스트', vi: 'Nhiệm vụ hằng ngày' },
    body: { en: 'Small goals every day in the 📋 Today list. Finish them to earn ⭐ stars.',
            ko: '📋 오늘 할 일 목록에 매일 작은 목표가 생겨요. 끝내면 ⭐ 별을 받아요.',
            vi: 'Mục tiêu nhỏ mỗi ngày trong danh sách 📋 Hôm nay. Hoàn thành để nhận ⭐.' } },
  { id: 'wear', day: '2026-12-20', emoji: '👒',
    title: { en: 'Hats and accessories', ko: '모자와 액세서리', vi: 'Mũ và phụ kiện' },
    body: { en: '13 things to wear in town. Unlock them by playing. Find 👒 in the ☰ menu.',
            ko: '마을에서 쓸 수 있는 13가지 꾸미기 아이템. 게임을 하면 열려요. ☰ 메뉴의 👒.',
            vi: '13 món đồ đội trong thị trấn, mở khóa bằng cách chơi. Tìm 👒 trong menu ☰.' },
    menu: true },
  { id: 'town_photo', day: '2026-12-20', emoji: '📸',
    title: { en: 'Photo mode + profile cards', ko: '사진 모드 + 프로필 카드', vi: 'Chế độ chụp ảnh + thẻ hồ sơ' },
    body: { en: 'Take town photos with 📸 in the ☰ menu. Tap any character to see their profile card.',
            ko: '☰ 메뉴의 📸로 마을 사진을 찍어요. 캐릭터를 누르면 프로필 카드가 보여요.',
            vi: 'Chụp ảnh thị trấn bằng 📸 trong menu ☰. Chạm vào nhân vật để xem thẻ hồ sơ.' },
    menu: true },
  { id: 'arcade_more', day: '2026-12-20', emoji: '🕹️',
    title: { en: 'More arcade games', ko: '오락실 새 게임', vi: 'Thêm trò ở khu trò chơi' },
    body: { en: 'Kart, Defense, Snow Slope, Boom Berry Maze, VALP Diner and more are waiting in the Arcade.',
            ko: '카트, 디펜스, 스키, 폭탄 미로, 발프 식당 등 새 게임이 오락실에 있어요.',
            vi: 'Kart, Phòng thủ, Trượt tuyết, Mê cung bom, Quán VALP và nhiều nữa ở khu trò chơi.' },
    page: 'arcade.html' },
  { id: 'vietnamese', day: '2026-12-20', emoji: '🌐',
    title: { en: 'Tiếng Việt', ko: '베트남어 지원', vi: 'Có Tiếng Việt' },
    body: { en: 'The town now speaks Vietnamese too. Change the language with 🌐 in the ☰ menu.',
            ko: '이제 마을이 베트남어도 지원해요. ☰ 메뉴의 🌐에서 언어를 바꿔요.',
            vi: 'Thị trấn đã có Tiếng Việt. Đổi ngôn ngữ bằng 🌐 trong menu ☰.' },
    menu: true }
];
