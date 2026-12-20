// VALP Town - Typing Race (⌨️ 타자 레이스). Korean / English / mixed word typing.
//   Solo: race 3 computer runners (slow / normal / fast) to the flag.
//   Online: like poker. Lobby presence channel 'typing-lobby' lists open rooms; a room is the channel
//   'typing-room-<id>'. The host presses Start and sends one 'start' (seed + word set) so every screen gets
//   the same words. Each player then sends one small 'p' message per finished word (about 1 every 2 s).
//   Speed is shown in 타수 (keystrokes per minute): a Hangul syllable counts its jamo keys (각 = 3).
//   Best record: localStorage valp_best_typing.
VALPLang.add({
  en: {
    'ty.back': '⬅ Back to town', 'ty.feedback': '💬 Feedback', 'ty.title': 'Typing Race',
    'ty.intro': 'Type the word and press Space or Enter. First to the flag wins!',
    'ty.words': 'Words:', 'ty.mix': 'Mixed', 'ty.solo': '🏃 Solo race vs computer', 'ty.cpuSpeed': 'Computer speed:',
    'ty.easy': '🐢 Slow', 'ty.normal': '🐇 Normal', 'ty.hard': '🚀 Fast', 'ty.go': '▶ Start race',
    'ty.online': '🌐 Online race with members', 'ty.make': '➕ Make a race room', 'ty.connecting': 'Connecting...',
    'ty.offline': 'Online rooms are not available right now. Solo still works!', 'ty.openRooms': 'Open race rooms:',
    'ty.noRooms': 'No open rooms yet. Make one!', 'ty.nobody': 'Nobody else is here right now. Make a room and wait, or race the computer.',
    'ty.roomOf': "{name}'s race", 'ty.roomNote': '{n} waiting · {wl}', 'ty.playing': 'racing', 'ty.looking': 'looking around', 'ty.join': 'Join',
    'ty.start': '▶ Start', 'ty.cancel': 'Leave', 'ty.open': 'Your room is open! When everyone is here, press Start.',
    'ty.joining': "Joining {name}'s room...", 'ty.inRoom': 'Waiting for {name} to start...', 'ty.you': ' (you)', 'ty.host': '👑 host',
    'ty.need2': 'Wait for at least 1 more player.', 'ty.closed': 'That room closed.', 'ty.cantJoin': "Couldn't join that room. Try again.",
    'ty.cantConnect': 'Could not connect. Try again.', 'ty.hostLeft': 'The host left. Back to the menu.',
    'ty.help': 'Space or Enter = next word · a wrong word shakes, fix it and try again', 'ty.quit': '✕ Quit race',
    'ty.hudWords': 'Word {n}/{t}', 'ty.hudSpm': '{n} strokes/min', 'ty.hudTime': '⏱ {s}s', 'ty.tap': '👆 Tap the box and type!',
    'ty.leftSec': '🏁 {name} finished! {s}s left', 'ty.spmLong': 'strokes/min', 'ty.acc': 'accuracy', 'ty.time': 'time',
    'ty.newRec': '🎉 New best record!', 'ty.again': '▶ Race again', 'ty.menu': 'Menu', 'ty.won': '🏆 You won!',
    'ty.place': 'You finished {p}', 'ty.dnf': "Time's up!", 'ty.best': 'Best: <b>{n}</b> strokes/min', 'ty.noBest': 'Best: -',
    'ty.done': '{s}s', 'ty.wordsOf': '{n}/{t} words', 'ty.gone': 'left', 'ty.backRoom': '▶ Back to the room',
    'wl.ko': 'Korean', 'wl.en': 'English', 'wl.mix': 'Mixed',
    'ty.howTitle': '⌨️ How to play', 'ty.how1': 'Look at the big word', 'ty.how2': 'Type it the same', 'ty.how3': 'Space or Enter: next word!',
    'ty.how4': '20 words. Reach the 🏁 flag before the others! Green letters = right, a red line = a mistake. Type right words in a row for a 🔥 combo.',
    'ty.how5': 'On a computer, the 한/영 key switches between Korean and English typing.', 'ty.howOk': '▶ Got it!',
    'ty.combo': '🔥 {n} combo', 'ty.needEn': '⌨️ This word is English: switch your keyboard to English (한/영 key)',
    'ty.needKo': '⌨️ This word is Korean: switch your keyboard to Korean (한/영 key)',
    'ty.share': '📤 Share result', 'ty.shared': 'Shared!', 'ty.copied': 'Copied! Paste it in the chat.', 'ty.copyFail': 'Could not copy. Text:\n{text}',
    'ty.shareText': '⌨️ VALP Town Typing Race ({wl}): {spm} strokes/min · {acc}% · {place}', 'ty.bestCombo': 'best combo 🔥{n}',
    'p.1': '1st', 'p.2': '2nd', 'p.3': '3rd', 'p.n': '{n}th'
  },
  ko: {
    'ty.back': '⬅ 마을로', 'ty.feedback': '💬 의견', 'ty.title': '타자 레이스',
    'ty.intro': '단어를 치고 스페이스나 엔터! 먼저 깃발에 닿으면 우승!',
    'ty.words': '단어:', 'ty.mix': '섞어서', 'ty.solo': '🏃 혼자 레이스 (컴퓨터와)', 'ty.cpuSpeed': '컴퓨터 빠르기:',
    'ty.easy': '🐢 느림', 'ty.normal': '🐇 보통', 'ty.hard': '🚀 빠름', 'ty.go': '▶ 레이스 시작',
    'ty.online': '🌐 멤버와 온라인 레이스', 'ty.make': '➕ 레이스 방 만들기', 'ty.connecting': '연결 중...',
    'ty.offline': '지금은 온라인 방을 쓸 수 없어요. 혼자 레이스는 돼요!', 'ty.openRooms': '열린 레이스 방:',
    'ty.noRooms': '아직 열린 방이 없어요. 하나 만들어 보세요!', 'ty.nobody': '지금 다른 사람이 없어요. 방을 만들고 기다리거나 컴퓨터와 해 보세요.',
    'ty.roomOf': '{name}의 레이스', 'ty.roomNote': '{n}명 대기 · {wl}', 'ty.playing': '레이스 중', 'ty.looking': '둘러보는 중', 'ty.join': '참가',
    'ty.start': '▶ 시작', 'ty.cancel': '나가기', 'ty.open': '방을 열었어요! 다 모이면 시작을 누르세요.',
    'ty.joining': '{name}의 방에 들어가는 중...', 'ty.inRoom': '{name}이(가) 시작하기를 기다리는 중...', 'ty.you': ' (나)', 'ty.host': '👑 방장',
    'ty.need2': '한 명 이상 더 들어오면 시작할 수 있어요.', 'ty.closed': '그 방이 닫혔어요.', 'ty.cantJoin': '그 방에 들어가지 못했어요. 다시 해 보세요.',
    'ty.cantConnect': '연결하지 못했어요. 다시 해 보세요.', 'ty.hostLeft': '방장이 나갔어요. 메뉴로 돌아가요.',
    'ty.help': '스페이스나 엔터 = 다음 단어 · 틀리면 흔들려요, 고쳐서 다시!', 'ty.quit': '✕ 그만하기',
    'ty.hudWords': '단어 {n}/{t}', 'ty.hudSpm': '{n}타', 'ty.hudTime': '⏱ {s}초', 'ty.tap': '👆 입력칸을 누르고 쳐 보세요!',
    'ty.leftSec': '🏁 {name} 도착! {s}초 남았어요', 'ty.spmLong': '타수 (분당)', 'ty.acc': '정확도', 'ty.time': '걸린 시간',
    'ty.newRec': '🎉 최고 기록!', 'ty.again': '▶ 한 번 더', 'ty.menu': '메뉴', 'ty.won': '🏆 우승!',
    'ty.place': '{p}로 들어왔어요', 'ty.dnf': '시간 끝!', 'ty.best': '최고: <b>{n}</b>타', 'ty.noBest': '최고: -',
    'ty.done': '{s}초', 'ty.wordsOf': '{n}/{t} 단어', 'ty.gone': '나감', 'ty.backRoom': '▶ 방으로 돌아가기',
    'wl.ko': '한글', 'wl.en': '영어', 'wl.mix': '섞어서',
    'ty.howTitle': '⌨️ 하는 방법', 'ty.how1': '큰 글씨 단어를 보고', 'ty.how2': '똑같이 쳐요', 'ty.how3': '스페이스나 엔터: 다음 단어!',
    'ty.how4': '단어 20개. 다른 선수보다 먼저 🏁 깃발에 닿아요! 초록 글자 = 맞음, 빨간 밑줄 = 틀림. 연속으로 맞히면 🔥 콤보!',
    'ty.how5': '컴퓨터에서는 한/영 키로 한글과 영어를 바꿔요.', 'ty.howOk': '▶ 알겠어요!',
    'ty.combo': '🔥 {n} 콤보', 'ty.needEn': '⌨️ 영어 단어예요: 한/영 키를 눌러 영어로 바꿔요',
    'ty.needKo': '⌨️ 한글 단어예요: 한/영 키를 눌러 한글로 바꿔요',
    'ty.share': '📤 결과 공유', 'ty.shared': '공유했어요!', 'ty.copied': '복사했어요! 채팅에 붙여넣기 하세요.', 'ty.copyFail': '복사하지 못했어요. 내용:\n{text}',
    'ty.shareText': '⌨️ 발프타운 타자 레이스 ({wl}): {spm}타 · 정확도 {acc}% · {place}', 'ty.bestCombo': '최고 콤보 🔥{n}',
    'p.1': '1등', 'p.2': '2등', 'p.3': '3등', 'p.n': '{n}등'
  },
  // Tiếng Việt (no vi text = English)
  vi: {
    'ty.back': '⬅ Về thị trấn', 'ty.feedback': '💬 Góp ý', 'ty.title': 'Đua gõ phím', 'ty.intro': 'Gõ từ rồi bấm Space hoặc Enter. Ai đến lá cờ trước sẽ thắng!',
    'ty.words': 'Bộ từ:', 'ty.mix': 'Trộn', 'ty.solo': '🏃 Đua một mình với máy', 'ty.cpuSpeed': 'Tốc độ của máy:', 'ty.easy': '🐢 Chậm',
    'ty.normal': '🐇 Thường', 'ty.hard': '🚀 Nhanh', 'ty.go': '▶ Bắt đầu đua', 'ty.online': '🌐 Đua online với thành viên',
    'ty.make': '➕ Tạo phòng đua', 'ty.connecting': 'Đang kết nối...', 'ty.offline': 'Hiện chưa thể chơi phòng online. Vẫn đua một mình được!',
    'ty.openRooms': 'Phòng đua đang mở:', 'ty.noRooms': 'Chưa có phòng nào. Hãy tạo một phòng!', 'ty.nobody': 'Hiện không có ai khác ở đây. Tạo phòng rồi chờ, hoặc đua với máy.',
    'ty.roomOf': 'Cuộc đua của {name}', 'ty.roomNote': '{n} người chờ · {wl}', 'ty.playing': 'đang đua', 'ty.looking': 'đang dạo quanh',
    'ty.join': 'Vào', 'ty.start': '▶ Bắt đầu', 'ty.cancel': 'Rời đi', 'ty.open': 'Phòng của bạn đã mở! Khi mọi người đã đến, bấm Bắt đầu.',
    'ty.joining': 'Đang vào phòng của {name}...', 'ty.inRoom': 'Đang chờ {name} bắt đầu...', 'ty.you': ' (bạn)', 'ty.host': '👑 chủ phòng',
    'ty.need2': 'Chờ thêm ít nhất 1 người nữa.', 'ty.closed': 'Phòng đó đã đóng.', 'ty.cantJoin': 'Không vào được phòng đó. Thử lại nhé.',
    'ty.cantConnect': 'Không kết nối được. Thử lại nhé.', 'ty.hostLeft': 'Chủ phòng đã rời đi. Quay về menu.', 'ty.help': 'Space hoặc Enter = từ tiếp theo · từ sai sẽ rung, sửa rồi thử lại',
    'ty.quit': '✕ Bỏ cuộc đua', 'ty.hudWords': 'Từ {n}/{t}', 'ty.hudSpm': '{n} phím/phút', 'ty.hudTime': '⏱ {s}s', 'ty.tap': '👆 Chạm vào ô và gõ!',
    'ty.leftSec': '🏁 {name} đã về đích! Còn {s}s', 'ty.spmLong': 'phím/phút', 'ty.acc': 'độ chính xác', 'ty.time': 'thời gian',
    'ty.newRec': '🎉 Kỷ lục mới!', 'ty.again': '▶ Đua lại', 'ty.menu': 'Menu', 'ty.won': '🏆 Bạn thắng!', 'ty.place': 'Bạn về hạng {p}',
    'ty.dnf': 'Hết giờ!', 'ty.best': 'Kỷ lục: <b>{n}</b> phím/phút', 'ty.noBest': 'Kỷ lục: -', 'ty.done': '{s}s', 'ty.wordsOf': '{n}/{t} từ',
    'ty.gone': 'đã rời', 'ty.backRoom': '▶ Quay lại phòng', 'wl.ko': 'Tiếng Hàn', 'wl.en': 'Tiếng Anh', 'wl.mix': 'Trộn',
    'ty.howTitle': '⌨️ Cách chơi', 'ty.how1': 'Nhìn từ to ở giữa', 'ty.how2': 'Gõ y hệt', 'ty.how3': 'Space hoặc Enter: sang từ tiếp!',
    'ty.how4': '20 từ. Đến lá cờ 🏁 trước mọi người! Chữ xanh = đúng, gạch đỏ = sai. Gõ đúng liên tiếp để có 🔥 combo.',
    'ty.how5': 'Trên máy tính, phím 한/영 chuyển giữa gõ tiếng Hàn và tiếng Anh.', 'ty.howOk': '▶ Hiểu rồi!', 'ty.combo': '🔥 {n} combo',
    'ty.needEn': '⌨️ Từ này là tiếng Anh: chuyển bàn phím sang tiếng Anh', 'ty.needKo': '⌨️ Từ này là tiếng Hàn: chuyển bàn phím sang tiếng Hàn (phím 한/영)',
    'ty.share': '📤 Chia sẻ kết quả', 'ty.shared': 'Đã chia sẻ!', 'ty.copied': 'Đã sao chép! Dán vào khung chat nhé.',
    'ty.copyFail': 'Không sao chép được. Nội dung:\n{text}', 'ty.shareText': '⌨️ Đua gõ phím VALP Town ({wl}): {spm} phím/phút · {acc}% · {place}',
    'ty.bestCombo': 'combo cao nhất 🔥{n}', 'p.1': '1', 'p.2': '2', 'p.3': '3', 'p.n': '{n}'
  }
});

window.VALPTyping = (() => {
  const KO = ('사과 바나나 딸기 포도 수박 참외 복숭아 귤 감자 고구마 당근 오이 토마토 김밥 떡볶이 라면 만두 피자 빵 우유 ' +
    '치즈 과자 사탕 초콜릿 아이스크림 케이크 주스 물병 컵 숟가락 젓가락 접시 냄비 의자 책상 침대 창문 문 거울 시계 ' +
    '연필 지우개 공책 가방 필통 색연필 크레파스 가위 풀 자 학교 선생님 친구 교실 운동장 놀이터 그네 미끄럼틀 시소 공원 ' +
    '바다 강 산 하늘 구름 바람 비 눈 무지개 햇님 달님 별 나무 꽃 풀잎 나비 벌 개미 거미 잠자리 ' +
    '강아지 고양이 토끼 거북이 개구리 오리 병아리 닭 돼지 소 말 양 염소 사자 호랑이 코끼리 기린 원숭이 펭귄 곰 ' +
    '자동차 버스 기차 비행기 배 자전거 신호등 횡단보도 소방차 경찰차 우체국 병원 약국 시장 도서관 박물관 ' +
    '엄마 아빠 할머니 할아버지 언니 오빠 동생 가족 생일 선물 풍선 노래 춤 그림 편지 사진 모자 장갑 목도리 양말 ' +
    '프럭키 발프타운 개굴개굴 깡충깡충 반짝반짝 두근두근 무럭무럭 데굴데굴 산타 눈사람 크리스마스 썰매 루돌프 ' +
    '축구 야구 농구 배구 수영 줄넘기 달리기 숨바꼭질 보물찾기 낚시 캠핑 소풍 도시락 마을 연못 등대 탑 성 기사 용').split(' ');
  const EN = ('apple banana grape lemon melon peach cherry bread milk cheese pizza cookie candy juice water ' +
    'cat dog frog rabbit duck bird fish horse tiger lion bear panda monkey zebra mouse sheep goat whale shark snake ' +
    'red blue green yellow pink purple orange black white brown gold silver ' +
    'sun moon star cloud rain snow wind tree flower grass river ocean beach island forest hill rock sky ' +
    'book pencil paper chair table door window clock bed lamp phone game ball kite toy box gift card ' +
    'school teacher friend class music dance song story dream smile happy jump run swim play sing read write ' +
    'car bus train plane boat bike road bridge city town park house tower castle garden pond village ' +
    'pirate dragon robot rocket planet magic sword shield king queen knight wizard ghost monster ' +
    'winter summer spring autumn holiday party candle cake snowman sled santa reindeer cocoa ' +
    'quick brown fox lazy funny brave little giant puzzle rainbow thunder treasure adventure keyboard').split(' ');

  // ---- keystrokes (타수) ----
  const JUNG2 = new Set([9, 10, 11, 14, 15, 16, 19]);              // ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ = two keys
  const JONG2 = new Set([3, 5, 6, 9, 10, 11, 12, 13, 14, 15, 18]);  // ㄳ ㄵ ㄶ ㄺ ㄻ ㄼ ㄽ ㄾ ㄿ ㅀ ㅄ = two keys
  function strokes(word) {
    let n = 0;
    for (const ch of String(word)) {
      const c = ch.charCodeAt(0) - 0xAC00;
      if (c >= 0 && c < 11172) {
        const jong = c % 28, jung = Math.floor(c / 28) % 21;
        n += 1 + (JUNG2.has(jung) ? 2 : 1) + (jong ? (JONG2.has(jong) ? 2 : 1) : 0);
      } else n += 1;
    }
    return n + 1;   // + the space / enter
  }

  // ---- the same random words on every screen (seeded) ----
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function wordsFor(seed, wl, count) {
    const r = rng(seed), out = [];
    const pool = wl === 'en' ? EN : wl === 'ko' ? KO : null;
    while (out.length < count) {
      const list = pool || (r() < 0.5 ? KO : EN);
      const w = list[Math.floor(r() * list.length)];
      if (!out.slice(-6).includes(w)) out.push(w);
    }
    return out;
  }
  const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
  return { KO, EN, strokes, wordsFor, rng, same };
})();

(async () => {
  const tr = (key, vars) => VALPLang.t(key, vars);
  const $ = id => document.getElementById(id);
  const { sb, esc } = VALP;
  const T = VALPTyping;
  const WORDS = 20, END_AFTER_FIRST = 20, MAX_RACE = 240;   // words per race, seconds left after the first finisher, hard limit
  const BEST_KEY = 'valp_best_typing';
  const SITE = 'https://gudtjr8989.github.io/valp-town/typing.html';
  const SFX = VALPKit.sound('valp_typing_mute');
  SFX.button($('soundBtn'));
  const SND = {
    key: () => SFX.tone(1400 + Math.random() * 300, 1200, 0.02, 'square', 0.025),
    ok: c => { const f = 660 * Math.pow(1.06, Math.min(12, c)); SFX.tone(f, f * 1.5, 0.09, 'triangle', 0.08); },
    bad: () => { SFX.tone(220, 150, 0.12, 'sawtooth', 0.06); },
    count: last => SFX.tone(last ? 1046 : 523, last ? 1046 : 523, last ? 0.25 : 0.12, 'square', 0.07),
    win: () => SFX.notes([523, 659, 784, 1047, 0, 784, 1047], 'triangle', 0.1, 0.1, 0.16),
    end: () => SFX.notes([523, 659, 784], 'triangle', 0.08, 0.12, 0.15),
    other: () => SFX.tone(400, 600, 0.1, 'triangle', 0.05)
  };
  const HANGUL = /[\u1100-\u11FF\u3131-\u318E\uAC00-\uD7A3]/, LATIN = /[a-z]/i;
  let combo = 0;
  function paintCombo(bump) {
    const el = $('combo'); el.textContent = combo >= 3 ? tr('ty.combo', { n: combo }) : '';
    if (bump && combo >= 3) { el.classList.remove('big'); void el.offsetWidth; el.classList.add('big'); }
  }
  function flashBox(cls) { const b = $('wordbox'); b.classList.remove('okflash', 'badflash'); void b.offsetWidth; b.classList.add(cls); setTimeout(() => b.classList.remove(cls), 180); }
  // keyboard in the wrong language? (typing Hangul for an English word, or English letters for a Korean word)
  function imeCheck(v) {
    const w = R && R.words[R.idx], tip = $('imeTip');
    let need = null;
    if (w && v) {
      if (!HANGUL.test(w) && HANGUL.test(v)) need = 'ty.needEn';
      else if (HANGUL.test(w) && !HANGUL.test(v) && LATIN.test(v)) need = 'ty.needKo';
    }
    tip.hidden = !need; if (need) tip.textContent = tr(need);
  }
  // phone keyboard open -> compact race screen with the word and the input in view
  if (window.visualViewport) {
    const vv = window.visualViewport;
    const onVV = () => {
      const open = !!(R && !R.over && document.activeElement === $('typeIn') && vv.height < window.innerHeight * 0.78);
      document.body.classList.toggle('kbd', open);
      if (open) requestAnimationFrame(() => { const r = $('track').getBoundingClientRect(); window.scrollBy(0, r.top - 4); });
    };
    vv.addEventListener('resize', onVV);
    document.addEventListener('focusin', () => setTimeout(onVV, 300));
    document.addEventListener('focusout', () => setTimeout(onVV, 100));
  }
  function openHow() { $('howto').hidden = false; }
  function closeHow() { $('howto').hidden = true; try { localStorage.setItem('valp_typing_seen', '1'); } catch { /* ignore */ } }
  $('howBtn').onclick = openHow; $('howOk').onclick = closeHow;
  $('howto').addEventListener('click', e => { if (e.target.id === 'howto') closeHow(); });
  try { if (!localStorage.getItem('valp_typing_seen')) openHow(); } catch { /* ignore */ }

  // ---- who am I (members and guests; a visitor without a guest profile gets a temporary guest name) ----
  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (!me) {
    let n = null;
    try { n = sessionStorage.getItem('valp_typing_guest'); } catch { /* private mode */ }
    if (!n) { n = 'Guest ' + Math.floor(1000 + Math.random() * 9000); try { sessionStorage.setItem('valp_typing_guest', n); } catch { /* ignore */ } }
    me = { game_name: n, character_id: 'guest_boy', sprite_url: null, is_guest: true };
  }
  const spriteOf = (url, charId) => url || (charId ? `images/character/${charId}_pixel.png` : 'images/character/guest_boy_pixel.png');
  const MY_SPRITE = spriteOf(me.sprite_url, me.character_id);
  // CPU names stay the same on every screen (online games find players by name); only the shown text changes:
  // Hangul for Korean, the romanized name for English / Tiếng Việt
  const CPU_ROMAN = { '토비': 'Tobi', '미아': 'Mia', '렉스': 'Rex', '점미': 'Jummy', '토끼': 'Bunny', '개불': 'Gaebul', '탐구': 'Tamgu', '호호': 'Hoho' };
  const cpuShow = n => { const s = String(n == null ? '' : n); return window.VALPLang && VALPLang.get() === 'ko' ? s : s.replace(/^CPU (\S+)$/, (m, k) => 'CPU ' + (CPU_ROMAN[k] || k)); };
  const CPUS = [
    { name: 'CPU 토비', sprite: 'images/character/guest_boy_pixel.png' },
    { name: 'CPU 미아', sprite: 'images/character/guest_girl_pixel.png' },
    { name: 'CPU 렉스', sprite: 'images/character/little_ghost_pixel.png' }
  ];
  const CPU_SPM = [[70, 95, 120], [150, 185, 220], [250, 300, 350]];   // keystrokes per minute for each level
  const placeText = p => p === 1 ? tr('p.1') : p === 2 ? tr('p.2') : p === 3 ? tr('p.3') : tr('p.n', { n: p });

  // ---- settings ----
  let wl = 'ko', cpuLv = 1;
  try { const s = JSON.parse(localStorage.getItem('valp_typing_opts') || '{}'); if (['ko', 'en', 'mix'].includes(s.wl)) wl = s.wl; if ([0, 1, 2].includes(s.cpu)) cpuLv = s.cpu; } catch { /* ignore */ }
  if (!localStorage.getItem('valp_typing_opts') && VALPLang.get() !== 'ko') wl = 'en';
  const saveOpts = () => { try { localStorage.setItem('valp_typing_opts', JSON.stringify({ wl, cpu: cpuLv })); } catch { /* ignore */ } };
  function paintSegs() {
    document.querySelectorAll('#langSeg [data-wl]').forEach(b => b.classList.toggle('on', b.dataset.wl === wl));
    document.querySelectorAll('#cpuSeg [data-cpu]').forEach(b => b.classList.toggle('on', +b.dataset.cpu === cpuLv));
  }
  document.querySelectorAll('#langSeg [data-wl]').forEach(b => { b.onclick = () => { wl = b.dataset.wl; saveOpts(); paintSegs(); trackLobby(); }; });
  document.querySelectorAll('#cpuSeg [data-cpu]').forEach(b => { b.onclick = () => { cpuLv = +b.dataset.cpu; saveOpts(); paintSegs(); }; });
  paintSegs();

  function getBest() { try { return JSON.parse(localStorage.getItem(BEST_KEY) || 'null'); } catch { return null; } }
  function paintBest() { const b = getBest(); $('best').innerHTML = b && b.spm ? tr('ty.best', { n: b.spm }) : tr('ty.noBest'); }
  paintBest();

  const show = id => { ['menu', 'wait', 'race', 'result'].forEach(x => { $(x).hidden = x !== id; }); document.body.classList.toggle('racing', id === 'race'); };
  let mode = 'menu';   // menu | solo | host | guest

  // ---------- the race ----------
  let R = null;   // { words, racers:[{name,sprite,me,cpu,spm,done,n,t,gone}], idx, startAt, ok, tries, over, firstAt, online }
  let tick = null;
  function newRace(seed, words, racers, online) {
    R = { seed, words, racers, idx: 0, startAt: 0, ok: 0, tries: 0, strokes: 0, over: false, firstAt: 0, online, started: false, maxCombo: 0 };
    combo = 0; paintCombo(false); $('imeTip').hidden = true; $('shareMsg').textContent = '';
    const cum = []; let s = 0;
    for (const w of words) { s += T.strokes(w); cum.push(s); }
    R.cum = cum;
    buildTrack(); paintWord(); paintHud();
    $('typeIn').value = ''; $('typeIn').className = ''; $('raceMsg').textContent = '';
    show('race');
  }
  function buildTrack() {
    $('track').innerHTML = R.racers.map((r, i) =>
      `<div class="lane${r.me ? ' me' : ''}" id="lane${i}"><div class="runner" id="run${i}">${VALP.sprite(r.sprite, 34, cpuShow(r.name))}<b>${esc(cpuShow(r.name))}</b></div><span class="place" id="pl${i}"></span></div>`
    ).join('') + '<div class="finish"></div>';
    R.racers.forEach((r, i) => moveRunner(i));
  }
  function moveRunner(i) {
    const r = R.racers[i], el = $('run' + i); if (!el) return;
    const f = Math.min(1, r.n / R.words.length);
    el.style.left = `calc((100% - 120px) * ${f.toFixed(3)})`;
    el.style.opacity = r.gone ? '.35' : '1';
    $('pl' + i).textContent = r.t != null ? (r.place === 1 ? '🥇' : r.place === 2 ? '🥈' : r.place === 3 ? '🥉' : '🏁') : '';
  }
  function hop(i) { const el = $('run' + i); if (!el) return; el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); }
  function paintWord(typed = '') {
    const w = R.words[R.idx];
    if (w == null) { $('word').textContent = '🏁'; $('next').textContent = ''; return; }
    // green for the part typed right; the last typed letter may still be in the middle of a Korean syllable
    const a = [...w], b = [...typed.trim().toLowerCase()];
    let k = 0; while (k < a.length && k < b.length && a[k].toLowerCase() === b[k]) k++;
    const wrongAt = k < b.length - 1 || (b.length > a.length) ? k : -1;
    $('word').innerHTML = a.map((c, i) => `<span class="${i < k ? 'ok' : i === wrongAt ? 'bad' : ''}">${esc(c)}</span>`).join('');
    $('next').textContent = R.words.slice(R.idx + 1, R.idx + 3).join('  ·  ');
    $('typeIn').classList.toggle('good', k === a.length && b.length === a.length);
  }
  const elapsed = () => R && R.startAt ? (performance.now() - R.startAt) / 1000 : 0;
  const mySpm = () => { const s = elapsed(); return s > 1 ? Math.round(R.strokes / (s / 60)) : 0; };
  function paintHud() {
    $('hudWords').textContent = tr('ty.hudWords', { n: Math.min(R.idx + 1, R.words.length), t: R.words.length });
    $('hudSpm').textContent = tr('ty.hudSpm', { n: mySpm() });
    $('hudTime').textContent = tr('ty.hudTime', { s: elapsed().toFixed(1) });
  }
  const meRacer = () => R.racers.find(r => r.me);

  function countdown(then) {
    let n = 3; const el = $('count');
    el.hidden = false; el.textContent = n; SND.count(false);
    $('typeIn').readOnly = true;
    const iv = setInterval(() => {
      n--;
      if (n > 0) { el.textContent = n; SND.count(false); }
      else if (n === 0) { el.textContent = 'GO!'; SND.count(true); then(); }
      else { clearInterval(iv); el.hidden = true; }
    }, 800);
  }
  function go() {
    if (!R) return;   // left the race during the countdown
    R.started = true; R.startAt = performance.now();
    const inp = $('typeIn'); inp.readOnly = false; inp.focus();
    if (document.activeElement !== inp) $('raceMsg').textContent = tr('ty.tap');
    clearInterval(tick);
    let last = performance.now();
    tick = setInterval(() => {
      const now = performance.now(), dt = (now - last) / 1000; last = now;
      if (!R || R.over) return;
      R.racers.forEach((r, i) => {          // computer runners
        if (!r.cpu || r.t != null) return;
        r.done += r.spm / 60 * dt * (0.85 + Math.random() * 0.3);
        let n = 0; while (n < R.cum.length && R.cum[n] <= r.done) n++;
        if (n !== r.n) { r.n = n; moveRunner(i); hop(i); if (n >= R.words.length) finished(i, elapsed()); }
      });
      paintHud(); checkEnd();
    }, 100);
  }
  function finished(i, t) {
    const r = R.racers[i];
    if (r.t != null) return;
    r.t = t; r.n = R.words.length;
    r.place = R.racers.filter(x => x.t != null).length;
    if (!R.firstAt) R.firstAt = performance.now();
    moveRunner(i);
    if (!r.me && meRacer().t == null) { $('raceMsg').textContent = tr('ty.leftSec', { name: r.name, s: END_AFTER_FIRST }); SND.other(); }
  }
  function checkEnd() {
    if (!R || R.over || !R.started) return;
    const live = R.racers.filter(r => !r.gone);
    const meDone = meRacer().t != null;
    const allDone = live.every(r => r.t != null);
    const soloDone = !R.online && meDone;            // solo: the race ends when I arrive
    const late = R.firstAt && (performance.now() - R.firstAt) / 1000 > END_AFTER_FIRST;
    if (R.firstAt && !meDone) {
      const left = Math.max(0, Math.ceil(END_AFTER_FIRST - (performance.now() - R.firstAt) / 1000));
      const first = R.racers.find(r => r.place === 1);
      $('raceMsg').textContent = tr('ty.leftSec', { name: first ? first.name : '', s: left });
    }
    if (allDone || soloDone || late || elapsed() > MAX_RACE) endRace();
  }

  function submit() {
    if (!R || !R.started || R.over) return;
    const inp = $('typeIn'), v = inp.value.trim();
    if (!v) { inp.value = ''; return; }
    const w = R.words[R.idx];
    R.tries++;
    if (T.same(v, w)) {
      R.ok++; R.strokes += T.strokes(w); R.idx++;
      inp.value = ''; inp.classList.remove('wrong');
      combo++; R.maxCombo = Math.max(R.maxCombo, combo); SND.ok(combo); flashBox('okflash'); paintCombo(true); imeCheck('');
      if (combo >= 5 && combo % 5 === 0) {
        const b = $('wordbox').getBoundingClientRect();
        VALPKit.pop(b.left + b.width / 2, b.top + 10, tr('ty.combo', { n: combo }), { size: 24 });
      }
      const i = R.racers.findIndex(r => r.me), r = R.racers[i];
      r.n = R.idx; moveRunner(i); hop(i);
      if (R.online) sendProgress();
      if (R.idx >= R.words.length) { finished(i, elapsed()); if (R.online) sendProgress(); }
      paintWord(); paintHud(); checkEnd();
    } else {
      inp.value = v; inp.classList.remove('wrong'); void inp.offsetWidth; inp.classList.add('wrong');
      combo = 0; paintCombo(false); SND.bad(); flashBox('badflash'); imeCheck(v);
      if (navigator.vibrate) try { navigator.vibrate(40); } catch { /* ignore */ }
      inp.select();
    }
  }
  $('typeForm').addEventListener('submit', e => { e.preventDefault(); setTimeout(submit, 0); });
  $('typeIn').addEventListener('input', e => {
    const inp = e.target;
    if (/\s/.test(inp.value) && !e.isComposing) { submit(); if (/\s/.test(inp.value)) inp.value = inp.value.replace(/\s+/g, ''); return; }
    if (R && R.started && !R.over) { paintWord(inp.value); imeCheck(inp.value); if (e.inputType !== 'deleteContentBackward') SND.key(); }
    $('raceMsg').textContent = R && R.firstAt ? $('raceMsg').textContent : '';
  });
  $('typeIn').addEventListener('compositionend', e => { if (/\s/.test(e.target.value)) submit(); });

  function endRace() {
    if (!R || R.over) return;
    R.over = true; clearInterval(tick); tick = null;
    $('typeIn').blur();
    const mine = meRacer();
    const time = mine.t != null ? mine.t : elapsed();
    const spm = time > 1 ? Math.round(R.strokes / (time / 60)) : 0;
    const acc = R.tries ? Math.round(R.ok / R.tries * 100) : 0;
    // ranking: arrived first, then the most words
    const order = R.racers.map((r, i) => ({ ...r, i })).sort((a, b) =>
      (a.t != null && b.t != null) ? a.t - b.t : a.t != null ? -1 : b.t != null ? 1 : b.n - a.n);
    const myPlace = order.findIndex(r => r.me) + 1;
    $('resTitle').textContent = mine.t == null ? tr('ty.dnf') : myPlace === 1 ? tr('ty.won') : tr('ty.place', { p: placeText(myPlace) });
    $('resSpm').textContent = spm; $('resAcc').textContent = acc + '%'; $('resTime').textContent = tr('ty.done', { s: time.toFixed(1) });
    $('resTable').innerHTML = order.map((r, k) =>
      `<tr class="${r.me ? 'me' : ''}"><td>${k === 0 ? '🥇' : k === 1 ? '🥈' : k === 2 ? '🥉' : k + 1}</td><td>${VALP.sprite(r.sprite, 30, cpuShow(r.name))}${esc(cpuShow(r.name))}${r.me ? esc(tr('ty.you')) : ''}</td>` +
      `<td class="r">${r.gone ? esc(tr('ty.gone')) : r.t != null ? esc(tr('ty.done', { s: r.t.toFixed(1) })) : esc(tr('ty.wordsOf', { n: r.n, t: R.words.length }))}</td></tr>`).join('');
    // best record (only a full race counts)
    const best = getBest();
    const isNew = mine.t != null && spm > 0 && (!best || spm > (best.spm || 0));
    if (isNew) try { localStorage.setItem(BEST_KEY, JSON.stringify({ spm, acc, wl: R.wl || wl, at: new Date().toISOString().slice(0, 10) })); } catch { /* ignore */ }
    $('newRec').hidden = !isNew; paintBest();
    if (window.VALPScores && mine.t != null && spm > 0) VALPScores.show('typing_' + (R.wl || wl), spm, $('newRec'));   // online ranking (js/scores.js)
    $('againBtn').textContent = mode === 'solo' ? tr('ty.again') : tr('ty.backRoom');
    $('againBtn').hidden = mode === 'guest' && !room;
    show('result');
    document.body.classList.remove('kbd'); window.scrollTo(0, 0);
    if (myPlace === 1 && mine.t != null || isNew) { confetti(); SND.win(); } else SND.end();
    lastShare = { wl: R.wl || wl, spm, acc, place: mine.t == null ? tr('ty.dnf') : placeText(myPlace) + '/' + R.racers.length, combo: R.maxCombo };
  }
  let lastShare = null;
  $('shareBtn').onclick = async () => {
    if (!lastShare) return;
    const text = tr('ty.shareText', { wl: tr('wl.' + lastShare.wl), spm: lastShare.spm, acc: lastShare.acc, place: lastShare.place }) +
      (lastShare.combo >= 3 ? ' · ' + tr('ty.bestCombo', { n: lastShare.combo }) : '');
    const how = await VALPKit.share(text, SITE);
    $('shareMsg').textContent = how === 'shared' ? tr('ty.shared') : how === 'copied' ? tr('ty.copied') : how === 'cancel' ? '' : tr('ty.copyFail', { text: text + '\n' + SITE });
  };
  // tapping anywhere on the race screen brings the keyboard back
  $('race').addEventListener('click', e => { if (R && R.started && !R.over && !e.target.closest('button')) $('typeIn').focus(); });
  function confetti() {
    const em = ['🎉', '⭐', '✨', '🎊', '⌨️'];
    for (let k = 0; k < 26; k++) {
      const d = document.createElement('div'); d.className = 'confetti';
      d.textContent = em[k % em.length]; d.style.left = Math.random() * 100 + 'vw';
      d.style.animationDuration = (1.6 + Math.random() * 1.6) + 's'; d.style.animationDelay = (Math.random() * 0.6) + 's';
      document.body.appendChild(d); setTimeout(() => d.remove(), 4000);
    }
  }

  // ---------- solo ----------
  function startSolo() {
    mode = 'solo';
    const seed = (Math.random() * 2 ** 32) >>> 0;
    const racers = [{ name: me.game_name, sprite: MY_SPRITE, me: true, n: 0 }]
      .concat(CPUS.map((c, k) => ({ ...c, cpu: true, spm: CPU_SPM[cpuLv][k], done: 0, n: 0 })));
    newRace(seed, T.wordsFor(seed, wl, WORDS), racers, false);
    R.wl = wl;
    $('typeIn').focus();          // open the phone keyboard while we still have the tap
    countdown(go);
    trackLobby();
  }
  $('soloBtn').onclick = startSolo;
  $('quitBtn').onclick = () => { if (mode === 'solo') toMenu(); else { leaveRoom(true); toMenu(); } };
  $('againBtn').onclick = () => {
    if (mode === 'solo') startSolo();
    else if (room) { started = false; R = null; show('wait'); paintWait(); trackLobby(); }
    else toMenu();
  };
  $('menuBtn').onclick = () => { leaveRoom(true); toMenu(); };
  function toMenu() {
    clearInterval(tick); tick = null; R = null; $('count').hidden = true;
    mode = 'menu'; show('menu'); trackLobby(); renderLobby();
  }

  // ---------- online: lobby ----------
  let lobby = null, lobbyReady = false, myRoomId = null;
  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'host' && myRoomId && !started;
    lobby.track({ name: me.game_name, sprite: MY_SPRITE, room: open ? myRoomId : null, wl: roomWl || wl,
                  count: open ? Math.max(1, roomPeople().length) : 0, busy: mode !== 'menu' }).catch(() => {});
  }
  function renderLobby() {
    if (!lobby) return;
    const list = Object.values(lobby.presenceState()).map(a => a[a.length - 1]).filter(x => x && x.name && x.name !== me.game_name);
    const seen = new Set(), ul = $('lobbyList');
    ul.innerHTML = '';
    let rooms = 0;
    list.sort((a, b) => (b.room ? 1 : 0) - (a.room ? 1 : 0)).forEach(x => {
      if (seen.has(x.name)) return; seen.add(x.name);
      const li = document.createElement('li');
      const note = x.room ? tr('ty.roomNote', { n: x.count || 1, wl: tr('wl.' + (x.wl || 'ko')) }) : tr(x.busy ? 'ty.playing' : 'ty.looking');
      li.innerHTML = `${VALP.sprite(x.sprite, 36, x.name)}<span>${esc(x.room ? tr('ty.roomOf', { name: x.name }) : x.name)}<br><i class="hint">${esc(note)}</i></span>`;
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = tr('ty.join');
        b.disabled = mode !== 'menu';
        b.onclick = () => joinRoom('guest', x.room, x.name);
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = tr(rooms ? 'ty.openRooms' : (seen.size ? 'ty.noRooms' : 'ty.nobody'));
  }
  function setupLobby() {
    lobby = sb.channel('typing-lobby', { config: { presence: { key: me.game_name } } });
    lobby.on('presence', { event: 'sync' }, renderLobby)
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') $('lobbyHint').textContent = tr('ty.offline');
      });
  }
  $('makeRoom').onclick = () => { if (mode === 'menu') joinRoom('host', Math.random().toString(36).slice(2, 10), me.game_name); };
  $('waitCancel').onclick = () => { leaveRoom(true); toMenu(); };

  // ---------- online: a room ----------
  let room = null, hostName = null, joinedAt = 0, sawHost = false, started = false, connectTimer = null, startTimer = null, roomWl = null, lastSeed = 0;
  function roomPeople() {
    if (!room) return [];
    const seen = new Set();
    return Object.values(room.presenceState()).map(a => a[a.length - 1])
      .filter(x => x && x.name && !seen.has(x.name) && seen.add(x.name))
      .sort((a, b) => (a.name === hostName ? -1 : b.name === hostName ? 1 : (a.t || 0) - (b.t || 0)));
  }
  function paintWait() {
    const people = roomPeople();
    $('waitTitle').textContent = tr('ty.roomOf', { name: hostName }) + ' · ' + tr('wl.' + (roomWl || wl));
    $('waitList').innerHTML = people.map(x =>
      `<li>${VALP.sprite(x.sprite, 36, x.name)}<span>${esc(x.name)}${x.name === me.game_name ? esc(tr('ty.you')) : ''}<br><i class="hint">${x.name === hostName ? esc(tr('ty.host')) : ''}</i></span></li>`).join('');
    if (mode === 'host') {
      $('waitStart').disabled = people.length < 2;
      $('waitText').textContent = people.length < 2 ? tr('ty.need2') : tr('ty.open');
    } else if (sawHost) $('waitText').textContent = tr('ty.inRoom', { name: hostName });
  }
  function onRoomPresence() {
    const people = roomPeople();
    if (people.some(x => x.name === hostName)) sawHost = true;
    if (mode === 'guest' && sawHost && !people.some(x => x.name === hostName)) { hostGone(); return; }
    if (R && R.online && !R.over) {                    // someone left mid-race
      R.racers.forEach((r, i) => { if (!r.me && !people.some(p => p.name === r.name) && !r.gone) { r.gone = true; moveRunner(i); } });
      checkEnd();
    }
    if (!started || (R && R.over)) { if (!$('wait').hidden) paintWait(); trackLobby(); }
  }
  function hostGone() {
    leaveRoom(false);
    if (R && !R.over) endRace();
    if (!R) { toMenu(); $('lobbyHint').textContent = tr('ty.hostLeft'); }
    else $('againBtn').hidden = true;
  }
  function joinRoom(role, roomId, host) {
    mode = role; started = false; sawHost = false; R = null; lastSeed = 0;
    hostName = host; myRoomId = role === 'host' ? roomId : null; roomWl = role === 'host' ? wl : null;
    joinedAt = Date.now();
    $('waitStart').hidden = role !== 'host';
    $('waitList').innerHTML = '';
    $('waitTitle').textContent = tr('ty.roomOf', { name: host });
    $('waitText').textContent = role === 'host' ? tr('ty.need2') : tr('ty.joining', { name: host });
    show('wait');
    room = sb.channel('typing-room-' + roomId, { config: { presence: { key: me.game_name }, broadcast: { self: false } } });
    const r = room;
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('broadcast', { event: 'start' }, ({ payload: m }) => {
        if (r !== room || mode !== 'guest' || !m || !m.seed || m.seed === lastSeed || !Array.isArray(m.players)) return;
        if (!m.players.some(p => p.name === me.game_name)) return;
        roomWl = m.wl; beginRace(m);
      })
      .on('broadcast', { event: 'p' }, ({ payload: m }) => {
        if (r !== room || !R || !R.online || !m || m.seed !== R.seed) return;
        const i = R.racers.findIndex(x => x.name === m.name && !x.me); if (i < 0) return;
        const x = R.racers[i];
        if (typeof m.n === 'number' && m.n > x.n) { x.n = Math.min(m.n, R.words.length); moveRunner(i); hop(i); }
        if (typeof m.t === 'number' && x.t == null) finished(i, m.t);
        checkEnd();
      })
      .on('broadcast', { event: 'bye' }, ({ payload: m }) => {
        if (r !== room || !m) return;
        if (m.name === hostName && mode === 'guest') { hostGone(); return; }
        if (R && R.online) { const i = R.racers.findIndex(x => x.name === m.name); if (i >= 0 && !R.racers[i].me) { R.racers[i].gone = true; moveRunner(i); checkEnd(); } }
      })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') r.track({ name: me.game_name, sprite: MY_SPRITE, t: joinedAt }).catch(() => {});
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { leaveRoom(false); toMenu(); $('lobbyHint').textContent = tr('ty.cantConnect'); }
      });
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (!started && mode === 'guest' && !sawHost) { leaveRoom(false); toMenu(); $('lobbyHint').textContent = tr('ty.cantJoin'); } }, 12000);
  }
  function hostStart() {
    if (mode !== 'host' || !room) return;
    const people = roomPeople();
    if (people.length < 2) return;
    const m = { seed: ((Math.random() * 2 ** 32) >>> 0) || 1, wl: roomWl, players: people.slice(0, 8).map(p => ({ name: p.name, sprite: p.sprite })) };
    beginRace(m);
    let n = 0;
    const tell = () => { if (room && mode === 'host') room.send({ type: 'broadcast', event: 'start', payload: m }).catch(() => {}); };
    tell(); clearInterval(startTimer);
    startTimer = setInterval(() => { if (++n > 3 || !room) clearInterval(startTimer); else tell(); }, 700);   // again, for slow phones
  }
  $('waitStart').onclick = () => { $('typeIn').focus(); hostStart(); };
  function beginRace(m) {
    started = true; lastSeed = m.seed; clearTimeout(connectTimer);
    const racers = m.players.map(p => ({ name: p.name, sprite: p.sprite || spriteOf(null, null), me: p.name === me.game_name, n: 0 }));
    newRace(m.seed, T.wordsFor(m.seed, m.wl, WORDS), racers, true);
    R.wl = m.wl;
    countdown(go);
    trackLobby();
  }
  let lastSent = 0, sendLater = null;
  function sendProgress() {
    if (!room || !R) return;
    const mine = meRacer();
    const send = () => { sendLater = null; lastSent = performance.now(); if (room && R) room.send({ type: 'broadcast', event: 'p', payload: { name: me.game_name, seed: R.seed, n: meRacer().n, t: meRacer().t } }).catch(() => {}); };
    // at most about 2 messages a second (the finish is always sent right away)
    if (mine.t != null || performance.now() - lastSent > 450) { clearTimeout(sendLater); send(); }
    else if (!sendLater) sendLater = setTimeout(send, 450);
  }
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer); clearTimeout(sendLater);
    if (!room) return;
    const r = room; room = null; myRoomId = null;
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { name: me.game_name } }).catch(() => {});
    setTimeout(() => sb.removeChannel(r), 300);
  }
  window.addEventListener('pagehide', () => leaveRoom(true));

  VALPLang.onChange(() => { paintBest(); renderLobby(); if (R && !R.over) paintHud(); if (!$('wait').hidden) paintWait(); });
  const params = new URLSearchParams(location.search);
  if (params.get('offline') !== '1') setupLobby(); else $('lobbyHint').textContent = tr('ty.offline');
  if (params.get('test') && !/github\.io$/i.test(location.hostname)) window.__typingDbg = () => ({ mode, R });
})();
