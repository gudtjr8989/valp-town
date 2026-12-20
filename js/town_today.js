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
    open = get('valp_today_open') === '1';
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
    return out;
  }

  // standing at the tree once a day ticks the tree row
  function checkTree() {
    const tree = spot('xmas_tree'); if (!tree) return;
    const p = o.player();
    if (Math.hypot(tree.px - p.x, tree.py - p.y) < tree.rad && get('valp_today_tree') !== utcDay()) set('valp_today_tree', utcDay());
  }

  let lastHtml = '';
  function paint() {
    const r = rows(), n = r.filter(x => x.done).length;
    const label = `${L(TX.title)} ${n}/${r.length} ${open ? '▾' : '▸'}`;
    if (chip.textContent !== label) chip.textContent = label;
    chip.style.borderColor = n === r.length ? '#8fe3a0' : '';
    list.hidden = !open;
    if (!open) return;
    const html = r.map((x, i) => `<button type="button" class="btn ${x.done ? 'ghost' : ''}" data-i="${i}" style="text-align:left;font-size:13px;padding:5px 8px;${x.done ? 'opacity:.65' : ''}">${x.done ? '✅' : '⬜'} ${esc(x.text)}</button>`).join('')
      + `<div class="hint" style="font-size:11px;opacity:.8;padding:2px 2px 0">${esc(n === r.length ? L(TX.allDone) : L(TX.reset))}</div>`;
    if (html === lastHtml) return;
    lastHtml = html; list.innerHTML = html;
    list.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      const x = rows()[+b.dataset.i]; if (!x) return;
      if (x.href) location.href = x.href; else if (x.go) x.go();
    });
  }
  // just under the top bar (it wraps to two lines on some screens)
  function place() {
    const hud = document.getElementById('hud');
    if (!hud || hud.hidden) { box.hidden = true; return; }
    box.hidden = false;
    const r = hud.getBoundingClientRect();
    box.style.top = Math.round(r.bottom + 6) + 'px'; box.style.left = Math.round(Math.max(6, r.left)) + 'px';
  }

  return { init, _test: { rows: () => rows() } };
})();
