// VALP Town - 🎨 style the outside of your house (집 꾸미기: 바깥), supabase/house_style.sql.
//
//   The person living in a home (a couple shares it) can pick, for the outside of the house:
//     shape  : one of the 4 cottage shapes of the map (the default is the one the map gives the lot)
//     roof   : a roof colour        wall : a wall colour     (recoloured in the browser from one sheet)
//     door   : something hung on the door (wreath, ribbon, ...)
//     front  : something standing in front of the house (snowman, tree, ...)
//     lights : blinking string lights along the roof edge
//     plate  : a short nameplate text (max 16 letters) shown under the home's name
//   Everybody sees it (guests too). Special homes (Lotte Tower etc.) and Fruckee's pond keep their picture:
//   they only get the front decoration and the nameplate.
//   Network: get_house_styles once at start, house_style_save when the owner presses Save. No realtime messages.
//   If house_style.sql has not been run yet, get_house_styles fails: the town looks as before, the 🎨 panel still
//   opens, and a save is kept on this device only (and sent to the server on a later visit once the SQL is run).
//   Art: houses + masks + a plain lot patch in images/town/house_style.png (tools/map32/house_style_sheet.py).
//   Door / front things: PixelLab art (images/town/deco/<id>.png, made 2026-12-20); emoji only if a picture fails to load.
//
//   town.js calls: init(opts), draw(list), drawScreen(toS).   Test: VALPHouseStyle._go(lot) stands you in front of a lot.
window.VALPHouseStyle = (() => {
  const L = v => VALPLang.pick(v);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m));
  const ROOFS = {
    red:    { c: '#c8423a', n: { en: 'Red', ko: '빨강', vi: 'Đỏ' } },
    orange: { c: '#e0782c', n: { en: 'Orange', ko: '주황', vi: 'Cam' } },
    brown:  { c: '#8a5a34', n: { en: 'Brown', ko: '갈색', vi: 'Nâu' } },
    green:  { c: '#4f9a3c', n: { en: 'Green', ko: '초록', vi: 'Xanh lá' } },
    teal:   { c: '#2f9a96', n: { en: 'Teal', ko: '청록', vi: 'Xanh ngọc' } },
    blue:   { c: '#3f6fc4', n: { en: 'Blue', ko: '파랑', vi: 'Xanh dương' } },
    purple: { c: '#7a55b0', n: { en: 'Purple', ko: '보라', vi: 'Tím' } },
    pink:   { c: '#e07aa8', n: { en: 'Pink', ko: '분홍', vi: 'Hồng' } },
    black:  { c: '#3c3c4c', n: { en: 'Charcoal', ko: '먹색', vi: 'Than' } },
    snow:   { c: '#e9eef6', n: { en: 'Snowy', ko: '눈 덮인', vi: 'Tuyết' } }
  };
  const WALLS = {
    white:  { c: '#f3efe4', n: { en: 'White', ko: '하양', vi: 'Trắng' } },
    butter: { c: '#f2dc84', n: { en: 'Butter', ko: '버터', vi: 'Vàng bơ' } },
    peach:  { c: '#f4c09a', n: { en: 'Peach', ko: '복숭아', vi: 'Đào' } },
    pink:   { c: '#f4c3cf', n: { en: 'Pink', ko: '분홍', vi: 'Hồng' } },
    mint:   { c: '#bfe6cc', n: { en: 'Mint', ko: '민트', vi: 'Bạc hà' } },
    sky:    { c: '#bcd5f2', n: { en: 'Sky', ko: '하늘', vi: 'Trời' } },
    lilac:  { c: '#d6c6ee', n: { en: 'Lilac', ko: '라일락', vi: 'Tử đinh hương' } },
    stone:  { c: '#b9b4aa', n: { en: 'Stone', ko: '돌', vi: 'Đá' } }
  };
  const DOORS = {   // hung on the door (emoji placeholders; the wreath is drawn)
    wreath: { e: '', n: { en: 'Wreath', ko: '리스', vi: 'Vòng hoa' } },
    ribbon: { e: '🎀', n: { en: 'Ribbon', ko: '리본', vi: 'Nơ' } },
    star:   { e: '⭐', n: { en: 'Star', ko: '별', vi: 'Ngôi sao' } },
    heart:  { e: '💗', n: { en: 'Heart', ko: '하트', vi: 'Trái tim' } },
    bell:   { e: '🔔', n: { en: 'Bell', ko: '종', vi: 'Chuông' } }
  };
  const FRONTS = {  // standing in front of the house
    snowman:   { e: '⛄', n: { en: 'Snowman', ko: '눈사람', vi: 'Người tuyết' } },
    tree:      { e: '🎄', n: { en: 'Little tree', ko: '작은 트리', vi: 'Cây thông nhỏ' } },
    sunflower: { e: '🌻', n: { en: 'Sunflower', ko: '해바라기', vi: 'Hướng dương' } },
    pumpkin:   { e: '🎃', n: { en: 'Pumpkin', ko: '호박', vi: 'Bí ngô' } },
    lantern:   { e: '🏮', n: { en: 'Lantern', ko: '등불', vi: 'Đèn lồng' } },
    frog:      { e: '🐸', n: { en: 'Frog statue', ko: '개구리 석상', vi: 'Tượng ếch' } },
    gift:      { e: '🎁', n: { en: 'Gift box', ko: '선물 상자', vi: 'Hộp quà' } }
  };
  const SHAPE_N = [
    { en: 'Timber', ko: '목조', vi: 'Gỗ' }, { en: 'Porch', ko: '현관', vi: 'Hiên' },
    { en: 'Garden', ko: '정원', vi: 'Vườn' }, { en: 'Gable', ko: '박공', vi: 'Đầu hồi' }];
  // door centre in each 96x96 cottage picture; front thing stands right of the door (bottom centre)
  const DOOR_AT = [[48, 72], [48, 78], [52, 76], [50, 74]];
  const FRONT_AT = [[76, 92], [74, 93], [78, 93], [76, 93]];
  const PLATE_MAX = 16;
  // PixelLab art (art/pixellab/house_deco in the backup); things without art still use their emoji
  const ART = Object.fromEntries(['wreath', 'ribbon', 'star', 'heart', 'bell', 'snowman', 'tree', 'sunflower', 'pumpkin', 'lantern', 'frog', 'gift']
    .map(id => [id, 'images/town/deco/' + id + '.png']));
  const artImg = {};
  const TX = {
    btn:     { en: 'Style my house', ko: '우리 집 꾸미기', vi: 'Trang trí nhà' },
    title:   { en: '🎨 Style my house', ko: '🎨 우리 집 꾸미기 (바깥)', vi: '🎨 Trang trí nhà (bên ngoài)' },
    how:     { en: 'Everyone in town sees your house like this.', ko: '마을의 모두가 우리 집을 이렇게 봐요.', vi: 'Mọi người trong thị trấn đều thấy nhà bạn như thế này.' },
    shape:   { en: 'Shape', ko: '모양', vi: 'Kiểu nhà' },
    roof:    { en: 'Roof', ko: '지붕', vi: 'Mái' },
    wall:    { en: 'Walls', ko: '벽', vi: 'Tường' },
    door:    { en: 'On the door', ko: '문 장식', vi: 'Trên cửa' },
    front:   { en: 'In front', ko: '집 앞 장식', vi: 'Trước nhà' },
    lights:  { en: 'String lights', ko: '꼬마 전구', vi: 'Đèn dây' },
    plate:   { en: 'Nameplate', ko: '문패', vi: 'Bảng tên' },
    platePh: { en: 'e.g. Frog Pond Villa', ko: '예: 개구리 연못 별장', vi: 'vd: Biệt thự Ao Ếch' },
    orig:    { en: 'Original', ko: '원래대로', vi: 'Ban đầu' },
    none:    { en: 'None', ko: '없음', vi: 'Không' },
    on:      { en: 'On', ko: '켜기', vi: 'Bật' },
    off:     { en: 'Off', ko: '끄기', vi: 'Tắt' },
    save:    { en: '💾 Save', ko: '💾 저장', vi: '💾 Lưu' },
    reset:   { en: '↺ Back to original', ko: '↺ 처음 모습으로', vi: '↺ Về ban đầu' },
    saved:   { en: '✅ Saved! Everyone will see it.', ko: '✅ 저장했어요! 모두에게 보여요.', vi: '✅ Đã lưu! Mọi người sẽ thấy.' },
    local:   { en: '💾 Saved on this device. Town-wide showing opens soon.', ko: '💾 이 기기에 저장했어요. 곧 마을 모두에게도 보이게 돼요.', vi: '💾 Đã lưu trên máy này. Sắp tới mọi người sẽ thấy.' },
    special: { en: 'Your home has its own special look, so you can add a front decoration and a nameplate.',
               ko: '특별한 집이라 모양·색은 그대로예요. 집 앞 장식과 문패를 달 수 있어요.',
               vi: 'Nhà bạn có dáng đặc biệt, nên bạn có thể thêm đồ trang trí trước nhà và bảng tên.' },
    fail:    { en: 'Could not save: {err}', ko: '저장 실패: {err}', vi: 'Không lưu được: {err}' },
    noHome:  { en: 'You need a home in town first.', ko: '먼저 마을에 집이 있어야 해요.', vi: 'Bạn cần có nhà trong thị trấn trước.' }
  };
  const ERRS = {
    'Too fast': { en: 'Just a moment, then try again.', ko: '잠깐 뒤에 다시 해 주세요.', vi: 'Chờ một chút rồi thử lại.' },
    'Nameplate too long': { en: 'Nameplate is too long (16 letters).', ko: '문패가 너무 길어요 (16자).', vi: 'Bảng tên quá dài (16 ký tự).' }
  };
  const LKEY = 'valp_house_style_pending';   // a save made before house_style.sql ran (this device only)

  let o = null, server = false, sheet = null, mask = null, lotPatch = null, myHome = null, edit = null, busy = false, lastMsg = '';
  const styles = new Map();     // lower owner name -> style
  const cache = new Map();      // 'shape|roof|wall' -> canvas 96x96
  const eaves = [];             // per shape: [[x, y], ...] points along the roof's lower edge (for lights)
  const T = () => o.T;
  const low = s => String(s || '').toLowerCase();
  const cleanPlate = s => String(s || '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, '').trim().slice(0, PLATE_MAX);
  const blank = () => ({ shape: null, roof: null, wall: null, door: null, front: null, lights: false, plate: '' });
  function norm(r) {
    const s = blank();
    if (!r) return s;
    if (r.shape != null && +r.shape >= 0 && +r.shape <= 3) s.shape = +r.shape;
    if (ROOFS[r.roof]) s.roof = r.roof;
    if (WALLS[r.wall]) s.wall = r.wall;
    if (DOORS[r.door]) s.door = r.door;
    if (FRONTS[r.front]) s.front = r.front;
    s.lights = !!r.lights;
    s.plate = cleanPlate(r.plate);
    return s;
  }
  const isPlain = s => !s || (s.shape == null && !s.roof && !s.wall && !s.door && !s.front && !s.lights && !s.plate);
  const special = h => !!(h.styleImg || h.pond);
  const baseShape = h => h.idx % 4;    // tools/map32/build.py puts houses_a_{n % 4} on lot n
  const homeKey = h => low(h.owner && h.owner.game_name);

  // ---------- art ----------
  function prepSheet(img) {
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    let d;
    try { d = g.getImageData(0, 0, c.width, c.height).data; } catch (e) { console.warn('house style: sheet not readable', e); return false; }
    sheet = c; mask = { d, w: c.width };
    lotPatch = document.createElement('canvas'); lotPatch.width = lotPatch.height = 96;
    lotPatch.getContext('2d').drawImage(img, 0, 192, 96, 96, 0, 0, 96, 96);
    for (let k = 0; k < 4; k++) {   // eave points: lowest roof pixel of every 6th column
      const pts = [];
      for (let x = 3; x < 96; x += 6) {
        let yb = -1;
        for (let y = 0; y < 96; y++) if (d[((96 + y) * c.width + 96 * k + x) * 4] > 128) yb = y;
        if (yb > 8) pts.push([x, yb + 1]);
      }
      eaves.push(pts);
    }
    return true;
  }
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  // recolour the roof (red mask) and walls (green mask) of cottage k, keeping each pixel's light and shade
  function house(k, roof, wall) {
    const key = k + '|' + (roof || '') + '|' + (wall || '');
    if (cache.has(key)) return cache.get(key);
    const c = document.createElement('canvas'); c.width = c.height = 96;
    const g = c.getContext('2d'); g.drawImage(sheet, 96 * k, 0, 96, 96, 0, 0, 96, 96);
    if (roof || wall) {
      const img = g.getImageData(0, 0, 96, 96), p = img.data, md = mask.d, W = mask.w;
      for (const [ch, col] of [[0, roof && ROOFS[roof].c], [1, wall && WALLS[wall].c]]) {
        if (!col) continue;
        const [tr, tg, tb] = hex(col);
        let sum = 0, n = 0;
        const lum = i => 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
        for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) {
          if (md[((96 + y) * W + 96 * k + x) * 4 + ch] > 128) { sum += lum((y * 96 + x) * 4); n++; }
        }
        const mean = n ? sum / n : 1;
        for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) {
          if (md[((96 + y) * W + 96 * k + x) * 4 + ch] <= 128) continue;
          const i = (y * 96 + x) * 4, f = Math.pow(lum(i) / mean, 0.9);
          p[i] = Math.min(255, tr * f); p[i + 1] = Math.min(255, tg * f); p[i + 2] = Math.min(255, tb * f);
        }
      }
      g.putImageData(img, 0, 0);
    }
    cache.set(key, c);
    return c;
  }
  function drawWreath(g, x, y) {
    g.fillStyle = '#1f5a2a'; g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#3c8c3a'; g.beginPath(); g.arc(x, y, 6, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#5a3a20'; g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill();   // door shows through the middle
    g.fillStyle = '#e8384a'; for (const [dx, dy] of [[-4, -3], [4, -2], [-3, 4], [3, 4], [0, -6]]) g.fillRect(x + dx - 1, y + dy - 1, 2, 2);
    g.fillStyle = '#d42a3a'; g.fillRect(x - 3, y + 5, 2, 3); g.fillRect(x + 1, y + 5, 2, 3); g.fillRect(x - 1, y + 5, 2, 2);
  }
  function emoji(g, e, x, y, size) {
    g.save();
    g.font = size + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'bottom';
    g.fillText(e, x, y);
    g.restore();
  }
  function front(g, id, x, y) {   // (x, y) = bottom centre
    const im = artImg[id];
    if (im) g.drawImage(im, Math.round(x - im.width / 2), Math.round(y - im.height));
    else emoji(g, FRONTS[id].e, x, y, 18);
  }
  const LIGHT_COLS = ['#ff5a5a', '#ffd84a', '#5ad1ff', '#7dff7a', '#ff8ae0'];
  // one house with its style at (X, Y) = top-left of the 96x96 lot picture. t = time for blinking.
  function paint(g, h, s, X, Y, t, forPreview) {
    const sp = special(h);
    if (!sp) {
      const k = s.shape != null ? s.shape : baseShape(h);
      if (forPreview || s.shape != null || s.roof || s.wall) {
        if (lotPatch) g.drawImage(lotPatch, X, Y);
        g.drawImage(house(k, s.roof, s.wall), X, Y);
      }
      if (s.lights) {
        const pts = eaves[k] || [];
        pts.forEach(([x, y], i) => {
          const onNow = ((Math.floor(t * 2) + i) % 3) !== 0;
          g.fillStyle = '#2a2a2a'; g.fillRect(X + x - 3, Y + y - 1, 6, 1);   // wire
          g.fillStyle = onNow ? LIGHT_COLS[i % LIGHT_COLS.length] : '#555';
          g.fillRect(X + x - 1, Y + y, 2, 3);
        });
      }
      if (s.door) {
        const [dx, dy] = DOOR_AT[k];
        const im = artImg[s.door];
        if (im) g.drawImage(im, Math.round(X + dx - im.width / 2), Math.round(Y + dy - im.height / 2));
        else if (s.door === 'wreath') drawWreath(g, X + dx, Y + dy);
        else emoji(g, DOORS[s.door].e, X + dx, Y + dy + 7, 13);
      }
      if (s.front) { const [fx, fy] = FRONT_AT[k]; front(g, s.front, X + fx, Y + fy); }
    } else if (s.front) {
      front(g, s.front, X + 86, Y + 104);   // special homes: on the grass in front, right of the door
    }
  }

  // ---------- data ----------
  async function load() {
    const rows = await o.rpc('get_house_styles');
    styles.clear();
    for (const r of rows || []) styles.set(low(r.game_name), norm(r));
  }
  const toArgs = s => ({ p_shape: s.shape, p_roof: s.roof, p_wall: s.wall, p_door: s.door, p_front: s.front, p_lights: !!s.lights, p_plate: s.plate || '' });

  async function init(opts) {
    o = opts;
    const img = await o.loadImg('images/town/house_style.png?v=20261220a');
    if (!img || !prepSheet(img)) return false;
    for (const [id, src] of Object.entries(ART)) o.loadImg(src + '?v=20261221b').then(im => { if (im) artImg[id] = im; });
    try { await load(); server = true; } catch (e) { console.warn('house styles off (house_style.sql not run yet?)', e && e.message); }
    myHome = o.isGuest ? null : (o.homes.find(h => o.livesHere(h)) || null);
    if (myHome) {
      let pend = null;
      try { pend = JSON.parse(localStorage.getItem(LKEY) || 'null'); } catch (e) { pend = null; }
      if (pend) {
        const mine = styles.get(homeKey(myHome));
        if (!server || isPlain(mine)) styles.set(homeKey(myHome), norm(pend));   // show it to myself
        if (server && isPlain(mine)) {                                          // the SQL is there now: send it
          o.rpc('house_style_save', toArgs(norm(pend))).then(() => localStorage.removeItem(LKEY)).catch(e => console.warn(e));
        } else if (server) localStorage.removeItem(LKEY);
      }
      mountButton();
    }
    document.getElementById('panelBody').addEventListener('click', onPanelClick);
    document.getElementById('panelBody').addEventListener('input', onPanelInput);
    document.getElementById('panelBody').addEventListener('keydown', ev => {
      if (ev.target && ev.target.id === 'hsPlate') { ev.stopPropagation(); if (ev.key === 'Enter') { ev.preventDefault(); save(); } }
    }, true);
    return true;
  }

  function mountButton() {
    if (document.getElementById('houseStyleBtn')) return;
    const b = document.createElement('button');
    b.id = 'houseStyleBtn'; b.type = 'button'; b.className = 'btn'; b.textContent = '🎨';
    b.title = L(TX.btn); b.setAttribute('aria-label', L(TX.btn));
    b.addEventListener('click', open);
    (document.getElementById('hud') || document.body).appendChild(b);
  }

  // ---------- panel ----------
  function open() {
    if (!myHome) return o.openPanel(L(TX.title), `<p>${o.esc(L(TX.noHome))}</p>`);
    edit = { ...(styles.get(homeKey(myHome)) || blank()) };
    lastMsg = '';
    render();
  }
  const icon = id => `<img src="${ART[id]}?v=20261221b" alt="" style="height:18px;image-rendering:pixelated;vertical-align:-4px;margin-right:3px">`;
  const chip = (grp, val, label, on, swatch, pic) =>
    `<button type="button" class="btn${on ? ' gold' : ''}" data-hs="${grp}" data-v="${val}" style="margin:2px;padding:4px 8px;min-width:0">` +
    (swatch ? `<span style="display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid #0006;background:${swatch};vertical-align:-2px;margin-right:4px"></span>` : '') +
    (pic || '') + `${o.esc(label)}</button>`;
  const row = (title, inner) => `<div style="margin:6px 0"><div class="hint" style="margin-bottom:2px"><b>${o.esc(title)}</b></div>${inner}</div>`;
  function render() {
    const e = o.esc, s = edit, sp = special(myHome);
    const curShape = s.shape != null ? s.shape : baseShape(myHome);
    // the picture stays at the top while the choices scroll under it (phones)
    let h = `<div style="text-align:center;position:sticky;top:-20px;z-index:2;background:var(--card);padding:4px 0 2px;margin-top:-4px">
      <canvas id="hsPrev" width="${96 * 3}" height="${96 * 3}" style="width:min(200px,30vh,60vw);image-rendering:pixelated;border-radius:8px;border:2px solid #0004"></canvas>
      <p class="hint" style="margin:2px 0">${e(L(sp ? TX.special : TX.how))}</p></div>`;
    if (lastMsg) h += `<p style="text-align:center;font-weight:bold;color:#ffd166;margin:4px 0">${lastMsg}</p>`;
    if (!sp) {
      h += row(L(TX.shape), [0, 1, 2, 3].map(k => chip('shape', k, L(SHAPE_N[k]) + (k === baseShape(myHome) ? ' ★' : ''), k === curShape)).join(''));
      h += row(L(TX.roof), chip('roof', '', L(TX.orig), !s.roof) + Object.entries(ROOFS).map(([k, v]) => chip('roof', k, L(v.n), s.roof === k, v.c)).join(''));
      h += row(L(TX.wall), chip('wall', '', L(TX.orig), !s.wall) + Object.entries(WALLS).map(([k, v]) => chip('wall', k, L(v.n), s.wall === k, v.c)).join(''));
      h += row(L(TX.door), chip('door', '', L(TX.none), !s.door) + Object.entries(DOORS).map(([k, v]) => chip('door', k, L(v.n), s.door === k, null, icon(k))).join(''));
    }
    h += row(L(TX.front), chip('front', '', L(TX.none), !s.front) + Object.entries(FRONTS).map(([k, v]) => chip('front', k, L(v.n), s.front === k, null, icon(k))).join(''));
    if (!sp) h += row(L(TX.lights), chip('lights', '1', '💡 ' + L(TX.on), s.lights) + chip('lights', '', L(TX.off), !s.lights));
    h += row(L(TX.plate), `<input id="hsPlate" type="text" maxlength="${PLATE_MAX}" value="${e(s.plate || '')}" placeholder="${e(L(TX.platePh))}"
      autocomplete="off" style="width:100%;box-sizing:border-box;padding:6px 8px;font:inherit;border-radius:6px;border:1px solid #888">`);
    h += `<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:8px">
      <button type="button" class="btn gold" data-hs="save" style="padding:7px 16px">${e(L(TX.save))}</button>
      <button type="button" class="btn" data-hs="reset" style="padding:7px 12px">${e(L(TX.reset))}</button></div>`;
    o.openPanel(L(TX.title), h);
    drawPreview();
  }
  let prevTimer = 0;
  function drawPreview() {
    const cv = document.getElementById('hsPrev');
    if (!cv || !edit) { clearInterval(prevTimer); prevTimer = 0; return; }
    const g = cv.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    g.imageSmoothingEnabled = false;
    g.setTransform(3, 0, 0, 3, 0, 0);
    if (special(myHome)) {   // a special home: grass + its own picture, scaled to fit
      if (lotPatch) g.drawImage(lotPatch, 0, 0);
      const im = myHome.styleImg;
      if (im) { const sc = Math.min(96 / im.width, 96 / im.height); g.drawImage(im, (96 - im.width * sc) / 2, 96 - im.height * sc - 4, im.width * sc, im.height * sc); }
      else { g.fillStyle = '#3d7fb8'; g.beginPath(); g.ellipse(48, 56, 34, 22, 0, 0, Math.PI * 2); g.fill(); }
    }
    paint(g, myHome, edit, 0, 0, performance.now() / 1000, true);
    if (edit.plate) {
      g.setTransform(1, 0, 0, 1, 0, 0);
      plateSign(g, cv.width / 2, 18, edit.plate, 14);
    }
    if (!prevTimer && edit.lights) prevTimer = setInterval(drawPreview, 250);
    if (prevTimer && !edit.lights) { clearInterval(prevTimer); prevTimer = 0; }
  }
  function onPanelInput(ev) {
    if (!edit || !ev.target || ev.target.id !== 'hsPlate') return;
    edit.plate = cleanPlate(ev.target.value);
    drawPreview();
  }
  async function onPanelClick(ev) {
    const b = ev.target.closest && ev.target.closest('[data-hs]');
    if (!b || !edit) return;
    const g = b.dataset.hs, v = b.dataset.v;
    const inp = document.getElementById('hsPlate');
    if (inp) edit.plate = cleanPlate(inp.value);
    if (g === 'save') return save();
    if (g === 'reset') { const plate = edit.plate; edit = blank(); edit.plate = plate; lastMsg = ''; return render(); }
    if (g === 'shape') edit.shape = +v === baseShape(myHome) ? null : +v;
    else if (g === 'lights') edit.lights = v === '1';
    else edit[g] = v || null;
    lastMsg = '';
    const sc = document.getElementById('panelBody').scrollTop;
    render();
    document.getElementById('panelBody').scrollTop = sc;
  }
  async function save() {
    if (busy || !edit) return;
    const inp = document.getElementById('hsPlate');
    if (inp) edit.plate = cleanPlate(inp.value);
    busy = true;
    const s = norm(edit), e = o.esc;
    try {
      if (!server) throw Object.assign(new Error('offline'), { offline: true });
      await o.rpc('house_style_save', toArgs(s));
      styles.set(homeKey(myHome), s);
      localStorage.removeItem(LKEY);
      lastMsg = e(L(TX.saved));
    } catch (err) {
      const m = (err && err.message) || String(err);
      if (err && err.offline || /function|does not exist|schema cache|404/i.test(m)) {
        try { localStorage.setItem(LKEY, JSON.stringify(s)); } catch (x) { /* private mode */ }
        styles.set(homeKey(myHome), s);
        lastMsg = e(L(TX.local));
      } else lastMsg = e(ERRS[m] ? L(ERRS[m]) : fill(L(TX.fail), { err: m }));
    }
    busy = false;
    const sc = document.getElementById('panelBody').scrollTop;
    render();
    document.getElementById('panelBody').scrollTop = sc;
  }

  // ---------- town drawing ----------
  function plateSign(g, x, y, text, px) {
    g.save();
    g.font = `bold ${px || 11}px Galmuri11, Trebuchet MS, sans-serif`;
    const w = Math.round(g.measureText(text).width + 12), hh = Math.round((px || 11) + 6);
    const X = Math.round(x - w / 2), Y = Math.round(y - hh / 2);
    g.fillStyle = '#4a2c14'; g.fillRect(X - 1, Y - 1, w + 2, hh + 2);
    g.fillStyle = '#a8703c'; g.fillRect(X, Y, w, hh);
    g.fillStyle = '#c48a50'; g.fillRect(X, Y, w, 2);
    g.fillStyle = '#fff4dc'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, Math.round(x), Math.round(y + 1));
    g.restore();
  }
  function draw(list) {
    const t = o.time(), ctx = o.ctx, TT = T();
    for (const h of o.homes) {
      if (!h.owner) continue;
      const s = styles.get(homeKey(h));
      if (isPlain(s)) continue;
      if (!s.shape && s.shape !== 0 && !s.roof && !s.wall && !s.door && !s.front && !s.lights) continue;   // nameplate only
      // same sort line as the special homes: people in front of the house draw over it
      list.push({ y: (h.y + 3) * TT + (special(h) ? 10 : 0.5), x: 0, building: true, draw: () => paint(ctx, h, s, h.x * TT, h.y * TT, t, false) });
    }
  }
  function drawScreen(toS) {
    const ctx = o.ctx, TT = T(), HS = TT / 20;
    for (const h of o.homes) {
      if (!h.owner) continue;
      const s = styles.get(homeKey(h));
      if (!s || !s.plate) continue;
      const sc = h.style && h.style.native32 ? 1 : HS;
      const ly = h.style ? (h.style.labelDy != null ? h.style.labelDy : Math.min(0, h.style.dy)) * sc : 0;   // same place as town.js name sign
      const [sx, sy] = toS((h.x + 1.5) * TT, h.y * TT - 2 + ly);
      if (sx < -80 || sy < -40 || sx > innerWidth + 80 || sy > innerHeight + 60) continue;
      plateSign(ctx, sx, sy + 19, s.plate, 11);
    }
  }

  // test only: stand in front of lot n (default: my home)
  function _go(n) {
    const h = n == null ? myHome : o.homes[n], pl = o.player && o.player();
    if (h && pl) { pl.x = (h.x + 1.5) * T(); pl.y = (h.y + 3.6) * T(); }
  }
  return { init, draw, drawScreen, open, _go, _debug: () => ({ styles, server, myHome, cache }) };
})();
