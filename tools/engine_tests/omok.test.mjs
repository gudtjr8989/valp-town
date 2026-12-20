// Omok rules (js/omok_ai.js): free style, 5 or more in a row wins, move list rebuild, undo, computer player.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, seeded, plain } from './load.mjs';

const O = load('js/omok_ai.js', 'VALPOmok', 11);
const N = 15;
// black plays the given cells, white answers far away with gaps (x = 0, 2, 4 ... on one row)
function blackLine(cells, whiteRow = 0) {
  const moves = [];
  cells.forEach((c, k) => { moves.push(c); if (k < cells.length - 1) moves.push([k * 2, whiteRow]); });
  return O.fromMoves(moves);
}

test('black moves first, turns swap, a taken or off-board spot is refused', () => {
  const g = O.newGame();
  assert.equal(g.turn, 1);
  assert.ok(O.play(g, 7, 7)); assert.equal(g.turn, 2);
  assert.equal(O.play(g, 7, 7), false, 'taken');
  assert.equal(O.play(g, 15, 0), false, 'off the board');
  assert.equal(O.play(g, -1, 3), false);
  assert.equal(O.play(g, 1.5, 3), false, 'not a whole number');
  assert.equal(g.turn, 2);
});

test('five in a row wins in all four directions', () => {
  const lines = {
    across: [[3, 7], [4, 7], [5, 7], [6, 7], [7, 7]],
    down: [[7, 3], [7, 4], [7, 5], [7, 6], [7, 7]],
    diag: [[3, 3], [4, 4], [5, 5], [6, 6], [7, 7]],
    anti: [[3, 11], [4, 10], [5, 9], [6, 8], [7, 7]]
  };
  for (const [name, cells] of Object.entries(lines)) {
    const g = blackLine(cells);
    assert.equal(g.win, 1, name);
    assert.equal(g.line.length, 5, name);
  }
});

test('four is not a win; six or more is (free style); the edge of the board counts', () => {
  assert.equal(blackLine([[3, 7], [4, 7], [5, 7], [6, 7]]).win, 0);
  const six = blackLine([[3, 7], [4, 7], [5, 7], [7, 7], [8, 7], [6, 7]]);
  assert.equal(six.win, 1); assert.equal(six.line.length, 6);
  assert.equal(blackLine([[10, 14], [11, 14], [12, 14], [13, 14], [14, 14]]).win, 1, 'bottom right edge');
  // a line that wraps around the edge is NOT five
  assert.equal(blackLine([[12, 5], [13, 5], [14, 5], [0, 6], [1, 6]], 10).win, 0);
});

test('white can win too, and no move is allowed after a win', () => {
  const g = O.fromMoves([[0, 0], [0, 5], [1, 0], [1, 5], [2, 0], [2, 5], [9, 9], [3, 5], [9, 12], [4, 5]]);
  assert.equal(g.win, 2);
  assert.equal(O.play(g, 7, 7), false);
});

test('rebuild from the move list matches, stops at a bad move, and undo takes moves back', () => {
  const rnd = seeded(4), g = O.newGame();
  for (let k = 0; k < 40 && !g.win; k++) { const m = O.cpuMove(g, 'easy', rnd); assert.ok(O.play(g, m.x, m.y)); }
  const r = O.fromMoves(plain(g.moves));
  assert.deepEqual(plain(r.board), plain(g.board));
  assert.equal(O.fromMoves([[7, 7], [7, 7], [8, 8]]).moves.length, 1, 'stops at the repeated spot');
  const u = O.undo(g, 2);
  assert.equal(u.moves.length, g.moves.length - 2);
  assert.equal(u.turn, g.turn);
  assert.equal(O.undo(O.newGame(), 2).moves.length, 0);
});

test('the computer opens in the middle, takes its five, and blocks a four', () => {
  assert.deepEqual(plain(O.cpuMove(O.newGame(), 'normal')), { x: 7, y: 7 });
  for (const lv of ['easy', 'normal', 'hard']) {
    // black (to move) has four in a row on row 7 with both ends open: it must finish it
    const g = O.fromMoves([[3, 7], [3, 9], [4, 7], [4, 9], [5, 7], [5, 9], [6, 7], [12, 12]]);
    const m = O.cpuMove(g, lv, seeded(1));
    assert.ok((m.x === 2 || m.x === 7) && m.y === 7, `${lv} finishes the five`);
  }
  for (const lv of ['normal', 'hard']) {
    // white to move; black has a four blocked on one end: white must take the other end
    const g = O.fromMoves([[3, 7], [2, 7], [4, 7], [0, 0], [5, 7], [0, 2], [6, 7]]);
    for (let s = 0; s < 3; s++) {
      const m = O.cpuMove(g, lv, seeded(s));
      assert.deepEqual([m.x, m.y], [7, 7], `${lv} blocks`);
    }
  }
});

test('danger rings point at the other player\'s winning spots', () => {
  const g = O.fromMoves([[3, 7], [2, 7], [4, 7], [0, 0], [5, 7], [0, 2], [6, 7]]);
  const d = O.dangers(g.board, 2);
  assert.ok(d.some(p => p.x === 7 && p.y === 7 && p.k === 'five'));
});

test('computer games only use empty spots and always end; Normal beats Easy most of the time', () => {
  let normalWins = 0;
  for (let k = 0; k < 6; k++) {
    const g = O.newGame(), rnd = seeded(200 + k);
    const lv = k % 2 ? { 1: 'easy', 2: 'normal' } : { 1: 'normal', 2: 'easy' };
    while (!g.win && !g.draw) {
      const m = O.cpuMove(g, lv[g.turn], rnd);
      assert.equal(g.board[m.y * N + m.x], 0);
      assert.ok(O.play(g, m.x, m.y));
    }
    if (lv[g.win] === 'normal') normalWins++;
  }
  assert.ok(normalWins >= 4, `normal won ${normalWins} of 6`);
});
