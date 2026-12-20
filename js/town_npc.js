// VALP Town - town NPCs (마을 주민 NPC).
//
//   Four townsfolk walk around town on their own routes: Pip the mail carrier, Mina the flower seller,
//   Gus the fisher and Bori the baker. They use the guest sprites, recoloured here so they never look like a guest.
//   - Every day (the viewer's own date) each one has 2 new lines out of their list, plus a town tip of the day
//     and special lines on Christmas / New Year / weekends. Texts are en / ko / vi.
//   - Each one also has one small errand a day: fetch something from a place in town, or take something to another
//     NPC. A ❗ over their head means they have one. Progress is kept on this device only (localStorage valp_npc).
//   - At night (22:00-06:00 local) they sleep at their first stop. Walk up to one and press E (or the hand button).
//   No server, no network messages: everybody sees their own copy of the NPCs.
//
//   town.js calls: init(opts), update(p), spotName(s), interact(s), draw(list), drawScreen(toS), minimap(ctx, mx, my, s).
//   - A 7-chapter story per NPC, one chapter a day when you talk to them (📖 over their head when one waits).
//     After chapter 7 they give a wardrobe item (js/town_wear.js). Texts + "right now" lines: js/town_npc_story.js.
//   Test: town.html?hour=23 (night), VALPNpc._debug() (state), VALPNpc._debug('2026-12-25') (that day's errands).
window.VALPNpc = (() => {
  const L = v => VALPLang.pick(v);
  const J = t => (window.VALPJosa ? VALPJosa(t) : t);   // 을(를) -> 을 or 를 (js/ko_josa.js)
  const fill = (s, v) => J(s.replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m)));
  const TX = {
    sleepy:   { en: '💤 Zzz… see you in the morning!', ko: '💤 쿨쿨… 아침에 만나요!', vi: '💤 Khò khò… sáng mai gặp nhé!' },
    comeHere: { en: '👋 Come closer to talk!', ko: '👋 가까이 와서 말 걸어줘요!', vi: '👋 Lại gần để nói chuyện nhé!' },
    helped:   { en: '💛 You have helped the townsfolk {n} times.', ko: '💛 지금까지 주민을 {n}번 도와줬어요.', vi: '💛 Bạn đã giúp dân làng {n} lần.' },
    fetchAsk: { en: 'Could you get {item} from {place} and bring it to me?', ko: '{place}에 가서 {item}을(를) 가져다줄 수 있어요?', vi: 'Bạn lấy giúp {item} ở {place} rồi mang về cho mình nhé?' },
    giveAsk:  { en: 'Could you take this {item} to {who}? They walk around town, look on the map!', ko: '이 {item}을(를) {who}에게 전해줄 수 있어요? 마을을 돌아다니니까 지도를 보세요!', vi: 'Bạn mang {item} này tới {who} giúp mình nhé? Họ hay đi quanh thị trấn, xem bản đồ nhé!' },
    accept:   { en: '👍 Sure!', ko: '👍 좋아요!', vi: '👍 Được thôi!' },
    later:    { en: 'Maybe later', ko: '다음에요', vi: 'Để sau nhé' },
    busy:     { en: 'You are already helping {who}. Finish that first!', ko: '지금은 {who}의 심부름 중이에요. 그것부터 끝내 주세요!', vi: 'Bạn đang giúp {who} rồi. Làm xong việc đó trước nhé!' },
    going:    { en: 'Errand: get {item} at {place}, then come back to {who}.', ko: '심부름: {place}에서 {item} 가져오기 → {who}에게 돌아가기', vi: 'Việc vặt: lấy {item} ở {place}, rồi quay về với {who}.' },
    goingGive:{ en: 'Errand: give the {item} to {who}.', ko: '심부름: {who}에게 {item} 전해주기', vi: 'Việc vặt: đưa {item} cho {who}.' },
    backTo:   { en: 'Errand: bring the {item} back to {who}.', ko: '심부름: {item}을(를) {who}에게 가져다주기', vi: 'Việc vặt: mang {item} về cho {who}.' },
    got:      { en: 'Got {item}! Bring it to {who}.', ko: '{item} 획득! {who}에게 가져다주세요.', vi: 'Đã lấy {item}! Mang tới cho {who}.' },
    handOver: { en: '🎁 Give the {item}', ko: '🎁 {item} 건네주기', vi: '🎁 Đưa {item}' },
    doneToday:{ en: 'Thanks again for today! See you tomorrow.', ko: '오늘 도와줘서 고마워요! 내일 또 봐요.', vi: 'Cảm ơn bạn hôm nay nhé! Hẹn mai gặp lại.' },
    sleeping: { en: 'Zzz... (sleeping. Come back in the morning!)', ko: '쿨쿨... (자고 있어요. 아침에 다시 와요!)', vi: 'Khò khò... (đang ngủ. Sáng mai quay lại nhé!)' },
    tipHead:  { en: '💡 Town tip of the day', ko: '💡 오늘의 마을 팁', vi: '💡 Mẹo hôm nay' },
    allDone:  { en: '🌟 You helped all 4 townsfolk today! What a great neighbour!', ko: '🌟 오늘 주민 4명을 모두 도와줬어요! 최고의 이웃이에요!', vi: '🌟 Hôm nay bạn đã giúp cả 4 người! Hàng xóm tuyệt vời!' },
    cancel:   { en: 'Give up this errand', ko: '심부름 그만두기', vi: 'Bỏ việc này' },
    gotGift:  { en: '{item}? From {who}? Thank you so much! I will tell {who} you helped.', ko: '{who}가 보낸 {item}? 정말 고마워요! {who}에게 도와줬다고 전할게요.', vi: '{item} của {who} à? Cảm ơn nhiều nha! Mình sẽ kể với {who} là bạn đã giúp.' },
    friend:   { en: 'Friendship with {who}: {hearts}', ko: '{who}와(과)의 우정: {hearts}', vi: 'Tình bạn với {who}: {hearts}' },
    // 7-day stories (texts in js/town_npc_story.js)
    chapter:  { en: '📖 {title} · chapter {n}/7', ko: '📖 {title} · {n}/7화', vi: '📖 {title} · chương {n}/7' },
    nextDay:  { en: 'To be continued... come back tomorrow for chapter {n}!', ko: '다음 이야기는 내일! {n}화에서 만나요.', vi: 'Còn tiếp... mai quay lại nghe chương {n} nhé!' },
    storyDone:{ en: '📖 {title} ✓ The end. Thanks for listening!', ko: '📖 {title} ✓ 끝까지 들어 줘서 고마워요!', vi: '📖 {title} ✓ Hết truyện. Cảm ơn bạn đã nghe!' },
    gift:     { en: '🎁 {who} gave you {item}! Wear it from 👒 Wardrobe.', ko: '🎁 {who}의 선물: {item}! 👒 옷장에서 써 보세요.', vi: '🎁 {who} tặng bạn {item}! Đội thử trong 👒 Tủ đồ nhé.' },
    storyHint:{ en: '📖 I have a story to tell you! Come talk to me.', ko: '📖 들려줄 이야기가 있어요! 말 걸어 줘요.', vi: '📖 Mình có chuyện muốn kể! Lại nói chuyện nhé.' }
  };

  // ---------- the four NPCs ----------
  //   base: sprite sheet to recolour (hue shift in degrees for coloured clothes; skin and brown hair stay)
  //   stops: tiles they walk between (the first one is where they sleep). places: where their fetch errands go.
  const NPCS = [
    { id: 'pip', emoji: '📮', base: 'guest_boy', hue: 220, color: '#ff9d7a',
      name: { en: 'Pip the mail carrier', ko: '집배원 피피', vi: 'Pip đưa thư' }, short: { en: 'Pip', ko: '피피', vi: 'Pip' },
      stops: [[56, 38.6], [46, 54], [19, 71], [30, 70], [55.5, 62], [24, 35]],
      fetch: [['📦', { en: 'a parcel', ko: '소포', vi: 'một bưu kiện' }, 'warehouse'], ['📻', { en: 'a radio message', ko: '무전 메시지', vi: 'một tin nhắn radio' }, 'radio_station'],
              ['📚', { en: 'a returned book', ko: '반납할 책', vi: 'một cuốn sách trả' }, 'library']],
      give:  [['💌', { en: 'letter', ko: '편지', vi: 'lá thư' }]],
      lines: [
        { en: 'Mail time! Has anyone seen my stamp?', ko: '우편 왔어요! 혹시 내 우표 본 사람?', vi: 'Thư tới rồi! Có ai thấy con tem của mình không?' },
        { en: 'I walk around the whole town every day. My shoes are tired!', ko: '매일 마을 한 바퀴를 돌아요. 신발이 지쳤어요!', vi: 'Ngày nào mình cũng đi khắp thị trấn. Đôi giày mệt lắm rồi!' },
        { en: 'The feedback box by Fruckee\'s pond is my favourite mailbox.', ko: '프러키 연못 옆 의견함이 제일 좋아하는 우체통이에요.', vi: 'Hộp góp ý cạnh ao của Fruckee là hộp thư mình thích nhất.' },
        { en: 'Rain or snow, the mail always arrives!', ko: '비가 오나 눈이 오나 편지는 꼭 도착해요!', vi: 'Mưa hay tuyết, thư vẫn luôn tới nơi!' },
        { en: 'Psst, I once delivered a letter to a frog. It said "ribbit".', ko: '쉿, 개구리한테 편지를 배달한 적 있어요. "개굴"이라고 써 있었죠.', vi: 'Suỵt, mình từng đưa thư cho một con ếch. Trong thư ghi "ộp".' },
        { en: 'Writing a letter to a friend makes two people happy.', ko: '친구에게 편지를 쓰면 두 사람이 행복해져요.', vi: 'Viết thư cho bạn bè làm hai người vui.' },
        { en: 'My bag is heavy today. So many cards!', ko: '오늘은 가방이 무거워요. 카드가 엄청 많아요!', vi: 'Hôm nay túi nặng quá. Nhiều thiệp ghê!' },
        { en: 'Do you know which house is yours? I know all of them!', ko: '네 집이 어디인지 알아요? 난 다 알아요!', vi: 'Bạn biết nhà mình ở đâu không? Mình biết hết đó!' }
      ],
      thanks: { en: 'Delivered! You are a real mail carrier now. 📮', ko: '배달 완료! 이제 진짜 집배원이네요. 📮', vi: 'Giao xong! Giờ bạn là người đưa thư thật rồi. 📮' } },
    { id: 'mina', emoji: '🌷', base: 'guest_girl', hue: 150, color: '#e9a3ff',
      name: { en: 'Mina the flower seller', ko: '꽃집 미나', vi: 'Mina bán hoa' }, short: { en: 'Mina', ko: '미나', vi: 'Mina' },
      stops: [[8, 24], [16.5, 26.5], [6, 36], [50, 48], [40, 46]],
      fetch: [['💧', { en: 'fountain water', ko: '분수 물', vi: 'nước đài phun' }, 'fountain'], ['🌱', { en: 'flower seeds', ko: '꽃씨', vi: 'hạt giống hoa' }, 'research_lab'],
              ['🪵', { en: 'a little wooden box', ko: '작은 나무 상자', vi: 'một hộp gỗ nhỏ' }, 'lumber_yard']],
      give:  [['💐', { en: 'bouquet', ko: '꽃다발', vi: 'bó hoa' }]],
      lines: [
        { en: 'Flowers make every day a little brighter!', ko: '꽃이 있으면 하루가 조금 더 밝아져요!', vi: 'Hoa làm mỗi ngày tươi sáng hơn một chút!' },
        { en: 'Did you water your pot today? 🌱', ko: '오늘 화분에 물 줬어요? 🌱', vi: 'Hôm nay bạn tưới chậu cây chưa? 🌱' },
        { en: 'Red, yellow, pink... which flower do you like?', ko: '빨강, 노랑, 분홍... 어떤 꽃이 좋아요?', vi: 'Đỏ, vàng, hồng... bạn thích hoa nào?' },
        { en: 'The fountain water is the best for my tulips.', ko: '튤립에는 분수 물이 최고예요.', vi: 'Nước đài phun là tốt nhất cho hoa tulip của mình.' },
        { en: 'A bee said hello to me this morning. Bzz!', ko: '오늘 아침에 벌이 인사했어요. 붕붕!', vi: 'Sáng nay có một chú ong chào mình. Vo ve!' },
        { en: 'Smile! Flowers can tell when you are happy.', ko: '웃어 봐요! 꽃도 기분을 알아요.', vi: 'Cười lên nào! Hoa biết khi bạn vui đó.' },
        { en: 'I am planting a secret garden. Shh!', ko: '비밀 정원을 만들고 있어요. 쉿!', vi: 'Mình đang trồng một khu vườn bí mật. Suỵt!' },
        { en: 'Even in winter, some flowers bloom. Like you!', ko: '겨울에도 피는 꽃이 있어요. 당신처럼요!', vi: 'Mùa đông vẫn có hoa nở. Giống như bạn vậy!' }
      ],
      thanks: { en: 'Thank you! My flowers will grow so big! 🌷', ko: '고마워요! 꽃들이 쑥쑥 자랄 거예요! 🌷', vi: 'Cảm ơn nhé! Hoa của mình sẽ lớn thật to! 🌷' } },
    { id: 'gus', emoji: '🎣', base: 'guest_boy', hue: 60, color: '#ffd36b',
      name: { en: 'Gus the fisher', ko: '낚시꾼 거스', vi: 'Gus câu cá' }, short: { en: 'Gus', ko: '거스', vi: 'Gus' },
      stops: [[86, 67], [72, 64], [50, 78], [39, 89], [62, 86]],
      fetch: [['🪢', { en: 'a new fishing line', ko: '새 낚싯줄', vi: 'một dây câu mới' }, 'warehouse'], ['🔧', { en: 'a wrench for my boat', ko: '배 고칠 렌치', vi: 'một cờ lê sửa thuyền' }, 'garage'],
              ['🧭', { en: 'a compass', ko: '나침반', vi: 'một la bàn' }, 'exploration_camp']],
      give:  [['🐟', { en: 'fresh fish', ko: '싱싱한 생선', vi: 'cá tươi' }]],
      lines: [
        { en: 'The fish are hungry today. I can feel it!', ko: '오늘은 물고기들이 배고픈 것 같아요. 느낌이 와요!', vi: 'Hôm nay cá đói lắm. Mình cảm nhận được!' },
        { en: 'Patience is the best bait.', ko: '최고의 미끼는 참을성이에요.', vi: 'Kiên nhẫn là mồi câu tốt nhất.' },
        { en: 'I once caught a boot. A very nice boot.', ko: '장화를 낚은 적이 있어요. 아주 좋은 장화였죠.', vi: 'Có lần mình câu được một chiếc ủng. Ủng xịn lắm.' },
        { en: 'Have you tried the fishing spot by the sea? Go east!', ko: '바닷가 낚시터 가 봤어요? 동쪽으로 가요!', vi: 'Bạn thử chỗ câu cá bên biển chưa? Đi về phía đông!' },
        { en: 'Shh... you will scare the fish. Just kidding!', ko: '쉿... 물고기 도망가요. 농담이에요!', vi: 'Suỵt... cá chạy mất. Đùa thôi!' },
        { en: 'The golden koi is real. I saw it. Probably.', ko: '황금 비단잉어는 진짜 있어요. 봤어요. 아마도요.', vi: 'Cá chép vàng có thật đó. Mình thấy rồi. Chắc vậy.' },
        { en: 'The sea sounds like a big friendly giant snoring.', ko: '바다 소리는 착한 거인이 코 고는 소리 같아요.', vi: 'Tiếng biển nghe như người khổng lồ hiền lành đang ngáy.' },
        { en: 'Cold days are good days for fish soup!', ko: '추운 날엔 생선 수프가 최고예요!', vi: 'Ngày lạnh là ngày tuyệt để ăn súp cá!' }
      ],
      thanks: { en: 'Great catch! You are a real fisher\'s friend. 🎣', ko: '대어 낚았네요! 진정한 낚시꾼의 친구예요. 🎣', vi: 'Tuyệt quá! Bạn đúng là bạn của dân câu cá. 🎣' } },
    { id: 'bori', emoji: '🍞', base: 'guest_girl', hue: 40, color: '#9ff0c8',
      name: { en: 'Bori the baker', ko: '빵집 보리', vi: 'Bori làm bánh' }, short: { en: 'Bori', ko: '보리', vi: 'Bori' },
      stops: [[33.5, 35], [24, 35], [44, 41], [46, 58], [33.5, 45]],
      fetch: [['🥚', { en: 'eggs', ko: '달걀', vi: 'trứng' }, 'hunter_s_cabin'], ['🌾', { en: 'a bag of flour', ko: '밀가루 한 포대', vi: 'một bao bột mì' }, 'warehouse'],
              ['🔥', { en: 'firewood', ko: '장작', vi: 'củi' }, 'lumber_yard'], ['🍯', { en: 'honey', ko: '꿀', vi: 'mật ong' }, 'black_market']],
      give:  [['🍞', { en: 'warm bread', ko: '따끈한 빵', vi: 'bánh mì nóng' }], ['🧁', { en: 'cupcake', ko: '컵케이크', vi: 'bánh cupcake' }]],
      lines: [
        { en: 'Fresh bread! Still warm from the oven!', ko: '갓 구운 빵이에요! 아직 따끈해요!', vi: 'Bánh mì mới ra lò! Vẫn còn nóng!' },
        { en: 'Today I am trying a frog-shaped cookie. 🐸', ko: '오늘은 개구리 모양 쿠키에 도전해요. 🐸', vi: 'Hôm nay mình thử làm bánh quy hình con ếch. 🐸' },
        { en: 'The secret ingredient is always love. And butter.', ko: '비법 재료는 언제나 사랑이에요. 그리고 버터.', vi: 'Nguyên liệu bí mật luôn là tình yêu. Và bơ.' },
        { en: 'Hungry? Everything tastes better with friends.', ko: '배고파요? 친구랑 먹으면 뭐든 더 맛있어요.', vi: 'Đói không? Ăn cùng bạn bè thì cái gì cũng ngon hơn.' },
        { en: 'Oops, I put sugar in the salt jar again.', ko: '앗, 또 소금통에 설탕을 넣었어요.', vi: 'Ối, mình lại bỏ đường vào hũ muối rồi.' },
        { en: 'Have you played the diner game? I give it five stars!', ko: '식당 게임 해 봤어요? 별 다섯 개 줄래요!', vi: 'Bạn chơi trò nhà hàng chưa? Mình chấm năm sao!' },
        { en: 'Flour on my nose again... it is a baker thing.', ko: '코에 또 밀가루가... 제빵사는 원래 그래요.', vi: 'Lại dính bột lên mũi... dân làm bánh là vậy.' },
        { en: 'Cake for breakfast is okay on special days. Right?', ko: '특별한 날엔 아침에 케이크 먹어도 되죠?', vi: 'Ngày đặc biệt ăn bánh kem bữa sáng cũng được. Đúng không?' }
      ],
      thanks: { en: 'Yay! Now I can bake. Here, smell this! 🍞', ko: '야호! 이제 빵을 구울 수 있어요. 냄새 맡아 봐요! 🍞', vi: 'Yay! Giờ mình nướng bánh được rồi. Ngửi thử đi! 🍞' } }
  ];
  // special days (month-day of the viewer's date): everybody says this as one of their lines
  const SPECIAL = {
    '12-24': { en: 'It is Christmas Eve! Did you hang an ornament on the tree? 🎄', ko: '크리스마스 이브예요! 트리에 장식 달았어요? 🎄', vi: 'Đêm Giáng sinh rồi! Bạn treo đồ trang trí lên cây chưa? 🎄' },
    '12-25': { en: 'Merry Christmas! 🎅 Hope you get a nice present!', ko: '메리 크리스마스! 🎅 좋은 선물 받길 바라요!', vi: 'Giáng sinh vui vẻ! 🎅 Mong bạn nhận được quà đẹp!' },
    '12-31': { en: 'Last day of the year! What was your best moment? ✨', ko: '올해 마지막 날이에요! 제일 좋았던 순간은 뭐예요? ✨', vi: 'Ngày cuối năm rồi! Khoảnh khắc đẹp nhất của bạn là gì? ✨' },
    '01-01': { en: 'Happy New Year! Let us have a great year together! 🎉', ko: '새해 복 많이 받아요! 올해도 같이 재밌게 지내요! 🎉', vi: 'Chúc mừng năm mới! Cùng nhau có một năm tuyệt vời nhé! 🎉' },
    '02-14': { en: 'Happy Valentine\'s Day! 💝', ko: '해피 발렌타인데이! 💝', vi: 'Chúc mừng ngày Valentine! 💝' }
  };
  const WEEKEND = { en: 'It is the weekend! Time to play with friends!', ko: '주말이에요! 친구들이랑 놀 시간이에요!', vi: 'Cuối tuần rồi! Đi chơi với bạn bè thôi!' };
  const MORNING = { en: 'Good morning! ☀️', ko: '좋은 아침이에요! ☀️', vi: 'Chào buổi sáng! ☀️' };
  const EVENING = { en: 'It is getting dark. Don\'t stay out too late!', ko: '어두워지고 있어요. 너무 늦게까지 돌아다니면 안 돼요!', vi: 'Trời sắp tối rồi. Đừng ở ngoài khuya quá nhé!' };
  // one tip a day for the whole town (same for every NPC that day)
  const TIPS = [
    { en: 'The arcade machine between the Tavern and the Kitchen has lots of games.', ko: '선술집과 주방 사이의 오락기에 게임이 잔뜩 있어요.', vi: 'Máy trò chơi giữa Quán rượu và Nhà bếp có rất nhiều trò.' },
    { en: 'Every Monday a new treasure hunt starts. The board is on City Hall Plaza.', ko: '매주 월요일에 새 보물찾기가 시작돼요. 게시판은 시청 광장에 있어요.', vi: 'Thứ Hai nào cũng có cuộc săn kho báu mới. Bảng ở Quảng trường Tòa thị chính.' },
    { en: 'Water the pot by your home every day and it will bloom.', ko: '집 앞 화분에 매일 물을 주면 꽃이 피어요.', vi: 'Tưới chậu cây trước nhà mỗi ngày thì nó sẽ nở hoa.' },
    { en: 'Hold Shift (or the RUN button) to run.', ko: 'Shift(또는 RUN 버튼)를 누르고 있으면 달려요.', vi: 'Giữ Shift (hoặc nút RUN) để chạy.' },
    { en: 'Fight Frank the zombie boss together at the Rally Plaza.', ko: '집결 광장에서 다 같이 좀비 보스 프랭크와 싸워요.', vi: 'Cùng nhau đánh trùm zombie Frank ở Quảng trường Tập hợp.' },
    { en: 'Have an idea for the town? Drop it in the feedback box!', ko: '마을 아이디어가 있나요? 의견함에 넣어 주세요!', vi: 'Có ý tưởng cho thị trấn? Bỏ vào hộp góp ý nhé!' },
    { en: 'The Fruckdoku pond is a puzzle. Can you solve today\'s?', ko: '프럭도쿠 연못은 퍼즐이에요. 오늘 문제 풀 수 있어요?', vi: 'Ao Fruckdoku là một câu đố. Bạn giải được câu hôm nay không?' },
    { en: 'Watch out for a strange Fruckee... it might be an imposter!', ko: '수상한 프러키를 조심하세요... 가짜일지도 몰라요!', vi: 'Cẩn thận với Fruckee lạ... có thể là đồ giả đó!' },
    { en: 'The Library has stories about our members.', ko: '도서관에는 우리 멤버들 이야기가 있어요.', vi: 'Thư viện có những câu chuyện về các thành viên.' },
    { en: 'Fishing derby every week: the biggest fish wins! New one each Monday.', ko: '매주 낚시 대회가 열려요. 제일 큰 물고기가 우승! 월요일마다 새로 시작해요.', vi: 'Tuần nào cũng có giải câu cá: cá to nhất thắng! Bắt đầu lại mỗi thứ Hai.' },
    { en: 'Use the emote button to wave at friends! 👋', ko: '이모트 버튼으로 친구에게 손 흔들어 봐요! 👋', vi: 'Dùng nút biểu cảm để vẫy tay chào bạn bè! 👋' }
  ];

  let o = null, ready = false;
  const T = () => o.T;
  const D = () => window.TOWN_DATA;
  const now = () => { try { return o.time(); } catch (e) { return 0; } };
  const F = 32, CYCLE = [1, 0, 2, 0], DIR = { down: 0, left: 1, right: 2, up: 3 };
  const people = [];                    // live NPC state
  const byId = id => people.find(n => n.def.id === id);
  const fx = [];

  // ---------- the day ----------
  const hourParam = (() => { const h = parseFloat(new URLSearchParams(location.search).get('hour')); return Number.isFinite(h) ? h : null; })();
  const hourNow = () => { if (hourParam != null) return hourParam; const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
  const asleep = () => { const h = hourNow(); return h >= 22 || h < 6; };
  const dayKey = d => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function rng(seed) {                  // mulberry32 on a string hash (same as town_hunt.js)
    let h = 1779033703;
    for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  let today = '';
  // today's 2 lines of an NPC (+ special day / weekend / time of day line)
  function todaysLines(def, day) {
    const r = rng('npc-lines-' + day + '-' + def.id), pool = def.lines.slice();
    const a = pool.splice(Math.floor(r() * pool.length), 1)[0], b = pool[Math.floor(r() * pool.length)];
    const out = [a, b];
    const md = day.slice(5), sp = SPECIAL[md];
    if (sp) out.unshift(sp);
    if (day === dayKey()) out.push(...nowLines(def, day));
    else if (!sp) { const wd = new Date(day + 'T12:00:00').getDay(); if (wd === 0 || wd === 6) out.push(WEEKEND); }
    return out;
  }
  // lines that react to right now: time of day, weather / season, weekday (js/town_npc_story.js NOW)
  const SNOWING = () => { try { return !!(window.VALPSky && VALPSky.snowing && VALPSky.snowing()); } catch (e) { return false; } };
  function nowKeys(day) {
    const h = hourNow(), m = new Date(day + 'T12:00:00').getMonth(), wd = new Date(day + 'T12:00:00').getDay(), k = [];
    if (h >= 6 && h < 10) k.push('morning'); else if (h >= 11.5 && h < 14) k.push('noon'); else if (h >= 18 && h < 22) k.push('evening');
    if (SNOWING()) k.push('snow'); else if (m === 10 || m === 11 || m <= 1) k.push('cold'); else if (m >= 5 && m <= 7) k.push('hot');
    if (wd === 1) k.push('mon'); else if (wd === 5) k.push('fri'); else if (wd === 0 || wd === 6) k.push('weekend');
    return k;
  }
  function nowLines(def, day) {
    const N = window.VALPNpcStory && VALPNpcStory.NOW[def.id];
    if (!N) { const wd = new Date(day + 'T12:00:00').getDay(); return wd === 0 || wd === 6 ? [WEEKEND] : []; }
    return nowKeys(day).map(k => N[k]).filter(Boolean);
  }
  const tipOf = day => TIPS[Math.floor(rng('npc-tip-' + day)() * TIPS.length)];
  // today's errand of an NPC: fetch (item at a place -> back to them) or give (their item -> another NPC)
  function errandOf(def, day) {
    const r = rng('npc-errand-' + day + '-' + def.id);
    if (r() < 0.5) {
      const f = def.fetch[Math.floor(r() * def.fetch.length)];
      return { npc: def.id, kind: 'fetch', emoji: f[0], item: f[1], place: f[2] };
    }
    const g = def.give[Math.floor(r() * def.give.length)], others = NPCS.filter(n => n.id !== def.id);
    return { npc: def.id, kind: 'give', emoji: g[0], item: g[1], to: others[Math.floor(r() * others.length)].id };
  }

  // ---------- saved progress (this device) ----------
  //   valp_npc = { d: day, done: [npc ids helped today], cur: { npc, got } | null, total, per: { npc: n } }
  //   valp_npc_helped = total helps (a plain number, for badge pages)
  const KEY = 'valp_npc';
  let save = { d: '', done: [], cur: null, total: 0, per: {} };
  function loadSave() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); save = { d: s.d || '', done: s.done || [], cur: s.cur || null, total: +s.total || 0, per: s.per || {} }; } catch (e) { /* ignore */ }
    rollDay();
  }
  function rollDay() {
    today = dayKey();
    if (save.d !== today) { save.d = today; save.done = []; save.cur = null; store(); }
  }
  function store() {
    try { localStorage.setItem(KEY, JSON.stringify(save)); localStorage.setItem('valp_npc_helped', String(save.total)); } catch (e) { /* ignore */ }
  }
  // ---------- 7-day stories: one chapter per day (viewer's own date), wardrobe item after chapter 7 ----------
  //   valp_npc_story = { npcId: { c: chapters heard (0-7), d: day of the last chapter } }
  const SKEY = 'valp_npc_story';
  let story = {};
  try { story = JSON.parse(localStorage.getItem(SKEY) || '{}') || {}; } catch (e) { story = {}; }
  const storyOf = id => window.VALPNpcStory && VALPNpcStory.STORY[id];
  const heard = id => Math.min(7, +((story[id] || {}).c) || 0);
  const storyWaiting = id => !!storyOf(id) && heard(id) < 7 && (story[id] || {}).d !== today;
  function storeStory() { try { localStorage.setItem(SKEY, JSON.stringify(story)); } catch (e) { /* ignore */ } }
  const wearItem = id => window.VALPWear && VALPWear.ITEMS && VALPWear.ITEMS.find(i => i[0] === id);
  // the story box for the talk panel; tells today's chapter (and marks it heard) when one is waiting
  function storyHtml(n) {
    const esc = o.esc, id = n.def.id, S = storyOf(id); if (!S) return '';
    const title = L(S.title);
    const box = inner => `<div style="background:#22304f;border:2px solid #6f8fd8;border-radius:8px;padding:8px 10px;margin-top:8px">${inner}</div>`;
    let gift = '';
    if (storyWaiting(id)) {
      const c = heard(id) + 1;
      story[id] = { c, d: today }; storeStory();
      if (c === 7) {                                   // the end: a wardrobe present
        const it = wearItem(S.item);
        if (window.VALPWear && VALPWear.give) VALPWear.give(S.item, false);
        if (it) gift = fill(L(TX.gift), { who: L(n.def.short), item: it[1] + ' ' + L(it[3]) });
        for (let i = 0; i < 14; i++) push(n.x + (Math.random() - 0.5) * 80, n.y - 30 - Math.random() * 40, ['📖', '✨', it ? it[1] : '🎁', '💛'][i % 4], '#fff');
      }
    }
    const c = heard(id);
    if (!c) return '';
    if (c >= 7 && story[id].d !== today) return `<p class="hint" style="margin-top:8px">${esc(fill(L(TX.storyDone), { title }))}</p>`;
    let inner = `<b>${esc(fill(L(TX.chapter), { title, n: c }))}</b><br>${esc(L(S.ch[c - 1]))}`;
    if (gift) inner += `<div style="background:#ffd166;color:#3a2a12;border-radius:6px;padding:6px 8px;margin-top:6px"><b>${esc(gift)}</b></div>`;
    else if (c < 7) inner += `<br><i style="opacity:.8">${esc(fill(L(TX.nextDay), { n: c + 1 }))}</i>`;
    return box(inner);
  }
  const curErrand = () => save.cur ? errandOf(defOf(save.cur.npc), today) : null;
  const defOf = id => NPCS.find(n => n.id === id);
  const hasErrand = id => !save.done.includes(id) && !(save.cur && save.cur.npc === id);

  // ---------- map helpers ----------
  const free = (tx, ty) => { const r = D().solid[ty]; return !!r && r[tx] === '0'; };
  function nearestFree(x, y) {           // nearest open tile centre to a point in tiles
    const bx = Math.floor(x), by = Math.floor(y);
    for (let rad = 0; rad < 6; rad++) for (let dy = -rad; dy <= rad; dy++) for (let dx = -rad; dx <= rad; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== rad) continue;
      if (free(bx + dx, by + dy)) return { tx: bx + dx, ty: by + dy };
    }
    return { tx: bx, ty: by };
  }
  // shortest tile path (4 directions) between two open tiles; [] if none
  function path(a, b) {
    const W = D().cols, H = D().rows, prev = new Int32Array(W * H).fill(-1), q = [a.ty * W + a.tx];
    prev[q[0]] = q[0];
    const goal = b.ty * W + b.tx;
    for (let i = 0; i < q.length && prev[goal] < 0; i++) {
      const c = q[i], cx = c % W, cy = (c - cx) / W;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy, n = ny * W + nx;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || prev[n] >= 0 || !free(nx, ny)) continue;
        prev[n] = c; q.push(n);
      }
    }
    if (prev[goal] < 0) return [];
    const out = [];
    for (let c = goal; c !== prev[c]; c = prev[c]) out.push({ x: (c % W + 0.5) * T(), y: (Math.floor(c / W) + 0.75) * T() });
    return out.reverse();
  }
  // where to pick up a fetch item: the place's door spot from the map data
  function placePoint(id) {
    const s = D().spots.find(x => x.id === id);
    const f = s ? nearestFree(s.x, s.y + 0.4) : { tx: 46, ty: 57 };
    return { x: (f.tx + 0.5) * T(), y: (f.ty + 0.75) * T() };
  }
  const placeName = id => {
    const n = window.TOWN_TEXT && TOWN_TEXT.names && TOWN_TEXT.names[id];
    return n ? L(n) : id.replace(/_/g, ' ');
  };

  // ---------- recoloured sprite sheets ----------
  function recolor(img, shift) {
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height), a = d.data;
    for (let i = 0; i < a.length; i += 4) {
      if (a[i + 3] < 10) continue;
      const r = a[i] / 255, gg = a[i + 1] / 255, b = a[i + 2] / 255, mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), dl = mx - mn;
      if (dl < 0.18 || mx < 0.2) continue;               // greys, black outline, white
      let h = mx === r ? ((gg - b) / dl) % 6 : mx === gg ? (b - r) / dl + 2 : (r - gg) / dl + 4;
      h = (h * 60 + 360) % 360;
      if (h >= 8 && h <= 48) continue;                    // skin and brown hair stay
      h = (h + shift) % 360;
      const s = dl / mx, v = mx, k = n => (n + h / 60) % 6, f = n => v - v * s * Math.max(0, Math.min(k(n), 4 - k(n), 1));
      a[i] = Math.round(f(5) * 255); a[i + 1] = Math.round(f(3) * 255); a[i + 2] = Math.round(f(1) * 255);
    }
    g.putImageData(d, 0, 0);
    return c;
  }
  function portrait(sheet) {             // the front frame, for the talk panel
    const c = document.createElement('canvas'); c.width = F; c.height = F;
    c.getContext('2d').drawImage(sheet, F, 0, F, F, 0, 0, F, F);
    return c.toDataURL();
  }

  // ---------- init ----------
  async function init(opts) {
    o = opts;
    if (!D() || !D().solid) return false;
    loadSave();
    const bases = {};
    for (const def of NPCS) {
      if (!(def.base in bases)) bases[def.base] = await o.loadImg('images/character/' + def.base + '_walk.png');
      const img = bases[def.base]; if (!img) continue;
      const sheet = recolor(img, def.hue);
      const stops = def.stops.map(([x, y]) => nearestFree(x, y));
      const st = stops[0];
      const n = {
        def, sheet, pic: portrait(sheet), stops, stop: 0,
        x: (st.tx + 0.5) * T(), y: (st.ty + 0.75) * T(), dir: DIR.down, anim: 0,
        route: [], wait: 1 + Math.random() * 4, hold: 0,
        lines: [], line: 0, bubble: '', bubbleUntil: 0, nextBubble: 3 + Math.random() * 6, zz: false
      };
      n.spot = { id: 'npc', npc: def.id, px: n.x, py: n.y, rad: 1.7 * T(), name: def.short.en };
      o.spots.push(n.spot);
      people.push(n);
    }
    // start somewhere along their route, so the town looks busy right away
    for (const n of people) { if (!asleep()) { n.stop = Math.floor(Math.random() * n.stops.length); const s = n.stops[n.stop]; n.x = (s.tx + 0.5) * T(); n.y = (s.ty + 0.75) * T(); } }
    ready = people.length > 0;
    return ready;
  }

  // ---------- update ----------
  let lastT = null;
  function update(p) {
    if (!ready) return;
    const t = now(), dt = lastT == null ? 0 : Math.min(0.1, Math.max(0, t - lastT)); lastT = t;
    if (dayKey() !== today) rollDay();
    const sleep = asleep(), speed = 105;
    for (const n of people) {
      const near = Math.hypot(n.x - p.x, n.y - p.y);
      n.zz = sleep;
      if (sleep) {                                  // walk home, then sleep
        if (!n.homeGo) { n.homeGo = true; n.route = path(cell(n), n.stops[0]); }
      } else n.homeGo = false;
      if (!sleep && near < 1.6 * T()) {              // stop and look at a player who comes close
        n.hold = 1.2; n.dir = Math.abs(p.x - n.x) > Math.abs(p.y - n.y) ? (p.x < n.x ? DIR.left : DIR.right) : (p.y < n.y ? DIR.up : DIR.down);
      }
      if (n.hold > 0) n.hold -= dt;
      else if (n.route.length) {
        const w = n.route[0], dx = w.x - n.x, dy = w.y - n.y, d = Math.hypot(dx, dy), step = speed * dt;
        if (d <= step) { n.x = w.x; n.y = w.y; n.route.shift(); if (!n.route.length) { n.wait = 3 + Math.random() * 6; n.dir = DIR.down; } }
        else { n.x += dx / d * step; n.y += dy / d * step; n.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? DIR.left : DIR.right) : (dy < 0 ? DIR.up : DIR.down); }
        n.anim += dt * 8;
      } else if (!sleep) {
        n.wait -= dt;
        if (n.wait <= 0) {                           // next stop on the route (sometimes skip one)
          n.stop = (n.stop + 1 + (Math.random() < 0.25 ? 1 : 0)) % n.stops.length;
          n.route = path(cell(n), n.stops[n.stop]);
          if (!n.route.length) n.wait = 4;
        }
      }
      n.spot.px = n.x; n.spot.py = n.y;
      // speech bubbles when you are around
      if (t >= n.nextBubble) {
        n.nextBubble = t + 8 + Math.random() * 8;
        if (near < 7 * T() && !sleep && !people.some(m => m !== n && m.bubbleUntil > t)) {   // one talker at a time
          const ls = todaysLines(n.def, today);
          n.bubble = storyWaiting(n.def.id) && !hasErrand(n.def.id) && n.line % 3 === 1 ? (n.line++, L(TX.storyHint)) : L(ls[n.line++ % ls.length]);
          n.bubbleUntil = t + 4;
        }
      }
    }
    // fetch errand: walk over the item
    const e = curErrand();
    if (e && e.kind === 'fetch' && !save.cur.got) {
      const pt = placePoint(e.place);
      if (Math.hypot(pt.x - p.x, pt.y - p.y) < 1.1 * T()) {
        save.cur.got = true; store();
        const who = L(defOf(e.npc).short);
        push(pt.x, pt.y - 40, e.emoji + ' ' + fill(L(TX.got), { item: L(e.item), who }), '#ffd166');
      }
    }
  }
  const cell = n => ({ tx: Math.floor(n.x / T()), ty: Math.floor((n.y - 4) / T()) });
  const push = (x, y, text, color) => fx.push({ x, y, text, color, born: now() });

  // ---------- talking ----------
  const spotName = s => {
    const n = byId(s.npc); if (!n) return s.name;
    return n.def.emoji + ' ' + L(n.def.short) + (n.zz ? ' 💤' : (hasErrand(n.def.id) ? ' ❗' : '') + (storyWaiting(n.def.id) ? ' 📖' : '')) + (window.VALPMystery && VALPMystery.hasClue(n.def.id) ? ' 🔍' : '');
  };
  function interact(s) {
    const n = byId(s.npc); if (!n) return;
    n.hold = 2;
    const pp = o.player();
    n.dir = Math.abs(pp.x - n.x) > Math.abs(pp.y - n.y) ? (pp.x < n.x ? DIR.left : DIR.right) : (pp.y < n.y ? DIR.up : DIR.down);
    openTalk(n);
  }
  function openTalk(n, extra) {
    const esc = o.esc, def = n.def, id = def.id, who = L(def.short);
    let html = `<div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">`
      + `<img src="${n.pic}" alt="" width="64" height="64" style="image-rendering:pixelated;background:#2a2f45;border-radius:8px;flex:none">`
      + `<div>`;
    if (extra) html += `<p style="margin:0 0 4px"><b>${esc(extra)}</b></p>`;
    if (n.zz) html += `<p style="margin:0">${esc(L(TX.sleeping))}</p></div></div>`;
    const mys = window.VALPMystery ? VALPMystery.npcHtml(id, n.zz) : '';   // 🕵️ daily mystery clue (js/town_mystery.js)
    if (n.zz) html += mys;
    else {
      const h = hourNow(), ls = todaysLines(def, today), nl = nowLines(def, today);
      const greet = nl.length ? '' : h < 10 ? L(MORNING) + ' ' : h >= 19 ? L(EVENING) + ' ' : '';
      const base = ls.filter(x => !nl.includes(x)), said = L(base[(n.line + base.length - 1) % base.length] || ls[0]);
      const nowSay = nl.length ? L(nl[(n.line + nl.length - 1) % nl.length]) : '';
      html += `<p style="margin:0">"${esc(greet + said)}"</p>` + (nowSay && nowSay !== said ? `<p style="margin:4px 0 0">"${esc(nowSay)}"</p>` : '') + `</div></div>`;
      html += mys;
      html += storyHtml(n);
      html += errandHtml(n);
      html += `<div style="background:#2a2f45;border-radius:8px;padding:8px 10px;margin-top:8px"><b>${esc(L(TX.tipHead))}</b><br>${esc(L(tipOf(today)))}</div>`;
    }
    const per = Math.min(5, save.per[id] || 0), hearts = '❤️'.repeat(per) + '🤍'.repeat(5 - per);
    html += `<p class="hint" style="margin-top:8px">${esc(fill(L(TX.friend), { who, hearts }))}<br>${esc(fill(L(TX.helped), { n: save.total }))}</p>`;
    o.openPanel(def.emoji + ' ' + L(def.name), html);
    const $ = i => document.getElementById(i);
    if ($('npcYes')) $('npcYes').onclick = () => { save.cur = { npc: id, got: false }; store(); openTalk(n); };
    if ($('npcGive')) $('npcGive').onclick = () => finish(n);
    if ($('npcLater')) $('npcLater').onclick = () => { const c = $('panelClose'); if (c) c.click(); };
    if ($('npcDrop')) $('npcDrop').onclick = () => { save.cur = null; store(); openTalk(n); };
  }
  function errandHtml(n) {
    const esc = o.esc, id = n.def.id, cur = curErrand();
    const box = inner => `<div style="background:#f3e2b8;color:#3a2a12;border:3px solid #8a5a2b;border-radius:8px;padding:8px 10px;margin-top:8px">${inner}</div>`;
    // they are the one waiting for what I carry
    if (cur && ((cur.kind === 'fetch' && cur.npc === id && save.cur.got) || (cur.kind === 'give' && cur.to === id))) {
      return box(`<div style="margin-bottom:6px">${esc(cur.emoji)} ${esc(L(cur.item))}</div><button class="btn gold wide" type="button" id="npcGive">${esc(fill(L(TX.handOver), { item: cur.emoji + ' ' + L(cur.item) }))}</button>`);
    }
    if (cur && cur.npc === id) {                      // my errand for them is still going
      const txt = cur.kind === 'fetch' ? fill(L(TX.going), { item: L(cur.item), place: placeName(cur.place), who: L(n.def.short) })
        : fill(L(TX.goingGive), { item: L(cur.item), who: L(defOf(cur.to).short) });
      return box(`📜 ${esc(txt)}<br><button class="btn small ghost" type="button" id="npcDrop" style="margin-top:6px">${esc(L(TX.cancel))}</button>`);
    }
    if (save.done.includes(id)) return `<p style="margin-top:8px">${esc(L(TX.doneToday))}</p>`;
    const e = errandOf(n.def, today);
    const ask = e.kind === 'fetch' ? fill(L(TX.fetchAsk), { item: e.emoji + ' ' + L(e.item), place: placeName(e.place) })
      : fill(L(TX.giveAsk), { item: e.emoji + ' ' + L(e.item), who: defOf(e.to).emoji + ' ' + L(defOf(e.to).short) });
    if (cur) return box(`❗ ${esc(ask)}<br><i>${esc(fill(L(TX.busy), { who: L(defOf(cur.npc).short) }))}</i>`);
    return box(`❗ ${esc(ask)}<div style="display:flex;gap:6px;margin-top:6px"><button class="btn gold" style="flex:1" type="button" id="npcYes">${esc(L(TX.accept))}</button>`
      + `<button class="btn ghost" type="button" id="npcLater">${esc(L(TX.later))}</button></div>`);
  }
  function finish(n) {
    const cur = curErrand(); if (!cur) return;
    const asker = defOf(cur.npc);
    save.done.push(cur.npc); save.cur = null; save.total++;
    save.per[cur.npc] = (save.per[cur.npc] || 0) + 1;
    if (cur.kind === 'give') save.per[n.def.id] = (save.per[n.def.id] || 0) + 1;   // the friend who got it likes you too
    store();
    for (let i = 0; i < 10; i++) push(n.x + (Math.random() - 0.5) * 60, n.y - 30 - Math.random() * 30, ['💛', '✨', cur.emoji, '⭐'][i % 4], '#fff');
    let msg = L(asker.thanks);
    if (cur.kind === 'give') msg = fill(L(TX.gotGift), { item: cur.emoji + ' ' + L(cur.item), who: L(asker.short) });
    if (save.done.length >= NPCS.length) msg += ' ' + L(TX.allDone);
    openTalk(n, msg);
  }

  // ---------- drawing ----------
  function draw(list) {
    if (!ready) return;
    const ctx = o.ctx;
    for (const n of people) {
      list.push({ y: n.y, x: n.x, npc: true, npcId: n.def.id, draw: () => {
        ctx.fillStyle = 'rgba(0,0,0,.25)';
        ctx.beginPath(); ctx.ellipse(n.x, n.y - 1, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
        const fr = n.route.length && n.hold <= 0 ? CYCLE[Math.floor(n.anim) % 4] : 0;
        ctx.drawImage(n.sheet, fr * F, (n.zz ? DIR.down : n.dir) * F, F, F, Math.round(n.x - F / 2), Math.round(n.y - F + 1), F, F);
      } });
    }
    // the item to pick up for a fetch errand
    const e = curErrand();
    if (e && e.kind === 'fetch' && !save.cur.got) {
      const pt = placePoint(e.place), t = now();
      list.push({ y: pt.y - 2, x: pt.x, draw: () => {
        const bob = Math.sin(t * 4) * 2;
        ctx.fillStyle = 'rgba(255,230,120,.35)'; ctx.beginPath(); ctx.ellipse(pt.x, pt.y - 1, 11, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillText(e.emoji, pt.x, pt.y - 3 + bob);
      } });
    }
  }
  function bubble(ctx, sx, bottom, text) {
    ctx.font = '12px Galmuri11, Trebuchet MS, sans-serif';
    const words = text.split(' '), lines = []; let line = '';
    for (const w of words) { const tl = line ? line + ' ' + w : w; if (ctx.measureText(tl).width > 170 && line) { lines.push(line); line = w; } else line = tl; }
    if (line) lines.push(line);
    const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 14, lh = 15, h = lines.length * lh + 8;
    const x = Math.round(Math.max(4, Math.min(innerWidth - w - 4, sx - w / 2))), y = Math.round(bottom - 6 - h);   // stays on screen at the edges
    ctx.fillStyle = '#fffbea'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h); ctx.lineTo(Math.min(x + w - 2, sx + 5), y + h); ctx.lineTo(sx, y + h + 6);
    ctx.lineTo(Math.max(x + 2, sx - 5), y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1d2340'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((l, i) => ctx.fillText(l, Math.round(x + w / 2), y + 4 + lh / 2 + i * lh + 1));
  }
  // where the errand wants you to go right now (world px), or null
  function goal() {
    const e = curErrand(); if (!e) return null;
    if (e.kind === 'fetch' && !save.cur.got) return placePoint(e.place);
    const n = byId(e.kind === 'fetch' ? e.npc : e.to);
    return n ? { x: n.x, y: n.y, npc: n } : null;
  }
  function drawScreen(toS) {
    if (!ready) return;
    const ctx = o.ctx, t = now(), W = innerWidth, H = innerHeight, g = goal();
    for (const n of people) {
      const [sx, sy] = toS(n.x, n.y - 34);
      if (sx < -100 || sy < -60 || sx > W + 100 || sy > H + 60) continue;
      o.tag(sx, sy, n.def.emoji + ' ' + L(n.def.short), n.def.color);
      ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const bob = Math.sin(t * 4) * 2;
      if (n.tapUntil > t && n.bubble) bubble(ctx, sx, sy - 13, n.bubble);   // just tapped from far away: answer first
      else if (n.zz) {
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px Galmuri11, sans-serif'; ctx.textAlign = 'left';
        const b = Math.sin(t * 2) * 3; ctx.fillText('z', sx + 4, sy - 16 + b); ctx.fillText('z', sx + 11, sy - 24 + b);
      } else if (g && g.npc === n) { ctx.fillText('🎁', sx, sy - 20 + bob); }
      else if (hasErrand(n.def.id) && !save.cur) {
        ctx.fillStyle = '#ffd166'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 3; ctx.font = 'bold 18px Galmuri11, sans-serif'; ctx.strokeText('!', sx, sy - 20 + bob); ctx.fillText('!', sx, sy - 20 + bob);
        if (storyWaiting(n.def.id)) { ctx.font = '13px sans-serif'; ctx.fillText('📖', sx + 15, sy - 19 + bob); }   // a story chapter waits too
      }
      else if (n.bubbleUntil > t && n.bubble) bubble(ctx, sx, sy - 13, n.bubble);
      else if (storyWaiting(n.def.id)) { ctx.font = '14px sans-serif'; ctx.fillText('📖', sx, sy - 20 + bob); }
    }
    // an arrow at the screen edge pointing to where the errand goes
    if (g) {
      const [gx, gy] = toS(g.x, g.y - 20);
      if (gx < 20 || gy < 20 || gx > W - 20 || gy > H - 20) {
        const cx = W / 2, cy = H / 2, ang = Math.atan2(gy - cy, gx - cx);
        const m = 34, kx = (W / 2 - m) / Math.abs(Math.cos(ang) || 1e-6), ky = (H / 2 - m) / Math.abs(Math.sin(ang) || 1e-6), k = Math.min(kx, ky);
        const ax = cx + Math.cos(ang) * k, ay = cy + Math.sin(ang) * k;
        ctx.save(); ctx.translate(ax, ay); ctx.rotate(ang);
        ctx.fillStyle = 'rgba(255,209,102,.92)'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-8, -10); ctx.lineTo(-4, 0); ctx.lineTo(-8, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
        const e = curErrand();
        ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(e.kind === 'fetch' && !save.cur.got ? e.emoji : '🎁', ax - Math.cos(ang) * 22, ay - Math.sin(ang) * 22);
      } else if (!g.npc) {
        ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 5); ctx.fillText('✨', gx + 12, gy - 10); ctx.globalAlpha = 1;
      }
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
    if (!ready) return;
    const g = goal(), t = now();
    for (const n of people) { ctx.fillStyle = n.def.color; ctx.fillRect(mx + n.x * s - 1.5, my + n.y * s - 1.5, 3, 3); }
    if (g) { ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(mx + g.x * s, my + g.y * s, 4 + Math.sin(t * 6), 0, Math.PI * 2); ctx.stroke(); }
  }

  const _debug = day => day ? NPCS.map(d => ({ id: d.id, lines: todaysLines(d, day).map(x => x.en), errand: errandOf(d, day) }))
    : { today, now: nowKeys(today), story: JSON.parse(JSON.stringify(story)), save: JSON.parse(JSON.stringify(save)), npcs: people.map(n => ({ id: n.def.id, x: +(n.x / T()).toFixed(1), y: +(n.y / T()).toFixed(1), route: n.route.length, zz: n.zz })) };
  // for tests: VALPNpc._gather() puts everybody around you (standing still for 30 s)
  const _gather = () => { const pp = o.player(); people.forEach((n, i) => { n.x = pp.x + (i - 1.5) * 1.6 * T(); n.y = pp.y - 1.3 * T(); n.route = []; n.wait = 30; n.nextBubble = now() + i * 0.3; }); };
  // tapped on screen (js/town_profile.js): close enough -> talk, far away -> a little wave so the tap is noticed
  function tap(id) {
    const n = byId(id); if (!n || !ready) return false;
    const pp = o.player();
    if (Math.hypot(pp.x - n.x, pp.y - n.y) <= 4 * T()) { interact({ npc: id }); return true; }
    n.hold = 2.5;
    n.bubble = L(n.zz ? TX.sleepy : TX.comeHere); n.bubbleUntil = n.tapUntil = now() + 2.5;
    for (const m of people) if (m !== n && m.bubbleUntil > now()) m.bubbleUntil = 0;   // one talker at a time
    return true;
  }
  // for tests: VALPNpc._story('pip', 6) = 6 chapters heard, last one yesterday (so chapter 7 is told next)
  const _story = (id, c) => { story[id] = { c, d: 'test' }; storeStory(); };
  return { _story, init, update, spotName, interact, tap, draw, drawScreen, minimap, _debug, _gather };
})();
