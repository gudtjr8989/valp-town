// VALP Town - VALP Hold'em: the rules of the card game (no drawing, no network).
// Texas Hold'em with play chips only (never gold). A "tournament": everyone starts with the same chips,
// the blinds go up every few hands (gently, then doubling), the last player with chips wins.
//
//   const t = VALPPoker.newTable([{ name, cpu: null | 'timid' | 'normal' | 'wild', ... }], { chips: 3000 })
//   VALPPoker.startHand(t)               deal a new hand (returns false when the game is over)
//   VALPPoker.legal(t, i)                what seat i may do now: { fold, check, call, minTo, maxTo } or null
//   VALPPoker.act(t, i, { a: 'fold' | 'check' | 'call' | 'raise', to })   true if it was allowed
//   VALPPoker.view(t, i)                 what seat i may see (other players' cards hidden)
//   VALPPoker.cpuMove(t, i)              what a computer player does
//   VALPPoker.eval7(cards)               { score, cat } (higher score wins; cat 0 = high card ... 8 = straight flush)
//
// Cards are numbers 0-51: rank = c >> 2 (0 = "2" ... 12 = "A"), suit = c & 3 (♠ ♥ ♦ ♣).
(function (root) {
  const RANKS = '23456789TJQKA', SUITS = ['♠', '♥', '♦', '♣'];
  const CATS = ['high', 'pair', 'twoPair', 'trips', 'straight', 'flush', 'full', 'quads', 'straightFlush'];
  const rankOf = c => c >> 2, suitOf = c => c & 3;
  const cardText = c => (rankOf(c) === 8 ? '10' : RANKS[rankOf(c)]) + SUITS[suitOf(c)];

  // ---------- hand strength ----------
  // score = category * 13^5 + the five deciding ranks (most important first), so a bigger number always wins.
  const B = 13;
  function pack(cat, ks) { let s = cat; for (let k = 0; k < 5; k++) s = s * B + (ks[k] || 0); return s; }
  function topStraight(mask) {            // the highest straight in a rank bit mask (bit 12 = ace), or -1
    const full = (mask << 1) | ((mask >> 12) & 1);         // bit r+1 = rank r, bit 0 = the ace playing low (A-2-3-4-5)
    for (let hi = 13; hi >= 4; hi--) if (((full >> (hi - 4)) & 31) === 31) return hi - 1;
    return -1;
  }
  function eval7(cards) {
    const cnt = new Array(13).fill(0), suitCnt = [0, 0, 0, 0], suitMask = [0, 0, 0, 0];
    let mask = 0;
    for (const c of cards) { const r = rankOf(c), s = suitOf(c); cnt[r]++; suitCnt[s]++; suitMask[s] |= 1 << r; mask |= 1 << r; }
    const fs = suitCnt.findIndex(n => n >= 5);
    if (fs >= 0) {
      const sf = topStraight(suitMask[fs]);
      if (sf >= 0) return { score: pack(8, [sf]), cat: 8 };
    }
    const quads = [], trips = [], pairs = [], singles = [];
    for (let r = 12; r >= 0; r--) {
      if (cnt[r] === 4) quads.push(r); else if (cnt[r] === 3) trips.push(r);
      else if (cnt[r] === 2) pairs.push(r); else if (cnt[r] === 1) singles.push(r);
    }
    const highest = (skip, n) => { const out = []; for (let r = 12; r >= 0 && out.length < n; r--) if (cnt[r] && !skip.includes(r)) out.push(r); return out; };
    if (quads.length) return { score: pack(7, [quads[0], ...highest([quads[0]], 1)]), cat: 7 };
    if (trips.length && (trips.length > 1 || pairs.length)) {
      const t = trips[0], p = Math.max(trips[1] != null ? trips[1] : -1, pairs[0] != null ? pairs[0] : -1);
      return { score: pack(6, [t, p]), cat: 6 };
    }
    if (fs >= 0) {
      const ks = []; for (let r = 12; r >= 0 && ks.length < 5; r--) if (suitMask[fs] & (1 << r)) ks.push(r);
      return { score: pack(5, ks), cat: 5 };
    }
    const st = topStraight(mask);
    if (st >= 0) return { score: pack(4, [st]), cat: 4 };
    if (trips.length) return { score: pack(3, [trips[0], ...highest([trips[0]], 2)]), cat: 3 };
    if (pairs.length >= 2) return { score: pack(2, [pairs[0], pairs[1], ...highest([pairs[0], pairs[1]], 1)]), cat: 2 };
    if (pairs.length) return { score: pack(1, [pairs[0], ...highest([pairs[0]], 3)]), cat: 1 };
    return { score: pack(0, highest([], 5)), cat: 0 };
  }

  // ---------- deck ----------
  function rand(n) {
    if (root.crypto && root.crypto.getRandomValues) { const a = new Uint32Array(1); root.crypto.getRandomValues(a); return a[0] % n; }
    return Math.floor(Math.random() * n);
  }
  function shuffled() {
    const d = Array.from({ length: 52 }, (_, i) => i);
    for (let i = 51; i > 0; i--) { const j = rand(i + 1); [d[i], d[j]] = [d[j], d[i]]; }
    return d;
  }

  // ---------- table ----------
  // blinds go up slowly (about x1.5 a step) so a deep stack lasts; past the list they double
  const LADDER = [[10, 20], [15, 30], [25, 50], [40, 80], [50, 100], [75, 150], [100, 200], [150, 300], [200, 400], [300, 600], [500, 1000], [750, 1500], [1000, 2000]];
  const DEF = { chips: 3000, sb: 10, bb: 20, levelHands: 6, actSecs: 30 };
  function blindsAt(o, lv) {
    if (o.ladder === false) return [o.sb * 2 ** lv, o.bb * 2 ** lv];
    const k = Math.min(lv, LADDER.length - 1), [sb, bb] = LADDER[k], x = 2 ** (lv - k) * (o.bb / 20);
    return [Math.round(sb * x), Math.round(bb * x)];
  }
  function newTable(players, opt = {}) {
    const o = { ...DEF, ...opt };
    return {
      o, hand: 0, level: 0, sb: o.sb, bb: o.bb, button: -1,
      seats: players.map(p => ({ name: String(p.name), char: p.char || null, sprite: p.sprite || null, cpu: p.cpu || null,
        chips: o.chips, cards: [], bet: 0, put: 0, folded: true, allin: false, out: false, acted: false, last: null, place: 0 })),
      deck: [], board: [], street: 'idle', toAct: -1, curBet: 0, minRaise: o.bb, result: null, over: false, outOrder: 0
    };
  }
  const alive = t => t.seats.map((s, i) => i).filter(i => !t.seats[i].out);
  const inHand = t => t.seats.map((s, i) => i).filter(i => !t.seats[i].out && !t.seats[i].folded);
  const canMove = (t, i) => { const s = t.seats[i]; return !s.out && !s.folded && !s.allin; };
  function nextFrom(t, i, ok) {
    const n = t.seats.length;
    for (let k = 1; k <= n; k++) { const j = (i + k) % n; if (ok(j)) return j; }
    return -1;
  }
  function pay(t, i, amt) {
    const s = t.seats[i], a = Math.max(0, Math.min(amt, s.chips));
    s.chips -= a; s.bet += a; s.put += a;
    if (s.chips === 0) s.allin = true;
    return a;
  }
  const pot = t => t.seats.reduce((n, s) => n + s.put, 0);

  function startHand(t) {
    if (t.over) return false;
    const live = alive(t);
    if (live.length < 2) { finishGame(t); return false; }
    t.hand++;
    const lv = Math.floor((t.hand - 1) / t.o.levelHands);
    if (lv !== t.level) { t.level = lv; [t.sb, t.bb] = blindsAt(t.o, lv); }
    t.button = nextFrom(t, t.button < 0 ? t.seats.length - 1 : t.button, j => !t.seats[j].out);
    for (const s of t.seats) Object.assign(s, { cards: [], bet: 0, put: 0, folded: s.out, allin: false, acted: false, last: null });
    t.deck = shuffled(); t.board = []; t.result = null; t.street = 'pre';
    const heads = live.length === 2;
    const sbI = heads ? t.button : nextFrom(t, t.button, j => !t.seats[j].out);
    const bbI = nextFrom(t, sbI, j => !t.seats[j].out);
    pay(t, sbI, t.sb); t.seats[sbI].last = { a: 'sb', n: t.seats[sbI].bet };
    pay(t, bbI, t.bb); t.seats[bbI].last = { a: 'bb', n: t.seats[bbI].bet };
    t.sbI = sbI; t.bbI = bbI;
    for (let k = 0; k < 2; k++) for (const i of live) t.seats[i].cards.push(t.deck.pop());
    t.curBet = t.bb; t.minRaise = t.bb; t.raises = 0;
    t.toAct = nextFrom(t, bbI, j => canMove(t, j));
    t.turnStart = Date.now();
    if (t.toAct < 0 || !needsMove(t)) advance(t);
    return true;
  }

  function legal(t, i) {
    if (t.over || t.street === 'idle' || t.street === 'done' || t.toAct !== i) return null;
    const s = t.seats[i], owe = Math.min(t.curBet - s.bet, s.chips);
    const maxTo = s.bet + s.chips;
    const others = inHand(t).filter(j => j !== i && !t.seats[j].allin).length;   // somebody left who could still call a raise
    const minTo = Math.min(maxTo, t.curBet + t.minRaise);
    return { fold: true, check: owe <= 0, call: owe > 0 ? owe : 0, canRaise: s.chips > owe && others > 0, minTo, maxTo, pot: pot(t) };
  }

  function act(t, i, m) {
    const L = legal(t, i);
    if (!L || !m) return false;
    const s = t.seats[i];
    if (m.a === 'fold') { if (L.check) return act(t, i, { a: 'check' }); s.folded = true; s.last = { a: 'fold' }; }
    else if (m.a === 'check') { if (!L.check) return false; s.last = { a: 'check' }; }
    else if (m.a === 'call') { if (L.check) return act(t, i, { a: 'check' }); pay(t, i, L.call); s.last = { a: s.allin ? 'allin' : 'call', n: s.bet }; }
    else if (m.a === 'raise') {
      if (!L.canRaise) return act(t, i, { a: L.check ? 'check' : 'call' });
      let to = Math.round(Number(m.to));
      if (!Number.isFinite(to)) return false;
      to = Math.max(L.minTo, Math.min(L.maxTo, to));
      const wasBet = t.curBet === 0;
      pay(t, i, to - s.bet);
      const by = s.bet - t.curBet;
      if (by >= t.minRaise) t.minRaise = by;
      if (s.bet > t.curBet) { t.curBet = s.bet; t.raises = (t.raises || 0) + 1; for (const o of t.seats) if (o !== s) o.acted = false; }
      s.last = { a: s.allin ? 'allin' : (wasBet ? 'bet' : 'raise'), n: s.bet };
    } else return false;
    s.acted = true;
    afterMove(t, i);
    return true;
  }

  function needsMove(t) { return inHand(t).some(j => canMove(t, j) && (!t.seats[j].acted || t.seats[j].bet < t.curBet)); }
  function afterMove(t, i) {
    if (inHand(t).length === 1) { endHand(t); return; }
    if (needsMove(t)) {
      t.toAct = nextFrom(t, i, j => canMove(t, j) && (!t.seats[j].acted || t.seats[j].bet < t.curBet));
      t.turnStart = Date.now();
      return;
    }
    advance(t);
  }
  // the betting on this street is over: next cards (or straight to the showdown when nobody can bet any more)
  function advance(t) {
    for (;;) {
      if (inHand(t).length === 1) { endHand(t); return; }
      for (const s of t.seats) { s.bet = 0; s.acted = false; }
      t.curBet = 0; t.minRaise = t.bb; t.raises = 0;
      if (t.street === 'pre') { t.board.push(t.deck.pop(), t.deck.pop(), t.deck.pop()); t.street = 'flop'; }
      else if (t.street === 'flop') { t.board.push(t.deck.pop()); t.street = 'turn'; }
      else if (t.street === 'turn') { t.board.push(t.deck.pop()); t.street = 'river'; }
      else { endHand(t); return; }
      const movers = inHand(t).filter(j => canMove(t, j));
      if (movers.length >= 2) {
        for (const s of t.seats) if (!s.folded) s.last = null;
        t.toAct = nextFrom(t, t.button, j => canMove(t, j)); t.turnStart = Date.now();
        return;
      }
      t.runout = true;        // everybody is all-in: deal the rest without betting
    }
  }

  // ---------- who wins ----------
  function endHand(t) {
    const live = inHand(t), puts = t.seats.map(s => s.put);
    const won = t.seats.map(() => 0), showdown = live.length > 1;
    const scores = t.seats.map((s, i) => (showdown && live.includes(i)) ? eval7(s.cards.concat(t.board)) : null);
    // side pots: cut the chips into layers by how much each player put in
    const levels = [...new Set(puts.filter(p => p > 0))].sort((a, b) => a - b);
    let prev = 0, carry = 0, lastWinners = live;
    const pots = [];
    for (const lv of levels) {
      let amount = carry; carry = 0;
      for (const p of puts) amount += Math.max(0, Math.min(p, lv) - prev);
      prev = lv;
      const can = live.filter(i => puts[i] >= lv);
      if (!can.length) { carry = amount; continue; }
      let winners = can;
      if (showdown) { const best = Math.max(...can.map(i => scores[i].score)); winners = can.filter(i => scores[i].score === best); }
      lastWinners = winners;
      const share = Math.floor(amount / winners.length);
      let rest = amount - share * winners.length;
      // odd chips go to the first winner to the left of the button (the button itself is last)
      const n = t.seats.length, seatAfterButton = i => (i - t.button - 1 + 2 * n) % n;
      const order = [...winners].sort((a, b) => seatAfterButton(a) - seatAfterButton(b));
      for (const w of order) { won[w] += share + (rest > 0 ? 1 : 0); rest--; }
      if (pots.length && pots[pots.length - 1].w.join() === winners.join()) pots[pots.length - 1].n += amount;
      else pots.push({ n: amount, w: winners });
    }
    if (carry) for (const w of lastWinners) won[w] += Math.floor(carry / lastWinners.length);
    won.forEach((n, i) => { t.seats[i].chips += n; });
    for (const s of t.seats) { s.bet = 0; }
    t.result = {
      showdown, pots,
      won: won.map((n, i) => n > 0 ? { i, n, cat: scores[i] ? scores[i].cat : -1 } : null).filter(Boolean),
      cats: scores.map(x => x ? x.cat : -1)
    };
    t.street = 'done'; t.toAct = -1;
    // players without chips are out (the ones who had more at the start of the hand rank higher)
    const busted = t.seats.map((s, i) => i).filter(i => !t.seats[i].out && t.seats[i].chips === 0)
      .sort((a, b) => puts[a] - puts[b]);
    const left = alive(t).length;
    busted.forEach((i, k) => { t.seats[i].out = true; t.seats[i].place = left - k; });
    if (alive(t).length < 2) finishGame(t);
  }
  function finishGame(t) {
    t.over = true;
    for (const i of alive(t)) t.seats[i].place = 1;
  }

  // ---------- what one player may see ----------
  function view(t, me) {
    const showAll = t.result && t.result.showdown;
    return {
      hand: t.hand, level: t.level, sb: t.sb, bb: t.bb, button: t.button, street: t.street, board: t.board.slice(),
      pot: pot(t), curBet: t.curBet, toAct: t.toAct, over: t.over, me,
      left: t.toAct >= 0 && t.o.actSecs ? Math.max(0, t.o.actSecs * 1000 - (Date.now() - (t.turnStart || 0))) : 0,
      nextLevelIn: t.o.levelHands - ((t.hand - 1) % t.o.levelHands),
      seats: t.seats.map((s, i) => ({
        n: s.name, c: s.char, sp: s.sprite, cpu: s.cpu, chips: s.chips, bet: s.bet, folded: s.folded, allin: s.allin, out: s.out,
        last: s.last, place: s.place, away: !!s.away,
        cards: (i === me || (showAll && !s.folded && !s.out)) ? s.cards.slice() : (s.cards.length ? [-1, -1] : [])
      })),
      result: t.result, legal: me >= 0 ? legal(t, me) : null,
      myCat: me >= 0 && t.seats[me] && t.seats[me].cards.length ? eval7(t.seats[me].cards.concat(t.board)).cat : -1
    };
  }

  // ---------- computer players ----------
  // How often my two cards win against the others' unknown cards, tried many times with random cards.
  function equity(mine, board, nOpp, tries = 260) {
    if (nOpp < 1) return 1;
    const used = new Set(mine.concat(board)), rest = [];
    for (let c = 0; c < 52; c++) if (!used.has(c)) rest.push(c);
    let win = 0;
    for (let k = 0; k < tries; k++) {
      const d = rest.slice();
      const draw = () => { const j = Math.floor(Math.random() * d.length); const c = d[j]; d[j] = d[d.length - 1]; d.pop(); return c; };
      const b = board.slice(); while (b.length < 5) b.push(draw());
      const myS = eval7(mine.concat(b)).score;
      let best = 0, ties = 0, lose = false;
      for (let o = 0; o < nOpp && !lose; o++) {
        const s = eval7([draw(), draw()].concat(b)).score;
        if (s > myS) lose = true; else if (s === myS) ties++;
        best = Math.max(best, s);
      }
      if (!lose) win += ties ? 1 / (ties + 1) : 1;
    }
    return win / tries;
  }
  const STYLE = {   // tight = how much better than the price a hand must be; aggr = how keen to raise; bluff = bluff chance
    timid: { tight: 0.08, aggr: 0.7, bluff: 0.04 },
    normal: { tight: 0.03, aggr: 1, bluff: 0.1 },
    wild: { tight: -0.04, aggr: 1.45, bluff: 0.2 }
  };
  function cpuMove(t, i) {
    const L = legal(t, i); if (!L) return null;
    const s = t.seats[i], st = STYLE[s.cpu] || STYLE.normal;
    const opp = inHand(t).length - 1;
    const eq = equity(s.cards, t.board, opp);
    const fair = 1 / (opp + 1), strong = eq / fair;          // 1 = an average hand for this many players
    const p = L.pot, owe = L.call, price = owe / (p + owe || 1);
    const r = Math.random();
    const raiseTo = mult => Math.max(L.minTo, Math.min(L.maxTo, t.curBet + Math.round((p * mult) / t.bb) * t.bb));
    const short = s.chips <= t.bb * 6;
    // no endless raise wars: after one raise on this street only clearly strong hands raise again, after two only near-sure winners
    const rr = t.raises || 0;
    if (L.canRaise && rr >= 2 && !short && !(eq > 0.62 && r < 0.6 * st.aggr)) L.canRaise = false;
    if (L.canRaise && rr === 1 && !short && !(strong > 2.4 / st.aggr && r < 0.6)) L.canRaise = false;
    if (L.canRaise && strong > 1.9 / st.aggr && r < 0.75) return { a: 'raise', to: short ? L.maxTo : raiseTo(0.6 + Math.random() * 0.6) };
    if (L.canRaise && strong > 1.35 / st.aggr && r < 0.35 * st.aggr) return { a: 'raise', to: short ? L.maxTo : raiseTo(0.5) };
    if (L.check) {
      if (L.canRaise && r < st.bluff) return { a: 'raise', to: raiseTo(0.5) };
      return { a: 'check' };
    }
    if (eq > price + st.tight) return { a: 'call' };
    if (owe <= t.bb && strong > 0.8) return { a: 'call' };
    if (L.canRaise && t.street !== 'pre' && r < st.bluff * 0.5) return { a: 'raise', to: raiseTo(0.7) };
    return { a: 'fold' };
  }

  const api = { newTable, startHand, legal, act, view, cpuMove, eval7, equity, cardText, rankOf, suitOf, CATS, RANKS, SUITS, pot };
  root.VALPPoker = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
