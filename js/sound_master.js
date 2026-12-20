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
    en: { title: '🔊 Sound', title2: '⚙️ Sound & display', sound: 'Sound', on: 'On', off: 'Off', vol: 'Volume', vib: 'Vibration (phones)', test: '🔔 Test',
      note: 'This setting works in the town and in every game. A game\'s own 🔇 button still works too.', close: 'Close' },
    ko: { title: '🔊 소리 설정', title2: '⚙️ 소리·화면 설정', sound: '소리', on: '켜짐', off: '꺼짐', vol: '음량', vib: '진동 (휴대폰)', test: '🔔 들어보기',
      note: '마을과 모든 게임에 똑같이 적용돼요. 게임 안의 🔇 버튼도 그대로 쓸 수 있어요.', close: '닫기' },
    vi: { title: '🔊 Âm thanh', title2: '⚙️ Âm thanh & hiển thị', sound: 'Âm thanh', on: 'Bật', off: 'Tắt', vol: 'Âm lượng', vib: 'Rung (điện thoại)', test: '🔔 Nghe thử',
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
    el.innerHTML = `<div class="vsBox" role="dialog" aria-modal="true"><h2>${tx(window.VALPAccess ? 'title2' : 'title')}</h2><div class="vsRows"></div>
      <div class="vsNote">${tx('note')}</div><div class="vaHost"></div>
      <div class="vsBtns"><button type="button" data-k="test">${tx('test')}</button><button type="button" class="gold" data-k="close">${tx('close')}</button></div></div>`;
    document.body.appendChild(el);
    rows(el.querySelector('.vsRows'));
    if (window.VALPAccess) VALPAccess.rows(el.querySelector('.vaHost'));   // 👀 easy-to-see rows (below in this file)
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

// ======================================================================================================
// VALP Town - "easy to see" settings for every page (2026-12-20). They sit in the same ⚙️/🔊 window as sound.
//
//   VALPAccess.get()                { text: 0|1|2, font, cb: 'off'|'rg'|'by', calm }  (localStorage 'valp_access')
//   VALPAccess.set({...})           change and save (other tabs follow)
//   VALPAccess.calm()               true when shakes/flashes should be small (also the phone's "reduce motion")
//   VALPAccess.onChange(fn)
//   VALPAccess.rows(host)           the rows for a settings window (VALPSound.openPanel and touchpad.js ⚙️ use it)
//
//   text  bigger letters on buttons, menus and chat (0 normal, 1 big, 2 bigger). Done by growing every px font size
//         in the page's own style sheets and style="" attributes, so layouts keep working. Canvas drawings stay as they are.
//   font  a plain, clear font instead of the pixel font (canvas drawings stay pixel)
//   cb    colors made easier to tell apart for red-green ('rg') or blue-yellow ('by') color blindness: one color
//         filter over the whole page (games too), the usual "daltonize" method (Machado 2009 + error shift).
//   calm  less shaking and no full-screen flashes: VALPFx (js/juice.js) and every game that asks
//         matchMedia('(prefers-reduced-motion: reduce)') get this answer; CSS animations play only once and fast.
// ======================================================================================================
window.VALPAccess = window.VALPAccess || (() => {
  const KEY = 'valp_access';
  const MM = window.matchMedia ? window.matchMedia.bind(window) : null;
  let osCalm = false; try { osCalm = !!(MM && MM('(prefers-reduced-motion: reduce)').matches); } catch (e) { /* ignore */ }
  const A = { text: 0, font: false, cb: 'off', calm: osCalm };
  const read = () => {
    try { const raw = localStorage.getItem(KEY); if (raw) Object.assign(A, JSON.parse(raw)); } catch (e) { /* private mode */ }
    A.text = [0, 1, 2].includes(+A.text) ? +A.text : 0; A.font = !!A.font; A.calm = !!A.calm;
    if (!['off', 'rg', 'by'].includes(A.cb)) A.cb = 'off';
  };
  read();
  const listeners = [];
  const root = document.documentElement;
  const SCALE = [1, 1.15, 1.3];

  // ---------- calm: answer "reduce motion" questions with the player's choice ----------
  if (MM && !window.matchMedia.__valp) {
    const mm = function (q) {
      const real = MM(q);
      if (!/prefers-reduced-motion/i.test(String(q))) return real;
      const yes = /:\s*reduce/i.test(String(q)) ? A.calm : !A.calm;
      return { matches: yes, media: real.media,
        addListener: f => real.addListener(f), removeListener: f => real.removeListener(f),
        addEventListener: (...a) => real.addEventListener(...a), removeEventListener: (...a) => real.removeEventListener(...a),
        dispatchEvent: e => real.dispatchEvent(e), set onchange(f) { real.onchange = f; }, get onchange() { return real.onchange; } };
    };
    mm.__valp = true;
    try { window.matchMedia = mm; } catch (e) { /* ignore */ }
  }

  // ---------- page style (classes on <html>, so it is there before the page draws) ----------
  const CSS = `
    html.va-font body, html.va-font body *:not(canvas) { font-family: system-ui, -apple-system, 'Segoe UI', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', Roboto, sans-serif !important; letter-spacing: 0 !important; }
    html.va-calm *, html.va-calm *::before, html.va-calm *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
    html.va-cb-rg { filter: url(#vaCbRg); } html.va-cb-by { filter: url(#vaCbBy); }`;
  function addCss() {
    if (document.getElementById('vaCss')) return;
    const s = document.createElement('style'); s.id = 'vaCss'; s.textContent = CSS;
    (document.head || root).appendChild(s);
  }

  // ---------- color filter ----------
  // simulation matrices (Machado, Oliveira, Fernandes 2009, full strength); the colors a viewer loses are moved
  // into channels they can still see (red-green -> blue, blue-yellow -> red/green)
  const SIM = {
    rg: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
    by: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]]
  };
  const SHIFT = { rg: [[0, 0, 0], [0.7, 1, 0], [0.7, 0, 1]], by: [[1, 0, 0.7], [0, 1, 0.7], [0, 0, 0]] };
  function daltonize(k) {   // M = I + SHIFT * (I - SIM)
    const I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], S = SIM[k], H = SHIFT[k], out = [];
    for (let r = 0; r < 3; r++) {
      const row = [];
      for (let c = 0; c < 3; c++) {
        let v = I[r][c];
        for (let j = 0; j < 3; j++) v += H[r][j] * (I[j][c] - S[j][c]);
        row.push(+v.toFixed(4));
      }
      out.push(row.concat([0, 0]).join(' '));
    }
    return out.join(' ') + ' 0 0 0 1 0';
  }
  function addSvg() {
    if (document.getElementById('vaSvg') || !document.body) return;
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.id = 'vaSvg'; svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none');
    svg.innerHTML = ['rg', 'by'].map(k => `<filter id="vaCb${k === 'rg' ? 'Rg' : 'By'}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${daltonize(k)}"/></filter>`).join('');
    document.body.appendChild(svg);
  }

  // ---------- big letters: grow the px font sizes of the page's own styles ----------
  const origRule = new WeakMap(), origEl = new WeakMap();
  // small letters grow the most; big titles only a little (so they still fit)
  const grow = px => SCALE[A.text] === 1 ? px : Math.round((px + (SCALE[A.text] - 1) * Math.min(px, 22)) * 10) / 10;
  function fixRule(rule) {
    const st = rule.style;
    if (!st) return;
    let o = origRule.get(rule);
    if (o === undefined) {
      const fs = st.getPropertyValue('font-size');
      o = /^[\d.]+px$/.test(fs) ? { px: parseFloat(fs), pr: st.getPropertyPriority('font-size') } : null;
      origRule.set(rule, o);
    }
    if (o) st.setProperty('font-size', grow(o.px) + 'px', o.pr);
  }
  function walk(rules) {
    for (const r of rules) {
      if (r.cssRules && !r.style) walk(r.cssRules);          // @media, @supports
      else if (r.style && r.selectorText) fixRule(r);
    }
  }
  function fixSheets() {
    for (const sh of Array.from(document.styleSheets)) {
      let rules; try { rules = sh.cssRules; } catch (e) { continue; }   // fonts from the CDN: not ours, cannot be read
      if (rules) walk(rules);
    }
  }
  function fixEl(el) {
    let o = origEl.get(el);
    if (o === undefined) {
      const fs = el.style && el.style.fontSize;
      o = fs && /^[\d.]+px$/.test(fs) ? parseFloat(fs) : null;
      origEl.set(el, o);
    }
    if (o) el.style.fontSize = grow(o) + 'px';
  }
  function fixTree(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.hasAttribute('style')) fixEl(node);
    if (node.firstElementChild) node.querySelectorAll('[style*="font-size"]').forEach(fixEl);
  }
  let mo = null, pend = false, sheetsDirty = false;
  const queue = new Set();
  function flush() {
    pend = false;
    if (sheetsDirty) { sheetsDirty = false; fixSheets(); }
    queue.forEach(fixTree); queue.clear();
  }
  function watch(on) {
    if (on && !mo && window.MutationObserver) {
      mo = new MutationObserver(list => {
        for (const m of list) for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue;
          if (n.tagName === 'STYLE' || n.tagName === 'LINK') { sheetsDirty = true; if (n.tagName === 'LINK') n.addEventListener('load', () => { sheetsDirty = true; schedule(); }, { once: true }); }
          else queue.add(n);
        }
        schedule();
      });
      mo.observe(root, { childList: true, subtree: true });
    } else if (!on && mo) { mo.disconnect(); mo = null; }
  }
  function schedule() { if (!pend) { pend = true; (window.queueMicrotask || setTimeout)(flush); } }
  let everBig = false;
  function applyText() {
    if (A.text) everBig = true;
    if (!everBig) return;                    // never touched: nothing to do (and nothing to undo)
    fixSheets();
    if (document.body) fixTree(document.body);
    watch(A.text > 0);
  }

  // ---------- apply ----------
  function apply() {
    addCss();
    root.classList.toggle('va-font', A.font);
    root.classList.toggle('va-calm', A.calm);
    root.classList.toggle('va-cb-rg', A.cb === 'rg');
    root.classList.toggle('va-cb-by', A.cb === 'by');
    root.classList.toggle('va-big', A.text > 0);
    if (A.cb !== 'off') addSvg();
    applyText();
  }
  function applyAll() { apply(); listeners.forEach(fn => { try { fn({ ...A }); } catch (e) { console.warn(e); } }); }
  apply();
  const ready = () => { apply(); addEventListener('load', apply, { once: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();

  function set(ch) {
    if (!ch) return get();
    if ('text' in ch) A.text = [0, 1, 2].includes(+ch.text) ? +ch.text : 0;
    if ('font' in ch) A.font = !!ch.font;
    if ('cb' in ch) A.cb = ['off', 'rg', 'by'].includes(ch.cb) ? ch.cb : 'off';
    if ('calm' in ch) A.calm = !!ch.calm;
    try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (e) { /* private mode */ }
    applyAll();
    return get();
  }
  const get = () => ({ ...A });
  const onChange = fn => { if (typeof fn === 'function') listeners.push(fn); };
  addEventListener('storage', e => { if (e.key === KEY) { read(); applyAll(); } });
  addEventListener('pageshow', e => { if (e.persisted) { read(); applyAll(); } });

  // ---------- words + rows ----------
  const TX = {
    en: { head: '👀 Easy to see', text: 'Letter size', t0: 'Normal', t1: 'Big', t2: 'Bigger', font: 'Clear font', cb: 'Color-blind colors',
      off: 'Off', on: 'On', rg: 'Red-green', by: 'Blue-yellow', calm: 'Less shaking & flashing',
      note: 'Works on every page. Color filter may make games a little slower on old phones.' },
    ko: { head: '👀 보기 편하게', text: '글씨 크기', t0: '보통', t1: '크게', t2: '아주 크게', font: '또렷한 글씨체', cb: '색약 도움 색',
      off: '끔', on: '켬', rg: '빨강-초록', by: '파랑-노랑', calm: '화면 흔들림·번쩍임 줄이기',
      note: '모든 페이지에 적용돼요. 색 도움은 오래된 폰에서 게임이 조금 느려질 수 있어요.' },
    vi: { head: '👀 Dễ nhìn', text: 'Cỡ chữ', t0: 'Thường', t1: 'Lớn', t2: 'Rất lớn', font: 'Phông chữ rõ', cb: 'Màu cho người mù màu',
      off: 'Tắt', on: 'Bật', rg: 'Đỏ-xanh lá', by: 'Xanh-vàng', calm: 'Giảm rung & nhấp nháy',
      note: 'Áp dụng cho mọi trang. Bộ lọc màu có thể làm trò chơi chậm hơn trên điện thoại cũ.' }
  };
  const lang = () => {
    if (window.VALPLang && VALPLang.get) return VALPLang.get();
    try { const l = localStorage.getItem('valp_lang'); if (l === 'ko' || l === 'en' || l === 'vi') return l; } catch (e) { /* ignore */ }
    return /^ko/i.test(navigator.language || '') ? 'ko' : 'en';
  };
  const tx = k => (TX[lang()] || TX.en)[k];
  const rowCss = `.vaSeg { display: flex; gap: 4px; flex-wrap: wrap; justify-content: flex-end; }
    .vaSeg .vsTog { min-width: 0; padding: 7px 9px; font-size: 14px; }
    .vaRows .vsRow { flex-wrap: wrap; } .vaRows .vsRow > b { white-space: nowrap; }
    .vaHead { margin: 14px 0 4px; padding-top: 10px; border-top: 2px dashed rgba(255,255,255,.18); color: var(--gold, #ffd166); font-weight: bold; }`;
  function rows(host) {
    if (!document.getElementById('vaRowCss')) { const s = document.createElement('style'); s.id = 'vaRowCss'; s.textContent = rowCss; document.head.appendChild(s); }
    const seg = (k, opts) => `<div class="vaSeg" role="group">${opts.map(([v, w]) => `<button class="vsTog" type="button" data-va="${k}" data-v="${v}">${w}</button>`).join('')}</div>`;
    const box = document.createElement('div'); box.className = 'vaRows';
    box.innerHTML = `<div class="vaHead">${tx('head')}</div>
      <div class="vsRow"><b>${tx('text')}</b>${seg('text', [[0, tx('t0')], [1, tx('t1')], [2, tx('t2')]])}</div>
      <div class="vsRow"><b>${tx('font')}</b><button class="vsTog" type="button" data-va="font"></button></div>
      <div class="vsRow"><b>${tx('cb')}</b>${seg('cb', [['off', tx('off')], ['rg', tx('rg')], ['by', tx('by')]])}</div>
      <div class="vsRow"><b>${tx('calm')}</b><button class="vsTog" type="button" data-va="calm"></button></div>
      <div class="vsNote">${tx('note')}</div>`;
    host.appendChild(box);
    const paint = () => {
      box.querySelectorAll('[data-v]').forEach(b => { const on = String(A[b.dataset.va]) === b.dataset.v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      ['font', 'calm'].forEach(k => { const b = box.querySelector(`[data-va="${k}"]`); b.textContent = A[k] ? '✅ ' + tx('on') : tx('off'); b.classList.toggle('on', A[k]); b.setAttribute('aria-pressed', String(A[k])); });
    };
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-va]'); if (!b) return;
      const k = b.dataset.va;
      if (k === 'text') set({ text: +b.dataset.v });
      else if (k === 'cb') set({ cb: b.dataset.v });
      else set({ [k]: !A[k] });
      paint();
    });
    paint();
    onChange(() => { if (box.isConnected) paint(); });
    return { paint };
  }
  return { get, set, onChange, rows, calm: () => A.calm, tx };
})();

// 🎮 Game controllers (js/gamepad.js): loaded only when a controller connects, on every page.
(() => {
  if (window.__vgpLoad) return; window.__vgpLoad = true;
  const me = document.currentScript && document.currentScript.src;
  let done = false;
  const load = () => {
    if (done || window.VALPPad) return; done = true;
    const s = document.createElement('script');
    s.src = me ? new URL('gamepad.js?v=20261220b', me).href : 'js/gamepad.js?v=20261220b'; s.async = true;
    (document.head || document.documentElement).appendChild(s);
  };
  addEventListener('gamepadconnected', load);
  try { if (navigator.getGamepads && [...navigator.getGamepads()].some(g => g && g.connected)) load(); } catch (e) { /* not allowed */ }
})();
