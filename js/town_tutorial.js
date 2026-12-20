// VALP Town - first-visit tour (처음 온 사람 1분 안내).
//
//   A small card at the top of the screen walks a new visitor (guest or member) through 5 things in about a minute:
//   1 walk (moves on by itself after a few steps), 2 the Arcade (yellow arrow points the way), 3 flower pots,
//   4 emotes (moves on by itself when you send one), 5 homes. "Skip" ends it at any time.
//   The town keeps running under the card: you walk, run and use the hand button as usual.
//
//   Who sees it: a device that has never opened the town before (no 'valp_town_hint' and no 'valp_town_tour' in localStorage).
//   Done or skipped -> localStorage 'valp_town_tour' = '1'. Leaving town mid-tour (into a game) resumes it when you come back
//   (sessionStorage 'valp_town_tour_step'). Replay: "📖 Town tour" at the bottom of the 🧭 Guide panel, or town.html?tour=1.
//   Text in en / ko / vi.
//
//   town.js calls: VALPTutorial.init({ T, isGuest, isTouch, hasHome, hasPot, player, point, closePanel }) once at the end of start-up,
//   and VALPTutorial.guideButton() inside the 🧭 Guide panel. point(id, name) aims the Guide arrow at 'arcade' / 'home' (null = off).
window.VALPTutorial = (() => {
  const L = v => VALPLang.pick(v);
  const KEY = 'valp_town_tour', STEP_KEY = 'valp_town_tour_step';
  // decided when this file loads, before town.js marks the device as "has seen the town" (valp_town_hint)
  const firstVisit = (() => { try { return !localStorage.getItem('valp_town_hint') && !localStorage.getItem(KEY); } catch (e) { return false; } })();
  const forced = new URLSearchParams(location.search).get('tour') === '1';

  const TX = {
    skip:    { en: 'Skip', ko: '건너뛰기', vi: 'Bỏ qua' },
    next:    { en: 'Next ▶', ko: '다음 ▶', vi: 'Tiếp ▶' },
    back:    { en: '◀', ko: '◀', vi: '◀' },
    start:   { en: '▶ Show me (1 min)', ko: '▶ 둘러보기 (1분)', vi: '▶ Xem nhanh (1 phút)' },
    finish:  { en: "Let's play! 🎉", ko: '시작하기! 🎉', vi: 'Chơi thôi! 🎉' },
    replay:  { en: '📖 Town tour (1 min)', ko: '📖 마을 안내 다시 보기 (1분)', vi: '📖 Hướng dẫn thị trấn (1 phút)' },
    nice:    { en: 'Nice! ✨', ko: '잘했어요! ✨', vi: 'Tuyệt! ✨' },
    arcade:  { en: 'Arcade', ko: '오락실', vi: 'Khu trò chơi' },
    myHome:  { en: 'My home', ko: '우리 집', vi: 'Nhà của tôi' },

    hiT:     { en: '👋 Welcome to VALP Town!', ko: '👋 VALP 타운에 오신 걸 환영해요!', vi: '👋 Chào mừng đến Thị trấn VALP!' },
    hiB:     { en: 'In one minute you will know how the town works. Shall we look around together?',
               ko: '1분이면 마을 사용법을 다 알 수 있어요. 같이 둘러볼까요?',
               vi: 'Chỉ một phút là bạn biết cách chơi trong thị trấn. Cùng đi xem nhé?' },

    walkT:   { en: '🚶 1. Walk around', ko: '🚶 1. 걷기', vi: '🚶 1. Đi dạo' },
    walkTouch: { en: 'Press anywhere on the screen and drag to walk. Hold {run} (bottom right) to run. Try a few steps now!',
                 ko: '화면 아무 곳이나 누른 채 끌면 걸어요. 오른쪽 아래 {run} 버튼을 누르고 있으면 달려요. 지금 몇 걸음 걸어 보세요!',
                 vi: 'Chạm vào bất kỳ đâu trên màn hình rồi kéo để đi. Giữ nút {run} (góc dưới bên phải) để chạy. Thử đi vài bước nào!' },
    walkKeys:  { en: 'Walk with W A S D or the arrow keys. Hold Shift to run. Try a few steps now!',
                 ko: 'W A S D 또는 방향키로 걸어요. Shift를 누르고 있으면 달려요. 지금 몇 걸음 걸어 보세요!',
                 vi: 'Đi bằng W A S D hoặc phím mũi tên. Giữ Shift để chạy. Thử đi vài bước nào!' },

    arcT:    { en: '🕹️ 2. The Arcade', ko: '🕹️ 2. 오락실', vi: '🕹️ 2. Khu trò chơi' },
    arcB:    { en: 'More than 30 minigames live in the Arcade. The yellow arrow shows the way. In front of a building, tap the ✋ hand button{key} to go in. Find other places with 🧭 Guide.',
               ko: '오락실에는 미니게임이 30개 넘게 있어요. 노란 화살표가 길을 알려줘요. 건물 앞에서 ✋ 손 버튼{key}을 누르면 들어가요. 다른 장소는 🧭 안내 버튼으로 찾을 수 있어요.',
               vi: 'Khu trò chơi có hơn 30 trò chơi nhỏ. Mũi tên vàng chỉ đường cho bạn. Đứng trước một tòa nhà và chạm nút ✋{key} để vào. Tìm nơi khác bằng nút 🧭 Hướng dẫn.' },
    eKey:    { en: ' (or E)', ko: '(또는 E 키)', vi: ' (hoặc phím E)' },

    potT:    { en: '🌱 3. Flower pots', ko: '🌱 3. 화분', vi: '🌱 3. Chậu hoa' },
    potMine: { en: 'Your flower pot sits by your front door. Water it once a day and it grows from a sprout into a flower. You can water your friends\' pots too!',
               ko: '내 집 문 앞에 화분이 있어요. 하루에 한 번 물을 주면 새싹이 꽃으로 자라요. 친구 화분에도 물을 줄 수 있어요!',
               vi: 'Chậu hoa của bạn ở ngay trước cửa nhà. Tưới nước mỗi ngày một lần, mầm sẽ lớn thành hoa. Bạn cũng tưới được chậu của bạn bè!' },
    potOther:{ en: 'Members have a flower pot by their front door. Watered once a day, a sprout grows into a flower. Join the alliance to get your own pot!',
               ko: '멤버들의 집 문 앞에는 화분이 있어요. 하루에 한 번 물을 주면 새싹이 꽃으로 자라요. 연맹 멤버가 되면 내 화분도 생겨요!',
               vi: 'Thành viên có chậu hoa trước cửa nhà. Tưới mỗi ngày một lần, mầm sẽ lớn thành hoa. Vào liên minh để có chậu của riêng bạn!' },

    emoT:    { en: '😊 4. Emotes', ko: '😊 4. 이모트', vi: '😊 4. Biểu cảm' },
    emoTouch:{ en: 'Tap the 😊 button and pick an emoji. Everyone near you sees it over your head. Try one!',
               ko: '😊 버튼을 누르고 이모지를 하나 골라 보세요. 근처에 있는 모두가 내 머리 위에서 볼 수 있어요. 해 보세요!',
               vi: 'Chạm nút 😊 rồi chọn một biểu tượng. Mọi người gần bạn sẽ thấy nó trên đầu bạn. Thử một cái nào!' },
    emoKeys: { en: 'Press Q (or the 😊 button) and pick an emoji, or press a number 1-8. Everyone near you sees it. Try one!',
               ko: 'Q 키(또는 😊 버튼)를 누르고 이모지를 고르거나, 숫자 1-8을 눌러 보세요. 근처에 있는 모두가 볼 수 있어요. 해 보세요!',
               vi: 'Nhấn Q (hoặc nút 😊) rồi chọn biểu tượng, hoặc nhấn số 1-8. Mọi người gần bạn đều thấy. Thử một cái nào!' },

    homeT:   { en: '🏠 5. Homes', ko: '🏠 5. 집', vi: '🏠 5. Nhà' },
    homeMine:{ en: 'You have your own home in town! Follow the arrow, then tap ✋ at the door to go in and decorate your room.',
               ko: '마을에 내 집이 있어요! 화살표를 따라가서 문 앞에서 ✋을 누르면 들어가서 방을 꾸밀 수 있어요.',
               vi: 'Bạn có nhà riêng trong thị trấn! Đi theo mũi tên, rồi chạm ✋ ở cửa để vào và trang trí phòng.' },
    homeNone:{ en: 'Every member gets a home in town. If you do not have one yet, ask your alliance leader.',
               ko: '멤버마다 마을에 집이 생겨요. 아직 집이 없다면 연맹 리더에게 말해 주세요.',
               vi: 'Mỗi thành viên đều có một ngôi nhà trong thị trấn. Nếu bạn chưa có, hãy hỏi thủ lĩnh liên minh.' },
    homeGuest:{ en: 'The houses belong to our members. Tap ✋ at a door to say hi to who lives there. Guests can play every game too!',
                ko: '집들은 우리 멤버들의 집이에요. 문 앞에서 ✋을 누르면 누가 사는지 볼 수 있어요. 손님도 모든 게임을 할 수 있어요!',
                vi: 'Các ngôi nhà thuộc về thành viên. Chạm ✋ ở cửa để xem ai sống ở đó. Khách cũng chơi được mọi trò chơi!' },

    endT:    { en: '🎉 You are ready!', ko: '🎉 준비 끝!', vi: '🎉 Sẵn sàng rồi!' },
    endB:    { en: 'Have fun in VALP Town. You can see this tour again from 🧭 Guide.',
               ko: 'VALP 타운에서 즐거운 시간 보내세요. 이 안내는 🧭 안내에서 다시 볼 수 있어요.',
               vi: 'Chúc bạn vui ở Thị trấn VALP. Bạn có thể xem lại hướng dẫn này trong 🧭 Hướng dẫn.' }
  };

  let o = null;                 // options from town.js
  let step = -1, box = null, walked = 0, last = null, timer = 0, doneFlash = 0;
  const STEPS = ['hi', 'walk', 'arcade', 'pot', 'emote', 'home', 'end'];

  const css = `
  #tour { position: fixed; top: 58px; left: 50%; transform: translateX(-50%); z-index: 8; width: min(430px, 94vw); box-sizing: border-box;
          background: rgba(20, 24, 36, .95); border: 3px solid var(--line, #1d2340); box-shadow: 0 5px 0 var(--line, #1d2340); padding: 10px 12px 10px;
          color: #e9ecf5; font-size: 14px; line-height: 1.45; animation: tourIn .25s ease-out; }
  #tour[hidden] { display: none; }
  @keyframes tourIn { from { opacity: 0; transform: translate(-50%, -10px); } }
  #tour h3 { margin: 0 0 4px; color: var(--gold, #ffd166); font-size: 16px; }
  #tour p { margin: 0; }
  #tour .tbar { height: 8px; margin: 8px 0 0; background: rgba(255,255,255,.12); border: 2px solid var(--line, #1d2340); }
  #tour .tbar i { display: block; height: 100%; width: 0; background: #8fe3a0; transition: width .2s; }
  #tour .trow { display: flex; align-items: center; gap: 6px; margin-top: 9px; }
  #tour .dots { flex: 1; display: flex; gap: 5px; }
  #tour .dots b { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,.25); }
  #tour .dots b.on { background: var(--gold, #ffd166); }
  #tour .btn { margin: 0; padding: 5px 11px; font-size: 14px; }
  #tour .nice { color: #8fe3a0; font-weight: bold; font-size: 13px; margin-left: 6px; }
  body.compact #tour { top: 54px; font-size: 13px; }
  /* phone on its side: the card goes to the bottom middle, between the joystick and the RUN / hand buttons, so it never hides you */
  @media (max-height: 500px) { #tour, body.compact #tour { top: auto; bottom: 8px; width: min(400px, 54vw); padding: 7px 10px; font-size: 12.5px; line-height: 1.35; } #tour h3 { font-size: 14px; } #tour .btn { padding: 4px 8px; font-size: 13px; } }
  .tour-glow { animation: tourGlow 1s ease-in-out infinite alternate !important; }
  @keyframes tourGlow { from { box-shadow: 0 0 0 3px #ffd166, 0 0 10px 4px rgba(255,209,102,.7); } to { box-shadow: 0 0 0 5px #ffd166, 0 0 22px 10px rgba(255,209,102,.9); } }`;

  function save(k, v, store) { try { (store || localStorage).setItem(k, v); } catch (e) { /* private mode */ } }
  function glow(id) {
    document.querySelectorAll('.tour-glow').forEach(el => el.classList.remove('tour-glow'));
    const el = id && document.getElementById(id);
    if (el) el.classList.add('tour-glow');
  }

  function render() {
    if (!box || step < 0) return;
    const id = STEPS[step], touch = o.isTouch;
    let title = '', body = '', bar = false;
    if (id === 'hi') { title = L(TX.hiT); body = L(TX.hiB); }
    if (id === 'walk') { title = L(TX.walkT); body = L(touch ? TX.walkTouch : TX.walkKeys).replace('{run}', VALPLang.t('town.run')); bar = true; }
    if (id === 'arcade') { title = L(TX.arcT); body = L(TX.arcB).replace('{key}', touch ? '' : L(TX.eKey)); }
    if (id === 'pot') { title = L(TX.potT); body = L(o.hasPot ? TX.potMine : TX.potOther); }
    if (id === 'emote') { title = L(TX.emoT); body = L(touch ? TX.emoTouch : TX.emoKeys); }
    if (id === 'home') { title = L(TX.homeT); body = L(o.isGuest ? TX.homeGuest : o.hasHome ? TX.homeMine : TX.homeNone); }
    if (id === 'end') { title = L(TX.endT); body = L(TX.endB); }
    const n = STEPS.length - 2;   // the 5 numbered steps
    const dots = id === 'hi' || id === 'end' ? '' : Array.from({ length: n }, (_, i) => `<b class="${i < step ? 'on' : ''}"></b>`).join('');
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    let btns;
    if (id === 'hi') btns = `<button class="btn ghost" type="button" data-tour-do="skip">${esc(L(TX.skip))}</button><button class="btn gold" type="button" data-tour-do="next">${esc(L(TX.start))}</button>`;
    else if (id === 'end') btns = `<button class="btn gold" type="button" data-tour-do="next">${esc(L(TX.finish))}</button>`;
    else btns = `<button class="btn ghost" type="button" data-tour-do="skip">${esc(L(TX.skip))}</button>`
      + (step > 1 ? `<button class="btn ghost" type="button" data-tour-do="back">${esc(L(TX.back))}</button>` : '')
      + `<button class="btn gold" type="button" data-tour-do="next">${esc(L(TX.next))}</button>`;
    box.innerHTML = `<h3>${esc(title)}${doneFlash > Date.now() ? ` <span class="nice">${esc(L(TX.nice))}</span>` : ''}</h3><p>${esc(body)}</p>`
      + (bar ? `<div class="tbar"><i style="width:${Math.min(100, Math.round(walked / (4 * o.T) * 100))}%"></i></div>` : '')
      + `<div class="trow"><div class="dots">${dots}</div>${btns}</div>`;
  }

  function go(n) {
    if (n >= STEPS.length) return finish(true);
    step = Math.max(0, n);
    save(STEP_KEY, String(step), sessionStorage);
    const id = STEPS[step];
    // what each step points at: the Guide arrow in the world, a glowing button on screen
    if (id === 'arcade') o.point('arcade', L(TX.arcade));
    else if (id === 'home' && !o.isGuest && o.hasHome) o.point('home', L(TX.myHome));
    else if (id === 'pot' && o.hasPot) o.point('home', L(TX.myHome));
    else if (id !== 'end') o.point(null);
    glow(id === 'emote' ? 'emoBtn' : id === 'arcade' ? 'guideBtn' : id === 'walk' && o.isTouch ? 'runBtn' : null);
    if (id === 'walk') { walked = 0; last = null; }
    box.hidden = false;
    render();
  }

  // finished = went through to the end (the arrow stays: to my home for members who have one, else to the Arcade)
  function finish(finished) {
    step = -1; glow(null); clearInterval(timer); timer = 0;
    if (box) box.hidden = true;
    save(KEY, '1');
    try { sessionStorage.removeItem(STEP_KEY); } catch (e) { /* ignore */ }
    if (!finished) o.point(null);
    else if (!o.isGuest && o.hasHome) o.point('home', L(TX.myHome));
    else o.point('arcade', L(TX.arcade));
  }

  // step 1 moves on after ~4 tiles of walking; step 4 after an emote
  function tick() {
    if (step < 0) return;
    if (STEPS[step] !== 'walk') { last = null; return; }
    const p = o.player();
    if (last) { const d = Math.hypot(p.x - last.x, p.y - last.y); if (d < 3 * o.T) walked += d; }   // a jump = a teleport, not walking
    last = { x: p.x, y: p.y };
    if (walked >= 4 * o.T) { doneFlash = Date.now() + 1500; go(step + 1); return; }
    render();
  }
  function onEmote() {
    if (step >= 0 && STEPS[step] === 'emote') { doneFlash = Date.now() + 1500; setTimeout(() => { if (step >= 0 && STEPS[step] === 'emote') go(step + 1); }, 900); }
  }

  function start(at) {
    if (!o) return;
    if (!box) {
      const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      box = document.createElement('div'); box.id = 'tour'; box.hidden = true;
      box.setAttribute('role', 'dialog');
      document.body.appendChild(box);
      box.addEventListener('click', e => {
        const b = e.target.closest('[data-tour-do]'); if (!b) return;
        e.stopPropagation(); b.blur();
        const a = b.dataset.tourDo;
        if (a === 'skip') finish(false);
        else if (a === 'back') go(step - 1);
        else go(step + 1);
      });
      box.addEventListener('pointerdown', e => e.stopPropagation());   // pressing the card never starts walking
      VALPLang.onChange(render);
    }
    const hint = document.getElementById('hint'); if (hint) hint.hidden = true;   // the tour explains the controls itself
    clearInterval(timer); timer = setInterval(tick, 200);
    go(at || 0);
  }

  function init(opts) {
    o = opts;
    // emotes: a click on the wheel or a 1-8 key (the town handles the emote itself; this only listens)
    document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#emoWheel .emo')) onEmote(); }, true);
    addEventListener('keydown', e => { if (/^[1-8]$/.test(e.key) && !e.ctrlKey && !e.altKey && !e.metaKey && document.activeElement?.tagName !== 'INPUT') onEmote(); }, true);
    // the replay button inside the 🧭 Guide panel
    document.addEventListener('click', e => {
      if (!e.target.closest || !e.target.closest('[data-tour-start]')) return;
      o.closePanel(); start(1);
    });
    let resume = -1;
    try { resume = parseInt(sessionStorage.getItem(STEP_KEY), 10); } catch (e) { /* ignore */ }
    if (forced) start(0);
    else if (resume >= 0 && resume < STEPS.length) start(resume);   // came back from a game in the middle of the tour
    else if (firstVisit) start(0);
  }

  const guideButton = () => `<div class="btns" style="margin-top:4px"><button class="btn ghost wide" type="button" data-tour-start style="margin:0">${L(TX.replay)}</button></div>`;

  // true while the card is up, and also before init() when the tour is about to start (so early pop-up notes wait too)
  function isOn() {
    if (step >= 0) return true;
    if (o) return false;
    let resume = -1;
    try { resume = parseInt(sessionStorage.getItem(STEP_KEY), 10); } catch (e) { /* ignore */ }
    return forced || firstVisit || (resume >= 0 && resume < STEPS.length);
  }

  return { init, start, guideButton, isOn };
})();
