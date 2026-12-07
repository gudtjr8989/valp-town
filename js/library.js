// VALP Library: pick a subject, then a chapter, then study its notes or take an O/X quiz.
// Subjects are data files (js/library_<id>.js) that set window.LIBRARY_<ID>.
(async () => {
  const $ = id => document.getElementById(id);
  let me = null;
  try { me = window.VALP ? await VALP.getPlayer() : null; } catch { me = null; }
  if (!me && location.protocol !== 'file:') { location.replace('login.html'); return; }   // a local file is for testing

  const SUBJECTS = [window.LIBRARY_BIO].filter(Boolean);
  const QUIZ_LEN = 10;
  const view = $('view');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');          // **bold** in the notes
  const bestKey = (sub, ch) => `valp_lib_best_${sub.id}_${ch.no}`;
  const getBest = (sub, ch) => +localStorage.getItem(bestKey(sub, ch)) || 0;
  const top = () => scrollTo(0, 0);

  // ---------- screens ----------
  function showSubjects() {
    if (SUBJECTS.length === 1) return showChapters(SUBJECTS[0]);
    view.innerHTML = '<div class="box"><h2>과목</h2><div class="list" id="subs"></div></div>';
    SUBJECTS.forEach(sub => {
      const b = document.createElement('button'); b.className = 'item'; b.type = 'button';
      b.innerHTML = `<span class="ic">${sub.icon}</span><span class="t">${esc(sub.title)}<span class="s">${sub.chapters.length}개 단원</span></span>`;
      b.onclick = () => showChapters(sub);
      $('subs').appendChild(b);
    });
    top();
  }
  function showChapters(sub) {
    view.innerHTML = `<div class="box"><h2>${sub.icon} ${esc(sub.title)}</h2>
      <p class="hint">단원을 골라 공부하고 OX 퀴즈를 풀어 보세요.</p><div class="list" id="chs"></div></div>`;
    sub.chapters.forEach(ch => {
      const best = getBest(sub, ch);
      const b = document.createElement('button'); b.className = 'item'; b.type = 'button';
      b.innerHTML = `<span class="no">${String(ch.no).padStart(2, '0')}</span><span class="t">${esc(ch.title)}
        <span class="s">정리 ${ch.notes.length}개 · OX ${ch.ox.length}문제${best ? ` · 최고 ${best}/${Math.min(QUIZ_LEN, ch.ox.length)}` : ''}</span></span>`;
      b.onclick = () => showChapter(sub, ch);
      $('chs').appendChild(b);
    });
    if (SUBJECTS.length > 1) addBack(view.firstChild, '과목 목록', showSubjects);
    top();
  }
  function showChapter(sub, ch) {
    const best = getBest(sub, ch);
    view.innerHTML = `<p class="crumb">${esc(sub.title)} › ${ch.no}단원</p>
      <div class="box"><h2>${String(ch.no).padStart(2, '0')} ${esc(ch.title)}</h2>
      <p class="hint">정리를 먼저 읽고 OX 퀴즈로 확인해 보세요.${best ? ` 내 최고 점수: <b>${best}/${Math.min(QUIZ_LEN, ch.ox.length)}</b>` : ''}</p>
      <div class="modes"><button class="btn gold" type="button" id="goNotes">📖 공부하기</button><button class="btn green" type="button" id="goQuiz">⭕❌ OX 퀴즈</button></div></div>`;
    $('goNotes').onclick = () => showNotes(sub, ch);
    $('goQuiz').onclick = () => startQuiz(sub, ch);
    addBack(view, '단원 목록', () => showChapters(sub));
    top();
  }
  // ---------- the notes as a book ----------
  // The notes are cut into pages that fit the page size (measured), then shown one page at a time.
  // Turning a page: a copy of the page (the "leaf") swings over from the spine like paper.
  let book = null;                                   // { sub, ch, pages: [html], i, busy }
  let fontsReady = false;
  const PAD = n => String(n).padStart(2, '0');
  function showNotes(sub, ch, at = 0) {
    view.innerHTML = `<p class="crumb">${esc(sub.title)} › ${ch.no}단원 › 공부하기</p>
      <div class="book" id="book"><div class="page" id="pgUnder"></div>
        <div class="leaf" id="leaf" hidden><div class="page front"></div><div class="page back"></div></div></div>
      <div class="bookbar"><button class="btn ghost" type="button" id="pgPrev">◀ 이전</button><span id="pgNum"></span><button class="btn gold" type="button" id="pgNext">다음 ▶</button></div>
      <div class="row"><button class="btn green" type="button" id="toQuiz">⭕❌ OX 퀴즈 풀기</button><button class="btn ghost" type="button" id="toCh">단원으로</button></div>`;
    book = { sub, ch, pages: paginate(sub, ch), i: 0, busy: false, w: $('book').clientWidth, h: $('book').clientHeight };
    book.i = Math.max(0, Math.min(at, book.pages.length - 1));
    $('pgUnder').innerHTML = book.pages[book.i];
    $('pgPrev').onclick = () => turn(-1);
    $('pgNext').onclick = () => turn(1);
    $('toQuiz').onclick = () => startQuiz(sub, ch);
    $('toCh').onclick = () => showChapter(sub, ch);
    // buttons inside the pages (cover / last page)
    $('book').addEventListener('click', e => {
      const act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'quiz') startQuiz(sub, ch);
      else if (act.dataset.act === 'first') { book.i = 0; $('pgUnder').innerHTML = book.pages[0]; updateBar(); }
      else if (act.dataset.act === 'next') turn(1);
    });
    // swipe left / right to turn
    let sx = null;
    $('book').addEventListener('pointerdown', e => { sx = e.clientX; });
    $('book').addEventListener('pointerup', e => {
      if (sx === null) return;
      const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50) turn(dx < 0 ? 1 : -1);
    });
    updateBar();
    top();
    // the pixel font may still be loading: measure again once it is ready
    if (document.fonts && !fontsReady) {
      const b = book;
      Promise.all(['15px Galmuri11', 'bold 15px Galmuri11', 'bold 18px Galmuri11'].map(f => document.fonts.load(f, '가A').catch(() => null)))
        .then(() => document.fonts.ready)
        .then(() => { fontsReady = true; if (book === b && $('book') && !b.busy) relayout(); });
    }
  }
  function relayout() {
    const frac = book.i / Math.max(1, book.pages.length - 1);
    const { sub, ch } = book, n = paginate(sub, ch).length;
    showNotes(sub, ch, Math.round(frac * (n - 1)));
  }
  function pageHtml(body, n, total, sub, ch) {
    return `<div class="pg-body">${body}</div><div class="pg-foot"><span>${esc(sub.title)} · ${esc(ch.title)}</span><span>${n} / ${total}</span></div>`;
  }
  function paginate(sub, ch) {
    const bodies = [];
    // cover with the table of contents
    bodies.push(`<div class="cover"><div class="cv-sub">${esc(sub.icon)} ${esc(sub.title)}</div><div class="cv-no">${PAD(ch.no)}</div>
      <h2>${esc(ch.title)}</h2><ol>${ch.notes.map(n => `<li>${esc(n.h)}</li>`).join('')}</ol>
      <p class="tip">▶ 다음 버튼, ← → 키, 또는 옆으로 밀어서 넘겨요.</p></div>`);
    // measure on a hidden page of the same size
    const m = document.createElement('div'); m.className = 'page'; m.style.visibility = 'hidden';
    m.innerHTML = pageHtml('', 1, 1, sub, ch);
    $('book').appendChild(m);
    const body = m.querySelector('.pg-body');
    const fits = () => body.scrollHeight <= body.clientHeight + 1;
    let ul = null;
    const newPage = () => { if (body.innerHTML) bodies.push(body.innerHTML); body.innerHTML = ''; ul = null; };
    for (const n of ch.notes) {
      let first = true;
      const head = cont => { const h = document.createElement('h3'); h.innerHTML = esc(n.h) + (cont ? ' <span class="more">(이어서)</span>' : ''); body.appendChild(h); ul = document.createElement('ul'); body.appendChild(ul); };
      head(false);
      if (!fits()) { body.lastChild.remove(); body.lastChild.remove(); newPage(); head(false); }
      for (const line of n.p) {
        const li = document.createElement('li'); li.innerHTML = rich(line); ul.appendChild(li);
        if (!fits()) {
          li.remove();
          if (first) { body.lastChild.remove(); body.lastChild.remove(); newPage(); head(false); }   // keep a heading with its first line
          else { newPage(); head(true); }
          ul.appendChild(li);
        }
        first = false;
      }
    }
    newPage();
    m.remove();
    bodies.push(`<div class="end"><h2>📗 다 읽었어요!</h2><p>이제 OX 퀴즈로 확인해 볼까요?</p>
      <button class="btn green" type="button" data-act="quiz">⭕❌ OX 퀴즈 풀기</button>
      <button class="btn ghost" type="button" data-act="first">처음부터 다시 읽기</button></div>`);
    return bodies.map((b, i) => pageHtml(b, i + 1, bodies.length, sub, ch));
  }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function turn(dir) {
    const b = book;
    if (!b || b.busy || !$('book')) return;
    const to = b.i + dir;
    if (to < 0 || to >= b.pages.length) return;
    const under = $('pgUnder'), leaf = $('leaf'), front = leaf.querySelector('.front');
    if (calm) { b.i = to; under.innerHTML = b.pages[to]; updateBar(); return; }
    b.busy = true;
    leaf.classList.remove('anim');
    if (dir > 0) { front.innerHTML = b.pages[b.i]; under.innerHTML = b.pages[to]; leaf.style.transform = 'rotateY(0deg)'; }   // this page swings away
    else { front.innerHTML = b.pages[to]; leaf.style.transform = 'rotateY(-180deg)'; }                                          // the previous page swings back
    leaf.hidden = false;
    void leaf.offsetWidth;                            // start the transition from the position just set
    leaf.classList.add('anim');
    leaf.style.transform = dir > 0 ? 'rotateY(-180deg)' : 'rotateY(0deg)';
    setTimeout(() => {
      if (book !== b) return;
      b.i = to; under.innerHTML = b.pages[to];
      leaf.hidden = true; leaf.classList.remove('anim'); b.busy = false;
      updateBar();
    }, 680);
    b.i = to; updateBar();
  }
  function updateBar() {
    if (!book || !$('pgNum')) return;
    $('pgNum').textContent = `${book.i + 1} / ${book.pages.length}`;
    $('pgPrev').disabled = book.i === 0;
    $('pgNext').disabled = book.i === book.pages.length - 1;
  }
  // a new screen size: lay the pages out again, staying near the same place
  let resizeT = 0;
  addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      if (!book || !$('book') || book.busy) return;
      // only when the book itself changed size (a phone's address bar does not change it)
      if ($('book').clientWidth === book.w && $('book').clientHeight === book.h) return;
      relayout();
    }, 250);
  });
  function addBack(parent, label, fn) {
    const row = document.createElement('div'); row.className = 'row';
    const b = document.createElement('button'); b.className = 'btn ghost'; b.type = 'button'; b.textContent = '← ' + label; b.onclick = fn;
    row.appendChild(b); parent.appendChild(row);
  }

  // ---------- O/X quiz ----------
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function startQuiz(sub, ch) {
    const qs = shuffle(ch.ox).slice(0, QUIZ_LEN);
    const quiz = { sub, ch, qs, i: 0, right: 0, wrong: [] };
    showQuestion(quiz);
  }
  function showQuestion(quiz) {
    const { qs, i } = quiz, q = qs[i];
    view.innerHTML = `<p class="crumb">${esc(quiz.sub.title)} › ${quiz.ch.no}단원 › OX 퀴즈</p>
      <div class="box"><div class="hint">${i + 1} / ${qs.length} · 맞힌 문제 ${quiz.right}</div>
      <div class="bar"><i style="width:${(i / qs.length) * 100}%"></i></div>
      <p class="q">${esc(q.q)}</p>
      <div class="ox"><button class="btn o" type="button" data-a="1">O</button><button class="btn x" type="button" data-a="0">X</button></div>
      <div id="fb"></div></div>
      <div class="row"><button class="btn ghost" type="button" id="quit">그만하기</button></div>`;
    $('quit').onclick = () => showChapter(quiz.sub, quiz.ch);
    view.querySelectorAll('.ox .btn').forEach(b => b.onclick = () => answer(quiz, b.dataset.a === '1', b));
    top();
  }
  function answer(quiz, pick, btn) {
    const q = quiz.qs[quiz.i], ok = pick === q.a;
    view.querySelectorAll('.ox .btn').forEach(b => { b.disabled = true; });
    btn.classList.add('pick');
    if (ok) quiz.right++; else quiz.wrong.push(q);
    const last = quiz.i === quiz.qs.length - 1;
    $('fb').innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}"><b>${ok ? '정답!' : '오답'}</b> 정답은 <b>${q.a ? 'O' : 'X'}</b><br>${esc(q.why)}</div>
      <div class="row"><button class="btn gold" type="button" id="next">${last ? '결과 보기' : '다음 문제 →'}</button></div>`;
    $('next').onclick = () => { if (last) showResult(quiz); else { quiz.i++; showQuestion(quiz); } };
    $('next').focus();
  }
  function showResult(quiz) {
    const { sub, ch, qs, right, wrong } = quiz;
    const prev = getBest(sub, ch), isBest = right > prev;
    if (isBest) localStorage.setItem(bestKey(sub, ch), String(right));
    const msg = right === qs.length ? '완벽해요! 🎉' : right >= qs.length * 0.8 ? '아주 잘했어요!' : right >= qs.length * 0.5 ? '좋아요, 틀린 문제를 다시 확인해 봐요.' : '정리를 한 번 더 읽고 다시 도전해 봐요!';
    view.innerHTML = `<p class="crumb">${esc(sub.title)} › ${ch.no}단원 › 결과</p>
      <div class="box"><h2>${String(ch.no).padStart(2, '0')} ${esc(ch.title)}</h2>
      <div class="score">${right} / ${qs.length}</div>
      <p class="hint" style="text-align:center">${msg}${isBest ? ' (최고 점수!)' : prev ? ` 최고 점수: ${prev}` : ''}</p>
      ${wrong.length ? `<h3>틀린 문제</h3><ol class="wrong">${wrong.map(q => `<li>${esc(q.q)}<br><span class="ans">정답 ${q.a ? 'O' : 'X'}</span> · <span class="hint">${esc(q.why)}</span></li>`).join('')}</ol>` : ''}
      <div class="row"><button class="btn green" type="button" id="again">다시 풀기</button><button class="btn gold" type="button" id="study">📖 정리 보기</button><button class="btn ghost" type="button" id="chs">단원 목록</button></div></div>`;
    $('again').onclick = () => startQuiz(sub, ch);
    $('study').onclick = () => showNotes(sub, ch);
    $('chs').onclick = () => showChapters(sub);
    top();
  }

  // keyboard: O / X keys (or 1 / 2) answer, Enter goes on
  addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { if ($('book')) { e.preventDefault(); turn(e.key === 'ArrowRight' ? 1 : -1); } return; }
    const k = e.key.toLowerCase();
    const btn = k === 'o' || k === '1' ? view.querySelector('.ox .o') : k === 'x' || k === '2' ? view.querySelector('.ox .x') : null;
    if (btn && !btn.disabled) btn.click();
  });

  if (!SUBJECTS.length) view.innerHTML = '<div class="box"><p>아직 준비된 과목이 없어요.</p></div>';
  else {
    // ?ch=3&m=notes|quiz opens a chapter directly (for links)
    const q = new URLSearchParams(location.search), sub = SUBJECTS[0], ch = sub.chapters.find(c => String(c.no) === q.get('ch'));
    if (!ch) showSubjects();
    else if (q.get('m') === 'notes') { showNotes(sub, ch, +q.get('p') || 0); if (q.get('demo') === 'turn') setTimeout(() => turn(1), 300); }
    else if (q.get('m') === 'quiz') { startQuiz(sub, ch); if (q.get('demo') === 'answer') view.querySelector('.ox .x').click(); }
    else showChapter(sub, ch);
  }
})();
