// VALP Town - Frank Boss Raid art helpers (used by the raid game).
//   RaidArt.downed(img, characterId) -> a canvas: the character lying on their back with ✖✖ eyes
//   RaidArt.drawRevive(ctx, x, y, t, progress, lang) -> the bouncing "REVIVE" arrow (and the revive ring)
window.RaidArt = (() => {
  // Where each character's eyes are in its 32x32 sprite: [x, y, size of the ✖] (centre of each eye).
  // A new character uses DEFAULT_EYES until its own entry is added here.
  const EYES = {
    adxad: [[13, 8, 3], [18, 8, 3]],
    barbie_loli: [[12, 12, 3], [19, 12, 3]],
    blue_hood: [[12, 10, 3], [18, 10, 3]],
    blue_rabbit: [[10, 15, 4], [21, 15, 4]],
    fruckee: [[11, 9, 3], [20, 9, 3]],
    gaebulbul: [[10, 9, 3], [22, 9, 3]],
    guest_boy: [[12, 11, 3], [20, 11, 3]],
    guest_girl: [[12, 11, 3], [20, 11, 3]],
    hohoia: [[12, 11, 3], [20, 11, 3]],
    jummy1: [[13, 12, 3], [19, 12, 3]],
    little_ghost: [[12, 12, 3], [19, 12, 3]],
    nezuko523: [[13, 11, 3], [20, 11, 3]],
    nuugets: [[13, 9, 3], [19, 9, 3]],
    sobamisomaru: [[11, 14, 4], [20, 14, 4]],
    tamgu: [[13, 15, 4], [19, 15, 4]]
  };
  const DEFAULT_EYES = [[12, 11, 3], [20, 11, 3]];
  const X_COLOR = '#1b1622';

  // the colour of the face next to an eye: the first light, non-transparent pixel found around it
  function faceColor(data, x, y, r) {
    const tries = [[0, r + 1], [0, -r - 1], [-r - 1, 0], [r + 1, 0], [0, r + 2], [r + 2, r + 1], [-r - 2, r + 1]];
    for (const [dx, dy] of tries) {
      const px = x + dx, py = y + dy;
      if (px < 0 || py < 0 || px > 31 || py > 31) continue;
      const i = (py * 32 + px) * 4, a = data[i + 3];
      if (a < 200) continue;
      const lum = data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11;
      if (lum > 90) return `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`;
    }
    return null;
  }

  // img: the character's 32x32 sprite (or any image/canvas with the sprite at 0,0)
  function downed(img, charId) {
    const face = document.createElement('canvas'); face.width = 32; face.height = 32;
    const f = face.getContext('2d');
    f.imageSmoothingEnabled = false;
    f.drawImage(img, 0, 0, 32, 32, 0, 0, 32, 32);
    const data = f.getImageData(0, 0, 32, 32).data;
    for (const [x, y, s] of EYES[(window.VALP && VALP.guestBase ? VALP.guestBase(charId) : charId)] || DEFAULT_EYES) {
      const r = Math.floor(s / 2);
      const col = faceColor(data, x, y, r + (s % 2 ? 0 : 0));
      const x0 = x - r, y0 = y - r, n = s % 2 ? s : s;
      if (col) { f.fillStyle = col; f.fillRect(x0 - 1, y0 - 1, n + 2, n + 2); }   // cover the open eye
      f.fillStyle = X_COLOR;
      for (let i = 0; i < n; i++) { f.fillRect(x0 + i, y0 + i, 1, 1); f.fillRect(x0 + n - 1 - i, y0 + i, 1, 1); }   // ✖
    }
    // lying on their back: turned a quarter so the head points left, sitting on the ground line
    const out = document.createElement('canvas'); out.width = 32; out.height = 32;
    const o = out.getContext('2d');
    o.imageSmoothingEnabled = false;
    o.translate(0, 32); o.rotate(-Math.PI / 2);
    o.drawImage(face, 0, 0);
    // trim: move the figure down so it rests on the bottom edge
    const d = o.getImageData(0, 0, 32, 32).data;
    let bottom = 31; while (bottom > 0 && ![...Array(32).keys()].some(x => d[(bottom * 32 + x) * 4 + 3] > 0)) bottom--;
    if (bottom < 31) {
      const tmp = document.createElement('canvas'); tmp.width = 32; tmp.height = 32;
      tmp.getContext('2d').drawImage(out, 0, 31 - bottom);
      return tmp;
    }
    return out;
  }

  // the "REVIVE ⬇" arrow bouncing over a downed player; progress 0..1 draws the revive ring around them
  function drawRevive(ctx, x, y, t, progress, lang) {
    const bob = Math.sin(t * 6) * 3;
    const label = lang === 'ko' ? '부활' : lang === 'vi' ? 'HỒI SINH' : 'REVIVE';
    ctx.save();
    ctx.font = 'bold 11px Galmuri11, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.lineWidth = 3; ctx.strokeStyle = '#10131b'; ctx.fillStyle = '#ffd166';
    ctx.strokeText(label, x, y - 18 + bob); ctx.fillText(label, x, y - 18 + bob);
    ctx.beginPath();                                     // arrow pointing down at them
    ctx.moveTo(x - 7, y - 16 + bob); ctx.lineTo(x + 7, y - 16 + bob); ctx.lineTo(x, y - 7 + bob); ctx.closePath();
    ctx.lineWidth = 2.5; ctx.stroke(); ctx.fill();
    if (progress > 0) {                                  // filling ring while a teammate revives
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(16,19,27,.7)';
      ctx.beginPath(); ctx.arc(x, y + 10, 20, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#6fe36a';
      ctx.beginPath(); ctx.arc(x, y + 10, 20, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, progress)); ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- attack effects (drawn in world pixels; t = time in seconds, for wobble/animation) ----------
  const OUT = '#10131b', GOO = '#7dff4a', GOO_D = '#2f8a24', GOO_L = '#e8ffc8';

  // red warning on the ground before an attack lands; progress 0..1 fills it (full = it hits now)
  function warnCircle(ctx, x, y, r, progress, t) {
    ctx.save();
    ctx.fillStyle = `rgba(230, 40, 40, ${0.16 + 0.08 * Math.sin(t * 14)})`;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255, 60, 50, .38)';
    ctx.beginPath(); ctx.ellipse(x, y, r * progress, r * 0.6 * progress, 0, 0, Math.PI * 2); ctx.fill();
    ctx.setLineDash([5, 4]); ctx.lineDashOffset = -t * 20; ctx.lineWidth = 2; ctx.strokeStyle = '#ff4a3d';
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.6, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  // red warning strip (gauntlet slam / charge path) from x,y in direction ang
  function warnLine(ctx, x, y, ang, len, width, progress, t) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = `rgba(230, 40, 40, ${0.16 + 0.08 * Math.sin(t * 14)})`; ctx.fillRect(0, -width / 2, len, width);
    ctx.fillStyle = 'rgba(255, 60, 50, .38)'; ctx.fillRect(0, -width / 2, len * progress, width);
    ctx.setLineDash([5, 4]); ctx.lineDashOffset = -t * 20; ctx.lineWidth = 2; ctx.strokeStyle = '#ff4a3d';
    ctx.strokeRect(0, -width / 2, len, width);
    ctx.setLineDash([]); ctx.fillStyle = '#ff4a3d';                       // chevrons showing the direction
    for (let i = 1; i <= 3; i++) {
      const cx = len * i / 4;
      ctx.beginPath(); ctx.moveTo(cx - 4, -6); ctx.lineTo(cx + 3, 0); ctx.lineTo(cx - 4, 6); ctx.lineTo(cx - 1, 0); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  // stomp shockwave: an expanding ring with dust; age 0..1
  function shockwave(ctx, x, y, r, age) {
    ctx.save();
    const a = 1 - age;
    ctx.lineWidth = 6 * a + 1; ctx.strokeStyle = `rgba(232, 255, 200, ${a})`;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.6, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = `rgba(125, 255, 74, ${a})`;
    ctx.beginPath(); ctx.ellipse(x, y, r - 5, (r - 5) * 0.6, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = `rgba(150, 130, 100, ${a * 0.9})`;                    // dust kicked up along the ring
    for (let i = 0; i < 14; i++) {
      const ang = i / 14 * Math.PI * 2, d = r + Math.sin(i * 7) * 4;
      ctx.fillRect(x + Math.cos(ang) * d - 2, y + Math.sin(ang) * d * 0.6 - 2 - age * 6, 4, 4);
    }
    ctx.restore();
  }
  // a goo blob flying from Frank's tank: (x,y) on the ground, h = height above it (shadow stays on the ground)
  function gooBlob(ctx, x, y, h, t, size = 7) {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, y, size * (1 - h / 400), size * 0.4, 0, 0, Math.PI * 2); ctx.fill();
    const by = y - h, w = Math.sin(t * 18) * 0.8;
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(x, by, size + 1.5 + w, size + 1.5 - w, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = GOO; ctx.beginPath(); ctx.ellipse(x, by, size + w, size - w, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = GOO_D; ctx.beginPath(); ctx.ellipse(x + 2, by + 2, size * 0.55, size * 0.45, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = GOO_L; ctx.fillRect(x - size * 0.5, by - size * 0.55, 3, 3);
    ctx.fillStyle = GOO; ctx.fillRect(x - 1, by + size + 1, 2, 3); ctx.fillRect(x + 3, by + size, 2, 2);   // drips
    ctx.restore();
  }
  // poison puddle left on the ground (hurts while you stand in it); life 0..1 shrinks it at the end
  function puddle(ctx, x, y, r, t, life = 1) {
    ctx.save();
    const rr = r * Math.min(1, life * 4);
    ctx.globalAlpha = Math.min(1, life * 3);
    ctx.fillStyle = 'rgba(30, 90, 20, .55)'; ctx.beginPath(); ctx.ellipse(x, y, rr + 2, rr * 0.55 + 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(110, 230, 70, .62)'; ctx.beginPath(); ctx.ellipse(x, y, rr, rr * 0.55, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(200, 255, 160, .6)'; ctx.fillRect(x - rr * 0.4, y - rr * 0.2, rr * 0.35, 2);
    for (let i = 0; i < 3; i++) {                                         // bubbles popping
      const ph = (t * 1.3 + i * 0.37) % 1, bx = x + Math.cos(i * 2.4) * rr * 0.5, by = y + Math.sin(i * 2.4) * rr * 0.25;
      ctx.strokeStyle = `rgba(232, 255, 200, ${1 - ph})`; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(bx, by - ph * 3, 1 + ph * 3, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }
  // the Spitter's spit: a small glob with a trail, flying in direction ang
  function spit(ctx, x, y, ang, t) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = 'rgba(125, 255, 74, .35)'; ctx.fillRect(-14, -2, 10, 4);
    ctx.fillStyle = 'rgba(125, 255, 74, .6)'; ctx.fillRect(-8, -2.5, 6, 5);
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = GOO; ctx.beginPath(); ctx.arc(0, 0, 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = GOO_L; ctx.fillRect(0, -2, 2, 2);
    ctx.restore();
  }
  // Fighter's sword swing: a bright crescent slash in front (ang), progress 0..1
  function swing(ctx, x, y, ang, progress, r = 26) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const a0 = -1.2 + progress * 0.4, a1 = a0 + 2.4 * Math.min(1, progress * 1.6), fade = 1 - Math.max(0, progress - 0.6) / 0.4;
    ctx.globalAlpha = fade;
    ctx.fillStyle = 'rgba(255, 245, 200, .9)';
    ctx.beginPath(); ctx.arc(0, 0, r, a0, a1); ctx.arc(-6, 0, r - 4, a1, a0, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255, 209, 102, .7)';
    ctx.beginPath(); ctx.arc(0, 0, r - 5, a0, a1); ctx.arc(-6, 0, r - 10, a1, a0, true); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // Fighter's Guard: a shield bubble with a hex pattern
  function shield(ctx, x, y, t, r = 20) {
    ctx.save();
    const p = 1 + Math.sin(t * 8) * 0.04;
    ctx.fillStyle = 'rgba(122, 211, 255, .18)'; ctx.beginPath(); ctx.arc(x, y, r * p, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(122, 211, 255, .95)'; ctx.stroke();
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(200, 240, 255, .55)';
    for (let i = 0; i < 6; i++) {                                         // hex panels
      const a = i * Math.PI / 3 + t * 0.6;
      const hx = x + Math.cos(a) * r * 0.55, hy = y + Math.sin(a) * r * 0.55;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) { const b = k * Math.PI / 3; ctx.lineTo(hx + Math.cos(b) * 5, hy + Math.sin(b) * 5); }
      ctx.closePath(); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(x - r * 0.5, y - r * 0.6, 4, 2);
    ctx.restore();
  }
  // Rider's charge: speed lines and dust behind (ang = riding direction)
  function chargeTrail(ctx, x, y, ang, t) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.strokeStyle = 'rgba(255, 255, 255, .7)'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const yy = -12 + i * 6, off = (t * 90 + i * 13) % 20;
      ctx.beginPath(); ctx.moveTo(-18 - off, yy); ctx.lineTo(-34 - off, yy); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(170, 150, 120, .6)';
    for (let i = 0; i < 4; i++) { const d = (t * 60 + i * 9) % 30; ctx.beginPath(); ctx.arc(-20 - d, 10 + Math.sin(i) * 3, 3 + d / 10, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  // hit spark + floating damage number (age 0..1)
  function hit(ctx, x, y, dmg, age, crit) {
    ctx.save();
    const a = 1 - age;
    if (age < 0.35) {
      ctx.fillStyle = crit ? '#ffd166' : '#ffffff';
      const s = 6 + age * 16;
      for (let i = 0; i < 4; i++) { const ang = i * Math.PI / 2 + 0.4; ctx.fillRect(x + Math.cos(ang) * s - 1.5, y + Math.sin(ang) * s - 1.5, 3, 3); }
    }
    ctx.globalAlpha = a;
    ctx.font = `bold ${crit ? 14 : 11}px Galmuri11, sans-serif`; ctx.textAlign = 'center';
    ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.fillStyle = crit ? '#ffd166' : '#ffffff';
    ctx.strokeText(dmg, x, y - 8 - age * 16); ctx.fillText(dmg, x, y - 8 - age * 16);
    ctx.restore();
  }

  // ---------- class gear ----------
  // Fighter's sword: hilt at (x,y), blade pointing along ang (radians), len pixels
  function sword(ctx, x, y, ang, len = 13) {
    ctx.save(); ctx.translate(Math.round(x), Math.round(y)); ctx.rotate(ang);
    ctx.fillStyle = OUT; ctx.fillRect(-3, -2.5, len + 5, 5);                       // outline
    ctx.beginPath(); ctx.moveTo(len + 2, -2.5); ctx.lineTo(len + 6, 0); ctx.lineTo(len + 2, 2.5); ctx.fill();
    ctx.fillStyle = '#d6dce5'; ctx.fillRect(2, -1.5, len, 3);                        // blade
    ctx.beginPath(); ctx.moveTo(len + 2, -1.5); ctx.lineTo(len + 4.5, 0); ctx.lineTo(len + 2, 1.5); ctx.fill();
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(2, -1.5, len, 1);
    ctx.fillStyle = OUT; ctx.fillRect(0, -5, 3, 10);                                 // cross-guard
    ctx.fillStyle = '#ffd166'; ctx.fillRect(0.5, -4, 2, 8);
    ctx.fillStyle = '#8a5a2b'; ctx.fillRect(-3, -1, 3, 2);                           // grip
    ctx.restore();
  }
  // Fighter's small shield, centred at (x,y); flash 0..1 makes it light up (a blocked hit)
  function buckler(ctx, x, y, flash = 0) {
    ctx.save(); ctx.translate(Math.round(x), Math.round(y));
    const kite = (w, h) => { ctx.beginPath(); ctx.moveTo(-w, -h); ctx.lineTo(w, -h); ctx.lineTo(w, h * 0.25); ctx.lineTo(0, h); ctx.lineTo(-w, h * 0.25); ctx.closePath(); };
    ctx.fillStyle = OUT; kite(5.5, 7); ctx.fill();
    ctx.fillStyle = '#ffd166'; kite(4.5, 6); ctx.fill();
    ctx.fillStyle = flash > 0 ? `rgb(${120 + 135 * flash},${190 + 65 * flash},255)` : '#4f7fd6'; kite(3.2, 4.6); ctx.fill();
    ctx.fillStyle = '#ffd166'; ctx.fillRect(-0.5, -4, 1, 7);                         // a cross on the face
    ctx.fillRect(-2.5, -2, 5, 1);
    if (flash > 0) { ctx.strokeStyle = `rgba(255,255,255,${flash})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 8 + (1 - flash) * 6, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();
  }
  // Guard: the protected area on the ground (an ellipse r x r*0.6, the same shape the game checks)
  function guardArea(ctx, x, y, r, k, t) {          // k: time left 1..0
    ctx.save();
    ctx.fillStyle = `rgba(122, 211, 255, ${0.14 + 0.1 * k})`;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = `rgba(160, 225, 255, ${0.6 + 0.4 * k})`; ctx.stroke();
    ctx.setLineDash([4, 4]); ctx.lineDashOffset = -t * 24; ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,255,255,.8)';
    ctx.beginPath(); ctx.ellipse(x, y, r - 4, (r - 4) * 0.6, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  // Shooter's big shot: the aim line (dotted) from x,y along ang, len long; strong = while charging
  function aimLine(ctx, x, y, ang, len, t, strong) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.setLineDash([4, 4]); ctx.lineDashOffset = -t * 30;
    ctx.lineWidth = strong ? 2 : 1.5; ctx.strokeStyle = strong ? 'rgba(255, 209, 102, .95)' : 'rgba(255, 209, 102, .45)';
    ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(len, 0); ctx.stroke();
    ctx.setLineDash([]);
    if (strong) { ctx.beginPath(); ctx.ellipse(len, 0, 9, 9, 0, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = 'rgba(255,209,102,.95)'; ctx.fillRect(len - 1, -1, 2, 2); }
    ctx.restore();
  }
  // glow gathering around the Shooter while charging (k 0..1)
  function chargeGlow(ctx, x, y, k, t) {
    ctx.save();
    ctx.fillStyle = `rgba(255, 209, 102, ${0.15 + 0.25 * k})`;
    ctx.beginPath(); ctx.arc(x, y, 6 + 12 * k, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(16,19,27,.7)';
    ctx.beginPath(); ctx.arc(x, y, 18, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffd166';
    ctx.beginPath(); ctx.arc(x, y, 18, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); ctx.stroke();
    ctx.fillStyle = '#fff8d6';                                                          // sparks pulled inwards
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 3, d = 22 - ((t * 40 + i * 7) % 16); ctx.fillRect(x + Math.cos(a) * d - 1, y + Math.sin(a) * d - 1, 2, 2); }
    ctx.restore();
  }
  // the big shot in flight
  function bigShot(ctx, x, y, t, r = 9) {
    ctx.save();
    const p = 1 + Math.sin(t * 30) * 0.1;
    ctx.fillStyle = 'rgba(255, 140, 40, .35)'; ctx.beginPath(); ctx.arc(x, y, r * 1.7 * p, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(x, y, r + 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff8a2a'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(x - 1, y - 1, r * 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(x - r * 0.45, y - r * 0.5, 3, 3);
    ctx.restore();
  }
  // the big shot exploding (on the ground ellipse r x r*0.6); age 0..1
  function explosion(ctx, x, y, r, age) {
    ctx.save();
    const a = 1 - age, rr = r * (0.5 + 0.5 * Math.min(1, age * 3));
    ctx.fillStyle = `rgba(255, 140, 40, ${0.45 * a})`; ctx.beginPath(); ctx.ellipse(x, y, rr, rr * 0.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 4 * a + 1; ctx.strokeStyle = `rgba(255, 220, 120, ${a})`; ctx.stroke();
    ctx.fillStyle = `rgba(255, 245, 200, ${a})`; ctx.beginPath(); ctx.arc(x, y - 10 - age * 10, 14 * (1 - age) + 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(90, 80, 70, ${0.7 * a})`;                                    // smoke puffs
    for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4, d = rr * 0.8; ctx.beginPath(); ctx.arc(x + Math.cos(ang) * d, y + Math.sin(ang) * d * 0.6 - age * 12, 3 + age * 4, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  // big metal spikes on the Rider's bike (bike drawn at -24,-28 facing right; call inside the same transform)
  function bikeSpikes(ctx, frame) {
    const spike = (x, y, ang, len, w) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
      ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(-1, -w - 1); ctx.lineTo(len + 2, 0); ctx.lineTo(-1, w + 1); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#b9c0cc'; ctx.beginPath(); ctx.moveTo(0, -w); ctx.lineTo(len, 0); ctx.lineTo(0, w); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#eef2f8'; ctx.beginPath(); ctx.moveTo(0, -w); ctx.lineTo(len, 0); ctx.lineTo(0, -w * 0.2); ctx.closePath(); ctx.fill();
      ctx.restore();
    };
    // ram bar in front of the headlight with three big spikes
    ctx.fillStyle = OUT; ctx.fillRect(17, -21, 4, 16);
    ctx.fillStyle = '#7a808c'; ctx.fillRect(18, -20, 2, 14);
    spike(20, -19, -0.25, 11, 2.5); spike(20, -13, 0, 13, 3); spike(20, -7, 0.25, 11, 2.5);
    // scythe blades sticking out of both wheel hubs (the sides)
    const wob = frame ? 0.15 : 0;
    spike(-14, -7, Math.PI + 0.35 + wob, 13, 2.5); spike(-14, -7, Math.PI * 0.5 + 0.5 + wob, 8, 2);
    spike(14, -7, 0.55 - wob, 11, 2.5); spike(14, -7, Math.PI * 0.5 - 0.5 - wob, 8, 2);
    // a row of small spikes along the back fender
    spike(-21, -15, Math.PI + 0.5, 6, 1.8); spike(-17, -16, -Math.PI / 2 - 0.4, 5, 1.6);
  }

  // ---------- 2026-12-20 additions: lightning, the Tesla coil pad, dizzy stars, pickups ----------
  const ZAP = '#ffe14a', ZAP_L = '#fffbe0', ZAP_D = '#7a5cff';
  // a jagged lightning line from (x1,y1) to (x2,y2); seed keeps the zigzag still for one frame group
  function boltLine(ctx, x1, y1, x2, y2, seed, width = 3, alpha = 1) {
    let s = seed * 9301 + 49297;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280) - 0.5;
    const n = Math.max(3, Math.round(Math.hypot(x2 - x1, y2 - y1) / 12)), nx = -(y2 - y1), ny = x2 - x1, nl = Math.hypot(nx, ny) || 1;
    const pts = [[x1, y1]];
    for (let i = 1; i < n; i++) { const k = i / n, o = rnd() * 14; pts.push([x1 + (x2 - x1) * k + nx / nl * o, y1 + (y2 - y1) * k + ny / nl * o]); }
    pts.push([x2, y2]);
    ctx.save(); ctx.globalAlpha = alpha; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (const [w, c] of [[width + 4, 'rgba(122, 92, 255, .55)'], [width + 1.5, ZAP], [Math.max(1, width - 1.5), ZAP_L]]) {
      ctx.lineWidth = w; ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (const q of pts) ctx.lineTo(q[0], q[1]); ctx.stroke();
    }
    ctx.restore();
  }
  // a lightning strike mark on the ground (Frank's Zap); progress 0..1, it lands at 1
  function zapMark(ctx, x, y, r, progress, t) {
    ctx.save();
    ctx.fillStyle = `rgba(255, 225, 74, ${0.14 + 0.1 * Math.sin(t * 20)})`;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255, 225, 74, .45)';
    ctx.beginPath(); ctx.ellipse(x, y, r * progress, r * 0.6 * progress, 0, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = ZAP; ctx.setLineDash([3, 3]); ctx.lineDashOffset = -t * 30;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.6, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = OUT;                                // a small ⚡ sign in the middle
    ctx.beginPath(); ctx.moveTo(x + 1, y - 6); ctx.lineTo(x - 4, y + 1); ctx.lineTo(x, y + 1); ctx.lineTo(x - 2, y + 6); ctx.lineTo(x + 4, y - 1); ctx.lineTo(x, y - 1); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // the strike itself: a bolt from the sky; age 0..1
  function strike(ctx, x, y, age, seed) {
    const a = 1 - age;
    if (age < 0.5) boltLine(ctx, x + 6, y - 120, x, y, seed + Math.floor(age * 12), 3, a);
    ctx.save(); ctx.fillStyle = `rgba(255, 251, 224, ${a * 0.8})`;
    ctx.beginPath(); ctx.ellipse(x, y, 10 + age * 14, (10 + age * 14) * 0.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  // little sparks around Frank's neck bolts while he charges the Zap
  function neckSparks(ctx, x, y, t) {
    for (const sx of [-17, 17]) {
      const s = Math.floor(t * 18) + (sx > 0 ? 7 : 0);
      boltLine(ctx, x + sx, y, x + sx * 1.9, y - 10 + ((s * 37) % 20), s, 1.5, 0.9);
    }
  }
  // the Tesla coil pad: stand on it to charge a lightning strike on Frank. charge 0..1, on = people standing on it
  function coil(ctx, x, y, r, charge, t, on, blink) {
    ctx.save();
    if (blink && Math.floor(t * 6) % 2) ctx.globalAlpha = 0.45;
    // metal floor plate
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(x, y, r + 2, (r + 2) * 0.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4b5263'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5d6577'; ctx.beginPath(); ctx.ellipse(x, y - 1, r * 0.8, r * 0.45, 0, 0, Math.PI * 2); ctx.fill();
    // charge ring
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(16,19,27,.8)'; ctx.beginPath(); ctx.ellipse(x, y, r - 3, (r - 3) * 0.6, 0, 0, Math.PI * 2); ctx.stroke();
    if (charge > 0) { ctx.strokeStyle = on ? ZAP : '#c9a93a'; ctx.beginPath(); ctx.ellipse(x, y, r - 3, (r - 3) * 0.6, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * charge); ctx.stroke(); }
    // ⚡ painted on the plate
    ctx.fillStyle = on ? ZAP : '#c9a93a';
    ctx.beginPath(); ctx.moveTo(x + 2, y - 7); ctx.lineTo(x - 6, y + 1); ctx.lineTo(x - 1, y + 1); ctx.lineTo(x - 3, y + 7); ctx.lineTo(x + 6, y - 1); ctx.lineTo(x + 1, y - 1); ctx.closePath(); ctx.fill();
    // the coil tower at the back edge of the plate
    const bx = x - r + 3, by = y - 2;                                         // on the left edge, so a player in the middle is not hidden
    ctx.fillStyle = OUT; ctx.fillRect(bx - 5, by - 30, 10, 30);
    ctx.fillStyle = '#8a8f9c'; ctx.fillRect(bx - 4, by - 29, 8, 28);
    ctx.fillStyle = '#c87533'; for (let i = 0; i < 5; i++) ctx.fillRect(bx - 5, by - 26 + i * 5, 10, 2);     // copper rings
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(bx, by - 33, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = on ? ZAP_L : '#b7bfd0'; ctx.beginPath(); ctx.arc(bx, by - 33, 4.5, 0, Math.PI * 2); ctx.fill();
    if (on || charge > 0.6) { const s = Math.floor(t * 16); boltLine(ctx, bx, by - 33, bx + ((s * 13) % 24) - 12, by - 48 + ((s * 7) % 8), s, 1.2, 0.85); }
    ctx.restore();
  }
  // dizzy stars over Frank's head
  function dizzy(ctx, x, y, t) {
    ctx.save();
    for (let i = 0; i < 4; i++) {
      const a = t * 4 + i * Math.PI / 2, sx = x + Math.cos(a) * 20, sy = y + Math.sin(a) * 6;
      ctx.fillStyle = OUT; star(ctx, sx, sy, 5); ctx.fillStyle = i % 2 ? '#ffd166' : '#ffffff'; star(ctx, sx, sy, 3.6);
    }
    ctx.restore();
  }
  function star(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    ctx.closePath(); ctx.fill();
  }
  // a pickup on the floor: kind 'heal' (green cross) or 'power' (yellow bolt); blink near the end
  function pickup(ctx, x, y, kind, t, blink) {
    if (blink && Math.floor(t * 8) % 2) return;
    const bob = Math.sin(t * 5) * 2;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, y, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    const cy = y - 10 + bob, glow = kind === 'heal' ? 'rgba(111,227,106,.35)' : 'rgba(255,225,74,.4)';
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, cy, 10 + Math.sin(t * 8), 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(x, cy, 7, 0, Math.PI * 2); ctx.fill();
    if (kind === 'heal') {
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, cy, 5.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3fbf4a'; ctx.fillRect(x - 1.5, cy - 4.5, 3, 9); ctx.fillRect(x - 4.5, cy - 1.5, 9, 3);
    } else {
      ctx.fillStyle = '#3a2f7a'; ctx.beginPath(); ctx.arc(x, cy, 5.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = ZAP; ctx.beginPath(); ctx.moveTo(x + 1.5, cy - 5); ctx.lineTo(x - 3.5, cy + 0.5); ctx.lineTo(x - 0.5, cy + 0.5); ctx.lineTo(x - 1.5, cy + 5); ctx.lineTo(x + 3.5, cy - 0.5); ctx.lineTo(x + 0.5, cy - 0.5); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  // a powered-up player: a flickering yellow outline ring
  function powerAura(ctx, x, y, t) {
    ctx.save(); ctx.strokeStyle = `rgba(255, 225, 74, ${0.5 + 0.3 * Math.sin(t * 18)})`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y, 13, 5, 0, 0, Math.PI * 2); ctx.stroke();
    const s = Math.floor(t * 14); boltLine(ctx, x - 9 + (s % 3) * 9, y - 30, x - 6 + (s % 4) * 4, y - 22, s, 1, 0.8);
    ctx.restore();
  }

  // ---------- 2026-12-21 raid v3: pillars, barrels, goo bubbles, new pickups ----------
  // a concrete pillar standing on the ground at x,y (its foot); hp 0..max shows cracks
  function pillar(ctx, x, y, hp, max, t, hitFx = 0) {
    ctx.save();
    if (hitFx > 0) ctx.translate(Math.sin(t * 70) * 1.5, 0);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y, 16, 6, 0, 0, Math.PI * 2); ctx.fill();
    const w = 22, h = 40, l = x - w / 2, top = y - h;
    ctx.fillStyle = OUT; ctx.fillRect(l - 1, top - 1, w + 2, h + 2);
    ctx.fillStyle = '#8d8a7c'; ctx.fillRect(l, top, w, h);
    ctx.fillStyle = '#a7a493'; ctx.fillRect(l, top, 6, h);                     // lit side
    ctx.fillStyle = '#6e6b5f'; ctx.fillRect(l + w - 5, top, 5, h);             // shade side
    ctx.fillStyle = '#b9b6a4'; ctx.fillRect(l - 2, top - 4, w + 4, 5);         // cap
    ctx.fillStyle = OUT; ctx.fillRect(l - 2, top + 1, w + 4, 1);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#ffd166' : '#10131b'; ctx.fillRect(l + i * 5.5, y - 9, 5.5, 5); }   // hazard band
    ctx.strokeStyle = OUT; ctx.lineWidth = 1.2;                                 // cracks get worse as it is hit
    const dmg = max - hp;
    if (dmg >= 1) { ctx.beginPath(); ctx.moveTo(l + 5, top + 6); ctx.lineTo(l + 10, top + 14); ctx.lineTo(l + 7, top + 22); ctx.stroke(); }
    if (dmg >= 2) { ctx.beginPath(); ctx.moveTo(l + w - 4, top + 10); ctx.lineTo(l + 13, top + 20); ctx.lineTo(l + 16, top + 30); ctx.lineTo(l + 11, top + 34); ctx.stroke(); }
    ctx.restore();
  }
  // an explosive barrel: red drum with a yellow band; moving = it was kicked (rolls)
  function barrel(ctx, x, y, t, moving, blink) {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y, 9, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(Math.round(x), Math.round(y));
    if (moving) ctx.rotate(Math.sin(t * 30) * 0.12);
    ctx.fillStyle = OUT; ctx.fillRect(-8, -21, 16, 21);
    ctx.fillStyle = blink && Math.floor(t * 10) % 2 ? '#ff8c7a' : '#d6402f'; ctx.fillRect(-7, -20, 14, 19);
    ctx.fillStyle = '#f06a52'; ctx.fillRect(-7, -20, 4, 19);
    ctx.fillStyle = '#a32a20'; ctx.fillRect(4, -20, 3, 19);
    ctx.fillStyle = '#ffd166'; ctx.fillRect(-7, -13, 14, 5);
    ctx.fillStyle = OUT; ctx.fillRect(-2, -12, 4, 3);                           // the danger mark
    ctx.fillStyle = OUT; ctx.fillRect(-8, -16, 16, 1); ctx.fillRect(-8, -6, 16, 1);
    ctx.fillStyle = '#e8e0d0'; ctx.fillRect(-4, -22, 8, 2);                     // lid
    ctx.restore();
  }
  // Frank's goo bubble flying at someone (x,y on the ground, drawn floating)
  function gooBubble(ctx, x, y, t) {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x, y, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    const by = y - 14 + Math.sin(t * 9) * 2, r = 8 + Math.sin(t * 13) * 0.8;
    ctx.fillStyle = 'rgba(125, 255, 74, .35)'; ctx.beginPath(); ctx.arc(x, by, r + 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(x, by, r + 1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = GOO; ctx.beginPath(); ctx.arc(x, by, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = GOO_L; ctx.beginPath(); ctx.arc(x - 3, by - 3, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // a player stuck inside a goo bubble; k = time left 1..0 (the ring empties); wig = shaking from wiggling
  function trapBubble(ctx, x, y, t, k, wig) {
    ctx.save();
    const sx = wig > 0 ? Math.sin(t * 60) * 2 : 0, cy = y - 15, r = 17 + Math.sin(t * 6) * 0.8;
    ctx.fillStyle = 'rgba(125, 255, 74, .28)'; ctx.beginPath(); ctx.ellipse(x + sx, cy, r, r + 1, 0, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(180, 255, 140, .9)'; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(x + sx - 9, cy - 11, 4, 3); ctx.fillRect(x + sx - 11, cy - 7, 2, 3);
    ctx.lineWidth = 3; ctx.strokeStyle = k < 0.3 && Math.floor(t * 10) % 2 ? '#ff6b5e' : '#ffd166';   // time left
    ctx.beginPath(); ctx.arc(x, cy - r - 6, 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0, k)); ctx.stroke();
    ctx.restore();
  }
  // new pickups: 'speed' (blue shoe) and 'shield' (bubble shield)
  function pickup2(ctx, x, y, kind, t, blink) {
    if (blink && Math.floor(t * 8) % 2) return;
    const bob = Math.sin(t * 5) * 2, cy = y - 10 + bob;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, y, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = kind === 'speed' ? 'rgba(90,180,255,.4)' : 'rgba(170,230,255,.4)'; ctx.beginPath(); ctx.arc(x, cy, 10 + Math.sin(t * 8), 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(x, cy, 7, 0, Math.PI * 2); ctx.fill();
    if (kind === 'speed') {
      ctx.fillStyle = '#1e3a6e'; ctx.beginPath(); ctx.arc(x, cy, 5.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5ab4ff'; ctx.fillRect(x - 3, cy - 3, 3, 4); ctx.fillRect(x - 3, cy + 1, 7, 2);   // a little boot
      ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 3, cy + 3, 7, 1);
    } else {
      ctx.fillStyle = '#dff6ff'; ctx.beginPath(); ctx.arc(x, cy, 5.8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#3aa0d8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, cy, 3.6, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 3, cy - 3, 2, 2);
    }
    ctx.restore();
  }
  // a blue bubble around a player who holds the bubble shield
  function shieldBubble(ctx, x, y, t) {
    ctx.save(); ctx.strokeStyle = `rgba(150, 220, 255, ${0.55 + 0.25 * Math.sin(t * 8)})`; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(x, y - 14, 14, 17, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }

  return { pillar, barrel, gooBubble, trapBubble, pickup2, shieldBubble, EYES, DEFAULT_EYES, downed, drawRevive, warnCircle, warnLine, shockwave, gooBlob, puddle, spit, swing, shield, chargeTrail, hit,
    sword, buckler, guardArea, aimLine, chargeGlow, bigShot, explosion, bikeSpikes,
    boltLine, zapMark, strike, neckSparks, coil, dizzy, pickup, powerAura };
})();
