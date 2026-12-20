// VALP Town - "who is online and where" (접속자 목록), shared by every page.
//
//   js/valp.js loads this file on every page. After the page has been open a few seconds, it joins ONE
//   Supabase realtime presence channel 'valp-online' and says: my name, my character, which page I am on
//   (town, poker, omok ...) and, for online games, the room I am in. The town (js/town_online.js) reads the list.
//
//   Network diet (see valp-infra-plan): presence only, no broadcast messages and no timers that send.
//     - Joins 4 s after the page opens, so a quick page hop costs nothing.
//     - A hidden tab leaves after 90 s and comes back when shown again.
//     - Entering / leaving a game room updates once (at most every 5 s).
//   Supabase sends each join / leave to everyone on the channel: about 2 x (people online) messages per page visit.
//
//   window.VALPOnline: list() -> [{ n, c, g, r, at, guest }], onChange(fn), page, ready().
//   Game info for a page id: VALPOnline.game(id) -> { ic, en, ko, vi, kind } (kind: together | solo | tool | town).
window.VALPOnline = (() => {
  // page id -> [emoji, English, Korean, Tiếng Việt or '', kind]
  const G = {
    town: ['🏘️', 'VALP Town', '발프 타운', 'Thị trấn VALP', 'town'], arcade: ['🕹️', 'Arcade', '오락실', 'Khu trò chơi', 'tool'],
    poker: ['🃏', "VALP Hold'em", 'VALP 홀덤', '', 'together'], kart: ['🏎️', 'VALP Kart', '발프 카트', '', 'together'],
    bombs: ['💣', 'Boom Berry Maze', '펑펑 열매 미로', '', 'together'], blocks: ['🟦', 'VALP Blocks', '발프 블록', 'Khối VALP', 'solo'],
    ski: ['⛷️', 'Snow Slope', '눈썰매 스키', 'Dốc tuyết', 'solo'], hop: ['🐸', 'Road Hop', '폴짝 건너기', 'Nhảy qua đường', 'solo'],
    match: ['🍬', 'VALP Match 3', '발프 3매치', 'VALP Ghép 3', 'solo'], redlight: ['🚦', 'Red Light, Green Light', '무궁화 꽃이 피었습니다', 'Đèn đỏ, đèn xanh', 'together'],
    defense: ['🛡️', 'VALP Defense', '발프 디펜스', 'Phòng thủ VALP', 'solo'], cook: ['🍳', 'VALP Diner', '발프 식당', 'Quán ăn VALP', 'together'],
    jump: ['🐸', 'Fruckee Jump', '프럭키 점프', 'Fruckee Nhảy', 'solo'], memory: ['🃏', 'Match the Pairs', '캐릭터 짝맞추기', 'Lật hình tìm cặp', 'solo'],
    flies: ['🪰', 'Fly Catcher', '파리 잡기', 'Bắt ruồi', 'solo'], rhythm: ['🥁', 'Rhythm Tap', '리듬 탭', 'Gõ theo nhịp', 'solo'],
    typing: ['⌨️', 'Typing Race', '타자 레이스', 'Đua gõ phím', 'together'], merge: ['🧩', 'VALP Merge', '발프 합치기', 'VALP Gộp', 'solo'],
    breaker: ['🧱', 'Tower Breaker', '타워 브레이커', 'Phá tháp', 'solo'], balloon: ['🎈', 'Balloon Bunny', '풍선 토끼', '', 'solo'],
    reaction: ['⚡', 'Reaction Test', '반응속도', '', 'solo'], four: ['🔴', 'Frog Four', '개구리 사목', '', 'together'],
    omok: ['⚫', 'Omok', '오목', 'Cờ caro', 'together'], yut: ['🎲', 'Yut Nori', '윷놀이', '', 'together'],
    snowball: ['❄️', 'Snowball Fight', '눈싸움', 'Ném tuyết', 'together'], pond: ['🛡️', 'Guard the Pond', '연못 지키기', '', 'together'],
    quiz: ['❓', 'VALP Quiz', '발프 퀴즈', '', 'together'], draw: ['🎨', 'Draw & Guess', '그림 맞히기', '', 'together'],
    bingo: ['🔢', 'Bingo Night', '빙고 나이트', '', 'together'], word: ['🔤', 'Word of the Day', '오늘의 단어', '', 'solo'],
    fortune: ['🥠', "Today's Fortune", '오늘의 운세', '', 'tool'], photo: ['📸', 'Photo Booth', '포토부스', '', 'tool'],
    guestbook: ['📖', 'Guestbook', '방명록', 'Sổ lưu bút', 'tool'], gallery: ['👥', 'Resident Book', '주민 도감', '', 'tool'],
    calendar: ['📅', 'Event Calendar', '행사 달력', 'Lịch sự kiện', 'tool'], me: ['🏅', 'My Badges', '내 배지', 'Huy hiệu của tôi', 'tool'],
    stamps: ['📮', 'Stamp Card', '출석 도장', '', 'tool'], host: ['🎤', 'Host Kit', 'VALP 나이트 진행 도구', '', 'tool'], tournament: ['🏆', 'Tournament', '토너먼트', '', 'tool'],
    scout: ['🕹️', 'Scout Survivor', '스카우트 서바이버', '', 'solo'], fruckdoku: ['🐸', 'Fruckdoku', '프럭도쿠', '', 'solo'],
    volley: ['🏐', 'Zombie Volley', '좀비 배구', '', 'together'], fishing: ['🎣', 'Fishing', '낚시', 'Câu cá', 'solo'],
    fight: ['🥊', 'Arena', '아레나', 'Đấu trường', 'together'], raid: ['🧟‍♂️', 'Frank Boss Raid', '프랭크 보스 레이드', '', 'together'],
    tower: ['🏰', 'VALP Tower', 'VALP 타워', 'Tháp VALP', 'tool'], library: ['📚', 'Library', '도서관', 'Thư viện', 'tool'],
    leader: ['👑', 'Leader page', '리더 페이지', '', 'tool']
  };
  const game = id => {
    const g = G[id]; if (!g) return null;
    return { id, ic: g[0], en: g[1], ko: g[2], vi: g[3] || g[1], kind: g[4], page: id + '.html' };
  };
  const SKIP = /^(index|login|walk_preview|valp_house)$/;        // pages where nobody is "somewhere" yet
  const file = (location.pathname.split('/').pop() || 'index.html').replace(/\.html?$/, '') || 'index';
  const page = /^[a-z0-9_]{1,20}$/.test(file) ? file : 'index';
  const JOIN_DELAY = 4000, HIDE_LEAVE = 90000, ROOM_GAP = 5000;

  let ch = null, me = null, room = null, tracked = false, ready = false, hideTimer = 0, roomTimer = 0, lastTrack = 0;
  let list = [];
  const subs = new Set();
  const changed = () => { for (const f of subs) { try { f(list); } catch (e) { /* a listener's own problem */ } } };

  function readState() {
    const out = [], seen = new Set();
    let st = {}; try { st = ch.presenceState() || {}; } catch (e) { /* none */ }
    for (const arr of Object.values(st)) {
      // one person can have two tabs: keep the newest
      const m = (arr || []).filter(x => x && typeof x.n === 'string').sort((a, b) => (b.at || 0) - (a.at || 0))[0];
      if (!m) continue;
      const k = m.n.toLowerCase(); if (seen.has(k)) continue; seen.add(k);
      out.push({ n: m.n.slice(0, 24), c: typeof m.c === 'string' ? m.c : '', g: G[m.g] ? m.g : 'other', r: typeof m.r === 'string' ? m.r.slice(0, 40) : null,
        at: +m.at || 0, guest: /^Guest [A-F0-9]{8}$/.test(m.n) });
    }
    list = out; changed();
  }
  function payload() { return { n: me.game_name, c: me.character_id || '', g: page, r: room, at: Date.now() }; }
  function track() {
    if (!ready || document.hidden) return;
    lastTrack = Date.now(); tracked = true;
    ch.track(payload()).catch(() => {});
  }
  function untrack() {
    if (!ready || !tracked) return;
    tracked = false; ch.untrack().catch(() => {});
  }
  // games name their room channels '<game>-room-<id>': notice that, so friends see which room you are in
  function watchRooms(sb) {
    if (!sb || typeof sb.channel !== 'function' || sb.__valpOnlineWatch) return;
    const orig = sb.channel.bind(sb);
    sb.__valpOnlineWatch = true;
    sb.channel = function (name, opts) {
      const c = orig(name, opts);
      const m = typeof name === 'string' && /^[a-z]+-room-(.{1,40})$/.exec(name);
      if (m && c) {
        setRoom(m[1]);
        if (typeof c.unsubscribe === 'function') {
          const un = c.unsubscribe.bind(c);
          c.unsubscribe = (...a) => { if (room === m[1]) setRoom(null); return un(...a); };
        }
        c.__valpRoom = m[1];
      }
      return c;
    };
    if (typeof sb.removeChannel === 'function') {
      const rm = sb.removeChannel.bind(sb);
      sb.removeChannel = c => {
        try { const r = c && (c.__valpRoom || (/-room-(.{1,40})$/.exec(String(c.subTopic || c.topic || '')) || [])[1]); if (r && room === r) setRoom(null); } catch (e) { /* fine */ }
        return rm(c);
      };
    }
  }
  function setRoom(r) {
    if (r === room) return;
    room = r;
    if (!ready) return;
    clearTimeout(roomTimer);
    roomTimer = setTimeout(track, Math.max(0, ROOM_GAP - (Date.now() - lastTrack)));
  }

  async function start() {
    if (SKIP.test(page) || !window.VALP || !VALP.sb || VALP.sb.offline) return;
    try { me = await VALP.getPlayer(); } catch (e) { me = null; }
    if (!me || !me.game_name) return;
    ch = VALP.sb.channel('valp-online', { config: { presence: { key: me.game_name } } });
    ch.on('presence', { event: 'sync' }, readState)
      .subscribe(st => {
        if (st !== 'SUBSCRIBED') return;
        ready = true; track();
      });
  }
  document.addEventListener('visibilitychange', () => {
    clearTimeout(hideTimer);
    if (document.hidden) hideTimer = setTimeout(untrack, HIDE_LEAVE);
    else if (ready && !tracked) track();
  });

  if (window.VALP && VALP.sb) watchRooms(VALP.sb);
  setTimeout(() => { start().catch(() => {}); }, JOIN_DELAY);

  return {
    page, game,
    list: () => list.slice(),
    me: () => me,
    ready: () => ready,
    onChange(fn) { subs.add(fn); return () => subs.delete(fn); }
  };
})();
