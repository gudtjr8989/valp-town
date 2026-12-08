// VALP Town - Fruckdoku: the frog pond puzzle (opened from the little pond next to Fruckee's pond)
//   Rules: one frog in each row, each column and each coloured patch; frogs never touch, not even
//   diagonally. A wrong frog costs a heart (3 hearts). 500 levels (js/fruckdoku_levels.js), unlocked in order.
//   Score per clear = 100 + level + 50 per heart left + speed bonus (150, minus 1 per 2 seconds).
//   Members: best score per level and progress saved (supabase/fruckdoku.sql); guests: this device only.
//   English / Korean: the language button (remembered on this device, shared with the other games).
(async () => {
  const LV = window.FRUCK_LEVELS, TRICK = window.FRUCK_TRICK, CHAP = window.FRUCK_CHAPTERS;
  const N = 10, MAX_HEARTS = 3, COUNT = LV.length, PAGE = 50;
  const COLORS = ['#9bd77a', '#f7a8c4', '#ffd66b', '#8fd0f0', '#c9b6f2', '#ffb38a', '#ece0bd', '#6fd6c0', '#d1a77e', '#b6c3dc'];
  const FROG = 'images/character/fruckee_pixel.png';             // the menu title
  // the pieces on the board: Fruckee heads (tools/fruckdoku_pieces.ps1 in the backup); the player picks one
  const PIECES = ['fruckee', 'blushy', 'derpy'];
  const pieceSrc = id => `images/fruckdoku/piece_${id}.png?v=20261208a`;
  let piece = 'fruckee';
  try { const p = localStorage.getItem('valp_fruck_piece'); if (PIECES.includes(p)) piece = p; } catch (e) { /* ignore */ }
  const { esc, rpc } = VALP;
  const $ = id => document.getElementById(id);

  // ================== texts ==================
  const TEXT = {
    en: {
      back: '⬅ Back to town', lb: '🏆 Leaderboard', lang: '한국어', close: 'Close',
      sub: 'Fruckee\'s pond puzzle · 500 levels',
      play: n => `▶ Play level ${n}`, allDone: '🏆 All 500 cleared!', rules: '📖 Rules',
      page: (a, b) => `Levels ${a}–${b}`, level: n => `Level ${n}`,
      chap: t => `Trick ${t}: ${TRICKS.en[t - 1][0]}`,
      stats: (m, s) => `Furthest <b>${m}</b> · Total <b>${s}</b>`, guestStats: (m, s) => `Furthest <b>${m}</b> · Total <b>${s}</b> (guest: this device only)`,
      loading: 'Loading...', statsNA: 'Progress unavailable',
      undo: '↶ Undo', restart: '⟳ Restart', hint: '💡 Hint', autoX: 'Auto ✕', levels: '☰ Levels',
      help: 'Tap: empty → ✕ → frog. Drag to mark many ✕ (or to clear them).',
      hintCost: 'A hint places one frog and costs a heart.', hintNo: 'Hints need at least 2 hearts.',
      rulesTitle: '📖 How to play',
      rulesList: [
        'Place 10 frogs: <b>one in each row</b>, <b>one in each column</b> and <b>one in each coloured patch</b>.',
        'Frogs <b>never touch</b>, not even diagonally.',
        'Tap a cell: empty → ✕ (no frog here) → frog. Drag to mark many cells with ✕.',
        'A wrong frog costs a <b>heart</b>. You have 3. Every level has exactly one answer, so no guessing is needed.',
        'Score: 100 + level number, +50 per heart left, + up to 150 for speed. Your best score on each level counts.'
      ],
      tricksTitle: 'Tricks you have learned',
      newTrick: t => `New trick! (${t}/5)`, gotIt: 'Got it!', ok: 'OK',
      clear: n => `Level ${n} cleared!`, time: 'Time', heartsLeft: 'Hearts left', base: 'Clear (100 + level)', speed: 'Speed bonus', total: 'Score',
      saving: 'Saving...', saved: (b, t) => `Saved. Best on this level: ${b} · Total: ${t}`, newBest: 'New best!',
      saveFail: 'Not saved: ', guestNote: 'Guests: progress stays on this device and is not on the leaderboard.',
      next: 'Next level ▶', toMenu: '☰ Levels', again: '⟳ Play again',
      lost: 'Out of hearts!', lostBody: 'The frogs hopped away. Try this pond again?', retry: '⟳ Try again',
      locked: 'Clear the level before it first.',
      lbTitle: '🏆 Fruckdoku Leaderboard', tabLevel: 'Furthest level', tabScore: 'Total score',
      lbNote: 'Ties: whoever got there first ranks higher.', empty: 'No one yet. Be the first!', loadFail: 'Could not load: ',
      lvShort: 'Lv', pts: 'pts',
      pick: 'Your frog:', pieceNames: ['Fruckee', 'Blushy', 'Derpy']
    },
    ko: {
      back: '⬅ 마을로 돌아가기', lb: '🏆 순위표', lang: 'English', close: '닫기',
      sub: '프러키의 연못 퍼즐 · 500 레벨',
      play: n => `▶ ${n} 레벨 하기`, allDone: '🏆 500 레벨 모두 클리어!', rules: '📖 규칙',
      page: (a, b) => `${a}–${b} 레벨`, level: n => `${n} 레벨`,
      chap: t => `기술 ${t}: ${TRICKS.ko[t - 1][0]}`,
      stats: (m, s) => `최고 <b>${m}</b> 레벨 · 총점 <b>${s}</b>`, guestStats: (m, s) => `최고 <b>${m}</b> 레벨 · 총점 <b>${s}</b> (손님: 이 기기에만 저장)`,
      loading: '불러오는 중...', statsNA: '기록을 불러올 수 없어요',
      undo: '↶ 되돌리기', restart: '⟳ 처음부터', hint: '💡 힌트', autoX: '자동 ✕', levels: '☰ 레벨',
      help: '탭: 빈칸 → ✕ → 개구리. 드래그하면 ✕를 여러 칸에 (또는 지우기).',
      hintCost: '힌트는 개구리 한 마리를 놓아 주고 하트 1개가 들어요.', hintNo: '힌트는 하트가 2개 이상일 때만 쓸 수 있어요.',
      rulesTitle: '📖 하는 방법',
      rulesList: [
        '개구리 10마리를 놓으세요: <b>가로줄마다 한 마리</b>, <b>세로줄마다 한 마리</b>, <b>색깔 구역마다 한 마리</b>.',
        '개구리끼리는 <b>절대 닿으면 안 돼요</b>. 대각선도 안 돼요.',
        '칸을 탭: 빈칸 → ✕ (여기는 개구리 없음) → 개구리. 드래그하면 여러 칸에 ✕.',
        '틀린 곳에 개구리를 놓으면 <b>하트</b>가 하나 줄어요. 하트는 3개. 모든 레벨은 답이 딱 하나라서 찍을 필요가 없어요.',
        '점수: 100 + 레벨 번호, 남은 하트마다 +50, 빠르면 최대 +150. 레벨마다 최고 점수가 기록돼요.'
      ],
      tricksTitle: '배운 기술',
      newTrick: t => `새 기술! (${t}/5)`, gotIt: '알겠어요!', ok: '확인',
      clear: n => `${n} 레벨 클리어!`, time: '시간', heartsLeft: '남은 하트', base: '클리어 (100 + 레벨)', speed: '속도 보너스', total: '점수',
      saving: '저장 중...', saved: (b, t) => `저장됨. 이 레벨 최고: ${b} · 총점: ${t}`, newBest: '최고 기록!',
      saveFail: '저장 안 됨: ', guestNote: '손님은 기록이 이 기기에만 남고 순위표에는 올라가지 않아요.',
      next: '다음 레벨 ▶', toMenu: '☰ 레벨', again: '⟳ 다시 하기',
      lost: '하트가 다 떨어졌어요!', lostBody: '개구리들이 도망갔어요. 이 연못 다시 해 볼까요?', retry: '⟳ 다시 하기',
      locked: '앞 레벨을 먼저 깨야 해요.',
      lbTitle: '🏆 프럭도쿠 순위표', tabLevel: '최고 레벨', tabScore: '총점',
      lbNote: '같으면 먼저 도달한 사람이 위예요.', empty: '아직 아무도 없어요. 첫 번째가 되어 보세요!', loadFail: '불러오지 못했어요: ',
      lvShort: 'Lv', pts: '점',
      pick: '내 개구리:', pieceNames: ['프러키', '부끄 프러키', '멍 프러키']
    }
  };
  // the five tricks: [name, how it works]
  const TRICKS = {
    en: [
      ['One free cell', 'If a row, column or patch has only <b>one free cell</b> left, the frog goes there. Around every frog, all 8 cells are empty, and so is the rest of its row, column and patch.'],
      ['Patch in one line', 'If all the free cells of a patch are in <b>one row</b>, that row\'s frog belongs to the patch, so the <b>rest of the row</b> is empty. The same works for columns, and the other way round (a row whose free cells are all in one patch).'],
      ['Blocking', 'Imagine a frog on a cell. If it would leave some row, column or patch with <b>no free cell at all</b>, that cell must be ✕.'],
      ['Groups', 'If <b>2 patches</b> fit inside the same <b>2 rows</b>, those two rows\' frogs belong to them, so the other cells of those rows are empty. It works with 3 or 4 patches too, and with columns.'],
      ['Try a frog', 'Pick a cell and imagine a frog there. Follow the easy tricks: if something <b>runs out of room</b>, the frog can\'t go there, so mark it ✕.']
    ],
    ko: [
      ['마지막 한 칸', '가로줄, 세로줄, 구역에 <b>빈칸이 하나만</b> 남으면 개구리는 거기예요. 개구리 주변 8칸, 그리고 같은 줄과 같은 구역의 나머지 칸은 모두 비어 있어요.'],
      ['한 줄에 모인 구역', '어떤 구역의 빈칸이 모두 <b>한 가로줄</b>에 있으면, 그 줄의 개구리는 그 구역 거예요. 그래서 <b>그 줄의 나머지 칸</b>은 비어 있어요. 세로줄도 같고, 반대로(빈칸이 모두 한 구역에 있는 줄)도 돼요.'],
      ['막히는 칸', '어떤 칸에 개구리를 놓았다고 상상해 보세요. 그러면 어떤 줄이나 구역에 <b>빈칸이 하나도 안 남는다면</b>, 그 칸은 ✕예요.'],
      ['구역 묶음', '<b>구역 2개</b>가 같은 <b>가로줄 2개</b> 안에 다 들어가면, 그 두 줄의 개구리는 그 구역들 거예요. 그래서 그 줄의 다른 칸은 비어 있어요. 구역 3~4개, 세로줄도 똑같아요.'],
      ['개구리 놓아보기', '한 칸을 골라 개구리가 있다고 상상하고 쉬운 기술을 따라가 보세요. 어딘가 <b>자리가 없어지면</b> 그 칸에는 개구리가 못 가요. ✕ 하세요.']
    ]
  };
  const LANG_KEY = 'valp_lang';
  let lang = 'en';
  try { lang = localStorage.getItem(LANG_KEY) || (/^ko/i.test(navigator.language || '') ? 'ko' : 'en'); } catch (e) { /* private mode */ }
  if (!TEXT[lang]) lang = 'en';
  const L = () => TEXT[lang];

  // ================== who am I, progress ==================
  let me = null;
  try { me = await VALP.getPlayer(); } catch (e) { me = null; }
  if (!me) {
    if (location.protocol !== 'file:') { location.replace('login.html'); return; }
    me = { game_name: 'Tester', is_guest: true };   // a local file:// copy, for testing
  }
  const isGuest = me.is_guest === true;
  const PKEY = 'valp_fruck_' + (isGuest ? 'guest' : me.game_name.toLowerCase());
  let prog = { max: 0, best: {} };   // best: level -> best score
  try { const p = JSON.parse(localStorage.getItem(PKEY) || 'null'); if (p && p.best) prog = { max: +p.max || 0, best: p.best }; } catch (e) { /* ignore */ }
  const saveLocal = () => { try { localStorage.setItem(PKEY, JSON.stringify(prog)); } catch (e) { /* private mode */ } };
  const total = () => Object.values(prog.best).reduce((a, b) => a + (+b || 0), 0);
  let autoX = true;
  try { autoX = localStorage.getItem('valp_fruck_autox') !== '0'; } catch (e) { /* ignore */ }
  let statsOk = isGuest ? true : null;   // null = loading, false = failed

  const score = (lv, secs, hearts) => 100 + lv + 50 * hearts + Math.max(0, 150 - Math.floor(secs / 2));
  const trickOf = lv => +TRICK[lv - 1];
  const chapterStart = lv => CHAP.includes(lv);
  const fmt = s => { s = Math.floor(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  function showStats() {
    const T = L();
    $('stats').innerHTML = statsOk ? (isGuest ? T.guestStats : T.stats)(prog.max, total()) : esc(statsOk === null ? T.loading : T.statsNA);
  }

  // ================== screens ==================
  let screen = 'menu', page = 0, g = null;

  function showMenu() {
    screen = 'menu'; stopClock();
    const T = L(), nextLv = Math.min(prog.max + 1, COUNT);
    const a = page * PAGE + 1, b = Math.min(COUNT, a + PAGE - 1);
    let grid = '';
    for (let lv = a; lv <= b; lv++) {
      if (chapterStart(lv) || lv === a) grid += `${lv === a ? '' : '</div>'}<div class="chap">${esc(T.chap(trickOf(lv)))}</div><div class="lvgrid">`;
      const done = prog.best[lv] != null, open = lv <= prog.max + 1;
      const cls = done ? 'done' : (lv === prog.max + 1 ? 'next' : (open ? '' : 'locked'));
      grid += `<button class="lv t${trickOf(lv)} ${cls}" type="button" data-lv="${lv}" ${open ? '' : 'aria-disabled="true"'}>${lv}${done ? `<small>${prog.best[lv]}</small>` : ''}</button>`;
    }
    grid += '</div>';
    $('view').innerHTML = `
      <div class="title"><img src="${FROG}" alt=""><div><h1>FRUCKDOKU</h1><p>${esc(T.sub)}</p></div></div>
      <div class="menu-btns">
        <button class="btn gold" id="playBtn" type="button">${esc(prog.max >= COUNT ? T.allDone : T.play(nextLv))}</button>
        <button class="btn ghost" id="rulesBtn" type="button">${esc(T.rules)}</button>
      </div>
      <div class="pick"><span>${esc(T.pick)}</span>
        ${PIECES.map((id, k) => `<button class="btn ghost piece ${id === piece ? 'on' : ''}" type="button" data-piece="${id}" aria-pressed="${id === piece}">
          <img src="${pieceSrc(id)}" alt=""><small>${esc(T.pieceNames[k])}</small></button>`).join('')}
      </div>
      <div class="pager"><button class="btn ghost" id="prevPg" type="button" ${page ? '' : 'disabled'}>◀</button>
        <span>${esc(T.page(a, b))}</span>
        <button class="btn ghost" id="nextPg" type="button" ${b < COUNT ? '' : 'disabled'}>▶</button></div>
      ${grid}`;
    $('playBtn').onclick = () => startLevel(nextLv);
    $('rulesBtn').onclick = showRules;
    $('view').querySelectorAll('.piece').forEach(el => el.onclick = () => {
      piece = el.dataset.piece;
      try { localStorage.setItem('valp_fruck_piece', piece); } catch (e) { /* ignore */ }
      showMenu();
    });
    $('prevPg').onclick = () => { page--; showMenu(); };
    $('nextPg').onclick = () => { page++; showMenu(); };
    $('view').querySelectorAll('.lv').forEach(el => el.onclick = () => {
      const lv = +el.dataset.lv;
      if (lv > prog.max + 1) return modal(`<p>${esc(L().locked)}</p><div class="btns"><button class="btn" type="button" data-close>${esc(L().ok)}</button></div>`);
      startLevel(lv);
    });
  }

  // ---------- pop-up window ----------
  function modal(html, onClose) {
    $('modalBox').innerHTML = html;
    $('modal').hidden = false;
    pauseClock();
    $('modalBox').querySelectorAll('[data-close]').forEach(b => b.onclick = () => closeModal(onClose));
  }
  function closeModal(then) { $('modal').hidden = true; resumeClock(); if (then) then(); }

  function trickTip(t) {
    const [name, how] = TRICKS[lang][t - 1];
    return `<div class="tip"><b>${t}. ${esc(name)}</b><br>${how}</div>`;
  }
  function showRules() {
    const T = L();
    const learned = Math.max(1, trickOf(Math.min(prog.max + 1, COUNT)));
    let tips = '';
    for (let t = 1; t <= learned; t++) tips += trickTip(t) + '<div style="height:6px"></div>';
    modal(`<h2>${esc(T.rulesTitle)}</h2><ul>${T.rulesList.map(x => `<li>${x}</li>`).join('')}</ul>
      <h3>${esc(T.tricksTitle)}</h3>${tips}
      <div class="btns"><button class="btn" type="button" data-close>${esc(T.ok)}</button></div>`);
  }

  // ================== playing a level ==================
  // cell values: 0 empty, 1 ✕ (by you), 2 ✕ (auto, shown as a dot), 3 frog
  function startLevel(lv) {
    if (lv < 1 || lv > COUNT || lv > prog.max + 1) return;
    const s = LV[lv - 1];
    g = {
      lv, reg: [...s.slice(0, 100)].map(Number), sol: [...s.slice(100)].map(Number),
      cells: Array(100).fill(0), hearts: MAX_HEARTS, undo: [], secs: 0, done: false
    };
    page = Math.floor((lv - 1) / PAGE);
    screen = 'play';
    buildBoard();
    startClock();
    // the first level of each chapter teaches its trick (once, until cleared)
    if (chapterStart(lv) && prog.best[lv] == null) {
      const T = L();
      modal(`<h2>${esc(T.newTrick(trickOf(lv)))}</h2>${trickTip(trickOf(lv))}
        ${lv === 1 ? `<ul>${T.rulesList.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
        <div class="btns"><button class="btn gold" type="button" data-close>${esc(T.gotIt)}</button></div>`);
    }
  }

  function buildBoard() {
    const T = L(), r = g.reg;
    let cells = '';
    for (let i = 0; i < 100; i++) {
      const y = Math.floor(i / N), x = i % N, cls = ['c'];
      if (y === 0 || r[i - N] !== r[i]) cls.push('bt');
      if (y === N - 1 || r[i + N] !== r[i]) cls.push('bb');
      if (x === 0 || r[i - 1] !== r[i]) cls.push('bl');
      if (x === N - 1 || r[i + 1] !== r[i]) cls.push('br');
      cells += `<div class="${cls.join(' ')}" data-i="${i}" style="--c:${COLORS[r[i]]}"></div>`;
    }
    $('view').innerHTML = `
      <div class="bar"><h2>${esc(T.level(g.lv))}<small>${esc(T.chap(trickOf(g.lv)))}</small></h2>
        <span class="hearts" id="hearts"></span><span class="clock" id="clock">0:00</span></div>
      <div class="board" id="board">${cells}</div>
      <div class="tools">
        <button class="btn ghost" id="undoBtn" type="button">${esc(T.undo)}</button>
        <button class="btn ghost" id="restartBtn" type="button">${esc(T.restart)}</button>
        <button class="btn ghost" id="hintBtn" type="button">${esc(T.hint)}</button>
        <button class="btn ghost ${autoX ? 'on' : ''}" id="autoBtn" type="button" aria-pressed="${autoX}">${esc(T.autoX)}</button>
        <button class="btn ghost" id="menuBtn" type="button" style="grid-column: span 2">${esc(T.levels)}</button>
        <button class="btn ghost" id="rules2Btn" type="button" style="grid-column: span 2">${esc(T.rules)}</button>
      </div>
      <p class="help">${esc(T.help)}</p>`;
    $('undoBtn').onclick = undo;
    $('restartBtn').onclick = () => startLevel(g.lv);
    $('hintBtn').onclick = hint;
    $('autoBtn').onclick = () => {
      autoX = !autoX;
      try { localStorage.setItem('valp_fruck_autox', autoX ? '1' : '0'); } catch (e) { /* ignore */ }
      $('autoBtn').classList.toggle('on', autoX); $('autoBtn').setAttribute('aria-pressed', autoX);
    };
    $('menuBtn').onclick = showMenu;
    $('rules2Btn').onclick = showRules;
    hookBoard($('board'));
    render();
  }

  function render() {
    const els = $('board').children;
    for (let i = 0; i < 100; i++) {
      const v = g.cells[i], el = els[i];
      el.classList.toggle('x', v === 1);
      el.classList.toggle('ax', v === 2);
      const hasFrog = !!el.firstChild;
      if (v === 3 && !hasFrog) el.innerHTML = `<img src="${pieceSrc(piece)}" alt="frog">`;
      if (v !== 3 && hasFrog) el.innerHTML = '';
    }
    $('hearts').innerHTML = '♥'.repeat(g.hearts) + `<i>${'♥'.repeat(MAX_HEARTS - g.hearts)}</i>`;
    $('hintBtn').disabled = g.done || g.hearts < 2;
  }

  // ---------- tapping and dragging ----------
  function hookBoard(board) {
    let drag = null;
    const cellAt = (x, y) => { const el = document.elementFromPoint(x, y); const c = el && el.closest && el.closest('.c'); return c && board.contains(c) ? +c.dataset.i : -1; };
    board.addEventListener('pointerdown', e => {
      if (g.done || drag) return;
      const i = cellAt(e.clientX, e.clientY); if (i < 0) return;
      e.preventDefault();
      drag = { id: e.pointerId, start: i, last: i, mode: null };
      try { board.setPointerCapture(e.pointerId); } catch (err) { /* moves still reach the board */ }
    });
    board.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const i = cellAt(e.clientX, e.clientY);
      if (i < 0 || i === drag.last) return;
      if (!drag.mode) {
        const v = g.cells[drag.start];
        drag.mode = v === 0 ? 'mark' : (v === 3 ? 'none' : 'clear');
        pushUndo();
        paint(drag.start, drag.mode);
      }
      drag.last = i;
      paint(i, drag.mode);
      render();
    });
    const end = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null;
      if (e.type === 'pointerup' && !d.mode) tap(d.start);
    };
    board.addEventListener('pointerup', end);
    board.addEventListener('pointercancel', end);
    board.addEventListener('contextmenu', e => e.preventDefault());
  }
  function paint(i, mode) {
    if (mode === 'mark' && g.cells[i] === 0) g.cells[i] = 1;
    else if (mode === 'clear' && (g.cells[i] === 1 || g.cells[i] === 2)) g.cells[i] = 0;
  }
  function pushUndo() { g.undo.push(g.cells.slice()); if (g.undo.length > 300) g.undo.shift(); }
  function undo() { if (g.done || !g.undo.length) return; g.cells = g.undo.pop(); render(); }

  function tap(i) {
    if (g.done) return;
    const v = g.cells[i];
    if (v === 3 || v === 2) return;            // a frog is right for sure; an auto ✕ is wrong for sure
    pushUndo();
    if (v === 0) g.cells[i] = 1;
    else placeFrog(i);
    render();
  }

  function placeFrog(i, fromHint) {
    const y = Math.floor(i / N), x = i % N;
    if (g.sol[y] !== x) {
      g.hearts--;
      g.cells[i] = 1;
      const el = $('board').children[i];
      el.classList.remove('bad'); void el.offsetWidth; el.classList.add('bad');
      if (g.hearts <= 0) { g.done = true; render(); setTimeout(lose, 450); }
      return;
    }
    g.cells[i] = 3;
    if (autoX || fromHint) {
      for (let k = 0; k < 100; k++) {
        if (g.cells[k] !== 0) continue;
        const ky = Math.floor(k / N), kx = k % N;
        if (ky === y || kx === x || g.reg[k] === g.reg[i] || (Math.abs(ky - y) <= 1 && Math.abs(kx - x) <= 1)) g.cells[k] = 2;
      }
    }
    if (g.cells.filter(v => v === 3).length === N) { g.done = true; render(); setTimeout(win, 300); }
  }

  // a hint places the frog of the patch with the fewest open cells (costs a heart)
  function hint() {
    if (g.done) return;
    if (g.hearts < 2) return modal(`<p>${esc(L().hintNo)}</p><div class="btns"><button class="btn" type="button" data-close>${esc(L().ok)}</button></div>`);
    let bestRow = -1, bestOpen = 1e9;
    for (let y = 0; y < N; y++) {
      const i = y * N + g.sol[y];
      if (g.cells[i] === 3) continue;
      const R = g.reg[i];
      const open = g.cells.filter((v, k) => g.reg[k] === R && v === 0).length;
      if (open < bestOpen) { bestOpen = open; bestRow = y; }
    }
    if (bestRow < 0) return;
    pushUndo();
    g.hearts--;
    const i = bestRow * N + g.sol[bestRow];
    placeFrog(i, true);
    render();
    const el = $('board').children[i]; el.classList.add('hint'); setTimeout(() => el.classList.remove('hint'), 2100);
  }

  // ---------- clock (counts only while the page is visible and no pop-up is open) ----------
  let clockOn = false, clockPaused = false, lastTick = 0, timer = null;
  function startClock() { stopClock(); clockOn = true; clockPaused = false; lastTick = performance.now(); timer = setInterval(tick, 250); }
  function stopClock() { clockOn = false; if (timer) clearInterval(timer); timer = null; }
  function pauseClock() { if (clockOn) { tick(); clockPaused = true; } }
  function resumeClock() { if (clockOn) { clockPaused = false; lastTick = performance.now(); } }
  function tick() {
    const now = performance.now();
    if (clockOn && !clockPaused && !g.done && !document.hidden) g.secs += (now - lastTick) / 1000;
    lastTick = now;
    if ($('clock')) $('clock').textContent = fmt(g.secs);
  }
  document.addEventListener('visibilitychange', () => { lastTick = performance.now(); });

  // ---------- win / lose ----------
  function win() {
    stopClock();
    $('board').classList.add('won');
    const T = L(), lv = g.lv, secs = Math.max(1, Math.round(g.secs * 10) / 10), h = g.hearts;
    const sc = score(lv, secs, h), speed = Math.max(0, 150 - Math.floor(secs / 2));
    const oldBest = prog.best[lv];
    // guests (and members, until the server answers) keep their progress on this device
    if (oldBest == null || sc > oldBest) prog.best[lv] = sc;
    prog.max = Math.max(prog.max, lv);
    saveLocal(); showStats();
    const next = lv < COUNT;
    modal(`<h2>🐸 ${esc(T.clear(lv))}</h2>
      <table class="sc">
        <tr><td>${esc(T.time)}</td><td class="r">${fmt(secs)}</td><td class="r">+${speed}</td></tr>
        <tr><td>${esc(T.heartsLeft)}</td><td class="r">${'♥'.repeat(h)}</td><td class="r">+${50 * h}</td></tr>
        <tr><td>${esc(T.base)}</td><td></td><td class="r">+${100 + lv}</td></tr>
        <tr class="tot"><td>${esc(T.total)}</td><td></td><td class="r">${sc}</td></tr>
      </table>
      ${oldBest != null && sc > oldBest ? `<p style="color:var(--gold)">${esc(T.newBest)}</p>` : ''}
      <p id="saveMsg" class="hint">${esc(isGuest ? T.guestNote : T.saving)}</p>
      <div class="btns">
        <button class="btn ghost" type="button" id="wMenu">${esc(T.toMenu)}</button>
        <button class="btn ghost" type="button" id="wAgain">${esc(T.again)}</button>
        ${next ? `<button class="btn gold" type="button" id="wNext">${esc(T.next)}</button>` : ''}
      </div>`);
    $('wMenu').onclick = () => { closeModal(); showMenu(); };
    $('wAgain').onclick = () => { closeModal(); startLevel(lv); };
    if (next) $('wNext').onclick = () => { closeModal(); startLevel(lv + 1); };
    if (!isGuest) saveClear(lv, secs, h);
  }

  async function saveClear(lv, secs, h) {
    const T = L();
    try {
      const rows = await rpc('record_fruck_clear', { p_level: lv, p_time: secs, p_hearts: h });
      const r = rows && rows[0];
      if (r) {
        prog.best[lv] = Math.max(+r.best_score || 0, prog.best[lv] || 0);
        prog.max = Math.max(prog.max, +r.max_level || 0);
        saveLocal(); showStats();
        if ($('saveMsg')) $('saveMsg').textContent = L().saved(r.best_score, r.total_score);
      }
    } catch (e) {
      if ($('saveMsg')) $('saveMsg').textContent = T.saveFail + (e.message || e);
    }
  }

  function lose() {
    stopClock();
    const T = L();
    modal(`<h2>💔 ${esc(T.lost)}</h2><p>${esc(T.lostBody)}</p>
      <div class="btns"><button class="btn ghost" type="button" id="lMenu">${esc(T.toMenu)}</button>
      <button class="btn gold" type="button" id="lRetry">${esc(T.retry)}</button></div>`);
    $('lMenu').onclick = () => { closeModal(); showMenu(); };
    $('lRetry').onclick = () => { closeModal(); startLevel(g.lv); };
  }

  // ================== leaderboard ==================
  let lbTab = 'level';
  async function loadLeaderboard() {
    const T = L(), body = $('lbBody');
    body.innerHTML = `<p class="hint">${esc(T.loading)}</p>`;
    const mine = n => n && n.toLowerCase() === me.game_name.toLowerCase() ? ' class="me"' : '';
    const day = d => { try { return new Date(d).toLocaleDateString(lang === 'ko' ? 'ko-KR' : 'en-GB', { month: 'short', day: 'numeric' }); } catch (e) { return ''; } };
    try {
      const rows = await rpc(lbTab === 'level' ? 'fruck_top_level' : 'fruck_top_score');
      body.innerHTML = rows.length ? `<table class="lb">${rows.map((r, i) => lbTab === 'level'
        ? `<tr${mine(r.game_name)}><td>${i + 1}</td><td>${esc(r.game_name)}</td><td class="d">${esc(day(r.reached_at))}</td><td class="r">${r.total_score} ${esc(T.pts)}</td><td class="r"><b>${esc(T.lvShort)} ${r.max_level}</b></td></tr>`
        : `<tr${mine(r.game_name)}><td>${i + 1}</td><td>${esc(r.game_name)}</td><td class="d">${esc(day(r.reached_at))}</td><td class="r">${esc(T.lvShort)} ${r.max_level}</td><td class="r"><b>${r.total_score} ${esc(T.pts)}</b></td></tr>`
      ).join('')}</table>` : `<p class="hint">${esc(T.empty)}</p>`;
    } catch (e) { body.innerHTML = `<p class="hint">${esc(T.loadFail)}${esc(e.message || e)}</p>`; }
  }
  $('lbBtn').onclick = () => { $('lb').hidden = false; pauseClock(); loadLeaderboard(); };
  const closeLb = () => { $('lb').hidden = true; if ($('modal').hidden) resumeClock(); };
  $('lbClose').onclick = closeLb;
  $('lb').addEventListener('click', e => { if (e.target.id === 'lb') closeLb(); });
  document.querySelectorAll('#lb .tabs .btn').forEach(b => b.onclick = () => {
    lbTab = b.dataset.tab;
    document.querySelectorAll('#lb .tabs .btn').forEach(x => x.classList.toggle('on', x === b));
    loadLeaderboard();
  });
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!$('lb').hidden) closeLb();
  });

  // ================== language ==================
  function applyLang() {
    const T = L();
    document.documentElement.lang = lang;
    $('backBtn').textContent = T.back; $('lbBtn').textContent = T.lb; $('langBtn').textContent = T.lang;
    $('lbTitle').textContent = T.lbTitle; $('tabLevel').textContent = T.tabLevel; $('tabScore').textContent = T.tabScore;
    $('lbClose').textContent = T.close; $('lbNote').textContent = T.lbNote;
    showStats();
    if (screen === 'menu') showMenu();
    else if (g) {   // redraw the play screen with the same board
      const keep = g;
      buildBoard(); g = keep; render();
    }
    if (!$('lb').hidden) loadLeaderboard();
  }
  $('langBtn').onclick = () => {
    lang = lang === 'en' ? 'ko' : 'en';
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* private mode */ }
    applyLang();
  };

  // ================== start ==================
  page = Math.floor(Math.min(prog.max, COUNT - 1) / PAGE);
  applyLang();
  if (!isGuest) {
    try {
      const rows = await rpc('my_fruck_levels');
      const best = {};
      let max = 0;
      for (const r of rows) { best[r.level] = +r.best_score; max = Math.max(max, +r.level); }
      prog = { max, best };   // the server is the record for members
      saveLocal();
      statsOk = true;
      if (screen === 'menu') { page = Math.floor(Math.min(prog.max, COUNT - 1) / PAGE); showMenu(); }
    } catch (e) { console.warn(e); statsOk = false; }
    showStats();
  }
  // test hook for local checks (file:// only)
  if (location.protocol === 'file:') window.__fruck = { get g() { return g; }, startLevel, tap, hint, undo, showMenu, get prog() { return prog; } };
})();
