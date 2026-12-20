// VALP Town - 🪪 player profile cards (2026-12-20)
//
//   Tap (or click) any character in town to open a small card:
//     - their character, big
//     - their featured badge (one badge they picked from 🏅 My Badges)
//     - their favorite game (picked by them, else the game they played last)
//     - their short bio (members only, the same text as on their house)
//     - 👋 wave at them, ✉️ write a letter (letters.html?to=Name, members only), 🏠 at home / in town
//     - the friendship heart between you and them: only on YOUR card view (js/town_friends.js, never sent anywhere)
//   Tap yourself to pick your featured badge and favorite game (and see / undo the people you hid).
//   🔇 Hide (2026-12-21): their speech bubbles, emotes and chat-log lines vanish on MY screen only. Saved on this device
//     (valp_muted = [names], at most 200). They are not told. town.js asks VALPProfile.muted(name) in say()/showEmote()/the chat log.
//   🚩 Report: sends a short note to the leaders through the 💬 feedback inbox (rpc submit_feedback, place 'town'),
//     with the reason, an optional note and their last 3 chat lines on my screen. One report per person per 10 minutes on this device.
//   Tap a townsfolk NPC to talk (close) or get a wave (far); tap your pet for its window, someone's pet for its owner's card.
//
//   No private data: only the game name, character, chosen badge id and chosen game id are shared.
//   Sharing: the two ids ride along in the existing 'town-live' presence meta as b (badge id) and g (game id).
//   No new messages, no SQL. Others' values are checked against the tables below; unknown ids are ignored.
//   Own key: valp_profile = { b: badge id | '', g: game id | '' }.  Reads valp_me_seen (earned badges, written by me.html)
//   and valp_arcade_recent (last played games, written by arcade.html).
//
//   town.js calls: init(opts), meta(), seen(presenceMeta), frame(toS, list).
//   Test hooks: VALPProfile.open(name), VALPProfile.pick(sx, sy), VALPProfile._debug().
window.VALPProfile = (() => {
  const L = v => VALPLang.pick(v);
  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m));
  const TX = {
    me:       { en: '🪪 My card', ko: '🪪 내 프로필 카드', vi: '🪪 Thẻ của tôi' },
    card:     { en: '🪪 {name}', ko: '🪪 {name}', vi: '🪪 {name}' },
    find:     { en: '📍 Go to them', ko: '📍 찾아가기', vi: '📍 Đi tới chỗ họ' },
    badge:    { en: 'Featured badge', ko: '대표 배지', vi: 'Huy hiệu nổi bật' },
    game:     { en: 'Favorite game', ko: '좋아하는 게임', vi: 'Trò chơi yêu thích' },
    lastGame: { en: 'Played last', ko: '최근에 한 게임', vi: 'Chơi gần đây' },
    noBadge:  { en: 'none yet', ko: '아직 없음', vi: 'chưa có' },
    noGame:   { en: 'not chosen yet', ko: '아직 안 골랐어요', vi: 'chưa chọn' },
    wave:     { en: '👋 Wave', ko: '👋 손 흔들기', vi: '👋 Vẫy tay' },
    letter:   { en: '✉️ Write a letter', ko: '✉️ 편지 쓰기', vi: '✉️ Viết thư' },
    visit:    { en: '🏠 Visit home', ko: '🏠 집 구경 가기', vi: '🏠 Ghé nhà' },
    play:     { en: '▶ Play it too', ko: '▶ 나도 해 보기', vi: '▶ Chơi thử' },
    guestT:   { en: 'Visitor', ko: '손님', vi: 'Khách' },
    member:   { en: 'VALP resident', ko: '발프 주민', vi: 'Cư dân VALP' },
    inTown:   { en: '🟢 in town now', ko: '🟢 지금 마을에 있어요', vi: '🟢 đang ở trong làng' },
    atHome:   { en: '💤 resting at home', ko: '💤 집에서 쉬는 중', vi: '💤 đang nghỉ ở nhà' },
    offline:  { en: 'Badge and game show while they are in town.', ko: '배지와 게임은 마을에 나와 있을 때 보여요.', vi: 'Huy hiệu và trò chơi hiện khi họ ở trong làng.' },
    guestNoLetter: { en: 'Letters are for VALP members.', ko: '편지는 발프 멤버끼리만 주고받아요.', vi: 'Thư chỉ dành cho thành viên VALP.' },
    // my own card
    pickBadge:{ en: 'Pick your featured badge', ko: '대표 배지 고르기', vi: 'Chọn huy hiệu nổi bật' },
    pickGame: { en: 'Pick your favorite game', ko: '좋아하는 게임 고르기', vi: 'Chọn trò chơi yêu thích' },
    autoGame: { en: 'Auto (the game I played last)', ko: '자동 (최근에 한 게임)', vi: 'Tự động (trò chơi gần nhất)' },
    noneB:    { en: 'Don\'t show a badge', ko: '배지 안 보이기', vi: 'Không hiện huy hiệu' },
    earnMore: { en: 'No badges yet. Open 🏅 My Badges after playing to collect them.', ko: '아직 배지가 없어요. 게임을 하고 🏅 내 배지를 열면 모여요.', vi: 'Chưa có huy hiệu. Chơi rồi mở 🏅 Huy hiệu để nhận.' },
    openMe:   { en: '🏅 My Badges', ko: '🏅 내 배지', vi: '🏅 Huy hiệu của tôi' },
    saved:    { en: '✅ Saved! Others in town see it now.', ko: '✅ 저장했어요! 마을 사람들에게 바로 보여요.', vi: '✅ Đã lưu! Mọi người trong làng thấy ngay.' },
    meHint:   { en: 'Tap other people in town to see their cards. Only your game name, character, badge and game are shown.',
                ko: '마을에서 다른 사람을 누르면 카드를 볼 수 있어요. 게임 이름, 캐릭터, 배지, 게임만 보여요.',
                vi: 'Chạm vào người khác trong làng để xem thẻ. Chỉ hiện tên game, nhân vật, huy hiệu và trò chơi.' },
    heartMine:{ en: 'Only you can see this heart.', ko: '이 하트는 나만 볼 수 있어요.', vi: 'Chỉ bạn thấy trái tim này.' },
    // 🔇 hide + 🚩 report
    mute:     { en: '🔇 Hide', ko: '🔇 숨기기', vi: '🔇 Ẩn' },
    unmute:   { en: '🔊 Show again', ko: '🔊 다시 보기', vi: '🔊 Hiện lại' },
    mutedNow: { en: '🔇 Hidden: their chat bubbles, emotes and chat lines no longer show on your screen. They are not told.',
                ko: '🔇 숨김: 이 사람의 말풍선, 이모트, 채팅 줄이 내 화면에서 안 보여요. 상대방은 몰라요.',
                vi: '🔇 Đã ẩn: bong bóng chat, biểu cảm và dòng chat của họ không hiện trên màn hình bạn. Họ không được báo.' },
    report:   { en: '🚩 Report', ko: '🚩 신고', vi: '🚩 Báo cáo' },
    repTitle: { en: '🚩 Report {name}', ko: '🚩 {name} 신고하기', vi: '🚩 Báo cáo {name}' },
    repWhy:   { en: 'What happened?', ko: '무슨 일이 있었나요?', vi: 'Chuyện gì đã xảy ra?' },
    repNote:  { en: 'More details (optional, 300 characters at most)', ko: '자세한 내용 (선택, 최대 300자)', vi: 'Chi tiết (không bắt buộc, tối đa 300 ký tự)' },
    repAlso:  { en: 'Also hide them on my screen', ko: '내 화면에서 이 사람 숨기기도 하기', vi: 'Ẩn họ trên màn hình của tôi luôn' },
    repInfo:  { en: 'Only VALP leaders read reports. Your name is sent with it. Their last chat lines on your screen are added so leaders can check.',
                ko: '신고는 발프 운영진(리더)만 읽어요. 내 이름이 함께 가요. 리더가 확인할 수 있게 이 사람의 최근 채팅 몇 줄이 같이 가요.',
                vi: 'Chỉ ban quản lý VALP đọc báo cáo. Tên bạn được gửi kèm. Vài dòng chat gần nhất của họ trên màn hình bạn cũng được gửi để kiểm tra.' },
    repSend:  { en: 'Send report', ko: '신고 보내기', vi: 'Gửi báo cáo' },
    repBack:  { en: '← Back', ko: '← 돌아가기', vi: '← Quay lại' },
    repPick:  { en: 'Pick a reason first.', ko: '먼저 이유를 골라 주세요.', vi: 'Hãy chọn lý do trước.' },
    repSending:{ en: 'Sending...', ko: '보내는 중...', vi: 'Đang gửi...' },
    repDone:  { en: '✅ Sent to the leaders. Thank you for keeping the town friendly!', ko: '✅ 운영진에게 보냈어요. 마을을 지켜줘서 고마워요!', vi: '✅ Đã gửi cho ban quản lý. Cảm ơn bạn đã giữ làng thân thiện!' },
    repWait:  { en: 'You already reported them a moment ago. The leaders have it.', ko: '조금 전에 이미 신고했어요. 운영진이 받았어요.', vi: 'Bạn vừa báo cáo họ rồi. Ban quản lý đã nhận.' },
    repFail:  { en: 'Could not send: ', ko: '보내지 못했어요: ', vi: 'Không gửi được: ' },
    hiddenList:{ en: '🔇 People I hid', ko: '🔇 내가 숨긴 사람', vi: '🔇 Người tôi đã ẩn' },
    hiddenNone:{ en: 'Nobody. Tap someone and press 🔇 Hide to stop seeing their bubbles and emotes.', ko: '없어요. 누군가를 누르고 🔇 숨기기를 누르면 그 사람의 말풍선과 이모트가 안 보여요.', vi: 'Chưa có ai. Chạm vào ai đó rồi bấm 🔇 Ẩn để không thấy bong bóng và biểu cảm của họ.' }
  };
  // report reasons: id -> text (the id in English goes to the leaders too, so they can sort)
  const REASONS = {
    rude:  { en: '😠 Rude or mean words', ko: '😠 욕설이나 못된 말', vi: '😠 Lời lẽ thô lỗ' },
    spam:  { en: '🔁 Spamming chat or emotes', ko: '🔁 채팅이나 이모트 도배', vi: '🔁 Spam chat hoặc biểu cảm' },
    name:  { en: '🏷 Bad name or picture', ko: '🏷 나쁜 이름이나 그림', vi: '🏷 Tên hoặc hình ảnh xấu' },
    follow:{ en: '👣 Keeps following or bothering me', ko: '👣 계속 따라오거나 괴롭혀요', vi: '👣 Cứ đi theo hoặc làm phiền tôi' },
    other: { en: '❓ Something else', ko: '❓ 기타', vi: '❓ Khác' }
  };
  // Badges from js/me.js (id -> emoji, tier 1-3, ko, en, vi). A badge added to me.js must be added here too, else it is ignored.
  const BADGES = {
    first: ['🕹️', 1, '첫 오락실', 'First Coin', 'Đồng xu đầu tiên'], five: ['🎮', 1, '골고루 탐험가', 'Explorer', 'Nhà thám hiểm'],
    fifteen: ['🌈', 2, '만능 주민', 'All-Rounder', 'Toàn năng'], twentyfive: ['👑', 3, '오락실 정복', 'Arcade Master', 'Bậc thầy trò chơi'],
    flies: ['🪰', 1, '파리 사냥꾼', 'Fly Hunter', 'Thợ săn ruồi'], jump: ['🐸', 2, '높이뛰기 선수', 'High Jumper', 'Vận động viên nhảy cao'],
    balloon: ['🎈', 2, '하늘 여행', 'Sky Trip', 'Du hành bầu trời'], reaction: ['⚡', 2, '번개손', 'Lightning Hands', 'Tay tia chớp'],
    typing: ['⌨️', 2, '타자왕', 'Speed Typer', 'Vua gõ phím'], memory: ['🃏', 2, '기억력 대장', 'Memory Boss', 'Trùm trí nhớ'],
    merge: ['🧩', 2, '합치기 달인', 'Merge Pro', 'Cao thủ ghép'], breaker: ['🧱', 2, '벽돌 부수기', 'Brick Smasher', 'Phá gạch'],
    rhythm: ['🥁', 3, '리듬 천재', 'Rhythm Star', 'Ngôi sao nhịp điệu'], word: ['🔤', 2, '단어 연속 3일', 'Word Streak', 'Chuỗi từ vựng'],
    fortune: ['🥠', 1, '쿠키 7개', 'Cookie Fan', 'Fan bánh may mắn'], four: ['🔴', 2, '개구리 장군', 'Frog General', 'Tướng quân ếch'],
    omok: ['⚫', 3, '오목 고수', 'Omok Master', 'Cao thủ Omok'], yut: ['🎲', 1, '윷놀이 3승', 'Yut Winner', 'Vua Yut'],
    fishing: ['🎣', 2, '물고기 박사', 'Fish Expert', 'Chuyên gia cá'], volley: ['🏐', 3, '배구 챔피언', 'Volley Champ', 'Vô địch bóng chuyền'],
    arena: ['🥊', 2, '도전자', 'Challenger', 'Kẻ thách đấu'], raid: ['🧟', 3, '보스 사냥꾼', 'Boss Hunter', 'Thợ săn trùm'],
    defense: ['🛡️', 2, '마을 수비대', 'Town Guard', 'Vệ binh của làng'], kart: ['🏎️', 1, '카트 우승', 'Kart Winner', 'Nhà vô địch kart'],
    redlight: ['🚦', 1, '얼음 땡', 'Freeze Master', 'Bậc thầy đứng hình'], match: ['🍬', 2, '사탕 왕국', 'Candy Kingdom', 'Vương quốc kẹo'],
    fruckdoku: ['🧠', 3, '퍼즐 박사', 'Puzzle Doctor', 'Tiến sĩ giải đố'], imposter: ['🕵️', 1, '탐정', 'Detective', 'Thám tử'],
    coop: ['🤝', 1, '같이 놀자', 'Team Player', 'Đồng đội'], party: ['🎉', 1, '파티 손님', 'Party Guest', 'Khách dự tiệc']
  };
  const TIER = { 1: '#d39a62', 2: '#c9d3e0', 3: '#ffd23f' };
  const NOT_GAMES = /^(town|arcade|me|stamps|host|tower|library|leader|gallery|calendar|guestbook)$/;   // places, not games
  const KEY = 'valp_profile';
  const GUEST = /^Guest [A-F0-9]{8}$/;

  let o = null, people = [], down = null;
  const shared = new Map();       // lower name -> { b, g } from their presence meta
  const lower = s => String(s || '').toLowerCase();
  const lang = () => VALPLang.get();
  const json = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };

  // ---------- 🔇 hidden people (this device only) ----------
  const MUTE_KEY = 'valp_muted', REP_KEY = 'valp_reported';
  let muteMap = null;              // lower name -> name as written
  function mutes() {
    if (!muteMap) {
      const a = json(MUTE_KEY, []);
      muteMap = new Map((Array.isArray(a) ? a : []).filter(x => typeof x === 'string' && x.length <= 40).slice(-200).map(x => [lower(x), x]));
    }
    return muteMap;
  }
  const muted = name => !!name && mutes().has(lower(name)) && !(o && o.isMe(name));
  function setMuted(name, on) {
    const m = mutes(), k = lower(name);
    const shown = m.get(k) || name;
    m.delete(k);
    if (on) m.set(k, shown);
    while (m.size > 200) m.delete(m.keys().next().value);
    try { localStorage.setItem(MUTE_KEY, JSON.stringify([...m.values()])); } catch (e) { /* private mode: only this visit */ }
    if (o && o.onMute) o.onMute(k, on);
  }

  const badgeOk = id => typeof id === 'string' && Object.prototype.hasOwnProperty.call(BADGES, id);
  const gameInfo = id => (typeof id === 'string' && /^[a-z0-9_]{1,20}$/.test(id) && !NOT_GAMES.test(id) && window.VALPOnline && VALPOnline.game) ? VALPOnline.game(id) : null;
  const badgeName = id => { const b = BADGES[id]; return lang() === 'ko' ? b[2] : lang() === 'vi' ? b[4] : b[3]; };
  const gameName = g => lang() === 'ko' ? g.ko : lang() === 'vi' ? g.vi : g.en;
  const allGames = () => {
    if (!(window.VALPOnline && VALPOnline.game)) return [];
    // the list of known pages lives in online_here.js; ask it for the ids we know about
    return GAME_IDS.map(gameInfo).filter(Boolean);
  };
  const GAME_IDS = ['jump', 'memory', 'flies', 'rhythm', 'typing', 'merge', 'breaker', 'balloon', 'reaction', 'word', 'fortune', 'photo',
    'four', 'omok', 'yut', 'snowball', 'pond', 'quiz', 'draw', 'bingo', 'poker', 'kart', 'bombs', 'blocks', 'ski', 'hop', 'match', 'redlight',
    'defense', 'cook', 'scout', 'fruckdoku', 'volley', 'fishing', 'fight', 'raid'];

  // ---------- my own choice ----------
  const earned = () => (json('valp_me_seen', []) || []).filter(badgeOk);
  function mine() {
    const p = json(KEY, {}) || {};
    const b = badgeOk(p.b) && earned().includes(p.b) ? p.b : '';
    const g = gameInfo(p.g) ? p.g : '';
    return { b, g, auto: g ? '' : lastPlayed() };
  }
  function lastPlayed() {
    const r = json('valp_arcade_recent', []);
    const id = Array.isArray(r) ? r.find(x => gameInfo(x)) : null;
    return id || '';
  }
  // what goes into my 'town-live' presence meta (two short ids, nothing personal)
  function meta() { const m = mine(); return { b: m.b, g: m.g || m.auto }; }
  function seen(m) {
    if (!m || typeof m.name !== 'string') return;
    shared.set(lower(m.name), { b: badgeOk(m.b) ? m.b : '', g: gameInfo(m.g) ? m.g : '' });
  }

  // ---------- tapping a character ----------
  // frame(): remember where people are on screen this frame (list = town.js draw list, toS = world -> screen)
  function frame(toS, list) {
    const z = o.zoom();
    people = [];
    for (const e of list) {
      if (e.npcId) { const [sx, sy] = toS(e.x, e.y); people.push({ npc: e.npcId, sx, sy, z }); continue; }   // townsfolk (js/town_npc.js)
      if (e.pet) {                                                    // a pet (js/town_pet.js): '' = mine, else the owner's key
        const ow = e.owner ? o.others().get(e.owner) : null;
        if (e.owner && !(ow && ow.name)) continue;
        const [sx, sy] = toS(e.x, e.y); people.push({ pet: true, name: ow ? ow.name : o.myName(), me: !ow, sx, sy, z }); continue;
      }
      if (!e.name || !(e.me || e.live || e.resting)) continue;
      const [sx, sy] = toS(e.x, e.y);
      people.push({ name: e.name, me: !!e.me, live: !!e.live, resting: !!e.resting, sx, sy, z });
    }
  }
  // the person under a screen point (body from the feet up to the name tag), nearest first
  function pick(x, y) {
    let best = null, bd = 1e9;
    for (const p of people) {
      // pets are small (16 px): a smaller box, and they win over the owner standing right behind them
      const dx = x - p.sx, top = p.sy - (p.pet ? 18 : 46) * p.z, bot = p.sy + 4 * p.z;
      if (Math.abs(dx) > (p.pet ? 10 : 15) * p.z || y < top || y > bot) continue;
      const d = Math.abs(dx) + Math.abs(y - (p.sy - (p.pet ? 7 : 16) * p.z)) * 0.5 - (p.pet ? 6 * p.z : 0);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }
  function onDown(e) { down = { x: e.clientX, y: e.clientY, at: performance.now(), id: e.pointerId }; }
  function onUp(e) {
    const d = down; down = null;
    if (!d || d.id !== e.pointerId || o.paused()) return;
    if (performance.now() - d.at > 400 || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) return;   // that was a walk, not a tap
    const r = o.cv.getBoundingClientRect();
    const p = pick(e.clientX - r.left, e.clientY - r.top);
    if (!p) return;
    swallowClick();
    if (p.npc) { if (window.VALPNpc && VALPNpc.tap) VALPNpc.tap(p.npc); return; }   // townsfolk: talk
    if (p.pet && p.me && window.VALPPet) return VALPPet.open();                     // my pet: its window
    open(p.name, p);                                                                 // a person (or their pet): their card
  }

  // on phones the browser sends a "click" right after the tap; the window opened by the tap is already showing then,
  // so that click would land on its dark background and close it again at once. Eat that one click.
  function swallowClick() {
    const until = performance.now() + 700;
    const eat = ev => {
      removeEventListener('click', eat, true);
      if (performance.now() < until && ev.target && ev.target.id === 'panel') { ev.stopPropagation(); ev.preventDefault(); }
    };
    addEventListener('click', eat, true);
    setTimeout(() => removeEventListener('click', eat, true), 800);
  }

  // ---------- the card ----------
  function portrait(name) {
    const spr = o.spriteOf(name);
    if (!spr || !spr.img) return '';
    try {
      const F = o.F, c = document.createElement('canvas'); c.width = F; c.height = F;
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
      if (spr.sheet) g.drawImage(spr.img, 0, 0, F, F, 0, 0, F, F);           // facing down, standing
      else g.drawImage(spr.img, 0, 0, spr.img.width, spr.img.height, 0, 0, F, F);
      return c.toDataURL();
    } catch (e) { return ''; }   // a picture from another site can't be read back: just leave it out
  }
  const row = (label, html) => `<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.08)">
      <span class="hint" style="margin:0;min-width:92px">${o.esc(label)}</span><span style="flex:1">${html}</span></div>`;
  const badgeHtml = id => id ? `<span style="font-size:20px">${BADGES[id][0]}</span> <b style="color:${TIER[BADGES[id][1]]}">${o.esc(badgeName(id))}</b>`
    : `<span class="hint" style="margin:0">${o.esc(L(TX.noBadge))}</span>`;
  const gameHtml = (id, auto) => {
    const g = gameInfo(id);
    if (!g) return `<span class="hint" style="margin:0">${o.esc(L(TX.noGame))}</span>`;
    return `<span style="font-size:20px">${g.ic}</span> <b>${o.esc(gameName(g))}</b>${auto ? ` <span class="hint" style="margin:0;font-size:11px">(${o.esc(L(TX.lastGame))})</span>` : ''}`;
  };
  function head(name, img, sub) {
    return `<div style="display:flex;align-items:center;gap:14px;margin-bottom:6px">
      <div style="width:96px;height:96px;border-radius:14px;background:radial-gradient(circle at 50% 40%,#3b4a7a,#1d2340);display:flex;align-items:center;justify-content:center;flex:none">
        ${img ? `<img src="${img}" alt="" width="88" height="88" style="image-rendering:pixelated">` : '<span style="font-size:44px">🙂</span>'}</div>
      <div style="min-width:0"><div style="font-size:18px;font-weight:bold;word-break:break-all">${o.esc(name)}</div>
      <div class="hint" style="margin:2px 0 0">${sub}</div></div></div>`;
  }

  function open(name, where) {
    if (!o || !name) return;
    if (o.isMe(name)) return openMine();
    const k = lower(name), guest = GUEST.test(name);
    const live = o.others().has(k) && o.others().get(k).known;
    const s = live ? shared.get(k) : null;
    const sub = o.esc(L(guest ? TX.guestT : TX.member)) + ' · ' + o.esc(L(live ? TX.inTown : TX.atHome));
    const bio = !guest && o.bios && o.bios[k] ? String(o.bios[k]).slice(0, 200) : '';
    let html = head(name, portrait(name), sub);
    if (bio) html += `<p style="margin:4px 0 8px;white-space:pre-line;font-style:italic">“${o.esc(bio)}”</p>`;
    if (s) {
      html += row(L(TX.badge), badgeHtml(s.b));
      html += row(L(TX.game), gameHtml(s.g));
    } else html += `<p class="hint">${o.esc(L(TX.offline))}</p>`;
    // the friendship heart: built on this device from my own hearts list, shown only to me
    const heart = o.friends() && !guest ? o.friends().homeLine(name) : '';
    if (heart) html += heart.replace('</p>', ` <span style="font-size:11px">(${o.esc(L(TX.heartMine))})</span></p>`);
    const btns = [];
    if (live) btns.push(`<button class="btn" type="button" id="pcWave">${o.esc(L(TX.wave))}</button>`);
    if (live && window.VALPTownOnline && VALPTownOnline.find) btns.push(`<button class="btn ghost" type="button" id="pcFind">${o.esc(L(TX.find))}</button>`);
    if (!guest && !o.isGuest) btns.push(`<a class="btn" id="pcLetter" href="letters.html?to=${encodeURIComponent(name)}">${o.esc(L(TX.letter))}</a>`);
    if (s && s.g) btns.push(`<a class="btn ghost" href="${o.esc(gameInfo(s.g).page)}">${o.esc(L(TX.play))}</a>`);
    if (!guest && o.hasHome && o.hasHome(name)) btns.push(`<button class="btn" type="button" id="pcHome">${o.esc(L(TX.visit))}</button>`);
    html += `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">${btns.join('')}</div>`;
    if (!guest && o.isGuest) html += `<p class="hint">${o.esc(L(TX.guestNoLetter))}</p>`;
    // 🔇 hide / 🚩 report: a quieter row at the bottom
    const mu = muted(name);
    if (mu) html += `<p class="hint" style="margin:10px 0 0">${o.esc(L(TX.mutedNow))}</p>`;
    html += `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,.08)">
      <button class="btn ghost small" type="button" id="pcMute">${o.esc(L(mu ? TX.unmute : TX.mute))}</button>
      <button class="btn ghost small" type="button" id="pcReport">${o.esc(L(TX.report))}</button></div>`;
    o.openPanel(fill(L(TX.card), { name }), html);
    const w = document.getElementById('pcWave');
    if (w) w.onclick = () => { o.closePanel(); o.emote(0); };
    const hv = document.getElementById('pcHome');
    if (hv) hv.onclick = () => { o.closePanel(); o.visitHome(name); };
    const fd = document.getElementById('pcFind');
    if (fd) fd.onclick = () => { o.closePanel(); VALPTownOnline.find(name); };
    document.getElementById('pcMute').onclick = () => { setMuted(name, !muted(name)); open(name, where); };
    document.getElementById('pcReport').onclick = () => openReport(name);
  }

  // ---------- 🚩 report -> leaders' 💬 feedback inbox ----------
  function guestToken() {   // the same token js/feedback.js keeps, so a guest's reports and feedback stay together
    let tk = null;
    try { tk = localStorage.getItem('valp_fb_token'); } catch (e) { /* ignore */ }
    if (!tk || !/^[0-9a-f-]{36}$/.test(tk)) {
      tk = crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (crypto.getRandomValues(new Uint8Array(1))[0] & 15).toString(16));
      try { localStorage.setItem('valp_fb_token', tk); } catch (e) { /* ignore */ }
    }
    return tk;
  }
  const recentReport = name => { const r = json(REP_KEY, {}) || {}; return Date.now() - (+r[lower(name)] || 0) < 10 * 60e3; };
  function markReported(name) {
    const r = json(REP_KEY, {}) || {}, now = Date.now();
    for (const k of Object.keys(r)) if (now - (+r[k] || 0) > 86400e3) delete r[k];   // keep only the last day
    r[lower(name)] = now;
    try { localStorage.setItem(REP_KEY, JSON.stringify(r)); } catch (e) { /* ignore */ }
  }
  // the text the leaders read (kept short: feedback allows 500 characters)
  function reportBody(name, reason, note) {
    const lines = (o.chatOf ? o.chatOf(name) : []).slice(-3).map(m => '  · ' + String(m).slice(0, 60));
    let b = `🚩 REPORT / 신고: ${name}\nReason: ${reason} (${REASONS[reason].ko})`;
    if (note) b += `\nNote: ${note}`;
    if (lines.length) b += `\nTheir recent chat:\n${lines.join('\n')}`;
    return b.slice(0, 500);
  }
  function openReport(name) {
    if (recentReport(name)) { o.openPanel(fill(L(TX.repTitle), { name }), `<p>${o.esc(L(TX.repWait))}</p><button class="btn ghost" type="button" id="rpBack">${o.esc(L(TX.repBack))}</button>`);
      document.getElementById('rpBack').onclick = () => open(name); return; }
    let reason = '';
    const html = `<p style="margin:0 0 6px"><b>${o.esc(L(TX.repWhy))}</b></p>
      <div style="display:flex;flex-direction:column;gap:6px">${Object.keys(REASONS).map(id =>
        `<button class="btn ghost" type="button" data-rr="${id}" style="text-align:left">${o.esc(L(REASONS[id]))}</button>`).join('')}</div>
      <textarea id="rpNote" maxlength="300" rows="3" placeholder="${o.esc(L(TX.repNote))}" style="width:100%;box-sizing:border-box;margin-top:10px;font:inherit;font-size:16px;padding:8px;border-radius:8px"></textarea>
      <label style="display:flex;align-items:center;gap:8px;margin-top:8px;cursor:pointer"><input type="checkbox" id="rpMute" style="width:20px;height:20px;flex:none;margin:0"${muted(name) ? ' checked disabled' : ' checked'}><span style="flex:1;text-align:left">${o.esc(L(TX.repAlso))}</span></label>
      <p class="hint" style="margin:8px 0 0">${o.esc(L(TX.repInfo))}</p>
      <p class="hint" id="rpMsg" style="min-height:1.2em;margin:6px 0 0"></p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">
        <button class="btn ghost" type="button" id="rpBack">${o.esc(L(TX.repBack))}</button>
        <button class="btn" type="button" id="rpSend">${o.esc(L(TX.repSend))}</button></div>`;
    o.openPanel(fill(L(TX.repTitle), { name }), html);
    const body = document.getElementById('panelBody'), msg = document.getElementById('rpMsg'), note = document.getElementById('rpNote');
    note.addEventListener('keydown', e => e.stopPropagation());   // typing here never walks the character or closes the window
    note.addEventListener('keyup', e => e.stopPropagation());
    body.querySelectorAll('[data-rr]').forEach(b => { b.onclick = () => {
      reason = b.dataset.rr;
      body.querySelectorAll('[data-rr]').forEach(x => x.classList.toggle('ghost', x !== b));
      msg.textContent = '';
    }; });
    document.getElementById('rpBack').onclick = () => open(name);
    const send = document.getElementById('rpSend');
    send.onclick = async () => {
      if (!reason) { msg.textContent = L(TX.repPick); return; }
      send.disabled = true; msg.textContent = L(TX.repSending);
      const text = reportBody(name, reason, note.value.replace(/\s+/g, ' ').trim().slice(0, 300));
      try {
        await window.VALP.rpc('submit_feedback', o.isGuest
          ? { p_source: 'town', p_body: text, p_guest_name: o.myName(), p_guest_token: guestToken() }
          : { p_source: 'town', p_body: text });
        markReported(name);
        if (document.getElementById('rpMute').checked && !muted(name)) setMuted(name, true);
        o.openPanel(fill(L(TX.repTitle), { name }), `<p>${o.esc(L(TX.repDone))}</p>${muted(name) ? `<p class="hint">${o.esc(L(TX.mutedNow))}</p>` : ''}
          <button class="btn ghost" type="button" id="rpBack">${o.esc(L(TX.repBack))}</button>`);
        document.getElementById('rpBack').onclick = () => open(name);
      } catch (e) {
        send.disabled = false; msg.textContent = L(TX.repFail) + (e && e.message || e);
      }
    };
  }

  function openMine() {
    const m = mine(), name = o.myName(), got = earned();
    let html = head(name, portrait(name), o.esc(L(o.isGuest ? TX.guestT : TX.member)));
    html += row(L(TX.badge), badgeHtml(m.b));
    html += row(L(TX.game), gameHtml(m.g || m.auto, !m.g && !!m.auto));
    // picking
    html += `<p style="margin:12px 0 4px"><b>${o.esc(L(TX.pickBadge))}</b></p>`;
    if (got.length) {
      html += `<div style="display:flex;flex-wrap:wrap;gap:6px">` + [''].concat(got).map(id =>
        `<button type="button" class="btn${m.b === id ? '' : ' ghost'}" data-pb="${id}" title="${o.esc(id ? badgeName(id) : L(TX.noneB))}" style="min-width:44px;padding:6px 8px">${id ? BADGES[id][0] : '🚫'}</button>`).join('') + `</div>`;
    } else html += `<p class="hint" style="margin:0">${o.esc(L(TX.earnMore))} <a href="me.html">${o.esc(L(TX.openMe))}</a></p>`;
    html += `<p style="margin:12px 0 4px"><b>${o.esc(L(TX.pickGame))}</b></p>
      <select id="pcGame" style="width:100%;padding:8px;border-radius:8px;font-size:15px">
        <option value="">${o.esc(L(TX.autoGame))}</option>
        ${allGames().map(g => `<option value="${g.id}"${m.g === g.id ? ' selected' : ''}>${g.ic} ${o.esc(gameName(g))}</option>`).join('')}
      </select>
      <p class="hint" id="pcSaved" style="min-height:1.2em"></p>
      <p class="hint" style="margin:0">${o.esc(L(TX.meHint))}</p>`;
    const hid = [...mutes().entries()].reverse();
    html += `<p style="margin:14px 0 4px"><b>${o.esc(L(TX.hiddenList))}</b></p>` + (hid.length
      ? `<div style="display:flex;flex-direction:column;gap:4px">${hid.map(([k, nm]) => {
          return `<div style="display:flex;align-items:center;gap:8px"><span style="flex:1;word-break:break-all">${o.esc(nm)}</span>
          <button class="btn ghost small" type="button" data-um="${o.esc(k)}">${o.esc(L(TX.unmute))}</button></div>`; }).join('')}</div>`
      : `<p class="hint" style="margin:0">${o.esc(L(TX.hiddenNone))}</p>`);
    o.openPanel(L(TX.me), html);
    const body = document.getElementById('panelBody');
    body.querySelectorAll('[data-um]').forEach(b => { b.onclick = () => { setMuted(b.dataset.um, false); openMine(); }; });
    body.querySelectorAll('[data-pb]').forEach(b => { b.onclick = () => save({ b: b.dataset.pb }); });
    const sel = document.getElementById('pcGame');
    if (sel) sel.onchange = () => save({ g: sel.value });
  }
  function save(part) {
    const cur = json(KEY, {}) || {};
    const next = { b: badgeOk(cur.b) ? cur.b : '', g: gameInfo(cur.g) ? cur.g : '', ...part };
    if (next.b && !badgeOk(next.b)) next.b = '';
    if (next.g && !gameInfo(next.g)) next.g = '';
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) { /* private mode: only this visit */ }
    o.retrack();
    openMine();
    const s = document.getElementById('pcSaved'); if (s) s.textContent = L(TX.saved);
  }

  function init(opts) {
    o = opts;
    o.cv.addEventListener('pointerdown', onDown);
    o.cv.addEventListener('pointerup', onUp);
    o.cv.addEventListener('pointercancel', () => { down = null; });
    return true;
  }
  const _debug = () => ({ people: people.map(p => ({ name: p.name, npc: p.npc, pet: p.pet, z: p.z, sx: Math.round(p.sx), sy: Math.round(p.sy), me: p.me, live: p.live, resting: p.resting })), shared: [...shared.entries()], mine: mine(), muted: [...mutes().values()] });
  return { init, meta, seen, frame, open: n => open(n), openMine: () => openMine(), pick, muted, setMuted, openReport: n => openReport(n), _debug };
})();
