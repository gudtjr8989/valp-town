// VALP Town - one sound + volume + vibration setting for every page (2026-12-20).
//
// Load this file FIRST on a page (before any game script), so it is in place before a game makes its sound engine.
// Games do not need to change: every Web Audio sound goes through one master volume, every <audio>/<video> volume
// is scaled the same way, and navigator.vibrate() does nothing while vibration is off.
// The games' own 🔊/🔇 buttons keep working on top of this (both must be on to hear a game).
//
//   VALPSound.get()                 { on, vol, vib }  (saved in localStorage 'valp_sound'; vol from 0 to 1)
//   VALPSound.set({ on, vol, vib }) change and save (every open page of the town follows, other tabs too)
//   VALPSound.level()               the loudness now, 0 to 1 (0 while sound is off)
//   VALPSound.onChange(fn)          run fn(settings) after a change
//   VALPSound.openPanel()           the small 🔊 window (sound on/off, volume, vibration)
//   VALPSound.youtube(player)       make a YouTube IFrame player follow the setting (rhythm game)
//   <button data-vsound>            any element with data-vsound opens the window and shows 🔊 / 🔇
//                                   (data-vsound="label" also shows the word "Sound")
window.VALPSound = window.VALPSound || (() => {
  const KEY = 'valp_sound';
  const S = { on: true, vol: 0.8, vib: true };
  const read = () => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) Object.assign(S, JSON.parse(raw));
      else {   // first visit after this update: keep the old vibration choice from the ⚙️ controls window
        const pad = JSON.parse(localStorage.getItem('valp_pad') || '{}');
        if (pad.vib === false) S.vib = false;
      }
    } catch (e) { /* private mode */ }
    S.on = S.on !== false; S.vib = S.vib !== false;
    S.vol = Math.min(1, Math.max(0, Number.isFinite(+S.vol) ? +S.vol : 0.8));
  };
  read();
  const listeners = [];
  // the slider feels even when the loudness grows with its square (50% on the slider = clearly half as loud)
  const level = () => S.on ? S.vol * S.vol : 0;

  // ---------- Web Audio: every AudioContext gets a master volume in front of the speakers ----------
  const ctxs = [];
  const NAC = window.AudioContext || window.webkitAudioContext;
  if (NAC && !NAC.__valp) {
    class VAC extends NAC {
      constructor(...a) {
        super(...a);
        try {
          const real = super.destination, g = this.createGain();
          g.gain.value = level(); g.connect(real);
          Object.defineProperty(this, 'destination', { value: g, configurable: true });
          this.__valpGain = g;
          ctxs.push(typeof WeakRef === 'function' ? new WeakRef(this) : this);
        } catch (e) { /* keep the plain context */ }
      }
    }
    VAC.__valp = true;
    if (window.AudioContext) window.AudioContext = VAC;
    if (window.webkitAudioContext) window.webkitAudioContext = VAC;
  }
  function applyAudio() {
    const v = level();
    for (let i = ctxs.length - 1; i >= 0; i--) {
      const c = ctxs[i] && ctxs[i].deref ? ctxs[i].deref() : ctxs[i];
      if (!c || c.state === 'closed') { ctxs.splice(i, 1); continue; }
      try { c.__valpGain.gain.setTargetAtTime(v, c.currentTime, 0.03); } catch (e) { try { c.__valpGain.gain.value = v; } catch (e2) { /* ignore */ } }
    }
  }

  // ---------- <audio> / <video>: the page's volume times ours ----------
  const media = new Set(), want = new WeakMap();
  const MP = window.HTMLMediaElement && HTMLMediaElement.prototype;
  const vd = MP && Object.getOwnPropertyDescriptor(MP, 'volume');
  const clamp = x => Math.min(1, Math.max(0, x));
  function applyEl(el) {
    try {
      if (!want.has(el)) want.set(el, vd.get.call(el));
      vd.set.call(el, clamp(want.get(el) * level()));
    } catch (e) { /* ignore */ }
  }
  if (vd && vd.set && !MP.__valp) {
    MP.__valp = true;
    Object.defineProperty(MP, 'volume', {
      configurable: true, enumerable: true,
      get() { return want.has(this) ? want.get(this) : vd.get.call(this); },
      set(v) { want.set(this, clamp(+v || 0)); media.add(this); applyEl(this); }
    });
    const play = MP.play;
    MP.play = function () { media.add(this); applyEl(this); return play.apply(this, arguments); };
  }
  const applyMedia = () => media.forEach(el => { if (!el.isConnected && el.paused) media.delete(el); else applyEl(el); });

  // ---------- YouTube players (rhythm game real songs) ----------
  const tubes = new Set();
  function applyTube(p) {
    try { if (S.on) { p.unMute(); p.setVolume(Math.round(level() * 100)); } else p.mute(); } catch (e) { tubes.delete(p); }
  }
  const youtube = p => { if (p) { tubes.add(p); applyTube(p); } return p; };

  // ---------- vibration ----------
  if (navigator.vibrate && !navigator.vibrate.__valp) {
    const vib = navigator.vibrate.bind(navigator);
    const wrapped = function (pat) { if (!S.vib) return false; try { return vib(pat); } catch (e) { return false; } };
    wrapped.__valp = true;
    try { navigator.vibrate = wrapped; } catch (e) { /* read-only in some browsers */ }
    if (navigator.vibrate !== wrapped) {
      try { Object.defineProperty(navigator, 'vibrate', { value: wrapped, configurable: true, writable: true }); } catch (e) { /* ignore */ }
    }
  }

  // ---------- change + save ----------
  function applyAll() {
    applyAudio(); applyMedia(); tubes.forEach(applyTube); paintButtons();
    listeners.forEach(fn => { try { fn({ ...S }); } catch (e) { console.warn(e); } });
  }
  function set(ch) {
    if (!ch) return get();
    if ('on' in ch) S.on = !!ch.on;
    if ('vib' in ch) S.vib = !!ch.vib;
    if ('vol' in ch) S.vol = clamp(+ch.vol || 0);
    if ('vol' in ch && S.vol > 0 && !('on' in ch)) S.on = true;   // moving the slider up turns the sound back on
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ }
    if ('vib' in ch && !S.vib && navigator.vibrate) { try { navigator.vibrate(0); } catch (e) { /* ignore */ } }
    applyAll();
    return get();
  }
  const get = () => ({ ...S });
  const onChange = fn => { if (typeof fn === 'function') listeners.push(fn); };
  addEventListener('storage', e => { if (e.key === KEY) { read(); applyAll(); } });   // changed in another tab
  addEventListener('pageshow', e => { if (e.persisted) { read(); applyAll(); } });    // came back with the Back button

  // ---------- words ----------
  const lang = () => {
    if (window.VALPLang && VALPLang.get) return VALPLang.get();
    try { const l = localStorage.getItem('valp_lang'); if (l === 'ko' || l === 'en' || l === 'vi') return l; } catch (e) { /* ignore */ }
    return /^ko/i.test(navigator.language || '') ? 'ko' : 'en';
  };
  const TX = {
    en: { title: '🔊 Sound', sound: 'Sound', on: 'On', off: 'Off', vol: 'Volume', vib: 'Vibration (phones)', test: '🔔 Test',
      note: 'This setting works in the town and in every game. A game\'s own 🔇 button still works too.', close: 'Close' },
    ko: { title: '🔊 소리 설정', sound: '소리', on: '켜짐', off: '꺼짐', vol: '음량', vib: '진동 (휴대폰)', test: '🔔 들어보기',
      note: '마을과 모든 게임에 똑같이 적용돼요. 게임 안의 🔇 버튼도 그대로 쓸 수 있어요.', close: '닫기' },
    vi: { title: '🔊 Âm thanh', sound: 'Âm thanh', on: 'Bật', off: 'Tắt', vol: 'Âm lượng', vib: 'Rung (điện thoại)', test: '🔔 Nghe thử',
      note: 'Áp dụng cho thị trấn và mọi trò chơi. Nút 🔇 trong từng trò vẫn dùng được.', close: 'Đóng' }
  };
  const tx = k => (TX[lang()] || TX.en)[k];

  // ---------- a short test sound ----------
  let tctx = null;
  function beep() {
    try {
      tctx = tctx || new (window.AudioContext || window.webkitAudioContext)();
      if (tctx.state === 'suspended') tctx.resume();
      const t = tctx.currentTime;
      [660, 880].forEach((f, i) => {
        const o = tctx.createOscillator(), g = tctx.createGain();
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + i * 0.1); g.gain.exponentialRampToValueAtTime(0.25, t + i * 0.1 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.1 + 0.18);
        o.connect(g); g.connect(tctx.destination); o.start(t + i * 0.1); o.stop(t + i * 0.1 + 0.2);
      });
    } catch (e) { /* no sound here */ }
  }

  // ---------- the 🔊 window ----------
  const css = `
    #vsSet { position: fixed; inset: 0; z-index: 970; display: flex; align-items: center; justify-content: center; background: rgba(10, 12, 18, .75); font-family: inherit; }
    #vsSet .vsBox { width: min(360px, 92vw); max-height: 90vh; overflow: auto; box-sizing: border-box; padding: 16px 18px; color: var(--ink, #f4f1e8);
      background: var(--panel, #232a44); border: 4px solid var(--line, #1d2340); box-shadow: 0 6px 0 var(--line, #1d2340); }
    #vsSet h2 { margin: 0 0 12px; font-size: 20px; color: var(--gold, #ffd166); }
    .vsRow { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 12px 0; }
    .vsTog { min-width: 96px; padding: 8px 12px; font: bold 16px/1.2 inherit; cursor: pointer; border: 3px solid var(--line, #1d2340);
      box-shadow: 0 3px 0 var(--line, #1d2340); background: #4b5371; color: #fff; }
    .vsTog.on { background: #3fae5a; }
    .vsVol input[type=range] { width: 100%; height: 28px; accent-color: var(--gold, #ffd166); }
    .vsNote { font-size: 13px; opacity: .8; line-height: 1.5; margin: 10px 0; }
    .vsBtns { display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap; margin-top: 8px; }
    .vsBtns button { padding: 8px 14px; font: bold 15px/1.2 inherit; cursor: pointer; border: 3px solid var(--line, #1d2340);
      box-shadow: 0 3px 0 var(--line, #1d2340); background: #4b5371; color: #fff; }
    .vsBtns .gold { background: var(--gold, #ffd166); color: #1d2340; }
    #vsSet.off .vsVol { opacity: .45; }`;
  function style() {
    if (document.getElementById('vsCss')) return;
    const s = document.createElement('style'); s.id = 'vsCss'; s.textContent = css; document.head.appendChild(s);
  }
  // the rows of the window; the ⚙️ controls window of touchpad.js puts the same rows into its own window
  function rows(host) {
    host.insertAdjacentHTML('beforeend', `
      <div class="vsRow"><b>${tx('sound')}</b><button class="vsTog" type="button" data-vs="on"></button></div>
      <div class="vsVol"><div class="vsRow" style="margin-bottom:2px"><b>${tx('vol')}</b><b data-vs="pct"></b></div>
        <input type="range" min="0" max="1" step="0.05" data-vs="vol" aria-label="${tx('vol')}"></div>
      ${navigator.vibrate ? `<div class="vsRow"><b>${tx('vib')}</b><button class="vsTog" type="button" data-vs="vib"></button></div>` : ''}`);
    const q = k => host.querySelector(`[data-vs="${k}"]`);
    const paint = () => {
      const on = q('on'); on.textContent = S.on ? '🔊 ' + tx('on') : '🔇 ' + tx('off'); on.classList.toggle('on', S.on);
      on.setAttribute('aria-pressed', String(S.on));
      q('vol').value = S.vol; q('pct').textContent = Math.round(S.vol * 100) + '%';
      const vb = q('vib'); if (vb) { vb.textContent = S.vib ? '📳 ' + tx('on') : tx('off'); vb.classList.toggle('on', S.vib); vb.setAttribute('aria-pressed', String(S.vib)); }
      const win = host.closest('#vsSet'); if (win) win.classList.toggle('off', !S.on);
    };
    paint();
    q('on').onclick = () => { set({ on: !S.on }); paint(); if (S.on) beep(); };
    q('vol').oninput = e => { set({ vol: e.target.value }); paint(); };
    q('vol').onchange = () => beep();
    if (q('vib')) q('vib').onclick = () => { set({ vib: !S.vib }); paint(); if (S.vib && navigator.vibrate) navigator.vibrate(40); };
    onChange(() => { if (host.isConnected) paint(); });
    return { paint, beep };
  }
  function openPanel() {
    style();
    let el = document.getElementById('vsSet'); if (el) el.remove();
    el = document.createElement('div'); el.id = 'vsSet';
    el.innerHTML = `<div class="vsBox" role="dialog" aria-modal="true"><h2>${tx('title')}</h2><div class="vsRows"></div>
      <div class="vsNote">${tx('note')}</div>
      <div class="vsBtns"><button type="button" data-k="test">${tx('test')}</button><button type="button" class="gold" data-k="close">${tx('close')}</button></div></div>`;
    document.body.appendChild(el);
    rows(el.querySelector('.vsRows'));
    const close = () => { el.remove(); removeEventListener('keydown', key, true); };
    const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    addEventListener('keydown', key, true);
    el.querySelector('[data-k=test]').onclick = beep;
    el.querySelector('[data-k=close]').onclick = close;
    el.addEventListener('click', e => { if (e.target === el) close(); });
    el.querySelector('[data-k=close]').focus();
    return el;
  }

  // ---------- <button data-vsound> ----------
  function paintButtons() {
    if (!document.body) return;
    document.querySelectorAll('[data-vsound]').forEach(b => {
      const icon = S.on ? (S.vol < 0.34 ? '🔈' : '🔊') : '🔇';
      b.textContent = b.dataset.vsound === 'label' ? icon + ' ' + tx('sound') : icon;
      b.title = tx('title'); b.setAttribute('aria-label', tx('title'));
      if (!b.__vs) { b.__vs = true; b.addEventListener('click', e => { e.preventDefault(); openPanel(); }); }
    });
  }
  const boot = () => { paintButtons(); if (window.VALPLang && VALPLang.onChange) VALPLang.onChange(paintButtons); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  return { get, set, level, onChange, openPanel, rows, youtube, beep, tx, style };
})();
