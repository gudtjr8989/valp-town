// VALP Town - Tower Breaker (2026-12-20).
// A brick-breaking game: the bricks are laid out in the shape of the VALP Tower (lantern dome, stone tower,
// blue roofs with gold trim, marble pillars, banners and the big door). Solo, works for guests, no server.
// Best score: localStorage 'valp_best_breaker'.  Effects: js/juice.js (VALPFx).  Controls: mouse / keys / finger.
// Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
VALPLang.add({ vi: {
    'bk.title': '🧱 Phá Tháp',
    'bk.intro': 'Tháp VALP được xây bằng gạch! Nảy bóng và phá <b>hết mọi viên gạch</b>. Hãy hứng các vật phẩm rơi xuống.',
    'bk.pick': 'Ai sẽ cầm ván?', 'bk.start': '▶ Bắt đầu', 'bk.controls': 'Điều khiển',
    'bk.controlsText': 'Di chuyển: chuột, hoặc ← → / A D · Bắn bóng: nhấp chuột hoặc Space · Tạm dừng: P<br>Điện thoại: trượt ngón tay ở bất kỳ đâu, chạm để bắn bóng.',
    'bk.arcade': '🕹️ Khu trò chơi', 'bk.back': 'Về làng', 'bk.best': '🏆 Kỷ lục: {score} (màn {lv})', 'bk.noBest': 'Chưa có kỷ lục. Hãy là người đầu tiên!',
    'bk.level': 'MÀN {n}', 'bk.tapLaunch': 'Chạm để bắn bóng!', 'bk.clickLaunch': 'Nhấp chuột hoặc Space để bắn bóng!',
    'bk.paused': '⏸ Tạm dừng', 'bk.resume': '▶ Chơi tiếp', 'bk.menu': 'Menu', 'bk.again': '🔁 Chơi lại', 'bk.next': '▶ Màn tiếp theo',
    'bk.clear': '🎉 Qua màn {n}!', 'bk.over': '💥 Thua rồi', 'bk.score': 'Điểm: <b>{score}</b>', 'bk.newBest': '🏆 Kỷ lục mới!',
    'bk.bonus': 'Thưởng mạng còn lại: +{n}', 'bk.ready1': 'Phá hết gạch của Tháp VALP!', 'bk.ready2': '3 mạng · hứng ⚡🔥➕🐢❤️',
    'bk.combo': 'COMBO x{n}', 'bk.stage1': 'Tháp ngày nắng', 'bk.stage2': 'Tháp ban đêm', 'bk.stage3': 'Đỉnh ngọn hải đăng',
    'bk.loop': 'Vòng {r}: nhanh hơn!',
    'bk.it.wide': '➕ Ván rộng (15 giây)', 'bk.it.multi': '⚡ Ba quả bóng', 'bk.it.fire': '🔥 Bóng lửa: xuyên qua gạch (7 giây)',
    'bk.it.slow': '🐢 Bóng chậm (10 giây)', 'bk.it.life': '❤️ Thêm một mạng', 'bk.it.shield': '🛡️ Khiên: cứu một quả bóng',
    'bk.aim': 'Ngắm rồi bắn!', 'bk.slide': 'Trượt ngón tay', 'bk.lastOnes': 'Chỉ còn {n} viên!'
  } });
VALPLang.add({
  en: {
    'bk.title': '🧱 Tower Breaker',
    'bk.intro': 'The VALP Tower is made of bricks! Bounce the ball and break <b>every brick</b>. Catch the items that fall.',
    'bk.pick': 'Who rides the board?', 'bk.start': '▶ Start', 'bk.controls': 'Controls',
    'bk.controlsText': 'Move: mouse, or ← → / A D · Launch: click or Space · Pause: P<br>Phone: slide your finger anywhere, tap to launch.',
    'bk.arcade': '🕹️ Arcade', 'bk.back': 'Back to town', 'bk.best': '🏆 Best: {score} (level {lv})', 'bk.noBest': 'No best score yet. Be the first!',
    'bk.level': 'LV {n}', 'bk.tapLaunch': 'Tap to launch!', 'bk.clickLaunch': 'Click or Space to launch!',
    'bk.paused': '⏸ Paused', 'bk.resume': '▶ Continue', 'bk.menu': 'Menu', 'bk.again': '🔁 Play again', 'bk.next': '▶ Next level',
    'bk.clear': '🎉 Level {n} clear!', 'bk.over': '💥 Game over', 'bk.score': 'Score: <b>{score}</b>', 'bk.newBest': '🏆 New best score!',
    'bk.bonus': 'Lives bonus: +{n}', 'bk.ready1': 'Break every brick of the VALP Tower!', 'bk.ready2': '3 lives · catch ⚡🔥➕🐢❤️',
    'bk.combo': 'COMBO x{n}', 'bk.stage1': 'Sunny tower', 'bk.stage2': 'Tower at night', 'bk.stage3': 'The lighthouse top',
    'bk.loop': 'Round {r}: faster!',
    'bk.it.wide': '➕ Wide board (15 s)', 'bk.it.multi': '⚡ Three balls', 'bk.it.fire': '🔥 Fire ball: goes through bricks (7 s)',
    'bk.it.slow': '🐢 Slow ball (10 s)', 'bk.it.life': '❤️ One more life', 'bk.it.shield': '🛡️ Shield: saves one ball',
    'bk.aim': 'Aim, then launch!', 'bk.slide': 'Slide your finger', 'bk.lastOnes': 'Only {n} left!'
  },
  ko: {
    'bk.title': '🧱 타워 브레이커',
    'bk.intro': 'VALP 타워가 벽돌로 되어 있어요! 공을 튕겨서 <b>벽돌을 모두</b> 깨 보세요. 떨어지는 아이템을 받아요.',
    'bk.pick': '판자에 누가 탈까요?', 'bk.start': '▶ 시작', 'bk.controls': '조작',
    'bk.controlsText': '이동: 마우스, 또는 ← → / A D · 발사: 클릭 또는 Space · 멈춤: P<br>휴대폰: 화면 아무 곳이나 손가락으로 밀고, 톡 눌러서 발사.',
    'bk.arcade': '🕹️ 오락실', 'bk.back': '마을로 돌아가기', 'bk.best': '🏆 최고 점수: {score} (레벨 {lv})', 'bk.noBest': '아직 최고 점수가 없어요. 첫 기록을 세워 보세요!',
    'bk.level': 'LV {n}', 'bk.tapLaunch': '톡 눌러서 발사!', 'bk.clickLaunch': '클릭 또는 Space로 발사!',
    'bk.paused': '⏸ 잠깐 멈춤', 'bk.resume': '▶ 계속하기', 'bk.menu': '메뉴', 'bk.again': '🔁 다시 하기', 'bk.next': '▶ 다음 레벨',
    'bk.clear': '🎉 레벨 {n} 성공!', 'bk.over': '💥 게임 끝', 'bk.score': '점수: <b>{score}</b>', 'bk.newBest': '🏆 최고 점수 갱신!',
    'bk.bonus': '남은 목숨 보너스: +{n}', 'bk.ready1': 'VALP 타워의 벽돌을 모두 깨세요!', 'bk.ready2': '목숨 3개 · ⚡🔥➕🐢❤️ 아이템을 받아요',
    'bk.combo': '콤보 x{n}', 'bk.stage1': '맑은 날의 타워', 'bk.stage2': '밤의 타워', 'bk.stage3': '등대 꼭대기',
    'bk.loop': '{r}바퀴째: 더 빨라요!',
    'bk.it.wide': '➕ 넓은 판자 (15초)', 'bk.it.multi': '⚡ 공 3개', 'bk.it.fire': '🔥 불공: 벽돌을 뚫고 지나가요 (7초)',
    'bk.it.slow': '🐢 느린 공 (10초)', 'bk.it.life': '❤️ 목숨 하나 더', 'bk.it.shield': '🛡️ 방패: 떨어지는 공을 한 번 막아 줘요',
    'bk.aim': '화살표를 보고 발사!', 'bk.slide': '손가락을 옆으로 밀어요', 'bk.lastOnes': '{n}개 남았어요!'
  }
});

(() => {
  const tr = (k, v) => VALPLang.t(k, v);
  const $ = id => document.getElementById(id);
  const isTouch = VALPTouch.isTouch;

  // ---------- size: a tall court, 20 bricks across ----------
  const W = 320, H = 480, COLS = 20, BW = 16, BH = 10, TOP = 40;
  const PAD_Y = 432, BALL_R = 3.5, SHIELD_Y = 458;

  // ---------- the bricks ----------
  // g gold trim · D dome · L lantern light · s stone · S hard stone · C gold crest · B blue roof
  // P marble pillar · W marble wall · F banner · O big door · R railing (iron)
  const T = {
    g: { c: '#e8b84a', hp: 1, pts: 20 }, D: { c: '#2f4f93', hp: 1, pts: 10 }, L: { c: '#fff1a8', hp: 1, pts: 30, drop: 1, glow: 1 },
    s: { c: '#bdb19c', hp: 1, pts: 10, mortar: 1 }, S: { c: '#968b7a', hp: 2, pts: 20, mortar: 1 }, C: { c: '#ffd23f', hp: 2, pts: 50, drop: 1, crest: 1 },
    B: { c: '#3f66b5', hp: 1, pts: 10, tile: 1 }, P: { c: '#eceaf5', hp: 2, pts: 20, pillar: 1 }, W: { c: '#c9c6d8', hp: 1, pts: 10 },
    F: { c: '#2856a8', hp: 1, pts: 30, drop: 0.6, banner: 1 }, O: { c: '#6b3f22', hp: 3, pts: 60, door: 1 }, R: { c: '#59606f', hp: 2, pts: 20 }
  };
  const STAGES = [
    { name: 'bk.stage1', sky: ['#7cc4f0', '#cdeeff'], map: [
      '.........gg.........',
      '........DDDD........',
      '.......DDDDDD.......',
      '.......gLLLLg.......',
      '.......gLLLLg.......',
      '......gggggggg......',
      '.......ssssss.......',
      '.......ssCCss.......',
      '.......ssssss.......',
      '.......SSSSSS.......',
      '.g.....ssggss.....g.',
      'gBg...ssgBBgss...gBg',
      'BBBg..sgBBBBgs..gBBB',
      'BBBBBBgBBCCBBgBBBBBB',
      'gggggggggggggggggggg',
      'PWWPWPPWWWWWWPPWPWWP',
      'PWWPFPPWWOOWWPPFPWWP',
      'PWWPFPPWWOOWWPPFPWWP',
      'SSSSSSSSSOOSSSSSSSSS'] },
    { name: 'bk.stage2', sky: ['#121838', '#3a3170'], night: 1, map: [
      '.........gg.........',
      '........DDDD........',
      '.......DDDDDD.......',
      '......gLLLLLLg......',
      '......gLLCCLLg......',
      '......gLLLLLLg......',
      '.....gggggggggg.....',
      '.....R.R.R.R.R.R....',
      '......SsSsSsSs......',
      '......sSsSsSsS......',
      '..gg..SsSCCsSs..gg..',
      '.gBBg.sSsSsSsS.gBBg.',
      'gBBBBgSSSSSSSSgBBBBg',
      'BBBBBBBgBBBBgBBBBBBB',
      'gggggggggggggggggggg',
      'PFWPWPPWWOOWWPPWPFWP',
      'PFWPWPPWWOOWWPPWPFWP',
      'SSSSSSSSSOOSSSSSSSSS'] },
    { name: 'bk.stage3', sky: ['#f08a5d', '#ffd6a5'], map: [
      '.........gg.........',
      '.........gg.........',
      '.......DDDDDD.......',
      '.....DDDDDDDDDD.....',
      '....DDDDDDDDDDDD....',
      '...gggggggggggggg...',
      '...gLLLLLLLLLLLLg...',
      '...gLLLLLCCLLLLLg...',
      '...gLLLLLCCLLLLLg...',
      '...gLLLLLLLLLLLLg...',
      '..gggggggggggggggg..',
      '..R.R.R.R.R.R.R.R.R.',
      '...SSSSSSSSSSSSSS...',
      '....ssssssssssss....',
      '....sSsSsSsSsSsS....',
      '....ssssCCCCssss....',
      '....sSsSsSsSsSsS....',
      '....ssssssssssss....'] }
  ];

  // ---------- falling items ----------
  const ITEMS = [
    { id: 'wide', e: '➕', w: 3 }, { id: 'multi', e: '⚡', w: 3 }, { id: 'fire', e: '🔥', w: 2 }, { id: 'slow', e: '🐢', w: 2 }, { id: 'life', e: '❤️', w: 1 }, { id: 'shield', e: '🛡️', w: 2 }
  ];
  const pickItem = () => { let r = Math.random() * ITEMS.reduce((a, b) => a + b.w, 0); for (const it of ITEMS) { if ((r -= it.w) < 0) return it; } return ITEMS[0]; };

  // ---------- riders (town characters) ----------
  const RIDERS = ['fruckee', 'blue_rabbit', 'hohoia', 'gaebulbul', 'dont_sleeping', 'jummy2', 'little_ghost', 'dunkin', 'guest_boy', 'guest_girl'];
  const BEST_KEY = 'valp_best_breaker', RIDER_KEY = 'valp_breaker_rider';
  let rider = RIDERS[0];
  try { const r = localStorage.getItem(RIDER_KEY); if (RIDERS.includes(r)) rider = r; } catch (e) { /* private mode */ }
  const riderImg = new Image();
  const loadRider = () => { riderImg.src = `images/character/${rider}_pixel.png`; };
  loadRider();

  function renderChars() {
    $('chars').innerHTML = RIDERS.map(id => `<button type="button" data-r="${id}" class="${id === rider ? 'on' : ''}" title="${id}">
      <img src="images/character/${id}_pixel.png" alt="${id}"></button>`).join('');
    $('chars').querySelectorAll('button').forEach(b => b.onclick = () => {
      rider = b.dataset.r; loadRider();
      try { localStorage.setItem(RIDER_KEY, rider); } catch (e) { /* ignore */ }
      renderChars(); sfx('pick');
    });
  }
  function getBest() { try { return JSON.parse(localStorage.getItem(BEST_KEY) || 'null'); } catch (e) { return null; } }
  function renderMenu() {
    const b = getBest();
    $('bestLine').textContent = b ? tr('bk.best', { score: b.score, lv: b.level }) : tr('bk.noBest');
    $('itemList').innerHTML = ['wide', 'multi', 'fire', 'slow', 'shield', 'life'].map(k => `<li>${tr('bk.it.' + k)}</li>`).join('');
  }
  VALPLang.onChange(() => { renderMenu(); });

  // ---------- tiny sounds (Web Audio, no files) ----------
  let muted = false, ac = null;
  try { muted = localStorage.getItem('valp_breaker_mute') === '1'; } catch (e) { /* ignore */ }
  const soundBtn = $('soundBtn');
  const showSound = () => { soundBtn.textContent = muted ? '🔇' : '🔊'; };
  showSound();
  soundBtn.onclick = e => { e.stopPropagation(); muted = !muted; showSound(); try { localStorage.setItem('valp_breaker_mute', muted ? '1' : '0'); } catch (er) { /* ignore */ } };
  function tone(f, dur, type = 'square', vol = 0.06, slide = 0) {
    if (muted) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, f + slide), t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch (e) { /* no audio */ }
  }
  function sfx(k, n = 0) {
    if (k === 'pad') tone(330, 0.07, 'square', 0.05);
    else if (k === 'brick') tone(520 + Math.min(n, 12) * 45, 0.06, 'square', 0.045);
    else if (k === 'hard') tone(200, 0.05, 'triangle', 0.07);
    else if (k === 'wall') tone(260, 0.03, 'triangle', 0.03);
    else if (k === 'item') { tone(660, 0.08); setTimeout(() => tone(990, 0.1), 70); }
    else if (k === 'lose') tone(300, 0.45, 'sawtooth', 0.05, -220);
    else if (k === 'clear') [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.14, 'square', 0.05), i * 110));
    else if (k === 'pick') tone(880, 0.05, 'square', 0.03);
  }

  // ---------- canvas ----------
  const cv = $('game'), ctx = cv.getContext('2d');
  let k = 2, fit = 1;
  function resize() {
    fit = VALPTouch.place(cv, W, H, { top: 56, bottom: 0, side: 0 });   // phone upright: below the ⏸ 🔊 ✕ buttons
    const dpr = Math.min(devicePixelRatio || 1, 2);
    k = Math.max(1, Math.ceil(fit * dpr));
    cv.width = W * k; cv.height = H * k;
  }
  addEventListener('resize', resize); resize();
  const fx = VALPFx.create();

  // ---------- game state ----------
  let G = null;            // the running game
  let state = 'menu';      // menu | serve | play | pause | between | over
  let bg = null;           // background for this stage, drawn once

  function newGame() {
    G = { score: 0, lives: 3, level: 1, combo: 0, maxCombo: 0, padW: 52, padX: W / 2, balls: [], items: [], bricks: [], left: 0,
      wideT: 0, fireT: 0, slowT: 0, t: 0, shield: 0, chunks: [], noHitT: 0, squash: 0, hop: 0, moved: 0 };
    buildLevel();
  }
  const stageOf = lv => STAGES[(lv - 1) % STAGES.length];
  const roundOf = lv => Math.floor((lv - 1) / STAGES.length) + 1;
  const baseSpeed = () => Math.min(330, 200 + (G.level - 1) * 12);

  function buildLevel() {
    const st = stageOf(G.level), extra = roundOf(G.level) - 1;
    G.bricks = []; G.left = 0;
    st.map.forEach((line, r) => {
      for (let c = 0; c < COLS; c++) {
        const ch = line[c], t = T[ch];
        if (!t) continue;
        const hp = Math.min(t.hp + (st.night && ch === 's' ? 1 : 0) + extra, 5);
        G.bricks.push({ x: c * BW, y: TOP + r * BH, ch, t, hp, max: hp, hit: 0 });
        G.left++;
      }
    });
    G.items = []; G.chunks = []; G.wideT = G.fireT = G.slowT = 0;
    bg = drawBackground(st);
    serve();
  }
  function serve() {
    G.balls = [{ x: G.padX + 15, y: PAD_Y - BALL_R - 1, vx: 0, vy: 0, stuck: true }];
    G.combo = 0; state = 'serve';
  }
  // aim arrow on the board: it swings left and right, the ball flies where it points when you launch
  const aimDeg = () => Math.sin(G.t * 2.2) * 50;
  function launch() {
    if (state !== 'serve') return;
    const sp = baseSpeed(), a = (-90 + aimDeg()) * Math.PI / 180;
    for (const b of G.balls) if (b.stuck) { b.stuck = false; b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; }
    state = 'play'; sfx('pad'); G.noHitT = 0; G.hop = 0.25;
    fx.ring(G.padX, PAD_Y - 4, { color: '#fff', r: 14, life: 0.25 });
  }

  // ---------- background (sky, clouds or stars, town hills) ----------
  function drawBackground(st) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const b = c.getContext('2d');
    const sky = b.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, st.sky[0]); sky.addColorStop(1, st.sky[1]);
    b.fillStyle = sky; b.fillRect(0, 0, W, H);
    if (st.night) {
      for (let i = 0; i < 70; i++) { b.fillStyle = `rgba(255,255,255,${0.3 + Math.random() * 0.7})`; b.fillRect(Math.floor(Math.random() * W), Math.floor(Math.random() * 330), 1, 1); }
      b.fillStyle = '#f7f1c8'; b.beginPath(); b.arc(270, 70, 14, 0, Math.PI * 2); b.fill();
      b.fillStyle = st.sky[0]; b.beginPath(); b.arc(276, 65, 12, 0, Math.PI * 2); b.fill();
    } else {
      b.fillStyle = 'rgba(255,255,255,.75)';
      [[40, 70, 1], [250, 50, 1.3], [150, 250, 0.9], [280, 300, 1.1]].forEach(([x, y, s]) => {
        b.beginPath(); b.ellipse(x, y, 22 * s, 7 * s, 0, 0, Math.PI * 2); b.ellipse(x + 12 * s, y - 5 * s, 13 * s, 7 * s, 0, 0, Math.PI * 2); b.fill();
      });
    }
    // hills and the town ground
    b.fillStyle = st.night ? '#1d3a2c' : '#6fbf62';
    b.beginPath(); b.moveTo(0, 410); for (let x = 0; x <= W; x += 8) b.lineTo(x, 400 + Math.sin(x / 37) * 8); b.lineTo(W, H); b.lineTo(0, H); b.fill();
    b.fillStyle = st.night ? '#16291f' : '#4e9a4a'; b.fillRect(0, 446, W, H - 446);
    b.fillStyle = st.night ? '#2a2f3d' : '#c9b48a'; b.fillRect(0, 452, W, 3);
    return c;
  }

  // ---------- input ----------
  const keys = {};
  addEventListener('keydown', e => {
    if (['ArrowLeft', 'ArrowRight', 'a', 'd', 'A', 'D'].includes(e.key)) keys[e.key.toLowerCase()] = 1;
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowUp') { if (state === 'serve') { launch(); e.preventDefault(); } }
    if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { if (state === 'play' || state === 'serve') pause(); else if (state === 'pause') resume(); }
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = 0; });
  const toGameX = clientX => { const r = cv.getBoundingClientRect(); return (clientX - r.left) / r.width * W; };
  // touch: the board follows how far the finger slides (relative), so the finger never hides the board
  let touchId = null, touchLastX = 0, touchMoved = 0, touchStartT = 0;
  addEventListener('pointerdown', e => {
    if (state !== 'play' && state !== 'serve') return;
    if (e.target.closest('button, a, .overlay')) return;
    if (e.pointerType === 'mouse') { G.padX = toGameX(e.clientX); launch(); return; }
    touchId = e.pointerId; touchLastX = e.clientX; touchMoved = 0; touchStartT = performance.now();
  });
  addEventListener('pointermove', e => {
    if (!G || (state !== 'play' && state !== 'serve')) return;
    if (e.pointerType === 'mouse') { G.padX = toGameX(e.clientX); return; }
    if (e.pointerId !== touchId) return;
    const r = cv.getBoundingClientRect(), dx = (e.clientX - touchLastX) / r.width * W * 1.4;
    touchLastX = e.clientX; touchMoved += Math.abs(dx); G.padX += dx; G.moved += Math.abs(dx);
  });
  addEventListener('pointerup', e => {
    if (e.pointerId !== touchId) return;
    touchId = null;
    if (touchMoved < 6 && performance.now() - touchStartT < 350) launch();
  });

  // ---------- update ----------
  function hitBrick(br, ball) {
    br.hp--; br.hit = 0.15;
    if (br.hp > 0) { sfx('hard'); G.noHitT = 0; fx.sparks(br.x + BW / 2, br.y + BH / 2, { n: 4, color: '#fff', speed: 60, life: 0.2, size: 2 }); return; }
    G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo);
    const mult = 1 + Math.floor(G.combo / 5) * 0.5, pts = Math.round(br.t.pts * mult);
    G.score += pts; G.left--; G.noHitT = 0;
    for (let i = 0; i < 4; i++) G.chunks.push({ x: br.x + (i % 2) * 8 + 4, y: br.y + (i >> 1) * 5 + 2, vx: (Math.random() - 0.5) * 90 + (ball ? ball.vx * 0.15 : 0),
      vy: -40 - Math.random() * 60, r: 0, vr: (Math.random() - 0.5) * 12, c: br.t.c, life: 0.9 });
    if (G.chunks.length > 160) G.chunks.splice(0, G.chunks.length - 160);
    if (G.left > 0 && G.left <= 3) fx.text(W / 2, 300, tr('bk.lastOnes', { n: G.left }), { color: '#ffd166', size: 12, life: 1 });
    sfx('brick', G.combo);
    const cx = br.x + BW / 2, cy = br.y + BH / 2;
    fx.sparks(cx, cy, { n: 8, colors: [br.t.c, '#fff', '#ffe08a'], speed: 110, life: 0.4, size: 2 });
    if (br.ch === 'C' || br.ch === 'O') { fx.burst(cx, cy, 'heavy', '#fde047'); fx.shake(3, 0.2); fx.hitstop(0.05); }
    else if (br.ch === 'L') { fx.ring(cx, cy, { color: '#fff1a8', r: 20, life: 0.35 }); }
    else fx.shake(1.2, 0.08);
    if (G.combo > 0 && G.combo % 5 === 0) fx.text(cx, cy - 6, tr('bk.combo', { n: G.combo }), { color: '#ffd166', size: 10 });
    else fx.text(cx, cy, '+' + pts, { color: '#fff', size: 7, life: 0.6 });
    const chance = br.t.drop || 0.08;
    if (Math.random() < chance) G.items.push({ x: cx, y: cy, it: pickItem(), vy: 55 });
    if (G.left <= 0) levelClear();
  }

  function step(dt) {
    G.t += dt;
    // board
    const speed = 300;
    if (keys.arrowleft || keys.a) G.padX -= speed * dt;
    if (keys.arrowright || keys.d) G.padX += speed * dt;
    const pw = G.wideT > 0 ? G.padW * 1.6 : G.padW;
    G.padX = Math.max(pw / 2, Math.min(W - pw / 2, G.padX));
    for (const key of ['wideT', 'fireT', 'slowT']) if (G[key] > 0) G[key] = Math.max(0, G[key] - dt);

    // balls
    const sMul = G.slowT > 0 ? 0.65 : 1;
    for (const b of G.balls) {
      if (b.stuck) { b.x = G.padX + 15; b.y = PAD_Y - BALL_R - 1; continue; }   // next to the rider, not behind it
      const dist = Math.hypot(b.vx, b.vy) * sMul * dt, n = Math.max(1, Math.ceil(dist / 3));
      for (let i = 0; i < n && !b.dead; i++) moveBall(b, dt * sMul / n, pw);
      (b.trail = b.trail || []).push(b.x, b.y); if (b.trail.length > 16) b.trail.splice(0, 2);
    }
    G.balls = G.balls.filter(b => !b.dead);
    if (!G.balls.length && state === 'play') loseLife();

    // items
    for (const it of G.items) {
      it.y += it.vy * dt; it.vy = Math.min(140, it.vy + 40 * dt);
      if (it.y > PAD_Y - 8 && it.y < PAD_Y + 10 && Math.abs(it.x - G.padX) < pw / 2 + 6) { it.got = true; takeItem(it); }
      if (it.y > H + 10) it.got = true;
    }
    G.items = G.items.filter(i => !i.got);
    for (const br of G.bricks) if (br.hit > 0) br.hit -= dt;
    stepChunks(dt);
    if (G.squash > 0) G.squash = Math.max(0, G.squash - dt);
    if (G.hop > 0) G.hop = Math.max(0, G.hop - dt);
    // no brick touched for a long time (ball stuck in a loop): give every ball a small random turn
    if (state === 'play' && (G.noHitT += dt) > 9) {
      G.noHitT = 0;
      for (const b of G.balls) { const a = Math.atan2(b.vy, b.vx) + (Math.random() < 0.5 ? -1 : 1) * (0.25 + Math.random() * 0.2), sp = Math.hypot(b.vx, b.vy); b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; }
    }
  }
  function stepChunks(dt) {
    for (const c of G.chunks) { c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 420 * dt; c.r += c.vr * dt; c.life -= dt; }
    G.chunks = G.chunks.filter(c => c.life > 0 && c.y < H);
  }

  function moveBall(b, dt, pw) {
    const px = b.x, py = b.y;
    b.x += b.vx * dt; b.y += b.vy * dt;
    // walls
    if (b.x < BALL_R) { b.x = BALL_R; b.vx = Math.abs(b.vx); sfx('wall'); }
    if (b.x > W - BALL_R) { b.x = W - BALL_R; b.vx = -Math.abs(b.vx); sfx('wall'); }
    if (b.y < 26 + BALL_R) { b.y = 26 + BALL_R; b.vy = Math.abs(b.vy); sfx('wall'); }
    // board
    if (b.vy > 0 && b.y + BALL_R >= PAD_Y && py + BALL_R <= PAD_Y + 2 && Math.abs(b.x - G.padX) <= pw / 2 + BALL_R) {
      const off = (b.x - G.padX) / (pw / 2);                 // -1 .. 1
      const ang = (-90 + off * 62) * Math.PI / 180;
      const sp = Math.min(baseSpeed() * 1.35, Math.hypot(b.vx, b.vy) * 1.012);
      b.vx = Math.cos(ang) * sp; b.vy = Math.sin(ang) * sp; b.y = PAD_Y - BALL_R;
      G.combo = 0; sfx('pad'); VALPTouch.buzz(8); G.squash = 0.12; G.hop = 0.18;
      fx.dust(b.x, PAD_Y, { n: 4, color: '#fff' });
      return;
    }
    if (G.shield > 0 && b.vy > 0 && b.y + BALL_R >= SHIELD_Y) {
      b.y = SHIELD_Y - BALL_R; b.vy = -Math.abs(b.vy); G.shield--; sfx('item');
      fx.ring(b.x, SHIELD_Y, { color: '#7fd3ff', r: 26, life: 0.4 }); fx.sparks(b.x, SHIELD_Y, { n: 10, color: '#bfe9ff', speed: 120 });
      return;
    }
    if (b.y > H + 8) { b.dead = true; return; }
    // bricks
    for (const br of G.bricks) {
      if (br.hp <= 0) continue;
      if (b.x + BALL_R < br.x || b.x - BALL_R > br.x + BW || b.y + BALL_R < br.y || b.y - BALL_R > br.y + BH) continue;
      hitBrick(br, b);
      if (G.fireT > 0) continue;                 // fire ball goes straight through
      // bounce off the side we came from
      const fromSide = px + BALL_R <= br.x || px - BALL_R >= br.x + BW;
      if (fromSide) { b.vx = -b.vx; b.x = px; } else { b.vy = -b.vy; b.y = py; }
      break;
    }
    // never let a ball fly almost flat (boring endless sideways bounces)
    const sp = Math.hypot(b.vx, b.vy);
    if (Math.abs(b.vy) < sp * 0.28) { b.vy = Math.sign(b.vy || -1) * sp * 0.28; b.vx = Math.sign(b.vx) * Math.sqrt(sp * sp - b.vy * b.vy); }
  }

  function takeItem(it) {
    const id = it.it.id;
    sfx('item'); VALPTouch.buzz(20);
    fx.text(it.x, PAD_Y - 14, it.it.e, { size: 14, life: 0.8 });
    fx.ring(it.x, PAD_Y, { color: '#ffd166', r: 22, life: 0.35 });
    G.score += 25;
    if (id === 'wide') G.wideT = 15;
    else if (id === 'fire') G.fireT = 7;
    else if (id === 'slow') G.slowT = 10;
    else if (id === 'life') G.lives = Math.min(6, G.lives + 1);
    else if (id === 'shield') G.shield = Math.min(3, G.shield + 1);
    else if (id === 'multi') {
      const src = G.balls.find(b => !b.stuck) || G.balls[0];
      if (!src) return;
      if (src.stuck) launch();
      const sp = Math.max(baseSpeed(), Math.hypot(src.vx, src.vy));
      const add = [];
      for (const d of [-30, 30]) {
        const a = Math.atan2(src.vy, src.vx) + d * Math.PI / 180;
        add.push({ x: src.x, y: src.y, vx: Math.cos(a) * sp, vy: -Math.abs(Math.sin(a) * sp) });
      }
      if (G.balls.length < 12) G.balls.push(...add);
    }
  }

  function loseLife() {
    G.lives--; sfx('lose'); fx.shake(6, 0.35); fx.flash('#ff3b3b', 0.2, 0.35); VALPTouch.buzz(120);
    G.items = []; G.wideT = G.fireT = G.slowT = 0;
    if (G.lives <= 0) { gameOver(); return; }
    serve();
  }

  function saveBest() {
    const b = getBest();
    if (!b || G.score > b.score) {
      try { localStorage.setItem(BEST_KEY, JSON.stringify({ score: G.score, level: G.level, at: Date.now() })); } catch (e) { /* ignore */ }
      return true;
    }
    return false;
  }

  function levelClear() {
    state = 'between';
    const bonus = G.lives * 100;
    G.score += bonus;
    sfx('clear'); fx.flash('#fff', 0.2, 0.4);
    setTimeout(() => {
      const nextRound = roundOf(G.level + 1);
      showMsg(tr('bk.clear', { n: G.level }),
        `<p>${tr('bk.score', { score: G.score })}</p><p class="hint">${tr('bk.bonus', { n: bonus })}</p>` +
        (nextRound > 1 && stageOf(G.level + 1) === STAGES[0] ? `<p>${tr('bk.loop', { r: nextRound })}</p>` : ''),
        [{ t: tr('bk.next'), cls: 'gold', fn: () => { G.level++; buildLevel(); startCountdown(); } }]);
    }, 700);
  }
  function gameOver() {
    state = 'over';
    const isBest = saveBest();
    setTimeout(() => {
      showMsg(tr('bk.over'), `<p>${tr('bk.score', { score: G.score })} · ${tr('bk.level', { n: G.level })}</p>` + (isBest ? `<p style="color:var(--gold)">${tr('bk.newBest')}</p>` : ''),
        [{ t: tr('bk.again'), cls: 'gold', fn: startGame }, { t: tr('bk.menu'), cls: 'ghost', fn: toMenu }]);
      if (window.VALPScores) VALPScores.show('breaker', G.score, $('msgBody'), { inside: true });   // online ranking (js/scores.js)
      if (window.VALPFinishBar) VALPFinishBar.attach($('msg').querySelector('.box'), $('msgBtns').firstElementChild);   // [again][arcade][town]
    }, 600);
  }

  function showMsg(title, body, btns) {
    $('msgTitle').textContent = title; $('msgBody').innerHTML = body;
    const box = $('msgBtns'); box.innerHTML = '';
    btns.forEach(b => { const el = document.createElement('button'); el.type = 'button'; el.className = 'btn ' + (b.cls || ''); el.textContent = b.t; el.onclick = () => { $('msg').hidden = true; b.fn(); }; box.appendChild(el); });
    $('msg').hidden = false;
  }
  let prevState = 'play';
  function pause() {
    prevState = state; state = 'pause';
    showMsg(tr('bk.paused'), `<p>${tr('bk.score', { score: G.score })}</p>`,
      [{ t: tr('bk.resume'), cls: 'gold', fn: resume }, { t: tr('bk.menu'), cls: 'ghost', fn: () => { saveBest(); toMenu(); } }]);
  }
  function resume() { $('msg').hidden = true; state = prevState; last = performance.now(); }
  $('pauseBtn').onclick = e => { e.stopPropagation(); if (state === 'play' || state === 'serve') pause(); };
  addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') pause(); });

  function startCountdown() {
    state = 'between';
    VALPTouch.countdown([tr(stageOf(G.level).name) + ' · ' + tr('bk.level', { n: G.level })], 2).then(() => { if (state === 'between') serve(); });
  }
  function startGame() {
    $('menu').hidden = true; $('msg').hidden = true; $('pauseBtn').hidden = false;
    fx.clear(); newGame();
    state = 'between';
    VALPTouch.countdown([tr('bk.ready1'), tr('bk.ready2')]).then(() => { if (state === 'between') serve(); });
  }
  function toMenu() {
    VALPTouch.stopCountdown(); state = 'menu'; $('msg').hidden = true; $('pauseBtn').hidden = true;
    renderMenu(); $('menu').hidden = false;
  }
  $('startBtn').onclick = startGame;
  VALPTouch.exitButton({ ask: () => state === 'play' || state === 'serve', onExit: () => { if (G) saveBest(); }, gear: false });

  // ---------- drawing ----------
  const shade = (hex, f) => {
    const n = parseInt(hex.slice(1), 16);
    const ch = s => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * f)));
    return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
  };
  function drawBrick(br) {
    const { x, y, t } = br;
    const dmg = br.max > 1 ? 1 - (br.max - br.hp) * 0.14 : 1;
    let col = t.c;
    if (t.glow) { const p = 0.85 + Math.sin(G.t * 5 + x * 0.1) * 0.15; ctx.fillStyle = `rgba(255,240,160,${0.35 * p})`; ctx.fillRect(x - 2, y - 2, BW + 4, BH + 4); }
    ctx.fillStyle = shade(col, dmg); ctx.fillRect(x, y, BW, BH);
    ctx.fillStyle = shade(col, dmg * 1.18); ctx.fillRect(x, y, BW, 2);
    ctx.fillStyle = shade(col, dmg * 0.72); ctx.fillRect(x, y + BH - 2, BW, 2);
    if (t.mortar) { ctx.fillStyle = shade(col, 0.8); ctx.fillRect(x + ((y / BH) % 2 ? 4 : 11), y + 2, 1, BH - 4); }
    if (t.tile) { ctx.fillStyle = shade(col, 0.8); ctx.fillRect(x + 7, y + 2, 1, BH - 4); }
    if (t.pillar) { ctx.fillStyle = '#b7b3c8'; ctx.fillRect(x + 3, y + 1, 1, BH - 2); ctx.fillRect(x + 12, y + 1, 1, BH - 2); }
    if (t.banner) { ctx.fillStyle = '#e8b84a'; ctx.fillRect(x + 6, y + 3, 4, 4); }
    if (t.crest) { ctx.fillStyle = '#9a6b12'; ctx.fillRect(x + 6, y + 2, 4, 6); ctx.fillStyle = '#fff6c8'; ctx.fillRect(x + 7, y + 3, 2, 2); }
    if (t.door) { ctx.fillStyle = '#c99a3d'; ctx.fillRect(x + (x % 32 ? 2 : 13), y + 4, 1, 2); ctx.fillStyle = shade(col, 0.6); ctx.fillRect(x + 7, y, 1, BH); }
    if (br.max > 1 && br.hp < br.max) { ctx.fillStyle = 'rgba(20,20,30,.55)'; ctx.fillRect(x + 4, y + 3, 1, 4); ctx.fillRect(x + 5, y + 5, 3, 1); ctx.fillRect(x + 10, y + 2, 1, 3); }
    if (br.hit > 0) { ctx.fillStyle = `rgba(255,255,255,${br.hit * 4})`; ctx.fillRect(x, y, BW, BH); }
    ctx.strokeStyle = 'rgba(16,19,27,.45)'; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, BW - 1, BH - 1);
  }
  function drawBoard() {
    const pw = G.wideT > 0 ? G.padW * 1.6 : G.padW, x = Math.round(G.padX - pw / 2);
    // the rider stands on the board
    if (riderImg.complete && riderImg.naturalWidth) {
      const bob = state === 'play' ? Math.round(Math.sin(G.t * 10) * 0.6) : 0;
      const hop = G.hop > 0 ? Math.round(Math.sin(G.hop / 0.25 * Math.PI) * 5) : 0;
      ctx.drawImage(riderImg, 0, 0, 32, 32, Math.round(G.padX - 12), PAD_Y - 23 + bob - hop, 24, 24);
    }
    const sq = G.squash > 0 ? 2 : 0;
    ctx.save(); ctx.translate(0, sq);
    ctx.fillStyle = '#10131b'; ctx.fillRect(x - 1, PAD_Y - 1, pw + 2, 8);
    ctx.fillStyle = G.fireT > 0 ? '#ff8a3d' : '#c98b4b'; ctx.fillRect(x, PAD_Y, pw, 6);
    ctx.fillStyle = G.fireT > 0 ? '#ffd166' : '#e8b06e'; ctx.fillRect(x, PAD_Y, pw, 2);
    ctx.fillStyle = '#e8b84a'; ctx.fillRect(x + 2, PAD_Y + 2, 3, 3); ctx.fillRect(x + pw - 5, PAD_Y + 2, 3, 3);
    ctx.restore();
    // aim arrow while waiting to launch
    if (state === 'serve') {
      const a = (-90 + aimDeg()) * Math.PI / 180, bx = G.padX + 15, by = PAD_Y - BALL_R - 1;
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      for (let i = 1; i <= 7; i++) { const d = 8 + i * 9; ctx.beginPath(); ctx.arc(bx + Math.cos(a) * d, by + Math.sin(a) * d, i === 7 ? 2.6 : 1.4, 0, Math.PI * 2); ctx.fill(); }
    }
    // shield bar(s)
    if (G.shield > 0) {
      const p = 0.6 + Math.sin(G.t * 6) * 0.2;
      ctx.fillStyle = `rgba(127,211,255,${p})`; ctx.fillRect(0, SHIELD_Y, W, 3);
      ctx.fillStyle = '#fff'; ctx.font = '9px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('🛡️'.repeat(G.shield), 4, SHIELD_Y + 10);
    }
  }
  function drawChunks() {
    for (const c of G.chunks) {
      ctx.save(); ctx.globalAlpha = Math.min(1, c.life * 2); ctx.translate(c.x, c.y); ctx.rotate(c.r);
      ctx.fillStyle = c.c; ctx.fillRect(-3, -2, 6, 4); ctx.fillStyle = 'rgba(16,19,27,.4)'; ctx.fillRect(-3, 1, 6, 1);
      ctx.restore();
    }
  }
  function drawBall(b) {
    if (b.trail && !b.stuck) {
      for (let i = 0; i < b.trail.length; i += 2) {
        const f = (i + 2) / b.trail.length;
        ctx.fillStyle = G.fireT > 0 ? `rgba(255,150,60,${f * 0.5})` : `rgba(255,255,255,${f * 0.35})`;
        ctx.beginPath(); ctx.arc(b.trail[i], b.trail[i + 1], BALL_R * f, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (G.fireT > 0) { ctx.fillStyle = 'rgba(255,120,40,.35)'; ctx.beginPath(); ctx.arc(b.x, b.y, BALL_R + 3, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.arc(b.x, b.y, BALL_R + 1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = G.fireT > 0 ? '#ffb347' : '#ffffff'; ctx.beginPath(); ctx.arc(b.x, b.y, BALL_R, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(b.x - 2, b.y - 2, 1.5, 1.5);
  }
  function drawHud() {
    ctx.fillStyle = 'rgba(16,19,27,.78)'; ctx.fillRect(0, 0, W, 24);
    ctx.font = 'bold 11px sans-serif'; ctx.textBaseline = 'middle';
    // left side leaves room for the ⏸ 🔊 buttons on phones (they sit over the page corner, not always over the canvas)
    ctx.fillStyle = '#ffd166'; ctx.textAlign = 'center';
    ctx.fillText(`${G.score}`, W / 2, 12);
    ctx.textAlign = 'left'; ctx.fillStyle = '#fff';
    ctx.fillText(tr('bk.level', { n: G.level }), 102, 12);
    ctx.textAlign = 'right'; ctx.fillStyle = '#ff5d73';
    ctx.fillText('❤'.repeat(Math.max(0, G.lives)), W - 56, 12);
    // how much of the tower is broken
    const total = G.bricks.length || 1, done = 1 - G.left / total;
    ctx.fillStyle = 'rgba(16,19,27,.6)'; ctx.fillRect(0, 24, W, 3);
    ctx.fillStyle = '#7ee081'; ctx.fillRect(0, 24, W * done, 3);
    // power-up timers
    let px = 6;
    for (const [key, e, max] of [['wideT', '➕', 15], ['fireT', '🔥', 7], ['slowT', '🐢', 10]]) {
      if (G[key] <= 0) continue;
      ctx.font = '10px sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.fillText(e, px, 33);
      ctx.fillStyle = 'rgba(16,19,27,.6)'; ctx.fillRect(px + 14, 30, 24, 4);
      ctx.fillStyle = '#ffd166'; ctx.fillRect(px + 14, 30, 24 * G[key] / max, 4);
      px += 44;
    }
  }
  function draw() {
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (!G) { ctx.fillStyle = '#1b1f2a'; ctx.fillRect(0, 0, W, H); if (!bg) bg = drawBackground(STAGES[0]); ctx.drawImage(bg, 0, 0); drawPreview(); return; }
    ctx.save();
    fx.camera(ctx, W, H);
    ctx.drawImage(bg, 0, 0);
    for (const br of G.bricks) if (br.hp > 0) drawBrick(br);
    if (G.left > 0 && G.left <= 5) {
      const p = 1 + Math.sin(G.t * 8) * 0.5;
      ctx.strokeStyle = `rgba(255,209,102,${0.5 + p * 0.25})`; ctx.lineWidth = 2;
      for (const br of G.bricks) if (br.hp > 0) ctx.strokeRect(br.x - 1 - p, br.y - 1 - p, BW + 2 + p * 2, BH + 2 + p * 2);
    }
    drawChunks();
    for (const it of G.items) {
      ctx.fillStyle = 'rgba(16,19,27,.55)'; ctx.beginPath(); ctx.arc(it.x, it.y, 8, 0, Math.PI * 2); ctx.fill();
      ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(it.it.e, it.x, it.y + 1);
    }
    drawBoard();
    for (const b of G.balls) drawBall(b);
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(k, 0, 0, k, 0, 0);
    drawHud();
    if (state === 'serve') {
      ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const txt = (isTouch ? tr('bk.tapLaunch') : tr('bk.clickLaunch'));
      ctx.fillStyle = 'rgba(16,19,27,.7)'; ctx.fillRect(W / 2 - 90, 344, 180, 34);
      ctx.fillStyle = '#ffd166'; ctx.fillText(tr('bk.aim'), W / 2, 354);
      ctx.fillStyle = '#fff'; ctx.fillText(txt, W / 2, 369);
    }
    // first time on a phone: a finger that slides left and right until the player moves the board
    if (isTouch && G.level === 1 && G.moved < 40 && (state === 'serve' || state === 'play') && G.t < 25) {
      const hx = W / 2 + Math.sin(G.t * 3) * 60;
      ctx.font = '22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('👆', hx, 470);
      ctx.font = 'bold 10px sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText('◀ ' + tr('bk.slide') + ' ▶', W / 2, 400);
    }
    fx.drawScreen(ctx, W, H);
  }
  // behind the menu: the tower, standing
  function drawPreview() {
    const fake = { t: performance.now() / 1000 };
    const g0 = G; G = fake;
    STAGES[0].map.forEach((line, r) => { for (let c = 0; c < COLS; c++) { const t = T[line[c]]; if (t) drawBrick({ x: c * BW, y: TOP + r * BH, t, hp: t.hp, max: t.hp, hit: 0 }); } });
    G = g0;
  }

  // ---------- main loop ----------
  let last = performance.now();
  function frame(now) {
    const real = Math.min(0.05, (now - last) / 1000); last = now;
    fx.update(real);
    if (G && (state === 'play' || state === 'serve') && !fx.frozen()) step(real);
    else if (G && state !== 'pause') { G.t += real; for (const br of G.bricks) if (br.hit > 0) br.hit -= real; stepChunks(real); }
    draw();
    requestAnimationFrame(frame);
  }
  renderChars(); renderMenu();
  // the Arcade hub link shows only once that page exists on the site
  fetch('arcade' + '.html', { method: 'HEAD' }).then(r => { if (r.ok) { const a = $('arcadeLink'); a.href = 'arcade.html'; a.hidden = false; } }).catch(() => {});
  requestAnimationFrame(frame);

  // test hook (used by the screenshot script only)
  window.__breaker = { get G() { return G; }, get state() { return state; }, startGame, launch };
})();
