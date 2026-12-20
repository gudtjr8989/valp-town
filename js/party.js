// VALP party-game kit (2026-12-20): shared by the host games draw.html, quiz.html and bingo.html.
//   Room codes:  4 easy letters (no 0/O/1/I), shown big for the host, typed by players or opened from an invite link (?room=CODE).
//   Host tools:  a ✕ next to each player (tap twice to remove), lock the room, copy / share the invite link.
//   Feel:        richer little sounds (Web Audio, no files), a 3-2-1 countdown, a toast line, "+points" pops, flash, shake,
//                and a podium that rises one step at a time with a drum roll.
//   Nothing here sends network messages: each game sends its own (a 'kick' is one tiny broadcast from the host).
//
//   const kit = VALPParty.sfx(() => soundOn)   kit.join() kit.leave() kit.kick() kit.count() kit.go() kit.whoosh() kit.ding()
//                                               kit.drum(ms) kit.fanfare() kit.good() kit.bad() kit.pop()
//   VALPParty.newCode(takenCodes)              a fresh room code
//   VALPParty.cleanCode(text)                  what a player typed -> 'K7QP' or ''
//   VALPParty.wantedRoom()                     the code in this page's address (?room=), once
//   VALPParty.inviteUrl(code)                  the link to send to friends
//   VALPParty.share(code)                      share sheet on phones, copy elsewhere; shows a toast
//   VALPParty.kickBtn(name)                    html of the small ✕ button (host lists)
//   VALPParty.onKick(fn)                       fn(name) after the host taps a ✕ twice
//   VALPParty.wasKicked(game, code) / markKicked(game, code)   so a removed player cannot click straight back in
//   VALPParty.countdown(sec, kit)              big 3-2-1-GO over everything (Promise)
//   VALPParty.toast(text, cls)                 a short line at the top that fades
//   VALPParty.pop(text, el | {x, y}, cls)      "+250" floating up from an element
//   VALPParty.flash('good' | 'bad' | color)    a soft full-screen flash
//   VALPParty.shake(el)                        a little shake
//   VALPParty.podium(el, kit)                  drum roll, then 3rd, 2nd, 1st rise (el has .p1 .p2 .p3 children)
window.VALPParty = (() => {
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tr = (k, v) => (window.VALPLang ? VALPLang.t(k, v) : k);

  if (window.VALPLang) VALPLang.add({
    en: {
      'pt.code': 'Room code', 'pt.codeHint': 'Friends can type this code, or open the invite link.',
      'pt.share': '🔗 Invite link', 'pt.copied': 'Invite link copied! Paste it in the chat.',
      'pt.joinCode': 'Have a room code?', 'pt.codePh': 'CODE', 'pt.go': 'Join',
      'pt.noCode': 'No open room has the code {c}. Check the letters, or ask the host.',
      'pt.lookFor': 'Looking for room {c}...',
      'pt.kick': 'Remove?', 'pt.kickTitle': 'Remove this player (tap twice)',
      'pt.kicked': 'The host removed you from that room.', 'pt.locked': 'That room is locked: the host is not letting new players in.',
      'pt.lock': '🔒 Lock the room', 'pt.unlock': '🔓 Unlock the room', 'pt.lockHint': 'Locked: nobody new can come in.',
      'pt.removed': '{name} was removed', 'pt.go!': 'GO!', 'pt.ready': 'Get ready!',
      'pt.quick': '⚡ Again, same settings', 'pt.finalWait': 'If the host starts again, you will join the next game right here.'
    },
    ko: {
      'pt.code': '방 코드', 'pt.codeHint': '친구가 이 코드를 입력하거나, 초대 링크를 열면 들어와요.',
      'pt.share': '🔗 초대 링크', 'pt.copied': '초대 링크를 복사했어요! 채팅방에 붙여 넣으세요.',
      'pt.joinCode': '방 코드가 있나요?', 'pt.codePh': '코드', 'pt.go': '참가',
      'pt.noCode': '{c} 코드로 열린 방이 없어요. 글자를 확인하거나 방장에게 물어보세요.',
      'pt.lookFor': '{c} 방을 찾는 중...',
      'pt.kick': '내보낼까요?', 'pt.kickTitle': '이 사람 내보내기 (두 번 누르기)',
      'pt.kicked': '방장이 그 방에서 나를 내보냈어요.', 'pt.locked': '그 방은 잠겨 있어요. 방장이 새 참가자를 받지 않고 있어요.',
      'pt.lock': '🔒 방 잠그기', 'pt.unlock': '🔓 잠금 풀기', 'pt.lockHint': '잠김: 새로운 사람은 들어올 수 없어요.',
      'pt.removed': '{name}님을 내보냈어요', 'pt.go!': '시작!', 'pt.ready': '준비!',
      'pt.quick': '⚡ 같은 설정으로 한 판 더', 'pt.finalWait': '방장이 다시 시작하면 여기서 바로 다음 판에 들어가요.'
    },
    // Tiếng Việt (no vi text = English)
    vi: {
      'pt.code': 'Mã phòng', 'pt.codeHint': 'Bạn bè có thể gõ mã này, hoặc mở link mời.', 'pt.share': '🔗 Link mời', 'pt.copied': 'Đã sao chép link mời! Dán vào khung chat nhé.',
      'pt.joinCode': 'Có mã phòng?', 'pt.codePh': 'MÃ', 'pt.go': 'Vào', 'pt.noCode': 'Không có phòng nào đang mở với mã {c}. Kiểm tra lại chữ, hoặc hỏi chủ phòng.',
      'pt.lookFor': 'Đang tìm phòng {c}...', 'pt.kick': 'Mời ra?', 'pt.kickTitle': 'Mời người này ra (chạm hai lần)', 'pt.kicked': 'Chủ phòng đã mời bạn ra khỏi phòng đó.',
      'pt.locked': 'Phòng đó đã khóa: chủ phòng không cho người mới vào.', 'pt.lock': '🔒 Khóa phòng', 'pt.unlock': '🔓 Mở khóa phòng',
      'pt.lockHint': 'Đã khóa: không ai mới vào được.', 'pt.removed': '{name} đã bị mời ra', 'pt.go!': 'BẮT ĐẦU!', 'pt.ready': 'Chuẩn bị!',
      'pt.quick': '⚡ Chơi tiếp, giữ cài đặt', 'pt.finalWait': 'Nếu chủ phòng bắt đầu lại, bạn sẽ vào ván tiếp theo ngay tại đây.'
    }
  });

  // ---------- look ----------
  const css = `
  .pt-code { display: inline-flex; align-items: center; gap: 8px; justify-content: center; margin: 2px auto 6px; }
  .pt-code b { font-family: monospace; font-size: 34px; letter-spacing: 6px; color: #1d2340; background: var(--gold, #ffd166); border: 4px solid var(--line, #0c0f18);
               box-shadow: 0 5px 0 var(--line, #0c0f18); padding: 2px 8px 2px 14px; }
  .pt-code small { color: var(--muted, #9aa1ad); font-size: 12px; }
  .pt-codebox { text-align: center; }
  .pt-codebox .row { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; margin: 6px 0 2px; }
  .pt-chip { font-family: monospace; font-size: 13px; letter-spacing: 2px; padding: 3px 8px; background: #2a3148; color: var(--gold, #ffd166);
             border: 2px solid var(--line, #0c0f18); cursor: pointer; white-space: nowrap; }
  .pt-join { display: flex; gap: 6px; margin: 8px 0 4px; align-items: center; flex-wrap: wrap; }
  .pt-join span { font-size: 13px; color: var(--muted, #9aa1ad); flex: 1 1 100%; }
  .pt-join input { width: 7.5em; font: inherit; font-family: monospace; font-size: 20px; letter-spacing: 4px; text-transform: uppercase; text-align: center;
                   padding: 6px; border: 3px solid var(--line, #0c0f18); background: #f3f1ea; color: #1d2340; flex: 1 1 auto; min-width: 0; }
  .pt-join .btn { flex: none; }
  .kx { margin-left: 4px; font: inherit; font-size: 12px; line-height: 1; padding: 6px 7px; min-width: 28px; min-height: 28px; border: 2px solid var(--line, #0c0f18);
        background: #4a2730; color: #ffb3b3; cursor: pointer; flex: none; }
  .kx.arm { background: #d64545; color: #fff; padding: 6px 8px; }
  .pt-lock.on { background: #7a3b3b; }
  #ptToast { position: fixed; left: 50%; top: 24%; transform: translateX(-50%); z-index: 60; pointer-events: none; display: flex; flex-direction: column; gap: 6px; align-items: center; width: max-content; max-width: 92vw; }
  #ptToast div { background: rgba(20, 24, 36, .94); border: 3px solid var(--line, #0c0f18); color: #fff; padding: 6px 14px; font-size: 15px; text-align: center;
                 box-shadow: 0 4px 0 var(--line, #0c0f18); animation: ptToast 2.6s ease forwards; }
  #ptToast div.good { border-color: #7ee08a; color: #b9f5c0; } #ptToast div.gold { border-color: #ffd166; color: #ffe39a; } #ptToast div.bad { border-color: #ff8f8f; color: #ffc4c4; }
  @keyframes ptToast { 0% { opacity: 0; transform: translateY(-10px) scale(.9); } 10%, 80% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(-6px); } }
  .pt-pop { position: fixed; z-index: 61; pointer-events: none; font-size: 26px; font-weight: bold; color: #7ee08a; text-shadow: 3px 3px 0 #0c0f18, -1px -1px 0 #0c0f18;
            transform: translate(-50%, -50%); animation: ptPop 1.2s ease-out forwards; white-space: nowrap; }
  .pt-pop.gold { color: #ffd166; } .pt-pop.bad { color: #ff8f8f; }
  @keyframes ptPop { 0% { opacity: 0; transform: translate(-50%, -20%) scale(.4); } 18% { opacity: 1; transform: translate(-50%, -70%) scale(1.25); }
                     100% { opacity: 0; transform: translate(-50%, -260%) scale(1); } }
  .pt-flash { position: fixed; inset: 0; z-index: 59; pointer-events: none; animation: ptFlash .5s ease-out forwards; }
  @keyframes ptFlash { from { opacity: .32; } to { opacity: 0; } }
  .pt-shake { animation: ptShake .42s; }
  @keyframes ptShake { 15% { transform: translateX(-7px); } 35% { transform: translateX(6px); } 55% { transform: translateX(-4px); } 75% { transform: translateX(3px); } }
  .pt-count { position: fixed; inset: 0; z-index: 58; display: flex; align-items: center; justify-content: center; pointer-events: none; background: rgba(10, 12, 20, .45); }
  .pt-count b { font-size: clamp(90px, 30vw, 200px); color: var(--gold, #ffd166); text-shadow: 6px 6px 0 #0c0f18, -2px -2px 0 #0c0f18; animation: ptNum .9s ease-out forwards; }
  .pt-count b.go { color: #7ee08a; font-size: clamp(64px, 20vw, 150px); }
  .pt-count small { position: absolute; top: 28%; font-size: 22px; color: #fff; text-shadow: 2px 2px 0 #0c0f18; }
  @keyframes ptNum { 0% { transform: scale(2.4); opacity: 0; } 25% { transform: scale(.92); opacity: 1; } 40% { transform: scale(1); } 85% { opacity: 1; } 100% { transform: scale(.7); opacity: 0; } }
  .pt-rise > div { opacity: 0; }
  .pt-rise > div.up { opacity: 1; animation: ptRise .6s cubic-bezier(.3, 1.5, .5, 1); }
  .pt-rise > div.up .step { animation: ptStep .6s ease-out; transform-origin: bottom; }
  @keyframes ptRise { 0% { transform: translateY(40px); opacity: 0; } 100% { transform: none; opacity: 1; } }
  @keyframes ptStep { 0% { transform: scaleY(0); } 100% { transform: scaleY(1); } }
  .pt-in { animation: ptIn .35s cubic-bezier(.3, 1.4, .5, 1) backwards; }
  @keyframes ptIn { 0% { transform: translateY(14px) scale(.96); opacity: 0; } 100% { transform: none; opacity: 1; } }
  .pt-final-hint { text-align: center; color: var(--muted, #9aa1ad); font-size: 13px; margin: 8px 0 0; }
  @media (prefers-reduced-motion: reduce) { .pt-shake, .pt-in, .pt-rise > div.up, .pt-rise > div.up .step { animation: none !important; } }
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- sounds ----------
  let actx = null, noise = null;
  const ctx = () => { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume().catch(() => {}); return actx; };
  // wake the sound up on the first touch (phones keep it asleep until then)
  addEventListener('pointerdown', () => { try { ctx(); } catch (e) { /* no sound */ } }, { once: true, capture: true });
  function tone(a, f, t, d, type = 'square', vol = .06, slide = 0) {
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * slide), t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .02);
  }
  function hit(a, t, d = .06, vol = .09, hp = 900) {     // a short noise hit (drum, snare)
    if (!noise) { noise = a.createBuffer(1, a.sampleRate * .3, a.sampleRate); const ch = noise.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1; }
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = noise; f.type = 'highpass'; f.frequency.value = hp;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(f).connect(g).connect(a.destination); s.start(t); s.stop(t + d + .02);
  }
  function sfx(isOn) {
    const run = fn => { if (!isOn()) return; try { const a = ctx(); fn(a, a.currentTime + .01); } catch (e) { /* no sound */ } };
    const seq = (notes, type = 'square', vol = .06) => run((a, t) => { for (const [f, d] of notes) { if (f) tone(a, f, t, d * 1.1, type, vol); t += d; } });
    return {
      join: () => seq([[784, .06], [1175, .1]], 'triangle', .08),
      leave: () => seq([[587, .07], [392, .12]], 'triangle', .07),
      kick: () => run((a, t) => { tone(a, 300, t, .25, 'sawtooth', .05, .3); hit(a, t, .12, .08, 300); }),
      count: () => run((a, t) => { tone(a, 660, t, .14, 'square', .06); hit(a, t, .04, .05, 3000); }),
      go: () => run((a, t) => { tone(a, 523, t, .1, 'square', .05); tone(a, 1047, t + .08, .35, 'square', .06); tone(a, 784, t + .08, .35, 'triangle', .05); hit(a, t + .08, .2, .07, 1500); }),
      whoosh: () => run((a, t) => { tone(a, 180, t, .28, 'sawtooth', .025, 5); hit(a, t, .25, .05, 2500); }),
      ding: () => run((a, t) => { tone(a, 1319, t, .5, 'triangle', .07); tone(a, 1976, t, .3, 'sine', .03); }),
      pop: () => run((a, t) => { tone(a, 500, t, .08, 'square', .05, 2.2); }),
      good: () => run((a, t) => { [523, 659, 784, 1047].forEach((f, i) => tone(a, f, t + i * .07, .16, 'square', .055)); tone(a, 2093, t + .28, .3, 'sine', .03); }),
      bad: () => run((a, t) => { tone(a, 233, t, .18, 'sawtooth', .05); tone(a, 196, t + .16, .3, 'sawtooth', .05); }),
      drum: (ms = 1400) => run((a, t) => {          // a snare roll that speeds up, then a crash
        const end = t + ms / 1000; let gap = .11;
        for (let x = t; x < end; x += gap) { hit(a, x, .05, .03 + .05 * (x - t) / (ms / 1000), 1800); gap = Math.max(.035, gap * .93); }
        hit(a, end, .5, .12, 600); tone(a, 98, end, .4, 'sine', .12);
      }),
      fanfare: () => run((a, t) => {
        const n = [[523, .12], [523, .12], [523, .12], [659, .36], [587, .12], [659, .12], [784, .6]];
        for (const [f, d] of n) { tone(a, f, t, d * 1.05, 'square', .05); tone(a, f / 2, t, d * 1.05, 'triangle', .05); t += d; }
      })
    };
  }

  // ---------- room codes ----------
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function newCode(taken) {
    const used = new Set([...(taken || [])].map(String));
    for (let k = 0; k < 50; k++) {
      let c = ''; const r = crypto.getRandomValues(new Uint32Array(4));
      for (const v of r) c += ABC[v % ABC.length];
      if (!used.has(c)) return c;
    }
    return Math.random().toString(36).slice(2, 6).toUpperCase();
  }
  const cleanCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  let wanted = cleanCode(new URLSearchParams(location.search).get('room'));
  const wantedRoom = () => { const w = wanted; wanted = ''; return w; };
  function inviteUrl(code) { return location.origin + location.pathname + '?room=' + encodeURIComponent(code); }
  async function share(code) {
    const url = inviteUrl(code);
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: document.title, text: tr('pt.code') + ': ' + code, url }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(url); }
    catch (e) {
      const t = document.createElement('textarea'); t.value = url; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (er) { /* ignore */ } t.remove();
    }
    toast(tr('pt.copied'), 'good');
  }
  const KICK_KEY = (g, c) => 'valp_kicked_' + g + '_' + c;
  const wasKicked = (g, c) => { try { return sessionStorage.getItem(KICK_KEY(g, c)) === '1'; } catch (e) { return false; } };
  const markKicked = (g, c) => { try { sessionStorage.setItem(KICK_KEY(g, c), '1'); } catch (e) { /* ignore */ } };

  // ---------- host: remove a player (tap twice) ----------
  const kickBtn = name => `<button type="button" class="kx" data-kick="${esc(name)}" title="${esc(tr('pt.kickTitle'))}">✕</button>`;
  let kickFn = null;
  const onKick = fn => { kickFn = fn; };
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.kx');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (b.classList.contains('arm')) { if (kickFn) kickFn(b.dataset.kick); return; }
    document.querySelectorAll('.kx.arm').forEach(x => { x.classList.remove('arm'); x.textContent = '✕'; });
    b.classList.add('arm'); b.textContent = tr('pt.kick');
    setTimeout(() => { if (b.isConnected) { b.classList.remove('arm'); b.textContent = '✕'; } }, 3000);
  }, true);

  // ---------- effects ----------
  function toast(text, cls) {
    let box = document.getElementById('ptToast');
    if (!box) { box = document.createElement('div'); box.id = 'ptToast'; document.body.appendChild(box); }
    const d = document.createElement('div'); if (cls) d.className = cls; d.textContent = text;
    box.appendChild(d); while (box.children.length > 3) box.firstChild.remove();
    setTimeout(() => d.remove(), 2700);
  }
  function pop(text, at, cls) {
    let x = innerWidth / 2, y = innerHeight / 2;
    if (at && at.getBoundingClientRect) { const r = at.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    else if (at && at.x != null) { x = at.x; y = at.y; }
    const d = document.createElement('div'); d.className = 'pt-pop' + (cls ? ' ' + cls : ''); d.textContent = text;
    d.style.left = x + 'px'; d.style.top = y + 'px';
    document.body.appendChild(d); setTimeout(() => d.remove(), 1300);
  }
  function flash(kind) {
    if (calm) return;
    const d = document.createElement('div'); d.className = 'pt-flash';
    d.style.background = kind === 'good' ? '#7ee08a' : kind === 'bad' ? '#ff5a5a' : kind === 'gold' ? '#ffd166' : (kind || '#fff');
    document.body.appendChild(d); setTimeout(() => d.remove(), 550);
  }
  function shake(el) { if (!el || calm) return; el.classList.remove('pt-shake'); void el.offsetWidth; el.classList.add('pt-shake'); setTimeout(() => el.classList.remove('pt-shake'), 450); }
  function enter(el) { if (!el || calm) return; el.classList.remove('pt-in'); void el.offsetWidth; el.classList.add('pt-in'); }
  let countBox = null, countTimers = [];
  function stopCountdown() { countTimers.forEach(clearTimeout); countTimers = []; if (countBox) { countBox.remove(); countBox = null; } }
  function countdown(sec, kit, label) {
    stopCountdown();
    return new Promise(res => {
      countBox = document.createElement('div'); countBox.className = 'pt-count'; document.body.appendChild(countBox);
      const box = countBox, n = Math.max(0, Math.round(sec));
      const showN = k => {
        if (box !== countBox) return;
        box.innerHTML = (label ? `<small>${esc(label)}</small>` : '') + (k > 0 ? `<b>${k}</b>` : `<b class="go">${esc(tr('pt.go!'))}</b>`);
        if (kit) (k > 0 ? kit.count : kit.go)();
      };
      for (let k = n; k >= 0; k--) countTimers.push(setTimeout(() => showN(k), (n - k) * 1000));
      countTimers.push(setTimeout(() => { if (box === countBox) { box.remove(); countBox = null; } res(); }, n * 1000 + 650));
    });
  }
  function podium(el, kit) {
    if (!el) return;
    const steps = ['p3', 'p2', 'p1'].map(c => el.querySelector('.' + c)).filter(Boolean);
    el.classList.add('pt-rise');
    if (calm || !steps.length) { el.querySelectorAll(':scope > div').forEach(d => d.classList.add('up')); if (kit) kit.fanfare(); return; }
    if (kit) kit.drum(1300);
    steps.forEach((d, i) => setTimeout(() => {
      d.classList.add('up');
      if (d.classList.contains('p1') && kit) { kit.fanfare(); flash('gold'); }
      else if (kit) kit.pop();
    }, i === steps.length - 1 ? 1350 : 350 + i * 420));
  }

  return { sfx, newCode, cleanCode, wantedRoom, inviteUrl, share, kickBtn, onKick, wasKicked, markKicked,
           toast, pop, flash, shake, enter, countdown, stopCountdown, podium, esc };
})();
