// VALP Town - 🔤 Word Pond / 오늘의 단어 (2026-12-20)
//   Guess the same 5-letter English word as everyone else today. 6 tries.
//   A new word every day at 0:00 UTC (= 9 AM in Korea). Word list: js/word_words.js (tools/word/make_words.py).
//   Colors: gold star = right letter in the right place, blue drop = in the word but another place,
//           grey pebble = not in the word. Share text uses ⭐ 💧 🪨.
//   💡 hint shows the Korean meaning (marked with 💡 in the shared result). Practice mode: random words, no stats.
//   Saved on this device only (no server):
//     valp_word_day     { day, guesses: [], hint }      today's game (so a reload keeps your progress)
//     valp_word_stats   { played, wins, streak, maxStreak, lastWinDay, lastDoneDay, dist: [1..6 counts] }
//     valp_best_word    best streak as text (e.g. "🔥3"), shown on the Arcade card
(() => {
  const T = (k, v) => VALPLang.t(k, v);
  VALPLang.add({
    en: {
      'wd.back': '⬅ Town', 'wd.arcade': '🕹️', 'wd.title': '🔤 Word Pond',
      'wd.sub': 'Word of the Day <b>#{n}</b> · 🔥 streak {s}', 'wd.subPractice': '<b>Practice</b> · random word, no streak',
      'wd.howTitle': 'How to play',
      'wd.how1': 'Guess today\'s secret <b>5-letter English word</b> in 6 tries. Everyone in VALP Town gets the same word!',
      'wd.how2': 'Type a real word and press <b>ENTER</b>. The stones change color:',
      'wd.howHit': '<b>⭐ Gold</b>: right letter, right place.', 'wd.howNear': '<b>💧 Blue</b>: the letter is in the word, but in another place.',
      'wd.howMiss': '<b>🪨 Grey</b>: the letter is not in the word.',
      'wd.how3': 'Stuck? Press <b>💡 Hint</b> to see the Korean meaning. A new word comes every day at 9 AM (Korea).',
      'wd.howSmall': 'Your record stays on this device. Win every day to grow your 🔥 streak!',
      'wd.hint': '💡 Hint (Korean meaning)', 'wd.hintShown': '💡 Meaning: {ko}',
      'wd.short': 'Fill all 5 letters first', 'wd.notWord': 'Not in the word list. Try another word!',
      'wd.win1': '🐸 Genius frog!', 'wd.win2': '🌟 Amazing!', 'wd.win3': '🎉 Great job!', 'wd.win4': '👍 Well done!', 'wd.win5': '😅 Phew, got it!', 'wd.win6': '😮 Just in time!',
      'wd.lose': '🥲 So close! The word was', 'wd.winTitle': 'You got it in {n}!', 'wd.loseTitle': 'Better luck tomorrow',
      'wd.played': 'Played', 'wd.winPct': 'Win %', 'wd.streak': 'Streak', 'wd.maxStreak': 'Best streak', 'wd.dist': 'How many tries',
      'wd.next': 'Next word in', 'wd.newReady': 'A new word is ready!', 'wd.share': '📋 Copy result', 'wd.practice': '🎲 Practice word',
      'wd.newPractice': '🎲 Another word', 'wd.backDaily': '📅 Today\'s word', 'wd.close': 'Close',
      'wd.copied': 'Copied! Paste it in the chat.', 'wd.copyFail': 'Could not copy. Text:\n{text}',
      'wd.shareHead': '🔤 VALP Town Word #{n} {score}', 'wd.practiceTag': 'practice', 'wd.done': 'Today\'s word is done. See you tomorrow!'
    },
    ko: {
      'wd.back': '⬅ 마을', 'wd.arcade': '🕹️', 'wd.title': '🔤 단어 연못',
      'wd.sub': '오늘의 단어 <b>#{n}</b> · 🔥 {s}일 연속', 'wd.subPractice': '<b>연습</b> · 랜덤 단어, 기록 없음',
      'wd.howTitle': '하는 방법',
      'wd.how1': '오늘의 비밀 <b>영어 5글자 단어</b>를 6번 안에 맞혀요. 발프타운 모두가 같은 단어예요!',
      'wd.how2': '진짜 영어 단어를 쓰고 <b>ENTER</b>를 눌러요. 돌 색깔이 바뀌어요:',
      'wd.howHit': '<b>⭐ 금색</b>: 글자도 자리도 맞아요.', 'wd.howNear': '<b>💧 파란색</b>: 단어에 있는 글자지만 자리가 달라요.',
      'wd.howMiss': '<b>🪨 회색</b>: 단어에 없는 글자예요.',
      'wd.how3': '막히면 <b>💡 힌트</b>를 눌러 한국어 뜻을 봐요. 새 단어는 매일 오전 9시(한국)에 나와요.',
      'wd.howSmall': '기록은 이 기기에 저장돼요. 매일 맞혀서 🔥 연속 기록을 키워 보세요!',
      'wd.hint': '💡 힌트 (한국어 뜻)', 'wd.hintShown': '💡 뜻: {ko}',
      'wd.short': '5글자를 모두 채워요', 'wd.notWord': '단어 목록에 없어요. 다른 단어를 써 보세요!',
      'wd.win1': '🐸 천재 개구리!', 'wd.win2': '🌟 대단해요!', 'wd.win3': '🎉 멋져요!', 'wd.win4': '👍 잘했어요!', 'wd.win5': '😅 휴, 성공!', 'wd.win6': '😮 아슬아슬 성공!',
      'wd.lose': '🥲 아깝다! 정답은', 'wd.winTitle': '{n}번 만에 맞혔어요!', 'wd.loseTitle': '내일 다시 도전해요',
      'wd.played': '플레이', 'wd.winPct': '성공률', 'wd.streak': '연속', 'wd.maxStreak': '최고 연속', 'wd.dist': '몇 번 만에 맞혔나',
      'wd.next': '다음 단어까지', 'wd.newReady': '새 단어가 나왔어요!', 'wd.share': '📋 결과 복사', 'wd.practice': '🎲 연습 단어',
      'wd.newPractice': '🎲 다른 단어', 'wd.backDaily': '📅 오늘의 단어', 'wd.close': '닫기',
      'wd.copied': '복사했어요! 채팅에 붙여넣기 하세요.', 'wd.copyFail': '복사하지 못했어요. 내용:\n{text}',
      'wd.shareHead': '🔤 발프타운 오늘의 단어 #{n} {score}', 'wd.practiceTag': '연습', 'wd.done': '오늘의 단어 끝! 내일 또 만나요!'
    }
  });

  const LEN = 5, TRIES = 6;
  const EPOCH = Date.UTC(2026, 11, 20);   // puzzle #1 = 2026-12-20 (UTC)
  const SITE = 'https://gudtjr8989.github.io/valp-town/word.html';
  const ANSWERS = VALPWords.ANSWERS, ALLOWED = VALPWords.ALLOWED, NWORDS = ALLOWED.length / LEN;
  const $ = id => document.getElementById(id);
  const buzz = ms => { if (window.VALPTouch) VALPTouch.buzz(ms); };
  const load = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const dayIndex = () => Math.floor((Date.now() - EPOCH) / 864e5);
  const entry = i => { const [w, ko] = ANSWERS[((i % ANSWERS.length) + ANSWERS.length) % ANSWERS.length].split('|'); return { w, ko }; };

  function isWord(w) {   // binary search in the sorted 5-letter string
    let lo = 0, hi = NWORDS - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1, m = ALLOWED.substr(mid * LEN, LEN);
      if (m === w) return true;
      if (m < w) lo = mid + 1; else hi = mid - 1;
    }
    return ANSWERS.some(a => a.startsWith(w + '|'));
  }
  // 'hit' | 'near' | 'miss' for each letter; repeated letters are counted fairly
  function score(guess, ans) {
    const res = Array(LEN).fill('miss'), left = {};
    for (let i = 0; i < LEN; i++) { if (guess[i] === ans[i]) res[i] = 'hit'; else left[ans[i]] = (left[ans[i]] || 0) + 1; }
    for (let i = 0; i < LEN; i++) if (res[i] !== 'hit' && left[guess[i]] > 0) { res[i] = 'near'; left[guess[i]]--; }
    return res;
  }

  // ---------- stats ----------
  function stats() {
    const s = Object.assign({ played: 0, wins: 0, streak: 0, maxStreak: 0, lastWinDay: -99, lastDoneDay: -99, dist: [0, 0, 0, 0, 0, 0] }, load('valp_word_stats', {}));
    if (s.lastWinDay < dayIndex() - 1) s.streak = 0;   // missed a day
    return s;
  }
  function record(win, tries, day) {
    const s = stats();
    if (s.lastDoneDay === day) return s;     // already counted
    s.played++; s.lastDoneDay = day;
    if (win) {
      s.wins++; s.dist[tries - 1]++;
      s.streak = s.lastWinDay === day - 1 ? s.streak + 1 : 1; s.lastWinDay = day;
      s.maxStreak = Math.max(s.maxStreak, s.streak);
    } else s.streak = 0;
    save('valp_word_stats', s);
    if (s.maxStreak > 0) { try { localStorage.setItem('valp_best_word', '🔥' + s.maxStreak); } catch (e) { /* private mode */ } }
    return s;
  }

  // ---------- game state ----------
  let mode = 'daily', day = 0, ans = '', ko = '', guesses = [], cur = '', hint = false, busy = false, over = false, won = false;

  function startDaily() {
    mode = 'daily'; day = dayIndex(); ({ w: ans, ko } = entry(day));
    const saved = load('valp_word_day', null);
    if (saved && saved.day === day && Array.isArray(saved.guesses)) { guesses = saved.guesses.slice(0, TRIES); hint = !!saved.hint; }
    else { guesses = []; hint = false; }
    cur = ''; busy = false; finishCheck(false);
    paintAll();
    if (over) setTimeout(openResult, 500);
    else if (!load('valp_word_seen', false)) { save('valp_word_seen', true); openHelp(); }
  }
  function startPractice() {
    mode = 'practice'; let i;
    do { i = Math.floor(Math.random() * ANSWERS.length); } while (ANSWERS.length > 1 && entry(i).w === entry(dayIndex()).w);
    ({ w: ans, ko } = entry(i)); guesses = []; cur = ''; hint = false; busy = false; over = false; won = false;
    closeAll(); paintAll(); msg('');
  }
  function persist() { if (mode === 'daily') save('valp_word_day', { day, guesses, hint }); }
  function finishCheck() {
    won = guesses.includes(ans); over = won || guesses.length >= TRIES;
  }

  // ---------- drawing ----------
  const board = $('board');
  function paintBoard() {
    board.innerHTML = '';
    for (let r = 0; r < TRIES; r++) {
      const row = document.createElement('div'); row.className = 'row';
      const g = guesses[r], sc = g ? score(g, ans) : null;
      for (let c = 0; c < LEN; c++) {
        const t = document.createElement('div'); t.className = 'tile';
        if (g) { t.textContent = g[c]; t.classList.add(sc[c]); }
        else if (r === guesses.length && !over && cur[c]) { t.textContent = cur[c]; t.classList.add('full'); }
        row.appendChild(t);
      }
      board.appendChild(row);
    }
  }
  const KEYROWS = ['qwertyuiop', 'asdfghjkl', '>zxcvbnm<'];
  function paintKeys() {
    const best = {}, rank = { miss: 1, near: 2, hit: 3 };
    for (const g of guesses) score(g, ans).forEach((s, i) => { if (!best[g[i]] || rank[s] > rank[best[g[i]]]) best[g[i]] = s; });
    $('keys').innerHTML = KEYROWS.map(r => `<div class="krow">${[...r].map(k => {
      if (k === '>') return '<button class="key wide" type="button" data-k="enter">ENTER</button>';
      if (k === '<') return '<button class="key wide" type="button" data-k="back" aria-label="Backspace">⌫</button>';
      return `<button class="key ${best[k] || ''}" type="button" data-k="${k}">${k}</button>`;
    }).join('')}</div>`).join('');
  }
  function paintTop() {
    $('sub').innerHTML = mode === 'daily' ? T('wd.sub', { n: day + 1, s: stats().streak }) : T('wd.subPractice');
    const hl = $('hintLine');
    if (hint || over) hl.textContent = T('wd.hintShown', { ko });
    else hl.innerHTML = `<button class="btn ghost" type="button" id="hintBtn" style="margin:0;padding:2px 10px;font-size:13px">${T('wd.hint')}</button>`;
    const hb = $('hintBtn');
    if (hb) hb.onclick = () => { hint = true; persist(); paintTop(); buzz(10); };
  }
  function paintAll() { paintTop(); paintBoard(); paintKeys(); }
  let msgTimer = null;
  function msg(text, ms) { clearTimeout(msgTimer); $('msg').textContent = text; if (ms) msgTimer = setTimeout(() => { $('msg').textContent = ''; }, ms); }

  // ---------- input ----------
  function press(k) {
    if (busy || over || !$('help').hidden || !$('result').hidden) return;
    if (k === 'enter') return submit();
    if (k === 'back') { cur = cur.slice(0, -1); paintBoard(); return; }
    if (/^[a-z]$/.test(k) && cur.length < LEN) { cur += k; buzz(6); paintBoard(); }
  }
  function submit() {
    const row = board.children[guesses.length];
    if (cur.length < LEN) return bad(row, T('wd.short'));
    if (!isWord(cur)) return bad(row, T('wd.notWord'));
    const g = cur; guesses.push(g); cur = ''; persist(); busy = true;
    const sc = score(g, ans), tiles = [...row.children];
    tiles.forEach((t, i) => setTimeout(() => {
      t.classList.add('flip');
      setTimeout(() => { t.classList.remove('full'); t.classList.add(sc[i]); }, 250);
    }, i * 220));
    setTimeout(() => {
      busy = false; finishCheck(); paintKeys();
      if (won) {
        tiles.forEach((t, i) => setTimeout(() => { t.classList.remove('flip'); t.classList.add('jump'); }, i * 90));
        buzz(40); msg(T('wd.win' + guesses.length));
      } else if (over) { msg(`${T('wd.lose')} ${ans.toUpperCase()}`); buzz(80); }
      if (over) {
        if (mode === 'daily') record(won, guesses.length, day);
        paintTop(); setTimeout(openResult, 1400);
      }
    }, LEN * 220 + 350);
  }
  function bad(row, text) {
    msg(text, 1800); buzz(60);
    row.classList.remove('shake'); void row.offsetWidth; row.classList.add('shake');
  }
  $('keys').addEventListener('click', e => { const b = e.target.closest('.key'); if (b) press(b.dataset.k); });
  window.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') { closeAll(); return; }
    if (e.key === 'Enter') { e.preventDefault(); if (e.target.closest && e.target.closest('button')) e.target.blur(); press('enter'); }
    else if (e.key === 'Backspace') { e.preventDefault(); press('back'); }
    else if (/^[a-zA-Z]$/.test(e.key)) press(e.key.toLowerCase());
  });

  // ---------- windows ----------
  function closeAll() { $('help').hidden = true; $('result').hidden = true; clearInterval(clockTimer); }
  document.querySelectorAll('[data-close]').forEach(b => { b.onclick = closeAll; });
  document.querySelectorAll('.overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o) closeAll(); }));
  const exTiles = (word, cls) => `<div class="ex">${[...word].map((c, i) => `<div class="tile ${i === cls[0] ? cls[1] : ''}">${c}</div>`).join('')}</div>`;
  function openHelp() {
    $('helpBody').innerHTML = `<p>${T('wd.how1')}</p><p>${T('wd.how2')}</p>
      ${exTiles('frogs', [0, 'hit'])}<p>${T('wd.howHit')}</p>
      ${exTiles('lemon', [2, 'near'])}<p>${T('wd.howNear')}</p>
      ${exTiles('stone', [3, 'miss'])}<p>${T('wd.howMiss')}</p>
      <p>${T('wd.how3')}</p><p><small>${T('wd.howSmall')}</small></p>`;
    $('help').hidden = false;
  }
  $('helpBtn').onclick = openHelp;
  $('statBtn').onclick = () => openResult();

  let clockTimer = null;
  function untilNext() {
    const ms = EPOCH + (dayIndex() + 1) * 864e5 - Date.now(), s = Math.max(0, Math.floor(ms / 1000));
    return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(v => String(v).padStart(2, '0')).join(':');
  }
  function shareText() {
    const grid = guesses.map(g => score(g, ans).map(s => s === 'hit' ? '⭐' : s === 'near' ? '💧' : '🪨').join('')).join('\n');
    const sc = `${won ? guesses.length : 'X'}/${TRIES}${hint ? ' 💡' : ''}`;
    const head = mode === 'daily' ? T('wd.shareHead', { n: day + 1, score: sc }) : `🔤 VALP Town (${T('wd.practiceTag')}) ${sc}`;
    return `${head}\n${grid}\n${SITE}`;
  }
  function openResult() {
    const s = stats(), showGame = over;
    let html = '';
    if (showGame) {
      html += `<h2>${won ? T('wd.winTitle', { n: guesses.length }) : T('wd.loseTitle')}${mode === 'practice' ? `<span class="tag">${T('wd.practiceTag')}</span>` : ''}</h2>
        <div class="answer"><div class="pic"></div><div class="w">${ans}</div><div class="ko">${ko}</div></div>`;
    } else html += `<h2>📊 ${T('wd.title')}</h2>`;
    html += `<div class="stats"><div><b>${s.played}</b><span>${T('wd.played')}</span></div>
      <div><b>${s.played ? Math.round(s.wins / s.played * 100) : 0}</b><span>${T('wd.winPct')}</span></div>
      <div><b>${s.streak}</b><span>${T('wd.streak')}</span></div><div><b>${s.maxStreak}</b><span>${T('wd.maxStreak')}</span></div></div>`;
    const mx = Math.max(1, ...s.dist), mine = mode === 'daily' && won ? guesses.length : 0;
    html += `<h3 style="margin:8px 0 2px;font-size:14px;color:var(--gold)">${T('wd.dist')}</h3><div class="dist">${s.dist.map((v, i) =>
      `<div class="dr"><span>${i + 1}</span><span class="bar ${mine === i + 1 ? 'me' : ''}" style="width:${8 + v / mx * 80}%">${v}</span></div>`).join('')}</div>`;
    if (mode === 'daily') html += `<div class="next" id="nextLine">${T('wd.next')} <b id="clock">${untilNext()}</b></div>`;
    $('resBody').innerHTML = html;
    const btns = [];
    if (showGame) btns.push(`<button class="btn gold" type="button" id="shareBtn">${T('wd.share')}</button>`);
    btns.push(mode === 'daily' ? `<button class="btn" type="button" id="pracBtn">${T('wd.practice')}</button>`
      : `<button class="btn" type="button" id="pracBtn">${T('wd.newPractice')}</button><button class="btn ghost" type="button" id="dailyBtn">${T('wd.backDaily')}</button>`);
    $('resBtns').innerHTML = btns.join('');
    $('copyMsg').textContent = '';
    if ($('shareBtn')) $('shareBtn').onclick = async () => {
      const text = shareText();
      try { await navigator.clipboard.writeText(text); $('copyMsg').textContent = T('wd.copied'); }
      catch (e) { $('copyMsg').textContent = T('wd.copyFail', { text }); }
    };
    $('pracBtn').onclick = startPractice;
    if ($('dailyBtn')) $('dailyBtn').onclick = () => { closeAll(); startDaily(); };
    $('result').hidden = false;
    clearInterval(clockTimer);
    if (mode === 'daily') clockTimer = setInterval(() => {
      if (dayIndex() !== day) { clearInterval(clockTimer); $('nextLine').innerHTML = `<b>${T('wd.newReady')}</b>`;
        $('resBtns').insertAdjacentHTML('afterbegin', `<button class="btn gold" type="button" id="newDayBtn">📅 #${dayIndex() + 1}</button>`);
        $('newDayBtn').onclick = () => { closeAll(); startDaily(); }; return; }
      const c = $('clock'); if (c) c.textContent = untilNext();
    }, 1000);
  }

  VALPLang.onChange(() => { paintTop(); if (!$('help').hidden) openHelp(); if (!$('result').hidden) openResult(); });
  startDaily();
  if (over && mode === 'daily') msg(T('wd.done'));
})();
