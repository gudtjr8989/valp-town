// VALP Town - NPC stories and "right now" lines (text only; js/town_npc.js uses it).
//
//   STORY: each of the 4 townsfolk has a 7-chapter little story. One chapter a day (the viewer's own date):
//   talk to them and today's chapter is told. After chapter 7 they give a wardrobe item (js/town_wear.js).
//   NOW: lines that react to the moment: time of day, weather (December snow from js/town_sky.js), season, weekday.
//   Texts en / ko / vi. Korean is written without 을(를)-style particles on purpose (fixed words only).
window.VALPNpcStory = {
  STORY: {
    pip: {
      item: 'quill',
      title: { en: 'The letter with no name', ko: '이름 없는 편지', vi: 'Lá thư không tên' },
      ch: [
        { en: 'Look! I found a very old letter at the bottom of my bag. No name, no address... just a little drawing of a lighthouse.',
          ko: '이것 봐요! 가방 맨 밑에서 아주 오래된 편지를 찾았어요. 이름도 주소도 없고... 등대 그림만 작게 그려져 있어요.',
          vi: 'Nhìn này! Mình tìm thấy một lá thư rất cũ dưới đáy túi. Không tên, không địa chỉ... chỉ có hình vẽ nhỏ một ngọn hải đăng.' },
        { en: 'I went to the lighthouse. Nobody lives there now, but the same drawing was scratched into the wooden door!',
          ko: '등대에 가 봤어요. 지금은 아무도 안 살지만, 나무 문에 똑같은 그림이 새겨져 있었어요!',
          vi: 'Mình đã tới ngọn hải đăng. Giờ không ai sống ở đó, nhưng trên cánh cửa gỗ có khắc đúng hình vẽ ấy!' },
        { en: 'Under the drawing was one word: "Library". So off to the Library I go! Shh, I must whisper there.',
          ko: '그림 밑에 "도서관"이라는 글자가 있었어요. 그래서 도서관에 가 보려고요! 쉿, 거기선 조용히 해야 해요.',
          vi: 'Dưới hình vẽ có một chữ: "Thư viện". Vậy mình tới Thư viện thôi! Suỵt, ở đó phải nói thầm.' },
        { en: 'In an old town book I found the same handwriting! It belongs to the very first mail carrier of our town... my grandma!',
          ko: '오래된 마을 책에서 똑같은 글씨를 찾았어요! 우리 마을 첫 번째 집배원... 바로 우리 할머니 글씨였어요!',
          vi: 'Trong một cuốn sách cũ của thị trấn, mình thấy đúng nét chữ đó! Đó là của người đưa thư đầu tiên của thị trấn... bà của mình!' },
        { en: 'Grandma lost one letter long ago, before I was born. She always said it was the most important one. I think this is it!',
          ko: '할머니는 제가 태어나기 전에 편지 한 통을 잃어버리셨대요. 제일 중요한 편지였다고 늘 말씀하셨죠. 이게 바로 그거 같아요!',
          vi: 'Ngày xưa, trước khi mình ra đời, bà làm mất một lá thư. Bà luôn nói đó là lá thư quan trọng nhất. Mình nghĩ chính là lá này!' },
        { en: 'I finally opened it. It says: "To whoever carries the mail after me." That is me! I am a little scared to read the rest...',
          ko: '드디어 열어 봤어요. "내 다음에 편지를 나를 사람에게"라고 써 있어요. 그건 나잖아요! 나머지는 읽기가 좀 떨려요...',
          vi: 'Cuối cùng mình đã mở thư. Trong đó ghi: "Gửi người đưa thư sau bà." Là mình đó! Mình hơi run khi đọc tiếp...' },
        { en: 'It says: "Every letter carries a little piece of someone\'s heart. Carry them gently." Thank you for listening. Grandma\'s cap had a feather... I want you to have one too!',
          ko: '"편지에는 누군가의 마음 한 조각이 담겨 있단다. 소중히 전해 주렴." 이렇게 써 있었어요. 들어 줘서 고마워요. 할머니 모자엔 깃털이 있었는데... 당신도 하나 가졌으면 해요!',
          vi: 'Thư viết: "Mỗi lá thư mang một mảnh trái tim của ai đó. Hãy trao thật nhẹ nhàng." Cảm ơn bạn đã lắng nghe. Mũ của bà có một chiếc lông vũ... mình muốn bạn cũng có một chiếc!' }
      ]
    },
    mina: {
      item: 'sunflower',
      title: { en: 'The winter seed', ko: '겨울 씨앗', vi: 'Hạt giống mùa đông' },
      ch: [
        { en: 'Someone left a tiny shiny seed on my flower cart. It is warm, like a little sun! What could it be?',
          ko: '누가 제 꽃수레에 작고 반짝이는 씨앗을 두고 갔어요. 작은 해님처럼 따뜻해요! 뭘까요?',
          vi: 'Ai đó để lại một hạt giống nhỏ lấp lánh trên xe hoa của mình. Nó ấm như một mặt trời bé xíu! Là gì nhỉ?' },
        { en: 'I planted it and waited all day. Nothing! Then a bee buzzed in my ear: "It wants a song." A song? For a seed?',
          ko: '심어 놓고 하루 종일 기다렸는데 아무 일도 없었어요! 그런데 벌이 귀에 대고 붕붕: "노래가 필요해." 노래요? 씨앗한테?',
          vi: 'Mình gieo nó và chờ cả ngày. Chẳng có gì! Rồi một chú ong vo ve bên tai: "Nó muốn nghe hát." Hát á? Cho hạt giống?' },
        { en: 'I sang my favourite song, a bit off-key... and a tiny green sprout popped up! But the nights are so cold...',
          ko: '좋아하는 노래를 불렀어요. 음정은 좀 틀렸지만... 작은 새싹이 쏙 나왔어요! 그런데 밤이 너무 추워요...',
          vi: 'Mình hát bài mình thích, hơi lệch tông một chút... và một mầm xanh bé tí nhú lên! Nhưng đêm lạnh quá...' },
        { en: 'Gus lent me his old boat lantern. Now my sprout sleeps next to a little light every night. Gus is kind, even if he talks to fish.',
          ko: '거스가 낡은 배 랜턴을 빌려줬어요. 이제 새싹은 매일 밤 작은 불빛 옆에서 자요. 거스는 물고기랑 수다를 떨지만 참 착해요.',
          vi: 'Gus cho mình mượn chiếc đèn thuyền cũ. Giờ mầm cây ngủ cạnh ánh đèn nhỏ mỗi đêm. Gus tốt bụng lắm, dù chú hay nói chuyện với cá.' },
        { en: 'Bori brought warm stones from her oven to keep the soil cozy. Now it smells like bread around my sprout. Yum!',
          ko: '보리가 오븐에서 데운 따뜻한 돌을 가져와서 흙을 포근하게 해 줬어요. 이제 새싹 주변에서 빵 냄새가 나요. 냠!',
          vi: 'Bori mang những viên đá ấm từ lò nướng để giữ đất ấm áp. Giờ quanh mầm cây toàn mùi bánh mì. Ngon quá!' },
        { en: 'Pip brought me a note with no name: "This seed only blooms when a whole town takes care of it." Who wrote it? A mystery!',
          ko: '피피가 이름 없는 쪽지를 전해 줬어요. "이 씨앗은 온 마을이 함께 돌봐야 꽃이 핀단다." 누가 쓴 걸까요? 수수께끼예요!',
          vi: 'Pip mang tới cho mình một mẩu giấy không tên: "Hạt giống này chỉ nở hoa khi cả thị trấn cùng chăm sóc." Ai viết vậy nhỉ? Bí ẩn ghê!' },
        { en: 'It bloomed! A big sunflower, in the middle of winter! You came to visit every day, so you helped too. Here, this one is for you!',
          ko: '꽃이 피었어요! 한겨울에 커다란 해바라기가요! 매일 보러 와 줬으니 당신도 함께 키운 거예요. 자, 이건 당신 거예요!',
          vi: 'Nở hoa rồi! Một bông hướng dương to giữa mùa đông! Bạn đến thăm mỗi ngày, nên bạn cũng đã giúp. Đây, bông này tặng bạn!' }
      ]
    },
    gus: {
      item: 'fishhat',
      title: { en: 'The golden koi', ko: '황금 비단잉어', vi: 'Cá chép vàng' },
      ch: [
        { en: 'I saw it again last night: the golden koi! Nobody believes me. This week I will prove it. Will you help me?',
          ko: '어젯밤에 또 봤어요. 황금 비단잉어요! 아무도 안 믿어요. 이번 주엔 꼭 증명할 거예요. 도와줄래요?',
          vi: 'Tối qua mình lại thấy nó: cá chép vàng! Chẳng ai tin mình. Tuần này mình sẽ chứng minh. Bạn giúp mình nhé?' },
        { en: 'Step one: special bait. Bori gave me bread crumbs with honey. The koi must love sweet things... I do!',
          ko: '첫 번째: 특별한 미끼. 보리가 꿀 바른 빵 부스러기를 줬어요. 비단잉어도 단 걸 좋아하겠죠... 나는 좋아해요!',
          vi: 'Bước một: mồi đặc biệt. Bori cho mình vụn bánh mì phết mật ong. Cá chép chắc thích đồ ngọt... mình thì thích!' },
        { en: 'It bit! My rod bent like a rainbow... and SNAP! The line broke. I saw a flash of gold. It is real, I tell you!',
          ko: '물었어요! 낚싯대가 무지개처럼 휘더니... 툭! 줄이 끊어졌어요. 금빛이 번쩍했어요. 진짜라니까요!',
          vi: 'Nó cắn câu rồi! Cần câu cong như cầu vồng... rồi PỰC! Dây đứt mất. Mình thấy một tia vàng lóe lên. Có thật mà!' },
        { en: 'Pip found an old map at the post office. An old fisher drew a gold fish next to the lighthouse rocks. It says "At sunrise".',
          ko: '피피가 우체국에서 오래된 지도를 찾았어요. 옛날 낚시꾼이 등대 바위 옆에 금빛 물고기를 그려 놨어요. "해 뜰 때"라고 써 있어요.',
          vi: 'Pip tìm thấy một tấm bản đồ cũ ở bưu điện. Một ông câu cá xưa đã vẽ con cá vàng cạnh mấy tảng đá hải đăng. Ghi chú: "Lúc bình minh".' },
        { en: 'I woke up before the sun. Cold! The sea was pink and quiet. Then, right by the rocks... bubbles. Gold bubbles.',
          ko: '해 뜨기 전에 일어났어요. 추워요! 바다는 분홍빛이고 조용했어요. 그런데 바위 바로 옆에서... 방울이. 금빛 방울이요.',
          vi: 'Mình dậy trước khi mặt trời mọc. Lạnh ghê! Biển hồng hồng và yên lặng. Rồi ngay cạnh mấy tảng đá... bong bóng. Bong bóng vàng.' },
        { en: 'The koi jumped out of the water, right in front of me. So beautiful. I had my net... but I did not use it.',
          ko: '비단잉어가 바로 제 앞에서 물 위로 뛰어올랐어요. 너무 아름다웠어요. 뜰채가 있었지만... 쓰지 않았어요.',
          vi: 'Con cá chép nhảy lên khỏi mặt nước, ngay trước mặt mình. Đẹp quá. Mình có vợt... nhưng mình không dùng.' },
        { en: 'Some treasures you keep by letting them go. Now the koi visits me every morning! You believed me from the start. This fishy hat is for you!',
          ko: '어떤 보물은 놓아줄 때 지킬 수 있어요. 이제 비단잉어가 매일 아침 놀러 와요! 처음부터 믿어 줘서 고마워요. 이 물고기 모자는 당신 거예요!',
          vi: 'Có những báu vật mình giữ được bằng cách thả chúng đi. Giờ cá chép ghé thăm mình mỗi sáng! Bạn đã tin mình từ đầu. Chiếc mũ cá này tặng bạn!' }
      ]
    },
    bori: {
      item: 'croissant',
      title: { en: 'The missing recipe page', ko: '사라진 레시피', vi: 'Trang công thức bị mất' },
      ch: [
        { en: 'The town birthday is coming and I want to bake a giant cake! But the last page of Grandpa\'s recipe book is missing. Oh no!',
          ko: '곧 마을 생일이라 커다란 케이크를 굽고 싶어요! 그런데 할아버지 레시피 책 마지막 장이 없어요. 어떡해요!',
          vi: 'Sắp tới sinh nhật thị trấn và mình muốn nướng một chiếc bánh khổng lồ! Nhưng trang cuối trong sổ công thức của ông bị mất rồi. Ôi không!' },
        { en: 'I found a corner of the page in the flour bag! It says: "...the secret is something you cannot buy." Hmm!',
          ko: '밀가루 포대에서 그 장의 귀퉁이를 찾았어요! "...비법은 돈으로 살 수 없는 것"이라고 써 있어요. 흠!',
          vi: 'Mình tìm thấy một góc của trang giấy trong bao bột! Ghi: "...bí quyết là thứ không mua được." Hừm!' },
        { en: 'Cannot buy... maybe wild honey from the forest? I tried it. Very yummy, but it is not the secret. Back to thinking!',
          ko: '살 수 없는 거라... 숲속 야생 꿀일까요? 넣어 봤어요. 정말 맛있지만 비법은 아니에요. 다시 생각해 봐야지!',
          vi: 'Không mua được... có khi là mật ong rừng? Mình thử rồi. Ngon lắm, nhưng không phải bí quyết. Nghĩ tiếp thôi!' },
        { en: 'Mina put flowers on my test cake. So pretty! But Grandpa\'s cake was famous for its taste, not its looks. Still not it...',
          ko: '미나가 시험 케이크에 꽃을 올려 줬어요. 너무 예뻐요! 그런데 할아버지 케이크는 모양이 아니라 맛으로 유명했어요. 아직 아니에요...',
          vi: 'Mina cắm hoa lên chiếc bánh thử của mình. Xinh quá! Nhưng bánh của ông nổi tiếng vì vị ngon, không phải vẻ ngoài. Vẫn chưa đúng...' },
        { en: 'Gus told me something: Grandpa never baked alone. Every birthday, half the town was in his kitchen, laughing and spilling flour.',
          ko: '거스가 얘기해 줬어요. 할아버지는 한 번도 혼자 빵을 굽지 않았대요. 생일마다 마을 사람 절반이 부엌에 모여 웃고 밀가루를 쏟았대요.',
          vi: 'Gus kể cho mình nghe: ông chưa bao giờ nướng bánh một mình. Sinh nhật nào nửa thị trấn cũng ở trong bếp của ông, cười đùa và làm đổ bột tung tóe.' },
        { en: 'I understand now! The secret is baking together. I invited everyone: Pip, Mina, Gus... and you, of course!',
          ko: '이제 알겠어요! 비법은 함께 굽는 거예요. 모두 초대했어요. 피피, 미나, 거스... 그리고 당연히 당신도요!',
          vi: 'Giờ mình hiểu rồi! Bí quyết là cùng nhau nướng bánh. Mình đã mời mọi người: Pip, Mina, Gus... và tất nhiên cả bạn nữa!' },
        { en: 'We did it! The cake was a bit wonky, but it was the best cake ever. Grandpa would be proud. Here, a croissant hat, fresh from the oven!',
          ko: '해냈어요! 케이크는 좀 삐뚤었지만 세상에서 제일 맛있었어요. 할아버지도 자랑스러워하실 거예요. 자, 갓 구운 크루아상 모자예요!',
          vi: 'Xong rồi! Chiếc bánh hơi méo một chút, nhưng là chiếc bánh ngon nhất từ trước tới nay. Ông chắc sẽ tự hào lắm. Đây, mũ bánh sừng bò mới ra lò!' }
      ]
    }
  },

  // morning 6-10, noon 11:30-14, evening 18-22 / snow (town snow on) or cold (Nov-Feb) or hot (Jun-Aug) / mon, fri, weekend
  NOW: {
    pip: {
      morning: { en: 'The early bird gets the mail! The first letters go out at sunrise.', ko: '일찍 일어나는 집배원이 최고예요! 첫 편지는 해 뜰 때 나가요.', vi: 'Dậy sớm mới có thư! Những lá thư đầu tiên đi lúc bình minh.' },
      noon:    { en: 'Lunch break! A sandwich in one hand, letters in the other.', ko: '점심시간! 한 손엔 샌드위치, 한 손엔 편지.', vi: 'Giờ nghỉ trưa! Một tay bánh mì kẹp, một tay thư.' },
      evening: { en: 'Last round of the day. Then slippers and hot cocoa!', ko: '오늘의 마지막 배달이에요. 그다음엔 슬리퍼랑 핫초코!', vi: 'Vòng giao thư cuối ngày. Sau đó là dép lê và ca cao nóng!' },
      snow:    { en: 'Snow on the letters! I keep them under my coat. ❄️', ko: '편지에 눈이 묻어요! 외투 안에 넣고 다녀요. ❄️', vi: 'Tuyết rơi lên thư rồi! Mình giấu chúng trong áo khoác. ❄️' },
      cold:    { en: 'Brr, my fingers are cold. Good thing letters are warm inside.', ko: '으, 손가락이 시려요. 그래도 편지 속은 따뜻하답니다.', vi: 'Brr, tay mình lạnh cóng. May mà bên trong lá thư thì ấm áp.' },
      hot:     { en: 'So hot! Even the stamps are sweating.', ko: '너무 더워요! 우표도 땀을 흘려요.', vi: 'Nóng quá! Đến tem thư cũng đổ mồ hôi.' },
      mon:     { en: 'Monday means a full bag. Weekend letters everywhere!', ko: '월요일은 가방이 꽉 차요. 주말 편지가 한가득!', vi: 'Thứ Hai là túi đầy ắp. Thư cuối tuần khắp nơi!' },
      fri:     { en: 'Friday! Lots of party invitations to deliver today.', ko: '금요일! 오늘은 파티 초대장이 잔뜩이에요.', vi: 'Thứ Sáu! Hôm nay nhiều thiệp mời dự tiệc lắm.' },
      weekend: { en: 'No mail on weekends... but I still like walking my route.', ko: '주말엔 배달이 없지만... 그래도 늘 다니던 길을 걷는 게 좋아요.', vi: 'Cuối tuần không có thư... nhưng mình vẫn thích đi dạo con đường quen.' }
    },
    mina: {
      morning: { en: 'Morning dew makes every petal sparkle!', ko: '아침 이슬이 꽃잎마다 반짝여요!', vi: 'Sương sớm làm từng cánh hoa lấp lánh!' },
      noon:    { en: 'Flowers face the sun at noon. Me too!', ko: '한낮엔 꽃들이 해를 바라봐요. 나도요!', vi: 'Buổi trưa hoa hướng về mặt trời. Mình cũng vậy!' },
      evening: { en: 'Time to tuck my flowers in. Good night, tulips!', ko: '꽃들을 재울 시간이에요. 잘 자, 튤립들아!', vi: 'Đến giờ cho hoa đi ngủ rồi. Ngủ ngon nhé, tulip!' },
      snow:    { en: 'Snowflakes are like flowers made of ice! ❄️', ko: '눈송이는 얼음으로 만든 꽃 같아요! ❄️', vi: 'Bông tuyết giống như hoa làm bằng băng! ❄️' },
      cold:    { en: 'Cold days, so I wrap my pots in little scarves.', ko: '추운 날엔 화분에 작은 목도리를 둘러 줘요.', vi: 'Ngày lạnh nên mình quấn khăn nhỏ cho mấy chậu cây.' },
      hot:     { en: 'Hot day! My flowers are thirsty. So am I!', ko: '더운 날이에요! 꽃들이 목말라해요. 나도요!', vi: 'Ngày nóng! Hoa khát nước. Mình cũng vậy!' },
      mon:     { en: 'New week, new flowers! Monday is planting day.', ko: '새로운 한 주, 새로운 꽃! 월요일은 심는 날이에요.', vi: 'Tuần mới, hoa mới! Thứ Hai là ngày gieo trồng.' },
      fri:     { en: 'Friday bouquets sell out fast. Everyone has plans!', ko: '금요일 꽃다발은 금방 다 팔려요. 다들 약속이 있나 봐요!', vi: 'Bó hoa thứ Sáu bán hết nhanh lắm. Ai cũng có hẹn!' },
      weekend: { en: 'Weekend market! Come and smell the roses.', ko: '주말 장터예요! 장미 향기 맡으러 와요.', vi: 'Chợ cuối tuần! Đến ngửi hoa hồng nào.' }
    },
    gus: {
      morning: { en: 'Fish bite best in the morning. Shh, they are waking up.', ko: '물고기는 아침에 제일 잘 물어요. 쉿, 이제 깨는 중이에요.', vi: 'Cá cắn câu nhiều nhất vào buổi sáng. Suỵt, chúng đang thức dậy.' },
      noon:    { en: 'Noon sun, sleepy fish. Time for my nap too.', ko: '한낮 햇살에 물고기도 졸려요. 나도 낮잠 시간이에요.', vi: 'Nắng trưa, cá buồn ngủ. Mình cũng tới giờ ngủ trưa.' },
      evening: { en: 'Sunset on the water... the best view in town.', ko: '물 위의 노을... 마을 최고의 경치예요.', vi: 'Hoàng hôn trên mặt nước... cảnh đẹp nhất thị trấn.' },
      snow:    { en: 'Snow fishing! The fish don\'t mind the snow. My nose does. ❄️', ko: '눈 오는 날 낚시! 물고기는 눈이 괜찮대요. 내 코는 안 괜찮아요. ❄️', vi: 'Câu cá trong tuyết! Cá chẳng ngại tuyết. Mũi mình thì có. ❄️' },
      cold:    { en: 'Cold water, slow fish. Patience, patience.', ko: '물이 차가우면 물고기도 느려요. 참을성, 참을성.', vi: 'Nước lạnh, cá chậm. Kiên nhẫn, kiên nhẫn.' },
      hot:     { en: 'Hot day? The fish swim deep where it is cool. Smart fish.', ko: '더운 날엔 물고기가 시원한 깊은 데로 가요. 똑똑하죠.', vi: 'Ngày nóng à? Cá lặn xuống sâu chỗ mát. Cá thông minh ghê.' },
      mon:     { en: 'Monday? The fish don\'t know what day it is. Lucky fish.', ko: '월요일이요? 물고기는 무슨 요일인지 몰라요. 부럽네요.', vi: 'Thứ Hai à? Cá đâu biết hôm nay thứ mấy. Sướng ghê.' },
      fri:     { en: 'Friday fish fry tonight! Who is coming?', ko: '금요일 밤엔 생선 튀김 파티! 올 사람?', vi: 'Tối thứ Sáu chiên cá! Ai tới nào?' },
      weekend: { en: 'Weekend! The fishing spot gets busy. Come early!', ko: '주말이에요! 낚시터가 붐벼요. 일찍 와요!', vi: 'Cuối tuần! Chỗ câu cá đông lắm. Đến sớm nhé!' }
    },
    bori: {
      morning: { en: 'I got up at 4 to bake. The whole town smells like bread now!', ko: '새벽 4시에 일어나서 빵을 구웠어요. 지금 마을 전체에서 빵 냄새가 나요!', vi: 'Mình dậy lúc 4 giờ để nướng bánh. Giờ cả thị trấn thơm mùi bánh mì!' },
      noon:    { en: 'Lunch time! Soup, sandwiches, and a tiny cookie for dessert.', ko: '점심시간! 수프, 샌드위치, 그리고 디저트로 작은 쿠키.', vi: 'Giờ ăn trưa! Súp, bánh mì kẹp, và một chiếc bánh quy nhỏ tráng miệng.' },
      evening: { en: 'Leftover bread, half price! Just kidding, I give it away.', ko: '남은 빵 반값! 농담이에요, 그냥 나눠 줘요.', vi: 'Bánh mì còn dư giảm nửa giá! Đùa thôi, mình cho luôn.' },
      snow:    { en: 'Snow outside, warm oven inside. A perfect baking day! ❄️', ko: '밖엔 눈, 안엔 따뜻한 오븐. 빵 굽기 딱 좋은 날! ❄️', vi: 'Ngoài trời tuyết rơi, trong bếp lò ấm. Ngày hoàn hảo để nướng bánh! ❄️' },
      cold:    { en: 'Cold? Stand by my oven for a bit. Warmth is free!', ko: '추워요? 잠깐 오븐 옆에 있어요. 따뜻함은 공짜예요!', vi: 'Lạnh à? Đứng cạnh lò của mình một chút. Hơi ấm miễn phí!' },
      hot:     { en: 'Too hot for the oven... ice cream sandwiches today!', ko: '오븐 켜기엔 너무 더워요... 오늘은 아이스크림 샌드위치!', vi: 'Nóng quá không bật lò được... hôm nay làm bánh kẹp kem!' },
      mon:     { en: 'Monday buns give you energy for the whole week!', ko: '월요일 빵은 일주일 내내 힘이 돼요!', vi: 'Bánh thứ Hai cho bạn năng lượng cả tuần!' },
      fri:     { en: 'Friday is pizza day at my bakery. Shh, it is a secret.', ko: '금요일은 우리 빵집 피자 데이예요. 쉿, 비밀이에요.', vi: 'Thứ Sáu là ngày pizza ở tiệm mình. Suỵt, bí mật đó.' },
      weekend: { en: 'Weekend pancakes! Big stacks for everyone.', ko: '주말엔 팬케이크! 다들 높이 쌓아 줄게요.', vi: 'Cuối tuần ăn bánh kếp! Chồng thật cao cho mọi người.' }
    }
  }
};
