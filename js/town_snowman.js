// VALP Town - Snowmen together (눈사람 함께 만들기), December to February (UTC months).
//
//   Snow lies on the west meadow (the grass below the Scrap Factory / Lumber Yard, left of the squad flags).
//   Walk onto the snow and press [E]: you start a snowball. Walk around on the snow and it grows.
//   Friends rolling near you (on the snow, within 4 tiles) make every ball grow faster: x1.6 with one friend,
//   x2.2 with two, x2.8 with three or more.
//   Bring the ball to one of the 6 snowman spots at the top of the meadow and press [E]:
//   1st ball = base (needs 75%), 2nd = body (50%), 3rd = head (30%). Anyone can add the next ball to any spot.
//   A finished snowman gets a face, scarf and hat, and the names of everyone who rolled or stacked a ball for it.
//   Finished snowmen stay until 00:00 UTC (9 AM in Korea), then the meadow is fresh again.
//
//   Network (all on the town 'live' channel, event 'sm', town.js adds n = my name; only people in town are heard):
//     {a:'b', z}            my ball size 0-100: on start, every +20, on drop/place (z 0). ~5 per ball, max 1 per 1.2 s.
//     {a:'p', s, k, h}      I put ball k (0 base, 1 body, 2 head) on spot s; h = friends who helped roll it.
//     {a:'q'}               I just arrived: what is built today? (sent once, only if someone else is in town)
//     {a:'st', d, v}        answer: today's spots [[parts, [names]], ...]. One person answers (random wait, others hush).
//   Optional server memory: supabase/snowman.sql (get_snowmen, finish_snowman) so finished snowmen are still there
//   for someone who comes when the town is empty. Without it, they live in town + this device until 00:00 UTC.
//
//   Test: town.html?snowman=1 (on in any month). VALPSnowman._test: grow(x), state(), finish(site), reset().
//
//   town.js calls: init(opts) once, spotName(s), interact(s), recv(payload), update(p), draw(list) (world, sorted
//   list), drawScreen(toS), minimap(ctx, mx, my, s).
//   opts = { rpc, esc, T, isGuest, me, ctx, spots, openPanel, tag, zoom, player, others, send }.
window.VALPSnowman = (() => {
  const L = (v, vars) => VALPLang.pick(v, vars);
  const TX = {
    roll:     { en: '⛄ Roll a snowball', ko: '⛄ 눈덩이 굴리기', vi: '⛄ Lăn quả cầu tuyết' },
    rolling:  { en: '⛄ Snowball {p}% (drop)', ko: '⛄ 눈덩이 {p}% (내려놓기)', vi: '⛄ Cầu tuyết {p}% (bỏ xuống)' },
    siteN:    { en: '⛄ Snowman spot ({k}/3)', ko: '⛄ 눈사람 자리 ({k}/3)', vi: '⛄ Chỗ người tuyết ({k}/3)' },
    putBase:  { en: '⛄ Put it here as the base', ko: '⛄ 여기에 아랫몸 놓기', vi: '⛄ Đặt làm phần đế' },
    putBody:  { en: '⛄ Stack it as the body', ko: '⛄ 윗몸 쌓기', vi: '⛄ Chồng làm phần thân' },
    putHead:  { en: '⛄ Put it on as the head', ko: '⛄ 머리 올리기', vi: '⛄ Đặt làm cái đầu' },
    small:    { en: '⛄ Too small: {p}% / {need}%', ko: '⛄ 아직 작아요: {p}% / {need}%', vi: '⛄ Còn nhỏ: {p}% / {need}%' },
    doneBy:   { en: '⛄ {names}', ko: '⛄ {names}', vi: '⛄ {names}' },
    guestsN:  { en: '+{n} guests', ko: '손님 {n}명', vi: '+{n} khách' },
    made:     { en: '⛄ Snowman done! Thanks, {names}', ko: '⛄ 눈사람 완성! 고마워요, {names}', vi: '⛄ Xong người tuyết! Cảm ơn {names}' },
    placed:   { en: '+ {part}!', ko: '+ {part}!', vi: '+ {part}!' },
    pBase:    { en: 'base', ko: '아랫몸', vi: 'đế' },
    pBody:    { en: 'body', ko: '윗몸', vi: 'thân' },
    pHead:    { en: 'head', ko: '머리', vi: 'đầu' },
    together: { en: '🤝 x{f} faster together', ko: '🤝 같이 굴려서 x{f} 빨라요', vi: '🤝 Cùng lăn nhanh x{f}' },
    melted:   { en: 'Your snowball fell apart off the snow', ko: '눈밭을 벗어나서 눈덩이가 부서졌어요', vi: 'Quả cầu tuyết vỡ khi ra khỏi tuyết' },
    full:     { en: 'Every snowman spot is done today! New snow at {time}.', ko: '오늘 눈사람 자리가 모두 찼어요! {time}에 새 눈이 와요.', vi: 'Hôm nay mọi chỗ đều xong! Tuyết mới lúc {time}.' },
    title:    { en: '⛄ Build snowmen together', ko: '⛄ 다 같이 눈사람 만들기', vi: '⛄ Cùng làm người tuyết' },
    how1:     { en: 'Stand on the snow and press [E] (or the hand button) to start a snowball.', ko: '눈 위에서 [E] (폰은 손 버튼)를 누르면 눈덩이를 만들기 시작해요.', vi: 'Đứng trên tuyết và nhấn [E] (hoặc nút bàn tay) để bắt đầu một quả cầu tuyết.' },
    how2:     { en: 'Walk around on the snow: the ball grows. Friends rolling next to you make it grow much faster!', ko: '눈 위를 걸어 다니면 눈덩이가 커져요. 옆에서 친구가 같이 굴리면 훨씬 빨리 커져요!', vi: 'Đi quanh trên tuyết: quả cầu to dần. Bạn bè lăn cạnh bạn giúp nó to nhanh hơn nhiều!' },
    how3:     { en: 'Bring it to a snowman spot (top of the meadow): base 75%, body 50%, head 30%. Anyone can add the next ball.', ko: '눈사람 자리(눈밭 위쪽)로 가져가세요: 아랫몸 75%, 윗몸 50%, 머리 30%. 누구나 다음 눈덩이를 올릴 수 있어요.', vi: 'Mang tới chỗ người tuyết (phía trên bãi tuyết): đế 75%, thân 50%, đầu 30%. Ai cũng thêm được quả tiếp theo.' },
    how4:     { en: 'Finished snowmen keep the builders\' names until {time} (00:00 UTC).', ko: '완성된 눈사람은 만든 사람 이름과 함께 {time}(00:00 UTC)까지 남아요.', vi: 'Người tuyết xong giữ tên người làm tới {time} (00:00 UTC).' },
    today:    { en: 'Today\'s snowmen', ko: '오늘의 눈사람', vi: 'Người tuyết hôm nay' },
    none:     { en: 'None yet. Roll the first ball!', ko: '아직 없어요. 첫 눈덩이를 굴려 보세요!', vi: 'Chưa có. Hãy lăn quả đầu tiên!' },
    inProg:   { en: 'being built ({k}/3)', ko: '만드는 중 ({k}/3)', vi: 'đang làm ({k}/3)' },
    spotN:    { en: 'Spot {n}', ko: '{n}번 자리', vi: 'Chỗ {n}' },
    toast:    { en: '⛄ Snow fell on the west meadow! Roll snowballs and build snowmen together (faster with friends).',
                ko: '⛄ 서쪽 풀밭에 눈이 쌓였어요! 눈덩이를 굴려서 다 같이 눈사람을 만들어요 (친구랑 하면 더 빨라요).',
                vi: '⛄ Tuyết đã rơi ở bãi cỏ phía tây! Lăn cầu tuyết và cùng làm người tuyết (cùng bạn bè nhanh hơn).' }
  };

  // ---------- places (tiles) ----------
  const SNOW = { x0: 3.25, y0: 44.75, x1: 19.4, y1: 50.15 };     // white ground drawn here (grass block, left of the squad flags)
  const FIELD = { x0: 3.4, y0: 44.9, x1: 19.3, y1: 50.1 };       // balls grow while you walk inside this
  const SITES = [5, 7.6, 10.2, 12.8, 15.4, 18].map(x => ({ x, y: 45.75 }));   // snowman feet
  const NEED = [0.75, 0.5, 0.3], PART_R = [12, 9, 6.5];            // size a ball needs / drawn radius (px) per part
  const START = 0.12, RATE = 0.0105, HELP_R = 4, MELT = 5;          // ball start size, growth per tile walked, helper range, melt distance (tiles)
  const SEND_GAP = 1200, ROLL_DY = 56;

  let o = null, ok = false, on = false, serverOk = false;
  let day = '', sites = [], rollSpot = null, siteSpots = [];
  let ball = null;                       // { size, x, y, ux, uy, sentZ }
  const theirBalls = new Map();          // lower-case name -> { z, at }
  const fx = [];                         // floating texts { x, y, text, color, born, life }
  const sparkles = [];
  let clock = 0, last = performance.now(), boost = 1, helpers = [];
  let snowCv = null, snowBase = null, fadeAt = 0;
  let asked = false, askAt = -1, replyTimer = 0, sendTimer = 0, lastSend = 0, pendingZ = null;
  const T = () => o.T;
  const q = new URLSearchParams(location.search);

  const utcDay = () => new Date().toISOString().slice(0, 10);
  const inSeason = () => q.get('snowman') === '1' || [11, 0, 1].includes(new Date().getUTCMonth());
  const resetTime = () => { const d = new Date(); d.setUTCHours(24, 0, 0, 0); return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); };
  const inField = (x, y) => { const t = T(); return x > FIELD.x0 * t && x < FIELD.x1 * t && y > FIELD.y0 * t && y < FIELD.y1 * t; };
  const fieldDist = (x, y) => { const t = T(); const dx = Math.max(FIELD.x0 * t - x, 0, x - FIELD.x1 * t), dy = Math.max(FIELD.y0 * t - y, 0, y - FIELD.y1 * t); return Math.hypot(dx, dy) / t; };
  const ballR = size => 3 + 11 * size;
  const cleanName = n => String(n || '').replace(/[\u0000-\u001f<>]/g, '').slice(0, 24);
  const blank = () => SITES.map(() => ({ parts: 0, names: [], g: 0, done: false, seed: 0 }));
  const seedOf = (s) => (day.split('-').join('') * 7 + s * 131) >>> 0;
  const partName = k => L([TX.pBase, TX.pBody, TX.pHead][k]);
  const namesText = st => {
    const n = st.names.slice(0, 5).join(', ') + (st.names.length > 5 ? ' …' : '');
    return st.g ? (n ? n + ' ' : '') + L(TX.guestsN, { n: st.g }) : n;
  };

  // ---------- keep today's state on this device ----------
  const KEY = 'valp_snowmen';
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ day, v: sites.map(s => [s.parts, s.names, s.g]) })); } catch (e) { /* ignore */ }
  }
  function load() {
    day = utcDay(); sites = blank();
    try {
      const j = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (j && j.day === day && Array.isArray(j.v)) mergeList(j.v, false);
    } catch (e) { /* ignore */ }
  }
  // v = [[parts, [names], guests?], ...] from storage or another player
  function mergeList(v, party) {           // party: a ball was just put on live -> sparkles + chime when it completes
    let changed = false;
    v.slice(0, SITES.length).forEach((row, i) => {
      if (!Array.isArray(row)) return;
      const parts = Math.max(0, Math.min(3, row[0] | 0)), st = sites[i];
      const names = Array.isArray(row[1]) ? row[1].slice(0, 8).map(cleanName).filter(Boolean) : [];
      if (parts > st.parts) { st.parts = parts; changed = true; }
      for (const n of names) if (!st.names.some(x => x.toLowerCase() === n.toLowerCase()) && st.names.length < 8) { st.names.push(n); changed = true; }
      if (Number.isInteger(row[2]) && row[2] > st.g) st.g = Math.min(20, row[2]);
      if (st.parts === 3 && !st.done) { st.done = true; if (party) celebrate(i, false); }
    });
    if (changed) save();
    return changed;
  }

  // ---------- sound: a soft "pomf" and a little chime, made in code; respects js/sound_master.js ----------
  let ac = null, heard = false;
  addEventListener('pointerdown', () => { heard = true; }, { once: true, capture: true });
  addEventListener('keydown', () => { heard = true; }, { once: true, capture: true });
  function sound(kind) {
    try {
      if (!heard || document.hidden || (window.VALPSound && VALPSound.level() === 0)) return;
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const now = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
      if (kind === 'pomf') {
        const len = Math.floor(ac.sampleRate * 0.18), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
        const n = ac.createBufferSource(); n.buffer = buf;
        const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700;
        g.gain.value = 0.25; n.connect(f); f.connect(g); n.start();
      } else {
        [784, 988, 1175, 1568].forEach((hz, i) => {
          const os = ac.createOscillator(), gg = ac.createGain();
          os.type = 'triangle'; os.frequency.value = hz; os.connect(gg); gg.connect(ac.destination);
          gg.gain.setValueAtTime(0.0001, now + i * 0.11); gg.gain.exponentialRampToValueAtTime(0.12, now + i * 0.11 + 0.02);
          gg.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.5);
          os.start(now + i * 0.11); os.stop(now + i * 0.11 + 0.55);
        });
      }
    } catch (e) { /* sound is optional */ }
  }

  // ---------- network ----------
  function send(m) { try { o.send(m); } catch (e) { /* offline is fine */ } }
  function sendZ(z) {                    // my ball size, at most one message per SEND_GAP (the last value always goes out)
    pendingZ = z;
    if (sendTimer) return;
    const go = () => { sendTimer = 0; if (pendingZ == null) return; lastSend = Date.now(); send({ a: 'b', z: pendingZ }); pendingZ = null; };
    const wait = Math.max(0, SEND_GAP - (Date.now() - lastSend));
    if (!wait) go(); else sendTimer = setTimeout(go, wait);
  }
  const lastFrom = new Map();
  function recv(m) {
    if (!ok || !on || !m || typeof m.a !== 'string') return;
    const who = cleanName(m.n), k = who.toLowerCase();
    if (!who) return;
    const at = performance.now(), lim = m.a === 'b' ? 400 : 250;
    if (lastFrom.has(k + m.a) && at - lastFrom.get(k + m.a) < lim) return;   // ignore floods
    lastFrom.set(k + m.a, at);
    if (m.a === 'b') {
      const z = Math.max(0, Math.min(100, m.z | 0));
      if (z) theirBalls.set(k, { z, at: clock }); else theirBalls.delete(k);
    } else if (m.a === 'p') {
      const s = m.s, part = m.k;
      if (!Number.isInteger(s) || s < 0 || s >= SITES.length || !Number.isInteger(part) || part < 0 || part > 2) return;
      const h = Array.isArray(m.h) ? m.h.slice(0, 4).map(cleanName).filter(Boolean) : [];
      theirBalls.delete(k);
      const st = sites[s];
      const was = st.parts;
      mergeList(SITES.map((_, i) => i === s ? [Math.max(st.parts, part + 1), [who, ...h], st.g] : null), true);
      if (st.parts > was && st.parts < 3) { const t = T(); addFx(SITES[s].x * t, SITES[s].y * t - 30, L(TX.placed, { part: partName(part) }), '#dff3ff'); sound('pomf'); }
      if (st.parts === 3 && was < 3) saveDone(s);
    } else if (m.a === 'q') {
      if (!sites.some(s => s.parts)) return;
      clearTimeout(replyTimer);
      replyTimer = setTimeout(() => { replyTimer = 0; send({ a: 'st', d: day, v: sites.map(s => [s.parts, s.names, s.g]) }); }, 300 + Math.random() * 1500);
    } else if (m.a === 'st') {
      if (m.d !== day || !Array.isArray(m.v)) return;
      mergeList(m.v, false);
      // someone answered already: I keep quiet unless I know of more than they said
      if (replyTimer) {
        const more = sites.some((s, i) => { const r = m.v[i]; return !Array.isArray(r) || s.parts > (r[0] | 0) || s.names.length > (Array.isArray(r[1]) ? r[1].length : 0); });
        if (!more) { clearTimeout(replyTimer); replyTimer = 0; }
      }
    }
  }

  // ---------- server memory (optional) ----------
  async function loadServer() {
    try {
      const rows = await o.rpc('get_snowmen');
      serverOk = true;
      if (Array.isArray(rows)) mergeList(SITES.map((_, i) => { const r = rows.find(x => x && x.s === i); return r ? [3, r.names || [], r.g | 0] : null; }), false);
    } catch (e) { serverOk = false; console.warn('snowman: server memory off (supabase/snowman.sql not run yet)'); }
  }
  async function saveDone(s) {
    const st = sites[s];
    if (o.isGuest || !serverOk || !st.names.some(n => n.toLowerCase() === o.me().toLowerCase())) return;
    try { await o.rpc('finish_snowman', { p_site: s, p_names: st.names }); } catch (e) { console.warn('snowman save', e); }
  }

  // ---------- town.js hooks ----------
  async function init(opts) {
    o = opts;
    if (!inSeason()) return false;
    on = true;
    load();
    const t = T();
    rollSpot = { id: 'snowman_roll', snowman: true, roll: true, px: -1e5, py: -1e5, rad: 2 * t, name: 'SNOWBALL' };   // sits under my feet so its [E] hint is below me, not on my name
    o.spots.push(rollSpot);
    siteSpots = SITES.map((s, i) => ({ id: 'snowman_' + i, snowman: true, site: i, px: s.x * t, py: (s.y + 0.35) * t, rad: 1.2 * t, name: 'SNOWMAN' }));
    o.spots.push(...siteSpots);
    makeSnow();
    loadServer();
    toast();
    ok = true;
    return true;
  }
  function toast() {
    const key = 'valp_snowman_toast', mk = day.slice(0, 7);
    try { if (localStorage.getItem(key) === mk) return; localStorage.setItem(key, mk); } catch (e) { return; }
    const d = document.createElement('div');
    d.textContent = L(TX.toast);
    d.className = 'townToast'; d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);max-width:min(92vw,520px);z-index:8;'
      + 'background:rgba(20,40,64,.95);color:#fff;border:2px solid #bfe6ff;border-radius:10px;padding:10px 14px;'
      + 'font:13px/1.45 Galmuri11,Trebuchet MS,sans-serif;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.4);cursor:pointer;transition:opacity .6s';
    d.onclick = () => d.remove();
    setTimeout(() => {
      document.body.appendChild(d);
      setTimeout(() => { d.style.opacity = '0'; }, 9000);
      setTimeout(() => d.remove(), 9700);
    }, 4000);                              // after the first notes of the town
  }

  function spotName(s) {
    if (s.roll) return ball ? L(TX.rolling, { p: Math.round(ball.size * 100) }) : L(TX.roll);
    const st = sites[s.site];
    if (st.done) return L(TX.doneBy, { names: namesText(st) || '?' });
    if (ball) {
      const need = NEED[st.parts];
      if (ball.size + 1e-6 < need) return L(TX.small, { p: Math.round(ball.size * 100), need: Math.round(need * 100) });
      return L([TX.putBase, TX.putBody, TX.putHead][st.parts]);
    }
    return L(TX.siteN, { k: st.parts });
  }

  function interact(s) {
    if (!on) return;
    const me = o.player();
    if (s.roll) {
      if (ball) { dropBall(); return; }
      ball = { size: START, x: me.x, y: me.y, ux: 0, uy: 1, sentZ: Math.round(START * 100) };
      sound('pomf');
      sendZ(ball.sentZ);
      return;
    }
    const st = sites[s.site];
    if (!ball || st.done) return openInfo();
    const need = NEED[st.parts];
    if (ball.size + 1e-6 < need) { addFx(me.x, me.y - 50, L(TX.small, { p: Math.round(ball.size * 100), need: Math.round(need * 100) }), '#ffd0d0'); return; }
    const k = st.parts, h = helpers.slice(0, 4);
    if (!ball.helped) ball.helped = new Set();
    h.forEach(n => ball.helped.add(n));
    const helped = [...ball.helped].slice(0, 4);
    const was = st.parts;
    mergeList(SITES.map((_, i) => i === s.site ? [k + 1, [o.me(), ...helped], st.g] : null), false);
    send({ a: 'p', s: s.site, k, h: helped });
    ball = null; pendingZ = null; clearTimeout(sendTimer); sendTimer = 0;
    const t = T();
    if (st.parts === 3 && was < 3) { celebrate(s.site, true); saveDone(s.site); countMine(); }
    else { addFx(SITES[s.site].x * t, SITES[s.site].y * t - 30, L(TX.placed, { part: partName(k) }), '#dff3ff'); sound('pomf'); }
  }
  function dropBall() {
    if (!ball) return;
    ball = null; pendingZ = null; clearTimeout(sendTimer); sendTimer = 0;
    send({ a: 'b', z: 0 });
  }
  function countMine() {
    try { const n = (+localStorage.getItem('valp_snowman_count') || 0) + 1; localStorage.setItem('valp_snowman_count', String(n)); } catch (e) { /* ignore */ }
  }
  function celebrate(s, mine) {
    const t = T(), st = sites[s];
    st.done = true;
    addFx(SITES[s].x * t, SITES[s].y * t - 70, L(TX.made, { names: namesText(st) }), '#ffe7a0', 5);
    for (let i = 0; i < 26; i++) sparkles.push({ x: SITES[s].x * t, y: SITES[s].y * t - 24, vx: (Math.random() - 0.5) * 120, vy: -40 - Math.random() * 110, age: 0, life: 0.9 + Math.random() * 0.7 });
    const me = o.player();
    if (mine || Math.hypot(me.x - SITES[s].x * t, me.y - SITES[s].y * t) < 12 * t) sound('chime');
  }
  function addFx(x, y, text, color, life) { fx.push({ x, y, text, color, born: clock, life: life || 2.4 }); if (fx.length > 12) fx.shift(); }

  function openInfo() {
    const esc = o.esc, time = resetTime();
    const list = sites.map((st, i) => st.parts ? `<li>${esc(L(TX.spotN, { n: i + 1 }))}: ${st.done ? '⛄ ' + esc(namesText(st)) : esc(L(TX.inProg, { k: st.parts })) + (st.names.length ? ' · ' + esc(st.names.join(', ')) : '')}</li>` : '').join('');
    const full = sites.every(s => s.done);
    o.openPanel(L(TX.title),
      `<ol style="padding-left:18px;line-height:1.55"><li>${esc(L(TX.how1))}</li><li>${esc(L(TX.how2))}</li><li>${esc(L(TX.how3))}</li><li>${esc(L(TX.how4, { time }))}</li></ol>`
      + (full ? `<p class="hint">${esc(L(TX.full, { time }))}</p>` : '')
      + `<h3>${esc(L(TX.today))}</h3>` + (list ? `<ul style="line-height:1.55">${list}</ul>` : `<p class="hint">${esc(L(TX.none))}</p>`));
  }

  // every frame from town.js (not while a panel is open): grow my ball, move the roll spot, count helpers
  function update(p) {
    if (!ok || !on) return;
    const t = T();
    if (utcDay() !== day) {               // 00:00 UTC: fresh snow
      day = utcDay(); sites = blank(); save(); theirBalls.clear();
    }
    // who is rolling with me: others on the snow within HELP_R tiles
    helpers = [];
    const me = o.me().toLowerCase();
    if (inField(p.x, p.y)) for (const [k, x] of o.others()) {
      if (k === me || !x.known) continue;
      if (inField(x.x, x.y) && Math.hypot(x.x - p.x, x.y - p.y) < HELP_R * t) helpers.push(x.name);
    }
    boost = 1 + 0.6 * Math.min(3, helpers.length);
    // the roll spot follows me on the snow, unless a snowman spot is in reach (then that one gets the [E])
    const nearSite = siteSpots.some(s => Math.hypot(s.px - p.x, s.py - p.y) < s.rad);
    if (inField(p.x, p.y) && !nearSite) { rollSpot.px = p.x; rollSpot.py = p.y + ROLL_DY; } else { rollSpot.px = rollSpot.py = -1e5; }
    if (ball) {
      const dx = p.x - ball.x, dy = p.y - ball.y, d = Math.hypot(dx, dy);
      if (d > 0.5) {
        ball.ux = dx / d; ball.uy = dy / d;
        if (inField(p.x, p.y) && ball.size < 1) {
          ball.size = Math.min(1, ball.size + (d / t) * RATE * boost);
          if (helpers.length) { ball.helped = ball.helped || new Set(); helpers.forEach(n => ball.helped.size < 6 && ball.helped.add(n)); }
          trail(p.x + ball.ux * (10 + ballR(ball.size)), p.y + ball.uy * (6 + ballR(ball.size) * 0.5), ballR(ball.size));
        }
      }
      ball.x = p.x; ball.y = p.y;
      const z = Math.round(ball.size * 100);
      if (z >= ball.sentZ + 20 || (z === 100 && ball.sentZ < 100)) { ball.sentZ = z; sendZ(z); }
      if (fieldDist(p.x, p.y) > MELT) { dropBall(); addFx(p.x, p.y - 50, L(TX.melted), '#cfe8ff'); }
    }
    // ask once what is built today, a moment after someone else is in town
    if (!asked && o.others().size > 0) {
      if (askAt < 0) askAt = clock + 2.5;
      else if (clock >= askAt) { asked = true; send({ a: 'q' }); }
    }
  }

  // ---------- snow ground: drawn once on a small canvas; balls leave tracks that slowly snow over ----------
  function rngOf(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  function makeSnow() {
    const t = T(), w = Math.ceil((SNOW.x1 - SNOW.x0) * t), h = Math.ceil((SNOW.y1 - SNOW.y0) * t);
    snowBase = document.createElement('canvas'); snowBase.width = w; snowBase.height = h;
    const g = snowBase.getContext('2d'), r = rngOf(4242);
    // soft edge: a rounded block plus bumps around the border
    g.fillStyle = '#e9f1f8';
    const pad = 7;
    g.beginPath(); g.roundRect ? g.roundRect(pad, pad, w - pad * 2, h - pad * 2, 14) : g.rect(pad, pad, w - pad * 2, h - pad * 2); g.fill();
    for (let x = pad + 6; x < w - pad; x += 9 + r() * 8) { g.beginPath(); g.arc(x, pad + 2 + r() * 3, 5 + r() * 5, 0, 7); g.fill(); g.beginPath(); g.arc(x, h - pad - 2 - r() * 3, 5 + r() * 5, 0, 7); g.fill(); }
    for (let y = pad + 6; y < h - pad; y += 9 + r() * 8) { g.beginPath(); g.arc(pad + 2 + r() * 3, y, 5 + r() * 5, 0, 7); g.fill(); g.beginPath(); g.arc(w - pad - 2 - r() * 3, y, 5 + r() * 5, 0, 7); g.fill(); }
    // light shading + sparkles
    g.globalCompositeOperation = 'source-atop';
    for (let i = 0; i < 140; i++) { g.fillStyle = r() < 0.5 ? '#dce8f3' : '#f7fbff'; g.fillRect(r() * w | 0, r() * h | 0, 2 + (r() * 3 | 0), 1 + (r() * 2 | 0)); }
    for (let i = 0; i < 40; i++) { g.fillStyle = '#ffffff'; g.fillRect(r() * w | 0, r() * h | 0, 1, 1); }
    g.globalCompositeOperation = 'source-over';
    g.strokeStyle = 'rgba(150,180,205,.55)'; g.lineWidth = 1;
    snowCv = document.createElement('canvas'); snowCv.width = w; snowCv.height = h;
    snowCv.getContext('2d').drawImage(snowBase, 0, 0);
  }
  function trail(x, y, r) {
    if (!snowCv) return;
    const t = T(), g = snowCv.getContext('2d');
    g.save(); g.globalCompositeOperation = 'source-atop';
    g.fillStyle = 'rgba(170,196,218,.35)';
    g.beginPath(); g.ellipse(x - SNOW.x0 * t, y - SNOW.y0 * t, r * 0.8, r * 0.45, 0, 0, 7); g.fill();
    g.restore();
  }
  function snowOver() {                   // tracks fade: a little fresh snow every 1.5 s
    if (clock < fadeAt || !snowCv) return;
    fadeAt = clock + 1.5;
    const g = snowCv.getContext('2d');
    g.save(); g.globalAlpha = 0.07; g.drawImage(snowBase, 0, 0); g.restore();
  }

  // ---------- drawing (world) ----------
  function circle(ctx, x, y, r, fill, shade) {
    ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    if (shade) { ctx.fillStyle = shade; ctx.beginPath(); ctx.arc(x + r * 0.18, y + r * 0.22, r * 0.82, 0.1, Math.PI - 0.2); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(Math.round(x - r * 0.45), Math.round(y - r * 0.55), Math.max(2, r * 0.25), Math.max(1, r * 0.18));
  }
  function snowball(ctx, x, y, r) {          // (x, y) = where it touches the ground
    ctx.fillStyle = 'rgba(60,90,120,.22)'; ctx.beginPath(); ctx.ellipse(x, y, r * 1.05, r * 0.35, 0, 0, 7); ctx.fill();
    circle(ctx, x, y - r * 0.9, r, '#f4f8fc', '#d6e3ef');
  }
  const SCARF = ['#e0483e', '#3d7be0', '#2fa36b', '#e08a2f', '#b05ad6', '#e05a9a'];
  function drawSnowman(ctx, s, st) {
    const t = T(), x = SITES[s].x * t, y = SITES[s].y * t, rr = rngOf(seedOf(s));
    // the spot marker: a little ring of packed snow
    ctx.fillStyle = 'rgba(120,150,180,.28)'; ctx.beginPath(); ctx.ellipse(x, y, 15, 5, 0, 0, 7); ctx.fill();
    if (!st.parts) {
      ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(x, y - 1, 13, 4.5, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      return;
    }
    const r0 = PART_R[0], r1 = PART_R[1], r2 = PART_R[2];
    const c0 = y - r0 * 0.9, c1 = c0 - r0 * 0.78 - r1 * 0.62, c2 = c1 - r1 * 0.72 - r2 * 0.7;
    ctx.fillStyle = 'rgba(60,90,120,.25)'; ctx.beginPath(); ctx.ellipse(x, y, r0 * 1.1, r0 * 0.38, 0, 0, 7); ctx.fill();
    circle(ctx, x, c0, r0, '#f4f8fc', '#d6e3ef');
    if (st.parts >= 2) {
      if (st.done) {                         // stick arms
        ctx.strokeStyle = '#6b4a2f'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x - r1 * 0.8, c1); ctx.lineTo(x - r1 * 1.9, c1 - 6 - rr() * 4); ctx.moveTo(x - r1 * 1.5, c1 - 3); ctx.lineTo(x - r1 * 1.7, c1 - 9); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + r1 * 0.8, c1); ctx.lineTo(x + r1 * 1.9, c1 - 3 - rr() * 6); ctx.stroke();
      }
      circle(ctx, x, c1, r1, '#f6f9fd', '#d9e5f0');
      if (st.done) { ctx.fillStyle = '#2b2b33'; for (let i = 0; i < 3; i++) ctx.fillRect(Math.round(x - 1), Math.round(c1 - r1 * 0.45 + i * r1 * 0.42), 2, 2); }
    }
    if (st.parts >= 3) {
      circle(ctx, x, c2, r2, '#f8fbfe', '#dde8f2');
      // face
      ctx.fillStyle = '#23232b'; ctx.fillRect(Math.round(x - 3), Math.round(c2 - 2), 2, 2); ctx.fillRect(Math.round(x + 1), Math.round(c2 - 2), 2, 2);
      ctx.fillStyle = '#f08a24'; ctx.beginPath(); ctx.moveTo(x, c2); ctx.lineTo(x + 6, c2 + 1); ctx.lineTo(x, c2 + 2); ctx.fill();
      ctx.fillStyle = '#23232b'; for (let i = -2; i <= 2; i++) ctx.fillRect(Math.round(x + i * 1.6 - 0.5), Math.round(c2 + 3 + Math.abs(i) * -0.6), 1, 1);
      // scarf
      const sc = SCARF[Math.floor(rr() * SCARF.length)];
      ctx.fillStyle = sc; ctx.fillRect(Math.round(x - r2 - 1), Math.round(c2 + r2 * 0.7), Math.round(r2 * 2 + 2), 3);
      ctx.fillRect(Math.round(x + r2 * 0.3), Math.round(c2 + r2 * 0.7), 3, 8);
      // hat: top hat, bucket or beanie
      const hat = Math.floor(rr() * 3);
      if (hat === 0) { ctx.fillStyle = '#26262e'; ctx.fillRect(Math.round(x - r2 - 1), Math.round(c2 - r2 - 1), Math.round(r2 * 2 + 2), 2); ctx.fillRect(Math.round(x - r2 * 0.65), Math.round(c2 - r2 - 8), Math.round(r2 * 1.3), 7); ctx.fillStyle = sc; ctx.fillRect(Math.round(x - r2 * 0.65), Math.round(c2 - r2 - 3), Math.round(r2 * 1.3), 2); }
      else if (hat === 1) { ctx.fillStyle = '#8a8f98'; ctx.beginPath(); ctx.moveTo(x - r2 * 0.9, c2 - r2 + 1); ctx.lineTo(x + r2 * 0.9, c2 - r2 + 1); ctx.lineTo(x + r2 * 0.65, c2 - r2 - 6); ctx.lineTo(x - r2 * 0.65, c2 - r2 - 6); ctx.fill(); }
      else { ctx.fillStyle = sc; ctx.beginPath(); ctx.arc(x, c2 - r2 * 0.45, r2 * 0.95, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, c2 - r2 * 1.45, 2.2, 0, 7); ctx.fill(); }
    }
  }
  function draw(list) {
    if (!ok || !on) return;
    const t = T(), ctx = o.ctx;
    snowOver();
    list.push({ y: -1e9, x: 0, building: true, draw: () => { if (snowCv) ctx.drawImage(snowCv, Math.round(SNOW.x0 * t), Math.round(SNOW.y0 * t)); } });
    sites.forEach((st, i) => list.push({ y: SITES[i].y * t, x: SITES[i].x * t, building: true, draw: () => drawSnowman(ctx, i, st) }));
    const me = o.player();
    if (ball) {
      const r = ballR(ball.size), bx = me.x + ball.ux * (8 + r), by = me.y + ball.uy * (4 + r * 0.5) + 2;
      list.push({ y: by, x: bx, building: true, draw: () => snowball(ctx, bx, by, r) });
    }
    for (const [k, b] of theirBalls) {
      const x = o.others().get(k);
      if (!x || !x.known || clock - b.at > 120) { theirBalls.delete(k); continue; }
      const r = ballR(b.z / 100), sp = Math.hypot(x.vx || 0, x.vy || 0);
      const ux = sp > 1 ? x.vx / sp : (x.bux || 0), uy = sp > 1 ? x.vy / sp : (x.buy != null ? x.buy : 1);
      x.bux = ux; x.buy = uy;
      const bx = x.x + ux * (8 + r), by = x.y + uy * (4 + r * 0.5) + 2;
      list.push({ y: by, x: bx, building: true, draw: () => snowball(ctx, bx, by, r) });
    }
  }

  // ---------- screen: name signs, my ball %, together hint, floating texts ----------
  function drawScreen(toS) {
    if (!ok || !on) return;
    const nowp = performance.now(), dt = Math.min(0.05, (nowp - last) / 1000); last = nowp; clock += dt;
    const ctx = o.ctx, t = T(), z = o.zoom(), me = o.player();
    // finished snowmen: builders' names when you are close
    sites.forEach((st, i) => {
      if (!st.done) return;
      const d = Math.hypot(me.x - SITES[i].x * t, me.y - SITES[i].y * t);
      if (d > 3.2 * t || d < siteSpots[i].rad) return;   // close up, the [E] hint / hand button already shows the names
      const [sx, sy] = toS(SITES[i].x * t, SITES[i].y * t - 60);
      ctx.save(); ctx.globalAlpha = Math.min(1, (3.2 * t - d) / t); o.tag(sx, sy, '⛄ ' + namesText(st), '#bfe6ff'); ctx.restore();
    });
    if (ball) {
      const [sx, sy] = toS(me.x, me.y - 54);   // above my name tag
      const together = helpers.length && inField(me.x, me.y);
      o.tag(sx, sy, '⛄ ' + Math.round(ball.size * 100) + '%' + (together ? '  ' + L(TX.together, { f: boost.toFixed(1) }) : ''), together ? '#b4ef8e' : ball.size >= 0.75 ? '#ffe7a0' : '#dff3ff');
    }
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i]; s.age += dt;
      if (s.age > s.life) { sparkles.splice(i, 1); continue; }
      s.vy += 160 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      const [sx, sy] = toS(s.x, s.y);
      ctx.globalAlpha = 1 - s.age / s.life; ctx.fillStyle = i % 3 ? '#ffffff' : '#ffe7a0';
      ctx.fillRect(sx - z, sy - z, 2 * z, 2 * z);
    }
    ctx.globalAlpha = 1;
    for (let i = fx.length - 1; i >= 0; i--) {
      const f = fx[i], age = clock - f.born;
      if (age > f.life) { fx.splice(i, 1); continue; }
      const [sx, sy] = toS(f.x, f.y);
      ctx.globalAlpha = Math.min(1, (f.life - age) / 0.5);
      o.tag(sx, sy - Math.min(age, 1.5) * 14, f.text, f.color);
      ctx.globalAlpha = 1;
    }
  }

  function minimap(ctx, mx, my, s) {
    if (!ok || !on) return;
    const t = T();
    ctx.fillStyle = 'rgba(240,248,255,.9)';
    ctx.fillRect(mx + SNOW.x0 * t * s, my + SNOW.y0 * t * s, (SNOW.x1 - SNOW.x0) * t * s, (SNOW.y1 - SNOW.y0) * t * s);
  }

  return {
    init, spotName, interact, recv, update, draw, drawScreen, minimap,
    _test: {
      grow: x => { if (ball) ball.size = Math.min(1, x); },
      state: () => ({ day, sites: JSON.parse(JSON.stringify(sites)), ball: ball && { size: ball.size, helped: [...(ball.helped || [])] }, boost, helpers: helpers.slice(), theirBalls: [...theirBalls], serverOk, asked }),
      finish: s => { mergeList(SITES.map((_, i) => i === s ? [3, [o.me()], 0] : null), false); celebrate(s, true); },
      reset: () => { sites = blank(); save(); }
    }
  };
})();
