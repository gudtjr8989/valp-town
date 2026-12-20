// VALP Town - Lunar New Year festival (설날 / Tết Nguyên Đán), by each viewer's OWN local date.
//
//   2027: Tết (Vietnam) = Sat Feb 6, 설날 (Korea) = Sun Feb 7 (Korea AeroSpace Administration almanac; Korean
//   holiday Feb 6-9). Festival week in town = Feb 3 - Feb 14. Outside those days this file shows nothing.
//
//   - Red lanterns on every street lamp of the two big avenues, with lantern strings between the lamps.
//     At dusk/night they glow (screen-space glow after the sky, like the fireworks).
//   - 🧧 Lucky envelope stand on the VALP Tower plaza (left of the Christmas tree spot): once a day you open
//     an envelope (세뱃돈 / lì xì). Inside: a wardrobe item (4 festival items, js/town_wear.js unlock {lunar}),
//     then once you have them all, a New Year wish. Cosmetic only: NO gold, no server, no SQL. Guests too.
//   - 🎲 Yut-nori mat on the plaza (right of the tree spot): [E] -> yut.html. Plus a small festival pill under the
//     top buttons with a D-day and a [🎲 윷놀이] button; × hides it for the day.
//   - Once a day, a short welcome toast (same top spot as the Christmas / New Year toasts).
//
//   Art: lanterns / envelope / mat are emoji drawn on a small canvas and scaled up without smoothing (chunky
//   pixels, same trick as js/town_wear.js). Drop images/lunar/lantern.png or images/lunar/envelope.png (square,
//   any size) and add its name to ART below: the picture then replaces the emoji.
//
//   Test: town.html?preview=lunar                       -> pretend it is the festival (default day 2027-02-07)
//         town.html?preview=lunar&lunarday=2027-02-03   -> pretend that local day (works without preview too)
//         add &hour=20 for night (js/town_sky.js).  Preview uses its own storage key, so it never eats the real
//         envelope of that day.   VALPLunar._test.state() / .reset()
//
//   town.js calls: init(opts) once, spotName(s), interact(s), draw(list) (world, sorted), drawScreen(toS).
//   opts = { T, ctx, spots, esc, openPanel, tag, zoom, player }.
window.VALPLunar = (() => {
  const L = (v, vars) => VALPLang.pick(v, vars);
  const lang = () => (window.VALPLang && VALPLang.get && VALPLang.get()) || 'en';

  // ---------- dates ----------
  // per year: Tết (vi) and 설날 (ko) can be one day apart because Vietnam is UTC+7 and Korea UTC+9.
  const YEARS = {
    2027: { tet: '2027-02-06', seol: '2027-02-07', from: '2027-02-03', to: '2027-02-14', animal: 'goat' }
  };
  const QS = new URLSearchParams(location.search);
  const PREVIEW = QS.get('preview') === 'lunar';
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => {
    const q = QS.get('lunarday');
    if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    return PREVIEW ? '2027-02-07' : ymd(new Date());
  };
  const yearInfo = day => YEARS[+day.slice(0, 4)] || null;
  function season(day) {                     // the year's info when `day` is inside the festival week, else null
    const y = yearInfo(day);
    if (!y) return PREVIEW ? YEARS[2027] : null;
    if (day >= y.from && day <= y.to) return y;
    return PREVIEW ? y : null;
  }
  const dayNum = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5;
  // the big day for the reader: Korean -> 설날, Vietnamese -> Tết, English -> the earlier one
  const bigDay = y => lang() === 'ko' ? y.seol : y.tet;

  const TX = {
    title:    { en: 'Lunar New Year festival', ko: '설날 축제', vi: 'Lễ hội Tết' },
    dLeft:    { en: '🏮 Lunar New Year in {n} days', ko: '🏮 설날 D-{n}', vi: '🏮 Còn {n} ngày nữa là Tết' },
    dEve:     { en: '🏮 Lunar New Year is tomorrow!', ko: '🏮 내일은 설날!', vi: '🏮 Ngày mai là Tết!' },
    dDay:     { en: '🎉 Happy Lunar New Year!', ko: '🎉 새해 복 많이 받으세요!', vi: '🎉 Chúc Mừng Năm Mới!' },
    dAfter:   { en: '🏮 Lunar New Year festival', ko: '🏮 설날 축제 주간', vi: '🏮 Tuần lễ hội Tết' },
    yutBtn:   { en: '🎲 Yut', ko: '🎲 윷놀이', vi: '🎲 Yut' },
    envNew:   { en: ' · 🧧 1 envelope', ko: ' · 🧧 세뱃돈 1', vi: ' · 🧧 1 lì xì' },
    hide:     { en: 'Hide for today', ko: '오늘은 숨기기', vi: 'Ẩn hôm nay' },
    toast:    { en: '🏮 Lunar New Year festival week! Lanterns are up all over town. Open a 🧧 lucky envelope every day at the VALP Tower plaza, and play Yut-nori together.',
                ko: '🏮 설날 축제 주간이에요! 마을 곳곳에 등불을 달았어요. VALP 타워 광장에서 매일 🧧 세뱃돈 봉투를 열고, 다 같이 윷놀이도 해요.',
                vi: '🏮 Tuần lễ hội Tết! Đèn lồng treo khắp thị trấn. Mỗi ngày mở một bao 🧧 lì xì ở quảng trường tháp VALP, và cùng chơi Yut-nori nhé.' },
    toastDay: { en: '🧧 Happy Lunar New Year, VALP! Come to the VALP Tower plaza for your lucky envelope.',
                ko: '🧧 새해 복 많이 받으세요, VALP! VALP 타워 광장에서 세뱃돈 받아 가세요.',
                vi: '🧧 Chúc Mừng Năm Mới, VALP! Đến quảng trường tháp VALP nhận lì xì nhé.' },
    stand:    { en: '🧧 Lucky envelope', ko: '🧧 세뱃돈 받기', vi: '🧧 Nhận lì xì' },
    standDone:{ en: '🧧 See you tomorrow', ko: '🧧 내일 또 받아요', vi: '🧧 Mai nhận tiếp' },
    mat:      { en: '🎲 Yut-nori mat', ko: '🎲 윷놀이 멍석', vi: '🎲 Chiếu Yut-nori' },
    envTitle: { en: 'Lucky envelope', ko: '세뱃돈', vi: 'Lì xì' },
    hello:    { en: 'Happy Lunar New Year! Here is today\'s lucky red envelope. Tap it to open.',
                ko: '새해 복 많이 받으세요! 오늘의 세뱃돈 봉투예요. 눌러서 열어 보세요.',
                vi: 'Chúc mừng năm mới! Đây là bao lì xì hôm nay. Chạm để mở nhé.' },
    tap:      { en: 'Tap the envelope', ko: '봉투를 눌러요', vi: 'Chạm vào bao lì xì' },
    got:      { en: 'You got {e} {name}!', ko: '{e} {name}을(를) 받았어요!', vi: 'Bạn nhận được {e} {name}!' },
    gotSub:   { en: 'It is in your wardrobe 👒 for good. Only for fun: no gold inside.', ko: '옷장 👒에 계속 남아요. 꾸미기용이라 골드는 없어요.', vi: 'Món này ở trong tủ đồ 👒 mãi mãi. Chỉ để trang trí, không có vàng.' },
    wearNow:  { en: 'Wear it now', ko: '지금 쓰기', vi: 'Đội ngay' },
    later:    { en: 'Later', ko: '나중에', vi: 'Để sau' },
    wishHead: { en: 'A New Year wish for you', ko: '오늘의 덕담', vi: 'Lời chúc năm mới cho bạn' },
    doneToday:{ en: 'You already opened today\'s envelope. Come back tomorrow for another one!', ko: '오늘 세뱃돈은 이미 받았어요. 내일 또 와요!', vi: 'Hôm nay bạn đã nhận lì xì rồi. Mai quay lại nhận tiếp nhé!' },
    count:    { en: 'Festival items: {n} / {t}', ko: '설날 아이템: {n} / {t}', vi: 'Đồ lễ hội: {n} / {t}' },
    days:     { en: 'Envelopes opened: {n}', ko: '연 봉투: {n}개', vi: 'Đã mở: {n} bao' },
    yutHead:  { en: 'Yut-nori time!', ko: '설날엔 윷놀이!', vi: 'Chơi Yut-nori ngày Tết!' },
    yutText:  { en: 'Throw the four sticks and race your pieces home. Play with friends online, or with the CPU.',
                ko: '윷가락 네 개를 던져 말을 집으로! 친구들과 온라인으로, 또는 CPU와 한 판 해요.',
                vi: 'Tung bốn que và đưa quân về nhà. Chơi online với bạn bè, hoặc với máy.' },
    yutGo:    { en: '🎲 Play Yut-nori', ko: '🎲 윷놀이 하러 가기', vi: '🎲 Chơi Yut-nori' },
    infoText: { en: 'Lanterns are up on both big avenues. 🧧 One lucky envelope a day at the VALP Tower plaza (4 festival items to collect). 🎲 Yut-nori mat next to it.',
                ko: '큰길 두 곳에 등불을 달았어요. 🧧 VALP 타워 광장에서 하루에 한 번 세뱃돈 봉투 (설날 아이템 4개 모으기). 🎲 바로 옆에 윷놀이 멍석.',
                vi: 'Đèn lồng treo trên hai đại lộ. 🧧 Mỗi ngày một bao lì xì ở quảng trường tháp VALP (4 món đồ lễ hội để sưu tầm). 🎲 Chiếu Yut-nori ngay bên cạnh.' },
    dates:    { en: 'Tết: {tet} · Seollal: {seol} (your local date)', ko: '설날: {seol} · 베트남 뗏: {tet}', vi: 'Tết: {tet} · Seollal (Hàn Quốc): {seol}' },
    go:       { en: '📍 Walk to the plaza', ko: '📍 광장으로 가기', vi: '📍 Đến quảng trường' }
  };
  // New Year wishes (덕담 / lời chúc) for when every festival item is collected
  const WISHES = [
    { en: 'May this year bring you good health and many laughs.', ko: '올해도 건강하고 웃을 일 가득하길!', vi: 'Chúc bạn năm mới mạnh khỏe và luôn vui cười.' },
    { en: 'May every rally go your way this year.', ko: '올해는 집결마다 승리하길!', vi: 'Chúc bạn năm nay đánh trận nào thắng trận đó.' },
    { en: 'May your family be happy and your days be calm.', ko: '가족 모두 행복하고 평안한 한 해 되길!', vi: 'Chúc gia đình bạn hạnh phúc, an khang.' },
    { en: 'May all your wishes come true this year.', ko: '올해 바라는 일 모두 이루어지길!', vi: 'Chúc bạn vạn sự như ý.' },
    { en: 'May luck follow you like a good friend.', ko: '복이 좋은 친구처럼 따라다니길!', vi: 'Chúc may mắn luôn theo bạn như một người bạn tốt.' },
    { en: 'May you sleep well and wake up rich in joy.', ko: '푹 자고 기쁨 부자로 일어나길!', vi: 'Chúc bạn ngủ ngon và thức dậy thật nhiều niềm vui.' },
    { en: 'May the VALP family grow even closer this year.', ko: '올해 VALP 가족이 더 가까워지길!', vi: 'Chúc gia đình VALP năm nay càng gắn bó.' },
    { en: 'Ten thousand things as you wish!', ko: '만사형통!', vi: 'Vạn sự như ý!' }
  ];
  // the 4 festival items (defined in js/town_wear.js ITEMS with unlock { lunar: 1 })
  const GIFTS = ['lantern', 'lamb', 'kite', 'blossom'];

  // places (tiles). The plaza below VALP Tower: tree spot (45.5, 45). Street lamps: x = 4, 12, ... 92 on rows 51 and 16
  // (same loop as js/town_sky.js / build.py); row 51 stops before x = 84.
  const STAND = { x: 42.6, y: 45.8 }, MAT = { x: 48.8, y: 46.2 };
  const LAMPS = [];
  for (const ry of [51, 16]) for (let x = 4; x < 96; x += 8) { if (ry === 51 && x >= 84) continue; LAMPS.push({ x: x + 0.5, ry }); }
  const LAMP_TOP = 38;                       // px above the lamp's row where the rope is tied (just under the lamp head)

  const KEY = PREVIEW ? 'valp_lunar_preview' : 'valp_lunar';      // { days: { 'YYYY-MM-DD': itemId|'wish' } }
  const HIDE = 'valp_lunar_hide', TOAST = 'valp_lunar_toast';
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return { days: v.days || {} }; } catch (e) { return { days: {} }; } };
  const save = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const wearHas = id => !!(window.VALPWear && VALPWear.has && VALPWear.has(id));
  const itemOf = id => window.VALPWear && VALPWear.ITEMS && VALPWear.ITEMS.find(i => i[0] === id);

  let o = null, on = false, info = null, standSpot = null, matSpot = null, pillEl = null;
  const T = () => o.T;

  // ---------- pictures: emoji -> 16x16 canvas -> chunky pixels; images/lunar/<name>.png replaces it ----------
  const pics = {};
  const ART = [];                            // names that have a file in images/lunar/ (add 'lantern' etc. when the art lands)
  function emojiPic(emo, px) {
    const c = document.createElement('canvas'); c.width = c.height = px;
    const g = c.getContext('2d');
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = Math.round(px * 0.9) + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    g.fillText(emo, px / 2, px / 2 + 1);
    return c;
  }
  function pic(name, emo) {
    if (pics[name]) return pics[name];
    pics[name] = emojiPic(emo, 16);
    if (!ART.includes(name)) return pics[name];
    const im = new Image();
    im.onload = () => { if (im.naturalWidth) pics[name] = im; };
    im.onerror = () => {};
    im.src = 'images/lunar/' + name + '.png';
    return pics[name];
  }

  // ---------- sound: two soft bells, made in code, silent when the volume is 0 ----------
  let ac = null;
  function chime() {
    try {
      if (window.VALPSound && VALPSound.level() === 0) return;
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = ac.currentTime;
      [[784, 0], [1046, 0.12], [1318, 0.24]].forEach(([f, d]) => {
        const os = ac.createOscillator(), g = ac.createGain();
        os.type = 'triangle'; os.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0 + d); g.gain.exponentialRampToValueAtTime(0.12, t0 + d + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 0.7);
        os.connect(g); g.connect(ac.destination); os.start(t0 + d); os.stop(t0 + d + 0.75);
      });
    } catch (e) { /* no audio */ }
  }

  // ---------- init ----------
  function init(opts) {
    o = opts;
    info = season(today());
    if (!info) return false;
    on = true;
    standSpot = { id: 'lunar_envelope', lunar: true, kind: 'env', px: STAND.x * T(), py: (STAND.y + 0.5) * T(), rad: 1.4 * T(), name: 'LUCKY ENVELOPE' };
    matSpot = { id: 'lunar_yut', lunar: true, kind: 'yut', px: MAT.x * T(), py: (MAT.y + 0.4) * T(), rad: 1.6 * T(), name: 'YUT' };
    o.spots.push(standSpot, matSpot);
    pic('lantern', '🏮'); pic('envelope', '🧧'); pic('yut', '🎲');
    mountPill();
    setTimeout(toast, 1500);
    return true;
  }

  const openedToday = () => !!load().days[today()];
  function spotName(s) {
    if (s.kind === 'yut') return L(TX.mat);
    return openedToday() ? L(TX.standDone) : L(TX.stand);
  }
  function interact(s) {
    if (!on) return;
    if (s.kind === 'yut') return yutPanel();
    envPanel();
  }

  // ---------- the envelope panel ----------
  const countLine = () => {
    const n = GIFTS.filter(wearHas).length;
    return o.esc(L(TX.count, { n, t: GIFTS.length })) + ' · ' + GIFTS.map(id => wearHas(id) ? (itemOf(id) || [, '🎁'])[1] : '▫️').join(' ')
      + ' · ' + o.esc(L(TX.days, { n: Object.keys(load().days).length }));
  };
  const CSS = `<style>
    @keyframes lnShake{0%,100%{transform:rotate(0)}20%{transform:rotate(-8deg)}40%{transform:rotate(7deg)}60%{transform:rotate(-4deg)}80%{transform:rotate(3deg)}}
    @keyframes lnPop{0%{transform:scale(.2);opacity:0}60%{transform:scale(1.25);opacity:1}100%{transform:scale(1)}}
    @keyframes lnRay{to{transform:rotate(360deg)}}
    @keyframes lnFall{0%{transform:translateY(-20px) rotate(0);opacity:0}15%{opacity:1}100%{transform:translateY(130px) rotate(200deg);opacity:0}}
    .lnBox{display:block;margin:10px auto 4px;font-size:72px;line-height:1;background:none;border:0;cursor:pointer;animation:lnShake 1.1s infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.35))}
    .lnWrap{position:relative;text-align:center;min-height:118px;overflow:hidden}
    .lnRay{position:absolute;left:50%;top:50%;width:170px;height:170px;margin:-85px 0 0 -85px;border-radius:50%;background:repeating-conic-gradient(rgba(255,90,90,.45) 0 12deg,transparent 12deg 30deg);animation:lnRay 6s linear infinite;pointer-events:none}
    .lnItem{position:relative;font-size:76px;line-height:118px;animation:lnPop .6s ease-out both}
    .lnPetal{position:absolute;top:0;font-size:16px;animation:lnFall 1.8s ease-in forwards;pointer-events:none}
    .lnBtns{display:flex;gap:8px;justify-content:center;margin-top:8px;flex-wrap:wrap}
    .lnSay{display:flex;gap:10px;align-items:center}
    .lnSay .f{font-size:52px;flex:none}
    .lnSay .b{background:#fff;color:#2a2034;border:3px solid #2a2034;border-radius:10px;padding:8px 10px;font-size:14px;line-height:1.45}
    .lnWish{background:#7a1d24;color:#ffe9a8;border:2px solid #ffd166;border-radius:10px;padding:10px;text-align:center;font-size:16px;line-height:1.5;margin:6px 0}
  </style>`;
  const say = (face, t) => `<div class="lnSay"><span class="f">${face}</span><div class="b">${o.esc(t)}</div></div>`;
  function envPanel() {
    const esc = o.esc, done = load().days[today()];
    let html = CSS;
    if (!done) {
      html += say('🏮', L(TX.hello));
      html += `<div class="lnWrap" id="lnWrap"><button type="button" class="lnBox" id="lnBox" aria-label="${esc(L(TX.tap))}">🧧</button>
        <p class="hint" style="margin:0">${esc(L(TX.tap))}</p></div><div id="lnOut"></div>`;
    } else {
      html += say('🏮', L(TX.doneToday));
      if (done === 'wish') html += `<div class="lnWish">${esc(L(wishOf(today())))}</div>`;
    }
    html += `<p class="hint" id="lnCount" style="text-align:center;margin-top:10px">${countLine()}</p>`;
    o.openPanel('🧧 ' + L(TX.envTitle), html);
    const box = document.getElementById('lnBox');
    if (box) box.onclick = openEnvelope;
  }
  const wishOf = day => WISHES[Math.abs(dayNum(day) * 7 + 3) % WISHES.length];
  function openEnvelope() {
    const g = load(), day = today();
    if (g.days[day]) return;
    const left = GIFTS.filter(id => !wearHas(id));
    const id = left.length ? left[Math.floor(Math.random() * left.length)] : '';
    g.days[day] = id || 'wish'; save(g);
    if (id && window.VALPWear) VALPWear.give(id, false);
    chime();
    const it = id && itemOf(id), esc = o.esc;
    const wrap = document.getElementById('lnWrap'), out = document.getElementById('lnOut');
    const petals = Array.from({ length: 10 }, (_, i) => `<span class="lnPetal" style="left:${6 + i * 9}%;animation-delay:${(i % 5) * 0.12}s">${i % 2 ? '🌼' : '🌸'}</span>`).join('');
    if (wrap) wrap.innerHTML = `<div class="lnRay"></div>${petals}<div class="lnItem">${it ? it[1] : '🍊'}</div>`;
    if (out) out.innerHTML = it
      ? `<p style="text-align:center;font-size:17px;margin:4px 0"><b>${esc((window.VALPJosa || (x => x))(L(TX.got).replace('{e}', it[1]).replace('{name}', L(it[3]))))}</b></p>
         <p class="hint" style="text-align:center">${esc(L(TX.gotSub))}</p>
         <div class="lnBtns"><button type="button" class="btn" id="lnWear">${esc(L(TX.wearNow))}</button><button type="button" class="btn ghost" id="lnLater">${esc(L(TX.later))}</button></div>`
      : `<p class="hint" style="text-align:center;margin:2px 0">${esc(L(TX.wishHead))}</p><div class="lnWish">${esc(L(wishOf(day)))}</div>`;
    const cnt = document.getElementById('lnCount'); if (cnt) cnt.innerHTML = countLine();
    const close = () => { const b = document.getElementById('panelClose'); if (b) b.click(); };
    const w = document.getElementById('lnWear'); if (w) w.onclick = () => { VALPWear.wear(id); close(); };
    const l = document.getElementById('lnLater'); if (l) l.onclick = close;
    refreshPill();
  }

  function yutPanel() {
    const esc = o.esc;
    const html = CSS + say('🎲', L(TX.yutText))
      + `<div class="lnBtns" style="margin-top:14px"><a class="btn" href="yut.html">${esc(L(TX.yutGo))}</a></div>`;
    o.openPanel('🎲 ' + L(TX.yutHead), html);
  }
  function infoPanel() {
    const esc = o.esc;
    const html = CSS + say('🏮', L(TX.infoText))
      + `<p class="hint" style="text-align:center;margin-top:10px">${esc(L(TX.dates, { tet: info.tet.slice(5).replace('-', '/'), seol: info.seol.slice(5).replace('-', '/') }))}</p>`
      + `<div class="lnBtns"><button type="button" class="btn" id="lnEnv">🧧 ${esc(L(TX.envTitle))}</button><a class="btn" href="yut.html">${esc(L(TX.yutGo))}</a>`
      + `<button type="button" class="btn ghost" id="lnHide">${esc(L(TX.hide))}</button></div>`
      + `<p class="hint" id="lnCount" style="text-align:center;margin-top:10px">${countLine()}</p>`;
    o.openPanel('🏮 ' + L(TX.title), html);
    const e = document.getElementById('lnEnv'); if (e) e.onclick = envPanel;
    const h = document.getElementById('lnHide');
    if (h) h.onclick = () => { try { localStorage.setItem(HIDE, today()); } catch (x) { /* ignore */ } refreshPill(); const b = document.getElementById('panelClose'); if (b) b.click(); };
  }

  // ---------- toast (once a day, same spot as the other town toasts) ----------
  function toast() {
    const day = today(), big = day === bigDay(info);
    try { if (localStorage.getItem(TOAST) === day) return; localStorage.setItem(TOAST, day); } catch (e) { /* ignore */ }
    const d = document.createElement('div');
    d.textContent = L(big ? TX.toastDay : TX.toast);
    d.className = 'townToast'; d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);max-width:min(92vw,520px);z-index:30;'
      + 'background:rgba(110,22,30,.95);color:#fff;border:2px solid #ffd166;border-radius:10px;padding:10px 14px;'
      + 'font:13px/1.45 Galmuri11,Trebuchet MS,sans-serif;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.4);cursor:pointer;transition:opacity .6s';
    d.onclick = () => d.remove();
    document.body.appendChild(d);
    refreshPill();
    setTimeout(() => { d.style.opacity = '0'; }, 9000);
    setTimeout(() => d.remove(), 9700);
  }

  // ---------- the festival pill (DOM, under the top buttons / Today chip / event banner) ----------
  function pillText() {
    const day = today(), big = bigDay(info), n = dayNum(big) - dayNum(day);
    const head = n > 1 ? L(TX.dLeft, { n }) : n === 1 ? L(TX.dEve) : (day === info.tet || day === info.seol) ? L(TX.dDay) : n === 0 ? L(TX.dDay) : L(TX.dAfter);
    return head + (openedToday() ? '' : L(TX.envNew));
  }
  function mountPill() {
    const st = document.createElement('style');
    st.textContent = `#lunarPill{position:fixed;left:50%;transform:translateX(-50%);z-index:6;display:flex;align-items:center;gap:6px;
        background:rgba(122,24,32,.93);color:#fff;border:2px solid #ffd166;border-radius:14px;padding:3px 4px 3px 10px;
        font:bold 12px/1.3 Galmuri11,Trebuchet MS,sans-serif;box-shadow:0 3px 12px rgba(0,0,0,.35);white-space:nowrap;max-width:94vw}
      #lunarPill[hidden]{display:none}
      #lunarPill.left{left:10px;transform:none;max-width:calc(100vw - 20px)}
      #lunarPill.left .tx{white-space:normal}
      #lunarPill .tx{cursor:pointer;overflow:hidden;text-overflow:ellipsis}
      #lunarPill a{background:#ffd166;color:#5a1418;border-radius:10px;padding:2px 8px;text-decoration:none;font-weight:bold}
      #lunarPill .x{background:none;border:0;color:#ffd9a8;font:bold 14px sans-serif;cursor:pointer;padding:0 4px}`;
    document.head.appendChild(st);
    pillEl = document.createElement('div');
    pillEl.id = 'lunarPill'; pillEl.hidden = true;
    pillEl.innerHTML = `<span class="tx"></span><a href="yut.html"></a><button type="button" class="x" aria-label="hide">×</button>`;
    pillEl.querySelector('.tx').onclick = infoPanel;
    pillEl.querySelector('.x').onclick = () => { try { localStorage.setItem(HIDE, today()); } catch (e) { /* ignore */ } refreshPill(); };
    ['pointerdown', 'touchstart', 'mousedown'].forEach(n => pillEl.addEventListener(n, e => e.stopPropagation(), { passive: true }));
    document.body.appendChild(pillEl);
    setInterval(refreshPill, 1000);
  }
  const toastUp = () => [...document.body.children].some(d => d.tagName === 'DIV' && d.style.position === 'fixed'
    && d.style.top === '64px' && d.style.zIndex === '30' && d.style.opacity !== '0');
  function refreshPill() {
    if (!pillEl) return;
    const hud = document.getElementById('hud');
    let hidden = false; try { hidden = localStorage.getItem(HIDE) === today(); } catch (e) { /* ignore */ }
    if (hidden || !hud || hud.hidden || toastUp()) { pillEl.hidden = true; return; }
    pillEl.querySelector('.tx').textContent = pillText();
    pillEl.querySelector('a').textContent = L(TX.yutBtn);
    // stack under whatever is at the top: the buttons, the 📋 Today chip/box, the event banner
    let y = hud.getBoundingClientRect().bottom;
    for (const id of ['todayBox', 'evBanner']) {
      const e = document.getElementById(id);
      if (e && !e.hidden) { const r = e.getBoundingClientRect(); if (r.height && r.top < 220) y = Math.max(y, r.bottom); }
    }
    pillEl.style.top = Math.round(Math.min(240, y + 6)) + 'px';
    pillEl.classList.toggle('left', innerWidth < 720);
    pillEl.hidden = false;
  }

  // ---------- world drawing ----------
  let t0 = performance.now();
  const clock = () => (performance.now() - t0) / 1000;
  function lantern(ctx, x, y, s, swing) {      // x, y = where the string ties on (top centre); s = size px
    const im = pic('lantern', '🏮');
    ctx.save(); ctx.translate(x, y); ctx.rotate(swing);
    ctx.fillStyle = '#3a1a14'; ctx.fillRect(-0.5, 0, 1, 3);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, -s / 2, 2, s, s);
    ctx.restore();
  }
  // a sagging rope from a to b with lanterns hanging at fractions `at`
  function rope(ctx, ax, ay, bx, by, sag, at, phase) {
    const pt = f => [ax + (bx - ax) * f, ay + (by - ay) * f + sag * 4 * f * (1 - f)];
    ctx.strokeStyle = '#5a2a20'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(ax, ay);
    for (let i = 1; i <= 12; i++) { const [x, y] = pt(i / 12); ctx.lineTo(x, y); }
    ctx.stroke();
    const tt = clock();
    at.forEach((f, i) => { const [x, y] = pt(f); lantern(ctx, x, y, 14, Math.sin(tt * 1.6 + phase + i * 1.3) * 0.08); });
  }
  function lampsInView() {
    const p = o.player(), z = o.zoom() || 1, hw = innerWidth / z / 2 + 300, hh = innerHeight / z / 2 + 200, t = T();
    return LAMPS.filter(l => Math.abs(l.x * t - p.x) < hw && Math.abs(l.ry * t - p.y) < hh);
  }
  function draw(list) {
    if (!on) return;
    const ctx = o.ctx, t = T();
    // lanterns on the street lamps + strings to the next lamp on the same row
    for (const l of lampsInView()) {
      const x = l.x * t, y = l.ry * t - LAMP_TOP;
      const next = LAMPS.find(m => m.ry === l.ry && m.x === l.x + 8);
      list.push({ y: l.ry * t + 1, x, draw: () => {
        if (next) rope(ctx, x + 4, y, next.x * t - 4, y, 18, [0.2, 0.5, 0.8], l.x);
        lantern(ctx, x + 7, y - 2, 12, Math.sin(clock() * 1.4 + l.x) * 0.06);
      } });
    }
    // 🧧 envelope stand: a little red table with an envelope basket
    const sx = STAND.x * t, sy = STAND.y * t, done = openedToday();
    list.push({ y: sy, x: sx, building: true, draw: () => {
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(sx - 16, sy - 2, 32, 5);
      ctx.fillStyle = '#5a1418'; ctx.fillRect(sx - 14, sy - 12, 3, 11); ctx.fillRect(sx + 11, sy - 12, 3, 11);    // legs
      ctx.fillStyle = '#b3242e'; ctx.fillRect(sx - 16, sy - 16, 32, 5);                                         // table top
      ctx.fillStyle = '#ffd166'; ctx.fillRect(sx - 16, sy - 12, 32, 1);
      ctx.imageSmoothingEnabled = false;
      const bob = done ? 0 : Math.round(Math.sin(clock() * 3) * 1.5);
      ctx.drawImage(pic('envelope', '🧧'), sx - 10, sy - 34 + bob, 20, 20);
      if (!done) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(clock() * 5); ctx.fillStyle = '#fff6c0'; ctx.fillRect(sx + 9, sy - 34 + bob, 2, 2); ctx.globalAlpha = 1; }
      lantern(ctx, sx - 13, sy - 30, 10, Math.sin(clock() * 1.5) * 0.08);
      lantern(ctx, sx + 13, sy - 30, 10, Math.sin(clock() * 1.5 + 1) * 0.08);
    } });
    // 🎲 yut mat: straw mat (멍석) with four sticks on it, flat on the grass
    const mx = MAT.x * t, my = MAT.y * t;
    list.push({ y: my - 20, x: mx, draw: () => {
      ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(mx - 25, my - 13, 52, 26);
      ctx.fillStyle = '#c9a25c'; ctx.fillRect(mx - 26, my - 15, 52, 26);
      ctx.fillStyle = '#b38a46';
      for (let i = 0; i < 26; i += 3) ctx.fillRect(mx - 26, my - 15 + i, 52, 1);
      ctx.fillStyle = '#7a1d24'; ctx.fillRect(mx - 26, my - 15, 52, 2); ctx.fillRect(mx - 26, my + 9, 52, 2);
      const sticks = [[-12, -8, 0.3], [-4, -2, -0.2], [5, -9, 0.15], [12, -1, -0.35]];
      for (const [dx, dy, r] of sticks) {
        ctx.save(); ctx.translate(mx + dx, my + dy); ctx.rotate(r);
        ctx.fillStyle = '#3a2416'; ctx.fillRect(-2, -1, 4, 13);
        ctx.fillStyle = '#f3e2b8'; ctx.fillRect(-1.5, -0.5, 3, 12);
        ctx.fillStyle = '#b3242e'; ctx.fillRect(-1.5, 4, 3, 1); ctx.fillRect(-1.5, 7, 3, 1);
        ctx.restore();
      }
    } });
  }

  // screen space after the sky: warm glow around each lantern at dusk / night
  function drawScreen(toS) {
    if (!on) return;
    const h = window.VALPSky && VALPSky.hour ? VALPSky.hour() : 12;
    const dark = h >= 19 || h < 5.5 ? 1 : h >= 17 ? (h - 17) / 2 : h < 7 ? (7 - h) / 1.5 : 0;
    if (dark <= 0.05) return;
    const ctx = o.ctx, t = T(), z = o.zoom() || 1, W = innerWidth, H = innerHeight;
    const low = window.VALPPerf && VALPPerf.low, tt = clock();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const glow = (wx, wy, r, k) => {
      const [a, b] = toS(wx, wy);
      if (a < -80 || b < -80 || a > W + 80 || b > H + 80) return;
      const rr = r * z, al = 0.38 * dark * k * (0.9 + 0.1 * Math.sin(tt * 3 + wx));
      if (low) { ctx.fillStyle = `rgba(255,110,60,${al * 0.5})`; ctx.fillRect(a - rr / 2, b - rr / 2, rr, rr); return; }
      const gr = ctx.createRadialGradient(a, b, 0, a, b, rr);
      gr.addColorStop(0, `rgba(255,150,80,${al})`); gr.addColorStop(0.4, `rgba(255,70,50,${al * 0.45})`); gr.addColorStop(1, 'rgba(255,60,40,0)');
      ctx.fillStyle = gr; ctx.fillRect(a - rr, b - rr, rr * 2, rr * 2);
    };
    for (const l of lampsInView()) {
      const x = l.x * t, y = l.ry * t - LAMP_TOP;
      glow(x + 7, y + 6, 22, 1);
      if (LAMPS.find(m => m.ry === l.ry && m.x === l.x + 8)) {
        const bx = (l.x + 8) * t - 4, ax = x + 4;
        for (const f of [0.2, 0.5, 0.8]) glow(ax + (bx - ax) * f, y + 18 * 4 * f * (1 - f) + 9, 26, 0.9);
      }
    }
    glow(STAND.x * t, STAND.y * t - 24, 34, 1.1);
    ctx.restore();
  }

  return {
    init, spotName, interact, draw, drawScreen,
    active: () => on,
    _test: {
      state: () => ({ on, day: today(), opened: load().days, pill: pillEl && !pillEl.hidden ? pillEl.textContent : null }),
      reset: () => { try { localStorage.removeItem(KEY); localStorage.removeItem(HIDE); localStorage.removeItem(TOAST); } catch (e) { /* ignore */ } refreshPill(); },
      env: () => envPanel(), open: () => openEnvelope(), info: () => infoPanel()
    }
  };
})();
