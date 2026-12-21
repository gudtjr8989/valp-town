// VALP Town - 📰 "What's new" (새 소식) board on City Hall Plaza + a small welcome card.
//
//   The list of news lives in js/news_list.js (window.VALP_NEWS): add new items there, nothing else to change.
//   - Small card (bottom left): the first time a player opens the town after new items appear (last 7 days, not seen yet),
//     a small card lists up to 3 of them. It is not a popup: the town keeps running, ✕ closes it, it hides by itself after 45 s.
//     It is shown once: after that those items count as seen on this device (localStorage 'valp_news_seen').
//   - Board: a notice board at the top of City Hall Plaza (tile 44,53). Walking up to it opens the full list, newest day first,
//     with a [Play ▶] / [Go there ▶] button per item. Also 📰 in the ☰ menu (with ✨ and the red dot while something is unread).
//   - A brand-new visitor (first time in town) gets the town tour instead; their news is marked as seen quietly.
//   Text in en / ko / vi.
//
//   town.js calls: init(), spotName(s), interact(s), draw(list), drawScreen(toS), minimap(...), start({ goTo, panelOpen }).
//   Test: town.html?newsfake=1 shows the card as if nothing was read yet (does not save). ?news=0 = no card.
//   Art: images/town/news_board.png (built from the PixelLab hunt board by tools/news/make_news_board.py, no PixelLab gens).
window.VALPNews = (() => {
  const L = (v, vars) => VALPLang.pick(v, vars);
  const KEY = 'valp_news_seen', DAYS = 7;
  // decided when this file loads, before town.js marks the device as "has seen the town" (valp_town_hint)
  const firstVisit = (() => { try { return !localStorage.getItem('valp_town_hint') && !localStorage.getItem('valp_town_tour'); } catch (e) { return false; } })();
  const qs = new URLSearchParams(location.search);
  const fake = qs.get('newsfake') === '1', off = qs.get('news') === '0';
  const TX = {
    board:   { en: "What's New", ko: '새 소식', vi: 'Tin mới' },
    title:   { en: "📰 What's new in VALP Town", ko: '📰 발프타운 새 소식', vi: '📰 Tin mới ở VALP Town' },
    intro:   { en: 'New things in town, newest first. You can come back to this board any time.',
               ko: '마을에 새로 생긴 것들이에요. 최신 소식이 위에 있어요. 언제든 이 게시판에서 다시 볼 수 있어요.',
               vi: 'Những điều mới trong thị trấn, mới nhất ở trên. Bạn có thể quay lại bảng này bất cứ lúc nào.' },
    cardT:   { en: "📰 New in town", ko: '📰 마을 새 소식', vi: '📰 Mới trong thị trấn' },
    more:    { en: '+{n} more', ko: '외 {n}개', vi: '+{n} mục nữa' },
    all:     { en: 'See all', ko: '모두 보기', vi: 'Xem tất cả' },
    later:   { en: 'Board on City Hall Plaza', ko: '시청 광장 게시판에서 다시 볼 수 있어요', vi: 'Xem lại ở bảng tại Quảng trường' },
    close:   { en: 'Close', ko: '닫기', vi: 'Đóng' },
    play:    { en: 'Play ▶', ko: '해 보기 ▶', vi: 'Chơi ▶' },
    open:    { en: 'Open ▶', ko: '열기 ▶', vi: 'Mở ▶' },
    go:      { en: 'Go there ▶', ko: '거기로 가기 ▶', vi: 'Đi tới ▶' },
    inMenu:  { en: 'In the ☰ menu', ko: '☰ 메뉴에 있어요', vi: 'Trong menu ☰' },
    isNew:   { en: 'NEW', ko: 'NEW', vi: 'MỚI' },
    today:   { en: 'Today', ko: '오늘', vi: 'Hôm nay' },
    none:    { en: 'No news yet.', ko: '아직 소식이 없어요.', vi: 'Chưa có tin.' }
  };
  const TOOL_PAGES = /^(letters|me|stamps|recap|guide|photo|guestbook|gallery|calendar|fortune|host|leader)\.html/;
  const BOARD = { tx: 44, ty: 53 };   // tile of the board's feet: top of City Hall Plaza, left of centre (hunt 42,55 / polls 50,55)

  let o = null, img = null, spot = null, card = null, btn = null, hideT = 0;
  const fresh = new Set();            // ids that were unread when this visit started showing them (NEW tags, this visit)
  const list = () => (Array.isArray(window.VALP_NEWS) ? window.VALP_NEWS : []).filter(n => n && n.id && n.title);
  const T = () => o.T;
  const now = () => { try { return o.time(); } catch (e) { return 0; } };

  // ---------- seen marks (this device) ----------
  function seen() {
    if (fake) return new Set();
    try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); return new Set(Array.isArray(a) ? a : []); } catch (e) { return new Set(); }
  }
  function markSeen(ids) {
    if (fake) return;
    const s = seen(); ids.forEach(id => s.add(id));
    try { localStorage.setItem(KEY, JSON.stringify([...s].slice(-300))); } catch (e) { /* private mode: card may show again */ }
  }
  const dayMs = d => { const t = Date.parse(d + 'T12:00:00'); return isNaN(t) ? 0 : t; };
  const recent = n => Date.now() - dayMs(n.day) < DAYS * 864e5;
  const unseen = () => { const s = seen(); return list().filter(n => recent(n) && !s.has(n.id)); };
  // a news item can only point at something that exists here (a guest has no home)
  const usable = n => !(n.spot && o.goTo && !o.goTo(n.spot, true));

  // ---------- init (board in the world) ----------
  async function init(opts) {
    o = Object.assign({}, opts);
    img = await o.loadImg('images/town/news_board.png');
    if (!img) return false;
    o.setSolid(BOARD.tx, BOARD.ty, 1);
    spot = { id: 'news_board', news: true, px: (BOARD.tx + 0.5) * T(), py: (BOARD.ty + 1.5) * T(), rad: 1.3 * T(), name: "WHAT'S NEW" };
    o.spots.push(spot);
    return true;
  }
  // called once at the end of town start-up, when goTo / panel helpers exist
  function start(more) {
    Object.assign(o, more || {});
    mountButton();
    if (firstVisit && !fake) { markSeen(list().map(n => n.id)); mark(); return; }   // brand-new visitor: the tour comes first
    if (off) return;
    const will = unseen().filter(usable).length > 0;
    if (will && window.VALPToasts && VALPToasts.reserve) VALPToasts.reserve();   // keep one of the visit's pop-up slots for this card
    let tries = 0;
    const wait = () => {                       // not on top of the tour, an open panel or right at load
      tries++;
      const busy = (window.VALPTutorial && VALPTutorial.isOn && VALPTutorial.isOn()) || (o.panelOpen && o.panelOpen())
        || (window.VALPToasts && VALPToasts.busy());                       // one pop-up at a time (town.js note line)
      if (busy && tries < 120) return setTimeout(wait, 1500);
      if (!unseen().filter(usable).length) { if (will && window.VALPToasts && VALPToasts.unreserve) VALPToasts.unreserve(); return; }
      if (window.VALPToasts && VALPToasts.claim && !VALPToasts.claim(will)) return;   // calm arrival: no slot left; the board keeps its red dot
      showCard();
    };
    setTimeout(wait, 3500);
  }

  // ---------- small welcome card ----------
  function showCard() {
    const items = unseen().filter(usable);
    if (!items.length) return;
    items.sort((a, b) => (b.big ? 1 : 0) - (a.big ? 1 : 0) || dayMs(b.day) - dayMs(a.day));
    const esc = o.esc, low = innerHeight < 520, show = low ? 2 : 3, top = items.slice(0, show);
    card = document.createElement('div');
    card.id = 'newsCard';
    card.setAttribute('role', 'status');
    // above the emote button / joystick / run button (bottom left); on a short landscape phone: right of the emote button
    card.style.cssText = `position:fixed;left:${low ? 86 : 10}px;bottom:${low ? 8 : 144}px;z-index:25;width:min(${low ? 270 : 330}px,calc(100vw - 112px));box-sizing:border-box;`
      + 'background:rgba(28,30,48,.94);color:#fff;border:2px solid #e2483e;border-radius:12px;padding:9px 11px 10px;'
      + 'font:13px/1.4 Galmuri11,Trebuchet MS,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.45);transition:opacity .5s,transform .5s;'
      + 'opacity:0;transform:translateY(12px)';
    card.innerHTML = `<div style="display:flex;align-items:center;gap:6px;margin-bottom:5px">`
      + `<b style="flex:1;font-size:14px">${esc(L(TX.cardT))}</b>`
      + `<button type="button" data-x aria-label="${esc(L(TX.close))}" title="${esc(L(TX.close))}" style="background:none;border:0;color:#fff;font-size:18px;line-height:1;padding:2px 6px;cursor:pointer;min-width:32px;min-height:32px">✕</button></div>`
      + top.map(n => `<button type="button" data-id="${esc(n.id)}" style="display:flex;gap:7px;align-items:flex-start;width:100%;text-align:left;background:rgba(255,255,255,.07);border:0;border-radius:8px;color:#fff;padding:6px 8px;margin:3px 0;cursor:pointer;font:inherit">`
        + `<span style="font-size:17px;line-height:1.2">${esc(n.emoji || '✨')}</span><span><b>${esc(L(n.title))}</b></span></button>`).join('')
      + `<div style="display:flex;align-items:center;gap:8px;margin-top:6px">`
      + (items.length > show ? `<span class="hint" style="flex:1;opacity:.8">${esc(L(TX.more, { n: items.length - show }))}</span>` : `<span style="flex:1"></span>`)
      + `<button type="button" class="btn small gold" data-all>${esc(L(TX.all))}</button></div>`;
    document.body.appendChild(card);
    placeCard(); placeT = setInterval(placeCard, 700);
    requestAnimationFrame(() => { if (card) { card.style.opacity = '1'; card.style.transform = 'none'; } });
    items.forEach(n => fresh.add(n.id));
    markSeen(items.map(n => n.id));             // shown once
    mark();
    card.querySelector('[data-x]').onclick = hideCard;
    card.querySelector('[data-all]').onclick = () => { hideCard(); render(); };
    card.querySelectorAll('[data-id]').forEach(b => { b.onclick = () => { hideCard(); render(b.dataset.id); }; });
    hideT = setTimeout(hideCard, innerWidth < 600 ? 20000 : 35000);   // phones: the card covers more of the town
  }
  // the town chat log sits bottom left too on PC (town.html #chatLog, bottom 116px): stand on top of it,
  // or beside it when it is opened tall; phones put the chat log at the top, so nothing changes there
  let placeT = 0;
  function placeCard() {
    if (!card) return;
    const cl = document.getElementById('chatLog'), r = cl && cl.getBoundingClientRect();
    const low = innerHeight < 520, base = { left: low ? 86 : 10, bottom: low ? 8 : 144 };
    let { left, bottom } = base;
    if (r && r.height && r.top > innerHeight / 2 - 40 && r.left < left + card.offsetWidth) {   // chat log is in our corner
      const above = Math.round(innerHeight - r.top + 8);
      if (innerHeight - above - card.offsetHeight >= 60) bottom = Math.max(bottom, above);
      else left = Math.round(r.right + 10);
    }
    if (card.style.left !== left + 'px') card.style.left = left + 'px';
    if (card.style.bottom !== bottom + 'px') card.style.bottom = bottom + 'px';
  }
  function hideCard() {
    clearTimeout(hideT); clearInterval(placeT);
    const c = card; card = null;
    if (!c) return;
    c.style.opacity = '0'; c.style.transform = 'translateY(12px)';
    setTimeout(() => c.remove(), 500);
  }

  // ---------- board panel ----------
  const spotName = () => L(TX.board);
  function interact() { hideCard(); render(); }
  function dayText(d) {
    const t = dayMs(d); if (!t) return d;
    const lc = { ko: 'ko-KR', vi: 'vi-VN' }[VALPLang.get()] || 'en-US';
    const today = new Date(); const dd = new Date(t);
    const same = dd.getFullYear() === today.getFullYear() && dd.getMonth() === today.getMonth() && dd.getDate() === today.getDate();
    return (same ? L(TX.today) + ' · ' : '') + dd.toLocaleDateString(lc, { month: 'long', day: 'numeric', weekday: 'short' });
  }
  function itemHtml(n, fresh) {
    const esc = o.esc;
    let act = '';
    if (n.page && /^[a-z0-9_]+\.html(\?[^"'<>]*)?$/i.test(n.page))
      act = `<a class="btn small gold" href="${esc(n.page)}">${esc(L(TOOL_PAGES.test(n.page) ? TX.open : TX.play))}</a>`;
    else if (n.spot && usable(n)) act = `<button type="button" class="btn small gold" data-go="${esc(n.spot)}">${esc(L(TX.go))}</button>`;
    else if (n.menu) act = `<span class="hint">${esc(L(TX.inMenu))}</span>`;
    return `<div id="news_${esc(n.id)}" style="display:flex;gap:10px;align-items:flex-start;background:#1e2438;border:2px solid ${fresh ? '#e2483e' : '#3a4260'};border-radius:10px;padding:9px 11px;margin:7px 0">`
      + `<div style="font-size:24px;line-height:1.1">${esc(n.emoji || '✨')}</div><div style="flex:1;min-width:0">`
      + `<div style="font-weight:bold;font-size:15px">${esc(L(n.title))}`
      + (fresh ? ` <span style="background:#e2483e;color:#fff;border-radius:6px;padding:0 5px;font-size:11px;vertical-align:2px">${esc(L(TX.isNew))}</span>` : '') + `</div>`
      + (n.body ? `<div style="font-size:13px;opacity:.9;margin:2px 0 6px">${esc(L(n.body))}</div>` : '')
      + act + `</div></div>`;
  }
  function render(focusId) {
    const esc = o.esc, items = list().slice().sort((a, b) => dayMs(b.day) - dayMs(a.day));
    unseen().forEach(n => fresh.add(n.id));
    const isFresh = n => fresh.has(n.id);
    let h = `<p class="hint">${esc(L(TX.intro))}</p>`;
    if (!items.length) h += `<p>${esc(L(TX.none))}</p>`;
    let day = '';
    for (const n of items) {
      if (n.day !== day) { day = n.day; h += `<h3 style="margin:12px 0 2px">${esc(dayText(day))}</h3>`; }
      h += itemHtml(n, isFresh(n));
    }
    o.openPanel(L(TX.title), h);
    markSeen(items.filter(recent).map(n => n.id));
    mark();
    const body = document.getElementById('panelBody'); if (!body) return;
    body.querySelectorAll('[data-go]').forEach(b => { b.onclick = () => { if (o.goTo) o.goTo(b.dataset.go); }; });
    if (focusId) { const el = document.getElementById('news_' + focusId); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center' }); }
  }

  // ---------- 📰 button (lands in the ☰ menu, Play group) ----------
  function mountButton() {
    if (document.getElementById('newsBtn')) return;
    btn = document.createElement('button');
    btn.id = 'newsBtn'; btn.type = 'button'; btn.className = 'btn';
    btn.title = L(TX.board); btn.setAttribute('aria-label', L(TX.board));
    btn.addEventListener('click', () => { hideCard(); render(); });
    (document.getElementById('hud') || document.body).appendChild(btn);
    mark();
  }
  function mark() {   // ✨ makes town.js put the red dot on ☰ while something new is unread
    if (!btn) return;
    const t = unseen().filter(n => !o || usable(n)).length ? '📰✨' : '📰';
    if (btn.textContent !== t) btn.textContent = t;
  }

  // ---------- drawing ----------
  function draw(dl) {
    if (!img) return;
    const ctx = o.ctx, Tt = T(), x = Math.round((BOARD.tx + 0.5) * Tt - img.width / 2), y = (BOARD.ty + 1) * Tt - img.height;
    dl.push({ y: (BOARD.ty + 1) * Tt - 2, x: 0, building: true, draw: () => ctx.drawImage(img, x, y) });
  }
  function drawScreen(toS) {                    // small ✨ "NEW" bubble while there is unread news
    if (!img || !btn || !/✨/.test(btn.textContent)) return;
    const ctx = o.ctx, Tt = T(), bob = Math.sin(now() * 3) * 3;
    const [sx, sy] = toS((BOARD.tx + 0.5) * Tt, (BOARD.ty + 1) * Tt - img.height - 14 + bob);
    ctx.save();
    ctx.fillStyle = 'rgba(40,24,30,.92)'; ctx.strokeStyle = '#e2483e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx, sy, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff';
    ctx.fillText('📰', sx, sy + 1);
    ctx.restore();
  }
  function minimap(ctx, mx, my, s) {
    const x = mx + (BOARD.tx + 0.5) * T() * s, y = my + (BOARD.ty + 1) * T() * s;
    ctx.fillStyle = '#e2483e'; ctx.fillRect(x - 2, y - 3, 4, 4);
  }
  // for tests: VALPNews._debug()
  const _debug = () => ({ firstVisit, fake, unseen: unseen().map(n => n.id), card: !!card });
  return { init, start, spotName, interact, draw, drawScreen, minimap, render, _debug };
})();
