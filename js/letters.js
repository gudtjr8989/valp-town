// VALP Town - 💌 Letters between members (2026-12-20)
//   Members write a short letter (300 characters) to another member. It lands in that member's
//   mailbox next to their house in town (js/town_letters.js puts up the flag).
//   Tabs: Inbox / Write / Sent / Blocked. Open a letter to read it (marks it read), then Reply, Delete,
//   🚩 Report (goes to the leader, who sees only that letter) or 🚫 Block (their letters stop arriving).
//   Link straight to writing: letters.html?to=<name>. Visitors can only look (they have no account to mail to).
//   Server side: supabase/letters.sql. Until it has been run, the page says "almost ready".
//   Safety: every text from the server goes through esc() before it is put in HTML.
(() => {
  const T = (k, v) => VALPLang.t(k, v);
  VALPLang.add({
    en: {
      'lt.back': '⬅ Town', 'lt.title': 'Letters', 'lt.tagline': 'Send a short letter to a VALP friend. It arrives in their mailbox.',
      'lt.loading': 'Loading…', 'lt.tab.inbox': '📬 Inbox', 'lt.tab.write': '✍️ Write', 'lt.tab.sent': '📤 Sent', 'lt.tab.blocked': '🚫 Blocked',
      'lt.emptyIn': 'Your mailbox is empty.<br>Why not write to a friend first?', 'lt.emptySent': 'You have not sent any letters yet.',
      'lt.emptyBlocked': 'You have not blocked anyone. 👍', 'lt.writeBtn': '✍️ Write a letter', 'lt.more': 'More ▼',
      'lt.new': 'NEW', 'lt.read': '✓ read', 'lt.unread': 'not read yet',
      'lt.to': 'To: <b>{name}</b>', 'lt.from': 'From: <b>{name}</b>', 'lt.dear': 'Dear <b>{name}</b>,',
      'lt.reply': '↩️ Reply', 'lt.del': '🗑️ Delete', 'lt.delAsk': 'Tap again to delete', 'lt.report': '🚩 Report', 'lt.block': '🚫 Block',
      'lt.backList': '⬅ Back', 'lt.deleted': 'Deleted.',
      'lt.pickWho': 'Who is it for?', 'lt.search': 'Search a name…', 'lt.change': 'Change', 'lt.paper': 'Letter paper',
      'lt.bodyPh': 'Write your letter here…', 'lt.send': '💌 Send', 'lt.sent': 'Sent! It is flying to {name}\'s mailbox. 💌',
      'lt.needWho': 'Pick who the letter is for.', 'lt.needBody': 'Write something first.', 'lt.tooLong': 'Too long: 300 characters at most.',
      'lt.tooFast': 'One letter every 20 seconds. Take a breath! 🙂', 'lt.daily': 'That is 10 letters today. Your pen needs a rest until tomorrow!',
      'lt.dailyOne': 'You sent 3 letters to this person today. Try again tomorrow!', 'lt.noMember': 'There is no member with that name.',
      'lt.self': 'You cannot send a letter to yourself.', 'lt.noPeople': 'Nobody found.',
      'lt.reportTitle': '🚩 Report this letter', 'lt.reportInfo': 'The letter leaves your mailbox and a leader looks at it. Only this letter is shown to the leader.',
      'lt.r1': 'Mean or rude words', 'lt.r2': 'Scary or makes me uncomfortable', 'lt.r3': 'Spam or ads', 'lt.r4': 'Something else',
      'lt.alsoBlock': 'Also block {name}', 'lt.reportSend': '🚩 Report', 'lt.cancel': 'Cancel', 'lt.reported': 'Reported. Thank you for telling us. 🙏',
      'lt.blockAsk': 'Block {name}? Their letters will stop arriving (they are not told). You can unblock any time.',
      'lt.blocked': '{name} is blocked.', 'lt.unblock': 'Unblock', 'lt.unblocked': '{name} is unblocked.',
      'lt.blockedNote': 'Letters from these people do not reach your mailbox.',
      'lt.guest': '<b>💌 Letters are for VALP members.</b> Visitors cannot send or get letters. Members: <a href="login.html">log in</a> to open your mailbox.',
      'lt.notReady': '<b>💌 Letters are almost ready.</b> A leader needs to finish the server setup first. Please check back soon!',
      'lt.offline': '<b>Cannot reach the server.</b> Check your internet connection.', 'lt.retry': '🔄 Try again',
      'lt.now': 'just now', 'lt.min': '{n} min ago', 'lt.hour': '{n} h ago', 'lt.day': '{n} d ago',
      'lt.arrived': '💌 A new letter from {name}!', 'lt.arrivedN': '💌 {n} new letters arrived!',
      'lt.foot': 'Letters are private between two people. Up to 10 letters a day. If a letter is mean or scary, press 🚩 Report: a leader will look at that letter only.'
    },
    ko: {
      'lt.back': '⬅ 마을', 'lt.title': '편지', 'lt.tagline': '발프 친구에게 짧은 편지를 보내요. 친구 집 우편함에 도착해요.',
      'lt.loading': '불러오는 중…', 'lt.tab.inbox': '📬 받은 편지', 'lt.tab.write': '✍️ 쓰기', 'lt.tab.sent': '📤 보낸 편지', 'lt.tab.blocked': '🚫 차단',
      'lt.emptyIn': '우편함이 비어 있어요.<br>먼저 친구에게 편지를 써 볼까요?', 'lt.emptySent': '아직 보낸 편지가 없어요.',
      'lt.emptyBlocked': '차단한 사람이 없어요. 👍', 'lt.writeBtn': '✍️ 편지 쓰기', 'lt.more': '더 보기 ▼',
      'lt.new': '새 편지', 'lt.read': '✓ 읽음', 'lt.unread': '아직 안 읽음',
      'lt.to': '받는 사람: <b>{name}</b>', 'lt.from': '보낸 사람: <b>{name}</b>', 'lt.dear': '<b>{name}</b>에게,',
      'lt.reply': '↩️ 답장', 'lt.del': '🗑️ 지우기', 'lt.delAsk': '한 번 더 누르면 지워요', 'lt.report': '🚩 신고', 'lt.block': '🚫 차단',
      'lt.backList': '⬅ 목록', 'lt.deleted': '지웠어요.',
      'lt.pickWho': '누구에게 보낼까요?', 'lt.search': '이름 검색…', 'lt.change': '바꾸기', 'lt.paper': '편지지',
      'lt.bodyPh': '여기에 편지를 써 주세요…', 'lt.send': '💌 보내기', 'lt.sent': '보냈어요! {name}의 우편함으로 날아가는 중이에요. 💌',
      'lt.needWho': '받는 사람을 골라 주세요.', 'lt.needBody': '내용을 먼저 써 주세요.', 'lt.tooLong': '너무 길어요: 300자까지 쓸 수 있어요.',
      'lt.tooFast': '편지는 20초에 한 통씩 보낼 수 있어요. 잠깐 쉬어요! 🙂', 'lt.daily': '오늘 10통을 보냈어요. 펜도 내일까지 쉬어야 해요!',
      'lt.dailyOne': '오늘 이 친구에게 3통을 보냈어요. 내일 또 보내 주세요!', 'lt.noMember': '그 이름의 멤버가 없어요.',
      'lt.self': '나에게는 편지를 보낼 수 없어요.', 'lt.noPeople': '찾는 사람이 없어요.',
      'lt.reportTitle': '🚩 이 편지 신고하기', 'lt.reportInfo': '편지는 내 우편함에서 사라지고 운영진이 확인해요. 운영진에게는 이 편지 한 통만 보여요.',
      'lt.r1': '나쁜 말이나 무례한 말', 'lt.r2': '무섭거나 불편해요', 'lt.r3': '스팸이나 광고', 'lt.r4': '기타',
      'lt.alsoBlock': '{name} 차단도 하기', 'lt.reportSend': '🚩 신고하기', 'lt.cancel': '취소', 'lt.reported': '신고했어요. 알려 줘서 고마워요. 🙏',
      'lt.blockAsk': '{name}을(를) 차단할까요? 그 사람의 편지가 더는 오지 않아요 (상대는 몰라요). 언제든 풀 수 있어요.',
      'lt.blocked': '{name}을(를) 차단했어요.', 'lt.unblock': '차단 풀기', 'lt.unblocked': '{name} 차단을 풀었어요.',
      'lt.blockedNote': '이 사람들의 편지는 내 우편함에 오지 않아요.',
      'lt.guest': '<b>💌 편지는 발프 멤버 전용이에요.</b> 방문자는 편지를 주고받을 수 없어요. 멤버라면 <a href="login.html">로그인</a>해서 우편함을 열어 보세요.',
      'lt.notReady': '<b>💌 편지 기능 준비 중이에요.</b> 운영진이 서버 설정을 마치면 열려요. 조금만 기다려 주세요!',
      'lt.offline': '<b>서버에 연결할 수 없어요.</b> 인터넷 연결을 확인해 주세요.', 'lt.retry': '🔄 다시 연결하기',
      'lt.now': '방금', 'lt.min': '{n}분 전', 'lt.hour': '{n}시간 전', 'lt.day': '{n}일 전',
      'lt.arrived': '💌 {name}에게서 새 편지가 왔어요!', 'lt.arrivedN': '💌 새 편지 {n}통이 왔어요!',
      'lt.foot': '편지는 두 사람만 볼 수 있어요. 하루 10통까지 보낼 수 있어요. 나쁜 말이나 무서운 편지는 🚩 신고를 눌러 주세요. 운영진은 그 편지 한 통만 봐요.'
    },
    vi: {
      'lt.back': '⬅ Thị trấn', 'lt.title': 'Thư', 'lt.tagline': 'Gửi một lá thư ngắn cho bạn VALP. Thư sẽ tới hộp thư nhà bạn ấy.',
      'lt.loading': 'Đang tải…', 'lt.tab.inbox': '📬 Hộp thư', 'lt.tab.write': '✍️ Viết', 'lt.tab.sent': '📤 Đã gửi', 'lt.tab.blocked': '🚫 Đã chặn',
      'lt.emptyIn': 'Hộp thư đang trống.<br>Hay là viết thư cho một người bạn trước?', 'lt.emptySent': 'Bạn chưa gửi lá thư nào.',
      'lt.emptyBlocked': 'Bạn chưa chặn ai. 👍', 'lt.writeBtn': '✍️ Viết thư', 'lt.more': 'Xem thêm ▼',
      'lt.new': 'MỚI', 'lt.read': '✓ đã đọc', 'lt.unread': 'chưa đọc',
      'lt.to': 'Gửi: <b>{name}</b>', 'lt.from': 'Từ: <b>{name}</b>', 'lt.dear': 'Gửi <b>{name}</b> thân mến,',
      'lt.reply': '↩️ Trả lời', 'lt.del': '🗑️ Xóa', 'lt.delAsk': 'Bấm lần nữa để xóa', 'lt.report': '🚩 Báo cáo', 'lt.block': '🚫 Chặn',
      'lt.backList': '⬅ Quay lại', 'lt.deleted': 'Đã xóa.',
      'lt.pickWho': 'Gửi cho ai?', 'lt.search': 'Tìm tên…', 'lt.change': 'Đổi', 'lt.paper': 'Giấy viết thư',
      'lt.bodyPh': 'Viết thư ở đây…', 'lt.send': '💌 Gửi', 'lt.sent': 'Đã gửi! Thư đang bay tới hộp thư của {name}. 💌',
      'lt.needWho': 'Hãy chọn người nhận.', 'lt.needBody': 'Hãy viết gì đó trước.', 'lt.tooLong': 'Dài quá: tối đa 300 ký tự.',
      'lt.tooFast': 'Mỗi 20 giây một lá thư. Nghỉ chút nhé! 🙂', 'lt.daily': 'Hôm nay bạn đã gửi 10 lá thư. Cây bút cần nghỉ tới mai!',
      'lt.dailyOne': 'Hôm nay bạn đã gửi 3 lá thư cho người này. Mai gửi tiếp nhé!', 'lt.noMember': 'Không có thành viên tên này.',
      'lt.self': 'Bạn không thể gửi thư cho chính mình.', 'lt.noPeople': 'Không tìm thấy ai.',
      'lt.reportTitle': '🚩 Báo cáo lá thư này', 'lt.reportInfo': 'Lá thư sẽ rời hộp thư của bạn và thủ lĩnh sẽ xem. Thủ lĩnh chỉ thấy đúng lá thư này.',
      'lt.r1': 'Lời lẽ xấu hoặc thô lỗ', 'lt.r2': 'Đáng sợ hoặc làm mình khó chịu', 'lt.r3': 'Thư rác hoặc quảng cáo', 'lt.r4': 'Lý do khác',
      'lt.alsoBlock': 'Chặn luôn {name}', 'lt.reportSend': '🚩 Báo cáo', 'lt.cancel': 'Hủy', 'lt.reported': 'Đã báo cáo. Cảm ơn bạn đã cho biết. 🙏',
      'lt.blockAsk': 'Chặn {name}? Thư của người này sẽ không tới nữa (họ không được báo). Bạn có thể bỏ chặn bất cứ lúc nào.',
      'lt.blocked': 'Đã chặn {name}.', 'lt.unblock': 'Bỏ chặn', 'lt.unblocked': 'Đã bỏ chặn {name}.',
      'lt.blockedNote': 'Thư từ những người này không tới hộp thư của bạn.',
      'lt.guest': '<b>💌 Thư dành cho thành viên VALP.</b> Khách không gửi hay nhận thư được. Thành viên: <a href="login.html">đăng nhập</a> để mở hộp thư.',
      'lt.notReady': '<b>💌 Tính năng thư sắp sẵn sàng.</b> Thủ lĩnh cần cài đặt máy chủ trước. Quay lại sau nhé!',
      'lt.offline': '<b>Không kết nối được máy chủ.</b> Hãy kiểm tra mạng.', 'lt.retry': '🔄 Thử lại',
      'lt.now': 'vừa xong', 'lt.min': '{n} phút trước', 'lt.hour': '{n} giờ trước', 'lt.day': '{n} ngày trước',
      'lt.arrived': '💌 Thư mới từ {name}!', 'lt.arrivedN': '💌 Có {n} thư mới!',
      'lt.foot': 'Thư là riêng tư giữa hai người. Tối đa 10 lá mỗi ngày. Nếu thư có lời xấu hoặc đáng sợ, bấm 🚩 Báo cáo: thủ lĩnh chỉ xem đúng lá thư đó.'
    }
  });

  const MAX = 300;
  const PAPERS = { plain: '📜', heart: '💗', frog: '🐸', snow: '❄️', star: '⭐' };
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const isMissing = m => /Could not find the function|schema cache|does not exist|PGRST202/i.test(String(m || ''));
  const pic = (url, name, size) => url && window.VALP ? window.VALP.sprite(url, size, name) : '<span>✉️</span>';
  const paperOk = p => Object.prototype.hasOwnProperty.call(PAPERS, p) ? p : 'plain';

  let me = null;
  let state = 'loading';          // loading | guest | notReady | offline | ready
  let tab = 'inbox';
  let inbox = [], sent = [], blocked = [], people = null;
  let moreIn = false, moreSent = false;
  let openLetter = null;          // { box: 'in'|'sent', l }
  const wf = s => window.VALPFilter ? VALPFilter.clean(s) : s;   // 🙊 kid-safe word filter (js/word_filter.js)
  const draft = { to: '', body: store.get('valp_lt_draft') || '', paper: paperOk(store.get('valp_lt_paper')) };
  let busy = false;

  let msgTimer = 0;
  function toast(text) {
    const m = $('msg'); m.textContent = text; m.hidden = false;
    clearTimeout(msgTimer); msgTimer = setTimeout(() => { m.hidden = true; }, 3400);
  }
  function ago(iso) {
    const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
    if (s < 60) return T('lt.now');
    if (s < 3600) return T('lt.min', { n: Math.floor(s / 60) });
    if (s < 86400) return T('lt.hour', { n: Math.floor(s / 3600) });
    if (s < 86400 * 14) return T('lt.day', { n: Math.floor(s / 86400) });
    return new Date(iso).toLocaleDateString(({ ko: 'ko-KR', vi: 'vi-VN' })[VALPLang.get()] || 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }
  const fullDate = iso => new Date(iso).toLocaleString(({ ko: 'ko-KR', vi: 'vi-VN' })[VALPLang.get()] || 'en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  const unread = () => inbox.filter(l => !l.read_at).length;

  // ---------- drawing ----------
  function drawNotice() {
    const n = $('notice');
    const html = { guest: T('lt.guest'), notReady: T('lt.notReady'), offline: T('lt.offline') }[state];
    if (!html) { n.hidden = true; return; }
    n.innerHTML = html + (state === 'offline' ? '<br><button class="btn gold" type="button" id="retryBtn">' + esc(T('lt.retry')) + '</button>' : '');
    n.hidden = false;
    if ($('retryBtn')) $('retryBtn').onclick = () => { state = 'loading'; drawAll(); start(); };
  }
  function drawTabs() {
    const box = $('tabs');
    box.hidden = state !== 'ready';
    box.querySelectorAll('button').forEach(b => {
      const k = b.dataset.tab, u = k === 'inbox' ? unread() : 0;
      b.innerHTML = esc(T('lt.tab.' + k)) + (u ? '<span class="dot">' + u + '</span>' : '');
      b.classList.toggle('on', k === tab);
    });
  }
  function envHtml(l, box) {
    const name = box === 'in' ? l.from_name : l.to_name;
    const isNew = box === 'in' && !l.read_at;
    const meta = box === 'sent' ? (l.is_read ? T('lt.read') : T('lt.unread')) : '';
    return '<button type="button" class="env' + (isNew ? ' unread' : '') + '" data-open="' + box + ':' + (+l.id) + '">' +
      '<div class="pic">' + pic(l.sprite_url, name, 44) + '</div>' +
      '<div class="who">' + (box === 'in' ? '' : '→ ') + '<b>' + esc(name) + '</b> <span class="seal">' + PAPERS[paperOk(l.paper)] + '</span>' +
        (isNew ? '<span class="new">' + esc(T('lt.new')) + '</span>' : '') + '</div>' +
      '<div class="meta">' + esc(ago(l.created_at)) + (meta ? '<br>' + esc(meta) : '') + '</div>' +
      '<div class="prev">' + (isNew ? '✉️ …' : esc(wf(l.body).replace(/\s+/g, ' '))) + '</div>' +
    '</button>';
  }
  function drawLetter() {
    const { box, l } = openLetter;
    const other = box === 'in' ? l.from_name : l.to_name;
    const p = paperOk(l.paper);
    $('view').innerHTML =
      '<div class="paper open ' + p + '"><span class="deco">' + PAPERS[p] + '</span>' +
        '<div class="to">' + (box === 'in' ? T('lt.dear', { name: esc(me.game_name) }) : T('lt.to', { name: esc(other) })) + '</div>' +
        '<div class="text">' + esc(wf(l.body)) + '</div>' +
        (box === 'in' ? '<div class="from">' + T('lt.from', { name: esc(other) }) + '</div>' : '') +
        '<div class="date">' + esc(fullDate(l.created_at)) + (box === 'sent' ? ' · ' + esc(l.is_read ? T('lt.read') : T('lt.unread')) : '') + '</div>' +
      '</div>' +
      '<div class="actions">' +
        '<button class="btn ghost" type="button" id="aBack">' + esc(T('lt.backList')) + '</button>' +
        (box === 'in' ? '<button class="btn gold" type="button" id="aReply">' + esc(T('lt.reply')) + '</button>' : '') +
        '<button class="btn" type="button" id="aDel">' + esc(T('lt.del')) + '</button>' +
        (box === 'in' ? '<button class="btn warn" type="button" id="aReport">' + esc(T('lt.report')) + '</button>' +
                        '<button class="btn warn" type="button" id="aBlock">' + esc(T('lt.block')) + '</button>' : '') +
      '</div>';
    $('aBack').onclick = () => { openLetter = null; drawView(); };
    if ($('aReply')) $('aReply').onclick = () => { openLetter = null; draft.to = other; tab = 'write'; drawAll(); setTimeout(() => $('body') && $('body').focus(), 50); };
    $('aDel').onclick = e => delLetter(box, l, e.currentTarget);
    if ($('aReport')) $('aReport').onclick = () => reportSheet(l);
    if ($('aBlock')) $('aBlock').onclick = () => blockSheet(other);
  }
  function drawList(rows, box, more, emptyHtml) {
    if (!rows.length) { $('view').innerHTML = '<div class="empty">' + emptyHtml + '</div>'; return; }
    $('view').innerHTML = '<div class="list">' + rows.map(l => envHtml(l, box)).join('') + '</div>' +
      (more ? '<button class="btn ghost" type="button" id="more">' + esc(T('lt.more')) + '</button>' : '');
    if ($('more')) $('more').onclick = () => (box === 'in' ? loadInbox(true) : loadSent(true));
  }
  function drawWrite() {
    const pp = people || [];
    const q = ($('who') && $('who').value || '').trim().toLowerCase();
    const chosen = draft.to && pp.find(x => x.game_name.toLowerCase() === draft.to.toLowerCase());
    $('view').innerHTML =
      '<span class="label">' + esc(T('lt.pickWho')) + '</span>' +
      (draft.to
        ? '<div class="chosen">' + pic(chosen && chosen.sprite_url, draft.to, 32) + '<span>' + T('lt.to', { name: esc(draft.to) }) + '</span>' +
          '<button class="btn ghost" type="button" id="wChange">' + esc(T('lt.change')) + '</button></div>'
        : '<input class="search" id="who" autocomplete="off" maxlength="24" placeholder="' + esc(T('lt.search')) + '">' +
          '<div class="people" id="people" style="margin-top:8px"></div>') +
      '<span class="label">' + esc(T('lt.paper')) + '</span>' +
      '<div class="papers" id="papers">' + Object.keys(PAPERS).map(k => '<button type="button" class="paper ' + k + '" data-p="' + k + '" aria-label="' + k + '" style="line-height:1;padding:0;box-shadow:none">' + PAPERS[k] + '</button>').join('') + '</div>' +
      '<div class="paper ' + draft.paper + '" id="wPaper" style="margin-top:12px"><span class="deco">' + PAPERS[draft.paper] + '</span>' +
        '<div class="to">' + (draft.to ? T('lt.dear', { name: esc(draft.to) }) : '&nbsp;') + '</div>' +
        '<textarea id="body" maxlength="' + (MAX + 20) + '" placeholder="' + esc(T('lt.bodyPh')) + '"></textarea>' +
        '<div class="from">' + T('lt.from', { name: esc(me.game_name) }) + '</div></div>' +
      '<div class="row"><span class="count" id="count"></span><button class="btn gold" type="button" id="wSend">' + esc(T('lt.send')) + '</button></div>';
    $('body').value = draft.body;
    $('body').addEventListener('input', () => { draft.body = $('body').value; store.set('valp_lt_draft', draft.body); count(); });
    $('body').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } });
    $('papers').querySelectorAll('button').forEach(b => {
      b.classList.toggle('on', b.dataset.p === draft.paper);
      b.onclick = () => { draft.paper = b.dataset.p; store.set('valp_lt_paper', draft.paper); const v = $('body').value; drawWrite(); $('body').value = v; };
    });
    $('wSend').onclick = send;
    if ($('wChange')) $('wChange').onclick = () => { draft.to = ''; drawWrite(); $('who').focus(); };
    if ($('who')) {
      $('who').value = q;
      $('who').addEventListener('input', drawPeople);
      $('who').addEventListener('keydown', e => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const first = $('people').querySelector('button[data-name]');
        if (first) { draft.to = first.dataset.name; drawWrite(); }
      });
      drawPeople();
    }
    count();
  }
  function drawPeople() {
    const box = $('people'); if (!box) return;
    if (!people) { box.innerHTML = '<div class="loading">' + esc(T('lt.loading')) + '</div>'; return; }
    const q = $('who').value.trim().toLowerCase();
    const list = people.filter(x => !q || x.game_name.toLowerCase().includes(q)).slice(0, 60);
    box.innerHTML = list.length ? list.map(x => '<button type="button" data-name="' + esc(x.game_name) + '">' + pic(x.sprite_url, x.game_name, 32) + '<span>' + esc(x.game_name) + '</span></button>').join('')
      : '<div class="loading">' + esc(T('lt.noPeople')) + '</div>';
    box.querySelectorAll('button[data-name]').forEach(b => { b.onclick = () => { draft.to = b.dataset.name; drawWrite(); setTimeout(() => $('body').focus(), 30); }; });
  }
  function count() {
    const c = $('count'); if (!c) return;
    const n = [...$('body').value].length;
    c.textContent = n + ' / ' + MAX; c.classList.toggle('over', n > MAX);
  }
  function drawBlocked() {
    if (!blocked.length) { $('view').innerHTML = '<div class="empty">' + esc(T('lt.emptyBlocked')) + '</div>'; return; }
    $('view').innerHTML = '<p class="foot" style="margin-top:0">' + esc(T('lt.blockedNote')) + '</p><div class="list">' +
      blocked.map(b => '<div class="blk">' + pic(b.sprite_url, b.name, 32) + '<b>' + esc(b.name) + '</b><button class="btn ghost" type="button" data-unblock="' + esc(b.name) + '">' + esc(T('lt.unblock')) + '</button></div>').join('') + '</div>';
    $('view').querySelectorAll('[data-unblock]').forEach(b => { b.onclick = () => setBlock(b.dataset.unblock, false); });
  }
  function drawView() {
    if (state === 'loading') { $('view').innerHTML = '<div class="loading">' + esc(T('lt.loading')) + '</div>'; return; }
    if (state !== 'ready') { $('view').innerHTML = '<div class="empty"><div class="big">💌</div></div>'; return; }
    if (openLetter) return drawLetter();
    if (tab === 'inbox') drawList(inbox, 'in', moreIn, '<div class="big">📭</div>' + T('lt.emptyIn') + '<br><button class="btn gold" type="button" data-go="write">' + esc(T('lt.writeBtn')) + '</button>');
    else if (tab === 'sent') drawList(sent, 'sent', moreSent, '<div class="big">📤</div>' + esc(T('lt.emptySent')) + '<br><button class="btn gold" type="button" data-go="write">' + esc(T('lt.writeBtn')) + '</button>');
    else if (tab === 'write') drawWrite();
    else drawBlocked();
  }
  function drawAll() { drawNotice(); drawTabs(); drawView(); }

  // ---------- actions ----------
  async function rpc(name, args) { return window.VALP.rpc(name, args || {}); }
  async function loadInbox(more) {
    const rows = await rpc('letters_inbox', { p_before: more && inbox.length ? inbox[inbox.length - 1].id : null }) || [];
    inbox = more ? inbox.concat(rows) : rows; moreIn = rows.length === 30;
    if (more) drawAll();
  }
  async function loadSent(more) {
    const rows = await rpc('letters_sent', { p_before: more && sent.length ? sent[sent.length - 1].id : null }) || [];
    sent = more ? sent.concat(rows) : rows; moreSent = rows.length === 30;
    if (more) drawAll();
  }
  async function loadBlocked() { blocked = await rpc('letters_blocked') || []; }
  async function loadPeople() {
    try {
      const rows = await rpc('get_residents') || [];
      people = rows.filter(r => r && r.game_name && r.game_name.toLowerCase() !== me.game_name.toLowerCase())
        .sort((a, b) => a.game_name.localeCompare(b.game_name));
    } catch (e) { people = []; }
    if (tab === 'write' && !openLetter) drawPeople();
  }

  async function open(box, id) {
    const l = (box === 'in' ? inbox : sent).find(x => x.id === id); if (!l) return;
    openLetter = { box, l }; drawView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (box === 'in' && !l.read_at) {
      l.read_at = new Date().toISOString(); drawTabs();
      try { await rpc('letters_read', { p_id: id }); } catch (e) { /* shown as read anyway */ }
    }
  }

  let armed = 0;
  async function delLetter(box, l, btn) {
    if (armed !== l.id) {
      armed = l.id; btn.textContent = T('lt.delAsk');
      setTimeout(() => { if (armed === l.id) { armed = 0; if (btn.isConnected) btn.textContent = T('lt.del'); } }, 4000);
      return;
    }
    armed = 0;
    try {
      await rpc('letters_delete', { p_id: l.id });
      if (box === 'in') inbox = inbox.filter(x => x.id !== l.id); else sent = sent.filter(x => x.id !== l.id);
      openLetter = null; drawAll(); toast(T('lt.deleted'));
    } catch (e) { toast(errText(e)); }
  }

  function sheet(html) {
    const d = document.createElement('div'); d.className = 'sheet';
    d.innerHTML = '<div class="box" role="dialog" aria-modal="true">' + html + '</div>';
    d.addEventListener('click', e => { if (e.target === d) d.remove(); });
    document.body.appendChild(d);
    return d;
  }
  function reportSheet(l) {
    const d = sheet('<h3>' + esc(T('lt.reportTitle')) + '</h3><p class="foot" style="margin:0 0 10px">' + esc(T('lt.reportInfo')) + '</p>' +
      '<div class="reasons">' + ['r1', 'r2', 'r3', 'r4'].map((r, i) => '<label><input type="radio" name="rr" value="' + r + '"' + (i ? '' : ' checked') + '> ' + esc(T('lt.' + r)) + '</label>').join('') +
      '<input type="text" id="rOther" maxlength="80" hidden>' +
      '<label><input type="checkbox" id="rBlock" checked> ' + esc(T('lt.alsoBlock', { name: l.from_name })) + '</label></div>' +
      '<div class="actions"><button class="btn ghost" type="button" data-x>' + esc(T('lt.cancel')) + '</button><button class="btn warn" type="button" data-ok>' + esc(T('lt.reportSend')) + '</button></div>');
    d.querySelectorAll('input[name=rr]').forEach(r => { r.onchange = () => { d.querySelector('#rOther').hidden = r.value !== 'r4' || !r.checked; }; });
    d.querySelector('[data-x]').onclick = () => d.remove();
    d.querySelector('[data-ok]').onclick = async e => {
      e.currentTarget.disabled = true;
      const r = d.querySelector('input[name=rr]:checked').value;
      const reason = ({ r1: 'rude', r2: 'scary', r3: 'spam' })[r] || ('other: ' + d.querySelector('#rOther').value.trim()).slice(0, 100);
      const alsoBlock = d.querySelector('#rBlock').checked;
      try {
        await rpc('letters_report', { p_id: l.id, p_reason: reason });
        if (alsoBlock) { try { await rpc('letters_block', { p_name: l.from_name, p_on: true }); await loadBlocked(); } catch (e2) { /* report still went through */ } }
        inbox = inbox.filter(x => x.id !== l.id && !(alsoBlock && x.from_name === l.from_name));
        d.remove(); openLetter = null; drawAll(); toast(T('lt.reported'));
      } catch (err) { d.remove(); toast(errText(err)); }
    };
  }
  function blockSheet(name) {
    const d = sheet('<h3>' + esc(T('lt.block')) + '</h3><p style="font-size:14px;line-height:1.6">' + esc(T('lt.blockAsk', { name })) + '</p>' +
      '<div class="actions"><button class="btn ghost" type="button" data-x>' + esc(T('lt.cancel')) + '</button><button class="btn warn" type="button" data-ok>' + esc(T('lt.block')) + '</button></div>');
    d.querySelector('[data-x]').onclick = () => d.remove();
    d.querySelector('[data-ok]').onclick = async () => { d.remove(); await setBlock(name, true); };
  }
  async function setBlock(name, on) {
    try {
      await rpc('letters_block', { p_name: name, p_on: on });
      await loadBlocked();
      if (on) { inbox = inbox.filter(x => x.from_name !== name); openLetter = null; }
      else await loadInbox(false);
      drawAll(); toast(T(on ? 'lt.blocked' : 'lt.unblocked', { name }));
    } catch (e) { toast(errText(e)); }
  }

  function errText(e) {
    const m = String((e && e.message) || e || '');
    if (isMissing(m)) { state = 'notReady'; drawAll(); return T('lt.notReady').replace(/<[^>]+>/g, ''); }
    if (/Too fast/i.test(m)) return T('lt.tooFast');
    if (/for this person/i.test(m)) return T('lt.dailyOne');
    if (/Daily limit/i.test(m)) return T('lt.daily');
    if (/No such member/i.test(m)) return T('lt.noMember');
    if (/yourself/i.test(m)) return T('lt.self');
    if (/Too long/i.test(m)) return T('lt.tooLong');
    if (/write something/i.test(m)) return T('lt.needBody');
    return m;
  }

  function flyEnvelope(from) {
    const r = from.getBoundingClientRect(), f = document.createElement('div');
    f.className = 'fly'; f.textContent = '💌';
    f.style.left = (r.left + r.width / 2 - 20) + 'px'; f.style.top = (r.top - 10) + 'px';
    document.body.appendChild(f); setTimeout(() => f.remove(), 1050);
    if (navigator.vibrate) try { navigator.vibrate(25); } catch (e) { /* not allowed */ }
  }
  async function send() {
    if (busy) return;
    const body = $('body').value.trim();
    if (!draft.to) { toast(T('lt.needWho')); if ($('who')) $('who').focus(); return; }
    if (!body) { toast(T('lt.needBody')); $('body').focus(); return; }
    if ([...body].length > MAX) { toast(T('lt.tooLong')); return; }
    busy = true; $('wSend').disabled = true;
    try {
      await rpc('letters_send', { p_to: draft.to, p_body: wf(body), p_paper: draft.paper });
      flyEnvelope($('wSend'));
      toast(T('lt.sent', { name: draft.to }));
      draft.body = ''; draft.to = ''; store.set('valp_lt_draft', '');
      await loadSent(false);
      setTimeout(() => { tab = 'sent'; drawAll(); }, 700);
    } catch (e) { toast(errText(e)); }
    finally { busy = false; if ($('wSend')) $('wSend').disabled = false; }
  }

  // ---------- start ----------
  $('tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]'); if (!b) return;
    tab = b.dataset.tab; openLetter = null; drawAll();
  });
  $('view').addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (o) { const [box, id] = o.dataset.open.split(':'); open(box, +id); return; }
    const g = e.target.closest('[data-go]');
    if (g) { tab = g.dataset.go; drawAll(); }
  });
  VALPLang.onChange(() => { const v = $('body') && $('body').value; drawAll(); if (v != null && $('body')) { $('body').value = v; count(); } });

  async function start() {
    if (!window.VALP) { state = 'offline'; drawAll(); return; }
    try { me = await window.VALP.getProfile(); } catch (e) { me = null; }
    if (!me) { state = window.VALP.sb && window.VALP.sb.offline ? 'offline' : 'guest'; drawAll(); return; }
    try {
      await Promise.all([loadInbox(false), loadSent(false), loadBlocked()]);
      state = 'ready';
    } catch (e) {
      const m = (e && e.message) || '';
      state = isMissing(m) ? 'notReady' : 'offline';
      if (state === 'offline') console.warn('letters:', e);
    }
    const to = new URLSearchParams(location.search).get('to');
    if (state === 'ready' && to) { draft.to = to.slice(0, 24); tab = 'write'; }
    else if (state === 'ready' && !unread() && location.hash === '#write') tab = 'write';
    drawAll();
    if (state === 'ready') loadPeople();
  }
  drawAll();
  start();
  setInterval(() => { if (state === 'ready' && !document.hidden && !openLetter && tab !== 'write') drawView(); }, 60000);
  // new letters while the page is open (2026-12-20): one tiny letters_unread call a minute; when it goes up, reload the inbox,
  // say who wrote, and keep "(N)" in the tab title. The Sent tab also refreshes so "✓ read" shows up.
  const baseTitle = document.title;
  const paintTitle = () => { const n = state === 'ready' ? unread() : 0; document.title = (n ? '(' + n + ') ' : '') + baseTitle; };
  async function checkNew() {
    if (state !== 'ready' || document.hidden) return;
    try {
      const n = (await rpc('letters_unread')) | 0;
      if (n > unread()) {
        const known = new Set(inbox.map(l => +l.id));
        await loadInbox(false);
        const fresh = inbox.filter(l => !known.has(+l.id) && !l.read_at);
        if (fresh.length) toast(fresh.length === 1 ? T('lt.arrived', { name: fresh[0].from_name }) : T('lt.arrivedN', { n: fresh.length }));
        drawTabs(); if (!openLetter && tab === 'inbox') drawView();
      } else if (tab === 'sent' && !openLetter) { await loadSent(false); drawView(); }
    } catch (e) { /* offline for a moment: try again next minute */ }
    paintTitle();
  }
  setInterval(checkNew, 60000);
  setInterval(paintTitle, 2000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkNew(); });
})();
