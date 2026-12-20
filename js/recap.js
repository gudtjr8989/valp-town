// VALP Town - 📰 Weekly town recap (recap.html), 2026-12-21
//   One page that sums up a week in town: Christmas tree, weekend world boss, #1 of every score board,
//   the stamp king and new residents. Tabs: last week (finished) / this week so far.
//   [🖼️ Save as image] draws the recap on a canvas (no outside library) for the alliance Discord or chat;
//   [📋 Copy text] gives the same in plain text.
//   Data: one read-only server call recap_week(p_ago) (supabase/recap.sql). Until that file is run,
//   the page builds a smaller recap from calls that already exist (score boards, tree, world boss).
//   Shows game names only (as on the public boards): no ids, no e-mails, nothing private.
//   Test: recap.html?demo=1 shows made-up numbers (nothing is read from the server).
(() => {
  const T = (k, v) => VALPLang.t(k, v);
  VALPLang.add({
    en: {
      'rc.back': '⬅ Town', 'rc.arcade': '🕹️ Arcade', 'rc.title': 'Weekly Town Recap', 'rc.tagline': 'What happened in VALP Town this week',
      'rc.tabLast': 'Last week', 'rc.tabNow': 'This week so far', 'rc.loading': 'Loading…',
      'rc.kicker': 'VALP TOWN WEEKLY', 'rc.head': 'Town Recap', 'rc.live': 'still going', 'rc.weekOf': '{a} – {b}',
      'rc.players': 'players in games', 'rc.stamps': 'stamps', 'rc.ornaments': 'ornaments hung', 'rc.newbies': 'new residents',
      'rc.tree': '🎄 Christmas tree', 'rc.treeLine': '<b>{w}</b> ornaments hung this week by {p} people. The tree has <b>{t}</b> now.',
      'rc.treeAll': 'The tree has <b>{t}</b> ornaments.', 'rc.treeStar': '⭐ The star is lit!', 'rc.treeNext': 'Next light at {g} ornaments',
      'rc.treeTop': 'Most ornaments: {list}',
      'rc.boss': '👹 Weekend world boss', 'rc.bossWin': 'Giant Frank was <b>defeated</b>! Final hit: {k}', 'rc.bossLose': 'Giant Frank survived with {pct}% health left.',
      'rc.bossLine': '{p} players, {r} runs, {d} damage', 'rc.bossTop': 'Top damage: {list}',
      'rc.champs': '🏆 Champions of the week', 'rc.champsNone': 'No scores on the boards this week.',
      'rc.king': '📮 Stamp king', 'rc.kingLine': '{n} stamps this week', 'rc.kingAlso': 'Also: {list}',
      'rc.new': '🏡 Welcome, new residents!', 'rc.newMore': '+{n} more',
      'rc.quiet': 'A quiet week in town. 🌙 Come and play so next week\'s recap is full!',
      'rc.footer': 'gudtjr8989.github.io/valp-town', 'rc.guest': 'visitor',
      'rc.partial': '<b>Short version.</b> Stamps and new residents appear after a leader finishes the server update (recap.sql).',
      'rc.offline': '<b>Cannot reach the server.</b> Try again in a moment.',
      'rc.demo': '<b>Demo:</b> made-up numbers for testing.',
      'rc.save': '🖼️ Save as image', 'rc.share': '📤 Share', 'rc.copy': '📋 Copy text for Discord',
      'rc.saved': 'Picture saved! Post it in Discord 🎉', 'rc.copied': 'Copied! Paste it in Discord or chat.', 'rc.copyFail': 'Could not copy. Select the text and copy it yourself.',
      'rc.longPress': 'Press and hold the picture to save it (phone), or right-click it (PC).', 'rc.close': 'Close',
      'rc.hint': 'Post the picture or the text in the alliance Discord or chat. Only game names are shown: nothing private.',
      'rc.foot': 'A week starts on Monday at 00:00 UTC (09:00 Korea, 07:00 Vietnam). Champions are the best score of the week on each online score board.',
      'rc.u.waves': 'wave {w}'
    },
    ko: {
      'rc.back': '⬅ 마을', 'rc.arcade': '🕹️ 오락실', 'rc.title': '주간 마을 소식', 'rc.tagline': '이번 주 발프타운에서 있었던 일',
      'rc.tabLast': '지난주', 'rc.tabNow': '이번 주 (진행 중)', 'rc.loading': '불러오는 중…',
      'rc.kicker': 'VALP TOWN WEEKLY', 'rc.head': '주간 마을 소식', 'rc.live': '진행 중', 'rc.weekOf': '{a} – {b}',
      'rc.players': '게임한 사람', 'rc.stamps': '출석 도장', 'rc.ornaments': '단 장식', 'rc.newbies': '새 주민',
      'rc.tree': '🎄 크리스마스 트리', 'rc.treeLine': '이번 주 {p}명이 장식 <b>{w}</b>개를 달았어요. 지금 트리에는 <b>{t}</b>개!',
      'rc.treeAll': '트리 장식 <b>{t}</b>개.', 'rc.treeStar': '⭐ 별에 불이 켜졌어요!', 'rc.treeNext': '다음 불빛: 장식 {g}개',
      'rc.treeTop': '가장 많이 단 사람: {list}',
      'rc.boss': '👹 주말 월드보스', 'rc.bossWin': '거대 프랭크 <b>처치 성공</b>! 마지막 한 방: {k}', 'rc.bossLose': '거대 프랭크가 체력 {pct}%를 남기고 버텼어요.',
      'rc.bossLine': '{p}명 참여, {r}판, 피해 {d}', 'rc.bossTop': '피해 순위: {list}',
      'rc.champs': '🏆 이번 주 챔피언', 'rc.champsNone': '이번 주 점수판 기록이 없어요.',
      'rc.king': '📮 출석왕', 'rc.kingLine': '이번 주 도장 {n}개', 'rc.kingAlso': '그다음: {list}',
      'rc.new': '🏡 새 주민을 환영해요!', 'rc.newMore': '외 {n}명',
      'rc.quiet': '조용한 한 주였어요. 🌙 다음 주 소식을 함께 채워 봐요!',
      'rc.footer': 'gudtjr8989.github.io/valp-town', 'rc.guest': '방문자',
      'rc.partial': '<b>간단 버전이에요.</b> 출석왕과 새 주민은 운영진이 서버 업데이트(recap.sql)를 마치면 나와요.',
      'rc.offline': '<b>서버에 연결할 수 없어요.</b> 잠시 후 다시 해 보세요.',
      'rc.demo': '<b>데모:</b> 시험용으로 만든 숫자예요.',
      'rc.save': '🖼️ 이미지로 저장', 'rc.share': '📤 공유', 'rc.copy': '📋 디스코드용 글 복사',
      'rc.saved': '그림 저장 완료! 디스코드에 올려 보세요 🎉', 'rc.copied': '복사했어요! 디스코드나 단톡방에 붙여 넣으세요.', 'rc.copyFail': '복사하지 못했어요. 글을 직접 선택해서 복사해 주세요.',
      'rc.longPress': '휴대폰: 그림을 길게 눌러 저장 · PC: 오른쪽 클릭으로 저장', 'rc.close': '닫기',
      'rc.hint': '그림이나 글을 연맹 디스코드·단톡방에 올려 보세요. 게임 닉네임만 나오고 개인 정보는 없어요.',
      'rc.foot': '한 주는 월요일 UTC 0시(한국 오전 9시, 베트남 오전 7시)에 시작해요. 챔피언은 온라인 점수판마다 그 주 최고 점수예요.',
      'rc.u.waves': '{w}웨이브'
    },
    vi: {
      'rc.back': '⬅ Thị trấn', 'rc.arcade': '🕹️ Khu trò chơi', 'rc.title': 'Bản tin tuần', 'rc.tagline': 'Tuần này ở VALP Town có gì',
      'rc.tabLast': 'Tuần trước', 'rc.tabNow': 'Tuần này', 'rc.loading': 'Đang tải…',
      'rc.kicker': 'VALP TOWN WEEKLY', 'rc.head': 'Bản tin thị trấn', 'rc.live': 'đang diễn ra', 'rc.weekOf': '{a} – {b}',
      'rc.players': 'người chơi', 'rc.stamps': 'con tem', 'rc.ornaments': 'đồ trang trí', 'rc.newbies': 'cư dân mới',
      'rc.tree': '🎄 Cây thông Noel', 'rc.treeLine': '{p} người đã treo <b>{w}</b> đồ trang trí tuần này. Cây giờ có <b>{t}</b>.',
      'rc.treeAll': 'Cây có <b>{t}</b> đồ trang trí.', 'rc.treeStar': '⭐ Ngôi sao đã sáng!', 'rc.treeNext': 'Đèn tiếp theo: {g} đồ trang trí',
      'rc.treeTop': 'Treo nhiều nhất: {list}',
      'rc.boss': '👹 Trùm cuối tuần', 'rc.bossWin': 'Frank Khổng Lồ đã <b>bị hạ</b>! Đòn cuối: {k}', 'rc.bossLose': 'Frank Khổng Lồ còn sống với {pct}% máu.',
      'rc.bossLine': '{p} người chơi, {r} lượt, {d} sát thương', 'rc.bossTop': 'Sát thương cao nhất: {list}',
      'rc.champs': '🏆 Nhà vô địch tuần', 'rc.champsNone': 'Tuần này chưa có điểm trên bảng.',
      'rc.king': '📮 Vua điểm danh', 'rc.kingLine': '{n} tem tuần này', 'rc.kingAlso': 'Tiếp theo: {list}',
      'rc.new': '🏡 Chào mừng cư dân mới!', 'rc.newMore': '+{n} người nữa',
      'rc.quiet': 'Một tuần yên ắng. 🌙 Hãy đến chơi để bản tin tuần sau thật vui!',
      'rc.footer': 'gudtjr8989.github.io/valp-town', 'rc.guest': 'khách',
      'rc.partial': '<b>Bản rút gọn.</b> Tem và cư dân mới sẽ hiện khi trưởng nhóm cập nhật máy chủ (recap.sql).',
      'rc.offline': '<b>Không kết nối được máy chủ.</b> Hãy thử lại sau.',
      'rc.demo': '<b>Demo:</b> số liệu giả để thử.',
      'rc.save': '🖼️ Lưu thành ảnh', 'rc.share': '📤 Chia sẻ', 'rc.copy': '📋 Chép chữ cho Discord',
      'rc.saved': 'Đã lưu ảnh! Đăng lên Discord nhé 🎉', 'rc.copied': 'Đã chép! Dán vào Discord hoặc nhóm chat.', 'rc.copyFail': 'Không chép được. Hãy tự chọn chữ và chép.',
      'rc.longPress': 'Điện thoại: nhấn giữ ảnh để lưu · Máy tính: nhấp chuột phải', 'rc.close': 'Đóng',
      'rc.hint': 'Đăng ảnh hoặc chữ lên Discord hay nhóm chat của liên minh. Chỉ có tên trong game, không có thông tin riêng.',
      'rc.foot': 'Một tuần bắt đầu thứ Hai lúc 00:00 UTC (07:00 Việt Nam, 09:00 Hàn Quốc). Nhà vô địch là điểm cao nhất tuần trên mỗi bảng điểm online.',
      'rc.u.waves': 'đợt {w}'
    }
  });

  // score boards (same ids as js/scores.js). [emoji, en, ko, vi, unit]
  const GAMES = {
    jump: ['🐸', 'Fruckee Jump', '프럭키 점프', 'Fruckee Nhảy'], flies: ['🪰', 'Fly Catcher', '파리 잡기', 'Bắt ruồi'],
    merge: ['🧩', 'VALP Merge', '발프 합치기', 'VALP Ghép'], breaker: ['🧱', 'Tower Breaker', '타워 브레이커', 'Phá tháp'],
    balloon: ['🎈', 'Balloon Bunny', '풍선 토끼', 'Thỏ bóng bay'], blocks: ['🟦', 'VALP Blocks', '발프 블록', 'Khối VALP'],
    hop: ['🐸', 'Road Hop', '폴짝 건너기', 'Nhảy qua đường'],
    reaction: ['⚡', 'Reaction Test', '반응속도', 'Phản xạ', 'ms'], reaction_trap: ['⚡', 'Reaction (trap)', '반응속도 (함정)', 'Phản xạ (bẫy)', 'ms'],
    typing_ko: ['⌨️', 'Typing (Korean)', '타자 (한글)', 'Gõ phím (Hàn)', 'spm'], typing_en: ['⌨️', 'Typing (English)', '타자 (영어)', 'Gõ phím (Anh)', 'spm'],
    typing_mix: ['⌨️', 'Typing (mixed)', '타자 (섞어서)', 'Gõ phím (trộn)', 'spm'],
    fish_derby: ['🎣', 'Fishing Derby', '낚시 대회', 'Thi câu cá', 'fish'], run: ['🏃', 'VALP Dash', '발프 질주', 'VALP Chạy'],
    defense_week: ['🛡️', 'Defense Challenge', '디펜스 주간 도전', 'Thử thách phòng thủ', 'wave']
  };
  const TREE_GOALS = [10, 25, 45, 70];          // js/town_xmas.js: light strings 1-3, then the star
  const qs = new URLSearchParams(location.search);
  const DEMO = qs.get('demo') === '1';
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/&(amp|lt|gt|quot|#39);/g, (m, k) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }[k]));
  const isMissing = m => /Could not find the function|schema cache|does not exist|PGRST202|404/i.test(String(m || ''));
  const lc = () => ({ ko: 'ko-KR', vi: 'vi-VN' }[VALPLang.get()] || 'en-US');
  const num = n => Number(n || 0).toLocaleString(lc());
  const gameName = g => { const r = GAMES[g]; if (!r) return g; const l = VALPLang.get(); return l === 'ko' ? r[2] : l === 'vi' ? r[3] : r[1]; };
  function scoreText(g, v) {
    const u = GAMES[g] && GAMES[g][4];
    if (u === 'fish') return (Math.floor(v / 100) / 10).toFixed(1) + ' cm';
    if (u === 'wave') return T('rc.u.waves', { w: Math.floor(v / 1000) });
    if (u === 'ms') return num(v) + 'ms';
    if (u === 'spm') return num(v) + (VALPLang.get() === 'ko' ? '타' : ' spm');
    return num(v);
  }
  const personName = (n, guest) => (guest ? '🧳 ' : '') + n;
  const sb = () => (window.VALP && VALP.sb) || null;

  // ---------- week dates (Monday 00:00 UTC) ----------
  function weekOf(ago) {
    const d = new Date(), day = (d.getUTCDay() + 6) % 7;     // 0 = Monday
    const mon = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day - 7 * ago);
    const iso = ms => new Date(ms).toISOString().slice(0, 10);
    return { from: iso(mon), to: iso(mon + 6 * 864e5), sat: iso(mon + 5 * 864e5) };
  }
  function dayText(iso) {
    const d = new Date(iso + 'T12:00:00Z');
    return d.toLocaleDateString(lc(), { month: 'short', day: 'numeric', weekday: 'short', timeZone: 'UTC' });
  }

  // ---------- data ----------
  const cache = {};
  let ago = 1, data = null, state = 'loading';   // state: loading | ok | partial | offline | demo

  async function call(name, args) {
    const c = sb(); if (!c || !c.rpc) return { error: 'offline' };
    try { const r = await c.rpc(name, args || {}); return r.error ? { error: r.error.message || String(r.error) } : { data: r.data }; }
    catch (e) { return { error: String(e && e.message || e) }; }
  }
  async function load(a) {
    if (DEMO) return { st: 'demo', d: demo(a) };
    const r = await call('recap_week', { p_ago: a });
    if (!r.error && r.data) return { st: 'ok', d: typeof r.data === 'string' ? JSON.parse(r.data) : r.data };
    if (r.error && !isMissing(r.error)) console.warn('recap_week:', r.error);
    return fallback(a);
  }
  // before recap.sql is run: what the existing calls can tell (score boards, tree, world boss)
  async function fallback(a) {
    const w = weekOf(a), period = a === 0 ? 'week' : 'lastweek';
    const d = { from: w.from, to: w.to, ago: a, done: a > 0, games: [], players: null, tree: null, boss: null, stamps: null, newbies: null };
    let any = false;
    if (a <= 1) {
      const res = await Promise.all(Object.keys(GAMES).map(g => call('scores_top', { p_game: g, p_period: period, p_limit: 1 }).then(r => [g, r])));
      for (const [g, r] of res) {
        if (r.error) continue;
        any = true;
        const top = Array.isArray(r.data) && r.data[0];
        if (top) d.games.push({ g, n: top.name, guest: !!top.is_guest, s: top.score, p: null });
      }
    }
    const x = await call('get_xmas');
    if (!x.error && x.data) { any = true; d.tree = { week: null, total: x.data.total || 0, people: null, top: null }; }
    const b = await call('worldboss_status', {});
    const row = !b.error && Array.isArray(b.data) ? b.data[0] : null;
    if (row) any = true;
    if (row && row.week === w.sat && row.max_hp) {
      const t = await call('worldboss_top', { p_week: w.sat });
      d.boss = { max_hp: row.max_hp, dealt: row.dealt, runs: row.runs, players: row.players, killed: !!row.killed_at, killer: row.killer,
                 top: (!t.error && Array.isArray(t.data) ? t.data : []).slice(0, 3).map(r => ({ n: r.name, g: r.is_guest, d: r.dmg })) };
    }
    return { st: any ? 'partial' : 'offline', d };
  }
  function demo(a) {
    const w = weekOf(a);
    return { from: w.from, to: w.to, ago: a, done: a > 0, players: 23,
      tree: { week: 41, total: 52, people: 9, top: [{ n: 'Fruckee', c: 12 }, { n: 'Dunk', c: 9 }, { n: 'Tamgu', c: 7 }] },
      boss: { max_hp: 120000, dealt: 131200, runs: 48, players: 14, killed: true, killer: 'Dunk',
              top: [{ n: 'Dunk', g: false, d: 28400 }, { n: 'Fruckee', g: false, d: 22100 }, { n: 'Snowman', g: true, d: 9800 }] },
      games: [{ g: 'jump', n: 'Fruckee', guest: false, s: 18450, p: 12 }, { g: 'run', n: 'Dunk', guest: false, s: 52310, p: 10 },
              { g: 'blocks', n: 'Tamgu', guest: false, s: 88200, p: 8 }, { g: 'reaction', n: 'Snowman', guest: true, s: 212, p: 8 },
              { g: 'fish_derby', n: 'Hohoia', guest: false, s: 187307, p: 6 }, { g: 'typing_ko', n: 'Blue Rabbit', guest: false, s: 512, p: 5 },
              { g: 'defense_week', n: 'Dont Sleeping', guest: false, s: 31042, p: 4 }],
      stamps: { total: 96, people: 21, top: [{ n: 'Tamgu', pic: 'images/character/tamgu_pixel.png', c: 7 }, { n: 'Fruckee', pic: 'images/character/fruckee_pixel.png', c: 7 }, { n: 'Dunk', c: 6 }] },
      newbies: { count: 3, list: [{ n: 'Gaebulbul', pic: 'images/character/gaebulbul_pixel.png' }, { n: 'Caster', pic: 'images/character/caster_pixel.png' }, { n: 'Nezuko', pic: null }] } };
  }

  // ---------- what goes on the recap (one list, used by the page, the picture and the text) ----------
  function model(d) {
    const tree = d.tree, boss = d.boss, games = (d.games || []).filter(x => GAMES[x.g]);
    const st = d.stamps, nb = d.newbies;
    const stats = [];
    if (d.players != null) stats.push(['🕹️', d.players, T('rc.players')]);
    if (st) stats.push(['📮', st.total, T('rc.stamps')]);
    if (tree && tree.week != null) stats.push(['🎄', tree.week, T('rc.ornaments')]);
    if (nb) stats.push(['🏡', nb.count, T('rc.newbies')]);
    const quiet = !games.length && !(tree && (tree.week || (tree.week == null && tree.total))) && !(boss && boss.dealt) && !(st && st.total) && !(nb && nb.count);
    let treeM = null;
    if (tree && (tree.total || tree.week)) {
      const next = TREE_GOALS.find(g => g > tree.total);
      treeM = { line: tree.week != null ? T('rc.treeLine', { w: num(tree.week), p: num(tree.people), t: num(tree.total) }) : T('rc.treeAll', { t: num(tree.total) }),
                pct: Math.min(1, tree.total / TREE_GOALS[TREE_GOALS.length - 1]),
                sub: next ? T('rc.treeNext', { g: next }) : T('rc.treeStar'),
                top: tree.top && tree.top.length ? T('rc.treeTop', { list: tree.top.map(x => x.n + ' ' + x.c).join(', ') }) : '' };
    }
    let bossM = null;
    if (boss && boss.max_hp && boss.dealt) {
      const left = Math.max(0, Math.round(100 * (1 - boss.dealt / boss.max_hp)));
      bossM = { line: boss.killed ? T('rc.bossWin', { k: esc(boss.killer || '?') }) : T('rc.bossLose', { pct: left }),
                pct: Math.min(1, boss.dealt / boss.max_hp), killed: boss.killed,
                sub: T('rc.bossLine', { p: num(boss.players), r: num(boss.runs), d: num(boss.dealt) }),
                top: boss.top && boss.top.length ? T('rc.bossTop', { list: boss.top.map(x => personName(x.n, x.g) + ' ' + num(x.d)).join(', ') }) : '' };
    }
    const champs = games.map(x => ({ e: GAMES[x.g][0], game: gameName(x.g), who: personName(x.n, x.guest), score: scoreText(x.g, x.s) }));
    let king = null;
    if (st && st.top && st.top.length) {
      const k = st.top[0];
      king = { n: k.n, pic: k.pic, line: T('rc.kingLine', { n: k.c }),
               also: st.top.length > 1 ? T('rc.kingAlso', { list: st.top.slice(1).map(x => x.n + ' ' + x.c).join(', ') }) : '' };
    }
    const newbies = nb && nb.count ? { list: nb.list || [], more: Math.max(0, nb.count - (nb.list || []).length) } : null;
    const dates = T('rc.weekOf', { a: dayText(d.from), b: dayText(d.to) });
    return { dates, live: !d.done, stats, quiet, tree: treeM, boss: bossM, champs, king, newbies };
  }

  // ---------- page ----------
  function render() {
    const m = model(data), pic = (u, alt) => u ? `<img src="${esc(u)}" alt="${esc(alt)}" onerror="this.replaceWith('🙂')">` : '🙂';
    let h = `<div class="ph"><div class="k">${esc(T('rc.kicker'))}</div><h2>📰 ${esc(T('rc.head'))}</h2>`
      + `<div class="d">${esc(m.dates)}</div>${m.live ? `<span class="live">● ${esc(T('rc.live'))}</span>` : ''}</div>`;
    if (m.stats.length) h += `<div class="stats">${m.stats.map(s => `<div class="stat"><div class="e">${s[0]}</div><div class="v">${esc(num(s[1]))}</div><div class="l">${esc(s[2])}</div></div>`).join('')}</div>`;
    if (m.quiet) h += `<div class="quiet">${esc(T('rc.quiet'))}</div>`;
    if (m.tree) h += `<div class="sec"><h3>${esc(T('rc.tree'))}</h3><div class="box">${m.tree.line}<div class="bar"><i style="width:${Math.round(m.tree.pct * 100)}%"></i></div>`
      + `<div class="small">${esc(m.tree.sub)}${m.tree.top ? ' · ' + esc(m.tree.top) : ''}</div></div></div>`;
    if (m.boss) h += `<div class="sec"><h3>${esc(T('rc.boss'))}</h3><div class="box">${m.boss.line}<div class="bar boss"><i style="width:${Math.round(m.boss.pct * 100)}%"></i></div>`
      + `<div class="small">${esc(m.boss.sub)}</div>${m.boss.top ? `<div class="small">${esc(m.boss.top)}</div>` : ''}</div></div>`;
    if (m.champs.length) h += `<div class="sec"><h3>${esc(T('rc.champs'))}</h3><div class="champs">`
      + m.champs.map(c => `<div class="champ"><div class="ge">${c.e}</div><div class="gt"><div class="gn">${esc(c.game)}</div><div class="pn">${esc(c.who)}</div><div class="sc">${esc(c.score)}</div></div></div>`).join('') + `</div></div>`;
    else if (!m.quiet && data.games) h += `<div class="sec"><h3>${esc(T('rc.champs'))}</h3><div class="box small">${esc(T('rc.champsNone'))}</div></div>`;
    if (m.king) h += `<div class="sec"><h3>${esc(T('rc.king'))}</h3><div class="box king"><div class="pic"><span class="crown">👑</span>${pic(m.king.pic, m.king.n)}</div>`
      + `<div><b>${esc(m.king.n)}</b><div>${esc(m.king.line)}</div>${m.king.also ? `<div class="small">${esc(m.king.also)}</div>` : ''}</div></div></div>`;
    if (m.newbies) h += `<div class="sec"><h3>${esc(T('rc.new'))}</h3><div class="box people">`
      + m.newbies.list.map(p => `<div class="person"><div class="pic">${pic(p.pic, p.n)}</div><span>${esc(p.n)}</span></div>`).join('')
      + (m.newbies.more ? `<div class="person"><div class="pic">➕</div><span>${esc(T('rc.newMore', { n: m.newbies.more }))}</span></div>` : '') + `</div></div>`;
    h += `<div class="pf">${esc(T('rc.footer'))}</div>`;
    $('paper').innerHTML = h;
    const n = $('notice');
    const note = state === 'partial' ? 'rc.partial' : state === 'offline' ? 'rc.offline' : state === 'demo' ? 'rc.demo' : '';
    n.hidden = !note; if (note) n.innerHTML = T(note);
  }
  async function show(a) {
    ago = a;
    $('tabLast').setAttribute('aria-selected', String(a === 1));
    $('tabNow').setAttribute('aria-selected', String(a === 0));
    if (!cache[a]) { $('paper').innerHTML = `<div class="quiet">${esc(T('rc.loading'))}</div>`; cache[a] = await load(a); }
    if (ago !== a) return;
    state = cache[a].st; data = cache[a].d;
    render();
  }

  // ---------- plain text (Discord / KakaoTalk) ----------
  function text() {
    const m = model(data), S = [], sec = (...a) => S.push(a.filter(Boolean).join('\n'));
    sec(`📰 **VALP Town – ${strip(T('rc.head'))}** (${m.dates}${m.live ? ', ' + T('rc.live') : ''})`,
        m.stats.length && m.stats.map(s => `${s[0]} ${num(s[1])} ${s[2]}`).join(' · '), m.quiet && T('rc.quiet'));
    if (m.tree) sec(`**${T('rc.tree')}**`, strip(m.tree.line) + ' ' + m.tree.sub, m.tree.top);
    if (m.boss) sec(`**${T('rc.boss')}**`, strip(m.boss.line), m.boss.sub, m.boss.top);
    if (m.champs.length) sec(`**${T('rc.champs')}**`, ...m.champs.map(c => `${c.e} ${c.game}: ${c.who} (${c.score})`));
    if (m.king) sec(`**${T('rc.king')}**`, `👑 ${m.king.n} – ${m.king.line}`, m.king.also);
    if (m.newbies) sec(`**${T('rc.new')}**`, m.newbies.list.map(p => p.n).join(', ') + (m.newbies.more ? ' ' + T('rc.newMore', { n: m.newbies.more }) : ''));
    sec('🏡 https://gudtjr8989.github.io/valp-town/recap.html');
    return S.join('\n\n');
  }
  async function copyText() {
    const s = text();
    try { await navigator.clipboard.writeText(s); toast(T('rc.copied')); return; } catch (e) { /* older phones: fall through */ }
    const ta = document.createElement('textarea'); ta.value = s; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    toast(T(ok ? 'rc.copied' : 'rc.copyFail'));
  }

  // ---------- picture (canvas, 1080 wide) ----------
  const loadImg = src => new Promise(res => { if (!src) return res(null); const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  async function picture() {
    try { await document.fonts.load('28px Galmuri11'); await document.fonts.load('bold 28px Galmuri11'); } catch (e) { /* system font */ }
    const m = model(data), W = 1080, P = 56, FONT = "Galmuri11, 'Trebuchet MS', sans-serif";
    const pics = {};
    const want = [m.king && m.king.pic, ...(m.newbies ? m.newbies.list.map(p => p.pic) : [])].filter(Boolean);
    await Promise.all(want.map(async u => { pics[u] = await loadImg(u); }));
    const cv = document.createElement('canvas'); cv.width = W; cv.height = 4200;
    const c = cv.getContext('2d'); c.imageSmoothingEnabled = false;
    const INK = '#3b2a14', BROWN = '#7a3f12', SOFT = '#6b5536', PAPER = '#f6ecd2', CARD = '#fffaf0', EDGE = '#d8c49a';
    c.fillStyle = PAPER; c.fillRect(0, 0, W, cv.height);
    const font = (px, bold) => { c.font = `${bold ? 'bold ' : ''}${px}px ${FONT}`; };
    const center = (s, y, px, col, bold) => { font(px, bold); c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, W / 2, y); c.textAlign = 'left'; };
    // wrap text to a width; returns the y after the last line
    const wrap = (s, x, y, w, px, col, bold, lh) => {
      font(px, bold); c.fillStyle = col; lh = lh || Math.round(px * 1.4);
      const words = String(s).split(/(\s+)/); let line = '';
      for (const wd of words) {
        const t = line + wd;
        if (c.measureText(t).width > w && line.trim()) { c.fillText(line.trim(), x, y); y += lh; line = wd.trimStart(); } else line = t;
      }
      if (line.trim()) { c.fillText(line.trim(), x, y); y += lh; }
      return y;
    };
    const rrect = (x, y, w, h, r, fill, stroke, lw) => {
      c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
      if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 3; c.stroke(); }
    };
    const bar = (x, y, w, pct, a, b) => {
      rrect(x, y, w, 26, 13, '#e6d6b0', INK, 4);
      if (pct > 0) { const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, a); g.addColorStop(1, b); rrect(x + 3, y + 3, Math.max(20, (w - 6) * pct), 20, 10, g); }
    };
    const face = (img, x, y, s) => { if (img) { const k = Math.min(s / img.width, s / img.height); c.drawImage(img, x + (s - img.width * k) / 2, y + (s - img.height * k) / 2, img.width * k, img.height * k); } else { font(s * 0.7); c.textAlign = 'center'; c.fillText('🙂', x + s / 2, y + s * 0.78); c.textAlign = 'left'; } };
    const heading = (s, y) => { font(38, true); c.fillStyle = BROWN; c.fillText(s, P, y + 20); return y + 44; };

    let y = 86;
    center(T('rc.kicker').split('').join(' '), y, 24, '#8a6d3b'); y += 70;
    center('📰 ' + T('rc.head'), y, 62, BROWN, true); y += 54;
    center(m.dates + (m.live ? '  ● ' + T('rc.live') : ''), y, 30, SOFT); y += 34;
    c.setLineDash([14, 10]); c.strokeStyle = '#c9b48a'; c.lineWidth = 4; c.beginPath(); c.moveTo(P, y); c.lineTo(W - P, y); c.stroke(); c.setLineDash([]);
    y += 30;
    if (m.stats.length) {
      const n = m.stats.length, gap = 16, w = (W - 2 * P - gap * (n - 1)) / n;
      m.stats.forEach((s, i) => {
        const x = P + i * (w + gap);
        rrect(x, y, w, 170, 14, CARD, EDGE, 4);
        font(44); c.textAlign = 'center'; c.fillStyle = INK; c.fillText(s[0], x + w / 2, y + 58);
        font(48, true); c.fillStyle = BROWN; c.fillText(num(s[1]), x + w / 2, y + 116);
        font(22); c.fillStyle = SOFT; c.fillText(s[2], x + w / 2, y + 152, w - 12); c.textAlign = 'left';
      });
      y += 200;
    }
    if (m.quiet) { y = wrap(T('rc.quiet'), P, y + 30, W - 2 * P, 30, SOFT) + 10; }
    const boxSec = (title, draw) => {      // title, then a card whose height comes from what draw() writes
      y = heading(title, y + 40);
      const top = y;
      const h = draw(true, top);            // dry run: only measures the height
      rrect(P, top, W - 2 * P, h, 14, CARD, EDGE, 4);
      draw(false, top);
      y = top + h;
    };
    const lines = (dry, top, items) => {    // items: [text, px, col, bold] or {bar:[pct,a,b]}
      let yy = top + 48; const x = P + 26, w = W - 2 * P - 52;
      for (const it of items) {
        if (!it) continue;
        if (it.bar) { if (!dry) bar(x, yy - 18, w, it.bar[0], it.bar[1], it.bar[2]); yy += 40; continue; }
        if (dry) { font(it[1], it[3]); const words = String(it[0]).split(' '); let ln = '', n = 1; for (const wd of words) { const t = ln ? ln + ' ' + wd : wd; if (c.measureText(t).width > w && ln) { n++; ln = wd; } else ln = t; } yy += n * Math.round(it[1] * 1.4); }
        else yy = wrap(it[0], x, yy, w, it[1], it[2], it[3]);
      }
      return yy - top - 8;
    };
    if (m.tree) boxSec(T('rc.tree'), (dry, top) => lines(dry, top, [[strip(m.tree.line), 30, INK], { bar: [m.tree.pct, '#3f9f5a', '#7bd36b'] }, [m.tree.sub, 24, SOFT], m.tree.top && [m.tree.top, 24, SOFT]]));
    if (m.boss) boxSec(T('rc.boss'), (dry, top) => lines(dry, top, [[strip(m.boss.line), 30, INK], { bar: [m.boss.pct, '#c0392b', '#ff7a59'] }, [m.boss.sub, 24, SOFT], m.boss.top && [m.boss.top, 24, SOFT]]));
    if (m.champs.length) {
      y = heading(T('rc.champs'), y + 40);
      const cols = 2, gap = 16, w = (W - 2 * P - gap) / cols, h = 112;
      m.champs.forEach((ch, i) => {
        const x = P + (i % cols) * (w + gap), yy = y + Math.floor(i / cols) * (h + gap);
        rrect(x, yy, w, h, 14, CARD, EDGE, 4);
        font(48); c.fillStyle = INK; c.fillText(ch.e, x + 18, yy + 72);
        const tx = x + 92, tw = w - 108;
        font(22); c.fillStyle = SOFT; c.fillText(ch.game, tx, yy + 34, tw);
        font(30, true); c.fillStyle = INK; c.fillText(ch.who, tx, yy + 70, tw);
        font(22); c.fillStyle = BROWN; c.fillText(ch.score, tx, yy + 98, tw);
      });
      y += Math.ceil(m.champs.length / cols) * (h + gap) - gap;
    }
    if (m.king) boxSec(T('rc.king'), (dry, top) => {
      if (!dry) { face(pics[m.king.pic], P + 26, top + 36, 112); font(40); c.textAlign = 'center'; c.fillText('👑', P + 82, top + 40); c.textAlign = 'left'; }
      const x = P + 170;
      if (!dry) { font(40, true); c.fillStyle = BROWN; c.fillText(m.king.n, x, top + 76, W - P - x - 20); font(28); c.fillStyle = INK; c.fillText(m.king.line, x, top + 120); if (m.king.also) { font(22); c.fillStyle = SOFT; c.fillText(m.king.also, x, top + 156, W - P - x - 20); } }
      return 176;
    });
    if (m.newbies) boxSec(T('rc.new'), (dry, top) => {
      const items = m.newbies.list.slice(0, 12), per = 6, cw = (W - 2 * P - 40) / per;
      if (!dry) items.forEach((p, i) => {
        const cx = P + 20 + (i % per) * cw, cy = top + 22 + Math.floor(i / per) * 150;
        face(pics[p.pic], cx + (cw - 96) / 2, cy, 96);
        font(20); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(p.n, cx + cw / 2, cy + 126, cw - 6); c.textAlign = 'left';
      });
      const rows = Math.ceil(items.length / per), more = m.newbies.more + Math.max(0, m.newbies.list.length - items.length);
      if (!dry && more) { font(22); c.fillStyle = SOFT; c.fillText(T('rc.newMore', { n: more }), P + 26, top + 22 + rows * 150 + 16); }
      return rows * 150 + 30 + (more ? 40 : 0);
    });
    y += 60;
    center('🏡 ' + T('rc.footer'), y, 26, '#8a6d3b'); y += 40;
    const out = document.createElement('canvas'); out.width = W; out.height = Math.min(cv.height, y);
    const oc = out.getContext('2d'); oc.drawImage(cv, 0, 0);
    oc.strokeStyle = '#10131b'; oc.lineWidth = 12; oc.strokeRect(6, 6, W - 12, out.height - 12);
    return out;
  }
  const fileName = () => `valp-recap-${data.from}.png`;
  async function save() {
    if (!data) return;
    const btn = $('saveBtn'); btn.disabled = true;
    try {
      const cv = await picture();
      const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove();
      openPreview(url);
      toast(T('rc.saved'));
    } catch (e) { console.warn('recap picture:', e); toast(T('rc.copyFail')); }
    finally { btn.disabled = false; }
  }
  async function share() {
    if (!data) return;
    try {
      const cv = await picture();
      const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
      const file = new File([blob], fileName(), { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], text: text() });
      else await navigator.share({ text: text() });
    } catch (e) { if (e && e.name !== 'AbortError') console.warn('recap share:', e); }
  }
  // phones (iPhone especially) often ignore the download: show the picture so it can be long-pressed
  function openPreview(url) {
    const old = $('preview'); if (old) old.remove();
    const d = document.createElement('div'); d.id = 'preview';
    d.innerHTML = `<img src="${url}" alt="${esc(T('rc.head'))}"><p>${esc(T('rc.longPress'))}</p><button type="button" class="btn">${esc(T('rc.close'))}</button>`;
    d.addEventListener('click', e => { if (e.target === d || e.target.tagName === 'BUTTON') d.remove(); });
    document.body.appendChild(d);
  }

  let toastT = 0;
  function toast(s) { const m = $('msg'); m.textContent = s; m.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { m.hidden = true; }, 3200); }

  $('tabLast').onclick = () => show(1);
  $('tabNow').onclick = () => show(0);
  $('saveBtn').onclick = save;
  $('copyBtn').onclick = copyText;
  if (navigator.share) { $('shareBtn').hidden = false; $('shareBtn').onclick = share; }
  VALPLang.onChange(() => { if (data) render(); });
  const start = qs.get('week') === 'now' ? 0 : 1;
  // a page test / curious tester: VALPRecap._debug()
  window.VALPRecap = { _debug: () => ({ state, ago, data }), text, picture };
  show(start);
})();
