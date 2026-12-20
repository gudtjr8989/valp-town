// VALP Town - 🥠 Today's Fortune / 오늘의 운세 (2026-12-20)
//   Tap the fortune cookie 3 times to crack it. One cookie a day; a new one at 0:00 UTC (= 9 AM in Korea).
//   Shows a cute, positive fortune (Korean + English, 100 messages in js/fortune_list.js),
//   a lucky number (1-99), a lucky color and a lucky VALP friend.
//   Each device gets its own shuffled order of the 100 fortunes, so you see all 100 before any repeats.
//   Saved on this device only (no server):
//     valp_fortune       { seed, n, lastDay, streak, today: { day, idx, num, color, friend }, seen: [idx] }
//     valp_best_fortune  "📜 12/100" (collection count), shown on the Arcade card
(() => {
  const T = (k, v) => VALPLang.t(k, v);
  VALPLang.add({
    en: {
      'fc.back': '⬅ Town', 'fc.title': '🥠 Today\'s Fortune',
      'fc.sub': 'One cookie a day · 🔥 {s} day streak', 'fc.subNew': 'A fresh cookie is waiting for you!',
      'fc.tap': 'Tap the cookie to crack it!', 'fc.tapMore': 'Crack... keep tapping!', 'fc.tapLast': 'One more!',
      'fc.opened': 'Here is your fortune for today ✨',
      'fc.num': 'Lucky number', 'fc.color': 'Lucky color', 'fc.friend': 'Lucky friend',
      'fc.info': '📜 Collection <b>{c}/{t}</b> · 🔥 Streak <b>{s}</b>',
      'fc.next': 'Next cookie in', 'fc.newReady': 'A new cookie is ready!', 'fc.newBtn': '🥠 Open the new cookie',
      'fc.share': '📋 Copy', 'fc.coll': '📜 Collection',
      'fc.copied': 'Copied! Paste it in the chat.', 'fc.copyFail': 'Could not copy. Text:\n{text}',
      'fc.shareHead': '🥠 My VALP Town fortune today',
      'fc.shareLucky': '🍀 Number {n} · 🎨 {c} · 🤝 {f}',
      'fc.collTitle': '📜 My fortunes ({c}/{t})', 'fc.locked': '??? Open more cookies to find it',
      'fc.howTitle': 'How it works',
      'fc.how1': 'Tap the fortune cookie <b>3 times</b> to crack it open and read your fortune.',
      'fc.how2': 'You get <b>one cookie a day</b>. A new one comes every day at <b>9 AM (Korea)</b>.',
      'fc.how3': 'There are <b>100 different fortunes</b>. You will not see the same one twice until you have read them all. Collect them in 📜!',
      'fc.how4': 'You also get a lucky number, a lucky color and a lucky VALP friend. Open a cookie every day to grow your 🔥 streak!',
      'fc.how5': 'Fortunes are just for fun. Your record stays on this device.'
    },
    ko: {
      'fc.back': '⬅ 마을', 'fc.title': '🥠 오늘의 운세',
      'fc.sub': '하루에 쿠키 하나 · 🔥 {s}일 연속', 'fc.subNew': '새 쿠키가 기다리고 있어요!',
      'fc.tap': '쿠키를 톡톡 두드려서 열어 보세요!', 'fc.tapMore': '쩍... 계속 두드려요!', 'fc.tapLast': '한 번 더!',
      'fc.opened': '오늘의 운세가 나왔어요 ✨',
      'fc.num': '행운의 숫자', 'fc.color': '행운의 색', 'fc.friend': '행운의 친구',
      'fc.info': '📜 모은 운세 <b>{c}/{t}</b> · 🔥 연속 <b>{s}</b>일',
      'fc.next': '다음 쿠키까지', 'fc.newReady': '새 쿠키가 나왔어요!', 'fc.newBtn': '🥠 새 쿠키 열기',
      'fc.share': '📋 복사', 'fc.coll': '📜 운세 모음',
      'fc.copied': '복사했어요! 채팅에 붙여넣기 하세요.', 'fc.copyFail': '복사하지 못했어요. 내용:\n{text}',
      'fc.shareHead': '🥠 발프타운 오늘의 운세',
      'fc.shareLucky': '🍀 숫자 {n} · 🎨 {c} · 🤝 {f}',
      'fc.collTitle': '📜 내 운세 모음 ({c}/{t})', 'fc.locked': '??? 쿠키를 더 열면 나와요',
      'fc.howTitle': '이렇게 해요',
      'fc.how1': '포춘쿠키를 <b>3번</b> 톡톡 두드리면 쿠키가 열리고 운세가 나와요.',
      'fc.how2': '쿠키는 <b>하루에 하나</b>예요. 새 쿠키는 매일 <b>오전 9시(한국)</b>에 나와요.',
      'fc.how3': '운세는 모두 <b>100가지</b>예요. 다 볼 때까지 같은 운세는 다시 안 나와요. 📜에서 모아 보세요!',
      'fc.how4': '행운의 숫자, 행운의 색, 행운의 발프 친구도 알려 줘요. 매일 열어서 🔥 연속 기록을 키워요!',
      'fc.how5': '운세는 재미로 보는 거예요. 기록은 이 기기에 저장돼요.'
    }
  });

  const F = window.VALPFortunes, TOTAL = F.LIST.length;
  const EPOCH = Date.UTC(2026, 11, 20);   // day 0 = 2026-12-20 (UTC); the day changes at 9 AM in Korea
  const SITE = 'https://gudtjr8989.github.io/valp-town/fortune.html';
  const KEY = 'valp_fortune';
  const $ = id => document.getElementById(id);
  const ko = () => VALPLang.get() === 'ko';
  const buzz = ms => { if (window.VALPTouch) VALPTouch.buzz(ms); };
  const load = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } };
  const save = (k, v) => { try { localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const dayIndex = () => Math.floor((Date.now() - EPOCH) / 864e5);

  // small seeded random (mulberry32) so the same device + day always gives the same lucky things
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function shuffled(seed) {   // this device's own order of the 100 fortunes
    const r = rng(seed), a = [...Array(TOTAL).keys()];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  let S = load(KEY, null);
  if (!S || typeof S.seed !== 'number') S = { seed: Math.floor(Math.random() * 2 ** 31), n: 0, lastDay: null, streak: 0, today: null, seen: [] };
  const persist = () => {
    save(KEY, S);
    save('valp_best_fortune', `📜 ${S.seen.length}/${TOTAL}`);
  };

  let taps = 0, busy = false, clockTimer = null;
  const openedToday = () => S.today && S.today.day === dayIndex();
  const streakNow = () => (S.lastDay != null && S.lastDay >= dayIndex() - 1) ? S.streak : 0;

  function crackCookie() {   // make today's fortune (called once per day, on the 3rd tap)
    const day = dayIndex();
    if (openedToday()) return;
    const idx = shuffled(S.seed)[S.n % TOTAL];
    const r = rng(S.seed ^ Math.imul(day + 1, 2654435761));
    S.today = { day, idx, num: 1 + Math.floor(r() * 99), color: Math.floor(r() * F.COLORS.length), friend: Math.floor(r() * F.FRIENDS.length) };
    S.streak = S.lastDay === day - 1 ? S.streak + 1 : 1;
    S.lastDay = day;
    S.n++;
    if (!S.seen.includes(idx)) S.seen.push(idx);
    persist();
  }

  // ---------- drawing ----------
  function paintTop() {
    $('sub').innerHTML = openedToday() ? T('fc.sub', { s: streakNow() }) : T('fc.subNew');
    if (!openedToday()) {
      const msg = taps === 0 ? T('fc.tap') : taps === 1 ? T('fc.tapMore') : T('fc.tapLast');
      $('tapHint').innerHTML = `${msg}<span class="dots">${[0, 1, 2].map(i => `<i class="${i < taps ? 'on' : ''}"></i>`).join('')}</span>`;
    } else $('tapHint').textContent = T('fc.opened');
  }
  function paintResult() {
    const t = S.today; if (!t) return;
    const f = F.LIST[t.idx], c = F.COLORS[t.color], fr = F.FRIENDS[t.friend];
    $('fNum').textContent = `#${t.idx + 1}`;
    $('fMain').textContent = ko() ? f[0] : f[1];
    $('fOther').textContent = ko() ? f[1] : f[0];
    $('lNum').textContent = t.num;
    $('lSw').style.background = c[0];
    $('lColor').textContent = ko() ? c[2] : c[1];
    $('lPic').src = `images/character/${fr[0]}_pixel.png`;
    $('lPic').alt = fr[1];
    $('lFriend').textContent = ko() ? fr[2] : fr[1];
    $('info').innerHTML = `<span>${T('fc.info', { c: S.seen.length, t: TOTAL, s: streakNow() })}</span>`;
    paintClock();
  }
  function untilNext() {
    const ms = EPOCH + (dayIndex() + 1) * 864e5 - Date.now(), s = Math.max(0, Math.floor(ms / 1000));
    return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(v => String(v).padStart(2, '0')).join(':');
  }
  function paintClock() {
    if (S.today && S.today.day !== dayIndex()) {   // the page stayed open past 9 AM: offer the new cookie
      $('nextLine').innerHTML = `<b>${T('fc.newReady')}</b><br><button class="btn gold" type="button" id="newBtn" style="margin-top:6px">${T('fc.newBtn')}</button>`;
      $('newBtn').onclick = startDay;
      clearInterval(clockTimer); clockTimer = null;
      return;
    }
    $('nextLine').innerHTML = `${T('fc.next')} <b>${untilNext()}</b>`;
  }

  function sparkle(n = 18) {
    const r = $('stage').getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const em = ['✨', '⭐', '🌟', '💛', '🍀', '🎉'];
    for (let i = 0; i < n; i++) {
      const s = document.createElement('div'), a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 120;
      s.className = 'spark'; s.textContent = em[i % em.length];
      s.style.left = cx - 11 + 'px'; s.style.top = cy - 11 + 'px';
      s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d - 40 + 'px');
      s.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg');
      document.body.appendChild(s); setTimeout(() => s.remove(), 1200);
    }
  }

  function showOpen(animated) {
    const st = $('stage');
    st.className = 'open';
    paintTop(); paintResult();
    const res = $('result');
    res.hidden = false; res.classList.remove('show');
    if (animated) { void res.offsetWidth; res.classList.add('show'); }
    if (!clockTimer) clockTimer = setInterval(paintClock, 1000);
  }

  function tap() {
    if (openedToday() || busy) return;
    taps++;
    const st = $('stage');
    buzz(taps === 3 ? 40 : 15);
    if (taps < 3) {
      st.className = `c${taps} tap${taps}`;
      busy = true; setTimeout(() => { busy = false; st.classList.remove('tap1', 'tap2'); }, 380);
      paintTop();
      return;
    }
    crackCookie();
    sparkle();
    showOpen(true);
  }

  function startDay() {
    taps = 0;
    if (openedToday()) { showOpen(false); return; }
    $('stage').className = 'idle';
    $('result').hidden = true;
    clearInterval(clockTimer); clockTimer = null;
    paintTop();
  }

  // ---------- buttons ----------
  $('stage').addEventListener('click', tap);
  $('stage').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(); } });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeAll(); return; }
    if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button, a, #stage')) { e.preventDefault(); tap(); }
  });

  function shareText() {
    const t = S.today, f = F.LIST[t.idx], c = F.COLORS[t.color], fr = F.FRIENDS[t.friend];
    return `${T('fc.shareHead')}\n"${ko() ? f[0] : f[1]}"\n${T('fc.shareLucky', { n: t.num, c: ko() ? c[2] : c[1], f: ko() ? fr[2] : fr[1] })}\n${SITE}`;
  }
  $('shareBtn').onclick = async () => {
    if (!S.today) return;
    const text = shareText();
    try { await navigator.clipboard.writeText(text); $('copyMsg').textContent = T('fc.copied'); }
    catch (e) { $('copyMsg').textContent = T('fc.copyFail', { text }); }
  };

  function closeAll() { $('help').hidden = true; $('collWin').hidden = true; }
  document.querySelectorAll('[data-close]').forEach(b => { b.onclick = closeAll; });
  document.querySelectorAll('.overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o) closeAll(); }));
  function openHelp() {
    $('helpBody').innerHTML = ['fc.how1', 'fc.how2', 'fc.how3', 'fc.how4'].map(k => `<p>${T(k)}</p>`).join('') + `<p><small style="color:var(--muted)">${T('fc.how5')}</small></p>`;
    $('help').hidden = false;
  }
  function openColl() {
    $('collTitle').textContent = T('fc.collTitle', { c: S.seen.length, t: TOTAL });
    const seen = new Set(S.seen);
    $('collList').innerHTML = F.LIST.map((f, i) => seen.has(i)
      ? `<li><span class="n">#${i + 1}</span><span>${esc(ko() ? f[0] : f[1])}</span></li>`
      : `<li class="no"><span class="n">#${i + 1}</span><span>${T('fc.locked')}</span></li>`).join('');
    $('collWin').hidden = false;
  }
  const esc = s => s.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  $('helpBtn').onclick = openHelp;
  $('collBtn').onclick = openColl;
  $('collBtn2').onclick = openColl;

  VALPLang.onChange(() => {
    paintTop(); if (!$('result').hidden) paintResult();
    if (!$('help').hidden) openHelp(); if (!$('collWin').hidden) openColl();
  });
  persist();
  startDay();
})();
