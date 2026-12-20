// VALP Town - Scout Survivor (the arcade machine next to the Tavern)
//   Survive the bug swarm and the human coalition. Weapons fire by themselves; level up to pick new ones.
//   English / Korean: the language button in the top bar (remembered on this device).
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
      back: '⬅ Back to town', lb: '🏆 Leaderboard', lang: '한국어',
      stats: (b, n) => `Best: <b>${b}</b> · Runs: <b>${n}</b>`, statsNA: 'Stats unavailable', loading: 'Loading...',
      lbTitle: '🏆 Scout Survivor Leaderboard', tabTime: 'Longest survival', tabKills: 'Most kills', close: 'Close',
      empty: 'No runs yet. Be the first!', loadFail: 'Could not load: ', killsUnit: 'kills', lvShort: 'Lv',
      repair: 'Emergency Repair', repairDesc: 'Heal 50 HP',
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
      back: '⬅ 마을로 돌아가기', lb: '🏆 순위표', lang: 'English',
      stats: (b, n) => `최고: <b>${b}</b> · 플레이: <b>${n}</b>회`, statsNA: '기록을 불러오지 못했어요', loading: '불러오는 중...',
      lbTitle: '🏆 스카웃 서바이버 순위표', tabTime: '최장 생존', tabKills: '최다 격추', close: '닫기',
      empty: '아직 기록이 없어요. 첫 번째 주인공이 되어 보세요!', loadFail: '불러오지 못했어요: ', killsUnit: '격추', lvShort: 'Lv',
      repair: '긴급 수리', repairDesc: '체력 50 회복',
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
  const LANG_KEY = 'valp_lang';
  let lang = localStorage.getItem(LANG_KEY) || (/^ko/i.test(navigator.language || '') ? 'ko' : 'en');
  if (!TEXT[lang]) lang = 'en';
  const L = () => TEXT[lang];

  // ================== setup ==================
  const canvas = $('game');
  const ctx = canvas.getContext('2d');
  const overlay = $('sv-overlay');
  const panel = $('sv-panel');
  const FONT = 'Galmuri11, system-ui, "Malgun Gothic", sans-serif';
  let W, H;
  function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
  addEventListener('resize', resize);
  resize();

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
    currentChoices = [];
    juice.clear(); lastBurst = 0;
    state = 'play';
    hideOverlay();
    // "Get ready!" and 3 seconds before the bugs come (nothing moves until GO)
    holdUntil = performance.now() + 3000;
    VALPTouch.countdown([VALPTouch.isTouch
      ? { en: 'Drag on the screen to fly · weapons fire by themselves', ko: '화면을 끌어서 이동 · 무기는 저절로 쏴요' }
      : { en: 'WASD / arrows to fly · weapons fire by themselves', ko: 'WASD / 방향키로 이동 · 무기는 저절로 쏴요' },
      { en: 'Pick up gems to level up!', ko: '보석을 모으면 레벨 업!' }]);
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
  function spawnEnemy(typeId) {
    const t = ENEMY_TYPES[typeId];
    const side = Math.floor(Math.random() * 4), m = 40;
    let x, y;
    if (side === 0) { x = rand(-m, W + m); y = -m; }
    else if (side === 1) { x = W + m; y = rand(-m, H + m); }
    else if (side === 2) { x = rand(-m, W + m); y = H + m; }
    else { x = -m; y = rand(-m, H + m); }
    const scale = 1 + time / 180;
    const hp = t.hp * (t.boss ? 1 + time / 300 : scale);
    enemies.push({ type: typeId, def: t, boss: !!t.boss, x, y, r: t.r, hp, maxHp: hp, speed: t.speed * rand(.9, 1.1),
                   dmg: t.dmg, xp: t.xp, color: t.color, core: t.core, ang: 0, flash: 0, hitCd: 0,
                   shootCd: t.shoot ? rand(1, t.shoot.cd) : 2.5, anim: rand(0, 10), dead: false });
  }

  function spawnWave(dt) {
    spawnTimer -= dt;
    if (spawnTimer <= 0 && enemies.length < 320) {
      spawnTimer = Math.max(0.25, 1.2 - time * 0.004);
      const count = 1 + Math.floor(time / 75);
      for (let i = 0; i < count; i++) {
        const r = Math.random();
        const bug = Math.random() < 0.55;   // slightly more bugs
        if (time > 90 && r < 0.12) spawnEnemy(bug ? 'brute' : 'mech');
        else if (time > 40 && r < 0.4) spawnEnemy(bug ? 'flyer' : 'fighter');
        else spawnEnemy(bug ? 'crawler' : 'trooper');
      }
    }
    if (time >= nextBoss) {
      const id = (nextBoss / 150) % 2 === 1 ? 'queen' : 'cruiser';
      spawnEnemy(id);
      nextBoss += 150;
      addText(W / 2, 120, L().bossWarn(L().bosses[id]), '#ff5e7e', 26, true);
      juice.shake(6, 0.6); juice.flash('#ff3b5c', 0.35, 0.25); VALPTouch.buzz(60);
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

  function hurt(e, dmg) {
    if (e.dead) return;
    dmg = Math.round(dmg * player.dmgMul);
    e.hp -= dmg;
    e.flash = 0.08;
    if (texts.length < 80) addText(e.x + rand(-6, 6), e.y - e.r, dmg, '#fff', 13);
    if (e.hp <= 0) {
      e.dead = true;
      kills++;
      feelKill(e);
      explode(e.x, e.y, e.def.race === 'bug' ? '#9bd13b' : '#ffb347', e.boss ? 60 : 10);
      const n = e.boss ? 12 : 1;
      for (let i = 0; i < n; i++)
        gems.push({ x: e.x + rand(-20, 20) * (n > 1), y: e.y + rand(-20, 20) * (n > 1), v: e.xp / n * (n > 1 ? 5 : 1), sp: 0 });
      if (Math.random() < 0.03) gems.push({ x: e.x, y: e.y, heal: true, sp: 0 });
    }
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
        for (let i = 0; i < s.n; i++) {
          const a = base + (i - (s.n - 1) / 2) * 0.14;
          bullets.push({ x: player.x, y: player.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, dmg: s.dmg, life: 1.2 });
        }
      } else if (id === 'missile') {
        for (let i = 0; i < s.n; i++) {
          const a = player.angle + Math.PI + (i - (s.n - 1) / 2) * 0.6;
          missiles.push({ x: player.x, y: player.y, a, sp: 160, target, dmg: s.dmg, life: 3.5, trail: 0 });
        }
      } else if (id === 'pulse') {
        rings.push({ x: player.x, y: player.y, r: 10, max: s.r, life: .4 });
        for (const e of enemies) {
          const d = dist(e, player);
          if (d < s.r + e.r) {
            hurt(e, s.dmg);
            if (!e.boss && d > 0) { e.x += (e.x - player.x) / d * 40; e.y += (e.y - player.y) / d * 40; }
          }
        }
      } else if (id === 'lightning') {
        const onScreen = enemies.filter(e => !e.dead && e.x > 0 && e.x < W && e.y > 0 && e.y < H);
        for (let i = 0; i < s.n && onScreen.length; i++) {
          const e = onScreen.splice(Math.floor(Math.random() * onScreen.length), 1)[0];
          const pts = [];
          let y = 0, x = e.x + rand(-40, 40);
          while (y < e.y) { pts.push([x, y]); y += rand(20, 45); x += rand(-18, 18); }
          pts.push([e.x, e.y]);
          bolts.push({ pts, life: .18 });
          hurt(e, s.dmg);
        }
      } else if (id === 'laser') {
        const a = Math.atan2(target.y - player.y, target.x - player.x);
        const len = Math.hypot(W, H), c = Math.cos(a), sn = Math.sin(a);
        beams.push({ x: player.x, y: player.y, a, len, w: s.w, life: .25, max: .25 });
        for (const e of enemies) {
          const dx = e.x - player.x, dy = e.y - player.y;
          const along = dx * c + dy * sn, perp = Math.abs(-dx * sn + dy * c);
          if (along > 0 && perp < s.w / 2 + e.r) hurt(e, s.dmg);
        }
      } else if (id === 'storm') {
        const cands = enemies.filter(e => !e.dead && e.x > 0 && e.x < W && e.y > 0 && e.y < H);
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
          storms.push({ x: spot.x, y: spot.y, r: s.r, dmg: s.dmg, life: s.dur, max: s.dur, tick: 0 });
        }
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
          if (!e.dead && e.hitCd <= 0 && Math.hypot(e.x - o.x, e.y - o.y) < e.r + 9) { hurt(e, s.dmg); e.hitCd = 0.35; }
    }

    // enemies
    for (const e of enemies) {
      if (e.dead) continue;
      const dx = player.x - e.x, dy = player.y - e.y, d = Math.hypot(dx, dy) || 1;
      e.ang = Math.atan2(dy, dx);
      const sh = e.def.shoot;
      const stop = sh && sh.keep && d < sh.keep;   // ranged enemies stop and shoot when in range
      if (!stop) {
        e.x += dx / d * e.speed * dt;
        e.y += dy / d * e.speed * dt;
      }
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
                            life: 4, color: sh.color, dmg: sh.dmg, r: 4 });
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
                            color: bug ? '#a6ff3d' : '#ff5e7e', dmg: 12, r: 5 });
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
        if (!e.dead && Math.hypot(e.x - b.x, e.y - b.y) < e.r + 3) { hurt(e, b.dmg); b.life = 0; break; }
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
          for (const o of enemies) if (Math.hypot(o.x - m.x, o.y - m.y) < 55 + o.r) hurt(o, m.dmg);
          rings.push({ x: m.x, y: m.y, r: 5, max: 55, life: .25, color: '#ffb347' });
          explode(m.x, m.y, '#ffb347', 12);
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
        d.x += Math.cos(d.a) * 310 * dt;
        d.y += Math.sin(d.a) * 310 * dt;
        d.cd -= dt;
        if (d.target && d.cd <= 0 && Math.hypot(d.target.x - d.x, d.target.y - d.y) < 260) {
          d.cd = s.cd * player.cdMul;
          const a = Math.atan2(d.target.y - d.y, d.target.x - d.x);
          bullets.push({ x: d.x, y: d.y, vx: Math.cos(a) * 620, vy: Math.sin(a) * 620, dmg: s.dmg, life: .6, color: '#7df9ff', size: 2 });
        }
      }
    }

    // storms (damage over time areas)
    for (const st of storms) {
      st.life -= dt; st.tick -= dt;
      if (st.tick <= 0) {
        st.tick = 0.25;
        for (const e of enemies) if (!e.dead && Math.hypot(e.x - st.x, e.y - st.y) < st.r + e.r) hurt(e, st.dmg);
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
      if (d < player.r + 8) {
        g.got = true;
        if (g.heal) {   // shield battery: refills the shield (never HP)
          player.shield = Math.min(player.maxShield, player.shield + 40);
          addText(player.x, player.y - 20, L().shieldPlus, '#5ce1ff', 16);
        }
        else gainXp(g.v);
      }
    }
    gems = gems.filter(g => !g.got);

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
      player.xpNext = Math.floor(5 + player.level * 3 + Math.pow(player.level, 1.3));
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
    for (const id in WEAPONS) { const lv = weapons[id] || 0; if (lv < MAX_LV) pool.push({ kind: 'weapon', id, lv }); }
    for (const id in PASSIVES) { const lv = passives[id] || 0; if (lv < MAX_LV) pool.push({ kind: 'passive', id, lv }); }
    const picks = [];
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
  }
  function renderLevelUp() {
    const T = L();
    const html = currentChoices.map((c, i) => {
      if (c.kind === 'heal') return card(i, '❤️', T.repair, '', T.repairDesc);
      const icon = c.kind === 'weapon' ? WEAPONS[c.id].icon : PASSIVES[c.id].icon;
      const [name, desc] = c.kind === 'weapon' ? T.weapons[c.id] : T.passives[c.id];
      const lvText = c.lv === 0 ? (c.kind === 'weapon' ? T.newWeapon : T.newItem) : `Lv ${c.lv} → ${c.lv + 1}`;
      return card(i, icon, name, lvText, c.kind === 'weapon' ? desc[c.lv] : desc, c.lv === 0);
    }).join('');
    panel.innerHTML = `<h2>${T.levelUp} <span style="color:#ffd166">Lv ${player.level}</span></h2>
      <p style="margin-bottom:18px">${T.pick}</p><div class="sv-cards">${html}</div>`;
    showOverlay();
    panel.querySelectorAll('.sv-card').forEach(el => el.onclick = () => choose(+el.dataset.i));
  }
  function card(i, icon, name, lv, desc, isNew) {
    return `<button class="sv-card" type="button" data-i="${i}"><div class="icon">${icon}</div><div class="name">${esc(name)}</div>
      <div class="lv ${isNew ? 'new' : ''}">${esc(lv)}</div><div class="desc">${esc(desc)}</div><div class="key">[${i + 1}]</div></button>`;
  }
  function choose(i) {
    const c = currentChoices[i];
    if (!c || state !== 'levelup') return;
    if (c.kind === 'weapon') weapons[c.id] = c.lv + 1;
    else if (c.kind === 'passive') {
      passives[c.id] = c.lv + 1;
      if (c.id === 'maxhp') { player.maxHp += 20; player.hp = Math.min(player.maxHp, player.hp + 30); }
      applyPassives();
      if (c.id === 'shield') player.shield = Math.min(player.maxShield, player.shield + 25);
    } else player.hp = Math.min(player.maxHp, player.hp + 50);
    pendingLevels--;
    if (pendingLevels > 0) showLevelUp();
    else { state = 'play'; hideOverlay(); }
  }

  // ================== screens ==================
  function showOverlay() { overlay.classList.add('show'); syncChrome(); }
  function hideOverlay() { overlay.classList.remove('show'); syncChrome(); }
  // the top bar shows on menus; during play only a small pause button
  function syncChrome() {
    const playing = state === 'play';
    $('topbar').hidden = playing;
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
      <button class="btn gold" id="startBtn" type="button">${T.start}</button>`;
    showOverlay();
    $('startBtn').onclick = newGame;
  }

  function gameOver() {
    state = 'over';
    juice.flash('#ffffff', 0.5, 0.6); juice.shake(12, 0.7); juice.zoom(0.08, 0.8, player.x, player.y);
    juice.burst(player.x, player.y, 'ult', '#ff6b6b');
    juice.sparks(player.x, player.y, { n: 30, colors: ['#ff6b6b', '#ffd166', '#ffffff'], speed: 300, life: 0.9 });
    VALPTouch.buzz(120);
    const record = time > best;
    lastRun = { time, kills, level: player.level, weapons: { ...weapons }, record, save: 'saving', err: '' };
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
      <p style="margin-top:10px">${Object.keys(r.weapons).map(id => `${WEAPONS[id].icon} Lv${r.weapons[id]}`).join(' &nbsp; ')}</p>
      <p id="saveMsg" style="color:${r.save === 'fail' ? '#ff8a8a' : '#9be0a8'}">${msg}</p>
      <button class="btn gold" id="againBtn" type="button">${T.again}</button>`;
    showOverlay();
    $('againBtn').onclick = newGame;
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
    panel.innerHTML = `<h2>${T.paused}</h2><button class="btn gold" id="resumeBtn" type="button">${T.resume}</button>`;
    showOverlay();
    $('resumeBtn').onclick = togglePause;
  }

  // ================== drawing ==================
  function drawStars(dt) {
    for (const s of stars) {
      if (state === 'play' || state === 'title') s.y += s.z * dt * 0.05;
      if (s.y > 1) { s.y = 0; s.x = Math.random(); }
      ctx.fillStyle = `rgba(200,210,255,${s.z * 0.8})`;
      ctx.fillRect(s.x * W, s.y * H, s.z * 2, s.z * 2);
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
    ENEMY_DRAW[e.type](e, r, e.color);
    if (e.flash > 0) { ctx.globalAlpha = 0.55; ell(0, 0, r, r * 0.85, '#fff'); ctx.globalAlpha = 1; }
    ctx.restore();
    if (e.boss || (e.r >= 20 && e.hp < e.maxHp)) {
      const w = r * 2;
      ctx.fillStyle = '#300'; ctx.fillRect(e.x - w / 2, e.y - r - 12, w, 4);
      ctx.fillStyle = '#ff5e7e'; ctx.fillRect(e.x - w / 2, e.y - r - 12, w * Math.max(0, e.hp / e.maxHp), 4);
    }
  }

  function drawWorld() {
    // XP gems
    for (const g of gems) {
      ctx.fillStyle = g.heal ? '#5ca8ff' : (g.v >= 4 ? '#ffd166' : '#7dffb0');
      ctx.beginPath();
      if (g.heal) { ctx.rect(g.x - 4, g.y - 6, 8, 12); }
      else { ctx.moveTo(g.x, g.y - 6); ctx.lineTo(g.x + 4, g.y); ctx.lineTo(g.x, g.y + 6); ctx.lineTo(g.x - 4, g.y); }
      ctx.fill();
    }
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
      ctx.fillStyle = `rgba(255,120,220,${0.5 * k})`;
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

  function drawHUD() {
    const T = L();
    // XP bar
    ctx.fillStyle = '#141838'; ctx.fillRect(0, 0, W, 10);
    ctx.fillStyle = '#5ce1e6'; ctx.fillRect(0, 0, W * (player.xp / player.xpNext), 10);
    ctx.font = `bold 18px ${FONT}`;
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center'; ctx.fillText(fmtTime(time), W / 2, 36);
    ctx.textAlign = 'left'; ctx.fillText(`Lv ${player.level}`, 16, 36);
    ctx.textAlign = 'right'; ctx.fillText(`💀 ${kills}`, W - 16, 36);
    // shield + HP bars
    ctx.font = `12px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0b2140'; ctx.fillRect(16, 46, 160, 9);
    ctx.fillStyle = '#5ca8ff'; ctx.fillRect(16, 46, 160 * player.shield / player.maxShield, 9);
    ctx.fillStyle = '#9cc8ff';
    ctx.fillText(`${T.shield} ${Math.floor(player.shield)} / ${player.maxShield}`, 182, 55);
    ctx.fillStyle = '#300'; ctx.fillRect(16, 60, 160, 9);
    ctx.fillStyle = player.hp / player.maxHp > .3 ? '#7dff9b' : '#ff6b6b';
    ctx.fillRect(16, 60, 160 * player.hp / player.maxHp, 9);
    ctx.fillStyle = '#ccd';
    ctx.fillText(`${T.hp} ${Math.ceil(player.hp)} / ${player.maxHp}`, 182, 69);
    // weapons owned
    ctx.font = `15px ${FONT}`;
    let x = 16;
    for (const id in weapons) { ctx.fillText(`${WEAPONS[id].icon}${weapons[id]}`, x, H - 16); x += 52; }
    x += 10;
    for (const id in passives) { ctx.fillText(`${PASSIVES[id].icon}${passives[id]}`, x, H - 16); x += 46; }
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
    if (shieldOnly) { juice.flash('#5ce1ff', 0.12, 0.15); juice.ring(player.x, player.y, { color: '#5ce1ff', r: 34, life: 0.25 }); VALPTouch.buzz(15); return; }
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

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#05060f';
    ctx.fillRect(0, 0, W, H);
    drawStars(dt);
    if (player && state !== 'title') {
      if (shake > 0) ctx.translate(rand(-shake, shake), rand(-shake, shake));
      juice.camera(ctx, W, H);
      drawWorld();
      juice.drawWorld(ctx);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      juice.drawScreen(ctx, W, H);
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
      if (state === 'title' || state === 'over') newGame();
    }
    if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
    if (state === 'levelup' && ['Digit1', 'Digit2', 'Digit3'].includes(e.code)) choose(+e.code.slice(5) - 1);
  });
  addEventListener('keyup', e => { keys[e.code] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; joy = null; if (state === 'play') togglePause(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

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
    $('langBtn').textContent = T.lang;
    $('lbTitle').textContent = T.lbTitle;
    $('tabTime').textContent = T.tabTime;
    $('tabKills').textContent = T.tabKills;
    $('lbClose').textContent = T.close;
    showStats();
    if (state === 'title') showTitle();
    else if (state === 'levelup') renderLevelUp();
    else if (state === 'paused') renderPause();
    else if (state === 'over' && lastRun) renderGameOver();
    if (lbOpen()) loadLeaderboard();
  }
  $('langBtn').onclick = () => {
    lang = lang === 'en' ? 'ko' : 'en';
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* private mode */ }
    applyLang();
  };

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
