// VALP Town - 📅 Event Calendar (2026-12-20)
//   Reads window.VALP_EVENTS from js/events_list.js (times written in Korea time, KST = UTC+9, no summer time)
//   and shows every event in the visitor's own time zone, with KST and UTC under it.
//   Coming up list (with "in 3h 20m" / LIVE NOW), a month grid in local dates, past events, and an .ics download.
(() => {
  const T = (k, v) => VALPLang.t(k, v);
  const P = v => VALPLang.pick(v);
  VALPLang.add({
    en: {
      'cal.back': '⬅ Town', 'cal.arcade': '🕹️ Arcade', 'cal.title': 'Event Calendar', 'cal.tagline': 'What is happening when, in your own time',
      'cal.yourZone': 'Your time zone: <b>{zone}</b> ({off})', 'cal.nowYou': '🕒 You: {t}', 'cal.nowKst': '🇰🇷 KST: {t}', 'cal.nowUtc': '🌐 UTC: {t}',
      'cal.upcoming': 'Coming up', 'cal.monthTitle': 'Month view', 'cal.past': 'Past events ({n})', 'cal.none': 'No events planned yet. Check back soon!',
      'cal.noneDay': 'No events on this day.',
      'cal.live': 'LIVE NOW', 'cal.ends': 'ends in {d}', 'cal.inT': 'in {d}', 'cal.ended': 'ended',
      'cal.d': '{n}d', 'cal.h': '{n}h', 'cal.m': '{n}m', 'cal.soon': 'less than a minute',
      'cal.until': '→ {t}', 'cal.weekly': '🔁 every week', 'cal.open': 'Go ▶', 'cal.ics': '📆 Add to my calendar', 'cal.copy': '📋 Copy',
      'cal.copied': 'Copied! Paste it in the chat.', 'cal.copyFail': 'Could not copy.',
      'cal.shareText': '{emoji} {title} — {local} (your time) / {kst} KST / {utc} UTC',
      'cal.foot': 'Times are shown in your device\'s time zone. Leaders edit the list in js/events_list.js.',
      'cal.dows': 'Sun,Mon,Tue,Wed,Thu,Fri,Sat',
      'cal.next': '⏳ Next event', 'cal.liveNow': '🟢 Happening now · ends in', 'cal.share': '📤 Share',
      'cal.emptyHelp': 'Leaders add alliance events here. Meanwhile, play something in the Arcade!',
      'cal.toArcade': '🕹️ Arcade', 'cal.toTown': '⬅ Town', 'cal.dayHead': '📅 {d}'
    },
    ko: {
      'cal.back': '⬅ 마을', 'cal.arcade': '🕹️ 오락실', 'cal.title': '행사 달력', 'cal.tagline': '언제 무슨 행사? 내 시간으로 보여줘요',
      'cal.yourZone': '내 시간대: <b>{zone}</b> ({off})', 'cal.nowYou': '🕒 내 시간: {t}', 'cal.nowKst': '🇰🇷 한국: {t}', 'cal.nowUtc': '🌐 UTC: {t}',
      'cal.upcoming': '다가오는 행사', 'cal.monthTitle': '월별 보기', 'cal.past': '지난 행사 ({n})', 'cal.none': '아직 예정된 행사가 없어요. 곧 다시 확인해 주세요!',
      'cal.noneDay': '이 날은 행사가 없어요.',
      'cal.live': '진행 중', 'cal.ends': '{d} 후 끝나요', 'cal.inT': '{d} 후', 'cal.ended': '끝남',
      'cal.d': '{n}일', 'cal.h': '{n}시간', 'cal.m': '{n}분', 'cal.soon': '1분 이내',
      'cal.until': '→ {t}', 'cal.weekly': '🔁 매주', 'cal.open': '가기 ▶', 'cal.ics': '📆 내 캘린더에 추가', 'cal.copy': '📋 복사',
      'cal.copied': '복사했어요! 채팅에 붙여넣기 하세요.', 'cal.copyFail': '복사하지 못했어요.',
      'cal.shareText': '{emoji} {title} — 내 시간 {local} / 한국 {kst} / UTC {utc}',
      'cal.foot': '시간은 이 기기의 시간대로 보여요. 행사 목록은 운영진이 js/events_list.js에서 고쳐요.',
      'cal.dows': '일,월,화,수,목,금,토',
      'cal.next': '⏳ 다음 행사까지', 'cal.liveNow': '🟢 지금 진행 중 · 끝나기까지', 'cal.share': '📤 공유',
      'cal.emptyHelp': '운영진이 연맹 행사를 여기에 올려요. 그동안 오락실에서 놀아요!',
      'cal.toArcade': '🕹️ 오락실', 'cal.toTown': '⬅ 마을로', 'cal.dayHead': '📅 {d}'
    },
    // Tiếng Việt (no vi text = English)
    vi: {
      'cal.back': '⬅ Thị trấn', 'cal.arcade': '🕹️ Khu trò chơi', 'cal.title': 'Lịch sự kiện', 'cal.tagline': 'Sự kiện nào diễn ra lúc nào, theo giờ của bạn',
      'cal.yourZone': 'Múi giờ của bạn: <b>{zone}</b> ({off})', 'cal.nowYou': '🕒 Bạn: {t}', 'cal.nowKst': '🇰🇷 KST: {t}',
      'cal.nowUtc': '🌐 UTC: {t}', 'cal.upcoming': 'Sắp diễn ra', 'cal.monthTitle': 'Xem theo tháng', 'cal.past': 'Sự kiện đã qua ({n})',
      'cal.none': 'Chưa có sự kiện nào. Quay lại sau nhé!', 'cal.noneDay': 'Không có sự kiện vào ngày này.', 'cal.live': 'ĐANG DIỄN RA',
      'cal.ends': 'kết thúc sau {d}', 'cal.inT': 'còn {d}', 'cal.ended': 'đã kết thúc', 'cal.d': '{n} ngày', 'cal.h': '{n} giờ',
      'cal.m': '{n} phút', 'cal.soon': 'chưa đến một phút', 'cal.until': '→ {t}', 'cal.weekly': '🔁 hằng tuần', 'cal.open': 'Đi ▶',
      'cal.ics': '📆 Thêm vào lịch của tôi', 'cal.copy': '📋 Sao chép', 'cal.copied': 'Đã sao chép! Dán vào khung chat nhé.',
      'cal.copyFail': 'Không sao chép được.', 'cal.shareText': '{emoji} {title} — {local} (giờ của bạn) / {kst} KST / {utc} UTC',
      'cal.foot': 'Thời gian hiển thị theo múi giờ của thiết bị. Thủ lĩnh sửa danh sách trong js/events_list.js.', 'cal.dows': 'CN,T2,T3,T4,T5,T6,T7',
      'cal.next': '⏳ Sự kiện tiếp theo', 'cal.liveNow': '🟢 Đang diễn ra · kết thúc sau', 'cal.share': '📤 Chia sẻ', 'cal.emptyHelp': 'Thủ lĩnh sẽ thêm sự kiện liên minh vào đây. Trong lúc chờ, hãy chơi gì đó ở Khu trò chơi!',
      'cal.toArcade': '🕹️ Khu trò chơi', 'cal.toTown': '⬅ Thị trấn', 'cal.dayHead': '📅 {d}'
    }
  });

  const $ = id => document.getElementById(id);
  const DAY = 864e5;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const locale = () => ({ ko: 'ko-KR', vi: 'vi-VN' })[VALPLang.get()] || 'en-US';
  const ZONE = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; } })();

  // 'YYYY-MM-DD HH:MM' in KST -> ms since epoch (KST is always UTC+9)
  function kstToMs(s) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?$/.exec(String(s || '').trim());
    if (!m) return NaN;
    return Date.UTC(+m[1], +m[2] - 1, +m[3], (+m[4] || 0) - 9, +m[5] || 0);
  }

  // all events as concrete occurrences { ev, start, end, idx }
  function occurrences() {
    const list = Array.isArray(window.VALP_EVENTS) ? window.VALP_EVENTS : [];
    const out = [];
    list.forEach((ev, idx) => {
      const start = kstToMs(ev.when);
      if (!isFinite(start)) { console.warn('calendar: bad "when"', ev); return; }
      const len = Math.max(1, +ev.minutes || 60) * 6e4;
      if (ev.repeat === 'weekly') {
        const until = isFinite(kstToMs(ev.until)) ? kstToMs(ev.until) + DAY : Date.now() + 120 * DAY;
        for (let s = start, n = 0; s < until && n < 200; s += 7 * DAY, n++) out.push({ ev, start: s, end: s + len, idx });
      } else out.push({ ev, start, end: start + len, idx });
    });
    return out.sort((a, b) => a.start - b.start);
  }

  // ---------- formatting ----------
  const fmt = (ms, zone, opts) => {
    const o = Object.assign({ month: 'short', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }, opts || {});
    if (zone) o.timeZone = zone;
    try { return new Intl.DateTimeFormat(locale(), o).format(new Date(ms)); }
    catch (e) { delete o.timeZone; return new Intl.DateTimeFormat(locale(), o).format(new Date(ms)); }
  };
  const fmtLocal = ms => fmt(ms);
  const fmtKst = ms => fmt(ms, 'Asia/Seoul');
  const fmtUtc = ms => fmt(ms, 'UTC');
  const sameLocalDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
  const timeOnly = (ms, zone) => fmt(ms, zone, { month: undefined, day: undefined, weekday: undefined });
  function offsetLabel() {
    const min = -new Date().getTimezoneOffset();
    const sign = min >= 0 ? '+' : '-', a = Math.abs(min);
    return `UTC${sign}${Math.floor(a / 60)}${a % 60 ? ':' + String(a % 60).padStart(2, '0') : ''}`;
  }
  function dur(ms) {
    if (ms < 6e4) return T('cal.soon');
    const d = Math.floor(ms / DAY), h = Math.floor(ms % DAY / 36e5), m = Math.floor(ms % 36e5 / 6e4);
    const parts = [];
    if (d) parts.push(T('cal.d', { n: d }));
    if (h) parts.push(T('cal.h', { n: h }));
    if (!d && m) parts.push(T('cal.m', { n: m }));
    return parts.join(' ');
  }

  // ---------- one event card ----------
  function card(o, now) {
    const ev = o.ev, live = now >= o.start && now < o.end, past = now >= o.end;
    const badge = live ? `${T('cal.live')} · ${T('cal.ends', { d: dur(o.end - now) })}` : past ? T('cal.ended') : T('cal.inT', { d: dur(o.start - now) });
    const longEv = o.end - o.start > 3 * 36e5 || !sameLocalDay(o.start, o.end - 1);
    const localLine = longEv ? `<b>${esc(fmtLocal(o.start))}</b> ${esc(T('cal.until', { t: fmtLocal(o.end) }))}`
                             : `<b>${esc(fmtLocal(o.start))}</b> – ${esc(timeOnly(o.end))}`;
    const where = ev.where ? `<span class="where">📍 ${esc(P(ev.where))}</span><br>` : '';
    const note = ev.note ? esc(P(ev.note)) : '';
    const weekly = ev.repeat === 'weekly' ? ` <span class="where">${esc(T('cal.weekly'))}</span>` : '';
    const link = ev.link && /^[\w\-./?=&#]+$/.test(ev.link) && !/^\/\//.test(ev.link) ? `<a class="btn gold" href="${esc(ev.link)}">${esc(T('cal.open'))}</a>` : '';
    return `<div class="ev${live ? ' live' : ''}${past ? ' past' : ''}" data-occ="${o.idx}:${o.start}">
      <div class="emo">${esc(ev.emoji || '📌')}</div>
      <h3>${esc(P(ev.title))}<span class="badge">${esc(badge)}</span></h3>
      <div class="local">${localLine}${weekly}</div>
      <div class="other"><span>🇰🇷 KST ${esc(fmtKst(o.start))}</span><span>🌐 UTC ${esc(fmtUtc(o.start))}</span></div>
      ${where || note ? `<div class="info">${where}${note}</div>` : ''}
      ${past ? '' : `<div class="acts">${link}<button class="btn" type="button" data-ics="${o.idx}:${o.start}">${esc(T('cal.ics'))}</button>
        <button class="btn ghost" type="button" data-copy="${o.idx}:${o.start}">${esc(T(navigator.share ? 'cal.share' : 'cal.copy'))}</button></div>`}
    </div>`;
  }

  // ---------- page ----------
  let all = occurrences();
  const firstUpcoming = all.find(o => o.end > Date.now());
  let view = (() => { const d = new Date(firstUpcoming ? firstUpcoming.start : Date.now()); return { y: d.getFullYear(), m: d.getMonth() }; })();
  if (firstUpcoming && firstUpcoming.start - Date.now() > 45 * DAY) { const d = new Date(); view = { y: d.getFullYear(), m: d.getMonth() }; }
  let selDay = null;   // local 'Y-M-D' key

  const dayKey = d => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

  function renderTz() {
    const now = Date.now();
    $('tz').innerHTML = `<div>${T('cal.yourZone', { zone: esc(ZONE || '?'), off: esc(offsetLabel()) })}</div>
      <div class="clocks"><span>${esc(T('cal.nowYou', { t: fmtLocal(now) }))}</span><span>${esc(T('cal.nowKst', { t: fmtKst(now) }))}</span><span>${esc(T('cal.nowUtc', { t: fmtUtc(now) }))}</span></div>`;
  }

  function renderLists() {
    const now = Date.now();
    const up = all.filter(o => o.end > now);
    const past = all.filter(o => o.end <= now).reverse().slice(0, 30);
    $('upcoming').innerHTML = up.length ? up.slice(0, 12).map(o => card(o, now)).join('')
      : `<div class="emptybox"><div class="big">📭</div><b>${esc(T('cal.none'))}</b><p>${esc(T('cal.emptyHelp'))}</p>
         <a class="btn gold" href="arcade.html">${esc(T('cal.toArcade'))}</a><a class="btn ghost" href="town.html">${esc(T('cal.toTown'))}</a></div>`;
    $('past').innerHTML = past.map(o => card(o, now)).join('');
    $('pastBox').hidden = !past.length;
    $('pastBox').querySelector('summary').textContent = T('cal.past', { n: past.length });
  }

  function renderMonth() {
    const now = Date.now();
    const first = new Date(view.y, view.m, 1);
    $('mLabel').textContent = new Intl.DateTimeFormat(locale(), { year: 'numeric', month: 'long' }).format(first);
    const start = new Date(view.y, view.m, 1 - first.getDay());
    // which local days does each occurrence touch?
    const byDay = {};
    all.forEach(o => {
      const d = new Date(o.start); d.setHours(0, 0, 0, 0);
      for (let n = 0; d.getTime() < o.end && n < 40; n++, d.setDate(d.getDate() + 1)) (byDay[dayKey(d)] = byDay[dayKey(d)] || []).push(o);
    });
    let html = T('cal.dows').split(',').map(s => `<div class="dow">${esc(s)}</div>`).join('');
    const todayKey = dayKey(new Date());
    for (let i = 0; i < 42; i++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const k = dayKey(d), evs = byDay[k] || [];
      const cls = ['d', d.getMonth() !== view.m ? 'out' : '', k === todayKey ? 'today' : '', evs.length ? 'has' : '', k === selDay ? 'sel' : ''].filter(Boolean).join(' ');
      html += `<div class="${cls}" data-day="${k}">${d.getDate()}${evs.slice(0, 3).map(o => `<span class="e">${esc(o.ev.emoji || '📌')}</span>`).join('')}</div>`;
    }
    $('grid').innerHTML = html;
    const sel = selDay && byDay[selDay];
    let head = '';
    if (selDay) { const [y, m, d] = selDay.split('-').map(Number); head = `<div class="dayhead">${esc(T('cal.dayHead', { d: new Intl.DateTimeFormat(locale(), { month: 'long', day: 'numeric', weekday: 'long' }).format(new Date(y, m, d)) }))}</div>`; }
    $('daylist').innerHTML = selDay ? head + (sel ? sel.map(o => card(o, now)).join('') : `<div class="empty">${esc(T('cal.noneDay'))}</div>`) : '';
  }

  // ---------- next event countdown (ticks every second) ----------
  const clock = ms => {
    const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400);
    const hms = [Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].map(v => String(v).padStart(2, '0')).join(':');
    return d ? `${T('cal.d', { n: d })} ${hms}` : hms;
  };
  let heroOcc = null;
  function renderHero() {
    const now = Date.now(), h = $('hero');
    const o = all.find(x => x.end > now);
    heroOcc = o || null;
    if (!o) { h.hidden = true; return; }
    const live = now >= o.start;
    h.hidden = false; h.classList.toggle('live', live);
    h.innerHTML = `<div class="hemo">${esc(o.ev.emoji || '📌')}</div><div><div class="hlab">${esc(T(live ? 'cal.liveNow' : 'cal.next'))}</div>
      <div class="htitle">${esc(P(o.ev.title))}</div><div class="hcount">${esc(clock((live ? o.end : o.start) - now))}</div></div>`;
  }
  function goHero() {
    if (!heroOcc) return;
    const el = $('upcoming').querySelector(`[data-occ="${heroOcc.idx}:${heroOcc.start}"]`);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('flashme'); setTimeout(() => el.classList.remove('flashme'), 1400);
  }
  $('hero').addEventListener('click', goHero);
  $('hero').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goHero(); } });

  function renderAll() { renderTz(); renderHero(); renderLists(); renderMonth(); }

  // ---------- actions ----------
  const findOcc = key => { const [i, s] = String(key).split(':').map(Number); return all.find(o => o.idx === i && o.start === s); };
  const icsDate = ms => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const icsText = s => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  function downloadIcs(o) {
    const ev = o.ev;
    const body = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//VALP Town//Event Calendar//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      `UID:valp-${o.idx}-${o.start}@valp-town`, `DTSTAMP:${icsDate(Date.now())}`, `DTSTART:${icsDate(o.start)}`, `DTEND:${icsDate(o.end)}`,
      `SUMMARY:${icsText((ev.emoji ? ev.emoji + ' ' : '') + P(ev.title))}`,
      ev.where ? `LOCATION:${icsText(P(ev.where))}` : '', ev.note ? `DESCRIPTION:${icsText(P(ev.note))}` : '',
      'END:VEVENT', 'END:VCALENDAR'
    ].filter(Boolean).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }));
    a.download = `valp_event_${o.idx + 1}.ics`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  let msgTimer = 0;
  function toast(s) { const m = $('msg'); m.textContent = s; m.hidden = false; clearTimeout(msgTimer); msgTimer = setTimeout(() => { m.hidden = true; }, 2500); }
  async function copy(o) {
    const text = T('cal.shareText', { emoji: o.ev.emoji || '📌', title: P(o.ev.title), local: fmtLocal(o.start), kst: fmtKst(o.start), utc: fmtUtc(o.start) });
    if (navigator.share) {   // phones: the share sheet (KakaoTalk, Discord, ...)
      try { await navigator.share({ title: P(o.ev.title), text, url: location.href.split('?')[0].split('#')[0] }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(text); toast(T('cal.copied')); }
    catch (e) { toast(T('cal.copyFail') + ' ' + text); }
  }

  document.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('[data-ics],[data-copy],[data-day]');
    if (!t) return;
    if (t.dataset.ics) { const o = findOcc(t.dataset.ics); if (o) downloadIcs(o); }
    else if (t.dataset.copy) { const o = findOcc(t.dataset.copy); if (o) copy(o); }
    else if (t.dataset.day) {
      selDay = selDay === t.dataset.day ? null : t.dataset.day; renderMonth();
      if (selDay) $('daylist').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
  $('prevM').addEventListener('click', () => { view = view.m ? { y: view.y, m: view.m - 1 } : { y: view.y - 1, m: 11 }; selDay = null; renderMonth(); });
  $('nextM').addEventListener('click', () => { view = view.m < 11 ? { y: view.y, m: view.m + 1 } : { y: view.y + 1, m: 0 }; selDay = null; renderMonth(); });
  VALPLang.onChange(renderAll);
  setInterval(() => { renderTz(); renderLists(); }, 30000);
  setInterval(() => { if (!document.hidden) renderHero(); }, 1000);
  renderAll();

  // for tests
  window.VALPCalendar = { kstToMs, occurrences };
})();
