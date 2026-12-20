// VALP Town - hidden friendship hearts (친밀도 하트).
//
//   Every pair of members slowly becomes closer when they do things together:
//     💧 water the other one's pot (+3), 👋 send an emote right next to them in town (+1),
//     🎮 play an online game together for a minute (+2, noted by js/net.js). Each once per friend per day.
//   The heart color (black -> purple -> blue -> green -> yellow -> orange -> red) is shown ONLY to you:
//   a small heart beside the name of people walking in town, a line in their home panel, and the 💞 list.
//   Nobody else can see how close you are with someone (the server only answers about your own pairs).
//
//   Server: supabase/friends.sql (get_my_hearts, friend_note). Until it is run, this file switches itself off.
//   Guests: off (hearts are between members).
//
//   town.js calls: init(), emoted(), watered(name), homeLine(name), drawScreen(toS, list).
window.VALPFriends = (() => {
  const L = v => VALPLang.pick(v);
  const fill = (s, vars) => String(s).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? vars[k] : m));
  const TX = {
    title:   { en: '💞 My friendships', ko: '💞 나의 친밀도', vi: '💞 Tình bạn của tôi' },
    secret:  { en: '🔒 Only you can see these hearts. Your friends see their own hearts, never yours.',
               ko: '🔒 이 하트는 나만 볼 수 있어요. 친구는 자기 하트만 보고, 내 하트는 못 봐요.',
               vi: '🔒 Chỉ bạn thấy những trái tim này. Bạn bè chỉ thấy tim của họ, không thấy của bạn.' },
    how:     { en: 'Hearts grow when you do things together (once per friend per day each):',
               ko: '함께 무언가를 하면 하트가 자라요 (친구마다 하루 한 번씩):',
               vi: 'Tim lớn lên khi hai bạn làm gì đó cùng nhau (mỗi việc một lần mỗi ngày với mỗi người):' },
    howWater:{ en: '💧 Water their pot by their door: +3', ko: '💧 친구 집 앞 화분에 물 주기: +3', vi: '💧 Tưới chậu cây trước nhà họ: +3' },
    howEmo:  { en: '👋 Send an emote (Q) standing next to them: +1', ko: '👋 친구 바로 옆에서 이모트(Q) 보내기: +1', vi: '👋 Gửi biểu cảm (Q) khi đứng cạnh họ: +1' },
    howPlay: { en: '🎮 Play an online arcade game together for a minute: +2', ko: '🎮 오락실 온라인 게임을 1분 넘게 같이 하기: +2', vi: '🎮 Chơi game online cùng nhau hơn 1 phút: +2' },
    howBoth: { en: 'What your friend does with you counts too. Hearts never go down.', ko: '친구가 나에게 해 준 것도 함께 쌓여요. 하트는 절대 줄지 않아요.', vi: 'Những gì bạn bè làm với bạn cũng được tính. Tim không bao giờ giảm.' },
    empty:   { en: 'No hearts yet. Say hi 👋 next to someone in town, or water a friend\'s pot!', ko: '아직 하트가 없어요. 마을에서 누군가 옆에서 👋 인사하거나 친구 화분에 물을 줘 보세요!', vi: 'Chưa có tim nào. Hãy chào 👋 cạnh ai đó trong thị trấn hoặc tưới cây cho bạn!' },
    next:    { en: '{n} more to {color}', ko: '{color}까지 {n}', vi: 'Còn {n} tới {color}' },
    max:     { en: 'Best friends!', ko: '최고의 친구!', vi: 'Bạn thân nhất!' },
    today:   { en: 'Today:', ko: '오늘:', vi: 'Hôm nay:' },
    homeLine:{ en: '{heart} You & {name}: {color} 🔒', ko: '{heart} 나와 {name}님: {color} 🔒', vi: '{heart} Bạn & {name}: {color} 🔒' },
    homeNone:{ en: '🤍 You & {name}: no heart yet 🔒', ko: '🤍 나와 {name}님: 아직 하트 없음 🔒', vi: '🤍 Bạn & {name}: chưa có tim 🔒' },
    plus:    { en: '💗 +{n} {name}', ko: '💗 +{n} {name}', vi: '💗 +{n} {name}' },
    levelUp: { en: '{heart} You and {name} are now {color}!', ko: '{heart} {name}님과 {color}가 됐어요!', vi: '{heart} Bạn và {name} giờ là {color}!' },
    hudBtn:  { en: 'My friendships', ko: '나의 친밀도', vi: 'Tình bạn' },
    close:   { en: 'Close', ko: '닫기', vi: 'Đóng' }
  };
  // heart colors (points needed). A pair can gain up to 12 points a day, a usual day 1-4.
  const LV = [
    { at: 0,   c: '#55556a', e: '🖤', n: { en: 'black heart', ko: '검정 하트', vi: 'tim đen' } },
    { at: 5,   c: '#b07bff', e: '💜', n: { en: 'purple heart', ko: '보라 하트', vi: 'tim tím' } },
    { at: 15,  c: '#4aa3ff', e: '💙', n: { en: 'blue heart', ko: '파랑 하트', vi: 'tim xanh dương' } },
    { at: 35,  c: '#46d16a', e: '💚', n: { en: 'green heart', ko: '초록 하트', vi: 'tim xanh lá' } },
    { at: 60,  c: '#ffd23f', e: '💛', n: { en: 'yellow heart', ko: '노랑 하트', vi: 'tim vàng' } },
    { at: 100, c: '#ff9a3c', e: '🧡', n: { en: 'orange heart', ko: '주황 하트', vi: 'tim cam' } },
    { at: 150, c: '#ff4d6d', e: '❤️', n: { en: 'red heart', ko: '빨강 하트', vi: 'tim đỏ' } }
  ];
  const level = pts => { let i = 0; while (i + 1 < LV.length && pts >= LV[i + 1].at) i++; return i; };
  const EMO_RANGE = 4;          // tiles: "right next to them"
  const POINTS = { water: 3, emote: 1, play: 2 };

  let o = null, on = false, btn = null;
  const hearts = new Map();     // lower name -> { name, pts, today: Set('emote' | 'play' | 'water') }
  const fx = [];                // pop-up texts over people: { name, text, color, born, life }
  const now = () => o.time();
  const lower = s => String(s || '').toLowerCase();
  const day = () => new Date().toISOString().slice(0, 10);   // UTC day, like the server

  function setRows(rows) {
    for (const r of rows || []) {
      const k = lower(r.game_name);
      hearts.set(k, { name: r.game_name, pts: Number(r.points) || 0, today: new Set(r.today || []) });
    }
  }
  async function load() {
    try { setRows(await o.rpc('get_my_hearts')); return true; }
    catch (e) { console.warn('friend hearts off', e); return false; }
  }

  // which heart color I last saw for each friend (this device), so a heart that grew while I was away gets a little "it grew!"
  const SEEN = 'valp_hearts_seen';
  function checkGrown() {
    let seen = {};
    try { seen = JSON.parse(localStorage.getItem(SEEN) || '{}') || {}; } catch (e) { seen = {}; }
    const first = !Object.keys(seen).length, grown = [];
    for (const [k, h] of hearts) {
      const lv = level(h.pts);
      if (!first && lv > 0 && lv > (seen[k] | 0)) grown.push(h);
      seen[k] = lv;
    }
    try { localStorage.setItem(SEEN, JSON.stringify(seen)); } catch (e) { /* ignore */ }
    if (grown.length) setTimeout(() => toast(grown.map(h => fill(L(TX.levelUp), { heart: LV[level(h.pts)].e, name: h.name, color: L(LV[level(h.pts)].n) })).join('\n')), 3000);
  }
  function rememberLevel(k, lv) {
    try { const s = JSON.parse(localStorage.getItem(SEEN) || '{}') || {}; s[k] = lv; localStorage.setItem(SEEN, JSON.stringify(s)); } catch (e) { /* ignore */ }
  }
  function toast(text) {
    const d = document.createElement('div');
    d.textContent = text;
    d.className = 'townToast'; d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);max-width:min(92vw,480px);z-index:30;white-space:pre-line;'
      + 'background:rgba(48,20,40,.95);color:#fff;border:2px solid #ff8fc0;border-radius:10px;padding:10px 14px;'
      + 'font:13px/1.45 Galmuri11,Trebuchet MS,sans-serif;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.4);cursor:pointer;transition:opacity .6s';
    d.onclick = () => d.remove();
    document.body.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; }, 6500);
    setTimeout(() => d.remove(), 7200);
  }

  // points went up for a friend: pop "+n" over them, and a bigger note when the heart changes color
  function gained(name, add, pts) {
    const k = lower(name), h = hearts.get(k) || { name, pts: 0, today: new Set() };
    const before = level(h.pts);
    h.pts = pts != null ? pts : h.pts + add; hearts.set(k, h);
    const after = level(h.pts);
    fx.push({ name: k, text: fill(L(TX.plus), { n: add, name: h.name }), color: '#ff9fd0', born: now(), life: 2.4 });
    if (after > before) {
      fx.push({ name: k, text: fill(L(TX.levelUp), { heart: LV[after].e, name: h.name, color: L(LV[after].n) }), color: LV[after].c, born: now() + 0.5, life: 4.5, big: true });
      rememberLevel(k, after);
    }
  }
  async function note(names, kind) {
    const tag = kind === 1 ? 'emote' : 'play';
    try {
      const rows = await o.rpc('friend_note', { p_names: names, p_kind: kind });
      for (const r of rows || []) {
        const k = lower(r.game_name);
        if (r.fresh) gained(r.game_name, POINTS[tag], Number(r.points));
        else if (!hearts.has(k)) hearts.set(k, { name: r.game_name, pts: Number(r.points) || 0, today: new Set() });
        hearts.get(k).today.add(tag);
      }
    } catch (e) { console.warn('friend_note', e); }
  }

  // town.js: I just sent an emote. Everyone standing next to me (members only, once a day each) gets +1 with me.
  const tried = new Set();      // 'day|name' asked this session (also for names the server did not know: guests)
  function emoted() {
    if (!on) return;
    const pp = o.player(), T = o.T, d = day(), names = [];
    for (const x of o.others().values()) {
      if (!x.known || Math.hypot(x.x - pp.x, x.y - pp.y) > EMO_RANGE * T) continue;
      const k = lower(x.name), h = hearts.get(k);
      if ((h && h.today.has('emote')) || tried.has(d + '|' + k)) continue;
      tried.add(d + '|' + k); names.push(x.name);
    }
    if (names.length) note(names.slice(0, 8), 1);
  }
  // town.js: I watered a friend's pot (first time today). The server already counted it (pot_gifts).
  function watered(name) {
    if (!on) return;
    const h = hearts.get(lower(name));
    if (h && h.today.has('water')) return;
    gained(name, POINTS.water, null);
    hearts.get(lower(name)).today.add('water');
  }

  // a line for someone's home panel (only for me to see)
  function homeLine(name) {
    if (!on || !name || lower(name) === lower(o.me)) return '';
    const h = hearts.get(lower(name)), esc = o.esc;
    if (!h) return `<p class="hint">${esc(fill(L(TX.homeNone), { name }))}</p>`;
    const lv = LV[level(h.pts)];
    return `<p class="hint">${heartSpan(lv)} ${esc(fill(L(TX.homeLine), { heart: '', name, color: L(lv.n) }).trim())}</p>`;
  }
  const heartSpan = lv => `<span style="color:${lv.c};font-size:16px;text-shadow:0 0 1px #fff,0 0 2px #fff">♥</span>`;

  function openList() {
    const esc = o.esc;
    const rows = [...hearts.values()].sort((a, b) => b.pts - a.pts || a.name.localeCompare(b.name));
    const list = rows.length ? rows.map(h => {
      const i = level(h.pts), lv = LV[i], nx = LV[i + 1];
      const pct = nx ? Math.round((h.pts - lv.at) / (nx.at - lv.at) * 100) : 100;
      const todayIcons = [h.today.has('water') ? '💧' : '', h.today.has('emote') ? '👋' : '', h.today.has('play') ? '🎮' : ''].join('');
      return `<div style="display:flex;align-items:center;gap:10px;padding:7px 4px;border-bottom:1px solid rgba(255,255,255,.08)">
        <div style="width:22px;text-align:center">${heartSpan(lv)}</div>
        <div style="flex:1;min-width:0">
          <div><b>${esc(h.name)}</b> <span class="hint" style="margin:0">· ${esc(L(lv.n))}</span>${todayIcons ? ` <span title="${esc(L(TX.today))}">${todayIcons}</span>` : ''}</div>
          <div style="height:6px;background:rgba(255,255,255,.12);border-radius:3px;margin-top:4px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${lv.c}"></div></div>
          <div class="hint" style="margin:2px 0 0;font-size:11px">${esc(nx ? fill(L(TX.next), { n: nx.at - h.pts, color: L(nx.n) }) : L(TX.max))}</div>
        </div></div>`;
    }).join('') : `<p>${esc(L(TX.empty))}</p>`;
    const scale = LV.map(lv => `<span title="${esc(L(lv.n))}" style="color:${lv.c};font-size:15px;text-shadow:0 0 1px #fff">♥</span>`).join(' → ');
    o.openPanel(L(TX.title), `
      <p class="hint" style="margin-top:0">${esc(L(TX.secret))}</p>
      <div style="max-height:46vh;overflow:auto;margin:6px 0">${list}</div>
      <p class="hint" style="margin-bottom:2px">${esc(L(TX.how))}</p>
      <p class="hint" style="margin:0">${esc(L(TX.howWater))}<br>${esc(L(TX.howEmo))}<br>${esc(L(TX.howPlay))}</p>
      <p class="hint">${esc(L(TX.howBoth))}</p>
      <p style="text-align:center;margin:4px 0">${scale}</p>`);
  }
  function makeButton() {
    const hud = document.getElementById('hud'); if (!hud) return;
    btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'friendsBtn'; btn.className = 'btn';
    btn.style.cssText = 'background:#4a1f3d;color:#ffd0ea;border-color:#ff8fc0';
    btn.textContent = '💞'; btn.title = L(TX.hudBtn);
    btn.onclick = e => { e.currentTarget.blur(); openList(); };
    const g = document.getElementById('guideBtn');
    hud.insertBefore(btn, g ? g.nextSibling : null);
  }

  async function init(opts) {
    o = opts;
    if (o.isGuest) return false;
    if (!(await load())) return false;
    on = true;
    makeButton();
    checkGrown();
    return true;
  }

  // a heart drawn on the canvas (screen pixels), (x, y) = its middle
  function drawHeart(ctx, x, y, r, color) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.beginPath();
    ctx.moveTo(0, r * 0.9);
    ctx.bezierCurveTo(-r * 1.3, -r * 0.1, -r * 0.7, -r * 1.2, 0, -r * 0.45);
    ctx.bezierCurveTo(r * 0.7, -r * 1.2, r * 1.3, -r * 0.1, 0, r * 0.9);
    ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.restore();
  }
  // after the name tags: a small heart left of each friend's name tag, and the pop-up texts
  function drawScreen(toS, list) {
    if (!on) return;
    const ctx = o.ctx, t = now(), where = {};
    ctx.font = 'bold 12px Galmuri11, Trebuchet MS, sans-serif';   // same font as town.js tag(), to find the tag's left edge
    for (const e of list || []) {
      if (!e.live || !e.name) continue;
      const k = lower(e.name), [sx, sy] = toS(e.x, e.y - 34);
      where[k] = [sx, sy];
      const h = hearts.get(k); if (!h) continue;
      const w = ctx.measureText(e.name).width + 12;
      drawHeart(ctx, sx - w / 2 - 10, sy, 7, LV[level(h.pts)].c);
    }
    for (let i = fx.length - 1; i >= 0; i--) {
      const f = fx[i], age = t - f.born;
      if (age > f.life) { fx.splice(i, 1); continue; }
      if (age < 0) continue;
      let pos = where[f.name];
      if (!pos) { const pp = o.player(); pos = toS(pp.x, pp.y - 34); }   // friend left: show it over me
      ctx.globalAlpha = Math.min(1, (f.life - age) / 0.6);
      ctx.font = 'bold 12px Galmuri11, Trebuchet MS, sans-serif';
      const half = ctx.measureText(f.text).width / 2 + 8, x = Math.max(half, Math.min(innerWidth - half, pos[0]));   // keep it on screen
      o.tag(x, pos[1] - 22 - (f.big ? 30 : 0) - Math.min(age, 2) * (f.big ? 4 : 10), f.text, f.color);
      ctx.globalAlpha = 1;
    }
  }

  // for tests: VALPFriends._debug()
  const _debug = () => ({ on, hearts: [...hearts.values()].map(h => ({ name: h.name, pts: h.pts, lv: level(h.pts), today: [...h.today] })) });
  return { init, emoted, watered, homeLine, drawScreen, level, _debug };
})();
