// VALP Town - 📮 Daily stamp card (2026-12-20)
//   One stamp per day (the day changes at 00:00 UTC, the same moment for everyone).
//   Stamps add up; missing a day never takes them away. A card has 30 spots; a full card starts card 2.
//   7 / 14 / 30 stamps earn decoration badges (🌱 🌸 👑). No gold, no items: just for show.
//   Members: stamps live on the server (supabase/stamps.sql: stamp_today / my_stamps / set_stamp_badge / stamp_board)
//   and they can wear one earned badge. Visitors, or everyone before that SQL is run: stamps are kept on this device.
(() => {
  const T = (k, v) => VALPLang.t(k, v);
  VALPLang.add({
    en: {
      'st.back': '⬅ Town', 'st.arcade': '🕹️ Arcade', 'st.title': 'Stamp Card', 'st.tagline': 'Visit once a day and get a stamp',
      'st.loading': 'Loading…', 'st.card': 'Card {n}', 'st.total': '{n} stamps in total',
      'st.stamp': '📮 Stamp today!', 'st.stamping': '📮 Stamping…', 'st.done': '✅ Stamped today',
      'st.next': 'Next stamp in <b>{t}</b><br>(every day at {clock}, your time)',
      'st.first': 'Tap the button to get your first stamp!', 'st.ready': 'Today\'s stamp is waiting for you.',
      'st.got': 'Stamp! 📮 {n} in total', 'st.already': 'You already have today\'s stamp. See you tomorrow!',
      'st.badges': '🏅 Badges', 'st.board': '📋 Everyone\'s stamps',
      'st.b7': 'Sprout', 'st.b14': 'Blossom', 'st.b30': 'VALP Crown',
      'st.need': '{n} stamps', 'st.left': '{n} more', 'st.earned': 'Earned!', 'st.wearing': 'Wearing',
      'st.hintWear': 'Tap an earned badge to wear it. Everyone sees it on the stamp board.',
      'st.hintLocal': 'Badges you earn here stay on this device.', 'st.wore': 'You are wearing {b}.', 'st.unwore': 'Badge taken off.',
      'st.popTitle': 'New badge: {b}!', 'st.popBody': '{n} stamps! Thank you for visiting VALP Town so often.', 'st.popWear': 'Wear it', 'st.popOk': 'Yay!',
      'st.guest': '<b>🧳 Visitor mode.</b> Your stamps are kept on this device only. Members: <a href="login.html">log in</a> to keep them on your account and show badges to everyone.',
      'st.notReady': '<b>📮 The stamp board is almost ready.</b> Until a leader finishes the server setup, your stamps are kept on this device.',
      'st.offline': '<b>Cannot reach the server.</b> Stamps are kept on this device for now.',
      'st.boardEmpty': 'No stamps yet. Be the first!', 'st.boardOff': 'The board opens after the server setup.',
      'st.me': '(me)', 'st.today': 'Stamped today',
      'st.foot': 'One stamp per day. A new day starts at 00:00 UTC. Missing a day never takes stamps away. Badges are for decoration only.'
    },
    ko: {
      'st.back': '⬅ 마을', 'st.arcade': '🕹️ 오락실', 'st.title': '출석 도장', 'st.tagline': '하루 한 번 와서 도장 쾅!',
      'st.loading': '불러오는 중…', 'st.card': '{n}번째 카드', 'st.total': '모두 {n}개',
      'st.stamp': '📮 오늘 도장 찍기!', 'st.stamping': '📮 찍는 중…', 'st.done': '✅ 오늘 도장 완료',
      'st.next': '다음 도장까지 <b>{t}</b><br>(매일 내 시간 {clock})',
      'st.first': '버튼을 눌러 첫 도장을 받아 보세요!', 'st.ready': '오늘의 도장이 기다리고 있어요.',
      'st.got': '쾅! 📮 모두 {n}개', 'st.already': '오늘 도장은 이미 받았어요. 내일 또 만나요!',
      'st.badges': '🏅 배지', 'st.board': '📋 모두의 도장',
      'st.b7': '새싹 배지', 'st.b14': '꽃 배지', 'st.b30': '발프 왕관',
      'st.need': '도장 {n}개', 'st.left': '{n}개 남음', 'st.earned': '받았어요!', 'st.wearing': '착용 중',
      'st.hintWear': '받은 배지를 누르면 착용해요. 모두의 도장 목록에서 다른 사람에게도 보여요.',
      'st.hintLocal': '여기서 받은 배지는 이 기기에만 저장돼요.', 'st.wore': '{b} 착용!', 'st.unwore': '배지를 뺐어요.',
      'st.popTitle': '새 배지: {b}!', 'st.popBody': '도장 {n}개! 발프타운에 자주 와 줘서 고마워요.', 'st.popWear': '착용하기', 'st.popOk': '좋아요!',
      'st.guest': '<b>🧳 방문자 모드</b>예요. 도장은 이 기기에만 저장돼요. 멤버는 <a href="login.html">로그인</a>하면 계정에 저장되고 배지를 모두에게 보여줄 수 있어요.',
      'st.notReady': '<b>📮 출석 도장 서버 준비 중이에요.</b> 운영진이 서버 설정을 마칠 때까지 도장은 이 기기에 저장돼요.',
      'st.offline': '<b>서버에 연결할 수 없어요.</b> 지금은 도장이 이 기기에 저장돼요.',
      'st.boardEmpty': '아직 도장이 없어요. 첫 번째가 되어 보세요!', 'st.boardOff': '서버 설정이 끝나면 목록이 열려요.',
      'st.me': '(나)', 'st.today': '오늘 도장 완료',
      'st.foot': '도장은 하루 한 번. 새 날은 UTC 0시(한국 오전 9시)에 시작해요. 빠진 날이 있어도 도장은 줄지 않아요. 배지는 꾸밈용이에요.'
    },
    vi: {
      'st.back': '⬅ Thị trấn', 'st.arcade': '🕹️ Khu trò chơi', 'st.title': 'Thẻ tem', 'st.tagline': 'Mỗi ngày ghé một lần, nhận một con tem',
      'st.loading': 'Đang tải…', 'st.card': 'Thẻ {n}', 'st.total': 'Tổng {n} tem',
      'st.stamp': '📮 Đóng tem hôm nay!', 'st.stamping': '📮 Đang đóng…', 'st.done': '✅ Đã đóng tem hôm nay',
      'st.next': 'Tem tiếp theo sau <b>{t}</b><br>(mỗi ngày lúc {clock}, giờ của bạn)',
      'st.first': 'Bấm nút để nhận con tem đầu tiên!', 'st.ready': 'Con tem hôm nay đang chờ bạn.',
      'st.got': 'Cộp! 📮 Tổng {n} tem', 'st.already': 'Bạn đã có tem hôm nay. Hẹn gặp ngày mai!',
      'st.badges': '🏅 Huy hiệu', 'st.board': '📋 Tem của mọi người',
      'st.b7': 'Mầm non', 'st.b14': 'Nở hoa', 'st.b30': 'Vương miện VALP',
      'st.need': '{n} tem', 'st.left': 'còn {n}', 'st.earned': 'Đã nhận!', 'st.wearing': 'Đang đeo',
      'st.hintWear': 'Chạm vào huy hiệu đã nhận để đeo. Mọi người sẽ thấy trên bảng tem.',
      'st.hintLocal': 'Huy hiệu nhận ở đây chỉ lưu trên thiết bị này.', 'st.wore': 'Đang đeo {b}.', 'st.unwore': 'Đã tháo huy hiệu.',
      'st.popTitle': 'Huy hiệu mới: {b}!', 'st.popBody': '{n} tem! Cảm ơn bạn đã ghé VALP Town thường xuyên.', 'st.popWear': 'Đeo ngay', 'st.popOk': 'Tuyệt!',
      'st.guest': '<b>🧳 Chế độ khách.</b> Tem chỉ lưu trên thiết bị này. Thành viên: <a href="login.html">đăng nhập</a> để lưu vào tài khoản.',
      'st.notReady': '<b>📮 Máy chủ thẻ tem sắp sẵn sàng.</b> Trong lúc chờ, tem được lưu trên thiết bị này.',
      'st.offline': '<b>Không kết nối được máy chủ.</b> Tạm thời tem được lưu trên thiết bị này.',
      'st.boardEmpty': 'Chưa có tem nào. Hãy là người đầu tiên!', 'st.boardOff': 'Bảng sẽ mở sau khi cài đặt máy chủ.',
      'st.me': '(tôi)', 'st.today': 'Đã đóng tem hôm nay',
      'st.foot': 'Mỗi ngày một tem. Ngày mới bắt đầu lúc 00:00 UTC. Bỏ lỡ một ngày cũng không mất tem. Huy hiệu chỉ để trang trí.'
    }
  });

  const PER_CARD = 30;
  const BADGES = [{ n: 7, ic: '🌱', k: 'st.b7' }, { n: 14, ic: '🌸', k: 'st.b14' }, { n: 30, ic: '👑', k: 'st.b30' }];
  const STAMP_EMOJI = ['🐸', '🐰', '⭐', '🌸', '🍀', '🎈', '🐟', '🍓', '☕', '🎵', '🌙', '🍩'];
  const LOCAL_KEY = 'valp_stamps_local', SEEN_KEY = 'valp_stamps_seen', BEST_KEY = 'valp_best_stamps';
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const isMissing = m => /Could not find the function|schema cache|does not exist|PGRST202|404/i.test(String(m || ''));
  const utcDay = (ms = Date.now()) => new Date(ms).toISOString().slice(0, 10);
  const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

  let me = null;              // member profile or null
  let mode = 'loading';       // loading | server | local
  let why = '';               // local mode reason: guest | notReady | offline
  let days = [];              // stamp days 'YYYY-MM-DD', oldest first
  let badge = 0;              // badge being worn (server mode)
  let skew = 0;               // server today minus client today, in days (normally 0)
  let busy = false, fresh = null, board = null, boardState = 'loading';

  const today = () => utcDay(Date.now() + skew * 86400000);
  const stampedToday = () => days.includes(today());
  const nextReset = () => { const d = new Date(); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1) - skew * 86400000; };

  function localDays() {
    try { const a = JSON.parse(store.get(LOCAL_KEY) || '[]'); return Array.isArray(a) ? a.filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x)).sort() : []; }
    catch (e) { return []; }
  }

  let msgTimer = 0;
  function toast(text) {
    const m = $('msg'); m.textContent = text; m.hidden = false;
    clearTimeout(msgTimer); msgTimer = setTimeout(() => { m.hidden = true; }, 3200);
  }

  function burst(el, emo) {
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 12; i++) {
      const b = document.createElement('div'), a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 80;
      b.className = 'burst'; b.textContent = i % 3 ? emo : '✨';
      b.style.left = cx - 12 + 'px'; b.style.top = cy - 12 + 'px';
      b.style.setProperty('--dx', Math.cos(a) * d + 'px'); b.style.setProperty('--dy', Math.sin(a) * d - 30 + 'px');
      b.style.setProperty('--r', (Math.random() * 120 - 60) + 'deg');
      document.body.appendChild(b); setTimeout(() => b.remove(), 950);
    }
  }

  // a short "thunk" made with Web Audio (no sound files)
  let ac = null;
  function thunk(goal) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(60, t + .12);
      g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .18);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .2);
      if (goal) [660, 880, 1320].forEach((f, i) => {
        const o2 = ac.createOscillator(), g2 = ac.createGain(), s = t + .15 + i * .1;
        o2.type = 'square'; o2.frequency.value = f;
        g2.gain.setValueAtTime(.08, s); g2.gain.exponentialRampToValueAtTime(.001, s + .25);
        o2.connect(g2).connect(ac.destination); o2.start(s); o2.stop(s + .3);
      });
    } catch (e) { /* no audio */ }
    if (navigator.vibrate) try { navigator.vibrate(goal ? [30, 60, 30] : 25); } catch (e) { /* not allowed */ }
  }

  // ---------- drawing ----------
  function drawNotice() {
    const n = $('notice');
    const key = mode === 'local' ? { guest: 'st.guest', notReady: 'st.notReady', offline: 'st.offline' }[why] : null;
    n.hidden = !key; if (key) n.innerHTML = T(key);
  }

  function drawCard() {
    const total = days.length, done = stampedToday();
    let card = total ? Math.floor((total - 1) / PER_CARD) + 1 : 1;
    let filled = total - (card - 1) * PER_CARD;
    if (filled === PER_CARD && !done) { card++; filled = 0; }   // a full card: tomorrow's stamp starts the next one
    const first = (card - 1) * PER_CARD;
    $('cardName').textContent = T('st.card', { n: card });
    $('total').textContent = T('st.total', { n: total });
    let h = '';
    for (let i = 0; i < PER_CARD; i++) {
      const num = first + i + 1, goal = BADGES.find(b => b.n === num), day = days[first + i];
      let cls = 'slot' + (goal ? ' goal' : '') + (!day && i === filled && !done && mode !== 'loading' ? ' next' : '');
      let inner = goal ? '<span class="gi">' + goal.ic + '</span>' : String(num);
      if (day) {
        const rot = (hash(day) % 25) - 12;
        const e = goal ? goal.ic : STAMP_EMOJI[hash(day + 'e') % STAMP_EMOJI.length];
        const thump = day === fresh ? ' thump' : '';
        inner = '<div class="stamp' + (goal ? ' goal' : '') + thump + '" style="--rot:' + rot + 'deg"><span class="e">' + e + '</span><span class="d">' +
          (+day.slice(5, 7)) + '/' + (+day.slice(8, 10)) + '</span></div>';
      }
      h += '<div class="' + cls + '" title="' + num + '">' + inner + '</div>';
    }
    $('grid').innerHTML = h;
    fresh = null;
    const btn = $('stampBtn');
    btn.disabled = busy || done || mode === 'loading';
    btn.textContent = busy ? T('st.stamping') : done ? T('st.done') : T('st.stamp');
    drawSub();
  }

  function drawSub() {
    const sub = $('sub');
    if (mode === 'loading') { sub.textContent = T('st.loading'); return; }
    if (stampedToday()) {
      const left = Math.max(0, nextReset() - Date.now()), s = Math.floor(left / 1000);
      const t = String(Math.floor(s / 3600)).padStart(2, '0') + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      const clock = new Date(nextReset()).toLocaleTimeString(VALPLang.get() === 'ko' ? 'ko-KR' : VALPLang.get() === 'vi' ? 'vi-VN' : 'en-US', { hour: 'numeric', minute: '2-digit' });
      sub.innerHTML = T('st.next', { t, clock: esc(clock) });
    } else sub.textContent = days.length ? T('st.ready') : T('st.first');
  }

  function drawBadges() {
    const total = days.length, canWear = mode === 'server';
    $('badges').innerHTML = BADGES.map(b => {
      const got = total >= b.n, worn = canWear && badge === b.n;
      const pct = Math.min(100, Math.round(total / b.n * 100));
      return '<button type="button" class="badge ' + (got ? 'got' : 'locked') + (worn ? ' worn' : '') + '" data-b="' + b.n + '"' + (got && canWear ? '' : ' tabindex="-1"') + '>' +
        '<div class="bi">' + b.ic + '</div><div class="bn">' + esc(T(b.k)) + '</div>' +
        '<div class="bd">' + esc(worn ? T('st.wearing') : got ? T('st.earned') : T('st.need', { n: b.n }) + ' · ' + T('st.left', { n: b.n - total })) + '</div>' +
        (got ? '' : '<div class="bar"><i style="width:' + pct + '%"></i></div>') + '</button>';
    }).join('');
    $('badgeHint').textContent = canWear ? T('st.hintWear') : T('st.hintLocal');
  }

  function drawBoard() {
    const box = $('board');
    if (boardState === 'loading') { box.innerHTML = '<div class="empty">' + esc(T('st.loading')) + '</div>'; return; }
    if (boardState !== 'ready') { box.innerHTML = '<div class="empty">' + esc(T('st.boardOff')) + '</div>'; return; }
    if (!board.length) { box.innerHTML = '<div class="empty">' + esc(T('st.boardEmpty')) + '</div>'; return; }
    const myName = me && me.game_name;
    box.innerHTML = board.map((r, i) => {
      const b = BADGES.find(x => x.n === r.badge);
      const pic = r.sprite_url ? '<img src="' + esc(r.sprite_url) + '" alt="">' : '🙂';
      const mine = myName && r.game_name === myName;
      return '<div class="row' + (mine ? ' me' : '') + '"><span class="rk">' + (i + 1) + '</span><span class="pic">' + pic + '</span>' +
        '<span class="nm">' + esc(r.game_name) + (mine ? ' ' + esc(T('st.me')) : '') + (b ? '<span class="bdg" title="' + esc(T(b.k)) + '">' + b.ic + '</span>' : '') + '</span>' +
        '<span class="tot">📮 ' + r.total + (r.stamped_today ? '<span class="ok" title="' + esc(T('st.today')) + '">✅</span>' : '') + '</span></div>';
    }).join('');
  }

  function drawAll() { drawNotice(); drawCard(); drawBadges(); drawBoard(); }

  function popBadge(b) {
    const canWear = mode === 'server';
    const el = document.createElement('div');
    el.className = 'pop';
    el.innerHTML = '<div class="box"><div class="bi">' + b.ic + '</div><b>' + esc(T('st.popTitle', { b: T(b.k) })) + '</b><p>' + esc(T('st.popBody', { n: b.n })) + '</p>' +
      (canWear ? '<button class="btn gold" type="button" data-wear>' + esc(T('st.popWear')) + '</button>' : '') +
      '<button class="btn" type="button" data-close>' + esc(T('st.popOk')) + '</button></div>';
    el.addEventListener('click', e => {
      if (e.target.closest('[data-wear]')) { wear(b.n); el.remove(); }
      else if (e.target.closest('[data-close]') || e.target === el) el.remove();
    });
    document.body.appendChild(el);
    burst(el.querySelector('.bi'), b.ic);
  }

  // ---------- server ----------
  async function loadMine() {
    if (!me) { mode = 'local'; why = 'guest'; days = localDays(); return; }
    try {
      const { data, error } = await window.VALP.sb.rpc('my_stamps');
      if (error) throw error;
      const row = (data && data[0]) || { days: [], badge: 0, today: null };
      days = (row.days || []).map(String).sort();
      badge = row.badge || 0;
      if (row.today) skew = Math.round((Date.parse(row.today) - Date.parse(utcDay())) / 86400000);
      mode = 'server';
    } catch (e) {
      const m = (e && (e.message || e.code)) || '';
      mode = 'local'; why = isMissing(m) ? 'notReady' : 'offline';
      if (why === 'offline') console.warn('stamps:', e);
      days = localDays();
    }
  }

  async function loadBoard() {
    if (!window.VALP) { boardState = 'off'; return; }
    try {
      const { data, error } = await window.VALP.sb.rpc('stamp_board');
      if (error) throw error;
      board = data || []; boardState = 'ready';
    } catch (e) { boardState = 'off'; }
  }

  async function stamp() {
    if (busy || mode === 'loading' || stampedToday()) { if (stampedToday()) toast(T('st.already')); return; }
    const d = today();
    busy = true; drawCard();
    try {
      if (mode === 'server') {
        const rows = await window.VALP.rpc('stamp_today');
        const r = (rows && rows[0]) || {};
        if (!r.fresh) toast(T('st.already'));
        await loadMine();
        if (!days.includes(d)) days.push(d), days.sort();
      } else {
        const a = localDays(); if (!a.includes(d)) a.push(d);
        store.set(LOCAL_KEY, JSON.stringify(a.sort()));
        days = localDays();
      }
      fresh = d;
      const total = days.length, goal = BADGES.find(b => b.n === total);
      if (+(store.get(BEST_KEY) || 0) < total) store.set(BEST_KEY, String(total));
      busy = false;
      drawAll();
      const card = $('card'); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
      thunk(!!goal);
      setTimeout(() => burst($('stampBtn'), goal ? goal.ic : '📮'), 120);
      toast(T('st.got', { n: total }));
      if (goal && store.get(SEEN_KEY + '_' + goal.n) !== '1') { store.set(SEEN_KEY + '_' + goal.n, '1'); setTimeout(() => popBadge(goal), 700); }
      if (mode === 'server') loadBoard().then(drawBoard);
    } catch (e) {
      const m = (e && e.message) || '';
      busy = false;
      if (isMissing(m)) { mode = 'local'; why = 'notReady'; days = localDays(); drawAll(); stamp(); return; }
      toast(m || 'Error'); drawCard();
    }
  }

  async function wear(n) {
    if (mode !== 'server' || days.length < n) return;
    const want = badge === n ? 0 : n;
    try {
      badge = await window.VALP.rpc('set_stamp_badge', { p_badge: want });
      drawBadges();
      const b = BADGES.find(x => x.n === badge);
      toast(b ? T('st.wore', { b: b.ic + ' ' + T(b.k) }) : T('st.unwore'));
      await loadBoard(); drawBoard();
    } catch (e) { toast((e && e.message) || 'Error'); }
  }

  // ---------- start ----------
  $('stampBtn').addEventListener('click', stamp);
  $('badges').addEventListener('click', e => { const b = e.target.closest('.badge.got'); if (b) wear(+b.dataset.b); });
  VALPLang.onChange(() => drawAll());

  (async () => {
    drawAll();
    if (window.VALP) { try { me = await window.VALP.getProfile(); } catch (e) { me = null; } }
    await Promise.all([loadMine(), loadBoard()]);
    if (days.length && +(store.get(BEST_KEY) || 0) < days.length) store.set(BEST_KEY, String(days.length));
    for (const b of BADGES) if (days.length >= b.n) store.set(SEEN_KEY + '_' + b.n, '1');   // no pop-up for badges earned earlier
    drawAll();
  })();

  // countdown, and a new day while the page stays open
  let lastDay = today();
  setInterval(() => {
    if (document.hidden || mode === 'loading') return;
    if (today() !== lastDay) { lastDay = today(); drawCard(); }
    else if (stampedToday()) drawSub();
  }, 1000);
})();
