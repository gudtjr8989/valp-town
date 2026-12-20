// VALP Town - Snow Slope (ski.html), a solo winter downhill game (2026-12-20).
//
//   Ski down an endless snowy mountain. Hold the left / right side of the screen (or ← →) to turn; let go and the
//   skier straightens out by itself. Going straight down is fastest, a sharp turn slows you down.
//   Flags: go between the two poles for points. Flags in a row build a streak (x2, x3 ... up to x5). Missing one breaks it.
//   Obstacles: trees, rocks and snowmen knock you over (3 hearts). Bumps slow you down, ice makes turning hard.
//   Ramps: hit one to fly. Tap (Space / ↑) in the air to spin: 360, 720, 1080 ... Land in the middle of a spin = wipeout.
//   Snowflakes: +20 each. The mountain gets faster and the flags get narrower the further you go.
//   Score = metres + flag points + trick points + snowflakes. Best: 'valp_best_ski'. Skier: 'valp_ski_char'. Mute: 'valp_ski_mute'.
(() => {
  const L = window.VALPLang;
  // Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
  VALPLang.add({ vi: {
      'sk.title': '⛷️ Dốc Tuyết', 'sk.start': '▶ Bắt đầu', 'sk.back': 'Về làng', 'sk.arcade': '🕹️ Khu trò chơi', 'sk.feedback': '💬 Góp ý',
      'sk.intro': 'Trượt xuống núi càng xa càng tốt! <b>Giữ bên trái hoặc bên phải</b> màn hình để rẽ. Bàn phím: ← →.',
      'sk.tips': 'Đi <b>giữa hai lá cờ</b> để ghi điểm (liên tiếp = thưởng). Né cây, đá và người tuyết. Lao lên <b>dốc nhảy</b> rồi <b>chạm</b> trên không (Space / ↑) để xoay, nhưng phải xoay xong trước khi tiếp đất!',
      'sk.pick': 'Ai sẽ trượt?', 'sk.best': 'Kỷ lục', 'sk.dist': 'Quãng đường', 'sk.gates': 'Số cờ đã qua', 'sk.combo': 'Chuỗi cờ dài nhất', 'sk.trick': 'Pha nhào lộn hay nhất',
      'sk.again': 'Chơi lại', 'sk.menu': 'Menu', 'sk.newBest': '🎉 Kỷ lục mới!', 'sk.over': 'Hết tim rồi!',
      'sk.hold': 'Giữ trái / phải để rẽ', 'sk.tapAir': 'CHẠM = XOAY!', 'sk.miss': 'Trượt cờ!', 'sk.wipe': 'Ngã rồi!', 'sk.ouch': 'Ái!',
      'sk.ramp': 'Dốc nhảy phía trước!', 'sk.land': 'Tiếp đất đẹp', 'sk.big': 'Bay cao quá!', 'sk.faster': 'Nhanh hơn!', 'sk.go': 'ĐI!',
      'sk.perfect': 'Hoàn hảo!', 'sk.tuck': 'Giữ CẢ HAI bên (hoặc ↓) để cúi người và đi nhanh hơn', 'sk.how': '❓ Cách chơi', 'sk.ok': 'Hiểu rồi!',
      'sk.h1': '<b>Giữ</b> bên trái hoặc bên phải để rẽ. Thả tay để đi thẳng.', 'sk.h2': 'Trượt <b>giữa hai lá cờ</b>. Liên tiếp = x2, x3 ... x5!',
      'sk.h3': 'Bay khỏi <b>dốc nhảy</b>, rồi <b>chạm</b> để xoay. Xoay xong trước khi tiếp đất!', 'sk.h4': 'Giữ <b>cả hai bên</b> để cúi người và đi nhanh hơn. Né cây, đá và người tuyết.',
      'sk.next': 'Đi qua!', 'sk.tapNow': 'CHẠM!'
    } });
  L.add({
    en: {
      'sk.title': '⛷️ Snow Slope', 'sk.start': '▶ Start', 'sk.back': 'Back to town', 'sk.arcade': '🕹️ Arcade', 'sk.feedback': '💬 Feedback',
      'sk.intro': 'Ski down the mountain as far as you can! <b>Hold the left or right side</b> of the screen to turn. Keyboard: ← →.',
      'sk.tips': 'Go <b>between the flags</b> for points (in a row = bonus). Dodge trees, rocks and snowmen. Hit a <b>ramp</b> and <b>tap</b> in the air (Space / ↑) to spin, but finish the spin before you land!',
      'sk.pick': 'Who skis?', 'sk.best': 'Best', 'sk.dist': 'Distance', 'sk.gates': 'Flags passed', 'sk.combo': 'Best flag streak', 'sk.trick': 'Best trick',
      'sk.again': 'Play again', 'sk.menu': 'Menu', 'sk.newBest': '🎉 New best score!', 'sk.over': 'Out of hearts!',
      'sk.hold': 'Hold left / right to turn', 'sk.tapAir': 'TAP = SPIN!', 'sk.miss': 'Missed!', 'sk.wipe': 'Wipeout!', 'sk.ouch': 'Ouch!',
      'sk.ramp': 'Ramp ahead!', 'sk.land': 'Nice landing', 'sk.big': 'Big air!', 'sk.faster': 'Faster!', 'sk.go': 'GO!',
      'sk.perfect': 'Perfect!', 'sk.tuck': 'Hold BOTH sides (or ↓) to crouch and go faster', 'sk.how': '❓ How to play', 'sk.ok': 'Got it!',
      'sk.h1': '<b>Hold</b> the left or right side to turn. Let go to go straight.', 'sk.h2': 'Ski <b>between the two flags</b>. In a row = x2, x3 ... x5!',
      'sk.h3': 'Fly off a <b>ramp</b>, then <b>tap</b> to spin. Finish before you land!', 'sk.h4': 'Hold <b>both sides</b> to crouch and go faster. Dodge trees, rocks and snowmen.',
      'sk.next': 'Go through!', 'sk.tapNow': 'TAP!'
    },
    ko: {
      'sk.title': '⛷️ 눈썰매 스키', 'sk.start': '▶ 시작', 'sk.back': '마을로', 'sk.arcade': '🕹️ 오락실', 'sk.feedback': '💬 의견',
      'sk.intro': '눈 덮인 산을 최대한 멀리 내려가요! 화면 <b>왼쪽이나 오른쪽을 누르고 있으면</b> 방향을 틀어요. 키보드는 ← →.',
      'sk.tips': '<b>깃발 사이</b>로 지나가면 점수 (연속이면 보너스!). 나무, 바위, 눈사람은 피해요. <b>점프대</b>에서 날아오르면 공중에서 <b>탭</b>(스페이스 / ↑)해서 회전! 단, 착지 전에 회전을 끝내야 해요.',
      'sk.pick': '누가 탈까요?', 'sk.best': '최고 기록', 'sk.dist': '내려온 거리', 'sk.gates': '통과한 깃발', 'sk.combo': '최고 연속 깃발', 'sk.trick': '최고 묘기',
      'sk.again': '다시 하기', 'sk.menu': '메뉴', 'sk.newBest': '🎉 최고 기록 달성!', 'sk.over': '하트를 다 썼어요!',
      'sk.hold': '왼쪽 / 오른쪽을 꾹 눌러서 회전', 'sk.tapAir': '탭 = 빙글!', 'sk.miss': '놓쳤어요!', 'sk.wipe': '착지 실패!', 'sk.ouch': '꽈당!',
      'sk.ramp': '점프대!', 'sk.land': '착지 성공', 'sk.big': '높이 날았다!', 'sk.faster': '더 빨라져요!', 'sk.go': '출발!',
      'sk.perfect': '완벽해요!', 'sk.tuck': '양쪽을 같이 누르면(↓) 웅크려서 더 빨라요', 'sk.how': '❓ 하는 방법', 'sk.ok': '알겠어요!',
      'sk.h1': '화면 왼쪽이나 오른쪽을 <b>꾹 누르면</b> 방향을 틀어요. 손을 떼면 똑바로!', 'sk.h2': '<b>두 깃발 사이</b>로 지나가요. 연속이면 x2, x3 ... x5!',
      'sk.h3': '<b>점프대</b>에서 날면 <b>탭</b>해서 빙글! 땅에 닿기 전에 끝내요.', 'sk.h4': '<b>양쪽을 같이</b> 누르면 웅크려서 더 빨라요. 나무, 바위, 눈사람은 피해요.',
      'sk.next': '여기로!', 'sk.tapNow': '탭!'
    }
  });
  const t = (k, v) => L.t(k, v);

  // ---------- setup ----------
  const W = 360, H = 600, RES = 2, PY = 190, EDGE = 26, PX_PER_M = 20;
  const cv = document.getElementById('game'), ctx = cv.getContext('2d');
  cv.width = W * RES; cv.height = H * RES;
  const fx = VALPFx.create();
  const BEST_KEY = 'valp_best_ski', CHAR_KEY = 'valp_ski_char', MUTE_KEY = 'valp_ski_mute', TUT_KEY = 'valp_ski_tut', TRICK_KEY = 'valp_ski_tricked';
  const $ = id => document.getElementById(id);
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const getBest = () => +lsGet(BEST_KEY) || 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pick = a => a[Math.floor(Math.random() * a.length)];

  const CHARS = ['fruckee', 'blue_rabbit', 'hohoia', 'gaebulbul', 'dont_sleeping', 'jummy1', 'jummy2', 'tamgu', 'little_ghost', 'dunkin'];
  const sheets = {};
  CHARS.forEach(n => { const im = new Image(); im.src = `images/character/${n}_walk.png`; sheets[n] = im; });
  let charName = CHARS.includes(lsGet(CHAR_KEY)) ? lsGet(CHAR_KEY) : 'fruckee';

  function fit() { VALPTouch.place(cv, W, H, { pad: false }); }
  addEventListener('resize', fit); fit();
  VALPTouch.exitButton({ ask: () => G && G.on });

  // ---------- sound (made in code, no files) ----------
  let ac = null, muted = lsGet(MUTE_KEY) === '1';
  const soundBtn = $('soundBtn');
  const paintSound = () => { soundBtn.textContent = muted ? '🔇' : '🔊'; };
  paintSound();
  soundBtn.onclick = e => { e.stopPropagation(); muted = !muted; lsSet(MUTE_KEY, muted ? '1' : '0'); paintSound(); soundBtn.blur(); if (muted) windOff(); else if (G && G.on) windOn(); };
  function tone(f0, f1, dur, type = 'square', vol = 0.1, delay = 0) {
    if (muted) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + delay;
      o.type = type; o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), s + dur);
      g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(0.001, s + dur);
      o.connect(g); g.connect(ac.destination); o.start(s); o.stop(s + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  // wind + snow hiss while skiing: filtered noise, louder when fast or carving
  let wind = null;
  function windOn() {
    if (muted || wind) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const len = ac.sampleRate * 2, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
      const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = 0.8;
      const g = ac.createGain(); g.gain.value = 0;
      src.connect(f); f.connect(g); g.connect(ac.destination); src.start();
      wind = { src, f, g };
    } catch (e) { wind = null; }
  }
  function windSet(vol, freq) {
    if (!wind) return;
    const now = ac.currentTime;
    wind.g.gain.setTargetAtTime(muted ? 0 : vol, now, 0.08);
    wind.f.frequency.setTargetAtTime(freq, now, 0.08);
  }
  function windOff() { if (!wind) return; try { wind.g.gain.setTargetAtTime(0, ac.currentTime, 0.05); const w = wind; setTimeout(() => { try { w.src.stop(); } catch (e) { /* */ } }, 300); } catch (e) { /* */ } wind = null; }
  const SND = {
    gate: n => { const f = 660 * Math.pow(1.12, Math.min(n, 6)); tone(f, f * 1.5, 0.08, 'square', 0.06); tone(f * 1.5, f * 2, 0.09, 'square', 0.05, 0.07); },
    miss: () => tone(300, 180, 0.18, 'triangle', 0.07),
    flake: () => { tone(1320, 1760, 0.06, 'triangle', 0.06); tone(1760, 2200, 0.07, 'triangle', 0.05, 0.05); },
    ramp: () => tone(220, 660, 0.25, 'triangle', 0.08),
    spin: () => tone(500, 1100, 0.16, 'sine', 0.06),
    land: () => { tone(140, 70, 0.12, 'square', 0.08); },
    trick: n => [523, 659, 784, 1047, 1319].slice(0, 2 + Math.min(3, n)).forEach((f, i) => tone(f, f, 0.1, 'square', 0.05, i * 0.07)),
    crash: () => { tone(220, 60, 0.3, 'sawtooth', 0.12); tone(120, 40, 0.35, 'square', 0.07, 0.05); },
    bump: () => tone(180, 120, 0.08, 'triangle', 0.06),
    perfect: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, f * 1.02, 0.12, 'triangle', 0.06, 0.25 + i * 0.06)),
    whoosh: () => tone(900, 300, 0.2, 'sine', 0.05)
  };

  // ---------- the mountain ----------
  //   gates: { y, cx, w, flag (color), done }   ramps: { y, x, w, done }
  //   things: { y, x, kind: 'tree'|'rock'|'snowman'|'bump'|'ice'|'flake', r, hit }
  let gates = [], ramps = [], things = [], genY = 0, lastCx = W / 2, gateNo = 0;
  const GATE_GAP = 430;
  const SOLID = { tree: 11, rock: 9, snowman: 10 };
  function freeAt(x, y, r) {
    for (const g of gates) if (Math.abs(g.y - y) < 46 && x > g.cx - g.w / 2 - 22 && x < g.cx + g.w / 2 + 22) return false;
    for (const rp of ramps) if (y > rp.y - 70 && y < rp.y + rp.land && Math.abs(x - rp.x) < rp.w / 2 + 34) return false;
    for (const o of things) if (Math.abs(o.y - y) < r + o.r + 14 && Math.abs(o.x - x) < r + o.r + 14) return false;
    return true;
  }
  function genSegment() {
    const y0 = genY, d = Math.min(1, y0 / (PX_PER_M * 2500));   // 0 at the top, 1 after 2.5 km
    // a pair of flags
    const reach = 90 + 60 * (1 - d);
    const cx = clamp(lastCx + rnd(-reach, reach), 80, W - 80);
    const w = Math.round(130 - 50 * d);
    gateNo++;
    gates.push({ y: y0 + GATE_GAP, cx, w, flag: gateNo % 2 ? '#e0483e' : '#3b82f6', done: false });
    lastCx = cx;
    // sometimes a ramp halfway to the next flags
    if (y0 > 1200 && (gateNo % 3 === 0 || Math.random() < 0.12)) {
      const rx = clamp((cx + lastCx) / 2 + rnd(-70, 70), 70, W - 70);
      ramps.push({ y: y0 + GATE_GAP * 0.48, x: rx, w: 64, land: 380, done: false });
    }
    // trees, rocks, snowmen, bumps, ice, snowflakes
    const n = Math.round(2 + d * 5 + Math.random() * 2);
    for (let i = 0; i < n; i++) {
      const kind = pick(['tree', 'tree', 'tree', 'rock', 'rock', 'snowman', 'bump', 'bump', 'ice']);
      const r = kind === 'bump' ? 14 : kind === 'ice' ? 26 : SOLID[kind];
      for (let tries = 0; tries < 8; tries++) {
        const x = rnd(EDGE + 14, W - EDGE - 14), y = y0 + rnd(40, GATE_GAP);
        if (y0 === 0 && y < 360) continue;   // a clear start
        if (freeAt(x, y, r)) { things.push({ x, y, kind, r }); break; }
      }
    }
    const flakes = Math.random() < 0.6 ? 1 + Math.floor(Math.random() * 3) : 0;
    const fx0 = rnd(EDGE + 30, W - EDGE - 30), fy0 = y0 + rnd(60, GATE_GAP - 120);
    for (let i = 0; i < flakes; i++) { const x = clamp(fx0 + i * rnd(-28, 28), EDGE + 16, W - EDGE - 16), y = fy0 + i * 34; if (freeAt(x, y, 8)) things.push({ x, y, kind: 'flake', r: 8 }); }
    genY += GATE_GAP;
  }

  // ---------- game state ----------
  let G = null, clock = 0;
  function newGame() {
    gates = []; ramps = []; things = []; genY = 0; lastCx = W / 2; gateNo = 0;
    while (genY < H * 2) genSegment();
    G = {
      on: false, over: false, x: W / 2, y: 0, a: 0, v: 90, time: 0,
      air: 0, airT: 0, airH: 0, spin: 0, spins: 0, crashT: 0, inv: 0, hearts: 3, crashWhy: '',
      gates: 0, missed: 0, combo: 0, bestCombo: 0, gatePts: 0, trickPts: 0, bestTrick: 0, flakes: 0,
      trail: [], ice: 0, nextFaster: 500, hold: 0, tuck: 0, sprayT: 0, firstRampSlow: lsGet(TRICK_KEY) !== '1'
    };
  }
  const metres = () => Math.floor(G.y / PX_PER_M);
  const score = () => metres() + G.gatePts + G.trickPts + G.flakes * 20;

  // input: steer = -1 | 0 | 1
  const keys = { l: 0, r: 0, d: 0 };
  const touches = new Map();
  function steer() {
    let l = keys.l, r = keys.r;
    touches.forEach(side => { if (side < 0) l = 1; else r = 1; });
    return (r ? 1 : 0) - (l ? 1 : 0);
  }
  function tucking() {   // both sides held, or ↓
    if (keys.d) return true;
    let l = 0, r = 0; touches.forEach(side => { if (side < 0) l = 1; else r = 1; });
    return (l && r) || (keys.l && keys.r);
  }
  function trySpin() {
    if (!G || !G.on || G.air <= 0) return;
    if (G.spins - G.spin > 0.6) return;            // one spin queued at a time
    G.spins = Math.floor(G.spin + 0.5) + 1;
    SND.spin(); VALPTouch.buzz(10);
  }

  function crash(why) {
    if (G.crashT > 0 || G.inv > 0) return;
    G.crashT = 0.9; G.hearts--; G.crashWhy = why; G.combo = 0; G.v = Math.min(G.v, 70); G.air = 0; G.spin = G.spins = 0;
    SND.crash(); fx.shake(8, 0.35); VALPTouch.buzz(120);
    fx.burst(G.x, G.y, 'heavy', '#ffffff');
    fx.sparks(G.x, G.y, { n: 18, colors: ['#ffffff', '#d6ecff'], speed: 170, up: true });
    fx.text(G.x, G.y - 40, why === 'wipe' ? t('sk.wipe') : t('sk.ouch'), { color: '#ff7b54', size: 18 });
  }
  function land() {
    const turns = Math.round(G.spin);
    const left = Math.abs(G.spin - Math.round(G.spin));
    G.air = 0;
    if (left > 0.16 || G.spins - G.spin > 0.16) { G.spin = G.spins = 0; crash('wipe'); return; }
    SND.land(); fx.dust(G.x, G.y + 4, { n: 8, color: '#ffffff' }); fx.shake(3, 0.15);
    let pts = Math.round(G.airT * 40);
    let label = G.airT > 1.25 ? t('sk.big') : t('sk.land');
    if (turns > 0) {
      const table = [0, 150, 400, 800, 1300, 2000];
      pts += table[Math.min(turns, 5)] + Math.max(0, turns - 5) * 800;
      label = (turns * 360) + '!';
      SND.trick(turns); fx.zoom(0.05, 0.25, G.x, G.y);
      fx.sparks(G.x, G.y - 20, { n: 14 + turns * 6, colors: ['#ffd166', '#ffffff', '#9bd7ff'], speed: 200, up: true });
      G.bestTrick = Math.max(G.bestTrick, turns * 360);
      lsSet(TRICK_KEY, '1'); G.firstRampSlow = false;
      if (left < 0.05) {   // landed right on the line: +50 %
        pts = Math.round(pts * 1.5); label = t('sk.perfect') + ' ' + label;
        SND.perfect(); fx.flash('#fff3c4', 0.12, 0.25); fx.ring(G.x, G.y, { color: '#ffd166', r: 40 });
      }
    }
    G.trickPts += pts;
    fx.text(clamp(G.x, 110, W - 110), G.y - 50, `${label} +${pts}`, { color: turns ? '#ffd166' : '#ffffff', size: turns ? 20 : 15, life: 1.2 });
    G.spin = G.spins = 0;
  }

  function update(dt) {
    G.time += dt;
    while (genY < G.y + H * 1.6) genSegment();
    const cut = G.y - PY - 120;
    if (gates.length && gates[0].y < cut) gates = gates.filter(g => g.y >= cut);
    if (ramps.length && ramps[0].y < cut - 400) ramps = ramps.filter(r => r.y >= cut - 400);
    if (things.length > 80) things = things.filter(o => o.y >= cut);

    const dist = G.y / PX_PER_M;
    const vmax = 230 + Math.min(330, dist * 0.2);
    if (dist > G.nextFaster) { G.nextFaster += 500; fx.text(W / 2, G.y - PY + 110, '⚡ ' + t('sk.faster'), { color: '#9bd7ff', size: 18, life: 1.2 }); }

    if (G.crashT > 0) {
      G.crashT -= dt;
      G.v = Math.max(0, G.v - 200 * dt);
      G.y += G.v * dt;
      if (G.crashT <= 0) {
        if (G.hearts <= 0) { G.on = false; G.over = true; windOff(); setTimeout(finish, 350); return; }
        G.inv = 1.6; G.a = 0; G.v = 120;
      }
      return;
    }
    if (G.inv > 0) G.inv -= dt;

    const s = steer();
    if (G.air > 0) {
      // flying: a little steering, spins
      G.a += s * 0.9 * dt; G.a = clamp(G.a, -0.9, 0.9);
      if (G.spin < G.spins) G.spin = Math.min(G.spins, G.spin + 2.3 * dt);
      G.air -= dt;
      G.x += G.v * Math.sin(G.a) * dt; G.y += G.v * Math.cos(G.a) * dt;
      G.x = clamp(G.x, EDGE, W - EDGE);
      if (G.air <= 0) land();
    } else {
      const grip = G.ice > 0 ? 0.3 : 1;
      if (G.ice > 0) G.ice -= dt;
      const tuck = tucking();
      G.tuck += ((tuck ? 1 : 0) - G.tuck) * Math.min(1, dt * 8);
      // turning builds up over ~0.25 s, so a quick tap is a small nudge and a hold is a full carve
      G.hold = s && !tuck ? Math.min(1, G.hold + dt * 4) : 0;
      if (s && !tuck) G.a += s * (1.3 + 2.2 * G.hold) * grip * dt;
      else G.a -= G.a * Math.min(1, dt * (tuck ? 4 : 2.4) * grip);
      G.a = clamp(G.a, -1.2, 1.2);
      const target = vmax * (1 + 0.2 * G.tuck) * Math.pow(Math.cos(G.a), 1.6);
      // snow spray from the skis when carving fast
      G.sprayT -= dt;
      if (Math.abs(G.a) > 0.35 && G.v > 140 && G.sprayT <= 0 && s) {
        G.sprayT = 0.05;
        const side = G.a > 0 ? -1 : 1;
        fx.sparks(G.x + side * 6, G.y + 8, { n: 3, colors: ['#ffffff', '#e2f0ff'], speed: 60 + G.v * 0.25, life: 0.35, size: 2.5, gravity: 120 });
      }
      G.v += (target - G.v) * dt * (target > G.v ? 0.75 : 1.6);
      G.x += G.v * Math.sin(G.a) * dt; G.y += G.v * Math.cos(G.a) * dt;
      if (G.x < EDGE || G.x > W - EDGE) {   // the tree wall at the side: bounce back in
        G.x = clamp(G.x, EDGE, W - EDGE); G.a = -G.a * 0.3; G.v *= 0.7; SND.bump(); fx.shake(3, 0.15);
      }
      // ski tracks
      const lp = G.trail[G.trail.length - 1];
      if (!lp || G.y - lp.y > 6) { G.trail.push({ x: G.x, y: G.y, a: G.a }); if (G.trail.length > 140) G.trail.shift(); }
      // ramps
      for (const rp of ramps) {
        if (rp.done || Math.abs(G.y - rp.y) > 8 || Math.abs(G.x - rp.x) > rp.w / 2) continue;
        rp.done = true;
        G.airT = G.air = 0.75 + G.v / 650; G.airH = 34 + G.v / 9; G.spin = G.spins = 0;
        G.trail.push({ x: G.x, y: G.y, a: G.a, gap: true });
        SND.ramp(); SND.whoosh(); fx.dust(G.x, G.y, { n: 6, color: '#ffffff' });
        if (G.firstRampSlow) { G.firstRampSlow = false; fx.slowmo(0.35, 0.9); }
      }
      // things
      for (const o of things) {
        if (o.hit || Math.abs(o.y - G.y) > o.r + 8 || Math.abs(o.x - G.x) > o.r + 8) continue;
        if (Math.hypot(o.x - G.x, (o.y - G.y) * (o.kind === 'ice' ? 2.4 : 1)) > o.r + 5) continue;
        if (o.kind === 'flake') { o.hit = true; G.flakes++; SND.flake(); fx.text(o.x, o.y - 12, '❄ +20', { color: '#9bd7ff', size: 14 }); fx.sparks(o.x, o.y, { n: 8, colors: ['#ffffff', '#9bd7ff'] }); }
        else if (o.kind === 'bump') { o.hit = true; G.v *= 0.62; SND.bump(); fx.dust(G.x, G.y, { n: 6, color: '#ffffff' }); fx.shake(2, 0.12); }
        else if (o.kind === 'ice') { if (G.ice <= 0) fx.sparks(G.x, G.y, { n: 5, colors: ['#d6f3ff'] }); G.ice = 0.5; }
        else if (G.inv <= 0) { o.hit = true; crash(o.kind); return; }
      }
    }
    // flags (also while flying)
    for (const g of gates) {
      if (g.done || G.y < g.y) continue;
      g.done = true;
      if (Math.abs(G.x - g.cx) < g.w / 2) {
        G.gates++; G.combo++; G.bestCombo = Math.max(G.bestCombo, G.combo);
        const mult = Math.min(5, G.combo), pts = 50 * mult;
        G.gatePts += pts; SND.gate(G.combo);
        fx.text(clamp(g.cx, 60, W - 60), g.y - 20, mult > 1 ? `+${pts} x${mult}` : `+${pts}`, { color: mult > 1 ? '#ffd166' : '#ffffff', size: 15 + mult });
        fx.ring(g.cx, g.y, { color: g.flag, r: g.w / 2 }); g.wig = 1;
        if (G.combo === 5) { fx.flash('#ffe9a8', 0.15, 0.3); fx.text(W / 2, G.y - 90, '🔥 x5!', { color: '#ffd166', size: 24, life: 1.2 }); }
      } else {
        G.missed++; if (G.combo >= 3) fx.shake(3, 0.2);
        G.combo = 0; SND.miss();
        fx.text(g.cx, g.y - 20, t('sk.miss'), { color: '#ff7b54', size: 15 });
      }
    }
    for (const g of gates) if (g.wig > 0) g.wig = Math.max(0, g.wig - dt * 1.6);
  }

  // ---------- drawing ----------
  const camY = () => G.y - PY;
  const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  function drawSnow(c) {
    c.fillStyle = '#eef6ff'; c.fillRect(0, 0, W, H);
    const cy = camY(), cell = 46, r0 = Math.floor(cy / cell);
    for (let r = r0; r < r0 + H / cell + 2; r++) {
      for (let k = 0; k < 8; k++) {
        const hx = hash(r, k), hy = hash(k + 99, r);
        const x = hx * W, y = r * cell + hy * cell - cy;
        c.fillStyle = k % 3 ? 'rgba(160,190,225,.28)' : 'rgba(255,255,255,.9)';
        c.fillRect(x, y, k % 3 ? 6 : 3, k % 3 ? 2 : 2);
      }
    }
    // side forest
    const tr = 36, t0 = Math.floor(cy / tr) - 1;
    for (let i = t0; i < t0 + H / tr + 3; i++) {
      const y = i * tr - cy;
      tree(c, 8 + hash(i, 1) * 10, y, 0.9 + hash(i, 2) * 0.3);
      tree(c, W - 8 - hash(i, 3) * 10, y + 14, 0.9 + hash(i, 4) * 0.3);
    }
  }
  function tree(c, x, y, s = 1) {
    c.fillStyle = 'rgba(40,60,90,.18)'; c.beginPath(); c.ellipse(x + 4, y + 2, 11 * s, 4 * s, 0, 0, 7); c.fill();
    c.fillStyle = '#6b4226'; c.fillRect(x - 2 * s, y - 6 * s, 4 * s, 7 * s);
    const tiers = [[-6, 13], [-15, 11], [-23, 8]];
    tiers.forEach(([dy, hw], i) => {
      c.fillStyle = i % 2 ? '#2f8f4e' : '#237a42';
      c.beginPath(); c.moveTo(x - hw * s, y + dy * s); c.lineTo(x + hw * s, y + dy * s); c.lineTo(x, y + (dy - 14) * s); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 4 * s, y + (dy - 10) * s); c.lineTo(x + 4 * s, y + (dy - 10) * s); c.lineTo(x, y + (dy - 14) * s); c.closePath(); c.fill();
    });
  }
  function drawThing(c, o, y) {
    const x = o.x;
    if (o.kind === 'tree') tree(c, x, y + 6, 1);
    else if (o.kind === 'rock') {
      c.fillStyle = 'rgba(40,60,90,.18)'; c.beginPath(); c.ellipse(x + 3, y + 5, 12, 4, 0, 0, 7); c.fill();
      c.fillStyle = '#7d8597'; c.beginPath(); c.moveTo(x - 11, y + 5); c.lineTo(x - 7, y - 6); c.lineTo(x + 2, y - 9); c.lineTo(x + 11, y - 2); c.lineTo(x + 10, y + 5); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; c.fillRect(x - 5, y - 8, 8, 3);
      c.fillStyle = '#5c6373'; c.fillRect(x + 3, y - 1, 6, 5);
    } else if (o.kind === 'snowman') {
      c.fillStyle = 'rgba(40,60,90,.18)'; c.beginPath(); c.ellipse(x + 3, y + 7, 11, 4, 0, 0, 7); c.fill();
      c.fillStyle = '#ffffff'; c.strokeStyle = '#b9cbe2'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.arc(x, y - 13, 6.5, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#1f2433'; c.fillRect(x - 3, y - 15, 2, 2); c.fillRect(x + 1, y - 15, 2, 2); c.fillRect(x - 5, y - 23, 10, 3); c.fillRect(x - 3, y - 29, 6, 6);
      c.fillStyle = '#ff922b'; c.fillRect(x, y - 13, 5, 2);
      c.fillStyle = '#e0483e'; c.fillRect(x - 6, y - 8, 12, 2.5);
    } else if (o.kind === 'bump') {
      c.fillStyle = o.hit ? 'rgba(170,195,230,.35)' : 'rgba(170,195,230,.6)'; c.beginPath(); c.ellipse(x, y + 3, 15, 6, 0, 0, 7); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(x - 2, y, 13, 5, 0, 0, 7); c.fill();
    } else if (o.kind === 'ice') {
      c.fillStyle = 'rgba(150,215,255,.55)'; c.beginPath(); c.ellipse(x, y, 28, 11, 0, 0, 7); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 14, y - 3); c.lineTo(x - 4, y - 6); c.moveTo(x + 4, y + 3); c.lineTo(x + 14, y); c.stroke();
    } else if (o.kind === 'flake' && !o.hit) {
      const b = Math.sin(clock * 4 + o.x) * 2;
      c.font = '16px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('❄️', x, y + b);
    }
  }
  function drawGate(c, g, y) {
    const l = g.cx - g.w / 2, r = g.cx + g.w / 2;
    if (!g.done) { c.strokeStyle = 'rgba(80,120,180,.18)'; c.setLineDash([5, 6]); c.lineWidth = 2; c.beginPath(); c.moveTo(l, y); c.lineTo(r, y); c.stroke(); c.setLineDash([]); }
    const wy = g.wig ? Math.sin(g.wig * 26) * 5 * g.wig : 0;
    [l, r].forEach((px, i) => {
      c.fillStyle = 'rgba(40,60,90,.18)'; c.fillRect(px - 1, y - 1, 8, 3);
      c.fillStyle = '#41495c'; c.fillRect(px - 1.5, y - 30, 3, 31);
      c.fillStyle = g.done && !g.wig ? '#a9b4c6' : g.flag;
      c.beginPath(); c.moveTo(px + (i ? -1.5 : 1.5), y - 30); c.lineTo(px + (i ? -17 : 17), y - 24 + wy); c.lineTo(px + (i ? -1.5 : 1.5), y - 17); c.closePath(); c.fill();
    });
    // the first flags of a game: a bouncing arrow shows where to go
    if (!g.done && G.gates + G.missed < 3 && gates.find(x => !x.done) === g) {
      const b = Math.abs(Math.sin(clock * 5)) * 6;
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 13px Galmuri11, monospace';
      c.fillStyle = '#10131b'; c.fillText(t('sk.next'), g.cx + 1, y - 37 - b); c.fillStyle = g.flag; c.fillText(t('sk.next'), g.cx, y - 38 - b);
      c.font = 'bold 16px Galmuri11, monospace'; c.fillText('▼', g.cx, y - 20 - b);
    }
  }
  function drawRamp(c, rp, y) {
    const x = rp.x, w = rp.w;
    c.fillStyle = 'rgba(40,60,90,.2)'; c.fillRect(x - w / 2 + 4, y - 2, w, 8);
    c.fillStyle = '#c98b4b'; c.beginPath(); c.moveTo(x - w / 2, y + 4); c.lineTo(x + w / 2, y + 4); c.lineTo(x + w / 2 - 6, y - 26); c.lineTo(x - w / 2 + 6, y - 26); c.closePath(); c.fill();
    c.fillStyle = '#e8f3ff'; c.beginPath(); c.moveTo(x - w / 2 + 6, y - 26); c.lineTo(x + w / 2 - 6, y - 26); c.lineTo(x + w / 2 - 10, y - 14); c.lineTo(x - w / 2 + 10, y - 14); c.closePath(); c.fill();
    c.fillStyle = '#ffd166'; for (let i = 0; i < 4; i++) c.fillRect(x - w / 2 + 10 + i * (w - 20) / 3 - 3, y - 6, 6, 4);
    c.fillStyle = '#e0483e'; c.fillRect(x - w / 2 - 2, y - 30, 4, 34); c.fillRect(x + w / 2 - 2, y - 30, 4, 34);
  }
  function drawTrail(c) {
    const cy = camY();
    c.strokeStyle = 'rgba(150,180,220,.55)'; c.lineWidth = 1.5;
    for (const off of [-4, 4]) {
      c.beginPath(); let pen = false;
      for (const p of G.trail) {
        if (p.gap) { pen = false; continue; }
        const ox = Math.cos(p.a) * off, x = p.x + ox, y = p.y - cy + 6;
        if (!pen) { c.moveTo(x, y); pen = true; } else c.lineTo(x, y);
      }
      c.stroke();
    }
  }
  function drawSkier(c) {
    const cy = camY(), sx = G.x, sy = G.y - cy;
    let z = 0;
    if (G.air > 0) { const p = 1 - G.air / G.airT; z = 4 * G.airH * p * (1 - p); }
    // shadow
    c.fillStyle = 'rgba(40,60,90,.22)'; c.beginPath(); c.ellipse(sx, sy + 6, 13 - z / 10, 4 - z / 40, 0, 0, 7); c.fill();
    if (G.inv > 0 && Math.floor(G.inv * 10) % 2) return;
    c.save(); c.translate(sx, sy - z);
    if (G.crashT > 0) c.rotate((0.9 - G.crashT) * 9);
    // skis
    const skiA = G.air > 0 ? G.spin * Math.PI * 2 + G.a : -G.a;
    c.save(); c.rotate(skiA * (G.air > 0 ? 1 : 0.9));
    c.strokeStyle = '#e0483e'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-5, -10); c.lineTo(-5, 14); c.moveTo(5, -10); c.lineTo(5, 14); c.stroke();
    c.restore();
    // skier from the walk sheet (row 0 down, 1 left, 2 right, 3 up)
    const S = 40, sheet = sheets[charName];
    let row = 0;
    if (G.air > 0 && G.spins > 0) row = [0, 2, 3, 1][Math.floor(((G.spin % 1) + 1) % 1 * 4)];
    else if (G.a > 0.45) row = 2; else if (G.a < -0.45) row = 1;
    const lean = G.air > 0 ? 0 : clamp(G.a * 0.35, -0.3, 0.3);
    c.rotate(lean);
    const sq = G.air > 0 ? 1 : 1 - 0.18 * G.tuck;   // crouch
    c.scale(1 + (1 - sq) * 0.5, sq);
    if (sheet.complete && sheet.naturalWidth) { c.imageSmoothingEnabled = false; c.drawImage(sheet, 32, row * 32, 32, 32, -S / 2, -S + 6, S, S); }
    // poles (tucked under the arms when crouching)
    c.strokeStyle = '#41495c'; c.lineWidth = 1.5;
    const pt = G.tuck * 8;
    c.beginPath(); c.moveTo(-12, -14); c.lineTo(-15 + pt, 6 - pt); c.moveTo(12, -14); c.lineTo(15 - pt, 6 - pt); c.stroke();
    c.restore();
  }
  function drawHud(c) {
    c.textBaseline = 'top'; c.textAlign = 'left';
    const box = (x, y, w, h) => { c.fillStyle = 'rgba(16,19,27,.55)'; c.fillRect(x, y, w, h); };
    box(54, 8, 252, 30);
    c.font = 'bold 15px Galmuri11, monospace';
    c.fillStyle = '#ff6b6b'; c.fillText('♥'.repeat(Math.max(0, G.hearts)) + '♡'.repeat(Math.max(0, 3 - G.hearts)), 62, 15);
    c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.fillText(metres() + ' m', 170, 15);
    c.fillStyle = '#ffd166'; c.textAlign = 'right'; c.fillText(String(score()), 298, 15);
    if (G.combo > 1) { c.textAlign = 'center'; c.fillStyle = '#ffd166'; c.font = 'bold 14px Galmuri11, monospace'; c.fillText('🚩 x' + Math.min(5, G.combo), W / 2, 44); }
    // speed bar
    const sp = clamp(G.v / 560, 0, 1);
    c.fillStyle = 'rgba(16,19,27,.4)'; c.fillRect(W - 14, 120, 6, 160);
    c.fillStyle = sp > 0.75 ? '#ff7b54' : '#9bd7ff'; c.fillRect(W - 14, 280 - 160 * sp, 6, 160 * sp);
    // ramp ahead arrow
    for (const rp of ramps) {
      const dy = rp.y - G.y;
      if (dy > H - PY - 10 && dy < H - PY + 260) {
        c.textAlign = 'center'; c.font = 'bold 13px Galmuri11, monospace';
        c.globalAlpha = 0.6 + 0.4 * Math.sin(clock * 8); c.fillStyle = '#c96a1b';
        c.fillText('▼ ' + t('sk.ramp'), rp.x, H - 26); c.globalAlpha = 1;
      }
    }
    if (G.air > 0 && G.spins === 0 && fx.speed() < 1) {   // first ramp ever: big TAP over the skier
      const k = 1 + 0.15 * Math.sin(clock * 14);
      c.save(); c.translate(G.x, PY - 80); c.scale(k, k); c.textAlign = 'center'; c.font = 'bold 30px Galmuri11, monospace';
      c.fillStyle = '#10131b'; c.fillText('☝ ' + t('sk.tapNow'), 2, 2); c.fillStyle = '#ffd166'; c.fillText('☝ ' + t('sk.tapNow'), 0, 0); c.restore();
    } else if (G.air > 0 && G.spins === 0) {
      c.textAlign = 'center'; c.font = 'bold 18px Galmuri11, monospace';
      c.fillStyle = '#10131b'; c.fillText('☝ ' + t('sk.tapAir'), W / 2 + 1, 121); c.fillStyle = '#ffd166'; c.fillText('☝ ' + t('sk.tapAir'), W / 2, 120);
    }
    if (G.on && VALPTouch.isTouch && G.time < 6) {   // where to press on a phone
      c.globalAlpha = 0.35 + 0.2 * Math.sin(clock * 4); c.fillStyle = '#3b5b8a'; c.textAlign = 'center'; c.font = 'bold 34px Galmuri11, monospace';
      c.fillText('◀', 40, H - 90); c.fillText('▶', W - 40, H - 90); c.globalAlpha = 1;
    }
    if (G.on && G.time > 9 && G.time < 13 && getBest() < 1500) {
      c.textAlign = 'center'; c.font = 'bold 12px Galmuri11, monospace'; c.fillStyle = 'rgba(16,19,27,.55)'; c.fillRect(20, H - 64, W - 40, 22);
      c.fillStyle = '#ffffff'; c.fillText('⬇ ' + t('sk.tuck'), W / 2, H - 59);
    }
    if (G.on && G.time < 4) {
      c.textAlign = 'center'; c.font = 'bold 14px Galmuri11, monospace';
      c.globalAlpha = 0.6 + 0.4 * Math.sin(clock * 4);
      c.fillStyle = '#10131b'; c.fillText('◀ ' + t('sk.hold') + ' ▶', W / 2 + 1, H - 49); c.fillStyle = '#3b5b8a'; c.fillText('◀ ' + t('sk.hold') + ' ▶', W / 2, H - 50);
      c.globalAlpha = 1;
    }
    // touch side glow
    const s = steer();
    if (s && G.on && VALPTouch.isTouch) {
      const gx = s < 0 ? 0 : W - 30, gr = c.createLinearGradient(s < 0 ? 0 : W, 0, s < 0 ? 30 : W - 30, 0);
      gr.addColorStop(0, 'rgba(155,215,255,.45)'); gr.addColorStop(1, 'rgba(155,215,255,0)');
      c.fillStyle = gr; c.fillRect(gx, 0, 30, H);
    }
  }
  // falling snow (screen space)
  const flakes = Array.from({ length: 40 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: rnd(1, 2.6), v: rnd(20, 50) }));
  function drawFalling(c, dt) {
    const drift = G && G.on ? -(G.v * Math.cos(G.a)) * 0.35 : 0;
    c.fillStyle = 'rgba(255,255,255,.85)';
    for (const f of flakes) {
      f.y += (f.v + drift) * dt; f.x += Math.sin(clock + f.s * 3) * 10 * dt;
      if (f.y < -4) { f.y = H + 4; f.x = Math.random() * W; } if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      c.fillRect(f.x, f.y, f.s, f.s);
    }
  }
  function drawSpeedLines(c) {
    if (!G.on || G.v < 340 || G.crashT > 0) return;
    const k = clamp((G.v - 340) / 220, 0, 1);
    c.strokeStyle = `rgba(150,185,230,${0.15 + 0.35 * k})`; c.lineWidth = 1.5;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const x = hash(i, 7) * W, len = 30 + 50 * k, y = ((hash(i, 9) * H - clock * (600 + 300 * hash(i, 3))) % H + H) % H;
      if (Math.abs(x - G.x) < 40) continue;
      c.moveTo(x, y); c.lineTo(x, y + len);
    }
    c.stroke();
  }
  function draw(dt) {
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    ctx.save(); fx.camera(ctx, W, H);
    drawSnow(ctx);
    const cy = camY();
    // everything sorted by y so the skier goes behind / in front properly
    const list = [];
    for (const o of things) { const y = o.y - cy; if (y > -40 && y < H + 40) list.push([o.y + (o.kind === 'bump' || o.kind === 'ice' ? -1000 : 0), () => drawThing(ctx, o, y)]); }
    for (const g of gates) { const y = g.y - cy; if (y > -40 && y < H + 40) list.push([g.y, () => drawGate(ctx, g, y)]); }
    for (const rp of ramps) { const y = rp.y - cy; if (y > -40 && y < H + 40) list.push([rp.y - 1000, () => drawRamp(ctx, rp, y)]); }
    list.push([-2000, () => drawTrail(ctx)]);
    list.push([G.air > 0 ? 1e9 : G.y, () => drawSkier(ctx)]);
    list.sort((a, b) => a[0] - b[0]).forEach(e => e[1]());
    ctx.save(); ctx.translate(0, -cy); fx.drawWorld(ctx); ctx.restore();
    ctx.restore();
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    drawFalling(ctx, dt);
    drawSpeedLines(ctx);
    drawHud(ctx);
    fx.drawScreen(ctx, W, H);
  }

  // ---------- loop ----------
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    clock += dt;
    fx.update(dt);
    if (G) {
      if (G.on && (!fx.frozen || !fx.frozen())) {   // small steps so fast skiers never pass through a tree
        const gdt = dt * fx.speed();
        const n = Math.max(1, Math.ceil(gdt * Math.max(G.v, 100) / 7));
        for (let i = 0; i < n && G.on; i++) update(gdt / n);
        const carve = G.air > 0 || G.crashT > 0 ? 0 : Math.abs(G.a);
        windSet(G.air > 0 ? 0.02 : 0.025 + 0.06 * clamp(G.v / 560, 0, 1) + 0.05 * carve, 350 + G.v * 1.2 + carve * 900);
      }
      draw(dt);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => { last = performance.now(); touches.clear(); keys.l = keys.r = keys.d = 0; if (document.hidden) windOff(); else if (G && G.on) windOn(); });

  // ---------- input ----------
  addEventListener('pointerdown', e => {
    if (!G || !G.on) return;
    if (e.target.closest && e.target.closest('button, a, .overlay, #vtSet')) return;
    e.preventDefault();
    touches.set(e.pointerId, e.clientX < innerWidth / 2 ? -1 : 1);
    trySpin();
  });
  const up = e => { touches.delete(e.pointerId); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  addEventListener('blur', () => { touches.clear(); keys.l = keys.r = keys.d = 0; });
  addEventListener('keydown', e => {
    const k = e.code;
    if (G && G.on) {
      if (k === 'ArrowLeft' || k === 'KeyA') { keys.l = 1; e.preventDefault(); return; }
      if (k === 'ArrowRight' || k === 'KeyD') { keys.r = 1; e.preventDefault(); return; }
      if (k === 'Space' || k === 'ArrowUp' || k === 'KeyW') { e.preventDefault(); if (!e.repeat) trySpin(); return; }
      if (k === 'ArrowDown' || k === 'KeyS') { keys.d = 1; e.preventDefault(); return; }
    }
    if (k === 'Enter' && !$('how').hidden) { e.preventDefault(); $('howOk').click(); return; }
    if (k === 'Enter' && (!$('menu').hidden || !$('result').hidden)) { e.preventDefault(); start(); }
  });
  addEventListener('keyup', e => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.l = 0;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.r = 0;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.d = 0;
  });

  // ---------- menus ----------
  function buildChars() {
    const box = $('chars'); box.innerHTML = '';
    CHARS.forEach(n => {
      const b = document.createElement('button'); b.type = 'button'; b.className = n === charName ? 'on' : ''; b.title = n;
      const m = document.createElement('canvas'); m.width = 32; m.height = 32; b.appendChild(m);
      const paint = () => { const c = m.getContext('2d'); c.imageSmoothingEnabled = false; c.clearRect(0, 0, 32, 32); c.drawImage(sheets[n], 32, 0, 32, 32, 0, 0, 32, 32); };
      if (sheets[n].complete) paint(); else sheets[n].addEventListener('load', paint);
      b.onclick = () => { charName = n; lsSet(CHAR_KEY, n); box.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); SND.flake(); };
      box.appendChild(b);
    });
  }
  function showMenu() {
    $('bestMenu').textContent = getBest();
    $('result').hidden = true; $('menu').hidden = false;
    buildChars();
  }
  function showHow(then) {
    $('how').hidden = false;
    $('howOk').onclick = () => { lsSet(TUT_KEY, '1'); $('how').hidden = true; if (then) then(); };
  }
  $('howBtn').onclick = () => showHow(null);
  let starting = false;
  async function start() {
    if (starting) return;
    if (lsGet(TUT_KEY) !== '1') { $('menu').hidden = true; showHow(start); return; }
    starting = true;
    $('menu').hidden = true; $('result').hidden = true;
    newGame(); fx.clear(); touches.clear(); keys.l = keys.r = 0;
    tone(1, 1, 0.01, 'sine', 0.0001);
    await VALPTouch.countdown([t('sk.hold')], 2);
    starting = false;
    last = performance.now(); G.on = true; windOn();
  }
  function finish() {
    const sc = score(), best = getBest(), isNew = sc > best;
    if (isNew) lsSet(BEST_KEY, String(sc));
    $('resultTitle').textContent = t('sk.over');
    $('resultScore').textContent = sc;
    $('resultRec').textContent = isNew && sc > 0 ? t('sk.newBest') : '';
    $('rDist').textContent = metres() + ' m';
    $('rGates').textContent = `${G.gates} / ${G.gates + G.missed}`;
    $('rCombo').textContent = G.bestCombo;
    $('rTrick').textContent = G.bestTrick ? G.bestTrick + '°' : '-';
    $('rBest').textContent = Math.max(best, sc);
    $('result').hidden = false;
  }
  $('startBtn').onclick = start;
  $('againBtn').onclick = start;
  $('menuBtn').onclick = showMenu;
  addEventListener('pagehide', windOff);

  newGame();
  showMenu();
  window.__ski = { get G() { return G; }, get gates() { return gates; }, get ramps() { return ramps; }, get things() { return things; }, keys, spin: trySpin, start };
})();
