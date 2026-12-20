// VALP Town - VALP Hold'em (🃏 poker with play chips; vs the computer, or online with members + computer players)
// Rules live in js/poker_engine.js. This file draws the table, reads the buttons, and runs online tables.
//
// Online: like Zombie Volley. Lobby presence channel 'poker-lobby' lists open tables; a table is the channel
// 'poker-room-<id>'. The host (who made the table) runs the game and the computer players, and sends each
// player only what that player may see ('view': other players' cards stay hidden). Players send 'act'.
// Messages go over a direct line when possible (js/net.js), else through Supabase.
VALPLang.add({
  en: {
    'pk.title': "🃏 VALP Hold'em", 'pk.intro': "Texas Hold'em with <b>play chips</b> (no gold). Everyone starts with 1,000 chips. The blinds double every 6 hands. The last player with chips wins!",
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
    'p.1': '1st', 'p.2': '2nd', 'p.3': '3rd', 'p.n': '{n}th'
  },
  ko: {
    'pk.title': '🃏 VALP 홀덤', 'pk.intro': '<b>놀이용 칩</b>으로 하는 텍사스 홀덤이에요 (골드는 안 써요). 모두 1,000칩으로 시작하고, 6핸드마다 블라인드가 두 배가 돼요. 마지막까지 칩이 남은 사람이 우승!',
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
    'p.1': '1등', 'p.2': '2등', 'p.3': '3등', 'p.n': '{n}등'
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
  const W = 640, H = 360;
  const cv = $('game'), ctx = cv.getContext('2d');
  const BAR_H = 62;
  let scale = 1;
  function resize() {
    const fit = Math.max(0.3, Math.min(innerWidth / W, (innerHeight - BAR_H * VALPTouch.settings().size - 6) / H));
    const w = Math.floor(W * fit), h = Math.floor(H * fit);
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    scale = fit * (devicePixelRatio || 1);
    cv.width = Math.round(W * scale); cv.height = Math.round(H * scale);
  }
  addEventListener('resize', resize);
  VALPTouch.onChange(resize);
  resize();
  VALPTouch.preferLandscape();
  const fx = VALPFx.create();

  const imgs = {};
  function img(url) {
    if (!url) return null;
    if (!imgs[url]) { const im = new Image(); im.src = url; im.onerror = () => { im.bad = true; }; imgs[url] = im; }
    const im = imgs[url];
    return im.complete && !im.bad && im.naturalWidth ? im : null;
  }

  // seats sit around an oval; I am always at the bottom
  const CX = 320, CY = 166, RX = 262, RY = 112;
  function seatPos(i, n) {
    const k = ((i - (V && V.me >= 0 ? V.me : 0)) % n + n) % n;
    const a = Math.PI / 2 + k * 2 * Math.PI / n;
    return { x: CX + Math.cos(a) * RX, y: CY + Math.sin(a) * RY };
  }
  const RED_SUIT = c => (c & 3) === 1 || (c & 3) === 2;
  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function drawCard(c, x, y, w, h, glow) {
    ctx.save();
    if (glow) { ctx.shadowColor = '#ffd166'; ctx.shadowBlur = 10; }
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
      ctx.strokeStyle = '#10131b'; ctx.lineWidth = 1.5; ctx.stroke();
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
    // info, top left
    label(tr('pk.hand', { n: V.hand }) + ' · ' + tr('pk.blinds', { sb: fmt(V.sb), bb: fmt(V.bb) }) + ' · ' + tr('pk.up', { n: V.nextLevelIn }), 6, H - 10, '#aab1c5', 10, 'left');
    // the board and the pot
    const cw = 38, ch = 54, bx = CX - (5 * cw + 4 * 6) / 2, by = CY - ch / 2 - 4;
    for (let k = 0; k < 5; k++) {
      const x = bx + k * (cw + 6);
      if (V.board[k] != null) drawCard(V.board[k], x, by, cw, ch);
      else { ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 1.5; roundRect(x, by, cw, ch, 4); ctx.stroke(); }
    }
    const potNow = V.pot - V.seats.reduce((a, s) => a + (V.street === 'done' ? 0 : s.bet), 0);
    if (V.pot > 0) { chipStack(CX - 30, by - 12, V.pot); label(tr('pk.pot', { n: fmt(V.street === 'done' ? V.pot : potNow) }), CX + 4, by - 13, '#ffd166', 12, 'left'); }
    // seats
    const won = new Map((V.result ? V.result.won : []).map(w => [w.i, w]));
    for (let i = 0; i < n; i++) {
      const s = V.seats[i], p = seatPos(i, n), mine = i === V.me, turn = V.toAct === i;
      ctx.globalAlpha = s.out ? 0.35 : s.folded ? 0.5 : 1;
      // avatar
      const im = img(s.sp);
      const AV = 48;
      ctx.fillStyle = turn ? '#ffd166' : 'rgba(16,19,27,.85)';
      roundRect(p.x - AV / 2 - 4, p.y - AV / 2 - 6, AV + 8, AV + 8, 8); ctx.fill();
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
          const w = 40, h = 57, x0 = p.x + AV / 2 + 26;
          s.cards.forEach((c, k) => drawCard(c, x0 + k * (w + 4), p.y - h / 2 - 6, w, h, won.has(i)));
          if (V.myCat >= 0 && !s.folded) label(tr('c.' + PK.CATS[V.myCat]), x0 + w + 2, p.y + h / 2 + 4, '#ffd166', 10, 'center', 'rgba(16,19,27,.85)');
        } else if (!s.folded || show) {
          const w = show ? 26 : 18, h = show ? 37 : 26;
          const side = p.x < CX ? 1 : -1, x0 = side > 0 ? p.x + AV / 2 + 8 : p.x - AV / 2 - 8 - (2 * w + 2);
          s.cards.forEach((c, k) => drawCard(c, x0 + k * (w + 2), p.y - h / 2 - 4, w, h, won.has(i)));
          if (show && V.result && V.result.cats[i] >= 0)
            label(tr('c.' + PK.CATS[V.result.cats[i]]), x0 + w, p.y + h / 2 + 4, '#ffd166', 9, 'center', 'rgba(16,19,27,.85)');
        }
      }
      // this street's bet, between the seat and the middle
      if (s.bet > 0 && V.street !== 'done') {
        // seats straight above / below the middle put their chips beside them, so they never cover the pot
        const mid = Math.abs(p.x - CX) < 12;
        const bx2 = mid ? (mine ? p.x - 78 : p.x + 66) : p.x + (CX - p.x) * 0.42, by2 = mid ? p.y + (mine ? 0 : 12) : p.y + (CY - p.y) * 0.42;
        chipStack(bx2 - 10, by2 + 3, s.bet); label(fmt(s.bet), bx2 + 2, by2, '#fff', 10, 'left');
      }
      // what they did last
      const l = s.last;
      if (l && !s.out) {
        const col = l.a === 'fold' ? '#aab1c5' : l.a === 'allin' ? '#ff8a5c' : (l.a === 'raise' || l.a === 'bet') ? '#ffd166' : '#8fe3a0';
        label(actText(l), p.x, p.y - AV / 2 - 14, col, 10, 'center', 'rgba(16,19,27,.9)');
      }
      // whose turn + time left
      if (turn) {
        const left = V.left ? Math.max(0, V.left - (now - Vat)) : 0;
        if (V.left) {
          const fr = Math.min(1, left / 30000);
          ctx.fillStyle = 'rgba(16,19,27,.85)'; ctx.fillRect(p.x - 26, p.y + AV / 2 + 31, 52, 5);
          ctx.fillStyle = fr > 0.33 ? '#8fe3a0' : '#ff6b5e'; ctx.fillRect(p.x - 26, p.y + AV / 2 + 31, 52 * fr, 5);
        }
      }
      if (s.away && !s.out && !s.cpu) label(tr('pk.away'), p.x, p.y + AV / 2 + 38, '#aab1c5', 9);
    }
    // the middle text: whose turn, or who won
    let mid = '';
    if (V.result) {
      const ws = V.result.won;
      mid = ws.length > 1 && V.result.pots.length === 1 ? tr('pk.split') : ws.map(w => tr('pk.wins', { name: V.seats[w.i].n, n: fmt(w.n) })).join(' · ');
    } else if (V.toAct >= 0) mid = V.toAct === V.me ? tr('pk.yourTurn') : tr('pk.waitFor', { name: V.seats[V.toAct].n });
    if (mid) label(mid, CX, by + ch + 16, V.toAct === V.me && !V.result ? '#ffd166' : '#f3f1ea', 12, 'center', 'rgba(16,19,27,.75)');
    fx.drawWorld(ctx);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    drawNetLabel();
    fx.drawScreen(ctx, W, H);
  }

  // ---------- effects when a new view arrives ----------
  function changed(old, nv) {
    if (!nv) return;
    const n = nv.seats.length;
    if (nv.result && (!old || !old.result || old.hand !== nv.hand)) {
      nv.result.won.forEach(w => {
        const p = seatPos(w.i, n);
        fx.sparks(p.x, p.y, { n: 18, colors: ['#ffd166', '#ffffff', '#8fe3a0'], speed: 160, life: 0.7 });
        fx.text(p.x, p.y - 40, '+' + fmt(w.n), { color: '#ffd166', size: 16, life: 1.4 });
        if (w.i === nv.me) { fx.flash('#ffd166', 0.2, 0.25); VALPTouch.buzz(40); }
      });
    }
    nv.seats.forEach((s, i) => {
      const o = old && old.hand === nv.hand && old.seats[i];
      if (s.last && s.last.a === 'allin' && (!o || !o.last || o.last.a !== 'allin')) {
        const p = seatPos(i, n);
        fx.shake(3, 0.3); fx.ring(p.x, p.y, { color: '#ff8a5c', r: 50, life: 0.5 });
      }
    });
    if (nv.toAct === nv.me && nv.legal && (!old || old.toAct !== nv.me || old.hand !== nv.hand)) VALPTouch.buzz(25);
  }
  function setView(nv) { const old = V; V = nv; Vat = performance.now(); mySeat = nv ? nv.me : -1; changed(old, nv); updateBar(); checkOver(); }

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
    if (p === 1) { fx.sparks(W / 2, H / 2, { n: 40, colors: ['#ffd166', '#ffffff', '#ff8a5c'], speed: 260, life: 1 }); VALPTouch.buzz(60); }
    if (mode === 'host' || mode === 'guest') setTimeout(() => leaveRoom(false), 3000);
  }
  function toMenu() {
    if (mode === 'host' || mode === 'guest') leaveRoom(true);
    mode = 'menu'; table = null; V = null; mySeat = -1; overShown = false; VALPTouch.stopCountdown();
    show('menu'); $('topbar').hidden = true; $('bar').hidden = true; $('raiseBox').hidden = true; $('awayBanner').hidden = true;
    trackLobby(); renderLobby();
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
    lobby.track({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE, room: open ? myRoomId : null,
                  size: roomSize, count: open ? roomPeople().length || 1 : 0, busy: mode !== 'menu' }).catch(() => {});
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
      const note = x.room ? tr('pk.seatsNote', { n: Math.max(1, x.count || 1), size: x.size || 4 }) : tr(x.busy ? 'pk.playing' : 'pk.looking');
      li.innerHTML = `${VALP.sprite(x.sprite, 40, x.name)}<span>${esc(x.room ? tr('pk.tableOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(note)}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('pk.join');
        b.disabled = mode !== 'menu' || (x.count || 1) >= (x.size || 4);
        b.onclick = () => startOnline('guest', x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = tr(rooms ? 'pk.openRooms' : (seen.size ? 'pk.noRooms' : 'pk.nobody'));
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
    if (started) return;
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
  function startOnline(role, roomId, host) {
    mode = role; started = false; sawHost = false; overShown = false; V = null; table = null;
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
      .on('broadcast', { event: 'bye' }, ({ payload }) => { if (r === room && started) playerLeft(payload && payload.n); })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') { r.track({ name: me.game_name, char: me.character_id, sprite: MY_SPRITE, t: joinedAt }); net.ready(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu(tr('pk.cantConnect'));
      });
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
    started = true; clearTimeout(connectTimer);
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
  function playerLeft(name) {
    if (!name) return;
    if (mode === 'guest') {
      if (name === hostName && !(V && V.over)) { leaveRoom(false); $('resultText').textContent = tr('pk.hostLeft'); $('resultList').innerHTML = ''; $('againBtn').hidden = true; $('bar').hidden = true; show('result'); }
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
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  VALPLang.onChange(() => { if (mode === 'menu') renderLobby(); updateBar(); });
  if (!TEST || params.get('online')) setupLobby(); else $('lobbyHint').textContent = '';
  if (TEST) window.__pokerDbg = () => ({ mode, V, table, mySeat });
  if (params.get('autostart')) { cpuSize = +params.get('autostart') || 4; startSolo(); }
})();
