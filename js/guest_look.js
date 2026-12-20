// Guest look picker (2026-12-20): a guest picks a character and a shirt colour, saved on this device.
// Used by login.html (first guest entry, Guest tab) and town.html (first visit if never picked, ☰ "Change my look").
//   VALPGuestLook.needsPick()            true if this device has never confirmed a look in this picker
//   VALPGuestLook.open({ current })      shows the picker; resolves to the chosen character id, or null if closed
// The look is a character id (guest_boy, guest_girl_sky ...) handled by js/valp.js (GUEST_CHARS / GUEST_COLORS),
// so every page shows it with no other change. Needs js/valp.js; uses js/lang.js when the page has it.
window.VALPGuestLook = (() => {
  const SEEN_KEY = 'valp_guest_look_seen';
  const TX = {
    title: { en: 'Pick your look', ko: '내 모습 고르기', vi: 'Chọn diện mạo' },
    sub: { en: 'Everyone in town sees this look. You can change it later in ☰ Menu.', ko: '마을의 모두가 이 모습을 봐요. 나중에 ☰ 메뉴에서 바꿀 수 있어요.',
      vi: 'Mọi người trong làng sẽ thấy diện mạo này. Bạn có thể đổi sau trong ☰ Menu.' },
    char: { en: 'Character', ko: '캐릭터', vi: 'Nhân vật' },
    color: { en: 'Color', ko: '색깔', vi: 'Màu' },
    random: { en: '🎲 Random', ko: '🎲 아무거나', vi: '🎲 Ngẫu nhiên' },
    go: { en: "Let's go!", ko: '이걸로 할래요!', vi: 'Đi thôi!' },
    close: { en: 'Close', ko: '닫기', vi: 'Đóng' },
    colors: {
      red: { en: 'Red', ko: '빨강', vi: 'Đỏ' }, orange: { en: 'Orange', ko: '주황', vi: 'Cam' }, yellow: { en: 'Yellow', ko: '노랑', vi: 'Vàng' },
      green: { en: 'Green', ko: '초록', vi: 'Xanh lá' }, sky: { en: 'Sky', ko: '하늘', vi: 'Xanh trời' }, blue: { en: 'Blue', ko: '파랑', vi: 'Xanh dương' },
      purple: { en: 'Purple', ko: '보라', vi: 'Tím' }, pink: { en: 'Pink', ko: '분홍', vi: 'Hồng' }
    }
  };
  const L = v => (window.VALPLang && VALPLang.pick) ? VALPLang.pick(v) : (v.en || '');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function needsPick() {
    try { return localStorage.getItem(SEEN_KEY) !== '1'; } catch (e) { return false; }   // private mode: don't nag every time
  }
  function markSeen() { try { localStorage.setItem(SEEN_KEY, '1'); } catch (e) { /* private mode */ } }

  let styled = false;
  function addStyle() {
    if (styled) return; styled = true;
    const st = document.createElement('style');
    st.textContent = `
#guestLook { position: fixed; inset: 0; z-index: 10050; display: flex; align-items: center; justify-content: center;
  background: rgba(10, 12, 20, .72); padding: 10px; }
#guestLook .gl-card { position: relative; width: min(420px, 100%); max-height: calc(100vh - 20px); overflow: auto; background: var(--card, #2a3040);
  border: 4px solid var(--line, #10131b); box-shadow: 0 6px 0 var(--line, #10131b); padding: 14px 14px 12px; color: var(--ink, #f3f1ea); }
#guestLook h2 { margin: 0 34px 4px 0; font-size: 19px; color: var(--gold, #ffd166); }
#guestLook .gl-sub { margin: 0 0 10px; font-size: 12px; color: var(--muted, #aab1c5); line-height: 1.4; }
#guestLook .gl-x { position: absolute; top: 8px; right: 8px; width: 34px; height: 34px; padding: 0; font-size: 18px; }
#guestLook .gl-stage { display: flex; justify-content: center; margin: 0 0 8px; }
#guestLook .gl-stage canvas { width: 112px; height: 112px; image-rendering: pixelated; background: #3e6b45;
  border: 3px solid var(--line, #10131b); box-shadow: inset 0 -18px 0 #35603c; }
#guestLook .gl-h { margin: 8px 0 5px; font-size: 13px; color: var(--muted, #aab1c5); }
#guestLook .gl-chars { display: flex; gap: 8px; flex-wrap: wrap; }
#guestLook .gl-chars button { flex: 1 1 0; min-width: 62px; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 6px 4px; }
#guestLook .gl-chars img { width: 44px; height: 44px; image-rendering: pixelated; }
#guestLook .gl-on { outline: 3px solid var(--gold, #ffd166); outline-offset: -3px; }
#guestLook .gl-cols { display: grid; grid-template-columns: repeat(8, 1fr); gap: 6px; }
#guestLook .gl-cols button { aspect-ratio: 1; min-width: 0; padding: 0; border: 3px solid var(--line, #10131b); border-radius: 50%; cursor: pointer; }
#guestLook .gl-cols button.gl-on { outline: 3px solid #fff; outline-offset: 1px; }
#guestLook .gl-cname { margin: 5px 0 0; font-size: 12px; text-align: center; color: var(--muted, #aab1c5); min-height: 1.2em; }
#guestLook .gl-btns { display: flex; gap: 8px; margin-top: 12px; }
#guestLook .gl-btns .btn { flex: 1; margin: 0; }
@media (max-height: 560px) { #guestLook .gl-stage canvas { width: 80px; height: 80px; } #guestLook .gl-card { padding: 10px; } }`;
    document.head.appendChild(st);
  }

  let openNow = null;
  function open(opts = {}) {
    if (openNow) return openNow;
    const V = window.VALP;
    if (!V || !V.GUEST_CHARS) return Promise.resolve(null);
    addStyle();
    const start = V.guestLookOf(opts.current) || V.guestLookOf(V.savedGuestLook()) ||
      (c => ({ char: c.id, color: c.own }))(V.GUEST_CHARS[Math.floor(Math.random() * V.GUEST_CHARS.length)]);
    let char = start.char, color = start.color;
    const box = document.createElement('div'); box.id = 'guestLook';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'glTitle');
    document.body.appendChild(box);
    // the walk sheet: 3 columns (stand, step, step) x 4 rows (down, left, right, up) of 32x32
    const sheets = {};
    const sheetOf = id => sheets[id] || (sheets[id] = (() => { const i = new Image(); i.src = `images/character/${id}_walk.png`; return i; })());
    let raf = 0, t0 = performance.now();
    function frame(now) {
      const cv = box.querySelector('canvas'); if (!cv) return;
      const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, 32, 32);
      const img = sheetOf(V.guestLookId(char, color)), s = (now - t0) / 1000;
      const row = [0, 2, 3, 1][Math.floor(s / 1.6) % 4], col = [0, 1, 0, 2][Math.floor(s * 6) % 4];
      if (img.complete && img.naturalWidth) g.drawImage(img, col * 32, row * 32, 32, 32, 0, 0, 32, 32);
      raf = requestAnimationFrame(frame);
    }
    function render() {
      const id = V.guestLookId(char, color);
      box.innerHTML = `<div class="gl-card">
        <button class="btn ghost gl-x" type="button" data-gl="close" aria-label="${esc(L(TX.close))}">✕</button>
        <h2 id="glTitle">${esc(L(TX.title))}</h2>
        <p class="gl-sub">${esc(L(TX.sub))}</p>
        <div class="gl-stage"><canvas width="32" height="32" aria-hidden="true"></canvas></div>
        <div class="gl-h">${esc(L(TX.char))}</div>
        <div class="gl-chars">${V.GUEST_CHARS.map(c => `<button class="btn ghost${c.id === char ? ' gl-on' : ''}" type="button" data-gl-char="${esc(c.id)}" aria-pressed="${c.id === char}">
          <img src="images/character/${esc(V.guestLookId(c.id, color))}_pixel.png" alt=""><span>${esc(L(c.name))}</span></button>`).join('')}</div>
        <div class="gl-h">${esc(L(TX.color))}</div>
        <div class="gl-cols">${V.GUEST_COLORS.map(k => `<button type="button" data-gl-color="${esc(k.id)}" class="${k.id === color ? 'gl-on' : ''}"
          style="background:${esc(k.hex)}" title="${esc(L(TX.colors[k.id] || { en: k.id }))}" aria-label="${esc(L(TX.colors[k.id] || { en: k.id }))}" aria-pressed="${k.id === color}"></button>`).join('')}</div>
        <p class="gl-cname">${esc(L(TX.colors[color] || { en: color }))}</p>
        <div class="gl-btns"><button class="btn ghost" type="button" data-gl="random">${esc(L(TX.random))}</button>
          <button class="btn gold" type="button" data-gl="go" data-look="${esc(id)}">${esc(L(TX.go))}</button></div></div>`;
    }
    render();
    raf = requestAnimationFrame(frame);
    const relang = () => render();
    if (window.VALPLang && VALPLang.onChange) VALPLang.onChange(relang);
    openNow = new Promise(resolve => {
      function done(id) {
        cancelAnimationFrame(raf); box.remove(); removeEventListener('keydown', onKey, true); openNow = null;
        if (id) { V.setGuestLook(id); markSeen(); }
        resolve(id);
      }
      function onKey(e) { e.stopPropagation(); if (e.key === 'Escape') done(null); }   // keys never reach the page behind (no walking)
      addEventListener('keydown', onKey, true);
      box.addEventListener('pointerdown', e => e.stopPropagation());   // town: pressing the card never starts walking
      box.addEventListener('click', e => {
        e.stopPropagation();
        if (e.target === box) return done(null);
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.glChar) { char = b.dataset.glChar; render(); }
        else if (b.dataset.glColor) { color = b.dataset.glColor; render(); }
        else if (b.dataset.gl === 'random') {
          char = V.GUEST_CHARS[Math.floor(Math.random() * V.GUEST_CHARS.length)].id;
          color = V.GUEST_COLORS[Math.floor(Math.random() * V.GUEST_COLORS.length)].id; render();
        }
        else if (b.dataset.gl === 'go') done(V.guestLookId(char, color));
        else if (b.dataset.gl === 'close') done(null);
      });
      setTimeout(() => { const go = box.querySelector('[data-gl="go"]'); if (go) go.focus(); }, 0);
    });
    return openNow;
  }

  return { needsPick, open, markSeen };
})();
