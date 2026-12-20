// VALP Town - 🏆 Tournament bracket (tournament.html), 2026-12-21.
//   For the R4/R5 who run an event (opened from 🎤 host.html). No network, no login: everything is saved on this device.
//   Setup: name, one game for every match (omok / four / kart / cards, or "other" = no link), 4-32 player names, 3rd-place match.
//   Bracket: single elimination. The list order is the seeding (1 vs 16, 8 vs 9, ...), so top names meet last; when the
//     number is not a power of two the top names get a bye in round 1 (never two byes in one match).
//   Each ready match gets a room link  game.html?room=t<id>r<round>m<match>&vs=A|B&lbl=...  that js/room_link.js
//     turns into one shared room for exactly those two players. Copy it per match or all ready matches at once (ko/en/vi).
//   Results: tap the winner's name. Tap it again to undo. A match whose result is already used by a later match is locked
//     until that later result is undone (so nothing changes silently).
//   Final decided -> full-screen winner celebration (confetti, fanfare, podium, copy results).
//   Keys: localStorage valp_tour (the tournament), valp_tour_copylang (copy language).
(() => {
  const L = window.VALPLang;
  const T = (k, v) => L.t(k, v);
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = 'valp_tour', LANG_KEY = 'valp_tour_copylang';
  const MIN = 4, MAX = 32;

  const GAMES = {
    omok: { page: 'omok.html', ico: '⚫', en: 'Omok', ko: '오목', vi: 'Cờ caro' },
    four: { page: 'four.html', ico: '🔴', en: 'Frog Four', ko: '개구리 사목', vi: 'Ếch Bốn' },
    kart: { page: 'kart.html', ico: '🏎️', en: 'VALP Kart', ko: 'VALP 카트', vi: 'VALP Kart' },
    cards: { page: 'cards.html', ico: '🎴', en: 'Card Clash', ko: '카드 대결', vi: 'Đấu thẻ' },
    other: { page: null, ico: '✋', en: 'Other game', ko: '다른 게임', vi: 'Trò khác' }
  };
  const TX = {
    en: {
      'tn.back': '⬅ Town', 'tn.host': '🎤 Host Kit', 'tn.arcade': '🕹️ Arcade',
      'tn.title': 'VALP Tournament', 'tn.tagline': 'Make a bracket for 4 to 32 players, send each match its own room link, tap the winners, and crown the champion.',
      'tn.setupTitle': '1. Tournament', 'tn.name': 'Name', 'tn.defName': 'VALP Cup', 'tn.gameHint': 'Game for every match (each match gets its own room link):',
      'tn.third': 'Play a match for 3rd place', 'tn.playersTitle': '2. Players',
      'tn.playersHint': "One name per line, 4 to 32 players. Write each player's town name exactly, so the room link knows who is who. The order is the seeding: the first names meet each other last. If the number is not 8, 16 or 32, the first names get a free pass (bye) in round 1.",
      'tn.shuffle': '🔀 Shuffle', 'tn.clear': '🧹 Clear', 'tn.make': '🏆 Make the bracket', 'tn.backPlay': '↩ Back to the bracket',
      'tn.count': '{n} players', 'tn.countBye': '{n} players · {b} bye(s) in round 1', 'tn.tooFew': 'Need at least 4 players ({n} now).', 'tn.tooMany': 'At most 32 players ({n} now).',
      'tn.dups': 'Same name twice: {names}', 'tn.replaceAsk': 'Results so far will be cleared. Tap again to make the new bracket.',
      'tn.copyLang': 'Copy in', 'tn.edit': '✏️ Players / game', 'tn.new': '🆕 New tournament', 'tn.newAsk': 'Tap again to throw this tournament away.',
      'tn.party': '🎉 Winner screen', 'tn.copyRes': '📋 Results so far', 'tn.next': '▶ Ready to play', 'tn.copyNext': '📋 All room links', 'tn.bracket': '🗂️ Bracket',
      'tn.sub': '{game} · {n} players · {done}/{all} matches done',
      'tn.nextHint': 'Send each pair its link. Both players open it and land in the same room. Then tap the winner here.',
      'tn.nextHintOther': 'Play each match your way, then tap the winner here.', 'tn.nextNone': 'No match is ready right now.', 'tn.nextDone': 'All matches are done! 🎉',
      'tn.tbd': 'waiting...', 'tn.bye': '(bye)', 'tn.open': '↗ Room', 'tn.copy': '📋 Link', 'tn.undo': '↩ Undo',
      'tn.locked': 'Undo the next match of these players first.', 'tn.won': '{name} goes through!',
      'tn.final': 'Final', 'tn.semi': 'Semi-final', 'tn.quarter': 'Quarter-final', 'tn.rOf': 'Round of {n}', 'tn.thirdM': '3rd place', 'tn.champCol': 'Champion',
      'tn.champ': 'CHAMPION', 'tn.copyWin': '📋 Copy results', 'tn.again': '🎉 Again', 'tn.close': '✕ Close',
      'tn.copied': 'Copied! Paste it in the chat.', 'tn.copyFail': 'Could not copy. Select the text and copy it by hand.', 'tn.nothing': 'Nothing to copy yet.',
      'tn.newTour': 'New tournament: fill in the names.'
    },
    ko: {
      'tn.back': '⬅ 마을', 'tn.host': '🎤 진행 도구', 'tn.arcade': '🕹️ 오락실',
      'tn.title': 'VALP 토너먼트', 'tn.tagline': '4~32명 대진표를 만들고, 경기마다 방 링크를 보내고, 이긴 사람을 누르면 우승자가 나와요.',
      'tn.setupTitle': '1. 대회', 'tn.name': '이름', 'tn.defName': 'VALP 컵', 'tn.gameHint': '모든 경기에 쓸 게임 (경기마다 방 링크가 따로 생겨요):',
      'tn.third': '3·4위전도 하기', 'tn.playersTitle': '2. 선수',
      'tn.playersHint': '한 줄에 한 명, 4~32명. 마을 이름을 정확히 적어야 방 링크가 누가 누군지 알아요. 적은 순서가 시드예요: 위쪽 이름끼리는 마지막에 만나요. 8, 16, 32명이 아니면 위쪽 이름이 1라운드를 부전승(그냥 통과)해요.',
      'tn.shuffle': '🔀 섞기', 'tn.clear': '🧹 지우기', 'tn.make': '🏆 대진표 만들기', 'tn.backPlay': '↩ 대진표로 돌아가기',
      'tn.count': '{n}명', 'tn.countBye': '{n}명 · 1라운드 부전승 {b}명', 'tn.tooFew': '4명 이상 필요해요 (지금 {n}명).', 'tn.tooMany': '32명까지예요 (지금 {n}명).',
      'tn.dups': '같은 이름이 두 번: {names}', 'tn.replaceAsk': '지금까지 결과가 지워져요. 한 번 더 누르면 새 대진표를 만들어요.',
      'tn.copyLang': '복사 언어', 'tn.edit': '✏️ 선수 / 게임', 'tn.new': '🆕 새 대회', 'tn.newAsk': '한 번 더 누르면 이 대회를 지워요.',
      'tn.party': '🎉 우승 화면', 'tn.copyRes': '📋 지금까지 결과', 'tn.next': '▶ 지금 할 경기', 'tn.copyNext': '📋 방 링크 모두', 'tn.bracket': '🗂️ 대진표',
      'tn.sub': '{game} · {n}명 · {done}/{all} 경기 끝',
      'tn.nextHint': '두 선수에게 링크를 보내 주세요. 둘 다 열면 같은 방에 들어가요. 끝나면 여기서 이긴 사람을 눌러요.',
      'tn.nextHintOther': '경기를 하고 여기서 이긴 사람을 눌러요.', 'tn.nextNone': '지금 할 수 있는 경기가 없어요.', 'tn.nextDone': '모든 경기가 끝났어요! 🎉',
      'tn.tbd': '기다리는 중...', 'tn.bye': '(부전승)', 'tn.open': '↗ 방', 'tn.copy': '📋 링크', 'tn.undo': '↩ 취소',
      'tn.locked': '이 선수들의 다음 경기 결과를 먼저 취소해 주세요.', 'tn.won': '{name} 다음 라운드 진출!',
      'tn.final': '결승', 'tn.semi': '준결승', 'tn.quarter': '8강', 'tn.rOf': '{n}강', 'tn.thirdM': '3·4위전', 'tn.champCol': '우승',
      'tn.champ': '우승', 'tn.copyWin': '📋 결과 복사', 'tn.again': '🎉 한 번 더', 'tn.close': '✕ 닫기',
      'tn.copied': '복사했어요! 채팅에 붙여 넣으세요.', 'tn.copyFail': '복사가 안 됐어요. 글을 직접 선택해서 복사해 주세요.', 'tn.nothing': '아직 복사할 게 없어요.',
      'tn.newTour': '새 대회: 이름을 적어 주세요.'
    },
    vi: {
      'tn.back': '⬅ Thị trấn', 'tn.host': '🎤 Bộ dẫn', 'tn.arcade': '🕹️ Trò chơi',
      'tn.title': 'Giải đấu VALP', 'tn.tagline': 'Tạo nhánh đấu cho 4 đến 32 người, gửi link phòng cho từng trận, bấm người thắng và tìm ra nhà vô địch.',
      'tn.setupTitle': '1. Giải đấu', 'tn.name': 'Tên', 'tn.defName': 'Cúp VALP', 'tn.gameHint': 'Trò chơi cho mọi trận (mỗi trận có link phòng riêng):',
      'tn.third': 'Có trận tranh hạng 3', 'tn.playersTitle': '2. Người chơi',
      'tn.playersHint': 'Mỗi dòng một tên, 4 đến 32 người. Ghi đúng tên trong thị trấn để link phòng biết ai là ai. Thứ tự là hạt giống: những tên đầu gặp nhau cuối cùng. Nếu không phải 8, 16 hay 32 người, những tên đầu được miễn vòng 1.',
      'tn.shuffle': '🔀 Xáo trộn', 'tn.clear': '🧹 Xoá', 'tn.make': '🏆 Tạo nhánh đấu', 'tn.backPlay': '↩ Quay lại nhánh đấu',
      'tn.count': '{n} người', 'tn.countBye': '{n} người · {b} người miễn vòng 1', 'tn.tooFew': 'Cần ít nhất 4 người (hiện {n}).', 'tn.tooMany': 'Tối đa 32 người (hiện {n}).',
      'tn.dups': 'Trùng tên: {names}', 'tn.replaceAsk': 'Kết quả hiện tại sẽ bị xoá. Bấm lần nữa để tạo nhánh đấu mới.',
      'tn.copyLang': 'Sao chép bằng', 'tn.edit': '✏️ Người chơi / trò', 'tn.new': '🆕 Giải mới', 'tn.newAsk': 'Bấm lần nữa để bỏ giải đấu này.',
      'tn.party': '🎉 Màn hình vô địch', 'tn.copyRes': '📋 Kết quả hiện tại', 'tn.next': '▶ Trận sẵn sàng', 'tn.copyNext': '📋 Tất cả link phòng', 'tn.bracket': '🗂️ Nhánh đấu',
      'tn.sub': '{game} · {n} người · {done}/{all} trận xong',
      'tn.nextHint': 'Gửi link cho từng cặp. Cả hai mở link sẽ vào cùng một phòng. Xong thì bấm người thắng ở đây.',
      'tn.nextHintOther': 'Chơi từng trận, rồi bấm người thắng ở đây.', 'tn.nextNone': 'Hiện chưa có trận nào sẵn sàng.', 'tn.nextDone': 'Tất cả các trận đã xong! 🎉',
      'tn.tbd': 'đang chờ...', 'tn.bye': '(miễn)', 'tn.open': '↗ Phòng', 'tn.copy': '📋 Link', 'tn.undo': '↩ Huỷ',
      'tn.locked': 'Hãy huỷ kết quả trận sau của hai người này trước.', 'tn.won': '{name} đi tiếp!',
      'tn.final': 'Chung kết', 'tn.semi': 'Bán kết', 'tn.quarter': 'Tứ kết', 'tn.rOf': 'Vòng {n}', 'tn.thirdM': 'Tranh hạng 3', 'tn.champCol': 'Vô địch',
      'tn.champ': 'VÔ ĐỊCH', 'tn.copyWin': '📋 Sao chép kết quả', 'tn.again': '🎉 Lần nữa', 'tn.close': '✕ Đóng',
      'tn.copied': 'Đã sao chép! Dán vào chat nhé.', 'tn.copyFail': 'Không sao chép được. Hãy tự chọn chữ và sao chép.', 'tn.nothing': 'Chưa có gì để sao chép.',
      'tn.newTour': 'Giải mới: hãy điền tên người chơi.'
    }
  };
  L.add(TX);
  // text in a chosen language (for copying), not the page language
  const TL = (lang, k, v) => String((TX[lang] && TX[lang][k]) || TX.en[k] || k).replace(/\{(\w+)\}/g, (m, n) => (v && v[n] != null ? v[n] : m));
  const curLang = () => { const l = L.get ? L.get() : 'en'; return ['ko', 'vi'].includes(l) ? l : 'en'; };
  const gameName = (g, lang) => (GAMES[g] || GAMES.other)[lang || curLang()] || GAMES[g].en;

  // ---------- state ----------
  // S = { v, id, name, game, third, players: [names], res: [[winner index or null per match] per round], thirdRes, party, created }
  let S = null;
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1 && Array.isArray(s.players)) S = s; } catch (e) { S = null; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } }
  const newId = () => { const A = 'abcdefghjkmnpqrstuvwxyz23456789'; let s = ''; for (let i = 0; i < 4; i++) s += A[Math.floor(Math.random() * A.length)]; return s; };

  const pow2 = n => { let s = 2; while (s < n) s *= 2; return s; };
  // seed order for a bracket of size N: [1, N, N/2+... ] so seed 1 and 2 meet only in the final
  function seedOrder(N) {
    let o = [1, 2];
    while (o.length < N) { const m = o.length * 2 + 1; o = o.flatMap(s => [s, m - s]); }
    return o;
  }

  // Everything shown is worked out from players + results. Player = index, null = bye, -1 = not known yet.
  function derive() {
    const n = S.players.length, size = pow2(n), R = Math.log2(size);
    const order = seedOrder(size);
    const rounds = [];
    let changed = false;
    for (let r = 0; r < R; r++) {
      const cnt = size >> (r + 1), list = [];
      if (!Array.isArray(S.res[r])) { S.res[r] = []; }
      for (let m = 0; m < cnt; m++) {
        let a, b;
        if (r === 0) { a = order[2 * m] <= n ? order[2 * m] - 1 : null; b = order[2 * m + 1] <= n ? order[2 * m + 1] - 1 : null; }
        else { a = rounds[r - 1][2 * m].w; b = rounds[r - 1][2 * m + 1].w; }
        let w = -1, bye = false;
        if (a === -1 || b === -1) w = -1;
        else if (a === null && b === null) w = null;
        else if (b === null) { w = a; bye = true; }
        else if (a === null) { w = b; bye = true; }
        else {
          const st = S.res[r][m];
          if (st === a || st === b) w = st;
          else if (st != null) { S.res[r][m] = null; changed = true; }
        }
        if (bye && S.res[r][m] != null) { S.res[r][m] = null; changed = true; }
        list.push({ r, m, a, b, w, bye, ready: a >= 0 && b >= 0 && w === -1 });
      }
      rounds.push(list);
    }
    let third = null;
    if (S.third && R >= 2) {
      const lose = x => (x.w >= 0 && x.a >= 0 && x.b >= 0 ? (x.w === x.a ? x.b : x.a) : (x.bye ? null : -1));
      const semi = rounds[R - 2];
      const a = lose(semi[0]), b = lose(semi[1]);
      let w = -1;
      if (a >= 0 && b >= 0) { if (S.thirdRes === a || S.thirdRes === b) w = S.thirdRes; else if (S.thirdRes != null) { S.thirdRes = null; changed = true; } }
      else if (a >= 0 && b === null) w = a;
      else if (b >= 0 && a === null) w = b;
      third = { r: 'p', m: 0, a, b, w, bye: false, ready: a >= 0 && b >= 0 && w === -1, third: true };
    }
    if (changed) save();
    const fin = rounds[R - 1][0];
    return { n, size, R, rounds, third, champ: fin.w >= 0 ? fin.w : -1, fin };
  }
  const allMatches = D => D.rounds.flat().filter(x => !x.bye).concat(D.third && !(D.third.a === null || D.third.b === null) ? [D.third] : []);

  function roundName(D, r, lang) {
    if (r === 'p') return TL(lang, 'tn.thirdM');
    const left = D.size >> r;   // players in this round
    if (left === 2) return TL(lang, 'tn.final');
    if (left === 4) return TL(lang, 'tn.semi');
    if (left === 8) return TL(lang, 'tn.quarter');
    return TL(lang, 'tn.rOf', { n: left });
  }
  function matchLabel(D, x, lang) {
    const cnt = x.r === 'p' ? 1 : D.rounds[x.r].length;
    return roundName(D, x.r, lang) + (cnt > 1 ? ' ' + (x.m + 1) : '');
  }
  const pname = i => (i >= 0 ? S.players[i] : '');
  function roomLink(D, x, lang) {
    const g = GAMES[S.game];
    if (!g || !g.page || x.a < 0 || x.b < 0) return '';
    const u = new URL(g.page, location.href);
    u.search = '';
    u.searchParams.set('room', 't' + S.id + (x.r === 'p' ? 'p3' : 'r' + (x.r + 1) + 'm' + (x.m + 1)));
    u.searchParams.set('vs', pname(x.a) + '|' + pname(x.b));
    u.searchParams.set('lbl', matchLabel(D, x, lang || 'en'));
    return u.href;
  }
  function inviteText(D, x, lang) {
    const g = GAMES[S.game] || GAMES.other;
    const head = `🏆 ${S.name} · ${matchLabel(D, x, lang)}\n${pname(x.a)} vs ${pname(x.b)}`;
    const link = roomLink(D, x, lang);
    if (!link) return head;
    const how = { en: 'Both players open the link: you land in the same room.', ko: '두 선수 모두 링크를 열면 같은 방에 들어가요.', vi: 'Cả hai mở link sẽ vào cùng một phòng.' }[lang];
    return `${head}\n${g.ico} ${gameName(S.game, lang)}: ${link}\n${how}`;
  }
  const langs = () => { const v = $('pLang').value; return v === 'all' ? ['ko', 'en', 'vi'] : [v]; };

  // ---------- setup ----------
  let gamePick = 'omok';
  function drawGames() {
    $('games').innerHTML = Object.keys(GAMES).map(k => `<button type="button" data-g="${k}" class="${k === gamePick ? 'on' : ''}">${GAMES[k].ico} ${esc(gameName(k))}</button>`).join('');
    $('games').querySelectorAll('button').forEach(b => { b.onclick = () => { gamePick = b.dataset.g; drawGames(); }; });
  }
  function readNames() {
    const seen = new Map(), dups = [], out = [];
    $('tPlayers').value.split(/\r?\n/).map(s => s.replace(/[|]/g, '').trim().slice(0, 24)).filter(Boolean).forEach(s => {
      const k = s.toLowerCase();
      if (seen.has(k)) { if (!dups.includes(s)) dups.push(s); return; }
      seen.set(k, 1); out.push(s);
    });
    return { names: out, dups };
  }
  function drawCount() {
    const { names, dups } = readNames(), n = names.length, el = $('tCount');
    let txt, ok = false;
    if (n < MIN) txt = T('tn.tooFew', { n });
    else if (n > MAX) txt = T('tn.tooMany', { n });
    else { ok = true; const b = pow2(n) - n; txt = b ? T('tn.countBye', { n, b }) : T('tn.count', { n }); }
    if (dups.length) txt += ' · ' + T('tn.dups', { names: dups.join(', ') });
    el.textContent = txt; el.className = 'count ' + (ok ? 'ok' : 'bad');
    $('tMake').disabled = !ok;
  }
  function showSetup(fromPlay) {
    $('play').hidden = true; $('setup').hidden = false;
    $('tBackPlay').hidden = !(fromPlay && S);
    if (S && fromPlay) { $('tName').value = S.name; gamePick = S.game; $('tThird').checked = !!S.third; $('tPlayers').value = S.players.join('\n'); }
    else if (!$('tName').value) $('tName').value = T('tn.defName');
    armMake = 0; drawGames(); drawCount();
  }
  $('tPlayers').addEventListener('input', drawCount);
  $('tShuffle').onclick = () => {
    const { names } = readNames();
    for (let i = names.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [names[i], names[j]] = [names[j], names[i]]; }
    $('tPlayers').value = names.join('\n'); drawCount();
  };
  $('tClear').onclick = () => { $('tPlayers').value = ''; drawCount(); $('tPlayers').focus(); };
  $('tBackPlay').onclick = () => showPlay();
  let armMake = 0;
  $('tMake').onclick = () => {
    const { names } = readNames();
    if (names.length < MIN || names.length > MAX) return;
    const hasResults = S && (S.res.some(r => r && r.some(w => w != null)) || S.thirdRes != null);
    const same = S && names.join('\n') === S.players.join('\n');
    if (hasResults && !same && Date.now() - armMake > 4000) { armMake = Date.now(); toast(T('tn.replaceAsk')); return; }
    const name = ($('tName').value.trim() || T('tn.defName')).slice(0, 40);
    if (S && same) { S.name = name; S.game = gamePick; S.third = $('tThird').checked; }
    else S = { v: 1, id: S ? S.id : newId(), name, game: gamePick, third: $('tThird').checked, players: names, res: [], thirdRes: null, party: false, created: Date.now() };
    if (!same && S) S.id = newId();   // new names = new room ids, so old links never mix in
    save(); showPlay();
  };

  // ---------- play ----------
  function card(D, x, big) {
    const side = (p, other) => {
      if (p === -1) return `<button class="pl tbd" type="button" disabled><span>${esc(T('tn.tbd'))}</span></button>`;
      if (p === null) return `<button class="pl bye" type="button" disabled><span>${esc(T('tn.bye'))}</span></button>`;
      const cls = x.w === p ? 'win' : (x.w >= 0 ? 'lose' : '');
      const can = !x.bye && other !== null && other !== -1;
      return `<button class="pl ${cls}" type="button" data-r="${x.r}" data-m="${x.m}" data-p="${p}" ${can ? '' : 'disabled'}><span>${x.w === p ? '🏆 ' : ''}${esc(pname(p))}</span></button>`;
    };
    const link = x.ready ? roomLink(D, x, curLang()) : '';
    const acts = [];
    if (link) acts.push(`<a class="btn small gold" href="${esc(link)}" target="_blank" rel="noopener">${esc(T('tn.open'))}</a>`, `<button class="btn small" type="button" data-copy="${x.r}:${x.m}">${esc(T('tn.copy'))}</button>`);
    if (x.w >= 0 && !x.bye && x.a >= 0 && x.b >= 0) acts.push(`<button class="btn small ghost" type="button" data-undo="${x.r}:${x.m}">${esc(T('tn.undo'))}</button>`);
    const g = GAMES[S.game] || GAMES.other;
    return `<div class="mt ${x.ready ? 'ready' : ''} ${x.w >= 0 ? 'done' : ''}">
      <div class="mh"><span>${esc(matchLabel(D, x, curLang()))}</span><span>${x.ready ? g.ico : ''}</span></div>
      ${side(x.a, x.b)}${side(x.b, x.a)}
      ${acts.length && (big || x.w >= 0 || link) ? `<div class="ma">${acts.join('')}</div>` : ''}</div>`;
  }
  let D = null;
  function showPlay() { $('setup').hidden = true; $('play').hidden = false; drawPlay(); }
  function drawPlay() {
    if (!S) return;
    D = derive();
    const all = allMatches(D), done = all.filter(x => x.w >= 0).length;
    $('pTitle').textContent = '🏆 ' + S.name;
    $('pSub').textContent = T('tn.sub', { game: (GAMES[S.game] || GAMES.other).ico + ' ' + gameName(S.game), n: D.n, done, all: all.length });
    $('pBar').style.width = (all.length ? (100 * done / all.length) : 0) + '%';
    $('pParty').hidden = D.champ < 0;
    // ready to play
    const ready = all.filter(x => x.ready);
    $('next').innerHTML = ready.map(x => card(D, x, true)).join('');
    $('nextHint').textContent = ready.length ? T(GAMES[S.game] && GAMES[S.game].page ? 'tn.nextHint' : 'tn.nextHintOther') : T(done === all.length ? 'tn.nextDone' : 'tn.nextNone');
    $('pCopyNext').hidden = !(ready.length && GAMES[S.game] && GAMES[S.game].page);
    // bracket columns
    let html = D.rounds.map((list, r) => `<div class="col"><h3>${esc(roundName(D, r, curLang()))}</h3><div class="ms">${list.map(x => card(D, x, false)).join('')}</div></div>`).join('');
    html += `<div class="col champ"><h3>${esc(T('tn.champCol'))}</h3><div class="ms" style="justify-content:center"><div class="champBox"><div class="cup">🏆</div><div>${D.champ >= 0 ? esc(pname(D.champ)) : '?'}</div></div></div></div>`;
    $('bracket').innerHTML = html;
    $('thirdWrap').innerHTML = D.third ? `<div style="max-width:260px;margin-top:10px">${card(D, D.third, false)}</div>` : '';
    wire($('play'));
  }
  function find(r, m) { return r === 'p' ? D.third : D.rounds[+r][+m]; }
  // is this match's winner already used in a decided later match?
  function usedLater(x) {
    if (x.r === 'p') return false;
    if (x.r + 1 < D.R) { const nx = D.rounds[x.r + 1][x.m >> 1]; if (nx.w >= 0) return true; }
    if (D.third && x.r === D.R - 2 && D.third.w >= 0 && !D.third.bye) return true;
    return false;
  }
  function setResult(x, p) {
    if (x.r === 'p') S.thirdRes = p; else { if (!S.res[x.r]) S.res[x.r] = []; S.res[x.r][x.m] = p; }
  }
  function wire(root) {
    root.querySelectorAll('.pl[data-p]').forEach(b => {
      b.onclick = () => {
        const x = find(b.dataset.r === 'p' ? 'p' : b.dataset.r, b.dataset.m), p = +b.dataset.p;
        if (!x) return;
        if (x.w >= 0 && usedLater(x)) { toast(T('tn.locked')); return; }
        const undo = x.w === p;
        setResult(x, undo ? null : p);
        save();
        const wasChamp = D.champ;
        drawPlay();
        if (D.champ >= 0 && wasChamp !== D.champ && x.r !== 'p') { S.party = true; save(); party(); }
        else if (!undo) { blip(); toast(T('tn.won', { name: pname(p) })); }
      };
    });
    root.querySelectorAll('[data-undo]').forEach(b => {
      b.onclick = () => {
        const [r, m] = b.dataset.undo.split(':'); const x = find(r, m);
        if (!x) return;
        if (usedLater(x)) { toast(T('tn.locked')); return; }
        setResult(x, null); save(); drawPlay();
      };
    });
    root.querySelectorAll('[data-copy]').forEach(b => {
      b.onclick = () => { const [r, m] = b.dataset.copy.split(':'); const x = find(r, m); if (x) copy(langs().map(l => inviteText(D, x, l)).join('\n\n')); };
    });
  }
  $('pCopyNext').onclick = () => {
    const ready = allMatches(D).filter(x => x.ready);
    if (!ready.length) { toast(T('tn.nothing')); return; }
    copy(langs().map(l => ready.map(x => inviteText(D, x, l)).join('\n\n')).join('\n\n— — —\n\n'));
  };
  $('pCopyRes').onclick = () => copy(langs().map(l => resultsText(l)).join('\n\n'));
  let armNew = 0;
  $('pNew').onclick = () => {
    if (Date.now() - armNew > 4000) { armNew = Date.now(); toast(T('tn.newAsk')); return; }
    S = null; try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    $('tName').value = ''; $('tPlayers').value = ''; showSetup(false); toast(T('tn.newTour'));
  };
  $('pEdit').onclick = () => showSetup(true);
  $('pParty').onclick = () => party();
  $('pLang').onchange = () => { try { localStorage.setItem(LANG_KEY, $('pLang').value); } catch (e) { /* ignore */ } };

  function podium() {
    const out = [];
    if (D.champ < 0) return out;
    const f = D.fin;
    out.push(['🥇', pname(D.champ)], ['🥈', pname(f.w === f.a ? f.b : f.a)]);
    if (D.third && D.third.w >= 0) out.push(['🥉', pname(D.third.w)]);
    else if (D.R >= 2) {
      D.rounds[D.R - 2].forEach(x => { if (x.w >= 0 && x.a >= 0 && x.b >= 0) out.push(['🥉', pname(x.w === x.a ? x.b : x.a)]); });
    }
    return out;
  }
  function resultsText(lang) {
    const g = GAMES[S.game] || GAMES.other;
    const lines = [`🏆 ${S.name} (${g.ico} ${gameName(S.game, lang)})`];
    const pod = D && D.champ >= 0 ? podium() : [];
    if (pod.length) pod.forEach(([m, n]) => lines.push(`${m} ${n}`));
    else {
      D.rounds.forEach((list, r) => list.forEach(x => { if (x.w >= 0 && !x.bye) lines.push(`${matchLabel(D, x, lang)}: ${pname(x.w)} > ${pname(x.w === x.a ? x.b : x.a)}`); }));
      if (lines.length === 1) lines.push('—');
    }
    return lines.join('\n');
  }

  // ---------- winner celebration ----------
  let confT = 0;
  function party() {
    if (!D || D.champ < 0) return;
    $('partyWho').textContent = pname(D.champ);
    $('partyName').textContent = S.name + ' · ' + (GAMES[S.game] || GAMES.other).ico + ' ' + gameName(S.game);
    $('podium').innerHTML = podium().slice(1).map(([m, n]) => `<div>${m} ${esc(n)}</div>`).join('');
    $('party').hidden = false; $('toast').hidden = true;
    // restart the entrance animation
    document.querySelectorAll('.pbox .cup, .pbox .who').forEach(el => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; });
    fanfare(); confetti();
    $('partyClose').focus();
  }
  $('partyClose').onclick = () => { $('party').hidden = true; cancelAnimationFrame(confT); };
  $('partyAgain').onclick = () => party();
  $('partyCopy').onclick = () => copy(langs().map(l => resultsText(l)).join('\n\n'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !$('party').hidden) $('partyClose').onclick(); });

  const calm = () => (window.VALPAccess && VALPAccess.calm && VALPAccess.calm()) || matchMedia('(prefers-reduced-motion: reduce)').matches;
  function confetti() {
    cancelAnimationFrame(confT);
    const cv = $('confetti'), ctx = cv.getContext('2d');
    const dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = innerWidth, H = innerHeight, cols = ['#ffd166', '#ef476f', '#06d6a0', '#118ab2', '#f78c6b', '#ffffff', '#b388ff'];
    const many = calm() ? 40 : 170;
    const bits = Array.from({ length: many }, (_, i) => ({
      x: Math.random() * W, y: -20 - Math.random() * H * (i < many / 2 ? 0.2 : 1),
      vx: (Math.random() - 0.5) * 1.6, vy: 1.4 + Math.random() * 2.4, s: 5 + Math.random() * 6, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3,
      c: cols[i % cols.length]
    }));
    const t0 = performance.now();
    const step = now => {
      const age = now - t0;
      ctx.clearRect(0, 0, W, H);
      bits.forEach(b => {
        b.x += b.vx + Math.sin((now / 600) + b.a) * 0.6; b.y += b.vy; b.a += b.va;
        if (b.y > H + 20 && age < 5000) { b.y = -20; b.x = Math.random() * W; }
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a); ctx.fillStyle = b.c;
        ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); ctx.restore();
      });
      if (age < 9000 && !$('party').hidden) confT = requestAnimationFrame(step); else ctx.clearRect(0, 0, W, H);
    };
    confT = requestAnimationFrame(step);
  }
  let ac = null;
  function audio() {
    try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; } catch (e) { return null; }
  }
  function note(f, at, dur, type, vol) {
    const a = audio(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || 'square'; o.frequency.value = f;
    const t = a.currentTime + at;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function fanfare() {
    // G C E G . E G(long) - a short "ta-da" written for this page
    [[392, 0, .14], [523, .15, .14], [659, .3, .14], [784, .45, .3], [659, .8, .12], [784, .95, .7]].forEach(([f, at, d]) => { note(f, at, d, 'square', 0.09); note(f / 2, at, d, 'triangle', 0.08); });
  }
  function blip() { note(660, 0, 0.08, 'square', 0.07); note(990, 0.08, 0.12, 'square', 0.07); }

  // ---------- copy + toast ----------
  let toastT = 0;
  function toast(text) {
    const el = $('toast'); el.textContent = text; el.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 2600);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast(T('tn.copied')); return; } catch (e) { /* fall back */ }
    const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    t.remove(); toast(ok ? T('tn.copied') : T('tn.copyFail'));
  }

  // ---------- start ----------
  load();
  let cl = null; try { cl = localStorage.getItem(LANG_KEY); } catch (e) { /* ignore */ }
  $('pLang').value = ['ko', 'en', 'vi', 'all'].includes(cl) ? cl : curLang();
  L.apply && L.apply();
  if (S) showPlay(); else showSetup(false);
  if (L.onChange) L.onChange(() => { if (!$('setup').hidden) { drawGames(); drawCount(); } else drawPlay(); });
  window.addEventListener('storage', e => { if (e.key === KEY) { load(); if (S && !$('play').hidden) drawPlay(); } });
  if (/[?&]test=1/.test(location.search) && !/github\.io$/i.test(location.hostname)) window.__tour = { get S() { return S; }, get D() { return D; }, derive, party };
})();
