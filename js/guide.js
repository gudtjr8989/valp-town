// VALP Town - Player Guide (guide.html): every feature of the town in one page, with a picture each.
//   Texts are English / 한국어 / Tiếng Việt (VALPLang; a missing vi text falls back to English).
//   Pictures: images/guide/<id>.jpg (small JPEGs made from the test screenshots, loaded lazily).
//   To add a feature: add one item to a section in SECTIONS below. `page` makes an "Open" button.
//   Search filters the cards by name and text in the current language. ?q=word opens with a search, #section jumps there.
VALPLang.add({
  en: {
    'gd.back': '⬅ Town', 'gd.arcade': '🕹️ Arcade', 'gd.title': '📖 VALP Town Guide',
    'gd.sub': 'Everything you can do in VALP Town, with pictures. Tap a picture to see it bigger.',
    'gd.searchPh': 'Search: fishing, poker, pot...', 'gd.none': 'Nothing found. Try another word.',
    'gd.open': '▶ Open', 'gd.inTown': '📍 In town: {place}',
    'gd.foot': 'Daily things (pot, stamp, fortune, word, fish requests) reset at <b>09:00 Korea time</b> (00:00 UTC, 07:00 Vietnam).<br>Ideas or bugs? Press 💬 Feedback on any page. Fruckee reads every note!',
    'tag.solo': 'Solo', 'tag.online': 'Online', 'tag.coop': 'Co-op', 'tag.cpu': '🤖 vs CPU', 'tag.daily': 'Daily', 'tag.tool': 'Tool', 'tag.town': 'Town'
  },
  ko: {
    'gd.back': '⬅ 마을로', 'gd.arcade': '🕹️ 오락실', 'gd.title': '📖 VALP 마을 안내서',
    'gd.sub': 'VALP 마을에서 할 수 있는 모든 것을 그림과 함께 모았어요. 그림을 누르면 크게 보여요.',
    'gd.searchPh': '찾기: 낚시, 포커, 화분...', 'gd.none': '찾는 게 없어요. 다른 말로 찾아보세요.',
    'gd.open': '▶ 열기', 'gd.inTown': '📍 마을: {place}',
    'gd.foot': '매일 바뀌는 것들(화분, 도장, 운세, 오늘의 단어, 낚시 부탁)은 <b>한국 시간 오전 9시</b>에 새로 시작해요 (UTC 0시, 베트남 오전 7시).<br>아이디어나 버그가 있으면 어느 화면에서든 💬 의견을 눌러 주세요. 프러키가 다 읽어요!',
    'tag.solo': '혼자', 'tag.online': '온라인', 'tag.coop': '협동', 'tag.cpu': '🤖 컴퓨터', 'tag.daily': '매일', 'tag.tool': '도구', 'tag.town': '마을'
  },
  vi: {
    'gd.back': '⬅ Thị trấn', 'gd.arcade': '🕹️ Khu trò chơi', 'gd.title': '📖 Hướng dẫn Thị trấn VALP',
    'gd.sub': 'Mọi điều bạn có thể làm ở Thị trấn VALP, kèm hình ảnh. Chạm vào hình để xem to hơn.',
    'gd.searchPh': 'Tìm: câu cá, poker, chậu cây...', 'gd.none': 'Không tìm thấy. Hãy thử từ khác.',
    'gd.open': '▶ Mở', 'gd.inTown': '📍 Trong thị trấn: {place}',
    'gd.foot': 'Những việc mỗi ngày (chậu cây, tem, vận may, từ của ngày, yêu cầu câu cá) làm mới lúc <b>7:00 sáng giờ Việt Nam</b> (00:00 UTC, 9:00 giờ Hàn Quốc).<br>Có ý tưởng hay lỗi? Bấm 💬 Góp ý ở bất kỳ trang nào. Fruckee đọc hết!',
    'tag.solo': 'Một mình', 'tag.online': 'Online', 'tag.coop': 'Hợp tác', 'tag.cpu': '🤖 Đấu máy', 'tag.daily': 'Mỗi ngày', 'tag.tool': 'Tiện ích', 'tag.town': 'Thị trấn'
  }
});

(() => {
  const L = (en, ko, vi) => ({ en, ko, vi });
  // item: { id, ic, img (true = images/guide/<id>.jpg), page, tags[], place (where in town), name, text, how: L([..],[..],[..]) }
  const SECTIONS = [
    { id: 'start', ic: '🚪', title: L('Getting started', '시작하기', 'Bắt đầu'),
      intro: L('How to get in, move around and talk.', '들어가는 법, 움직이는 법, 말하는 법.', 'Cách vào, di chuyển và trò chuyện.'),
      items: [
        { id: 'login', ic: '🔑', img: true, page: 'login.html',
          name: L('Log in or visit as a guest', '로그인 또는 손님으로 놀러 오기', 'Đăng nhập hoặc vào làm khách'),
          text: L('VALP members log in with their in-game name. Friends from other servers can come in as a guest: no account needed.',
                  'VALP 멤버는 게임 닉네임으로 로그인해요. 다른 서버 친구들은 계정 없이 손님으로 들어올 수 있어요.',
                  'Thành viên VALP đăng nhập bằng tên trong game. Bạn bè từ máy chủ khác có thể vào làm khách, không cần tài khoản.'),
          how: L(['First time? Open <b>Sign up</b> and use the one-time passcode your leader (R4/R5) sent you, then make a password.',
                  'Guests pick a boy or girl character. Guests can walk, play and use emotes, but chat and saving need a member account.',
                  'Members get their own character and home, and can write a short bio that other members can read.'],
                 ['처음이면 <b>가입</b> 탭에서 리더(R4/R5)가 보내 준 1회용 비밀코드를 넣고 비밀번호를 만들어요.',
                  '손님은 남자/여자 캐릭터를 골라요. 손님도 걷고, 게임하고, 이모티콘을 쓸 수 있지만 채팅과 저장은 멤버만 돼요.',
                  '멤버는 자기 캐릭터와 집이 있고, 다른 멤버가 읽을 수 있는 짧은 소개글을 쓸 수 있어요.'],
                 ['Lần đầu? Mở <b>Đăng ký</b>, nhập mã dùng một lần mà R4/R5 gửi cho bạn, rồi tạo mật khẩu.',
                  'Khách chọn nhân vật nam hoặc nữ. Khách có thể đi dạo, chơi và dùng biểu cảm, nhưng trò chuyện và lưu tiến độ cần tài khoản thành viên.',
                  'Thành viên có nhân vật và nhà riêng, và có thể viết lời giới thiệu ngắn cho các thành viên khác đọc.']) },
        { id: 'lang', ic: '🌐', img: true,
          name: L('Language: English · 한국어 · Tiếng Việt', '언어: English · 한국어 · Tiếng Việt', 'Ngôn ngữ: English · 한국어 · Tiếng Việt'),
          text: L('Press the 🌐 button at the top of any page to switch language. Every page remembers your choice.',
                  '어느 화면이든 위쪽 🌐 버튼을 눌러 언어를 바꿔요. 한 번 고르면 모든 화면이 기억해요.',
                  'Bấm nút 🌐 ở trên cùng của bất kỳ trang nào để đổi ngôn ngữ. Mọi trang đều nhớ lựa chọn của bạn.'),
          how: L(['Some game texts are not in Vietnamese yet; those show English.'],
                 ['베트남어로 아직 번역이 안 된 글은 영어로 보여요.'],
                 ['Một số chữ trong trò chơi chưa được dịch; những chữ đó hiện tiếng Anh.']) },
        { id: 'town', ic: '🏘️', img: true, page: 'town.html',
          name: L('Moving around the town', '마을에서 움직이기', 'Di chuyển trong thị trấn'),
          text: L('Walk around, meet friends and step up to buildings to use them. The little map in the corner shows where everyone is.',
                  '마을을 걸어 다니며 친구를 만나고, 건물 앞에 가서 이용해요. 구석의 작은 지도에 모두의 위치가 보여요.',
                  'Đi dạo, gặp bạn bè và đến gần các tòa nhà để sử dụng. Bản đồ nhỏ ở góc cho biết mọi người đang ở đâu.'),
          how: L(['Computer: <kbd>WASD</kbd> or arrow keys to walk, hold <kbd>Shift</kbd> to run, <kbd>E</kbd> or <kbd>Space</kbd> to use things.',
                  'Phone: drag the joystick to walk, hold <b>RUN</b> to run, press the 🖐️ hand button to use things.',
                  'Lost? Press <b>🧭 Guide</b> and pick a place: an arrow shows you the way.'],
                 ['컴퓨터: <kbd>WASD</kbd> 나 방향키로 걷고, <kbd>Shift</kbd>를 누르고 있으면 달려요. <kbd>E</kbd> 나 <kbd>Space</kbd>로 사용해요.',
                  '휴대폰: 조이스틱을 끌어서 걷고, <b>RUN</b>을 누르고 있으면 달려요. 🖐️ 손 버튼으로 사용해요.',
                  '길을 잃었다면 <b>🧭 안내</b>를 누르고 장소를 골라요. 화살표가 길을 알려 줘요.'],
                 ['Máy tính: <kbd>WASD</kbd> hoặc phím mũi tên để đi, giữ <kbd>Shift</kbd> để chạy, <kbd>E</kbd> hoặc <kbd>Space</kbd> để dùng đồ vật.',
                  'Điện thoại: kéo cần điều khiển để đi, giữ <b>RUN</b> để chạy, bấm nút bàn tay 🖐️ để dùng đồ vật.',
                  'Bị lạc? Bấm <b>🧭 Hướng dẫn</b> và chọn một nơi: mũi tên sẽ chỉ đường.']) },
        { id: 'emote', ic: '😊', img: true,
          name: L('Chat and emotes', '채팅과 이모티콘', 'Trò chuyện và biểu cảm'),
          text: L('Say hi! Your words float over your head for everyone nearby to see. Emotes are 8 quick emoji, even for guests.',
                  '인사해 보세요! 내가 쓴 말은 머리 위에 떠서 모두가 볼 수 있어요. 이모티콘 8개는 손님도 쓸 수 있어요.',
                  'Chào mọi người! Lời bạn nói hiện trên đầu cho mọi người thấy. 8 biểu cảm nhanh, khách cũng dùng được.'),
          how: L(['<kbd>Enter</kbd> or 💬 to chat (members). The chat log at the bottom shows recent talk.',
                  '<kbd>Q</kbd> or 😊 opens the emote wheel: 👋 😂 ❤️ 👍 😮 😢 🎉 🐸. Keys <kbd>1</kbd>-<kbd>8</kbd> send one at once.'],
                 ['<kbd>Enter</kbd> 나 💬 로 채팅해요 (멤버). 아래 채팅 기록에서 지난 대화를 볼 수 있어요.',
                  '<kbd>Q</kbd> 나 😊 로 이모티콘 바퀴를 열어요: 👋 😂 ❤️ 👍 😮 😢 🎉 🐸. 숫자 <kbd>1</kbd>-<kbd>8</kbd>로 바로 보낼 수도 있어요.'],
                 ['<kbd>Enter</kbd> hoặc 💬 để trò chuyện (thành viên). Nhật ký ở dưới hiện các tin nhắn gần đây.',
                  '<kbd>Q</kbd> hoặc 😊 mở vòng biểu cảm: 👋 😂 ❤️ 👍 😮 😢 🎉 🐸. Phím <kbd>1</kbd>-<kbd>8</kbd> gửi ngay.']) }
      ] },

    { id: 'town', ic: '🏡', title: L('Life in town', '마을 생활', 'Cuộc sống trong thị trấn'),
      intro: L('Things to do every day in the town itself.', '마을 안에서 매일 할 수 있는 것들.', 'Những việc làm mỗi ngày ngay trong thị trấn.'),
      items: [
        { id: 'home', ic: '🏠', img: 'homedeco', place: L('your house', '우리 집', 'nhà bạn'),
          name: L('Your home and room', '우리 집과 방 꾸미기', 'Nhà và phòng của bạn'),
          text: L('Every member has a house in town. Walk to the door to go inside, then press 🛋️ Decorate to put lamps, plants, posters, rugs and more in your room.',
                  '멤버마다 마을에 집이 있어요. 문 앞에서 들어가서 🛋️ 꾸미기를 누르면 램프, 화분, 포스터, 러그 등을 놓을 수 있어요.',
                  'Mỗi thành viên có một ngôi nhà. Đi đến cửa để vào, rồi bấm 🛋️ Trang trí để đặt đèn, cây, áp phích, thảm và nhiều thứ khác.'),
          how: L(['Drag furniture anywhere in the room (up to 40 things). Small things sit on desks and shelves. ↶ undoes, ⧉ copies, ◀▲▼▶ nudge.',
                  '🔑 <b>Who can visit</b>: everyone, or only the names on your list.', 'Visit friends by walking to their door. If they are offline, they are sleeping. Shh!',
                  'When you visit, leave a ❤️ like, write ✉️ to the owner, or press 🏠 to go to the next home.'],
                 ['가구를 방 아무 데나 끌어다 놓아요 (40개까지). 작은 물건은 책상과 선반 위에 올라가요. ↶ 되돌리기, ⧉ 복사, ◀▲▼▶ 조금씩 옮기기.',
                  '🔑 <b>방문 허용</b>: 누구나, 또는 내 목록에 있는 사람만.', '친구 집 문 앞에 가면 놀러 갈 수 있어요. 친구가 접속 안 했으면 자고 있어요. 쉿!',
                  '놀러 가면 ❤️ 좋아요를 누르거나, 주인에게 ✉️ 편지를 쓰거나, 🏠로 다음 집에 가 볼 수 있어요.'],
                 ['Kéo đồ đạc đặt ở bất cứ đâu trong phòng (tối đa 40 món). Đồ nhỏ đặt được lên bàn và kệ. ↶ hoàn tác, ⧉ sao chép, ◀▲▼▶ dịch từng chút.',
                  '🔑 <b>Ai được ghé thăm</b>: mọi người, hoặc chỉ những tên trong danh sách của bạn.', 'Ghé nhà bạn bè bằng cách đi đến cửa. Nếu họ không online, họ đang ngủ. Suỵt!',
                  'Khi ghé thăm, hãy để lại ❤️ thích, viết ✉️ cho chủ nhà, hoặc bấm 🏠 để sang nhà kế tiếp.']) },
        { id: 'pot', ic: '🌱', img: true, place: L('next to your door', '집 문 옆', 'cạnh cửa nhà bạn'),
          name: L('Water your flower pot', '화분에 물 주기', 'Tưới chậu cây'),
          text: L('Each home has a pot by the door. Water it once a day and it grows: seed, sprout, leaves, bud, flower. It never wilts, so missing a day is fine.',
                  '집 문 옆에 화분이 있어요. 하루 한 번 물을 주면 씨앗, 새싹, 잎, 꽃봉오리, 꽃으로 자라요. 시들지 않으니 하루 빠져도 괜찮아요.',
                  'Mỗi nhà có một chậu cây cạnh cửa. Tưới mỗi ngày một lần, cây sẽ lớn: hạt, mầm, lá, nụ, hoa. Cây không bao giờ héo, quên một ngày cũng không sao.'),
          how: L(['You can also water a <b>friend\'s</b> pot once a day. It helps their flower grow, and they see your name.', '💧 over a pot = it was watered today.'],
                 ['<b>친구</b> 화분에도 하루 한 번 물을 줄 수 있어요. 친구 꽃이 자라고, 친구는 내 이름을 보게 돼요.', '화분 위에 💧 = 오늘 물을 줬다는 뜻이에요.'],
                 ['Bạn cũng có thể tưới chậu của <b>bạn bè</b> mỗi ngày một lần. Hoa của họ sẽ lớn, và họ thấy tên bạn.', '💧 trên chậu = hôm nay đã được tưới.']) },
        { id: 'garden', ic: '🥕', img: true, tags: ['daily'], place: L('beside your house', '집 옆', 'cạnh nhà bạn'),
          name: L('Home garden', '우리 집 텃밭', 'Vườn nhà'),
          text: L('Each home has 3 garden plots. Plant carrots, strawberries, sunflowers, corn or pumpkins, water them, and harvest after a few days. Nothing ever wilts.',
                  '집마다 텃밭이 3칸 있어요. 당근, 딸기, 해바라기, 옥수수, 호박을 심고 물을 주면 며칠 뒤에 수확해요. 절대 시들지 않아요.',
                  'Mỗi nhà có 3 luống vườn. Trồng cà rốt, dâu, hướng dương, ngô hoặc bí ngô, tưới nước và thu hoạch sau vài ngày. Cây không bao giờ héo.'),
          how: L(['Any member can water a friend\'s plot once a day, so friends help you grow faster.', 'Send a harvested crop to a friend as a 🎁 gift.'],
                 ['멤버는 누구나 친구 텃밭에 하루 한 번 물을 줄 수 있어요. 친구가 도와주면 더 빨리 자라요.', '수확한 작물은 친구에게 🎁 선물로 보낼 수 있어요.'],
                 ['Thành viên nào cũng tưới được luống của bạn bè mỗi ngày một lần, nên bạn bè giúp cây lớn nhanh hơn.', 'Gửi nông sản đã thu hoạch cho bạn bè làm 🎁 quà.']) },
        { id: 'letters', ic: '💌', img: true, page: 'letters.html', place: L('the mailbox next to each house', '집마다 옆에 있는 우편함', 'hộp thư cạnh mỗi nhà'),
          name: L('Letters', '편지', 'Thư'),
          text: L('Write a short letter (up to 300 letters) to another member on cute paper. It arrives in their mailbox in town. Your own mailbox raises a red flag when a letter is waiting.',
                  '다른 멤버에게 예쁜 편지지로 짧은 편지(300자까지)를 써요. 마을의 그 사람 우편함으로 배달돼요. 내 우편함에 편지가 오면 빨간 깃발이 올라가요.',
                  'Viết một lá thư ngắn (tối đa 300 ký tự) cho thành viên khác trên giấy viết thư xinh xắn. Thư đến hộp thư của họ trong thị trấn. Hộp thư của bạn giương cờ đỏ khi có thư.'),
          how: L(['Walk to a friend\'s mailbox, or tap ✉️ on their profile card.', 'Members only. You can block someone or report a letter, and a leader will look at it.'],
                 ['친구 집 우편함으로 가거나, 프로필 카드의 ✉️를 눌러요.', '멤버만 쓸 수 있어요. 차단하거나 신고할 수 있고, 신고한 편지는 리더가 확인해요.'],
                 ['Đi đến hộp thư nhà bạn bè, hoặc chạm ✉️ trên thẻ hồ sơ của họ.', 'Chỉ dành cho thành viên. Bạn có thể chặn ai đó hoặc báo cáo một lá thư, và thủ lĩnh sẽ xem.']) },
        { id: 'pet', ic: '🐾', img: true,
          name: L('Your pet', '나의 펫', 'Thú cưng của bạn'),
          text: L('Adopt a puppy, kitten, bunny, chick or turtle and give it a name. It follows you around town, and everyone can see it.',
                  '강아지, 고양이, 토끼, 병아리, 거북이 중 하나를 입양해서 이름을 지어 줘요. 마을에서 나를 따라다니고, 모두가 볼 수 있어요.',
                  'Nhận nuôi cún, mèo con, thỏ, gà con hoặc rùa và đặt tên cho nó. Nó đi theo bạn khắp thị trấn, và mọi người đều thấy.'),
          how: L(['Open 🐾 Pet in the ☰ menu (on a computer it is in the top bar).', 'Feed it once a day and hearts ❤ pop up. It never runs away, even if you forget.'],
                 ['☰ 메뉴에서 🐾 펫을 열어요 (컴퓨터는 위쪽 줄).', '하루 한 번 밥을 주면 하트 ❤가 떠요. 깜빡해도 절대 떠나지 않아요.'],
                 ['Mở 🐾 Thú cưng trong menu ☰ (trên máy tính nằm ở thanh trên cùng).', 'Cho ăn mỗi ngày một lần là trái tim ❤ hiện lên. Quên cũng không sao, nó không bao giờ bỏ đi.']) },
        { id: 'wear', ic: '👒', img: true,
          name: L('Wardrobe: hats and more', '옷장: 모자와 소품', 'Tủ đồ: mũ và phụ kiện'),
          text: L('Put a hat, ribbon, glasses or a parrot on your character. Everyone in town sees what you wear.',
                  '내 캐릭터에 모자, 리본, 안경, 앵무새를 씌워요. 마을 모두가 볼 수 있어요.',
                  'Đội mũ, cài nơ, đeo kính hoặc mang chú vẹt cho nhân vật của bạn. Mọi người trong thị trấn đều thấy.'),
          how: L(['Some are free. Others unlock with stamps (👒 3, 🌱 7, 🎩 14, 👑 30), badges, the treasure hunt, or the world boss (👹 horns).'],
                 ['몇 개는 처음부터 있어요. 나머지는 출석 도장(👒 3, 🌱 7, 🎩 14, 👑 30), 배지, 보물찾기, 월드 보스(👹 뿔)로 열려요.'],
                 ['Một số có sẵn. Số khác mở bằng tem (👒 3, 🌱 7, 🎩 14, 👑 30), huy hiệu, truy tìm kho báu, hoặc boss thế giới (👹 sừng).']) },
        { id: 'profile', ic: '🪪', img: true,
          name: L('Profile cards', '프로필 카드', 'Thẻ hồ sơ'),
          text: L('Tap any character in town to see their card: their short bio, favorite badge and favorite game. From there you can wave, write a letter, visit their home or play their game.',
                  '마을에서 아무 캐릭터나 누르면 카드가 열려요: 소개글, 대표 배지, 좋아하는 게임. 거기서 손 흔들기, 편지 쓰기, 집 구경, 그 게임 하기를 할 수 있어요.',
                  'Chạm vào bất kỳ nhân vật nào để xem thẻ: lời giới thiệu, huy hiệu yêu thích và trò chơi yêu thích. Từ đó bạn có thể vẫy tay, viết thư, ghé thăm nhà hoặc chơi trò của họ.'),
          how: L(['Tap yourself to pick your own badge and favorite game.', 'The friendship ❤ on a card is only shown to you.'],
                 ['나를 누르면 내 대표 배지와 좋아하는 게임을 고를 수 있어요.', '카드의 우정 ❤는 나에게만 보여요.'],
                 ['Chạm vào chính mình để chọn huy hiệu và trò chơi yêu thích.', 'Trái tim tình bạn ❤ trên thẻ chỉ mình bạn thấy.']) },
        { id: 'townphoto', ic: '📸', img: true,
          name: L('Photo mode in town', '마을 사진 찍기', 'Chụp ảnh trong thị trấn'),
          text: L('Take a picture of the town right where you stand, with your friends in it. Crop it, add filters, stickers, text and a frame, then save or share.',
                  '지금 서 있는 곳의 마을을 친구들과 함께 찍어요. 자르고, 필터, 스티커, 글씨, 액자를 넣어 저장하거나 공유해요.',
                  'Chụp ảnh thị trấn ngay chỗ bạn đứng, cùng bạn bè. Cắt ảnh, thêm bộ lọc, nhãn dán, chữ và khung, rồi lưu hoặc chia sẻ.'),
          how: L(['Press 📸 (first item in the ☰ menu on phones) or the <kbd>P</kbd> key.', 'Turn name tags off for a clean picture. ⏱ retakes with a 3-2-1 countdown.'],
                 ['📸를 누르거나 (휴대폰은 ☰ 메뉴 첫 번째) <kbd>P</kbd> 키를 눌러요.', '이름표를 끄면 깔끔하게 찍혀요. ⏱는 3-2-1 하고 다시 찍어요.'],
                 ['Bấm 📸 (mục đầu tiên trong menu ☰ trên điện thoại) hoặc phím <kbd>P</kbd>.', 'Tắt bảng tên để ảnh gọn hơn. ⏱ chụp lại sau đếm ngược 3-2-1.']) },
        { id: 'npc', ic: '🍞', img: true,
          name: L('Townsfolk and errands', '마을 사람들과 심부름', 'Dân làng và việc vặt'),
          text: L('Pip the mail carrier, Mina the flower seller, Gus the fisher and Bori the baker walk around town. They say new things every day and go to bed at night.',
                  '집배원 피피, 꽃집 미나, 낚시꾼 거스, 빵집 보리가 마을을 돌아다녀요. 매일 새로운 말을 하고, 밤에는 집에 가서 자요.',
                  'Pip đưa thư, Mina bán hoa, Gus câu cá và Bori làm bánh đi dạo quanh thị trấn. Mỗi ngày họ nói điều mới và tối thì đi ngủ.'),
          how: L(['A ❗ over someone\'s head means they have an errand for you. Follow the 🎁 arrow, then bring it back.', 'Each help adds a friendship heart with them (up to 5).'],
                 ['머리 위에 ❗가 있으면 심부름이 있어요. 🎁 화살표를 따라가서 가져다주세요.', '도와줄 때마다 그 사람과 우정 하트가 늘어요 (최대 5개).'],
                 ['Dấu ❗ trên đầu nghĩa là họ có việc nhờ bạn. Đi theo mũi tên 🎁 rồi mang về.', 'Mỗi lần giúp tăng một trái tim tình bạn với họ (tối đa 5).']) },
        { id: 'polls', ic: '🗳️', img: true, place: L('City Hall Plaza (right side)', '시청 광장 (오른쪽)', 'Quảng trường Tòa thị chính (bên phải)'),
          name: L('Town polls', '마을 투표', 'Bình chọn thị trấn'),
          text: L('The leader asks a question (for example, which game for the next event) and members vote. You can change your vote until the poll ends.',
                  '리더가 질문을 올리면 (예: 다음 행사 게임은?) 멤버가 투표해요. 투표가 끝나기 전까지는 바꿀 수 있어요.',
                  'Thủ lĩnh đặt câu hỏi (ví dụ: trò nào cho sự kiện tới) và thành viên bình chọn. Bạn có thể đổi lựa chọn cho đến khi kết thúc.'),
          how: L(['A 🗳️ bubble over the board means a poll is waiting for your vote. Guests can see the results.'],
                 ['게시판 위에 🗳️ 말풍선이 뜨면 내 표를 기다리는 투표가 있어요. 손님은 결과만 볼 수 있어요.'],
                 ['Bong bóng 🗳️ trên bảng nghĩa là có cuộc bình chọn đang chờ bạn. Khách chỉ xem kết quả.']) },
        { id: 'online', ic: '👥',  img: true,
          name: L('Who is online', '지금 접속 중', 'Ai đang online'),
          text: L('Press 👥 to see who is in town, who is playing which game, and who is just looking around.',
                  '👥를 누르면 누가 마을에 있는지, 누가 어떤 게임을 하는지, 누가 구경 중인지 보여요.',
                  'Bấm 👥 để xem ai đang ở thị trấn, ai đang chơi trò gì và ai đang dạo xem.'),
          how: L(['📍 Find walks you to a friend in town. 🤝 Join takes you to the game they are playing.'],
                 ['📍 찾아가기를 누르면 마을의 친구에게 걸어가요. 🤝 같이 하기는 친구가 하는 게임으로 데려가요.'],
                 ['📍 Tìm sẽ dẫn bạn đi đến chỗ bạn bè. 🤝 Chơi cùng đưa bạn vào trò họ đang chơi.']) },
        { id: 'goto', ic: '🧭', img: true,
          name: L('Guide and Today list', '안내와 오늘 할 일', 'Hướng dẫn và Việc hôm nay'),
          text: L('Pick a place in 🧭 Guide and your character walks there by itself. When you arrive, a big Enter button appears. 📋 Today shows what you have not done yet today.',
                  '🧭 안내에서 장소를 고르면 캐릭터가 알아서 걸어가요. 도착하면 큰 들어가기 버튼이 나와요. 📋 오늘 할 일에는 오늘 아직 안 한 것이 보여요.',
                  'Chọn một nơi trong 🧭 Hướng dẫn và nhân vật tự đi đến đó. Khi tới nơi, nút Vào lớn hiện ra. 📋 Hôm nay cho thấy những việc bạn chưa làm hôm nay.'),
          how: L(['Move yourself at any time to stop the auto walk.'], ['직접 움직이면 자동 걷기가 멈춰요.'], ['Tự di chuyển bất cứ lúc nào để dừng tự đi.']) },
        { id: 'hunt', ic: '🗺️', img: true, place: L('board at City Hall Plaza', '시청 광장 게시판', 'bảng ở Quảng trường Tòa thị chính'),
          name: L('Weekly treasure hunt', '주간 보물찾기', 'Truy tìm kho báu hằng tuần'),
          text: L('Read the riddle on the board, find 5 clue scrolls hidden around town, then the treasure chest. New spots every Monday.',
                  '게시판의 수수께끼를 읽고, 마을 곳곳에 숨은 단서 두루마리 5개와 보물 상자를 찾아요. 매주 월요일에 장소가 바뀌어요.',
                  'Đọc câu đố trên bảng, tìm 5 cuộn giấy manh mối giấu quanh thị trấn, rồi tìm rương kho báu. Mỗi thứ Hai có chỗ mới.'),
          how: L(['Scrolls only show up when you are close. The 🔥 hot / 🧊 cold tag over your head helps.', 'Stuck? Press 💡 to see the place name. The first finders are listed on the board.'],
                 ['두루마리는 가까이 가야 보여요. 머리 위 🔥 뜨거워요 / 🧊 차가워요 표시를 보세요.', '막히면 💡를 눌러 장소 이름을 봐요. 먼저 찾은 사람은 게시판에 이름이 올라가요.'],
                 ['Cuộn giấy chỉ hiện khi bạn ở gần. Dòng 🔥 nóng / 🧊 lạnh trên đầu sẽ giúp bạn.', 'Bí? Bấm 💡 để xem tên nơi đó. Những người tìm thấy đầu tiên có tên trên bảng.']) },
        { id: 'xmas', ic: '🎄', img: true, place: L('below VALP Tower', 'VALP 타워 아래', 'dưới Tháp VALP'),
          name: L('Christmas tree (Dec 20-25)', '크리스마스 트리 (12월 20-25일)', 'Cây thông Noel (20-25/12)'),
          text: L('Ornaments drop around town 4 times a day. Pick them up and hang them on the big tree together: lights at 10, 25, 45 and a golden star at 70!',
                  '하루 4번 마을 곳곳에 장식이 떨어져요. 주워서 다 같이 큰 트리에 걸어요. 10, 25, 45개면 전구가 켜지고 70개면 금별이 떠요!',
                  'Đồ trang trí rơi quanh thị trấn 4 lần mỗi ngày. Nhặt và cùng nhau treo lên cây thông lớn: đèn sáng ở 10, 25, 45 và ngôi sao vàng ở 70!'),
          how: L(['Walk over an ornament to pick it up (up to 5 a day), then press <kbd>E</kbd> at the tree.', 'Members only for hanging; guests can watch the tree grow.'],
                 ['장식 위로 걸어가면 주워져요 (하루 5개까지). 트리 앞에서 <kbd>E</kbd>를 눌러 걸어요.', '거는 건 멤버만, 손님은 트리를 구경할 수 있어요.'],
                 ['Đi qua đồ trang trí để nhặt (tối đa 5 cái mỗi ngày), rồi bấm <kbd>E</kbd> ở cây thông.', 'Chỉ thành viên mới treo được; khách có thể ngắm cây.']) },
        { id: 'daynight', ic: '🌙', img: true,
          name: L('Day, night and snow', '낮과 밤, 그리고 눈', 'Ngày, đêm và tuyết'),
          text: L('The town follows the clock on your own phone or computer: sunrise, sunset, and glowing windows at night. In December it snows.',
                  '마을은 내 휴대폰/컴퓨터 시계를 따라가요. 해가 뜨고 지고, 밤에는 창문에 불이 켜져요. 12월에는 눈이 와요.',
                  'Thị trấn theo đồng hồ trên máy của bạn: bình minh, hoàng hôn, và cửa sổ sáng đèn vào ban đêm. Tháng 12 có tuyết rơi.'),
          how: L(['Some fish only come out at night (see Fishing).', 'You can turn the snow off in the ☰ menu.'],
                 ['밤에만 나오는 물고기도 있어요 (낚시 참고).', '눈은 ☰ 메뉴에서 끌 수 있어요.'],
                 ['Có loài cá chỉ xuất hiện ban đêm (xem Câu cá).', 'Bạn có thể tắt tuyết trong menu ☰.']) },
        { id: 'tower', ic: '🗼', img: true, page: 'tower.html', place: L('VALP Tower (the lighthouse)', 'VALP 타워 (등대)', 'Tháp VALP (ngọn hải đăng)'),
          name: L('VALP Tower and Hall of Honor', 'VALP 타워와 명예의 전당', 'Tháp VALP và Sảnh Danh dự'),
          text: L('The big lighthouse in the middle of town. Its first floor is the Hall of Honor, where we remember friends who were part of VALP.',
                  '마을 한가운데 큰 등대예요. 1층 명예의 전당에서는 함께했던 소중한 VALP 친구들을 기억해요.',
                  'Ngọn hải đăng lớn giữa thị trấn. Tầng một là Sảnh Danh dự, nơi chúng ta ghi nhớ những người bạn từng là một phần của VALP.') },
        { id: 'library', ic: '📚', page: 'library.html', place: L('Library', '도서관', 'Thư viện'),
          name: L('Library', '도서관', 'Thư viện'),
          text: L('Study notes by chapter, then check yourself with an O/X quiz. Your best quiz score is saved.',
                  '단원별 노트를 읽고 O/X 퀴즈로 확인해요. 최고 점수가 저장돼요.',
                  'Đọc ghi chú theo chương, rồi tự kiểm tra bằng câu đố Đúng/Sai. Điểm cao nhất được lưu lại.') },
        { id: 'bag', ic: '🎒',
          name: L('Bag and gold', '가방과 골드', 'Túi đồ và vàng'),
          text: L('Members earn gold and materials (wood, metal, power, ruby) from some town activities and events. Press 🎒 at the top to see them.',
                  '멤버는 마을 활동과 이벤트로 골드와 재료(나무, 금속, 전력, 루비)를 얻어요. 위쪽 🎒를 눌러 확인해요.',
                  'Thành viên nhận vàng và nguyên liệu (gỗ, kim loại, năng lượng, ruby) từ một số hoạt động và sự kiện trong thị trấn. Bấm 🎒 ở trên để xem.') }
      ] },

    { id: 'towngames', ic: '⚔️', title: L('Games in town buildings', '마을 건물 게임', 'Trò chơi trong các tòa nhà'),
      intro: L('Walk into these buildings, or open them from the Arcade.', '건물에 들어가거나 오락실에서 열어요.', 'Đi vào các tòa nhà này, hoặc mở từ Khu trò chơi.'),
      items: [
        { id: 'raid', ic: '🧟‍♂️', img: true, page: 'raid.html', tags: ['coop'], place: L('Rally Plaza', '모임 광장', 'Quảng trường Tập hợp'),
          name: L('Frank Boss Raid', '프랭크 보스 레이드', 'Đánh Boss Frank'),
          text: L('Team up against the zombie boss Frank. Pick fighter, shooter or rider, dodge his charges and zaps, and beat him before time runs out.',
                  '좀비 보스 프랭크를 다 같이 잡아요. 파이터, 슈터, 라이더 중 골라서 돌진과 전기를 피하며 시간 안에 쓰러뜨려요.',
                  'Cùng nhau đánh boss zombie Frank. Chọn đấu sĩ, xạ thủ hoặc kỵ sĩ, né cú lao và tia điện, hạ hắn trước khi hết giờ.'),
          how: L(['Make Frank charge into a wall: he CRASHES and gets dizzy (+40% damage).', 'Stand on the 🔋 Tesla coil together: more people = faster zap.'],
                 ['프랭크가 벽에 돌진하게 만들면 쾅! 어지러워져서 데미지가 40% 더 들어가요.', '🔋 테슬라 코일에 여럿이 올라서면 더 빨리 전기를 쏴요.'],
                 ['Dụ Frank lao vào tường: hắn bị CHOÁNG (+40% sát thương).', 'Cùng đứng trên 🔋 cuộn Tesla: càng đông càng nhanh phóng điện.']) },
        { id: 'worldboss', ic: '👹', img: true, page: 'worldboss.html', tags: ['coop'],
          name: L('Weekend World Boss', '주말 월드 보스', 'Boss thế giới cuối tuần'),
          text: L('Every weekend a Giant Frank appears, and the whole town shares ONE big health bar. Each 60-second run you play takes a chunk off it. Can VALP beat him before Monday?',
                  '주말마다 거대 프랭크가 나타나고, 마을 모두가 큰 체력 바 하나를 같이 깎아요. 60초 한 판마다 데미지가 쌓여요. 월요일 전에 쓰러뜨릴 수 있을까요?',
                  'Mỗi cuối tuần Frank Khổng lồ xuất hiện, và cả thị trấn chung MỘT thanh máu lớn. Mỗi lượt 60 giây bạn chơi sẽ trừ một phần. VALP có hạ được hắn trước thứ Hai không?'),
          how: L(['Open: Saturday 00:00 to Monday 00:00 Korea time (Friday 22:00 to Sunday 22:00 Vietnam). On other days you can practice.', 'If he falls and you hit him, you earn the 👹 horns for your wardrobe.'],
                 ['열리는 시간: 한국 시간 토요일 0시 ~ 월요일 0시. 다른 날엔 연습할 수 있어요.', '보스가 쓰러졌을 때 내가 때린 적이 있으면 옷장에 👹 뿔이 생겨요.'],
                 ['Mở: 22:00 thứ Sáu đến 22:00 Chủ nhật giờ Việt Nam (0:00 thứ Bảy đến 0:00 thứ Hai giờ Hàn Quốc). Ngày khác thì luyện tập.', 'Nếu boss bị hạ và bạn đã đánh trúng, bạn nhận 👹 sừng cho tủ đồ.']) },
        { id: 'volley', ic: '🏐', img: true, page: 'volley.html', tags: ['cpu'], place: L('Stadium', '경기장', 'Sân vận động'),
          name: L('Zombie Volley', '좀비 배구', 'Bóng chuyền Zombie'),
          text: L('Beach volleyball against a zombie. Jump and smash the ball into their side!', '좀비랑 배구 한판! 점프해서 상대 코트에 스매시해요.', 'Bóng chuyền với zombie. Nhảy lên và đập bóng sang sân đối thủ!') },
        { id: 'fight', ic: '🥊', img: true, page: 'fight.html', tags: ['online', 'cpu'], place: L('Arena (the cage)', '아레나 (철창)', 'Đấu trường (lồng sắt)'),
          name: L('Arena', '아레나', 'Đấu trường'),
          text: L('A fighting game with your own character. Punch, kick, guard, throw and use your special move. Play a friend or the CPU, or try Challenge mode.',
                  '내 캐릭터로 하는 격투 게임. 펀치, 킥, 가드, 잡기, 필살기! 친구나 컴퓨터와 싸우거나 챌린지 모드에 도전해요.',
                  'Trò đối kháng với nhân vật của bạn. Đấm, đá, đỡ, vật và chiêu đặc biệt. Đấu với bạn bè, máy, hoặc thử chế độ Thử thách.'),
          how: L(['Guard blocks most attacks, but a throw breaks guard. Crouch-kick must be blocked low.'],
                 ['가드는 대부분 막지만 잡기는 가드를 뚫어요. 앉아 킥은 앉아서 막아야 해요.'],
                 ['Đỡ chặn được hầu hết đòn, nhưng đòn vật phá được thế đỡ. Đá thấp phải ngồi đỡ.']) },
        { id: 'fishing', ic: '🎣', img: true, page: 'fishing.html', tags: ['solo'], place: L('Fishing Spot', '낚시터', 'Chỗ câu cá'),
          name: L('Fishing', '낚시', 'Câu cá'),
          text: L('Aim at a fish shadow, wait for the real bite, then reel it in without snapping the line. 19 entries to collect in your fish book.',
                  '물고기 그림자를 노려 던지고, 진짜 입질에 맞춰 챔질한 뒤 줄이 끊어지지 않게 감아요. 도감에 19종을 모아요.',
                  'Nhắm vào bóng cá, chờ cá cắn thật, rồi kéo lên mà không để đứt dây. Sưu tầm 19 loại trong sổ cá.'),
          how: L(['Hold to reel. When the fish shows "!!", let go so it can run.', 'Some fish come only at night, and one only in December. Check the 3 daily requests.'],
                 ['누르고 있으면 감아요. 물고기가 "!!" 하면 손을 떼서 풀어 줘요.', '밤에만 나오는 물고기, 12월에만 나오는 물고기도 있어요. 매일 3개의 부탁도 확인해요.'],
                 ['Giữ để kéo. Khi cá hiện "!!", thả tay ra để cá chạy.', 'Có cá chỉ ra ban đêm, và một loài chỉ có trong tháng 12. Xem 3 yêu cầu mỗi ngày.']) },
        { id: 'poker', ic: '🃏', img: true, page: 'poker.html', tags: ['online', 'cpu'], place: L('Tavern', '선술집', 'Quán rượu'),
          name: L("VALP Hold'em", 'VALP 홀덤', "VALP Hold'em"),
          text: L("Texas Hold'em with friends and CPU players. Play chips only: no real gold. Everyone starts with 3000.",
                  '친구들, 컴퓨터와 하는 텍사스 홀덤. 게임 칩만 써요 (골드 아님). 모두 3000칩으로 시작해요.',
                  "Texas Hold'em với bạn bè và máy. Chỉ dùng chip chơi, không phải vàng thật. Ai cũng bắt đầu với 3000."),
          how: L(['New to poker? Turn on 💡 help: it shows your hand name and your chance to win.'],
                 ['포커가 처음이면 💡 도움말을 켜요. 내 패 이름과 이길 확률을 알려 줘요.'],
                 ['Mới chơi poker? Bật 💡 trợ giúp: nó cho biết tên bài và cơ hội thắng của bạn.']) },
        { id: 'scout', ic: '🕹️', img: true, page: 'scout.html', tags: ['solo'], place: L('Arcade machine', '오락기', 'Máy trò chơi'),
          name: L('Scout Survivor', '스카우트 서바이버', 'Scout Survivor'),
          text: L('Survive a swarm of bugs. Your weapons fire by themselves; you just move and pick upgrades. Bosses drop chests that evolve your weapons.',
                  '벌레 떼 속에서 살아남아요. 무기는 자동으로 쏘니까 움직이면서 강화만 고르면 돼요. 보스 상자로 무기가 진화해요.',
                  'Sống sót giữa bầy bọ. Vũ khí tự bắn; bạn chỉ cần di chuyển và chọn nâng cấp. Boss rơi rương giúp vũ khí tiến hóa.') },
        { id: 'fruckdoku', ic: '🐸', img: true, page: 'fruckdoku.html', tags: ['solo'], place: L('Fruckdoku Pond', '프럭도쿠 연못', 'Ao Fruckdoku'),
          name: L('Fruckdoku', '프럭도쿠', 'Fruckdoku'),
          text: L('A logic puzzle with 500 levels: one frog in every row, column and color area, and frogs never touch. The 💡 hint teaches you why.',
                  '500단계 논리 퍼즐. 가로줄, 세로줄, 색 구역마다 개구리 한 마리, 개구리끼리는 붙으면 안 돼요. 💡 힌트가 이유까지 알려 줘요.',
                  'Câu đố logic 500 màn: mỗi hàng, cột và vùng màu có một chú ếch, và các chú ếch không chạm nhau. 💡 gợi ý giải thích vì sao.') }
      ] },

    { id: 'arcade', ic: '🕹️', title: L('Arcade: solo games', '오락실: 혼자 하는 게임', 'Khu trò chơi: chơi một mình'),
      intro: L('Open the Arcade from the arcade machine in town, or the 🕹️ button. Best scores are saved on your device.',
               '마을의 오락기나 🕹️ 버튼으로 오락실을 열어요. 최고 점수는 내 기기에 저장돼요.',
               'Mở Khu trò chơi từ máy trò chơi trong thị trấn hoặc nút 🕹️. Điểm cao nhất được lưu trên máy của bạn.'),
      items: [
        { id: 'arcade', ic: '🕹️', img: true, page: 'arcade.html', name: L('The Arcade hub', '오락실', 'Khu trò chơi'),
          text: L('All games in one place, with tabs: ⭐ For you, 🙂 Solo, 👥 Together, 📅 Daily, 🧰 Tools. ⭐ shows today\'s pick (the same for everyone) and new games.',
                  '모든 게임이 한곳에! 탭: ⭐추천, 🙂혼자, 👥같이, 📅매일, 🧰도구. ⭐에는 오늘의 추천(모두 같음)과 새 게임이 나와요.',
                  'Mọi trò chơi ở một chỗ, chia thẻ: ⭐ Gợi ý, 🙂 Solo, 👥 Nhóm, 📅 Mỗi ngày, 🧰 Tiện ích. ⭐ có trò gợi ý hôm nay (giống nhau cho mọi người) và trò mới.'),
          how: L(['👑 on a card = the online #1 player. Some games have online rankings on the end screen.'],
                 ['카드의 👑 = 온라인 1등. 끝 화면에서 온라인 순위를 볼 수 있는 게임도 있어요.'],
                 ['👑 trên thẻ = người đứng #1 online. Một số trò có bảng xếp hạng online ở màn hình kết thúc.']) },
        { id: 'jump', ic: '🐸', img: true, page: 'jump.html', tags: ['solo'], name: L('Fruckee Jump', '프럭키 점프', 'Fruckee Nhảy'),
          text: L('Hop up lily pads into the sky and space. Lotus pads = super jump, flies = points, watch out for bees.', '연잎을 밟고 하늘, 우주까지 올라가요. 연꽃은 슈퍼 점프, 파리는 점수, 벌은 조심!', 'Nhảy lên lá sen tới bầu trời và vũ trụ. Hoa sen = siêu nhảy, ruồi = điểm, cẩn thận ong.'),
          how: L(['Phone: hold the left or right half of the screen. Computer: ← →.'], ['휴대폰: 화면 왼쪽/오른쪽 반을 누르고 있어요. 컴퓨터: ← →.'], ['Điện thoại: giữ nửa trái hoặc phải màn hình. Máy tính: ← →.']) },
        { id: 'blocks', ic: '🟦', img: true, page: 'blocks.html', tags: ['solo'], name: L('VALP Blocks', '발프 블록', 'Khối VALP'),
          text: L('Drag blocks onto the board. Fill a row or column to pop it. Clear the whole board for +300!', '블록을 판에 끌어다 놓아요. 가로나 세로 줄을 채우면 펑! 판을 다 비우면 +300!', 'Kéo khối vào bàn. Lấp đầy hàng hoặc cột để nổ. Dọn sạch bàn được +300!') },
        { id: 'match', ic: '🍬', img: true, page: 'match.html', tags: ['solo'], name: L('VALP Match 3', '발프 3매치', 'VALP Ghép 3'),
          text: L('Swap two neighbors to line up 3 or more of the same friend.', '옆에 있는 두 개를 바꿔서 같은 친구 3개 이상을 맞춰요.', 'Đổi chỗ hai ô cạnh nhau để xếp 3 bạn giống nhau trở lên.') },
        { id: 'merge', ic: '🧩', img: true, page: 'merge.html', tags: ['solo'], name: L('VALP Merge', '발프 합치기', 'VALP Gộp'),
          text: L('Place friends on the board. 3 of the same touching = they merge into a bigger one. Keep one in your Pocket for later.', '친구를 판에 놓아요. 같은 친구 3개가 붙으면 더 큰 친구로 합쳐져요. 주머니에 하나 보관할 수 있어요.', 'Đặt bạn lên bàn. 3 bạn giống nhau chạm nhau = gộp thành bạn to hơn. Cất một bạn trong Túi để dùng sau.') },
        { id: 'hop', ic: '🐸', img: true, page: 'hop.html', tags: ['solo'], name: L('Road Hop', '폴짝 건너기', 'Nhảy qua đường'),
          text: L('Cross busy roads and rivers. Ride logs and lily pads, and don\'t wait too long: Frank is coming!', '차가 다니는 길과 강을 건너요. 통나무와 연잎을 타고, 너무 꾸물대면 프랭크가 와요!', 'Băng qua đường đông xe và sông. Đứng trên khúc gỗ, lá sen, và đừng chần chừ: Frank đang tới!') },
        { id: 'flies', ic: '🪰', img: true, page: 'flies.html', tags: ['solo'], name: L('Fly Catcher', '파리 잡기', 'Bắt ruồi'),
          text: L('Fruckee\'s tongue swings back and forth. Tap at the right moment to catch as many flies as you can in 60 seconds.', '프러키의 혀가 왔다 갔다 해요. 타이밍 맞춰 탭해서 60초 동안 파리를 많이 잡아요.', 'Lưỡi của Fruckee đung đưa qua lại. Chạm đúng lúc để bắt thật nhiều ruồi trong 60 giây.') },
        { id: 'balloon', ic: '🎈', img: true, page: 'balloon.html', tags: ['solo'], name: L('Balloon Bunny', '풍선 토끼', 'Thỏ bóng bay'),
          text: L('Hold to float up, let go to sink. Dodge trees, chimneys, spiky clouds and crows. Carrots = bonus.', '누르고 있으면 올라가고, 떼면 내려가요. 나무, 굴뚝, 가시 구름, 까마귀를 피해요. 당근은 보너스!', 'Giữ để bay lên, thả để hạ xuống. Né cây, ống khói, mây gai và quạ. Cà rốt = điểm thưởng.') },
        { id: 'breaker', ic: '🧱', img: true, page: 'breaker.html', tags: ['solo'], name: L('Tower Breaker', '타워 브레이커', 'Phá tháp'),
          text: L('Bounce the ball and break every brick of the VALP Tower. Catch items for wider paddles and more balls.', '공을 튕겨서 VALP 타워 벽돌을 모두 깨요. 아이템을 받으면 막대가 길어지거나 공이 늘어나요.', 'Bật bóng và phá hết gạch của Tháp VALP. Bắt vật phẩm để có thanh dài hơn và thêm bóng.') },
        { id: 'ski', ic: '⛷️', img: true, page: 'ski.html', tags: ['solo'], name: L('Snow Slope', '눈썰매 스키', 'Dốc tuyết'),
          text: L('Ski between the flags, dodge trees and snowmen, and tap in the air after a ramp to spin. Land before the spin ends!', '깃발 사이로 내려가고 나무와 눈사람을 피해요. 점프대에서 공중에 뜨면 탭해서 회전! 착지 전에 끝내야 해요.', 'Trượt giữa các lá cờ, né cây và người tuyết, chạm trên không sau dốc nhảy để xoay. Tiếp đất trước khi xoay xong!') },
        { id: 'rhythm', ic: '🥁', img: true, page: 'rhythm.html', tags: ['solo'], name: L('Rhythm Tap', '리듬 탭', 'Gõ theo nhịp'),
          text: L('A music game with 18 original VALP songs. Hit the notes as they reach the line: 4 keys (D F J K) or 5 keys with Space (D F Space J K). Keys side by side (F G H J) are in Settings.', 'VALP 오리지널 노래 18곡의 리듬 게임. 노트가 선에 닿을 때 눌러요. 4키(D F J K) 또는 스페이스를 더한 5키(D F 스페이스 J K). 가운데 붙인 배치(F G H J)는 설정에서 고를 수 있어요.', 'Trò âm nhạc với 18 bài hát gốc của VALP. Bấm nốt khi chạm vạch: 4 phím (D F J K) hoặc 5 phím thêm Space (D F Space J K). Kiểu phím sát nhau (F G H J) có trong Cài đặt.'),
          how: L(['On a phone, tap the lanes. Pick an easy song first: Lv.1 to Lv.15.'], ['휴대폰은 레인을 탭해요. 처음엔 쉬운 곡부터: Lv.1~Lv.15.'], ['Trên điện thoại, chạm vào làn. Hãy chọn bài dễ trước: Lv.1 đến Lv.15.']) },
        { id: 'memory', ic: '🃏', img: true, page: 'memory.html', tags: ['solo'], name: L('Match the Pairs', '캐릭터 짝맞추기', 'Lật hình tìm cặp'),
          text: L('Flip two cards at a time and find the VALP twins with as few flips as you can.', '카드를 두 장씩 뒤집어 같은 VALP 캐릭터를 찾아요. 적게 뒤집을수록 좋아요.', 'Lật hai thẻ mỗi lần và tìm cặp nhân vật VALP, càng ít lần càng tốt.') },
        { id: 'reaction', ic: '⚡', img: true, page: 'reaction.html', tags: ['solo'], name: L('Reaction Test', '반응속도', 'Thử phản xạ'),
          text: L('Wait while the screen is red. When it turns green, tap as fast as you can. Tapping too early = +50 ms.', '빨간 화면에서 기다리다가 초록으로 바뀌면 최대한 빨리 탭! 너무 빨리 누르면 +50ms.', 'Chờ khi màn hình đỏ. Khi chuyển xanh, chạm thật nhanh. Chạm sớm = +50 ms.') },
        { id: 'defense', ic: '🛡️', img: true, page: 'defense.html', tags: ['solo'], name: L('VALP Defense', '발프 디펜스', 'Phòng thủ VALP'),
          text: L('Place VALP friends along the path to stop Frank\'s zombie army. Tap a friend to upgrade it up to ★★★. 6 maps, ♾️ endless mode, and a 🏆 weekly challenge map with an online ranking.', '길가에 VALP 친구들을 세워 프랭크의 좀비 군단을 막아요. 친구를 눌러 ★★★까지 업그레이드! 맵 6개, ♾️ 무한 모드, 온라인 순위가 있는 🏆 주간 도전 맵도 있어요.', 'Đặt các bạn VALP dọc đường để chặn đội quân zombie của Frank. Chạm một bạn để nâng cấp tới ★★★. 6 bản đồ, chế độ ♾️ vô tận và 🏆 thử thách tuần có bảng xếp hạng online.') },
        { id: 'run', ic: '🏃', img: true, page: 'run.html', tags: ['solo'], name: L('VALP Dash', '발프 질주', 'VALP Lao Nhanh'),
          text: L('Run down a 3-lane road seen from behind. Swipe to change lanes, jump over hay bales, slide under bars, and grab coins and the letters V-A-L-P.',
                  '뒤에서 보는 3차선 길을 달려요. 밀어서 줄을 바꾸고, 건초는 점프, 막대는 미끄러져 지나가고, 동전과 V-A-L-P 글자를 모아요.',
                  'Chạy trên con đường 3 làn nhìn từ phía sau. Vuốt để đổi làn, nhảy qua kiện rơm, trượt dưới thanh chắn, nhặt xu và các chữ V-A-L-P.'),
          how: L(['Swipe up = jump, swipe down = slide (arrow keys on a computer).', '🧲 magnet, 🫧 shield and 🪷 lily dash help you. Your best score goes on the online ranking.'],
                 ['위로 밀기 = 점프, 아래로 밀기 = 미끄러지기 (컴퓨터는 방향키).', '🧲 자석, 🫧 방패, 🪷 연잎 대시가 도와줘요. 최고 점수는 온라인 순위에 올라가요.'],
                 ['Vuốt lên = nhảy, vuốt xuống = trượt (phím mũi tên trên máy tính).', '🧲 nam châm, 🫧 khiên và 🪷 lướt lá sen giúp bạn. Điểm cao nhất lên bảng xếp hạng online.']) },
        { id: 'platform', ic: '🍀', img: true, page: 'platform.html', tags: ['solo'], name: L("Fruckee's Big Hop", '프러키의 대점프', 'Cú nhảy lớn của Fruckee'),
          text: L('A side-view adventure: 18 stages in 6 worlds (meadow, snow hills, factory, snowy mountain, under the sea, top of VALP Tower), then a boss fight with Frank on the tower roof.',
                  '옆에서 보는 모험 게임: 6개 세계(들판, 눈꽃 언덕, 공장, 눈 덮인 산, 바닷속, VALP 타워 꼭대기)의 18개 스테이지, 마지막엔 타워 옥상에서 프랭크와 보스전!',
                  'Phiêu lưu màn hình ngang: 18 màn trong 6 thế giới (đồng cỏ, đồi tuyết, nhà máy, núi tuyết, đáy biển, đỉnh Tháp VALP), rồi đánh boss Frank trên nóc tháp.'),
          how: L(['👅 (or <kbd>X</kbd>) licks small enemies and grabs red berry hooks to swing. Under the sea, tap jump to swim.', 'Find the 3 golden flies in every stage, and one ⭐ hidden star behind a fake wall.'],
                 ['👅 (또는 <kbd>X</kbd>)로 작은 적을 먹고, 빨간 열매 고리를 잡아 날아가요. 바닷속에서는 점프를 톡톡 눌러 헤엄쳐요.', '스테이지마다 황금 파리 3마리, 그리고 가짜 벽 뒤에 숨은 ⭐ 별 1개를 찾아봐요.'],
                 ['👅 (hoặc <kbd>X</kbd>) liếm kẻ địch nhỏ và móc vào quả mọng đỏ để đu. Dưới biển, bấm nhảy để bơi.', 'Tìm 3 con ruồi vàng trong mỗi màn, và một ⭐ ngôi sao ẩn sau bức tường giả.']) }
      ] },

    { id: 'together', ic: '👥', title: L('Arcade: play together', '오락실: 같이 하는 게임', 'Khu trò chơi: chơi cùng nhau'),
      intro: L('One person makes a room, the others join from the list or with a room code / invite link. Games with 🤖 can also be played against the computer.',
               '한 명이 방을 만들고, 다른 사람은 목록이나 방 코드/초대 링크로 들어와요. 🤖 표시가 있으면 컴퓨터랑도 할 수 있어요.',
               'Một người tạo phòng, người khác vào từ danh sách hoặc bằng mã phòng / đường link mời. Trò có 🤖 cũng chơi được với máy.'),
      items: [
        { id: 'kart', ic: '🏎️', img: true, page: 'kart.html', tags: ['online', 'cpu'], name: L('VALP Kart', '발프 카트', 'VALP Kart'),
          text: L('A kart race. The kart drives itself: you only steer. Drive through 🍀 bubbles for items and press 🎁 to use them.', '카트 경주! 카트는 알아서 달리니까 방향만 조정해요. 🍀 방울을 지나가면 아이템, 🎁로 써요.', 'Đua xe kart. Xe tự chạy, bạn chỉ lái. Đi qua bong bóng 🍀 để lấy vật phẩm và bấm 🎁 để dùng.') },
        { id: 'cards', ic: '🎴', img: true, page: 'cards.html', tags: ['online', 'cpu'], name: L('VALP Card Clash', '발프 카드 배틀', 'VALP Đấu Thẻ'),
          text: L('A card battle with VALP characters. Put cards in 3 lanes, press Go!, and each card hits the one in front of it, or the other player\'s hearts if the lane is empty.',
                  'VALP 캐릭터 카드 배틀! 3줄에 카드를 내고 Go!를 누르면 카드가 앞의 카드를, 줄이 비어 있으면 상대 하트를 때려요.',
                  'Đấu thẻ với các nhân vật VALP. Đặt thẻ vào 3 làn, bấm Go!, mỗi thẻ đánh thẻ phía trước, hoặc đánh vào trái tim đối thủ nếu làn trống.'),
          how: L(['New cards are sleepy for one turn (⚡ cards are not).', 'Win games to collect all 23 cards and build your own deck of 10.'],
                 ['새로 낸 카드는 한 턴 졸아요 (⚡ 카드는 바로 움직여요).', '이기면 카드를 받아요. 23장을 모아 10장짜리 내 덱을 만들어요.'],
                 ['Thẻ mới buồn ngủ một lượt (thẻ ⚡ thì không).', 'Thắng để sưu tầm đủ 23 thẻ và tạo bộ bài 10 thẻ của riêng bạn.']) },
        { id: 'escape', ic: '🗝️', img: true, page: 'escape.html', tags: ['coop'], name: L('Escape Room', '탈출방', 'Phòng thoát hiểm'),
          text: L('Boo the ghost locked two friends in a house, one on each side of a wall. The clue for each lock is always on YOUR FRIEND\'s side, so talk to each other to escape 3 rooms.',
                  '유령 부가 두 친구를 벽 양쪽에 가뒀어요. 자물쇠의 단서는 항상 친구 쪽에 있어요. 서로 말로 알려 주며 방 3개를 탈출해요.',
                  'Hồn ma Boo nhốt hai người bạn trong một ngôi nhà, mỗi người một bên tường. Manh mối cho mỗi ổ khóa luôn ở phía BẠN KIA, nên hãy nói cho nhau để thoát 3 phòng.'),
          how: L(['Best with 2 players. Alone, use the 🔄 cat flap to switch sides.', 'Stuck? 💡 gives a hint (fewer hints = more ⭐).'],
                 ['2명이 하면 제일 재밌어요. 혼자면 🔄 고양이 문으로 반대쪽에 갈 수 있어요.', '막히면 💡 힌트 (힌트를 덜 쓰면 ⭐가 더 많아요).'],
                 ['Hay nhất với 2 người. Chơi một mình thì dùng 🔄 cửa mèo để đổi bên.', 'Bí? 💡 cho gợi ý (ít gợi ý hơn = nhiều ⭐ hơn).']) },
        { id: 'bombs', ic: '💣', img: true, page: 'bombs.html', tags: ['online', 'cpu'], name: L('Boom Berry Maze', '펑펑 열매 미로', 'Mê cung quả nổ'),
          text: L('Drop berry bombs next to bushes and step out of the blast. A blast traps you in a jam bubble: a teammate touch saves you, a rival touch pops you. Free for all or 2 vs 2 teams, 10 items, 5 maps.', '덤불 옆에 열매 폭탄을 놓고 폭발을 피해요. 맞으면 잼 방울에 갇히고, 팀원이 닿으면 구출, 상대가 닿으면 탈락! 개인전과 2:2 팀전, 아이템 10가지, 맵 5개.', 'Đặt quả bom cạnh bụi cây rồi tránh vụ nổ. Trúng nổ bị kẹt trong bong bóng mứt: đồng đội chạm thì được cứu, đối thủ chạm thì bị loại. Chơi riêng hoặc đội 2 đấu 2, 10 vật phẩm, 5 bản đồ.') },
        { id: 'cook', ic: '🍳', img: true, page: 'cook.html', tags: ['coop'], name: L('VALP Diner', '발프 식당', 'Quán ăn VALP'),
          text: L('Cook together: take food from the box, chop it, cook it, put it on a plate and serve. Don\'t let it burn! Frog chefs help if you play alone.', '다 같이 요리해요. 재료를 꺼내 썰고, 굽고, 접시에 담아 내보내요. 타지 않게 조심! 혼자면 개구리 요리사가 도와요.', 'Cùng nấu ăn: lấy đồ, cắt, nấu, bày ra đĩa và mang ra. Đừng để cháy! Chơi một mình thì có đầu bếp ếch giúp.') },
        { id: 'pond', ic: '🛡️', img: true, page: 'pond.html', tags: ['coop'], name: L('Guard the Pond', '연못 지키기', 'Bảo vệ ao'),
          text: L('Bugs march to Fruckee\'s pond. Walk near them and you swat them by yourself. Stand close to friends to swat faster. 10 waves!', '벌레들이 프러키 연못으로 와요. 가까이 가면 자동으로 잡아요. 친구 옆에 있으면 더 빨라요. 10웨이브!', 'Bọ kéo đến ao của Fruckee. Lại gần là tự động đập. Đứng gần bạn bè để đập nhanh hơn. 10 đợt!') },
        { id: 'snowball', ic: '❄️', img: true, page: 'snowball.html', tags: ['coop'], name: L('Snowball Fight', '눈싸움', 'Ném tuyết'),
          text: L('Red team vs blue team, or everyone against snowman bots. Throw snowballs and hide behind snow walls.', '빨강 팀 대 파랑 팀, 또는 모두 함께 눈사람 봇과 싸워요. 눈 벽 뒤에 숨어서 던져요.', 'Đội đỏ đấu đội xanh, hoặc mọi người cùng đấu người tuyết. Ném bóng tuyết và nấp sau tường tuyết.') },
        { id: 'redlight', ic: '🚦', img: true, page: 'redlight.html', tags: ['online'], name: L('Red Light, Green Light', '무궁화 꽃이 피었습니다', 'Đèn đỏ, đèn xanh'),
          text: L('Run while he sings, freeze when he turns around. Watch the song bar: sometimes it is fast, sometimes slow!', '노래하는 동안 달리고, 돌아보면 멈춰요! 노래 막대를 잘 봐요. 빠를 때도, 느릴 때도 있어요.', 'Chạy khi anh ấy hát, đứng im khi anh ấy quay lại. Để ý thanh bài hát: lúc nhanh, lúc chậm!') },
        { id: 'yut', ic: '🎲', img: true, page: 'yut.html', tags: ['online', 'cpu'], name: L('Yut Nori', '윷놀이', 'Yut Nori'),
          text: L('The Korean board game for 2-4 players. Throw the sticks, take shortcuts at the corners, and piggyback your pieces.', '2~4명이 하는 윷놀이. 윷을 던지고, 모서리에서 지름길로 가고, 말을 업어서 함께 가요.', 'Trò chơi bàn cờ Hàn Quốc cho 2-4 người. Tung que, đi đường tắt ở góc, và cõng quân cùng đi.'),
          how: L(['Yut and Mo give you another throw. Bring all pieces home to win.'], ['윷이나 모가 나오면 한 번 더! 말을 모두 집에 보내면 이겨요.'], ['Yut và Mo cho bạn thêm một lượt tung. Đưa hết quân về nhà để thắng.']) },
        { id: 'four', ic: '🔴', img: true, page: 'four.html', tags: ['online', 'cpu'], name: L('Frog Four', '개구리 사목', 'Bốn chú ếch'),
          text: L('Drop frogs into the pond. Get 4 in a row (across, up or diagonal) before your friend does.', '개구리를 연못에 떨어뜨려요. 가로, 세로, 대각선으로 먼저 4마리를 이으면 이겨요.', 'Thả ếch vào ao. Xếp 4 con thẳng hàng (ngang, dọc, chéo) trước bạn của bạn.') },
        { id: 'omok', ic: '⚫', img: true, page: 'omok.html', tags: ['online', 'cpu'], name: L('Omok', '오목', 'Cờ Omok'),
          text: L('Five in a row on a Go board. 🛡 shows dangerous spots, 💡 gives a hint.', '바둑판에서 다섯 개를 나란히! 🛡는 위험한 곳을, 💡는 힌트를 보여 줘요.', 'Năm quân thẳng hàng trên bàn cờ vây. 🛡 chỉ chỗ nguy hiểm, 💡 cho gợi ý.') },
        { id: 'typing', ic: '⌨️', img: true, page: 'typing.html', tags: ['online'], name: L('Typing Race', '타자 레이스', 'Đua gõ phím'),
          text: L('Type 20 words in Korean, English or both, and reach the 🏁 flag first. Right words in a row = 🔥 combo.', '한글, 영어, 섞어서 20단어를 쳐서 🏁 깃발에 먼저 도착해요. 연속으로 맞히면 🔥 콤보!', 'Gõ 20 từ tiếng Hàn, tiếng Anh hoặc cả hai, và đến cờ 🏁 trước. Gõ đúng liên tục = 🔥 combo.') },
        { id: 'draw', ic: '🎨', img: true, page: 'draw.html', tags: ['online'], name: L('Draw & Guess', '그림 맞히기', 'Vẽ và đoán'),
          text: L('One person draws a secret word, everyone else types guesses. Faster guesses get more points.', '한 명이 비밀 단어를 그리고, 나머지는 정답을 쳐서 맞혀요. 빨리 맞힐수록 점수가 높아요.', 'Một người vẽ từ bí mật, những người khác gõ câu đoán. Đoán càng nhanh càng nhiều điểm.') },
        { id: 'quiz', ic: '❓', img: true, page: 'quiz.html', tags: ['online'], name: L('VALP Quiz', '발프 퀴즈', 'Đố vui VALP'),
          text: L('A live quiz show. The host shows questions, everyone answers on their phone. Fast right answers score more. Solo practice too.', '실시간 퀴즈쇼! 진행자가 문제를 내면 모두 휴대폰으로 답해요. 빨리 맞힐수록 점수 UP. 혼자 연습도 돼요.', 'Chương trình đố vui trực tiếp. Người dẫn đưa câu hỏi, mọi người trả lời trên điện thoại. Đúng nhanh được nhiều điểm. Có cả luyện tập một mình.') },
        { id: 'bingo', ic: '🔢', img: true, page: 'bingo.html', tags: ['online'], name: L('Bingo Night', '빙고 나이트', 'Đêm Bingo'),
          text: L('The host calls numbers, you mark your card. First to make a line shouts BINGO!', '진행자가 번호를 부르면 내 카드에 표시해요. 줄을 먼저 만들면 빙고!', 'Người dẫn gọi số, bạn đánh dấu thẻ. Ai xếp được hàng trước thì hô BINGO!') }
      ] },

    { id: 'daily', ic: '📅', title: L('Every day', '매일 하는 것', 'Mỗi ngày'),
      intro: L('Come back once a day: these give you something new every day.', '하루 한 번 들러요. 매일 새로운 게 있어요.', 'Ghé mỗi ngày một lần: mỗi ngày đều có điều mới.'),
      items: [
        { id: 'quests', ic: '🎯', img: true, tags: ['daily'], name: L('Daily quests', '오늘의 퀘스트', 'Nhiệm vụ hằng ngày'),
          text: L('3 small quests every day, like "play 2 games", "wave at someone" or "help a townsperson". Finish all 3 to get a ⭐ star.',
                  '매일 작은 퀘스트 3개: "게임 2판 하기", "누군가에게 손 흔들기", "마을 사람 도와주기" 같은 것들. 3개를 다 하면 ⭐ 별을 받아요.',
                  'Mỗi ngày 3 nhiệm vụ nhỏ, như "chơi 2 trò", "vẫy tay với ai đó" hay "giúp một dân làng". Hoàn thành cả 3 để nhận ⭐ sao.'),
          how: L(['Find them under 📋 Today in town. Tap a row to go do it.', 'Stars give badges at 1, 7 and 30 days. On weekends one quest is the World Boss.'],
                 ['마을의 📋 오늘 할 일 아래에 있어요. 줄을 누르면 바로 하러 가요.', '별 1, 7, 30개마다 배지를 받아요. 주말에는 퀘스트 하나가 월드 보스예요.'],
                 ['Xem ở 📋 Hôm nay trong thị trấn. Chạm một dòng để đi làm ngay.', 'Sao cho huy hiệu ở mốc 1, 7 và 30 ngày. Cuối tuần có một nhiệm vụ là Boss thế giới.']) },
        { id: 'stamps', ic: '📮', img: true, page: 'stamps.html', tags: ['daily'], name: L('Stamp Card', '출석 도장', 'Thẻ tem'),
          text: L('Get one stamp a day. Stamps only add up, so missing a day is OK. 7, 14 and 30 stamps give badges you can wear.', '하루에 도장 하나! 빠져도 줄어들지 않아요. 7, 14, 30개를 모으면 달 수 있는 배지를 받아요.', 'Mỗi ngày một tem. Tem chỉ cộng thêm, bỏ một ngày cũng không sao. 7, 14 và 30 tem cho huy hiệu có thể đeo.') },
        { id: 'word', ic: '🔤', img: true, page: 'word.html', tags: ['daily'], name: L('Word of the Day', '오늘의 단어', 'Từ của ngày'),
          text: L('Guess today\'s secret 5-letter English word in 6 tries. ⭐ = right letter, right place. 💧 = in the word, wrong place. Everyone gets the same word.', '오늘의 영어 5글자 단어를 6번 안에 맞혀요. ⭐ = 글자와 자리 모두 맞음, 💧 = 글자는 있지만 자리가 달라요. 모두 같은 단어예요.', 'Đoán từ tiếng Anh 5 chữ cái bí mật hôm nay trong 6 lần. ⭐ = đúng chữ đúng chỗ. 💧 = có trong từ nhưng sai chỗ. Mọi người cùng một từ.') },
        { id: 'fortune', ic: '🥠', img: true, page: 'fortune.html', tags: ['daily'], name: L("Today's Fortune", '오늘의 운세', 'Vận may hôm nay'),
          text: L('Tap the fortune cookie 3 times to crack it. 100 different fortunes to collect, plus a lucky number, color and VALP friend.', '포춘쿠키를 3번 톡톡 깨요. 운세 100개를 모으고, 행운의 숫자, 색, VALP 친구도 나와요.', 'Chạm bánh may mắn 3 lần để bẻ. Có 100 lời chúc để sưu tầm, cùng số, màu và người bạn VALP may mắn.') },
        { id: 'me', ic: '🏅', img: true, page: 'me.html', tags: ['tool'], name: L('My Badges', '내 배지', 'Huy hiệu của tôi'),
          text: L('33 badges you earn by playing: first games, high scores, collections and more. See what is next to unlock.', '게임하면서 받는 배지 33개: 첫 게임, 최고 점수, 수집 등. 다음에 받을 배지도 보여요.', '33 huy hiệu nhận được khi chơi: trò đầu tiên, điểm cao, sưu tầm và hơn nữa. Xem huy hiệu tiếp theo.') }
      ] },

    { id: 'tools', ic: '🧰', title: L('Fun tools', '재밌는 도구', 'Tiện ích vui'),
      intro: L('Not games, but fun things to do with friends.', '게임은 아니지만 친구들과 함께 하면 재밌는 것들.', 'Không phải trò chơi, nhưng vui khi làm cùng bạn bè.'),
      items: [
        { id: 'photo', ic: '📸', img: true, page: 'photo.html', tags: ['tool'], name: L('Photo Booth', '포토부스', 'Buồng chụp ảnh'),
          text: L('Put up to 6 residents in front of a town background, add stickers, a caption and a frame, then save or share the picture.', '주민 최대 6명을 마을 배경 앞에 세우고 스티커, 글, 액자를 넣어 사진을 저장하거나 공유해요.', 'Đặt tối đa 6 cư dân trước khung cảnh thị trấn, thêm nhãn dán, chữ và khung, rồi lưu hoặc chia sẻ ảnh.') },
        { id: 'gallery', ic: '👥', img: true, page: 'gallery.html', tags: ['tool'], name: L('Resident Book', '주민 도감', 'Sổ cư dân'),
          text: L('Meet every resident of VALP Town. Tap someone to say hi or take a photo with them.', 'VALP 마을의 모든 주민을 만나요. 누르면 인사하거나 같이 사진을 찍을 수 있어요.', 'Gặp gỡ mọi cư dân của Thị trấn VALP. Chạm vào ai đó để chào hoặc chụp ảnh cùng họ.') },
        { id: 'guestbook', ic: '📖', img: true, page: 'guestbook.html', tags: ['tool'], name: L('Guestbook', '방명록', 'Sổ lưu bút'),
          text: L('Leave a short message for the whole town. Visitors from other servers are welcome to write too!', '마을 모두에게 짧은 글을 남겨요. 다른 서버에서 온 손님도 환영해요!', 'Để lại lời nhắn ngắn cho cả thị trấn. Khách từ máy chủ khác cũng được viết!') },
        { id: 'calendar', ic: '📅', img: true, page: 'calendar.html', tags: ['tool'], name: L('Event Calendar', '행사 달력', 'Lịch sự kiện'),
          text: L('Alliance events shown in YOUR time zone, with a countdown to the next one. Add an event to your own calendar with one tap.', '연맹 행사를 내 시간대로 보여 주고, 다음 행사까지 카운트다운해요. 한 번 눌러 내 달력에 추가할 수 있어요.', 'Sự kiện liên minh theo múi giờ CỦA BẠN, có đếm ngược đến sự kiện kế tiếp. Thêm vào lịch của bạn chỉ với một chạm.') },
        { id: 'host', ic: '🎤', img: true, page: 'host.html', tags: ['tool'], name: L('VALP Night Host Kit', 'VALP 나이트 진행 도구', 'Bộ công cụ dẫn VALP Night'),
          text: L('For event hosts (R4/R5): a run sheet, room links for each game, a big timer and ready-made announcements in 3 languages.', '행사 진행자(R4/R5)용: 순서표, 게임별 방 링크, 큰 타이머, 3개 언어 공지문.', 'Dành cho người dẫn sự kiện (R4/R5): kịch bản, link phòng cho từng trò, đồng hồ lớn và thông báo soạn sẵn 3 thứ tiếng.') },
        { id: 'settings', ic: '⚙️', img: true, tags: ['tool'], name: L('Sound and easy-to-see settings', '소리와 보기 편한 설정', 'Cài đặt âm thanh và dễ nhìn'),
          text: L('One settings window for every page: sound on/off, volume, phone vibration, bigger letters, a clearer font, color-blind colors and less screen shaking.',
                  '모든 화면에 함께 적용되는 설정 창: 소리 켜기/끄기, 음량, 진동, 큰 글씨, 또렷한 글꼴, 색약용 색, 화면 흔들림 줄이기.',
                  'Một cửa sổ cài đặt cho mọi trang: bật/tắt âm thanh, âm lượng, rung, chữ to hơn, phông chữ rõ hơn, màu cho người mù màu và giảm rung màn hình.'),
          how: L(['In town: ☰ menu → 🔊 Sound. In games: the ⚙️ button.'],
                 ['마을: ☰ 메뉴 → 🔊 소리. 게임 안: ⚙️ 버튼.'],
                 ['Trong thị trấn: menu ☰ → 🔊 Âm thanh. Trong trò chơi: nút ⚙️.']) },
        { id: 'app', ic: '📲', img: true, tags: ['tool'], name: L('Put VALP Town on your home screen', '홈 화면에 VALP 마을 앱 추가', 'Đưa Thị trấn VALP ra màn hình chính'),
          text: L('Add VALP Town to your phone\'s home screen and it opens like an app, full screen, with its own icon.',
                  '휴대폰 홈 화면에 추가하면 앱처럼 전체 화면으로, 전용 아이콘으로 열려요.',
                  'Thêm Thị trấn VALP vào màn hình chính và nó mở như một ứng dụng, toàn màn hình, có biểu tượng riêng.'),
          how: L(['Android Chrome: browser menu ⋮ → <b>Install app</b> or <b>Add to Home screen</b>.', 'iPhone Safari: Share ⬆️ → <b>Add to Home Screen</b>.'],
                 ['안드로이드 크롬: 브라우저 메뉴 ⋮ → <b>앱 설치</b> 또는 <b>홈 화면에 추가</b>.', '아이폰 사파리: 공유 ⬆️ → <b>홈 화면에 추가</b>.'],
                 ['Android Chrome: menu ⋮ → <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>.', 'iPhone Safari: Chia sẻ ⬆️ → <b>Thêm vào MH chính</b>.']) }
      ] }
  ];

  const FAQ = [
    [L('Is my score saved?', '점수가 저장되나요?', 'Điểm của tôi có được lưu không?'),
     L('Best scores are saved on this phone or computer. Some games also have an online ranking. If you change devices, your local best scores do not move with you.',
       '최고 점수는 지금 쓰는 휴대폰/컴퓨터에 저장돼요. 온라인 순위가 있는 게임도 있어요. 기기를 바꾸면 기기에 저장된 점수는 따라오지 않아요.',
       'Điểm cao nhất được lưu trên điện thoại hoặc máy tính này. Một số trò có xếp hạng online. Đổi máy thì điểm lưu trên máy cũ không đi theo.')],
    [L('Can guests play the online games?', '손님도 온라인 게임을 할 수 있나요?', 'Khách có chơi được trò online không?'),
     L('Yes! Guests can join rooms in most games. Hosting a quiz or bingo needs a member account.',
       '네! 대부분의 게임에서 손님도 방에 들어갈 수 있어요. 퀴즈나 빙고를 진행하려면 멤버 계정이 필요해요.',
       'Có! Khách vào phòng được ở hầu hết các trò. Làm người dẫn đố vui hoặc bingo cần tài khoản thành viên.')],
    [L('How do I invite a friend to my game room?', '친구를 게임 방에 어떻게 불러요?', 'Làm sao mời bạn vào phòng chơi?'),
     L('After you make a room, share the room code or the invite link (🔗). Your friend opens the link and lands right in your room.',
       '방을 만든 뒤 방 코드나 초대 링크(🔗)를 보내요. 친구가 링크를 열면 바로 내 방으로 들어와요.',
       'Sau khi tạo phòng, gửi mã phòng hoặc link mời (🔗). Bạn của bạn mở link là vào thẳng phòng.')],
    [L('The game is too small or sideways on my phone.', '휴대폰에서 게임이 작거나 옆으로 보여요.', 'Trò chơi quá nhỏ hoặc bị xoay ngang trên điện thoại.'),
     L('Action games play best with the phone turned sideways. Use the ⛶ full screen button if a game has one.',
       '액션 게임은 휴대폰을 가로로 돌리면 더 잘 보여요. ⛶ 전체 화면 버튼이 있으면 눌러 보세요.',
       'Trò hành động chơi tốt nhất khi xoay ngang điện thoại. Bấm nút ⛶ toàn màn hình nếu có.')],
    [L('A new feature says "almost ready" or does not show up.', '새 기능이 "곧 열려요"라고 나오거나 안 보여요.', 'Tính năng mới báo "sắp sẵn sàng" hoặc không hiện ra.'),
     L('Letters, gardens, town polls, home likes and the World Boss ranking need a small server update from the leader. Until then they show "almost ready" or stay hidden. Everything else works already.',
       '편지, 텃밭, 마을 투표, 집 좋아요, 월드 보스 순위는 리더가 서버를 한 번 업데이트해야 열려요. 그 전에는 "곧 열려요"라고 나오거나 안 보여요. 나머지는 지금 다 돼요.',
       'Thư, vườn, bình chọn thị trấn, lượt thích nhà và bảng xếp hạng Boss thế giới cần thủ lĩnh cập nhật máy chủ một chút. Trước đó chúng hiện "sắp sẵn sàng" hoặc bị ẩn. Mọi thứ khác đã dùng được.')],
    [L('I found a bug or have an idea.', '버그를 찾았거나 아이디어가 있어요.', 'Tôi thấy lỗi hoặc có ý tưởng.'),
     L('Press 💬 Feedback on any page, or the Feedback box (📮) next to Fruckee\'s pond in town. Members and guests can both write.',
       '어느 화면에서든 💬 의견을 누르거나, 마을의 프러키 연못 옆 의견함(📮)에 써 주세요. 멤버와 손님 모두 쓸 수 있어요.',
       'Bấm 💬 Góp ý ở bất kỳ trang nào, hoặc Hộp góp ý (📮) cạnh ao của Fruckee trong thị trấn. Thành viên và khách đều viết được.')]
  ];

  const QUICK = [
    L(['Come in', 'Log in with your in-game name, or tap Guest.'], ['들어오기', '게임 닉네임으로 로그인하거나 손님을 눌러요.'], ['Vào thị trấn', 'Đăng nhập bằng tên trong game, hoặc chọn Khách.']),
    L(['Look around', 'Walk, say hi with 😊, water your pot, and use 🧭 Guide to find places.'], ['둘러보기', '걸어 다니며 😊로 인사하고, 화분에 물 주고, 🧭 안내로 장소를 찾아요.'], ['Dạo quanh', 'Đi dạo, chào bằng 😊, tưới chậu cây, và dùng 🧭 Hướng dẫn để tìm chỗ.']),
    L(['Play', 'Open the 🕹️ Arcade: 40+ games, alone or with friends.'], ['놀기', '🕹️ 오락실을 열어요: 게임 40개 이상, 혼자 또는 친구랑.'], ['Chơi', 'Mở 🕹️ Khu trò chơi: hơn 40 trò, một mình hoặc với bạn bè.'])
  ];

  const $ = id => document.getElementById(id);
  const t = (k, v) => VALPLang.t(k, v);
  const P = v => VALPLang.pick(v);
  const lines = v => { if (!v) return []; const l = VALPLang.get(); return v[l] || v.en || []; };
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function cardHtml(it) {
    const img = it.img === true ? it.id : it.img;
    const shot = img
      ? `<button class="shot" type="button" data-zoom="images/guide/${img}.jpg" aria-label="${esc(P(it.name))}"><img src="images/guide/${img}.jpg?v=20261220a" alt="" loading="lazy" decoding="async"></button>`
      : `<div class="noshot">${it.ic}</div>`;
    const tags = (it.tags || []).map(k => `<span class="tag ${k === 'cpu' ? 'online' : k}">${esc(t('tag.' + k))}</span>`).join('');
    const how = lines(it.how);
    return `<article class="gcard" data-id="${it.id}">${shot}<div class="body">
      <h3>${it.ic} ${esc(P(it.name))} ${tags}</h3>
      <p>${esc(P(it.text))}</p>
      ${how.length ? `<ul>${how.map(h => `<li>${h}</li>`).join('')}</ul>` : ''}
      ${it.place ? `<p style="font-size:13px;color:var(--gold)">${esc(t('gd.inTown', { place: P(it.place) }))}</p>` : ''}
      ${it.page ? `<div class="go"><a class="btn gold" href="${it.page}">${esc(t('gd.open'))}</a></div>` : ''}
    </div></article>`;
  }

  function render() {
    const q = $('q').value.trim().toLowerCase();
    $('qClear').hidden = !q;
    $('quick').hidden = !!q;
    $('quick').innerHTML = QUICK.map((v, i) => { const [h, p] = v[VALPLang.get()] || v.en; return `<div class="qs"><span class="n">${i + 1}</span><b>${esc(h)}</b><p>${esc(p)}</p></div>`; }).join('');
    const match = it => !q || strip([P(it.name), P(it.text), lines(it.how).join(' '), it.id, it.place ? P(it.place) : '', it.name.en, it.name.ko]
      .join(' ')).toLowerCase().includes(q);
    let html = '', shown = 0;
    for (const s of SECTIONS) {
      const items = s.items.filter(it => match(it));
      if (!items.length) continue;
      shown += items.length;
      html += `<section id="s-${s.id}"><h2>${s.ic} ${esc(P(s.title))}</h2>${q ? '' : `<p class="intro">${esc(P(s.intro))}</p>`}<div class="cards">${items.map(cardHtml).join('')}</div></section>`;
    }
    const faq = FAQ.filter(([qq, a]) => !q || (P(qq) + ' ' + P(a)).toLowerCase().includes(q));
    if (faq.length) {
      shown += faq.length;
      html += `<section id="s-faq" class="faq"><h2>💡 ${esc(P(L('Questions', '자주 묻는 질문', 'Câu hỏi thường gặp')))}</h2>` +
        faq.map(([qq, a]) => `<details${q ? ' open' : ''}><summary>${esc(P(qq))}</summary><p>${esc(P(a))}</p></details>`).join('') + '</section>';
    }
    $('list').innerHTML = html;
    $('empty').hidden = shown > 0;
    $('toc').innerHTML = SECTIONS.map(s => `<a href="#s-${s.id}" data-sec="${s.id}">${s.ic} ${esc(P(s.title))}</a>`).join('') +
      `<a href="#s-faq" data-sec="faq">💡 ${esc(P(L('Questions', '질문', 'Câu hỏi')))}</a>`;
    $('toc').hidden = !!q;
    spy();
  }

  // highlight the section you are reading in the sticky menu
  function spy() {
    let cur = null;
    document.querySelectorAll('#list section').forEach(sec => { if (sec.getBoundingClientRect().top < 120) cur = sec.id.slice(2); });
    document.querySelectorAll('#toc a').forEach(a => {
      const on = a.dataset.sec === cur;
      if (on && !a.classList.contains('on')) a.scrollIntoView({ block: 'nearest', inline: 'center' });
      a.classList.toggle('on', on);
    });
    $('toTop').hidden = scrollY < 600;
  }
  let spyQueued = false;
  addEventListener('scroll', () => { if (!spyQueued) { spyQueued = true; requestAnimationFrame(() => { spyQueued = false; spy(); }); } }, { passive: true });

  $('q').addEventListener('input', render);
  $('qClear').onclick = () => { $('q').value = ''; render(); $('q').focus(); };
  $('toTop').onclick = () => scrollTo({ top: 0 });
  $('list').addEventListener('click', e => {
    const b = e.target.closest('[data-zoom]');
    if (!b) return;
    $('zoom').querySelector('img').src = b.dataset.zoom + '?v=20261220a';
    $('zoom').hidden = false;
  });
  $('zoom').onclick = () => { $('zoom').hidden = true; };
  addEventListener('keydown', e => { if (e.key === 'Escape') $('zoom').hidden = true; });

  const params = new URLSearchParams(location.search);
  if (params.get('q')) $('q').value = params.get('q');
  VALPLang.onChange(render);
  render();
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView({ behavior: 'instant' }), 50); }
})();
