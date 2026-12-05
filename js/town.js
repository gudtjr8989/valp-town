// VALP Town - the walkable town
(async () => {
  const D = window.TOWN_DATA, TXT = window.TOWN_TEXT;
  const T = D.tile, WORLD_W = D.cols * T, WORLD_H = D.rows * T;
  const F = 32;                     // sprite frame size
  const CYCLE = [1, 0, 2, 0];       // walking frame order
  const DIR = { down: 0, left: 1, right: 2, up: 3 };
  const BASE_SPEED = 95;                 // world px per second (the original speed = 1x)
  const WALK_SPEED = BASE_SPEED * 1.5;   // normal walking
  const RUN_SPEED = BASE_SPEED * 2.5;    // hold Shift (or the RUN button) to run
  const { esc, rpc, sb } = VALP;
  const $ = id => document.getElementById(id);
  const cv = $('game'), ctx = cv.getContext('2d');

  // ---------- who am I ----------
  let me = null;
  try { me = await VALP.getProfile(); } catch { me = null; }
  if (!me) { location.replace('login.html'); return; }

  // ---------- loading ----------
  const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  const spriteCache = {};
  async function getSprite(charId, url) {
    const key = charId || ('url:' + (url || ''));
    if (spriteCache[key]) return spriteCache[key];
    let s = { img: null, sheet: false };
    if (charId) { const im = await loadImg(`images/character/${charId}_walk.png`); if (im) s = { img: im, sheet: true }; }
    if (!s.img && url) { const im = await loadImg(url); if (im) s = { img: im, sheet: false }; }
    return (spriteCache[key] = s);
  }

  const [mapImg, btnUp, btnDown] = await Promise.all([
    loadImg('images/town/town_map.png'), loadImg('images/ui/interact_button.png'), loadImg('images/ui/interact_button_pressed.png')
  ]);
  let residents = [], bios = {};
  try { residents = await rpc('get_residents'); } catch (e) { console.warn(e); }
  try { (await rpc('get_member_bios')).forEach(b => { bios[b.game_name.toLowerCase()] = b.bio; }); } catch (e) { console.warn(e); }

  const isMe = name => name && name.toLowerCase() === me.game_name.toLowerCase();
  const homes = D.homes.map((h, i) => ({ ...h, idx: i, owner: residents[i] || null }));
  for (const h of homes) if (h.owner) h.sprite = await getSprite(h.owner.character_id, h.owner.sprite_url);
  const mySprite = await getSprite(me.character_id, me.sprite_url);
  const myHome = homes.find(h => h.owner && isMe(h.owner.game_name));

  // places you can interact with
  const spots = D.spots.map(s => ({ ...s, px: s.x * T, py: s.y * T, rad: s.r * T }));
  for (const h of homes) {
    spots.push({
      id: 'home', home: h, px: (h.x + 1.5) * T, py: (h.y + 3.5) * T, rad: 1.5 * T,
      name: h.owner ? (isMe(h.owner.game_name) ? 'My home' : `${h.owner.game_name}'s home`) : 'Empty lot'
    });
  }

  // ---------- player ----------
  const p = { x: D.spawn.x * T, y: D.spawn.y * T, dir: DIR.down, moving: false, running: false, anim: 0 };

  function solidAt(px, py) {
    const tx = Math.floor(px / T), ty = Math.floor(py / T);
    if (tx < 0 || ty < 0 || tx >= D.cols || ty >= D.rows) return true;
    return D.solid[ty][tx] === '1';
  }
  const blocked = (x, y) => solidAt(x - 6, y - 1) || solidAt(x + 6, y - 1) || solidAt(x - 6, y - 7) || solidAt(x + 6, y - 7);

  // ---------- input ----------
  const keys = {};
  let paused = false;
  addEventListener('keydown', e => {
    if (paused) { if (e.key === 'Escape' || e.key === 'Enter') closePanel(); return; }
    keys[e.key.toLowerCase()] = true;
    if (e.key.startsWith('Arrow') || e.key === ' ') e.preventDefault();
    if ((e.key === 'e' || e.key === 'E' || e.key === ' ' || e.key === 'Enter') && nearest) interact(nearest);
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const joy = { on: false, id: null, bx: 0, by: 0, x: 0, y: 0 };
  cv.addEventListener('pointerdown', e => {
    if (joy.on) return;
    Object.assign(joy, { on: true, id: e.pointerId, bx: e.clientX, by: e.clientY, x: e.clientX, y: e.clientY });
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', e => { if (joy.on && e.pointerId === joy.id) { joy.x = e.clientX; joy.y = e.clientY; } });
  const endJoy = e => { if (e.pointerId === joy.id) { joy.on = false; joy.id = null; } };
  cv.addEventListener('pointerup', endJoy); cv.addEventListener('pointercancel', endJoy);

  const act = $('act');
  act.addEventListener('pointerdown', () => { if (btnDown) $('actImg').src = btnDown.src; });
  act.addEventListener('pointerup', () => { if (btnUp) $('actImg').src = btnUp.src; });
  act.addEventListener('pointerleave', () => { if (btnUp) $('actImg').src = btnUp.src; });
  act.addEventListener('click', () => { if (nearest) interact(nearest); });

  // RUN button: hold to run (touch screens); Shift does the same on keyboards
  const runBtn = $('runBtn');
  let runHeld = false;
  const setRun = on => { runHeld = on; runBtn.classList.toggle('on', on); };
  runBtn.addEventListener('pointerdown', e => { e.preventDefault(); runBtn.setPointerCapture(e.pointerId); setRun(true); });
  runBtn.addEventListener('pointerup', () => setRun(false));
  runBtn.addEventListener('pointercancel', () => setRun(false));
  runBtn.addEventListener('contextmenu', e => e.preventDefault());

  // ---------- panels ----------
  function openPanel(title, html) {
    $('panelTitle').textContent = title; $('panelBody').innerHTML = html;
    $('panel').hidden = false; paused = true; for (const k in keys) keys[k] = false; joy.on = false;
  }
  function closePanel() { $('panel').hidden = true; paused = false; }
  $('panelClose').onclick = closePanel;
  $('panel').addEventListener('click', e => { if (e.target.id === 'panel') closePanel(); });

  function interact(s) {
    if (s.id === 'home') return openHome(s.home);
    if (s.id === 'alliance_hall') {
      return openPanel('Alliance Hall',
        `<h3>Announcements</h3><ul>${TXT.announcements.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
         <h3>Rules</h3><ul>${TXT.rules.map(a => `<li>${esc(a)}</li>`).join('')}</ul>`);
    }
    if (s.id === 'stadium') {
      return openPanel('Stadium', `<p>${esc((TXT.spots.stadium || {}).body || '')}</p>
        <a class="btn gold wide" href="volley.html">🏐 Play Zombie Volley</a>`);
    }
    const t = TXT.spots[s.id] || { title: s.name, body: 'Coming soon.' };
    openPanel(t.title, `<p>${esc(t.body)}</p>`);
  }
  function openHome(h) {
    if (!h.owner) return openPanel('Empty lot', '<p>This lot is waiting for a new VALP member.</p>');
    const mine = isMe(h.owner.game_name);
    const bio = bios[h.owner.game_name.toLowerCase()];
    openPanel(mine ? 'My home' : `${h.owner.game_name}'s home`, `
      <div class="home">
        <div class="stage">${VALP.sprite(h.owner.sprite_url, 96, h.owner.game_name)}</div>
        <div>
          <p><b>${esc(h.owner.game_name)}</b>${h.pond ? ' · lives in the pond' : ''}</p>
          <p class="hint">${bio ? esc(bio) : 'No bio yet.'}</p>
          <p class="hint">${mine ? 'Decorating your home is coming soon.' : (h.owner.verified ? 'Resting at home while offline.' : 'Has not signed up yet.')}</p>
        </div>
      </div>`);
  }

  // ---------- view ----------
  let dpr = 1, zoom = 2;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr);
    zoom = Math.max(1.5, Math.min(3, Math.round(Math.min(innerWidth, innerHeight) / 260 * 2) / 2));
  }
  addEventListener('resize', resize); resize();

  function drawChar(sprite, x, y, dir, frame) {
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.beginPath(); ctx.ellipse(x, y - 1, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    if (sprite && sprite.img) {
      if (sprite.sheet) ctx.drawImage(sprite.img, frame * F, dir * F, F, F, Math.round(x - F / 2), Math.round(y - F + 1), F, F);
      else ctx.drawImage(sprite.img, 0, 0, sprite.img.width, sprite.img.height, Math.round(x - F / 2), Math.round(y - F + 1), F, F);
    } else {
      ctx.fillStyle = '#ffd166'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y - 12, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  }
  function tag(sx, sy, text, color) {
    ctx.font = 'bold 12px Galmuri11, Trebuchet MS, sans-serif';
    const w = ctx.measureText(text).width + 12;
    ctx.fillStyle = 'rgba(20,24,36,.85)'; ctx.fillRect(Math.round(sx - w / 2), Math.round(sy - 9), Math.round(w), 18);
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, Math.round(sx), Math.round(sy + 1));
  }

  // where offline members rest
  const restPos = h => h.pond ? { x: (h.x + 1.5) * T, y: (h.y + 2.3) * T } : { x: (h.x + 1.5) * T, y: (h.y + 3.4) * T };

  let nearest = null, t = 0, last = performance.now();
  function update(dt) {
    let dx = 0, dy = 0;
    if (keys['arrowleft'] || keys['a']) dx--; if (keys['arrowright'] || keys['d']) dx++;
    if (keys['arrowup'] || keys['w']) dy--; if (keys['arrowdown'] || keys['s']) dy++;
    if (joy.on) {
      const jx = (joy.x - joy.bx) / 40, jy = (joy.y - joy.by) / 40;
      if (Math.hypot(jx, jy) > 0.25) { dx += jx; dy += jy; }
    }
    let len = Math.hypot(dx, dy);
    p.moving = len > 0.05;
    if (p.moving) {
      if (len > 1) { dx /= len; dy /= len; }
      p.running = !!(keys['shift'] || runHeld);
      const speed = p.running ? RUN_SPEED : WALK_SPEED;
      p.anim += dt * (p.running ? 14 : 9);   // legs move faster when running
      const nx = p.x + dx * speed * dt, ny = p.y + dy * speed * dt;
      if (!blocked(nx, p.y)) p.x = nx;
      if (!blocked(p.x, ny)) p.y = ny;
      p.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? DIR.left : DIR.right) : (dy < 0 ? DIR.up : DIR.down);
    }
    nearest = null; let best = Infinity;
    for (const s of spots) {
      const d = Math.hypot(s.px - p.x, s.py - p.y);
      if (d < s.rad && d < best) { best = d; nearest = s; }
    }
    if (nearest) { act.hidden = false; $('actLabel').textContent = (isTouch ? '' : '[E] ') + nearest.name; }
    else act.hidden = true;
  }

  function render() {
    const vw = innerWidth / zoom, vh = innerHeight / zoom;
    let camX = vw >= WORLD_W ? (WORLD_W - vw) / 2 : Math.max(0, Math.min(WORLD_W - vw, p.x - vw / 2));
    let camY = vh >= WORLD_H ? (WORLD_H - vh) / 2 : Math.max(0, Math.min(WORLD_H - vh, p.y - 16 - vh / 2));
    const k = zoom * dpr;
    camX = Math.round(camX * k) / k; camY = Math.round(camY * k) / k;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#1b1f2a'; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.imageSmoothingEnabled = false;
    ctx.setTransform(k, 0, 0, k, -camX * k, -camY * k);
    if (mapImg) ctx.drawImage(mapImg, 0, 0);

    const frame = CYCLE[Math.floor(p.anim) % 4];
    const list = [];
    for (const h of homes) {
      if (!h.owner || isMe(h.owner.game_name)) continue;
      const r = restPos(h);
      list.push({ y: r.y, x: r.x, draw: () => drawChar(h.sprite, r.x, r.y, DIR.down, 0), name: h.owner.game_name, resting: true });
    }
    list.push({ y: p.y, x: p.x, draw: () => drawChar(mySprite, p.x, p.y, p.dir, p.moving ? frame : 0), name: me.game_name, me: true });
    list.sort((a, b) => a.y - b.y);
    list.forEach(o => o.draw());

    // screen-space text
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const toS = (wx, wy) => [(wx - camX) * zoom, (wy - camY) * zoom];
    for (const h of homes) {                       // home name signs
      if (!h.owner) continue;
      const [sx, sy] = toS((h.x + 1.5) * T, h.y * T - 2);
      if (sx < -80 || sy < -40 || sx > innerWidth + 80 || sy > innerHeight + 40) continue;
      tag(sx, sy, h.owner.game_name, isMe(h.owner.game_name) ? '#ffd166' : '#b4ef8e');
    }
    for (const o of list) {
      const [sx, sy] = toS(o.x, o.y - 34);
      if (o.me) tag(sx, sy, o.name, '#ffd166');
      else if (o.resting) {                           // sleepy "z z"
        ctx.font = 'bold 12px Galmuri11, sans-serif'; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left';
        const b = Math.sin(t * 2) * 3;
        ctx.fillText('z', sx + 10, sy + 6 + b); ctx.fillText('z', sx + 17, sy - 2 + b);
      }
    }
    // interact hint over the spot
    if (nearest && !isTouch) {
      const [sx, sy] = toS(nearest.px, nearest.py - 30);
      tag(sx, sy + Math.sin(t * 5) * 2, '[E] ' + nearest.name, '#ffd166');
    }
    drawMinimap();
    if (joy.on) {
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(joy.bx, joy.by, 44, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      const jx = joy.x - joy.bx, jy = joy.y - joy.by, l = Math.hypot(jx, jy), m = l > 44 ? 44 / l : 1;
      ctx.fillStyle = 'rgba(255,209,102,.85)';
      ctx.beginPath(); ctx.arc(joy.bx + jx * m, joy.by + jy * m, 18, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawMinimap() {
    if (!mapImg) return;
    const mw = Math.min(180, innerWidth * 0.32), mh = mw * WORLD_H / WORLD_W, mx = innerWidth - mw - 10, my = 10;
    ctx.fillStyle = '#10131b'; ctx.fillRect(mx - 3, my - 3, mw + 6, mh + 6);
    ctx.imageSmoothingEnabled = true; ctx.drawImage(mapImg, mx, my, mw, mh); ctx.imageSmoothingEnabled = false;
    const s = mw / WORLD_W;
    if (myHome) { ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 1.5; ctx.strokeRect(mx + myHome.x * T * s, my + myHome.y * T * s, 3 * T * s, 3 * T * s); }
    ctx.fillStyle = '#ffd166'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(mx + p.x * s, my + p.y * s, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    if (!paused) update(dt); else p.moving = false;
    render();
    requestAnimationFrame(loop);
  }

  // ---------- start ----------
  $('meName').textContent = me.game_name;
  $('leaderBtn').hidden = me.role !== 'leader';
  $('logoutBtn').onclick = async () => { await sb.auth.signOut(); location.replace('login.html'); };
  $('loading').remove();
  $('hud').hidden = false;
  const hint = $('hint');
  hint.textContent = isTouch ? 'Drag anywhere to walk · hold RUN to run · tap the hand to interact' : 'Move: WASD / arrows · Run: hold Shift · Interact: E or Space';
  hint.hidden = false;
  setTimeout(() => { hint.style.opacity = '0'; }, 6000);
  setTimeout(() => { hint.hidden = true; }, 7000);
  requestAnimationFrame(loop);
})();
