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
    tree:      { en: 'Christmas Tree', ko: '크리스마스 트리', vi: 'Cây thông Noel' },
    hang:      { en: 'Hang {n} ornament(s)', ko: '오너먼트 {n}개 걸기', vi: 'Treo {n} đồ trang trí' },
    picked:    { en: '+1 ornament! Bring it to the tree 🎄', ko: '오너먼트 +1! 트리에 걸어 주세요 🎄', vi: '+1 đồ trang trí! Mang đến cây thông 🎄' },
    taken:     { en: 'Someone was faster!', ko: '누가 먼저 주웠어요!', vi: 'Có người nhanh hơn rồi!' },
    limit:     { en: 'That is 5 today. Leave some for friends!', ko: '오늘은 5개까지! 친구 몫도 남겨 줘요', vi: 'Hôm nay đủ 5 cái rồi. Chừa cho bạn bè nhé!' },
    guest:     { en: 'Members pick up ornaments. Come see the tree!', ko: '오너먼트는 멤버가 주워요. 트리 구경 오세요!', vi: 'Chỉ thành viên mới nhặt được đồ trang trí. Hãy đến ngắm cây thông!' },
    hung:      { en: '🎄 {n} hung! Tree total {total}', ko: '🎄 {n}개 걸었어요! 트리 합계 {total}', vi: '🎄 Đã treo {n}! Tổng trên cây: {total}' },
    fail:      { en: 'Could not do it: {err}', ko: '실패했어요: {err}', vi: 'Không làm được: {err}' },
    toast:     { en: '🎄 Christmas event! Find ornaments ✨ around town and hang them on the big tree below VALP Tower. The more we hang together, the brighter it gets!',
                 ko: '🎄 크리스마스 이벤트! 마을 곳곳의 오너먼트 ✨를 주워 VALP 타워 아래 큰 트리에 걸어 주세요. 다 같이 많이 걸수록 트리가 밝아져요!', vi: '🎄 Sự kiện Giáng sinh! Tìm đồ trang trí ✨ quanh thị trấn và treo lên cây thông lớn dưới Tháp VALP. Càng treo nhiều, cây càng sáng!' },
    pTotal:    { en: 'Ornaments on the tree: <b>{n}</b>', ko: '트리에 걸린 오너먼트: <b>{n}</b>개', vi: 'Đồ trang trí trên cây: <b>{n}</b>' },
    pNext:     { en: 'Next: {what} at {goal} ({left} to go)', ko: '다음 목표: {goal}개에 {what} (앞으로 {left}개)', vi: 'Tiếp theo: {what} khi đủ {goal} (còn {left})' },
    pDone:     { en: '⭐ The star is on! Merry Christmas, VALP!', ko: '⭐ 별이 켜졌어요! 메리 크리스마스, VALP!', vi: '⭐ Ngôi sao đã sáng! Giáng sinh vui vẻ, VALP!' },
    pMine:     { en: 'You hung {mine}. You carry {held}. Picked today: {today}/5.', ko: '내가 건 오너먼트 {mine}개 · 들고 있는 것 {held}개 · 오늘 주운 것 {today}/5', vi: 'Bạn đã treo {mine}. Đang cầm {held}. Hôm nay nhặt: {today}/5.' },
    pLeft:     { en: 'Still lying in town now: {n} ✨ (more come at 00/06/12/18 UTC, next at {time})', ko: '지금 마을에 남은 오너먼트: {n}개 ✨ (UTC 0/6/12/18시에 더 나와요, 다음: {time})', vi: 'Còn trong thị trấn: {n} ✨ (thêm lúc 00/06/12/18 UTC, lần tới {time})' },
    pOver:     { en: 'No new ornaments any more. Thank you for decorating together!', ko: '이제 새 오너먼트는 안 나와요. 함께 꾸며 줘서 고마워요!', vi: 'Không còn đồ trang trí mới. Cảm ơn mọi người đã cùng trang trí!' },
    pOff:      { en: 'The ornaments are not set up yet. Come back soon!', ko: '오너먼트 준비 중이에요. 곧 다시 와 주세요!', vi: 'Đồ trang trí chưa sẵn sàng. Quay lại sau nhé!' },
    pTop:      { en: 'Best decorators', ko: '꾸미기 일등 공신', vi: 'Người trang trí giỏi nhất' },
    pGuest:    { en: 'Join VALP as a member to pick up ornaments.', ko: '오너먼트 줍기는 VALP 멤버만 할 수 있어요.', vi: 'Hãy vào VALP làm thành viên để nhặt đồ trang trí.' },
    pHow:      { en: 'Walk over a ✨ ornament to pick it up, then come here and press [E].', ko: '✨ 오너먼트 위를 지나가면 주워져요. 여기 와서 [E]를 누르면 걸려요.', vi: 'Đi qua ✨ để nhặt, rồi đến đây và bấm [E].' },
    st1:       { en: 'the first light string', ko: '첫 번째 전구', vi: 'dây đèn thứ nhất' },
    st2:       { en: 'the second light string', ko: '두 번째 전구', vi: 'dây đèn thứ hai' },
    st3:       { en: 'all the lights', ko: '전구 전부', vi: 'tất cả đèn' },
    st4:       { en: 'the golden star', ko: '황금 별', vi: 'ngôi sao vàng' }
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
      const before = serverOk ? st.total : null;
      st = { on: !!r.on, total: +r.total || 0, slots: r.slots || [], top: r.top || [], held: +r.held || 0, mine: +r.mine || 0, today: +r.today || 0 };
      serverOk = true;
      if (st.today >= 5) limitHit = true;
      checkParty(before);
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
    santa = await makeSanta();
    if (santa && santaDay()) {
      santaSpot = { id: 'xmas_santa', xmas: true, santa: true, px: SANTA.x * T(), py: SANTA.y * T(), rad: 1.4 * T(), name: 'SANTA' };
      o.spots.push(santaSpot);
    }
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
    d.className = 'townToast'; d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);max-width:min(92vw,520px);z-index:30;'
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
        const before = st.total;
        st.total = +r.total || st.total + n; checkParty(before); st.mine = +r.mine || st.mine + n; st.held = 0;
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
    drawSanta(list);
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
    drawParty(toS); drawBursts(toS); drawSantaScreen(toS);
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
    if (santa && santaDay()) { ctx.fillStyle = '#ff4050'; ctx.fillRect(mx + SANTA.x * T() * s - 2, my + SANTA.y * T() * s - 4, 4, 4); }
    if (!serverOk) return;
    ctx.fillStyle = '#ffd166';
    for (const sl of lying()) {
      const q = posOf(sl); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5 + sl.s);
      ctx.fillRect(mx + q.x * s - 1, my + q.y * s - 1, 3, 3);
    }
    ctx.globalAlpha = 1;
  }


  // =====================================================================================================
  // 🎅 Santa (Dec 24-25, by each viewer's OWN local date) + 🎉 town-wide party when the tree is complete
  //   Santa stands left of the tree. Talk to him once a day for a gift box -> a wardrobe item (js/town_wear.js
  //   give()): 🦌 reindeer, ⛄ snowman, 🔔 bell. One more box once the golden star is on (3 boxes = all 3 items).
  //   Kept on this device only (valp_xmas_gift), no server, no network. Guests get presents too.
  //   Party: when the tree total reaches the star goal (every town screen polls get_xmas each minute, so everyone
  //   in town sees it within a minute), or the first time a device sees a finished tree (valp_xmas_party).
  //   Test: town.html?xmasday=2026-12-24  ·  VALPXmas._test.party() / .total(70) / .resetGifts()
  // =====================================================================================================
  const SX = {
    santa:    { en: 'Santa', ko: '산타 할아버지', vi: 'Ông già Noel' },
    open:     { en: '🎁 Open a present', ko: '🎁 선물 받기', vi: '🎁 Mở quà' },
    hoho:     [{ en: 'Ho ho ho!', ko: '호호호!', vi: 'Hô hô hô!' }, { en: 'Merry Christmas!', ko: '메리 크리스마스!', vi: 'Giáng sinh vui vẻ!' },
               { en: 'A present for you? 🎁', ko: '선물 받아 갈래? 🎁', vi: 'Quà cho cháu nè? 🎁' }, { en: 'Hang an ornament for me!', ko: '트리 장식도 도와주렴!', vi: 'Treo giúp ông một món trang trí nhé!' }],
    hello:    { en: 'Ho ho ho! Merry Christmas! I brought a present just for you.', ko: '호호호! 메리 크리스마스! 너를 위한 선물을 가져왔단다.', vi: 'Hô hô hô! Giáng sinh vui vẻ! Ông có quà dành riêng cho cháu.' },
    helloStar:{ en: 'Ho ho ho! You all lit the golden star! Here is one more present, as I promised.', ko: '호호호! 다 같이 황금 별을 켰구나! 약속한 선물 하나 더 주마.', vi: 'Hô hô hô! Mọi người đã thắp ngôi sao vàng! Đây là món quà thêm như ông đã hứa.' },
    tap:      { en: 'Tap the box to open it!', ko: '상자를 눌러서 열어 보렴!', vi: 'Chạm vào hộp để mở!' },
    got:      { en: 'You got {e} {name}!', ko: '{e} {name}을(를) 받았어요!', vi: 'Cháu nhận được {e} {name}!' },
    gotSub:   { en: 'It is in your 👒 wardrobe now. Everyone in town can see it when you wear it.', ko: '👒 옷장에 들어갔어요. 쓰고 다니면 마을 사람 모두가 볼 수 있어요.', vi: 'Món này đã vào 👒 tủ đồ. Khi đội, cả thị trấn đều thấy.' },
    cookie:   { en: 'You already have all my presents, so here is a warm cookie 🍪. Merry Christmas!', ko: '내 선물은 벌써 다 모았구나! 대신 따끈한 쿠키 🍪를 주마. 메리 크리스마스!', vi: 'Cháu đã có đủ quà rồi, ông tặng cháu bánh quy nóng 🍪 nhé. Giáng sinh vui vẻ!' },
    wearNow:  { en: 'Wear it now', ko: '지금 써 보기', vi: 'Đội ngay' },
    later:    { en: 'Later', ko: '나중에', vi: 'Để sau' },
    tomorrow: { en: 'Ho ho ho! That was today\u2019s present. Come back tomorrow (Dec 25) for another one!', ko: '호호호! 오늘 선물은 받았단다. 내일(25일)에 또 오렴!', vi: 'Hô hô hô! Đó là quà hôm nay. Mai (25/12) quay lại nhận quà nữa nhé!' },
    needStar: { en: 'Ho ho ho! When the town lights the golden star on the tree (⭐ {left} more ornaments), I will give everyone one more present!', ko: '호호호! 마을 모두가 트리의 황금 별을 켜면 (⭐ 오너먼트 {left}개 남음) 모두에게 선물을 하나 더 줄게!', vi: 'Hô hô hô! Khi cả thị trấn thắp ngôi sao vàng (⭐ còn {left} món), ông sẽ tặng thêm một món quà!' },
    allDone:  { en: 'Ho ho ho! You have every present I brought this year. Merry Christmas, and see you next year!', ko: '호호호! 올해 선물은 다 받았구나. 메리 크리스마스, 내년에 또 보자!', vi: 'Hô hô hô! Cháu đã nhận hết quà năm nay. Giáng sinh vui vẻ, hẹn năm sau!' },
    count:    { en: 'Presents opened: {n} / {t}', ko: '받은 선물: {n} / {t}', vi: 'Quà đã mở: {n} / {t}' },
    party1:   { en: '⭐ The tree is complete! ⭐', ko: '⭐ 트리 완성! ⭐', vi: '⭐ Cây thông đã hoàn thành! ⭐' },
    party2:   { en: 'Everyone decorated together and the golden star is on. Merry Christmas, VALP!', ko: '다 같이 꾸민 트리에 황금 별이 켜졌어요. 메리 크리스마스, VALP!', vi: 'Mọi người cùng trang trí và ngôi sao vàng đã sáng. Giáng sinh vui vẻ, VALP!' },
    party3:   { en: '🎅 Santa has one more present for everyone (Dec 24-25)!', ko: '🎅 산타 할아버지가 모두에게 선물을 하나 더 줘요 (12/24-25)!', vi: '🎅 Ông già Noel có thêm quà cho mọi người (24-25/12)!' }
  };
  const QS = new URLSearchParams(location.search);
  const pad = n => String(n).padStart(2, '0');
  const localDay = () => { const q = QS.get('xmasday'); if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  const santaDay = () => { const md = localDay().slice(5); return md === '12-24' || md === '12-25'; };
  const SANTA = { x: 42.6, y: 45.75 };            // tiles, left of the tree (free grass)
  const GIFTS = ['deer', 'snowman', 'bell'];
  const STAR = () => GOALS[GOALS.length - 1];
  const GKEY = 'valp_xmas_gift', PKEY = 'valp_xmas_party';
  const gsave = () => { try { const v = JSON.parse(localStorage.getItem(GKEY) || '{}'); return { days: v.days || {}, star: v.star || '' }; } catch (e) { return { days: {}, star: '' }; } };
  const gput = v => { try { localStorage.setItem(GKEY, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const wearHas = id => !!(window.VALPWear && VALPWear.has && VALPWear.has(id));
  const itemOf = id => window.VALPWear && VALPWear.ITEMS && VALPWear.ITEMS.find(i => i[0] === id);
  function giftKind() {                           // 'day' | 'star' | null
    if (!santaDay()) return null;
    const g = gsave();
    if (!g.days[localDay()]) return 'day';
    if (st.total >= STAR() && !g.star) return 'star';
    return null;
  }
  let santa = null, santaSpot = null;             // { img (40x44 canvas), pic (data url) }
  let bubble = { text: '', until: 0, next: 4 };

  // Santa = the guest boy sheet's front frame, recoloured (green coat -> red, blue trousers -> dark red,
  // brown hair -> white) with a hat, beard and belt drawn on top. No new art file needed.
  async function makeSanta() {
    const img = await o.loadImg('images/character/guest_boy_walk.png');
    if (!img) return null;
    const W = 40, H = 44, ox = 4, oy = 11;        // the 32x32 frame sits at (ox, oy)
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.drawImage(img, 32, 0, 32, 32, ox, oy, 32, 32);
    try {
      const d = g.getImageData(0, 0, W, H), a = d.data;
      for (let i = 0; i < a.length; i += 4) {
        if (a[i + 3] < 10) continue;
        const r = a[i], gg = a[i + 1], b = a[i + 2];
        if (gg > r + 30 && gg > b) { const v = gg / 175; a[i] = Math.min(255, 214 * v); a[i + 1] = 40 * v; a[i + 2] = 48 * v; }      // coat
        else if (b > r + 40) { const v = b / 154; a[i] = 150 * v; a[i + 1] = 26 * v; a[i + 2] = 36 * v; }                          // trousers
        else if (r < 170 && r > 80 && r > b + 30) { const v = r / 154; a[i] = a[i + 1] = Math.min(255, 215 * v + 25); a[i + 2] = Math.min(255, 225 * v + 25); }   // hair
      }
      g.putImageData(d, 0, 0);
    } catch (e) { /* tainted canvas (file://): keep the colours */ }
    const px = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(ox + x, oy + y, w, h); };
    // beard + moustache (white, outlined)
    const beard = [[9, 11, 14], [8, 12, 16], [8, 13, 16], [9, 14, 14], [9, 15, 14], [10, 16, 12], [11, 17, 10], [13, 18, 6]];
    for (const [x, y, w] of beard) px(x - 1, y, w + 2, 1, '#2a2034');
    for (const [x, y, w] of beard) px(x, y, w, 1, '#f4f4f8');
    px(12, 11, 3, 1, '#d8d8e4'); px(17, 11, 3, 1, '#d8d8e4');
    px(15, 12, 2, 1, '#e06070');                  // rosy mouth peeking out
    // belt + buckle
    px(8, 21, 16, 2, '#2a2034'); px(14, 21, 4, 2, '#ffd166'); px(15, 21, 2, 2, '#2a2034');
    // hat: red cone flopping to the right, white brim and pompom
    const cone = [[9, -7, 12], [10, -8, 10], [11, -9, 9], [13, -10, 8], [15, -11, 7], [18, -12, 5], [21, -12, 3]];
    for (const [x, y, w] of cone) { px(x - 1, y + 7, w + 2, 1, '#2a2034'); }
    for (const [x, y, w] of cone) px(x, y + 7, w, 1, '#d42a36');
    px(10, -2, 6, 1, '#f05a64');
    px(6, 0, 20, 4, '#2a2034'); px(7, 1, 18, 2, '#f4f4f8'); px(8, 0, 16, 1, '#f4f4f8'); px(8, 3, 16, 1, '#d8d8e4');
    px(23, -7, 5, 5, '#2a2034'); px(24, -6, 3, 3, '#f4f4f8');
    return { img: c, pic: c.toDataURL(), W, H, ox, oy };
  }

  const countLine = n => o.esc(L(SX.count).replace('{n}', n).replace('{t}', GIFTS.length)) + ' · ' + GIFTS.map(id => wearHas(id) ? (itemOf(id) || [, '🎁'])[1] : '▫️').join(' ');
  function santaPanel() {
    const kind = giftKind(), esc = o.esc, g = gsave();
    const opened = Object.keys(g.days).length + (g.star ? 1 : 0);
    const face = santa ? `<img src="${santa.pic}" alt="" style="width:80px;height:88px;image-rendering:pixelated;flex:none">` : '<span style="font-size:56px">🎅</span>';
    const say = t => `<div style="display:flex;gap:10px;align-items:center">${face}<div style="background:#fff;color:#2a2034;border:3px solid #2a2034;border-radius:10px;padding:8px 10px;font-size:14px;line-height:1.45">${esc(t)}</div></div>`;
    let html = `<style>
      @keyframes xgShake{0%,100%{transform:rotate(0)}20%{transform:rotate(-9deg)}40%{transform:rotate(8deg)}60%{transform:rotate(-5deg)}80%{transform:rotate(4deg)}}
      @keyframes xgPop{0%{transform:scale(.2);opacity:0}60%{transform:scale(1.25);opacity:1}100%{transform:scale(1)}}
      @keyframes xgRay{to{transform:rotate(360deg)}}
      .xgBox{display:block;margin:12px auto 4px;font-size:72px;line-height:1;background:none;border:0;cursor:pointer;animation:xgShake 1.1s infinite;filter:drop-shadow(0 4px 0 rgba(0,0,0,.35))}
      .xgWrap{position:relative;text-align:center;min-height:118px}
      .xgRay{position:absolute;left:50%;top:50%;width:170px;height:170px;margin:-85px 0 0 -85px;border-radius:50%;background:repeating-conic-gradient(rgba(255,209,102,.55) 0 12deg,transparent 12deg 30deg);animation:xgRay 6s linear infinite;pointer-events:none}
      .xgItem{position:relative;font-size:76px;line-height:118px;animation:xgPop .6s ease-out both}
      .xgBtns{display:flex;gap:8px;justify-content:center;margin-top:8px}
    </style>`;
    if (kind) {
      html += say(L(kind === 'star' ? SX.helloStar : SX.hello));
      html += `<div class="xgWrap" id="xgWrap"><button type="button" class="xgBox" id="xgBox" aria-label="${esc(L(SX.open))}">🎁</button>
        <p class="hint" style="margin:0">${esc(L(SX.tap))}</p></div><div id="xgOut"></div>`;
    } else {
      const allOwned = GIFTS.every(wearHas);
      const t = g.star || (allOwned && opened >= GIFTS.length) ? SX.allDone
        : (st.total < STAR() && serverOk) ? SX.needStar
        : (localDay().slice(5) === '12-24') ? SX.tomorrow : SX.allDone;
      html += say(L(t).replace('{left}', Math.max(0, STAR() - st.total)));
    }
    html += `<p class="hint" id="xgCount" style="text-align:center;margin-top:10px">${countLine(opened)}</p>`;
    o.openPanel('🎅 ' + L(SX.santa), html);
    const box = document.getElementById('xgBox');
    if (box) box.onclick = () => openGift(kind);
  }

  function openGift(kind) {
    const g = gsave();
    if (kind === 'day') { if (g.days[localDay()]) return; } else if (g.star) return;
    const left = GIFTS.filter(id => !wearHas(id));
    const id = left.length ? left[Math.floor(Math.random() * left.length)] : '';
    if (kind === 'day') g.days[localDay()] = id || 'cookie'; else g.star = id || 'cookie';
    gput(g);
    if (id && window.VALPWear) VALPWear.give(id, false);
    const it = id && itemOf(id);
    const wrap = document.getElementById('xgWrap'), out = document.getElementById('xgOut'), esc = o.esc;
    if (wrap) wrap.innerHTML = `<div class="xgRay"></div><div class="xgItem">${it ? it[1] : '🍪'}</div>`;
    if (out) out.innerHTML = it
      ? `<p style="text-align:center;font-size:17px;margin:4px 0"><b>${esc((window.VALPJosa || (x => x))(L(SX.got).replace('{e}', it[1]).replace('{name}', L(it[3]))))}</b></p>
         <p class="hint" style="text-align:center">${esc(L(SX.gotSub))}</p>
         <div class="xgBtns"><button type="button" class="btn" id="xgWear">${esc(L(SX.wearNow))}</button><button type="button" class="btn ghost" id="xgLater">${esc(L(SX.later))}</button></div>`
      : `<p style="text-align:center">${esc(L(SX.cookie))}</p>`;
    const cnt = document.getElementById('xgCount'); if (cnt) cnt.innerHTML = countLine(Object.keys(g.days).length + (g.star ? 1 : 0));
    const close = () => { const b = document.getElementById('panelClose'); if (b) b.click(); };
    const w = document.getElementById('xgWear'); if (w) w.onclick = () => { VALPWear.wear(id); close(); };
    const l = document.getElementById('xgLater'); if (l) l.onclick = close;
    burst(o.player().x, o.player().y - 30, 40);
    chime([1047, 1319, 1568, 2093], 0.09);
  }

  // ---------- party effects ----------
  let party = -99;                                // time the party started (o.time())
  const PARTY_LEN = 16;
  const bursts = [];                              // { x, y (world), born, n, hue }
  function burst(x, y, n, hue) { bursts.push({ x, y, born: now(), n: n || 28, hue: hue == null ? Math.random() * 360 : hue }); }
  function celebrate() {
    party = now();
    try { localStorage.setItem(PKEY, '1'); } catch (e) { /* ignore */ }
    const d = document.createElement('div');
    d.id = 'xmasParty';
    d.innerHTML = `<div style="font-size:22px;font-weight:bold;color:#ffd166;margin-bottom:4px">${o.esc(L(SX.party1))}</div><div>${o.esc(L(SX.party2))}</div>`
      + (santaDay() ? `<div style="margin-top:6px;color:#b4ef8e">${o.esc(L(SX.party3))}</div>` : '');
    d.style.cssText = 'position:fixed;left:50%;top:70px;transform:translateX(-50%);width:min(92vw,520px);z-index:31;'
      + 'background:linear-gradient(180deg,rgba(120,20,30,.96),rgba(30,70,40,.96));color:#fff;border:3px solid #ffd166;border-radius:12px;padding:12px 14px;'
      + 'font:14px/1.5 Galmuri11,Trebuchet MS,sans-serif;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.5);cursor:pointer;transition:opacity .8s';
    d.onclick = () => d.remove();
    const old = document.getElementById('xmasParty'); if (old) old.remove();
    document.body.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; }, 11000);
    setTimeout(() => d.remove(), 11900);
    // jingle: "Jingle Bells" refrain opening (traditional, public domain)
    const E = 659, G = 784, C = 523, D = 587;
    chime([E, E, E, 0, E, E, E, 0, E, G, C, D, E], 0.17);
  }

  let ac = null, heard = false;
  addEventListener('pointerdown', () => { heard = true; }, { once: true, capture: true });
  addEventListener('keydown', () => { heard = true; }, { once: true, capture: true });
  function chime(notes, step) {                   // little bell notes made in code; quiet, respects the volume setting
    try {
      if (!heard || document.hidden || (window.VALPSound && VALPSound.level && VALPSound.level() === 0)) return;
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = ac.currentTime + 0.05;
      notes.forEach((f, i) => {
        if (!f) return;
        for (const [mul, vol] of [[1, 0.12], [2.76, 0.03]]) {   // bell = base + a bright overtone
          const os = ac.createOscillator(), gn = ac.createGain();
          os.type = 'sine'; os.frequency.value = f * mul;
          gn.gain.setValueAtTime(0, t0 + i * step); gn.gain.linearRampToValueAtTime(vol, t0 + i * step + 0.01);
          gn.gain.exponentialRampToValueAtTime(0.0005, t0 + i * step + 0.6);
          os.connect(gn); gn.connect(ac.destination); os.start(t0 + i * step); os.stop(t0 + i * step + 0.65);
        }
      });
    } catch (e) { /* sound is optional */ }
  }
  const hash = n => { let x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  function drawParty(toS) {                       // screen space, every frame while the party is on
    const ctx = o.ctx, t = now(), age = t - party;
    if (age > PARTY_LEN) return;
    const W = innerWidth, H = innerHeight, fade = Math.min(1, (PARTY_LEN - age) / 2);
    // fireworks over the tree, one every 0.45 s
    const k = Math.floor(age / 0.45);
    if (age < PARTY_LEN - 2 && !bursts.some(b => b.k === k)) {
      const tx = TREE.x * T() + (hash(k) - 0.5) * 9 * T(), ty = TREE.y * T() - (3 + hash(k + 50) * 5) * T();
      burst(tx, ty, 30, hash(k + 9) * 360); bursts[bursts.length - 1].k = k;
    }
    // glow around the tree
    const [gx, gy] = toS(TREE.x * T(), TREE.y * T() - 60), z = o.zoom();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const pulse = 0.5 + 0.5 * Math.sin(t * 4);
    const grd = ctx.createRadialGradient(gx, gy, 10, gx, gy, 150 * z);
    grd.addColorStop(0, `rgba(255,230,140,${0.35 * fade * (0.6 + 0.4 * pulse)})`); grd.addColorStop(1, 'rgba(255,200,80,0)');
    ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(gx, gy, 150 * z, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // confetti falling over the whole screen (stateless: position from time + index)
    const cols = ['#ff5a5a', '#ffd166', '#8dff8d', '#6fc8ff', '#ff8fe0', '#ffffff'];
    const n = (window.VALPPerf && VALPPerf.low) ? 50 : 120;
    ctx.save(); ctx.globalAlpha = fade;
    for (let i = 0; i < n; i++) {
      const sp = 60 + hash(i) * 90, x = hash(i + 1000) * W + Math.sin(t * (1 + hash(i + 7)) + i) * 18;
      const y = ((age * sp + hash(i + 2000) * (H + 40)) % (H + 40)) - 20 - (age < 3 ? (1 - age / 3) * H * hash(i + 3000) : 0);
      const r = t * (2 + hash(i + 5) * 4) + i, w = 4 + hash(i + 9) * 4, h = 2 + hash(i + 11) * 2;
      ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(1, Math.abs(Math.cos(r * 1.3)) + 0.2);
      ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore();
    }
    ctx.restore();
  }
  function drawBursts(toS) {
    const ctx = o.ctx, t = now(), z = o.zoom();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i], a = (t - b.born) / 1.3;
      if (a > 1) { bursts.splice(i, 1); continue; }
      const [sx, sy] = toS(b.x, b.y), rr = (1 - Math.pow(1 - a, 3)) * 60 * z;
      for (let j = 0; j < b.n; j++) {
        const ang = j / b.n * Math.PI * 2, x = sx + Math.cos(ang) * rr, y = sy + Math.sin(ang) * rr + a * a * 20 * z;
        ctx.globalAlpha = (1 - a) * 0.95; ctx.fillStyle = `hsl(${(b.hue + j * 7) % 360},100%,${65 + 20 * (j % 2)}%)`;
        ctx.fillRect(x - 1.5 * z, y - 1.5 * z, 3 * z, 3 * z);
      }
    }
    ctx.restore();
  }

  // Santa in the world (sorted with everything else by his feet)
  function drawSanta(list) {
    if (!santa || !santaDay()) return;
    const ctx = o.ctx, t = now(), x = SANTA.x * T(), y = SANTA.y * T();
    const bob = Math.round(Math.abs(Math.sin(t * 2.2)) * 1.5);
    list.push({ y, x, draw: () => {
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x, y - 1, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
      // his sack of presents, behind on the left
      ctx.fillStyle = '#2a2034'; ctx.beginPath(); ctx.ellipse(x - 15, y - 9, 10, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#9a6a3a'; ctx.beginPath(); ctx.ellipse(x - 15, y - 9, 8.5, 8.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7a4f28'; ctx.fillRect(x - 18, y - 20, 6, 4);
      ctx.fillStyle = '#d42a36'; ctx.fillRect(x - 22, y - 23, 6, 5); ctx.fillStyle = '#ffd166'; ctx.fillRect(x - 20, y - 23, 2, 5);
      ctx.fillStyle = '#3fae5a'; ctx.fillRect(x - 14, y - 25, 6, 6); ctx.fillStyle = '#fff'; ctx.fillRect(x - 12, y - 25, 2, 6);
      ctx.drawImage(santa.img, Math.round(x - santa.ox - 16), Math.round(y - santa.oy - 31 - bob));
    }, building: true });
  }
  function drawSantaScreen(toS) {
    if (!santa || !santaDay()) return;
    const t = now(), pp = o.player(), x = SANTA.x * T(), y = SANTA.y * T();
    const near = Math.hypot(pp.x - x, pp.y - y) < 8 * T();
    if (near && t > bubble.next) { const h = SX.hoho[Math.floor(Math.random() * SX.hoho.length)]; bubble = { text: L(h), until: t + 3.2, next: t + 9 + Math.random() * 6 }; }
    const [sx, sy] = toS(x, y - 52);
    if (giftKind()) { o.ctx.font = '18px sans-serif'; o.ctx.textAlign = 'center'; o.ctx.textBaseline = 'middle'; o.ctx.fillText('🎁', sx, sy - 6 + Math.sin(t * 4) * 3); }
    if (t < bubble.until) o.tag(sx, sy - (giftKind() ? 26 : 6), '🎅 ' + bubble.text, '#ffffff');
  }

  // town.js hands every spot to spotName/interact; ours are the tree and Santa
  const xmasSpotName = s => s && s.santa ? (giftKind() ? L(SX.open) : '🎅 ' + L(SX.santa)) : spotName();
  const xmasInteract = s => s && s.santa ? santaPanel() : interact();
  function checkParty(before) {                   // after every load / hang
    if (!serverOk || st.total < STAR()) return;
    let seen = false; try { seen = localStorage.getItem(PKEY) === '1'; } catch (e) { /* ignore */ }
    if ((before != null && before < STAR()) || !seen) celebrate();
  }

  const _test = { party: () => celebrate(), total: n => { const b = st.total; st.total = n; serverOk = true; checkParty(b); },
    resetGifts: () => { try { localStorage.removeItem(GKEY); localStorage.removeItem(PKEY); } catch (e) { /* ignore */ } }, giftKind, santaDay };
  return { init, update, spotName: xmasSpotName, interact: xmasInteract, draw, drawScreen, minimap, _test };
})();
