// VALP Library: pick a subject, then a chapter, then study its notes or take an O/X quiz.
// Subjects are data files (js/library_<id>.js) that set window.LIBRARY_<ID>.
// English / 한국어 texts of the library (js/lang.js). The notes themselves: js/library_bio.js (한국어), js/library_bio_en.js (English).
VALPLang.add({
  en: {
    'lib.title': '📚 VALP Library', 'lib.feedback': '💬 Feedback', 'lib.town': 'To town',
    'lib.subjects': 'Subjects', 'lib.nChapters': '{n} chapters', 'lib.pickChapter': 'Pick a chapter to study, then try its O/X quiz.',
    'lib.chInfo': '{notes} topics · {ox} O/X questions', 'lib.best': ' · best {b}/{n}', 'lib.subjectList': 'Subject list',
    'lib.chNo': 'Chapter {no}', 'lib.readFirst': 'Read the notes first, then check yourself with the O/X quiz.', 'lib.myBest': ' My best score: <b>{b}/{n}</b>',
    'lib.study': '📖 Study', 'lib.quiz': '⭕❌ O/X quiz', 'lib.chapterList': 'Chapter list', 'lib.studying': 'Study',
    'lib.prev': '◀ Back', 'lib.next': 'Next ▶', 'lib.takeQuiz': '⭕❌ Take the O/X quiz', 'lib.toChapter': 'To the chapter',
    'lib.turnTip': '▶ Turn pages with the Next button, the ← → keys, or by swiping sideways.', 'lib.cont': '(continued)',
    'lib.doneReading': '📗 All read!', 'lib.checkNow': 'Shall we check with the O/X quiz now?', 'lib.readAgain': 'Read again from the start',
    'lib.oxQuiz': 'O/X quiz', 'lib.progress': '{i} / {n} · {r} right', 'lib.stop': 'Stop',
    'lib.right': 'Correct!', 'lib.wrong': 'Wrong', 'lib.answerIs': 'The answer is', 'lib.seeResult': 'See result', 'lib.nextQ': 'Next question →',
    'lib.perfect': 'Perfect! 🎉', 'lib.great': 'Great job!', 'lib.good': 'Good - check the ones you missed.', 'lib.tryAgain': 'Read the notes once more and try again!',
    'lib.newBest': ' (new best!)', 'lib.prevBest': ' Best score: {b}', 'lib.result': 'Result', 'lib.missed': 'Questions you missed', 'lib.answer': 'Answer',
    'lib.again': 'Try again', 'lib.seeNotes': '📖 See the notes', 'lib.noSubjects': 'No subjects yet.'
  },
  ko: {
    'lib.title': '📚 VALP 도서관', 'lib.feedback': '💬 의견', 'lib.town': '마을로',
    'lib.subjects': '과목', 'lib.nChapters': '{n}개 단원', 'lib.pickChapter': '단원을 골라 공부하고 OX 퀴즈를 풀어 보세요.',
    'lib.chInfo': '정리 {notes}개 · OX {ox}문제', 'lib.best': ' · 최고 {b}/{n}', 'lib.subjectList': '과목 목록',
    'lib.chNo': '{no}단원', 'lib.readFirst': '정리를 먼저 읽고 OX 퀴즈로 확인해 보세요.', 'lib.myBest': ' 내 최고 점수: <b>{b}/{n}</b>',
    'lib.study': '📖 공부하기', 'lib.quiz': '⭕❌ OX 퀴즈', 'lib.chapterList': '단원 목록', 'lib.studying': '공부하기',
    'lib.prev': '◀ 이전', 'lib.next': '다음 ▶', 'lib.takeQuiz': '⭕❌ OX 퀴즈 풀기', 'lib.toChapter': '단원으로',
    'lib.turnTip': '▶ 다음 버튼, ← → 키, 또는 옆으로 밀어서 넘겨요.', 'lib.cont': '(이어서)',
    'lib.doneReading': '📗 다 읽었어요!', 'lib.checkNow': '이제 OX 퀴즈로 확인해 볼까요?', 'lib.readAgain': '처음부터 다시 읽기',
    'lib.oxQuiz': 'OX 퀴즈', 'lib.progress': '{i} / {n} · 맞힌 문제 {r}', 'lib.stop': '그만하기',
    'lib.right': '정답!', 'lib.wrong': '오답', 'lib.answerIs': '정답은', 'lib.seeResult': '결과 보기', 'lib.nextQ': '다음 문제 →',
    'lib.perfect': '완벽해요! 🎉', 'lib.great': '아주 잘했어요!', 'lib.good': '좋아요, 틀린 문제를 다시 확인해 봐요.', 'lib.tryAgain': '정리를 한 번 더 읽고 다시 도전해 봐요!',
    'lib.newBest': ' (최고 점수!)', 'lib.prevBest': ' 최고 점수: {b}', 'lib.result': '결과', 'lib.missed': '틀린 문제', 'lib.answer': '정답',
    'lib.again': '다시 풀기', 'lib.seeNotes': '📖 정리 보기', 'lib.noSubjects': '아직 준비된 과목이 없어요.'
  }
});
VALPLang.add({ vi: {
  'lib.title': '📚 Thư viện VALP', 'lib.feedback': '💬 Góp ý', 'lib.town': 'Về thị trấn',
  'lib.subjects': 'Môn học', 'lib.nChapters': '{n} chương', 'lib.pickChapter': 'Chọn một chương để học, rồi làm quiz O/X.',
  'lib.chInfo': '{notes} chủ đề · {ox} câu O/X', 'lib.best': ' · cao nhất {b}/{n}', 'lib.subjectList': 'Danh sách môn',
  'lib.chNo': 'Chương {no}', 'lib.readFirst': 'Đọc ghi chú trước, rồi tự kiểm tra bằng quiz O/X.', 'lib.myBest': ' Điểm cao nhất: <b>{b}/{n}</b>',
  'lib.study': '📖 Học', 'lib.quiz': '⭕❌ Quiz O/X', 'lib.chapterList': 'Danh sách chương', 'lib.studying': 'Học',
  'lib.prev': '◀ Trước', 'lib.next': 'Tiếp ▶', 'lib.takeQuiz': '⭕❌ Làm quiz O/X', 'lib.toChapter': 'Về chương',
  'lib.turnTip': '▶ Lật trang bằng nút Tiếp, phím ← →, hoặc vuốt ngang.', 'lib.cont': '(tiếp)',
  'lib.doneReading': '📗 Đọc xong rồi!', 'lib.checkNow': 'Giờ kiểm tra bằng quiz O/X nhé?', 'lib.readAgain': 'Đọc lại từ đầu',
  'lib.oxQuiz': 'Quiz O/X', 'lib.progress': '{i} / {n} · đúng {r}', 'lib.stop': 'Dừng',
  'lib.right': 'Đúng rồi!', 'lib.wrong': 'Sai', 'lib.answerIs': 'Đáp án là', 'lib.seeResult': 'Xem kết quả', 'lib.nextQ': 'Câu tiếp →',
  'lib.perfect': 'Hoàn hảo! 🎉', 'lib.great': 'Giỏi lắm!', 'lib.good': 'Tốt - xem lại các câu sai nhé.', 'lib.tryAgain': 'Đọc ghi chú thêm lần nữa rồi thử lại nhé!',
  'lib.newBest': ' (kỷ lục mới!)', 'lib.prevBest': ' Điểm cao nhất: {b}', 'lib.result': 'Kết quả', 'lib.missed': 'Các câu sai', 'lib.answer': 'Đáp án',
  'lib.again': 'Làm lại', 'lib.seeNotes': '📖 Xem ghi chú', 'lib.noSubjects': 'Chưa có môn học nào.'
} });
(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const $ = id => document.getElementById(id);
  let me = null;
  try { me = window.VALP ? await VALP.getPlayer() : null; } catch { me = null; }
  if (!me && location.protocol !== 'file:') { location.replace('login.html'); return; }   // a local file is for testing

  // each subject in both languages: [Korean, English]. The English edition is used when the language is English.
  const EDITIONS = [[window.LIBRARY_BIO, window.LIBRARY_BIO_EN]].filter(e => e[0]);
  let SUBJECTS = [];
  const pickEditions = () => { SUBJECTS = EDITIONS.map(([ko, en]) => (VALPLang.get() !== 'ko' && en) ? en : ko); };
  pickEditions();
  const QUIZ_LEN = 10;
  const view = $('view');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');          // **bold** in the notes
  const bestKey = (sub, ch) => `valp_lib_best_${sub.id}_${ch.no}`;
  const getBest = (sub, ch) => +localStorage.getItem(bestKey(sub, ch)) || 0;
  const top = () => scrollTo(0, 0);

  // ---------- screens ----------
  let curCh = null;                                  // the chapter on screen (to stay there when the language changes)
  function showSubjects() {
    curCh = null;
    if (SUBJECTS.length === 1) return showChapters(SUBJECTS[0]);
    view.innerHTML = `<div class="box"><h2>${esc(tr('lib.subjects'))}</h2><div class="list" id="subs"></div></div>`;
    SUBJECTS.forEach(sub => {
      const b = document.createElement('button'); b.className = 'item'; b.type = 'button';
      b.innerHTML = `<span class="ic">${sub.icon}</span><span class="t">${esc(sub.title)}<span class="s">${esc(tr('lib.nChapters', { n: sub.chapters.length }))}</span></span>`;
      b.onclick = () => showChapters(sub);
      $('subs').appendChild(b);
    });
    top();
  }
  function showChapters(sub) {
    curCh = null;
    view.innerHTML = `<div class="box"><h2>${sub.icon} ${esc(sub.title)}</h2>
      <p class="hint">${esc(tr('lib.pickChapter'))}</p><div class="list" id="chs"></div></div>`;
    sub.chapters.forEach(ch => {
      const best = getBest(sub, ch);
      const b = document.createElement('button'); b.className = 'item'; b.type = 'button';
      b.innerHTML = `<span class="no">${String(ch.no).padStart(2, '0')}</span><span class="t">${esc(ch.title)}
        <span class="s">${esc(tr('lib.chInfo', { notes: ch.notes.length, ox: ch.ox.length }))}${best ? esc(tr('lib.best', { b: best, n: Math.min(QUIZ_LEN, ch.ox.length) })) : ''}</span></span>`;
      b.onclick = () => showChapter(sub, ch);
      $('chs').appendChild(b);
    });
    if (SUBJECTS.length > 1) addBack(view.firstChild, tr('lib.subjectList'), showSubjects);
    top();
  }
  function showChapter(sub, ch) {
    curCh = ch.no;
    const best = getBest(sub, ch);
    view.innerHTML = `<p class="crumb">${esc(sub.title)} › ${esc(tr('lib.chNo', { no: ch.no }))}</p>
      <div class="box"><h2>${String(ch.no).padStart(2, '0')} ${esc(ch.title)}</h2>
      <p class="hint">${esc(tr('lib.readFirst'))}${best ? tr('lib.myBest', { b: best, n: Math.min(QUIZ_LEN, ch.ox.length) }) : ''}</p>
      <div class="modes"><button class="btn gold" type="button" id="goNotes">${esc(tr('lib.study'))}</button><button class="btn green" type="button" id="goQuiz">${esc(tr('lib.quiz'))}</button></div></div>`;
    $('goNotes').onclick = () => showNotes(sub, ch);
    $('goQuiz').onclick = () => startQuiz(sub, ch);
    addBack(view, tr('lib.chapterList'), () => showChapters(sub));
    top();
  }
  // ---------- the notes as a book ----------
  // The notes are cut into pages that fit the page size (measured), then shown one page at a time.
  // Turning a page: a copy of the page (the "leaf") swings over from the spine like paper.
  let book = null;                                   // { sub, ch, pages: [html], i, busy }
  let fontsReady = false;
  const PAD = n => String(n).padStart(2, '0');
  function showNotes(sub, ch, at = 0) {
    curCh = ch.no;
    view.innerHTML = `<p class="crumb">${esc(sub.title)} › ${esc(tr('lib.chNo', { no: ch.no }))} › ${esc(tr('lib.studying'))}</p>
      <div class="book" id="book"><div class="page" id="pgUnder"></div>
        <div class="leaf" id="leaf" hidden><div class="page front"></div><div class="page back"></div></div></div>
      <div class="bookbar"><button class="btn ghost" type="button" id="pgPrev">${esc(tr('lib.prev'))}</button><span id="pgNum"></span><button class="btn gold" type="button" id="pgNext">${esc(tr('lib.next'))}</button></div>
      <div class="row"><button class="btn green" type="button" id="toQuiz">${esc(tr('lib.takeQuiz'))}</button><button class="btn ghost" type="button" id="toCh">${esc(tr('lib.toChapter'))}</button></div>`;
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
      <p class="tip">${esc(tr('lib.turnTip'))}</p></div>`);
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
      const head = cont => { const h = document.createElement('h3'); h.innerHTML = esc(n.h) + (cont ? ` <span class="more">${esc(tr('lib.cont'))}</span>` : ''); body.appendChild(h); ul = document.createElement('ul'); body.appendChild(ul); };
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
    bodies.push(`<div class="end"><h2>${esc(tr('lib.doneReading'))}</h2><p>${esc(tr('lib.checkNow'))}</p>
      <button class="btn green" type="button" data-act="quiz">${esc(tr('lib.takeQuiz'))}</button>
      <button class="btn ghost" type="button" data-act="first">${esc(tr('lib.readAgain'))}</button></div>`);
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
    curCh = ch.no;
    const qs = shuffle(ch.ox).slice(0, QUIZ_LEN);
    const quiz = { sub, ch, qs, i: 0, right: 0, wrong: [] };
    showQuestion(quiz);
  }
  function showQuestion(quiz) {
    const { qs, i } = quiz, q = qs[i];
    view.innerHTML = `<p class="crumb">${esc(quiz.sub.title)} › ${esc(tr('lib.chNo', { no: quiz.ch.no }))} › ${esc(tr('lib.oxQuiz'))}</p>
      <div class="box"><div class="hint">${esc(tr('lib.progress', { i: i + 1, n: qs.length, r: quiz.right }))}</div>
      <div class="bar"><i style="width:${(i / qs.length) * 100}%"></i></div>
      <p class="q">${esc(q.q)}</p>
      <div class="ox"><button class="btn o" type="button" data-a="1">O</button><button class="btn x" type="button" data-a="0">X</button></div>
      <div id="fb"></div></div>
      <div class="row"><button class="btn ghost" type="button" id="quit">${esc(tr('lib.stop'))}</button></div>`;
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
    $('fb').innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}"><b>${esc(tr(ok ? 'lib.right' : 'lib.wrong'))}</b> ${esc(tr('lib.answerIs'))} <b>${q.a ? 'O' : 'X'}</b><br>${esc(q.why)}</div>
      <div class="row"><button class="btn gold" type="button" id="next">${esc(tr(last ? 'lib.seeResult' : 'lib.nextQ'))}</button></div>`;
    $('next').onclick = () => { if (last) showResult(quiz); else { quiz.i++; showQuestion(quiz); } };
    $('next').focus();
  }
  function showResult(quiz) {
    const { sub, ch, qs, right, wrong } = quiz;
    const prev = getBest(sub, ch), isBest = right > prev;
    if (isBest) localStorage.setItem(bestKey(sub, ch), String(right));
    const msg = tr(right === qs.length ? 'lib.perfect' : right >= qs.length * 0.8 ? 'lib.great' : right >= qs.length * 0.5 ? 'lib.good' : 'lib.tryAgain');
    view.innerHTML = `<p class="crumb">${esc(sub.title)} › ${esc(tr('lib.chNo', { no: ch.no }))} › ${esc(tr('lib.result'))}</p>
      <div class="box"><h2>${String(ch.no).padStart(2, '0')} ${esc(ch.title)}</h2>
      <div class="score">${right} / ${qs.length}</div>
      <p class="hint" style="text-align:center">${esc(msg)}${esc(isBest ? tr('lib.newBest') : prev ? tr('lib.prevBest', { b: prev }) : '')}</p>
      ${wrong.length ? `<h3>${esc(tr('lib.missed'))}</h3><ol class="wrong">${wrong.map(q => `<li>${esc(q.q)}<br><span class="ans">${esc(tr('lib.answer'))} ${q.a ? 'O' : 'X'}</span> · <span class="hint">${esc(q.why)}</span></li>`).join('')}</ol>` : ''}
      <div class="row"><button class="btn green" type="button" id="again">${esc(tr('lib.again'))}</button><button class="btn gold" type="button" id="study">${esc(tr('lib.seeNotes'))}</button><button class="btn ghost" type="button" id="chs">${esc(tr('lib.chapterList'))}</button></div></div>`;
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

  // switching the language opens the same chapter in the other edition (a quiz in progress starts over)
  VALPLang.onChange(() => {
    const reading = book && $('book') ? book.i : null, no = curCh;
    pickEditions(); book = null;
    const sub = SUBJECTS[0]; if (!sub) return;
    const ch = no != null ? sub.chapters.find(c => c.no === no) : null;
    if (ch && reading != null) showNotes(sub, ch, reading); else if (ch) showChapter(sub, ch); else showSubjects();
  });
  if (!SUBJECTS.length) view.innerHTML = `<div class="box"><p>${esc(tr('lib.noSubjects'))}</p></div>`;
  else {
    // ?ch=3&m=notes|quiz opens a chapter directly (for links)
    const q = new URLSearchParams(location.search), sub = SUBJECTS[0], ch = sub.chapters.find(c => String(c.no) === q.get('ch'));
    if (!ch) showSubjects();
    else if (q.get('m') === 'notes') { showNotes(sub, ch, +q.get('p') || 0); if (q.get('demo') === 'turn') setTimeout(() => turn(1), 300); }
    else if (q.get('m') === 'quiz') { startQuiz(sub, ch); if (q.get('demo') === 'answer') view.querySelector('.ox .x').click(); }
    else showChapter(sub, ch);
  }
})();
