// VALP Town: "📋 Today" to-do list (2026-12-20, from the player panel review: dailies were hard to find).
// A small chip under the top bar ("📋 Today 2/6"). Tap it to open/close the list; it never pops up by itself.
// Rows (only the ones that exist for you): water my pot, stamp card, word of the day, fortune, Christmas tree, treasure hunt.
// Read-only: it only reads what the other features already save (localStorage keys below, pots from town.js).
//   valp_stamps_local / my_stamps rpc · valp_word_stats.lastDoneDay · valp_fortune.today.day · valp_hunt {w, s, d}
//   valp_today_tree = UTC day you stood at the tree · valp_today_open = '1' when the list is open
window.VALPToday = (() => {
  const TX = {
    title:   { en: '📋 Today', ko: '📋 오늘 할 일', vi: '📋 Hôm nay' },
    allDone: { en: 'All done today! 🎉', ko: '오늘 다 했어요! 🎉', vi: 'Xong hết hôm nay! 🎉' },
    reset:   { en: 'New day at 9 AM (Korea)', ko: '매일 오전 9시(한국)에 새로 시작', vi: 'Ngày mới lúc 9 giờ sáng (Hàn Quốc)' },
    pot:     { en: '💧 Water my pot', ko: '💧 우리 집 화분 물 주기', vi: '💧 Tưới chậu cây của tôi' },
    stamps:  { en: '📮 Stamp card', ko: '📮 출석 도장 찍기', vi: '📮 Đóng tem điểm danh' },
    word:    { en: '🔤 Word of the day', ko: '🔤 오늘의 단어', vi: '🔤 Từ của ngày' },
    fortune: { en: '🥠 Fortune cookie', ko: '🥠 오늘의 운세', vi: '🥠 Bánh may mắn' },
    tree:    { en: '🎄 Visit the Christmas tree', ko: '🎄 크리스마스 트리 들르기', vi: '🎄 Ghé cây thông Noel' },
    quests:  { en: '🎯 Daily quests', ko: '🎯 오늘의 퀘스트', vi: '🎯 Nhiệm vụ hôm nay' },
    qHint:   { en: 'Finish all 3 for ⭐ +1 · stars so far: {n}', ko: '3개 다 하면 ⭐ +1 · 지금까지 별 {n}개', vi: 'Xong cả 3 được ⭐ +1 · đã có {n} sao' },
    qNext:   { en: '{l} more ⭐ for the {ic} badge', ko: '⭐ {l}개 더 모으면 {ic} 배지', vi: 'Thêm {l} ⭐ để có huy hiệu {ic}' },
    qReset:  { en: 'New quests in {t}', ko: '새 퀘스트까지 {t}', vi: 'Nhiệm vụ mới sau {t}' },
    qTap:    { en: 'Tap a quest to go there', ko: '퀘스트를 누르면 하러 가요', vi: 'Chạm vào nhiệm vụ để đi làm' },
    qNew:    { en: '🎯 NEW: 3 daily quests! Finish them for a ⭐. Tap 📋 to see.', ko: '🎯 새 기능: 매일 퀘스트 3개! 다 하면 ⭐를 받아요. 위의 📋 오늘 할 일을 눌러 보세요.', vi: '🎯 MỚI: 3 nhiệm vụ mỗi ngày! Xong để nhận ⭐. Chạm 📋 để xem.' },
    qNpc:    { en: 'Find a townsperson with ❗ over their head and talk to them.', ko: '머리 위에 ❗가 있는 마을 사람을 찾아 말을 걸어요.', vi: 'Tìm người dân có dấu ❗ trên đầu và nói chuyện.' },
    qGames:  { en: 'Games count after 20 seconds of play.', ko: '게임은 20초 이상 하면 인정돼요.', vi: 'Chơi trò 20 giây là được tính.' },
    qDone:   { en: 'Quests done! ⭐ +1 (total {n})', ko: '퀘스트 완료! ⭐ +1 (모두 {n}개)', vi: 'Xong nhiệm vụ! ⭐ +1 (tổng {n})' },
    qBadge:  { en: 'Stars unlock 🎯 badges in My Badges', ko: '별을 모으면 내 배지에서 🎯 배지가 열려요', vi: 'Sao mở khóa huy hiệu 🎯' },
    held:    { en: '🔔 Notes for you', ko: '🔔 알림', vi: '🔔 Thông báo' },
    heldX:   { en: 'Clear', ko: '지우기', vi: 'Xóa' },
    hunt:    { en: '🗺️ Treasure hunt (this week) {n}/5', ko: '🗺️ 보물찾기 (이번 주) {n}/5', vi: '🗺️ Truy tìm kho báu (tuần này) {n}/5' }
  };
  const L = v => { const g = VALPLang.get(); return v[g] || v.en; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const json = (k, def) => { try { const v = JSON.parse(get(k)); return v == null ? def : v; } catch (e) { return def; } };
  const utcDay = () => new Date().toISOString().slice(0, 10);
  const EPOCH = Date.UTC(2026, 11, 20);                        // word.js and fortune.js count days from here
  const dayIndex = () => Math.floor((Date.now() - EPOCH) / 864e5);
  const weekStart = () => { const d = new Date(), w = (d.getUTCDay() + 6) % 7; return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - w)).toISOString().slice(0, 10); };

  let o = null, box = null, chip = null, list = null, serverStamp = null, open = false;

  async function init(opts) {
    o = opts;
    box = document.createElement('div'); box.id = 'todayBox';
    box.style.cssText = 'position:fixed;left:10px;top:60px;z-index:5;max-width:min(78vw,300px);font-size:13px';
    chip = document.createElement('button'); chip.type = 'button'; chip.className = 'btn ghost';
    chip.style.cssText = 'padding:4px 10px;font-size:13px;background:rgba(20,24,36,.88)';
    list = document.createElement('div');
    list.style.cssText = 'margin-top:4px;background:rgba(20,24,36,.94);border:3px solid var(--line,#3a4266);padding:6px;display:flex;flex-direction:column;gap:4px';
    box.append(chip, list); document.body.appendChild(box);
    // phones start with the list closed (an open list from last time covered half the screen); wide screens remember it
    open = get('valp_today_open') === '1' && innerWidth >= 700 && innerHeight >= 520;
    // the ☰ menu sits on top of this list: while the menu is open the list hides, so it never shows through
    const menu = document.getElementById('hudMenu');
    if (menu) new MutationObserver(place).observe(menu, { attributes: true, attributeFilter: ['hidden'] });
    chip.onclick = () => { open = !open; set('valp_today_open', open ? '1' : '0'); paint(); };
    if (!o.isGuest) {   // members: the stamp lives on the server once stamps.sql is run; until then this device's list
      try { const r = await o.rpc('my_stamps'); const row = (r && r[0]) || null; if (row) serverStamp = (row.days || []).map(String).includes(String(row.today || utcDay())); } catch (e) { serverStamp = null; }
    }
    paint(); place();
    setInterval(() => { checkTree(); paint(); place(); }, 1500);
    addEventListener('resize', place);
    return true;
  }

  const spot = id => o.spots.find(s => s.id === id);
  const myPot = () => o.spots.find(s => s.id === 'pot' && !s.friend);
  function rows() {
    const out = [];
    if (!o.isGuest && myPot()) out.push({ id: 'pot', text: L(TX.pot), done: !!o.potDone(), go: () => o.goTo(myPot()) });
    const stamped = serverStamp != null ? serverStamp : json('valp_stamps_local', []).includes(utcDay());
    out.push({ id: 'stamps', text: L(TX.stamps), done: stamped, href: 'stamps.html' });
    out.push({ id: 'word', text: L(TX.word), done: json('valp_word_stats', {}).lastDoneDay === dayIndex(), href: 'word.html' });
    const f = json('valp_fortune', {});
    out.push({ id: 'fortune', text: L(TX.fortune), done: !!(f && f.today && f.today.day === dayIndex()), href: 'fortune.html' });
    const tree = spot('xmas_tree');
    if (tree && utcDay() <= '2026-12-25') out.push({ id: 'tree', text: L(TX.tree), done: get('valp_today_tree') === utcDay(), go: () => o.goTo(tree) });
    const board = spot('hunt_board');
    if (board) {
      const h = json('valp_hunt', {}), mine = h && h.w === weekStart();
      const n = mine ? (h.d ? 5 : Math.min(5, +h.s || 0)) : 0;
      out.push({ id: 'hunt', text: L(TX.hunt).replace('{n}', n), done: !!(mine && h.d), go: () => { const hb = document.getElementById('huntBtn'); if (mine && h.on && !h.d && hb) hb.click(); else o.goTo(board); } });
    }
    const mys = window.VALPMystery && VALPMystery.todayRow();   // 🕵️ daily mystery (js/town_mystery.js)
    if (mys) out.push(mys);
    return out;
  }

  // 🎯 3 daily quests from js/quests.js (VALPQuests); tapping a row takes you where it can be done
  const Qx = () => window.VALPQuests || null;
  const qctx = () => ({ hasPot: !o.isGuest && !!myPot(), hasNpc: !!window.VALPNpc, potDone: () => !o.isGuest && !!myPot() && !!o.potDone() });
  function quests() { const q = Qx(); return q ? q.list(qctx()) : []; }
  function questGo(id) {
    const fish = spot('fishing_spot');
    if (id === 'wave') { const b = document.getElementById('emoBtn'); if (b) b.click(); }
    else if (id === 'pot' && myPot()) o.goTo(myPot());
    else if (id === 'word' || id === 'fortune') location.href = id + '.html';
    else if (id === 'fish') { if (fish) o.goTo(fish); else location.href = 'fishing.html'; }
    else if (id === 'npc') Qx().toast(L(TX.qNpc));       // townsfolk walk around: a ❗ over a head means they have an errand
    else if (id === 'boss') location.href = 'worldboss.html';
    else {                                              // game quests: open the Arcade on the matching tab
      try { sessionStorage.setItem('valp_arcade_tab', id === 'together' ? 'together' : id === 'newgame' ? 'all' : 'home'); } catch (e) { /* private mode */ }
      location.href = 'arcade.html';
    }
  }
  function celebrate() {
    const d = document.createElement('div');
    d.textContent = L(TX.qDone).replace('{n}', Qx().stars());
    d.style.cssText = 'position:fixed;left:50%;top:30%;transform:translate(-50%,-50%);z-index:40;background:#2a2f48;color:#ffd166;border:3px solid #ffd166;padding:14px 20px;font-size:18px;font-weight:bold;text-align:center;box-shadow:0 0 24px #ffd16688;pointer-events:none;transition:opacity .6s';
    document.body.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; }, 2600); setTimeout(() => d.remove(), 3300);
  }

  // standing at the tree once a day ticks the tree row
  function checkTree() {
    const tree = spot('xmas_tree'); if (!tree) return;
    const p = o.player();
    if (Math.hypot(tree.px - p.x, tree.py - p.y) < tree.rad && get('valp_today_tree') !== utcDay()) set('valp_today_tree', utcDay());
  }

  const hm = ms => { const m = Math.max(1, Math.ceil(ms / 60000)); return m >= 60 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}` : `${m}m`; };
  function questFoot(qn, total) {
    const q = Qx(), nb = q.nextBadge ? q.nextBadge() : null;
    const a = L(qn === total ? TX.qDone : TX.qHint).replace('{n}', q.stars());
    const b = nb ? L(TX.qNext).replace('{l}', nb.left).replace('{ic}', nb.ic) : L(TX.qBadge);
    const c = q.nextReset ? L(TX.qReset).replace('{t}', hm(q.nextReset())) : '';
    return [a, b, c].filter(Boolean).map(esc).join('<br>');
  }
  // first time the quests exist: a one-time bubble under the chip (the list itself never opens by itself)
  let tip = null;
  function introTip(has) {
    const seen = get('valp_quests_intro') === '1';
    if (window.VALPTutorial && VALPTutorial.isOn && VALPTutorial.isOn()) { if (tip) { tip.remove(); tip = null; } return; }   // not during the first-visit tour
    if (!has || seen || open) { if (tip) { tip.remove(); tip = null; } if (has && open && !seen) set('valp_quests_intro', '1'); return; }
    if (tip) return;
    if (window.VALPToasts && VALPToasts.busy()) return;   // wait for the pop-up notes line (town.js) so the two never overlap
    if (window.VALPToasts && VALPToasts.claim && !VALPToasts.claim()) return;   // calm arrival: this visit already had its pop-ups (tries again later)
    tip = document.createElement('div'); tip.id = 'questTip';
    tip.style.cssText = 'margin-top:4px;background:#2a2f48;color:#ffd166;border:2px solid #ffd166;padding:6px 26px 6px 8px;font-size:12px;line-height:1.4;position:relative;cursor:pointer';
    tip.innerHTML = esc(L(TX.qNew)) + '<button type="button" aria-label="close" style="position:absolute;right:2px;top:2px;background:none;border:0;color:#ffd166;font-size:14px;cursor:pointer">✕</button>';
    tip.onclick = e => { set('valp_quests_intro', '1'); if (e.target.tagName !== 'BUTTON') { open = true; set('valp_today_open', '1'); } tip.remove(); tip = null; paint(); };
    box.appendChild(tip);
    // it goes away by itself after 12 s (seen once is enough: the quests stay in 📋 Today), so the next note can come
    const t = tip; setTimeout(() => { if (tip === t) { set('valp_quests_intro', '1'); t.remove(); tip = null; } }, 12000);
  }

  let lastHtml = '';
  function paint() {
    const r = rows(), n = r.filter(x => x.done).length;
    const qs = quests(), qn = qs.filter(x => x.done).length;
    if (Qx() && Qx().claim(qs)) celebrate();
    const held = window.VALPToasts && VALPToasts.held ? VALPToasts.held() : [];
    const label = `${L(TX.title)} ${n}/${r.length}${qs.length ? ` · 🎯 ${qn}/${qs.length}` : ''}${held.length ? ` · 🔔${held.length}` : ''} ${open ? '▾' : '▸'}`;
    if (chip.textContent !== label) chip.textContent = label;
    chip.style.borderColor = n === r.length && qn === qs.length ? '#8fe3a0' : '';
    list.hidden = !open;
    introTip(qs.length > 0);
    if (!open) return;
    const html = (held.length ? `<div style="font-weight:bold;color:#ffd166;display:flex;align-items:center;gap:6px">${esc(L(TX.held))} ${held.length}<span style="flex:1"></span><button type="button" class="btn ghost" data-hx style="font-size:11px;padding:2px 8px;min-height:28px">${esc(L(TX.heldX))}</button></div>`
        + held.map((h, i) => `<button type="button" class="btn" data-h="${i}" style="text-align:left;font-size:12px;line-height:1.35;padding:5px 8px;white-space:normal">${esc(h.text)}${h.click ? ' ▸' : ''}</button>`).join('')
        + `<div style="margin:2px 0;border-top:2px dashed var(--line,#3a4266)"></div>` : '')
      + r.map((x, i) => `<button type="button" class="btn ${x.done ? 'ghost' : ''}" data-i="${i}" style="text-align:left;font-size:13px;padding:5px 8px;${x.done ? 'opacity:.65' : ''}">${x.done ? '✅' : '⬜'} ${esc(x.text)}</button>`).join('')
      + `<div class="hint" style="font-size:11px;opacity:.8;padding:2px 2px 0">${esc(n === r.length ? L(TX.allDone) : L(TX.reset))}</div>`
      + (qs.length ? `<div style="margin-top:4px;padding-top:6px;border-top:2px dashed var(--line,#3a4266);font-weight:bold;color:#ffd166">${esc(L(TX.quests))} ${qn}/${qs.length}</div>`
        + qs.map(x => `<button type="button" class="btn ${x.done ? 'ghost' : ''}" data-q="${esc(x.id)}" style="text-align:left;font-size:13px;padding:5px 8px;${x.done ? 'opacity:.65' : ''}">${x.done ? '✅' : '⬜'} ${esc(x.ic + ' ' + x.text)}${x.done ? '' : ' ▸'}</button>`).join('')
        + `<div class="hint" style="font-size:11px;opacity:.8;padding:2px 2px 0">${qn < qs.length ? esc(L(TX.qTap)) + ' · ' + esc(L(TX.qGames)) + '<br>' : ''}${questFoot(qn, qs.length)}</div>` : '');
    if (html === lastHtml) return;
    lastHtml = html; list.innerHTML = html;
    list.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      const x = rows()[+b.dataset.i]; if (!x) return;
      if (x.href) location.href = x.href; else if (x.go) x.go();
    });
    list.querySelectorAll('[data-q]').forEach(b => b.onclick = () => questGo(b.dataset.q));
    list.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { VALPToasts.openHeld(+b.dataset.h); lastHtml = ''; paint(); });
    const hx = list.querySelector('[data-hx]');
    if (hx) hx.onclick = () => { while (VALPToasts.held().length) VALPToasts.dropHeld(0); lastHtml = ''; paint(); };
  }
  // just under the top bar (it wraps to two lines on some screens)
  function place() {
    const hud = document.getElementById('hud');
    const menu = document.getElementById('hudMenu');
    if (!hud || hud.hidden || (menu && !menu.hidden)) { box.hidden = true; return; }
    box.hidden = false;
    const r = hud.getBoundingClientRect();
    box.style.top = Math.round(r.bottom + 6) + 'px'; box.style.left = Math.round(Math.max(6, r.left)) + 'px';
  }

  return { init, _test: { rows: () => rows(), quests: () => quests() } };
})();
