// VALP Town - 🎼 Music Maker (compose.html), 2026-12-21.
//   An 8-bar step sequencer: drums (5 rows), bass (8 scale rows, one note at a time) and melody (13 scale rows, chords OK),
//   16 steps per bar. Pure Web Audio synth (no sound files), so it works offline and the master volume (sound_master.js) applies.
//   Rows are SCALE STEPS, not fixed notes: changing Key or Mood (major / minor / pentatonic / blues) re-plays the same song
//   in the new key or mood, and every note stays in tune.
//
//   Song data:  { v:1, name, bpm, key, scale, lead, bass, swing, len, bars: [8 x { d:[5 masks], b:[16 x 0..8], m:[13 masks] }] }
//     d: one 16-bit mask per drum row (bit i = step i), b: bass row+1 per step (0 = none), m: one 16-bit mask per melody row.
//   Share code: 'VM1-' + base64url( header bytes + name + bar bytes, with runs of zero bytes packed as [0, count] ).
//     Links: compose.html#s=VM1-...  (read on load, then the hash is removed so a reload keeps your edits).
//   Keys: localStorage valp_compose_now (the song you are editing, autosaved), valp_compose_songs (saved list, max 30).
//   2026-12-21 polish: a friend's link keeps your old song in My songs, a note in a bar past the song length makes the song
//     longer (it was silent before), a floating ▶/■ button appears when Play is scrolled away.
//   Test hooks: window.__compose = { song, encode, decode, fromText, play, stop, state }.
(() => {
  const L = window.VALPLang;
  const T = (k, v) => L.t(k, v);
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NOW_KEY = 'valp_compose_now', LIST_KEY = 'valp_compose_songs', MAX_SAVED = 30;
  const BARS = 8, STEPS = 16, DRUMS = 5, BASS_ROWS = 8, MEL_ROWS = 13;

  const TX = {
    en: {
      'cm.back': '⬅ Town', 'cm.arcade': '🕹️ Arcade', 'cm.title': 'VALP Music Maker',
      'cm.tagline': 'Tap the squares to make an 8-bar song with drums, bass and melody. Share it with a link.',
      'cm.play': '▶ Play song', 'cm.loop': '🔁 Loop this bar', 'cm.stop': '■ Stop', 'cm.follow': 'Follow',
      'cm.bpm': 'Speed', 'cm.swing': 'Swing', 'cm.key': 'Key', 'cm.scale': 'Mood', 'cm.len': 'Length', 'cm.bars': '{n} bars', 'cm.bar1': '1 bar',
      'sc.maj': '😊 Happy (major)', 'sc.min': '🌙 Sad (minor)', 'sc.pen': '🌈 Easy (any note fits)', 'sc.blu': '😎 Cool (blues)',
      'cm.copy': '📋 Copy bar', 'cm.paste': '📥 Paste', 'cm.pasteAll': '📥 Paste to all bars', 'cm.clear': '🧹 Clear this part', 'cm.undo': '↩ Undo',
      'cm.drums': '🥁 Drums', 'cm.bass': '🎸 Bass', 'cm.melody': '🎹 Melody', 'cm.sound': 'Sound:',
      'dr.k': 'Kick', 'dr.s': 'Snare', 'dr.h': 'Hat', 'dr.o': 'Open hat', 'dr.c': 'Clap',
      'ld.0': '👾 Chip', 'ld.1': '🌬️ Soft', 'ld.2': '⚡ Synth', 'ld.3': '🔔 Bell', 'ld.4': '🪕 Pluck',
      'bs.0': '🫧 Round', 'bs.1': '👾 Chip', 'bs.2': '⚡ Buzz',
      'cm.gridHint': 'Tap or drag to add notes. Tap again to remove. Long-press a tab to mute that part.',
      'cm.examples': '🎵 Example songs', 'cm.exHint': 'Open one, change a few notes, and it becomes your song.',
      'cm.mySongs': '💾 My songs', 'cm.namePh': 'Song name', 'cm.save': '💾 Save', 'cm.new': '🆕 New song',
      'cm.saveHint': 'Saved on this phone or computer only. Use a share link to move a song.',
      'cm.open': 'Open', 'cm.del': '🗑', 'cm.delAsk': 'Tap 🗑 again to delete', 'cm.noSongs': 'No saved songs yet.',
      'cm.share': '🔗 Share', 'cm.copyLink': '🔗 Copy share link', 'cm.copyCode': '📋 Copy song code', 'cm.wav': '⬇️ Download sound file',
      'cm.shareHint': 'Friends who open the link hear your song right away. You can also paste a song code here:',
      'cm.codePh': 'VM1-...', 'cm.loadCode': '📥 Open code',
      'cm.copied': 'Copied! Paste it in the chat.', 'cm.copyFail': 'Could not copy. Select the text and copy it by hand.',
      'cm.badCode': 'That song code does not work.', 'cm.fromLink': '🎵 A friend shared "{name}". Press ▶ to listen!',
      'cm.loaded': 'Opened "{name}".', 'cm.saved': 'Saved "{name}".', 'cm.newDone': 'New empty song. Have fun!',
      'cm.pasted': 'Pasted.', 'cm.copiedBar': 'Bar {n} copied.', 'cm.nothingCopied': 'Copy a bar first.', 'cm.pastedAll': 'Pasted to all bars.',
      'cm.cleared': 'Cleared.', 'cm.nothingUndo': 'Nothing to undo.', 'cm.muted': '{part} muted.', 'cm.unmuted': '{part} on.',
      'cm.rendering': 'Making the sound file...', 'cm.renderDone': 'Sound file ready.', 'cm.renderFail': 'Could not make the sound file on this device.',
      'cm.untitled': 'My song', 'cm.full': 'You have 30 songs. Delete one first.',
      'cm.longer': 'Song is now {n} bars long, so bar {b} plays too.', 'cm.kept': 'Your old song is kept in 💾 My songs as "{name}".', 'cm.keptSuffix': '(before link)'
    },
    ko: {
      'cm.back': '⬅ 마을', 'cm.arcade': '🕹️ 오락실', 'cm.title': 'VALP 작곡실',
      'cm.tagline': '네모를 눌러서 드럼, 베이스, 멜로디로 8마디 노래를 만들어요. 링크로 친구에게 보내요.',
      'cm.play': '▶ 노래 재생', 'cm.loop': '🔁 이 마디 반복', 'cm.stop': '■ 멈춤', 'cm.follow': '따라가기',
      'cm.bpm': '빠르기', 'cm.swing': '스윙', 'cm.key': '조', 'cm.scale': '분위기', 'cm.len': '길이', 'cm.bars': '{n}마디', 'cm.bar1': '1마디',
      'sc.maj': '😊 신나게 (장조)', 'sc.min': '🌙 슬프게 (단조)', 'sc.pen': '🌈 쉽게 (아무 음이나 어울림)', 'sc.blu': '😎 멋지게 (블루스)',
      'cm.copy': '📋 마디 복사', 'cm.paste': '📥 붙여넣기', 'cm.pasteAll': '📥 모든 마디에 붙여넣기', 'cm.clear': '🧹 이 악기 지우기', 'cm.undo': '↩ 되돌리기',
      'cm.drums': '🥁 드럼', 'cm.bass': '🎸 베이스', 'cm.melody': '🎹 멜로디', 'cm.sound': '소리:',
      'dr.k': '킥', 'dr.s': '스네어', 'dr.h': '하이햇', 'dr.o': '오픈햇', 'dr.c': '박수',
      'ld.0': '👾 오락기', 'ld.1': '🌬️ 부드럽게', 'ld.2': '⚡ 신스', 'ld.3': '🔔 종소리', 'ld.4': '🪕 퉁기기',
      'bs.0': '🫧 둥글게', 'bs.1': '👾 오락기', 'bs.2': '⚡ 지글지글',
      'cm.gridHint': '누르거나 끌어서 음을 넣어요. 다시 누르면 빠져요. 악기 탭을 길게 누르면 그 악기를 꺼요.',
      'cm.examples': '🎵 예시 노래', 'cm.exHint': '하나 열어서 음 몇 개만 바꿔도 내 노래가 돼요.',
      'cm.mySongs': '💾 내 노래', 'cm.namePh': '노래 이름', 'cm.save': '💾 저장', 'cm.new': '🆕 새 노래',
      'cm.saveHint': '이 폰(컴퓨터)에만 저장돼요. 다른 기기로 옮기려면 공유 링크를 쓰세요.',
      'cm.open': '열기', 'cm.del': '🗑', 'cm.delAsk': '🗑을 한 번 더 누르면 지워요', 'cm.noSongs': '아직 저장한 노래가 없어요.',
      'cm.share': '🔗 공유', 'cm.copyLink': '🔗 공유 링크 복사', 'cm.copyCode': '📋 노래 코드 복사', 'cm.wav': '⬇️ 소리 파일 받기',
      'cm.shareHint': '링크를 연 친구는 바로 내 노래를 들을 수 있어요. 노래 코드를 여기에 붙여넣어도 돼요:',
      'cm.codePh': 'VM1-...', 'cm.loadCode': '📥 코드 열기',
      'cm.copied': '복사했어요! 채팅에 붙여넣으세요.', 'cm.copyFail': '복사가 안 됐어요. 글자를 선택해서 직접 복사해 주세요.',
      'cm.badCode': '이 노래 코드는 열 수 없어요.', 'cm.fromLink': '🎵 친구가 보낸 "{name}" 노래예요. ▶를 눌러 들어보세요!',
      'cm.loaded': '"{name}" 열었어요.', 'cm.saved': '"{name}" 저장했어요.', 'cm.newDone': '빈 노래를 새로 열었어요. 즐겁게 만들어요!',
      'cm.pasted': '붙여넣었어요.', 'cm.copiedBar': '{n}마디를 복사했어요.', 'cm.nothingCopied': '먼저 마디를 복사하세요.', 'cm.pastedAll': '모든 마디에 붙여넣었어요.',
      'cm.cleared': '지웠어요.', 'cm.nothingUndo': '되돌릴 게 없어요.', 'cm.muted': '{part} 껐어요.', 'cm.unmuted': '{part} 켰어요.',
      'cm.rendering': '소리 파일 만드는 중...', 'cm.renderDone': '소리 파일 완성!', 'cm.renderFail': '이 기기에서는 소리 파일을 만들 수 없어요.',
      'cm.untitled': '내 노래', 'cm.full': '노래가 30개 꽉 찼어요. 하나 지우고 저장하세요.',
      'cm.longer': '노래 길이를 {n}마디로 늘렸어요. 이제 {b}마디도 소리 나요.', 'cm.kept': '하던 노래는 💾 내 노래에 넣어 뒀어요: "{name}"', 'cm.keptSuffix': '(링크 열기 전)'
    },
    vi: {
      'cm.back': '⬅ Thị trấn', 'cm.arcade': '🕹️ Khu trò chơi', 'cm.title': 'Phòng sáng tác VALP',
      'cm.tagline': 'Chạm vào các ô để làm bài hát 8 ô nhịp với trống, bass và giai điệu. Chia sẻ bằng đường link.',
      'cm.play': '▶ Phát bài', 'cm.loop': '🔁 Lặp ô nhịp này', 'cm.stop': '■ Dừng', 'cm.follow': 'Theo dõi',
      'cm.bpm': 'Tốc độ', 'cm.swing': 'Swing', 'cm.key': 'Giọng', 'cm.scale': 'Cảm xúc', 'cm.len': 'Độ dài', 'cm.bars': '{n} ô nhịp', 'cm.bar1': '1 ô nhịp',
      'sc.maj': '😊 Vui (trưởng)', 'sc.min': '🌙 Buồn (thứ)', 'sc.pen': '🌈 Dễ (nốt nào cũng hợp)', 'sc.blu': '😎 Ngầu (blues)',
      'cm.copy': '📋 Chép ô nhịp', 'cm.paste': '📥 Dán', 'cm.pasteAll': '📥 Dán vào mọi ô nhịp', 'cm.clear': '🧹 Xóa phần này', 'cm.undo': '↩ Hoàn tác',
      'cm.drums': '🥁 Trống', 'cm.bass': '🎸 Bass', 'cm.melody': '🎹 Giai điệu', 'cm.sound': 'Âm thanh:',
      'dr.k': 'Kick', 'dr.s': 'Snare', 'dr.h': 'Hat', 'dr.o': 'Hat mở', 'dr.c': 'Vỗ tay',
      'ld.0': '👾 Chip', 'ld.1': '🌬️ Nhẹ', 'ld.2': '⚡ Synth', 'ld.3': '🔔 Chuông', 'ld.4': '🪕 Gảy',
      'bs.0': '🫧 Tròn', 'bs.1': '👾 Chip', 'bs.2': '⚡ Rè',
      'cm.gridHint': 'Chạm hoặc kéo để thêm nốt. Chạm lại để bỏ. Giữ lâu một thẻ để tắt phần đó.',
      'cm.examples': '🎵 Bài mẫu', 'cm.exHint': 'Mở một bài, đổi vài nốt, thế là thành bài của bạn.',
      'cm.mySongs': '💾 Bài của tôi', 'cm.namePh': 'Tên bài', 'cm.save': '💾 Lưu', 'cm.new': '🆕 Bài mới',
      'cm.saveHint': 'Chỉ lưu trên máy này. Dùng link chia sẻ để chuyển bài sang máy khác.',
      'cm.open': 'Mở', 'cm.del': '🗑', 'cm.delAsk': 'Chạm 🗑 lần nữa để xóa', 'cm.noSongs': 'Chưa có bài nào.',
      'cm.share': '🔗 Chia sẻ', 'cm.copyLink': '🔗 Chép link chia sẻ', 'cm.copyCode': '📋 Chép mã bài', 'cm.wav': '⬇️ Tải file âm thanh',
      'cm.shareHint': 'Bạn bè mở link là nghe được bài của bạn ngay. Bạn cũng có thể dán mã bài vào đây:',
      'cm.codePh': 'VM1-...', 'cm.loadCode': '📥 Mở mã',
      'cm.copied': 'Đã chép! Dán vào khung chat nhé.', 'cm.copyFail': 'Không chép được. Hãy chọn chữ và chép bằng tay.',
      'cm.badCode': 'Mã bài này không mở được.', 'cm.fromLink': '🎵 Bạn bè gửi bài "{name}". Bấm ▶ để nghe!',
      'cm.loaded': 'Đã mở "{name}".', 'cm.saved': 'Đã lưu "{name}".', 'cm.newDone': 'Bài mới trống. Chơi vui nhé!',
      'cm.pasted': 'Đã dán.', 'cm.copiedBar': 'Đã chép ô nhịp {n}.', 'cm.nothingCopied': 'Hãy chép một ô nhịp trước.', 'cm.pastedAll': 'Đã dán vào mọi ô nhịp.',
      'cm.cleared': 'Đã xóa.', 'cm.nothingUndo': 'Không có gì để hoàn tác.', 'cm.muted': 'Đã tắt {part}.', 'cm.unmuted': 'Đã bật {part}.',
      'cm.rendering': 'Đang làm file âm thanh...', 'cm.renderDone': 'File âm thanh xong.', 'cm.renderFail': 'Máy này không làm được file âm thanh.',
      'cm.untitled': 'Bài của tôi', 'cm.full': 'Đã có 30 bài. Hãy xóa bớt một bài trước.',
      'cm.longer': 'Bài giờ dài {n} ô nhịp, nên ô nhịp {b} cũng được phát.', 'cm.kept': 'Bài cũ của bạn được giữ trong 💾 Bài của tôi với tên "{name}".', 'cm.keptSuffix': '(trước link)'
    }
  };
  L.add(TX);

  // ---------- music theory ----------
  const SCALES = { maj: [0, 2, 4, 5, 7, 9, 11], min: [0, 2, 3, 5, 7, 8, 10], pen: [0, 2, 4, 7, 9], blu: [0, 3, 5, 6, 7, 10] };
  const SCALE_IDS = ['maj', 'min', 'pen', 'blu'];
  const NOTE_NAMES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
  const LEADS = 5, BASSES = 3;
  const DRUM_IDS = ['k', 's', 'h', 'o', 'c'];
  const DRUM_ICO = ['🦶', '🥁', '🔹', '🔸', '👏'];
  const DRUM_COL = ['#ff8a7a', '#ffd166', '#8fd0ff', '#b7a6ff', '#ff9ed8'];
  const ROW_COL = ['#ff6b6b', '#ff9f43', '#ffd166', '#8fe3a5', '#4fd1c5', '#5fa8ff', '#b388ff'];
  const baseMidi = (key, low) => (low ? 36 : 60) + key - (key >= 6 ? 12 : 0);
  function rowMidi(song, row, low) {
    const sc = SCALES[song.scale] || SCALES.maj;
    return baseMidi(song.key, low) + Math.floor(row / sc.length) * 12 + sc[row % sc.length];
  }
  const midiHz = m => 440 * Math.pow(2, (m - 69) / 12);
  const midiName = m => NOTE_NAMES[m % 12] + (Math.floor(m / 12) - 1);

  // ---------- song data ----------
  const emptyBar = () => ({ d: new Array(DRUMS).fill(0), b: new Array(STEPS).fill(0), m: new Array(MEL_ROWS).fill(0) });
  const newSong = () => ({ v: 1, name: '', bpm: 110, key: 0, scale: 'maj', lead: 0, bass: 0, swing: 0, len: 8, bars: Array.from({ length: BARS }, emptyBar) });
  const cloneBar = b => ({ d: b.d.slice(), b: b.b.slice(), m: b.m.slice() });
  const cloneSong = s => Object.assign({}, s, { bars: s.bars.map(cloneBar) });
  const clampI = (x, a, b, d) => { x = Math.round(Number(x)); return Number.isFinite(x) ? Math.min(b, Math.max(a, x)) : d; };
  function normalize(s) {
    const o = newSong();
    if (!s || typeof s !== 'object') return o;
    o.name = String(s.name || '').slice(0, 24);
    o.bpm = clampI(s.bpm, 60, 180, 110); o.key = clampI(s.key, 0, 11, 0);
    o.scale = SCALE_IDS.includes(s.scale) ? s.scale : 'maj';
    o.lead = clampI(s.lead, 0, LEADS - 1, 0); o.bass = clampI(s.bass, 0, BASSES - 1, 0);
    o.swing = clampI(s.swing, 0, 60, 0); o.len = [1, 2, 4, 8].includes(Number(s.len)) ? Number(s.len) : 8;
    if (Array.isArray(s.bars)) for (let i = 0; i < BARS; i++) {
      const b = s.bars[i]; if (!b) continue;
      for (let r = 0; r < DRUMS; r++) o.bars[i].d[r] = clampI(b.d && b.d[r], 0, 0xffff, 0);
      for (let t = 0; t < STEPS; t++) o.bars[i].b[t] = clampI(b.b && b.b[t], 0, BASS_ROWS, 0);
      for (let r = 0; r < MEL_ROWS; r++) o.bars[i].m[r] = clampI(b.m && b.m[r], 0, 0xffff, 0);
    }
    return o;
  }

  // text songs (js/compose_songs.js) -> data
  const MEL_CH = '0123456789abc';
  function fromText(src) {
    const s = newSong();
    Object.assign(s, { name: L.pick({ en: src.en, ko: src.ko, vi: src.vi }), bpm: src.bpm, key: src.key, scale: src.scale, lead: src.lead, bass: src.bass, swing: src.swing || 0, len: 8 });
    src.bars.forEach((row, i) => {
      if (i >= BARS) return;
      const bar = s.bars[i], dp = src.drums[row[0]] || {};
      DRUM_IDS.forEach((id, r) => { const p = dp[id] || ''; for (let t = 0; t < STEPS; t++) if (p[t] === 'x') bar.d[r] |= 1 << t; });
      const bp = row[1] || '';
      for (let t = 0; t < STEPS; t++) { const n = parseInt(bp[t], 10); if (n >= 1 && n <= BASS_ROWS) bar.b[t] = n; }
      row.slice(2).forEach(mp => { for (let t = 0; t < STEPS; t++) { const r = MEL_CH.indexOf(mp[t]); if (r >= 0) bar.m[r] |= 1 << t; } });
    });
    return normalize(s);
  }

  // ---------- share code ----------
  const b64u = bytes => { let s = ''; bytes.forEach(x => { s += String.fromCharCode(x); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = str => { const s = atob(str.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(s, c => c.charCodeAt(0)); };
  function encode(song) {
    const raw = [1, song.bpm, song.key, SCALE_IDS.indexOf(song.scale), song.lead, song.bass, song.swing, song.len];
    const nb = new TextEncoder().encode(song.name || '').slice(0, 72);
    raw.push(nb.length); nb.forEach(x => raw.push(x));
    song.bars.forEach(b => {
      b.d.forEach(m => raw.push(m & 255, m >> 8));
      for (let t = 0; t < STEPS; t += 2) raw.push((b.b[t] << 4) | b.b[t + 1]);
      b.m.forEach(m => raw.push(m & 255, m >> 8));
    });
    const out = [];
    for (let i = 0; i < raw.length; i++) {
      if (raw[i] !== 0) { out.push(raw[i]); continue; }
      let n = 1; while (i + n < raw.length && raw[i + n] === 0 && n < 255) n++;
      out.push(0, n); i += n - 1;
    }
    return 'VM1-' + b64u(out);
  }
  function decode(code) {
    try {
      const m = String(code || '').trim().match(/VM1-([A-Za-z0-9_-]+)/);
      if (!m) return null;
      const packed = unb64u(m[1]), raw = [];
      for (let i = 0; i < packed.length; i++) {
        if (packed[i] === 0) { const n = packed[++i] || 0; for (let k = 0; k < n; k++) raw.push(0); } else raw.push(packed[i]);
      }
      let p = 0; const rd = () => raw[p++] || 0;
      if (rd() !== 1) return null;
      const s = { bpm: rd(), key: rd(), scale: SCALE_IDS[rd()], lead: rd(), bass: rd(), swing: rd(), len: rd() };
      const nl = rd(); s.name = new TextDecoder().decode(new Uint8Array(raw.slice(p, p + nl))); p += nl;
      s.bars = [];
      for (let i = 0; i < BARS; i++) {
        const b = { d: [], b: [], m: [] };
        for (let r = 0; r < DRUMS; r++) b.d.push(rd() | (rd() << 8));
        for (let t = 0; t < STEPS; t += 2) { const x = rd(); b.b.push(x >> 4, x & 15); }
        for (let r = 0; r < MEL_ROWS; r++) b.m.push(rd() | (rd() << 8));
        s.bars.push(b);
      }
      return normalize(s);
    } catch (e) { return null; }
  }

  // ---------- synth ----------
  let ac = null;
  const AC = window.AudioContext || window.webkitAudioContext;
  function audio() {
    if (!ac && AC) { try { ac = new AC(); } catch (e) { ac = null; } }
    if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }
  const noiseCache = new WeakMap();
  function noise(c) {
    let b = noiseCache.get(c);
    if (!b) {
      b = c.createBuffer(1, Math.floor(c.sampleRate * 0.6), c.sampleRate);
      const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      noiseCache.set(c, b);
    }
    return b;
  }
  function env(c, g, t, peak, a, dec) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
  }
  function noiseHit(c, out, t, type, freq, q, peak, dec) {
    const s = c.createBufferSource(); s.buffer = noise(c);
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = c.createGain(); env(c, g, t, peak, 0.002, dec);
    s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + dec + 0.05);
  }
  function drum(c, out, r, t) {
    if (r === 0) { // kick
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.13);
      env(c, g, t, 0.95, 0.003, 0.32); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.4);
    } else if (r === 1) { // snare
      noiseHit(c, out, t, 'bandpass', 1900, 0.7, 0.5, 0.17);
      const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(150, t + 0.08);
      env(c, g, t, 0.35, 0.002, 0.09); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.15);
    } else if (r === 2) noiseHit(c, out, t, 'highpass', 7500, 0.5, 0.22, 0.045);
    else if (r === 3) noiseHit(c, out, t, 'highpass', 6500, 0.5, 0.2, 0.28);
    else { // clap: three quick bursts then a tail
      [0, 0.011, 0.022].forEach(dt => noiseHit(c, out, t + dt, 'bandpass', 1300, 1.2, 0.45, 0.025));
      noiseHit(c, out, t + 0.03, 'bandpass', 1200, 1, 0.35, 0.14);
    }
  }
  function tone(c, out, kind, hz, t, dur, vel) {
    const g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 1;
    const o = c.createOscillator(); const end = t + dur;
    let o2 = null;
    if (kind === 'lead0') { o.type = 'square'; f.frequency.value = 4200; env(c, g, t, 0.16 * vel, 0.005, dur); }
    else if (kind === 'lead1') { o.type = 'triangle'; f.frequency.value = 6000; env(c, g, t, 0.42 * vel, 0.03, dur * 1.2); }
    else if (kind === 'lead2') { o.type = 'sawtooth'; f.frequency.setValueAtTime(3800, t); f.frequency.exponentialRampToValueAtTime(900, end); f.Q.value = 4; env(c, g, t, 0.17 * vel, 0.006, dur); }
    else if (kind === 'lead3') { // bell: sine + a fast-fading overtone
      o.type = 'sine'; f.frequency.value = 9000; env(c, g, t, 0.36 * vel, 0.003, dur * 2.2);
      o2 = c.createOscillator(); o2.type = 'sine'; o2.frequency.value = hz * 3.01; const g2 = c.createGain(); env(c, g2, t, 0.12 * vel, 0.002, 0.25);
      o2.connect(g2); g2.connect(out); o2.start(t); o2.stop(t + 0.3);
    }
    else if (kind === 'lead4') { o.type = 'sawtooth'; f.frequency.setValueAtTime(5000, t); f.frequency.exponentialRampToValueAtTime(400, t + 0.18); env(c, g, t, 0.22 * vel, 0.003, Math.min(dur, 0.35)); }
    else if (kind === 'bass0') { o.type = 'triangle'; f.frequency.value = 1200; env(c, g, t, 0.45 * vel, 0.006, dur); o2 = c.createOscillator(); o2.type = 'sine'; o2.frequency.value = hz; o2.connect(g); o2.start(t); o2.stop(end + 0.4); }
    else if (kind === 'bass1') { o.type = 'square'; f.frequency.value = 900; env(c, g, t, 0.2 * vel, 0.005, dur); }
    else { o.type = 'sawtooth'; f.frequency.setValueAtTime(1600, t); f.frequency.exponentialRampToValueAtTime(260, t + dur); f.Q.value = 6; env(c, g, t, 0.26 * vel, 0.005, dur); }
    o.frequency.value = hz;
    o.connect(f); f.connect(g); g.connect(out);
    o.start(t); o.stop(t + dur * 2.3 + 0.1);
  }

  // one step of the song into context c, at time t
  function playStep(c, out, song, barIdx, step, t, stepDur, mute) {
    const bar = song.bars[barIdx];
    if (!mute.d) for (let r = 0; r < DRUMS; r++) if (bar.d[r] >> step & 1) drum(c, out.d, r, t);
    if (!mute.b && bar.b[step]) {
      // the bass note lasts until the next bass note (at most 4 steps)
      let n = 1;
      while (n < 4) { const s2 = step + n, b2 = s2 < STEPS ? bar.b[s2] : 0; if (b2) break; n++; }
      tone(c, out.b, 'bass' + song.bass, midiHz(rowMidi(song, bar.b[step] - 1, true)), t, n * stepDur * 0.9, 1);
    }
    if (!mute.m) {
      let cnt = 0; for (let r = 0; r < MEL_ROWS; r++) if (bar.m[r] >> step & 1) cnt++;
      const vel = cnt > 1 ? 1 / Math.sqrt(cnt) : 1;
      for (let r = 0; r < MEL_ROWS; r++) if (bar.m[r] >> step & 1) tone(c, out.m, 'lead' + song.lead, midiHz(rowMidi(song, r, false)), t, stepDur * 1.6, vel);
    }
  }
  function mixer(c, dest) {
    const master = c.createDynamicsCompressor(); master.threshold.value = -10; master.ratio.value = 4;
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 28;
    const vol = c.createGain(); vol.gain.value = 0.7;
    master.connect(hp); hp.connect(vol); vol.connect(dest);
    const mk = v => { const g = c.createGain(); g.gain.value = v; g.connect(master); return g; };
    return { d: mk(0.8), b: mk(0.8), m: mk(0.75) };
  }
  const stepTime = song => 60 / song.bpm / 4;
  const swingOff = (song, step) => step % 2 ? stepTime(song) * song.swing / 100 * 0.66 : 0;

  // ---------- state ----------
  let song = newSong();
  let view = { bar: 0, inst: 'm' };
  const mute = { d: false, b: false, m: false };
  let clip = null; const undoStack = [];
  const play = { on: false, mode: 'song', bar: 0, step: 0, next: 0, timer: 0, queue: [], out: null, shownBar: -1, shownStep: -1 };

  function remember() { undoStack.push(JSON.stringify(song)); if (undoStack.length > 60) undoStack.shift(); }
  let saveT = 0;
  function autosave() {
    clearTimeout(saveT);
    saveT = setTimeout(() => { try { localStorage.setItem(NOW_KEY, encode(song)); } catch (e) { /* private mode */ } }, 300);
  }

  // ---------- player ----------
  function startPlay(mode) {
    const c = audio(); if (!c) return;
    stopPlay(true);
    play.on = true; play.mode = mode; play.bar = mode === 'song' ? 0 : view.bar; play.step = 0;
    play.next = c.currentTime + 0.08; play.queue = [];
    play.out = mixer(c, c.destination);
    tick(); play.timer = setInterval(tick, 25);
    requestAnimationFrame(frame); drawTransport();
  }
  function stopPlay(quiet) {
    clearInterval(play.timer); play.timer = 0; play.on = false; play.queue = [];
    if (play.out) { const o = play.out; play.out = null; try { const c = ac; ['d', 'b', 'm'].forEach(k => { o[k].gain.setTargetAtTime(0, c.currentTime, 0.02); }); setTimeout(() => { ['d', 'b', 'm'].forEach(k => { try { o[k].disconnect(); } catch (e) { /* gone */ } }); }, 400); } catch (e) { /* ignore */ } }
    showPlayhead(-1, -1);
    if (!quiet) drawTransport();
  }
  function tick() {
    if (!play.on || !ac) return;
    const sd = stepTime(song);
    while (play.next < ac.currentTime + 0.12) {
      const t = play.next + swingOff(song, play.step);
      playStep(ac, play.out, song, play.bar, play.step, t, sd, mute);
      play.queue.push({ t, bar: play.bar, step: play.step });
      play.next += sd; play.step++;
      if (play.step >= STEPS) {
        play.step = 0;
        if (play.mode === 'song') play.bar = (play.bar + 1) % song.len;
        else play.bar = view.bar; // loop follows the bar you are looking at
      }
    }
  }
  function frame() {
    if (!play.on || !ac) return;
    const now = ac.currentTime;
    let cur = null;
    while (play.queue.length && play.queue[0].t <= now) cur = play.queue.shift();
    if (cur) {
      if (play.mode === 'song' && $('cFollow').checked && cur.bar !== view.bar) { view.bar = cur.bar; drawBars(); drawGrid(); }
      showPlayhead(cur.bar, cur.step);
    }
    requestAnimationFrame(frame);
  }
  function showPlayhead(bar, step) {
    if (bar === play.shownBar && step === play.shownStep) return;
    if (bar !== play.shownBar) document.querySelectorAll('#bars button').forEach((b, i) => b.classList.toggle('play', i === bar));
    play.shownBar = bar; play.shownStep = step;
    document.querySelectorAll('#grid .c.ph').forEach(e => e.classList.remove('ph'));
    if (bar === view.bar && step >= 0) document.querySelectorAll('#grid .c[data-s="' + step + '"]').forEach(e => e.classList.add('ph'));
  }
  // one sound when you tap a square (only when the song is not playing)
  function preview(inst, row) {
    if (play.on) return;
    const c = audio(); if (!c) return;
    const out = mixer(c, c.destination), t = c.currentTime + 0.01;
    if (inst === 'd') drum(c, out.d, row, t);
    else if (inst === 'b') tone(c, out.b, 'bass' + song.bass, midiHz(rowMidi(song, row, true)), t, 0.3, 1);
    else tone(c, out.m, 'lead' + song.lead, midiHz(rowMidi(song, row, false)), t, 0.3, 1);
    setTimeout(() => { ['d', 'b', 'm'].forEach(k => { try { out[k].disconnect(); } catch (e) { /* gone */ } }); }, 1500);
  }

  // ---------- drawing ----------
  function drawTransport() {
    $('fab').textContent = play.on ? '■' : '▶'; $('fab').classList.toggle('on', play.on);
    $('bPlay').classList.toggle('on', play.on && play.mode === 'song');
    $('bLoop').classList.toggle('on', play.on && play.mode === 'bar');
    $('sBpm').value = song.bpm; $('vBpm').textContent = song.bpm;
    $('sSwing').value = song.swing; $('vSwing').textContent = song.swing + '%';
    $('sKey').innerHTML = NOTE_NAMES.map((n, i) => `<option value="${i}"${i === song.key ? ' selected' : ''}>${n}</option>`).join('');
    $('sScale').innerHTML = SCALE_IDS.map(id => `<option value="${id}"${id === song.scale ? ' selected' : ''}>${esc(T('sc.' + id))}</option>`).join('');
    $('sLen').innerHTML = [1, 2, 4, 8].map(n => `<option value="${n}"${n === song.len ? ' selected' : ''}>${esc(n === 1 ? T('cm.bar1') : T('cm.bars', { n }))}</option>`).join('');
  }
  function drawBars() {
    $('bars').innerHTML = song.bars.map((b, i) => {
      const hasD = b.d.some(Boolean), hasB = b.b.some(Boolean), hasM = b.m.some(Boolean);
      return `<button type="button" data-bar="${i}" class="${i === view.bar ? 'cur' : ''}${i >= song.len ? ' off' : ''}${i === play.shownBar ? ' play' : ''}">${i + 1}<i><b class="${hasD ? 'd' : ''}"></b><b class="${hasB ? 's' : ''}"></b><b class="${hasM ? 'm' : ''}"></b></i></button>`;
    }).join('');
  }
  const INSTS = [['d', 'cm.drums'], ['b', 'cm.bass'], ['m', 'cm.melody']];
  function drawTabs() {
    $('tabs').innerHTML = INSTS.map(([k, key]) => `<button type="button" data-inst="${k}" class="${view.inst === k ? 'on' : ''}${mute[k] ? ' mute' : ''}">${esc(T(key))}${mute[k] ? ' 🔇' : ''}</button>`).join('');
    let chips = '';
    if (view.inst === 'm') chips = Array.from({ length: LEADS }, (_, i) => `<button type="button" data-lead="${i}" class="${song.lead === i ? 'on' : ''}">${esc(T('ld.' + i))}</button>`).join('');
    if (view.inst === 'b') chips = Array.from({ length: BASSES }, (_, i) => `<button type="button" data-bass="${i}" class="${song.bass === i ? 'on' : ''}">${esc(T('bs.' + i))}</button>`).join('');
    $('instRow').innerHTML = chips ? `<span class="hint" style="margin:0">${esc(T('cm.sound'))}</span><div class="chips">${chips}</div>` : '';
  }
  function rowsFor(inst) {
    if (inst === 'd') return DRUM_IDS.map((id, r) => ({ r, label: DRUM_ICO[r] + ' ' + T('dr.' + id), col: DRUM_COL[r], root: false }));
    const n = inst === 'b' ? BASS_ROWS : MEL_ROWS, len = (SCALES[song.scale] || SCALES.maj).length, out = [];
    for (let r = n - 1; r >= 0; r--) out.push({ r, label: midiName(rowMidi(song, r, inst === 'b')), col: ROW_COL[Math.round((r % len) * 7 / len) % 7], root: r % len === 0 });
    return out;
  }
  const isOn = (bar, inst, r, t) => inst === 'd' ? (bar.d[r] >> t & 1) === 1 : inst === 'b' ? bar.b[t] === r + 1 : (bar.m[r] >> t & 1) === 1;
  function drawGrid() {
    const bar = song.bars[view.bar], inst = view.inst, g = $('grid');
    g.classList.toggle('drums', inst === 'd');
    let h = '<div></div>';
    for (let t = 0; t < STEPS; t++) h += `<div class="num16${t % 4 === 0 ? ' beat' : ''}">${t % 4 === 0 ? t / 4 + 1 : '·'}</div>`;
    rowsFor(inst).forEach(row => {
      h += `<div class="lb${row.root ? ' root' : ''}">${esc(row.label)}</div>`;
      for (let t = 0; t < STEPS; t++) {
        const on = isOn(bar, inst, row.r, t);
        h += `<div class="c${Math.floor(t / 4) % 2 ? ' q' : ''}${on ? ' on' : ''}" data-r="${row.r}" data-s="${t}"${on ? ` style="background:${row.col}"` : ''}></div>`;
      }
    });
    g.innerHTML = h;
    play.shownStep = -2; if (play.on) showPlayhead(play.shownBar, play.shownStep);
  }
  function setCell(r, t, on) {
    const bar = song.bars[view.bar], inst = view.inst;
    if (inst === 'd') bar.d[r] = on ? bar.d[r] | (1 << t) : bar.d[r] & ~(1 << t);
    else if (inst === 'm') bar.m[r] = on ? bar.m[r] | (1 << t) : bar.m[r] & ~(1 << t);
    else bar.b[t] = on ? r + 1 : (bar.b[t] === r + 1 ? 0 : bar.b[t]);
    // repaint only the column that changed (bass changes the whole column)
    const row = rowsFor(inst);
    document.querySelectorAll(`#grid .c[data-s="${t}"]`).forEach(el => {
      const rr = Number(el.dataset.r), o = isOn(bar, inst, rr, t), info = row.find(x => x.r === rr);
      el.classList.toggle('on', o); el.style.background = o ? info.col : '';
    });
  }
  function drawAll() { drawTransport(); drawBars(); drawTabs(); drawGrid(); drawMine(); $('songName').value = song.name; }

  // ---------- grid input (tap + drag paint) ----------
  let paint = null;
  $('grid').addEventListener('pointerdown', e => {
    const el = e.target.closest('.c'); if (!el) return;
    e.preventDefault();
    const r = Number(el.dataset.r), t = Number(el.dataset.s);
    remember();
    const on = !isOn(song.bars[view.bar], view.inst, r, t);
    paint = { on, inst: view.inst, last: r + ':' + t, r };
    if (on && view.bar >= song.len) {          // a note in a bar the song skips: make the song long enough to play it
      song.len = [1, 2, 4, 8].find(n => n > view.bar);
      drawTransport(); toast(T('cm.longer', { n: song.len, b: view.bar + 1 }));
    }
    setCell(r, t, on); if (on) preview(view.inst, r);
    try { $('grid').setPointerCapture(e.pointerId); } catch (err) { /* old browser */ }
  });
  $('grid').addEventListener('pointermove', e => {
    if (!paint) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const c = el && el.closest && el.closest('#grid .c'); if (!c) return;
    const r = Number(c.dataset.r), t = Number(c.dataset.s), id = r + ':' + t;
    if (id === paint.last) return;
    paint.last = id;
    // bass is one note per step: dragging paints along the row you started on
    const rr = paint.inst === 'b' ? paint.r : r;
    if (isOn(song.bars[view.bar], paint.inst, rr, t) !== paint.on) { setCell(rr, t, paint.on); if (paint.on && rr !== paint.lastRow) preview(paint.inst, rr); paint.lastRow = rr; }
  });
  const endPaint = () => { if (paint) { paint = null; drawBars(); autosave(); } };
  $('grid').addEventListener('pointerup', endPaint);
  $('grid').addEventListener('pointercancel', endPaint);
  $('grid').addEventListener('contextmenu', e => e.preventDefault());

  // ---------- controls ----------
  $('bPlay').onclick = () => { if (play.on && play.mode === 'song') stopPlay(); else startPlay('song'); };
  $('bLoop').onclick = () => { if (play.on && play.mode === 'bar') stopPlay(); else startPlay('bar'); };
  $('bStop').onclick = () => stopPlay();
  // floating ▶/■ (shows when the big Play button is scrolled away, e.g. while drawing notes on a phone)
  $('fab').onclick = () => { if (play.on) stopPlay(); else startPlay('song'); };
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { $('fab').hidden = es[0].isIntersecting; }).observe($('bPlay'));
  $('sBpm').oninput = () => { song.bpm = Number($('sBpm').value); $('vBpm').textContent = song.bpm; autosave(); };
  $('sSwing').oninput = () => { song.swing = Number($('sSwing').value); $('vSwing').textContent = song.swing + '%'; autosave(); };
  $('sKey').onchange = () => { song.key = Number($('sKey').value); drawGrid(); autosave(); preview('m', 0); };
  $('sScale').onchange = () => { song.scale = $('sScale').value; drawGrid(); autosave(); };
  $('sLen').onchange = () => { song.len = Number($('sLen').value); if (play.bar >= song.len) play.bar = 0; drawBars(); autosave(); };
  $('bars').addEventListener('click', e => {
    const b = e.target.closest('button[data-bar]'); if (!b) return;
    view.bar = Number(b.dataset.bar); drawBars(); drawGrid();
  });
  // tabs: tap = show, long-press = mute
  let lpT = 0, lpDone = false;
  $('tabs').addEventListener('pointerdown', e => {
    const b = e.target.closest('button[data-inst]'); if (!b) return;
    lpDone = false; clearTimeout(lpT);
    lpT = setTimeout(() => {
      lpDone = true; const k = b.dataset.inst; mute[k] = !mute[k];
      const part = T(INSTS.find(x => x[0] === k)[1]);
      toast(T(mute[k] ? 'cm.muted' : 'cm.unmuted', { part })); drawTabs();
    }, 550);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => $('tabs').addEventListener(ev, () => clearTimeout(lpT)));
  $('tabs').addEventListener('contextmenu', e => e.preventDefault());
  $('tabs').addEventListener('click', e => {
    const b = e.target.closest('button[data-inst]'); if (!b) return;
    if (lpDone) { lpDone = false; return; }
    view.inst = b.dataset.inst; drawTabs(); drawGrid();
  });
  $('instRow').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.lead != null) { song.lead = Number(b.dataset.lead); preview('m', 4); }
    if (b.dataset.bass != null) { song.bass = Number(b.dataset.bass); preview('b', 0); }
    drawTabs(); autosave();
  });
  $('tCopy').onclick = () => { clip = cloneBar(song.bars[view.bar]); toast(T('cm.copiedBar', { n: view.bar + 1 })); };
  $('tPaste').onclick = () => {
    if (!clip) return toast(T('cm.nothingCopied'));
    remember(); song.bars[view.bar] = cloneBar(clip); drawBars(); drawGrid(); autosave(); toast(T('cm.pasted'));
  };
  $('tPasteAll').onclick = () => {
    if (!clip) return toast(T('cm.nothingCopied'));
    remember(); for (let i = 0; i < song.len; i++) song.bars[i] = cloneBar(clip); drawBars(); drawGrid(); autosave(); toast(T('cm.pastedAll'));
  };
  $('tClear').onclick = () => {
    remember(); const b = song.bars[view.bar];
    if (view.inst === 'd') b.d.fill(0); else if (view.inst === 'b') b.b.fill(0); else b.m.fill(0);
    drawBars(); drawGrid(); autosave(); toast(T('cm.cleared'));
  };
  $('tUndo').onclick = () => {
    const s = undoStack.pop(); if (!s) return toast(T('cm.nothingUndo'));
    song = normalize(JSON.parse(s)); drawAll(); autosave();
  };
  addEventListener('keydown', e => {
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); if (play.on) stopPlay(); else startPlay('song'); }
    else if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); $('tUndo').click(); }
    else if (e.key >= '1' && e.key <= '8') { view.bar = Number(e.key) - 1; drawBars(); drawGrid(); }
  });

  // ---------- songs ----------
  function loadSong(s, msgKey) {
    stopPlay(); remember();
    song = normalize(s); view.bar = 0; drawAll(); autosave();
    if (msgKey) toast(T(msgKey, { name: song.name || T('cm.untitled') }));
  }
  function drawExamples() {
    $('examples').innerHTML = (window.VALPComposeSongs || []).map((s, i) =>
      `<button type="button" data-ex="${i}">${s.ico} ${esc(L.pick({ en: s.en, ko: s.ko, vi: s.vi }))}<small>${esc(L.pick(s.sub))} · ${s.bpm} BPM</small></button>`).join('');
  }
  $('examples').addEventListener('click', e => {
    const b = e.target.closest('button[data-ex]'); if (!b) return;
    loadSong(fromText(window.VALPComposeSongs[Number(b.dataset.ex)]), 'cm.loaded');
    startPlay('song');
  });
  const readList = () => { try { const a = JSON.parse(localStorage.getItem(LIST_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const writeList = a => { try { localStorage.setItem(LIST_KEY, JSON.stringify(a)); } catch (e) { /* private mode */ } };
  let delAsk = -1;
  function drawMine() {
    const list = readList();
    $('mine').innerHTML = list.length ? list.map((s, i) =>
      `<div class="it"><span>🎵 ${esc(s.name)}</span><button class="btn small ghost" type="button" data-open="${i}">${esc(T('cm.open'))}</button><button class="btn small ${delAsk === i ? 'red' : 'ghost'}" type="button" data-del="${i}" title="${esc(T('cm.delAsk'))}">${esc(T('cm.del'))}</button></div>`).join('')
      : `<div class="hint">${esc(T('cm.noSongs'))}</div>`;
  }
  $('mine').addEventListener('click', e => {
    const o = e.target.closest('[data-open]'), d = e.target.closest('[data-del]');
    const list = readList();
    if (o) { const s = decode(list[Number(o.dataset.open)] && list[Number(o.dataset.open)].code); if (s) loadSong(s, 'cm.loaded'); else toast(T('cm.badCode')); }
    if (d) {
      const i = Number(d.dataset.del);
      if (delAsk !== i) { delAsk = i; drawMine(); toast(T('cm.delAsk')); return; }
      list.splice(i, 1); writeList(list); delAsk = -1; drawMine();
    }
  });
  $('songName').oninput = () => { song.name = $('songName').value.slice(0, 24); autosave(); };
  $('bSave').onclick = () => {
    if (!song.name.trim()) { song.name = T('cm.untitled'); $('songName').value = song.name; }
    const list = readList(), code = encode(song), i = list.findIndex(s => s.name === song.name);
    if (i >= 0) list[i] = { name: song.name, code, t: Date.now() };
    else { if (list.length >= MAX_SAVED) return toast(T('cm.full')); list.unshift({ name: song.name, code, t: Date.now() }); }
    writeList(list); delAsk = -1; drawMine(); autosave(); toast(T('cm.saved', { name: song.name }));
  };
  $('bNew').onclick = () => { loadSong(newSong(), null); toast(T('cm.newDone')); };

  // ---------- share ----------
  function copyText(s) {
    const ok = () => toast(T('cm.copied'));
    const fallback = () => {
      $('codeBox').value = s; $('codeBox').select();
      let done = false; try { done = document.execCommand('copy'); } catch (e) { done = false; }
      if (done) ok(); else toast(T('cm.copyFail'));
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(ok, fallback); else fallback();
  }
  const shareUrl = () => location.href.split('#')[0].split('?')[0] + '#s=' + encode(song);
  $('bLink').onclick = () => {
    const name = song.name || T('cm.untitled');
    copyText('🎼 ' + name + ' — VALP Music Maker\n' + shareUrl());
  };
  $('bCode').onclick = () => copyText(encode(song));
  $('bLoadCode').onclick = () => { const s = decode($('codeBox').value); if (s) { loadSong(s, 'cm.loaded'); $('codeBox').value = ''; } else toast(T('cm.badCode')); };

  // ---------- sound file (WAV) ----------
  function wavBlob(buf) {
    const ch = buf.numberOfChannels, n = buf.length, sr = buf.sampleRate, data = new DataView(new ArrayBuffer(44 + n * ch * 2));
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) data.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); data.setUint32(4, 36 + n * ch * 2, true); ws(8, 'WAVE'); ws(12, 'fmt ');
    data.setUint32(16, 16, true); data.setUint16(20, 1, true); data.setUint16(22, ch, true); data.setUint32(24, sr, true);
    data.setUint32(28, sr * ch * 2, true); data.setUint16(32, ch * 2, true); data.setUint16(34, 16, true); ws(36, 'data'); data.setUint32(40, n * ch * 2, true);
    const chans = []; for (let c = 0; c < ch; c++) chans.push(buf.getChannelData(c));
    let o = 44;
    for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++) { const v = Math.max(-1, Math.min(1, chans[c][i])); data.setInt16(o, v < 0 ? v * 0x8000 : v * 0x7fff, true); o += 2; }
    return new Blob([data], { type: 'audio/wav' });
  }
  let rendering = false;
  async function renderWav() {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OAC || rendering) { if (!OAC) toast(T('cm.renderFail')); return; }
    rendering = true; toast(T('cm.rendering'));
    try {
      const sd = stepTime(song), loops = song.len < 4 ? Math.ceil(4 / song.len) : 1, steps = song.len * STEPS * loops;
      const sr = 44100, dur = steps * sd + 1.5, c = new OAC(1, Math.ceil(sr * dur), sr), out = mixer(c, c.destination);
      for (let i = 0; i < steps; i++) {
        const bar = Math.floor(i / STEPS) % song.len, st = i % STEPS;
        playStep(c, out, song, bar, st, 0.05 + i * sd + swingOff(song, st), sd, mute);
      }
      const buf = await c.startRendering();
      const a = document.createElement('a'), url = URL.createObjectURL(wavBlob(buf));
      a.href = url; a.download = (song.name || 'valp-song').replace(/[\\/:*?"<>|]+/g, '_') + '.wav';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000);
      toast(T('cm.renderDone'));
    } catch (e) { console.warn('compose: wav failed', e); toast(T('cm.renderFail')); }
    rendering = false;
  }
  $('bWav').onclick = renderWav;

  // ---------- toast ----------
  let toastT = 0;
  function toast(s) { const t = $('toast'); t.textContent = s; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2600); }

  // ---------- start ----------
  // Opening a friend's link replaces the song on screen. If you had made something, keep it in 💾 My songs first.
  function keepOldDraft() {
    let old = null, code = null;
    try { code = localStorage.getItem(NOW_KEY); old = decode(code); } catch (e) { old = null; }
    if (!old || !old.bars.some(b => b.d.some(Boolean) || b.b.some(Boolean) || b.m.some(Boolean))) return;
    const list = readList();
    if (list.some(s => s.code === code || s.from === code) || list.length >= MAX_SAVED) return;
    // the example song that opens on a first visit is not "yours"
    const ex = (window.VALPComposeSongs || []).some(x => encode(Object.assign(fromText(x), { name: old.name })) === code);
    if (ex) return;
    const name = ((old.name || T('cm.untitled')) + ' ' + T('cm.keptSuffix')).slice(0, 24);
    old.name = name;
    list.unshift({ name, code: encode(old), from: code, t: Date.now() }); writeList(list);
    setTimeout(() => toast(T('cm.kept', { name })), 3200);
  }
  function start() {
    const m = (location.hash + '&' + location.search).match(/[#&?]s=(VM1-[A-Za-z0-9_-]+)/);
    const shared = m && decode(m[1]);
    if (shared) {
      keepOldDraft();
      song = shared; autosave();
      try { history.replaceState(null, '', location.pathname); } catch (e) { /* file:// */ }
      setTimeout(() => toast(T('cm.fromLink', { name: song.name || T('cm.untitled') })), 300);
    } else {
      let saved = null; try { saved = decode(localStorage.getItem(NOW_KEY)); } catch (e) { saved = null; }
      song = saved || fromText(window.VALPComposeSongs[0]);
    }
    drawExamples(); drawAll();
  }
  L.apply && L.apply();
  if (L.onChange) L.onChange(() => { drawExamples(); drawAll(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && play.on) stopPlay(); });
  start();

  window.__compose = { get song() { return song; }, encode, decode, fromText, play: startPlay, stop: stopPlay, state: play, view };
})();
