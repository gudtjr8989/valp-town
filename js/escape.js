// VALP Town - Escape Room (🗝️ escape.html). Two friends are locked in Ghosty Boo's house, one on each side of a wall.
// Every room has two locks. The clue for a lock is on the OTHER side of the wall, so the players have to talk
// (chat box or quick phrases, or voice on Discord). Three rooms seen from the side: kitchen, star attic, garden.
// Solo: one player crawls through the cat flap (🔄) between the two sides.
//
// Puzzles come from one random number (the seed): both players make the same house from it, so the only things
// sent are: which locks are open (a 6-bit number, on change), where I walked to (on tap), and chat lines.
// Online: lobby presence 'esc-lobby' lists open rooms (code); a room is the channel 'esc-room-<code>'.
// The host (🐰 side in odd games) sends 'start' {g, seed, names} until the guest says 'ok'. Rematch swaps sides.
//
// Records (this device): valp_escape_best {solo, duo} in seconds, valp_best_escape = best time as text for the arcade.
// Test (local only): ?test=1&name=X  window.__esc() state, window.__escAns() answers, ?test=1&auto=solo starts solo.
VALPLang.add({
  en: {
    'es.title': '🗝️ Escape Room',
    'es.intro': 'Ghosty Boo 👻 locked you and a friend in a funny house, <b>one of you on each side of a wall</b>. Each room has 2 locks, and the clue for your lock is usually on <b>your friend\'s side</b>. Talk, help each other and escape 3 rooms!',
    'es.online': '👥 With a friend (online)', 'es.createRoom': '➕ Make a room', 'es.haveCode': 'Have a room code?', 'es.join': 'Join',
    'es.connecting': 'Connecting...', 'es.offline': 'Online play is not available right now. You can still play alone!',
    'es.solo': '🙂 Alone', 'es.soloBtn': '🔦 Play alone (walk to both sides)', 'es.howBtn': '❓ How', 'es.arcade': '🕹️ Arcade',
    'es.back': 'Back to town', 'es.feedback': '💬 Feedback', 'es.cancel': 'Cancel', 'es.close': 'Close', 'es.leave': 'Leave',
    'es.again': '🏠 New house', 'es.menu': 'Menu', 'es.codeIs': 'Room code', 'es.share': '🔗 Invite link',
    'es.rec': 'Best time: alone <b>{s}</b> · with a friend <b>{d}</b>', 'es.none': '-',
    'es.howTitle': '❓ How to play',
    'es.howList': '<li>Tap things in the room to walk there and look closer.</li><li>Every room has <b>2 locks</b>. When both are open, the door opens.</li><li>The clue for a lock is on the <b>other side of the wall</b>. Tell your friend what you see!</li><li>Use the chat box or the quick buttons (or talk on voice chat).</li><li>Alone? Crawl through the cat flap with 🔄 to see the other side.</li><li>Stuck? 💡 gives hints (fewer hints = more ⭐).</li><li>Every new house has new answers, so you can play again and again.</li>',
    'es.openRooms': 'Open rooms:', 'es.noRooms': 'No open rooms yet. Make one!', 'es.nobody': 'Nobody else is here now. Make a room and send the code, or play alone.',
    'es.roomOf': "{name}'s room", 'es.playing': 'playing', 'es.looking': 'looking around', 'es.full': 'That room is full.',
    'es.open': 'Your room is open! Send the code to a friend.', 'es.joining': 'Joining {name}\'s room...', 'es.lookFor': 'Looking for room {c}...',
    'es.noCode': 'No open room has the code {c}.', 'es.cantConnect': 'Could not connect. Try again.', 'es.closed': 'The room closed.',
    'es.you': ' (you)', 'es.host': '👑 host',
    'es.sA': '🐰 Rabbit side', 'es.sB': '🐸 Frog side', 'es.youAre': 'You are on the {side}',
    'es.r0': '🍳 Kitchen', 'es.r1': '🌙 Star attic', 'es.r2': '🌿 Garden', 'es.roomN': 'Room {n}/3',
    'es.o.fridge': '🧊 Fridge', 'es.o.shelf': '🫙 Jar shelf', 'es.o.cat': '🐈 Sleepy cat', 'es.o.recipe': '📜 Recipe card',
    'es.o.cupboard': '🗄️ Cupboard', 'es.o.stove': '🍳 Stove', 'es.o.clock': '🕰️ Cuckoo clock', 'es.o.telescope': '🔭 Telescope',
    'es.o.toybox': '🧸 Toy box', 'es.o.poster': '🌙 Moon calendar', 'es.o.switches': '💡 Light switches', 'es.o.horse': '🐴 Rocking horse',
    'es.o.pond': '🪷 Lily pond', 'es.o.statues': '🗿 Statues', 'es.o.flowers': '🌷 Flower pots', 'es.o.scroll': '🗺️ Pond map',
    'es.o.chest': '🧰 Treasure chest', 'es.o.mushroom': '🍄 Big mushroom', 'es.o.door': '🚪 Door', 'es.o.window': '🪟 Wall window', 'es.o.flap': '🐾 Cat flap',
    'es.d.cat': 'A sleepy cat. Zzz... Not a clue, but very cute.', 'es.d.stove': 'The stove is cold. Someone left a 🥞 pancake here.',
    'es.d.toybox': 'Old toys: a teddy bear, blocks and a yo-yo. Fun, but no clue here.', 'es.d.horse': 'A wooden rocking horse. Creak... creak...',
    'es.d.flowers': 'Pretty flowers. They smell like spring! 🌷', 'es.d.mushroom': 'A giant mushroom. It is soft like a pillow.',
    'es.doorLocked': 'Locked! The 2 lamps above the door light up when the 2 locks in this room are open.',
    'es.doorOpen': 'The door is open! Here we go...', 'es.lamps': 'Lamps: {a} {b}',
    'es.windowOnline': 'Through this little window you can see {name}. You cannot pass things through it, so talk!',
    'es.windowSolo': 'A little cat flap goes to the other side. Crawl through?', 'es.crawl': '🐾 Crawl to the {side}',
    'es.wrong': 'Bzzt! That is not it.', 'es.opened': '✨ It opened! A lamp above the door lit up.', 'es.alreadyOpen': '✨ Already open.',
    'es.fridgeHow': 'Press 4 fruits in the right order:', 'es.clear': '⌫ Clear',
    'es.recipeT': "🥤 Grandma Frog's Smoothie", 'es.recipeHow': 'Put the fruits in, in this order:',
    'es.shelfHow': 'Lots of jars. Hmm, how many of each colour?', 'es.cupHow': 'Three colour dials. Then pull the handle.', 'es.openBtn': '🔓 Open',
    'es.clockHow': 'The sticker says: set me to the hour of', 'es.ring': '🔔 Ring the bell', 'es.oclock': "{h} o'clock",
    'es.posterT': '🌙 Moon calendar', 'es.posterHow': 'Each sticker has its own hour:',
    'es.scopeHow': 'Animal stars in the sky. Some shine ✨, some are dark.', 'es.swHow': 'Flip the switches, then pull the lever.', 'es.lever': '⬇️ Pull the lever',
    'es.pondHow': 'Hop from the shore to the far side. Only some pads are safe! Tap the next pad.', 'es.splash': '💦 Splash! That pad sank. Back to the shore.',
    'es.far': 'Too far! Hop to a pad next to you.', 'es.shore': '🐸 shore (start)', 'es.exit': '🏁 far side',
    'es.mapT': '🗺️ Safe pads', 'es.mapHow': 'Start at the bottom, follow 1, 2, 3...',
    'es.statHow': 'Each statue holds a shape.', 'es.chestHow': 'Pick a shape for each animal:',
    'es.hintTitle': '💡 Hints', 'es.hintMore': '💡 Show hint ({n}/2)', 'es.noHint': 'All locks here are open. Go through the door!',
    'es.h0a': 'The fridge wants 4 fruits in the right order. A recipe would help!',
    'es.h0b': 'The 📜 recipe card hangs on the 🐸 side. Read the fruits from top to bottom.',
    'es.h1a': 'The cupboard has 3 colour dials: red, blue, yellow. Something else has colours you can count...',
    'es.h1b': 'The 🫙 jar shelf is on the 🐰 side. Count the red, blue and yellow jars. Green does not count!',
    'es.h2a': 'The clock has a sticker. Set the hour that belongs to that sticker.',
    'es.h2b': 'The 🌙 moon calendar poster on the 🐸 side tells which hour each sticker means.',
    'es.h3a': '5 switches with animals. Which ones go UP?',
    'es.h3b': 'Look through the 🔭 telescope on the 🐰 side. Shining animal = switch UP, dark animal = DOWN.',
    'es.h4a': 'Only some lily pads are safe. Hop on a wrong one and you fall in!',
    'es.h4b': 'The 🗺️ pond map on the 🐸 side shows the safe pads: 1, 2, 3... from the bottom.',
    'es.h5a': 'The chest needs a shape for the frog, the rabbit and the bear.',
    'es.h5b': 'The 🗿 statues on the 🐰 side each hold a shape. The cat is not needed!',
    'es.lockOn': 'lock on the {side}',
    'es.q1': '👍 OK!', 'es.q2': '❓ What do you see?', 'es.q3': '⏳ Wait a moment', 'es.q4': '🎉 It opened!', 'es.q5': '🔁 Say it again?', 'es.q6': '🙌 Thank you!',
    'es.chatPh': 'Tell your friend...', 'es.friendAt': '👀 {name}: {obj}', 'es.friendHere': '👀 {name} is here', 'es.joined': '{name} joined. Escape together!',
    'es.left': '{name} left the house.', 'es.clueWhere': '🔍 The clue for this lock is on the {side} ({obj}).', 'es.soloTip': 'Tap things to look closer. The answers are on the other side: crawl there with 🔄.',
    'es.escaped': '🎉 You escaped!', 'es.time': 'Time {t}', 'es.hintsUsed': 'Hints used: {n}', 'es.newBest': '🏆 New best time!',
    'es.waitAgain': 'Waiting for {name}...', 'es.wantsAgain': '{name} wants a new house!', 'es.roomDone': '🚪 Door open! Next room...',
    'es.slow': 'Too fast! Wait a moment.'
  },
  ko: {
    'es.title': '🗝️ 탈출방',
    'es.intro': '장난꾸러기 유령 부우 👻 가 나와 친구를 이상한 집에 가뒀어요. <b>벽 하나를 사이에 두고 한 명씩</b> 갇혔어요. 방마다 자물쇠가 2개 있고, 내 자물쇠의 단서는 대부분 <b>친구 쪽</b>에 있어요. 서로 말로 도와서 방 3개를 탈출하세요!',
    'es.online': '👥 친구와 같이 (온라인)', 'es.createRoom': '➕ 방 만들기', 'es.haveCode': '방 코드가 있나요?', 'es.join': '참가',
    'es.connecting': '연결 중...', 'es.offline': '지금은 온라인 플레이가 안 돼요. 혼자 하기는 할 수 있어요!',
    'es.solo': '🙂 혼자', 'es.soloBtn': '🔦 혼자 하기 (양쪽을 오가요)', 'es.howBtn': '❓ 방법', 'es.arcade': '🕹️ 오락실',
    'es.back': '마을로', 'es.feedback': '💬 의견', 'es.cancel': '취소', 'es.close': '닫기', 'es.leave': '나가기',
    'es.again': '🏠 새 집', 'es.menu': '메뉴', 'es.codeIs': '방 코드', 'es.share': '🔗 초대 링크',
    'es.rec': '최고 기록: 혼자 <b>{s}</b> · 친구와 <b>{d}</b>', 'es.none': '-',
    'es.howTitle': '❓ 하는 방법',
    'es.howList': '<li>방 안의 물건을 누르면 걸어가서 자세히 봐요.</li><li>방마다 <b>자물쇠가 2개</b>. 둘 다 열리면 문이 열려요.</li><li>내 자물쇠의 단서는 <b>벽 너머 친구 쪽</b>에 있어요. 보이는 걸 친구에게 말해 주세요!</li><li>채팅창이나 빠른 말 버튼을 써요 (음성 채팅도 좋아요).</li><li>혼자라면 🔄 고양이 문으로 반대편에 갈 수 있어요.</li><li>막히면 💡 힌트 (힌트를 적게 쓸수록 ⭐이 많아요).</li><li>새 집마다 정답이 바뀌어서 여러 번 할 수 있어요.</li>',
    'es.openRooms': '열린 방:', 'es.noRooms': '아직 열린 방이 없어요. 하나 만들어 보세요!', 'es.nobody': '지금 다른 사람이 없어요. 방을 만들고 코드를 보내거나, 혼자 해 보세요.',
    'es.roomOf': '{name}의 방', 'es.playing': '플레이 중', 'es.looking': '둘러보는 중', 'es.full': '그 방은 꽉 찼어요.',
    'es.open': '방이 열렸어요! 친구에게 코드를 보내세요.', 'es.joining': '{name}의 방에 들어가는 중...', 'es.lookFor': '{c} 방을 찾는 중...',
    'es.noCode': '{c} 코드로 열린 방이 없어요.', 'es.cantConnect': '연결이 안 됐어요. 다시 해 보세요.', 'es.closed': '방이 닫혔어요.',
    'es.you': ' (나)', 'es.host': '👑 방장',
    'es.sA': '🐰 토끼 쪽', 'es.sB': '🐸 개구리 쪽', 'es.youAre': '나는 {side}',
    'es.r0': '🍳 부엌', 'es.r1': '🌙 별빛 다락방', 'es.r2': '🌿 정원', 'es.roomN': '방 {n}/3',
    'es.o.fridge': '🧊 냉장고', 'es.o.shelf': '🫙 병 선반', 'es.o.cat': '🐈 졸린 고양이', 'es.o.recipe': '📜 요리법 카드',
    'es.o.cupboard': '🗄️ 찬장', 'es.o.stove': '🍳 화덕', 'es.o.clock': '🕰️ 뻐꾸기시계', 'es.o.telescope': '🔭 망원경',
    'es.o.toybox': '🧸 장난감 상자', 'es.o.poster': '🌙 달 달력', 'es.o.switches': '💡 전등 스위치', 'es.o.horse': '🐴 흔들목마',
    'es.o.pond': '🪷 연잎 연못', 'es.o.statues': '🗿 석상', 'es.o.flowers': '🌷 화분', 'es.o.scroll': '🗺️ 연못 지도',
    'es.o.chest': '🧰 보물상자', 'es.o.mushroom': '🍄 큰 버섯', 'es.o.door': '🚪 문', 'es.o.window': '🪟 벽 창문', 'es.o.flap': '🐾 고양이 문',
    'es.d.cat': '졸린 고양이. 쿨쿨... 단서는 아니지만 아주 귀여워요.', 'es.d.stove': '화덕이 차가워요. 누가 🥞 팬케이크를 두고 갔네요.',
    'es.d.toybox': '오래된 장난감: 곰인형, 블록, 요요. 재밌지만 단서는 없어요.', 'es.d.horse': '나무 흔들목마. 삐걱... 삐걱...',
    'es.d.flowers': '예쁜 꽃이에요. 봄 냄새가 나요! 🌷', 'es.d.mushroom': '커다란 버섯. 베개처럼 폭신해요.',
    'es.doorLocked': '잠겨 있어요! 이 방의 자물쇠 2개가 열리면 문 위 램프 2개가 켜져요.',
    'es.doorOpen': '문이 열렸어요! 다음 방으로...', 'es.lamps': '램프: {a} {b}',
    'es.windowOnline': '이 작은 창문으로 {name}이(가) 보여요. 물건은 못 건네니까 말로 알려 주세요!',
    'es.windowSolo': '작은 고양이 문이 반대편으로 이어져요. 기어서 갈까요?', 'es.crawl': '🐾 {side}으로 기어가기',
    'es.wrong': '삐빅! 아니에요.', 'es.opened': '✨ 열렸어요! 문 위 램프가 하나 켜졌어요.', 'es.alreadyOpen': '✨ 이미 열려 있어요.',
    'es.fridgeHow': '과일 4개를 순서대로 누르세요:', 'es.clear': '⌫ 지우기',
    'es.recipeT': '🥤 개구리 할머니의 스무디', 'es.recipeHow': '이 순서대로 과일을 넣으세요:',
    'es.shelfHow': '병이 잔뜩 있어요. 음, 색깔마다 몇 개일까?', 'es.cupHow': '색깔 다이얼 3개. 맞추고 손잡이를 당기세요.', 'es.openBtn': '🔓 열기',
    'es.clockHow': '스티커에 써 있어요: 이 그림의 시간으로 맞춰 줘', 'es.ring': '🔔 종 울리기', 'es.oclock': '{h}시',
    'es.posterT': '🌙 달 달력', 'es.posterHow': '스티커마다 시간이 있어요:',
    'es.scopeHow': '하늘에 동물 별자리가 있어요. 몇 개는 반짝 ✨, 몇 개는 깜깜해요.', 'es.swHow': '스위치를 올리고 내린 다음, 레버를 당기세요.', 'es.lever': '⬇️ 레버 당기기',
    'es.pondHow': '물가에서 건너편까지 뛰어가요. 안전한 연잎은 몇 개뿐! 다음 연잎을 누르세요.', 'es.splash': '💦 풍덩! 연잎이 가라앉았어요. 물가로 돌아가요.',
    'es.far': '너무 멀어요! 바로 옆 연잎으로 뛰어요.', 'es.shore': '🐸 물가 (출발)', 'es.exit': '🏁 건너편',
    'es.mapT': '🗺️ 안전한 연잎', 'es.mapHow': '아래에서 출발해서 1, 2, 3... 순서로',
    'es.statHow': '석상마다 모양을 하나씩 들고 있어요.', 'es.chestHow': '동물마다 모양을 고르세요:',
    'es.hintTitle': '💡 힌트', 'es.hintMore': '💡 힌트 보기 ({n}/2)', 'es.noHint': '여기 자물쇠는 다 열렸어요. 문으로 가요!',
    'es.h0a': '냉장고는 과일 4개를 순서대로 원해요. 요리법이 있으면 좋을 텐데!',
    'es.h0b': '📜 요리법 카드는 🐸 개구리 쪽 벽에 있어요. 위에서 아래로 과일을 읽어 주세요.',
    'es.h1a': '찬장에는 빨강, 파랑, 노랑 다이얼이 있어요. 어딘가에 셀 수 있는 색깔이 있을 텐데...',
    'es.h1b': '🫙 병 선반은 🐰 토끼 쪽에 있어요. 빨강, 파랑, 노랑 병을 세어요. 초록은 안 세요!',
    'es.h2a': '시계에 스티커가 붙어 있어요. 그 스티커의 시간으로 맞추세요.',
    'es.h2b': '🐸 개구리 쪽의 🌙 달 달력 포스터에 스티커마다 몇 시인지 나와 있어요.',
    'es.h3a': '동물 스위치 5개. 어떤 걸 올려야 할까?',
    'es.h3b': '🐰 토끼 쪽 🔭 망원경을 보세요. 반짝이는 동물 = 스위치 위, 깜깜한 동물 = 아래.',
    'es.h4a': '안전한 연잎은 몇 개뿐. 틀린 연잎을 밟으면 풍덩!',
    'es.h4b': '🐸 개구리 쪽 🗺️ 연못 지도에 안전한 연잎이 1, 2, 3... 순서로 나와 있어요.',
    'es.h5a': '보물상자는 개구리, 토끼, 곰의 모양이 필요해요.',
    'es.h5b': '🐰 토끼 쪽 🗿 석상들이 모양을 들고 있어요. 고양이는 필요 없어요!',
    'es.lockOn': '{side} 자물쇠',
    'es.q1': '👍 알겠어!', 'es.q2': '❓ 뭐가 보여?', 'es.q3': '⏳ 잠깐만', 'es.q4': '🎉 열렸어!', 'es.q5': '🔁 다시 말해 줘', 'es.q6': '🙌 고마워!',
    'es.chatPh': '친구에게 말하기...', 'es.friendAt': '👀 {name}: {obj}', 'es.friendHere': '👀 {name} 있음', 'es.joined': '{name}님이 들어왔어요. 같이 탈출해요!',
    'es.left': '{name}님이 집을 나갔어요.', 'es.clueWhere': '🔍 이 자물쇠의 단서는 {side}에 있어요 ({obj}).', 'es.soloTip': '물건을 눌러 자세히 보세요. 정답은 반대편에 있어요: 🔄 로 기어가요.',
    'es.escaped': '🎉 탈출 성공!', 'es.time': '시간 {t}', 'es.hintsUsed': '쓴 힌트: {n}개', 'es.newBest': '🏆 최고 기록!',
    'es.waitAgain': '{name}님을 기다리는 중...', 'es.wantsAgain': '{name}님이 새 집을 원해요!', 'es.roomDone': '🚪 문이 열렸어요! 다음 방으로...',
    'es.slow': '너무 빨라요! 잠깐만요.'
  },
  vi: {
    'es.title': '🗝️ Phòng Thoát Hiểm',
    'es.intro': 'Ma Boo 👻 nghịch ngợm đã nhốt bạn và một người bạn trong ngôi nhà kỳ lạ, <b>mỗi người ở một bên bức tường</b>. Mỗi phòng có 2 ổ khóa, và manh mối cho ổ khóa của bạn thường ở <b>phía bên bạn của mình</b>. Hãy nói chuyện, giúp nhau thoát khỏi 3 phòng!',
    'es.online': '👥 Với bạn (online)', 'es.createRoom': '➕ Tạo phòng', 'es.haveCode': 'Có mã phòng?', 'es.join': 'Vào',
    'es.connecting': 'Đang kết nối...', 'es.offline': 'Hiện chưa chơi online được. Bạn vẫn có thể chơi một mình!',
    'es.solo': '🙂 Một mình', 'es.soloBtn': '🔦 Chơi một mình (đi qua cả hai bên)', 'es.howBtn': '❓ Cách chơi', 'es.arcade': '🕹️ Khu trò chơi',
    'es.back': 'Về thị trấn', 'es.feedback': '💬 Góp ý', 'es.cancel': 'Hủy', 'es.close': 'Đóng', 'es.leave': 'Rời đi',
    'es.again': '🏠 Nhà mới', 'es.menu': 'Menu', 'es.codeIs': 'Mã phòng', 'es.share': '🔗 Link mời',
    'es.rec': 'Thời gian tốt nhất: một mình <b>{s}</b> · với bạn <b>{d}</b>', 'es.none': '-',
    'es.howTitle': '❓ Cách chơi',
    'es.howList': '<li>Chạm vào đồ vật để đi tới và xem kỹ.</li><li>Mỗi phòng có <b>2 ổ khóa</b>. Mở cả hai thì cửa mở.</li><li>Manh mối cho ổ khóa nằm ở <b>bên kia bức tường</b>. Hãy kể cho bạn mình điều bạn thấy!</li><li>Dùng khung chat hoặc nút nói nhanh (hoặc gọi thoại).</li><li>Chơi một mình? Bò qua cửa mèo với 🔄 để sang bên kia.</li><li>Bí quá? 💡 cho gợi ý (ít gợi ý = nhiều ⭐).</li><li>Mỗi ngôi nhà mới có đáp án mới.</li>',
    'es.openRooms': 'Phòng đang mở:', 'es.noRooms': 'Chưa có phòng nào. Hãy tạo một phòng!', 'es.nobody': 'Hiện không có ai khác. Tạo phòng và gửi mã, hoặc chơi một mình.',
    'es.roomOf': 'Phòng của {name}', 'es.playing': 'đang chơi', 'es.looking': 'đang dạo quanh', 'es.full': 'Phòng đó đã đủ người.',
    'es.open': 'Phòng đã mở! Gửi mã cho bạn nhé.', 'es.joining': 'Đang vào phòng của {name}...', 'es.lookFor': 'Đang tìm phòng {c}...',
    'es.noCode': 'Không có phòng nào với mã {c}.', 'es.cantConnect': 'Không kết nối được. Thử lại nhé.', 'es.closed': 'Phòng đã đóng.',
    'es.you': ' (bạn)', 'es.host': '👑 chủ phòng',
    'es.sA': '🐰 bên Thỏ', 'es.sB': '🐸 bên Ếch', 'es.youAre': 'Bạn ở {side}',
    'es.r0': '🍳 Nhà bếp', 'es.r1': '🌙 Gác mái sao', 'es.r2': '🌿 Khu vườn', 'es.roomN': 'Phòng {n}/3',
    'es.o.fridge': '🧊 Tủ lạnh', 'es.o.shelf': '🫙 Kệ hũ', 'es.o.cat': '🐈 Mèo buồn ngủ', 'es.o.recipe': '📜 Thẻ công thức',
    'es.o.cupboard': '🗄️ Tủ bếp', 'es.o.stove': '🍳 Bếp lò', 'es.o.clock': '🕰️ Đồng hồ cúc cu', 'es.o.telescope': '🔭 Kính thiên văn',
    'es.o.toybox': '🧸 Hộp đồ chơi', 'es.o.poster': '🌙 Lịch mặt trăng', 'es.o.switches': '💡 Công tắc đèn', 'es.o.horse': '🐴 Ngựa bập bênh',
    'es.o.pond': '🪷 Ao lá sen', 'es.o.statues': '🗿 Tượng đá', 'es.o.flowers': '🌷 Chậu hoa', 'es.o.scroll': '🗺️ Bản đồ ao',
    'es.o.chest': '🧰 Rương báu', 'es.o.mushroom': '🍄 Nấm khổng lồ', 'es.o.door': '🚪 Cửa', 'es.o.window': '🪟 Cửa sổ tường', 'es.o.flap': '🐾 Cửa mèo',
    'es.d.cat': 'Một chú mèo buồn ngủ. Khò khò... Không phải manh mối, nhưng dễ thương lắm.', 'es.d.stove': 'Bếp lạnh tanh. Ai đó để quên một cái 🥞 bánh kếp.',
    'es.d.toybox': 'Đồ chơi cũ: gấu bông, khối gỗ và yo-yo. Vui, nhưng không có manh mối.', 'es.d.horse': 'Ngựa gỗ bập bênh. Cót két... cót két...',
    'es.d.flowers': 'Hoa đẹp quá. Thơm mùi mùa xuân! 🌷', 'es.d.mushroom': 'Một cây nấm to. Mềm như cái gối.',
    'es.doorLocked': 'Đã khóa! 2 đèn trên cửa sẽ sáng khi 2 ổ khóa trong phòng này được mở.',
    'es.doorOpen': 'Cửa mở rồi! Đi thôi...', 'es.lamps': 'Đèn: {a} {b}',
    'es.windowOnline': 'Qua ô cửa nhỏ này bạn thấy {name}. Không đưa đồ qua được, nên hãy nói chuyện!',
    'es.windowSolo': 'Một cửa mèo nhỏ dẫn sang bên kia. Bò qua nhé?', 'es.crawl': '🐾 Bò sang {side}',
    'es.wrong': 'Bíp! Không đúng rồi.', 'es.opened': '✨ Mở rồi! Một đèn trên cửa đã sáng.', 'es.alreadyOpen': '✨ Đã mở rồi.',
    'es.fridgeHow': 'Bấm 4 loại quả theo đúng thứ tự:', 'es.clear': '⌫ Xóa',
    'es.recipeT': '🥤 Sinh tố của Bà Ếch', 'es.recipeHow': 'Cho quả vào theo thứ tự này:',
    'es.shelfHow': 'Nhiều hũ quá. Hmm, mỗi màu có bao nhiêu?', 'es.cupHow': 'Ba vòng xoay màu. Xong thì kéo tay nắm.', 'es.openBtn': '🔓 Mở',
    'es.clockHow': 'Nhãn dán ghi: hãy chỉnh tôi đến giờ của', 'es.ring': '🔔 Rung chuông', 'es.oclock': '{h} giờ',
    'es.posterT': '🌙 Lịch mặt trăng', 'es.posterHow': 'Mỗi nhãn dán có một giờ riêng:',
    'es.scopeHow': 'Các chòm sao con vật. Có con sáng ✨, có con tối.', 'es.swHow': 'Bật/tắt công tắc, rồi kéo cần gạt.', 'es.lever': '⬇️ Kéo cần gạt',
    'es.pondHow': 'Nhảy từ bờ sang bên kia. Chỉ vài lá sen là an toàn! Chạm vào lá tiếp theo.', 'es.splash': '💦 Tõm! Lá sen chìm rồi. Về lại bờ.',
    'es.far': 'Xa quá! Nhảy sang lá ngay bên cạnh.', 'es.shore': '🐸 bờ (xuất phát)', 'es.exit': '🏁 bờ bên kia',
    'es.mapT': '🗺️ Lá sen an toàn', 'es.mapHow': 'Bắt đầu từ dưới, theo 1, 2, 3...',
    'es.statHow': 'Mỗi bức tượng cầm một hình.', 'es.chestHow': 'Chọn hình cho mỗi con vật:',
    'es.hintTitle': '💡 Gợi ý', 'es.hintMore': '💡 Xem gợi ý ({n}/2)', 'es.noHint': 'Các ổ khóa ở đây đã mở hết. Đi qua cửa thôi!',
    'es.h0a': 'Tủ lạnh muốn 4 loại quả theo đúng thứ tự. Có công thức thì tốt quá!',
    'es.h0b': 'Thẻ công thức 📜 treo ở bên 🐸 Ếch. Đọc các loại quả từ trên xuống dưới.',
    'es.h1a': 'Tủ bếp có 3 vòng xoay màu: đỏ, xanh dương, vàng. Ở đâu đó có màu để đếm...',
    'es.h1b': 'Kệ hũ 🫙 ở bên 🐰 Thỏ. Đếm hũ đỏ, xanh dương và vàng. Màu xanh lá không tính!',
    'es.h2a': 'Đồng hồ có một nhãn dán. Chỉnh đến giờ của nhãn dán đó.',
    'es.h2b': 'Tấm lịch mặt trăng 🌙 ở bên 🐸 Ếch cho biết mỗi nhãn dán là mấy giờ.',
    'es.h3a': '5 công tắc có hình con vật. Cái nào phải bật LÊN?',
    'es.h3b': 'Nhìn qua kính thiên văn 🔭 ở bên 🐰 Thỏ. Con vật sáng = công tắc LÊN, con vật tối = XUỐNG.',
    'es.h4a': 'Chỉ vài lá sen là an toàn. Nhảy nhầm là rơi xuống nước!',
    'es.h4b': 'Bản đồ ao 🗺️ ở bên 🐸 Ếch chỉ lá sen an toàn: 1, 2, 3... từ dưới lên.',
    'es.h5a': 'Rương cần một hình cho ếch, thỏ và gấu.',
    'es.h5b': 'Các bức tượng 🗿 ở bên 🐰 Thỏ đều cầm một hình. Không cần con mèo!',
    'es.lockOn': 'khóa ở {side}',
    'es.q1': '👍 OK!', 'es.q2': '❓ Bạn thấy gì?', 'es.q3': '⏳ Đợi chút', 'es.q4': '🎉 Mở rồi!', 'es.q5': '🔁 Nói lại nhé?', 'es.q6': '🙌 Cảm ơn!',
    'es.chatPh': 'Nói với bạn...', 'es.friendAt': '👀 {name}: {obj}', 'es.friendHere': '👀 {name} đang ở đây', 'es.joined': '{name} đã vào. Cùng thoát nào!',
    'es.left': '{name} đã rời ngôi nhà.', 'es.clueWhere': '🔍 Manh mối của ổ khóa này ở {side} ({obj}).', 'es.soloTip': 'Chạm vào đồ vật để xem kỹ. Đáp án ở bên kia: bò sang bằng 🔄.',
    'es.escaped': '🎉 Thoát rồi!', 'es.time': 'Thời gian {t}', 'es.hintsUsed': 'Gợi ý đã dùng: {n}', 'es.newBest': '🏆 Kỷ lục mới!',
    'es.waitAgain': 'Đang đợi {name}...', 'es.wantsAgain': '{name} muốn nhà mới!', 'es.roomDone': '🚪 Cửa mở! Sang phòng tiếp...',
    'es.slow': 'Nhanh quá! Đợi chút nhé.'
  }
});

(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const $ = id => document.getElementById(id);
  const { sb, esc } = VALP;
  const params = new URLSearchParams(location.search);
  const TEST = params.get('test') && !/github\.io$/i.test(location.hostname);

  // ---------- who am I ----------
  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (TEST && params.get('name')) me = { game_name: params.get('name'), character_id: params.get('char') || 'guest_boy', sprite_url: null };
  if (!me) {
    let n = null;
    try { n = localStorage.getItem('valp_escape_name'); } catch (e) { /* private mode */ }
    if (!n) { n = 'Guest' + String(Math.floor(1000 + Math.random() * 9000)); try { localStorage.setItem('valp_escape_name', n); } catch (e) { /* ignore */ } }
    me = { game_name: n, character_id: 'guest_boy', sprite_url: null };
  }
  const spriteOf = (url, charId) => url || (charId ? `images/character/${charId}_pixel.png` : 'images/character/guest_boy_pixel.png');
  const MY_SPRITE = spriteOf(me.sprite_url, me.character_id);
  const MY_CHAR = me.character_id || 'guest_boy';

  // ---------- sound ----------
  let soundOn = true;
  try { soundOn = localStorage.getItem('valp_escape_sound') !== 'off'; } catch (e) { /* ignore */ }
  const kit = VALPParty.sfx(() => soundOn);
  const setSoundBtn = () => { $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; };
  $('soundBtn').onclick = () => { soundOn = !soundOn; try { localStorage.setItem('valp_escape_sound', soundOn ? 'on' : 'off'); } catch (e) { /* ignore */ } setSoundBtn(); };
  setSoundBtn();
  let actx = null;
  function beep(freq, dur, type = 'sine', vol = 0.12, slide = 0, delay = 0) {
    if (!soundOn) return;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const t = actx.currentTime + delay, o = actx.createOscillator(), gn = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
      gn.gain.setValueAtTime(vol, t); gn.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(gn).connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch (e) { /* no sound */ }
  }
  const sClick = () => beep(660, 0.05, 'square', 0.04);
  const sStep = () => beep(140 + Math.random() * 30, 0.04, 'triangle', 0.05);
  const sSplash = () => { beep(500, 0.3, 'sine', 0.12, -380); beep(240, 0.25, 'triangle', 0.08, -120, 0.05); };
  const sHop = () => beep(420, 0.1, 'sine', 0.1, 300);
  const sMsg = () => { beep(880, 0.06, 'sine', 0.06); beep(1175, 0.08, 'sine', 0.05, 0, 0.06); };
  const sDoor = () => { beep(110, 0.5, 'sawtooth', 0.05, 60); [392, 523, 659].forEach((f, i) => beep(f, 0.2, 'triangle', 0.08, 0, 0.3 + i * 0.1)); };

  // ---------- the puzzles (made from one seed) ----------
  const FRUITS = ['🍓', '🍌', '🍇', '🍋', '🍏', '🍊'];
  const SYMS = ['🌙', '⭐', '☀️', '☁️', '🌈', '⚡'];
  const ANI = ['🐸', '🐰', '🐻', '🐱', '🐶'];
  const SHAPES = ['❤️', '⭐', '🔺', '🔵', '🟩'];
  const PR = 5, PC = 4;                // lily pond rows, columns
  function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function makePuzzles(seed) {
    const R = mulberry(seed), ri = n => Math.floor(R() * n);
    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const P = {};
    P.fruits = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4);
    P.jars = { r: 1 + ri(5), b: 1 + ri(5), y: 1 + ri(5), g: 1 + ri(3) };
    if (P.jars.r === P.jars.b && P.jars.b === P.jars.y) P.jars.y = P.jars.y % 5 + 1;
    const jl = [];
    for (const k of ['r', 'b', 'y', 'g']) for (let i = 0; i < P.jars[k]; i++) jl.push(k);
    while (jl.length < 21) jl.push('');
    P.jarLayout = shuffle(jl);
    P.hours = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 6);
    P.clockSym = ri(6);
    if (P.hours[P.clockSym] === 12) P.clockSym = (P.clockSym + 1) % 6;   // the clock starts at 12
    P.starOrder = shuffle([0, 1, 2, 3, 4]);
    for (;;) { P.lit = [0, 1, 2, 3, 4].map(() => R() < 0.5); const n = P.lit.filter(Boolean).length; if (n >= 2 && n <= 3) break; }
    P.path = null;
    for (let tries = 0; tries < 400 && !P.path; tries++) {
      let r = PR - 1, c = ri(PC), side = 0, rowSide = 0;
      const path = [[r, c]], seen = new Set([r + ',' + c]);
      while (r > 0 && path.length < 14) {
        const opts = [[r - 1, c], [r - 1, c]];
        if (rowSide < 2) for (const dc of [-1, 1]) { const nc = c + dc; if (nc >= 0 && nc < PC && !seen.has(r + ',' + nc)) opts.push([r, nc], [r, nc], [r, nc]); }
        const [nr, nc] = opts[ri(opts.length)];
        if (nr === r) { side++; rowSide++; } else rowSide = 0;
        r = nr; c = nc; path.push([r, c]); seen.add(r + ',' + c);
      }
      if (r === 0 && side >= 2 && path.length >= 7 && path.length <= 10) P.path = path;
    }
    if (!P.path) P.path = [[4, 0], [4, 1], [3, 1], [3, 2], [2, 2], [1, 2], [1, 3], [0, 3]];
    for (;;) { P.shapes = [ri(5), ri(5), ri(5), ri(5)]; if (new Set(P.shapes.slice(0, 3)).size >= 2) break; }
    P.statOrder = shuffle([0, 1, 2, 3]);
    return P;
  }
  // puzzle list: which room, which side has the lock / the clue, and the object names
  const PUZ = [
    { room: 0, lock: 'A', lockObj: 'fridge', clue: 'B', clueObj: 'recipe' },
    { room: 0, lock: 'B', lockObj: 'cupboard', clue: 'A', clueObj: 'shelf' },
    { room: 1, lock: 'A', lockObj: 'clock', clue: 'B', clueObj: 'poster' },
    { room: 1, lock: 'B', lockObj: 'switches', clue: 'A', clueObj: 'telescope' },
    { room: 2, lock: 'A', lockObj: 'pond', clue: 'B', clueObj: 'scroll' },
    { room: 2, lock: 'B', lockObj: 'chest', clue: 'A', clueObj: 'statues' }
  ];
  const LOCK_ID = {}; PUZ.forEach((p, i) => { LOCK_ID[p.lockObj] = i; });
  // objects per room and side: kind, x (centre on a 960 x 540 stage)
  const SCENE = [
    { A: [['cat', 330], ['fridge', 165], ['door', 520], ['shelf', 745]], B: [['recipe', 215], ['door', 440], ['cupboard', 690], ['stove', 850]] },
    { A: [['toybox', 335], ['clock', 180], ['door', 520], ['telescope', 760]], B: [['poster', 220], ['door', 440], ['switches', 680], ['horse', 855]] },
    { A: [['pond', 210], ['door', 470], ['statues', 690], ['flowers', 858]], B: [['scroll', 205], ['mushroom', 335], ['door', 440], ['chest', 700]] }
  ];
  // hit boxes: [w, h, bottom]
  const BOX = {
    fridge: [120, 250, 445], shelf: [190, 210, 380], cat: [130, 80, 480], recipe: [110, 140, 330], cupboard: [160, 190, 445],
    stove: [130, 150, 445], clock: [120, 210, 360], telescope: [120, 190, 470], toybox: [120, 100, 475], poster: [150, 180, 350],
    switches: [180, 120, 330], horse: [130, 120, 475], pond: [280, 70, 510], statues: [220, 160, 445], flowers: [100, 100, 470],
    scroll: [130, 160, 340], chest: [150, 115, 475], mushroom: [120, 140, 470], door: [130, 240, 440], window: [44, 140, 290]
  };
  const SW = 960, SH = 540, FLOOR = 440, FEET = 512;

  // ---------- state ----------
  const show = id => ['menu', 'wait', 'result'].forEach(x => { $(x).hidden = x !== id; });
  let mode = 'menu';                 // menu | solo | online | online-over
  const G = { seed: 1, P: null, room: 0, mask: 0, mySide: 'A', view: 'A', hintLv: [0, 0, 0, 0, 0, 0], myHints: 0, friendHints: 0, t0: 0, tEnd: 0, over: false, advancing: 0, seen: new Set(), stuckT: 0 };
  const lockUI = {};                 // the not-yet-sent input of each lock (fridge presses, dials...)
  const player = { x: 300, tx: 300, dir: 0, walk: 0, target: null };
  const friend = { name: '', sprite: '', char: '', obj: '', say: '', sayT: 0, x: 0 };
  const roomDone = r => (G.mask >> (r * 2) & 3) === 3;
  const solved = i => !!(G.mask >> i & 1);
  const fmt = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const elapsed = () => ((G.over ? G.tEnd : Date.now()) - G.t0) / 1000;
  const sideName = s => tr(s === 'A' ? 'es.sA' : 'es.sB');

  // ---------- records ----------
  function loadBest() { try { const b = JSON.parse(localStorage.getItem('valp_escape_best')); if (b && typeof b === 'object') return b; } catch (e) { /* ignore */ } return {}; }
  function showRecord() {
    const b = loadBest();
    $('recText').innerHTML = tr('es.rec', { s: b.solo ? fmt(b.solo) : tr('es.none'), d: b.duo ? fmt(b.duo) : tr('es.none') });
  }
  function saveBest(kind, sec) {
    const b = loadBest(); let isNew = false;
    if (!b[kind] || sec < b[kind]) { b[kind] = Math.round(sec); isNew = true; }
    try {
      localStorage.setItem('valp_escape_best', JSON.stringify(b));
      const all = [b.solo, b.duo].filter(Boolean);
      if (all.length) localStorage.setItem('valp_best_escape', fmt(Math.min(...all)));
    } catch (e) { /* ignore */ }
    return isNew;
  }

  // ---------- images ----------
  const imgs = {};
  function img(src) {
    if (!src) return null;
    if (!imgs[src]) { const im = new Image(); im.onerror = () => { im.bad = true; }; im.src = src; imgs[src] = im; }
    const im = imgs[src];
    return im.complete && !im.bad && im.naturalWidth ? im : null;
  }
  const walkSrc = ch => `images/character/${ch || 'guest_boy'}_walk.png`;

  // ---------- layout ----------
  const cv = $('game'), ctx = cv.getContext('2d');
  let W = 0, H = 0, DPR = 1, scale = 1, sx = 0, sy = 0, lay = 'wide', drawerOpen = false, VIEW = SW, camX = 0;   // tall phones see 600 of the 960 wide room (camera follows)
  function layout() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    const top = 48, pad = 6, panel = $('panel');
    let aw, ah;
    if (W >= 900) { lay = 'wide'; aw = W - 300 - pad * 3; ah = H - top - pad; }
    else if (H > W * 1.05) { lay = 'tall'; aw = W - pad * 2; ah = Math.min(H * 0.6, H - top - 200); }
    else { lay = 'short'; aw = W - pad * 2; ah = H - top - pad; }
    // tall phones: show a narrower slice of the room so the picture is bigger (the camera follows the player)
    VIEW = lay === 'tall' ? Math.round(Math.max(440, Math.min(600, aw / (ah / SH)))) : SW;
    scale = Math.max(0.2, Math.min(aw / VIEW, ah / SH));
    const cw = Math.round(VIEW * scale), ch = Math.round(SH * scale);
    sx = lay === 'wide' ? pad : Math.round((W - cw) / 2); sy = top;
    if (lay === 'short') sy = Math.max(top, Math.round(top + (ah - ch) / 2));
    cv.style.left = (sx - 3) + 'px'; cv.style.top = (sy - 3) + 'px';
    cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
    cv.width = Math.round(cw * DPR); cv.height = Math.round(ch * DPR);
    panel.classList.toggle('drawer', lay === 'short');
    if (lay === 'wide') Object.assign(panel.style, { left: (sx + cw + pad * 2) + 'px', top: top + 'px', width: (W - sx - cw - pad * 3) + 'px', height: (H - top - pad) + 'px', right: '' });
    else if (lay === 'tall') Object.assign(panel.style, { left: pad + 'px', top: (sy + ch + pad + 3) + 'px', width: (W - pad * 2) + 'px', height: (H - sy - ch - pad * 2 - 3) + 'px', right: '' });
    else Object.assign(panel.style, { left: '', right: '0px', top: top + 'px', width: Math.min(320, W * 0.6) + 'px', height: (H - top) + 'px' });
    updatePanelVis();
  }
  function updatePanelVis() {
    const inGame = mode === 'solo' || mode === 'online';
    $('panel').hidden = !inGame || (lay === 'short' && !drawerOpen);
    $('chatBtn').hidden = !(inGame && lay === 'short');
    cv.style.display = inGame || mode === 'online-over' ? 'block' : 'none';
  }
  $('chatBtn').onclick = () => { drawerOpen = !drawerOpen; $('unread').hidden = true; updatePanelVis(); if (drawerOpen && mode === 'online') $('chatIn').focus(); };
  window.addEventListener('resize', layout);

  // ---------- drawing helpers ----------
  function rr(x, y, w, h, r, fill, stroke = '#000', lw = 4) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
  }
  function emo(e, x, y, size) {
    ctx.font = `${size}px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, x, y);
  }
  function txt(s, x, y, size, color = '#fff', align = 'center') {
    ctx.font = `bold ${size}px sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.lineWidth = 4; ctx.strokeStyle = '#000'; ctx.strokeText(s, x, y); ctx.fillStyle = color; ctx.fillText(s, x, y);
  }
  function shadow(x, y, w) { ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x, y, w / 2, 9, 0, 0, Math.PI * 2); ctx.fill(); }
  const THEME = [
    { wall: '#f3d98b', line: '#e2c472', floorA: '#efe7d4', floorB: '#cbbfa6', base: '#8a5a2b', mid: '#c9a44f' },
    { wall: '#6c5a8e', line: '#5b4a7c', floorA: '#8a6038', floorB: '#7a522e', base: '#3e2a55', mid: '#4d3d6e' },
    { wall: '#a9dcef', line: '#eaf7fc', floorA: '#76c25e', floorB: '#64ad4f', base: '#3f7d35', mid: '#7bb7a0' }
  ];

  function drawRoom(t) {
    const th = THEME[G.room], side = G.view;
    // wall
    ctx.fillStyle = th.wall; ctx.fillRect(0, 0, SW, FLOOR);
    ctx.strokeStyle = th.line; ctx.lineWidth = 3;
    if (G.room === 0) { for (let y = 40; y < FLOOR; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(SW, y); ctx.stroke(); } for (let y = 0; y < FLOOR; y += 48) for (let x = (y / 48 % 2) * 24; x < SW; x += 48) { ctx.beginPath(); ctx.moveTo(x, y + 40); ctx.lineTo(x, y + 88); ctx.stroke(); } }
    else if (G.room === 1) {
      for (let x = 0; x < SW; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, FLOOR); ctx.stroke(); }
      ctx.fillStyle = '#3e2f5a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(SW, 0); ctx.lineTo(SW, 26); ctx.lineTo(0, 26); ctx.fill();
      ctx.fillStyle = '#4a3868'; for (let x = 60; x < SW; x += 220) ctx.fillRect(x, 26, 22, 34);
      // round window with the moon
      const wx = side === 'A' ? 640 : 300;
      ctx.fillStyle = '#16204a'; ctx.beginPath(); ctx.arc(wx, 110, 46, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#2a1d40'; ctx.stroke();
      emo('🌙', wx - 8, 104, 34); for (let i = 0; i < 4; i++) { ctx.fillStyle = `rgba(255,255,220,${0.5 + 0.5 * Math.sin(t * 2 + i)})`; ctx.fillRect(wx - 30 + i * 18, 128 - (i % 2) * 40, 3, 3); }
    } else {
      for (let x = 0; x < SW; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, FLOOR); ctx.stroke(); }
      for (let y = 100; y < FLOOR; y += 110) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(SW, y); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 20; x < SW; x += 120) { ctx.beginPath(); ctx.moveTo(x, 10); ctx.lineTo(x + 30, 10); ctx.lineTo(x - 20, 90); ctx.lineTo(x - 50, 90); ctx.fill(); }
      emo('☁️', 150 + Math.sin(t * 0.2) * 30, 60, 40); emo('☀️', side === 'A' ? 620 : 320, 50, 42);
      ctx.fillStyle = '#4f9a45'; for (let x = 0; x < SW; x += 26) { ctx.beginPath(); ctx.moveTo(x, FLOOR); ctx.lineTo(x + 13, FLOOR - 22 - (x * 7 % 13)); ctx.lineTo(x + 26, FLOOR); ctx.fill(); }
    }
    // floor
    for (let i = 0; i < 6; i++) {
      const y0 = FLOOR + i * 17;
      if (G.room === 0) for (let x = -((i % 2) * 40); x < SW; x += 80) { ctx.fillStyle = (Math.floor(x / 40) + i) % 2 ? th.floorA : '#cbbfa6'; ctx.fillRect(x, y0, 40, 17); ctx.fillStyle = (Math.floor(x / 40) + i) % 2 ? '#cbbfa6' : th.floorA; ctx.fillRect(x + 40, y0, 40, 17); }
      else { ctx.fillStyle = i % 2 ? th.floorA : th.floorB; ctx.fillRect(0, y0, SW, 17); }
    }
    ctx.fillStyle = th.floorB; ctx.fillRect(0, FLOOR + 102, SW, SH - FLOOR - 102);
    ctx.fillStyle = th.base; ctx.fillRect(0, FLOOR - 10, SW, 12);
    // the middle wall (my friend is behind it)
    const mx = side === 'A' ? SW - 46 : 0;
    ctx.fillStyle = th.mid; ctx.fillRect(mx, 0, 46, FLOOR + 40);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(side === 'A' ? mx : mx + 40, 0, 6, FLOOR + 40);
    // window in the middle wall
    const wx = mx + 4, wy = 150;
    ctx.fillStyle = '#1b1530'; ctx.fillRect(wx, wy, 38, 140);
    if (mode === 'online' && friend.name) {
      const sheet = img(walkSrc(friend.char)), still = img(friend.sprite);
      ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, 38, 140); ctx.clip();
      ctx.fillStyle = THEME[G.room].wall; ctx.fillRect(wx, wy, 38, 140);
      const bob = Math.sin(t * 3) * 2;
      if (sheet) { ctx.imageSmoothingEnabled = false; ctx.drawImage(sheet, 32, side === 'A' ? 32 : 64, 32, 32, wx - 26, wy + 40 + bob, 96, 96); }
      else if (still) ctx.drawImage(still, wx - 26, wy + 40 + bob, 96, 96);
      ctx.restore();
    } else if (mode === 'solo') {
      emo('🐾', wx + 19, wy + 110, 26);
      ctx.fillStyle = '#2b2240'; ctx.beginPath(); ctx.arc(wx + 19, wy + 140, 18, Math.PI, 0); ctx.fill();
    }
    ctx.lineWidth = 5; ctx.strokeStyle = '#2a1d10'; ctx.strokeRect(wx, wy, 38, 140);
    ctx.beginPath(); ctx.moveTo(wx, wy + 70); ctx.lineTo(wx + 38, wy + 70); ctx.lineWidth = 3; ctx.stroke();
    if (mode === 'online' && friend.say && t - friend.sayT < 5) {
      const bx = Math.max(camX + 8, Math.min(camX + VIEW - 228, side === 'A' ? SW - 230 : 60));
      rr(bx, 80, 220, 50, 10, '#fff', '#000', 3);
      ctx.fillStyle = '#222'; ctx.font = 'bold 17px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      let s = friend.say; while (ctx.measureText(s).width > 200 && s.length > 3) s = s.slice(0, -2);
      ctx.fillText(s === friend.say ? s : s + '…', bx + 110, 105);
    }
    if (mode === 'online' && friend.obj) txt('👀 ' + friend.obj, Math.max(camX + 90, Math.min(camX + VIEW - 90, side === 'A' ? SW - 140 : 140)), 315, 15, '#ffe58a');
  }

  // ---------- objects ----------
  function objsNow() {
    const list = SCENE[G.room][G.view].map(([kind, x]) => ({ kind, x, w: BOX[kind][0], h: BOX[kind][1], b: BOX[kind][2] }));
    list.push({ kind: 'window', x: G.view === 'A' ? SW - 23 : 23, w: 46, h: 140, b: 290 });
    return list;
  }
  function drawObj(o, t) {
    const { x, w, h, b } = o, l = x - w / 2, top = b - h, P = G.P;
    switch (o.kind) {
      case 'door': {
        const open = roomDone(G.room);
        rr(l - 10, top - 10, w + 20, h + 10, 6, '#5a3a1e');
        if (open) { ctx.fillStyle = '#fff6c8'; ctx.fillRect(l, top, w, h); const gr = ctx.createLinearGradient(l, top, l + w, top); gr.addColorStop(0, '#ffe68a'); gr.addColorStop(1, '#fffbe6'); ctx.fillStyle = gr; ctx.fillRect(l, top, w, h); rr(l, top, 26, h, 2, '#9a6332', '#000', 3); }
        else { rr(l, top, w, h, 3, '#a8703c'); rr(l + 12, top + 14, w - 24, h / 2 - 22, 3, '#bb8048', '#000', 3); rr(l + 12, top + h / 2 + 4, w - 24, h / 2 - 22, 3, '#bb8048', '#000', 3); ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.arc(l + w - 18, top + h / 2, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
        // two lamps
        for (let k = 0; k < 2; k++) {
          const on = solved(G.room * 2 + k), lx = x - 22 + k * 44, ly = top - 34;
          if (on) { ctx.fillStyle = 'rgba(255,230,100,.35)'; ctx.beginPath(); ctx.arc(lx, ly, 22 + Math.sin(t * 4) * 2, 0, Math.PI * 2); ctx.fill(); }
          ctx.fillStyle = on ? '#ffe14a' : '#555'; ctx.beginPath(); ctx.arc(lx, ly, 12, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#000'; ctx.stroke();
        }
        if (G.room === 2) txt('EXIT', x, top + 22, 18, '#ffe58a');
        break;
      }
      case 'fridge': {
        const open = solved(0);
        rr(l, top, w, h, 12, '#e8f1f5'); ctx.beginPath(); ctx.moveTo(l, top + 90); ctx.lineTo(l + w, top + 90); ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = '#9aa'; ctx.fillRect(l + w - 18, top + 30, 6, 40); ctx.fillRect(l + w - 18, top + 110, 6, 60);
        rr(l + 14, top + 108, 60, 40, 4, open ? '#7be08f' : '#20303a', '#000', 3);
        if (open) { emo('🧃', l + 44, top + 128, 26); } else for (let i = 0; i < 6; i++) emo(FRUITS[i], l + 22 + (i % 3) * 22, top + 120 + Math.floor(i / 3) * 18, 13);
        emo('🧲', l + 30, top + 40, 22); emo('🐸', l + 70, top + 50, 22);
        break;
      }
      case 'shelf': {
        for (let r = 0; r < 3; r++) {
          const y = top + 60 + r * 70;
          ctx.fillStyle = '#7a4f2a'; ctx.fillRect(l, y, w, 12); ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.strokeRect(l, y, w, 12);
          for (let i = 0; i < 7; i++) {
            const k = P.jarLayout[r * 7 + i]; if (!k) continue;
            const jx = l + 10 + i * 25, col = { r: '#e04a3f', b: '#3f7fe0', y: '#f2c932', g: '#4fb85a' }[k];
            rr(jx, y - 34, 20, 34, 4, col, '#000', 2.5); ctx.fillStyle = '#ddd'; ctx.fillRect(jx + 4, y - 40, 12, 6); ctx.strokeRect(jx + 4, y - 40, 12, 6);
          }
        }
        ctx.fillStyle = '#7a4f2a'; ctx.fillRect(l, top + 40, 8, 190); ctx.fillRect(l + w - 8, top + 40, 8, 190);
        break;
      }
      case 'cat': { ctx.fillStyle = '#c04a4a'; ctx.beginPath(); ctx.ellipse(x, b - 12, w / 2, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#000'; ctx.stroke(); emo('🐈', x, b - 42, 56); txt('z', x + 40, b - 70 - (t * 20 % 20), 16 + (t * 10 % 6), '#fff'); break; }
      case 'recipe': case 'scroll': case 'poster': {
        const paper = o.kind === 'poster' ? '#2a2f5e' : '#f7ecc8';
        ctx.save(); ctx.translate(x, top + h / 2); ctx.rotate(o.kind === 'recipe' ? -0.04 : 0.02);
        rr(-w / 2, -h / 2, w, h, 4, paper);
        if (o.kind === 'recipe') { emo('🥤', 0, -h / 2 + 26, 26); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#8a6a44'; ctx.fillRect(-w / 2 + 16, -10 + i * 20, w - 32, 4); } }
        else if (o.kind === 'scroll') { emo('🗺️', 0, -h / 2 + 26, 28); ctx.fillStyle = '#4a90c8'; ctx.fillRect(-40, -10, 80, 60); ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.strokeRect(-40, -10, 80, 60); ctx.fillStyle = '#c33'; for (const [r, c] of P.path) ctx.fillRect(-40 + c * 20 + 7, -10 + r * 12 + 4, 6, 5); }
        else { emo('🌙', 0, -h / 2 + 24, 26); for (let i = 0; i < 6; i++) emo(SYMS[i], -40 + (i % 3) * 40, 0 + Math.floor(i / 3) * 40, 18); }
        ctx.fillStyle = '#c33'; ctx.beginPath(); ctx.arc(0, -h / 2 + 4, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore(); break;
      }
      case 'cupboard': {
        const open = solved(1);
        rr(l, top, w, h, 6, '#9a6332');
        if (open) { ctx.fillStyle = '#3a2412'; ctx.fillRect(l + 10, top + 10, w - 20, h - 20); emo('🍪', x - 30, top + 60, 30); emo('🔑', x + 26, top + 120, 30); }
        else { ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, b); ctx.lineWidth = 4; ctx.strokeStyle = '#000'; ctx.stroke(); ['#e04a3f', '#3f7fe0', '#f2c932'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(l + 34 + i * 46, top + 60, 15, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 3; ctx.stroke(); }); ctx.fillStyle = '#ffd34a'; ctx.fillRect(x - 14, top + 110, 8, 30); ctx.fillRect(x + 6, top + 110, 8, 30); }
        break;
      }
      case 'stove': { rr(l, top + 40, w, h - 40, 6, '#5a5f6a'); rr(l + 10, top + 80, w - 20, 50, 4, '#2a2c33', '#000', 3); ctx.fillStyle = '#333'; ctx.fillRect(l + 20, top + 30, w - 40, 12); emo('🍳', x, top + 22, 40); break; }
      case 'clock': {
        const hr = solved(2) ? P.hours[P.clockSym] : ((lockUI.clock && lockUI.clock.h) || 12);
        ctx.fillStyle = '#8a5a2b'; ctx.beginPath(); ctx.moveTo(l - 6, top + 50); ctx.lineTo(x, top); ctx.lineTo(l + w + 6, top + 50); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#000'; ctx.stroke();
        rr(l, top + 48, w, h - 90, 6, '#a8703c');
        ctx.fillStyle = '#f7f0dc'; ctx.beginPath(); ctx.arc(x, top + 100, 40, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        const a = (hr % 12) / 12 * Math.PI * 2 - Math.PI / 2;
        ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, top + 100); ctx.lineTo(x + Math.cos(a) * 24, top + 100 + Math.sin(a) * 24); ctx.stroke();
        ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, top + 100); ctx.lineTo(x, top + 68); ctx.stroke();
        emo(SYMS[P.clockSym], x + 32, top + 138, 20);
        if (solved(2)) emo('🐦', x, top + 30 + Math.sin(t * 6) * 3, 26);
        ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 12, top + 158); ctx.lineTo(x - 12 + Math.sin(t * 3) * 8, b - 10); ctx.moveTo(x + 12, top + 158); ctx.lineTo(x + 12 - Math.sin(t * 3) * 8, b - 18); ctx.stroke();
        ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.arc(x - 12 + Math.sin(t * 3) * 8, b - 6, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        break;
      }
      case 'telescope': { ctx.strokeStyle = '#3a2a14'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, b - 80); ctx.lineTo(x - 40, b); ctx.moveTo(x, b - 80); ctx.lineTo(x + 40, b); ctx.moveTo(x, b - 80); ctx.lineTo(x, b); ctx.stroke(); emo('🔭', x, b - 110, 96); break; }
      case 'toybox': { rr(l, top + 30, w, h - 30, 6, '#d65a8a'); emo('🧸', x - 20, top + 22, 40); emo('🪀', x + 30, top + 30, 26); ctx.fillStyle = '#ffd34a'; ctx.fillRect(l, top + 50, w, 8); break; }
      case 'switches': {
        rr(l, top, w, h, 8, '#d9d4c7');
        const st = (lockUI.switches && lockUI.switches.s) || [0, 0, 0, 0, 0];
        for (let i = 0; i < 5; i++) {
          const up = solved(3) ? P.lit[i] : st[i], cx = l + 22 + i * 34;
          rr(cx - 11, top + 30, 22, 46, 3, up ? '#f2c932' : '#555', '#000', 3);
          ctx.fillStyle = '#fff'; ctx.fillRect(cx - 7, up ? top + 34 : top + 56, 14, 16); ctx.strokeRect(cx - 7, up ? top + 34 : top + 56, 14, 16);
          emo(ANI[i], cx, top + 96, 18);
        }
        if (solved(3)) { ctx.fillStyle = 'rgba(255,240,120,.25)'; ctx.fillRect(0, 0, SW, FLOOR); }
        break;
      }
      case 'horse': { const k = Math.sin(t * 2) * 0.12; ctx.save(); ctx.translate(x, b - 10); ctx.rotate(k); ctx.strokeStyle = '#6b3d1c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -120, 120, Math.PI * 0.35, Math.PI * 0.65); ctx.stroke(); emo('🐴', 0, -50, 80); ctx.restore(); break; }
      case 'pond': {
        ctx.fillStyle = '#3d86c6'; ctx.beginPath(); ctx.ellipse(x, b - 30, w / 2, 32, 0, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#1d4f7c'; ctx.stroke();
        for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? '#3f9a4a' : '#4fb85a'; ctx.beginPath(); ctx.ellipse(l + 40 + i * 33, b - 32 + Math.sin(i * 2 + t) * 4, 15, 7, 0, 0, Math.PI * 2); ctx.fill(); }
        if (solved(4)) emo('🐸', x + 110, b - 48, 30);
        emo('🪷', x - 90, b - 40, 22);
        break;
      }
      case 'statues': {
        P.statOrder.forEach((a, i) => { const cx = l + 28 + i * 55; rr(cx - 20, b - 50, 40, 50, 2, '#8d8a99', '#000', 3); emo(ANI[a], cx, b - 76, 34); emo(SHAPES[P.shapes[a]], cx, b - 26, 14); });
        break;
      }
      case 'flowers': { rr(l + 10, b - 40, 40, 40, 4, '#c0673a', '#000', 3); rr(l + 60, b - 40, 40, 40, 4, '#c0673a', '#000', 3); emo('🌷', l + 30, b - 62, 36); emo('🌻', l + 80, b - 66, 40); break; }
      case 'chest': {
        const open = solved(5);
        if (open) { ctx.fillStyle = 'rgba(255,220,80,.4)'; ctx.beginPath(); ctx.arc(x, top + 20, 70 + Math.sin(t * 5) * 6, 0, Math.PI * 2); ctx.fill(); rr(l, top - 30, w, 40, 10, '#8a5a2b'); emo('💎', x - 30, top + 20, 30); emo('🗝️', x + 26, top + 18, 30); }
        else rr(l, top, w, 50, 14, '#8a5a2b');
        rr(l, top + 45, w, h - 45, 4, '#9a6332'); ctx.fillStyle = '#ffd34a'; ctx.fillRect(l + 10, top + 45, 12, h - 45); ctx.fillRect(l + w - 22, top + 45, 12, h - 45);
        if (!open) { rr(x - 20, top + 34, 40, 34, 4, '#ffd34a', '#000', 3); ['🐸', '🐰', '🐻'].forEach((e, i) => emo(e, x - 40 + i * 40, top + 90, 16)); }
        break;
      }
      case 'mushroom': emo('🍄', x, b - 60, 110); break;
      default: break;
    }
  }

  // ---------- the player ----------
  function drawPlayer(t) {
    const x = player.x, sheet = img(walkSrc(MY_CHAR)), still = img(MY_SPRITE), S = 118;
    shadow(x, FEET, 64);
    ctx.imageSmoothingEnabled = false;
    if (sheet) {
      const row = player.dir < 0 ? 1 : player.dir > 0 ? 2 : 0;
      const moving = Math.abs(player.tx - player.x) > 2;
      const col = moving ? [0, 1, 2, 1][Math.floor(player.walk * 8) % 4] : 1;
      ctx.drawImage(sheet, col * 32, row * 32, 32, 32, x - S / 2, FEET - S + 6, S, S);
    } else if (still) ctx.drawImage(still, x - S / 2, FEET - S + 6, S, S);
    else emo('🙂', x, FEET - 50, 70);
    txt(me.game_name, x, FEET + 16, 15, '#fff');
  }

  // ---------- little helpers over objects: ✨ not looked at yet, 🔒 / ✅ on locks; arrows when the room goes on ----------
  const seenKey = o => G.room + G.view + o.kind;
  function drawMarks(objs, t) {
    for (const o of objs) {
      if (o.kind === 'window') continue;
      const top = o.b - o.h, bob = Math.sin(t * 3 + o.x) * 5;
      const li = LOCK_ID[o.kind];
      if (li != null && PUZ[li].lock === G.view) {
        const done = solved(li);
        rr(o.x + o.w / 2 - 22, top - 8, 34, 30, 8, done ? '#2f7a46' : 'rgba(20,16,36,.8)', '#000', 3);
        emo(done ? '✅' : '🔒', o.x + o.w / 2 - 5, top + 7, 18);
      }
      if (!G.seen.has(seenKey(o))) {
        ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 5 + o.x);
        emo('✨', o.x, top - 18 + bob, 26);
        ctx.globalAlpha = 1;
      }
    }
    if (VIEW < SW) {
      const pulse = 0.55 + 0.35 * Math.sin(t * 4);
      ctx.globalAlpha = pulse;
      if (camX > 8) { rr(camX + 4, FLOOR - 70, 34, 56, 8, 'rgba(20,16,36,.7)', '#000', 3); txt('◀', camX + 21, FLOOR - 42, 24, '#fff'); }
      if (camX < SW - VIEW - 8) { rr(camX + VIEW - 38, FLOOR - 70, 34, 56, 8, 'rgba(20,16,36,.7)', '#000', 3); txt('▶', camX + VIEW - 21, FLOOR - 42, 24, '#fff'); }
      ctx.globalAlpha = 1;
    }
  }

  // ---------- particles ----------
  const parts = [];
  function burst(x, y, n, colors) {
    for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - 0.5) * 420, vy: -Math.random() * 420 - 60, life: 1 + Math.random() * 0.6, c: colors[i % colors.length], r: 4 + Math.random() * 4 });
  }
  function drawParts(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.vy += 700 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      ctx.globalAlpha = Math.min(1, p.life); ctx.fillStyle = p.c; ctx.fillRect(p.x - p.r / 2, p.y - p.r / 2, p.r, p.r);
    }
    ctx.globalAlpha = 1;
  }

  // ---------- frame ----------
  let last = performance.now(), fade = 0, fadeTo = null;
  function fadeThen(fn) { fadeTo = fn; setTimeout(() => { if (fadeTo === fn) { fadeTo = null; fade = 1; fn(); } }, 380); }
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = now / 1000;
    if (G.P && (mode === 'solo' || (mode === 'online' && started) || mode === 'online-over')) {
      // walk
      const d = player.tx - player.x;
      if (Math.abs(d) > 2) {
        const step = Math.sign(d) * Math.min(Math.abs(d), 380 * dt);
        player.x += step; player.dir = Math.sign(d); player.walk += dt;
        if (Math.floor(player.walk * 4) !== Math.floor((player.walk - dt) * 4)) sStep();
      } else if (player.target) { const o = player.target; player.target = null; player.dir = 0; openObj(o); }
      else player.dir = 0;
      // room change fade
      if (fadeTo) fade = Math.min(1, fade + dt * 3);
      else fade = Math.max(0, fade - dt * 2.5);
      const camGoal = Math.max(0, Math.min(SW - VIEW, player.x - VIEW / 2));
      camX = VIEW >= SW ? 0 : camX + (camGoal - camX) * Math.min(1, dt * 6);
      ctx.setTransform(scale * DPR, 0, 0, scale * DPR, -camX * scale * DPR, 0);
      drawRoom(t);
      const objs = objsNow();
      objs.filter(o => o.b <= FLOOR).forEach(o => drawObj(o, t));
      objs.filter(o => o.b > FLOOR && o.kind === 'pond').forEach(o => drawObj(o, t));
      objs.filter(o => o.b > FLOOR && o.kind !== 'pond' && o.b <= FEET).forEach(o => drawObj(o, t));
      drawPlayer(t);
      drawMarks(objs, t);
      drawParts(dt);
      // room name
      txt(tr('es.r' + G.room) + ' · ' + sideName(G.view), Math.max(camX + 14, G.view === 'A' ? 16 : 62), 24, 18, '#fff', 'left');
      if (fade > 0) { ctx.fillStyle = `rgba(0,0,0,${fade})`; ctx.fillRect(0, 0, SW, SH); }
      if (!G.over) $('timeText').textContent = '⏱ ' + fmt(elapsed()) + ' · ' + tr('es.roomN', { n: G.room + 1 });
      if (!G.over && Date.now() - G.stuckT > 90000) $('hintBtn').classList.add('nudge');
    }
    requestAnimationFrame(frame);
  }

  // ---------- input ----------
  function stagePos(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / scale + camX, y: (e.clientY - r.top) / scale }; }
  function hitObj(p) {
    const objs = objsNow().slice().sort((a, b) => b.b - a.b);
    return objs.find(o => p.x >= o.x - o.w / 2 && p.x <= o.x + o.w / 2 && p.y >= o.b - o.h && p.y <= o.b);
  }
  const clampX = x => Math.max(G.view === 'A' ? 60 : 110, Math.min(G.view === 'A' ? SW - 110 : SW - 60, x));
  cv.addEventListener('pointerdown', e => {
    if (!G.P || !(mode === 'solo' || mode === 'online') || fadeTo || anyOverlay()) return;
    const p = stagePos(e), o = hitObj(p);
    if (o) { goTo(o); return; }
    const edge = VIEW < SW ? (p.x - camX < 48 ? -1 : p.x - camX > VIEW - 48 ? 1 : 0) : 0;
    if (edge) { player.tx = clampX(player.x + edge * 260); player.target = null; return; }
    if (p.y > FLOOR - 20) { player.tx = clampX(p.x); player.target = null; }
  });
  function goTo(o) {
    player.tx = clampX(o.x); player.target = o; sClick();
    if (mode === 'online' && o.kind !== 'window') sendPos(o.kind);
  }
  const anyOverlay = () => !$('zoom').hidden || !$('hints').hidden || !$('help').hidden || !$('result').hidden || !$('menu').hidden || !$('wait').hidden;
  window.addEventListener('keydown', e => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'Escape') { ['zoom', 'hints', 'help'].forEach(id => { $(id).hidden = true; }); return; }
    if (!(mode === 'solo' || mode === 'online') || anyOverlay()) return;
    if (e.key === 'ArrowLeft' || e.key === 'a') { player.tx = clampX(player.x - 120); player.target = null; }
    else if (e.key === 'ArrowRight' || e.key === 'd') { player.tx = clampX(player.x + 120); player.target = null; }
    else if (e.key === 'Enter' || e.key === ' ' || e.key === 'e') {
      e.preventDefault();
      const objs = objsNow(); let best = null;
      for (const o of objs) if (!best || Math.abs(o.x - player.x) < Math.abs(best.x - player.x)) best = o;
      if (best) goTo(best);
    }
  });

  // ---------- close-ups ----------
  function zoom(title, html) {
    // on an unsolved lock: say where its clue is (and, alone, a button to crawl there)
    const li = G.cur ? LOCK_ID[G.cur.kind] : null;
    if (li != null && !solved(li) && PUZ[li].lock === G.view) {
      const other = PUZ[li].clue;
      html += `<p class="hint" style="margin:10px 0 0">${esc(tr('es.clueWhere', { side: sideName(other), obj: oName(PUZ[li].clueObj) }))}</p>` +
        (mode === 'solo' ? `<button class="btn ghost" id="zGoClue" type="button" style="margin-top:6px">${esc(tr('es.crawl', { side: sideName(other) }))}</button>` : '');
    }
    $('zTitle').textContent = title; $('zBody').innerHTML = html; $('zoom').hidden = false;
    const go = $('zGoClue'); if (go) go.onclick = () => { $('zoom').hidden = true; swapSide(); };
  }
  $('zClose').onclick = () => { $('zoom').hidden = true; };
  $('zoom').addEventListener('pointerdown', e => { if (e.target === $('zoom')) $('zoom').hidden = true; });
  const oName = k => tr('es.o.' + k);
  function badShake(msg) {
    const box = $('zoom').querySelector('.box'); box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
    const m = $('zBody').querySelector('.badmsg'); if (m) m.textContent = msg || tr('es.wrong');
    kit.bad();
  }
  function openObj(o) {
    const P = G.P, k = o.kind;
    G.seen.add(seenKey(o)); G.cur = o;
    if (k === 'window') {
      if (mode === 'solo') {
        const other = G.view === 'A' ? 'B' : 'A';
        zoom(oName('flap'), `<p class="zline">${esc(tr('es.windowSolo'))}</p><button class="btn gold wide" id="zCrawl">${esc(tr('es.crawl', { side: sideName(other) }))}</button>`);
        $('zCrawl').onclick = () => { $('zoom').hidden = true; swapSide(); };
      } else zoom(oName('window'), `<p class="zline">${esc(tr('es.windowOnline', { name: friend.name || '?' }))}</p>`);
      return;
    }
    if (k === 'door') {
      const lamps = [0, 1].map(i => solved(G.room * 2 + i) ? '💡' : '⚫');
      zoom(oName('door'), `<p class="zline" style="font-size:34px">${lamps.join(' ')}</p><p class="zline">${esc(tr(roomDone(G.room) ? 'es.doorOpen' : 'es.doorLocked'))}</p>`);
      return;
    }
    if (['cat', 'stove', 'toybox', 'horse', 'flowers', 'mushroom'].includes(k)) { zoom(oName(k), `<p class="zline">${esc(tr('es.d.' + k))}</p>`); kit.pop(); return; }
    const li = LOCK_ID[k];
    if (li != null && solved(li)) { zoom(oName(k), `<p class="okmsg">${esc(tr('es.alreadyOpen'))}</p>` + solvedView(k)); return; }
    switch (k) {
      case 'recipe':
        zoom(oName(k), `<div class="paper"><h4>${esc(tr('es.recipeT'))}</h4><p style="margin:0 0 6px">${esc(tr('es.recipeHow'))}</p>${P.fruits.map((f, i) => `<div class="big2">${i + 1}. ${FRUITS[f]}</div>`).join('')}</div>`); break;
      case 'fridge': {
        const ui = lockUI.fridge || (lockUI.fridge = { seq: [] });
        const render = () => {
          zoom(oName(k), `<p class="zline">${esc(tr('es.fridgeHow'))}</p><div class="slots">${[0, 1, 2, 3].map(i => `<span>${ui.seq[i] != null ? FRUITS[ui.seq[i]] : ''}</span>`).join('')}</div>
            <div class="pad">${FRUITS.map((f, i) => `<button class="btn emobtn" data-f="${i}">${f}</button>`).join('')}</div>
            <p class="badmsg"></p><button class="btn ghost" id="zClr">${esc(tr('es.clear'))}</button>`);
          $('zBody').querySelectorAll('[data-f]').forEach(b => { b.onclick = () => {
            if (ui.seq.length >= 4) return;
            ui.seq.push(+b.dataset.f); beep(500 + ui.seq.length * 90, 0.08, 'square', 0.05);
            if (ui.seq.length === 4) {
              const ok = ui.seq.every((v, i) => v === P.fruits[i]);
              if (ok) { solve(0); render(); } else { setTimeout(() => { ui.seq = []; render(); badShake(); }, 250); }
            }
            render();
          }; });
          $('zClr').onclick = () => { ui.seq = []; render(); };
        };
        render(); break;
      }
      case 'shelf':
        zoom(oName(k), `<p class="zline">${esc(tr('es.shelfHow'))}</p><div class="shelf">${[0, 1, 2].map(r => `<div class="rowj" style="grid-template-columns:repeat(7,1fr)">${P.jarLayout.slice(r * 7, r * 7 + 7).map(j => j ? `<div class="jar j${j}"></div>` : '<div></div>').join('')}</div>`).join('')}</div>`); break;
      case 'cupboard': {
        const ui = lockUI.cupboard || (lockUI.cupboard = { d: [0, 0, 0] });
        const cols = [['🔴', '#e04a3f'], ['🔵', '#3f7fe0'], ['🟡', '#f2c932']];
        const render = () => {
          zoom(oName(k), `<p class="zline">${esc(tr('es.cupHow'))}</p><div class="dials">${cols.map(([e, c], i) => `<div class="dial"><span class="lab">${e}</span><button class="btn" data-u="${i}">▲</button><div class="face" style="border-color:${c};border-width:5px">${ui.d[i]}</div><button class="btn" data-dn="${i}">▼</button></div>`).join('')}</div>
            <p class="badmsg"></p><button class="btn gold wide" id="zOpen">${esc(tr('es.openBtn'))}</button>`);
          $('zBody').querySelectorAll('[data-u]').forEach(b => { b.onclick = () => { ui.d[+b.dataset.u] = (ui.d[+b.dataset.u] + 1) % 10; sClick(); render(); }; });
          $('zBody').querySelectorAll('[data-dn]').forEach(b => { b.onclick = () => { ui.d[+b.dataset.dn] = (ui.d[+b.dataset.dn] + 9) % 10; sClick(); render(); }; });
          $('zOpen').onclick = () => { if (ui.d[0] === P.jars.r && ui.d[1] === P.jars.b && ui.d[2] === P.jars.y) { solve(1); openObj(o); } else badShake(); };
        };
        render(); break;
      }
      case 'poster':
        zoom(oName(k), `<div class="paper" style="background:#2a2f5e;color:#fff"><h4>${esc(tr('es.posterT'))}</h4><p style="margin:0 0 8px">${esc(tr('es.posterHow'))}</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${SYMS.map((s, i) => `<div class="big2" style="font-size:24px">${s} = ${P.hours[i]}</div>`).join('')}</div></div>`); break;
      case 'clock': {
        const ui = lockUI.clock || (lockUI.clock = { h: 12 });
        const render = () => {
          const a = (ui.h % 12) / 12 * 360;
          const nums = [...Array(12)].map((_, i) => { const n = i + 1, an = n / 12 * Math.PI * 2 - Math.PI / 2; return `<text x="${100 + Math.cos(an) * 74}" y="${106 + Math.sin(an) * 74}" font-size="20" text-anchor="middle" font-weight="bold" fill="#3a2a14">${n}</text>`; }).join('');
          zoom(oName(k), `<p class="zline">${esc(tr('es.clockHow'))} <span style="font-size:34px">${SYMS[P.clockSym]}</span></p>
            <div class="clockWrap"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="95" fill="#f7f0dc" stroke="#000" stroke-width="6"/>${nums}
            <line x1="100" y1="100" x2="100" y2="38" stroke="#000" stroke-width="9" stroke-linecap="round" transform="rotate(${a} 100 100)"/><circle cx="100" cy="100" r="8"/></svg></div>
            <div class="row" style="max-width:320px;margin:0 auto"><button class="btn" id="zL">◀</button><button class="btn" disabled style="flex:1.4">${esc(tr('es.oclock', { h: ui.h }))}</button><button class="btn" id="zR">▶</button></div>
            <p class="badmsg"></p><button class="btn gold wide" id="zRing">${esc(tr('es.ring'))}</button>`);
          $('zL').onclick = () => { ui.h = (ui.h + 10) % 12 + 1; sClick(); render(); };
          $('zR').onclick = () => { ui.h = ui.h % 12 + 1; sClick(); render(); };
          $('zRing').onclick = () => { if (ui.h === P.hours[P.clockSym]) { solve(2); openObj(o); } else badShake(); };
        };
        render(); break;
      }
      case 'telescope': {
        const pos = [[50, 20], [80, 42], [68, 76], [30, 76], [20, 42]];
        zoom(oName(k), `<p class="zline">${esc(tr('es.scopeHow'))}</p><div class="sky">${P.starOrder.map((a, i) => `<span class="${P.lit[a] ? 'lit' : 'dim'}" style="left:${pos[i][0]}%;top:${pos[i][1]}%">${ANI[a]}<i>${P.lit[a] ? '✨' : '·'}</i></span>`).join('')}</div>`); break;
      }
      case 'switches': {
        const ui = lockUI.switches || (lockUI.switches = { s: [0, 0, 0, 0, 0] });
        const render = () => {
          zoom(oName(k), `<p class="zline">${esc(tr('es.swHow'))}</p><div class="switches">${ANI.map((a, i) => `<div class="sw"><button class="${ui.s[i] ? 'up' : ''}" data-s="${i}" aria-label="${a}"></button>${a}</div>`).join('')}</div>
            <p class="badmsg"></p><button class="btn gold wide" id="zLever">${esc(tr('es.lever'))}</button>`);
          $('zBody').querySelectorAll('[data-s]').forEach(b => { b.onclick = () => { ui.s[+b.dataset.s] ^= 1; beep(ui.s[+b.dataset.s] ? 900 : 600, 0.04, 'square', 0.05); render(); }; });
          $('zLever').onclick = () => { if (ui.s.every((v, i) => !!v === P.lit[i])) { solve(3); openObj(o); } else badShake(); };
        };
        render(); break;
      }
      case 'scroll': {
        const step = {}; P.path.forEach(([r, c], i) => { step[r + ',' + c] = i + 1; });
        let cells = '';
        for (let r = 0; r < PR; r++) for (let c = 0; c < PC; c++) { const s = step[r + ',' + c]; cells += `<span class="${s === 1 ? 'st' : ''}">${s ? (s === 1 ? '1' : s) : ''}</span>`; }
        zoom(oName(k), `<div class="paper"><h4>${esc(tr('es.mapT'))}</h4><p style="margin:0">${esc(tr('es.exit'))}</p><div class="grid" style="grid-template-columns:repeat(${PC},1fr);max-width:240px">${cells}</div><p style="margin:0">${esc(tr('es.shore'))}</p><p style="margin:4px 0 0;font-size:14px">${esc(tr('es.mapHow'))}</p></div>`); break;
      }
      case 'pond': {
        const ui = lockUI.pond || (lockUI.pond = { i: -1 });
        const render = msg => {
          let cells = '';
          const cur = ui.i >= 0 ? P.path[ui.i] : null;
          for (let r = 0; r < PR; r++) for (let c = 0; c < PC; c++) {
            const here = cur && cur[0] === r && cur[1] === c;
            const done = P.path.slice(0, Math.max(0, ui.i)).some(([pr, pc]) => pr === r && pc === c);
            cells += `<button class="${here ? 'here' : done ? 'done' : 'pad1'}" data-r="${r}" data-c="${c}">${here ? '🐸' : '🪷'}</button>`;
          }
          zoom(oName(k), `<p class="zline">${esc(tr('es.pondHow'))}</p><div class="shore">${esc(tr('es.exit'))}</div><div class="grid" style="grid-template-columns:repeat(${PC},1fr);max-width:260px">${cells}</div><div class="shore">${ui.i < 0 ? '🐸 ' : ''}${esc(tr('es.shore'))}</div><p class="badmsg">${msg ? esc(msg) : ''}</p>`);
          $('zBody').querySelectorAll('[data-r]').forEach(b => { b.onclick = () => {
            const r = +b.dataset.r, c = +b.dataset.c, cur2 = ui.i >= 0 ? P.path[ui.i] : null;
            const near = cur2 ? Math.abs(cur2[0] - r) + Math.abs(cur2[1] - c) === 1 : r === PR - 1;
            if (!near) { render(tr('es.far')); return; }
            const nx = P.path[ui.i + 1];
            if (nx && nx[0] === r && nx[1] === c) {
              ui.i++; sHop();
              if (ui.i === P.path.length - 1) { solve(4); openObj(o); return; }
              render();
            } else { ui.i = -1; sSplash(); render(); badShake(tr('es.splash')); }
          }; });
        };
        render(); break;
      }
      case 'statues':
        zoom(oName(k), `<p class="zline">${esc(tr('es.statHow'))}</p><div class="statues">${P.statOrder.map(a => `<div class="statue">${ANI[a]}<b>${SHAPES[P.shapes[a]]}</b></div>`).join('')}</div>`); break;
      case 'chest': {
        const ui = lockUI.chest || (lockUI.chest = { d: [0, 0, 0] });
        const render = () => {
          zoom(oName(k), `<p class="zline">${esc(tr('es.chestHow'))}</p><div class="dials">${[0, 1, 2].map(i => `<div class="dial"><span class="lab">${ANI[i]}</span><button class="btn" data-u="${i}">▲</button><div class="face">${SHAPES[ui.d[i]]}</div><button class="btn" data-dn="${i}">▼</button></div>`).join('')}</div>
            <p class="badmsg"></p><button class="btn gold wide" id="zOpen">${esc(tr('es.openBtn'))}</button>`);
          $('zBody').querySelectorAll('[data-u]').forEach(b => { b.onclick = () => { ui.d[+b.dataset.u] = (ui.d[+b.dataset.u] + 1) % 5; sClick(); render(); }; });
          $('zBody').querySelectorAll('[data-dn]').forEach(b => { b.onclick = () => { ui.d[+b.dataset.dn] = (ui.d[+b.dataset.dn] + 4) % 5; sClick(); render(); }; });
          $('zOpen').onclick = () => { if ([0, 1, 2].every(i => ui.d[i] === P.shapes[i])) { solve(5); openObj(o); } else badShake(); };
        };
        render(); break;
      }
      default: break;
    }
  }
  function solvedView(k) {
    const P = G.P;
    const m = { fridge: '🧃🍓🍌', cupboard: `🔴${P.jars.r} 🔵${P.jars.b} 🟡${P.jars.y}`, clock: `${SYMS[P.clockSym]} = ${P.hours[P.clockSym]} 🐦`, switches: P.lit.map((v, i) => v ? ANI[i] : '').join(' ') + ' 💡', pond: '🐸🏁', chest: '💎🗝️' }[k] || '';
    return `<p class="zline" style="font-size:30px">${m}</p>`;
  }

  // ---------- solving ----------
  function solve(i) {
    if (solved(i)) return;
    G.mask |= 1 << i; G.stuckT = Date.now(); $('hintBtn').classList.remove('nudge');
    kit.good(); burst(SW / 2, 200, 40, ['#ffe14a', '#8fe3a2', '#ff9ad5', '#9ad0ff']);
    setTimeout(() => { const m = $('zBody').querySelector('.badmsg'); if (m) { m.className = 'okmsg'; m.textContent = tr('es.opened'); } }, 0);
    sysChat(tr('es.opened') + ' (' + oName(PUZ[i].lockObj) + ')');
    sendState();
    checkRoom();
    renderPanel();
  }
  function mergeMask(m) {
    const before = G.mask;
    G.mask |= (m & 63);
    if (G.mask !== before) {
      G.stuckT = Date.now(); $('hintBtn').classList.remove('nudge');
      for (let i = 0; i < 6; i++) if ((G.mask >> i & 1) && !(before >> i & 1)) { sysChat(tr('es.opened') + ' (' + oName(PUZ[i].lockObj) + ')'); kit.ding(); }
      checkRoom(); renderPanel();
    }
  }
  function checkRoom() {
    if (G.advancing || G.over) return;
    if (!roomDone(G.room)) return;
    G.advancing = 1; sDoor(); sysChat(tr('es.roomDone'));
    const tok = G.t0;
    setTimeout(() => {
      if (tok !== G.t0 || !(mode === 'solo' || mode === 'online')) return;
      if (G.room >= 2) { escapeDone(); return; }
      fadeThen(() => {
        G.room++; G.advancing = 0; G.stuckT = Date.now(); player.x = player.tx = G.view === 'A' ? 300 : 660; player.target = null; $('zoom').hidden = true;
        renderPanel(); checkRoom();
      });
    }, 1800);
  }
  function escapeDone() {
    G.over = true; G.tEnd = Date.now(); G.advancing = 0;
    const sec = elapsed(), hints = G.myHints + G.friendHints;
    const stars = hints === 0 ? 3 : hints <= 2 ? 2 : 1;
    const isNew = saveBest(mode === 'solo' ? 'solo' : 'duo', sec);
    kit.fanfare(); for (let i = 0; i < 4; i++) setTimeout(() => burst(200 + i * 180, 120, 50, ['#ffe14a', '#8fe3a2', '#ff9ad5', '#9ad0ff', '#fff']), i * 250);
    $('zoom').hidden = true; $('hints').hidden = true;
    setTimeout(() => {
      $('resultText').textContent = tr('es.escaped');
      $('resultStars').textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
      $('resultNote').innerHTML = esc(tr('es.time', { t: fmt(sec) })) + ' · ' + esc(tr('es.hintsUsed', { n: hints })) + (isNew ? '<br><b>' + esc(tr('es.newBest')) + '</b>' : '');
      $('againBtn').disabled = false; $('againBtn').hidden = false;
      show('result');
    }, 1400);
    renderPanel();
  }

  // ---------- hints ----------
  $('hintBtn').onclick = () => {
    G.stuckT = Date.now(); $('hintBtn').classList.remove('nudge');
    const list = [0, 1].map(k => G.room * 2 + k).filter(i => !solved(i));
    const render = () => {
      $('hintList').innerHTML = list.length ? list.map(i => {
        const p = PUZ[i], lv = G.hintLv[i];
        return `<div class="hintItem"><b>${esc(oName(p.lockObj))}</b> · <i>${esc(tr('es.lockOn', { side: sideName(p.lock) }))}</i>
          ${lv >= 1 ? `<p>1. ${esc(tr('es.h' + i + 'a'))}</p>` : ''}${lv >= 2 ? `<p>2. ${esc(tr('es.h' + i + 'b'))}</p>` : ''}
          ${lv < 2 ? `<button class="btn small gold" data-h="${i}">${esc(tr('es.hintMore', { n: lv + 1 }))}</button>` : ''}</div>`;
      }).join('') : `<p>${esc(tr('es.noHint'))}</p>`;
      $('hintList').querySelectorAll('[data-h]').forEach(b => { b.onclick = () => { G.hintLv[+b.dataset.h]++; G.myHints++; kit.pop(); sendState(); render(); }; });
    };
    render(); $('hints').hidden = false;
  };
  $('hintClose').onclick = () => { $('hints').hidden = true; };

  // ---------- solo: crawl to the other side ----------
  function swapSide() {
    if (mode !== 'solo' || fadeTo) return;
    kit.whoosh();
    fadeThen(() => { G.view = G.view === 'A' ? 'B' : 'A'; player.x = player.tx = G.view === 'A' ? SW - 130 : 130; player.target = null; camX = Math.max(0, Math.min(SW - VIEW, player.x - VIEW / 2)); renderPanel(); });
  }
  $('swapBtn').onclick = swapSide;

  // ---------- panel: progress, friend, chat ----------
  const QUICK = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];
  function renderPanel() {
    $('prog').innerHTML = [0, 1, 2].map(r => `<span class="rm ${r === G.room ? 'on' : ''} ${roomDone(r) ? 'done' : ''}">${tr('es.r' + r).split(' ')[0]} ${roomDone(r) ? '✅' : (solved(r * 2) ? '💡' : '⚫') + (solved(r * 2 + 1) ? '💡' : '⚫')}</span>`).join('') +
      `<span style="flex:1;text-align:right;font-size:13px">${esc(tr('es.youAre', { side: sideName(G.view) }))}</span>`;
    const online = mode === 'online';
    $('chatLog').hidden = !online; $('quick').hidden = !online; $('chatForm').hidden = !online; $('friendLine').hidden = !online;
    $('soloBox').hidden = online;
    if (!online) {
      const other = G.view === 'A' ? 'B' : 'A';
      $('soloBox').innerHTML = `<p style="margin:4px 0">${esc(tr('es.soloTip'))}</p><button class="btn gold" id="soloSwap">${esc(tr('es.crawl', { side: sideName(other) }))}</button>`;
      $('soloSwap').onclick = swapSide;
    } else {
      $('friendLine').textContent = friend.name ? (friend.obj ? tr('es.friendAt', { name: friend.name, obj: friend.obj }) : tr('es.friendHere', { name: friend.name })) : '';
    }
  }
  function renderQuick() {
    $('quick').innerHTML = QUICK.map(q => `<button class="btn ghost" type="button" data-q="${q}">${esc(tr('es.' + q))}</button>`).join('');
    $('quick').querySelectorAll('[data-q]').forEach(b => { b.onclick = () => sendChat({ q: b.dataset.q }); });
    $('chatIn').placeholder = tr('es.chatPh');
  }
  const chatLines = [];
  function addChat(who, text, cls) {
    chatLines.push({ who, text, cls });
    if (chatLines.length > 40) chatLines.shift();
    const log = $('chatLog');
    log.innerHTML = chatLines.map(c => `<div class="m ${c.cls || ''}">${c.who ? `<b>${esc(c.who)}:</b> ` : ''}${esc(c.text)}</div>`).join('');
    log.scrollTop = log.scrollHeight;
  }
  const sysChat = s => { if (mode === 'online') addChat('', s, 'sys'); };
  let lastChat = 0;
  function sendChat(m) {
    if (mode !== 'online' || !net || !friend.name) return;
    const now = Date.now();
    if (now - lastChat < 700) { VALPParty.toast(tr('es.slow')); return; }
    lastChat = now;
    net.send('chat', m, [friend.name]);
    const text = m.q ? tr('es.' + m.q) : m.t;
    addChat(me.game_name, text, 'me');
  }
  $('chatForm').onsubmit = e => {
    e.preventDefault();
    const v = $('chatIn').value.replace(/\s+/g, ' ').trim().slice(0, 60);
    if (!v) return;
    $('chatIn').value = '';
    sendChat({ t: window.VALPFilter ? VALPFilter.clean(v) : v });   // 🙊 word filter
  };
  function gotChat(m) {
    let text = '';
    if (m && typeof m.q === 'string' && QUICK.includes(m.q)) text = tr('es.' + m.q);
    else if (m && typeof m.t === 'string') text = m.t.replace(/\s+/g, ' ').trim().slice(0, 60);
    if (text && window.VALPFilter) text = VALPFilter.clean(text);   // 🙊 word filter
    if (!text) return;
    addChat(friend.name, text);
    friend.say = text; friend.sayT = performance.now() / 1000;
    sMsg();
    if (lay === 'short' && !drawerOpen) $('unread').hidden = false;
  }

  // ---------- starting a game ----------
  function begin(seed, side, isSolo) {
    G.seed = seed >>> 0; G.P = makePuzzles(G.seed); G.room = 0; G.mask = 0; G.mySide = side; G.view = side;
    G.hintLv = [0, 0, 0, 0, 0, 0]; G.myHints = 0; G.friendHints = 0; G.t0 = Date.now(); G.over = false; G.advancing = 0;
    G.seen = new Set(); G.stuckT = Date.now(); $('hintBtn').classList.remove('nudge');
    for (const k in lockUI) delete lockUI[k];
    player.x = player.tx = side === 'A' ? 330 : 630; player.target = null; fade = 1; fadeTo = null; camX = Math.max(0, Math.min(SW - VIEW, player.x - VIEW / 2));
    mode = isSolo ? 'solo' : 'online';
    show(null); $('topbar').hidden = false; $('swapBtn').hidden = !isSolo;
    ['zoom', 'hints', 'help'].forEach(id => { $(id).hidden = true; });
    layout(); renderQuick(); renderPanel();
    if (!isSolo) { chatLines.length = 0; addChat('', tr('es.youAre', { side: sideName(side) }), 'sys'); }
    kit.go();
  }
  $('soloBtn').onclick = () => { trackLobby(); begin(Math.floor(Math.random() * 2 ** 31), 'A', true); trackLobby(); };

  function toMenu() {
    if (mode === 'online' || room) leaveRoom(true);
    mode = 'menu'; started = false; G.over = false;
    $('topbar').hidden = true; ['zoom', 'hints', 'result'].forEach(id => { $(id).hidden = true; });
    show('menu'); showRecord(); layout();
    trackLobby(); renderLobby();
  }
  $('menuBtn').onclick = toMenu;
  $('leaveBtn').onclick = toMenu;
  $('againBtn').onclick = () => {
    if (mode === 'solo') { begin(Math.floor(Math.random() * 2 ** 31), 'A', true); return; }
    if (mode === 'online' && net) wantAgain();
  };
  $('helpBtn').onclick = $('helpBtn2').onclick = () => { $('help').hidden = false; };
  $('helpClose').onclick = () => { $('help').hidden = true; };

  // ---------- online: lobby ----------
  let lobby = null, lobbyReady = false, myRoomId = null, started = false;
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'online' && isHost && myRoomId && !started;
    lobby.track({ name: me.game_name, sprite: MY_SPRITE, room: open ? myRoomId : null, busy: mode !== 'menu' }).catch(() => {});
  }
  function lobbyList() { return lobby ? Object.values(lobby.presenceState()).map(a => a[a.length - 1]).filter(x => x && x.name && x.name !== me.game_name) : []; }
  function renderLobby() {
    if (!lobby) return;
    const list = lobbyList(), seen = new Set(), ul = $('lobbyList');
    ul.innerHTML = '';
    let rooms = 0;
    list.sort((a, b) => (b.room ? 1 : 0) - (a.room ? 1 : 0)).forEach(x => {
      if (seen.has(x.name)) return; seen.add(x.name);
      const li = document.createElement('li');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.room ? tr('es.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(x.room ? '🗝️ 1/2 · ' + x.room : tr(x.busy ? 'es.playing' : 'es.looking'))}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('es.join');
        b.disabled = mode !== 'menu';
        b.onclick = () => startOnline(false, x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = tr(rooms ? 'es.openRooms' : (seen.size ? 'es.noRooms' : 'es.nobody'));
  }
  let wantedCode = VALPParty.wantedRoom();
  function setupLobby() {
    lobby = sb.channel('esc-lobby', { config: { presence: { key: me.game_name } } });
    lobby.on('presence', { event: 'sync' }, () => { if (mode === 'menu') renderLobby(); if (wantedCode) tryCode(wantedCode, false); })
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); if (wantedCode) { const c = wantedCode; $('lobbyHint').textContent = tr('es.lookFor', { c }); setTimeout(() => { if (wantedCode === c) { wantedCode = ''; $('lobbyHint').textContent = tr('es.noCode', { c }); } }, 6000); } }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('es.offline');
      });
  }
  function tryCode(code, sayMissing) {
    if (mode !== 'menu') return;
    const host = lobbyList().find(x => x.room === code);
    if (host) { wantedCode = ''; startOnline(false, code, host.name); }
    else if (sayMissing) $('lobbyHint').textContent = tr('es.noCode', { c: code });
  }
  $('codeGo').onclick = () => { const c = VALPParty.cleanCode($('codeIn').value); if (c) tryCode(c, true); };
  $('codeIn').addEventListener('keydown', e => { if (e.key === 'Enter') $('codeGo').click(); });
  $('createRoom').onclick = () => { if (mode === 'menu') startOnline(true, VALPParty.newCode(lobbyList().map(x => x.room).filter(Boolean)), me.game_name); };
  $('waitCancel').onclick = toMenu;
  $('shareBtn').onclick = () => { if (myRoomId) VALPParty.share(myRoomId); };

  // ---------- online: a room ----------
  let room = null, net = null, isHost = false, hostName = null, sawHost = false;
  let gameNo = 0, iWant = false, theyWant = false, connectTimer = null, startTimer = null, okGot = false, curSeed = 0;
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
    if (!started) {
      $('waitList').innerHTML = people.slice(0, 2).map(x =>
        `<li>${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.name)}${x.name === me.game_name ? esc(tr('es.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(tr('es.host')) : ''}</i></span></li>`).join('');
      if (isHost) {
        const guest = people.find(x => x.name !== me.game_name);
        if (guest) { friend.name = guest.name; friend.sprite = guest.sprite || spriteOf(null, null); friend.char = guest.c || 'guest_boy'; hostStart(); }
      } else if (sawHost && !people.some(x => x.name === hostName)) backToMenu(tr('es.closed'));
      else if (sawHost) $('waitText').textContent = tr('es.joining', { name: hostName });
    }
  }
  function backToMenu(msg) { toMenu(); if (msg) $('lobbyHint').textContent = msg; }

  function startOnline(host, roomId, hName) {
    mode = 'online'; isHost = host; started = false; sawHost = false; hostName = hName; gameNo = 0; okGot = false;
    friend.name = host ? '' : hName; friend.sprite = ''; friend.obj = ''; friend.say = '';
    myRoomId = host ? roomId : null;
    const joinedAt = Date.now();
    $('waitList').innerHTML = '';
    $('waitText').textContent = host ? tr('es.open') : tr('es.joining', { name: hName });
    $('codeBox').hidden = !host; $('codeText').textContent = roomId;
    show('wait'); layout();
    room = sb.channel('esc-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    net = VALPNet.attach(r, { me: me.game_name, host: hostName });
    net.on('start', (m, from) => {
      if (r !== room || isHost || !m || from !== hostName) return;
      if (!Array.isArray(m.names) || !m.names.includes(me.game_name)) { backToMenu(tr('es.full')); return; }
      net.send('ok', { g: m.g }, [hostName]);
      if (started && m.g === gameNo) return;
      friend.sprite = m.sp || ''; friend.char = m.c || 'guest_boy';
      beginOnline(m.g, m.seed >>> 0, m.names);
    });
    net.on('ok', (m, from) => { if (r === room && isHost && m && m.g === gameNo && from === friend.name) okGot = true; });
    net.on('sv', (m, from) => {
      if (r !== room || !m || from !== friend.name || m.g !== gameNo) return;
      if (typeof m.h === 'number') G.friendHints = Math.max(G.friendHints, Math.min(12, m.h | 0));
      mergeMask(m.m | 0);
      if ((m.m | 0) !== G.mask && m.ask) sendState();
    });
    net.on('pos', (m, from) => {
      if (r !== room || !m || from !== friend.name || typeof m.o !== 'string' || !BOX[m.o]) return;
      friend.obj = oName(m.o); renderPanel();
    });
    net.on('chat', (m, from) => { if (r === room && from === friend.name) gotChat(m); });
    net.on('again', (m, from) => {
      if (r !== room || !m || from !== friend.name || m.g !== gameNo) return;
      theyWant = true;
      if (!$('result').hidden) $('resultNote').textContent = iWant ? '' : tr('es.wantsAgain', { name: friend.name });
      if (isHost && iWant) hostStart();
    });
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('presence', { event: 'leave' }, ({ key }) => {
        if (r !== room || !started) return;
        if (key === friend.name && !Object.keys(r.presenceState()).includes(key)) otherLeft();
      })
      .on('broadcast', { event: 'bye' }, ({ payload }) => { if (r === room && payload && payload.n === friend.name) otherLeft(); })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: me.game_name, sprite: MY_SPRITE, c: MY_CHAR, t: joinedAt }); net.ready(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('es.cantConnect'));
      });
    trackLobby();
    if (!host) connectTimer = setTimeout(() => { if (!started && mode === 'online') backToMenu(tr(sawHost ? 'es.full' : 'es.cantConnect')); }, 12000);
  }
  // host: game n; the host is on the 🐰 side in odd games
  function hostStart() {
    if (!isHost || !room || !friend.name) return;
    if (started && !G.over) return;
    const n = gameNo + 1, seed = Math.floor(Math.random() * 2 ** 31);
    const names = n % 2 === 1 ? [me.game_name, friend.name] : [friend.name, me.game_name];   // [A side, B side]
    beginOnline(n, seed, names);
    okGot = false;
    const tell = () => { if (room && isHost && gameNo === n) net.send('start', { g: n, seed, names, sp: MY_SPRITE, c: MY_CHAR }, [friend.name]); };
    tell();
    let k = 0;
    clearInterval(startTimer);
    startTimer = setInterval(() => { if (okGot || ++k > 10 || !room || gameNo !== n) clearInterval(startTimer); else tell(); }, 1000);
    trackLobby();
  }
  function beginOnline(n, seed, names) {
    clearTimeout(connectTimer);
    const firstGame = !started;
    started = true; gameNo = n; iWant = false; theyWant = false; curSeed = seed;
    if (!isHost) friend.name = hostName;
    friend.obj = ''; friend.say = '';
    begin(seed, names[0] === me.game_name ? 'A' : 'B', false);
    if (firstGame) addChat('', tr('es.joined', { name: friend.name }), 'sys');
    trackLobby();
  }
  function sendState(ask) { if (mode === 'online' && net && friend.name && started) net.send('sv', { g: gameNo, m: G.mask, h: G.myHints, ask: ask ? 1 : 0 }, [friend.name]); }
  let lastPos = 0, posTimer = null;
  function sendPos(kind) {
    clearTimeout(posTimer);
    const go = () => { lastPos = Date.now(); if (net && friend.name) net.send('pos', { o: kind }, [friend.name]); };
    if (Date.now() - lastPos > 600) go(); else posTimer = setTimeout(go, 600);
  }
  function wantAgain() {
    iWant = true;
    $('againBtn').disabled = true;
    $('resultNote').textContent = tr('es.waitAgain', { name: friend.name });
    net.send('again', { g: gameNo }, [friend.name]);
    if (isHost && theyWant) hostStart();
  }
  function otherLeft() {
    if (mode !== 'online') return;
    const name = friend.name || hostName;
    leaveRoom(false);
    mode = 'online-over';
    $('resultText').textContent = G.over ? tr('es.escaped') : '👋';
    $('resultStars').textContent = '';
    $('resultNote').textContent = tr('es.left', { name });
    $('againBtn').hidden = true;
    show('result'); updatePanelVis();
  }
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer);
    if (!room) return;
    const r = room; room = null;
    if (net) { net.close(); net = null; }
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { n: me.game_name } }).catch(() => {});
    setTimeout(() => sb.removeChannel(r), 300);
    myRoomId = null;
  }
  // safety net: every 8 s while playing, tell the friend my locks (tiny), so a lost message cannot block the door
  setInterval(() => { if (mode === 'online' && started && !G.over && G.mask) sendState(); }, 8000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && mode === 'online' && started) sendState(true); });

  window.addEventListener('beforeunload', () => { if (room) leaveRoom(true); });
  VALPLang.onChange(() => { if (mode === 'menu') { renderLobby(); showRecord(); } else { renderPanel(); renderQuick(); } });
  showRecord();
  layout();
  requestAnimationFrame(frame);
  if (!TEST || params.get('online')) setupLobby(); else $('lobbyHint').textContent = '';
  if (TEST) {
    window.__esc = () => ({ mode, room: G.room, mask: G.mask, view: G.view, side: G.mySide, seed: G.seed, friend: { ...friend }, over: G.over, started, gameNo });
    window.__escAns = () => G.P;
    window.__escSolve = i => solve(i);
    window.__escOpen = kind => { const o = objsNow().find(x => x.kind === kind); if (o) openObj(o); return !!o; };
    if (params.get('auto') === 'solo') begin(+(params.get('seed') || 12345), 'A', true);
  }
})();
