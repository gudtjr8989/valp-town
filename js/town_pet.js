// VALP Town - 🐾 Pet: a small pet that follows you around town (2026-12-20)
//
//   Adopt one of 5 pets (🐾 button in the top bar), give it a name, feed it once a day.
//   It walks behind you along the exact path you walked (so it never cuts through walls) and sits when you stop.
//   Everyone in town sees your pet.
//
//   Network: NO new messages. The pet rides inside the 'pos' message town.js already sends, in the same number
//   as the facing direction:  d = dir (0-3) + 4 * pet kind (0 none, 1-5) + 32 if it was fed today.
//   Old pages read d & 3, so they still get the right direction and simply don't see pets.
//   That costs at most 1 more character per 'pos' message ("d":2 -> "d":46).
//   When you adopt / change / feed, town.js sends one extra 'pos' so others see it right away.
//
//   Feeding: once per day (your own calendar day). Counts days fed and the streak. A pet never runs away;
//   when it was not fed today it shows a little 🍖 thought bubble (only to you), when fed it sometimes shows ❤.
//
//   Art: v1 draws each pet from an emoji on a tiny canvas (pixel-like). When images/pets/<id>.png exists it
//   is used instead: either one square picture facing left (mirrored for right), or a sheet of 2 columns
//   (stand, step) x 4 rows (down, left, right, up), square cells.
//
//   town.js calls: init({...}), code() for 'pos', set(name, code) when a 'pos' arrives, draw(list) in render().
//   Key: valp_pet = { k: kind id, n: name, fed: 'YYYY-MM-DD', days, streak, since }
window.VALPPet = (() => {
  const L = v => VALPLang.pick(v);
  const J = t => (window.VALPJosa ? VALPJosa(t) : t);   // {name}(이)가 -> 이 or 가 (js/ko_josa.js)
  const KEY = 'valp_pet';
  const store = {
    get() { try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && typeof v === 'object' ? v : null; } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const dayDiff = (a, b) => Math.round((Date.parse(b + 'T12:00:00') - Date.parse(a + 'T12:00:00')) / 864e5);

  const TX = {
    btn:     { en: 'Pet', ko: '펫', vi: 'Thú cưng' },
    title:   { en: '🐾 My Pet', ko: '🐾 나의 펫', vi: '🐾 Thú cưng của tôi' },
    adoptT:  { en: '🐾 Adopt a pet', ko: '🐾 펫 입양하기', vi: '🐾 Nhận nuôi thú cưng' },
    adoptS:  { en: 'Pick a friend. It follows you around town and everyone can see it!', ko: '친구를 골라 주세요. 마을에서 졸졸 따라다니고, 모두에게 보여요!', vi: 'Chọn một người bạn. Nó sẽ đi theo bạn và mọi người đều thấy!' },
    nameQ:   { en: 'Name (optional)', ko: '이름 (안 써도 돼요)', vi: 'Tên (không bắt buộc)' },
    adopt:   { en: 'Adopt!', ko: '입양하기!', vi: 'Nhận nuôi!' },
    feed:    { en: '🍖 Feed', ko: '🍖 밥 주기', vi: '🍖 Cho ăn' },
    fedOk:   { en: '{name} ate it all! ❤ Come back tomorrow.', ko: '{name}(이)가 냠냠 다 먹었어요! ❤ 내일 또 주세요.', vi: '{name} ăn hết rồi! ❤ Mai quay lại nhé.' },
    fedDone: { en: '✅ Already fed today. See you tomorrow!', ko: '✅ 오늘은 밥을 줬어요. 내일 또 만나요!', vi: '✅ Hôm nay đã cho ăn rồi. Hẹn mai nhé!' },
    hungry:  { en: '{name} is hungry! 🍖', ko: '{name}(이)가 배고파요! 🍖', vi: '{name} đang đói! 🍖' },
    days:    { en: '🍖 Days fed: {n}', ko: '🍖 밥 준 날: {n}일', vi: '🍖 Số ngày cho ăn: {n}' },
    streak:  { en: '🔥 In a row: {n}', ko: '🔥 연속: {n}일', vi: '🔥 Liên tiếp: {n} ngày' },
    since:   { en: '📅 Together since {d}', ko: '📅 {d}부터 함께', vi: '📅 Bên nhau từ {d}' },
    mood:    [{ en: '😢 Misses you', ko: '😢 보고 싶었어요', vi: '😢 Nhớ bạn lắm' },
              { en: '🙂 Hungry', ko: '🙂 배고파요', vi: '🙂 Đói bụng' },
              { en: '😊 Happy', ko: '😊 행복해요', vi: '😊 Vui vẻ' },
              { en: '🥰 Super happy', ko: '🥰 아주 행복해요', vi: '🥰 Rất hạnh phúc' }],
    rename:  { en: 'Rename', ko: '이름 바꾸기', vi: 'Đổi tên' },
    change:  { en: 'Change pet', ko: '다른 펫으로', vi: 'Đổi thú cưng' },
    home:    { en: 'Leave at home', ko: '집에 두기', vi: 'Để ở nhà' },
    walk:    { en: 'Take for a walk', ko: '산책 데려가기', vi: 'Dắt đi dạo' },
    atHome:  { en: '🏠 {name} is resting at home.', ko: '🏠 {name}(은)는 집에서 쉬고 있어요.', vi: '🏠 {name} đang nghỉ ở nhà.' },
    keep:    { en: 'Your days fed and streak stay the same.', ko: '밥 준 기록은 그대로 남아요.', vi: 'Số ngày cho ăn vẫn được giữ.' },
    save:    { en: 'OK', ko: '확인', vi: 'OK' },
    tip:     { en: '💡 Feed once a day. Your pet never runs away, but it is happiest when fed every day.', ko: '💡 하루에 한 번 밥을 주세요. 펫은 절대 떠나지 않지만, 매일 밥을 주면 제일 행복해요.', vi: '💡 Cho ăn mỗi ngày một lần. Thú cưng không bao giờ bỏ đi, nhưng vui nhất khi được ăn mỗi ngày.' },
    play:    { en: '🎾 Play together', ko: '🎾 같이 놀기', vi: '🎾 Chơi cùng' },
    joy:     { en: '❤ Joy today: {n}/100', ko: '❤ 오늘 신남: {n}/100', vi: '❤ Vui hôm nay: {n}/100' },
    newDay:  { en: '🐾 {name} is waiting for breakfast! (🐾 button)', ko: '🐾 {name}(이)가 아침밥을 기다려요! (🐾 버튼)', vi: '🐾 {name} đang chờ bữa sáng! (nút 🐾)' }
  };

  // [id, emoji (faces LEFT), name, colour for the panel]   code = index + 1 (goes in 'pos', never reorder!)
  const KINDS = [
    ['puppy',  '🐕', { en: 'Puppy', ko: '강아지', vi: 'Cún con' }],
    ['kitten', '🐈', { en: 'Kitten', ko: '고양이', vi: 'Mèo con' }],
    ['bunny',  '🐇', { en: 'Bunny', ko: '토끼', vi: 'Thỏ con' }],
    ['chick',  '🐥', { en: 'Chick', ko: '병아리', vi: 'Gà con' }],
    ['turtle', '🐢', { en: 'Turtle', ko: '거북이', vi: 'Rùa con' }]
  ];
  const BY = Object.fromEntries(KINDS.map((k, i) => [k[0], i + 1]));
  const kindOf = code => KINDS[code - 1];

  // ---------- my pet ----------
  let me = store.get();
  if (me && !BY[me.k]) me = null;
  const myCode = () => me && !me.away ? BY[me.k] : 0;
  const fedToday = () => !!(me && me.fed === today());
  const petName = () => me ? (me.n || L(kindOf(BY[me.k])[2])) : '';
  function mood() {
    if (!me) return 0;
    if (fedToday()) return me.streak >= 3 ? 3 : 2;
    return !me.fed || dayDiff(me.fed, today()) <= 1 ? 1 : 0;   // new pets are just hungry, not sad
  }
  // petplay.html saves play: 'YYYY-MM-DD', joy: 0-100 for today. Played today = one step happier (max 🥰).
  const joyToday = () => me && me.play === today() ? Math.max(0, Math.min(100, +me.joy || 0)) : 0;
  const moodNow = () => Math.min(3, mood() + (joyToday() > 0 ? 1 : 0));
  function syncPlay() {   // petplay.html may have written play/joy in another tab: keep the newest
    const cur = store.get();
    if (me && cur && cur.play && (!me.play || cur.play > me.play || (cur.play === me.play && (+cur.joy || 0) > (+me.joy || 0)))) {
      me.play = cur.play; me.joy = cur.joy; me.plays = cur.plays;
    }
  }
  function save() { syncPlay(); store.set(me); }

  // ---------- pictures ----------
  const PX = 16, pics = {}, ART = {};
  function pic(id) {
    if (pics[id]) return pics[id];
    const k = KINDS.find(x => x[0] === id); if (!k) return null;
    const c = document.createElement('canvas'); c.width = c.height = PX;
    const g = c.getContext('2d');
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `${PX - 2}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    g.fillText(k[1], PX / 2, PX / 2 + 1);
    pics[id] = c;
    if (ART[id] === undefined) {   // pixel art replaces the emoji when it exists
      ART[id] = false;
      const im = new Image();
      im.onload = () => { ART[id] = true; pics[id] = im; };
      im.src = `images/pets/${id}.png?v=1`;
    }
    return c;
  }
  // draws a pet with its feet at (x, y). dir 0 down 1 left 2 right 3 up; step = walking frame 0/1
  function drawPet(g, id, x, y, dir, step, size) {
    const im = pic(id); if (!im) return;
    const H = size || 16;
    g.save(); g.imageSmoothingEnabled = false;
    if (ART[id] && im.width === im.height * 0.5) {          // sheet: 2 columns x 4 rows
      const c = im.width / 2;
      g.drawImage(im, step * c, dir * c, c, c, Math.round(x - H / 2), Math.round(y - H), H, H);
    } else {
      const w = Math.round(H * im.width / im.height);
      if (dir === 2) { g.translate(Math.round(x), 0); g.scale(-1, 1); x = 0; }   // pictures face left: mirror to go right
      g.drawImage(im, Math.round(x - w / 2), Math.round(y - H), w, H);
    }
    g.restore();
  }

  // ---------- following ----------
  // Each owner keeps a short trail of where they walked; the pet stands GAP px behind them on that trail.
  const GAP = 17, followers = new Map();   // key -> { trail: [{x,y}], x, y, dir, step, lastMoveAt, hopAt }
  function follow(key, ox, oy, odir, moving, now) {
    let f = followers.get(key);
    if (!f || Math.hypot(ox - f.ox, oy - f.oy) > 120) {     // new, or the owner jumped (door, teleport): start next to them
      const bx = ox + (odir === 1 ? GAP : odir === 2 ? -GAP : 6), by = oy + (odir === 0 ? -2 : odir === 3 ? 3 : 1);
      f = { trail: [{ x: ox, y: oy }], x: bx, y: by, dir: odir === 3 ? 3 : odir, step: 0, walk: 0, ox, oy, seen: now };
      if (odir === 0 || odir === 3) f.trail.unshift({ x: bx, y: by });
      else f.trail.unshift({ x: bx, y: oy });
      followers.set(key, f);
    }
    f.seen = now;
    const last = f.trail[f.trail.length - 1];
    if (Math.hypot(ox - last.x, oy - last.y) >= 2) { f.trail.push({ x: ox, y: oy }); if (f.trail.length > 60) f.trail.shift(); }
    f.ox = ox; f.oy = oy;
    // walk back along the trail GAP px from the owner
    let need = GAP, tx = ox, ty = oy;
    for (let i = f.trail.length - 1; i > 0; i--) {
      const a = f.trail[i], b = f.trail[i - 1], seg = Math.hypot(a.x - b.x, a.y - b.y);
      if (seg >= need) { const k = need / seg; tx = a.x + (b.x - a.x) * k; ty = a.y + (b.y - a.y) * k; need = 0;
        if (i > 2) f.trail.splice(0, i - 2);
        break; }
      need -= seg; tx = b.x; ty = b.y;
    }
    // keep the pet a little to the side so the owner's body doesn't hide it:
    //   walking up/down -> 9 px to the side; standing still a moment -> sits right next to the owner
    if (moving) f.still = now;
    const idle = now - (f.still || 0) > 0.35;
    const vert = Math.abs(ty - oy) > Math.abs(tx - ox);
    if (idle) { tx = ox + (f.x < ox - 2 ? -13 : 13); ty = oy + 2; }
    else if (vert) tx += f.x < ox - 2 ? -9 : 9;
    const dx = tx - f.x, dy = ty - f.y, d = Math.hypot(dx, dy);
    if (d > 0.3) {
      const k = Math.min(1, (idle ? 0.12 : 0.35) + d / 40);   // catch up quicker when far, stroll over when settling
      f.x += dx * k; f.y += dy * k;
      if (d > 0.8) f.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0);
      f.walk += d; f.step = Math.floor(f.walk / 5) % 2;
    } else { f.step = 0; if (idle) f.dir = f.x < ox ? 2 : 1; }   // sitting: look at the owner
    f.moving = d > 0.8;
    return f;
  }

  // ---------- drawing into the town list ----------
  let ref = {}, hearts = [], lastBubble = 0;
  function entry(list, key, code, fed, ox, oy, odir, moving, mine) {
    const k = kindOf(code); if (!k) return;
    const now = ref.time ? ref.time() : performance.now() / 1000;
    const f = follow(key, ox, oy, odir, moving, now);
    const hop = f.moving && f.step ? 1 : 0;
    const bob = !f.moving ? (Math.sin(now * 2.2 + key.length) > 0.92 ? 1 : 0) : 0;   // little wiggle while sitting
    list.push({ y: f.y, x: f.x, pet: true, owner: mine ? '' : key, draw: () => {
      const g = ref.ctx;
      if (!(window.VALPPerf && VALPPerf.low)) { g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.ellipse(f.x, f.y - 1, 6, 2.2, 0, 0, Math.PI * 2); g.fill(); }
      drawPet(g, k[0], f.x, f.y - hop - bob, f.dir, f.step, 16);
      // a small sign above the pet: ❤ now and then if fed today, 🍖 bubble (only on my own hungry pet)
      const ph = (now + key.length * 0.7) % 6;
      if (fed && ph < 1.2) small(g, '❤', f.x + 5, f.y - 18 - ph * 4, 1 - ph / 1.2);
      else if (mine && !fed && ph < 2) small(g, '🍖', f.x + 6, f.y - 19, 1);
    } });
    if (mine) for (const h of hearts) list.push({ y: f.y + 1, x: f.x, draw: () => {
      const a = (now - h.at) / 1.6; if (a > 1) return;
      small(ref.ctx, '❤', f.x + h.dx * a * 14, f.y - 16 - a * 18, 1 - a);
    } });
  }
  function small(g, ch, x, y, alpha) {
    g.save(); g.globalAlpha = Math.max(0, alpha); g.font = '8px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff5a7a'; g.fillText(ch, x, y); g.restore();
  }
  function draw(list) {
    const now = ref.time ? ref.time() : 0;
    hearts = hearts.filter(h => now - h.at < 1.7);
    const p = ref.player && ref.player();
    if (p && myCode()) entry(list, '\u0000me', myCode(), fedToday(), p.x, p.y, p.dir, p.moving, true);
    const others = ref.others ? ref.others() : null;
    if (others) for (const [k, o] of others) if (o.known && o.pet) entry(list, k, o.pet, o.petFed, o.x, o.y, o.dir, o.moving, false);
    for (const [k, f] of followers) if (now - f.seen > 2) followers.delete(k);   // owner left town
  }

  // ---------- panel ----------
  const resend = () => { try { ref.resend && ref.resend(); } catch (e) { /* offline */ } };
  const css = `<style>
    .petTop{display:flex;gap:12px;align-items:center;margin:4px 0 10px}
    .petTop canvas{width:96px;height:96px;image-rendering:pixelated;background:#2a3350;border:3px solid var(--line,#1d2340)}
    .petStats{font-size:13px;line-height:1.7}.petStats b{font-size:16px}
    .petGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:6px;margin:6px 0}
    .petCell{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;background:#2a3350;color:#fff;border:3px solid var(--line,#1d2340);cursor:pointer;font:inherit}
    .petCell.on{background:#ffd166;color:#1d2340}.petCell canvas{width:48px;height:48px;image-rendering:pixelated}
    .petCell span{font-size:12px}
    .petRow{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;align-items:center}
    .petRow input{flex:1;min-width:120px;padding:8px;font:inherit;border:3px solid var(--line,#1d2340)}
    .petMsg{margin:8px 0 0;padding:6px 8px;background:#3d5a2a;border:2px solid #b4ef8e;font-size:13px}
    .petTip{font-size:12px;opacity:.85;margin:8px 0 0}
    .btn.big{font-size:18px;padding:10px 18px}
  </style>`;
  function cellCanvas(id, s) {   // a pet picture for the grid
    const c = document.createElement('canvas'); c.width = c.height = s;
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    g.setTransform(s / 20, 0, 0, s / 20, 0, 0);
    drawPet(g, id, 10, 18, 1, 0, 16);
    return c;
  }
  function chooser(current, onPick, button) {
    let pick = current || KINDS[0][0];
    let html = `${css}<p>${L(TX.adoptS)}</p><div class="petGrid">`;
    for (const [id, , name] of KINDS) html += `<button type="button" class="petCell${id === pick ? ' on' : ''}" data-pet="${id}"><i data-petpic="${id}"></i><span>${L(name)}</span></button>`;
    html += `</div><div class="petRow"><input id="petName" maxlength="10" placeholder="${esc(L(TX.nameQ))}" value="${esc(me && me.n || '')}">
      <button type="button" class="btn gold" id="petGo">${button}</button></div>${me ? `<p class="petTip">${L(TX.keep)}</p>` : ''}`;
    ref.openPanel(L(TX.adoptT), html);
    document.querySelectorAll('[data-petpic]').forEach(i => i.replaceWith(cellCanvas(i.dataset.petpic, 48)));
    document.querySelectorAll('[data-pet]').forEach(b => b.addEventListener('click', () => {
      pick = b.dataset.pet;
      document.querySelectorAll('.petCell.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
    }));
    const go = document.getElementById('petGo');
    if (go) go.addEventListener('click', () => onPick(pick, (window.VALPFilter ? VALPFilter.clean : String)(String(document.getElementById('petName').value || '').trim().slice(0, 10))));
    const inp = document.getElementById('petName');
    if (inp) inp.addEventListener('keydown', e => {   // typing a name: Enter saves; the town (Enter/Esc closes the window) never sees it
      if (e.key === 'Escape') return;
      e.stopPropagation();
      if (e.key === 'Enter' && go) { e.preventDefault(); go.click(); }
    });
  }
  function adopt() {
    chooser(null, (k, n) => {
      me = { k, n, fed: '', days: 0, streak: 0, since: today() };
      save(); resend(); open();
    }, L(TX.adopt));
  }
  function feed() {
    if (!me || fedToday()) return;
    const t = today();
    me.streak = me.fed && dayDiff(me.fed, t) === 1 ? (me.streak || 0) + 1 : 1;
    me.fed = t; me.days = (me.days || 0) + 1; me.away = false;
    save(); resend();
    const now = ref.time ? ref.time() : 0;
    hearts = [-1, 0, 1].map((dx, i) => ({ dx, at: now + i * 0.15 }));
    if (window.VALPFx && VALPFx.beep) try { VALPFx.beep(); } catch (e) { /* no sound */ }
    open(J(L(TX.fedOk).replace('{name}', esc(petName()))));
  }
  function open(msg) {
    if (!me) return adopt();
    syncPlay();
    const fed = fedToday();
    const html = `${css}<div class="petTop"><canvas id="petPrev" width="120" height="120"></canvas>
      <div class="petStats"><b>${esc(petName())}</b>${me.n ? ` · ${L(kindOf(BY[me.k])[2])}` : ''}<br>${L(TX.mood[moodNow()])}${joyToday() ? ` · ${L(TX.joy).replace('{n}', joyToday())}` : ''}<br>
      ${L(TX.days).replace('{n}', me.days || 0)} · ${L(TX.streak).replace('{n}', fed ? me.streak || 0 : 0)}<br>
      <small>${L(TX.since).replace('{d}', esc(me.since || today()))}</small></div></div>
      ${msg ? `<p class="petMsg">${msg}</p>` : ''}
      ${me.away ? `<p>${J(L(TX.atHome).replace('{name}', esc(petName())))}</p>` : ''}
      <div class="petRow">${fed ? `<span>${L(TX.fedDone)}</span>` : `<button type="button" class="btn gold big" id="petFeed">${L(TX.feed)}</button>`}</div>
      <div class="petRow"><a class="btn big" href="petplay.html" id="petPlay">${L(TX.play)}</a></div>
      <div class="petRow"><button type="button" class="btn small" id="petRename">${L(TX.rename)}</button>
      <button type="button" class="btn small" id="petChange">${L(TX.change)}</button>
      <button type="button" class="btn small" id="petAway">${me.away ? L(TX.walk) : L(TX.home)}</button></div>
      <p class="petTip">${L(TX.tip)}</p>`;
    ref.openPanel(L(TX.title), html);
    const cv = document.getElementById('petPrev');
    if (cv) { const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.setTransform(6, 0, 0, 6, 0, 0); drawPet(g, me.k, 10, 18, 0, 0, 16); }
    const on = (id, fn) => { const b = document.getElementById(id); if (b) b.addEventListener('click', fn); };
    on('petFeed', feed);
    on('petChange', () => chooser(me.k, (k, n) => { me.k = k; me.n = n; save(); resend(); open(); }, L(TX.save)));
    on('petRename', () => chooser(me.k, (k, n) => { me.k = k; me.n = n; save(); resend(); open(); }, L(TX.save)));
    on('petAway', () => { me.away = !me.away; save(); resend(); open(); });
    mark();
  }
  // phones / narrow screens: the top bar is full, so the button goes into the ☰ menu with a word next to it
  const inMenu = () => (matchMedia && matchMedia('(pointer: coarse)').matches) || innerWidth < 720;
  function mark() {   // 🐾 button shows a small 🍖 when the pet is waiting for food today
    const b = document.getElementById('petBtn'); if (!b) return;
    const hungry = me && !fedToday() && !me.away;
    b.textContent = (hungry ? '🐾🍖' : '🐾') + (b.closest('#hudMenu') ? ' ' + L(TX.btn) : '');
  }
  function mountButton() {
    if (document.getElementById('petBtn')) return;
    const b = document.createElement('button');
    b.id = 'petBtn'; b.type = 'button'; b.className = 'btn';
    b.title = L(TX.btn); b.setAttribute('aria-label', L(TX.btn));
    b.addEventListener('click', () => open());
    const menu = document.getElementById('hudMenu');
    const after = document.getElementById('wearBtn') || document.getElementById('bagBtn');
    if (inMenu() && menu) { b.className = 'btn ghost'; menu.appendChild(b); }
    else if (after && after.parentNode) after.parentNode.insertBefore(b, after.nextSibling);
    else (document.getElementById('hud') || document.body).appendChild(b);
    mark();
  }

  return {
    KINDS, open, draw,
    // number for the 'pos' message: direction + pet + fed flag
    d: dir => (dir & 3) | (myCode() << 2) | (myCode() && fedToday() ? 32 : 0),
    // read another player's 'pos' d into o.pet / o.petFed (unknown values = no pet)
    read(o, d) { d = +d || 0; const c = (d >> 2) & 7; o.pet = c >= 1 && c <= KINDS.length ? c : 0; o.petFed = !!(d & 32); },
    init(o) {
      ref = o || {};
      // a pet from a test link: town.html?pet=puppy (not saved) — for screenshots
      const q = new URLSearchParams(location.search).get('pet');
      if (q && BY[q] && !me) me = { k: q, n: '', fed: '', days: 0, streak: 0, since: today(), test: true };
      mountButton();
      let nag = ''; try { nag = localStorage.getItem('valp_pet_nag') || ''; } catch (e) { /* private mode */ }
      if (me && !fedToday() && !me.away && ref.toast && nag !== today()) {   // once a day: "waiting for breakfast"
        try { localStorage.setItem('valp_pet_nag', today()); } catch (e) { /* private mode */ }
        setTimeout(() => ref.toast(J(L(TX.newDay).replace('{name}', petName()))), 2500);
      }
      return true;
    }
  };
})();
