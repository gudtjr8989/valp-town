// VALP Town - Yut-nori rules (2026-12-20). Pure game logic: no drawing, no network.
// The host (or the solo player's own browser) owns the state; guests only see copies of it.
//
//   const g = VALPYut.newGame({ players: [{ name, sprite, cpu }], pieces: 4, backdo: true })
//   VALPYut.throwSticks(g, rnd)        -> { sticks, v } and the state moves on (bonus throw for 윷 / 모)
//   VALPYut.options(g)                 -> [{ r: rollIndex, from: node, to: node, path }] every legal move now
//   VALPYut.move(g, rollIndex, from)   -> true when done (captures, stacking, home, next turn)
//   VALPYut.pass(g)                    -> give up the rolls that cannot be used
//   VALPYut.cpuPick(g)                 -> the option a computer player would choose
//
// The board (29 spots). o0 is the start/finish corner (bottom right), the outer ring goes up the right side
// (o1..o4), o5 top right, o6..o9 along the top, o10 top left, o11..o14 down the left, o15 bottom left,
// o16..o19 along the bottom. Two diagonals cross in the middle C:
//   A: o5 -> A1 -> A2 -> C -> A3 -> A4 -> o15        B: o10 -> B1 -> B2 -> C -> B3 -> B4 -> home
// A move that STARTS on o5 / o10 / C takes the short road (from C always toward home).
// 'S' = waiting at the start, 'H' = home (finished).
window.VALPYut = (() => {
  const NAMES = { '-1': 'backdo', 1: 'do', 2: 'gae', 3: 'geol', 4: 'yut', 5: 'mo' };
  const BONUS = v => v === 4 || v === 5;

  // one step forward. first = this is the first step of the move (corners send you down a diagonal)
  function fwd(node, prev, first) {
    if (node === 'S') return 'o1';
    if (node === 'H') return 'H';
    if (first) { if (node === 'o5') return 'A1'; if (node === 'o10') return 'B1'; if (node === 'C') return 'B3'; }
    switch (node) {
      case 'A1': return 'A2'; case 'A2': return 'C'; case 'A3': return 'A4'; case 'A4': return 'o15';
      case 'B1': return 'B2'; case 'B2': return 'C'; case 'B3': return 'B4'; case 'B4': return 'H';
      case 'C': return prev === 'A2' ? 'A3' : 'B3';
      case 'o19': case 'o0': return 'H';
    }
    const i = +node.slice(1);
    return 'o' + (i + 1);
  }
  // one step back (빽도). via = which diagonal the piece came in on, for the middle spot
  function back(node, via) {
    switch (node) {
      case 'o0': return 'o19'; case 'o1': return 'o0';
      case 'A1': return 'o5'; case 'A2': return 'A1'; case 'A3': return 'C'; case 'A4': return 'A3';
      case 'B1': return 'o10'; case 'B2': return 'B1'; case 'B3': return 'C'; case 'B4': return 'B3';
      case 'C': return via === 'B' ? 'B2' : 'A2';
    }
    const i = +node.slice(1);
    return 'o' + (i - 1);
  }
  // where a move of v steps from `from` ends, and every spot on the way
  function route(from, v, via) {
    if (v < 0) { const to = back(from, via); return { to, path: [to] }; }
    const path = [];
    let cur = from, prev = null;
    for (let k = 0; k < v; k++) {
      const nx = fwd(cur, prev, k === 0);
      path.push(nx); prev = cur; cur = nx;
      if (nx === 'H') break;
    }
    return { to: cur, path, prev };
  }
  // the diagonal a piece is on when it stops in the middle
  const viaAfter = (path, from, oldVia) => {
    const to = path[path.length - 1];
    if (to !== 'C') return null;
    const before = path.length > 1 ? path[path.length - 2] : from;
    if (before === 'A2' || before === 'A3') return 'A';
    if (before === 'B2' || before === 'B3') return 'B';
    return oldVia || 'A';
  };

  // steps still to go from a spot (for the computer's thinking)
  const DIST = {};
  (function () {
    const memo = n => {
      if (n === 'H') return 0;
      if (DIST[n] != null) return DIST[n];
      // shortest when starting a move here: try the first step (corner rule) then walk on
      let best = 99;
      const walk = (node, prev, first, d) => {
        if (d > 30) return;
        const nx = fwd(node, prev, first);
        if (nx === 'H') { best = Math.min(best, d + 1); return; }
        walk(nx, node, false, d + 1);
      };
      walk(n, null, true, 0);
      return (DIST[n] = best);
    };
    const all = ['S', 'C'];
    for (let i = 0; i < 20; i++) all.push('o' + i);
    for (const d of ['A', 'B']) for (let i = 1; i <= 4; i++) all.push(d + i);
    all.forEach(memo);
  })();

  const COLORS = ['#ff6b6b', '#4dabf7', '#ffd43b', '#69db7c'];

  function newGame(o) {
    const n = Math.max(1, Math.min(4, o.pieces || 4));
    const g = {
      v: 1, seq: 0,
      nPieces: n, backdo: o.backdo !== false,
      players: o.players.map((p, i) => ({ name: p.name, sprite: p.sprite || null, cpu: p.cpu || null, color: COLORS[i], gone: false })),
      pieces: o.players.map(() => Array.from({ length: n }, () => ({ at: 'S', via: null }))),
      turn: 0, phase: 'throw', rolls: [], bonus: 0,
      last: null,      // the last throw { sticks, v, p }
      ev: null,        // the last thing that happened, for the screens to animate
      winner: null
    };
    return g;
  }

  // 4 sticks; each lands flat side up 60 % of the time. Stick 0 has the 빽도 mark.
  function throwSticks(g, rnd = Math.random) {
    if (g.phase !== 'throw') return null;
    const sticks = [0, 1, 2, 3].map(() => rnd() < 0.6);
    const flat = sticks.filter(Boolean).length;
    let v = flat === 0 ? 5 : flat;
    if (flat === 1 && sticks[0] && g.backdo) v = -1;
    g.rolls.push(v);
    g.last = { sticks, v, p: g.turn };
    g.seq++;
    g.ev = { type: 'throw', p: g.turn, v, sticks, seq: g.seq };
    if (BONUS(v)) return { sticks, v };       // throw again
    if (g.bonus > 0) g.bonus--;
    g.phase = 'move';
    afterRolls(g);
    return { sticks, v };
  }

  // every legal move: which roll, which group of pieces
  function options(g) {
    if (g.phase !== 'move') return [];
    const mine = g.pieces[g.turn], out = [];
    const froms = [...new Set(mine.filter(p => p.at !== 'S' && p.at !== 'H').map(p => p.at))];
    const seenRoll = new Set();
    g.rolls.forEach((v, r) => {
      if (seenRoll.has(v)) return; seenRoll.add(v);
      const list = v < 0 ? froms : (mine.some(p => p.at === 'S') ? ['S', ...froms] : froms);
      for (const from of list) {
        const via = (mine.find(p => p.at === from) || {}).via;
        const rt = route(from, v, via);
        out.push({ r, v, from, to: rt.to, path: rt.path });
      }
    });
    return out;
  }

  function nextTurn(g) {
    g.rolls = []; g.bonus = 0;
    g.turn = (g.turn + 1) % g.players.length;
    g.phase = 'throw';
  }
  // after throwing / moving: is there anything left to do?
  function afterRolls(g) {
    if (g.phase === 'over') return;
    if (g.bonus > 0) { g.phase = 'throw'; return; }
    if (!g.rolls.length) { nextTurn(g); return; }
    g.phase = 'move';
    if (!options(g).length) { g.ev = { ...(g.ev || {}), stuck: true }; nextTurn(g); }
  }

  function move(g, r, from) {
    if (g.phase !== 'move') return false;
    const v = g.rolls[r];
    if (v == null) return false;
    const opt = options(g).find(o => g.rolls[o.r] === v && o.from === from);
    if (!opt) return false;
    const mine = g.pieces[g.turn];
    const movers = from === 'S' ? [mine.find(p => p.at === 'S')] : mine.filter(p => p.at === from);
    const via = viaAfter(opt.path, from, movers[0].via);
    const ids = movers.map(p => mine.indexOf(p));
    movers.forEach(p => { p.at = opt.to; p.via = via; });
    g.rolls.splice(r, 1);
    // catch!
    const caught = [];
    if (opt.to !== 'H') {
      g.pieces.forEach((list, pi) => {
        if (pi === g.turn) return;
        list.forEach((p, k) => { if (p.at === opt.to) { p.at = 'S'; p.via = null; caught.push([pi, k]); } });
      });
    }
    g.seq++;
    g.ev = { type: 'move', p: g.turn, ids, from, path: opt.path, to: opt.to, v, caught, stack: movers.length, home: opt.to === 'H', seq: g.seq };
    if (mine.every(p => p.at === 'H')) { g.phase = 'over'; g.winner = g.turn; return true; }
    if (caught.length) { g.bonus++; g.phase = 'throw'; return true; }
    afterRolls(g);
    return true;
  }

  function pass(g) {
    if (g.phase === 'move' && !options(g).length) { nextTurn(g); return true; }
    return false;
  }

  // ---------- the computer ----------
  // looks at every move and gives it points: catching, going home, short cuts, stacking, staying safe
  function danger(g, me, node) {
    if (node === 'H' || node === 'S') return 0;
    let d = 0;
    g.pieces.forEach((list, pi) => {
      if (pi === me) return;
      const spots = new Set(list.filter(p => p.at !== 'H').map(p => p.at));
      for (const s of spots) {
        const via = (list.find(p => p.at === s) || {}).via;
        for (let v = 1; v <= 5; v++) if (route(s, v, via).to === node) { d += [0, .15, .35, .35, .13, .03][v]; }
      }
    });
    return Math.min(1, d);
  }
  function cpuPick(g, style = 'normal') {
    const opts = options(g);
    if (!opts.length) return null;
    const me = g.turn, mine = g.pieces[me];
    let best = null, bestS = -1e9;
    for (const o of opts) {
      const moving = o.from === 'S' ? 1 : mine.filter(p => p.at === o.from).length;
      let s = 0;
      if (o.to === 'H') s += 60 * moving;
      let cap = 0;
      if (o.to !== 'H') g.pieces.forEach((list, pi) => { if (pi !== me) cap += list.filter(p => p.at === o.to).length; });
      s += cap * 90;
      const before = o.from === 'S' ? DIST.S + 1 : DIST[o.from];
      const after = o.to === 'H' ? 0 : DIST[o.to];
      s += (before - after) * 4 * moving;
      if (o.to === 'o5' || o.to === 'o10' || o.to === 'C') s += 18;
      if (o.to !== 'H' && mine.some(p => p.at === o.to)) s += style === 'wild' ? 20 : 10;
      const riskNow = o.from === 'S' ? 0 : danger(g, me, o.from) * moving;
      const riskAfter = (o.to === 'H' ? 0 : danger(g, me, o.to)) * (moving + (o.to !== 'H' ? mine.filter(p => p.at === o.to).length : 0));
      s += (riskNow - riskAfter) * (style === 'timid' ? 50 : style === 'wild' ? 15 : 32);
      if (o.v < 0) s -= 4;
      s += Math.random() * (style === 'easy' ? 40 : 4);
      if (s > bestS) { bestS = s; best = o; }
    }
    return best;
  }

  return { newGame, throwSticks, options, move, pass, cpuPick, route, NAMES, COLORS, DIST };
})();
if (typeof module !== 'undefined') module.exports = window.VALPYut;
