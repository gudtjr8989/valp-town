// VALP Town - VALP Match 3 (match.html), a level-based match-three puzzle (2026-12-20).
//
//   8x8 board of six VALP faces. Swap two neighbours (drag, or tap one then the other) to make a line of 3+.
//   4 in a line -> line blast (clears that row, or that column for a vertical line). L / T shape -> bomb (3x3).
//   5 in a line -> rainbow star: swap it with a face to clear every face of that kind (star + star = whole board).
//   Falling faces can chain: every chain step adds +1 to the multiplier.
//   Levels: target score in a set number of moves. Leftover moves give +150 each. 1-3 stars.
//   Saves: 'valp_match_level' (highest level open), 'valp_match_stars' (JSON stars per level),
//   'valp_best_match' (text "Lv n" shown in the arcade). Mute: 'valp_match_mute'. Test hook: window.__match.
//   Polish 2026-12-20: level card at the start, a ghost hand shows the first swaps (key 'valp_match_tut'),
//   quicker glowing hints on early levels, a wobble on a wrong swap, names for new powers, and the
//   VALP Party at the end: every move left becomes a line blast that goes off (+150 each).
(() => {
  const L = window.VALPLang;
  // Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
  VALPLang.add({ vi: {
      'm3.title': '🍬 VALP Ghép 3', 'm3.play': '▶ Chơi', 'm3.back': 'Về làng', 'm3.feedback': '💬 Góp ý', 'm3.menu': 'Menu',
      'm3.intro': 'Đổi chỗ hai người bạn cạnh nhau để xếp <b>3 khuôn mặt giống nhau trở lên</b> thành hàng. Đạt điểm mục tiêu trước khi hết lượt!',
      'm3.p4': '4 thành hàng: <b>nổ hàng</b> (xóa cả một hàng)', 'm3.pL': 'Hình L hoặc T: <b>bom</b> (xóa xung quanh)',
      'm3.p5': '5 thành hàng: <b>ngôi sao cầu vồng</b> (đổi chỗ nó để xóa mọi khuôn mặt cùng loại)',
      'm3.level': 'Màn {n}', 'm3.moves': 'LƯỢT', 'm3.score': 'Điểm', 'm3.target': 'Mục tiêu', 'm3.bestCombo': 'Chuỗi dài nhất',
      'm3.win': '🎉 Qua màn {n}!', 'm3.lose': 'Hết lượt rồi...', 'm3.next': '▶ Màn tiếp theo', 'm3.retry': '↻ Thử lại',
      'm3.bonus': 'Thưởng lượt còn lại!', 'm3.shuffle': 'Hết nước đi - xáo lại!', 'm3.chain': 'CHUỖI ×{n}', 'm3.go': 'Đạt {s} điểm trong {m} lượt',
      'm3.c2': 'Ngọt ngào!', 'm3.c3': 'Ngon tuyệt!', 'm3.c4': 'Siêu đỉnh!', 'm3.c5': 'VALP-TUYỆT-VỜI!', 'm3.close': 'Suýt nữa! {p}%', 'm3.newLv': 'Màn {n} đã mở!',
      'm3.tut': 'Kéo một khuôn mặt sang bên cạnh!', 'm3.mkLine': 'Nổ hàng!', 'm3.mkBomb': 'Bom!', 'm3.mkStar': 'Ngôi sao cầu vồng!', 'm3.party': '🎉 Tiệc VALP!', 'm3.left5': 'Còn 5 lượt!', 'm3.movesWord': 'lượt'
    } });
  L.add({
    en: {
      'm3.title': '🍬 VALP Match 3', 'm3.play': '▶ Play', 'm3.back': 'Back to town', 'm3.feedback': '💬 Feedback', 'm3.menu': 'Menu',
      'm3.intro': 'Swap two friends next to each other to line up <b>3 or more</b> of the same face. Reach the target score before you run out of moves!',
      'm3.p4': '4 in a line: <b>line blast</b> (clears a whole line)', 'm3.pL': 'L or T shape: <b>bomb</b> (clears around it)',
      'm3.p5': '5 in a line: <b>rainbow star</b> (swap it to clear every face of one kind)',
      'm3.level': 'Level {n}', 'm3.moves': 'MOVES', 'm3.score': 'Score', 'm3.target': 'Target', 'm3.bestCombo': 'Best chain',
      'm3.win': '🎉 Level {n} clear!', 'm3.lose': 'Out of moves...', 'm3.next': '▶ Next level', 'm3.retry': '↻ Try again',
      'm3.bonus': 'Moves left bonus!', 'm3.shuffle': 'No moves - shuffle!', 'm3.chain': 'CHAIN ×{n}', 'm3.go': 'Target {s} in {m} moves',
      'm3.c2': 'Sweet!', 'm3.c3': 'Delicious!', 'm3.c4': 'Super!', 'm3.c5': 'VALP-TASTIC!', 'm3.close': 'So close! {p}%', 'm3.newLv': 'Level {n} is open!',
      'm3.tut': 'Drag a face onto its neighbour!', 'm3.mkLine': 'Line blast!', 'm3.mkBomb': 'Bomb!', 'm3.mkStar': 'Rainbow star!', 'm3.party': '🎉 VALP Party!', 'm3.left5': '5 moves left!', 'm3.movesWord': 'moves'
    },
    ko: {
      'm3.title': '🍬 발프 3매치', 'm3.play': '▶ 시작', 'm3.back': '마을로', 'm3.feedback': '💬 의견', 'm3.menu': '메뉴',
      'm3.intro': '옆에 있는 친구 둘을 바꿔서 같은 얼굴 <b>3개 이상</b>을 한 줄로 맞춰요. 이동 횟수가 끝나기 전에 목표 점수를 넘기면 성공!',
      'm3.p4': '4개 한 줄: <b>줄 폭발</b> (한 줄 전부 펑)', 'm3.pL': 'ㄱ자나 T자: <b>폭탄</b> (주변 3×3 펑)',
      'm3.p5': '5개 한 줄: <b>무지개 별</b> (바꾸면 그 얼굴 전부 펑)',
      'm3.level': '{n}단계', 'm3.moves': '남은 이동', 'm3.score': '점수', 'm3.target': '목표', 'm3.bestCombo': '최고 연쇄',
      'm3.win': '🎉 {n}단계 성공!', 'm3.lose': '이동 횟수 끝...', 'm3.next': '▶ 다음 단계', 'm3.retry': '↻ 다시 하기',
      'm3.bonus': '남은 이동 보너스!', 'm3.shuffle': '맞출 게 없어요 - 섞기!', 'm3.chain': '연쇄 ×{n}', 'm3.go': '{m}번 안에 {s}점',
      'm3.c2': '달콤해요!', 'm3.c3': '맛있어요!', 'm3.c4': '최고!', 'm3.c5': '발프-타스틱!', 'm3.close': '아까워요! {p}%', 'm3.newLv': '{n}단계가 열렸어요!',
      'm3.tut': '얼굴을 옆 칸으로 밀어 보세요!', 'm3.mkLine': '줄 폭발!', 'm3.mkBomb': '폭탄!', 'm3.mkStar': '무지개 별!', 'm3.party': '🎉 발프 파티!', 'm3.left5': '5번 남았어요!', 'm3.movesWord': '번'
    }
  });
  const t = (k, v) => L.t(k, v);

  // ---------- setup ----------
  const W = 360, H = 600, RES = 2, N = 8, CELL = 42, BX = (W - N * CELL) / 2, BY = 120;
  const cv = document.getElementById('game'), ctx = cv.getContext('2d');
  cv.width = W * RES; cv.height = H * RES;
  const fx = VALPFx.create();
  const LV_KEY = 'valp_match_level', STARS_KEY = 'valp_match_stars', BEST_KEY = 'valp_best_match', MUTE_KEY = 'valp_match_mute', TUT_KEY = 'valp_match_tut';
  const $ = id => document.getElementById(id);
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const FACES = [
    { n: 'fruckee', bg: '#69db7c' }, { n: 'blue_rabbit', bg: '#74c0fc' }, { n: 'jummy2', bg: '#f783ac' },
    { n: 'gaebulbul', bg: '#ffd43b' }, { n: 'tamgu', bg: '#b197fc' }, { n: 'hohoia', bg: '#ffa94d' }
  ].map(f => { const im = new Image(); im.src = `images/character/${f.n}_pixel.png`; return { ...f, im }; });

  function fit() { VALPTouch.place(cv, W, H, { pad: false }); }
  addEventListener('resize', fit); fit();
  VALPTouch.exitButton({ ask: () => G && G.on && G.moves < G.maxMoves });

  // ---------- sound ----------
  let ac = null, muted = lsGet(MUTE_KEY) === '1';
  const soundBtn = $('soundBtn');
  const paintSound = () => { soundBtn.textContent = muted ? '🔇' : '🔊'; };
  paintSound();
  soundBtn.onclick = e => { e.stopPropagation(); muted = !muted; lsSet(MUTE_KEY, muted ? '1' : '0'); paintSound(); soundBtn.blur(); };
  function tone(f0, f1, dur, type = 'square', vol = 0.1, delay = 0) {
    if (muted) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + delay;
      o.type = type; o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), s + dur);
      g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(0.001, s + dur);
      o.connect(g); g.connect(ac.destination); o.start(s); o.stop(s + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  const SND = {
    swap: () => tone(500, 650, 0.05, 'triangle', 0.07),
    nope: () => { tone(300, 220, 0.07, 'triangle', 0.07); tone(260, 200, 0.07, 'triangle', 0.06, 0.08); },
    pop: n => { const f = 520 * Math.pow(1.12, Math.min(10, n)); tone(f, f * 1.5, 0.08, 'square', 0.07); },
    power: () => { tone(200, 900, 0.18, 'sawtooth', 0.07); tone(900, 1400, 0.12, 'square', 0.05, 0.1); },
    boom: () => { tone(180, 50, 0.3, 'sawtooth', 0.12); },
    make: () => { tone(660, 990, 0.08, 'triangle', 0.08); tone(990, 1480, 0.1, 'triangle', 0.07, 0.07); tone(1480, 1980, 0.12, 'sine', 0.05, 0.14); },
    land: () => tone(240, 180, 0.03, 'triangle', 0.025),
    tick: i => tone(700 + i * 40, 1000 + i * 40, 0.05, 'square', 0.05),
    warn: () => { tone(880, 880, 0.08, 'square', 0.05); tone(660, 660, 0.1, 'square', 0.05, 0.1); },
    star: () => [0, 0.05, 0.1, 0.15, 0.2, 0.25].forEach((d, i) => tone(700 * Math.pow(1.12, i), 900 * Math.pow(1.12, i), 0.07, 'square', 0.05, d)),
    win: () => [0, 0.12, 0.24, 0.36].forEach((d, i) => tone(523 * Math.pow(1.26, i), 523 * Math.pow(1.26, i) * 1.01, 0.16, 'triangle', 0.1, d)),
    lose: () => [0, 0.15, 0.3].forEach((d, i) => tone(400 / Math.pow(1.19, i), 380 / Math.pow(1.19, i), 0.18, 'triangle', 0.09, d))
  };

  // ---------- levels ----------
  // Balance 2026-12-20 (bot sim, 6-10 runs per level): with 6 kinds a careful player scores only ~1300-1800 in 22 moves,
  // so the old curve (Lv4 2550, Lv6 3750) was a wall at Lv4. Now 5 kinds everywhere; target grows slowly and
  // moves shrink a little. Casual bot (70% best move): Lv1 always, Lv5 ~3 in 4, Lv10 ~2 in 3, later ~1 in 2.
  const levelInfo = n => ({ target: n <= 10 ? 1000 + (n - 1) * 250 : 3250 + (n - 10) * 50, moves: Math.max(19, 22 - Math.floor((n - 1) / 7)), kinds: 5 });
  const getOpen = () => Math.max(1, +lsGet(LV_KEY) || 1);
  const getStars = () => { try { return JSON.parse(lsGet(STARS_KEY) || '{}') || {}; } catch (e) { return {}; } };

  // ---------- board ----------
  //   tile = { k: kind 0..5 (-1 = star), p: null | 'row' | 'col' | 'bomb' | 'star', x, y (drawn position in cells), die: 0.. }
  let G = null, uid = 1;
  const inB = (r, c) => r >= 0 && c >= 0 && r < N && c < N;
  const mk = (k, r, c) => ({ id: uid++, k, p: null, x: c, y: r, die: 0, pop: 0 });
  function randKind(r, c, grid) {
    for (let i = 0; i < 20; i++) {
      const k = Math.floor(Math.random() * G.kinds);
      const h = c >= 2 && grid[r][c - 1] && grid[r][c - 2] && grid[r][c - 1].k === k && grid[r][c - 2].k === k;
      const v = r >= 2 && grid[r - 1][c] && grid[r - 2][c] && grid[r - 1][c].k === k && grid[r - 2][c].k === k;
      if (!h && !v) return k;
    }
    return Math.floor(Math.random() * G.kinds);
  }
  function fillNew() {
    const g = Array.from({ length: N }, () => Array(N).fill(null));
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { g[r][c] = mk(randKind(r, c, g), r, c); g[r][c].y = r - N - 1; }
    return g;
  }
  function newLevel(n) {
    const li = levelInfo(n);
    G = { on: true, level: n, target: li.target, maxMoves: li.moves, moves: 0, kinds: li.kinds, score: 0, shown: 0, chain: 0, bestChain: 0,
      grid: null, sel: null, busy: false, queue: [], idle: 0, hint: null, done: false, ending: false,
      introT: 2.4, nope: null, nopeT: 0, party: -1, partyT: 0, partyDone: false, warned5: false, swaps: 0 };
    G.grid = fillNew();
    let tries = 0; while (!findMove() && tries++ < 20) G.grid = fillNew();
    fx.clear();
  }

  // ---------- matching ----------
  function findRuns(g) {
    const runs = [];
    for (let r = 0; r < N; r++) { let s = 0; for (let c = 1; c <= N; c++) { if (c < N && g[r][c] && g[r][s] && g[r][c].k >= 0 && g[r][c].k === g[r][s].k) continue; if (c - s >= 3 && g[r][s] && g[r][s].k >= 0) runs.push({ h: true, r, c: s, len: c - s }); s = c; } }
    for (let c = 0; c < N; c++) { let s = 0; for (let r = 1; r <= N; r++) { if (r < N && g[r][c] && g[s][c] && g[r][c].k >= 0 && g[r][c].k === g[s][c].k) continue; if (r - s >= 3 && g[s][c] && g[s][c].k >= 0) runs.push({ h: false, r: s, c, len: r - s }); s = r; } }
    return runs;
  }
  const runCells = run => Array.from({ length: run.len }, (_, i) => run.h ? [run.r, run.c + i] : [run.r + i, run.c]);
  function findMove() {
    const g = G.grid;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) {
      const r2 = r + dr, c2 = c + dc; if (!inB(r2, c2)) continue;
      if (g[r][c].p === 'star' || g[r2][c2].p === 'star') return [[r, c], [r2, c2]];
      [g[r][c], g[r2][c2]] = [g[r2][c2], g[r][c]];
      const ok = findRuns(g).length > 0;
      [g[r][c], g[r2][c2]] = [g[r2][c2], g[r][c]];
      if (ok) return [[r, c], [r2, c2]];
    }
    return null;
  }

  // what a power clears
  function blast(r, c, tile, set, chainPowers) {
    const add = (rr, cc) => { if (inB(rr, cc) && G.grid[rr][cc] && !set.has(rr * N + cc)) { set.add(rr * N + cc); const tl = G.grid[rr][cc]; if (tl.p && tl !== tile) chainPowers.push([rr, cc, tl]); } };
    if (tile.p === 'row') { for (let i = 0; i < N; i++) add(r, i); beam(r, c, true); }
    else if (tile.p === 'col') { for (let i = 0; i < N; i++) add(i, c); beam(r, c, false); }
    else if (tile.p === 'bomb') { for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) add(r + dr, c + dc); fx.ring(cx(c), cy(r), { color: '#ffd166', r: CELL * 1.6 }); fx.shake(5, 0.25); SND.boom(); }
    else if (tile.p === 'star') { const k = G.starKind != null ? G.starKind : Math.floor(Math.random() * G.kinds); starClear(k, r, c, set, chainPowers); }
  }
  function starClear(k, r, c, set, chainPowers) {
    for (let rr = 0; rr < N; rr++) for (let cc = 0; cc < N; cc++) {
      const tl = G.grid[rr][cc];
      if (tl && (tl.k === k || k === 'all')) { set.add(rr * N + cc); if (tl.p && tl.p !== 'star') chainPowers.push([rr, cc, tl]); zap(r, c, rr, cc); }
    }
    SND.star(); fx.flash('#ffffff', 0.15, 0.3);
  }
  let beams = [], zaps = [];
  let lastPower = 0;
  function beam(r, c, horiz) { beams.push({ r, c, h: horiz, t: 0 }); if (clock - lastPower > 0.08) { lastPower = clock; SND.power(); } fx.shake(3, 0.2); }
  function zap(r0, c0, r, c) { zaps.push({ x0: cx(c0), y0: cy(r0), x1: cx(c), y1: cy(r), t: 0 }); }
  const cx = c => BX + (c + 0.5) * CELL, cy = r => BY + (r + 0.5) * CELL;

  // clear matches (and the powers they hit), make new powers, then let things fall
  function resolve(swapA, swapB, forced) {
    const g = G.grid, runs = findRuns(g), set = new Set(forced || []), chainPowers = [], make = [];
    if (!runs.length && !set.size) return false;
    // which cells are in a horizontal and a vertical run at the same time -> bomb
    const hCells = new Map(), vCells = new Map();
    runs.forEach((run, i) => runCells(run).forEach(([r, c]) => (run.h ? hCells : vCells).set(r * N + c, i)));
    const usedRuns = new Set();
    for (const [id, hi] of hCells) if (vCells.has(id)) {
      const vi = vCells.get(id); if (usedRuns.has(hi) || usedRuns.has(vi)) continue;
      usedRuns.add(hi); usedRuns.add(vi);
      const big = Math.max(runs[hi].len, runs[vi].len);
      make.push({ id, k: g[Math.floor(id / N)][id % N].k, p: big >= 5 ? 'star' : 'bomb' });
    }
    runs.forEach((run, i) => {
      const cells = runCells(run);
      cells.forEach(([r, c]) => set.add(r * N + c));
      if (usedRuns.has(i) || run.len < 4) return;
      // the power appears where the player moved a face into the run, else in the middle
      let at = cells[Math.floor((run.len - 1) / 2)];
      for (const s of [swapA, swapB]) if (s && cells.some(([r, c]) => r === s[0] && c === s[1])) { at = s; break; }
      make.push({ id: at[0] * N + at[1], k: g[at[0]][at[1]].k, p: run.len >= 5 ? 'star' : (run.h ? 'row' : 'col') });
    });
    // powers inside the cleared cells go off (and can set off more)
    for (const id of set) { const tl = g[Math.floor(id / N)][id % N]; if (tl && tl.p) chainPowers.push([Math.floor(id / N), id % N, tl]); }
    const fired = new Set();
    while (chainPowers.length) {
      const [r, c, tl] = chainPowers.shift();
      if (fired.has(tl.id)) continue; fired.add(tl.id);
      blast(r, c, tl, set, chainPowers);
    }
    G.starKind = null;
    // score
    G.chain++; G.bestChain = Math.max(G.bestChain, G.chain);
    const pts = set.size * 10 * G.chain + make.length * 50;
    G.score += pts;
    let sx = 0, sy = 0; set.forEach(id => { sx += cx(id % N); sy += cy(Math.floor(id / N)); });
    if (set.size) { sx /= set.size; sy /= set.size; fx.text(sx, sy, '+' + pts, { color: '#fff', size: 14 + Math.min(10, set.size) }); }
    if (G.chain >= 2) {
      fx.text(W / 2, BY + N * CELL / 2 - 40, t('m3.c' + Math.min(5, G.chain)), { color: '#ffd166', size: 22 + Math.min(4, G.chain) * 3, life: 1 });
      fx.text(W / 2, BY + N * CELL / 2 - 12, t('m3.chain', { n: G.chain }), { color: '#fff', size: 15, life: 1 });
      fx.zoom(Math.min(0.06, 0.015 * G.chain), 0.25, W / 2, BY + N * CELL / 2);
    }
    SND.pop(G.chain + set.size / 4);
    VALPTouch.buzz(Math.min(60, 8 + set.size * 2));
    // mark dying tiles; new powers stay (they take the place of one cleared face)
    const keep = new Set(make.map(m => m.id));
    set.forEach(id => {
      const r = Math.floor(id / N), c = id % N, tl = g[r][c]; if (!tl) return;
      if (keep.has(id)) return;
      tl.die = 0.001;
      fx.sparks(cx(c), cy(r), { n: 6, colors: [FACES[tl.k] ? FACES[tl.k].bg : '#fff', '#fff'], speed: 150 });
    });
    make.forEach(m => {
      const r = Math.floor(m.id / N), c = m.id % N, tl = g[r][c]; tl.p = m.p; tl.k = m.p === 'star' ? -1 : m.k; tl.pop = 0.45;
      fx.ring(cx(c), cy(r), { color: '#fff', r: 34 });
      if (!G.done) fx.text(cx(c), cy(r) - 26, t(m.p === 'star' ? 'm3.mkStar' : m.p === 'bomb' ? 'm3.mkBomb' : 'm3.mkLine'), { color: '#c8b6ff', size: 14, life: 1 });
    });
    if (make.length && !G.done) SND.make();
    G.busy = true;
    G.after = 'fall';
    return true;
  }
  function fall() {
    const g = G.grid;
    for (let c = 0; c < N; c++) {
      let w = N - 1;
      for (let r = N - 1; r >= 0; r--) if (g[r][c] && !g[r][c].die) { const tl = g[r][c]; g[r][c] = null; g[w][c] = tl; w--; }
      for (let r = 0; r < N; r++) if (g[r][c] && g[r][c].die) g[r][c] = null;
      let k = 0;
      for (let r = w; r >= 0; r--) { const tl = mk(Math.floor(Math.random() * G.kinds), r, c); tl.y = -1 - k; k++; g[r][c] = tl; }
    }
    G.after = 'check';
  }

  // ---------- turns ----------
  function trySwap(a, b) {
    if (!G.on || G.busy || G.done) return;
    const g = G.grid, A = g[a[0]][a[1]], B = g[b[0]][b[1]];
    g[a[0]][a[1]] = B; g[b[0]][b[1]] = A;
    G.sel = null; G.idle = 0; G.hint = null; G.chain = 0;
    SND.swap();
    // a star swapped with something
    if (A.p === 'star' || B.p === 'star') {
      G.moves++;
      const star = A.p === 'star' ? A : B, other = star === A ? B : A, at = star === A ? b : a;
      const set = new Set([at[0] * N + at[1]]), cp = [];
      if (other.p === 'star') { starClear('all', at[0], at[1], set, cp); }
      else { starClear(other.k, at[0], at[1], set, cp); }
      star.p = null; star.k = 0;           // (it is in the set, so it goes away)
      G.pendingForced = [...set]; G.pendingPowers = cp;
      G.busy = true; G.after = 'forced';
      return;
    }
    G.busy = true; G.after = 'swapcheck'; G.swap = [a, b];
  }
  function step() {
    // called when everything stopped moving
    const what = G.after; G.after = null;
    if (what === 'swapcheck') {
      const [a, b] = G.swap;
      if (resolve(a, b)) { G.moves++; if (++G.swaps >= 2) lsSet(TUT_KEY, '1'); return; }
      const g = G.grid; [g[a[0]][a[1]], g[b[0]][b[1]]] = [g[b[0]][b[1]], g[a[0]][a[1]]];
      SND.nope(); VALPTouch.buzz(20); G.nope = [a, b]; G.nopeT = 0.45; G.after = 'idle'; return;
    }
    if (what === 'forced') { const f = G.pendingForced; G.pendingForced = null; resolveForced(f, G.pendingPowers); return; }
    if (what === 'fall') { fall(); return; }
    if (what === 'check') { if (resolve(null, null)) return; endTurn(); return; }
    G.busy = false;
  }
  function resolveForced(ids, powers) {
    const set = new Set(ids), fired = new Set(), queue = powers.slice();
    while (queue.length) { const [r, c, tl] = queue.shift(); if (fired.has(tl.id)) continue; fired.add(tl.id); blast(r, c, tl, set, queue); }
    G.chain++;
    const pts = set.size * 15; G.score += pts;
    fx.text(W / 2, BY + N * CELL / 2, '+' + pts, { color: '#ffd166', size: 26 });
    set.forEach(id => { const tl = G.grid[Math.floor(id / N)][id % N]; if (tl) tl.die = 0.001; });
    VALPTouch.buzz(60);
    G.after = 'fall';
  }
  function endTurn() {
    G.busy = false; G.chain = 0;
    if (G.done) { if (G.partyDone) showWin(); return; }
    if (G.score >= G.target && !G.done) { win(); return; }
    if (G.maxMoves - G.moves === 5 && !G.warned5) { G.warned5 = true; SND.warn(); fx.text(W / 2, BY + N * CELL / 2, t('m3.left5'), { color: '#ff9f6b', size: 20, life: 1.3 }); }
    if (G.moves >= G.maxMoves && !G.done) { lose(); return; }
    if (!findMove()) { fx.text(W / 2, BY + N * CELL / 2, t('m3.shuffle'), { color: '#fff', size: 18, life: 1.4 }); shuffle(); }
  }
  function shuffle() {
    const all = G.grid.flat();
    for (let tries = 0; tries < 50; tries++) {
      for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) G.grid[r][c] = all[r * N + c];
      if (!findRuns(G.grid).length && findMove()) return;
    }
    G.grid = fillNew();
  }

  // ---------- end of level ----------
  function starsFor(score) { return score >= G.target * 1.8 ? 3 : score >= G.target * 1.35 ? 2 : score >= G.target ? 1 : 0; }
  // the VALP Party: every move left turns a random face into a line blast (+150), then they all go off
  function win() {
    G.done = true;
    const left = G.maxMoves - G.moves;
    SND.win(); fx.sparks(W / 2, BY + 160, { n: 50, colors: FACES.map(f => f.bg), speed: 280 });
    fx.text(W / 2, BY + N * CELL / 2 - 20, left > 0 ? t('m3.party') : t('m3.win', { n: G.level }), { color: '#ffd166', size: 26, life: 1.4 });
    if (left > 0) { G.party = left; G.partyT = 0.9; }
    else { G.partyDone = true; showWin(); }
  }
  function partyTick() {
    const g = G.grid, plain = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (g[r][c] && !g[r][c].p && !g[r][c].die) plain.push([r, c]);
    if (G.party > 0 && plain.length) {
      const [r, c] = plain[Math.floor(Math.random() * plain.length)], tl = g[r][c];
      tl.p = Math.random() < 0.5 ? 'row' : 'col'; tl.pop = 0.4;
      G.moves++; G.score += 150; G.party--;
      fx.text(cx(c), cy(r), '+150', { color: '#9bd77a', size: 15 });
      fx.ring(cx(c), cy(r), { color: '#ffd166', r: 26 });
      SND.tick(G.maxMoves - G.party); VALPTouch.buzz(8);
      G.partyT = 0.16;
      return;
    }
    // set them all off
    G.party = 0; G.partyDone = true;
    const ids = [], powers = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const tl = g[r][c]; if (tl && tl.p && !tl.die) { ids.push(r * N + c); powers.push([r, c, tl]); } }
    if (!ids.length) { showWin(); return; }
    G.pendingForced = ids; G.pendingPowers = powers; G.busy = true; G.after = 'forced';
  }
  function showWin() {
    if (G.shownWin) return; G.shownWin = true;
    const st = starsFor(G.score), all = getStars();
    all[G.level] = Math.max(all[G.level] || 0, st); lsSet(STARS_KEY, JSON.stringify(all));
    const opened = getOpen() <= G.level;
    if (opened) { lsSet(LV_KEY, String(G.level + 1)); lsSet(BEST_KEY, 'Lv ' + G.level); }
    setTimeout(() => {
      G.on = false;
      $('resultTitle').textContent = t('m3.win', { n: G.level });
      $('resultStars').textContent = '★'.repeat(st) + '☆'.repeat(3 - st);
      $('resultRec').textContent = opened ? t('m3.newLv', { n: G.level + 1 }) : '';
      fillResult(); $('againBtn').textContent = t('m3.next'); $('againBtn').onclick = () => start(G.level + 1);
      $('result').hidden = false;
    }, 900);
  }
  function lose() {
    G.done = true; SND.lose();
    setTimeout(() => {
      G.on = false;
      $('resultTitle').textContent = t('m3.lose');
      $('resultStars').textContent = '☆☆☆';
      $('resultRec').textContent = t('m3.close', { p: Math.floor(G.score / G.target * 100) });
      fillResult(); $('againBtn').textContent = t('m3.retry'); $('againBtn').onclick = () => start(G.level);
      $('result').hidden = false;
    }, 900);
  }
  function fillResult() { $('rScore').textContent = G.score; $('rTarget').textContent = G.target; $('rCombo').textContent = G.bestChain; }

  // ---------- input ----------
  let press = null;
  function cellAt(e) {
    const rc = cv.getBoundingClientRect();
    const x = (e.clientX - rc.left) / rc.width * W, y = (e.clientY - rc.top) / rc.height * H;
    const c = Math.floor((x - BX) / CELL), r = Math.floor((y - BY) / CELL);
    return { r, c, x, y, ok: inB(r, c) };
  }
  cv.addEventListener('pointerdown', e => {
    if (!G || !G.on || G.busy || G.done) return;
    if (G.introT > 0.25) G.introT = 0.25;
    const p = cellAt(e); if (!p.ok) { G.sel = null; return; }
    e.preventDefault();
    tone(1, 1, 0.01, 'sine', 0.0001);
    try { cv.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    if (G.sel && Math.abs(G.sel[0] - p.r) + Math.abs(G.sel[1] - p.c) === 1) { trySwap(G.sel, [p.r, p.c]); press = null; return; }
    press = { r: p.r, c: p.c, x: p.x, y: p.y, id: e.pointerId };
    G.sel = [p.r, p.c];
  });
  cv.addEventListener('pointermove', e => {
    if (!press || e.pointerId !== press.id) return;
    const p = cellAt(e), dx = p.x - press.x, dy = p.y - press.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < CELL * 0.4) return;
    const to = Math.abs(dx) > Math.abs(dy) ? [press.r, press.c + Math.sign(dx)] : [press.r + Math.sign(dy), press.c];
    const from = [press.r, press.c]; press = null;
    if (inB(to[0], to[1])) trySwap(from, to); else G.sel = null;
  });
  cv.addEventListener('pointerup', () => { press = null; });

  // ---------- drawing ----------
  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  let clock = 0;
  function drawTile(c, tl, x, y, s) {
    const f = FACES[tl.k];
    c.save(); c.translate(x + s / 2, y + s / 2);
    let sc = 1;
    if (tl.die) sc = tl.die < 0.06 ? 1 + tl.die * 3 : Math.max(0, 1.18 - (tl.die - 0.06) / 0.14 * 1.18);
    if (tl.pop > 0) sc *= 1 + Math.sin(tl.pop / 0.35 * Math.PI) * 0.25;
    c.scale(sc, sc);
    const h = s / 2 - 2;
    if (tl.p === 'star') {
      const g = c.createLinearGradient(-h, -h, h, h);
      FACES.forEach((ff, i) => g.addColorStop(i / (FACES.length - 1), ff.bg));
      c.fillStyle = g; c.rotate(clock * 1.5);
      c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? h * 0.45 : h; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
      c.restore(); return;
    }
    c.fillStyle = f.bg; roundRect(c, -h, -h, h * 2, h * 2, 9); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; roundRect(c, -h + 4, -h + 3, h * 2 - 8, 6, 3); c.fill();
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(-h + 4, h - 5, h * 2 - 8, 3);
    c.imageSmoothingEnabled = false;
    if (f.im.complete && f.im.naturalWidth) c.drawImage(f.im, -h + 3, -h + 3, h * 2 - 6, h * 2 - 6);
    if (tl.die) { c.fillStyle = `rgba(255,255,255,${Math.max(0, 0.8 - tl.die * 4)})`; roundRect(c, -h, -h, h * 2, h * 2, 9); c.fill(); }
    if (tl.p === 'row' || tl.p === 'col') {
      c.strokeStyle = '#fff'; c.lineWidth = 3; c.globalAlpha = 0.6 + 0.4 * Math.sin(clock * 8);
      for (const d of [-1, 1]) { c.beginPath(); if (tl.p === 'row') { c.moveTo(-h + 2, d * (h - 4)); c.lineTo(h - 2, d * (h - 4)); } else { c.moveTo(d * (h - 4), -h + 2); c.lineTo(d * (h - 4), h - 2); } c.stroke(); }
      c.fillStyle = '#fff';
      const arr = (ax, ay, rot) => { c.save(); c.translate(ax, ay); c.rotate(rot); c.beginPath(); c.moveTo(4, 0); c.lineTo(-3, -4); c.lineTo(-3, 4); c.fill(); c.restore(); };
      if (tl.p === 'row') { arr(h - 3, 0, 0); arr(-h + 3, 0, Math.PI); } else { arr(0, h - 3, Math.PI / 2); arr(0, -h + 3, -Math.PI / 2); }
      c.globalAlpha = 1;
    } else if (tl.p === 'bomb') {
      c.strokeStyle = '#fff'; c.lineWidth = 3; c.globalAlpha = 0.6 + 0.4 * Math.sin(clock * 8);
      roundRect(c, -h + 1, -h + 1, h * 2 - 2, h * 2 - 2, 9); c.stroke(); c.globalAlpha = 1;
      c.font = '14px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('💣', h - 8, -h + 9);
    }
    c.restore();
  }
  function drawBoard(c) {
    c.fillStyle = 'rgba(0,0,0,.35)'; roundRect(c, BX - 6, BY - 6, N * CELL + 12, N * CELL + 12, 12); c.fill();
    for (let r = 0; r < N; r++) for (let cc = 0; cc < N; cc++) { c.fillStyle = (r + cc) % 2 ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.1)'; c.fillRect(BX + cc * CELL, BY + r * CELL, CELL, CELL); }
    c.save(); c.beginPath(); c.rect(BX - 6, BY - 2, N * CELL + 12, N * CELL + 8); c.clip();
    for (let r = 0; r < N; r++) for (let cc = 0; cc < N; cc++) {
      const tl = G.grid[r][cc]; if (!tl) continue;
      let ox = 0, oy = 0;
      if (G.hint && !G.busy && G.hint.some(([hr, hc]) => hr === r && hc === cc)) {
        ox = Math.sin(clock * 14) * 2.5;
        c.fillStyle = `rgba(255,236,150,${0.25 + 0.2 * Math.sin(clock * 6)})`; roundRect(c, BX + cc * CELL, BY + r * CELL, CELL, CELL, 10); c.fill();
      }
      if (G.nopeT > 0 && G.nope && G.nope.some(([nr, nc]) => nr === r && nc === cc)) ox = Math.sin(G.nopeT * 60) * 4 * (G.nopeT / 0.45);
      drawTile(c, tl, BX + tl.x * CELL + ox, BY + tl.y * CELL + oy, CELL);
    }
    c.restore();
    if (G.sel) { const [r, cc] = G.sel; c.strokeStyle = '#fff'; c.lineWidth = 3; roundRect(c, BX + cc * CELL + 1, BY + r * CELL + 1, CELL - 2, CELL - 2, 9); c.stroke(); }
    for (const b of beams) {
      const a = 1 - b.t / 0.35; c.fillStyle = `rgba(255,255,255,${a * 0.85})`;
      if (b.h) c.fillRect(BX, cy(b.r) - 8 * a, N * CELL, 16 * a); else c.fillRect(cx(b.c) - 8 * a, BY, 16 * a, N * CELL);
    }
    if (G.hint && !G.busy && G.on && !G.done && tutOn()) drawHand(c);
    c.strokeStyle = '#fff'; c.lineWidth = 2;
    for (const z of zaps) { c.globalAlpha = 1 - z.t / 0.35; c.beginPath(); c.moveTo(z.x0, z.y0); c.lineTo(z.x1, z.y1); c.stroke(); }
    c.globalAlpha = 1;
  }
  // first levels on a new device: a see-through hand slides one hinted face onto the other
  const tutOn = () => G.level <= 2 && lsGet(TUT_KEY) !== '1';
  function drawHand(c) {
    const [[r0, c0], [r1, c1]] = G.hint, k = (clock % 1.6) / 1.6;
    const m = k < 0.2 ? 0 : k > 0.7 ? 1 : (k - 0.2) / 0.5, e = m * m * (3 - 2 * m), a = k > 0.85 ? (1 - k) / 0.15 : 1;
    const x = cx(c0) + (cx(c1) - cx(c0)) * e, y = cy(r0) + (cy(r1) - cy(r0)) * e;
    c.save(); c.globalAlpha = 0.95 * a; c.font = '30px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'top'; c.fillStyle = '#fff';
    c.fillText('👆', x + 6, y + 2); c.restore();
    c.save(); c.font = 'bold 14px Galmuri11, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(0,0,0,.6)'; roundRect(c, W / 2 - 150, BY + N * CELL + 12, 300, 28, 10); c.fill();
    c.fillStyle = '#fff'; c.fillText(t('m3.tut'), W / 2, BY + N * CELL + 26); c.restore();
  }
  // the level card shown for a moment at the start (tap anywhere hides it)
  function drawIntro(c) {
    const k = G.introT, a = Math.min(1, k / 0.3, (2.4 - k) / 0.2);
    if (a <= 0) return;
    c.save(); c.globalAlpha = a;
    const y = BY + N * CELL / 2 - 60 + (1 - Math.min(1, (2.4 - k) / 0.25)) * 20;
    c.fillStyle = 'rgba(20,12,36,.88)'; roundRect(c, 40, y, W - 80, 120, 16); c.fill();
    c.strokeStyle = '#ffd166'; c.lineWidth = 3; c.stroke();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#c8b6ff'; c.font = 'bold 16px Galmuri11, monospace'; c.fillText(t('m3.level', { n: G.level }), W / 2, y + 26);
    c.fillStyle = '#ffd166'; c.font = 'bold 30px Galmuri11, monospace'; c.fillText('🎯 ' + G.target, W / 2, y + 62);
    c.fillStyle = '#fff'; c.font = 'bold 14px Galmuri11, monospace'; c.fillText(`${t('m3.moves')}: ${G.maxMoves}`, W / 2, y + 96);
    c.restore();
  }
  function drawHud(c) {
    if (G.shown < G.score) G.shown = Math.min(G.score, G.shown + Math.max(3, Math.ceil((G.score - G.shown) * 0.12)));
    c.textBaseline = 'middle';
    // level + moves
    c.fillStyle = 'rgba(0,0,0,.35)'; roundRect(c, 12, 12, 92, 70, 10); c.fill();
    c.textAlign = 'center'; c.fillStyle = '#c8b6ff'; c.font = 'bold 11px Galmuri11, monospace'; c.fillText(t('m3.moves'), 58, 28);
    const left = G.maxMoves - G.moves;
    c.font = 'bold 30px Galmuri11, monospace'; c.fillStyle = left <= 3 ? (Math.floor(clock * 4) % 2 ? '#ff7b54' : '#fff') : '#fff'; c.fillText(left, 58, 58);
    // score + target bar
    c.fillStyle = 'rgba(0,0,0,.35)'; roundRect(c, 112, 12, W - 124, 70, 10); c.fill();
    c.textAlign = 'left'; c.font = 'bold 12px Galmuri11, monospace'; c.fillStyle = '#c8b6ff'; c.fillText(t('m3.level', { n: G.level }), 124, 28);
    c.textAlign = 'right'; c.fillStyle = '#ffd166'; c.font = 'bold 22px Galmuri11, monospace'; c.fillText(G.shown, W - 22, 30);
    const bx = 124, bw = W - 148, by = 50;
    c.fillStyle = 'rgba(255,255,255,.12)'; roundRect(c, bx, by, bw, 12, 6); c.fill();
    const fr = Math.min(1, G.shown / (G.target * 1.8));
    c.fillStyle = G.shown >= G.target ? '#9bd77a' : '#ffd166'; roundRect(c, bx, by, Math.max(12, bw * fr), 12, 6); c.fill();
    [1, 1.35, 1.8].forEach((m, i) => { const x = bx + bw * (m / 1.8) - (i === 2 ? 6 : 0); c.font = '12px sans-serif'; c.textAlign = 'center'; c.fillStyle = G.shown >= G.target * m ? '#ffd166' : 'rgba(255,255,255,.4)'; c.fillText('★', x, by + 22); });
    c.textAlign = 'left'; c.font = '11px Galmuri11, monospace'; c.fillStyle = '#ddd'; c.fillText(`${t('m3.target')} ${G.target}`, bx, by + 22);
  }
  function draw() {
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#4b2e6b'); g.addColorStop(1, '#1e1530');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.05)';
    for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc((i * 83 + clock * 6) % (W + 60) - 30, 40 + (i * 131) % H, 10 + (i % 3) * 8, 0, 7); ctx.fill(); }
    ctx.save(); fx.camera(ctx, W, H);
    drawBoard(ctx);
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    drawHud(ctx);
    if (G.introT > 0) drawIntro(ctx);
    fx.drawScreen(ctx, W, H);
  }

  // ---------- loop ----------
  let last = performance.now(), lastLand = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    clock += dt; fx.update(dt);
    beams.forEach(b => b.t += dt); beams = beams.filter(b => b.t < 0.35);
    zaps.forEach(z => z.t += dt); zaps = zaps.filter(z => z.t < 0.35);
    if (G) {
      let moving = false, landedNow = false;
      if (G.introT > 0) G.introT = Math.max(0, G.introT - dt);
      if (G.nopeT > 0) G.nopeT = Math.max(0, G.nopeT - dt);
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const tl = G.grid[r][c]; if (!tl) continue;
        if (tl.pop > 0) tl.pop = Math.max(0, tl.pop - dt);
        if (tl.die) { tl.die += dt; if (tl.die < 0.2) moving = true; continue; }
        const sp = 11 * dt;
        if (tl.x !== c) { tl.x += Math.sign(c - tl.x) * Math.min(Math.abs(c - tl.x), sp); moving = true; }
        if (tl.y !== r) { tl.y += Math.sign(r - tl.y) * Math.min(Math.abs(r - tl.y), sp * (tl.y < r ? 1.4 : 1)); moving = true; if (tl.y === r) { tl.pop = Math.max(tl.pop, 0.12); landedNow = true; } }
      }
      if (landedNow && clock - lastLand > 0.09) { lastLand = clock; SND.land(); }
      if (!moving && G.after) step();
      else if (!moving && G.busy && !G.after) G.busy = false;
      if (!moving && !G.busy && G.party >= 0 && !G.partyDone) { G.partyT -= dt; if (G.partyT <= 0) partyTick(); }
      const hintAfter = tutOn() ? 1.2 : G.level <= 3 ? 3.5 : 6;
      if (G.on && !G.busy && !G.done) { G.idle += dt; if (G.idle > hintAfter && !G.hint) G.hint = findMove(); }
      draw();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => { last = performance.now(); });

  // ---------- menus ----------
  let pickLv = getOpen();
  function paintMenu() {
    const open = getOpen(), st = getStars();
    pickLv = Math.max(1, Math.min(open, pickLv));
    $('levelMenu').textContent = t('m3.level', { n: pickLv });
    const li = levelInfo(pickLv);
    $('lvPick').textContent = `${'★'.repeat(st[pickLv] || 0)}${'☆'.repeat(3 - (st[pickLv] || 0))}  ·  ${t('m3.go', { s: li.target, m: li.moves })}`;
    $('lvDown').disabled = pickLv <= 1; $('lvUp').disabled = pickLv >= open;
  }
  function showMenu() { $('result').hidden = true; $('menu').hidden = false; pickLv = getOpen(); paintMenu(); }
  function start(n) {
    $('menu').hidden = true; $('result').hidden = true;
    newLevel(n || pickLv);
  }
  $('startBtn').onclick = () => start(pickLv);
  $('lvDown').onclick = () => { pickLv--; paintMenu(); };
  $('lvUp').onclick = () => { pickLv++; paintMenu(); };
  $('menuBtn').onclick = showMenu;
  L.onChange(() => { if (!$('menu').hidden) paintMenu(); });
  addEventListener('keydown', e => { if (e.code === 'Enter' && !$('menu').hidden) { e.preventDefault(); start(pickLv); } });

  newLevel(getOpen()); G.on = false;
  showMenu();
  window.__match = { get G() { return G; }, swap: trySwap, findMove, runs: () => findRuns(G.grid), start: n => start(n) };
})();
