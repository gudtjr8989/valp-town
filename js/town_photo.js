// VALP Town - 📸 photo mode in town (사진 모드), 2026-12-20.
//
//   📸 button (top bar on a computer, ☰ menu on a phone) or the [P] key: takes a picture of the town as you see it,
//   WITHOUT the buttons, chat box, minimap or joystick (only the game picture is used).
//   Then an editor opens: crop (original / square / 4:5 / 16:9, zoom + drag), name tags on/off, 7 colour filters,
//   emoji stickers, text, 5 frames, date stamp. Save as PNG (download), share (phone share sheet), or retake with a
//   3-second timer (time to strike an emote pose).
//   No server, no SQL. Counts pictures in localStorage 'valp_town_photos'.
//
//   town.js calls:  init({})               once (adds the button and the [P] key)
//                   grab(cv, 0)            in render() right after the sky   (world + day/night, no text)
//                   grab(cv, 1)            in render() before the guide arrow and minimap (world + names, bubbles, emotes)
//   grab() does nothing unless a picture was asked for, so it costs nothing per frame.
window.VALPPhoto = (() => {
  const L = (v, vars) => VALPLang.pick(v, vars);
  const TX = {
    btn:      { en: '📸 Photo', ko: '📸 사진', vi: '📸 Chụp ảnh' },
    btnMenu:  { en: '📸 Photo mode', ko: '📸 사진 찍기', vi: '📸 Chế độ chụp ảnh' },
    title:    { en: '📸 Town photo', ko: '📸 마을 사진', vi: '📸 Ảnh thị trấn' },
    close:    { en: 'Close', ko: '닫기', vi: 'Đóng' },
    tCrop:    { en: '✂️ Crop', ko: '✂️ 자르기', vi: '✂️ Cắt' },
    tFilter:  { en: '🎨 Filter', ko: '🎨 필터', vi: '🎨 Bộ lọc' },
    tSticker: { en: '😀 Stickers', ko: '😀 스티커', vi: '😀 Nhãn dán' },
    tText:    { en: '🔤 Text', ko: '🔤 글자', vi: '🔤 Chữ' },
    tFrame:   { en: '🖼 Frame', ko: '🖼 액자', vi: '🖼 Khung' },
    aFull:    { en: 'Original', ko: '원본', vi: 'Gốc' },
    aSq:      { en: 'Square', ko: '정사각', vi: 'Vuông' },
    aTall:    { en: 'Tall 4:5', ko: '세로 4:5', vi: 'Dọc 4:5' },
    aWide:    { en: 'Wide 16:9', ko: '가로 16:9', vi: 'Ngang 16:9' },
    zoom:     { en: 'Zoom', ko: '확대', vi: 'Phóng to' },
    names:    { en: '🏷 Name tags & bubbles', ko: '🏷 이름표·말풍선', vi: '🏷 Tên & bong bóng' },
    dragTip:  { en: 'Drag the photo to move it. Pinch or use the slider to zoom.', ko: '사진을 끌어서 옮기고, 두 손가락이나 막대로 확대해요.', vi: 'Kéo ảnh để di chuyển. Dùng hai ngón tay hoặc thanh trượt để phóng to.' },
    fNone:    { en: 'Normal', ko: '기본', vi: 'Thường' },
    fWarm:    { en: 'Warm', ko: '따뜻', vi: 'Ấm' },
    fMono:    { en: 'B&W', ko: '흑백', vi: 'Đen trắng' },
    fOld:     { en: 'Memory', ko: '추억', vi: 'Kỷ niệm' },
    fNight:   { en: 'Moon', ko: '달빛', vi: 'Ánh trăng' },
    fVivid:   { en: 'Vivid', ko: '선명', vi: 'Rực rỡ' },
    fDream:   { en: 'Dream', ko: '꿈결', vi: 'Mơ màng' },
    stickTip: { en: 'Tap a sticker to add it. Drag it, pinch it, or use the buttons above.', ko: '스티커를 누르면 붙어요. 끌어서 옮기고, 위 버튼으로 크기·회전을 바꿔요.', vi: 'Chạm để thêm nhãn dán. Kéo để di chuyển, dùng nút phía trên để đổi cỡ/xoay.' },
    textPh:   { en: 'Write something…', ko: '글자를 써 보세요…', vi: 'Viết gì đó…' },
    add:      { en: 'Add', ko: '넣기', vi: 'Thêm' },
    presets:  { en: ['VALP forever!', 'Merry Christmas', 'Happy New Year', 'Our town', 'Let\'s play!', 'GG'],
                ko: ['VALP 최고!', '메리 크리스마스', '새해 복 많이 받아요', '우리 마을', '같이 놀자!', 'GG'],
                vi: ['VALP mãi đỉnh!', 'Giáng sinh vui vẻ', 'Chúc mừng năm mới', 'Thị trấn của chúng ta', 'Chơi cùng nhé!', 'GG'] },
    frNone:   { en: 'None', ko: '없음', vi: 'Không' },
    frPola:   { en: 'Polaroid', ko: '폴라로이드', vi: 'Polaroid' },
    frFilm:   { en: 'Film', ko: '필름', vi: 'Phim' },
    frValp:   { en: 'VALP gold', ko: 'VALP 금테', vi: 'Viền vàng VALP' },
    frCute:   { en: 'Cute', ko: '귀요미', vi: 'Dễ thương' },
    date:     { en: '📅 Date', ko: '📅 날짜', vi: '📅 Ngày' },
    retake:   { en: '⏱ Retake (3 s)', ko: '⏱ 다시 찍기 (3초)', vi: '⏱ Chụp lại (3 giây)' },
    save:     { en: '💾 Save', ko: '💾 저장', vi: '💾 Lưu' },
    share:    { en: '📤 Share', ko: '📤 공유', vi: '📤 Chia sẻ' },
    saved:    { en: 'Saved! Look in your downloads.', ko: '저장했어요! 다운로드 폴더를 보세요.', vi: 'Đã lưu! Xem trong thư mục tải về.' },
    holdSave: { en: 'Press and hold the picture to save it to your photos.', ko: '사진을 길게 눌러서 앨범에 저장하세요.', vi: 'Nhấn giữ ảnh để lưu vào thư viện.' },
    back:     { en: '← Back to editing', ko: '← 다시 꾸미기', vi: '← Quay lại chỉnh sửa' },
    pose:     { en: 'Strike a pose! (emote: Q or 😊)', ko: '포즈 잡으세요! (이모트: Q 또는 😊)', vi: 'Tạo dáng nào! (biểu cảm: Q hoặc 😊)' },
    town:     { en: 'VALP Town', ko: 'VALP 타운', vi: 'Thị trấn VALP' },
    del:      { en: 'Delete', ko: '지우기', vi: 'Xóa' }
  };
  const ASPECTS = [['full', 'aFull', 0], ['sq', 'aSq', 1], ['tall', 'aTall', 4 / 5], ['wide', 'aWide', 16 / 9]];
  const FILTERS = [['none', 'fNone'], ['warm', 'fWarm'], ['mono', 'fMono'], ['old', 'fOld'], ['night', 'fNight'], ['vivid', 'fVivid'], ['dream', 'fDream']];
  const FRAMES = [['none', 'frNone'], ['pola', 'frPola'], ['film', 'frFilm'], ['valp', 'frValp'], ['cute', 'frCute']];
  // frame margins, as parts of the photo's width: side, top, bottom
  const FM = { none: [0, 0, 0], pola: [0.05, 0.05, 0.19], film: [0.035, 0.1, 0.1], valp: [0.045, 0.045, 0.11], cute: [0.06, 0.06, 0.12] };
  const STICKERS = ['🐸', '❤️', '⭐', '✨', '🎄', '🎁', '⛄', '❄️', '🎉', '🎆', '🎈', '👑', '🔥', '💯', '👍', '✌️', '😎', '😂', '🥰', '😴',
    '😱', '🤔', '🍀', '🌸', '🌙', '☀️', '🌈', '🍰', '🍗', '☕', '🐰', '🐶', '🐱', '🦊', '💤', '💬', '❗', '❓', '🏆', '🎮', '🎣', '⚔️', '🛡️', '📸'];
  const TCOLORS = [['#ffffff', '#1d2340'], ['#ffd166', '#1d2340'], ['#ff6fa8', '#ffffff'], ['#7ad3ff', '#1d2340'], ['#1d2340', '#ffffff']];
  const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  const TEXT_FONT = 'Galmuri11, "Trebuchet MS", sans-serif';

  let want = false, waitT = 0, layers = [null, null], shotAt = new Date();
  let open = false, built = false, tab = 'crop', sel = -1, tcolor = 0;
  const st = { names: true, aspect: 'full', z: 1, cx: 0.5, cy: 0.5, filter: 'none', frame: 'none', date: true, items: [] };
  const filtered = {};                               // filter id -> [canvas for layer 0, canvas for layer 1]
  const $ = id => document.getElementById(id);
  const isTouch = () => !!(window.VALPTouch && VALPTouch.isTouch) || matchMedia('(pointer: coarse)').matches;

  // ---------- taking the picture ----------
  function grab(cv, layer) {
    if (!want) return;
    const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
    c.getContext('2d').drawImage(cv, 0, 0);
    layers[layer] = c;
    if (layer === 1) { want = false; clearTimeout(waitT); taken(); }
  }
  function shoot() {
    if (want) return;
    want = true; layers = [null, null];
    clearTimeout(waitT);
    waitT = setTimeout(() => {                       // town.js without the hooks: take the whole canvas as it is
      if (!want) return;
      const cv = $('game'); want = false;
      const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0);
      layers = [c, c]; taken();
    }, 600);
  }
  function taken() {
    if (!layers[0]) layers[0] = layers[1];
    shotAt = new Date();
    for (const k in filtered) delete filtered[k];
    flash(); shutterSound();
    try { localStorage.setItem('valp_town_photos', String((+localStorage.getItem('valp_town_photos') || 0) + 1)); } catch (e) { /* private mode */ }
    openEditor();
  }

  let audio = null;
  function shutterSound() {                          // tiny "click-chk" with Web Audio (no file); follows the town's 🔊 setting
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const a = audio, now = a.currentTime;
      [0, 0.07].forEach((t, i) => {
        const len = Math.floor(a.sampleRate * 0.05), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
        for (let k = 0; k < len; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 3);
        const src = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter();
        f.type = 'bandpass'; f.frequency.value = i ? 2400 : 1500; g.gain.value = 0.35;
        src.buffer = buf; src.connect(f); f.connect(g); g.connect(a.destination); src.start(now + t);
      });
    } catch (e) { /* no sound: fine */ }
    if (navigator.vibrate) try { navigator.vibrate(30); } catch (e) { /* not allowed */ }
  }
  function flash() {
    const f = document.createElement('div'); f.className = 'tp-flash';
    document.body.appendChild(f); setTimeout(() => f.remove(), 600);
  }

  // 3-2-1 timer: the editor hides, you can move / emote, then the picture is taken again (stickers stay)
  let counting = false;
  function retake() {
    if (counting) return;
    counting = true; closeEditor(true);
    const c = document.createElement('div'); c.className = 'tp-count';
    const tip = document.createElement('div'); tip.className = 'tp-poseTip'; tip.textContent = L(TX.pose);
    document.body.append(c, tip);
    let n = 3;
    const tick = () => {
      if (n === 0) { c.remove(); tip.remove(); counting = false; requestAnimationFrame(() => requestAnimationFrame(shoot)); return; }
      c.textContent = n; c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
      n--; setTimeout(tick, 1000);
    };
    tick();
  }

  // ---------- filters (pixel by pixel, so they also work where canvas ctx.filter does not) ----------
  function baseFor() {
    const li = st.names ? 1 : 0, src = layers[li];
    if (st.filter === 'none' || !src) return src;
    filtered[st.filter] = filtered[st.filter] || [];
    if (filtered[st.filter][li]) return filtered[st.filter][li];
    const c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
    const g = c.getContext('2d'); g.drawImage(src, 0, 0);
    try {
      const im = g.getImageData(0, 0, c.width, c.height), d = im.data, f = st.filter;
      for (let i = 0; i < d.length; i += 4) {
        let r = d[i], gg = d[i + 1], b = d[i + 2];
        const y = 0.299 * r + 0.587 * gg + 0.114 * b;
        if (f === 'warm') { r = r * 1.08 + 12; gg = gg * 1.02 + 4; b = b * 0.88; }
        else if (f === 'mono') { const v = (y - 128) * 1.15 + 128; r = gg = b = v; }
        else if (f === 'old') { r = y * 1.07 + 22; gg = y * 0.93 + 14; b = y * 0.72 + 6; r = r * 0.9 + 18; gg = gg * 0.9 + 16; b = b * 0.9 + 14; }
        else if (f === 'night') { r = r * 0.72; gg = gg * 0.82 + 6; b = b * 1.05 + 30; }
        else if (f === 'vivid') { r = y + (r - y) * 1.45; gg = y + (gg - y) * 1.45; b = y + (b - y) * 1.45; r = (r - 128) * 1.08 + 128; gg = (gg - 128) * 1.08 + 128; b = (b - 128) * 1.08 + 128; }
        else if (f === 'dream') { r = r * 0.8 + 255 * 0.2 + 6; gg = gg * 0.8 + 236 * 0.2; b = b * 0.8 + 250 * 0.2; }
        d[i] = r < 0 ? 0 : r > 255 ? 255 : r; d[i + 1] = gg < 0 ? 0 : gg > 255 ? 255 : gg; d[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
      }
      g.putImageData(im, 0, 0);
    } catch (e) { return src; }                      // a tainted canvas (file:// test) - no filter
    filtered[st.filter][li] = c;
    return c;
  }

  // ---------- geometry: which part of the picture is used, and where the photo sits in the frame ----------
  function crop() {
    const src = layers[1] || layers[0];
    const bw = src.width, bh = src.height;
    const asp = ASPECTS.find(a => a[0] === st.aspect)[2] || bw / bh;
    let cw, ch;
    if (bw / bh > asp) { ch = bh; cw = bh * asp; } else { cw = bw; ch = bw / asp; }
    cw /= st.z; ch /= st.z;
    const sx = Math.max(0, Math.min(bw - cw, st.cx * bw - cw / 2)), sy = Math.max(0, Math.min(bh - ch, st.cy * bh - ch / 2));
    st.cx = (sx + cw / 2) / bw; st.cy = (sy + ch / 2) / bh;   // keep the centre inside the picture
    return { sx, sy, cw, ch, bw, bh };
  }
  // pw = photo width in output pixels; returns the whole layout
  function layout(pw) {
    const c = crop(), m = FM[st.frame], ph = pw * c.ch / c.cw;
    const px = pw * m[0], py = pw * m[1];
    return { c, pw, ph, px, py, W: pw + 2 * px, H: ph + py + pw * m[2] };
  }
  function fitPw(maxW, maxH) {
    const c = crop(), m = FM[st.frame];
    return Math.max(10, Math.min(maxW / (1 + 2 * m[0]), maxH / (c.ch / c.cw + m[1] + m[2])));
  }

  // ---------- drawing (the same code for the screen preview and the saved PNG) ----------
  const dateText = () => { const d = shotAt, p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`; };
  function itemBox(g, it, pw) {                       // width/height of a sticker or text, in output pixels
    const size = it.size * pw;
    if (it.k === 'e') return [size * 1.1, size * 1.1];
    g.font = `bold ${Math.round(size)}px ${TEXT_FONT}`;
    return [g.measureText(it.s).width + size * 0.5, size * 1.35];
  }
  function drawItem(g, it, Lo, selected) {
    const x = Lo.px + it.x * Lo.pw, y = Lo.py + it.y * Lo.ph, size = it.size * Lo.pw;
    g.save(); g.translate(x, y); g.rotate(it.rot || 0);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (it.k === 'e') {
      g.font = `${Math.round(size)}px ${EMOJI_FONT}`;
      g.fillStyle = '#000000';                       // emoji take the alpha of the fill colour: keep it opaque
      g.fillText(it.s, 0, size * 0.05);
    } else {
      const [fc, sc] = TCOLORS[it.c || 0];
      g.font = `bold ${Math.round(size)}px ${TEXT_FONT}`;
      g.lineJoin = 'round'; g.lineWidth = Math.max(2, size * 0.2); g.strokeStyle = sc; g.strokeText(it.s, 0, 0);
      g.fillStyle = fc; g.fillText(it.s, 0, 0);
    }
    if (selected) {
      const [w, h] = itemBox(g, it, Lo.pw);
      g.setLineDash([6, 4]); g.lineWidth = 2; g.strokeStyle = '#ffd166';
      g.strokeRect(-w / 2, -h / 2, w, h); g.setLineDash([]);
    }
    g.restore();
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function heart(g, x, y, s) {
    g.beginPath(); g.moveTo(x, y + s * 0.35);
    g.bezierCurveTo(x - s, y - s * 0.3, x - s * 0.45, y - s, x, y - s * 0.45);
    g.bezierCurveTo(x + s * 0.45, y - s, x + s, y - s * 0.3, x, y + s * 0.35); g.fill();
  }
  function drawFrame(g, Lo) {
    const { pw, ph, px, py, W, H } = Lo, f = st.frame;
    if (f === 'none') return;
    if (f === 'pola') {
      g.fillStyle = '#fbfaf5'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#1d2340'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `bold ${Math.round(pw * 0.05)}px ${TEXT_FONT}`;
      g.fillText('🐸 ' + L(TX.town), W / 2, py + ph + (H - py - ph) * 0.42);
      if (st.date) { g.fillStyle = '#7b8199'; g.font = `${Math.round(pw * 0.032)}px ${TEXT_FONT}`; g.fillText(dateText(), W / 2, py + ph + (H - py - ph) * 0.74); }
    } else if (f === 'film') {
      g.fillStyle = '#16161a'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#f2efe6';
      const hw = pw * 0.035, hh = py * 0.36, n = Math.max(6, Math.round(W / (hw * 2.2)));
      for (let i = 0; i < n; i++) {
        const x = (i + 0.5) * W / n - hw / 2;
        rr(g, x, py * 0.32, hw, hh, hw * 0.2); g.fill();
        rr(g, x, H - py * 0.32 - hh, hw, hh, hw * 0.2); g.fill();
      }
      g.fillStyle = '#e0a33a'; g.font = `bold ${Math.round(py * 0.22)}px monospace`; g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillText('VALP 400', px, py * 0.14 + 1); g.textAlign = 'right'; g.fillText('▶ 12A', W - px, H - py * 0.14);
    } else if (f === 'valp') {
      g.fillStyle = '#1d2340'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#ffd166'; g.lineWidth = Math.max(2, pw * 0.008);
      g.strokeRect(px * 0.35, px * 0.35, W - px * 0.7, H - px * 0.7);
      g.lineWidth = Math.max(1, pw * 0.003); g.strokeRect(px * 0.6, px * 0.6, W - px * 1.2, H - px * 1.2);
      g.fillStyle = '#ffd166'; g.textBaseline = 'middle';
      const by = py + ph + (H - py - ph) * 0.48;
      g.font = `bold ${Math.round(pw * 0.045)}px ${TEXT_FONT}`; g.textAlign = 'left';
      g.fillText('🐸 ' + L(TX.town), px, by);
      if (st.date) { g.textAlign = 'right'; g.font = `${Math.round(pw * 0.032)}px ${TEXT_FONT}`; g.fillText(dateText(), W - px, by); }
    } else if (f === 'cute') {
      g.fillStyle = '#ffd6e7'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#ffffff';
      for (let i = 0; i < 40; i++) {                 // polka dots, same every time
        const a = (i * 137.5) % 360, x = ((i * 0.618) % 1) * W, y = ((i * 0.381 + a / 900) % 1) * H;
        g.beginPath(); g.arc(x, y, pw * 0.008, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#ff6fa8';
      for (const [x, y] of [[px * 0.5, px * 0.6], [W - px * 0.5, px * 0.6], [px * 0.5, H - px * 0.6], [W - px * 0.5, H - px * 0.6]]) heart(g, x, y, px * 0.45);
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#d6407f';
      g.font = `bold ${Math.round(pw * 0.045)}px ${TEXT_FONT}`;
      g.fillText('♥ ' + L(TX.town) + (st.date ? '  ' + dateText() : '') + ' ♥', W / 2, py + ph + (H - py - ph) * 0.5);
    }
  }
  function compose(g, Lo, preview) {
    const { c, pw, ph, px, py, W, H } = Lo;
    g.save();
    g.clearRect(0, 0, W, H);
    drawFrame(g, Lo);
    if (st.frame === 'cute') { g.save(); rr(g, px, py, pw, ph, pw * 0.03); g.clip(); }
    g.imageSmoothingEnabled = c.cw > pw;           // pixel art stays crisp when it is made bigger
    g.imageSmoothingQuality = 'high';
    g.drawImage(baseFor(), c.sx, c.sy, c.cw, c.ch, px, py, pw, ph);
    if (st.frame === 'cute') g.restore();
    if (st.frame === 'pola' || st.frame === 'valp') { g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1; g.strokeRect(px + 0.5, py + 0.5, pw - 1, ph - 1); }
    // old camera date stamp inside the photo (frames without their own date line)
    if (st.date && (st.frame === 'none' || st.frame === 'film')) {
      const fs = Math.round(Math.max(10, pw * 0.035));
      g.font = `bold ${fs}px monospace`; g.textAlign = 'right'; g.textBaseline = 'bottom';
      g.shadowColor = 'rgba(255,90,20,.8)'; g.shadowBlur = fs * 0.3;
      g.fillStyle = '#ff9a3c'; g.fillText("'" + dateText().slice(2).replace(/\./g, ' '), px + pw - fs * 0.7, py + ph - fs * 0.5);
      g.shadowBlur = 0;
    }
    g.save(); g.beginPath(); g.rect(px, py, pw, ph); g.clip();
    st.items.forEach((it, i) => drawItem(g, it, Lo, preview && i === sel));
    g.restore();
    g.restore();
  }

  // ---------- the editor window ----------
  const CSS = `
  .tp-flash { position: fixed; inset: 0; background: #fff; z-index: 60; pointer-events: none; animation: tpFlash .5s ease-out forwards; }
  @keyframes tpFlash { from { opacity: .9; } to { opacity: 0; } }
  .tp-count { position: fixed; left: 50%; top: 42%; transform: translate(-50%, -50%); z-index: 55; pointer-events: none; font-size: 120px; font-weight: bold;
              color: #ffd166; text-shadow: 0 6px 0 #1d2340, 0 0 30px rgba(0,0,0,.6); font-family: ${TEXT_FONT}; }
  .tp-count.pop { animation: tpPop .9s ease-out; }
  @keyframes tpPop { from { transform: translate(-50%, -50%) scale(1.6); opacity: 0; } 25% { opacity: 1; } to { transform: translate(-50%, -50%) scale(1); opacity: .85; } }
  .tp-poseTip { position: fixed; left: 50%; top: 18%; transform: translateX(-50%); z-index: 55; pointer-events: none; background: rgba(20,24,36,.88);
                border: 3px solid var(--line, #1d2340); color: #fff; padding: 6px 12px; font-size: 14px; white-space: nowrap; }
  #tpWrap { position: fixed; inset: 0; z-index: 45; background: #141824; color: #e9ecf5; display: grid; grid-template-rows: auto 1fr auto auto auto auto;
            height: 100dvh; touch-action: none; user-select: none; -webkit-user-select: none; }
  #tpWrap[hidden] { display: none; }
  #tpHead { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; background: rgba(0,0,0,.3); }
  #tpHead b { color: var(--gold, #ffd166); font-size: 16px; }
  #tpStage { position: relative; min-height: 0; display: flex; align-items: center; justify-content: center; overflow: hidden;
             background: repeating-conic-gradient(#1b2030 0 25%, #171b28 0 50%) 0 0 / 24px 24px; }
  #tpCv { display: block; box-shadow: 0 6px 18px rgba(0,0,0,.5); touch-action: none; cursor: grab; }
  #tpSel { display: flex; gap: 6px; justify-content: center; padding: 5px; background: rgba(255,209,102,.12); }
  #tpSel[hidden] { display: none; }
  #tpTabs { display: flex; gap: 4px; overflow-x: auto; padding: 6px 8px 0; }
  #tpTabs button { flex: 0 0 auto; }
  #tpTabs button.on { background: var(--gold, #ffd166); color: #1d2340; }
  #tpPane { padding: 6px 8px; min-height: 52px; max-height: 30vh; overflow-y: auto; touch-action: pan-y; }
  #tpPane .row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin: 2px 0 6px; }
  #tpPane .chip.on { outline: 3px solid var(--gold, #ffd166); }
  #tpPane .tip { font-size: 12px; color: #9aa3bd; margin: 2px 0; }
  #tpPane .stk { font-size: 26px; width: 44px; height: 44px; padding: 0; background: #fff; border: 3px solid var(--line, #1d2340); cursor: pointer; line-height: 1; }
  #tpPane input[type=text] { flex: 1; min-width: 140px; font-size: 16px; padding: 8px; border: 3px solid var(--line, #1d2340); margin: 0; user-select: text; -webkit-user-select: text; }
  #tpPane input[type=range] { width: min(260px, 60vw); }
  #tpPane .sw { width: 30px; height: 30px; border: 3px solid #1d2340; cursor: pointer; padding: 0; }
  #tpActs { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; padding: 6px 8px calc(8px + env(safe-area-inset-bottom)); background: rgba(0,0,0,.3); }
  #tpActs .btn, #tpSel .btn, #tpHead .btn { margin: 0; }
  #tpResult { position: absolute; inset: 0; z-index: 2; background: rgba(10,12,18,.94); display: flex; flex-direction: column; align-items: center;
              justify-content: center; gap: 10px; padding: 12px; text-align: center; }
  #tpResult[hidden] { display: none; }
  #tpResult img { max-width: 92%; max-height: 70%; border: 3px solid var(--line, #1d2340); -webkit-touch-callout: default; user-select: auto; -webkit-user-select: auto; }
  @media (orientation: landscape) and (max-height: 560px) {
    #tpWrap { grid-template-columns: 1fr minmax(260px, 40vw); grid-template-rows: auto auto auto 1fr auto; }
    #tpHead { grid-column: 1 / 3; padding: 3px 10px; }
    #tpStage { grid-column: 1; grid-row: 2 / 6; }
    #tpSel, #tpTabs, #tpPane, #tpActs { grid-column: 2; }
    #tpPane { max-height: none; }
    #tpTabs { flex-wrap: wrap; }
  }`;
  function build() {
    if (built) return; built = true;
    const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    const w = document.createElement('div'); w.id = 'tpWrap'; w.hidden = true;
    w.innerHTML = `<div id="tpHead"><b id="tpTitle"></b><button class="btn small ghost" id="tpClose" type="button"></button></div>
      <div id="tpStage"><canvas id="tpCv"></canvas><div id="tpResult" hidden></div></div>
      <div id="tpSel" hidden></div><div id="tpTabs"></div><div id="tpPane"></div><div id="tpActs"></div>`;
    document.body.appendChild(w);
    $('tpClose').onclick = () => closeEditor();
    const cv = $('tpCv');
    cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onUp);
    cv.addEventListener('wheel', e => {
      e.preventDefault();
      const f = e.deltaY < 0 ? 1.1 : 1 / 1.1;
      if (sel >= 0) { const it = st.items[sel]; it.size = clampSize(it.size * f); } else st.z = Math.max(1, Math.min(4, st.z * f));
      draw(); if (tab === 'crop') paneCrop();
    }, { passive: false });
    addEventListener('resize', () => { if (open) draw(); });
  }
  const btn = (label, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small ' + (cls || ''); b.textContent = label; b.onclick = fn; return b; };
  function fillTexts() {
    $('tpTitle').textContent = L(TX.title); $('tpClose').textContent = '✕ ' + L(TX.close);
    const tabs = $('tpTabs'); tabs.innerHTML = '';
    for (const [id, k] of [['crop', 'tCrop'], ['filter', 'tFilter'], ['sticker', 'tSticker'], ['text', 'tText'], ['frame', 'tFrame']]) {
      const b = btn(L(TX[k]), 'ghost', () => { tab = id; fillTexts(); }); if (tab === id) b.classList.add('on'); tabs.appendChild(b);
    }
    const acts = $('tpActs'); acts.innerHTML = '';
    acts.append(btn(L(TX.retake), 'ghost', retake), btn(L(TX.save), 'gold', () => save(false)));
    if (canShareFiles()) acts.append(btn(L(TX.share), '', () => save(true)));
    pane(); selBar();
  }
  function pane() {
    if (tab === 'crop') return paneCrop();
    const p = $('tpPane'); p.innerHTML = '';
    const row = () => { const r = document.createElement('div'); r.className = 'row'; p.appendChild(r); return r; };
    if (tab === 'filter') {
      const r = row();
      for (const [id, k] of FILTERS) { const b = btn(L(TX[k]), 'chip ' + (st.filter === id ? 'on' : 'ghost'), () => { st.filter = id; draw(); pane(); }); r.appendChild(b); }
    } else if (tab === 'sticker') {
      const tip = document.createElement('div'); tip.className = 'tip'; tip.textContent = L(TX.stickTip); p.appendChild(tip);
      const r = row();
      for (const e of STICKERS) { const b = document.createElement('button'); b.type = 'button'; b.className = 'stk'; b.textContent = e; b.onclick = () => addItem({ k: 'e', s: e, size: 0.12 }); r.appendChild(b); }
    } else if (tab === 'text') {
      const r = row();
      const inp = document.createElement('input'); inp.type = 'text'; inp.maxLength = 40; inp.placeholder = L(TX.textPh); inp.id = 'tpTextIn';
      const go = () => { const v = (window.VALPFilter ? VALPFilter.clean(inp.value) : inp.value).trim();   /* 🙊 word filter */ if (!v) { inp.focus(); return; } addItem({ k: 't', s: v, size: 0.07, c: tcolor }); inp.value = ''; inp.blur(); };
      inp.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); go(); } });   // the town never sees these keys
      r.append(inp, btn(L(TX.add), 'gold', go));
      const r2 = row();
      TCOLORS.forEach(([fc, sc], i) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'sw chip' + (i === tcolor ? ' on' : ''); b.style.background = fc; b.style.borderColor = sc;
        b.onclick = () => { tcolor = i; if (sel >= 0 && st.items[sel].k === 't') { st.items[sel].c = i; draw(); } pane(); };
        r2.appendChild(b);
      });
      const r3 = row();
      for (const s of (TX.presets[VALPLang.get()] || TX.presets.en)) r3.appendChild(btn(s, 'ghost', () => addItem({ k: 't', s, size: 0.07, c: tcolor })));
    } else if (tab === 'frame') {
      const r = row();
      for (const [id, k] of FRAMES) r.appendChild(btn(L(TX[k]), 'chip ' + (st.frame === id ? 'on' : 'ghost'), () => { st.frame = id; draw(); pane(); }));
      const r2 = row();
      r2.appendChild(btn(L(TX.date) + (st.date ? ' ✔' : ' ✖'), 'chip ' + (st.date ? 'on' : 'ghost'), () => { st.date = !st.date; draw(); pane(); }));
    }
  }
  function paneCrop() {
    const p = $('tpPane'); p.innerHTML = '';
    const r = document.createElement('div'); r.className = 'row'; p.appendChild(r);
    for (const [id, k] of ASPECTS) r.appendChild(btn(L(TX[k]), 'chip ' + (st.aspect === id ? 'on' : 'ghost'), () => { st.aspect = id; draw(); paneCrop(); }));
    const r2 = document.createElement('div'); r2.className = 'row'; p.appendChild(r2);
    const lab = document.createElement('span'); lab.textContent = '🔍 ' + L(TX.zoom);
    const sl = document.createElement('input'); sl.type = 'range'; sl.min = 1; sl.max = 4; sl.step = 0.05; sl.value = st.z;
    sl.oninput = () => { st.z = +sl.value; draw(); };
    r2.append(lab, sl);
    const r3 = document.createElement('div'); r3.className = 'row'; p.appendChild(r3);
    r3.appendChild(btn(L(TX.names) + (st.names ? ' ✔' : ' ✖'), 'chip ' + (st.names ? 'on' : 'ghost'), () => { st.names = !st.names; draw(); paneCrop(); }));
    const tip = document.createElement('div'); tip.className = 'tip'; tip.textContent = L(TX.dragTip); p.appendChild(tip);
  }
  const clampSize = s => Math.max(0.03, Math.min(0.6, s));
  function selBar() {
    const b = $('tpSel');
    b.hidden = sel < 0 || !st.items[sel];
    if (b.hidden) return;
    b.innerHTML = '';
    const it = () => st.items[sel];
    b.append(
      btn('➖', 'ghost', () => { it().size = clampSize(it().size / 1.15); draw(); }),
      btn('➕', 'ghost', () => { it().size = clampSize(it().size * 1.15); draw(); }),
      btn('⟲', 'ghost', () => { it().rot = (it().rot || 0) - Math.PI / 12; draw(); }),
      btn('⟳', 'ghost', () => { it().rot = (it().rot || 0) + Math.PI / 12; draw(); }),
      btn('⬆', 'ghost', () => { const x = st.items.splice(sel, 1)[0]; st.items.push(x); sel = st.items.length - 1; draw(); }),
      btn('🗑 ' + L(TX.del), 'red', delSel));
  }
  function delSel() { if (sel < 0) return; st.items.splice(sel, 1); sel = -1; selBar(); draw(); }
  function addItem(it) {
    const n = st.items.length;
    st.items.push(Object.assign({ x: 0.5 + ((n * 0.07) % 0.3) - 0.15, y: 0.45 + ((n * 0.11) % 0.3) - 0.15, rot: 0 }, it));
    sel = st.items.length - 1; selBar(); draw();
  }

  // preview: the canvas is sized to the stage; view = the layout used for it (for pointer maths)
  let view = null;
  function draw() {
    if (!open || !(layers[1] || layers[0])) return;
    const stage = $('tpStage'), cv = $('tpCv'), dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sw = stage.clientWidth - 16, sh = stage.clientHeight - 16;
    const Lo = layout(fitPw(sw, sh));
    cv.style.width = Lo.W + 'px'; cv.style.height = Lo.H + 'px';
    cv.width = Math.round(Lo.W * dpr); cv.height = Math.round(Lo.H * dpr);
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    compose(g, Lo, true);
    view = Lo;
  }

  // ---------- pointer: drag photo / drag items / pinch ----------
  const ptrs = new Map();
  let drag = null;
  function local(e) { const r = $('tpCv').getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function hit(x, y) {
    const g = $('tpCv').getContext('2d');
    for (let i = st.items.length - 1; i >= 0; i--) {
      const it = st.items[i], ix = view.px + it.x * view.pw, iy = view.py + it.y * view.ph;
      const a = -(it.rot || 0), dx = x - ix, dy = y - iy;
      const lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
      const [w, h] = itemBox(g, it, view.pw);
      if (Math.abs(lx) <= w / 2 + 6 && Math.abs(ly) <= h / 2 + 6) return i;
    }
    return -1;
  }
  function onDown(e) {
    if (!view) return;
    $('tpCv').setPointerCapture(e.pointerId);
    const [x, y] = local(e);
    ptrs.set(e.pointerId, [x, y]);
    if (ptrs.size === 2) {                           // pinch: the selected item, or the photo zoom
      const [a, b] = [...ptrs.values()];
      const it = st.items[sel];
      drag = { pinch: true, d0: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, a0: Math.atan2(b[1] - a[1], b[0] - a[0]),
        size0: it ? it.size : 0, rot0: it ? it.rot || 0 : 0, z0: st.z };
      return;
    }
    const i = hit(x, y);
    if (i !== sel) { sel = i; selBar(); draw(); }
    drag = { x, y, item: i >= 0, ix: i >= 0 ? st.items[i].x : 0, iy: i >= 0 ? st.items[i].y : 0, cx: st.cx, cy: st.cy };
  }
  function onMove(e) {
    if (!ptrs.has(e.pointerId) || !drag) return;
    const [x, y] = local(e); ptrs.set(e.pointerId, [x, y]);
    if (drag.pinch) {
      if (ptrs.size < 2) return;
      const [a, b] = [...ptrs.values()];
      const k = Math.hypot(a[0] - b[0], a[1] - b[1]) / drag.d0, ang = Math.atan2(b[1] - a[1], b[0] - a[0]) - drag.a0;
      const it = st.items[sel];
      if (it) { it.size = clampSize(drag.size0 * k); it.rot = drag.rot0 + ang; } else st.z = Math.max(1, Math.min(4, drag.z0 * k));
      draw(); return;
    }
    const dx = x - drag.x, dy = y - drag.y;
    if (drag.item) {
      const it = st.items[sel]; if (!it) return;
      it.x = Math.max(0, Math.min(1, drag.ix + dx / view.pw)); it.y = Math.max(0, Math.min(1, drag.iy + dy / view.ph));
    } else {
      const c = view.c;                               // move the photo under the frame (only when zoomed or cropped)
      st.cx = drag.cx - dx * (c.cw / view.pw) / c.bw; st.cy = drag.cy - dy * (c.ch / view.ph) / c.bh;
    }
    draw();
  }
  function onUp(e) {
    ptrs.delete(e.pointerId);
    if (ptrs.size === 0) { drag = null; if (tab === 'crop') paneCrop(); }
    else if (drag && drag.pinch) drag = null;
  }

  // ---------- saving ----------
  const fileName = () => { const d = shotAt, p = n => String(n).padStart(2, '0'); return `valp_town_${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}.png`; };
  const canShareFiles = () => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File([new Blob(['x'], { type: 'image/png' })], 'a.png', { type: 'image/png' })] })); } catch (e) { return false; } };
  function exportCanvas() {
    const c0 = crop(), m = FM[st.frame];
    // long side of the saved picture ~1440 px (pixel art is made bigger with sharp pixels)
    const ratioH = c0.ch / c0.cw + m[1] + m[2], ratioW = 1 + 2 * m[0];
    const pw = 1440 / Math.max(ratioW, ratioH);
    const Lo = layout(pw);
    const c = document.createElement('canvas'); c.width = Math.round(Lo.W); c.height = Math.round(Lo.H);
    compose(c.getContext('2d'), Lo, false);
    return c;
  }
  let lastUrl = null;
  function save(share) {
    flash(); shutterSound();
    let c;
    try { c = exportCanvas(); } catch (e) { console.warn(e); return; }
    const done = blob => {
      if (!blob) return;
      const name = fileName();
      if (share && canShareFiles()) {
        navigator.share({ files: [new File([blob], name, { type: 'image/png' })], title: 'VALP Town' }).catch(() => { /* cancelled */ });
        return;
      }
      if (lastUrl) URL.revokeObjectURL(lastUrl);
      lastUrl = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = lastUrl; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      showResult(lastUrl);
    };
    try { c.toBlob(done, 'image/png'); } catch (e) { console.warn(e); }   // a tainted canvas (file:// test) can't be saved
  }
  function showResult(url) {                          // phones: the picture big, long-press to keep it
    const r = $('tpResult'); r.innerHTML = '';
    const msg = document.createElement('div'); msg.textContent = isTouch() ? L(TX.holdSave) : L(TX.saved);
    const img = document.createElement('img'); img.src = url; img.alt = 'VALP Town photo';
    r.append(msg, img, btn(L(TX.back), 'gold', () => { r.hidden = true; }));
    r.hidden = false;
  }

  // ---------- open / close ----------
  function openEditor() {
    build();
    open = true; sel = -1;
    $('tpResult').hidden = true;
    $('tpWrap').hidden = false;
    fillTexts();
    requestAnimationFrame(draw);
  }
  function closeEditor(keep) {
    open = false;
    if (built) $('tpWrap').hidden = true;
    if (!keep) { st.items = []; st.z = 1; st.cx = st.cy = 0.5; sel = -1; layers = [null, null]; for (const k in filtered) delete filtered[k]; }
  }

  // keys: [P] takes a picture; while the editor is open the town gets no keys (Esc closes, Delete removes a sticker)
  function onKey(e) {
    if (open) {
      const typing = e.target && (e.target.id === 'tpTextIn' || e.target.tagName === 'TEXTAREA');
      if (typing) return;                            // the text box gets its keys (it stops them from reaching the town)
      e.stopPropagation();
      if (e.key === 'Escape') { if (!$('tpResult').hidden) $('tpResult').hidden = true; else closeEditor(); }
      else if ((e.key === 'Delete' || e.key === 'Backspace') && sel >= 0) { e.preventDefault(); delSel(); }
      return;
    }
    if ((e.key === 'p' || e.key === 'P') && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !counting) {
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;   // typing in chat
      const pn = $('panel');
      if (pn && !pn.hidden) return;                  // a town window is open
      if (window.HomeRoom && HomeRoom.isOpen && HomeRoom.isOpen()) return;
      e.stopPropagation(); shoot();
    }
  }

  function init() {
    const hud = $('hud'); if (!hud) return false;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'photoBtn'; b.className = 'btn more'; b.title = 'Photo (P)';
    const label = () => { b.textContent = b.closest('#hudMenu') ? L(TX.btnMenu) : L(TX.btn); };
    b.onclick = () => { const m = $('hudMenu'); if (m) m.hidden = true; shoot(); };
    const bag = $('bagBtn');
    hud.insertBefore(b, bag ? bag.nextSibling : $('menuBtn'));   // first in the ☰ menu on phones
    const ms = document.createElement('style');                  // a long ☰ menu scrolls on a short (landscape) phone
    ms.textContent = '#hudMenu { max-height: calc(100dvh - 64px); overflow-y: auto; }'; document.head.appendChild(ms);
    label(); setTimeout(label, 0); setTimeout(label, 1500);   // town.js moves .more buttons into the ☰ menu on phones
    VALPLang.onChange(() => { label(); if (open) fillTexts(); });
    addEventListener('keydown', onKey, true);
    return true;
  }

  return { init, grab, shoot, isOpen: () => open };
})();
