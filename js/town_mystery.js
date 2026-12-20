// VALP Town - 🕵️ daily imposter mystery (오늘의 가짜 프러키 찾기), 2026-12-21.
//
//   Every day (the viewer's own date) 4 Fruckee lookalikes walk around town. Only ONE is the fake.
//   They differ in 3 things you can see: colour (🟢 green / 🟣 purple), head (🎩 top hat / 🎀 ribbon), 🕶️ sunglasses or not.
//   3 of the 4 townsfolk (js/town_npc.js: Pip, Mina, Gus, Bori) each saw ONE thing about the fake and tell it when you
//   talk to them (the clue box comes from npcHtml(), one hook line in town_npc.js). With all 3 clues only one suspect fits;
//   with 2 clues two suspects still fit, so you need all three.
//   Walk up to a suspect and call it out. 2 tries a day. A wrong one turns out to be a harmless cousin.
//   Rewards (this device): valp_imposter_caught +1 (🕵️ Detective badge), valp_mystery_solved (🔎 badge in me.html,
//   🔍 magnifier in the 👒 wardrobe at 3 solves). While today's case is open the old random roaming imposter stays away.
//   No server, no network messages: everybody gets the same case (seeded by date) on their own screen.
//
//   town.js calls (imposter part): init(opts), update(dt), spotName(s), interact(s), draw(list), drawScreen(toS),
//   minimap(ctx, mx, my, s), busy(). town_today.js: todayRow(). town_npc.js: npcHtml(npcId, sleeping), hasClue(npcId) (🔍 on their name).
//   Keys: valp_mystery {d, heard[], wrong[], res '' | 'win' | 'lose', total, streak, last, intro}, valp_mystery_solved.
//   Test: town.html?mystery=2026-12-25 (that day's case), VALPMystery._debug(), VALPMystery._gather(), VALPMystery._reset().
window.VALPMystery = (() => {
  const L = v => VALPLang.pick(v);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m));
  const TX = {
    title:    { en: '🕵️ Today\'s mystery', ko: '🕵️ 오늘의 수수께끼', vi: '🕵️ Bí ẩn hôm nay' },
    tag:      { en: 'Fruckee? {n}', ko: '프러키? {n}', vi: 'Fruckee? {n}' },
    intro:    { en: '4 Fruckees are walking around town today, but only ONE is a fake! Three townsfolk (📮 Pip, 🌷 Mina, 🎣 Gus, 🍞 Bori) each saw one thing about it. Talk to them for 3 clues, then find the fake and call it out. You have 2 tries.',
                ko: '오늘 마을에 프러키가 4마리나 돌아다녀요. 그런데 그중 하나만 가짜예요! 주민들(📮 피피, 🌷 미나, 🎣 거스, 🍞 보리) 중 세 명이 가짜를 한 가지씩 봤어요. 말을 걸어 단서 3개를 모으고, 가짜를 찾아가 정체를 밝혀요. 기회는 2번!',
                vi: 'Hôm nay có 4 Fruckee đi quanh thị trấn, nhưng chỉ MỘT con là đồ giả! Ba người dân (📮 Pip, 🌷 Mina, 🎣 Gus, 🍞 Bori) mỗi người thấy một điều về nó. Hỏi họ để có 3 manh mối, rồi tìm và vạch mặt con giả. Bạn có 2 lượt.' },
    toast:    { en: '🕵️ Mystery: a fake Fruckee is hiding among 4 lookalikes! Tap to read.', ko: '🕵️ 수수께끼: 닮은 프러키 4마리 중에 가짜가 숨어 있어요! 눌러서 읽기', vi: '🕵️ Bí ẩn: một Fruckee giả trốn giữa 4 con giống nhau! Chạm để đọc.' },
    clues:    { en: '🔍 Clues ({n}/3)', ko: '🔍 단서 ({n}/3)', vi: '🔍 Manh mối ({n}/3)' },
    noClue:   { en: 'No clues yet. Talk to the townsfolk!', ko: '아직 단서가 없어요. 주민들에게 말을 걸어 봐요!', vi: 'Chưa có manh mối. Hãy nói chuyện với người dân!' },
    suspects: { en: '🐸 Suspects', ko: '🐸 용의자', vi: '🐸 Nghi phạm' },
    tries:    { en: 'Tries left: {n}', ko: '남은 기회: {n}번', vi: 'Còn {n} lượt' },
    accuse:   { en: '🔍 You\'re the fake!', ko: '🔍 네가 가짜지!', vi: '🔍 Ngươi là đồ giả!' },
    book:     { en: '📒 Notebook', ko: '📒 수첩', vi: '📒 Sổ tay' },
    findHint: { en: 'Tip: suspects are near City Hall Plaza, the Black Market, Fruckee\'s pond and the Garage. Pink dots on the map!', ko: '팁: 용의자는 시청 광장, 암시장, 프러키 연못, 차고 근처에 있어요. 지도의 분홍 점!', vi: 'Mẹo: nghi phạm ở gần Quảng trường Tòa thị chính, Chợ đen, ao của Fruckee và Gara. Chấm hồng trên bản đồ!' },
    cleared:  { en: 'cousin, not the fake', ko: '사촌, 가짜 아님', vi: 'em họ, không phải đồ giả' },
    wrong:    { en: '❌ Wrong Fruckee!', ko: '❌ 틀렸어요!', vi: '❌ Sai rồi!' },
    cousin:   { en: '"Me? I\'m {name}, Fruckee\'s cousin! Here\'s our family photo 📷"', ko: '"나요? 난 프러키 사촌 {name}예요! 가족사진도 있어요 📷"', vi: '"Tôi á? Tôi là {name}, em họ của Fruckee! Đây là ảnh gia đình 📷"' },
    win:      { en: '🎉 Case closed! You caught the fake Fruckee! (Mysteries solved: {n})', ko: '🎉 사건 해결! 가짜 프러키를 잡았어요! (푼 수수께끼: {n}개)', vi: '🎉 Phá án xong! Bạn bắt được Fruckee giả! (Đã giải: {n} vụ)' },
    perfect:  { en: '⭐ Perfect: no wrong guesses!', ko: '⭐ 완벽해요: 한 번도 안 틀렸어요!', vi: '⭐ Hoàn hảo: không đoán sai lần nào!' },
    streak:   { en: '🔥 {n} days in a row', ko: '🔥 {n}일 연속 해결', vi: '🔥 {n} ngày liên tiếp' },
    lose:     { en: '😅 Out of tries! The fake Fruckee laughed and ran away. It was number {n}. A new mystery comes tomorrow!', ko: '😅 기회를 다 썼어요! 가짜 프러키가 깔깔 웃으며 도망갔어요. 범인은 {n}번이었어요. 내일 새 수수께끼가 열려요!', vi: '😅 Hết lượt! Fruckee giả cười rồi chạy mất. Nó là số {n}. Mai có bí ẩn mới nhé!' },
    doneWin:  { en: '✅ You solved today\'s mystery. A new one comes tomorrow!', ko: '✅ 오늘의 수수께끼를 풀었어요. 내일 또 새로운 사건이 와요!', vi: '✅ Bạn đã giải bí ẩn hôm nay. Mai có vụ mới!' },
    doneLose: { en: 'Today\'s mystery is over. Try again tomorrow!', ko: '오늘의 수수께끼는 끝났어요. 내일 다시 도전해요!', vi: 'Bí ẩn hôm nay đã xong. Mai thử lại nhé!' },
    toward:   { en: '🔍 Solve {n} more for the 🔍 magnifier in your 👒 wardrobe', ko: '{n}번 더 풀면 👒 옷장에 🔍 돋보기가 생겨요', vi: 'Giải thêm {n} vụ để có 🔍 kính lúp trong 👒 tủ đồ' },
    gotItem:  { en: '👒 New wardrobe item: 🔍 Detective magnifier!', ko: '👒 옷장에 새 아이템: 🔍 탐정 돋보기!', vi: '👒 Món mới trong tủ đồ: 🔍 Kính lúp thám tử!' },
    row:      { en: '🕵️ Find the fake Fruckee ({n}/3 clues)', ko: '🕵️ 가짜 프러키 찾기 (단서 {n}/3)', vi: '🕵️ Tìm Fruckee giả ({n}/3 manh mối)' },
    rowDone:  { en: '🕵️ Find the fake Fruckee', ko: '🕵️ 가짜 프러키 찾기', vi: '🕵️ Tìm Fruckee giả' },
    clueHead: { en: '🔍 Mystery clue', ko: '🔍 수수께끼 단서', vi: '🔍 Manh mối bí ẩn' },
    noSaw:    { en: 'I didn\'t see any strange Fruckee today. Ask the others!', ko: '오늘은 수상한 프러키를 못 봤어요. 다른 사람들한테 물어봐요!', vi: 'Hôm nay mình không thấy Fruckee lạ nào. Hỏi người khác nhé!' },
    sleepTalk:{ en: '💤 (mumbling in their sleep)', ko: '💤 (잠꼬대로 중얼중얼)', vi: '💤 (nói mớ)' },
    nervous:  { en: 'Uh... ribbit?', ko: '어... 개굴?', vi: 'Ờ... ộp?' },
    caughtBub:{ en: 'Nooo! You got me!', ko: '으악! 들켰다!', vi: 'Khôôông! Bị bắt rồi!' },
    laughBub: { en: 'Hehe, bye bye!', ko: '히히, 안녕~!', vi: 'Hihi, tạm biệt!' }
  };
  // the 3 things that differ, and how a townsperson says it (pos = says what it was, neg = says what it was NOT)
  const TRAIT = [
    { k: 'color', show: [{ en: '🟢 green', ko: '🟢 초록', vi: '🟢 xanh lá' }, { en: '🟣 purple', ko: '🟣 보라', vi: '🟣 tím' }],
      pos: [{ en: 'It was GREEN.', ko: '초록색이었어요.', vi: 'Nó màu XANH LÁ.' }, { en: 'It was PURPLE.', ko: '보라색이었어요.', vi: 'Nó màu TÍM.' }],
      neg: [{ en: 'It was definitely NOT purple.', ko: '보라색은 절대 아니었어요.', vi: 'Chắc chắn KHÔNG phải màu tím.' }, { en: 'It was NOT green.', ko: '초록색은 아니었어요.', vi: 'Nó KHÔNG có màu xanh lá.' }] },
    { k: 'hat', show: [{ en: '🎩 top hat', ko: '🎩 신사 모자', vi: '🎩 mũ chóp' }, { en: '🎀 ribbon', ko: '🎀 리본', vi: '🎀 nơ' }],
      pos: [{ en: 'It wore a 🎩 top hat.', ko: '🎩 신사 모자를 쓰고 있었어요.', vi: 'Nó đội 🎩 mũ chóp cao.' }, { en: 'It had a 🎀 ribbon on its head.', ko: '머리에 🎀 리본을 달고 있었어요.', vi: 'Nó cài 🎀 nơ trên đầu.' }],
      neg: [{ en: 'It did NOT have a ribbon.', ko: '리본은 없었어요.', vi: 'Nó KHÔNG cài nơ.' }, { en: 'It did NOT wear a top hat.', ko: '신사 모자는 안 썼어요.', vi: 'Nó KHÔNG đội mũ chóp cao.' }] },
    { k: 'glasses', show: [{ en: 'no glasses', ko: '안경 없음', vi: 'không kính' }, { en: '🕶️ sunglasses', ko: '🕶️ 선글라스', vi: '🕶️ kính râm' }],
      pos: [{ en: 'I could see its eyes. No sunglasses!', ko: '눈이 잘 보였어요. 선글라스는 없었어요!', vi: 'Mình thấy rõ mắt nó. Không đeo kính râm!' }, { en: 'It wore 🕶️ sunglasses.', ko: '🕶️ 선글라스를 끼고 있었어요.', vi: 'Nó đeo 🕶️ kính râm.' }],
      neg: [{ en: 'It was NOT wearing sunglasses.', ko: '선글라스는 안 끼고 있었어요.', vi: 'Nó KHÔNG đeo kính râm.' }, { en: 'Its eyes were hidden behind dark glasses.', ko: '까만 안경 때문에 눈이 안 보였어요.', vi: 'Mắt nó bị che sau cặp kính đen.' }] }
  ];
  // what each townsperson saw (the start of their clue)
  const LEAD = {
    pip:  { en: '📮 This morning a Fruckee grabbed a letter from my bag and ran!', ko: '📮 아침에 프러키 하나가 내 가방에서 편지를 낚아채 도망갔어요!', vi: '📮 Sáng nay một Fruckee giật lá thư trong túi mình rồi chạy mất!' },
    mina: { en: '🌷 A Fruckee stomped on my tulips! The real Fruckee loves flowers...', ko: '🌷 프러키 하나가 내 튤립을 밟고 갔어요! 진짜 프러키는 꽃을 좋아하는데...', vi: '🌷 Một Fruckee giẫm lên hoa tulip của mình! Fruckee thật yêu hoa lắm mà...' },
    gus:  { en: '🎣 A Fruckee tried to steal fish from my bucket!', ko: '🎣 프러키 하나가 내 양동이에서 물고기를 훔치려 했어요!', vi: '🎣 Một Fruckee định trộm cá trong xô của mình!' },
    bori: { en: '🍞 A Fruckee ate a whole loaf without paying!', ko: '🍞 프러키 하나가 빵 한 덩이를 돈도 안 내고 먹어 버렸어요!', vi: '🍞 Một Fruckee ăn nguyên ổ bánh mà không trả tiền!' }
  };
  const NPC_IDS = ['pip', 'mina', 'gus', 'bori'];
  const NPC_SHORT = { pip: { en: 'Pip', ko: '피피', vi: 'Pip' }, mina: { en: 'Mina', ko: '미나', vi: 'Mina' }, gus: { en: 'Gus', ko: '거스', vi: 'Gus' }, bori: { en: 'Bori', ko: '보리', vi: 'Bori' } };
  const LINES = [
    { en: 'I am the REAL Fruckee! Ribbit!', ko: '내가 진짜 프러키야! 개굴!', vi: 'Tôi mới là Fruckee THẬT! Ộp!' },
    { en: 'Why is everyone looking at me?', ko: '왜 다들 나만 쳐다봐요?', vi: 'Sao ai cũng nhìn tôi vậy?' },
    { en: 'I was at the pond all morning. Probably.', ko: '아침 내내 연못에 있었어요. 아마도.', vi: 'Cả sáng tôi ở ao. Chắc vậy.' },
    { en: 'Ribbit ribbit. Very normal frog noises.', ko: '개굴개굴. 아주 평범한 개구리 소리.', vi: 'Ộp ộp. Tiếng ếch rất bình thường.' },
    { en: 'Letters? Tulips? Bread? Never heard of them.', ko: '편지? 튤립? 빵? 처음 들어 보는데요.', vi: 'Thư? Hoa tulip? Bánh mì? Chưa nghe bao giờ.' }
  ];
  const COUSINS = [{ en: 'Freddy', ko: '프레디', vi: 'Freddy' }, { en: 'Frida', ko: '프리다', vi: 'Frida' }, { en: 'Fritz', ko: '프리츠', vi: 'Fritz' }, { en: 'Flora', ko: '플로라', vi: 'Flora' }];
  // where the 4 suspects hang around (tiles): City Hall Plaza, Black Market, Fruckee's pond, Garage
  const ANCHORS = [[46, 58.5], [8.5, 62.5], [54.5, 38.5], [69.5, 72.5]];
  const KEY = 'valp_mystery', ITEM_AT = 3;

  let o = null, ready = false, today = '', kase = null, people = [], spr = [null, null];
  let save = { d: '', heard: [], wrong: [], res: '', total: 0, streak: 0, last: '', intro: '' };
  const T = () => o.T;
  const now = () => { try { return o.time(); } catch (e) { return 0; } };
  const param = (() => { try { return new URLSearchParams(location.search).get('mystery'); } catch (e) { return null; } })();
  const dayKey = d => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const theDay = () => (param && /^\d{4}-\d\d-\d\d$/.test(param) ? param : dayKey());
  function rng(seed) {                  // mulberry32 on a string hash (same as town_npc.js)
    let h = 1779033703;
    for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const shuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- today's case (same for everybody on the same date) ----------
  //   looks = 3 bits: 1 = purple, 2 = ribbon (else top hat), 4 = sunglasses. The fake has `c`; the 3 others each
  //   differ from it in exactly ONE thing, so every clue is needed.
  function caseOf(day) {
    const r = rng('mystery-' + day), c = Math.floor(r() * 8);
    const looks = shuffle([c, c ^ 1, c ^ 2, c ^ 4], r);
    const fake = looks.indexOf(c);
    const tellers = shuffle(NPC_IDS.slice(), r).slice(0, 3), order = shuffle([0, 1, 2], r);
    const clues = tellers.map((npc, i) => ({ npc, trait: order[i], neg: r() < 0.4 }));
    const cousins = shuffle(COUSINS.slice(), r);
    return { day, fake, looks, clues, cousins, lines: looks.map(() => Math.floor(r() * LINES.length)) };
  }
  const bit = (look, trait) => (look >> trait) & 1;
  const clueText = cl => { const v = bit(kase.looks[kase.fake], cl.trait), t = TRAIT[cl.trait]; return L(cl.neg ? t.neg[v] : t.pos[v]); };
  const looksText = look => TRAIT.map((t, i) => L(t.show[bit(look, i)])).join(' · ');

  // ---------- saved progress (this device) ----------
  function store() {
    try { localStorage.setItem(KEY, JSON.stringify(save)); localStorage.setItem('valp_mystery_solved', String(save.total)); } catch (e) { /* ignore */ }
  }
  function loadSave() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; save = Object.assign(save, s); } catch (e) { /* ignore */ }
    save.total = +save.total || 0; save.streak = +save.streak || 0;
    if (!Array.isArray(save.heard)) save.heard = [];
    if (!Array.isArray(save.wrong)) save.wrong = [];
  }
  function rollDay() {
    today = theDay(); kase = caseOf(today);
    if (save.d !== today) { save.d = today; save.heard = []; save.wrong = []; save.res = ''; store(); }
    spawn();
  }
  const open = () => !save.res;                 // today's case still running
  const heardN = () => kase.clues.filter(c => save.heard.includes(c.npc)).length;

  // ---------- the 4 suspects ----------
  function spawn() {
    people = kase.looks.map((look, i) => {
      const [ax, ay] = ANCHORS[i], pos = o.walkableNear(ax * T(), ay * T(), 2);
      return { i, look, ax: pos.x, ay: pos.y, x: pos.x, y: pos.y, tx: pos.x, ty: pos.y, dir: 0, anim: 0, state: 'pause',
        timer: 1 + Math.random() * 3, bubble: '', bubbleUntil: 0, nextBubble: now() + 4 + i * 3 + Math.random() * 4, gone: false,
        flee: null, spot: null };
    });
    // a solved case: the fake has left town already; the cousins stay around for the day
    if (save.res) people[kase.fake].gone = true;
    for (let k = o.spots.length - 1; k >= 0; k--) if (o.spots[k].mystery) o.spots.splice(k, 1);
    for (const s of people) { s.spot = { id: 'mystery', mystery: true, who: s.i, px: s.x, py: s.y, rad: 1.4 * T(), name: 'Fruckee?' }; o.spots.push(s.spot); }
  }
  const cleared = s => save.wrong.includes(s.i) || (save.res && s.i !== kase.fake);
  const nameOf = s => cleared(s) ? '✅ ' + L(kase.cousins[s.i]) : fill(L(TX.tag), { n: s.i + 1 });

  // ---------- init ----------
  async function init(opts) {
    o = opts;
    try {
      const [g, p] = await Promise.all([o.getSprite('fruckee'), o.loadImg('images/character/imposter_fruckee_purple_walk.png')]);
      spr[0] = g; spr[1] = p ? { img: p, sheet: true } : g;
    } catch (e) { return false; }
    if (!spr[0] || !spr[0].img) return false;
    loadSave(); rollDay();
    ready = true;
    // once a day: a pop-up note (waits in town.js's note line, never over the first-visit tour)
    if (open() && save.intro !== today) setTimeout(showToast, 9000);
    return true;
  }
  function showToast() {
    if (!ready || !open() || save.intro === today) return;
    save.intro = today; store();
    const d = document.createElement('div');
    d.className = 'townToast';
    d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:30;max-width:min(92vw,420px);background:#1d2340;color:#fff;'
      + 'border:3px solid #ff8fa3;border-radius:10px;padding:10px 14px;font-size:14px;cursor:pointer;transition:opacity .6s;text-align:center';
    d.textContent = L(TX.toast);
    d.onclick = () => { d.remove(); openBook(); };
    document.body.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; }, 8000);
    setTimeout(() => d.remove(), 8700);
  }

  // ---------- update ----------
  function update(dt) {
    if (!ready) return;
    if (theDay() !== today) rollDay();
    const t = now(), p = o.player();
    for (const s of people) {
      if (s.gone) continue;
      if (s.flee) {                              // caught (or laughing away): run off, then leave town
        s.flee.time -= dt; s.anim += dt * 15;
        const v = o.RUN * 1.25 * dt, nx = s.x + s.flee.dx * v, ny = s.y + s.flee.dy * v;
        if (!o.blocked(nx, s.y)) s.x = nx; else s.flee.dx *= -1;
        if (!o.blocked(s.x, ny)) s.y = ny; else s.flee.dy *= -1;
        s.dir = Math.abs(s.flee.dx) > Math.abs(s.flee.dy) ? (s.flee.dx < 0 ? 1 : 2) : (s.flee.dy < 0 ? 3 : 0);
        if (s.flee.time <= 0) { s.gone = true; s.flee = null; }
        s.spot.px = s.x; s.spot.py = s.y; s.spot.rad = 0;
        continue;
      }
      const near = Math.hypot(p.x - s.x, p.y - s.y);
      if (near < 1.6 * T()) {                    // stop and look at you
        s.state = 'pause'; s.timer = Math.max(s.timer, 1);
        s.dir = Math.abs(p.x - s.x) > Math.abs(p.y - s.y) ? (p.x < s.x ? 1 : 2) : (p.y < s.y ? 3 : 0);
      }
      s.timer -= dt;
      if (s.state === 'walk') {
        const dx = s.tx - s.x, dy = s.ty - s.y, d = Math.hypot(dx, dy);
        if (d < 4 || s.timer <= 0) { s.state = 'pause'; s.timer = 1.5 + Math.random() * 3; }
        else {
          const v = o.WALK * 0.75 * dt, vx = dx / d * v, vy = dy / d * v;
          s.anim += dt * 8;
          if (!o.blocked(s.x + vx, s.y)) s.x += vx; else s.timer = 0;
          if (!o.blocked(s.x, s.y + vy)) s.y += vy; else s.timer = 0;
          s.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0);
        }
      } else if (s.timer <= 0) {                 // wander, but stay near their own place
        const n = o.walkableNear(s.ax, s.ay, 3.5);
        s.tx = n.x; s.ty = n.y; s.state = 'walk'; s.timer = 3.5 + Math.random() * 2.5;
      }
      if (t >= s.nextBubble) {
        s.nextBubble = t + 9 + Math.random() * 8;
        if (near < 7 * T() && !cleared(s)) { s.bubble = L(near < 3 * T() ? TX.nervous : LINES[(kase.lines[s.i] + Math.floor(t / 20)) % LINES.length]); s.bubbleUntil = t + 3.5; }
      }
      s.spot.px = s.x; s.spot.py = s.y;
    }
  }

  // ---------- talking ----------
  const spotName = sp => { const s = people[sp.who]; return s ? nameOf(s) : 'Fruckee?'; };
  function interact(sp) {
    const s = people[sp.who]; if (!s || s.gone || s.flee) return;
    const esc = o.esc;
    let html = `<div style="display:flex;gap:10px;align-items:center;margin-bottom:6px"><canvas id="mysPic" width="64" height="64" style="image-rendering:pixelated;background:#2a2f45;border-radius:8px;flex:none"></canvas><div>`;
    if (cleared(s)) html += `<p style="margin:0">${esc(fill(L(TX.cousin), { name: L(kase.cousins[s.i]) }))}</p>`;
    else html += `<p style="margin:0">"${esc(L(LINES[kase.lines[s.i]]))}"</p>`;
    html += `<p class="hint" style="margin:4px 0 0">${esc(looksText(s.look))}</p></div></div>`;
    if (open() && !cleared(s)) {
      html += clueBox();
      html += `<p class="hint">${esc(fill(L(TX.tries), { n: 2 - save.wrong.length }))}</p>`
        + `<button class="btn gold wide" type="button" id="mysAccuse">${esc(L(TX.accuse))}</button>`;
    } else if (!open()) html += `<p>${esc(L(save.res === 'win' ? TX.doneWin : TX.doneLose))}</p>`;
    html += `<button class="btn ghost wide" type="button" id="mysBook" style="margin-top:6px">${esc(L(TX.book))}</button>`;
    o.openPanel(fill(L(TX.tag), { n: s.i + 1 }), html);
    paintPic(document.getElementById('mysPic'), s);
    const a = document.getElementById('mysAccuse'); if (a) a.onclick = () => accuse(s);
    const b = document.getElementById('mysBook'); if (b) b.onclick = openBook;
  }
  function paintPic(c, s) {
    if (!c) return;
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    const sp = spr[bit(s.look, 0)];
    if (sp && sp.img) g.drawImage(sp.img, 0, 0, 32, 32, 0, 4, 64, 64);   // front frame, 2x
    g.font = '22px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(bit(s.look, 1) ? '🎀' : '🎩', 32, 12);
    if (bit(s.look, 2)) { g.font = '18px sans-serif'; g.fillText('🕶️', 32, 34); }
  }
  function clueBox() {
    const esc = o.esc, got = kase.clues.filter(c => save.heard.includes(c.npc));
    return `<div style="background:#f3e2b8;color:#3a2a12;border:3px solid #8a5a2b;border-radius:8px;padding:8px 10px;margin-top:8px">`
      + `<b>${esc(fill(L(TX.clues), { n: got.length }))}</b><br>`
      + (got.length ? got.map(c => `• ${esc(L(NPC_SHORT[c.npc]))}: ${esc(clueText(c))}`).join('<br>') : esc(L(TX.noClue)))
      + `</div>`;
  }
  function openBook() {
    if (!ready) return;
    const esc = o.esc;
    let html = `<p>${esc(L(TX.intro))}</p>`;
    if (open()) html += clueBox() + `<p class="hint">${esc(fill(L(TX.tries), { n: 2 - save.wrong.length }))}</p>`;
    else html += `<p><b>${esc(L(save.res === 'win' ? TX.doneWin : TX.doneLose))}</b></p>`;
    html += `<h3 style="margin:10px 0 4px">${esc(L(TX.suspects))}</h3>`
      + people.map(s => `<div style="padding:3px 0">${s.i + 1}. ${esc(looksText(s.look))}${cleared(s) ? ' — ✅ ' + esc(L(kase.cousins[s.i])) + ' (' + esc(L(TX.cleared)) + ')' : (!open() && s.i === kase.fake ? ' — 🕵️' : '')}</div>`).join('')
      + `<p class="hint">${esc(L(TX.findHint))}</p>`
      + (save.total < ITEM_AT ? `<p class="hint">${esc(fill(L(TX.toward), { n: ITEM_AT - save.total }))}</p>` : '')
      + (save.streak > 1 ? `<p class="hint">${esc(fill(L(TX.streak), { n: save.streak }))}</p>` : '');
    o.openPanel(L(TX.title), html);
  }
  function accuse(s) {
    if (!open() || cleared(s)) return;
    const t = now(), p = o.player();
    const away = () => { const dx = s.x - p.x, dy = s.y - p.y, l = Math.hypot(dx, dy) || 1; return { dx: dx / l, dy: dy / l, time: 2.4 }; };
    if (s.i === kase.fake) {
      const yest = dayKey(new Date(new Date(today + 'T12:00:00').getTime() - 864e5));
      save.res = 'win'; save.total++; save.streak = save.last === yest ? save.streak + 1 : 1; save.last = today; store();
      try { localStorage.setItem('valp_imposter_caught', String((parseInt(localStorage.getItem('valp_imposter_caught') || '0', 10) || 0) + 1)); } catch (e) { /* ignore */ }
      let extra = '';
      if (save.total >= ITEM_AT && window.VALPWear && VALPWear.give && !(VALPWear.has && VALPWear.has('sleuth'))) { if (VALPWear.give('sleuth')) extra = L(TX.gotItem); }
      s.flee = away(); s.bubble = L(TX.caughtBub); s.bubbleUntil = t + 2.4;
      o.blip && o.blip();
      o.closePanel();
      const esc = o.esc;
      o.openPanel(L(TX.title), `<p style="font-size:16px"><b>${esc(fill(L(TX.win), { n: save.total }))}</b></p>`
        + (save.wrong.length ? '' : `<p>${esc(L(TX.perfect))}</p>`)
        + (save.streak > 1 ? `<p>${esc(fill(L(TX.streak), { n: save.streak }))}</p>` : '')
        + (extra ? `<p>${esc(extra)}</p>` : save.total < ITEM_AT ? `<p class="hint">${esc(fill(L(TX.toward), { n: ITEM_AT - save.total }))}</p>` : '')
        + `<p class="hint">${esc(looksText(s.look))}</p>`);
      return;
    }
    save.wrong.push(s.i);
    const esc = o.esc;
    let html = `<p><b>${esc(L(TX.wrong))}</b></p><p>${esc(fill(L(TX.cousin), { name: L(kase.cousins[s.i]) }))}</p>`;
    if (save.wrong.length >= 2) {
      save.res = 'lose'; save.streak = 0; store();
      const f = people[kase.fake];
      if (f && !f.gone) { f.flee = (() => { const dx = f.x - p.x, dy = f.y - p.y, l = Math.hypot(dx, dy) || 1; return { dx: dx / l, dy: dy / l, time: 2.4 }; })(); f.bubble = L(TX.laughBub); f.bubbleUntil = t + 2.4; }
      html += `<p>${esc(fill(L(TX.lose), { n: kase.fake + 1 }))}</p><p class="hint">${esc(looksText(kase.looks[kase.fake]))}</p>`;
    } else {
      store();
      html += clueBox() + `<p class="hint">${esc(fill(L(TX.tries), { n: 2 - save.wrong.length }))}</p>`;
    }
    o.closePanel();
    o.openPanel(L(TX.title), html);
  }

  // the clue box inside a townsperson's talk panel (js/town_npc.js openTalk)
  function npcHtml(id, sleeping) {
    if (!ready || !open() || !NPC_IDS.includes(id)) return '';
    const esc = o ? o.esc : (x => x);
    const cl = kase.clues.find(c => c.npc === id);
    if (cl && !save.heard.includes(id)) { save.heard.push(id); store(); }
    const body = cl ? `${esc(L(LEAD[id]))} ${esc(clueText(cl))}` : esc(L(TX.noSaw));
    return `<div style="background:#2a1f3a;border:3px solid #ff8fa3;border-radius:8px;padding:8px 10px;margin-top:8px">`
      + `<b>${esc(L(TX.clueHead))}</b> ${cl ? `(${heardN()}/3)` : ''}<br>${sleeping ? esc(L(TX.sleepTalk)) + ' ' : ''}${body}`
      + `<br><button class="btn small ghost" type="button" onclick="VALPMystery.openBook()" style="margin-top:6px">${esc(L(TX.book))}</button></div>`;
  }

  // ---------- drawing ----------
  //   colour = which sheet, hat = wardrobe item drawn by js/town_wear.js, sunglasses = the 'shades' face item on top
  function drawLook(look, x, y, dir, frame) {
    o.drawChar(spr[bit(look, 0)], x, y, dir, frame, bit(look, 1) ? 'ribbon' : 'tophat');
    if (bit(look, 2) && window.VALPWear) VALPWear.drawOn('shades', spr[bit(look, 0)], x, y, dir, frame);
  }
  const CYCLE = [1, 0, 2, 0];
  function draw(list) {
    if (!ready) return;
    for (const s of people) {
      if (s.gone) continue;
      list.push({ y: s.y, x: s.x, mystery: true, draw: () => drawLook(s.look, s.x, s.y, s.dir, s.state === 'walk' || s.flee ? CYCLE[Math.floor(s.anim) % 4] : 0) });
    }
  }
  function drawScreen(toS) {
    if (!ready) return;
    const t = now(), W = innerWidth, H = innerHeight;
    for (const s of people) {
      if (s.gone) continue;
      const [sx, sy] = toS(s.x, s.y - 41);
      if (sx < -100 || sy < -60 || sx > W + 100 || sy > H + 60) continue;
      o.tag(sx, sy, nameOf(s), cleared(s) ? '#b4ef8e' : '#ff8fa3');
      if (s.bubbleUntil > t && s.bubble) o.bubble(sx, sy - 13, s.bubble);
    }
  }
  function minimap(ctx, mx, my, sc) {
    if (!ready || !open()) return;
    ctx.fillStyle = '#ff8fa3';
    for (const s of people) if (!s.gone && !cleared(s)) { ctx.beginPath(); ctx.arc(mx + s.x * sc, my + s.y * sc, 2.5, 0, Math.PI * 2); ctx.fill(); }
  }
  // 📋 Today list row (js/town_today.js)
  function todayRow() {
    if (!ready) return null;
    return { id: 'mystery', text: open() ? fill(L(TX.row), { n: heardN() }) : L(TX.rowDone), done: !open(), go: openBook };
  }

  // ---------- tests ----------
  const _debug = day => {
    const k = day ? caseOf(day) : kase;
    return { day: k.day, fake: k.fake + 1, looks: k.looks.map(l => looksText(l)), clues: k.clues.map(c => ({ npc: c.npc, trait: TRAIT[c.trait].k, neg: c.neg })),
      save: JSON.parse(JSON.stringify(save)), at: people.map(s => [+(s.x / T()).toFixed(1), +(s.y / T()).toFixed(1), s.gone]) };
  };
  const _gather = () => { const p = o.player(); people.forEach((s, i) => { s.x = s.ax = p.x + (i - 1.5) * 1.5 * T(); s.y = s.ay = p.y - 1.4 * T(); s.tx = s.x; s.ty = s.y; s.state = 'pause'; s.timer = 30; }); };
  const _reset = () => { save.d = ''; store(); rollDay(); };
  return { init, update, spotName, interact, draw, drawScreen, minimap, openBook, npcHtml, todayRow,
    busy: () => ready && open(),
    hasClue: id => !!(ready && open() && kase.clues.some(c => c.npc === id) && !save.heard.includes(id)), _debug, _gather, _reset, _accuse: i => accuse(people[i]) };
})();
