// VALP Town - speed for slow phones (가벼운 모드).
//
//   Two looks: "high" (sharp 2x screen, night lights, snow, shadows, 60 fps) and "low" (1x screen, simple night tint,
//   a little snow, no shadows, 30 fps). The ⚡ button in the menu picks Auto / Light / Sharp (localStorage 'valp_perf').
//   Auto starts sharp; if the town runs under ~40 fps for 6 s in a row it switches to light by itself, says so once,
//   and remembers that phone for 7 days ('valp_perf_auto' = time it was decided). Phones that report <= 2 GB memory
//   (navigator.deviceMemory) start light.
//   FPS meter (bottom left): open town.html?fps=1 once; the ☰ menu then keeps a 📊 button to turn it on/off ('valp_fps').
//
//   town.js uses: VALPPerf.skip(now) at the top of the frame loop (also measures), VALPPerf.dpr(), VALPPerf.low.
//   town_sky.js reads VALPPerf.low. Changing the mode fires a window 'resize' so the canvas is rebuilt.
//   Test: town.html?perf=low / ?perf=high (forces the mode for this visit), ?fps=1 shows the meter.
window.VALPPerf = (() => {
  const L = v => VALPLang.pick(v);
  const TX = {
    auto:  { en: '⚡ Graphics: Auto', ko: '⚡ 화질: 자동', vi: '⚡ Đồ họa: Tự động' },
    autoL: { en: '⚡ Graphics: Auto (light)', ko: '⚡ 화질: 자동 (가벼움)', vi: '⚡ Đồ họa: Tự động (nhẹ)' },
    low:   { en: '⚡ Graphics: Light', ko: '⚡ 화질: 가벼움', vi: '⚡ Đồ họa: Nhẹ' },
    high:  { en: '⚡ Graphics: Sharp', ko: '⚡ 화질: 선명', vi: '⚡ Đồ họa: Sắc nét' },
    went:  { en: '⚡ This phone was running slowly, so the town switched to Light graphics. Change it in ☰ menu → ⚡ Graphics.',
             ko: '⚡ 폰이 조금 느려서 마을을 가벼운 화질로 바꿨어요. ☰ 메뉴 → ⚡ 화질에서 바꿀 수 있어요.',
             vi: '⚡ Máy hơi chậm nên thị trấn đã chuyển sang đồ họa Nhẹ. Đổi lại trong ☰ menu → ⚡ Đồ họa.' },
    fps:   { en: '📊 FPS meter', ko: '📊 FPS 보기', vi: '📊 Đo FPS' }
  };
  const q = new URLSearchParams(location.search);
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* ignore */ } };
  const WEEK = 7 * 864e5;

  let mode = ['auto', 'low', 'high'].includes(get('valp_perf')) ? get('valp_perf') : 'auto';
  const forced = ['low', 'high'].includes(q.get('perf')) ? q.get('perf') : null;   // test only, not saved
  let autoLow = false;
  { const at = +get('valp_perf_auto') || 0;
    if (at && Date.now() - at < WEEK) autoLow = true;
    else if (at) set('valp_perf_auto', null);                // a week later: try sharp again
    if (navigator.deviceMemory && navigator.deviceMemory <= 2) autoLow = true; }

  const api = { low: false };
  const recompute = () => { api.low = forced ? forced === 'low' : mode === 'low' || (mode === 'auto' && autoLow); };
  recompute();

  // ---------- measuring ----------
  let lastTs = 0, lastDrawn = 0, winStart = 0, winFrames = 0, slowWins = 0, started = 0;
  let fps = 0, meterFrames = 0, meterStart = 0, meterWork = 0;
  function measure(now) {
    if (!started) started = now;
    const gap = lastTs ? now - lastTs : 0; lastTs = now;
    if (gap > 250) { winStart = now; winFrames = 0; return; }        // tab was hidden or a long load: don't count it
    if (now - meterStart >= 500) { fps = meterFrames * 1000 / (now - meterStart); meterFrames = 0; meterStart = now; showMeter(); }
    if (forced || mode !== 'auto' || autoLow || now - started < 4000) return;   // the first seconds load pictures
    if (!winStart) winStart = now;
    winFrames++;
    if (now - winStart >= 2000) {
      const f = winFrames * 1000 / (now - winStart);
      slowWins = f < 40 ? slowWins + 1 : 0;
      winStart = now; winFrames = 0;
      if (slowWins >= 3) goLight();
    }
  }
  function goLight() {
    autoLow = true; set('valp_perf_auto', String(Date.now()));
    apply(); say(L(TX.went));
  }

  // town.js: if (VALPPerf.skip(now)) { requestAnimationFrame(loop); return; }   -> light mode draws 30 frames a second
  function skip(now) {
    measure(now);
    if (api.low && now - lastDrawn < 30) return true;     // 33 ms frames with a little slack for 60 Hz jitter
    lastDrawn = now; meterFrames++; return false;
  }
  const dpr = () => api.low ? 1 : Math.min(window.devicePixelRatio || 1, 2);

  // ---------- menu ----------
  let btn = null, meter = null, fpsBtn = null;
  const label = () => { if (btn) btn.textContent = L(mode === 'auto' ? (autoLow ? TX.autoL : TX.auto) : TX[mode]); if (fpsBtn) fpsBtn.textContent = L(TX.fps); };
  function apply() { recompute(); label(); window.dispatchEvent(new Event('resize')); }
  function addButtons() {
    const hud = document.getElementById('hud'); if (!hud) return;
    const lang = hud.querySelector('[data-lang-btn]');
    btn = document.createElement('button'); btn.className = 'btn ghost more'; btn.type = 'button'; btn.id = 'perfBtn';
    btn.onclick = () => {
      mode = mode === 'auto' ? 'low' : mode === 'low' ? 'high' : 'auto';
      set('valp_perf', mode === 'auto' ? null : mode);
      if (mode === 'auto') { autoLow = false; set('valp_perf_auto', null); slowWins = 0; started = 0; }   // measure again from now
      apply();
    };
    hud.insertBefore(btn, lang || null);
    if (q.get('fps') === '1' || get('valp_fps') === '1') {
      fpsBtn = document.createElement('button'); fpsBtn.className = 'btn ghost more'; fpsBtn.type = 'button'; fpsBtn.id = 'fpsBtn';
      fpsBtn.onclick = () => { const on = !meter; set('valp_fps', on ? '1' : null); on ? makeMeter() : (meter.remove(), meter = null); };
      hud.insertBefore(fpsBtn, lang || null);
      makeMeter();
    }
    label(); VALPLang.onChange(label);
  }
  function makeMeter() {
    meter = document.createElement('div'); meter.id = 'fpsMeter';
    meter.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:40;pointer-events:none;background:rgba(10,12,20,.8);color:#9ef0a0;'
      + 'font:11px/1.3 monospace;padding:3px 6px;border-radius:4px;white-space:pre';
    document.body.appendChild(meter);
  }
  function showMeter() {
    if (!meter) return;
    const c = document.querySelector('canvas');
    meter.textContent = `${fps.toFixed(0)} fps · ${api.low ? 'light' : 'sharp'}${forced ? '*' : ''} · ${c ? c.width + 'x' + c.height : ''}`
      + (performance.memory ? ` · JS ${(performance.memory.usedJSHeapSize / 1048576).toFixed(0)}MB` : '');
    meter.style.color = fps >= 50 ? '#9ef0a0' : fps >= 28 ? '#ffd166' : '#ff8f8f';
  }
  function say(text) {
    const d = document.createElement('div');
    d.textContent = text;
    d.style.cssText = 'position:fixed;left:50%;top:42%;transform:translateX(-50%);max-width:min(92vw,480px);z-index:30;'
      + 'background:rgba(20,24,40,.95);color:#fff;border:2px solid #7ad3ff;border-radius:10px;padding:9px 13px;'
      + 'font:13px/1.45 Galmuri11,Trebuchet MS,sans-serif;text-align:center;cursor:pointer;transition:opacity .6s';
    d.onclick = () => d.remove();
    document.body.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; }, 7000);
    setTimeout(() => d.remove(), 7700);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButtons); else addButtons();

  api.skip = skip; api.dpr = dpr;
  api.state = () => ({ mode, forced, autoLow, low: api.low, fps: +fps.toFixed(1) });
  return api;
})();
