// VALP Town - 📸 Photo Booth (2026-12-20)
//   Pick residents (your own character first), a place, emoji stickers and a caption, then save one PNG.
//   - Characters are the residents' 32px walk sheets (images/character/<id>_walk.png, 96x128, rows down/left/right/up),
//     drawn at whole-number sizes so the pixels stay sharp.
//   - Places: pieces of the town map (images/town/town_map.png, 32px tiles, shown at 2x), the login picnic picture,
//     and a few backdrops drawn in code (sunset, snowy Christmas night, studio, party).
//   - Nothing goes to the server. The last photo you were making is kept on this device ('valp_photo_draft').
//   - Works without Supabase too (then only the built-in resident list is shown, no "me" card).
(() => {
  const T = (k, v) => VALPLang.t(k, v);
  VALPLang.add({
    en: {
      'ph.back': '⬅ Town', 'ph.title': 'Photo Booth', 'ph.clear': '🧹 Clear', 'ph.save': '💾 Save photo',
      'ph.tChars': '🧍 Friends', 'ph.tBgs': '🖼 Place', 'ph.tStk': '😀 Stickers', 'ph.tTxt': '✏️ Words',
      'ph.charHelp': 'Tap a resident to add them (up to 6). Drag them on the photo. Tap one to pick it, then use the buttons under the photo.',
      'ph.stkHelp': 'Tap a sticker to put it on the photo, then drag it where you like.',
      'ph.capTitle': 'Caption', 'ph.capPh': 'Write something...', 'ph.frameTitle': 'Frame', 'ph.optTitle': 'Options',
      'ph.names': '🏷 Name tags', 'ph.stamp': '📅 Date stamp', 'ph.me': 'Me',
      'ph.hint': 'Tap a character or sticker on the photo to move it, resize it or turn it.',
      'ph.full': 'The photo is full (6 friends).', 'ph.stkFull': 'Too many stickers (max 30).',
      'ph.smaller': '➖', 'ph.bigger': '➕', 'ph.turn': '🔄 Turn', 'ph.front': '⬆ Front', 'ph.del': '🗑', 'ph.rotL': '↺', 'ph.rotR': '↻',
      'ph.savedTitle': 'Your photo is ready!', 'ph.download': '⬇ Download', 'ph.share': '📤 Share', 'ph.close': 'Close',
      'ph.savedHelp': 'If the download does not start (KakaoTalk or Discord browser), press and hold the picture and choose "Save image".',
      'ph.clearAsk': 'Clear the photo and start again?',
      'ph.fNone': 'None', 'ph.fPolaroid': 'Polaroid', 'ph.fFilm': 'Film', 'ph.fCute': 'Cute', 'ph.fGold': 'Gold',
      'ph.stFace': 'Faces', 'ph.stLove': 'Love', 'ph.stParty': 'Party', 'ph.stWinter': 'Winter', 'ph.stFun': 'Fun',
      'bg.tower': 'VALP Tower', 'bg.beach': 'Beach', 'bg.stadium': 'Stadium', 'bg.forest': 'Blossom forest', 'bg.fountain': 'Fountain',
      'bg.homes': 'Houses', 'bg.picnic': 'Picnic', 'bg.sunset': 'Sunset', 'bg.xmas': 'Christmas night', 'bg.studio': 'Studio',
      'bg.party': 'Party', 'bg.night': 'Starry night',
      'ph.copyImg': '📋 Copy picture', 'ph.copiedImg': 'Copied! Paste it into a chat (Ctrl+V).', 'ph.copyImgFail': 'Could not copy here. Use Download instead.',
      'ph.cleared': 'Cleared.', 'ph.undo': '↩ Undo', 'ph.emptyHint': '👇 Tap a friend below to add them!',
      'ph.joined': '{name} joined the photo!'
    },
    ko: {
      'ph.back': '⬅ 마을', 'ph.title': '포토부스', 'ph.clear': '🧹 지우기', 'ph.save': '💾 사진 저장',
      'ph.tChars': '🧍 친구', 'ph.tBgs': '🖼 장소', 'ph.tStk': '😀 스티커', 'ph.tTxt': '✏️ 글씨',
      'ph.charHelp': '주민을 탭하면 사진에 들어가요 (최대 6명). 사진 위에서 끌어서 옮기세요. 하나를 탭해서 고르면 사진 아래 버튼으로 크기와 방향을 바꿀 수 있어요.',
      'ph.stkHelp': '스티커를 탭하면 사진에 붙어요. 원하는 곳으로 끌어서 옮기세요.',
      'ph.capTitle': '한마디', 'ph.capPh': '글씨를 써 보세요...', 'ph.frameTitle': '액자', 'ph.optTitle': '옵션',
      'ph.names': '🏷 이름표', 'ph.stamp': '📅 날짜 도장', 'ph.me': '나',
      'ph.hint': '사진 속 캐릭터나 스티커를 탭하면 옮기고, 크기를 바꾸고, 돌릴 수 있어요.',
      'ph.full': '사진이 꽉 찼어요 (6명).', 'ph.stkFull': '스티커가 너무 많아요 (최대 30개).',
      'ph.smaller': '➖', 'ph.bigger': '➕', 'ph.turn': '🔄 돌기', 'ph.front': '⬆ 앞으로', 'ph.del': '🗑', 'ph.rotL': '↺', 'ph.rotR': '↻',
      'ph.savedTitle': '사진이 완성됐어요!', 'ph.download': '⬇ 내려받기', 'ph.share': '📤 공유', 'ph.close': '닫기',
      'ph.savedHelp': '내려받기가 안 되면 (카카오톡·디스코드 안의 브라우저) 사진을 꾹 눌러서 "이미지 저장"을 고르세요.',
      'ph.clearAsk': '사진을 지우고 처음부터 할까요?',
      'ph.fNone': '없음', 'ph.fPolaroid': '폴라로이드', 'ph.fFilm': '필름', 'ph.fCute': '귀엽게', 'ph.fGold': '금색',
      'ph.stFace': '얼굴', 'ph.stLove': '사랑', 'ph.stParty': '파티', 'ph.stWinter': '겨울', 'ph.stFun': '재미',
      'bg.tower': '발프 타워', 'bg.beach': '바닷가', 'bg.stadium': '경기장', 'bg.forest': '벚꽃 숲', 'bg.fountain': '분수',
      'bg.homes': '주민 마을', 'bg.picnic': '소풍', 'bg.sunset': '노을', 'bg.xmas': '크리스마스 밤', 'bg.studio': '사진관',
      'bg.party': '파티', 'bg.night': '별밤',
      'ph.copyImg': '📋 그림 복사', 'ph.copiedImg': '복사했어요! 채팅창에 붙여넣기(Ctrl+V) 하세요.', 'ph.copyImgFail': '여기서는 복사가 안 돼요. 내려받기를 써 주세요.',
      'ph.cleared': '다 지웠어요.', 'ph.undo': '↩ 되돌리기', 'ph.emptyHint': '👇 아래에서 친구를 눌러 사진에 넣어요!',
      'ph.joined': '{name}님이 사진에 들어왔어요!'
    },
    // Tiếng Việt (no vi text = English)
    vi: {
      'ph.back': '⬅ Thị trấn', 'ph.title': 'Quầy chụp ảnh', 'ph.clear': '🧹 Xóa', 'ph.save': '💾 Lưu ảnh', 'ph.tChars': '🧍 Bạn bè',
      'ph.tBgs': '🖼 Địa điểm', 'ph.tStk': '😀 Nhãn dán', 'ph.tTxt': '✏️ Chữ', 'ph.charHelp': 'Chạm vào một cư dân để thêm vào ảnh (tối đa 6). Kéo họ trên ảnh. Chạm để chọn một người, rồi dùng các nút dưới ảnh.',
      'ph.stkHelp': 'Chạm vào nhãn dán để dán lên ảnh, rồi kéo tới chỗ bạn thích.', 'ph.capTitle': 'Chú thích', 'ph.capPh': 'Viết gì đó...',
      'ph.frameTitle': 'Khung', 'ph.optTitle': 'Tùy chọn', 'ph.names': '🏷 Thẻ tên', 'ph.stamp': '📅 Dấu ngày', 'ph.me': 'Tôi',
      'ph.hint': 'Chạm vào nhân vật hoặc nhãn dán trên ảnh để di chuyển, đổi cỡ hoặc xoay.', 'ph.full': 'Ảnh đã đủ người (6 bạn).',
      'ph.stkFull': 'Quá nhiều nhãn dán (tối đa 30).', 'ph.smaller': '➖', 'ph.bigger': '➕', 'ph.turn': '🔄 Quay mặt', 'ph.front': '⬆ Lên trước',
      'ph.del': '🗑', 'ph.rotL': '↺', 'ph.rotR': '↻', 'ph.savedTitle': 'Ảnh của bạn đã xong!', 'ph.download': '⬇ Tải về',
      'ph.share': '📤 Chia sẻ', 'ph.close': 'Đóng', 'ph.savedHelp': 'Nếu không tải về được (trình duyệt trong KakaoTalk hoặc Discord), hãy nhấn giữ vào ảnh và chọn "Lưu hình ảnh".',
      'ph.clearAsk': 'Xóa ảnh và làm lại từ đầu?', 'ph.fNone': 'Không', 'ph.fPolaroid': 'Polaroid', 'ph.fFilm': 'Phim',
      'ph.fCute': 'Dễ thương', 'ph.fGold': 'Vàng', 'ph.stFace': 'Khuôn mặt', 'ph.stLove': 'Tình yêu', 'ph.stParty': 'Tiệc',
      'ph.stWinter': 'Mùa đông', 'ph.stFun': 'Vui nhộn', 'bg.tower': 'Tháp VALP', 'bg.beach': 'Bãi biển', 'bg.stadium': 'Sân vận động',
      'bg.forest': 'Rừng hoa', 'bg.fountain': 'Đài phun nước', 'bg.homes': 'Những ngôi nhà', 'bg.picnic': 'Dã ngoại', 'bg.sunset': 'Hoàng hôn',
      'bg.xmas': 'Đêm Giáng sinh', 'bg.studio': 'Studio', 'bg.party': 'Bữa tiệc', 'bg.night': 'Đêm đầy sao', 'ph.copyImg': '📋 Sao chép ảnh',
      'ph.copiedImg': 'Đã sao chép! Dán vào khung chat (Ctrl+V).', 'ph.copyImgFail': 'Không sao chép được ở đây. Hãy dùng Tải về.',
      'ph.cleared': 'Đã xóa.', 'ph.undo': '↩ Hoàn tác', 'ph.emptyHint': '👇 Chạm vào một bạn ở dưới để thêm vào ảnh!',
      'ph.joined': '{name} đã vào ảnh!'
    }
  });

  const W = 720, MAX_CHARS = 6, MAX_STK = 30, DRAFT_KEY = 'valp_photo_draft';
  const $ = id => document.getElementById(id);
  const cv = $('shot'), ctx = cv.getContext('2d');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif';
  const TEXT_FONT = '"Galmuri11","Trebuchet MS",system-ui,sans-serif';

  // ---------- residents ----------
  const CAST = ['fruckee', 'blue_rabbit', 'hohoia', 'gaebulbul', 'dont_sleeping', 'tamgu', 'jummy1', 'jummy2', 'caster', 'dunkin',
    'adxad', 'barbie_loli', 'hdung', 'little_ghost', 'nezuko523', 'noctis', 'nuugets', 'sobamisomaru', 'guest_boy', 'guest_girl',
    'imposter_fruckee_purple', 'imposter_fruckee_trenchcoat', 'imposter_fruckee_finger'];
  const pretty = id => id.replace(/^imposter_fruckee_/, 'imposter ').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const names = {};          // character id -> resident name (from the server)
  let meChar = null, meName = null;

  const imgs = {};
  function loadImg(src) {
    if (imgs[src]) return imgs[src];
    imgs[src] = new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
    return imgs[src];
  }
  const sheets = {};         // id -> Image (loaded walk sheets)
  const sheetSrc = id => `images/character/${id}_walk.png`;
  async function getSheet(id) {
    if (!(id in sheets)) sheets[id] = await loadImg(sheetSrc(id));
    return sheets[id];
  }

  // ---------- seeded random (so a drawn backdrop looks the same every time) ----------
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  // ---------- backgrounds ----------
  // map: a 360x360 piece of the town map at (x, y), drawn at 2x
  const BGS = [
    { id: 'tower', map: [1280, 860] },
    { id: 'beach', map: [2720, 1970] },
    { id: 'forest', map: [420, 70] },
    { id: 'fountain', map: [100, 490] },
    { id: 'stadium', map: [460, 2280] },
    { id: 'homes', map: [1830, 600] },
    { id: 'picnic', img: 'images/ui/login_bg.webp' },
    { id: 'xmas', draw: drawXmas },
    { id: 'sunset', draw: drawSunset },
    { id: 'night', draw: drawNight },
    { id: 'studio', draw: drawStudio },
    { id: 'party', draw: drawParty }
  ];
  const bgById = id => BGS.find(b => b.id === id) || BGS[0];
  let mapImg = null, treeImg = null, picnicImg = null;

  function grad(c, h, stops) { const g = c.createLinearGradient(0, 0, 0, h); stops.forEach(([p, col]) => g.addColorStop(p, col)); return g; }
  function pixRect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }

  function drawSunset(c, S) {
    c.fillStyle = grad(c, S, [[0, '#2b2259'], [0.35, '#8a3f7a'], [0.6, '#f07a4a'], [0.72, '#ffc46b']]); c.fillRect(0, 0, S, S);
    const u = S / 720;
    c.fillStyle = '#ffe6a0'; c.beginPath(); c.arc(S * 0.5, S * 0.66, 90 * u, Math.PI, 0); c.fill();
    c.fillStyle = '#3a6d9a'; c.fillRect(0, S * 0.66, S, S * 0.34);
    const r = rng(7);
    for (let i = 0; i < 40; i++) pixRect(c, S * 0.5 - (40 + r() * 140) * u * (r() < .5 ? -1 : 1), S * (0.68 + r() * 0.12), (10 + r() * 40) * u, 4 * u, 'rgba(255,214,140,.7)');
    c.fillStyle = '#e8c98a'; c.fillRect(0, S * 0.82, S, S * 0.18);
    c.fillStyle = '#d9b673'; for (let i = 0; i < 60; i++) pixRect(c, r() * S, S * (0.83 + r() * 0.16), 6 * u, 4 * u, '#d4ae6a');
  }
  function drawNight(c, S) {
    c.fillStyle = grad(c, S, [[0, '#0b1030'], [0.7, '#24306b'], [1, '#3b4a8a']]); c.fillRect(0, 0, S, S);
    const u = S / 720, r = rng(11);
    for (let i = 0; i < 120; i++) { const s = (r() < .15 ? 6 : 3) * u; pixRect(c, r() * S, r() * S * 0.72, s, s, r() < .2 ? '#ffe9a0' : '#ffffff'); }
    c.fillStyle = '#fff6c8'; c.beginPath(); c.arc(S * 0.8, S * 0.18, 52 * u, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#0b1030'; c.beginPath(); c.arc(S * 0.77, S * 0.16, 48 * u, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#1d4a2e'; c.fillRect(0, S * 0.8, S, S * 0.2);
    c.fillStyle = '#163b25'; for (let x = 0; x < S; x += 24 * u) c.fillRect(x, S * 0.8 - (r() * 14 + 4) * u, 24 * u, 30 * u);
  }
  function drawXmas(c, S) {
    c.fillStyle = grad(c, S, [[0, '#101a3d'], [0.75, '#2c3f7a']]); c.fillRect(0, 0, S, S);
    const u = S / 720, r = rng(25);
    for (let i = 0; i < 60; i++) pixRect(c, r() * S, r() * S * 0.6, 3 * u, 3 * u, '#ffffff');
    c.fillStyle = '#eef4ff'; c.fillRect(0, S * 0.74, S, S * 0.26);
    c.fillStyle = '#d4e0f5'; for (let i = 0; i < 40; i++) pixRect(c, r() * S, S * (0.76 + r() * 0.22), 18 * u, 5 * u, '#d8e3f6');
    if (treeImg) {
      c.imageSmoothingEnabled = false;
      const k = Math.max(1, Math.round(3 * u * 2) / 2);   // 96x128 tree at 3x (smaller in thumbnails)
      c.drawImage(treeImg, S * 0.82 - 48 * k, S * 0.8 - 124 * k, 96 * k, 128 * k);
      c.drawImage(treeImg, S * 0.12 - 24 * k, S * 0.78 - 62 * k, 48 * k, 64 * k);
    }
    // string of lights
    const cols = ['#ff5a5a', '#ffd166', '#6be38b', '#6ab8ff'];
    for (let i = 0; i < 18; i++) { const x = (i + 0.5) * S / 18, y = S * 0.06 + Math.sin(i * 0.9) * 10 * u + 14 * u; pixRect(c, x - 5 * u, y, 10 * u, 12 * u, cols[i % 4]); }
    c.strokeStyle = '#223'; c.lineWidth = 2 * u; c.beginPath();
    for (let i = 0; i < 18; i++) { const x = (i + 0.5) * S / 18, y = S * 0.06 + Math.sin(i * 0.9) * 10 * u + 14 * u; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    for (let i = 0; i < 90; i++) { const s = (r() < .3 ? 6 : 4) * u; pixRect(c, r() * S, r() * S * 0.95, s, s, 'rgba(255,255,255,.85)'); }
  }
  function drawStudio(c, S) {
    const g = c.createRadialGradient(S / 2, S * 0.42, S * 0.05, S / 2, S * 0.45, S * 0.75);
    g.addColorStop(0, '#fff3f8'); g.addColorStop(0.55, '#f7c6dd'); g.addColorStop(1, '#b88bd6');
    c.fillStyle = g; c.fillRect(0, 0, S, S);
    const u = S / 720;
    c.fillStyle = 'rgba(255,255,255,.18)';
    for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(S / 2, -20 * u); c.lineTo(i * S / 7 - 40 * u, S); c.lineTo(i * S / 7 + 20 * u, S); c.fill(); }
    c.fillStyle = '#e7a9c8'; c.fillRect(0, S * 0.82, S, S * 0.18);
    c.fillStyle = '#d993b6'; for (let x = 0; x < S; x += 48 * u) c.fillRect(x, S * 0.82, 24 * u, S * 0.18);
  }
  function drawParty(c, S) {
    c.fillStyle = grad(c, S, [[0, '#ffd166'], [1, '#ff8fab']]); c.fillRect(0, 0, S, S);
    const u = S / 720, r = rng(42), cols = ['#ff5a5a', '#6ab8ff', '#6be38b', '#b98bff', '#ffffff', '#ff9f1c'];
    for (let i = 0; i < 160; i++) { c.save(); c.translate(r() * S, r() * S); c.rotate(r() * 3); pixRect(c, -6 * u, -3 * u, 12 * u, 6 * u, cols[i % cols.length]); c.restore(); }
    // bunting
    for (let i = 0; i < 12; i++) {
      const x = i * S / 12, y = 18 * u + Math.sin(i * 0.7) * 6 * u;
      c.fillStyle = cols[i % cols.length]; c.beginPath(); c.moveTo(x + 4 * u, y); c.lineTo(x + S / 12 - 4 * u, y); c.lineTo(x + S / 24, y + 46 * u); c.fill();
    }
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, S * 0.84, S, S * 0.16);
  }

  function drawBg(c, S, bg) {
    c.imageSmoothingEnabled = false;
    if (bg.map) {
      if (mapImg) c.drawImage(mapImg, bg.map[0], bg.map[1], 360, 360, 0, 0, S, S);
      else { c.fillStyle = '#3c8a4e'; c.fillRect(0, 0, S, S); }
    } else if (bg.img) {
      if (picnicImg) {   // cover crop
        const iw = picnicImg.width, ih = picnicImg.height, side = Math.min(iw, ih);
        c.imageSmoothingEnabled = true;
        c.drawImage(picnicImg, (iw - side) / 2, (ih - side) / 2, side, side, 0, 0, S, S);
        c.imageSmoothingEnabled = false;
      } else { c.fillStyle = '#8fd0ff'; c.fillRect(0, 0, S, S); }
    } else bg.draw(c, S);
  }

  // ---------- stickers ----------
  const STICKERS = [
    ['ph.stFace', '😀 😂 🥰 😎 🤩 😜 🥳 😴 😭 😡 🤔 😇'],
    ['ph.stLove', '❤️ 💚 💙 💛 💜 💕 💖 💯 ✨ ⭐ 🌟 💫'],
    ['ph.stParty', '🎉 🎊 🎈 🎂 🎁 🏆 🥇 👑 🍕 🍗 🍺 🥤'],
    ['ph.stWinter', '🎄 🎅 ⛄ ❄️ 🦌 🔔 🧣 🍪 ☃️ 🌨️ 🕯️ 🎶'],
    ['ph.stFun', '🐸 🐰 🐥 🐻 🌹 🔥 💥 💤 👍 ✌️ 🫶 📸']
  ];

  // ---------- state ----------
  const FRAMES = [['none', 'ph.fNone'], ['polaroid', 'ph.fPolaroid'], ['film', 'ph.fFilm'], ['cute', 'ph.fCute'], ['gold', 'ph.fGold']];
  const CAPS = { en: ['VALP Forever 💚', 'Merry Christmas! 🎄', 'Happy New Year 2027 🎉', 'Best friends 💕', 'Greetings from VALP Town 📸'],
                 ko: ['발프 영원히 💚', '메리 크리스마스! 🎄', '새해 복 많이 받으세요 2027 🎉', '우리는 베프 💕', '발프타운에서 찰칵 📸'] };
  let st = { bg: 'tower', frame: 'polaroid', cap: '', names: true, stamp: true, items: [] };
  let sel = -1;

  function saveDraft() { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(st)); } catch (e) { /* private mode */ } }
  function loadDraft() {
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT_KEY));
      if (!d || !Array.isArray(d.items)) return false;
      st = { bg: bgById(d.bg).id, frame: FRAMES.some(f => f[0] === d.frame) ? d.frame : 'polaroid', cap: String(d.cap || '').slice(0, 40),
             names: d.names !== false, stamp: d.stamp !== false,
             items: d.items.filter(it => it && (it.type === 'char' ? CAST.includes(it.id) || /^[a-z0-9_]+$/.test(it.id) : it.type === 'emo' && typeof it.e === 'string'))
               .slice(0, MAX_CHARS + MAX_STK) };
      return true;
    } catch (e) { return false; }
  }

  // ---------- drawing ----------
  // scene area inside the frame (characters and stickers live in whole-canvas coordinates)
  function frameRect() {
    if (st.frame === 'polaroid') return { x: 30, y: 30, w: 660, h: 560 };
    if (st.frame === 'film') return { x: 0, y: 64, w: 720, h: 560 };
    if (st.frame === 'cute' || st.frame === 'gold') return { x: 28, y: 28, w: 664, h: 664 };
    return { x: 0, y: 0, w: 720, h: 720 };
  }

  function charBox(it) { const s = it.s; return { x: it.x - 16 * s, y: it.y - 32 * s, w: 32 * s, h: 32 * s }; }

  function drawChar(c, it) {
    const im = sheets[it.id]; const s = it.s;
    // soft shadow under the feet
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(it.x, it.y - s, 11 * s, 3 * s, 0, 0, Math.PI * 2); c.fill();
    if (im) c.drawImage(im, 0, (it.dir || 0) * 32, 32, 32, Math.round(it.x - 16 * s), Math.round(it.y - 32 * s), 32 * s, 32 * s);
    else { c.fillStyle = '#888'; c.fillRect(it.x - 12 * s, it.y - 28 * s, 24 * s, 28 * s); }
  }
  function drawNameTag(c, it) {
    const name = it.name; if (!name) return;
    c.font = `16px ${TEXT_FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const w = Math.min(220, c.measureText(name).width + 14), x = it.x, y = it.y - 32 * it.s - 6;
    c.fillStyle = 'rgba(16,19,27,.78)'; c.fillRect(Math.round(x - w / 2), y - 22, Math.round(w), 22);
    c.fillStyle = '#fff'; c.fillText(name, x, y - 10, 206);
  }
  function drawEmo(c, it) {
    c.save(); c.translate(it.x, it.y); c.rotate((it.rot || 0) * Math.PI / 180);
    c.font = `${it.size}px ${EMOJI_FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.globalAlpha = 1; c.fillStyle = '#000';   // opaque: a see-through fill colour would make the emoji faded
    c.fillText(it.e, 0, 0); c.restore();
  }
  function emoBox(it) { const r = it.size * 0.58; return { x: it.x - r, y: it.y - r, w: r * 2, h: r * 2 }; }

  function wrapCap(c, text, maxW) { // shrink the font until it fits on one line
    let size = 34;
    for (; size > 16; size -= 2) { c.font = `${size}px ${TEXT_FONT}`; if (c.measureText(text).width <= maxW) break; }
    return size;
  }

  function dateText() { const d = new Date(); return `'${String(d.getFullYear()).slice(2)} ${String(d.getMonth() + 1).padStart(2, '0')} ${String(d.getDate()).padStart(2, '0')}`; }

  function render(forSave) {
    const c = ctx;
    c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = false;
    const fr = frameRect();
    // 1) scene
    c.save(); c.beginPath(); c.rect(fr.x, fr.y, fr.w, fr.h); c.clip();
    // keep the backdrop square: draw it at the larger side and centre it
    const side = Math.max(fr.w, fr.h);
    c.translate(fr.x + (fr.w - side) / 2, fr.y + (fr.h - side) / 2);
    drawBg(c, side, bgById(st.bg));
    c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = false;
    st.items.forEach(it => { if (it.type === 'char') drawChar(c, it); });
    // characters are drawn first (back to front by list order), stickers on top, name tags on top of all
    // (list order still decides who stands in front among characters / among stickers)
    st.items.forEach(it => { if (it.type === 'emo') drawEmo(c, it); });
    if (st.names) st.items.forEach(it => { if (it.type === 'char') drawNameTag(c, it); });
    c.restore();

    // 2) frame
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    const holeOut = () => { c.beginPath(); c.rect(0, 0, W, W); c.rect(fr.x, fr.y, fr.w, fr.h); };
    if (st.frame === 'polaroid') {
      holeOut(); c.fillStyle = '#fbfaf5'; c.fill('evenodd');
      c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 2; c.strokeRect(fr.x, fr.y, fr.w, fr.h);
    } else if (st.frame === 'film') {
      holeOut(); c.fillStyle = '#16161a'; c.fill('evenodd');
      c.fillStyle = '#f2efe6';
      for (let x = 14; x < W; x += 46) { c.fillRect(x, 18, 26, 28); c.fillRect(x, W - 46, 26, 28); }
    } else if (st.frame === 'cute') {
      holeOut(); c.fillStyle = '#ffc6dc'; c.fill('evenodd');
      c.font = `22px ${EMOJI_FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
      const deco = ['💗', '⭐', '🐸', '💗', '✨'];
      let k = 0;
      for (let x = 14; x < W; x += 44) { c.fillText(deco[k++ % 5], x, 14); c.fillText(deco[k++ % 5], x, W - 14); }
      for (let y = 58; y < W - 40; y += 44) { c.fillText(deco[k++ % 5], 14, y); c.fillText(deco[k++ % 5], W - 14, y); }
    } else if (st.frame === 'gold') {
      holeOut(); c.fillStyle = '#c9932e'; c.fill('evenodd');
      c.strokeStyle = '#ffe08a'; c.lineWidth = 6; c.strokeRect(9, 9, W - 18, W - 18);
      c.strokeStyle = '#7a5416'; c.lineWidth = 4; c.strokeRect(fr.x - 2, fr.y - 2, fr.w + 4, fr.h + 4);
      c.fillStyle = '#ffe08a'; [[14, 14], [W - 14, 14], [14, W - 14], [W - 14, W - 14]].forEach(([x, y]) => c.fillRect(x - 7, y - 7, 14, 14));
    }

    // 3) caption + stamp
    const cap = (window.VALPFilter ? VALPFilter.clean(st.cap) : st.cap).trim();   // 🙊 word filter
    if (cap) {
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (st.frame === 'polaroid') {
        const size = wrapCap(c, cap, 640); c.font = `${size}px ${TEXT_FONT}`; c.fillStyle = '#2a2d3a'; c.fillText(cap, W / 2, 655);
      } else if (st.frame === 'film') {
        const size = wrapCap(c, cap, 640); c.font = `${Math.min(size, 26)}px ${TEXT_FONT}`;
        c.fillStyle = 'rgba(16,16,20,.7)'; c.fillRect(0, fr.y + fr.h - 52, W, 52);
        c.fillStyle = '#fff'; c.fillText(cap, W / 2, fr.y + fr.h - 26);
      } else {
        const size = wrapCap(c, cap, fr.w - 60); c.font = `${size}px ${TEXT_FONT}`;
        const bh = size + 24, by = fr.y + fr.h - bh - 10;
        c.fillStyle = 'rgba(16,19,27,.72)'; c.fillRect(fr.x + 16, by, fr.w - 32, bh);
        c.fillStyle = '#fff'; c.fillText(cap, W / 2, by + bh / 2 + 1);
      }
    }
    if (st.stamp) {
      c.font = `bold 22px "Courier New",monospace`; c.textAlign = 'right'; c.textBaseline = 'alphabetic';
      const x = fr.x + fr.w - 16, y = (cap && st.frame !== 'polaroid') ? fr.y + 34 : fr.y + fr.h - 16;
      c.fillStyle = 'rgba(0,0,0,.35)'; c.fillText(dateText(), x + 2, y + 2);
      c.fillStyle = '#ff9a2e'; c.fillText(dateText(), x, y);
      c.font = `13px ${TEXT_FONT}`; c.textAlign = 'left';
      const lx = fr.x + 14, ly = (cap && st.frame !== 'polaroid') ? fr.y + 30 : fr.y + fr.h - 16;
      if (st.frame !== 'polaroid') { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillText('📸 VALP TOWN', lx + 1, ly + 1); c.fillStyle = '#fff'; c.fillText('📸 VALP TOWN', lx, ly); }
    }
    if (st.frame === 'polaroid') {   // brand on the white band
      c.font = `13px ${TEXT_FONT}`; c.textAlign = 'right'; c.textBaseline = 'alphabetic'; c.fillStyle = '#9a9aa6';
      c.fillText('VALP TOWN 📸', W - 30, W - 14);
    }
    c.restore();

    // 4) empty photo: a friendly hint (not in the saved picture)
    if (!forSave && !st.items.length) {
      const msg = T('ph.emptyHint');
      c.font = `26px ${TEXT_FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
      const w = Math.min(W - 40, c.measureText(msg).width + 40);
      c.fillStyle = 'rgba(16,19,27,.8)'; c.fillRect((W - w) / 2, W / 2 - 34, w, 68);
      c.fillStyle = '#ffd166'; c.fillText(msg, W / 2, W / 2, W - 60);
    }

    // 5) selection box (not in the saved picture)
    if (!forSave && st.items[sel]) {
      const it = st.items[sel], b = it.type === 'char' ? charBox(it) : emoBox(it);
      c.save(); c.setLineDash([8, 6]); c.lineWidth = 3; c.strokeStyle = '#ffd166';
      c.strokeRect(b.x - 4, b.y - 4, b.w + 8, b.h + 8); c.restore();
    }
  }

  // ---------- picking and dragging ----------
  function toCanvas(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * W / r.height }; }
  function hit(p) {
    // stickers are on top, so check them first (last added first)
    for (let i = st.items.length - 1; i >= 0; i--) {
      const it = st.items[i]; if (it.type !== 'emo') continue;
      const b = emoBox(it); if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) return i;
    }
    for (let i = st.items.length - 1; i >= 0; i--) {
      const it = st.items[i]; if (it.type !== 'char') continue;
      const b = charBox(it); if (p.x >= b.x + 4 * it.s && p.x <= b.x + b.w - 4 * it.s && p.y >= b.y + 2 * it.s && p.y <= b.y + b.h) return i;
    }
    return -1;
  }
  let drag = null;
  cv.addEventListener('pointerdown', e => {
    const p = toCanvas(e), i = hit(p);
    sel = i;
    if (i >= 0) { drag = { id: e.pointerId, dx: st.items[i].x - p.x, dy: st.items[i].y - p.y }; cv.setPointerCapture(e.pointerId); cv.classList.add('dragging'); }
    render(); renderSelBar();
  });
  cv.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId || !st.items[sel]) return;
    const p = toCanvas(e), it = st.items[sel];
    it.x = Math.max(0, Math.min(W, Math.round(p.x + drag.dx)));
    it.y = Math.max(20, Math.min(W + 40, Math.round(p.y + drag.dy)));
    render();
  });
  const endDrag = e => { if (drag && drag.id === e.pointerId) { drag = null; cv.classList.remove('dragging'); saveDraft(); } };
  cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag);

  // keyboard: arrows nudge, Delete removes
  document.addEventListener('keydown', e => {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const it = st.items[sel]; if (!it) return;
    const d = e.shiftKey ? 20 : 4;
    if (e.key === 'ArrowLeft') it.x -= d; else if (e.key === 'ArrowRight') it.x += d;
    else if (e.key === 'ArrowUp') it.y -= d; else if (e.key === 'ArrowDown') it.y += d;
    else if (e.key === 'Delete' || e.key === 'Backspace') { act('del'); e.preventDefault(); return; }
    else return;
    e.preventDefault(); render(); saveDraft();
  });

  // ---------- the buttons under the photo ----------
  function renderSelBar() {
    const bar = $('selBar'), it = st.items[sel];
    if (!it) { bar.innerHTML = `<div class="hint">${esc(T('ph.hint'))}</div>`; return; }
    const b = (a, k) => `<button class="btn ghost" type="button" data-act="${a}">${esc(T(k))}</button>`;
    bar.innerHTML = it.type === 'char'
      ? b('smaller', 'ph.smaller') + b('bigger', 'ph.bigger') + b('turn', 'ph.turn') + b('front', 'ph.front') + b('del', 'ph.del')
      : b('smaller', 'ph.smaller') + b('bigger', 'ph.bigger') + b('rotL', 'ph.rotL') + b('rotR', 'ph.rotR') + b('front', 'ph.front') + b('del', 'ph.del');
  }
  const TURN = [0, 2, 3, 1];   // down -> right -> up -> left -> down
  function act(a) {
    const it = st.items[sel]; if (!it) return;
    if (a === 'del') { st.items.splice(sel, 1); sel = -1; }
    else if (a === 'front') { st.items.splice(sel, 1); st.items.push(it); sel = st.items.length - 1; }
    else if (it.type === 'char') {
      if (a === 'smaller') it.s = Math.max(2, it.s - 1);
      if (a === 'bigger') it.s = Math.min(12, it.s + 1);
      if (a === 'turn') it.dir = TURN[(TURN.indexOf(it.dir || 0) + 1) % 4];
    } else {
      if (a === 'smaller') it.size = Math.max(28, it.size - 12);
      if (a === 'bigger') it.size = Math.min(220, it.size + 12);
      if (a === 'rotL') it.rot = ((it.rot || 0) - 15) % 360;
      if (a === 'rotR') it.rot = ((it.rot || 0) + 15) % 360;
    }
    render(); renderSelBar(); saveDraft();
  }
  $('selBar').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) act(b.dataset.act); });

  // ---------- adding things ----------
  function charCount() { return st.items.filter(it => it.type === 'char').length; }
  function nameFor(id) { return id === meChar && meName ? meName : (names[id] || pretty(id)); }
  async function addChar(id) {
    if (charCount() >= MAX_CHARS) { flash(T('ph.full')); return; }
    await getSheet(id);
    const n = charCount(), slots = [360, 230, 490, 120, 600, 300];
    st.items.push({ type: 'char', id, name: nameFor(id), x: slots[n % slots.length], y: 560 + (n % 2) * 30, s: n === 0 ? 7 : 6, dir: 0 });
    sel = st.items.length - 1;
    render(); renderSelBar(); saveDraft();
  }
  function addEmo(e) {
    if (st.items.filter(it => it.type === 'emo').length >= MAX_STK) { flash(T('ph.stkFull')); return; }
    const r = Math.random;
    st.items.push({ type: 'emo', e, x: Math.round(140 + r() * 440), y: Math.round(120 + r() * 220), size: 76, rot: Math.round((r() - 0.5) * 30) });
    sel = st.items.length - 1;
    render(); renderSelBar(); saveDraft();
  }
  let flashT = null;
  function flash(msg, color = '#ffb3b3') {
    const bar = $('selBar'); bar.innerHTML = `<div class="hint" style="color:${color}">${esc(msg)}</div>`;
    clearTimeout(flashT); flashT = setTimeout(renderSelBar, 1800);
  }

  // ---------- panels ----------
  function buildCharGrid() {
    const ids = [...new Set([meChar, ...Object.keys(names), ...CAST].filter(Boolean))];
    const g = $('charGrid');
    g.innerHTML = ids.map(id => {
      const me = id === meChar;
      const label = me ? `⭐ ${meName || T('ph.me')}` : (names[id] || pretty(id));
      return `<button class="cell${me ? ' me' : ''}" type="button" data-char="${esc(id)}" title="${esc(label)}">
        <div class="sp" style="background-image:url('${esc(sheetSrc(id))}')"></div><span>${esc(label)}</span></button>`;
    }).join('');
    // hide residents whose picture does not exist
    ids.forEach(id => getSheet(id).then(im => { if (!im) { const el = g.querySelector(`[data-char="${CSS.escape(id)}"]`); if (el) el.remove(); } }));
  }
  $('charGrid').addEventListener('click', e => { const b = e.target.closest('[data-char]'); if (b) addChar(b.dataset.char); });

  function buildBgGrid() {
    const g = $('bgGrid');
    g.innerHTML = BGS.map(b => `<button class="cell bgcell${b.id === st.bg ? ' on' : ''}" type="button" data-bg="${b.id}">
      <canvas width="120" height="120"></canvas><span>${esc(T('bg.' + b.id))}</span></button>`).join('');
    g.querySelectorAll('[data-bg]').forEach(el => { const c = el.querySelector('canvas').getContext('2d'); drawBg(c, 120, bgById(el.dataset.bg)); });
  }
  $('bgGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-bg]'); if (!b) return;
    st.bg = b.dataset.bg; $('bgGrid').querySelectorAll('.cell').forEach(x => x.classList.toggle('on', x === b));
    render(); saveDraft();
  });

  function buildStickers() {
    $('stkGroups').innerHTML = STICKERS.map(([k, list]) =>
      `<div class="sub">${esc(T(k))}</div><div class="emo">${list.split(' ').map(e => `<button type="button" data-emo="${e}">${e}</button>`).join('')}</div>`).join('');
  }
  $('stkGroups').addEventListener('click', e => { const b = e.target.closest('[data-emo]'); if (b) addEmo(b.dataset.emo); });

  function buildWords() {
    $('capIn').value = st.cap;
    $('capChips').innerHTML = (CAPS[VALPLang.get()] || CAPS.en).map(s => `<button class="btn ghost" type="button" data-cap="${esc(s)}">${esc(s)}</button>`).join('');
    $('frameRow').innerHTML = FRAMES.map(([id, k]) => `<button class="btn ghost${st.frame === id ? ' on' : ''}" type="button" data-frame="${id}">${esc(T(k))}</button>`).join('');
    $('namesBtn').classList.toggle('on', st.names);
    $('stampBtn').classList.toggle('on', st.stamp);
  }
  $('capIn').addEventListener('input', () => { st.cap = $('capIn').value.slice(0, 40); render(); saveDraft(); });
  $('capChips').addEventListener('click', e => { const b = e.target.closest('[data-cap]'); if (!b) return; st.cap = b.dataset.cap; $('capIn').value = st.cap; render(); saveDraft(); });
  $('frameRow').addEventListener('click', e => { const b = e.target.closest('[data-frame]'); if (!b) return; st.frame = b.dataset.frame; buildWords(); render(); saveDraft(); });
  $('namesBtn').addEventListener('click', () => { st.names = !st.names; buildWords(); render(); saveDraft(); });
  $('stampBtn').addEventListener('click', () => { st.stamp = !st.stamp; buildWords(); render(); saveDraft(); });

  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('[data-pane]').forEach(p => { p.hidden = p.dataset.pane !== b.dataset.tab; });
  }));

  // clear right away, with an undo button for a few seconds (no blocking pop-up)
  let undoState = null, undoT = null;
  $('clearBtn').addEventListener('click', () => {
    if (!st.items.length && !st.cap) return;
    undoState = JSON.stringify(st);
    st.items = []; st.cap = ''; sel = -1;
    render(); saveDraft(); buildWords();
    $('selBar').innerHTML = `<div class="hint">${esc(T('ph.cleared'))}</div><button class="btn undo" type="button" id="undoBtn">${esc(T('ph.undo'))}</button>`;
    clearTimeout(undoT); undoT = setTimeout(() => { undoState = null; renderSelBar(); }, 6000);
  });
  $('selBar').addEventListener('click', e => {
    if (!e.target.closest('#undoBtn') || !undoState) return;
    st = JSON.parse(undoState); undoState = null; clearTimeout(undoT);
    sel = -1; render(); renderSelBar(); saveDraft(); buildWords();
  });

  // ---------- saving ----------
  let lastUrl = null, lastFile = null;
  const stampName = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `valp_photo_${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}.png`; };
  let audio = null;
  function shutterSound() {   // a tiny "click-chk" made with Web Audio (no sound file)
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
  }
  function shutter() {
    const fl = $('flash'), wr = $('shotWrap');
    fl.classList.remove('go'); wr.classList.remove('snap'); void fl.offsetWidth;
    fl.classList.add('go'); wr.classList.add('snap');
    shutterSound();
    if (navigator.vibrate) try { navigator.vibrate(30); } catch (e) { /* not allowed */ }
  }
  let lastBlob = null;
  $('saveBtn').addEventListener('click', () => {
    shutter();
    render(true);
    cv.toBlob(blob => {
      render(false);
      if (!blob) return;
      if (lastUrl) URL.revokeObjectURL(lastUrl);
      lastUrl = URL.createObjectURL(blob);
      const name = stampName();
      lastFile = new File([blob], name, { type: 'image/png' });
      lastBlob = blob;
      $('copyImgBtn').hidden = !(navigator.clipboard && navigator.clipboard.write && window.ClipboardItem);
      $('copyImgMsg').textContent = '';
      $('savedImg').src = lastUrl;
      const a = $('dlLink'); a.href = lastUrl; a.download = name;
      let canShare = false;
      try { canShare = !!(navigator.canShare && navigator.canShare({ files: [lastFile] })); } catch (e) { canShare = false; }
      $('shareBtn').hidden = !canShare;
      setTimeout(() => { $('saved').hidden = false; }, 380);   // let the flash play first
      a.click();   // start the download right away (the window stays for phones where that does not work)
    }, 'image/png');
  });
  $('shareBtn').addEventListener('click', async () => {
    if (!lastFile) return;
    try { await navigator.share({ files: [lastFile], title: 'VALP Town 📸' }); } catch (e) { /* cancelled */ }
  });
  $('copyImgBtn').addEventListener('click', async () => {
    if (!lastBlob) return;
    try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': lastBlob })]); $('copyImgMsg').textContent = T('ph.copiedImg'); }
    catch (e) { $('copyImgMsg').textContent = T('ph.copyImgFail'); }
  });
  $('closeSaved').addEventListener('click', () => { $('saved').hidden = true; });
  $('saved').addEventListener('click', e => { if (e.target === $('saved')) $('saved').hidden = true; });

  VALPLang.onChange(() => { buildCharGrid(); buildBgGrid(); buildStickers(); buildWords(); renderSelBar(); render(); });

  // ---------- start ----------
  async function start() {
    const hadDraft = loadDraft();
    renderSelBar(); buildStickers(); buildWords();
    // Speed: the town map (415 KB) and the picnic picture (144 KB) are only waited for when the chosen
    // background needs them. Otherwise they load after the page is up, and the background buttons repaint.
    const getMap = () => loadImg('images/town/town_map.webp').then(i => { mapImg = i; });
    const getPicnic = () => loadImg('images/ui/login_bg.webp').then(i => { picnicImg = i; });
    const cur = bgById(st.bg) || {};
    await Promise.all([loadImg('images/town/xmas_tree.png').then(i => { treeImg = i; }), cur.map ? getMap() : null, cur.img ? getPicnic() : null]);
    if (!cur.map || !cur.img) {
      const later = () => Promise.all([getMap(), getPicnic()]).then(() => { buildBgGrid(); render(); });
      if (document.readyState === 'complete') setTimeout(later, 300); else addEventListener('load', () => setTimeout(later, 300), { once: true });
    }
    buildBgGrid();
    await Promise.all(st.items.filter(it => it.type === 'char').map(it => getSheet(it.id)));
    render();
    buildCharGrid();

    // who am I? (members and guests; if the server is not reachable the page still works)
    if (window.VALP) {
      try {
        const [me, list] = await Promise.all([VALP.getPlayer().catch(() => null), VALP.rpc('get_residents').catch(() => [])]);
        (list || []).forEach(r => { if (r && r.character_id && r.game_name && !names[r.character_id]) names[r.character_id] = r.game_name; });
        if (me && me.character_id) { meChar = me.character_id; meName = me.game_name || null; }
      } catch (e) { console.warn(e); }
      buildCharGrid();
      st.items.forEach(it => { if (it.type === 'char' && names[it.id] && it.name === pretty(it.id)) it.name = names[it.id]; });
    }
    let withId = null;
    try { withId = new URLSearchParams(location.search).get('with'); } catch (e) { withId = null; }
    if (withId && !/^[a-z0-9_]{1,40}$/.test(withId)) withId = null;
    if (!hadDraft && !st.items.length) {
      await addChar(meChar || 'fruckee');
      if (!meChar) { st.items[0].name = nameFor('fruckee'); }
      sel = -1;
    }
    if (withId) {
      try { history.replaceState(null, '', location.pathname); } catch (e) { /* fine */ }
      if (await getSheet(withId)) {
        const there = st.items.find(it => it.type === 'char' && it.id === withId);
        if (there) sel = st.items.indexOf(there);
        else {
          if (charCount() >= MAX_CHARS) { const k = st.items.findIndex(it => it.type === 'char' && it.id !== meChar); if (k >= 0) st.items.splice(k, 1); }
          await addChar(withId);
        }
        renderSelBar(); render();
        flash(T('ph.joined', { name: nameFor(withId) }), '#9dffb0');
        withId = 'joined';
      }
    }
    if (withId !== 'joined') renderSelBar();
    render();
    // the pixel font may arrive late: draw again when it is ready
    if (document.fonts && document.fonts.load) document.fonts.load(`20px "Galmuri11"`).then(() => render()).catch(() => {});
  }
  start();
})();
