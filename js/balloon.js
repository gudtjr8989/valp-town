// VALP Town - Balloon Rabbit (2026-12-20). A one-touch solo flying game for the Arcade.
// Blue Rabbit holds a balloon: hold the screen (or Space) to puff it and rise, let go to float down.
// Avoid pine trees, chimneys, thorny storm clouds and crows; grab carrots (+5, combos) and spare balloons (one more try).
// 12-20b: waits for the first touch, BEST flag in the sky, carrot combos, close-call +5, crow warnings, medals, music loop.
// Best score is kept on this device only: localStorage 'valp_best_balloon'. No server, guests can play.
// Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
VALPLang.add({ vi: {
    'bl.title': '🎈 Thỏ Bóng Bay', 'bl.story': 'Blue Rabbit nắm lấy quả bóng bay và bay lơ lửng qua Làng VALP!',
    'bl.how1': '<b>Giữ</b> màn hình (hoặc Space) để thổi bóng và bay lên.',
    'bl.how2': '<b>Thả tay</b> để từ từ hạ xuống.',
    'bl.how3': 'Tránh cây, ống khói, mây gai và quạ. Đừng chạm đất!',
    'bl.how4': '🥕 cà rốt = +5 (ăn liền nhiều củ = combo!) · 🎈 bóng dự phòng = thêm một lần thử · lướt sát qua = +5',
    'bl.best': 'Kỷ lục', 'bl.start': '▶ Bay thôi!', 'bl.back': 'Về làng', 'bl.over': 'Bụp! 💥', 'bl.score': 'Điểm',
    'bl.newBest': '🏆 Kỷ lục mới!', 'bl.again': '↻ Bay lại', 'bl.menu': 'Menu',
    'bl.ready': 'Giữ = bay lên · Thả = hạ xuống', 'bl.detail': '{m} m đã bay + {c} cà rốt × 10',
    'bl.paused': 'Tạm dừng · chạm để bay tiếp', 'bl.spare': 'Bóng dự phòng!', 'bl.saved': 'Phù! Còn một quả bóng', 'bl.practice': 'Lượt tập: thêm 1 quả bóng 🎈',
    'bl.ground': 'Rơi vào bụi cây rồi!', 'bl.sunset': 'Trời hoàng hôn', 'bl.night': 'Bay đêm', 'bl.morning': 'Chào buổi sáng!',
    'bl.tapStart': 'Giữ để cất cánh!', 'bl.tapSub': 'Giữ = bay lên · Thả = hạ xuống', 'bl.bestFlag': 'KỶ LỤC', 'bl.bestBroke': 'Chuyến bay kỷ lục mới!',
    'bl.close': 'Suýt nữa! +5', 'bl.combo': 'Combo cà rốt ×{n}', 'bl.detail2': '{m} m đã bay + {b} điểm thưởng ({c} cà rốt)',
    'bl.medal': 'Huy chương', 'bl.nextMedal': 'Thêm {n} điểm để có {m}', 'bl.allMedals': 'Bạn có đủ mọi huy chương!',
    'bl.m1': '🥉 Đồng', 'bl.m2': '🥈 Bạc', 'bl.m3': '🥇 Vàng', 'bl.m4': '💎 Kim cương', 'bl.m0': 'Chưa có huy chương', 'bl.medals': 'Huy chương: 🥉 150 · 🥈 400 · 🥇 800 · 💎 1500'
  } });
VALPLang.add({
  en: {
    'bl.title': '🎈 Balloon Rabbit', 'bl.story': 'Blue Rabbit grabbed a balloon and floated away over VALP Town!',
    'bl.how1': '<b>Hold</b> the screen (or Space) to puff the balloon and rise.',
    'bl.how2': '<b>Let go</b> to float down slowly.',
    'bl.how3': "Avoid trees, chimneys, thorny clouds and crows. Don't touch the ground!",
    'bl.how4': '🥕 carrot = +5 (quick carrots in a row = combo!) · 🎈 spare balloon = one more try · brushing past = +5',
    'bl.best': 'Best', 'bl.start': '▶ Fly!', 'bl.back': 'Back to town', 'bl.over': 'Pop! 💥', 'bl.score': 'Score',
    'bl.newBest': '🏆 New best!', 'bl.again': '↻ Fly again', 'bl.menu': 'Menu',
    'bl.ready': 'Hold = rise · Let go = float down', 'bl.detail': '{m} m flown + {c} carrots × 10',
    'bl.paused': 'Paused · tap to keep flying', 'bl.spare': 'Spare balloon!', 'bl.saved': 'Phew! One balloon left', 'bl.practice': 'Practice flight: 1 extra balloon 🎈',
    'bl.ground': 'Landed in the bushes!', 'bl.sunset': 'Sunset sky', 'bl.night': 'Night flight', 'bl.morning': 'Good morning!',
    'bl.tapStart': 'Hold to take off!', 'bl.tapSub': 'Hold = rise · Let go = float down', 'bl.bestFlag': 'BEST', 'bl.bestBroke': 'New record flight!',
    'bl.close': 'Close call! +5', 'bl.combo': 'Carrot combo ×{n}', 'bl.detail2': '{m} m flown + {b} bonus points ({c} carrots)',
    'bl.medal': 'Medal', 'bl.nextMedal': '{n} more points for {m}', 'bl.allMedals': 'You have every medal!',
    'bl.m1': '🥉 Bronze', 'bl.m2': '🥈 Silver', 'bl.m3': '🥇 Gold', 'bl.m4': '💎 Diamond', 'bl.m0': 'No medal yet', 'bl.medals': 'Medals: 🥉 150 · 🥈 400 · 🥇 800 · 💎 1500'
  },
  ko: {
    'bl.title': '🎈 풍선 토끼', 'bl.story': '블루 래빗이 풍선을 잡고 발프타운 하늘로 날아올랐어요!',
    'bl.how1': '화면을 <b>꾹 누르면</b> (또는 스페이스) 풍선이 부풀어 위로 올라가요.',
    'bl.how2': '<b>손을 떼면</b> 천천히 내려와요.',
    'bl.how3': '나무, 굴뚝, 가시 구름, 까마귀를 피하세요. 땅에 닿아도 안 돼요!',
    'bl.how4': '🥕 당근 = +5점 (연속으로 먹으면 콤보!) · 🎈 여분 풍선 = 한 번 더 기회 · 아슬아슬 통과 = +5점',
    'bl.best': '최고 기록', 'bl.start': '▶ 날아가기!', 'bl.back': '마을로', 'bl.over': '펑! 💥', 'bl.score': '점수',
    'bl.newBest': '🏆 새 기록!', 'bl.again': '↻ 다시 날기', 'bl.menu': '메뉴',
    'bl.ready': '누르기 = 올라가기 · 떼기 = 내려가기', 'bl.detail': '{m} m 비행 + 당근 {c}개 × 10',
    'bl.paused': '잠깐 멈춤 · 화면을 누르면 계속', 'bl.spare': '여분 풍선!', 'bl.saved': '휴! 풍선 하나 남았어요', 'bl.practice': '연습 비행: 풍선 1개 더 🎈',
    'bl.ground': '덤불에 떨어졌어요!', 'bl.sunset': '노을 하늘', 'bl.night': '밤 비행', 'bl.morning': '좋은 아침!',
    'bl.tapStart': '꾹 눌러서 출발!', 'bl.tapSub': '누르기 = 올라가기 · 떼기 = 내려가기', 'bl.bestFlag': '최고', 'bl.bestBroke': '최고 기록 돌파!',
    'bl.close': '아슬아슬! +5', 'bl.combo': '당근 콤보 ×{n}', 'bl.detail2': '{m} m 비행 + 보너스 {b}점 (당근 {c}개)',
    'bl.medal': '메달', 'bl.nextMedal': '{m}까지 {n}점 남았어요', 'bl.allMedals': '메달을 전부 모았어요!',
    'bl.m1': '🥉 동메달', 'bl.m2': '🥈 은메달', 'bl.m3': '🥇 금메달', 'bl.m4': '💎 다이아 메달', 'bl.m0': '아직 메달 없음', 'bl.medals': '메달: 🥉 150 · 🥈 400 · 🥇 800 · 💎 1500'
  }
});

(() => {
  const T = (k, v) => VALPLang.t(k, v);
  const BEST_KEY = 'valp_best_balloon', MUTE_KEY = 'valp_mute_balloon';
  const cv = document.getElementById('game'), ctx = cv.getContext('2d');
  const $ = id => document.getElementById(id);
  const fx = VALPFx.create();
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  // ---------- screen size: the world is 360 tall on wide screens, 340 wide on tall phones ----------
  let W = 640, H = 360, K = 2, GROUND = 332;
  function resize() {
    const sw = innerWidth, sh = innerHeight, asp = sw / sh;
    if (asp >= 1) { H = 360; W = Math.round(clamp(H * asp, 420, 760)); }
    else { W = 340; H = Math.round(clamp(W / asp, 360, 760)); }
    GROUND = H - 28;
    const scale = Math.min(sw / W, sh / H);
    K = clamp(Math.ceil(scale * (devicePixelRatio || 1)), 1, 4);
    cv.width = W * K; cv.height = H * K;
    cv.style.width = Math.floor(W * scale) + 'px'; cv.style.height = Math.floor(H * scale) + 'px';
  }
  addEventListener('resize', resize); resize();

  // ---------- art: Blue Rabbit's own walk sheet (rows: down, left, right, up; 32x32 frames) ----------
  const sheet = new Image(); sheet.src = 'images/character/blue_rabbit_walk.png';

  // ---------- tiny sounds (Web Audio, no files) ----------
  let ac = null, muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (e) { /* private mode */ }
  const muteBtn = $('muteBtn');
  const showMute = () => { muteBtn.textContent = muted ? '🔇' : '🔊'; };
  showMute();
  muteBtn.onclick = e => { e.stopPropagation(); muted = !muted; showMute(); music(!muted && (state === 'play' || state === 'ready')); try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (er) { /* ignore */ } muteBtn.blur(); };
  function audio() {
    if (muted) return null;
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(f1, f2, dur, type = 'sine', vol = 0.12, delay = 0) {
    const a = audio(); if (!a) return;
    const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, vol = 0.25) {
    const a = audio(); if (!a) return;
    const n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = a.createBufferSource(), g = a.createGain(); s.buffer = buf; g.gain.value = vol;
    s.connect(g); g.connect(a.destination); s.start();
  }
  const SFX = {
    puff: () => tone(300, 520, 0.12, 'triangle', 0.05),
    carrot: () => { tone(880, 880, 0.08, 'square', 0.05); tone(1320, 1320, 0.12, 'square', 0.05, 0.07); },
    spare: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.1, 'triangle', 0.08, i * 0.07)),
    pop: () => { noise(0.18, 0.35); tone(500, 90, 0.25, 'square', 0.06); },
    fall: () => tone(600, 80, 0.9, 'triangle', 0.08),
    combo: n => { const f = 660 * Math.pow(2, Math.min(n - 1, 12) / 12); tone(f, f, 0.07, 'square', 0.05); tone(f * 1.5, f * 1.5, 0.12, 'square', 0.05, 0.06); },
    close: () => { tone(1200, 1800, 0.08, 'sine', 0.06); tone(1800, 2400, 0.1, 'sine', 0.05, 0.07); },
    record: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, f, 0.14, 'square', 0.05, i * 0.09))
  };

  // background music: a small cheerful loop made from notes (no files). Plays only while flying.
  const MEL = [72, 0, 76, 79, 81, 79, 76, 0, 74, 0, 77, 81, 79, 77, 74, 0, 72, 0, 76, 79, 84, 83, 81, 79, 77, 76, 74, 72, 74, 0, 72, 0];
  const BAS = [48, 55, 53, 55, 50, 57, 55, 55];
  const midi = n => 440 * Math.pow(2, (n - 69) / 12);
  let musicOn = false, musicStep = 0, musicNext = 0, musicTimer = null;
  function musicTick() {
    const a = audio(); if (!a || !musicOn) return;
    const beat = 0.15;                                   // one eighth note
    if (musicNext < a.currentTime) musicNext = a.currentTime + 0.05;
    while (musicNext < a.currentTime + 0.3) {
      const d = musicNext - a.currentTime, i = musicStep % MEL.length;
      if (MEL[i]) tone(midi(MEL[i]), midi(MEL[i]), beat * 0.9, 'square', 0.022, d);
      if (i % 4 === 0) { const b = midi(BAS[(i / 4) % BAS.length]); tone(b, b, beat * 3.5, 'triangle', 0.05, d); }
      musicStep++; musicNext += beat;
    }
  }
  function music(on) {
    musicOn = on && !muted;
    clearInterval(musicTimer); musicTimer = null;
    if (musicOn) { musicStep = 0; musicNext = 0; musicTick(); musicTimer = setInterval(musicTick, 100); }
  }

  // ---------- game state ----------
  let state = 'menu';       // menu | ready | play | paused | dying | over
  let rab, obs, items, crows, dist, carrots, bonus, combo, comboT, puffT, bestBroken, lives, invul, nextGate, nextCrow, lastGapY, holding = false, time = 0, phaseShown = 0;
  let best = 0;
  let bestM = 0;                                       // the furthest flight in meters (for the BEST flag in the sky)
  try { best = +localStorage.getItem(BEST_KEY) || 0; bestM = +localStorage.getItem(BEST_KEY + '_m') || 0; } catch (e) { /* ignore */ }
  const clouds = Array.from({ length: 7 }, () => ({ x: rnd(0, 900), y: rnd(20, 200), s: rnd(0.6, 1.4) }));
  const stars = Array.from({ length: 50 }, () => ({ x: rnd(0, 1), y: rnd(0, 0.7), t: rnd(0, 6) }));

  // the first 3 flights on this device are gentler (kids died in ~3 s): the first gate comes later,
  // the pull down grows slowly, gaps are wider for the first 60 m, and one spare balloon
  const RUNS_KEY = 'valp_balloon_runs';
  let easy = false;
  function reset() {
    rab = { x: Math.round(W * 0.28), y: H * 0.45, vy: 0, puff: 0, tilt: 0, spin: 0 };
    obs = []; items = []; crows = [];
    dist = 0; carrots = 0; bonus = 0; combo = 0; comboT = 0; puffT = 0; bestBroken = false; lives = 1; invul = 0; holding = false; phaseShown = 0;
    nextGate = W + 80; nextCrow = 900; lastGapY = H * 0.5;
    if (easy) { nextGate += 360; lives = 2; }
    fx.clear(); hud();
  }
  const speed = () => 125 + Math.min(dist * 0.045, 115);                 // world units per second
  const meters = () => Math.floor(dist / 20);
  const score = () => meters() + bonus;

  // ---------- making the course ----------
  function spawnGate() {
    const m = meters();
    const gap = clamp(178 - m * 0.025, 132, 178) + (H - 360) * 0.2 + (easy && m < 60 ? 36 : 0);
    const top = 26, bottom = GROUND - 30;
    const swing = (H - 120) * clamp(0.3 + m / 1500, 0.3, 0.6);
    let gy = clamp(lastGapY + rnd(-swing, swing), top + gap / 2, bottom - gap / 2);
    lastGapY = gy;
    const x = nextGate, w = 46;
    const kind = Math.random();
    const wantTop = m > 40 && kind > 0.22, wantBottom = kind < 0.85 || m <= 40;
    if (wantBottom) obs.push({ x, w, y: gy + gap / 2, h: GROUND - (gy + gap / 2) + 4, part: 'bottom', look: Math.random() < 0.65 ? 'pine' : 'chimney' });
    if (wantTop) obs.push({ x, w, y: 0, h: gy - gap / 2, part: 'top', look: 'storm' });
    // carrots: usually a little row in the gap, sometimes a risky one near an edge
    if (Math.random() < 0.75) {
      const n = Math.random() < 0.4 ? 3 : 1, cy = gy + (Math.random() < 0.25 ? rnd(-gap * 0.32, gap * 0.32) : 0);
      for (let i = 0; i < n; i++) items.push({ x: x + w / 2 + (i - (n - 1) / 2) * 22, y: cy, kind: 'carrot', bob: rnd(0, 6) });
    }
    if (lives < 3 && m > 150 && Math.random() < 0.07) items.push({ x: x + w + rnd(70, 110), y: clamp(gy + rnd(-40, 40), 60, GROUND - 60), kind: 'spare', bob: 0 });
    nextGate += clamp(235 - m * 0.04, 175, 235) + rnd(0, 40);
  }
  function spawnCrow() {
    crows.push({ x: W + 150, y: rnd(50, GROUND - 60), base: 0, t: rnd(0, 6), vx: rnd(55, 95), r: 9 });
    crows[crows.length - 1].base = crows[crows.length - 1].y;
    nextCrow = dist + rnd(420, 760) - Math.min(meters() * 0.08, 220);
  }

  reset();

  // ---------- input: one touch ----------
  const pointers = new Set();
  function press() {
    if (state === 'paused') { state = 'play'; return; }
    if (state === 'ready') { state = 'play'; rab.vy = -60; if (easy) fx.text(rab.x + 30, rab.y - 80, T('bl.practice'), { color: '#ffd166', size: 15, life: 2.2 }); }
    if (state !== 'play') return;
    if (!holding) { SFX.puff(); VALPTouch.buzz(8); }
    holding = true;
  }
  function release() { holding = false; }
  cv.addEventListener('pointerdown', e => { e.preventDefault(); pointers.add(e.pointerId); press(); });
  addEventListener('pointerup', e => { pointers.delete(e.pointerId); if (!pointers.size) release(); });
  addEventListener('pointercancel', e => { pointers.delete(e.pointerId); if (!pointers.size) release(); });
  const KEYS = new Set(['Space', 'ArrowUp', 'KeyW', 'Enter']);
  addEventListener('keydown', e => {
    if (!KEYS.has(e.code)) return;
    if (state === 'play' || state === 'paused' || state === 'ready' || state === 'dying') { e.preventDefault(); if (!e.repeat) press(); }
    else if (e.code !== 'ArrowUp' && e.code !== 'KeyW' && !e.repeat) {
      if (!$('menu').hidden) { e.preventDefault(); start(); } else if (!$('result').hidden) { e.preventDefault(); start(); }
    }
  });
  addEventListener('keyup', e => { if (KEYS.has(e.code)) release(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') { state = 'paused'; release(); } });
  addEventListener('contextmenu', e => { if (e.target === cv) e.preventDefault(); });

  // ---------- flow ----------
  function hud() {
    $('hudDist').textContent = meters(); $('hudCarrot').textContent = score();
    $('hudLife').textContent = '🎈'.repeat(Math.max(lives, 0)) || '💥';
  }
  function start() {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    $('menu').hidden = true; $('result').hidden = true;
    let runs = 0; try { runs = +localStorage.getItem(RUNS_KEY) || 0; localStorage.setItem(RUNS_KEY, String(runs + 1)); } catch (e) { /* private mode */ }
    easy = runs < 3;
    resize(); reset();
    state = 'ready'; $('hud').hidden = false;
    audio();
    music(true);
  }
  function hit(why) {
    if (invul > 0 || state !== 'play') return;
    const bx = rab.x + 2, by = rab.y - 44;
    fx.sparks(bx, by, { n: 26, colors: ['#ff5d73', '#ffd1dc', '#fff'], speed: 220, life: 0.6 });
    fx.ring(bx, by, { color: '#ffffff', r: 30, life: 0.35 });
    fx.shake(6, 0.3); SFX.pop(); VALPTouch.buzz(40);
    lives--;
    if (lives > 0) {
      invul = 1.6; fx.text(rab.x, rab.y - 60, T('bl.saved'), { color: '#fff', size: 14 });
      if (why === 'ground') rab.vy = -280;
      hud(); return;
    }
    hud();
    fx.flash('#ffffff', 0.15, 0.5); fx.hitstop(0.12);
    state = 'dying'; rab.vy = why === 'ground' ? -160 : -60; holding = false; music(false);
    // the balloon bursts into rubber pieces
    for (let i = 0; i < 6; i++) fx.sparks(bx, by, { n: 1, color: '#ff5d73', speed: rnd(120, 220), life: 0.9, gravity: 500, size: 4 });
    if (why === 'ground') fx.text(W / 2, rab.y - 40, T('bl.ground'), { color: '#fff', size: 14 });
    setTimeout(SFX.fall, 120);
  }
  function gameOver() {
    state = 'over';
    const s = score(), isNew = s > best;
    if (isNew) { best = s; try { localStorage.setItem(BEST_KEY, String(best)); } catch (e) { /* ignore */ } }
    if (meters() > bestM) { bestM = meters(); try { localStorage.setItem(BEST_KEY + '_m', String(bestM)); } catch (e) { /* ignore */ } }
    const MED = [150, 400, 800, 1500], got = MED.filter(v => s >= v).length, nxt = MED.find(v => s < v);
    $('resMedal').textContent = got ? T('bl.m' + got) : T('bl.m0');
    $('resMedal').className = 'medal m' + got;
    $('resNext').textContent = nxt ? T('bl.nextMedal', { n: nxt - s, m: T('bl.m' + (got + 1)) }) : T('bl.allMedals');
    $('resScore').textContent = s; $('resBest').textContent = best;
    $('resDetail').textContent = T('bl.detail2', { m: meters(), b: bonus, c: carrots });
    $('resNew').hidden = !isNew;
    if (window.VALPScores) VALPScores.show('balloon', s, $('resNew'));   // online ranking (js/scores.js)
    $('hud').hidden = true;
    setTimeout(() => { $('result').hidden = false; }, 350);
  }

  // ---------- physics ----------
  function circleRect(cx, cy, r, x, y, w, h) {
    const nx = clamp(cx, x, x + w), ny = clamp(cy, y, y + h);
    return (cx - nx) ** 2 + (cy - ny) ** 2 < r * r;
  }
  function step(dt) {
    time += dt;
    if (state === 'ready') {                           // waiting for the first touch: hover where we are
      rab.y = H * 0.45 + Math.sin(time * 3) * 6; rab.vy = 0; rab.puff = lerp(rab.puff, 0.5, dt * 3);
      return;
    }
    if (state === 'menu' || state === 'over') {
      // idle: float gently in the middle while the sky keeps moving
      rab.y = H * 0.45 + Math.sin(time * 2) * 8; rab.vy = Math.cos(time * 2) * 16; rab.puff = lerp(rab.puff, 0.3, dt * 3);
      if (state === 'menu') dist += 40 * dt;
      return;
    }
    if (state === 'paused') return;
    if (state === 'dying') {
      rab.vy += 900 * dt; rab.y += rab.vy * dt; rab.spin += dt * 8;
      if (rab.y > H + 60) gameOver();
      return;
    }
    // play
    const v = speed() * dt;
    dist += v;
    const ease = easy ? clamp(0.55 + dist / 2500, 0.55, 1) : 1;   // practice flights: falls slowly at first
    rab.vy += (holding ? -820 : 430 * ease) * dt;
    rab.vy = clamp(rab.vy, -230, 210);
    rab.y += rab.vy * dt;
    rab.puff = lerp(rab.puff, holding ? 1 : 0, dt * 8);
    rab.tilt = lerp(rab.tilt, clamp(rab.vy / 600, -0.25, 0.25), dt * 8);
    if (rab.y - 60 < 6) { rab.y = 66; rab.vy = Math.max(rab.vy, 0); }
    invul = Math.max(0, invul - dt);
    comboT = Math.max(0, comboT - dt); if (!comboT) combo = 0;
    if (holding && (puffT -= dt) <= 0) { puffT = 0.07; fx.sparks(rab.x - 4, rab.y - 26, { n: 1, color: 'rgba(255,255,255,.8)', speed: 40, life: 0.35, size: 3, up: false }); }
    if (bestM > 30 && !bestBroken && meters() > bestM) {
      bestBroken = true; SFX.record(); VALPTouch.buzz(30);
      fx.text(rab.x + 40, rab.y - 70, T('bl.bestBroke'), { color: '#ffd166', size: 18, life: 1.6 });
      fx.sparks(rab.x + 30, rab.y - 40, { n: 30, colors: ['#ffd166', '#ff8fab', '#8fd3ff', '#fff'], speed: 200, life: 0.8 });
    }

    nextGate -= v;
    while (nextGate < W + 60) spawnGate();
    if (meters() > 300 && dist > nextCrow) spawnCrow();
    for (const o of obs) o.x -= v;
    for (const it of items) it.x -= v;
    for (const c of crows) { c.x -= v + c.vx * dt; c.t += dt * 3; c.y = c.base + Math.sin(c.t) * 22; }
    obs = obs.filter(o => o.x + o.w > -20); items = items.filter(i => i.x > -20 && !i.taken); crows = crows.filter(c => c.x > -30);

    // hit boxes: the balloon and the rabbit's body
    const ball = { x: rab.x + 2, y: rab.y - 44, r: 12 + rab.puff * 2 }, body = { x: rab.x, y: rab.y + 3, r: 13 };
    for (const o of obs) {                               // close calls: pass very near and get +5
      if (o.x < ball.x + ball.r && o.x + o.w > body.x - body.r) {
        const g = o.part === 'top' ? (ball.y - ball.r) - o.h : o.y - (body.y + body.r);
        o.near = Math.min(o.near ?? 99, g);
      } else if (!o.scored && o.x + o.w <= body.x - body.r && o.near != null) {
        o.scored = true;
        if (o.near < 12 && invul <= 0) { bonus += 5; SFX.close(); fx.text(rab.x, rab.y + 32, T('bl.close'), { color: '#8fffb0', size: 13 }); }
      }
    }
    for (const o of obs) {
      const pad = o.look === 'storm' ? 4 : 7;
      const rx = o.x + pad, rw = o.w - pad * 2, ry = o.part === 'top' ? o.y : o.y + 6, rh = o.part === 'top' ? o.h - 4 : o.h;
      if (circleRect(ball.x, ball.y, ball.r, rx, ry, rw, rh) || circleRect(body.x, body.y, body.r, rx, ry, rw, rh)) { hit('obstacle'); break; }
    }
    for (const c of crows) {
      if (Math.hypot(c.x - ball.x, c.y - ball.y) < c.r + ball.r - 2 || Math.hypot(c.x - body.x, c.y - body.y) < c.r + body.r - 2) { hit('crow'); break; }
    }
    if (rab.y + 20 > GROUND) { if (state === 'play') hit('ground'); if (state === 'play') rab.y = GROUND - 21; }
    for (const it of items) {
      const iy = it.y + Math.sin(time * 4 + it.bob) * 3;
      if (Math.hypot(it.x - ball.x, iy - ball.y) < 20 || Math.hypot(it.x - body.x, iy - body.y) < 20) {
        it.taken = true;
        if (it.kind === 'carrot') {
          carrots++; combo = comboT > 0 ? combo + 1 : 1; comboT = 1.4;
          const pts = Math.min(5 + (combo - 1) * 2, 11); bonus += pts;
          if (combo > 1) { SFX.combo(combo); if (combo >= 3) fx.text(it.x, iy - 28, T('bl.combo', { n: combo }), { color: '#ffd166', size: 12 }); } else SFX.carrot();
          fx.text(it.x, iy - 10, '+' + pts, { color: '#ffb347', size: 14 + Math.min(combo, 4) }); fx.sparks(it.x, iy, { n: 8, colors: ['#ff9f1c', '#7bd389'], speed: 90, life: 0.35 }); }
        else { lives = Math.min(3, lives + 1); SFX.spare(); fx.text(it.x, iy - 14, T('bl.spare'), { color: '#ff8fab', size: 14 }); fx.ring(it.x, iy, { color: '#ff8fab', r: 26, life: 0.4 }); }
        hud();
      }
    }
    // a little message when the sky changes
    const ph = Math.floor(meters() / 500);
    if (ph > phaseShown) { phaseShown = ph; const k = ['bl.morning', 'bl.sunset', 'bl.night'][ph % 3 === 0 ? 0 : ph % 3]; fx.text(W / 2, 70, T(k), { color: '#fff', size: 18, life: 2 }); }
    if (Math.floor(time * 10) % 2 === 0) hud();
  }

  // ---------- drawing ----------
  const SKY = [ // [top, bottom] for morning, sunset, night
    ['#6ec6ff', '#d9f3ff'], ['#ff9a8b', '#ffd59e'], ['#141b3a', '#3a3f7a']
  ];
  const mix = (a, b, t) => {
    const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
    const A = p(a), B = p(b);
    return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`;
  };
  function skyColors() {
    const m = Math.max(0, meters()) / 500, i = Math.floor(m) % 3, j = (i + 1) % 3;
    const t = clamp((m % 1 - 0.75) / 0.25, 0, 1);              // hold each sky, blend over the last quarter
    return { top: mix(SKY[i][0], SKY[j][0], t), bot: mix(SKY[i][1], SKY[j][1], t), night: (i === 2 ? 1 - t : 0) + (j === 2 ? t : 0) };
  }
  function drawBack() {
    const s = skyColors();
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, s.top); g.addColorStop(1, s.bot);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (s.night > 0) {
      ctx.globalAlpha = s.night;
      for (const st of stars) { ctx.fillStyle = '#fff'; const a = 0.5 + 0.5 * Math.sin(time * 2 + st.t); ctx.globalAlpha = s.night * a; ctx.fillRect(Math.round(st.x * W), Math.round(st.y * H), 2, 2); }
      ctx.globalAlpha = s.night; ctx.fillStyle = '#fff6c9'; ctx.beginPath(); ctx.arc(W - 70, 60, 16, 0, 7); ctx.fill();
      ctx.fillStyle = s.top; ctx.beginPath(); ctx.arc(W - 63, 55, 14, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = 'rgba(255, 240, 170, .9)'; ctx.beginPath(); ctx.arc(W - 70, 60, 18, 0, 7); ctx.fill();
    }
    // clouds (far)
    ctx.fillStyle = s.night > 0.5 ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.85)';
    for (const c of clouds) {
      const x = ((c.x - dist * 0.12 * c.s) % (W + 160) + W + 160) % (W + 160) - 80;
      puff(x, c.y, 18 * c.s);
    }
    // hills
    hills(dist * 0.2, GROUND - 60, 50, s.night > 0.5 ? '#26405a' : '#8fd18b', 260);
    // little VALP houses (near)
    houses(dist * 0.45, s.night);
  }
  function puff(x, y, r) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.arc(x + r, y - r * 0.4, r * 0.9, 0, 7); ctx.arc(x + r * 2, y, r * 0.8, 0, 7);
    ctx.rect(x, y, r * 2, r * 0.8); ctx.fill();
  }
  function hills(off, base, amp, color, len) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 8) ctx.lineTo(x, base - Math.abs(Math.sin((x + off) / len * Math.PI)) * amp);
    ctx.lineTo(W, H); ctx.fill();
  }
  function houses(off, night) {
    const span = 90, first = Math.floor(off / span);
    for (let i = first; i < first + Math.ceil(W / span) + 2; i++) {
      const h = 22 + ((i * 37) % 3) * 8, x = Math.round(i * span - off), y = GROUND - h;
      const col = ['#f4a259', '#e76f51', '#8ab17d', '#9c89b8'][((i % 4) + 4) % 4];
      ctx.fillStyle = night > 0.5 ? '#2b2f4a' : col; ctx.fillRect(x, y, 34, h);
      ctx.fillStyle = night > 0.5 ? '#1c2036' : '#6d3b2a'; ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 17, y - 14); ctx.lineTo(x + 38, y); ctx.fill();
      ctx.fillStyle = night > 0.5 ? '#ffd166' : '#d8f1ff'; ctx.fillRect(x + 12, y + 6, 9, 8);
    }
  }
  function drawGround() {
    ctx.fillStyle = '#5bb85d'; ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = '#3e8e41'; const off = Math.floor(dist) % 16;
    for (let x = -off; x < W; x += 16) { ctx.fillRect(x, GROUND, 8, 4); ctx.fillRect(x + 4, GROUND + 10, 4, 4); }
    ctx.fillStyle = '#1d2340'; ctx.fillRect(0, GROUND - 2, W, 2);
  }
  function drawObstacle(o) {
    const x = Math.round(o.x), w = o.w;
    if (o.look === 'pine') {
      ctx.fillStyle = '#7a4b2a'; ctx.fillRect(x + w / 2 - 6, o.y + 20, 12, o.h);
      const layers = Math.max(2, Math.floor(o.h / 34));
      for (let i = 0; i < layers; i++) {
        const ty = o.y + i * 30, ww = w * (0.65 + 0.35 * Math.min(1, i / 2));
        ctx.fillStyle = '#1d2340'; tri(x + w / 2, ty - 2, ww / 2 + 3, 40);
        ctx.fillStyle = i % 2 ? '#2f8f4e' : '#38a55a'; tri(x + w / 2, ty, ww / 2, 36);
      }
      ctx.fillStyle = '#ffd166'; star(x + w / 2, o.y - 4, 5);
    } else if (o.look === 'chimney') {
      ctx.fillStyle = '#1d2340'; ctx.fillRect(x - 2, o.y - 2, w + 4, o.h + 2);
      ctx.fillStyle = '#b5523b'; ctx.fillRect(x, o.y, w, o.h);
      ctx.fillStyle = '#8f3d2c';
      for (let yy = o.y + 8; yy < o.y + o.h; yy += 10) for (let xx = x + ((yy / 10) % 2 ? 0 : 8); xx < x + w - 6; xx += 16) ctx.fillRect(xx, yy, 10, 3);
      ctx.fillStyle = '#d9d9d9'; ctx.fillRect(x - 5, o.y, w + 10, 8);
      ctx.fillStyle = 'rgba(220,220,230,.7)';
      const sy = o.y - 12 - (time * 20) % 20; ctx.beginPath(); ctx.arc(x + w / 2 + Math.sin(time * 3) * 4, sy, 6, 0, 7); ctx.fill();
    } else { // storm cloud hanging from the top, with thorns underneath
      const bot = o.y + o.h;
      ctx.fillStyle = '#1d2340'; ctx.fillRect(x - 2, -2, w + 4, o.h - 6);
      ctx.fillStyle = '#6c7391'; ctx.fillRect(x, 0, w, o.h - 8);
      ctx.fillStyle = '#7d84a3';
      for (let yy = 10; yy < o.h - 14; yy += 22) { ctx.beginPath(); ctx.arc(x + 6, yy, 9, 0, 7); ctx.arc(x + w - 6, yy + 11, 9, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#1d2340';
      ctx.beginPath(); ctx.arc(x + 8, bot - 12, 13, 0, 7); ctx.arc(x + w / 2, bot - 8, 15, 0, 7); ctx.arc(x + w - 8, bot - 12, 13, 0, 7); ctx.fill();
      ctx.fillStyle = '#8b93b5';
      ctx.beginPath(); ctx.arc(x + 8, bot - 13, 11, 0, 7); ctx.arc(x + w / 2, bot - 9, 13, 0, 7); ctx.arc(x + w - 8, bot - 13, 11, 0, 7); ctx.fill();
      ctx.fillStyle = '#e9ecf5';
      for (let i = 0; i < 4; i++) { const tx = x + 6 + i * (w - 12) / 3; ctx.beginPath(); ctx.moveTo(tx - 4, bot - 4); ctx.lineTo(tx, bot + 6); ctx.lineTo(tx + 4, bot - 4); ctx.fill(); }
      if (Math.sin(time * 5 + o.x) > 0.96) { ctx.fillStyle = '#ffe066'; ctx.fillRect(x + w / 2 - 2, bot - 6, 4, 12); }
    }
  }
  function tri(cx, ty, hw, h) { ctx.beginPath(); ctx.moveTo(cx, ty); ctx.lineTo(cx - hw, ty + h); ctx.lineTo(cx + hw, ty + h); ctx.fill(); }
  function star(cx, cy, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
    ctx.fill();
  }
  function drawItem(it) {
    const y = it.y + Math.sin(time * 4 + it.bob) * 3, x = Math.round(it.x);
    if (it.kind === 'carrot') {
      ctx.save(); ctx.translate(x, y); ctx.rotate(0.5);
      ctx.fillStyle = '#1d2340'; ctx.beginPath(); ctx.moveTo(-6, -7); ctx.lineTo(6, -7); ctx.lineTo(0, 11); ctx.fill();
      ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(-4.5, -6); ctx.lineTo(4.5, -6); ctx.lineTo(0, 8); ctx.fill();
      ctx.fillStyle = '#4caf50'; ctx.fillRect(-4, -12, 3, 6); ctx.fillRect(1, -13, 3, 7);
      ctx.restore();
    } else {
      balloon(x, y, 10, '#ff8fab', '#ffd1dc');
      ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y + 11); ctx.quadraticCurveTo(x + 4, y + 18, x, y + 24); ctx.stroke();
    }
  }
  function balloon(x, y, r, col, shine) {
    ctx.fillStyle = '#1d2340'; ctx.beginPath(); ctx.ellipse(x, y, r + 2, r * 1.15 + 2, 0, 0, 7); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, r, r * 1.15, 0, 0, 7); ctx.fill();
    ctx.fillStyle = shine; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.45, r * 0.25, r * 0.35, -0.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#1d2340'; tri(x, y + r * 1.1, 3, 4);
  }
  function drawCrow(c) {
    const x = Math.round(c.x), y = Math.round(c.y), flap = Math.sin(time * 14 + c.t) * 6;
    ctx.fillStyle = '#1d2340';
    ctx.beginPath(); ctx.ellipse(x, y, 10, 7, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 2, y); ctx.lineTo(x + 8, y - 8 - flap); ctx.lineTo(x + 12, y - 2); ctx.fill();
    ctx.fillStyle = '#ffb703'; tri2(x - 10, y - 1);
    ctx.fillStyle = '#fff'; ctx.fillRect(x - 6, y - 4, 2, 2);
  }
  function tri2(x, y) { ctx.beginPath(); ctx.moveTo(x, y - 3); ctx.lineTo(x - 7, y); ctx.lineTo(x, y + 3); ctx.fill(); }
  function drawRabbit() {
    if (state === 'over') return;                     // it fell off the screen
    const x = rab.x, y = rab.y;
    const blink = invul > 0 && Math.floor(invul * 10) % 2 === 0;
    ctx.save(); ctx.translate(x, y);
    ctx.rotate(state === 'dying' ? rab.spin : rab.tilt);
    if (!blink) {
      // balloons (one per life; the spares float behind)
      const alive = state === 'dying' ? 0 : Math.max(lives, 1);
      for (let i = alive - 1; i >= 0; i--) {
        const bx = 2 + (i === 0 ? 0 : (i === 1 ? -15 : 15)), by = -44 - (i ? 6 : 0) + Math.sin(time * 3 + i) * 1.5;
        const r = i === 0 ? 12 + rab.puff * 2 : 10;
        ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(6, -9); ctx.quadraticCurveTo((4 + bx) / 2 + 3, (by - 6) / 2, bx, by + r * 1.15); ctx.stroke();
        balloon(bx, by, r, i === 0 ? '#ff5d73' : '#ff8fab', '#ffd1dc');
      }
      if (sheet.complete && sheet.naturalWidth) {
        const fr = state === 'dying' ? 1 : (holding ? 1 : Math.floor(time * 4) % 2 ? 0 : 2);
        ctx.drawImage(sheet, fr * 32, 64, 32, 32, -24, -24, 48, 48);   // third row = facing right
      } else { ctx.fillStyle = '#8ec5ff'; ctx.fillRect(-15, -18, 30, 36); }
    }
    ctx.restore();
  }
  function drawPaused() {
    ctx.fillStyle = 'rgba(10,12,18,.55)'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(T('bl.paused'), W / 2, H / 2);
  }
  function drawBestFlag() {
    if (bestM < 30 || (state !== 'play' && state !== 'ready')) return;
    const x = Math.round(rab.x + bestM * 20 - dist);
    if (x < -30 || x > W + 30) return;
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    for (let y = 30; y < GROUND; y += 12) ctx.fillRect(x - 1, y, 2, 7);
    ctx.fillStyle = '#1d2340'; ctx.fillRect(x - 1, 30, 3, 24);
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.moveTo(x + 2, 30); ctx.lineTo(x + 40, 38); ctx.lineTo(x + 2, 46); ctx.fill();
    ctx.fillStyle = '#1d2340'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(T('bl.bestFlag'), x + 5, 41);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif'; ctx.fillText(bestM + 'm', x + 4, 60);
  }
  function drawCrowWarnings() {                        // a blinking "!" at the right edge before a crow flies in
    for (const c of crows) {
      if (c.x < W + 8) continue;
      if (Math.floor(time * 8) % 2) continue;
      const y = Math.round(c.base);
      ctx.fillStyle = '#1d2340'; ctx.beginPath(); ctx.arc(W - 16, y, 11, 0, 7); ctx.fill();
      ctx.fillStyle = '#ff5d5d'; ctx.beginPath(); ctx.arc(W - 16, y, 9, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', W - 16, y + 5);
    }
  }
  function drawReadyHint() {
    const p = 1 + Math.sin(time * 6) * 0.06, y = Math.min(H * 0.45 + 70, GROUND - 40);
    ctx.save(); ctx.translate(W / 2, y); ctx.scale(p, p);
    ctx.textAlign = 'center'; ctx.font = 'bold 22px sans-serif';
    ctx.lineWidth = 5; ctx.strokeStyle = '#1d2340'; ctx.strokeText('👆 ' + T('bl.tapStart'), 0, 0);
    ctx.fillStyle = '#ffd166'; ctx.fillText('👆 ' + T('bl.tapStart'), 0, 0);
    ctx.restore();
    ctx.textAlign = 'center'; ctx.font = 'bold 13px sans-serif'; ctx.lineWidth = 4; ctx.strokeStyle = '#1d2340';
    ctx.strokeText(T('bl.tapSub'), W / 2, y + 24); ctx.fillStyle = '#fff'; ctx.fillText(T('bl.tapSub'), W / 2, y + 24);
  }
  function draw() {
    ctx.setTransform(K, 0, 0, K, 0, 0); ctx.imageSmoothingEnabled = false;
    ctx.save(); fx.camera(ctx, W, H);
    drawBack();
    for (const o of obs) drawObstacle(o);
    drawGround();
    for (const it of items) drawItem(it);
    drawBestFlag();
    for (const c of crows) drawCrow(c);
    drawCrowWarnings();
    drawRabbit();
    fx.drawWorld(ctx);
    ctx.restore();
    fx.drawScreen(ctx, W, H);
    if (state === 'paused') drawPaused();
    if (state === 'ready') drawReadyHint();
  }

  // ---------- main loop ----------
  let last = performance.now();
  function frame(now) {
    const real = clamp((now - last) / 1000, 0, 0.033); last = now;
    fx.update(real);
    if (!fx.frozen()) step(real * fx.speed());
    draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ---------- buttons ----------
  const showBest = () => { $('menuBest').textContent = best; };
  showBest();
  $('startBtn').onclick = start;
  $('againBtn').onclick = start;
  $('menuBtn').onclick = () => { $('result').hidden = true; $('menu').hidden = false; state = 'menu'; reset(); showBest(); };
  VALPTouch.exitButton({ ask: () => state === 'play' && meters() > 50 });
  // test hook: lets an automatic check drive the game (no effect for players)
  window.__balloon = { get state() { return state; }, get score() { return score(); }, get rab() { return rab; }, get obs() { return obs; }, get lives() { return lives; }, start, hit, step, setHold: h => { holding = h; } };
})();
