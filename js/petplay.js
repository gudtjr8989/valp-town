// VALP Town - 🐾 Pet Playground (petplay.html) (2026-12-21)
//
//   Two little games with the pet you adopted in town (js/town_pet.js):
//     🥎 Throw the Ball  8 throws. Pull back and let go (like a slingshot). The pet runs for it.
//                        Fetch +1, caught in the air +1, landing on the ⭐ +3 (+1 more for each ⭐ in a row).
//                        The pond = splash (0), a bush hides the ball for a moment.
//     🦴 Find the Treat  The treat goes into a box, the boxes shuffle, tap the right box. 3 misses = game over.
//                        Gets harder every round (more boxes, more and faster swaps). 👃 Sniff (2 per game) crosses
//                        out one wrong box.
//
//   Pet mood: playing adds "joy" for today to the same localStorage object town_pet.js uses (valp_pet):
//     play: 'YYYY-MM-DD' (day of the last play), joy: 0-100 (today), plays: number of games ever.
//   town_pet.js reads them: played today = mood one step happier (max 🥰), and shows today's joy in the 🐾 panel.
//   The object is read again right before saving, so a town tab open at the same time loses nothing.
//   No pet yet: a visiting puppy plays with you (nothing saved to a pet; best scores still count).
//   Best scores: valp_best_petball, valp_best_pettreat.
//   2026-12-21 polish: ✕ button in the HUD goes back to the menu mid-game (phones had only Esc), a hand shows the
//     pull-down on the first throw, the ball result no longer pops up after you left for the menu.
//   Test: petplay.html?pet=kitten (pretend pet, not saved).
(() => {
  const T = (k, v) => VALPLang.t(k, v);
  const J = t => (window.VALPJosa ? VALPJosa(t) : t);
  const $ = id => document.getElementById(id);
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  VALPLang.add({
    en: {
      'pp.back': '⬅ Town', 'pp.title': 'Pet Playground', 'pp.tagline': 'Play with your pet and make it happy!',
      'pp.ball': 'Throw the Ball', 'pp.ballSub': 'Pull back and let go!', 'pp.treat': 'Find the Treat', 'pp.treatSub': 'Watch the boxes shuffle',
      'pp.help': 'Playing makes your pet happier. Its mood in town goes up for today!',
      'pp.go': "▶ Let's play!", 'pp.again': '↻ Again', 'pp.menu': 'Menu',
      'pp.noPet': 'You have no pet yet, so a visiting puppy came to play! Adopt your own with the 🐾 button in <a href="town.html">town</a>.',
      'pp.visitor': 'Visiting puppy',
      'pp.joy': '❤ Joy today: {n}/100', 'pp.joyFull': '❤ Joy today: 100/100, super happy!',
      'pp.rec': '🥎 Best: <b>{b}</b> ⭐ · {t} best: <b>{r}</b> · games played: {p}',
      'pp.howBall': '🥎 Throw the Ball',
      'pp.howBallTxt': 'Press anywhere, pull BACK (down) and let go, like a slingshot. The further you pull, the further it flies.<br>🐾 Fetch +1 · caught in the air +1 · land on the ⭐ +3 (more ⭐ in a row = more).<br>Not into the pond! 8 throws.',
      'pp.howTreat': '{t} Find the Treat',
      'pp.howTreatTxt': 'Watch which box gets the {t}. The boxes shuffle... then tap the right box!<br>Every round is harder. 3 misses and the game ends.<br>👃 Sniff (2 per game) crosses out one wrong box.',
      'pp.throws': '🥎 {n} left', 'pp.score': '⭐ {n}', 'pp.lives': '{h}', 'pp.round': 'Round {n}',
      'pp.pull': 'Pull back and let go!', 'pp.catch': 'Nice catch!', 'pp.fetch': 'Fetch!', 'pp.star': '⭐ +{n}!', 'pp.splash': 'Splash! 💦',
      'pp.sniffBush': 'Sniff sniff...', 'pp.watch': 'Watch the {t}!', 'pp.where': 'Which box? Tap it!', 'pp.yum': 'Yum! 😋', 'pp.miss': 'Empty... 😢',
      'pp.sniff': '👃 Sniff ×{n}',
      'pp.resBall': '🥎 Ball time is over!', 'pp.resTreat': '{t} Treat hunt is over!',
      'pp.resBallSub': 'Air catches: {c} · stars hit: {s}', 'pp.resTreatSub': 'Treats found: {n}',
      'pp.newBest': '🏆 New best!', 'pp.joyLine': '❤ {name} is happier: +{g} (today {n}/100)',
      'pp.joyVisit': 'The puppy had fun! Adopt your own pet in town to keep its joy.'
    },
    ko: {
      'pp.back': '⬅ 마을', 'pp.title': '펫 놀이터', 'pp.tagline': '펫이랑 놀아 주고 기분을 올려 주세요!',
      'pp.ball': '공 던지기', 'pp.ballSub': '뒤로 당겼다 놓아요!', 'pp.treat': '간식 찾기', 'pp.treatSub': '섞이는 상자를 잘 봐요',
      'pp.help': '놀아 주면 펫이 더 행복해져요. 오늘 하루 마을에서 기분이 올라가요!',
      'pp.go': '▶ 놀자!', 'pp.again': '↻ 다시', 'pp.menu': '메뉴',
      'pp.noPet': '아직 펫이 없어서 놀러 온 강아지가 대신 놀아 줘요! <a href="town.html">마을</a>의 🐾 버튼에서 나만의 펫을 입양해 보세요.',
      'pp.visitor': '놀러 온 강아지',
      'pp.joy': '❤ 오늘 신남: {n}/100', 'pp.joyFull': '❤ 오늘 신남: 100/100, 최고로 신나요!',
      'pp.rec': '🥎 최고: <b>{b}</b> ⭐ · {t} 최고: <b>{r}</b> · 논 횟수: {p}',
      'pp.howBall': '🥎 공 던지기',
      'pp.howBallTxt': '화면을 누른 채 뒤로(아래로) 당겼다가 놓으세요. 새총처럼! 많이 당길수록 멀리 날아가요.<br>🐾 물어 오면 +1 · 공중에서 받으면 +1 · ⭐에 떨어지면 +3 (⭐ 연속이면 더!)<br>연못은 조심! 8번 던져요.',
      'pp.howTreat': '{t} 간식 찾기',
      'pp.howTreatTxt': '{t} 간식이 어느 상자에 들어가는지 잘 보세요. 상자가 섞인 뒤 맞는 상자를 누르면 돼요!<br>라운드마다 어려워져요. 3번 틀리면 끝.<br>👃 킁킁 (한 판에 2번): 틀린 상자 하나를 지워 줘요.',
      'pp.throws': '🥎 {n}번 남음', 'pp.score': '⭐ {n}', 'pp.lives': '{h}', 'pp.round': '{n}라운드',
      'pp.pull': '뒤로 당겼다 놓아요!', 'pp.catch': '나이스 캐치!', 'pp.fetch': '물어 왔어요!', 'pp.star': '⭐ +{n}!', 'pp.splash': '풍덩! 💦',
      'pp.sniffBush': '킁킁...', 'pp.watch': '{t} 간식이 어디 숨는지 잘 보세요!', 'pp.where': '어느 상자일까요? 눌러 보세요!', 'pp.yum': '냠냠! 😋', 'pp.miss': '비었어요... 😢',
      'pp.sniff': '👃 킁킁 ×{n}',
      'pp.resBall': '🥎 공놀이 끝!', 'pp.resTreat': '{t} 간식 찾기 끝!',
      'pp.resBallSub': '공중 캐치: {c} · ⭐ 맞힘: {s}', 'pp.resTreatSub': '찾은 간식: {n}개',
      'pp.newBest': '🏆 새 최고 기록!', 'pp.joyLine': '❤ {name}(이)가 더 신났어요: +{g} (오늘 {n}/100)',
      'pp.joyVisit': '강아지가 재밌게 놀았어요! 마을에서 펫을 입양하면 신남이 저장돼요.'
    },
    vi: {
      'pp.back': '⬅ Thị trấn', 'pp.title': 'Sân chơi thú cưng', 'pp.tagline': 'Chơi với thú cưng cho nó vui nhé!',
      'pp.ball': 'Ném bóng', 'pp.ballSub': 'Kéo lùi rồi thả!', 'pp.treat': 'Tìm đồ ăn', 'pp.treatSub': 'Nhìn kỹ các hộp tráo',
      'pp.help': 'Chơi cùng làm thú cưng vui hơn. Tâm trạng trong thị trấn tăng cả ngày hôm nay!',
      'pp.go': '▶ Chơi thôi!', 'pp.again': '↻ Lại', 'pp.menu': 'Menu',
      'pp.noPet': 'Bạn chưa có thú cưng nên một chú cún ghé chơi cùng! Nhận nuôi bằng nút 🐾 trong <a href="town.html">thị trấn</a>.',
      'pp.visitor': 'Cún ghé chơi',
      'pp.joy': '❤ Vui hôm nay: {n}/100', 'pp.joyFull': '❤ Vui hôm nay: 100/100, siêu vui!',
      'pp.rec': '🥎 Kỷ lục: <b>{b}</b> ⭐ · {t} kỷ lục: <b>{r}</b> · số lần chơi: {p}',
      'pp.howBall': '🥎 Ném bóng',
      'pp.howBallTxt': 'Nhấn giữ, kéo LÙI (xuống) rồi thả, như ná bắn. Kéo càng xa bóng bay càng xa.<br>🐾 Nhặt về +1 · bắt trên không +1 · rơi vào ⭐ +3 (⭐ liên tiếp được thêm).<br>Tránh cái ao! 8 lần ném.',
      'pp.howTreat': '{t} Tìm đồ ăn',
      'pp.howTreatTxt': 'Nhìn xem {t} vào hộp nào. Các hộp tráo... rồi chạm đúng hộp!<br>Mỗi vòng khó hơn. Sai 3 lần là hết.<br>👃 Đánh hơi (2 lần mỗi ván) gạch đi một hộp sai.',
      'pp.throws': '🥎 còn {n}', 'pp.round': 'Vòng {n}',
      'pp.pull': 'Kéo lùi rồi thả!', 'pp.catch': 'Bắt hay quá!', 'pp.fetch': 'Nhặt về!', 'pp.splash': 'Tõm! 💦',
      'pp.sniffBush': 'Hít hít...', 'pp.watch': 'Nhìn kỹ {t}!', 'pp.where': 'Hộp nào? Chạm vào!', 'pp.yum': 'Ngon! 😋', 'pp.miss': 'Trống rỗng... 😢',
      'pp.sniff': '👃 Đánh hơi ×{n}',
      'pp.resBall': '🥎 Hết giờ ném bóng!', 'pp.resTreat': '{t} Hết giờ tìm đồ ăn!',
      'pp.resBallSub': 'Bắt trên không: {c} · trúng ⭐: {s}', 'pp.resTreatSub': 'Tìm được: {n}',
      'pp.newBest': '🏆 Kỷ lục mới!', 'pp.joyLine': '❤ {name} vui hơn: +{g} (hôm nay {n}/100)',
      'pp.joyVisit': 'Cún chơi vui lắm! Nhận nuôi thú cưng trong thị trấn để lưu niềm vui.'
    }
  });

  // ---------- the pet (same list and order as js/town_pet.js) ----------
  const KINDS = {
    puppy:  { e: '🐕', treat: '🦴', name: { en: 'Puppy', ko: '강아지', vi: 'Cún con' } },
    kitten: { e: '🐈', treat: '🐟', name: { en: 'Kitten', ko: '고양이', vi: 'Mèo con' } },
    bunny:  { e: '🐇', treat: '🥕', name: { en: 'Bunny', ko: '토끼', vi: 'Thỏ con' } },
    chick:  { e: '🐥', treat: '🌽', name: { en: 'Chick', ko: '병아리', vi: 'Gà con' } },
    turtle: { e: '🐢', treat: '🍓', name: { en: 'Turtle', ko: '거북이', vi: 'Rùa con' } }
  };
  const PKEY = 'valp_pet';
  const readPet = () => { try { const v = JSON.parse(lsGet(PKEY) || 'null'); return v && typeof v === 'object' && KINDS[v.k] ? v : null; } catch (e) { return null; } };
  const testKind = new URLSearchParams(location.search).get('pet');
  let pet = readPet();
  const testing = !pet && KINDS[testKind];
  if (testing) pet = { k: testKind, n: '', test: true };
  const visitor = !pet;
  const kind = () => KINDS[pet ? pet.k : 'puppy'];
  const petName = () => pet ? (pet.n || VALPLang.pick(kind().name)) : T('pp.visitor');
  const joyNow = () => { const p = readPet(); return p && p.play === today() ? clamp(+p.joy || 0, 0, 100) : 0; };
  function addJoy(gain) {               // read again, change only our fields, write back
    if (visitor || testing) return null;
    const p = readPet(); if (!p) return null;
    const t = today();
    if (p.play !== t) p.joy = 0;
    p.play = t; p.joy = clamp((+p.joy || 0) + gain, 0, 100); p.plays = (+p.plays || 0) + 1;
    lsSet(PKEY, JSON.stringify(p));
    pet = p;
    return p.joy;
  }
  const best = id => +(lsGet('valp_best_' + id) || 0);
  const playsCount = () => { const p = readPet(); return p ? (+p.plays || 0) : 0; };

  // picture: images/pets/<id>.png when it exists (same rule as town_pet.js), else the emoji. Faces LEFT.
  const pics = {};
  function petPic() {
    const id = pet ? pet.k : 'puppy';
    if (pics[id]) return pics[id];
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '56px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    g.fillText(KINDS[id].e, 32, 36);
    pics[id] = { im: c, sheet: false };
    const im = new Image();
    im.onload = () => { pics[id] = { im, sheet: im.width === im.height * 0.5 }; };
    im.src = `images/pets/${id}.png?v=1`;
    return pics[id];
  }
  const emojiCache = {};
  function emo(e, px) {
    const k = e + px; if (emojiCache[k]) return emojiCache[k];
    const c = document.createElement('canvas'); c.width = c.height = px * 1.25;
    const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `${px}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    g.fillText(e, c.width / 2, c.width / 2 + px * 0.06);
    return (emojiCache[k] = c);
  }
  function drawEmoji(e, x, y, px, flip) {
    const c = emo(e, 40), s = px / 40;
    ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
    ctx.drawImage(c, -c.width * s / 2, -c.height * s / 2, c.width * s, c.height * s);
    ctx.restore();
  }

  // a ball drawn in code (the 🥎 emoji is a racket on some phones)
  function drawBall(x, y, r) {
    ctx.fillStyle = '#d7f046'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#4b5a10'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(x - r * 1.1, y, r * 0.8, -0.9, 0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + r * 1.1, y, r * 0.8, Math.PI - 0.9, Math.PI + 0.9); ctx.stroke();
  }

  // ---------- screen ----------
  const cv = $('cv'), ctx = cv.getContext('2d');
  const W = 360; let H = 600, S = 1, OX = 0, OY = 0, DPR = 1;
  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    const cw = innerWidth, ch = innerHeight;
    cv.width = Math.round(cw * DPR); cv.height = Math.round(ch * DPR);
    H = clamp(Math.round(ch / cw * W), 540, 760);
    S = Math.min(cw / W, ch / H);
    OX = (cw - W * S) / 2; OY = (ch - H * S) / 2;
    if (game && game.layout) game.layout();
  }
  addEventListener('resize', resize);
  const toWorld = e => ({ x: (e.clientX - OX) / S, y: (e.clientY - OY) / S });

  const SFX = VALPKit.sound('valp_petplay_mute');
  SFX.button($('soundBtn'));
  const fx = window.VALPFx ? VALPFx.create() : null;
  const say = (x, y, s, color) => { if (fx) fx.text(x, y, s, { color: color || '#fff', size: 16, life: 1.1, rise: 34 }); };
  const sparks = (x, y, color) => { if (fx) fx.sparks(x, y, { n: 12, color: color || '#ffd25a', speed: 120, life: 0.5 }); };
  const banner = s => { $('banner').textContent = s || ''; };
  const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { /* no vibration */ } };

  // a pet that walks/runs to points and hops
  function makeMover(x, y) {
    return {
      x, y, tx: x, ty: y, speed: 260, face: 1, hop: 0, hopT: 0, step: 0, moving: false, carry: '',
      go(tx, ty, sp) { this.tx = tx; this.ty = ty; if (sp) this.speed = sp; },
      update(dt) {
        const dx = this.tx - this.x, dy = this.ty - this.y, d = Math.hypot(dx, dy);
        this.moving = d > 1;
        if (this.moving) {
          const m = Math.min(d, this.speed * dt);
          this.x += dx / d * m; this.y += dy / d * m;
          if (Math.abs(dx) > 2) this.face = dx > 0 ? -1 : 1;
          this.step += dt * this.speed / 30;
        }
        if (this.hopT > 0) { this.hopT = Math.max(0, this.hopT - dt); this.hop = Math.sin((1 - this.hopT / 0.45) * Math.PI) * 26; } else this.hop = 0;
      },
      jump() { this.hopT = 0.45; },
      at() { return !this.moving; },
      draw(size) {
        const sz = size || 40, bob = this.moving ? Math.abs(Math.sin(this.step)) * 4 : 0;
        ctx.fillStyle = 'rgba(0,0,0,.22)';
        ctx.beginPath(); ctx.ellipse(this.x, this.y + 2, sz * 0.38, sz * 0.13, 0, 0, Math.PI * 2); ctx.fill();
        const p = petPic(), y = this.y - sz / 2 - bob - this.hop;
        ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(this.x, y);
        if (p.sheet) {
          const c = p.im.width / 2, row = this.face < 0 ? 2 : 1;
          ctx.drawImage(p.im, (this.moving && Math.sin(this.step) > 0 ? 1 : 0) * c, row * c, c, c, -sz / 2, -sz / 2, sz, sz);
        } else {
          if (this.face < 0) ctx.scale(-1, 1);
          ctx.drawImage(p.im, -sz / 2, -sz / 2, sz, sz);
        }
        ctx.restore();
        if (this.carry === 'ball') drawBall(this.x - this.face * sz * 0.36, y + sz * 0.14, sz * 0.12);
        else if (this.carry) drawEmoji(this.carry, this.x - this.face * sz * 0.38, y + sz * 0.12, sz * 0.38);
      }
    };
  }

  // ---------- 🥎 ball game ----------
  function ballGame() {
    const g = { id: 'petball', throws: 8, score: 0, catches: 0, stars: 0, combo: 0 };
    let home, pond, bushes, star, state = 'aim', drag = null, ball = null, wait = 0;
    const pm = makeMover(0, 0);
    g.layout = () => {
      home = { x: W / 2, y: H - 64 };
      pond = { x: 70, y: H * 0.34, rx: 58, ry: 36 };
      bushes = [{ x: W - 64, y: H * 0.28, r: 24 }, { x: W * 0.42, y: H * 0.17, r: 20 }, { x: W - 90, y: H * 0.58, r: 22 }];
      if (state === 'aim') { pm.x = pm.tx = home.x + 36; pm.y = pm.ty = home.y; }
    };
    g.layout();
    pm.x = pm.tx = home.x + 36; pm.y = pm.ty = home.y;
    const inPond = p => ((p.x - pond.x) / pond.rx) ** 2 + ((p.y - pond.y) / pond.ry) ** 2 < 1;
    const inBush = (p, m) => bushes.find(b => Math.hypot(p.x - b.x, p.y - b.y) < b.r + (m || 0));
    function newStar() {
      for (let i = 0; i < 40; i++) {
        const p = { x: rnd(40, W - 40), y: rnd(90, H - 190) };
        if (!inPond(p) && !inBush(p, 44) && Math.hypot(p.x - (star ? star.x : -99), p.y - (star ? star.y : -99)) > 60 && Math.hypot(p.x - pond.x, p.y - pond.y) > 80) { star = p; return; }
      }
      star = { x: W / 2, y: H / 2 };
    }
    newStar();
    function hud() {
      $('hudLeft').textContent = T('pp.throws', { n: g.throws });
      $('hudScore').textContent = T('pp.score', { n: g.score });
      $('sniffBtn').hidden = true;
    }
    hud(); banner(T('pp.pull'));
    function aimTarget(p) {
      let dx = drag.x - p.x, dy = drag.y - p.y; const len = Math.min(Math.hypot(dx, dy), 140);
      if (len < 14) return null;
      const n = Math.hypot(dx, dy); dx /= n; dy /= n;
      const dist = len / 140 * (H - 120);
      return { x: clamp(home.x + dx * dist, 16, W - 16), y: clamp(home.y + dy * dist, 50, H - 30), pow: len / 140 };
    }
    g.down = p => { if (state === 'aim' && pm.at()) { drag = { x: p.x, y: p.y, cur: p }; } };
    g.move = p => { if (drag) drag.cur = p; };
    g.up = p => {
      if (!drag) return;
      const t = aimTarget(p); drag = null;
      if (!t) return;
      const dist = Math.hypot(t.x - home.x, t.y - home.y);
      ball = { sx: home.x, sy: home.y - 18, x: home.x, y: home.y, tx: t.x, ty: t.y, t: 0, T: 0.45 + dist / 520, h: 28 + dist * 0.32, z: 0 };
      state = 'fly'; banner('');
      SFX.tone(300, 700, 0.12, 'triangle', 0.07);
      // the pet sets off a moment later, straight for where the ball will land
      wait = 0.2; pm.speed = 290;
      ball.petArrive = wait + Math.hypot(t.x - pm.x, t.y - pm.y) / pm.speed;
      ball.pond = inPond(t); ball.bush = inBush(t);
      ball.air = !ball.pond && !ball.bush && ball.petArrive <= ball.T;
    };
    function land() {
      const b = ball;
      if (b.pond) {
        state = 'swim'; say(b.tx, b.ty - 20, T('pp.splash'), '#9fe3ff'); SFX.tone(500, 120, 0.25, 'sine', 0.1);
        if (fx) fx.ring(b.tx, b.ty, { color: '#cfefff', r: 26, life: 0.6 });
        g.combo = 0; pm.go(b.tx, b.ty, 120); return;
      }
      let pts = 1, msg = T('pp.fetch'), col = '#fff';
      if (b.air) { pts += 1; g.catches++; msg = T('pp.catch'); col = '#7dffa0'; pm.jump(); SFX.notes([660, 880], 'square', 0.06, 0.07); vib(20); }
      else SFX.tone(220, 160, 0.08, 'square', 0.06);
      if (Math.hypot(b.tx - star.x, b.ty - star.y) < 32) {
        const s = 3 + g.combo; g.combo++; g.stars++; pts += s;
        say(star.x, star.y - 34, T('pp.star', { n: s }), '#ffd25a'); sparks(star.x, star.y); SFX.notes([784, 988, 1175], 'triangle', 0.08, 0.08); vib(30);
        newStar();
      } else g.combo = 0;
      g.score += pts;
      say(b.tx, b.ty - 16, msg + ' +' + pts, col);
      hud();
      if (b.bush) { state = 'bush'; wait = 0.8; say(b.tx, b.ty - 40, T('pp.sniffBush'), '#ffe'); }
      else state = b.air ? 'caught' : 'fetch';
    }
    g.update = dt => {
      pm.update(dt);
      if (state === 'fly') {
        const b = ball;
        if (wait > 0) { wait -= dt; if (wait <= 0) pm.go(b.tx, b.ty, 290); }
        b.t += dt; const u = Math.min(1, b.t / b.T);
        b.x = b.sx + (b.tx - b.sx) * u; b.y = b.sy + (b.ty - b.sy) * u; b.z = Math.sin(u * Math.PI) * b.h;
        if (b.air && b.t >= b.T - 0.25 && !b.jumped && pm.at()) { b.jumped = true; pm.jump(); }
        if (u >= 1) land();
      } else if (state === 'fetch' || state === 'caught' || state === 'swim' || state === 'bush') {
        if (state === 'bush' && wait > 0) { wait -= dt; return; }
        if (pm.at()) { const sp = state === 'swim' ? 160 : 250; pm.carry = 'ball'; ball = null; state = 'back'; pm.go(home.x + 36, home.y, sp); }
      } else if (state === 'back') {
        if (pm.at()) {
          pm.carry = ''; g.throws--; hud();
          if (g.throws <= 0) { state = 'end'; setTimeout(() => { if (game === g) finish(g, { c: g.catches, s: g.stars }); }, 500); }
          else { state = 'aim'; banner(T('pp.pull')); SFX.tone(440, 520, 0.05, 'triangle', 0.05); }
        }
      }
    };
    g.draw = () => {
      // grass
      ctx.fillStyle = '#5aa04a'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#62ab52'; for (let y = 0; y < H; y += 48) ctx.fillRect(0, y, W, 24);
      // fence
      ctx.fillStyle = '#c9925a'; ctx.fillRect(0, 26, W, 6); for (let x = 6; x < W; x += 22) ctx.fillRect(x, 14, 8, 26);
      // pond
      ctx.fillStyle = '#3f7fbf'; ctx.beginPath(); ctx.ellipse(pond.x, pond.y, pond.rx + 4, pond.ry + 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5fa8e8'; ctx.beginPath(); ctx.ellipse(pond.x, pond.y, pond.rx, pond.ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(pond.x - 20, pond.y - 8, 18, 3); ctx.fillRect(pond.x + 8, pond.y + 10, 14, 3);
      // star target
      const tt = performance.now() / 1000;
      ctx.strokeStyle = 'rgba(255,230,120,.8)'; ctx.lineWidth = 3; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.arc(star.x, star.y, 30, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      drawEmoji('⭐', star.x, star.y, 30 + Math.sin(tt * 4) * 3);
      // first throw of a game: a hand shows "press, pull down, let go"
      if (state === 'aim' && !drag && g.throws === 8 && pm.at()) {
        const u = (tt % 1.6) / 1.6, pull = Math.min(1, u / 0.7) * 70, a = u < 0.85 ? 1 : (1 - u) / 0.15;
        const hx = home.x - 70, hy = home.y - 170;
        ctx.globalAlpha = 0.95 * a;
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(hx, hy, 12, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx, hy + pull); ctx.stroke(); ctx.setLineDash([]);
        drawEmoji('👆', hx + 4, hy + 16 + pull, 40);
        ctx.globalAlpha = 1;
      }
      // aim
      if (drag && drag.cur) {
        const t = aimTarget(drag.cur);
        if (t) {
          ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 3; ctx.setLineDash([4, 8]);
          ctx.beginPath(); ctx.moveTo(home.x, home.y - 18);
          const dist = Math.hypot(t.x - home.x, t.y - home.y), h = 28 + dist * 0.32;
          for (let i = 1; i <= 16; i++) { const u = i / 16; ctx.lineTo(home.x + (t.x - home.x) * u, home.y - 18 + (t.y - home.y + 18) * u - Math.sin(u * Math.PI) * h); }
          ctx.stroke(); ctx.setLineDash([]);
          ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(t.x, t.y, 9, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.moveTo(drag.x, drag.y); ctx.lineTo(drag.cur.x, drag.cur.y); ctx.stroke();
        }
      }
      // pieces sorted by y: bushes, pet, ball
      const list = bushes.map(b => ({ y: b.y + b.r * 0.4, f: () => {
        ctx.fillStyle = '#2f6e2f'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3f8a3a'; ctx.beginPath(); ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.6, 0, Math.PI * 2); ctx.fill();
      } }));
      list.push({ y: pm.y, f: () => { if (state === 'swim' && pm.at()) drawEmoji('💦', pm.x, pm.y - 8, 18); pm.draw(42); } });
      list.push({ y: home.y + 1, f: () => drawEmoji('🙋', home.x, home.y - 22, 44) });
      if (ball && state === 'fly') list.push({ y: ball.y, f: () => {
        ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(ball.x, ball.y, 6, 2.5, 0, 0, Math.PI * 2); ctx.fill();
        drawBall(ball.x, ball.y - ball.z - 6, 6);
      } });
      if (ball && state !== 'fly' && !ball.bush && !ball.air && !(state === 'swim') ) list.push({ y: ball.ty, f: () => drawBall(ball.tx, ball.ty - 5, 5.5) });
      if (ball && state === 'swim') list.push({ y: ball.ty, f: () => drawBall(ball.tx, ball.ty - 3 + Math.sin(tt * 5) * 2, 5.5) });
      list.sort((a, b) => a.y - b.y).forEach(o => o.f());
    };
    return g;
  }

  // ---------- 🦴 treat game ----------
  function treatGame() {
    const g = { id: 'pettreat', score: 0, lives: 3, round: 0, sniffs: 2 };
    const TR = kind().treat;
    let boxes = [], treat = 0, state = 'show', t = 0, swaps = [], sw = null, pick = -1, rowY = 0;
    const pm = makeMover(W / 2, H - 100);
    g.layout = () => {
      rowY = H * 0.46;
      boxes.forEach((b, i) => { if (!sw) { b.x = slotX(b.slot); b.y = rowY; } });
      if (state === 'show' || state === 'pick') { pm.x = pm.tx = W / 2; pm.y = pm.ty = H - 100; }
    };
    const slotX = s => { const n = boxes.length, gap = Math.min(76, (W - 40) / n); return W / 2 + (s - (n - 1) / 2) * gap; };
    function hud() {
      $('hudLeft').textContent = T('pp.round', { n: g.round }) + '  ' + '❤'.repeat(g.lives) + '🤍'.repeat(3 - g.lives);
      $('hudScore').textContent = TR + ' ' + g.score;
      const sb = $('sniffBtn'); sb.hidden = false; sb.textContent = T('pp.sniff', { n: g.sniffs });
      sb.disabled = !(state === 'pick' && g.sniffs > 0 && boxes.filter(b => !b.out).length > 2);
    }
    function nextRound() {
      g.round++;
      const n = g.round <= 2 ? 3 : g.round <= 5 ? 4 : 5;
      boxes = []; for (let i = 0; i < n; i++) boxes.push({ id: i, slot: i, x: 0, y: 0, open: 0, out: false, lift: 0 });
      g.layout();
      treat = Math.floor(Math.random() * n);
      const count = Math.min(16, 2 + g.round), dur = Math.max(0.2, 0.55 - g.round * 0.035);
      swaps = [];
      for (let i = 0; i < count; i++) { let a = Math.floor(Math.random() * n), b; do { b = Math.floor(Math.random() * n); } while (b === a); swaps.push({ a, b, dur }); }
      state = 'show'; t = 0; pick = -1; pm.go(W / 2, H - 100, 300);
      banner(J(T('pp.watch', { t: TR })));
      hud();
    }
    g.layout(); nextRound();
    $('sniffBtn').onclick = () => {
      if (state !== 'pick' || g.sniffs <= 0) return;
      const wrong = boxes.filter(b => !b.out && b.id !== treat);
      if (wrong.length < 2) return;
      wrong[Math.floor(Math.random() * wrong.length)].out = true;
      g.sniffs--; SFX.tone(900, 500, 0.15, 'sine', 0.06); pm.jump(); hud();
    };
    function choose(b) {
      if (state !== 'pick' || !b || b.out) return;
      pick = b.id; state = 'walk'; banner('');
      pm.go(b.x + (b.x < W / 2 ? 30 : -30), rowY + 30, 340);
      SFX.tone(520, 620, 0.05, 'triangle', 0.05); hud();
    }
    const boxAt = p => boxes.find(b => Math.abs(p.x - b.x) < 30 && p.y > b.y - 40 && p.y < b.y + 30);
    g.down = p => choose(boxAt(p));
    g.key = k => { const n = +k; if (n >= 1 && n <= boxes.length) choose(boxes.slice().sort((a, b) => a.x - b.x)[n - 1]); };
    g.update = dt => {
      pm.update(dt); t += dt;
      if (state === 'show') {
        const tb = boxes[treat];
        tb.lift = t < 1.3 ? 1 : Math.max(0, 1 - (t - 1.3) / 0.35);
        if (t > 1.9) { state = 'shuffle'; t = 0; }
      } else if (state === 'shuffle') {
        if (!sw) {
          if (!swaps.length) { state = 'pick'; banner(T('pp.where')); hud(); return; }
          const s = swaps.shift();
          const A = boxes.find(b => b.slot === s.a), B = boxes.find(b => b.slot === s.b);
          sw = { A, B, ax: slotX(s.a), bx: slotX(s.b), t: 0, dur: s.dur };
          SFX.tone(260, 300, 0.04, 'square', 0.03);
        }
        sw.t += dt; const u = Math.min(1, sw.t / sw.dur), e = u * u * (3 - 2 * u), arc = Math.sin(u * Math.PI) * 26;
        sw.A.x = sw.ax + (sw.bx - sw.ax) * e; sw.A.y = rowY - arc;
        sw.B.x = sw.bx + (sw.ax - sw.bx) * e; sw.B.y = rowY + arc * 0.6;
        if (u >= 1) { const sa = sw.A.slot; sw.A.slot = sw.B.slot; sw.B.slot = sa; sw.A.y = sw.B.y = rowY; sw = null; }
      } else if (state === 'walk') {
        if (pm.at()) { state = 'open'; t = 0; }
      } else if (state === 'open') {
        const b = boxes[pick];
        b.lift = Math.min(1, t / 0.25);
        if (t > 0.25 && !b.done) {
          b.done = true;
          if (pick === treat) {
            g.score++; say(b.x, b.y - 60, T('pp.yum'), '#7dffa0'); sparks(b.x, b.y - 30, '#ff8ab0'); pm.jump(); pm.carry = TR;
            SFX.notes([660, 880, 1046], 'triangle', 0.08, 0.08); vib(25);
          } else {
            g.lives--; say(b.x, b.y - 60, T('pp.miss'), '#ffb0b0'); SFX.tone(300, 150, 0.3, 'sawtooth', 0.05);
            boxes[treat].lift = 1;
          }
          hud();
        }
        if (t > 1.4) {
          pm.carry = '';
          if (g.lives <= 0) { state = 'end'; finish(g, { n: g.score }); }
          else nextRound();
        }
      }
    };
    g.draw = () => {
      ctx.fillStyle = '#b98a5e'; ctx.fillRect(0, 0, W, H);                 // wooden floor
      ctx.fillStyle = '#a97b50'; for (let y = 0; y < H; y += 30) ctx.fillRect(0, y, W, 2);
      for (let y = 0, r = 0; y < H; y += 30, r++) for (let x = (r % 2) * 50; x < W; x += 100) ctx.fillRect(x, y, 2, 30);
      ctx.fillStyle = '#e8d3a8'; ctx.beginPath(); ctx.ellipse(W / 2, rowY + 8, W * 0.46, 70, 0, 0, Math.PI * 2); ctx.fill();   // rug
      ctx.strokeStyle = '#c94f4f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(W / 2, rowY + 8, W * 0.46 - 8, 62, 0, 0, Math.PI * 2); ctx.stroke();
      const showTreat = (b) => (state === 'show' && b.id === treat) || (b.id === treat && (state === 'open' && boxes[treat].lift > 0.5 && !(pick === treat && pm.carry)));
      boxes.slice().sort((a, b) => a.y - b.y).forEach(b => {
        const x = b.x, y = b.y, L = b.lift * 30;
        ctx.globalAlpha = b.out ? 0.45 : 1;
        ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(x - 24, y + 18, 48, 6);
        if (showTreat(b)) drawEmoji(TR, x, y - 2 - (state === 'show' && t < 1.3 ? 26 + Math.sin(t * 6) * 3 : 0), 26);
        ctx.fillStyle = '#d98b3a'; ctx.fillRect(x - 24, y - 20 - L, 48, 40);    // box body (lifts like a cup)
        ctx.fillStyle = '#b86d22'; ctx.fillRect(x - 24, y - 20 - L, 48, 8);
        ctx.fillStyle = '#f2b866'; ctx.fillRect(x - 4, y - 12 - L, 8, 32);
        ctx.strokeStyle = '#5a3412'; ctx.lineWidth = 3; ctx.strokeRect(x - 24, y - 20 - L, 48, 40);
        ctx.globalAlpha = 1;
        if (b.out) drawEmoji('❌', x, y - L, 26);
        if (state === 'pick' && !b.out) { ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(String(boxes.filter(o => o.x < b.x).length + 1), x, y + 38); }
      });
      if (state === 'pick') { pm.face = Math.sin(performance.now() / 300) > 0 ? 1 : -1; }
      pm.draw(46);
    };
    return g;
  }

  // ---------- flow ----------
  let game = null, kindOfGame = 'ball';
  function startGame(which) {
    kindOfGame = which;
    ['menu', 'result', 'howto'].forEach(id => $(id).hidden = true);
    game = which === 'ball' ? ballGame() : treatGame();
    $('hud').hidden = false;
  }
  function showHow(which) {
    const tr = kind().treat;
    $('howTitle').textContent = which === 'ball' ? T('pp.howBall') : T('pp.howTreat', { t: tr });
    $('howText').innerHTML = J(which === 'ball' ? T('pp.howBallTxt') : T('pp.howTreatTxt', { t: tr }));
    $('menu').hidden = true; $('howto').hidden = false;
    $('howOk').onclick = () => { lsSet('valp_petplay_how_' + which, '1'); startGame(which); };
  }
  const tryStart = which => (lsGet('valp_petplay_how_' + which) ? startGame(which) : showHow(which));
  function finish(g, info) {
    banner(''); $('hud').hidden = true;
    const prev = best(g.id), nb = g.score > prev;
    if (nb) lsSet('valp_best_' + g.id, String(g.score));
    const gain = g.id === 'petball' ? Math.min(40, 10 + g.score * 2) : Math.min(40, 10 + g.score * 6);
    const joy = addJoy(gain);
    const tr = kind().treat;
    $('resTitle').textContent = g.id === 'petball' ? T('pp.resBall') : T('pp.resTreat', { t: tr });
    $('resBig').textContent = (g.id === 'petball' ? '⭐ ' : tr + ' ') + g.score;
    $('resNew').textContent = nb && g.score > 0 ? T('pp.newBest') : '';
    const sub = g.id === 'petball' ? T('pp.resBallSub', info) : T('pp.resTreatSub', info);
    const joyLine = joy == null ? T('pp.joyVisit') : J(T('pp.joyLine', { name: petName(), g: gain, n: joy }));
    $('resSub').innerHTML = esc(sub) + '<br>' + esc(joyLine);
    $('result').hidden = false;
    if (nb && g.score > 0) VALPKit.confetti(['🐾', '❤', '⭐', tr], 26);
    SFX.notes([523, 659, 784, 1046], 'triangle', 0.08, 0.1);
    game = null;
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function menu() {
    game = null; $('hud').hidden = true; banner('');
    ['result', 'howto'].forEach(id => $(id).hidden = true);
    $('menu').hidden = false;
    $('petFace').textContent = kind().e;
    $('treatIcon').textContent = kind().treat;
    $('petName').textContent = petName();
    const j = joyNow();
    $('joyBar').style.width = (visitor || testing ? 0 : j) + '%';
    $('joyTxt').textContent = visitor || testing ? '' : (j >= 100 ? T('pp.joyFull') : T('pp.joy', { n: j }));
    $('petMood').textContent = visitor ? '' : (pet.n ? VALPLang.pick(kind().name) : '');
    const np = $('noPet'); np.hidden = !visitor; if (visitor) np.innerHTML = T('pp.noPet');
    $('recTxt').innerHTML = T('pp.rec', { b: best('petball'), t: kind().treat, r: best('pettreat'), p: playsCount() });
  }
  $('ballBtn').onclick = () => tryStart('ball');
  $('treatBtn').onclick = () => tryStart('treat');
  $('againBtn').onclick = () => startGame(kindOfGame);
  $('menuBtn').onclick = menu;
  $('quitBtn').onclick = () => { if (game) menu(); };
  VALPLang.onChange(() => { if (!$('menu').hidden) menu(); });

  cv.addEventListener('pointerdown', e => { if (!game) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* old browser */ } game.down && game.down(toWorld(e)); });
  cv.addEventListener('pointermove', e => { if (game && game.move) game.move(toWorld(e)); });
  cv.addEventListener('pointerup', e => { if (game && game.up) game.up(toWorld(e)); });
  cv.addEventListener('pointercancel', e => { if (game && game.up) game.up(toWorld(e)); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (game) menu(); return; }
    if (game && game.key) game.key(e.key);
  });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (game) game.update(dt);
    if (fx) fx.update(dt);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = kindOfGame === 'treat' && game ? '#8a6440' : '#3d7a3a'; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.setTransform(S * DPR, 0, 0, S * DPR, OX * DPR, OY * DPR);
    if (game) game.draw();
    else idleDraw();
    if (fx) fx.drawWorld(ctx);
    requestAnimationFrame(frame);
  }
  // behind the menu: the pet bouncing on the grass
  const idlePet = makeMover(W / 2, 0);
  function idleDraw() {
    ctx.fillStyle = '#5aa04a'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#62ab52'; for (let y = 0; y < H; y += 48) ctx.fillRect(0, y, W, 24);
    const tt = performance.now() / 1000;
    idlePet.x = W / 2 + Math.sin(tt * 0.7) * 110; idlePet.y = H * 0.82; idlePet.face = Math.cos(tt * 0.7) > 0 ? -1 : 1;
    idlePet.moving = true; idlePet.step = tt * 8; idlePet.draw(44);
  }
  resize(); menu(); requestAnimationFrame(frame);
})();
