// VALP Town - Rhythm Tap (2026-12-20, DJ stage update)
//   Notes fall down the lanes; hit them when they reach the line, in time with the music.
//   4 keys (D F J K) or 5 keys (D F Space J K, the wide middle lane is the "BOOM" lane for your thumbs),
//   the standard PC rhythm game row. Settings can switch to keys side by side (F G H J / D F G H J): 'valp_rhythm_lay' = 'wide' | 'near'.
//   Two kinds of songs:
//     - VALP originals, synthesised live with Web Audio (no files). Charts come from the same melody and drums.
//     - Real songs (js/rhythm_songs.js) that play in YouTube's own visible player. Notes follow the video's clock.
//       Nobody can chart a song the game cannot hear, so players make charts: "🎙 Make a chart" lets you tap the beat
//       (the game then builds Auto charts) or tap the melody on the lanes (your own chart, copyable as a code).
//   Score: up to 1,000,000 (Perfect 100 %, Great 70 %, Good 40 %). Best scores stay on this device:
//   localStorage 'valp_best_rhythm' (best of all songs, read by the arcade hub), 'valp_rhythm_scores' (each chart),
//   'valp_rhythm_my' (beats and charts you made for real songs), 'valp_rhythm_keys' (4 or 5).
(() => {
  const $ = id => document.getElementById(id);
  const T = (k, v) => VALPLang.t(k, v);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ================== texts ==================
  // Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
  VALPLang.add({ vi: {
      'rh.title': '🥁 Gõ Theo Nhịp', 'rh.intro': 'Gõ các nốt khi chúng chạm vạch, theo đúng nhịp nhạc!',
      'rh.settings': 'Cài đặt', 'rh.speed': 'Tốc độ nốt', 'rh.offset': 'Lệch thời gian', 'rh.tick': 'Tiếng gõ', 'rh.ks': 'Âm phím', 'rh.ksHint': 'Bài 🎹: giai điệu chỉ vang lên khi bạn gõ trúng nốt.', 'rh.keys': 'Phím',
      'rh.keys4': '4 phím', 'rh.keys5': '5 phím',
      'rh.layNear': 'Sát nhau: {k}', 'rh.layWide': 'Chuẩn: {k}', 'rh.layCustom': 'Phím của tôi: {k}',
      'rh.ckHint': 'Chạm vào một làn rồi bấm phím bạn muốn. Phím đã dùng ở làn khác sẽ đổi chỗ.', 'rh.ckWait': 'Bấm phím cho làn {n} (Esc = hủy)', 'rh.ckBlocked': 'Không dùng được phím {k} (dành cho tạm dừng / tốc độ).', 'rh.ckReset': '↺ Về D F J K', 'rh.spaceKey': 'Space',
      'rh.offsetHint': 'Dùng tai nghe Bluetooth? Sau một bài hãy bấm "Chỉnh nhịp cho tôi".',
      'rh.how': 'Cách chơi', 'rh.howText': 'Đặt ngón tay lên hàng phím giữa như các game nhịp điệu trên PC. <b>4 phím</b>: D F J K (hoặc phím mũi tên). <b>5 phím</b>: D F <b>Space</b> J K, làn vàng rộng ở giữa là làn BOOM cho ngón cái. Muốn các phím sát nhau (F G H J) thì đổi trong Cài đặt. Điện thoại: chạm vào các làn. <b>Esc</b> = tạm dừng.<br>Gõ nốt khi nốt chạm vạch. <b>Nốt dài</b>: giữ cho đến khi đuôi nốt chạm vạch. Combo dài làm đầy thanh groove, và full combo được ⭐.',
      'rh.back': '⬅ Về làng', 'rh.credit': 'Tất cả bài hát là nhạc gốc của Làng VALP, được viết và tổng hợp bằng code cho trò chơi này.',
      'rh.paused': '⏸ Tạm dừng', 'rh.resume': '▶ Chơi tiếp', 'rh.restart': '⟳ Chơi lại', 'rh.songs': '☰ Bài hát', 'rh.again': '⟳ Chơi lại',
      'rh.easy': 'Dễ', 'rh.normal': 'Thường', 'rh.hard': 'Khó', 'rh.insane': 'Điên rồ', 'rh.notes': '{n} nốt', 'rh.best': 'Kỷ lục {s}',
      'rh.perfect': 'Hoàn hảo', 'rh.great': 'Tuyệt', 'rh.good': 'Tốt', 'rh.miss': 'Trượt', 'rh.maxCombo': 'Combo cao nhất', 'rh.score': 'Điểm',
      'rh.newBest': '🎉 Kỷ lục mới!', 'rh.fc': '⭐ Full combo!', 'rh.ap': '🌟 Hoàn hảo tất cả!',
      'rh.avg': 'Trung bình bạn gõ {dir} {ms} ms.', 'rh.early': 'sớm', 'rh.late': 'muộn', 'rh.onTime': 'Bạn gõ rất đúng nhịp!',
      'rh.fix': '🎧 Chỉnh nhịp cho tôi ({ms} ms)', 'rh.fixed': 'Đã đặt lệch thời gian {ms} ms. Thử lại nhé!',
      'rh.ready': 'Chuẩn bị...', 'rh.on': 'BẬT', 'rh.off': 'TẮT', 'rh.EARLY': 'SỚM', 'rh.LATE': 'MUỘN', 'rh.combo': 'COMBO',
      'rh.tapStart': 'Chạm để bật nhạc',
      'rh.keysMenu': '⌨️ ↑ ↓ chọn bài (phát thử) · ← → độ khó · Enter = bắt đầu · R = bảng xếp hạng', 'rh.tabOrig': '🎹 Nhạc gốc VALP', 'rh.tabReal': '🎤 Bài hát thật', 'rh.realIntro': 'Các bài này phát trong video YouTube của chính tác giả (có thể có quảng cáo trước). Chạm vào tên bài để mở bản gốc.',
      'rh.orig': 'Bài gốc ↗', 'rh.auto': 'Tự động', 'rh.mine': 'Bản của tôi', 'rh.official': 'Chính thức',
      'rh.noChart': 'Chưa có bản nốt. Bấm 🎙 Tạo bản nốt và gõ theo nhịp một lần: bản Tự động sẽ xuất hiện.',
      'rh.make': '🎙 Tạo bản nốt', 'rh.copy': '📋 Sao chép mã bản nốt', 'rh.copied': 'Đã sao chép! Gửi mã này cho Harry hoặc dán vào js/rhythm_songs.js.',
      'rh.copyHere': 'Sao chép mã này:', 'rh.bpm': '{bpm} BPM',
      'rh.recTitle': '🎙 Tạo bản nốt', 'rh.recIntro': 'Bài hát phát từ đầu. Chọn cách gõ:',
      'rh.recBeat': '🥁 Gõ theo nhịp', 'rh.recBeatTxt': 'Nhấn phím bất kỳ (hoặc chạm màn hình) ở mỗi nhịp, như vỗ tay theo. 16 nhịp là đủ; trò chơi sẽ tìm tempo và tạo bản Tự động.',
      'rh.recNotes': '🎹 Gõ theo giai điệu', 'rh.recNotesTxt': 'Gõ các làn theo giọng hát và tiếng trống. Nếu bạn đã gõ nhịp trước đó, các nốt sẽ khớp theo nhịp.',
      'rh.recCancel': 'Hủy',
      'rh.recBeatHud': '🥁 Gõ mỗi nhịp · {n} nhịp', 'rh.recNoteHud': '🎹 Đang ghi · {n} nốt', 'rh.stop': '⏹ Xong',
      'rh.recDone': '🎙 Đã lưu!', 'rh.recBeatRes': 'Tìm được tempo: {bpm} BPM ({n} nhịp). Bản Tự động đã sẵn sàng.',
      'rh.recBeatBad': 'Chỉ có {n} nhịp, hoặc nhịp không đều. Hãy gõ ít nhất 8 nhịp đều và thử lại.',
      'rh.recNoteRes': 'Đã lưu {n} nốt làm bản nốt của bạn.', 'rh.recSnap': 'Các nốt đã được khớp theo nhịp ({bpm} BPM).',
      'rh.playMine': '▶ Chơi bản của tôi', 'rh.again2': '🎙 Ghi lại',
      'rh.waitVid': 'Đang mở video...', 'rh.waitVid2': 'Nếu không có gì phát, hãy bấm ▶ trên video. Có thể có quảng cáo trước: các nốt sẽ đợi bài hát.',
      'rh.ytFail': 'Không tải được trình phát YouTube. Kiểm tra kết nối mạng và thử lại.',
      'rh.loading': '🎵 Đang tải bài hát...', 'rh.loadFail': 'Không tải được bài hát. Kiểm tra kết nối mạng và thử lại.',
      'rh.groove': 'GROOVE', 'rh.fever': 'FEVER!', 'rh.clickGame': '⌨️ Nhấp vào sân khấu để dùng phím',
      'rh.mods': 'Hiệu ứng', 'rh.lanesMod': 'Làn', 'rh.vision': 'Nốt', 'rh.modOff': 'Bình thường', 'rh.mirror': 'Gương', 'rh.random': 'Ngẫu nhiên',
      'rh.hidden': 'Ẩn', 'rh.sudden': 'Bất ngờ', 'rh.modsHint': 'Gương đảo ngược các làn, Ngẫu nhiên xáo trộn chúng. Nốt Ẩn biến mất trước vạch, nốt Bất ngờ hiện ra muộn. Khi đang chơi: <b>1</b> / <b>2</b> = nốt chậm hơn / nhanh hơn.',
      'rh.speedNow': 'Tốc độ {s}',
      'rh.rank': '🏆 Xếp hạng', 'rh.rankTitle': '🏆 Xếp hạng · {song}', 'rh.rankEmpty': 'Chưa có kỷ lục. Hãy là người đầu tiên!',
      'rh.rankNotReady': 'Bảng xếp hạng sẽ mở sau khi thủ lĩnh cài đặt xong máy chủ.', 'rh.rankOffline': 'Không tải được bảng xếp hạng (mất mạng?).',
      'rh.rankLogin': 'Đăng nhập bằng tài khoản thành viên để điểm cao nhất của bạn lên bảng xếp hạng.', 'rh.rankYou': '🏆 Bạn đứng hạng #{n} ở bản nốt này!', 'rh.close': 'Đóng'
    } });
  VALPLang.add({
    en: {
      'rh.title': '🥁 Rhythm Tap', 'rh.intro': 'Hit the notes when they reach the line, in time with the music!',
      'rh.settings': 'Settings', 'rh.speed': 'Note speed', 'rh.offset': 'Timing offset', 'rh.tick': 'Tap sound', 'rh.ks': 'Key sounds', 'rh.ksHint': '🎹 songs: the melody plays only when you hit its notes.', 'rh.keys': 'Keys',
      'rh.keys4': '4 keys', 'rh.keys5': '5 keys',
      'rh.layNear': 'Side by side: {k}', 'rh.layWide': 'Standard: {k}', 'rh.layCustom': 'My keys: {k}',
      'rh.ckHint': 'Tap a lane, then press the key you want. A key used by another lane swaps places.', 'rh.ckWait': 'Press the key for lane {n} (Esc = cancel)', 'rh.ckBlocked': '{k} can\'t be used (it pauses or changes speed).', 'rh.ckReset': '↺ Back to D F J K', 'rh.spaceKey': 'Space',
      'rh.offsetHint': 'Bluetooth earphones? Use "Fix my timing" after a song.',
      'rh.how': 'How to play', 'rh.howText': 'Rest your fingers on the home row, like PC rhythm games. <b>4 keys</b>: D F J K (or arrows). <b>5 keys</b>: D F <b>Space</b> J K, the wide gold lane in the middle is the BOOM lane for your thumbs. Want all keys side by side (F G H J)? Switch it in Settings. Phone: tap the lanes. <b>Esc</b> = pause.<br>Hit the notes as they touch the line. <b>Long notes</b>: keep holding until the tail reaches the line. Long combos fill the groove gauge, and a full combo gets a ⭐.',
      'rh.back': '⬅ Back to town', 'rh.credit': 'All the songs are VALP Town originals, written and synthesised in code for this game.',
      'rh.paused': '⏸ Paused', 'rh.resume': '▶ Continue', 'rh.restart': '⟳ Restart', 'rh.songs': '☰ Songs', 'rh.again': '⟳ Play again',
      'rh.easy': 'Easy', 'rh.normal': 'Normal', 'rh.hard': 'Hard', 'rh.insane': 'Insane', 'rh.notes': '{n} notes', 'rh.best': 'Best {s}',
      'rh.perfect': 'Perfect', 'rh.great': 'Great', 'rh.good': 'Good', 'rh.miss': 'Miss', 'rh.maxCombo': 'Max combo', 'rh.score': 'Score',
      'rh.newBest': '🎉 New best!', 'rh.fc': '⭐ Full combo!', 'rh.ap': '🌟 All perfect!',
      'rh.avg': 'Your taps were {ms} ms {dir} on average.', 'rh.early': 'early', 'rh.late': 'late', 'rh.onTime': 'Your taps were right on time!',
      'rh.fix': '🎧 Fix my timing ({ms} ms)', 'rh.fixed': 'Timing offset set to {ms} ms. Try again!',
      'rh.ready': 'Get ready...', 'rh.on': 'ON', 'rh.off': 'OFF', 'rh.EARLY': 'EARLY', 'rh.LATE': 'LATE', 'rh.combo': 'COMBO',
      'rh.tapStart': 'Tap to start the music',
      'rh.keysMenu': '⌨️ ↑ ↓ choose a song (plays a preview) · ← → difficulty · Enter = start · R = ranking', 'rh.tabOrig': '🎹 VALP originals', 'rh.tabReal': '🎤 Real songs', 'rh.realIntro': 'These songs play in the creator\'s own YouTube video (it may start with an ad). Tap a title to open the original.',
      'rh.orig': 'Original song ↗', 'rh.auto': 'Auto', 'rh.mine': 'My chart', 'rh.official': 'Official',
      'rh.noChart': 'No chart yet. Press 🎙 Make a chart and tap the beat once: then Auto charts appear.',
      'rh.make': '🎙 Make a chart', 'rh.copy': '📋 Copy chart code', 'rh.copied': 'Copied! Send this code to Harry or paste it in js/rhythm_songs.js.',
      'rh.copyHere': 'Copy this code:', 'rh.bpm': '{bpm} BPM',
      'rh.recTitle': '🎙 Make a chart', 'rh.recIntro': 'The song plays from the start. Choose what to tap:',
      'rh.recBeat': '🥁 Tap the beat', 'rh.recBeatTxt': 'Press any key (or tap the screen) on every beat, like clapping along. 16 beats are enough; the game finds the tempo and makes Auto charts.',
      'rh.recNotes': '🎹 Tap the melody', 'rh.recNotesTxt': 'Play the lanes along with the singing and the drums. If you tapped the beat before, your notes snap to it.',
      'rh.recCancel': 'Cancel',
      'rh.recBeatHud': '🥁 Tap every beat · {n} beats', 'rh.recNoteHud': '🎹 Recording · {n} notes', 'rh.stop': '⏹ Done',
      'rh.recDone': '🎙 Saved!', 'rh.recBeatRes': 'Tempo found: {bpm} BPM ({n} beats). Auto charts are ready.',
      'rh.recBeatBad': 'Only {n} beats, or they were uneven. Tap at least 8 steady beats and try again.',
      'rh.recNoteRes': '{n} notes saved as your chart.', 'rh.recSnap': 'Notes were snapped to the beat ({bpm} BPM).',
      'rh.playMine': '▶ Play my chart', 'rh.again2': '🎙 Record again',
      'rh.waitVid': 'Starting the video...', 'rh.waitVid2': 'If nothing plays, press ▶ on the video. An ad may play first: the notes wait for the song.',
      'rh.ytFail': 'The YouTube player could not load. Check the internet connection and try again.',
      'rh.loading': '🎵 Loading the song...', 'rh.loadFail': 'The song could not load. Check the internet connection and try again.',
      'rh.groove': 'GROOVE', 'rh.fever': 'FEVER!', 'rh.clickGame': '⌨️ Click the stage so the keys work',
      'rh.mods': 'Effects', 'rh.lanesMod': 'Lanes', 'rh.vision': 'Notes', 'rh.modOff': 'Normal', 'rh.mirror': 'Mirror', 'rh.random': 'Random',
      'rh.hidden': 'Hidden', 'rh.sudden': 'Sudden', 'rh.modsHint': 'Mirror flips the lanes, Random shuffles them. Hidden notes vanish before the line, Sudden notes appear late. While playing: <b>1</b> / <b>2</b> = slower / faster notes.',
      'rh.speedNow': 'Speed {s}',
      'rh.rank': '🏆 Ranking', 'rh.rankTitle': '🏆 Ranking · {song}', 'rh.rankEmpty': 'No records yet. Be the first!',
      'rh.rankNotReady': 'The ranking opens after a leader finishes the server setup.', 'rh.rankOffline': 'The ranking could not load (offline?).',
      'rh.rankLogin': 'Log in as a member and your best score goes on the ranking.', 'rh.rankYou': '🏆 You are #{n} on this chart!', 'rh.close': 'Close'
    },
    ko: {
      'rh.title': '🥁 리듬 탭', 'rh.intro': '노트가 선에 닿을 때 음악에 맞춰 치세요!',
      'rh.settings': '설정', 'rh.speed': '노트 속도', 'rh.offset': '타이밍 보정', 'rh.tick': '탭 소리', 'rh.ks': '키음', 'rh.ksHint': '🎹 표시 곡: 노트를 쳐야 멜로디가 나와요. 놓치면 그 부분이 비어요.', 'rh.keys': '키',
      'rh.keys4': '4키', 'rh.keys5': '5키',
      'rh.layNear': '가운데 붙여서: {k}', 'rh.layWide': '표준: {k}', 'rh.layCustom': '내 키: {k}',
      'rh.ckHint': '줄을 누르고 원하는 키를 누르세요. 다른 줄이 쓰던 키면 서로 자리를 바꿔요.', 'rh.ckWait': '{n}번 줄에 쓸 키를 누르세요 (Esc = 취소)', 'rh.ckBlocked': '{k} 키는 쓸 수 없어요 (일시정지 / 속도 키).', 'rh.ckReset': '↺ D F J K로 되돌리기', 'rh.spaceKey': '스페이스',
      'rh.offsetHint': '블루투스 이어폰이면 곡이 끝난 뒤 "타이밍 맞추기"를 눌러 보세요.',
      'rh.how': '하는 법', 'rh.howText': 'PC 리듬 게임처럼 손가락을 가운데 줄 키에 올려요. <b>4키</b>: D F J K (또는 방향키). <b>5키</b>: D F <b>스페이스</b> J K, 가운데 넓은 금색 줄은 엄지로 치는 BOOM 줄이에요. 키를 가운데에 붙여 쓰고 싶으면 (F G H J) 설정에서 바꿔요. 폰: 줄을 탭. <b>Esc</b> = 일시정지.<br>노트가 선에 닿는 순간 누르세요. <b>롱노트</b>는 꼬리가 선에 닿을 때까지 꾹 누르고 있어야 해요. 콤보가 이어지면 그루브 게이지가 차오르고, 하나도 안 놓치면 ⭐ 풀콤보!',
      'rh.back': '⬅ 마을로 돌아가기', 'rh.credit': '모든 곡이 이 게임을 위해 코드로 작곡하고 합성한 VALP 타운 오리지널 곡이에요.',
      'rh.paused': '⏸ 일시정지', 'rh.resume': '▶ 계속하기', 'rh.restart': '⟳ 처음부터', 'rh.songs': '☰ 곡 고르기', 'rh.again': '⟳ 다시 하기',
      'rh.easy': '쉬움', 'rh.normal': '보통', 'rh.hard': '어려움', 'rh.insane': '인세인', 'rh.notes': '노트 {n}개', 'rh.best': '최고 {s}',
      'rh.perfect': '퍼펙트', 'rh.great': '그레이트', 'rh.good': '굿', 'rh.miss': '미스', 'rh.maxCombo': '최대 콤보', 'rh.score': '점수',
      'rh.newBest': '🎉 최고 기록!', 'rh.fc': '⭐ 풀콤보!', 'rh.ap': '🌟 올 퍼펙트!',
      'rh.avg': '평균적으로 {ms}ms {dir} 눌렀어요.', 'rh.early': '빨리', 'rh.late': '늦게', 'rh.onTime': '타이밍이 딱 맞았어요!',
      'rh.fix': '🎧 타이밍 맞추기 ({ms}ms)', 'rh.fixed': '타이밍 보정을 {ms}ms로 바꿨어요. 다시 해 보세요!',
      'rh.ready': '준비...', 'rh.on': '켜짐', 'rh.off': '꺼짐', 'rh.EARLY': '빠름', 'rh.LATE': '느림', 'rh.combo': '콤보',
      'rh.tapStart': '탭하면 음악이 시작돼요',
      'rh.keysMenu': '⌨️ ↑ ↓ 곡 고르기 (미리듣기) · ← → 난이도 · Enter = 시작 · R = 랭킹', 'rh.tabOrig': '🎹 VALP 오리지널', 'rh.tabReal': '🎤 진짜 노래', 'rh.realIntro': '만든 분의 YouTube 원곡 영상이 무대 옆에서 재생돼요 (광고가 먼저 나올 수 있어요). 제목을 누르면 원곡으로 가요.',
      'rh.orig': '원곡 ↗', 'rh.auto': '자동', 'rh.mine': '내 채보', 'rh.official': '공식',
      'rh.noChart': '아직 채보가 없어요. 🎙 채보 만들기에서 박자를 한 번 쳐 주면 자동 채보가 생겨요.',
      'rh.make': '🎙 채보 만들기', 'rh.copy': '📋 채보 코드 복사', 'rh.copied': '복사했어요! 이 코드를 Claude에게 보내 주면 공식 채보로 넣어 줘요.',
      'rh.copyHere': '이 코드를 복사하세요:', 'rh.bpm': '{bpm} BPM',
      'rh.recTitle': '🎙 채보 만들기', 'rh.recIntro': '노래가 처음부터 나와요. 무엇을 칠지 고르세요:',
      'rh.recBeat': '🥁 박자 치기', 'rh.recBeatTxt': '박수 치듯이 박자마다 아무 키나 누르세요 (폰은 화면 탭). 16번이면 충분해요. 게임이 빠르기를 찾아서 자동 채보를 만들어요.',
      'rh.recNotes': '🎹 멜로디 치기', 'rh.recNotesTxt': '노래와 드럼에 맞춰 줄을 치세요. 전에 박자를 쳐 두었다면 노트가 박자에 딱 맞게 정리돼요.',
      'rh.recCancel': '취소',
      'rh.recBeatHud': '🥁 박자마다 누르기 · {n}번', 'rh.recNoteHud': '🎹 녹음 중 · 노트 {n}개', 'rh.stop': '⏹ 끝',
      'rh.recDone': '🎙 저장했어요!', 'rh.recBeatRes': '빠르기를 찾았어요: {bpm} BPM (박자 {n}번). 자동 채보가 준비됐어요.',
      'rh.recBeatBad': '박자가 {n}번뿐이거나 고르지 않았어요. 일정하게 8번 이상 쳐서 다시 해 보세요.',
      'rh.recNoteRes': '노트 {n}개를 내 채보로 저장했어요.', 'rh.recSnap': '노트를 박자({bpm} BPM)에 맞춰 정리했어요.',
      'rh.playMine': '▶ 내 채보로 플레이', 'rh.again2': '🎙 다시 녹음',
      'rh.waitVid': '영상을 여는 중...', 'rh.waitVid2': '안 나오면 영상의 ▶를 눌러 주세요. 광고가 먼저 나오면 노트는 노래가 시작될 때까지 기다려요.',
      'rh.ytFail': 'YouTube 플레이어를 열 수 없어요. 인터넷 연결을 확인하고 다시 해 보세요.',
      'rh.loading': '🎵 곡을 불러오는 중...', 'rh.loadFail': '곡을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 해 보세요.',
      'rh.groove': '그루브', 'rh.fever': '피버!', 'rh.clickGame': '⌨️ 무대를 한 번 클릭해야 키가 먹혀요',
      'rh.mods': '이펙터', 'rh.lanesMod': '줄 배치', 'rh.vision': '노트 보기', 'rh.modOff': '기본', 'rh.mirror': '미러', 'rh.random': '랜덤',
      'rh.hidden': '히든', 'rh.sudden': '서든', 'rh.modsHint': '미러는 줄을 좌우로 뒤집고, 랜덤은 섞어요. 히든은 노트가 선 앞에서 사라지고, 서든은 늦게 나타나요. 플레이 중 <b>1</b> / <b>2</b> = 노트 느리게 / 빠르게.',
      'rh.speedNow': '속도 {s}',
      'rh.rank': '🏆 랭킹', 'rh.rankTitle': '🏆 랭킹 · {song}', 'rh.rankEmpty': '아직 기록이 없어요. 첫 번째가 되어 보세요!',
      'rh.rankNotReady': '운영진이 서버 설정을 마치면 랭킹이 열려요.', 'rh.rankOffline': '랭킹을 불러오지 못했어요 (인터넷 연결?).',
      'rh.rankLogin': '멤버로 로그인하면 최고 점수가 랭킹에 올라가요.', 'rh.rankYou': '🏆 이 채보 {n}위예요!', 'rh.close': '닫기'
    }
  });

  // ================== songs ==================
  // VALP originals: the song text is in js/rhythm_tracks.js, the sound in audio/rhythm/<id>.mp3 (tools/rhythm_render.mjs).
  // Free recorded songs (CC BY / CC0, js/rhythm_free.js): the sound file is the real recording, the notes come from
  //   tools/rhythm_analyze.py (song.audio). They always show the composer and the license (CC BY needs the credit).
  const SONGS = (window.VALP_RHYTHM_TRACKS || []).concat(window.VALP_RHYTHM_FREE || []).sort((a, b) => a.bpm - b.bpm);
  const DIFFS = ['easy', 'normal', 'hard', 'insane'];
  const DIFF_CLS = ['green', '', 'red', 'insane'];
  const diffsOf = s => s.diffs || DIFFS;                                 // a song can offer e.g. normal..insane only
  const nearDiff = (s, di) => { const ok = diffsOf(s).map(d => DIFFS.indexOf(d)); return ok.reduce((b, x) => Math.abs(x - di) < Math.abs(b - di) ? x : b, ok[0]); };
  const AUDIO_V = '20261221b';
  const FILE_LEAD = 0.05;                       // the first beat is 0.05 s into every rendered file
  const dataOf = s => s._data || (s._data = s.audio ? VALPMusic.fromAudio(s) : VALPMusic.build(s));
  const chartOf = (s, d, k) => VALPMusic.chart(s, dataOf(s), d, k);
  const levelOf = (s, d, k) => { const key = `${d}_${k}`; s._lv = s._lv || {}; return s._lv[key] || (s._lv[key] = VALPMusic.level(chartOf(s, d, k), s, d === 'insane' ? 20 : 15)); };
  const bufs = {};
  function loadSong(song) {
    if (bufs[song.id]) return bufs[song.id];
    const fromFile = fetch(`audio/rhythm/${song.id}.mp3?v=${AUDIO_V}`).then(r => { if (!r.ok) throw new Error('no file'); return r.arrayBuffer(); })
      .then(ab => new Promise((res, rej) => ac.decodeAudioData(ab, b => res({ buf: b, lead: song.audio ? song.audio.lead : FILE_LEAD }), rej)));
    bufs[song.id] = song.audio ? fromFile : fromFile.catch(() => VALPMusic.render(song, ac.sampleRate).then(r => ({ buf: r.buf, lead: r.lead })));
    bufs[song.id].catch(() => { delete bufs[song.id]; });
    return bufs[song.id];
  }
  // Key sounds (song.keysound): the backing track without the melody + the melody alone. If either is missing, play the normal file.
  const fetchBuf = url => fetch(`${url}?v=${AUDIO_V}`).then(r => { if (!r.ok) throw new Error('no file'); return r.arrayBuffer(); })
    .then(ab => new Promise((res, rej) => ac.decodeAudioData(ab, res, rej)));
  //   song.stems: which instruments have their own file (default just the melody, 'lead'); the rest is in <id>_bg.mp3
  function loadKs(song) {
    const k = song.id + '#ks', stems = song.stems || ['lead'];
    if (!bufs[k]) {
      bufs[k] = Promise.all([fetchBuf(`audio/rhythm/${song.id}_bg.mp3`), ...stems.map(x => fetchBuf(`audio/rhythm/${song.id}_${x}.mp3`))])
        .then(([bg, ...st]) => ({ buf: bg, stemBufs: Object.fromEntries(stems.map((x, i) => [x, st[i]])), lead: FILE_LEAD }));
      bufs[k].catch(() => { delete bufs[k]; });
    }
    return bufs[k].catch(() => loadSong(song));
  }
  // Recorded songs with AI-split parts (song.stems, made by tools/rhythm_free_build.py with Demucs): _bg (bass + rest) always plays,
  //   drum notes play their piece of _drums, all other notes their piece of _other. Missed notes leave a hole, like real key sounds.
  function loadStems(song) {
    const k = song.id + '#st';
    if (!bufs[k]) {
      bufs[k] = Promise.all(['bg', 'drums', 'other'].map(x => fetchBuf(`audio/rhythm/${song.id}_${x}.mp3`)))
        .then(([bg, d, o]) => ({ buf: bg, stems: { d, o }, lead: song.audio.lead }));
      bufs[k].catch(() => { delete bufs[k]; });
    }
    return bufs[k].catch(() => loadSong(song));
  }
  function stemSegments(notes) {
    for (const g of ['d', 'o']) {
      const list = notes.filter(n => (n.sg = n.snd && n.snd.k ? 'd' : 'o') === g).sort((a, b) => a.time - b.time);
      for (let i = 0, j = 0; i < list.length; i = j) {
        while (j < list.length && list[j].time - list[i].time < 0.01) j++;           // notes at the same time share one piece
        const end = Math.min(j < list.length ? list[j].time - 0.02 : list[i].time + 3, list[i].time + 4);
        for (let q = i; q < j; q++) list[q].ksEnd = end;
      }
    }
  }
  // every note owns the piece of its instrument from its own time to that instrument's next note (so on easier charts one note may play a few)
  const ksOf = n => n.ks || (n.mel ? 'lead' : null);
  function ksSegments(notes) {
    const by = {};
    for (const n of notes) { const k = ksOf(n); if (k) (by[k] = by[k] || []).push(n); }
    for (const list of Object.values(by)) {
      list.sort((a, b) => a.time - b.time);
      list.forEach((n, i) => { n.ksEnd = Math.min(i + 1 < list.length ? list[i + 1].time - 0.02 : n.time + 3, n.time + 4); });
    }
    return Object.keys(by);
  }
  function playKs(n) {
    const buf = G && (G.stems ? G.stems[n.sg] : G.stemBufs && G.stemBufs[ksOf(n)]);
    if (!buf || !G.out || n.ksPlayed) return;
    if (G.stems && G.notes.some(m => m !== n && m.ksPlayed && m.sg === n.sg && Math.abs(m.time - n.time) < 0.01)) { n.ksPlayed = true; return; }   // a chord plays its piece once
    n.ksPlayed = true;
    const s0 = n.time - 0.03, s1 = Math.max(n.ksEnd || n.time + 0.5, (n.end || 0) + 0.1);
    const when = Math.max(ac.currentTime + 0.005, G.start + s0), endAt = G.start + s1;
    if (endAt - when < 0.03) return;
    const src = ac.createBufferSource(), g = ac.createGain();
    src.buffer = buf; src.connect(g); g.connect(G.out);
    const late = when > G.start + s0 + 0.01;
    g.gain.setValueAtTime(late ? 0.0001 : 1, when); if (late) g.gain.exponentialRampToValueAtTime(1, when + 0.012);
    g.gain.setValueAtTime(1, endAt); g.gain.linearRampToValueAtTime(0.0001, endAt + 0.08);
    src.start(when, Math.max(0, G.leadOff + (when - G.start)), endAt + 0.09 - when);
  }

  // ================== sound (Web Audio) ==================
  let ac = null, master = null, analyser = null, fftData = null;
  function audio() {
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ac = new C();
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function newMaster() {
    if (master) { try { master.disconnect(); } catch (e) { /* ignore */ } }
    master = ac.createGain(); master.gain.value = 0.9;
    if (!analyser) { analyser = ac.createAnalyser(); analyser.fftSize = 128; analyser.smoothingTimeConstant = 0.75; fftData = new Uint8Array(analyser.frequencyBinCount); analyser.connect(ac.destination); }
    master.connect(analyser);
    return master;
  }
  function env(g, t, a, peak, dec, end = 0.0001) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(end, t + a + dec);
  }
  function osc(type, f, t, dur, out) { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.connect(out); o.start(t); o.stop(t + dur + 0.05); return o; }
  const SYN = {
    tick(t, o, lane) { const g = ac.createGain(); g.connect(o); env(g, t, 0.001, 0.1, 0.05); osc('sine', [1320, 1480, 990, 1660, 1760][lane] || 1320, t, 0.07, g); }
  };



  // ================== real songs (YouTube) ==================
  // Only songs whose creators said yes are switched on (enabled: true in js/rhythm_songs.js).
  const YTS = (window.VALP_RHYTHM_YT || []).filter(s => s.enabled && /^[\w-]{11}$/.test(s.yt));
  const myAll = () => store.get('valp_rhythm_my', {});
  const mySong = id => myAll()[id] || {};
  function saveMy(id, patch) { const all = myAll(); all[id] = Object.assign(all[id] || {}, patch); store.set('valp_rhythm_my', all); }
  const gridOf = s => s.grid || mySong(s.id).grid || null;

  // Tempo from tapped beats: line fit of (beat number, time). Needs 8+ steady taps.
  function gridFrom(beats) {
    if (beats.length < 8) return null;
    const b = beats.slice().sort((x, y) => x - y), iv = [];
    for (let i = 1; i < b.length; i++) iv.push(b[i] - b[i - 1]);
    const med = iv.slice().sort((x, y) => x - y)[iv.length >> 1];
    if (!(med > 0.25 && med < 1.5)) return null;
    const ks = b.map(t => Math.round((t - b[0]) / med));
    const n = b.length, sk = ks.reduce((a, k) => a + k, 0), st = b.reduce((a, t) => a + t, 0);
    const skk = ks.reduce((a, k) => a + k * k, 0), skt = ks.reduce((a, k, i) => a + k * b[i], 0);
    const spb = (n * skt - sk * st) / (n * skk - sk * sk), c = (st - spb * sk) / n;
    if (!(spb > 0.25 && spb < 1.5)) return null;
    const err = b.reduce((a, t, i) => a + Math.abs(t - (c + spb * ks[i])), 0) / n;
    if (err > 0.06) return null;                            // too uneven
    return { bpm: Math.round(6000 / spb) / 100, off: Math.round((((c % spb) + spb) % spb) * 1000) / 1000, start: Math.round(b[0] * 1000) / 1000 };
  }
  // A small seeded random, so Auto charts are the same for everyone.
  function rng(seedStr) { let h = 2166136261; for (const ch of seedStr) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  // Auto chart from the beat grid: bar patterns that walk across the lanes, a little busier on every 4th bar.
  function autoChart(song, grid, dur, keys, diff) {
    const spb = 60 / grid.bpm, R = rng(`${song.id}|${diff}|${keys}`), out = [];
    const side = keys === 5 ? [0, 1, 3, 4] : [0, 1, 2, 3];
    const MOT = [[0, 1, 2, 3], [3, 2, 1, 0], [0, 2, 1, 3], [3, 1, 2, 0], [0, 1, 0, 1], [3, 2, 3, 2], [1, 2, 1, 2], [0, 3, 1, 2]];
    const k0 = Math.ceil((grid.start - grid.off) / spb - 0.01), kEnd = Math.floor((dur - 3 - grid.off) / spb);
    let motif = MOT[0];
    for (let k = k0; k <= kEnd; k++) {
      const beatInBar = ((k - k0) % 4 + 4) % 4, bar = Math.floor((k - k0) / 4), t = grid.off + k * spb;
      if (beatInBar === 0) motif = MOT[Math.floor(R() * MOT.length)];
      if (bar % 8 === 7 && beatInBar === 3) continue;          // a breath at the end of each 8-bar phrase
      const lane = side[motif[beatInBar]], busy = bar % 4 === 3;
      if (diff === 'easy') {
        if (grid.bpm >= 110 ? beatInBar % 2 === 0 : true) out.push({ t, lane });
        if (keys === 5 && beatInBar === 0 && bar % 2 === 0) out.push({ t, lane: 2 });
        continue;
      }
      out.push({ t, lane });
      if (keys === 5 && beatInBar === 0) out.push({ t, lane: 2 });
      if (diff === 'normal') {
        if ((beatInBar === 3 && R() < 0.45) || (busy && beatInBar % 2 === 1)) out.push({ t: t + spb / 2, lane: side[motif[(beatInBar + 1) % 4]] });
      } else {
        out.push({ t: t + spb / 2, lane: side[motif[(beatInBar + 2) % 4]] });
        if (keys === 5 && beatInBar === 2) out.push({ t, lane: 2 });
        if (beatInBar === 0 && keys === 4) out.push({ t, lane: (lane + 2) % 4 });
        if (busy && beatInBar === 3) out.push({ t: t + spb * 0.75, lane: side[motif[0]] });
      }
    }
    out.sort((a, b) => a.t - b.t || a.lane - b.lane);
    return out.filter((n, i) => !i || n.t - out[i - 1].t > 0.01 || n.lane !== out[i - 1].lane).map(n => ({ time: n.t, lane: n.lane, hit: null }));
  }
  const fromCode = c => c.n.map(([ms, lane]) => ({ time: ms / 1000, lane, hit: null }));
  // Every chart a real song has right now: official ones, Auto (if the beat is known) and the player's own.
  function ytCharts(song) {
    const list = [], my = mySong(song.id), grid = gridOf(song), dur = my.dur || song.dur || 0;
    for (const d of DIFFS.slice(0, 3)) if (song.charts && song.charts[d]) list.push({ key: d, label: T('rh.' + d), tag: T('rh.official'), k: song.charts[d].k || 4, notes: () => fromCode(song.charts[d]) });
    if (grid && dur) for (const d of DIFFS.slice(0, 3)) list.push({ key: `auto${keysSet}_${d}`, label: `${T('rh.auto')} ${T('rh.' + d)}`, k: keysSet, notes: () => autoChart(song, grid, dur, keysSet, d) });
    if (my.chart && my.chart.n && my.chart.n.length) list.push({ key: 'mine', label: T('rh.mine'), k: my.chart.k || 4, notes: () => fromCode(my.chart) });
    return list;
  }

  // ---------- the YouTube player (stays visible on the stage while you play) ----------
  const Y = { api: null, p: null, ready: false, id: null, state: -1, base: 0, perf: 0, on: false, lastM: -1 };
  function ytApi() {
    if (Y.api) return Y.api;
    Y.api = new Promise((res, rej) => {
      if (window.YT && window.YT.Player) return res();
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { try { if (prev) prev(); } catch (e) { /* ignore */ } res(); };
      const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => { Y.api = null; rej(new Error('yt')); };
      document.head.appendChild(s);
      setTimeout(() => { if (!(window.YT && window.YT.Player)) { Y.api = null; rej(new Error('timeout')); } }, 20000);
    });
    return Y.api;
  }
  function ytPlayer(videoId) {
    return ytApi().then(() => new Promise(res => {
      if (Y.p && Y.ready) { if (Y.id !== videoId) { Y.id = videoId; Y.p.cueVideoById(videoId); } return res(Y.p); }
      Y.id = videoId;
      Y.p = new YT.Player('ytPlayer', {
        host: 'https://www.youtube-nocookie.com', videoId, width: '100%', height: '100%',
        playerVars: { playsinline: 1, rel: 0, controls: 1, disablekb: 1, fs: 0, iv_load_policy: 3 },
        events: { onReady: () => { Y.ready = true; if (window.VALPSound) VALPSound.youtube(Y.p); res(Y.p); }, onStateChange: e => ytState(e.data) }
      });
    }));
  }
  const ytCur = () => { try { return +Y.p.getCurrentTime() || 0; } catch (e) { return 0; } };
  const ytNow = () => Y.on ? Y.base + (performance.now() - Y.perf) / 1000 : Y.base;
  const rebase = t => { Y.base = t; Y.perf = performance.now(); };
  function ytState(s) {
    Y.state = s;
    const t = ytCur();
    if (s === 1) {                       // playing (only our video counts: an ad is a different video)
      let vid = Y.id; try { vid = Y.p.getVideoData().video_id || Y.id; } catch (e) { /* ignore */ }
      if (vid !== Y.id) { Y.on = false; return; }
      rebase(t); Y.lastM = t; Y.on = true;
      if (G && G.yt) { G.started = true; if (G.dur == null) { try { G.dur = +Y.p.getDuration() || 0; } catch (e) { G.dur = 0; } } }
      if (G && G.yt && G.paused) Y.p.pauseVideo();
    } else { rebase(t); Y.on = false; }
    if (!G || !G.yt || G.done) return;
    if (s === 0) { if (G.rec) recFinish(); else finish(); }
    else if (s === 2 && !G.paused && G.started && !G.stopping) pause(true);    // paused with YouTube's own button
  }
  // Keep our smooth clock close to the video: correct it whenever the player reports a new time.
  setInterval(() => {
    if (!Y.p || !Y.on) return;
    const m = ytCur(); if (m === Y.lastM) return;
    Y.lastM = m; const d = m - ytNow();
    if (Math.abs(d) > 0.25) rebase(m); else Y.base += d * 0.2;
  }, 100);
  function showVideo(on) {
    const w = $('ytWrap'); w.hidden = !on;
    if (!on) return;
    const v = layout().vid; if (!v) return;
    Object.assign(w.style, { left: v.x + 'px', top: v.y + 'px', width: v.w + 'px', height: v.h + 'px' });
    const c = $('ytCredit'); c.style.left = v.x + 'px'; c.style.top = (v.y + v.h + 4) + 'px'; c.style.width = v.w + 'px';
  }

  // ================== game state ==================
  const cv = $('game'), ctx = cv.getContext('2d');
  cv.tabIndex = -1;
  const fx = VALPFx.create();
  let W = 0, H = 0, DPR = 1;
  let speed = store.get('valp_rhythm_speed', 2), offsetMs = store.get('valp_rhythm_offset', 0), tickOn = store.get('valp_rhythm_tick', true), ksOn = store.get('valp_rhythm_ks', true);
  let keysSet = store.get('valp_rhythm_keys', 5) === 4 ? 4 : 5;
  let laneMod = store.get('valp_rhythm_lanemod', 'off'), visMod = store.get('valp_rhythm_vismod', 'off');
  // Mirror / Random: the same chart, other lanes. On 5 keys the BOOM lane stays in the middle.
  function applyLaneMod(notes, keys) {
    if (laneMod === 'off') return notes;
    const side = keys === 5 ? [0, 1, 3, 4] : [0, 1, 2, 3];
    let map = side.slice();
    if (laneMod === 'mirror') map = side.slice().reverse();
    else { for (let i = map.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [map[i], map[j]] = [map[j], map[i]]; } }
    return notes.map(n => { const k = side.indexOf(n.lane); return k < 0 ? n : Object.assign({}, n, { lane: map[k] }); });
  }
  let tab = store.get('valp_rhythm_tab', 'real') === 'orig' ? 'orig' : 'real';
  let G = null;              // the song being played
  let lastPick = null;       // what to start again
  const held = [0, 0, 0, 0, 0], laneFlash = [0, 0, 0, 0, 0];
  const JUDGE = [{ k: 'perfect', w: 0.045, v: 1, c: '#ffe36b' }, { k: 'great', w: 0.09, v: 0.7, c: '#7dffb0' }, { k: 'good', w: 0.135, v: 0.4, c: '#8fd0f0' }];
  const MISS = { k: 'miss', c: '#ff6b7d' };
  // Key layout: 'wide' (default) = the standard PC rhythm game row: the home-row keys under your fingers,
  // like the 7-key S D F Space J K L row, so 4 keys = D F J K and 5 keys = D F Space J K (V B N also hit the middle lane).
  // 'near' = all keys in a row in the middle (F G H J / D F G H J). Saved in 'valp_rhythm_lay'.
  // 'custom' = the player's own key for every lane, set in Settings (press a lane, then any key), saved in
  // 'valp_rhythm_custom' = { 4: [code x4], 5: [code x5] } (KeyboardEvent.code). Arrows still work unless a lane took one.
  let keyLay = ['near', 'custom'].includes(store.get('valp_rhythm_lay', 'wide')) ? store.get('valp_rhythm_lay', 'wide') : 'wide';
  const LANE_LOOK = {
    4: { col: ['#ff6fae', '#62e3ff', '#62e3ff', '#ff6fae'], w: [1, 1, 1, 1] },
    5: { col: ['#ff6fae', '#62e3ff', '#ffc94a', '#62e3ff', '#ff6fae'], w: [1, 1, 1.5, 1, 1] }
  };
  const LABS = {
    near: { 4: ['F', 'G', 'H', 'J'], 5: ['D', 'F', 'G', 'H', 'J'] },
    wide: { 4: ['D', 'F', 'J', 'K'], 5: ['D', 'F', 'SPACE', 'J', 'K'] }
  };
  const ARROWS = { 4: { ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3 }, 5: { ArrowLeft: 0, ArrowDown: 1, ArrowUp: 3, ArrowRight: 4 } };
  const KEYMAPS = {
    near: { 4: { KeyF: 0, KeyG: 1, KeyH: 2, KeyJ: 3, ...ARROWS[4] },
            5: { KeyD: 0, KeyF: 1, KeyG: 2, Space: 2, KeyH: 3, KeyJ: 4, ...ARROWS[5] } },
    wide: { 4: { KeyD: 0, KeyF: 1, KeyJ: 2, KeyK: 3, ...ARROWS[4] },
            5: { KeyD: 0, KeyF: 1, Space: 2, KeyV: 2, KeyB: 2, KeyN: 2, KeyJ: 3, KeyK: 4, ...ARROWS[5] } }
  };
  const DEF_CUSTOM = { 4: ['KeyD', 'KeyF', 'KeyJ', 'KeyK'], 5: ['KeyD', 'KeyF', 'Space', 'KeyJ', 'KeyK'] };
  const loadCustom = () => {
    const c = store.get('valp_rhythm_custom', null) || {}, out = {};
    for (const k of [4, 5]) {
      const a = Array.isArray(c[k]) ? c[k] : [];
      out[k] = a.length === k && a.every(x => typeof x === 'string' && x) && new Set(a).size === k ? a.slice() : DEF_CUSTOM[k].slice();
    }
    return out;
  };
  let customKeys = loadCustom();
  // Keys a lane may not take: they pause, change speed, or leave the page.
  const KEY_BLOCKED = /^(Escape|KeyP|Digit1|Digit2|Tab|Meta|OS|ContextMenu|F\d+$|CapsLock|NumLock|ScrollLock|Unidentified)/;
  const keyName = code => {
    if (!code) return '?';
    let m;
    if ((m = /^Key([A-Z])$/.exec(code)) || (m = /^Digit(\d)$/.exec(code))) return m[1];
    if ((m = /^Numpad(\w+)$/.exec(code))) return 'N' + ({ Add: '+', Subtract: '-', Multiply: '*', Divide: '/', Decimal: '.', Enter: '↵' }[m[1]] || m[1]);
    const named = { Space: 'SPACE', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Backslash: '\\', BracketLeft: '[', BracketRight: ']',
      Minus: '-', Equal: '=', Backquote: '`', ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Enter: 'ENTER', Backspace: 'BKSP',
      ShiftLeft: 'L-SHIFT', ShiftRight: 'R-SHIFT', ControlLeft: 'L-CTRL', ControlRight: 'R-CTRL', AltLeft: 'L-ALT', AltRight: 'R-ALT', IntlBackslash: '\\' };
    return named[code] || code.slice(0, 6).toUpperCase();
  };
  KEYMAPS.custom = {};
  const buildCustom = () => {
    for (const k of [4, 5]) { const m = { ...ARROWS[k] }; customKeys[k].forEach((c, i) => { m[c] = i; }); KEYMAPS.custom[k] = m; }
    LABS.custom = { 4: customKeys[4].map(keyName), 5: customKeys[5].map(keyName) };
  };
  buildCustom();
  const LANES = { 4: { get lab() { return LABS[keyLay][4]; }, ...LANE_LOOK[4] }, 5: { get lab() { return LABS[keyLay][5]; }, ...LANE_LOOK[5] } };
  // A game controller (gamepad.js, ev.vgp) always sends the old D F J K / Space keys, so it keeps the 'wide' map.
  const laneOfKey = (k, e) => KEYMAPS[e.vgp ? 'wide' : keyLay][k][e.code];
  const DANCERS = ['fruckee', 'blue_rabbit', 'hohoia', 'gaebulbul'].map(n => { const i = new Image(); i.src = `images/character/${n}_pixel.png`; return i; });
  const nKeys = () => G ? G.keys : keysSet;

  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    if (G && G.yt) showVideo(true);
  }
  addEventListener('resize', resize);

  // Where everything goes. With a real song the video gets its own space (left on wide screens, top on phones),
  // at least 200 x 200 px as YouTube asks, and nothing is drawn over it.
  function layout() {
    const k = nKeys(), L = LANES[k], sumW = L.w.reduce((a, b) => a + b, 0);
    let vid = null, areaX = 0, areaW = W, top = 0;
    if (G && G.yt) {
      if (W > H * 1.15) {
        const vw = Math.max(220, Math.min(W * 0.36, 560)), vh = Math.max(200, Math.round(vw * 9 / 16));
        vid = { x: 12, y: Math.max(12, Math.round((H - vh) / 2) - 20), w: Math.round(vw), h: vh };
        areaX = vw + 24; areaW = W - areaX - 8;
      } else {
        const vh = Math.max(200, Math.round(Math.min(H * 0.3, (W - 24) * 9 / 16))), vw = Math.max(200, Math.min(W - 24, Math.round(vh * 16 / 9)));
        vid = { x: Math.round((W - vw) / 2), y: 52, w: vw, h: vh };
        top = vid.y + vid.h + 26;
      }
    }
    // On a keyboard the lanes split into the left hand and the right hand (and the thumbs' BOOM lane on 5 keys),
    // with a small gap between, like the gap between D F and J K on the keyboard.
    const gaps = VALPTouch.isTouch ? [] : k === 5 ? [1, 2] : [1], gapU = 0.16;
    const unit = Math.min(k === 5 ? 84 : 96, ((areaW - 28) * 0.96) / (sumW + gaps.length * gapU));   // 28 px kept for the groove gauge
    const total = unit * (sumW + gaps.length * gapU), x0 = areaX + Math.max(6, (areaW - total) / 2 - 10);
    const xs = [], ws = [];
    let x = x0; for (let i = 0; i < k; i++) { xs.push(x); ws.push(unit * L.w[i]); x += unit * L.w[i] + (gaps.includes(i) ? unit * gapU : 0); }
    const hitY = Math.round(H - Math.max(70, Math.min(110, H * 0.15)));
    return { k, L, xs, ws, x0, total, unit, hitY, top, vid };
  }
  const latency = () => (ac && (ac.outputLatency || ac.baseLatency)) || 0;
  // ac.currentTime moves in steps (often 10-20 ms on PC), which made the notes shake and the timing uneven.
  // So keep a smooth link between the audio clock and performance.now(), and judge a key at the moment it was pressed.
  const clk = { off: null };
  function audioNow(perf) {
    const p = performance.now(), m = ac.currentTime - p / 1000;
    if (clk.off == null || ac.state !== 'running' || Math.abs(m - clk.off) > 0.04) clk.off = m; else clk.off += (m - clk.off) * 0.04;
    return (perf != null && perf > 0 && perf <= p + 1 ? perf : p) / 1000 + clk.off;
  }
  const songTime = perf => !G ? 0 : G.yt ? ytNow() : G.loading ? -9 : audioNow(perf) - G.start - latency();   // seconds, as heard

  // ---------- start / stop ----------
  function baseState(extra) {
    return Object.assign({ score: 0, combo: 0, maxCombo: 0, counts: { perfect: 0, great: 0, good: 0, miss: 0 }, offs: [],
      judge: null, judgeT: 0, done: false, paused: false, nextNote: 0, groove: 0.3, fever: 0, holds: [null, null, null, null, null] }, extra);
  }
  function enterStage() {
    held.fill(0); fx.clear();
    ['menu', 'result', 'pause', 'recBox', 'recDone'].forEach(hide);
    $('pauseBtn').hidden = false;
    try { cv.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  function start(song, diff) {
    if (!audio()) { alert('Sorry, this browser cannot play Web Audio.'); return; }
    stopPreview();
    const si = SONGS.indexOf(song); if (si >= 0) { sel.s = si; sel.d = DIFFS.indexOf(diff); store.set('valp_rhythm_sel', si); }
    lastPick = { kind: 'synth', song, diff };
    stopAudio(); stopVideo();
    const data = dataOf(song), notes = applyLaneMod(chartOf(song, diff, keysSet), keysSet);
    const spb = 60 / song.bpm;
    const myG = G = baseState({ song, diff, data, notes, spb, keys: keysSet, start: Infinity, out: null, loading: true,
          endT: data.beats * spb, total: notes.length + notes.filter(n => n.end).length,
          key: `${song.id}_${diff}${keysSet === 5 ? '_5k' : ''}`, title: `${song.emoji} ${VALPLang.pick(song.name)}${song.artist ? ' · ' + song.artist : ''}`,
          sub: `${T('rh.' + diff)} Lv.${levelOf(song, diff, keysSet)}` });
    enterStage();
    const useKs = song.keysound && ksOn, useSt = song.audio && song.stems && ksOn;   // composed songs: song.stems = list of instrument files; recorded: Demucs parts
    (useSt ? loadStems(song) : useKs ? loadKs(song) : loadSong(song)).then(({ buf, lead, stems, stemBufs }) => {
      if (G !== myG) return;
      if (stems) { G.stems = stems; G.leadOff = lead; stemSegments(G.notes); }
      const src = ac.createBufferSource(); src.buffer = buf; src.connect(G.out = newMaster());
      if (stemBufs) {   // key-sound songs: the stems are rendered quieter (so they add up without clipping), a limiter brings them back up
        const lim = ac.createDynamicsCompressor(); lim.threshold.value = -8; lim.knee.value = 4; lim.ratio.value = 10; lim.attack.value = 0.003; lim.release.value = 0.15;
        const up = ac.createGain(); up.gain.value = 1.6; up.connect(lim); lim.connect(G.out); src.disconnect(); src.connect(up); G.out = up;
      }
      if (song.audio && tickOn && !G.stems) { const ksb = ac.createGain(); ksb.gain.value = 0.45; ksb.connect(G.out); G.keySnd = VALPMusic.keySounds(ac, song, ksb); }   // recorded songs: keys play music
      G.start = ac.currentTime + Math.max(0.8, lead + 0.05); src.start(G.start - lead); G.src = src; G.loading = false;
      if (stemBufs) {
        G.stemBufs = stemBufs; G.leadBuf = true; G.leadOff = lead;
        const used = ksSegments(G.notes);
        // an instrument with no notes in this chart (e.g. the kick with 4 keys) just plays along
        G.extra = Object.keys(stemBufs).filter(x => !used.includes(x)).map(x => { const s2 = ac.createBufferSource(); s2.buffer = stemBufs[x]; s2.connect(G.out); s2.start(G.start - lead); return s2; });
      }
    }).catch(() => { if (G === myG) { quitToMenu(); alert(T('rh.loadFail')); } });
  }
  // a real song: c = one entry of ytCharts(song), or rec = 'beat' | 'notes'
  function startYT(song, c, rec) {
    audio(); stopPreview();
    lastPick = { kind: 'yt', song, c, rec };
    stopAudio();
    const keys = rec === 'notes' ? keysSet : rec ? keysSet : c.k;
    G = baseState({ yt: true, song, keys, rec: rec || null, notes: rec ? [] : c.notes(), recBeats: [], recNotes: [], out: ac ? newMaster() : null,
      started: false, dur: null, spb: gridOf(song) ? 60 / gridOf(song).bpm : 0.5, grid: gridOf(song),
      key: rec ? null : `yt_${song.id}_${c.key}`, title: `${song.emoji} ${VALPLang.pick(song.title)}`, sub: rec ? T('rh.recTitle') : c.label, t0: performance.now() });
    G.endT = G.notes.length ? G.notes[G.notes.length - 1].time + 2 : 9999;
    enterStage();
    $('stopBtn').hidden = !rec;
    $('ytCredit').innerHTML = `🎵 ${esc(VALPLang.pick(song.title))} · ${esc(song.artist)} · <a href="https://www.youtube.com/watch?v=${song.yt}" target="_blank" rel="noopener">${T('rh.orig')}</a>`;
    showVideo(true); $('ytCredit').hidden = false;
    ytPlayer(song.yt).then(p => {
      if (!G || G.song !== song) return;
      Y.on = false; rebase(0);
      try { p.seekTo(0, true); p.playVideo(); } catch (e) { /* ignore */ }
    }).catch(() => { quitToMenu(); alert(T('rh.ytFail')); });
  }
  function stopVideo() {
    if (Y.p && Y.ready) { try { Y.p.pauseVideo(); } catch (e) { /* ignore */ } }
    Y.on = false; $('ytWrap').hidden = true; $('ytCredit').hidden = true; $('stopBtn').hidden = true;
  }
  function stopAudio() {
    if (G && G.src) { try { G.src.stop(); } catch (e) { /* ignore */ } G.src = null; }
    if (G && G.extra) { G.extra.forEach(x => { try { x.stop(); } catch (e) { /* ignore */ } }); G.extra = null; }
    if (master) { try { master.gain.setValueAtTime(0, ac.currentTime); master.disconnect(); } catch (e) { /* ignore */ } master = null; }
  }
  function pause(on) {
    if (!G || G.done || G.paused === on) return;
    G.paused = on;
    if (G.yt) { try { if (on) Y.p.pauseVideo(); else Y.p.playVideo(); } catch (e) { /* ignore */ } }
    else if (on) ac.suspend(); else ac.resume();
    if (on) show('pause'); else { hide('pause'); try { cv.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  function quitToMenu() {
    stopAudio(); stopVideo();
    if (ac && ac.state === 'suspended') ac.resume();
    G = null; $('pauseBtn').hidden = true;
    ['pause', 'result', 'recBox', 'recDone'].forEach(hide); renderMenu(); show('menu');
  }
  function again() {
    if (!lastPick) return quitToMenu();
    if (lastPick.kind === 'synth') start(lastPick.song, lastPick.diff); else startYT(lastPick.song, lastPick.c, lastPick.rec);
  }

  // ---------- judging ----------
  function press(lane, at) {
    if (!G || G.paused || G.done) return;
    if (lane >= G.keys) return;
    held[lane] = 1; laneFlash[lane] = 1;
    if (tickOn && G.out && !G.keySnd && !G.leadBuf && !G.stems) SYN.tick(ac.currentTime, G.out, lane);
    const now = songTime(at) - offsetMs / 1000;
    const { xs, ws, hitY } = layout(), x = xs[lane] + ws[lane] / 2, col = LANES[G.keys].col[lane];
    if (G.rec) {
      if (!G.started) return;
      if (G.rec === 'beat') { G.recBeats.push(now); fx.ring(W / 2, hitY - 120, { color: '#ffc94a', r: 70, life: 0.35, width: 5 }); }
      else { G.recNotes.push({ time: now, lane }); fx.sparks(x, hitY, { n: 8, colors: [col, '#fff'], speed: 200, life: 0.35, up: true }); }
      return;
    }
    let best = null;
    for (let i = G.nextNote; i < G.notes.length; i++) {
      const n = G.notes[i];
      if (n.time - now > JUDGE[2].w) break;
      if (n.hit || n.lane !== lane) continue;
      if (Math.abs(n.time - now) <= JUDGE[2].w) { best = n; break; }
    }
    if (!best) { if (tickOn && (G.keySnd || G.leadBuf || G.stems) && G.out) SYN.tick(ac.currentTime, G.out, lane); return; }   // empty press: the little tick
    const dt = now - best.time, j = JUDGE.find(q => Math.abs(dt) <= q.w);
    if (G.keySnd && !(G.keySnd(best.snd, j.k === 'good' ? 0.6 : 1)) && tickOn) SYN.tick(ac.currentTime, G.out, lane);   // the note's own sound
    best.hit = j.k;
    if (G.stems || (G.stemBufs && ksOf(best))) playKs(best);
    if (best.end) { best.holding = true; G.holds[lane] = best; }
    G.counts[j.k]++; G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo); G.offs.push(dt);
    G.score += j.v;
    G.groove = Math.min(1, G.groove + (j.k === 'perfect' ? 0.02 : j.k === 'great' ? 0.012 : 0.004));
    if (G.groove >= 1 && G.fever <= 0) { G.fever = 6; fx.text(W / 2, hitY - 200, T('rh.fever'), { color: '#ff6fae', size: 40, life: 1.2 }); fx.flash('#ff6fae', 0.15, 0.25); }
    G.judge = { j, early: j.k !== 'perfect' ? (dt < 0 ? 'early' : 'late') : null }; G.judgeT = 0.6;
    fx.sparks(x, hitY, { n: j.k === 'perfect' ? 16 : 9, colors: [col, '#fff', j.c], speed: 240, life: 0.42, up: true });
    fx.ring(x, hitY, { color: j.c, r: ws[lane] * 0.6, life: 0.3, width: 3 });
    if (j.k === 'perfect' && G.fever > 0) fx.burst(x, hitY - 6, 'small', col);
    if (G.combo > 0 && G.combo % 50 === 0) { fx.text(W / 2, hitY - 160, `${G.combo} ${T('rh.combo')}!`, { color: '#ffd166', size: 32, life: 1.1 }); fx.zoom(0.04, 0.2, W / 2, hitY); }
    VALPTouch.buzz(8);
  }
  function release(lane, at) {
    held[lane] = 0;
    const n = G && G.holds && G.holds[lane];
    if (!n || G.paused) return;
    G.holds[lane] = null;
    if (songTime(at) - offsetMs / 1000 < n.end - 0.15) tailEnd(n, false); else tailEnd(n, true);
  }
  // the end of a long note: keep holding until it reaches the line
  function tailEnd(n, ok) {
    n.holding = false; n.tail = ok ? 'ok' : 'miss';
    if (ok) {
      G.counts.perfect++; G.score += 1; G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo);
      const { xs, ws, hitY } = layout();
      fx.sparks(xs[n.lane] + ws[n.lane] / 2, hitY, { n: 10, colors: [LANES[G.keys].col[n.lane], '#fff'], speed: 200, life: 0.35, up: true });
    } else { G.counts.miss++; G.combo = 0; G.judge = { j: MISS }; G.judgeT = 0.6; G.groove = Math.max(0, G.groove - 0.06); }
  }
  function missCheck(now) {
    while (G.nextNote < G.notes.length) {
      const n = G.notes[G.nextNote];
      if (n.hit) { G.nextNote++; continue; }
      if (now - n.time > JUDGE[2].w) {
        n.hit = 'miss'; G.counts.miss++; G.combo = 0; if (n.end) { n.tail = 'miss'; G.counts.miss++; } G.judge = { j: MISS }; G.judgeT = 0.6; G.nextNote++;
        G.groove = Math.max(0, G.groove - 0.06); if (G.fever > 0 && G.groove < 0.7) G.fever = 0;
        fx.shake(3, 0.15);
      } else break;
    }
  }
  const finalScore = () => Math.round(G.score / Math.max(1, G.total || G.notes.length) * 1000000);
  const gradeOf = s => s >= 950000 ? 'S' : s >= 900000 ? 'A' : s >= 800000 ? 'B' : s >= 700000 ? 'C' : 'D';

  // ================== ranking (Supabase, members only; the page works without it) ==================
  const RK = { me: null };
  (async () => { try { if (window.VALP && VALP.getProfile) RK.me = await VALP.getProfile(); } catch (e) { RK.me = null; } })();
  const rankMissing = m => /Could not find the function|schema cache|does not exist|PGRST202|404/i.test(String(m || ''));
  async function rankTop(chart) {
    if (!window.VALP || !VALP.sb) throw new Error('offline');
    const { data, error } = await VALP.sb.rpc('rhythm_top', { p_chart: chart, p_limit: 10 });
    if (error) throw new Error(error.message || error.code || 'error');
    return data || [];
  }
  function rankTable(box, chart, note) {
    box.innerHTML = `<p class="hint">…</p>`;
    rankTop(chart).then(rows => {
      const login = RK.me ? '' : `<p class="hint">${T('rh.rankLogin')}</p>`;
      if (!rows.length) { box.innerHTML = (note || '') + `<p class="hint">${T('rh.rankEmpty')}</p>` + login; return; }
      box.innerHTML = (note || '') + `<table class="res rank">${rows.map(r => `<tr class="${r.mine ? 'mine' : ''}"><td>${r.rank <= 3 ? ['🥇', '🥈', '🥉'][r.rank - 1] : r.rank}</td><td>${r.sprite_url && VALP.sprite ? VALP.sprite(r.sprite_url, 24, r.name) : ''} ${esc(r.name)}</td><td class="r"><b>${(+r.score).toLocaleString()}</b> ${esc(r.grade)}${r.fc ? ' ⭐' : ''}</td></tr>`).join('')}</table>` + login;
    }).catch(e => { box.innerHTML = (note || '') + `<p class="hint">${T(rankMissing(e.message) ? 'rh.rankNotReady' : 'rh.rankOffline')}</p>`; });
  }
  async function rankSubmit(g) {
    if (!RK.me || RK.me.is_guest || !window.VALP) return null;
    try { return await VALP.rpc('rhythm_submit', { p_chart: g.key, p_score: g.s, p_grade: g.grade, p_fc: g.fc, p_combo: g.maxCombo }); } catch (e) { return null; }
  }
  function openRank(si, di) {
    const song = SONGS[si]; let d = nearDiff(song, di);
    const draw = () => {
      $('rankHead').textContent = T('rh.rankTitle', { song: `${song.emoji} ${VALPLang.pick(song.name)}` });
      $('rankTabs').innerHTML = DIFFS.map((x, i) => diffsOf(song).includes(x) ? `<button class="btn ${i === d ? 'gold' : ''}" type="button" data-rd="${i}">${T('rh.' + x)}</button>` : '').join('') + `<span class="hint">${keysSet}K</span>`;
      rankTable($('rankList'), `${song.id}_${DIFFS[d]}${keysSet === 5 ? '_5k' : ''}`);
    };
    $('rankTabs').onclick = e => { const b = e.target.closest('[data-rd]'); if (b) { d = +b.dataset.rd; draw(); } };
    draw(); show('rankBox');
  }

  function finish() {
    if (G.done) return;
    G.done = true; $('pauseBtn').hidden = true;
    if (G.yt) { G.stopping = true; try { Y.p.pauseVideo(); } catch (e) { /* ignore */ } }
    // notes that were never reached (the video ended early) count as misses
    for (const n of G.notes) { if (!n.hit) { n.hit = 'miss'; G.counts.miss++; } if (n.end && !n.tail) { n.tail = 'miss'; G.counts.miss++; } }
    const s = finalScore(), g = gradeOf(s), c = G.counts, fc = c.miss === 0, ap = fc && c.great === 0 && c.good === 0;
    const all = store.get('valp_rhythm_scores', {});
    const old = all[G.key] || { score: 0 };
    const isBest = s > old.score;
    if (isBest || (fc && !old.fc)) { all[G.key] = { score: Math.max(s, old.score), grade: isBest ? g : old.grade, fc: fc || !!old.fc }; store.set('valp_rhythm_scores', all); }
    if (s > store.get('valp_best_rhythm', 0)) store.set('valp_best_rhythm', s);
    $('resTitle').textContent = `${G.title} · ${G.sub}${G.keys === 5 ? ' · 5K' : ''}`;
    $('resGrade').textContent = g;
    $('resBest').textContent = [isBest && old.score > 0 ? T('rh.newBest') : '', ap ? T('rh.ap') : fc ? T('rh.fc') : ''].filter(Boolean).join('  ');
    const row = (a, b) => `<tr><td>${a}</td><td class="r">${b}</td></tr>`;
    $('resTable').innerHTML = row(`<b>${T('rh.score')}</b>`, `<b>${s.toLocaleString()}</b>`) +
      row(T('rh.perfect'), c.perfect) + row(T('rh.great'), c.great) + row(T('rh.good'), c.good) + row(T('rh.miss'), c.miss) +
      row(T('rh.maxCombo'), G.maxCombo);
    const avg = G.offs.length >= 10 ? Math.round(G.offs.reduce((a, b) => a + b, 0) / G.offs.length * 1000) : 0;
    $('resTiming').textContent = G.offs.length < 10 ? '' : Math.abs(avg) < 12 ? T('rh.onTime') : T('rh.avg', { ms: Math.abs(avg), dir: T(avg < 0 ? 'rh.early' : 'rh.late') });
    const fix = $('fixBtn'), target = offsetMs + avg;
    fix.hidden = !(G.offs.length >= 10 && Math.abs(avg) >= 20);
    fix.textContent = T('rh.fix', { ms: (target > 0 ? '+' : '') + target });
    fix.onclick = () => { setOffset(target); fix.hidden = true; $('resTiming').textContent = T('rh.fixed', { ms: offsetMs }); };
    $('resRank').innerHTML = '';
    if (!G.yt && !G.rec) {
      const box = $('resRank'), info = { key: G.key, s, grade: g, fc, maxCombo: G.maxCombo };
      rankSubmit(info).then(rank => rankTable(box, info.key, rank ? `<p class="newbest">${T('rh.rankYou', { n: rank })}</p>` : ''));
    }
    setTimeout(() => { show('result'); if (G && G.yt) showVideo(false); }, 700);
    if (g === 'S' || fc) fx.text(W / 2, H * 0.4, fc ? T('rh.fc') : 'S!', { color: '#ffd166', size: 36, life: 1.4 });
  }

  // ---------- making a chart ----------
  function recFinish() {
    if (!G || G.done) return;
    G.done = true; G.stopping = true; $('pauseBtn').hidden = true; $('stopBtn').hidden = true;
    try { Y.p.pauseVideo(); } catch (e) { /* ignore */ }
    const song = G.song, lines = [];
    let dur = G.dur || 0; try { dur = +Y.p.getDuration() || dur; } catch (e) { /* ignore */ }
    if (dur) saveMy(song.id, { dur });
    if (G.rec === 'beat') {
      const grid = gridFrom(G.recBeats);
      if (grid) { saveMy(song.id, { grid }); lines.push(T('rh.recBeatRes', { bpm: grid.bpm, n: G.recBeats.length })); }
      else lines.push(T('rh.recBeatBad', { n: G.recBeats.length }));
    } else {
      const grid = gridOf(song);
      let notes = G.recNotes.map(n => ({ t: n.time, lane: n.lane }));
      if (grid) {
        const step = 60 / grid.bpm / 4;
        notes.forEach(n => { n.t = grid.off + Math.round((n.t - grid.off) / step) * step; });
        lines.push(T('rh.recSnap', { bpm: grid.bpm }));
      }
      notes.sort((a, b) => a.t - b.t || a.lane - b.lane);
      notes = notes.filter((n, i) => n.t > 0 && (!i || Math.abs(n.t - notes[i - 1].t) > 0.03 || n.lane !== notes[i - 1].lane));
      if (notes.length) {
        saveMy(song.id, { chart: { k: G.keys, n: notes.map(n => [Math.round(n.t * 1000), n.lane]) } });
        lines.unshift(T('rh.recNoteRes', { n: notes.length }));
      } else lines.unshift(T('rh.recNoteRes', { n: 0 }));
    }
    $('recDoneTxt').innerHTML = lines.map(esc).join('<br>');
    const my = mySong(song.id);
    $('recPlay').hidden = !(my.chart && my.chart.n && my.chart.n.length);
    $('recCopy').hidden = !(my.chart || my.grid);
    $('recCode').hidden = true;
    lastRecSong = song;
    setTimeout(() => { showVideo(false); $('ytCredit').hidden = true; show('recDone'); }, 300);
  }
  let lastRecSong = null;
  function chartCode(song) {
    const my = mySong(song.id), o = { song: song.id, yt: song.yt };
    if (my.grid) o.grid = my.grid;
    if (my.dur) o.dur = Math.round(my.dur);
    if (my.chart) o.chart = my.chart;
    return 'VALPRH1 ' + JSON.stringify(o);
  }
  function copyCode(song, box) {
    const code = chartCode(song);
    const done = () => { box.hidden = false; box.querySelector('p').textContent = T('rh.copied'); box.querySelector('textarea').value = code; };
    const fallback = () => { box.hidden = false; box.querySelector('p').textContent = T('rh.copyHere'); const ta = box.querySelector('textarea'); ta.value = code; ta.select(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, fallback); else fallback();
  }

  // ---------- input ----------
  addEventListener('keydown', e => {
    if (e.code === 'Escape' || e.code === 'KeyP') { if (G && !G.done) { pause(!G.paused); e.preventDefault(); } return; }
    if (!G || G.done || e.repeat) return;
    if ((e.code === 'Digit1' || e.code === 'Digit2') && !G.rec) { setSpeed(speed + (e.code === 'Digit2' ? 0.5 : -0.5)); fx.text(W / 2, H * 0.3, T('rh.speedNow', { s: speed.toFixed(1) }), { color: '#62e3ff', size: 22, life: 0.8 }); return; }
    if (G.rec === 'beat') { if (!/^(Tab|Alt|Control|Meta|Shift)/.test(e.code)) { e.preventDefault(); press(0); } return; }
    const l = laneOfKey(G.keys, e);
    if (l == null) return;
    e.preventDefault(); press(l, e.timeStamp);
  });
  addEventListener('keyup', e => { if (!G) return; const l = laneOfKey(G.keys, e); if (l != null) release(l, e.timeStamp); if (G.rec === 'beat') release(0); });
  const ptrLane = new Map();
  function laneAt(x) {
    const { xs, ws, k } = layout();
    let best = 0, bd = Infinity;   // the nearest lane (a tap in the gap between hands still counts)
    for (let i = 0; i < k; i++) { const d = Math.abs(x - (xs[i] + ws[i] / 2)) - ws[i] / 2; if (d < bd) { bd = d; best = i; } }
    return best;
  }
  cv.addEventListener('pointerdown', e => {
    e.preventDefault(); if (!G || G.done) return;
    const l = G.rec === 'beat' ? 0 : laneAt(e.clientX); ptrLane.set(e.pointerId, l); press(l, e.timeStamp);
  });
  const up = e => { const l = ptrLane.get(e.pointerId); if (l != null) { release(l); ptrLane.delete(e.pointerId); } };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', up);
  document.addEventListener('visibilitychange', () => { if (document.hidden && G && !G.done && !G.rec) pause(true); });
  // Clicking the video moves the keyboard to YouTube's frame; bring it back to the stage.
  let lostKeys = 0;
  addEventListener('blur', () => { if (G && G.yt && !G.done) { lostKeys = performance.now(); setTimeout(() => { try { cv.focus({ preventScroll: true }); window.focus(); } catch (e) { /* ignore */ } }, 50); } });
  addEventListener('focus', () => { lostKeys = 0; });

  // ---------- drawing ----------
  let lastT = performance.now();
  function frame(tNow) {
    const dt = Math.min(0.05, (tNow - lastT) / 1000); lastT = tNow;
    fx.update(dt);
    for (let i = 0; i < 5; i++) laneFlash[i] = Math.max(held[i] ? 0.6 : 0, laneFlash[i] - dt * 4);
    const now = G ? songTime() - offsetMs / 1000 : 0;
    if (G && !G.paused && !G.done && !G.rec && (!G.yt || G.started)) {
      missCheck(now);
      G.holds.forEach((n, l) => { if (n && now >= n.end) { G.holds[l] = null; tailEnd(n, true); } });
      if (now > G.endT - 1.2 && G.nextNote >= G.notes.length && !G.holds.some(Boolean)) finish();
    }
    if (G) { G.judgeT = Math.max(0, G.judgeT - dt); if (G.fever > 0 && !G.paused) G.fever -= dt; }
    draw(now, tNow / 1000);
    requestAnimationFrame(frame);
  }

  function draw(now, clock) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const Lo = layout(), { xs, ws, x0, total, hitY, top, k, L } = Lo;
    const spb = G ? G.spb : 0.6;
    const beatPos = G && (!G.yt || G.grid) ? (G.yt ? (songTime() - G.grid.off) / spb : Math.max(0, songTime() / spb)) : clock / 0.6;
    const pulse = Math.pow(1 - (((beatPos % 1) + 1) % 1), 3);
    const fever = G && G.fever > 0;
    // background: deep night club colours, a slow light sweep and an equaliser
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, fever ? '#2a0f33' : '#170f2e'); bg.addColorStop(0.6, '#0d0b1d'); bg.addColorStop(1, '#07060f');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const a = clock * 0.35 + i * 2.1, sx = W / 2 + Math.cos(a) * W * 0.45;
      const g = ctx.createLinearGradient(sx, H, W / 2, 0);
      g.addColorStop(0, `rgba(${['255,111,174', '98,227,255', '255,201,74'][i]},${0.05 + pulse * 0.05})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sx - 30, H); ctx.lineTo(sx + 30, H); ctx.lineTo(W / 2 + Math.cos(a) * 60 + 120, 0); ctx.lineTo(W / 2 + Math.cos(a) * 60 - 120, 0); ctx.fill();
    }
    ctx.restore();
    const bars = 28, bw = W / bars, live = analyser && G && G.src && !G.paused;
    if (live) analyser.getByteFrequencyData(fftData);
    for (let i = 0; i < bars; i++) {
      const h = live ? Math.pow(fftData[Math.min(fftData.length - 1, Math.floor(Math.pow(i / bars, 1.6) * fftData.length * 0.8) + 1)] / 255, 1.5) * H * 0.3
        : (0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + clock * 2.3) * Math.cos(i * 0.6 - clock))) * (30 + pulse * 50) * (G && !G.paused ? 1 : 0.4);
      ctx.fillStyle = `hsla(${(i * 12 + clock * 40) % 360}, 90%, 62%, 0.18)`;
      ctx.fillRect(i * bw + 2, H - h, bw - 4, h);
    }
    ctx.save();
    fx.camera(ctx, W, H);
    // dancers (VALP originals only, beside the lanes when there is room)
    if (!(G && G.yt)) {
      const side = x0 > 110;
      DANCERS.forEach((img, i) => {
        if (!img.complete || !img.naturalWidth) return;
        const sz = side ? Math.min(96, x0 * 0.6) : Math.min(56, W / 7);
        const hop = (G && !G.paused ? Math.abs(Math.sin((beatPos + i * 0.5) * Math.PI)) : 0.3) * sz * 0.18;
        let x, y;
        if (side) { x = i < 2 ? x0 / 2 - sz / 2 : x0 + total + x0 / 2 - sz / 2; y = H * (i % 2 ? 0.55 : 0.3) - hop; }
        else { x = W / 2 + (i - 2) * sz * 1.15 + sz * 0.075; y = 46 - hop; ctx.globalAlpha = 0.4; }
        ctx.imageSmoothingEnabled = false; ctx.drawImage(img, x, y, sz, sz); ctx.globalAlpha = 1;
      });
    }
    // the lane deck: dark glass with chrome rails
    ctx.fillStyle = 'rgba(6,6,14,0.82)'; ctx.fillRect(x0, top, total, H - top);
    for (let i = 0; i < k; i++) {
      const x = xs[i], w = ws[i];
      ctx.fillStyle = i === 2 && k === 5 ? 'rgba(255,201,74,0.07)' : i % 2 ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.06)';
      ctx.fillRect(x, top, w, hitY - top);
      if (laneFlash[i] > 0) {      // a beam of light up the lane
        const g = ctx.createLinearGradient(0, hitY, 0, top + (hitY - top) * 0.15);
        g.addColorStop(0, hexA(L.col[i], 0.55 * laneFlash[i])); g.addColorStop(1, hexA(L.col[i], 0));
        ctx.fillStyle = g; ctx.fillRect(x + 2, top, w - 4, hitY - top);
      }
      // the key's letter, big and faint in its own lane (brighter before the first notes, so you learn which is which)
      if (!VALPTouch.isTouch) {
        const intro = !G ? 0.35 : G.rec ? 0.2 : Math.max(0, Math.min(1, (G.notes.length ? G.notes[0].time : 3) - now - 0.3));
        ctx.save(); ctx.globalAlpha = 0.13 + 0.42 * intro + (held[i] ? 0.15 : 0);
        ctx.fillStyle = L.col[i]; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const lab = L.lab[i] === 'SPACE' ? '␣' : L.lab[i];
        ctx.font = `bold ${Math.round(Math.min(w * (lab.length > 1 ? 0.32 : 0.62), 52))}px sans-serif`;
        ctx.fillText(lab, x + w / 2, hitY - Math.min(70, (hitY - top) * 0.12));
        ctx.restore();
      }
      // lanes by instrument: show which instrument each lane plays (bright at the start, then faint)
      if (G && G.song && G.song.laneMode === 'inst') {
        const icon = (k === 5 ? ['🎸', '⚡', '🥁', '🎵', '🎵'] : ['🎸', '⚡', '🎵', '🎵'])[i];
        const intro = Math.max(0, Math.min(1, (G.notes.length ? G.notes[0].time : 3) - now));
        ctx.save(); ctx.globalAlpha = 0.25 + 0.6 * intro; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `${Math.round(Math.min(w * 0.45, 30))}px sans-serif`; ctx.fillText(icon, x + w / 2, top + 26);
        ctx.restore();
      }
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1;
    for (let i = 1; i < k; i++) { ctx.beginPath(); ctx.moveTo(xs[i], top); ctx.lineTo(xs[i], hitY); ctx.stroke(); }
    const rail = (x) => { const g = ctx.createLinearGradient(x - 5, 0, x + 5, 0); g.addColorStop(0, '#3b3f55'); g.addColorStop(0.5, '#d9deef'); g.addColorStop(1, '#3b3f55'); ctx.fillStyle = g; ctx.fillRect(x - 4, top, 8, H - top); };
    rail(x0); rail(x0 + total);
    // groove gauge on the right rail
    if (G && !G.rec) {
      const gx = x0 + total + 10, gh = (hitY - top) * 0.7, gy = hitY - gh;
      ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(gx, gy, 8, gh);
      const gg = ctx.createLinearGradient(0, hitY, 0, gy); gg.addColorStop(0, '#62e3ff'); gg.addColorStop(0.7, '#ffc94a'); gg.addColorStop(1, '#ff6fae');
      ctx.fillStyle = gg; ctx.fillRect(gx, hitY - gh * G.groove, 8, gh * G.groove);
      if (gx + 30 < W) { ctx.save(); ctx.translate(gx + 20, gy + gh / 2); ctx.rotate(-Math.PI / 2); ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = fever ? '#ff6fae' : 'rgba(255,255,255,0.55)'; ctx.fillText(fever ? T('rh.fever') : T('rh.groove'), 0, 0); ctx.restore(); }
    }
    // beat lines scrolling with the notes
    const pps = (hitY - top + 40) / (2.2 / speed);   // pixels per second
    if (G && (!G.yt || G.grid)) {
      const barS = spb * 4, base = G.yt ? G.grid.off : 0, first = Math.ceil((now - base) / barS);
      ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 1;
      for (let b = first; b < first + 64; b++) {
        const y = hitY - (base + b * barS - now) * pps;
        if (y < top) break;
        ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + total, y); ctx.stroke();
      }
    }
    // judgement line + key caps under it
    const lineG = ctx.createLinearGradient(x0, 0, x0 + total, 0);
    lineG.addColorStop(0, '#ff6fae'); lineG.addColorStop(0.5, fever ? '#fff' : '#ffc94a'); lineG.addColorStop(1, '#62e3ff');
    ctx.save(); ctx.shadowColor = fever ? '#ff6fae' : '#ffc94a'; ctx.shadowBlur = 12 + pulse * 16;
    ctx.fillStyle = lineG; ctx.fillRect(x0, hitY - 3, total, 6); ctx.restore();
    const capH = Math.min(46, H - hitY - 14);
    for (let i = 0; i < k; i++) {
      const x = xs[i] + 4, w = ws[i] - 8, y = hitY + 10 + (held[i] ? 3 : 0);
      ctx.fillStyle = '#05050b'; roundRect(x, hitY + 14, w, capH, 7); ctx.fill();
      const cg = ctx.createLinearGradient(0, y, 0, y + capH);
      cg.addColorStop(0, held[i] ? L.col[i] : '#3a3d52'); cg.addColorStop(1, held[i] ? hexA(L.col[i], 0.6) : '#1c1e2b');
      ctx.fillStyle = cg; roundRect(x, y, w, capH - 4, 7); ctx.fill();
      ctx.strokeStyle = hexA(L.col[i], held[i] ? 1 : 0.6); ctx.lineWidth = 2; ctx.stroke();
      if (!VALPTouch.isTouch || (k === 5 && i === 2)) {
        ctx.fillStyle = held[i] ? '#10131b' : 'rgba(255,255,255,0.85)';
        ctx.font = `bold ${L.lab[i].length > 1 ? 12 : 22}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(VALPTouch.isTouch ? 'BOOM' : L.lab[i], x + w / 2, y + (capH - 4) / 2);
      }
    }
    // notes
    if (G && !G.rec) {
      const holdBody = (n, yHead) => {
        const yEnd = Math.max(top, hitY - (n.end - now) * pps), w = (ws[n.lane] - 8) * 0.62, x = xs[n.lane] + (ws[n.lane] - w) / 2;
        if (yEnd >= yHead) return;
        const col = L.col[n.lane], g = ctx.createLinearGradient(0, yEnd, 0, yHead);
        g.addColorStop(0, hexA(col, 0.35)); g.addColorStop(1, hexA(col, n.holding ? 0.85 : 0.6));
        ctx.fillStyle = g; ctx.fillRect(x, yEnd, w, yHead - yEnd);
        ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(x, yEnd, w, 4);
        if (n.holding) { ctx.fillStyle = hexA(col, 0.25 + 0.25 * Math.sin(now * 30)); ctx.fillRect(xs[n.lane] + 2, yHead - 30, ws[n.lane] - 4, 30); }
      };
      G.holds.forEach(n => { if (n) holdBody(n, hitY); });
      for (let n0 = G.nextNote; n0 < G.notes.length; n0++) {
        const n = G.notes[n0], y = hitY - (n.time - now) * pps;
        if (y < top - 30) break;
        if (n.hit) continue;
        const fr = (y - top) / (hitY - top);
        const va = visMod === 'hidden' ? (fr < 0.45 ? 1 : fr > 0.68 ? 0 : 1 - (fr - 0.45) / 0.23) : visMod === 'sudden' ? (fr < 0.3 ? 0 : fr > 0.5 ? 1 : (fr - 0.3) / 0.2) : 1;
        if (va <= 0) continue;
        ctx.globalAlpha = va;
        if (n.end) holdBody(n, y);
        const w = ws[n.lane] - 8, x = xs[n.lane] + 4, h = Math.max(12, Math.min(20, ws[0] * 0.22)), col = L.col[n.lane];
        ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(x, y - h / 2 + 3, w, h, 5); ctx.fill();
        const ng = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2);
        ng.addColorStop(0, '#ffffff'); ng.addColorStop(0.35, col); ng.addColorStop(1, hexA(col, 0.75));
        ctx.fillStyle = ng; roundRect(x, y - h / 2, w, h, 5); ctx.fill();
        ctx.globalAlpha = 1;
        if (fever) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.5; ctx.stroke(); }
      }
    }
    // the taps while recording a chart: little marks rising from the line
    if (G && G.rec === 'notes') {
      for (let i = G.recNotes.length - 1; i >= 0; i--) {
        const n = G.recNotes[i], y = hitY - (now - n.time) * pps;
        if (y < top) break;
        ctx.fillStyle = hexA(L.col[n.lane], 0.8); roundRect(xs[n.lane] + 6, y - 6, ws[n.lane] - 12, 12, 5); ctx.fill();
      }
    }
    fx.drawWorld(ctx);
    ctx.restore();
    fx.drawScreen(ctx, W, H);
    // HUD
    if (G) {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const cx = x0 + total / 2, endT = G.yt ? (G.dur || G.endT) : G.endT;
      const p = Math.max(0, Math.min(1, now / endT));
      ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(x0, top, total, 4);
      ctx.fillStyle = '#ffc94a'; ctx.fillRect(x0, top, total * p, 4);
      ctx.strokeStyle = '#10131b'; ctx.lineWidth = 4;
      if (G.rec) {
        ctx.font = 'bold 18px sans-serif'; ctx.fillStyle = '#ffc94a';
        const t = G.rec === 'beat' ? T('rh.recBeatHud', { n: G.recBeats.length }) : T('rh.recNoteHud', { n: G.recNotes.length });
        ctx.strokeText(t, cx, top + 30); ctx.fillText(t, cx, top + 30);
        if (G.rec === 'beat') {
          ctx.beginPath(); ctx.arc(cx, hitY - 120, 40 + (held[0] ? 10 : 0), 0, Math.PI * 2);
          ctx.fillStyle = held[0] ? 'rgba(255,201,74,0.6)' : 'rgba(255,201,74,0.18)'; ctx.fill();
          ctx.font = '34px sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText('🥁', cx, hitY - 120);
        }
      } else {
        ctx.font = 'bold 22px sans-serif'; ctx.fillStyle = '#fff';
        const sc = finalScoreNow().toLocaleString();
        ctx.strokeText(sc, cx, top + 26); ctx.fillText(sc, cx, top + 26);
        if (G.combo >= 3) {
          const s = 1 + Math.min(0.35, G.judgeT * 0.6), cy = top + (hitY - top) * 0.34;
          ctx.save(); ctx.shadowColor = fever ? '#ff6fae' : '#62e3ff'; ctx.shadowBlur = 14;
          ctx.font = `900 ${Math.round(48 * s)}px sans-serif`; ctx.fillStyle = 'rgba(255,255,255,0.95)';
          ctx.fillText(G.combo, cx, cy); ctx.restore();
          ctx.font = 'bold 13px sans-serif'; ctx.fillStyle = '#aab1c5'; ctx.fillText(T('rh.combo'), cx, cy + 34);
        }
        if (G.judge && G.judgeT > 0) {
          ctx.globalAlpha = Math.min(1, G.judgeT * 3);
          const y = top + (hitY - top) * 0.6;
          ctx.save(); ctx.shadowColor = G.judge.j.c; ctx.shadowBlur = 18;
          ctx.font = `italic 900 ${Math.round(28 + G.judgeT * 12)}px sans-serif`; ctx.fillStyle = G.judge.j.c;
          ctx.strokeStyle = '#10131b'; ctx.lineWidth = 5;
          const txt = T('rh.' + G.judge.j.k).toUpperCase();
          ctx.strokeText(txt, cx, y); ctx.fillText(txt, cx, y); ctx.restore();
          if (G.judge.early) { ctx.font = 'bold 14px sans-serif'; ctx.fillStyle = G.judge.early === 'early' ? '#8fd0f0' : '#ffb38a'; ctx.fillText(T(G.judge.early === 'early' ? 'rh.EARLY' : 'rh.LATE'), cx, y + 28); }
          ctx.globalAlpha = 1;
        }
      }
      if (G.yt && !G.started) {
        ctx.font = 'bold 20px sans-serif'; ctx.fillStyle = '#ffc94a';
        ctx.fillText(T('rh.waitVid'), cx, top + (hitY - top) * 0.45);
        if (performance.now() - G.t0 > 4000) { ctx.font = '13px sans-serif'; ctx.fillStyle = '#cfd3e6'; wrapText(T('rh.waitVid2'), cx, top + (hitY - top) * 0.45 + 30, Math.min(total + 40, W - 20), 18); }
      } else if (!G.yt && G.loading) {
        ctx.font = 'bold 22px sans-serif'; ctx.fillStyle = '#ffd166';
        ctx.fillText(T('rh.loading'), cx, top + (hitY - top) * 0.4);
      } else if (!G.yt && (now < 0 || (G.notes.length && now < G.notes[0].time - 1.2 && now < 3))) {
        ctx.font = 'bold 24px sans-serif'; ctx.fillStyle = '#ffd166';
        ctx.fillText(T('rh.ready'), cx, top + (hitY - top) * 0.4);
        ctx.font = 'bold 15px sans-serif'; ctx.fillStyle = '#cfd3e6';
        ctx.fillText(`${G.title} · ${G.sub}`, cx, top + (hitY - top) * 0.4 + 30);
        if (!VALPTouch.isTouch) keyGuide(cx, top + (hitY - top) * 0.4 + 58, Math.min(total + 80, W - 20), G.keys);
      }
      if (lostKeys && G.yt && !G.done && !VALPTouch.isTouch) {
        ctx.font = 'bold 14px sans-serif'; ctx.fillStyle = '#ff9db5'; ctx.fillText(T('rh.clickGame'), cx, top + 54);
      }
    }
  }
  // A small keyboard picture: the keys you play light up in their lane's colour.
  const KB_ROWS = [['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'], ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'], ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/']];
  const KB_CODE = { ';': 'Semicolon', ',': 'Comma', '.': 'Period', '/': 'Slash' };
  function keyGuide(cx, y, maxW, k) {
    const map = KEYMAPS[keyLay][k], col = LANE_LOOK[k].col, s = Math.max(16, Math.min(30, maxW / 11.2)), w0 = s * 10.75, x0 = cx - w0 / 2;
    const key = (x, yy, w, lab, code) => {
      const lane = map[code], on = lane != null;
      ctx.fillStyle = on ? col[lane] : 'rgba(255,255,255,0.07)'; roundRect(x + 1, yy + 1, w - 2, s - 2, 4); ctx.fill();
      ctx.fillStyle = on ? '#10131b' : 'rgba(255,255,255,0.32)'; ctx.font = `bold ${Math.round(s * (on ? 0.5 : 0.4))}px sans-serif`;
      ctx.fillText(lab, x + w / 2, yy + s / 2 + 1);
    };
    ctx.save(); ctx.fillStyle = 'rgba(6,6,14,0.78)'; roundRect(x0 - 8, y - 8, w0 + 16, s * 4 + 16, 10); ctx.fill();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    KB_ROWS.forEach((row, r) => row.forEach((c, i) => key(x0 + ([0, 0.25, 0.75][r] + i) * s, y + r * s, s, c, KB_CODE[c] || 'Key' + c)));
    key(x0 + 2.75 * s, y + 3 * s, s * 5.25, T('rh.spaceKey'), 'Space');
    ctx.restore();
  }
  function wrapText(s, x, y, maxW, lh) {
    const words = s.split(' '); let line = '';
    for (const w of words) { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, y); y += lh; line = w; } else line = t; }
    if (line) ctx.fillText(line, x, y);
  }
  const finalScoreNow = () => G ? Math.round(G.score / Math.max(1, G.total || G.notes.length) * 1000000) : 0;
  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`; }

  // ================== menu ==================
  const show = id => { $(id).hidden = false; }, hide = id => { $(id).hidden = true; };
  function bestTxt(key) { const b = store.get('valp_rhythm_scores', {})[key]; return b ? `${b.grade} · ${b.score.toLocaleString()}${b.fc ? ' ⭐' : ''}` : ''; }
  function renderMenu() {
    document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('gold', b.dataset.tab === tab));
    $('tabs').hidden = !YTS.length;
    if (!YTS.length) tab = 'orig';
    document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('gold', b.dataset.tab === tab));
    $('realIntro').hidden = tab !== 'real';
    if (tab === 'orig') {
      $('songs').innerHTML = SONGS.map((s, si) => {
        const secs = Math.round(dataOf(s).beats * 60 / s.bpm), len = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
        return `<div class="song${si === sel.s ? ' sel' : ''}" style="--sc:${s.color || '#ffc94a'}" data-card="${si}"><div class="top" data-pv="${si}"><span class="emo">${s.emoji}</span><div class="nm"><b>${esc(VALPLang.pick(s.name))}</b><small${s.credit ? ` title="${esc(s.credit)}"` : ''}>${s.keysound || s.stems ? '🎹 ' : ''}${esc(VALPLang.pick(s.genre))} · ${Math.round(s.bpm)} BPM · ${len}${s.artist ? ` · <a href="${esc(s.src)}" target="_blank" rel="noopener">${esc(s.artist)}</a> (${esc(s.license)})` : ''}</small></div><button class="btn small ghost rk" type="button" data-rank="${si}" title="${T('rh.rank')}">🏆</button><span class="pv">${pv.s === si ? '🔊' : '▶'}</span></div>
          <div class="diffs${diffsOf(s).length > 3 ? ' four' : ''}">${DIFFS.map((d, di) => {
            if (!diffsOf(s).includes(d)) return '';
            const b = bestTxt(`${s.id}_${d}${keysSet === 5 ? '_5k' : ''}`), lv = levelOf(s, d, keysSet);
            return `<button class="btn ${DIFF_CLS[di]}${si === sel.s && di === nearDiff(s, sel.d) ? ' pick' : ''}" type="button" data-s="${si}" data-d="${d}">${T('rh.' + d)} <span class="lv">Lv.${lv}</span><small>${b || T('rh.notes', { n: chartOf(s, d, keysSet).length })}</small></button>`;
          }).join('')}</div></div>`;
      }).join('');
    } else {
      $('songs').innerHTML = YTS.map((s, si) => {
        const cs = ytCharts(s), grid = gridOf(s);
        const btns = cs.map((c, ci) => `<button class="btn ${c.key.includes('easy') ? 'green' : c.key.includes('hard') ? 'red' : c.key === 'mine' ? 'gold' : ''}" type="button" data-y="${si}" data-c="${ci}">${esc(c.label)}${c.tag ? ' · ' + esc(c.tag) : ''}<small>${bestTxt(`yt_${s.id}_${c.key}`) || (c.k === 5 ? '5K' : '4K')}</small></button>`).join('');
        return `<div class="song real"><div class="top"><span class="emo">${s.emoji}</span><div class="nm"><b>${esc(VALPLang.pick(s.title))}</b><small>${esc(s.artist)}${grid ? ' · ' + T('rh.bpm', { bpm: grid.bpm }) : ''} · <a href="https://www.youtube.com/watch?v=${s.yt}" target="_blank" rel="noopener">${T('rh.orig')}</a></small></div></div>
          ${cs.length ? `<div class="diffs">${btns}</div>` : `<p class="hint">${T('rh.noChart')}</p>`}
          <div class="row tools"><button class="btn" type="button" data-rec="${si}">${T('rh.make')}</button>${mySong(s.id).grid || mySong(s.id).chart ? `<button class="btn ghost" type="button" data-copy="${si}">${T('rh.copy')}</button>` : ''}</div>
          <div class="codebox" data-box="${si}" hidden><p class="hint"></p><textarea readonly rows="3"></textarea></div></div>`;
      }).join('');
    }
    $('spdVal').textContent = speed.toFixed(1);
    $('offVal').textContent = `${offsetMs > 0 ? '+' : ''}${offsetMs} ms`;
    $('tickBtn').textContent = T(tickOn ? 'rh.on' : 'rh.off');
    $('ksBtn').textContent = T(ksOn ? 'rh.on' : 'rh.off');
    $('keysBtn').textContent = T(keysSet === 5 ? 'rh.keys5' : 'rh.keys4');
    $('layBtn').textContent = T({ near: 'rh.layNear', wide: 'rh.layWide', custom: 'rh.layCustom' }[keyLay], { k: LANES[keysSet].lab.join(' ').replace('SPACE', T('rh.spaceKey')) });
    renderCustom();
    $('laneModBtn').textContent = T({ off: 'rh.modOff', mirror: 'rh.mirror', random: 'rh.random' }[laneMod]);
    $('visModBtn').textContent = T({ off: 'rh.modOff', hidden: 'rh.hidden', sudden: 'rh.sudden' }[visMod]);
  }
  let recSong = null;
  // ---------- choosing songs with the keyboard, and 15-second previews ----------
  const sel = { s: Math.max(0, Math.min(SONGS.length - 1, store.get('valp_rhythm_sel', 0))), d: 1 };
  const pv = { s: -1, src: null, gain: null, timer: 0 };
  function stopPreview() {
    clearTimeout(pv.timer);
    if (pv.src) { try { pv.gain.gain.setTargetAtTime(0, ac.currentTime, 0.08); pv.src.stop(ac.currentTime + 0.4); } catch (e) { /* ignore */ } }
    pv.src = null; if (pv.s >= 0) { pv.s = -1; markPreview(); }
  }
  function markPreview() { document.querySelectorAll('[data-pv] .pv').forEach(el => { el.textContent = +el.parentNode.dataset.pv === pv.s ? '🔊' : '▶'; }); }
  function preview(si) {
    if (!audio()) return;
    stopPreview();
    const song = SONGS[si]; pv.s = si; markPreview();
    loadSong(song).then(({ buf, lead }) => {
      if (pv.s !== si || G) return;
      const d = dataOf(song), c = d.secs.find(x => x.name === 'C') || d.secs[1] || d.secs[0];
      const from = lead + c.from * d.spb, g = ac.createGain(), src = ac.createBufferSource();
      src.buffer = buf; src.connect(g); g.connect(analyserOut());
      g.gain.setValueAtTime(0.0001, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.8, ac.currentTime + 0.5);
      g.gain.setValueAtTime(0.8, ac.currentTime + 13); g.gain.linearRampToValueAtTime(0.0001, ac.currentTime + 15);
      src.start(ac.currentTime, from, 15.2); pv.src = src; pv.gain = g;
      pv.timer = setTimeout(() => { if (pv.s === si) { pv.src = null; pv.s = -1; markPreview(); } }, 15300);
    }).catch(() => { if (pv.s === si) { pv.s = -1; markPreview(); } });
  }
  function analyserOut() { newMaster(); return master; }
  function select(si, di, scroll) {
    sel.s = (si + SONGS.length) % SONGS.length; sel.d = nearDiff(SONGS[sel.s], Math.max(0, Math.min(DIFFS.length - 1, di)));
    store.set('valp_rhythm_sel', sel.s);
    document.querySelectorAll('.song.sel').forEach(el => el.classList.remove('sel'));
    document.querySelectorAll('.btn.pick').forEach(el => el.classList.remove('pick'));
    const card = document.querySelector(`[data-card="${sel.s}"]`);
    if (card) { card.classList.add('sel'); const b = card.querySelector(`[data-d="${DIFFS[sel.d]}"]`); if (b) b.classList.add('pick'); if (scroll) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  addEventListener('keydown', e => {
    if (G || $('menu').hidden || tab !== 'orig' || e.repeat && e.code === 'Enter') return;
    if (e.code === 'ArrowDown' || e.code === 'ArrowUp') { e.preventDefault(); select(sel.s + (e.code === 'ArrowDown' ? 1 : -1), sel.d, true); clearTimeout(pv.kt); pv.kt = setTimeout(() => preview(sel.s), 350); }
    else if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') { e.preventDefault(); select(sel.s, sel.d + (e.code === 'ArrowRight' ? 1 : -1), false); }
    else if (e.code === 'Enter' || e.code === 'Space') { if (!$('rankBox').hidden) return; e.preventDefault(); start(SONGS[sel.s], DIFFS[sel.d]); }
    else if (e.code === 'KeyR') { if ($('rankBox').hidden) openRank(sel.s, sel.d); else hide('rankBox'); }
    else if (e.code === 'Tab' && !e.shiftKey && document.activeElement === document.body) { /* normal tab order */ }
  });
  $('songs').addEventListener('click', e => {
    const rk = e.target.closest('[data-rank]');
    if (rk) { openRank(+rk.dataset.rank, sel.d); return; }
    const p = e.target.closest('[data-pv]');
    if (p && !e.target.closest('a')) { const si = +p.dataset.pv; if (tab === 'orig') { select(si, sel.d, false); if (pv.s === si) stopPreview(); else preview(si); } return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.s != null) return start(SONGS[+b.dataset.s], b.dataset.d);
    if (b.dataset.y != null) { const s = YTS[+b.dataset.y]; return startYT(s, ytCharts(s)[+b.dataset.c]); }
    if (b.dataset.rec != null) { recSong = YTS[+b.dataset.rec]; $('recSongName').textContent = `${recSong.emoji} ${VALPLang.pick(recSong.title)} · ${recSong.artist}`; show('recBox'); return; }
    if (b.dataset.copy != null) copyCode(YTS[+b.dataset.copy], document.querySelector(`[data-box="${b.dataset.copy}"]`));
  });
  document.querySelectorAll('[data-tab]').forEach(b => { b.onclick = () => { tab = b.dataset.tab; store.set('valp_rhythm_tab', tab); renderMenu(); }; });
  $('recBeatBtn').onclick = () => { hide('recBox'); startYT(recSong, null, 'beat'); };
  $('recNotesBtn').onclick = () => { hide('recBox'); startYT(recSong, null, 'notes'); };
  $('recCancel').onclick = () => hide('recBox');
  $('recPlay').onclick = () => { const s = lastRecSong, c = ytCharts(s).find(x => x.key === 'mine'); if (c) startYT(s, c); };
  $('recCopy').onclick = () => copyCode(lastRecSong, $('recCode'));
  $('recAgain').onclick = () => { quitToMenu(); recSong = lastRecSong; $('recSongName').textContent = `${recSong.emoji} ${VALPLang.pick(recSong.title)} · ${recSong.artist}`; show('recBox'); };
  $('recSongs').onclick = quitToMenu;
  $('stopBtn').onclick = () => { if (G && G.rec) recFinish(); };
  const setSpeed = v => { speed = Math.round(Math.max(1, Math.min(5, v)) * 10) / 10; store.set('valp_rhythm_speed', speed); renderMenu(); };
  const setOffset = v => { offsetMs = Math.max(-300, Math.min(300, Math.round(v))); store.set('valp_rhythm_offset', offsetMs); renderMenu(); };
  $('spdDown').onclick = () => setSpeed(speed - 0.5); $('spdUp').onclick = () => setSpeed(speed + 0.5);
  $('offDown').onclick = () => setOffset(offsetMs - 10); $('offUp').onclick = () => setOffset(offsetMs + 10);
  $('tickBtn').onclick = () => { tickOn = !tickOn; store.set('valp_rhythm_tick', tickOn); renderMenu(); };
  $('ksBtn').onclick = () => { ksOn = !ksOn; store.set('valp_rhythm_ks', ksOn); renderMenu(); };
  $('laneModBtn').onclick = () => { laneMod = { off: 'mirror', mirror: 'random', random: 'off' }[laneMod]; store.set('valp_rhythm_lanemod', laneMod); renderMenu(); };
  $('visModBtn').onclick = () => { visMod = { off: 'hidden', hidden: 'sudden', sudden: 'off' }[visMod]; store.set('valp_rhythm_vismod', visMod); renderMenu(); };
  $('rankClose').onclick = () => hide('rankBox');
  $('keysBtn').onclick = () => { keysSet = keysSet === 5 ? 4 : 5; waitLane = -1; store.set('valp_rhythm_keys', keysSet); renderMenu(); };
  $('layBtn').onclick = () => { keyLay = { wide: 'near', near: 'custom', custom: 'wide' }[keyLay]; store.set('valp_rhythm_lay', keyLay); waitLane = -1; renderMenu(); };
  // ---------- my own keys: tap a lane, then press the key for it ----------
  let waitLane = -1;
  function renderCustom() {
    const box = $('customKeys'); if (!box) return;
    box.hidden = keyLay !== 'custom';
    if (box.hidden) return;
    const col = LANE_LOOK[keysSet].col;
    box.innerHTML = `<div class="lanes">${customKeys[keysSet].map((c, i) => `<button class="btn ck${i === waitLane ? ' wait' : ''}" type="button" data-ck="${i}" style="border-bottom:4px solid ${col[i]}">${i === waitLane ? '⌨️ ?' : keyName(c).replace('SPACE', T('rh.spaceKey'))}</button>`).join('')}</div>
      <p class="hint">${T(waitLane >= 0 ? 'rh.ckWait' : 'rh.ckHint', { n: waitLane + 1 })}</p>
      <button class="btn ghost" type="button" data-ckreset="1">${T('rh.ckReset')}</button>`;
  }
  $('customKeys').addEventListener('click', e => {
    const b = e.target.closest('[data-ck],[data-ckreset]'); if (!b) return;
    if (b.dataset.ckreset) { customKeys[keysSet] = DEF_CUSTOM[keysSet].slice(); waitLane = -1; saveCustom(); return; }
    const i = +b.dataset.ck; waitLane = waitLane === i ? -1 : i; renderCustom();
  });
  function saveCustom() { store.set('valp_rhythm_custom', customKeys); buildCustom(); renderMenu(); }
  // Runs before every other key handler (capture), so the key only sets the lane.
  addEventListener('keydown', e => {
    if (waitLane < 0 || G || e.vgp) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.code === 'Escape') { waitLane = -1; renderCustom(); return; }
    if (KEY_BLOCKED.test(e.code)) { const p = $('customKeys').querySelector('p'); if (p) p.textContent = T('rh.ckBlocked', { k: keyName(e.code) }); return; }
    const a = customKeys[keysSet], old = a.indexOf(e.code);
    if (old >= 0 && old !== waitLane) a[old] = a[waitLane];   // that key was on another lane: swap them
    a[waitLane] = e.code; waitLane = -1; saveCustom();
  }, true);
  addEventListener('keyup', e => { if (waitLane >= 0 && !G && !e.vgp) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  $('pauseBtn').onclick = () => pause(true);
  $('resumeBtn').onclick = () => pause(false);
  $('restartBtn').onclick = () => { if (ac && ac.state === 'suspended') ac.resume(); again(); };
  $('quitBtn').onclick = quitToMenu; $('songsBtn').onclick = quitToMenu;
  $('againBtn').onclick = again;
  VALPLang.onChange(renderMenu);
  VALPTouch.exitButton({ ask: () => G && !G.done, onExit: () => { stopAudio(); stopVideo(); } });

  resize();
  renderMenu();
  requestAnimationFrame(frame);
  // composed songs that use recorded instrument samples show whose samples they are (CC BY needs the credit)
  $('smpCredit').textContent = SONGS.filter(s => s.sampleCredit).map(s => `${s.emoji} ${VALPLang.pick(s.name)} instruments: ${s.sampleCredit}`).join(' / ');
  window.__rhythm = { SONGS, YTS, chartOf, levelOf, loadSong, autoChart, gridFrom, press, release, startYT, ytCharts, Y, get G() { return G; }, get held() { return held.slice(); }, get now() { return G ? songTime() - offsetMs / 1000 : 0; } };   // for testing
})();
