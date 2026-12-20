// VALP Town: 🎯 Daily quests (2026-12-20). Shared by every page (js/valp.js loads it, like online_here.js).
//
//   Every UTC day (9 AM Korea) the town shows 3 small quests in the 📋 Today list (js/town_today.js):
//   slot 1 is always "play 2 different games", slots 2-3 come from the pool below, picked by the day number
//   so everyone gets the same quests. Finishing all 3 gives ⭐ 1 quest star; stars unlock 🎯 badges on me.html.
//
//   How a quest is judged (no SQL, no extra network, this device only):
//     - On a game page (VALPOnline.game(page).kind solo/together, or run/platform) being open and visible
//       for 20 s counts as "played" -> today's game list.
//     - wave: town.js calls VALPQuests.mark('wave') when I send an emote.
//     - pot: town gives potDone(); word/fortune/npc read those features' own saved records.
//   Keys: valp_quests = { d: UTC day, q: [3 quest ids], g: [game page ids played today], m: { mark: 1 }, done: bool }
//         valp_quests_days = number of days with all 3 done (= quest stars, read by me.js)
//         valp_quests_ever = game page ids ever played (for "try a game you never played")
//   v2 (2026-12-20 polish): on a weekend quest day (Sat/Sun UTC) slot 3 is 👹 "hit the World Boss" (worldboss.html, practice counts).
//     A small toast shows quest progress on any page ("🎯 2/3"), and finishing all 3 on a game page gives the ⭐ right there.
//     nextReset() = ms until the new quests, nextBadge() = { need, ic } for the next 🎯 badge on me.html (1 / 7 / 30 stars).
//   Test hooks: VALPQuests.state(), VALPQuests.mark(id), VALPQuests.played(page), VALPQuests._pick(dayIndex, ctx)
window.VALPQuests = (() => {
  if (window.VALPQuests) return window.VALPQuests;
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const json = (k, def) => { try { const v = JSON.parse(get(k)); return v == null ? def : v; } catch (e) { return def; } };
  const utcDay = () => new Date().toISOString().slice(0, 10);
  const EPOCH = Date.UTC(2026, 11, 20);                        // word.js and fortune.js count days from here
  const dayIndex = () => Math.floor((Date.now() - EPOCH) / 864e5);
  const localDay = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const EXTRA_GAMES = ['run', 'platform', 'fishing', 'worldboss'];          // pages that may be missing from online_here's list

  function load() {
    const s = json('valp_quests', {}) || {};
    if (s.d !== utcDay()) return { d: utcDay(), q: null, g: [], m: {}, done: false };
    return { d: s.d, q: Array.isArray(s.q) ? s.q : null, g: Array.isArray(s.g) ? s.g.filter(x => typeof x === 'string') : [], m: s.m || {}, done: !!s.done };
  }
  const save = s => set('valp_quests', JSON.stringify(s));
  const stars = () => +get('valp_quests_days') || 0;

  function mark(id) { const s = load(); if (!s.m[id]) { s.m[id] = 1; save(s); } }
  function played(page) {
    const before = progress();
    const s = load();
    const ever = json('valp_quests_ever', []);
    const list = Array.isArray(ever) ? ever : [];
    if (!list.includes(page)) { list.push(page); set('valp_quests_ever', JSON.stringify(list.slice(-80))); if (list.length > 1) s.m.newgame = 1; }
    if (!s.g.includes(page)) s.g.push(page);
    save(s);
    report(before);
  }
  const kindOf = page => { const g = window.VALPOnline && VALPOnline.game && VALPOnline.game(page); return g ? g.kind : (EXTRA_GAMES.includes(page) ? 'solo' : null); };
  const togetherPlayed = s => s.g.some(p => kindOf(p) === 'together');

  // ---------- the quest pool ----------
  //   id, text (en/ko/vi, {n} = progress), avail(ctx), progress(s, ctx) -> [have, need]
  const Q = {
    games2:   { ic: '🎮', en: 'Play 2 different games {n}/2', ko: '서로 다른 게임 2개 하기 {n}/2', vi: 'Chơi 2 trò khác nhau {n}/2', need: 2, have: s => s.g.length },
    wave:     { ic: '👋', en: 'Send an emote in town (😊 button)', ko: '마을에서 이모트 보내기 (😊 버튼)', vi: 'Gửi biểu cảm trong thị trấn (nút 😊)', have: s => s.m.wave ? 1 : 0 },
    pot:      { ic: '💧', en: 'Water your pot', ko: '우리 집 화분에 물 주기', vi: 'Tưới chậu cây của bạn', avail: c => c.hasPot, have: (s, c) => (s.m.pot || (c.potDone && c.potDone())) ? 1 : 0 },
    npc:      { ic: '🧑‍🌾', en: 'Help a townsperson with an errand', ko: '마을 사람 부탁 하나 들어주기', vi: 'Giúp một người dân làm việc vặt', avail: c => c.hasNpc,
      have: () => { const n = json('valp_npc', {}); return n && n.d === localDay() && Array.isArray(n.done) && n.done.length ? 1 : 0; } },
    word:     { ic: '🔤', en: 'Solve the Word of the Day', ko: '오늘의 단어 풀기', vi: 'Giải Từ của ngày', have: () => (json('valp_word_stats', {}) || {}).lastDoneDay === dayIndex() ? 1 : 0 },
    fortune:  { ic: '🥠', en: 'Open a fortune cookie', ko: '포춘 쿠키 열어 보기', vi: 'Mở bánh may mắn', have: () => { const f = json('valp_fortune', {}); return f && f.today && f.today.day === dayIndex() ? 1 : 0; } },
    together: { ic: '🤝', en: 'Play a "together" game (CPU is fine)', ko: '"같이 하는" 게임 한 판 (CPU랑도 OK)', vi: 'Chơi một trò "cùng nhau" (với máy cũng được)', have: s => togetherPlayed(s) ? 1 : 0 },
    newgame:  { ic: '✨', en: 'Try a game you never played', ko: '안 해 본 게임 해 보기', vi: 'Thử một trò chưa từng chơi', have: s => s.m.newgame ? 1 : 0 },
    fish:     { ic: '🎣', en: 'Go fishing at the pond', ko: '연못에서 낚시하기', vi: 'Đi câu cá ở ao', have: s => s.g.includes('fishing') ? 1 : 0 },
    boss:     { ic: '👹', en: 'Fight the Weekend World Boss once', ko: '주말 월드보스 한 판 도전하기', vi: 'Đánh Trùm cuối tuần một lượt', have: s => s.g.includes('worldboss') ? 1 : 0 },
    games3:   { ic: '🕹️', en: 'Play 3 different games {n}/3', ko: '서로 다른 게임 3개 하기 {n}/3', vi: 'Chơi 3 trò khác nhau {n}/3', need: 3, have: s => s.g.length }
  };
  const POOL = ['wave', 'pot', 'npc', 'word', 'fortune', 'together', 'newgame', 'fish'];

  // same quests for everyone on the same day: a tiny seeded shuffle of what this player can do
  function pick(di, ctx) {
    const pool = POOL.filter(id => !Q[id].avail || Q[id].avail(ctx));
    let x = (di * 2654435761 + 12345) >>> 0;
    const rnd = () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const first = di % 7 === 6 ? 'games3' : 'games2';         // one day a week asks for 3 games
    const wd = new Date(EPOCH + di * 864e5).getUTCDay();      // 6 Sat, 0 Sun: the Giant Frank weekend (Korea)
    return [first, pool[0], wd === 6 || wd === 0 ? 'boss' : pool[1]];
  }

  // ---------- read by the town's 📋 Today list ----------
  const L = v => { const g = window.VALPLang ? VALPLang.get() : 'en'; return v[g] || v.en; };
  function list(ctx) {
    const s = load();
    if (!s.q || s.q.some(id => !Q[id])) { s.q = pick(dayIndex(), ctx || {}); save(s); }
    return s.q.map(id => {
      const d = Q[id], need = d.need || 1, have = Math.min(need, d.have(s, ctx || {}));
      if (id === 'pot' && have && !s.m.pot) mark('pot');
      return { id, ic: d.ic, text: L(d).replace('{n}', have), done: have >= need };
    });
  }
  // ---------- progress toast on any page (only once the town has picked today's quests) ----------
  function progress() {
    const s = load(); if (!s.q || s.q.some(id => !Q[id])) return null;
    return s.q.map(id => { const d = Q[id], need = d.need || 1; let have = 0; try { have = Math.min(need, d.have(s, {})); } catch (e) { have = 0; } return { id, ic: d.ic, text: L(d).replace('{n}', have), have, done: have >= need }; });
  }
  const TT = {
    head: { en: '🎯 Daily quest', ko: '🎯 오늘의 퀘스트', vi: '🎯 Nhiệm vụ hôm nay' },
    done: { en: 'done!', ko: '완료!', vi: 'xong!' },
    all:  { en: '🎯 All 3 quests done! ⭐ +1 (total {n})', ko: '🎯 퀘스트 3개 모두 완료! ⭐ +1 (모두 {n}개)', vi: '🎯 Xong cả 3 nhiệm vụ! ⭐ +1 (tổng {n})' }
  };
  function toast(text, gold) {
    if (!document.body) return;
    const d = document.createElement('div');
    d.className = 'valp-quest-toast'; d.textContent = text;
    d.style.cssText = 'position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translate(-50%,-12px);z-index:9999;pointer-events:none;max-width:min(92vw,420px);'
      + 'background:rgba(30,34,54,.96);color:' + (gold ? '#ffd166' : '#fff') + ';border:3px solid ' + (gold ? '#ffd166' : '#8fe3a0') + ';padding:8px 14px;'
      + "font:bold 14px/1.35 Galmuri11,'Trebuchet MS',sans-serif;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,.45);opacity:0;transition:opacity .3s,transform .3s";
    document.body.appendChild(d);
    requestAnimationFrame(() => { d.style.opacity = '1'; d.style.transform = 'translate(-50%,0)'; });
    setTimeout(() => { d.style.opacity = '0'; }, gold ? 4200 : 3200); setTimeout(() => d.remove(), gold ? 4700 : 3700);
  }
  function report(before) {
    const after = progress(); if (!after || !before) return;
    const n = after.filter(r => r.done).length;
    if (claim(after)) { toast(L(TT.all).replace('{n}', stars()), true); return; }
    const newly = after.filter((r, i) => r.done && !before[i].done);
    const moved = after.find((r, i) => !r.done && r.have > before[i].have);
    if (newly.length) toast(`${L(TT.head)} ${n}/3 · ✅ ${newly[0].ic} ${newly[0].text.replace(/ \d+\/\d+$/, '')} ${L(TT.done)}`);
    else if (moved) toast(`${L(TT.head)} ${n}/3 · ${moved.ic} ${moved.text}`);
  }
  // ms until the next quest day (00:00 UTC = 9 AM Korea)
  const nextReset = () => { const d = new Date(); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1) - d.getTime(); };
  // the next 🎯 badge on me.html (quest1 / quest7 / quest30) or null when all are earned
  const nextBadge = () => { const n = stars(); const b = [[1, '🎯'], [7, '⭐'], [30, '🌟']].find(x => n < x[0]); return b ? { need: b[0], left: b[0] - n, ic: b[1] } : null; };

  // call after list(): true once per day, the moment all 3 are done (gives the ⭐)
  function claim(rows) {
    const s = load();
    if (s.done || !rows || rows.length < 3 || !rows.every(r => r.done)) return false;
    s.done = true; save(s);
    set('valp_quests_days', String(stars() + 1));
    return true;
  }

  // ---------- on game pages: 20 visible seconds = played ----------
  (function watch() {
    const file = (location.pathname.split('/').pop() || 'index.html').replace(/\.html?$/, '') || 'index';
    if (!/^[a-z0-9_]{1,20}$/.test(file)) return;
    let secs = 0;
    const timer = setInterval(() => {
      const k = kindOf(file);
      if (k !== 'solo' && k !== 'together') { if (window.VALPOnline) clearInterval(timer); return; }   // not a game (or online_here not loaded yet)
      if (document.visibilityState === 'visible') secs += 5;
      if (secs >= 20) { clearInterval(timer); played(file); }
    }, 5000);
  })();

  return { list, claim, mark, played, stars, nextReset, nextBadge, toast, state: load, _pick: pick, _Q: Q };
})();
