// VALP Town - tournament room links for 2-player online games (2026-12-20).
//   tournament.html makes a link per match:  omok.html?room=tk7qpr1m2&vs=Alice|Bob&lbl=Quarter-final%202
//   A game page that loads this file calls VALPRoomLink.auto({...}) once its lobby is set up. Then:
//     - whoever opens the link first makes the room with that exact id (the 'room' param), the other one joins it.
//     - the first name in vs= makes the room a bit sooner, the second name waits longer for it, so both
//       players opening at once still end up in ONE room.
//     - someone who is not in vs= (e.g. the host checking the link) is asked first, so they never take the room by mistake.
//   Used by omok.html, four.html, kart.html, cards.html. No extra network messages: it only reads the game's own lobby presence.
//   auto({ me: () => name, ready: () => lobbyReady, rooms: () => [{name, room}], idle: () => mode === 'menu',
//          host: code => ..., join: (code, hostName) => ..., hostHint?: 'text shown to the room maker' })
window.VALPRoomLink = (() => {
  const P = new URLSearchParams(location.search);
  const code = (P.get('room') || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 20);
  const vs = (P.get('vs') || '').split('|').map(s => s.trim()).filter(Boolean).slice(0, 2);
  const lbl = (P.get('lbl') || '').slice(0, 60);
  const L = window.VALPLang;
  if (L) L.add({
    en: {
      'rl.title': '🏆 Tournament match', 'rl.connecting': 'Finding your match room...', 'rl.waitOther': 'Waiting for {name} to open the link...',
      'rl.making': 'Making the match room...', 'rl.joining': 'Joining the match room...', 'rl.offline': 'Online play is not available right now. Ask the host for help.',
      'rl.notYou': 'This link is for {a} vs {b}. Are you playing in this match?', 'rl.play': '▶ Yes, I play', 'rl.close': '✕',
      'rl.busy': 'You are already playing. Finish or leave first, then open the link again.', 'rl.done': 'In the match room. Good luck!',
      'rl.login': 'Sign in or play as a guest in town first, then open the link again.'
    },
    ko: {
      'rl.title': '🏆 토너먼트 경기', 'rl.connecting': '경기 방을 찾는 중...', 'rl.waitOther': '{name} 님이 링크를 열기를 기다리는 중...',
      'rl.making': '경기 방을 만드는 중...', 'rl.joining': '경기 방에 들어가는 중...', 'rl.offline': '지금은 온라인 대결을 할 수 없어요. 진행자에게 알려 주세요.',
      'rl.notYou': '이 링크는 {a} 대 {b} 경기용이에요. 이 경기 선수인가요?', 'rl.play': '▶ 네, 제가 선수예요', 'rl.close': '✕',
      'rl.busy': '이미 게임 중이에요. 게임을 끝내거나 나간 뒤 링크를 다시 열어 주세요.', 'rl.done': '경기 방에 들어왔어요. 행운을 빌어요!',
      'rl.login': '마을에서 로그인하거나 손님으로 들어간 뒤 링크를 다시 열어 주세요.'
    },
    vi: {
      'rl.title': '🏆 Trận đấu giải', 'rl.connecting': 'Đang tìm phòng thi đấu...', 'rl.waitOther': 'Đang chờ {name} mở link...',
      'rl.making': 'Đang tạo phòng thi đấu...', 'rl.joining': 'Đang vào phòng thi đấu...', 'rl.offline': 'Hiện không chơi online được. Hãy báo người dẫn chương trình.',
      'rl.notYou': 'Link này dành cho trận {a} gặp {b}. Bạn có thi đấu trận này không?', 'rl.play': '▶ Có, tôi thi đấu', 'rl.close': '✕',
      'rl.busy': 'Bạn đang chơi rồi. Hãy chơi xong hoặc thoát ra, rồi mở lại link.', 'rl.done': 'Đã vào phòng thi đấu. Chúc may mắn!',
      'rl.login': 'Hãy đăng nhập hoặc vào thị trấn với tư cách khách, rồi mở lại link.'
    }
  });
  const T = (k, v) => (L ? L.t(k, v) : k);
  const same = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();

  let bar = null, msgEl = null, actEl = null, hideT = 0;
  function banner(text, buttons) {
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'roomLinkBar';
      bar.setAttribute('role', 'status');
      bar.style.cssText = 'position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:9999;max-width:min(560px,94vw);box-sizing:border-box;' +
        'background:#23304f;color:#fff;border:3px solid #f5c542;box-shadow:0 4px 0 #0008;padding:8px 12px;font:15px/1.4 inherit;font-family:inherit;';
      const head = document.createElement('div'); head.style.cssText = 'display:flex;gap:8px;align-items:center;justify-content:space-between;';
      const ttl = document.createElement('b'); ttl.style.color = '#f5c542'; ttl.textContent = T('rl.title') + (lbl ? ' · ' + lbl : '');
      const x = document.createElement('button'); x.type = 'button'; x.textContent = T('rl.close'); x.setAttribute('aria-label', 'close');
      x.style.cssText = 'background:none;border:0;color:#fff;font-size:18px;cursor:pointer;min-width:36px;min-height:36px;';
      x.onclick = () => { stopped = true; bar.remove(); bar = null; };
      head.append(ttl, x);
      msgEl = document.createElement('div');
      actEl = document.createElement('div'); actEl.style.cssText = 'display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;';
      bar.append(head, msgEl, actEl);
      document.body.appendChild(bar);
    }
    clearTimeout(hideT);
    msgEl.textContent = text;
    actEl.innerHTML = '';
    (buttons || []).forEach(([label, fn]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small gold'; b.textContent = label;
      b.style.margin = '0'; b.onclick = fn; actEl.appendChild(b);
    });
  }
  function hideSoon(ms) { clearTimeout(hideT); hideT = setTimeout(() => { if (bar) { bar.remove(); bar = null; } }, ms); }

  let stopped = false, started = false;
  function auto(o) {
    if (!code || started) return;
    started = true;
    const meName = () => { try { return o.me(); } catch (e) { return ''; } };
    if (o.canOnline === false) { banner(T('rl.login')); return; }
    const idx = vs.findIndex(n => same(n, meName()));
    if (vs.length === 2 && idx < 0) {
      banner(T('rl.notYou', { a: vs[0], b: vs[1] }), [[T('rl.play'), () => go(o, 4000)]]);
      return;
    }
    // first name makes the room quickly; second name waits up to 15 s for the first one's room
    go(o, idx === 1 ? 15000 : idx === 0 ? 1200 : 4000);
  }
  function go(o, waitMs) {
    banner(T('rl.connecting'));
    const t0 = Date.now();
    let readyAt = 0;
    const other = vs.find(n => !same(n, o.me()));
    const tick = () => {
      if (stopped) return;
      if (!o.idle()) { banner(T('rl.busy')); hideSoon(6000); return; }
      if (!o.ready()) {
        if (Date.now() - t0 > 15000) { banner(T('rl.offline')); return; }
        setTimeout(tick, 300); return;
      }
      if (!readyAt) readyAt = Date.now() + Math.random() * 700;   // a little random so two "makers" rarely tie
      const found = (o.rooms() || []).find(x => x && x.room === code && x.name && !same(x.name, o.me()));
      if (found) { banner(T('rl.joining')); o.join(code, found.name); banner(T('rl.done')); hideSoon(4000); return; }
      if (Date.now() - readyAt >= waitMs) {
        banner(T('rl.making')); o.host(code);
        banner(o.hostHint || T('rl.done')); hideSoon(o.hostHint ? 12000 : 4000); return;
      }
      if (other && waitMs > 3000) banner(T('rl.waitOther', { name: other }));
      setTimeout(tick, 400);
    };
    tick();
  }
  return { code, vs, label: lbl, auto };
})();
