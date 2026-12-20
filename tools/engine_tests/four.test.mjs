// Frog Four rules (js/four_engine.js): dropping, 4 in a row every way, draws, replay, computer player.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, seeded, plain } from './load.mjs';

const F = load('js/four_engine.js', 'VALPFour', 3);
const play = cols => F.replay(cols);

test('frogs fall to the lowest free row and players take turns', () => {
  const g = F.newGame();
  assert.equal(F.drop(g, 3), 0); assert.equal(g.turn, 2);
  assert.equal(F.drop(g, 3), 1); assert.equal(g.turn, 1);
  assert.equal(F.drop(g, 9), -1, 'no column 9');
  assert.equal(F.drop(g, -1), -1);
});

test('a full column takes no more frogs', () => {
  const g = play([0, 0, 0, 0, 0, 0]);
  assert.equal(g.winner, 0);
  assert.equal(F.canDrop(g, 0), false);
  assert.equal(F.drop(g, 0), -1);
  assert.equal(g.moves.length, 6);
});

test('4 in a row wins: across, up, both diagonals', () => {
  const across = play([0, 0, 1, 1, 2, 2, 3]);
  assert.equal(across.winner, 1);
  assert.deepEqual(plain(across.line), [[0, 0], [1, 0], [2, 0], [3, 0]]);
  assert.equal(play([0, 1, 0, 1, 0, 1, 0]).winner, 1, 'up');
  // rising diagonal for player 1: (0,0) (1,1) (2,2) (3,3)
  const up = play([0, 1, 1, 2, 2, 3, 2, 3, 3, 6, 3]);
  assert.equal(up.winner, 1);
  // falling diagonal for player 2: (3,0) (2,1) (1,2) (0,3)
  const down = play([3, 2, 2, 1, 1, 0, 1, 0, 0, 6, 0]);
  assert.equal(down.winner, 1);
  assert.equal(play([6, 0, 6, 1, 5, 2, 6, 3]).winner, 2, 'player 2 can win too');
});

test('three in a row is not a win, and nothing moves after a win', () => {
  const g = play([0, 0, 1, 1, 2]);
  assert.equal(g.winner, 0);
  F.drop(g, 6); F.drop(g, 3);
  assert.equal(g.winner, 1);
  assert.equal(F.canDrop(g, 5), false);
  assert.equal(F.drop(g, 5), -1);
});

test('5 in a row (frog dropped into the gap) wins and the line is 4 cells holding the new frog', () => {
  const g = play([0, 0, 1, 1, 3, 3, 4, 4, 2]);
  assert.equal(g.winner, 1);
  assert.equal(g.line.length, 4);
  assert.ok(g.line.some(([c, r]) => c === 2 && r === 0));
});

test('a full board without 4 in a row is a draw', () => {
  // a real drawn game (found by random play, seed 57)
  const order = [5,1,0,4,3,4,1,3,3,3,3,4,2,1,5,5,2,1,4,6,6,5,3,0,2,5,1,4,1,0,4,6,0,0,5,2,0,6,2,2,6,6];
  const g = play(order);
  assert.equal(g.moves.length, 42, 'all 42 frogs placed');
  assert.equal(g.winner, 3);
});

test('replay of the move list rebuilds the same game (online sync) and stops at a bad move', () => {
  const rnd = seeded(5);
  const g = F.newGame();
  while (!g.winner) { const open = [0, 1, 2, 3, 4, 5, 6].filter(c => F.canDrop(g, c)); F.drop(g, open[Math.floor(rnd() * open.length)]); }
  const r = play(g.moves);
  assert.deepEqual(plain(r.cells), plain(g.cells));
  assert.equal(r.winner, g.winner);
  assert.equal(play([0, 0, 0, 0, 0, 0, 0, 1]).moves.length, 6, 'stops at the 7th frog in a full column');
});

test('the computer takes a win and blocks the other player at every level', () => {
  for (const lv of ['easy', 'normal', 'hard']) {
    assert.equal(F.cpuMove(play([0, 6, 1, 6, 2, 5]), lv, seeded(1)), 3, `${lv} wins`);
  }
  for (const lv of ['normal', 'hard']) {
    for (let s = 0; s < 5; s++) assert.equal(F.cpuMove(play([0, 6, 1, 6, 2]), lv, seeded(s)), 3, `${lv} blocks`);
  }
});

test('the computer always picks a legal column, and Hard beats Easy', () => {
  let hardWins = 0;
  for (let k = 0; k < 6; k++) {
    const g = F.newGame(), rnd = seeded(50 + k);
    const lv = k % 2 ? { 1: 'easy', 2: 'hard' } : { 1: 'hard', 2: 'easy' };
    while (!g.winner) {
      const c = F.cpuMove(g, lv[g.turn], rnd);
      assert.ok(F.canDrop(g, c), `column ${c}`);
      F.drop(g, c);
    }
    if (g.winner !== 3 && lv[g.winner] === 'hard') hardWins++;
  }
  assert.ok(hardWins >= 5, `hard won ${hardWins} of 6`);
});
