// VALP Town - shared phone controls for every page (2026-12-09).
//
//   VALPTouch.isTouch                       true on phones / tablets
//   VALPTouch.settings()                    { size, alpha, left, vib } (saved in localStorage 'valp_pad')
//   VALPTouch.onChange(fn)                  run fn() after the settings change (resize, move buttons)
//   VALPTouch.buzz(ms)                      a short vibration, if the player allows it
//   VALPTouch.bindButtons(sel, state)       hold-buttons: state[btn.dataset.k] = 1 while held (with a buzz)
//   VALPTouch.stick(el)                     an on-screen joystick inside el -> { x, y, on } (x, y from -1 to 1)
//   VALPTouch.ghost(text)                   a faint "drag here to move" circle (floating joysticks) -> { show(bool) }
//   VALPTouch.place(canvas, W, H, opt)      size the game canvas so the buttons do not cover it
//   VALPTouch.preferLandscape()             on a phone held upright: "turn your phone" screen (Android: fullscreen + lock)
//   VALPTouch.countdown(lines)              "Get ready" message + 3, 2, 1, GO! (a Promise; 3 seconds)
//   VALPTouch.exitButton(opt)               an ✕ in the top right corner of every screen: back to town
//   VALPTouch.openSettings()                the ⚙️ settings window (sound + volume + vibration for every page, and on phones
//                                           button size, see-through, left hand). Sound lives in js/sound_master.js (VALPSound).
//
// Buttons on the pages read the CSS variables --pad-scale and --pad-alpha, and the class body.pad-left (left-hand mode).
window.VALPTouch = (() => {
  const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
  const KEY = 'valp_pad', DEF = { size: 1, alpha: 0.9, left: false, vib: true };
  let S = { ...DEF };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private mode */ }
  const listeners = [];

  const lang = () => {
    if (window.VALPLang) return VALPLang.get();
    try { const l = localStorage.getItem('valp_lang'); if (l === 'ko' || l === 'en' || l === 'vi') return l; } catch (e) { /* ignore */ }
    return /^ko/i.test(navigator.language || '') ? 'ko' : 'en';
  };
  const TX = {
    en: { rotate: 'Turn your phone sideways', rotateSub: 'This game is easier to play in landscape.', full: '⛶ Fullscreen + landscape',
      stay: 'Keep playing upright', ready: 'Get ready!', go: 'GO!', exitAsk: 'Leave the game and go back to town?', settings: '⚙️ Settings',
      size: 'Button size', alpha: 'See-through', left: 'Left-hand mode (swap sides)', vib: 'Vibration', fullscreen: '⛶ Fullscreen',
      reset: 'Reset', close: 'Close', drag: 'Drag to move', exit: 'Back to town' },
    ko: { rotate: '휴대폰을 가로로 돌려주세요', rotateSub: '이 게임은 가로 화면이 더 편해요.', full: '⛶ 전체화면 + 가로로',
      stay: '세로로 그냥 할게요', ready: '준비하세요!', go: '시작!', exitAsk: '게임을 끝내고 마을로 돌아갈까요?', settings: '⚙️ 설정',
      size: '버튼 크기', alpha: '불투명도', left: '왼손 모드 (좌우 바꾸기)', vib: '진동', fullscreen: '⛶ 전체화면',
      reset: '처음대로', close: '닫기', drag: '끌어서 이동', exit: '마을로' }
  };
  TX.vi = { rotate: 'Xoay ngang điện thoại', rotateSub: 'Trò này chơi màn hình ngang dễ hơn.', full: '⛶ Toàn màn hình + xoay ngang',
    stay: 'Cứ chơi màn hình dọc', ready: 'Chuẩn bị!', go: 'BẮT ĐẦU!', exitAsk: 'Rời trò chơi và về thị trấn?', settings: '⚙️ Cài đặt',
    size: 'Cỡ nút', alpha: 'Độ trong suốt', left: 'Chế độ tay trái (đổi bên)', vib: 'Rung', fullscreen: '⛶ Toàn màn hình',
    reset: 'Đặt lại', close: 'Đóng', drag: 'Kéo để di chuyển', exit: 'Về thị trấn' };
  const tx = k => (TX[lang()] || TX.en)[k];
  const pick = v => (v && typeof v === 'object') ? (v[lang()] != null ? v[lang()] : v.en) : v;

  // ---------- styles ----------
  const css = `
    #vtRotate, #vtCount, #vtSet { position: fixed; inset: 0; z-index: 900; display: flex; align-items: center; justify-content: center; }
    #vtRotate { background: rgba(10, 12, 18, .94); flex-direction: column; gap: 12px; text-align: center; padding: 20px; color: var(--ink, #fff); }
    #vtRotate .ph { font-size: 64px; animation: vtTurn 1.6s ease-in-out infinite; }
    @keyframes vtTurn { 0%, 30% { transform: rotate(0); } 60%, 100% { transform: rotate(-90deg); } }
    #vtRotate b { font-size: 20px; color: var(--gold, #ffd166); }
    #vtRotate .btn { min-width: 220px; }
    #vtCount { pointer-events: none; flex-direction: column; gap: 8px; background: rgba(10, 12, 18, .45); text-align: center; color: #fff; }
    #vtCount .t { font-size: 22px; color: var(--gold, #ffd166); text-shadow: 0 3px 0 #1d2340; }
    #vtCount .n { font-size: min(84px, 18vw); font-weight: bold; line-height: 1; color: #fff; text-shadow: 0 5px 0 #1d2340; animation: vtPop .9s ease-out; }
    #vtCount .l { background: rgba(20, 24, 36, .9); border: 3px solid var(--line, #1d2340); padding: 6px 12px; font-size: 14px; max-width: 92vw; line-height: 1.5; }
    @keyframes vtPop { from { transform: scale(1.8); opacity: 0; } 25% { transform: scale(1); opacity: 1; } }
    #vtExit, #vtGear { position: fixed; top: max(8px, env(safe-area-inset-top)); z-index: 950; width: 40px; height: 40px; padding: 0; margin: 0;
      font: bold 20px/1 sans-serif; border: 3px solid var(--line, #1d2340); box-shadow: 0 3px 0 var(--line, #1d2340); cursor: pointer; }
    #vtExit { right: max(8px, env(safe-area-inset-right)); background: #e0483e; color: #fff; }
    #vtGear { right: calc(max(8px, env(safe-area-inset-right)) + 48px); background: #2c3350; color: #fff; font-size: 18px; }
    #vtExit:active, #vtGear:active { transform: translateY(3px); box-shadow: 0 0 0 var(--line, #1d2340); }
    #vtSet { background: rgba(10, 12, 18, .75); z-index: 960; }
    #vtSet .box { width: min(380px, 92vw); margin: 0; max-height: 90vh; overflow: auto; }
    #vtSet label { display: block; margin: 10px 0 2px; }
    #vtSet input[type=range] { width: 100%; }
    #vtSet .ck { display: flex; gap: 8px; align-items: center; margin: 10px 0; }
    #vtSet .ck input { width: 22px; height: 22px; margin: 0; }
    .vtStick { position: relative; touch-action: none; border-radius: 50%; background: rgba(255, 255, 255, .18);
      border: 4px solid rgba(29, 35, 64, .9); box-shadow: inset 0 0 0 3px rgba(255, 255, 255, .35); pointer-events: auto; }
    .vtStick i { position: absolute; left: 50%; top: 50%; width: 46%; height: 46%; margin: -23% 0 0 -23%; border-radius: 50%;
      background: var(--gold, #ffd166); border: 4px solid var(--line, #1d2340); box-sizing: border-box; pointer-events: none; }
    #vtGhost { position: fixed; bottom: calc(26px + env(safe-area-inset-bottom)); left: 26px; z-index: 4; pointer-events: none;
      width: calc(110px * var(--pad-scale, 1)); height: calc(110px * var(--pad-scale, 1)); border-radius: 50%;
      border: 3px dashed rgba(255, 255, 255, .45); background: rgba(255, 255, 255, .08); opacity: var(--pad-alpha, .9);
      display: flex; align-items: center; justify-content: center; text-align: center; color: rgba(255, 255, 255, .8); font-size: 12px; transition: opacity .2s; }
    body.pad-left #vtGhost { left: auto; right: 26px; }
    #vtGhost.off { opacity: 0; }`;
  function style() {
    if (document.getElementById('vtCss')) return;
    const s = document.createElement('style'); s.id = 'vtCss'; s.textContent = css; document.head.appendChild(s);
  }

  // ---------- settings ----------
  function apply() {
    const r = document.documentElement.style;
    r.setProperty('--pad-scale', String(S.size)); r.setProperty('--pad-alpha', String(S.alpha));
    if (document.body) document.body.classList.toggle('pad-left', !!S.left);
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ }
    apply(); listeners.forEach(fn => { try { fn(S); } catch (e) { console.warn(e); } });
  }
  const onChange = fn => { if (typeof fn === 'function') listeners.push(fn); };
  if (document.body) apply(); else document.addEventListener('DOMContentLoaded', apply);

  const vibOn = () => window.VALPSound ? VALPSound.get().vib : S.vib;
  function buzz(ms = 12) { if (vibOn() && navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) { /* ignore */ } } }

  // ---------- fullscreen + landscape ----------
  const canFull = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
  const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  async function fullscreen(on = !isFull()) {
    try {
      if (on && !isFull()) await (document.documentElement.requestFullscreen
        ? document.documentElement.requestFullscreen({ navigationUI: 'hide' }) : document.documentElement.webkitRequestFullscreen());
      else if (!on && isFull()) await (document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen());
    } catch (e) { /* not allowed here */ }
  }
  async function lockLandscape() {
    await fullscreen(true);
    try { await screen.orientation.lock('landscape'); } catch (e) { /* iPhone and desktop browsers cannot lock */ }
  }
  const portrait = () => matchMedia('(orientation: portrait)').matches;

  // On a phone held upright, a game that wants landscape shows a "turn your phone" screen.
  // The player can still choose to keep playing upright (remembered for this visit of the page).
  function preferLandscape() {
    if (!isTouch) return;
    style();
    const skipKey = 'vt_portrait_ok:' + location.pathname;
    let el = null;
    const check = () => {
      let skip = false; try { skip = sessionStorage.getItem(skipKey) === '1'; } catch (e) { /* ignore */ }
      const want = portrait() && !skip;
      if (want && !el) {
        el = document.createElement('div'); el.id = 'vtRotate';
        el.innerHTML = `<div class="ph">📱</div><b>${tx('rotate')}</b><div class="hint">${tx('rotateSub')}</div>
          ${canFull ? `<button class="btn gold" type="button" id="vtFull">${tx('full')}</button>` : ''}
          <button class="btn ghost" type="button" id="vtStay">${tx('stay')}</button>`;
        document.body.appendChild(el);
        if (canFull) el.querySelector('#vtFull').onclick = () => lockLandscape().then(check);
        el.querySelector('#vtStay').onclick = () => { try { sessionStorage.setItem(skipKey, '1'); } catch (e) { /* ignore */ } check(); };
      } else if (!want && el) { el.remove(); el = null; }
    };
    if (document.body) check(); else document.addEventListener('DOMContentLoaded', check);
    addEventListener('resize', check);
    if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', check);
  }

  // ---------- 3, 2, 1, GO! ----------
  let cdTimer = null;
  function countdown(lines, secs = 3) {
    style();
    clearInterval(cdTimer);
    const old = document.getElementById('vtCount'); if (old) old.remove();
    const el = document.createElement('div'); el.id = 'vtCount';
    const ls = (Array.isArray(lines) ? lines : lines ? [lines] : []).map(pick).filter(Boolean);
    el.innerHTML = `<div class="t">${tx('ready')}</div><div class="n">${secs}</div>${ls.length ? `<div class="l">${ls.map(esc).join('<br>')}</div>` : ''}`;
    document.body.appendChild(el);
    buzz(15);
    return new Promise(res => {
      let n = secs;
      cdTimer = setInterval(() => {
        n--;
        const num = el.querySelector('.n'), fresh = num.cloneNode(); fresh.textContent = n > 0 ? n : tx('go');
        num.replaceWith(fresh);
        buzz(n > 0 ? 15 : 60);
        if (n <= 0) { clearInterval(cdTimer); setTimeout(() => el.remove(), 600); res(); }
      }, 1000);
    });
  }
  function stopCountdown() { clearInterval(cdTimer); const el = document.getElementById('vtCount'); if (el) el.remove(); }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- ✕ (and ⚙️) in the top right corner ----------
  //   opt.href: where ✕ goes (town.html);  opt.ask(): true while a game is running (then it asks first);  opt.onExit(): clean up first
  function exitButton(opt = {}) {
    style();
    const b = document.createElement('button'); b.id = 'vtExit'; b.type = 'button'; b.textContent = '✕';
    const label = () => { b.title = tx('exit'); b.setAttribute('aria-label', tx('exit')); };
    label(); if (window.VALPLang) VALPLang.onChange(label);
    b.onclick = () => {
      if (opt.ask && opt.ask() && !confirm(tx('exitAsk'))) return;
      try { if (opt.onExit) opt.onExit(); } catch (e) { console.warn(e); }
      location.href = opt.href || 'town.html';
    };
    document.body.appendChild(b);
    document.body.classList.add('has-vt-exit');
    if (opt.gear !== false && (isTouch || window.VALPSound)) {
      const g = document.createElement('button'); g.id = 'vtGear'; g.type = 'button'; g.textContent = '⚙️'; g.title = tx('settings');
      g.onclick = openSettings; document.body.appendChild(g);
      document.body.classList.add('has-vt-gear');
    }
    return b;
  }

  // ---------- ⚙️ controls window ----------
  function openSettings() {
    style();
    let el = document.getElementById('vtSet'); if (el) el.remove();
    el = document.createElement('div'); el.id = 'vtSet';
    el.innerHTML = `<div class="box">
      <h2 style="margin-top:0">${tx('settings')}</h2>
      <div id="vtSnd"></div>
      <div id="vtPadRows"${isTouch ? '' : ' hidden'}>
      <label>${tx('size')} <b id="vtSz"></b><input type="range" id="vtSize" min="0.7" max="1.5" step="0.05"></label>
      <label>${tx('alpha')} <b id="vtAl"></b><input type="range" id="vtAlpha" min="0.3" max="1" step="0.05"></label>
      <div class="ck"><input type="checkbox" id="vtLeft"><label for="vtLeft" style="margin:0">${tx('left')}</label></div>
      ${window.VALPSound ? '' : `<div class="ck"><input type="checkbox" id="vtVib"><label for="vtVib" style="margin:0">${tx('vib')}</label></div>`}
      </div>
      <div class="btns">${canFull ? `<button class="btn" type="button" id="vtFs">${tx('fullscreen')}</button>` : ''}
        <button class="btn ghost" type="button" id="vtReset"${isTouch ? '' : ' hidden'}>${tx('reset')}</button><button class="btn gold" type="button" id="vtClose">${tx('close')}</button></div></div>`;
    document.body.appendChild(el);
    const $ = id => el.querySelector('#' + id);
    const paint = () => {
      $('vtSize').value = S.size; $('vtAlpha').value = S.alpha; $('vtLeft').checked = !!S.left; if ($('vtVib')) $('vtVib').checked = !!S.vib;
      $('vtSz').textContent = Math.round(S.size * 100) + '%'; $('vtAl').textContent = Math.round(S.alpha * 100) + '%';
    };
    paint();
    $('vtSize').oninput = e => { S.size = +e.target.value; save(); paint(); };
    $('vtAlpha').oninput = e => { S.alpha = +e.target.value; save(); paint(); };
    $('vtLeft').onchange = e => { S.left = e.target.checked; save(); };
    if ($('vtVib')) $('vtVib').onchange = e => { S.vib = e.target.checked; save(); buzz(40); };
    if (window.VALPSound) { VALPSound.style(); VALPSound.rows($('vtSnd')); if (window.VALPAccess) VALPAccess.rows($('vtSnd')); if (isTouch) $('vtSnd').insertAdjacentHTML('beforeend', '<hr style="opacity:.3">'); }
    $('vtReset').onclick = () => { S = { ...DEF, vib: S.vib }; save(); paint(); };
    if ($('vtFs')) $('vtFs').onclick = () => fullscreen();
    $('vtClose').onclick = () => el.remove();
    el.addEventListener('click', e => { if (e.target === el) el.remove(); });
  }

  // ---------- hold-buttons ----------
  function bindButtons(sel, state, onPress) {
    document.querySelectorAll(sel).forEach(btn => {
      const set = on => {
        if (on && !state[btn.dataset.k]) { buzz(10); if (onPress) onPress(btn.dataset.k); }
        state[btn.dataset.k] = on ? 1 : 0; btn.classList.toggle('on', on);
      };
      btn.addEventListener('pointerdown', e => { e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } set(true); });
      btn.addEventListener('pointerup', () => set(false));
      btn.addEventListener('pointercancel', () => set(false));
      btn.addEventListener('lostpointercapture', () => set(false));
      btn.addEventListener('contextmenu', e => e.preventDefault());
    });
  }

  // ---------- on-screen joystick (always visible) ----------
  function stick(el) {
    style();
    el.classList.add('vtStick');
    const knob = document.createElement('i'); el.appendChild(knob);
    const st = { x: 0, y: 0, on: false, id: null };
    const move = e => {
      const r = el.getBoundingClientRect(), rad = r.width / 2;
      let dx = (e.clientX - (r.left + rad)) / rad, dy = (e.clientY - (r.top + rad)) / rad;
      const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
      st.x = dx; st.y = dy;
      knob.style.transform = `translate(${dx * rad * 0.55}px, ${dy * rad * 0.55}px)`;
    };
    const end = () => { st.on = false; st.id = null; st.x = 0; st.y = 0; knob.style.transform = ''; };
    el.addEventListener('pointerdown', e => {
      e.preventDefault(); if (st.on) return;
      st.on = true; st.id = e.pointerId; try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      buzz(8); move(e);
    });
    el.addEventListener('pointermove', e => { if (st.on && e.pointerId === st.id) move(e); });
    el.addEventListener('pointerup', e => { if (e.pointerId === st.id) end(); });
    el.addEventListener('pointercancel', end);
    el.addEventListener('lostpointercapture', end);
    el.addEventListener('contextmenu', e => e.preventDefault());
    st.reset = end;
    return st;
  }

  // a faint circle that shows where to drag (for the floating joysticks in the town and the raid)
  function ghost(text) {
    style();
    const el = document.createElement('div'); el.id = 'vtGhost'; el.textContent = text || tx('drag');
    if (window.VALPLang && !text) VALPLang.onChange(() => { el.textContent = tx('drag'); });
    document.body.appendChild(el);
    return { el, show(on) { el.classList.toggle('off', !on); }, text(t) { el.textContent = t; } };
  }

  // ---------- canvas size ----------
  // Fit the game picture (W x H) on the screen. On a phone the buttons get room of their own:
  //   landscape: opt.side px free at the left and right (the picture shrinks a little if the sides are too narrow)
  //   upright:   the picture sits at the top (under opt.top px), the buttons below it (opt.bottom px)
  function place(cv, W, H, opt = {}) {
    const top = opt.top != null ? opt.top : 52, sc = S.size;
    let fit, upright = false;
    if (isTouch && opt.pad !== false && portrait()) {
      upright = true;
      fit = Math.min(innerWidth / W, (innerHeight - top - (opt.bottom || 0) * sc) / H);
    } else if (isTouch && opt.pad !== false) {
      const side = (opt.side || 0) * sc, fitH = innerHeight / H;
      const free = (innerWidth - W * fitH) / 2;
      fit = free >= side ? fitH : Math.max((innerWidth - 2 * side) / W, fitH * (opt.minShrink || 0.72));
      fit = Math.min(fit, fitH);
    } else fit = Math.min(innerWidth / W, innerHeight / H);
    fit = Math.max(0.3, fit);
    const w = Math.floor(W * fit), h = Math.floor(H * fit);
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    if (upright) { cv.style.top = top + 'px'; cv.style.transform = 'translate(-50%, 0)'; }
    else { cv.style.top = '50%'; cv.style.transform = 'translate(-50%, -50%)'; }
    return fit;
  }

  return { isTouch, settings: () => ({ ...S }), onChange, buzz, bindButtons, stick, ghost, place, preferLandscape, portrait,
    countdown, stopCountdown, exitButton, openSettings, fullscreen, canFull, tx };
})();
