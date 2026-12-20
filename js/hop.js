// VALP Town - Road Hop (hop.html), an endless "cross the road" hopper (2026-12-20).
//
//   Hop forward one row at a time across grass, roads, rivers and train tracks. The world is made up as you go.
//   Grass: safe, but trees block the way. Roads: cars and buses. River: ride logs and lily pads (water = splash).
//   Tracks: a red light blinks, then a fast train comes. Frank (the raid boss) walks slowly up from behind,
//   so standing still too long is not safe either. Clovers on the grass are a little bonus (+1 each).
//   Score = rows forward + clovers. Best: localStorage 'valp_best_hop'. Chosen hopper: 'valp_hop_char'. Mute: 'valp_hop_mute'.
//   Controls: tap = forward, swipe = left / right / back, arrows / WASD.
//   Polish 2026-12-20: a swipe hops as soon as the finger has moved far enough (no wait for lifting it),
//   a 👑 flag shows where your best score is (moves closer as you pick clovers), cheers every 25 steps,
//   a red edge + heartbeat when Frank is close, first-time tips at the first river / train track in
//   practice games, landing squash and dust, a shake when a train roars past.
(() => {
  const L = window.VALPLang;
  // Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
  VALPLang.add({ vi: {
      'hp.title': '🐸 Nhảy Qua Đường', 'hp.start': '▶ Bắt đầu', 'hp.back': 'Về làng', 'hp.feedback': '💬 Góp ý',
      'hp.intro': 'Nhảy qua đường, sông và đường ray càng xa càng tốt! <b>Chạm</b> để nhảy tới, <b>vuốt</b> trái / phải / lùi. Bàn phím: phím mũi tên hoặc WASD.',
      'hp.tips': 'Đứng trên khúc gỗ và lá sen để qua sông. Đừng chần chừ: <b>Frank</b> đang từ từ đuổi theo phía sau!',
      'hp.pick': 'Ai sẽ nhảy?', 'hp.best': 'Kỷ lục', 'hp.steps': 'Số bước tiến', 'hp.clovers': 'Cỏ bốn lá', 'hp.again': 'Chơi lại', 'hp.menu': 'Menu',
      'hp.newBest': '🎉 Kỷ lục mới!', 'hp.car': 'Bíp bíp! Bị xe tông', 'hp.train': 'Tu tu! Tàu hỏa tông rồi', 'hp.water': 'Tõm! Rơi xuống sông', 'hp.saved': 'Lượt tập: thử lại từ bãi cỏ!',
      'hp.drift': 'Bị nước cuốn trôi', 'hp.frank': 'Frank bắt được bạn rồi!', 'hp.tap': 'Chạm để nhảy!', 'hp.hurry': 'Frank đang tới!',
      'hp.tipRiver': '🪵 Chỉ nhảy lên khúc gỗ hoặc lá sen!', 'hp.tipRail': '🚨 Đèn đỏ nhấp nháy = tàu sắp tới. Chờ đã!', 'hp.record': '🎉 Kỷ lục mới!', 'hp.flag': 'KỶ LỤC', 'hp.miles': '{n} bước! 👏'
    } });
  L.add({
    en: {
      'hp.title': '🐸 Road Hop', 'hp.start': '▶ Start', 'hp.back': 'Back to town', 'hp.feedback': '💬 Feedback',
      'hp.intro': 'Hop across roads, rivers and train tracks as far as you can! <b>Tap</b> to hop forward, <b>swipe</b> left / right / back. Keyboard: arrow keys or WASD.',
      'hp.tips': 'Ride the logs and lily pads on the river. Do not dawdle: <b>Frank</b> is slowly coming from behind!',
      'hp.pick': 'Who hops?', 'hp.best': 'Best', 'hp.steps': 'Steps forward', 'hp.clovers': 'Clovers', 'hp.again': 'Play again', 'hp.menu': 'Menu',
      'hp.newBest': '🎉 New best score!', 'hp.car': 'Beep beep! Hit by a car', 'hp.train': 'Choo choo! The train got you', 'hp.water': 'Splash! Fell in the river', 'hp.saved': 'Practice: one more try from the grass!',
      'hp.drift': 'Floated away down the river', 'hp.frank': 'Frank caught you!', 'hp.tap': 'Tap to hop!', 'hp.hurry': 'Frank is coming!',
      'hp.tipRiver': '🪵 Only hop on logs and lily pads!', 'hp.tipRail': '🚨 Red light blinking = train coming. Wait!', 'hp.record': '🎉 New record!', 'hp.flag': 'BEST', 'hp.miles': '{n} steps! 👏'
    },
    ko: {
      'hp.title': '🐸 폴짝 건너기', 'hp.start': '▶ 시작', 'hp.back': '마을로', 'hp.feedback': '💬 의견',
      'hp.intro': '길과 강과 기찻길을 폴짝폴짝 최대한 멀리 건너요! <b>탭</b>하면 앞으로, <b>밀면(스와이프)</b> 왼쪽·오른쪽·뒤로. 키보드는 화살표나 WASD.',
      'hp.tips': '강에서는 통나무와 연잎을 타요. 너무 꾸물대면 뒤에서 <b>프랭크</b>가 천천히 쫓아와요!',
      'hp.pick': '누가 뛸까요?', 'hp.best': '최고 기록', 'hp.steps': '앞으로 간 칸', 'hp.clovers': '네잎클로버', 'hp.again': '다시 하기', 'hp.menu': '메뉴',
      'hp.newBest': '🎉 최고 기록 달성!', 'hp.car': '빵빵! 차에 부딪혔어요', 'hp.train': '칙칙폭폭! 기차에 부딪혔어요', 'hp.water': '풍덩! 강에 빠졌어요', 'hp.saved': '연습판: 풀밭에서 한 번 더!',
      'hp.drift': '강물에 떠내려갔어요', 'hp.frank': '프랭크에게 잡혔어요!', 'hp.tap': '탭해서 폴짝!', 'hp.hurry': '프랭크가 와요!',
      'hp.tipRiver': '🪵 통나무와 연잎만 밟아요!', 'hp.tipRail': '🚨 빨간 불이 깜빡이면 기차가 와요. 기다려요!', 'hp.record': '🎉 최고 기록 돌파!', 'hp.flag': '최고', 'hp.miles': '{n}칸! 👏'
    }
  });
  const t = (k, v) => L.t(k, v);

  // ---------- setup ----------
  const W = 360, H = 600, RES = 2, CELL = 40, COLS = 9, ROWS_SHOWN = 16, PLAYER_FROM_BOTTOM = 4;
  const cv = document.getElementById('game'), ctx = cv.getContext('2d');
  cv.width = W * RES; cv.height = H * RES;
  const fx = VALPFx.create();
  const BEST_KEY = 'valp_best_hop', CHAR_KEY = 'valp_hop_char', MUTE_KEY = 'valp_hop_mute';
  const $ = id => document.getElementById(id);
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const getBest = () => +lsGet(BEST_KEY) || 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];

  const CHARS = ['fruckee', 'blue_rabbit', 'hohoia', 'gaebulbul', 'dont_sleeping', 'jummy1', 'jummy2', 'tamgu', 'little_ghost', 'dunkin'];
  const sheets = {};
  CHARS.forEach(n => { const im = new Image(); im.src = `images/character/${n}_walk.png`; sheets[n] = im; });
  let charName = CHARS.includes(lsGet(CHAR_KEY)) ? lsGet(CHAR_KEY) : 'fruckee';
  const frank = new Image(); frank.src = 'images/raid/frank.png';

  function fit() { VALPTouch.place(cv, W, H, { pad: false }); }
  addEventListener('resize', fit); fit();
  VALPTouch.exitButton({ ask: () => G && G.on });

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
    hop: () => tone(380, 620, 0.06, 'triangle', 0.07),
    bump: () => tone(160, 120, 0.06, 'square', 0.05),
    clover: () => { tone(880, 1320, 0.07, 'square', 0.06); tone(1320, 1760, 0.08, 'square', 0.05, 0.06); },
    crash: () => { tone(220, 60, 0.3, 'sawtooth', 0.13); tone(120, 40, 0.35, 'square', 0.08, 0.05); },
    splash: () => { for (let i = 0; i < 4; i++) tone(rnd(500, 900), 120, 0.12, 'sine', 0.06, i * 0.04); },
    bell: () => tone(1250, 1250, 0.08, 'square', 0.04),
    horn: () => { tone(330, 330, 0.18, 'sawtooth', 0.05); tone(415, 415, 0.18, 'sawtooth', 0.04); },
    grr: () => tone(110, 70, 0.4, 'sawtooth', 0.12),
    land: () => tone(200, 140, 0.04, 'triangle', 0.04),
    beat: () => { tone(90, 60, 0.09, 'sine', 0.16); tone(80, 55, 0.09, 'sine', 0.12, 0.14); },
    record: () => [0, 0.09, 0.18, 0.3].forEach((d, i) => tone([660, 830, 990, 1320][i], [660, 830, 990, 1320][i] * 1.01, 0.14, 'triangle', 0.08, d)),
    miles: () => { tone(990, 990, 0.08, 'square', 0.05); tone(1320, 1320, 0.12, 'square', 0.05, 0.08); },
    whoosh: () => tone(500, 120, 0.35, 'sawtooth', 0.05)
  };

  // ---------- the world, row by row ----------
  //   lane = { type: 'grass'|'road'|'river'|'rail', dir, speed, items: [{x, w, kind, color}], trees: Set(col), clovers: Set(col),
  //            pads: Set(col) (river with lily pads, speed 0), train: { t, x, on } }
  const CAR_COLORS = ['#e0483e', '#4dabf7', '#ffd43b', '#9775fa', '#ff922b', '#f783ac', '#ffffff'];
  const WRAP = COLS + 8;           // items wrap around this many columns (some off screen on each side)
  let lanes = [];
  let planType = 'grass', planLeft = 0;

  // The first 3 games on this device start gentler (kids were hit after 3-7 hops): the first 16 rows have
  // more grass, one road/river at a time, slower cars (no buses) and slower logs. 'valp_hop_runs' counts games.
  const RUNS_KEY = 'valp_hop_runs', EASY_ROWS = 16;
  let easy = false;
  function makeLane(r) {
    const d = Math.min(1, r / 160), e = easy && r < EASY_ROWS;
    if (r < 4) return grassLane(r, r === 0 ? 0 : 0.12);
    if (planLeft <= 0) {
      const prev = planType;
      const choices = [['grass', e ? 5 : 3], ['road', 3.5 + d * 2], ['river', 2.2 + d], ['rail', r > 12 ? 0.9 + d : 0]].filter(c => c[0] !== prev || c[0] === 'road');
      let x = Math.random() * choices.reduce((a, c) => a + c[1], 0);
      planType = choices.find(c => (x -= c[1]) <= 0)[0];
      planLeft = planType === 'grass' ? 1 + Math.floor(rnd(0, 2.5)) : planType === 'rail' ? 1 + (Math.random() < 0.3 ? 1 : 0) : 1 + Math.floor(rnd(0, 2 + d * 3));
    }
    if (e && planType !== 'grass') planLeft = Math.min(planLeft, 1);
    planLeft--;
    if (planType === 'grass') return grassLane(r, 0.22);
    if (planType === 'road') return roadLane(r, d, e);
    if (planType === 'river') return riverLane(r, d, e);
    return railLane(r, d);
  }
  function grassLane(r, treeChance) {
    const L0 = { type: 'grass', trees: new Set(), clovers: new Set(), items: [], dir: 0, speed: 0, shade: r % 2 };
    for (let c = 0; c < COLS; c++) if (Math.random() < treeChance && !(r < 3 && c === 4)) L0.trees.add(c);
    if (L0.trees.size >= COLS - 1) L0.trees.delete(4);
    if (r > 3 && Math.random() < 0.25) { const c = Math.floor(Math.random() * COLS); if (!L0.trees.has(c)) L0.clovers.add(c); }
    return L0;
  }
  function spreadItems(n, wFn, kindFn) {
    const items = [], gap = WRAP / n, off = Math.random() * gap;
    for (let i = 0; i < n; i++) { const w = wFn(); items.push({ x: off + i * gap + rnd(0, Math.max(0, gap - w - 1.4)) - 4, w, ...kindFn() }); }
    return items;
  }
  function roadLane(r, d, e) {
    const dir = Math.random() < 0.5 ? 1 : -1, bus = !e && Math.random() < 0.3;
    const speed = (rnd(1.4, 2.4) + d * 2.6 + (bus ? -0.4 : 0)) * (e ? 0.6 : 1);
    const n = e ? 2 : bus ? 2 + (d > 0.5 ? 1 : 0) : 2 + Math.floor(rnd(0, 1.6 + d * 2));
    const items = spreadItems(n, () => bus ? 2.6 : rnd(1.3, 1.6), () => ({ kind: bus ? 'bus' : 'car', color: pick(CAR_COLORS) }));
    return { type: 'road', dir, speed, items, trees: new Set(), clovers: new Set() };
  }
  function riverLane(r, d, e) {
    if (Math.random() < 0.28 && lanes[r - 1] && lanes[r - 1].type !== 'river' || Math.random() < 0.12) {   // still lily pads
      const pads = new Set();
      const n = 3 + Math.floor(rnd(0, 3 - d * 1.5));
      while (pads.size < n) pads.add(Math.floor(Math.random() * COLS));
      return { type: 'river', dir: 0, speed: 0, items: [], pads, trees: new Set(), clovers: new Set() };
    }
    const dir = lanes[r - 1] && lanes[r - 1].type === 'river' && lanes[r - 1].dir ? -lanes[r - 1].dir : (Math.random() < 0.5 ? 1 : -1);
    const speed = (rnd(0.9, 1.6) + d * 1.6) * (e ? 0.7 : 1);
    const n = 3 + (d < 0.4 ? 1 : 0);
    const items = spreadItems(n, () => Math.max(2, Math.round(rnd(2, 4.2 - d * 1.5))), () => ({ kind: 'log' }));
    return { type: 'river', dir, speed, items, pads: new Set(), trees: new Set(), clovers: new Set() };
  }
  function railLane(r, d) {
    return { type: 'rail', dir: Math.random() < 0.5 ? 1 : -1, speed: 0, items: [], trees: new Set(), clovers: new Set(),
      train: { t: rnd(2, 6), x: 0, on: false, warn: false, speed: 26 + d * 10, len: 12 } };
  }
  const lane = r => { while (lanes.length <= r) lanes.push(makeLane(lanes.length)); return lanes[r]; };

  // ---------- game state ----------
  let G = null;
  function newGame() {
    lanes = []; planType = 'grass'; planLeft = 0;
    for (let r = 0; r < ROWS_SHOWN + 4; r++) lane(r);
    G = {
      on: false, dead: false, col: 4, row: 0, fromCol: 4, fromRow: 0, hopT: 1, face: 3, maxRow: 0, clovers: 0,
      cam: -PLAYER_FROM_BOTTOM, spare: true, creep: 0, idleT: 0, time: 0, deathKind: '', deadT: 0, frankY: 0, warned: false,
      best0: getBest(), beat: false, beatT: 0, landT: 0, tips: {}, tip: null, cloverRun: 0, lastCloverRow: -9
    };
    fx.clear();
  }

  // ---------- moving ----------
  const HOP = 0.11;
  function tryMove(dc, dr) {
    if (!G.on || G.dead) return;
    if (G.hopT < 1) { G.queued = [dc, dr]; return; }
    const nr = G.row + dr;
    if (nr < 0 || nr < Math.ceil(G.cam - 0.2)) { SND.bump(); return; }
    const cur = lane(G.row), next = lane(nr);
    // on a moving log the column is not a whole number; land on whole columns everywhere except moving rivers
    let nc = G.col + dc;
    if (!(next.type === 'river' && next.speed > 0)) nc = Math.round(nc);
    if (nc < -0.45 || nc > COLS - 0.55) { SND.bump(); return; }
    if (next.type === 'grass' && next.trees.has(Math.round(nc))) { SND.bump(); G.face = faceOf(dc, dr); G.squish = 0.12; return; }
    G.fromCol = G.col; G.fromRow = G.row; G.col = nc; G.row = nr; G.hopT = 0;
    G.face = faceOf(dc, dr); G.idleT = 0;
    SND.hop(); VALPTouch.buzz(5);
    if (cur.type !== 'river') fx.dust(px(G.fromCol), rowY(G.fromRow) + CELL * 0.8, { n: 3, color: '#e8f5d0' });
  }
  const faceOf = (dc, dr) => dr > 0 ? 3 : dr < 0 ? 0 : dc < 0 ? 1 : 2;   // walk sheet rows: 0 down, 1 left, 2 right, 3 up
  function landed() {
    const ln = lane(G.row);
    G.landT = 0.1;
    if (ln.type === 'grass' || ln.type === 'road' || ln.type === 'rail') { fx.dust(px(G.col), rowY(G.row) + CELL * 0.85, { n: 3, color: ln.type === 'grass' ? '#e8f5d0' : '#c9ccd6' }); }
    if (ln.type === 'river') fx.ring(px(G.col), rowY(G.row) + CELL * 0.7, { color: '#e6f7ff', r: 14 });
    SND.land();
    if (G.row > G.maxRow) {
      G.maxRow = G.row;
      if (G.maxRow % 25 === 0) { fx.text(W / 2, H * 0.32, t('hp.miles', { n: G.maxRow }), { color: '#ffd166', size: 24, life: 1.3 }); SND.miles(); VALPTouch.buzz(20); }
    }
    if (ln.type === 'grass' && ln.clovers.has(Math.round(G.col))) {
      ln.clovers.delete(Math.round(G.col)); G.clovers++;
      G.cloverRun = G.row - G.lastCloverRow < 12 ? G.cloverRun + 1 : 0; G.lastCloverRow = G.row;
      fx.text(px(G.col), rowY(G.row), '🍀 +1', { color: '#9bd77a', size: 15 }); fx.sparks(px(G.col), rowY(G.row) + 20, { n: 10, colors: ['#9bd77a', '#fff'] });
      const up = Math.pow(1.06, Math.min(8, G.cloverRun)); tone(880 * up, 1320 * up, 0.07, 'square', 0.06); tone(1320 * up, 1760 * up, 0.08, 'square', 0.05, 0.06);
    }
    if (ln.type === 'river') {
      if (ln.speed === 0) { if (!ln.pads.has(Math.round(G.col))) die('water'); else G.col = Math.round(G.col); }
      else if (!onLog(ln)) die('water');
    }
    if (!G.dead && G.best0 > 0 && !G.recorded && G.maxRow + G.clovers > G.best0) {
      G.recorded = true; SND.record(); VALPTouch.buzz(40);
      fx.text(W / 2, H * 0.28, t('hp.record'), { color: '#ffd166', size: 24, life: 1.6 });
      fx.sparks(px(G.col), rowY(G.row) + 10, { n: 30, colors: ['#ffd166', '#fff', '#9bd77a'], speed: 240 });
    }
    if (G.queued) { const q = G.queued; G.queued = null; tryMove(q[0], q[1]); }
  }
  const onLog = ln => ln.items.find(it => G.col + 0.5 > it.x + 0.1 && G.col + 0.5 < it.x + it.w - 0.1);

  function respawn() {
    for (let r = G.row; r >= 0 && r >= Math.ceil(G.cam) + 2; r--) {
      const ln = lane(r);
      if (ln.type !== 'grass') continue;
      const c0 = Math.max(0, Math.min(COLS - 1, Math.round(G.col)));
      for (let k = 0; k < COLS; k++) for (const c of [c0 - k, c0 + k]) {
        if (c < 0 || c >= COLS || ln.trees.has(c)) continue;
        G.row = G.fromRow = r; G.col = G.fromCol = c; G.hopT = 1; G.queued = null; G.idleT = 0;
        return true;
      }
    }
    return false;
  }
  function die(kind) {
    if (G.dead) return;
    if (easy && G.spare && kind !== 'frank' && respawn()) {   // practice games: one second chance on the grass
      G.spare = false;
      if (kind === 'water' || kind === 'drift') SND.splash(); else SND.crash();
      fx.shake(5, 0.25); VALPTouch.buzz(60);
      fx.text(W / 2, rowY(G.row) - 10, t('hp.saved'), { color: '#ffd166', size: 13, life: 1.8 });
      return;
    }
    G.dead = true; G.deathKind = kind; G.deadT = 0;
    if (kind === 'car' || kind === 'train') { fx.shake(9, 0.35); fx.flash('#ffffff', 0.15, 0.4); SND.crash(); fx.burst(px(G.col), rowY(G.row) + 20, 'heavy', '#ffd166'); VALPTouch.buzz(120); }
    else if (kind === 'water' || kind === 'drift') { SND.splash(); fx.sparks(px(G.col), rowY(G.row) + 20, { n: 18, colors: ['#bfe9ff', '#ffffff'], speed: 170, up: true }); fx.ring(px(G.col), rowY(G.row) + 22, { color: '#e6f7ff', r: 26 }); VALPTouch.buzz(60); }
    else { SND.grr(); fx.shake(6, 0.4); VALPTouch.buzz(100); }
    setTimeout(finish, 1100);
  }

  // ---------- update ----------
  function update(dt) {
    if (!G.on) return;
    G.time += dt;
    // lanes move even after you are out, so it looks alive
    const top = Math.floor(G.cam) + ROWS_SHOWN + 2;
    for (let r = Math.max(0, Math.floor(G.cam) - 1); r <= top; r++) {
      const ln = lane(r);
      for (const it of ln.items) {
        it.x += ln.dir * ln.speed * dt;
        if (it.x > COLS + 4) it.x -= WRAP; else if (it.x < -4 - it.w + 0) it.x += WRAP;
      }
      if (ln.train) {
        const tr = ln.train;
        if (!tr.on) {
          tr.t -= dt;
          tr.warn = tr.t < 1.4;
          if (tr.warn && Math.floor(tr.t * 6) !== Math.floor((tr.t + dt) * 6) && Math.abs(r - G.row) < 9) SND.bell();
          if (tr.t <= 0) { tr.on = true; tr.x = ln.dir > 0 ? -tr.len - 1 : COLS + 1; if (Math.abs(r - G.row) < 6) SND.horn(); if (Math.abs(r - G.row) <= 1 && !G.dead) { fx.shake(3, 0.5); SND.whoosh(); } }
        } else {
          tr.x += ln.dir * tr.speed * dt;
          if ((ln.dir > 0 && tr.x > COLS + 2) || (ln.dir < 0 && tr.x < -tr.len - 2)) { tr.on = false; tr.warn = false; tr.t = rnd(3, 7); }
        }
      }
    }
    if (G.dead) { G.deadT += dt; return; }
    if (G.landT > 0) G.landT -= dt;
    // first-time tips (practice games): the first river and the first train track ahead of you
    if (easy) for (let r = G.row + 1; r <= G.row + 2; r++) {
      const ty = lane(r).type, key = ty === 'river' ? 'tipRiver' : ty === 'rail' ? 'tipRail' : null;
      if (key && !G.tips[key]) { G.tips[key] = true; G.tip = { text: t('hp.' + key), t: 0 }; }
    }
    if (G.tip) { G.tip.t += dt; if (G.tip.t > 3.2) G.tip = null; }

    // hop animation
    if (G.hopT < 1) { G.hopT = Math.min(1, G.hopT + dt / HOP); if (G.hopT >= 1) landed(); }
    if (G.squish > 0) G.squish -= dt;
    const ln = lane(G.row);
    // riding a log
    if (G.hopT >= 1 && ln.type === 'river' && ln.speed > 0) {
      G.col += ln.dir * ln.speed * dt;
      if (G.col < -0.6 || G.col > COLS - 0.4) die('drift');
    }
    // cars / trains: the row you are in (or landing in after half the hop)
    const r = G.hopT < 0.5 ? G.fromRow : G.row;
    const c = G.hopT < 1 ? G.fromCol + (G.col - G.fromCol) * G.hopT : G.col;
    const L2 = lane(r);
    if (L2.type === 'road') {
      for (const it of L2.items) if (c + 0.5 > it.x + 0.12 && c + 0.5 < it.x + it.w - 0.12 + 0.0) { die('car'); break; }
    } else if (L2.type === 'rail' && L2.train.on) {
      const tr = L2.train; if (c + 0.5 > tr.x + 0.1 && c + 0.5 < tr.x + tr.len - 0.1) die('train');
    }

    // camera: follows you, and slowly creeps forward by itself (Frank)
    const want = G.row - PLAYER_FROM_BOTTOM;
    if (want > G.cam) G.cam += (want - G.cam) * Math.min(1, dt * 5);
    if (G.time > 3) { G.creep = Math.min(0.75, 0.22 + G.maxRow / 400); G.cam += G.creep * dt; }
    G.idleT += dt;
    if (!G.warned && G.row - G.cam < 1.6 && G.time > 3) { G.warned = true; fx.text(W / 2, H - 120, t('hp.hurry'), { color: '#ff7b54', size: 20, life: 1.2 }); }
    if (G.row - G.cam >= 2.5) G.warned = false;
    if (G.row < G.cam - 0.3) die('frank');
    // heartbeat when Frank is close behind
    G.beat = G.time > 3 && G.row - G.cam < 2;
    if (G.beat) { G.beatT -= dt; if (G.beatT <= 0) { G.beatT = 0.6; SND.beat(); } } else G.beatT = 0;
  }

  // ---------- drawing ----------
  const rowY = r => H - (r - G.cam + 1) * CELL;            // top of the row on screen
  const px = c => (c + 0.5) * CELL;
  let clock = 0;
  function drawLane(c, r, y) {
    const ln = lane(r);
    if (ln.type === 'grass') {
      c.fillStyle = r % 2 ? '#7fcf62' : '#76c75a'; c.fillRect(0, y, W, CELL);
      c.fillStyle = 'rgba(40,110,40,.25)';
      for (let i = 0; i < 6; i++) { const gx = (r * 53 + i * 71) % W; c.fillRect(gx, y + ((r * 7 + i * 13) % 30) + 4, 2, 5); c.fillRect(gx + 3, y + ((r * 7 + i * 13) % 30) + 6, 2, 3); }
    } else if (ln.type === 'road') {
      c.fillStyle = '#4a4f5e'; c.fillRect(0, y, W, CELL);
      const below = lane(Math.max(0, r - 1));
      if (below.type === 'road') { c.fillStyle = 'rgba(255,255,255,.55)'; for (let x = 8; x < W; x += 40) c.fillRect(x, y + CELL - 2, 20, 3); }
      c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(0, y, W, 3);
    } else if (ln.type === 'river') {
      c.fillStyle = '#4aa8de'; c.fillRect(0, y, W, CELL);
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2;
      for (let i = 0; i < 4; i++) { const wx = ((i * 97 + r * 31 + clock * 18 * (ln.dir || 0.3)) % (W + 40) + W + 40) % (W + 40) - 20; c.beginPath(); c.moveTo(wx, y + 12 + (i % 2) * 14); c.lineTo(wx + 14, y + 12 + (i % 2) * 14); c.stroke(); }
    } else {
      c.fillStyle = '#8a7a66'; c.fillRect(0, y, W, CELL);
      c.fillStyle = '#5b4632'; for (let x = 2; x < W; x += 16) c.fillRect(x, y + 5, 7, CELL - 10);
      c.fillStyle = '#c8ccd4'; c.fillRect(0, y + 10, W, 3); c.fillRect(0, y + CELL - 13, W, 3);
    }
  }
  function drawLaneThings(c, r, y) {
    const ln = lane(r);
    if (ln.type === 'river') {
      for (const pc of ln.pads) {
        const x = px(pc), cy = y + CELL / 2 + Math.sin(clock * 2 + pc) * 1.5;
        c.fillStyle = '#3f9c4a'; c.beginPath(); c.moveTo(x, cy); c.arc(x, cy, 16, 0.35, Math.PI * 2 - 0.1); c.closePath(); c.fill();
        c.fillStyle = '#5cbf5a'; c.beginPath(); c.moveTo(x, cy - 1); c.arc(x, cy - 2, 14, 0.4, Math.PI * 2 - 0.15); c.closePath(); c.fill();
      }
      for (const it of ln.items) {
        const x = it.x * CELL, w = it.w * CELL;
        c.fillStyle = '#6b4528'; roundRect(c, x + 2, y + 6, w - 4, CELL - 10, 10); c.fill();
        c.fillStyle = '#8b5e3c'; roundRect(c, x + 2, y + 5, w - 4, CELL - 15, 10); c.fill();
        c.strokeStyle = 'rgba(60,35,20,.5)'; c.lineWidth = 2;
        for (let k = 1; k < it.w; k++) { c.beginPath(); c.moveTo(x + k * CELL, y + 8); c.lineTo(x + k * CELL - 6, y + CELL - 10); c.stroke(); }
        c.fillStyle = '#c99a6a'; c.beginPath(); c.ellipse(x + (ln.dir > 0 ? w - 6 : 6), y + CELL / 2 - 2, 4, 11, 0, 0, 7); c.fill();
      }
    }
    if (ln.type === 'grass') {
      for (const cl of ln.clovers) {
        const x = px(cl), cy = y + CELL / 2 + Math.sin(clock * 4 + cl) * 2;
        c.fillStyle = '#2f9e44';
        for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; c.beginPath(); c.arc(x + Math.cos(a) * 5, cy + Math.sin(a) * 5, 5, 0, 7); c.fill(); }
        c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(x - 6, cy - 7, 3, 2);
      }
    }
    if (ln.type === 'rail' && ln.train.warn && !ln.train.on) {
      const blink = Math.floor(clock * 6) % 2;
      for (const x of [14, W - 14]) {
        c.fillStyle = '#2b2f3a'; c.fillRect(x - 2, y - 10, 4, 22);
        c.fillStyle = blink ? '#ff3b3b' : '#5a1a1a'; c.beginPath(); c.arc(x, y - 12, 6, 0, 7); c.fill();
      }
    }
  }
  function drawCars(c, r, y) {
    const ln = lane(r);
    if (ln.type === 'road') {
      for (const it of ln.items) {
        const x = it.x * CELL, w = it.w * CELL, f = ln.dir > 0;
        c.fillStyle = 'rgba(0,0,0,.25)'; roundRect(c, x + 3, y + 8, w - 2, CELL - 10, 7); c.fill();
        c.fillStyle = it.color; roundRect(c, x + 1, y + 5, w - 2, CELL - 12, 7); c.fill();
        c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x + 4, y + CELL - 13, w - 8, 4);
        // windows
        c.fillStyle = '#bfe3ff';
        if (it.kind === 'bus') { for (let k = 0; k < 4; k++) c.fillRect(x + 10 + k * 22, y + 9, 14, 9); }
        else c.fillRect(f ? x + w - 22 : x + 8, y + 9, 14, CELL - 22);
        // lights
        c.fillStyle = '#fff6a0'; c.fillRect(f ? x + w - 5 : x + 2, y + 8, 3, 5); c.fillRect(f ? x + w - 5 : x + 2, y + CELL - 16, 3, 5);
        c.fillStyle = '#20232c'; for (const wx of [x + 8, x + w - 16]) { c.fillRect(wx, y + 3, 8, 3); c.fillRect(wx, y + CELL - 9, 8, 3); }
      }
    }
    if (ln.type === 'rail' && ln.train.on) {
      const tr = ln.train, x = tr.x * CELL, w = tr.len * CELL;
      for (let k = 0; k < tr.len / 3; k++) {
        const cx = x + k * 3 * CELL;
        c.fillStyle = k === 0 && ln.dir < 0 || k === Math.floor(tr.len / 3) - 1 && ln.dir > 0 ? '#e0483e' : '#2f6fd1';
        roundRect(c, cx + 2, y + 2, 3 * CELL - 4, CELL - 4, 6); c.fill();
        c.fillStyle = '#bfe3ff'; for (let j = 0; j < 4; j++) c.fillRect(cx + 10 + j * 26, y + 10, 16, 10);
      }
      c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x, y + CELL - 8, w, 2);
    }
    if (ln.type === 'grass') {
      for (const tc of ln.trees) {
        const x = px(tc);
        c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x + 2, y + CELL - 6, 15, 5, 0, 0, 7); c.fill();
        c.fillStyle = '#7a4b2a'; c.fillRect(x - 4, y + CELL - 16, 8, 12);
        c.fillStyle = '#2f8a43'; c.beginPath(); c.arc(x, y + 10, 16, 0, 7); c.fill();
        c.fillStyle = '#3fa857'; c.beginPath(); c.arc(x - 4, y + 6, 10, 0, 7); c.fill();
      }
    }
  }
  function drawPlayer(c) {
    const k = G.hopT;
    const cc = G.fromCol + (G.col - G.fromCol) * k, rr = G.fromRow + (G.row - G.fromRow) * k;
    const x = px(cc), y = rowY(rr), jump = Math.sin(k * Math.PI) * 12;
    const sheet = sheets[charName];
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x, y + CELL - 6, 12 - jump * 0.3, 4, 0, 0, 7); c.fill();
    if (G.dead && (G.deathKind === 'water' || G.deathKind === 'drift')) {
      const s = Math.max(0, 1 - G.deadT * 2); if (s <= 0) return;
      c.save(); c.globalAlpha = s; c.translate(x, y + CELL * 0.7); c.scale(s, s); c.translate(-x, -(y + CELL * 0.7));
    } else c.save();
    let sx = 1, sy = 1;
    if (G.dead && (G.deathKind === 'car' || G.deathKind === 'train')) { sx = 1.5; sy = 0.35; }
    else if (k < 1) { sx = 0.9; sy = 1.12; }
    else if (G.squish > 0) { sx = 1.15; sy = 0.88; }
    else if (G.landT > 0) { const q = G.landT / 0.1; sx = 1 + 0.18 * q; sy = 1 - 0.16 * q; }
    else if (!G.dead && lane(G.row).type === 'river') { sy = 1 + Math.sin(clock * 6) * 0.03; }
    const S = 46, frame = k < 1 ? (k < 0.5 ? 0 : 2) : 1;
    c.translate(x, y + CELL - 4 - jump); c.scale(sx, sy);
    c.imageSmoothingEnabled = false;
    if (sheet.complete && sheet.naturalWidth) c.drawImage(sheet, frame * 32, G.face * 32, 32, 32, -S / 2, -S, S, S);
    else { c.fillStyle = '#5cbf5a'; c.fillRect(-14, -28, 28, 28); }
    c.restore();
  }
  // 👑 the row where you would beat your best score (it comes closer with every clover)
  function drawFlag(c) {
    if (!G.best0 || G.recorded) return;
    const fr = G.best0 - G.clovers + 1; if (fr <= G.maxRow) return;
    const y = rowY(fr) + CELL; if (y < -10 || y > H + 10) return;
    c.save();
    c.strokeStyle = 'rgba(255,209,102,.9)'; c.lineWidth = 3; c.setLineDash([10, 8]); c.lineDashOffset = -clock * 20;
    c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); c.setLineDash([]);
    const fx0 = W - 46; c.fillStyle = '#5b4632'; c.fillRect(fx0, y - 34, 3, 34);
    c.fillStyle = '#ffd166'; c.beginPath(); c.moveTo(fx0 + 3, y - 34); c.lineTo(fx0 + 40, y - 27 + Math.sin(clock * 5) * 2); c.lineTo(fx0 + 3, y - 20); c.fill();
    c.fillStyle = '#10131b'; c.font = 'bold 9px Galmuri11, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t('hp.flag'), fx0 + 17, y - 27);
    c.restore();
  }
  function drawDanger(c) {
    if (!G.beat || G.dead) return;
    const a = 0.25 + 0.2 * Math.max(0, Math.sin(clock * Math.PI * 2 / 0.6 * 1)), g = c.createLinearGradient(0, H, 0, H - 140);
    g.addColorStop(0, `rgba(255,60,60,${a})`); g.addColorStop(1, 'rgba(255,60,60,0)');
    c.fillStyle = g; c.fillRect(0, H - 140, W, 140);
  }
  function drawTip(c) {
    if (!G.tip) return;
    const k = G.tip.t, a = Math.min(1, k / 0.2, (3.2 - k) / 0.3);
    c.save(); c.globalAlpha = Math.max(0, a);
    c.font = 'bold 14px Galmuri11, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const w = Math.min(W - 16, c.measureText(G.tip.text).width + 28), y = 96 + (1 - Math.min(1, k / 0.2)) * -10;
    c.fillStyle = 'rgba(16,19,27,.85)'; roundRect(c, (W - w) / 2, y - 18, w, 36, 12); c.fill();
    c.strokeStyle = '#ffd166'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#fff'; c.fillText(G.tip.text, W / 2, y + 1);
    c.restore();
  }
  function drawFrank(c) {
    // Frank lurks under the bottom edge; he peeks in when you are close to it
    const gap = G.row - G.cam;
    const show = G.dead && G.deathKind === 'frank' ? 1 : Math.max(0, Math.min(1, (2.4 - gap) / 1.6));
    if (show <= 0 || !G.on && !G.dead) return;
    const s = 96, x = px(G.col), y = H - s * 0.55 * show - 4 + Math.sin(clock * 6) * 2;
    c.save(); c.imageSmoothingEnabled = false;
    if (frank.complete && frank.naturalWidth) c.drawImage(frank, x - s / 2, y, s, s);
    c.restore();
  }
  function roundRect(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function drawHud(c) {
    c.textAlign = 'center'; c.textBaseline = 'middle';
    const sc = G.maxRow + G.clovers;
    c.font = 'bold 34px Galmuri11, monospace';
    c.fillStyle = 'rgba(16,19,27,.8)'; c.fillText(sc, W / 2 + 2, 34 + 2);
    c.fillStyle = '#fff'; c.fillText(sc, W / 2, 34);
    c.font = 'bold 12px Galmuri11, monospace'; c.fillStyle = '#10131b';
    c.fillText(`👑 ${Math.max(getBest(), sc)}   🍀 ${G.clovers}`, W / 2, 62);
    if (G.on && G.time < 3 && G.maxRow === 0) {
      c.globalAlpha = 0.6 + 0.4 * Math.sin(clock * 4); c.font = 'bold 15px Galmuri11, monospace';
      c.fillStyle = '#10131b'; c.fillText('☝ ' + t('hp.tap'), W / 2 + 1, H - 40 + 1); c.fillStyle = '#fff'; c.fillText('☝ ' + t('hp.tap'), W / 2, H - 40);
      c.globalAlpha = 1;
    }
  }
  function draw() {
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    ctx.save(); fx.camera(ctx, W, H);
    const r0 = Math.max(0, Math.floor(G.cam) - 1), r1 = Math.floor(G.cam) + ROWS_SHOWN + 1;
    ctx.fillStyle = '#76c75a'; ctx.fillRect(0, 0, W, H);
    for (let r = r0; r <= r1; r++) drawLane(ctx, r, rowY(r));
    for (let r = r1; r >= r0; r--) drawLaneThings(ctx, r, rowY(r));
    const pr = Math.round(G.hopT < 0.5 ? G.fromRow : G.row);
    for (let r = r1; r >= r0; r--) { drawCars(ctx, r, rowY(r)); if (r === pr) drawPlayer(ctx); }
    if (pr < r0 || pr > r1) drawPlayer(ctx);
    // edge fog so things appear softly
    const gt = ctx.createLinearGradient(0, 0, 0, 70); gt.addColorStop(0, 'rgba(255,255,255,.35)'); gt.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gt; ctx.fillRect(0, 0, W, 70);
    drawFlag(ctx);
    drawFrank(ctx);
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    drawDanger(ctx);
    drawHud(ctx);
    drawTip(ctx);
    fx.drawScreen(ctx, W, H);
  }

  // ---------- loop ----------
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    clock += dt;
    fx.update(dt);
    if (G) { if (!fx.frozen || !fx.frozen()) update(dt); draw(); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => { last = performance.now(); });

  // ---------- input ----------
  let touch = null;
  addEventListener('pointerdown', e => {
    if (!G || !G.on) return;
    if (e.target.closest && e.target.closest('button, a, .overlay, #vtSet')) return;
    e.preventDefault();
    touch = { x: e.clientX, y: e.clientY, id: e.pointerId };
  });
  // a swipe hops as soon as the finger has gone far enough (feels much quicker than waiting for the lift)
  const swipeMin = () => Math.max(22, Math.min(innerWidth, innerHeight) * 0.05);
  function swipe(dx, dy) {
    if (Math.abs(dx) > Math.abs(dy)) tryMove(dx > 0 ? 1 : -1, 0);
    else tryMove(0, dy < 0 ? 1 : -1);
  }
  addEventListener('pointermove', e => {
    if (!touch || e.pointerId !== touch.id || touch.used) return;
    const dx = e.clientX - touch.x, dy = e.clientY - touch.y;
    if (Math.hypot(dx, dy) >= swipeMin()) { touch.used = true; swipe(dx, dy); }
  });
  addEventListener('pointerup', e => {
    if (!touch || e.pointerId !== touch.id) return;
    const dx = e.clientX - touch.x, dy = e.clientY - touch.y, used = touch.used; touch = null;
    if (used) return;
    if (Math.hypot(dx, dy) < swipeMin()) tryMove(0, 1); else swipe(dx, dy);
  });
  addEventListener('pointercancel', () => { touch = null; });
  addEventListener('keydown', e => {
    const k = e.code;
    const m = { ArrowUp: [0, 1], KeyW: [0, 1], Space: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] }[k];
    if (G && G.on && m) { e.preventDefault(); if (!e.repeat) tryMove(m[0], m[1]); return; }
    if (k === 'Enter' && !$('menu').hidden) { e.preventDefault(); start(); }
    if (k === 'Enter' && !$('result').hidden) { e.preventDefault(); start(); }
  });

  // ---------- menus ----------
  function buildChars() {
    const box = $('chars'); box.innerHTML = '';
    CHARS.forEach(n => {
      const b = document.createElement('button'); b.type = 'button'; b.className = n === charName ? 'on' : ''; b.title = n;
      const m = document.createElement('canvas'); m.width = 32; m.height = 32; b.appendChild(m);
      const paint = () => { const c = m.getContext('2d'); c.imageSmoothingEnabled = false; c.clearRect(0, 0, 32, 32); c.drawImage(sheets[n], 32, 0, 32, 32, 0, 0, 32, 32); };
      if (sheets[n].complete) paint(); else sheets[n].addEventListener('load', paint);
      b.onclick = () => { charName = n; lsSet(CHAR_KEY, n); box.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); SND.hop(); };
      box.appendChild(b);
    });
  }
  function showMenu() {
    $('bestMenu').textContent = getBest();
    $('result').hidden = true; $('menu').hidden = false;
    buildChars();
  }
  let starting = false;
  async function start() {
    if (starting) return;
    starting = true;
    $('menu').hidden = true; $('result').hidden = true;
    let runs = 0; try { runs = +localStorage.getItem(RUNS_KEY) || 0; localStorage.setItem(RUNS_KEY, String(runs + 1)); } catch (e) { /* private mode */ }
    easy = runs < 3;
    newGame();
    tone(1, 1, 0.01, 'sine', 0.0001);
    await VALPTouch.countdown([t('hp.tap')], 2);
    starting = false;
    last = performance.now(); G.on = true;
  }
  function finish() {
    G.on = false;
    const sc = G.maxRow + G.clovers, best = getBest(), isNew = sc > best;
    if (isNew) lsSet(BEST_KEY, String(sc));
    $('resultTitle').textContent = t('hp.' + G.deathKind);
    $('resultScore').textContent = sc;
    $('resultRec').textContent = isNew && sc > 0 ? t('hp.newBest') : '';
    $('rSteps').textContent = G.maxRow;
    $('rClover').textContent = G.clovers;
    $('rBest').textContent = Math.max(best, sc);
    if (window.VALPScores) VALPScores.show('hop', sc, $('resultRec'));   // online ranking (js/scores.js)
    $('result').hidden = false;
  }
  $('startBtn').onclick = start;
  $('againBtn').onclick = start;
  $('menuBtn').onclick = showMenu;

  newGame();
  showMenu();
  window.__hop = { get G() { return G; }, move: tryMove, lane };
})();
