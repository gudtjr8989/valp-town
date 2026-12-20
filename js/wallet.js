// VALP Town - resources (members only): Gold (money), Wood, Metal, Power (materials), Ruby (rare).
//   VALPWallet.mount(button)  -> the button shows your gold and opens the Bag (guests: "join to earn")
//   VALPWallet.openBag()      -> balances + recent history
//   VALPWallet.refresh()      -> reload after a reward
//   VALPWallet.mountAdmin(el) -> Leader page: everyone's balances, give / take, history
// Needs supabase/economy.sql. English / Korean from the shared 'valp_lang' setting.
window.VALPWallet = (() => {
  const RES = ['gold', 'wood', 'metal', 'power', 'ruby'];
  const icon = (r, size = 20) => `<img class="resIcon" src="images/ui/res_${r}.png?v=20261208a" width="${size}" height="${size}" alt="">`;
  const TEXT = {
    en: {
      bag: 'Bag', title: '🎒 My Bag', close: 'Close', history: 'Recent changes', none: 'Nothing yet.',
      loading: 'Loading...', fail: 'Could not load: ', guestTitle: '🎒 Resources',
      guest: 'Resources are for VALP members. Join VALP to earn Gold, Wood, Metal, Power and Rubies, and use them for upgrades later!',
      soon: 'Earn resources by playing the games. Shops and upgrades are coming soon!',
      names: { gold: 'Gold', wood: 'Wood', metal: 'Metal', power: 'Power', ruby: 'Ruby' },
      what: { gold: 'Money for shops', wood: 'Upgrade material', metal: 'Upgrade material', power: 'Upgrade material', ruby: 'Rare: special items' },
      reasons: { leader: 'From the leader', daily: 'Daily bonus', fruckdoku: 'Fruckdoku', scout: 'Scout Survivor', fishing: 'Fishing', volley: 'Zombie Volley', arena: 'Arena', library: 'Library', gather: 'Gathered', shop: 'Shop', raid: 'Boss Raid' },
      // leader page
      aTitle: 'Resources', aGive: 'Give / take', aMember: 'Member', aRes: 'Resource', aAmount: 'Amount (use - to take)', aNote: 'Note (optional)',
      aSend: 'Apply', aDone: (n, a, r) => `${n}: ${a > 0 ? '+' : ''}${a} ${r}`, aLog: 'Latest changes (everyone)', aWho: 'Member'
    },
    ko: {
      bag: '가방', title: '🎒 내 가방', close: '닫기', history: '최근 기록', none: '아직 없어요.',
      loading: '불러오는 중...', fail: '불러오지 못했어요: ', guestTitle: '🎒 자원',
      guest: '자원은 VALP 멤버만 모을 수 있어요. VALP에 가입하면 골드, 나무, 금속, 전력, 루비를 모으고 나중에 업그레이드에 쓸 수 있어요!',
      soon: '게임을 하면 자원을 얻어요. 상점과 업그레이드는 곧 열려요!',
      names: { gold: '골드', wood: '나무', metal: '금속', power: '전력', ruby: '루비' },
      what: { gold: '상점에서 쓰는 돈', wood: '업그레이드 재료', metal: '업그레이드 재료', power: '업그레이드 재료', ruby: '희귀: 특별 아이템' },
      reasons: { leader: '리더가 줌', daily: '매일 보너스', fruckdoku: '프럭도쿠', scout: '스카우트 서바이버', fishing: '낚시', volley: '좀비 배구', arena: '아레나', library: '도서관', gather: '채집', shop: '상점', raid: '보스 레이드' },
      aTitle: '자원', aGive: '주기 / 빼기', aMember: '멤버', aRes: '자원', aAmount: '양 (빼려면 -)', aNote: '메모 (선택)',
      aSend: '적용', aDone: (n, a, r) => `${n}: ${a > 0 ? '+' : ''}${a} ${r}`, aLog: '최근 기록 (모두)', aWho: '멤버'
    }
  };
  TEXT.vi = Object.assign({}, TEXT.en, {   // Tiếng Việt for players (the leader-page texts stay English)
    bag: 'Túi', title: '🎒 Túi của tôi', close: 'Đóng', history: 'Thay đổi gần đây', none: 'Chưa có gì.',
    loading: 'Đang tải...', fail: 'Không tải được: ', guestTitle: '🎒 Tài nguyên',
    guest: 'Tài nguyên dành cho thành viên VALP. Tham gia VALP để kiếm Vàng, Gỗ, Kim loại, Năng lượng và Hồng ngọc, rồi dùng để nâng cấp sau này!',
    soon: 'Chơi game để kiếm tài nguyên. Cửa hàng và nâng cấp sắp ra mắt!',
    names: { gold: 'Vàng', wood: 'Gỗ', metal: 'Kim loại', power: 'Năng lượng', ruby: 'Hồng ngọc' },
    what: { gold: 'Tiền để mua sắm', wood: 'Vật liệu nâng cấp', metal: 'Vật liệu nâng cấp', power: 'Vật liệu nâng cấp', ruby: 'Hiếm: vật phẩm đặc biệt' },
    reasons: { leader: 'Từ thủ lĩnh', daily: 'Thưởng hằng ngày', fruckdoku: 'Fruckdoku', scout: 'Scout Survivor', fishing: 'Câu cá', volley: 'Bóng chuyền Zombie', arena: 'Đấu trường', library: 'Thư viện', gather: 'Thu thập', shop: 'Cửa hàng', raid: 'Đánh Boss' }
  });
  const lang = () => { try { const l = localStorage.getItem('valp_lang'); if (TEXT[l]) return l; } catch (e) { /* ignore */ } return /^ko/i.test(navigator.language || '') ? 'ko' : 'en'; };
  const L = () => TEXT[lang()];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => Number(n || 0).toLocaleString(lang() === 'ko' ? 'ko-KR' : 'en-US');
  const when = d => { try { return new Date(d).toLocaleString(lang() === 'ko' ? 'ko-KR' : 'en-GB', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };
  const rpc = (name, args) => window.VALP.rpc(name, args || {});
  const reason = r => L().reasons[r] || r;

  let me = null, wallet = null, chip = null, root = null;

  function style() {
    if (document.getElementById('walletCss')) return;
    const css = document.createElement('style');
    css.id = 'walletCss';
    css.textContent = `
      .resIcon { image-rendering: pixelated; vertical-align: middle; }
      .walletChip { display: inline-flex; align-items: center; gap: 5px; }
      #bagWin[hidden] { display: none; }
      #bagWin { position: fixed; inset: 0; z-index: 60; display: flex; align-items: center; justify-content: center; background: rgba(10, 12, 18, .72); padding: 10px; }
      #bagWin .bagBox { width: min(460px, 96vw); max-height: 90vh; overflow: auto; background: var(--card, #2a3040); color: var(--ink, #f3f1ea);
        border: 4px solid var(--line, #10131b); box-shadow: 0 6px 0 var(--line, #10131b); padding: 16px; font-family: 'Galmuri11', system-ui, sans-serif; font-size: 15px; }
      #bagWin h2 { margin: 0 0 10px; color: var(--gold, #ffd166); font-size: 19px; }
      .resGrid { display: grid; grid-template-columns: 1fr; gap: 6px; }
      .resRow { display: flex; align-items: center; gap: 10px; border: 3px solid var(--line, #10131b); background: var(--card2, #353c50); padding: 6px 10px; }
      .resRow b { font-size: 18px; margin-left: auto; color: var(--gold, #ffd166); }
      .resRow small { display: block; color: var(--muted, #aab1c5); font-size: 12px; }
      .resLog { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 6px; }
      .resLog td { padding: 4px 6px; border-bottom: 1px solid rgba(255,255,255,.08); white-space: nowrap; }
      .resLog td.amt { text-align: right; font-weight: bold; }
      .resLog td.plus { color: #8fe3a0; } .resLog td.minus { color: #ff8a7a; }
      .resLog td.why { white-space: normal; color: var(--muted, #aab1c5); }
      .resHint { color: var(--muted, #aab1c5); font-size: 13px; }
      .resAdmin table { width: 100%; border-collapse: collapse; }
      .resAdmin th, .resAdmin td { padding: 4px 6px; text-align: right; border-bottom: 1px solid rgba(255,255,255,.1); }
      .resAdmin th:first-child, .resAdmin td:first-child { text-align: left; }
      .resAdmin .give { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; align-items: end; margin: 8px 0; }`;
    document.head.appendChild(css);
  }

  // ---------- top-bar button ----------
  function paint() {
    if (!chip) return;
    if (!me || me.is_guest) chip.innerHTML = `🎒 ${esc(L().bag)}`;
    else chip.innerHTML = `<span class="walletChip">${icon('gold', 18)} ${wallet ? fmt(wallet.gold) : '…'}</span>`;
  }
  async function refresh() {
    if (!me || me.is_guest) { paint(); return null; }
    try { const rows = await rpc('my_wallet'); wallet = rows[0] || { gold: 0, wood: 0, metal: 0, power: 0, ruby: 0 }; }
    catch (e) { wallet = null; }
    paint();
    return wallet;
  }
  async function mount(btn) {
    style(); chip = btn;
    try { me = await window.VALP.getPlayer(); } catch (e) { me = null; }
    paint();
    if (window.VALPLang) VALPLang.onChange(paint);   // the 🌐 button: draw the Bag button again in the new language
    btn.onclick = () => openBag();
    await refresh();
  }

  // ---------- the Bag ----------
  function build() {
    if (root) return;
    style();
    root = document.createElement('div');
    root.id = 'bagWin'; root.hidden = true;
    root.innerHTML = '<div class="bagBox" role="dialog" aria-modal="true"></div>';
    root.addEventListener('click', e => { if (e.target === root) close(); });
    root.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') close(); });
    root.addEventListener('keyup', e => e.stopPropagation());
    document.body.appendChild(root);
  }
  function close() { if (root) root.hidden = true; }
  async function openBag() {
    build();
    const T = L(), box = root.querySelector('.bagBox');
    root.hidden = false;
    const head = t => `<div class="btns" style="margin:0;float:right"><button class="btn small ghost" type="button" data-x>${esc(T.close)}</button></div><h2>${esc(t)}</h2>`;
    if (!me) { try { me = await window.VALP.getPlayer(); } catch (e) { me = null; } }
    if (!me || me.is_guest) {
      box.innerHTML = head(T.guestTitle) + `<p>${esc(T.guest)}</p><div class="resGrid">${RES.map(r => `<div class="resRow">${icon(r, 28)}<span>${esc(T.names[r])}<small>${esc(T.what[r])}</small></span></div>`).join('')}</div>`;
    } else {
      box.innerHTML = head(T.title) + `<p class="resHint">${esc(T.loading)}</p>`;
      await refresh();
      let log = [];
      try { log = await rpc('my_econ_log', { p_limit: 30 }); } catch (e) { /* the balances still show */ }
      const w = wallet || {};
      box.innerHTML = head(T.title) + `
        <div class="resGrid">${RES.map(r => `<div class="resRow">${icon(r, 28)}<span>${esc(T.names[r])}<small>${esc(T.what[r])}</small></span><b>${fmt(w[r])}</b></div>`).join('')}</div>
        <p class="resHint">${esc(T.soon)}</p>
        <h3 style="margin:12px 0 0">${esc(T.history)}</h3>
        ${log.length ? `<table class="resLog">${log.map(l => `<tr><td>${esc(when(l.created_at))}</td><td>${icon(l.res, 16)}</td>
          <td class="amt ${l.amount > 0 ? 'plus' : 'minus'}">${l.amount > 0 ? '+' : ''}${fmt(l.amount)}</td>
          <td class="why">${esc(reason(l.reason))}${l.note ? ' · ' + esc(l.note) : ''}</td></tr>`).join('')}</table>` : `<p class="resHint">${esc(T.none)}</p>`}`;
    }
    box.querySelector('[data-x]').onclick = close;
  }

  // ---------- Leader page ----------
  async function mountAdmin(el) {
    style();
    const T = L();
    el.classList.add('resAdmin');
    el.innerHTML = `<p class="resHint">${esc(T.loading)}</p>`;
    let rows, log;
    try { [rows, log] = await Promise.all([rpc('admin_wallets'), rpc('admin_econ_log', { p_limit: 50 })]); }
    catch (e) { el.innerHTML = `<p class="resHint">${esc(T.fail)}${esc(e.message || e)}</p>`; return; }
    el.innerHTML = `
      <table><thead><tr><th>${esc(T.aWho)}</th>${RES.map(r => `<th title="${esc(T.names[r])}">${icon(r, 18)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(m => `<tr><td>${esc(m.game_name)}</td>${RES.map(r => `<td>${fmt(m[r])}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <h3 style="margin:14px 0 0">${esc(T.aGive)}</h3>
      <div class="give">
        <div><label>${esc(T.aMember)}</label><select data-m>${rows.map(m => `<option value="${m.member_id}">${esc(m.game_name)}</option>`).join('')}</select></div>
        <div><label>${esc(T.aRes)}</label><select data-r>${RES.map(r => `<option value="${r}">${esc(T.names[r])}</option>`).join('')}</select></div>
        <div><label>${esc(T.aAmount)}</label><input data-a type="number" step="1" value="100"></div>
        <div><label>${esc(T.aNote)}</label><input data-n maxlength="100"></div>
      </div>
      <div class="btns"><button class="btn green" type="button" data-go>${esc(T.aSend)}</button></div>
      <p class="msg" data-msg></p>
      <h3 style="margin:14px 0 0">${esc(T.aLog)}</h3>
      ${log.length ? `<table class="resLog">${log.map(l => `<tr><td>${esc(when(l.created_at))}</td><td>${esc(l.game_name)}</td><td>${icon(l.res, 16)}</td>
        <td class="amt ${l.amount > 0 ? 'plus' : 'minus'}">${l.amount > 0 ? '+' : ''}${fmt(l.amount)}</td>
        <td class="why">${esc(reason(l.reason))}${l.note ? ' · ' + esc(l.note) : ''}</td></tr>`).join('')}</table>` : `<p class="resHint">${esc(T.none)}</p>`}`;
    const q = s => el.querySelector(s), msg = q('[data-msg]');
    q('[data-go]').onclick = async () => {
      const amount = Math.trunc(Number(q('[data-a]').value));
      if (!amount) { q('[data-a]').focus(); return; }
      const sel = q('[data-m]'), name = sel.options[sel.selectedIndex].text, res = q('[data-r]').value;
      q('[data-go]').disabled = true;
      try {
        await rpc('admin_grant', { p_member: sel.value, p_res: res, p_amount: amount, p_note: q('[data-n]').value || null });
        await mountAdmin(el);
        const m2 = el.querySelector('[data-msg]'); m2.className = 'msg ok'; m2.textContent = '✅ ' + T.aDone(name, amount, T.names[res]);
      } catch (e) { msg.className = 'msg err'; msg.textContent = e.message || String(e); q('[data-go]').disabled = false; }
    };
  }

  return { RES, icon, mount, refresh, openBag, close, mountAdmin, isOpen: () => !!(root && !root.hidden) };
})();
