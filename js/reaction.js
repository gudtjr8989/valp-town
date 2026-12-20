// VALP Town - ⚡ Reaction Speed (2026-12-20)
//   Wait on red, tap on green. 5 tries, the average is your score (lower is better).
//   Modes: classic, and "imposter trap" (sometimes a purple fake Fruckee pops up: do NOT tap it).
//   A tap too early (or on a fake) is a foul: the try starts again and +50 ms goes on the score.
//   Records stay on this device (no server):
//     valp_best_reaction / valp_best_reaction_trap   all-time best average (ms)
//     valp_reaction_today                            { day: 'YYYY-MM-DD', classic: [runs], trap: [runs] } today's top runs
(() => {
  const T = (k, v) => VALPLang.t(k, v);
  // Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
  VALPLang.add({ vi: {
      'rx.back': '⬅ Làng', 'rx.title': 'Thử Phản Xạ', 'rx.tagline': 'Ngón tay bạn nhanh đến đâu?',
      'rx.classic': 'Cổ điển', 'rx.classicSub': 'Chạm khi chuyển xanh', 'rx.trap': 'Bẫy kẻ giả mạo', 'rx.trapSub': 'Đừng chạm vào kẻ giả màu tím!',
      'rx.start': '▶ Bắt đầu (5 lượt)',
      'rx.help': 'Chờ khi màn hình màu đỏ. Khi chuyển sang xanh lá, chạm thật nhanh (hoặc nhấn Space). Chạm quá sớm là phạm lỗi: +50 ms.',
      'rx.helpTrap': 'Chờ khi màn hình màu đỏ. Chỉ chạm khi một người bạn MÀU XANH xuất hiện. Kẻ giả mạo MÀU TÍM là bẫy: chờ nó đi mất. Mỗi lỗi cộng +50 ms.',
      'rx.today': '📅 Tốt nhất hôm nay ({mode})', 'rx.allTime': '🏆 Kỷ lục mọi thời', 'rx.fastest': '⚡ Lần chạm nhanh nhất hôm nay',
      'rx.none': 'Chưa có kỷ lục. Hãy là người đầu tiên hôm nay!', 'rx.runs': 'Top 5 hôm nay trên thiết bị này', 'rx.plays': 'Số ván hôm nay',
      'rx.ready': 'Chạm để bắt đầu', 'rx.readySub': 'Lượt {n} / {total}', 'rx.wait': 'Chờ đã...', 'rx.waitSub': 'Chạm khi chuyển xanh',
      'rx.go': 'CHẠM!', 'rx.fake': 'Kẻ giả mạo!', 'rx.fakeSub': 'Đừng chạm... chờ đi',
      'rx.early': 'Sớm quá!', 'rx.earlySub': 'Lỗi +50 ms. Chạm để thử lại.', 'rx.fooled': 'Bị kẻ giả mạo lừa rồi!',
      'rx.ms': '{ms} ms', 'rx.next': 'Chạm để thử lượt tiếp', 'rx.last': 'Chạm để xem kết quả', 'rx.dodged': 'Giỏi lắm, bạn không bị lừa!',
      'rx.resultTitle': 'Kết quả', 'rx.avg': 'Trung bình', 'rx.fouls': 'Lỗi: {n} (+{ms} ms)', 'rx.newBest': '🎉 Kỷ lục mọi thời mới!',
      'rx.newToday': '✨ Tốt nhất hôm nay!', 'rx.again': '↻ Lại nào', 'rx.share': '📤 Chia sẻ', 'rx.menu': 'Menu',
      'rx.copied': 'Đã sao chép! Dán vào khung chat nhé.', 'rx.copyFail': 'Không sao chép được. Nội dung: {text}',
      'rx.shareText': '⚡ Thử phản xạ Làng VALP ({mode}): {ms} ms, {rank}', 'rx.cleanBest': 'Lần chạm tốt nhất {ms} ms',
      'rx.r0': '⚡ Tia chớp!', 'rx.r1': '🐆 Báo săn', 'rx.r2': '🐇 Thỏ', 'rx.r3': '🐸 Fruckee', 'rx.r4': '🐱 Mèo', 'rx.r5': '🐢 Rùa',
      'rx.howBtn': '❓ Cách chơi', 'rx.howTitle': 'Cách chơi', 'rx.how1': 'ĐỎ: chờ...', 'rx.how2': 'XANH: chạm nhanh!', 'rx.how3': 'TÍM giả: đừng chạm!',
      'rx.howText': 'Chạm bất kỳ đâu trên màn hình (hoặc nhấn Space). 5 lượt: thời gian trung bình là điểm của bạn. Càng thấp càng tốt!', 'rx.howOk': '▶ Hiểu rồi!',
      'rx.shared': 'Đã chia sẻ!', 'rx.wow': v => ['Wow!', 'Siêu nhanh!', 'Tốt lắm!', 'Khá', 'Được', 'Buồn ngủ à?'][v.t] || ''
    } });
  VALPLang.add({
    en: {
      'rx.back': '⬅ Town', 'rx.title': 'Reaction Speed', 'rx.tagline': 'How fast are your fingers?',
      'rx.classic': 'Classic', 'rx.classicSub': 'Tap on green', 'rx.trap': 'Imposter trap', 'rx.trapSub': 'Do not tap the purple fake!',
      'rx.start': '▶ Start (5 tries)',
      'rx.help': 'Wait while the screen is red. When it turns green, tap as fast as you can (or press Space). Tapping too early is a foul: +50 ms.',
      'rx.helpTrap': 'Wait while the screen is red. Tap only when a GREEN friend appears. A PURPLE imposter is a trap: wait and it goes away. Each foul adds +50 ms.',
      'rx.today': '📅 Today\'s best ({mode})', 'rx.allTime': '🏆 Best ever', 'rx.fastest': '⚡ Fastest single tap today',
      'rx.none': 'No record yet. Be the first today!', 'rx.runs': 'Today\'s top 5 on this device', 'rx.plays': 'Games today',
      'rx.ready': 'Tap to start', 'rx.readySub': 'Try {n} of {total}', 'rx.wait': 'Wait...', 'rx.waitSub': 'Tap when it turns green',
      'rx.go': 'TAP!', 'rx.fake': 'Imposter!', 'rx.fakeSub': 'Don\'t tap... wait',
      'rx.early': 'Too early!', 'rx.earlySub': 'Foul +50 ms. Tap to try again.', 'rx.fooled': 'Fooled by the imposter!',
      'rx.ms': '{ms} ms', 'rx.next': 'Tap for the next try', 'rx.last': 'Tap to see your result', 'rx.dodged': 'Nice, you did not fall for it!',
      'rx.resultTitle': 'Result', 'rx.avg': 'Average', 'rx.fouls': 'Fouls: {n} (+{ms} ms)', 'rx.newBest': '🎉 New best ever!',
      'rx.newToday': '✨ Today\'s best!', 'rx.again': '↻ Again', 'rx.share': '📤 Share', 'rx.menu': 'Menu',
      'rx.copied': 'Copied! Paste it in the chat.', 'rx.copyFail': 'Could not copy. Text: {text}',
      'rx.shareText': '⚡ VALP Town reaction speed ({mode}): {ms} ms, {rank}', 'rx.cleanBest': 'Best tap {ms} ms',
      'rx.r0': '⚡ Lightning!', 'rx.r1': '🐆 Cheetah', 'rx.r2': '🐇 Rabbit', 'rx.r3': '🐸 Fruckee', 'rx.r4': '🐱 Cat', 'rx.r5': '🐢 Turtle',
      'rx.howBtn': '❓ How to play', 'rx.howTitle': 'How to play', 'rx.how1': 'RED: wait...', 'rx.how2': 'GREEN: tap fast!', 'rx.how3': 'PURPLE fake: don\'t tap!',
      'rx.howText': 'Tap anywhere on the screen (or press Space). 5 tries: your average is your score. Lower is better!', 'rx.howOk': '▶ Got it!',
      'rx.shared': 'Shared!', 'rx.wow': v => ['Wow!', 'Super fast!', 'Nice!', 'Good', 'OK', 'Sleepy?'][v.t] || ''
    },
    ko: {
      'rx.back': '⬅ 마을', 'rx.title': '반응속도', 'rx.tagline': '내 손가락은 얼마나 빠를까?',
      'rx.classic': '클래식', 'rx.classicSub': '초록색이면 탭!', 'rx.trap': '가짜 프러키 함정', 'rx.trapSub': '보라색 가짜는 누르면 안 돼요!',
      'rx.start': '▶ 시작 (5번 도전)',
      'rx.help': '화면이 빨간색일 때는 기다려요. 초록색으로 바뀌면 최대한 빨리 탭하세요 (스페이스바도 돼요). 너무 일찍 누르면 반칙: +50ms.',
      'rx.helpTrap': '빨간색일 때는 기다려요. 초록색 친구가 나오면 탭! 보라색 가짜 프러키는 함정이에요: 기다리면 사라져요. 반칙마다 +50ms.',
      'rx.today': '📅 오늘의 최고 기록 ({mode})', 'rx.allTime': '🏆 역대 최고', 'rx.fastest': '⚡ 오늘 가장 빠른 한 번',
      'rx.none': '아직 기록이 없어요. 오늘 첫 기록을 세워 보세요!', 'rx.runs': '이 기기의 오늘 TOP 5', 'rx.plays': '오늘 한 판 수',
      'rx.ready': '탭해서 시작', 'rx.readySub': '{total}번 중 {n}번째', 'rx.wait': '기다려...', 'rx.waitSub': '초록색이 되면 탭!',
      'rx.go': '지금!', 'rx.fake': '가짜다!', 'rx.fakeSub': '누르지 말고... 기다려',
      'rx.early': '너무 빨라요!', 'rx.earlySub': '반칙 +50ms. 탭해서 다시 해요.', 'rx.fooled': '가짜 프러키에게 속았다!',
      'rx.ms': '{ms}ms', 'rx.next': '탭하면 다음 도전', 'rx.last': '탭하면 결과 보기', 'rx.dodged': '잘했어요, 안 속았네요!',
      'rx.resultTitle': '결과', 'rx.avg': '평균', 'rx.fouls': '반칙 {n}번 (+{ms}ms)', 'rx.newBest': '🎉 역대 최고 기록!',
      'rx.newToday': '✨ 오늘의 최고 기록!', 'rx.again': '↻ 다시 하기', 'rx.share': '📤 공유', 'rx.menu': '메뉴',
      'rx.copied': '복사했어요! 채팅에 붙여넣기 하세요.', 'rx.copyFail': '복사하지 못했어요. 내용: {text}',
      'rx.shareText': '⚡ 발프타운 반응속도 ({mode}): {ms}ms, {rank}', 'rx.cleanBest': '가장 빠른 탭 {ms}ms',
      'rx.r0': '⚡ 번개급!', 'rx.r1': '🐆 치타급', 'rx.r2': '🐇 토끼급', 'rx.r3': '🐸 프러키급', 'rx.r4': '🐱 고양이급', 'rx.r5': '🐢 거북이급',
      'rx.howBtn': '❓ 하는 방법', 'rx.howTitle': '하는 방법', 'rx.how1': '빨강: 기다려요...', 'rx.how2': '초록: 빨리 탭!', 'rx.how3': '보라 가짜: 누르지 마요!',
      'rx.howText': '화면 아무 곳이나 탭하세요 (스페이스바도 돼요). 5번 도전, 평균이 내 점수예요. 낮을수록 빨라요!', 'rx.howOk': '▶ 알겠어요!',
      'rx.shared': '공유했어요!', 'rx.wow': v => ['와우!', '엄청 빨라!', '좋아요!', '괜찮아요', '음...', '졸려요?'][v.t] || ''
    }
  });

  const TRIES = 5, FOUL_MS = 50, FAKE_SHOW = 1000;
  const CAST = ['fruckee', 'blue_rabbit', 'hohoia', 'gaebulbul', 'dont_sleeping', 'tamgu', 'jummy1', 'jummy2', 'caster', 'dunkin',
    'adxad', 'barbie_loli', 'hdung', 'little_ghost', 'nezuko523', 'noctis', 'nuugets', 'sobamisomaru'];
  const FAKES = ['imposter_fruckee_purple', 'imposter_fruckee_trenchcoat', 'imposter_fruckee_finger'];
  const $ = id => document.getElementById(id);
  const stage = $('stage'), big = $('big'), sub = $('sub'), pic = $('pic'), dots = $('dots');
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pickOne = a => a[Math.floor(Math.random() * a.length)];
  const buzz = ms => { if (window.VALPTouch) VALPTouch.buzz(ms); };
  const SITE = 'https://gudtjr8989.github.io/valp-town/reaction.html';
  const SFX = VALPKit.sound('valp_reaction_mute');
  SFX.button($('soundBtn'));
  const tier = ms => ms < 190 ? 0 : ms < 230 ? 1 : ms < 270 ? 2 : ms < 330 ? 3 : ms < 420 ? 4 : 5;
  const TIER_COL = ['#fff36b', '#ffd166', '#8fe3a0', '#9fe3ff', '#e0e6f0', '#c9ccd6'];
  const SND = {
    arm: () => SFX.tone(180, 170, 0.06, 'triangle', 0.05),
    go: () => SFX.tone(1200, 1500, 0.08, 'square', 0.07),
    fake: () => { SFX.tone(300, 520, 0.12, 'sawtooth', 0.05); SFX.tone(520, 300, 0.12, 'sawtooth', 0.04, 0.12); },
    tap: ms => { const t = tier(ms); SFX.notes([880 + (5 - t) * 90, 1100 + (5 - t) * 120], 'triangle', 0.09, 0.06, 0.09); },
    foul: () => { SFX.tone(200, 110, 0.22, 'sawtooth', 0.08); },
    dodge: () => SFX.tone(600, 900, 0.1, 'triangle', 0.06),
    done: t => t <= 1 ? SFX.notes([523, 659, 784, 1047, 1319], 'triangle', 0.1, 0.09, 0.16)
                      : t <= 3 ? SFX.notes([523, 659, 784, 1047], 'triangle', 0.09, 0.11, 0.15) : SFX.notes([392, 523, 659], 'triangle', 0.08, 0.13, 0.15)
  };
  let tapX = innerWidth / 2, tapY = innerHeight / 2;

  // ---------- records (this device) ----------
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const load = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const bestKey = m => m === 'trap' ? 'valp_best_reaction_trap' : 'valp_best_reaction';
  const bestOf = m => { let v = null; try { v = localStorage.getItem(bestKey(m)); } catch (e) { /* private mode */ } const n = parseInt(v, 10); return Number.isFinite(n) ? n : null; };
  function todayData() {
    let d = load('valp_reaction_today', null);
    if (!d || d.day !== today()) d = { day: today(), classic: [], trap: [], plays: 0 };
    d.classic = d.classic || []; d.trap = d.trap || []; d.plays = d.plays || 0;
    return d;
  }
  const rankOf = ms => T('rx.r' + (ms < 190 ? 0 : ms < 230 ? 1 : ms < 270 ? 2 : ms < 330 ? 3 : ms < 420 ? 4 : 5));
  const modeName = m => T(m === 'trap' ? 'rx.trap' : 'rx.classic');
  const clock = ts => { const d = new Date(ts); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };

  // ---------- state ----------
  let mode = load('valp_reaction_mode', 'classic') === 'trap' ? 'trap' : 'classic';
  let st = 'menu';          // menu | ready | wait | go | fake | early | shown | done
  let times = [], fouls = 0, timer = null, t0 = 0, signalId = 0, lastRun = null;

  function setPic(name, fake) {
    if (!name) { pic.style.backgroundImage = 'none'; return; }
    if (fake) {   // walk sheet 96x128: first frame (facing down)
      pic.style.backgroundImage = `url(images/character/${name}_walk.png)`; pic.style.backgroundSize = '300% 400%'; pic.style.backgroundPosition = '0 0';
    } else {
      pic.style.backgroundImage = `url(images/character/${name}_pixel.png)`; pic.style.backgroundSize = '100% 100%'; pic.style.backgroundPosition = '0 0';
    }
  }
  function show(cls, a, b, picName, fake) {
    stage.className = cls; big.textContent = a || ''; big.classList.remove('ms'); big.style.color = ''; sub.textContent = b || ''; setPic(picName, fake);
    dots.innerHTML = Array.from({ length: TRIES }, (_, i) => `<i class="${i < times.length ? 'on' : ''}"></i>`).join('');
  }

  function startGame() {
    times = []; fouls = 0; lastRun = null;
    $('menu').hidden = true; $('result').hidden = true;
    save('valp_reaction_mode', mode);
    ready();
  }
  function ready() {
    clearTimeout(timer); st = 'ready';
    show('idle', T('rx.ready'), T('rx.readySub', { n: times.length + 1, total: TRIES }), 'fruckee');
  }
  function arm() {
    clearTimeout(timer); st = 'wait';
    show('wait', T('rx.wait'), T('rx.waitSub')); SND.arm();
    // in trap mode, 0-2 fakes come first, then the real one
    const fakes = mode === 'trap' ? (Math.random() < 0.55 ? (Math.random() < 0.3 ? 2 : 1) : 0) : 0;
    schedule(fakes);
  }
  function schedule(fakesLeft) {
    const id = ++signalId;
    timer = setTimeout(() => {
      if (id !== signalId || st !== 'wait') return;
      if (fakesLeft > 0) {
        st = 'fake'; show('fake', T('rx.fake'), T('rx.fakeSub'), pickOne(FAKES), true); SND.fake();
        timer = setTimeout(() => {
          if (id !== signalId || st !== 'fake') return;
          st = 'wait'; show('wait', T('rx.wait'), T('rx.waitSub')); SND.dodge(); buzz(10);
          schedule(fakesLeft - 1);
        }, FAKE_SHOW);
      } else {
        show('go', T('rx.go'), '', pickOne(CAST));
        t0 = performance.now(); st = 'go'; SND.go();
        // the frame that shows green starts at the next animation frame: measure from there
        requestAnimationFrame(ts => { if (id === signalId && st === 'go' && ts > t0 && ts - t0 < 100) t0 = ts; });
      }
    }, rnd(1300, 4200));
  }

  function press(e) {
    const now = (e && e.timeStamp > 0 && Math.abs(e.timeStamp - performance.now()) < 1000) ? e.timeStamp : performance.now();
    if (st === 'menu' || st === 'done') return;
    if (st === 'ready' || st === 'early' || st === 'shown') {
      if (st === 'shown' && times.length >= TRIES) return finish();
      return arm();
    }
    if (st === 'wait' || st === 'fake') {
      const fooled = st === 'fake';
      clearTimeout(timer); signalId++; fouls++; st = 'early'; buzz(120); SND.foul();
      VALPKit.pop(tapX, tapY, '+50ms', { color: '#ff8a7a', size: 26 });
      show('early', fooled ? T('rx.fooled') : T('rx.early'), T('rx.earlySub'), fooled ? 'imposter_fruckee_purple' : null, fooled);
      return;
    }
    if (st === 'go') {
      const ms = Math.max(1, Math.round(now - t0));
      times.push(ms); st = 'shown'; buzz(25); SND.tap(ms);
      const tip = times.length >= TRIES ? T('rx.last') : T('rx.next'), t = tier(ms);
      show('shown', '', tip, null);
      big.classList.add('ms');
      big.innerHTML = `${T('rx.ms', { ms })}<small>${rankOf(ms)}</small>`;
      big.style.color = TIER_COL[t];
      VALPKit.ring(tapX, tapY, TIER_COL[t]);
      VALPKit.pop(tapX, tapY - 30, T('rx.wow', { t }), { color: TIER_COL[t], size: 24 });
    }
  }

  function finish() {
    st = 'done';
    const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length) + fouls * FOUL_MS;
    const fastest = Math.min(...times);
    const d = todayData();
    const prevToday = d[mode].length ? d[mode][0].ms : null;
    const prevBest = bestOf(mode);
    const run = { ms: avg, fast: fastest, fouls, at: Date.now() };
    d[mode].push(run); d[mode].sort((a, b) => a.ms - b.ms || a.at - b.at); d[mode] = d[mode].slice(0, 5); d.plays++;
    save('valp_reaction_today', d);
    const newBest = prevBest == null || avg < prevBest;
    if (newBest) try { localStorage.setItem(bestKey(mode), avg + 'ms'); } catch (e) { /* private mode */ }   // text, so the Arcade hub shows "195ms"
    lastRun = { avg, fastest, mode, times: times.slice(), fouls };

    show('idle', '', '', null);
    $('resAvg').textContent = T('rx.ms', { ms: avg });
    $('resRank').textContent = rankOf(avg);
    $('resNew').textContent = newBest ? T('rx.newBest') : (prevToday == null || avg < prevToday) ? T('rx.newToday') : '';
    const mxT = Math.max(...times);
    $('resBars').innerHTML = times.map((t, i) => `<div class="col"><i class="${t === fastest ? 'best' : ''}" style="height:${Math.round(12 + 60 * t / mxT)}%;animation-delay:${i * 0.08}s"></i><span>${t === fastest ? '⚡' : ''}${t}</span></div>`).join('');
    $('resTaps').innerHTML = 
      (fouls ? `<span style="background:#6b3a2a">${T('rx.fouls', { n: fouls, ms: fouls * FOUL_MS })}</span>` : '');
    $('resInfo').innerHTML = recordsHtml();
    $('copyMsg').textContent = '';
    if (window.VALPScores) VALPScores.show(mode === 'trap' ? 'reaction_trap' : 'reaction', avg, $('resNew'));   // online ranking (js/scores.js)
    $('result').hidden = false;
    if (newBest || prevToday == null || avg < prevToday) buzz(80);
    SND.done(tier(avg));
    if (newBest && prevBest != null || tier(avg) <= 1) VALPKit.confetti(['⚡', '⭐', '✨', '🎉'], 30);
  }

  function recordsHtml() {
    const d = todayData(), runs = d[mode], best = bestOf(mode);
    const fast = runs.length ? Math.min(...runs.map(r => r.fast)) : null;
    let h = `<h3>${T('rx.today', { mode: modeName(mode) })}</h3>`;
    if (!runs.length) h += `<div class="row">${T('rx.none')}</div>`;
    else {
      h += `<div class="row"><span>${T('rx.avg')}</span><b>${T('rx.ms', { ms: runs[0].ms })} · ${rankOf(runs[0].ms)}</b></div>`;
      h += `<div class="row"><span>${T('rx.fastest')}</span><b>${T('rx.ms', { ms: fast })}</b></div>`;
    }
    h += `<div class="row"><span>${T('rx.allTime')}</span><b>${best == null ? '-' : T('rx.ms', { ms: best })}</b></div>`;
    h += `<div class="row"><span>${T('rx.plays')}</span><b>${d.plays}</b></div>`;
    if (runs.length) h += `<div style="margin-top:6px;font-size:13px;color:var(--muted)">${T('rx.runs')}</div><ol>` +
      runs.map(r => `<li>${T('rx.ms', { ms: r.ms })} <span>${clock(r.at)}${r.fouls ? ' · ' + T('rx.fouls', { n: r.fouls, ms: r.fouls * FOUL_MS }) : ''}</span></li>`).join('') + '</ol>';
    return h;
  }

  function openMenu() {
    clearTimeout(timer); signalId++; st = 'menu';
    $('result').hidden = true; $('menu').hidden = false;
    paintMenu();
    show('idle', '', '', null);
  }
  function paintMenu() {
    document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === mode));
    $('recBox').innerHTML = recordsHtml();
    const help = document.querySelector('#menu .help');
    help.textContent = T(mode === 'trap' ? 'rx.helpTrap' : 'rx.help');
  }

  // ---------- input ----------
  stage.addEventListener('pointerdown', e => { if (e.button > 0) return; e.preventDefault(); tapX = e.clientX; tapY = e.clientY; press(e); });
  document.addEventListener('keydown', e => {
    if (e.repeat) return;
    if (e.code === 'Space' || e.code === 'Enter') {
      tapX = innerWidth / 2; tapY = innerHeight / 2;
      if (!$('howto').hidden) { e.preventDefault(); closeHow(); return; }
      if (!$('menu').hidden) { if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); startGame(); } return; }
      if (!$('result').hidden) { e.preventDefault(); startGame(); return; }
      e.preventDefault(); press(e);
    } else if (e.code === 'Escape' && st !== 'menu') openMenu();
  });
  document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.mode; save('valp_reaction_mode', mode); paintMenu(); }));
  $('startBtn').onclick = startGame;
  $('againBtn').onclick = startGame;
  $('menuBtn').onclick = openMenu;
  $('shareBtn').onclick = async () => {
    if (!lastRun) return;
    const dots = lastRun.times.map(t => ['⚡', '🟩', '🟩', '🟨', '🟧', '🟥'][tier(t)]).join('') + (lastRun.fouls ? ' ' + '❌'.repeat(Math.min(5, lastRun.fouls)) : '');
    const text = T('rx.shareText', { mode: modeName(lastRun.mode), ms: lastRun.avg, rank: rankOf(lastRun.avg) }) + '\n' + dots + '  ' + T('rx.cleanBest', { ms: lastRun.fastest });
    const how = await VALPKit.share(text, SITE);
    $('copyMsg').textContent = how === 'shared' ? T('rx.shared') : how === 'copied' ? T('rx.copied') : how === 'cancel' ? '' : T('rx.copyFail', { text: text + ' ' + SITE });
  };
  function openHow() {
    $('tut3').classList.toggle('off', mode !== 'trap'); $('howto').hidden = false;
  }
  function closeHow() { $('howto').hidden = true; try { localStorage.setItem('valp_reaction_seen', '1'); } catch (e) { /* ignore */ } }
  $('helpBtn2').onclick = openHow;
  $('howOk').onclick = closeHow;
  // leaving mid-game: pause the round so a hidden tab does not count
  document.addEventListener('visibilitychange', () => { if (document.hidden && (st === 'wait' || st === 'fake' || st === 'go')) ready(); });
  VALPLang.onChange(() => { if (st === 'menu') paintMenu(); else if (st === 'done') $('resInfo').innerHTML = recordsHtml(); else if (st === 'ready') ready(); });

  if (window.VALPTouch) VALPTouch.exitButton({ href: 'town.html', gear: false, ask: () => st !== 'menu' && st !== 'done' && times.length > 0 });
  openMenu();
  let seen = null; try { seen = localStorage.getItem('valp_reaction_seen'); } catch (e) { /* ignore */ }
  if (!seen) openHow();
})();
