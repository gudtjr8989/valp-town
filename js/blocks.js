// VALP Town - VALP Blocks (blocks.html), a calm solo block puzzle (2026-12-20).
//
//   8x8 board. Three blocks wait in the tray; drag one onto the board. A full row or column pops.
//   When all three are used, three new ones come. The game ends when none of the waiting blocks fit.
//   Score: 1 point per square placed + lines (20 / 60 / 120 / 200 ...) x streak. Clearing the whole board: +300.
//   Streak: pop lines again within 3 moves to keep it going (x2, x3 ... up to x8).
//   Every block has a little VALP face; popping lines makes a VALP resident hop out and cheer.
//   Best score: localStorage 'valp_best_blocks'. The game in progress is kept in 'valp_blocks_save'
//   (so a phone call or closing the tab does not lose it). Sound: tiny Web Audio blips, mute in 'valp_blocks_mute'.
//   Polish 2026-12-20: bigger tray pieces, forgiving drop (snaps to the nearest free spot within 1 square),
//   a missed drop flies back to the tray, cleared squares pop in a wave from where you dropped, placed squares
//   bounce, the board greys out before game over, and the very first game shows a ghost hand (key 'valp_blocks_tut').
(() => {
  const L = window.VALPLang;
  // Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
  VALPLang.add({ vi: {
      'bk.title': '🟦 Khối VALP', 'bk.start': '▶ Ván mới', 'bk.resume': '⏯ Chơi tiếp', 'bk.back': 'Về làng', 'bk.feedback': '💬 Góp ý',
      'bk.intro': 'Kéo các khối vào bàn 8×8. Lấp đầy cả một <b>hàng hoặc cột</b> là nó nổ! Không giới hạn thời gian. Trò chơi kết thúc khi không còn khối nào vừa chỗ.',
      'bk.tips': 'Phá hàng ở các lượt liên tiếp để nhận <b>thưởng chuỗi</b>. Dọn sạch cả bàn để được <b>+300</b>!',
      'bk.best': 'Kỷ lục', 'bk.over': 'Hết chỗ rồi!', 'bk.lines': 'Hàng đã phá', 'bk.maxStreak': 'Chuỗi dài nhất', 'bk.placed': 'Khối đã đặt',
      'bk.again': 'Chơi lại', 'bk.menu': 'Menu', 'bk.newBest': '🎉 Kỷ lục mới!', 'bk.score': 'ĐIỂM',
      'bk.c1': 'Tốt!', 'bk.c2': 'Tuyệt!', 'bk.c3': 'Xuất sắc!', 'bk.c4': 'KHÔNG THỂ TIN NỔI!', 'bk.clean': 'SẠCH BONG! +300',
      'bk.streak': 'CHUỖI ×{n}', 'bk.noFit': 'Hết chỗ rồi...', 'bk.drag': 'Kéo một khối vào bàn',
      'bk.rank0': 'Đang khởi động', 'bk.rank1': 'Xếp khéo đấy!', 'bk.rank2': 'Thợ xây khối!', 'bk.rank3': 'Bậc thầy xếp khối!', 'bk.rank4': 'Huyền thoại VALP!'
    } });
  L.add({
    en: {
      'bk.title': '🟦 VALP Blocks', 'bk.start': '▶ New game', 'bk.resume': '⏯ Continue', 'bk.back': 'Back to town', 'bk.feedback': '💬 Feedback',
      'bk.intro': 'Drag the blocks onto the 8×8 board. Fill a whole <b>row or column</b> and it pops! No time limit. The game ends when none of your blocks fit.',
      'bk.tips': 'Pop lines on turns close together for a <b>streak bonus</b>. Clear the whole board for <b>+300</b>!',
      'bk.best': 'Best', 'bk.over': 'No more room!', 'bk.lines': 'Lines popped', 'bk.maxStreak': 'Best streak', 'bk.placed': 'Blocks placed',
      'bk.again': 'Play again', 'bk.menu': 'Menu', 'bk.newBest': '🎉 New best score!', 'bk.score': 'SCORE',
      'bk.c1': 'Nice!', 'bk.c2': 'Great!', 'bk.c3': 'Amazing!', 'bk.c4': 'INCREDIBLE!', 'bk.clean': 'SPARKLING CLEAN! +300',
      'bk.streak': 'STREAK ×{n}', 'bk.noFit': 'No room left...', 'bk.drag': 'Drag a block onto the board',
      'bk.rank0': 'Warming up', 'bk.rank1': 'Good stacking!', 'bk.rank2': 'Block builder!', 'bk.rank3': 'Block master!', 'bk.rank4': 'Legend of VALP!'
    },
    ko: {
      'bk.title': '🟦 발프 블록', 'bk.start': '▶ 새 게임', 'bk.resume': '⏯ 이어하기', 'bk.back': '마을로', 'bk.feedback': '💬 의견',
      'bk.intro': '블록을 끌어서 8×8 판에 놓아요. <b>가로줄이나 세로줄</b>을 꽉 채우면 펑! 시간 제한은 없어요. 놓을 자리가 없으면 끝나요.',
      'bk.tips': '연달아 줄을 터뜨리면 <b>연속 보너스</b>! 판을 전부 비우면 <b>+300</b>!',
      'bk.best': '최고 기록', 'bk.over': '자리가 없어요!', 'bk.lines': '터뜨린 줄', 'bk.maxStreak': '최고 연속', 'bk.placed': '놓은 블록',
      'bk.again': '다시 하기', 'bk.menu': '메뉴', 'bk.newBest': '🎉 최고 기록 달성!', 'bk.score': '점수',
      'bk.c1': '좋아요!', 'bk.c2': '멋져요!', 'bk.c3': '대단해요!', 'bk.c4': '믿을 수 없어!', 'bk.clean': '반짝반짝 깨끗! +300',
      'bk.streak': '연속 ×{n}', 'bk.noFit': '자리가 없어요...', 'bk.drag': '블록을 판으로 끌어오세요',
      'bk.rank0': '몸풀기', 'bk.rank1': '잘 쌓았어요!', 'bk.rank2': '블록 건축가!', 'bk.rank3': '블록 달인!', 'bk.rank4': '발프의 전설!'
    }
  });
  const t = (k, v) => L.t(k, v);

  // ---------- setup ----------
  const W = 360, H = 600, RES = 2, N = 8, CELL = 40, BX = 20, BY = 90, TRAY_Y = 512, TCELL = 26;
  const SLOT_X = [62, 180, 298];
  const cv = document.getElementById('game'), ctx = cv.getContext('2d');
  cv.width = W * RES; cv.height = H * RES;
  const fx = VALPFx.create();
  const BEST_KEY = 'valp_best_blocks', SAVE_KEY = 'valp_blocks_save', MUTE_KEY = 'valp_blocks_mute', TUT_KEY = 'valp_blocks_tut';
  const $ = id => document.getElementById(id);
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const getBest = () => +lsGet(BEST_KEY) || 0;

  // VALP residents who hop out when lines pop (32x32 pixel portraits from town)
  const FRIENDS = ['fruckee', 'blue_rabbit', 'hohoia', 'gaebulbul', 'dont_sleeping', 'jummy1', 'jummy2', 'tamgu', 'little_ghost', 'dunkin']
    .map(n => { const im = new Image(); im.src = `images/character/${n}_pixel.png`; return im; });

  function fit() { VALPTouch.place(cv, W, H, { pad: false }); }
  addEventListener('resize', fit); fit();
  VALPTouch.exitButton({ ask: () => false });     // the game is saved, so leaving never loses it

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
    pick: () => tone(520, 700, 0.05, 'triangle', 0.08),
    drop: n => { const f = 300 - Math.min(9, n) * 14; tone(f, f * 0.6, 0.08, 'square', 0.08); tone(f * 2, f * 1.6, 0.04, 'triangle', 0.04); },
    back: () => tone(420, 300, 0.1, 'triangle', 0.05),
    bad: () => tone(200, 140, 0.1, 'triangle', 0.06),
    pop: (n, streak = 1) => { const b = 520 * Math.pow(1.06, Math.min(7, streak - 1)); for (let i = 0; i < Math.min(5, n + 2); i++) tone(b * Math.pow(1.19, i), b * 1.35 * Math.pow(1.19, i), 0.09, 'square', 0.07, i * 0.06); },
    clean: () => [0, 0.08, 0.16, 0.24, 0.32].forEach((d, i) => tone(660 * Math.pow(1.122, i * 2), 700 * Math.pow(1.122, i * 2), 0.12, 'triangle', 0.09, d)),
    grey: () => tone(300, 200, 0.05, 'triangle', 0.03),
    end: () => [0, 0.14, 0.28].forEach((d, i) => tone(500 / Math.pow(1.19, i), 450 / Math.pow(1.19, i), 0.16, 'triangle', 0.1, d))
  };

  // ---------- blocks ----------
  const GREY = 99;   // board squares turn this colour when the game ends
  const COLORS = ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa', '#f783ac', '#3bc9db'];
  const rot = s => s.map(([r, c]) => [c, -r]);
  const norm = s => { const mr = Math.min(...s.map(p => p[0])), mc = Math.min(...s.map(p => p[1])); return s.map(([r, c]) => [r - mr, c - mc]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
  const allRots = s => { const out = []; let x = s; for (let i = 0; i < 4; i++) { const n = norm(x), k = JSON.stringify(n); if (!out.some(o => JSON.stringify(o) === k)) out.push(n); x = rot(x); } return out; };
  const BASE = [   // [shape, weight]
    [[[0, 0]], 2],
    [[[0, 0], [0, 1]], 3], [[[0, 0], [0, 1], [0, 2]], 3], [[[0, 0], [0, 1], [0, 2], [0, 3]], 2.5], [[[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]], 1.5],
    [[[0, 0], [0, 1], [1, 0], [1, 1]], 3], [[[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]], 1.2],
    [[[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], 1.5],
    [[[0, 0], [1, 0], [1, 1]], 2.5],                               // small L
    [[[0, 0], [1, 0], [2, 0], [2, 1]], 2],                         // L
    [[[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], 1.2],               // big L
    [[[0, 0], [0, 1], [0, 2], [1, 1]], 2],                         // T
    [[[0, 1], [0, 2], [1, 0], [1, 1]], 1.6],                       // S
    [[[0, 0], [1, 1]], 0.8]                                        // diagonal pair
  ];
  const SHAPES = [];
  BASE.forEach(([s, w], i) => { const rs = allRots(s); rs.forEach(r => SHAPES.push({ cells: r, w: w / rs.length, color: i % COLORS.length })); });
  const shapeSize = s => ({ h: Math.max(...s.map(p => p[0])) + 1, w: Math.max(...s.map(p => p[1])) + 1 });

  function randomShape(easy) {
    const pool = easy ? SHAPES.filter(s => s.cells.length <= 4) : SHAPES;
    let r = Math.random() * pool.reduce((a, s) => a + s.w, 0);
    for (const s of pool) if ((r -= s.w) <= 0) return { cells: s.cells, color: s.color };
    return { cells: pool[0].cells, color: pool[0].color };
  }

  // ---------- game state ----------
  let G = null;
  const emptyBoard = () => Array.from({ length: N }, () => Array(N).fill(-1));
  function newGame() {
    G = { on: true, board: emptyBoard(), tray: [], score: 0, shown: 0, lines: 0, placed: 0, streak: 0, sinceClear: 9, maxStreak: 0, over: false };
    dealTray();
    fx.clear(); pops = []; clearing = []; hoppers = []; landed = []; beams = []; flyBack = null; greyT = -1;
  }
  function fitsAt(b, cells, r0, c0) {
    for (const [r, c] of cells) { const rr = r0 + r, cc = c0 + c; if (rr < 0 || cc < 0 || rr >= N || cc >= N || b[rr][cc] >= 0) return false; }
    return true;
  }
  function fitsAnywhere(b, cells) {
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (fitsAt(b, cells, r, c)) return true;
    return false;
  }
  function dealTray() {
    // be kind: try a few times to make sure at least one new block fits (smaller blocks when the board is crowded)
    const filled = G.board.flat().filter(v => v >= 0).length;
    let best = null;
    for (let i = 0; i < 25; i++) {
      const set = [0, 1, 2].map(() => randomShape(filled > 40 && i > 8));
      best = set;
      if (set.some(p => fitsAnywhere(G.board, p.cells))) break;
    }
    G.tray = best;
  }

  // ---------- effects state ----------
  let pops = [];      // squares flying away after a clear
  let clearing = [];  // { r, c, color, t } squares shrinking
  let hoppers = [];   // VALP residents cheering
  let bump = 0;       // score bump animation
  let landed = [];    // { r, c, t } squares just placed (little bounce)
  let flyBack = null; // { i, x, y, t } a missed drop flying back to its tray slot
  let greyT = -1;     // >= 0 while the full board greys out before the result
  let beams = [];     // { r | c, t } white light along a popped line

  // ---------- placing ----------
  function place(i, r0, c0) {
    const p = G.tray[i];
    if (!p || !fitsAt(G.board, p.cells, r0, c0)) return false;
    for (const [r, c] of p.cells) G.board[r0 + r][c0 + c] = p.color;
    G.tray[i] = null; G.placed++;
    lsSet(TUT_KEY, '1');
    G.score += p.cells.length;
    SND.drop(p.cells.length); VALPTouch.buzz(10);
    for (const [r, c] of p.cells) landed.push({ r: r0 + r, c: c0 + c, t: 0 });
    for (const [r, c] of p.cells) fx.dust(BX + (c0 + c + 0.5) * CELL, BY + (r0 + r + 0.5) * CELL, { n: 2, color: '#ffffff' });

    // full lines
    const rows = [], cols = [];
    for (let r = 0; r < N; r++) if (G.board[r].every(v => v >= 0)) rows.push(r);
    for (let c = 0; c < N; c++) if (G.board.every(row => row[c] >= 0)) cols.push(c);
    const n = rows.length + cols.length;
    if (n) {
      G.streak = G.sinceClear <= 3 ? G.streak + 1 : 1; G.sinceClear = 0;
      G.maxStreak = Math.max(G.maxStreak, G.streak);
      const mult = Math.min(8, G.streak), pts = 10 * n * (n + 1) * mult;
      G.score += pts; G.lines += n;
      const gone = new Set();
      rows.forEach(r => { for (let c = 0; c < N; c++) gone.add(r * N + c); });
      cols.forEach(c => { for (let r = 0; r < N; r++) gone.add(r * N + c); });
      // squares pop in a wave that starts where the block was dropped
      const { w: pw, h: ph } = shapeSize(p.cells), mr = r0 + (ph - 1) / 2, mc = c0 + (pw - 1) / 2;
      gone.forEach(id => {
        const r = Math.floor(id / N), c = id % N;
        clearing.push({ r, c, color: G.board[r][c], t: -Math.hypot(r - mr, c - mc) * 0.035 });
        G.board[r][c] = -1;
      });
      rows.forEach(r => beams.push({ r, t: 0 })); cols.forEach(c => beams.push({ c, t: 0 }));
      // where to cheer: middle of the cleared lines
      let cx = W / 2, cy = BY + N * CELL / 2;
      if (rows.length && !cols.length) cy = BY + (rows.reduce((a, b) => a + b, 0) / rows.length + 0.5) * CELL;
      if (cols.length && !rows.length) cx = BX + (cols.reduce((a, b) => a + b, 0) / cols.length + 0.5) * CELL;
      const word = t('bk.c' + Math.min(4, n)) + (mult > 1 ? '  ' + t('bk.streak', { n: mult }) : '');
      fx.text(cx, cy - 18, '+' + pts, { color: '#ffd166', size: 22 + Math.min(10, n * 2), life: 1.1 });
      fx.text(cx, cy + 12, word, { color: '#fff', size: 15, life: 1.2 });
      fx.shake(2 + n * 1.5, 0.2 + n * 0.05);
      if (n >= 3) { fx.flash('#ffffff', 0.15, 0.25); fx.zoom(0.04, 0.25, cx, cy); }
      hoppers.push({ im: FRIENDS[Math.floor(Math.random() * FRIENDS.length)], x: Math.max(40, Math.min(W - 40, cx)), y: Math.max(BY + 110, cy), t: 0 });
      SND.pop(n, mult); VALPTouch.buzz(25 + n * 15);
      if (G.board.every(row => row.every(v => v < 0))) {
        G.score += 300;
        setTimeout(() => { fx.text(W / 2, BY + 235, t('bk.clean'), { color: '#9bd77a', size: 20, life: 1.6 }); fx.sparks(W / 2, BY + 240, { n: 40, colors: COLORS, speed: 260 }); SND.clean(); }, 250);
      }
    } else {
      G.sinceClear++;
      if (G.sinceClear > 3) G.streak = 0;
    }

    if (G.tray.every(x => !x)) dealTray();
    save();
    if (!G.tray.some(x => x && fitsAnywhere(G.board, x.cells))) {
      G.over = true; greyT = 0;
      setTimeout(finish, 1500);
    }
    return true;
  }

  // ---------- saving the game in progress ----------
  function save() {
    if (!G || G.over) { lsSet(SAVE_KEY, null); return; }
    lsSet(SAVE_KEY, JSON.stringify({ b: G.board, tr: G.tray, s: G.score, l: G.lines, p: G.placed, st: G.streak, sc: G.sinceClear, ms: G.maxStreak }));
  }
  function loadSave() {
    try {
      const d = JSON.parse(lsGet(SAVE_KEY) || 'null');
      if (!d || !Array.isArray(d.b) || d.b.length !== N || !Array.isArray(d.tr)) return null;
      return d;
    } catch (e) { return null; }
  }

  // ---------- input (drag & drop) ----------
  let drag = null;   // { i, x, y, lift, ox, oy }
  function toGame(e) {
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
  }
  function slotAt(p) {
    if (p.y < TRAY_Y - 75 || p.y > TRAY_Y + 80) return -1;
    let best = -1, bd = 70;
    SLOT_X.forEach((x, i) => { const d = Math.abs(p.x - x); if (d < bd && G.tray[i]) { bd = d; best = i; } });
    return best;
  }
  // which board cell the dragged block's top-left square lands on
  function target() {
    if (!drag) return null;
    const p = G.tray[drag.i]; if (!p) return null;
    const { w, h } = shapeSize(p.cells);
    const cx = drag.x, cy = drag.y - drag.lift;
    const fc = (cx - w * CELL / 2 - BX) / CELL, fr = (cy - h * CELL / 2 - BY) / CELL;
    const c0 = Math.round(fc), r0 = Math.round(fr);
    if (fitsAt(G.board, p.cells, r0, c0)) return { r0, c0, ok: true, cells: p.cells };
    // forgiving drop: the nearest spot (up to one square away) where the block fits
    let best = null, bd = 1.25;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      const rr = r0 + dr, cc = c0 + dc, d = Math.hypot(rr - fr, cc - fc);
      if (d < bd && fitsAt(G.board, p.cells, rr, cc)) { bd = d; best = { r0: rr, c0: cc }; }
    }
    if (best) return { ...best, ok: true, cells: p.cells };
    return { r0, c0, ok: false, cells: p.cells };
  }
  cv.addEventListener('pointerdown', e => {
    if (!G || !G.on || G.over) return;
    const p = toGame(e), i = slotAt(p);
    if (i < 0) return;
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    drag = { i, x: p.x, y: p.y, lift: e.pointerType === 'mouse' ? 0 : 70, id: e.pointerId, t: 0 };
    flyBack = null;
    tone(1, 1, 0.01, 'sine', 0.0001);
    SND.pick(); VALPTouch.buzz(6);
  });
  cv.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const p = toGame(e); drag.x = p.x; drag.y = p.y;
  });
  function endDrag(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const tg = target(), i = drag.i, d = drag;
    drag = null;
    if (tg && tg.ok) { place(i, tg.r0, tg.c0); return; }
    // missed: the block flies back to its place in the tray
    flyBack = { i, x: d.x, y: d.y - d.lift, t: 0 };
    if (Math.abs(d.y - TRAY_Y) > 60) { SND.bad(); VALPTouch.buzz(15); } else SND.back();
  }
  cv.addEventListener('pointerup', endDrag);
  cv.addEventListener('pointercancel', () => { drag = null; });

  // ---------- drawing ----------
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const ch = s => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * f)));
    return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
  }
  function drawCell(c, x, y, s, color, alpha = 1, face = true) {
    const col = color === GREY ? '#59607a' : (COLORS[color] || '#888');
    c.globalAlpha = alpha;
    const g = Math.max(1, s * 0.06), rr = s * 0.18;
    c.fillStyle = shade(col, 0.62); roundRect(c, x + g, y + g, s - g * 2, s - g * 2, rr); c.fill();
    c.fillStyle = col; roundRect(c, x + g, y + g, s - g * 2, s - g * 2 - s * 0.1, rr); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; roundRect(c, x + s * 0.18, y + s * 0.14, s * 0.4, s * 0.12, s * 0.06); c.fill();
    if (face && s >= 18) {           // tiny VALP face
      c.fillStyle = 'rgba(25,25,45,.8)';
      const ey = y + s * 0.48, r = Math.max(1.2, s * 0.06);
      c.beginPath(); c.arc(x + s * 0.36, ey, r, 0, 7); c.arc(x + s * 0.64, ey, r, 0, 7); c.fill();
      c.strokeStyle = 'rgba(25,25,45,.7)'; c.lineWidth = Math.max(1, s * 0.04);
      c.beginPath(); c.arc(x + s / 2, y + s * 0.58, s * 0.08, 0.2, Math.PI - 0.2); c.stroke();
      c.fillStyle = 'rgba(255,120,150,.45)';
      c.beginPath(); c.arc(x + s * 0.24, y + s * 0.6, s * 0.06, 0, 7); c.arc(x + s * 0.76, y + s * 0.6, s * 0.06, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
  }
  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  let clock = 0;
  function drawBg(c) {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#26315a'); g.addColorStop(1, '#151b30');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // soft stars
    c.fillStyle = 'rgba(255,255,255,.18)';
    for (let i = 0; i < 24; i++) { const x = (i * 97) % W, y = (i * 53) % H, tw = 0.5 + 0.5 * Math.sin(clock * 1.5 + i); c.globalAlpha = 0.1 + tw * 0.2; c.fillRect(x, y, 2, 2); }
    c.globalAlpha = 1;
  }
  function drawBoard(c) {
    c.fillStyle = '#0f1426'; roundRect(c, BX - 8, BY - 8, N * CELL + 16, N * CELL + 16, 12); c.fill();
    c.strokeStyle = '#3d4a7a'; c.lineWidth = 3; c.stroke();
    for (let r = 0; r < N; r++) for (let col = 0; col < N; col++) {
      const x = BX + col * CELL, y = BY + r * CELL;
      c.fillStyle = (r + col) % 2 ? '#1c2443' : '#202a4d'; c.fillRect(x + 1, y + 1, CELL - 2, CELL - 2);
    }
    // preview of where the dragged block goes, and the lines it would pop
    const tg = target();
    let hiRows = [], hiCols = [];
    if (tg && tg.ok) {
      const b = G.board.map(r => r.slice());
      for (const [r, cc] of tg.cells) b[tg.r0 + r][tg.c0 + cc] = 0;
      for (let r = 0; r < N; r++) if (b[r].every(v => v >= 0)) hiRows.push(r);
      for (let cc = 0; cc < N; cc++) if (b.every(row => row[cc] >= 0)) hiCols.push(cc);
    }
    const bounce = {};
    for (const q of landed) bounce[q.r * N + q.c] = 1 + Math.sin(Math.min(1, q.t / 0.2) * Math.PI) * 0.14;
    const greyRows = greyT >= 0 ? greyT * 14 : -1;
    for (let r = 0; r < N; r++) for (let col = 0; col < N; col++) {
      const v = G.board[r][col];
      if (v >= 0) {
        const lit = hiRows.includes(r) || hiCols.includes(col), b = bounce[r * N + col] || 1, s = CELL * b;
        drawCell(c, BX + col * CELL - (s - CELL) / 2, BY + r * CELL - (s - CELL) / 2, s, lit ? G.tray[drag.i].color : r < greyRows ? GREY : v);
        if (lit) { c.fillStyle = `rgba(255,255,255,${0.2 + 0.15 * Math.sin(clock * 12)})`; c.fillRect(BX + col * CELL + 2, BY + r * CELL + 2, CELL - 4, CELL - 4); }
      }
    }
    if (tg && tg.ok) for (const [r, cc] of tg.cells) drawCell(c, BX + (tg.c0 + cc) * CELL, BY + (tg.r0 + r) * CELL, CELL, G.tray[drag.i].color, 0.4, false);
    // squares pop away: a quick swell and white flash, then shrink
    for (const q of clearing) {
      if (q.t < 0) { drawCell(c, BX + q.c * CELL, BY + q.r * CELL, CELL, q.color); continue; }
      const k = q.t / 0.25, s = CELL * (k < 0.3 ? 1 + k * 0.5 : Math.max(0, 1.15 * (1 - (k - 0.3) / 0.7)));
      const x = BX + q.c * CELL + (CELL - s) / 2, y = BY + q.r * CELL + (CELL - s) / 2;
      if (s > 0) { drawCell(c, x, y, s, q.color, 1, false); if (k < 0.4) { c.fillStyle = `rgba(255,255,255,${0.7 * (1 - k / 0.4)})`; roundRect(c, x + 2, y + 2, s - 4, s - 4, s * 0.18); c.fill(); } }
      if (!q.spark && q.t >= 0) { q.spark = true; fx.sparks(BX + (q.c + 0.5) * CELL, BY + (q.r + 0.5) * CELL, { n: 3, colors: [COLORS[q.color] || '#fff', '#fff'], speed: 140 }); }
    }
    // light along popped lines
    for (const bm of beams) {
      const a = Math.max(0, 1 - bm.t / 0.32), th = CELL * (0.3 + 0.7 * a);
      c.fillStyle = `rgba(255,255,255,${0.55 * a})`;
      if (bm.r != null) c.fillRect(BX - 6, BY + (bm.r + 0.5) * CELL - th / 2, N * CELL + 12, th);
      else c.fillRect(BX + (bm.c + 0.5) * CELL - th / 2, BY - 6, th, N * CELL + 12);
    }
  }
  function drawPiece(c, p, cx, cy, s, alpha = 1) {
    const { w, h } = shapeSize(p.cells);
    const x0 = cx - w * s / 2, y0 = cy - h * s / 2;
    for (const [r, col] of p.cells) drawCell(c, x0 + col * s, y0 + r * s, s, p.color, alpha);
  }
  // tray pieces are drawn as big as fits in their slot (bigger = easier to grab on a phone)
  const traySize = p => { const { w, h } = shapeSize(p.cells); return Math.min(TCELL, 104 / Math.max(w, h)); };
  function drawTray(c) {
    c.fillStyle = 'rgba(255,255,255,.05)'; roundRect(c, 12, TRAY_Y - 70, W - 24, 140, 14); c.fill();
    G.tray.forEach((p, i) => {
      if (!p || (drag && drag.i === i) || (flyBack && flyBack.i === i)) return;
      const fits = fitsAnywhere(G.board, p.cells);
      // a gentle wobble on blocks that no longer fit when the game ends
      const wob = G.over && !fits ? Math.sin(clock * 30) * 2 : 0;
      drawPiece(c, p, SLOT_X[i] + wob, TRAY_Y, traySize(p), fits ? 1 : 0.3);
    });
    if (flyBack && G.tray[flyBack.i]) {
      const p = G.tray[flyBack.i], k = Math.min(1, flyBack.t / 0.18), e = 1 - Math.pow(1 - k, 3);
      const x = flyBack.x + (SLOT_X[flyBack.i] - flyBack.x) * e, y = flyBack.y + (TRAY_Y - flyBack.y) * e;
      drawPiece(c, p, x, y, CELL * 0.98 + (traySize(p) - CELL * 0.98) * e, 0.95);
    }
    if (drag && G.tray[drag.i]) {
      // the picked block grows from tray size to board size in a blink
      const p = G.tray[drag.i], k = Math.min(1, drag.t / 0.09), s = traySize(p) + (CELL * 0.98 - traySize(p)) * k;
      c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 10; c.shadowOffsetY = 6;
      drawPiece(c, p, drag.x, drag.y - drag.lift * k, s, 0.95);
      c.restore();
    }
    if (G.placed === 0 && !drag) {
      c.font = 'bold 13px Galmuri11, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.globalAlpha = 0.6 + 0.4 * Math.sin(clock * 3); c.fillStyle = '#fff'; c.fillText('☝ ' + t('bk.drag'), W / 2, H - 12); c.globalAlpha = 1;
      if (G.on && lsGet(TUT_KEY) !== '1') drawGhostHand(c);
    }
  }
  // the very first game: a see-through hand drags the middle block onto the board, over and over
  function drawGhostHand(c) {
    const i = G.tray[1] ? 1 : G.tray.findIndex(x => x); if (i < 0) return;
    const p = G.tray[i], k = (clock % 2.4) / 2.4;
    if (flyBack) return;
    const { w, h } = shapeSize(p.cells);
    const tx = BX + (Math.floor((N - w) / 2) + w / 2) * CELL, ty = BY + (Math.floor((N - h) / 2) + 2 + h / 2) * CELL;
    const m = k < 0.15 ? 0 : k > 0.75 ? 1 : (k - 0.15) / 0.6, e = m * m * (3 - 2 * m);
    const x = SLOT_X[i] + (tx - SLOT_X[i]) * e, y = TRAY_Y + (ty - TRAY_Y) * e;
    const a = k > 0.88 ? (1 - k) / 0.12 : 1;
    drawPiece(c, p, x, y, traySize(p) + (CELL * 0.98 - traySize(p)) * Math.min(1, e * 3), 0.35 * a);
    c.globalAlpha = 0.9 * a; c.fillStyle = '#fff'; c.font = '30px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'top';
    c.fillText('👆', x + 6, y + 8 + (k < 0.15 ? 4 * (1 - k / 0.15) : 0)); c.globalAlpha = 1;
  }
  function drawHud(c) {
    if (G.shown < G.score) { G.shown = Math.min(G.score, G.shown + Math.max(1, Math.ceil((G.score - G.shown) * 0.15))); bump = 0.15; }
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = 'bold 12px Galmuri11, monospace'; c.fillStyle = '#9aa7d6';
    c.fillText(`${t('bk.score')}   👑 ${Math.max(getBest(), G.score)}`, W / 2, 22);
    const sz = 34 * (1 + Math.max(0, bump) * 0.6);
    c.font = `bold ${sz}px Galmuri11, monospace`;
    c.fillStyle = '#10131b'; c.fillText(G.shown, W / 2 + 2, 55 + 2);
    c.fillStyle = '#ffd166'; c.fillText(G.shown, W / 2, 55);
    if (G.streak > 1 && G.sinceClear <= 3) {
      c.font = 'bold 12px Galmuri11, monospace'; c.fillStyle = '#ff9f6b';
      c.fillText('🔥 ' + t('bk.streak', { n: Math.min(8, G.streak) }) + '  ' + '●'.repeat(4 - G.sinceClear).padEnd(4, '○'), W / 2, 78);
    }
  }
  function drawHoppers(c) {
    for (const h of hoppers) {
      const k = h.t / 1.1, y = h.y - Math.sin(Math.min(1, k) * Math.PI) * 70 - k * 20, a = k > 0.75 ? (1 - k) / 0.25 : 1;
      c.save(); c.globalAlpha = Math.max(0, a); c.imageSmoothingEnabled = false;
      const s = 64, sq = 1 + Math.sin(h.t * 18) * 0.06;
      if (h.im.complete && h.im.naturalWidth) c.drawImage(h.im, h.x - s / 2, y - s * sq, s, s * sq);
      c.restore();
    }
  }
  function draw() {
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    drawBg(ctx);
    ctx.save(); fx.camera(ctx, W, H);
    drawBoard(ctx);
    drawHoppers(ctx);
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    drawHud(ctx);
    drawTray(ctx);
    fx.drawScreen(ctx, W, H);
  }

  // ---------- loop ----------
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    clock += dt; bump -= dt;
    fx.update(dt);
    for (const q of clearing) q.t += dt;
    clearing = clearing.filter(q => q.t < 0.25);
    for (const h of hoppers) h.t += dt;
    hoppers = hoppers.filter(h => h.t < 1.1);
    for (const q of landed) q.t += dt;
    landed = landed.filter(q => q.t < 0.2);
    for (const bm of beams) bm.t += dt;
    beams = beams.filter(bm => bm.t < 0.32);
    if (drag) drag.t += dt;
    if (flyBack) { flyBack.t += dt; if (flyBack.t >= 0.18) flyBack = null; }
    if (greyT >= 0 && greyT < 0.7) { const before = Math.floor(greyT * 14); greyT += dt; if (Math.floor(greyT * 14) > before && before < N) SND.grey(); }
    if (G) draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => { last = performance.now(); });

  // ---------- menus ----------
  function showMenu() {
    $('bestMenu').textContent = getBest();
    $('resumeBtn').hidden = !loadSave();
    $('result').hidden = true; $('menu').hidden = false;
  }
  function start() {
    $('menu').hidden = true; $('result').hidden = true;
    newGame(); save();
  }
  function resume() {
    const d = loadSave(); if (!d) { start(); return; }
    newGame();
    Object.assign(G, { board: d.b, tray: d.tr, score: d.s | 0, shown: d.s | 0, lines: d.l | 0, placed: d.p | 0, streak: d.st | 0, sinceClear: d.sc == null ? 9 : d.sc, maxStreak: d.ms | 0 });
    if (G.tray.every(x => !x)) dealTray();
    $('menu').hidden = true; $('result').hidden = true;
    if (!G.tray.some(x => x && fitsAnywhere(G.board, x.cells))) { G.over = true; greyT = 0; setTimeout(finish, 1200); }
  }
  function finish() {
    G.on = false; G.over = true; save(); SND.end();
    const best = getBest(), isNew = G.score > best;
    if (isNew) lsSet(BEST_KEY, String(G.score));
    const rank = G.score >= 3000 ? 4 : G.score >= 1500 ? 3 : G.score >= 700 ? 2 : G.score >= 250 ? 1 : 0;
    $('resultTitle').textContent = t('bk.over') + ' ' + t('bk.rank' + rank);
    $('resultScore').textContent = G.score;
    $('resultRec').textContent = isNew && G.score > 0 ? t('bk.newBest') : '';
    $('rLines').textContent = G.lines;
    $('rStreak').textContent = G.maxStreak;
    $('rPlaced').textContent = G.placed;
    $('rBest').textContent = Math.max(best, G.score);
    if (window.VALPScores) VALPScores.show('blocks', G.score, $('resultRec'));   // online ranking (js/scores.js)
    if (isNew && G.score > 0) fx.sparks(W / 2, H / 2, { n: 40, colors: COLORS, speed: 260 });
    setTimeout(() => { $('result').hidden = false; }, 500);
  }
  $('startBtn').onclick = start;
  $('resumeBtn').onclick = resume;
  $('againBtn').onclick = start;
  $('menuBtn').onclick = showMenu;
  addEventListener('keydown', e => { if (e.code === 'Enter' && !$('menu').hidden) { e.preventDefault(); loadSave() ? resume() : start(); } });

  // a board to look at behind the menu
  newGame(); G.on = false;
  showMenu();

  // for tests: window.__blocks.place(i, r, c)
  window.__blocks = { get G() { return G; }, place: (i, r, c) => place(i, r, c), fitsAnywhere };
})();
