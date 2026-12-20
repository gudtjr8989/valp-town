// Yut-nori rules (js/yut_engine.js): stick values, board roads and short cuts, back-do, catching,
// stacking, bonus throws, going home, and whole computer games.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, seeded, plain } from './load.mjs';

const Y = load('js/yut_engine.js', 'VALPYut', 21);
const to = (from, v, via) => Y.route(from, v, via).to;
// a "random" source that makes the 4 sticks land the way we say (true = flat side up)
const sticks = (...flat) => { let k = 0; return () => (flat[k++ % flat.length] ? 0.1 : 0.9); };
const T = { do: [1, 0, 0, 0], backdo: [1, 0, 0, 0], do2: [0, 1, 0, 0], gae: [1, 1, 0, 0], geol: [1, 1, 1, 0], yut: [1, 1, 1, 1], mo: [0, 0, 0, 0] };
const game = (o = {}) => Y.newGame({ players: [{ name: 'A' }, { name: 'B' }], pieces: 2, ...o });

test('stick values: 1-3 flat = do/gae/geol, 4 = yut, 0 = mo, the marked stick alone = back-do', () => {
  const v = (flat, o) => Y.throwSticks(game(o), sticks(...flat)).v;
  assert.equal(v(T.do2), 1); assert.equal(v(T.gae), 2); assert.equal(v(T.geol), 3);
  assert.equal(v(T.yut), 4); assert.equal(v(T.mo), 5);
  assert.equal(v(T.backdo), -1);
  assert.equal(v(T.backdo, { backdo: false }), 1, 'back-do switched off counts as do');
});

test('the outer road, the corners, and the short cuts', () => {
  assert.equal(to('S', 1), 'o1');
  assert.equal(to('S', 5), 'o5');
  assert.equal(to('o4', 3), 'o7', 'passing a corner keeps you on the outer road');
  assert.equal(to('o5', 1), 'A1', 'starting on a corner takes the diagonal');
  assert.equal(to('o5', 3), 'C');
  assert.equal(to('o5', 5), 'A4', 'through the middle on the same diagonal');
  assert.equal(to('A4', 1), 'o15');
  assert.equal(to('o10', 3), 'C');
  assert.equal(to('o10', 5), 'B4');
  assert.equal(to('C', 1), 'B3', 'from the middle, always the short way home');
  assert.equal(to('C', 3), 'H');
  assert.equal(to('o15', 5), 'H', 'o15 + 5 reaches the start corner = home');
  assert.equal(to('o19', 1), 'H');
  assert.equal(to('o18', 5), 'H', 'going past home still counts');
  assert.deepEqual(plain(Y.route('C', 5).path), ['B3', 'B4', 'H'], 'the walk stops at home');
});

test('back-do steps back, also out of the middle the way the piece came', () => {
  assert.equal(to('o1', -1), 'o0');
  assert.equal(to('o0', 1), 'H', 'from the start corner any step is home');
  assert.equal(to('o6', -1), 'o5');
  assert.equal(to('A1', -1), 'o5');
  assert.equal(to('B1', -1), 'o10');
  assert.equal(to('C', -1, 'A'), 'A2');
  assert.equal(to('C', -1, 'B'), 'B2');
});

test('the distance table: every spot can reach home, the middle is closer than the start', () => {
  for (const [k, d] of Object.entries(Y.DIST)) assert.ok(d > 0 && d < 30, `${k}: ${d}`);
  assert.ok(Y.DIST.C < Y.DIST.o5);
  assert.equal(Y.DIST.C, 3); assert.equal(Y.DIST.o19, 1);
});

test('yut and mo give another throw; the rolls are kept and used one by one', () => {
  const g = game();
  Y.throwSticks(g, sticks(...T.yut));
  assert.equal(g.phase, 'throw', 'yut = throw again');
  Y.throwSticks(g, sticks(...T.mo));
  assert.equal(g.phase, 'throw', 'mo = throw again');
  Y.throwSticks(g, sticks(...T.gae));
  assert.equal(g.phase, 'move');
  assert.deepEqual(plain(g.rolls), [4, 5, 2]);
  assert.ok(Y.move(g, 1, 'S'));               // use the mo first
  assert.equal(g.pieces[0][0].at, 'o5');
  assert.ok(Y.move(g, 0, 'o5'));               // yut from the corner: down the diagonal
  assert.equal(g.pieces[0][0].at, 'A3');
  assert.ok(Y.move(g, 0, 'S'));
  assert.equal(g.pieces[0][1].at, 'o2');
  assert.equal(g.turn, 1, 'all rolls used: next player');
  assert.equal(g.phase, 'throw');
});

test('a wrong move is refused', () => {
  const g = game();
  Y.throwSticks(g, sticks(...T.gae));
  assert.equal(Y.move(g, 0, 'o7'), false, 'no piece there');
  assert.equal(Y.move(g, 3, 'S'), false, 'no such roll');
  assert.equal(Y.throwSticks(g), null, 'cannot throw while a move is waiting');
});

test('landing on the other player catches them: back to start, plus a bonus throw', () => {
  const g = game();
  g.pieces[1][0].at = 'o3';
  Y.throwSticks(g, sticks(...T.geol));
  assert.ok(Y.move(g, 0, 'S'));
  assert.equal(g.pieces[1][0].at, 'S');
  assert.deepEqual(plain(g.ev.caught), [[1, 0]]);
  assert.equal(g.turn, 0, 'still my turn');
  assert.equal(g.phase, 'throw', 'bonus throw');
  Y.throwSticks(g, sticks(...T.do2));
  assert.equal(g.phase, 'move');
});

test('landing on my own piece stacks them; they move and get caught together', () => {
  const g = game();
  g.pieces[0][0].at = 'o2';
  Y.throwSticks(g, sticks(...T.gae));
  Y.move(g, 0, 'S');
  assert.deepEqual(plain(g.pieces[0].map(p => p.at)), ['o2', 'o2']);
  // B throws and catches both
  g.pieces[1][0].at = 'o1';
  Y.throwSticks(g, sticks(...T.do2));
  Y.move(g, 0, 'o1');
  assert.deepEqual(plain(g.pieces[0].map(p => p.at)), ['S', 'S']);
  assert.equal(g.ev.caught.length, 2);
});

test('back-do with nothing on the board is skipped: the turn passes', () => {
  const g = game();
  Y.throwSticks(g, sticks(...T.backdo));
  assert.equal(g.turn, 1);
  assert.equal(g.phase, 'throw');
  assert.equal(g.ev.stuck, true);
});

test('home pieces never come back, and bringing all pieces home wins', () => {
  const g = game();
  g.pieces[0][0].at = 'H';
  g.pieces[0][1].at = 'o18';
  g.pieces[1][0].at = 'o2';
  Y.throwSticks(g, sticks(...T.gae));
  const opts = Y.options(g);
  assert.ok(!opts.some(o => o.from === 'H'), 'home pieces cannot move');
  Y.move(g, 0, 'o18');
  assert.equal(g.phase, 'over');
  assert.equal(g.winner, 0);
  assert.equal(Y.throwSticks(g), null);
});

test('whole computer games (2-4 players, all styles) always finish with one winner', () => {
  const styles = ['normal', 'easy', 'wild', 'timid'];
  for (let k = 0; k < 120; k++) {
    const rnd = seeded(900 + k), n = 2 + (k % 3), pieces = 1 + (k % 4);
    const g = Y.newGame({ players: Array.from({ length: n }, (_, i) => ({ name: 'P' + i })), pieces, backdo: k % 5 !== 0 });
    let steps = 0;
    while (g.phase !== 'over') {
      assert.ok(++steps < 5000, `game ${k} never ends`);
      if (g.phase === 'throw') { assert.ok(Y.throwSticks(g, rnd)); continue; }
      const o = Y.cpuPick(g, styles[g.turn]);
      if (!o) { assert.ok(Y.pass(g)); continue; }
      assert.ok(Y.move(g, o.r, o.from), JSON.stringify(o));
      g.pieces.forEach(list => assert.equal(list.length, pieces));
    }
    assert.ok(g.pieces[g.winner].every(p => p.at === 'H'));
    g.pieces.forEach((list, i) => { if (i !== g.winner) assert.ok(list.some(p => p.at !== 'H')); });
  }
});
