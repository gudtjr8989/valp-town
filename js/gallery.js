// VALP Town - 👥 Resident Book (gallery.html, 2026-12-20)
//   Every resident of the town with their character, in sign-up order.
//   Data: get_residents() (game name, character, honorary, home_with) - open to guests too.
//   Signed-in members also see the short "about me" notes (get_member_bios, members only), as in the town.
//   Only in-game names are shown. Nothing else about a person is read or shown.
(async () => {
  VALPLang.add({
    en: {
      'gal.back': '⬅ Town', 'gal.arcade': '🕹️ Arcade', 'gal.title': 'Resident Book', 'gal.tagline': 'Everyone who lives in VALP Town',
      'gal.all': 'All', 'gal.members': '🐸 VALP members', 'gal.honorary': '🌟 Honorary', 'gal.search': 'Find a name...',
      'gal.loading': 'Loading residents...', 'gal.fail': 'Could not load the residents. Please try again later.',
      'gal.none': 'Nobody found.', 'gal.count': '{n} residents', 'gal.countOf': '{n} of {total} residents',
      'gal.member': '🐸 VALP member', 'gal.hon': '🌟 Honorary resident', 'gal.no': 'Resident #{n}', 'gal.you': 'This is you!',
      'gal.with': '🏠 Lives with {name}', 'gal.withShort': '🏠 with {name}', 'gal.ownHome': '🏠 Has a home in town',
      'gal.hill': '🏠 Lives on Honorary Hill', 'gal.bio': '💬 About me', 'gal.noBio': 'No "about me" note yet.',
      'gal.bioLogin': 'Log in as a VALP member to read "about me" notes.',
      'gal.tip': 'Tap a resident to say hi! Visit their home in town.',
      'gal.down': '⬇', 'gal.left': '⬅', 'gal.right': '➡', 'gal.up': '⬆'
    },
    ko: {
      'gal.back': '⬅ 마을', 'gal.arcade': '🕹️ 오락실', 'gal.title': '주민 도감', 'gal.tagline': 'VALP 타운에 사는 모든 주민',
      'gal.all': '전체', 'gal.members': '🐸 VALP 멤버', 'gal.honorary': '🌟 명예 주민', 'gal.search': '이름 찾기...',
      'gal.loading': '주민을 불러오는 중...', 'gal.fail': '주민 목록을 불러오지 못했어요. 잠시 뒤 다시 해 주세요.',
      'gal.none': '찾는 주민이 없어요.', 'gal.count': '주민 {n}명', 'gal.countOf': '주민 {total}명 중 {n}명',
      'gal.member': '🐸 VALP 멤버', 'gal.hon': '🌟 명예 주민', 'gal.no': '{n}번째 주민', 'gal.you': '바로 나예요!',
      'gal.with': '🏠 {name}님과 함께 살아요', 'gal.withShort': '🏠 {name}님과', 'gal.ownHome': '🏠 마을에 집이 있어요',
      'gal.hill': '🏠 명예 언덕에 살아요', 'gal.bio': '💬 자기소개', 'gal.noBio': '아직 자기소개가 없어요.',
      'gal.bioLogin': 'VALP 멤버로 로그인하면 자기소개를 볼 수 있어요.',
      'gal.tip': '주민을 눌러 인사해 보세요! 마을에서 집에도 놀러 갈 수 있어요.',
      'gal.down': '⬇', 'gal.left': '⬅', 'gal.right': '➡', 'gal.up': '⬆'
    }
  });
  const T = (k, v) => VALPLang.t(k, v), pk = v => VALPLang.pick(v);
  const $ = id => document.getElementById(id);
  const esc = VALP.esc;
  const lower = s => String(s || '').toLowerCase();

  // Special homes (same list as HOME_STYLES in town.js): what the card says about where they live
  const SPECIAL = {
    blue_rabbit: { en: 'lives in a rabbit hole', ko: '토끼굴에 살아요' },
    hohoia: { en: 'lives in Lotte Tower', ko: '롯데타워에 살아요' },
    nezuko523: { en: 'lives in a mountain cottage', ko: '산속 오두막에 살아요' },
    hdung: { en: 'lives in a mushroom cottage', ko: '버섯 오두막에 살아요' },
    noctis: { en: 'lives in a flower cottage', ko: '꽃 오두막에 살아요' },
    dunkin: { en: 'runs the Bank of Dunkin', ko: '덩킨 은행을 운영해요' },
    caster: { en: 'lives in a steam train', ko: '증기 기관차에 살아요' }
  };

  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  const isMember = !!me && !me.is_guest;
  const isMe = r => !!me && lower(r.game_name) === lower(me.game_name);

  // ---------- sprites: does <id>_walk.png exist? (checked once per character) ----------
  const sheetOk = {};
  const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  async function spriteOf(r) {
    const id = r.character_id;
    if (id && !(id in sheetOk)) sheetOk[id] = !!(await loadImg(`images/character/${id}_walk.png`));
    if (id && sheetOk[id]) return { sheet: `images/character/${id}_walk.png` };
    if (r.sprite_url) return { still: r.sprite_url };
    return {};
  }
  // a walker element: scale = screen pixels per sprite pixel (frames are 32x32), row 0 down, 1 left, 2 right, 3 up
  function walker(sp, scale, row = 0) {
    const s = 32 * scale, el = document.createElement('div');
    el.style.width = el.style.height = s + 'px';
    if (sp.sheet) {
      el.className = 'walker sheet';
      el.style.setProperty('--s', s + 'px');
      el.style.backgroundImage = `url("${sp.sheet}")`;
      el.style.backgroundSize = `${s * 3}px ${s * 4}px`;
      el.style.backgroundPositionY = `${-row * s}px`;
    } else if (sp.still) {
      el.className = 'walker still';
      el.style.backgroundImage = `url("${encodeURI(sp.still)}")`;
    } else { el.className = 'walker empty'; el.textContent = '🙂'; }
    return el;
  }

  // ---------- data ----------
  let residents = [], bios = {};
  try { residents = (await VALP.rpc('get_residents')) || []; }
  catch (e) { console.warn(e); $('msg').textContent = T('gal.fail'); $('msg').removeAttribute('data-t'); return; }
  if (isMember) {
    try { ((await VALP.rpc('get_member_bios')) || []).forEach(b => { bios[lower(b.game_name)] = b.bio || ''; }); } catch (e) { console.warn(e); }
  }
  const names = new Set(residents.map(r => lower(r.game_name)));
  const byName = Object.fromEntries(residents.map(r => [lower(r.game_name), r]));
  residents.forEach((r, i) => { r.no = i + 1; });
  // partner shown on both sides: A moved in with B -> B also "lives with A"
  const partnerOf = r => {
    if (r.home_with && lower(r.home_with) !== lower(r.game_name) && names.has(lower(r.home_with))) return byName[lower(r.home_with)].game_name;
    const other = residents.find(x => x !== r && lower(x.home_with) === lower(r.game_name));
    return other ? other.game_name : null;
  };
  await Promise.all(residents.map(async r => { r.sp = await spriteOf(r); }));

  // ---------- list ----------
  let filter = 'all', query = '';
  function homeLine(r, short) {
    const p = partnerOf(r);
    if (p) return T(short ? 'gal.withShort' : 'gal.with', { name: p });
    const sp = SPECIAL[r.character_id];
    if (sp) return '🏠 ' + pk(sp);
    return short ? '' : T(r.honorary ? 'gal.hill' : 'gal.ownHome');
  }
  function render() {
    const grid = $('grid'); grid.innerHTML = '';
    const list = residents.filter(r => (filter === 'all' || (filter === 'hon') === !!r.honorary) &&
                                       (!query || lower(r.game_name).includes(query)));
    for (const r of list) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'card' + (r.honorary ? ' hon' : '') + (isMe(r) ? ' me' : '');
      b.innerHTML = `<span class="no">#${r.no}</span><span class="tag">${r.honorary ? '🌟' : '🐸'}</span>`;
      b.appendChild(walker(r.sp, 3));
      b.insertAdjacentHTML('beforeend', `<div class="name">${esc(r.game_name)}</div><div class="sub">${esc(isMe(r) ? T('gal.you') : homeLine(r, true))}</div>`);
      b.onclick = () => openDetail(r);
      grid.appendChild(b);
    }
    $('count').textContent = list.length === residents.length ? T('gal.count', { n: residents.length }) : T('gal.countOf', { n: list.length, total: residents.length });
    const msg = $('msg');
    msg.removeAttribute('data-t');
    msg.textContent = list.length ? T('gal.tip') : T('gal.none');
  }
  $('tabs').onclick = e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    filter = b.dataset.f;
    $('tabs').querySelectorAll('.btn').forEach(x => x.classList.toggle('on', x === b));
    render();
  };
  $('search').oninput = e => { query = lower(e.target.value.trim()); render(); };

  // ---------- one resident ----------
  let open = null, turnTimer = null;
  function showDir(row) {
    $('bigPic').innerHTML = ''; $('bigPic').appendChild(walker(open.sp, 5, row));
    $('dirs').querySelectorAll('.btn').forEach((b, i) => b.classList.toggle('on', i === row));
  }
  function openDetail(r) {
    open = r;
    $('dName').textContent = r.game_name;
    $('dBadge').innerHTML = `<span class="badge${r.honorary ? ' hon' : ''}">${esc(T(r.honorary ? 'gal.hon' : 'gal.member'))}</span> <span class="badge">${esc(T('gal.no', { n: r.no }))}</span>`;
    const facts = [];
    if (isMe(r)) facts.push(`<li>⭐ ${esc(T('gal.you'))}</li>`);
    facts.push(`<li>${esc(homeLine(r, false))}</li>`);
    if (isMember) {
      const bio = bios[lower(r.game_name)];
      facts.push(`<li><b>${esc(T('gal.bio'))}</b><div class="bio">${esc(bio ? bio : T('gal.noBio'))}</div></li>`);
    }
    $('dFacts').innerHTML = facts.join('');
    $('dNote').textContent = isMember ? '' : T('gal.bioLogin');
    $('dirs').innerHTML = '';
    if (r.sp.sheet) ['gal.down', 'gal.left', 'gal.right', 'gal.up'].forEach((k, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = T(k);
      b.onclick = () => { clearInterval(turnTimer); showDir(i); };
      $('dirs').appendChild(b);
    });
    let row = 0; showDir(0);
    clearInterval(turnTimer);
    if (r.sp.sheet) turnTimer = setInterval(() => { row = [0, 2, 3, 1][([0, 2, 3, 1].indexOf(row) + 1) % 4]; showDir(row); }, 1600);   // turn around slowly
    $('detail').hidden = false;
  }
  function closeDetail() { $('detail').hidden = true; clearInterval(turnTimer); open = null; }
  $('closeBtn').onclick = closeDetail;
  $('detail').onclick = e => { if (e.target === $('detail')) closeDetail(); };
  addEventListener('keydown', e => { if (e.key === 'Escape') closeDetail(); });

  VALPLang.onChange(() => { render(); if (open) openDetail(open); });
  VALPLang.apply();
  render();
})();
