// VALP Town - 📮 house mailboxes for letters (js/letters.js page, supabase/letters.sql).
//
//   Every member's house gets a little mailbox on its right side.
//   My own mailbox raises a red flag and shows "✉️ N" over it when unread letters are waiting,
//   and a short note pops up once per visit. Walk to it and press the action button to open letters.html.
//   At a friend's house, the mailbox offers "Write a letter to <name>" (letters.html?to=<name>).
//   Visitors (guests) see the mailboxes but cannot use them.
//   Unread count: one tiny rpc (letters_unread) at start, every 60 s while the tab is visible, and when you come back to the tab.
//   New letter notice (2026-12-20): a "💌 N" chip under the 📋 Today box (tap = letters.html), "(N)" in the tab title,
//   the app icon badge where the phone supports it, and a soft two-note chime + short buzz when the count goes UP.
//   If letters.sql has not been run yet the count simply stays 0.
//
//   town.js calls: init(opts), spotName(s), interact(s), draw(list), drawScreen(toS).
window.VALPLetters = (() => {
  const L = v => VALPLang.pick(v);
  const TX = {
    mine:     { en: 'My mailbox', ko: '내 우편함', vi: 'Hộp thư của tôi' },
    mineN:    { en: 'My mailbox ✉️ {n}', ko: '내 우편함 ✉️ {n}', vi: 'Hộp thư ✉️ {n}' },
    friend:   { en: 'Mailbox of {name}', ko: '{name}의 우편함', vi: 'Hộp thư của {name}' },
    title:    { en: '📮 My mailbox', ko: '📮 내 우편함', vi: '📮 Hộp thư của tôi' },
    has:      { en: 'You have {n} new letter(s)! 💌', ko: '새 편지가 {n}통 왔어요! 💌', vi: 'Bạn có {n} lá thư mới! 💌' },
    none:     { en: 'No new letters right now. Why not write to a friend?', ko: '지금은 새 편지가 없어요. 친구에게 먼저 써 볼까요?', vi: 'Chưa có thư mới. Viết cho một người bạn nhé?' },
    open:     { en: '📬 Open my mailbox', ko: '📬 우편함 열기', vi: '📬 Mở hộp thư' },
    write:    { en: '✍️ Write a letter', ko: '✍️ 편지 쓰기', vi: '✍️ Viết thư' },
    fTitle:   { en: '📮 {name}\'s mailbox', ko: '📮 {name}의 우편함', vi: '📮 Hộp thư của {name}' },
    fBody:    { en: 'Leave a short letter for {name}. It waits in this mailbox until they read it.', ko: '{name}에게 짧은 편지를 남겨요. 읽을 때까지 이 우편함에서 기다려요.', vi: 'Để lại một lá thư ngắn cho {name}. Thư sẽ chờ trong hộp này đến khi họ đọc.' },
    fWrite:   { en: '✍️ Write to {name}', ko: '✍️ {name}에게 편지 쓰기', vi: '✍️ Viết cho {name}' },
    guest:    { en: 'Letters are for VALP members. Log in to send and get letters.', ko: '편지는 발프 멤버 전용이에요. 로그인하면 편지를 주고받을 수 있어요.', vi: 'Thư dành cho thành viên VALP. Đăng nhập để gửi và nhận thư.' },
    login:    { en: 'Log in', ko: '로그인', vi: 'Đăng nhập' },
    chip:     { en: '💌 {n} new', ko: '💌 새 편지 {n}', vi: '💌 {n} thư mới' },
    toast:    { en: '📮 {n} new letter(s) in your mailbox! Walk to your house to read.', ko: '📮 우편함에 새 편지 {n}통! 우리 집으로 가서 읽어 보세요.', vi: '📮 Có {n} lá thư mới trong hộp thư! Hãy về nhà để đọc.' }
  };
  const FEEDBACK = { x: 57.5, y: 37.5 };   // the town's feedback mailbox (town.js MAILBOX, tiles)
  let o = null, boxes = [], unread = 0, mine = null, toastShown = false, seen = null, chip = null;
  const baseTitle = document.title;
  const T = () => o.T;

  async function refresh() {
    if (!o || o.isGuest || document.hidden) return;
    let n;
    try { n = Math.max(0, (await o.rpc('letters_unread')) | 0); } catch (e) { return; }   // offline / SQL not run: keep what we had
    const more = seen != null && n > seen;
    unread = n; seen = n;
    if (more) { toastShown = false; chime(); }
    if (unread && !toastShown) showToast();
    paintChip();
  }
  // "💌 N" chip under the Today box, "(N)" in the tab title, app badge
  function paintChip() {
    if (!chip) {
      chip = document.createElement('button'); chip.type = 'button'; chip.className = 'btn gold'; chip.id = 'letterChip';
      chip.style.cssText = 'position:fixed;left:10px;top:100px;z-index:5;padding:4px 10px;font-size:13px;display:none';
      chip.onclick = () => { location.href = 'letters.html'; };
      document.body.appendChild(chip);
      setInterval(placeChip, 1500); addEventListener('resize', placeChip);
    }
    chip.textContent = L(TX.chip).replace('{n}', unread);
    chip.style.display = unread ? '' : 'none';
    placeChip();
    document.title = (unread ? '(' + unread + ') ' : '') + baseTitle;
    try { if (navigator.setAppBadge) { if (unread) navigator.setAppBadge(unread); else navigator.clearAppBadge(); } } catch (e) { /* not supported */ }
  }
  function placeChip() {                         // just below the 📋 Today box (it opens and closes), else under the top bar
    if (!chip || !unread) return;
    const t = document.getElementById('todayBox'), r = t && t.getBoundingClientRect();
    chip.style.top = Math.round(r && r.height ? r.bottom + 6 : 60) + 'px';
  }
  function chime() {                             // soft "ding-dong" (the global 🔊 setting applies to every AudioContext)
    try {
      const AC = window.AudioContext || window.webkitAudioContext, ac = new AC(), t0 = ac.currentTime;
      [[880, 0], [660, 0.16]].forEach(([f, d]) => {
        const g = ac.createGain(), osc = ac.createOscillator(); osc.type = 'sine'; osc.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0 + d); g.gain.exponentialRampToValueAtTime(0.18, t0 + d + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 0.5);
        osc.connect(g).connect(ac.destination); osc.start(t0 + d); osc.stop(t0 + d + 0.55);
      });
      setTimeout(() => ac.close(), 1200);
    } catch (e) { /* no audio */ }
    try { if (navigator.vibrate) navigator.vibrate([60, 60, 60]); } catch (e) { /* no vibration */ }
  }

  async function init(opts) {
    o = opts;
    for (const h of o.homes) {
      if (!h.owner) continue;
      const mineHere = o.livesHere(h);
      // right side of the house; one step lower when the town's feedback box already stands there (lot next to it)
      const nearFeedback = Math.abs(h.x + 3.3 - FEEDBACK.x) < 1.6 && Math.abs(h.y + 3 - FEEDBACK.y) < 2;
      const b = { x: (h.x + 3.3) * T(), y: (h.y + (nearFeedback ? 4.3 : 2.95)) * T(), owner: h.owner.game_name, mine: mineHere };
      boxes.push(b);
      if (o.isGuest && !mineHere) {
        o.spots.push({ id: 'letterbox', letters: true, guest: true, to: b.owner, px: b.x, py: b.y + 4, rad: 0.75 * T(), name: 'MAILBOX' });
      } else if (!o.isGuest) {
        const s = { id: 'letterbox', letters: true, mine: mineHere, to: mineHere ? null : b.owner, px: b.x, py: b.y + 4, rad: 0.75 * T(), name: 'MAILBOX' };
        o.spots.push(s);
        if (mineHere) mine = b;
      }
    }
    if (!o.isGuest) {
      refresh();
      setInterval(refresh, 60000);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
    }
    return true;
  }

  function showToast() {
    toastShown = true;
    try { if (sessionStorage.getItem('valp_letters_toast') === String(unread)) return; sessionStorage.setItem('valp_letters_toast', String(unread)); } catch (e) { /* ignore */ }
    const d = document.createElement('div');
    d.textContent = L(TX.toast).replace('{n}', unread);
    d.className = 'townToast'; d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);max-width:min(92vw,520px);z-index:30;'
      + 'background:rgba(60,20,35,.95);color:#fff;border:2px solid #ff8fab;border-radius:10px;padding:10px 14px;'
      + 'font:13px/1.45 Galmuri11,Trebuchet MS,sans-serif;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.4);cursor:pointer;transition:opacity .6s';
    d.onclick = () => { location.href = 'letters.html'; };
    setTimeout(() => document.body.appendChild(d), 3000);
    setTimeout(() => { d.style.opacity = '0'; }, 12000);
    setTimeout(() => d.remove(), 12700);
  }

  function spotName(s) {
    if (s.mine) return unread ? L(TX.mineN).replace('{n}', unread) : L(TX.mine);
    return L(TX.friend).replace('{name}', s.to);
  }

  function interact(s) {
    const e = o.esc;
    if (s.guest) {
      return o.openPanel(L(TX.fTitle).replace('{name}', s.to), '<p>' + e(L(TX.guest)) + '</p><a class="btn gold wide" href="login.html">' + e(L(TX.login)) + '</a>');
    }
    if (s.mine) {
      return o.openPanel(L(TX.title), '<p style="font-size:15px">' + e(unread ? L(TX.has).replace('{n}', unread) : L(TX.none)) + '</p>' +
        '<a class="btn gold wide" href="letters.html">' + e(L(TX.open)) + '</a>' +
        '<a class="btn wide" href="letters.html#write" style="margin-top:8px">' + e(L(TX.write)) + '</a>');
    }
    return o.openPanel(L(TX.fTitle).replace('{name}', s.to), '<p>' + e(L(TX.fBody).replace('{name}', s.to)) + '</p>' +
      '<a class="btn gold wide" href="letters.html?to=' + encodeURIComponent(s.to) + '">' + e(L(TX.fWrite).replace('{name}', s.to)) + '</a>');
  }

  // a small pixel mailbox: wooden post, rounded blue box, red flag (up when letters wait)
  function drawBox(ctx, b, flagUp, t) {
    const x = Math.round(b.x), y = Math.round(b.y);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x - 6, y - 1, 12, 3);                 // shadow
    ctx.fillStyle = '#6b4423'; ctx.fillRect(x - 1, y - 12, 3, 12);                          // post
    ctx.fillStyle = '#3b2a14'; ctx.fillRect(x - 8, y - 22, 16, 11);                         // box outline
    ctx.fillStyle = b.mine ? '#3d7fd9' : '#4f8f5a'; ctx.fillRect(x - 7, y - 21, 14, 9);      // box (mine blue, others green)
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 7, y - 21, 14, 2);            // shine
    ctx.fillStyle = '#1d2340'; ctx.fillRect(x - 5, y - 16, 7, 1);                           // slot
    if (flagUp) {
      const wave = Math.round(Math.sin(t * 6));
      ctx.fillStyle = '#3b2a14'; ctx.fillRect(x + 7, y - 28, 1, 10);
      ctx.fillStyle = '#e5484d'; ctx.fillRect(x + 8, y - 28 + wave, 5, 4);
    } else {
      ctx.fillStyle = '#e5484d'; ctx.fillRect(x + 7, y - 15, 5, 2);
    }
  }

  function draw(list) {
    const ctx = o.ctx, t = o.time();
    for (const b of boxes) list.push({ y: b.y, x: b.x, building: true, draw: () => drawBox(ctx, b, b.mine && unread > 0, t) });
  }

  function drawScreen(toS) {
    if (!mine || !unread) return;
    const t = o.time();
    const [sx, sy] = toS(mine.x, mine.y - 40 - Math.abs(Math.sin(t * 3)) * 6);
    o.tag(sx, sy, '✉️ ' + unread, '#ff8fab');
  }

  return { init, spotName, interact, draw, drawScreen, unread: () => unread };
})();
