// VALP Town - Arcade hub (arcade.html): one page with a card for every minigame.
//
//   GAMES below already lists every planned page (roadmap/wave_brief.md). A page that is not on the
//   site yet is checked with a HEAD request and its card stays hidden, so a new game shows up here by
//   itself the moment its page is pushed. Game threads never need to edit this file.
//   Best score: each game saves it in localStorage 'valp_best_<id>' (a number or a short text); it is shown on the card.
//   The last game you opened from here is remembered in 'valp_arcade_last' (green "Last played" tag).
VALPLang.add({
  en: {
    'ar.back': '⬅ Back to town', 'ar.random': '🎲 Random game', 'ar.title': '🕹️ VALP ARCADE',
    'ar.sub': 'Every VALP game in one place. Pick one and have fun!', 'ar.loading': 'Turning on the machines...',
    'ar.foot': 'More games are coming soon. Your best scores are saved on this device.',
    'ar.all': 'All', 'ar.solo': '🙂 Solo', 'ar.online': '👥 With friends', 'ar.daily': '📅 Daily', 'ar.tool': '🧰 Fun tools', 'ar.town': '🏘️ Town games',
    'ar.best': '🏆 Best: {v}', 'ar.new': 'NEW', 'ar.last': 'Last played', 'ar.none': 'No games here yet. Coming soon!',
    'k.solo': 'Solo', 'k.online': 'Online', 'k.coop': 'Co-op', 'k.daily': 'Daily', 'k.tool': 'Tool', 'k.cpu': 'Online + CPU'
  },
  ko: {
    'ar.back': '⬅ 마을로', 'ar.random': '🎲 아무 게임', 'ar.title': '🕹️ VALP 오락실',
    'ar.sub': 'VALP의 모든 게임이 여기 있어요. 골라서 신나게 놀아요!', 'ar.loading': '오락기 켜는 중...',
    'ar.foot': '새 게임이 계속 들어와요. 최고 점수는 이 기기에 저장돼요.',
    'ar.all': '전체', 'ar.solo': '🙂 혼자', 'ar.online': '👥 친구랑', 'ar.daily': '📅 매일', 'ar.tool': '🧰 놀이 도구', 'ar.town': '🏘️ 마을 게임',
    'ar.best': '🏆 최고: {v}', 'ar.new': 'NEW', 'ar.last': '최근 플레이', 'ar.none': '아직 게임이 없어요. 곧 나와요!',
    'k.solo': '혼자', 'k.online': '온라인', 'k.coop': '협동', 'k.daily': '매일', 'k.tool': '도구', 'k.cpu': '온라인 + 컴퓨터'
  }
});

(() => {
  // group: solo | online | daily | tool | town.  kind: the small tag at the bottom of the card.
  // [id, page, emoji, English name, Korean name, English line, Korean line, group, kind, added (YYYYMMDD, shows NEW for 14 days)]
  const GAMES = [
    ['poker', 'poker.html', '🃏', "VALP Hold'em", 'VALP 홀덤', 'Poker with friends and CPUs', '친구, 컴퓨터와 포커', 'online', 'cpu', 20261220],
    ['blocks', 'blocks.html', '🟦', 'VALP Blocks', '발프 블록', 'Fill a line, pop it!', '줄을 채워 펑!', 'solo', 'solo', 20261220],
    ['hop', 'hop.html', '🐸', 'Road Hop', '폴짝 건너기', 'Cross roads and rivers', '길과 강을 건너요', 'solo', 'solo', 20261220],
    ['match', 'match.html', '🍬', 'VALP Match 3', '발프 3매치', 'Swap and match three', '바꿔서 3개 맞추기', 'solo', 'solo', 20261220],
    ['redlight', 'redlight.html', '🚦', 'Red Light, Green Light', '무궁화 꽃이 피었습니다', 'Run, then freeze!', '달리다가 멈춰!', 'online', 'online', 20261220],
    ['jump', 'jump.html', '🐸', 'Fruckee Jump', '프럭키 점프', 'Hop higher and higher', '높이높이 뛰어올라요', 'solo', 'solo', 0],
    ['memory', 'memory.html', '🃏', 'Match the Pairs', '캐릭터 짝맞추기', 'Find the VALP twins', '같은 캐릭터 찾기', 'solo', 'solo', 0],
    ['flies', 'flies.html', '🪰', 'Fly Catcher', '파리 잡기', 'Catch flies with your tongue', '혀로 파리를 잡아요', 'solo', 'solo', 0],
    ['rhythm', 'rhythm.html', '🥁', 'Rhythm Tap', '리듬 탭', 'Tap to the beat', '박자에 맞춰 톡톡', 'solo', 'solo', 0],
    ['typing', 'typing.html', '⌨️', 'Typing Race', '타자 레이스', 'Type fast, win the race', '빨리 쳐서 1등 하기', 'online', 'online', 0],
    ['merge', 'merge.html', '🧩', 'VALP Merge', '발프 합치기', 'Merge friends into bigger ones', '합쳐서 더 크게', 'solo', 'solo', 0],
    ['breaker', 'breaker.html', '🧱', 'Tower Breaker', '타워 브레이커', 'Break every brick', '벽돌을 모두 깨요', 'solo', 'solo', 0],
    ['balloon', 'balloon.html', '🎈', 'Balloon Bunny', '풍선 토끼', 'Float up, dodge the spikes', '가시를 피해 둥실둥실', 'solo', 'solo', 0],
    ['reaction', 'reaction.html', '⚡', 'Reaction Test', '반응속도', 'How fast are you?', '얼마나 빠를까?', 'solo', 'solo', 0],
    ['four', 'four.html', '🔴', 'Frog Four', '개구리 사목', 'Four in a row', '네 개를 나란히', 'online', 'cpu', 0],
    ['omok', 'omok.html', '⚫', 'Omok', '오목', 'Five in a row', '다섯 개를 나란히', 'online', 'cpu', 0],
    ['yut', 'yut.html', '🎲', 'Yut Nori', '윷놀이', 'Throw the sticks, race home', '윷을 던져 집으로', 'online', 'cpu', 0],
    ['snowball', 'snowball.html', '❄️', 'Snowball Fight', '눈싸움', 'Team up and throw snow', '편을 나눠 눈 던지기', 'online', 'coop', 0],
    ['pond', 'pond.html', '🛡️', 'Guard the Pond', '연못 지키기', 'Protect the pond together', '다 같이 연못을 지켜요', 'online', 'coop', 0],
    ['quiz', 'quiz.html', '❓', 'VALP Quiz', '발프 퀴즈', 'Live quiz show', '실시간 퀴즈 대회', 'online', 'online', 0],
    ['draw', 'draw.html', '🎨', 'Draw & Guess', '그림 맞히기', 'Draw it, guess it', '그리고 맞혀요', 'online', 'online', 0],
    ['bingo', 'bingo.html', '🔢', 'Bingo Night', '빙고 나이트', 'Bingo with everyone', '다 같이 빙고', 'online', 'online', 0],
    ['word', 'word.html', '🔤', 'Word of the Day', '오늘의 단어', 'One new puzzle a day', '하루 한 문제', 'daily', 'daily', 0],
    ['fortune', 'fortune.html', '🥠', "Today's Fortune", '오늘의 운세', 'Open a fortune cookie', '포춘쿠키를 열어요', 'daily', 'daily', 0],
    ['photo', 'photo.html', '📸', 'Photo Booth', '포토부스', 'Take a photo with friends', '친구랑 사진 찍기', 'tool', 'tool', 0],
    ['guestbook', 'guestbook.html', '📖', 'Guestbook', '방명록', 'Leave a message', '한마디 남기기', 'tool', 'tool', 0],
    ['gallery', 'gallery.html', '👥', 'Resident Book', '주민 도감', 'Meet every resident', '모든 주민 만나기', 'tool', 'tool', 0],
    ['calendar', 'calendar.html', '📅', 'Event Calendar', '행사 달력', 'What is happening when', '언제 무슨 행사?', 'tool', 'tool', 0],
    // games that already have a place in town (also playable from here)
    ['scout', 'scout.html', '🕹️', 'Scout Survivor', '스카우트 서바이버', 'Survive the bug swarm', '벌레 떼에서 살아남기', 'town', 'solo', 0],
    ['fruckdoku', 'fruckdoku.html', '🐸', 'Fruckdoku', '프럭도쿠', '500-level puzzle', '퍼즐 500단계', 'town', 'solo', 0],
    ['volley', 'volley.html', '🏐', 'Zombie Volley', '좀비 배구', 'Volleyball vs zombies', '좀비랑 배구', 'town', 'cpu', 0],
    ['fishing', 'fishing.html', '🎣', 'Fishing', '낚시', 'Catch fish by the pond', '연못에서 물고기 잡기', 'town', 'solo', 0],
    ['fight', 'fight.html', '🥊', 'Arena', '아레나', 'Fight your friends', '친구와 한판 승부', 'town', 'online', 0],
    ['raid', 'raid.html', '🧟‍♂️', 'Frank Boss Raid', '프랭크 보스 레이드', 'Beat the boss together', '다 같이 보스 잡기', 'town', 'coop', 0]
  ].map(([id, page, ic, en, ko, dEn, dKo, group, kind, added]) => ({ id, page, ic, en, ko, dEn, dKo, group, kind, added }));
  const GROUPS = ['solo', 'online', 'daily', 'tool', 'town'];
  const LAST_KEY = 'valp_arcade_last', FILTER_KEY = 'valp_arcade_filter';
  const NEW_DAYS = 14;

  const $ = id => document.getElementById(id);
  const t = (k, v) => VALPLang.t(k, v);
  const ko = () => VALPLang.get() === 'ko';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };

  let live = [];                       // the games whose page exists
  let filter = ls(FILTER_KEY) || 'all';
  if (filter !== 'all' && !GROUPS.includes(filter)) filter = 'all';

  // Does the page exist on the site? HEAD is tiny; if HEAD is refused (some hosts), try GET.
  async function exists(page) {
    try {
      let r = await fetch(page, { method: 'HEAD', cache: 'no-store' });
      if (r.status === 405 || r.status === 501) r = await fetch(page, { cache: 'no-store' });
      return r.ok;
    } catch (e) { return false; }
  }

  function bestText(id) {
    const v = ls('valp_best_' + id);
    if (v == null || v === '') return '';
    const n = Number(v);
    return Number.isFinite(n) ? n.toLocaleString() : String(v).slice(0, 24);
  }
  const isNew = g => {
    if (!g.added) return false;
    const s = String(g.added), d = new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8));
    return Date.now() - d.getTime() < NEW_DAYS * 864e5;
  };

  function card(g, last) {
    const best = bestText(g.id);
    const kindClass = g.kind === 'daily' ? 'daily' : (g.kind === 'solo' || g.kind === 'tool') ? '' : 'online';
    const badge = last === g.id ? `<span class="badge last">${esc(t('ar.last'))}</span>` : isNew(g) ? `<span class="badge">${esc(t('ar.new'))}</span>` : '';
    return `<a class="card" href="${esc(g.page)}" data-id="${esc(g.id)}">${badge}
      <span class="ic">${g.ic}</span>
      <span class="nm">${esc(ko() ? g.ko : g.en)}</span>
      <span class="ds">${esc(ko() ? g.dKo : g.dEn)}</span>
      ${best ? `<span class="best">${esc(t('ar.best', { v: best }))}</span>` : ''}
      <span class="kd ${kindClass}">${esc(t('k.' + g.kind))}</span></a>`;
  }

  function render() {
    const groupsLive = GROUPS.filter(gr => live.some(g => g.group === gr));
    if (filter !== 'all' && !groupsLive.includes(filter)) filter = 'all';
    $('filters').innerHTML = ['all', ...groupsLive].map(f =>
      `<button type="button" data-f="${f}" class="${f === filter ? 'on' : ''}">${esc(t('ar.' + f))}</button>`).join('');
    const last = ls(LAST_KEY);
    const show = filter === 'all' ? groupsLive : [filter];
    const html = show.map(gr => {
      const list = live.filter(g => g.group === gr);
      return `<h3 class="sec">${esc(t('ar.' + gr))}</h3><div class="grid">${list.map(g => card(g, last)).join('')}</div>`;
    }).join('');
    $('list').innerHTML = html || `<p class="empty">${esc(t('ar.none'))}</p>`;
    $('randomBtn').style.display = live.length < 2 ? 'none' : '';
  }

  $('filters').addEventListener('click', e => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    filter = b.dataset.f; lsSet(FILTER_KEY, filter); render();
  });
  $('list').addEventListener('click', e => {
    const a = e.target.closest('.card');
    if (a) lsSet(LAST_KEY, a.dataset.id);
  });
  $('randomBtn').onclick = () => {
    const pool = live.filter(g => g.group !== 'tool');
    const g = (pool.length ? pool : live)[Math.floor(Math.random() * (pool.length || live.length))];
    if (!g) return;
    lsSet(LAST_KEY, g.id); location.href = g.page;
  };
  VALPLang.onChange(render);
  // coming back with the browser's Back button: scores may have changed
  window.addEventListener('pageshow', e => { if (e.persisted && live.length) render(); });

  (async () => {
    const ok = await Promise.all(GAMES.map(g => exists(g.page)));
    live = GAMES.filter((g, i) => ok[i]);
    $('loading').hidden = true;
    render();
  })();
})();
