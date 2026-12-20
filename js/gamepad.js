// VALP Town - game controller support for every page (2026-12-20).
//
// Loaded by js/sound_master.js only when a controller says hello (the 'gamepadconnected' event), so pages
// without a controller pay nothing. Works with Xbox, PlayStation, Switch Pro and most USB/Bluetooth pads.
//
// How it works:
//   1. The controller is turned into keyboard keys. Stick / D-pad = arrow keys, Ⓐ = Space, Ⓑ = Escape,
//      Start = Enter (each page can choose other keys in PAGES below). Every game that works with a keyboard
//      therefore works with a controller, with no change to the game.
//   2. Button picker: when a key is not used by the page (menus, result boxes, the town's panels), the D-pad
//      moves a yellow ring over the buttons on screen and Ⓐ presses the ringed button. Ⓑ closes the ring.
//      On a game menu Ⓐ / Start ring the main button at once, and press it too when it is a Start / Play / Again button.
//      The Select / View / Share button opens or closes the ring at any time (e.g. the town's ☰ menu).
//   3. A small hint card shows this page's buttons when the controller connects (🎮 chip opens it again).
//   4. VALPTouch.buzz() also rumbles the controller (if vibration is on).
//
//   VALPPad.connected()        true while a controller is plugged in
//   VALPPad.map(page)          the key map used on this page (for tests)
//   VALPPad.hint(show)         show / hide the hint card
//   VALPPad.picker(on)         open / close the button picker
//
// Synthetic key events carry ev.vgp = true. A page can tell VALPPad other keys with window.VALP_PAD = { map, hint }.
window.VALPPad = window.VALPPad || (() => {
  if (!navigator.getGamepads) return null;

  // ---------- language ----------
  const lang = () => {
    if (window.VALPLang && VALPLang.get) return VALPLang.get();
    try { const l = localStorage.getItem('valp_lang'); if (l === 'ko' || l === 'en' || l === 'vi') return l; } catch (e) { /* ignore */ }
    return /^ko/i.test(navigator.language || '') ? 'ko' : 'en';
  };
  const W = {
    move: { en: 'Move', ko: '이동', vi: 'Di chuyển' }, ok: { en: 'OK / action', ko: '확인 / 행동', vi: 'OK / hành động' },
    back: { en: 'Back / pause', ko: '뒤로 / 멈춤', vi: 'Quay lại / tạm dừng' }, start: { en: 'Start', ko: '시작', vi: 'Bắt đầu' },
    pick: { en: 'Pick a button on screen', ko: '화면 버튼 고르기', vi: 'Chọn nút trên màn hình' },
    talk: { en: 'Talk / go in', ko: '말걸기 / 들어가기', vi: 'Nói chuyện / vào' }, run: { en: 'Run (hold)', ko: '달리기 (누르고 있기)', vi: 'Chạy (giữ)' },
    emote: { en: 'Emotes', ko: '감정표현', vi: 'Biểu cảm' }, close: { en: 'Close', ko: '닫기', vi: 'Đóng' },
    menu: { en: 'Menu buttons', ko: '메뉴 버튼', vi: 'Các nút menu' },
    punch: { en: 'Punch', ko: '펀치', vi: 'Đấm' }, kick: { en: 'Kick', ko: '킥', vi: 'Đá' }, special: { en: 'Special', ko: '필살기', vi: 'Tuyệt chiêu' },
    guard: { en: 'Guard', ko: '막기', vi: 'Đỡ' }, throw: { en: 'Throw', ko: '잡기', vi: 'Ném' }, jump: { en: 'Jump', ko: '점프', vi: 'Nhảy' },
    skill: { en: 'Skill', ko: '스킬', vi: 'Kỹ năng' }, bomb: { en: 'Bomb', ko: '폭탄', vi: 'Bom' }, item: { en: 'Item', ko: '아이템', vi: 'Vật phẩm' },
    gas: { en: 'Go', ko: '가속', vi: 'Tăng tốc' }, brake: { en: 'Brake', ko: '브레이크', vi: 'Phanh' }, tongue: { en: 'Tongue', ko: '혀', vi: 'Lưỡi' },
    smash: { en: 'Smash', ko: '스매시', vi: 'Đập bóng' }, pause: { en: 'Pause', ko: '일시정지', vi: 'Tạm dừng' },
    throwball: { en: 'Throw', ko: '던지기', vi: 'Ném' }, splash: { en: 'Splash', ko: '물튀기기', vi: 'Té nước' }, use: { en: 'Use / carry', ko: '사용 / 들기', vi: 'Dùng / mang' },
    lanes: { en: 'Lanes', ko: '레인', vi: 'Làn' }, pick123: { en: 'Choose card 1 / 2 / 3', ko: '카드 1 / 2 / 3 고르기', vi: 'Chọn thẻ 1 / 2 / 3' },
    reroll: { en: 'Reroll', ko: '다시 뽑기', vi: 'Đổi lại' }, flap: { en: 'Flap / fly', ko: '날기', vi: 'Bay' },
    connected: { en: 'Controller connected', ko: '컨트롤러 연결됨', vi: 'Đã kết nối tay cầm' },
    ringHelp: { en: 'press', ko: '누르기', vi: 'bấm' }, ringDone: { en: 'done', ko: '그만', vi: 'xong' },
    hide: { en: 'Hide', ko: '숨기기', vi: 'Ẩn' }
  };
  const t = k => { const v = W[k]; if (!v) return k; return v[lang()] || v.en; };

  // ---------- keys ----------
  // 'Space', 'Enter', 'Escape', 'ArrowUp', 'Shift', 'a' ... 'z', '1' ... '9'
  function K(name) {
    if (name === ' ' || name === 'Space') return { key: ' ', code: 'Space', keyCode: 32 };
    if (name === 'Shift') return { key: 'Shift', code: 'ShiftLeft', keyCode: 16 };
    const named = { Enter: 13, Escape: 27, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Tab: 9 };
    if (named[name]) return { key: name, code: name, keyCode: named[name] };
    if (/^[a-z]$/i.test(name)) return { key: name.toLowerCase(), code: 'Key' + name.toUpperCase(), keyCode: name.toUpperCase().charCodeAt(0) };
    if (/^[0-9]$/.test(name)) return { key: name, code: 'Digit' + name, keyCode: 48 + +name };
    return { key: name, code: name, keyCode: 0 };
  }

  // Buttons (standard layout): A B X Y LB RB LT RT Select Start LS RS Up Down Left Right
  const BTN = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'Select', 'Start', 'LS', 'RS', 'Up', 'Down', 'Left', 'Right'];
  const DEF = { map: { A: ' ', B: 'Escape', Start: 'Enter' }, hint: [['dpad', 'move'], ['A', 'ok'], ['B', 'back'], ['Start', 'start']] };
  // Pages whose games use other keys. map: button -> key, hint: [button, word] rows for the hint card.
  const PAGES = {
    town: { map: { A: ' ', B: 'Escape', X: 'Shift', RB: 'Shift', Y: 'q' },
      hint: [['dpad', 'move'], ['A', 'talk'], ['X', 'run'], ['Y', 'emote'], ['B', 'close'], ['Select', 'menu']] },
    fight: { map: { X: 'a', A: 's', Y: 'd', B: 'Shift', RB: 'Shift', LB: 'f', Start: 'Enter' },
      hint: [['dpad', 'move'], ['X', 'punch'], ['A', 'kick'], ['Y', 'special'], ['B', 'guard'], ['LB', 'throw']] },
    raid: { map: { A: ' ', X: 'j', B: 'Escape' }, hint: [['dpad', 'move'], ['A', 'skill'], ['B', 'back']] },
    worldboss: { map: { A: ' ', X: 'j', B: 'Escape' }, hint: [['dpad', 'move'], ['A', 'skill'], ['B', 'back']] },
    snowball: { map: { A: ' ', X: 'j', B: 'Escape' }, hint: [['dpad', 'move'], ['A', 'throwball'], ['B', 'back']] },
    pond: { map: { A: ' ', X: 'j', B: 'Escape', Y: '1' }, hint: [['dpad', 'move'], ['A', 'splash'], ['B', 'back']] },
    cook: { map: { A: ' ', X: 'e', B: 'Escape' }, hint: [['dpad', 'move'], ['A', 'use'], ['B', 'back']] },
    volley: { map: { A: 'ArrowUp', X: ' ', B: ' ', Start: 'Enter' }, hint: [['dpad', 'move'], ['A', 'jump'], ['X', 'smash']] },
    platform: { map: { A: ' ', B: 'x', X: 'x', Start: 'Escape' }, hint: [['dpad', 'move'], ['A', 'jump'], ['X', 'tongue'], ['Start', 'pause']] },
    scout: { map: { A: ' ', X: '1', Y: '2', B: '3', LB: 'r', Start: 'p' },
      hint: [['dpad', 'move'], ['A', 'start'], ['XYB', 'pick123'], ['LB', 'reroll'], ['Start', 'pause']] },
    bombs: { map: { A: ' ', X: 'x', B: 'Escape' }, hint: [['dpad', 'move'], ['A', 'bomb'], ['B', 'back']] },
    kart: { map: { A: 'ArrowUp', RT: 'ArrowUp', B: 'ArrowDown', LT: 'ArrowDown', X: ' ', RB: ' ' },
      hint: [['dpad', 'move'], ['A', 'gas'], ['B', 'brake'], ['X', 'item']] },
    rhythm: { map: { X: 'd', Y: 'f', A: 'j', B: 'k', LB: ' ', RB: ' ', Start: 'Enter' },
      hint: [['dpad', 'lanes'], ['XYAB', 'lanes'], ['LB', 'lanes'], ['Start', 'start']] },
    run: { map: { A: ' ', B: 'Escape', Start: 'Enter' }, hint: [['dpad', 'move'], ['A', 'jump'], ['B', 'pause']] },
    jump: { map: { A: ' ', B: 'Escape', Start: 'Enter' }, hint: [['dpad', 'move'], ['A', 'jump'], ['B', 'pause']] },
    balloon: { map: { A: ' ', B: 'Escape', Start: 'Enter' }, hint: [['A', 'flap'], ['Start', 'start']] },
    flies: { map: { A: ' ', B: 'Escape', Start: 'Enter' }, hint: [['A', 'flap'], ['Start', 'start']] },
    ski: { map: { A: ' ', B: 'Escape', Start: 'Enter' }, hint: [['dpad', 'move'], ['A', 'jump'], ['Start', 'start']] }
  };
  const pageId = () => (location.pathname.split('/').pop() || 'index.html').replace(/\.html?$/, '') || 'index';
  function conf() {
    const own = window.VALP_PAD || {}, p = PAGES[pageId()] || {};
    return { map: Object.assign({}, DEF.map, p.map || {}, own.map || {}), hint: own.hint || p.hint || DEF.hint };
  }

  // ---------- style ----------
  const css = `
    #vgpRing { position: fixed; z-index: 2147483000; pointer-events: none; border: 4px solid #ffd166; border-radius: 8px;
      box-shadow: 0 0 0 3px #1d2340, 0 0 18px 4px rgba(255, 209, 102, .7); transition: left .08s, top .08s, width .08s, height .08s; }
    #vgpRing b { position: absolute; left: 50%; bottom: 100%; transform: translate(-50%, -6px); white-space: nowrap; background: #1d2340; color: #ffd166;
      font: bold 12px/1.2 sans-serif; padding: 3px 7px; border-radius: 6px; }
    #vgpRing.below b { bottom: auto; top: 100%; transform: translate(-50%, 6px); }
    #vgpHint { position: fixed; left: 50%; bottom: calc(12px + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 2147482990;
      background: rgba(20, 24, 36, .94); color: #fff; border: 3px solid #1d2340; box-shadow: 0 4px 0 #1d2340; border-radius: 10px;
      padding: 8px 12px; font: 13px/1.5 sans-serif; max-width: min(560px, 94vw); display: flex; flex-wrap: wrap; gap: 4px 14px; align-items: center; }
    #vgpHint[hidden] { display: none; }
    #vgpHint .h { width: 100%; color: #ffd166; font-weight: bold; }
    #vgpHint span { white-space: nowrap; }
    #vgpHint .x { margin-left: auto; background: none; border: 0; color: #aab; font: 12px sans-serif; cursor: pointer; padding: 2px 4px; }
    .vgpB { display: inline-flex; align-items: center; justify-content: center; min-width: 20px; height: 20px; padding: 0 4px; border-radius: 10px;
      font: bold 11px/1 sans-serif; color: #fff; background: #555b70; margin-right: 4px; box-shadow: inset 0 -2px 0 rgba(0,0,0,.35); vertical-align: middle; }
    .vgpB.A { background: #3aa655; } .vgpB.B { background: #d9453b; } .vgpB.X { background: #3b7bd9; } .vgpB.Y { background: #d9a93b; }
    #vgpChip { position: fixed; left: max(8px, env(safe-area-inset-left)); bottom: calc(8px + env(safe-area-inset-bottom)); z-index: 2147482980;
      width: 34px; height: 34px; border-radius: 50%; border: 3px solid #1d2340; background: rgba(20, 24, 36, .85); color: #fff; font-size: 16px;
      cursor: pointer; padding: 0; opacity: .75; }
    #vgpChip[hidden] { display: none; }`;
  function style() {
    if (document.getElementById('vgpCss')) return;
    const s = document.createElement('style'); s.id = 'vgpCss'; s.textContent = css; (document.head || document.documentElement).appendChild(s);
  }

  // PlayStation pads show ✕ ○ □ △, Nintendo pads swap the letters' places but we keep the same position names.
  let family = 'xbox';
  const glyph = b => {
    const ps = { A: '✕', B: '○', X: '□', Y: '△', LB: 'L1', RB: 'R1', LT: 'L2', RT: 'R2', Select: 'Share', Start: 'Options' };
    const xb = { Select: 'View', Start: 'Menu' };
    if (family === 'ps' && ps[b]) return ps[b];
    return xb[b] || b;
  };
  const badge = b => b === 'dpad' ? '<i class="vgpB">✚</i>'
    : b.length > 2 && /^[XYAB]+$/.test(b) ? b.split('').map(badge).join('')
    : `<i class="vgpB ${b}">${glyph(b)}</i>`;

  // ---------- hint card ----------
  let hintEl = null, chip = null, hintTimer = 0;
  function hint(show = true) {
    style();
    if (!hintEl) {
      hintEl = document.createElement('div'); hintEl.id = 'vgpHint'; hintEl.hidden = true; hintEl.setAttribute('role', 'note');
      document.body.appendChild(hintEl);
      chip = document.createElement('button'); chip.id = 'vgpChip'; chip.type = 'button'; chip.textContent = '🎮'; chip.hidden = true;
      chip.title = t('connected');
      chip.addEventListener('click', () => hint(hintEl.hidden));
      document.body.appendChild(chip);
    }
    clearTimeout(hintTimer);
    if (!show) { hintEl.hidden = true; chip.hidden = !connected(); return; }
    const c = conf();
    const rows = c.hint.concat(c.hint.some(r => r[0] === 'Select') ? [] : [['Select', 'pick']]);
    hintEl.innerHTML = `<div class="h">🎮 ${t('connected')}</div>` + rows.map(([b, w]) => `<span>${badge(b)}${t(w)}</span>`).join('')
      + `<button class="x" type="button">✕ ${t('hide')}</button>`;
    hintEl.querySelector('.x').onclick = () => hint(false);
    hintEl.hidden = false; chip.hidden = true;
    hintTimer = setTimeout(() => hint(false), 8000);
  }

  // ---------- button picker ----------
  let ring = null, target = null;
  const SEL = 'button, a[href], [role="button"], select, input:not([type="hidden"]), textarea, summary, [tabindex]:not([tabindex="-1"]), .btn';
  const SKIP = '#vtExit, #vgpChip, #vgpHint *, #pad *, .pad *, .vtStick, .vtStick *, [data-vgp-skip], [data-vgp-skip] *';
  function shown(el) {
    if (!el || !el.isConnected || el.disabled || el.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
    const r = el.getBoundingClientRect(); if (r.width < 6 || r.height < 6) return false;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.pointerEvents === 'none' || +cs.opacity < 0.05) return false;
    return true;
  }
  const inView = r => r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
  function uncovered(el, r) {
    const x = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), y = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
    const hit = document.elementFromPoint(x, y);
    return !!hit && (hit === el || el.contains(hit) || hit.contains(el) || (ring && hit === ring));
  }
  function candidates() {
    const all = [...document.querySelectorAll(SEL)].filter(el => !el.matches(SKIP) && shown(el));
    const seen = all.filter(el => !all.some(o => o !== el && o.contains(el) && o.matches('button, a[href]')));   // no buttons inside buttons
    const vis = [], off = [];
    let covered = 0;
    for (const el of seen) {
      const r = el.getBoundingClientRect();
      if (inView(r)) { if (uncovered(el, r)) vis.push(el); else covered++; } else off.push(el);
    }
    // a window over the page (some buttons are covered): only the buttons in front; otherwise long pages can scroll
    const scrolls = document.scrollingElement && document.scrollingElement.scrollHeight > innerHeight + 20;
    return covered || !scrolls ? vis : vis.concat(off.filter(el => getComputedStyle(el).position !== 'fixed'));
  }
  // first button for the ring: the big / main button of the window in front (Start, Again, OK), not the small corner icons
  function best(list) {
    let win = null, ws = -1;
    for (const el of list) {
      const r = el.getBoundingClientRect(); if (!inView(r)) continue;
      let s = Math.min(r.width, 400) * Math.min(r.height, 120);
      if (el.matches('[autofocus], .gold, .primary, .main, .big, [id*="start" i], [id*="play" i], [id*="again" i], [id*="go" i], [type="submit"]')) s *= 3;
      if ((el.textContent || '').trim().length <= 2) s *= 0.3;            // emoji-only icon buttons
      if (/🔒/.test(el.textContent || '') || el.getAttribute('aria-disabled') === 'true') s *= 0.2;   // locked stages
      if (el.closest('#hud, #vtGear, header, nav')) s *= 0.4;
      if (s > ws) { ws = s; win = el; }
    }
    return win || list[0] || null;
  }
  function place() {
    if (!ring || !target) return;
    const r = target.getBoundingClientRect();
    Object.assign(ring.style, { left: (r.left - 6) + 'px', top: (r.top - 6) + 'px', width: (r.width + 12) + 'px', height: (r.height + 12) + 'px' });
    ring.classList.toggle('below', r.top < 40);
  }
  function setTarget(el) {
    style();
    if (!ring) { ring = document.createElement('div'); ring.id = 'vgpRing'; document.body.appendChild(ring); }
    target = el;
    if (!el) { ring.hidden = true; return; }
    ring.hidden = false;
    const r = el.getBoundingClientRect();
    if (!inView(r) || r.bottom > innerHeight - 10 || r.top < 0) el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    ring.innerHTML = `<b>${badge('A')}${t('ringHelp')} · ${badge('B')}${t('ringDone')}</b>`;
    place();
  }
  // A game is being played when its big picture (canvas) is not covered by a menu or result box at its middle.
  // Then a key the game ignores must not bring up the ring (it would hover the pause / sound buttons).
  function playing() {
    let big = null, area = innerWidth * innerHeight * 0.2;
    for (const c of document.querySelectorAll('canvas')) {
      const r = c.getBoundingClientRect(), a = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
      if (a > area && shown(c) || (a > area && getComputedStyle(c).pointerEvents === 'none')) { area = a; big = c; }
    }
    if (!big) return false;
    const r = big.getBoundingClientRect();
    const hit = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2)));
    if (!hit) return false;
    if (hit === big) return true;
    // something on top of the picture: a menu if it holds buttons (a world-map canvas inside a menu counts as menu),
    // otherwise just a label or an effect layer over the game
    for (let n = hit; n && n !== document.body; n = n.parentElement) {
      if (n.contains(big)) break;
      if (n.matches(SEL) || n.querySelector(SEL)) return false;
    }
    return true;
  }
  const pickerOn = () => !!(target && ring && !ring.hidden);
  function picker(on = true) {
    if (!on) { setTarget(null); return false; }
    const el = best(candidates()); setTarget(el); return !!el;
  }
  function move(dx, dy) {
    const list = candidates().filter(el => el !== target);
    if (!target || !list.length) { picker(true); return; }
    const a = target.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    let win = null, ws = Infinity;
    for (const el of list) {
      const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      const along = (x - ax) * dx + (y - ay) * dy; if (along <= 4) continue;
      const side = Math.abs((x - ax) * dy) + Math.abs((y - ay) * dx);
      const s = along + side * 2.2; if (s < ws) { ws = s; win = el; }
    }
    if (win) setTarget(win);
  }
  function press() {
    const el = target; if (!el) return;
    if (el.matches('input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, select')) {
      el.focus(); if (el.showPicker && el.tagName === 'SELECT') { try { el.showPicker(); } catch (e) { /* not allowed */ } }
      setTarget(null); return;
    }
    el.click();
    buzz(15);
    // the button may be gone (a menu closed): drop the ring; the next unused press finds a new one
    setTimeout(() => { if (target === el && !shown(el)) setTarget(null); }, 60);
  }

  // ---------- keys out ----------
  const held = new Set();
  function send(type, name, repeat = false) {
    const k = K(name);
    const ae = document.activeElement;
    const el = ae && ae !== document.body && !/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) && ae.isConnected ? ae : (document.body || document);
    const ev = new KeyboardEvent(type, { key: k.key, code: k.code, keyCode: k.keyCode, which: k.keyCode, bubbles: true, cancelable: true, repeat,
      shiftKey: k.key === 'Shift' && type === 'keydown' });
    try { if (ev.keyCode !== k.keyCode) { Object.defineProperty(ev, 'keyCode', { get: () => k.keyCode }); Object.defineProperty(ev, 'which', { get: () => k.keyCode }); } } catch (e) { /* ignore */ }
    ev.vgp = true;
    const ok = el.dispatchEvent(ev);
    if (type === 'keydown') held.add(name); else held.delete(name);
    return !ok;   // true = the page used the key
  }
  function releaseAll() { [...held].forEach(n => send('keyup', n)); dirs = { l: 0, r: 0, u: 0, d: 0 }; prev = {}; }

  // ---------- rumble ----------
  function buzz(ms = 12) {
    const vibOn = window.VALPSound && VALPSound.get ? VALPSound.get().vib !== false : true;
    if (!vibOn) return;
    for (const gp of pads()) {
      const a = gp.vibrationActuator;
      if (a && a.playEffect) { try { a.playEffect('dual-rumble', { duration: Math.min(200, ms * 2), strongMagnitude: 0.4, weakMagnitude: 0.6 }); } catch (e) { /* ignore */ } }
    }
  }
  function hookBuzz() {
    if (!window.VALPTouch || VALPTouch.__vgp) return;
    const old = VALPTouch.buzz; VALPTouch.__vgp = true;
    VALPTouch.buzz = ms => { if (old) old(ms); buzz(ms); };
  }

  // ---------- reading the controller ----------
  const pads = () => [...(navigator.getGamepads() || [])].filter(g => g && g.connected);
  const connected = () => pads().length > 0;
  let prev = {}, dirs = { l: 0, r: 0, u: 0, d: 0 }, rep = {}, raf = 0;
  const DIRKEY = { l: 'ArrowLeft', r: 'ArrowRight', u: 'ArrowUp', d: 'ArrowDown' };
  const DIRV = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
  function dirPress(d, now) {
    if (pickerOn()) { move(...DIRV[d]); rep[d] = now + 380; return; }
    const used = send('keydown', DIRKEY[d]);
    rep[d] = now + 380;
    if (!used) {   // nobody used the arrow: move the ring over the screen's buttons instead
      send('keyup', DIRKEY[d]);
      if (!playing()) picker(true);
    }
  }
  function dirRepeat(d, now) {
    if (now < rep[d]) return;
    rep[d] = now + 140;
    if (pickerOn()) { move(...DIRV[d]); return; }
    if (held.has(DIRKEY[d])) send('keydown', DIRKEY[d], true);
  }
  function dirRelease(d) { if (held.has(DIRKEY[d])) send('keyup', DIRKEY[d]); }
  function btnDown(name, map) {
    if (name === 'Select' && map.Select === undefined) { if (pickerOn()) picker(false); else { picker(true); hint(true); } return; }
    if (pickerOn()) {
      if (name === 'A') { press(); return; }
      if (name === 'B') { picker(false); return; }
    }
    const key = map[name];
    const used = key ? send('keydown', key) : false;
    // On a menu or result box (no game running), Ⓐ / Start the page did not use: ring the main button at once, and
    // press it straight away when it is clearly a start / play / again button (one press starts the game).
    // Start (outside the town) presses the ringed main button in any case, e.g. the first open stage.
    if (!used && (name === 'A' || name === 'Start') && !pickerOn() && !playing() && picker(true)
      && (startish(target) || (name === 'Start' && pageId() !== 'town' && !locked(target)))) press();
  }
  const START_RE = /^\s*[▶►⏵]|\b(start|play|again|retry|fight|let'?s go)\b|시작|도전|다시 하기|한 판 더|출발|bắt đầu|chơi ngay|chơi lại|thử lại/i;
  const locked = el => !el || el.matches('input, textarea, select') || el.getAttribute('aria-disabled') === 'true' || /🔒/.test(el.textContent || '');
  function startish(el) {
    if (!el || el.matches('input, textarea, select, a[href]:not([role="button"])') || el.getAttribute('aria-disabled') === 'true') return false;
    const txt = (el.textContent || '').trim();
    if (/🔒/.test(txt) || txt.length > 40) return false;
    return el.matches('[autofocus], [id*="start" i], [id*="play" i], [id*="again" i], [id*="retry" i]') || START_RE.test(txt);
  }
  function btnUp(name, map) { const key = map[name]; if (key && held.has(key)) send('keyup', key); }

  function frame(now) {
    raf = 0;
    const list = pads();
    if (!list.length) { releaseAll(); return; }
    if (document.hidden) { raf = requestAnimationFrame(frame); return; }
    const map = conf().map;
    // all pads count as one (two players on one PC can still use keyboard + pad)
    const down = {}; let ax = 0, ay = 0;
    for (const gp of list) {
      gp.buttons.forEach((b, i) => { const n = BTN[i]; if (n && (b.pressed || b.value > 0.5)) down[n] = 1; });
      if (Math.abs(gp.axes[0] || 0) > Math.abs(ax)) ax = gp.axes[0] || 0;
      if (Math.abs(gp.axes[1] || 0) > Math.abs(ay)) ay = gp.axes[1] || 0;
    }
    const on = (d, v, pos) => (dirs[d] ? (pos ? v > 0.35 : v < -0.35) : (pos ? v > 0.55 : v < -0.55));
    const nd = { l: !!(down.Left || on('l', ax, false)), r: !!(down.Right || on('r', ax, true)), u: !!(down.Up || on('u', ay, false)), d: !!(down.Down || on('d', ay, true)) };
    for (const d of ['l', 'r', 'u', 'd']) {
      if (nd[d] && !dirs[d]) dirPress(d, now); else if (nd[d]) dirRepeat(d, now); else if (dirs[d]) dirRelease(d);
      dirs[d] = nd[d];
    }
    for (const n of BTN.slice(0, 12)) {
      if (down[n] && !prev[n]) btnDown(n, map); else if (!down[n] && prev[n]) btnUp(n, map);
    }
    prev = down;
    if (target && !shown(target)) setTarget(null); else place();
    raf = requestAnimationFrame(frame);
  }
  const run = () => { if (!raf) raf = requestAnimationFrame(frame); };

  function hello(gp) {
    const id = (gp && gp.id) || '';
    family = /xbox|045e|xinput/i.test(id) ? 'xbox' : /054c|playstation|dualsense|dualshock|wireless controller/i.test(id) ? 'ps' : 'xbox';
    hookBuzz();
    const go = () => { hint(true); run(); };
    if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  }
  addEventListener('gamepadconnected', e => hello(e.gamepad));
  addEventListener('gamepaddisconnected', () => { if (!connected()) { releaseAll(); setTarget(null); if (hintEl) hint(false); } });
  // real mouse / touch / keyboard use hides the ring (the player put the controller down)
  addEventListener('pointerdown', e => { if (e.isTrusted && pickerOn()) setTarget(null); }, true);
  addEventListener('keydown', e => { if (e.isTrusted && !e.vgp && pickerOn()) setTarget(null); }, true);
  addEventListener('blur', () => releaseAll());
  addEventListener('resize', place); addEventListener('scroll', place, true);

  const first = pads()[0];
  if (first) hello(first);
  return { connected, map: p => Object.assign({}, DEF.map, (PAGES[p || pageId()] || {}).map || {}), hint, picker, buzz, _frame: frame };
})();
