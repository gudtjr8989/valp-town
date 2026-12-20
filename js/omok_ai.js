// VALP Town - Omok (⚫ five in a row) rules + computer player. No drawing here (js/omok.js draws).
//   const g = VALPOmok.newGame();           g.board[y*15+x] = 0 empty, 1 black, 2 white; black moves first
//   VALPOmok.play(g, x, y)  -> true when the move was legal (then g.turn flips, g.win / g.draw may be set)
//   VALPOmok.cpuMove(g, 'easy' | 'normal')  -> { x, y } for the player whose turn it is
//   Rule: free style. Five OR MORE in a row (across, down, or diagonal) wins. No forbidden moves.
window.VALPOmok = (() => {
  const N = 15, DIRS = [[1, 0], [0, 1], [1, 1], [1, -1]];
  const at = (b, x, y) => (x < 0 || y < 0 || x >= N || y >= N) ? -1 : b[y * N + x];

  function newGame() { return { board: new Array(N * N).fill(0), turn: 1, moves: [], win: 0, line: null, draw: false }; }

  // the longest line through (x, y) for color c: returns the cells when it is 5 or more
  function fiveAt(b, x, y, c) {
    for (const [dx, dy] of DIRS) {
      const cells = [[x, y]];
      for (let k = 1; at(b, x + dx * k, y + dy * k) === c; k++) cells.push([x + dx * k, y + dy * k]);
      for (let k = 1; at(b, x - dx * k, y - dy * k) === c; k++) cells.unshift([x - dx * k, y - dy * k]);
      if (cells.length >= 5) return cells;
    }
    return null;
  }

  function play(g, x, y) {
    if (g.win || g.draw || !Number.isInteger(x) || !Number.isInteger(y) || at(g.board, x, y) !== 0) return false;
    const c = g.turn;
    g.board[y * N + x] = c; g.moves.push([x, y]);
    const line = fiveAt(g.board, x, y, c);
    if (line) { g.win = c; g.line = line; }
    else if (g.moves.length >= N * N) g.draw = true;
    g.turn = 3 - c;
    return true;
  }
  // rebuild a game from a list of moves (used online: the move list is the whole truth)
  function fromMoves(list) {
    const g = newGame();
    for (const m of list || []) if (!Array.isArray(m) || !play(g, m[0], m[1])) break;
    return g;
  }
  function undo(g, n = 1) { return fromMoves(g.moves.slice(0, Math.max(0, g.moves.length - n))); }

  // ---------- computer ----------
  // Every 5-cell window through a cell is scored: a window with only my stones (and blanks) is worth more
  // the more stones it holds. Adding those up finds lines that are growing (attack) and lines to stop (defence).
  const ATK = [0, 2, 24, 420, 9000, 2e7];
  const DEF = [0, 1, 18, 330, 6500, 4e6];
  function cellScore(b, x, y, me, atkW, defW) {
    const op = 3 - me;
    let atk = 0, def = 0;
    for (const [dx, dy] of DIRS) {
      for (let s = -4; s <= 0; s++) {
        let mine = 1, theirs = 1, ok = true;    // count as if a stone were placed here (for each side)
        let m = 0, t = 0;
        for (let k = 0; k < 5; k++) {
          const v = at(b, x + dx * (s + k), y + dy * (s + k));
          if (v === -1) { ok = false; break; }
          if (v === me) m++; else if (v === op) t++;
        }
        if (!ok) continue;
        if (t === 0) atk += atkW[m + mine];
        if (m === 0) def += defW[t + theirs];
      }
    }
    return { atk, def };
  }
  function candidates(b) {
    const out = [];
    let any = false;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (b[y * N + x]) { any = true; continue; }
      let near = false;
      for (let dy = -2; dy <= 2 && !near; dy++) for (let dx = -2; dx <= 2; dx++) if (at(b, x + dx, y + dy) > 0) { near = true; break; }
      if (near) out.push([x, y]);
    }
    if (!any) out.push([7, 7]);
    return out;
  }
  function ranked(b, me, defMul) {
    return candidates(b).map(([x, y]) => {
      const s = cellScore(b, x, y, me, ATK, DEF);
      const centre = 7 - Math.max(Math.abs(x - 7), Math.abs(y - 7));
      return { x, y, a: s.atk, d: s.def, v: s.atk + s.def * defMul + centre * 0.5 };
    }).sort((p, q) => q.v - p.v);
  }

  // the whole board from one side's view: my open lines count +, theirs count - (theirs a bit more: they may move next)
  const EVW = [0, 1, 12, 160, 3200, 1e7];
  function evalBoard(b, me) {
    const op = 3 - me;
    let s = 0;
    for (const [dx, dy] of DIRS) {
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const ex = x + dx * 4, ey = y + dy * 4;
        if (ex < 0 || ey < 0 || ex >= N || ey >= N) continue;
        let m = 0, t = 0;
        for (let k = 0; k < 5; k++) { const v = b[(y + dy * k) * N + x + dx * k]; if (v === me) m++; else if (v === op) t++; }
        if (m && !t) s += EVW[m]; else if (t && !m) s -= EVW[t] * 1.15;
      }
    }
    return s;
  }
  // hard: looks 3 moves ahead (my move, their best replies, my best answer) over the most promising spots
  function hardMove(g, rnd) {
    const b = g.board, me = g.turn, op = 3 - me;
    const list = ranked(b, me, 1.0);
    if (list[0].a >= ATK[5]) return list[0];
    const block = list.find(p => p.d >= DEF[5]);
    if (block) return block;
    let best = list[0], bestV = -Infinity;
    for (const p of list.slice(0, 10)) {
      b[p.y * N + p.x] = me;
      let worst = Infinity;
      const replies = ranked(b, op, 1.0);
      if (replies.length && replies[0].a >= ATK[5]) worst = -1e9;
      else for (const q of replies.slice(0, 6)) {
        b[q.y * N + q.x] = op;
        let mine = -Infinity;
        const answers = ranked(b, me, 1.0);
        if (answers.length && answers[0].a >= ATK[5]) mine = 1e9;
        else for (const r of answers.slice(0, 4)) {
          b[r.y * N + r.x] = me;
          mine = Math.max(mine, evalBoard(b, me));
          b[r.y * N + r.x] = 0;
        }
        b[q.y * N + q.x] = 0;
        worst = Math.min(worst, mine);
        if (worst <= bestV) break;            // already worse than a spot we have
      }
      b[p.y * N + p.x] = 0;
      const v = worst + rnd() * 2;
      if (v > bestV) { bestV = v; best = p; }
    }
    return best;
  }

  function cpuMove(g, level, rnd = Math.random) {
    const b = g.board, me = g.turn;
    if (!g.moves.length) return { x: 7, y: 7 };
    if (level === 'hard') return hardMove(g, rnd);
    if (level === 'easy') {
      // easy: sees its own win and an opponent's four, but often misses threes, and does not plan ahead
      const list = ranked(b, me, 0.55);
      if (list[0].a >= ATK[5]) return list[0];
      const block = list.find(p => p.d >= DEF[5]);
      if (block && rnd() < 0.85) return block;
      if (rnd() < 0.18) { const near = list.slice(0, 12); return near[Math.floor(rnd() * near.length)]; }
      const top = list.slice(0, 4);
      return top[Math.floor(rnd() * top.length)];
    }
    // normal: best by score, then looks one move ahead at the strongest replies
    const list = ranked(b, me, 1.0);
    if (list[0].a >= ATK[5]) return list[0];
    const block = list.find(p => p.d >= DEF[5]);
    if (block) return block;
    const top = list.slice(0, 8);
    let best = null, bestV = -Infinity;
    for (const p of top) {
      b[p.y * N + p.x] = me;
      const reply = ranked(b, 3 - me, 1.0)[0];
      b[p.y * N + p.x] = 0;
      const v = p.v - (reply ? reply.a * 0.6 : 0) + rnd() * 3;
      if (v > bestV) { bestV = v; best = p; }
    }
    return best || list[0];
  }

  // where the other player is about to win: 'five' = they make 5 there, 'four' = they make an open four / double threat
  function dangers(b, me) {
    const op = 3 - me, out = [];
    for (const [x, y] of candidates(b)) {
      if (b[y * N + x]) continue;
      const s = cellScore(b, x, y, op, ATK, DEF);
      if (s.atk >= ATK[5]) out.push({ x, y, k: 'five' });
      else if (s.atk >= ATK[4] * 2) out.push({ x, y, k: 'four' });
    }
    return out;
  }

  return { N, newGame, dangers, play, fromMoves, undo, cpuMove, fiveAt };
})();
