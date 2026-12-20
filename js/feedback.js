// VALP Town - feedback (의견) window, shared by every page.
//   Any button with data-feedback="<place>" opens it (place: town, volley, fishing, scout, arena, library, fruckdoku, home).
//   Tabs: Write · My feedback (with Fruckee's replies) · Received (leader only: mark read = "Fruckee read it" + a message).
//   Members send with their account; guests with their "Guest XXXXXXXX" name and a token kept on this device.
//   Needs supabase/feedback.sql. English / Korean from the shared 'valp_lang' setting.
window.VALPFeedback = (() => {
  const PLACES = ['town', 'volley', 'fishing', 'scout', 'arena', 'library', 'fruckdoku', 'home'];
  const TEXT = {
    en: {
      button: '💬 Feedback', title: 'Feedback', write: 'Write', mine: 'My feedback', inbox: 'Received',
      about: p => `About: ${p}`, ph: 'Ideas, bugs, things you like or want changed... (500 characters at most)',
      send: 'Send', sending: 'Sending...', sent: 'Thank you! Fruckee will read it.', close: 'Close',
      as: n => `Sending as ${n}`, guestNote: 'Guests: replies show on this device only.',
      none: 'Nothing here yet.', loading: 'Loading...', fail: 'Could not load: ',
      read: '✅ Fruckee read it', unread: 'Not read yet', reply: 'Fruckee:',
      markRead: '✅ Mark read & reply', save: 'Save message', del: 'Delete', delAsk: 'Delete this feedback?',
      msgPh: 'Optional message to the sender (300 characters at most)', all: 'All places', unreadN: n => `${n} unread`,
      places: { town: 'Town', volley: 'Zombie Volley', fishing: 'Fishing', scout: 'Scout Survivor', arena: 'Arena', library: 'Library', fruckdoku: 'Fruckdoku', home: 'Homes' }
    },
    ko: {
      button: '💬 의견', title: '의견 보내기', write: '의견 쓰기', mine: '내 의견', inbox: '받은 의견',
      about: p => `장소: ${p}`, ph: '아이디어, 버그, 좋은 점이나 바꾸고 싶은 점... (최대 500자)',
      send: '보내기', sending: '보내는 중...', sent: '고마워요! 프러키가 읽을 거예요.', close: '닫기',
      as: n => `${n} 이름으로 보내요`, guestNote: '손님은 답장을 이 기기에서만 볼 수 있어요.',
      none: '아직 없어요.', loading: '불러오는 중...', fail: '불러오지 못했어요: ',
      read: '✅ 프러키가 읽었어요', unread: '아직 안 읽음', reply: '프러키:',
      markRead: '✅ 읽음 표시하고 답장', save: '메시지 저장', del: '삭제', delAsk: '이 의견을 삭제할까요?',
      msgPh: '보낸 사람에게 덧붙일 메시지 (선택, 최대 300자)', all: '모든 장소', unreadN: n => `안 읽은 의견 ${n}개`,
      places: { town: '마을', volley: '좀비 배구', fishing: '낚시', scout: '스카우트 서바이버', arena: '아레나', library: '도서관', fruckdoku: '프럭도쿠', home: '집' }
    }
  };
  TEXT.vi = Object.assign({}, TEXT.en, {   // Tiếng Việt (anything missing stays English)
    button: '💬 Góp ý', title: 'Góp ý', write: 'Viết', mine: 'Góp ý của tôi', inbox: 'Đã nhận',
    about: p => `Về: ${p}`, ph: 'Ý tưởng, lỗi, điều bạn thích hoặc muốn thay đổi... (tối đa 500 ký tự)',
    send: 'Gửi', sending: 'Đang gửi...', sent: 'Cảm ơn bạn! Fruckee sẽ đọc.', close: 'Đóng',
    as: n => `Gửi với tên ${n}`, guestNote: 'Khách: câu trả lời chỉ hiện trên thiết bị này.',
    none: 'Chưa có gì.', loading: 'Đang tải...', fail: 'Không tải được: ',
    read: '✅ Fruckee đã đọc', unread: 'Chưa đọc', reply: 'Fruckee:',
    places: { town: 'Thị trấn', volley: 'Bóng chuyền Zombie', fishing: 'Câu cá', scout: 'Scout Survivor', arena: 'Đấu trường', library: 'Thư viện', fruckdoku: 'Fruckdoku', home: 'Nhà' }
  });
  const lang = () => { try { const l = localStorage.getItem('valp_lang'); if (TEXT[l]) return l; } catch (e) { /* ignore */ } return /^ko/i.test(navigator.language || '') ? 'ko' : 'en'; };
  const L = () => TEXT[lang()];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const when = d => { try { return new Date(d).toLocaleString({ ko: 'ko-KR', vi: 'vi-VN' }[lang()] || 'en-GB', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };
  const rpc = (name, args) => window.VALP.rpc(name, args);

  function guestToken() {
    let t = null;
    try { t = localStorage.getItem('valp_fb_token'); } catch (e) { /* ignore */ }
    if (!t || !/^[0-9a-f-]{36}$/.test(t)) {
      t = crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (crypto.getRandomValues(new Uint8Array(1))[0] & 15).toString(16));
      try { localStorage.setItem('valp_fb_token', t); } catch (e) { /* ignore */ }
    }
    return t;
  }

  // ---------- the window (built once, styles included) ----------
  let root = null, place = 'town', tab = 'write', me = null, inboxFilter = null;
  function build() {
    if (root) return;
    const css = document.createElement('style');
    css.textContent = `
      #fbWin[hidden] { display: none; }
      #fbWin { position: fixed; inset: 0; z-index: 60; display: flex; align-items: center; justify-content: center; background: rgba(10, 12, 18, .72); padding: 10px; }
      #fbWin .fbBox { width: min(520px, 96vw); max-height: 90vh; overflow: auto; background: var(--card, #2a3040); color: var(--ink, #f3f1ea);
        border: 4px solid var(--line, #10131b); box-shadow: 0 6px 0 var(--line, #10131b); padding: 16px; font-family: 'Galmuri11', system-ui, sans-serif; font-size: 15px; user-select: text; -webkit-user-select: text; }
      #fbWin h2 { margin: 0 0 10px; color: var(--gold, #ffd166); font-size: 19px; }
      #fbWin .fbTabs { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
      #fbWin .fbTabs button { flex: 1; min-height: 42px; }
      #fbWin .fbTabs button.on { background: var(--gold, #ffd166); color: #1d2340; }
      .fbScope textarea { width: 100%; min-height: 110px; font: inherit; font-size: 16px; color: #1d2340; background: #f3f1ea; border: 3px solid var(--line, #10131b); padding: 8px; resize: vertical; box-sizing: border-box; }
      .fbScope .fbHint { color: var(--muted, #aab1c5); font-size: 13px; margin: 6px 0; }
      .fbScope .fbMsg { min-height: 1.3em; margin: 8px 0 0; font-size: 13px; }
      .fbScope .fbMsg.ok { color: #8fe3a0; } .fbScope .fbMsg.err { color: #ff8a7a; }
      .fbScope .fbRow { display: flex; gap: 8px; justify-content: flex-end; margin-top: 10px; flex-wrap: wrap; }
      .fbScope .fbRow .btn { min-height: 42px; }
      .fbScope .fbItem { border: 3px solid var(--line, #10131b); background: var(--card2, #353c50); padding: 8px 10px; margin-bottom: 8px; }
      .fbScope .fbItem.new { border-color: var(--gold, #ffd166); }
      .fbScope .fbHead { display: flex; gap: 8px; flex-wrap: wrap; font-size: 12px; color: var(--muted, #aab1c5); margin-bottom: 4px; }
      .fbScope .fbHead b { color: var(--ink, #f3f1ea); font-size: 14px; }
      .fbScope .fbBody { white-space: pre-wrap; overflow-wrap: anywhere; line-height: 1.5; }
      .fbScope .fbRead { color: #8fe3a0; font-size: 13px; margin-top: 6px; }
      .fbScope .fbRead q { display: block; color: var(--ink, #f3f1ea); quotes: none; margin-top: 2px; white-space: pre-wrap; overflow-wrap: anywhere; }
      .fbScope .fbUnread { color: var(--muted, #aab1c5); font-size: 13px; margin-top: 6px; }
      .fbScope .fbItem textarea { min-height: 54px; margin-top: 6px; font-size: 15px; }
      .fbScope select { font: inherit; padding: 6px; margin-bottom: 8px; }`;
    document.head.appendChild(css);
    root = document.createElement('div');
    root.id = 'fbWin'; root.className = 'fbScope'; root.hidden = true;
    root.innerHTML = '<div class="fbBox" role="dialog" aria-modal="true"></div>';
    root.addEventListener('click', e => { if (e.target === root) close(); });
    root.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') close(); });   // typing here never moves a game character
    root.addEventListener('keyup', e => e.stopPropagation());
    document.body.appendChild(root);
  }
  const box = () => root.querySelector('.fbBox');
  function close() { if (root) root.hidden = true; }

  async function open(p) {
    build();
    place = PLACES.includes(p) ? p : 'town';
    tab = 'write'; inboxFilter = null;
    root.hidden = false;
    box().innerHTML = `<p class="fbHint">${esc(L().loading)}</p>`;
    try { me = await window.VALP.getPlayer(); } catch (e) { me = null; }
    render();
  }

  function render() {
    const T = L(), leader = !!(me && me.role === 'leader');
    const tabs = [['write', T.write], ['mine', T.mine]].concat(leader ? [['inbox', T.inbox]] : []);
    box().innerHTML = `
      <div class="btns" style="margin:0;float:right"><button class="btn small ghost" type="button" data-x>${esc(T.close)}</button></div>
      <h2>${esc(T.title)}</h2>
      <div class="fbTabs">${tabs.map(([k, n]) => `<button class="btn ghost ${k === tab ? 'on' : ''}" type="button" data-tab="${k}">${esc(n)}</button>`).join('')}</div>
      <div id="fbView"></div>`;
    box().querySelector('[data-x]').onclick = close;
    box().querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
    if (tab === 'write') renderWrite();
    else if (tab === 'mine') renderMine();
    else renderInbox();
  }
  // Leader page: the same "Received" list inside any element
  function mountInbox(el) { build(); el.classList.add('fbScope'); inboxFilter = null; return renderInbox(el); }

  function renderWrite() {
    const T = L(), v = box().querySelector('#fbView');
    if (!me) { v.innerHTML = `<p class="fbHint">${esc(T.fail)}login</p>`; return; }
    v.innerHTML = `
      <p class="fbHint">${esc(T.about(T.places[place]))} · ${esc(T.as(me.game_name))}</p>
      <textarea id="fbText" maxlength="500" placeholder="${esc(T.ph)}"></textarea>
      ${me.is_guest ? `<p class="fbHint">${esc(T.guestNote)}</p>` : ''}
      <p class="fbMsg" id="fbMsg"></p>
      <div class="fbRow"><button class="btn gold" type="button" id="fbSend">${esc(T.send)}</button></div>`;
    const ta = v.querySelector('#fbText'), msg = v.querySelector('#fbMsg'), btn = v.querySelector('#fbSend');
    setTimeout(() => ta.focus(), 30);
    btn.onclick = async () => {
      const body = ta.value.trim();
      if (body.length < 2) { ta.focus(); return; }
      btn.disabled = true; msg.className = 'fbMsg'; msg.textContent = T.sending;
      try {
        await rpc('submit_feedback', me.is_guest
          ? { p_source: place, p_body: body, p_guest_name: me.game_name, p_guest_token: guestToken() }
          : { p_source: place, p_body: body });
        ta.value = ''; msg.className = 'fbMsg ok'; msg.textContent = T.sent;
      } catch (e) { msg.className = 'fbMsg err'; msg.textContent = e.message || String(e); }
      btn.disabled = false;
    };
  }

  const readLine = (T, r) => r.read_at
    ? `<div class="fbRead">${esc(T.read)} · ${esc(when(r.read_at))}${r.reply ? `<q>${esc(T.reply)} ${esc(r.reply)}</q>` : ''}</div>`
    : `<div class="fbUnread">${esc(T.unread)}</div>`;

  async function renderMine() {
    const T = L(), v = box().querySelector('#fbView');
    v.innerHTML = `<p class="fbHint">${esc(T.loading)}</p>`;
    try {
      const rows = await rpc('my_feedback', me && me.is_guest ? { p_guest_token: guestToken() } : {});
      v.innerHTML = rows.length ? rows.map(r => `
        <div class="fbItem"><div class="fbHead"><span>${esc(T.places[r.source] || r.source)}</span><span>${esc(when(r.created_at))}</span></div>
          <div class="fbBody">${esc(r.body)}</div>${readLine(T, r)}</div>`).join('') : `<p class="fbHint">${esc(T.none)}</p>`;
    } catch (e) { v.innerHTML = `<p class="fbHint">${esc(T.fail)}${esc(e.message || e)}</p>`; }
  }

  async function renderInbox(v = box().querySelector('#fbView')) {
    const T = L();
    v.innerHTML = `<p class="fbHint">${esc(T.loading)}</p>`;
    let rows;
    try { rows = await rpc('admin_list_feedback', inboxFilter ? { p_source: inboxFilter } : {}); }
    catch (e) { v.innerHTML = `<p class="fbHint">${esc(T.fail)}${esc(e.message || e)}</p>`; return; }
    const unread = rows.filter(r => !r.read_at).length;
    v.innerHTML = `
      <select id="fbFilter"><option value="">${esc(T.all)}</option>${PLACES.map(p => `<option value="${p}" ${p === inboxFilter ? 'selected' : ''}>${esc(T.places[p])}</option>`).join('')}</select>
      <span class="fbHint"> ${esc(T.unreadN(unread))}</span>
      ${rows.length ? rows.map(r => `
        <div class="fbItem ${r.read_at ? '' : 'new'}" data-id="${r.id}">
          <div class="fbHead"><b>${esc(r.game_name)}</b><span>${esc(T.places[r.source] || r.source)}</span><span>${esc(when(r.created_at))}</span></div>
          <div class="fbBody">${esc(r.body)}</div>${readLine(T, r)}
          <textarea maxlength="300" placeholder="${esc(T.msgPh)}">${esc(r.reply || '')}</textarea>
          <div class="fbRow"><button class="btn small red" type="button" data-del>${esc(T.del)}</button>
            <button class="btn small ${r.read_at ? 'ghost' : 'green'}" type="button" data-ok>${esc(r.read_at ? T.save : T.markRead)}</button></div>
        </div>`).join('') : `<p class="fbHint">${esc(T.none)}</p>`}`;
    v.querySelector('#fbFilter').onchange = e => { inboxFilter = e.target.value || null; renderInbox(v); };
    v.querySelectorAll('.fbItem').forEach(it => {
      const id = +it.dataset.id;
      it.querySelector('[data-ok]').onclick = async () => {
        try { await rpc('admin_reply_feedback', { p_id: id, p_message: it.querySelector('textarea').value }); renderInbox(v); }
        catch (e) { alertIn(it, e); }
      };
      it.querySelector('[data-del]').onclick = async () => {
        const b = it.querySelector('[data-del]');
        if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = T.delAsk; return; }   // press twice to delete
        try { await rpc('admin_delete_feedback', { p_id: id }); renderInbox(v); } catch (e) { alertIn(it, e); }
      };
    });
  }
  function alertIn(el, e) { const p = document.createElement('p'); p.className = 'fbMsg err'; p.textContent = e.message || String(e); el.appendChild(p); }

  // leader: number of unread feedback (null for everyone else, or on error)
  async function unread() {
    try { const p = await window.VALP.getPlayer(); if (!p || p.role !== 'leader') return null; return await rpc('admin_unread_feedback', {}); }
    catch (e) { return null; }
  }

  // buttons: <button data-feedback="volley"> - label set here in the right language
  function label() { document.querySelectorAll('[data-feedback]').forEach(b => { if (!b.dataset.keepLabel) b.textContent = L().button; }); }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-feedback]');
    if (b) { e.preventDefault(); open(b.dataset.feedback); }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', label); else label();
  if (window.VALPLang) VALPLang.onChange(label);   // the 🌐 menu changes the button label too (lang.js loads first)
  return { open, close, unread, label, mountInbox, isOpen: () => !!(root && !root.hidden) };
})();
