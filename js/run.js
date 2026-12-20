// VALP Town - VALP Dash (run.html), a behind-view endless runner (2026-12-20).
//
//   The camera sits just behind the runner and looks down a winding, hilly festival road (pseudo-3D: the road is a
//   list of 2 m segments, each projected near-to-far like the chase view in kart.html). Three lanes.
//   Swipe / arrow keys: ← → change lane, ↑ (or a tap / Space) jump, ↓ slide (in the air: drop fast, then slide).
//   Obstacles: 🌾 hay bales (jump), 🎏 garland arches (slide), 🛒 market carts (change lane; carts can be long).
//   Bumping the side of a cart only slows you; running into anything else costs a heart (3 hearts).
//   Pick-ups: 🪙 coins (+10), 🧲 magnet, 🫧 bubble shield (saves one hit), 🪷 lily dash (fast + smash through),
//   letters V A L P in order (all four = +500 and golden coins for a while).
//   The road changes every 900 m: sunny meadow -> snowy hills -> lantern night -> ...
//   Score = metres + coins x 10 + 500 per VALP. Best 'valp_best_run'. Online board 'run' (js/scores.js).
//   Keys: valp_run_char, valp_run_mute, valp_run_tut (how-to seen), valp_run_runs (number of runs, hints for the first 3).
//   Test hooks: window.__run; ?auto=1 lets a simple bot play (balance checks).
(() => {
  const L = window.VALPLang;
  L.add({
    en: {
      'rn.title': '🏃 VALP Dash', 'rn.start': '▶ Run!', 'rn.back': 'Back to town', 'rn.arcade': '🕹️ Arcade', 'rn.feedback': '💬 Feedback',
      'rn.intro': 'Run down the festival road as far as you can! Change lanes, <b>jump</b> over hay bales, <b>slide</b> under garlands and grab <b>🪙 coins</b>.',
      'rn.tips': 'Phone: <b>swipe</b> ← → ↑ ↓ (a tap = jump). Keyboard: ← → to change lanes, ↑ / Space to jump, ↓ to slide. Collect the letters <b>V·A·L·P</b> for a big bonus!',
      'rn.pick': 'Who runs?', 'rn.best': 'Best', 'rn.how': '❓ How to play', 'rn.ok': 'Got it!', 'rn.rank': '🏆 Ranking',
      'rn.h1': 'Swipe left / right (or ← →) to change lanes. Dodge the big carts!', 'rn.h2': 'Swipe up or tap (↑ / Space) to <b>jump</b> over hay bales.',
      'rn.h3': 'Swipe down (↓) to <b>slide</b> under garlands.', 'rn.h4': 'Grab coins and power-ups: 🧲 magnet, 🫧 bubble shield, 🪷 lily dash. Spell <b>V·A·L·P</b>!',
      'rn.dist': 'Distance', 'rn.coins': 'Coins', 'rn.words': 'VALP spelled', 'rn.again': 'Run again', 'rn.menu': 'Menu',
      'rn.over': 'Out of hearts!', 'rn.newBest': '🎉 New best score!', 'rn.ready': 'Swipe to change lanes · tap to jump',
      'rn.tJump': 'Swipe ↑ = JUMP!', 'rn.tSlide': 'Swipe ↓ = SLIDE!', 'rn.tSide': 'Swipe ← → to dodge!', 'rn.ouch': 'Ouch!', 'rn.bump': 'Bump!',
      'rn.mag': '🧲 Magnet!', 'rn.shield': '🫧 Bubble shield!', 'rn.dash': '🪷 Lily dash!', 'rn.pop': 'Pop!', 'rn.valp': 'V·A·L·P! +500',
      'rn.zone0': '🌼 Sunny Meadow', 'rn.zone1': '❄️ Snowy Hills', 'rn.zone2': '🏮 Lantern Night', 'rn.faster': 'Faster!', 'rn.last': 'Last heart!',
      'rn.paused': '⏸ Paused', 'rn.resume': '▶ Keep running', 'rn.practice': '🫧 Practice run: a free bubble shield!',
      'rn.tipBale': '💡 Hay bale got you? Swipe ↑ (or tap) a little before it.', 'rn.tipBar': '💡 Garland got you? Swipe ↓ to slide under it.',
      'rn.tipCart': '💡 Cart got you? Change lanes early: look far down the road.'
    },
    ko: {
      'rn.title': '🏃 발프 질주', 'rn.start': '▶ 달리기!', 'rn.back': '마을로', 'rn.arcade': '🕹️ 오락실', 'rn.feedback': '💬 의견',
      'rn.intro': '축제 길을 최대한 멀리 달려요! 줄을 바꾸고, 건초더미는 <b>점프</b>, 꽃줄 아치는 <b>슬라이드</b>로 피하고, <b>🪙 동전</b>을 모아요.',
      'rn.tips': '폰: <b>밀기</b> ← → ↑ ↓ (톡 = 점프). 키보드: ← → 줄 바꾸기, ↑ / 스페이스 점프, ↓ 슬라이드. 글자 <b>V·A·L·P</b>를 다 모으면 큰 보너스!',
      'rn.pick': '누가 달릴까요?', 'rn.best': '최고 기록', 'rn.how': '❓ 하는 방법', 'rn.ok': '알겠어요!', 'rn.rank': '🏆 순위표',
      'rn.h1': '왼쪽 / 오른쪽으로 밀어서(← →) 줄을 바꿔요. 큰 수레는 피해요!', 'rn.h2': '위로 밀거나 톡(↑ / 스페이스) 하면 건초더미를 <b>점프</b>!',
      'rn.h3': '아래로 밀면(↓) 꽃줄 아치 밑으로 <b>슬라이드</b>!', 'rn.h4': '동전과 아이템: 🧲 자석, 🫧 방울 보호막, 🪷 연잎 대시. <b>V·A·L·P</b>를 모아요!',
      'rn.dist': '달린 거리', 'rn.coins': '동전', 'rn.words': 'VALP 완성', 'rn.again': '다시 달리기', 'rn.menu': '메뉴',
      'rn.over': '하트를 다 썼어요!', 'rn.newBest': '🎉 최고 기록 달성!', 'rn.ready': '밀어서 줄 바꾸기 · 톡 하면 점프',
      'rn.tJump': '위로 밀기 = 점프!', 'rn.tSlide': '아래로 밀기 = 슬라이드!', 'rn.tSide': '옆으로 밀어서 피해요!', 'rn.ouch': '꽈당!', 'rn.bump': '쿵!',
      'rn.mag': '🧲 자석!', 'rn.shield': '🫧 방울 보호막!', 'rn.dash': '🪷 연잎 대시!', 'rn.pop': '펑!', 'rn.valp': 'V·A·L·P! +500',
      'rn.zone0': '🌼 햇살 들판', 'rn.zone1': '❄️ 눈 언덕', 'rn.zone2': '🏮 등불 밤길', 'rn.faster': '더 빨라져요!', 'rn.last': '마지막 하트!',
      'rn.paused': '⏸ 잠깐 멈춤', 'rn.resume': '▶ 계속 달리기', 'rn.practice': '🫧 연습 달리기: 방울 보호막 선물!',
      'rn.tipBale': '💡 건초더미에 걸렸나요? 조금 일찍 위로 밀거나 톡!', 'rn.tipBar': '💡 꽃줄에 걸렸나요? 아래로 밀면 밑으로 쏙!',
      'rn.tipCart': '💡 수레에 부딪혔나요? 멀리 보고 미리 줄을 바꿔요.'
    },
    vi: {
      'rn.title': '🏃 VALP Chạy Nhanh', 'rn.start': '▶ Chạy!', 'rn.back': 'Về làng', 'rn.arcade': '🕹️ Khu trò chơi', 'rn.feedback': '💬 Góp ý',
      'rn.intro': 'Chạy trên con đường lễ hội càng xa càng tốt! Đổi làn, <b>nhảy</b> qua đống rơm, <b>trượt</b> dưới vòng hoa và nhặt <b>🪙 xu</b>.',
      'rn.tips': 'Điện thoại: <b>vuốt</b> ← → ↑ ↓ (chạm = nhảy). Bàn phím: ← → đổi làn, ↑ / Space nhảy, ↓ trượt. Gom chữ <b>V·A·L·P</b> để được thưởng lớn!',
      'rn.pick': 'Ai sẽ chạy?', 'rn.best': 'Kỷ lục', 'rn.how': '❓ Cách chơi', 'rn.ok': 'Hiểu rồi!', 'rn.rank': '🏆 Xếp hạng',
      'rn.h1': 'Vuốt trái / phải (← →) để đổi làn. Né xe đẩy lớn!', 'rn.h2': 'Vuốt lên hoặc chạm (↑ / Space) để <b>nhảy</b> qua đống rơm.',
      'rn.h3': 'Vuốt xuống (↓) để <b>trượt</b> dưới vòng hoa.', 'rn.h4': 'Nhặt xu và vật phẩm: 🧲 nam châm, 🫧 khiên bong bóng, 🪷 lướt lá sen. Gom <b>V·A·L·P</b>!',
      'rn.dist': 'Quãng đường', 'rn.coins': 'Xu', 'rn.words': 'Số lần VALP', 'rn.again': 'Chạy lại', 'rn.menu': 'Menu',
      'rn.over': 'Hết tim rồi!', 'rn.newBest': '🎉 Kỷ lục mới!', 'rn.ready': 'Vuốt để đổi làn · chạm để nhảy',
      'rn.tJump': 'Vuốt ↑ = NHẢY!', 'rn.tSlide': 'Vuốt ↓ = TRƯỢT!', 'rn.tSide': 'Vuốt ← → để né!', 'rn.ouch': 'Ái!', 'rn.bump': 'Cộp!',
      'rn.mag': '🧲 Nam châm!', 'rn.shield': '🫧 Khiên bong bóng!', 'rn.dash': '🪷 Lướt lá sen!', 'rn.pop': 'Bụp!', 'rn.valp': 'V·A·L·P! +500',
      'rn.zone0': '🌼 Đồng cỏ nắng', 'rn.zone1': '❄️ Đồi tuyết', 'rn.zone2': '🏮 Đêm đèn lồng', 'rn.faster': 'Nhanh hơn!', 'rn.last': 'Tim cuối cùng!',
      'rn.paused': '⏸ Tạm dừng', 'rn.resume': '▶ Chạy tiếp', 'rn.practice': '🫧 Chạy tập: tặng khiên bong bóng!',
      'rn.tipBale': '💡 Vấp đống rơm? Vuốt ↑ (hoặc chạm) sớm một chút.', 'rn.tipBar': '💡 Vướng vòng hoa? Vuốt ↓ để trượt qua.',
      'rn.tipCart': '💡 Đụng xe đẩy? Nhìn xa và đổi làn sớm.'
    }
  });
  const t = (k, v) => L.t(k, v);

  // ---------- setup ----------
  // upright screens get a tall picture, wide screens (desktop, phone on its side) a wide one
  let W = 360, H = 600, HOR = 250, TOP = 0, WIDE = false;
  const RES = 2;
  const SEG = 2, DRAW = 150, F = 300, CAM_BACK = 4.7, CAM_H = 3.4;
  const LANE = 1.7, ROAD = 2.75, RUMBLE = 0.32;
  const ZONE_LEN = 900;
  const cv = document.getElementById('game'), ctx = cv.getContext('2d');
  const fx = VALPFx.create();
  const BEST_KEY = 'valp_best_run', CHAR_KEY = 'valp_run_char', MUTE_KEY = 'valp_run_mute', TUT_KEY = 'valp_run_tut', RUNS_KEY = 'valp_run_runs';
  const $ = id => document.getElementById(id);
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const getBest = () => +lsGet(BEST_KEY) || 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const hash = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const AUTO = /[?&]auto=1/.test(location.search);

  const CHARS = ['fruckee', 'blue_rabbit', 'hohoia', 'gaebulbul', 'dont_sleeping', 'jummy1', 'jummy2', 'tamgu', 'little_ghost', 'dunkin'];
  const sheets = {};
  CHARS.forEach(n => { const im = new Image(); im.src = `images/character/${n}_walk.png`; sheets[n] = im; });
  let charName = CHARS.includes(lsGet(CHAR_KEY)) ? lsGet(CHAR_KEY) : 'fruckee';

  function fit() {
    const wide = innerWidth > innerHeight * 1.15;
    if (!(G && G.on)) {
      // upright phones: the picture is as tall as the screen allows (no dark bands), the HUD moves under the top buttons
      WIDE = wide; W = wide ? 640 : 360;
      H = wide ? 400 : clamp(Math.round(360 * innerHeight / Math.max(1, innerWidth)), 560, 780);
      HOR = wide ? 150 : Math.round(H * 0.42); TOP = !wide && H >= 680 ? 44 : 0;
      if (cv.width !== W * RES || cv.height !== H * RES) { cv.width = W * RES; cv.height = H * RES; }
    }
    VALPTouch.place(cv, W, H, { pad: false });
  }
  addEventListener('resize', fit);
  VALPTouch.exitButton({ ask: () => G && G.on });

  // ---------- sound (made in code, no files) ----------
  let ac = null, muted = lsGet(MUTE_KEY) === '1';
  const soundBtn = $('soundBtn');
  const paintSound = () => { soundBtn.textContent = muted ? '🔇' : '🔊'; };
  paintSound();
  soundBtn.onclick = e => { e.stopPropagation(); muted = !muted; lsSet(MUTE_KEY, muted ? '1' : '0'); paintSound(); soundBtn.blur(); };
  function tone(f0, f1, dur, type = 'square', vol = 0.1, delay = 0) {
    if (muted || AUTO) return;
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
    coin: n => { const f = 988 * Math.pow(1.06, n % 8); tone(f, f, 0.05, 'square', 0.045); tone(f * 1.5, f * 1.5, 0.08, 'square', 0.04, 0.045); },
    jump: () => tone(300, 700, 0.16, 'triangle', 0.08),
    slide: () => tone(500, 160, 0.2, 'sawtooth', 0.04),
    lane: () => tone(420, 520, 0.05, 'sine', 0.04),
    land: () => tone(160, 90, 0.07, 'triangle', 0.06),
    step: () => tone(110, 80, 0.03, 'triangle', 0.025),
    hit: () => { tone(220, 60, 0.3, 'sawtooth', 0.12); tone(120, 40, 0.35, 'square', 0.07, 0.05); },
    bump: () => tone(180, 110, 0.1, 'square', 0.07),
    power: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.09, 'square', 0.05, i * 0.06)),
    pop: () => { tone(900, 200, 0.12, 'sine', 0.08); },
    letter: n => tone(660 + n * 120, 990 + n * 120, 0.14, 'triangle', 0.07),
    valp: () => [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(f, f * 1.02, 0.13, 'triangle', 0.07, i * 0.08)),
    smash: () => { tone(300, 80, 0.15, 'square', 0.07); },
    over: () => [392, 330, 262, 196].forEach((f, i) => tone(f, f * 0.98, 0.2, 'triangle', 0.08, i * 0.15))
  };

  // ---------- zones (looks) ----------
  //   sky top/bottom, haze (fog), grass light/dark, road light/dark, rumble a/b, lane line, ridge near/far
  const ZONES = [
    { sky: [[120, 196, 255], [214, 240, 255]], fog: [205, 232, 250], grass: [[124, 207, 91], [108, 191, 79]], road: [[201, 164, 107], [190, 152, 97]],
      rum: [[255, 255, 255], [224, 80, 80]], line: [255, 243, 208], ridge: [[110, 170, 120], [150, 196, 190]] },
    { sky: [[160, 192, 232], [236, 244, 255]], fog: [228, 238, 250], grass: [[244, 248, 255], [226, 236, 248]], road: [[150, 162, 182], [140, 152, 172]],
      rum: [[255, 255, 255], [61, 123, 224]], line: [255, 255, 255], ridge: [[200, 214, 236], [220, 230, 246]] },
    { sky: [[22, 28, 70], [70, 56, 120]], fog: [58, 50, 104], grass: [[46, 84, 60], [38, 72, 50]], road: [[92, 84, 116], [84, 76, 106]],
      rum: [[255, 209, 102], [255, 123, 84]], line: [255, 226, 150], ridge: [[34, 40, 86], [52, 50, 104]] }
  ];
  let PAL = null;   // current palette (blended between zones)
  function mix(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }
  function blendZone(d) {
    d = Math.max(0, d || 0);
    const n = Math.floor(d / ZONE_LEN), into = d - n * ZONE_LEN, k = clamp((into - (ZONE_LEN - 80)) / 80, 0, 1);
    const A = ZONES[n % 3], B = ZONES[(n + 1) % 3], out = {};
    for (const key of Object.keys(A)) {
      const a = A[key], b = B[key];
      out[key] = Array.isArray(a[0]) ? a.map((c, i) => mix(c, b[i], k)) : mix(a, b, k);
    }
    out.zone = k > 0.5 ? (n + 1) % 3 : n % 3;
    return out;
  }
  const rgb = (c, f = 0, fog = null) => {
    const r = fog ? mix(c, fog, f) : c;
    return `rgb(${r[0] | 0},${r[1] | 0},${r[2] | 0})`;
  };

  // ---------- the road (segments) ----------
  //   seg i covers z in [i*SEG, (i+1)*SEG): { curve, y0, y1 }
  let segs = [], segOff = 0, genSeg = 0, lastY = 0;
  const seg = i => segs[i - segOff] || { curve: 0, y0: lastY, y1: lastY };
  const ease = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  function addSection() {
    const d = genSeg * SEG;
    let n, curve = 0, rise = 0;
    if (genSeg < 30) { n = 30; }
    else {
      const r = Math.random();
      n = Math.round(rnd(35, 80));
      if (r < 0.25) { /* straight */ }
      else if (r < 0.75) curve = (Math.random() < 0.5 ? -1 : 1) * rnd(0.006, 0.012 + Math.min(0.006, d / 600000));
      if (Math.random() < 0.45) rise = (Math.random() < 0.5 ? -1 : 1) * rnd(3, 8);
      if (lastY + rise > 14 || lastY + rise < -14) rise = -rise;
    }
    const y0 = lastY;
    for (let k = 0; k < n; k++) {
      const a = k / n, b = (k + 1) / n;
      const env = Math.sin(Math.PI * (k + 0.5) / n);   // curve eases in and out
      segs.push({ curve: curve * env, y0: y0 + rise * ease(a), y1: y0 + rise * ease(b) });
    }
    lastY = y0 + rise; genSeg += n;
  }
  function groundAt(z) {
    const i = Math.floor(z / SEG), s = seg(i), f = z / SEG - i;
    return lerp(s.y0, s.y1, f);
  }

  // ---------- game state ----------
  //   obs: { z, lane, kind: 'bale'|'bar'|'cart', len, hit }   coins: { z, lane, h, got, x?, pull }
  //   items: { z, lane, kind: 'mag'|'shield'|'dash'|'letter', ch, got }   deco is made from the segment number (no list)
  let G = null, P = null, obs = [], coins = [], items = [], clock = 0, bgX = 0;
  let rowZ = 0, rowCount = 0, nextItemZ = 0, nextLetterZ = 0, lastFree = 0;
  function newGame() {
    segs = []; segOff = 0; genSeg = 0; lastY = 0;
    while (genSeg < DRAW + 40) addSection();
    obs = []; coins = []; items = [];
    rowZ = 46; rowCount = 0; lastFree = 0; nextItemZ = 260; nextLetterZ = 180;
    P = { z: 0, lane: 0, prevLane: 0, x: 0, h: 0, vh: 0, slideT: 0, inv: 0, stumble: 0, step: 0, anim: 0, buf: null, bufT: 0 };
    G = { on: false, over: false, d: 0, v: 12, vMul: 1, coins: 0, combo: 0, comboT: 0, hearts: 3, words: 0, letters: 0,
          mag: 0, shield: false, dash: 0, gold: 0, zone: 0, hint: null, hintT: 0, tut: (+lsGet(RUNS_KEY) || 0) < 3, bonus: 0, deadT: 0 };
    PAL = blendZone(0);
  }
  const score = () => Math.floor(G.d) + G.coins * 10 + G.words * 500 + G.bonus;
  const baseSpeed = d => 12 + Math.min(18, d / 165);

  // ---------- making rows of obstacles ----------
  function coinLine(z0, lane, n, arcOver) {
    for (let k = 0; k < n; k++) {
      const z = z0 + k * 2.4;
      let h = 0.75;
      if (arcOver) { const u = (z - arcOver) / 7; if (Math.abs(u) < 1) h = 0.75 + 1.0 * (1 - u * u); }
      coins.push({ z, lane, h, got: false });
    }
  }
  function placeItem(z, lane) {
    if (z >= nextLetterZ && G.letters < 4) {
      items.push({ z, lane, kind: 'letter', ch: 'VALP'[G.letters + items.filter(i => i.kind === 'letter' && !i.got).length] || 'P', got: false });
      nextLetterZ = z + rnd(260, 360);
      return true;
    }
    if (z >= nextItemZ) {
      const kind = pick(['mag', 'mag', 'shield', 'dash']);
      items.push({ z, lane, kind, got: false });
      nextItemZ = z + rnd(240, 380);
      return true;
    }
    return false;
  }
  function addRow() {
    const z = rowZ, d = z, k = clamp(d / 3000, 0, 1), v = baseSpeed(d);
    let gap = Math.max(v * 0.78, 10) + rnd(2, 10) * (1 - k * 0.6);
    const lanes = [-1, 0, 1];
    rowCount++;
    // scripted start: jump, slide, dodge (always the same so everyone learns it)
    if (rowCount === 1) { lanes.forEach(l => obs.push({ z, lane: l, kind: 'bale', len: 1, hit: false })); coinLine(z - 6, 0, 6, z + 0.5); G.hintAt = [[z, 'rn.tJump']]; rowZ += 26; return; }
    if (rowCount === 2) { lanes.forEach(l => obs.push({ z, lane: l, kind: 'bar', len: 0.6, hit: false })); coinLine(z - 4, 0, 4); G.hintAt.push([z, 'rn.tSlide']); rowZ += 26; return; }
    if (rowCount === 3) { obs.push({ z, lane: 0, kind: 'cart', len: 4, hit: false }); coinLine(z - 4, -1, 5); coinLine(z - 4, 1, 5); G.hintAt.push([z, 'rn.tSide']); rowZ += 28; return; }

    const r = Math.random();
    let free = pick(lanes), maxLen = 1;
    if (Math.abs(free - lastFree) > 1 && Math.random() < 0.75) free = 0;   // mostly avoid "far left -> far right" in one go
    lastFree = free;
    const kindFor = () => { const q = Math.random(); return q < 0.42 ? 'bale' : q < 0.72 ? 'bar' : 'cart'; };
    const put = (lane, kind) => {
      const len = kind === 'cart' ? (Math.random() < 0.35 + 0.3 * k ? rnd(6, 10 + 8 * k) : 3.2) : kind === 'bar' ? 0.6 : 1;
      obs.push({ z, lane, kind, len, hit: false }); maxLen = Math.max(maxLen, len);
      return len;
    };
    if (r < 0.12 && d > 250) {
      // a wall: every lane needs the same move
      const kind = Math.random() < 0.5 ? 'bale' : 'bar';
      lanes.forEach(l => put(l, kind));
      coinLine(z - 7, free, 6, kind === 'bale' ? z + 0.5 : 0);
    } else if (r < 0.45 + 0.25 * k) {
      // two lanes blocked, one lane open (the open one may still need a jump or slide)
      lanes.filter(l => l !== free).forEach(l => put(l, kindFor()));
      if (Math.random() < 0.3 + 0.2 * k) put(free, Math.random() < 0.5 ? 'bale' : 'bar');
      const ob = obs.find(o => o.z === z && o.lane === free);
      if (!placeItem(z - 6, free)) coinLine(z - 8, free, 5, ob && ob.kind === 'bale' ? z + 0.5 : 0);
    } else if (r < 0.8) {
      // one obstacle, coins next to it
      const lane = pick(lanes), kind = kindFor();
      put(lane, kind);
      const other = pick(lanes.filter(l => l !== lane));
      if (!placeItem(z - 4, other)) coinLine(z - 6, other, 6);
      if (kind === 'bale' && Math.random() < 0.5) coinLine(z - 6, lane, 6, z + 0.5);
    } else {
      // a breather: a long wavy coin trail
      let lane = pick(lanes);
      for (let j = 0; j < 3; j++) { coinLine(z - 4 + j * 9, lane, 4); lane = clamp(lane + pick([-1, 1]), -1, 1); }
      placeItem(z + 18, pick(lanes));
      gap += 8;
    }
    rowZ += Math.max(gap, maxLen + 9);
  }
  function fillRows() {
    const far = P.z + DRAW * SEG - 20;
    while (rowZ < far) addRow();
    while (genSeg * SEG < P.z + (DRAW + 40) * SEG) addSection();
    // forget what is behind us
    const cut = P.z - 12;
    if (obs.length && obs[0].z + obs[0].len < cut) obs = obs.filter(o => o.z + o.len >= cut);
    if (coins.length > 200 || (coins.length && coins[0].z < cut)) coins = coins.filter(c => c.z >= cut && !c.gone);
    items = items.filter(i => i.z >= cut && !i.gone);
    const drop = Math.floor((P.z - 30) / SEG) - segOff;
    if (drop > 50) { segs.splice(0, drop); segOff += drop; }
  }

  // ---------- moving ----------
  const laneX = l => l * LANE;
  function act(dir) {
    if (!G || !G.on) return;
    if (dir === 'l' || dir === 'r') {
      const to = clamp(P.lane + (dir === 'l' ? -1 : 1), -1, 1);
      if (to !== P.lane) { P.prevLane = P.lane; P.lane = to; SND.lane(); }
      return;
    }
    if (dir === 'u') {
      if (P.h > 0.02) { P.buf = 'u'; P.bufT = 0.18; return; }
      P.vh = 7.4; P.slideT = 0; SND.jump(); fx.dust(P.x, 0, { n: 4, color: '#ffffff' });
      return;
    }
    if (dir === 'd') {
      if (P.h > 0.02) { P.vh = Math.min(P.vh, -13); P.buf = 'd'; P.bufT = 0.6; return; }
      if (P.slideT <= 0) SND.slide();
      P.slideT = 0.78;
    }
  }
  function hint(key, sec = 1.4) { G.hint = key; G.hintT = sec; }
  function hurt(o) {
    if (G.dash > 0) { smash(o); return; }
    if (P.inv > 0) return;
    o.hit = true;
    if (AUTO) (window.__runHits = window.__runHits || []).push({ d: Math.floor(P.z), kind: o.kind, len: +o.len.toFixed(1), lane: o.lane, px: +P.x.toFixed(2), h: +P.h.toFixed(2), slide: P.slideT > 0, row: obs.filter(q => Math.abs(q.z - o.z) < 0.5).map(q => q.kind[0] + q.lane).join(' ') });
    if (G.shield) {
      G.shield = false; P.inv = 1.0; SND.pop(); hint('rn.pop', 0.8);
      fx.ring(W / 2, 0, { color: '#9bd7ff', r: 60 }); fx.shake(4, 0.2); smashFx(o);
      return;
    }
    G.lastHit = o.kind; G.hearts--; P.inv = 1.8; G.vMul = 0.45; G.combo = 0; P.slideT = 0;
    SND.hit(); fx.shake(9, 0.4); fx.flash('#ff5050', 0.18, 0.35); VALPTouch.buzz(140);
    G.pop = { text: t('rn.ouch'), color: '#ff7b54', t: 0.9 };
    if (G.hearts <= 0) { G.on = false; G.over = true; pauseBtn.hidden = true; G.deadT = 1.1; fx.slowmo(0.35, 0.8); setTimeout(() => SND.over(), 250); }
    else if (G.hearts === 1) setTimeout(() => G && G.on && hint('rn.last', 1.2), 700);
  }
  function smash(o) { o.hit = true; o.smashed = true; SND.smash(); fx.shake(4, 0.15); smashFx(o); G.bonus += 25; }
  function smashFx(o) { o.boom = 0.5; }
  function bump() {
    P.lane = P.prevLane; G.vMul = Math.min(G.vMul, 0.7); P.stumble = 0.4;
    SND.bump(); fx.shake(5, 0.2); VALPTouch.buzz(40);
    G.pop = { text: t('rn.bump'), color: '#ffd166', t: 0.6 };
  }
  function collide() {
    const top = P.slideT > 0 ? 0.85 : 1.7;
    for (const o of obs) {
      if (o.hit) continue;
      if (P.z < o.z - 0.35 || P.z > o.z + o.len + 0.2) continue;
      if (Math.abs(P.x - laneX(o.lane)) > LANE * 0.62) continue;
      if (o.kind === 'bale') { if (P.h < 0.72) hurt(o); else o.hit = true; }
      else if (o.kind === 'bar') { if (P.slideT <= 0 || P.h > 0.05) { if (P.h + top > 1.15) hurt(o); } }
      else if (o.kind === 'cart') {
        if (G.dash > 0) { smash(o); continue; }
        // running into its side while changing lanes: only a bump
        if (P.z - o.z > 0.7 && P.lane !== o.lane) bump();
        else if (P.z - o.z > 0.7 && P.inv > 0) continue;
        else hurt(o);
      }
    }
    // coins / items
    const ph = P.h + (P.slideT > 0 ? 0.4 : 0.85);
    for (const c of coins) {
      if (c.got) continue;
      const cx = c.x != null ? c.x : laneX(c.lane);
      if (G.mag > 0 && !c.pull && c.z - P.z < 16 && c.z > P.z - 1) { c.pull = true; c.x = cx; }
      if (Math.abs(c.z - P.z) < 0.9 && Math.abs(cx - P.x) < 0.9 && Math.abs(c.h - ph) < 1.05) takeCoin(c);
    }
    for (const it of items) {
      if (it.got) continue;
      if (Math.abs(it.z - P.z) < 1 && Math.abs(laneX(it.lane) - P.x) < 1.0 && Math.abs(1.0 - ph) < 1.3) takeItem(it);
    }
  }
  function takeCoin(c) {
    c.got = true; c.gotT = 0.25;
    const n = G.gold > 0 ? 2 : 1;
    G.coins += n; G.combo++; G.comboT = 0.6;
    SND.coin(G.combo);
  }
  function takeItem(it) {
    it.got = true; it.gotT = 0.4;
    if (it.kind === 'letter') {
      G.letters++; SND.letter(G.letters);
      G.pop = { text: 'VALP'.slice(0, G.letters).split('').join('·'), color: '#ffd166', t: 0.9 };
      if (G.letters >= 4) {
        G.letters = 0; G.words++; G.gold = 8; SND.valp(); hint('rn.valp', 1.8);
        fx.flash('#fff3c4', 0.15, 0.3); fx.shake(3, 0.2);
        fx.sparks(W / 2, H * 0.6, { n: 40, colors: ['#ffd166', '#ffffff', '#ff9bd2'], speed: 260, up: true });
      }
      return;
    }
    SND.power();
    if (it.kind === 'mag') { G.mag = 10; hint('rn.mag'); }
    if (it.kind === 'shield') { G.shield = true; hint('rn.shield'); }
    if (it.kind === 'dash') { G.dash = 4; hint('rn.dash'); }
  }

  function update(dt) {
    const want = baseSpeed(G.d) * (G.dash > 0 ? 1.45 : 1);
    G.vMul = Math.min(1, G.vMul + dt * 0.5);
    G.v = lerp(G.v, want * G.vMul, Math.min(1, dt * 3));
    const dz = G.v * dt;
    P.z += dz; G.d = P.z;
    // sideways
    const tx = laneX(P.lane);
    P.x += (tx - P.x) * Math.min(1, dt * 13);
    if (Math.abs(tx - P.x) < 0.01) P.x = tx;
    // up / down
    if (P.h > 0 || P.vh > 0) {
      P.vh -= 23 * dt; P.h += P.vh * dt;
      if (P.h <= 0) {
        P.h = 0; P.vh = 0; SND.land(); fx.dust(P.x, 0, { n: 5, color: '#ffffff' });
        if (P.buf && P.bufT > 0) { const b = P.buf; P.buf = null; act(b); }
      }
    }
    if (P.bufT > 0) { P.bufT -= dt; if (P.bufT <= 0) P.buf = null; }
    if (P.slideT > 0) P.slideT -= dt;
    if (P.inv > 0) P.inv -= dt;
    if (P.stumble > 0) P.stumble -= dt;
    if (G.mag > 0) G.mag -= dt;
    if (G.dash > 0) G.dash -= dt;
    if (G.gold > 0) G.gold -= dt;
    if (G.comboT > 0) { G.comboT -= dt; if (G.comboT <= 0) G.combo = 0; }
    // pulled coins fly to the runner
    for (const c of coins) if (c.pull && !c.got) {
      c.x = lerp(c.x, P.x, Math.min(1, dt * 9)); c.h = lerp(c.h, P.h + 0.8, Math.min(1, dt * 9));
      c.z = Math.max(P.z, c.z - (G.v * 0.9 + 25) * dt);
    }
    // steps
    P.anim += dz * 0.55;
    if (P.h === 0 && P.slideT <= 0 && Math.floor(P.anim) !== P.step) { P.step = Math.floor(P.anim); if (P.step % 2 === 0) SND.step(); }
    // zones + hints
    const zoneNow = Math.floor(G.d / ZONE_LEN);
    if (zoneNow !== G.zone) { G.zone = zoneNow; hint('rn.zone' + (zoneNow % 3), 2); hintFaster = true; }
    if (G.tut && G.hintAt) for (const h of G.hintAt) if (!h.done && h[0] - P.z < G.v * 1.25) { h.done = true; hint(h[1], 1.5); }
    if (G.hintT > 0) G.hintT -= dt;
    if (G.pop) { G.pop.t -= dt; if (G.pop.t <= 0) G.pop = null; }
    // background drift with the curve
    bgX += seg(Math.floor(P.z / SEG)).curve * G.v * dt * 18;
    collide();
    fillRows();
    if (AUTO) bot();
  }
  let hintFaster = false;

  // ---------- a simple bot (?auto=1) for balance tests ----------
  function laneSafe(lane, z0, z1) {
    for (const o of obs) {
      if (o.hit || o.lane !== lane) continue;
      if (o.z + o.len < z0 || o.z > z1) continue;
      if (o.kind === 'cart') return 0;
      return o.kind === 'bale' ? 1 : 2;   // needs jump / slide
    }
    return 3;
  }
  function bot() {
    const look = G.v * 0.7;
    const here = laneSafe(P.lane, P.z, P.z + look);
    if (here === 0) {
      const opts = [P.lane - 1, P.lane + 1].filter(l => l >= -1 && l <= 1 && laneSafe(l, P.z - 1, P.z + look) > 0);
      if (opts.length) { act(opts[0] < P.lane ? 'l' : 'r'); return; }
    }
    for (const o of obs) {
      if (o.hit || o.lane !== P.lane || o.z < P.z) continue;
      const dist = o.z - P.z, tt = dist / Math.max(1, G.v);
      if (o.kind === 'bale' && tt < 0.3 && tt > 0.1 && P.h === 0) act('u');
      if (o.kind === 'bar' && tt < 0.3 && P.slideT <= 0.15) act('d');
    }
  }

  // ---------- drawing ----------
  const rec = new Array(DRAW);   // projected segments of this frame
  let camZ = 0, camY = 0, camX = 0, baseSeg = 0;
  function drawSky(c) {
    const g = c.createLinearGradient(0, 0, 0, HOR + 10);
    g.addColorStop(0, rgb(PAL.sky[0])); g.addColorStop(1, rgb(PAL.sky[1]));
    c.fillStyle = g; c.fillRect(0, 0, W, HOR + 40);
    // stars / sun
    if (PAL.zone === 2) {
      c.fillStyle = 'rgba(255,255,255,.8)';
      for (let i = 0; i < 40; i++) { const x = ((hash(i, 1) * 900 - bgX * 0.2) % W + W) % W, y = hash(i, 2) * (HOR - 40); c.fillRect(x, y, 1.5, 1.5); }
      c.fillStyle = '#fff6d6'; c.beginPath(); c.arc(((290 - bgX * 0.25) % (W + 80) + W + 80) % (W + 80) - 40, 140, 14, 0, Math.PI * 2); c.fill();
    } else {
      c.fillStyle = 'rgba(255,255,255,.9)';
      for (let i = 0; i < 5; i++) {
        const x = ((hash(i, 3) * 800 - bgX * 0.35 - clock * 4) % (W + 120) + W + 120) % (W + 120) - 60, y = 40 + hash(i, 4) * 110;
        c.beginPath(); c.ellipse(x, y, 30, 10, 0, 0, Math.PI * 2); c.ellipse(x + 16, y - 6, 18, 10, 0, 0, Math.PI * 2); c.fill();
      }
    }
    // two ridges that slide sideways with the curves
    const ridge = (col, amp, base, par, s) => {
      c.fillStyle = rgb(col); c.beginPath(); c.moveTo(0, HOR + 30);
      for (let x = 0; x <= W; x += 8) {
        const u = (x + bgX * par) / 60;
        c.lineTo(x, base - amp * (0.55 + 0.45 * Math.sin(u * 0.9 + s) * Math.sin(u * 0.37 + s * 2)) );
      }
      c.lineTo(W, HOR + 30); c.closePath(); c.fill();
    };
    ridge(PAL.ridge[1], 60, HOR + 4, 0.25, 1);
    ridge(PAL.ridge[0], 34, HOR + 8, 0.6, 4);
  }
  function quad(c, col, x1, y1, w1, x2, y2, w2) {
    c.fillStyle = col; c.beginPath();
    c.moveTo(x1 - w1, y1); c.lineTo(x1 + w1, y1); c.lineTo(x2 + w2, y2); c.lineTo(x2 - w2, y2); c.closePath(); c.fill();
  }
  function drawRoad(c) {
    camZ = P.z - CAM_BACK;
    const gy = groundAt(P.z);
    camY = lerp(camY || gy + CAM_H, gy + CAM_H + P.h * 0.25, 0.25);
    camX = lerp(camX, P.x * 0.55, 0.2);
    baseSeg = Math.floor(camZ / SEG);
    const basePct = camZ / SEG - baseSeg;
    let x = 0, dx = -seg(baseSeg).curve * basePct, maxy = H;
    // ground colour under everything (where segments do not reach)
    c.fillStyle = rgb(PAL.grass[1], 0.6, PAL.fog); c.fillRect(0, HOR + 12, W, H);
    for (let n = 0; n < DRAW; n++) {
      const i = baseSeg + n, sg = seg(i);
      const z1 = i * SEG - camZ, z2 = z1 + SEG;
      const xa = x, xb = x + dx;
      x += dx; dx += sg.curve;
      if (z2 <= 0.6) { rec[n] = null; continue; }
      const za = Math.max(z1, 0.6);
      const s1 = F / za, s2 = F / z2;
      const cx1 = W / 2 + (xa - camX) * s1, cx2 = W / 2 + (xb - camX) * s2;
      const sy1 = HOR - (sg.y0 - camY) * s1, sy2 = HOR - (sg.y1 - camY) * s2;
      rec[n] = { i, z1, cx1, sy1, s1, cx2, sy2, s2, clip: maxy, xa, xb };
      if (sy2 >= maxy || sy2 >= sy1) continue;
      const bot = Math.min(sy1, maxy);
      const fogK = Math.pow(n / DRAW, 1.6) * 0.9;
      const alt = (Math.floor(i / 2) % 2 + 2) % 2;
      c.fillStyle = rgb(PAL.grass[alt], fogK, PAL.fog); c.fillRect(0, sy2, W, bot - sy2 + 1);
      quad(c, rgb(PAL.rum[alt], fogK, PAL.fog), cx1, bot, (ROAD + RUMBLE) * s1, cx2, sy2, (ROAD + RUMBLE) * s2);
      quad(c, rgb(PAL.road[alt], fogK, PAL.fog), cx1, bot, ROAD * s1, cx2, sy2, ROAD * s2);
      if (alt === 0 && n > 0) {
        const lc = rgb(PAL.line, fogK, PAL.fog), lw = 0.07;
        quad(c, lc, cx1 - LANE * 0.5 * s1, bot, lw * s1, cx2 - LANE * 0.5 * s2, sy2, lw * s2);
        quad(c, lc, cx1 + LANE * 0.5 * s1, bot, lw * s1, cx2 + LANE * 0.5 * s2, sy2, lw * s2);
      }
      maxy = sy2;
    }
  }
  // world (x across the road, h above the ground, z along) -> screen {x, y (ground), s (px per metre), clip, n}
  function proj(xw, z) {
    const i = Math.floor(z / SEG), n = i - baseSeg, r = rec[n];
    if (n < 0 || n >= DRAW || !r) return null;
    const f = clamp(z / SEG - i, 0, 1);
    const s = lerp(r.s1, r.s2, f);
    return { x: lerp(r.cx1, r.cx2, f) + xw * s, y: lerp(r.sy1, r.sy2, f), s, clip: r.clip, n };
  }

  function clipTo(c, p) { if (p.clip < H) { c.save(); c.beginPath(); c.rect(0, 0, W, p.clip); c.clip(); return true; } return false; }
  function fogOf(p) { return Math.pow(p.n / DRAW, 1.6) * 0.9; }

  function drawBale(c, p, o) {
    const w = 0.66 * p.s, h = 0.9 * p.s, x = p.x, y = p.y, top = 0.18 * p.s;
    c.fillStyle = '#d9a63e'; c.fillRect(x - w, y - h, w * 2, h);
    c.fillStyle = '#f3cf6a'; c.beginPath(); c.moveTo(x - w, y - h); c.lineTo(x + w, y - h); c.lineTo(x + w * 0.88, y - h - top); c.lineTo(x - w * 0.88, y - h - top); c.closePath(); c.fill();
    c.strokeStyle = '#a8782a'; c.lineWidth = Math.max(1, p.s * 0.05);
    c.beginPath();
    for (let k = 1; k < 4; k++) { const yy = y - h * k / 4; c.moveTo(x - w, yy); c.lineTo(x + w, yy); }
    c.stroke();
    c.fillStyle = '#7a4b1f'; c.fillRect(x - w * 0.55, y - h, Math.max(1, p.s * 0.07), h); c.fillRect(x + w * 0.45, y - h, Math.max(1, p.s * 0.07), h);
  }
  function drawBar(c, p, o) {
    const s = p.s, x = p.x, y = p.y, hw = 0.8 * s;
    c.fillStyle = '#6b4a2b';
    c.fillRect(x - hw - 0.06 * s, y - 1.75 * s, 0.12 * s, 1.75 * s); c.fillRect(x + hw - 0.06 * s, y - 1.75 * s, 0.12 * s, 1.75 * s);
    // garland band
    const y0 = y - 1.6 * s, bh = 0.42 * s;
    c.fillStyle = '#3e9b4f'; c.fillRect(x - hw, y0, hw * 2, bh);
    c.fillStyle = '#d94b4b';
    for (let k = 0; k < 6; k++) c.fillRect(x - hw + (k * 2 + (Math.floor(o.z) % 2)) * hw / 6, y0, hw / 6, bh);
    // little lights
    const cols = ['#ffd166', '#9bd7ff', '#ff9bd2', '#ffffff'];
    for (let k = 0; k < 5; k++) {
      c.fillStyle = cols[(k + Math.floor(clock * 4)) % 4];
      c.beginPath(); c.arc(x - hw + (k + 0.5) * hw * 2 / 5, y0 + bh + 0.06 * s, Math.max(1, 0.06 * s), 0, Math.PI * 2); c.fill();
    }
    if (p.s > 30) { c.fillStyle = '#ffffff'; c.font = `bold ${Math.round(0.26 * s)}px sans-serif`; c.textAlign = 'center'; c.fillText('⬇', x, y0 + bh * 0.78); }
  }
  function drawCart(c, o) {
    // near face at o.z, far face at o.z + len; draw top + side then the near (back) face
    const pN = proj(laneX(o.lane), o.z), pF = proj(laneX(o.lane), Math.min(o.z + o.len, camZ + (DRAW - 1) * SEG));
    if (!pN) return;
    const hw = 0.72, h0 = 0.35, h1 = 1.95;
    const corner = (p, sx, h) => [p.x + sx * hw * p.s, p.y - h * p.s];
    const wood = '#9a6338', woodD = '#6e4524', roof = o.lane === 0 ? '#e05050' : o.lane < 0 ? '#3d7be0' : '#4caf50';
    if (pF) {
      // side visible toward the middle of the screen
      const side = pN.x < W / 2 ? 1 : -1;
      const a = corner(pN, side, h0), b = corner(pN, side, h1), cc = corner(pF, side, h1), d = corner(pF, side, h0);
      c.fillStyle = woodD; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...cc); c.lineTo(...d); c.closePath(); c.fill();
      // roof
      const r1 = corner(pN, -1, h1), r2 = corner(pN, 1, h1), r3 = corner(pF, 1, h1), r4 = corner(pF, -1, h1);
      c.fillStyle = roof; c.beginPath(); c.moveTo(...r1); c.lineTo(...r2); c.lineTo(...r3); c.lineTo(...r4); c.closePath(); c.fill();
    }
    const s = pN.s, x = pN.x, y = pN.y;
    // wheels
    c.fillStyle = '#2b2b33';
    c.beginPath(); c.arc(x - hw * 0.75 * s, y - 0.25 * s, 0.25 * s, 0, Math.PI * 2); c.arc(x + hw * 0.75 * s, y - 0.25 * s, 0.25 * s, 0, Math.PI * 2); c.fill();
    // back face
    c.fillStyle = wood; c.fillRect(x - hw * s, y - h1 * s, hw * 2 * s, (h1 - h0) * s);
    c.strokeStyle = woodD; c.lineWidth = Math.max(1, s * 0.05); c.beginPath();
    for (let k = 1; k < 4; k++) { const yy = y - (h0 + (h1 - h0) * k / 4) * s; c.moveTo(x - hw * s, yy); c.lineTo(x + hw * s, yy); }
    c.stroke();
    // striped awning
    c.fillStyle = roof; c.fillRect(x - (hw + 0.08) * s, y - (h1 + 0.25) * s, (hw + 0.08) * 2 * s, 0.3 * s);
    c.fillStyle = '#ffffff';
    for (let k = 0; k < 4; k++) c.fillRect(x - (hw + 0.08) * s + (k * 2 + 1) * (hw + 0.08) * s / 4, y - (h1 + 0.25) * s, (hw + 0.08) * s / 4, 0.3 * s);
    // fruit
    if (s > 20) { c.font = `${Math.round(0.45 * s)}px sans-serif`; c.textAlign = 'center'; c.fillText(['🍎', '🍊', '🍉', '🥕'][Math.floor(o.z) % 4], x, y - (h0 + 0.55) * s); }
  }
  function drawCoin(c, p, cn) {
    const r = Math.max(1, 0.26 * p.s), y = p.y - cn.h * p.s, sq = Math.abs(Math.cos(clock * 5 + cn.z * 0.7));
    c.fillStyle = G.gold > 0 ? '#ff9bd2' : '#f6c744'; c.beginPath(); c.ellipse(p.x, y, r * (0.25 + 0.75 * sq), r, 0, 0, Math.PI * 2); c.fill();
    if (r > 3) { c.fillStyle = '#fff3b0'; c.beginPath(); c.ellipse(p.x - r * 0.2 * sq, y - r * 0.25, r * 0.25 * sq, r * 0.35, 0, 0, Math.PI * 2); c.fill(); }
  }
  function drawItem(c, p, it) {
    const s = p.s, y = p.y - (1.0 + Math.sin(clock * 4 + it.z) * 0.12) * s, r = 0.42 * s;
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(p.x, y, r * 1.15, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = Math.max(1, s * 0.04); c.stroke();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if (it.kind === 'letter') {
      c.fillStyle = '#ffd166'; c.beginPath(); c.arc(p.x, y, r, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1d2340'; c.font = `bold ${Math.round(r * 1.3)}px sans-serif`; c.fillText(it.ch, p.x, y + r * 0.05);
    } else {
      c.font = `${Math.round(r * 1.5)}px sans-serif`;
      c.fillText(it.kind === 'mag' ? '🧲' : it.kind === 'shield' ? '🫧' : '🪷', p.x, y);
    }
    c.textBaseline = 'alphabetic';
  }
  // roadside things, made from the segment number so they never need a list
  function decoOf(i) {
    const out = [], z = PAL.zone;
    for (const side of [-1, 1]) {
      const r = hash(i, side + 5);
      if (i % 12 === 0) out.push({ kind: z === 2 ? 'lantern' : 'post', x: side * (ROAD + 0.9) });
      else if (r < 0.22) out.push({ kind: z === 1 ? 'pine' : z === 2 ? 'darktree' : 'tree', x: side * (ROAD + 2.5 + hash(i, side + 9) * 9) });
      else if (r < 0.26 && i % 3 === 0) out.push({ kind: z === 1 ? 'snowman' : 'house', x: side * (ROAD + 7 + hash(i, side + 11) * 6) });
      else if (r < 0.34 && z === 0) out.push({ kind: 'flower', x: side * (ROAD + 1.2 + hash(i, side + 13) * 3) });
    }
    return out;
  }
  function drawDeco(c, p, d, i) {
    const s = p.s, x = p.x, y = p.y;
    if (x < -6 * s || x > W + 6 * s) return;
    if (d.kind === 'tree' || d.kind === 'darktree') {
      c.fillStyle = '#7a4b1f'; c.fillRect(x - 0.18 * s, y - 1.6 * s, 0.36 * s, 1.6 * s);
      c.fillStyle = d.kind === 'tree' ? (hash(i, 2) < 0.5 ? '#3f9b45' : '#55b04d') : '#1e3d2c';
      c.beginPath(); c.arc(x, y - 2.4 * s, 1.15 * s, 0, Math.PI * 2); c.arc(x - 0.6 * s, y - 1.9 * s, 0.8 * s, 0, Math.PI * 2); c.arc(x + 0.6 * s, y - 1.9 * s, 0.8 * s, 0, Math.PI * 2); c.fill();
    } else if (d.kind === 'pine') {
      c.fillStyle = '#6b4a2b'; c.fillRect(x - 0.15 * s, y - 0.8 * s, 0.3 * s, 0.8 * s);
      for (let k = 0; k < 3; k++) {
        const yb = y - (0.6 + k * 0.9) * s, w = (1.2 - k * 0.3) * s;
        c.fillStyle = '#2f6b4a'; c.beginPath(); c.moveTo(x - w, yb); c.lineTo(x + w, yb); c.lineTo(x, yb - 1.3 * s); c.closePath(); c.fill();
        c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - w * 0.45, yb - 0.75 * s); c.lineTo(x + w * 0.45, yb - 0.75 * s); c.lineTo(x, yb - 1.3 * s); c.closePath(); c.fill();
      }
    } else if (d.kind === 'snowman') {
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(x, y - 0.5 * s, 0.5 * s, 0, Math.PI * 2); c.arc(x, y - 1.25 * s, 0.35 * s, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ff7b2e'; c.fillRect(x, y - 1.28 * s, 0.25 * s, 0.07 * s);
      c.fillStyle = '#d94b4b'; c.fillRect(x - 0.35 * s, y - 1.0 * s, 0.7 * s, 0.1 * s);
    } else if (d.kind === 'house') {
      const w = 1.8 * s, h = 1.8 * s;
      c.fillStyle = hash(i, 4) < 0.5 ? '#f2e2c4' : '#e8d0b0'; c.fillRect(x - w, y - h, w * 2, h);
      c.fillStyle = hash(i, 6) < 0.5 ? '#c4553f' : '#4a6fb5'; c.beginPath(); c.moveTo(x - w * 1.15, y - h); c.lineTo(x + w * 1.15, y - h); c.lineTo(x, y - h - 1.3 * s); c.closePath(); c.fill();
      c.fillStyle = PAL.zone === 2 ? '#ffd166' : '#7cc7ff'; c.fillRect(x - w * 0.6, y - h * 0.7, w * 0.4, h * 0.35); c.fillRect(x + w * 0.2, y - h * 0.7, w * 0.4, h * 0.35);
      c.fillStyle = '#7a4b1f'; c.fillRect(x - w * 0.15, y - h * 0.55, w * 0.3, h * 0.55);
    } else if (d.kind === 'post' || d.kind === 'lantern') {
      c.fillStyle = '#5a4030'; c.fillRect(x - 0.06 * s, y - 2.4 * s, 0.12 * s, 2.4 * s);
      if (d.kind === 'lantern') {
        c.fillStyle = 'rgba(255,209,102,.25)'; c.beginPath(); c.arc(x, y - 2.3 * s, 0.8 * s, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ff7b54'; c.fillRect(x - 0.22 * s, y - 2.6 * s, 0.44 * s, 0.55 * s);
        c.fillStyle = '#ffd166'; c.fillRect(x - 0.12 * s, y - 2.5 * s, 0.24 * s, 0.35 * s);
      } else {
        c.fillStyle = ['#d94b4b', '#ffd166', '#3d7be0', '#4caf50'][i % 4];
        c.beginPath(); c.moveTo(x + 0.06 * s, y - 2.4 * s); c.lineTo(x + 0.75 * s * Math.sign(-d.x || 1), y - 2.15 * s); c.lineTo(x + 0.06 * s, y - 1.9 * s); c.closePath(); c.fill();
      }
    } else if (d.kind === 'flower') {
      c.fillStyle = ['#ff9bd2', '#ffd166', '#ffffff'][i % 3];
      c.beginPath(); c.arc(x, y - 0.15 * s, Math.max(1, 0.14 * s), 0, Math.PI * 2); c.fill();
    }
  }
  function drawRunner(c) {
    const p = proj(P.x, P.z);
    if (!p) return;
    const s = p.s, sheet = sheets[charName], sz = 1.45 * s;
    // shadow
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(p.x, p.y, 0.5 * s * (1 - Math.min(0.5, P.h * 0.3)), 0.14 * s, 0, 0, Math.PI * 2); c.fill();
    if (P.inv > 0 && Math.floor(P.inv * 12) % 2 === 0 && G.on) return;
    const y = p.y - P.h * s;
    if (G.dash > 0) {
      c.fillStyle = 'rgba(255,155,210,.28)';
      for (let k = 1; k <= 3; k++) { c.beginPath(); c.ellipse(p.x, y - 0.8 * s + k * 0.12 * s, 0.6 * s, 1.0 * s, 0, 0, Math.PI * 2); c.fill(); }
    }
    let fr = P.h > 0 ? 1 : [0, 1, 2, 1][Math.floor(P.anim) % 4];
    if (!G.on && !G.over) fr = 1;
    const sliding = P.slideT > 0 && P.h === 0;
    const lean = (laneX(P.lane) - P.x) * 0.12;
    c.save(); c.translate(p.x, y);
    c.rotate(-lean);
    if (sheet && sheet.complete && sheet.naturalWidth) {
      c.imageSmoothingEnabled = false;
      const fw = sheet.naturalWidth / 3, fh = sheet.naturalHeight / 4;
      if (sliding) c.drawImage(sheet, fr * fw, 3 * fh, fw, fh, -sz * 0.6, -sz * 0.55, sz * 1.2, sz * 0.55);
      else if (G.over) c.drawImage(sheet, 1 * fw, 0, fw, fh, -sz / 2, -sz * (1 - 0), sz, sz);
      else c.drawImage(sheet, fr * fw, 3 * fh, fw, fh, -sz / 2, -sz + (P.h > 0 ? 0 : Math.abs(Math.sin(P.anim * Math.PI)) * -0.06 * s), sz, sz);
    } else {
      c.fillStyle = '#6fd06f'; c.fillRect(-0.4 * s, -1.6 * s, 0.8 * s, 1.6 * s);
    }
    c.restore();
    if (G.shield) {
      c.strokeStyle = 'rgba(155,215,255,.9)'; c.lineWidth = 2; c.fillStyle = 'rgba(155,215,255,.18)';
      c.beginPath(); c.arc(p.x, y - 0.85 * s, 1.05 * s + Math.sin(clock * 6) * 2, 0, Math.PI * 2); c.fill(); c.stroke();
    }
    if (sliding && Math.random() < 0.5) fx.dust(p.x + rnd(-10, 10), p.y, { n: 1, color: '#ffffff' });
    G._runnerScreen = { x: p.x, y: y - 0.9 * s };
  }
  function drawWorld(c) {
    // everything far to near
    const list = [];
    const zFar = camZ + (DRAW - 1) * SEG;
    for (let n = DRAW - 1; n >= 1; n--) {
      const r = rec[n]; if (!r) continue;
      if (r.sy2 > r.clip + 40 && r.clip < H) continue;   // well hidden behind a hill
      for (const d of decoOf(r.i)) list.push([r.i * SEG + 1, 'd', d, r.i]);
    }
    for (const o of obs) if (o.z > camZ + 0.8 && o.z < zFar && !(o.smashed && o.boom <= 0) && o.z + o.len > P.z - 2) list.push([o.z, 'o', o]);
    for (const cn of coins) if (!cn.got && cn.z > P.z - 0.6 && cn.z < zFar) list.push([cn.z, 'c', cn]);
    for (const it of items) if (!it.got && it.z > P.z - 0.6 && it.z < zFar) list.push([it.z, 'i', it]);
    list.push([P.z + 0.01, 'p']);
    list.sort((a, b) => b[0] - a[0]);
    for (const e of list) {
      if (e[1] === 'p') { drawRunner(c); continue; }
      if (e[1] === 'o' && e[2].kind === 'cart') { const p = proj(laneX(e[2].lane), e[2].z); if (!p) continue; const cl = clipTo(c, p); drawSmashable(c, e[2], () => drawCart(c, e[2]), p); if (cl) c.restore(); continue; }
      const xw = e[1] === 'd' ? e[2].x : e[1] === 'c' ? (e[2].x != null ? e[2].x : laneX(e[2].lane)) : laneX(e[2].lane);
      const p = proj(xw, e[0]);
      if (!p) continue;
      const cl = clipTo(c, p);
      const fk = fogOf(p);
      if (fk > 0.25) c.globalAlpha = clamp(1.25 - fk, 0.2, 1);
      // things we already ran past fade away instead of filling the bottom of the screen
      if (e[1] === 'o' && e[0] + e[2].len < P.z) c.globalAlpha = clamp((e[0] + e[2].len - P.z + 2) / 2, 0, 1) * 0.7;
      if (e[1] === 'd') drawDeco(c, p, e[2], e[3]);
      else if (e[1] === 'c') drawCoin(c, p, e[2]);
      else if (e[1] === 'i') drawItem(c, p, e[2]);
      else if (e[2].kind === 'bale') drawSmashable(c, e[2], () => drawBale(c, p, e[2]), p);
      else drawSmashable(c, e[2], () => drawBar(c, p, e[2]), p);
      c.globalAlpha = 1;
      if (cl) c.restore();
    }
  }
  function drawSmashable(c, o, paint, p) {
    if (!o.smashed && !o.boom) { paint(); return; }
    if (o.boom > 0) {
      const k = o.boom / 0.5;
      c.globalAlpha = k; paint(); c.globalAlpha = 1;
      if (!o.sparked) { o.sparked = true; fx.sparks(p.x, p.y - 0.8 * p.s, { n: 18, colors: ['#ffd166', '#ffffff', '#9a6338'], speed: 220, up: true }); }
    }
  }
  function drawHud(c) {
    const box = (x, y, w, h) => { c.fillStyle = 'rgba(16,19,27,.55)'; c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, 8) : c.rect(x, y, w, h); c.fill(); };
    c.save(); c.translate(0, TOP);
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    // score
    box(W / 2 - 70, 8, 140, 44);
    c.fillStyle = '#ffd166'; c.font = 'bold 24px sans-serif'; c.fillText(score().toLocaleString(), W / 2, 36);
    c.fillStyle = '#ffffff'; c.font = '11px sans-serif'; c.fillText(Math.floor(G.d) + ' m', W / 2, 49);
    // coins + hearts (right)
    box(W - 104, 58, 96, 26);
    c.textAlign = 'right'; c.font = 'bold 15px sans-serif'; c.fillStyle = G.gold > 0 ? '#ff9bd2' : '#ffd166';
    c.fillText('🪙 ' + G.coins, W - 14, 77);
    c.textAlign = 'left'; c.font = '16px sans-serif';
    box(8, 58, 74, 26);
    c.fillText('❤️'.repeat(Math.max(0, G.hearts)) + '🤍'.repeat(Math.max(0, 3 - G.hearts)), 12, 77);
    // VALP letters
    const lx = W / 2 - 48;
    for (let k = 0; k < 4; k++) {
      const on = k < G.letters;
      c.fillStyle = on ? '#ffd166' : 'rgba(16,19,27,.45)'; c.beginPath(); c.arc(lx + k * 32, 70, 12, 0, Math.PI * 2); c.fill();
      c.fillStyle = on ? '#1d2340' : 'rgba(255,255,255,.55)'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText('VALP'[k], lx + k * 32, 75);
    }
    // power-up timers
    let y = 96;
    const bar = (icon, k, col) => {
      box(8, y, 92, 20); c.fillStyle = col; c.fillRect(30, y + 7, 64 * clamp(k, 0, 1), 6);
      c.font = '13px sans-serif'; c.textAlign = 'left'; c.fillStyle = '#fff'; c.fillText(icon, 12, y + 15); y += 24;
    };
    if (G.mag > 0) bar('🧲', G.mag / 10, '#ff7b54');
    if (G.dash > 0) bar('🪷', G.dash / 4, '#ff9bd2');
    if (G.gold > 0) bar('✨', G.gold / 8, '#ffd166');
    if (G.shield) { box(8, y, 28, 20); c.font = '13px sans-serif'; c.textAlign = 'left'; c.fillText('🫧', 12, y + 15); }
    // combo
    if (G.combo >= 5) { c.textAlign = 'right'; c.fillStyle = '#fff3b0'; c.font = 'bold 13px sans-serif'; c.fillText('x' + G.combo, W - 14, 100); }
    // big hint in the middle
    if (G.hint && G.hintT > 0) {
      const a = clamp(G.hintT * 3, 0, 1), txt = t(G.hint);
      c.globalAlpha = a; c.font = 'bold 22px sans-serif'; c.textAlign = 'center';
      const w = Math.min(W - 20, c.measureText(txt).width + 30);
      const hy = WIDE ? 92 : 150;
      box(W / 2 - w / 2, hy, w, 38); c.fillStyle = '#ffffff'; c.fillText(txt, W / 2, hy + 26);
      // first runs: a little hand shows the swipe
      const dir = { 'rn.tJump': [0, -1], 'rn.tSlide': [0, 1], 'rn.tSide': [1, 0] }[G.hint];
      if (dir) {
        const u = (clock * 1.6) % 1, hx = W / 2 + dir[0] * (u - 0.5) * 70, hyy = hy + 78 + dir[1] * (u - 0.5) * 50;
        c.globalAlpha = a * (1 - Math.abs(u - 0.5)); c.font = '34px sans-serif'; c.textBaseline = 'middle';
        c.fillText('👆', hx, hyy); c.textBaseline = 'alphabetic';
      }
      c.globalAlpha = 1;
    }
    if (G.pop && G._runnerScreen) {
      const k = G.pop.t;
      c.globalAlpha = clamp(k * 2, 0, 1); c.font = 'bold 18px sans-serif'; c.textAlign = 'center';
      const py = G._runnerScreen.y - TOP - 70 - (1 - k) * 20;
      c.lineWidth = 4; c.strokeStyle = '#1d2340'; c.strokeText(G.pop.text, G._runnerScreen.x, py);
      c.fillStyle = G.pop.color; c.fillText(G.pop.text, G._runnerScreen.x, py);
      c.globalAlpha = 1;
    }
    c.restore();
  }
  function drawSpeed(c) {
    if (!G.on || G.v < 20) return;
    const k = clamp((G.v - 20) / 16, 0, 1) + (G.dash > 0 ? 0.6 : 0);
    c.strokeStyle = `rgba(255,255,255,${0.12 + 0.25 * Math.min(1, k)})`; c.lineWidth = 1.5; c.beginPath();
    for (let i = 0; i < 14; i++) {
      const a = hash(i, 3) * Math.PI * 2, r0 = 120 + ((clock * (500 + 300 * hash(i, 5)) + hash(i, 6) * 300) % 260);
      const cx = W / 2, cy = HOR + 20, x = cx + Math.cos(a) * r0, y = cy + Math.sin(a) * r0 * 0.8;
      if (y < 100) continue;
      c.moveTo(x, y); c.lineTo(cx + Math.cos(a) * (r0 + 24 + 30 * k), cy + Math.sin(a) * (r0 + 24 + 30 * k) * 0.8);
    }
    c.stroke();
  }
  function tickBooms(dt) { for (const o of obs) if (o.boom > 0) o.boom -= dt; for (const cn of coins) if (cn.gotT > 0) cn.gotT -= dt; }
  function draw(dt) {
    PAL = blendZone(G.d);
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    ctx.save(); fx.camera(ctx, W, H);
    drawSky(ctx);
    drawRoad(ctx);
    drawWorld(ctx);
    fx.drawWorld(ctx);
    ctx.restore();
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    if (PAL.zone === 2) { ctx.fillStyle = 'rgba(20,10,60,.12)'; ctx.fillRect(0, 0, W, H); }
    if (PAL.zone === 1 || PAL.zone === 2) drawSnowfall(ctx, dt);
    drawSpeed(ctx);
    if (G.d > 0 || G.on) drawHud(ctx);
    fx.drawScreen(ctx, W, H);
  }
  const flakes = Array.from({ length: 40 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: rnd(1, 2.6), v: rnd(30, 70) }));
  function drawSnowfall(c, dt) {
    c.fillStyle = PAL.zone === 2 ? 'rgba(255,220,150,.55)' : 'rgba(255,255,255,.85)';
    for (const f of flakes) {
      f.y += (f.v + (G.on ? G.v * 3 : 0)) * dt; f.x += (f.x - W / 2) * (G.on ? G.v * 0.02 : 0) * dt;
      if (f.y > H + 4 || f.x < -4 || f.x > W + 4) { f.y = rnd(HOR - 100, HOR + 60); f.x = W / 2 + rnd(-120, 120); }
      c.fillRect(f.x, f.y, f.s, f.s);
    }
  }

  // ---------- loop ----------
  let last = performance.now();
  function frame(now) {
    const dt = clamp((now - last) / 1000, 0, 0.05); last = now;
    step(dt);
    requestAnimationFrame(frame);
  }
  function step(dt) {
    clock += dt;
    fx.update(dt);
    if (G) {
      if (G.on && !G.paused && (!fx.frozen || !fx.frozen())) {
        const gdt = dt * fx.speed();
        const n = Math.max(1, Math.ceil(gdt * G.v / 0.5));   // never step more than half a metre
        for (let i = 0; i < n && G.on; i++) update(gdt / n);
      } else if (G.over && G.deadT > 0) {
        G.deadT -= dt; G.v *= 0.9; P.z += G.v * dt * 0.3;
        if (G.deadT <= 0) finish();
      }
      tickBooms(dt);
      draw(dt);
    }
  }
  requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => { last = performance.now(); swipe = null; if (document.hidden) pause(); });
  addEventListener('blur', () => { if (!AUTO) pause(); });
  // ---------- pause ----------
  const pauseBtn = $('pauseBtn');
  function pause() {
    if (!G || !G.on || G.paused || AUTO) return;
    G.paused = true; swipe = null; $('pause').hidden = false; pauseBtn.hidden = true;
  }
  function resume() {
    if (!G || !G.paused) return;
    $('pause').hidden = true; pauseBtn.hidden = false;
    G.paused = false; G.vMul = Math.min(G.vMul, 0.55); P.inv = Math.max(P.inv, 0.6); last = performance.now();
  }
  pauseBtn.onclick = e => { e.stopPropagation(); pause(); pauseBtn.blur(); };
  $('resumeBtn').onclick = resume;

  // ---------- input ----------
  let swipe = null;
  addEventListener('pointerdown', e => {
    if (!G || !G.on) return;
    if (e.target.closest && e.target.closest('button, a, .overlay, #vtSet, .vs-ov')) return;
    e.preventDefault();
    swipe = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), done: false };
  });
  addEventListener('pointermove', e => {
    if (!swipe || swipe.id !== e.pointerId || swipe.done) return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y, m = Math.max(22, Math.min(innerWidth, innerHeight) * 0.04);
    if (Math.abs(dx) < m && Math.abs(dy) < m) return;
    swipe.done = true;
    act(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd'));
  });
  const up = e => {
    if (!swipe || swipe.id !== e.pointerId) return;
    if (!swipe.done && performance.now() - swipe.t < 350) act('u');   // a quick tap = jump
    swipe = null;
  };
  addEventListener('pointerup', up); addEventListener('pointercancel', () => { swipe = null; });
  addEventListener('keydown', e => {
    const k = e.code;
    if (G && G.paused) { if (k === 'Escape' || k === 'KeyP' || k === 'Enter' || k === 'Space') { e.preventDefault(); resume(); } return; }
    if (G && G.on && (k === 'Escape' || k === 'KeyP')) { e.preventDefault(); pause(); return; }
    if (G && G.on) {
      const m = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', Space: 'u', ArrowDown: 'd', KeyS: 'd' }[k];
      if (m) { e.preventDefault(); if (!e.repeat) act(m); return; }
    }
    if (k === 'Enter' && !$('how').hidden) { e.preventDefault(); $('howOk').click(); return; }
    if (k === 'Enter' && (!$('menu').hidden || !$('result').hidden)) { e.preventDefault(); start(); }
  });

  // ---------- menus ----------
  function buildChars() {
    const box = $('chars'); box.innerHTML = '';
    CHARS.forEach(n => {
      const b = document.createElement('button'); b.type = 'button'; b.className = n === charName ? 'on' : ''; b.title = n;
      const m = document.createElement('canvas'); m.width = 32; m.height = 32; b.appendChild(m);
      const paint = () => { const c = m.getContext('2d'); c.imageSmoothingEnabled = false; c.clearRect(0, 0, 32, 32); c.drawImage(sheets[n], 32, 0, 32, 32, 0, 0, 32, 32); };
      if (sheets[n].complete) paint(); else sheets[n].addEventListener('load', paint);
      b.onclick = () => { charName = n; lsSet(CHAR_KEY, n); box.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); SND.coin(0); };
      box.appendChild(b);
    });
  }
  function showMenu() {
    $('bestMenu').textContent = getBest().toLocaleString();
    $('result').hidden = true; $('menu').hidden = false;
    buildChars();
  }
  function showHow(then) {
    $('how').hidden = false;
    $('howOk').onclick = () => { lsSet(TUT_KEY, '1'); $('how').hidden = true; if (then) then(); };
  }
  $('howBtn').onclick = () => showHow(null);
  $('rankBtn').onclick = () => { if (window.VALPScores) VALPScores.open('run'); };
  let starting = false;
  async function start() {
    if (starting) return;
    if (lsGet(TUT_KEY) !== '1' && !AUTO) { $('menu').hidden = true; showHow(start); return; }
    starting = true;
    $('menu').hidden = true; $('result').hidden = true;
    newGame(); fit(); fx.clear(); swipe = null;
    tone(1, 1, 0.01, 'sine', 0.0001);
    if (!AUTO) await VALPTouch.countdown([t('rn.ready')], 2);
    starting = false;
    last = performance.now(); G.on = true; pauseBtn.hidden = false;
    if (G.tut) { G.shield = true; hint('rn.practice', 1.6); }
    lsSet(RUNS_KEY, String((+lsGet(RUNS_KEY) || 0) + 1));
  }
  function finish() {
    const sc = score(), best = getBest(), isNew = sc > best;
    if (isNew) lsSet(BEST_KEY, String(sc));
    $('resultTitle').textContent = t('rn.over');
    $('resultScore').textContent = sc.toLocaleString();
    $('resultRec').textContent = isNew && sc > 0 ? t('rn.newBest') : '';
    $('resultTip').textContent = G.lastHit && sc < 3000 ? t('rn.tip' + { bale: 'Bale', bar: 'Bar', cart: 'Cart' }[G.lastHit]) : '';
    $('rDist').textContent = Math.floor(G.d).toLocaleString() + ' m';
    $('rCoins').textContent = G.coins;
    $('rWords').textContent = G.words;
    $('rBest').textContent = Math.max(best, sc).toLocaleString();
    $('result').hidden = false;
    if (window.VALPScores && !AUTO) VALPScores.show('run', sc, $('resultRec'));
    if (AUTO) { window.__runResults = (window.__runResults || []).concat([{ d: Math.floor(G.d), coins: G.coins, score: sc }]); setTimeout(start, 50); }
  }
  $('startBtn').onclick = start;
  $('againBtn').onclick = start;
  $('menuBtn').onclick = showMenu;

  newGame();
  fit();
  showMenu();
  if (AUTO) start();
  window.__run = { get G() { return G; }, get P() { return P; }, get obs() { return obs; }, get coins() { return coins; }, get items() { return items; },
    act, start, step, setChar: n => { charName = n; } };
})();
