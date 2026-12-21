// VALP Hold'em rules (js/poker_engine.js): hand ranking, blinds and turn order, side pots, chip safety.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, seeded, plain } from './load.mjs';

const PK = load('js/poker_engine.js', 'VALPPoker', 7);
// 'As' 'Td' '2c' -> card number (rank * 4 + suit, suits ♠ ♥ ♦ ♣ = s h d c)
const C = s => '23456789TJQKA'.indexOf(s[0]) * 4 + 'shdc'.indexOf(s[1]);
const H = str => str.split(' ').map(C);
const ev = str => PK.eval7(H(str));
const cat = str => PK.CATS[ev(str).cat];

test('every hand category is named right', () => {
  assert.equal(cat('As Kd 9h 7c 4s 3d 2h'), 'high');
  assert.equal(cat('As Ad 9h 7c 4s 3d 2h'), 'pair');
  assert.equal(cat('As Ad 9h 9c 4s 3d 2h'), 'twoPair');
  assert.equal(cat('As Ad Ah 9c 4s 3d 2h'), 'trips');
  assert.equal(cat('9s Td Jh Qc Ks 3d 2h'), 'straight');
  assert.equal(cat('As 2d 3h 4c 5s 9d Jh'), 'straight', 'A-2-3-4-5 wheel');
  assert.equal(cat('As Ks 9s 7s 4s 3d 2h'), 'flush');
  assert.equal(cat('As Ad Ah 9c 9s 3d 2h'), 'full');
  assert.equal(cat('As Ad Ah 9c 9s 9d 2h'), 'full', 'two sets of three = full house');
  assert.equal(cat('As Ad Ah Ac 9s 3d 2h'), 'quads');
  assert.equal(cat('5h 6h 7h 8h 9h Ad As'), 'straightFlush');
  assert.equal(cat('Ah 2h 3h 4h 5h Kd Ks'), 'straightFlush', 'steel wheel');
});

test('higher categories always beat lower ones', () => {
  const order = ['As Kd 9h 7c 4s 3d 2h', 'As Ad 9h 7c 4s 3d 2h', 'As Ad 9h 9c 4s 3d 2h', 'As Ad Ah 9c 4s 3d 2h',
    'As 2d 3h 4c 5s 9d Jh', 'As Ks 9s 7s 4s 3d 2h', 'As Ad Ah 9c 9s 3d 2h', 'As Ad Ah Ac 9s 3d 2h', '5h 6h 7h 8h 9h Ad As'];
  for (let i = 1; i < order.length; i++) assert.ok(ev(order[i]).score > ev(order[i - 1]).score, order[i]);
});

test('ties are broken by the right cards', () => {
  assert.ok(ev('2s 3d 4h 5c 6s Kd Jh').score > ev('As 2d 3h 4c 5s Kd Jh').score, '6-high straight beats the wheel');
  assert.ok(ev('Ts Jd Qh Kc As 2d 3h').score > ev('9s Td Jh Qc Ks 2d 3h').score);
  assert.ok(ev('As Ad Kh 7c 4s 3d 2h').score > ev('As Ad Qh 7c 4s 3d 2h').score, 'pair kicker');
  assert.ok(ev('Ks Kd Qh Qc 2s 2d 9h').score > ev('Ks Kd Qh Qc 3s 2d 8h').score, 'two pair: best two pairs, then kicker 9');
  assert.equal(ev('Ks Kd Kh 2c 2s Qd Qh').score, ev('Ks Kd Kh Jc 3s Qd Qh').score, 'only the best full house counts');
  assert.ok(ev('As Ks 9s 7s 5s 3s 2h').score > ev('As Ks 9s 7s 4s 3s 2h').score, 'flush uses its 5 best cards');
  assert.ok(ev('Ac Ad Ah As Ks 3d 2h').score > ev('Ac Ad Ah As Qs Jd Th').score, 'quads kicker');
  assert.equal(ev('2c 3d Ah Kh Qh Jh Th').score, ev('4c 5d Ah Kh Qh Jh Th').score, 'board plays: split');
});

// a table where we choose the cards: hole cards per seat, then the 5 board cards
function rig(t, holes, board) {
  t.seats.forEach((s, i) => { if (holes[i]) s.cards = H(holes[i]); });
  t.deck = H(board).reverse();          // the engine deals the board with deck.pop()
}
const chipsSum = t => t.seats.reduce((n, s) => n + s.chips, 0);
const players = n => Array.from({ length: n }, (_, i) => ({ name: 'P' + i }));

test('heads-up: the button pays the small blind and acts first before the flop, last after it', () => {
  const t = PK.newTable(players(2), { chips: 1000 });
  PK.startHand(t);
  assert.equal(t.button, 0);
  assert.equal(t.sbI, 0); assert.equal(t.bbI, 1);
  assert.equal(t.seats[0].bet, 10); assert.equal(t.seats[1].bet, 20);
  assert.equal(t.toAct, 0, 'button acts first preflop');
  assert.ok(PK.act(t, 0, { a: 'call' }));
  assert.equal(t.toAct, 1, 'big blind gets its option');
  assert.equal(PK.legal(t, 1).check, true);
  assert.ok(PK.act(t, 1, { a: 'check' }));
  assert.equal(t.street, 'flop'); assert.equal(t.board.length, 3);
  assert.equal(t.toAct, 1, 'big blind acts first after the flop');
});

test('three players: blinds left of the button, first to act left of the big blind, option for the big blind', () => {
  const t = PK.newTable(players(3), { chips: 1000 });
  PK.startHand(t);
  assert.deepEqual([t.button, t.sbI, t.bbI, t.toAct], [0, 1, 2, 0]);
  PK.act(t, 0, { a: 'call' }); PK.act(t, 1, { a: 'call' });
  assert.equal(t.street, 'pre'); assert.equal(t.toAct, 2);
  PK.act(t, 2, { a: 'raise', to: 60 });
  assert.equal(t.toAct, 0, 'a raise reopens the betting');
  PK.act(t, 0, { a: 'call' }); PK.act(t, 1, { a: 'call' });
  assert.equal(t.street, 'flop'); assert.equal(PK.pot(t), 180);
  assert.equal(t.toAct, 1, 'first player left of the button acts first after the flop');
});

test('the button moves and the blinds go up every 6 hands (20 -> 30)', () => {
  const t = PK.newTable(players(3), { chips: 1000 });
  const seen = [];
  for (let h = 1; h <= 7; h++) {
    PK.startHand(t);
    seen.push(t.button);
    if (h <= 6) assert.equal(t.bb, 20); else assert.equal(t.bb, 30);
    // everybody folds to the big blind
    while (t.street !== 'done') PK.act(t, t.toAct, { a: 'fold' });
  }
  assert.deepEqual(seen, [0, 1, 2, 0, 1, 2, 0]);
});

test('fold when you could check is turned into a check; wrong seat or junk is refused', () => {
  const t = PK.newTable(players(2), { chips: 1000 });
  PK.startHand(t);
  assert.equal(PK.act(t, 1, { a: 'check' }), false, 'not your turn');
  assert.equal(PK.act(t, 0, { a: 'check' }), false, 'cannot check facing the big blind');
  assert.equal(PK.act(t, 0, { a: 'dance' }), false);
  assert.equal(PK.act(t, 0, { a: 'raise', to: 'lots' }), false);
  PK.act(t, 0, { a: 'call' });
  PK.act(t, 1, { a: 'fold' });
  assert.equal(t.seats[1].folded, false, 'free check instead of a fold');
  assert.equal(t.street, 'flop');
});

test('raises are clamped between the minimum raise and all-in', () => {
  const t = PK.newTable(players(2), { chips: 1000 });
  PK.startHand(t);
  PK.act(t, 0, { a: 'raise', to: 25 });
  assert.equal(t.seats[0].bet, 40, 'minimum raise is one big blind more');
  PK.act(t, 1, { a: 'raise', to: 999999 });
  assert.equal(t.seats[1].bet, 1000); assert.equal(t.seats[1].allin, true);
  assert.equal(PK.legal(t, 0).canRaise, false, 'nobody left to raise against');
});

test('everybody folds: the last player wins the blinds without a showdown', () => {
  const t = PK.newTable(players(3), { chips: 1000 });
  PK.startHand(t);
  PK.act(t, 0, { a: 'fold' }); PK.act(t, 1, { a: 'fold' });
  assert.equal(t.street, 'done');
  assert.equal(t.result.showdown, false);
  assert.deepEqual(t.seats.map(s => s.chips), [1000, 990, 1010]);
});

test('side pots: a short all-in can only win what it covered', () => {
  const t = PK.newTable(players(3), { chips: 1000 });
  t.seats[0].chips = 100;           // button, short
  PK.startHand(t);
  rig(t, ['As Ah', 'Ks Kh', 'Qs Qh'], '2c 7d 9s Jc 3h');
  PK.act(t, 0, { a: 'raise', to: 100 });       // all-in for 100
  PK.act(t, 1, { a: 'raise', to: 300 });
  PK.act(t, 2, { a: 'call' });
  // flop onwards: seats 1 and 2 check it down
  while (t.street !== 'done') PK.act(t, t.toAct, { a: 'check' });
  assert.equal(t.result.showdown, true);
  // main pot 3 x 100 to the aces, side pot 2 x 200 to the kings
  assert.deepEqual(plain(t.seats.map(s => s.chips)), [300, 700 + 400, 700]);
  assert.equal(chipsSum(t), 2100);
  assert.deepEqual(plain(t.result.pots.map(p => [p.n, p.w.join()])), [[300, '0'], [400, '1']]);
});

test('busted players are out, and the game ends with one winner', () => {
  const t = PK.newTable(players(2), { chips: 1000 });
  t.seats[1].chips = 20;
  PK.startHand(t);
  rig(t, ['As Ah', '7s 2h'], '2c 8d 9s Jc 3h');
  PK.act(t, 0, { a: 'call' });
  while (t.street !== 'done') PK.act(t, t.toAct, { a: 'check' });
  assert.equal(t.seats[1].out, true); assert.equal(t.seats[1].place, 2);
  assert.equal(t.over, true); assert.equal(t.seats[0].place, 1);
  assert.equal(PK.startHand(t), false);
});

test('split pot: equal hands share, the odd chip goes to the first winner left of the button', () => {
  const t = PK.newTable(players(3), { chips: 1000, sb: 5, bb: 20 });
  PK.startHand(t);   // button 0, small blind 1, big blind 2
  rig(t, ['2c 3d', '4c 5d', '6c 7d'], 'Ah Kh Qh Jh Th');   // the board is a royal flush: everybody ties
  PK.act(t, 0, { a: 'call' });
  PK.act(t, 1, { a: 'fold' });                 // 5 dead chips: pot 45 for two winners
  PK.act(t, 2, { a: 'check' });
  while (t.street !== 'done') PK.act(t, t.toAct, { a: 'check' });
  // the big blind (seat 2) sits before the button in the order after the button, so it gets 23, the button 22
  assert.deepEqual(plain(t.seats.map(s => s.chips)), [1002, 995, 1003]);
  assert.equal(chipsSum(t), 3000);
});

test('random games: chips are never created or lost, nobody goes below zero, every game ends', () => {
  for (let game = 0; game < 60; game++) {
    const rnd = seeded(1000 + game);
    const n = 2 + (game % 5);
    const t = PK.newTable(players(n), { chips: 200 + Math.floor(rnd() * 400) });
    const start = chipsSum(t);
    let guard = 0;
    while (PK.startHand(t)) {
      while (t.street !== 'done') {
        const i = t.toAct, L = PK.legal(t, i);
        assert.ok(L, `seat ${i} should be able to act`);
        const r = rnd();
        const m = r < 0.15 ? { a: 'fold' } : r < 0.55 ? { a: L.check ? 'check' : 'call' }
          : { a: 'raise', to: L.minTo + Math.floor(rnd() * (L.maxTo - L.minTo + 1) * (rnd() < 0.2 ? 1 : 0.3)) };
        assert.ok(PK.act(t, i, m));
        for (const s of t.seats) assert.ok(s.chips >= 0);
        assert.ok(++guard < 200000, 'game never ends');
      }
      assert.equal(chipsSum(t), start, `game ${game} hand ${t.hand}: chips changed`);
    }
    assert.equal(t.over, true);
    const places = t.seats.map(s => s.place).sort((a, b) => a - b);
    assert.deepEqual(places, Array.from({ length: n }, (_, i) => i + 1), `game ${game}: places`);
  }
});

test('computer players only make legal moves', () => {
  const t = PK.newTable([{ name: 'a', cpu: 'timid' }, { name: 'b', cpu: 'normal' }, { name: 'c', cpu: 'wild' }], { chips: 300 });
  let hands = 0;
  while (hands++ < 15 && PK.startHand(t)) {
    while (t.street !== 'done') {
      const m = PK.cpuMove(t, t.toAct);
      assert.ok(m && PK.act(t, t.toAct, m), JSON.stringify(m));
    }
    assert.equal(chipsSum(t), 900);
  }
});

test('new tables start with 3000 chips; blinds climb the gentle ladder, then double', () => {
  const t = PK.newTable(players(2));
  assert.equal(t.seats[0].chips, 3000);
  const bbs = [];
  for (let h = 1; h <= 6 * 15; h++) {
    t.seats.forEach(s => { s.chips = 1e9; });           // nobody busts: just watch the blinds
    PK.startHand(t);
    if ((h - 1) % 6 === 0) bbs.push([t.sb, t.bb]);
    while (t.street !== 'done') PK.act(t, t.toAct, { a: 'fold' });
  }
  assert.deepEqual(plain(bbs), [[10, 20], [15, 30], [25, 50], [40, 80], [50, 100], [75, 150], [100, 200], [150, 300], [200, 400],
    [300, 600], [500, 1000], [750, 1500], [1000, 2000], [2000, 4000], [4000, 8000]]);
  const old = PK.newTable(players(2), { ladder: false });
  for (let h = 1; h <= 7; h++) { PK.startHand(old); while (old.street !== 'done') PK.act(old, old.toAct, { a: 'fold' }); }
  assert.equal(old.bb, 40, 'ladder: false keeps the old doubling');
});

test('computer players stop re-raising after two raises unless they are almost sure to win', () => {
  let raised = 0, tries = 0;
  for (let g = 0; g < 40; g++) {
    const t = PK.newTable([{ name: 'a', cpu: 'wild' }, { name: 'b', cpu: 'wild' }, { name: 'c', cpu: 'wild' }]);
    PK.startHand(t);
    while (t.street === 'pre' && t.raises < 2) { const m = PK.cpuMove(t, t.toAct); PK.act(t, t.toAct, m.a === 'fold' ? { a: 'raise', to: t.curBet * 2 } : (m.a === 'call' ? { a: 'raise', to: t.curBet * 2 } : m)); }
    if (t.street !== 'pre') continue;
    tries++;
    const m = PK.cpuMove(t, t.toAct);
    if (m.a === 'raise') { raised++; assert.ok(PK.equity(t.seats[t.toAct].cards, t.board, 2) > 0.5, 'only very strong hands re-raise'); }
  }
  assert.ok(tries > 20 && raised < tries / 3, raised + ' of ' + tries);
});

test('a player only sees their own cards until the showdown', () => {
  const t = PK.newTable(players(3), { chips: 1000 });
  PK.startHand(t);
  const v = PK.view(t, 1);
  assert.deepEqual(plain(v.seats[0].cards), [-1, -1]);
  assert.equal(v.seats[1].cards.length, 2); assert.ok(v.seats[1].cards[0] >= 0);
  assert.equal(PK.view(t, -1).legal, null);
});
