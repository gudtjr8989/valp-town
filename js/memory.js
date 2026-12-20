// VALP Town - Character Match (캐릭터 짝맞추기): flip two cards, find the same town resident.
//   3 levels: Easy 6 pairs, Normal 8 pairs, Hard 15 pairs. A quick peek at all cards before the start.
//   The clock starts on your first flip. Moves = pairs of cards turned over.
//   Records (this device): best time and fewest moves per level, in localStorage 'valp_memory_records'.
//   'valp_best_memory' gets a short text for the Arcade hub card: the hardest level cleared + its best time, e.g. "🔥 41.2s".
//   Daily board (오늘의 판): 10 pairs, the same cards in the same places for everyone on the same day (seeded by the date).
//   Each resident has its own note: a flipped card sings it, so a pair sounds the same (an ear hint for young players).
//   The HUD star chip says how many spare moves are left before the stars drop.
//   Stars: 3 if moves <= pairs x 1.5, 2 if <= pairs x 2.2, else 1.
//   Pictures: the residents' 32px sprites (images/character/<id>_pixel.png). Sparks: js/juice.js (KDY's game-feel code).
(() => {
  const $ = id => document.getElementById(id);
  const T = (k, v) => VALPLang.t('mm.' + k, v);
  const ko = () => VALPLang.get() === 'ko';

  // ================== residents on the cards ==================
  const CHARS = [
    ['fruckee', 'Fruckee', '프러키'], ['blue_rabbit', 'Blue Rabbit', '푸른토끼'], ['hohoia', 'Hohoia', '호호이아'],
    ['gaebulbul', 'Gaebulbul', '개불불'], ['dont_sleeping', 'Dont Sleeping'], ['tamgu', 'Tamgu', '탐구'],
    ['jummy1', 'jummy1'], ['jummy2', 'jummy2'], ['nezuko523', 'Nezuko_523'], ['adxad', 'adxad'],
    ['barbie_loli', 'barbie_loli'], ['caster', 'Caster'], ['dunkin', 'Dunkin'], ['hdung', 'hdung'],
    ['little_ghost', 'Little Ghost', '꼬마 유령'], ['noctis', 'Noctis'], ['nuugets', 'nuugets'],
    ['sobamisomaru', 'sobamisomaru'], ['guest_boy', 'Guest Boy', '게스트 남'], ['guest_girl', 'Guest Girl', '게스트 여']
  ];
  const src = id => `images/character/${id}_pixel.png`;
  const cname = c => (ko() && c[2]) || c[1];
  CHARS.forEach(c => { const i = new Image(); i.src = src(c[0]); });   // load them now so cards flip without a blank

  const LEVELS = {
    easy:   { pairs: 6,  peek: 1800, icon: '🐣', cls: 'green' },
    normal: { pairs: 8,  peek: 1400, icon: '🐸', cls: '' },
    hard:   { pairs: 15, peek: 1000, icon: '🔥', cls: 'red' },
    daily:  { pairs: 10, peek: 1200, icon: '📅', cls: 'gold' }
  };
  const ORDER = ['easy', 'normal', 'hard'];
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  // a small seeded random (mulberry32) so the daily board is the same on every device
  function seeded(str) {
    let h = 1779033703;
    for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  const TXT = {
    en: {
      back: '⬅ Back to town', feedback: '💬 Feedback', title: '🃏 Character Match', sub: 'Find the twin of every VALP resident!',
      easy: 'Easy', normal: 'Normal', hard: 'Hard', pairsN: '{n} pairs', noRec: 'No record yet',
      rec: '⏱ {t} · 👆 {m} moves', stars: 'Best ★ {s}',
      rulesT: '📖 How to play',
      r1: 'Tap a card to turn it over, then tap another one.', r2: 'Same resident? They stay open. Different? They turn back.',
      r3: 'Before the start you get a quick peek at all cards. Remember them!',
      r4: 'The clock starts on your first tap. Fewer moves = more stars ★.',
      time: 'Time', moves: 'Moves', pairs: 'Pairs', quit: '☰ Levels', restart: '⟳ Restart',
      peek: 'Remember them!', go: 'Go!', combo: 'Combo x{n}!',
      help: 'Tip: tap a third card to turn the wrong two back faster.',
      win: '🎉 All pairs found!', best: 'NEW BEST', again: '⟳ Play again', levels: '☰ Levels', next: 'Try {lvl} ▶',
      guest: 'Records stay on this device.',
      daily: 'Daily Board', dailySub: '10 pairs · same cards for everyone today', dailyDone: 'Today: ⏱ {t} · 👆 {m}',
      goal: '{s} spare {n}', goalLast: '{s} no spare', newDay: 'A new board every day!'
    },
    ko: {
      back: '⬅ 마을로 돌아가기', feedback: '💬 의견', title: '🃏 캐릭터 짝맞추기', sub: '발프 주민들의 짝을 모두 찾아보세요!',
      easy: '쉬움', normal: '보통', hard: '어려움', pairsN: '{n}쌍', noRec: '아직 기록 없음',
      rec: '⏱ {t} · 👆 {m}번', stars: '최고 ★ {s}',
      rulesT: '📖 하는 방법',
      r1: '카드를 탭해서 뒤집고, 다른 카드를 하나 더 탭하세요.', r2: '같은 주민이면 계속 열려 있어요. 다르면 다시 뒤집혀요.',
      r3: '시작 전에 모든 카드를 잠깐 보여줘요. 잘 기억하세요!',
      r4: '시계는 첫 탭부터 시작해요. 적게 뒤집을수록 별 ★이 많아요.',
      time: '시간', moves: '횟수', pairs: '찾은 짝', quit: '☰ 난이도', restart: '⟳ 다시',
      peek: '잘 기억하세요!', go: '시작!', combo: '{n}연속!',
      help: '팁: 틀린 두 장이 열려 있을 때 다른 카드를 탭하면 바로 닫혀요.',
      win: '🎉 짝을 모두 찾았어요!', best: '최고 기록', again: '⟳ 다시 하기', levels: '☰ 난이도', next: '{lvl} 도전 ▶',
      guest: '기록은 이 기기에 저장돼요.',
      daily: '오늘의 판', dailySub: '10쌍 · 오늘은 모두 같은 카드 배치', dailyDone: '오늘 기록: ⏱ {t} · 👆 {m}번',
      goal: '{s} 여유 {n}번', goalLast: '{s} 여유 없음', newDay: '매일 새로운 판이 나와요!'
    }
  };
  // VALPLang keeps one flat table for the whole page, so every key gets the 'mm.' prefix
  const pre = o => Object.fromEntries(Object.entries(o).map(([k, v]) => ['mm.' + k, v]));
  VALPLang.add({ en: pre(TXT.en), ko: pre(TXT.ko) });
  // Tiếng Việt (vi) texts (2026-12-20)
  VALPLang.add({ vi: pre({
      back: '⬅ Về làng', feedback: '💬 Góp ý', title: '🃏 Lật Hình Tìm Cặp', sub: 'Tìm cặp sinh đôi của mọi cư dân VALP!',
      easy: 'Dễ', normal: 'Thường', hard: 'Khó', pairsN: '{n} cặp', noRec: 'Chưa có kỷ lục',
      rec: '⏱ {t} · 👆 {m} lượt', stars: 'Tốt nhất ★ {s}',
      rulesT: '📖 Cách chơi',
      r1: 'Chạm một thẻ để lật, rồi chạm thẻ khác.', r2: 'Cùng cư dân? Hai thẻ ở lại. Khác nhau? Chúng úp lại.',
      r3: 'Trước khi bắt đầu, bạn được xem nhanh tất cả thẻ. Hãy nhớ kỹ!',
      r4: 'Đồng hồ chạy từ lần chạm đầu tiên. Ít lượt hơn = nhiều sao ★ hơn.',
      time: 'Thời gian', moves: 'Lượt', pairs: 'Cặp', quit: '☰ Cấp độ', restart: '⟳ Chơi lại',
      peek: 'Nhớ kỹ nhé!', go: 'Bắt đầu!', combo: 'Combo x{n}!',
      help: 'Mẹo: chạm thẻ thứ ba để úp hai thẻ sai lại nhanh hơn.',
      win: '🎉 Tìm hết các cặp rồi!', best: 'KỶ LỤC MỚI', again: '⟳ Chơi lại', levels: '☰ Cấp độ', next: 'Thử {lvl} ▶',
      guest: 'Kỷ lục được lưu trên thiết bị này.',
      daily: 'Bàn chơi hôm nay', dailySub: '10 cặp · hôm nay mọi người có cùng bộ thẻ', dailyDone: 'Hôm nay: ⏱ {t} · 👆 {m}',
      goal: '{s} dư {n} lượt', goalLast: '{s} không dư lượt', newDay: 'Mỗi ngày một bàn chơi mới!'
    }) });

  // ================== records ==================
  const REC_KEY = 'valp_memory_records', HUB_KEY = 'valp_best_memory';
  let best = {};
  try { best = JSON.parse(localStorage.getItem(REC_KEY) || '{}') || {}; } catch (e) { best = {}; }
  if (typeof best !== 'object') best = {};
  if (best.daily && best.daily.date !== today()) delete best.daily;
  const saveBest = () => {
    try {
      localStorage.setItem(REC_KEY, JSON.stringify(best));
      const top = ['hard', 'normal', 'easy'].find(k => best[k]);   // the daily board is not a level
      if (top) localStorage.setItem(HUB_KEY, `${LEVELS[top].icon} ${fmt(best[top].time)}`);
    } catch (e) { /* private mode */ }
  };
  const fmt = ms => {
    const s = ms / 1000;
    return s < 60 ? s.toFixed(1) + 's' : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  };
  const starsFor = (moves, pairs) => moves <= Math.round(pairs * 1.5) ? 3 : moves <= Math.round(pairs * 2.2) ? 2 : 1;

  // ================== sound (tiny Web Audio blips, no files) ==================
  let soundOn = true, actx = null;
  try { soundOn = localStorage.getItem('valp_memory_sound') !== 'off'; } catch (e) { /* ignore */ }
  function beep(freq, dur = 0.08, type = 'square', vol = 0.06, delay = 0) {
    if (!soundOn) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const t = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  // one note per resident: 10 notes of a pentatonic scale over two octaves; residents 11-20 reuse them with a
  // different sound (square instead of triangle), so a pair always sings the same note in the same voice
  const PENTA = [0, 2, 4, 7, 9];
  const voiceOf = id => {
    const i = Math.max(0, CHARS.findIndex(c => c[0] === id)), k = i % 10;
    return { f: 330 * Math.pow(2, (PENTA[k % 5] + 12 * Math.floor(k / 5)) / 12), w: i < 10 ? 'triangle' : 'square' };
  };
  const sfx = {
    flip: id => { if (!id) return beep(660, 0.05, 'triangle', 0.05); const v = voiceOf(id); beep(v.f, 0.13, v.w, v.w === 'square' ? 0.035 : 0.07); },
    match: n => { beep(660 + n * 40, 0.09); beep(990 + n * 60, 0.12, 'square', 0.06, 0.08); },
    miss: () => { beep(220, 0.12, 'sawtooth', 0.04); beep(180, 0.14, 'sawtooth', 0.04, 0.1); },
    win: () => [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.16, 'square', 0.06, i * 0.11))
  };
  const vibrate = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* ignore */ } };
  function paintSound() { $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; }
  $('soundBtn').onclick = () => {
    soundOn = !soundOn; paintSound();
    try { localStorage.setItem('valp_memory_sound', soundOn ? 'on' : 'off'); } catch (e) { /* ignore */ }
  };
  paintSound();

  // ================== sparks overlay ==================
  const cv = $('fx'), cx = cv.getContext('2d');
  const fx = window.VALPFx ? VALPFx.create() : null;
  let lastT = performance.now();
  function sizeFx() {
    const d = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d);
    cx.setTransform(d, 0, 0, d, 0, 0);
  }
  sizeFx();
  function fxLoop(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    if (fx) {
      fx.update(dt);
      cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); cx.restore();
      fx.drawWorld(cx);
    }
    requestAnimationFrame(fxLoop);
  }
  requestAnimationFrame(fxLoop);
  const centerOf = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  // ================== game state ==================
  let G = null;        // { lvl, cards: [{id, el, done}], open: [idx], moves, found, start, end, timer, lock, combo, cols, rows }

  function shuffle(a, rnd = Math.random) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // pick the column count that gives the biggest cards on this screen
  function layout() {
    if (!G) return;
    const n = G.cards.length, board = $('board');
    if (!board) return;
    const gap = innerWidth < 500 ? 6 : 8;
    const availW = Math.min(740, document.querySelector('.mm').clientWidth - 20);   // minus the page padding
    const top = board.getBoundingClientRect().top + window.scrollY;
    const availH = Math.max(220, innerHeight - (top - window.scrollY) - 34);
    let bestC = 4, bestW = 0;
    for (let c = 2; c <= n; c++) {
      if (n % c) continue;
      const r = n / c;
      const w = Math.min((availW - gap * (c - 1)) / c, ((availH - gap * (r - 1)) / r) * 3 / 4, 130);
      if (w > bestW + 0.5) { bestW = w; bestC = c; }
    }
    const w = Math.floor(bestW);
    board.style.setProperty('--gap', gap + 'px');
    board.style.gridTemplateColumns = `repeat(${bestC}, ${w}px)`;
    board.style.width = (bestC * w + gap * (bestC - 1)) + 'px';
  }
  addEventListener('resize', () => { sizeFx(); layout(); });

  // ================== screens ==================
  function menu() {
    stopTimer(); G = null;
    const faces = ['fruckee', 'blue_rabbit', 'hohoia', 'gaebulbul', 'tamgu'].map(id => `<img src="${src(id)}" alt="">`).join('');
    const d = best.daily;
    const daily = `<button class="btn lvl gold" type="button" data-lvl="daily"><span class="ic">📅</span>
        <span class="nm"><b>${T('daily')} <small>${today()}</small></b><small>${T('dailySub')}</small></span>
        <span class="rec">${d ? T('dailyDone', { t: fmt(d.time), m: d.moves }) + '<br>' + '★'.repeat(d.stars || 1) : T('newDay')}</span></button>`;
    const rows = daily + ORDER.map(k => {
      const L = LEVELS[k], b = best[k];
      const rec = b ? `${T('rec', { t: fmt(b.time), m: b.moves })}<br>${T('stars', { s: '★'.repeat(b.stars || 1) })}` : T('noRec');
      return `<button class="btn lvl ${L.cls}" type="button" data-lvl="${k}"><span class="ic">${L.icon}</span>
        <span class="nm"><b>${T(k)}</b><small>${T('pairsN', { n: L.pairs })}</small></span><span class="rec">${rec}</span></button>`;
    }).join('');
    $('view').innerHTML = `
      <div class="title"><div class="faces">${faces}</div><div><h1>${T('title')}</h1><p>${T('sub')}</p></div></div>
      <div class="levels">${rows}</div>
      <div class="box rules"><b>${T('rulesT')}</b><ul><li>${T('r1')}</li><li>${T('r2')}</li><li>${T('r3')}</li><li>${T('r4')}</li></ul>
      <p class="hint" style="margin:6px 0 0">${T('guest')}</p></div>`;
    $('view').querySelectorAll('[data-lvl]').forEach(b => { b.onclick = () => start(b.dataset.lvl); });
  }

  function hud() {
    if (!G) return;
    const el = $('hud');
    if (!el) return;
    const ms = G.start ? (G.end || performance.now()) - G.start : 0;
    el.querySelector('[data-k=time]').textContent = fmt(ms);
    el.querySelector('[data-k=moves]').textContent = G.moves;
    el.querySelector('[data-k=pairs]').textContent = `${G.found}/${G.cards.length / 2}`;
    // stars you can still get: even perfect play needs one move per pair still hidden
    const p = G.cards.length / 2, need = G.moves + (p - G.found);
    const lim3 = Math.round(p * 1.5), lim2 = Math.round(p * 2.2);
    const s = need <= lim3 ? 3 : need <= lim2 ? 2 : 1, spare = s === 3 ? lim3 - need : s === 2 ? lim2 - need : -1;
    const stars = '★'.repeat(s) + '☆'.repeat(3 - s);
    const g = el.querySelector('[data-k=goal]');
    g.textContent = s === 1 ? stars : spare > 0 ? T('goal', { s: stars, n: spare }) : T('goalLast', { s: stars });
    g.className = 'chip goal s' + s + (spare === 0 ? ' warn' : '');
  }
  function stopTimer() { if (G && G.timer) { clearInterval(G.timer); G.timer = null; } }

  function start(lvl) {
    stopTimer();
    const L = LEVELS[lvl];
    const rnd = lvl === 'daily' ? seeded('valp-memory-' + today()) : Math.random;
    const pick = shuffle(CHARS.slice(), rnd).slice(0, L.pairs);
    const deck = shuffle(pick.concat(pick).map(c => ({ c, done: false })), rnd);
    G = { lvl, cards: deck, open: [], moves: 0, found: 0, start: 0, end: 0, timer: null, lock: true, combo: 0 };
    $('view').innerHTML = `
      <div class="hud" id="hud">
        <span class="chip">⏱ ${T('time')} <b data-k="time">0.0s</b></span>
        <span class="chip">👆 ${T('moves')} <b data-k="moves">0</b></span>
        <span class="chip">🃏 ${T('pairs')} <b data-k="pairs">0/${L.pairs}</b></span>
        <span class="chip goal" data-k="goal"></span>
        <span class="sp"></span>
        <button class="btn ghost" type="button" id="restartBtn">${T('restart')}</button>
        <button class="btn ghost" type="button" id="quitBtn">${T('quit')}</button>
      </div>
      <div class="board" id="board"></div>
      <p class="help" id="help">${T('peek')}</p>`;
    const board = $('board');
    deck.forEach((d, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'card up';
      b.setAttribute('aria-label', 'card');
      b.innerHTML = `<div class="in"><div class="f back"><img src="${src('fruckee')}" alt=""><span>VALP</span></div>
        <div class="f face"><img src="${src(d.c[0])}" alt=""><small>${cname(d.c)}</small></div></div>`;
      b.onclick = () => tap(i);
      d.el = b; board.appendChild(b);
    });
    $('restartBtn').onclick = () => start(lvl);
    $('quitBtn').onclick = menu;
    layout(); hud();
    // the peek: every card face up for a moment, then they all turn over
    const g = G;
    setTimeout(() => {
      if (G !== g) return;
      g.cards.forEach(d => d.el.classList.remove('up'));
      sfx.flip();
      setTimeout(() => {
        if (G !== g) return;
        g.lock = false;
        $('help').textContent = T('help');
        if (fx) { const [x, y] = centerOf(board); fx.text(x, y, T('go'), { color: '#ffd166', size: 30, life: 0.9 }); }
      }, 330);
    }, L.peek);
  }

  function closeWrong() {
    const [a, b] = G.open;
    [a, b].forEach(i => { const e = G.cards[i].el; e.classList.remove('up', 'miss'); });
    G.open = [];
  }

  function tap(i) {
    if (!G || G.lock) return;
    const d = G.cards[i];
    if (d.done || G.open.includes(i)) return;
    if (G.open.length === 2) { clearTimeout(G.missT); closeWrong(); }   // a third tap closes the wrong two at once
    if (!G.start) {
      G.start = performance.now();
      G.timer = setInterval(hud, 100);
    }
    d.el.classList.add('up'); sfx.flip(d.c[0]);
    G.open.push(i);
    if (G.open.length < 2) return;

    G.moves++;
    const [a, b] = G.open, A = G.cards[a], B = G.cards[b];
    if (A.c[0] === B.c[0]) {
      A.done = B.done = true; G.found++; G.combo++; G.open = [];
      setTimeout(() => {
        A.el.classList.add('done'); B.el.classList.add('done');
        sfx.match(Math.min(G ? G.combo : 1, 6)); vibrate(20);
        if (fx) {
          [A, B].forEach(X => { const [x, y] = centerOf(X.el); fx.sparks(x, y, { n: 14, colors: ['#ffd166', '#9bd77a', '#ffffff'], speed: 160, life: 0.5 }); });
          if (G && G.combo >= 2) { const [x, y] = centerOf(B.el); fx.text(x, y - 20, T('combo', { n: G.combo }), { color: '#ffd166', size: 18 }); }
        }
      }, 260);
      if (G.found === G.cards.length / 2) win();
    } else {
      G.combo = 0;
      const g = G;
      setTimeout(() => { if (G === g && g.open.length === 2) { A.el.classList.add('miss'); B.el.classList.add('miss'); sfx.miss(); } }, 300);
      G.missT = setTimeout(() => { if (G === g && g.open.length === 2 && g.open[0] === a) closeWrong(); }, 950);
    }
    hud();
  }

  function win() {
    G.end = performance.now(); stopTimer(); hud(); G.lock = true;
    const g = G, L = LEVELS[g.lvl], pairs = L.pairs, ms = g.end - g.start, stars = starsFor(g.moves, pairs);
    const old = best[g.lvl] || null;
    const newTime = !old || ms < old.time, newMoves = !old || g.moves < old.moves;
    best[g.lvl] = { time: newTime ? Math.round(ms) : old.time, moves: newMoves ? g.moves : old.moves, stars: Math.max(stars, (old && old.stars) || 0) };
    if (g.lvl === 'daily') best.daily.date = today();
    saveBest();
    setTimeout(() => {
      if (G !== g) return;
      $('board').classList.add('won'); sfx.win(); vibrate([30, 40, 30]);
      if (fx) { const [x, y] = centerOf($('board')); for (let k = 0; k < 4; k++) fx.sparks(x + (k - 1.5) * 60, y, { n: 24, colors: ['#ffd166', '#f7a8c4', '#8fd0f0', '#9bd77a'], speed: 260, life: 0.9, up: 120 }); }
      const nxt = g.lvl === 'daily' ? null : ORDER[ORDER.indexOf(g.lvl) + 1];
      const tag = on => on ? `<span class="new">★ ${T('best')}</span>` : '';
      $('modalBox').innerHTML = `
        <h2>${T('win')}</h2>
        <div class="stars">${'★'.repeat(stars)}<i>${'★'.repeat(3 - stars)}</i></div>
        <table class="sc">
          <tr><td>${LEVELS[g.lvl].icon} ${T(g.lvl)}${g.lvl === 'daily' ? ' ' + today() : ''}</td><td class="r">${T('pairsN', { n: pairs })}</td></tr>
          <tr><td>⏱ ${T('time')}</td><td class="r">${fmt(ms)}${tag(newTime)}</td></tr>
          <tr><td>👆 ${T('moves')}</td><td class="r">${g.moves}${tag(newMoves)}</td></tr>
        </table>
        <p class="hint">${T('rec', { t: fmt(best[g.lvl].time), m: best[g.lvl].moves })}</p>
        <div class="btns">
          <button class="btn green" type="button" id="mAgain">${T('again')}</button>
          ${nxt ? `<button class="btn gold" type="button" id="mNext">${T('next', { lvl: T(nxt) })}</button>` : ''}
          <button class="btn ghost" type="button" id="mMenu">${T('levels')}</button>
        </div>`;
      $('modal').hidden = false;
      const close = () => { $('modal').hidden = true; };
      $('mAgain').onclick = () => { close(); start(g.lvl); };
      if (nxt) $('mNext').onclick = () => { close(); start(nxt); };
      $('mMenu').onclick = () => { close(); menu(); };
    }, 700);
  }

  // language switch: redraw the current screen (a running game keeps going; only labels change)
  VALPLang.onChange(() => {
    if (!G) { menu(); return; }
    G.cards.forEach(d => { const s = d.el.querySelector('small'); if (s) s.textContent = cname(d.c); });
    const h = $('hud');
    if (h) {
      const chips = h.querySelectorAll('.chip');
      chips[0].firstChild.textContent = `⏱ ${T('time')} `; chips[1].firstChild.textContent = `👆 ${T('moves')} `; chips[2].firstChild.textContent = `🃏 ${T('pairs')} `;
      $('restartBtn').textContent = T('restart'); $('quitBtn').textContent = T('quit');
      $('help').textContent = G.lock && !G.start ? T('peek') : T('help');
    }
    hud();
  });

  menu();
})();
