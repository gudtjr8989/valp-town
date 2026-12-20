// VALP Town - shared "game feel" effects for the canvas games (2026-12-09).
// Based on the game-feel code in KDY's "The Way of the Fist" (dragon.js: hit sparks, hit-stop, slow motion,
// camera zoom that never shows the edge of the stage, dust). Thank you, KDY! Rewritten as one shared VALP helper.
// Everything here is only drawing: it never changes the game itself, so online games stay in sync.
//
//   const fx = VALPFx.create();
//   fx.shake(px, sec)                  shake the screen (px = how far, fades out over sec)
//   fx.flash(color, sec, alpha)        a full-screen flash (white on a big hit, red when you are hurt)
//   fx.zoom(amount, sec, x, y)         a quick camera punch toward (x, y): amount 0.08 = 8 % closer (at most 8 %, like KDY's)
//   fx.sparks(x, y, opt)               little flying sparks { n, color, colors, speed, life, gravity, size, up }
//   fx.dust(x, y, opt)                 a puff of dust (landings, dashes, knock-downs)
//   fx.ring(x, y, opt)                 an expanding ring { color, r, life, width }
//   fx.burst(x, y, size, color)        KDY's star-shaped hit spark: size 'small' | 'heavy' | 'parry' | 'counter' | 'ult'
//   fx.text(x, y, str, opt)            floating text that rises and fades { color, size, life, rise }
//   fx.hitstop(sec)                    ask for a short freeze; the game checks fx.frozen() and skips its steps
//   fx.slowmo(factor, sec)             ask for slow motion; the game reads fx.speed() (1 = normal)
//   fx.update(dt)                      dt in seconds of real time (call once per drawn frame)
//   fx.camera(ctx, W, H)               call after the base transform, before drawing the world
//   fx.drawWorld(ctx)                  particles and texts, in world coordinates (inside the camera)
//   fx.drawScreen(ctx, W, H)           the flash, over everything (after the camera is reset)
//   fx.clear()                         drop everything (new round, leaving the game)
//
// Players who asked their phone/PC for less motion get gentler shakes and zooms and no flashes.
window.VALPFx = (() => {
  // live: the ⚙️ "less shaking" choice (js/sound_master.js VALPAccess) or the phone's own reduce-motion setting
  const calm = () => window.VALPAccess ? VALPAccess.calm() : !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const MAX_PARTS = 260;

  function create() {
    let shakeAmp = 0, shakeT = 0, shakeDur = 1;
    let zoomAmt = 0, zoomT = 0, zoomDur = 1, zx = 0, zy = 0;
    let flashColor = '#fff', flashA = 0, flashT = 0, flashDur = 1;
    let stopT = 0, slowF = 1, slowT = 0;
    let parts = [], texts = [], rings = [], bursts = [];
    let sx = 0, sy = 0;

    const api = {
      shake(px, sec = 0.25) {
        px *= calm() ? 0.3 : 1;
        if (px >= shakeAmp * (shakeT / shakeDur)) { shakeAmp = px; shakeT = shakeDur = sec; }
      },
      flash(color = '#fff', sec = 0.15, alpha = 0.6) {
        if (calm()) return;
        flashColor = color; flashA = alpha; flashT = flashDur = sec;
      },
      zoom(amount = 0.08, sec = 0.3, x = 0, y = 0) {
        amount = Math.min(0.08, amount) * (calm() ? 0.3 : 1);
        if (amount >= zoomAmt * (zoomT / zoomDur)) { zoomAmt = amount; zoomT = zoomDur = sec; zx = x; zy = y; }
      },
      hitstop(sec = 0.06) { stopT = Math.max(stopT, sec); },
      slowmo(factor = 0.35, sec = 0.8) { slowF = factor; slowT = Math.max(slowT, sec); },
      frozen() { return stopT > 0; },
      speed() { return slowT > 0 ? slowF : 1; },

      sparks(x, y, o = {}) {
        const n = o.n || 8, sp = o.speed || 160, cols = o.colors || [o.color || '#ffd166', '#ffffff'];
        for (let i = 0; i < n; i++) {
          const a = o.up ? rnd(-Math.PI * 0.95, -Math.PI * 0.05) : rnd(0, Math.PI * 2), v = rnd(sp * 0.4, sp);
          add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.gravity ?? 380, life: rnd(0.6, 1) * (o.life || 0.35),
            size: o.size || 3, color: cols[i % cols.length], kind: 'spark', drag: 0.9 });
        }
      },
      dust(x, y, o = {}) {
        const n = o.n || 6;
        for (let i = 0; i < n; i++) {
          const dir = i % 2 ? 1 : -1;
          add({ x: x + rnd(-4, 4), y: y - rnd(0, 4), vx: dir * rnd(20, o.speed || 70), vy: -rnd(10, 40), g: -10,
            life: rnd(0.3, o.life || 0.5), size: rnd(3, o.size || 6), color: o.color || '#c9b79a', kind: 'dust', drag: 0.85 });
        }
      },
      ring(x, y, o = {}) {
        rings.push({ x, y, r0: o.r0 || 4, r: o.r || 40, t: 0, life: o.life || 0.3, color: o.color || '#ffffff', w: o.width || 3 });
      },
      burst(x, y, size = 'small', color = '#fde047') {
        const col = size === 'parry' ? '#38bdf8' : size === 'counter' ? '#fbbf24' : color;
        const life = (size === 'ult' || size === 'counter' ? 16 : size === 'parry' ? 15 : size === 'heavy' ? 14 : 10) / 60;
        bursts.push({ x, y, size, col, t: 0, life, seed: Math.random() * 6.28 });
        if (bursts.length > 24) bursts.shift();
      },
      text(x, y, str, o = {}) {
        texts.push({ x, y, str: String(str), t: 0, life: o.life || 0.8, color: o.color || '#ffffff', size: o.size || 14, rise: o.rise ?? 36,
          vx: o.drift ?? rnd(-12, 12) });
        if (texts.length > 40) texts.shift();
      },

      update(dt) {
        dt = Math.min(dt, 0.1);
        if (stopT > 0) stopT -= dt;
        if (slowT > 0) { slowT -= dt; if (slowT <= 0) slowF = 1; }
        if (shakeT > 0) shakeT -= dt;
        if (zoomT > 0) zoomT -= dt;
        if (flashT > 0) flashT -= dt;
        const k = shakeT > 0 ? shakeAmp * (shakeT / shakeDur) : 0;
        sx = k ? Math.round(rnd(-k, k)) : 0; sy = k ? Math.round(rnd(-k, k) * 0.6) : 0;
        // the world's own slow motion also slows the sparks
        const pdt = dt * api.speed();
        for (const p of parts) {
          p.t += pdt; p.vy += p.g * pdt;
          const d = Math.pow(p.drag, pdt * 10); p.vx *= d; p.vy *= d;
          p.x += p.vx * pdt; p.y += p.vy * pdt;
        }
        parts = parts.filter(p => p.t < p.life);
        for (const t of texts) t.t += dt;
        texts = texts.filter(t => t.t < t.life);
        for (const r of rings) r.t += pdt;
        rings = rings.filter(r => r.t < r.life);
        for (const b of bursts) b.t += pdt;
        bursts = bursts.filter(b => b.t < b.life);
      },

      camera(ctx, W, H) {
        if (zoomT > 0) {
          // zoom toward the hit, but keep the stage filling the screen (KDY's getClampedCamOffset)
          const e = zoomT / zoomDur, z = 1 + zoomAmt * e;
          const tx = Math.max(W * (1 - z), Math.min(0, zx * (1 - z))), ty = Math.max(H * (1 - z), Math.min(0, zy * (1 - z)));
          ctx.translate(tx, ty); ctx.scale(z, z);
        }
        if (sx || sy) ctx.translate(sx, sy);
      },
      drawWorld(ctx) {
        ctx.save();
        for (const r of rings) {
          const e = r.t / r.life;
          ctx.globalAlpha = 1 - e; ctx.strokeStyle = r.color; ctx.lineWidth = r.w;
          ctx.beginPath(); ctx.arc(Math.round(r.x), Math.round(r.y), r.r0 + (r.r - r.r0) * Math.sqrt(e), 0, Math.PI * 2); ctx.stroke();
        }
        for (const b of bursts) drawBurst(ctx, b);
        for (const p of parts) {
          const e = p.t / p.life;
          ctx.globalAlpha = p.kind === 'dust' ? 0.55 * (1 - e) : 1 - e * e;
          ctx.fillStyle = p.color;
          const s = p.kind === 'dust' ? p.size * (1 + e) : Math.max(1, p.size * (1 - e * 0.6));
          ctx.fillRect(Math.round(p.x - s / 2), Math.round(p.y - s / 2), Math.round(s), Math.round(s));
        }
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (const t of texts) {
          const e = t.t / t.life, pop = e < 0.15 ? 1 + (0.15 - e) * 4 : 1;   // pops in a little bigger
          const x = Math.round(t.x + t.vx * e), y = Math.round(t.y - t.rise * (1 - (1 - e) * (1 - e)));
          ctx.globalAlpha = e > 0.6 ? (1 - e) / 0.4 : 1;
          ctx.font = `bold ${Math.round(t.size * pop)}px Galmuri11, monospace`;
          ctx.fillStyle = '#10131b'; ctx.fillText(t.str, x + 2, y + 2);
          ctx.fillStyle = t.color; ctx.fillText(t.str, x, y);
        }
        ctx.restore();
      },
      drawScreen(ctx, W, H) {
        if (flashT <= 0) return;
        ctx.save(); ctx.globalAlpha = flashA * (flashT / flashDur); ctx.fillStyle = flashColor; ctx.fillRect(0, 0, W, H); ctx.restore();
      },
      clear() { parts = []; texts = []; rings = []; bursts = []; shakeT = zoomT = flashT = stopT = slowT = 0; slowF = 1; sx = sy = 0; }
    };
    // KDY's hit spark: a star with a white core and lines flying out (dragon.js, sparkList drawing)
    function drawBurst(c, sp) {
      const prog = sp.t / sp.life, ctr = sp.size === 'counter';
      const baseR = sp.size === 'ult' ? 44 : ctr ? 46 : sp.size === 'parry' ? 36 : sp.size === 'heavy' ? 32 : 17;
      const cnt = (sp.size === 'ult' || ctr) ? 12 : sp.size === 'small' ? 7 : 10;
      const rOut = baseR * (0.65 + prog * 0.75), rIn = baseR * (ctr ? 0.18 : 0.24) * (1 - prog * 0.35);
      c.globalAlpha = Math.max(0, 1 - prog);
      if (ctr) {
        c.strokeStyle = '#fbbf24'; c.lineWidth = 3.2; c.beginPath(); c.arc(sp.x, sp.y, 12 + prog * 46, 0, 7); c.stroke();
        c.strokeStyle = '#ffffff'; c.lineWidth = 1.8; c.beginPath(); c.arc(sp.x, sp.y, 6 + prog * 32, 0, 7); c.stroke();
      }
      c.fillStyle = sp.col; c.beginPath();
      for (let j = 0; j < cnt * 2; j++) {
        const a = sp.seed + j * Math.PI / cnt, rad = j % 2 === 0 ? rOut : rIn;
        const x = sp.x + Math.cos(a) * rad, y = sp.y + Math.sin(a) * rad;
        if (j === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(sp.x, sp.y, baseR * (ctr ? 0.34 : 0.26) * (1 - prog * 0.5), 0, 7); c.fill();
      c.strokeStyle = sp.size === 'parry' ? '#e0f2fe' : ctr ? '#ffffff' : '#fef08a';
      c.lineWidth = sp.size === 'small' ? 1.8 : ctr ? 3.0 : 2.6; c.lineCap = 'round';
      for (let s = 0; s < cnt; s++) {
        const a = sp.seed + s * (Math.PI * 2 / cnt) + 0.18;
        const d0 = rOut * (ctr ? 0.38 : 0.55), d1 = rOut * (ctr ? 1.35 + prog * 0.55 : 1.12 + prog * 0.45);
        c.beginPath(); c.moveTo(sp.x + Math.cos(a) * d0, sp.y + Math.sin(a) * d0); c.lineTo(sp.x + Math.cos(a) * d1, sp.y + Math.sin(a) * d1); c.stroke();
      }
    }
    function add(p) { p.t = 0; parts.push(p); if (parts.length > MAX_PARTS) parts.splice(0, parts.length - MAX_PARTS); }
    return api;
  }
  return { create };
})();
