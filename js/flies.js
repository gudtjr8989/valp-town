// VALP Town - Fly Catcher (flies.html), a short solo arcade game (2026-12-20).
//
//   Fruckee sits on a lily pad. The tongue's aim swings left and right by itself;
//   tap / click / Space at the right moment and the tongue shoots out along that line.
//   60 seconds. Flies 10, golden flies 50, clock bugs +5 s, bees -5 s and break the combo.
//   Catching in a row builds a combo (x1 .. x5); a tongue that comes back empty ends it.
//   Best score: localStorage 'valp_best_flies'. Sound: tiny Web Audio blips (no files), mute in 'valp_flies_mute'.
(() => {
  const L = window.VALPLang;
  // Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
  VALPLang.add({ vi: {
      'fl.title': '🪰 Bắt Ruồi', 'fl.start': '▶ Bắt đầu', 'fl.back': 'Về làng', 'fl.feedback': '💬 Góp ý',
      'fl.intro': 'Lưỡi của Fruckee tự đung đưa qua lại. <b>Chạm</b> (hoặc nhấn <b>Space</b>) đúng lúc để phóng lưỡi bắt ruồi. Bạn có <b>60 giây</b>!',
      'fl.kFly': 'Ruồi: 10 điểm', 'fl.kGold': 'Ruồi vàng: 50 điểm (bay nhanh!)', 'fl.kClock': 'Bọ đồng hồ: +5 giây',
      'fl.kBee': 'Ong: đau quá! −5 giây, mất combo', 'fl.combo': 'Bắt liên tiếp để có combo (tối đa ×5). Phóng lưỡi trượt là mất combo.',
      'fl.best': 'Kỷ lục', 'fl.timeUp': 'Hết giờ!', 'fl.caught': 'Ruồi bắt được', 'fl.maxCombo': 'Combo cao nhất', 'fl.aim': 'Tỉ lệ trúng',
      'fl.again': 'Chơi lại', 'fl.menu': 'Menu', 'fl.newBest': '🎉 Kỷ lục mới!', 'fl.ready': 'Chạm đúng lúc nhé!',
      'fl.time': 'GIỜ', 'fl.score': 'ĐIỂM', 'fl.miss': 'trượt', 'fl.ouch': 'ÁI! −5s', 'fl.plus5': '+5s', 'fl.hurry': 'NHANH LÊN!',
      'fl.rank0': 'Ếch còn đói...', 'fl.rank1': 'Bữa phụ ngon!', 'fl.rank2': 'No căng bụng!', 'fl.rank3': 'Bậc thầy bắt ruồi!', 'fl.rank4': 'Chiếc lưỡi huyền thoại!'
    } });
  L.add({
    en: {
      'fl.title': '🪰 Fly Catcher', 'fl.start': '▶ Start', 'fl.back': 'Back to town', 'fl.feedback': '💬 Feedback',
      'fl.intro': "Fruckee's tongue swings left and right by itself. <b>Tap</b> (or press <b>Space</b>) at just the right moment to shoot it and catch flies. You have <b>60 seconds</b>!",
      'fl.kFly': 'Fly: 10 points', 'fl.kGold': 'Golden fly: 50 points (fast!)', 'fl.kClock': 'Clock bug: +5 seconds',
      'fl.kBee': 'Bee: ouch! −5 seconds, combo lost', 'fl.combo': 'Catch in a row for a combo (up to ×5). An empty tongue ends the combo.',
      'fl.best': 'Best', 'fl.timeUp': "Time's up!", 'fl.caught': 'Flies caught', 'fl.maxCombo': 'Best combo', 'fl.aim': 'Hit rate',
      'fl.again': 'Play again', 'fl.menu': 'Menu', 'fl.newBest': '🎉 New best score!', 'fl.ready': 'Tap at the right moment!',
      'fl.time': 'TIME', 'fl.score': 'SCORE', 'fl.miss': 'miss', 'fl.ouch': 'OUCH! −5s', 'fl.plus5': '+5s', 'fl.hurry': 'HURRY!',
      'fl.rank0': 'Hungry frog...', 'fl.rank1': 'Good snack!', 'fl.rank2': 'Full tummy!', 'fl.rank3': 'Fly master!', 'fl.rank4': 'Legendary tongue!'
    },
    ko: {
      'fl.title': '🪰 파리 잡기', 'fl.start': '▶ 시작', 'fl.back': '마을로', 'fl.feedback': '💬 의견',
      'fl.intro': '프럭키의 혀가 혼자 좌우로 흔들려요. 딱 좋은 순간에 <b>화면을 탭</b>(또는 <b>스페이스</b>)하면 혀가 쭉 나가서 파리를 잡아요. 시간은 <b>60초</b>!',
      'fl.kFly': '파리: 10점', 'fl.kGold': '황금 파리: 50점 (빨라요!)', 'fl.kClock': '시계 벌레: +5초',
      'fl.kBee': '벌: 아야! −5초, 콤보 끝', 'fl.combo': '연속으로 잡으면 콤보 (최대 ×5). 혀가 빈손으로 돌아오면 콤보가 끝나요.',
      'fl.best': '최고 기록', 'fl.timeUp': '시간 끝!', 'fl.caught': '잡은 벌레', 'fl.maxCombo': '최고 콤보', 'fl.aim': '명중률',
      'fl.again': '다시 하기', 'fl.menu': '메뉴', 'fl.newBest': '🎉 최고 기록 달성!', 'fl.ready': '타이밍 맞춰 탭!',
      'fl.time': '시간', 'fl.score': '점수', 'fl.miss': '헛방', 'fl.ouch': '아야! −5초', 'fl.plus5': '+5초', 'fl.hurry': '서둘러!',
      'fl.rank0': '배고픈 개구리...', 'fl.rank1': '맛있는 간식!', 'fl.rank2': '배불러요!', 'fl.rank3': '파리 달인!', 'fl.rank4': '전설의 혀!'
    }
  });
  const t = (k, v) => L.t(k, v);

  // ---------- setup ----------
  const W = 360, H = 540, RES = 2;                 // logical size; drawn at 2x for sharp text
  const cv = document.getElementById('game'), ctx = cv.getContext('2d');
  cv.width = W * RES; cv.height = H * RES;
  const fx = VALPFx.create();
  const BEST_KEY = 'valp_best_flies', MUTE_KEY = 'valp_flies_mute';
  const ROUND = 60, MAX_TONGUE = 430, TONGUE_OUT = 1250, TONGUE_IN = 1500, SWING = 1.22;
  const MOUTH = { x: W / 2, y: H - 118 };
  const $ = id => document.getElementById(id);
  const getBest = () => { try { return +localStorage.getItem(BEST_KEY) || 0; } catch (e) { return 0; } };
  const setBest = v => { try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) { /* private mode */ } };

  const frog = new Image(); frog.src = 'images/character/fruckee_walk.png';   // 3 x 4 frames of 32 px; row 0 = facing us

  function fit() { VALPTouch.place(cv, W, H, { pad: false }); }
  addEventListener('resize', fit); fit();
  VALPTouch.exitButton({ ask: () => G && G.on });

  // ---------- sound (tiny Web Audio blips) ----------
  let ac = null, muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (e) { /* ignore */ }
  const soundBtn = $('soundBtn');
  const paintSound = () => { soundBtn.textContent = muted ? '🔇' : '🔊'; };
  paintSound();
  soundBtn.onclick = e => { e.stopPropagation(); muted = !muted; try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (er) { /* ignore */ } paintSound(); soundBtn.blur(); };
  function tone(f0, f1, dur, type = 'square', vol = 0.12, delay = 0) {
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
  const SND = {
    shoot: () => tone(900, 300, 0.09, 'triangle', 0.1),
    catch: n => { tone(500 + n * 60, 900 + n * 90, 0.08, 'square', 0.08); tone(700 + n * 60, 1300 + n * 90, 0.1, 'square', 0.07, 0.07); },
    gold: () => [0, 0.06, 0.12, 0.18].forEach((d, i) => tone(880 * Math.pow(1.26, i), 1000 * Math.pow(1.26, i), 0.08, 'square', 0.07, d)),
    gulp: () => tone(260, 120, 0.12, 'sine', 0.18),
    miss: () => tone(300, 180, 0.12, 'triangle', 0.06),
    bee: () => { tone(160, 90, 0.25, 'sawtooth', 0.12); },
    clock: () => { tone(1200, 1200, 0.05, 'square', 0.06); tone(1600, 1600, 0.06, 'square', 0.06, 0.08); },
    tick: () => tone(1000, 1000, 0.03, 'square', 0.04),
    end: () => [0, 0.12, 0.24].forEach((d, i) => tone(660 / Math.pow(1.19, i), 600 / Math.pow(1.19, i), 0.14, 'triangle', 0.1, d))
  };

  // ---------- bugs ----------
  const KINDS = {
    fly:   { r: 13, pts: 10, speed: [45, 95],  wob: 26, w: 10 },
    gold:  { r: 12, pts: 50, speed: [140, 190], wob: 34, w: 2 },
    clock: { r: 14, pts: 0,  speed: [60, 90],  wob: 18, w: 1.3 },
    bee:   { r: 14, pts: 0,  speed: [55, 100], wob: 20, w: 2.5 }
  };
  function drawBug(c, kind, x, y, tm, dir = 1, scale = 1) {
    c.save(); c.translate(x, y); c.scale(dir * scale, scale);
    const flap = Math.sin(tm * 60) > 0;
    // wings
    c.fillStyle = 'rgba(235, 248, 255, .85)'; c.strokeStyle = 'rgba(30, 40, 60, .6)'; c.lineWidth = 1;
    const wy = flap ? -9 : -6, wh = flap ? 7 : 5;
    c.beginPath(); c.ellipse(-3, wy, 4, wh, -0.4, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(3, wy, 4, wh, 0.4, 0, 7); c.fill(); c.stroke();
    if (kind === 'bee') {
      c.fillStyle = '#ffc93c'; c.beginPath(); c.ellipse(0, 0, 10, 7, 0, 0, 7); c.fill();
      c.fillStyle = '#1d2340'; c.fillRect(-4, -7, 3, 14); c.fillRect(2, -7, 3, 14);
      c.beginPath(); c.moveTo(-10, 0); c.lineTo(-15, 0); c.lineWidth = 2; c.strokeStyle = '#1d2340'; c.stroke();
      c.fillStyle = '#1d2340'; c.beginPath(); c.arc(8, -1, 3.2, 0, 7); c.fill();
    } else if (kind === 'clock') {
      c.fillStyle = '#7fd3ff'; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill();
      c.strokeStyle = '#1d2340'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 6, 0, 7); c.fill();
      c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -4.5); c.moveTo(0, 0); c.lineTo(3.5, 1.5); c.lineWidth = 1.6; c.stroke();
    } else {
      const body = kind === 'gold' ? '#ffd166' : '#3a3f52', head = kind === 'gold' ? '#e8a317' : '#23273a';
      c.fillStyle = body; c.beginPath(); c.ellipse(-1, 0, 7.5, 5.5, 0, 0, 7); c.fill();
      c.fillStyle = head; c.beginPath(); c.arc(6, -1, 4, 0, 7); c.fill();
      c.fillStyle = '#e0483e'; c.beginPath(); c.arc(7.5, -2.5, 1.8, 0, 7); c.fill();
      if (kind === 'gold') { c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(-4, -3, 3, 2); }
    }
    c.restore();
  }
  // little pictures in the menu
  document.querySelectorAll('canvas[data-kind]').forEach(m => {
    const c = m.getContext('2d'); drawBug(c, m.dataset.kind, 14, 15, 0.01, 1, 1.05);
  });

  function pickKind(elapsed) {
    const ws = Object.entries(KINDS).map(([k, v]) => [k, k === 'bee' ? v.w + elapsed / 24 : v.w]);
    let r = Math.random() * ws.reduce((s, x) => s + x[1], 0);
    for (const [k, w] of ws) { if ((r -= w) <= 0) return k; }
    return 'fly';
  }
  function spawn() {
    const kind = pickKind(G.elapsed), k = KINDS[kind], fromLeft = Math.random() < 0.5;
    const sp = k.speed[0] + Math.random() * (k.speed[1] - k.speed[0]);
    G.bugs.push({
      kind, r: k.r, x: fromLeft ? -20 : W + 20, by: 70 + Math.random() * 270, y: 0,
      vx: (fromLeft ? 1 : -1) * sp * (1 + G.elapsed / 120), wob: k.wob, wf: 1.5 + Math.random() * 2.5, ph: Math.random() * 7,
      caught: false
    });
  }

  // ---------- game state ----------
  let G = null;
  function newGame() {
    G = {
      on: false, timeLeft: ROUND, elapsed: 0, score: 0, combo: 0, maxCombo: 0, caught: 0, shots: 0, hits: 0,
      bugs: [], spawnT: 0.3, phase: Math.random() * 6, aim: 0,
      tongue: null,          // { ang, len, out: bool, prevLen, bug }
      lastTick: 99, hurryShown: false, blink: 0, puffT: 0
    };
    fx.clear();
  }
  newGame();

  function shoot() {
    if (!G.on || G.tongue) return;
    G.tongue = { ang: G.aim, len: 0, prevLen: 0, out: true, bug: null };
    G.shots++; G.puffT = 0.12;
    SND.shoot(); VALPTouch.buzz(8);
  }
  const tip = (ang, len) => ({ x: MOUTH.x + Math.sin(ang) * len, y: MOUTH.y - Math.cos(ang) * len });

  function catchBug(b) {
    b.caught = true; G.tongue.bug = b; G.tongue.out = false;
    const p = tip(G.tongue.ang, G.tongue.len);
    if (b.kind === 'bee') {
      G.timeLeft = Math.max(0, G.timeLeft - 5); G.combo = 0;
      fx.shake(7, 0.3); fx.flash('#ff3b3b', 0.25, 0.35); fx.text(p.x, p.y - 10, t('fl.ouch'), { color: '#ff7b7b', size: 18 });
      fx.burst(p.x, p.y, 'small', '#ff7b54'); SND.bee(); VALPTouch.buzz(80);
      return;
    }
    G.hits++; G.caught++;
    if (b.kind === 'clock') {
      G.timeLeft += 5; fx.text(p.x, p.y - 10, t('fl.plus5'), { color: '#7fd3ff', size: 18 }); SND.clock();
    }
    G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo);
    const mult = Math.min(5, G.combo), pts = KINDS[b.kind].pts * mult;
    if (pts) { G.score += pts; fx.text(p.x, p.y - 10, '+' + pts + (mult > 1 ? ' ×' + mult : ''), { color: b.kind === 'gold' ? '#ffd166' : '#fff', size: b.kind === 'gold' ? 20 : 16 }); }
    if (b.kind === 'gold') { fx.burst(p.x, p.y, 'heavy', '#ffd166'); fx.sparks(p.x, p.y, { n: 16, colors: ['#ffd166', '#fff'] }); fx.zoom(0.05, 0.2, p.x, p.y); SND.gold(); VALPTouch.buzz(40); }
    else { fx.burst(p.x, p.y, 'small', '#fef08a'); SND.catch(Math.min(5, G.combo)); VALPTouch.buzz(15); }
  }

  // ---------- update ----------
  function update(dt) {
    if (!G.on) return;
    G.elapsed += dt; G.timeLeft -= dt;
    // the aim swings faster as time goes on
    const w = 1.1 + Math.min(0.8, G.elapsed / 70);   // slow at first (one full swing ~5.7 s), a bit faster later (~3.3 s)
    G.phase += w * dt; G.aim = Math.sin(G.phase) * SWING;

    // bugs
    G.spawnT -= dt;
    const maxBugs = 3 + Math.min(4, Math.floor(G.elapsed / 12));
    if (G.spawnT <= 0) { if (G.bugs.filter(b => !b.caught).length < maxBugs) spawn(); G.spawnT = 0.55 + Math.random() * 0.6; }
    for (const b of G.bugs) {
      if (b.caught) continue;
      b.x += b.vx * dt; b.ph += b.wf * dt;
      b.y = b.by + Math.sin(b.ph) * b.wob;
    }
    G.bugs = G.bugs.filter(b => b.caught ? (G.tongue && G.tongue.bug === b) : (b.x > -40 && b.x < W + 40));

    // tongue
    const tg = G.tongue;
    if (tg) {
      tg.prevLen = tg.len;
      if (tg.out) {
        tg.len += TONGUE_OUT * dt;
        // check every bug against the piece of tongue that moved this frame
        for (let s = tg.prevLen; s <= tg.len; s += 6) {
          const p = tip(tg.ang, Math.min(s, MAX_TONGUE));
          const hit = G.bugs.find(b => !b.caught && Math.hypot(b.x - p.x, b.y - p.y) < b.r + 9);
          if (hit) { tg.len = Math.min(s, MAX_TONGUE); catchBug(hit); break; }
        }
        if (tg.out && tg.len >= MAX_TONGUE) { tg.len = MAX_TONGUE; tg.out = false; }
      } else {
        tg.len -= TONGUE_IN * dt;
        if (tg.bug) { const p = tip(tg.ang, Math.max(0, tg.len)); tg.bug.x = p.x; tg.bug.y = p.y; }
        if (tg.len <= 0) {
          if (!tg.bug) { G.combo = 0; fx.text(MOUTH.x, MOUTH.y - 40, t('fl.miss'), { color: '#c9d2e8', size: 13 }); SND.miss(); }
          else if (tg.bug.kind !== 'bee') { G.blink = 0.25; SND.gulp(); fx.dust(MOUTH.x, MOUTH.y + 8, { n: 5, color: '#cdeacb' }); }
          G.tongue = null;
        }
      }
    }

    // clock
    const sec = Math.ceil(G.timeLeft);
    if (G.timeLeft <= 10 && sec !== G.lastTick && sec > 0) { G.lastTick = sec; SND.tick(); }
    if (G.timeLeft <= 10 && !G.hurryShown) { G.hurryShown = true; fx.text(W / 2, 150, t('fl.hurry'), { color: '#ff7b54', size: 26, life: 1.2 }); }
    if (G.blink > 0) G.blink -= dt;
    if (G.puffT > 0) G.puffT -= dt;
    if (G.timeLeft <= 0) { G.timeLeft = 0; finish(); }
  }

  // ---------- drawing ----------
  const clouds = Array.from({ length: 4 }, (_, i) => ({ x: i * 110 + Math.random() * 60, y: 30 + Math.random() * 120, s: 0.7 + Math.random() * 0.6 }));
  const reeds = Array.from({ length: 9 }, (_, i) => ({ x: (i < 5 ? 6 + i * 13 : W - 6 - (i - 5) * 13), h: 70 + Math.random() * 60, ph: Math.random() * 7 }));
  let clock = 0;
  function drawBg(c) {
    const sky = c.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#7cc4ef'); sky.addColorStop(0.6, '#bfe6f5'); sky.addColorStop(0.62, '#5aa66a'); sky.addColorStop(1, '#3d7f52');
    c.fillStyle = sky; c.fillRect(0, 0, W, H);
    // sun
    c.fillStyle = '#fff3b0'; c.beginPath(); c.arc(W - 52, 52, 24, 0, 7); c.fill();
    // clouds
    c.fillStyle = 'rgba(255,255,255,.9)';
    for (const cl of clouds) {
      const x = ((cl.x + clock * 6 * cl.s) % (W + 120)) - 60;
      c.beginPath(); c.arc(x, cl.y, 14 * cl.s, 0, 7); c.arc(x + 16 * cl.s, cl.y - 6 * cl.s, 17 * cl.s, 0, 7); c.arc(x + 34 * cl.s, cl.y, 13 * cl.s, 0, 7); c.fill();
    }
    // far trees
    c.fillStyle = '#4b9560';
    for (let x = -10; x < W + 20; x += 34) { c.beginPath(); c.arc(x, H * 0.62, 22 + (x * 7 % 9), Math.PI, 0); c.fill(); }
    // pond
    const py = H - 150;
    c.fillStyle = '#3a8fb7'; c.beginPath(); c.ellipse(W / 2, py + 95, W * 0.75, 120, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const x = 40 + i * 70 + Math.sin(clock + i) * 6, y = py + 40 + (i % 2) * 40;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + 22, y); c.stroke();
    }
    // reeds
    for (const r of reeds) {
      const sw = Math.sin(clock * 1.3 + r.ph) * 4;
      c.strokeStyle = '#2f6b3e'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(r.x, H); c.quadraticCurveTo(r.x, H - r.h / 2, r.x + sw, H - r.h - 60); c.stroke();
      c.fillStyle = '#7a4b2a'; c.beginPath(); c.ellipse(r.x + sw, H - r.h - 66, 4, 11, 0, 0, 7); c.fill();
    }
    // lily pad
    c.fillStyle = '#4fb05a'; c.beginPath(); c.moveTo(MOUTH.x, MOUTH.y + 58);
    c.ellipse(MOUTH.x, MOUTH.y + 58, 74, 22, 0, 0.25, Math.PI * 2 - 0.05); c.closePath(); c.fill();
    c.strokeStyle = '#2f7a3b'; c.lineWidth = 3; c.stroke();
  }
  function drawAim(c) {
    if (!G.on || G.tongue) return;
    c.save();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3; c.setLineDash([6, 10]); c.lineDashOffset = -clock * 40;
    const e = tip(G.aim, MAX_TONGUE);
    c.beginPath(); c.moveTo(MOUTH.x, MOUTH.y); c.lineTo(e.x, e.y); c.stroke();
    c.setLineDash([]);
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(e.x, e.y, 5, 0, 7); c.fill();
    c.restore();
  }
  function drawTongue(c) {
    const tg = G.tongue; if (!tg) return;
    const e = tip(tg.ang, Math.max(0, tg.len));
    c.save(); c.lineCap = 'round';
    c.strokeStyle = '#a3324a'; c.lineWidth = 10; c.beginPath(); c.moveTo(MOUTH.x, MOUTH.y); c.lineTo(e.x, e.y); c.stroke();
    c.strokeStyle = '#ff7aa2'; c.lineWidth = 6; c.beginPath(); c.moveTo(MOUTH.x, MOUTH.y); c.lineTo(e.x, e.y); c.stroke();
    c.fillStyle = '#ff7aa2'; c.beginPath(); c.arc(e.x, e.y, 8, 0, 7); c.fill();
    c.strokeStyle = '#a3324a'; c.lineWidth = 2; c.stroke();
    c.restore();
  }
  function drawFrog(c) {
    const S = 4, size = 32 * S, x = MOUTH.x - size / 2, y = MOUTH.y - 48;
    const squash = G.puffT > 0 ? 1.06 : G.blink > 0 ? 0.95 : 1 + Math.sin(clock * 3) * 0.015;
    c.save(); c.imageSmoothingEnabled = false;
    c.translate(MOUTH.x, y + size); c.scale(2 - squash, squash); c.translate(-MOUTH.x, -(y + size));
    if (frog.complete && frog.naturalWidth) c.drawImage(frog, 32, 0, 32, 32, x, y, size, size);
    else { c.fillStyle = '#5cbf5a'; c.beginPath(); c.ellipse(MOUTH.x, y + size * 0.6, 44, 40, 0, 0, 7); c.fill(); }
    c.restore();
    if (G.tongue) { c.fillStyle = '#5a1a2a'; c.beginPath(); c.ellipse(MOUTH.x, MOUTH.y, 14, 7, 0, 0, 7); c.fill(); }
  }
  function drawHud(c) {
    // time bar
    const frac = Math.max(0, Math.min(1, G.timeLeft / ROUND));
    c.fillStyle = 'rgba(16,19,27,.75)'; c.fillRect(10, 10, W - 20, 34);
    c.fillStyle = G.timeLeft <= 10 ? (Math.floor(clock * 4) % 2 ? '#ff7b54' : '#e0483e') : '#9bd77a';
    c.fillRect(14, 36, (W - 28) * frac, 5);
    c.font = 'bold 15px Galmuri11, monospace'; c.textBaseline = 'middle';
    c.fillStyle = '#fff'; c.textAlign = 'left';
    c.fillText(`${t('fl.score')} ${G.score}`, 18, 24);
    c.textAlign = 'right'; c.fillText(`${t('fl.time')} ${Math.ceil(G.timeLeft)}`, W - 18, 24);
    if (G.combo > 1) {
      c.textAlign = 'center'; c.font = `bold ${16 + Math.min(5, G.combo) * 2}px Galmuri11, monospace`;
      c.fillStyle = '#10131b'; c.fillText(`COMBO ×${Math.min(5, G.combo)}`, W / 2 + 2, 62);
      c.fillStyle = '#ffd166'; c.fillText(`COMBO ×${Math.min(5, G.combo)}`, W / 2, 60);
    }
    if (!G.on) return;
    if (G.elapsed < 3) {
      c.globalAlpha = Math.min(1, 3 - G.elapsed); c.textAlign = 'center'; c.font = 'bold 15px Galmuri11, monospace';
      c.fillStyle = '#10131b'; c.fillText(t('fl.ready'), W / 2 + 1, H - 22 + 1);
      c.fillStyle = '#fff'; c.fillText(t('fl.ready'), W / 2, H - 22); c.globalAlpha = 1;
    }
  }
  function draw() {
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    drawBg(ctx);
    ctx.save(); fx.camera(ctx, W, H);
    for (const b of G.bugs) if (!b.caught) drawBug(ctx, b.kind, b.x, b.y, clock + b.ph, b.vx >= 0 ? 1 : -1, 1.35);
    drawAim(ctx);
    drawFrog(ctx);
    drawTongue(ctx);
    for (const b of G.bugs) if (b.caught) drawBug(ctx, b.kind, b.x, b.y, 0, 1, 1.35);
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    drawHud(ctx);
    fx.drawScreen(ctx, W, H);
  }

  // ---------- loop ----------
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    clock += dt;
    fx.update(dt);
    if (!fx.frozen || !fx.frozen()) update(dt);
    draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ---------- input ----------
  addEventListener('pointerdown', e => {
    if (!G.on) return;
    if (e.target.closest && e.target.closest('button, a, .overlay, #vtSet')) return;
    e.preventDefault(); shoot();
  });
  addEventListener('keydown', e => {
    if (e.repeat) return;
    if (e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      if (G.on) { e.preventDefault(); shoot(); }
      else if (!$('menu').hidden && e.code !== 'Space') { e.preventDefault(); start(); }
    }
  });
  document.addEventListener('visibilitychange', () => { last = performance.now(); });

  // ---------- menus ----------
  function showMenu() {
    $('bestMenu').textContent = getBest();
    $('result').hidden = true; $('menu').hidden = false;
  }
  let starting = false;
  async function start() {
    if (starting) return;
    starting = true;
    $('menu').hidden = true; $('result').hidden = true;
    newGame();
    tone(1, 1, 0.01, 'sine', 0.0001);              // wake the audio up inside the tap
    await VALPTouch.countdown([t('fl.ready')]);
    starting = false;
    last = performance.now(); G.on = true;
  }
  function finish() {
    G.on = false; SND.end();
    const best = getBest(), isNew = G.score > best;
    if (isNew) setBest(G.score);
    const rank = G.score >= 1500 ? 4 : G.score >= 900 ? 3 : G.score >= 500 ? 2 : G.score >= 200 ? 1 : 0;
    $('resultTitle').textContent = t('fl.timeUp') + ' ' + t('fl.rank' + rank);
    $('resultScore').textContent = G.score;
    $('resultRec').textContent = isNew && G.score > 0 ? t('fl.newBest') : '';
    $('rCaught').textContent = G.caught;
    $('rCombo').textContent = G.maxCombo;
    $('rAim').textContent = (G.shots ? Math.round(G.hits / G.shots * 100) : 0) + '%';
    $('rBest').textContent = Math.max(best, G.score);
    if (window.VALPScores) VALPScores.show('flies', G.score, $('resultRec'));   // online ranking (js/scores.js)
    if (isNew && G.score > 0) fx.sparks(W / 2, H / 2, { n: 40, colors: ['#ffd166', '#9bd77a', '#ff7aa2', '#fff'], speed: 260 });
    setTimeout(() => { $('result').hidden = false; }, 700);
  }
  $('startBtn').onclick = start;
  $('againBtn').onclick = start;
  $('menuBtn').onclick = showMenu;
  L.onChange(() => { if (!$('result').hidden && G) $('resultTitle').textContent = t('fl.timeUp'); });
  showMenu();
})();
