// VALP Town - bigger game field on an upright phone (2026-12-20).
//   Wide games (snowball, cook: a 640x360 field) used to be a thin strip at the top of an upright phone,
//   with tiny characters. Now the field is shown bigger than the screen width and slides left/right to
//   keep my character in view (like a camera). Sideways phones and computers are not changed.
//
//   In the game's resize(), after VALPTouch.place():
//       fit = VALPZoom.fit(cv, W, H, fit, { top: 52, bottom: 150 })   -> the new scale (use it for the pixel ratio)
//   Every frame:
//       VALPZoom.follow(cv, myX)          myX in field units (0..W); null = keep the middle
//   HUD drawn on the field can stay on screen with VALPZoom.view(W) -> { x0, x1, w }.
//   Taps keep working: the games read the canvas position with getBoundingClientRect.
window.VALPZoom = (() => {
  const MAX_ZOOM = 1.6;      // at most 1.6x bigger than "whole field fits the width" (about 60% of the field shows)
  let st = null;             // { cv, W, f, x }
  const upright = () => window.VALPTouch && VALPTouch.isTouch && VALPTouch.portrait();

  function fit(cv, W, H, fit0, opt = {}) {
    if (!upright()) { st = null; cv.style.left = ''; return fit0; }
    const sc = (VALPTouch.settings().size || 1), top = opt.top != null ? opt.top : 52;
    const room = innerHeight - top - (opt.bottom || 0) * sc;
    const f = Math.max(fit0, Math.min(fit0 * MAX_ZOOM, room / H));
    cv.style.width = Math.floor(W * f) + 'px'; cv.style.height = Math.floor(H * f) + 'px';
    cv.style.top = top + 'px';
    const keep = st && st.cv === cv ? st.at : null;
    st = { cv, W, f, x: null, at: keep };
    follow(cv, keep, true);
    return f;
  }

  function follow(cv, x, now) {
    if (!st || st.cv !== cv) return;
    if (x == null) x = st.at != null ? st.at : st.W / 2;
    st.at = x;
    const full = st.W * st.f, vw = innerWidth;
    let want = full <= vw ? (vw - full) / 2 : Math.min(0, Math.max(vw - full, vw / 2 - x * st.f));
    st.x = st.x == null || now ? want : st.x + (want - st.x) * 0.12;   // glide
    if (Math.abs(st.x - want) < 0.5) st.x = want;
    const px = Math.round(st.x) + 'px';
    if (cv.style.left !== px) { cv.style.left = px; cv.style.transform = 'none'; }
  }

  // the part of the field on screen now, in field units: { x0, x1, w } (the whole field when not zoomed)
  function view(W) {
    if (!st || st.x == null) return { x0: 0, x1: W, w: W };
    const x0 = Math.max(0, -st.x / st.f), x1 = Math.min(W, x0 + innerWidth / st.f);
    return { x0, x1, w: x1 - x0 };
  }

  return { fit, follow, view, active: () => !!st };
})();
