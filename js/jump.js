// VALP Town - Fruckee Jump (2026-12-20)
// An endless solo jumping game: bounce from lily pad to lily pad and climb as high as you can.
// Best score is kept on this device only (localStorage 'valp_best_jump'); no server, guests can play.
//
//   Pads:  normal (green), drifting (moves sideways), old (brown: one bounce, then it sinks), lotus (super jump)
//   Extras: flies (+50), bees (stomp from above for +100, touching them from the side or below knocks you down)
//   Controls: ← → / A D on a PC, hold the left or right side of the screen on a phone.
(() => {
  'use strict';
  const W = 360, H = 640;
  const GRAV = 1500, JUMP = -760, SPRING = -1220, MAXVX = 300, ACC = 2200;
  const BEST_KEY = 'valp_best_jump', CHAR_KEY = 'valp_jump_char', MUTE_KEY = 'valp_jump_mute';
  const $ = id => document.getElementById(id);

  // Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
  VALPLang.add({ vi: {
      'jp.title': '🐸 Fruckee Nhảy', 'jp.intro': 'Nhảy từ lá sen này sang lá sen khác và leo cao nhất có thể. Đừng rơi xuống nước!',
      'jp.pick': 'Ai sẽ nhảy?', 'jp.lg1': '🟢 Lá sen: nảy bình thường', 'jp.lg2': '↔️ Lá trôi: di chuyển sang hai bên',
      'jp.lg3': '🟤 Lá cũ: nảy một lần rồi chìm', 'jp.lg4': '🌸 Hoa sen: siêu nhảy!',
      'jp.lg5': '🪰 Ruồi: +50 · 🐝 Ong: dẫm từ trên xuống (+100), không thì bạn bị hất rơi',
      'jp.controls': 'Máy tính: <b>← →</b> hoặc <b>A D</b> (P = tạm dừng). Điện thoại: giữ bên <b>trái</b> hoặc <b>phải</b> màn hình.',
      'jp.start': '▶ Nhảy thôi!', 'jp.back': 'Về làng', 'jp.feedback': '💬 Góp ý', 'jp.paused': '⏸ Tạm dừng', 'jp.resume': '▶ Chơi tiếp',
      'jp.quit': 'Menu', 'jp.again': '↻ Chơi lại', 'jp.best': '🏆 Kỷ lục: {n}', 'jp.noBest': 'Chưa có kỷ lục. Hãy là người đầu tiên!',
      'jp.splash': 'Tõm!', 'jp.newBest': '🎉 Kỷ lục mới!', 'jp.score': '{n} điểm', 'jp.height': 'Độ cao {h} m · ruồi {f} · ong {b}',
      'jp.bestMark': 'KỶ LỤC', 'jp.lg6': '🫧 Bong bóng: chặn một con ong · 🪽 Chuồn chuồn: chở bạn bay lên thật nhanh',
      'jp.combo': 'combo x{n}', 'jp.mile': '{n} m!', 'jp.toBest': 'Còn {n} m nữa là bằng kỷ lục. Tiếc quá!', 'jp.keys': '← → để di chuyển',
      'jp.zi1': '☁️ Lên trời rồi!', 'jp.zi2': '🌅 Hoàng hôn!', 'jp.zi3': '🌙 Trời đêm!', 'jp.zi4': '🚀 Vũ trụ!', 'jp.shieldPop': 'Bong bóng đã cứu bạn!', 'jp.left': '◀ giữ', 'jp.right': 'giữ ▶', 'jp.z0': 'Ao', 'jp.z1': 'Bầu trời', 'jp.z2': 'Hoàng hôn', 'jp.z3': 'Ban đêm', 'jp.z4': 'Vũ trụ'
    } });
  VALPLang.add({
    en: {
      'jp.title': '🐸 Fruckee Jump', 'jp.intro': 'Bounce from lily pad to lily pad and climb as high as you can. Don\'t fall into the water!',
      'jp.pick': 'Who jumps?', 'jp.lg1': '🟢 Lily pad: a normal bounce', 'jp.lg2': '↔️ Drifting pad: it moves sideways',
      'jp.lg3': '🟤 Old pad: one bounce, then it sinks', 'jp.lg4': '🌸 Lotus: a super jump!',
      'jp.lg5': '🪰 Fly: +50 · 🐝 Bee: stomp it from above (+100), or it knocks you down',
      'jp.controls': 'PC: <b>← →</b> or <b>A D</b> (P = pause). Phone: hold the <b>left</b> or <b>right</b> side of the screen.',
      'jp.start': '▶ Jump!', 'jp.back': 'Back to town', 'jp.feedback': '💬 Feedback', 'jp.paused': '⏸ Paused', 'jp.resume': '▶ Keep going',
      'jp.quit': 'Menu', 'jp.again': '↻ Again', 'jp.best': '🏆 Best: {n}', 'jp.noBest': 'No best score yet. Be the first!',
      'jp.splash': 'Splash!', 'jp.newBest': '🎉 New best!', 'jp.score': '{n} points', 'jp.height': 'Height {h} m · flies {f} · bees {b}',
      'jp.bestMark': 'BEST', 'jp.lg6': '🫧 Bubble: blocks one bee · 🪽 Dragonfly: carries you up fast',
      'jp.combo': 'combo x{n}', 'jp.mile': '{n} m!', 'jp.toBest': '{n} m short of your best. So close!', 'jp.keys': '← → to move',
      'jp.zi1': '☁️ Up in the sky!', 'jp.zi2': '🌅 Sunset!', 'jp.zi3': '🌙 Night sky!', 'jp.zi4': '🚀 Space!', 'jp.shieldPop': 'Bubble saved you!', 'jp.left': '◀ hold', 'jp.right': 'hold ▶', 'jp.z0': 'Pond', 'jp.z1': 'Sky', 'jp.z2': 'Sunset', 'jp.z3': 'Night', 'jp.z4': 'Space'
    },
    ko: {
      'jp.title': '🐸 프럭키 점프', 'jp.intro': '연잎을 밟고 통통 튀어서 최대한 높이 올라가세요. 물에 빠지면 끝!',
      'jp.pick': '누가 뛸까요?', 'jp.lg1': '🟢 연잎: 보통 점프', 'jp.lg2': '↔️ 떠다니는 연잎: 옆으로 움직여요',
      'jp.lg3': '🟤 낡은 연잎: 한 번 밟으면 가라앉아요', 'jp.lg4': '🌸 연꽃: 슈퍼 점프!',
      'jp.lg5': '🪰 파리: +50 · 🐝 벌: 위에서 밟으면 +100, 옆이나 아래에서 부딪히면 떨어져요',
      'jp.controls': 'PC: <b>← →</b> 또는 <b>A D</b> (P = 일시정지). 휴대폰: 화면 <b>왼쪽</b>이나 <b>오른쪽</b>을 누르고 있기.',
      'jp.start': '▶ 점프!', 'jp.back': '마을로', 'jp.feedback': '💬 의견', 'jp.paused': '⏸ 일시정지', 'jp.resume': '▶ 계속하기',
      'jp.quit': '메뉴', 'jp.again': '↻ 다시', 'jp.best': '🏆 최고: {n}', 'jp.noBest': '아직 최고 기록이 없어요. 첫 기록을 세워 보세요!',
      'jp.splash': '풍덩!', 'jp.newBest': '🎉 최고 기록!', 'jp.score': '{n}점', 'jp.height': '높이 {h}m · 파리 {f} · 벌 {b}',
      'jp.bestMark': '최고', 'jp.lg6': '🫧 비눗방울: 벌을 한 번 막아줘요 · 🪽 잠자리: 위로 휙 태워줘요',
      'jp.combo': '콤보 x{n}', 'jp.mile': '{n}m!', 'jp.toBest': '최고 기록까지 {n}m 남았어요. 아깝다!', 'jp.keys': '← → 키로 움직여요',
      'jp.zi1': '☁️ 하늘 도착!', 'jp.zi2': '🌅 노을 도착!', 'jp.zi3': '🌙 밤하늘 도착!', 'jp.zi4': '🚀 우주 도착!', 'jp.shieldPop': '비눗방울이 지켜줬어요!', 'jp.left': '◀ 누르기', 'jp.right': '누르기 ▶', 'jp.z0': '연못', 'jp.z1': '하늘', 'jp.z2': '노을', 'jp.z3': '밤하늘', 'jp.z4': '우주'
    }
  });
  const t = (k, v) => VALPLang.t(k, v);

  // ---------- characters (all 96x128 walk sheets: rows down, left, right, up) ----------
  const CHARS = [
    ['fruckee', 'Fruckee', '프럭키'], ['blue_rabbit', 'Blue Rabbit', '파란토끼'], ['hohoia', 'Hohoia', '호호이아'],
    ['gaebulbul', 'Gaebulbul', '개불불'], ['dont_sleeping', 'dont sleeping', 'dont sleeping'], ['tamgu', 'Tamgu', '탐구'],
    ['jummy1', 'Jummy 1', '젤리1'], ['jummy2', 'Jummy 2', '젤리2'], ['little_ghost', 'Little Ghost', '꼬마유령'],
    ['nuugets', 'Nuugets', '너겟'], ['dunkin', 'Dunkin', '던킨'], ['caster', 'Caster', '캐스터']
  ];
  let charId = 'fruckee';
  try { const c = localStorage.getItem(CHAR_KEY); if (CHARS.some(x => x[0] === c)) charId = c; } catch (e) { /* ignore */ }
  const sheets = {};
  CHARS.forEach(([id]) => { const im = new Image(); im.src = `images/character/${id}_walk.png`; sheets[id] = im; });

  function buildChars() {
    const box = $('chars'); box.innerHTML = '';
    CHARS.forEach(([id, en, ko]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = id === charId ? 'on' : '';
      const c = document.createElement('canvas'); c.width = 32; c.height = 32;
      const draw = () => { const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, 32, 32); g.drawImage(sheets[id], 0, 0, 32, 32, 0, 0, 32, 32); };
      if (sheets[id].complete) draw(); else sheets[id].onload = draw;
      sheets[id].onerror = () => b.remove();
      const s = document.createElement('span'); s.textContent = VALPLang.get() === 'ko' ? ko : en;
      b.append(c, s);
      b.onclick = () => { charId = id; try { localStorage.setItem(CHAR_KEY, id); } catch (e) { /* ignore */ } buildChars(); sfx('pick'); };
      box.appendChild(b);
    });
  }

  // ---------- sound (tiny Web Audio blips, no files) ----------
  let actx = null, muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (e) { /* ignore */ }
  function tone(f0, f1, dur, type = 'square', vol = 0.06, delay = 0) {
    if (muted) return;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const now = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(f0, now); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), now + dur);
      g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      o.connect(g).connect(actx.destination); o.start(now); o.stop(now + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  function sfx(k) {
    if (k === 'jump') tone(260, 520, 0.12, 'square', 0.045);
    else if (k === 'spring') { tone(300, 900, 0.25, 'square', 0.05); tone(600, 1400, 0.2, 'triangle', 0.04, 0.08); }
    else if (k === 'sink') tone(220, 90, 0.25, 'triangle', 0.06);
    else if (k === 'fly') { tone(880, 1320, 0.07, 'square', 0.04); tone(1320, 1760, 0.08, 'square', 0.04, 0.07); }
    else if (k === 'stomp') { tone(180, 60, 0.15, 'sawtooth', 0.06); tone(500, 1000, 0.12, 'square', 0.04, 0.05); }
    else if (k === 'hurt') tone(500, 80, 0.4, 'sawtooth', 0.06);
    else if (k === 'splash') { tone(400, 60, 0.5, 'triangle', 0.08); tone(1200, 200, 0.3, 'sine', 0.03, 0.05); }
    else if (k === 'best') [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.14, 'square', 0.045, i * 0.1));
    else if (k === 'mile') [659, 880, 1175].forEach((f, i) => tone(f, f * 1.01, 0.1, 'square', 0.04, i * 0.07));
    else if (k === 'power') { tone(500, 1500, 0.18, 'triangle', 0.06); tone(750, 2000, 0.15, 'sine', 0.04, 0.06); }
    else if (k === 'pop') { tone(900, 200, 0.12, 'sine', 0.08); tone(300, 120, 0.2, 'triangle', 0.05, 0.03); }
    else if (k === 'ride') tone(200, 700, 0.5, 'sawtooth', 0.025);
    else if (k === 'pick') tone(660, 660, 0.05, 'square', 0.03);
  }
  const muteBtn = $('muteBtn');
  const showMute = () => { muteBtn.textContent = muted ? '🔇' : '🔊'; };
  muteBtn.onclick = () => { muted = !muted; try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (e) { /* ignore */ } showMute(); muteBtn.blur(); };
  showMute();

  // ---------- canvas ----------
  const cv = $('game'), ctx = cv.getContext('2d');
  let res = 2;
  function fit() {
    const f = VALPTouch.place(cv, W, H, { pad: false });
    const r = Math.max(1, Math.min(3, Math.round(f * (window.devicePixelRatio || 1))));
    if (r !== res || cv.width !== W * r) { res = r; cv.width = W * r; cv.height = H * r; }
  }
  addEventListener('resize', fit); fit();

  const fx = VALPFx.create();
  VALPTouch.exitButton({ ask: () => state === 'play', gear: false });

  // ---------- best score ----------
  let best = 0;
  try { best = +localStorage.getItem(BEST_KEY) || 0; } catch (e) { /* ignore */ }
  let bestHeight = 0;
  try { bestHeight = +localStorage.getItem(BEST_KEY + '_h') || 0; } catch (e) { /* ignore */ }
  const showBest = () => { $('bestLine').textContent = best > 0 ? t('jp.best', { n: best }) : t('jp.noBest'); };

  // ---------- game state ----------
  let state = 'menu';            // menu | play | paused | over
  let bestHeightRun = 0;
  let items, shield, ride, combo, comboT, nextMile, zoneShown, banner, trailT;
  let frog, pads, flies, bees, cam, startY, topGen, score, bonus, nFly, nBee, hurt, newBestShown, time, hintT;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const heightOf = y => Math.max(0, Math.round((startY - y) / 10));   // 10 px = 1 m
  const diff = () => clamp((startY - topGen) / 12000, 0, 1);         // 0 at the start, 1 at 1200 m

  function reset() {
    startY = 560;
    frog = { x: W / 2, y: startY, vx: 0, vy: JUMP, face: 0, squash: 0, dead: false };
    pads = []; flies = []; bees = []; items = [];
    shield = false; ride = 0; combo = 0; comboT = 0; nextMile = 100; zoneShown = 0; banner = null; trailT = 0;
    cam = 0; topGen = startY; score = 0; bonus = 0; nFly = 0; nBee = 0; hurt = false; newBestShown = false; time = 0; hintT = 4;
    pads.push({ x: W / 2, y: startY, w: 120, type: 'start', vx: 0, sink: 0 });
    fx.clear();
    gen();
  }

  // Make pads up to one screen above the camera. Each solid pad is always reachable from the one below it.
  function gen() {
    while (topGen > cam - H) {
      const d = diff();
      const gap = rnd(55 + 20 * d, 85 + 75 * d);                     // a normal jump reaches ~190 px, so 160 is the most
      const y = topGen - gap;
      const w = Math.round(rnd(62, 70) - 16 * d);
      const r = Math.random();
      let type = 'pad';
      if (r < 0.06) type = 'lotus';
      else if (r < 0.06 + 0.08 + 0.32 * d && startY - y > 600) type = 'drift';
      const p = { x: rnd(w / 2 + 4, W - w / 2 - 4), y, w, type, vx: type === 'drift' ? (Math.random() < 0.5 ? -1 : 1) * rnd(35, 50 + 80 * d) : 0, sink: 0, bob: Math.random() * 6 };
      pads.push(p);
      // an extra old pad in between (only a decoy: the way up never depends on it)
      if (startY - y > 300 && Math.random() < 0.12 + 0.25 * d) {
        const ow = 62;
        pads.push({ x: rnd(ow / 2 + 4, W - ow / 2 - 4), y: y + gap * rnd(0.35, 0.65), w: ow, type: 'old', vx: 0, sink: 0, bob: Math.random() * 6 });
      }
      if (type !== 'lotus' && Math.random() < 0.13) flies.push({ x: clamp(p.x + rnd(-40, 40), 16, W - 16), y: y - rnd(40, 70), ph: Math.random() * 6, got: false });
      if (startY - y > 2500 && Math.random() < 0.05 + 0.1 * d) {
        bees.push({ x: rnd(30, W - 30), y: y + gap * 0.5, vx: (Math.random() < 0.5 ? -1 : 1) * rnd(50, 90 + 50 * d), ph: Math.random() * 6, dead: false, vy: 0 });
      }
      if (type !== 'lotus' && startY - y > 1500 && Math.random() < 0.03 + 0.02 * d) {
        items.push({ x: clamp(p.x + rnd(-30, 30), 20, W - 20), y: y - 55, kind: Math.random() < 0.55 ? 'bubble' : 'wing', ph: Math.random() * 6 });
      }
      topGen = y;
    }
    const cut = cam + H + 80;
    pads = pads.filter(p => p.y < cut && p.sink < 1.5);
    flies = flies.filter(f => f.y < cut && !f.got);
    items = items.filter(it => it.y < cut && !it.got);
    bees = bees.filter(b => b.y < cut + 200);
  }

  // ---------- input ----------
  const keys = {}, touches = new Map();
  addEventListener('keydown', e => {
    if (['ArrowLeft', 'ArrowRight', 'a', 'A', 'd', 'D'].includes(e.key)) { keys[e.key.toLowerCase()] = 1; e.preventDefault(); }
    if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && (state === 'play' || state === 'paused')) togglePause();
    if ((e.key === 'Enter' || e.key === ' ') && (state === 'menu' || state === 'over')) { e.preventDefault(); start(); }
  });
  addEventListener('keyup', e => { delete keys[e.key.toLowerCase()]; });
  addEventListener('blur', () => { for (const k in keys) delete keys[k]; touches.clear(); if (state === 'play') togglePause(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });
  // the whole screen is the controller (also the dark bars above and below the game), except buttons and windows
  const sideOf = e => e.clientX < innerWidth / 2 ? -1 : 1;
  addEventListener('pointerdown', e => {
    if (state !== 'play' || (e.target.closest && e.target.closest('button, a, .overlay'))) return;
    touches.set(e.pointerId, sideOf(e)); e.preventDefault();
  });
  addEventListener('pointermove', e => { if (touches.has(e.pointerId)) touches.set(e.pointerId, sideOf(e)); });
  const up = e => touches.delete(e.pointerId);
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  function steer() {
    let s = 0;
    if (keys.arrowleft || keys.a) s -= 1;
    if (keys.arrowright || keys.d) s += 1;
    if (!s && touches.size) { const last = [...touches.values()].pop(); s = last; }
    return s;
  }

  // ---------- one physics step ----------
  function step(dt) {
    time += dt;
    if (hintT > 0) hintT -= dt;
    // pads move
    for (const p of pads) {
      if (p.type === 'drift') { p.x += p.vx * dt; if (p.x < p.w / 2 + 2 || p.x > W - p.w / 2 - 2) { p.vx *= -1; p.x = clamp(p.x, p.w / 2 + 2, W - p.w / 2 - 2); } }
      if (p.sink > 0) p.sink += dt;
    }
    for (const b of bees) {
      if (b.dead) { b.vy += GRAV * dt; b.y += b.vy * dt; continue; }
      b.x += b.vx * dt; b.ph += dt * 6;
      if (b.x < 18 || b.x > W - 18) { b.vx *= -1; b.x = clamp(b.x, 18, W - 18); }
    }
    for (const f of flies) f.ph += dt * 5;
    for (const it of items) it.ph += dt * 3;
    if (comboT > 0) { comboT -= dt; if (comboT <= 0) combo = 0; }
    if (banner) { banner.t -= dt; if (banner.t <= 0) banner = null; }

    // frog
    const s = frog.dead ? 0 : steer();
    if (s) { frog.vx += s * ACC * dt; frog.face = s; }
    else frog.vx *= Math.pow(0.004, dt);
    frog.vx = clamp(frog.vx, -MAXVX, MAXVX);
    const prevY = frog.y;
    if (ride > 0 && !frog.dead) {
      ride -= dt; frog.vy = ride > 0.25 ? -950 : Math.max(frog.vy, JUMP);
      trailT -= dt;
      if (trailT <= 0) { trailT = 0.04; fx.sparks(frog.x, frog.y - 8, { n: 2, colors: ['#9be7ff', '#fff'], speed: 60, gravity: 200, life: 0.4 }); }
    } else frog.vy += GRAV * dt;
    frog.x += frog.vx * dt; frog.y += frog.vy * dt;
    if (frog.x < -16) frog.x += W + 32; else if (frog.x > W + 16) frog.x -= W + 32;   // wrap around the sides
    if (frog.squash > 0) frog.squash = Math.max(0, frog.squash - dt * 5);

    if (!frog.dead && frog.vy > 0 && ride <= 0) {
      for (const p of pads) {
        if (p.sink > 0.25) continue;
        if (prevY <= p.y && frog.y >= p.y && Math.abs(frog.x - p.x) < p.w / 2 + 10) { land(p); break; }
      }
    }
    if (!frog.dead) {
      for (const f of flies) {
        if (!f.got && Math.abs(frog.x - f.x) < 22 && Math.abs(frog.y - 18 - f.y) < 26) {
          f.got = true; nFly++;
          combo = comboT > 0 ? combo + 1 : 1; comboT = 3;
          const pts = Math.min(150, 50 + 25 * (combo - 1)); bonus += pts; sfx('fly');
          fx.text(f.x, f.y - 8, combo > 1 ? `+${pts} ${t('jp.combo', { n: combo })}` : `+${pts}`, { color: combo > 1 ? '#ff9cc4' : '#ffd166', size: combo > 1 ? 16 : 14 });
          fx.sparks(f.x, f.y, { n: 6 + combo * 2, colors: ['#ffd166', '#fff'], speed: 120 });
        }
      }
      for (const it of items) {
        if (it.got || Math.abs(frog.x - it.x) > 26 || Math.abs(frog.y - 18 - it.y) > 30) continue;
        it.got = true; sfx('power'); VALPTouch.buzz(30); fx.ring(it.x, it.y, { color: it.kind === 'bubble' ? '#9be7ff' : '#7ee0a0', r: 36 });
        if (it.kind === 'bubble') shield = true;
        else { ride = 2.2; sfx('ride'); fx.zoom(0.05, 0.3, frog.x, frog.y); }
      }
      for (const b of bees) {
        if (b.dead) continue;
        const dx = frog.x - b.x, dy = (frog.y - 16) - b.y;
        if (Math.abs(dx) < 24 && Math.abs(dy) < 26) {
          if (ride > 0 || shield) {
            b.dead = true; b.vy = -260; nBee++; bonus += 100;
            if (ride <= 0) { shield = false; frog.vy = JUMP; sfx('pop'); fx.ring(frog.x, frog.y - 18, { color: '#9be7ff', r: 44 }); fx.text(frog.x, frog.y - 60, t('jp.shieldPop'), { color: '#9be7ff', size: 14, life: 1.2 }); }
            else sfx('stomp');
            fx.burst(b.x, b.y - 6, 'small', '#ffd166'); fx.text(b.x, b.y - 18, '+100', { color: '#ffd166', size: 16 }); fx.shake(4, 0.15); VALPTouch.buzz(30);
          } else if (frog.vy > 0 && prevY <= b.y - 4) {
            b.dead = true; b.vy = -200; nBee++; bonus += 100; frog.vy = JUMP * 1.05; frog.squash = 1;
            sfx('stomp'); fx.burst(b.x, b.y - 6, 'small', '#ffd166'); fx.text(b.x, b.y - 18, '+100', { color: '#ffd166', size: 16 }); fx.shake(4, 0.15);
            VALPTouch.buzz(25);
          } else {
            frog.dead = true; hurt = true; frog.vy = Math.max(frog.vy, 120); frog.vx = dx > 0 ? 160 : -160;
            sfx('hurt'); fx.burst(frog.x, frog.y - 16, 'heavy', '#ff7b54'); fx.flash('#ff5d73', 0.2, 0.4); fx.shake(8, 0.3); VALPTouch.buzz(80);
          }
        }
      }
    }

    // camera follows only upward
    const want = frog.y - H * 0.45;
    if (want < cam) cam = want;
    gen();

    bestHeightRun = Math.max(bestHeightRun, heightOf(frog.y));
    score = bestHeightRun + bonus;
    if (bestHeightRun >= nextMile) {
      banner = { text: t('jp.mile', { n: nextMile }), t: 1.3, col: '#ffffff' }; nextMile += 100;
      sfx('mile'); fx.sparks(frog.x, frog.y - 20, { n: 12, colors: ['#ffd166', '#fff', '#7ee0a0'], up: true, speed: 220 });
    }
    let zi = 0; while (zi < ZONES.length - 1 && bestHeightRun >= ZONES[zi + 1][0]) zi++;
    if (zi > zoneShown) { zoneShown = zi; banner = { text: t('jp.zi' + zi), t: 2, col: '#ffd166', big: true }; sfx('best'); }
    if (!newBestShown && best > 0 && score > best) {
      newBestShown = true; sfx('best'); fx.text(frog.x, frog.y - 50, t('jp.newBest'), { color: '#ffd166', size: 18, life: 1.4 });
    }
    if (frog.y > cam + H + 30) gameOver();
  }

  function land(p) {
    frog.y = p.y; frog.squash = 1;
    if (p.type === 'lotus') {
      frog.vy = SPRING; sfx('spring'); fx.sparks(p.x, p.y, { n: 14, colors: ['#ffb3d1', '#fff', '#ffd166'], up: true, speed: 260 }); fx.ring(p.x, p.y, { color: '#ffb3d1', r: 40 });
      VALPTouch.buzz(30);
    } else {
      frog.vy = JUMP; sfx('jump'); fx.dust(frog.x, p.y);
    }
    if (p.type === 'old') { p.sink = 0.001; sfx('sink'); }
    p.hit = 0.2;
  }

  function gameOver() {
    if (state !== 'play') return;
    state = 'over';
    sfx('splash'); VALPTouch.buzz(120);
    if (!hurt || frog.y > cam + H) {
      const wy = cam + H - 18;
      fx.sparks(clamp(frog.x, 10, W - 10), wy, { n: 22, colors: ['#bfefff', '#ffffff', '#6cc4e8'], up: true, speed: 320, gravity: 700, life: 0.8, size: 4 });
      fx.ring(clamp(frog.x, 10, W - 10), wy, { color: '#bfefff', r: 50 }); fx.shake(5, 0.25);
    }
    const isBest = score > best;
    if (isBest) { best = score; try { localStorage.setItem(BEST_KEY, String(best)); } catch (e) { /* ignore */ } }
    if (bestHeightRun > bestHeight) { bestHeight = bestHeightRun; try { localStorage.setItem(BEST_KEY + '_h', String(bestHeight)); } catch (e) { /* ignore */ } }
    $('overTitle').textContent = isBest ? t('jp.newBest') : (hurt ? '🐝 ' + t('jp.splash') : '💦 ' + t('jp.splash'));
    $('overScore').textContent = t('jp.score', { n: score });
    $('overBest').textContent = t('jp.best', { n: best });
    const short = bestHeight - bestHeightRun;
    $('overNote').textContent = t('jp.height', { h: bestHeightRun, f: nFly, b: nBee }) + (!isBest && short > 0 && short <= 60 ? '\n' + t('jp.toBest', { n: short }) : '');
    $('pauseBtn').hidden = true;
    if (window.VALPScores) VALPScores.show('jump', score, $('overNote'));   // online ranking (js/scores.js)
    setTimeout(() => { if (state === 'over') $('over').hidden = false; }, 700);
  }

  function start() {
    reset(); bestHeightRun = 0;
    $('menu').hidden = true; $('over').hidden = true; $('paused').hidden = true; $('pauseBtn').hidden = false;
    state = 'play'; last = performance.now(); acc = 0;
    tone(440, 440, 0.01, 'sine', 0.0001);   // unlock audio on phones (inside the tap)
  }
  function togglePause() {
    if (state === 'play') { state = 'paused'; $('paused').hidden = false; touches.clear(); }
    else if (state === 'paused') { state = 'play'; $('paused').hidden = true; last = performance.now(); acc = 0; }
  }
  function toMenu() { state = 'menu'; $('over').hidden = true; $('paused').hidden = true; $('pauseBtn').hidden = true; showBest(); buildChars(); $('menu').hidden = false; }
  $('startBtn').onclick = start; $('againBtn').onclick = start;
  $('menuBtn').onclick = toMenu; $('quitBtn').onclick = toMenu;
  $('resumeBtn').onclick = togglePause; $('pauseBtn').onclick = () => { togglePause(); $('pauseBtn').blur(); };

  // ---------- drawing ----------
  const ZONES = [   // height (m) -> top colour, bottom colour
    [0, '#1f5f7a', '#3d93a8'], [250, '#5fb3d9', '#a7dcef'], [700, '#f0905f', '#ffd29a'], [1200, '#1d2350', '#45306e'], [1900, '#05060f', '#141633']
  ];
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
  function skyAt(m) {
    let i = 0; while (i < ZONES.length - 1 && m >= ZONES[i + 1][0]) i++;
    if (i === ZONES.length - 1) return [ZONES[i][1], ZONES[i][2], i];
    const k = clamp((m - ZONES[i][0]) / (ZONES[i + 1][0] - ZONES[i][0]), 0, 1), e = k * k * (3 - 2 * k);
    return [mix(ZONES[i][1], ZONES[i + 1][1], e), mix(ZONES[i][2], ZONES[i + 1][2], e), k > 0.5 ? i + 1 : i];
  }
  const hash = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

  function drawBackground() {
    const m = heightOf(cam + H / 2);
    const [top, bot] = skyAt(m);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // stars (night and space), clouds (sky and sunset): placed by bands of world height, with a slow parallax
    const par = 0.35, base = cam * par, band = 90;
    const i0 = Math.floor(base / band) - 1, i1 = Math.floor((base + H) / band) + 1;
    for (let i = i0; i <= i1; i++) {
      const sy = i * band - base;
      const starA = clamp((m - 1000) / 400, 0, 1), cloudA = clamp((m - 150) / 150, 0, 1) * clamp((1300 - m) / 300, 0, 1);
      if (starA > 0) for (let k = 0; k < 3; k++) {
        const x = hash(i * 7 + k) * W, y = sy + hash(i * 13 + k) * band, tw = 0.6 + 0.4 * Math.sin(time * 2 + i + k);
        ctx.globalAlpha = starA * tw; ctx.fillStyle = '#fff'; ctx.fillRect(x, y, hash(i + k) > 0.8 ? 2 : 1, hash(i + k) > 0.8 ? 2 : 1);
      }
      if (cloudA > 0 && hash(i * 3.3) > 0.55) {
        const x = ((hash(i * 5.1) * (W + 160) + time * 8 * (hash(i) + 0.3)) % (W + 160)) - 80, y = sy + hash(i * 9.7) * band;
        ctx.globalAlpha = cloudA * 0.75; ctx.fillStyle = m > 600 ? '#ffe3c8' : '#ffffff';
        ctx.beginPath(); ctx.ellipse(x, y, 34, 10, 0, 0, 7); ctx.ellipse(x - 18, y + 3, 20, 8, 0, 0, 7); ctx.ellipse(x + 16, y - 4, 22, 9, 0, 0, 7); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    // planet in space
    if (m > 1700) { ctx.globalAlpha = clamp((m - 1700) / 300, 0, 1); ctx.fillStyle = '#e9a25f'; ctx.beginPath(); ctx.arc(280, 140, 30, 0, 7); ctx.fill();
      ctx.strokeStyle = '#ffd29a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(280, 140, 48, 10, -0.3, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
  }

  function drawWorldBack() {
    // reeds and water at the bottom of the pond (the start)
    const waterY = startY + 30;
    if (waterY - cam < H + 60) {
      for (let i = 0; i < 14; i++) {
        const x = hash(i * 2.7) * W, hgt = 50 + hash(i * 4.1) * 70, sway = Math.sin(time * 1.5 + i) * 3;
        ctx.strokeStyle = i % 2 ? '#2f7a45' : '#3f9a52'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x, waterY); ctx.quadraticCurveTo(x + sway, waterY - hgt / 2, x + sway * 2, waterY - hgt); ctx.stroke();
        if (i % 3 === 0) { ctx.fillStyle = '#7a4a2a'; ctx.fillRect(x + sway * 2 - 3, waterY - hgt - 2, 6, 16); }
      }
    }
    // water: always under the camera, rising feel
    const wy = Math.min(waterY, cam + H - 18);
    ctx.fillStyle = 'rgba(40,120,160,.85)'; ctx.fillRect(0, wy, W, cam + H - wy + 40);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    for (let x = 0; x < W; x += 24) ctx.fillRect(x + (Math.sin(time * 2 + x) * 4), wy + 3 + Math.sin(time * 3 + x * 0.1) * 2, 12, 2);
    // best height line
    if (bestHeight > 0) {
      const by = startY - bestHeight * 10;
      if (by > cam - 10 && by < cam + H) {
        ctx.strokeStyle = 'rgba(255,209,102,.8)'; ctx.setLineDash([8, 6]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, by); ctx.lineTo(W, by); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Galmuri11, monospace'; ctx.fillText(`${t('jp.bestMark')} ${bestHeight}m`, 6, by - 4);
      }
    }
  }

  function drawPad(p) {
    const sinkY = p.sink > 0 ? p.sink * 30 : 0, a = p.sink > 0 ? clamp(1 - p.sink / 1.2, 0, 1) : 1;
    const hit = p.hit > 0 ? p.hit : 0;
    const y = p.y + sinkY + hit * 12 + Math.sin(time * 2 + (p.bob || 0)) * 1.2, x = p.x, rx = p.w / 2, ry = 8;
    ctx.globalAlpha = a;
    if (p.type === 'start') {
      ctx.fillStyle = '#5a3a22'; ctx.fillRect(x - rx, y, p.w, 14); ctx.fillStyle = '#7a5232'; ctx.fillRect(x - rx, y, p.w, 5);
      ctx.fillStyle = '#3e2816'; for (let i = 0; i < 5; i++) ctx.fillRect(x - rx + 10 + i * 22, y + 7, 10, 2);
      ctx.globalAlpha = 1; return;
    }
    const col = p.type === 'old' ? ['#8a6a3a', '#6e522a', '#a8834a'] : p.type === 'drift' ? ['#43b39a', '#2f8a76', '#7fe0c8'] : ['#4fb74a', '#2f8a3a', '#8fe07a'];
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(x, y + 5, rx, ry, 0, 0, 7); ctx.fill();
    ctx.fillStyle = col[1]; ctx.beginPath(); ctx.ellipse(x, y + 2, rx, ry, 0, 0, 7); ctx.fill();
    ctx.fillStyle = col[0]; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill();
    // the notch of a lily pad
    ctx.fillStyle = col[1]; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + rx * 0.55, y - ry * 0.95); ctx.lineTo(x + rx * 0.2, y - ry); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = col[2]; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, y, rx * 0.6, ry * 0.5, 0, 3.4, 5.8); ctx.stroke();
    if (p.type === 'old') { ctx.strokeStyle = '#4a3418'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - rx * 0.6, y - 2); ctx.lineTo(x - rx * 0.2, y + 2); ctx.lineTo(x + rx * 0.1, y - 3); ctx.stroke(); }
    if (p.type === 'drift') { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center'; ctx.fillText('↔', x - rx * 0.35, y + 4); ctx.textAlign = 'left'; }
    if (p.type === 'lotus') {
      const fy = y - 6 + hit * 6;
      for (let i = 0; i < 6; i++) {
        const ang = -Math.PI / 2 + (i - 2.5) * 0.42;
        ctx.fillStyle = i % 2 ? '#ff9cc4' : '#ffc4dc';
        ctx.beginPath(); ctx.ellipse(x + Math.cos(ang) * 8, fy + Math.sin(ang) * 6, 5, 10, ang + Math.PI / 2, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(x, fy - 2, 4, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawFly(f) {
    const x = f.x + Math.sin(f.ph) * 6, y = f.y + Math.cos(f.ph * 1.3) * 4, w = Math.sin(time * 40) > 0 ? 5 : 2;
    ctx.fillStyle = 'rgba(220,240,255,.85)'; ctx.beginPath(); ctx.ellipse(x - 4, y - 4, 4, w, -0.5, 0, 7); ctx.ellipse(x + 4, y - 4, 4, w, 0.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#20242e'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
    ctx.fillStyle = '#e04040'; ctx.fillRect(x - 3, y - 3, 2, 2); ctx.fillRect(x + 1, y - 3, 2, 2);
  }

  function drawItem(it) {
    const x = it.x, y = it.y + Math.sin(it.ph) * 4;
    ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.arc(x, y, 17 + Math.sin(time * 6) * 1.5, 0, 7); ctx.fill();
    if (it.kind === 'bubble') {
      ctx.fillStyle = 'rgba(155,231,255,.35)'; ctx.strokeStyle = '#d8f6ff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 4, y - 5, 3, 0, 7); ctx.fill();
    } else drawDragonfly(x, y, 1);
  }
  function drawDragonfly(x, y, sc) {
    const w = Math.sin(time * 40) > 0 ? 1 : 0.4;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.fillStyle = 'rgba(220,245,255,.8)';
    ctx.beginPath(); ctx.ellipse(-9, -3, 10, 3.5 * w + 1, 0.25, 0, 7); ctx.ellipse(9, -3, 10, 3.5 * w + 1, -0.25, 0, 7);
    ctx.ellipse(-8, 2, 8, 3 * w + 1, -0.2, 0, 7); ctx.ellipse(8, 2, 8, 3 * w + 1, 0.2, 0, 7); ctx.fill();
    ctx.fillStyle = '#2fa3c8'; ctx.fillRect(-1.5, -6, 3, 18); ctx.fillStyle = '#1d6f8a'; for (let i = 0; i < 4; i++) ctx.fillRect(-1.5, 0 + i * 3, 3, 1);
    ctx.fillStyle = '#7ee0a0'; ctx.beginPath(); ctx.arc(0, -7, 3.5, 0, 7); ctx.fill();
    ctx.restore();
  }

  function drawBee(b) {
    const x = b.x, y = b.y, dir = b.vx < 0 ? -1 : 1, w = Math.sin(time * 45) > 0 ? 7 : 3;
    ctx.save(); ctx.translate(x, y); if (b.dead) ctx.rotate(time * 8); ctx.scale(dir, 1);
    ctx.fillStyle = 'rgba(230,245,255,.85)'; ctx.beginPath(); ctx.ellipse(-2, -9, 6, w, -0.3, 0, 7); ctx.ellipse(5, -9, 5, w, 0.3, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffcc33'; ctx.beginPath(); ctx.ellipse(0, 0, 12, 9, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#20242e'; ctx.fillRect(-5, -8, 3, 16); ctx.fillRect(1, -8, 3, 16);
    ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-17, -2); ctx.lineTo(-12, 3); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(6, -3, 3, 3); ctx.fillStyle = '#000'; ctx.fillRect(7, -2, 2, 2);
    ctx.restore();
  }

  function drawFrog() {
    const sh = sheets[charId] && sheets[charId].complete && sheets[charId].naturalWidth ? sheets[charId] : sheets.fruckee;
    let row = 0;
    if (frog.dead) row = 0; else if (frog.vx < -40) row = 1; else if (frog.vx > 40) row = 2;
    const col = frog.vy < -300 ? 1 : frog.vy > 200 ? 2 : 0;
    const sq = frog.squash, sx = 1 + sq * 0.25, sy = 1 - sq * 0.22, stretch = frog.vy < -500 ? 1.08 : 1;
    const S = 48;
    const draw = x => {
      ctx.save(); ctx.translate(x, frog.y); if (frog.dead) ctx.rotate(Math.sin(time * 20) * 0.4 + time * 4);
      ctx.scale(sx / stretch, sy * stretch);
      ctx.fillStyle = 'rgba(0,0,0,.18)'; if (!frog.dead) { ctx.beginPath(); ctx.ellipse(0, 0, 14, 3, 0, 0, 7); ctx.fill(); }
      if (sh.complete && sh.naturalWidth) ctx.drawImage(sh, col * 32, row * 32, 32, 32, -S / 2, -S + 2, S, S);
      else { ctx.fillStyle = '#7ed957'; ctx.fillRect(-14, -30, 28, 28); }
      ctx.restore();
    };
    if (ride > 0) drawDragonfly(frog.x, frog.y - 52, 1.6);
    draw(frog.x);
    if (shield) {
      ctx.strokeStyle = 'rgba(216,246,255,.9)'; ctx.fillStyle = 'rgba(155,231,255,.18)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(frog.x, frog.y - 20, 30 + Math.sin(time * 5) * 1.5, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(frog.x - 12, frog.y - 36, 4, 0, 7); ctx.fill();
    }
    if (frog.x < 24) draw(frog.x + W + 32); else if (frog.x > W - 24) draw(frog.x - W - 32);   // half on each side while wrapping
  }

  function drawHud() {
    ctx.font = 'bold 22px Galmuri11, monospace'; ctx.textAlign = 'center';
    const s = String(score);
    ctx.fillStyle = '#10131b'; ctx.fillText(s, W / 2 + 2, 34); ctx.fillStyle = '#fff'; ctx.fillText(s, W / 2, 32);
    const zi = skyAt(heightOf(cam + H / 2))[2];
    ctx.font = '11px Galmuri11, monospace'; ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.fillText(`${t('jp.z' + zi)} · ${heightOf(frog.y)}m`, W / 2, 50);
    ctx.textAlign = 'left';
    // bees coming from above: a "!" at the top edge
    for (const b of bees) {
      if (b.dead || b.y > cam + 8 || b.y < cam - 260) continue;
      const a = 0.5 + 0.5 * Math.sin(time * 12);
      ctx.globalAlpha = a; ctx.fillStyle = '#ffcc33';
      ctx.beginPath(); ctx.moveTo(b.x, 60); ctx.lineTo(b.x - 10, 78); ctx.lineTo(b.x + 10, 78); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#20242e'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center'; ctx.fillText('!', b.x, 76); ctx.textAlign = 'left'; ctx.globalAlpha = 1;
    }
    // how close am I to my best: a thin bar on the right
    if (bestHeight > 0) {
      const k = clamp(bestHeightRun / bestHeight, 0, 1), bx = W - 10, by0 = 90, bh = 200;
      ctx.fillStyle = 'rgba(16,19,27,.45)'; ctx.fillRect(bx, by0, 5, bh);
      ctx.fillStyle = k >= 1 ? '#ffd166' : '#7ee0a0'; ctx.fillRect(bx, by0 + bh * (1 - k), 5, bh * k);
      ctx.fillStyle = '#ffd166'; ctx.font = '12px sans-serif'; ctx.textAlign = 'right'; ctx.fillText('🏆', bx + 6, by0 - 4); ctx.textAlign = 'left';
    }
    // combo timer under the score
    if (combo > 1 && comboT > 0) {
      ctx.fillStyle = '#ff9cc4'; ctx.fillRect(W / 2 - 30, 56, 60 * (comboT / 3), 3);
    }
    // milestone / new zone banner
    if (banner) {
      const life = banner.big ? 2 : 1.3, k = banner.t / life, pop = Math.min(1, (life - banner.t) * 6);
      ctx.save(); ctx.globalAlpha = Math.min(1, k * 3); ctx.textAlign = 'center';
      ctx.translate(W / 2, H * 0.3); ctx.scale(0.6 + 0.4 * pop, 0.6 + 0.4 * pop);
      ctx.font = `bold ${banner.big ? 26 : 30}px Galmuri11, monospace`;
      ctx.fillStyle = '#10131b'; ctx.fillText(banner.text, 2, 3); ctx.fillStyle = banner.col; ctx.fillText(banner.text, 0, 0);
      ctx.restore();
    }
    if (hintT > 0 && !VALPTouch.isTouch) {
      ctx.globalAlpha = clamp(hintT, 0, 1); ctx.font = 'bold 16px Galmuri11, monospace'; ctx.textAlign = 'center';
      ctx.fillStyle = '#10131b'; ctx.fillText(t('jp.keys'), W / 2 + 2, H - 38); ctx.fillStyle = '#fff'; ctx.fillText(t('jp.keys'), W / 2, H - 40);
      ctx.textAlign = 'left'; ctx.globalAlpha = 1;
    }
    if (hintT > 0 && VALPTouch.isTouch) {
      ctx.globalAlpha = clamp(hintT, 0, 1) * 0.8; ctx.fillStyle = 'rgba(16,19,27,.55)';
      ctx.fillRect(0, H - 70, W / 2 - 2, 70); ctx.fillRect(W / 2 + 2, H - 70, W / 2 - 2, 70);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 16px Galmuri11, monospace'; ctx.textAlign = 'center';
      ctx.fillText(t('jp.left'), W / 4, H - 30); ctx.fillText(t('jp.right'), W * 3 / 4, H - 30); ctx.textAlign = 'left'; ctx.globalAlpha = 1;
    }
  }

  function render() {
    ctx.setTransform(res, 0, 0, res, 0, 0);
    ctx.imageSmoothingEnabled = false;
    drawBackground();
    ctx.save();
    fx.camera(ctx, W, H);
    ctx.translate(0, -cam);
    drawWorldBack();
    for (const p of pads) drawPad(p);
    for (const f of flies) if (!f.got) drawFly(f);
    for (const it of items) if (!it.got) drawItem(it);
    for (const b of bees) drawBee(b);
    drawFrog();
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(res, 0, 0, res, 0, 0);
    fx.drawScreen(ctx, W, H);
    if (state !== 'menu') drawHud();
  }

  // ---------- main loop (fixed 120 steps a second, so every phone plays the same) ----------
  let last = performance.now(), acc = 0;
  const STEP = 1 / 120;
  function loop(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (state === 'play') {
      fx.update(dt);
      if (!fx.frozen()) {
        acc += dt;
        while (acc >= STEP) { step(STEP); acc -= STEP; for (const p of pads) if (p.hit > 0) p.hit -= STEP; }
      }
    } else if (state === 'over') { fx.update(dt); time += dt; frog.vy += GRAV * dt * 0.3; frog.y += frog.vy * dt * 0.3; }
    else if (state === 'menu') { time += dt; demo(dt); }
    render();
    requestAnimationFrame(loop);
  }

  // the menu shows the frog bouncing by itself behind the window
  function demo(dt) {
    frog.vy += GRAV * dt; frog.y += frog.vy * dt;
    if (frog.y >= startY) { frog.y = startY; frog.vy = JUMP * 0.7; frog.squash = 1; }
    if (frog.squash > 0) frog.squash = Math.max(0, frog.squash - dt * 5);
    cam = 0;
  }

  // ---------- start ----------
  VALPLang.onChange(() => { showBest(); buildChars(); });
  VALPLang.apply && VALPLang.apply();
  reset(); state = 'menu';
  showBest(); buildChars();
  requestAnimationFrame(loop);

  // test hook (used by the screenshot script only)
  window.__jump = { get state() { return state; }, start, step, frog: () => frog, setCam: v => { cam = v; }, gen, render, pads: () => pads, gameOver, give: k => { if (k === 'bubble') shield = true; else ride = 2.2; }, bees: () => bees };
})();
