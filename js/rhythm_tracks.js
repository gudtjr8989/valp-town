// VALP Town - Rhythm Tap songs (2026-12-20). All original, written for VALP Town. Format: see js/rhythm_music.js.
//   file: the rendered sound file in audio/rhythm/ (made by tools/rhythm_render.mjs). If it is missing, the game renders in the browser.
window.VALP_RHYTHM_TRACKS = [
  {
    id: 'frog', emoji: '🐸', bpm: 100, color: '#7ddc6b',
    name: { en: 'Frog Pond Hop', ko: '개구리 연못 폴짝' }, genre: { en: 'Chiptune', ko: '칩튠' },
    inst: { lead: 'square', bass: 'synth', pad: 'warm', arp: 'pluck' }, arpPat: '0121', arpVol: 0.3,
    bassPat: 'x...o...x...o...',
    drums: { main: { k: 'x.......x.x.....', s: '....x.......x...', h: '..x...x...x...x.' } },
    sec: {
      V: { chords: 'C G Am F C F G C',
        mel: ['E5 - G5 . C6 - G5 .', 'D5 - G5 . B5 - G5 .', 'C5 . E5 . A5 - G5 E5', 'F5 - - . A5 . F5 .',
              'E5 - G5 . C6 - E6 .', 'D6 - C6 . A5 - F5 .', 'G5 . A5 . B5 . D6 .', 'C6 - - - . . . .'] },
      C: { chords: 'F G Em Am F G C C',
        mel: ['A5 . A5 C6 . A5 G5 F5', 'G5 . G5 B5 . G5 F5 D5', 'E5 . G5 . B5 . G5 .', 'A5 - - . E5 . A5 .',
              'F5 A5 C6 . F5 A5 C6 .', 'G5 B5 D6 . G5 B5 D6 .', 'E6 . D6 . C6 . G5 .', 'C6 - . . G5 . C6 .'] }
    },
    form: 'I V C V C O'
  },
  {
    id: 'lofi', emoji: '☕', bpm: 84, color: '#c9a27a', swing: 0.08, reverb: 0.3,
    name: { en: 'Lakeside Lo-fi', ko: '호숫가 로파이' }, genre: { en: 'Lo-fi', ko: '로파이' },
    inst: { lead: 'piano', bass: 'sub', pad: 'epiano', arp: null }, padVol: 1.3,
    bassPat: 'x.......x..x....',
    drums: { main: { k: 'x.....x...x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.xg' } },
    sec: {
      V: { chords: 'Fmaj7 Em7 Am7 Dm7 Fmaj7 Em7 Am7 Am7',
        mel: ['A5 - - . G5 . E5 .', 'G5 - - . E5 . D5 .', 'C5 . E5 . G5 . A5 .', 'F5 - - - . . . .',
              'A5 - - . C6 . A5 .', 'B5 - G5 . E5 . D5 .', 'E5 . G5 . C6 . B5 .', 'A5 - - - . . . .'] },
      C: { chords: 'Dm7 G7 Cmaj7 Am7 Dm7 G7 Cmaj7 Cmaj7',
        mel: ['F5 . A5 . C6 . A5 .', 'B5 - G5 . F5 . D5 .', 'E5 - G5 . B5 . G5 .', 'C6 - - . A5 . E5 .',
              'F5 . A5 . D6 . C6 .', 'B5 . D6 . F6 . D6 .', 'E6 - - - G5 - B5 -', 'C6 - - - . . . .'] }
    },
    form: 'I V C V C O', endChord: 'Fmaj7'
  },
  {
    id: 'boombap', emoji: '🎤', bpm: 92, color: '#f0a35e', swing: 0.1,
    name: { en: 'Hohoia Boom Bap', ko: '호호이아 붐뱁' }, genre: { en: 'Hip-hop', ko: '힙합' },
    inst: { lead: 'flute', bass: '808', pad: 'epiano', arp: null }, kick808: true,
    bassPat: 'x------.x.x-----',
    drums: { main: { k: 'x......x..x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' } },
    sec: {
      V: { chords: 'Cm7 Abmaj7 Fm7 G7 Cm7 Abmaj7 Fm7 G7',
        mel: ['G5 - Eb5 . C5 . . .', 'Eb5 - C5 . Ab4 . . .', 'F5 . Ab5 . C6 - Ab5 .', 'G5 - - - B4 - D5 -',
              'G5 - Eb5 . G5 . C6 .', 'Bb5 - G5 . Eb5 . C5 .', 'C5 . F5 . Ab5 . F5 .', 'D5 - - - G5 - - -'] },
      C: { chords: 'Cm7 Cm7 Fm7 G7 Cm7 Cm7 Fm7 G7',
        mel: ['C6 . Bb5 . G5 . Eb5 .', 'Eb5 . G5 . C6 - - .', 'Ab5 . G5 . F5 . Ab5 .', 'G5 - - . F5 . D5 .',
              'C6 . Bb5 . G5 . Bb5 .', 'C6 - Eb6 . C6 . G5 .', 'F5 . Ab5 . C6 . Ab5 .', 'B5 - - - . . . .'] }
    },
    form: 'I V C V C O'
  },
  {
    id: 'funk', emoji: '🕺', bpm: 112, color: '#ff9f43',
    name: { en: 'Funky Fruckee', ko: '펑키 프럭키' }, genre: { en: 'Funk / Disco', ko: '펑크 / 디스코' },
    inst: { lead: 'brass', bass: 'pluck', pad: 'stab', arp: null },
    bassPat: 'x..ox.x.x..o.xo.',
    drums: { main: { k: 'x...x...x...x...', s: '....x.......x...', h: 'xgxgxgxgxgxgxgxg', o: '..x...x...x...x.' } },
    sec: {
      V: { chords: 'Am7 D7 Am7 D7 Am7 D7 Fmaj7 E7',
        mel: ['A5 . . C6 . A5 G5 .', 'F#5 . A5 . . . . .', 'A5 . . C6 . D6 C6 A5', 'F#5 - D5 . . . . .',
              'E6 . . D6 . C6 A5 .', 'C6 . A5 . F#5 . . .', 'A5 . C6 . E6 . F6 .', 'E6 - D6 . B5 . G#5 .'] },
      C: { chords: 'Fmaj7 E7 Am7 D7 Fmaj7 E7 Am7 Am7',
        mel: ['A6 - G6 . F6 . E6 .', 'G#6 - - . B6 . G#6 .', 'A6 . . G6 . E6 . C6', 'D6 - - . F#6 . A6 .',
              'A6 - G6 . F6 . E6 .', 'D6 . E6 . G#6 . B6 .', 'C7 - - . B6 . A6 .', 'A6 - - - . . . .'] }
    },
    form: 'I V C B V C D O', leadOct: 0
  },
  {
    id: 'snow', lift: 1, emoji: '❄️', bpm: 120, color: '#9fdcff',
    name: { en: 'Snowy Square Bells', ko: '눈 오는 광장의 종소리' }, genre: { en: 'Winter Pop', ko: '겨울 팝' },
    inst: { lead: 'bell', bass: 'synth', pad: 'strings', arp: 'bell' }, arpPat: '0122', arpRate: 2, arpVol: 0.35,
    bassPat: 'x...f...x...t...',
    drums: { main: { k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' } },
    sec: {
      V: { chords: 'G D Em C G C D G',
        mel: ['D5 . G5 . B5 . D6 .', 'C6 . B5 . A5 - F#5 .', 'G5 . B5 . E6 - D6 .', 'C6 - B5 . G5 - - .',
              'B5 . D6 . G6 - D6 .', 'E6 . D6 C6 B5 . A5 .', 'A5 . B5 . C6 . F#5 .', 'G5 - - - . . D5 .'] },
      C: { chords: 'C D Bm Em C D G G',
        mel: ['E5 G5 C6 . E5 G5 C6 .', 'F#5 A5 D6 . F#5 A5 D6 .', 'D6 . B5 . F#5 . B5 .', 'E6 - - . B5 . G5 .',
              'C6 . E6 . G6 . E6 .', 'D6 . F#6 . A6 - F#6 .', 'G6 . D6 . B5 . D6 .', 'G6 - - - . . . .'] }
    },
    form: 'I V C B V C D O'
  },
  {
    id: 'star', lift: 1, emoji: '✨', bpm: 128, color: '#ffd1f0', pump: 0.35,
    name: { en: 'VALP Star', ko: '발프 스타' }, genre: { en: 'Dance Pop', ko: '댄스 팝' },
    inst: { lead: 'pluck', bass: 'synth', pad: 'strings', arp: 'bell' }, arpPat: '0120', arpVol: 0.3,
    bassPat: 'x.x.x.x.x.x.x.x.',
    drums: { main: { k: 'x...x...x...x...', c: '....x.......x...', h: '..x...x...x...x.' },
             chorus: { k: 'x...x...x...x...', c: '....x.......x...', h: 'xgxgxgxgxgxgxgxg', o: '..x...x...x...x.' } },
    sec: {
      V: { chords: 'D E C#m F#m D E A A',
        mel: ['F#5 . F#5 . A5 . F#5 E5', 'E5 - G#5 . B5 . G#5 .', 'E5 . C#5 . E5 . G#5 .', 'A5 - - . F#5 . C#5 .',
              'D5 . F#5 . A5 . D6 .', 'B5 - G#5 . E5 . B5 .', 'C#6 . B5 . A5 . E5 .', 'A5 - - - . . . .'] },
      C: { chords: 'D E F#m C#m D E A A',
        mel: ['A5 . D6 . F#6 - E6 D6', 'E6 - B5 . G#5 . B5 .', 'C#6 . F#6 . A6 - G#6 F#6', 'E6 - - . C#6 . E6 .',
              'F#6 . A6 . F#6 . D6 .', 'E6 . G#6 . B6 . G#6 .', 'A6 - E6 . C#6 . E6 .', 'A6 - - - . . . .'] }
    },
    form: 'I V C B V C D O', inst2: null
  },
  {
    id: 'anthem', lift: 1, emoji: '📣', bpm: 128, color: '#ff6b6b', pump: 0.55,
    name: { en: 'Alliance Anthem', ko: '연맹의 함성' }, genre: { en: 'Big Room House', ko: '빅룸 하우스' },
    inst: { lead: 'supersaw', bass: 'synth', pad: 'strings', arp: 'pluck' }, arpPat: '0102', arpVol: 0.3,
    bassPat: '..x...x...x...x.',
    drums: { main: { k: 'x...x...x...x...', c: '....x.......x...', h: '..x...x...x...x.' },
             chorus: { k: 'x...x...x...x...', c: '....x.......x...', h: 'xgxgxgxgxgxgxgxg', o: '..x...x...x...x.' } },
    sec: {
      V: { chords: 'Gm Eb Bb F Gm Eb Bb F',
        mel: ['G5 . G5 . Bb5 . G5 .', 'G5 . Bb5 . C6 . Bb5 .', 'D6 . D6 . F6 . D6 .', 'C6 - - - A5 - - -',
              'G5 . G5 . Bb5 . D6 .', 'Eb6 . D6 . C6 . Bb5 .', 'Bb5 . C6 . D6 . F6 .', 'F6 - - - . . . .'] },
      C: { chords: 'Gm Eb Bb F Gm Eb Bb F',
        mel: ['G6 . . G6 . . D6 .', 'Eb6 . . Eb6 . . G6 .', 'F6 . . F6 . . D6 .', 'C6 . . C6 . A5 C6 .',
              'G6 . . G6 . . Bb6 .', 'G6 . . Eb6 . . G6 .', 'F6 . . D6 . . F6 .', 'A6 - - - . . . .'] }
    },
    form: 'I V C B V C D O'
  },
  {
    id: 'trance', emoji: '🐰', bpm: 138, color: '#62a8ff', pump: 0.45, reverb: 0.3,
    name: { en: 'Blue Rabbit Trance', ko: '파란 토끼 트랜스' }, genre: { en: 'Trance', ko: '트랜스' },
    inst: { lead: 'supersaw', bass: 'synth', pad: 'strings', arp: 'pluck' }, arpPat: '0120', arpVol: 0.4,
    bassPat: '..x...x...x...x.',
    drums: { main: { k: 'x...x...x...x...', c: '....x.......x...', h: '..x...x...x...x.', o: '..x...x...x...x.' } },
    sec: {
      V: { chords: 'Fm Db Ab Eb Fm Db Ab Eb', arp: 1,
        mel: ['C6 - - - Ab5 - - -', 'F5 - - - Ab5 - Db6 -', 'C6 - - - Eb6 - - -', 'Bb5 - - - G5 - - -',
              'C6 - - - F6 - - -', 'F6 - Eb6 - Db6 - - -', 'C6 - - - Ab5 - C6 -', 'Bb5 - - - - - - -'] },
      C: { chords: 'Fm Db Ab Eb Fm Db Ab Eb', arp: 1,
        mel: ['C6 . F6 . Ab6 . G6 F6', 'F6 - Db6 . F6 . Ab6 .', 'Eb6 - C6 . Eb6 . Ab6 .', 'G6 - - . Eb6 . Bb5 .',
              'C6 . F6 . Ab6 . Bb6 Ab6', 'Ab6 - F6 . Db6 . F6 .', 'Eb6 . Ab6 . C7 . Ab6 .', 'Bb6 - - - G6 - Eb6 -'] }
    },
    form: 'I V C B V C D O', endChord: 'Fm'
  },
  {
    id: 'neon', emoji: '🌃', bpm: 140, color: '#c77dff',
    name: { en: 'Neon Tower Run', ko: '네온 타워 질주' }, genre: { en: 'Synthwave', ko: '신스웨이브' },
    inst: { lead: 'saw', bass: 'synth', pad: 'strings', arp: 'pluck' }, arpPat: '0121', arpVol: 0.35,
    bassPat: 'x.o.x.o.x.o.x.o.',
    drums: { main: { k: 'x.....x...x.....', s: '....x.......x..x', h: 'x.x.x.x.x.x.x.x.' } },
    sec: {
      V: { chords: 'Am F C G Am F G G',
        mel: ['A5 . C6 . E6 . C6 D6', 'C6 . A5 . F5 . A5 .', 'G5 . C6 . E6 - D6 C6', 'B5 - - . G5 . B5 D6',
              'E6 . E6 D6 C6 . A5 .', 'C6 . C6 A5 F5 . A5 .', 'B5 . D6 . G6 . F6 E6', 'D6 - - - . . E5 G5'] },
      C: { chords: 'F G Em Am F G Am Am',
        mel: ['A5 - C6 - F6 - E6 .', 'D6 - B5 - G5 . B5 .', 'E6 . G6 . E6 . B5 .', 'C6 - - . A5 . C6 E6',
              'F6 . E6 . C6 . A5 .', 'B5 . D6 . G6 . B6 .', 'A6 . E6 . C6 . E6 .', 'A6 - - - . . . .'] }
    },
    form: 'I V C B V C D O', endChord: 'Am'
  },
  {
    id: 'drive', emoji: '🌙', bpm: 150, color: '#7f8cff', pump: 0.6,
    name: { en: 'Midnight Drive', ko: '한밤의 드라이브' }, genre: { en: 'Future Bass', ko: '퓨처 베이스' },
    inst: { lead: 'pluck', bass: 'reese', pad: 'strings', arp: 'bell' }, arpPat: '0120', arpRate: 2, arpVol: 0.3,
    bassPat: 'x-----x---x-----',
    drums: { main: { k: 'x.....x...x.....', s: '........x.......', h: 'x.x.x.x.x.x.x.x.' },
             chorus: { k: 'x.....x...x.....', s: '........x.......', h: 'xxxxx.xxxxxxx.xx' } },
    sec: {
      V: { chords: 'Bm G D A Bm G D A',
        mel: ['F#5 - - . B5 . F#5 .', 'D6 - - . B5 . G5 .', 'A5 - - . F#5 . D5 .', 'C#6 - - . E6 . C#6 .',
              'F#5 - - . B5 . D6 .', 'E6 - D6 . B5 . G5 .', 'F#5 . A5 . D6 . F#6 .', 'E6 - - - - - - -'] },
      C: { chords: 'Bm G D A Bm G D A',
        mel: ['F#6 . F#6 F#6 . D6 . B5', 'B5 . D6 . G6 . F#6 D6', 'D6 . D6 D6 . A5 . F#5', 'E6 . C#6 . A5 . C#6 E6',
              'F#6 . F#6 F#6 . A6 . F#6', 'G6 . F#6 . D6 . B5 .', 'A5 . D6 . F#6 . A6 .', 'E6 - C#6 - A5 - E6 -'] }
    },
    form: 'I V C B V C D O', endChord: 'Bm'
  },
  {
    id: 'tower', lift: 1, emoji: '🗼', bpm: 155, color: '#ffc94a', pump: 0.3,
    name: { en: 'Lighthouse Eurobeat', ko: '등대 유로비트' }, genre: { en: 'Eurobeat', ko: '유로비트' },
    inst: { lead: 'supersaw', bass: 'synth', pad: 'strings', arp: 'pluck' }, arpPat: '0121', arpVol: 0.3,
    bassPat: 'x.o.x.o.x.o.x.o.',
    drums: { main: { k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.', o: '..x...x...x...x.' } },
    sec: {
      V: { chords: 'Dm Bb C Dm Dm Bb C A',
        mel: ['A5 . A5 . G5 A5 . D6', 'D6 - C6 . Bb5 . A5 .', 'G5 . G5 . A5 . E5 .', 'F5 - - . D5 . F5 .',
              'A5 . A5 . C6 A5 . D6', 'F6 - E6 . D6 . Bb5 .', 'C6 . Bb5 . A5 . G5 .', 'A5 - - - C#6 - E6 -'] },
      C: { chords: 'Bb C Dm Dm Bb C A A',
        mel: ['F6 - F6 . E6 . D6 .', 'E6 - E6 . G6 . E6 .', 'F6 . E6 . D6 . A5 .', 'D6 - - - . A5 D6 E6',
              'F6 - F6 . G6 . F6 .', 'E6 - E6 . C6 . E6 .', 'E6 . C#6 . A5 . C#6 .', 'E6 - - - . . . .'] }
    },
    form: 'I V C B V C D O', endChord: 'Dm'
  },
  {
    id: 'punk', emoji: '🔥', bpm: 172, color: '#ff5d3a',
    name: { en: 'Gaebulbul Punk', ko: '개불불 펑크' }, genre: { en: 'Punk Rock', ko: '펑크 록' },
    inst: { lead: 'guitar', bass: 'rock', pad: 'warm', arp: null }, padVol: 0.6, reverb: 0.12, leadVol: 1.2,
    bassPat: 'x.x.x.x.x.x.x.x.',
    drums: { main: { k: 'x.......x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
             chorus: { k: 'x...x...x...x...', s: '....x.......x...', r: 'x.x.x.x.x.x.x.x.' } },
    sec: {
      V: { chords: 'E B C#m A E B A A',
        mel: ['E5 - E5 - G#5 - B5 -', 'B5 - A5 - G#5 - F#5 -', 'E5 - E5 - G#5 - C#6 -', 'C#6 - B5 - A5 - - -',
              'E5 - G#5 - B5 - E6 -', 'D#6 - - - B5 - F#5 -', 'A5 - G#5 - F#5 - E5 -', 'F#5 - - - - - - -'] },
      C: { chords: 'A B E C#m A B E E',
        mel: ['C#6 - C#6 - B5 - A5 -', 'D#6 - - - F#6 - - -', 'E6 - E6 - G#6 - E6 -', 'C#6 - - - E6 - - -',
              'C#6 - C#6 - E6 - F#6 -', 'F#6 - D#6 - B5 - D#6 -', 'E6 - - - B5 - G#5 -', 'E6 - - - - - - -'] }
    },
    form: 'I V C B V C D O', endChord: 'E'
  },
  {
    id: 'raid', emoji: '⚔️', bpm: 174, color: '#3ee6c1', reverb: 0.28,
    name: { en: 'Raid Night', ko: '레이드 나이트' }, genre: { en: 'Drum & Bass', ko: '드럼 앤 베이스' },
    inst: { lead: 'pluck', bass: 'reese', pad: 'strings', arp: 'bell' }, arpPat: '0120', arpRate: 2, arpVol: 0.3,
    bassPat: 'x-------x---x---',
    drums: { main: { k: 'x.........x.....', s: '....x.......x...', h: 'x.xgx.xgx.xgx.xg' },
             chorus: { k: 'x.........x..x..', s: '....x..g....x...', h: 'xgxgxgxgxgxgxgxg', r: 'x...x...x...x...' } },
    sec: {
      V: { chords: 'Em C G D Em C Am B7',
        mel: ['B5 - - - E6 - D6 -', 'C6 - - - G5 - - -', 'B5 - - - D6 - G6 -', 'F#6 - - - D6 - - -',
              'B5 - - - E6 - G6 -', 'E6 - D6 - C6 - - -', 'A5 - C6 - E6 - A6 -', 'F#6 - - - D#6 - B5 -'] },
      C: { chords: 'Em C G D Em C Am B7',
        mel: ['E6 . E6 . G6 . E6 D6', 'E6 - - . C6 . G5 .', 'D6 . D6 . G6 . D6 B5', 'A5 - - . F#5 . A5 .',
              'E6 . E6 . G6 . B6 .', 'A6 - G6 . E6 . C6 .', 'E6 . C6 . A5 . C6 .', 'D#6 - - - F#6 - B6 -'] }
    },
    form: 'I V C B V C D O', endChord: 'Em'
  },
  {
    id: 'tropic', emoji: '🏝️', bpm: 112, color: '#4fd1c5', pump: 0.4, reverb: 0.28,
    name: { en: 'Sunrise Beach', ko: '해돋이 해변' }, genre: { en: 'Tropical House', ko: '트로피컬 하우스' },
    inst: { lead: 'bell', bass: 'synth', pad: 'warm', arp: 'pluck' }, arpPat: '0120', arpRate: 2, arpVol: 0.35,
    bassPat: 'x..x..x.x..x....',
    drums: { main: { k: 'x...x...x...x...', c: '....x.......x...', h: '..x...x...x...x.' },
             chorus: { k: 'x...x...x...x...', c: '....x.......x...', h: 'xgxgxgxgxgxgxgxg', o: '..x...x...x...x.' } },
    sec: {
      V: { chords: 'Bb F Gm Eb Bb F Eb F',
        mel: ['D5 . F5 . Bb5 . A5 .', 'A5 - F5 . C5 . F5 .', 'G5 . Bb5 . D6 . Bb5 .', 'G5 - - . Eb5 . G5 .',
              'D6 . C6 . Bb5 . F5 .', 'C6 - A5 . F5 . A5 .', 'G5 . Bb5 . Eb6 . D6 .', 'C6 - - - . . . .'] },
      C: { chords: 'Eb F Gm Gm Eb F Bb Bb',
        mel: ['G5 . Bb5 . Eb6 - D6 .', 'C6 . A5 . F5 . A5 .', 'Bb5 . D6 . G6 - F6 .', 'D6 - - . Bb5 . G5 .',
              'G5 . Bb5 . Eb6 . G6 .', 'F6 . C6 . A5 . C6 .', 'D6 . F6 . Bb6 . F6 .', 'Bb5 - - - . . . .'] }
    },
    form: 'I V C B V C D O', endChord: 'Bb'
  },
  {
    id: 'latin', emoji: '🌴', bpm: 98, color: '#ff8fb1', swing: 0,
    name: { en: 'Fiesta Plaza', ko: '피에스타 광장' }, genre: { en: 'Latin Dance', ko: '라틴 댄스' },
    inst: { lead: 'pluck', bass: '808', pad: 'warm', arp: 'bell' }, arpPat: '0121', arpRate: 2, arpVol: 0.3, kick808: true,
    bassPat: 'x--o--x.x--o--x.',
    drums: { main: { k: 'x...x...x...x...', s: '...x..x....x..x.', h: 'x.x.x.x.x.x.x.x.' },
             chorus: { k: 'x...x...x...x...', s: '...x..x....x..x.', h: 'xgxgxgxgxgxgxgxg', o: '..x...x...x...x.' } },
    sec: {
      V: { chords: 'Am F C G Am F C G',
        mel: ['E5 . E5 . A5 . G5 E5', 'F5 - - . C5 . F5 .', 'E5 . G5 . C6 . B5 G5', 'B5 - - . D5 . G5 .',
              'E5 . A5 . C6 . B5 A5', 'A5 - G5 . F5 . A5 .', 'G5 . E5 . C5 . E5 G5', 'B5 - - - . . . .'] },
      C: { chords: 'F G Am Am F G E E',
        mel: ['A5 . C6 . F6 . E6 .', 'D6 . B5 . G5 . B5 D6', 'C6 . . E6 . . A6 .', 'G6 . E6 . C6 . A5 .',
              'F5 . A5 . C6 . F6 .', 'G6 . F6 . D6 . B5 .', 'G#5 . B5 . E6 . G#6 .', 'E6 - - - . . . .'] }
    },
    form: 'I V C B V C D O', endChord: 'Am'
  },
  {
    id: 'swing', emoji: '🎩', bpm: 128, color: '#e0b060', swing: 0.12,
    name: { en: 'Electro Swing Party', ko: '일렉트로 스윙 파티' }, genre: { en: 'Electro Swing', ko: '일렉트로 스윙' },
    inst: { lead: 'brass', bass: 'pluck', pad: 'epiano', arp: null },
    bassPat: 'x...f...o...f...',
    drums: { main: { k: 'x...x...x...x...', c: '....x.......x...', h: 'x.xgx.xgx.xgx.xg' },
             chorus: { k: 'x...x...x...x...', c: '....x.......x...', r: 'x.x.x.x.x.x.x.x.', o: '..x...x...x...x.' } },
    sec: {
      V: { chords: 'Dm7 G7 Cmaj7 A7 Dm7 G7 Cmaj7 Cmaj7',
        mel: ['F5 . A5 . C6 . D6 .', 'B5 - G5 . F5 . D5 .', 'E5 . G5 . B5 . C6 .', 'C#6 - A5 . G5 . E5 .',
              'F5 . A5 . D6 . F6 .', 'F6 - D6 . B5 . G5 .', 'G5 . C6 . E6 . G6 .', 'E6 - - - . . . .'] },
      C: { chords: 'Fmaj7 Em7 Dm7 G7 Fmaj7 Em7 Dm7 G7',
        mel: ['A5 . C6 . E6 - D6 C6', 'B5 - G5 . E5 . G5 .', 'A5 . F5 . D5 . F5 A5', 'B5 - - . D6 . F6 .',
              'E6 . C6 . A5 . C6 E6', 'G6 - E6 . B5 . E6 .', 'F6 . D6 . A5 . F6 .', 'D6 - - - B5 - G5 -'] }
    },
    form: 'I V C B V C D O', endChord: 'Cmaj7'
  },
  {
    id: 'boss', emoji: '👾', bpm: 165, color: '#9cff57',
    name: { en: 'Final Boss Frog', ko: '최종 보스 개구리' }, genre: { en: 'Chiptune Boss', ko: '칩튠 보스전' },
    inst: { lead: 'square', bass: 'synth', pad: 'warm', arp: 'square' }, arpPat: '0120', arpVol: 0.25, padVol: 0.7,
    bassPat: 'x.o.x.o.x.o.x.o.',
    drums: { main: { k: 'x.x...x.x.x...x.', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' } },
    sec: {
      V: { chords: 'Em C D B7 Em C Am B7',
        mel: ['E5 . G5 . B5 . E6 .', 'E6 . D6 . C6 . G5 .', 'F#5 . A5 . D6 . F#6 .', 'D#6 - - - B5 - - -',
              'E6 . B5 . G5 . E5 .', 'G5 . C6 . E6 . G6 .', 'E6 . C6 . A5 . C6 .', 'B5 - D#6 - F#6 - B6 -'] },
      C: { chords: 'C D Bm Em C D B7 B7',
        mel: ['G6 - E6 . C6 . E6 .', 'F#6 - D6 . A5 . D6 .', 'F#6 . D6 . B5 . D6 .', 'E6 - - . B5 . E6 .',
              'G6 . E6 . G6 . C7 .', 'A6 . F#6 . A6 . D7 .', 'B6 - A6 - F#6 - D#6 -', 'B5 - - - - - - -'] }
    },
    form: 'I V C B V C D O', endChord: 'Em'
  },
  {
    id: 'hyper', lift: 1, emoji: '🌈', bpm: 180, color: '#ff7ce0', pump: 0.3,
    name: { en: 'Rainbow Hyper', ko: '무지개 하이퍼' }, genre: { en: 'Happy Hardcore', ko: '해피 하드코어' },
    inst: { lead: 'supersaw', bass: 'synth', pad: 'strings', arp: 'pluck' }, arpPat: '0121', arpVol: 0.3,
    bassPat: '..x...x...x...x.',
    drums: { main: { k: 'x...x...x...x...', c: '....x.......x...', o: '..x...x...x...x.' },
             chorus: { k: 'x...x...x...x...', c: '....x.......x...', h: 'xgxgxgxgxgxgxgxg', o: '..x...x...x...x.' } },
    sec: {
      V: { chords: 'F C Dm Bb F C Bb C',
        mel: ['A5 - C6 - F6 - E6 -', 'E6 - D6 - C6 - G5 -', 'F5 - A5 - D6 - C6 -', 'D6 - - - Bb5 - - -',
              'A5 - C6 - F6 - A6 -', 'G6 - E6 - C6 - E6 -', 'D6 - F6 - Bb6 - A6 -', 'G6 - - - - - - -'] },
      C: { chords: 'Bb C Am Dm Bb C F F',
        mel: ['F6 . F6 . G6 . F6 D6', 'E6 - C6 - G6 - E6 -', 'E6 . E6 . F6 . E6 C6', 'D6 - A5 - F6 - D6 -',
              'F6 . F6 . G6 . A6 Bb6', 'C7 - - - G6 - E6 -', 'F6 . G6 . A6 . C7 .', 'F6 - - - - - - -'] }
    },
    form: 'I V C B V C D O', endChord: 'F'
  },
  // ---- Classic rock remakes (2026-12-21). Melodies are old public-domain tunes; the arrangement is VALP Town's own. ----
  {
    id: 'canon', lift: 1, emoji: '🎻', bpm: 160, color: '#ff4d6d', reverb: 0.15, padVol: 0.7, leadVol: 2.2, arpVol: 0.32,
    name: { en: 'Canon Rock Riot', ko: '캐논 락 폭주' }, genre: { en: 'Music box → Metal', ko: '오르골 → 메탈' },
    credit: 'Pachelbel, Canon in D (public domain) · VALP Town rock arrangement · instruments: FluidR3_GM by Frank Wen (CC BY 3.0) · drums: Pearl Master Studio by enoe (CC BY 3.0) · room: Voxengo IR',
    sampleCredit: 'FluidR3_GM by Frank Wen (CC BY 3.0) · drums: Pearl Master Studio by enoe (CC BY 3.0) · room: Voxengo IR',
    // v2 (2026-12-21): real recorded instruments, played-by-people timing, twin-guitar harmony, walking bass,
    //   and lanes by instrument with key sounds: D bass, F rhythm guitar, Space kick, J/K melody (each note is its own sound)
    keysound: true, laneMode: 'inst', stems: ['lead', 'bass', 'gtr', 'kick'], key: 'D', human: 8, bassWalk: true,
    samples: { guitar: 'distortion_guitar', lead2: 'distortion_guitar', gtr: 'overdriven_guitar', rock: 'electric_bass_pick', bell: 'music_box', strings: 'string_ensemble_1',
               drums: 'pearl', ir: 'nice_drum_room', opts: { bell: { ring: 2.5, vib: 0 }, rock: { vib: 0 } }, drumVol: { kick: 0.45 } },
    bassVol: 8, gtrVol: 3.5,
    diffs: ['normal', 'hard', 'insane'],
    inst: { lead: 'guitar', bass: 'rock', pad: 'strings', arp: 'bell' }, arpPat: '0120', arpRate: 2,
    bassPat: 'x.x.x.x.x.x.x.x.', gtrPat: 'x.xxx.xxx.xxx.x.',
    drums: { main: { k: 'x.....x.x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
             metal: { k: 'x.x.x.x.x.x.x.x.', s: '....x.......x...', r: 'x.x.x.x.x.x.x.x.' },
             blast: { k: 'xxxxxxxxxxxxxxxx', s: '..x...x...x...x.', r: 'x...x...x...x...' },
             half: { k: 'x.........x.....', s: '........x.......', h: 'x...x...x...x...' } },
    sec: {
      // 1. the trick: a sweet music box ...
      M: { vol: 0.95, chords: 'D A Bm F#m G D G A', lead: 'bell', drums: 'off', bass: 0, gtr: 0, arp: 1,
        mel: ['F#6 - - - D6 - A5 -', 'E6 - - - C#6 - A5 -', 'D6 - - - B5 - F#5 -', 'C#6 - - - A5 - F#5 -',
              'B5 - - - G5 - D5 -', 'A5 - - - F#5 - D5 -', 'B5 - - - G5 - D5 -', 'C#6 - - - E6 - A5 -'] },
      Z: { bars: 1, chords: 'A', drums: 'off', bass: 0, pad: 0, gtr: 0 },          // ... one bar of silence ...
      // 2. ... then it turns into metal
      V: { vol: 0.9, chords: 'D A Bm F#m G D G A', impact: true,
        mel: ['D5 - F#5 - A5 - G5 -', 'F#5 - D5 - F#5 - E5 -', 'D5 - B4 - D5 - A5 -', 'G5 - B5 - A5 - G5 -',
              'F#5 - D5 - E5 - C#6 -', 'D6 - F#6 - A6 - A5 -', 'B5 - G5 - A5 - F#5 -', 'D5 - D6 - D6 - C#6 -'] },
      C: { harm: 1, chords: 'D A Bm F#m G D G A', drums: 'metal',
        mel: ['F#5 E5 D5 E5 F#5 G5 A5 F#5', 'E5 F#5 E5 D5 C#5 D5 E5 C#5', 'D5 C#5 B4 C#5 D5 E5 F#5 D5', 'C#5 D5 C#5 B4 A4 B4 C#5 A4',
              'B4 C#5 D5 B4 G5 F#5 G5 B5', 'A5 G5 F#5 A5 D6 C#6 D6 F#5', 'G5 A5 B5 G5 D6 C#6 B5 G5', 'A5 B5 C#6 E6 A6 - - -'] },
      V2: { vol: 0.95, chords: 'D A Bm F#m G D G A', drums: 'metal',
        mel: ['D5 . D5 F#5 . A5 G5 .', 'F#5 . F#5 D5 . F#5 E5 .', 'D5 . D5 B4 . D5 A5 .', 'G5 . G5 B5 . A5 G5 .',
              'F#5 . D5 E5 . C#6 . .', 'D6 . D6 F#6 . A6 A5 .', 'B5 . G5 A5 . F#5 E5 .', 'D5 - - - . . . .'] },
      C2: { harm: 1, chords: 'D A Bm F#m G D G A', drums: 'metal',
        mel: ['D5 F#5 A5 D6 A5 F#5 D5 F#5', 'C#5 E5 A5 C#6 A5 E5 C#5 E5', 'D5 F#5 B5 D6 B5 F#5 D5 F#5', 'C#5 F#5 A5 C#6 A5 F#5 C#5 F#5',
              'B4 D5 G5 B5 G5 D5 B4 D5', 'A4 D5 F#5 A5 F#5 D5 A4 D5', 'B4 D5 G5 B5 D6 B5 G5 D5', 'C#5 E5 A5 C#6 E6 - - -'] },
      // a half-time breather with long notes
      H: { vol: 0.75, chords: 'D A Bm F#m G D G A', drums: 'half', gtr: 0,
        mel: ['F#5 - - - - - - -', 'E5 - - - A5 - - -', 'B5 - - - - - - -', 'A5 - - - F#5 - - -',
              'G5 - - - - - - -', 'F#5 - - - D6 - - -', 'D6 - - - B5 - - -', 'C#6 - - - - - E5 -'] },
      // guitar solo
      S: { vol: 1.05, chords: 'D A Bm F#m G D G A', drums: 'metal', impact: true,
        mel: ['A5 B5 A5 G5 F#5 G5 A5 F#5 D5 - - - F#5 - A5 -', 'C#6 D6 C#6 B5 A5 B5 C#6 A5 E5 - - - A5 - C#6 -',
              'D6 C#6 B5 A5 B5 C#6 D6 F#6 B5 - - - D6 - F#6 -', 'F#6 E6 C#6 A5 F#5 A5 C#6 E6 F#6 - - - - - - -',
              'G5 A5 B5 D6 G6 F#6 E6 D6 B5 - - - D6 - G6 -', 'F#6 E6 D6 A5 F#5 A5 D6 F#6 A6 - - - F#6 - D6 -',
              'G6 F#6 E6 D6 B5 C#6 D6 E6 G6 F#6 E6 D6 C#6 B5 A5 G5', 'A5 - - - E6 - - - A6 - - - - - - -'] },
      // 3. back to the music box for a moment (the second trick) ...
      N: { bars: 4, vol: 0.95, chords: 'D A Bm F#m', lead: 'bell', drums: 'off', bass: 0, gtr: 0, arp: 1,
        mel: ['F#6 - - - D6 - A5 -', 'E6 - - - C#6 - A5 -', 'D6 - - - B5 - F#5 -', 'C#6 - - - A5 - - -'] },
      // 4. ... build-up, then the shred drop one key higher
      D: { harm: 1, vol: 1.1, chords: 'D A Bm F#m G D G A', drums: 'blast', drop: true,
        mel: ['F#5 E5 F#5 D5 C#5 D5 B4 C#5 D5 E5 F#5 G5 A5 G5 F#5 E5', 'E5 - - - C#5 - E5 - A5 - - - E5 - C#5 -',
              'D5 C#5 D5 B4 A4 B4 F#4 A4 B4 C#5 D5 E5 F#5 E5 D5 C#5', 'C#5 - - - A4 - C#5 - F#5 - - - E5 - C#5 -',
              'B4 A4 B4 G4 F#4 G4 D4 G4 B4 C#5 D5 E5 G5 F#5 E5 D5', 'A5 - - - F#5 - A5 - D6 - - - A5 - F#5 -',
              'G5 F#5 G5 B5 A5 G5 F#5 E5 D5 E5 F#5 G5 A5 B5 C#6 D6', 'E6 - - - - - - - C#6 - - - A5 - - -'] },
      D2: { harm: 1, vol: 1.15, chords: 'D A Bm F#m G D G A', drums: 'blast', drop: true,
        mel: ['D5 - F#5 - A5 - G5 -', 'F#5 - D5 - F#5 - E5 -', 'D5 - B4 - D5 - A5 -', 'G5 - B5 - A5 - G5 -',
              'F#5 - D5 - E5 - C#6 -', 'D6 - F#6 - A6 - A5 -', 'B5 - G5 - A5 - F#5 -', 'D6 - - - - - - -'] }
    },
    form: 'M Z V C V2 C2 H S N B D D2 O', endChord: 'D'
  },
  {
    id: 'schoolbell', lift: 1, emoji: '🔔', bpm: 180, color: '#ffb02e', reverb: 0.14, padVol: 0.6, leadVol: 1.15, arpVol: 0.3,
    name: { en: 'School Bell Riot', ko: '학교종 펑크 폭주' }, genre: { en: 'Toy piano → Punk Metal', ko: '장난감 피아노 → 펑크 메탈' },
    credit: "'학교종' words & music by 김메리 (Kim Mary) · VALP Town punk/metal arrangement",
    diffs: ['normal', 'hard', 'insane'],
    inst: { lead: 'guitar', bass: 'rock', pad: 'strings', arp: 'bell' }, arpPat: '0120', arpRate: 2,
    bassPat: 'x.x.x.x.x.x.x.x.', gtrPat: 'x.xxx.xxx.xxx.xx',
    drums: { main: { k: 'x.......x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
             punk: { k: 'x...x...x...x...', s: '....x.......x...', r: 'x.x.x.x.x.x.x.x.' },
             metal: { k: 'x.x.x.x.x.x.x.x.', s: '....x.......x...', r: 'x.x.x.x.x.x.x.x.' },
             blast: { k: 'xxxxxxxxxxxxxxxx', s: '..x...x...x...x.', r: 'x...x...x...x...' },
             half: { k: 'x.........x.....', s: '........x.......', h: 'x...x...x...x...' } },
    sec: {
      // 1. the whole song once, sweetly, on a toy music box ...
      M: { chords: 'C C C G C C G C', lead: 'bell', drums: 'off', bass: 0, gtr: 0, arp: 1,
        mel: ['G6 - G6 - A6 - A6 -', 'G6 - G6 - E6 - - -', 'G6 - G6 - E6 - E6 -', 'D6 - - - - - - -',
              'G6 - G6 - A6 - A6 -', 'G6 - G6 - E6 - - -', 'G6 - E6 - D6 - E6 -', 'C6 - - - - - - -'] },
      // 2. ... the bell rings, and it is punk
      V: { chords: 'C C C G C C G C', impact: true,
        mel: ['G5 - G5 - A5 - A5 -', 'G5 - G5 - E5 - - -', 'G5 - G5 - E5 - E5 -', 'D5 - - - - - - -',
              'G5 - G5 - A5 - A5 -', 'G5 - G5 - E5 - - -', 'G5 - E5 - D5 - E5 -', 'C5 - - - - - - -'] },
      C: { chords: 'C Am C G C Am G C', drums: 'punk',
        mel: ['G5 G5 G5 G5 A5 A5 A5 A5', 'G5 G5 G5 G5 E5 - E5 -', 'G5 G5 G5 G5 E5 E5 E5 E5', 'D5 E5 D5 C5 D5 - - -',
              'G5 G5 G5 G5 A5 A5 A5 A5', 'G5 G5 G5 G5 E5 - E5 -', 'G5 G5 E5 E5 D5 D5 E5 E5', 'C5 - G4 - C5 - - -'] },
      // 3. the twist: the same song in a minor key, as metal
      K: { chords: 'Cm Cm Cm G Cm Ab G Cm', drums: 'metal', impact: true,
        mel: ['G5 - G5 - Ab5 - Ab5 -', 'G5 - G5 - Eb5 - - -', 'G5 - G5 - Eb5 - Eb5 -', 'D5 - - - B4 - D5 -',
              'G5 - G5 - Ab5 - Ab5 -', 'G5 - G5 - Eb5 - - -', 'G5 - Eb5 - D5 - Eb5 -', 'C5 - - - - - - -'] },
      K2: { chords: 'Cm Fm Cm G Cm Ab Fm G', drums: 'metal',
        mel: ['C5 Eb5 G5 C6 G5 Eb5 G5 C6', 'F5 Ab5 C6 F6 C6 Ab5 C6 F5', 'Eb5 G5 C6 Eb6 C6 G5 Eb5 G5', 'D5 G5 B5 D6 B5 G5 F5 D5',
              'G5 - G5 - Ab5 - Ab5 -', 'G5 - G5 - Eb5 - - -', 'F5 - Ab5 - G5 - F5 -', 'D5 - B4 - G4 - - -'] },
      H: { chords: 'Cm Ab Fm G Cm Ab Fm G', drums: 'half', gtr: 0,
        mel: ['G5 - - - - - - -', 'Ab5 - - - Eb5 - - -', 'F5 - - - Ab5 - - -', 'G5 - - - B5 - - -',
              'C6 - - - - - - -', 'Ab5 - - - C6 - - -', 'F5 - - - Ab5 - - -', 'G5 - - - - - - -'] },
      S: { chords: 'Cm Fm Cm G Cm Ab Fm G', drums: 'metal', impact: true,
        mel: ['C6 Bb5 G5 Eb5 C5 Eb5 G5 Bb5 C6 - - - G5 - Eb5 -', 'C6 Ab5 F5 C5 F5 Ab5 C6 F6 Eb6 - - - C6 - Ab5 -',
              'Eb6 D6 C6 G5 Eb5 G5 C6 D6 Eb6 - - - G6 - - -', 'F6 D6 B5 G5 D5 G5 B5 D6 F6 - - - - - - -',
              'G6 F6 Eb6 C6 G5 C6 Eb6 G6 C7 - - - G6 - Eb6 -', 'Ab6 G6 F6 Eb6 C6 Eb6 F6 Ab6 G6 - - - Eb6 - C6 -',
              'F6 Eb6 D6 C6 Ab5 C6 D6 F6 Ab6 G6 F6 Eb6 D6 C6 B5 G5', 'B5 - - - D6 - - - G6 - - - - - - -'] },
      // 4. one more innocent bell ... then the final drop, back in major and a key higher
      N: { bars: 4, chords: 'C C C G', lead: 'bell', drums: 'off', bass: 0, gtr: 0, arp: 1,
        mel: ['G6 - G6 - A6 - A6 -', 'G6 - G6 - E6 - - -', 'G6 - G6 - E6 - E6 -', 'D6 - - - - - - -'] },
      D: { chords: 'C Am F G C Am G C', drums: 'blast', drop: true,
        mel: ['G5 G5 G5 G5 A5 A5 A5 A5', 'G5 G5 G5 G5 E5 - E5 -', 'G5 G5 G5 G5 E5 E5 E5 E5', 'D5 E5 D5 C5 D5 - - -',
              'G5 G5 G5 G5 A5 A5 A5 A5', 'G5 G5 G5 G5 E5 - E5 -', 'G5 G5 E5 E5 D5 D5 E5 E5', 'C5 - G4 - C5 - - -'] },
      D2: { chords: 'C C C G C C G C', drums: 'punk', drop: true,
        mel: ['G5 - G5 - A5 - A5 -', 'G5 - G5 - E5 - - -', 'G5 - G5 - E5 - E5 -', 'D5 - - - - - - -',
              'G5 - G5 - A5 - A5 -', 'G5 - G5 - E5 - - -', 'G5 - E5 - D5 - E5 -', 'C6 - - - - - - -'] }
    },
    form: 'M V C K K2 H S N B D D2 O', endChord: 'C'
  },
  {
    id: 'twinkle', lift: 1, emoji: '⭐', bpm: 174, color: '#7ce0ff', pump: 0.3, reverb: 0.25,
    name: { en: 'Twinkle Overdrive', ko: '반짝반짝 오버드라이브' }, genre: { en: 'Lullaby → Drum & Bass', ko: '자장가 → 드럼 앤 베이스' },
    credit: 'Twinkle, Twinkle, Little Star (old French tune, public domain) · VALP Town arrangement',
    diffs: ['normal', 'hard', 'insane'],
    inst: { lead: 'supersaw', bass: 'reese', pad: 'strings', arp: 'pluck' }, arpPat: '0121', arpVol: 0.26,
    bassPat: 'x-------x---x---',
    drums: { main: { k: 'x.........x.....', s: '....x.......x...', h: 'x.xgx.xgx.xgx.xg' },
             roll: { k: 'x.........x..x..', s: '....x..g....x...', h: 'xgxgxgxgxgxgxgxg', r: 'x...x...x...x...' },
             blast: { k: 'x.x.x.x.x.x.x.x.', s: '....x..x....x.x.', h: 'xxxxxxxxxxxxxxxx' },
             half: { k: 'x...............', s: '........x.......', h: 'x.x.x.x.x.x.x.x.' } },
    sec: {
      // 1. the whole lullaby, softly ...
      M: { bars: 12, chords: 'C F F G C G C G C F F C', lead: 'bell', drums: 'off', bass: 0, arp: 1,
        mel: ['C6 - C6 - G6 - G6 -', 'A6 - A6 - G6 - - -', 'F6 - F6 - E6 - E6 -', 'D6 - D6 - C6 - - -',
              'G6 - G6 - F6 - F6 -', 'E6 - E6 - D6 - - -', 'G6 - G6 - F6 - F6 -', 'E6 - E6 - D6 - - -',
              'C6 - C6 - G6 - G6 -', 'A6 - A6 - G6 - - -', 'F6 - F6 - E6 - E6 -', 'D6 - D6 - C6 - - -'] },
      // 2. ... then drum & bass
      V: { bars: 12, chords: 'C F F G C G C G C F F C', arp: 1, impact: true,
        mel: ['C5 - C5 - G5 - G5 -', 'A5 - A5 - G5 - - -', 'F5 - F5 - E5 - E5 -', 'D5 - D5 - C5 - - -',
              'G5 - G5 - F5 - F5 -', 'E5 - E5 - D5 - - -', 'G5 - G5 - F5 - F5 -', 'E5 - E5 - D5 - - -',
              'C5 - C5 - G5 - G5 -', 'A5 - A5 - G5 - - -', 'F5 - F5 - E5 - E5 -', 'D5 - D5 - C5 - - -'] },
      C: { chords: 'C F F G C G C G', drums: 'roll', arp: 1,
        mel: ['C5 C6 C5 C6 G5 G6 G5 G6', 'A5 A6 A5 A6 G5 - G6 -', 'F5 F6 F5 F6 E5 E6 E5 E6', 'D5 D6 D5 D6 C5 - C6 -',
              'G5 G6 G5 G6 F5 F6 F5 F6', 'E5 E6 E5 E6 D5 - D6 -', 'G5 G6 G5 G6 F5 F6 F5 F6', 'E5 E6 E5 E6 D5 - - -'] },
      H: { chords: 'Am F C G Am F G G', drums: 'half',
        mel: ['E5 - - - - - - -', 'F5 - - - A5 - - -', 'G5 - - - - - - -', 'D5 - - - G5 - - -',
              'C6 - - - B5 - A5 -', 'A5 - - - C6 - - -', 'B5 - - - D6 - - -', 'G5 - - - - - - -'] },
      S: { chords: 'C F C G Am F G G', drums: 'roll', impact: true,
        mel: ['C5 E5 G5 C6 G5 E5 C5 E5 G5 C6 E6 C6 G5 E5 G5 C6', 'A5 F5 C5 F5 A5 C6 F6 C6 A5 F5 A5 C6 F6 - - -',
              'G5 E5 C5 E5 G5 C6 E6 G6 E6 C6 G5 E5 C6 - - -', 'B5 G5 D5 G5 B5 D6 G6 D6 B5 G5 D6 - G6 - - -',
              'A5 C6 E6 A6 E6 C6 A5 E5 A5 C6 E6 C6 A5 - - -', 'F5 A5 C6 F6 C6 A5 F5 A5 C6 F6 A6 F6 C6 - - -',
              'G5 B5 D6 G6 D6 B5 G5 B5 D6 G6 B6 G6 D6 B5 G5 D5', 'G5 - - - - - - - G6 - - - - - - -'] },
      N: { bars: 4, chords: 'C F F G', lead: 'bell', drums: 'off', bass: 0, arp: 1,
        mel: ['C6 - C6 - G6 - G6 -', 'A6 - A6 - G6 - - -', 'F6 - F6 - E6 - E6 -', 'D6 - D6 - C6 - - -'] },
      // 3. the drop: the whole tune again, chopped in octaves, a key higher
      D: { bars: 12, chords: 'C F F G C G C G C F F C', drums: 'blast', drop: true, arp: 1,
        mel: ['C5 C5 C6 C5 G5 G5 G6 G5', 'A5 A5 A6 A5 G5 - G6 -', 'F5 F5 F6 F5 E5 E5 E6 E5', 'D5 D5 D6 D5 C5 - C6 -',
              'G5 G5 G6 G5 F5 F5 F6 F5', 'E5 E5 E6 E5 D5 - D6 -', 'G5 G5 G6 G5 F5 F5 F6 F5', 'E5 E5 E6 E5 D5 - D6 -',
              'C5 C5 C6 C5 G5 G5 G6 G5', 'A5 A5 A6 A5 G5 - G6 -', 'F5 F5 F6 F5 E5 E5 E6 E5', 'D5 D5 D6 D5 C6 - - -'] },
      D2: { bars: 12, chords: 'C F F G C G C G C F F C', drums: 'roll', drop: true, arp: 1,
        mel: ['C6 - C6 - G6 - G6 -', 'A6 - A6 - G6 - - -', 'F6 - F6 - E6 - E6 -', 'D6 - D6 - C6 - - -',
              'G6 - G6 - F6 - F6 -', 'E6 - E6 - D6 - - -', 'G6 - G6 - F6 - F6 -', 'E6 - E6 - D6 - - -',
              'C6 - C6 - G6 - G6 -', 'A6 - A6 - G6 - - -', 'F6 - F6 - E6 - E6 -', 'D6 - D6 - C6 - - -'] }
    },
    form: 'M B V C H S N B D D2 O', endChord: 'C'
  },
  {
    id: 'jingle', lift: 1, emoji: '🛷', bpm: 190, color: '#ff3b3b', reverb: 0.16, padVol: 0.6, leadVol: 1.15,
    name: { en: 'Jingle Bells Metal Sleigh', ko: '징글벨 메탈 썰매' }, genre: { en: 'Church organ → Speed Metal', ko: '교회 오르간 → 스피드 메탈' },
    credit: 'Jingle Bells by James Lord Pierpont, 1857 (public domain) · VALP Town arrangement',
    diffs: ['normal', 'hard', 'insane'],
    inst: { lead: 'guitar', bass: 'rock', pad: 'strings', arp: 'bell' }, arpPat: '0120', arpRate: 2, arpVol: 0.3,
    bassPat: 'x.x.x.x.x.x.x.x.', gtrPat: 'x.xxx.xxx.xxx.x.',
    drums: { main: { k: 'x.......x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
             sleigh: { h: 'xgxgxgxgxgxgxgxg' },
             metal: { k: 'x.x.x.x.x.x.x.x.', s: '....x.......x...', r: 'x.x.x.x.x.x.x.x.' },
             half: { k: 'x.........x.....', s: '........x.......', h: 'x...x...x...x...' } },
    sec: {
      // 1. a church organ and sleigh bells play the verse ...
      P: { bars: 16, chords: 'C C C F F G G C C C C F F G G7 C', lead: 'organ', drums: 'sleigh', bass: 0, gtr: 0, arp: 1,
        mel: ['G4 - E5 - D5 - C5 -', 'G4 - - - - - G4 G4', 'G4 - E5 - D5 - C5 -', 'A4 - - - - - - -',
              'A4 - F5 - E5 - D5 -', 'B4 - - - - - - -', 'G5 - G5 - F5 - D5 -', 'E5 - - - - - - -',
              'G4 - E5 - D5 - C5 -', 'G4 - - - - - - -', 'G4 - E5 - D5 - C5 -', 'A4 - - - - - A4 -',
              'A4 - F5 - E5 - D5 -', 'G5 - G5 - G5 - G5 -', 'A5 - G5 - F5 - D5 -', 'C5 - - - G5 - - -'] },
      // 2. ... and the chorus is speed metal
      C: { bars: 16, chords: 'C C C C F C D7 G C C C C F C G C', drums: 'metal', impact: true,
        mel: ['E5 - E5 - E5 - - -', 'E5 - E5 - E5 - - -', 'E5 - G5 - C5 - D5 -', 'E5 - - - - - - -',
              'F5 - F5 - F5 - F5 -', 'F5 - E5 - E5 - E5 E5', 'E5 - D5 - D5 - E5 -', 'D5 - - - G5 - - -',
              'E5 - E5 - E5 - - -', 'E5 - E5 - E5 - - -', 'E5 - G5 - C5 - D5 -', 'E5 - - - - - - -',
              'F5 - F5 - F5 - F5 -', 'F5 - E5 - E5 - E5 E5', 'G5 - G5 - F5 - D5 -', 'C5 - - - - - - -'] },
      V: { bars: 16, chords: 'C C C F F G G C C C C F F G G7 C', drums: 'main',
        mel: ['G4 - E5 - D5 - C5 -', 'G4 - - - - - G4 G4', 'G4 - E5 - D5 - C5 -', 'A4 - - - - - - -',
              'A4 - F5 - E5 - D5 -', 'B4 - - - - - - -', 'G5 - G5 - F5 - D5 -', 'E5 - - - - - - -',
              'G4 - E5 - D5 - C5 -', 'G4 - - - - - - -', 'G4 - E5 - D5 - C5 -', 'A4 - - - - - A4 -',
              'A4 - F5 - E5 - D5 -', 'G5 - G5 - G5 - G5 -', 'A5 - G5 - F5 - D5 -', 'C5 - - - G5 - - -'] },
      // 3. the twist: a spooky minor-key chorus, half time
      K: { bars: 16, chords: 'Cm Cm Cm Cm Fm Cm Ab G Cm Cm Cm Cm Fm Cm G Cm', drums: 'half', gtr: 0,
        mel: ['Eb5 - Eb5 - Eb5 - - -', 'Eb5 - Eb5 - Eb5 - - -', 'Eb5 - G5 - C5 - D5 -', 'Eb5 - - - - - - -',
              'F5 - F5 - F5 - F5 -', 'F5 - Eb5 - Eb5 - Eb5 Eb5', 'Eb5 - D5 - D5 - Eb5 -', 'D5 - - - G5 - - -',
              'Eb5 - Eb5 - Eb5 - - -', 'Eb5 - Eb5 - Eb5 - - -', 'Eb5 - G5 - C5 - D5 -', 'Eb5 - - - - - - -',
              'F5 - F5 - F5 - F5 -', 'F5 - Eb5 - Eb5 - Eb5 Eb5', 'G5 - G5 - F5 - D5 -', 'C5 - - - - - - -'] },
      S: { chords: 'C F G C Am F G G', drums: 'metal', impact: true,
        mel: ['E5 F5 G5 C6 E6 D6 C6 G5 E5 G5 C6 E6 G6 - - -', 'F6 E6 C6 A5 F5 A5 C6 F6 A6 - - - F6 - C6 -',
              'G6 F6 D6 B5 G5 B5 D6 F6 G6 - - - D6 - B5 -', 'C6 E6 G6 E6 C6 G5 E5 G5 C6 - - - - - - -',
              'A5 C6 E6 A6 E6 C6 A5 E5 A5 C6 E6 C6 A5 - - -', 'F5 A5 C6 F6 C6 A5 F5 A5 C6 F6 A6 F6 C6 - - -',
              'G5 B5 D6 G6 D6 B5 G5 B5 D6 G6 B6 G6 D6 B5 G5 D5', 'G5 - - - - - - - G6 - - - - - - -'] },
      D: { bars: 16, chords: 'C C C C F C D7 G C C C C F C G C', drums: 'metal', drop: true,
        mel: ['E5 - E5 - E5 - - -', 'E5 - E5 - E5 - - -', 'E5 - G5 - C5 - D5 -', 'E5 - - - - - - -',
              'F5 - F5 - F5 - F5 -', 'F5 - E5 - E5 - E5 E5', 'E5 - D5 - D5 - E5 -', 'D5 - - - G5 - - -',
              'E5 - E5 - E5 - - -', 'E5 - E5 - E5 - - -', 'E5 - G5 - C5 - D5 -', 'E5 - - - - - - -',
              'F5 - F5 - F5 - F5 -', 'F5 - E5 - E5 - E5 E5', 'G5 - G5 - F5 - D5 -', 'C6 - - - - - - -'] }
    },
    form: 'P B C V K S B D O', endChord: 'C'
  },
  {
    id: 'epic', lift: 1, emoji: '👑', bpm: 150, color: '#ffd36b', reverb: 0.4,
    name: { en: 'Rise of the Frog King', ko: '개구리 왕의 진격' }, genre: { en: 'Epic Orchestra', ko: '웅장한 오케스트라' },
    inst: { lead: 'horn', bass: 'sub', pad: 'choir', arp: 'stacc' }, arpPat: '0120', arpRate: 4, arpVol: 0.5, padVol: 1.2, bassVol: 0.9,
    bassPat: 'x.x.x.x.x.x.x.x.',
    drums: { main: { t: 'x.....x...x.....', s: '....x.......x...' },
             taiko: { t: 'x..x..x.x.x..x..' },
             march: { t: 'x.....x...x.....', s: '..x.x..xx.x...x.', h: '....x.......x...' },
             epic: { k: 'x.......x.x.....', t: 'x..x..x...x..x..', s: '....x.......x...', c: '....x.......x...', r: 'x.x.x.x.x.x.x.x.' },
             war: { k: 'x.x.x.x.x.x.x.x.', t: 'x..x..x.x..x..x.', s: '....x.......x...', r: 'x.x.x.x.x.x.x.x.' } },
    sec: {
      I: { chords: 'Dm Dm Bb Bb Dm Dm C A', drums: 'taiko', arp: 1, bass: 1 },
      V: { chords: 'Dm Dm Bb Bb F F C A', drums: 'march', arp: 1,
        mel: ['D5 - - - A4 - D5 -', 'F5 - - - E5 - D5 -', 'D5 - - - F5 - Bb5 -', 'A5 - - - - - - -',
              'A5 - - - C6 - A5 -', 'F5 - - - G5 - A5 -', 'G5 - - - E5 - C5 -', 'E5 - - - - - C#5 -'] },
      C: { chords: 'Dm Bb F C Dm Bb Gm A', drums: 'epic', arp: 1,
        mel: ['D6 - - - A5 - - -', 'Bb5 - - - D6 - F6 -', 'F6 - - - E6 - C6 -', 'C6 - - - - - - -',
              'D6 - - - F6 - A6 -', 'G6 - - - F6 - D6 -', 'Bb5 - - - D6 - G6 -', 'E6 - - - C#6 - A5 -'] },
      S: { chords: 'Dm C Bb A Dm C Bb A', drums: 'war', arp: 1, impact: true,
        mel: ['D5 E5 F5 G5 A5 - D6 -', 'C6 Bb5 A5 G5 E5 - C5 -', 'D5 F5 Bb5 D6 F6 - D6 -', 'C#6 A5 E5 C#5 A4 - - -',
              'D5 E5 F5 G5 A5 - D6 -', 'E6 D6 C6 Bb5 A5 - G5 -', 'F5 G5 A5 Bb5 D6 - F6 -', 'E6 - C#6 - A5 - - -'] },
      H: { chords: 'Bb F Gm Dm Bb F A A', lead: 'flute', drums: 'off', arp: 0,
        mel: ['D5 - - - - - F5 -', 'C5 - - - - - A4 -', 'Bb4 - - - D5 - G5 -', 'F5 - - - - - - -',
              'F5 - - - D5 - Bb4 -', 'C5 - - - F5 - A5 -', 'A5 - - - G5 - E5 -', 'C#5 - - - - - - -'] },
      D: { chords: 'Dm Bb F C Dm Bb Gm A', drums: 'war', drop: true, arp: 1,
        mel: ['D6 - - - A5 - - -', 'Bb5 - - - D6 - F6 -', 'F6 - - - E6 - C6 -', 'C6 - - - - - - -',
              'D6 - - - F6 - A6 -', 'G6 - - - F6 - D6 -', 'Bb5 - - - D6 - G6 -', 'E6 - - - C#6 - A5 -'] },
      D2: { chords: 'Dm C Bb A Dm C Bb A', drums: 'war', drop: true, arp: 1,
        mel: ['D5 E5 F5 G5 A5 - D6 -', 'C6 Bb5 A5 G5 E5 - C5 -', 'D5 F5 Bb5 D6 F6 - D6 -', 'C#6 A5 E5 C#5 A4 - - -',
              'D5 E5 F5 G5 A5 - D6 -', 'E6 D6 C6 Bb5 A5 - G5 -', 'F5 G5 A5 Bb5 D6 - F6 -', 'D6 - - - - - - -'] }
    },
    form: 'I V C S V C H B D D2 O', endChord: 'Dm'
  }
];
