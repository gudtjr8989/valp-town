// VALP Town - VALP Merge (발프 합치기). Solo puzzle, no server.
//
//   5x5 garden. You get one friend at a time and put it on an empty square.
//   When 3 or more of the same friend touch (up, down, left, right), they hug into ONE friend
//   of the next step, on the square you just used. That new friend can start another merge (chain).
//   10 steps; three of the top friend (Dunkin) turn into a VALP Crown and leave the board (big bonus).
//   Specials: 🌈 Rainbow becomes whatever friend makes the biggest merge there; 🧹 Broom sweeps one tile away.
//   Pocket: keep one piece for later (tap Pocket to swap). Undo: 1 per game, +1 for each new step reached (max 3).
//   Game over when the garden is full.
//   localStorage: valp_best_merge (best score), valp_merge_save (game in progress),
//                 valp_merge_seen (highest step ever seen, for the ladder), valp_merge_sound.
(() => {
  const N = 5, CELLS = N * N, MAXT = 10;
  const TIERS = [null,
    { id: 'tamgu', en: 'Tamgu', ko: '탐구', c: '#f7a8c4' },
    { id: 'gaebulbul', en: 'Gaebulbul', ko: 'Gaebulbul', c: '#ffe08a' },
    { id: 'nuugets', en: 'Nuugets', ko: 'Nuugets', c: '#ffc27a' },
    { id: 'blue_rabbit', en: 'Blue Rabbit', ko: 'Blue Rabbit', c: '#9fd3ff' },
    { id: 'fruckee', en: 'Fruckee', ko: 'Fruckee', c: '#9bd77a' },
    { id: 'jummy1', en: 'Jummy 1', ko: 'Jummy 1', c: '#ff9fb4' },
    { id: 'jummy2', en: 'Jummy 2', ko: 'Jummy 2', c: '#ffcfe0' },
    { id: 'hohoia', en: 'Hohoia', ko: 'Hohoia', c: '#c9b8ff' },
    { id: 'dont_sleeping', en: 'Dont Sleeping', ko: 'Dont Sleeping', c: '#ff8a7a' },
    { id: 'dunkin', en: 'Dunkin', ko: '덩킨', c: '#ffd166' },
  ];
  const img = t => `images/character/${TIERS[t].id}_pixel.png`;
  const SK = { best: 'valp_best_merge', save: 'valp_merge_save', seen: 'valp_merge_seen', sound: 'valp_merge_sound', hints: 'valp_merge_hints' };
  const CROWN_BONUS = 50000;

  // Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
  VALPLang.add({ vi: {
      'mg.arcade': '🕹️ Khu trò chơi', 'mg.town': '⬅ Làng', 'mg.howBtn': '❓ Cách chơi',
      'mg.title': '🧩 VALP Gộp', 'mg.sub': 'Gộp 3 người bạn giống nhau, họ sẽ lớn thành người bạn tiếp theo!',
      'mg.now': 'Bây giờ', 'mg.next': 'tiếp', 'mg.pocket': 'Túi', 'mg.score': 'Điểm', 'mg.best': 'Kỷ lục', 'mg.ladder': 'Bậc thang bạn bè',
      'mg.undo': '↩ Hoàn tác ({n})', 'mg.new': '🔄 Ván mới', 'mg.ladderBtn': '📜 Bậc thang',
      'mg.help': 'Chạm ô trống để đặt. 3 bạn giống nhau trở lên chạm nhau = gộp! Chạm Túi để cất một bạn dùng sau.',
      'mg.top': 'Cao nhất: {name}', 'mg.chain': 'Chuỗi x{n}!', 'mg.crown': '👑 Vương miện VALP!',
      'mg.rainbow': 'Cầu vồng', 'mg.broom': 'Chổi', 'mg.empty': 'trống',
      'mg.broomHint': '🧹 Chạm một ô để quét đi', 'mg.full': 'Ô đó đã có người',
      'mg.howTitle': '❓ Cách chơi',
      'mg.how': '<ul><li>Chạm một <b>ô trống</b> để đặt người bạn ở mục <b>Bây giờ</b> vào đó.</li>'
        + '<li><b>3 bạn giống nhau trở lên</b> chạm nhau (trên/dưới/trái/phải) sẽ gộp thành <b>người bạn tiếp theo</b> ở ô bạn vừa chạm.</li>'
        + '<li>Người bạn mới có thể gộp tiếp: <b>chuỗi</b> được gấp đôi, gấp ba điểm...</li>'
        + '<li>🌈 <b>Cầu vồng</b> biến thành người bạn tạo ra lần gộp tốt nhất.</li>'
        + '<li>🧹 <b>Chổi</b>: chạm bất kỳ ô nào để quét đi.</li>'
        + '<li><b>Túi</b>: chạm vào để đổi quân của bạn với quân đang cất trong túi.</li>'
        + '<li>Ba <b>Dunkin</b> thành 👑 <b>Vương miện VALP</b> (+50,000) và giải phóng các ô.</li>'
        + '<li>Trò chơi kết thúc khi khu vườn đầy. Hãy tính trước!</li></ul>',
      'mg.ok': 'OK!', 'mg.overTitle': '🌱 Khu vườn đã đầy!', 'mg.final': 'Điểm', 'mg.reached': 'Người bạn cao nhất ván này: {name}',
      'mg.newBest': '🎉 Kỷ lục mới!', 'mg.again': '🔄 Chơi lại', 'mg.close': 'Đóng', 'mg.toTown': '⬅ Làng',
      'mg.ladderTitle': '📜 Bậc thang bạn bè', 'mg.ladderNote': 'Gộp 3 bạn cùng bậc để có bậc tiếp theo. ??? = chưa tìm thấy.',
      'mg.newConfirm': 'Bắt đầu ván mới? Ván này sẽ mất.', 'mg.yes': 'Có, ván mới', 'mg.no': 'Chơi tiếp',
      'mg.newFriend': 'Bạn mới: {name}!',
      'mg.tut1': 'Chạm vào đây! 3 Tamgu sẽ ôm nhau.', 'mg.tut2': 'Chuỗi! Giờ hãy chơi theo cách của bạn. Ô lấp lánh là ô sẽ gộp được.',
      'mg.hintsOn': '💡 Bật gợi ý', 'mg.hintsOff': '💡 Tắt gợi ý', 'mg.left': '⚠️ Còn {n} ô!',
      'mg.statMerges': 'Lần gộp', 'mg.statChain': 'Chuỗi dài nhất', 'mg.statCrowns': 'Vương miện', 'mg.statMoves': 'Lượt đi'
    } });
  VALPLang.add({
    en: {
      'mg.arcade': '🕹️ Arcade', 'mg.town': '⬅ Town', 'mg.howBtn': '❓ How to play',
      'mg.title': '🧩 VALP Merge', 'mg.sub': 'Put 3 friends together and they grow into the next friend!',
      'mg.now': 'Now', 'mg.next': 'next', 'mg.pocket': 'Pocket', 'mg.score': 'Score', 'mg.best': 'Best', 'mg.ladder': 'Friend ladder',
      'mg.undo': '↩ Undo ({n})', 'mg.new': '🔄 New game', 'mg.ladderBtn': '📜 Ladder',
      'mg.help': 'Tap an empty square to place. 3 or more of the same friend touching = merge! Tap Pocket to keep one for later.',
      'mg.top': 'Top: {name}', 'mg.chain': 'Chain x{n}!', 'mg.crown': '👑 VALP Crown!',
      'mg.rainbow': 'Rainbow', 'mg.broom': 'Broom', 'mg.empty': 'empty',
      'mg.broomHint': '🧹 Tap a tile to sweep it away', 'mg.full': 'That square is taken',
      'mg.howTitle': '❓ How to play',
      'mg.how': '<ul><li>Tap an <b>empty square</b> to put the friend from <b>Now</b> there.</li>'
        + '<li><b>3 or more</b> of the same friend touching (up/down/left/right) merge into the <b>next friend</b> on the square you tapped.</li>'
        + '<li>The new friend can merge again: <b>chains</b> score double, triple...</li>'
        + '<li>🌈 <b>Rainbow</b> turns into the friend that makes the best merge.</li>'
        + '<li>🧹 <b>Broom</b>: tap any tile to sweep it away.</li>'
        + '<li><b>Pocket</b>: tap it to swap your piece with the one kept there.</li>'
        + '<li>Three <b>Dunkin</b> become a 👑 <b>VALP Crown</b> (+50,000) and free the squares.</li>'
        + '<li>The game ends when the garden is full. Plan ahead!</li></ul>',
      'mg.ok': 'OK!', 'mg.overTitle': '🌱 The garden is full!', 'mg.final': 'Score', 'mg.reached': 'Best friend this game: {name}',
      'mg.newBest': '🎉 New best score!', 'mg.again': '🔄 Play again', 'mg.close': 'Close', 'mg.toTown': '⬅ Town',
      'mg.ladderTitle': '📜 Friend ladder', 'mg.ladderNote': 'Merge 3 of a step to get the next. ??? = not found yet.',
      'mg.newConfirm': 'Start a new game? This game will be lost.', 'mg.yes': 'Yes, new game', 'mg.no': 'Keep playing',
      'mg.newFriend': 'New friend: {name}!',
      'mg.tut1': 'Tap here! 3 Tamgu will hug.', 'mg.tut2': 'Chain! Now play your way. Sparkles show squares that merge.',
      'mg.hintsOn': '💡 Hints on', 'mg.hintsOff': '💡 Hints off', 'mg.left': '⚠️ {n} squares left!',
      'mg.statMerges': 'Merges', 'mg.statChain': 'Best chain', 'mg.statCrowns': 'Crowns', 'mg.statMoves': 'Moves',
    },
    ko: {
      'mg.arcade': '🕹️ 오락실', 'mg.town': '⬅ 마을', 'mg.howBtn': '❓ 하는 법',
      'mg.title': '🧩 발프 합치기', 'mg.sub': '같은 친구 3명을 붙이면 다음 친구로 자라요!',
      'mg.now': '지금', 'mg.next': '다음', 'mg.pocket': '주머니', 'mg.score': '점수', 'mg.best': '최고', 'mg.ladder': '친구 사다리',
      'mg.undo': '↩ 되돌리기 ({n})', 'mg.new': '🔄 새 게임', 'mg.ladderBtn': '📜 사다리',
      'mg.help': '빈 칸을 눌러 놓아요. 같은 친구 3명 이상이 붙으면 합쳐져요! 주머니를 누르면 하나를 보관할 수 있어요.',
      'mg.top': '최고: {name}', 'mg.chain': '{n}연쇄!', 'mg.crown': '👑 발프 왕관!',
      'mg.rainbow': '무지개', 'mg.broom': '빗자루', 'mg.empty': '비었음',
      'mg.broomHint': '🧹 치울 타일을 눌러요', 'mg.full': '이미 차 있는 칸이에요',
      'mg.howTitle': '❓ 하는 법',
      'mg.how': '<ul><li><b>빈 칸</b>을 누르면 <b>지금</b> 칸의 친구가 거기 놓여요.</li>'
        + '<li>같은 친구가 <b>3명 이상</b> 위/아래/옆으로 붙으면, 누른 칸에서 <b>다음 친구</b> 1명으로 합쳐져요.</li>'
        + '<li>새 친구가 또 합쳐지면 <b>연쇄</b>! 점수가 2배, 3배...</li>'
        + '<li>🌈 <b>무지개</b>는 가장 좋은 합치기가 되는 친구로 변해요.</li>'
        + '<li>🧹 <b>빗자루</b>: 아무 타일이나 눌러 치워요.</li>'
        + '<li><b>주머니</b>: 누르면 지금 조각과 보관한 조각을 바꿔요.</li>'
        + '<li><b>덩킨</b> 3명은 👑 <b>발프 왕관</b>이 되어(+50,000) 칸을 비워줘요.</li>'
        + '<li>정원이 꽉 차면 끝! 미리 자리를 계획하세요.</li></ul>',
      'mg.ok': '알겠어요!', 'mg.overTitle': '🌱 정원이 꽉 찼어요!', 'mg.final': '점수', 'mg.reached': '이번 판 최고 친구: {name}',
      'mg.newBest': '🎉 최고 점수 경신!', 'mg.again': '🔄 다시 하기', 'mg.close': '닫기', 'mg.toTown': '⬅ 마을',
      'mg.ladderTitle': '📜 친구 사다리', 'mg.ladderNote': '같은 단계 3명을 합치면 다음 단계가 나와요. ??? = 아직 못 만남.',
      'mg.newConfirm': '새 게임을 할까요? 지금 게임은 사라져요.', 'mg.yes': '네, 새 게임', 'mg.no': '계속하기',
      'mg.newFriend': '새 친구: {name}!',
      'mg.tut1': '여기를 눌러요! 탐구 3명이 합쳐져요.', 'mg.tut2': '연쇄 성공! 이제 마음대로 놓아보세요. 반짝이는 칸은 합쳐지는 칸이에요.',
      'mg.hintsOn': '💡 힌트 켜짐', 'mg.hintsOff': '💡 힌트 꺼짐', 'mg.left': '⚠️ 빈 칸 {n}개!',
      'mg.statMerges': '합치기', 'mg.statChain': '최고 연쇄', 'mg.statCrowns': '왕관', 'mg.statMoves': '놓은 수',
    },
  });
  const T = (k, v) => VALPLang.t(k, v);
  const tname = t => VALPLang.pick({ en: TIERS[t].en, ko: TIERS[t].ko });
  const $ = id => document.getElementById(id);
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* */ } },
  };

  // ---------- sound (tiny Web Audio beeps, no files) ----------
  let soundOn = ls.get(SK.sound, true), ac = null;
  function beep(freq, dur = 0.09, type = 'square', vol = 0.06, delay = 0) {
    if (!soundOn) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  const sfx = {
    place: () => beep(330, 0.06, 'triangle', 0.08),
    merge: (t, chain) => { const b = 392 * Math.pow(2, (t + chain) / 12); beep(b, 0.1); beep(b * 1.25, 0.1, 'square', 0.05, 0.08); beep(b * 1.5, 0.16, 'square', 0.05, 0.16); },
    sweep: () => beep(180, 0.15, 'sawtooth', 0.04),
    bad: () => beep(110, 0.12, 'square', 0.05),
    crown: () => [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.18, 'square', 0.06, i * 0.1)),
    over: () => [392, 330, 262].forEach((f, i) => beep(f, 0.2, 'triangle', 0.08, i * 0.15)),
  };
  const buzz = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* */ } };

  // ---------- state ----------
  let S = null, busy = false, undoSnap = null, seen = ls.get(SK.seen, 1);
  const best = () => ls.get(SK.best, 0);

  function randPiece() {
    const top = Math.max(1, S ? S.topTier : 1);
    const empty = S ? S.grid.filter(v => !v).length : CELLS;
    const tight = empty <= 3;   // mercy: nearly full garden gets more brooms and rainbows
    const bag = [['t1', 60], ['t2', top >= 3 ? 24 : 14], ['t3', top >= 4 ? 9 : 1], ['t4', top >= 6 ? 3 : 0],
      ['joker', tight ? 10 : 4], ['broom', tight ? 14 : 3]];
    let r = Math.random() * bag.reduce((a, b) => a + b[1], 0);
    for (const [k, w] of bag) { if ((r -= w) < 0) return k[0] === 't' ? { k: 't', t: +k.slice(1) } : { k }; }
    return { k: 't', t: 1 };
  }

  let tutorial = false;
  function newGame() {
    S = { grid: Array(CELLS).fill(0), cur: null, next: null, pocket: null, score: 0, undos: 1, topTier: 1, moves: 0,
      merges: 0, bestChain: 0, crowns: 0 };
    if (tutorial) {   // first game ever: a ready-made chain (Tamgu x3 -> Gaebulbul x3 -> Nuugets)
      S.grid[11] = 1; S.grid[12] = 1; S.grid[8] = 2; S.grid[18] = 2; S.grid[0] = 3;
      S.cur = { k: 't', t: 1 }; S.next = { k: 't', t: 1 };
      undoSnap = null; save(); render(); return;
    }
    // a few starting friends, never already in a group of 3
    let placed = 0;
    while (placed < 4) {
      const i = Math.floor(Math.random() * CELLS);
      if (S.grid[i]) continue;
      S.grid[i] = Math.random() < 0.7 ? 1 : 2;
      if (group(i).length >= 3) { S.grid[i] = 0; continue; }
      placed++;
    }
    S.cur = { k: 't', t: 1 }; S.next = randPiece();
    undoSnap = null;
    save(); render();
  }

  function save() { ls.set(SK.save, S); }
  function load() {
    const s = ls.get(SK.save, null);
    if (s && Array.isArray(s.grid) && s.grid.length === CELLS && s.cur) { S = s; if (S.topTier > seen) { seen = S.topTier; ls.set(SK.seen, seen); } return true; }
    return false;
  }

  // flood fill: all squares touching i with the same friend
  function group(i, grid = S.grid) {
    const t = grid[i]; if (!t) return [];
    const out = [i], seenSet = new Set([i]);
    for (let k = 0; k < out.length; k++) {
      const j = out[k], x = j % N, y = (j / N) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
        const n = ny * N + nx;
        if (!seenSet.has(n) && grid[n] === t) { seenSet.add(n); out.push(n); }
      }
    }
    return out;
  }

  // simulate a merge chain on a copy: returns {tier: final tier at i, steps: [{t, cells}], crown}
  function simulate(i, t) {
    const g = S.grid.slice(); g[i] = t;
    const steps = []; let crown = false;
    for (;;) {
      const grp = group(i, g);
      if (grp.length < 3) break;
      const tt = g[i];
      steps.push({ t: tt, cells: grp });
      for (const c of grp) g[c] = 0;
      if (tt >= MAXT) { crown = true; break; }
      g[i] = tt + 1;
    }
    return { grid: g, steps, crown };
  }

  function jokerTier(i) {
    let bestT = 1, bestScore = -1;
    for (let t = MAXT; t >= 1; t--) {
      const sim = simulate(i, t);
      if (!sim.steps.length) continue;
      const sc = sim.steps.length * 100 + sim.steps[sim.steps.length - 1].t;
      if (sc > bestScore) { bestScore = sc; bestT = t; }
    }
    return bestT;
  }

  const pts = (t, n, chain) => Math.round(n * 5 * Math.pow(3, t - 1) * chain);

  // ---------- moves ----------
  function snapshot() { return JSON.parse(JSON.stringify(S)); }

  async function tapCell(i) {
    if (busy || !S || S.over) return;
    const p = S.cur;
    if (p.k === 'broom') {
      if (!S.grid[i]) { toast(T('mg.broomHint')); sfx.bad(); return; }
      undoSnap = snapshot();
      busy = true;
      const el = cellTile(i); if (el) el.classList.add('gone');
      sfx.sweep(); buzz(15);
      await wait(230);
      S.grid[i] = 0;
      finishMove();
      return;
    }
    if (S.grid[i]) { shake(i); sfx.bad(); return; }
    undoSnap = snapshot();
    busy = true;
    const t = p.k === 'joker' ? jokerTier(i) : p.t;
    S.grid[i] = t; S.score += 1; S.moves++;
    render(i, 'drop'); sfx.place();
    let chain = 0;
    for (;;) {
      const grp = group(i);
      if (grp.length < 3) break;
      chain++;
      const tt = S.grid[i];
      await wait(chain === 1 ? 140 : 90);
      flyTo(grp, i);
      sfx.merge(tt, chain); buzz(20 + chain * 10);
      await wait(230);
      S.merges = (S.merges || 0) + 1; S.bestChain = Math.max(S.bestChain || 0, chain);
      burst(i, TIERS[Math.min(MAXT, tt + 1)].c, 8 + chain * 4);
      if (chain >= 2 || tt >= 7) shakeBoard();
      for (const c of grp) S.grid[c] = 0;
      if (tt >= MAXT) {
        S.score += CROWN_BONUS * chain; S.crowns = (S.crowns || 0) + 1;
        render(); burst(i, '#ffd166', 24); shakeBoard(); floatText(i, T('mg.crown') + ' +' + fmt(CROWN_BONUS * chain), true); sfx.crown(); buzz([40, 40, 80]);
        break;
      }
      const nt = tt + 1;
      S.grid[i] = nt;
      const gain = pts(tt, grp.length, chain);
      S.score += gain;
      if (nt > S.topTier) { S.topTier = nt; S.undos = Math.min(3, S.undos + 1); }
      render(i, 'pop');
      floatText(i, (chain > 1 ? T('mg.chain', { n: chain }) + ' ' : '') + '+' + fmt(gain));
      if (nt > seen) { seen = nt; ls.set(SK.seen, seen); toast(T('mg.newFriend', { name: tname(nt) })); renderLadder(true); }
    }
    finishMove();
  }

  function finishMove() {
    S.cur = S.next; S.next = randPiece();
    if (tutorial) { tutorial = false; setTimeout(() => toast(T('mg.tut2'), 2600), 700); }
    busy = false;
    if (isOver()) {
      S.over = true;
      ls.del(SK.save);
      render();
      setTimeout(gameOver, 450);
      return;
    }
    save(); render();
  }

  function isOver() {
    if (S.grid.some(v => !v)) return false;
    // board full: only a broom (now or in pocket) can help
    return !(S.cur.k === 'broom' || (S.pocket && S.pocket.k === 'broom'));
  }

  function swapPocket() {
    if (busy || !S || S.over) return;
    const tmp = S.pocket;
    S.pocket = S.cur;
    S.cur = tmp || S.next;
    if (!tmp) S.next = randPiece();
    beep(520, 0.05, 'triangle', 0.07);
    save(); render();
  }

  function undo() {
    if (busy || !S || S.over || !undoSnap || S.undos <= 0) { sfx.bad(); return; }
    const left = S.undos - 1;
    S = undoSnap; S.undos = left; undoSnap = null;
    beep(260, 0.08, 'triangle', 0.07);
    save(); render();
  }

  // ---------- drawing ----------
  const fmt = n => n.toLocaleString();
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const cellTile = i => $('board').children[i] && $('board').children[i].querySelector('.tile');

  function tileHTML(p, cls = '') {
    if (!p) return '';
    if (typeof p === 'number') p = { k: 't', t: p };
    if (p.k === 'joker') return `<div class="tile emoji ${cls}" style="--tc:linear-gradient(135deg,#ff8a8a,#ffd166,#9bd77a,#8fd0f0,#c9b8ff)" title="${T('mg.rainbow')}">🌈</div>`;
    if (p.k === 'broom') return `<div class="tile emoji ${cls}" style="--tc:#d9c7a3" title="${T('mg.broom')}">🧹</div>`;
    return `<div class="tile ${cls}" style="--tc:${TIERS[p.t].c}" title="${tname(p.t)}"><span class="lv">${p.t}</span><img src="${img(p.t)}" alt=""></div>`;
  }
  function setSlot(el, p) {
    el.outerHTML = p ? tileHTML(p).replace('class="tile', `id="${el.id}" class="tile`) : `<div class="tile" id="${el.id}" style="--tc:#22273a;opacity:.5"></div>`;
  }

  function render(fxCell = -1, fxClass = '') {
    const b = $('board');
    if (b.querySelectorAll('.cell').length !== CELLS) {
      b.innerHTML = '';
      for (let i = 0; i < CELLS; i++) {
        const c = document.createElement('div');
        c.className = 'cell'; c.dataset.i = i;
        b.appendChild(c);
      }
    }
    for (let i = 0; i < CELLS; i++) {
      const c = b.children[i];
      c.innerHTML = tileHTML(S.grid[i], i === fxCell ? fxClass : '');
      c.classList.remove('join', 'target', 'hot');
    }
    setSlot($('nowTile'), S.cur);
    setSlot($('pocketTile'), S.pocket);
    setSlot($('nextTile'), S.next);
    $('score').textContent = fmt(S.score);
    $('best').textContent = fmt(Math.max(best(), S.score));
    $('undoBtn').textContent = T('mg.undo', { n: S.undos });
    $('undoBtn').disabled = S.over || !undoSnap || S.undos <= 0;
    $('nextInfo').textContent = T('mg.top', { name: tname(S.topTier) });
    renderLadder();
    const empty = S.grid.filter(v => !v).length;
    b.classList.toggle('danger', !S.over && empty <= 4);
    if (!S.over && empty <= 4) $('nextInfo').textContent = T('mg.left', { n: empty });
    paintHints();
    paintPointer();
    if (hoverCell >= 0) preview(hoverCell);
  }

  function renderLadder(flash) {
    const L = $('ladder');
    let h = '';
    for (let t = 1; t <= MAXT; t++) {
      const on = t <= seen;
      h += `<div class="rung ${on ? 'seen' : ''} ${S && t === S.topTier ? 'best' : ''}" style="--tc:${TIERS[t].c}" title="${on ? tname(t) : '???'}">${on ? `<img src="${img(t)}" alt="">` : '?'}</div>`;
    }
    L.innerHTML = h;
    if (flash) { const r = L.children[seen - 1]; if (r) r.classList.add('pop'); }
  }

  // sparkles on every empty square where the current piece would merge (helps on phones: no hover there)
  let hintsOn = ls.get(SK.hints, true);
  function paintHints() {
    const b = $('board');
    [...b.children].forEach(c => c.classList && c.classList.remove('hint'));
    if (tutorial) { b.children[13].classList.add('hint'); return; }
    if (!hintsOn || busy || !S || S.over || S.cur.k === 'broom') return;
    for (let i = 0; i < CELLS; i++) {
      if (S.grid[i]) continue;
      const t = S.cur.k === 'joker' ? jokerTier(i) : S.cur.t;
      if (simulate(i, t).steps.length) b.children[i].classList.add('hint');
    }
  }
  function paintPointer() {
    document.querySelectorAll('.pointer').forEach(el => el.remove());
    if (!tutorial || busy || !S) return;
    const c = $('board').children[13];
    const p = document.createElement('div');
    p.className = 'pointer';
    p.innerHTML = `<span class="hand">👆</span>`;
    const bub = document.createElement('div');
    bub.className = 'pointer tbub'; bub.innerHTML = `<span class="bub">${T('mg.tut1')}</span>`;
    $('board').appendChild(bub);
    p.style.left = (c.offsetLeft + c.offsetWidth / 2) + 'px';
    p.style.top = (c.offsetTop + c.offsetHeight * 0.75) + 'px';
    $('board').appendChild(p);
  }
  function flyTo(cells, i) {
    const b = $('board'), to = b.children[i];
    cells.forEach(c => {
      const el = cellTile(c); if (!el) return;
      if (c === i) { el.classList.add('gone'); return; }
      const from = b.children[c];
      el.style.zIndex = 3;
      el.style.transition = 'transform .2s ease-in, opacity .2s ease-in';
      el.style.transform = `translate(${to.offsetLeft - from.offsetLeft}px, ${to.offsetTop - from.offsetTop}px) scale(.55)`;
      el.style.opacity = '.35';
    });
  }
  function burst(i, color, n) {
    const b = $('board'), c = b.children[i]; if (!c) return;
    const x = c.offsetLeft + c.offsetWidth / 2, y = c.offsetTop + c.offsetHeight / 2;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + Math.random() * 0.5, d = c.offsetWidth * (0.6 + Math.random() * 0.7);
      const s = document.createElement('i');
      s.className = 'spark';
      s.style.cssText = `left:${x}px;top:${y}px;--pc:${k % 3 ? color : '#fff'};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
      b.appendChild(s);
      setTimeout(() => s.remove(), 600);
    }
  }
  function shakeBoard() { const b = $('board'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }

  // desktop: show which tiles would merge before you click
  let hoverCell = -1;
  function preview(i) {
    const b = $('board');
    [...b.children].forEach(c => c.classList.remove('join', 'target'));
    if (busy || !S || S.over || i < 0) return;
    if (S.cur.k === 'broom') { if (S.grid[i]) b.children[i].classList.add('target'); return; }
    if (S.grid[i]) return;
    const t = S.cur.k === 'joker' ? jokerTier(i) : S.cur.t;
    const sim = simulate(i, t);
    if (!sim.steps.length) return;
    b.children[i].classList.add('target');
    sim.steps[0].cells.forEach(c => { if (c !== i) b.children[c].classList.add('join'); });
  }

  function floatText(i, text, big) {
    const b = $('board'), c = b.children[i]; if (!c) return;
    const f = document.createElement('div');
    f.className = 'float'; f.textContent = text;
    if (big) f.style.fontSize = '24px';
    f.style.left = (c.offsetLeft + c.offsetWidth / 2) + 'px';
    f.style.top = (c.offsetTop + c.offsetHeight / 2) + 'px';
    b.appendChild(f);
    setTimeout(() => f.remove(), 1000);
  }
  function toast(text, ms = 1000) {
    const b = $('board'), f = document.createElement('div');
    f.className = 'float toast'; f.textContent = text;
    f.style.animationDuration = ms + 'ms';
    b.appendChild(f); setTimeout(() => f.remove(), ms);
  }
  function shake(i) { const c = $('board').children[i]; c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); }

  // ---------- pop-up windows ----------
  function modal(html) { $('modalBox').innerHTML = html; $('modal').hidden = false; }
  function closeModal() { $('modal').hidden = true; }

  function showHow() {
    modal(`<h2>${T('mg.howTitle')}</h2>${T('mg.how')}<div class="btns"><button class="btn gold" type="button" data-act="close">${T('mg.ok')}</button></div>`);
  }
  function showLadder() {
    let rows = '';
    for (let t = 1; t <= MAXT; t++) {
      const on = t <= seen;
      rows += `<div style="display:flex;align-items:center;gap:10px;margin:4px 0"><div class="tile" style="--tc:${on ? TIERS[t].c : '#22273a'};width:40px;height:40px;flex:none">${on ? `<img src="${img(t)}" alt="">` : '?'}</div><span>${t}. ${on ? tname(t) : '???'}</span></div>`;
    }
    rows += `<div style="display:flex;align-items:center;gap:10px;margin:4px 0"><div class="tile emoji" style="--tc:#ffd166;width:40px;height:40px;flex:none;font-size:22px">👑</div><span>${T('mg.crown')} (+${fmt(CROWN_BONUS)})</span></div>`;
    modal(`<h2>${T('mg.ladderTitle')}</h2><p class="hint" style="color:var(--muted);font-size:12px">${T('mg.ladderNote')}</p>${rows}<div class="btns"><button class="btn gold" type="button" data-act="close">${T('mg.close')}</button></div>`);
  }
  function askNew() {
    if (!S || S.over || S.moves === 0) { newGame(); return; }
    modal(`<h2>${T('mg.new')}</h2><p>${T('mg.newConfirm')}</p><div class="btns"><button class="btn ghost" type="button" data-act="close">${T('mg.no')}</button><button class="btn red" type="button" data-act="new">${T('mg.yes')}</button></div>`);
  }
  function gameOver() {
    sfx.over();
    const old = best(), isBest = S.score > old;
    if (isBest) ls.set(SK.best, S.score);
    $('best').textContent = fmt(Math.max(old, S.score));
    modal(`<h2>${T('mg.overTitle')}</h2>
      <div class="big">${fmt(S.score)}</div>
      ${isBest ? `<p class="newbest">${T('mg.newBest')}</p>` : ''}
      <p style="text-align:center;display:flex;align-items:center;justify-content:center;gap:8px"><img src="${img(S.topTier)}" alt="" style="width:40px;image-rendering:pixelated">${T('mg.reached', { name: tname(S.topTier) })}</p>
      <div class="stats4">
        <div><b>${S.moves || 0}</b>${T('mg.statMoves')}</div><div><b>${S.merges || 0}</b>${T('mg.statMerges')}</div>
        <div><b>${S.bestChain || 0}</b>${T('mg.statChain')}</div><div><b>${S.crowns || 0}</b>${T('mg.statCrowns')}</div>
      </div>
      <div class="btns"><a class="btn ghost" href="town.html">${T('mg.toTown')}</a><button class="btn gold" type="button" data-act="new">${T('mg.again')}</button></div>`);
    const big = $('modalBox').querySelector('.big');
    if (window.VALPScores && big) VALPScores.show('merge', S.score, big);   // online ranking (js/scores.js)
  }

  // ---------- wiring ----------
  function init() {
    const b = $('board');
    b.addEventListener('click', e => { const c = e.target.closest('.cell'); if (c) tapCell(+c.dataset.i); });
    b.addEventListener('mouseover', e => { const c = e.target.closest('.cell'); if (c && +c.dataset.i !== hoverCell) { hoverCell = +c.dataset.i; preview(hoverCell); } });
    b.addEventListener('mouseleave', () => { hoverCell = -1; preview(-1); });
    $('pocket').addEventListener('click', swapPocket);
    $('undoBtn').addEventListener('click', undo);
    $('newBtn').addEventListener('click', askNew);
    $('ladderBtn').addEventListener('click', showLadder);
    $('helpBtn').addEventListener('click', showHow);
    const sb = $('soundBtn');
    const paintSound = () => { sb.textContent = soundOn ? '🔊' : '🔇'; };
    sb.addEventListener('click', () => { soundOn = !soundOn; ls.set(SK.sound, soundOn); paintSound(); if (soundOn) beep(440); });
    paintSound();
    const hb = $('hintBtn');
    const paintHintBtn = () => { hb.textContent = hintsOn ? '💡' : '💡✕'; hb.title = T(hintsOn ? 'mg.hintsOn' : 'mg.hintsOff'); hb.classList.toggle('green', hintsOn); };
    hb.addEventListener('click', () => { hintsOn = !hintsOn; ls.set(SK.hints, hintsOn); paintHintBtn(); paintHints(); toast(T(hintsOn ? 'mg.hintsOn' : 'mg.hintsOff')); });
    paintHintBtn();
    VALPLang.onChange(paintHintBtn);
    $('modal').addEventListener('click', e => {
      const a = e.target.closest('[data-act]');
      if (a && a.dataset.act === 'close') closeModal();
      else if (a && a.dataset.act === 'new') { closeModal(); newGame(); }
      else if (e.target === $('modal')) closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
      if ((e.key === 'z' || e.key === 'Z') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); undo(); }
      if (e.key === ' ' && $('modal').hidden) { e.preventDefault(); swapPocket(); }
    });
    VALPLang.onChange(() => { if (S) render(); });
    window.addEventListener('resize', () => { if (S && !busy) paintPointer(); });

    // Arcade button only when the hub page exists
    fetch('arcade.html', { method: 'HEAD' }).then(r => { if (r.ok) { const a = $('arcadeBtn'); a.href = 'arcade.html'; a.hidden = false; } }).catch(() => {});

    if (!load()) {
      if (!ls.get('valp_merge_howseen', false)) { ls.set('valp_merge_howseen', true); tutorial = true; }
      newGame();
    }
    else render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
