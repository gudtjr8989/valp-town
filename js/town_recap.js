// VALP Town - 🏆 weekly recap board on City Hall Plaza (tile 48,53, right of centre; the 📰 news board is at 44,53).
//   Walk up to it: a short look at last week (stats + champions) and a button to recap.html (full recap, save as image).
//   A 🏆 bubble bobs over the board while this device has not opened this week's recap yet (localStorage 'valp_recap_seen' = week).
//   Data: recap_week(1) from supabase/recap.sql; before that file is run the panel just offers the full page.
//   Art: images/town/news_board.png recoloured blue in code (no new art). Text in en / ko / vi.
//   town.js calls: init(), spotName(s), interact(s), draw(list), drawScreen(toS), minimap(...).
window.VALPRecapBoard = (() => {
  const L = (v, vars) => VALPLang.pick(v, vars);
  const KEY = 'valp_recap_seen';
  const BOARD = { tx: 48, ty: 53 };
  const TX = {
    board: { en: 'Weekly Recap', ko: '주간 소식', vi: 'Bản tin tuần' },
    title: { en: '🏆 Last week in VALP Town', ko: '🏆 지난주 발프타운', vi: '🏆 Tuần trước ở VALP Town' },
    loading: { en: 'Loading…', ko: '불러오는 중…', vi: 'Đang tải…' },
    open: { en: '📰 Full recap + save as image ▶', ko: '📰 전체 소식 + 이미지 저장 ▶', vi: '📰 Xem đầy đủ + lưu ảnh ▶' },
    intro: { en: 'Every Monday a new weekly recap: champions, the stamp king, new residents and town events. Save it as a picture for Discord!',
             ko: '매주 월요일 새 주간 소식: 챔피언, 출석왕, 새 주민, 마을 행사. 그림으로 저장해서 디스코드에 올려 보세요!',
             vi: 'Mỗi thứ Hai có bản tin mới: nhà vô địch, vua điểm danh, cư dân mới và sự kiện. Lưu thành ảnh để đăng Discord!' },
    players: { en: '{n} players', ko: '{n}명 게임', vi: '{n} người chơi' },
    stamps: { en: '{n} stamps', ko: '도장 {n}개', vi: '{n} tem' },
    newbies: { en: '{n} new residents', ko: '새 주민 {n}명', vi: '{n} cư dân mới' },
    champs: { en: '🏆 Champions', ko: '🏆 챔피언', vi: '🏆 Nhà vô địch' },
    king: { en: '📮 Stamp king: {n}', ko: '📮 출석왕: {n}', vi: '📮 Vua điểm danh: {n}' },
    quiet: { en: 'A quiet week. Come and play!', ko: '조용한 한 주였어요. 함께 놀아요!', vi: 'Một tuần yên ắng. Hãy đến chơi!' }
  };
  const GE = { jump: '🐸', flies: '🪰', merge: '🧩', breaker: '🧱', balloon: '🎈', blocks: '🟦', hop: '🐸', reaction: '⚡', reaction_trap: '⚡',
               typing_ko: '⌨️', typing_en: '⌨️', typing_mix: '⌨️', fish_derby: '🎣', run: '🏃', defense_week: '🛡️' };
  let o = null, img = null;
  const T = () => o.T;
  const now = () => { try { return o.time(); } catch (e) { return 0; } };
  const weekId = () => { const d = new Date(), day = (d.getUTCDay() + 6) % 7; return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day)).toISOString().slice(0, 10); };
  const seen = () => { try { return localStorage.getItem(KEY) === weekId(); } catch (e) { return true; } };
  const markSeen = () => { try { localStorage.setItem(KEY, weekId()); } catch (e) { /* private mode */ } };

  // blue copy of the news board, so the two boards look different (needs a same-origin image; else the original)
  function recolor(src) {
    try {
      const c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
      const x = c.getContext('2d'); x.drawImage(src, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
      for (let i = 0; i < p.length; i += 4) {
        const r = p[i], g = p[i + 1], b = p[i + 2];
        if (r > g + 30 && r > b + 30) { p[i] = b; p[i + 1] = Math.round((g + r) / 3); p[i + 2] = r; }   // red parts -> blue
      }
      x.putImageData(d, 0, 0);
      return c;
    } catch (e) { return src; }
  }
  async function init(opts) {
    o = Object.assign({}, opts);
    const src = await o.loadImg('images/town/news_board.png');
    if (!src) return false;
    img = recolor(src);
    o.setSolid(BOARD.tx, BOARD.ty, 1);
    o.spots.push({ id: 'recap_board', recap: true, px: (BOARD.tx + 0.5) * T(), py: (BOARD.ty + 1.5) * T(), rad: 1.3 * T(), name: 'WEEKLY RECAP' });
    return true;
  }
  const spotName = () => L(TX.board);

  async function interact() {
    markSeen();
    const esc = o.esc, btn = `<p style="text-align:center;margin:14px 0 4px"><a class="btn gold" href="recap.html">${esc(L(TX.open))}</a></p>`;
    o.openPanel(L(TX.title), `<p class="hint">${esc(L(TX.intro))}</p><div id="recapMini"><p>${esc(L(TX.loading))}</p></div>${btn}`);
    let d = null;
    try {
      const c = window.VALP && VALP.sb;
      const r = c && c.rpc ? await c.rpc('recap_week', { p_ago: 1 }) : null;
      if (r && !r.error && r.data) d = typeof r.data === 'string' ? JSON.parse(r.data) : r.data;
    } catch (e) { d = null; }
    const box = document.getElementById('recapMini');
    if (!box) return;
    if (!d) { box.innerHTML = ''; return; }
    const bits = [];
    if (d.players) bits.push('🕹️ ' + L(TX.players, { n: d.players }));
    if (d.stamps && d.stamps.total) bits.push('📮 ' + L(TX.stamps, { n: d.stamps.total }));
    if (d.newbies && d.newbies.count) bits.push('🏡 ' + L(TX.newbies, { n: d.newbies.count }));
    const games = (d.games || []).filter(g => GE[g.g]).slice(0, 4);
    let h = bits.length ? `<p><b>${esc(bits.join(' · '))}</b></p>` : '';
    if (games.length) h += `<p style="margin:8px 0 2px"><b>${esc(L(TX.champs))}</b></p>`
      + games.map(g => `<div>${GE[g.g]} ${esc((g.guest ? '🧳 ' : '') + g.n)}</div>`).join('');
    if (d.stamps && d.stamps.top && d.stamps.top[0]) h += `<p style="margin:8px 0 0">${esc(L(TX.king, { n: d.stamps.top[0].n }))}</p>`;
    if (!h) h = `<p>${esc(L(TX.quiet))}</p>`;
    box.innerHTML = h;
  }

  function draw(dl) {
    if (!img) return;
    const ctx = o.ctx, Tt = T(), x = Math.round((BOARD.tx + 0.5) * Tt - img.width / 2), y = (BOARD.ty + 1) * Tt - img.height;
    dl.push({ y: (BOARD.ty + 1) * Tt - 2, x: 0, building: true, draw: () => ctx.drawImage(img, x, y) });
  }
  function drawScreen(toS) {                    // 🏆 bubble while this week's recap is unopened on this device
    if (!img || seen()) return;
    const ctx = o.ctx, Tt = T(), bob = Math.sin(now() * 3 + 1) * 3;
    const [sx, sy] = toS((BOARD.tx + 0.5) * Tt, (BOARD.ty + 1) * Tt - img.height - 14 + bob);
    ctx.save();
    ctx.fillStyle = 'rgba(24,30,48,.92)'; ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx, sy, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff';
    ctx.fillText('🏆', sx, sy + 1);
    ctx.restore();
  }
  function minimap(ctx, mx, my, s) {
    const x = mx + (BOARD.tx + 0.5) * T() * s, y = my + (BOARD.ty + 1) * T() * s;
    ctx.fillStyle = '#4aa3ff'; ctx.fillRect(x - 2, y - 3, 4, 4);
  }
  return { init, spotName, interact, draw, drawScreen, minimap };
})();
