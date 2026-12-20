// VALP Town - Card Clash (🎴 turn-based card battle with VALP resident cards). Rules + computer player: js/cards_engine.js.
// vs the computer (3 levels, each with its own deck) or online 1 vs 1 with a member.
// Cards are collected by playing and kept on this device:
//   valp_cards_have  {id: copies}   valp_cards_deck [10 ids]   valp_cards_pts (loss points, 3 = 1 card)
//   valp_cards_stats {w,l,ow,ol}   valp_cards_day (date of today's first-win bonus)   valp_best_cards "12/23" (arcade card)
//
// Online: lobby presence channel 'cards-lobby' lists open tables; a table is channel 'cards-room-<id>'. Each player puts
// their deck in their room presence. The host sends 'start' (game no, seed, names, decks); both run the same rules.
// Each 'move' message carries the WHOLE list of actions so far (small numbers), so a lost message can't split the games.
// About 1 message per action (~20 per game per player): light on the realtime quota.
VALPLang.add({
  en: {
    'cc.title': '🎴 VALP Card Clash', 'cc.intro': 'Put resident cards in 3 lanes. Press <b>Go!</b> and they hit straight ahead. Take the other side\'s 12 hearts to win!',
    'cc.vsCpu': 'vs Computer', 'cc.easy': 'Easy', 'cc.normal': 'Normal', 'cc.hard': 'Hard',
    'cc.myCards': 'My cards', 'cc.deckBtn': '🗂️ Cards & deck', 'cc.online': 'Online with members', 'cc.createRoom': '➕ Make a table (room)',
    'cc.connecting': 'Connecting...', 'cc.offline': 'Online play is not available right now.', 'cc.howBtn': '❓ How', 'cc.arcade': '🕹️ Arcade',
    'cc.back': 'Back to town', 'cc.feedback': '💬 Feedback', 'cc.waiting': 'Waiting...', 'cc.cancel': 'Cancel', 'cc.again': 'Play again',
    'cc.look': 'See the table', 'cc.menu': 'Menu', 'cc.leave': 'Leave', 'cc.close': 'Close', 'cc.go': 'Go! ⚔️', 'cc.done': 'Done', 'cc.auto': '✨ Best 10',
    'cc.deckTitle': '🗂️ Cards & deck', 'cc.deckHint': 'Tap a card to put it in or take it out of your deck. A deck has 10 different cards.',
    'cc.deckCount': 'Deck: {n}/10', 'cc.deckNeed': 'Pick {n} more card(s). (If you leave it, the best cards fill the gaps.)',
    'cc.col': 'Collected {n}/{all} cards · {p}/3 points to the next card', 'cc.rec': 'vs computer: {w} wins · {l} losses · online: {ow} wins · {ol} losses',
    'cc.locked': '❓ Not found yet. Win games to get new cards!',
    'cc.howTitle': '❓ How to play',
    'cc.howList': '<li>Each turn you get sun ☀️ (2, then 3, 4, up to 5). A card costs the sun on its corner.</li><li>Tap a card in your hand, then tap one of your 3 lanes. Playing on your own card sends the old one home.</li><li>Press <b>Go! ⚔️</b>: each of your cards hits straight ahead: the card in front of it, or the other side\'s ❤️ hearts if that lane is empty.</li><li>New cards are sleepy 💤 and hit from your next turn (⚡ Quick cards hit right away).</li><li>Bring the other side from 12 ❤️ to 0 to win. Every turn you draw 1 card.</li><li>Win games to get new cards. A loss gives 1 point; 3 points = 1 card. First win each day = a bonus card!</li><li>Little tags show what <b>Go!</b> will do: <b>❤️-2</b> = this card will hit hearts, red <b>⚠️</b> = a card will hit YOUR hearts in this lane next turn. Block it!</li>',
    'cc.skillsTitle': 'Skills',
    'sk.quick': '⚡ Quick: hits on the turn you play it', 'sk.fly': '🪽 Fly: flies over cards, always hits hearts',
    'sk.heal': '💚 Picnic: +2 hearts when played', 'sk.gift': '🎁 Gift: draw 1 card when played', 'sk.shield': '🛡️ Shield: takes 1 less damage',
    'sk.thorns': '🌵 Thorns: hurts a card that hits it (1)', 'sk.cheer': '📣 Cheer: cards next to it hit +1', 'sk.splash': '💥 Splash: also hits the cards beside the target (1)',
    'sk.none': 'No skill: just strong stats',
    'cc.cardLine': '{name}: ☀️{cost} ⚔️{atk} ❤️{hp} · {skill}',
    'cc.yourTurn': 'Your turn! Play cards, then Go!', 'cc.theirTurn': "{name}'s turn...", 'cc.pickLane': 'Now tap one of your lanes', 'cc.noSun': 'Not enough sun ☀️',
    'cc.youWin': '🎉 You win!', 'cc.youLose': '😢 You lost...', 'cc.draw': '🤝 Draw!', 'cc.left': '{name} left the game. You win!', 'cc.hostLeft': '{name} left the table.',
    'cc.cpu': 'CPU ({lv})', 'cc.newCard': 'You got a card!', 'cc.newCards': 'You got {n} cards!', 'cc.bonus': '🌞 First win today: bonus card!',
    'cc.point': '+1 point ({p}/3). 3 points = 1 new card.', 'cc.new': 'NEW', 'cc.dup': 'You already had it (×{n}). 3 copies = ✨ shiny!',
    'cc.openRooms': 'Open tables:', 'cc.noRooms': 'No open tables yet. Make one!', 'cc.nobody': 'Nobody else is here right now. Make a table and wait, or play the computer.',
    'cc.roomOf': "{name}'s table", 'cc.playing': 'playing', 'cc.looking': 'looking around', 'cc.join': 'Join', 'cc.full': 'That table is full.',
    'cc.open': 'Your table is open! Waiting for a member to join...', 'cc.joining': "Joining {name}'s table...", 'cc.cantJoin': 'Could not join. The table may be closed.',
    'cc.cantConnect': 'Could not connect. Try again.', 'cc.closed': 'The table was closed.', 'cc.you': ' (you)', 'cc.host': '👑 host',
    'cc.waitAgain': 'Waiting for {name} to press Play again...', 'cc.wantsAgain': '{name} wants to play again!', 'cc.youFirst': 'You go first!', 'cc.theyFirst': '{name} goes first',
    'cc.empty': 'No cards left in the deck', 'cc.turnBanner': 'Your turn!', 'cc.foeBanner': "{name}'s turn"
  },
  ko: {
    'cc.title': '🎴 VALP 카드 대결', 'cc.intro': '주민 카드를 3줄에 놓아요. <b>가자!</b>를 누르면 카드가 앞으로 공격해요. 상대 하트 12개를 먼저 없애면 이겨요!',
    'cc.vsCpu': '컴퓨터와 대결', 'cc.easy': '쉬움', 'cc.normal': '보통', 'cc.hard': '어려움',
    'cc.myCards': '내 카드', 'cc.deckBtn': '🗂️ 카드 & 덱', 'cc.online': '멤버와 온라인 대결', 'cc.createRoom': '➕ 테이블(방) 만들기',
    'cc.connecting': '연결 중...', 'cc.offline': '지금은 온라인 대결을 할 수 없어요.', 'cc.howBtn': '❓ 방법', 'cc.arcade': '🕹️ 오락실',
    'cc.back': '마을로 돌아가기', 'cc.feedback': '💬 의견', 'cc.waiting': '기다리는 중...', 'cc.cancel': '취소', 'cc.again': '한 판 더',
    'cc.look': '판 보기', 'cc.menu': '메뉴', 'cc.leave': '나가기', 'cc.close': '닫기', 'cc.go': '가자! ⚔️', 'cc.done': '완료', 'cc.auto': '✨ 최강 10장',
    'cc.deckTitle': '🗂️ 카드 & 덱', 'cc.deckHint': '카드를 누르면 덱에 넣거나 뺄 수 있어요. 덱은 서로 다른 카드 10장이에요.',
    'cc.deckCount': '덱: {n}/10', 'cc.deckNeed': '{n}장 더 골라요. (그냥 두면 좋은 카드로 자동으로 채워요.)',
    'cc.col': '모은 카드 {n}/{all}장 · 다음 카드까지 {p}/3점', 'cc.rec': '컴퓨터: {w}승 · {l}패 · 온라인: {ow}승 · {ol}패',
    'cc.locked': '❓ 아직 못 찾은 카드예요. 이기면 새 카드를 받아요!',
    'cc.howTitle': '❓ 하는 방법',
    'cc.howList': '<li>내 차례마다 햇님 ☀️을 받아요 (2개, 3개, 4개... 최대 5개). 카드 모서리 숫자만큼 햇님을 써요.</li><li>손에 든 카드를 누르고, 내 3줄 중 한 칸을 눌러요. 내 카드 위에 놓으면 원래 카드는 집으로 가요.</li><li><b>가자! ⚔️</b>를 누르면 내 카드가 모두 앞으로 공격해요. 앞에 카드가 있으면 그 카드를, 비어 있으면 상대 ❤️ 하트를 때려요.</li><li>새로 놓은 카드는 졸려서 💤 다음 차례부터 공격해요 (⚡ 재빠름 카드는 바로 공격!).</li><li>상대 하트 12개를 0으로 만들면 승리! 차례마다 카드 1장을 뽑아요.</li><li>이기면 새 카드를 받아요. 지면 1점, 3점 = 카드 1장. 하루 첫 승리는 보너스 카드!</li><li>작은 표시가 <b>Go!</b> 결과를 알려줘요: <b>❤️-2</b> = 이 카드가 하트를 때려요, 빨간 <b>⚠️</b> = 다음 차례에 이 줄로 내 하트가 맞아요. 카드로 막아요!</li>',
    'cc.skillsTitle': '특기',
    'sk.quick': '⚡ 재빠름: 놓자마자 공격', 'sk.fly': '🪽 날기: 카드를 넘어 항상 하트를 공격',
    'sk.heal': '💚 소풍: 놓을 때 하트 +2', 'sk.gift': '🎁 선물: 놓을 때 카드 1장 뽑기', 'sk.shield': '🛡️ 방패: 받는 피해 1 줄이기',
    'sk.thorns': '🌵 가시: 나를 때린 카드도 1 피해', 'sk.cheer': '📣 응원: 옆 카드 공격 +1', 'sk.splash': '💥 튀기기: 맞은 카드 양옆 카드도 1 피해',
    'sk.none': '특기 없음: 대신 능력치가 좋아요',
    'cc.cardLine': '{name}: ☀️{cost} ⚔️{atk} ❤️{hp} · {skill}',
    'cc.yourTurn': '내 차례! 카드를 놓고 가자!', 'cc.theirTurn': '{name}의 차례...', 'cc.pickLane': '이제 내 줄 한 칸을 눌러요', 'cc.noSun': '햇님 ☀️이 모자라요',
    'cc.youWin': '🎉 이겼어요!', 'cc.youLose': '😢 졌어요...', 'cc.draw': '🤝 비겼어요!', 'cc.left': '{name}님이 나갔어요. 승리!', 'cc.hostLeft': '{name}님이 테이블을 떠났어요.',
    'cc.cpu': '컴퓨터 ({lv})', 'cc.newCard': '카드를 받았어요!', 'cc.newCards': '카드 {n}장을 받았어요!', 'cc.bonus': '🌞 오늘 첫 승리: 보너스 카드!',
    'cc.point': '+1점 ({p}/3). 3점이면 새 카드 1장.', 'cc.new': 'NEW', 'cc.dup': '이미 있는 카드예요 (×{n}). 3장 모으면 ✨ 반짝이!',
    'cc.openRooms': '열린 테이블:', 'cc.noRooms': '아직 열린 테이블이 없어요. 하나 만들어 보세요!', 'cc.nobody': '지금은 아무도 없어요. 테이블을 만들고 기다리거나 컴퓨터와 해 보세요.',
    'cc.roomOf': '{name}의 테이블', 'cc.playing': '게임 중', 'cc.looking': '둘러보는 중', 'cc.join': '들어가기', 'cc.full': '그 테이블은 꽉 찼어요.',
    'cc.open': '테이블이 열렸어요! 멤버가 들어오기를 기다리는 중...', 'cc.joining': '{name}의 테이블에 들어가는 중...', 'cc.cantJoin': '들어갈 수 없어요. 테이블이 닫혔을 수 있어요.',
    'cc.cantConnect': '연결하지 못했어요. 다시 해 보세요.', 'cc.closed': '테이블이 닫혔어요.', 'cc.you': ' (나)', 'cc.host': '👑 방장',
    'cc.waitAgain': '{name}님이 한 판 더를 누르기를 기다리는 중...', 'cc.wantsAgain': '{name}님이 한 판 더 하고 싶어해요!', 'cc.youFirst': '내가 먼저!', 'cc.theyFirst': '{name}님이 먼저',
    'cc.empty': '덱에 카드가 없어요', 'cc.turnBanner': '내 차례!', 'cc.foeBanner': '{name}의 차례'
  }
});
VALPLang.add({ vi: {
  'cc.title': '🎴 VALP Đấu Thẻ', 'cc.intro': 'Đặt thẻ cư dân vào 3 làn. Bấm <b>Đánh!</b> là thẻ tấn công thẳng phía trước. Lấy hết 12 tim của đối thủ để thắng!',
  'cc.vsCpu': 'Đấu với máy', 'cc.easy': 'Dễ', 'cc.normal': 'Vừa', 'cc.hard': 'Khó',
  'cc.myCards': 'Thẻ của tôi', 'cc.deckBtn': '🗂️ Thẻ & bộ bài', 'cc.online': 'Chơi online với thành viên', 'cc.createRoom': '➕ Tạo bàn (phòng)',
  'cc.connecting': 'Đang kết nối...', 'cc.offline': 'Hiện không chơi online được.', 'cc.howBtn': '❓ Cách chơi', 'cc.arcade': '🕹️ Khu trò chơi',
  'cc.back': 'Về thị trấn', 'cc.feedback': '💬 Góp ý', 'cc.waiting': 'Đang chờ...', 'cc.cancel': 'Hủy', 'cc.again': 'Chơi lại',
  'cc.look': 'Xem bàn', 'cc.menu': 'Menu', 'cc.leave': 'Rời đi', 'cc.close': 'Đóng', 'cc.go': 'Đánh! ⚔️', 'cc.done': 'Xong', 'cc.auto': '✨ 10 thẻ mạnh nhất',
  'cc.deckTitle': '🗂️ Thẻ & bộ bài', 'cc.deckHint': 'Chạm vào thẻ để thêm hoặc bỏ khỏi bộ bài. Bộ bài có 10 thẻ khác nhau.',
  'cc.deckCount': 'Bộ bài: {n}/10', 'cc.deckNeed': 'Chọn thêm {n} thẻ. (Nếu để trống, thẻ tốt nhất sẽ tự điền vào.)',
  'cc.col': 'Đã có {n}/{all} thẻ · {p}/3 điểm tới thẻ tiếp theo', 'cc.rec': 'Với máy: {w} thắng · {l} thua · online: {ow} thắng · {ol} thua',
  'cc.locked': '❓ Chưa tìm thấy. Thắng để nhận thẻ mới!',
  'cc.howTitle': '❓ Cách chơi',
  'cc.howList': '<li>Mỗi lượt bạn nhận mặt trời ☀️ (2, rồi 3, 4, tối đa 5). Mỗi thẻ tốn số mặt trời ở góc thẻ.</li><li>Chạm một thẻ trên tay, rồi chạm một trong 3 làn của bạn. Đặt lên thẻ của mình thì thẻ cũ về nhà.</li><li>Bấm <b>Đánh! ⚔️</b>: mỗi thẻ của bạn đánh thẳng phía trước: vào thẻ đối diện, hoặc vào ❤️ tim đối thủ nếu làn đó trống.</li><li>Thẻ mới còn buồn ngủ 💤, lượt sau mới đánh (thẻ ⚡ Nhanh đánh ngay).</li><li>Đưa đối thủ từ 12 ❤️ về 0 là thắng. Mỗi lượt bạn rút 1 thẻ.</li><li>Thắng để nhận thẻ mới. Thua được 1 điểm; 3 điểm = 1 thẻ. Trận thắng đầu tiên mỗi ngày = thẻ thưởng!</li>',
  'cc.skillsTitle': 'Kỹ năng',
  'sk.quick': '⚡ Nhanh: đánh ngay lượt được đặt', 'sk.fly': '🪽 Bay: bay qua thẻ, luôn đánh vào tim',
  'sk.heal': '💚 Dã ngoại: +2 tim khi đặt', 'sk.gift': '🎁 Quà: rút 1 thẻ khi đặt', 'sk.shield': '🛡️ Khiên: bị trừ ít hơn 1',
  'sk.thorns': '🌵 Gai: làm đau thẻ đánh nó (1)', 'sk.cheer': '📣 Cổ vũ: thẻ bên cạnh đánh +1', 'sk.splash': '💥 Văng: đánh cả thẻ hai bên mục tiêu (1)',
  'sk.none': 'Không kỹ năng: chỉ số mạnh',
  'cc.cardLine': '{name}: ☀️{cost} ⚔️{atk} ❤️{hp} · {skill}',
  'cc.yourTurn': 'Lượt bạn! Đặt thẻ rồi Đánh!', 'cc.theirTurn': 'Lượt của {name}...', 'cc.pickLane': 'Giờ chạm một làn của bạn', 'cc.noSun': 'Không đủ mặt trời ☀️',
  'cc.youWin': '🎉 Bạn thắng!', 'cc.youLose': '😢 Bạn thua rồi...', 'cc.draw': '🤝 Hòa!', 'cc.left': '{name} đã rời trận. Bạn thắng!', 'cc.hostLeft': '{name} đã rời bàn.',
  'cc.cpu': 'Máy ({lv})', 'cc.newCard': 'Bạn nhận được thẻ!', 'cc.newCards': 'Bạn nhận được {n} thẻ!', 'cc.bonus': '🌞 Thắng đầu tiên hôm nay: thẻ thưởng!',
  'cc.point': '+1 điểm ({p}/3). 3 điểm = 1 thẻ mới.', 'cc.new': 'MỚI', 'cc.dup': 'Bạn đã có thẻ này (×{n}). 3 bản = ✨ lấp lánh!',
  'cc.openRooms': 'Bàn đang mở:', 'cc.noRooms': 'Chưa có bàn nào. Tạo một bàn đi!', 'cc.nobody': 'Hiện không có ai. Tạo bàn rồi chờ, hoặc đấu với máy.',
  'cc.roomOf': 'Bàn của {name}', 'cc.playing': 'đang chơi', 'cc.looking': 'đang xem', 'cc.join': 'Vào', 'cc.full': 'Bàn đó đã đầy.',
  'cc.open': 'Bàn của bạn đã mở! Đang chờ thành viên vào...', 'cc.joining': 'Đang vào bàn của {name}...', 'cc.cantJoin': 'Không vào được. Có thể bàn đã đóng.',
  'cc.cantConnect': 'Không kết nối được. Thử lại nhé.', 'cc.closed': 'Bàn đã đóng.', 'cc.you': ' (bạn)', 'cc.host': '👑 chủ phòng',
  'cc.waitAgain': 'Đang chờ {name} bấm Chơi lại...', 'cc.wantsAgain': '{name} muốn chơi lại!', 'cc.youFirst': 'Bạn đi trước!', 'cc.theyFirst': '{name} đi trước',
  'cc.empty': 'Bộ bài hết thẻ', 'cc.turnBanner': 'Lượt bạn!', 'cc.foeBanner': 'Lượt của {name}'
} });

(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const $ = id => document.getElementById(id);
  const { sb, esc } = VALP;
  const E = VALPCards;
  const params = new URLSearchParams(location.search);
  const TEST = params.get('test') && !/github\.io$/i.test(location.hostname);   // ?test=1: local test page only
  const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };
  const lsJson = (k, d) => { try { const v = JSON.parse(ls.get(k)); return v == null ? d : v; } catch (e) { return d; } };

  // who am I: a member, this tab's guest, or a random card player; everyone can play
  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (TEST && params.get('name')) me = { game_name: params.get('name'), character_id: 'guest_girl', sprite_url: null };
  if (!me) {
    let n = ls.get('valp_cards_name');
    if (!n) { n = 'Card' + String(Math.floor(1000 + Math.random() * 9000)); ls.set('valp_cards_name', n); }
    me = { game_name: n, character_id: 'guest_boy', sprite_url: null };
  }
  const spriteOf = (url, charId) => url || (charId ? `images/character/${charId}_pixel.png` : 'images/character/guest_boy_pixel.png');
  const MY_SPRITE = spriteOf(me.sprite_url, me.character_id);

  // ---------- my collection (this device) ----------
  const ALL = E.CARDS.length;
  let have = lsJson('valp_cards_have', null);
  if (!have || typeof have !== 'object') { have = {}; E.STARTER.forEach(id => { have[id] = 1; }); }
  Object.keys(have).forEach(id => { if (!E.BY_ID[id]) delete have[id]; });
  E.STARTER.forEach(id => { if (!have[id]) have[id] = 1; });
  let deck = lsJson('valp_cards_deck', null);
  let stats = Object.assign({ w: 0, l: 0, ow: 0, ol: 0 }, lsJson('valp_cards_stats', {}));
  let points = Math.max(0, parseInt(ls.get('valp_cards_pts'), 10) || 0);
  const owned = () => E.CARDS.filter(c => have[c.id]).map(c => c.id);
  const power = id => { const c = E.BY_ID[id]; return c.stars * 10 + c.atk + c.hp * 0.6 + c.cost * 0.1; };
  function bestDeck(start) {
    const d = (start || []).filter(id => have[id]);
    owned().sort((a, b) => power(b) - power(a)).forEach(id => { if (d.length < E.DECK && !d.includes(id)) d.push(id); });
    return d.slice(0, E.DECK);
  }
  if (!Array.isArray(deck) || !E.validDeck(deck) || !deck.every(id => have[id])) deck = bestDeck(Array.isArray(deck) ? deck : E.STARTER);
  function save() {
    ls.set('valp_cards_have', JSON.stringify(have));
    ls.set('valp_cards_deck', JSON.stringify(deck));
    ls.set('valp_cards_stats', JSON.stringify(stats));
    ls.set('valp_cards_pts', String(points));
    ls.set('valp_best_cards', `${owned().length}/${ALL}`);
  }
  save();
  const playDeck = () => (E.validDeck(deck) && deck.every(id => have[id])) ? deck.slice() : (deck = bestDeck(deck), save(), deck.slice());

  // a new card from a pack: usually one you do not have yet; rarer cards come less often
  function openPack() {
    const missing = E.CARDS.filter(c => !have[c.id]);
    const pool = missing.length && Math.random() < 0.7 ? missing : E.CARDS;
    const wt = c => [0, 6, 3, 1.2][c.stars];
    let r = Math.random() * pool.reduce((s, c) => s + wt(c), 0), got = pool[0];
    for (const c of pool) { r -= wt(c); if (r <= 0) { got = c; break; } }
    const isNew = !have[got.id];
    have[got.id] = (have[got.id] || 0) + 1;
    return { id: got.id, isNew };
  }

  // ---------- sounds (made in code) ----------
  let soundOn = ls.get('valp_cards_sound') !== 'off';
  let actx = null;
  function beep(freq, dur, type = 'sine', vol = 0.15, slide = 0, delay = 0) {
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
  const sPlace = () => { beep(330, 0.08, 'triangle', 0.16, 200); beep(660, 0.06, 'sine', 0.08, 0, 0.05); };
  const sHit = () => { beep(160, 0.12, 'square', 0.1, -90); beep(90, 0.1, 'triangle', 0.14, -30); };
  const sHeart = () => beep(220, 0.22, 'sawtooth', 0.09, -120);
  const sHeal = () => [660, 880].forEach((f, i) => beep(f, 0.12, 'sine', 0.1, 0, i * 0.08));
  const sKo = () => beep(500, 0.3, 'triangle', 0.12, -380);
  const sTurn = () => beep(880, 0.08, 'sine', 0.08);
  const sWin = () => [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.18, 'square', 0.07, 0, i * 0.11));
  const sLose = () => [392, 330, 262].forEach((f, i) => beep(f, 0.22, 'triangle', 0.12, 0, i * 0.15));
  const sCard = () => [784, 988, 1319].forEach((f, i) => beep(f, 0.14, 'sine', 0.09, 0, i * 0.09));
  function setSoundBtn() { $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; }
  $('soundBtn').onclick = () => { soundOn = !soundOn; ls.set('valp_cards_sound', soundOn ? 'on' : 'off'); setSoundBtn(); };
  setSoundBtn();
  const buzz = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* ignore */ } };

  // ---------- card pictures ----------
  const picOf = id => /^imposter_/.test(id) ? `images/character/${id}_walk.png` : `images/character/${id}_pixel.png`;
  E.CARDS.forEach(c => { const i = new Image(); i.src = picOf(c.id); });
  const cname = id => VALPLang.pick({ en: E.BY_ID[id].en, ko: E.BY_ID[id].ko });
  const skillText = s => tr(s ? 'sk.' + s : 'sk.none');
  const cardLine = (id, u) => { const c = E.BY_ID[id]; return tr('cc.cardLine', { name: cname(id), cost: c.cost, atk: c.atk, hp: u ? `${Math.max(0, u.hp)}/${u.max}` : c.hp, skill: skillText(c.skill) }); };
  // a card element. opt: { unit, cost, foe, lock, count, isNew }
  function cardEl(id, opt = {}) {
    const c = E.BY_ID[id], u = opt.unit, el = document.createElement('div');
    el.className = `card r${c.stars}` + (opt.lock ? ' lock' : '') + ((opt.count || 0) >= 3 ? ' shiny' : '');
    el.dataset.id = id;
    const hp = u ? Math.max(0, u.hp) : c.hp;
    el.innerHTML = `<div class="pic${/^imposter_/.test(id) ? ' sheet' : ''}" style="background-image:url('${picOf(id)}')"></div>` +
      (opt.lock ? '' : `<div class="nm">${esc(cname(id))}</div>`) +
      (opt.cost !== false && !u ? `<div class="cost">☀️${c.cost}</div>` : '') +
      (c.skill ? `<div class="sk">${E.SKILL_ICON[c.skill]}</div>` : '') +
      (opt.lock || opt.count != null ? `<div class="stars">${'★'.repeat(c.stars)}</div>` : '') +
      (opt.lock ? '' : `<div class="st"><span class="atk">⚔️${c.atk}</span><span class="hp${u && u.hp < u.max ? ' hurt' : ''}">❤️${hp}</span></div>`) +
      (u && u.sleepy ? '<div class="zz">💤</div>' : '') +
      (opt.count > 1 ? `<div class="cnt">×${opt.count}</div>` : '') +
      (opt.isNew ? `<div class="new">${esc(tr('cc.new'))}</div>` : '');
    return el;
  }

  // ---------- screens ----------
  const OVERLAYS = ['menu', 'wait', 'result', 'deckView'];
  const show = id => OVERLAYS.forEach(x => { $(x).hidden = x !== id; });
  let mode = 'menu';              // menu | cpu | online | online-over
  let level = 'normal';
  let g = null, myIdx = 0;        // the game and which player I am (0 goes first)
  let names = ['', ''], sprites = ['', ''];
  let selected = -1;              // hand card picked
  let busy = false;               // animations running
  let chain = Promise.resolve();  // actions play one after another
  let lookMode = false, gameToken = 0;

  $('helpBtn').onclick = () => { $('help').hidden = false; };
  $('helpClose').onclick = () => { $('help').hidden = true; };
  function fillHelp() { $('skillList').innerHTML = E.SKILLS.map(s => `<div>${esc(tr('sk.' + s))}</div>`).join(''); }

  function renderMenu() {
    const n = owned().length;
    $('colBar').style.width = (n / ALL * 100).toFixed(1) + '%';
    $('colText').textContent = tr('cc.col', { n, all: ALL, p: points });
    $('recText').textContent = tr('cc.rec', stats);
    const eb = document.querySelector('[data-ai="easy"]');
    if (eb) eb.classList.toggle('first', stats.w + stats.l === 0);
    const fan = $('fan'); fan.innerHTML = '';
    deck.slice().sort((a, b) => power(b) - power(a)).slice(0, 3).forEach((id, i) => { const el = cardEl(id, { cost: false }); el.style.setProperty('--r', `${(i - 1) * 9}deg`); fan.appendChild(el); });
  }

  // ---------- table layout: card size from the screen ----------
  function layout() {
    const W = window.innerWidth, H = window.innerHeight;
    const n = g ? g.p[myIdx].hand.length : 5;
    const wide = W > H * 1.45 && H < 560;
    $('table').classList.toggle('wide', wide);
    let cw, hw;
    if (wide) {
      // hand in 2 columns on the right; lanes use the rest
      cw = Math.max(56, Math.min(132, (H - 84 - 48 - 24) / (1.36 * 2)));
      hw = Math.min(cw * 0.85, (H - 24) / (Math.ceil(Math.max(n, 4) / 2) * 1.36 + 0.1) - 5);
      cw = Math.min(cw, (W - hw * 2 - 50) / 3.4);
    } else {
      // height: 2 bars (~84) + mid/info (~48) + padding (~30) + 2 lanes (2*1.36cw) + hand (1.36*0.8cw + 22) + gaps
      const byH = (H - 84 - 48 - 30 - 22 - 16) / (1.36 * 2 + 1.36 * 0.8);
      const byW = (Math.min(W, 640) - 20) / 3.3;
      cw = Math.max(56, Math.min(132, byH, byW));
      hw = cw * 0.8;
      if (n * (hw + 5) > W - 12) hw = Math.max(44, (W - 12) / n - 5);
    }
    document.documentElement.style.setProperty('--cw', cw.toFixed(1) + 'px');
    document.documentElement.style.setProperty('--hw', hw.toFixed(1) + 'px');
  }
  window.addEventListener('resize', () => { layout(); });

  // ---------- drawing the table from the game state ----------
  const foeIdx = () => 1 - myIdx;
  const myTurn = () => g && g.winner < 0 && g.turn === myIdx && (mode === 'cpu' || mode === 'online');
  function slotEl(side, l) { return $(side === myIdx ? 'myLanes' : 'foeLanes').children[l]; }
  function render() {
    if (!g) return;
    layout();
    const mine = g.p[myIdx], foe = g.p[foeIdx()];
    $('foeWho').innerHTML = `<img src="${esc(sprites[foeIdx()])}" alt=""><b>${esc(names[foeIdx()])}</b>`;
    $('foeHand').innerHTML = '<div class="back"></div>'.repeat(Math.min(7, foe.hand.length));
    $('foeDeck').textContent = '🂠 ' + foe.deck.length;
    $('myDeck').textContent = '🂠 ' + mine.deck.length;
    setHearts($('foeHearts'), foe.hearts); setHearts($('myHearts'), mine.hearts);
    $('mySun').textContent = '☀️ ' + (g.turn === myIdx ? mine.sun : 0);
    $('mySun').classList.toggle('on', myTurn() && mine.sun > 0);
    $('foeHearts').classList.toggle('on', g.turn === foeIdx() && g.winner < 0);
    for (const side of [foeIdx(), myIdx]) {
      const row = $(side === myIdx ? 'myLanes' : 'foeLanes');
      row.innerHTML = '';
      for (let l = 0; l < 3; l++) {
        const s = document.createElement('div'); s.className = 'slot'; s.dataset.l = l; s.dataset.side = side;
        const u = g.p[side].lanes[l];
        if (u) s.appendChild(cardEl(u.id, { unit: u }));
        s.onclick = () => tapSlot(side, l);
        row.appendChild(s);
      }
    }
    const hand = $('hand'); hand.innerHTML = '';
    mine.hand.forEach((id, i) => {
      const el = cardEl(id);
      if (i === selected) el.classList.add('sel');
      if (myTurn() && E.BY_ID[id].cost > mine.sun) el.classList.add('poor');
      el.onclick = () => tapHand(i);
      hand.appendChild(el);
    });
    if (selected >= 0 && myTurn() && !busy) for (let l = 0; l < 3; l++) slotEl(myIdx, l).classList.add('can');
    $('goBtn').disabled = !myTurn() || busy;
    // what Go! would do: ❤️-N on my cards that will hit hearts, ⚠️ on my empty lanes a foe card will hit next turn
    if (myTurn() && !busy) for (let l = 0; l < 3; l++) {
      const u = mine.lanes[l], f = foe.lanes[l], slot = slotEl(myIdx, l);
      const atkOf = (pl, k) => { const x = pl.lanes[k]; let a = x.atk; for (const n of [k - 1, k + 1]) if (pl.lanes[n] && pl.lanes[n].skill === 'cheer') a += 1; return a; };
      let tag = null;
      if (u && !u.sleepy && (u.skill === 'fly' || !f)) tag = ['go', '❤️-' + atkOf(mine, l)];
      else if (!u && f && f.atk > 0) tag = ['warn', '⚠️ ❤️-' + atkOf(foe, l)];
      else if (u && f && f.skill === 'fly') tag = ['warn', '🪽 ❤️-' + atkOf(foe, l)];
      if (tag) { const b = document.createElement('div'); b.className = 'aim ' + tag[0]; b.textContent = tag[1]; slot.appendChild(b); }
    }
    // nudges: nothing left to play -> Go! glows; first games: playable cards glow until you pick one
    const canPlay = myTurn() && !busy && mine.hand.some(id => E.BY_ID[id].cost <= mine.sun);
    $('goBtn').classList.toggle('nudge', myTurn() && !busy && !canPlay);
    if (coach() && canPlay && selected < 0) [...hand.children].forEach(el => { if (!el.classList.contains('poor')) el.classList.add('coach'); });
    $('mid').textContent = g.winner >= 0 ? '' : myTurn() ? (selected >= 0 ? tr('cc.pickLane') : tr('cc.yourTurn')) : tr('cc.theirTurn', { name: names[g.turn] });
  }
  const coach = () => mode === 'cpu' && (stats.w + stats.l) < 2;
  function setHearts(el, n) { el.textContent = '❤️ ' + Math.max(0, n); el.classList.toggle('low', n <= 4); }
  function info(text) { $('info').textContent = text || ''; }

  function tapHand(i) {
    if (!g) return;
    const id = g.p[myIdx].hand[i];
    info(cardLine(id));
    if (!myTurn() || busy) { selected = -1; render(); return; }
    if (E.BY_ID[id].cost > g.p[myIdx].sun) { selected = -1; render(); info(tr('cc.noSun') + ' · ' + cardLine(id)); beep(200, 0.08, 'square', 0.05); return; }
    selected = selected === i ? -1 : i;
    beep(selected >= 0 ? 700 : 500, 0.04, 'sine', 0.06);
    render();
  }
  function tapSlot(side, l) {
    if (!g) return;
    const u = g.p[side].lanes[l];
    if (side === myIdx && selected >= 0 && myTurn() && !busy) {
      const a = 1 + selected * 3 + l;
      selected = -1;
      doMine(a);
      return;
    }
    if (u) info(cardLine(u.id, u));
  }
  $('goBtn').onclick = () => { if (myTurn() && !busy) { selected = -1; doMine(0); } };
  document.addEventListener('keydown', e => {
    if (!g || mode === 'menu' || !$('result').hidden) return;
    if (e.key === ' ' || e.key === 'Enter') { if (document.activeElement && document.activeElement.tagName === 'BUTTON' && document.activeElement !== $('goBtn')) return; e.preventDefault(); $('goBtn').click(); }
    else if (/^[1-7]$/.test(e.key) && selected < 0) tapHand(+e.key - 1);
    else if (/^[1-3]$/.test(e.key) && selected >= 0) tapSlot(myIdx, +e.key - 1);
    else if (e.key === 'Escape') { selected = -1; render(); }
  });

  // ---------- doing actions (mine, the computer's, or the online player's) with little animations ----------
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function floatText(el, text, color) {
    if (!el) return;
    const r = el.getBoundingClientRect(), f = document.createElement('div');
    f.className = 'fly'; f.textContent = text; if (color) f.style.color = color;
    f.style.left = (r.left + r.width / 2) + 'px'; f.style.top = (r.top + r.height * 0.3) + 'px';
    document.body.appendChild(f); setTimeout(() => f.remove(), 950);
  }
  function anim(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function banner(text) { const b = $('banner'); b.textContent = text; anim(b, 'show'); }
  const heartsEl = side => $(side === myIdx ? 'myHearts' : 'foeHearts');
  const cardIn = (side, l) => { const s = slotEl(side, l); return s && s.querySelector('.card'); };

  function queue(a, fromNet) {
    const tok = gameToken;
    chain = chain.then(() => tok === gameToken ? run(a, fromNet) : null).catch(e => console.error(e));
    return chain;
  }
  function doMine(a) {
    if (!E.canDo(g, a)) return;
    busy = true;
    queue(a).then(() => { if (mode === 'online') sendMoves(); });
  }
  async function run(a) {
    if (!g || !E.canDo(g, a)) return;
    busy = true;
    const side = g.turn;
    if (a > 0) {
      const ev = E.act(g, a);
      render();
      for (const e of ev) {
        if (e.t === 'play') { anim(cardIn(e.p, e.l), 'pop'); sPlace(); }
        if (e.t === 'heal') { floatText(heartsEl(e.p), `+${e.n}❤️`, '#7dff9a'); sHeal(); }
        if (e.t === 'draw' && e.p === myIdx) floatText($('hand').lastChild, '+1🎴');
      }
      await wait(side === myIdx ? 200 : 520);
    } else {
      // Go!: animate on the table as it is now, then draw the new state
      const ev = E.act(g, 0);
      for (const e of ev) {
        if (e.t === 'hit') {
          const atk = cardIn(e.p, e.l);
          anim(atk, e.p === myIdx ? 'lunge-up' : 'lunge-down');
          await wait(160);
          if (e.to === 'hearts') {
            const h = heartsEl(1 - e.p);
            setHearts(h, e.left); anim(h, 'shake'); floatText(h, `-${e.dmg}❤️`, '#ff8fa3'); sHeart();
            if (1 - e.p === myIdx) buzz(40);
          } else {
            const t = cardIn(1 - e.p, e.l);
            if (t) { const hp = t.querySelector('.hp'); if (hp) { hp.textContent = '❤️' + Math.max(0, e.left); hp.classList.add('hurt'); } anim(t, 'shake'); }
            floatText(t, e.dmg ? `-${e.dmg}` : '🛡️0', '#ffd43b'); sHit();
          }
          await wait(230);
        } else if (e.t === 'thorns') {
          const t = cardIn(e.p, e.l);
          if (t) { const hp = t.querySelector('.hp'); if (hp) hp.textContent = '❤️' + Math.max(0, e.left); anim(t, 'shake'); }
          floatText(t, '🌵-1', '#b2f2bb');
          await wait(160);
        } else if (e.t === 'splash') {
          const t = cardIn(1 - e.p, e.l);
          if (t) { const hp = t.querySelector('.hp'); if (hp) hp.textContent = '❤️' + Math.max(0, e.left); anim(t, 'shake'); }
          floatText(t, e.dmg ? '💥-1' : '🛡️0', '#ffa94d');
          await wait(140);
        } else if (e.t === 'ko') {
          anim(cardIn(e.p, e.l), 'ko'); sKo();
          await wait(300);
        }
      }
      for (const e of ev) {
        if (e.t === 'turn') {
          selected = -1;
          render();
          if (e.p === myIdx) { banner(tr('cc.turnBanner')); sTurn(); } else banner(tr('cc.foeBanner', { name: names[e.p] }));
          const d = ev.find(x => x.t === 'draw' && x.p === myIdx);
          if (d && $('hand').lastChild) anim($('hand').lastChild, 'pop');
          if (ev.find(x => x.t === 'empty' && x.p === e.p)) info(tr('cc.empty'));
        }
      }
      render();
      await wait(380);
    }
    busy = false;
    render();
    if (g.winner >= 0) finish();
    else if (a === 0 && mode === 'cpu' && g.turn !== myIdx) cpuTurn();
  }

  // ---------- the computer ----------
  // each level has its own deck: easy = 1★ cards, normal = mostly 1★ + two 2★, hard = 1★ 2★ and one 3★
  function cpuDeck(lv) {
    const by = s => E.CARDS.filter(c => c.stars === s).map(c => c.id).sort(() => Math.random() - 0.5);
    const mix = lv === 'easy' ? [10, 0, 0] : lv === 'normal' ? [9, 1, 0] : [5, 4, 1];   // sim (12-21): starter deck wins ~73% / ~44% / ~16%
    return by(1).slice(0, mix[0]).concat(by(2).slice(0, mix[1]), by(3).slice(0, mix[2]));
  }
  let cpuTimer = null;
  function cpuTurn() {
    clearTimeout(cpuTimer);
    const tok = gameToken;
    cpuTimer = setTimeout(() => {
      if (tok !== gameToken || !g || g.winner >= 0 || g.turn === myIdx) return;
      E.plan(g, level).forEach(a => queue(a));
    }, 650);
  }

  // ---------- start / finish ----------
  function beginTable() {
    gameToken++; chain = Promise.resolve(); busy = false; selected = -1; lookMode = false;
    show(null); $('table').hidden = false; $('help').hidden = true;
    $('react').hidden = mode !== 'online';
    info('');
    render();
    banner(g.turn === myIdx ? tr('cc.youFirst') : tr('cc.theyFirst', { name: names[g.turn] }));
  }
  function startCpu(lv) {
    mode = 'cpu'; level = lv;
    myIdx = Math.random() < 0.5 ? 0 : 1;
    const decks = []; decks[myIdx] = playDeck(); decks[1 - myIdx] = cpuDeck(lv);
    g = E.newGame(decks, (Math.random() * 2 ** 31) >>> 0);
    names[myIdx] = me.game_name; sprites[myIdx] = MY_SPRITE;
    const cpuChar = { easy: 'jummy1', normal: 'tamgu', hard: 'fruckee' }[lv];
    names[1 - myIdx] = tr('cc.cpu', { lv: tr('cc.' + lv) }); sprites[1 - myIdx] = `images/character/${cpuChar}_pixel.png`;
    trackLobby();
    beginTable();
    if (g.turn !== myIdx) cpuTurn();
  }
  document.querySelectorAll('[data-ai]').forEach(b => { b.onclick = () => startCpu(b.dataset.ai); });

  function finish() {
    if (mode !== 'cpu' && mode !== 'online') return;
    const won = g.winner === myIdx, draw = g.winner === 2, online = mode === 'online';
    let gets = 0, bonus = false;
    if (won) {
      if (online) stats.ow++; else stats.w++;
      gets = !online && level === 'hard' ? 2 : 1;
      const today = new Date().toDateString();
      if (ls.get('valp_cards_day') !== today) { ls.set('valp_cards_day', today); gets++; bonus = true; }
    } else if (!draw) {
      if (online) stats.ol++; else stats.l++;
    }
    if (!won) { points++; if (points >= 3) { points -= 3; gets++; } }
    const got = [];
    for (let i = 0; i < gets; i++) got.push(openPack());
    save();
    if (won) sWin(); else if (!draw) sLose();
    if (got.length) setTimeout(sCard, 700);
    setTimeout(() => showResult(won ? tr('cc.youWin') : draw ? tr('cc.draw') : tr('cc.youLose'), '', got, bonus, !won), 650);
  }
  function showResult(text, note, got, bonus, gotPoint) {
    $('resultText').textContent = text;
    $('resultNote').textContent = note || '';
    const box = $('rewards'); box.innerHTML = '';
    (got || []).forEach((x, i) => { const el = cardEl(x.id, { isNew: x.isNew, count: have[x.id] }); el.style.animationDelay = (0.25 + i * 0.25) + 's'; box.appendChild(el); });
    const lines = [];
    if (got && got.length) lines.push(got.length > 1 ? tr('cc.newCards', { n: got.length }) : tr('cc.newCard'));
    if (bonus) lines.push(tr('cc.bonus'));
    if (got && got.length === 1 && !got[0].isNew) lines.push(tr('cc.dup', { n: have[got[0].id] }));
    if (gotPoint && !(got && got.length)) lines.push(tr('cc.point', { p: points }));
    $('rewardNote').textContent = lines.join(' ');
    $('againBtn').hidden = false; $('againBtn').disabled = false;
    show('result');
    $('lookBtn').textContent = tr('cc.look');
  }
  $('againBtn').onclick = () => {
    if (mode === 'cpu') startCpu(level);
    else if (mode === 'online') wantAgain();
  };
  $('lookBtn').onclick = () => {
    lookMode = !lookMode;
    $('result').hidden = lookMode;
    if (lookMode) { const b = $('lookBtn'); b.textContent = '⬆ ' + tr('cc.menu'); $('mid').innerHTML = ''; const back = document.createElement('button'); back.className = 'btn gold'; back.type = 'button'; back.textContent = '📋 ' + $('resultText').textContent; back.onclick = () => { lookMode = false; $('result').hidden = false; }; $('mid').appendChild(back); }
  };
  $('menuBtn').onclick = toMenu;
  $('leaveBtn').onclick = toMenu;
  function toMenu() {
    if (mode === 'online') leaveRoom(true);
    gameToken++; clearTimeout(cpuTimer);
    g = null; mode = 'menu'; started = false; busy = false;
    $('table').hidden = true;
    show('menu');
    renderMenu();
    trackLobby(); renderLobby();
  }

  // ---------- cards & deck screen ----------
  function renderDeck() {
    const grid = $('grid'); grid.innerHTML = '';
    E.CARDS.slice().sort((a, b) => a.stars - b.stars || a.cost - b.cost).forEach(c => {
      const own = !!have[c.id];
      const el = cardEl(c.id, { lock: !own, count: own ? have[c.id] : undefined });
      if (deck.includes(c.id)) el.classList.add('indeck');
      el.onclick = () => {
        if (!own) { $('cardInfo').textContent = tr('cc.locked') + ' ' + '★'.repeat(c.stars); return; }
        $('cardInfo').textContent = cardLine(c.id);
        if (deck.includes(c.id)) deck = deck.filter(x => x !== c.id);
        else if (deck.length < E.DECK) deck.push(c.id);
        beep(600, 0.04, 'sine', 0.06);
        renderDeck();
      };
      grid.appendChild(el);
    });
    $('deckCount').textContent = tr('cc.deckCount', { n: deck.length }) + (deck.length < E.DECK ? ' · ' + tr('cc.deckNeed', { n: E.DECK - deck.length }) : ' ✅');
  }
  $('deckBtn').onclick = () => { $('cardInfo').textContent = ''; renderDeck(); show('deckView'); };
  $('autoDeck').onclick = () => { deck = bestDeck([]); renderDeck(); };
  $('deckDone').onclick = () => { if (deck.length < E.DECK) deck = bestDeck(deck); save(); show('menu'); renderMenu(); trackLobby(); };

  // ---------- online: the lobby ----------
  let lobby = null, lobbyReady = false, myRoomId = null, started = false;
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'online' && isHost && myRoomId && !started;
    lobby.track({ name: me.game_name, sprite: MY_SPRITE, room: open ? myRoomId : null, busy: mode !== 'menu' }).catch(() => {});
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
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.room ? tr('cc.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(x.room ? '🎴 1/2' : tr(x.busy ? 'cc.playing' : 'cc.looking'))}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('cc.join');
        b.disabled = mode !== 'menu';
        b.onclick = () => startOnline(false, x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = tr(rooms ? 'cc.openRooms' : (seen.size ? 'cc.noRooms' : 'cc.nobody'));
  }
  function setupLobby() {
    if (!sb) { $('lobbyHint').textContent = tr('cc.offline'); return; }
    lobby = sb.channel('cards-lobby', { config: { presence: { key: me.game_name } } });
    lobby.on('presence', { event: 'sync' }, () => { if (mode === 'menu') renderLobby(); })
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('cc.offline');
      });
  }
  const newRoomId = () => Math.random().toString(36).slice(2, 10);
  $('createRoom').onclick = () => { if (mode === 'menu') { if (!sb || !lobbyReady) { $('lobbyHint').textContent = tr('cc.offline'); return; } startOnline(true, newRoomId(), me.game_name); } };
  $('waitCancel').onclick = toMenu;

  // ---------- online: a table ----------
  let room = null, net = null, isHost = false, hostName = null, otherName = null, otherSprite = '', otherDeck = null, sawHost = false;
  let gameNo = 0, iWant = false, theyWant = false, connectTimer = null, startTimer = null, okGot = false;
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
        `<li>${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.name)}${x.name === me.game_name ? esc(tr('cc.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(tr('cc.host')) : ''}</i></span></li>`).join('');
      if (isHost) {
        const guest = people.find(x => x.name !== me.game_name);
        if (guest) { otherName = guest.name; otherSprite = guest.sprite || spriteOf(null, null); otherDeck = E.validDeck(guest.deck) ? guest.deck.slice() : E.STARTER.slice(); hostStart(); }
      } else if (sawHost && !people.some(x => x.name === hostName)) backToMenu(tr('cc.closed'));
      else if (sawHost) $('waitText').textContent = tr('cc.joining', { name: hostName });
    }
  }
  function backToMenu(msg) { toMenu(); if (msg) $('lobbyHint').textContent = msg; }

  function startOnline(host, roomId, hName) {
    mode = 'online'; isHost = host; started = false; sawHost = false; hostName = hName; gameNo = 0; okGot = false;
    otherName = host ? null : hName; otherSprite = ''; otherDeck = null;
    myRoomId = host ? roomId : null;
    const joinedAt = Date.now();
    $('waitList').innerHTML = '';
    $('waitText').textContent = host ? tr('cc.open') : tr('cc.joining', { name: hName });
    show('wait');
    room = sb.channel('cards-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    net = VALPNet.attach(r, { me: me.game_name, host: hostName });
    net.on('start', (m, from) => {
      if (r !== room || isHost || !m || from !== hostName) return;
      if (!Array.isArray(m.names) || !m.names.includes(me.game_name) || !Array.isArray(m.decks)) { backToMenu(tr('cc.full')); return; }
      net.send('ok', { g: m.g }, [hostName]);
      if (started && m.g === gameNo) return;
      otherSprite = m.sprites ? m.sprites[m.names.indexOf(hostName)] : '';
      beginOnline(m.g, m.names, m.decks, m.seed >>> 0, m.sprites);
    });
    net.on('ok', (m, from) => { if (r === room && isHost && m && m.g === gameNo && from === otherName) okGot = true; });
    net.on('move', (m, from) => {
      if (r !== room || !m || from !== otherName || m.g !== gameNo || !Array.isArray(m.ms)) return;
      syncMoves(m.ms.map(Number));
    });
    net.on('again', (m, from) => {
      if (r !== room || !m || from !== otherName || m.g !== gameNo) return;
      theyWant = true;
      if (!$('result').hidden || lookMode) $('resultNote').textContent = iWant ? '' : tr('cc.wantsAgain', { name: otherName });
      if (isHost && iWant) hostStart();
    });
    net.on('ask', (m, from) => {
      if (r !== room || !m || from !== otherName || m.g !== gameNo) return;
      if (g && g.actions.length > (m.n | 0)) sendMoves();
    });
    net.on('emo', (m, from) => {
      if (r !== room || !m || from !== otherName || typeof m.e !== 'string' || !EMOS.includes(m.e)) return;
      bubble(m.e, false);
    });
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('presence', { event: 'leave' }, ({ key }) => {
        if (r !== room || !started) return;
        if (key === otherName && !Object.keys(r.presenceState()).includes(key)) otherLeft();
      })
      .on('broadcast', { event: 'bye' }, ({ payload }) => { if (r === room && payload && payload.n === otherName) otherLeft(); })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: me.game_name, sprite: MY_SPRITE, t: joinedAt, deck: playDeck() }); net.ready(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('cc.cantConnect'));
      });
    trackLobby();
    if (!host) connectTimer = setTimeout(() => { if (!started && mode === 'online') backToMenu(tr(sawHost ? 'cc.full' : 'cc.cantJoin')); }, 12000);
  }
  // host: start game number gameNo+1; who goes first alternates
  function hostStart() {
    if (!isHost || !room || !otherName) return;
    if (started && g && g.winner < 0) return;
    const n = gameNo + 1;
    const list = n % 2 === 1 ? [me.game_name, otherName] : [otherName, me.game_name];
    const spr = list.map(x => x === me.game_name ? MY_SPRITE : otherSprite);
    const decks = list.map(x => x === me.game_name ? playDeck() : (otherDeck || E.STARTER.slice()));
    const seed = (Math.random() * 2 ** 31) >>> 0;
    beginOnline(n, list, decks, seed, spr);
    okGot = false;
    const tell = () => { if (room && isHost && gameNo === n) net.send('start', { g: n, names: list, sprites: spr, decks, seed }, [otherName]); };
    tell();
    let k = 0;
    clearInterval(startTimer);
    startTimer = setInterval(() => { if (okGot || ++k > 10 || !room || gameNo !== n) clearInterval(startTimer); else tell(); }, 1000);
    trackLobby();
  }
  function beginOnline(n, list, decks, seed, spr) {
    clearTimeout(connectTimer);
    started = true; gameNo = n; iWant = false; theyWant = false; queuedLen = 0; sentLen = 0;
    if (!isHost) otherName = hostName;
    const ds = decks.map(d => E.validDeck(d) ? d : E.STARTER.slice());
    g = E.newGame(ds, seed || 1);
    myIdx = list[0] === me.game_name ? 0 : 1;
    names = list.slice();
    sprites = list.map((x, i) => x === me.game_name ? MY_SPRITE : ((spr && spr[i]) || otherSprite || spriteOf(null, null)));
    beginTable();
    trackLobby();
  }
  let sentLen = 0;
  function sendMoves() {
    if (!net || !otherName || !g) return;
    sentLen = g.actions.length;
    net.send('move', { g: gameNo, ms: g.actions.slice() }, [otherName]);
  }
  // the other player's list of actions: play the ones I do not have yet (counting ones already waiting in line)
  let queuedLen = 0;
  function syncMoves(ms) {
    if (!g) return;
    const have = Math.max(g.actions.length, queuedLen);
    if (ms.length <= have) return;
    for (let i = 0; i < g.actions.length; i++) if (ms[i] !== g.actions[i]) { console.warn('Card Clash: games differ'); return; }
    for (let i = have; i < ms.length; i++) { queuedLen = i + 1; queue(ms[i], true); }
  }
  function wantAgain() {
    iWant = true;
    $('againBtn').disabled = true;
    $('resultNote').textContent = tr('cc.waitAgain', { name: otherName });
    net.send('again', { g: gameNo }, [otherName]);
    if (isHost && theyWant) hostStart();
  }
  function otherLeft() {
    if (mode !== 'online') return;
    const name = otherName || hostName;
    const playing = started && g && g.winner < 0;
    leaveRoom(false);
    if (playing) {
      g.winner = myIdx;
      mode = 'online';
      finish();
      setTimeout(() => { $('resultNote').textContent = tr('cc.left', { name }); $('againBtn').hidden = true; }, 700);
    } else {
      showResult($('resultText').textContent || tr('cc.closed'), tr('cc.hostLeft', { name }), [], false, false);
      $('againBtn').hidden = true;
    }
    mode = 'online-over';
  }
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer);
    queuedLen = 0;
    if (!room) return;
    const r = room; room = null;
    if (net) { net.close(); net = null; }
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { n: me.game_name } }).catch(() => {});
    setTimeout(() => sb.removeChannel(r), 300);
  }
  // quick reactions (at most one every 1.5 s)
  const EMOS = ['👍', '😮', '😂'];
  let lastEmo = 0;
  function bubble(e, mine) {
    const el = $(mine ? 'myHearts' : 'foeHearts'), r = el.getBoundingClientRect(), b = document.createElement('div');
    b.className = 'bubble'; b.textContent = e; b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = (r.top + (mine ? -30 : 30)) + 'px';
    document.body.appendChild(b); setTimeout(() => b.remove(), 1900);
  }
  document.querySelectorAll('#react [data-e]').forEach(b => {
    b.onclick = () => {
      if (mode !== 'online' || !net || !otherName || Date.now() - lastEmo < 1500) return;
      lastEmo = Date.now();
      net.send('emo', { e: b.dataset.e }, [otherName]);
      bubble(b.dataset.e, true);
    };
  });
  // online safety net: waiting a while for the other player? ask for their action list again (one small message / 6 s)
  let waitSince = 0, lastAsk = 0;
  function askIfStuck(force) {
    if (mode !== 'online' || !net || !started || !otherName || !g || g.winner >= 0 || busy) { waitSince = 0; return; }
    if (g.turn === myIdx) { waitSince = 0; if (sentLen < g.actions.length) sendMoves(); return; }
    const now = Date.now();
    if (!waitSince) waitSince = now;
    if (force || (now - waitSince > 6000 && now - lastAsk > 6000)) { lastAsk = now; net.send('ask', { g: gameNo, n: g.actions.length }, [otherName]); }
  }
  setInterval(() => askIfStuck(false), 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) askIfStuck(true); });
  window.addEventListener('beforeunload', () => { if (room) leaveRoom(true); });

  VALPLang.onChange(() => { fillHelp(); if (mode === 'menu') { renderLobby(); renderMenu(); } if (g && !$('table').hidden) render(); if (!$('deckView').hidden) renderDeck(); });
  VALPLang.apply();
  fillHelp();
  renderMenu();
  if (!TEST || params.get('online')) setupLobby(); else $('lobbyHint').textContent = '';
  // 🏆 tournament link cards.html?room=CODE&vs=A|B (js/room_link.js)
  if (window.VALPRoomLink) VALPRoomLink.auto({ me: () => me.game_name, ready: () => lobbyReady && !!sb, rooms: () => lobby ? Object.values(lobby.presenceState()).map(a => a[a.length - 1]) : [], idle: () => mode === 'menu', host: c => startOnline(true, c, me.game_name), join: (c, h) => startOnline(false, c, h) });
  if (TEST) {
    window.__cards = { get g() { return g; }, get mode() { return mode; }, get myIdx() { return myIdx; }, get busy() { return busy; }, have, give: id => { have[id] = (have[id] || 0) + 1; save(); renderMenu(); }, startCpu, E };
    if (params.get('auto')) startCpu(params.get('auto'));
  }
})();
