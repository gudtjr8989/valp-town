// VALP Town: walk-to-place helper (2026-12-20, from the player panel review: "it says I arrived but there is no door").
//   VALPGoto.walkTo(spot): the player walks there by itself (tile path finding). Any key or joystick touch stops it.
//   On arrival a big [🚪 Enter <place>] button appears at the bottom, so nobody has to find the small hand button.
//   It also adds rows to the 🧭 Guide (Christmas tree, treasure hunt board, stamps, word, fortune) - see GUIDE_ROWS.
// town.js hooks: init, steer(dx, dy) in update(), update(nearest) after the nearest spot is found, walkTo() from the Guide.
window.VALPGoto = (() => {
  const TX = {
    enter:  { en: '🚪 Enter · {name}', ko: '🚪 들어가기 · {name}', vi: '🚪 Vào · {name}' },
    use:    { en: '👆 {name}', ko: '👆 {name}', vi: '👆 {name}' },
    walking:{ en: 'Walking there… (move to stop)', ko: '가는 중… (움직이면 멈춰요)', vi: 'Đang đi… (di chuyển để dừng)' },
    noway:  { en: 'Could not find a way. Follow the arrow!', ko: '길을 못 찾았어요. 화살표를 따라가 주세요!', vi: 'Không tìm thấy đường. Hãy theo mũi tên!' }
  };
  // extra 🧭 Guide rows: [id, icon, en, ko, what (en), what (ko), vi name, vi what]. 'page:x' = open x.html directly.
  const GUIDE_ROWS = [
    ['page:stamps', '📮', 'Stamp card', '출석 도장', 'One stamp a day', '하루 한 번 도장', 'Thẻ đóng tem', 'Mỗi ngày một tem'],
    ['page:word', '🔤', 'Word of the day', '오늘의 단어', 'Daily word puzzle', '매일 단어 퍼즐', 'Từ của ngày', 'Câu đố từ mỗi ngày'],
    ['page:fortune', '🥠', 'Fortune cookie', '오늘의 운세', 'Open today\'s fortune', '오늘의 운세 열기', 'Bánh may mắn', 'Mở lời chúc hôm nay'],
    ['xmas_tree', '🎄', 'Christmas Tree', '크리스마스 트리', 'Hang ornaments together', '함께 오너먼트 달기', 'Cây thông Noel', 'Cùng treo đồ trang trí'],
    ['hunt_board', '🗺️', 'Treasure hunt board', '보물찾기 게시판', 'Weekly treasure hunt', '주간 보물찾기', 'Bảng truy tìm kho báu', 'Truy tìm kho báu hằng tuần']
  ];
  // buildings you go INTO (button says Enter); everything else says just the name
  const INTO = new Set(['arcade', 'arena', 'tavern', 'library', 'stadium', 'rally_plaza', 'fruckdoku', 'home', 'radio_station', 'alliance_hall', 'valp_tower', 'fishing_spot']);

  const L = v => { const g = VALPLang.get(); return v[g] || v.en; };
  const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
  let o = null, route = null, idx = 0, goal = null, goalName = '', arrivedSpot = null, arrivedName = '', stuckT = 0, lastX = 0, lastY = 0, retried = false, btn = null, note = null;

  function init(opts) {
    o = opts;
    btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'gotoEnter'; btn.className = 'btn gold'; btn.hidden = true;
    btn.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(120px + env(safe-area-inset-bottom));z-index:6;'
      + 'font-size:17px;padding:10px 18px;max-width:min(80vw,420px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 4px 14px rgba(0,0,0,.45)';
    btn.onclick = () => { const s = arrivedSpot; if (s) { hide(); o.interact(s); } };
    document.body.appendChild(btn);
    note = document.createElement('div');
    note.hidden = true;
    note.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(120px + env(safe-area-inset-bottom));z-index:6;'
      + 'background:rgba(20,24,36,.88);border:2px solid #ffd166;color:#ffd166;padding:4px 12px;font-size:13px;border-radius:8px;pointer-events:none';
    document.body.appendChild(note);
    return true;
  }

  // ---------- path finding on the tile grid ----------
  const stand = (tx, ty) => [(tx + 0.5) * o.T, (ty + 0.6) * o.T];   // where the feet stand on a tile
  const free = (tx, ty) => tx >= 0 && ty >= 0 && tx < o.D.cols && ty < o.D.rows && !o.blocked(...stand(tx, ty));
  function findPath(fromX, fromY, s) {
    const C = o.D.cols, R = o.D.rows, T = o.T;
    const reach = s.rad * 0.85;
    let sx = Math.floor(fromX / T), sy = Math.floor((fromY - 4) / T);
    const prev = new Int32Array(C * R).fill(-2);
    const q = [];
    if (!free(sx, sy)) {                       // standing half on a wall: start from a free tile next to you
      const n = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].find(([a, b]) => free(sx + a, sy + b));
      if (!n) return null; sx += n[0]; sy += n[1];
    }
    prev[sy * C + sx] = -1; q.push(sy * C + sx);
    const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    for (let h = 0; h < q.length; h++) {
      const c = q[h], cx = c % C, cy = (c / C) | 0;
      const [px, py] = stand(cx, cy);
      if (Math.hypot(px - s.px, py - s.py) < reach) {
        const out = [];
        for (let k = c; k >= 0; k = prev[k]) out.push(stand(k % C, (k / C) | 0));
        out.reverse();
        out.push([s.px, s.py]);                  // last step: closer to the middle of the place (only if the line is clear)
        return out;
      }
      for (const [dx, dy] of DIRS) {
        const nx = cx + dx, ny = cy + dy, k = ny * C + nx;
        if (nx < 0 || ny < 0 || nx >= C || ny >= R || prev[k] !== -2) continue;
        if (!free(nx, ny)) continue;
        if (dx && dy && (!free(cx + dx, cy) || !free(cx, cy + dy))) continue;   // no corner cutting
        prev[k] = c; q.push(k);
      }
    }
    return null;
  }
  function clearLine(ax, ay, bx, by) {
    const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / 6);
    for (let i = 1; i <= n; i++) if (o.blocked(ax + (bx - ax) * i / n, ay + (by - ay) * i / n)) return false;
    return true;
  }

  function walkTo(s, name) {
    if (!o || !s) return false;
    goalName = name || '';
    arrivedSpot = null; hide();
    const p = o.player();
    goal = s; retried = false;
    route = findPath(p.x, p.y, s); idx = 0; stuckT = 0; lastX = p.x; lastY = p.y;
    if (!route) { flash(L(TX.noway)); goal = null; return false; }
    flash(L(TX.walking), 2.5);
    return true;
  }
  function stop() { route = null; goal = null; }
  const auto = () => !!route;

  // called every frame with the player's own input; returns the direction to move in
  function steer(dx, dy, dt = 1 / 60) {
    if (!route) return [dx, dy];
    if (Math.abs(dx) > 0.01 || Math.abs(dy) > 0.01) { stop(); return [dx, dy]; }   // you took over
    const p = o.player();
    // skip ahead to the furthest point we can walk to in a straight line (smooth diagonal walking)
    for (let j = Math.min(route.length - 1, idx + 6); j > idx; j--) {
      const [wx, wy] = route[j];
      if (clearLine(p.x, p.y, wx, wy)) { idx = j; break; }
    }
    let [wx, wy] = route[idx];
    let d = Math.hypot(wx - p.x, wy - p.y);
    while (d < 5 && idx < route.length - 1) { idx++; [wx, wy] = route[idx]; d = Math.hypot(wx - p.x, wy - p.y); }
    const g = goal;
    if ((idx === route.length - 1 && (d < 5 || !clearLine(p.x, p.y, wx, wy))) || Math.hypot(g.px - p.x, g.py - p.y) < g.rad * 0.6) { stop(); arrived(g, goalName); return [0, 0]; }
    // stuck against something: find the way again once, then give up
    if (Math.hypot(p.x - lastX, p.y - lastY) < 0.5) stuckT += dt; else stuckT = 0;
    lastX = p.x; lastY = p.y;
    if (stuckT > 0.5) {
      if (Math.hypot(g.px - p.x, g.py - p.y) < g.rad) { stop(); arrived(g, goalName); return [0, 0]; }
      if (retried) { stop(); return [0, 0]; }
      retried = true; stuckT = 0; route = findPath(p.x, p.y, g); idx = 0;
      if (!route) { stop(); return [0, 0]; }
      return [0, 0];
    }
    return [(wx - p.x) / d, (wy - p.y) / d];
  }

  // arrived at a place (by walking or by the Guide arrow): show the big Enter button while you stand there
  function arrived(s, name) { if (s && s.id !== 'imposter_fruckee') { arrivedSpot = s; arrivedName = name || ''; } }
  function hide() { if (btn && !btn.hidden) btn.hidden = true; }
  let noteUntil = 0;
  function flash(text, secs = 3) { if (!note) return; note.textContent = text; note.hidden = false; noteUntil = performance.now() + secs * 1000; }

  function update(nearest) {
    if (note && !note.hidden && (performance.now() > noteUntil || (!route && noteUntil - performance.now() < 2400 && note.textContent === L(TX.walking)))) note.hidden = true;
    if (arrivedSpot && nearest !== arrivedSpot) {
      const p = o.player();
      if (Math.hypot(arrivedSpot.px - p.x, arrivedSpot.py - p.y) > arrivedSpot.rad + o.T) arrivedSpot = null;   // walked away
    }
    const show = !!arrivedSpot && nearest === arrivedSpot;
    if (show) {
      const s = arrivedSpot, name = arrivedName || o.spotName(s);
      const text = fill(L(INTO.has(s.id) || s.id === 'home' ? TX.enter : TX.use), { name });
      if (btn.textContent !== text) btn.textContent = text;
      if (note && !note.hidden) note.hidden = true;
    }
    if (btn.hidden === show) btn.hidden = !show;
  }

  // Vietnamese names for the extra Guide rows (js/town_vi.js has the others)
  if (window.TOWN_VI && TOWN_VI.guideRows) for (const r of GUIDE_ROWS) if (!TOWN_VI.guideRows[r[0]]) TOWN_VI.guideRows[r[0]] = [r[6], r[7]];

  return { init, walkTo, stop, auto, steer, update, arrived, GUIDE_ROWS: GUIDE_ROWS.map(r => r.slice(0, 6)), _test: { route: () => route, arrivedSpot: () => arrivedSpot } };
})();
