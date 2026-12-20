// VALP Town - 👥 who is online and where (접속자 목록) in the town's top bar.
//
//   People walking in town come from town.js's own 'town-live' presence (with their position, so we can say
//   "near the Lighthouse" and point the 🧭 arrow at them). People on other pages come from js/online_here.js
//   (presence channel 'valp-online': which game, which room). Each row has a button:
//     in town  -> 📍 Find   (the guide arrow follows them until you reach them)
//     in game  -> 🤝 Join   (opens that game; draw/quiz/bingo open straight into their room with ?room=)
//   No messages are sent from here: it only reads what both presence channels already know.
//
//   town.js calls: init({...}), update() every frame.
window.VALPTownOnline = (() => {
  const TX = {
    btnTitle: { en: 'Who is online', ko: '접속자 목록', vi: 'Ai đang online' },
    title:    { en: '👥 Online now ({n})', ko: '👥 지금 접속 중 ({n}명)', vi: '👥 Đang online ({n})' },
    inTown:   { en: '🏘️ In town', ko: '🏘️ 마을에 있어요', vi: '🏘️ Trong thị trấn' },
    playing:  { en: '🎮 Playing', ko: '🎮 게임 중', vi: '🎮 Đang chơi' },
    around:   { en: '🧭 Looking around', ko: '🧭 둘러보는 중', vi: '🧭 Đang dạo' },
    near:     { en: 'near {place}', ko: '{place} 근처', vi: 'gần {place}' },
    street:   { en: 'on the streets', ko: '마을 길에서 산책 중', vi: 'đang dạo phố' },
    arriving: { en: 'just arrived', ko: '방금 들어왔어요', vi: 'vừa tới' },
    you:      { en: 'you', ko: '나', vi: 'bạn' },
    inRoom:   { en: 'in a room', ko: '방에서 노는 중', vi: 'đang trong phòng' },
    inLobby:  { en: 'picking a room', ko: '방 고르는 중', vi: 'đang chọn phòng' },
    find:     { en: '📍 Find', ko: '📍 찾아가기', vi: '📍 Tìm' },
    join:     { en: '🤝 Join', ko: '🤝 같이 하기', vi: '🤝 Chơi cùng' },
    also:     { en: '▶ Play too', ko: '▶ 나도 하기', vi: '▶ Chơi luôn' },
    visit:    { en: '👀 Go', ko: '👀 가 보기', vi: '👀 Xem' },
    joinHint: { en: 'In the game, pick {name}\'s room in the room list.', ko: '게임에서 방 목록에 있는 {name}님의 방을 고르세요.', vi: 'Trong trò chơi, chọn phòng của {name}.' },
    alone:    { en: 'Nobody else is online right now. Invite a friend! 🐸', ko: '지금은 나 혼자예요. 친구를 불러 보세요! 🐸', vi: 'Giờ chỉ có mình bạn. Rủ bạn bè nhé! 🐸' },
    left:     { en: '{name} left town.', ko: '{name}님이 마을을 나갔어요.', vi: '{name} đã rời thị trấn.' },
    other:    { en: 'somewhere in VALP', ko: 'VALP 어딘가', vi: 'đâu đó trong VALP' },
    guests:   { en: '+ {n} guest(s)', ko: '+ 손님 {n}명', vi: '+ {n} khách' }
  };
  const L = (k, v) => {
    const lang = window.VALPLang ? VALPLang.get() : 'en';
    let s = (TX[k] && (TX[k][lang] || TX[k].en)) || k;
    for (const key in v || {}) s = s.split('{' + key + '}').join(v[key]);
    return s;
  };
  const PARTY = new Set(['draw', 'quiz', 'bingo']);     // pages that open a room from ?room=CODE (js/party.js)
  const NEAR_TILES = 9;

  let o = null, btn = null, follow = null, lastCount = -1, lastPanel = '';

  const gName = g => {
    const lang = window.VALPLang ? VALPLang.get() : 'en';
    return lang === 'ko' ? g.ko : lang === 'vi' ? g.vi : g.en;
  };
  function placeOf(x, y) {
    const T = o.T;
    let best = null, bd = NEAR_TILES * T;
    for (const s of o.spots) {
      if (!s || s.id === 'pot' || s.id === 'imposter_fruckee' || s.xmasOrn || s.hunt) continue;
      const d = Math.hypot(s.px - x, s.py - y);
      if (d < bd) { bd = d; best = s; }
    }
    if (!best) return L('street');
    let name = ''; try { name = o.spotName(best); } catch (e) { name = best.name || ''; }
    return name ? L('near', { place: name }) : L('street');
  }

  // everybody, sorted into the three groups
  function gather() {
    const others = o.others(), seen = new Set(), town = [], games = [], around = [];
    for (const p of others.values()) {
      const k = p.name.toLowerCase(); seen.add(k);
      town.push({ name: p.name, where: p.known ? placeOf(p.x, p.y) : L('arriving'), find: p.known, guest: /^Guest [A-F0-9]{8}$/.test(p.name) });
    }
    const myKey = String(o.me.game_name || '').toLowerCase();
    const list = window.VALPOnline ? VALPOnline.list() : [];
    for (const m of list) {
      const k = m.n.toLowerCase();
      if (k === myKey || seen.has(k)) continue;
      seen.add(k);
      if (m.g === 'town') { town.push({ name: m.n, where: L('arriving'), find: false, guest: m.guest }); continue; }
      const g = VALPOnline.game(m.g);
      const row = { name: m.n, g, room: m.r, guest: m.guest };
      (g && g.kind !== 'tool' && g.kind !== 'town' ? games : around).push(row);
    }
    const byName = (a, b) => (a.guest - b.guest) || a.name.localeCompare(b.name);
    town.sort(byName); games.sort(byName); around.sort(byName);
    return { town, games, around, total: 1 + town.length + games.length + around.length };
  }

  function rowHtml(r, where, button) {
    const esc = o.esc;
    return `<div class="whoRow" style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="flex:1;min-width:0"><b data-who="${esc(r.name)}" role="button" tabindex="0" style="cursor:pointer;${r.guest ? 'opacity:.75' : 'color:var(--gold)'}">${esc(r.name)}</b>
      <div class="hint" style="margin:2px 0 0;font-size:13px;overflow-wrap:anywhere">${where}</div></div>${button || ''}</div>`;
  }
  function gameLink(r) {
    const g = r.g;
    let href = g.page;
    if (r.room && PARTY.has(g.id)) href += '?room=' + encodeURIComponent(r.room);
    return href;
  }
  function render() {
    const esc = o.esc, d = gather();
    let h = '<div id="whoList">';
    const section = (title, rows, fn) => {
      if (!rows.length) return;
      h += `<h3 style="margin:12px 0 2px;font-size:15px">${esc(title)} · ${rows.length}</h3>`;
      for (const r of rows) h += fn(r);
    };
    section(L('inTown'), d.town, r => rowHtml(r, esc('📍 ' + r.where),
      r.find ? `<button class="btn small" type="button" data-find="${esc(r.name)}">${esc(L('find'))}</button>` : ''));
    section(L('playing'), d.games, r => {
      const g = r.g, together = g.kind === 'together';
      const state = together ? (r.room ? L('inRoom') : L('inLobby')) : '';
      const label = together ? L('join') : L('also');
      const tip = together && !PARTY.has(g.id) && r.room ? ` title="${esc(L('joinHint', { name: r.name }))}"` : '';
      return rowHtml(r, esc(`${g.ic} ${gName(g)}${state ? ' · ' + state : ''}`),
        `<a class="btn small${together ? ' gold' : ''}" style="text-decoration:none;white-space:nowrap" href="${esc(gameLink(r))}"${tip}>${esc(label)}</a>`);
    });
    section(L('around'), d.around, r => rowHtml(r, esc(r.g ? `${r.g.ic} ${gName(r.g)}` : L('other')),
      r.g && r.g.id !== 'leader' && r.g.id !== 'host' ? `<a class="btn small ghost" style="text-decoration:none;white-space:nowrap" href="${esc(r.g.page)}">${esc(L('visit'))}</a>` : ''));
    if (d.total === 1) h += `<p class="hint" style="margin-top:10px">${esc(L('alone'))}</p>`;
    h += '</div>';
    return { html: h, total: d.total };
  }
  function bind() {
    const box = document.getElementById('whoList');
    if (!box) return;
    box.querySelectorAll('[data-find]').forEach(b => {
      b.onclick = () => { if (find(b.getAttribute('data-find'))) { const close = document.getElementById('panelClose'); if (close) close.click(); } };
    });
    // tap a name: their 🪪 card (js/town_profile.js)
    if (window.VALPProfile) box.querySelectorAll('[data-who]').forEach(b => { b.onclick = () => VALPProfile.open(b.getAttribute('data-who')); });
  }
  // the guide arrow walks you to someone in town (also used by the 🪪 card)
  function find(name) {
    const p = o && o.others().get(String(name).toLowerCase());
    if (!p || !p.known) return false;
    follow = { key: p.name.toLowerCase(), g: { px: p.x, py: p.y, rad: o.T * 2, name: '👥 ' + p.name } };
    o.setGuide(follow.g);
    return true;
  }
  function open() {
    const r = render();
    lastPanel = r.html;
    o.openPanel(L('title', { n: r.total }), r.html);
    bind();
  }
  function refreshCount() {
    const d = gather();
    if (d.total !== lastCount) {
      lastCount = d.total;
      btn.innerHTML = '👥 <b>' + d.total + '</b>';
    }
    // panel open: keep it fresh (only when something really changed)
    const box = document.getElementById('whoList');
    if (box) {
      const r = render();
      if (r.html !== lastPanel) {
        lastPanel = r.html;
        box.outerHTML = r.html;
        const title = document.getElementById('panelTitle'); if (title) title.textContent = L('title', { n: r.total });
        bind();
      }
    }
  }

  let tick = 0;
  function update() {
    if (!o) return;
    // the guide arrow follows the friend you are looking for
    if (follow) {
      if (o.getGuide() !== follow.g) follow = null;                 // arrived, or picked another place
      else {
        const p = o.others().get(follow.key);
        if (!p || !p.known) { o.setGuide(null); o.toast && o.toast(L('left', { name: follow.g.name.slice(3) })); follow = null; }
        else { follow.g.px = p.x; follow.g.py = p.y; }
      }
    }
    const now = performance.now();
    if (now - tick > 1500) { tick = now; refreshCount(); }      // list + count, about once a second and a half
  }

  function init(opts) {
    o = opts;
    const hud = document.getElementById('hud'), guide = document.getElementById('guideBtn');
    if (!hud) return null;
    btn = document.createElement('button');
    btn.className = 'btn'; btn.type = 'button'; btn.id = 'whoBtn';
    btn.title = L('btnTitle'); btn.setAttribute('aria-label', L('btnTitle'));
    btn.innerHTML = '👥 <b>1</b>';
    btn.onclick = open;
    hud.insertBefore(btn, guide || null);
    if (window.VALPOnline) VALPOnline.onChange(() => { tick = 0; });
    return api;
  }
  const api = { init, update, open, find };
  return api;
})();
