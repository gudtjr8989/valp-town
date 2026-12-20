// VALP Town - 👹 Weekend World Boss in town (2026-12-20)
//
//   On the weekend (Sat 00:00 - Mon 00:00 Korea time) a small pill under the top buttons shows Giant Frank's
//   shared health ("👹 거대 프랭크 63% ▶") and opens worldboss.html. When the town has beaten him, everyone who
//   opens the town gets a one-time party: fireworks + confetti + "마을 모두의 승리!" card. Players who hit him
//   that weekend also get the 👹 Frank horns for the wardrobe (localStorage valp_wb_slayer, read by js/town_wear.js).
//
//   No town.js hooks: this file only adds its own DOM. Network: one worldboss_status call when the town opens and
//   every 3 minutes while the weekend boss is up and the tab is visible. Nothing at all if supabase/worldboss.sql
//   has not been run yet (the call fails once and the pill stays hidden).
//   Keys: valp_wb_party (week whose party was shown), valp_wb_slayer ('1' = horns earned), valp_scores_token (visitor id).
//   Test: town.html?wbtest=live|dead|party fakes the server answer.
(() => {
  const Q = new URLSearchParams(location.search);
  const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };
  const P = v => (window.VALPLang && VALPLang.pick) ? VALPLang.pick(v) : v.en;
  const TX = {
    live:  { en: '👹 Giant Frank {p}%', ko: '👹 거대 프랭크 {p}%', vi: '👹 Frank khổng lồ {p}%' },
    go:    { en: 'Fight ▶', ko: '도전 ▶', vi: 'Chiến ▶' },
    dead:  { en: '🎉 Giant Frank defeated!', ko: '🎉 거대 프랭크 처치!', vi: '🎉 Đã hạ Frank khổng lồ!' },
    rank:  { en: 'Ranking ▶', ko: '랭킹 ▶', vi: 'Xếp hạng ▶' },
    pTitle:{ en: '🎉 The town beat Giant Frank!', ko: '🎉 마을이 거대 프랭크를 물리쳤어요!', vi: '🎉 Thị trấn đã hạ Frank khổng lồ!' },
    pSub:  { en: '{n} fighters, {r} runs, {d} damage together. Final hit: {k}', ko: '{n}명이 {r}번 도전해서 피해 {d}! 마지막 일격: {k}', vi: '{n} người, {r} lượt, tổng {d} sát thương. Đòn cuối: {k}' },
    horns: { en: '👹 You hit him too - Frank horns are in your wardrobe (👒)!', ko: '👹 나도 함께 싸웠어요 - 옷장(👒)에 프랭크 뿔이 들어왔어요!', vi: '👹 Bạn cũng đã chiến đấu - Sừng Frank đã vào tủ đồ (👒)!' },
    noHorn:{ en: 'Join next weekend to earn the 👹 Frank horns!', ko: '다음 주말에 함께 싸우면 👹 프랭크 뿔을 받아요!', vi: 'Cuối tuần sau hãy tham gia để nhận 👹 Sừng Frank!' },
    ok:    { en: 'Hooray!', ko: '만세!', vi: 'Hoan hô!' },
    see:   { en: 'See the ranking', ko: '랭킹 보기', vi: 'Xem xếp hạng' }
  };
  const fmt = n => Math.round(Number(n) || 0).toLocaleString();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const css = document.createElement('style');
  css.textContent = `
  #wbPill { position: fixed; left: 10px; top: 132px; z-index: 6; display: flex; align-items: center; gap: 8px; max-width: calc(100vw - 20px);
    background: rgba(40, 18, 52, .93); border: 2px solid #c45cff; border-radius: 12px; padding: 4px 5px 4px 10px; color: #fff;
    font: bold 13px/1.3 Galmuri11, Trebuchet MS, sans-serif; box-shadow: 0 3px 12px rgba(0,0,0,.35); text-decoration: none; }
  #wbPill[hidden] { display: none; }
  #wbPill .bar { width: 64px; height: 8px; background: #3a1418; border: 1px solid #10131b; flex: none; }
  #wbPill .bar i { display: block; height: 100%; background: #c45cff; }
  #wbPill .bt { flex: none; background: #ffd166; color: #222; border-radius: 8px; padding: 4px 9px; }
  #wbPill .x { flex: none; background: none; border: 0; color: #c9b0d8; font: inherit; padding: 2px 4px; cursor: pointer; }
  #wbPill.dead { border-color: #7ee08a; background: rgba(18, 44, 30, .93); }
  body.compact #wbPill { top: 140px; font-size: 12px; }
  #wbParty { position: fixed; inset: 0; z-index: 40; display: flex; align-items: center; justify-content: center; background: rgba(10, 8, 20, .45); }
  #wbParty canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  #wbParty .card { position: relative; width: min(420px, 90vw); background: #1c1426; border: 4px solid #ffd166; padding: 16px 16px 14px; text-align: center;
    color: #fff; font: 14px/1.5 Galmuri11, Trebuchet MS, sans-serif; box-shadow: 0 6px 0 #10131b; animation: wbPop .6s cubic-bezier(.2, 1.6, .4, 1); }
  #wbParty h2 { margin: 6px 0 8px; color: #ffd166; font-size: 19px; }
  #wbParty img { width: 96px; height: 96px; image-rendering: pixelated; transform: rotate(-80deg); filter: grayscale(.4); }
  #wbParty p { margin: 6px 0; }
  #wbParty .gift { color: #ffb3f0; font-weight: bold; }
  #wbParty .row { display: flex; gap: 8px; justify-content: center; margin-top: 12px; }
  #wbParty .row a, #wbParty .row button { font: bold 14px Galmuri11, sans-serif; border: 3px solid #10131b; padding: 7px 14px; cursor: pointer; text-decoration: none; }
  #wbParty .row button { background: #ffd166; color: #222; } #wbParty .row a { background: #3a2c55; color: #fff; }
  @keyframes wbPop { 0% { transform: scale(.4); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }`;
  document.head.appendChild(css);

  let pill = null, hideSession = false, st = null, timer = null;
  function showPill() {
    if (!st || !st.active || !st.max_hp || hideSession) { if (pill) pill.hidden = true; return; }
    if (!pill) {
      pill = document.createElement('a'); pill.id = 'wbPill'; pill.href = 'worldboss.html';
      document.body.appendChild(pill);
    }
    const dead = !!st.killed_at, left = Math.max(0, st.max_hp - st.dealt), pct = Math.max(dead ? 0 : 1, Math.ceil(left / st.max_hp * 100));
    pill.className = dead ? 'dead' : '';
    pill.innerHTML = dead ? `<span>${esc(P(TX.dead))}</span><span class="bt">${esc(P(TX.rank))}</span><button class="x" type="button" aria-label="close">✕</button>`
      : `<span>${esc(P(TX.live).replace('{p}', pct))}</span><span class="bar"><i style="width:${pct}%"></i></span><span class="bt">${esc(P(TX.go))}</span><button class="x" type="button" aria-label="close">✕</button>`;
    pill.querySelector('.x').onclick = e => { e.preventDefault(); e.stopPropagation(); hideSession = true; pill.hidden = true; };
    pill.hidden = false;
  }

  // ---------- the party ----------
  function party() {
    if (document.getElementById('wbParty')) return;
    const mine = Number(st.my_dmg) > 0;
    if (mine) { ls.set('valp_wb_slayer', '1'); try { window.VALPWear && VALPWear.give && VALPWear.give('horns'); } catch (e) { /* wardrobe not here */ } }
    const d = document.createElement('div'); d.id = 'wbParty';
    d.innerHTML = `<canvas></canvas><div class="card"><img src="images/raid/frank_rage.png?v=20261208a" alt="">
      <h2>${esc(P(TX.pTitle))}</h2>
      <p>${esc(P(TX.pSub).replace('{n}', st.players).replace('{r}', st.runs).replace('{d}', fmt(st.dealt)).replace('{k}', st.killer || '?'))}</p>
      <p class="gift">${esc(P(mine ? TX.horns : TX.noHorn))}</p>
      <div class="row"><a href="worldboss.html">${esc(P(TX.see))}</a><button type="button">${esc(P(TX.ok))}</button></div></div>`;
    document.body.appendChild(d);
    const cv = d.querySelector('canvas'), g = cv.getContext('2d');
    let w = 0, h = 0;
    const fit = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; }; fit();
    addEventListener('resize', fit);
    const COL = ['#ffd166', '#ff6b6b', '#c45cff', '#7ee08a', '#7fc8ff', '#ffffff'];
    const bits = [];
    const confetti = n => { for (let i = 0; i < n; i++) bits.push({ x: Math.random() * w, y: -10 - Math.random() * h * 0.5, vx: (Math.random() - 0.5) * 60, vy: 60 + Math.random() * 90, r: Math.random() * 6, vr: (Math.random() - 0.5) * 8, c: COL[i % COL.length], s: 4 + Math.random() * 4, life: 9, kind: 'c' }); };
    const boom = () => { const x = w * (0.15 + Math.random() * 0.7), y = h * (0.12 + Math.random() * 0.35), c = COL[Math.floor(Math.random() * 5)];
      for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2, sp = 90 + Math.random() * 110; bits.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, c, s: 3, life: 1.3 + Math.random() * 0.5, kind: 'f' }); } };
    confetti(140);
    let t = 0, last = performance.now(), nextBoom = 0, run = true;
    try { window.VALPSound && VALPSound.vibrate && VALPSound.vibrate([60, 40, 120]); } catch (e) { /* no vibration */ }
    (function tick(now) {
      if (!run) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
      if (t < 6 && t > nextBoom) { boom(); nextBoom = t + 0.45 + Math.random() * 0.5; }
      g.clearRect(0, 0, w, h);
      for (const b of bits) {
        b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.kind === 'f') { b.vy += 120 * dt; b.vx *= 0.985; g.globalAlpha = Math.max(0, Math.min(1, b.life)); g.fillStyle = b.c; g.fillRect(b.x - 1.5, b.y - 1.5, b.s, b.s); }
        else { b.r += b.vr * dt; g.globalAlpha = Math.max(0, Math.min(1, b.life)); g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.fillStyle = b.c; g.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); g.restore(); }
      }
      g.globalAlpha = 1;
      for (let i = bits.length - 1; i >= 0; i--) if (bits[i].life <= 0 || bits[i].y > h + 20) bits.splice(i, 1);
      requestAnimationFrame(tick);
    })(last);
    const close = () => { run = false; removeEventListener('resize', fit); d.remove(); };
    d.querySelector('button').onclick = close;
    d.addEventListener('click', e => { if (e.target === d) close(); });
    ls.set('valp_wb_party', String(st.week));
  }

  function after() {
    showPill();
    if (!st || !st.killed_at || !st.week) return;
    if (Number(st.my_dmg) > 0) ls.set('valp_wb_slayer', '1');
    // the party: once per beaten weekend, during that weekend or up to 2 days after it ended (Korea time)
    const weekEnd = Date.parse(st.week + 'T00:00:00+09:00') + 2 * 86400e3;
    if (ls.get('valp_wb_party') !== String(st.week) && (st.active || Date.now() < weekEnd + 2 * 86400e3))
      setTimeout(party, 1800);           // after the town has drawn its first frames
  }

  async function load() {
    const fake = Q.get('wbtest');
    if (fake) {
      const now = Date.now();
      st = { active: fake !== 'party', week: 'test', max_hp: 120000, dealt: fake === 'live' ? 46500 : 121500, runs: 63, players: 17,
        killed_at: fake === 'live' ? null : new Date(now - 60e3).toISOString(), killer: 'Fruckee', my_dmg: 4200,
        starts_at: new Date(now - 86400e3).toISOString(), ends_at: new Date(now + 86400e3).toISOString() };
      if (fake === 'party') { st.active = true; }
      after(); return;
    }
    const c = window.VALP && VALP.sb;
    if (!c || c.offline) return;
    let member = false;
    try { member = !!(await c.auth.getSession()).data.session; } catch (e) { member = false; }
    const tok = ls.get('valp_scores_token');
    try {
      const { data, error } = await c.rpc('worldboss_status', { p_guest_token: !member && tok && /^[0-9a-f-]{36}$/i.test(tok) ? tok : null });
      if (error) return;                 // SQL not run yet: stay hidden, stop asking
      st = data && data[0];
      if (!st) return;
      st.max_hp = Number(st.max_hp) || 0; st.dealt = Number(st.dealt) || 0;
      after();
      clearTimeout(timer);
      if (st.active) timer = setTimeout(function again() { if (document.hidden) { timer = setTimeout(again, 60e3); return; } load(); }, 180e3);
    } catch (e) { /* offline */ }
  }
  if (window.VALPLang && VALPLang.onChange) VALPLang.onChange(() => showPill());
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => setTimeout(load, 1200)); else setTimeout(load, 1200);
})();
