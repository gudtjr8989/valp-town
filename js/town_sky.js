// VALP Town - sky: the town follows the viewer's own clock (아침 / 낮 / 노을 / 밤), lights at night, snow in December.
//
//   Morning is pink-gold, day is plain, sunset is orange, night is dark blue. Everyone sees THEIR local time,
//   so a member in Seoul and one in New York see different skies at the same moment (that is on purpose).
//   At night the street lamps, house windows and building doors glow (code light on top of the PixelLab map,
//   positions match tools/map32/build.py: lamps every 8 tiles on road rows 16 and 51, house types n % 4).
//   People carry a small soft light so you can always see yourself.
//   December: light snow, drawn in screen space. The ❄️ button in the menu turns it off (localStorage 'valp_snow' = '0').
//
//   Cost: one small (1/4 size) light canvas multiplied over the screen, only when it is not plain day; snow = ~100 dots.
//   Test: town.html?hour=21 (fixed hour, 0-24) and ?snow=1 (snow outside December).
//
//   town.js calls: VALPSky.init({ T, D, homes }) once, VALPSky.draw(ctx, view) each frame after the world is drawn.
window.VALPSky = (() => {
  const L = v => VALPLang.pick(v);
  const TX = {
    snowOn:  { en: '❄️ Snow: on', ko: '❄️ 눈: 켜짐', vi: '❄️ Tuyết: bật' },
    snowOff: { en: '❄️ Snow: off', ko: '❄️ 눈: 꺼짐', vi: '❄️ Tuyết: tắt' }
  };
  const q = new URLSearchParams(location.search);
  const fixedHour = q.has('hour') ? Math.max(0, Math.min(24, parseFloat(q.get('hour')) || 0)) : null;

  // [hour, multiply colour r g b, lights 0-1]. Between two keys the colours blend.
  const KEYS = [
    [0, 62, 74, 140, 1], [4.6, 62, 74, 140, 1],
    [5.8, 150, 130, 175, 0.75],      // first light: violet
    [6.6, 255, 190, 175, 0.3],       // dawn pink
    [7.8, 255, 236, 214, 0],         // morning gold
    [9.5, 255, 255, 255, 0], [16.3, 255, 255, 255, 0],
    [17.4, 255, 214, 165, 0],        // late afternoon
    [18.3, 250, 160, 120, 0.35],     // sunset orange
    [19.1, 150, 110, 160, 0.8],      // dusk purple
    [20.2, 62, 74, 140, 1], [24, 62, 74, 140, 1]
  ];
  let T = 32, homes = [], lights = [], windows = [];
  let sky = { r: 255, g: 255, b: 255, lit: 0 }, skyAt = -1;
  let snowOn = false, flakes = [], lastSnow = 0;
  const layer = document.createElement('canvas'), lctx = layer.getContext('2d');
  const SCALE = 4;                                   // light canvas is 1/4 of the screen

  // a white-to-clear round glow, made once and stamped for every light
  const glow = document.createElement('canvas'); glow.width = glow.height = 64;
  { const g = glow.getContext('2d'), rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, 'rgba(255,236,190,1)'); rg.addColorStop(0.35, 'rgba(255,214,150,.75)'); rg.addColorStop(1, 'rgba(255,200,130,0)');
    g.fillStyle = rg; g.fillRect(0, 0, 64, 64); }
  const warm = document.createElement('canvas'); warm.width = warm.height = 64;   // the coloured halo added on top (lamps)
  { const g = warm.getContext('2d'), rg = warm.getContext('2d').createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, 'rgba(255,190,90,.55)'); rg.addColorStop(0.4, 'rgba(255,150,60,.18)'); rg.addColorStop(1, 'rgba(255,140,50,0)');
    g.fillStyle = rg; g.fillRect(0, 0, 64, 64); }

  const localHour = () => { if (fixedHour != null) return fixedHour; const d = new Date(); return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; };
  function computeSky() {
    const h = localHour();
    let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1][0] <= h) i++;
    const a = KEYS[i], b = KEYS[i + 1], f = b[0] > a[0] ? Math.max(0, Math.min(1, (h - a[0]) / (b[0] - a[0]))) : 0;
    const m = k => a[k] + (b[k] - a[k]) * f;
    sky = { r: Math.round(m(1)), g: Math.round(m(2)), b: Math.round(m(3)), lit: m(4) };
  }

  // ---------- where the lights are ----------
  // house window glass (x, y, w, h) inside the 96x96 house picture, per house type (houses_a_0..3)
  const HOUSE_WIN = [
    [[11, 62, 16, 11], [68, 62, 16, 11], [43, 32, 11, 9]],
    [[15, 63, 18, 11], [69, 63, 12, 11], [43, 34, 11, 12]],
    [[18, 59, 12, 20], [67, 59, 13, 20]],
    [[15, 58, 13, 14], [66, 58, 14, 14], [41, 30, 12, 11]]
  ];
  const NOT_BUILDING = { fountain: 1, squads: 1, city_hall_plaza: 1, rally_plaza: 1, fishing_spot: 1, helipad: 1, arena: 1, stadium: 1, exploration_camp: 1, valp_tower: 1, city_gate: 1 };
  function buildLights(D) {
    lights = []; windows = [];
    for (let x = 4; x < 96; x += 8) for (const ry of [51, 16]) {           // street lamps (same loop as build.py)
      if (ry === 51 && x >= 84) continue;
      lights.push({ x: x * T + 16, y: ry * T - 41, r: 3.2 * T, lamp: true });
    }
    for (const s of D.spots || []) {
      const x = s.x * T, y = s.y * T;
      if (s.id === 'arena') lights.push({ x, y: y - 2.5 * T, r: 4.5 * T }, { x: x - 2.5 * T, y: y - 5 * T, r: 2 * T, lamp: true }, { x: x + 2.5 * T, y: y - 5 * T, r: 2 * T, lamp: true });
      else if (s.id === 'stadium') lights.push({ x, y: y - 3 * T, r: 6 * T }, { x: x - 3 * T, y: y - 5.5 * T, r: 2 * T, lamp: true }, { x: x + 3 * T, y: y - 5.5 * T, r: 2 * T, lamp: true });
      else if (s.id === 'valp_tower') lights.push({ x, y: y - 1.2 * T, r: 3.5 * T }, { x, y: y - 9.3 * T, r: 3.2 * T, lamp: true, beam: true });
      else if (s.id === 'fountain') lights.push({ x, y: y - 1.2 * T, r: 2.4 * T });
      else if (s.id === 'fishing_spot') lights.push({ x, y: y + 0.5 * T, r: 2.4 * T, lamp: true });
      else if (s.id === 'helipad') lights.push({ x, y: y - 3 * T, r: 3 * T });
      else if (s.id === 'city_gate') lights.push({ x: x - 1.6 * T, y: y + 0.6 * T, r: 2.2 * T, lamp: true }, { x: x + 1.6 * T, y: y + 0.6 * T, r: 2.2 * T, lamp: true });
      else if (s.id === 'city_hall_plaza' || s.id === 'rally_plaza') lights.push({ x, y, r: 3.5 * T });
      else if (!NOT_BUILDING[s.id]) lights.push({ x, y: y - 1.1 * T, r: 2.6 * T }, { x, y: y - 2.8 * T, r: 3 * T, soft: true });
    }
    if (window.VALPXmas) lights.push({ x: 45.5 * T, y: 42.5 * T, r: 3.6 * T });   // the Christmas tree below VALP Tower (js/town_xmas.js)
  }
  function buildWindows() {
    windows = [];
    homes.forEach((h, n) => {
      if (h.pond || h.styleImg) return;                     // the frog pond and the special homes have their own look
      const wins = HOUSE_WIN[n % 4];
      for (const [wx, wy, ww, wh] of wins) windows.push({ x: h.x * T + wx, y: h.y * T + wy, w: ww, h: wh, home: h, seed: (n * 7 + wx) % 13 });
      lights.push({ x: (h.x + 1.5) * T, y: (h.y + 2.4) * T, r: 2.2 * T, soft: true });
    });
  }

  // ---------- snow ----------
  function snowWanted() {
    if (q.get('snow') === '1') return true;
    if (q.get('snow') === '0') return false;
    let off = false; try { off = localStorage.getItem('valp_snow') === '0'; } catch (e) { /* ignore */ }
    return !off && new Date().getMonth() === 11;
  }
  function makeFlakes() {
    const lowFx = window.VALPPerf && VALPPerf.low;                // light mode (js/town_perf.js): a third of the snow
    const n = Math.round(Math.max(40, Math.min(130, innerWidth * innerHeight / 9000)) / (lowFx ? 3 : 1));
    flakes = [];
    for (let i = 0; i < n; i++) flakes.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, s: 1 + Math.random() * 2, v: 18 + Math.random() * 30, ph: Math.random() * 6.3 });
  }
  function snowButton() {
    if (new Date().getMonth() !== 11 && q.get('snow') !== '1') return;    // only in December
    const hud = document.getElementById('hud'); if (!hud) return;
    snowOn = snowWanted();
    const b = document.createElement('button'); b.className = 'btn ghost more'; b.type = 'button'; b.id = 'snowBtn';
    const label = () => { b.textContent = L(snowOn ? TX.snowOn : TX.snowOff); };
    b.onclick = () => {
      snowOn = !snowOn;
      try { localStorage.setItem('valp_snow', snowOn ? '1' : '0'); } catch (e) { /* ignore */ }
      if (snowOn) makeFlakes();
      label();
    };
    const lang = hud.querySelector('[data-lang-btn]');
    hud.insertBefore(b, lang || null);
    label(); VALPLang.onChange(label);
  }

  function init(o) {
    T = o.T; homes = o.homes || [];
    buildLights(o.D); buildWindows();
    computeSky();
    snowOn = snowWanted(); if (snowOn) makeFlakes();
    addEventListener('resize', () => { if (snowOn) makeFlakes(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', snowButton); else snowButton();

  // view: { camX, camY, zoom, t, people: [{x, y}] }   ctx is in screen pixels (setTransform(dpr...))
  function draw(ctx, v) {
    if (Math.floor(v.t) !== skyAt) { skyAt = Math.floor(v.t); computeSky(); }
    const W = innerWidth, H = innerHeight, z = v.zoom;
    const plain = sky.r > 252 && sky.g > 252 && sky.b > 252 && sky.lit <= 0;
    if (!plain && window.VALPPerf && VALPPerf.low) {      // light mode: one flat tint + lamp halos, no glow layer or windows
      ctx.save();
      ctx.globalAlpha = Math.min(0.62, (255 - (sky.r + sky.g + sky.b) / 3) / 255 * 1.05);
      ctx.fillStyle = `rgb(${Math.round(sky.r * 0.28)},${Math.round(sky.g * 0.28)},${Math.round(sky.b * 0.38)})`;
      ctx.fillRect(0, 0, W, H);
      if (sky.lit > 0.01) {
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = sky.lit;
        for (const l of lights) {
          if (!l.lamp) continue;
          const sx = (l.x - v.camX) * z, sy = (l.y - v.camY) * z, r = (l.beam ? 1.8 : 1.1) * T * z;
          if (sx < -r || sy < -r || sx > W + r || sy > H + r) continue;
          ctx.drawImage(warm, sx - r, sy - r, r * 2, r * 2);
        }
      }
      ctx.restore();
    } else if (!plain) {
      const lw = Math.ceil(W / SCALE), lh = Math.ceil(H / SCALE);
      if (layer.width !== lw || layer.height !== lh) { layer.width = lw; layer.height = lh; }
      lctx.globalCompositeOperation = 'source-over';
      lctx.fillStyle = `rgb(${sky.r},${sky.g},${sky.b})`; lctx.fillRect(0, 0, lw, lh);
      if (sky.lit > 0.01) {
        lctx.globalCompositeOperation = 'lighter';
        const k = z / SCALE;
        const stamp = (wx, wy, r, a) => {
          const sx = (wx - v.camX) * k, sy = (wy - v.camY) * k, sr = r * k;
          if (sx < -sr || sy < -sr || sx > lw + sr || sy > lh + sr) return;
          lctx.globalAlpha = a; lctx.drawImage(glow, sx - sr, sy - sr, sr * 2, sr * 2);
        };
        for (const l of lights) stamp(l.x, l.y, l.r, sky.lit * (l.soft ? 0.45 : 0.9));
        for (const p of v.people || []) stamp(p.x, p.y - 14, 2.1 * T, sky.lit * 0.55);   // everyone carries a little light
        lctx.globalAlpha = 1;
      }
      ctx.save();
      ctx.globalCompositeOperation = 'multiply'; ctx.imageSmoothingEnabled = true;
      ctx.drawImage(layer, 0, 0, layer.width * SCALE, layer.height * SCALE);
      ctx.restore();
      if (sky.lit > 0.01) {                                // warm glass + lamp halos, added on top
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const toS = (wx, wy) => [(wx - v.camX) * z, (wy - v.camY) * z];
        for (const w of windows) {
          const [sx, sy] = toS(w.x, w.y);
          if (sx < -40 || sy < -40 || sx > W + 40 || sy > H + 40) continue;
          // most windows are lit; a few go dark late at night, and they flicker a tiny bit like a fireplace
          const late = localHour() < 5 || localHour() > 23 ? (w.seed % 3 === 0 ? 0 : 1) : 1;
          if (!late) continue;
          ctx.globalAlpha = sky.lit * (w.home.owner ? 0.62 + 0.06 * Math.sin(v.t * 2.3 + w.seed) : 0.22);   // empty lots stay dim
          ctx.fillStyle = '#ffb347'; ctx.fillRect(sx, sy, w.w * z, w.h * z);
        }
        for (const l of lights) {
          if (!l.lamp) continue;
          const [sx, sy] = toS(l.x, l.y), r = (l.beam ? 1.8 : 1.1) * T * z;
          if (sx < -r || sy < -r || sx > W + r || sy > H + r) continue;
          ctx.globalAlpha = sky.lit; ctx.drawImage(warm, sx - r, sy - r, r * 2, r * 2);
        }
        ctx.restore();
      }
    }
    if (snowOn && flakes.length) {
      const now = performance.now(), dt = Math.min(0.05, lastSnow ? (now - lastSnow) / 1000 : 0.016); lastSnow = now;
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      for (const f of flakes) {
        f.y += f.v * dt; f.x += Math.sin(v.t * 1.3 + f.ph) * 12 * dt;
        if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
        if (f.x < -4) f.x = W + 3; else if (f.x > W + 4) f.x = -3;
        ctx.fillRect(Math.round(f.x), Math.round(f.y), f.s, f.s);
      }
    }
  }
  return { init, draw, hour: localHour, sky: () => sky, snowing: () => snowOn };
})();
