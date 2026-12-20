// VALP Town - 📖 Guestbook (2026-12-20)
//   Everyone can read. Members write under their account name (with their character);
//   visitors type a nickname and get a 🧳 badge. 200 characters at most, one sticker per note.
//   Writers delete their own notes; the leader can delete any note.
//   Server side: supabase/guestbook.sql (guestbook_list / guestbook_write / guestbook_delete).
//   Until that SQL has been run, the page says so and stays read-only.
(() => {
  const T = (k, v) => VALPLang.t(k, v);
  VALPLang.add({
    en: {
      'gb.back': '⬅ Town', 'gb.arcade': '🕹️ Arcade', 'gb.title': 'Guestbook', 'gb.tagline': 'Leave a short hello for everyone in VALP Town',
      'gb.loading': 'Loading…', 'gb.empty': 'No notes yet. Be the first to say hello! 👋', 'gb.more': 'More ▼',
      'gb.nickLabel': 'Your nickname (2-16 letters)', 'gb.nickPh': 'e.g. Frog from #512',
      'gb.stickerLabel': 'Sticker', 'gb.bodyLabel': 'Message', 'gb.bodyPh': 'Hello VALP! …', 'gb.send': '✍️ Write',
      'gb.asMember': 'Writing as <b>{name}</b>', 'gb.asVisitor': 'Writing as a visitor 🧳 (members: <a href="login.html">log in</a> to use your name)',
      'gb.visitor': 'visitor', 'gb.del': '🗑️', 'gb.delAsk': 'Delete this note?', 'gb.deleted': 'Deleted.',
      'gb.sent': 'Thanks! Your note is up. 📖', 'gb.needBody': 'Write a message first.', 'gb.needNick': 'Nickname must be 2-16 letters.',
      'gb.tooFast': 'Slow down a little: one note every 30 seconds.', 'gb.daily': 'That is 5 notes today from this device. Come back tomorrow!',
      'gb.memberName': 'That name belongs to a member. Members, please log in; visitors, pick another nickname.',
      'gb.notReady': '<b>📖 The guestbook is almost ready.</b> You can look around, but writing opens after a leader finishes the server setup.',
      'gb.offline': '<b>Cannot reach the server.</b> Check your internet connection and reload.',
      'gb.now': 'just now', 'gb.min': '{n} min ago', 'gb.hour': '{n} h ago', 'gb.day': '{n} d ago',
      'gb.foot': 'Be kind. Notes are public. Leaders can remove notes, and you can delete your own.',
      'gb.emptyTitle': 'The guestbook is empty!', 'gb.firstBtn': '✍️ Write the first note', 'gb.retry': '🔄 Try again',
      'gb.sampleHead': 'This is how notes will look:', 'gb.sample': 'example',
      'gb.s1': 'Hello VALP! I am new here. See you at the pond 🐸', 'gb.s2': 'Merry Christmas everyone! 🎄'
    },
    ko: {
      'gb.back': '⬅ 마을', 'gb.arcade': '🕹️ 오락실', 'gb.title': '방명록', 'gb.tagline': '발프타운에 한마디 남겨 주세요',
      'gb.loading': '불러오는 중…', 'gb.empty': '아직 글이 없어요. 첫 인사를 남겨 주세요! 👋', 'gb.more': '더 보기 ▼',
      'gb.nickLabel': '닉네임 (2-16자)', 'gb.nickPh': '예: 512서버 개구리',
      'gb.stickerLabel': '스티커', 'gb.bodyLabel': '한마디', 'gb.bodyPh': '안녕 발프! …', 'gb.send': '✍️ 남기기',
      'gb.asMember': '<b>{name}</b> 이름으로 남겨요', 'gb.asVisitor': '방문자 🧳로 남겨요 (멤버는 <a href="login.html">로그인</a>하면 내 이름으로 남길 수 있어요)',
      'gb.visitor': '방문자', 'gb.del': '🗑️', 'gb.delAsk': '이 글을 지울까요?', 'gb.deleted': '지웠어요.',
      'gb.sent': '고마워요! 글이 올라갔어요. 📖', 'gb.needBody': '한마디를 먼저 적어 주세요.', 'gb.needNick': '닉네임은 2-16자로 적어 주세요.',
      'gb.tooFast': '조금만 천천히요: 30초에 한 번 남길 수 있어요.', 'gb.daily': '이 기기에서 오늘 5개를 남겼어요. 내일 또 와 주세요!',
      'gb.memberName': '멤버 이름이에요. 멤버라면 로그인해 주세요. 방문자라면 다른 닉네임을 골라 주세요.',
      'gb.notReady': '<b>📖 방명록 준비 중이에요.</b> 구경은 할 수 있고, 운영진이 서버 설정을 마치면 글쓰기가 열려요.',
      'gb.offline': '<b>서버에 연결할 수 없어요.</b> 인터넷 연결을 확인하고 새로고침해 주세요.',
      'gb.now': '방금', 'gb.min': '{n}분 전', 'gb.hour': '{n}시간 전', 'gb.day': '{n}일 전',
      'gb.foot': '서로 친절하게! 글은 모두에게 보여요. 운영진은 글을 지울 수 있고, 내 글은 내가 지울 수 있어요.',
      'gb.emptyTitle': '방명록이 비어 있어요!', 'gb.firstBtn': '✍️ 첫 글 남기기', 'gb.retry': '🔄 다시 연결하기',
      'gb.sampleHead': '글은 이렇게 보여요:', 'gb.sample': '예시',
      'gb.s1': '안녕 발프! 처음 왔어요. 연못에서 만나요 🐸', 'gb.s2': '모두 메리 크리스마스! 🎄'
    },
    // Tiếng Việt (no vi text = English)
    vi: {
      'gb.back': '⬅ Thị trấn', 'gb.arcade': '🕹️ Khu trò chơi', 'gb.title': 'Sổ lưu bút', 'gb.tagline': 'Để lại lời chào ngắn cho mọi người ở VALP Town',
      'gb.loading': 'Đang tải…', 'gb.empty': 'Chưa có lời nhắn nào. Hãy là người đầu tiên chào nhé! 👋', 'gb.more': 'Xem thêm ▼',
      'gb.nickLabel': 'Biệt danh của bạn (2-16 ký tự)', 'gb.nickPh': 'VD: Ếch từ #512', 'gb.stickerLabel': 'Nhãn dán',
      'gb.bodyLabel': 'Lời nhắn', 'gb.bodyPh': 'Xin chào VALP! …', 'gb.send': '✍️ Viết', 'gb.asMember': 'Viết với tên <b>{name}</b>',
      'gb.asVisitor': 'Viết với tư cách khách 🧳 (thành viên: <a href="login.html">đăng nhập</a> để dùng tên của mình)',
      'gb.visitor': 'khách', 'gb.del': '🗑️', 'gb.delAsk': 'Xóa lời nhắn này?', 'gb.deleted': 'Đã xóa.', 'gb.sent': 'Cảm ơn! Lời nhắn của bạn đã được đăng. 📖',
      'gb.needBody': 'Hãy viết lời nhắn trước.', 'gb.needNick': 'Biệt danh phải dài 2-16 ký tự.', 'gb.tooFast': 'Chậm lại một chút: mỗi 30 giây một lời nhắn.',
      'gb.daily': 'Máy này đã viết 5 lời nhắn hôm nay. Mai quay lại nhé!', 'gb.memberName': 'Tên này là của một thành viên. Thành viên hãy đăng nhập; khách hãy chọn biệt danh khác.',
      'gb.notReady': '<b>📖 Sổ lưu bút sắp sẵn sàng.</b> Bạn có thể xem quanh, nhưng chỉ viết được sau khi thủ lĩnh cài đặt xong máy chủ.',
      'gb.offline': '<b>Không kết nối được máy chủ.</b> Kiểm tra mạng rồi tải lại trang.', 'gb.now': 'vừa xong', 'gb.min': '{n} phút trước',
      'gb.hour': '{n} giờ trước', 'gb.day': '{n} ngày trước', 'gb.foot': 'Hãy tử tế nhé. Lời nhắn là công khai. Thủ lĩnh có thể gỡ lời nhắn, và bạn có thể xóa lời nhắn của mình.',
      'gb.emptyTitle': 'Sổ lưu bút còn trống!', 'gb.firstBtn': '✍️ Viết lời nhắn đầu tiên', 'gb.retry': '🔄 Thử lại', 'gb.sampleHead': 'Lời nhắn sẽ trông như thế này:',
      'gb.sample': 'ví dụ', 'gb.s1': 'Xin chào VALP! Mình mới đến. Hẹn gặp ở bờ ao nhé 🐸', 'gb.s2': 'Giáng sinh vui vẻ mọi người! 🎄'
    }
  });

  const STICKERS = ['👋', '❤️', '🐸', '🎉', '🌸', '⭐', '☕', '🎄'];
  const PAGE = 30, MAX = 200;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };

  // a random id kept on this device, so visitors can delete their own notes
  function token() {
    let t = store.get('valp_gb_token');
    if (!t || !/^[0-9a-f-]{36}$/.test(t)) {
      t = crypto.randomUUID ? crypto.randomUUID()
        : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (crypto.getRandomValues(new Uint8Array(1))[0] & 15).toString(16));
      store.set('valp_gb_token', t);
    }
    return t;
  }

  let me = null;            // member profile (role/game_name/sprite_url) or null for visitors
  let state = 'loading';    // loading | ready | notReady | offline
  let notes = [];
  let sticker = store.get('valp_gb_sticker');
  if (!STICKERS.includes(sticker)) sticker = STICKERS[0];
  let busy = false, hasMore = false, newId = null;

  const isMissing = msg => /Could not find the function|schema cache|does not exist|PGRST202|404/i.test(String(msg || ''));

  let msgTimer = 0;
  function toast(text) {
    const m = $('msg');
    m.textContent = text; m.hidden = false;
    clearTimeout(msgTimer); msgTimer = setTimeout(() => { m.hidden = true; }, 3200);
  }

  function ago(iso) {
    const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
    if (s < 60) return T('gb.now');
    if (s < 3600) return T('gb.min', { n: Math.floor(s / 60) });
    if (s < 86400) return T('gb.hour', { n: Math.floor(s / 3600) });
    if (s < 86400 * 14) return T('gb.day', { n: Math.floor(s / 86400) });
    return new Date(iso).toLocaleDateString(({ ko: 'ko-KR', vi: 'vi-VN' })[VALPLang.get()] || 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  // ---------- drawing ----------
  function drawNotice() {
    const n = $('notice');
    if (state === 'notReady') { n.innerHTML = T('gb.notReady'); n.hidden = false; }
    else if (state === 'offline') {
      n.innerHTML = T('gb.offline') + '<br><button class="btn gold" type="button" id="retryBtn">' + esc(T('gb.retry')) + '</button>';
      n.hidden = false;
      $('retryBtn').onclick = () => { state = 'loading'; drawAll(); load(false); };
    }
    else n.hidden = true;
  }

  function drawWriter() {
    const locked = state !== 'ready';
    $('write').classList.toggle('locked', locked);
    $('body').disabled = locked; $('nick').disabled = locked; $('send').disabled = locked || busy;
    $('stickers').querySelectorAll('button').forEach(b => { b.disabled = locked; b.classList.toggle('on', b.dataset.s === sticker); });
    if (me) {
      const pic = me.sprite_url ? window.VALP.sprite(me.sprite_url, 32, me.game_name) : '🙂';
      $('who').innerHTML = pic + '<span>' + T('gb.asMember', { name: esc(me.game_name) }) + '</span>';
      $('nickBox').hidden = true;
    } else {
      $('who').innerHTML = '<span>' + T('gb.asVisitor') + '</span>';
      $('nickBox').hidden = false;
    }
    count();
  }

  function count() {
    const n = [...$('body').value].length;
    const c = $('count');
    c.textContent = n + ' / ' + MAX;
    c.classList.toggle('over', n > MAX);
  }

  const wf = s => window.VALPFilter ? VALPFilter.clean(s) : s;   // 🙊 kid-safe word filter (js/word_filter.js)
  function noteHtml(n) {
    const pic = n.sprite_url && window.VALP ? window.VALP.sprite(n.sprite_url, 44, n.name) : esc(n.sticker);
    const canDel = state === 'ready' && (n.mine || (me && me.role === 'leader'));
    return '<div class="note' + (n.id === newId ? ' new' : '') + '" data-id="' + n.id + '">' +
      '<div class="pic">' + pic + '</div>' +
      '<div class="head"><b>' + esc(wf(n.name)) + '</b>' +
        (n.is_guest ? '<span class="badge">🧳 ' + esc(T('gb.visitor')) + '</span>' : '') +
        (n.sprite_url ? '<span class="stk">' + esc(n.sticker) + '</span>' : '') +
        '<span class="when" title="' + esc(new Date(n.created_at).toLocaleString()) + '">' + esc(ago(n.created_at)) + '</span></div>' +
      (canDel ? '<button class="del" type="button" data-del="' + n.id + '" aria-label="delete">' + T('gb.del') + '</button>' : '') +
      '<div class="body">' + esc(wf(n.body)) + '</div>' +
    '</div>';
  }

  function drawNotes() {
    const box = $('notes');
    if (state === 'loading') box.innerHTML = '<div class="loading">' + esc(T('gb.loading')) + '</div>';
    else if (!notes.length && state === 'ready') {
      box.innerHTML = '<div class="emptybox"><div class="big">📖</div><b>' + esc(T('gb.emptyTitle')) + '</b><p>' + esc(T('gb.empty')) + '</p>' +
        '<button class="btn gold" type="button" id="firstBtn">' + esc(T('gb.firstBtn')) + '</button></div>';
      $('firstBtn').onclick = () => { $('write').scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => $('body').focus(), 300); };
    }
    else if (!notes.length && state === 'notReady') {   // show what notes will look like, clearly marked as examples
      const ago2 = new Date(Date.now() - 4 * 60000).toISOString(), ago3 = new Date(Date.now() - 3 * 3600000).toISOString();
      const samples = [
        { id: -1, name: 'Fruckee', sprite_url: 'images/character/fruckee_pixel.png', sticker: '🐸', body: T('gb.s1'), created_at: ago2 },
        { id: -2, name: 'VALP 🎅', is_guest: true, sticker: '🎄', body: T('gb.s2'), created_at: ago3 }
      ];
      box.innerHTML = '<div class="samplehead">' + esc(T('gb.sampleHead')) + '</div>' +
        samples.map(n => noteHtml(n).replace('<div class="note', '<div data-label="' + esc(T('gb.sample')) + '" class="sample note')).join('');
    }
    else if (!notes.length) box.innerHTML = '';
    else box.innerHTML = notes.map(noteHtml).join('');
    newId = null;
    $('more').hidden = !hasMore;
  }

  function drawAll() { drawNotice(); drawWriter(); drawNotes(); }

  // stickers pop out of the button when a note is sent
  function burst(el, emo) {
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 12; i++) {
      const b = document.createElement('div'), a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 90;
      b.className = 'burst'; b.textContent = i % 3 ? emo : '✨';
      b.style.left = cx - 12 + 'px'; b.style.top = cy - 12 + 'px';
      b.style.setProperty('--dx', Math.cos(a) * d + 'px'); b.style.setProperty('--dy', Math.sin(a) * d - 30 + 'px');
      b.style.setProperty('--r', (Math.random() * 120 - 60) + 'deg');
      document.body.appendChild(b); setTimeout(() => b.remove(), 950);
    }
    if (navigator.vibrate) try { navigator.vibrate(20); } catch (e) { /* not allowed */ }
  }

  // ---------- server ----------
  async function load(more) {
    if (!window.VALP) { state = 'offline'; drawAll(); return; }
    const before = more && notes.length ? notes[notes.length - 1].id : null;
    try {
      const { data, error } = await window.VALP.sb.rpc('guestbook_list', { p_before: before, p_limit: PAGE, p_guest_token: token() });
      if (error) throw error;
      const rows = data || [];
      notes = more ? notes.concat(rows) : rows;
      hasMore = rows.length === PAGE;
      state = 'ready';
    } catch (e) {
      const m = (e && (e.message || e.code)) || '';
      state = isMissing(m) || (e && e.code === 'PGRST202') ? 'notReady' : 'offline';
      if (state === 'offline') console.warn('guestbook:', e);
    }
    drawAll();
  }

  function errorText(m) {
    if (/Too fast/i.test(m)) return T('gb.tooFast');
    if (/Daily limit/i.test(m)) return T('gb.daily');
    if (/belongs to a member/i.test(m)) return T('gb.memberName');
    if (/Nickname/i.test(m)) return T('gb.needNick');
    if (/write something/i.test(m)) return T('gb.needBody');
    return m;
  }

  async function send(ev) {
    ev.preventDefault();
    if (state !== 'ready' || busy) return;
    const body = $('body').value.trim();
    if (!body) { toast(T('gb.needBody')); $('body').focus(); return; }
    if ([...body].length > MAX) { toast(T('gb.needBody')); return; }
    const args = { p_body: wf(body), p_sticker: sticker };
    if (!me) {
      const nick = wf($('nick').value.trim().replace(/\s+/g, ' '));
      if ([...nick].length < 2 || [...nick].length > 16) { toast(T('gb.needNick')); $('nick').focus(); return; }
      store.set('valp_gb_nick', nick);
      args.p_guest_name = nick; args.p_guest_token = token();
    }
    busy = true; drawWriter();
    try {
      newId = await window.VALP.rpc('guestbook_write', args);
      $('body').value = ''; store.set('valp_gb_draft', '');
      burst($('send'), sticker);
      toast(T('gb.sent'));
      await load(false);
      window.scrollTo({ top: $('notes').offsetTop - 10, behavior: 'smooth' });
    } catch (e) {
      const m = (e && e.message) || '';
      if (isMissing(m)) { state = 'notReady'; drawAll(); } else toast(errorText(m));
    } finally { busy = false; drawWriter(); }
  }

  async function del(id) {
    if (!confirmDelete(id)) return;
    try {
      await window.VALP.rpc('guestbook_delete', { p_id: id, p_guest_token: token() });
      notes = notes.filter(n => n.id !== id);
      drawNotes(); toast(T('gb.deleted'));
    } catch (e) { toast(errorText((e && e.message) || '')); }
  }

  // two taps instead of a blocking confirm(): first tap arms the button, second tap deletes
  let armed = null;
  function confirmDelete(id) {
    if (armed === id) { armed = null; return true; }
    armed = id;
    const b = document.querySelector('[data-del="' + id + '"]');
    if (b) b.textContent = T('gb.delAsk');
    setTimeout(() => { if (armed === id) { armed = null; const x = document.querySelector('[data-del="' + id + '"]'); if (x) x.textContent = T('gb.del'); } }, 4000);
    return false;
  }

  // ---------- start ----------
  $('stickers').innerHTML = STICKERS.map(s => '<button type="button" data-s="' + s + '" aria-label="' + s + '">' + s + '</button>').join('');
  $('stickers').addEventListener('click', e => {
    const b = e.target.closest('button[data-s]'); if (!b) return;
    sticker = b.dataset.s; store.set('valp_gb_sticker', sticker); drawWriter();
  });
  $('body').value = store.get('valp_gb_draft') || '';
  $('body').addEventListener('input', () => { count(); store.set('valp_gb_draft', $('body').value); });
  $('body').addEventListener('keydown', e => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $('write').requestSubmit ? $('write').requestSubmit() : send(e); }
  });
  $('write').addEventListener('submit', send);
  $('more').addEventListener('click', () => load(true));
  $('notes').addEventListener('click', e => { const b = e.target.closest('[data-del]'); if (b) del(+b.dataset.del); });
  VALPLang.onChange(() => drawAll());

  (async () => {
    const guest = window.VALP && window.VALP.getGuestProfile ? window.VALP.getGuestProfile() : null;
    $('nick').value = store.get('valp_gb_nick') || (guest ? guest.game_name : '');
    drawAll();
    if (window.VALP) { try { me = await window.VALP.getProfile(); } catch (e) { me = null; } }
    await load(false);
  })();
  setInterval(() => { if (state === 'ready' && !document.hidden) drawNotes(); }, 60000);   // refresh "5 min ago" labels
})();
