// VALP Town - ARENA (투기장): a 2D fighting game. Each player fights with their own character.
// The rules (stepGame) only read inputs and the game state, so an online 1v1 can later run them on the host.
(async () => {
  const $ = id => document.getElementById(id);

  // ---------- who is playing ----------
  let me = null;
  try { me = window.VALP ? await VALP.getPlayer() : null; } catch { me = null; }
  if (!me && location.protocol !== 'file:') { location.replace('login.html'); return; }   // signed out: log in first (a local file is for testing)
  const myName = (me && me.game_name) || 'Player';

  // ---------- language ----------
  const TEXT = {
    en: {
      title: '⚔️ ARENA', intro: 'Fight with your own character. Win 2 rounds to win the match. Chain your hits into combos!',
      yourFighter: 'Your fighter', notReady: 'Your character is not ready for the Arena yet. For this demo, pick a fighter:',
      vsCpu: 'vs CPU', easy: 'Easy', normal: 'Normal', hard: 'Hard', online: 'vs Members (online)', soon: 'Coming soon.',
      controls: 'Controls', kMove: 'Move', kJump: 'Jump', kCrouch: 'Crouch', kPunch: 'Punch', kKick: 'Kick', kGuard: 'Guard (hold)', kSpecial: 'Special',
      rules: 'Guard blocks most attacks. A low sweep (crouch + kick) must be blocked crouching. A jump attack must be blocked standing.',
      back: 'Back to town', again: 'Play again', menu: 'Menu', leave: 'Leave',
      round: 'ROUND', fight: 'FIGHT!', ko: 'K.O.', time: 'TIME', draw: 'DRAW',
      youWin: 'YOU WIN!', youLose: 'YOU LOSE...', drawGame: 'DRAW GAME', cpu: 'CPU', ready: 'SP', you: 'YOU',
      special_bubble: 'Special: Big Bubble (slow, strong)', special_carrots: 'Special: Carrot Burst (3 fast carrots)',
      special_ball: 'Special: Power Shot (a fast soccer ball)', special_hearts: 'Special: Heart Wave (2 hearts)',
      special_petals: 'Special: Rose Petals (4 petals)',
      special_flames: 'Special: Pink Flame Missiles (3 flames that chase the opponent)',
      special_zzz: 'Special: Sleepy Zzz (3 slow Z letters at different heights)',
      special_frogs: 'Special: Frog Toss (2 hopping frogs, the second one low)',
      pickGuest: 'Your character is not ready for the Arena yet. Fight as a guest:',
      createRoom: '➕ Create a 1:1 room', join: 'Join', cancel: 'Cancel', connecting: 'Connecting...',
      needLogin: 'Sign in to fight members online.',
      openRooms: 'Open rooms - press Join to fight:', noRooms: 'No open rooms yet. Create one, or wait for someone to create one.',
      nobody: 'Nobody else is here right now. Create a room and tell a member to join!',
      waitingOpp: 'waiting for an opponent', playing: 'busy (in a fight)', looking: 'looking around', roomOf: "{n}'s room",
      roomOpen: 'Your room is open! Waiting for someone to join...', joining: "Joining {n}'s room...",
      roomClosed: 'That room was closed.', cantJoin: 'Could not join that room. It may be closed - try again.',
      roomFull: 'That room is already full.', cantConnect: 'Could not connect. Please try again.',
      offline: 'Online play is unavailable right now (could not connect). Refresh the page to try again.',
      oppLeft: 'Your opponent left the match.', lostConn: 'Lost the connection to the other player.',
      kThrow: 'Throw (close)', kBack: 'Guard (easy way)', kCombo: 'Combo',
      throwKeys: 'A + S together', backKeys: 'hold ← away from the foe', comboKeys: 'A → A → S, then D',
      rules2: 'Throws beat guard. A sweep (crouch + kick) knocks down. Hit them while they are starting an attack for a COUNTER.',
      perfect: 'PERFECT!', hits: '{n} HITS', counter: 'COUNTER!', throwTxt: 'THROW!', down: 'DOWN!',
      ladder: '🏆 Challenge: beat everyone', ladderHint: 'Fight every fighter in a row. It gets harder. Best: {n} / {m}',
      ladderStage: 'Stage {n} / {m}', ladderClear: 'Stage {n} clear!', ladderNext: 'Next: {f}', next: 'Next fight ▶',
      ladderDone: '🏆 CHAMPION! You beat all {m} fighters!', ladderLost: 'You reached stage {n} of {m}.', newBest: 'New record!',
      winsLine: 'Wins vs CPU · Easy {e} · Normal {n} · Hard {h}',
      statsLine: 'Hits {h} · Best combo {c} · Throws {t} · Counters {k}'
    },
    vi: {
      title: '⚔️ ĐẤU TRƯỜNG', intro: 'Chiến đấu bằng nhân vật của bạn. Thắng 2 hiệp là thắng trận. Nối các đòn thành combo!',
      yourFighter: 'Võ sĩ của bạn', notReady: 'Nhân vật của bạn chưa sẵn sàng cho Đấu trường. Ở bản thử này, hãy chọn một võ sĩ:',
      vsCpu: 'Đấu với máy', easy: 'Dễ', normal: 'Thường', hard: 'Khó', online: 'Đấu với thành viên (online)', soon: 'Sắp có.',
      controls: 'Điều khiển', kMove: 'Di chuyển', kJump: 'Nhảy', kCrouch: 'Ngồi', kPunch: 'Đấm', kKick: 'Đá', kGuard: 'Đỡ (giữ nút)', kSpecial: 'Tuyệt chiêu',
      rules: 'Đỡ chặn được hầu hết đòn. Đá quét thấp (ngồi + đá) phải ngồi để đỡ. Đòn nhảy phải đứng để đỡ.',
      back: 'Về thị trấn', again: 'Chơi lại', menu: 'Menu', leave: 'Rời đi',
      round: 'ROUND', fight: 'FIGHT!', ko: 'K.O.', time: 'TIME', draw: 'DRAW',
      youWin: 'BẠN THẮNG!', youLose: 'BẠN THUA...', drawGame: 'HÒA', cpu: 'MÁY', ready: 'SP', you: 'BẠN',
      special_bubble: 'Tuyệt chiêu: Bong bóng lớn (chậm, mạnh)', special_carrots: 'Tuyệt chiêu: Loạt cà rốt (3 củ cà rốt nhanh)',
      special_ball: 'Tuyệt chiêu: Cú sút mạnh (quả bóng đá bay nhanh)', special_hearts: 'Tuyệt chiêu: Sóng trái tim (2 trái tim)',
      special_petals: 'Tuyệt chiêu: Cánh hoa hồng (4 cánh hoa)',
      special_flames: 'Tuyệt chiêu: Tên lửa lửa hồng (3 ngọn lửa đuổi theo đối thủ)',
      special_zzz: 'Tuyệt chiêu: Zzz buồn ngủ (3 chữ Z chậm ở độ cao khác nhau)',
      special_frogs: 'Tuyệt chiêu: Ném ếch (2 con ếch nhảy, con thứ hai bay thấp)',
      pickGuest: 'Nhân vật của bạn chưa sẵn sàng cho Đấu trường. Hãy đấu bằng nhân vật khách:',
      createRoom: '➕ Tạo phòng 1:1', join: 'Vào', cancel: 'Hủy', connecting: 'Đang kết nối...',
      needLogin: 'Hãy đăng nhập để đấu online với thành viên.',
      openRooms: 'Phòng đang mở - bấm Vào để đấu:', noRooms: 'Chưa có phòng nào. Hãy tạo phòng, hoặc chờ người khác tạo.',
      nobody: 'Bây giờ chưa có ai. Hãy tạo phòng và rủ một thành viên vào!',
      waitingOpp: 'đang chờ đối thủ', playing: 'đang bận (đang đấu)', looking: 'đang dạo xem', roomOf: 'Phòng của {n}',
      roomOpen: 'Phòng của bạn đã mở! Đang chờ người vào...', joining: 'Đang vào phòng của {n}...',
      roomClosed: 'Phòng đó đã đóng.', cantJoin: 'Không vào được phòng đó. Có thể phòng đã đóng - hãy thử lại.',
      roomFull: 'Phòng đó đã đủ người.', cantConnect: 'Không kết nối được. Hãy thử lại.',
      offline: 'Hiện không chơi online được (không kết nối được). Tải lại trang để thử lại.',
      oppLeft: 'Đối thủ đã rời trận.', lostConn: 'Mất kết nối với người chơi kia.',
      kThrow: 'Vật (khi ở gần)', kBack: 'Đỡ (cách dễ)', kCombo: 'Combo',
      throwKeys: 'A + S cùng lúc', backKeys: 'giữ ← hướng ra xa đối thủ', comboKeys: 'A → A → S, rồi D',
      rules2: 'Vật thắng đỡ. Đá quét (ngồi + đá) làm ngã. Đánh trúng lúc đối thủ đang ra đòn sẽ thành PHẢN ĐÒN.',
      perfect: 'PERFECT!', hits: '{n} HITS', counter: 'COUNTER!', throwTxt: 'THROW!', down: 'DOWN!',
      ladder: '🏆 Thử thách: hạ tất cả', ladderHint: 'Đấu lần lượt với mọi võ sĩ. Càng về sau càng khó. Kỷ lục: {n} / {m}',
      ladderStage: 'Màn {n} / {m}', ladderClear: 'Qua màn {n}!', ladderNext: 'Tiếp theo: {f}', next: 'Trận tiếp ▶',
      ladderDone: '🏆 VÔ ĐỊCH! Bạn đã hạ cả {m} võ sĩ!', ladderLost: 'Bạn đã tới màn {n} / {m}.', newBest: 'Kỷ lục mới!',
      winsLine: 'Thắng máy · Dễ {e} · Thường {n} · Khó {h}',
      statsLine: 'Trúng đòn {h} · Combo cao nhất {c} · Vật {t} · Phản đòn {k}'
    },
    ko: {
      title: '⚔️ 투기장', intro: '내 캐릭터로 싸워요. 먼저 2라운드를 이기면 승리! 공격을 이어서 콤보를 만들어 보세요!',
      yourFighter: '내 파이터', notReady: '내 캐릭터는 아직 투기장 준비 중이에요. 데모에서는 파이터를 골라 주세요:',
      vsCpu: 'CPU 대전', easy: '쉬움', normal: '보통', hard: '어려움', online: '회원과 대전 (온라인)', soon: '준비 중이에요.',
      controls: '조작', kMove: '이동', kJump: '점프', kCrouch: '앉기', kPunch: '펀치', kKick: '킥', kGuard: '가드 (누르고 있기)', kSpecial: '필살기',
      rules: '가드는 대부분의 공격을 막아요. 앉아 킥(하단)은 앉아서 막아야 하고, 점프 공격은 서서 막아야 해요.',
      back: '마을로 돌아가기', again: '다시 하기', menu: '메뉴', leave: '나가기',
      round: 'ROUND', fight: 'FIGHT!', ko: 'K.O.', time: 'TIME', draw: 'DRAW',
      youWin: '승리!', youLose: '패배...', drawGame: '무승부', cpu: 'CPU', ready: 'SP', you: '나',
      special_bubble: '필살기: 큰 물방울 (느리지만 강함)', special_carrots: '필살기: 당근 연사 (빠른 당근 3개)',
      special_ball: '필살기: 파워 슛 (빠른 축구공)', special_hearts: '필살기: 하트 웨이브 (하트 2개)',
      special_petals: '필살기: 장미 꽃잎 (꽃잎 4장)',
      special_flames: '필살기: 분홍 불꽃 미사일 (상대를 쫓아가는 불꽃 3발)',
      special_zzz: '필살기: 졸린 Zzz (높이가 다른 느린 Z 3개)',
      special_frogs: '필살기: 개구리 던지기 (폴짝폴짝 뛰어가는 개구리 2마리, 두 번째는 낮게)',
      pickGuest: '내 캐릭터는 아직 투기장 준비 중이에요. 게스트 캐릭터로 싸워요:',
      createRoom: '➕ 1:1 방 만들기', join: '참가', cancel: '취소', connecting: '연결 중...',
      needLogin: '온라인 대전은 로그인해야 할 수 있어요.',
      openRooms: '열린 방 - 참가를 눌러 대전하세요:', noRooms: '아직 열린 방이 없어요. 방을 만들거나 다른 사람이 만들 때까지 기다려 주세요.',
      nobody: '지금은 아무도 없어요. 방을 만들고 회원에게 들어오라고 알려 주세요!',
      waitingOpp: '상대를 기다리는 중', playing: '대전 중', looking: '둘러보는 중', roomOf: '{n}의 방',
      roomOpen: '방이 열렸어요! 상대가 들어오기를 기다리는 중...', joining: '{n}의 방에 들어가는 중...',
      roomClosed: '그 방은 닫혔어요.', cantJoin: '방에 들어가지 못했어요. 닫혔을 수도 있어요. 다시 해 보세요.',
      roomFull: '그 방은 이미 꽉 찼어요.', cantConnect: '연결하지 못했어요. 다시 해 보세요.',
      offline: '지금은 온라인 대전을 할 수 없어요 (연결 실패). 새로고침 후 다시 해 보세요.',
      oppLeft: '상대가 대전에서 나갔어요.', lostConn: '상대와의 연결이 끊겼어요.',
      kThrow: '잡기 (가까이서)', kBack: '쉬운 막기', kCombo: '콤보',
      throwKeys: 'A + S 동시에', backKeys: '상대 반대쪽 ← 누르고 있기', comboKeys: 'A → A → S, 이어서 D',
      rules2: '잡기는 가드를 뚫어요. 앉아 킥은 상대를 넘어뜨려요. 상대가 공격을 시작할 때 때리면 카운터!',
      perfect: 'PERFECT!', hits: '{n} HITS', counter: 'COUNTER!', throwTxt: 'THROW!', down: 'DOWN!',
      ladder: '🏆 도전 모드: 모두 이기기', ladderHint: '모든 파이터와 연속으로 싸워요. 갈수록 어려워져요. 최고 기록: {n} / {m}',
      ladderStage: '스테이지 {n} / {m}', ladderClear: '스테이지 {n} 클리어!', ladderNext: '다음 상대: {f}', next: '다음 대결 ▶',
      ladderDone: '🏆 챔피언! {m}명을 모두 이겼어요!', ladderLost: '{m}명 중 {n}번째 스테이지까지 왔어요.', newBest: '신기록!',
      winsLine: 'CPU 승리 · 쉬움 {e} · 보통 {n} · 어려움 {h}',
      statsLine: '타격 {h} · 최고 콤보 {c} · 잡기 {t} · 카운터 {k}'
    }
  };
  // the language comes from the shared 🌐 menu (js/lang.js): English / 한국어 / Tiếng Việt for the whole site
  let lang = window.VALPLang ? VALPLang.get() : 'en';
  if (!TEXT[lang]) lang = 'en';
  const T = key => TEXT[lang][key] ?? TEXT.en[key] ?? key;
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-gt]').forEach(el => { el.textContent = T(el.dataset.gt); });
    $('leaveBtn').textContent = T('leave');
    try { padLabels(); } catch (e) { /* the pad is set up a little later */ }
    showMyFighter();
    renderLobby();
    try { showRecords(); } catch (e) { /* set up a little later */ }
  }
  if (window.VALPLang) VALPLang.onChange(l => { lang = TEXT[l] ? l : 'en'; applyLang(); });

  // ---------- fighters ----------
  // Every sheet: 64x64 frames in this order, facing right; feet on row 61.
  const FRAMES = ['idle1', 'idle2', 'walk1', 'walk2', 'jump', 'crouch', 'punch', 'kick', 'guard', 'hit', 'ko', 'special', 'win',
                  'jump_punch', 'jump_kick', 'crouch_punch', 'crouch_kick', 'crouch_guard',
                  'fall', 'punch_a', 'kick_a', 'crouch_punch_a', 'crouch_kick_a', 'jump_punch_a', 'jump_kick_a', 'special_a', 'ko_fall', 'win2'];
  const FI = Object.fromEntries(FRAMES.map((f, i) => [f, i]));
  const FIGHTERS = {
    // power: damage multiplier for balance (1 = normal)
    fruckee:     { name: 'Fruckee',     special: 'bubble',  sheet: 'images/fight/fruckee_fight.png?v=20261207b' },
    blue_rabbit: { name: 'Blue Rabbit', special: 'carrots', sheet: 'images/fight/blue_rabbit_fight.png?v=20261207b', power: 1.02 },
    hohoia:      { name: 'Hohoia',      special: 'petals',  sheet: 'images/fight/hohoia_fight.png?v=20261207a' },
    nezuko523:   { name: 'Nezuko_523',  special: 'flames',  sheet: 'images/fight/nezuko523_fight.png?v=20261207a', power: 0.96 },
    jummy1:      { name: 'jummy1',      special: 'zzz',     sheet: 'images/fight/jummy1_fight.png?v=20261207h', power: 0.95 },
    dont_sleeping: { name: 'Dont Sleeping', special: 'flames', sheet: 'images/fight/dont_sleeping_fight.png?v=20261209a', power: 0.97 },
    tamgu:       { name: 'Tamgu',       nameKo: '탐구',      special: 'frogs',   sheet: 'images/fight/tamgu_fight.png?v=20261208b' },
    // members whose character has no Arena sheet yet fight as one of the guests
    guest_boy:   { name: 'Guest Boy',  nameKo: '게스트 남', special: 'ball',   sheet: 'images/fight/guest_boy_fight.png?v=20261207a', guest: true, power: 1.08 },
    guest_girl:  { name: 'Guest Girl', nameKo: '게스트 여', special: 'hearts', sheet: 'images/fight/guest_girl_fight.png?v=20261207a', guest: true }
  };
  // guest colours (js/valp.js guest looks, e.g. guest_boy_red): same moves as their character, recoloured sheet, loaded when needed
  if (window.VALP && VALP.GUEST_CHARS) for (const c of VALP.GUEST_CHARS) for (const k of VALP.GUEST_COLORS) {
    const id = VALP.guestLookId(c.id, k.id);
    if (!FIGHTERS[id] && FIGHTERS[c.id]) Object.defineProperty(FIGHTERS, id, {   // not enumerable: fighter lists, the challenge ladder and stats stay the same
      value: { ...FIGHTERS[c.id], sheet: `images/fight/${id}_fight.png`, guest: false, tint: c.id }, enumerable: false });
  }
  const fname = id => (lang === 'ko' && FIGHTERS[id].nameKo) || FIGHTERS[id].name;
  const loadImg = src => new Promise(res => {
    const i = new Image(); const t = setTimeout(() => res(null), 6000);
    i.onload = () => { clearTimeout(t); res(i); }; i.onerror = () => { clearTimeout(t); res(null); }; i.src = src;
  });
  const sheets = {};
  await Promise.all(Object.keys(FIGHTERS).filter(id => !FIGHTERS[id].tint).map(async id => { sheets[id] = await loadImg(FIGHTERS[id].sheet); }));
  const sheetOf = id => {             // a guest colour sheet loads the first time it is needed; until then the plain one shows
    const f = FIGHTERS[id];
    if (f && f.tint && !(id in sheets)) { sheets[id] = null; loadImg(f.sheet).then(im => { sheets[id] = im; }); }
    return sheets[id] || (f && f.tint ? sheets[f.tint] : null);
  };
  if (me && FIGHTERS[me.character_id] && FIGHTERS[me.character_id].tint) { sheets[me.character_id] = await loadImg(FIGHTERS[me.character_id].sheet); }

  // My fighter: my own character if it has an Arena sheet (guests have theirs).
  // A member whose character is not drawn yet picks the guest boy or girl.
  // Not signed in at all (e.g. the page opened from a file): any fighter, for testing.
  const ownId = me && me.character_id;
  const ownReady = !!(ownId && FIGHTERS[ownId]);
  const pickable = ownReady ? [] : Object.keys(FIGHTERS).filter(id => !me || FIGHTERS[id].guest);
  let myFighter = ownReady ? ownId : localStorage.getItem('valp_arena_pick');
  if (!ownReady && !pickable.includes(myFighter)) myFighter = pickable[0];

  function drawCard(cv, id) {
    const c = cv.getContext('2d'); c.imageSmoothingEnabled = false; c.clearRect(0, 0, 64, 64);
    const sh = sheetOf(id); if (sh) c.drawImage(sh, FI.idle1 * 64, 0, 64, 64, 0, 0, 64, 64);
  }
  function showMyFighter() {
    $('myName').textContent = `${myName} · ${fname(myFighter)}`;
    $('mySpecial').textContent = T('special_' + FIGHTERS[myFighter].special);
    drawCard($('myCard'), myFighter);
    $('pickBox').hidden = ownReady;
    $('pickHint').textContent = T(me ? 'pickGuest' : 'notReady');
    if (!ownReady) {
      $('picks').innerHTML = '';
      for (const id of pickable) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'btn ghost' + (id === myFighter ? ' on' : ''); b.textContent = fname(id);
        b.addEventListener('click', () => { myFighter = id; localStorage.setItem('valp_arena_pick', id); showMyFighter(); trackLobby(); });
        $('picks').appendChild(b);
      }
    }
  }

  // ---------- rules (logical pixels, 60 steps per second) ----------
  const W = 640, H = 360, GROUND = 318, WALL = 34, STEP = 1000 / 60;
  const GRAV = 0.6, JUMP_V = -13.4, JUMP_X = 4.1, WALK_F = 2.7, WALK_B = 2.1, PUSH_W = 60;   // v2: higher, longer jumps (they clear specials)
  const BUF = 8, DOWN_T = 40, RISE_T = 16, MAX_CHAIN = 2;
  const MAX_HP = 100, ROUND_TIME = 60 * 60, ROUNDS_TO_WIN = 2, SP_COOLDOWN = 90;
  const HURT = { stand: 108, crouch: 84, halfW: 25 };
  // x: reach in front of the fighter's centre, y: height range (negative = above the feet).
  // kind: mid = any guard blocks; low = only crouch guard; air = only standing guard.
  const MOVES = {
    punch:        { st: 4, act: 3,  rec: 9,  dmg: 6, stun: 14, bstun: 9,  push: 3.2, x: [12, 64], y: [-66, -32], kind: 'mid' },
    kick:         { st: 7, act: 4,  rec: 14, dmg: 9, stun: 17, bstun: 11, push: 4.4, x: [10, 74], y: [-44, -14], kind: 'mid' },
    crouch_punch: { st: 4, act: 3,  rec: 9,  dmg: 5, stun: 13, bstun: 8,  push: 3.0, x: [12, 66], y: [-44, -18], kind: 'mid' },
    crouch_kick:  { st: 7, act: 4,  rec: 16, dmg: 8, stun: 16, bstun: 10, push: 3.4, x: [8, 72],  y: [-14, 0],   kind: 'low' },
    jump_punch:   { st: 3, act: 12, rec: 0,  dmg: 7, stun: 16, bstun: 9,  push: 2.6, x: [8, 62],  y: [-50, -6],  kind: 'air', air: true },
    jump_kick:    { st: 4, act: 14, rec: 0,  dmg: 9, stun: 18, bstun: 10, push: 3.0, x: [6, 66],  y: [-26, 8],   kind: 'air', air: true },
    special:      { st: 12, act: 0, rec: 18 },
    // a throw: very close, beats any guard, knocks down; cannot catch someone in the air, hurt or on the floor
    throw:        { st: 3, act: 2,  rec: 22, dmg: 12, stun: 0, bstun: 0, push: 5.5, x: [0, 64], y: [-90, 0], kind: 'throw', kd: true }
  };
  MOVES.crouch_kick.kd = true;     // the sweep knocks down
  const SHOTS = {
    bubble:  { n: 1, gap: 0, speed: 3.4, r: 12, dmg: 11, stun: 22, bstun: 14, push: 4, chip: 2, at: [30, -66] },
    carrots: { n: 3, gap: 7, speed: 6.4, r: 6,  dmg: 4,  stun: 11, bstun: 7,  push: 1.8, chip: 1, at: [42, -46] },
    ball:    { n: 1, gap: 0, speed: 5.2, r: 9,  dmg: 9,  stun: 18, bstun: 11, push: 3.5, chip: 1, at: [50, -56] },
    hearts:  { n: 2, gap: 10, speed: 4.4, r: 8, dmg: 5,  stun: 12, bstun: 8,  push: 2.2, chip: 1, at: [50, -56] },
    petals:  { n: 4, gap: 5, speed: 5.4, r: 5,  dmg: 3,  stun: 9,  bstun: 6,  push: 1.4, chip: 0, at: [52, -56], spread: [-10, 4, -2, 10] },
    // pink flame missiles: fly up and out, then turn toward the other fighter (a limited turn each step)
    flames:  { n: 3, gap: 6, speed: 3.6, top: 5.6, r: 7, dmg: 4, stun: 13, bstun: 8, push: 2.2, chip: 1, at: [26, -82],
               homing: true, turn: 0.045, free: 16, life: 160, angles: [-1.15, -0.75, -1.45] },
    // jummy1: three sleepy Z's drift out slowly at three heights (the top one passes over a crouch)
    zzz:     { n: 3, gap: 8, speed: 3.2, r: 7, dmg: 4, stun: 13, bstun: 8, push: 1.8, chip: 1, at: [40, -64], spread: [8, -8, -22] },
    // tamgu: two frogs hop at the other fighter; the second one hops low (it hits a crouch too)
    frogs:   { n: 2, gap: 12, speed: 4.4, r: 8, dmg: 5, stun: 13, bstun: 8, push: 2.4, chip: 1, at: [44, -64], spread: [0, 18] }
  };

  function newFighter(side, id) {
    return { side, id, x: side === 0 ? 200 : W - 200, y: GROUND, vx: 0, vy: 0, dir: side === 0 ? 1 : -1, hp: MAX_HP, shownHp: MAX_HP,
             state: 'idle', move: null, t: 0, hit: false, stun: 0, guardKind: '', cd: 0, airUsed: false, anim: 0, prev: {}, shots: 0, shotT: 0,
             chain: 0, downT: 0, combo: 0, back: false, buf: '', bufT: 0, shake: 0 };
  }
  function newGame(ids) {
    const g = { ids, f: [newFighter(0, ids[0]), newFighter(1, ids[1])], shots: [], fx: [], wins: [0, 0], round: 1,
                phase: 'intro', timer: 100, clock: ROUND_TIME, banner: '', winner: -1, shake: 0, roundWinner: -1,
                stats: { moves: {}, hits: 0, blocks: 0, shots: 0, rounds: [], side: [0, 1].map(() => ({ hits: 0, combo: 0, throws: 0, counters: 0 })) } };
    return g;
  }
  function resetRound(g) {
    g.f = [newFighter(0, g.ids[0]), newFighter(1, g.ids[1])];
    g.shots = []; g.fx = []; g.clock = ROUND_TIME; g.phase = 'intro'; g.timer = 100; g.roundWinner = -1;
  }

  const grounded = f => f.y >= GROUND;
  let curGame = null;   // the game being stepped (for stats)
  function startMove(f, name, chain = 0) {
    f.state = 'attack'; f.move = name; f.t = 0; f.hit = false; f.chain = chain; f.buf = ''; f.bufT = 0;
    if (curGame) curGame.stats.moves[name] = (curGame.stats.moves[name] || 0) + 1;
    if (!MOVES[name].air) f.vx = 0;
    if (MOVES[name].air) f.airUsed = true;
  }

  function stepFighter(g, f, o, inp) {
    const press = k => inp[k] && !f.prev[k];
    if (f.cd > 0) f.cd--;
    if (f.shake > 0) f.shake--;
    f.anim++;
    f.back = false;
    // a button pressed a moment too early still counts (8 steps): mashing during a hit or a landing works
    for (const key of ['t', 's', 'k', 'p']) if (press(key)) { f.buf = key === 't' ? 'pk' : (f.buf === 'p' && key === 'k') || (f.buf === 'k' && key === 'p') ? 'pk' : key; f.bufT = BUF; }
    if (f.bufT > 0 && --f.bufT === 0) f.buf = '';
    const want = key => f.buf === key || (f.buf === 'pk' && (key === 'p' || key === 'k'));
    // shots of a special come out one after another
    if (f.shots > 0 && --f.shotT <= 0) { fireShot(g, f); f.shots--; f.shotT = SHOTS[FIGHTERS[f.id].special].gap; }

    if (f.state === 'ko' || f.state === 'win') { physics(f); return; }
    if (f.state === 'down') {           // knocked down: lie on the floor for a moment, then get up (nobody can hit you)
      physics(f);
      if (grounded(f) && --f.downT <= 0) { f.state = 'rise'; f.downT = RISE_T; f.vx = 0; }
      return;
    }
    if (f.state === 'rise') { physics(f); if (--f.downT <= 0) { f.state = 'idle'; f.combo = 0; } return; }
    if (f.state === 'hit' || f.state === 'block') {
      physics(f);
      if (f.stun > 0) f.stun--;
      if (f.stun <= 0 && grounded(f)) { f.state = 'idle'; f.combo = 0; }
      else return;
    }
    if (grounded(f) && f.state !== 'attack') f.dir = o.x >= f.x ? 1 : -1;
    const fwd = f.dir === 1 ? inp.r : inp.l, back = f.dir === 1 ? inp.l : inp.r;

    if (f.state === 'attack') {
      const m = MOVES[f.move];
      f.t++;
      if (f.move === 'special' && f.t === m.st) {
        const s = SHOTS[FIGHTERS[f.id].special];
        f.shots = s.n; f.shotT = 0; f.cd = SP_COOLDOWN;
      }
      // P then K right away = a throw
      if (f.move === 'punch' && f.t <= 3 && f.chain === 0 && want('k')) { startMove(f, 'throw'); physics(f); return; }
      // combos: after a punch or kick touches (hit or guard), the next button cancels into the next attack
      if (!m.air && f.hit && f.move !== 'special' && f.move !== 'throw' && f.t >= m.st) {
        const crouch = !!inp.d;
        if (want('s') && f.cd === 0) { startMove(f, 'special', f.chain + 1); physics(f); return; }
        if (f.chain < MAX_CHAIN) {
          if (want('k') && !f.move.endsWith('kick')) { startMove(f, crouch ? 'crouch_kick' : 'kick', f.chain + 1); physics(f); return; }
          if (want('p') && f.move.endsWith('punch')) { startMove(f, crouch ? 'crouch_punch' : 'punch', f.chain + 1); physics(f); return; }
        }
      }
      if (!m.air && f.t >= m.st + m.act + m.rec) f.state = 'idle';
      physics(f);
      if (m.air && grounded(f)) { f.state = 'idle'; f.vx = 0; }
      return;
    }

    if (grounded(f)) {
      f.airUsed = false;
      const crouch = !!inp.d;
      if (f.buf === 'pk' && !crouch) startMove(f, 'throw');
      else if (want('s') && f.cd === 0) startMove(f, 'special');
      else if (want('p')) startMove(f, crouch ? 'crouch_punch' : 'punch');
      else if (want('k')) startMove(f, crouch ? 'crouch_kick' : 'kick');
      else if (inp.g) { f.state = crouch ? 'crouch_guard' : 'guard'; f.vx = 0; }
      else if (inp.u) { f.state = 'air'; f.vy = JUMP_V; f.vx = (inp.r ? 1 : 0) * JUMP_X - (inp.l ? 1 : 0) * JUMP_X; f.y = GROUND - 1; }
      else if (crouch) { f.state = 'crouch'; f.vx = 0; f.back = !!back && !fwd; }
      else { f.vx = fwd ? f.dir * WALK_F : back ? -f.dir * WALK_B : 0; f.state = f.vx ? 'walk' : 'idle'; f.back = !!back && !fwd; }
    } else if (!f.airUsed) {
      if (want('p')) startMove(f, 'jump_punch');
      else if (want('k')) startMove(f, 'jump_kick');
    }
    physics(f);
  }
  function physics(f) {
    if (!grounded(f) || f.vy < 0) { f.vy += GRAV; f.y += f.vy; }
    f.x += f.vx;
    if (f.y >= GROUND) {
      f.y = GROUND; f.vy = 0;
      if (f.state === 'air') { f.state = 'idle'; f.vx = 0; }
      if (f.state === 'hit' || f.state === 'block' || f.state === 'ko') f.vx *= 0.82;
    }
    f.x = Math.max(WALL, Math.min(W - WALL, f.x));
  }

  function fireShot(g, f) {
    const kind = FIGHTERS[f.id].special, s = SHOTS[kind], i = s.n - f.shots;
    const dy = s.spread ? s.spread[i % s.spread.length] : 0;   // petals fly out at different heights
    const shot = { owner: f.side, kind, x: f.x + f.dir * s.at[0], y: f.y + s.at[1] + dy, vx: f.dir * s.speed, vy: 0, r: s.r, life: s.life || 240, spin: dy, t: 0 };
    if (s.homing) { const a = s.angles[i % s.angles.length]; shot.vx = f.dir * Math.cos(a) * s.speed; shot.vy = Math.sin(a) * s.speed; }
    g.shots.push(shot);
  }
  // a flame missile: flies freely for a moment, then steers toward the other fighter's body and speeds up
  function steerShot(g, s) {
    const S = SHOTS[s.kind], o = g.f[1 - s.owner];
    s.t++;
    if (s.t > S.free && o.state !== 'ko') {
      const want = Math.atan2(o.y - 52 - s.y, o.x - s.x), cur = Math.atan2(s.vy, s.vx);
      let d = want - cur;
      while (d > Math.PI) d -= 2 * Math.PI;
      while (d < -Math.PI) d += 2 * Math.PI;
      const a = cur + Math.max(-S.turn, Math.min(S.turn, d));
      const sp = Math.min(S.top, Math.hypot(s.vx, s.vy) + 0.06);
      s.vx = Math.cos(a) * sp; s.vy = Math.sin(a) * sp;
    }
    s.x += s.vx; s.y += s.vy; s.life--;
    if (s.y >= GROUND - 4) { s.life = 0; g.fx.push({ kind: 'flame', x: s.x, y: GROUND - 6, t: 0 }); }   // hits the floor
  }

  const hurtTop = f => (f.state === 'crouch' || f.state === 'crouch_guard' || (f.state === 'attack' && f.move.startsWith('crouch'))) ? HURT.crouch
                       : f.state === 'ko' ? 40 : f.state === 'rise' ? HURT.crouch : HURT.stand;
  const canBeHit = f => f.state !== 'down' && f.state !== 'rise' && f.state !== 'ko';
  function overlaps(x1, x2, y1, y2, f) {
    const top = hurtTop(f);
    return x2 >= f.x - HURT.halfW && x1 <= f.x + HURT.halfW && y2 >= f.y - top && y1 <= f.y;
  }
  function blocks(f, kind) {
    if (!grounded(f) || kind === 'throw') return false;
    // holding back (away from the other fighter) also guards: standing or crouching
    if (f.back && (f.state === 'walk' || f.state === 'idle')) return kind !== 'low';
    if (f.back && f.state === 'crouch') return kind !== 'air';
    if (f.state === 'guard') return kind !== 'low';
    if (f.state === 'crouch_guard') return kind !== 'air';
    if (f.state === 'block') return f.guardKind === 'guard' ? kind !== 'low' : kind !== 'air';
    return false;
  }
  function land(g, att, def, m, fromDir, px, py, isShot) {
    if (!canBeHit(def)) return;
    if (blocks(def, m.kind)) {
      g.stats.blocks++;
      def.guardKind = def.state === 'block' ? def.guardKind : (def.state === 'crouch' || def.state === 'crouch_guard') ? 'crouch_guard' : 'guard';
      def.state = 'block'; def.stun = m.bstun; def.vx = fromDir * m.push * 0.9;
      def.hp = Math.max(1, def.hp - (m.chip || 0));
      g.fx.push({ kind: 'block', x: px, y: py, t: 0, side: def.side });
      // pushed into the wall: the attacker slides back instead
      if (!isShot && (def.x <= WALL + 1 || def.x >= W - WALL - 1)) att.vx = -fromDir * m.push * 0.6;
      return;
    }
    g.stats.hits++;
    const st = g.stats.side[att.side];
    // hitting someone while they start an attack = COUNTER (a bit more damage and stun)
    const counter = def.state === 'attack' && def.move && def.t < (MOVES[def.move].st || 0);
    def.combo = (def.state === 'hit' || def.combo > 0 && def.state !== 'idle') ? def.combo + 1 : 1;
    if (m.kind === 'throw') def.combo = 1;
    let mul = (FIGHTERS[att.id].power || 1) * (counter ? 1.25 : 1) * (def.combo >= 4 ? 0.7 : def.combo === 3 ? 0.85 : 1);   // long combos do a bit less per hit
    const dmg = Math.max(1, Math.round(m.dmg * mul));
    st.hits++; st.combo = Math.max(st.combo, def.combo); if (counter) st.counters++; if (m.kind === 'throw') st.throws++;
    def.hp -= dmg; def.state = 'hit'; def.stun = m.stun + (counter ? 5 : 0); def.move = null; def.shots = 0; def.shake = 6;
    def.vx = fromDir * m.push;
    if (!grounded(def)) def.vy = Math.min(def.vy, -4);
    const kd = m.kd || (att.move === 'kick' && att.chain >= 2);   // a sweep, a throw, or the kick at the end of a 3-hit combo
    if (kd && def.hp > 0) { def.state = 'down'; def.downT = DOWN_T; def.vy = m.kind === 'throw' ? -7 : -4; def.y = Math.min(def.y, GROUND - 1); def.stun = 0; }
    g.fx.push({ kind: isShot && m.homing ? 'flame' : 'hit', x: px, y: py, t: 0, dmg, side: def.side, ko: def.hp <= 0, n: def.combo, c: counter ? 1 : 0, tw: m.kind === 'throw' ? 1 : 0, kd: kd ? 1 : 0 });
    g.shake = Math.max(g.shake, dmg >= 8 || kd ? 7 : 4);
    if (!isShot && (def.x <= WALL + 1 || def.x >= W - WALL - 1)) att.vx = -fromDir * m.push * 0.6;
    if (def.hp <= 0) {
      def.hp = 0; def.state = 'ko'; def.vx = fromDir * 5; def.vy = -6; def.y = Math.min(def.y, GROUND - 1);
      endRound(g, att.side, 'ko');
    }
  }
  function checkHits(g) {
    for (const att of g.f) {
      if (att.state !== 'attack' || att.hit || att.move === 'special') continue;
      const m = MOVES[att.move];
      if (att.t < m.st || att.t >= m.st + m.act) continue;
      const def = g.f[1 - att.side];
      if (m.kind === 'throw' && (!grounded(def) || def.state === 'hit' || !canBeHit(def))) continue;   // a throw misses someone jumping or already hurt
      const xa = att.x + att.dir * m.x[0], xb = att.x + att.dir * m.x[1];
      const x1 = Math.min(xa, xb), x2 = Math.max(xa, xb), y1 = att.y + m.y[0], y2 = att.y + m.y[1];
      if (overlaps(x1, x2, y1, y2, def)) {
        att.hit = true;
        land(g, att, def, m, att.dir, att.dir === 1 ? Math.max(x1, def.x - HURT.halfW) : Math.min(x2, def.x + HURT.halfW), Math.max(y1, def.y - hurtTop(def)) + (y2 - y1) / 2, false);
      }
    }
    // shots: move, cancel each other, hit the other fighter
    for (const s of g.shots) {
      if (SHOTS[s.kind].homing) { steerShot(g, s); continue; }
      s.x += s.vx; s.spin += s.vx * 0.08; s.life--; s.t++;   // age (lets ?demo=snap&until= catch any shot)
    }
    for (let i = 0; i < g.shots.length; i++) for (let j = i + 1; j < g.shots.length; j++) {
      const a = g.shots[i], b = g.shots[j];
      if (a.owner !== b.owner && a.life > 0 && b.life > 0 && Math.abs(a.x - b.x) < a.r + b.r && Math.abs(a.y - b.y) < a.r + b.r) {
        a.life = b.life = 0; g.fx.push({ kind: 'block', x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, t: 0 });
      }
    }
    for (const s of g.shots) {
      if (s.life <= 0) continue;
      const def = g.f[1 - s.owner];
      if (overlaps(s.x - s.r, s.x + s.r, s.y - s.r, s.y + s.r, def) && canBeHit(def)) {
        s.life = 0;
        land(g, g.f[s.owner], def, { ...SHOTS[s.kind], kind: 'mid' }, Math.sign(def.x - g.f[s.owner].x) || Math.sign(s.vx) || 1, s.x, s.y, true);
      }
      if (s.x < -20 || s.x > W + 20 || s.y < -60) s.life = 0;
    }
    g.shots = g.shots.filter(s => s.life > 0);
  }
  function separate(g) {
    const [a, b] = g.f;
    if (a.state === 'ko' || b.state === 'ko') return;
    const dx = b.x - a.x, need = PUSH_W;
    const tall = (f) => f.y - HURT.stand;
    if (Math.abs(dx) < need && a.y > tall(b) && b.y > tall(a)) {
      const push = (need - Math.abs(dx)) / 2, s = dx >= 0 ? 1 : -1;
      a.x -= s * push; b.x += s * push;
      for (const f of [a, b]) f.x = Math.max(WALL, Math.min(W - WALL, f.x));
      if (Math.abs(b.x - a.x) < need) { if (a.x <= WALL) b.x = a.x + need; else if (b.x <= WALL) a.x = b.x + need; else if (a.x >= W - WALL) b.x = a.x - need; else if (b.x >= W - WALL) a.x = b.x - need; }
    }
  }
  function endRound(g, winner, why) {
    if (g.phase !== 'fight') return;
    g.phase = 'roundEnd'; g.timer = 150; g.roundWinner = winner;
    g.banner = why === 'ko' ? (winner >= 0 && g.f[winner].hp >= MAX_HP ? 'perfect' : 'ko') : 'time';     // a text key, so online players each see their own language
    g.stats.rounds.push({ winner, why, hp: g.f.map(f => f.hp), secs: Math.round((ROUND_TIME - g.clock) / 60) });
    if (winner >= 0) g.wins[winner]++;
    else { g.wins[0]++; g.wins[1]++; }
  }

  function stepGame(g, inputs) {
    curGame = g;
    if (g.shake > 0) g.shake--;
    g.fx.forEach(e => e.t++); g.fx = g.fx.filter(e => e.t < 14);
    for (const f of g.f) f.shownHp += (f.hp - f.shownHp) * (f.shownHp > f.hp ? 0.06 : 1);
    const none = {};
    if (g.phase === 'intro') {
      g.timer--;
      g.banner = g.timer > 40 ? 'round' : 'fight';
      if (g.timer <= 0) { g.phase = 'fight'; g.banner = ''; }
      g.f.forEach((f, i) => { stepFighter(g, f, g.f[1 - i], none); f.prev = {}; });
      return;
    }
    if (g.phase === 'fight') {
      g.f.forEach((f, i) => { stepFighter(g, f, g.f[1 - i], inputs[i] || none); f.prev = { ...(inputs[i] || none) }; });
      separate(g);
      checkHits(g);
      if (g.phase === 'fight' && --g.clock <= 0) {
        const [a, b] = g.f;
        endRound(g, a.hp === b.hp ? -1 : (a.hp > b.hp ? 0 : 1), 'time');
      }
      return;
    }
    if (g.phase === 'roundEnd') {
      g.f.forEach((f, i) => stepFighter(g, f, g.f[1 - i], none));
      for (const s of g.shots) { s.x += s.vx; s.y += s.vy || 0; }
      if (g.timer === 90 && g.roundWinner >= 0) { const w = g.f[g.roundWinner]; if (w.state !== 'ko') { w.state = 'win'; w.vx = 0; } }
      if (--g.timer <= 0) {
        if (g.wins[0] >= ROUNDS_TO_WIN || g.wins[1] >= ROUNDS_TO_WIN) {
          g.phase = 'over';
          g.winner = g.wins[0] === g.wins[1] ? -1 : (g.wins[0] > g.wins[1] ? 0 : 1);
        } else { g.round++; resetRound(g); }
      }
    }
  }

  // ---------- CPU ----------
  // think: steps between decisions (lower = faster); block/anti/aggr/sp/jump: chances;
  // chain: carries on a combo after a hit; punish: hits back after guarding; grab: throws someone who keeps guarding;
  // hop: jumps over a special that is coming
  const LEVELS = {
    easy:   { think: 24, block: 0.12, anti: 0.08, aggr: 0.32, sp: 0.12, jump: 0.04, chain: 0,    punish: 0.05, grab: 0,    hop: 0.05 },
    normal: { think: 13, block: 0.42, anti: 0.3,  aggr: 0.52, sp: 0.25, jump: 0.07, chain: 0.35, punish: 0.35, grab: 0.18, hop: 0.25 },
    hard:   { think: 6,  block: 0.72, anti: 0.6,  aggr: 0.66, sp: 0.3,  jump: 0.1,  chain: 0.8,  punish: 0.7,  grab: 0.4,  hop: 0.5 }
  };
  function newAI(level) { return { L: LEVELS[level], plan: null, left: 0, wait: 0, seq: [], chainFor: null, guardSeen: 0, wasBlock: false }; }
  function aiInput(g, i, ai) {
    const f = g.f[i], o = g.f[1 - i], L = ai.L;
    const dist = Math.abs(o.x - f.x), toward = o.x >= f.x ? 1 : -1;
    const dirKey = d => (d === 1 ? { r: true } : { l: true });
    if (ai.seq.length) return ai.seq.shift();                   // a planned button sequence (a throw: P, then P+K)
    // a combo: after my punch or kick touched, sometimes press the next button
    if (f.state === 'attack' && f.hit && f.chain < MAX_CHAIN && f.move !== 'special' && f.move !== 'throw' && !MOVES[f.move].air) {
      const id = f.move + ':' + f.chain;
      if (ai.chainFor !== id) {
        ai.chainFor = id;
        if (Math.random() < L.chain) {
          const crouch = f.move.startsWith('crouch');
          if (f.chain === 1 && f.cd === 0 && Math.random() < 0.5) return { s: true };
          if (f.move.endsWith('punch') && f.chain === 0 && Math.random() < 0.5) return { p: true, d: crouch };
          if (!f.move.endsWith('kick')) return { k: true, d: crouch };
          if (f.cd === 0) return { s: true };
        }
      }
      return {};
    }
    // in the air: kick on the way down when close
    if (!grounded(f) && f.state !== 'attack' && f.vy > 0 && dist < 90 && Math.random() < 0.25) return { k: true };
    // count how long the other one keeps guarding up close (a throw breaks it)
    const guarding = o.state === 'guard' || o.state === 'crouch_guard' || o.state === 'block' || o.back;
    ai.guardSeen = guarding && dist < 80 ? ai.guardSeen + 1 : 0;
    // just finished guarding and the other one is still recovering: hit back
    const justBlocked = ai.wasBlock && f.state !== 'block'; ai.wasBlock = f.state === 'block';
    const oRecover = o.state === 'attack' && !MOVES[o.move].air && o.t >= MOVES[o.move].st + MOVES[o.move].act;
    if (grounded(f) && f.state !== 'attack' && dist < 78 && (justBlocked || oRecover) && Math.random() < L.punish * (justBlocked ? 1 : 0.15)) {
      ai.wait = L.think; return Math.random() < 0.6 ? { p: true } : { d: true, k: true };
    }
    // danger: the other one is attacking or a shot is coming
    const threat = (o.state === 'attack' && o.move !== 'special' && o.move !== 'throw' && dist < 110 && o.t < MOVES[o.move].st + MOVES[o.move].act)
      ? MOVES[o.move].kind : null;
    const shot = g.shots.find(s => s.owner !== i && Math.sign(f.x - s.x) === Math.sign(s.vx) && Math.abs(f.x - s.x) < 150);
    if (ai.wait > 0) ai.wait--;
    if ((threat || shot) && !ai.guarding && ai.wait === 0) {
      ai.wait = L.think;
      if (shot && !threat && grounded(f) && Math.abs(f.x - shot.x) > 50 && Math.random() < L.hop) { ai.plan = { u: true, ...dirKey(toward) }; ai.left = 2; }
      else if (Math.random() < L.block) { ai.plan = { g: true, d: threat === 'low' }; ai.left = 18; ai.guarding = true; }
    }
    if (ai.left > 0) { ai.left--; if (ai.left === 0) ai.guarding = false; return ai.plan; }
    ai.guarding = false;
    // anti-air
    if (!grounded(o) && o.vy > -2 && dist < 100 && grounded(f) && Math.random() < L.anti * 0.25) return { p: true };
    if (ai.wait > 0) return ai.plan && ai.plan.hold ? ai.plan : {};
    ai.wait = L.think + Math.floor(Math.random() * L.think);
    // a throw against someone who keeps guarding close by
    if (ai.guardSeen > 10 && dist < 66 && grounded(o) && o.state !== 'hit' && Math.random() < L.grab) { ai.seq = [{ p: true, k: true }]; return {}; }
    let plan = {};
    if (dist > 170) {
      if (f.cd === 0 && Math.random() < L.sp) plan = { s: true };
      else if (Math.random() < L.jump) plan = { u: true, ...dirKey(toward) };
      else plan = { ...dirKey(toward), hold: true };
    } else if (dist > 80) {
      const r = Math.random();
      if (r < L.jump) plan = { u: true, ...dirKey(toward) };
      else if (r < L.jump + L.sp * 0.3 && f.cd === 0) plan = { s: true };
      else if (r < 0.85) plan = { ...dirKey(toward), hold: true };
      else plan = { ...dirKey(-toward), hold: true };
    } else {
      const r = Math.random();
      if (r < L.aggr) plan = [{ p: true }, { k: true }, { d: true, k: true }, { d: true, p: true }][Math.floor(Math.random() * 4)];
      else if (r < L.aggr + 0.15) plan = { ...dirKey(-toward), hold: true };
      else plan = { g: true, d: Math.random() < 0.4, hold: true };
    }
    ai.plan = plan;
    return plan;
  }

  // ---------- canvas ----------
  const cv = $('game'), ctx = cv.getContext('2d');
  let k = 2;
  function resize() {
    // on a phone the stick and buttons get their own room, so they never cover the fighters (js/touchpad.js)
    let fit = VALPTouch.place(cv, W, H, { side: 150, bottom: 150, top: 48 });
    if (!VALPTouch.isTouch && innerHeight - H * fit < 110) {     // a computer: leave a strip at the top for the Leave and ✕ buttons
      fit = Math.max(0.3, Math.min(innerWidth / W, (innerHeight - 112) / H));
      cv.style.width = Math.floor(W * fit) + 'px'; cv.style.height = Math.floor(H * fit) + 'px';
      cv.style.top = '56px'; cv.style.transform = 'translate(-50%, 0)';
    }
    const dpr = Math.min(devicePixelRatio || 1, 2);
    k = Math.max(1, Math.ceil(fit * dpr));
    cv.width = W * k; cv.height = H * k;
  }
  addEventListener('resize', resize); resize();
  VALPTouch.onChange(resize);
  VALPTouch.preferLandscape();

  // Arena background (our own design), drawn once
  const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
  (() => {
    const b = bg.getContext('2d');
    const sky = b.createLinearGradient(0, 0, 0, 170);
    sky.addColorStop(0, '#1d1a33'); sky.addColorStop(1, '#5a3550');
    b.fillStyle = sky; b.fillRect(0, 0, W, 170);
    b.fillStyle = '#f3e7c4'; b.beginPath(); b.arc(520, 50, 18, 0, Math.PI * 2); b.fill();
    b.fillStyle = '#1d1a33'; b.beginPath(); b.arc(527, 45, 15, 0, Math.PI * 2); b.fill();
    for (let i = 0; i < 40; i++) { b.fillStyle = i % 3 ? '#8c86b8' : '#fff'; b.fillRect((i * 97) % W, (i * 41) % 110, 1, 1); }
    // stone stands, curving like a ring
    for (let r = 0; r < 5; r++) {
      const y = 92 + r * 26;
      b.fillStyle = r % 2 ? '#6b6175' : '#5d5468'; b.fillRect(0, y, W, 26);
      b.fillStyle = '#3d3647'; b.fillRect(0, y + 24, W, 2);
      for (let x = (r % 2) * 9 + 4; x < W; x += 18) {
        const c = ['#ffd166', '#7ad3ff', '#ff8fa3', '#b4ef8e', '#ffffff', '#c39bff', '#ff9f43'][(x * 7 + r * 5) % 7];
        b.fillStyle = '#e8c39e'; b.fillRect(x + 2, y + 4, 6, 6);
        b.fillStyle = c; b.fillRect(x, y + 10, 10, 10);
      }
    }
    // arches wall
    b.fillStyle = '#8a7a66'; b.fillRect(0, 222, W, 46);
    b.fillStyle = '#2b2430';
    for (let x = 10; x < W; x += 60) { b.fillRect(x, 232, 30, 36); b.beginPath(); b.arc(x + 15, 232, 15, Math.PI, 0); b.fill(); }
    b.fillStyle = '#a8977f'; b.fillRect(0, 222, W, 4);
    // torches
    for (const x of [70, W - 70]) {
      b.fillStyle = '#3a2e26'; b.fillRect(x - 3, 196, 6, 30);
      b.fillStyle = '#ff9f43'; b.beginPath(); b.arc(x, 190, 8, 0, Math.PI * 2); b.fill();
      b.fillStyle = '#ffd166'; b.beginPath(); b.arc(x, 192, 4, 0, Math.PI * 2); b.fill();
    }
    // banner
    b.fillStyle = '#10131b'; b.fillRect(W / 2 - 92, 228, 184, 26);
    b.fillStyle = '#8a2a3a'; b.fillRect(W / 2 - 90, 230, 180, 22);
    b.fillStyle = '#ffd166'; b.font = 'bold 13px Galmuri11, monospace'; b.textAlign = 'center'; b.textBaseline = 'middle';
    b.fillText('VALP ARENA', W / 2, 241);
    // sand floor
    b.fillStyle = '#d9b27a'; b.fillRect(0, 268, W, H - 268);
    b.fillStyle = '#c9a068';
    for (let i = 0; i < 420; i++) b.fillRect((i * 97) % W, 270 + ((i * 31) % (H - 272)), 2, 1);
    b.fillStyle = '#b48a55'; b.fillRect(0, 268, W, 3);
    b.strokeStyle = 'rgba(255,255,255,.35)'; b.lineWidth = 2;
    b.beginPath(); b.ellipse(W / 2, GROUND + 4, 250, 22, 0, 0, Math.PI * 2); b.stroke();
  })();

  function frameOf(f, g) {
    if (f.state === 'ko' || f.state === 'down') return grounded(f) ? 'ko' : 'ko_fall';
    if (f.state === 'rise') return f.downT > RISE_T / 2 ? 'crouch' : 'crouch_guard';
    if (f.state === 'win') return Math.floor(f.anim / 20) % 2 ? 'win2' : 'win';
    if (f.state === 'hit') return 'hit';
    if (f.state === 'block') return f.guardKind === 'crouch_guard' ? 'crouch_guard' : 'guard';
    if (f.state === 'attack') {
      // wind-up, then the strike (held into the first half of recovery), then back through the wind-up pose
      const m = MOVES[f.move];
      if (f.move === 'throw') return f.t < m.st ? 'punch_a' : f.t < m.st + m.act + 8 ? 'punch' : 'idle1';
      if (f.t < m.st) return f.move + '_a';
      if (m.air || f.move === 'special') return f.move;
      return f.t < m.st + m.act + Math.ceil(m.rec / 2) ? f.move : f.move + '_a';
    }
    if (f.state === 'guard' || f.state === 'crouch_guard' || f.state === 'crouch') return f.state;
    if (!grounded(f)) return f.vy < 0 ? 'jump' : 'fall';
    if (f.state === 'walk') return ['walk1', 'idle1', 'walk2', 'idle1'][Math.floor(f.anim / 8) % 4];
    return Math.floor(f.anim / 26) % 2 ? 'idle2' : 'idle1';
  }
  function drawFighter(f, g) {
    const x = Math.round(f.x + (f.ox || 0) + (f.shake ? (f.shake % 2 ? 2 : -2) : 0)), y = Math.round(f.y + (f.oy || 0));   // ox/oy: online smoothing; shake: just got hit
    const h = GROUND - f.y;
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.beginPath(); ctx.ellipse(x, GROUND + 1, Math.max(14, 30 - h * 0.08), 5, 0, 0, Math.PI * 2); ctx.fill();
    const img = sheetOf(f.id);
    const fr = FI[frameOf(f, g)];
    ctx.save();
    ctx.translate(x, y);
    if (f.dir === -1) ctx.scale(-1, 1);
    if (f.state === 'hit' && f.stun % 4 < 2) ctx.globalAlpha = 0.75;
    if (f.state === 'rise' && f.downT % 4 < 2) ctx.globalAlpha = 0.6;          // getting up: blinks (cannot be hit)
    if (img) ctx.drawImage(img, fr * 64, 0, 64, 64, -64, -122, 128, 128);
    else { ctx.fillStyle = '#ffd166'; ctx.fillRect(-24, -100, 48, 100); }
    ctx.restore();
  }
  function drawShot(s) {
    ctx.save(); ctx.translate(Math.round(s.x), Math.round(s.y));
    if (s.kind === 'bubble') {
      ctx.fillStyle = 'rgba(150,220,255,.45)'; ctx.beginPath(); ctx.arc(0, 0, s.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#10131b'; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = '#e6f7ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, s.r - 3, Math.PI * 1.1, Math.PI * 1.45); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.fillRect(-6, -7, 3, 3);
    } else if (s.kind === 'ball') {
      ctx.rotate(s.spin);
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, s.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1d2340';
      ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; ctx.lineTo(Math.cos(a) * 3.6, Math.sin(a) * 3.6); } ctx.fill();
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; ctx.beginPath(); ctx.arc(Math.cos(a) * 8.4, Math.sin(a) * 8.4, 2.4, 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = '#10131b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, s.r, 0, Math.PI * 2); ctx.stroke();
    } else if (s.kind === 'flames') {
      // a pink flame missile: a round head with a flickering tail streaming behind it
      ctx.rotate(Math.atan2(s.vy || 0, s.vx));
      const fl = Math.floor((s.t || 0) / 3) % 2, len = 20 + fl * 4;
      ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.moveTo(-len - 2, 0); ctx.quadraticCurveTo(-6, -11, 8, 0); ctx.quadraticCurveTo(-6, 11, -len - 2, 0); ctx.fill();
      ctx.fillStyle = '#ff4f9a'; ctx.beginPath(); ctx.moveTo(-len, 0); ctx.quadraticCurveTo(-6, -9, 6, 0); ctx.quadraticCurveTo(-6, 9, -len, 0); ctx.fill();
      ctx.fillStyle = '#ff9ccb'; ctx.beginPath(); ctx.moveTo(-len * 0.6, 0); ctx.quadraticCurveTo(-3, -5.5, 4, 0); ctx.quadraticCurveTo(-3, 5.5, -len * 0.6, 0); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = fl ? '#ffd1e6' : '#ff9ccb'; ctx.fillRect(-len - 8, fl ? -4 : 2, 3, 3); ctx.fillRect(-len - 2, fl ? 4 : -5, 2, 2);
    } else if (s.kind === 'zzz') {
      // a sleepy letter Z that bobs gently as it drifts (the bob is only drawn; the hit point does not move)
      ctx.translate(0, Math.round(Math.sin(s.x / 14) * 3));
      const z = w => { ctx.beginPath(); ctx.moveTo(-6, -6); ctx.lineTo(6, -6); ctx.lineTo(-6, 6); ctx.lineTo(6, 6); ctx.lineWidth = w; ctx.lineJoin = 'miter'; ctx.stroke(); };
      ctx.strokeStyle = '#10131b'; z(6);
      ctx.strokeStyle = '#d9d2ff'; z(3);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(-5, -7, 3, 2);
    } else if (s.kind === 'frogs') {
      // a little green frog hopping along (the hop is only drawn; the hit point does not move)
      const ph = Math.abs(Math.sin(s.x / 16)), up = ph > 0.25;
      ctx.translate(0, -Math.round(ph * 9));
      if (s.vx < 0) ctx.scale(-1, 1);
      ctx.fillStyle = '#10131b';
      ctx.beginPath(); ctx.ellipse(0, 0, 10, 7.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-4, -6, 4, 0, Math.PI * 2); ctx.arc(5, -6, 4, 0, Math.PI * 2); ctx.fill();
      if (up) { ctx.fillRect(-13, 3, 7, 4); ctx.fillRect(6, 3, 7, 4); } else { ctx.fillRect(-11, 4, 6, 4); ctx.fillRect(5, 4, 6, 4); }
      ctx.fillStyle = '#86d95a';
      ctx.beginPath(); ctx.ellipse(0, 0, 8.5, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-4, -6, 2.6, 0, Math.PI * 2); ctx.arc(5, -6, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#66bb43';
      if (up) { ctx.fillRect(-12, 4, 5, 2); ctx.fillRect(7, 4, 5, 2); } else { ctx.fillRect(-10, 5, 4, 2); ctx.fillRect(6, 5, 4, 2); }
      ctx.fillStyle = '#10131b';
      ctx.fillRect(-5, -7, 2, 2); ctx.fillRect(4, -7, 2, 2);        // eyes
      ctx.fillRect(-3, 1, 7, 1);                                     // mouth
      ctx.fillStyle = '#b4ef8e'; ctx.fillRect(-6, -9, 2, 1);
    } else if (s.kind === 'petals') {
      ctx.rotate(s.spin);
      ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.ellipse(0, 0, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d6334a'; ctx.beginPath(); ctx.ellipse(0, 0, 5.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#9e1f33'; ctx.fillRect(-1, -1, 4, 2);
      ctx.fillStyle = '#ff7a8c'; ctx.fillRect(-4, -2, 2, 1);
    } else if (s.kind === 'hearts') {
      const heart = (sz) => { ctx.beginPath(); ctx.moveTo(0, sz * 0.9); ctx.bezierCurveTo(-sz * 1.3, -sz * 0.1, -sz * 0.7, -sz * 1.1, 0, -sz * 0.4); ctx.bezierCurveTo(sz * 0.7, -sz * 1.1, sz * 1.3, -sz * 0.1, 0, sz * 0.9); ctx.closePath(); };
      ctx.fillStyle = '#10131b'; heart(s.r + 2); ctx.fill();
      ctx.fillStyle = '#ff6fa8'; heart(s.r); ctx.fill();
      ctx.fillStyle = '#ffd1e4'; ctx.fillRect(-5, -5, 3, 2);
    } else {
      ctx.rotate(s.vx > 0 ? 0 : Math.PI);
      ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(-7, -6); ctx.lineTo(-7, 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ff8a2a'; ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-6, -4); ctx.lineTo(-6, 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e06a14'; ctx.fillRect(-1, -2, 2, 1); ctx.fillRect(2, 1, 2, 1);
      ctx.fillStyle = '#5cb85c'; ctx.fillRect(-11, -4, 5, 2); ctx.fillRect(-11, 2, 5, 2); ctx.fillRect(-12, -1, 6, 2);
    }
    ctx.restore();
  }
  function drawFx(e) {
    const r = 6 + e.t * 1.6, a = 1 - e.t / 14;
    ctx.save(); ctx.translate(Math.round(e.x), Math.round(e.y)); ctx.globalAlpha = a;
    if (e.kind === 'flame') {        // a small pink burst where a flame missile lands
      for (let i = 0; i < 7; i++) {
        const an = -Math.PI / 2 + (i - 3) * 0.45, rr = r * (i % 2 ? 1.1 : 1.5);
        ctx.fillStyle = i % 2 ? '#ff4f9a' : '#ff9ccb';
        ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); ctx.lineTo(4, 0); ctx.fill();
      }
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -2, Math.max(1, 6 - e.t / 2), 0, Math.PI * 2); ctx.fill();
      ctx.restore(); return;
    }
    ctx.strokeStyle = e.kind === 'hit' ? '#ffd166' : '#7ad3ff'; ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const an = i * Math.PI / 4 + (e.kind === 'hit' ? 0.2 : 0);
      ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * 0.4, Math.sin(an) * r * 0.4); ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); ctx.stroke();
    }
    if (e.kind === 'hit' && e.t < 4) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 8 - e.t, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  function text(s, x, y, size, color, align = 'center') {
    ctx.font = `bold ${size}px Galmuri11, monospace`; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#10131b'; ctx.fillText(s, x + 2, y + 2);
    ctx.fillStyle = color; ctx.fillText(s, x, y);
  }
  function drawHud(g) {
    const bw = 240, bh = 14, top = 14;
    g.f.forEach((f, i) => {
      const x0 = i === 0 ? 16 : W - 16 - bw;
      ctx.fillStyle = '#10131b'; ctx.fillRect(x0 - 3, top - 3, bw + 6, bh + 6);
      ctx.fillStyle = '#5a2030'; ctx.fillRect(x0, top, bw, bh);
      const wShown = bw * Math.max(0, f.shownHp) / MAX_HP, wHp = bw * Math.max(0, f.hp) / MAX_HP;
      ctx.fillStyle = '#ff6b6b';
      if (i === 0) ctx.fillRect(x0 + bw - wShown, top, wShown, bh); else ctx.fillRect(x0, top, wShown, bh);
      ctx.fillStyle = f.hp > 30 ? '#ffd166' : '#ff9f43';
      if (i === 0) ctx.fillRect(x0 + bw - wHp, top, wHp, bh); else ctx.fillRect(x0, top, wHp, bh);
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      if (i === 0) ctx.fillRect(x0 + bw - wHp, top, wHp, 3); else ctx.fillRect(x0, top, wHp, 3);
      // name and round wins
      text(names[i], i === 0 ? x0 : x0 + bw, top + bh + 14, 11, i === mySide ? '#ffd166' : '#ffffff', i === 0 ? 'left' : 'right');
      for (let w = 0; w < ROUNDS_TO_WIN; w++) {
        const cx = i === 0 ? x0 + bw - 8 - w * 16 : x0 + 8 + w * 16;
        ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.arc(cx, top + bh + 13, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = g.wins[i] > w ? '#ffd166' : '#3a4058'; ctx.beginPath(); ctx.arc(cx, top + bh + 13, 4, 0, Math.PI * 2); ctx.fill();
      }
      // special cooldown
      const sx = i === 0 ? x0 : x0 + bw - 60, sy = top + bh + 26;
      ctx.fillStyle = '#10131b'; ctx.fillRect(sx - 1, sy - 1, 62, 7);
      const ready = f.cd === 0;
      ctx.fillStyle = ready ? '#b07bff' : '#4a3a6a'; ctx.fillRect(sx, sy, 60 * (1 - f.cd / SP_COOLDOWN), 5);
      if (ready) text(T('ready'), i === 0 ? sx + 68 : sx - 8, sy + 2, 8, '#d9c2ff', i === 0 ? 'left' : 'right');
    });
    // clock
    ctx.fillStyle = '#10131b'; ctx.fillRect(W / 2 - 24, 6, 48, 32);
    ctx.fillStyle = '#2a3040'; ctx.fillRect(W / 2 - 22, 8, 44, 28);
    text(String(Math.ceil(g.clock / 60)), W / 2, 22, 20, g.clock < 600 ? '#ff8a7a' : '#ffffff');
  }

  // ---------- game feel (js/juice.js): only drawing, the fight itself is not changed ----------
  const juice = VALPFx.create();
  const offline = () => mode === 'cpu' || mode === 'watch';
  function feel(e) {
    const mine = e.side === mySide;               // I was the one who got hit
    if (e.kind === 'block') {
      juice.burst(e.x, e.y, 'parry');
      juice.sparks(e.x, e.y, { n: 6, colors: ['#7ad3ff', '#ffffff'], speed: 120, life: 0.25, size: 2 });
      if (offline()) juice.hitstop(0.03);
      return;
    }
    const big = e.dmg >= 8;
    if (e.kind === 'flame') juice.sparks(e.x, e.y, { n: 12, colors: ['#ff4f9a', '#ff9ccb', '#ffffff'], speed: 170, life: 0.4 });
    else juice.burst(e.x, e.y, big ? 'heavy' : 'small');
    if (e.kind !== 'flame') juice.sparks(e.x, e.y, { n: big ? 14 : 8, colors: ['#ffd166', '#ffffff', '#ff8a5c'], speed: big ? 230 : 160, life: big ? 0.45 : 0.32 });
    if (e.dmg) juice.text(e.x, e.y - 14, e.dmg, { color: big ? '#ff8a5c' : '#ffd166', size: big ? 18 : 13, life: 0.7 });
    if (e.c) { juice.text(e.x, e.y - 40, T('counter'), { color: '#ff5d73', size: 16, life: 0.8 }); juice.burst(e.x, e.y, 'counter'); }
    if (e.tw) { juice.text(e.x, e.y - 40, T('throwTxt'), { color: '#7ad3ff', size: 16, life: 0.8 }); juice.dust(e.x, GROUND, { n: 8, speed: 90 }); }
    else if (e.kd && !e.ko) juice.dust(e.x, GROUND, { n: 6, speed: 80 });
    if (e.n >= 2 && game) game.comboShow = { side: 1 - e.side, n: e.n, t: 70 };
    if (offline()) juice.hitstop(big ? 0.09 : 0.05);
    if (mine) { juice.flash('#ff3b3b', 0.12, 0.18); VALPTouch.buzz(big ? 40 : 20); }
    if (e.ko) {                                    // the finishing blow: slow motion, a zoom, a white flash
      juice.flash('#ffffff', 0.25, 0.7);
      juice.zoom(0.08, 1.1, e.x, e.y);
      juice.burst(e.x, e.y, 'counter');
      juice.sparks(e.x, e.y, { n: 24, colors: ['#ffd166', '#ffffff', '#ff6b6b'], speed: 280, life: 0.7 });
      juice.dust(e.x, GROUND, { n: 10, speed: 110 });
      if (offline()) { juice.hitstop(0.18); juice.slowmo(0.3, 1.0); }
      VALPTouch.buzz(80);
    }
  }

  function render() {
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.imageSmoothingEnabled = false;
    const g = game;
    const sh = g && g.shake && !(window.VALPAccess && VALPAccess.calm()) ? (g.shake % 2 ? 1 : -1) * Math.ceil(g.shake / 2) : 0;   // no shake with ⚙️ less shaking
    ctx.translate(sh, 0);
    juice.camera(ctx, W, H);
    ctx.drawImage(bg, 0, 0);
    if (!g) return;
    for (const e of g.fx) if (!e.seen) { e.seen = true; feel(e); }
    // the one attacking is drawn on top
    const order = [...g.f].sort((a, b) => (a.state === 'attack') - (b.state === 'attack'));
    order.forEach(f => drawFighter(f, g));
    g.shots.forEach(drawShot);
    g.fx.forEach(drawFx);
    juice.drawWorld(ctx);
    ctx.setTransform(k, 0, 0, k, 0, 0);
    juice.drawScreen(ctx, W, H);
    drawHud(g);
    if (g.comboShow && g.comboShow.t > 0) {        // "3 HITS" on the attacker's side of the screen
      const c = g.comboShow; c.t--;
      const pop = c.t > 62 ? 1 + (c.t - 62) * 0.06 : 1;
      ctx.save(); ctx.globalAlpha = Math.min(1, c.t / 15);
      text(T('hits').replace('{n}', c.n), c.side === 0 ? 120 : W - 120, 96, Math.round(22 * pop), c.n >= 4 ? '#ff8a5c' : '#ffd166');
      ctx.restore();
    }
    if (g.banner) text(g.banner === 'round' ? `${T('round')} ${g.round}` : T(g.banner), W / 2, H / 2 - 50, 40, g.banner === 'fight' ? '#ff8a7a' : g.banner === 'perfect' ? '#7af0c0' : '#ffd166');
    if (g.phase === 'roundEnd' && g.timer < 100) {
      const w = g.roundWinner;
      text(w < 0 ? T('draw') : `${names[w]} WINS`, W / 2, H / 2 - 6, 18, '#ffffff');
    }
  }

  // ---------- input ----------
  const keys = {};
  const touch = { l: 0, r: 0, u: 0, d: 0, p: 0, k: 0, g: 0, s: 0 };
  addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; if (e.key.startsWith('Arrow') || e.key === ' ') e.preventDefault(); });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  addEventListener('blur', () => { for (const x in keys) keys[x] = false; });
  const any = (...ks) => ks.some(x => keys[x]);
  // phones: one joystick instead of four arrow buttons (push up = jump, down = crouch)
  const stick = $('stick') ? VALPTouch.stick($('stick')) : { x: 0, y: 0, on: false };
  function localInput() {
    // arrows move / jump / crouch; A punch, S kick, D special; hold Shift to guard
    const sx = stick.on ? stick.x : 0, sy = stick.on ? stick.y : 0;
    return {
      l: any('arrowleft') || !!touch.l || sx < -0.35, r: any('arrowright') || !!touch.r || sx > 0.35,
      u: any('arrowup') || !!touch.u || sy < -0.55, d: any('arrowdown') || !!touch.d || sy > 0.6,
      p: any('a') || !!touch.p, k: any('s') || !!touch.k,
      g: any('shift') || !!touch.g, s: any('d') || !!touch.s, t: any('f')
    };
  }
  const isTouch = VALPTouch.isTouch;
  VALPTouch.bindButtons('#pad button', touch);
  // the action buttons say what they do, in the chosen language
  const PAD_NAMES = { en: { g: 'guard', s: 'special', p: 'punch', k: 'kick' }, ko: { g: '막기', s: '필살기', p: '펀치', k: '킥' }, vi: { g: 'đỡ', s: 'chiêu', p: 'đấm', k: 'đá' } };
  function padLabels() {
    document.querySelectorAll('#pad button[data-k]').forEach(b => {
      b.innerHTML = `${{ g: 'G', s: 'SP', p: 'P', k: 'K' }[b.dataset.k]}<small>${(PAD_NAMES[lang] || PAD_NAMES.en)[b.dataset.k]}</small>`;
    });
  }
  // every match starts with "Get ready!" and 3 seconds (nothing moves until GO)
  let holdUntil = 0;
  const held = () => performance.now() < holdUntil;
  function readyGo() {
    holdUntil = performance.now() + 3000;
    if (game && game.phase === 'intro') game.timer = 40;   // the countdown replaces "ROUND 1": only a short "FIGHT!" after GO
    VALPTouch.countdown([isTouch
      ? { en: 'Stick: move · up = jump · down = crouch', ko: '조이스틱: 이동 · 위 = 점프 · 아래 = 앉기', vi: 'Cần điều khiển: di chuyển · lên = nhảy · xuống = ngồi' }
      : { en: 'Arrows: move / jump / crouch', ko: '방향키: 이동 / 점프 / 앉기', vi: 'Phím mũi tên: di chuyển / nhảy / ngồi' },
    isTouch ? { en: 'P punch · K kick · G guard · SP special', ko: 'P 펀치 · K 킥 · G 막기 · SP 필살기', vi: 'P đấm · K đá · G đỡ · SP tuyệt chiêu' }
      : { en: 'A punch · S kick · D special · Shift guard', ko: 'A 펀치 · S 킥 · D 필살기 · Shift 막기', vi: 'A đấm · S đá · D tuyệt chiêu · Shift đỡ' },
    isTouch ? { en: 'P+K together = throw · hold back = guard', ko: 'P+K 동시에 = 잡기 · 뒤로 누르기 = 막기', vi: 'P+K cùng lúc = vật · giữ lùi = đỡ' }
      : { en: 'A+S (or F) = throw · hold back = guard', ko: 'A+S (또는 F) = 잡기 · 뒤로 누르기 = 막기', vi: 'A+S (hoặc F) = vật · giữ lùi = đỡ' }]);
  }

  // ---------- match flow ----------
  let game = null, mode = 'menu', mySide = 0, names = ['', ''], ais = [null, null], level = 'normal';
  function startCpu(lv, pickId) {
    level = lv;
    const others = Object.keys(FIGHTERS).filter(id => id !== (FIGHTERS[myFighter].tint || myFighter));
    const cpuId = pickId || (others.length ? others[Math.floor(Math.random() * others.length)] : myFighter);
    if (!pickId) ladder = null;
    mySide = 0;
    names = [myName, `${fname(cpuId)} (${T('cpu')})`];
    game = newGame([myFighter, cpuId]);
    ais = [null, newAI(lv)];
    mode = 'cpu';
    $('menu').hidden = true; $('result').hidden = true; $('topbar').hidden = false; $('pad').hidden = !isTouch;
    readyGo();
  }
  // ?demo=watch : two CPUs fight each other (for testing)
  function startWatch() {
    const q = new URLSearchParams(location.search);        // ?a=&b= pick the two fighters (testing)
    const all = Object.keys(FIGHTERS).filter(id => !FIGHTERS[id].tint), a = FIGHTERS[q.get('a')] ? q.get('a') : all[Math.floor(Math.random() * all.length)];
    const rest = all.filter(id => id !== a), b = FIGHTERS[q.get('b')] ? q.get('b') : rest[Math.floor(Math.random() * rest.length)];
    names = [`${fname(a)} (${T('cpu')})`, `${fname(b)} (${T('cpu')})`];
    game = newGame([a, b]); ais = [newAI('hard'), newAI('hard')]; mySide = -1; mode = 'watch';
    $('menu').hidden = true;
  }
  const online = () => mode === 'host' || mode === 'guest';
  function toMenu() {
    if (online()) leaveRoom(true);
    mode = 'menu'; game = null; started = false; myRoomId = null; VALPTouch.stopCountdown();
    $('menu').hidden = false; $('result').hidden = true; $('wait').hidden = true; $('topbar').hidden = true; $('pad').hidden = true;
    trackLobby(); renderLobby(); showRecords();
  }
  // ✕ in the corner of every screen: back to town (asks first during a fight)
  VALPTouch.exitButton({
    ask: () => !!(game && (mode === 'cpu' || online()) && game.phase !== 'over' && $('result').hidden),
    onExit: () => { if (online()) leaveRoom(true); }
  });
  document.querySelectorAll('[data-ai]').forEach(b => b.addEventListener('click', () => { startCpu(b.dataset.ai); trackLobby(); }));
  $('againBtn').addEventListener('click', () => { if (ladder) startLadder(); else startCpu(level); });
  $('nextBtn').addEventListener('click', () => { if (ladder) { ladder.stage++; ladderFight(); } });
  $('ladderBtn').addEventListener('click', () => { startLadder(); trackLobby(); });

  // ---------- challenge mode: every other fighter in a row, easy -> normal -> hard ----------
  let ladder = null;
  const BEST_KEY = 'valp_best_arena', WINS_KEY = 'valp_arena_wins';
  const readNum = key => { try { return +localStorage.getItem(key) || 0; } catch (e) { return 0; } };
  const readWins = () => { try { return Object.assign({ easy: 0, normal: 0, hard: 0 }, JSON.parse(localStorage.getItem(WINS_KEY) || '{}')); } catch (e) { return { easy: 0, normal: 0, hard: 0 }; } };
  function startLadder() {
    const others = Object.keys(FIGHTERS).filter(id => id !== (FIGHTERS[myFighter].tint || myFighter));
    for (let i = others.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [others[i], others[j]] = [others[j], others[i]]; }
    ladder = { order: others, stage: 0 };
    ladderFight();
  }
  const ladderLevel = st => (st < 2 ? 'easy' : st < 5 ? 'normal' : 'hard');
  function ladderFight() {
    const lad = ladder;
    startCpu(ladderLevel(lad.stage), lad.order[lad.stage]);
    ladder = lad;
    names[1] = `${fname(lad.order[lad.stage])} (${fmtT2('ladderStage', lad.stage + 1, lad.order.length)})`;
  }
  const fmtT2 = (key, n, m) => T(key).replace('{n}', n).replace('{m}', m);
  function showRecords() {
    const w = readWins();
    $('winsLine').textContent = T('winsLine').replace('{e}', w.easy).replace('{n}', w.normal).replace('{h}', w.hard);
    $('ladderHint').textContent = fmtT2('ladderHint', readNum(BEST_KEY), Object.keys(FIGHTERS).length - 1);
  }
  $('menuBtn').addEventListener('click', toMenu);
  $('leaveBtn').addEventListener('click', toMenu);

  function showResult(msgKey) {
    const w = game ? game.winner : -1;
    $('resultText').textContent = msgKey ? T(msgKey) : w < 0 ? T('drawGame') : (w === mySide ? T('youWin') : T('youLose'));
    $('againBtn').hidden = mode !== 'cpu';
    $('nextBtn').hidden = true;
    let sub = '';
    const st = game && mySide >= 0 && game.stats.side[mySide];
    if (st && !msgKey) sub = T('statsLine').replace('{h}', st.hits).replace('{c}', st.combo).replace('{t}', st.throws).replace('{k}', st.counters);
    if (mode === 'cpu' && !msgKey && w === mySide) {
      const wins = readWins(); wins[level] = (wins[level] || 0) + 1;
      try { localStorage.setItem(WINS_KEY, JSON.stringify(wins)); } catch (e) { /* private mode */ }
    }
    if (mode === 'cpu' && ladder && !msgKey) {
      const m = ladder.order.length, cleared = ladder.stage + (w === mySide ? 1 : 0);
      const best = readNum(BEST_KEY), isBest = cleared > best;
      if (isBest) try { localStorage.setItem(BEST_KEY, String(cleared)); } catch (e) { /* private mode */ }
      if (w === mySide && cleared < m) {
        $('resultText').textContent = fmtT2('ladderClear', cleared, m);
        sub = T('ladderNext').replace('{f}', fname(ladder.order[cleared])) + '\n' + sub;
        $('nextBtn').hidden = false; $('againBtn').hidden = true;
      } else if (w === mySide) $('resultText').textContent = fmtT2('ladderDone', cleared, m);
      else sub = fmtT2('ladderLost', ladder.stage + 1, m) + '\n' + sub;
      if (isBest) sub = '⭐ ' + T('newBest') + '\n' + sub;
    }
    $('resultSub').textContent = sub;
    $('resultSub').style.whiteSpace = 'pre-line';
    $('result').hidden = false; $('pad').hidden = true;
  }

  // ---------- online 1:1 ----------
  // Everyone on this page shares a lobby (presence). The one who creates a room (host, left side) runs the
  // game; the one who joins (guest, right side) sends button presses and runs the same rules locally between
  // the host's updates, which correct it (20 a second).
  const sb = me && window.VALP ? VALP.sb : null;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtT = (key, n) => T(key).replace('{n}', n);
  const okId = id => (typeof id === 'string' && FIGHTERS[id]) ? id : 'guest_boy';
  const KEYS = ['l', 'r', 'u', 'd', 'p', 'k', 'g', 's', 't'];
  let lobby = null, lobbyReady = false, lobbyNote = '', myRoomId = null, room = null, started = false;
  let hostName = null, oppName = null, joinedAt = 0, sawHost = false, connectTimer = null, startTimer = null, acked = false;
  let remote = {}, latch = {}, hostInp = {}, lastSent = '', lastSentAt = 0, lastStateAt = 0, gotState = false, tick = 0, hostOver = false;

  function trackLobby() {
    if (!lobby || !lobbyReady) return;
    const open = mode === 'host' && myRoomId && !started;
    lobby.track({ name: myName, f: myFighter, room: open ? myRoomId : null, busy: mode !== 'menu' && !open }).catch(() => {});
  }
  function renderLobby() {
    const ul = $('lobbyList');
    if (!sb) { ul.innerHTML = ''; $('lobbyHint').textContent = T('needLogin'); $('createRoom').disabled = true; return; }
    $('createRoom').disabled = mode !== 'menu' || !lobbyReady;
    if (!lobby || !lobbyReady) { $('lobbyHint').textContent = T(lobbyNote || 'connecting'); return; }
    const list = Object.values(lobby.presenceState()).map(a => a[a.length - 1]).filter(x => x && x.name && x.name !== myName);
    const seen = new Set();
    let rooms = 0;
    ul.innerHTML = '';
    list.sort((a, b) => (b.room ? 1 : 0) - (a.room ? 1 : 0)).forEach(x => {
      if (seen.has(x.name)) return; seen.add(x.name);
      const id = okId(x.f), li = document.createElement('li');
      const c = document.createElement('canvas'); c.width = c.height = 64; drawCard(c, id); li.appendChild(c);
      const sp = document.createElement('span');
      sp.innerHTML = `${esc(x.room ? fmtT('roomOf', x.name) : x.name)} · ${esc(fname(id))}<br><i class="hint">${esc(T(x.room ? 'waitingOpp' : x.busy ? 'playing' : 'looking'))}</i>`;
      li.appendChild(sp);
      if (x.room) {
        rooms++;
        const b = document.createElement('button'); b.className = 'btn small gold'; b.type = 'button'; b.textContent = T('join');
        b.disabled = mode !== 'menu';
        b.onclick = () => startOnline('guest', String(x.room), String(x.name));
        li.appendChild(b);
      }
      ul.appendChild(li);
    });
    $('lobbyHint').textContent = T(lobbyNote || (rooms ? 'openRooms' : seen.size ? 'noRooms' : 'nobody'));
  }
  function setupLobby() {
    if (!sb) { renderLobby(); return; }
    lobby = sb.channel('fight-lobby', { config: { presence: { key: myName } } });
    lobby.on('presence', { event: 'sync' }, renderLobby)
      .subscribe(st => {
        if (st === 'SUBSCRIBED') { lobbyReady = true; trackLobby(); renderLobby(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { lobbyNote = 'offline'; renderLobby(); }
      });
  }
  const newRoomId = () => Math.random().toString(36).slice(2, 10);
  $('createRoom').addEventListener('click', () => startOnline('host', newRoomId(), null));
  $('waitCancel').addEventListener('click', toMenu);

  function backToMenu(noteKey) {
    leaveRoom(false);
    toMenu();
    lobbyNote = noteKey || ''; renderLobby();
  }
  function roomPeople() {
    if (!room) return [];
    const seen = new Set();
    return Object.values(room.presenceState()).map(a => a[a.length - 1])
      .filter(x => x && x.name && !seen.has(x.name) && seen.add(x.name))
      .sort((a, b) => (a.name === hostName ? -1 : b.name === hostName ? 1 : (a.t || 0) - (b.t || 0)));
  }
  function startOnline(role, roomId, opp) {
    if (mode !== 'menu' || !sb) return;
    mode = role; started = false; gotState = false; hostOver = false; acked = false; sawHost = false;
    remote = {}; latch = {}; hostInp = {}; tick = 0; lobbyNote = ''; game = null;
    hostName = role === 'host' ? myName : opp; oppName = role === 'host' ? null : opp;
    myRoomId = role === 'host' ? roomId : null; joinedAt = Date.now();
    $('waitText').textContent = role === 'host' ? T('roomOpen') : fmtT('joining', opp);
    $('menu').hidden = true; $('wait').hidden = false;
    room = sb.channel('fight-room-' + roomId, { config: { presence: { key: myName }, broadcast: { self: false } } });
    const r = room;
    r.on('presence', { event: 'sync' }, () => { if (r === room) onRoomPresence(); })
      .on('presence', { event: 'leave' }, ({ key }) => {
        if (r !== room || !started || !game || game.phase === 'over') return;
        if (!Object.keys(r.presenceState()).includes(key)) playerLeft(key);
      })
      .on('broadcast', { event: 'start' }, ({ payload }) => { if (r === room && mode === 'guest' && !started) guestBegin(payload); })
      .on('broadcast', { event: 'input' }, ({ payload }) => { if (r === room && mode === 'host' && started && payload) takeInput(payload); })
      .on('broadcast', { event: 'state' }, ({ payload }) => { if (r === room && mode === 'guest' && started) applyState(payload); })
      .on('broadcast', { event: 'bye' }, ({ payload }) => { if (r === room && started && game && game.phase !== 'over') playerLeft(payload && payload.n); })
      .subscribe(st => {
        if (r !== room) return;
        if (st === 'SUBSCRIBED') r.track({ name: myName, f: myFighter, t: joinedAt });
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') backToMenu('cantConnect');
      });
    trackLobby();
    if (role === 'guest') connectTimer = setTimeout(() => { if (!started && mode === 'guest' && !sawHost) backToMenu('cantJoin'); }, 12000);
  }
  function onRoomPresence() {
    const people = roomPeople();
    if (people.some(x => x.name === hostName)) sawHost = true;
    if (started) return;
    if (mode === 'host') { if (people.length >= 2) hostBegin(); }
    else if (mode === 'guest' && sawHost && !people.some(x => x.name === hostName)) backToMenu('roomClosed');
  }
  function hostBegin() {
    if (started || mode !== 'host' || !room) return;
    const opp = roomPeople().find(x => x.name !== myName);
    if (!opp) return;
    const seats = [{ n: myName, f: myFighter }, { n: String(opp.name), f: okId(opp.f) }];
    beginMatch(seats, 0);
    // tell the guest to start (repeated until the guest's first button message arrives)
    const tell = () => { if (room && mode === 'host') room.send({ type: 'broadcast', event: 'start', payload: { seats } }); };
    tell();
    let n = 0;
    clearInterval(startTimer);
    startTimer = setInterval(() => { if (acked || ++n > 25 || !room) clearInterval(startTimer); else tell(); }, 400);
  }
  function guestBegin(p) {
    const seats = p && p.seats;
    if (!Array.isArray(seats) || seats.length !== 2 || !seats[0] || !seats[1]) return;
    if (seats[1].n !== myName) { backToMenu('roomFull'); return; }
    beginMatch(seats, 1);
  }
  function beginMatch(seats, side) {
    started = true; clearTimeout(connectTimer);
    mySide = side; oppName = String(seats[1 - side].n);
    names = seats.map(s => String(s.n));
    game = newGame(seats.map(s => okId(s.f)));
    ais = [null, null];
    lastStateAt = performance.now();
    $('wait').hidden = true; $('menu').hidden = true; $('result').hidden = true; $('topbar').hidden = false; $('pad').hidden = !isTouch;
    readyGo();
    trackLobby();
  }
  function leaveRoom(sayBye) {
    clearTimeout(connectTimer); clearInterval(startTimer);
    if (!room) return;
    const r = room; room = null;
    if (sayBye) r.send({ type: 'broadcast', event: 'bye', payload: { n: myName } }).catch(() => {});
    setTimeout(() => sb.removeChannel(r), 300);
  }
  function playerLeft(name) { if (name && name === oppName) opponentLeft('oppLeft'); }
  function opponentLeft(key) {
    leaveRoom(false);
    if (!online()) return;
    if (game) game.phase = 'over';
    hostOver = true;
    showResult(key);
  }
  // the host remembers a quick press even if it was let go before the next game step
  function takeInput(p) {
    acked = true;
    const inp = {};
    for (const k of KEYS) { inp[k] = !!p[k]; if (inp[k] && !remote[k]) latch[k] = true; }
    remote = inp;
  }
  function remoteInput() { const inp = { ...remote }; for (const k in latch) inp[k] = true; latch = {}; return inp; }

  const r1 = v => Math.round(v * 10) / 10;
  function packState(g, hi) {
    return {
      f: g.f.map(f => [r1(f.x), r1(f.y), r1(f.vx), r1(f.vy), f.dir, f.hp, f.state, f.move, f.t, f.hit ? 1 : 0, f.stun, f.guardKind, f.cd, f.airUsed ? 1 : 0, f.shots, f.shotT, f.chain, f.downT, f.combo, f.back ? 1 : 0]),
      s: g.shots.map(s => [s.owner, s.kind, r1(s.x), r1(s.y), r1(s.vx), r1(s.vy || 0), s.life, r1(s.spin || 0), s.t || 0]),
      fx: g.fx.filter(e => e.t < 3).map(e => [e.kind, Math.round(e.x), Math.round(e.y), e.dmg || 0, e.side ?? -1, e.ko ? 1 : 0, e.n || 0, e.c || 0, e.tw || 0, e.kd || 0]),
      ph: g.phase, tm: g.timer, c: g.clock, b: g.banner, w: g.wins, rd: g.round, wn: g.winner, rw: g.roundWinner, sh: g.shake, i: hi
    };
  }
  function applyState(s) {
    const g = game;
    if (!g || !s || !Array.isArray(s.f) || s.f.length !== 2 || !Array.isArray(s.s)) return;
    gotState = true; lastStateAt = performance.now();
    s.f.forEach((a, i) => {
      const f = g.f[i];
      if (!Array.isArray(a) || a.length < 16) return;
      const ox = (f.ox || 0) + f.x - a[0], oy = (f.oy || 0) + f.y - a[1];
      [f.x, f.y, f.vx, f.vy, f.dir, f.hp, f.state, f.move, f.t, f.hit, f.stun, f.guardKind, f.cd, f.airUsed, f.shots, f.shotT] = a;
      f.hit = !!f.hit; f.airUsed = !!f.airUsed;
      if (a.length >= 20) { f.chain = +a[16] || 0; f.downT = +a[17] || 0; f.combo = +a[18] || 0; f.back = !!a[19]; }
      if (!['idle', 'walk', 'air', 'crouch', 'guard', 'crouch_guard', 'attack', 'hit', 'block', 'ko', 'win', 'down', 'rise'].includes(f.state)) f.state = 'idle';
      if (f.move && !MOVES[f.move]) { f.move = null; f.state = 'idle'; }
      const far = Math.abs(ox) > 90 || Math.abs(oy) > 90;          // a big jump (a new round): no smoothing
      f.ox = far ? 0 : ox; f.oy = far ? 0 : oy;
    });
    g.shots = s.s.filter(a => Array.isArray(a) && SHOTS[a[1]])
      .map(a => ({ owner: a[0] ? 1 : 0, kind: a[1], x: a[2], y: a[3], vx: a[4], vy: a[5], life: a[6], spin: a[7], t: a[8], r: SHOTS[a[1]].r }));
    // sparks the host made that this screen did not already make
    for (const e of (Array.isArray(s.fx) ? s.fx : [])) {
      if (!Array.isArray(e) || g.fx.some(x => x.t < 10 && Math.abs(x.x - e[1]) < 40 && Math.abs(x.y - e[2]) < 40)) continue;
      g.fx.push({ kind: String(e[0]), x: +e[1] || 0, y: +e[2] || 0, t: 0, dmg: +e[3] || 0, side: e[4] === 0 || e[4] === 1 ? e[4] : -1, ko: !!e[5], n: +e[6] || 0, c: +e[7] || 0, tw: +e[8] || 0, kd: +e[9] || 0 });
    }
    g.phase = s.ph; g.timer = s.tm; g.clock = s.c; g.banner = s.b; g.round = s.rd; g.winner = s.wn; g.roundWinner = s.rw;
    if (Array.isArray(s.w)) g.wins = s.w;
    g.shake = Math.max(g.shake, +s.sh || 0);
    hostInp = {}; for (const k of KEYS) hostInp[k] = !!(s.i && s.i[k]);
    g.f[0].prev = { ...hostInp };          // so the host's held buttons do not count as new presses here
    if (s.ph === 'over') hostOver = true;
  }
  function decayOffsets(g) {
    for (const f of g.f) { f.ox = (f.ox || 0) * 0.75; f.oy = (f.oy || 0) * 0.75; if (Math.abs(f.ox) < 0.2) f.ox = 0; if (Math.abs(f.oy) < 0.2) f.oy = 0; }
  }
  function finishOnline() {
    if (!$('result').hidden) return;
    showResult();
    setTimeout(() => leaveRoom(false), 1500);
  }
  addEventListener('beforeunload', () => { if (room) room.send({ type: 'broadcast', event: 'bye', payload: { n: myName } }); });

  const autoAI = new URLSearchParams(location.search).has('auto') ? newAI('hard') : null;   // ?auto: a CPU plays for me (testing only)
  let last = performance.now(), acc = 0;
  function frame(now) {
    const real = Math.min(250, now - last); last = now;
    juice.update(real / 1000);
    // offline games: a short freeze on a hit, slow motion on a KO (online games keep the normal speed to stay in sync)
    if (offline() && juice.frozen()) { render(); requestAnimationFrame(frame); return; }
    acc += offline() ? real * juice.speed() : real;
    while (acc >= STEP) {
      acc -= STEP;
      if (held() && (mode === 'cpu' || mode === 'host' || mode === 'guest')) {
        // "Get ready!": nothing moves (the guest keeps telling the host it is here)
        if (mode === 'guest' && room && performance.now() - lastSentAt > 150) {
          const mine = localInput(); room.send({ type: 'broadcast', event: 'input', payload: mine }); lastSent = JSON.stringify(mine); lastSentAt = performance.now();
        }
      } else if (game && (mode === 'cpu' || mode === 'watch') && game.phase !== 'over') {
        const inputs = [0, 1].map(i => ais[i] ? aiInput(game, i, ais[i]) : autoAI ? aiInput(game, i, autoAI) : localInput());
        stepGame(game, inputs);
        if (game.phase === 'over') { if (mode === 'cpu') showResult(); else setTimeout(startWatch, 1500); }
      } else if (game && mode === 'host' && started && game.phase !== 'over') {
        const hi = localInput();
        stepGame(game, [hi, remoteInput()]);
        const over = game.phase === 'over';
        if ((++tick % 3 === 0 || over) && room) room.send({ type: 'broadcast', event: 'state', payload: packState(game, hi) });
        if (over) finishOnline();
      } else if (game && mode === 'guest' && started && !hostOver) {
        const mine = localInput(), t = performance.now();
        if (game.phase !== 'over') stepGame(game, [hostInp, mine]);   // guess ahead; the host's next update corrects it
        decayOffsets(game);
        const key = JSON.stringify(mine);
        if (room && (key !== lastSent || t - lastSentAt > 150)) {
          room.send({ type: 'broadcast', event: 'input', payload: mine }); lastSent = key; lastSentAt = t;
        }
        if (t - lastStateAt > (gotState ? 6000 : 12000)) opponentLeft('lostConn');
      }
      if (mode === 'guest' && hostOver && game && game.phase === 'over' && started && $('result').hidden) finishOnline();
    }
    render();
    requestAnimationFrame(frame);
  }
  applyLang();
  const demo = new URLSearchParams(location.search).get('demo');
  if (!demo) setupLobby();
  if (demo === 'watch') startWatch();
  if (demo === 'snap') {       // freeze a CPU-vs-CPU fight after ?n= steps (testing only)
    startWatch(); mode = 'snap';
    const q = new URLSearchParams(location.search), n = +q.get('n') || 1200, until = +q.get('until') || 0;   // until=N: stop when a shot is N steps old
    for (let i = 0; i < n && game.phase !== 'over'; i++) {
      stepGame(game, [0, 1].map(j => aiInput(game, j, ais[j])));
      if (until && game.shots.some(s => s.t === until)) break;
    }
  }
  if (demo === 'net') {        // the online sync without a network: a host game, and a guest copy fed delayed host updates (testing only)
    const ids = ['nezuko523', 'blue_rabbit'], Hg = newGame(ids), A = [newAI('hard'), newAI('hard')];
    game = newGame(ids); mode = 'netsim'; started = true; mySide = 1; names = ['host', 'guest']; $('menu').hidden = true;
    const q = [], steps = +new URLSearchParams(location.search).get('n') || 60 * 200;
    let maxErr = 0, sumErr = 0, nErr = 0, i = 0;
    for (; i < steps && !hostOver; i++) {
      const hi = aiInput(Hg, 0, A[0]), gi = aiInput(Hg, 1, A[1]);
      stepGame(Hg, [hi, gi]);
      if (i % 3 === 0 || Hg.phase === 'over') q.push({ at: i + 6, s: JSON.parse(JSON.stringify(packState(Hg, hi))) });
      if (game.phase !== 'over') stepGame(game, [hostInp, gi]);
      decayOffsets(game);
      while (q.length && q[0].at <= i) {
        applyState(q.shift().s);
        const e = Math.max(...game.f.map((f, j) => Math.hypot(f.x - Hg.f[j].x, f.y - Hg.f[j].y)));
        maxErr = Math.max(maxErr, e); sumErr += e; nErr++;
      }
    }
    console.log('NET ' + JSON.stringify({ steps: i, hostOver, hostWinner: Hg.winner, guestWinner: game.winner, wins: [Hg.wins, game.wins], hp: [Hg.f.map(f => f.hp), game.f.map(f => f.hp)], avgLagErr: Math.round(sumErr / nErr), maxLagErr: Math.round(maxErr) }));
  }
  if (demo === 'sim') {        // run whole CPU-vs-CPU matches at once and print what happened (testing only)
    const ids = Object.keys(FIGHTERS), won = Object.fromEntries(ids.map(id => [id, 0]));
    for (let a = 0; a < ids.length; a++) for (let b = a + 1; b < ids.length; b++) {
      for (let n = 0, reps = +new URLSearchParams(location.search).get('m') || 4; n < reps; n++) {
        const pair = n % 2 ? [ids[b], ids[a]] : [ids[a], ids[b]];
        const lv = new URLSearchParams(location.search).get('lv'), g = newGame(pair), A = [newAI(LEVELS[lv] ? lv : 'normal'), newAI(LEVELS[lv] ? lv : 'normal')];
        let steps = 0;
        while (g.phase !== 'over' && steps < 60 * 60 * 6) { stepGame(g, [0, 1].map(i => aiInput(g, i, A[i]))); steps++; }
        if (g.winner >= 0) won[pair[g.winner]]++;
        console.log('SIM ' + pair.join(' vs ') + ' -> ' + (g.winner < 0 ? 'draw' : pair[g.winner]) + ' ' + JSON.stringify({ wins: g.wins, steps, hits: g.stats.hits, blocks: g.stats.blocks, sp: g.stats.moves.special || 0, th: g.stats.moves.throw || 0, side: g.stats.side }));
      }
    }
    console.log('SIM total match wins ' + JSON.stringify(won));
    startWatch();
  }
  requestAnimationFrame(frame);
})();
