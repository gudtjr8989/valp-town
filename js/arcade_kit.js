// VALP Town - small shared helpers for the simple arcade pages (typing, reaction, word) (2026-12-20).
//   VALPKit.sound(muteKey)        -> { tone(f0, f1, dur, type, vol, delay), muted(), toggle(), button(el) }
//                                    beeps made in code (no sound files). The mute choice is saved per game.
//   VALPKit.share(text, url)      -> Promise<'shared' | 'copied' | 'failed'>: the phone's share sheet when there is one,
//                                    otherwise copy to the clipboard (text + link).
//   VALPKit.confetti(emojis, n)   falling emoji (skipped when the device asks for less motion)
//   VALPKit.pop(x, y, text, opt)  a word that pops up at (x, y) on the screen and floats away { color, size }
//   VALPKit.ring(x, y, color)     an expanding ring at (x, y)
window.VALPKit = (() => {
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };

  let ac = null;
  function sound(muteKey) {
    let muted = lsGet(muteKey) === '1', btn = null;
    const paint = () => { if (btn) { btn.textContent = muted ? '🔇' : '🔊'; btn.setAttribute('aria-pressed', muted ? 'true' : 'false'); } };
    const api = {
      tone(f0, f1 = f0, dur = 0.08, type = 'square', vol = 0.08, delay = 0) {
        if (muted) return;
        try {
          ac = ac || new (window.AudioContext || window.webkitAudioContext)();
          if (ac.state === 'suspended') ac.resume();
          const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + delay;
          o.type = type; o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), s + dur);
          g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(0.001, s + dur);
          o.connect(g); g.connect(ac.destination); o.start(s); o.stop(s + dur + 0.02);
        } catch (e) { /* no audio */ }
      },
      notes(list, type = 'triangle', vol = 0.09, step = 0.11, len = 0.14) {   // a little tune: list of frequencies
        list.forEach((f, i) => { if (f) api.tone(f, f * 1.01, len, type, vol, i * step); });
      },
      muted: () => muted,
      toggle() { muted = !muted; lsSet(muteKey, muted ? '1' : '0'); paint(); if (!muted) api.tone(660, 880, 0.08, 'triangle', 0.07); },
      button(el) { btn = el; paint(); el.addEventListener('click', e => { e.stopPropagation(); api.toggle(); el.blur(); }); }
    };
    return api;
  }

  async function share(text, url) {
    const full = url ? `${text}\n${url}` : text;
    const phone = (navigator.maxTouchPoints > 0) && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
    if (phone && navigator.share) {
      try { await navigator.share(url ? { text, url } : { text }); return 'shared'; }
      catch (e) { if (e && e.name === 'AbortError') return 'cancel'; }
    }
    try { await navigator.clipboard.writeText(full); return 'copied'; } catch (e) { /* fall through */ }
    try {   // older browsers
      const ta = document.createElement('textarea'); ta.value = full; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove();
      if (ok) return 'copied';
    } catch (e) { /* ignore */ }
    return 'failed';
  }

  let styled = false;
  function css() {
    if (styled) return; styled = true;
    const s = document.createElement('style');
    s.textContent = `
      .vk-conf { position: fixed; top: -40px; font-size: 24px; pointer-events: none; z-index: 60; animation: vkfall linear forwards; }
      @keyframes vkfall { to { transform: translateY(112vh) rotate(560deg); } }
      .vk-pop { position: fixed; z-index: 61; pointer-events: none; font-weight: bold; white-space: nowrap; transform: translate(-50%, -50%);
                text-shadow: 2px 2px 0 #10131b, -1px -1px 0 #10131b; animation: vkpop .9s ease-out forwards; }
      @keyframes vkpop { 0% { transform: translate(-50%, -50%) scale(.5); opacity: 0; } 18% { transform: translate(-50%, -60%) scale(1.15); opacity: 1; }
                         100% { transform: translate(-50%, -160%) scale(1); opacity: 0; } }
      .vk-ring { position: fixed; z-index: 59; pointer-events: none; width: 20px; height: 20px; margin: -10px 0 0 -10px; border-radius: 50%;
                 border: 5px solid #fff; animation: vkring .45s ease-out forwards; }
      @keyframes vkring { to { transform: scale(9); opacity: 0; border-width: 1px; } }`;
    document.head.appendChild(s);
  }
  function confetti(emojis = ['🎉', '⭐', '✨', '🎊'], n = 28) {
    if (calm) return; css();
    for (let k = 0; k < n; k++) {
      const d = document.createElement('div'); d.className = 'vk-conf';
      d.textContent = emojis[k % emojis.length]; d.style.left = Math.random() * 100 + 'vw';
      d.style.animationDuration = (1.6 + Math.random() * 1.6) + 's'; d.style.animationDelay = (Math.random() * 0.6) + 's';
      document.body.appendChild(d); setTimeout(() => d.remove(), 4200);
    }
  }
  function pop(x, y, text, o = {}) {
    css();
    const d = document.createElement('div'); d.className = 'vk-pop';
    d.textContent = text; d.style.left = x + 'px'; d.style.top = y + 'px';
    d.style.color = o.color || '#ffd166'; d.style.fontSize = (o.size || 22) + 'px';
    if (calm) d.style.animationDuration = '.6s';
    document.body.appendChild(d); setTimeout(() => d.remove(), 1000);
    const hw = d.offsetWidth / 2 + 4;   // keep long words (e.g. Tiếng Việt) inside the screen
    if (hw * 2 < innerWidth) d.style.left = Math.max(hw, Math.min(innerWidth - hw, x)) + 'px';
  }
  function ring(x, y, color = '#fff') {
    if (calm) return; css();
    const d = document.createElement('div'); d.className = 'vk-ring';
    d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.borderColor = color;
    document.body.appendChild(d); setTimeout(() => d.remove(), 520);
  }
  return { sound, share, confetti, pop, ring, calm };
})();
