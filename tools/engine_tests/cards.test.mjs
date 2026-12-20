// Card Clash rules (js/cards_engine.js): decks, sun, playing cards, Go! fights, every skill,
// the turn limit, same seed = same game (online), and whole computer games.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, seeded, plain } from './load.mjs';

const K = load('js/cards_engine.js', 'VALPCards', 31);
const deck = K.STARTER.slice();
// a game where we set hands and lanes by hand; player 0 to move with 5 sun
function setup({ hand = [], foeLanes = [null, null, null], myLanes = [null, null, null], sun = 5 } = {}) {
  const g = K.newGame([deck, deck], 1);
  g.p[0].hand = hand.slice(); g.p[0].sun = sun;
  const unit = (id, awake) => id && Object.assign(JSON.parse(JSON.stringify(K.BY_ID[id])), { max: K.BY_ID[id].hp, sleepy: !awake });
  g.p[0].lanes = myLanes.map(id => unit(id, true));
  g.p[1].lanes = foeLanes.map(id => unit(id, true));
  return g;
}
const PLAY = (h, l) => 1 + h * 3 + l;

test('decks must be 10 different real cards; the starter deck is fine', () => {
  assert.equal(K.CARDS.length, 23);
  assert.ok(K.validDeck(deck));
  assert.equal(K.validDeck(deck.slice(0, 9)), false);
  assert.equal(K.validDeck([...deck.slice(0, 9), deck[0]]), false, 'no doubles');
  assert.equal(K.validDeck([...deck.slice(0, 9), 'nobody']), false);
  assert.equal(K.STARTER.every(id => K.BY_ID[id].stars === 1), true);
});

test('start: 12 hearts, 3 cards for the first player and 4 for the second, 2 sun', () => {
  const g = K.newGame([deck, deck], 5);
  assert.equal(g.p[0].hearts, 12); assert.equal(g.p[1].hearts, 12);
  assert.equal(g.p[0].hand.length, 3); assert.equal(g.p[1].hand.length, 4);
  assert.equal(g.p[0].sun, 2);
  K.act(g, 0);
  assert.equal(g.turn, 1); assert.equal(g.p[1].sun, 2); assert.equal(g.p[1].hand.length, 5, 'draws 1');
  K.act(g, 0);
  assert.equal(g.p[0].sun, 3, 'sun grows each turn');
  for (let k = 0; k < 10; k++) K.act(g, 0);
  assert.equal(g.p[0].sun, 5, 'sun stops at 5');
});

test('cards cost sun; too expensive or a bad number is refused', () => {
  const g = setup({ hand: ['hohoia', 'guest_boy'], sun: 2 });
  assert.equal(K.act(g, PLAY(0, 0)), null, 'hohoia costs 3');
  assert.ok(K.act(g, PLAY(1, 0)));
  assert.equal(g.p[0].sun, 1);
  assert.equal(K.act(g, PLAY(5, 0)), null);
  assert.deepEqual(plain(K.legal(g)), [0], 'only Go! left (hohoia costs more than the 1 sun left)');
});

test('new cards are sleepy and do not hit this turn, except quick ones', () => {
  const g = setup({ hand: ['guest_boy', 'blue_rabbit'] });
  K.act(g, PLAY(0, 0));                 // Tobi 2 attack, sleepy
  K.act(g, PLAY(0, 1));                 // Blue Rabbit 3 attack, quick
  K.act(g, 0);
  assert.equal(g.p[1].hearts, 12 - 3);
});

test('Go!: an awake card hits the card in front, or the hearts when the lane is empty', () => {
  const g = setup({ myLanes: ['guest_boy', 'guest_boy', null], foeLanes: ['hdung', null, null] });
  K.act(g, 0);
  assert.equal(g.p[1].hearts, 10, 'lane 1 empty: 2 to the hearts');
  assert.equal(g.p[1].lanes[0].hp, 4 - (2 - 1), 'hdung has a shield: 2 - 1');
});

test('knocked-out cards leave the table', () => {
  const g = setup({ myLanes: ['nezuko523', null, null], foeLanes: ['guest_girl', null, null] });
  K.act(g, 0);
  assert.equal(g.p[1].lanes[0], null);
  assert.equal(g.p[1].hearts, 12, 'extra damage does not spill to the hearts');
});

test('skills: fly, thorns, cheer, splash, heal, gift', () => {
  let g = setup({ myLanes: ['little_ghost', null, null], foeLanes: ['gaebulbul', null, null] });
  K.act(g, 0);
  assert.equal(g.p[1].hearts, 11, 'fly goes over the card');
  assert.equal(g.p[1].lanes[0].hp, 6);

  g = setup({ myLanes: ['guest_boy', null, null], foeLanes: ['gaebulbul', null, null] });
  K.act(g, 0);
  assert.equal(g.p[1].lanes[0].hp, 4); assert.equal(g.p[0].lanes[0].hp, 2, 'thorns hit back 1');

  g = setup({ myLanes: ['guest_boy', 'jummy2', 'guest_boy'] });
  K.act(g, 0);
  assert.equal(g.p[1].hearts, 12 - (3 + 2 + 3), 'cheer gives both neighbours +1');

  g = setup({ myLanes: [null, 'nuugets', null], foeLanes: ['guest_boy', 'gaebulbul', 'hdung'] });
  K.act(g, 0);
  assert.equal(g.p[1].lanes[0].hp, 2, 'splash 1 to the left neighbour');
  assert.equal(g.p[1].lanes[2].hp, 4, 'shield stops the splash');

  g = setup({ hand: ['jummy1'] });
  g.p[0].hearts = 11;
  K.act(g, PLAY(0, 0));
  assert.equal(g.p[0].hearts, 12, 'heal +2 but never above 12');

  g = setup({ hand: ['tamgu'] });
  const left = g.p[0].deck.length;
  K.act(g, PLAY(0, 0));
  assert.equal(g.p[0].hand.length, 1, 'gift draws a card'); assert.equal(g.p[0].deck.length, left - 1);
});

test('playing onto my own card sends the old one home', () => {
  const g = setup({ hand: ['hdung'], myLanes: ['guest_boy', null, null] });
  const ev = K.act(g, PLAY(0, 0));
  assert.equal(g.p[0].lanes[0].id, 'hdung');
  assert.ok(ev.some(e => e.t === 'home' && e.id === 'guest_boy'));
});

test('hearts at 0 ends the game at once; a full hand burns the drawn card', () => {
  const g = setup({ myLanes: ['nezuko523', 'nezuko523', null] });
  g.p[1].hearts = 5;
  K.act(g, 0);
  assert.equal(g.winner, 0);
  assert.equal(K.act(g, 0), null, 'nothing after the end');
  const h = setup();
  h.p[1].hand = Array(7).fill('guest_boy');
  const before = h.p[1].deck.length;
  K.act(h, 0);
  assert.equal(h.p[1].hand.length, 7); assert.equal(h.p[1].deck.length, before - 1);
});

test('after 60 turns the player with more hearts wins (or a draw)', () => {
  const g = K.newGame([deck, deck], 9);
  g.p[0].hearts = 7; g.p[1].hearts = 9;
  while (g.winner < 0) K.act(g, 0);
  assert.equal(g.turnNo, 60); assert.equal(g.winner, 1);
  const d = K.newGame([deck, deck], 9);
  while (d.winner < 0) K.act(d, 0);
  assert.equal(d.winner, 2, 'same hearts = draw');
});

test('same decks + same seed + same actions = the same game on both screens (online)', () => {
  const a = K.newGame([deck, K.CARDS.slice(10, 20).map(c => c.id)], 12345);
  const rnd = seeded(77);
  while (a.winner < 0) { const L = K.legal(a); K.act(a, L[Math.floor(rnd() * L.length)]); }
  const b = K.newGame([deck, K.CARDS.slice(10, 20).map(c => c.id)], 12345);
  for (const x of a.actions) assert.ok(K.act(b, x));
  assert.equal(b.winner, a.winner);
  assert.deepEqual(plain(b.p.map(p => [p.hearts, p.hand, p.deck])), plain(a.p.map(p => [p.hearts, p.hand, p.deck])));
});

test('computer players (all levels) only make legal moves and every game ends', () => {
  const lv = ['easy', 'normal', 'hard'];
  for (let k = 0; k < 24; k++) {
    const rnd = seeded(300 + k);
    const pick = () => K.CARDS.map(c => c.id).sort(() => rnd() - 0.5).slice(0, 10);
    const g = K.newGame([pick(), pick()], 1000 + k);
    const levels = [lv[k % 3], lv[(k + 1) % 3]];
    while (g.winner < 0) {
      const plan = K.plan(g, levels[g.turn], rnd);
      assert.equal(plan[plan.length - 1], 0, 'a plan ends with Go!');
      for (const x of plan) assert.ok(K.act(g, x), `action ${x}`);
    }
    assert.ok([0, 1, 2].includes(g.winner));
    assert.ok(g.turnNo <= 60);
  }
});
