// VALP Town - New Year fireworks (새해 불꽃놀이), Dec 31 + Jan 1, by each viewer's OWN local clock.
//
//   Dec 31: a countdown pill at the top ("새해까지 3:12:45"), the last minute in big numbers in the middle.
//   Midnight (your own midnight): HAPPY NEW YEAR banner + a big fireworks show around you for ~40 s.
//   Tower plaza (below VALP Tower, right of the Christmas tree): a launcher. Press [E] to shoot a firework.
//   Everyone in town sees the fireworks you shoot, and you see theirs ("함께 쏘는 폭죽").
//   The plaza also has its own show at night on Dec 31 (from 20:00) and Jan 1.
//
//   Network: launches are queued and sent as ONE 'ny' broadcast at most every 3 s (up to 8 launches in it, as
//   seeds; every firework is drawn the same way from its seed). Shooting 10 fireworks = ~2 messages.
//   No server table, no SQL.
//
//   Test: town.html?nyclock=2026-12-31T23:59:40 (pretend it is that local time; the clock runs on from there),
//         add &hour=23.9 so the sky (js/town_sky.js) is dark too.
//
//   town.js calls: init(opts) once, spotName(s), interact(s), recv(payload), draw(list) (world, sorted list),
//   drawScreen(toS) (screen pixels, after the sky). opts = { T, ctx, spots, setSolid, tag, zoom, player, isGuest, send }.
window.VALPNewYear = (() => {
  const L = (v, vars) => VALPLang.pick(v, vars);
  const TX = {
    launcher:  { en: '🎆 Fireworks (together: {n})', ko: '🎆 폭죽 쏘기 (함께 {n}발)', vi: '🎆 Bắn pháo hoa (cùng nhau: {n})' },
    shoot:     { en: '🎆 Shoot a firework!', ko: '🎆 폭죽 쏘기!', vi: '🎆 Bắn pháo hoa!' },
    wait:      { en: 'Loading the next one…', ko: '다음 폭죽 장전 중…', vi: 'Đang nạp quả tiếp theo…' },
    over:      { en: 'The New Year fireworks are over. See you next year!', ko: '새해 불꽃놀이는 끝났어요. 내년에 또 만나요!', vi: 'Pháo hoa năm mới đã kết thúc. Hẹn năm sau!' },
    until:     { en: '🎆 New Year in {t}', ko: '🎆 새해까지 {t}', vi: '🎆 Năm mới sau {t}' },
    happy:     { en: 'HAPPY NEW YEAR {y}!', ko: '새해 복 많이 받으세요!', vi: 'CHÚC MỪNG NĂM MỚI {y}!' },
    happy2:    { en: 'Happy New Year, VALP! 🎉', ko: 'HAPPY NEW YEAR {y} 🎉', vi: 'Chúc mừng năm mới, VALP! 🎉' },
    jan1:      { en: '🎉 Happy {y}! Shoot fireworks at the tower plaza', ko: '🎉 {y}년! 타워 광장에서 폭죽 쏘기', vi: '🎉 Năm {y}! Bắn pháo hoa ở quảng trường tháp' },
    toast31:   { en: '🎆 Tonight at YOUR midnight: New Year countdown! Come to the VALP Tower plaza and shoot fireworks together.',
                 ko: '🎆 오늘 밤 내 시간 자정에 새해 카운트다운! VALP 타워 광장에 와서 다 같이 폭죽을 쏴요.',
                 vi: '🎆 Nửa đêm nay (giờ của bạn): đếm ngược năm mới! Đến quảng trường tháp VALP bắn pháo hoa cùng nhau.' },
    toast1:    { en: '🎉 Happy New Year! The fireworks launcher at the VALP Tower plaza is open all day.',
                 ko: '🎉 새해 복 많이 받으세요! VALP 타워 광장 폭죽은 오늘 하루 종일 쏠 수 있어요.',
                 vi: '🎉 Chúc mừng năm mới! Bệ phóng pháo hoa ở quảng trường tháp VALP mở cả ngày.' },
    jan1s:     { en: '🎉 Happy {y}! 🎆 at the tower', ko: '🎉 {y}년! 🎆 타워 광장', vi: '🎉 Năm {y}! 🎆 ở tháp' },
    mine:      { en: 'You: {n}', ko: '내 폭죽 {n}발', vi: 'Bạn: {n}' }
  };

  // ---------- clock (each viewer's own local time; ?nyclock= pretends another time for tests) ----------
  const q = new URLSearchParams(location.search);
  let offset = 0;
  if (q.has('nyclock')) { const f = new Date(q.get('nyclock')); if (!isNaN(f)) offset = f.getTime() - Date.now(); }
  const nowD = () => new Date(Date.now() + offset);
  // 'eve' = Dec 31, 'day' = Jan 1, null = not the event
  const phase = d => (d.getMonth() === 11 && d.getDate() === 31) ? 'eve' : (d.getMonth() === 0 && d.getDate() === 1) ? 'day' : null;

  const LAUNCH = { x: 49.5, y: 45 };              // tiles: launcher box on the plaza grass, right of the Christmas tree (45.5, 45)
  const SEND_GAP = 3000, MAX_PER_MSG = 8, COOLDOWN = 0.9, MAX_PARTS = 1100;
  const COLORS = [['#ff5a5a', '#ffd0d0'], ['#ffd34d', '#fff3b8'], ['#6fc8ff', '#d8f1ff'], ['#8dff8d', '#e0ffe0'],
                  ['#ff8fe0', '#ffe0f6'], ['#c49bff', '#efe3ff'], ['#ffffff', '#fff6d8'], ['#ff9a3c', '#ffe1c2']];
  const SHAPES = ['ball', 'ring', 'heart', 'star', 'willow', 'double', 'ball', 'crackle'];

  let o = null, spot = null, active = false, ok = false;
  const rockets = [], parts = [], sparks = [];
  let queue = [], lastSend = 0, sendTimer = 0, myCount = 0, together = 0, coolUntil = 0;
  let last = performance.now(), clock = 0, nextAuto = 0, celebrateAt = -1, lastPhase = null, lastSecond = -1;
  const T = () => o.T;
  const view = () => innerHeight / (o.zoom() || 1);              // how many world px are on screen top to bottom

  // seeded random (same seed -> same firework on every screen)
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  // ---------- sound: a soft whoosh + pop, made in code (no files), only after the player has touched the page ----------
  let ac = null, heard = false;
  addEventListener('pointerdown', () => { heard = true; }, { once: true, capture: true });
  addEventListener('keydown', () => { heard = true; }, { once: true, capture: true });
  function boom(near, big) {
    try {
      if (!heard || document.hidden || (window.VALPSound && VALPSound.level() === 0)) return;   // js/sound_master.js sets the volume
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const n = ac.createBufferSource(), len = Math.floor(ac.sampleRate * (big ? 0.9 : 0.5));
      const buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, big ? 2.2 : 3.2);
      n.buffer = buf;
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = big ? 900 : 1400;
      const g = ac.createGain(); g.gain.value = (big ? 0.22 : 0.12) * (near ? 1 : 0.35);
      n.connect(f); f.connect(g); g.connect(ac.destination); n.start();
    } catch (e) { /* sound is optional */ }
  }

  // ---------- fireworks ----------
  // a rocket: from (x, y) world px up to a burst height, then a shape of sparks. Everything comes from the seed.
  function launch(seed, from, opt) {
    const r = rng(seed), t = T();
    const sx = from.x + (r() - 0.5) * (opt && opt.spread || 0.6) * t;
    const top = (opt && opt.top != null ? opt.top : from.y - (0.3 + r() * 0.4) * view() * 0.5);   // burst inside the screen
    const dur = 0.9 + r() * 0.5;
    rockets.push({ x: sx, y: from.y, x0: sx, y0: from.y, x1: sx + (r() - 0.5) * 3 * t, y1: top, age: 0, dur, seed, mine: !!(opt && opt.mine), big: !!(opt && opt.big) });
    if (opt && opt.mine) boom(true, false);
  }
  function burst(rk) {
    const r = rng(rk.seed ^ 0x9e3779b9), t = T();
    const [c1, c2] = COLORS[Math.floor(r() * COLORS.length)];
    const shape = SHAPES[Math.floor(r() * SHAPES.length)];
    const room = Math.max(0, MAX_PARTS - parts.length);
    let n = Math.min(room, rk.big ? 110 : 70);
    const sp = (rk.big ? 5.2 : 4) * t * (0.85 + r() * 0.3);     // px/s
    const add = (vx, vy, col, life, kind) => parts.push({ x: rk.x, y: rk.y, vx, vy, col, age: 0, life, kind });
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      let vx, vy, col = i % 3 === 0 ? c2 : c1, life = 1.3 + r() * 0.6, kind = 0;
      if (shape === 'ring') { vx = Math.cos(a) * sp; vy = Math.sin(a) * sp * 0.75; }
      else if (shape === 'heart') {                          // heart curve, a bit smaller
        const hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
        vx = hx / 17 * sp; vy = hy / 17 * sp; col = i % 4 ? '#ff6fa8' : '#ffd0e4';
      } else if (shape === 'star') {
        const k = 0.55 + 0.45 * Math.abs(Math.cos(a * 2.5));   // 5 points
        vx = Math.cos(a) * sp * k; vy = Math.sin(a) * sp * k;
      } else if (shape === 'willow') { const k = 0.5 + r() * 0.5; vx = Math.cos(a) * sp * k * 0.8; vy = Math.sin(a) * sp * k * 0.8; col = '#ffd98a'; life = 2.3 + r() * 0.8; kind = 1; }
      else if (shape === 'double') { const k = i % 2 ? 1 : 0.55; vx = Math.cos(a) * sp * k; vy = Math.sin(a) * sp * k; col = i % 2 ? c1 : COLORS[(COLORS.findIndex(c => c[0] === c1) + 3) % COLORS.length][0]; }
      else if (shape === 'crackle') { const k = 0.3 + r() * 0.7; vx = Math.cos(a) * sp * k; vy = Math.sin(a) * sp * k; kind = 2; life = 1.1 + r() * 0.5; }
      else { const k = 0.65 + r() * 0.35; vx = Math.cos(a) * sp * k; vy = Math.sin(a) * sp * k; }
      add(vx, vy, col, life, kind);
    }
    sparks.push({ x: rk.x, y: rk.y, age: 0, col: c1, big: rk.big });
    const me = o.player && o.player();
    const near = me && Math.hypot(me.x - rk.x, me.y - rk.y) < 14 * t;
    if (rk.mine || near) boom(near, rk.big);
  }

  function step(dt) {
    const t = T(), g = 2.2 * t;                                   // gravity, px/s^2
    for (let i = rockets.length - 1; i >= 0; i--) {
      const rk = rockets[i]; rk.age += dt;
      const f = Math.min(1, rk.age / rk.dur), e = 1 - (1 - f) * (1 - f);
      rk.px = rk.x; rk.py = rk.y;
      rk.x = rk.x0 + (rk.x1 - rk.x0) * e; rk.y = rk.y0 + (rk.y1 - rk.y0) * e;
      if (f >= 1) { rockets.splice(i, 1); burst(rk); }
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const pt = parts[i]; pt.age += dt;
      if (pt.age > pt.life) { parts.splice(i, 1); continue; }
      const drag = pt.kind === 1 ? 2.2 : 1.6;
      pt.vx -= pt.vx * drag * dt; pt.vy -= pt.vy * drag * dt; pt.vy += g * (pt.kind === 1 ? 0.8 : 0.45) * dt;
      pt.x += pt.vx * dt; pt.y += pt.vy * dt;
    }
    for (let i = sparks.length - 1; i >= 0; i--) { sparks[i].age += dt; if (sparks[i].age > 0.35) sparks.splice(i, 1); }
  }

  // the plaza's own show + the midnight show around the viewer
  function auto(d) {
    const ph = phase(d), h = d.getHours();
    const celebrating = celebrateAt >= 0 && clock - celebrateAt < 40;
    if (celebrating) {                                            // midnight: lots, all around you
      if (clock >= nextAuto) {
        const me = o.player(), t = T(), s = (Math.random() * 1e9) | 0, r = rng(s);
        const vw = innerWidth / o.zoom(), vh = view();
        launch(s, { x: me.x + (r() - 0.5) * vw * 0.8, y: me.y + vh * 0.55 }, { top: me.y - vh * (0.05 + r() * 0.35), big: r() < 0.4, spread: 2 });
        nextAuto = clock + 0.18 + Math.random() * 0.35;
      }
      return;
    }
    const night = h >= 20 || h < 5;
    const gap = ph === 'day' ? (h < 2 ? 1.2 : night ? 3 : 7) : ph === 'eve' && h >= 20 ? 6 : 0;
    if (!gap || clock < nextAuto) return;
    const t = T(), s = (Math.random() * 1e9) | 0, r = rng(s);
    launch(s, { x: (40 + r() * 11) * t, y: 47.5 * t }, { big: r() < 0.25, spread: 1 });
    nextAuto = clock + gap * (0.7 + Math.random() * 0.6);
  }

  // ---------- network: queue my launches, send one small message at most every 3 s ----------
  function flush() {
    sendTimer = 0;
    if (!queue.length) return;
    const f = queue.splice(0, MAX_PER_MSG);
    lastSend = Date.now();
    try { o.send({ f }); } catch (e) { /* offline is fine */ }
    if (queue.length) sendTimer = setTimeout(flush, SEND_GAP);
  }
  function queueSend(seed) {
    queue.push(seed);
    if (queue.length > MAX_PER_MSG * 2) queue.splice(0, queue.length - MAX_PER_MSG * 2);
    if (sendTimer) return;
    const wait = Math.max(0, SEND_GAP - (Date.now() - lastSend));
    sendTimer = setTimeout(flush, wait);
  }
  const lastFrom = new Map();
  function recv(m) {
    if (!active || !m || !Array.isArray(m.f)) return;
    const k = String(m.n || '').toLowerCase();
    const at = performance.now();
    if (lastFrom.has(k) && at - lastFrom.get(k) < 1500) return;  // ignore floods
    lastFrom.set(k, at);
    const seeds = m.f.filter(s => Number.isInteger(s) && s >= 0 && s < 2 ** 31).slice(0, MAX_PER_MSG);
    const t = T();
    seeds.forEach((s, i) => setTimeout(() => launch(s, { x: LAUNCH.x * t, y: (LAUNCH.y - 0.3) * t }), i * 380));
    together += seeds.length;
  }

  // ---------- town.js hooks ----------
  function init(opts) {
    o = opts;
    const ph = phase(nowD());
    if (!ph) return false;
    active = true; lastPhase = ph;
    if (nowD().getHours() === 0 && nowD().getMinutes() < 1 && ph === 'day') celebrateAt = 0;   // opened right at midnight
    o.setSolid(Math.floor(LAUNCH.x), LAUNCH.y - 1, 1);
    spot = { id: 'newyear', newyear: true, px: LAUNCH.x * T(), py: (LAUNCH.y + 0.4) * T(), rad: 1.6 * T(), name: 'FIREWORKS' };
    o.spots.push(spot);
    toast(ph);
    ok = true;
    return true;
  }
  function toast(ph) {
    const key = 'valp_ny_toast_' + ph, y = String(nowD().getFullYear());
    try { if (localStorage.getItem(key) === y) return; localStorage.setItem(key, y); } catch (e) { /* ignore */ }
    const d = document.createElement('div');
    d.textContent = L(ph === 'eve' ? TX.toast31 : TX.toast1);
    d.className = 'townToast'; d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);max-width:min(92vw,520px);z-index:30;'
      + 'background:rgba(24,20,48,.95);color:#fff;border:2px solid #c49bff;border-radius:10px;padding:10px 14px;'
      + 'font:13px/1.45 Galmuri11,Trebuchet MS,sans-serif;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.4);cursor:pointer;transition:opacity .6s';
    d.onclick = () => d.remove();
    document.body.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; }, 9000);
    setTimeout(() => d.remove(), 9700);
  }
  const spotName = () => active ? (clock < coolUntil ? L(TX.wait) : L(TX.launcher, { n: myCount + together })) : L(TX.over);
  function interact() {
    if (!active) return;
    if (clock < coolUntil) return;
    coolUntil = clock + COOLDOWN;
    const s = (Math.random() * 2 ** 31) | 0, t = T();
    launch(s, { x: LAUNCH.x * t, y: (LAUNCH.y - 0.3) * t }, { mine: true });
    myCount++;
    queueSend(s);
  }

  // the launcher box (world, sorted with people)
  function draw(list) {
    if (!active) return;
    const t = T(), x = LAUNCH.x * t, y = LAUNCH.y * t, ctx = o.ctx;
    list.push({ y: y - 2, x, building: true, draw: () => {
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x - 13, y - 3, 26, 5);
      ctx.fillStyle = '#7a2a35'; ctx.fillRect(x - 12, y - 16, 24, 14);     // crate
      ctx.fillStyle = '#a63a48'; ctx.fillRect(x - 12, y - 16, 24, 3);
      ctx.fillStyle = '#ffd166'; ctx.fillRect(x - 12, y - 10, 24, 2);
      const cols = ['#6fc8ff', '#ff8fe0', '#8dff8d'];
      for (let i = 0; i < 3; i++) {                                         // three tubes
        const tx = x - 9 + i * 7, h = 8 + (i === 1 ? 3 : 0);
        ctx.fillStyle = cols[i]; ctx.fillRect(tx, y - 16 - h, 5, h);
        ctx.fillStyle = '#fff'; ctx.fillRect(tx + 1, y - 16 - h, 1, h);
        ctx.fillStyle = '#2b2b3a'; ctx.fillRect(tx, y - 17 - h, 5, 1);
      }
    } });
  }

  function fmt(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, ss = s % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(ss).padStart(2, '0');
  }
  function bigText(ctx, text, x, y, size, col, alpha) {
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.font = `bold ${size}px Galmuri11, Trebuchet MS, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = Math.max(3, size / 9); ctx.strokeStyle = 'rgba(20,16,40,.9)'; ctx.strokeText(text, x, y);
    ctx.fillStyle = col; ctx.fillText(text, x, y);
    ctx.restore();
  }

  // screen space, after the sky darkening, so the sparks glow over the night
  function drawScreen(toS) {
    if (!ok) return;
    const nowp = performance.now(), dt = Math.min(0.05, (nowp - last) / 1000); last = nowp; clock += dt;
    const d = nowD(), ph = phase(d);
    if (lastPhase === 'eve' && ph === 'day') { celebrateAt = clock; nextAuto = clock; }   // it just turned midnight here
    if (ph !== lastPhase) { lastPhase = ph; if (ph) toast(ph); }
    active = !!ph;
    if (active) auto(d);
    step(dt);
    const ctx = o.ctx, z = o.zoom(), W = innerWidth, H = innerHeight;

    // fireworks
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const rk of rockets) {
      const [a, b] = toS(rk.x, rk.y), [c, e] = toS(rk.px != null ? rk.px : rk.x, rk.py != null ? rk.py : rk.y + 4);
      ctx.strokeStyle = 'rgba(255,220,160,.8)'; ctx.lineWidth = Math.max(1.5, z);
      ctx.beginPath(); ctx.moveTo(c, e + 6 * z); ctx.lineTo(a, b); ctx.stroke();
      ctx.fillStyle = '#fff4d0'; ctx.fillRect(a - z, b - z, 2 * z, 2 * z);
    }
    for (const s of sparks) {
      const [a, b] = toS(s.x, s.y), r = (s.big ? 46 : 32) * z * (0.4 + s.age * 2), al = 1 - s.age / 0.35;
      const gr = ctx.createRadialGradient(a, b, 0, a, b, r);
      gr.addColorStop(0, `rgba(255,255,240,${0.55 * al})`); gr.addColorStop(1, 'rgba(255,255,240,0)');
      ctx.fillStyle = gr; ctx.fillRect(a - r, b - r, r * 2, r * 2);
    }
    const ps = Math.max(2, 2.4 * z);
    for (const pt of parts) {
      const [a, b] = toS(pt.x, pt.y);
      if (a < -20 || b < -20 || a > W + 20 || b > H + 20) continue;
      const f = pt.age / pt.life;
      if (pt.kind === 2 && f > 0.5 && ((pt.age * 30 + pt.x) | 0) % 2) continue;   // crackle twinkles
      ctx.globalAlpha = Math.max(0, 1 - f * f);
      ctx.fillStyle = f > 0.75 && pt.kind !== 1 ? '#ffb070' : pt.col;
      ctx.fillRect(a - ps / 2, b - ps / 2, ps, ps);
      if (f < 0.5) {                                             // a soft halo + a short tail while it is fresh
        const al = ctx.globalAlpha;
        ctx.globalAlpha = al * 0.22; ctx.fillRect(a - ps * 1.5, b - ps * 1.5, ps * 3, ps * 3);
        ctx.globalAlpha = al * 0.45; ctx.fillRect(a - pt.vx * 0.05 * z - ps / 2, b - pt.vy * 0.05 * z - ps / 2, ps, ps);
        ctx.globalAlpha = al * 0.25; ctx.fillRect(a - pt.vx * 0.1 * z - ps / 2, b - pt.vy * 0.1 * z - ps / 2, ps, ps);
      }
    }
    ctx.restore();

    if (!active) return;
    // countdown / greeting (screen)
    if (ph === 'eve') {
      const next = new Date(d.getFullYear() + 1, 0, 1), left = next - d;
      if (left <= 60000) {                                       // last minute: big numbers in the middle
        const s = Math.ceil(left / 1000), frac = (left / 1000) % 1;
        if (s !== lastSecond) { lastSecond = s; if (s <= 10 && s > 0) boom(true, false); }
        const size = s <= 10 ? Math.min(W, H) * (0.22 + 0.06 * frac) : Math.min(W, H) * 0.1;
        bigText(ctx, String(s), W / 2, H * 0.42, Math.round(size), s <= 10 ? '#ffd166' : '#ffffff', s <= 10 ? 0.6 + 0.4 * frac : 0.85);
        bigText(ctx, L(TX.until, { t: '' }).trim(), W / 2, H * 0.42 - size * 0.7, 16, '#e7dcff', 0.9);
      } else pill(ctx, L(TX.until, { t: fmt(left) }), W);
    } else {
      const y = d.getFullYear(), age = celebrateAt >= 0 ? clock - celebrateAt : 99;
      if (age < 14) {
        const a = Math.min(1, age * 2, (14 - age) / 2), pop = 1 + Math.max(0, 0.25 - age) * 2;
        bigText(ctx, String(y), W / 2, H * 0.36, Math.round(Math.min(W, H) * 0.2 * pop), '#ffd166', a);
        bigText(ctx, L(TX.happy, { y }), W / 2, H * 0.36 + Math.min(W, H) * 0.15, Math.round(Math.min(26, W / 16)), '#ffffff', a);
        bigText(ctx, L(TX.happy2, { y }), W / 2, H * 0.36 + Math.min(W, H) * 0.15 + 30, Math.round(Math.min(18, W / 22)), '#ffd0e4', a);
      } else pill(ctx, W < 720 ? L(TX.jan1s, { y }) : L(TX.jan1, { y }) + (myCount ? '  ·  ' + L(TX.mine, { n: myCount }) : ''), W);
    }
  }
  let hudEl = null;
  const pillY = () => {                                          // just under the top buttons (they are HTML over the canvas)
    hudEl = hudEl || document.getElementById('hud');
    const b = hudEl ? hudEl.getBoundingClientRect().bottom : 50;
    return Math.round(Math.max(10, Math.min(140, b + 8)));
  };
  function pill(ctx, text, W) {
    ctx.save();
    ctx.font = 'bold 13px Galmuri11, Trebuchet MS, sans-serif';
    const w = ctx.measureText(text).width + 22, y = pillY();
    const x = W < 720 ? 10 : Math.round(W / 2 - w / 2);         // phones: left, clear of the minimap
    ctx.fillStyle = 'rgba(28,20,56,.88)'; ctx.strokeStyle = '#c49bff'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, 24, 12) : ctx.rect(x, y, w, 24); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, x + w / 2, y + 13);
    ctx.restore();
  }

  return { init, spotName, interact, recv, draw, drawScreen, _test: { launch: () => interact(), state: () => ({ rockets: rockets.length, parts: parts.length, myCount, together, queue: queue.length }) } };
})();
