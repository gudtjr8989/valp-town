// VALP Town - one finish bar for every game's result screen (2026-12-20).
//
//   Every game ends with the same bar, in the same place (bottom of the result box):
//       [ ↻ Play again ] [ 🕹️ Arcade ] [ 🏠 Town ]
//   and every "back to town" link on the page gets the same words. On a start menu an [🕹️ Arcade]
//   link is put right before the town link, so players can hop to another game without walking.
//
//   One line per game, after the game's own scripts:
//     <script src="js/finish_bar.js?v=20261220a" data-box="#result .box" data-again="#againBtn"></script>
//   data-box    selector of the result box (default "#result .box"). Boxes made later by the game (innerHTML
//               modals) are found too: the page is looked at 4 times a second.
//   data-again  selector, inside the box, of the game's own play-again button (comma list ok). The bar's
//               button clicks it, copies its words and follows it when the game hides or disables it
//               (online games where only the host can restart). "none" = a daily game with no replay:
//               the bar then shows only Arcade + Town and is always there in the box.
//   A game with a box that is rebuilt for other messages (pause etc.) can call instead:
//     window.VALPFinishBar && VALPFinishBar.attach(boxEl, againEl)
//   The bar goes away by itself when againEl leaves the page (the game rebuilt its buttons).
//
//   The game's own again button and the town/arcade links inside the box stay in the page (hidden), so
//   keyboard shortcuts and game code that touch them keep working. Other buttons (Menu, Share, Next...)
//   stay where they are.
window.VALPFinishBar = (() => {
  const me = document.currentScript;
  const BOX = (me && me.dataset.box) || '#result .box';
  const AGAIN = (me && me.dataset.again) || '#againBtn';
  const TXT = {
    en: { town: '🏠 Town', arcade: '🕹️ Arcade', again: '↻ Play again' },
    ko: { town: '🏠 마을', arcade: '🕹️ 오락실', again: '↻ 다시 하기' },
    vi: { town: '🏠 Làng', arcade: '🕹️ Trò chơi', again: '↻ Chơi lại' }
  };
  function lang() {
    let l = null;
    try { l = localStorage.getItem('valp_lang'); } catch (e) { /* private mode */ }
    if (TXT[l]) return l;
    if (window.VALPLang && TXT[VALPLang.get()]) return VALPLang.get();
    const n = navigator.language || '';
    return /^ko/i.test(n) ? 'ko' : /^vi/i.test(n) ? 'vi' : 'en';
  }
  const word = k => TXT[lang()][k];

  const css = document.createElement('style');
  css.textContent =
    '.vfb{display:flex;gap:8px;margin:12px 0 0;padding-top:10px;border-top:2px dashed rgba(128,128,128,.35)}' +
    '.vfb .btn{flex:1 1 0;margin:0;min-height:48px;font-size:15px;padding-left:6px;padding-right:6px;white-space:nowrap;' +
    'overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;justify-content:center;text-decoration:none}' +
    '.vfb .vfb-again{flex:1.5 1 0;font-size:16px}' +
    '.vfb-src,.vfb-empty{display:none!important}' +
    '@media (max-width:360px){.vfb .btn{font-size:14px}.vfb .vfb-again{font-size:15px}}';
  document.head.appendChild(css);

  const list = [];   // { box, again, bar, btn }
  const isLink = (el, page) => el.tagName === 'A' && new RegExp('(^|/)' + page + '\\.html([?#]|$)').test(el.getAttribute('href') || '');
  const isArcadeLink = el => el.tagName === 'A' && (isLink(el, 'arcade') || el.id === 'arcadeLink' || el.id === 'arcadeBtn');

  function makeLink(kind, cls) {
    const a = document.createElement('a');
    a.className = cls || 'btn ghost';
    a.href = kind + '.html';
    a.dataset.vfb = kind;
    a.textContent = word(kind);
    return a;
  }

  function attach(box, again) {
    if (!box || box.querySelector(':scope > .vfb')) return null;
    const bar = document.createElement('div');
    bar.className = 'vfb';
    let btn = null;
    if (again) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn gold vfb-again';
      btn.addEventListener('click', e => { e.stopPropagation(); if (again.isConnected && !again.disabled) again.click(); });
      bar.appendChild(btn);
      again.classList.add('vfb-src');
    }
    bar.appendChild(makeLink('arcade'));
    bar.appendChild(makeLink('town'));
    // the old town/arcade links inside the box are now in the bar
    box.querySelectorAll('a').forEach(a => { if (!bar.contains(a) && (isLink(a, 'town') || isArcadeLink(a))) a.classList.add('vfb-src'); });
    box.appendChild(bar);
    const item = { box, again, bar, btn };
    list.push(item);
    hideEmptyRows(box);
    mirror(item);
    return bar;
  }

  // a button row left with nothing to show is hidden, so the box keeps no empty gap
  function hideEmptyRows(box) {
    box.querySelectorAll('.row, .btns').forEach(r => {
      if (r.classList.contains('vfb')) return;
      const kids = [...r.children];
      const empty = kids.length > 0 && kids.every(k => k.classList.contains('vfb-src') || k.hidden);
      r.classList.toggle('vfb-empty', empty);
    });
  }

  function mirror(item) {
    const { again, btn } = item;
    if (!btn) return;
    const hide = again.hidden || again.style.display === 'none';
    if (btn.hidden !== hide) btn.hidden = hide;
    if (btn.style.display !== (hide ? 'none' : '')) btn.style.display = hide ? 'none' : '';
    if (btn.disabled !== !!again.disabled) btn.disabled = !!again.disabled;
    const t = (again.textContent || '').trim() || word('again');
    if (btn.textContent !== t) btn.textContent = t;
  }

  // every town / arcade link on the page says the same words; a start menu gets an arcade link before town
  function tidyLinks() {
    document.querySelectorAll('a').forEach(a => {
      if (a.classList.contains('vfb-src')) return;
      const kind = isLink(a, 'town') ? 'town' : isArcadeLink(a) ? 'arcade' : null;
      if (!kind) return;
      if (a.hasAttribute('data-t')) a.removeAttribute('data-t');
      const w = word(kind);
      if (a.textContent !== w) a.textContent = w;
      if (kind !== 'town' || a.dataset.vfbDone || a.closest('.vfb')) return;
      a.dataset.vfbDone = '1';
      const inMenu = a.closest('.overlay, .screen, #menu, [id$="menu"], [id$="Menu"]');
      if (!inMenu) return;   // a corner exit button during play: words only
      const par = a.parentElement;
      let arc = [...par.children].find(isArcadeLink);
      if (!arc) {
        arc = makeLink('arcade', a.className);
        par.insertBefore(arc, a);
      } else if (arc.nextElementSibling !== a) {
        par.insertBefore(arc, a);   // same order everywhere: Arcade, then Town
      }
    });
  }

  function tick() {
    for (let i = list.length - 1; i >= 0; i--) {
      const it = list[i];
      if (!it.box.isConnected || !it.bar.isConnected || (it.again && !it.again.isConnected)) {
        if (it.bar.isConnected) it.bar.remove();
        list.splice(i, 1);
        continue;
      }
      mirror(it);
      it.bar.querySelectorAll('[data-vfb]').forEach(a => { const w = word(a.dataset.vfb); if (a.textContent !== w) a.textContent = w; });
    }
    if (BOX !== 'off') {
      document.querySelectorAll(BOX).forEach(box => {
        if (list.some(it => it.box === box)) return;
        if (AGAIN === 'none') { attach(box, null); return; }
        const again = box.querySelector(AGAIN);
        if (again) attach(box, again);
      });
    }
    tidyLinks();
  }

  function start() {
    tick();
    setInterval(() => { if (!document.hidden) tick(); }, 250);
    if (window.VALPLang) VALPLang.onChange(tick);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  return { attach: (box, again) => { const b = attach(box, again || null); tidyLinks(); return b; }, refresh: tick };
})();
