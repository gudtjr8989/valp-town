// VALP Town - 🖌️ Pixel Board (2026-12-21)
//   A 32x32 pixel drawing board: palette + any colour, pen / eraser / fill / colour picker, left-right mirror,
//   undo / redo, flip, PNG save (1x, 8x, 16x) and "save with my character".
//   - The preview draws the picture on top of your character (images/character/<id>_walk.png, front frame 32x32),
//     so a hat, mask or whole new look can be tried on. "Trace my character" shows the character faintly under the grid.
//   - Nothing goes to the server. The drawing is kept on this device ('valp_pixel_draft'), recent colours in 'valp_pixel_recent'.
//   - Keys (PC): B pen, E eraser, F fill, I picker, M mirror, G grid, Ctrl+Z undo, Ctrl+Y / Ctrl+Shift+Z redo.
//   - Test hook: window.__pixelTest = { get, set(x, y, color), fill(x, y, color), undo, redo, state }.
(() => {
  const N = 32, CELL = 16;                // 32x32 picture, drawn on a 512x512 board canvas
  const T = (k, v) => VALPLang.t(k, v);
  VALPLang.add({
    en: {
      'px.back': '⬅ Town', 'px.arcade': 'Arcade', 'px.title': 'Pixel Board',
      'px.pen': 'Pen (B)', 'px.eraser': 'Eraser (E)', 'px.fill': 'Fill (F)', 'px.pick': 'Pick a colour from the picture (I)',
      'px.mirror': 'Mirror: draw both sides at once (M)', 'px.undo': 'Undo (Ctrl+Z)', 'px.redo': 'Redo (Ctrl+Y)',
      'px.colors': '🎨 Colors', 'px.custom': 'Any colour', 'px.recent': 'Recent:',
      'px.preview': '👀 Preview', 'px.onMe': 'On my character', 'px.alone': 'Drawing only', 'px.real': 'Real size',
      'px.ghost': '👤 Trace my character', 'px.grid': '# Grid', 'px.me': '⭐ Me',
      'px.help': 'Draw a hat, a mask or a whole new look. The preview puts your drawing on top of your character.',
      'px.flip': '⇆ Flip', 'px.clear': '🧹 Clear', 'px.save': '💾 Save PNG', 'px.saveMe': '🧍 Save with character',
      'px.savedTitle': 'Your picture is ready!', 'px.download': '⬇ Download', 'px.close': 'Close',
      'px.savedHelp': 'If the download does not start (KakaoTalk or Discord browser), press and hold the picture and choose "Save image".',
      'px.cleared': 'Cleared. ↩️ brings it back.', 'px.empty': 'Draw something first!',
      'px.mirrorOn': '🪞 Mirror on', 'px.mirrorOff': '🪞 Mirror off', 'px.size': '{n}x', 'px.cur': 'Colour you draw with (tap to change)'
    },
    ko: {
      'px.back': '⬅ 마을', 'px.arcade': '오락실', 'px.title': '픽셀 그림판',
      'px.pen': '펜 (B)', 'px.eraser': '지우개 (E)', 'px.fill': '채우기 (F)', 'px.pick': '그림에서 색 고르기 (I)',
      'px.mirror': '거울: 양쪽을 한 번에 (M)', 'px.undo': '되돌리기 (Ctrl+Z)', 'px.redo': '다시 하기 (Ctrl+Y)',
      'px.colors': '🎨 색깔', 'px.custom': '아무 색', 'px.recent': '최근:',
      'px.preview': '👀 미리보기', 'px.onMe': '내 캐릭터 위에', 'px.alone': '그림만', 'px.real': '실제 크기',
      'px.ghost': '👤 내 캐릭터 따라 그리기', 'px.grid': '# 격자', 'px.me': '⭐ 나',
      'px.help': '모자, 가면, 아니면 완전히 새 모습을 그려 보세요. 미리보기는 그림을 내 캐릭터 위에 겹쳐 보여줘요.',
      'px.flip': '⇆ 좌우 뒤집기', 'px.clear': '🧹 지우기', 'px.save': '💾 PNG 저장', 'px.saveMe': '🧍 캐릭터와 같이 저장',
      'px.savedTitle': '그림이 준비됐어요!', 'px.download': '⬇ 내려받기', 'px.close': '닫기',
      'px.savedHelp': '내려받기가 안 되면 (카카오톡, 디스코드 브라우저) 그림을 꾹 눌러 "이미지 저장"을 고르세요.',
      'px.cleared': '지웠어요. ↩️ 누르면 돌아와요.', 'px.empty': '먼저 뭔가 그려 주세요!',
      'px.mirrorOn': '🪞 거울 켬', 'px.mirrorOff': '🪞 거울 끔', 'px.size': '{n}배', 'px.cur': '지금 그리는 색 (눌러서 바꾸기)'
    },
    vi: {
      'px.back': '⬅ Thị trấn', 'px.arcade': 'Khu trò chơi', 'px.title': 'Bảng vẽ pixel',
      'px.pen': 'Bút (B)', 'px.eraser': 'Tẩy (E)', 'px.fill': 'Đổ màu (F)', 'px.pick': 'Lấy màu từ hình (I)',
      'px.mirror': 'Gương: vẽ hai bên cùng lúc (M)', 'px.undo': 'Hoàn tác (Ctrl+Z)', 'px.redo': 'Làm lại (Ctrl+Y)',
      'px.colors': '🎨 Màu', 'px.custom': 'Màu bất kỳ', 'px.recent': 'Gần đây:',
      'px.preview': '👀 Xem trước', 'px.onMe': 'Trên nhân vật của tôi', 'px.alone': 'Chỉ hình vẽ', 'px.real': 'Cỡ thật',
      'px.ghost': '👤 Vẽ theo nhân vật', 'px.grid': '# Lưới', 'px.me': '⭐ Tôi',
      'px.help': 'Vẽ mũ, mặt nạ hoặc cả một diện mạo mới. Phần xem trước đặt hình vẽ lên nhân vật của bạn.',
      'px.flip': '⇆ Lật', 'px.clear': '🧹 Xóa', 'px.save': '💾 Lưu PNG', 'px.saveMe': '🧍 Lưu cùng nhân vật',
      'px.savedTitle': 'Hình của bạn đã sẵn sàng!', 'px.download': '⬇ Tải về', 'px.close': 'Đóng',
      'px.savedHelp': 'Nếu không tải được (trình duyệt KakaoTalk hoặc Discord), hãy nhấn giữ hình và chọn "Lưu hình ảnh".',
      'px.cleared': 'Đã xóa. Bấm ↩️ để lấy lại.', 'px.empty': 'Hãy vẽ gì đó trước đã!',
      'px.mirrorOn': '🪞 Bật gương', 'px.mirrorOff': '🪞 Tắt gương', 'px.size': '{n}x', 'px.cur': 'Màu đang vẽ (chạm để đổi)'
    }
  });

  // 32 colours: greys, skin tones, warm, green, blue, purple, pink
  const PALETTE = [
    '#000000', '#3b3b4f', '#6b6b80', '#a8a8b8', '#ffffff', '#5a3a2a', '#8b5a3c', '#c88b5a',
    '#f2c49b', '#ffe2c6', '#7e1f2b', '#d62c3a', '#ff6b4a', '#ffa23a', '#ffd93d', '#fff3a0',
    '#1f5e2e', '#2f9e44', '#7bd35a', '#c6f28e', '#0f3d6e', '#1e6fd9', '#4fb3ff', '#a8e4ff',
    '#3a1f6e', '#7048c8', '#b08cff', '#ff77a8', '#ffb3d1', '#14a39a', '#7fe8d8', null   // null = transparent
  ];
  const CAST = ['fruckee', 'blue_rabbit', 'hohoia', 'gaebulbul', 'dont_sleeping', 'tamgu', 'jummy1', 'jummy2', 'caster', 'dunkin',
    'adxad', 'barbie_loli', 'hdung', 'little_ghost', 'nezuko523', 'noctis', 'nuugets', 'sobamisomaru', 'guest_boy', 'guest_girl'];
  const pretty = id => id.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const DRAFT_KEY = 'valp_pixel_draft', RECENT_KEY = 'valp_pixel_recent', OPT_KEY = 'valp_pixel_opts';
  const HEX = /^#[0-9a-f]{6}$/;

  // ---------- state ----------
  let px = new Array(N * N).fill(null);   // '#rrggbb' or null
  let tool = 'pen', color = '#000000', mirror = false, ghost = false, grid = true;
  let charId = null, meChar = null, sheet = null;
  const undo = [], redo = [];
  let recent = [];

  const $ = id => document.getElementById(id);
  const board = $('board'), bc = board.getContext('2d');
  const pvMe = $('pvMe').getContext('2d'), pvAlone = $('pvAlone').getContext('2d'), pvSmall = $('pvSmall').getContext('2d');

  try {
    const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    if (Array.isArray(d) && d.length === N * N) px = d.map(v => (typeof v === 'string' && HEX.test(v)) ? v : null);
  } catch (e) { /* bad draft: start empty */ }
  try {
    const r = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    if (Array.isArray(r)) recent = r.filter(v => typeof v === 'string' && HEX.test(v)).slice(0, 8);
  } catch (e) { recent = []; }
  try {
    const o = JSON.parse(localStorage.getItem(OPT_KEY) || '{}') || {};
    if (typeof o.mirror === 'boolean') mirror = o.mirror;
    if (typeof o.ghost === 'boolean') ghost = o.ghost;
    if (typeof o.grid === 'boolean') grid = o.grid;
    if (typeof o.color === 'string' && HEX.test(o.color)) color = o.color;
    if (typeof o.char === 'string' && /^[a-z0-9_]{1,40}$/.test(o.char)) charId = o.char;
  } catch (e) { /* defaults */ }

  let saveTimer = 0;
  function saveDraft() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(px));
        localStorage.setItem(OPT_KEY, JSON.stringify({ mirror, ghost, grid, color, char: charId }));
      } catch (e) { /* storage full or private mode */ }
    }, 250);
  }

  // ---------- drawing the board ----------
  function render() {
    bc.imageSmoothingEnabled = false;
    // checkerboard = transparent
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      bc.fillStyle = ((x + y) & 1) ? '#e9e9ee' : '#ffffff';
      bc.fillRect(x * CELL, y * CELL, CELL, CELL);
    }
    if (ghost && sheet) {
      bc.globalAlpha = 0.35;
      bc.drawImage(sheet, 0, 0, 32, 32, 0, 0, N * CELL, N * CELL);
      bc.globalAlpha = 1;
    }
    for (let i = 0; i < px.length; i++) {
      if (!px[i]) continue;
      bc.fillStyle = px[i];
      bc.fillRect((i % N) * CELL, Math.floor(i / N) * CELL, CELL, CELL);
    }
    if (grid) {
      bc.fillStyle = 'rgba(40,44,60,.18)';
      for (let k = 1; k < N; k++) {
        bc.fillRect(k * CELL, 0, 1, N * CELL);
        bc.fillRect(0, k * CELL, N * CELL, 1);
      }
      bc.fillStyle = 'rgba(40,44,60,.4)';                   // stronger lines every 8 pixels
      for (let k = 8; k < N; k += 8) { bc.fillRect(k * CELL, 0, 1, N * CELL); bc.fillRect(0, k * CELL, N * CELL, 1); }
    }
    if (hover) {
      const hx = [hover[0]];
      if (mirror && tool !== 'pick') hx.push(N - 1 - hover[0]);
      bc.strokeStyle = tool === 'eraser' ? '#ff5a5a' : '#1d2340'; bc.lineWidth = 2;
      hx.forEach(x => bc.strokeRect(x * CELL + 1, hover[1] * CELL + 1, CELL - 2, CELL - 2));
    }
    if (mirror) {                                           // centre line
      bc.fillStyle = 'rgba(255,90,140,.7)';
      bc.fillRect(N * CELL / 2 - 1, 0, 2, N * CELL);
    }
    renderPreview();
  }

  function paintInto(c, scale) {
    for (let i = 0; i < px.length; i++) {
      if (!px[i]) continue;
      c.fillStyle = px[i];
      c.fillRect((i % N) * scale, Math.floor(i / N) * scale, scale, scale);
    }
  }
  function renderPreview() {
    pvMe.clearRect(0, 0, 32, 32);
    if (sheet) pvMe.drawImage(sheet, 0, 0, 32, 32, 0, 0, 32, 32);
    paintInto(pvMe, 1);
    pvAlone.clearRect(0, 0, 32, 32); paintInto(pvAlone, 1);
    pvSmall.clearRect(0, 0, 32, 32); paintInto(pvSmall, 1);
  }

  // ---------- editing ----------
  function snapshot() { undo.push(px.slice()); if (undo.length > 100) undo.shift(); redo.length = 0; updateButtons(); }
  // after a stroke / fill: drop the undo step again if nothing changed (a tap on the same colour)
  function dropIfSame() {
    const top = undo[undo.length - 1];
    if (top && top.every((v, i) => v === px[i])) { undo.pop(); updateButtons(); }
  }
  function setPx(x, y, c) {
    if (x < 0 || y < 0 || x >= N || y >= N) return;
    px[y * N + x] = c;
    if (mirror) px[y * N + (N - 1 - x)] = c;
  }
  function floodFill(x, y, c) {
    if (x < 0 || y < 0 || x >= N || y >= N) return;
    const target = px[y * N + x];
    if (target === c) return;
    const stack = [[x, y]], seen = new Uint8Array(N * N), hit = [];
    while (stack.length) {
      const [cx, cy] = stack.pop();
      if (cx < 0 || cy < 0 || cx >= N || cy >= N) continue;
      const i = cy * N + cx;
      if (seen[i] || px[i] !== target) continue;
      seen[i] = 1; hit.push(i);
      stack.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]);
    }
    hit.forEach(i => { px[i] = c; });
    if (mirror) hit.forEach(i => { const hx = i % N, hy = Math.floor(i / N); px[hy * N + (N - 1 - hx)] = c; });
  }
  function line(x0, y0, x1, y1, c) {                       // Bresenham, so fast strokes have no gaps
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (let guard = 0; guard < 200; guard++) {
      setPx(x0, y0, c);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }

  function cellAt(ev) {                                     // the canvas has a border: measure the inside only
    const r = board.getBoundingClientRect(), bl = board.clientLeft, bt = board.clientTop;
    const w = board.clientWidth || r.width, h = board.clientHeight || r.height;
    const cl = v => Math.max(0, Math.min(N - 1, v));
    return [cl(Math.floor((ev.clientX - r.left - bl) / w * N)), cl(Math.floor((ev.clientY - r.top - bt) / h * N))];
  }
  let drawing = false, last = null, pointerId = null;
  board.addEventListener('pointerdown', ev => {
    if (pointerId !== null) return;                        // ignore a second finger
    ev.preventDefault();
    const [x, y] = cellAt(ev);
    if (tool === 'pick') {
      const v = px[y * N + x];
      if (v) { setColor(v); setTool('pen'); }
      else setTool('eraser');
      return;
    }
    snapshot();
    if (tool === 'fill') { floodFill(x, y, color); dropIfSame(); addRecent(color); render(); saveDraft(); return; }
    pointerId = ev.pointerId; drawing = true; last = [x, y];
    try { board.setPointerCapture(ev.pointerId); } catch (e) { /* fine */ }
    const c = tool === 'eraser' ? null : color;
    setPx(x, y, c);
    if (c) addRecent(c);
    render();
  });
  let hover = null;                                        // the square under the mouse (PC only)
  board.addEventListener('pointermove', ev => {
    if (ev.pointerType === 'mouse') {
      const h = cellAt(ev);
      if (!hover || h[0] !== hover[0] || h[1] !== hover[1]) { hover = h; if (!drawing) render(); }
    }
    if (!drawing || ev.pointerId !== pointerId) return;
    const [x, y] = cellAt(ev);
    if (last && x === last[0] && y === last[1]) return;
    line(last[0], last[1], x, y, tool === 'eraser' ? null : color);
    last = [x, y];
    render();
  });
  const endStroke = ev => {
    if (ev.pointerId !== pointerId) return;
    drawing = false; last = null; pointerId = null;
    dropIfSame(); saveDraft();
  };
  board.addEventListener('pointerleave', () => { if (hover) { hover = null; render(); } });
  board.addEventListener('pointerup', endStroke);
  board.addEventListener('pointercancel', endStroke);
  board.addEventListener('contextmenu', ev => ev.preventDefault());

  function doUndo() { if (!undo.length) return; redo.push(px.slice()); px = undo.pop(); render(); saveDraft(); updateButtons(); }
  function doRedo() { if (!redo.length) return; undo.push(px.slice()); px = redo.pop(); render(); saveDraft(); updateButtons(); }

  // ---------- UI ----------
  function updateButtons() {
    const sw = $('curColor');
    if (sw) { sw.style.background = tool === 'eraser' ? '' : color; sw.classList.toggle('erase', tool === 'eraser'); }
    $('undoBtn').disabled = !undo.length;
    $('redoBtn').disabled = !redo.length;
    $('mirrorBtn').classList.toggle('on', mirror);
    $('ghostBtn').classList.toggle('on', ghost);
    $('gridBtn').classList.toggle('on', grid);
    document.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === tool));
    document.querySelectorAll('#pal button').forEach(b => b.classList.toggle('on', tool !== 'eraser' && b.dataset.c === color));
  }
  function setTool(t) { tool = t; updateButtons(); }
  function setColor(c) {
    color = c;
    if (tool === 'eraser' || tool === 'pick') tool = 'pen';
    $('custom').value = c;
    updateButtons(); saveDraft();
  }
  function addRecent(c) {
    if (!c || PALETTE.includes(c)) return;
    recent = [c].concat(recent.filter(v => v !== c)).slice(0, 8);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(recent)); } catch (e) { /* fine */ }
    buildRecent();
  }
  function buildRecent() {
    const box = $('recent'); box.textContent = '';
    recent.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button'; b.style.background = c; b.title = c;
      b.addEventListener('click', () => setColor(c));
      box.appendChild(b);
    });
  }
  function buildPalette() {
    const box = $('pal');
    PALETTE.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      if (c) { b.style.background = c; b.dataset.c = c; b.title = c; }
      else { b.className = 'clear'; b.title = T('px.eraser'); }
      b.addEventListener('click', () => { if (c) setColor(c); else setTool('eraser'); });
      box.appendChild(b);
    });
  }
  let toastTimer = 0;
  function toast(msg) {
    const el = $('toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }

  document.querySelectorAll('[data-tool]').forEach(b => b.addEventListener('click', () => setTool(b.dataset.tool)));
  // the big colour square next to the tools: tap = jump to the colours (on phones they are below the board)
  $('curColor').addEventListener('click', () => {
    if (tool === 'eraser' || tool === 'pick') setTool('pen');
    $('pal').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('mirrorBtn').addEventListener('click', () => { mirror = !mirror; toast(T(mirror ? 'px.mirrorOn' : 'px.mirrorOff')); render(); updateButtons(); saveDraft(); });
  $('undoBtn').addEventListener('click', doUndo);
  $('redoBtn').addEventListener('click', doRedo);
  $('ghostBtn').addEventListener('click', () => { ghost = !ghost; render(); updateButtons(); saveDraft(); });
  $('gridBtn').addEventListener('click', () => { grid = !grid; render(); updateButtons(); saveDraft(); });
  $('custom').addEventListener('input', e => { const v = String(e.target.value).toLowerCase(); if (HEX.test(v)) setColor(v); });
  $('custom').addEventListener('change', e => { const v = String(e.target.value).toLowerCase(); if (HEX.test(v)) addRecent(v); });
  $('flipBtn').addEventListener('click', () => {
    snapshot();
    const out = new Array(N * N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) out[y * N + x] = px[y * N + (N - 1 - x)];
    px = out; render(); saveDraft();
  });
  $('clearBtn').addEventListener('click', () => {               // no question: undo brings it back
    if (!px.some(Boolean)) return;
    snapshot(); px.fill(null); render(); saveDraft(); toast(T('px.cleared'));
  });

  addEventListener('keydown', ev => {
    if (ev.target && /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName)) return;
    const k = ev.key.toLowerCase();
    if ((ev.ctrlKey || ev.metaKey) && k === 'z') { ev.preventDefault(); ev.shiftKey ? doRedo() : doUndo(); return; }
    if ((ev.ctrlKey || ev.metaKey) && k === 'y') { ev.preventDefault(); doRedo(); return; }
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (k === 'b') setTool('pen');
    else if (k === 'e') setTool('eraser');
    else if (k === 'f') setTool('fill');
    else if (k === 'i') setTool('pick');
    else if (k === 'm') $('mirrorBtn').click();
    else if (k === 'g') $('gridBtn').click();
  });

  // ---------- character for the preview ----------
  function loadSheet(id) {
    return new Promise(res => {
      const im = new Image();
      im.onload = () => res(im); im.onerror = () => res(null);
      im.src = `images/character/${id}_walk.png`;
    });
  }
  async function useChar(id) {
    const im = await loadSheet(id);
    if (!im) return false;
    charId = id; sheet = im; render(); saveDraft();
    return true;
  }
  function buildCharSel(names) {
    const sel = $('charSel'); sel.textContent = '';
    const ids = meChar && !CAST.includes(meChar) ? [meChar].concat(CAST) : CAST.slice();
    ids.forEach(id => {
      const o = document.createElement('option');
      o.value = id;
      o.textContent = (id === meChar ? T('px.me') + ' · ' : '') + ((names && names[id]) || pretty(id));
      sel.appendChild(o);
    });
    sel.value = charId || '';
  }
  $('charSel').addEventListener('change', e => { const id = e.target.value; if (/^[a-z0-9_]{1,40}$/.test(id)) useChar(id); });

  // ---------- saving ----------
  let saveMode = 'alone', saveScale = 8;
  function makePng() {
    const withChar = saveMode === 'me' && sheet;
    const c = document.createElement('canvas');
    c.width = N * saveScale; c.height = N * saveScale;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    if (withChar) g.drawImage(sheet, 0, 0, 32, 32, 0, 0, N * saveScale, N * saveScale);
    paintInto(g, saveScale);
    return c.toDataURL('image/png');
  }
  function showSaved() {
    const url = makePng();
    $('savedImg').src = url;
    const link = $('dlLink');
    link.href = url;
    link.download = `valp_pixel${saveMode === 'me' ? '_' + (charId || 'me') : ''}_${N * saveScale}.png`;
    const row = $('sizeRow'); row.textContent = '';
    [1, 8, 16].forEach(n => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn ghost' + (n === saveScale ? ' on' : '');
      b.textContent = `${T('px.size', { n })} (${N * n}px)`;
      b.addEventListener('click', () => { saveScale = n; showSaved(); });
      row.appendChild(b);
    });
    $('saved').hidden = false;
  }
  function openSave(mode) {
    if (!px.some(Boolean) && mode === 'alone') { toast(T('px.empty')); return; }
    saveMode = mode; saveScale = 8; showSaved();
  }
  $('saveBtn').addEventListener('click', () => openSave('alone'));
  $('saveMeBtn').addEventListener('click', () => openSave('me'));
  $('closeSaved').addEventListener('click', () => { $('saved').hidden = true; });
  $('saved').addEventListener('click', ev => { if (ev.target === $('saved')) $('saved').hidden = true; });

  VALPLang.onChange(() => { buildCharSel(lastNames); updateButtons(); });

  // ---------- start ----------
  let lastNames = {};
  buildPalette(); buildRecent(); updateButtons(); render();
  VALPLang.apply();
  const pickedBefore = !!charId;
  (async () => {
    if (!charId || !(await useChar(charId))) await useChar('fruckee');
    buildCharSel(lastNames);
    if (!window.VALP) return;
    try {
      const [me, list] = await Promise.all([VALP.getPlayer().catch(() => null), VALP.rpc('get_residents').catch(() => [])]);
      (list || []).forEach(r => { if (r && r.character_id && r.game_name && !lastNames[r.character_id]) lastNames[r.character_id] = r.game_name; });
      if (me && me.character_id && /^[a-z0-9_]{1,40}$/.test(me.character_id)) {
        meChar = me.character_id;
        if (!pickedBefore) await useChar(meChar);                   // first visit: start on my own character
      }
    } catch (e) { console.warn('pixel: offline', e); }
    buildCharSel(lastNames);
  })();

  window.__pixelTest = {
    get: () => px.slice(), state: () => ({ tool, color, mirror, ghost, grid, charId, undo: undo.length, redo: redo.length }),
    set: (x, y, c) => { snapshot(); setPx(x, y, c); render(); }, fill: (x, y, c) => { snapshot(); floodFill(x, y, c); render(); },
    undo: doUndo, redo: doRedo
  };
})();
