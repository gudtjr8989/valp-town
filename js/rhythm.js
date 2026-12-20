// VALP Town - Rhythm Tap (2026-12-20)
//   Notes fall down 4 lanes; tap them when they reach the line, in time with the music.
//   3 songs, each with Easy / Normal / Hard. All music is synthesised live with Web Audio (no sound files):
//   the chart (the falling notes) is made from the same melody and drum data, so every note is a real sound.
//   Keys: D F J K (or arrows), phones: tap the lanes. Esc / ⏸ = pause.
//   Score: up to 1,000,000 (Perfect 100 %, Great 70 %, Good 40 %). Best scores stay on this device:
//   localStorage 'valp_best_rhythm' (best score of all songs, read by the arcade hub) and 'valp_rhythm_scores' (each song).
(() => {
  const $ = id => document.getElementById(id);
  const T = (k, v) => VALPLang.t(k, v);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  // ================== texts ==================
  VALPLang.add({
    en: {
      'rh.title': '🥁 Rhythm Tap', 'rh.intro': 'Tap when the notes reach the line, in time with the music!',
      'rh.settings': 'Settings', 'rh.speed': 'Note speed', 'rh.offset': 'Timing offset', 'rh.tick': 'Tap sound',
      'rh.offsetHint': 'Bluetooth earphones? Use "Fix my timing" after a song.',
      'rh.how': 'How to play', 'rh.howText': 'Keyboard: <b>D F J K</b> (or ← ↓ ↑ →). Phone: tap the 4 lanes. <b>Esc</b> = pause.<br>Hit the notes as they touch the line. Longer combos look cooler, and a full combo gets a ⭐.',
      'rh.back': '⬅ Back to town', 'rh.credit': 'All music is made live in your browser (no sound files). Music & game: VALP Town.',
      'rh.paused': '⏸ Paused', 'rh.resume': '▶ Continue', 'rh.restart': '⟳ Restart', 'rh.songs': '☰ Songs', 'rh.again': '⟳ Play again',
      'rh.easy': 'Easy', 'rh.normal': 'Normal', 'rh.hard': 'Hard', 'rh.notes': '{n} notes', 'rh.best': 'Best {s}',
      'rh.perfect': 'Perfect', 'rh.great': 'Great', 'rh.good': 'Good', 'rh.miss': 'Miss', 'rh.maxCombo': 'Max combo', 'rh.score': 'Score',
      'rh.newBest': '🎉 New best!', 'rh.fc': '⭐ Full combo!', 'rh.ap': '🌟 All perfect!',
      'rh.avg': 'Your taps were {ms} ms {dir} on average.', 'rh.early': 'early', 'rh.late': 'late', 'rh.onTime': 'Your taps were right on time!',
      'rh.fix': '🎧 Fix my timing ({ms} ms)', 'rh.fixed': 'Timing offset set to {ms} ms. Try again!',
      'rh.ready': 'Get ready...', 'rh.on': 'ON', 'rh.off': 'OFF', 'rh.EARLY': 'EARLY', 'rh.LATE': 'LATE', 'rh.combo': 'COMBO',
      'rh.tapStart': 'Tap to start the music'
    },
    ko: {
      'rh.title': '🥁 리듬 탭', 'rh.intro': '노트가 선에 닿을 때 음악에 맞춰 탭하세요!',
      'rh.settings': '설정', 'rh.speed': '노트 속도', 'rh.offset': '타이밍 보정', 'rh.tick': '탭 소리',
      'rh.offsetHint': '블루투스 이어폰이면 곡이 끝난 뒤 "타이밍 맞추기"를 눌러 보세요.',
      'rh.how': '하는 법', 'rh.howText': '키보드: <b>D F J K</b> (또는 ← ↓ ↑ →). 폰: 4개 줄을 탭. <b>Esc</b> = 일시정지.<br>노트가 선에 닿는 순간 누르세요. 콤보가 길수록 멋지고, 하나도 안 놓치면 ⭐ 풀콤보!',
      'rh.back': '⬅ 마을로 돌아가기', 'rh.credit': '모든 음악은 브라우저에서 바로 만들어져요 (음원 파일 없음). 음악·게임: VALP 타운.',
      'rh.paused': '⏸ 일시정지', 'rh.resume': '▶ 계속하기', 'rh.restart': '⟳ 처음부터', 'rh.songs': '☰ 곡 고르기', 'rh.again': '⟳ 다시 하기',
      'rh.easy': '쉬움', 'rh.normal': '보통', 'rh.hard': '어려움', 'rh.notes': '노트 {n}개', 'rh.best': '최고 {s}',
      'rh.perfect': '퍼펙트', 'rh.great': '그레이트', 'rh.good': '굿', 'rh.miss': '미스', 'rh.maxCombo': '최대 콤보', 'rh.score': '점수',
      'rh.newBest': '🎉 최고 기록!', 'rh.fc': '⭐ 풀콤보!', 'rh.ap': '🌟 올 퍼펙트!',
      'rh.avg': '평균적으로 {ms}ms {dir} 눌렀어요.', 'rh.early': '빨리', 'rh.late': '늦게', 'rh.onTime': '타이밍이 딱 맞았어요!',
      'rh.fix': '🎧 타이밍 맞추기 ({ms}ms)', 'rh.fixed': '타이밍 보정을 {ms}ms로 바꿨어요. 다시 해 보세요!',
      'rh.ready': '준비...', 'rh.on': '켜짐', 'rh.off': '꺼짐', 'rh.EARLY': '빠름', 'rh.LATE': '느림', 'rh.combo': '콤보',
      'rh.tapStart': '탭하면 음악이 시작돼요'
    }
  });

  // ================== songs ==================
  // Each section = 8 bars. chords: one per bar. mel: one string per bar, 8 eighth-notes ('.' rest, '-' hold).
  // drums: 16 steps per bar. Every song is original (written for VALP Town).
  const SONGS = [
    {
      id: 'frog', emoji: '🐸', bpm: 100, lead: 'square', bass: 'bounce',
      name: { en: 'Frog Pond Hop', ko: '개구리 연못 폴짝' }, sub: { en: 'Bouncy & easy · 100 BPM', ko: '통통 튀는 쉬운 곡 · 100 BPM' },
      drums: { k: 'x.......x.x.....', s: '....x.......x...', h: '..x...x...x...x.' },
      sec: {
        A: { chords: ['C', 'G', 'Am', 'F', 'C', 'F', 'G', 'C'],
          mel: ['E5 - G5 . C6 - G5 .', 'D5 - G5 . B5 - G5 .', 'C5 . E5 . A5 - G5 E5', 'F5 - - . A5 . F5 .',
                'E5 - G5 . C6 - E6 .', 'D6 - C6 . A5 - F5 .', 'G5 . A5 . B5 . D6 .', 'C6 - - - . . . .'] },
        B: { chords: ['F', 'G', 'Em', 'Am', 'F', 'G', 'C', 'C'],
          mel: ['A5 . A5 C6 . A5 G5 F5', 'G5 . G5 B5 . G5 F5 D5', 'E5 . G5 . B5 . G5 .', 'A5 - - . E5 . A5 .',
                'F5 A5 C6 . F5 A5 C6 .', 'G5 B5 D6 . G5 B5 D6 .', 'E6 . D6 . C6 . G5 .', 'C6 - . . G5 . C6 .'] }
      },
      form: ['A', 'B', 'A'], intro: 2
    },
    {
      id: 'snow', emoji: '❄️', bpm: 120, lead: 'bell', bass: 'walk', shaker: true,
      name: { en: 'Snowy Square Bells', ko: '눈 오는 광장의 종소리' }, sub: { en: 'Winter bells · 120 BPM', ko: '겨울 종소리 · 120 BPM' },
      drums: { k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
      sec: {
        A: { chords: ['G', 'D', 'Em', 'C', 'G', 'C', 'D', 'G'],
          mel: ['D5 . G5 . B5 . D6 .', 'C6 . B5 . A5 - F#5 .', 'G5 . B5 . E6 - D6 .', 'C6 - B5 . G5 - - .',
                'B5 . D6 . G6 - D6 .', 'E6 . D6 C6 B5 . A5 .', 'A5 . B5 . C6 . F#5 .', 'G5 - - - . . D5 .'] },
        B: { chords: ['C', 'D', 'Bm', 'Em', 'C', 'D', 'G', 'G'],
          mel: ['E5 G5 C6 . E5 G5 C6 .', 'F#5 A5 D6 . F#5 A5 D6 .', 'D6 . B5 . F#5 . B5 .', 'E6 - - . B5 . G5 .',
                'C6 . E6 . G6 . E6 .', 'D6 . F#6 . A6 - F#6 .', 'G6 . D6 . B5 . D6 .', 'G6 - - - . . . .'] }
      },
      form: ['A', 'B', 'A', 'B'], intro: 2
    },
    {
      id: 'neon', emoji: '🌃', bpm: 140, lead: 'saw', bass: 'octave',
      name: { en: 'Neon Tower Run', ko: '네온 타워 질주' }, sub: { en: 'Fast synth · 140 BPM', ko: '빠른 신스 · 140 BPM' },
      drums: { k: 'x.....x...x.....', s: '....x.......x..x', h: 'x.x.x.x.x.x.x.x.' },
      sec: {
        A: { chords: ['Am', 'F', 'C', 'G', 'Am', 'F', 'G', 'G'],
          mel: ['A5 . C6 . E6 . C6 D6', 'C6 . A5 . F5 . A5 .', 'G5 . C6 . E6 - D6 C6', 'B5 - - . G5 . B5 D6',
                'E6 . E6 D6 C6 . A5 .', 'C6 . C6 A5 F5 . A5 .', 'B5 . D6 . G6 . F6 E6', 'D6 - - - . . E5 G5'] },
        B: { chords: ['F', 'G', 'Em', 'Am', 'F', 'G', 'Am', 'Am'],
          mel: ['A5 - C6 - F6 - E6 .', 'D6 - B5 - G5 . B5 .', 'E6 . G6 . E6 . B5 .', 'C6 - - . A5 . C6 E6',
                'F6 . E6 . C6 . A5 .', 'B5 . D6 . G6 . B6 .', 'A6 . E6 . C6 . E6 .', 'A6 - - - . . . .'] }
      },
      form: ['A', 'B', 'A', 'B'], intro: 4
    }
  ];
  const DIFFS = ['easy', 'normal', 'hard'];

  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midi = s => { const m = /^([A-G])([#b]?)(\d)$/.exec(s); return 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function chordNotes(c) {   // 'Am' -> [root midi (octave 3), third, fifth]
    const m = /^([A-G][#b]?)(m?)$/.exec(c);
    const r = midi(m[1] + '3');
    return [r, r + (m[2] ? 3 : 4), r + 7];
  }

  // Build everything for one song: audio events (in beats) and the melody / drum hits used for charts.
  function build(song) {
    const ev = [], mel = [], drum = [];
    let bar = 0;
    const bars = [];           // { chord, mel|null }
    const first = song.sec[song.form[0]];
    for (let i = 0; i < song.intro; i++) bars.push({ chord: first.chords[i % 8], mel: null, intro: true });
    for (const name of song.form) { const s = song.sec[name]; for (let i = 0; i < 8; i++) bars.push({ chord: s.chords[i], mel: s.mel[i] }); }
    const lastChord = bars[bars.length - 1].chord;
    for (const b of bars) {
      const b0 = bar * 4, ch = chordNotes(b.chord);
      // drums
      for (let st = 0; st < 16; st++) {
        const t = b0 + st / 4;
        if (song.drums.k[st] === 'x') { ev.push({ t, f: 'kick' }); drum.push({ t, k: 'k' }); }
        if (song.drums.s[st] === 'x' && !(b.intro && bar === 0)) { ev.push({ t, f: 'snare' }); drum.push({ t, k: 's' }); }
        if (song.drums.h[st] === 'x') ev.push({ t, f: 'hat' });
        if (song.shaker && st % 2 === 1) ev.push({ t, f: 'shaker' });
      }
      // bass
      if (song.bass === 'bounce') [0, 1, 2, 3].forEach(q => ev.push({ t: b0 + q, f: 'bass', m: q % 2 ? ch[2] - 12 : ch[0] - 12, d: 0.45 }));
      else if (song.bass === 'walk') [0, 1, 2, 3].forEach(q => ev.push({ t: b0 + q, f: 'bass', m: [ch[0], ch[1], ch[2], ch[1]][q] - 12, d: 0.8 }));
      else for (let e = 0; e < 8; e++) ev.push({ t: b0 + e / 2, f: 'bass', m: ch[0] - (e % 2 ? 0 : 12), d: 0.4 });
      // pad
      ev.push({ t: b0, f: 'pad', ms: ch.map(n => n + 12), d: 3.9 });
      // melody
      if (b.mel) {
        const tok = b.mel.trim().split(/\s+/);
        for (let e = 0; e < 8; e++) {
          if (tok[e] === '.' || tok[e] === '-') continue;
          let len = 1; while (e + len < 8 && tok[e + len] === '-') len++;
          const n = { t: b0 + e / 2, m: midi(tok[e]), d: len / 2 };
          mel.push(n); ev.push({ t: n.t, f: 'lead', m: n.m, d: n.d });
        }
      }
      bar++;
    }
    // ending: one big chord and the home note
    const b0 = bar * 4, ch = chordNotes(lastChord);
    ev.push({ t: b0, f: 'kick' }, { t: b0, f: 'crash' }, { t: b0, f: 'bass', m: ch[0] - 12, d: 3 }, { t: b0, f: 'pad', ms: ch.map(n => n + 12), d: 4 });
    const home = mel.length ? mel[mel.length - 1].m : 72;
    ev.push({ t: b0, f: 'lead', m: home, d: 2.5 });
    mel.push({ t: b0, m: home, d: 2 });
    ev.sort((a, b) => a.t - b.t);
    return { ev, mel, drum, beats: b0 + 4 };
  }

  // Turn melody (+ drums on Hard) into falling notes. Lanes follow the melody's shape: higher notes to the right.
  function chart(song, data, diff) {
    const ms = data.mel.map(n => n.m), lo = Math.min(...ms), hi = Math.max(...ms);
    const laneOf = m => Math.min(3, Math.floor((m - lo) / (hi - lo + 1) * 4));
    const out = [];
    let last = -9;
    const gap = diff === 'easy' ? (song.bpm >= 115 ? 2 : 1) : diff === 'normal' ? 0.5 : 0.25;
    let prevLane = -1;
    for (const n of data.mel) {
      if (diff === 'easy' && Math.abs(n.t - Math.round(n.t)) > 1e-6) continue;
      if (n.t - last < gap - 1e-6) continue;
      let lane = laneOf(n.m);
      if (diff !== 'easy' && lane === prevLane && n.t - last < 0.75) lane = (lane + (lane < 2 ? 1 : -1));  // fast repeats: move a little
      out.push({ t: n.t, lane }); last = n.t; prevLane = lane;
    }
    if (diff === 'hard') {
      const taken = out.map(n => n.t);
      for (const d of data.drum) {
        if (d.k !== 's' && Math.abs(d.t % 1) > 1e-6) continue;          // snares, and kicks on the beat
        if (taken.some(t => Math.abs(t - d.t) < 0.49)) continue;
        const near = out.reduce((a, n) => (n.t < d.t && (!a || n.t > a.t)) ? n : a, null);
        const lane = near ? (near.lane + 2) % 4 : (d.k === 's' ? 2 : 1);
        out.push({ t: d.t, lane }); taken.push(d.t);
      }
      // chords: a second note on the first beat of every second bar (if the melody plays there)
      for (const n of out.slice()) if (n.t % 8 === 0 && n.t > 0) out.push({ t: n.t, lane: (n.lane + 2) % 4, dbl: true });
    }
    out.sort((a, b) => a.t - b.t || a.lane - b.lane);
    const spb = 60 / song.bpm;
    return out.map(n => ({ time: n.t * spb, lane: n.lane, hit: null }));
  }

  // ================== sound (Web Audio) ==================
  let ac = null, master = null, noiseBuf = null;
  function audio() {
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ac = new C();
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function newMaster() {
    if (master) { try { master.disconnect(); } catch (e) { /* ignore */ } }
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    master = ac.createGain(); master.gain.value = 0.8;
    master.connect(comp); comp.connect(ac.destination);
    return master;
  }
  function env(g, t, a, peak, dec, end = 0.0001) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(end, t + a + dec);
  }
  function osc(type, f, t, dur, out) { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.connect(out); o.start(t); o.stop(t + dur + 0.05); return o; }
  function noise(t, dur, out) { const s = ac.createBufferSource(); s.buffer = noiseBuf; s.connect(out); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05); return s; }
  const SYN = {
    kick(t, o) { const g = ac.createGain(); g.connect(o); env(g, t, 0.003, 0.9, 0.28); const x = osc('sine', 150, t, 0.3, g); x.frequency.exponentialRampToValueAtTime(42, t + 0.14); },
    snare(t, o) {
      const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.8;
      const g = ac.createGain(); g.connect(o); f.connect(g); env(g, t, 0.002, 0.45, 0.16); noise(t, 0.2, f);
      const g2 = ac.createGain(); g2.connect(o); env(g2, t, 0.002, 0.25, 0.08); osc('triangle', 190, t, 0.1, g2);
    },
    hat(t, o) { const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 8000; const g = ac.createGain(); f.connect(g); g.connect(o); env(g, t, 0.001, 0.16, 0.04); noise(t, 0.06, f); },
    shaker(t, o) { const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 9000; f.Q.value = 2; const g = ac.createGain(); f.connect(g); g.connect(o); env(g, t, 0.01, 0.12, 0.06); noise(t, 0.08, f); },
    crash(t, o) { const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 4000; const g = ac.createGain(); f.connect(g); g.connect(o); env(g, t, 0.003, 0.3, 1.6); noise(t, 1.0, f); noise(t + 0.9, 0.8, f); },
    bass(t, o, e, spb) {
      const d = e.d * spb, f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700;
      const g = ac.createGain(); f.connect(g); g.connect(o); env(g, t, 0.01, 0.32, d);
      osc('triangle', hz(e.m), t, d, f); osc('square', hz(e.m), t, d, (() => { const q = ac.createGain(); q.gain.value = 0.25; q.connect(f); return q; })());
    },
    pad(t, o, e, spb) {
      const d = e.d * spb, g = ac.createGain(); g.connect(o);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.035, t + 0.25); g.gain.linearRampToValueAtTime(0.0001, t + d);
      e.ms.forEach(m => osc('triangle', hz(m), t, d, g));
    },
    lead(t, o, e, spb, kind) {
      const d = Math.max(0.12, e.d * spb), g = ac.createGain();
      if (kind === 'bell') {
        g.connect(o); env(g, t, 0.004, 0.22, Math.max(0.9, d * 1.5));
        osc('sine', hz(e.m), t, 1.6, g);
        const g2 = ac.createGain(); g2.gain.value = 0.35; g2.connect(g); osc('sine', hz(e.m) * 3, t, 1.0, g2);
        const g3 = ac.createGain(); g3.connect(o); env(g3, t, 0.002, 0.06, 0.25); osc('sine', hz(e.m) * 5.4, t, 0.3, g3);
      } else if (kind === 'saw') {
        const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 4;
        f.frequency.setValueAtTime(4500, t); f.frequency.exponentialRampToValueAtTime(1100, t + d);
        f.connect(g); g.connect(o); env(g, t, 0.006, 0.12, d * 0.95);
        const a = osc('sawtooth', hz(e.m), t, d, f), b = osc('sawtooth', hz(e.m), t, d, f); a.detune.value = -8; b.detune.value = 8;
      } else {
        const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 3200;
        f.connect(g); g.connect(o); env(g, t, 0.006, 0.13, d * 0.9);
        osc('square', hz(e.m), t, d, f);
      }
    },
    tick(t, o, lane) { const g = ac.createGain(); g.connect(o); env(g, t, 0.001, 0.12, 0.05); osc('sine', [1320, 1480, 1660, 1760][lane], t, 0.07, g); }
  };

  // ================== game state ==================
  const cv = $('game'), ctx = cv.getContext('2d');
  const fx = VALPFx.create();
  let W = 0, H = 0, DPR = 1;
  let speed = store.get('valp_rhythm_speed', 2), offsetMs = store.get('valp_rhythm_offset', 0), tickOn = store.get('valp_rhythm_tick', true);
  let G = null;              // the song being played
  let lastPick = null;       // { song, diff }
  const held = [0, 0, 0, 0], laneFlash = [0, 0, 0, 0];
  const JUDGE = [{ k: 'perfect', w: 0.045, v: 1, c: '#ffe36b' }, { k: 'great', w: 0.09, v: 0.7, c: '#7dffb0' }, { k: 'good', w: 0.135, v: 0.4, c: '#8fd0f0' }];
  const MISS = { k: 'miss', c: '#ff6b7d' };
  const LANE_COL = ['#ff7bac', '#ffd166', '#7ee0ff', '#a98bff'];
  const KEYS = { KeyD: 0, KeyF: 1, KeyJ: 2, KeyK: 3, ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3 };
  const DANCERS = ['fruckee', 'blue_rabbit', 'hohoia', 'gaebulbul'].map(n => { const i = new Image(); i.src = `images/character/${n}_pixel.png`; return i; });

  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  }
  addEventListener('resize', resize); resize();

  const layout = () => {
    const laneW = Math.min(96, (W * 0.92) / 4), x0 = (W - laneW * 4) / 2;
    return { laneW, x0, hitY: Math.round(H * (W > H ? 0.8 : 0.78)) };
  };
  const latency = () => (ac && (ac.outputLatency || ac.baseLatency)) || 0;
  const songTime = () => G ? ac.currentTime - G.start - latency() : 0;     // seconds since the first beat, as heard

  // ---------- start / stop ----------
  function start(song, diff) {
    if (!audio()) { alert('Sorry, this browser cannot play Web Audio.'); return; }
    lastPick = { song, diff };
    stopAudio();
    const data = song._data || (song._data = build(song));
    const notes = chart(song, data, diff);
    const spb = 60 / song.bpm;
    G = { song, diff, data, notes, spb, start: ac.currentTime + 0.7, out: newMaster(), evI: 0, nextNote: 0,
          score: 0, combo: 0, maxCombo: 0, counts: { perfect: 0, great: 0, good: 0, miss: 0 }, offs: [],
          judge: null, judgeT: 0, endT: data.beats * spb, done: false, paused: false, beatSeen: -1 };
    held.fill(0); fx.clear();
    hide('menu'); hide('result'); hide('pause'); $('pauseBtn').hidden = false;
    clearInterval(schedTimer); schedTimer = setInterval(schedule, 25); schedule();
  }
  let schedTimer = 0;
  function schedule() {
    if (!G || G.paused) return;
    const ahead = ac.currentTime + 0.25, ev = G.data.ev;
    while (G.evI < ev.length) {
      const e = ev[G.evI], t = G.start + e.t * G.spb;
      if (t > ahead) break;
      if (t >= ac.currentTime - 0.02) SYN[e.f](Math.max(t, ac.currentTime), G.out, e, G.spb, G.song.lead);
      G.evI++;
    }
  }
  function stopAudio() {
    clearInterval(schedTimer);
    if (master) { try { master.gain.setValueAtTime(0, ac.currentTime); master.disconnect(); } catch (e) { /* ignore */ } master = null; }
  }
  function pause(on) {
    if (!G || G.done || G.paused === on) return;
    G.paused = on;
    if (on) { ac.suspend(); show('pause'); }
    else { hide('pause'); ac.resume(); }
  }
  function quitToMenu() { stopAudio(); if (ac && ac.state === 'suspended') ac.resume(); G = null; $('pauseBtn').hidden = true; hide('pause'); hide('result'); renderMenu(); show('menu'); }

  // ---------- judging ----------
  function press(lane) {
    held[lane] = 1; laneFlash[lane] = 1;
    if (!G || G.paused || G.done) return;
    if (tickOn) SYN.tick(ac.currentTime, G.out, lane);
    const now = songTime() - offsetMs / 1000;
    let best = null;
    for (let i = G.nextNote; i < G.notes.length; i++) {
      const n = G.notes[i];
      if (n.time - now > JUDGE[2].w) break;
      if (n.hit || n.lane !== lane) continue;
      if (Math.abs(n.time - now) <= JUDGE[2].w) { best = n; break; }
    }
    if (!best) return;
    const dt = now - best.time, j = JUDGE.find(x => Math.abs(dt) <= x.w);
    best.hit = j.k;
    G.counts[j.k]++; G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo); G.offs.push(dt);
    G.score += j.v;
    G.judge = { j, early: j.k !== 'perfect' ? (dt < 0 ? 'early' : 'late') : null }; G.judgeT = 0.6;
    const { laneW, x0, hitY } = layout(), x = x0 + laneW * (lane + 0.5);
    fx.sparks(x, hitY, { n: j.k === 'perfect' ? 14 : 8, colors: [LANE_COL[lane], '#fff', j.c], speed: 220, life: 0.4, up: true });
    fx.ring(x, hitY, { color: j.c, r: laneW * 0.55, life: 0.3, width: 3 });
    if (G.combo > 0 && G.combo % 50 === 0) { fx.text(W / 2, hitY - 150, `${G.combo} ${T('rh.combo')}!`, { color: '#ffd166', size: 30, life: 1.1 }); fx.zoom(0.04, 0.2, W / 2, hitY); }
    VALPTouch.buzz(8);
  }
  function release(lane) { held[lane] = 0; }
  function missCheck(now) {
    while (G.nextNote < G.notes.length) {
      const n = G.notes[G.nextNote];
      if (n.hit) { G.nextNote++; continue; }
      if (now - n.time > JUDGE[2].w) {
        n.hit = 'miss'; G.counts.miss++; G.combo = 0; G.judge = { j: MISS }; G.judgeT = 0.6; G.nextNote++;
        fx.shake(3, 0.15);
      } else break;
    }
  }
  const finalScore = () => Math.round(G.score / Math.max(1, G.notes.length) * 1000000);
  const gradeOf = s => s >= 950000 ? 'S' : s >= 900000 ? 'A' : s >= 800000 ? 'B' : s >= 700000 ? 'C' : 'D';

  function finish() {
    G.done = true; $('pauseBtn').hidden = true; clearInterval(schedTimer);
    const s = finalScore(), g = gradeOf(s), c = G.counts, fc = c.miss === 0, ap = fc && c.great === 0 && c.good === 0;
    const key = `${G.song.id}_${G.diff}`, all = store.get('valp_rhythm_scores', {});
    const old = all[key] || { score: 0 };
    const isBest = s > old.score;
    if (isBest || (fc && !old.fc)) { all[key] = { score: Math.max(s, old.score), grade: isBest ? g : old.grade, fc: fc || !!old.fc }; store.set('valp_rhythm_scores', all); }
    if (s > store.get('valp_best_rhythm', 0)) store.set('valp_best_rhythm', s);
    $('resTitle').textContent = `${G.song.emoji} ${VALPLang.pick(G.song.name)} · ${T('rh.' + G.diff)}`;
    $('resGrade').textContent = g;
    $('resBest').textContent = [isBest && old.score > 0 ? T('rh.newBest') : '', ap ? T('rh.ap') : fc ? T('rh.fc') : ''].filter(Boolean).join('  ');
    const row = (a, b) => `<tr><td>${a}</td><td class="r">${b}</td></tr>`;
    $('resTable').innerHTML = row(`<b>${T('rh.score')}</b>`, `<b>${s.toLocaleString()}</b>`) +
      row(T('rh.perfect'), c.perfect) + row(T('rh.great'), c.great) + row(T('rh.good'), c.good) + row(T('rh.miss'), c.miss) +
      row(T('rh.maxCombo'), G.maxCombo);
    // timing help
    const avg = G.offs.length >= 10 ? Math.round(G.offs.reduce((a, b) => a + b, 0) / G.offs.length * 1000) : 0;
    $('resTiming').textContent = G.offs.length < 10 ? '' : Math.abs(avg) < 12 ? T('rh.onTime') : T('rh.avg', { ms: Math.abs(avg), dir: T(avg < 0 ? 'rh.early' : 'rh.late') });
    const fix = $('fixBtn'), target = offsetMs + avg;
    fix.hidden = !(G.offs.length >= 10 && Math.abs(avg) >= 20);
    fix.textContent = T('rh.fix', { ms: (target > 0 ? '+' : '') + target });
    fix.onclick = () => { setOffset(target); fix.hidden = true; $('resTiming').textContent = T('rh.fixed', { ms: offsetMs }); };
    setTimeout(() => show('result'), 600);
    if (g === 'S' || fc) fx.text(W / 2, H * 0.4, fc ? T('rh.fc') : 'S!', { color: '#ffd166', size: 36, life: 1.4 });
  }

  // ---------- input ----------
  addEventListener('keydown', e => {
    if (e.code === 'Escape' || e.code === 'KeyP') { if (G && !G.done) { pause(!G.paused); e.preventDefault(); } return; }
    const l = KEYS[e.code];
    if (l == null || e.repeat || !G || G.done) return;
    e.preventDefault(); press(l);
  });
  addEventListener('keyup', e => { const l = KEYS[e.code]; if (l != null) release(l); });
  const ptrLane = new Map();
  function laneAt(x) {
    const { laneW, x0 } = layout();
    let l = Math.floor((x - x0) / laneW);
    if (l < 0 || l > 3) l = Math.floor(x / W * 4);    // outside the lanes: use the quarter of the screen
    return Math.max(0, Math.min(3, l));
  }
  cv.addEventListener('pointerdown', e => { e.preventDefault(); if (!G || G.done) return; const l = laneAt(e.clientX); ptrLane.set(e.pointerId, l); press(l); });
  const up = e => { const l = ptrLane.get(e.pointerId); if (l != null) { release(l); ptrLane.delete(e.pointerId); } };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', up);
  document.addEventListener('visibilitychange', () => { if (document.hidden && G && !G.done) pause(true); });

  // ---------- drawing ----------
  let lastT = performance.now();
  function frame(tNow) {
    const dt = Math.min(0.05, (tNow - lastT) / 1000); lastT = tNow;
    fx.update(dt);
    for (let i = 0; i < 4; i++) laneFlash[i] = Math.max(held[i] ? 0.6 : 0, laneFlash[i] - dt * 4);
    const now = G ? songTime() - offsetMs / 1000 : 0;
    if (G && !G.paused && !G.done) {
      missCheck(now);
      if (now > G.endT - 1.2 && G.nextNote >= G.notes.length) finish();
    }
    if (G) G.judgeT = Math.max(0, G.judgeT - dt);
    draw(now);
    requestAnimationFrame(frame);
  }

  function draw(now) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const { laneW, x0, hitY } = layout();
    const beat = G ? Math.max(0, songTime() / G.spb) : performance.now() / 600;
    const pulse = G ? Math.pow(1 - (beat % 1), 3) : 0.2;
    // background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#141a2e'); bg.addColorStop(1, '#0b0d16');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.save();
    fx.camera(ctx, W, H);
    // beat glow
    const glow = ctx.createRadialGradient(W / 2, hitY, 10, W / 2, hitY, Math.max(W, H) * 0.7);
    glow.addColorStop(0, `rgba(255, 209, 102, ${0.08 + pulse * 0.12})`); glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    // dancers: beside the lanes if there is room, otherwise faint at the top
    const side = x0 > 110;
    DANCERS.forEach((img, i) => {
      if (!img.complete || !img.naturalWidth) return;
      const sz = side ? Math.min(96, x0 * 0.6) : Math.min(56, W / 7);
      const hop = (G && !G.paused ? Math.abs(Math.sin((beat + i * 0.5) * Math.PI)) : 0.3) * sz * 0.18;
      let x, y;
      if (side) { x = i < 2 ? x0 / 2 - sz / 2 : x0 + laneW * 4 + x0 / 2 - sz / 2; y = H * (i % 2 ? 0.55 : 0.3) - hop; }
      else { x = W / 2 + (i - 2) * sz * 1.15 + sz * 0.075; y = 46 - hop; ctx.globalAlpha = 0.45; }
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, x, y, sz, sz);
      ctx.globalAlpha = 1;
    });
    // lanes
    for (let i = 0; i < 4; i++) {
      const x = x0 + laneW * i;
      ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.08)';
      ctx.fillRect(x, 0, laneW, H);
      if (laneFlash[i] > 0) {
        const g = ctx.createLinearGradient(0, hitY, 0, hitY - H * 0.5);
        g.addColorStop(0, hexA(LANE_COL[i], 0.45 * laneFlash[i])); g.addColorStop(1, hexA(LANE_COL[i], 0));
        ctx.fillStyle = g; ctx.fillRect(x, 0, laneW, hitY);
      }
    }
    ctx.strokeStyle = 'rgba(16,19,27,0.9)'; ctx.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(x0 + laneW * i, 0); ctx.lineTo(x0 + laneW * i, H); ctx.stroke(); }
    // beat lines (one per bar) scrolling with the notes
    const pps = (hitY + 40) / (2.2 / speed);   // pixels per second
    if (G) {
      const barS = G.spb * 4, firstBar = Math.ceil(now / barS);
      ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1;
      for (let b = firstBar; (b * barS - now) * pps < hitY + 40; b++) {
        const y = hitY - (b * barS - now) * pps;
        ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + laneW * 4, y); ctx.stroke();
      }
    }
    // hit line + targets
    ctx.fillStyle = `rgba(255, 255, 255, ${0.55 + pulse * 0.35})`;
    ctx.fillRect(x0, hitY - 2, laneW * 4, 4);
    for (let i = 0; i < 4; i++) {
      const cx = x0 + laneW * (i + 0.5), r = laneW * 0.36;
      ctx.beginPath(); ctx.arc(cx, hitY, r * (held[i] ? 0.9 : 1), 0, Math.PI * 2);
      ctx.lineWidth = 4; ctx.strokeStyle = LANE_COL[i]; ctx.stroke();
      ctx.fillStyle = held[i] ? hexA(LANE_COL[i], 0.5) : 'rgba(16,19,27,0.6)'; ctx.fill();
      if (!VALPTouch.isTouch) {
        ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('DFJK'[i], cx, hitY + r + 22);
      }
    }
    // notes
    if (G) {
      for (let k = G.nextNote; k < G.notes.length; k++) {
        const n = G.notes[k], y = hitY - (n.time - now) * pps;
        if (y < -40) break;
        if (n.hit) continue;
        const cx = x0 + laneW * (n.lane + 0.5), w = laneW * 0.8, h = Math.max(14, laneW * 0.24);
        ctx.fillStyle = '#10131b'; roundRect(cx - w / 2, y - h / 2 + 3, w, h, 6); ctx.fill();
        ctx.fillStyle = LANE_COL[n.lane]; roundRect(cx - w / 2, y - h / 2, w, h, 6); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(cx - w / 2 + 6, y - h / 2 + 3, w - 12, 3);
      }
    }
    fx.drawWorld(ctx);
    ctx.restore();
    fx.drawScreen(ctx, W, H);
    // HUD
    if (G) {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      // progress
      const p = Math.max(0, Math.min(1, now / G.endT));
      ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(0, 0, W, 4);
      ctx.fillStyle = '#ffd166'; ctx.fillRect(0, 0, W * p, 4);
      ctx.font = 'bold 22px sans-serif'; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#10131b'; ctx.lineWidth = 4;
      ctx.strokeText(finalScoreNow().toLocaleString(), W / 2, 26); ctx.fillText(finalScoreNow().toLocaleString(), W / 2, 26);
      if (G.combo >= 3) {
        const s = 1 + Math.min(0.3, G.judgeT * 0.5);
        ctx.font = `bold ${Math.round(40 * s)}px sans-serif`; ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.fillText(G.combo, W / 2, hitY - H * 0.36);
        ctx.font = 'bold 13px sans-serif'; ctx.fillStyle = '#aab1c5'; ctx.fillText(T('rh.combo'), W / 2, hitY - H * 0.36 + 30);
      }
      if (G.judge && G.judgeT > 0) {
        ctx.globalAlpha = Math.min(1, G.judgeT * 3);
        ctx.font = `bold ${Math.round(26 + G.judgeT * 10)}px sans-serif`; ctx.fillStyle = G.judge.j.c;
        ctx.strokeStyle = '#10131b'; ctx.lineWidth = 5;
        const txt = T('rh.' + G.judge.j.k).toUpperCase(), y = hitY - H * 0.22;
        ctx.strokeText(txt, W / 2, y); ctx.fillText(txt, W / 2, y);
        if (G.judge.early) { ctx.font = 'bold 14px sans-serif'; ctx.fillStyle = G.judge.early === 'early' ? '#8fd0f0' : '#ffb38a'; ctx.fillText(T(G.judge.early === 'early' ? 'rh.EARLY' : 'rh.LATE'), W / 2, y + 26); }
        ctx.globalAlpha = 1;
      }
      if (now < 0 || (G.notes.length && now < G.notes[0].time - 1.2 && now < 3)) {
        ctx.font = 'bold 24px sans-serif'; ctx.fillStyle = '#ffd166';
        ctx.fillText(T('rh.ready'), W / 2, H * 0.4);
      }
    }
  }
  const finalScoreNow = () => G ? Math.round(G.score / Math.max(1, G.notes.length) * 1000000) : 0;
  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`; }

  // ================== menu ==================
  const show = id => { $(id).hidden = false; }, hide = id => { $(id).hidden = true; };
  function renderMenu() {
    const all = store.get('valp_rhythm_scores', {});
    $('songs').innerHTML = SONGS.map((s, si) => {
      const data = s._data || (s._data = build(s));
      return `<div class="song"><div class="top"><span class="emo">${s.emoji}</span><div class="nm"><b>${VALPLang.pick(s.name)}</b><small>${VALPLang.pick(s.sub)}</small></div></div>
        <div class="diffs">${DIFFS.map((d, di) => {
          const b = all[`${s.id}_${d}`], n = chart(s, data, d).length;
          const best = b ? `${b.grade} · ${b.score.toLocaleString()}${b.fc ? ' ⭐' : ''}` : T('rh.notes', { n });
          return `<button class="btn ${['green', '', 'red'][di]}" type="button" data-s="${si}" data-d="${d}">${T('rh.' + d)}<small>${best}</small></button>`;
        }).join('')}</div></div>`;
    }).join('');
    $('spdVal').textContent = speed.toFixed(1);
    $('offVal').textContent = `${offsetMs > 0 ? '+' : ''}${offsetMs} ms`;
    $('tickBtn').textContent = T(tickOn ? 'rh.on' : 'rh.off');
  }
  $('songs').addEventListener('click', e => {
    const b = e.target.closest('button[data-s]'); if (!b) return;
    start(SONGS[+b.dataset.s], b.dataset.d);
  });
  const setSpeed = v => { speed = Math.round(Math.max(1, Math.min(5, v)) * 10) / 10; store.set('valp_rhythm_speed', speed); renderMenu(); };
  const setOffset = v => { offsetMs = Math.max(-300, Math.min(300, Math.round(v))); store.set('valp_rhythm_offset', offsetMs); renderMenu(); };
  $('spdDown').onclick = () => setSpeed(speed - 0.5); $('spdUp').onclick = () => setSpeed(speed + 0.5);
  $('offDown').onclick = () => setOffset(offsetMs - 10); $('offUp').onclick = () => setOffset(offsetMs + 10);
  $('tickBtn').onclick = () => { tickOn = !tickOn; store.set('valp_rhythm_tick', tickOn); renderMenu(); };
  $('pauseBtn').onclick = () => pause(true);
  $('resumeBtn').onclick = () => pause(false);
  $('restartBtn').onclick = () => { if (ac.state === 'suspended') ac.resume(); start(lastPick.song, lastPick.diff); };
  $('quitBtn').onclick = quitToMenu; $('songsBtn').onclick = quitToMenu;
  $('againBtn').onclick = () => start(lastPick.song, lastPick.diff);
  VALPLang.onChange(renderMenu);
  VALPTouch.exitButton({ ask: () => G && !G.done, onExit: stopAudio });

  renderMenu();
  requestAnimationFrame(frame);
  window.__rhythm = { SONGS, build, chart, press, release, get G() { return G; }, get now() { return G ? songTime() - offsetMs / 1000 : 0; } };   // for testing
})();
