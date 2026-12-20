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
  // Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
  VALPLang.add({ vi: {
      'fc.back': '⬅ Làng', 'fc.title': '🥠 Vận May Hôm Nay',
      'fc.sub': 'Mỗi ngày một chiếc bánh · 🔥 chuỗi {s} ngày', 'fc.subNew': 'Một chiếc bánh mới đang chờ bạn!',
      'fc.tap': 'Chạm vào bánh để bẻ!', 'fc.tapMore': 'Rắc... chạm tiếp!', 'fc.tapLast': 'Một lần nữa!',
      'fc.opened': 'Đây là lời chúc của bạn hôm nay ✨',
      'fc.num': 'Số may mắn', 'fc.color': 'Màu may mắn', 'fc.friend': 'Bạn may mắn',
      'fc.info': '📜 Bộ sưu tập <b>{c}/{t}</b> · 🔥 Chuỗi <b>{s}</b>',
      'fc.next': 'Bánh tiếp theo sau', 'fc.newReady': 'Bánh mới đã sẵn sàng!', 'fc.newBtn': '🥠 Mở bánh mới',
      'fc.share': '📋 Sao chép', 'fc.coll': '📜 Bộ sưu tập',
      'fc.copied': 'Đã sao chép! Dán vào khung chat nhé.', 'fc.copyFail': 'Không sao chép được. Nội dung:\n{text}',
      'fc.shareHead': '🥠 Vận may Làng VALP của tôi hôm nay',
      'fc.shareLucky': '🍀 Số {n} · 🎨 {c} · 🤝 {f}',
      'fc.collTitle': '📜 Lời chúc của tôi ({c}/{t})', 'fc.locked': '??? Mở thêm bánh để tìm',
      'fc.howTitle': 'Cách chơi',
      'fc.how1': 'Chạm vào bánh may mắn <b>3 lần</b> để bẻ ra và đọc lời chúc.',
      'fc.how2': 'Bạn có <b>một chiếc bánh mỗi ngày</b>. Bánh mới đến lúc <b>9 giờ sáng (giờ Hàn Quốc)</b>, tức 7 giờ sáng giờ Việt Nam.',
      'fc.how3': 'Có <b>100 lời chúc khác nhau</b>. Bạn sẽ không gặp lại lời chúc cũ cho đến khi đọc hết. Sưu tập chúng trong 📜!',
      'fc.how4': 'Bạn còn nhận được số may mắn, màu may mắn và một người bạn VALP may mắn. Mở bánh mỗi ngày để tăng 🔥 chuỗi!',
      'fc.how5': 'Lời chúc chỉ để vui thôi. Kỷ lục được lưu trên thiết bị này.',
      'fc.card': '🖼 Hình ảnh', 'fc.cardTitle': 'Thẻ vận may của tôi', 'fc.dl': '⬇ Tải xuống', 'fc.shareImg': '📤 Chia sẻ',
      'fc.cardHelp': 'Nếu không tải xuống được (trình duyệt KakaoTalk hoặc Discord), hãy nhấn giữ hình và chọn "Lưu hình ảnh".',
      'fc.shareBtn': '📤 Chia sẻ', 'fc.cardHead': 'Vận May Hôm Nay', 'fc.streakShort': '🔥 chuỗi {s} ngày'
    } });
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
      'fc.how5': 'Fortunes are just for fun. Your record stays on this device.',
      'fc.card': '🖼 Picture', 'fc.cardTitle': 'My fortune card', 'fc.dl': '⬇ Download', 'fc.shareImg': '📤 Share',
      'fc.cardHelp': 'If the download does not start (KakaoTalk or Discord browser), press and hold the picture and choose "Save image".',
      'fc.shareBtn': '📤 Share', 'fc.cardHead': "Today's Fortune", 'fc.streakShort': '🔥 {s} day streak'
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
      'fc.how5': '운세는 재미로 보는 거예요. 기록은 이 기기에 저장돼요.',
      'fc.card': '🖼 그림', 'fc.cardTitle': '내 운세 카드', 'fc.dl': '⬇ 내려받기', 'fc.shareImg': '📤 공유',
      'fc.cardHelp': '내려받기가 안 되면 (카카오톡·디스코드 안의 브라우저) 그림을 꾹 눌러서 "이미지 저장"을 고르세요.',
      'fc.shareBtn': '📤 공유', 'fc.cardHead': '오늘의 운세', 'fc.streakShort': '🔥 {s}일 연속'
    }
  });

  const F = window.VALPFortunes, TOTAL = F.LIST.length;
  const EPOCH = Date.UTC(2026, 11, 20);   // day 0 = 2026-12-20 (UTC); the day changes at 9 AM in Korea
  const SITE = 'https://gudtjr8989.github.io/valp-town/fortune.html';
  const KEY = 'valp_fortune';
  const $ = id => document.getElementById(id);
  const ko = () => VALPLang.get() === 'ko';
  const vi = () => VALPLang.get() === 'vi';
  // the fortune in the page language, and the second line under it (Korean under English, English under Korean or Vietnamese)
  const fMain = f => ko() ? f[0] : (vi() && F.VI && F.VI[F.LIST.indexOf(f)]) || f[1];
  const fOther = f => ko() || vi() ? f[1] : f[0];
  const colName = c => ko() ? c[2] : (vi() && F.COLORS_VI && F.COLORS_VI[F.COLORS.indexOf(c)]) || c[1];
  const frName = fr => ko() ? fr[2] : fr[1];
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
    $('fMain').textContent = fMain(f);
    $('fOther').textContent = fOther(f);
    $('lNum').textContent = t.num;
    $('lSw').style.background = c[0];
    $('lColor').textContent = colName(c);
    $('lPic').src = `images/character/${fr[0]}_pixel.png`;
    $('lPic').alt = fr[1];
    $('lFriend').textContent = frName(fr);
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

  function crumbs(n) {   // little cookie bits fly off when you tap
    const r = $('stage').getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * 0.45;
    for (let i = 0; i < n; i++) {
      const c = document.createElement('div'), a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6, d = 40 + Math.random() * 70;
      c.className = 'crumb';
      c.style.left = cx - 4 + (Math.random() - 0.5) * 30 + 'px'; c.style.top = cy + 'px';
      c.style.setProperty('--dx', Math.cos(a) * d + 'px'); c.style.setProperty('--dy', Math.sin(a) * d + 60 + 'px');
      c.style.setProperty('--r', Math.random() * 400 + 'deg');
      document.body.appendChild(c); setTimeout(() => c.remove(), 850);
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
    crumbs(taps === 3 ? 14 : 6);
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
    return `${T('fc.shareHead')}\n"${fMain(f)}"\n${T('fc.shareLucky', { n: t.num, c: colName(c), f: frName(fr) })}\n${SITE}`;
  }
  $('shareBtn').onclick = async () => {
    if (!S.today) return;
    const text = shareText();
    if (navigator.share) {
      try { await navigator.share({ title: T('fc.shareHead'), text }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(text); $('copyMsg').textContent = T('fc.copied'); }
    catch (e) { $('copyMsg').textContent = T('fc.copyFail', { text }); }
  };

  // ---------- picture card (PNG to save or share) ----------
  const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  function wrapLines(c, text, maxW) {
    const words = /\s/.test(text) ? text.split(/(\s+)/) : [...text];
    const lines = []; let line = '';
    for (const w of words) {
      const t = line + w;
      if (c.measureText(t).width > maxW && line.trim()) { lines.push(line.trim()); line = w.trimStart(); } else line = t;
    }
    if (line.trim()) lines.push(line.trim());
    return lines;
  }
  let cardUrl = null, cardFile = null;
  async function makeCard() {
    const t = S.today; if (!t) return;
    const f = F.LIST[t.idx], col = F.COLORS[t.color], fr = F.FRIENDS[t.friend];
    const W = 600, H = 1000, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d');
    const FONT = '"Galmuri11","Trebuchet MS",system-ui,sans-serif', EMO = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    if (document.fonts && document.fonts.load) { try { await document.fonts.load(`20px "Galmuri11"`); } catch (e) { /* fine */ } }
    const g = c.createRadialGradient(W / 2, 260, 40, W / 2, 300, 620); g.addColorStop(0, '#5b3a72'); g.addColorStop(1, '#1d1529');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // little stars
    let seed = t.idx * 97 + t.day; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    c.fillStyle = '#ffe8a3'; for (let i = 0; i < 40; i++) { const s = rnd() < 0.2 ? 4 : 2; c.fillRect(rnd() * W, rnd() * H, s, s); }
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `64px ${EMO}`; c.fillStyle = '#000'; c.fillText('🥠', W / 2, 74);
    c.font = `bold 40px ${FONT}`; c.fillStyle = '#1b1f2a'; c.fillText(T('fc.cardHead'), W / 2 + 3, 145);
    c.fillStyle = '#ffd166'; c.fillText(T('fc.cardHead'), W / 2, 142);
    const d = new Date();
    c.font = `18px ${FONT}`; c.fillStyle = '#e8d9ff';
    c.fillText(new Intl.DateTimeFormat(ko() ? 'ko-KR' : vi() ? 'vi-VN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' }).format(d), W / 2, 182);
    // paper slip
    c.font = `bold 28px ${FONT}`;
    const main = wrapLines(c, fMain(f), 460);
    c.font = `18px ${FONT}`;
    const other = wrapLines(c, fOther(f), 460);
    const ph = 60 + main.length * 40 + other.length * 26, py = 214;
    c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(46, py + 8, 516, ph);
    c.fillStyle = '#fffdf4'; c.fillRect(40, py, 516, ph);
    c.fillStyle = '#efe8d2'; for (let y = py + 28; y < py + ph; y += 28) c.fillRect(40, y, 516, 1);
    c.strokeStyle = '#1b1f2a'; c.lineWidth = 4; c.strokeRect(40, py, 516, ph);
    c.font = `12px ${FONT}`; c.fillStyle = '#b0956a'; c.textAlign = 'right'; c.fillText(`#${t.idx + 1}`, 546, py + 14);
    c.textAlign = 'center';
    c.font = `bold 28px ${FONT}`; c.fillStyle = '#3a2a1a';
    main.forEach((l, i) => c.fillText(l, W / 2 - 2, py + 40 + i * 40));
    c.font = `18px ${FONT}`; c.fillStyle = '#8a7556';
    other.forEach((l, i) => c.fillText(l, W / 2 - 2, py + 30 + main.length * 40 + 12 + i * 26));
    // three lucky boxes
    const by = py + ph + 34, bw = 160, gap = 18, bx0 = (W - bw * 3 - gap * 2) / 2, bh = 170;
    const box = (i, label) => {
      const x = bx0 + i * (bw + gap);
      c.fillStyle = '#1b1f2a'; c.fillRect(x + 5, by + 5, bw, bh);
      c.fillStyle = '#2a3045'; c.fillRect(x, by, bw, bh); c.strokeStyle = '#1b1f2a'; c.strokeRect(x, by, bw, bh);
      c.font = `16px ${FONT}`; c.fillStyle = '#aab0c4'; c.fillText(label, x + bw / 2, by + 24);
      return x + bw / 2;
    };
    let x = box(0, T('fc.num'));
    c.font = `bold 64px ${FONT}`; c.fillStyle = '#1b1f2a'; c.fillText(String(t.num), x + 3, by + 98); c.fillStyle = '#ffd166'; c.fillText(String(t.num), x, by + 95);
    x = box(1, T('fc.color'));
    c.beginPath(); c.arc(x, by + 88, 34, 0, Math.PI * 2); c.fillStyle = col[0]; c.fill(); c.lineWidth = 4; c.strokeStyle = '#1b1f2a'; c.stroke();
    c.font = `16px ${FONT}`; c.fillStyle = '#fff'; c.fillText(colName(col), x, by + 148, bw - 12);
    x = box(2, T('fc.friend'));
    const pic = await loadImg(`images/character/${fr[0]}_pixel.png`);
    c.imageSmoothingEnabled = false;
    if (pic) { const s = 80; c.drawImage(pic, x - s / 2, by + 44, s, s * pic.height / pic.width); }
    c.font = `16px ${FONT}`; c.fillStyle = '#fff'; c.fillText(frName(fr), x, by + 148, bw - 12);
    // footer
    const fy = by + bh + 46, endH = fy + 64;
    c.font = `20px ${FONT}`; c.fillStyle = '#ffe8a3';
    c.fillText(`${T('fc.streakShort', { s: streakNow() })}  ·  📜 ${S.seen.length}/${TOTAL}`, W / 2, fy);
    c.font = `15px ${FONT}`; c.fillStyle = '#aab0c4'; c.fillText('VALP TOWN · gudtjr8989.github.io/valp-town', W / 2, endH - 22);
    const out = document.createElement('canvas'); out.width = W; out.height = endH;   // trim the empty bottom
    out.getContext('2d').drawImage(cv, 0, 0);
    const blob = await new Promise(res => out.toBlob(res, 'image/png'));
    if (!blob) return;
    if (cardUrl) URL.revokeObjectURL(cardUrl);
    cardUrl = URL.createObjectURL(blob);
    const name = `valp_fortune_${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}.png`;
    cardFile = new File([blob], name, { type: 'image/png' });
    $('cardImg').src = cardUrl;
    const a = $('cardDl'); a.href = cardUrl; a.download = name;
    let can = false; try { can = !!(navigator.canShare && navigator.canShare({ files: [cardFile] })); } catch (e) { can = false; }
    $('cardShare').hidden = !can;
    $('cardWin').hidden = false;
  }
  $('cardBtn').onclick = () => { makeCard(); };
  $('cardShare').onclick = async () => { if (cardFile) try { await navigator.share({ files: [cardFile], title: T('fc.shareHead') }); } catch (e) { /* cancelled */ } };

  function closeAll() { $('help').hidden = true; $('collWin').hidden = true; $('cardWin').hidden = true; }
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
      ? `<li><span class="n">#${i + 1}</span><span>${esc(fMain(f))}</span></li>`
      : `<li class="no"><span class="n">#${i + 1}</span><span>${T('fc.locked')}</span></li>`).join('');
    $('collWin').hidden = false;
  }
  const esc = s => s.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  $('helpBtn').onclick = openHelp;
  $('collBtn').onclick = openColl;
  $('collBtn2').onclick = openColl;

  const shareLabel = () => { if (navigator.share) $('shareBtn').textContent = T('fc.shareBtn'); };
  shareLabel();
  VALPLang.onChange(() => {
    shareLabel();
    paintTop(); if (!$('result').hidden) paintResult();
    if (!$('help').hidden) openHelp(); if (!$('collWin').hidden) openColl();
  });
  persist();
  startDay();
})();
