// VALP Town - 👒 Wardrobe: hats and accessories worn in town (2026-12-20)
//
//   One item at a time sits on your character's head (or face). Everyone in town sees it.
//   Items unlock from rewards you already earn on THIS device (nothing new on the server):
//     - 3 starter items for everyone
//     - daily stamps (stamps.html, valp_best_stamps): 3 / 7 / 14 / 30 stamps
//     - badges (me.html, valp_me_seen = earned badge ids): 3 / 8 / 15 / 25 badges
//     - the weekly treasure hunt chest (valp_hunt.d)  - December: a little tree
//     - 🏆 game of the week top 3 (js/gotw.js, valp_gotw_best): 🥇 #1, 🥈 top 2, 🥉 top 3
//   Once unlocked an item stays (valp_wear_got), so a season item is kept after the season.
//
//   Network: the worn item id rides in the town presence data (w: 'cap'). It is sent only when you change it
//   (one presence update), never every frame. Unknown ids from others are ignored.
//
//   Art: v1 draws each item from an emoji, shrunk onto a tiny canvas so it looks pixel-like next to the sprites.
//   When pixel art exists in images/wear/<id>.png it is used instead (ART list below).
//
//   town.js calls: init({...}), mine(), drawOn(id, sprite, x, y, dir, frame) right after drawing a character.
//   Keys: valp_wear (worn id, '' = none), valp_wear_got (JSON list of unlocked ids).
window.VALPWear = (() => {
  const L = v => VALPLang.pick(v);
  const KEY = 'valp_wear', GOT = 'valp_wear_got';
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const num = k => { const m = String(store.get(k) || '').match(/\d+/); return m ? +m[0] : 0; };
  const list = k => { try { const v = JSON.parse(store.get(k) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };

  const TX = {
    btn:     { en: 'Wardrobe', ko: '옷장', vi: 'Tủ đồ' },
    title:   { en: '👒 Wardrobe', ko: '👒 옷장', vi: '👒 Tủ đồ' },
    sub:     { en: 'Wear one item. Everyone in town can see it!', ko: '하나를 골라 써 보세요. 마을 사람들 모두에게 보여요!', vi: 'Chọn một món để đội. Cả thị trấn đều thấy!' },
    none:    { en: 'Nothing', ko: '안 쓰기', vi: 'Không đội' },
    wearing: { en: 'Wearing', ko: '착용 중', vi: 'Đang đội' },
    locked:  { en: 'Locked', ko: '잠김', vi: 'Đã khóa' },
    got:     { en: '{n} / {t} unlocked', ko: '{n} / {t}개 모음', vi: 'Đã mở {n} / {t}' },
    stamps:  { en: '📮 Stamps: {n}', ko: '📮 도장: {n}개', vi: '📮 Con dấu: {n}' },
    badges:  { en: '🏅 Badges: {n}', ko: '🏅 배지: {n}개', vi: '🏅 Huy hiệu: {n}' },
    tipMe:   { en: '💡 New badges count after you open 🏅 My Badges once.', ko: '💡 새 배지는 🏅 내 배지 페이지를 한 번 열면 반영돼요.', vi: '💡 Huy hiệu mới được tính sau khi bạn mở 🏅 Huy Hiệu Của Tôi.' },
    goStamp: { en: '📮 Stamp card', ko: '📮 출석 도장', vi: '📮 Thẻ đóng dấu' },
    goMe:    { en: '🏅 My Badges', ko: '🏅 내 배지', vi: '🏅 Huy hiệu' },
    newItem: { en: '👒 New item for your wardrobe: {e} {name}!', ko: '👒 옷장에 새 아이템: {e} {name}!', vi: '👒 Món mới trong tủ đồ: {e} {name}!' },
    newItems:{ en: '👒 New in your wardrobe: {list}', ko: '👒 옷장에 새 아이템: {list}', vi: '👒 Món mới trong tủ đồ: {list}' },
    free:    { en: 'Free', ko: '기본', vi: 'Miễn phí' },
    needSt:  { en: '{n} stamps', ko: '도장 {n}개', vi: '{n} con dấu' },
    needBd:  { en: '{n} badges', ko: '배지 {n}개', vi: '{n} huy hiệu' },
    needHunt:{ en: 'Find a treasure chest', ko: '보물상자 찾기', vi: 'Tìm rương kho báu' },
    needDec: { en: 'December only', ko: '12월 한정', vi: 'Chỉ tháng 12' },
    needSanta:{ en: "Santa's gift (Dec 24-25)", ko: '산타 선물 (12/24-25)', vi: 'Quà ông già Noel (24-25/12)' },
    needLunar:{ en: 'Lunar New Year envelope (Feb)', ko: '설날 세뱃돈 봉투 (2월)', vi: 'Lì xì Tết (tháng 2)' },
    needStory:{ en: "Hear {who}'s 7-day story", ko: '{who} 7일 이야기 다 듣기', vi: 'Nghe hết chuyện 7 ngày của {who}' },
    needWb:  { en: 'Hit the weekend Giant Frank before he falls', ko: '주말 거대 프랭크 처치에 참여', vi: 'Cùng hạ Frank khổng lồ cuối tuần' },
    needGotw:{ en: 'Game of the Week: top {n}', ko: '이번 주 게임 {n}위 안', vi: 'Trò của tuần: top {n}' },
    needMys: { en: 'Solve {n} daily mysteries', ko: '오늘의 수수께끼 {n}번 풀기', vi: 'Giải {n} bí ẩn hằng ngày' },
    needGotw1:{ en: 'Game of the Week: #1', ko: '이번 주 게임 1위', vi: 'Trò của tuần: hạng 1' }
  };

  // [id, emoji, kind ('hat' on top of the head, 'face' at eye level), name, unlock]
  // unlock: { free } | { st: n } stamps | { bd: n } badges | { hunt } | { dec }
  const ITEMS = [
    ['cap',    '🧢', 'hat',  { en: 'Cap', ko: '야구모자', vi: 'Mũ lưỡi trai' }, { free: 1 }],
    ['ribbon', '🎀', 'hat',  { en: 'Ribbon', ko: '리본', vi: 'Nơ' }, { free: 1 }],
    ['flower', '🌸', 'hat',  { en: 'Flower', ko: '꽃핀', vi: 'Hoa cài' }, { free: 1 }],
    ['xmas',   '🎄', 'hat',  { en: 'Tiny tree', ko: '꼬마 트리', vi: 'Cây thông nhỏ' }, { dec: 1 }],
    ['straw',  '👒', 'hat',  { en: 'Sun hat', ko: '밀짚모자', vi: 'Mũ rơm' }, { st: 3 }],
    ['sprout', '🌱', 'hat',  { en: 'Sprout', ko: '새싹', vi: 'Mầm non' }, { st: 7 }],
    ['tophat', '🎩', 'hat',  { en: 'Top hat', ko: '신사 모자', vi: 'Mũ chóp cao' }, { st: 14 }],
    ['crown',  '👑', 'hat',  { en: 'Crown', ko: '왕관', vi: 'Vương miện' }, { st: 30 }],
    ['shades', '🕶️', 'face', { en: 'Sunglasses', ko: '선글라스', vi: 'Kính râm' }, { bd: 3 }],
    ['grad',   '🎓', 'hat',  { en: 'Grad cap', ko: '학사모', vi: 'Mũ tốt nghiệp' }, { bd: 8 }],
    ['phones', '🎧', 'hat',  { en: 'Headphones', ko: '헤드폰', vi: 'Tai nghe' }, { bd: 15 }],
    ['star',   '🌟', 'hat',  { en: 'Star', ko: '반짝 별', vi: 'Ngôi sao' }, { bd: 25 }],
    ['parrot', '🦜', 'hat',  { en: 'Parrot pal', ko: '앵무새 친구', vi: 'Bạn vẹt' }, { hunt: 1 }],
    // the weekend world boss (worldboss.html / js/town_worldboss.js): everyone who hit a Giant Frank that the town beat
    ['horns',  '👹', 'hat',  { en: 'Frank horns', ko: '프랭크 뿔', vi: 'Sừng Frank' }, { wb: 1 }],
    // Santa's presents (js/town_xmas.js, Dec 24-25): only ever given with give(), never earned here
    ['deer',   '🦌', 'hat',  { en: 'Reindeer pal', ko: '루돌프 친구', vi: 'Bạn tuần lộc' }, { santa: 1 }],
    ['snowman','⛄', 'hat',  { en: 'Snowman', ko: '눈사람', vi: 'Người tuyết' }, { santa: 1 }],
    ['bell',   '🔔', 'hat',  { en: 'Jingle bell', ko: '징글벨', vi: 'Chuông leng keng' }, { santa: 1 }],
    // Lunar New Year lucky envelopes (js/town_lunar.js, festival week): only ever given with give()
    ['lantern',  '🏮', 'hat', { en: 'Red lantern', ko: '청사초롱', vi: 'Đèn lồng đỏ' }, { lunar: 1 }],
    ['lamb',     '🐑', 'hat', { en: 'Lucky lamb', ko: '복덩이 양', vi: 'Cừu may mắn' }, { lunar: 1 }],
    ['kite',     '🪁', 'hat', { en: 'New Year kite', ko: '설날 연', vi: 'Diều năm mới' }, { lunar: 1 }],
    ['blossom',  '🌼', 'hat', { en: 'Apricot blossom', ko: '매화 꽃', vi: 'Hoa mai' }, { lunar: 1 }],
    // the townsfolk's 7-day stories (js/town_npc.js): heard all 7 chapters of that NPC's story
    ['quill',    '🪶', 'hat', { en: 'Grandma\'s feather', ko: '할머니의 깃털', vi: 'Lông vũ của bà' }, { story: 'pip', who: { en: 'Pip', ko: '피피', vi: 'Pip' } }],
    ['sunflower','🌻', 'hat', { en: 'Winter sunflower', ko: '겨울 해바라기', vi: 'Hướng dương mùa đông' }, { story: 'mina', who: { en: 'Mina', ko: '미나', vi: 'Mina' } }],
    ['fishhat',  '🐟', 'hat', { en: 'Fishy hat', ko: '물고기 모자', vi: 'Mũ cá' }, { story: 'gus', who: { en: 'Gus', ko: '거스', vi: 'Gus' } }],
    ['croissant','🥐', 'hat', { en: 'Croissant hat', ko: '크루아상 모자', vi: 'Mũ bánh sừng bò' }, { story: 'bori', who: { en: 'Bori', ko: '보리', vi: 'Bori' } }],
    // 🏆 game of the week (js/gotw.js): top 3 of a week's game. gotw: n = finished #n or better (valp_gotw_best)
    ['gold',     '🥇', 'hat', { en: 'Gold medal', ko: '금메달', vi: 'Huy chương vàng' }, { gotw: 1 }],
    ['silver',   '🥈', 'hat', { en: 'Silver medal', ko: '은메달', vi: 'Huy chương bạc' }, { gotw: 2 }],
    ['bronze',   '🥉', 'hat', { en: 'Bronze medal', ko: '동메달', vi: 'Huy chương đồng' }, { gotw: 3 }],
    // 🕵️ daily mystery (js/town_mystery.js): solved 3 times (valp_mystery_solved)
    ['sleuth',   '🔍', 'face', { en: 'Detective magnifier', ko: '탐정 돋보기', vi: 'Kính lúp thám tử' }, { mys: 3 }]
  ];
  const BY = Object.fromEntries(ITEMS.map(i => [i[0], i]));
  const ART = {};   // id -> true when images/wear/<id>.png exists (pixel art replaces the emoji)

  // ---------- what is unlocked ----------
  const stamps = () => num('valp_best_stamps');
  const badges = () => list('valp_me_seen').length;
  const huntDone = () => { try { return !!JSON.parse(store.get('valp_hunt') || '{}').d; } catch (e) { return false; } };
  function earnedNow(u) {
    if (u.free) return true;
    if (u.st) return stamps() >= u.st;
    if (u.bd) return badges() >= u.bd;
    if (u.hunt) return huntDone();
    if (u.wb) return store.get('valp_wb_slayer') === '1';
    if (u.mys) return num('valp_mystery_solved') >= u.mys;
    if (u.gotw) { const r = num('valp_gotw_best'); return r >= 1 && r <= u.gotw; }
    if (u.story) { try { return (+(JSON.parse(store.get('valp_npc_story') || '{}')[u.story] || {}).c || 0) >= 7; } catch (e) { return false; } }
    if (u.dec) return new Date().getMonth() === 11;
    return false;
  }
  function refresh(announce) {   // adds newly earned items to the kept list; returns the newly earned
    const got = new Set(list(GOT)), fresh = [];
    for (const it of ITEMS) if (!got.has(it[0]) && earnedNow(it[4])) { got.add(it[0]); fresh.push(it); }
    if (fresh.length) store.set(GOT, JSON.stringify([...got]));
    const real = fresh.filter(it => !it[4].free);
    if (real.length) { store.set('valp_wear_new', '1'); lastNew = real; }
    if (announce) store.set('valp_wear_new', '');
    return got;
  }
  let lastNew = [];
  const has = id => list(GOT).includes(id);
  const needText = u => u.free ? L(TX.free) : u.st ? L(TX.needSt).replace('{n}', u.st) : u.bd ? L(TX.needBd).replace('{n}', u.bd)
    : u.hunt ? L(TX.needHunt) : u.story ? L(TX.needStory).replace('{who}', L(u.who)) : u.mys ? L(TX.needMys).replace('{n}', u.mys) : u.wb ? L(TX.needWb) : u.gotw ? (u.gotw === 1 ? L(TX.needGotw1) : L(TX.needGotw).replace('{n}', u.gotw)) : u.santa ? L(TX.needSanta) : u.lunar ? L(TX.needLunar) : L(TX.needDec);

  // ---------- the item pictures ----------
  // Each emoji is drawn once onto a 16x16 canvas, then scaled up without smoothing => chunky pixels like the sprites.
  const PX = 16, pics = {};
  function pic(id) {
    if (pics[id]) return pics[id];
    const it = BY[id]; if (!it) return null;
    const c = document.createElement('canvas'); c.width = c.height = PX;
    const g = c.getContext('2d');
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `${PX - 2}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    g.fillText(it[1], PX / 2, PX / 2 + 1);
    pics[id] = c;
    if (ART[id] === undefined) {   // look for pixel art once; use it if it loads
      ART[id] = false;
      const im = new Image();
      im.onload = () => { ART[id] = true; pics[id] = im; };
      im.src = `images/wear/${id}.png?v=1`;
    }
    return c;
  }

  // ---------- where the head is ----------
  // For each sprite frame: the top opaque row and the middle of the top few rows (head centre). Cached.
  const heads = new WeakMap();
  const scan = document.createElement('canvas'); scan.width = scan.height = 32;
  const sg = scan.getContext('2d', { willReadFrequently: true });
  function headOf(sprite, dir, frame, F) {
    const img = sprite && sprite.img;
    if (!img) return { top: 6, cx: F / 2 };
    let m = heads.get(img); if (!m) { m = {}; heads.set(img, m); }
    const k = sprite.sheet ? dir * 8 + frame : 0;
    if (m[k]) return m[k];
    let r = { top: 6, cx: F / 2 };
    try {
      sg.clearRect(0, 0, 32, 32);
      if (sprite.sheet) sg.drawImage(img, frame * F, dir * F, F, F, 0, 0, 32, 32);
      else sg.drawImage(img, 0, 0, img.width, img.height, 0, 0, 32, 32);
      const d = sg.getImageData(0, 0, 32, 32).data;
      let top = -1;
      for (let y = 0; y < 32 && top < 0; y++) for (let x = 0; x < 32; x++) if (d[(y * 32 + x) * 4 + 3] > 80) { top = y; break; }
      if (top >= 0) {
        let lo = 32, hi = -1;   // width of the head: rows top+2 .. top+6
        for (let y = top + 2; y <= Math.min(31, top + 6); y++) for (let x = 0; x < 32; x++)
          if (d[(y * 32 + x) * 4 + 3] > 80) { if (x < lo) lo = x; if (x > hi) hi = x; }
        r = { top: top * F / 32, cx: hi >= lo ? (lo + hi + 1) / 2 * F / 32 : F / 2, w: hi >= lo ? (hi - lo + 1) * F / 32 : 14 };
      }
    } catch (e) { /* picture from another site: keep the guess */ }
    m[k] = r;
    return r;
  }

  // ---------- drawing on a character ----------
  let ctxRef = {};
  // (x, y) = feet, same as town.js drawChar. Sprite box: left x - F/2, top y - F + 1.
  function drawOn(id, sprite, x, y, dir, frame) {
    const it = BY[id]; if (!it) return;
    const kind = it[2];
    if (kind === 'face' && dir === 3) return;          // seen from behind: no glasses
    const F = ctxRef.F || 32, ctx = ctxRef.ctx;
    const im = pic(id); if (!im) return;
    const h = headOf(sprite, dir, frame, F);
    const left = Math.round(x - F / 2), top = Math.round(y - F + 1);
    const size = kind === 'face' ? Math.max(10, Math.min(16, Math.round((h.w || 14) * 0.9))) : 13;
    let cx = left + h.cx + (dir === 1 ? -1 : dir === 2 ? 1 : 0);
    let cy = kind === 'face' ? top + h.top + 8 : top + h.top + 1 - size / 2 + 5;   // hats sink 5 px into the head
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (dir === 2) { ctx.translate(Math.round(cx), 0); ctx.scale(-1, 1); cx = 0; }   // facing right: mirror
    if (ART[id]) {   // pixel art: keep its shape, about as wide as the head, bottom sunk into the hair
      const w = kind === 'face' ? size : Math.max(12, Math.min(17, Math.round((h.w || 14) * 0.85)));
      const hh = Math.round(w * im.height / im.width);
      const by = kind === 'face' ? cy + hh / 2 : top + h.top + 8;
      ctx.drawImage(im, Math.round(cx - w / 2), Math.round(by - hh), w, hh);
    } else ctx.drawImage(im, Math.round(cx - size / 2), Math.round(cy - size / 2), size, size);
    ctx.restore();
  }

  // ---------- wardrobe panel ----------
  let cur = null;   // cached worn id (read from storage once; drawn every frame)
  const worn = () => { if (cur === null) { const w = store.get(KEY) || ''; cur = BY[w] && has(w) ? w : ''; } return cur; };
  function setWorn(id) {
    store.set(KEY, id); cur = id;
    clearTimeout(sendTimer);
    sendTimer = setTimeout(() => { try { ctxRef.retrack && ctxRef.retrack(); } catch (e) { /* offline */ } }, 600);
  }
  let sendTimer = 0;

  function preview(canvas, id) {
    const g = canvas.getContext('2d'), F = ctxRef.F || 32, spr = ctxRef.mySprite && ctxRef.mySprite();
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height);
    g.imageSmoothingEnabled = false;
    const s = canvas.width / 40; g.setTransform(s, 0, 0, s, 0, 0);
    const save = ctxRef.ctx; ctxRef.ctx = g;
    const x = 20, y = 36;
    if (spr && spr.img) {
      if (spr.sheet) g.drawImage(spr.img, 0, 0, F, F, x - F / 2, y - F + 1, F, F);
      else g.drawImage(spr.img, 0, 0, spr.img.width, spr.img.height, x - F / 2, y - F + 1, F, F);
    }
    if (id) drawOn(id, spr, x, y, 0, 0);
    ctxRef.ctx = save;
  }

  function open() {
    const got = refresh(true), now = worn();
    const n = ITEMS.filter(i => got.has(i[0])).length;
    const cell = (id, emo, name, ok, need) => `<button type="button" class="wearCell${id === now ? ' on' : ''}${ok ? '' : ' lock'}" data-wear="${id}" ${ok ? '' : 'disabled'}>
        <span class="wearEmo">${ok ? emo : '🔒'}</span><span class="wearName">${name}</span>${ok ? '' : `<small>${need}</small>`}</button>`;
    const fresh = lastNew; lastNew = [];
    const btn = document.getElementById('wearBtn'); if (btn) btn.textContent = '👒';
    let html = `<style>
      .wearTop{display:flex;gap:12px;align-items:center;margin:4px 0 10px}
      .wearTop canvas{width:96px;height:96px;image-rendering:pixelated;background:#2a3350;border:3px solid var(--line,#1d2340)}
      .wearGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px}
      .wearCell{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;background:#2a3350;color:#fff;border:3px solid var(--line,#1d2340);cursor:pointer;font:inherit}
      .wearCell.on{background:#ffd166;color:#1d2340}
      .wearCell.lock{opacity:.55;cursor:default}
      .wearEmo{font-size:26px;line-height:1.1}.wearName{font-size:12px}.wearCell small{font-size:10px;opacity:.9}
      .wearNew{margin:0 0 8px;padding:6px 8px;background:#3d5a2a;border:2px solid #b4ef8e;font-size:13px}
      .wearStats{font-size:13px;line-height:1.6}.wearLinks{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
    </style>
    <div class="wearTop"><canvas id="wearPrev" width="120" height="120"></canvas>
      <div class="wearStats"><div>${L(TX.sub)}</div><div><b>${L(TX.got).replace('{n}', n).replace('{t}', ITEMS.length)}</b></div>
      <div>${L(TX.stamps).replace('{n}', stamps())} · ${L(TX.badges).replace('{n}', badges())}</div></div></div>
    ${fresh.length ? `<p class="wearNew">${fresh.length === 1 ? L(TX.newItem).replace('{e}', fresh[0][1]).replace('{name}', L(fresh[0][3]))
      : L(TX.newItems).replace('{list}', fresh.map(it => it[1]).join(' '))}</p>` : ''}
    <div class="wearGrid">${cell('', '🚫', L(TX.none), true, '')}`;
    for (const [id, emo, , name, u] of ITEMS) html += cell(id, emo, L(name), got.has(id), needText(u));
    html += `</div><p style="font-size:12px;opacity:.85;margin:8px 0 0">${L(TX.tipMe)}</p>
      <div class="wearLinks"><a class="btn small" href="stamps.html">${L(TX.goStamp)}</a><a class="btn small" href="me.html">${L(TX.goMe)}</a></div>`;
    ctxRef.openPanel(L(TX.title), html);
    const cv = document.getElementById('wearPrev');
    if (cv) preview(cv, now);
    document.querySelectorAll('[data-wear]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.wear;
      if (id && !has(id)) return;
      setWorn(id);
      document.querySelectorAll('.wearCell.on').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      if (cv) preview(cv, id);
    }));
  }

  function mountButton() {
    if (document.getElementById('wearBtn')) return;
    const b = document.createElement('button');
    b.id = 'wearBtn'; b.type = 'button'; b.className = 'btn'; b.textContent = '👒';
    b.title = L(TX.btn); b.setAttribute('aria-label', L(TX.btn));
    if (store.get('valp_wear_new') === '1') b.textContent = '👒✨';
    b.addEventListener('click', open);
    const bag = document.getElementById('bagBtn');
    if (bag && bag.parentNode) bag.parentNode.insertBefore(b, bag.nextSibling);
    else (document.getElementById('hud') || document.body).appendChild(b);
  }

  return {
    ITEMS, open, drawOn, has,
    // a present from outside (Santa): keep it unlocked for good; wearIt = put it on now
    give(id, wearIt) {
      if (!BY[id]) return false;
      const got = new Set(list(GOT)); got.add(id); store.set(GOT, JSON.stringify([...got]));
      if (wearIt) setWorn(id);
      else { store.set('valp_wear_new', '1'); const b = document.getElementById('wearBtn'); if (b) b.textContent = '👒✨'; }
      return true;
    },
    wear: id => { if (BY[id] && has(id)) setWorn(id); },
    mine: () => worn(),
    lift: id => BY[id] && BY[id][2] === 'hat' ? 7 : 0,   // name tag goes up a little over a hat
    valid: id => typeof id === 'string' && !!BY[id],
    init(o) {
      ctxRef = o || {};
      refresh(false);   // first visit: starter items quietly; later rewards get a toast when the wardrobe opens
      mountButton();
      return true;
    }
  };
})();
