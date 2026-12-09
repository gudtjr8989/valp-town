// VALP Town - mini fishing game
//   hold to charge a cast -> wait for the bite -> tap on "!" -> keep the fish inside the green zone -> catch!
// English / 한국어 texts of the fishing game (js/lang.js)
VALPLang.add({
  en: {
    'fs.back': '⬅ Back to town', 'fs.lb': '🏆 Leaderboard', 'fs.feedback': '💬 Feedback', 'fs.loading': 'Loading...', 'fs.close': 'Close',
    'fs.lbTitle': '🏆 Fishing Leaderboard', 'fs.tabBig': 'Biggest fish', 'fs.tabCount': 'Most fish',
    'fs.stats': 'Caught: <b>{n}</b> · Best: <b>{best}</b>', 'fs.statsNA': 'Stats unavailable', 'fs.none': 'No fish caught yet. Be the first!',
    'fs.nFish': '{n} fish', 'fs.cantLoad': 'Could not load: {err}',
    'fs.early': 'Too early! The fish got scared.', 'fs.slow': 'Too slow... it got away.', 'fs.slipped': 'It slipped off the hook.', 'fs.away': 'The fish got away!',
    'fs.guestNote': 'Guest catch - not saved', 'fs.notSaved': 'Not saved: {err}',
    'fs.lift': 'Hold to lift the green bar', 'fs.keep': 'Keep the fish inside it!', 'fs.oops': 'Oops...', 'fs.caught': 'You caught a',
    'fs.junk': 'Just junk. Try again!', 'fs.best': '★ NEW PERSONAL BEST ★', 'fs.again': 'Tap to fish again',
    'fs.cast': 'Hold to cast · let go to throw', 'fs.farther': 'Farther = rarer fish!', 'fs.wait': 'Wait for the bite...', 'fs.now': 'NOW! Tap!',
    'fs.fish.crucian': 'Crucian Carp', 'fs.fish.perch': 'Perch', 'fs.fish.carp': 'Carp', 'fs.fish.trout': 'Trout', 'fs.fish.catfish': 'Catfish',
    'fs.fish.golden_koi': 'Golden Koi', 'fs.fish.zombie_fish': 'Zombie Fish', 'fs.fish.boot': 'Old Boot', 'fs.fish.can': 'Tin Can',
    'fs.rar.Common': 'Common', 'fs.rar.Uncommon': 'Uncommon', 'fs.rar.Rare': 'Rare', 'fs.rar.Very rare': 'Very rare', 'fs.rar.Junk': 'Junk'
  },
  ko: {
    'fs.back': '⬅ 마을로 돌아가기', 'fs.lb': '🏆 순위표', 'fs.feedback': '💬 의견', 'fs.loading': '불러오는 중...', 'fs.close': '닫기',
    'fs.lbTitle': '🏆 낚시 순위표', 'fs.tabBig': '가장 큰 물고기', 'fs.tabCount': '가장 많이 잡은 사람',
    'fs.stats': '잡은 수: <b>{n}</b> · 최고: <b>{best}</b>', 'fs.statsNA': '기록을 불러올 수 없어요', 'fs.none': '아직 잡은 물고기가 없어요. 첫 번째가 되어 보세요!',
    'fs.nFish': '{n}마리', 'fs.cantLoad': '불러오지 못했어요: {err}',
    'fs.early': '너무 빨라요! 물고기가 놀라서 도망갔어요.', 'fs.slow': '너무 늦었어요... 놓쳤어요.', 'fs.slipped': '바늘에서 빠졌어요.', 'fs.away': '물고기가 도망갔어요!',
    'fs.guestNote': '손님 기록 - 저장 안 됨', 'fs.notSaved': '저장 안 됨: {err}',
    'fs.lift': '누르고 있으면 초록 막대가 올라가요', 'fs.keep': '물고기를 막대 안에 두세요!', 'fs.oops': '앗...', 'fs.caught': '잡았어요!',
    'fs.junk': '그냥 쓰레기예요. 다시 해 보세요!', 'fs.best': '★ 개인 최고 기록 ★', 'fs.again': '눌러서 다시 낚시하기',
    'fs.cast': '누르고 있다가 떼면 던져요', 'fs.farther': '멀리 던질수록 귀한 물고기!', 'fs.wait': '입질을 기다리는 중...', 'fs.now': '지금! 누르세요!',
    'fs.fish.crucian': '붕어', 'fs.fish.perch': '농어', 'fs.fish.carp': '잉어', 'fs.fish.trout': '송어', 'fs.fish.catfish': '메기',
    'fs.fish.golden_koi': '황금 비단잉어', 'fs.fish.zombie_fish': '좀비 물고기', 'fs.fish.boot': '낡은 장화', 'fs.fish.can': '깡통',
    'fs.rar.Common': '흔함', 'fs.rar.Uncommon': '조금 귀함', 'fs.rar.Rare': '귀함', 'fs.rar.Very rare': '아주 귀함', 'fs.rar.Junk': '쓰레기'
  }
});
(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const fishName = id => tr('fs.fish.' + id);   // (FISH[id].name is the English name)
  const { esc, rpc } = VALP;
  const $ = id => document.getElementById(id);
  const cv = $('game'), ctx = cv.getContext('2d');
  const W = 320, H = 180;                       // game size in "pixels" (scaled up to fit the screen)

  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (!me) { location.replace('login.html'); return; }
  const isGuest = me.is_guest === true;          // guests play, but nothing is saved

  // ---------- fish ----------
  //  min/max: size range in cm (the server checks it too) · speed: how wild it swims · zone: green zone size
  const FISH = {
    crucian:     { name: 'Crucian Carp', rar: 'Common',    min: 10, max: 30,  speed: 0.55, zone: 0.36, c: ['#b7a25a', '#e8dca0', '#8a7a3a'] },
    perch:       { name: 'Perch',        rar: 'Common',    min: 15, max: 40,  speed: 0.65, zone: 0.34, c: ['#7fae4a', '#e8e2a8', '#d8743a'], stripes: '#3e5a24' },
    carp:        { name: 'Carp',         rar: 'Common',    min: 25, max: 70,  speed: 0.75, zone: 0.32, c: ['#9a7a4a', '#e0c890', '#6a5030'] },
    trout:       { name: 'Trout',        rar: 'Uncommon',  min: 25, max: 60,  speed: 0.95, zone: 0.29, c: ['#8aa0b8', '#f0d8e0', '#5a6e88'], spots: '#e86a8a' },
    catfish:     { name: 'Catfish',      rar: 'Uncommon',  min: 40, max: 120, speed: 1.05, zone: 0.27, c: ['#5a5a6a', '#c8c0b0', '#3a3a48'], whiskers: true },
    golden_koi:  { name: 'Golden Koi',   rar: 'Rare',      min: 30, max: 80,  speed: 1.25, zone: 0.25, c: ['#ffc83a', '#fff2c0', '#e0902a'], spots: '#e8402a' },
    zombie_fish: { name: 'Zombie Fish',  rar: 'Very rare', min: 50, max: 150, speed: 1.55, zone: 0.23, c: ['#6abf5a', '#c8e8a0', '#3a7a3a'], zombie: true },
    boot:        { name: 'Old Boot',     rar: 'Junk', junk: true, speed: 0.3, zone: 0.42 },
    can:         { name: 'Tin Can',      rar: 'Junk', junk: true, speed: 0.3, zone: 0.42 }
  };
  const RAR_COLOR = { Common: '#e9ecf5', Uncommon: '#7ad37a', Rare: '#5ab0ff', 'Very rare': '#c77dff', Junk: '#9aa0b0' };
  // farther casts (power p = 0..1) make rare fish more likely
  function pickFish(p) {
    const w = { crucian: 30, perch: 28, carp: 24, trout: 10 + 10 * p, catfish: 8 + 18 * p, golden_koi: 2 + 9 * p, zombie_fish: 0.6 + 4.4 * p, boot: 6, can: 5 };
    let sum = 0; for (const k in w) sum += w[k];
    let r = Math.random() * sum;
    for (const k in w) { r -= w[k]; if (r <= 0) return k; }
    return 'carp';
  }
  function rollSize(f) {                            // big ones are rarer
    const r = Math.random();
    return Math.round((f.min + (f.max - f.min) * r * r) * 10) / 10;
  }

  // ---------- pixel art ----------
  const FISH_GRID = [
    '......FF........',
    '....BBBBBB...F..',
    '..BBBBBBBBBB.FF.',
    '.BBEBBBBBBBBBFFF',
    'BBBBBBBBBBBBBFF.',
    '.bbbbbbbbbbbbFFF',
    '..bbbbbbbbbb.FF.',
    '....bbbbbb...F..',
    '......FF........'
  ];
  const BOOT_GRID = [
    '...BBBB.....',
    '...BLLB.....',
    '...BBBB.....',
    '...BBBB.....',
    '...BBBB.....',
    '...BBBBB....',
    '...BBBBBBB..',
    '..BBBBBBBBB.',
    '..SSSSSSSSS.'
  ];
  const CAN_GRID = [
    '.SSSSSS.',
    'SLLLLLLS',
    'SRRRRRRS',
    'SRWWWWRS',
    'SRRRRRRS',
    'SRWWWWRS',
    'SRRRRRRS',
    'SLLLLLLS',
    '.SSSSSS.'
  ];
  function drawGrid(grid, colors, x, y, s, outline) {
    const put = (dx, dy, col) => {
      grid.forEach((row, j) => { for (let i = 0; i < row.length; i++) {
        const ch = row[i]; if (ch === '.') continue;
        ctx.fillStyle = col || colors[ch] || '#f0f'; ctx.fillRect(x + (i + dx) * s, y + (j + dy) * s, s, s);
      } });
    };
    if (outline) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put(dx, dy, outline);
    put(0, 0);
  }
  function drawFish(id, x, y, s, flip) {        // (x, y) = top-left
    const f = FISH[id];
    ctx.save();
    if (flip) { ctx.translate(x * 2 + 16 * s, 0); ctx.scale(-1, 1); }
    if (id === 'boot') drawGrid(BOOT_GRID, { B: '#6a4a30', L: '#c8a070', S: '#3a2a1a' }, x + 2 * s, y, s, '#1d1420');
    else if (id === 'can') drawGrid(CAN_GRID, { S: '#9aa0a8', L: '#d0d4da', R: '#c83a3a', W: '#f0f0f0' }, x + 4 * s, y, s, '#1d1420');
    else {
      if (f.zombie) { ctx.fillStyle = 'rgba(140,255,120,.25)'; ctx.beginPath(); ctx.ellipse(x + 8 * s, y + 4.5 * s, 11 * s, 7 * s, 0, 0, Math.PI * 2); ctx.fill(); }
      drawGrid(FISH_GRID, { B: f.c[0], b: f.c[1], F: f.c[2], E: '#14101a' }, x, y, s, '#1d1420');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 3 * s, y + 3 * s, s / 2, s / 2);                    // eye shine
      if (f.stripes) { ctx.fillStyle = f.stripes; for (const i of [5, 8, 11]) ctx.fillRect(x + i * s, y + 2 * s, s, 3 * s); }
      if (f.spots) { ctx.fillStyle = f.spots; for (const [i, j] of [[6, 2], [9, 4], [11, 2], [7, 5]]) ctx.fillRect(x + i * s, y + j * s, s, s); }
      if (f.whiskers) { ctx.fillStyle = '#1d1420'; ctx.fillRect(x - 2 * s, y + 5 * s, 3 * s, s / 2); ctx.fillRect(x - 2 * s, y + 6 * s, 2 * s, s / 2); }
      if (f.zombie) {                                                                               // bones + stitches
        ctx.fillStyle = '#efe8d0'; for (const i of [7, 9, 11]) ctx.fillRect(x + i * s, y + 3 * s, s / 2, 3 * s);
        ctx.fillRect(x + 6 * s, y + 4 * s, 6 * s, s / 2);
        ctx.fillStyle = '#c03030'; ctx.fillRect(x + 2 * s, y + 3 * s, s, s);                           // red eye
        ctx.fillStyle = '#2a3a2a'; ctx.fillRect(x + 4 * s, y + 1 * s, s / 2, 2 * s);
      }
    }
    ctx.restore();
  }

  // ---------- my character ----------
  const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  let myImg = await loadImg(`images/character/${me.character_id}_walk.png`), mySheet = !!myImg;
  if (!myImg && me.sprite_url) myImg = await loadImg(me.sprite_url);

  // ---------- stats + leaderboard ----------
  let myBest = null, myTotal = 0;
  function showStats() {
    $('stats').innerHTML = tr('fs.stats', { n: myTotal, best: myBest ? esc(FISH[myBest.fish] ? fishName(myBest.fish) : myBest.fish) + ' ' + (+myBest.size).toFixed(1) + ' cm' : '-' });
  }
  function applyStats(rows) {
    const r = rows && rows[0]; if (!r) return;
    myTotal = +r.total || 0;
    myBest = r.best_fish ? { fish: r.best_fish, size: +r.best_size } : null;
    showStats();
  }
  if (isGuest) showStats();
  else try { applyStats(await rpc('my_fish_stats')); } catch (e) { $('stats').textContent = tr('fs.statsNA'); console.warn(e); }

  let lbTab = 'big';
  async function loadLeaderboard() {
    const body = $('lbBody');
    body.innerHTML = `<p class="hint">${esc(tr('fs.loading'))}</p>`;
    try {
      const mine = n => n && n.toLowerCase() === me.game_name.toLowerCase() ? ' class="me"' : '';
      if (lbTab === 'big') {
        const rows = await rpc('fish_top_biggest');
        body.innerHTML = rows.length ? `<table class="lb">${rows.map((r, i) =>
          `<tr${mine(r.game_name)}><td>${i + 1}</td><td>${esc(r.game_name)}</td><td>${esc(FISH[r.fish] ? fishName(r.fish) : r.fish)}</td><td class="r">${(+r.size_cm).toFixed(1)} cm</td></tr>`).join('')}</table>`
          : `<p class="hint">${esc(tr('fs.none'))}</p>`;
      } else {
        const rows = await rpc('fish_top_count');
        body.innerHTML = rows.length ? `<table class="lb">${rows.map((r, i) =>
          `<tr${mine(r.game_name)}><td>${i + 1}</td><td>${esc(r.game_name)}</td><td class="r">${esc(tr('fs.nFish', { n: r.total }))}</td></tr>`).join('')}</table>`
          : `<p class="hint">${esc(tr('fs.none'))}</p>`;
      }
    } catch (e) { body.innerHTML = `<p class="hint">${esc(tr('fs.cantLoad', { err: e.message || e }))}</p>`; }
  }
  VALPLang.onChange(() => { showStats(); if (!$('lb').hidden) loadLeaderboard(); });
  $('lbBtn').onclick = () => { $('lb').hidden = false; loadLeaderboard(); };
  $('lbClose').onclick = () => { $('lb').hidden = true; };
  $('lb').addEventListener('click', e => { if (e.target.id === 'lb') $('lb').hidden = true; });
  document.querySelectorAll('.tabs .btn').forEach(b => b.onclick = () => {
    lbTab = b.dataset.tab;
    document.querySelectorAll('.tabs .btn').forEach(x => x.classList.toggle('on', x === b));
    loadLeaderboard();
  });

  // ---------- game state ----------
  //  idle -> charge -> fly -> wait -> bite -> reel -> result   (or -> miss -> idle)
  let st = 'idle', stT = 0, t = 0;
  let power = 0, castP = 0;
  let bob = { x: 0, y: 0, sx: 0, sy: 0, tx: 0, ty: 0 };
  let waitFor = 0, nibbleAt = [], nibble = 0;
  let fishId = null, size = 0;
  let reel = null, result = null, msg = '', msgT = 0, held = false;
  const ROD_TIP = { x: 96, y: 62 };
  const setState = s => { st = s; stT = 0; };
  const say = (m, dur = 2) => { msg = m; msgT = dur; };

  function press() {
    held = true;
    if (st === 'idle') { setState('charge'); power = 0; }
    else if (st === 'wait') {                                // too early: only scares it during a nibble
      if (nibble) { say(tr('fs.early')); setState('idle'); }
    }
    else if (st === 'bite') startReel();
    else if (st === 'result' && stT > 0.6) setState('idle');
  }
  function release() {
    held = false;
    if (st === 'charge') {
      castP = power;
      bob.sx = ROD_TIP.x; bob.sy = ROD_TIP.y;
      bob.tx = 128 + castP * 170; bob.ty = 150 - castP * 42;
      setState('fly');
    }
  }
  function startWait() {
    waitFor = 1.6 + Math.random() * 3.2;
    nibbleAt = [];
    const n = Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) nibbleAt.push(0.5 + Math.random() * (waitFor - 0.8));
    fishId = pickFish(castP);
    setState('wait');
  }
  function startReel() {
    const f = FISH[fishId];
    size = f.junk ? 0 : rollSize(f);
    const big = f.junk ? 0 : (size - f.min) / (f.max - f.min);         // a big one fights harder
    // easy mode: big green zone, slow fish, the fish starts inside the zone
    reel = { zone: 0.25, vz: 0, zh: f.zone * 1.35 - big * 0.04, fish: 0.45, ft: 0.45, fv: 0, next: 0.8, prog: 0.4, speed: f.speed * 0.6 * (1 + big * 0.25) };
    setState('reel');
  }
  async function landFish() {
    const f = FISH[fishId];
    result = { id: fishId, size, best: false, note: '' };
    setState('result');
    if (f.junk) return;
    if (isGuest) {                                           // count it for this visit only
      myTotal++;
      if (!myBest || size > myBest.size) { result.best = true; myBest = { fish: fishId, size }; }
      result.note = tr('fs.guestNote');         // the result card shows at most 40 characters
      showStats();
      return;
    }
    try {
      const prevBest = myBest ? myBest.size : 0;
      applyStats(await rpc('record_catch', { p_fish: fishId, p_size: size }));
      if (size > prevBest) result.best = true;
    } catch (e) { result.note = tr('fs.notSaved', { err: e.message || e }); }
  }

  // input: mouse / touch on the game, Space or Enter on the keyboard
  cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); press(); });
  cv.addEventListener('pointerup', release);
  cv.addEventListener('pointercancel', release);
  addEventListener('keydown', e => {
    if (!$('lb').hidden) { if (e.key === 'Escape') $('lb').hidden = true; return; }
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); }
  });
  addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') release(); });
  addEventListener('blur', () => { if (held) release(); });

  // ---------- update ----------
  function update(dt) {
    t += dt; stT += dt; if (msgT > 0) msgT -= dt;
    if (st === 'charge') power = 0.5 - 0.5 * Math.cos(stT * 2.6);         // goes up and down while held
    else if (st === 'fly') {
      const k = Math.min(1, stT / 0.7);
      bob.x = bob.sx + (bob.tx - bob.sx) * k;
      bob.y = bob.sy + (bob.ty - bob.sy) * k - Math.sin(k * Math.PI) * 50;
      if (k >= 1) startWait();
    }
    else if (st === 'wait') {
      nibble = 0;
      for (const a of nibbleAt) if (stT > a && stT < a + 0.18) nibble = 2;
      if (stT >= waitFor) { setState('bite'); }
    }
    else if (st === 'bite') {
      const win = FISH[fishId].rar === 'Very rare' ? 1.0 : 1.3;          // time to tap after the "!"
      if (stT > win) { say(tr('fs.slow')); setState('idle'); }
    }
    else if (st === 'reel') {
      const r = reel;
      r.vz += (held ? 1.9 : -1.5) * dt;
      r.vz = Math.max(-0.8, Math.min(0.8, r.vz));
      r.zone += r.vz * dt;
      if (r.zone < 0) { r.zone = 0; r.vz = 0; }
      if (r.zone > 1 - r.zh) { r.zone = 1 - r.zh; r.vz = 0; }
      r.next -= dt;
      if (r.next <= 0) {                                                   // the fish picks a new place to swim to
        r.ft = Math.random();
        r.next = (0.5 + Math.random() * 1.1) / r.speed;
        if (Math.random() < 0.12 * r.speed) r.fv = (r.ft > r.fish ? 1 : -1) * 1.0 * r.speed;   // sudden dash
      }
      r.fv += ((r.ft - r.fish) * 3 * r.speed - r.fv) * Math.min(1, dt * 3);
      r.fish = Math.max(0, Math.min(1, r.fish + r.fv * dt));
      const inside = r.fish >= r.zone - 0.02 && r.fish <= r.zone + r.zh + 0.02;
      r.prog += (inside ? 0.38 : -0.12) * dt;
      if (r.prog >= 1) landFish();
      else if (r.prog <= 0) { say(tr(FISH[fishId].junk ? 'fs.slipped' : 'fs.away')); setState('idle'); }
    }
  }

  // ---------- draw ----------
  let S = 1;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    S = Math.min(innerWidth / W, (innerHeight - 50) / H);
    cv.style.width = Math.round(W * S) + 'px'; cv.style.height = Math.round(H * S) + 'px';
    cv.width = Math.round(W * S * dpr); cv.height = Math.round(H * S * dpr);
    ctx.setTransform(S * dpr, 0, 0, S * dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }
  addEventListener('resize', resize); resize();
  // fishing is easier sideways on a phone; ✕ in the corner goes back to town (no buttons to make room for here)
  VALPTouch.preferLandscape();
  VALPTouch.exitButton({ gear: false });

  function text(s, x, y, size, color, align = 'center', outline = true) {
    ctx.font = `bold ${size}px Galmuri11, Trebuchet MS, sans-serif`;
    ctx.textAlign = align; ctx.textBaseline = 'middle';
    if (outline) { ctx.lineWidth = 3; ctx.strokeStyle = '#1d2340'; ctx.strokeText(s, x, y); }
    ctx.fillStyle = color; ctx.fillText(s, x, y);
  }
  function waterY(x) { return 88 + Math.sin(x * 0.08 + t * 2) * 0.6; }

  function drawScene() {
    // sky
    const g = ctx.createLinearGradient(0, 0, 0, 88); g.addColorStop(0, '#7cc4f2'); g.addColorStop(1, '#d4efff');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 88);
    ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.arc(268, 26, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)';                                   // clouds
    for (const [cx, cy] of [[60, 22], [170, 14], [230, 40]]) {
      const x = ((cx + t * 4) % (W + 60)) - 30;
      ctx.fillRect(x, cy, 26, 6); ctx.fillRect(x + 5, cy - 4, 14, 4);
    }
    // far shore
    ctx.fillStyle = '#4f8a46'; ctx.fillRect(0, 74, W, 14);
    ctx.fillStyle = '#3c6e38';
    for (let x = 0; x < W; x += 12) { const h = 8 + ((x * 37) % 9); ctx.fillRect(x, 74 - h, 10, h); ctx.fillRect(x + 3, 74 - h - 3, 4, 3); }
    // water
    const w = ctx.createLinearGradient(0, 88, 0, H); w.addColorStop(0, '#4f9fd8'); w.addColorStop(1, '#22578f');
    ctx.fillStyle = w; ctx.fillRect(0, 88, W, H - 88);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    for (let i = 0; i < 18; i++) {
      const y = 94 + (i * 47) % 84, x = ((i * 83) + t * (6 + i % 4)) % (W + 20) - 10;
      ctx.fillRect(x, y, 6 + (i % 3) * 3, 1);
    }
    // dock
    ctx.fillStyle = '#5a3a22'; for (const x of [10, 44, 78]) ctx.fillRect(x, 96, 5, 40);
    ctx.fillStyle = '#9a6a3a'; ctx.fillRect(0, 90, 92, 7);
    ctx.fillStyle = '#7a5030'; for (let x = 0; x < 92; x += 10) ctx.fillRect(x, 90, 1, 7);
    ctx.fillStyle = '#5a3a22'; ctx.fillRect(0, 96, 92, 2);
  }
  function drawMe() {
    const x = 60, y = 90;                                                       // feet
    if (myImg) {
      if (mySheet) ctx.drawImage(myImg, 0, 2 * 32, 32, 32, x - 16, y - 31, 32, 32);   // facing right
      else ctx.drawImage(myImg, 0, 0, myImg.width, myImg.height, x - 16, y - 31, 32, 32);
    }
    // rod
    const bend = st === 'reel' ? 6 : (st === 'bite' ? 3 : 0);
    ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(70, 78); ctx.quadraticCurveTo(84, 66, ROD_TIP.x, ROD_TIP.y + bend); ctx.stroke();
    ctx.strokeStyle = '#c89a5a'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(70, 78); ctx.quadraticCurveTo(84, 66, ROD_TIP.x, ROD_TIP.y + bend); ctx.stroke();
    return { x: ROD_TIP.x, y: ROD_TIP.y + bend };
  }
  function drawBobber(tip) {
    if (!['fly', 'wait', 'bite', 'reel'].includes(st)) return;
    let bx = bob.x, by = bob.y;
    if (st !== 'fly') { bx = bob.tx; by = bob.ty + Math.sin(t * 3) * 0.8 + nibble; }
    if (st === 'bite') by += 3;
    if (st === 'reel') { bx = bob.tx - (bob.tx - 110) * reel.prog * 0.8 + Math.sin(t * 15) * 1.5; by = bob.ty + 2; }
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 0.6;
    ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.quadraticCurveTo((tip.x + bx) / 2, Math.max(tip.y, by) + 10, bx, by); ctx.stroke();
    if (st !== 'fly') {                                                         // ripples
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 0.8;
      const r = 4 + ((t * 6) % 6);
      ctx.beginPath(); ctx.ellipse(bx, by + 2, r, r / 3, 0, 0, Math.PI * 2); ctx.stroke();
      if (st === 'bite' || st === 'reel') { ctx.beginPath(); ctx.ellipse(bx, by + 2, r + 5, (r + 5) / 3, 0, 0, Math.PI * 2); ctx.stroke(); }
    }
    if (st === 'bite') {                                                         // only a bit of red shows
      ctx.fillStyle = '#e83a3a'; ctx.fillRect(bx - 2, by - 1, 4, 2);
      text('!', bx, by - 14 - Math.abs(Math.sin(t * 12)) * 3, 16, '#ffd166');
    } else if (st !== 'reel') {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(bx - 2, by, 4, 2);
      ctx.fillStyle = '#e83a3a'; ctx.fillRect(bx - 2, by - 3, 4, 3);
      ctx.fillStyle = '#1d2340'; ctx.fillRect(bx - 0.5, by - 5, 1, 2);
    }
  }
  function drawPower() {
    const x = 40, y = 40, w = 46, h = 7;
    ctx.fillStyle = '#1d2340'; ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = '#3a4060'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = power > 0.75 ? '#c77dff' : power > 0.4 ? '#5ab0ff' : '#7ad37a';
    ctx.fillRect(x, y, w * power, h);
    text('POWER', x + w / 2, y - 6, 7, '#ffffff');
  }
  function drawReel() {
    const r = reel, x = 270, y = 30, w = 16, h = 120;
    ctx.fillStyle = '#1d2340'; ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    ctx.fillStyle = '#2a4a6a'; ctx.fillRect(x, y, w, h);
    const zy = y + h - (r.zone + r.zh) * h;
    ctx.fillStyle = 'rgba(122,211,122,.85)'; ctx.fillRect(x, zy, w, r.zh * h);
    ctx.fillStyle = '#b8f0a8'; ctx.fillRect(x, zy, w, 1); ctx.fillRect(x, zy + r.zh * h - 1, w, 1);
    // fish icon
    const fy = y + h - r.fish * h;
    ctx.save(); ctx.translate(x + w / 2 - 6, fy - 3);
    drawFish(fishId, 0, 0, 0.75, false);
    ctx.restore();
    // progress
    ctx.fillStyle = '#1d2340'; ctx.fillRect(x + w + 5, y - 3, 7, h + 6);
    ctx.fillStyle = r.prog > 0.7 ? '#ffd166' : '#ff9f43';
    ctx.fillRect(x + w + 7, y + h - r.prog * h, 3, r.prog * h);
    text(tr('fs.lift'), 160, 18, 9, '#ffffff');
    text(tr('fs.keep'), 160, 30, 9, '#b8f0a8');
  }
  function drawResult() {
    const r = result, f = FISH[r.id];
    const bw = 200, bh = 112, bx = (W - bw) / 2, by = 30 + Math.max(0, 10 - stT * 60);
    ctx.fillStyle = '#1d2340'; ctx.fillRect(bx - 3, by - 3, bw + 6, bh + 6);
    ctx.fillStyle = '#f4ecd8'; ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = 'rgba(255,209,102,.35)';
    ctx.beginPath(); ctx.arc(W / 2, by + 44, 26 + Math.sin(t * 4) * 2, 0, Math.PI * 2); ctx.fill();
    drawFish(r.id, W / 2 - 24, by + 30, 3, false);
    text(tr(f.junk ? 'fs.oops' : 'fs.caught'), W / 2, by + 12, 9, '#1d2340', 'center', false);
    text(fishName(r.id), W / 2, by + 75, 13, RAR_COLOR[f.rar] === '#e9ecf5' ? '#ffffff' : RAR_COLOR[f.rar]);
    text(f.junk ? tr('fs.junk') : `${r.size.toFixed(1)} cm · ${tr('fs.rar.' + f.rar)}`, W / 2, by + 90, 9, '#1d2340', 'center', false);
    if (r.best) text(tr('fs.best'), W / 2, by + 102, 8, '#e0902a', 'center', false);
    else if (r.note) text(r.note.slice(0, 40), W / 2, by + 102, 7, '#c83a3a', 'center', false);
    if (stT > 0.6) text(tr('fs.again'), W / 2, by + bh + 14, 9, '#ffffff');
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    drawScene();
    const tip = drawMe();
    drawBobber(tip);
    if (st === 'charge') drawPower();
    if (st === 'reel') drawReel();
    if (st === 'result') drawResult();
    if (st === 'idle') text(msgT > 0 ? msg : tr('fs.cast'), 160, 18, 10, msgT > 0 ? '#ffd166' : '#ffffff');
    else if (st === 'charge') text(tr('fs.farther'), 160, 18, 10, '#ffffff');
    else if (st === 'wait') text(tr('fs.wait'), 160, 18, 10, '#ffffff');
    else if (st === 'bite') text(tr('fs.now'), 160, 18, 12, '#ffd166');
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    update(dt); render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
