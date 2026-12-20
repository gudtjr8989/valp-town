// VALP Town - Christmas tree event (크리스마스 트리 꾸미기), Dec 20-25 2026 (UTC days).
//
//   A big tree stands on the grass below VALP Tower. Every day 20 ornaments appear around town in 4 waves
//   (00/06/12/18 UTC). Members walk over one to pick it up (max 5 a day) and bring it to the tree.
//   Every ornament anyone hangs shows on the tree; at 10 / 25 / 45 hung the light strings switch on, at 70 the star.
//   Server: supabase/xmas.sql (get_xmas, pick_ornament, hang_ornaments). If that SQL is not run yet, the tree
//   still stands but no ornaments appear. Guests see everything but cannot pick up.
//   Art: PixelLab (tree, star, ornaments; blue/purple balls are recoloured copies of the red one).
//
//   town.js calls: init(), spotName(s), interact(s), update(p), draw(list), drawScreen(toS), minimap(...).
window.VALPXmas = (() => {
  const L = v => VALPLang.pick(v);
  const TX = {
    tree:      { en: 'Christmas Tree', ko: '크리스마스 트리' },
    hang:      { en: 'Hang {n} ornament(s)', ko: '오너먼트 {n}개 걸기' },
    picked:    { en: '+1 ornament! Bring it to the tree 🎄', ko: '오너먼트 +1! 트리에 걸어 주세요 🎄' },
    taken:     { en: 'Someone was faster!', ko: '누가 먼저 주웠어요!' },
    limit:     { en: 'That is 5 today. Leave some for friends!', ko: '오늘은 5개까지! 친구 몫도 남겨 줘요' },
    guest:     { en: 'Members pick up ornaments. Come see the tree!', ko: '오너먼트는 멤버가 주워요. 트리 구경 오세요!' },
    hung:      { en: '🎄 {n} hung! Tree total {total}', ko: '🎄 {n}개 걸었어요! 트리 합계 {total}' },
    fail:      { en: 'Could not do it: {err}', ko: '실패했어요: {err}' },
    toast:     { en: '🎄 Christmas event! Find ornaments ✨ around town and hang them on the big tree below VALP Tower. The more we hang together, the brighter it gets!',
                 ko: '🎄 크리스마스 이벤트! 마을 곳곳의 오너먼트 ✨를 주워 VALP 타워 아래 큰 트리에 걸어 주세요. 다 같이 많이 걸수록 트리가 밝아져요!' },
    pTotal:    { en: 'Ornaments on the tree: <b>{n}</b>', ko: '트리에 걸린 오너먼트: <b>{n}</b>개' },
    pNext:     { en: 'Next: {what} at {goal} ({left} to go)', ko: '다음 목표: {goal}개에 {what} (앞으로 {left}개)' },
    pDone:     { en: '⭐ The star is on! Merry Christmas, VALP!', ko: '⭐ 별이 켜졌어요! 메리 크리스마스, VALP!' },
    pMine:     { en: 'You hung {mine}. You carry {held}. Picked today: {today}/5.', ko: '내가 건 오너먼트 {mine}개 · 들고 있는 것 {held}개 · 오늘 주운 것 {today}/5' },
    pLeft:     { en: 'Still lying in town now: {n} ✨ (more come at 00/06/12/18 UTC, next at {time})', ko: '지금 마을에 남은 오너먼트: {n}개 ✨ (UTC 0/6/12/18시에 더 나와요, 다음: {time})' },
    pOver:     { en: 'No new ornaments any more. Thank you for decorating together!', ko: '이제 새 오너먼트는 안 나와요. 함께 꾸며 줘서 고마워요!' },
    pOff:      { en: 'The ornaments are not set up yet. Come back soon!', ko: '오너먼트 준비 중이에요. 곧 다시 와 주세요!' },
    pTop:      { en: 'Best decorators', ko: '꾸미기 일등 공신' },
    pGuest:    { en: 'Join VALP as a member to pick up ornaments.', ko: '오너먼트 줍기는 VALP 멤버만 할 수 있어요.' },
    pHow:      { en: 'Walk over a ✨ ornament to pick it up, then come here and press [E].', ko: '✨ 오너먼트 위를 지나가면 주워져요. 여기 와서 [E]를 누르면 걸려요.' },
    st1:       { en: 'the first light string', ko: '첫 번째 전구' },
    st2:       { en: 'the second light string', ko: '두 번째 전구' },
    st3:       { en: 'all the lights', ko: '전구 전부' },
    st4:       { en: 'the golden star', ko: '황금 별' }
  };
  const GOALS = [10, 25, 45, 70];                 // light strings 1-3, then the star
  const GOAL_TX = ['st1', 'st2', 'st3', 'st4'];
  const TREE = { x: 45.5, y: 45 };                // tiles: trunk centre, feet (bottom of the planter) on the top of row 45
  const IMG_FEET = 122;                           // planter bottom row in xmas_tree.png (96x128)
  // spots in xmas_tree.png where hung ornaments go, in hanging order (evenly spread), and the 3 light strings
  const ORN = [[37,75],[53,24],[79,96],[67,63],[30,45],[17,97],[48,100],[52,46],[61,83],[50,64],[25,63],[33,92],[39,31],[23,81],[47,85],[38,57],[75,83],[61,97],[60,54],[59,71],[50,35],[41,42],[63,44],[48,74],[68,76],[34,66],[47,54],[55,90],[32,83],[24,90],[42,93],[44,24],[68,88],[58,62],[42,68],[35,100],[57,31],[37,49],[29,74],[57,39]];
  const LIGHTS = [[[20,89],[25,86],[30,85],[34,83],[39,82],[44,80],[49,78],[54,76],[59,74],[62,71],[66,69]],[[24,65],[30,62],[34,60],[41,58],[45,56],[49,53],[52,50],[57,49],[60,46],[64,44]],[[30,42],[35,40],[40,39],[44,37],[48,34],[52,31],[56,29],[59,26]]];
  const LIGHT_COL = ['#ff5a5a', '#ffd34d', '#6fc8ff', '#8dff8d', '#ff8fe0'];
  // where ornaments can lie (tiles), indexed 0-47 by the server (xmas_loc). Open ground spread over the whole town.
  const LOCS = [[95,4],[4,6],[4,90],[85,92],[95,49],[4,48],[45,90],[58,14],[29,24],[70,67],[24,69],[70,38],[38,4],[25,45],[9,28],[65,87],[78,16],[4,68],[50,69],[23,90],[52,33],[21,7],[85,75],[79,53],[62,53],[37,77],[44,20],[37,62],[38,37],[13,79],[12,58],[91,16],[12,16],[20,33],[60,76],[76,83],[85,63],[27,56],[31,13],[34,88],[14,43],[35,49],[26,80],[60,64],[57,42],[55,88],[68,14],[14,69]];

  let o = null;                                   // what town.js gave us
  let st = { on: false, total: 0, slots: [], top: [], held: 0, mine: 0, today: 0 }, serverOk = false;
  let treeImg = null, items = null, starImg = null, spot = null;
  const fx = [];                                  // floating texts { x, y, text, color, born }
  const flying = [];                              // ornaments flying into the tree { k, born }
  const tried = new Set();                        // slots we already asked about (no repeat calls)
  let busy = false, limitHit = false, guestWarned = -99, lastLoad = 0;

  const T = () => o.T;
  const now = () => { try { return o.time(); } catch (e) { return 0; } };   // town.js's clock exists only once the game loop is set up
  const kindOf = s => (s * 5 + 3) % 6;            // which of the 6 ornament pictures

  async function load() {
    lastLoad = now();
    try {
      const r = await o.rpc('get_xmas');
      st = { on: !!r.on, total: +r.total || 0, slots: r.slots || [], top: r.top || [], held: +r.held || 0, mine: +r.mine || 0, today: +r.today || 0 };
      serverOk = true;
      if (st.today >= 5) limitHit = true;
    } catch (e) { console.warn('xmas off', e); }
  }

  async function init(opts) {
    o = opts;
    [treeImg, items, starImg] = await Promise.all([
      o.loadImg('images/town/xmas_tree.png'), o.loadImg('images/town/xmas_items.png'), o.loadImg('images/town/xmas_star.png')]);
    if (!treeImg) return false;
    o.setSolid(Math.floor(TREE.x) - 1, TREE.y - 1, 3);           // the planter and the low branches
    spot = { id: 'xmas_tree', xmas: true, px: TREE.x * T(), py: (TREE.y + 0.6) * T(), rad: 2 * T(), name: 'CHRISTMAS TREE' };
    o.spots.push(spot);
    await load();
    showToast();
    return true;
  }

  function showToast() {
    if (!st.on) return;
    const key = 'valp_xmas_toast', day = new Date().toISOString().slice(0, 10);
    try { if (localStorage.getItem(key) === day) return; localStorage.setItem(key, day); } catch (e) { /* ignore */ }
    const d = document.createElement('div');
    d.textContent = L(TX.toast);
    d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);max-width:min(92vw,520px);z-index:30;'
      + 'background:rgba(20,40,30,.95);color:#fff;border:2px solid #ffd166;border-radius:10px;padding:10px 14px;'
      + 'font:13px/1.45 Galmuri11,Trebuchet MS,sans-serif;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.4);cursor:pointer;transition:opacity .6s';
    d.onclick = () => d.remove();
    document.body.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; }, 9000);
    setTimeout(() => d.remove(), 9700);
  }

  const lying = () => st.slots.filter(s => !s.taken && LOCS[s.loc]);
  const posOf = s => { const [x, y] = LOCS[s.loc]; return { x: (x + 0.5) * T(), y: (y + 0.8) * T() }; };
  const push = (x, y, text, color) => fx.push({ x, y, text, color: color || '#ffd166', born: now() });

  // ---------- picking up: walk over an ornament ----------
  function update(p) {
    if (!serverOk) return;
    if (now() - lastLoad > 60 && !document.hidden) load();
    for (const s of lying()) {
      const q = posOf(s);
      if (Math.hypot(q.x - p.x, q.y - p.y) > 0.75 * T()) continue;
      if (o.isGuest) { if (now() - guestWarned > 6) { guestWarned = now(); push(q.x, q.y - 40, L(TX.guest), '#7ad3ff'); } return; }
      if (limitHit) { if (now() - guestWarned > 6) { guestWarned = now(); push(q.x, q.y - 40, L(TX.limit), '#ff8fa3'); } return; }
      if (busy || tried.has(s.s)) return;
      pick(s, q);
      return;
    }
  }
  async function pick(s, q) {
    busy = true; tried.add(s.s);
    try {
      const r = await o.rpc('pick_ornament', { p_slot: s.s });
      if (r.result === 'ok') { s.taken = true; st.held = +r.held || st.held + 1; st.today++; push(q.x, q.y - 40, L(TX.picked)); if (st.today >= 5) limitHit = true; }
      else if (r.result === 'taken') { s.taken = true; push(q.x, q.y - 40, L(TX.taken), '#ff8fa3'); }
      else if (r.result === 'limit') { limitHit = true; tried.delete(s.s); push(q.x, q.y - 40, L(TX.limit), '#ff8fa3'); }
      else await load();
    } catch (e) { tried.delete(s.s); push(q.x, q.y - 40, L(TX.fail).replace('{err}', (e && e.message) || e), '#ff8fa3'); }
    busy = false;
  }

  // ---------- the tree ----------
  const spotName = () => (!o.isGuest && st.held > 0) ? L(TX.hang).replace('{n}', st.held) : L(TX.tree);

  async function interact() {
    if (!o.isGuest && st.held > 0 && !busy) {
      busy = true;
      try {
        const r = await o.rpc('hang_ornaments');
        const n = +r.hung || 0;
        for (let i = 0; i < n; i++) flying.push({ k: (st.total + i) % 6, i: st.total + i, born: now() + i * 0.18 });
        st.total = +r.total || st.total + n; st.mine = +r.mine || st.mine + n; st.held = 0;
        push(spot.px, spot.py - 70, L(TX.hung).replace('{n}', n).replace('{total}', st.total), '#8dff8d');
        busy = false;
        load();
        return;
      } catch (e) { push(spot.px, spot.py - 70, L(TX.fail).replace('{err}', (e && e.message) || e), '#ff8fa3'); }
      busy = false;
      return;
    }
    openPanel();
  }

  function nextWave() {
    const d = new Date(); const h = d.getUTCHours();
    d.setUTCHours(Math.floor(h / 6) * 6 + 6, 0, 0, 0);
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
  function openPanel() {
    const esc = o.esc, n = st.total;
    const gi = GOALS.findIndex(g => n < g);
    let html = `<p>${L(TX.pTotal).replace('{n}', n)}</p>`;
    const goal = gi < 0 ? GOALS[GOALS.length - 1] : GOALS[gi];
    html += `<div style="background:#1d2340;border-radius:6px;height:14px;overflow:hidden;margin:6px 0"><div style="height:100%;width:${Math.min(100, n / GOALS[GOALS.length - 1] * 100)}%;background:linear-gradient(90deg,#3fae5a,#ffd166)"></div></div>`;
    html += `<p class="hint">${gi < 0 ? esc(L(TX.pDone)) : esc(L(TX.pNext).replace('{what}', L(TX[GOAL_TX[gi]])).replace('{goal}', goal).replace('{left}', goal - n))}</p>`;
    if (!serverOk) html += `<p class="hint">${esc(L(TX.pOff))}</p>`;
    else if (o.isGuest) html += `<p class="hint">${esc(L(TX.pGuest))}</p>`;
    else html += `<p class="hint">${esc(L(TX.pMine).replace('{mine}', st.mine).replace('{held}', st.held).replace('{today}', st.today))}</p>`;
    if (serverOk) html += `<p class="hint">${esc(st.on ? L(TX.pLeft).replace('{n}', lying().length).replace('{time}', nextWave()) : L(TX.pOver))}</p>`;
    html += `<p class="hint">${esc(L(TX.pHow))}</p>`;
    if (st.top.length) {
      html += `<p><b>${esc(L(TX.pTop))}</b></p><ol style="margin:4px 0 0 18px;padding:0">`
        + st.top.map(r => `<li>${esc(r.n)} · ${+r.c}</li>`).join('') + '</ol>';
    }
    o.openPanel('🎄 ' + L(TX.tree), html);
  }

  // ---------- drawing ----------
  function draw(list) {
    const ctx = o.ctx, t = now(), Tt = T();
    if (treeImg) {
      const bx = Math.round(TREE.x * Tt - treeImg.width / 2), by = TREE.y * Tt - IMG_FEET;
      list.push({ y: TREE.y * Tt - 2, x: 0, building: true, draw: () => {
        ctx.drawImage(treeImg, bx, by);
        const shown = Math.min(st.total, ORN.length);
        if (items) for (let i = 0; i < shown; i++) {
          const fl = flying.find(f => f.i === i); if (fl && t - fl.born < 0.7) continue;   // still flying in
          const [x, y] = ORN[i], k = i % 6;
          ctx.drawImage(items, k * 32, 32, 16, 16, bx + x - 8, by + y - 7, 16, 16);
        }
        const strings = GOALS.slice(0, 3).filter(g => st.total >= g).length;
        if (strings) {                                                     // twinkling lights
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          for (let s = 0; s < strings; s++) LIGHTS[s].forEach(([x, y], j) => {
            const on = 0.55 + 0.45 * Math.sin(t * 3 + j * 1.7 + s);
            ctx.globalAlpha = 0.35 * on; ctx.fillStyle = LIGHT_COL[(j + s) % LIGHT_COL.length];
            ctx.beginPath(); ctx.arc(bx + x + 1, by + y + 1, 3.5, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = 0.6 + 0.4 * on; ctx.fillRect(bx + x, by + y, 2, 2);
          });
          ctx.restore();
        }
        if (st.total >= GOALS[3] && starImg) {                             // the star, with a soft glow
          const sx = TREE.x * Tt, sy = by + 12, g = 0.6 + 0.4 * Math.sin(t * 2);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.35 * g;
          const grd = ctx.createRadialGradient(sx, sy, 2, sx, sy, 30); grd.addColorStop(0, '#fff2a8'); grd.addColorStop(1, 'rgba(255,220,90,0)');
          ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(sx, sy, 30, 0, Math.PI * 2); ctx.fill(); ctx.restore();
          ctx.drawImage(starImg, Math.round(sx - 16), sy - 22);
        }
      } });
    }
    if (items && serverOk) for (const s of lying()) {                      // ornaments lying around town
      const q = posOf(s), k = kindOf(s.s), bob = Math.round(Math.sin(t * 3 + s.s) * 2);
      list.push({ y: q.y - 4, x: q.x, building: true, draw: () => ctx.drawImage(items, k * 32, 0, 32, 32, Math.round(q.x - 16), Math.round(q.y - 30 + bob), 32, 32) });
    }
  }

  function drawScreen(toS) {
    const ctx = o.ctx, t = now(), z = o.zoom();
    if (items && serverOk) {                                               // sparkles over lying ornaments
      ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (const s of lying()) {
        const q = posOf(s), [sx, sy] = toS(q.x + 10, q.y - 30);
        if (sx < -20 || sy < -20 || sx > innerWidth + 20 || sy > innerHeight + 20) continue;
        ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 4 + s.s * 2); ctx.fillText('✨', sx, sy); ctx.globalAlpha = 1;
      }
    }
    for (let i = flying.length - 1; i >= 0; i--) {                         // ornaments flying from me into the tree
      const f = flying[i], a = (t - f.born) / 0.7;
      if (a > 1) { flying.splice(i, 1); continue; }
      if (a < 0 || !items) continue;
      const [ox, oy] = ORN[Math.min(f.i, ORN.length - 1)];
      const tx = Math.round(TREE.x * T() - treeImg.width / 2) + ox, ty = TREE.y * T() - IMG_FEET + oy;
      const pp = o.player(), x = pp.x + (tx - pp.x) * a, y = pp.y - 30 + (ty - pp.y + 30) * a - Math.sin(a * Math.PI) * 40;
      const [sx, sy] = toS(x, y);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(items, f.k * 32, 32, 16, 16, sx - 8 * z, sy - 8 * z, 16 * z, 16 * z);
    }
    if (!o.isGuest && st.held > 0) {                                       // what I carry, over my head
      const pp = o.player(), [sx, sy] = toS(pp.x, pp.y - 52);
      o.tag(sx, sy - 4, '🎄 ×' + st.held, '#8dff8d');
    }
    for (let i = fx.length - 1; i >= 0; i--) {
      const f = fx[i], age = t - f.born;
      if (age > 2.8) { fx.splice(i, 1); continue; }
      const [sx, sy] = toS(f.x, f.y);
      ctx.globalAlpha = Math.min(1, (2.8 - age) / 0.6);
      o.tag(sx, sy - age * 12, f.text, f.color);
      ctx.globalAlpha = 1;
    }
  }

  function minimap(ctx, mx, my, s) {
    const t = now();
    ctx.fillStyle = '#2fa84f';                                             // the tree
    const x = mx + TREE.x * T() * s, y = my + TREE.y * T() * s;
    ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x + 4, y); ctx.lineTo(x - 4, y); ctx.closePath(); ctx.fill();
    if (st.total >= GOALS[3]) { ctx.fillStyle = '#ffd166'; ctx.fillRect(x - 1, y - 9, 2, 2); }
    if (!serverOk) return;
    ctx.fillStyle = '#ffd166';
    for (const sl of lying()) {
      const q = posOf(sl); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5 + sl.s);
      ctx.fillRect(mx + q.x * s - 1, my + q.y * s - 1, 3, 3);
    }
    ctx.globalAlpha = 1;
  }

  return { init, update, spotName, interact, draw, drawScreen, minimap };
})();
