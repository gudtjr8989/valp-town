// VALP Town - 📅 event banner in town (2026-12-20)
//   Reads window.VALP_EVENTS (js/events_list.js, the same list as calendar.html).
//   - An event that starts within 3 hours (or the event's own `soonHours`): a small banner under the top
//     buttons with a live countdown ("🎯 퀴즈의 밤 · 1시간 12분 후").
//   - When it starts: "🟢 진행 중" + a [참가 ▶] button. It opens `room` (the host's room link, e.g.
//     'quiz.html?room=ABCD' made in host.html), else `link`, else calendar.html.
//   - Tap the banner for details (local time + KST, where, note). ✕ hides that one event on this device.
//   Stays out of the way of other town modules:
//   - events marked `banner: false` are skipped (the New Year one: js/town_newyear.js has its own countdown)
//   - long events (6 h or more, e.g. the 6-day Christmas tree) only show the "starts soon" banner, not while live
//   - steps aside while a town toast (Christmas / New Year / treasure hunt: fixed, top 64px, z-index 30) is showing
//   - on Dec 31 / Jan 1 (local) it sits one row lower, under the New Year countdown pill
//   No network, no town.js hooks: one <script> tag in town.html (after js/events_list.js).
//   Test: town.html?evclock=2026-12-24T22:30:00  (pretend local time; the clock keeps running from there)
//   2026-12-21: 🏆 game of the week (js/gotw.js). When no event is close, the banner shows this week's arcade game
//   with time left and a [도전 ▶] button; tap = card with the top 3 and the medal rewards; ✕ hides it until next Monday.
//   Last week's top 3 get a one-time pop-up note (.townToast) about their wardrobe medal.
(() => {
  if (!window.VALPLang) return;
  const T = (k, v) => VALPLang.t(k, v);
  const P = v => VALPLang.pick(v);
  VALPLang.add({
    en: {
      'tev.soon': '{e} {t} · in {d}', 'tev.live': '🟢 LIVE · {e} {t}', 'tev.join': 'Join ▶', 'tev.go': 'Go ▶', 'tev.cal': '📅 Calendar',
      'tev.hide': 'Hide', 'tev.close': 'Close', 'tev.d': '{n}d', 'tev.h': '{n}h', 'tev.m': '{n}m', 'tev.s': '{n}s',
      'tev.when': '🕒 Your time: {t}', 'tev.kst': '🇰🇷 KST: {t}', 'tev.where': '📍 {w}', 'tev.ends': 'ends in {d}', 'tev.in': 'starts in {d}'
    },
    ko: {
      'tev.soon': '{e} {t} · {d} 후', 'tev.live': '🟢 진행 중 · {e} {t}', 'tev.join': '참가 ▶', 'tev.go': '가기 ▶', 'tev.cal': '📅 행사 달력',
      'tev.hide': '숨기기', 'tev.close': '닫기', 'tev.d': '{n}일', 'tev.h': '{n}시간', 'tev.m': '{n}분', 'tev.s': '{n}초',
      'tev.when': '🕒 내 시간: {t}', 'tev.kst': '🇰🇷 한국: {t}', 'tev.where': '📍 {w}', 'tev.ends': '{d} 후 끝나요', 'tev.in': '{d} 후 시작'
    },
    vi: {
      'tev.soon': '{e} {t} · còn {d}', 'tev.live': '🟢 ĐANG DIỄN RA · {e} {t}', 'tev.join': 'Tham gia ▶', 'tev.go': 'Đi ▶', 'tev.cal': '📅 Lịch',
      'tev.hide': 'Ẩn', 'tev.close': 'Đóng', 'tev.d': '{n} ngày', 'tev.h': '{n} giờ', 'tev.m': '{n} phút', 'tev.s': '{n} giây',
      'tev.when': '🕒 Giờ của bạn: {t}', 'tev.kst': '🇰🇷 KST: {t}', 'tev.where': '📍 {w}', 'tev.ends': 'kết thúc sau {d}', 'tev.in': 'bắt đầu sau {d}'
    }
  });

  const DAY = 864e5, SOON_H = 3, LONG_MIN = 6 * 60, FIRST_DELAY = 2500;
  // pretend clock for testing: ?evclock=2026-12-24T22:30:00 (local time)
  const offset = (() => {
    try {
      const q = new URLSearchParams(location.search).get('evclock');
      const t = q ? new Date(q).getTime() : NaN;
      return isFinite(t) ? t - Date.now() : 0;
    } catch (e) { return 0; }
  })();
  const now = () => Date.now() + offset;

  // 'YYYY-MM-DD HH:MM' in KST (UTC+9, no summer time) -> ms
  function kstToMs(s) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?$/.exec(String(s || '').trim());
    if (!m) return NaN;
    return Date.UTC(+m[1], +m[2] - 1, +m[3], (+m[4] || 0) - 9, +m[5] || 0);
  }
  // the occurrence of each event that is live now or comes next (weekly repeats included)
  function candidates(t) {
    const list = Array.isArray(window.VALP_EVENTS) ? window.VALP_EVENTS : [];
    const out = [];
    list.forEach((ev, idx) => {
      if (!ev || ev.banner === false) return;
      let start = kstToMs(ev.when);
      if (!isFinite(start)) return;
      const mins = Math.max(1, +ev.minutes || 60), len = mins * 6e4;
      if (ev.repeat === 'weekly') {
        const until = isFinite(kstToMs(ev.until)) ? kstToMs(ev.until) + DAY : Infinity;
        if (t > start + len) start += Math.ceil((t - start - len) / (7 * DAY)) * 7 * DAY;
        if (start >= until) return;
      }
      const end = start + len, soonMs = (+ev.soonHours > 0 ? +ev.soonHours : SOON_H) * 36e5;
      const live = t >= start && t < end;
      if (live && mins >= LONG_MIN) return;            // long seasons (tree, Christmas Day) only get the "soon" banner
      if (!live && (t >= end || start - t > soonMs)) return;
      out.push({ ev, idx, start, end, live });
    });
    // live first, then the soonest
    out.sort((a, b) => (b.live - a.live) || (a.start - b.start));
    return out;
  }

  const hideKey = o => o.gotw ? 'valp_evb_hide_gotw_' + o.g.week : 'valp_evb_hide_' + o.idx + '_' + o.start;
  // 🏆 game of the week: the quiet default when no event is near (js/gotw.js)
  function gotwItem() {
    if (!window.VALPGotw) return null;
    const o = { gotw: true, g: VALPGotw.current() };
    return hidden(o) ? null : o;
  }
  const hidden = o => { try { return localStorage.getItem(hideKey(o)) === '1'; } catch (e) { return false; } };
  function dur(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    if (d) return T('tev.d', { n: d }) + ' ' + T('tev.h', { n: h });
    if (h) return T('tev.h', { n: h }) + ' ' + T('tev.m', { n: m });
    if (m >= 10) return T('tev.m', { n: m });
    return (m ? T('tev.m', { n: m }) + ' ' : '') + T('tev.s', { n: s % 60 });
  }
  const loc = () => ({ ko: 'ko-KR', vi: 'vi-VN' })[VALPLang.get()] || 'en-US';
  const fmt = (ms, tz) => {
    try {
      return new Date(ms).toLocaleString(loc(), { month: 'short', day: 'numeric', weekday: 'short', hour: 'numeric', minute: '2-digit', ...(tz ? { timeZone: tz } : {}) });
    } catch (e) { return new Date(ms).toString().slice(0, 21); }
  };
  // only same-site pages (no javascript:, no other sites)
  const safeLink = s => (typeof s === 'string' && /^[a-z0-9_\-]+\.html([?#][\w\-=&%.#]*)?$/i.test(s.trim())) ? s.trim() : '';
  const target = ev => safeLink(ev.room) || safeLink(ev.link) || 'calendar.html';
  const isTown = ev => /^town\.html$/i.test(target(ev));

  // ---------- DOM ----------
  const css = document.createElement('style');
  css.textContent = `
  #evBanner { position: fixed; left: 50%; transform: translateX(-50%); z-index: 6; display: flex; align-items: center; gap: 8px;
    max-width: min(92vw, 520px); background: rgba(22, 30, 52, .92); border: 2px solid #7fc8ff; border-radius: 12px; padding: 5px 6px 5px 12px;
    color: #fff; font: bold 13px/1.3 Galmuri11, Trebuchet MS, sans-serif; box-shadow: 0 3px 12px rgba(0,0,0,.35); cursor: pointer; }
  #evBanner[hidden] { display: none; }
  #evBanner.live { border-color: #7ee08a; background: rgba(18, 44, 30, .93); animation: evGlow 1.6s ease-in-out infinite; }
  #evBanner.pop { animation: evPop .5s ease-out, evGlow 1.6s ease-in-out .5s infinite; }
  #evBanner .tx { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
  #evBanner .bt { flex: none; background: #ffd166; color: #222; border: 0; border-radius: 8px; padding: 5px 10px; font: inherit; cursor: pointer; text-decoration: none; }
  #evBanner .x { flex: none; background: none; border: 0; color: #9fb0c8; font: inherit; padding: 2px 4px; cursor: pointer; }
  body.compact #evBanner, #evBanner.left { left: 10px; transform: none; max-width: calc(100vw - 150px); }
  body.compact #evBanner .tx, #evBanner.left .tx { white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow-wrap: anywhere; }
  @keyframes evGlow { 50% { box-shadow: 0 0 14px rgba(126, 224, 138, .75); } }
  @keyframes evPop { 0% { transform: translateX(-50%) scale(.7); } 60% { transform: translateX(-50%) scale(1.08); } }
  body.compact #evBanner.pop, #evBanner.left.pop { animation: evGlow 1.6s ease-in-out infinite; }
  #evCard { position: fixed; inset: 0; z-index: 40; display: flex; align-items: center; justify-content: center; background: rgba(10, 12, 18, .6); }
  #evCard .box { background: #1b2233; border: 3px solid #7fc8ff; border-radius: 12px; padding: 16px 18px; width: min(380px, 90vw); color: #fff;
    font: 14px/1.5 Galmuri11, Trebuchet MS, sans-serif; }
  #evCard h3 { margin: 0 0 8px; font-size: 17px; color: #ffd166; }
  #evCard .ln { margin: 2px 0; color: #dfe7f5; }
  #evCard .nt { margin: 8px 0; color: #c9d4e6; font-size: 13px; }
  #evCard .row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
  #evCard .row > * { flex: 1; text-align: center; padding: 8px; border-radius: 8px; border: 2px solid #3a4866; background: #26304a; color: #fff;
    font: bold 13px Galmuri11, Trebuchet MS, sans-serif; cursor: pointer; text-decoration: none; }
  #evCard .row .go { background: #ffd166; color: #222; border-color: #ffd166; }
  #evBanner.gw { border-color: #ffb347; background: rgba(52, 38, 14, .92); }
  #evBanner.gw .bt { background: #ffb347; }
  #evCard .gwl { margin: 4px 0 6px; padding: 0; list-style: none; }
  #evCard .gwl li { display: flex; gap: 8px; padding: 2px 4px; }
  #evCard .gwl li.me { background: rgba(255,209,102,.2); }
  #evCard .gwl .n { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  #evCard .gwl .s { color: #ffd166; }
  #evCard .gwl .gw-msg { color: #9fb0c8; font-size: 12px; }`;
  document.head.appendChild(css);

  let el = null, shown = null, lastLive = {}, started = false, belowY = 0;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function make() {
    el = document.createElement('div');
    el.id = 'evBanner';
    el.hidden = true;
    el.innerHTML = '<span class="tx"></span><a class="bt" hidden></a><button class="x" type="button" aria-label="x">✕</button>';
    el.addEventListener('click', e => {
      if (!shown) return;
      if (e.target.closest('.x')) { e.stopPropagation(); hide(shown); return; }
      if (e.target.closest('.bt')) return;                // the link itself
      card(shown);
    });
    // keep taps on the banner from moving the player (town listens on the canvas/window)
    ['pointerdown', 'touchstart', 'mousedown'].forEach(n => el.addEventListener(n, e => e.stopPropagation(), { passive: true }));
    document.body.appendChild(el);
  }
  function hide(o) {
    try { localStorage.setItem(hideKey(o), '1'); } catch (e) { /* ignore */ }
    shown = null; el.hidden = true;
    tick();
  }
  function gotwCard(o) {
    const W = VALPGotw, g = o.g, d = document.createElement('div');
    d.id = 'evCard';
    d.innerHTML = `<div class="box"><h3>${esc(W.L('title'))}</h3>`
      + `<div class="ln" style="font-size:16px"><b>${esc(g.emoji + ' ' + W.nameOf(g))}</b> · ${esc(W.L('left', { d: W.left() }))}</div>`
      + `<div class="ln" style="margin-top:8px;color:#ffd166">${esc(W.L('top'))}</div><ol class="gwl"><li>…</li></ol>`
      + `<div class="nt">${esc(W.L('reward'))}</div>`
      + `<div class="row"><a class="go" href="${esc(g.page)}">${esc(W.L('play'))}</a><a href="arcade.html">🕹️</a>`
      + `<button type="button" class="hd">${esc(T('tev.hide'))}</button><button type="button" class="cl">${esc(T('tev.close'))}</button></div></div>`;
    d.addEventListener('click', e => {
      if (e.target === d || e.target.closest('.cl')) d.remove();
      else if (e.target.closest('.hd')) { d.remove(); hide(o); }
    });
    ['pointerdown', 'touchstart', 'mousedown', 'keydown'].forEach(n => d.addEventListener(n, e => e.stopPropagation(), { passive: true }));
    document.body.appendChild(d);
    W.thisWeekTop().then(rows => { const ol = d.querySelector('.gwl'); if (ol) ol.innerHTML = W.rowsHtml(rows, g.board); });
  }
  // last week's top 3: one pop-up note, then the medal waits in the wardrobe
  function gotwReward() {
    if (!window.VALPGotw) return;
    VALPGotw.checkReward().then(r => {
      if (!r || !r.fresh) return;
      VALPGotw.toastShown(r);
      const d = document.createElement('div');
      d.textContent = VALPGotw.wonText(r);
      d.className = 'townToast'; d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);max-width:min(92vw,520px);z-index:30;'
        + 'background:rgba(60,42,10,.95);color:#fff;border:2px solid #ffb347;border-radius:10px;padding:10px 14px;'
        + 'font:13px/1.45 Galmuri11,Trebuchet MS,sans-serif;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.4);cursor:pointer;transition:opacity .6s';
      d.onclick = () => d.remove();
      document.body.appendChild(d);
      setTimeout(() => { d.style.opacity = '0'; }, 9000);
      setTimeout(() => d.remove(), 9700);
    }).catch(() => { /* offline */ });
  }
  function card(o) {
    if (o.gotw) { gotwCard(o); return; }
    const ev = o.ev, d = document.createElement('div');
    d.id = 'evCard';
    const lines = [T('tev.when', { t: fmt(o.start) }), T('tev.kst', { t: fmt(o.start, 'Asia/Seoul') })];
    if (ev.where) lines.push(T('tev.where', { w: P(ev.where) }));
    const go = isTown(ev) ? '' : `<a class="go" href="${esc(target(ev))}">${esc(T(o.live ? 'tev.join' : 'tev.go'))}</a>`;
    d.innerHTML = `<div class="box"><h3>${esc((ev.emoji || '📌') + ' ' + P(ev.title))}</h3>`
      + lines.map(l => `<div class="ln">${esc(l)}</div>`).join('')
      + `<div class="ln"><b>${esc(o.live ? T('tev.ends', { d: dur(o.end - now()) }) : T('tev.in', { d: dur(o.start - now()) }))}</b></div>`
      + (ev.note ? `<div class="nt">${esc(P(ev.note))}</div>` : '')
      + `<div class="row">${go}<a href="calendar.html">${esc(T('tev.cal'))}</a><button type="button" class="hd">${esc(T('tev.hide'))}</button>`
      + `<button type="button" class="cl">${esc(T('tev.close'))}</button></div></div>`;
    d.addEventListener('click', e => {
      if (e.target === d || e.target.closest('.cl')) d.remove();
      else if (e.target.closest('.hd')) { d.remove(); hide(o); }
    });
    ['pointerdown', 'touchstart', 'mousedown', 'keydown'].forEach(n => d.addEventListener(n, e => e.stopPropagation(), { passive: true }));
    document.body.appendChild(d);
  }

  // just under the top buttons; one row lower on Dec 31 / Jan 1 (New Year pill is there)
  function place() {
    const hud = document.getElementById('hud');
    const b = hud && !hud.hidden ? hud.getBoundingClientRect().bottom : 50;
    const d = new Date(now()), ny = (d.getMonth() === 11 && d.getDate() === 31) || (d.getMonth() === 0 && d.getDate() === 1);
    el.style.top = Math.round(Math.max(10, Math.min(140, (innerWidth < 720 || document.body.classList.contains('compact') ? Math.max(b, belowY) : b) + 8)) + (ny ? 32 : 0)) + 'px';
    el.classList.toggle('left', innerWidth < 720);
  }

  // the daily toasts of town_xmas / town_newyear / town_hunt (same spot, a few seconds each)
  const toastUp = () => [...document.body.children].some(d => d.tagName === 'DIV' && d.style.position === 'fixed'
    && d.style.top === '64px' && d.style.zIndex === '30' && d.style.opacity !== '0');

  function tick() {
    if (!el) return;
    const hud = document.getElementById('hud');
    if (!hud || hud.hidden || toastUp()) { el.hidden = true; return; }   // town not started yet / a toast is at this spot
    // the 📋 Today box (js/town_today.js) sits at the same spot: the banner goes under its chip, and the quiet
    // game-of-the-week banner steps aside while that box is opened (or shows its one-time tip)
    const tb = document.getElementById('todayBox'), tbr = tb && tb.getBoundingClientRect();
    belowY = tbr && tbr.height ? tbr.bottom : 0;
    const t = now(), o = candidates(t).find(c => !hidden(c)) || (tbr && tbr.height > 60 ? null : gotwItem());
    if (!o) { shown = null; el.hidden = true; return; }
    el.classList.toggle('gw', !!o.gotw);
    if (o.gotw) {
      // narrow screens: just the game (time left is on the card)
      el.querySelector('.tx').textContent = innerWidth < 720 ? '🏆 ' + o.g.emoji + ' ' + VALPGotw.nameOf(o.g)
        : VALPGotw.L('banner', { g: o.g.emoji + ' ' + VALPGotw.nameOf(o.g), d: VALPGotw.left() });
      const bt = el.querySelector('.bt');
      bt.hidden = false; bt.textContent = VALPGotw.L('play'); bt.href = o.g.page;
      el.classList.remove('live');
      shown = o; place(); el.hidden = false;
      return;
    }
    const ev = o.ev, key = o.idx + '_' + o.start;
    const title = P(ev.title) || '', e = ev.emoji || '📌';
    el.querySelector('.tx').textContent = o.live
      ? T('tev.live', { e, t: title }) : T('tev.soon', { e, t: title, d: dur(o.start - t) });
    const bt = el.querySelector('.bt');
    const showBtn = o.live && !isTown(ev);
    bt.hidden = !showBtn;
    if (showBtn) { bt.textContent = T('tev.join'); bt.href = target(ev); }
    el.classList.toggle('live', o.live);
    // it just started while the town was open: pop + one chime
    if (o.live && lastLive[key] === false) {
      el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
      chime();
    }
    lastLive[key] = o.live;
    shown = o;
    place();
    el.hidden = false;
  }

  function chime() {
    try {
      if (window.VALPSound && VALPSound.level && VALPSound.level() === 0) return;
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ac = chime.ac || (chime.ac = new AC()), g = ac.createGain(), vol = 0.12;   // sound_master.js already applies the volume
      g.connect(ac.destination);
      [660, 880, 1320].forEach((f, i) => {
        const o = ac.createOscillator(), gg = ac.createGain(), s = ac.currentTime + i * 0.12;
        o.type = 'triangle'; o.frequency.value = f; o.connect(gg); gg.connect(g);
        gg.gain.setValueAtTime(0, s); gg.gain.linearRampToValueAtTime(vol, s + 0.02); gg.gain.exponentialRampToValueAtTime(0.001, s + 0.35);
        o.start(s); o.stop(s + 0.4);
      });
    } catch (e) { /* no sound is fine */ }
  }

  function start() {
    if (started) return; started = true;
    make();
    tick();
    setTimeout(gotwReward, 4000);       // after the town's own first notes
    setInterval(() => { if (!document.hidden) tick(); }, 1000);
    addEventListener('resize', () => { if (shown) place(); });
    if (VALPLang.onChange) VALPLang.onChange(() => tick());
  }
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => setTimeout(start, FIRST_DELAY));
  else setTimeout(start, FIRST_DELAY);

  window.VALPTownEvents = { _test: { candidates: t => candidates(t == null ? now() : t), tick, start, now } };
})();
