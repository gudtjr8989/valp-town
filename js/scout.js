// VALP Town - Scout Survivor (the arcade machine next to the Tavern)
//   Survive the bug swarm and the human coalition. Weapons fire by themselves; level up to pick new ones.
//   English / Korean / Vietnamese: the shared 🌐 language menu in the top bar (js/lang.js, one choice for the whole site).
(async () => {
  const { esc, rpc } = VALP;
  const $ = id => document.getElementById(id);

  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (!me) { location.replace('login.html'); return; }
  const isGuest = me.is_guest === true;          // guests play, but runs are not saved

  // ================== texts (English / Korean) ==================
  const TEXT = {
    en: {
      title: '🛩️ Scout Survivor',
      intro1: 'Survive the endless <b style="color:#9bd13b">bug swarm</b> and the <b style="color:#4dc3ff">human coalition</b>!',
      intro2: 'Your weapons fire by themselves. Collect XP, level up and pick new weapons.',
      controls: 'Move: <b>WASD / arrows</b> (phone: drag) · Pause: <b>P / Esc</b>',
      best: 'Your best', start: 'Launch (Space)',
      levelUp: '⬆ Level up!', pick: 'Pick an upgrade', newWeapon: 'NEW! weapon', newItem: 'NEW!',
      over: 'Shot down!', survived: 'Survived', record: '🏆 New record!', level: 'Level', kills: 'Kills', again: 'Launch again (Space)',
      paused: 'Paused', resume: 'Resume (P)',
      bossWarn: name => `⚠ ${name} incoming!`, shieldPlus: 'Shield +40', shield: 'Shield', hp: 'HP',
      saving: 'Saving to the leaderboard...', saved: 'Saved to the leaderboard!', saveFail: 'Could not save: ',
      guestRun: 'Guest runs are not saved to the leaderboard.',
      back: '⬅ Back to town', lb: '🏆 Leaderboard',
      stats: (b, n) => `Best: <b>${b}</b> · Runs: <b>${n}</b>`, statsNA: 'Stats unavailable', loading: 'Loading...',
      lbTitle: '🏆 Scout Survivor Leaderboard', tabTime: 'Longest survival', tabKills: 'Most kills', close: 'Close',
      empty: 'No runs yet. Be the first!', loadFail: 'Could not load: ', killsUnit: 'kills', lvShort: 'Lv',
      repair: 'Emergency Repair', repairDesc: 'Heal 50 HP',
      evolve: '★ EVOLUTION', evoNeeds: p => `Lv 5 + ${p} → evolves`, evoReady: 'Ready to evolve! Open a boss chest or pick it on level-up',
      reroll: n => `🎲 Reroll (${n})`, chest: '📦 Treasure chest!', chestUp: name => `${name} +1`, chestEvo: name => `★ ${name}!`,
      elite: 'ELITE', vacuum: '🧲 All gems!', bomb: '💣 BOOM!',
      evRing: '⚠ Surrounded! Break out!', evSquad: '⚠ Fighter squadron!', evRush: '⚠ Brute stampede!',
      dmgTitle: 'Damage by weapon', guide: '📖 Evolutions', guideTitle: '📖 Weapon evolutions',
      guideText: 'Raise a weapon to Lv 5 and own its partner item. Then a boss chest (or a gold level-up card) evolves it.',
      sound: on => on ? '🔊 Sound' : '🔇 Sound',
      tip: 'Tip: bosses come at 2:30, 5:00, 7:30... and drop a 📦 chest.',
      evos: {
        vulcan: ['Dragon Gatling', 'A wide fan of piercing bullets'],
        missile: ['Cluster Swarm', '6 missiles with huge blasts'],
        orbit: ['Guardian Ring', '8 drones that also block enemy shots'],
        pulse: ['Nova', 'Giant shockwave that recharges your shield'],
        lightning: ['Thunder God', 'Every strike chains to 2 more enemies'],
        laser: ['Prism Laser', '3 beams at once'],
        interceptor: ['Wing Squadron', '6 fast interceptors'],
        storm: ['Black Hole', 'Storms that pull enemies in']
      },
      weapons: {
        vulcan: ['Vulcan Cannon', ['Fires bullets at the nearest enemy', 'More damage, faster fire', '+1 bullet', 'More damage, faster fire', '+1 bullet, more damage']],
        missile: ['Homing Missile', ['Missiles chase enemies and explode (area damage)', '+1 missile', 'Bigger explosion damage', '+1 missile, faster reload', '+1 missile, more damage']],
        orbit: ['Orbit Drone', ['Drones circle your ship and hit enemies they touch', '+1 drone', '+1 drone, more damage', '+1 drone, wider circle', '+1 drone, more damage']],
        pulse: ['Shockwave', ['Hits and pushes back nearby enemies', 'Bigger range and damage', 'Bigger range and damage, shorter cooldown', 'Bigger range and damage', 'Much bigger range, more damage']],
        lightning: ['Lightning', ['Strikes random enemies on the screen', '+1 strike', '+1 strike, more damage', '+1 strike, more damage', '+2 strikes, more damage']],
        laser: ['Piercing Laser', ['A laser that pierces every enemy in a line', 'Thicker, more damage', 'Thicker, more damage', 'Thicker, more damage, shorter cooldown', 'Huge laser upgrade']],
        interceptor: ['Interceptor', ['Small attack drones fly around and shoot enemies', '+1 interceptor', 'More damage, faster fire', '+1 interceptor', '+1 interceptor, more damage and fire rate']],
        storm: ['Storm', ['A lightning storm where enemies crowd, damaging over time', 'Bigger range and damage', 'Bigger range, damage and duration', 'Bigger range and damage, shorter cooldown', '2 storms at once, more damage']]
      },
      passives: {
        speed: ['Thrusters', 'Move speed +10%'],
        maxhp: ['Armor Plating', 'Max HP +20, heal 30 HP (HP only heals with upgrades)'],
        shield: ['Shield Boost', 'Max shield +25, shield recharge +25%'],
        magnet: ['Magnet', 'XP pickup range +30%'],
        cooldown: ['Cooling System', 'All weapon cooldowns -8%'],
        damage: ['Firepower', 'All weapon damage +12%']
      },
      bosses: { queen: 'Swarm Queen', cruiser: 'Coalition Cruiser' }
    },
    vi: {
      title: '🛩️ Trinh sát sinh tồn',
      intro1: 'Sống sót trước <b style="color:#9bd13b">bầy bọ</b> bất tận và <b style="color:#4dc3ff">liên quân loài người</b>!',
      intro2: 'Vũ khí tự bắn. Nhặt XP, lên cấp và chọn vũ khí mới.',
      controls: 'Di chuyển: <b>WASD / mũi tên</b> (điện thoại: kéo) · Tạm dừng: <b>P / Esc</b>',
      best: 'Kỷ lục của bạn', start: 'Cất cánh (Space)',
      levelUp: '⬆ Lên cấp!', pick: 'Chọn một nâng cấp', newWeapon: 'MỚI! vũ khí', newItem: 'MỚI!',
      over: 'Bị bắn hạ!', survived: 'Sống sót', record: '🏆 Kỷ lục mới!', level: 'Cấp', kills: 'Hạ gục', again: 'Cất cánh lại (Space)',
      paused: 'Tạm dừng', resume: 'Tiếp tục (P)',
      bossWarn: name => `⚠ ${name} đang tới!`, shieldPlus: 'Khiên +40', shield: 'Khiên', hp: 'Máu',
      saving: 'Đang lưu vào bảng xếp hạng...', saved: 'Đã lưu vào bảng xếp hạng!', saveFail: 'Không lưu được: ',
      guestRun: 'Lượt chơi của khách không được lưu vào bảng xếp hạng.',
      back: '⬅ Về thị trấn', lb: '🏆 Bảng xếp hạng',
      stats: (b, n) => `Kỷ lục: <b>${b}</b> · Lượt chơi: <b>${n}</b>`, statsNA: 'Không có số liệu', loading: 'Đang tải...',
      lbTitle: '🏆 Bảng xếp hạng Trinh sát sinh tồn', tabTime: 'Sống lâu nhất', tabKills: 'Hạ nhiều nhất', close: 'Đóng',
      empty: 'Chưa có lượt nào. Hãy là người đầu tiên!', loadFail: 'Không tải được: ', killsUnit: 'hạ', lvShort: 'Cấp',
      repair: 'Sửa khẩn cấp', repairDesc: 'Hồi 50 máu',
      evolve: '★ TIẾN HÓA', evoNeeds: p => `Cấp 5 + ${p} → tiến hóa`, evoReady: 'Sẵn sàng tiến hóa! Mở rương trùm hoặc chọn nó khi lên cấp',
      reroll: n => `🎲 Đổi lại (${n})`, chest: '📦 Rương báu!', chestUp: name => `${name} +1`, chestEvo: name => `★ ${name}!`,
      elite: 'TINH ANH', vacuum: '🧲 Hút hết ngọc!', bomb: '💣 BÙM!',
      evRing: '⚠ Bị bao vây! Phá vòng vây!', evSquad: '⚠ Phi đội chiến đấu!', evRush: '⚠ Đàn khổng lồ lao tới!',
      dmgTitle: 'Sát thương theo vũ khí', guide: '📖 Tiến hóa', guideTitle: '📖 Tiến hóa vũ khí',
      guideText: 'Nâng một vũ khí lên cấp 5 và có món đồ đi kèm. Sau đó rương trùm (hoặc thẻ lên cấp vàng) sẽ tiến hóa nó.',
      sound: on => on ? '🔊 Âm thanh' : '🔇 Âm thanh',
      tip: 'Mẹo: trùm xuất hiện lúc 2:30, 5:00, 7:30... và rơi ra 📦 rương.',
      evos: {
        vulcan: ['Súng máy Rồng', 'Một quạt đạn xuyên rộng'],
        missile: ['Bầy tên lửa chùm', '6 tên lửa nổ cực lớn'],
        orbit: ['Vòng hộ vệ', '8 drone, chặn cả đạn của địch'],
        pulse: ['Siêu tân tinh', 'Sóng xung kích khổng lồ, nạp lại khiên'],
        lightning: ['Thần sấm', 'Mỗi tia sét lan sang thêm 2 kẻ địch'],
        laser: ['Laser lăng kính', '3 tia cùng lúc'],
        interceptor: ['Phi đội cánh', '6 máy bay đánh chặn nhanh'],
        storm: ['Hố đen', 'Bão hút kẻ địch vào trong']
      },
      weapons: {
        vulcan: ['Pháo Vulcan', ['Bắn đạn vào kẻ địch gần nhất', 'Mạnh hơn, bắn nhanh hơn', '+1 viên đạn', 'Mạnh hơn, bắn nhanh hơn', '+1 viên đạn, mạnh hơn']],
        missile: ['Tên lửa đuổi', ['Tên lửa đuổi theo kẻ địch và phát nổ (sát thương vùng)', '+1 tên lửa', 'Vụ nổ mạnh hơn', '+1 tên lửa, nạp nhanh hơn', '+1 tên lửa, mạnh hơn']],
        orbit: ['Drone quỹ đạo', ['Drone bay vòng quanh máy bay và đánh kẻ địch chạm phải', '+1 drone', '+1 drone, mạnh hơn', '+1 drone, vòng rộng hơn', '+1 drone, mạnh hơn']],
        pulse: ['Sóng xung kích', ['Đánh và đẩy lùi kẻ địch ở gần', 'Tầm và sát thương lớn hơn', 'Tầm và sát thương lớn hơn, hồi chiêu ngắn hơn', 'Tầm và sát thương lớn hơn', 'Tầm lớn hơn nhiều, mạnh hơn']],
        lightning: ['Tia sét', ['Đánh ngẫu nhiên kẻ địch trên màn hình', '+1 tia', '+1 tia, mạnh hơn', '+1 tia, mạnh hơn', '+2 tia, mạnh hơn']],
        laser: ['Laser xuyên', ['Tia laser xuyên qua mọi kẻ địch trên một đường', 'To hơn, mạnh hơn', 'To hơn, mạnh hơn', 'To hơn, mạnh hơn, hồi chiêu ngắn hơn', 'Laser nâng cấp cực mạnh']],
        interceptor: ['Máy bay đánh chặn', ['Drone tấn công nhỏ bay quanh và bắn kẻ địch', '+1 máy bay', 'Mạnh hơn, bắn nhanh hơn', '+1 máy bay', '+1 máy bay, mạnh và bắn nhanh hơn']],
        storm: ['Bão', ['Bão sét ở nơi kẻ địch tụ tập, gây sát thương theo thời gian', 'Tầm và sát thương lớn hơn', 'Tầm, sát thương và thời gian lớn hơn', 'Tầm và sát thương lớn hơn, hồi chiêu ngắn hơn', '2 cơn bão cùng lúc, mạnh hơn']]
      },
      passives: {
        speed: ['Động cơ đẩy', 'Tốc độ di chuyển +10%'],
        maxhp: ['Giáp tấm', 'Máu tối đa +20, hồi 30 máu (máu chỉ hồi khi nâng cấp)'],
        shield: ['Tăng khiên', 'Khiên tối đa +25, hồi khiên +25%'],
        magnet: ['Nam châm', 'Tầm hút XP +30%'],
        cooldown: ['Hệ thống làm mát', 'Hồi chiêu mọi vũ khí -8%'],
        damage: ['Hỏa lực', 'Sát thương mọi vũ khí +12%']
      },
      bosses: { queen: 'Nữ hoàng bầy bọ', cruiser: 'Tuần dương hạm liên quân' }
    },
    ko: {
      title: '🛩️ 스카웃 서바이버',
      intro1: '끝없이 몰려오는 <b style="color:#9bd13b">벌레 군체</b>와 <b style="color:#4dc3ff">인간 연합군</b>에게서 살아남으세요!',
      intro2: '무기는 자동으로 발사됩니다. 경험치를 모아 레벨업하면 새 무기를 얻어요.',
      controls: '이동: <b>WASD / 방향키</b> (모바일: 드래그) · 일시정지: <b>P / Esc</b>',
      best: '최고 기록', start: '출격 (Space)',
      levelUp: '⬆ 레벨 업!', pick: '강화할 항목을 고르세요', newWeapon: 'NEW! 새 무기', newItem: 'NEW!',
      over: '격추당했습니다!', survived: '생존 시간', record: '🏆 신기록!', level: '레벨', kills: '격추 수', again: '다시 출격 (Space)',
      paused: '일시정지', resume: '계속하기 (P)',
      bossWarn: name => `⚠ ${name} 출현!`, shieldPlus: '쉴드 +40', shield: '쉴드', hp: '체력',
      saving: '순위표에 저장하는 중...', saved: '순위표에 저장했어요!', saveFail: '저장하지 못했어요: ',
      guestRun: '게스트 기록은 순위표에 저장되지 않아요.',
      back: '⬅ 마을로 돌아가기', lb: '🏆 순위표',
      stats: (b, n) => `최고: <b>${b}</b> · 플레이: <b>${n}</b>회`, statsNA: '기록을 불러오지 못했어요', loading: '불러오는 중...',
      lbTitle: '🏆 스카웃 서바이버 순위표', tabTime: '최장 생존', tabKills: '최다 격추', close: '닫기',
      empty: '아직 기록이 없어요. 첫 번째 주인공이 되어 보세요!', loadFail: '불러오지 못했어요: ', killsUnit: '격추', lvShort: 'Lv',
      repair: '긴급 수리', repairDesc: '체력 50 회복',
      evolve: '★ 진화', evoNeeds: p => `Lv 5 + ${p} → 진화`, evoReady: '진화 준비 완료! 보스 상자를 열거나 레벨업에서 고르세요',
      reroll: n => `🎲 다시 뽑기 (${n})`, chest: '📦 보물 상자!', chestUp: name => `${name} +1`, chestEvo: name => `★ ${name}!`,
      elite: '정예', vacuum: '🧲 보석 전부 흡수!', bomb: '💣 쾅!',
      evRing: '⚠ 포위당했다! 뚫고 나가세요!', evSquad: '⚠ 전투기 편대 출현!', evRush: '⚠ 거대 벌레 돌진!',
      dmgTitle: '무기별 피해량', guide: '📖 진화 도감', guideTitle: '📖 무기 진화',
      guideText: '무기를 Lv 5까지 올리고 짝꿍 아이템을 갖고 있으면, 보스 상자(또는 금색 레벨업 카드)로 진화해요.',
      sound: on => on ? '🔊 소리' : '🔇 소리',
      tip: '팁: 보스는 2:30, 5:00, 7:30...에 나오고 📦 상자를 떨어뜨려요.',
      evos: {
        vulcan: ['드래곤 개틀링', '관통하는 탄환을 부채꼴로 난사'],
        missile: ['클러스터 스웜', '미사일 6발, 거대한 폭발'],
        orbit: ['수호 링', '드론 8기, 적 탄환까지 막아냄'],
        pulse: ['노바', '거대한 충격파, 맞힐 때마다 쉴드 충전'],
        lightning: ['뇌신', '낙뢰가 주변 적 2명에게 연쇄'],
        laser: ['프리즘 레이저', '레이저 3줄 동시 발사'],
        interceptor: ['윙 편대', '빠른 인터셉터 6기'],
        storm: ['블랙홀', '적을 빨아들이는 폭풍']
      },
      weapons: {
        vulcan: ['기관포', ['가장 가까운 적에게 탄환을 자동 발사', '피해량 증가, 연사 속도 증가', '탄환 +1', '피해량 증가, 연사 속도 증가', '탄환 +1, 피해량 증가']],
        missile: ['유도 미사일', ['적을 추적해 폭발하는 미사일 (범위 피해)', '미사일 +1', '폭발 피해 증가', '미사일 +1, 재장전 단축', '미사일 +1, 피해 증가']],
        orbit: ['궤도 드론', ['기체 주위를 돌며 닿은 적을 공격', '드론 +1', '드론 +1, 피해 증가', '드론 +1, 회전 반경 증가', '드론 +1, 피해 증가']],
        pulse: ['충격파', ['주변 적에게 피해를 주고 밀쳐냄', '범위·피해 증가', '범위·피해 증가, 쿨타임 단축', '범위·피해 증가', '범위 크게 증가, 피해 증가']],
        lightning: ['번개', ['화면 안의 무작위 적에게 낙뢰', '낙뢰 +1', '낙뢰 +1, 피해 증가', '낙뢰 +1, 피해 증가', '낙뢰 +2, 피해 증가']],
        laser: ['관통 레이저', ['일직선의 모든 적을 관통하는 레이저', '두께·피해 증가', '두께·피해 증가', '두께·피해 증가, 쿨타임 단축', '레이저 대폭 강화']],
        interceptor: ['인터셉터', ['맵을 날아다니며 적을 공격하는 소형 드론 공격기', '인터셉터 +1', '피해량 증가, 연사 속도 증가', '인터셉터 +1', '인터셉터 +1, 피해·연사 증가']],
        storm: ['스톰', ['적이 몰린 곳에 번개 폭풍을 일으켜 지속 피해', '범위·피해 증가', '범위·피해·지속시간 증가', '범위·피해 증가, 쿨타임 단축', '스톰 2개 동시 생성, 피해 증가']]
      },
      passives: {
        speed: ['추진기', '이동 속도 +10%'],
        maxhp: ['장갑판', '최대 체력 +20, 체력 30 회복 (체력은 업그레이드로만 회복)'],
        shield: ['쉴드 강화', '최대 쉴드 +25, 쉴드 회복 속도 +25%'],
        magnet: ['자석', '경험치 흡수 범위 +30%'],
        cooldown: ['냉각 장치', '모든 무기 쿨타임 -8%'],
        damage: ['화력 강화', '모든 무기 피해 +12%']
      },
      bosses: { queen: '군체 여왕', cruiser: '연합 순양함' }
    }
  };
  // the language comes from the shared 🌐 menu (js/lang.js): English / 한국어 / Tiếng Việt for the whole site
  let lang = window.VALPLang ? VALPLang.get() : 'en';
  if (!TEXT[lang]) lang = 'en';
  const L = () => TEXT[lang];

  // ================== setup ==================
  const canvas = $('game');
  const ctx = canvas.getContext('2d');
  const overlay = $('sv-overlay');
  const panel = $('sv-panel');
  const FONT = 'Galmuri11, system-ui, "Malgun Gothic", sans-serif';
  // W, H = the game world (logical px). On small screens the world is zoomed out so a phone sees as much
  // sky as a small laptop (the shorter side is at least 560 world px). SW, SH = the real screen in CSS px.
  let W, H, SW, SH, DPR = 1, VS = 1;
  function resize() {
    SW = innerWidth; SH = innerHeight; DPR = Math.min(2, devicePixelRatio || 1);
    VS = Math.min(1, Math.min(SW, SH) / 560);
    W = SW / VS; H = SH / VS;
    canvas.width = Math.round(SW * DPR); canvas.height = Math.round(SH * DPR);
    canvas.style.width = SW + 'px'; canvas.style.height = SH + 'px';
  }
  addEventListener('resize', resize);
  resize();

  // ================== sound (made in code with Web Audio, no files) ==================
  const MUTE_KEY = 'valp_scout_mute';
  let muted = false, actx = null, master = null;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (e) { /* ignore */ }
  function unlockAudio() {
    if (muted) return;
    try {
      if (!actx) {
        actx = new (window.AudioContext || window.webkitAudioContext)();
        master = actx.createGain(); master.gain.value = 0.5; master.connect(actx.destination);
      }
      if (actx.state === 'suspended') actx.resume();
    } catch (e) { actx = null; }
  }
  function tone(f0, f1, dur, type = 'square', vol = 0.05, delay = 0) {
    if (muted || !actx) return;
    const t = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, vol = 0.08, hp = 400, delay = 0) {
    if (muted || !actx) return;
    const t = actx.currentTime + delay, n = Math.floor(actx.sampleRate * dur);
    const buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
    src.buffer = buf; f.type = 'highpass'; f.frequency.value = hp; g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(master); src.start(t);
  }
  // each sound has a minimum gap, so 200 kills a second never turn into noise
  const GAP = { shoot: .09, hit: .05, die: .05, gem: .045, missile: .2, zap: .15, laser: .2, pulse: .2, storm: .3, boom: .08 };
  const lastSfx = {};
  let gemPitch = 0, gemT = 0;
  function sfx(k) {
    if (muted || !actx) return;
    const now = performance.now() / 1000;
    if (GAP[k] && now - (lastSfx[k] || 0) < GAP[k]) return;
    lastSfx[k] = now;
    switch (k) {
      case 'shoot': tone(880, 660, .04, 'square', .012); break;
      case 'hit': tone(300, 180, .04, 'square', .015); break;
      case 'die': tone(420, 90, .09, 'square', .03); noise(.06, .03, 1200); break;
      case 'bigdie': tone(220, 50, .35, 'sawtooth', .06); noise(.3, .08, 300); break;
      case 'bossdie': tone(160, 30, 1.0, 'sawtooth', .09); noise(.9, .12, 150); [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .18, 'square', .04, .5 + i * .1)); break;
      case 'gem':                                    // pickups climb in pitch while you keep collecting
        gemPitch = now - gemT < 0.5 ? Math.min(gemPitch + 1, 14) : 0; gemT = now;
        tone(880 * Math.pow(2, gemPitch / 24), 1320 * Math.pow(2, gemPitch / 24), .06, 'triangle', .025); break;
      case 'missile': noise(.12, .025, 2000); break;
      case 'boom': noise(.18, .06, 200); tone(120, 50, .18, 'sine', .06); break;
      case 'zap': noise(.08, .05, 3000); tone(1600, 400, .1, 'sawtooth', .02); break;
      case 'laser': tone(1400, 300, .22, 'sawtooth', .03); break;
      case 'pulse': tone(200, 600, .2, 'sine', .05); break;
      case 'storm': noise(.4, .03, 800); break;
      case 'shield': tone(660, 990, .12, 'sine', .05); break;
      case 'level': [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .12, 'square', .04, i * .07)); break;
      case 'pick': tone(784, 1175, .1, 'triangle', .05); break;
      case 'reroll': tone(400, 800, .08, 'square', .03); tone(500, 1000, .08, 'square', .03, .08); break;
      case 'evolve': [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f * 1.01, .2, 'square', .045, i * .08)); noise(.5, .04, 2500, .2); break;
      case 'chest': [659, 784, 988, 1319].forEach((f, i) => tone(f, f, .14, 'triangle', .06, i * .09)); break;
      case 'vacuum': tone(300, 1500, .4, 'sine', .05); break;
      case 'bomb': noise(.6, .14, 80); tone(90, 30, .6, 'sine', .12); break;
      case 'hurt': tone(220, 110, .18, 'sawtooth', .07); break;
      case 'shieldhit': tone(900, 500, .1, 'sine', .04); break;
      case 'warn': [0, .25].forEach(d => tone(660, 440, .2, 'square', .05, d)); break;
      case 'boss': [0, .35, .7].forEach(d => { tone(220, 330, .3, 'sawtooth', .06, d); }); break;
      case 'over': [392, 330, 262, 196].forEach((f, i) => tone(f, f * .98, .25, 'triangle', .07, i * .18)); break;
    }
  }

  const rand = (a, b) => Math.random() * (b - a) + a;
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  // ================== weapons / passives (numbers; names come from TEXT) ==================
  const WEAPONS = {
    vulcan:      { icon: '🔫', lv: [{cd:.5,n:1,dmg:10},{cd:.45,n:1,dmg:14},{cd:.42,n:2,dmg:14},{cd:.36,n:2,dmg:18},{cd:.3,n:3,dmg:22}] },
    missile:     { icon: '🚀', lv: [{cd:1.8,n:1,dmg:30},{cd:1.6,n:2,dmg:30},{cd:1.5,n:2,dmg:42},{cd:1.3,n:3,dmg:42},{cd:1.1,n:4,dmg:55}] },
    orbit:       { icon: '🛰️', lv: [{n:2,r:70,dmg:10},{n:3,r:75,dmg:12},{n:4,r:80,dmg:15},{n:5,r:90,dmg:18},{n:6,r:100,dmg:24}] },
    pulse:       { icon: '💥', lv: [{cd:3.2,r:120,dmg:18},{cd:2.9,r:140,dmg:24},{cd:2.6,r:160,dmg:30},{cd:2.3,r:185,dmg:38},{cd:2.0,r:220,dmg:50}] },
    lightning:   { icon: '⚡', lv: [{cd:2.2,n:1,dmg:28},{cd:2.0,n:2,dmg:32},{cd:1.8,n:3,dmg:38},{cd:1.6,n:4,dmg:45},{cd:1.4,n:6,dmg:55}] },
    laser:       { icon: '🔆', lv: [{cd:2.6,w:10,dmg:35},{cd:2.4,w:14,dmg:45},{cd:2.2,w:18,dmg:55},{cd:2.0,w:22,dmg:70},{cd:1.7,w:30,dmg:90}] },
    interceptor: { icon: '🛸', lv: [{n:1,cd:.6,dmg:8},{n:2,cd:.6,dmg:8},{n:2,cd:.5,dmg:11},{n:3,cd:.5,dmg:11},{n:4,cd:.42,dmg:14}] },
    storm:       { icon: '🌩️', lv: [{cd:4.0,r:75,dmg:6,dur:3},{cd:3.8,r:85,dmg:8,dur:3},{cd:3.5,r:95,dmg:10,dur:3.5},{cd:3.2,r:110,dmg:13,dur:3.5},{cd:3.0,r:120,dmg:16,dur:4,n:2}] }
  };
  const PASSIVES = { speed: { icon: '👟' }, maxhp: { icon: '🩹' }, shield: { icon: '🛡️' }, magnet: { icon: '🧲' }, cooldown: { icon: '❄️' }, damage: { icon: '🔥' } };
  const MAX_LV = 5;
  // evolutions: weapon at Lv 5 + its partner item (any level) -> Lv 6 (EVO), from a boss chest or a gold level-up card
  const EVO = {
    vulcan:      { need: 'damage',   icon: '🐉', s: { cd: .16, n: 5, dmg: 24, pierce: 2 } },
    missile:     { need: 'magnet',   icon: '🎆', s: { cd: 1.0, n: 6, dmg: 60, blast: 90 } },
    orbit:       { need: 'shield',   icon: '💠', s: { n: 8, r: 110, dmg: 30, block: true } },
    pulse:       { need: 'maxhp',    icon: '🌟', s: { cd: 1.7, r: 290, dmg: 70, recharge: 6 } },
    lightning:   { need: 'cooldown', icon: '🌩', s: { cd: 1.2, n: 7, dmg: 60, chain: 2 } },
    laser:       { need: 'damage',   icon: '🌈', s: { cd: 1.5, w: 30, dmg: 95, beams: 3 } },
    interceptor: { need: 'speed',    icon: '✈️', s: { n: 6, cd: .3, dmg: 16, fast: true } },
    storm:       { need: 'magnet',   icon: '🕳️', s: { cd: 3.0, r: 130, dmg: 18, dur: 4.5, n: 3, pull: 55 } }
  };
  for (const id in EVO) WEAPONS[id].lv.push(EVO[id].s);
  const canEvolve = id => weapons[id] === MAX_LV && (passives[EVO[id].need] || 0) > 0;
  const wIcon = id => weapons && weapons[id] > MAX_LV ? EVO[id].icon : WEAPONS[id].icon;
  const wName = id => weapons && weapons[id] > MAX_LV ? L().evos[id][0] : L().weapons[id][0];

  // enemies: alien bug swarm + human coalition (original designs)
  // shoot: ranged attack (keep: stops and shoots inside this distance)
  const ENEMY_TYPES = {
    crawler: { race: 'bug', hp: 14,  speed: 125, r: 10, dmg: 8,  xp: 1, color: '#8a4a2f', core: '#c6ff4d' },
    flyer:   { race: 'bug', hp: 24,  speed: 85,  r: 14, dmg: 10, xp: 2, color: '#6b2a5e', core: '#b4ff3d',
               shoot: { cd: 3.0, speed: 210, n: 1, color: '#a6ff3d', dmg: 10, keep: 260 } },
    brute:   { race: 'bug', hp: 120, speed: 42,  r: 22, dmg: 22, xp: 5, color: '#5a3a24', core: '#ffcc33' },
    trooper: { race: 'human', hp: 20,  speed: 62,  r: 12, dmg: 10, xp: 1, color: '#46698c', core: '#ffd23f',
               shoot: { cd: 2.6, speed: 250, n: 1, color: '#ffd23f', dmg: 8, keep: 230 } },
    fighter: { race: 'human', hp: 28,  speed: 115, r: 14, dmg: 12, xp: 2, color: '#8f9bab', core: '#4dc3ff',
               shoot: { cd: 2.0, speed: 320, n: 1, color: '#4dc3ff', dmg: 9 } },
    mech:    { race: 'human', hp: 140, speed: 36,  r: 23, dmg: 22, xp: 6, color: '#5f6b4e', core: '#ff8c3a',
               shoot: { cd: 2.4, speed: 230, n: 3, color: '#ff8c3a', dmg: 12, keep: 300 } },
    queen:   { race: 'bug',   hp: 1600, speed: 40, r: 44, dmg: 30, xp: 60, color: '#5b2347', core: '#c6ff4d', boss: true },
    cruiser: { race: 'human', hp: 1900, speed: 32, r: 48, dmg: 30, xp: 60, color: '#56616f', core: '#4dc3ff', boss: true }
  };

  // ================== game state ==================
  let state = 'title';
  let player, enemies, bullets, missiles, eBullets, gems, particles, texts, rings, bolts, beams, drones, storms;
  let weapons, passives, timers, time, kills, spawnTimer, nextBoss, pendingLevels, shake, orbitAngle;
  let rerolls, dmgBy, nextEvent, eventNo, banner;
  let best = 0, runs = 0;               // from the server (my_scout_stats)
  let lastRun = null;                   // { time, kills, level, record, save: 'saving'|'saved'|'fail', err }
  const keys = {};
  let joy = null;

  const stars = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), z: rand(.2, 1) }));

  function newGame() {
    player = { x: W / 2, y: H / 2, r: 13, baseSpeed: 230, speed: 230, hp: 100, maxHp: 100,
               shield: 80, maxShield: 80, shieldRegen: 15, shieldDelay: 0,
               inv: 0, angle: -Math.PI / 2, magnet: 110, cdMul: 1, dmgMul: 1, level: 1, xp: 0, xpNext: 5 };
    enemies = []; bullets = []; missiles = []; eBullets = []; gems = [];
    particles = []; texts = []; rings = []; bolts = []; beams = []; drones = []; storms = [];
    weapons = { vulcan: 1 }; passives = {}; timers = {};
    time = 0; kills = 0; spawnTimer = 0; nextBoss = 150; pendingLevels = 0; shake = 0; orbitAngle = 0;
    rerolls = 2; dmgBy = {}; nextEvent = 75; eventNo = 0; banner = null;
    currentChoices = [];
    juice.clear(); lastBurst = 0;
    state = 'play';
    hideOverlay();
    // "Get ready!" and 3 seconds before the bugs come (nothing moves until GO)
    holdUntil = performance.now() + 3000;
    VALPTouch.countdown([VALPTouch.isTouch
      ? { en: 'Drag on the screen to fly · weapons fire by themselves', ko: '화면을 끌어서 이동 · 무기는 저절로 쏴요', vi: 'Kéo trên màn hình để bay · vũ khí tự bắn' }
      : { en: 'WASD / arrows to fly · weapons fire by themselves', ko: 'WASD / 방향키로 이동 · 무기는 저절로 쏴요', vi: 'WASD / mũi tên để bay · vũ khí tự bắn' },
      { en: 'Pick up gems to level up!', ko: '보석을 모으면 레벨 업!', vi: 'Nhặt ngọc để lên cấp!' }]);
  }
  let holdUntil = 0;

  function applyPassives() {
    const lv = id => passives[id] || 0;
    player.speed  = player.baseSpeed * (1 + 0.1 * lv('speed'));
    player.magnet = 110 * (1 + 0.3 * lv('magnet'));
    player.maxShield = 80 + 25 * lv('shield');
    player.shieldRegen = 15 * (1 + 0.25 * lv('shield'));
    player.cdMul  = 1 - 0.08 * lv('cooldown');
    player.dmgMul = 1 + 0.12 * lv('damage');
  }

  // ================== spawning ==================
  // o: { elite, x, y, speed } (x/y: a fixed start point for wave events)
  function spawnEnemy(typeId, o = {}) {
    const t = ENEMY_TYPES[typeId];
    const side = Math.floor(Math.random() * 4), m = 40;
    let x, y;
    if (side === 0) { x = rand(-m, W + m); y = -m; }
    else if (side === 1) { x = W + m; y = rand(-m, H + m); }
    else if (side === 2) { x = rand(-m, W + m); y = H + m; }
    else { x = -m; y = rand(-m, H + m); }
    if (o.x !== undefined) { x = o.x; y = o.y; }
    // after 5 minutes enemies double in toughness every 2 minutes, so even a maxed-out ship falls in the end
    const scale = (1 + time / 150) * Math.pow(2, Math.max(0, time - 300) / 120);
    const elite = !!o.elite;
    const hp = t.hp * (t.boss ? 1 + time / 300 : scale) * (elite ? 6 : 1);
    const e = { type: typeId, def: t, boss: !!t.boss, elite, x, y, r: t.r * (elite ? 1.35 : 1), hp, maxHp: hp,
                speed: (o.speed || t.speed) * rand(.9, 1.1) * (elite ? 0.9 : 1) * Math.min(1.8, 1 + Math.max(0, time - 300) / 500),
                dmg: t.dmg * (elite ? 1.5 : 1) * dmgScale(), xp: t.xp * (elite ? 5 : 1), color: t.color, core: t.core, ang: 0, flash: 0, hitCd: 0,
                shootCd: t.shoot ? rand(1, t.shoot.cd) : 2.5, anim: rand(0, 10), dead: false, dir: o.dir };
    enemies.push(e);
    return e;
  }

  // enemy hits get stronger with time, and much stronger after 7 minutes
  const dmgScale = () => 1 + time / 600 + Math.pow(2, Math.max(0, time - 420) / 180) - 1;
  // a big message in the middle of the screen for a moment
  function showBanner(text, color = '#ff5e7e', sec = 2.2) { banner = { text, color, life: sec, max: sec }; }

  // every 60 s (between bosses) something special happens, so the run has a rhythm
  function waveEvent() {
    const kind = eventNo++ % 3;
    if (kind === 0) {                                   // a ring of crawlers closes in
      const n = Math.min(40, 18 + Math.floor(time / 30)), R = Math.max(W, H) * 0.62;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        spawnEnemy('crawler', { x: player.x + Math.cos(a) * R, y: player.y + Math.sin(a) * R, speed: 70 });
      }
      showBanner(L().evRing);
    } else if (kind === 1) {                            // a line of fighters sweeps across the screen
      const fromLeft = Math.random() < 0.5, n = Math.min(14, 7 + Math.floor(time / 90));
      for (let i = 0; i < n; i++) {
        const e = spawnEnemy('fighter', { x: fromLeft ? -60 - i * 10 : W + 60 + i * 10, y: (i + 0.5) / n * H, speed: 210 });
        e.dir = fromLeft ? 0 : Math.PI; e.life = 9;
      }
      showBanner(L().evSquad, '#4dc3ff');
    } else {                                            // a few brutes / mechs charge, one of them elite
      const n = 3 + Math.floor(time / 120);
      for (let i = 0; i < n; i++) spawnEnemy(Math.random() < 0.5 ? 'brute' : 'mech', { elite: i === 0 });
      showBanner(L().evRush, '#ffb347');
    }
    sfx('warn');
    VALPTouch.buzz(40);
  }

  function spawnWave(dt) {
    spawnTimer -= dt;
    if (spawnTimer <= 0 && enemies.length < 320) {
      // busier from the start (the first half minute used to be empty), then steadily more
      spawnTimer = Math.max(0.25, 1.05 - time * 0.0035);
      const count = 1 + Math.floor(time / 60);
      for (let i = 0; i < count; i++) {
        const r = Math.random();
        const bug = Math.random() < 0.55;   // slightly more bugs
        const elite = time > 50 && Math.random() < 0.012 + time / 30000;
        if (time > 90 && r < 0.12) spawnEnemy(bug ? 'brute' : 'mech', { elite });
        else if (time > 35 && r < 0.4) spawnEnemy(bug ? 'flyer' : 'fighter', { elite });
        else spawnEnemy(bug ? 'crawler' : 'trooper', { elite });
      }
    }
    if (time >= nextEvent) {
      nextEvent += 60;
      if (Math.abs(nextEvent - 60 - nextBoss) > 8) waveEvent();     // not on top of a boss
    }
    if (time >= nextBoss) {
      const id = (nextBoss / 150) % 2 === 1 ? 'queen' : 'cruiser';
      spawnEnemy(id);
      nextBoss += 150;
      showBanner(L().bossWarn(L().bosses[id]), '#ff5e7e', 3);
      juice.shake(6, 0.6); juice.flash('#ff3b5c', 0.35, 0.25); VALPTouch.buzz(60); sfx('boss');
    }
  }

  // ================== combat helpers ==================
  function nearestEnemy(x, y, maxD = Infinity) {
    let bestE = null, bd = maxD;
    for (const e of enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.x - x, e.y - y);
      if (d < bd) { bd = d; bestE = e; }
    }
    return bestE;
  }

  function hurt(e, dmg, src) {
    if (e.dead) return;
    dmg = Math.round(dmg * player.dmgMul);
    e.hp -= dmg;
    e.flash = 0.08;
    if (src) dmgBy[src] = (dmgBy[src] || 0) + Math.min(dmg, dmg + e.hp);   // only damage that landed
    if (texts.length < 60) addText(e.x + rand(-6, 6), e.y - e.r, dmg, dmg >= 50 ? '#ffd166' : '#fff', dmg >= 50 ? 15 : 13);
    if (e.hp <= 0) {
      e.dead = true;
      kills++;
      feelKill(e);
      explode(e.x, e.y, e.def.race === 'bug' ? '#9bd13b' : '#ffb347', e.boss ? 60 : e.elite ? 24 : 10);
      if (e.boss) {
        for (let i = 0; i < 12; i++) gems.push({ x: e.x + rand(-30, 30), y: e.y + rand(-30, 30), v: e.xp / 12 * 5, sp: 0 });
        gems.push({ x: e.x, y: e.y, chest: true, sp: 0 });               // a treasure chest!
      } else if (e.elite) {
        gems.push({ x: e.x, y: e.y, v: e.xp, sp: 0 });
        gems.push({ x: e.x + 12, y: e.y, item: Math.random() < 0.5 ? 'vacuum' : 'bomb', sp: 0 });
      } else {
        gems.push({ x: e.x, y: e.y, v: e.xp, sp: 0 });
        const r = Math.random();
        if (r < 0.03) gems.push({ x: e.x, y: e.y, heal: true, sp: 0 });
        else if (r < 0.0315) gems.push({ x: e.x, y: e.y, item: 'vacuum', sp: 0 });
        else if (r < 0.0325) gems.push({ x: e.x, y: e.y, item: 'bomb', sp: 0 });
      }
      sfx(e.boss ? 'bossdie' : e.elite ? 'bigdie' : 'die');
    } else sfx('hit');
  }

  function explode(x, y, color, n) {
    for (let i = 0; i < n && particles.length < 500; i++) {
      const a = rand(0, Math.PI * 2), s = rand(40, 220);
      particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(.3, .7), max: .7, color, size: rand(1.5, 3.5) });
    }
  }

  function addText(x, y, text, color, size, big = false) {
    texts.push({ x, y, text, color, size, life: big ? 2.5 : 0.6, max: big ? 2.5 : 0.6, big });
  }

  const onScreenEnemies = () => enemies.filter(e => !e.dead && e.x > 0 && e.x < W && e.y > 0 && e.y < H);
  function bolt(x0, y0, e) {                       // a jagged lightning line from (x0, y0) to the enemy
    const pts = [[x0, y0]], n = Math.max(2, Math.round(Math.hypot(e.x - x0, e.y - y0) / 30));
    for (let i = 1; i < n; i++) pts.push([x0 + (e.x - x0) * i / n + rand(-14, 14), y0 + (e.y - y0) * i / n + rand(-14, 14)]);
    pts.push([e.x, e.y]);
    bolts.push({ pts, life: .18 });
  }
  function fireLaser(a, s) {
    const len = Math.hypot(W, H), c = Math.cos(a), sn = Math.sin(a);
    beams.push({ x: player.x, y: player.y, a, len, w: s.w, life: .25, max: .25, evo: !!s.beams });
    for (const e of enemies) {
      const dx = e.x - player.x, dy = e.y - player.y;
      const along = dx * c + dy * sn, perp = Math.abs(-dx * sn + dy * c);
      if (along > 0 && perp < s.w / 2 + e.r) hurt(e, s.dmg, 'laser');
    }
  }

  // ================== firing ==================
  function fireWeapons(dt) {
    for (const id in weapons) {
      const s = WEAPONS[id].lv[weapons[id] - 1];
      if (id === 'orbit' || id === 'interceptor') continue;
      timers[id] = (timers[id] || 0) - dt;
      if (timers[id] > 0) continue;
      const target = nearestEnemy(player.x, player.y, id === 'vulcan' ? 520 : Infinity);
      if (!target && id !== 'pulse') { timers[id] = 0.1; continue; }
      timers[id] = s.cd * player.cdMul;

      if (id === 'vulcan') {
        const base = Math.atan2(target.y - player.y, target.x - player.x);
        const spread = s.pierce ? 0.17 : 0.14;
        for (let i = 0; i < s.n; i++) {
          const a = base + (i - (s.n - 1) / 2) * spread + (s.pierce ? rand(-0.04, 0.04) : 0);
          bullets.push({ x: player.x, y: player.y, vx: Math.cos(a) * 600, vy: Math.sin(a) * 600, dmg: s.dmg, life: 1.2,
                         src: 'vulcan', pierce: s.pierce || 0, color: s.pierce ? '#ff9f43' : null, size: s.pierce ? 4 : 3 });
        }
        sfx('shoot');
      } else if (id === 'missile') {
        for (let i = 0; i < s.n; i++) {
          const a = player.angle + Math.PI + (i - (s.n - 1) / 2) * 0.6;
          missiles.push({ x: player.x, y: player.y, a, sp: 160, target, dmg: s.dmg, life: 3.5, trail: 0, blast: s.blast || 55 });
        }
        sfx('missile');
      } else if (id === 'pulse') {
        rings.push({ x: player.x, y: player.y, r: 10, max: s.r, life: .4, color: s.recharge ? '#ffe066' : null });
        let hits = 0;
        for (const e of enemies) {
          const d = dist(e, player);
          if (d < s.r + e.r) {
            hurt(e, s.dmg, 'pulse'); hits++;
            // push back only the close ones (a huge Nova must not become a wall nothing can pass)
            if (!e.boss && !e.elite && d > 0 && d < 170) { e.x += (e.x - player.x) / d * 36; e.y += (e.y - player.y) / d * 36; }
          }
        }
        if (s.recharge && hits) player.shield = Math.min(player.maxShield, player.shield + Math.min(15, hits * s.recharge));
        sfx('pulse');
      } else if (id === 'lightning') {
        const onScreen = onScreenEnemies();
        for (let i = 0; i < s.n && onScreen.length; i++) {
          const e = onScreen.splice(Math.floor(Math.random() * onScreen.length), 1)[0];
          bolt(e.x + rand(-40, 40), 0, e);
          hurt(e, s.dmg, 'lightning');
          // Thunder God: the strike jumps on to the nearest enemies
          let from = e;
          for (let k = 0; k < (s.chain || 0); k++) {
            let next = null, bd = 160;
            for (const o of enemies) { if (o.dead || o === from) continue; const d = Math.hypot(o.x - from.x, o.y - from.y); if (d < bd) { bd = d; next = o; } }
            if (!next) break;
            bolt(from.x, from.y, next); hurt(next, s.dmg * 0.7, 'lightning'); from = next;
          }
        }
        sfx('zap');
      } else if (id === 'laser') {
        const a = Math.atan2(target.y - player.y, target.x - player.x);
        if (s.beams) for (let k = 0; k < s.beams; k++) fireLaser(a + (k - (s.beams - 1) / 2) * 0.45, s);
        else fireLaser(a, s);
        sfx('laser');
      } else if (id === 'storm') {
        const cands = onScreenEnemies();
        if (!cands.length) { timers[id] = 0.3; continue; }
        for (let k = 0; k < (s.n || 1); k++) {
          // the busiest of 12 random candidates
          let spot = null, bestCnt = -1;
          for (let j = 0; j < 12; j++) {
            const c = cands[Math.floor(Math.random() * cands.length)];
            let cnt = 0;
            for (const o of cands) if (Math.hypot(o.x - c.x, o.y - c.y) < s.r) cnt++;
            if (cnt > bestCnt) { bestCnt = cnt; spot = c; }
          }
          storms.push({ x: spot.x, y: spot.y, r: s.r, dmg: s.dmg, life: s.dur, max: s.dur, tick: 0, pull: s.pull || 0 });
        }
        sfx('storm');
      }
    }
  }

  function orbitPositions() {
    if (!weapons || !weapons.orbit) return [];
    const s = WEAPONS.orbit.lv[weapons.orbit - 1];
    return Array.from({ length: s.n }, (_, i) => {
      const a = orbitAngle + (i / s.n) * Math.PI * 2;
      return { x: player.x + Math.cos(a) * s.r, y: player.y + Math.sin(a) * s.r };
    });
  }

  // ================== update ==================
  function update(dt) {
    time += dt;

    // movement
    let mx = 0, my = 0;
    if (keys.ArrowLeft || keys.KeyA) mx -= 1;
    if (keys.ArrowRight || keys.KeyD) mx += 1;
    if (keys.ArrowUp || keys.KeyW) my -= 1;
    if (keys.ArrowDown || keys.KeyS) my += 1;
    if (joy) {
      const dx = joy.x - joy.ox, dy = joy.y - joy.oy, l = Math.hypot(dx, dy);
      if (l > 8) { mx = dx / Math.max(l, 50); my = dy / Math.max(l, 50); }
    }
    const ml = Math.hypot(mx, my);
    if (ml > 0) {
      if (ml > 1) { mx /= ml; my /= ml; }
      player.x += mx * player.speed * dt;
      player.y += my * player.speed * dt;
      const target = Math.atan2(my, mx);
      let diff = target - player.angle;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      player.angle += diff * Math.min(1, dt * 12);
    }
    player.x = Math.max(player.r, Math.min(W - player.r, player.x));
    player.y = Math.max(player.r, Math.min(H - player.r, player.y));
    player.inv = Math.max(0, player.inv - dt);
    player.shieldDelay -= dt;
    if (player.shieldDelay <= 0) player.shield = Math.min(player.maxShield, player.shield + player.shieldRegen * dt);
    shake = Math.max(0, shake - dt * 30);

    spawnWave(dt);
    fireWeapons(dt);

    // orbit drones
    orbitAngle += dt * 3.2;
    if (weapons.orbit) {
      const s = WEAPONS.orbit.lv[weapons.orbit - 1];
      for (const o of orbitPositions())
        for (const e of enemies)
          if (!e.dead && e.hitCd <= 0 && Math.hypot(e.x - o.x, e.y - o.y) < e.r + 9) { hurt(e, s.dmg, 'orbit'); e.hitCd = 0.35; }
      if (s.block)                                   // Guardian Ring: drones eat enemy bullets
        for (const o of orbitPositions())
          for (const b of eBullets) if (b.life > 0 && Math.hypot(b.x - o.x, b.y - o.y) < b.r + 10) { b.life = 0; juice.sparks(b.x, b.y, { n: 3, color: '#9bf6ff', speed: 90, life: 0.2 }); }
    }

    // enemies
    for (const e of enemies) {
      if (e.dead) continue;
      const dx = player.x - e.x, dy = player.y - e.y, d = Math.hypot(dx, dy) || 1;
      e.ang = Math.atan2(dy, dx);
      const sh = e.def.shoot;
      const stop = sh && sh.keep && d < sh.keep;   // ranged enemies stop and shoot when in range
      if (e.dir !== undefined) {                     // squadron fighters fly straight across, then leave
        e.x += Math.cos(e.dir) * e.speed * dt; e.y += Math.sin(e.dir) * e.speed * dt;
        e.life -= dt; if (e.life <= 0) { e.dead = true; continue; }
      } else if (!stop) {
        e.x += dx / d * e.speed * dt;
        e.y += dy / d * e.speed * dt;
      }
      if (e.dir !== undefined) e.ang = e.dir;
      e.anim += dt * (stop ? 2 : 8);
      e.flash -= dt; e.hitCd -= dt;
      const onScreen = e.x > -10 && e.x < W + 10 && e.y > -10 && e.y < H + 10;
      if (sh && onScreen) {
        e.shootCd -= dt;
        if (e.shootCd <= 0) {
          e.shootCd = sh.cd * rand(1.3, 1.7);
          for (let i = 0; i < sh.n; i++) {
            const a = e.ang + (i - (sh.n - 1) / 2) * 0.22;
            eBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * sh.speed, vy: Math.sin(a) * sh.speed,
                            life: 4, color: sh.color, dmg: sh.dmg * dmgScale(), r: 4 });
          }
        }
      }
      if (e.boss) {
        e.shootCd -= dt;
        if (e.shootCd <= 0) {
          e.shootCd = 2.4;
          const bug = e.def.race === 'bug';
          for (let i = 0; i < 18; i++) {
            const a = (i / 18) * Math.PI * 2 + time;
            eBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170, life: 6,
                            color: bug ? '#a6ff3d' : '#ff5e7e', dmg: 12 * dmgScale(), r: 5 });
          }
          // the queen hatches crawlers, the cruiser launches fighters
          if (enemies.length < 300) for (let k = 0; k < 3; k++) {
            spawnEnemy(bug ? 'crawler' : 'fighter');
            const c = enemies[enemies.length - 1];
            c.x = e.x + rand(-30, 30); c.y = e.y + rand(-30, 30);
          }
        }
      }
      if (d < e.r + player.r - 3) damagePlayer(e.dmg);
    }

    // my bullets
    for (const b of bullets) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      for (const e of enemies) {
        if (!e.dead && e !== b.last && Math.hypot(e.x - b.x, e.y - b.y) < e.r + 3) {
          hurt(e, b.dmg, b.src); b.last = e;
          if (b.pierce > 0) b.pierce--; else { b.life = 0; break; }
        }
      }
    }
    bullets = bullets.filter(b => b.life > 0);

    // missiles
    for (const m of missiles) {
      if (!m.target || m.target.dead) m.target = nearestEnemy(m.x, m.y);
      if (m.target) {
        const want = Math.atan2(m.target.y - m.y, m.target.x - m.x);
        const diff = Math.atan2(Math.sin(want - m.a), Math.cos(want - m.a));
        m.a += Math.max(-6 * dt, Math.min(6 * dt, diff));
      }
      m.sp = Math.min(420, m.sp + 500 * dt);
      m.x += Math.cos(m.a) * m.sp * dt; m.y += Math.sin(m.a) * m.sp * dt;
      m.life -= dt;
      m.trail -= dt;
      if (m.trail <= 0 && particles.length < 500) {
        m.trail = .03;
        particles.push({ x: m.x, y: m.y, vx: 0, vy: 0, life: .3, max: .3, color: '#ffb347', size: 2.5 });
      }
      for (const e of enemies) {
        if (!e.dead && Math.hypot(e.x - m.x, e.y - m.y) < e.r + 5) {
          for (const o of enemies) if (Math.hypot(o.x - m.x, o.y - m.y) < m.blast + o.r) hurt(o, m.dmg, 'missile');
          rings.push({ x: m.x, y: m.y, r: 5, max: m.blast, life: .25, color: '#ffb347' });
          explode(m.x, m.y, '#ffb347', m.blast > 60 ? 18 : 12);
          if (m.blast > 60) juice.burst(m.x, m.y, 'heavy', '#ffb347');
          sfx('boom');
          m.life = 0; break;
        }
      }
    }
    missiles = missiles.filter(m => m.life > 0);

    // enemy bullets
    for (const b of eBullets) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if (Math.hypot(b.x - player.x, b.y - player.y) < player.r + b.r) { damagePlayer(b.dmg); b.life = 0; }
    }
    eBullets = eBullets.filter(b => b.life > 0);

    // interceptors (attack drones that fly around the map)
    if (weapons.interceptor) {
      const s = WEAPONS.interceptor.lv[weapons.interceptor - 1];
      while (drones.length < s.n) drones.push({ x: player.x, y: player.y, a: rand(0, 6.28), orb: rand(0, 6.28), cd: rand(0, s.cd), target: null });
      for (const d of drones) {
        if (!d.target || d.target.dead || Math.hypot(d.target.x - player.x, d.target.y - player.y) > 420)
          d.target = nearestEnemy(d.x, d.y, 320);
        if (d.target && Math.hypot(d.target.x - player.x, d.target.y - player.y) > 420) d.target = null;
        d.orb += dt * 2.5;
        const cx = d.target ? d.target.x : player.x, cy = d.target ? d.target.y : player.y;
        const rad = d.target ? 80 : 55;
        const tx = cx + Math.cos(d.orb) * rad, ty = cy + Math.sin(d.orb) * rad;
        const want = Math.atan2(ty - d.y, tx - d.x);
        const diff = Math.atan2(Math.sin(want - d.a), Math.cos(want - d.a));
        d.a += Math.max(-8 * dt, Math.min(8 * dt, diff));
        const dsp = s.fast ? 420 : 310;
        d.x += Math.cos(d.a) * dsp * dt;
        d.y += Math.sin(d.a) * dsp * dt;
        d.cd -= dt;
        if (d.target && d.cd <= 0 && Math.hypot(d.target.x - d.x, d.target.y - d.y) < 260) {
          d.cd = s.cd * player.cdMul;
          const a = Math.atan2(d.target.y - d.y, d.target.x - d.x);
          bullets.push({ x: d.x, y: d.y, vx: Math.cos(a) * 620, vy: Math.sin(a) * 620, dmg: s.dmg, life: .6, color: s.fast ? '#ffe066' : '#7df9ff', size: 2, src: 'interceptor' });
        }
      }
    }

    // storms (damage over time areas)
    for (const st of storms) {
      st.life -= dt; st.tick -= dt;
      if (st.tick <= 0) {
        st.tick = 0.25;
        for (const e of enemies) if (!e.dead && Math.hypot(e.x - st.x, e.y - st.y) < st.r + e.r) hurt(e, st.dmg, 'storm');
      }
      if (st.pull)                                   // Black Hole: drag enemies toward the middle (slower than they walk)
        for (const e of enemies) {
          if (e.dead || e.boss) continue;
          const dx = st.x - e.x, dy = st.y - e.y, d = Math.hypot(dx, dy);
          if (d > 8 && d < st.r * 1.5) { e.x += dx / d * st.pull * dt; e.y += dy / d * st.pull * dt; }
        }
    }
    storms = storms.filter(s => s.life > 0);

    enemies = enemies.filter(e => !e.dead);

    // XP gems
    for (const g of gems) {
      const d = dist(g, player);
      if (d < player.magnet || g.sp > 0) {
        g.sp = Math.min(700, g.sp + 900 * dt);
        g.x += (player.x - g.x) / d * g.sp * dt;
        g.y += (player.y - g.y) / d * g.sp * dt;
      }
      if (d < player.r + (g.chest ? 16 : 8)) {
        g.got = true;
        if (g.heal) {   // shield battery: refills the shield (never HP)
          player.shield = Math.min(player.maxShield, player.shield + 40);
          addText(player.x, player.y - 20, L().shieldPlus, '#5ce1ff', 16);
          sfx('shield');
        }
        else if (g.chest) openChest();
        else if (g.item === 'vacuum') {
          for (const o of gems) if (!o.chest && !o.item) o.sp = 400;
          showBanner(L().vacuum, '#7dffb0', 1.4); sfx('vacuum');
        }
        else if (g.item === 'bomb') {
          juice.flash('#ffffff', 0.25, 0.5); juice.shake(8, 0.4);
          for (const e of onScreenEnemies()) hurt(e, e.boss ? 150 : 250 + time);
          showBanner(L().bomb, '#ffb347', 1.2); sfx('bomb'); VALPTouch.buzz(60);
        }
        else { gainXp(g.v); sfx('gem'); }
      }
    }
    gems = gems.filter(g => !g.got);
    // too many gems on the floor: fold the far ones into one big gem (keeps phones smooth)
    if (gems.length > 260) {
      let v = 0, keep = [], fold = null;
      for (const g of gems) {
        if (!g.heal && !g.item && !g.chest && g.sp === 0 && keep.length > 120) { v += g.v; fold = fold || g; }
        else keep.push(g);
      }
      if (fold) { fold.v = v; keep.push(fold); gems = keep; }
    }
    if (banner) { banner.life -= dt; if (banner.life <= 0) banner = null; }

    // effects
    for (const p of particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .94; p.vy *= .94; p.life -= dt; }
    particles = particles.filter(p => p.life > 0);
    for (const t of texts) { t.y -= (t.big ? 10 : 40) * dt; t.life -= dt; }
    texts = texts.filter(t => t.life > 0);
    for (const r of rings) { r.life -= dt; r.r += (r.max - r.r) * Math.min(1, dt * 14); }
    rings = rings.filter(r => r.life > 0);
    bolts.forEach(b => b.life -= dt); bolts = bolts.filter(b => b.life > 0);
    beams.forEach(b => b.life -= dt); beams = beams.filter(b => b.life > 0);

    if (state === 'play' && pendingLevels > 0) showLevelUp();
  }

  function damagePlayer(d) {
    if (player.inv > 0 || state !== 'play') return;
    // the shield takes the hit first; only the rest hurts HP
    const absorbed = Math.min(player.shield, d);
    player.shield -= absorbed;
    player.hp -= d - absorbed;
    player.shieldDelay = 3;   // the shield starts recharging after 3 s without a hit
    player.inv = 0.9;
    shake = absorbed === d ? 4 : 8;
    feelHurt(absorbed === d);
    explode(player.x, player.y, absorbed === d ? '#5ce1ff' : '#ff6b6b', 8);
    if (player.hp <= 0) { player.hp = 0; gameOver(); }
  }

  function gainXp(v) {
    player.xp += v;
    while (player.xp >= player.xpNext) {
      player.xp -= player.xpNext;
      player.level++;
      player.xpNext = Math.floor(5 + player.level * 3.5 + Math.pow(player.level, 1.55));
      pendingLevels++;
    }
    if (pendingLevels > 0 && !player.lvFx) {        // once per level-up screen
      player.lvFx = true;
      juice.ring(player.x, player.y, { color: '#ffd166', r: 70, life: 0.45, width: 4 });
      juice.sparks(player.x, player.y, { n: 18, colors: ['#ffd166', '#5ce1e6', '#ffffff'], speed: 240, life: 0.6, up: true, gravity: 200 });
      juice.text(player.x, player.y - 30, 'LEVEL UP!', { color: '#ffd166', size: 18, life: 1, drift: 0 });
    }
  }

  // ================== level-up choices ==================
  function buildChoices() {
    const pool = [];
    const nW = Object.keys(weapons).length;
    for (const id in WEAPONS) {
      const lv = weapons[id] || 0;
      if (lv === 0 && nW >= 6) continue;                       // at most 6 weapons, so upgrades keep coming
      if (lv < MAX_LV) pool.push({ kind: 'weapon', id, lv });
    }
    for (const id in PASSIVES) { const lv = passives[id] || 0; if (lv < MAX_LV) pool.push({ kind: 'passive', id, lv }); }
    const picks = [];
    // an evolution that is ready shows up as a gold card (half the time, so chests still matter)
    const evo = Object.keys(weapons).filter(canEvolve);
    if (evo.length && Math.random() < 0.5) picks.push({ kind: 'evo', id: evo[Math.floor(Math.random() * evo.length)] });
    while (picks.length < 3 && pool.length) picks.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    if (!picks.length) picks.push({ kind: 'heal' });
    return picks;
  }

  let currentChoices = [];
  function showLevelUp() {
    state = 'levelup';
    player.lvFx = false;
    currentChoices = buildChoices();
    renderLevelUp();
    sfx('level');
  }
  function evoHint(c) {           // "Lv 5 + 🔥 → evolves" on weapon cards, so players learn the pairs
    if (c.kind !== 'weapon') return '';
    const need = EVO[c.id].need;
    return `<div class="evo-hint">${esc(L().evoNeeds(PASSIVES[need].icon + ' ' + L().passives[need][0]))}${passives[need] ? ' ✔' : ''}</div>`;
  }
  function renderLevelUp() {
    const T = L();
    const html = currentChoices.map((c, i) => {
      if (c.kind === 'heal') return card(i, '❤️', T.repair, '', T.repairDesc);
      if (c.kind === 'evo') return card(i, EVO[c.id].icon, T.evos[c.id][0], T.evolve, T.evos[c.id][1], false, 'evo');
      const icon = c.kind === 'weapon' ? WEAPONS[c.id].icon : PASSIVES[c.id].icon;
      const [name, desc] = c.kind === 'weapon' ? T.weapons[c.id] : T.passives[c.id];
      const lvText = c.lv === 0 ? (c.kind === 'weapon' ? T.newWeapon : T.newItem) : `Lv ${c.lv} → ${c.lv + 1}`;
      return card(i, icon, name, lvText, c.kind === 'weapon' ? desc[c.lv] : desc, c.lv === 0, '', evoHint(c));
    }).join('');
    panel.innerHTML = `<h2>${T.levelUp} <span style="color:#ffd166">Lv ${player.level}</span></h2>
      <p style="margin-bottom:14px">${T.pick}</p><div class="sv-cards">${html}</div>
      ${rerolls > 0 ? `<button class="btn small ghost" id="rerollBtn" type="button">${esc(T.reroll(rerolls))} [R]</button>` : ''}`;
    showOverlay();
    panel.querySelectorAll('.sv-card').forEach(el => el.onclick = () => choose(+el.dataset.i));
    const rb = $('rerollBtn'); if (rb) rb.onclick = reroll;
  }
  function reroll() {
    if (state !== 'levelup' || rerolls <= 0) return;
    rerolls--;
    currentChoices = buildChoices();
    renderLevelUp();
    sfx('reroll');
  }
  function card(i, icon, name, lv, desc, isNew, cls = '', extra = '') {
    return `<button class="sv-card ${cls}" type="button" data-i="${i}"><div class="icon">${icon}</div><div class="txt"><div class="name">${esc(name)}</div>
      <div class="lv ${isNew ? 'new' : ''}">${esc(lv)}</div><div class="desc">${esc(desc)}</div>${extra}</div><div class="key">[${i + 1}]</div></button>`;
  }
  function evolve(id) {
    weapons[id] = MAX_LV + 1;
    juice.flash('#ffe066', 0.3, 0.5); juice.zoom(0.06, 0.6, player.x, player.y);
    juice.ring(player.x, player.y, { color: '#ffe066', r: 120, life: 0.6, width: 5 });
    juice.sparks(player.x, player.y, { n: 30, colors: ['#ffe066', '#ffffff', '#ff9f43'], speed: 300, life: 0.8, gravity: 0 });
    showBanner(L().chestEvo(L().evos[id][0]), '#ffe066', 2.4);
    sfx('evolve'); VALPTouch.buzz(80);
  }
  function choose(i) {
    const c = currentChoices[i];
    if (!c || state !== 'levelup') return;
    if (c.kind === 'evo') evolve(c.id);
    else if (c.kind === 'weapon') weapons[c.id] = c.lv + 1;
    else if (c.kind === 'passive') givePassive(c.id);
    else player.hp = Math.min(player.maxHp, player.hp + 50);
    if (c.kind !== 'evo') sfx('pick');
    pendingLevels--;
    if (pendingLevels > 0) showLevelUp();
    else { state = 'play'; hideOverlay(); }
  }
  function givePassive(id) {
    passives[id] = (passives[id] || 0) + 1;
    if (id === 'maxhp') { player.maxHp += 20; player.hp = Math.min(player.maxHp, player.hp + 30); }
    applyPassives();
    if (id === 'shield') player.shield = Math.min(player.maxShield, player.shield + 25);
  }
  // boss chest: an evolution if one is ready, otherwise +1 to a weapon (or item), +1 reroll and some HP
  function openChest() {
    rerolls++;
    player.hp = Math.min(player.maxHp, player.hp + 25);
    juice.burst(player.x, player.y, 'counter', '#ffd166');
    const evo = Object.keys(weapons).filter(canEvolve);
    if (evo.length) { evolve(evo[0]); return; }
    const ups = Object.keys(weapons).filter(id => weapons[id] < MAX_LV);
    if (ups.length) {
      const id = ups[Math.floor(Math.random() * ups.length)];
      weapons[id]++;
      showBanner(`${L().chest} ${WEAPONS[id].icon} ${L().chestUp(L().weapons[id][0])}`, '#ffd166');
    } else {
      const ps = Object.keys(PASSIVES).filter(id => (passives[id] || 0) < MAX_LV);
      if (ps.length) { const id = ps[Math.floor(Math.random() * ps.length)]; givePassive(id); showBanner(`${L().chest} ${PASSIVES[id].icon} ${L().chestUp(L().passives[id][0])}`, '#ffd166'); }
      else { player.hp = player.maxHp; showBanner(L().chest, '#ffd166'); }
    }
    sfx('chest'); VALPTouch.buzz(50);
  }

  // ================== screens ==================
  function showOverlay() { overlay.classList.add('show'); syncChrome(); }
  function hideOverlay() { overlay.classList.remove('show'); syncChrome(); }
  // the top bar shows on menus; during play only a small pause button
  function syncChrome() {
    const playing = state === 'play';
    $('topbar').hidden = playing || state === 'levelup' || state === 'guide';
    $('pauseBtn').hidden = !playing;
  }
  const fmtTime = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  function showTitle() {
    state = 'title';
    const T = L();
    panel.innerHTML = `<h1>${T.title}</h1>
      <p>${T.intro1}</p>
      <p>${T.intro2}</p>
      <p style="margin-top:12px">${T.controls}</p>
      ${best ? `<p>${T.best}: <b style="color:#ffd166">${fmtTime(best)}</b></p>` : ''}
      <p style="font-size:13px">${esc(T.tip)}</p>
      <button class="btn gold" id="startBtn" type="button">${T.start}</button>
      <div class="sv-row"><button class="btn small" id="guideBtn" type="button">${esc(T.guide)}</button>
      <button class="btn small ghost" id="soundBtn" type="button">${esc(T.sound(!muted))}</button></div>`;
    showOverlay();
    $('startBtn').onclick = () => { unlockAudio(); newGame(); };
    $('guideBtn').onclick = showGuide;
    $('soundBtn').onclick = toggleSound;
  }
  // evolution guide: which item each weapon needs
  function showGuide() {
    state = 'guide';
    const T = L();
    const rows = Object.keys(EVO).map(id => `<div class="sv-evo">${WEAPONS[id].icon} <b>${esc(T.weapons[id][0])}</b> Lv5
      + ${PASSIVES[EVO[id].need].icon} ${esc(T.passives[EVO[id].need][0])} → ${EVO[id].icon} <b style="color:#ffe066">${esc(T.evos[id][0])}</b>
      <div class="desc">${esc(T.evos[id][1])}</div></div>`).join('');
    panel.innerHTML = `<h2>${esc(T.guideTitle)}</h2><p>${esc(T.guideText)}</p><div class="sv-evos">${rows}</div>
      <button class="btn gold" id="guideBack" type="button">OK</button>`;
    showOverlay();
    $('guideBack').onclick = showTitle;
  }
  function toggleSound() {
    muted = !muted;
    try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (e) { /* ignore */ }
    const b = $('soundBtn'); if (b) b.textContent = L().sound(!muted);
    if (!muted) { unlockAudio(); sfx('pick'); }
  }

  function gameOver() {
    state = 'over';
    juice.flash('#ffffff', 0.5, 0.6); juice.shake(12, 0.7); juice.zoom(0.08, 0.8, player.x, player.y);
    juice.burst(player.x, player.y, 'ult', '#ff6b6b');
    juice.sparks(player.x, player.y, { n: 30, colors: ['#ff6b6b', '#ffd166', '#ffffff'], speed: 300, life: 0.9 });
    VALPTouch.buzz(120);
    const record = time > best;
    lastRun = { time, kills, level: player.level, weapons: { ...weapons }, dmg: { ...dmgBy }, record, save: 'saving', err: '' };
    sfx('over');
    if (record) best = time;
    renderGameOver();
    saveRun(lastRun);
  }
  function renderGameOver() {
    const T = L(), r = lastRun;
    const msg = r.save === 'saving' ? T.saving : r.save === 'saved' ? T.saved : r.save === 'guest' ? T.guestRun : T.saveFail + esc(r.err);
    panel.innerHTML = `<h2 style="color:#ff6b6b">${T.over}</h2>
      <p class="sv-stats">${T.survived}: <b>${fmtTime(r.time)}</b> ${r.record ? T.record : ''}</p>
      <p class="sv-stats">${T.level}: <b>${r.level}</b> · ${T.kills}: <b>${r.kills}</b></p>
      ${dmgTable(r)}
      <p id="saveMsg" style="color:${r.save === 'fail' ? '#ff8a8a' : '#9be0a8'}">${msg}</p>
      <button class="btn gold" id="againBtn" type="button">${T.again}</button>`;
    showOverlay();
    $('againBtn').onclick = () => { unlockAudio(); newGame(); };
  }
  // which weapon did the work: a bar for each
  function dmgTable(r) {
    const T = L(), ids = Object.keys(r.weapons).sort((a, b) => (r.dmg[b] || 0) - (r.dmg[a] || 0));
    const top = Math.max(1, ...ids.map(id => r.dmg[id] || 0));
    const fmt = n => n >= 10000 ? (n / 1000).toFixed(0) + 'k' : n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(Math.round(n));
    return `<div class="sv-dmg"><div class="t">${esc(T.dmgTitle)}</div>${ids.map(id => {
      const evo = r.weapons[id] > MAX_LV, name = evo ? T.evos[id][0] : T.weapons[id][0];
      return `<div class="row"><span class="n">${evo ? EVO[id].icon : WEAPONS[id].icon} ${esc(name)} <small>${evo ? '★' : 'Lv' + r.weapons[id]}</small></span>
        <span class="bar"><i style="width:${Math.round((r.dmg[id] || 0) / top * 100)}%;${evo ? 'background:#ffe066' : ''}"></i></span><b>${fmt(r.dmg[id] || 0)}</b></div>`;
    }).join('')}</div>`;
  }
  async function saveRun(r) {
    if (isGuest) {                                 // count it for this visit only
      runs++; r.save = 'guest'; statsOk = true; showStats();
      if (state === 'over' && lastRun === r) renderGameOver();
      return;
    }
    try {
      applyStats(await rpc('record_scout_run', { p_time: Math.round(r.time * 10) / 10, p_kills: r.kills, p_level: r.level }));
      r.save = 'saved';
    } catch (e) { r.save = 'fail'; r.err = e.message || String(e); console.warn(e); }
    if (state === 'over' && lastRun === r) renderGameOver();
  }

  function togglePause() {
    if (state === 'play') {
      state = 'paused';
      renderPause();
    } else if (state === 'paused') { state = 'play'; hideOverlay(); }
  }
  function renderPause() {
    const T = L();
    const own = Object.keys(weapons).map(id => `${wIcon(id)} ${esc(wName(id))} <small>${weapons[id] > MAX_LV ? '★' : 'Lv' + weapons[id]}</small>${canEvolve(id) ? ' <span style="color:#ffe066">✨</span>' : ''}`).join('<br>');
    panel.innerHTML = `<h2>${T.paused}</h2><p style="font-size:14px">${own}</p>
      ${Object.keys(weapons).some(canEvolve) ? `<p style="color:#ffe066;font-size:13px">✨ ${esc(T.evoReady)}</p>` : ''}
      <button class="btn gold" id="resumeBtn" type="button">${T.resume}</button>
      <div class="sv-row"><button class="btn small ghost" id="soundBtn" type="button">${esc(T.sound(!muted))}</button></div>`;
    showOverlay();
    $('resumeBtn').onclick = togglePause;
    $('soundBtn').onclick = toggleSound;
  }

  // ================== drawing ==================
  function drawStars(dt) {
    for (const s of stars) {
      if (state === 'play' || state === 'title') s.y += s.z * dt * 0.05;
      if (s.y > 1) { s.y = 0; s.x = Math.random(); }
      ctx.fillStyle = `rgba(200,210,255,${s.z * 0.8})`;
      ctx.fillRect(s.x * SW, s.y * SH, s.z * 2, s.z * 2);
    }
  }

  function drawPlayer() {
    const p = player;
    // shield bubble
    if (p.shield > 0) {
      const k = p.shield / p.maxShield;
      ctx.strokeStyle = `rgba(92,168,255,${0.25 + 0.45 * k})`;
      ctx.fillStyle = `rgba(92,168,255,${0.08 * k})`;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(p.x, p.y, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    if (p.inv > 0 && Math.floor(p.inv * 20) % 2) ctx.globalAlpha = 0.35;
    ctx.fillStyle = Math.random() > .5 ? '#ffb703' : '#fb8500';
    ctx.beginPath(); ctx.moveTo(-12, -4); ctx.lineTo(-22 - Math.random() * 9, 0); ctx.lineTo(-12, 4); ctx.fill();
    ctx.fillStyle = '#8ecae6';
    ctx.beginPath();
    ctx.moveTo(4, 0); ctx.lineTo(-9, -17); ctx.lineTo(-14, -17); ctx.lineTo(-9, 0);
    ctx.lineTo(-14, 17); ctx.lineTo(-9, 17); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e0f2ff';
    ctx.beginPath(); ctx.moveTo(19, 0); ctx.lineTo(-13, -5); ctx.lineTo(-13, 5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#219ebc';
    ctx.beginPath(); ctx.ellipse(5, 0, 4.5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // ---- drawing helpers ----
  function ell(x, y, rx, ry, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); }
  function poly(pts, color) {
    ctx.fillStyle = color; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath(); ctx.fill();
  }
  function line(x1, y1, x2, y2, color, w) {
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  // many legs (bugs)
  function legs(r, n, len, color, w, phase) {
    for (let i = 0; i < n; i++) {
      const x = r * 0.5 - (i / (n - 1)) * r * 1.1;
      const sw = Math.sin(phase + i * 1.7) * r * 0.25;
      for (const s of [-1, 1]) line(x, s * r * 0.35, x + sw * s + r * 0.15, s * (r * 0.35 + len), color, w);
    }
  }

  // each enemy's shape (the front is +x)
  const ENEMY_DRAW = {
    // crawler: small low bug with big front pincers
    crawler(e, r, c) {
      legs(r, 3, r * 0.7, '#4a2418', 2, e.anim);
      line(r * 0.6, -r * 0.3, r * 1.4, -r * 0.55 + Math.sin(e.anim * 2) * 2, '#e9d6b0', 2.5);
      line(r * 0.6, r * 0.3, r * 1.4, r * 0.55 - Math.sin(e.anim * 2) * 2, '#e9d6b0', 2.5);
      ell(-r * 0.4, 0, r * 0.75, r * 0.55, c);
      ell(r * 0.35, 0, r * 0.55, r * 0.45, c);
      ell(r * 0.55, -r * 0.18, r * 0.12, r * 0.12, e.core);
      ell(r * 0.55, r * 0.18, r * 0.12, r * 0.12, e.core);
    },
    // flyer: flapping wings, spits venom
    flyer(e, r, c) {
      const flap = 0.6 + Math.abs(Math.sin(e.anim * 1.5)) * 0.6;
      for (const s of [-1, 1]) {
        poly([[r * 0.2, s * r * 0.2], [-r * 0.3, s * r * 1.5 * flap], [-r * 0.9, s * r * 1.2 * flap], [-r * 0.5, s * r * 0.3]], 'rgba(150,60,130,0.75)');
        line(r * 0.2, s * r * 0.2, -r * 0.3, s * r * 1.5 * flap, '#3d1235', 1.5);
      }
      for (let i = 0; i < 3; i++) ell(-r * (0.7 + i * 0.4), Math.sin(e.anim + i) * 2, r * (0.35 - i * 0.08), r * (0.3 - i * 0.07), c);
      ell(0, 0, r * 0.65, r * 0.4, c);
      ell(r * 0.55, 0, r * 0.35, r * 0.3, '#3d1235');
      ell(r * 0.65, 0, r * 0.14, r * 0.14, e.core);
    },
    // brute: thick shell and horns
    brute(e, r, c) {
      legs(r, 3, r * 0.45, '#2e1c10', 4, e.anim * 0.6);
      poly([[r * 0.9, -r * 0.35], [r * 1.35, -r * 0.6], [r * 1.0, -r * 0.15]], '#e9d6b0');
      poly([[r * 0.9, r * 0.35], [r * 1.35, r * 0.6], [r * 1.0, r * 0.15]], '#e9d6b0');
      ell(0, 0, r, r * 0.8, c);
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = '#2e1c10'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(-r * 0.25 * i, 0, r * (0.75 - i * 0.18), r * (0.65 - i * 0.15), 0, -1.2, 1.2); ctx.stroke();
      }
      ell(r * 0.7, 0, r * 0.35, r * 0.3, '#3a2416');
      ell(r * 0.8, -r * 0.12, r * 0.08, r * 0.08, e.core);
      ell(r * 0.8, r * 0.12, r * 0.08, r * 0.08, e.core);
    },
    // trooper: armored soldier seen from above (shoulder pads + rifle)
    trooper(e, r, c) {
      ctx.fillStyle = '#2b3a4a'; ctx.fillRect(r * 0.2, r * 0.15, r * 1.1, r * 0.25);
      ell(-r * 0.1, -r * 0.62, r * 0.45, r * 0.38, c);
      ell(-r * 0.1, r * 0.62, r * 0.45, r * 0.38, c);
      ell(-r * 0.15, 0, r * 0.6, r * 0.75, '#33506d');
      ell(0, 0, r * 0.45, r * 0.45, '#5d84a8');
      ctx.fillStyle = e.core; ctx.fillRect(r * 0.2, -r * 0.25, r * 0.18, r * 0.5);
    },
    // fighter: twin-tail human jet
    fighter(e, r, c) {
      poly([[r * 1.1, 0], [-r * 0.2, -r * 0.25], [-r, -r * 0.2], [-r, r * 0.2], [-r * 0.2, r * 0.25]], c);
      poly([[r * 0.2, -r * 0.2], [-r * 0.5, -r * 1.0], [-r * 0.8, -r * 1.0], [-r * 0.5, -r * 0.2]], '#6e7a8a');
      poly([[r * 0.2, r * 0.2], [-r * 0.5, r * 1.0], [-r * 0.8, r * 1.0], [-r * 0.5, r * 0.2]], '#6e7a8a');
      ctx.fillStyle = '#c33'; ctx.fillRect(-r * 0.75, -r * 0.95, r * 0.15, r * 0.25); ctx.fillRect(-r * 0.75, r * 0.7, r * 0.15, r * 0.25);
      ell(r * 0.35, 0, r * 0.3, r * 0.14, e.core);
      ell(-r * 1.1, 0, r * 0.18 + Math.random() * 2, r * 0.12, '#ffb703');
    },
    // mech: two-legged walking robot
    mech(e, r, c) {
      const step = Math.sin(e.anim) * r * 0.35;
      ctx.fillStyle = '#3c4532';
      ctx.fillRect(-r * 0.3 + step, -r * 0.95, r * 0.7, r * 0.35);
      ctx.fillRect(-r * 0.3 - step, r * 0.6, r * 0.7, r * 0.35);
      ctx.fillStyle = '#2a2a2a';
      ctx.fillRect(r * 0.3, -r * 0.55, r * 0.9, r * 0.2);
      ctx.fillRect(r * 0.3, r * 0.35, r * 0.9, r * 0.2);
      ctx.fillStyle = c; ctx.fillRect(-r * 0.6, -r * 0.65, r * 1.2, r * 1.3);
      ctx.fillStyle = '#4b553d'; ctx.fillRect(-r * 0.35, -r * 0.4, r * 0.8, r * 0.8);
      ctx.fillStyle = e.core; ctx.fillRect(r * 0.3, -r * 0.12, r * 0.15, r * 0.24);
      ctx.fillStyle = '#e8d44d'; ctx.fillRect(-r * 0.6, -r * 0.65, r * 0.15, r * 1.3);
    },
    // swarm queen: huge egg sac
    queen(e, r, c) {
      legs(r, 4, r * 0.5, '#2e0f22', 4, e.anim * 0.5);
      ell(-r * 0.6, 0, r * 0.75, r * 0.65, '#7a3a63');
      for (let i = 0; i < 5; i++) ell(-r * 0.6 + Math.cos(i * 1.3) * r * 0.4, Math.sin(i * 1.3) * r * 0.35, r * 0.13, r * 0.13, e.core);
      ell(r * 0.2, 0, r * 0.55, r * 0.45, c);
      ell(r * 0.75, 0, r * 0.3, r * 0.28, '#3d1235');
      line(r * 0.85, -r * 0.2, r * 1.3, -r * 0.45, '#e9d6b0', 4);
      line(r * 0.85, r * 0.2, r * 1.3, r * 0.45, '#e9d6b0', 4);
      ell(r * 0.85, -r * 0.1, r * 0.06, r * 0.06, e.core);
      ell(r * 0.85, r * 0.1, r * 0.06, r * 0.06, e.core);
    },
    // coalition cruiser: long hull, bridge, turrets
    cruiser(e, r, c) {
      poly([[r * 1.2, 0], [r * 0.7, -r * 0.4], [-r, -r * 0.45], [-r * 1.1, 0], [-r, r * 0.45], [r * 0.7, r * 0.4]], c);
      ctx.fillStyle = '#434c58'; ctx.fillRect(-r * 0.9, -r * 0.65, r * 1.2, r * 0.25); ctx.fillRect(-r * 0.9, r * 0.4, r * 1.2, r * 0.25);
      ctx.fillStyle = '#6d7988'; ctx.fillRect(-r * 0.4, -r * 0.18, r * 0.6, r * 0.36);
      for (const [x, y] of [[r * 0.5, -r * 0.2], [r * 0.5, r * 0.2], [-r * 0.6, 0]]) {
        ell(x, y, r * 0.12, r * 0.12, '#2b2f36');
        line(x, y, x + r * 0.3, y, '#2b2f36', 3);
      }
      for (const s of [-1, 1]) ell(-r * 1.15, s * r * 0.22, r * 0.12 + Math.random() * 3, r * 0.09, '#4dc3ff');
      ell(r * 0.05, 0, r * 0.08, r * 0.08, e.core);
    }
  };

  function drawEnemy(e) {
    const r = e.r;
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.rotate(e.ang);
    if (e.elite) {                                   // elites glow gold
      ctx.fillStyle = `rgba(255,209,102,${0.22 + 0.12 * Math.sin(e.anim * 2)})`;
      ctx.beginPath(); ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2); ctx.fill();
    }
    ENEMY_DRAW[e.type](e, r, e.elite ? '#b8862b' : e.color);
    if (e.flash > 0) { ctx.globalAlpha = 0.55; ell(0, 0, r, r * 0.85, '#fff'); ctx.globalAlpha = 1; }
    ctx.restore();
    if (e.boss || ((e.r >= 20 || e.elite) && e.hp < e.maxHp)) {
      const w = r * 2;
      ctx.fillStyle = '#300'; ctx.fillRect(e.x - w / 2, e.y - r - 12, w, 4);
      ctx.fillStyle = '#ff5e7e'; ctx.fillRect(e.x - w / 2, e.y - r - 12, w * Math.max(0, e.hp / e.maxHp), 4);
    }
  }

  function drawWorld() {
    // XP gems
    const bob = Math.sin(performance.now() / 200);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const g of gems) {
      if (g.chest || g.item) {                       // chest and items: a glowing emoji that bobs
        const big = g.chest ? 34 : 24;
        ctx.fillStyle = g.chest ? 'rgba(255,209,102,.3)' : g.item === 'vacuum' ? 'rgba(125,255,176,.28)' : 'rgba(255,179,71,.3)';
        ctx.beginPath(); ctx.arc(g.x, g.y, big * 0.8 + bob * 2, 0, Math.PI * 2); ctx.fill();
        ctx.font = `${big}px ${FONT}`;
        ctx.fillText(g.chest ? '📦' : g.item === 'vacuum' ? '🧲' : '💣', g.x, g.y + bob * 3);
        continue;
      }
      const sz = g.v >= 20 ? 10 : g.v >= 4 ? 7.5 : 6;
      ctx.fillStyle = g.heal ? '#5ca8ff' : (g.v >= 20 ? '#ff7bd5' : g.v >= 4 ? '#ffd166' : '#7dffb0');
      ctx.beginPath();
      if (g.heal) { ctx.rect(g.x - 4, g.y - 6, 8, 12); }
      else { ctx.moveTo(g.x, g.y - sz); ctx.lineTo(g.x + sz * .66, g.y); ctx.lineTo(g.x, g.y + sz); ctx.lineTo(g.x - sz * .66, g.y); }
      ctx.fill();
    }
    ctx.textBaseline = 'alphabetic';
    // shockwave / explosion rings
    for (const r of rings) {
      ctx.strokeStyle = r.color || '#9bf6ff';
      ctx.globalAlpha = Math.min(1, r.life * 3);
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    // storms
    for (const st of storms) {
      const fade = Math.min(1, st.life * 2, (st.max - st.life) * 4);
      const g = ctx.createRadialGradient(st.x, st.y, 0, st.x, st.y, st.r);
      g.addColorStop(0, `rgba(120,140,255,${0.35 * fade})`);
      g.addColorStop(1, `rgba(80,60,200,${0.12 * fade})`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(170,190,255,${0.6 * fade})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = `rgba(230,235,255,${0.9 * fade})`; ctx.lineWidth = 2;
      for (let k = 0; k < 4; k++) {
        const a = rand(0, Math.PI * 2), rr = rand(0, st.r * 0.5);
        let x = st.x + Math.cos(a) * rr, y = st.y + Math.sin(a) * rr;
        ctx.beginPath(); ctx.moveTo(x, y);
        for (let s = 0; s < 4; s++) {
          x += rand(-st.r * 0.3, st.r * 0.3); y += rand(-st.r * 0.3, st.r * 0.3);
          if (Math.hypot(x - st.x, y - st.y) > st.r) break;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    enemies.forEach(drawEnemy);
    // lasers
    for (const b of beams) {
      const k = b.life / b.max;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a);
      ctx.fillStyle = b.evo ? `hsla(${(performance.now() / 4 + b.a * 200) % 360},100%,65%,${0.55 * k})` : `rgba(255,120,220,${0.5 * k})`;
      ctx.fillRect(0, -b.w / 2, b.len, b.w);
      ctx.fillStyle = `rgba(255,255,255,${k})`;
      ctx.fillRect(0, -b.w / 6, b.len, b.w / 3);
      ctx.restore();
    }
    // lightning
    ctx.lineWidth = 3;
    for (const b of bolts) {
      ctx.strokeStyle = `rgba(230,240,255,${b.life / .18})`;
      ctx.beginPath(); b.pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    }
    // bullets
    for (const b of bullets) {
      ctx.fillStyle = b.color || '#fff3b0';
      ctx.beginPath(); ctx.arc(b.x, b.y, b.size || 3, 0, Math.PI * 2); ctx.fill();
    }
    // interceptor drones
    for (const d of drones) {
      ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.a);
      ctx.fillStyle = 'rgba(125,249,255,.25)';
      ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill();
      poly([[8, 0], [-5, -6], [-2, 0], [-5, 6]], '#d8fbff');
      ell(1, 0, 2, 1.5, '#219ebc');
      ctx.restore();
    }
    for (const b of eBullets) {
      ctx.fillStyle = b.color;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.7)';
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r * .4, 0, Math.PI * 2); ctx.fill();
    }
    for (const m of missiles) {
      ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.a);
      ctx.fillStyle = '#e5e5e5'; ctx.fillRect(-6, -2, 12, 4);
      ctx.fillStyle = '#ff6b6b'; ctx.fillRect(4, -2, 3, 4);
      ctx.restore();
    }
    // particles
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
    ctx.globalAlpha = 1;
    // orbit drones
    for (const o of orbitPositions()) {
      ctx.fillStyle = '#9bf6ff';
      ctx.beginPath(); ctx.arc(o.x, o.y, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#219ebc';
      ctx.beginPath(); ctx.arc(o.x, o.y, 4, 0, Math.PI * 2); ctx.fill();
    }
    drawPlayer();
    // damage numbers
    ctx.textAlign = 'center';
    for (const t of texts) {
      ctx.globalAlpha = Math.min(1, t.life / t.max * 2);
      ctx.font = `bold ${t.size}px ${FONT}`;
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, t.x, t.y);
    }
    ctx.globalAlpha = 1;
  }

  // drawn in screen px (not world px), so it stays readable when the world is zoomed out on phones
  function drawHUD() {
    const T = L(), W = SW, H = SH;
    // a red arrow at the screen edge pointing at a boss that is off screen
    for (const e of enemies) {
      if (!e.boss) continue;
      const ex = e.x * VS, ey = e.y * VS;
      if (ex > 0 && ex < W && ey > 0 && ey < H) continue;
      const a = Math.atan2(ey - H / 2, ex - W / 2);
      const ax = Math.max(24, Math.min(W - 24, ex)), ay = Math.max(84, Math.min(H - 40, ey));
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(a);
      ctx.globalAlpha = 0.6 + 0.4 * Math.sin(performance.now() / 120);
      poly([[14, 0], [-8, -10], [-4, 0], [-8, 10]], '#ff5e7e');
      ctx.restore();
    }
    // banner (boss / wave event / chest)
    if (banner) {
      const k = banner.life / banner.max, a = Math.min(1, banner.life * 3, (banner.max - banner.life) * 6);
      const size = Math.min(28, W / 16);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.font = `bold ${size}px ${FONT}`; ctx.textAlign = 'center';
      const tw = ctx.measureText(banner.text).width + 40;
      ctx.fillStyle = 'rgba(5,6,15,.7)'; ctx.fillRect(W / 2 - tw / 2, H * 0.22 - size, tw, size * 1.7);
      ctx.fillStyle = banner.color;
      ctx.fillText(banner.text, W / 2, H * 0.22 + (1 - k) * 0 + size * 0.2);
      ctx.restore();
    }
    // XP bar
    ctx.fillStyle = '#141838'; ctx.fillRect(0, 0, W, 10);
    ctx.fillStyle = '#5ce1e6'; ctx.fillRect(0, 0, W * (player.xp / player.xpNext), 10);
    ctx.font = `bold 18px ${FONT}`;
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center'; ctx.fillText(fmtTime(time), W / 2, 36);
    // time left to the next boss, small under the clock
    ctx.font = `12px ${FONT}`; ctx.fillStyle = '#ccd';
    ctx.textAlign = 'right'; ctx.fillText(`💀 ${kills}`, W / 2 - 4, 54);
    ctx.textAlign = 'left'; ctx.fillStyle = '#ff8fa3';
    ctx.fillText(`👾 ${fmtTime(Math.max(0, nextBoss - time))}`, W / 2 + 4, 54);
    ctx.font = `bold 18px ${FONT}`; ctx.fillStyle = '#fff';
    ctx.fillText(`Lv ${player.level}`, 16, 36);
    // shield + HP bars
    const bw = Math.min(160, W * 0.32), lx = 16 + bw + 6;
    ctx.font = `12px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0b2140'; ctx.fillRect(16, 46, bw, 9);
    ctx.fillStyle = '#5ca8ff'; ctx.fillRect(16, 46, bw * player.shield / player.maxShield, 9);
    ctx.fillStyle = '#9cc8ff';
    if (W > 520) ctx.fillText(`${T.shield} ${Math.floor(player.shield)} / ${player.maxShield}`, lx, 55);
    ctx.fillStyle = '#300'; ctx.fillRect(16, 60, bw, 9);
    ctx.fillStyle = player.hp / player.maxHp > .3 ? '#7dff9b' : '#ff6b6b';
    ctx.fillRect(16, 60, bw * player.hp / player.maxHp, 9);
    ctx.fillStyle = '#ccd';
    if (W > 520) ctx.fillText(`${T.hp} ${Math.ceil(player.hp)} / ${player.maxHp}`, lx, 69);
    // weapons owned (★ = evolved, ✨ = ready to evolve), then items; two rows on narrow screens
    ctx.font = `15px ${FONT}`;
    const glow = Math.sin(performance.now() / 150) > 0;
    let x = 16, row = W < 520 ? 22 : 0;
    for (const id in weapons) {
      const lv = weapons[id] > MAX_LV ? '★' : weapons[id];
      ctx.fillStyle = weapons[id] > MAX_LV ? '#ffe066' : canEvolve(id) && glow ? '#ffe066' : '#ccd';
      ctx.fillText(`${wIcon(id)}${lv}${canEvolve(id) ? '✨' : ''}`, x, H - 16 - row); x += canEvolve(id) ? 64 : 50;
    }
    ctx.fillStyle = '#aab3e0';
    if (row) x = 16; else x += 10;
    for (const id in passives) { ctx.fillText(`${PASSIVES[id].icon}${passives[id]}`, x, H - 16); x += 44; }
    if (rerolls > 0 && W > 520) { ctx.textAlign = 'right'; ctx.fillText(`🎲${rerolls}`, W - 16, H - 16); }
    // touch joystick
    if (joy) {
      ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(joy.ox, joy.oy, 50, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.3)';
      ctx.beginPath(); ctx.arc(joy.x, joy.y, 20, 0, Math.PI * 2); ctx.fill();
    }
  }

  // ================== game feel (js/juice.js): sparks, flashes, freeze frames ==================
  const juice = VALPFx.create();
  let lastBurst = 0;
  function feelKill(e) {
    const col = e.def.race === 'bug' ? '#b6f25a' : '#ffd166';
    if (e.boss) {                                          // a boss goes down: the big moment
      juice.flash('#ffffff', 0.3, 0.7);
      juice.zoom(0.08, 1.1, e.x, e.y);
      juice.burst(e.x, e.y, 'counter');
      juice.ring(e.x, e.y, { color: col, r: 140, life: 0.6, width: 5 });
      juice.sparks(e.x, e.y, { n: 40, colors: [col, '#ffffff', '#ff6b6b'], speed: 360, life: 0.9, gravity: 0 });
      juice.hitstop(0.15); juice.slowmo(0.3, 1.0); juice.shake(12, 0.8);
      VALPTouch.buzz(100);
      return;
    }
    if (time - lastBurst > 0.06) {                         // many kills at once: at most ~16 stars a second
      lastBurst = time;
      juice.burst(e.x, e.y, e.r >= 20 ? 'heavy' : 'small', col);
      if (e.r >= 20) { juice.shake(3, 0.2); juice.ring(e.x, e.y, { color: col, r: 46, life: 0.3 }); }
    }
  }
  function feelHurt(shieldOnly) {
    if (shieldOnly) { juice.flash('#5ce1ff', 0.12, 0.15); juice.ring(player.x, player.y, { color: '#5ce1ff', r: 34, life: 0.25 }); VALPTouch.buzz(15); sfx('shieldhit'); return; }
    sfx('hurt');
    juice.flash('#ff3b3b', 0.18, 0.3); juice.hitstop(0.05);
    juice.burst(player.x, player.y, 'small', '#ff6b6b');
    VALPTouch.buzz(40);
  }

  // ================== main loop ==================
  let last = performance.now();
  function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    juice.update(dt);
    // a short freeze on a big moment, slow motion when a boss goes down (js/juice.js)
    if (state === 'play' && now >= holdUntil && !juice.frozen()) update(dt * juice.speed());

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.fillStyle = '#05060f';
    ctx.fillRect(0, 0, SW, SH);
    drawStars(dt);
    if (player && state !== 'title' && state !== 'guide') {
      ctx.setTransform(DPR * VS, 0, 0, DPR * VS, 0, 0);
      if (shake > 0) ctx.translate(rand(-shake, shake), rand(-shake, shake));
      juice.camera(ctx, W, H);
      drawWorld();
      juice.drawWorld(ctx);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      juice.drawScreen(ctx, SW, SH);
      drawHUD();
    }
    requestAnimationFrame(loop);
  }

  // ================== input ==================
  const lbOpen = () => !$('lb').hidden;
  addEventListener('keydown', e => {
    if (lbOpen()) { if (e.code === 'Escape') $('lb').hidden = true; return; }
    keys[e.code] = true;
    if (e.code === 'Space') {
      e.preventDefault();
      if (e.repeat) return;
      if (state === 'title' || state === 'over') { unlockAudio(); newGame(); }
    }
    if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
    if (state === 'levelup' && ['Digit1', 'Digit2', 'Digit3'].includes(e.code)) choose(+e.code.slice(5) - 1);
    if (state === 'levelup' && e.code === 'KeyR') reroll();
  });
  addEventListener('keyup', e => { keys[e.code] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; joy = null; if (state === 'play') togglePause(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

  addEventListener('pointerdown', unlockAudio);   // phones only allow sound after a touch
  canvas.addEventListener('pointerdown', e => { if (state === 'play') joy = { ox: e.clientX, oy: e.clientY, x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('pointermove', e => { if (joy) { joy.x = e.clientX; joy.y = e.clientY; } });
  addEventListener('pointerup', () => joy = null);
  addEventListener('pointercancel', () => joy = null);
  $('pauseBtn').onclick = () => { joy = null; if (state === 'play') togglePause(); };

  // ================== stats, leaderboard, language ==================
  function applyStats(rows) {
    const r = rows && rows[0]; if (!r) return;
    statsOk = true;
    runs = +r.runs || 0;
    best = Math.max(best, +r.best_time || 0);
    showStats();
  }
  let statsOk = null;   // null = still loading, false = failed
  function showStats() {
    $('stats').innerHTML = statsOk ? L().stats(best ? fmtTime(best) : '-', runs) : esc(statsOk === null ? L().loading : L().statsNA);
  }

  let lbTab = 'time';
  async function loadLeaderboard() {
    const T = L(), body = $('lbBody');
    body.innerHTML = `<p class="hint">${esc(T.loading)}</p>`;
    try {
      const mine = n => n && n.toLowerCase() === me.game_name.toLowerCase() ? ' class="me"' : '';
      if (lbTab === 'time') {
        const rows = await rpc('scout_top_time');
        body.innerHTML = rows.length ? `<table class="lb">${rows.map((r, i) =>
          `<tr${mine(r.game_name)}><td>${i + 1}</td><td>${esc(r.game_name)}</td><td class="r">${r.kills} ${esc(T.killsUnit)} · ${T.lvShort} ${r.level}</td><td class="r"><b>${fmtTime(+r.time_s)}</b></td></tr>`).join('')}</table>`
          : `<p class="hint">${esc(T.empty)}</p>`;
      } else {
        const rows = await rpc('scout_top_kills');
        body.innerHTML = rows.length ? `<table class="lb">${rows.map((r, i) =>
          `<tr${mine(r.game_name)}><td>${i + 1}</td><td>${esc(r.game_name)}</td><td class="r">${fmtTime(+r.time_s)}</td><td class="r"><b>${r.kills} ${esc(T.killsUnit)}</b></td></tr>`).join('')}</table>`
          : `<p class="hint">${esc(T.empty)}</p>`;
      }
    } catch (e) { body.innerHTML = `<p class="hint">${esc(T.loadFail)}${esc(e.message || e)}</p>`; }
  }
  $('lbBtn').onclick = () => { $('lb').hidden = false; loadLeaderboard(); };
  $('lbClose').onclick = () => { $('lb').hidden = true; };
  $('lb').addEventListener('click', e => { if (e.target.id === 'lb') $('lb').hidden = true; });
  document.querySelectorAll('.tabs .btn').forEach(b => b.onclick = () => {
    lbTab = b.dataset.tab;
    document.querySelectorAll('.tabs .btn').forEach(x => x.classList.toggle('on', x === b));
    loadLeaderboard();
  });

  // put every fixed text in the chosen language, and redraw the screen that is open
  function applyLang() {
    const T = L();
    document.documentElement.lang = lang;
    $('backBtn').textContent = T.back;
    $('lbBtn').textContent = T.lb;
    $('lbTitle').textContent = T.lbTitle;
    $('tabTime').textContent = T.tabTime;
    $('tabKills').textContent = T.tabKills;
    $('lbClose').textContent = T.close;
    showStats();
    if (state === 'title') showTitle();
    else if (state === 'levelup') renderLevelUp();
    else if (state === 'paused') renderPause();
    else if (state === 'guide') showGuide();
    else if (state === 'over' && lastRun) renderGameOver();
    if (lbOpen()) loadLeaderboard();
  }
  if (window.VALPLang) VALPLang.onChange(l => { lang = TEXT[l] ? l : 'en'; applyLang(); });

  // ================== start ==================
  // ✕ in the corner of every screen: back to town (asks first during a run)
  VALPTouch.exitButton({ ask: () => state === 'play' || state === 'paused' || state === 'levelup' });
  showTitle();
  applyLang();
  requestAnimationFrame(loop);
  if (isGuest) { statsOk = true; showStats(); }
  else {
    try { applyStats(await rpc('my_scout_stats')); if (state === 'title') showTitle(); }
    catch (e) { console.warn(e); statsOk = false; showStats(); }
  }
})();
