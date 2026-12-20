// VALP Town - Card Clash rules (no drawing here, so the computer player and the balance test can run it too).
//
// Two players, 12 hearts each, 3 lanes each (facing each other). A deck is 10 different VALP resident cards.
// Your turn: you get sun ☀️ (2 on your first turn, then 3, 4, 5 max). Play cards from your hand into your lanes
// (cost = sun). Playing onto your own card sends the old one home. Press "Go!": every awake card of yours hits
// straight ahead: the card facing it, or the other player's hearts when the lane in front is empty.
// A card played this turn is sleepy 💤 and waits until your next turn (unless it is ⚡ Quick).
// Then the other player's turn starts: they draw 1 card (nothing when the deck is empty).
// Hearts at 0 = lose. After 30 turns each, more hearts wins. Player 2 starts with one extra card.
// Balance test (2026-12-20, 400 CPU games, random decks): first player wins 51-53%, about 9 turns each.
//
// Online play sends only the list of actions; both players run these rules with the same seed, so the games match.
// Action numbers: 0 = Go! (end turn), 1 + hand*3 + lane = play hand card into lane (hand 0-6, lane 0-2).
(function (root) {
  const HEARTS = 12, LANES = 3, DECK = 10, HAND_MAX = 7, MAX_TURNS = 60, SUN_MAX = 5;

  // [id, cost, attack, health, skill, stars(rarity 1-3), Korean name, English name]
  const CARDS = [
    ['guest_boy', 1, 2, 3, '', 1, '토비', 'Tobi'],
    ['guest_girl', 1, 2, 2, 'quick', 1, '미아', 'Mia'],
    ['little_ghost', 1, 1, 2, 'fly', 1, '꼬마 유령', 'Little Ghost'],
    ['jummy1', 1, 1, 3, 'heal', 1, '쩜미1', 'jummy1'],
    ['hdung', 1, 1, 4, 'shield', 1, '흐둥', 'hdung'],
    ['sobamisomaru', 2, 2, 4, 'heal', 1, '소바미소마루', 'sobamisomaru'],
    ['tamgu', 2, 2, 3, 'gift', 1, '탐구', 'Tamgu'],
    ['gaebulbul', 2, 1, 6, 'thorns', 1, '개불불', 'Gaebulbul'],
    ['jummy2', 2, 2, 3, 'cheer', 1, '쩜미2', 'jummy2'],
    ['blue_rabbit', 2, 3, 2, 'quick', 1, '푸른토끼', 'Blue Rabbit'],
    ['dont_sleeping', 2, 2, 3, 'quick', 2, '돈슬리핑', 'Dont Sleeping'],
    ['nuugets', 2, 2, 3, 'splash', 2, '너겟', 'nuugets'],
    ['barbie_loli', 2, 2, 3, 'cheer', 2, '바비롤리', 'barbie_loli'],
    ['dunkin', 3, 2, 4, 'gift', 2, '덩킨', 'Dunkin'],
    ['caster', 3, 2, 4, 'splash', 2, '캐스터', 'Caster'],
    ['adxad', 3, 3, 3, 'thorns', 2, 'adxad', 'adxad'],
    ['nezuko523', 3, 4, 3, '', 2, '네즈코', 'Nezuko_523'],
    ['hohoia', 3, 2, 5, 'shield', 2, '호호이아', 'Hohoia'],
    ['imposter_fruckee_finger', 2, 2, 2, 'fly', 3, '손가락 가짜 프럭키', 'Finger Fake Fruckee'],
    ['noctis', 4, 3, 4, 'fly', 3, '녹티스', 'Noctis'],
    ['imposter_fruckee_purple', 3, 3, 3, 'quick', 3, '보라 가짜 프럭키', 'Purple Fake Fruckee'],
    ['imposter_fruckee_trenchcoat', 4, 3, 5, 'shield', 3, '코트 가짜 프럭키', 'Coat Fake Fruckee'],
    ['fruckee', 4, 3, 5, 'cheer', 3, '프럭키', 'Fruckee']
  ].map(([id, cost, atk, hp, skill, stars, ko, en]) => ({ id, cost, atk, hp, skill, stars, ko, en }));
  const BY_ID = {};
  CARDS.forEach(c => { BY_ID[c.id] = c; });
  const SKILLS = ['quick', 'fly', 'heal', 'gift', 'shield', 'thorns', 'cheer', 'splash'];
  const SKILL_ICON = { quick: '⚡', fly: '🪽', heal: '💚', gift: '🎁', shield: '🛡️', thorns: '🌵', cheer: '📣', splash: '💥', '': '' };
  const STARTER = ['guest_boy', 'guest_girl', 'little_ghost', 'jummy1', 'hdung', 'sobamisomaru', 'tamgu', 'gaebulbul', 'jummy2', 'blue_rabbit'];

  // small seeded random (mulberry32)
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function validDeck(d) {
    if (!Array.isArray(d) || d.length !== DECK) return false;
    const s = new Set(d);
    return s.size === DECK && d.every(id => BY_ID[id]);
  }

  // decks[0] moves first. Player 1 starts with one extra card.
  function newGame(decks, seed) {
    const r = rng(seed || 1);
    const g = { seed: seed || 1, r, turn: 0, turnNo: 0, winner: -1, actions: [], p: [] };
    for (let i = 0; i < 2; i++) {
      const deck = decks[i].slice();
      for (let k = deck.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [deck[k], deck[j]] = [deck[j], deck[k]]; }
      g.p.push({ hearts: HEARTS, deck, hand: [], lanes: [null, null, null], sun: 0, turns: 0 });
      for (let k = 0; k < 3 + i; k++) g.p[i].hand.push(g.p[i].deck.shift());
    }
    startTurn(g, true);
    return g;
  }
  function unitOf(id) { const c = BY_ID[id]; return { id, atk: c.atk, hp: c.hp, max: c.hp, skill: c.skill, sleepy: c.skill !== 'quick' }; }

  function draw(g, pl, ev) {
    if (pl.deck.length) {
      const id = pl.deck.shift();
      if (pl.hand.length < HAND_MAX) pl.hand.push(id);
      if (ev) ev.push({ t: 'draw', p: g.p.indexOf(pl) });
    } else if (ev) ev.push({ t: 'empty', p: g.p.indexOf(pl) });
  }
  function startTurn(g, first, ev) {
    const pl = g.p[g.turn];
    pl.turns++;
    pl.sun = Math.min(SUN_MAX, pl.turns + 1);
    if (!first) draw(g, pl, ev);
    checkEnd(g);
  }
  function checkEnd(g) {
    if (g.winner >= 0) return;
    const a = g.p[0].hearts <= 0, b = g.p[1].hearts <= 0;
    if (a && b) g.winner = 2;
    else if (a) g.winner = 1;
    else if (b) g.winner = 0;
    else if (g.turnNo >= MAX_TURNS) g.winner = g.p[0].hearts > g.p[1].hearts ? 0 : g.p[1].hearts > g.p[0].hearts ? 1 : 2;
  }

  // can the player whose turn it is do action a?
  function canDo(g, a) {
    if (g.winner >= 0) return false;
    if (a === 0) return true;
    a -= 1;
    const h = Math.floor(a / 3), l = a % 3, pl = g.p[g.turn];
    if (h < 0 || h >= pl.hand.length || l < 0 || l > 2) return false;
    return BY_ID[pl.hand[h]].cost <= pl.sun;
  }
  function legal(g) {
    const out = [];
    if (g.winner >= 0) return out;
    const pl = g.p[g.turn];
    for (let h = 0; h < pl.hand.length; h++) if (BY_ID[pl.hand[h]].cost <= pl.sun) for (let l = 0; l < 3; l++) out.push(1 + h * 3 + l);
    out.push(0);
    return out;
  }

  // do an action; returns a list of events for the screen (or null if not allowed)
  function act(g, a) {
    if (!canDo(g, a)) return null;
    g.actions.push(a);
    const ev = [], me = g.turn, pl = g.p[me], foe = g.p[1 - me];
    if (a > 0) {
      a -= 1;
      const h = Math.floor(a / 3), l = a % 3, id = pl.hand.splice(h, 1)[0], c = BY_ID[id];
      pl.sun -= c.cost;
      if (pl.lanes[l]) ev.push({ t: 'home', p: me, l, id: pl.lanes[l].id });
      pl.lanes[l] = unitOf(id);
      ev.push({ t: 'play', p: me, l, id });
      if (c.skill === 'heal') { const before = pl.hearts; pl.hearts = Math.min(HEARTS, pl.hearts + 2); ev.push({ t: 'heal', p: me, n: pl.hearts - before }); }
      if (c.skill === 'gift') draw(g, pl, ev);
      return ev;
    }
    // Go!: lanes left to right
    for (let l = 0; l < 3; l++) {
      const u = pl.lanes[l];
      if (!u || u.sleepy || u.hp <= 0) continue;
      let atk = u.atk;
      for (const n of [l - 1, l + 1]) if (pl.lanes[n] && pl.lanes[n].skill === 'cheer' && pl.lanes[n].hp > 0) atk += 1;
      if (atk <= 0) continue;
      const t = foe.lanes[l];
      if (u.skill === 'fly' || !t) {
        foe.hearts -= atk;
        ev.push({ t: 'hit', p: me, l, to: 'hearts', dmg: atk, left: foe.hearts });
      } else {
        const dmg = Math.max(0, atk - (t.skill === 'shield' ? 1 : 0));
        t.hp -= dmg;
        ev.push({ t: 'hit', p: me, l, to: 'card', dmg, left: t.hp });
        if (t.skill === 'thorns') { u.hp -= 1; ev.push({ t: 'thorns', p: me, l, left: u.hp }); }
      }
      if (u.skill === 'splash') for (const n of [l - 1, l + 1]) {
        const s = foe.lanes[n];
        if (!s) continue;
        const d = Math.max(0, 1 - (s.skill === 'shield' ? 1 : 0));
        s.hp -= d;
        ev.push({ t: 'splash', p: me, l: n, dmg: d, left: s.hp });
      }
      // knocked-out cards leave
      for (const side of [0, 1]) for (let k = 0; k < 3; k++) {
        const x = g.p[side].lanes[k];
        if (x && x.hp <= 0) { g.p[side].lanes[k] = null; ev.push({ t: 'ko', p: side, l: k, id: x.id }); }
      }
      if (foe.hearts <= 0) break;
    }
    pl.lanes.forEach(u => { if (u) u.sleepy = false; });
    g.turnNo++;
    checkEnd(g);
    if (g.winner < 0) {
      g.turn = 1 - me;
      startTurn(g, false, ev);
      ev.push({ t: 'turn', p: g.turn });
    }
    return ev;
  }

  function clone(g) {
    return {
      seed: g.seed, r: () => 0.5, turn: g.turn, turnNo: g.turnNo, winner: g.winner, actions: [],
      p: g.p.map(pl => ({ hearts: pl.hearts, deck: pl.deck.slice(), hand: pl.hand.slice(), lanes: pl.lanes.map(u => u && Object.assign({}, u)), sun: pl.sun, turns: pl.turns }))
    };
  }

  // ---------- computer player ----------
  // score of the board for player me (bigger = better for me)
  function unitValue(u) { return u ? u.atk * 1.2 + u.hp * 0.7 + (u.skill ? 0.8 : 0) : 0; }
  function evaluate(g, me) {
    if (g.winner === me) return 1e6;
    if (g.winner === 1 - me) return -1e6;
    const a = g.p[me], b = g.p[1 - me];
    let s = (a.hearts - b.hearts) * 3;
    if (b.hearts <= 4) s -= b.hearts * 2;                  // close to winning: push
    if (a.hearts <= 4) s += a.hearts * 2;
    for (let l = 0; l < 3; l++) { s += unitValue(a.lanes[l]); s -= unitValue(b.lanes[l]); }
    s += a.hand.length * 0.6 - b.hand.length * 0.6;
    return s;
  }
  // how many hearts the other player's board can hit me for next turn (rough)
  function threat(g, me) {
    const a = g.p[me], b = g.p[1 - me];
    let t = 0;
    for (let l = 0; l < 3; l++) { const u = b.lanes[l]; if (u && u.atk > 0 && (u.skill === 'fly' || !a.lanes[l])) t += u.atk; }
    return t;
  }
  // every set of plays this turn (each card at most once), then Go!; pick the best end board
  function plan(g, level, rand) {
    const me = g.turn;
    rand = rand || Math.random;
    let best = null, bestS = -Infinity, tries = 0;
    function search(st, seq) {
      if (++tries > 4000) return;
      const end = clone(st);
      act(end, 0);
      let s = evaluate(end, me);
      if (level !== 'easy' && end.winner < 0) s -= threat(end, me) * (level === 'hard' ? 2.2 : 1.2);
      if (level === 'easy') s += rand() * 24;
      else if (level === 'normal') s += rand() * 1.5;
      if (s > bestS) { bestS = s; best = seq; }
      const pl = st.p[me], seen = new Set();
      for (let h = 0; h < pl.hand.length; h++) {
        const c = BY_ID[pl.hand[h]];
        if (c.cost > pl.sun) continue;
        for (let l = 0; l < 3; l++) {
          const key = pl.hand[h] + l;
          if (seen.has(key)) continue; seen.add(key);
          const u = pl.lanes[l];
          if (u && unitValue(u) >= unitValue(unitOf(c.id)) && !(u.hp <= 1)) continue;   // never swap for worse
          const nx = clone(st);
          act(nx, 1 + h * 3 + l);
          search(nx, seq.concat(1 + h * 3 + l));
        }
      }
    }
    search(clone(g), []);
    return (best || []).concat(0);
  }

  const api = { HEARTS, LANES, DECK, CARDS, BY_ID, SKILLS, SKILL_ICON, STARTER, rng, validDeck, newGame, act, canDo, legal, plan, clone, evaluate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.VALPCards = api;
})(typeof window !== 'undefined' ? window : globalThis);
