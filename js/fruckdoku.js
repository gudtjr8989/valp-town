// VALP Town - Fruckdoku: the frog pond puzzle (opened from the little pond next to Fruckee's pond)
//   Rules: one frog in each row, each column and each coloured patch; frogs never touch, not even
//   diagonally. A wrong frog costs a heart (3 hearts). 500 levels (js/fruckdoku_levels.js), unlocked in order.
//   Score per clear = 100 + level + 50 per heart left + speed bonus (150, minus 1 per 2 seconds).
//   Members: best score per level and progress saved (supabase/fruckdoku.sql); guests: this device only.
//   English / Korean / Vietnamese: the shared 🌐 language menu (js/lang.js, one choice for the whole site).
(async () => {
  const LV = window.FRUCK_LEVELS, TRICK = window.FRUCK_TRICK, CHAP = window.FRUCK_CHAPTERS;
  const N = 10, MAX_HEARTS = 3, COUNT = LV.length, PAGE = 50;
  const COLORS = ['#9bd77a', '#f7a8c4', '#ffd66b', '#8fd0f0', '#c9b6f2', '#ffb38a', '#ece0bd', '#6fd6c0', '#d1a77e', '#b6c3dc'];
  const FROG = 'images/character/fruckee_pixel.png';             // the menu title
  // the pieces on the board: Fruckee heads (tools/fruckdoku_pieces.ps1 in the backup); the player picks one
  const PIECES = ['fruckee', 'blushy', 'derpy'];
  const pieceSrc = id => `images/fruckdoku/piece_${id}.png?v=20261208a`;
  let piece = 'fruckee';
  try { const p = localStorage.getItem('valp_fruck_piece'); if (PIECES.includes(p)) piece = p; } catch (e) { /* ignore */ }
  const { esc, rpc } = VALP;
  const $ = id => document.getElementById(id);

  // ================== texts ==================
  const TEXT = {
    en: {
      back: '⬅ Back to town', lb: '🏆 Leaderboard', close: 'Close',
      sub: 'Fruckee\'s pond puzzle · 500 levels',
      play: n => `▶ Play level ${n}`, allDone: '🏆 All 500 cleared!', rules: '📖 Rules',
      page: (a, b) => `Levels ${a}–${b}`, level: n => `Level ${n}`,
      chap: t => `Trick ${t}: ${TRICKS.en[t - 1][0]}`,
      stats: (m, s) => `Furthest <b>${m}</b> · Total <b>${s}</b>`, guestStats: (m, s) => `Furthest <b>${m}</b> · Total <b>${s}</b> (guest: this device only)`,
      loading: 'Loading...', statsNA: 'Progress unavailable',
      undo: '↶ Undo', restart: '⟳ Restart', hint: '💡 Hint', autoX: 'Auto ✕', levels: '☰ Levels',
      help: 'Tap once: ✕. Tap the same cell again within 2 seconds: frog. Tap an old ✕: clear it. Drag to mark many ✕ (or to clear them).',
      hintCost: 'A hint places one frog and costs a heart.', hintNo: 'Hints need at least 2 hearts.',
      rulesTitle: '📖 How to play',
      rulesList: [
        'Place 10 frogs: <b>one in each row</b>, <b>one in each column</b> and <b>one in each coloured patch</b>.',
        'Frogs <b>never touch</b>, not even diagonally.',
        'Tap a cell once: ✕ (no frog here). Tap the <b>same cell again within 2 seconds</b>: frog. Tapping an older ✕ clears it, so no frog is placed by accident. Drag to mark many cells with ✕.',
        'A wrong frog costs a <b>heart</b>. You have 3. Every level has exactly one answer, so no guessing is needed.',
        'Score: 100 + level number, +50 per heart left, + up to 150 for speed. Your best score on each level counts.',
        'Stuck? <b>💡 Hint</b> lights up the next step and explains why. Each hint adds 20 seconds to your time.'
      ],
      tricksTitle: 'Tricks you have learned',
      newTrick: t => `New trick! (${t}/5)`, gotIt: 'Got it!', ok: 'OK',
      clear: n => `Level ${n} cleared!`, time: 'Time', heartsLeft: 'Hearts left', base: 'Clear (100 + level)', speed: 'Speed bonus', total: 'Score',
      saving: 'Saving...', saved: (b, t) => `Saved. Best on this level: ${b} · Total: ${t}`, newBest: 'New best!',
      saveFail: 'Not saved: ', guestNote: 'Guests: progress stays on this device and is not on the leaderboard.',
      next: 'Next level ▶', toMenu: '☰ Levels', again: '⟳ Play again',
      lost: 'Out of hearts!', lostBody: 'The frogs hopped away. Try this pond again?', retry: '⟳ Try again',
      locked: 'Clear the level before it first.',
      lbTitle: '🏆 Fruckdoku Leaderboard', tabLevel: 'Furthest level', tabScore: 'Total score',
      lbNote: 'Ties: whoever got there first ranks higher.', empty: 'No one yet. Be the first!', loadFail: 'Could not load: ',
      lvShort: 'Lv', pts: 'pts',
      pick: 'Your frog:', pieceNames: ['Fruckee', 'Blushy', 'Derpy'],
      sound: on => on ? '🔊 Sound' : '🔈 Muted', frogs: n => `🐸 ${n}/10`,
      doIt: '✓ Do it', hintOk: 'OK', hintPen: s => `+${s}s`, hintsUsed: (n, s) => `💡 Hints used: ${n} (+${s}s each)`,
      help2: 'Keyboard: arrows move · X or Space = ✕ · F or Enter = frog · Z = undo · H = hint',
      colors: ['green', 'pink', 'yellow', 'blue', 'purple', 'orange', 'cream', 'mint', 'brown', 'grey'],
      unit: u => u.t === 'row' ? `row ${u.n + 1}` : (u.t === 'col' ? `column ${u.n + 1}` : `the ${TEXT.en.colors[u.n]} patch`),
      units: us => us.length < 3 ? us.join(' and ') : us.slice(0, -1).join(', ') + ' and ' + us[us.length - 1],
      why: {
        wrong: () => 'One of your ✕ marks is hiding a frog (the glowing cell). Clear it and look again.',
        near: () => 'The glowing cells share a row, column or patch with a frog, or touch one. No frog fits there: they are all ✕.',
        t1: U => `${cap(U[0])} has only <b>one free cell</b> left, so its frog goes there.`,
        t2: U => `All free cells of ${U[0]} are in ${U[1]}. So ${U[1]}'s frog belongs to ${U[0]}, and the <b>other cells of ${U[1]}</b> are ✕.`,
        t3: U => `Imagine a frog on the red cell: ${U[0]} would have <b>no free cell left</b>. So the red cell is ✕.`,
        t4: (A, B) => `All free cells of ${A} lie inside ${B}. So the frogs of ${B} all belong to ${A}, and the <b>red cells</b> are ✕.`,
        t5: U => U[0] ? `Try a frog on the red cell and follow the easy tricks: ${U[0]} <b>runs out of room</b>. So the red cell is ✕.`
                      : 'Try a frog on the red cell and follow the easy tricks: something <b>runs out of room</b>. So the red cell is ✕.'
      },
      reveal: 'No easy step found, so here is a frog (costs a heart).'
    },
    vi: {
      back: '⬅ Về thị trấn', lb: '🏆 Bảng xếp hạng', close: 'Đóng',
      sub: 'Câu đố ao của Fruckee · 500 màn',
      play: n => `▶ Chơi màn ${n}`, allDone: '🏆 Đã qua cả 500 màn!', rules: '📖 Luật chơi',
      page: (a, b) => `Màn ${a}–${b}`, level: n => `Màn ${n}`,
      chap: t => `Mẹo ${t}: ${TRICKS.vi[t - 1][0]}`,
      stats: (m, s) => `Xa nhất <b>${m}</b> · Tổng <b>${s}</b>`, guestStats: (m, s) => `Xa nhất <b>${m}</b> · Tổng <b>${s}</b> (khách: chỉ trên máy này)`,
      loading: 'Đang tải...', statsNA: 'Không tải được tiến độ',
      undo: '↶ Hoàn tác', restart: '⟳ Làm lại', hint: '💡 Gợi ý', autoX: 'Tự ✕', levels: '☰ Các màn',
      help: 'Chạm một lần: ✕. Chạm lại ô đó trong 2 giây: ếch. Chạm vào ✕ cũ: xóa nó. Kéo để đánh ✕ nhiều ô (hoặc xóa chúng).',
      hintCost: 'Một gợi ý đặt một con ếch và tốn một trái tim.', hintNo: 'Cần ít nhất 2 trái tim để dùng gợi ý.',
      rulesTitle: '📖 Cách chơi',
      rulesList: [
        'Đặt 10 con ếch: <b>mỗi hàng một con</b>, <b>mỗi cột một con</b> và <b>mỗi vùng màu một con</b>.',
        'Các con ếch <b>không bao giờ chạm nhau</b>, kể cả theo đường chéo.',
        'Chạm một ô một lần: ✕ (không có ếch ở đây). Chạm <b>lại ô đó trong 2 giây</b>: ếch. Chạm vào ✕ cũ sẽ xóa nó, nên không lỡ tay đặt ếch. Kéo để đánh ✕ nhiều ô.',
        'Đặt sai ếch sẽ mất một <b>trái tim</b>. Bạn có 3. Mỗi màn chỉ có đúng một đáp án, nên không cần đoán.',
        'Điểm: 100 + số màn, +50 cho mỗi trái tim còn lại, + tối đa 150 cho tốc độ. Điểm cao nhất của mỗi màn được tính.',
        'Bí? <b>💡 Gợi ý</b> làm sáng bước tiếp theo và giải thích tại sao. Mỗi gợi ý cộng 20 giây vào thời gian.'
      ],
      tricksTitle: 'Các mẹo bạn đã học',
      newTrick: t => `Mẹo mới! (${t}/5)`, gotIt: 'Hiểu rồi!', ok: 'OK',
      clear: n => `Qua màn ${n}!`, time: 'Thời gian', heartsLeft: 'Tim còn lại', base: 'Qua màn (100 + số màn)', speed: 'Thưởng tốc độ', total: 'Điểm',
      saving: 'Đang lưu...', saved: (b, t) => `Đã lưu. Cao nhất màn này: ${b} · Tổng: ${t}`, newBest: 'Kỷ lục mới!',
      saveFail: 'Chưa lưu: ', guestNote: 'Khách: tiến độ chỉ lưu trên máy này và không lên bảng xếp hạng.',
      next: 'Màn tiếp ▶', toMenu: '☰ Các màn', again: '⟳ Chơi lại',
      lost: 'Hết tim rồi!', lostBody: 'Lũ ếch nhảy đi mất rồi. Thử lại cái ao này nhé?', retry: '⟳ Thử lại',
      locked: 'Hãy qua màn trước đó trước.',
      lbTitle: '🏆 Bảng xếp hạng Fruckdoku', tabLevel: 'Màn xa nhất', tabScore: 'Tổng điểm',
      lbNote: 'Bằng nhau: ai tới trước xếp trên.', empty: 'Chưa có ai. Hãy là người đầu tiên!', loadFail: 'Không tải được: ',
      lvShort: 'Màn', pts: 'điểm',
      pick: 'Ếch của bạn:', pieceNames: ['Fruckee', 'Blushy', 'Derpy'],
      sound: on => on ? '🔊 Âm thanh' : '🔈 Tắt tiếng', frogs: n => `🐸 ${n}/10`,
      doIt: '✓ Làm luôn', hintOk: 'OK', hintPen: s => `+${s} giây`, hintsUsed: (n, s) => `💡 Đã dùng gợi ý: ${n} (+${s} giây mỗi lần)`,
      help2: 'Bàn phím: mũi tên để di chuyển · X hoặc Space = ✕ · F hoặc Enter = ếch · Z = hoàn tác · H = gợi ý',
      colors: ['xanh lá', 'hồng', 'vàng', 'xanh dương', 'tím', 'cam', 'kem', 'xanh bạc hà', 'nâu', 'xám'],
      unit: u => u.t === 'row' ? `hàng ${u.n + 1}` : (u.t === 'col' ? `cột ${u.n + 1}` : `vùng ${TEXT.vi.colors[u.n]}`),
      units: us => us.length < 3 ? us.join(' và ') : us.slice(0, -1).join(', ') + ' và ' + us[us.length - 1],
      why: {
        wrong: () => 'Một dấu ✕ của bạn đang che một con ếch (ô phát sáng). Hãy xóa nó và nhìn lại.',
        near: () => 'Các ô phát sáng chung hàng, cột hoặc vùng với một con ếch, hoặc chạm vào nó. Không con ếch nào đặt được ở đó: tất cả đều là ✕.',
        t1: U => `${cap(U[0])} chỉ còn <b>một ô trống</b>, nên ếch phải ở đó.`,
        t2: U => `Mọi ô trống của ${U[0]} đều nằm trong ${U[1]}. Vậy ếch của ${U[1]} thuộc về ${U[0]}, và <b>các ô còn lại của ${U[1]}</b> là ✕.`,
        t3: U => `Thử tưởng tượng có ếch ở ô đỏ: ${U[0]} sẽ <b>không còn ô trống nào</b>. Vậy ô đỏ là ✕.`,
        t4: (A, B) => `Mọi ô trống của ${A} đều nằm trong ${B}. Vậy các con ếch của ${B} đều thuộc về ${A}, và <b>các ô đỏ</b> là ✕.`,
        t5: U => U[0] ? `Thử đặt ếch ở ô đỏ rồi làm theo các mẹo dễ: ${U[0]} <b>hết chỗ</b>. Vậy ô đỏ là ✕.`
                      : 'Thử đặt ếch ở ô đỏ rồi làm theo các mẹo dễ: có chỗ <b>hết chỗ</b>. Vậy ô đỏ là ✕.'
      },
      reveal: 'Không tìm thấy bước dễ nào, nên đây là một con ếch (tốn một trái tim).'
    },
    ko: {
      back: '⬅ 마을로 돌아가기', lb: '🏆 순위표', close: '닫기',
      sub: '프러키의 연못 퍼즐 · 500 레벨',
      play: n => `▶ ${n} 레벨 하기`, allDone: '🏆 500 레벨 모두 클리어!', rules: '📖 규칙',
      page: (a, b) => `${a}–${b} 레벨`, level: n => `${n} 레벨`,
      chap: t => `기술 ${t}: ${TRICKS.ko[t - 1][0]}`,
      stats: (m, s) => `최고 <b>${m}</b> 레벨 · 총점 <b>${s}</b>`, guestStats: (m, s) => `최고 <b>${m}</b> 레벨 · 총점 <b>${s}</b> (손님: 이 기기에만 저장)`,
      loading: '불러오는 중...', statsNA: '기록을 불러올 수 없어요',
      undo: '↶ 되돌리기', restart: '⟳ 처음부터', hint: '💡 힌트', autoX: '자동 ✕', levels: '☰ 레벨',
      help: '한 번 탭: ✕. 2초 안에 같은 칸을 한 번 더: 개구리. 오래된 ✕를 탭하면 지워져요. 드래그하면 ✕를 여러 칸에 (또는 지우기).',
      hintCost: '힌트는 개구리 한 마리를 놓아 주고 하트 1개가 들어요.', hintNo: '힌트는 하트가 2개 이상일 때만 쓸 수 있어요.',
      rulesTitle: '📖 하는 방법',
      rulesList: [
        '개구리 10마리를 놓으세요: <b>가로줄마다 한 마리</b>, <b>세로줄마다 한 마리</b>, <b>색깔 구역마다 한 마리</b>.',
        '개구리끼리는 <b>절대 닿으면 안 돼요</b>. 대각선도 안 돼요.',
        '칸을 한 번 탭: ✕ (여기는 개구리 없음). <b>2초 안에 같은 칸을 한 번 더</b> 탭: 개구리. 오래된 ✕를 탭하면 지워져서 실수로 개구리가 놓이지 않아요. 드래그하면 여러 칸에 ✕.',
        '틀린 곳에 개구리를 놓으면 <b>하트</b>가 하나 줄어요. 하트는 3개. 모든 레벨은 답이 딱 하나라서 찍을 필요가 없어요.',
        '점수: 100 + 레벨 번호, 남은 하트마다 +50, 빠르면 최대 +150. 레벨마다 최고 점수가 기록돼요.',
        '막히면 <b>💡 힌트</b>: 다음 단계를 빛내 주고 이유를 알려 줘요. 힌트 한 번에 시간 +20초.'
      ],
      tricksTitle: '배운 기술',
      newTrick: t => `새 기술! (${t}/5)`, gotIt: '알겠어요!', ok: '확인',
      clear: n => `${n} 레벨 클리어!`, time: '시간', heartsLeft: '남은 하트', base: '클리어 (100 + 레벨)', speed: '속도 보너스', total: '점수',
      saving: '저장 중...', saved: (b, t) => `저장됨. 이 레벨 최고: ${b} · 총점: ${t}`, newBest: '최고 기록!',
      saveFail: '저장 안 됨: ', guestNote: '손님은 기록이 이 기기에만 남고 순위표에는 올라가지 않아요.',
      next: '다음 레벨 ▶', toMenu: '☰ 레벨', again: '⟳ 다시 하기',
      lost: '하트가 다 떨어졌어요!', lostBody: '개구리들이 도망갔어요. 이 연못 다시 해 볼까요?', retry: '⟳ 다시 하기',
      locked: '앞 레벨을 먼저 깨야 해요.',
      lbTitle: '🏆 프럭도쿠 순위표', tabLevel: '최고 레벨', tabScore: '총점',
      lbNote: '같으면 먼저 도달한 사람이 위예요.', empty: '아직 아무도 없어요. 첫 번째가 되어 보세요!', loadFail: '불러오지 못했어요: ',
      lvShort: 'Lv', pts: '점',
      pick: '내 개구리:', pieceNames: ['프러키', '부끄 프러키', '멍 프러키'],
      sound: on => on ? '🔊 소리' : '🔈 꺼짐', frogs: n => `🐸 ${n}/10`,
      doIt: '✓ 해 줘', hintOk: '확인', hintPen: s => `+${s}초`, hintsUsed: (n, s) => `💡 힌트 ${n}번 (한 번에 +${s}초)`,
      help2: '키보드: 화살표 이동 · X 또는 스페이스 = ✕ · F 또는 엔터 = 개구리 · Z = 되돌리기 · H = 힌트',
      colors: ['초록', '분홍', '노랑', '하늘', '보라', '주황', '크림', '민트', '갈색', '회색'],
      unit: u => u.t === 'row' ? `${u.n + 1}번째 가로줄` : (u.t === 'col' ? `${u.n + 1}번째 세로줄` : `${TEXT.ko.colors[u.n]} 구역`),
      units: us => us.join(', '),
      why: {
        wrong: () => '내가 친 ✕ 하나 밑에 개구리가 숨어 있어요 (빛나는 칸). 지우고 다시 생각해 보세요.',
        near: () => '빛나는 칸들은 개구리와 같은 줄이나 구역에 있거나 개구리와 닿아 있어요. 개구리가 못 가니까 모두 ✕예요.',
        t1: U => `${U[0]}에 <b>빈칸이 하나만</b> 남았어요. 그래서 개구리는 거기예요.`,
        t2: U => `${U[0]}의 빈칸이 모두 ${U[1]}에 있어요. 그러니 ${U[1]}의 개구리는 ${U[0]} 거예요. <b>${U[1]}의 나머지 칸</b>은 ✕예요.`,
        t3: U => `빨간 칸에 개구리가 있다고 상상해 보세요. 그러면 ${U[0]}에 <b>빈칸이 하나도 안 남아요</b>. 그래서 빨간 칸은 ✕예요.`,
        t4: (A, B) => `${A}의 빈칸은 모두 ${B} 안에만 있어요. 그러니 ${B}의 개구리는 모두 ${A} 차지예요. 그래서 <b>빨간 칸</b>은 ✕예요.`,
        t5: U => U[0] ? `빨간 칸에 개구리를 놓아 보고 쉬운 기술을 따라가 보세요. ${U[0]}에 <b>자리가 없어져요</b>. 그래서 빨간 칸은 ✕예요.`
                      : '빨간 칸에 개구리를 놓아 보고 쉬운 기술을 따라가 보세요. 어딘가 <b>자리가 없어져요</b>. 그래서 빨간 칸은 ✕예요.'
      },
      reveal: '쉬운 다음 단계를 못 찾아서 개구리 하나를 알려 줄게요 (하트 1개).'
    }
  };
  // the five tricks: [name, how it works]
  const TRICKS = {
    en: [
      ['One free cell', 'If a row, column or patch has only <b>one free cell</b> left, the frog goes there. Around every frog, all 8 cells are empty, and so is the rest of its row, column and patch.'],
      ['Patch in one line', 'If all the free cells of a patch are in <b>one row</b>, that row\'s frog belongs to the patch, so the <b>rest of the row</b> is empty. The same works for columns, and the other way round (a row whose free cells are all in one patch).'],
      ['Blocking', 'Imagine a frog on a cell. If it would leave some row, column or patch with <b>no free cell at all</b>, that cell must be ✕.'],
      ['Groups', 'If <b>2 patches</b> fit inside the same <b>2 rows</b>, those two rows\' frogs belong to them, so the other cells of those rows are empty. It works with 3 or 4 patches too, and with columns.'],
      ['Try a frog', 'Pick a cell and imagine a frog there. Follow the easy tricks: if something <b>runs out of room</b>, the frog can\'t go there, so mark it ✕.']
    ],
    vi: [
      ['Một ô trống', 'Nếu một hàng, cột hoặc vùng chỉ còn <b>một ô trống</b>, ếch phải ở đó. Quanh mỗi con ếch, cả 8 ô đều trống, và phần còn lại của hàng, cột và vùng của nó cũng vậy.'],
      ['Vùng trên một đường', 'Nếu mọi ô trống của một vùng nằm trên <b>một hàng</b>, ếch của hàng đó thuộc về vùng ấy, nên <b>phần còn lại của hàng</b> đều trống. Với cột cũng vậy, và ngược lại (một hàng có mọi ô trống nằm trong một vùng).'],
      ['Chặn đường', 'Tưởng tượng có ếch ở một ô. Nếu nó khiến một hàng, cột hoặc vùng nào đó <b>không còn ô trống nào</b>, ô đó phải là ✕.'],
      ['Nhóm', 'Nếu <b>2 vùng</b> nằm gọn trong cùng <b>2 hàng</b>, ếch của hai hàng đó thuộc về hai vùng ấy, nên các ô khác của hai hàng đều trống. Với 3 hoặc 4 vùng cũng vậy, và với cột cũng thế.'],
      ['Thử đặt ếch', 'Chọn một ô và tưởng tượng có ếch ở đó. Làm theo các mẹo dễ: nếu có chỗ <b>hết chỗ</b>, ếch không thể ở đó, nên đánh ✕.']
    ],
    ko: [
      ['마지막 한 칸', '가로줄, 세로줄, 구역에 <b>빈칸이 하나만</b> 남으면 개구리는 거기예요. 개구리 주변 8칸, 그리고 같은 줄과 같은 구역의 나머지 칸은 모두 비어 있어요.'],
      ['한 줄에 모인 구역', '어떤 구역의 빈칸이 모두 <b>한 가로줄</b>에 있으면, 그 줄의 개구리는 그 구역 거예요. 그래서 <b>그 줄의 나머지 칸</b>은 비어 있어요. 세로줄도 같고, 반대로(빈칸이 모두 한 구역에 있는 줄)도 돼요.'],
      ['막히는 칸', '어떤 칸에 개구리를 놓았다고 상상해 보세요. 그러면 어떤 줄이나 구역에 <b>빈칸이 하나도 안 남는다면</b>, 그 칸은 ✕예요.'],
      ['구역 묶음', '<b>구역 2개</b>가 같은 <b>가로줄 2개</b> 안에 다 들어가면, 그 두 줄의 개구리는 그 구역들 거예요. 그래서 그 줄의 다른 칸은 비어 있어요. 구역 3~4개, 세로줄도 똑같아요.'],
      ['개구리 놓아보기', '한 칸을 골라 개구리가 있다고 상상하고 쉬운 기술을 따라가 보세요. 어딘가 <b>자리가 없어지면</b> 그 칸에는 개구리가 못 가요. ✕ 하세요.']
    ]
  };
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  // the language comes from the shared 🌐 menu (js/lang.js): English / 한국어 / Tiếng Việt for the whole site
  let lang = window.VALPLang ? VALPLang.get() : 'en';
  if (!TEXT[lang]) lang = 'en';
  const L = () => TEXT[lang];

  // ================== who am I, progress ==================
  let me = null;
  try { me = await VALP.getPlayer(); } catch (e) { me = null; }
  if (!me) {
    if (location.protocol !== 'file:') { location.replace('login.html'); return; }
    me = { game_name: 'Tester', is_guest: true };   // a local file:// copy, for testing
  }
  const isGuest = me.is_guest === true;
  const PKEY = 'valp_fruck_' + (isGuest ? 'guest' : me.game_name.toLowerCase());
  let prog = { max: 0, best: {} };   // best: level -> best score
  try { const p = JSON.parse(localStorage.getItem(PKEY) || 'null'); if (p && p.best) prog = { max: +p.max || 0, best: p.best }; } catch (e) { /* ignore */ }
  const saveLocal = () => { try { localStorage.setItem(PKEY, JSON.stringify(prog)); } catch (e) { /* private mode */ } };
  const total = () => Object.values(prog.best).reduce((a, b) => a + (+b || 0), 0);
  let autoX = true;
  try { autoX = localStorage.getItem('valp_fruck_autox') !== '0'; } catch (e) { /* ignore */ }
  let statsOk = isGuest ? true : null;
  const HINT_SECS = 20;

  // ---------- little sounds (Web Audio, no files) ----------
  let soundOn = true;
  try { soundOn = localStorage.getItem('valp_fruck_sound') !== '0'; } catch (e) { /* ignore */ }
  let actx = null;
  function tone(f, t0, dur, type = 'sine', vol = 0.15, f2) {
    const o = actx.createOscillator(), v = actx.createGain(), t = actx.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(v); v.connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function sfx(name, n = 0) {
    if (!soundOn) return;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      if (name === 'x') tone(900, 0, 0.05, 'triangle', 0.06, 600);
      else if (name === 'clear') tone(500, 0, 0.05, 'triangle', 0.05, 700);
      else if (name === 'frog') { const b = 330 * Math.pow(2, n / 12); tone(b * 0.6, 0, 0.08, 'sine', 0.2, b * 1.4); tone(b * 1.5, 0.07, 0.12, 'triangle', 0.08); }
      else if (name === 'bad') { tone(160, 0, 0.25, 'sawtooth', 0.08, 90); tone(120, 0.05, 0.25, 'square', 0.04, 70); }
      else if (name === 'hint') { [880, 1175, 1568].forEach((f, k) => tone(f, k * 0.06, 0.18, 'sine', 0.06)); }
      else if (name === 'win') { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, k) => tone(f, k * 0.09, k > 4 ? 0.35 : 0.14, 'triangle', 0.1)); }
      else if (name === 'lose') { [392, 330, 262, 196].forEach((f, k) => tone(f, k * 0.14, 0.2, 'triangle', 0.09)); }
    } catch (e) { /* no sound on this device */ }
  }   // null = loading, false = failed

  const score = (lv, secs, hearts) => 100 + lv + 50 * hearts + Math.max(0, 150 - Math.floor(secs / 2));
  const trickOf = lv => +TRICK[lv - 1];
  const chapterStart = lv => CHAP.includes(lv);
  const fmt = s => { s = Math.floor(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  function showStats() {
    const T = L();
    $('stats').innerHTML = statsOk ? (isGuest ? T.guestStats : T.stats)(prog.max, total()) : esc(statsOk === null ? T.loading : T.statsNA);
  }

  // ================== screens ==================
  let screen = 'menu', page = 0, g = null;

  function showMenu() {
    screen = 'menu'; stopClock(); document.body.classList.remove('playing'); cursor = -1;
    const T = L(), nextLv = Math.min(prog.max + 1, COUNT);
    const a = page * PAGE + 1, b = Math.min(COUNT, a + PAGE - 1);
    let grid = '';
    for (let lv = a; lv <= b; lv++) {
      if (chapterStart(lv) || lv === a) grid += `${lv === a ? '' : '</div>'}<div class="chap">${esc(T.chap(trickOf(lv)))}</div><div class="lvgrid">`;
      const done = prog.best[lv] != null, open = lv <= prog.max + 1;
      const cls = done ? 'done' : (lv === prog.max + 1 ? 'next' : (open ? '' : 'locked'));
      grid += `<button class="lv t${trickOf(lv)} ${cls}" type="button" data-lv="${lv}" ${open ? '' : 'aria-disabled="true"'}>${lv}${done ? `<small>${prog.best[lv]}</small>` : ''}</button>`;
    }
    grid += '</div>';
    $('view').innerHTML = `
      <div class="title"><img src="${FROG}" alt=""><div><h1>FRUCKDOKU</h1><p>${esc(T.sub)}</p></div></div>
      <div class="menu-btns">
        <button class="btn gold" id="playBtn" type="button">${esc(prog.max >= COUNT ? T.allDone : T.play(nextLv))}</button>
        <button class="btn ghost" id="rulesBtn" type="button">${esc(T.rules)}</button>
      </div>
      <div class="pick"><span>${esc(T.pick)}</span>
        ${PIECES.map((id, k) => `<button class="btn ghost piece ${id === piece ? 'on' : ''}" type="button" data-piece="${id}" aria-pressed="${id === piece}">
          <img src="${pieceSrc(id)}" alt=""><small>${esc(T.pieceNames[k])}</small></button>`).join('')}
      </div>
      <div class="pager"><button class="btn ghost" id="prevPg" type="button" ${page ? '' : 'disabled'}>◀</button>
        <span>${esc(T.page(a, b))}</span>
        <button class="btn ghost" id="nextPg" type="button" ${b < COUNT ? '' : 'disabled'}>▶</button></div>
      ${grid}`;
    $('playBtn').onclick = () => startLevel(nextLv);
    $('rulesBtn').onclick = showRules;
    $('view').querySelectorAll('.piece').forEach(el => el.onclick = () => {
      piece = el.dataset.piece;
      try { localStorage.setItem('valp_fruck_piece', piece); } catch (e) { /* ignore */ }
      showMenu();
    });
    $('prevPg').onclick = () => { page--; showMenu(); };
    $('nextPg').onclick = () => { page++; showMenu(); };
    $('view').querySelectorAll('.lv').forEach(el => el.onclick = () => {
      const lv = +el.dataset.lv;
      if (lv > prog.max + 1) return modal(`<p>${esc(L().locked)}</p><div class="btns"><button class="btn" type="button" data-close>${esc(L().ok)}</button></div>`);
      startLevel(lv);
    });
  }

  // ---------- pop-up window ----------
  function modal(html, onClose) {
    $('modalBox').innerHTML = html;
    $('modal').hidden = false;
    pauseClock();
    $('modalBox').querySelectorAll('[data-close]').forEach(b => b.onclick = () => closeModal(onClose));
  }
  function closeModal(then) { $('modal').hidden = true; resumeClock(); if (then) then(); }

  function trickTip(t) {
    const [name, how] = TRICKS[lang][t - 1];
    return `<div class="tip"><b>${t}. ${esc(name)}</b><br>${how}</div>`;
  }
  function showRules() {
    const T = L();
    const learned = Math.max(1, trickOf(Math.min(prog.max + 1, COUNT)));
    let tips = '';
    for (let t = 1; t <= learned; t++) tips += trickTip(t) + '<div style="height:6px"></div>';
    modal(`<h2>${esc(T.rulesTitle)}</h2><ul>${T.rulesList.map(x => `<li>${x}</li>`).join('')}</ul>
      <h3>${esc(T.tricksTitle)}</h3>${tips}
      <div class="btns"><button class="btn" type="button" data-close>${esc(T.ok)}</button></div>`);
  }

  // ================== playing a level ==================
  // cell values: 0 empty, 1 ✕ (by you), 2 ✕ (auto, shown as a dot), 3 frog
  function startLevel(lv) {
    if (lv < 1 || lv > COUNT || lv > prog.max + 1) return;
    const s = LV[lv - 1];
    g = {
      lv, reg: [...s.slice(0, 100)].map(Number), sol: [...s.slice(100)].map(Number),
      cells: Array(100).fill(0), hearts: MAX_HEARTS, undo: [], secs: 0, done: false, hints: 0
    };
    page = Math.floor((lv - 1) / PAGE);
    screen = 'play';
    buildBoard();
    startClock();
    // the first level of each chapter teaches its trick (once, until cleared)
    if (chapterStart(lv) && prog.best[lv] == null) {
      const T = L();
      modal(`<h2>${esc(T.newTrick(trickOf(lv)))}</h2>${trickTip(trickOf(lv))}
        ${lv === 1 ? `<ul>${T.rulesList.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
        <div class="btns"><button class="btn gold" type="button" data-close>${esc(T.gotIt)}</button></div>`);
    }
  }

  function buildBoard() {
    const T = L(), r = g.reg;
    shown = null; disarm();
    let cells = '';
    for (let i = 0; i < 100; i++) {
      const y = Math.floor(i / N), x = i % N, cls = ['c'];
      if (y === 0 || r[i - N] !== r[i]) cls.push('bt');
      if (y === N - 1 || r[i + N] !== r[i]) cls.push('bb');
      if (x === 0 || r[i - 1] !== r[i]) cls.push('bl');
      if (x === N - 1 || r[i + 1] !== r[i]) cls.push('br');
      cells += `<div class="${cls.join(' ')}" data-i="${i}" style="--c:${COLORS[r[i]]}"></div>`;
    }
    document.body.classList.add('playing');
    $('view').innerHTML = `
      <div class="bar"><h2>${esc(T.level(g.lv))}<small>${esc(T.chap(trickOf(g.lv)))}</small></h2>
        <span class="count" id="count"></span>
        <span class="hearts" id="hearts"></span><span class="clock" id="clock">${fmt(g.secs)}</span></div>
      <div class="boardwrap"><div class="board" id="board">${cells}</div><div class="fx" id="fx"></div></div>
      <div class="hintbox" id="hintBox" hidden></div>
      <div class="tools">
        <button class="btn ghost" id="undoBtn" type="button">${esc(T.undo)}</button>
        <button class="btn gold" id="hintBtn" type="button">${esc(T.hint)}</button>
        <button class="btn ghost ${autoX ? 'on' : ''}" id="autoBtn" type="button" aria-pressed="${autoX}">${esc(T.autoX)}</button>
        <button class="btn ghost" id="soundBtn" type="button" aria-pressed="${soundOn}">${esc(T.sound(soundOn))}</button>
        <button class="btn ghost w4" id="restartBtn" type="button">${esc(T.restart)}</button>
        <button class="btn ghost w4" id="menuBtn" type="button">${esc(T.levels)}</button>
        <button class="btn ghost w4" id="rules2Btn" type="button">${esc(T.rules)}</button>
      </div>
      <p class="help">${esc(T.help)}<span class="kb"><br>${esc(T.help2)}</span></p>`;
    $('undoBtn').onclick = undo;
    $('restartBtn').onclick = () => startLevel(g.lv);
    $('hintBtn').onclick = hint;
    $('autoBtn').onclick = () => {
      autoX = !autoX;
      try { localStorage.setItem('valp_fruck_autox', autoX ? '1' : '0'); } catch (e) { /* ignore */ }
      $('autoBtn').classList.toggle('on', autoX); $('autoBtn').setAttribute('aria-pressed', autoX);
    };
    $('soundBtn').onclick = () => {
      soundOn = !soundOn;
      try { localStorage.setItem('valp_fruck_sound', soundOn ? '1' : '0'); } catch (e) { /* ignore */ }
      $('soundBtn').textContent = L().sound(soundOn); $('soundBtn').setAttribute('aria-pressed', soundOn);
      sfx('x');
    };
    $('menuBtn').onclick = showMenu;
    $('rules2Btn').onclick = showRules;
    hookBoard($('board'));
    render();
  }

  function render() {
    const els = $('board').children;
    for (let i = 0; i < 100; i++) {
      const v = g.cells[i], el = els[i];
      el.classList.toggle('x', v === 1);
      el.classList.toggle('ax', v === 2);
      el.classList.toggle('cur', cursor === i);
      const hasFrog = !!el.firstChild;
      if (v === 3 && !hasFrog) el.innerHTML = `<img src="${pieceSrc(piece)}" alt="frog">`;
      if (v !== 3 && hasFrog) el.innerHTML = '';
    }
    const frogs = g.cells.filter(v => v === 3).length;
    $('count').textContent = L().frogs(frogs);
    $('hearts').innerHTML = '♥'.repeat(g.hearts) + `<i>${'♥'.repeat(MAX_HEARTS - g.hearts)}</i>`;
    $('hintBtn').disabled = g.done;
  }

  // ---------- little effects ----------
  function popFrog(i) {
    const el = $('board').children[i];
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
    const ring = document.createElement('span'); ring.className = 'rip'; el.appendChild(ring);
    setTimeout(() => ring.remove(), 650);
    // a wave runs along the frog's row, column and patch
    const y = Math.floor(i / N), x = i % N, els = $('board').children;
    for (let k = 0; k < 100; k++) {
      const ky = Math.floor(k / N), kx = k % N;
      if (k === i || !(ky === y || kx === x || g.reg[k] === g.reg[i])) continue;
      const e = els[k];
      e.style.setProperty('--d', (Math.max(Math.abs(ky - y), Math.abs(kx - x)) * 35) + 'ms');
      e.classList.remove('wave'); void e.offsetWidth; e.classList.add('wave');
    }
  }
  function floatText(txt, cls) {
    const f = document.createElement('div'); f.className = 'float ' + (cls || ''); f.textContent = txt;
    $('fx').appendChild(f); setTimeout(() => f.remove(), 1200);
  }
  function confetti() {
    const box = $('fx'), bits = ['🐸', '✨', '🌸', '💧', '⭐', '🍀'];
    for (let k = 0; k < 28; k++) {
      const b = document.createElement('span'); b.className = 'conf';
      b.textContent = bits[k % bits.length];
      b.style.left = (Math.random() * 100) + '%';
      b.style.setProperty('--dx', ((Math.random() - 0.5) * 120) + 'px');
      b.style.animationDelay = (Math.random() * 0.5) + 's';
      b.style.fontSize = (14 + Math.random() * 14) + 'px';
      box.appendChild(b); setTimeout(() => b.remove(), 2600);
    }
  }

  // ---------- tapping and dragging ----------
  function hookBoard(board) {
    let drag = null;
    const cellAt = (x, y) => { const el = document.elementFromPoint(x, y); const c = el && el.closest && el.closest('.c'); return c && board.contains(c) ? +c.dataset.i : -1; };
    board.addEventListener('pointerdown', e => {
      if (g.done || drag) return;
      const i = cellAt(e.clientX, e.clientY); if (i < 0) return;
      e.preventDefault();
      if (e.pointerType !== 'mouse') cursor = -1;
      drag = { id: e.pointerId, start: i, last: i, mode: null };
      try { board.setPointerCapture(e.pointerId); } catch (err) { /* moves still reach the board */ }
    });
    board.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const i = cellAt(e.clientX, e.clientY);
      if (i < 0 || i === drag.last) return;
      if (!drag.mode) {
        const v = g.cells[drag.start];
        drag.mode = v === 0 ? 'mark' : (v === 3 ? 'none' : 'clear');
        pushUndo();
        paint(drag.start, drag.mode);
      }
      drag.last = i;
      if (paint(i, drag.mode)) sfx(drag.mode === 'mark' ? 'x' : 'clear');
      clearHint();
      render();
    });
    const end = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null;
      if (e.type === 'pointerup' && !d.mode) tap(d.start);
    };
    board.addEventListener('pointerup', end);
    board.addEventListener('pointercancel', end);
    board.addEventListener('contextmenu', e => e.preventDefault());
  }
  function paint(i, mode) {
    if (mode === 'mark' && g.cells[i] === 0) { g.cells[i] = 1; return true; }
    if (mode === 'clear' && (g.cells[i] === 1 || g.cells[i] === 2)) { g.cells[i] = 0; return true; }
    return false;
  }
  function pushUndo() { g.undo.push(g.cells.slice()); if (g.undo.length > 300) g.undo.shift(); }
  function undo() { if (g.done || !g.undo.length) return; disarm(); g.cells = g.undo.pop(); clearHint(); sfx('clear'); render(); }

  function tap(i) {
    if (g.done) return;
    const v = g.cells[i];
    if (v === 3 || v === 2) return;            // a frog is right for sure; an auto ✕ is wrong for sure
    clearHint();
    pushUndo();
    const now = performance.now(), quick = armed && armed.i === i && now - armed.t <= DOUBLE_MS;
    disarm();
    if (v === 0) {
      g.cells[i] = 1; sfx('x');
      // a second tap on this cell within 2 seconds places a frog
      armed = { i, t: now, timer: setTimeout(disarm, DOUBLE_MS) };
      const el = $('board').children[i]; el.classList.remove('armed'); void el.offsetWidth; el.classList.add('armed');
    } else if (quick) placeFrog(i);
    else { g.cells[i] = 0; sfx('clear'); }   // an older ✕: tapping clears it (no frog by accident)
    render();
  }
  const DOUBLE_MS = 2000;
  let armed = null;
  function disarm() {
    if (!armed) return;
    clearTimeout(armed.timer);
    const el = $('board') && $('board').children[armed.i];
    if (el) el.classList.remove('armed');
    armed = null;
  }

  function placeFrog(i, fromHint) {
    const y = Math.floor(i / N), x = i % N;
    if (g.sol[y] !== x) {
      g.hearts--;
      g.cells[i] = 1;
      sfx('bad');
      const el = $('board').children[i];
      el.classList.remove('bad'); void el.offsetWidth; el.classList.add('bad');
      const hb = $('hearts'); hb.classList.remove('hurt'); void hb.offsetWidth; hb.classList.add('hurt');
      if (navigator.vibrate) try { navigator.vibrate(80); } catch (e) { /* ignore */ }
      if (g.hearts <= 0) { g.done = true; render(); setTimeout(lose, 450); }
      return;
    }
    g.cells[i] = 3;
    if (autoX || fromHint) {
      for (let k = 0; k < 100; k++) {
        if (g.cells[k] !== 0) continue;
        const ky = Math.floor(k / N), kx = k % N;
        if (ky === y || kx === x || g.reg[k] === g.reg[i] || (Math.abs(ky - y) <= 1 && Math.abs(kx - x) <= 1)) g.cells[k] = 2;
      }
    }
    const n = g.cells.filter(v => v === 3).length;
    render();
    popFrog(i);
    sfx('frog', n);
    if (n === N) {
      g.done = true; clearHint(); render();
      // celebrate on the board first, then the score window
      setTimeout(() => {
        if (!$('board')) return;
        [...$('board').children].forEach((el, k) => el.style.setProperty('--d', ((k % N) * 60) + 'ms'));
        $('board').classList.add('won'); sfx('win'); confetti();
      }, 250);
      setTimeout(win, 1500);
    }
  }

  // ---------- hints: light up the next logical step and say why (each hint adds HINT_SECS to the clock) ----------
  let shown = null;   // the step on screen
  function clearHint() {
    shown = null;
    if (!$('board')) return;
    [...$('board').children].forEach(el => el.classList.remove('hu', 'hf', 'hx'));
    if ($('hintBox')) $('hintBox').hidden = true;
  }
  function hint() {
    if (g.done) return;
    clearHint();
    let step = null;
    try { step = window.FruckHint ? FruckHint.next(g.reg, g.sol, g.cells) : null; } catch (e) { console.warn(e); }
    if (!step) return revealFrog();
    const T = L(), els = $('board').children;
    g.hints = (g.hints || 0) + 1;
    g.secs += HINT_SECS; tick();
    floatText(T.hintPen(HINT_SECS), 'pen');
    sfx('hint');
    step.units.forEach(u => u.cells.forEach(k => els[k].classList.add('hu')));
    if (step.kind === 'wrong' || step.kind === 'near') step.focus.forEach(k => els[k].classList.add('hu'));
    if (step.frog >= 0) els[step.frog].classList.add('hf');
    if (step.kind === 'wrong') els[step.cell].classList.add('hf');
    step.xs.forEach(k => els[k].classList.add('hx'));
    const U = step.units.map(T.unit);
    let why;
    if (step.kind === 't4') {
      const half = step.units.length / 2;
      why = T.why.t4(T.units(U.slice(0, half)), T.units(U.slice(half)));
    } else why = T.why[step.kind](U);
    shown = step;
    const box = $('hintBox');
    const tag = step.trick ? `<span class="tag">${esc(T.chap(step.trick))}</span>` : '';
    box.innerHTML = `${tag}<p>${why}</p><div class="hbtns">
      <button class="btn ghost" type="button" id="hClose">${esc(T.hintOk)}</button>
      <button class="btn gold" type="button" id="hDo">${esc(T.doIt)}</button></div>`;
    box.hidden = false;
    $('hClose').onclick = clearHint;
    $('hDo').onclick = applyHint;
  }
  function applyHint() {
    const s = shown;
    if (!s || g.done) return clearHint();
    clearHint();
    pushUndo();
    if (s.kind === 'wrong') { g.cells[s.cell] = 0; sfx('clear'); }
    else {
      s.xs.forEach(k => { if (g.cells[k] === 0) g.cells[k] = s.kind === 'near' ? 2 : 1; });
      if (s.xs.length) sfx('x');
      if (s.frog >= 0 && g.cells[s.frog] === 0) placeFrog(s.frog, true);
    }
    render();
  }
  // no logical step found (should not happen): the old hint, one frog for a heart
  function revealFrog() {
    if (g.hearts < 2) return modal(`<p>${esc(L().hintNo)}</p><div class="btns"><button class="btn" type="button" data-close>${esc(L().ok)}</button></div>`);
    let bestRow = -1, bestOpen = 1e9;
    for (let y = 0; y < N; y++) {
      const i = y * N + g.sol[y];
      if (g.cells[i] === 3) continue;
      const R = g.reg[i];
      const open = g.cells.filter((v, k) => g.reg[k] === R && v === 0).length;
      if (open < bestOpen) { bestOpen = open; bestRow = y; }
    }
    if (bestRow < 0) return;
    floatText(L().reveal, 'pen');
    pushUndo();
    g.hearts--;
    const i = bestRow * N + g.sol[bestRow];
    if (g.cells[i] !== 0) g.cells[i] = 0;
    placeFrog(i, true);
    render();
  }

  // ---------- keyboard (desktop): arrows, X/Space, F/Enter, Z, H ----------
  let cursor = -1;
  addEventListener('keydown', e => {
    if (screen !== 'play' || !g || !$('modal').hidden || !$('lb').hidden) return;
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const k = e.key, dirs = { ArrowUp: -N, ArrowDown: N, ArrowLeft: -1, ArrowRight: 1 };
    if (k in dirs) {
      e.preventDefault();
      if (cursor < 0) cursor = 44;
      else {
        const nx = cursor % N + (k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : 0);
        const ny = Math.floor(cursor / N) + (k === 'ArrowUp' ? -1 : k === 'ArrowDown' ? 1 : 0);
        if (nx >= 0 && nx < N && ny >= 0 && ny < N) cursor = ny * N + nx;
      }
      return render();
    }
    if (g.done) return;
    const lk = k.toLowerCase();
    if ((lk === 'x' || k === ' ') && cursor >= 0) {
      e.preventDefault();
      const v = g.cells[cursor];
      if (v === 0 || v === 1 || v === 2) { clearHint(); pushUndo(); g.cells[cursor] = v === 0 ? 1 : 0; sfx(v === 0 ? 'x' : 'clear'); render(); }
    } else if ((lk === 'f' || k === 'Enter') && cursor >= 0) {
      e.preventDefault();
      if (g.cells[cursor] === 0 || g.cells[cursor] === 1) { clearHint(); pushUndo(); placeFrog(cursor); render(); }
    } else if (lk === 'z') { e.preventDefault(); undo(); }
    else if (lk === 'h') { e.preventDefault(); hint(); }
  });

  // ---------- clock (counts only while the page is visible and no pop-up is open) ----------
  let clockOn = false, clockPaused = false, lastTick = 0, timer = null;
  function startClock() { stopClock(); clockOn = true; clockPaused = false; lastTick = performance.now(); timer = setInterval(tick, 250); }
  function stopClock() { clockOn = false; if (timer) clearInterval(timer); timer = null; }
  function pauseClock() { if (clockOn) { tick(); clockPaused = true; } }
  function resumeClock() { if (clockOn) { clockPaused = false; lastTick = performance.now(); } }
  function tick() {
    const now = performance.now();
    if (clockOn && !clockPaused && !g.done && !document.hidden) g.secs += (now - lastTick) / 1000;
    lastTick = now;
    if ($('clock')) $('clock').textContent = fmt(g.secs);
  }
  document.addEventListener('visibilitychange', () => { lastTick = performance.now(); });

  // ---------- win / lose ----------
  function win() {
    stopClock();
    const T = L(), lv = g.lv, secs = Math.max(1, Math.round(g.secs * 10) / 10), h = g.hearts;
    const sc = score(lv, secs, h), speed = Math.max(0, 150 - Math.floor(secs / 2));
    const oldBest = prog.best[lv];
    // guests (and members, until the server answers) keep their progress on this device
    if (oldBest == null || sc > oldBest) prog.best[lv] = sc;
    prog.max = Math.max(prog.max, lv);
    saveLocal(); showStats();
    const next = lv < COUNT;
    modal(`<h2>🐸 ${esc(T.clear(lv))}</h2>
      <table class="sc">
        <tr><td>${esc(T.time)}</td><td class="r">${fmt(secs)}</td><td class="r">+${speed}</td></tr>
        <tr><td>${esc(T.heartsLeft)}</td><td class="r">${'♥'.repeat(h)}</td><td class="r">+${50 * h}</td></tr>
        <tr><td>${esc(T.base)}</td><td></td><td class="r">+${100 + lv}</td></tr>
        <tr class="tot"><td>${esc(T.total)}</td><td></td><td class="r">${sc}</td></tr>
      </table>
      ${oldBest != null && sc > oldBest ? `<p style="color:var(--gold)">${esc(T.newBest)}</p>` : ''}
      ${g.hints ? `<p class="hint">${esc(T.hintsUsed(g.hints, HINT_SECS))}</p>` : ''}
      <p id="saveMsg" class="hint">${esc(isGuest ? T.guestNote : T.saving)}</p>
      <div class="btns">
        <button class="btn ghost" type="button" id="wMenu">${esc(T.toMenu)}</button>
        <button class="btn ghost" type="button" id="wAgain">${esc(T.again)}</button>
        ${next ? `<button class="btn gold" type="button" id="wNext">${esc(T.next)}</button>` : ''}
      </div>`);
    $('wMenu').onclick = () => { closeModal(); showMenu(); };
    $('wAgain').onclick = () => { closeModal(); startLevel(lv); };
    if (next) $('wNext').onclick = () => { closeModal(); startLevel(lv + 1); };
    if (!isGuest) saveClear(lv, secs, h);
  }

  async function saveClear(lv, secs, h) {
    const T = L();
    try {
      const rows = await rpc('record_fruck_clear', { p_level: lv, p_time: secs, p_hearts: h });
      const r = rows && rows[0];
      if (r) {
        prog.best[lv] = Math.max(+r.best_score || 0, prog.best[lv] || 0);
        prog.max = Math.max(prog.max, +r.max_level || 0);
        saveLocal(); showStats();
        if ($('saveMsg')) $('saveMsg').textContent = L().saved(r.best_score, r.total_score);
      }
    } catch (e) {
      if ($('saveMsg')) $('saveMsg').textContent = T.saveFail + (e.message || e);
    }
  }

  function lose() {
    stopClock(); sfx('lose');
    const T = L();
    modal(`<h2>💔 ${esc(T.lost)}</h2><p>${esc(T.lostBody)}</p>
      <div class="btns"><button class="btn ghost" type="button" id="lMenu">${esc(T.toMenu)}</button>
      <button class="btn gold" type="button" id="lRetry">${esc(T.retry)}</button></div>`);
    $('lMenu').onclick = () => { closeModal(); showMenu(); };
    $('lRetry').onclick = () => { closeModal(); startLevel(g.lv); };
  }

  // ================== leaderboard ==================
  let lbTab = 'level';
  async function loadLeaderboard() {
    const T = L(), body = $('lbBody');
    body.innerHTML = `<p class="hint">${esc(T.loading)}</p>`;
    const mine = n => n && n.toLowerCase() === me.game_name.toLowerCase() ? ' class="me"' : '';
    const day = d => { try { return new Date(d).toLocaleDateString(({ ko: 'ko-KR', vi: 'vi-VN' })[lang] || 'en-GB', { month: 'short', day: 'numeric' }); } catch (e) { return ''; } };
    try {
      const rows = await rpc(lbTab === 'level' ? 'fruck_top_level' : 'fruck_top_score');
      body.innerHTML = rows.length ? `<table class="lb">${rows.map((r, i) => lbTab === 'level'
        ? `<tr${mine(r.game_name)}><td>${i + 1}</td><td>${esc(r.game_name)}</td><td class="d">${esc(day(r.reached_at))}</td><td class="r">${r.total_score} ${esc(T.pts)}</td><td class="r"><b>${esc(T.lvShort)} ${r.max_level}</b></td></tr>`
        : `<tr${mine(r.game_name)}><td>${i + 1}</td><td>${esc(r.game_name)}</td><td class="d">${esc(day(r.reached_at))}</td><td class="r">${esc(T.lvShort)} ${r.max_level}</td><td class="r"><b>${r.total_score} ${esc(T.pts)}</b></td></tr>`
      ).join('')}</table>` : `<p class="hint">${esc(T.empty)}</p>`;
    } catch (e) { body.innerHTML = `<p class="hint">${esc(T.loadFail)}${esc(e.message || e)}</p>`; }
  }
  $('lbBtn').onclick = () => { $('lb').hidden = false; pauseClock(); loadLeaderboard(); };
  const closeLb = () => { $('lb').hidden = true; if ($('modal').hidden) resumeClock(); };
  $('lbClose').onclick = closeLb;
  $('lb').addEventListener('click', e => { if (e.target.id === 'lb') closeLb(); });
  document.querySelectorAll('#lb .tabs .btn').forEach(b => b.onclick = () => {
    lbTab = b.dataset.tab;
    document.querySelectorAll('#lb .tabs .btn').forEach(x => x.classList.toggle('on', x === b));
    loadLeaderboard();
  });
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!$('lb').hidden) closeLb();
  });

  // ================== language ==================
  function applyLang() {
    const T = L();
    document.documentElement.lang = lang;
    $('backBtn').textContent = T.back; $('lbBtn').textContent = T.lb;
    $('lbTitle').textContent = T.lbTitle; $('tabLevel').textContent = T.tabLevel; $('tabScore').textContent = T.tabScore;
    $('lbClose').textContent = T.close; $('lbNote').textContent = T.lbNote;
    showStats();
    if (screen === 'menu') showMenu();
    else if (g) {   // redraw the play screen with the same board
      const keep = g;
      buildBoard(); g = keep; render();
    }
    if (!$('lb').hidden) loadLeaderboard();
  }
  if (window.VALPLang) VALPLang.onChange(l => { lang = TEXT[l] ? l : 'en'; applyLang(); });

  // ================== start ==================
  page = Math.floor(Math.min(prog.max, COUNT - 1) / PAGE);
  applyLang();
  if (!isGuest) {
    try {
      const rows = await rpc('my_fruck_levels');
      const best = {};
      let max = 0;
      for (const r of rows) { best[r.level] = +r.best_score; max = Math.max(max, +r.level); }
      prog = { max, best };   // the server is the record for members
      saveLocal();
      statsOk = true;
      if (screen === 'menu') { page = Math.floor(Math.min(prog.max, COUNT - 1) / PAGE); showMenu(); }
    } catch (e) { console.warn(e); statsOk = false; }
    showStats();
  }
  // test hook for local checks (file:// only)
  if (location.protocol === 'file:') window.__fruck = { get g() { return g; }, startLevel, tap, hint, undo, showMenu, get prog() { return prog; } };
})();
