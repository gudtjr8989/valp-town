// Leader page: "🐞 Page errors" box. Shows the errors that js/valp.js collected from players' devices
// (supabase/errors.sql). It adds its own box to the leader page, so leader.html only needs one <script> tag.
// Read-only for everyone but the leader (the server checks that too).
window.VALPErrors = (() => {
  const TXT = {
    en: {
      title: '🐞 Page errors', hint: 'Errors that happened on players\' devices (no names, no accounts). The same error on the same day is counted once with a number.',
      d1: 'Today', d7: '7 days', d30: '30 days', summary: '{kinds} different errors · {hits} times in total · {pages} pages',
      none: 'No errors. Everything is running fine 🎉', notReady: 'Not switched on yet. Run supabase/errors.sql in Supabase once (see HOW_TO_RUN_SQL.md).',
      page: 'Page', msg: 'Error', where: 'Where', dev: 'Device', hits: 'Times', last: 'Last seen', clear: 'Fixed ✓', clearAll: 'Clear all',
      clearAllAsk: 'Delete the whole error list?', promise: 'async', topPages: 'Pages with the most errors', copy: 'Copy for Claude', copied: 'Copied!'
    },
    ko: {
      title: '🐞 페이지 오류', hint: '플레이어 기기에서 생긴 오류예요 (이름·계정 없음). 같은 날 같은 오류는 한 줄로 묶고 횟수만 세요.',
      d1: '오늘', d7: '7일', d30: '30일', summary: '오류 {kinds}종 · 총 {hits}회 · 페이지 {pages}개',
      none: '오류가 없어요. 모두 잘 돌아가요 🎉', notReady: '아직 꺼져 있어요. Supabase에서 supabase/errors.sql을 한 번 실행해 주세요 (HOW_TO_RUN_SQL.md 참고).',
      page: '페이지', msg: '오류', where: '위치', dev: '기기', hits: '횟수', last: '마지막', clear: '고쳤어요 ✓', clearAll: '전체 지우기',
      clearAllAsk: '오류 목록을 전부 지울까요?', promise: '비동기', topPages: '오류가 많은 페이지', copy: 'Claude에게 보낼 내용 복사', copied: '복사했어요!'
    },
    vi: {
      title: '🐞 Lỗi trang', hint: 'Lỗi xảy ra trên máy người chơi (không có tên, không có tài khoản). Cùng một lỗi trong ngày được gộp và đếm số lần.',
      d1: 'Hôm nay', d7: '7 ngày', d30: '30 ngày', summary: '{kinds} loại lỗi · tổng {hits} lần · {pages} trang',
      none: 'Không có lỗi. Mọi thứ đều ổn 🎉', notReady: 'Chưa bật. Hãy chạy supabase/errors.sql trong Supabase một lần.',
      page: 'Trang', msg: 'Lỗi', where: 'Vị trí', dev: 'Thiết bị', hits: 'Số lần', last: 'Lần cuối', clear: 'Đã sửa ✓', clearAll: 'Xóa hết',
      clearAllAsk: 'Xóa toàn bộ danh sách lỗi?', promise: 'async', topPages: 'Trang nhiều lỗi nhất', copy: 'Sao chép cho Claude', copied: 'Đã sao chép!'
    }
  };
  const L = () => TXT[window.VALPLang ? VALPLang.get() : 'en'] || TXT.en;
  const fmt = (s, v) => String(s).replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
  const esc = s => window.VALP.esc(s);
  let days = 7, box = null, rows = [];

  function css() {
    if (document.getElementById('errAdminCss')) return;
    const st = document.createElement('style');
    st.id = 'errAdminCss';
    st.textContent = `
      .errTop{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0 10px}
      .errTop .on{outline:2px solid #ffd36b}
      .errSum{font-weight:bold;margin:4px 0 8px}
      .errBars{margin:0 0 10px}
      .errBar{display:flex;align-items:center;gap:8px;font-size:13px;margin:2px 0}
      .errBar span:first-child{width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .errBar i{display:block;height:10px;background:#e8655a;border-radius:3px;min-width:3px}
      .errList{display:flex;flex-direction:column;gap:8px}
      .errItem{border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:8px 10px;background:rgba(0,0,0,.18)}
      .errItem .m{font-family:ui-monospace,Consolas,monospace;font-size:13px;word-break:break-word}
      .errItem .meta{font-size:12px;opacity:.8;margin-top:4px;display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center}
      .errItem .n{font-weight:bold;color:#ffb3a8}
      .errItem .btn{margin-left:auto}`;
    document.head.appendChild(st);
  }

  function ensureBox() {
    if (box && document.body.contains(box)) return box;
    box = document.getElementById('errAdmin');
    if (!box) {
      const app = document.getElementById('app') || document.querySelector('main');
      if (!app) return null;
      const sec = document.createElement('section');
      sec.className = 'box';
      sec.id = 'errAdminBox';
      sec.innerHTML = '<div id="errAdmin"></div>';
      // right after the feedback box if it is there, else at the end
      const fb = document.getElementById('fbInbox');
      const after = fb && fb.closest('section');
      if (after && after.parentNode === app) after.after(sec); else app.appendChild(sec);
      box = sec.querySelector('#errAdmin');
    }
    return box;
  }

  const when = t => { try { return new Date(t).toLocaleString([], { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch { return ''; } };

  function shell(inner) {
    const t = L();
    return `<h2>${esc(t.title)} <button class="btn small ghost" type="button" data-err="reload">↻</button></h2>
      <p class="hint">${esc(t.hint)}</p>
      <div class="errTop">
        ${[1, 7, 30].map(d => `<button class="btn small ${d === days ? 'on' : 'ghost'}" type="button" data-days="${d}">${esc(t['d' + d])}</button>`).join('')}
        <span style="flex:1"></span>
        <button class="btn small ghost" type="button" data-err="copy">${esc(t.copy)}</button>
        <button class="btn small ghost" type="button" data-err="all">${esc(t.clearAll)}</button>
      </div>${inner}`;
  }

  function render() {
    const el = ensureBox(); if (!el) return;
    const t = L();
    if (!rows.length) { el.innerHTML = shell(`<p class="hint">${esc(t.none)}</p>`); return wire(); }
    const hits = rows.reduce((a, r) => a + (r.hits || 0), 0);
    const byPage = new Map();
    rows.forEach(r => byPage.set(r.page, (byPage.get(r.page) || 0) + r.hits));
    const top = [...byPage].sort((a, b) => b[1] - a[1]).slice(0, 5);
    const max = top.length ? top[0][1] : 1;
    // same message on several days -> one card with the summed count
    const groups = new Map();
    rows.forEach(r => {
      const k = r.page + '|' + r.kind + '|' + r.message + '|' + r.where_at;
      const g = groups.get(k);
      if (g) { g.hits += r.hits; g.ids.push(r.id); if (r.last_at > g.last_at) g.last_at = r.last_at; if (r.device && !g.devs.includes(r.device)) g.devs.push(r.device); }
      else groups.set(k, { ...r, ids: [r.id], devs: r.device ? [r.device] : [] });
    });
    const list = [...groups.values()].sort((a, b) => b.hits - a.hits || (b.last_at > a.last_at ? 1 : -1));
    el.innerHTML = shell(`
      <p class="errSum">${esc(fmt(t.summary, { kinds: list.length, hits, pages: byPage.size }))}</p>
      <div class="errBars"><div class="hint">${esc(t.topPages)}</div>
        ${top.map(([p, n]) => `<div class="errBar"><span>${esc(p)}</span><i style="width:${Math.max(3, Math.round(160 * n / max))}px"></i><span>${n}</span></div>`).join('')}
      </div>
      <div class="errList">${list.map((g, i) => `
        <div class="errItem">
          <div class="m">${g.kind === 'promise' ? `<small>[${esc(t.promise)}]</small> ` : ''}${esc(g.message)}</div>
          <div class="meta"><b>${esc(g.page)}</b><span>${esc(g.where_at || '-')}</span><span>${esc(g.devs.join(', '))}</span>
            <span class="n">×${g.hits}</span><span>${esc(t.last)}: ${esc(when(g.last_at))}</span>
            <button class="btn small ghost" type="button" data-fix="${i}">${esc(t.clear)}</button></div>
        </div>`).join('')}</div>`);
    wire(list);
  }

  function wire(list = []) {
    const el = box; const t = L();
    el.querySelectorAll('[data-days]').forEach(b => b.onclick = () => { days = +b.dataset.days; load(); });
    const q = s => el.querySelector(`[data-err="${s}"]`);
    q('reload').onclick = load;
    q('all').onclick = async () => {
      if (!rows.length || !confirm(t.clearAllAsk)) return;
      try { await window.VALP.rpc('admin_clear_errors', {}); load(); } catch (e) { note(e.message); }
    };
    q('copy').onclick = async () => {
      const text = list.map(g => `${g.page} | ${g.kind} | ${g.message} | ${g.where_at} | ${g.devs.join(',')} | x${g.hits}`).join('\n') || t.none;
      try { await navigator.clipboard.writeText(text); q('copy').textContent = t.copied; setTimeout(() => { if (q('copy')) q('copy').textContent = t.copy; }, 1500); }
      catch { prompt('', text); }
    };
    el.querySelectorAll('[data-fix]').forEach(b => b.onclick = async () => {
      const g = list[+b.dataset.fix]; if (!g) return;
      b.disabled = true;
      try { await window.VALP.rpc('admin_clear_errors', { p_id: g.ids[0], p_all_like: true }); load(); }
      catch (e) { b.disabled = false; note(e.message); }
    });
  }

  function note(text) { const p = document.createElement('p'); p.className = 'msg err'; p.textContent = text; box && box.appendChild(p); }

  async function load() {
    const el = ensureBox(); if (!el) return;
    try {
      rows = (await window.VALP.rpc('admin_list_errors', { p_days: days })) || [];
      render();
    } catch (e) {
      const m = String(e.message || e);
      const missing = /admin_list_errors|function|schema cache|not find|does not exist|offline/i.test(m) && !/Leader only/.test(m);
      el.innerHTML = shell(`<p class="hint">${esc(missing ? L().notReady : m)}</p>`);
      wire();
    }
  }

  async function start() {
    let me = null;
    try { me = await window.VALP.getProfile(); } catch { me = null; }
    if (!me || me.role !== 'leader') return;          // the leader page shows its own "leaders only" gate
    css();
    load();
    if (window.VALPLang) VALPLang.onChange(() => (rows.length ? render() : load()));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  return { load };
})();
