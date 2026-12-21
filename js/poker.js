// VALP Town - VALP Hold'em (🃏 poker with play chips; vs the computer, or online with members + computer players)
// Rules live in js/poker_engine.js. This file draws the table, reads the buttons, and runs online tables.
//
// Online: like Zombie Volley. Lobby presence channel 'poker-lobby' lists open tables; a table is the channel
// 'poker-room-<id>'. The host (who made the table) runs the game and the computer players, and sends each
// player only what that player may see ('view': other players' cards stay hidden). Players send 'act'.
// Messages go over a direct line when possible (js/net.js), else through Supabase.
VALPLang.add({
  en: {
    'pk.title': "🃏 VALP Hold'em", 'pk.intro': "Texas Hold'em with <b>play chips</b> (no gold). Everyone starts with 3,000 chips. The blinds go up a little every 6 hands. The last player with chips wins!",
    'ch.title': '💬 Table talk', 'ch.ph': 'Say something...', 'ch.send': 'Send', 'ch.slow': 'Slow down a little 🙂', 'ch.bubbles': 'Bubbles',
    'ch.muted': '🔇 {name} muted (only for you)', 'ch.unmuted': '🔊 {name} unmuted', 'ch.tip': 'Tap a name to mute or unmute them.', 'ch.solo': 'The computer players talk back sometimes 😏',
    'ch.q': 'Call? 😏|Bluffing! 🙄|All in! 🔥|Nice hand 👍|Lucky... 😤|LOL 😂|Fold already 🥱|Help me 😭',
    'cpu.timid.allin': 'I... I am all in 😰|Please be good cards 🙏', 'cpu.timid.win': 'Oh! I won? 😳|Phew 😮‍💨', 'cpu.timid.out': 'I knew it... 😢|Bye everyone 👋', 'cpu.timid.vsAllin': 'Too scary for me 🫣|Not me, not me',
    'cpu.normal.allin': 'All in. Your move.|Let us see it 🃏', 'cpu.normal.win': 'Thank you for the chips 🪙|Nice pot.', 'cpu.normal.out': 'GG 👋|Well played.', 'cpu.normal.vsAllin': 'Hmm... brave 🤔|Do you have it?',
    'cpu.wild.allin': 'ALL IN BABY 🔥🔥|Catch me if you can 😎', 'cpu.wild.win': 'Too easy 😎|Read you like a book 📖|Mine mine mine 🤑', 'cpu.wild.out': 'Rigged!! 😤|I will be back 😡', 'cpu.wild.vsAllin': 'You are bluffing 😏|Show me 👀',
    'pk.vsCpu': 'vs Computer', 'pk.tableSize': 'Players at the table (you included):', 'pk.playCpu': '▶ Play now',
    'pk.online': 'Online with members', 'pk.createRoom': '➕ Make a table', 'pk.seatNote': 'Up to 6 players. Empty seats are played by the computer.',
    'pk.connecting': 'Connecting...', 'pk.offline': 'Online tables are not available right now.', 'pk.ranksBtn': '📖 Hands', 'pk.back': 'Back to town',
    'pk.feedback': '💬 Feedback', 'pk.waiting': 'Waiting...', 'pk.start': '▶ Start', 'pk.cancel': 'Cancel', 'pk.again': 'Play again', 'pk.menu': 'Menu',
    'pk.ranksTitle': '📖 Poker hands (best first)', 'pk.ranksNote': 'You make your best 5 cards from your 2 cards + the 5 cards in the middle.',
    'pk.close': 'Close', 'pk.leave': 'Leave', 'pk.awayNote': 'You were away: a CPU is playing for you.', 'pk.imBack': "I'm back",
    'pk.openRooms': 'Open tables:', 'pk.noRooms': 'No open tables yet. Make one!', 'pk.nobody': 'Nobody else is here right now. Make a table and wait, or play the computer.',
    'pk.tableOf': "{name}'s table", 'pk.seatsNote': '{n}/{size} players · empty seats = CPU', 'pk.playing': 'playing', 'pk.looking': 'looking around',
    'pk.join': 'Join', 'pk.open': 'Your table is open! Wait for members, then press Start. Empty seats get CPU players.',
    'pk.joining': "Joining {name}'s table...", 'pk.inRoom': "At {name}'s table. Waiting for {name} to start...", 'pk.you': ' (you)', 'pk.host': '👑 host',
    'pk.closed': 'That table closed.', 'pk.cantJoin': "Couldn't join that table. It may have closed - try again.", 'pk.full': 'That table is full.',
    'pk.cantConnect': 'Could not connect. Try again.', 'pk.hostLeft': 'The host left the table. Game over.',
    'pk.fold': 'Fold', 'pk.check': 'Check', 'pk.call': 'Call {n}', 'pk.bet': 'Bet', 'pk.raise': 'Raise', 'pk.allin': 'All-in', 'pk.raiseTo': 'Raise to {n}', 'pk.betN': 'Bet {n}',
    'pk.min': 'Min', 'pk.half': '½ pot', 'pk.potBtn': 'Pot',
    'a.fold': 'Fold', 'a.check': 'Check', 'a.call': 'Call', 'a.bet': 'Bet', 'a.raise': 'Raise', 'a.allin': 'ALL-IN', 'a.sb': 'SB', 'a.bb': 'BB',
    'pk.pot': 'Pot {n}', 'pk.hand': 'Hand {n}', 'pk.blinds': 'Blinds {sb}/{bb}', 'pk.up': 'up in {n}', 'pk.yourTurn': 'Your turn!',
    'pk.waitFor': "{name}'s turn", 'pk.out': 'Out · {p}', 'pk.away': 'away (CPU)', 'pk.wins': '{name} wins {n}', 'pk.split': 'Split pot',
    'pk.win1': '🏆 You won the table!', 'pk.place': 'You finished {p}.', 'pk.over': 'Game over', 'pk.watch': 'You are out ({p}). Watch, or leave with ✕.',
    'pk.timer': '{s}s', 'pk.ready1': 'Fold, Check/Call, Raise: the buttons at the bottom', 'pk.ready2': 'Last player with chips wins!',
    'pk.keys': 'Keys: F fold · C check/call · R raise', 'pk.direct': '⚡ Direct', 'pk.server': '🌐 Server',
    'c.high': 'High card', 'c.pair': 'One pair', 'c.twoPair': 'Two pair', 'c.trips': 'Three of a kind', 'c.straight': 'Straight', 'c.flush': 'Flush',
    'c.full': 'Full house', 'c.quads': 'Four of a kind', 'c.straightFlush': 'Straight flush',
    'p.1': '1st', 'p.2': '2nd', 'p.3': '3rd', 'p.n': '{n}th',
    'pk.helpBtn': '💡 Help', 'pk.flowTitle': 'How a hand goes',
    'pk.flow1': 'Everyone gets 2 secret cards. Two players put in the small and big blind (SB, BB) so there is something to win.', 'pk.flow2': 'Take turns: Fold (give up), Check (pass, only if nobody bet), Call (pay the same bet), or Raise (bet more).', 'pk.flow3': '3 cards come in the middle (the flop), then 1 (the turn), then 1 more (the river). A round of betting after each.', 'pk.flow4': 'Showdown: the best 5 cards from your 2 + the 5 in the middle win the pot. Or win early when everyone else folds!',
    'h.you': 'Your hand: {h}', 'h.wins': 'Wins about {p}% vs {n} player(s)', 'h.folded': 'You folded this hand. Watch how the others play!',
    'h.s0': 'Very weak', 'h.s1': 'Weak', 'h.s2': 'Okay', 'h.s3': 'Strong', 'h.s4': 'Very strong',
    'h.pair0': 'A pocket pair! A good start.', 'h.suited': 'Same suit: could make a flush.', 'h.conn': 'Next to each other: could make a straight.',
    'h.high': 'Two high cards: good for pairs.', 'h.trash': 'Low, unconnected cards: usually fold if someone raises.',
    'h.fdraw': 'Flush draw: one more {s} makes a flush.', 'h.sdraw': 'Straight draw: a {r} makes a straight.',
    'h.glow': 'Glowing cards make your hand.',
    'h.price': 'Calling costs {c} to win {w}: you need to win {need}% of the time.',
    'h.raiseGood': '👍 Strong: a raise makes others pay more.', 'h.callOk': '👍 The price is right: calling is OK.',
    'h.foldOk': '👎 Too expensive for this hand: folding is sensible.', 'h.checkFree': '✋ Checking is free: no need to pay.',
    'h.betGood': '👍 Strong hand: bet so the others pay to see more cards.', 'h.checkOk': '🙂 Okay hand: check, or make a small bet.',
    'h.waitTip': 'Not your turn yet. Your best move will show here.',
    'pk.rejoin': 'Rejoin', 'pk.rejoinNote': "You still have a seat at {name}'s table.", 'pk.resume': 'Resume',
    'pk.resumeNote': 'Your online table is still going. Open it again?', 'pk.hostAway': 'The host lost connection. Waiting for them... {s}s',
    'pk.inGame': 'playing now', 'pk.tabTurn': '🔔 Your turn!'
  },
  ko: {
    'pk.title': '🃏 VALP 홀덤', 'pk.intro': '<b>놀이용 칩</b>으로 하는 텍사스 홀덤이에요 (골드는 안 써요). 모두 3,000칩으로 시작하고, 6핸드마다 블라인드가 조금씩 올라가요. 마지막까지 칩이 남은 사람이 우승!',
    'ch.title': '💬 테이블 수다', 'ch.ph': '한마디...', 'ch.send': '보내기', 'ch.slow': '조금 천천히 🙂', 'ch.bubbles': '말풍선',
    'ch.muted': '🔇 {name} 음소거 (나에게만)', 'ch.unmuted': '🔊 {name} 음소거 풀림', 'ch.tip': '이름을 누르면 그 사람 말을 끄거나 켤 수 있어요.', 'ch.solo': '컴퓨터들도 가끔 한마디씩 해요 😏',
    'ch.q': '콜? 😏|블러핑이지? 🙄|올인 간다 🔥|나이스 👍|운빨이네 😤|ㅋㅋㅋㅋ|빨리 죽어 🥱|살려줘 😭',
    'cpu.timid.allin': '저... 올인이요 😰|제발 좋은 카드야 🙏', 'cpu.timid.win': '어? 제가 이겼어요? 😳|휴우 😮‍💨', 'cpu.timid.out': '그럴 줄 알았어요... 😢|다들 안녕히 👋', 'cpu.timid.vsAllin': '너무 무서워요 🫣|저는 빠질게요',
    'cpu.normal.allin': '올인. 받을래?|한번 보자 🃏', 'cpu.normal.win': '칩 잘 받을게 🪙|좋은 판이었어.', 'cpu.normal.out': 'GG 👋|잘 쳤어.', 'cpu.normal.vsAllin': '흠... 용감한데 🤔|진짜 있어?',
    'cpu.wild.allin': '올인이다아 🔥🔥|따라올 테면 따라와 😎', 'cpu.wild.win': '너무 쉽네 😎|다 보여 📖|내꺼 내꺼 🤑', 'cpu.wild.out': '조작이야!! 😤|복수하러 온다 😡', 'cpu.wild.vsAllin': '블러핑이지 😏|까 봐 👀',
    'pk.vsCpu': '컴퓨터와 하기', 'pk.tableSize': '테이블 인원 (나 포함):', 'pk.playCpu': '▶ 바로 시작',
    'pk.online': '멤버와 온라인', 'pk.createRoom': '➕ 테이블 만들기', 'pk.seatNote': '최대 6명. 빈자리는 컴퓨터가 앉아요.',
    'pk.connecting': '연결 중...', 'pk.offline': '지금은 온라인 테이블을 쓸 수 없어요.', 'pk.ranksBtn': '📖 족보', 'pk.back': '마을로 돌아가기',
    'pk.feedback': '💬 의견', 'pk.waiting': '기다리는 중...', 'pk.start': '▶ 시작', 'pk.cancel': '취소', 'pk.again': '다시 하기', 'pk.menu': '메뉴',
    'pk.ranksTitle': '📖 포커 족보 (위가 더 셈)', 'pk.ranksNote': '내 카드 2장 + 가운데 카드 5장 중에서 가장 좋은 5장으로 승부해요.',
    'pk.close': '닫기', 'pk.leave': '나가기', 'pk.awayNote': '자리를 비워서 컴퓨터가 대신 하고 있어요.', 'pk.imBack': '돌아왔어요',
    'pk.openRooms': '열린 테이블:', 'pk.noRooms': '아직 열린 테이블이 없어요. 하나 만들어 보세요!', 'pk.nobody': '지금 다른 사람이 없어요. 테이블을 만들고 기다리거나 컴퓨터와 해 보세요.',
    'pk.tableOf': '{name}의 테이블', 'pk.seatsNote': '{n}/{size}명 · 빈자리 = 컴퓨터', 'pk.playing': '게임 중', 'pk.looking': '둘러보는 중',
    'pk.join': '참가', 'pk.open': '테이블을 열었어요! 멤버를 기다렸다가 시작을 누르세요. 빈자리는 컴퓨터가 앉아요.',
    'pk.joining': '{name}의 테이블에 들어가는 중...', 'pk.inRoom': '{name}의 테이블이에요. {name}이(가) 시작하기를 기다리는 중...', 'pk.you': ' (나)', 'pk.host': '👑 방장',
    'pk.closed': '그 테이블이 닫혔어요.', 'pk.cantJoin': '그 테이블에 들어가지 못했어요. 닫혔을 수도 있어요 - 다시 해 보세요.', 'pk.full': '그 테이블은 꽉 찼어요.',
    'pk.cantConnect': '연결하지 못했어요. 다시 해 보세요.', 'pk.hostLeft': '방장이 나가서 게임이 끝났어요.',
    'pk.fold': '폴드', 'pk.check': '체크', 'pk.call': '콜 {n}', 'pk.bet': '벳', 'pk.raise': '레이즈', 'pk.allin': '올인', 'pk.raiseTo': '{n}까지 레이즈', 'pk.betN': '{n} 벳',
    'pk.min': '최소', 'pk.half': '팟 ½', 'pk.potBtn': '팟',
    'a.fold': '폴드', 'a.check': '체크', 'a.call': '콜', 'a.bet': '벳', 'a.raise': '레이즈', 'a.allin': '올인!', 'a.sb': 'SB', 'a.bb': 'BB',
    'pk.pot': '팟 {n}', 'pk.hand': '{n}번째 핸드', 'pk.blinds': '블라인드 {sb}/{bb}', 'pk.up': '{n}핸드 뒤 ↑', 'pk.yourTurn': '내 차례!',
    'pk.waitFor': '{name}의 차례', 'pk.out': '탈락 · {p}', 'pk.away': '자리 비움 (CPU)', 'pk.wins': '{name} +{n}', 'pk.split': '나눠 가짐',
    'pk.win1': '🏆 우승했어요!', 'pk.place': '{p}로 끝났어요.', 'pk.over': '게임 끝', 'pk.watch': '탈락했어요 ({p}). 구경하거나 ✕로 나가세요.',
    'pk.timer': '{s}초', 'pk.ready1': '아래 버튼: 폴드, 체크/콜, 레이즈', 'pk.ready2': '마지막까지 칩이 남으면 우승!',
    'pk.keys': '키: F 폴드 · C 체크/콜 · R 레이즈', 'pk.direct': '⚡ 직접 연결', 'pk.server': '🌐 서버 경유',
    'c.high': '하이 카드', 'c.pair': '원 페어', 'c.twoPair': '투 페어', 'c.trips': '트리플', 'c.straight': '스트레이트', 'c.flush': '플러시',
    'c.full': '풀 하우스', 'c.quads': '포카드', 'c.straightFlush': '스트레이트 플러시',
    'p.1': '1등', 'p.2': '2등', 'p.3': '3등', 'p.n': '{n}등',
    'pk.helpBtn': '💡 도움말', 'pk.flowTitle': '한 판의 순서',
    'pk.flow1': '모두 비밀 카드 2장을 받아요. 두 사람은 스몰/빅 블라인드(SB, BB)를 미리 내서 걸린 칩을 만들어요.', 'pk.flow2': '차례대로: 폴드(포기), 체크(넘기기, 아무도 안 걸었을 때만), 콜(같은 만큼 내기), 레이즈(더 걸기).', 'pk.flow3': '가운데에 카드 3장(플랍), 1장(턴), 1장(리버)이 차례로 나와요. 나올 때마다 한 바퀴씩 걸어요.', 'pk.flow4': '쇼다운: 내 2장 + 가운데 5장 중 가장 좋은 5장이 이기면 팟을 가져가요. 다른 사람이 모두 폴드해도 이겨요!',
    'h.you': '내 패: {h}', 'h.wins': '{n}명 상대로 이길 확률 약 {p}%', 'h.folded': '이번 판은 폴드했어요. 다른 사람들이 어떻게 하는지 구경해 보세요!',
    'h.s0': '아주 약함', 'h.s1': '약함', 'h.s2': '보통', 'h.s3': '강함', 'h.s4': '아주 강함',
    'h.pair0': '시작부터 페어! 좋은 출발이에요.', 'h.suited': '같은 무늬: 플러시가 될 수 있어요.', 'h.conn': '숫자가 붙어 있어요: 스트레이트가 될 수 있어요.',
    'h.high': '높은 카드 두 장: 페어가 되면 강해요.', 'h.trash': '낮고 안 이어진 카드: 누가 레이즈하면 보통 폴드해요.',
    'h.fdraw': '플러시 직전: {s} 한 장만 더 나오면 플러시!', 'h.sdraw': '스트레이트 직전: {r}가 나오면 스트레이트!',
    'h.glow': '반짝이는 카드가 내 패를 만든 카드예요.',
    'h.price': '{c}칩을 내고 {w}칩을 노려요: {need}% 넘게 이기면 이득이에요.',
    'h.raiseGood': '👍 강해요: 레이즈해서 더 많이 걸어 보세요.', 'h.callOk': '👍 값이 괜찮아요: 콜해도 좋아요.',
    'h.foldOk': '👎 이 패로는 너무 비싸요: 폴드가 현명해요.', 'h.checkFree': '✋ 체크는 공짜예요: 낼 필요 없어요.',
    'h.betGood': '👍 강한 패: 벳해서 다른 사람이 칩을 내게 하세요.', 'h.checkOk': '🙂 보통 패: 체크하거나 작게 벳해요.',
    'h.waitTip': '아직 내 차례가 아니에요. 차례가 오면 추천이 여기 나와요.',
    'pk.rejoin': '다시 들어가기', 'pk.rejoinNote': '{name}의 테이블에 아직 내 자리가 있어요.', 'pk.resume': '이어 하기',
    'pk.resumeNote': '내 온라인 테이블이 아직 진행 중이에요. 다시 열까요?', 'pk.hostAway': '방장 연결이 끊겼어요. 기다리는 중... {s}초',
    'pk.inGame': '게임 중', 'pk.tabTurn': '🔔 내 차례!'
  },
  // Tiếng Việt (no vi text = English)
  vi: {
    'pk.title': '🃏 VALP Hold\'em', 'pk.intro': 'Texas Hold\'em với <b>chip chơi</b> (không dùng vàng). Mọi người bắt đầu với 3.000 chip. Mức cược mù tăng dần sau mỗi 6 ván. Người cuối cùng còn chip sẽ thắng!',
    'ch.title': '💬 Tán gẫu', 'ch.ph': 'Nói gì đó...', 'ch.send': 'Gửi', 'ch.slow': 'Chậm lại chút 🙂', 'ch.bubbles': 'Bong bóng',
    'ch.muted': '🔇 Đã tắt tiếng {name} (chỉ với bạn)', 'ch.unmuted': '🔊 Đã bật tiếng {name}', 'ch.tip': 'Chạm vào tên để tắt hoặc bật tiếng người đó.', 'ch.solo': 'Máy thỉnh thoảng cũng nói lại 😏',
    'ch.q': 'Theo không? 😏|Bịp đó! 🙄|All in! 🔥|Bài đẹp 👍|Hên thôi... 😤|Haha 😂|Bỏ bài đi 🥱|Cứu tôi 😭',
    'cpu.timid.allin': 'Tôi... all in 😰|Mong bài đẹp 🙏', 'cpu.timid.win': 'Ơ! Tôi thắng à? 😳|Phù 😮‍💨', 'cpu.timid.out': 'Biết ngay mà... 😢|Tạm biệt 👋', 'cpu.timid.vsAllin': 'Sợ quá 🫣|Không phải tôi',
    'cpu.normal.allin': 'All in. Tới bạn.|Xem nào 🃏', 'cpu.normal.win': 'Cảm ơn chip nhé 🪙|Ván hay.', 'cpu.normal.out': 'GG 👋|Chơi hay lắm.', 'cpu.normal.vsAllin': 'Hmm... gan đấy 🤔|Có bài thật không?',
    'cpu.wild.allin': 'ALL IN 🔥🔥|Bắt tôi đi 😎', 'cpu.wild.win': 'Dễ quá 😎|Đọc vị hết rồi 📖|Của tôi hết 🤑', 'cpu.wild.out': 'Gian lận!! 😤|Tôi sẽ quay lại 😡', 'cpu.wild.vsAllin': 'Bịp đấy 😏|Lật bài xem 👀',
    'pk.vsCpu': 'Đấu với máy', 'pk.tableSize': 'Số người ở bàn (tính cả bạn):', 'pk.playCpu': '▶ Chơi ngay', 'pk.online': 'Chơi online với thành viên',
    'pk.createRoom': '➕ Tạo bàn', 'pk.seatNote': 'Tối đa 6 người. Ghế trống sẽ do máy chơi.', 'pk.connecting': 'Đang kết nối...',
    'pk.offline': 'Hiện chưa thể chơi bàn online.', 'pk.ranksBtn': '📖 Các tay bài', 'pk.back': 'Về thị trấn', 'pk.feedback': '💬 Góp ý',
    'pk.waiting': 'Đang chờ...', 'pk.start': '▶ Bắt đầu', 'pk.cancel': 'Hủy', 'pk.again': 'Chơi lại', 'pk.menu': 'Menu',
    'pk.ranksTitle': '📖 Các tay bài poker (mạnh nhất trước)', 'pk.ranksNote': 'Bạn chọn 5 lá tốt nhất từ 2 lá của mình + 5 lá ở giữa bàn.',
    'pk.close': 'Đóng', 'pk.leave': 'Rời bàn', 'pk.awayNote': 'Bạn đã vắng mặt: máy đang chơi thay bạn.', 'pk.imBack': 'Tôi quay lại rồi',
    'pk.openRooms': 'Bàn đang mở:', 'pk.noRooms': 'Chưa có bàn nào. Hãy tạo một bàn!', 'pk.nobody': 'Hiện không có ai khác ở đây. Tạo bàn rồi chờ, hoặc chơi với máy.',
    'pk.tableOf': 'Bàn của {name}', 'pk.seatsNote': '{n}/{size} người · ghế trống = máy', 'pk.playing': 'đang chơi',
    'pk.looking': 'đang dạo quanh', 'pk.join': 'Vào', 'pk.open': 'Bàn của bạn đã mở! Chờ thành viên rồi bấm Bắt đầu. Ghế trống sẽ có máy chơi.',
    'pk.joining': 'Đang vào bàn của {name}...', 'pk.inRoom': 'Đang ở bàn của {name}. Chờ {name} bắt đầu...', 'pk.you': ' (bạn)',
    'pk.host': '👑 chủ bàn', 'pk.closed': 'Bàn đó đã đóng.', 'pk.cantJoin': 'Không vào được bàn đó. Có thể bàn đã đóng - thử lại nhé.',
    'pk.full': 'Bàn đó đã đủ người.', 'pk.cantConnect': 'Không kết nối được. Thử lại nhé.', 'pk.hostLeft': 'Chủ bàn đã rời đi. Ván chơi kết thúc.',
    'pk.fold': 'Bỏ bài', 'pk.check': 'Xem', 'pk.call': 'Theo {n}', 'pk.bet': 'Cược', 'pk.raise': 'Tố', 'pk.allin': 'All-in',
    'pk.raiseTo': 'Tố lên {n}', 'pk.betN': 'Cược {n}', 'pk.min': 'Tối thiểu', 'pk.half': '½ pot', 'pk.potBtn': 'Pot',
    'a.fold': 'Bỏ bài', 'a.check': 'Xem', 'a.call': 'Theo', 'a.bet': 'Cược', 'a.raise': 'Tố', 'a.allin': 'ALL-IN', 'a.sb': 'SB',
    'a.bb': 'BB', 'pk.pot': 'Pot {n}', 'pk.hand': 'Ván {n}', 'pk.blinds': 'Cược mù {sb}/{bb}', 'pk.up': 'tăng sau {n}',
    'pk.yourTurn': 'Đến lượt bạn!', 'pk.waitFor': 'Lượt của {name}', 'pk.out': 'Bị loại · hạng {p}', 'pk.away': 'vắng (máy chơi)',
    'pk.wins': '{name} thắng {n}', 'pk.split': 'Chia pot', 'pk.win1': '🏆 Bạn thắng cả bàn!', 'pk.place': 'Bạn về hạng {p}.',
    'pk.over': 'Hết ván', 'pk.watch': 'Bạn đã bị loại (hạng {p}). Xem tiếp, hoặc bấm ✕ để rời đi.', 'pk.timer': '{s}s',
    'pk.ready1': 'Bỏ bài, Xem/Theo, Tố: các nút ở bên dưới', 'pk.ready2': 'Người cuối cùng còn chip sẽ thắng!', 'pk.keys': 'Phím: F bỏ bài · C xem/theo · R tố',
    'pk.direct': '⚡ Trực tiếp', 'pk.server': '🌐 Máy chủ', 'c.high': 'Mậu thầu', 'c.pair': 'Một đôi', 'c.twoPair': 'Hai đôi',
    'c.trips': 'Sám cô', 'c.straight': 'Sảnh', 'c.flush': 'Thùng', 'c.full': 'Cù lũ', 'c.quads': 'Tứ quý', 'c.straightFlush': 'Thùng phá sảnh',
    'p.1': 'nhất', 'p.2': 'nhì', 'p.3': 'ba', 'p.n': '{n}', 'pk.helpBtn': '💡 Gợi ý', 'pk.flowTitle': 'Một ván diễn ra thế nào',
    'pk.flow1': 'Mỗi người nhận 2 lá bài bí mật. Hai người đặt cược mù nhỏ và mù lớn (SB, BB) để có cái mà thắng.', 'pk.flow2': 'Lần lượt chọn: Bỏ bài (bỏ cuộc), Xem (bỏ qua, chỉ khi chưa ai cược), Theo (trả bằng mức cược), hoặc Tố (cược thêm).',
    'pk.flow3': '3 lá ra giữa bàn (flop), rồi 1 lá (turn), rồi thêm 1 lá (river). Sau mỗi lần có một vòng cược.', 'pk.flow4': 'Lật bài: 5 lá tốt nhất từ 2 lá của bạn + 5 lá giữa bàn sẽ thắng pot. Hoặc thắng sớm khi mọi người khác bỏ bài!',
    'h.you': 'Tay bài của bạn: {h}', 'h.wins': 'Thắng khoảng {p}% so với {n} người', 'h.folded': 'Bạn đã bỏ ván này. Xem người khác chơi nhé!',
    'h.s0': 'Rất yếu', 'h.s1': 'Yếu', 'h.s2': 'Tạm được', 'h.s3': 'Mạnh', 'h.s4': 'Rất mạnh', 'h.pair0': 'Một đôi ngay từ đầu! Khởi đầu tốt.',
    'h.suited': 'Cùng chất: có thể thành Thùng.', 'h.conn': 'Liền nhau: có thể thành Sảnh.', 'h.high': 'Hai lá cao: dễ có đôi.',
    'h.trash': 'Lá thấp, không liền nhau: thường nên bỏ nếu có người tố.', 'h.fdraw': 'Chờ Thùng: thêm một lá {s} là thành Thùng.',
    'h.sdraw': 'Chờ Sảnh: một lá {r} là thành Sảnh.', 'h.glow': 'Các lá sáng lên tạo nên tay bài của bạn.', 'h.price': 'Theo tốn {c} để thắng {w}: bạn cần thắng {need}% số lần.',
    'h.raiseGood': '👍 Mạnh: tố để người khác phải trả nhiều hơn.', 'h.callOk': '👍 Giá hợp lý: theo là được.', 'h.foldOk': '👎 Quá đắt cho tay bài này: bỏ bài là hợp lý.',
    'h.checkFree': '✋ Xem là miễn phí: không cần trả gì.', 'h.betGood': '👍 Tay bài mạnh: cược để người khác phải trả tiền mới được xem thêm.',
    'h.checkOk': '🙂 Tay bài tạm được: xem, hoặc cược nhỏ.', 'h.waitTip': 'Chưa đến lượt bạn. Nước đi tốt nhất sẽ hiện ở đây.',
    'pk.rejoin': 'Vào lại', 'pk.rejoinNote': 'Bạn vẫn còn ghế ở bàn của {name}.', 'pk.resume': 'Tiếp tục', 'pk.resumeNote': 'Bàn online của bạn vẫn đang chơi. Mở lại không?',
    'pk.hostAway': 'Chủ bàn bị mất kết nối. Đang chờ... {s}s', 'pk.inGame': 'đang chơi', 'pk.tabTurn': '🔔 Đến lượt bạn!'
  }
});

(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const $ = id => document.getElementById(id);
  const { sb, esc } = VALP;
  const PK = VALPPoker;
  const params = new URLSearchParams(location.search);
  const TEST = params.get('test') && !/github\.io$/i.test(location.hostname);   // ?test=1: local test page only (no login needed)

  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (!me && TEST) me = { game_name: params.get('name') || 'Tester', character_id: 'guest_boy', sprite_url: null, is_guest: true };
  if (!me) { location.replace('login.html'); return; }
  const spriteOf = (url, charId) => url || (charId ? `images/character/${charId}_pixel.png` : 'images/character/guest_boy_pixel.png');
  const MY_SPRITE = spriteOf(me.sprite_url, me.character_id);

  // computer players (the same names on every screen)
  const CPUS = [
    { name: 'CPU Toby', cpu: 'timid', sprite: 'images/character/guest_boy_pixel.png' },
    { name: 'CPU Mia', cpu: 'wild', sprite: 'images/character/guest_girl_pixel.png' },
    { name: 'CPU Rex', cpu: 'normal', sprite: 'images/character/guest_boy_pixel.png' },
    { name: 'CPU Luna', cpu: 'normal', sprite: 'images/character/guest_girl_pixel.png' },
    { name: 'CPU Max', cpu: 'wild', sprite: 'images/character/guest_boy_pixel.png' }
  ];
  const placeText = p => p === 1 ? tr('p.1') : p === 2 ? tr('p.2') : p === 3 ? tr('p.3') : tr('p.n', { n: p });
  const fmt = n => Number(n || 0).toLocaleString('en-US');

  // ---------- screens ----------
  const show = id => ['menu', 'wait', 'result'].forEach(x => { $(x).hidden = x !== id; });
  let mode = 'menu';             // menu | solo | host | guest
  let table = null;              // the real table (solo / host only)
  let V = null, Vat = 0;         // the latest view of the table that I may see, and when it came
  let mySeat = -1;

  // hand rankings window
  const RANK_EX = [['straightFlush', '9♥ 10♥ J♥ Q♥ K♥'], ['quads', '7♠ 7♥ 7♦ 7♣ A♠'], ['full', 'K♠ K♥ K♦ 4♣ 4♦'], ['flush', '2♦ 6♦ 9♦ J♦ A♦'],
    ['straight', '5♣ 6♦ 7♠ 8♥ 9♣'], ['trips', 'Q♠ Q♥ Q♦ 8♣ 3♥'], ['twoPair', 'J♠ J♦ 5♥ 5♣ K♠'], ['pair', 'A♥ A♣ 9♠ 6♦ 2♥'], ['high', 'A♠ J♦ 8♣ 5♥ 3♠']];
  function openRanks() {
    $('ranksTable').innerHTML = RANK_EX.map(([k, ex], i) =>
      `<tr><td>${i + 1}. ${esc(tr('c.' + k))}</td><td>${ex.split(' ').map(c => /[♥♦]/.test(c) ? `<span class="red">${c}</span>` : c).join(' ')}</td></tr>`).join('');
    $('flowList').innerHTML = [1, 2, 3, 4].map(k => `<li>${esc(tr('pk.flow' + k))}</li>`).join('');
    $('ranks').hidden = false;
  }
  $('rankBtn').onclick = openRanks; $('rankBtn2').onclick = openRanks;
  $('ranksClose').onclick = () => { $('ranks').hidden = true; };

  // table size buttons (2-6 players)
  let cpuSize = 4, roomSize = 4;
  function sizeButtons(el, get, set) {
    el.innerHTML = '';
    for (let n = 2; n <= 6; n++) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost' + (n === get() ? ' on' : ''); b.textContent = n;
      b.onclick = () => { set(n); sizeButtons(el, get, set); };
      el.appendChild(b);
    }
  }
  sizeButtons($('cpuSizes'), () => cpuSize, n => { cpuSize = n; });
  sizeButtons($('roomSizes'), () => roomSize, n => { roomSize = n; if (mode === 'host') { trackLobby(); onRoomPresence(); } });

  // ---------- canvas ----------
  // Two table shapes: wide (desktop, phone sideways) and tall (phone held upright).
  let chatOpen = false;           // 💬 table talk box (see 'table talk' below)
  let W = 640, H = 360, CX = 320, CY = 166, RX = 262, RY = 112, portrait = false, side = false;
  const cv = $('game'), ctx = cv.getContext('2d');
  const BAR_H = 62;
  let scale = 1;
  let helpOn = localStorage.getItem('valp_poker_help') !== '0';
  const helpShown = () => helpOn && mode !== 'menu' && !!V;
  function resize() {
    portrait = innerHeight > innerWidth * 1.15;
    if (portrait) { W = 360; H = 560; CX = 180; CY = 262; RX = 136; RY = 206; }
    else { W = 640; H = 360; CX = 320; CY = 166; RX = 262; RY = 112; }
    const pad = VALPTouch.settings().size;
    side = !portrait && innerHeight < 520 && innerWidth > 560;
    document.body.classList.toggle('side', side);
    const hb = $('helpBox'), hs = helpShown();
    let left = 0, aw = innerWidth, ah = innerHeight - BAR_H * pad - 8;
    const helpW = side && hs ? Math.min(170, Math.round(innerWidth * 0.2)) : 0;
    const chatOn = chatOpen && mode !== 'menu';
    if (side) { left = helpW; aw = innerWidth - helpW - Math.round(118 * pad); ah = innerHeight - 8; }
    else if (portrait && chatOn) ah -= Math.min(230, Math.round(innerHeight * 0.36));   // the chat sits under the table
    else if (portrait && hs) ah -= 118;
    else if (chatOn && innerWidth >= 760) aw -= 318;                                       // the chat stands on the right
    const fit = Math.max(0.3, Math.min(aw / W, ah / H));
    const w = Math.floor(W * fit), h = Math.floor(H * fit);
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    cv.style.left = Math.round(left + (aw - w) / 2) + 'px';
    scale = fit * (devicePixelRatio || 1);
    cv.width = Math.round(W * scale); cv.height = Math.round(H * scale);
    // where the help box sits
    hb.style.cssText = '';
    if (side) Object.assign(hb.style, { left: '4px', top: '52px', width: (helpW - 8) + 'px', maxHeight: (innerHeight - 60) + 'px' });
    else if (portrait) Object.assign(hb.style, { left: '6px', right: '6px', top: (h + 8) + 'px', maxHeight: (innerHeight - h - BAR_H * pad - 16) + 'px' });
    else Object.assign(hb.style, { left: '8px', bottom: (BAR_H * pad + 6) + 'px', width: 'min(270px, 40vw)', maxHeight: '40vh' });
    hb.hidden = !hs || (portrait && chatOn);
    const cb = $('chatBox'); cb.style.height = portrait ? Math.min(230, Math.round(innerHeight * 0.36)) - 8 + 'px' : '';
  }
  addEventListener('resize', resize);
  VALPTouch.onChange(resize);
  resize();
  const fx = VALPFx.create();

  const imgs = {};
  function img(url) {
    if (!url) return null;
    if (!imgs[url]) { const im = new Image(); im.src = url; im.onerror = () => { im.bad = true; }; imgs[url] = im; }
    const im = imgs[url];
    return im.complete && !im.bad && im.naturalWidth ? im : null;
  }

  // ---------- sound (made in the browser with Web Audio: no sound files) ----------
  let ac = null, muted = localStorage.getItem('valp_poker_mute') === '1';
  function audio() {
    if (muted) return null;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; }
    return ac;
  }
  function tone(f, dur, type = 'square', vol = 0.05, slide = 0, delay = 0) {
    const a = audio(); if (!a) return;
    const t = a.currentTime + delay, o = a.createOscillator(), gn = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + dur);
    gn.gain.setValueAtTime(vol, t); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(gn).connect(a.destination); o.start(t); o.stop(t + dur + 0.03);
  }
  function noise(dur, vol = 0.08, freq = 1200, q = 0.8, delay = 0, swell = false) {
    const a = audio(); if (!a) return;
    const n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const src = a.createBufferSource(), f = a.createBiquadFilter(), gn = a.createGain(), t = a.currentTime + delay;
    src.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    if (swell) { gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35); }
    else gn.gain.setValueAtTime(vol, t);
    gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(gn).connect(a.destination); src.start(t);
  }
  const sfx = {
    card: () => noise(0.06, 0.07, 3200, 1.4),
    flip: () => { noise(0.05, 0.06, 2600, 1.2); tone(900, 0.03, 'triangle', 0.02, 200, 0.02); },
    chat: () => { tone(1500, 0.05, 'sine', 0.035); tone(1900, 0.06, 'sine', 0.03, 0, 0.06); },
    chip: () => { tone(2600, 0.035, 'triangle', 0.05); tone(3300, 0.045, 'triangle', 0.04, 0, 0.035); },
    chips: () => [0, 0.05, 0.09, 0.14].forEach((d, k) => tone(2300 + k * 260, 0.04, 'triangle', 0.04, 0, d)),
    check: () => { tone(160, 0.06, 'sine', 0.12, -40); noise(0.03, 0.05, 500, 1); tone(160, 0.06, 'sine', 0.1, -40, 0.12); noise(0.03, 0.04, 500, 1, 0.12); },
    fold: () => noise(0.18, 0.05, 1400, 0.6, 0, true),
    allin: () => { tone(110, 0.35, 'sawtooth', 0.06, -40); noise(0.3, 0.08, 700, 0.5); [392, 523, 659].forEach((f, i) => tone(f, 0.1, 'square', 0.03, 0, 0.12 + i * 0.07)); },
    turn: () => { tone(880, 0.12, 'sine', 0.07); tone(1320, 0.22, 'sine', 0.06, 0, 0.12); },
    tick: () => tone(1500, 0.04, 'square', 0.03),
    potWin: () => [659, 784, 988, 1319].forEach((f, i) => tone(f, 0.12, 'square', 0.04, 0, i * 0.08)),
    win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i === 5 ? 0.45 : 0.13, 'square', 0.045, 0, 0.15 + i * 0.12)),
    lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.22, 'triangle', 0.06, 0, 0.15 + i * 0.18))
  };
  const later = (ms, fn) => setTimeout(fn, Math.max(0, ms));
  function setMuteBtn() { $('muteBtn').textContent = muted ? '🔇' : '🔊'; $('muteBtn').classList.toggle('off', muted); }
  $('muteBtn').onclick = () => { muted = !muted; localStorage.setItem('valp_poker_mute', muted ? '1' : '0'); setMuteBtn(); if (!muted) sfx.chip(); };
  setMuteBtn();

  // ---------- where things are on the table ----------
  // seats sit around an oval; I am always at the bottom
  // phone held upright: fixed spots that keep the left/right players away from the middle cards
  const TALL = {
    2: [[180, 58]], 3: [[56, 150], [304, 150]], 4: [[56, 170], [180, 58], [304, 170]],
    5: [[56, 362], [56, 150], [304, 150], [304, 362]], 6: [[56, 362], [56, 150], [180, 58], [304, 150], [304, 362]]
  };
  function seatPos(i, n) {
    const k = ((i - (V && V.me >= 0 ? V.me : 0)) % n + n) % n;
    if (portrait && TALL[n]) { if (k === 0) return { x: 180, y: 468 }; const q = TALL[n][k - 1]; return { x: q[0], y: q[1] }; }
    const a = Math.PI / 2 + k * 2 * Math.PI / n;
    return { x: CX + Math.cos(a) * RX, y: CY + Math.sin(a) * RY };
  }
  const AV = 48, CW = 38, CH = 54;
  const boardX = k => CX - (5 * CW + 4 * 6) / 2 + k * (CW + 6), boardY = () => CY - CH / 2 - 4;
  const potPos = () => ({ x: CX - 30, y: boardY() - 12 });
  function betPos(i, n) {      // this street's bet, between the seat and the middle
    const p = seatPos(i, n), mine = V && i === V.me;
    // seats straight above / below the middle put their chips beside them, so they never cover the pot
    const mid = Math.abs(p.x - CX) < 12;
    return mid ? { x: mine ? p.x - 78 : p.x + 66, y: p.y + (mine ? 0 : 12) } : { x: p.x + (CX - p.x) * 0.42, y: p.y + (CY - p.y) * 0.42 };
  }
  function cardRect(i, k, n, shown) {   // where seat i's card k is drawn
    const p = seatPos(i, n);
    if (V && i === V.me) { const w = 40, h = 57, x0 = p.x + AV / 2 + 26; return { x: x0 + k * (w + 4), y: p.y - h / 2 - 6, w, h }; }
    const w = shown ? 26 : 18, h = shown ? 37 : 26;
    const sideX = p.x < CX - 4 ? 1 : p.x > CX + 4 ? -1 : (portrait ? 1 : 1);
    const x0 = sideX > 0 ? p.x + AV / 2 + 8 : p.x - AV / 2 - 8 - (2 * w + 2);
    return { x: x0 + k * (w + 2), y: p.y - h / 2 - 4, w, h };
  }

  const RED_SUIT = c => (c & 3) === 1 || (c & 3) === 2;
  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function drawCard(c, x, y, w, h, glow, lift) {
    ctx.save();
    if (lift) y -= 4;
    if (glow) { ctx.shadowColor = glow === true ? '#ffd166' : glow; ctx.shadowBlur = 12; }
    roundRect(x, y, w, h, Math.max(3, w * 0.12));
    if (c < 0) {                                  // the back of a card
      ctx.fillStyle = '#2b4fa8'; ctx.fill(); ctx.shadowBlur = 0;
      ctx.strokeStyle = '#f3f1ea'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1;
      roundRect(x + 3, y + 3, w - 6, h - 6, 2); ctx.stroke();
      ctx.fillStyle = '#ffd166'; ctx.font = `bold ${Math.round(w * 0.34)}px Galmuri11, monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('V', x + w / 2, y + h / 2 + 1);
    } else {
      ctx.fillStyle = '#fbfaf5'; ctx.fill(); ctx.shadowBlur = 0;
      ctx.strokeStyle = glow ? '#e0a100' : '#10131b'; ctx.lineWidth = glow ? 2.5 : 1.5; ctx.stroke();
      const t = PK.cardText(c), rank = t.slice(0, -1), suit = t.slice(-1);
      ctx.fillStyle = RED_SUIT(c) ? '#d8323a' : '#1d2340';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `bold ${Math.round(h * 0.36)}px Galmuri11, monospace`;
      ctx.fillText(rank, x + w / 2, y + h * 0.32);
      ctx.font = `${Math.round(h * 0.38)}px sans-serif`;
      ctx.fillText(suit, x + w / 2, y + h * 0.72);
    }
    ctx.restore();
  }
  function chipStack(x, y, n) {
    const colors = ['#e94f4f', '#3d7be0', '#36b36b', '#1d2340'];
    const k = Math.min(4, 1 + Math.floor(Math.log10(Math.max(1, n))));
    for (let j = 0; j < k; j++) {
      ctx.beginPath(); ctx.ellipse(x, y - j * 3, 7, 4, 0, 0, Math.PI * 2);
      ctx.fillStyle = colors[j % 4]; ctx.fill(); ctx.strokeStyle = '#f3f1ea'; ctx.lineWidth = 1; ctx.stroke();
    }
  }
  function label(text, x, y, color = '#f3f1ea', size = 11, align = 'center', bg = null) {
    ctx.font = `${size}px Galmuri11, monospace`; ctx.textAlign = align; ctx.textBaseline = 'middle';
    if (bg) {
      const w = ctx.measureText(text).width + 8, lx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x - 4;
      ctx.fillStyle = bg; roundRect(lx, y - size / 2 - 3, w, size + 6, 4); ctx.fill();
    }
    ctx.fillStyle = color; ctx.fillText(text, x, y);
  }
  const actText = l => !l ? '' : (l.a === 'fold' || l.a === 'check') ? tr('a.' + l.a) : `${tr('a.' + l.a)} ${fmt(l.n)}`;

  // ---------- moving chips and cards (drawing only: works the same for the host and the guests) ----------
  // anims: { k: 'chips' | 'deal' | 'flip', from, to, t0, dur, n, c, w, h }
  // hold: things that are on their way and should not be drawn in their place yet (until the time given)
  let anims = [], hold = { bet: {}, card: {}, board: {} };
  const ease = u => 1 - Math.pow(1 - u, 3);
  function fly(k, from, to, t0, dur, extra = {}) { anims.push({ k, from, to, t0, dur, ...extra }); return t0 + dur; }
  function drawAnims(now) {
    anims = anims.filter(a => now < a.t0 + a.dur + 30);
    for (const a of anims) {
      const u = (now - a.t0) / a.dur; if (u < 0) continue;
      const e = ease(Math.min(1, u));
      if (a.k === 'flip') {                       // a board card turning over
        const sx = Math.abs(Math.cos(Math.PI * Math.min(1, u)));
        ctx.save(); ctx.translate(a.to.x + a.w / 2, 0); ctx.scale(Math.max(0.04, sx), 1); ctx.translate(-(a.to.x + a.w / 2), 0);
        drawCard(u < 0.5 ? -1 : a.c, a.to.x, a.to.y - Math.sin(Math.PI * Math.min(1, u)) * 8, a.w, a.h);
        ctx.restore(); continue;
      }
      const x = a.from.x + (a.to.x - a.from.x) * e, y = a.from.y + (a.to.y - a.from.y) * e - Math.sin(Math.PI * Math.min(1, u)) * (a.arc || 14);
      if (a.k === 'chips') chipStack(x, y, a.n);
      else if (a.k === 'deal') {
        ctx.save(); ctx.translate(x, y); ctx.rotate((1 - e) * 2.2);
        drawCard(-1, -a.w / 2, -a.h / 2, a.w, a.h); ctx.restore();
      }
    }
  }
  const held = (map, key, now) => map[key] != null && now < map[key];

  // ---------- the hand the player holds (for the 💡 help and the glowing cards) ----------
  function bestFive(cards) {    // the 5 cards (of 5-7) that make the best hand
    let best = null;
    const n = cards.length;
    const walk = (start, pick) => {
      if (pick.length === 5) { const e = PK.eval7(pick); if (!best || e.score > best.score) best = { score: e.score, cat: e.cat, five: pick.slice() }; return; }
      for (let j = start; j <= n - (5 - pick.length); j++) { pick.push(cards[j]); walk(j + 1, pick); pick.pop(); }
    };
    walk(0, []);
    return best;
  }
  function makers(cards) {      // the cards that actually make the hand (glow)
    if (cards.length < 5) {
      if (cards.length === 2 && PK.rankOf(cards[0]) === PK.rankOf(cards[1])) return new Set(cards);
      return new Set();
    }
    const b = bestFive(cards); if (!b || b.cat === 0) return new Set();
    if (b.cat === 4 || b.cat === 5 || b.cat === 8 || b.cat === 6) return new Set(b.five);
    const cnt = {}; b.five.forEach(c => { cnt[PK.rankOf(c)] = (cnt[PK.rankOf(c)] || 0) + 1; });
    return new Set(b.five.filter(c => cnt[PK.rankOf(c)] >= 2));
  }
  const RANK_NAME = r => r === 8 ? '10' : PK.RANKS[r];
  function draws(mine, board) {   // "one card away" tips on the flop and turn
    const out = [];
    if (board.length < 3 || board.length > 4) return out;
    const all = mine.concat(board), cat = PK.eval7(all).cat;
    if (cat < 5) {
      for (let s = 0; s < 4; s++) if (all.filter(c => PK.suitOf(c) === s).length === 4 && mine.some(c => PK.suitOf(c) === s)) out.push(tr('h.fdraw', { s: PK.SUITS[s] }));
    }
    if (cat < 4) {
      const mask = cs => cs.reduce((m, c) => m | (1 << PK.rankOf(c)), 0);
      const st = m => { const f = (m << 1) | ((m >> 12) & 1); for (let hi = 13; hi >= 4; hi--) if (((f >> (hi - 4)) & 31) === 31) return true; return false; };
      const mm = mask(all), bm = mask(board), outs = [];
      for (let r = 12; r >= 0; r--) if (!(mm & (1 << r)) && st(mm | (1 << r)) && !st(bm | (1 << r))) outs.push(RANK_NAME(r));
      if (outs.length) out.push(tr('h.sdraw', { r: outs.slice(0, 2).join(VALPLang.get() === 'ko' ? ' / ' : VALPLang.get() === 'vi' ? ' hoặc ' : ' or ') }));
    }
    return out;
  }
  let eqCache = { key: '', eq: 0 }, glowSet = new Set(), helpKey = '';
  function updateHelp() {
    const hb = $('helpBox');
    if (!helpShown()) { if (!hb.hidden) resize(); glowSet = new Set(); return; }
    if (hb.hidden) resize();
    const s = V.me >= 0 ? V.seats[V.me] : null;
    const L = V.toAct === V.me ? V.legal : null;
    const key = [V.hand, V.street, V.board.join(), s && s.cards.join(), s && s.folded, V.toAct === V.me, L && L.call, L && L.pot, VALPLang.get(),
      V.seats.filter(x => !x.folded && !x.out).length].join('|');
    if (key === helpKey) return;
    helpKey = key;
    glowSet = new Set();
    if (!s || s.out || !s.cards.length || s.cards[0] < 0) { hb.innerHTML = `<div class="sub">${esc(tr('pk.ranksNote'))}</div>`; return; }
    if (s.folded) { hb.innerHTML = `<div class="sub">${esc(tr('h.folded'))}</div>`; return; }
    const mine = s.cards, board = V.board;
    const opp = V.seats.filter((x, i) => i !== V.me && !x.folded && !x.out && x.cards.length).length;
    const ek = mine.join() + '|' + board.join() + '|' + opp;
    if (eqCache.key !== ek) eqCache = { key: ek, eq: opp ? PK.equity(mine, board, opp, 500) : 1 };
    const eq = eqCache.eq, rel = eq * (opp + 1);
    const lvl = rel >= 2 || eq >= 0.85 ? 4 : rel >= 1.4 || eq >= 0.65 ? 3 : rel >= 0.9 ? 2 : rel >= 0.6 ? 1 : 0;
    const meter = '▮'.repeat(lvl + 1) + '▯'.repeat(4 - lvl);
    glowSet = makers(mine.concat(board));
    const lines = [];
    lines.push(`<b>${esc(tr('h.you', { h: tr('c.' + PK.CATS[V.myCat >= 0 ? V.myCat : 0]) }))}</b> <span class="meter" style="color:${['#ff8a7a', '#ffb36b', '#ffd166', '#9ff0b0', '#6cf0a0'][lvl]}">${meter}</span> ${esc(tr('h.s' + lvl))}`);
    if (opp) lines.push(`<div class="sub">${esc(tr('h.wins', { p: Math.round(eq * 100), n: opp }))}</div>`);
    if (!board.length) {
      const r0 = PK.rankOf(mine[0]), r1 = PK.rankOf(mine[1]), gap = Math.abs(r0 - r1);
      const notes = [];
      if (r0 === r1) notes.push('h.pair0');
      else {
        if (PK.suitOf(mine[0]) === PK.suitOf(mine[1])) notes.push('h.suited');
        if (gap === 1 || gap === 12) notes.push('h.conn');
        if (r0 >= 8 && r1 >= 8) notes.push('h.high');
        if (!notes.length) notes.push('h.trash');
      }
      lines.push(`<div class="sub">${notes.map(k => esc(tr(k))).join(' ')}</div>`);
    } else {
      const d = draws(mine, board);
      if (d.length) lines.push(`<div class="sub">${d.map(esc).join(' ')}</div>`);
      if (glowSet.size) lines.push(`<div class="sub">✨ ${esc(tr('h.glow'))}</div>`);
    }
    if (L) {
      if (L.check) lines.push(`<div class="tip ${lvl >= 3 ? 'good' : ''}">${esc(tr(lvl >= 3 ? 'h.betGood' : lvl >= 2 ? 'h.checkOk' : 'h.checkFree'))}</div>`);
      else {
        const need = L.call / (L.pot + L.call || 1);
        lines.push(`<div class="sub">${esc(tr('h.price', { c: fmt(L.call), w: fmt(L.pot + L.call), need: Math.round(need * 100) }))}</div>`);
        const k = eq >= need + 0.12 && lvl >= 3 && L.canRaise ? 'h.raiseGood' : eq >= need ? 'h.callOk' : 'h.foldOk';
        lines.push(`<div class="tip ${k === 'h.foldOk' ? 'bad' : 'good'}">${esc(tr(k))}</div>`);
      }
    } else if (!V.result && V.toAct >= 0) lines.push(`<div class="sub">${esc(tr('h.waitTip'))}</div>`);
    hb.innerHTML = lines.join('');
  }
  $('helpBtn').onclick = () => { helpOn = !helpOn; localStorage.setItem('valp_poker_help', helpOn ? '1' : '0'); $('helpBtn').classList.toggle('off', !helpOn); helpKey = ''; resize(); updateHelp(); };
  $('helpBtn').classList.toggle('off', !helpOn);

  function render(now) {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#0d1018'; ctx.fillRect(0, 0, W, H);
    fx.camera(ctx, W, H);
    // the table: wood rim and green felt
    ctx.beginPath(); ctx.ellipse(CX, CY, RX - 10, RY - 4, 0, 0, Math.PI * 2); ctx.fillStyle = '#6b3f22'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(CX, CY, RX - 22, RY - 15, 0, 0, Math.PI * 2); ctx.fillStyle = '#1f7a4a'; ctx.fill();
    ctx.strokeStyle = '#2b9a5e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(CX, CY, RX - 34, RY - 26, 0, 0, Math.PI * 2); ctx.stroke();
    if (!V) label("VALP HOLD'EM", CX, CY, 'rgba(255,255,255,.18)', 18);
    if (!V) { fx.drawWorld(ctx); ctx.setTransform(scale, 0, 0, scale, 0, 0); return; }
    const n = V.seats.length;
    const myTurn = V.toAct === V.me && !!V.legal && !V.result;
    const pulse = 0.5 + 0.5 * Math.sin(now / 180);
    // info, bottom corner
    label(tr('pk.hand', { n: V.hand }) + ' · ' + tr('pk.blinds', { sb: fmt(V.sb), bb: fmt(V.bb) }) + ' · ' + tr('pk.up', { n: V.nextLevelIn }),
      portrait ? CX : W - 6, H - 10, '#aab1c5', 10, portrait ? 'center' : 'right');
    // the board and the pot
    const by = boardY();
    for (let k = 0; k < 5; k++) {
      const x = boardX(k);
      if (V.board[k] != null && !held(hold.board, k, now)) drawCard(V.board[k], x, by, CW, CH, glowSet.has(V.board[k]) || null, glowSet.has(V.board[k]));
      else { ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 1.5; roundRect(x, by, CW, CH, 4); ctx.stroke(); }
    }
    const potNow = V.pot - V.seats.reduce((a, s) => a + (V.street === 'done' ? 0 : s.bet), 0);
    const pp = potPos();
    if (V.pot > 0 && !(V.result && now > hold.potGone)) { chipStack(pp.x, pp.y, V.pot); label(tr('pk.pot', { n: fmt(V.street === 'done' ? V.pot : potNow) }), CX + 4, by - 13, '#ffd166', 12, 'left'); }
    // seats
    const won = new Map((V.result ? V.result.won : []).map(w => [w.i, w]));
    for (let i = 0; i < n; i++) {
      const s = V.seats[i], p = seatPos(i, n), mine = i === V.me, turn = V.toAct === i && !V.result;
      ctx.globalAlpha = s.out ? 0.35 : s.folded ? 0.5 : 1;
      // avatar (my seat glows when it is my turn)
      const im = img(s.sp);
      if (turn && mine && myTurn) { ctx.save(); ctx.shadowColor = '#ffd166'; ctx.shadowBlur = 10 + 14 * pulse; }
      ctx.fillStyle = turn ? '#ffd166' : 'rgba(16,19,27,.85)';
      roundRect(p.x - AV / 2 - 4, p.y - AV / 2 - 6, AV + 8, AV + 8, 8); ctx.fill();
      if (turn && mine && myTurn) ctx.restore();
      ctx.fillStyle = '#2a3040'; roundRect(p.x - AV / 2 - 1, p.y - AV / 2 - 3, AV + 2, AV + 2, 6); ctx.fill();
      if (im) ctx.drawImage(im, p.x - AV / 2, p.y - AV / 2 - 2, AV, AV);
      if (s.cpu || s.away) label('🤖', p.x + AV / 2 - 2, p.y - AV / 2 - 2, '#fff', 11);
      // name + chips
      label(s.n.length > 12 ? s.n.slice(0, 11) + '…' : s.n, p.x, p.y + AV / 2 + 9, mine ? '#ffd166' : '#f3f1ea', 11, 'center', 'rgba(16,19,27,.8)');
      label(s.out ? tr('pk.out', { p: placeText(s.place) }) : '🪙 ' + fmt(s.chips), p.x, p.y + AV / 2 + 23, s.allin ? '#ff8a5c' : '#8fe3a0', 10, 'center', 'rgba(16,19,27,.8)');
      ctx.globalAlpha = 1;
      // dealer button
      if (i === V.button) {
        const dx = p.x + AV / 2 + 10, dy = p.y + AV / 2 - 4;
        ctx.beginPath(); ctx.arc(dx, dy, 7, 0, Math.PI * 2); ctx.fillStyle = '#fbfaf5'; ctx.fill(); ctx.strokeStyle = '#10131b'; ctx.stroke();
        label('D', dx, dy + 1, '#1d2340', 9);
      }
      // cards: mine big at the bottom, others small beside the avatar
      if (s.cards.length && !s.out) {
        const show = s.cards[0] >= 0;
        if (mine) {
          s.cards.forEach((c, k) => {
            if (held(hold.card, i + ':' + k, now)) return;
            const r = cardRect(i, k, n, true);
            ctx.globalAlpha = s.folded ? 0.45 : 1;
            drawCard(c, r.x, r.y, r.w, r.h, won.has(i) || (glowSet.has(c) && !s.folded) || null, glowSet.has(c) && !s.folded);
            ctx.globalAlpha = 1;
          });
          if (V.myCat >= 0 && !s.folded) { const r = cardRect(i, 0, n, true); label(tr('c.' + PK.CATS[V.myCat]), r.x + r.w + 2, r.y + r.h + 10, '#ffd166', 10, 'center', 'rgba(16,19,27,.85)'); }
        } else if (!s.folded || show) {
          s.cards.forEach((c, k) => {
            if (held(hold.card, i + ':' + k, now)) return;
            const r = cardRect(i, k, n, show);
            drawCard(c, r.x, r.y, r.w, r.h, won.has(i) || null);
          });
          if (show && V.result && V.result.cats[i] >= 0) { const r = cardRect(i, 0, n, true); label(tr('c.' + PK.CATS[V.result.cats[i]]), r.x + r.w, r.y + r.h + 8, '#ffd166', 9, 'center', 'rgba(16,19,27,.85)'); }
        }
      }
      // this street's bet
      if (s.bet > 0 && V.street !== 'done' && !held(hold.bet, i, now)) {
        const b = betPos(i, n);
        chipStack(b.x - 10, b.y + 3, s.bet); label(fmt(s.bet), b.x + 2, b.y, '#fff', 10, 'left');
      }
      // what they did last
      const l = s.last;
      if (l && !s.out) {
        const col = l.a === 'fold' ? '#aab1c5' : l.a === 'allin' ? '#ff8a5c' : (l.a === 'raise' || l.a === 'bet') ? '#ffd166' : '#8fe3a0';
        label(actText(l), p.x, p.y - AV / 2 - 14, col, 10, 'center', 'rgba(16,19,27,.9)');
      }
      // whose turn + time left
      if (turn && V.left) {
        const left = Math.max(0, V.left - (now - Vat));
        const fr = Math.min(1, left / 30000);
        ctx.fillStyle = 'rgba(16,19,27,.85)'; ctx.fillRect(p.x - 26, p.y + AV / 2 + 31, 52, 5);
        ctx.fillStyle = fr > 0.33 ? '#8fe3a0' : '#ff6b5e'; ctx.fillRect(p.x - 26, p.y + AV / 2 + 31, 52 * fr, 5);
      }
      if (s.away && !s.out && !s.cpu) label(tr('pk.away'), p.x, p.y + AV / 2 + 40, '#aab1c5', 9);
    }
    drawAnims(now);
    // the middle text: whose turn, or who won
    let mid = '';
    if (V.result) {
      if (now > (hold.potGone || 0)) {
        const ws = V.result.won;
        mid = ws.length > 1 && V.result.pots.length === 1 ? tr('pk.split') : ws.map(w => tr('pk.wins', { name: V.seats[w.i].n, n: fmt(w.n) })).join(' · ');
      }
    } else if (V.toAct >= 0) mid = V.toAct === V.me ? tr('pk.yourTurn') : tr('pk.waitFor', { name: V.seats[V.toAct].n });
    if (mid) label(mid, CX, by + CH + 16, myTurn ? '#ffd166' : '#f3f1ea', myTurn ? 12 + Math.round(pulse * 2) : 12, 'center', 'rgba(16,19,27,.75)');
    drawBubbles(now);
    fx.drawWorld(ctx);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    drawNetLabel();
    fx.drawScreen(ctx, W, H);
  }

  // ---------- what happened since the last view: animations + sounds ----------
  const same = (a, b) => JSON.stringify(a || null) === JSON.stringify(b || null);
  function changed(old, nv) {
    if (!nv) return;
    const n = nv.seats.length, now = performance.now();
    const seatXY = i => { const p = seatPos(i, n); return { x: p.x, y: p.y }; };
    let t = now;
    if (!old || old.hand !== nv.hand || old.seats.length !== n) {
      // a new hand: deal two cards to everyone, then the blinds
      anims = []; hold = { bet: {}, card: {}, board: {}, potGone: 0 };
      const deck = { x: CX, y: CY - 4 };
      let d = 0;
      const order = []; for (let k = 1; k <= n; k++) order.push((nv.button + k) % n);
      for (let k = 0; k < 2; k++) for (const i of order) {
        const s = nv.seats[i]; if (!s.cards.length || s.out) continue;
        const r = cardRect(i, k, n, i === nv.me);
        const t0 = now + d * 90, end = fly('deal', deck, { x: r.x + r.w / 2, y: r.y + r.h / 2 }, t0, 260, { w: r.w, h: r.h, arc: 0 });
        hold.card[i + ':' + k] = end;
        later(t0 - now, sfx.card); d++;
        t = Math.max(t, end);
      }
      nv.seats.forEach((s, i) => {
        if (s.bet > 0) { const end = fly('chips', seatXY(i), betPos(i, n), t - 100, 300, { n: s.bet }); hold.bet[i] = end; later(t - 100 - now, sfx.chip); }
      });
    } else {
      // what each player just did
      const streetMoved = nv.street !== old.street;
      nv.seats.forEach((s, i) => {
        const o = old.seats[i];
        if (s.out || same(s.last, o.last)) return;
        const a = s.last && s.last.a;
        if (a === 'fold') sfx.fold();
        else if (a === 'check') sfx.check();
        else if (a === 'allin') { sfx.allin(); const p = seatPos(i, n); fx.shake(3, 0.3); fx.ring(p.x, p.y, { color: '#ff8a5c', r: 50, life: 0.5 }); }
        else if (a === 'call' || a === 'bet' || a === 'raise') sfx.chip();
        const added = o.chips - s.chips;
        if (added > 0) {
          if (!streetMoved) { hold.bet[i] = fly('chips', seatXY(i), betPos(i, n), now, 320, { n: s.bet }); }
          else fly('chips', seatXY(i), potPos(), now, 420, { n: added });
        }
      });
      // a betting round ended: everyone's bets slide into the pot
      if (streetMoved) {
        let any = false;
        old.seats.forEach((o, i) => { if (o.bet > 0) { any = true; fly('chips', betPos(i, n), potPos(), now + 120, 360, { n: o.bet }); } });
        if (any) { later(200, sfx.chips); t = now + 500; }
        // new cards in the middle turn over, one after another
        for (let k = old.board.length; k < nv.board.length; k++) {
          const t0 = t + (k - old.board.length) * (nv.result ? 420 : 160);
          const end = fly('flip', null, { x: boardX(k), y: boardY() }, t0, 300, { c: nv.board[k], w: CW, h: CH });
          hold.board[k] = end; later(t0 - now, sfx.flip);
          t = Math.max(t, end);
        }
      }
    }
    // the hand is over: the pot slides to the winner(s)
    if (nv.result && (!old || !old.result || old.hand !== nv.hand)) {
      const t0 = Math.max(t, now) + 250;
      hold.potGone = t0;
      const iWon = nv.result.won.some(w => w.i === nv.me);
      nv.result.won.forEach(w => {
        fly('chips', potPos(), seatXY(w.i), t0, 600, { n: w.n, arc: 30 });
        later(t0 + 600 - now, () => {
          const p = seatPos(w.i, nv.seats.length);
          fx.sparks(p.x, p.y, { n: 18, colors: ['#ffd166', '#ffffff', '#8fe3a0'], speed: 160, life: 0.7 });
          fx.text(p.x, p.y - 40, '+' + fmt(w.n), { color: '#ffd166', size: 16, life: 1.4 });
          if (w.i === nv.me) { fx.flash('#ffd166', 0.2, 0.25); VALPTouch.buzz(40); }
        });
      });
      later(t0 - now, sfx.chips);
      if (iWon) later(t0 + 600 - now, sfx.potWin);
    }
    // my turn: a chime and a buzz
    if (nv.toAct === nv.me && nv.legal && !nv.result && (!old || old.toAct !== nv.me || old.hand !== nv.hand || old.street !== nv.street)) {
      later(Math.max(0, t - now) + 60, sfx.turn); VALPTouch.buzz(25);
    }
  }
  function setView(nv) { const old = V; V = nv; Vat = performance.now(); mySeat = nv ? nv.me : -1; changed(old, nv); chatOnView(old, nv); updateBar(); updateHelp(); checkOver(); }


  // ---------- 💬 table talk: a chat box + speech bubbles over the seats ----------
  // Online: plain room broadcast 'chat' { n, t } (a few short lines, cheap). Every line goes through the 🙊 word filter
  // when sent AND when shown. Mute is per person, only on my screen. Solo: the computer players say a line now and then.
  const wf = x => window.VALPFilter ? VALPFilter.clean(x) : x;
  const CHAT_MAX = 60, bubbles = new Map(), chatMuted = new Set();
  let chatLines = [], chatUnread = 0, lastChatAt = 0, cpuTalkAt = 0;
  let bubblesOn = localStorage.getItem('valp_poker_bubbles') !== '0';
  const pickLine = key => { const a = String(tr(key)).split('|'); return a[Math.floor(Math.random() * a.length)]; };
  function chatRender() {
    const log = $('chatLog');
    log.innerHTML = chatLines.map((c, k) => c.sys ? `<div class="m sys">${esc(c.t)}</div>`
      : `<div class="m${c.mine ? ' me' : ''}"><b data-k="${k}"${chatMuted.has(c.n) ? ' class="muted"' : ''}>${esc(c.n)}</b> ${chatMuted.has(c.n) ? '<i>🔇</i>' : esc(c.t)}</div>`).join('');
    log.scrollTop = log.scrollHeight;
    $('chatDot').hidden = !chatUnread || chatOpen; $('chatDot').textContent = chatUnread > 9 ? '9+' : chatUnread;
  }
  function chatAdd(n, t, o = {}) {
    t = wf(String(t || '').replace(/\s+/g, ' ').trim().slice(0, CHAT_MAX));
    if (!t && !o.sys) return;
    chatLines.push({ n: String(n || '').slice(0, 24), t, mine: !!o.mine, sys: !!o.sys });
    if (chatLines.length > 60) chatLines.shift();
    if (!o.sys && !chatMuted.has(n)) {
      bubbles.set(n, { t, at: performance.now() });
      if (!chatOpen && !o.mine) chatUnread++;
      if (!o.mine) sfx.chat();
    }
    chatRender();
  }
  function chatSend(text) {
    text = wf(String(text || '').replace(/\s+/g, ' ').trim().slice(0, CHAT_MAX));
    if (!text) return;
    const now = Date.now();
    if (now - lastChatAt < 900) { chatAdd('', tr('ch.slow'), { sys: true }); return; }
    lastChatAt = now;
    if (room && (mode === 'host' || mode === 'guest')) room.send({ type: 'broadcast', event: 'chat', payload: { n: me.game_name, t: text } }).catch(() => {});
    chatAdd(me.game_name, text, { mine: true });
    if (mode === 'solo') cpuReply(text);
  }
  function gotChat(m) {
    if (!m || typeof m.n !== 'string' || typeof m.t !== 'string' || m.n === me.game_name) return;
    if (V && !V.seats.some(s => s.n === m.n)) return;          // only people at this table
    chatAdd(m.n, m.t);
  }
  function chatReset() {
    chatLines = []; chatUnread = 0; bubbles.clear(); chatMuted.clear();
    if (mode === 'solo') chatAdd('', tr('ch.solo'), { sys: true });
    else if (mode === 'host' || mode === 'guest') chatAdd('', tr('ch.tip'), { sys: true });
    chatRender();
  }
  function setChatOpen(on) {
    chatOpen = on; $('chatBox').hidden = !on; $('chatBtn').classList.toggle('on', on); resize();
    if (on) { chatUnread = 0; if (!VALPTouch.isTouch) $('chatIn').focus(); }
    chatRender();
  }
  $('chatBtn').onclick = () => setChatOpen(!chatOpen);
  $('chatClose').onclick = () => setChatOpen(false);
  $('chatForm').onsubmit = e => { e.preventDefault(); chatSend($('chatIn').value); $('chatIn').value = ''; };
  $('chatLog').onclick = e => {
    const b = e.target.closest('b[data-k]'); if (!b) return;
    const c = chatLines[+b.dataset.k]; if (!c || c.mine) return;
    if (chatMuted.has(c.n)) { chatMuted.delete(c.n); chatAdd('', tr('ch.unmuted', { name: c.n }), { sys: true }); }
    else { chatMuted.add(c.n); bubbles.delete(c.n); chatAdd('', tr('ch.muted', { name: c.n }), { sys: true }); }
  };
  const bubBtn = () => { $('chatBub').textContent = (bubblesOn ? '🗨️ ' : '🚫 ') + tr('ch.bubbles'); $('chatBub').classList.toggle('off', !bubblesOn); };
  $('chatBub').onclick = () => { bubblesOn = !bubblesOn; localStorage.setItem('valp_poker_bubbles', bubblesOn ? '1' : '0'); bubBtn(); };
  function chatTexts() {
    $('chatIn').placeholder = tr('ch.ph'); $('chatTitle').textContent = tr('ch.title'); $('chatSendBtn').textContent = tr('ch.send'); bubBtn();
    $('chatQuick').innerHTML = String(tr('ch.q')).split('|').map(q => `<button type="button" class="btn ghost small">${esc(q)}</button>`).join('');
    $('chatQuick').querySelectorAll('button').forEach(b => { b.onclick = () => chatSend(b.textContent); });
  }
  chatTexts(); VALPLang.onChange(chatTexts);
  // solo: the computer players talk (not too often)
  function cpuSay(i, kind, chance) {
    if (mode !== 'solo' || !V || !V.seats[i] || !V.seats[i].cpu || Math.random() > chance) return;
    const now = performance.now(); if (now - cpuTalkAt < 2500) return;
    cpuTalkAt = now;
    const s = V.seats[i];
    setTimeout(() => { if (mode === 'solo') chatAdd(s.n, pickLine('cpu.' + (s.cpu || 'normal') + '.' + kind)); }, 400 + Math.random() * 700);
  }
  function cpuReply(text) {
    if (!V || Math.random() > 0.35) return;
    const cpus = V.seats.map((s, i) => i).filter(i => V.seats[i].cpu && !V.seats[i].out);
    if (cpus.length) { cpuTalkAt = 0; cpuSay(cpus[Math.floor(Math.random() * cpus.length)], /all.?in|올인|🔥/i.test(text) ? 'vsAllin' : 'win', 1); }
  }
  function chatOnView(old, nv) {
    if (mode !== 'solo' || !old || !nv || old.seats.length !== nv.seats.length) return;
    const same = old.hand === nv.hand;
    nv.seats.forEach((s, i) => {
      const o = old.seats[i];
      if (s.out && !o.out) cpuSay(i, 'out', 0.8);
      else if (same && s.allin && !o.allin) {
        if (s.cpu) cpuSay(i, 'allin', 0.6);
        else { const c = nv.seats.map((x, j) => j).filter(j => nv.seats[j].cpu && !nv.seats[j].folded && !nv.seats[j].out); if (c.length) cpuSay(c[Math.floor(Math.random() * c.length)], 'vsAllin', 0.5); }
      }
    });
    if (same && nv.result && !old.result) nv.result.won.forEach(w => { if (w.n >= nv.bb * 8) cpuSay(w.i, 'win', 0.45); });
  }
  // speech bubbles over the seats (4.5 s)
  function drawBubbles(now) {
    if (!bubblesOn || !V || !bubbles.size) return;
    const n = V.seats.length;
    V.seats.forEach((s, i) => {
      const b = bubbles.get(s.n); if (!b) return;
      const age = now - b.at; if (age > 4500) { bubbles.delete(s.n); return; }
      const p = seatPos(i, n);
      let t = b.t; if (t.length > 26) t = t.slice(0, 25) + '…';
      ctx.font = '11px Galmuri11, monospace';
      const w = Math.min(150, ctx.measureText(t).width + 14), h = 20;
      let x = p.x - w / 2, y = p.y - AV / 2 - 34 - h;
      x = Math.max(2, Math.min(W - w - 2, x)); y = Math.max(2, y);
      ctx.globalAlpha = age > 4000 ? (4500 - age) / 500 : Math.min(1, age / 120);
      ctx.fillStyle = '#fbfaf5'; roundRect(x, y, w, h, 7); ctx.fill();
      ctx.beginPath(); const tx = Math.max(x + 8, Math.min(x + w - 8, p.x)); ctx.moveTo(tx - 5, y + h); ctx.lineTo(tx + 5, y + h); ctx.lineTo(tx, y + h + 6); ctx.fill();
      ctx.strokeStyle = '#10131b'; ctx.lineWidth = 1.5; roundRect(x, y, w, h, 7); ctx.stroke();
      ctx.fillStyle = '#1d2340'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.save(); ctx.beginPath(); ctx.rect(x + 3, y, w - 6, h); ctx.clip(); ctx.fillText(t, x + w / 2, y + h / 2 + 1); ctx.restore();
      ctx.globalAlpha = 1;
    });
  }

  // my turn when the page is in the background: the tab title blinks
  const TITLE = document.title;
  let lastTick = -1;
  function turnWatch(now) {
    const myTurn = !!(V && V.toAct === V.me && V.legal && !V.result && mode !== 'menu');
    const want = myTurn && document.hidden ? (Math.floor(now / 900) % 2 ? tr('pk.tabTurn') : TITLE) : TITLE;
    if (document.title !== want) document.title = want;
    // online: the last 10 seconds tick
    const tt = $('turnTimer');
    if (myTurn && V.left) {
      const s = Math.ceil(Math.max(0, V.left - (now - Vat)) / 1000);
      const txt = '⏱ ' + s;
      if (tt.textContent !== txt) tt.textContent = txt;
      tt.classList.toggle('low', s <= 10);
      if (s <= 10 && s !== lastTick && s > 0) { lastTick = s; sfx.tick(); }
    } else { if (tt.textContent) tt.textContent = ''; lastTick = -1; }
  }

  // ---------- my buttons ----------
  let raising = false;
  function updateBar() {
    const L = V && !V.over && V.toAct === V.me && V.me >= 0 && !(V.seats[V.me] && V.seats[V.me].away) ? V.legal : null;
    const playing = mode !== 'menu' && V;
    $('bar').hidden = !playing;
    $('foldBtn').disabled = $('callBtn').disabled = $('raiseBtn').disabled = !L;
    if (!L) { $('raiseBox').hidden = true; raising = false; }
    $('foldBtn').textContent = tr('pk.fold');
    $('callBtn').textContent = !L || L.check ? tr('pk.check') : (L.call >= V.seats[V.me].chips ? tr('pk.allin') + ' ' + fmt(L.call) : tr('pk.call', { n: fmt(L.call) }));
    $('raiseBtn').textContent = L && V.curBet === 0 ? tr('pk.bet') : tr('pk.raise');
    $('raiseBtn').hidden = !!(L && !L.canRaise);
    $('bar').classList.toggle('myturn', !!L);
    $('awayBanner').hidden = !(V && V.me >= 0 && V.seats[V.me] && V.seats[V.me].away && !V.seats[V.me].out && !V.over);
  }
  function send(m) {
    if (!V || V.toAct !== V.me) return;
    $('raiseBox').hidden = true; raising = false;
    if (mode === 'guest') {
      if (net) net.send('act', { ...m, h: V.hand }, [hostName]);
      V = { ...V, legal: null }; updateBar();     // wait for the host's answer
    } else hostAct(mySeat, m);
  }
  $('foldBtn').onclick = () => send({ a: 'fold' });
  $('callBtn').onclick = () => { const L = V && V.legal; if (L) send({ a: L.check ? 'check' : 'call' }); };
  function raiseValue() { return +$('raiseRange').value; }
  function setRaise(v) {
    const L = V.legal; v = Math.max(L.minTo, Math.min(L.maxTo, Math.round(v)));
    $('raiseRange').value = v;
    $('raiseAmt').textContent = v >= L.maxTo ? tr('pk.allin') + ' ' + fmt(v) : (V.curBet === 0 ? tr('pk.betN', { n: fmt(v) }) : tr('pk.raiseTo', { n: fmt(v) }));
  }
  $('raiseBtn').onclick = () => {
    const L = V && V.legal; if (!L || !L.canRaise) return;
    if (raising) { send({ a: 'raise', to: raiseValue() }); return; }
    raising = true;
    const r = $('raiseRange'); r.min = L.minTo; r.max = L.maxTo; r.step = Math.max(1, Math.round(V.bb / 2));
    document.querySelector('[data-q="min"]').textContent = tr('pk.min');
    document.querySelector('[data-q="half"]').textContent = tr('pk.half');
    document.querySelector('[data-q="pot"]').textContent = tr('pk.potBtn');
    document.querySelector('[data-q="all"]').textContent = tr('pk.allin');
    setRaise(L.minTo);
    $('raiseOk').textContent = 'OK';
    $('raiseBox').hidden = false;
  };
  $('raiseRange').oninput = () => setRaise(raiseValue());
  document.querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
    const L = V && V.legal; if (!L) return;
    const owe = L.call, potAfter = L.pot + owe;
    const q = b.dataset.q;
    setRaise(q === 'min' ? L.minTo : q === 'all' ? L.maxTo : V.curBet + (q === 'half' ? potAfter / 2 : potAfter));
  });
  $('raiseOk').onclick = () => send({ a: 'raise', to: raiseValue() });
  $('raiseCancel').onclick = () => { $('raiseBox').hidden = true; raising = false; };
  addEventListener('keydown', e => {
    if (!V || V.toAct !== V.me || !V.legal || e.target.tagName === 'INPUT' && e.target.type !== 'range') return;
    const k = e.key.toLowerCase();
    if (k === 'f') $('foldBtn').click();
    else if (k === 'c') $('callBtn').click();
    else if (k === 'r') $('raiseBtn').click();
    else if (k === 'enter' && raising) $('raiseOk').click();
    else if (k === 'escape' && raising) $('raiseCancel').click();
  });
  $('backBtn').onclick = () => {
    if (mode === 'guest') { if (net) net.send('back', {}, [hostName]); }
    else if (table && mySeat >= 0) { table.seats[mySeat].away = false; missed[mySeat] = 0; push(); }
  };

  // ---------- running a table (vs computer, or the host of an online table) ----------
  let doneAt = 0, cpuAt = 0, cpuFor = '', missed = {}, lastPush = 0;
  const DONE_MS = 4200;
  function newTableFor(players, online) {
    table = PK.newTable(players, { actSecs: online ? 30 : 0 });
    chatReset();
    mySeat = table.seats.findIndex(s => s.name === me.game_name);
    missed = {}; doneAt = 0; cpuAt = 0;
    PK.startHand(table);
    push();
  }
  function hostAct(i, m) {
    if (!table || table.toAct !== i) return false;
    const ok = PK.act(table, i, m);
    if (ok) { cpuAt = 0; push(); }
    return ok;
  }
  function seatIsCpu(i) { const s = table.seats[i]; return !!(s.cpu || s.away); }
  function hostTick() {
    if (!table || (mode !== 'solo' && mode !== 'host')) return;
    const now = performance.now();
    if (table.over) return;
    if (mode === 'solo' && mySeat >= 0 && table.seats[mySeat].out) return;
    if (table.street === 'done') {
      if (!doneAt) doneAt = now;
      if (now - doneAt > DONE_MS) { doneAt = 0; PK.startHand(table); push(); }
      return;
    }
    doneAt = 0;
    const i = table.toAct;
    if (i < 0) return;
    if (seatIsCpu(i)) {
      const key = table.hand + ':' + i + ':' + table.street + ':' + table.curBet;
      if (cpuFor !== key) { cpuFor = key; cpuAt = now + 700 + Math.random() * 900; }
      if (now >= cpuAt) { const m = PK.cpuMove(table, i); if (!(m && PK.act(table, i, m))) PK.act(table, i, { a: 'fold' }); cpuFor = ''; push(); }
      return;
    }
    // a person: 30 seconds (online only), then check or fold for them; twice in a row = away (the CPU plays for them)
    if (table.o.actSecs && Date.now() - table.turnStart > table.o.actSecs * 1000) {
      missed[i] = (missed[i] || 0) + 1;
      if (missed[i] >= 2) table.seats[i].away = true;
      const L = PK.legal(table, i);
      PK.act(table, i, { a: L && L.check ? 'check' : 'fold' });
      push();
    }
  }
  function push() {
    if (!table) return;
    lastPush = performance.now();
    setView(PK.view(table, mySeat));
    if (mode === 'host' && net) {
      table.seats.forEach((s, i) => { if (!s.cpu && i !== mySeat && !s.gone) net.send('view', PK.view(table, i), [s.name]); });
    }
    if (mode === 'host' && started) saveHost();
  }
  // ---------- the host's table survives a page reload (a few minutes) ----------
  const HOST_KEY = 'valp_poker_host', RESUME_MS = 5 * 60 * 1000;
  function saveHost() {
    if (table.over) { clearHostSave(); return; }
    try { localStorage.setItem(HOST_KEY, JSON.stringify({ room: myRoomId, size: roomSize, seats: seatNames, table, missed, me: me.game_name, at: Date.now() })); } catch (e) { /* full or private */ }
  }
  function clearHostSave() { try { localStorage.removeItem(HOST_KEY); } catch (e) { /* ignore */ } }
  function loadHostSave() {
    try {
      const d = JSON.parse(localStorage.getItem(HOST_KEY) || 'null');
      if (d && d.me === me.game_name && d.table && !d.table.over && Date.now() - d.at < RESUME_MS && d.room) return d;
    } catch (e) { /* broken */ }
    return null;
  }
  // the box at the top of the menu: resume my own table, or rejoin someone else's table that still has my seat
  function showResumeOffer() {
    const box = $('rejoinBox');
    if (mode !== 'menu') { box.hidden = true; return; }
    const saved = loadHostSave();
    if (saved) {
      $('rejoinText').textContent = tr('pk.resumeNote'); $('rejoinBtn').textContent = '🔁 ' + tr('pk.resume');
      $('rejoinBtn').onclick = () => { const d = loadHostSave(); if (d && mode === 'menu') startOnline('host', d.room, me.game_name, d); };
      box.hidden = false; return;
    }
    const x = lobby && lobbyReady ? lobbyList().find(x => x.room && x.playing && Array.isArray(x.seats) && x.seats.includes(me.game_name)) : null;
    if (x) {
      $('rejoinText').textContent = tr('pk.rejoinNote', { name: x.name }); $('rejoinBtn').textContent = '🔁 ' + tr('pk.rejoin');
      $('rejoinBtn').onclick = () => { if (mode === 'menu') startOnline('guest', x.room, x.name); };
      box.hidden = false; return;
    }
    box.hidden = true;
  }
  setInterval(() => {
    hostTick();
    if (mode === 'host' && table && performance.now() - lastPush > 2500) push();    // a reminder, in case a message was lost
  }, 150);

  // ---------- vs computer ----------
  function startSolo() {
    mode = 'solo';
    const players = [{ name: me.game_name, char: me.character_id, sprite: MY_SPRITE }]
      .concat(CPUS.slice(0, cpuSize - 1).map(c => ({ ...c })));
    show(null); $('topbar').hidden = false;
    newTableFor(players, false);
    VALPTouch.countdown([tr('pk.ready1'), VALPTouch.isTouch ? tr('pk.ready2') : tr('pk.keys')], 2);
    trackLobby();
  }
  $('cpuStart').onclick = startSolo;

  // ---------- the end ----------
  let overShown = false;
  function checkOver() {
    if (!V || overShown || mode === 'menu') return;
    const mine = V.me >= 0 ? V.seats[V.me] : null;
    const iAmOut = mine && mine.out;
    if (!V.over && !(iAmOut && mode === 'solo')) {
      if (iAmOut && !$('result').hidden) return;
      return;
    }
    overShown = true;
    setTimeout(() => showResult(), 1800);
  }
  function showResult() {
    const p = V.me >= 0 ? V.seats[V.me].place : 0;
    $('resultText').textContent = p === 1 ? tr('pk.win1') : p ? tr('pk.place', { p: placeText(p) }) : tr('pk.over');
    const list = V.seats.map(s => s).filter(s => s.place).sort((a, b) => a.place - b.place);
    $('resultList').innerHTML = list.map(s => `<li>${VALP.sprite(s.sp, 40, s.n)}<span>${esc(placeText(s.place))} · ${esc(s.n)}${s.n === me.game_name ? esc(tr('pk.you')) : ''}</span></li>`).join('');
    $('againBtn').hidden = mode !== 'solo';
    $('bar').hidden = true; $('raiseBox').hidden = true;
    show('result');
    if (p === 1) { fx.sparks(W / 2, H / 2, { n: 40, colors: ['#ffd166', '#ffffff', '#ff8a5c'], speed: 260, life: 1 }); VALPTouch.buzz(60); sfx.win(); }
    else if (p) sfx.lose();
    $('helpBox').hidden = true;
    if (mode === 'host') clearHostSave();
    if (mode === 'host' || mode === 'guest') setTimeout(() => leaveRoom(false), 3000);
  }
  function toMenu() {
    if (mode === 'host') clearHostSave();
    if (mode === 'host' || mode === 'guest') leaveRoom(true);
    mode = 'menu'; table = null; V = null; mySeat = -1; overShown = false; VALPTouch.stopCountdown(); setChatOpen(false); bubbles.clear();
    show('menu'); $('topbar').hidden = true; $('bar').hidden = true; $('raiseBox').hidden = true; $('awayBanner').hidden = true;
    clearInterval(hostGoneTimer); hostGoneTimer = null; $('netBanner').hidden = true;
    anims = []; helpKey = ''; resize();
    trackLobby(); renderLobby(); showResumeOffer();
  }
  $('leaveBtn').onclick = () => { if (!V || V.over || confirm(VALPTouch.tx('exitAsk').replace(/\?.*$/, '?'))) toMenu(); };
  $('menuBtn').onclick = toMenu;
  $('againBtn').onclick = () => { overShown = false; startSolo(); };
  VALPTouch.exitButton({
    ask: () => !!(V && !V.over && mode !== 'menu'),
    onExit: () => { if (mode === 'host' || mode === 'guest') leaveRoom(true); }
  });

  // ---------- online: the lobby ----------
  let lobby = null, lobbyReady = false, myRoomId = null, started = false;
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'host' && myRoomId && !started;
    const playing = mode === 'host' && myRoomId && started && table && !table.over;
    lobby.track({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE, room: open || playing ? myRoomId : null,
                  size: roomSize, count: open ? roomPeople().length || 1 : 0, busy: mode !== 'menu',
                  playing: !!playing, seats: playing ? table.seats.filter(s => !s.cpu).map(s => s.name) : null }).catch(() => {});
  }
  const lobbyList = () => Object.values(lobby.presenceState()).map(a => a[a.length - 1]).filter(x => x && x.name && x.name !== me.game_name);
  function renderLobby() {
    if (!lobby) return;
    const list = lobbyList();
    const seen = new Set(), ul = $('lobbyList');
    ul.innerHTML = '';
    let rooms = 0;
    list.sort((a, b) => (b.room ? 1 : 0) - (a.room ? 1 : 0)).forEach(x => {
      if (seen.has(x.name)) return; seen.add(x.name);
      const li = document.createElement('li');
      const mySeatThere = x.playing && Array.isArray(x.seats) && x.seats.includes(me.game_name);
      const note = x.playing ? tr('pk.inGame') : x.room ? tr('pk.seatsNote', { n: Math.max(1, x.count || 1), size: x.size || 4 }) : tr(x.busy ? 'pk.playing' : 'pk.looking');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.room ? tr('pk.tableOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(note)}</i></span>`;
      if (mySeatThere) {
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('pk.rejoin');
        b.disabled = mode !== 'menu';
        b.onclick = () => startOnline('guest', x.room, x.name);
        li.appendChild(b);
      } else if (x.room && !x.playing) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('pk.join');
        b.disabled = mode !== 'menu' || (x.count || 1) >= (x.size || 4);
        b.onclick = () => startOnline('guest', x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = tr(rooms ? 'pk.openRooms' : (seen.size ? 'pk.noRooms' : 'pk.nobody'));
    showResumeOffer();
  }
  function setupLobby() {
    lobby = sb.channel('poker-lobby', { config: { presence: { key: me.game_name } } });
    lobby.on('presence', { event: 'sync' }, renderLobby)
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('pk.offline');
      });
  }
  const newRoomId = () => Math.random().toString(36).slice(2, 10);
  $('createRoom').onclick = () => { if (mode === 'menu') startOnline('host', newRoomId(), me.game_name); };
  $('waitCancel').onclick = toMenu;

  // ---------- online: a table ----------
  let room = null, net = null, hostName = null, joinedAt = 0, sawHost = false, connectTimer = null, startTimer = null, seatNames = [];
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
    if (started) {
      if (mode === 'host' && table) {
        // a player whose connection dropped (or who reloaded the page) is back: give them their seat again
        let back = false;
        for (const x of people) {
          const i = table.seats.findIndex(s => s.name === x.name && !s.cpu);
          if (i >= 0 && i !== mySeat && table.seats[i].gone) { table.seats[i].gone = false; table.seats[i].away = false; missed[i] = 0; back = true; }
        }
        if (back) push();
      } else if (mode === 'guest' && hostGoneTimer && people.some(x => x.name === hostName)) {
        clearInterval(hostGoneTimer); hostGoneTimer = null; $('netBanner').hidden = true;
        if (net) net.ready();
      }
      return;
    }
    $('waitList').innerHTML = people.slice(0, roomSize).map(x =>
      `<li>${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.name)}${x.name === me.game_name ? esc(tr('pk.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(tr('pk.host')) : ''}</i></span></li>`).join('')
      + Array.from({ length: Math.max(0, roomSize - people.length) }, (_, k) => `<li><span>🤖 ${esc(CPUS[k % CPUS.length].name)}</span></li>`).join('');
    if (mode === 'host') { trackLobby(); if (people.length >= roomSize) hostBegin(); }
    else if (mode === 'guest') {
      if (sawHost && !people.some(x => x.name === hostName)) backToMenu(tr('pk.closed'));
      else if (sawHost) $('waitText').textContent = tr('pk.inRoom', { name: hostName });
    }
  }
  function backToMenu(msg) {
    toMenu();
    if (msg) $('lobbyHint').textContent = msg;
  }
  function startOnline(role, roomId, host, resume) {
    mode = role; started = false; sawHost = false; overShown = false; V = null; table = null; $('rejoinBox').hidden = true;
    hostName = host; myRoomId = role === 'host' ? roomId : null;
    joinedAt = Date.now();
    $('waitStart').hidden = role !== 'host'; $('hostOpts').hidden = role !== 'host';
    $('waitList').innerHTML = '';
    $('waitText').textContent = role === 'host' ? tr('pk.open') : tr('pk.joining', { name: host });
    show('wait');
    room = sb.channel('poker-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    net = VALPNet.attach(r, { me: me.game_name, host: hostName });
    net.on('view', v => {
      if (r !== room || mode !== 'guest' || !v || !Array.isArray(v.seats)) return;
      if (!started) beginGuest();
      setView(v);
    });
    net.on('act', (m, from) => {
      if (r !== room || mode !== 'host' || !table || !m) return;
      const i = table.seats.findIndex(s => s.name === from && !s.cpu);
      if (i < 0 || m.h !== table.hand) return;
      if (hostAct(i, { a: String(m.a), to: m.to })) { missed[i] = 0; table.seats[i].away = false; push(); }
      else push();
    });
    net.on('back', (m, from) => {
      if (r !== room || mode !== 'host' || !table) return;
      const i = table.seats.findIndex(s => s.name === from && !s.cpu);
      if (i >= 0 && !table.seats[i].gone) { table.seats[i].away = false; missed[i] = 0; push(); }
    });
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('presence', { event: 'leave' }, ({ key }) => {
        if (r !== room || !started) return;
        if (!Object.keys(r.presenceState()).includes(key)) playerLeft(key);
      })
      .on('broadcast', { event: 'start' }, ({ payload }) => {
        if (r !== room || mode !== 'guest' || started || !payload || !Array.isArray(payload.seats)) return;
        if (!payload.seats.includes(me.game_name)) backToMenu(tr('pk.full'));
      })
      .on('broadcast', { event: 'chat' }, ({ payload }) => { if (r === room && started) gotChat(payload); })
      .on('broadcast', { event: 'bye' }, ({ payload }) => { if (r === room && started) playerLeft(payload && payload.n, true); })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE, t: joinedAt }); net.ready(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('pk.cantConnect'));
      });
    if (resume) {           // my own table again, after a page reload: same room, same seats, same cards
      started = true; table = resume.table; roomSize = resume.size || table.seats.length; seatNames = resume.seats || table.seats.map(s => s.name);
      missed = resume.missed || {}; mySeat = table.seats.findIndex(s => s.name === me.game_name); doneAt = 0; cpuAt = 0;
      show(null); $('topbar').hidden = false;
      push();
    }
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (!started && mode === 'guest' && !sawHost) backToMenu(tr('pk.cantJoin')); }, 12000);
  }
  function hostBegin() {
    if (started || mode !== 'host' || !room) return;
    started = true; clearTimeout(connectTimer);
    const people = roomPeople().slice(0, roomSize);
    if (!people.some(p => p.name === me.game_name)) people.unshift({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE });
    const players = people.map(p => ({ name: p.name, char: p.char || null, sprite: p.sprite || spriteOf(null, p.char) }));
    let k = 0;
    while (players.length < roomSize) players.push({ ...CPUS[k++] });
    seatNames = players.map(p => p.name);
    show(null); $('topbar').hidden = false;
    newTableFor(players, true);
    trackLobby();
    const tell = () => { if (room && mode === 'host') room.send({ type: 'broadcast', event: 'start', payload: { seats: seatNames } }).catch(() => {}); };
    tell();
    let n = 0;
    clearInterval(startTimer);
    startTimer = setInterval(() => { if (++n > 6 || !room) clearInterval(startTimer); else tell(); }, 800);
  }
  $('waitStart').onclick = hostBegin;
  function beginGuest() {
    chatReset();
    started = true; clearTimeout(connectTimer); anims = [];
    show(null); $('topbar').hidden = false;
    trackLobby();
  }
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer);
    if (!room) return;
    const r = room; room = null;
    if (net) { net.close(); net = null; }
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { n: me.game_name } }).catch(() => {});
    setTimeout(() => sb.removeChannel(r), 300);
  }
  // someone left: the host's computer plays their seat; if the host leaves, the table ends
  const HOST_WAIT_S = 45;
  let hostGoneTimer = null;
  function hostGone() {
    clearInterval(hostGoneTimer); hostGoneTimer = null; $('netBanner').hidden = true;
    leaveRoom(false); $('resultText').textContent = tr('pk.hostLeft'); $('resultList').innerHTML = ''; $('againBtn').hidden = true;
    $('bar').hidden = true; $('helpBox').hidden = true; show('result');
  }
  function playerLeft(name, sure) {
    if (!name) return;
    if (mode === 'guest') {
      if (name !== hostName || (V && V.over)) return;
      if (sure) { hostGone(); return; }
      // the host's connection dropped: wait a little, they may come back (reload, phone woke up)
      if (hostGoneTimer) return;
      let left = HOST_WAIT_S;
      const tick = () => {
        if (left <= 0) { hostGone(); return; }
        $('netBanner').textContent = tr('pk.hostAway', { s: left }); $('netBanner').hidden = false; left--;
      };
      tick(); hostGoneTimer = setInterval(tick, 1000);
      return;
    }
    if (mode !== 'host' || !table) return;
    const i = table.seats.findIndex(s => s.name === name && !s.cpu);
    if (i < 0 || i === mySeat) return;
    table.seats[i].away = true; table.seats[i].gone = true;
    push();
  }
  // ⚡ / 🌐 : how each player is connected
  function drawNetLabel() {
    if (!net || !started) return;
    const names = mode === 'host' && table ? table.seats.filter((s, i) => !s.cpu && i !== mySeat && !s.gone).map(s => s.name) : mode === 'guest' ? [hostName] : [];
    ctx.font = '9px Galmuri11, monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
    names.forEach((n, k) => {
      const d = net.isDirect(n);
      ctx.fillStyle = d ? '#8fe3a0' : '#ffd166';
      ctx.fillText(tr(d ? 'pk.direct' : 'pk.server') + ' · ' + n, W - 40, 4 + k * 11);
    });
  }

  // ---------- main loop ----------
  let lastT = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
    fx.update(dt);
    render(now);
    turnWatch(now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  VALPLang.onChange(() => { if (mode === 'menu') renderLobby(); updateBar(); helpKey = ''; updateHelp(); showResumeOffer(); });
  if (!TEST || params.get('online')) setupLobby(); else $('lobbyHint').textContent = '';
  if (TEST) window.__pokerDbg = () => ({ mode, V, table, mySeat });
  if (params.get('autostart')) { cpuSize = +params.get('autostart') || 4; startSolo(); }
  // a host who just reloaded the page goes straight back to their table; later, the menu offers it
  else {
    const saved = loadHostSave();
    if (saved && Date.now() - saved.at < 60 * 1000 && (!TEST || params.get('online'))) startOnline('host', saved.room, me.game_name, saved);
    else showResumeOffer();
  }
})();
