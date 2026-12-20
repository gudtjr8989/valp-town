// VALP Town - Fruckdoku teaching hints (2026-12-20).
// Finds the NEXT logical step from the player's board, using the same five tricks the levels were made with
// (tools/fruckdoku_gen.py in the backup: t1..t5), and says WHY, so a hint teaches instead of just giving a frog.
//
//   FruckHint.next(reg, sol, cells) -> step or null
//     reg   = 100 patch numbers, sol = answer column per row, cells = 0 empty, 1 ✕ (yours), 2 ✕ (auto), 3 frog
//     step  = { kind, trick, units: [{ t: 'row'|'col'|'reg', n }], focus: [cells to light up],
//               frog: cell or -1 (a frog goes here), xs: [cells that must be ✕], cell (for 'wrong') }
//     kinds: 'wrong' (one of your ✕ hides a frog), 'near' (cells next to / in line with a frog),
//            't1', 't2', 't3', 't4', 't5'
window.FruckHint = (() => {
  const N = 10;
  const ROWS = [], COLS = [];
  for (let k = 0; k < N; k++) {
    ROWS.push(Array.from({ length: N }, (_, x) => k * N + x));
    COLS.push(Array.from({ length: N }, (_, y) => y * N + k));
  }
  const NB8 = [];
  for (let c = 0; c < N * N; c++) {
    const y = Math.floor(c / N), x = c % N, out = [];
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const yy = y + dy, xx = x + dx;
      if ((dy || dx) && yy >= 0 && yy < N && xx >= 0 && xx < N) out.push(yy * N + xx);
    }
    NB8.push(out);
  }
  class Stuck extends Error {}

  function make(reg) {
    const REGS = Array.from({ length: N }, (_, R) => []);
    reg.forEach((R, k) => REGS[R].push(k));
    const tag = (t, list) => list.map((cells, n) => ({ t, n, cells }));
    const rows = tag('row', ROWS), cols = tag('col', COLS), regs = tag('reg', REGS);
    return { reg, rows, cols, regs, units: rows.concat(cols, regs) };
  }

  const kills = (G, c) => {
    const y = Math.floor(c / N), x = c % N;
    return new Set([...ROWS[y], ...COLS[x], ...G.regs[G.reg[c]].cells, ...NB8[c]]);
  };

  // a working board: cand = cells that may still hold a frog
  function board(G, cand, frogs) {
    const B = { cand: new Set(cand), frogs: new Set(frogs) };
    B.done = u => u.cells.some(k => B.frogs.has(k));
    B.free = u => u.cells.filter(k => B.cand.has(k));
    B.check = () => { for (const u of G.units) if (!B.done(u) && !B.free(u).length) throw new Stuck(); };
    B.place = c => {
      if (!B.cand.has(c)) throw new Stuck();
      B.frogs.add(c);
      for (const k of kills(G, c)) B.cand.delete(k);
      B.check();
    };
    return B;
  }

  const pairs = G => [
    [G.regs, G.rows, k => Math.floor(k / N)], [G.regs, G.cols, k => k % N],
    [G.rows, G.regs, k => G.reg[k]], [G.cols, G.regs, k => G.reg[k]]
  ];

  // ---- the tricks: each returns a step (and changes B) or null ----
  function t1(G, B) {
    for (const u of G.units) {
      if (B.done(u)) continue;
      const f = B.free(u);
      if (f.length === 1) { const s = { kind: 't1', trick: 1, units: [u], focus: u.cells, frog: f[0], xs: [] }; B.place(f[0]); return s; }
    }
    return null;
  }
  function t2(G, B) {
    for (const [src, dst, key] of pairs(G)) {
      for (const u of src) {
        if (B.done(u)) continue;
        const f = B.free(u), ks = new Set(f.map(key));
        if (ks.size !== 1) continue;
        const line = dst[[...ks][0]];
        const hit = line.cells.filter(k => B.cand.has(k) && !u.cells.includes(k));
        if (hit.length) {
          hit.forEach(k => B.cand.delete(k)); B.check();
          return { kind: 't2', trick: 2, units: [u, line], focus: f, frog: -1, xs: hit };
        }
      }
    }
    return null;
  }
  function t3(G, B) {
    for (const c of [...B.cand].sort((a, b) => a - b)) {
      const kill = kills(G, c);
      for (const u of G.units) {
        if (u.cells.includes(c) || B.done(u)) continue;
        if (B.free(u).every(k => kill.has(k))) {
          B.cand.delete(c); B.check();
          return { kind: 't3', trick: 3, units: [u], focus: B.free(u), frog: -1, xs: [c] };
        }
      }
    }
    return null;
  }
  function combos(arr, k, start = 0, pre = [], out = []) {
    if (pre.length === k) { out.push(pre.slice()); return out; }
    for (let i = start; i < arr.length; i++) { pre.push(arr[i]); combos(arr, k, i + 1, pre, out); pre.pop(); }
    return out;
  }
  function t4(G, B) {
    for (const size of [2, 3, 4]) {
      for (const [src, dst, key] of pairs(G)) {
        const open = src.filter(u => !B.done(u));
        for (const combo of combos(open, size)) {
          const cells = new Set();
          combo.forEach(u => B.free(u).forEach(k => cells.add(k)));
          const ks = new Set([...cells].map(key));
          if (ks.size !== size) continue;
          const lines = [...ks].map(i => dst[i]);
          const hit = [];
          lines.forEach(l => l.cells.forEach(k => { if (B.cand.has(k) && !cells.has(k)) hit.push(k); }));
          if (hit.length) {
            hit.forEach(k => B.cand.delete(k)); B.check();
            return { kind: 't4', trick: 4, units: combo.concat(lines), focus: [...cells], frog: -1, xs: hit };
          }
        }
      }
    }
    return null;
  }
  // easy tricks only, again and again (used to test an imagined frog)
  function runEasy(G, B) {
    let guard = 400;
    while (B.frogs.size < N && guard--) {
      if (!(t1(G, B) || t2(G, B) || t3(G, B) || t4(G, B))) return;
    }
  }
  function t5(G, B) {
    for (const c of [...B.cand].sort((a, b) => a - b)) {
      const T = board(G, B.cand, B.frogs);
      try { T.place(c); runEasy(G, T); } catch (e) {
        if (!(e instanceof Stuck)) throw e;
        // which unit ran out of room? (for the explanation)
        let empty = null;
        try { for (const u of G.units) if (!T.done(u) && !T.free(u).length) { empty = u; break; } } catch (e2) { /* ignore */ }
        B.cand.delete(c);
        return { kind: 't5', trick: 5, units: empty ? [empty] : [], focus: empty ? empty.cells : [], frog: -1, xs: [c] };
      }
    }
    return null;
  }

  function next(reg, sol, cells) {
    const G = make(reg);
    const solCell = y => y * N + sol[y];
    // 0) a ✕ of yours sits where a frog belongs
    for (let y = 0; y < N; y++) {
      const c = solCell(y);
      if (cells[c] === 1) return { kind: 'wrong', trick: 0, units: [], focus: [c], frog: -1, xs: [], cell: c };
    }
    const frogs = [], cand = [];
    cells.forEach((v, k) => { if (v === 3) frogs.push(k); });
    const dead = new Set();
    frogs.forEach(f => kills(G, f).forEach(k => dead.add(k)));
    // 1) empty cells that a frog already rules out (when Auto ✕ is off)
    const near = [];
    cells.forEach((v, k) => { if (v === 0 && dead.has(k)) near.push(k); });
    if (near.length) return { kind: 'near', trick: 1, units: [], focus: frogs, frog: -1, xs: near };
    cells.forEach((v, k) => { if (v === 0) cand.push(k); });
    const B = board(G, cand, frogs);
    try {
      return t1(G, B) || t2(G, B) || t3(G, B) || t4(G, B) || t5(G, B);
    } catch (e) {
      if (e instanceof Stuck) return null;
      throw e;
    }
  }
  return { next };
})();
