// VALP Town - 🌱 home garden (집 앞 작은 텃밭), supabase/garden.sql.
//
//   Every home gets 3 small garden plots on the grass right of the house (above the mailbox).
//   A couple shares the plots of their home.
//     plant   : the people living there pick a seed for an empty plot (free)
//     water   : once per plot per real day (00:00 UTC = 09:00 KST). Any member may water, so friends can help.
//     harvest : when a plant got enough watered days, the people living there pick it -> crops in their basket
//     gift    : give crops from your basket to another member (5 a day, 2 a day to the same person);
//               if friends.sql was run, a gift also adds friendship points. Optional letter link after a gift.
//   Nothing wilts. Guests see the gardens but cannot touch them.
//   Network: get_gardens once at start, garden_me once (members), then only after the player's own actions.
//   If garden.sql has not been run yet, get_gardens fails and the gardens stay hidden.
//   Art: emoji placeholders on drawn soil beds (PixelLab crop art can replace drawCrop later).
//
//   town.js calls: init(opts), spotName(s), interact(s), draw(list), drawScreen(toS).
window.VALPGarden = (() => {
  const L = v => VALPLang.pick(v);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m));
  const CROPS = {   // need = watered days until ripe, yield = crops per harvest (same numbers as garden.sql)
    carrot:     { e: '🥕', need: 2, yield: 2, n: { en: 'Carrot', ko: '당근', vi: 'Cà rốt' } },
    strawberry: { e: '🍓', need: 3, yield: 3, n: { en: 'Strawberry', ko: '딸기', vi: 'Dâu tây' } },
    sunflower:  { e: '🌻', need: 3, yield: 2, n: { en: 'Sunflower', ko: '해바라기', vi: 'Hướng dương' } },
    corn:       { e: '🌽', need: 4, yield: 3, n: { en: 'Corn', ko: '옥수수', vi: 'Ngô' } },
    pumpkin:    { e: '🎃', need: 5, yield: 2, n: { en: 'Pumpkin', ko: '호박', vi: 'Bí ngô' } }
  };
  const TX = {
    mine:     { en: '🌱 My garden', ko: '🌱 내 텃밭', vi: '🌱 Vườn của tôi' },
    mineDo:   { en: '🌱 My garden ({what})', ko: '🌱 내 텃밭 ({what})', vi: '🌱 Vườn của tôi ({what})' },
    doRipe:   { en: 'ready to pick!', ko: '수확할 수 있어요!', vi: 'thu hoạch được!' },
    doWater:  { en: 'needs water', ko: '물 주기', vi: 'cần tưới' },
    doPlant:  { en: 'plant seeds', ko: '씨앗 심기', vi: 'gieo hạt' },
    friend:   { en: "🌱 {name}'s garden", ko: '🌱 {name}님의 텃밭', vi: '🌱 Vườn của {name}' },
    title:    { en: '🌱 My garden', ko: '🌱 내 텃밭', vi: '🌱 Vườn của tôi' },
    fTitle:   { en: "🌱 {name}'s garden", ko: '🌱 {name}님의 텃밭', vi: '🌱 Vườn của {name}' },
    how:      { en: 'Plant a seed, water it once a day, pick it when it is ripe. Missing a day never hurts it.',
                ko: '씨앗을 심고 하루 한 번 물을 주면 자라요. 다 자라면 수확! 하루 빠져도 시들지 않아요.',
                vi: 'Gieo hạt, tưới mỗi ngày một lần, chín thì hái. Bỏ lỡ một ngày cũng không sao.' },
    fHow:     { en: 'You can water a friend\'s plants once a day each. It helps them grow!',
                ko: '친구 텃밭에도 칸마다 하루 한 번 물을 줄 수 있어요. 친구 작물이 자라요!',
                vi: 'Bạn có thể tưới cây của bạn bè mỗi ô một lần mỗi ngày!' },
    empty:    { en: 'Empty plot', ko: '빈 밭', vi: 'Ô trống' },
    days:     { en: 'Watered {n}/{need} days', ko: '물 준 날 {n}/{need}일', vi: 'Đã tưới {n}/{need} ngày' },
    ripe:     { en: 'Ripe! ✨', ko: '다 자랐어요! ✨', vi: 'Chín rồi! ✨' },
    wToday:   { en: '💧 watered today', ko: '💧 오늘 물 줌', vi: '💧 đã tưới hôm nay' },
    plant:    { en: 'Plant', ko: '심기', vi: 'Gieo' },
    water:    { en: '💧 Water', ko: '💧 물 주기', vi: '💧 Tưới' },
    harvest:  { en: '🧺 Pick', ko: '🧺 수확', vi: '🧺 Hái' },
    pickSeed: { en: 'Pick a seed for this plot:', ko: '이 칸에 심을 씨앗을 골라요:', vi: 'Chọn hạt cho ô này:' },
    seedInfo: { en: '{d} days → {y}', ko: '{d}일 → {y}개', vi: '{d} ngày → {y}' },
    back:     { en: '← Back', ko: '← 뒤로', vi: '← Quay lại' },
    basket:   { en: '🧺 My basket', ko: '🧺 내 바구니', vi: '🧺 Giỏ của tôi' },
    bEmpty:   { en: 'Empty. Harvest something, or wait for a friend\'s gift!', ko: '비어 있어요. 수확하거나 친구 선물을 기다려요!', vi: 'Trống. Hãy thu hoạch hoặc chờ quà của bạn!' },
    grown:    { en: 'Harvested so far: {n}', ko: '지금까지 수확: {n}개', vi: 'Đã thu hoạch: {n}' },
    gift:     { en: '🎁 Give', ko: '🎁 선물', vi: '🎁 Tặng' },
    giftTo:   { en: 'Give 1 {crop} to…', ko: '{crop} 1개를 누구에게 줄까요?', vi: 'Tặng 1 {crop} cho…' },
    giftLeft: { en: 'Gifts left today: {n}/5 (2 per friend)', ko: '오늘 남은 선물: {n}/5 (친구마다 2번)', vi: 'Quà còn lại hôm nay: {n}/5 (2 mỗi bạn)' },
    gifted:   { en: '🎁 Sent {e} to {name}!', ko: '🎁 {name}님에게 {e}를 보냈어요!', vi: '🎁 Đã gửi {e} cho {name}!' },
    letter:   { en: '✍️ Add a letter to {name}', ko: '✍️ {name}님에게 편지도 쓰기', vi: '✍️ Viết thêm thư cho {name}' },
    noFriend: { en: 'No other residents yet.', ko: '아직 다른 주민이 없어요.', vi: 'Chưa có cư dân khác.' },
    planted:  { en: '🌱 Planted {e}!', ko: '🌱 {e} 심었어요!', vi: '🌱 Đã gieo {e}!' },
    watered:  { en: '💧 {n}/{need}', ko: '💧 {n}/{need}', vi: '💧 {n}/{need}' },
    already:  { en: 'Already watered today. Next: {time}', ko: '오늘은 이미 물을 줬어요. 다음: {time}', vi: 'Hôm nay đã tưới. Lần sau: {time}' },
    picked:   { en: '🧺 +{n} {e}!', ko: '🧺 {e} +{n}개!', vi: '🧺 +{n} {e}!' },
    fail:     { en: 'Could not do it: {err}', ko: '실패했어요: {err}', vi: 'Không làm được: {err}' },
    guest:    { en: 'Gardens are tended by VALP members. Log in to plant your own!', ko: '텃밭은 발프 멤버가 가꿔요. 로그인하면 내 텃밭을 가꿀 수 있어요!', vi: 'Vườn do thành viên VALP chăm sóc. Đăng nhập để trồng vườn của bạn!' },
    login:    { en: 'Log in', ko: '로그인', vi: 'Đăng nhập' },
    toast:    { en: '🎁 {list} — gifts are in your basket! 🧺', ko: '🎁 {list} — 선물이 바구니에 들어왔어요! 🧺', vi: '🎁 {list} — quà đã vào giỏ của bạn! 🧺' },
    from:     { en: '{name} sent you {e}', ko: '{name}님이 {e}를 보냈어요', vi: '{name} gửi bạn {e}' },
    ripeTag:  { en: '🧺 Ripe!', ko: '🧺 수확!', vi: '🧺 Chín!' }
  };
  const ERRS = {   // server messages -> friendly text
    'Daily gift limit (5)': { en: 'That is 5 gifts today. More tomorrow!', ko: '오늘 선물 5개를 다 했어요. 내일 또!', vi: 'Hôm nay đã tặng 5 món. Mai nhé!' },
    'Already 2 gifts to them today': { en: 'You gave them 2 today already.', ko: '오늘 이 친구에게 2번 선물했어요.', vi: 'Hôm nay đã tặng họ 2 lần.' },
    'Not in your basket': { en: 'Not in your basket any more.', ko: '바구니에 이제 없어요.', vi: 'Không còn trong giỏ.' },
    'Not ripe yet': { en: 'Not ripe yet.', ko: '아직 덜 자랐어요.', vi: 'Chưa chín.' },
    'Something is already growing there': { en: 'Something is already growing there.', ko: '이미 무언가 자라고 있어요.', vi: 'Ô này đã có cây.' }
  };
  const SLOT_DY = [0.55, 1.3, 2.05];               // plot centres below the home's top row (tiles)
  // plot column x (tiles): on the grass right of the house; Fruckee's pond lot has the feedback box there, so left of the pond
  const gx = h => h.x + (h.pond ? -1.4 : 4.1);
  let o = null, on = false, me = null, homesWith = [], panelHome = null, panelView = 'main', giftCrop = null, busy = false;
  const gardens = new Map();                       // lower owner name -> [plot|null, plot|null, plot|null]
  const fx = [];                                   // floating texts { x, y, text, born }
  const T = () => o.T;
  const low = s => String(s || '').toLowerCase();
  const plotsOf = name => gardens.get(low(name)) || [null, null, null];
  const errText = e => { const m = (e && e.message) || String(e); return ERRS[m] ? L(ERRS[m]) : fill(L(TX.fail), { err: m }); };
  const cropName = c => L(CROPS[c].n);

  function nextReset() {   // next 00:00 UTC, in the viewer's own clock
    const d = new Date(); d.setUTCHours(24, 0, 0, 0);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  async function loadGardens() {
    const rows = await o.rpc('get_gardens');
    gardens.clear();
    for (const r of rows || []) {
      if (!CROPS[r.crop]) continue;
      const k = low(r.game_name);
      if (!gardens.has(k)) gardens.set(k, [null, null, null]);
      gardens.get(k)[r.slot] = { crop: r.crop, growth: +r.growth || 0, need: +r.need || CROPS[r.crop].need, today: !!r.watered_today };
    }
  }
  async function loadMe() {
    if (o.isGuest) return;
    try {
      me = await o.rpc('garden_me');
      const g = (me && me.new_gifts) || [];
      if (g.length) showToast(g);
    } catch (e) { me = null; }
  }

  async function init(opts) {
    o = opts;
    try { await loadGardens(); on = true; } catch (e) { console.warn('garden off', e); return false; }
    for (const h of o.homes) {
      if (!h.owner) continue;
      const mine = o.livesHere(h);
      homesWith.push(h);
      o.spots.push({ id: 'garden', garden: true, home: h, mine, owner: h.owner.game_name,
        px: (gx(h) + 0.05) * T(), py: (h.y + 1.55) * T(), rad: 1.05 * T(), name: 'GARDEN' });
    }
    loadMe();
    document.getElementById('panelBody').addEventListener('click', onPanelClick);
    return true;
  }

  // ---------- town spot ----------
  function todo(name) {
    const ps = plotsOf(name);
    if (ps.some(p => p && p.growth >= p.need)) return L(TX.doRipe);
    if (ps.some(p => p && !p.today)) return L(TX.doWater);
    if (ps.some(p => !p)) return L(TX.doPlant);
    return '';
  }
  function spotName(s) {
    if (s.mine) { const w = todo(s.owner); return w ? fill(L(TX.mineDo), { what: w }) : L(TX.mine); }
    return fill(L(TX.friend), { name: s.owner });
  }
  function interact(s) {
    panelHome = s; panelView = 'main'; giftCrop = null;
    if (o.isGuest) return o.openPanel(fill(L(TX.fTitle), { name: s.owner }), plotsHtml(s, false) +
      `<p class="hint">${o.esc(L(TX.guest))}</p><a class="btn gold wide" href="login.html">${o.esc(L(TX.login))}</a>`);
    render();
  }

  // ---------- panel ----------
  const btn = (act, label, extra, gold) => `<button class="btn${gold ? ' gold' : ''}" data-g="${act}"${extra || ''} style="margin:3px 2px;padding:6px 10px">${o.esc(label)}</button>`;
  function stageEmoji(p) {
    if (!p) return '🟫';
    const c = CROPS[p.crop];
    if (p.growth >= p.need) return c.e;
    return p.growth === 0 ? '🟫' : p.growth * 2 < p.need ? '🌱' : '🌿';
  }
  function plotsHtml(s, canAct) {
    const ps = plotsOf(s.owner), e = o.esc;
    return '<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:6px 0">' + ps.map((p, i) => {
      let lines = '', acts = '';
      if (!p) {
        lines = `<div class="hint">${e(L(TX.empty))}</div>`;
        if (canAct && s.mine) acts = btn('seed', L(TX.plant), ` data-slot="${i}"`, true);
      } else {
        const ripe = p.growth >= p.need;
        lines = `<div><b>${e(cropName(p.crop))}</b></div><div class="hint">${e(ripe ? L(TX.ripe) : fill(L(TX.days), { n: p.growth, need: p.need }))}</div>`
          + (p.today && !ripe ? `<div class="hint">${e(L(TX.wToday))}</div>` : '');
        if (canAct) {
          if (ripe && s.mine) acts = btn('harvest', L(TX.harvest), ` data-slot="${i}"`, true);
          else if (!ripe && !p.today) acts = btn('water', L(TX.water), ` data-slot="${i}"`, true);
        }
      }
      return `<div style="flex:1 1 92px;max-width:130px;background:rgba(120,80,40,.25);border:2px solid #7a5230;border-radius:8px;padding:6px 4px;text-align:center">
        <div style="font-size:34px;line-height:1.2">${stageEmoji(p)}</div>${lines}${acts}</div>`;
    }).join('') + '</div>';
  }
  function basketHtml() {
    const e = o.esc;
    if (!me) return '';
    const b = me.basket || {}, keys = Object.keys(CROPS).filter(c => b[c] > 0);
    const left = Math.max(0, 5 - (me.gave_today | 0));
    let h = `<h3 style="margin:10px 0 4px">${e(L(TX.basket))}</h3>`;
    if (!keys.length) h += `<p class="hint">${e(L(TX.bEmpty))}</p>`;
    else h += '<div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center">' + keys.map(c =>
      `<span style="display:inline-flex;align-items:center;gap:4px;background:rgba(255,255,255,.08);border-radius:8px;padding:2px 6px">
        <span style="font-size:22px">${CROPS[c].e}</span><b>×${b[c]}</b>${left ? btn('giftpick', L(TX.gift), ` data-crop="${c}"`) : ''}</span>`).join('') + '</div>';
    h += `<p class="hint">${e(fill(L(TX.giftLeft), { n: left }))} · ${e(fill(L(TX.grown), { n: me.grown | 0 }))}</p>`;
    return h;
  }
  function seedHtml(slot) {
    const e = o.esc;
    return `<p>${e(L(TX.pickSeed))}</p><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">` +
      Object.entries(CROPS).map(([id, c]) => `<button class="btn" data-g="plant" data-slot="${slot}" data-crop="${id}" style="min-width:96px;padding:6px">
        <div style="font-size:28px">${c.e}</div><div>${e(L(c.n))}</div><div class="hint">${e(fill(L(TX.seedInfo), { d: c.need, y: c.yield + ' ' + c.e }))}</div></button>`).join('') +
      `</div><p style="text-align:center">${btn('main', L(TX.back))}</p>`;
  }
  function giftHtml() {
    const e = o.esc, c = CROPS[giftCrop];
    const names = [];
    for (const h of homesWith) for (const r of [h.owner, h.partner]) if (r && !o.isMe(r.game_name)) names.push(r.game_name);
    names.sort((a, b) => a.localeCompare(b));
    return `<p>${e(fill(L(TX.giftTo), { crop: c.e + ' ' + L(c.n) }))}</p>` +
      (names.length ? `<div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-height:40vh;overflow:auto">` +
        names.map(n => `<button class="btn" data-g="give" data-name="${e(n)}" style="padding:5px 9px">${e(n)}</button>`).join('') + '</div>'
        : `<p class="hint">${e(L(TX.noFriend))}</p>`) +
      `<p style="text-align:center">${btn('main', L(TX.back))}</p>`;
  }
  let lastMsg = '';
  function render(msg) {
    if (!panelHome) return;
    const s = panelHome, e = o.esc;
    if (msg !== undefined) lastMsg = msg;
    const note = lastMsg ? `<p style="text-align:center;font-weight:bold;color:#ffd166">${lastMsg}</p>` : '';
    let body;
    if (panelView.startsWith('seed:')) body = seedHtml(+panelView.slice(5));
    else if (panelView === 'gift') body = giftHtml();
    else body = plotsHtml(s, true) + `<p class="hint">${e(L(s.mine ? TX.how : TX.fHow))}</p>` + (s.mine ? basketHtml() : '');
    o.openPanel(s.mine ? L(TX.title) : fill(L(TX.fTitle), { name: s.owner }), note + body);
  }

  function popAt(slot, text) {
    const h = panelHome.home;
    fx.push({ x: gx(h) * T(), y: (h.y + SLOT_DY[slot]) * T() - 12, text, born: o.time() });
  }

  async function onPanelClick(ev) {
    const b = ev.target.closest && ev.target.closest('[data-g]');
    if (!b || !panelHome) return;
    const act = b.dataset.g, slot = +b.dataset.slot, s = panelHome, e = o.esc;
    if (act === 'main') { panelView = 'main'; return render(''); }
    if (act === 'seed') { panelView = 'seed:' + slot; return render(''); }
    if (act === 'giftpick') { giftCrop = b.dataset.crop; panelView = 'gift'; return render(''); }
    if (busy) return; busy = true; b.disabled = true;
    try {
      if (act === 'plant') {
        const crop = b.dataset.crop;
        await o.rpc('garden_plant', { p_slot: slot, p_crop: crop });
        if (!gardens.has(low(s.owner))) gardens.set(low(s.owner), [null, null, null]);
        gardens.get(low(s.owner))[slot] = { crop, growth: 0, need: CROPS[crop].need, today: false };
        popAt(slot, fill(L(TX.planted), { e: CROPS[crop].e }));
        panelView = 'main'; render(e(fill(L(TX.planted), { e: CROPS[crop].e })));
      } else if (act === 'water') {
        const r = (await o.rpc('garden_water', { p_name: s.owner, p_slot: slot }))[0] || {};
        const p = plotsOf(s.owner)[slot];
        if (p) { p.growth = +r.growth || p.growth; p.need = +r.need || p.need; p.today = true; }
        const t = r.fresh === false ? fill(L(TX.already), { time: nextReset() }) : fill(L(TX.watered), { n: r.growth, need: r.need });
        popAt(slot, t); render(e(t));
      } else if (act === 'harvest') {
        const r = (await o.rpc('garden_harvest', { p_slot: slot }))[0] || {};
        gardens.get(low(s.owner))[slot] = null;
        const c = CROPS[r.crop] || {};
        if (me) { me.basket = me.basket || {}; me.basket[r.crop] = (me.basket[r.crop] || 0) + (r.got | 0); me.grown = (me.grown | 0) + (r.got | 0); }
        const t = fill(L(TX.picked), { n: r.got | 0, e: c.e || '' });
        popAt(slot, t); render(e(t));
        if (!me) loadMe().then(() => render());
      } else if (act === 'give') {
        const name = b.dataset.name, crop = giftCrop;
        await o.rpc('garden_gift', { p_name: name, p_crop: crop });
        if (me) { me.basket = me.basket || {}; me.basket[crop] = Math.max(0, (me.basket[crop] || 0) - 1); me.gave_today = (me.gave_today | 0) + 1; }
        if (o.friends && o.friends.gifted) o.friends.gifted(name);
        panelView = 'main';
        render(e(fill(L(TX.gifted), { e: CROPS[crop].e, name })) +
          `<br><a class="btn wide" style="margin-top:6px" href="letters.html?to=${encodeURIComponent(name)}">${e(fill(L(TX.letter), { name }))}</a>`);
      }
    } catch (err) {
      render(e(errText(err)));
      if (act === 'water' || act === 'harvest' || act === 'plant') loadGardens().then(() => render()).catch(() => {});
    }
    busy = false;
  }

  function showToast(gifts) {
    const grp = new Map();   // same friend + same crop -> one entry with a count
    for (const g of gifts) { const k = g.from + '|' + g.crop; grp.set(k, { ...g, n: ((grp.get(k) || {}).n || 0) + 1 }); }
    const all = [...grp.values()];
    const list = all.slice(0, 4).map(g => fill(L(TX.from), { name: g.from, e: ((CROPS[g.crop] || {}).e || '🎁') + (g.n > 1 ? '×' + g.n : '') })).join(', ')
      + (all.length > 4 ? ` +${all.length - 4}` : '');
    const d = document.createElement('div');
    d.textContent = fill(L(TX.toast), { list });
    d.className = 'townToast'; d.style.cssText = 'position:fixed;left:50%;top:110px;transform:translateX(-50%);max-width:min(92vw,520px);z-index:30;'
      + 'background:rgba(30,60,25,.95);color:#fff;border:2px solid #9be37a;border-radius:10px;padding:10px 14px;'
      + 'font:13px/1.45 Galmuri11,Trebuchet MS,sans-serif;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.4);cursor:pointer;transition:opacity .6s';
    d.onclick = () => d.remove();
    setTimeout(() => document.body.appendChild(d), 4000);
    setTimeout(() => { d.style.opacity = '0'; }, 14000);
    setTimeout(() => d.remove(), 14700);
  }

  // ---------- drawing ----------
  // a small soil bed: dark outline, brown soil with furrows (darker when watered today), the plant as emoji
  function drawPlot(ctx, x, y, p, t) {
    const w = 28, h = 16, X = Math.round(x - w / 2), Y = Math.round(y - h / 2);
    ctx.fillStyle = '#4a2f17'; ctx.fillRect(X - 1, Y - 1, w + 2, h + 2);
    ctx.fillStyle = p && p.today ? '#5b3a1e' : '#8a5a2e'; ctx.fillRect(X, Y, w, h);
    ctx.fillStyle = p && p.today ? '#4a2f17' : '#714522';
    for (let i = 3; i < h; i += 5) ctx.fillRect(X + 2, Y + i, w - 4, 1);
    if (!p) return;
    const ripe = p.growth >= p.need;
    const em = ripe ? CROPS[p.crop].e : p.growth === 0 ? '' : p.growth * 2 < p.need ? '🌱' : '🌿';
    if (!em) {   // just planted: seed dots
      ctx.fillStyle = '#e8d6a0'; for (const dx of [-8, 0, 8]) ctx.fillRect(X + w / 2 + dx - 1, Y + h / 2 - 1, 2, 2);
      return;
    }
    const size = ripe ? 17 : 13, bob = ripe ? Math.round(Math.sin(t * 3 + x) * 1) : 0;
    ctx.save();
    ctx.font = size + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText(em, X + w / 2, Y + h - 2 + bob);
    ctx.restore();
  }
  function draw(list) {
    if (!on) return;
    const ctx = o.ctx, t = o.time();
    for (const h of homesWith) {
      const ps = plotsOf(h.owner.game_name), x = gx(h) * T();
      // ground layer: sorted with y at the top of the bed so people standing on it draw over it
      list.push({ y: (h.y + 0.1) * T(), x, building: true, draw: () => { for (let i = 0; i < 3; i++) drawPlot(ctx, x, (h.y + SLOT_DY[i]) * T(), ps[i], t); } });
    }
  }
  function drawScreen(toS) {
    if (!on) return;
    const t = o.time();
    for (let i = fx.length - 1; i >= 0; i--) {
      const f = fx[i], age = t - f.born;
      if (age > 2.2) { fx.splice(i, 1); continue; }
      const [sx, sy] = toS(f.x, f.y - age * 18);
      o.tag(sx, sy, f.text, '#9be37a');
    }
    const mine = homesWith.find(h => o.livesHere(h));
    if (mine && !o.isGuest && plotsOf(mine.owner.game_name).some(p => p && p.growth >= p.need)) {
      const [sx, sy] = toS(gx(mine) * T(), (mine.y - 0.1) * T() - Math.abs(Math.sin(t * 3)) * 5);
      o.tag(sx, sy, L(TX.ripeTag), '#ffd166');
    }
  }

  return { init, spotName, interact, draw, drawScreen, _debug: () => ({ gardens, me }) };
})();
