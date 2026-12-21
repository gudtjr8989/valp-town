// VALP Town - Rhythm Tap music engine (2026-12-20)
//   Turns a song written as text (js/rhythm_tracks.js) into
//     1. a list of sound events, rendered once into a sound file by tools/rhythm_render.mjs (audio/rhythm/<id>.mp3),
//        or rendered in the browser if the file is missing (VALPMusic.render), and
//     2. the falling notes (VALPMusic.chart), made from the same melody, drums and arpeggios, so every note is a real sound.
//   Everything here is original VALP Town music code. No samples, no sound files from anywhere else.
//
//   Song text, in short:
//     bpm, swing (0..0.3), pump (side-chain 0..0.7), inst { lead, bass, pad, arp, leadOct }, drums { main, chorus?, ... }
//     sec { V: { chords: 'Am F C G ...', mel: [8 bars] }, C: { ... } }, form: 'I V C B V C D O'
//     Melody bar: 8 (or 16) tokens: a note like A5 / C#6 / Bb5, '.' = rest, '-' = keep holding.
//     Drum bar: 16 steps per instrument: k kick, s snare, c clap, h hat, o open hat, r ride ('x' hit, 'g' soft).
//     Auto sections: I intro, B build-up (snare roll + riser), D drop (the chorus with an impact), O outro.
//     Extra (2026-12-21, rock songs): gtrPat '16 steps' = distorted power-chord rhythm guitar ('x' hit, '-' hold).
//       A section may set lead: 'bell' (its own lead sound), drums: 'off' (silence), gtr: 0, impact: true,
//       and any other letter can be a section of its own (e.g. M = a music-box part), as long as it has chords.
//     song.diffs: which difficulties the song offers (default easy normal hard; 'insane' is the 4th).
window.VALPMusic = (() => {
  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midi = s => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(s); if (!m) throw new Error('bad note ' + s); return 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const QUAL = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], sus4: [0, 5, 7], sus2: [0, 2, 7], dim: [0, 3, 6], add9: [0, 4, 7, 14] };
  function chordOf(c) {                 // 'F#m7' -> { root (midi, octave 3), iv: [intervals] }
    const m = /^([A-G][#b]?)(maj7|m7|m|7|sus4|sus2|dim|add9)?$/.exec(c);
    if (!m) throw new Error('bad chord ' + c);
    return { root: midi(m[1] + '3'), iv: QUAL[m[2] || ''] };
  }
  const split = s => (Array.isArray(s) ? s : s.trim().split(/\s+/));

  // ================== song -> events ==================
  // Every event is in beats: { t, f: instrument, m: midi, d: length in beats, v: loudness }.
  function build(song) {
    const ev = [], mel = [], drum = [], arp = [], gtr = [], bassN = [], secs = [];
    const V = song.sec.V, C = song.sec.C || V;
    const auto = {
      I: { bars: 4, chords: split(V.chords).slice(0, 4), drums: 'intro', arp: 1, bass: 1, intro: true },
      B: { bars: 4, chords: split(C.chords).slice(0, 4), drums: 'build', arp: 1, bass: 0, build: true },
      D: Object.assign({}, C, { drop: true }),
      O: { bars: 4, chords: split(V.chords).slice(0, 4), drums: 'outro', arp: 1, bass: 1, outro: true }
    };
    const getSec = n => song.sec[n] || auto[n];
    const form = split(song.form || 'I V C B V C D O');
    const D = song.drums;
    let bar = 0, lastChord = null, lift = 0;
    form.forEach((name, fi) => {
      const s = getSec(name), chords = split(s.chords), nb = s.bars || 8, e0 = ev.length;
      if (s.drop && song.lift) lift = song.lift;           // the last drop goes up a key, and stays there
      const melBars = s.mel ? s.mel : null;
      const dk = s.drums || (name === 'C' || name === 'D' ? (D.chorus ? 'chorus' : 'main') : 'main');
      secs.push({ name, from: bar * 4, to: (bar + nb) * 4, mel: !!melBars, drop: !!s.drop, build: !!s.build, intro: !!s.intro, outro: !!s.outro });
      for (let i = 0; i < nb; i++) {
        const b0 = bar * 4, ch = chordOf(chords[i % chords.length]); ch.root += lift;
        lastChord = chords[i % chords.length];
        const lastBar = i === nb - 1 && fi < form.length - 1;
        // ---- drums ----
        if (i === 0 && fi > 0 && !s.build && dk !== 'off') ev.push({ t: b0, f: 'crash', v: s.drop || s.impact ? 1 : 0.7 });
        if (i === 0 && (s.drop || s.impact)) ev.push({ t: b0, f: 'impact' });
        if (s.build) {
          ev.push({ t: b0, f: 'kick', v: 0.8 }); ev.push({ t: b0 + 2, f: 'kick', v: 0.8 });
          if (i < nb - 1) { ev.push({ t: b0 + 1, f: 'kick', v: 0.7 }); ev.push({ t: b0 + 3, f: 'kick', v: 0.7 }); }
          const rate = [2, 2, 4, 8][Math.min(3, Math.floor(i / nb * 4))];
          for (let k = 0; k < 4 * rate; k++) { const t = b0 + k / rate; const v = 0.35 + 0.6 * ((i * 4 * rate + k) / (nb * 4 * rate)); ev.push({ t, f: 'snare', v }); drum.push({ t, k: 's', roll: true }); }
          if (i === 0) ev.push({ t: b0, f: 'riser', d: nb * 4 });
          if (i === 0) drum.push({ t: b0, k: 'k' });
        } else if (dk !== 'off') {
          const pat = D[dk] || D.main;
          const intro = dk === 'intro' && !D.intro, outro = dk === 'outro' && !D.outro;
          const P = intro || outro ? { k: (D.main.k || ''), h: (D.main.h || '') } : pat;
          for (let st = 0; st < 16; st++) {
            const t = b0 + st / 4 + (st % 4 === 2 ? (song.swing || 0) : 0);
            const fill = lastBar && st >= 12 && !s.intro && song.fills !== false;
            if (fill) { const v = 0.55 + (st - 12) * 0.12; ev.push({ t, f: st % 2 ? 'tom' : 'snare', v, m: 50 - (st - 12) * 3 }); drum.push({ t, k: 's', fill: true }); if (P.k && P.k[st] === 'x') { ev.push({ t, f: 'kick', v: 1 }); } continue; }
            for (const key of ['k', 's', 'c', 'h', 'o', 'r', 't']) {
              const ch2 = P[key] && P[key][st];
              if (!ch2 || ch2 === '.') continue;
              const v = ch2 === 'g' ? 0.4 : 1;
              ev.push({ t, f: { k: 'kick', s: 'snare', c: 'clap', h: 'hat', o: 'ohat', r: 'ride', t: 'taiko' }[key], v });
              if (key === 'k' || key === 's' || key === 'c' || key === 't') drum.push({ t, k: key === 'c' ? 's' : key === 't' ? 'k' : key, soft: v < 1 });
              else if ((key === 'h' || key === 'o' || key === 'r') && v === 1) drum.push({ t, k: 'h' });
            }
          }
          if (outro && i >= nb - 2) { /* outro thins out: nothing more */ }
        }
        // ---- bass ----
        if (s.bass !== 0) {
          const bp = song.bassPat || '';
          if (bp) {
            const steps = bp.length / 16 > 1 ? bp.slice(0, 16) : bp;
            for (let st = 0; st < 16; st++) {
              const c2 = steps[st]; if (!c2 || c2 === '.' || c2 === '-') continue;
              let len = 1; while (st + len < 16 && steps[st + len] === '-') len++;
              let m = ch.root - 12 + (c2 === 'o' ? 12 : c2 === 'f' ? 7 : c2 === 't' ? ch.iv[1] : 0);
              // walking bass (song.bassWalk): the last 8th of a bar steps toward the next chord's root
              if (song.bassWalk && st === 14 && c2 === 'x') { const nx = chordOf(chords[(i + 1) % chords.length]); nx.root += lift; const to = nx.root - 12; if (to !== ch.root - 12) m = to + (to > ch.root - 12 ? -1 : 1) * (Math.abs(to - (ch.root - 12)) > 2 ? 2 : 1); }
              const bt = b0 + st / 4 + (st % 4 === 2 ? (song.swing || 0) : 0);
              ev.push({ t: bt, f: 'bass', m, d: len / 4 * 0.9, v: song.human ? (st % 8 === 0 ? 1 : 0.85) : undefined }); bassN.push({ t: bt, m, d: len / 4 });
            }
          }
        }
        // ---- rhythm guitar: power chords (root + fifth + octave) ----
        if (song.gtrPat && s.gtr !== 0 && dk !== 'off') {
          const gp = song.gtrPat;
          for (let st = 0; st < 16; st++) {
            if (gp[st] !== 'x') continue;
            let len = 1; while (st + len < 16 && gp[st + len] === '-') len++;
            ev.push({ t: b0 + st / 4, f: 'gtr', m: ch.root, d: len / 4 * 0.92, v: st % 4 === 0 ? 1 : 0.8 }); gtr.push({ t: b0 + st / 4, m: ch.root });
          }
        }
        // ---- pad ----
        if (s.pad !== 0) ev.push({ t: b0, f: 'pad', ms: ch.iv.map(iv => ch.root + 12 + iv), d: 4 });
        // ---- arpeggio (16ths or 8ths) ----
        if (s.arp && song.inst.arp) {
          const rate = song.arpRate || 4, notes = ch.iv.map(iv => ch.root + 24 + iv);
          const order = (song.arpPat || '0120').split('').map(Number);
          for (let k = 0; k < 4 * rate; k++) {
            const m = notes[order[k % order.length] % notes.length] + (k % 8 >= 4 && rate === 4 ? 12 : 0);
            const t = b0 + k / rate; ev.push({ t, f: 'arp', m, d: 1 / rate }); arp.push({ t, m });
          }
        }
        // ---- melody ----
        if (melBars) {
          const tok = split(melBars[i % melBars.length]), n = tok.length, step = 4 / n;
          for (let e = 0; e < n; e++) {
            if (tok[e] === '.' || tok[e] === '-') continue;
            let len = 1; while (e + len < n && tok[e + len] === '-') len++;
            const sw = (n === 8 && e % 2 === 1) ? (song.swing || 0) : 0;
            const m = midi(tok[e]) + 12 * (song.inst.leadOct || 0) + lift;
            const nt = { t: b0 + e * step + sw, m, d: len * step };
            mel.push(nt); ev.push({ t: nt.t, f: 'lead', m: nt.m, d: nt.d, v: s.drop ? 1.1 : 1, inst: s.lead });
            if (s.drop && song.inst.dropOct !== false) ev.push({ t: nt.t, f: 'lead', m: nt.m - 12, d: nt.d, v: 0.55, inst: s.lead });
            // twin-guitar harmony (s.harm): a second guitar a third (two scale steps) below, not part of the notes to hit
            if (s.harm) ev.push({ t: nt.t, f: 'lead2', m: harmBelow(nt.m - lift, song.key || 'C') + lift, d: nt.d, v: 0.7 });
          }
        }
        bar++;
      }
      if (s.vol != null) for (let k = e0; k < ev.length; k++) if (ev[k].f !== 'impact') ev[k].v = (ev[k].v == null ? 1 : ev[k].v) * s.vol;   // quieter / louder sections
    });
    // ending: one big chord
    const b0 = bar * 4, ch = chordOf(song.endChord || split(V.chords)[0] || lastChord); ch.root += lift;
    ev.push({ t: b0, f: 'kick', v: 1 }, { t: b0, f: 'crash', v: 1 }, { t: b0, f: 'bass', m: ch.root - 12, d: 3 }, { t: b0, f: 'pad', ms: ch.iv.map(iv => ch.root + 12 + iv), d: 4 });
    const home = ch.root + 24 + 12 * (song.inst.leadOct || 0);
    ev.push({ t: b0, f: 'lead', m: home, d: 2 });
    mel.push({ t: b0, m: home, d: 2, end: true });
    drum.push({ t: b0, k: 'k' });
    // played by people (song.human): a few ms early or late, a little louder or softer, never the same twice
    if (song.human) {
      let sd = 99991; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647 - 0.5; };
      const ms = song.human / 1000 / (60 / song.bpm);
      for (const e of ev) {
        if (e.f === 'riser' || e.f === 'impact' || e.f === 'pad') continue;
        e.t = Math.max(0, e.t + rnd() * 2 * ms * (e.f === 'kick' ? 0.4 : 1));
        if (e.f !== 'crash') e.v = (e.v == null ? 1 : e.v) * (1 + rnd() * 0.22) * (/hat|ride|ohat/.test(e.f) ? (Math.abs(e.t * 2 - Math.round(e.t * 2)) < 0.05 && Math.round(e.t * 2) % 2 === 0 ? 1 : 0.72) : 1);
      }
    }
    ev.sort((a, b) => a.t - b.t);
    return { ev, mel, drum, arp, gtr, bassN, secs, beats: b0 + 6, spb: 60 / song.bpm };
  }
  // a note two steps lower in the major scale of the key (for harmonies); notes outside the scale go down a minor third
  function harmBelow(m, key) {
    const tonic = NOTE[key[0]] + (key[1] === '#' ? 1 : key[1] === 'b' ? -1 : 0), sc = [0, 2, 4, 5, 7, 9, 11].map(x => (x + tonic) % 12);
    const pc = ((m % 12) + 12) % 12, i = sc.indexOf(pc);
    if (i < 0) return m - 3;
    const j = (i + 5) % 7; let d = pc - sc[j]; if (d <= 0) d += 12; return m - d;
  }

  // ================== sound ==================
  function makeInstruments(A, song, dest, kit) {
    const spb = 60 / song.bpm;
    let noiseBuf = A.createBuffer(1, A.sampleRate, A.sampleRate);
    { const d = noiseBuf.getChannelData(0); let s = 12345; for (let i = 0; i < d.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = s / 0x3fffffff - 1; } }
    // buses: drums and music go to the master; music ducks on every kick ("pump"); a reverb send
    const out = A.createGain(); out.gain.value = 0.9;
    const c1 = A.createDynamicsCompressor(); c1.threshold.value = -12; c1.ratio.value = 3; c1.knee.value = 8; c1.attack.value = 0.01; c1.release.value = 0.15;
    const hp = A.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 28; hp.Q.value = 0.7;   // no rumble, no DC
    out.connect(hp); hp.connect(c1); c1.connect(dest || A.destination);
    const drums = A.createGain(); drums.gain.value = 0.9; drums.connect(out);
    const duck = A.createGain(); duck.connect(out);
    const music = A.createGain(); music.gain.value = 0.85; music.connect(duck);
    const rev = A.createConvolver(); const rl = Math.floor(A.sampleRate * 2.2), ir = A.createBuffer(2, rl, A.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let s = 777 + c * 99; for (let i = 0; i < rl; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = (s / 0x3fffffff - 1) * Math.pow(1 - i / rl, 3.2); } }
    rev.buffer = kit && kit.ir || ir; const revOut = A.createGain(); revOut.gain.value = song.reverb == null ? 0.22 : song.reverb; rev.connect(revOut); revOut.connect(duck);
    const send = (node, amt) => { const g = A.createGain(); g.gain.value = amt; node.connect(g); g.connect(rev); };
    const pan = (node, p) => { if (!A.createStereoPanner) return node; const s = A.createStereoPanner(); s.pan.value = p; s.connect(node); return s; };
    const drv = (() => { const n = 1024, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(x * 3); } return c; })();

    const env = (g, t, a, peak, hold, rel) => {
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a);
      if (hold > 0) g.gain.setValueAtTime(peak, t + a + hold);
      g.gain.exponentialRampToValueAtTime(0.0001, t + a + Math.max(0, hold) + rel);
    };
    const osc = (type, f, t, dur, o, det = 0) => { const x = A.createOscillator(); x.type = type; x.frequency.setValueAtTime(f, t); if (det) x.detune.value = det; x.connect(o); x.start(t); x.stop(t + dur + 0.05); return x; };
    const noise = (t, dur, o) => { const s = A.createBufferSource(); s.buffer = noiseBuf; s.connect(o); s.start(t, (t * 7.31) % 0.5); s.stop(t + dur + 0.05); return s; };
    const lp = (f, q = 0.7, o) => { const x = A.createBiquadFilter(); x.type = 'lowpass'; x.frequency.value = f; x.Q.value = q; x.connect(o); return x; };
    const filt = (type, f, q, o) => { const x = A.createBiquadFilter(); x.type = type; x.frequency.value = f; x.Q.value = q; x.connect(o); return x; };

    const LEAD = {
      square(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.005, 0.11 * v, d * 0.75, 0.08); osc('square', hz(m), t, d + 0.1, lp(3600, 0.7, g)); return g; },
      saw(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.006, 0.1 * v, d * 0.7, 0.12); const f = lp(4200, 3, g); f.frequency.setValueAtTime(5000, t); f.frequency.exponentialRampToValueAtTime(1200, t + d + 0.1); osc('sawtooth', hz(m), t, d + 0.15, f, -8); osc('sawtooth', hz(m), t, d + 0.15, f, 8); return g; },
      supersaw(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.008, 0.12 * v, d * 0.8, 0.18); const f = lp(5200, 0.8, g); [-20, -10, 0, 10, 20].forEach(dt => osc('sawtooth', hz(m), t, d + 0.25, f, dt)); osc('square', hz(m) / 2, t, d + 0.25, (() => { const q = A.createGain(); q.gain.value = 0.3; q.connect(f); return q; })()); return g; },
      pluck(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.003, 0.15 * v, 0.02, Math.min(0.5, d + 0.15)); const f = lp(6000, 2, g); f.frequency.setValueAtTime(6000, t); f.frequency.exponentialRampToValueAtTime(700, t + 0.25); osc('sawtooth', hz(m), t, d + 0.5, f); osc('square', hz(m), t, d + 0.5, f, 5); return g; },
      bell(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.004, 0.2 * v, 0, Math.max(0.9, d * 1.5)); osc('sine', hz(m), t, 1.8, g); const g2 = A.createGain(); g2.gain.value = 0.35; g2.connect(g); osc('sine', hz(m) * 3, t, 1.0, g2); const g3 = A.createGain(); g3.connect(o); env(g3, t, 0.002, 0.05 * v, 0, 0.25); osc('sine', hz(m) * 5.4, t, 0.3, g3); return g; },
      brass(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.02, 0.11 * v, d * 0.7, 0.1); const f = lp(800, 2, g); f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(3200, t + 0.06); f.frequency.exponentialRampToValueAtTime(1600, t + d + 0.1); osc('sawtooth', hz(m), t, d + 0.15, f, -6); osc('sawtooth', hz(m), t, d + 0.15, f, 6); return g; },
      guitar(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.004, 0.075 * v, d * 0.85, 0.1); const sh = A.createWaveShaper(); sh.curve = drv; const f = lp(3400, 1, g); sh.connect(f); const pre = A.createGain(); pre.gain.value = 0.7; pre.connect(sh); osc('sawtooth', hz(m), t, d + 0.15, pre, -7); osc('sawtooth', hz(m) * 1.4983, t, d + 0.15, pre, 7); osc('square', hz(m) / 2, t, d + 0.15, pre); return g; },
      piano(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.003, 0.2 * v, 0, Math.min(1.6, 0.5 + d)); const f = lp(2600, 0.5, g); osc('triangle', hz(m), t, 1.8, f); const g2 = A.createGain(); g2.gain.value = 0.25; g2.connect(f); osc('sine', hz(m) * 2, t, 1.2, g2); return g; },
      flute(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.04, 0.16 * v, d * 0.8, 0.12); const x = osc('sine', hz(m), t, d + 0.2, g); const l = A.createOscillator(); l.frequency.value = 5.5; const lg = A.createGain(); lg.gain.value = hz(m) * 0.006; l.connect(lg); lg.connect(x.frequency); l.start(t + 0.15); l.stop(t + d + 0.2); const g2 = A.createGain(); g2.gain.value = 0.12; g2.connect(g); osc('triangle', hz(m) * 2, t, d + 0.2, g2); return g; },
      // orchestra (2026-12-21): a big French-horn section and short staccato strings for fast ostinatos
      horn(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.05, 0.1 * v, d * 0.8, 0.25); const f = lp(600, 1.2, g); f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1900, t + 0.12); f.frequency.exponentialRampToValueAtTime(1100, t + d + 0.2); [-9, -3, 4, 10].forEach(dt => osc('sawtooth', hz(m), t, d + 0.3, f, dt)); const q = A.createGain(); q.gain.value = 0.5; q.connect(f); osc('sawtooth', hz(m) / 2, t, d + 0.3, q); return g; },
      stacc(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.006, 0.12 * v, 0.02, 0.09); const f = lp(2600, 1, g); osc('sawtooth', hz(m), t, 0.2, f, -6); osc('sawtooth', hz(m), t, 0.2, f, 6); osc('sawtooth', hz(m) / 2, t, 0.2, f); return g; },
      organ(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.005, 0.07 * v, d * 0.85, 0.06); [1, 2, 3, 4].forEach((h, i) => { const q = A.createGain(); q.gain.value = [1, 0.6, 0.35, 0.2][i]; q.connect(g); osc('sine', hz(m) * h, t, d + 0.1, q); }); return g; }
    };
    // distorted rhythm guitar: palm-muted chug (short) or ringing chord (long)
    const GTR = (t, m, d, v, o) => {
      const g = A.createGain(); g.connect(o); const mute = d < 0.3;
      env(g, t, 0.003, 0.06 * v, mute ? 0.02 : d * 0.85, mute ? 0.09 : 0.12);
      const sh = A.createWaveShaper(); sh.curve = drv; const f = lp(mute ? 1500 : 2800, 1, g); sh.connect(f);
      const pre = A.createGain(); pre.gain.value = 0.8; pre.connect(sh);
      [0, 7, 12].forEach((iv, i) => osc('sawtooth', hz(m + iv), t, d + 0.15, pre, i === 1 ? 6 : -6));
    };
    const BASS = {
      sub(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.006, 0.42 * v, d * 0.8, 0.06); osc('sine', hz(m), t, d + 0.1, g); const q = A.createGain(); q.gain.value = 0.25; q.connect(g); osc('triangle', hz(m) * 2, t, d + 0.1, q); },
      reese(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.01, 0.2 * v, d * 0.85, 0.08); const f = lp(520, 2, g); osc('sawtooth', hz(m), t, d + 0.1, f, -14); osc('sawtooth', hz(m), t, d + 0.1, f, 14); const q = A.createGain(); q.gain.value = 1.4; q.connect(g); osc('sine', hz(m), t, d + 0.1, q); },
      pluck(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.004, 0.32 * v, 0.02, Math.min(0.4, d + 0.08)); const f = lp(1800, 3, g); f.frequency.setValueAtTime(1800, t); f.frequency.exponentialRampToValueAtTime(260, t + 0.18); osc('square', hz(m), t, d + 0.3, f); osc('sine', hz(m), t, d + 0.3, g); },
      808(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.004, 0.55 * v, d * 0.5, Math.max(0.2, d * 0.6)); const x = osc('sine', hz(m + 3), t, d + 0.5, g); x.frequency.exponentialRampToValueAtTime(hz(m), t + 0.06); },
      synth(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.006, 0.3 * v, d * 0.7, 0.06); const f = lp(900, 1.5, g); osc('triangle', hz(m), t, d + 0.1, f); osc('square', hz(m), t, d + 0.1, (() => { const q = A.createGain(); q.gain.value = 0.3; q.connect(f); return q; })()); },
      rock(t, m, d, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.004, 0.24 * v, d * 0.8, 0.05); const sh = A.createWaveShaper(); sh.curve = drv; const f = lp(1300, 1, g); sh.connect(f); osc('sawtooth', hz(m), t, d + 0.1, sh); osc('sine', hz(m), t, d + 0.1, g); }
    };
    const PAD = {
      strings(t, ms, d, o) { const g = A.createGain(); g.connect(o); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.022, t + 0.25); g.gain.setValueAtTime(0.022, t + d - 0.1); g.gain.linearRampToValueAtTime(0.0001, t + d + 0.3); const f = lp(1900, 0.6, g); ms.forEach(m => { osc('sawtooth', hz(m), t, d + 0.35, f, -7); osc('sawtooth', hz(m), t, d + 0.35, f, 7); }); },
      warm(t, ms, d, o) { const g = A.createGain(); g.connect(o); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.04, t + 0.2); g.gain.linearRampToValueAtTime(0.0001, t + d + 0.2); ms.forEach(m => osc('triangle', hz(m), t, d + 0.25, g)); },
      epiano(t, ms, d, o) { ms.forEach((m, i) => { const g = A.createGain(); g.connect(o); env(g, t + i * 0.012, 0.004, 0.06, 0, 1.6); osc('sine', hz(m), t + i * 0.012, 1.8, g); const q = A.createGain(); q.gain.value = 0.3; q.connect(g); osc('sine', hz(m) * 4, t + i * 0.012, 0.4, q); }); },
      choir(t, ms, d, o) { const g = A.createGain(); g.connect(o); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.03, t + 0.3); g.gain.setValueAtTime(0.03, t + d - 0.1); g.gain.linearRampToValueAtTime(0.0001, t + d + 0.4);
        const f1 = filt('bandpass', 750, 3, g), f2 = filt('bandpass', 1150, 4, g); ms.concat(ms.map(m => m + 12)).forEach((m, i) => { [f1, f2].forEach(f => { const x = osc('sawtooth', hz(m), t, d + 0.45, f, (i % 3 - 1) * 9); const l = A.createOscillator(); l.frequency.value = 4.8 + i * 0.3; const lg = A.createGain(); lg.gain.value = hz(m) * 0.004; l.connect(lg); lg.connect(x.frequency); l.start(t); l.stop(t + d + 0.45); }); }); },
      stab(t, ms, d, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.005, 0.05, 0.05, 0.25); const f = lp(2800, 1, g); ms.forEach(m => { osc('sawtooth', hz(m), t, 0.4, f, -9); osc('sawtooth', hz(m), t, 0.4, f, 9); }); }
    };
    const DR = {
      kick(t, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.002, 1.0 * v, 0.02, song.kick808 ? 0.55 : 0.32); const x = osc('sine', 165, t, 0.7, g); x.frequency.exponentialRampToValueAtTime(song.kick808 ? 38 : 46, t + 0.12); const c = A.createGain(); c.connect(o); env(c, t, 0.001, 0.25 * v, 0, 0.012); noise(t, 0.02, filt('highpass', 3000, 0.7, c)); },
      snare(t, v, o) { const g = A.createGain(); g.connect(pan(o, 0.05)); env(g, t, 0.002, 0.42 * v, 0, 0.17); noise(t, 0.22, filt('bandpass', 2100, 0.8, g)); const g2 = A.createGain(); g2.connect(o); env(g2, t, 0.002, 0.22 * v, 0, 0.08); osc('triangle', 195, t, 0.1, g2); send(g, 0.25); },
      clap(t, v, o) { const g = A.createGain(); g.connect(pan(o, -0.05)); const f = filt('bandpass', 1400, 1.2, g); [0, 0.011, 0.022].forEach((dt, i) => { const q = A.createGain(); q.connect(f); env(q, t + dt, 0.001, 0.5 * v, 0, i === 2 ? 0.16 : 0.01); noise(t + dt, 0.2, q); }); g.gain.value = 1; send(g, 0.3); },
      hat(t, v, o) { const g = A.createGain(); g.connect(pan(o, 0.25)); env(g, t, 0.001, 0.12 * v, 0, 0.04); noise(t, 0.06, filt('highpass', 8200, 0.7, g)); },
      ohat(t, v, o) { const g = A.createGain(); g.connect(pan(o, 0.25)); env(g, t, 0.002, 0.11 * v, 0.03, 0.2); noise(t, 0.3, filt('highpass', 7200, 0.7, g)); },
      ride(t, v, o) { const g = A.createGain(); g.connect(pan(o, -0.3)); env(g, t, 0.001, 0.06 * v, 0, 0.45); noise(t, 0.5, filt('highpass', 5600, 0.7, g)); const q = A.createGain(); q.connect(g); q.gain.value = 0.25; osc('square', 5100, t, 0.5, filt('bandpass', 5100, 8, q)); },
      crash(t, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.003, 0.28 * v, 0, 1.8); noise(t, 1.9, filt('highpass', 4200, 0.6, g)); send(g, 0.4); },
      tom(t, v, o, m) { const g = A.createGain(); g.connect(o); env(g, t, 0.002, 0.5 * v, 0, 0.25); const x = osc('sine', hz(m || 48) * 1.5, t, 0.3, g); x.frequency.exponentialRampToValueAtTime(hz(m || 48), t + 0.12); },
      riser(t, d, o) { const g = A.createGain(); g.connect(o); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + d * spb); g.gain.linearRampToValueAtTime(0.0001, t + d * spb + 0.02); const f = filt('bandpass', 400, 2, g); f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(9000, t + d * spb); for (let k = 0; k < Math.ceil(d * spb); k++) noise(t + k, 1.02, f); send(g, 0.5); },
      taiko(t, v, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.003, 0.9 * v, 0.02, 0.5); const x = osc('sine', 120, t, 0.6, g); x.frequency.exponentialRampToValueAtTime(52, t + 0.18); const n = A.createGain(); n.connect(o); env(n, t, 0.002, 0.3 * v, 0, 0.12); noise(t, 0.15, filt('lowpass', 900, 0.8, n)); send(g, 0.6); },
      impact(t, o) { const g = A.createGain(); g.connect(o); env(g, t, 0.002, 0.9, 0.05, 1.1); const x = osc('sine', 90, t, 1.3, g); x.frequency.exponentialRampToValueAtTime(32, t + 0.9); send(g, 0.5); }
    };
    // ---- real recorded instruments (song.samples + a kit from loadKit): replace the synth voices by name ----
    let GTRV = GTR;
    if (kit && song.samples) {
      const near = (set, m) => { if (set[m]) return [set[m], 0]; for (let k = 1; k < 24; k++) { if (set[m - k]) return [set[m - k], k]; if (set[m + k]) return [set[m + k], -k]; } return [null, 0]; };
      // one recorded note: pitch by playback rate from the nearest sample, a held part, a short release; ring = let it ring out
      const smp = (set, t, m, d, v, o, opt = {}) => {
        const [buf, sh] = near(set, m); if (!buf) return null;
        const src = A.createBufferSource(); src.buffer = buf; src.playbackRate.value = Math.pow(2, sh / 12);
        const g = A.createGain(); src.connect(g); g.connect(o);
        const rel = opt.rel || 0.12, end = opt.ring ? t + Math.min(buf.duration, Math.max(d, opt.ring)) : t + d;
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v * (opt.vol || 1), t + (opt.att || 0.004));
        g.gain.setValueAtTime(v * (opt.vol || 1), Math.max(t + 0.005, end)); g.gain.exponentialRampToValueAtTime(0.0001, end + rel);
        if (opt.vib && d > 0.35) { const l = A.createOscillator(), lg = A.createGain(); l.frequency.value = 5.6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(opt.vib, t + Math.min(0.6, d)); l.connect(lg); lg.connect(src.detune); l.start(t + 0.15); l.stop(end + rel); }
        src.start(t); src.stop(end + rel + 0.02); return g;
      };
      const S = song.samples, I = kit.inst || {};
      const voice = (name, opt) => I[name] ? (t, m, d, v, o) => smp(I[name], t, m, d, v, o, opt) : null;
      // a power chord: root + fifth + octave, two takes panned left and right (palm-muted when short)
      // shared filters and pans (one per kind, not one per note: thousands of live filters made rendering very slow)
      const gtrCh = {};
      const gtrOut = (o, mute, p) => { const k = (mute ? 'm' : 'o') + p; if (!gtrCh[k]) gtrCh[k] = pan(lp(mute ? 1700 : 4200, 0.8, o), p); return gtrCh[k]; };
      if (S.gtr && I[S.gtr]) GTRV = (t, m, d, v, o) => {
        const mute = d < 0.3;
        [[-0.6, 0], [0.6, 0.009]].forEach(([p, dt]) => { const pn = gtrOut(o, mute, p); [0, 7, 12].forEach(iv => smp(I[S.gtr], t + dt, m + iv, mute ? 0.09 : d, v * 0.5 * (S.gtrVol || 1), pn, { rel: mute ? 0.06 : 0.15 })); });
      };
      for (const [name, sname] of Object.entries(S)) {
        if (!I[sname]) continue;
        const o = S.opts && S.opts[name] || {};
        if (LEAD[name] || name === 'lead2') LEAD[name] = voice(sname, Object.assign({ vib: 14 }, o));
        if (BASS[name]) BASS[name] = voice(sname, Object.assign({ rel: 0.06 }, o));
        if (PAD[name]) { const vv = voice(sname, Object.assign({ att: 0.25, rel: 0.5 }, o)); PAD[name] = (t, ms, d, out) => ms.forEach(m => vv(t, m, d, 0.32, out)); }
      }
      if (kit.drums) {
        const pans = {}, P2 = (o, p) => pans[p] || (pans[p] = pan(o, p)), DV = S.drumVol || {};
        const D2 = kit.drums, hit = (arr, i, t, v, o, rate = 1, cut) => { const b = arr && arr[i % arr.length]; if (!b) return; const src = A.createBufferSource(); src.buffer = b; src.playbackRate.value = rate; const g = A.createGain(); g.gain.value = v; src.connect(g); g.connect(o); src.start(t); if (cut) src.stop(t + cut); return g; };
        let rr = 0;
        DR.kick = (t, v, o) => hit(D2.kick, 0, t, (DV.kick || 1) * v, o);
        DR.snare = (t, v, o) => { const g = hit(D2.snare, v < 0.6 ? 2 : rr++ % 2, t, (DV.snare || 0.8) * v, o); if (g) send(g, 0.3); };
        DR.clap = (t, v, o) => { const g = hit(D2.snare, 1, t, (DV.snare || 0.8) * 0.85 * v, o); if (g) send(g, 0.3); };
        DR.hat = (t, v, o) => hit(D2.hat, 0, t, (DV.hat || 0.35) * v, P2(o, 0.3), 1, 0.25);
        DR.ohat = (t, v, o) => hit(D2.ohat, 0, t, (DV.hat || 0.35) * 0.85 * v, P2(o, 0.3), 1, 0.6);
        DR.ride = (t, v, o) => hit(D2.ride, 0, t, (DV.ride || 0.3) * v, P2(o, -0.3));
        DR.crash = (t, v, o) => { const g = hit(D2.crash, rr++ % 2, t, (DV.crash || 0.45) * v, P2(o, rr % 2 ? -0.35 : 0.35)); if (g) send(g, 0.3); };
        DR.tom = (t, v, o, m) => hit(D2.tom, m > 45 ? 0 : m > 40 ? 1 : 2, t, 0.7 * v, o);
        DR.taiko = (t, v, o) => { const g = hit(D2.tom, 2, t, 0.9 * v, o, 0.6); if (g) send(g, 0.6); };
      }
    }
    const lead = LEAD[song.inst.lead] || LEAD.square, bass = BASS[song.inst.bass] || BASS.synth, pad = PAD[song.inst.pad] || PAD.warm, arpI = LEAD[song.inst.arp] || LEAD.pluck;
    const lead2 = LEAD.lead2 || LEAD[song.inst.lead2 || song.inst.lead] || lead;
    const lead2Bus = A.createGain(); lead2Bus.gain.value = 1.1 * (song.leadVol || 1); lead2Bus.connect(pan(music, -0.45)); send(lead2Bus, 0.35);
    const leadBus = A.createGain(); leadBus.gain.value = 1.4 * (song.leadVol || 1); leadBus.connect(music); send(leadBus, 0.35);
    const arpBus = A.createGain(); arpBus.gain.value = (song.arpVol || 0.45); arpBus.connect(pan(music, -0.2)); send(arpBus, 0.4);
    const padBus = A.createGain(); padBus.gain.value = song.padVol || 1; padBus.connect(music); send(padBus, 0.5);
    const bassBus = A.createGain(); bassBus.gain.value = 0.7 * (song.bassVol || 1); bassBus.connect(music);
    const gtrBus = A.createGain(); gtrBus.gain.value = song.gtrVol || 1; gtrBus.connect(pan(music, 0.15));
    return {
      play(e, t0, duckOnly) {
        const t = t0 + e.t * spb, d = (e.d || 0.5) * spb, v = e.v == null ? 1 : e.v;
        if (duckOnly) { if (song.pump) { duck.gain.setValueAtTime(1 - song.pump, t); duck.gain.linearRampToValueAtTime(1, t + Math.min(0.35, spb * 0.8)); } return; }
        switch (e.f) {
          case 'lead': (e.inst && LEAD[e.inst] || lead)(t, e.m, d, v, leadBus); break;
          case 'gtr': GTRV(t, e.m, d, v, gtrBus); break;
          case 'lead2': lead2(t, e.m, d, v, lead2Bus); break;
          case 'arp': arpI(t, e.m, Math.min(d, 0.2), 0.8, arpBus); break;
          case 'bass': bass(t, e.m, d, v, bassBus); break;
          case 'pad': pad(t, e.ms, d, padBus); break;
          case 'kick': DR.kick(t, v, drums);
            if (song.pump) { duck.gain.setValueAtTime(1 - song.pump, t); duck.gain.linearRampToValueAtTime(1, t + Math.min(0.35, spb * 0.8)); }
            break;
          case 'riser': DR.riser(t, e.d, drums); break;
          case 'impact': DR.impact(t, drums); break;
          case 'tom': DR.tom(t, v, drums, e.m); break;
          case 'taiko': DR.taiko(t, v, drums); break;
          default: if (DR[e.f]) DR[e.f](t, v, drums);
        }
      }
    };
  }

  // Load recorded instruments for song.samples from base (the render tool serves tools/samples/ there).
  //   fluid instruments: <base>/<name>/<NoteName><octave>.mp3 (FluidR3_GM via midi-js-soundfonts), drums: <base>/pearl/*.wav, room: <base>/ir/<name>.wav
  async function loadKit(song, base) {
    const S = song.samples || {}, A = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, 1, 44100);
    const get = url => fetch(url).then(r => r.ok ? r.arrayBuffer() : null).then(ab => ab && A.decodeAudioData(ab)).catch(() => null);
    const NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'], kit = { inst: {} };
    const insts = [...new Set(Object.entries(S).filter(([k, v]) => typeof v === 'string' && k !== 'drums' && k !== 'ir').map(([, v]) => v))];
    await Promise.all(insts.map(async nm => { const set = {}; await Promise.all(Array.from({ length: 88 }, (_, i) => i + 21).map(async m => { const b = await get(`${base}/${nm}/${NAMES[m % 12]}${Math.floor(m / 12) - 1}.mp3`); if (b) set[m] = b; })); kit.inst[nm] = set; }));
    if (S.drums) { const f = n => get(`${base}/${S.drums}/${n}.wav`); kit.drums = { kick: [await f('kick-01')], snare: [await f('snare-01'), await f('snare-02'), await f('snare-03')], hat: [await f('hihat-closed')], ohat: [await f('hihat-open')], ride: [await f('ride-01')], crash: [await f('crash-01'), await f('crash-02')], tom: [await f('tom-01'), await f('tom-02'), await f('tom-03')] }; }
    if (S.ir) kit.ir = await get(`${base}/ir/${S.ir}.wav`);
    return kit;
  }

  // Render the whole song into a sound buffer (stereo). Used by the render tool and as an in-browser fallback.
  //   part: 'all' (default), 'bg' (everything but the melody) or 'lead' (only the melody), for key sounds:
  //   the game plays the 'bg' file and adds each melody piece from the 'lead' file only when its note is hit.
  //   song.stems (default ['lead']) can split more: 'bass', 'gtr', 'kick' -> one file per instrument, 'bg' = the rest.
  const STEM_F = { lead: 'lead', bass: 'bass', gtr: 'gtr', kick: 'kick' };
  function render(song, sampleRate = 44100, part = 'all', kit) {
    const data = build(song), secs = data.beats * data.spb + 2.5;
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const A = new OAC(2, Math.ceil(secs * sampleRate), sampleRate);
    const I = makeInstruments(A, song, null, kit), t0 = 0.05;
    const stems = (song.stems || ['lead']).map(x => STEM_F[x]);
    for (const e of data.ev) {
      if (part === 'bg' && stems.includes(e.f)) { if (e.f === 'kick') I.play(e, t0, true); continue; }
      if (part !== 'all' && part !== 'bg' && e.f !== STEM_F[part]) { if (e.f === 'kick') I.play(e, t0, true); continue; }   // keep the kick's ducking, not its sound
      I.play(e, t0);
    }
    return A.startRendering().then(buf => ({ buf, lead: t0, data }));
  }

  // ================== song -> falling notes ==================
  //   keys 4: lanes 0-3.  keys 5: melody on 0,1,3,4; the kick drum on the wide middle lane 2 (Space).
  //   Notes are { t (beats), lane, end (beats, for a long note) }. Returned in seconds.
  function chart(song, data, diff, keys = 4) {
    if (song.laneMode === 'inst') return chartInst(song, data, diff, keys);
    const fast = song.bpm >= 150, slow = song.bpm < 100;
    const P = {
      easy: { gap: fast ? 2 : slow ? 1 : 1, hold: 2, grid: 1 },
      normal: { gap: fast ? 1 : 0.5, hold: 2, grid: 0.5 },
      hard: { gap: fast ? 0.5 : 0.25, hold: 1.5, grid: 0.25 },
      insane: { gap: 0.25, hold: 1, grid: 0.25 }      // every 16th of the tune, 2-3x the notes of Hard
    }[diff];
    const ins = diff === 'insane', hardish = diff === 'hard' || ins;
    const side = keys === 5 ? [0, 1, 3, 4] : [0, 1, 2, 3];
    const out = [], busyUntil = [-9, -9, -9, -9, -9];
    const secAt = t => data.secs.find(s => t >= s.from && t < s.to) || data.secs[data.secs.length - 1];
    const onGrid = (t, g) => Math.abs(t / g - Math.round(t / g)) < 0.02 / g;
    // Insane looks at every note already placed in the lane (notes are added out of time order), no 16th jacks
    const free = (lane, t) => ins ? !out.some(n => n.lane === lane && (Math.abs(n.t - t) < 0.24 || (n.end && t > n.t && t < n.end + 0.25)))
      : busyUntil[lane] < t - 0.01;
    const add = (t, lane, end, snd) => { out.push({ t, lane, end, snd }); busyUntil[lane] = end ? end + 0.25 : t + 0.01; };
    // 1. melody: lanes follow the tune going up and down
    const ms = data.mel.map(n => n.m), lo = Math.min(...ms), hi = Math.max(...ms);
    let last = -9, li = 1, pm = null;
    for (const n of data.mel) {
      const sec = secAt(n.t);
      const gap = sec.drop || diff !== 'easy' ? P.gap : P.gap;
      if (!onGrid(n.t - (song.swing && !onGrid(n.t, 0.5) ? song.swing : 0), P.grid) && !n.end) continue;
      if (n.t - last < gap - 1e-6) continue;
      if (pm == null) li = Math.min(3, Math.floor((n.m - lo) / (hi - lo + 1) * 4));
      else {
        const dm = n.m - pm;
        if (dm > 0) li = li >= 3 ? 2 : Math.min(3, li + (dm >= 5 ? 2 : 1));
        else if (dm < 0) li = li <= 0 ? 1 : Math.max(0, li - (dm <= -5 ? 2 : 1));
        else if (n.t - last < 0.75 && !hardish) li = li < 2 ? li + 1 : li - 1;
      }
      let lane = side[li];
      if (!free(lane, n.t)) { const alt = side.find(l => free(l, n.t)); if (alt == null) continue; lane = alt; }
      const holdOk = n.d >= P.hold && n.d * 60 / song.bpm >= 0.55 && !n.end;
      add(n.t, lane, holdOk ? n.t + n.d - Math.min(0.5, n.d * 0.25) : null, { m: n.m, d: n.d }); out[out.length - 1].mel = 1;
      last = n.t; pm = n.m;
    }
    const melTimes = out.map(n => n.t);
    const nearMel = (t, w) => melTimes.some(x => Math.abs(x - t) < w);
    // 2. drums
    for (const d of data.drum) {
      const sec = secAt(d.t);
      if (d.soft) continue;
      if (keys === 5 && d.k === 'k') {
        const every = diff === 'easy' ? (sec.mel ? 8 : 4) : diff === 'normal' ? (sec.drop ? 1 : 2) : ins ? 0.25 : 0.5;
        if (!onGrid(d.t, every)) continue;
        if (!hardish && sec.build && d.t % 4 !== 0) continue;
        if (free(2, d.t)) add(d.t, 2, null, { k: d.k });
        continue;
      }
      // drums on the 4 melody lanes: they fill the gaps between melody notes, more on harder levels
      if (keys === 5 && d.k === 'k') continue;
      if (diff === 'easy') { if (sec.mel || d.k !== 's' || !onGrid(d.t, 2)) continue; }
      else if (diff === 'normal') { if (d.k === 'h' || !onGrid(d.t, fast ? 2 : 1)) continue; }
      else if (ins) { if (d.k === 'h' || !onGrid(d.t, 0.25)) continue; }
      else if (!onGrid(d.t, d.k === 'h' ? (fast ? 1 : 0.5) : (fast ? 0.5 : 0.25))) continue;
      const wnd = ins ? 0.24 : diff === 'hard' ? (fast ? 0.49 : 0.24) : diff === 'normal' ? (fast ? 0.99 : 0.49) : 1.9;
      const same = out.filter(n => Math.abs(n.t - d.t) < 0.01 && n.lane !== 2);
      const cand = d.k === 'k' ? [side[0], side[3], side[1], side[2]] : d.k === 's' ? [side[2], side[1], side[3], side[0]] : [side[1], side[2], side[0], side[3]];
      if (same.length) {
        // Hard (4 keys): a snare on the beat under a melody note becomes a two-key chord
        // Insane: also kicks on the beat, with 4 or 5 keys
        const chordOk = ins ? (d.k !== 'h' && onGrid(d.t, 1) && same.length === 1) : (diff === 'hard' && keys === 4 && d.k === 's' && onGrid(d.t, 1) && same.length === 1);
        if (!chordOk) continue;
        const lane = cand.find(l => l !== same[0].lane && free(l, d.t)); if (lane != null) add(d.t, lane, null, { k: d.k });
        continue;
      }
      if (out.some(n => Math.abs(n.t - d.t) < wnd && n.lane !== 2)) continue;
      const lane = cand.slice(0, 2)[Math.round(d.t * 2) % 2];
      if (free(lane, d.t)) add(d.t, lane, null, { k: d.k }); else { const l2 = cand.find(l => free(l, d.t)); if (l2 != null) add(d.t, l2, null, { k: d.k }); }
    }
    // 3. Hard: the arpeggio becomes stairs in parts without melody; drops get chords on the first beat
    if (hardish) {
      for (const a of data.arp) {
        const sec = secAt(a.t);
        if (ins ? !onGrid(a.t, 0.25) : (sec.mel || sec.build || !onGrid(a.t, 0.5) || onGrid(a.t, 1))) continue;
        const lane = side[Math.round(a.t * 2) % 4];
        if (free(lane, a.t) && !out.some(n => Math.abs(n.t - a.t) < 0.2)) add(a.t, lane, null, { m: a.m, d: 0.25, a: 1 });
      }
      // Insane: the rhythm guitar chugs fill every gap, as a trill between two lanes
      if (ins) for (const g of data.gtr || []) {
        if (!secAt(g.t).drop && !onGrid(g.t, 0.5)) continue;     // 16th chugs only in the drop
        if (out.some(n => Math.abs(n.t - g.t) < 0.2 && n.lane !== 2)) continue;
        const pair = Math.floor(g.t / 4) % 2 ? [side[0], side[1]] : [side[3], side[2]];
        const lane = pair[Math.round(g.t * 4) % 2];
        if (free(lane, g.t)) add(g.t, lane, null, (g.k ? { k: g.k } : { g: 1, m: g.m })); else { const l2 = side.find(l => free(l, g.t)); if (l2 != null) add(g.t, l2, null, (g.k ? { k: g.k } : { g: 1, m: g.m })); }
      }
      for (const s of data.secs) if (s.drop || s.name === 'C') {
        for (let b = s.from; b < s.to; b += ins ? 1 : 4) { const head = out.find(n => Math.abs(n.t - b) < 0.01 && n.lane !== 2); if (head) { const l = side[3 - side.indexOf(head.lane)]; if (l != null && free(l, b)) add(b, l, null, head.snd); } }
      }
    }
    out.sort((a, b) => a.t - b.t || a.lane - b.lane);
    if (ins) {   // at most 2 keys at once on the 4 melody lanes
      const seen = {};
      for (let i = 0; i < out.length; i++) { const n = out[i]; if (n.lane === 2 && keys === 5) continue; const k = Math.round(n.t * 100); seen[k] = (seen[k] || 0) + 1; if (seen[k] > 2) { out.splice(i, 1); i--; } }
      // Harry's rule: Insane has 2-3x the notes of Hard. Busy songs drop extra fill notes, evenly, 16th off-beats first.
      const target = Math.round(2.6 * chart(song, data, 'hard', keys).length);
      const tier = n => n.mel ? 9 : !onGrid(n.t, 0.5) ? 0 : !onGrid(n.t, 1) ? 1 : 2;
      for (let tr = 0; tr < 3 && out.length > target; tr++) {
        const cand = out.filter(n => tier(n) === tr), drop = Math.min(cand.length, out.length - target);
        if (!drop) continue;
        const gone = new Set(); let acc = 0;
        for (const n of cand) { acc += drop / cand.length; if (acc >= 1 - 1e-9) { gone.add(n); acc -= 1; } }
        for (let i = out.length - 1; i >= 0; i--) if (gone.has(out[i])) out.splice(i, 1);
      }
    }
    const spb = 60 / song.bpm;
    return out.map(n => ({ time: n.t * spb, lane: n.lane, end: n.end ? n.end * spb : null, hit: null, snd: n.snd || null, mel: n.mel ? 1 : 0 }));
  }
  // ---- lanes by instrument (song.laneMode 'inst', 2026-12-21) ----
  //   5 keys: D = bass, F = rhythm guitar, Space = kick, J/K = melody (up -> K, down -> J).  4 keys: D bass, F guitar, J/K melody.
  //   Every note is that instrument's own sound (key sounds): n.ks = 'bass' | 'gtr' | 'kick' | 'lead'.
  function chartInst(song, data, diff, keys = 4) {
    const L = keys === 5 ? { bass: 0, gtr: 1, kick: 2, j: 3, k: 4 } : { bass: 0, gtr: 1, j: 2, k: 3 };
    const P = {
      easy: { mg: 1, mgap: 1, bass: 8, gtr: 0, kick: 8, jack: 1, hold: 2, max: 2 },
      normal: { mg: 1, mgap: 1, bass: 4, gtr: 0, kick: 4, jack: 1, hold: 1.5, max: 2 },
      hard: { mg: 0.5, mgap: 0.5, bass: 2, gtr: 4, kick: 2, jack: 1, hold: 1.5, max: keys === 5 ? 3 : 2 },
      insane: { mg: 0.25, mgap: 0.25, bass: 1, gtr: 0.5, gtrOff: true, kick: 1, jack: 0.5, hold: 1, max: 3 }
    }[diff];
    const onGrid = (t, g) => Math.abs(t / g - Math.round(t / g)) < 0.02 / g;
    const out = [], last = {}, holdTo = {};
    const count = t => out.filter(n => Math.abs(n.t - t) < 0.01).length;
    const free = (lane, t, gap) => (last[lane] == null || t - last[lane] >= gap - 1e-6) && !(holdTo[lane] > t - 0.01);
    const add = (t, lane, ks, end, extra) => { if (count(t) >= P.max) return false; out.push(Object.assign({ t, lane, ks, end }, extra)); last[lane] = t; if (end) holdTo[lane] = end + 0.25; return true; };
    const secAt = t => data.secs.find(x => t >= x.from && t < x.to) || data.secs[data.secs.length - 1];
    // melody first
    let lt = -9, pm = null, ln = L.j;
    for (const n of data.mel) {
      if (!onGrid(n.t, P.mg) && !n.end) continue;
      if (n.t - lt < P.mgap - 1e-6) continue;
      let lane = pm == null ? L.j : n.m > pm ? L.k : n.m < pm ? L.j : (ln === L.j ? L.k : L.j);
      if (!free(lane, n.t, 0.25)) lane = lane === L.j ? L.k : L.j;
      if (!free(lane, n.t, 0.25)) continue;
      const hold = n.d >= P.hold && n.d * 60 / song.bpm >= 0.55 && !n.end;
      if (add(n.t, lane, 'lead', hold ? n.t + n.d - Math.min(0.5, n.d * 0.25) : null, { mel: 1 })) { lt = n.t; pm = n.m; ln = lane; }
    }
    // then the band, sparser on easier levels
    const band = [];
    for (const b of data.bassN || []) if (onGrid(b.t, P.bass)) band.push({ t: b.t, lane: L.bass, ks: 'bass' });
    if (P.gtr) for (const g of data.gtr || []) if (onGrid(g.t, P.gtr) && !(P.gtrOff && onGrid(g.t, 1))) band.push({ t: g.t, lane: L.gtr, ks: 'gtr' });
    if (L.kick != null) for (const d of data.drum) if (d.k === 'k' && !d.soft && onGrid(d.t, P.kick) && !(diff !== 'insane' && diff !== 'hard' && secAt(d.t).build && d.t % 4)) band.push({ t: d.t, lane: L.kick, ks: 'kick' });
    band.sort((a, b) => a.t - b.t || a.lane - b.lane);
    for (const b of band) if (free(b.lane, b.t, P.jack)) add(b.t, b.lane, b.ks, null);
    out.sort((a, b) => a.t - b.t || a.lane - b.lane);
    const spb = 60 / song.bpm;
    return out.map(n => ({ time: n.t * spb, lane: n.lane, end: n.end ? n.end * spb : null, hit: null, mel: n.mel ? 1 : 0, ks: n.ks, snd: null }));
  }

  // Difficulty number 1-15 from how many notes per second there are (long notes count a little more).
  function level(notes, song, max = 15) {
    if (!notes.length) return 1;
    const len = Math.max(20, notes[notes.length - 1].time - notes[0].time);
    let w = 0; for (const n of notes) w += n.end ? 1.4 : 1;
    // the busiest 10 seconds matter too
    let peak = 0, j = 0;
    for (let i = 0; i < notes.length; i++) { while (notes[i].time - notes[j].time > 10) j++; peak = Math.max(peak, i - j + 1); }
    const nps = w / len, pk = peak / 10;
    let r = nps * 1.6 + pk * 0.9 - 0.5;
    if (max > 15 && r > 15) r = 15 + (r - 15) / 3;      // Insane: Lv.16-20 spread out instead of all hitting the top
    return Math.max(1, Math.min(max, Math.round(r)));
  }

  // ================== recorded songs (js/rhythm_free.js) ==================
  //   tools/rhythm_analyze.py listens to the sound file once and writes: drum = one digit per 16th (1 kick, 2 snare, 4 hat),
  //   mel = 'pos.pitch.len[.w]' (pos and len in 16ths, pos in base 36, pitch = midi - 36, .w = a softer note), secs = [from, to, 'd' drop / 'm' melody].
  //   This turns that into the same { mel, drum, arp, gtr, secs } our own songs give, so chart() works the same for both.
  function fromAudio(song) {
    const A = song.audio, mel = [], arp = [], drum = [], gtr = [];
    for (const tok of A.mel.split(' ')) {
      if (!tok) continue;
      const p = tok.split('.'), t = parseInt(p[0], 36) / 4, n = { t, m: +p[1] + 36, d: +p[2] / 4 };
      (p[3] === 'w' ? arp : mel).push(n);
    }
    for (let i = 0; i < A.drum.length; i++) {
      const c = +A.drum[i], t = i / 4;
      if (!c) continue;
      if (c & 1) drum.push({ t, k: 'k' });
      if (c & 2) drum.push({ t, k: 's' });
      if (c & 4) drum.push({ t, k: 'h' });
      if (c & 3) gtr.push({ t, k: c & 1 ? 'k' : 's' });
    }
    const secs = A.secs.map(([from, to, f], i) => ({ from, to, name: f.includes('d') ? 'C' : 'V', drop: f.includes('d'), mel: f.includes('m'), build: false, i }));
    return { ev: [], mel, drum, arp, gtr, secs, beats: A.beats, spb: 60 / song.bpm };
  }

  // ================== key sounds (2026-12-21) ==================
  //   Every chart note carries snd: { m, d } melody, { m, a: 1 } arpeggio, { k: 'k'|'s'|'h' } drum, { g: 1, m } guitar.
  //   keySounds(ac, song, dest) gives hit(snd, vol): the same synth as the song engine plays that sound right now.
  //   For recorded songs (song.audio) the melody pitch is the strongest note of the chord heard there, so it always fits.
  function keySounds(A, song, dest) {
    const I = makeInstruments(A, Object.assign({ inst: {} }, song, { reverb: 0.25, pump: 0 }), dest);
    const ks = song.keys || {};
    return (snd, v = 1, at) => {
      if (!snd) return false;
      const t = at == null ? A.currentTime + 0.005 : at;
      if (snd.k) I.play({ t: 0, f: snd.k === 'k' ? 'kick' : snd.k === 's' ? (ks.snare || 'snare') : 'hat', v: 0.8 * v }, t);
      else if (snd.g && snd.m) I.play({ t: 0, f: 'gtr', m: snd.m, d: 0.25, v }, t);
      else if (snd.m) I.play({ t: 0, f: 'lead', m: snd.m + (ks.oct || 0) * 12, d: Math.min(snd.d || 0.5, 1.5), v: (snd.a ? 0.6 : 0.85) * v, inst: ks.lead || 'pluck' }, t);
      else return false;
      return true;
    };
  }
  return { build, render, loadKit, chart, chartInst, level, midi, chordOf, fromAudio, keySounds };
})();
