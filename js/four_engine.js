// VALP Town - Frog Four rules and the computer player (no drawing here, so it can be tested in Node).
//
//   const g = VALPFour.newGame();            // 7 columns x 6 rows, player 1 (green) moves first
//   VALPFour.canDrop(g, col)                 // true when the column has room and the game is not over
//   VALPFour.drop(g, col)                    // -> the row (0 = bottom) the frog landed in, or -1
//   g.turn (1 | 2), g.moves (list of columns), g.winner (0 none, 1, 2, 3 = draw), g.line (4 [col,row] cells)
//   VALPFour.cpuMove(g, 'easy' | 'normal' | 'hard')   -> a column for g.turn
//   VALPFour.replay(cols)                    // a game rebuilt from a list of columns (online sync)
window.VALPFour = (() => {
  const COLS = 7, ROWS = 6;
  const at = (c, r) => r * COLS + c;

  function newGame() {
    return { cells: new Array(COLS * ROWS).fill(0), height: new Array(COLS).fill(0), turn: 1, moves: [], winner: 0, line: null };
  }
  const canDrop = (g, c) => !g.winner && c >= 0 && c < COLS && g.height[c] < ROWS;

  // 4 in a row through (c, r) for player p -> the 4 cells, or null
  function lineThrough(cells, c, r, p) {
    for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
      const run = [[c, r]];
      for (const s of [1, -1]) {
        let x = c + dc * s, y = r + dr * s;
        while (x >= 0 && x < COLS && y >= 0 && y < ROWS && cells[at(x, y)] === p) { run.push([x, y]); x += dc * s; y += dr * s; }
      }
      if (run.length >= 4) {
        run.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        // keep 4 cells that include the new frog
        const i = run.findIndex(q => q[0] === c && q[1] === r);
        const start = Math.max(0, Math.min(i, run.length - 4));
        return run.slice(start, start + 4);
      }
    }
    return null;
  }

  function drop(g, c) {
    if (!canDrop(g, c)) return -1;
    const r = g.height[c]++;
    const p = g.turn;
    g.cells[at(c, r)] = p;
    g.moves.push(c);
    const line = lineThrough(g.cells, c, r, p);
    if (line) { g.winner = p; g.line = line; }
    else if (g.moves.length === COLS * ROWS) g.winner = 3;
    else g.turn = 3 - p;
    return r;
  }
  function replay(cols) {
    const g = newGame();
    for (const c of cols || []) if (drop(g, +c) < 0) break;
    return g;
  }

  // ---------- the computer ----------
  // Score a board for player p: count every window of 4 cells that only one player uses.
  const WINDOWS = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
      const ec = c + dc * 3, er = r + dr * 3;
      if (ec < 0 || ec >= COLS || er < 0 || er >= ROWS) continue;
      WINDOWS.push([0, 1, 2, 3].map(k => at(c + dc * k, r + dr * k)));
    }
  }
  const W_SCORE = [0, 1, 6, 40];
  function evaluate(cells, p) {
    const o = 3 - p;
    let s = 0;
    for (let r = 0; r < ROWS; r++) {              // the middle column is the strongest
      if (cells[at(3, r)] === p) s += 4; else if (cells[at(3, r)] === o) s -= 4;
    }
    for (const w of WINDOWS) {
      let mine = 0, theirs = 0;
      for (const i of w) { if (cells[i] === p) mine++; else if (cells[i] === o) theirs++; }
      if (mine && !theirs) s += W_SCORE[mine];
      else if (theirs && !mine) s -= W_SCORE[theirs] * 1.2;
    }
    return s;
  }
  const ORDER = [3, 2, 4, 1, 5, 0, 6];
  const WIN = 100000;

  // negamax with alpha-beta: the best score for the player to move
  function search(g, depth, alpha, beta) {
    const p = g.turn;
    if (depth === 0) return evaluate(g.cells, p);
    let best = -Infinity, any = false;
    for (const c of ORDER) {
      if (g.height[c] >= ROWS) continue;
      any = true;
      const r = g.height[c]++;
      g.cells[at(c, r)] = p;
      let v;
      if (lineThrough(g.cells, c, r, p)) v = WIN + depth;                    // win sooner = better
      else if (g.moves.length + 1 + (g._extra || 0) >= COLS * ROWS) v = 0;
      else {
        g.turn = 3 - p; g._extra = (g._extra || 0) + 1;
        v = -search(g, depth - 1, -beta, -alpha);
        g._extra--; g.turn = p;
      }
      g.cells[at(c, r)] = 0; g.height[c]--;
      if (v > best) best = v;
      if (best > alpha) alpha = best;
      if (alpha >= beta) break;
    }
    return any ? best : 0;
  }

  const LEVELS = { easy: { depth: 2, slip: 0.35 }, normal: { depth: 4, slip: 0.08 }, hard: { depth: 7, slip: 0 } };
  function cpuMove(game, level, rnd = Math.random) {
    const L = LEVELS[level] || LEVELS.normal;
    const g = { cells: game.cells.slice(), height: game.height.slice(), turn: game.turn, moves: game.moves.slice(), _extra: 0 };
    const open = ORDER.filter(c => g.height[c] < ROWS);
    if (!open.length) return -1;
    // always take a win, and (except sometimes on Easy) always block one
    const p = g.turn;
    for (const who of [p, 3 - p]) {
      for (const c of open) {
        const r = g.height[c];
        g.cells[at(c, r)] = who;
        const hit = lineThrough(g.cells, c, r, who);
        g.cells[at(c, r)] = 0;
        if (hit && (who === p || level !== 'easy' || rnd() > 0.4)) return c;
      }
    }
    if (rnd() < L.slip) return open[Math.floor(rnd() * open.length)];
    let best = -Infinity, picks = [];
    for (const c of open) {
      const r = g.height[c]++;
      g.cells[at(c, r)] = p; g.turn = 3 - p; g._extra = 1;
      const v = -search(g, L.depth - 1, -Infinity, Infinity);
      g.cells[at(c, r)] = 0; g.height[c]--; g.turn = p; g._extra = 0;
      if (v > best + 0.5) { best = v; picks = [c]; } else if (v > best - 0.5) picks.push(c);
    }
    return picks[Math.floor(rnd() * picks.length)];
  }

  return { COLS, ROWS, newGame, canDrop, drop, replay, cpuMove, lineThrough };
})();
if (typeof module !== 'undefined') module.exports = window.VALPFour;
