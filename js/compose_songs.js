// VALP Town - 🎼 Music Maker example songs (compose.html), 2026-12-21. All original, written for VALP Town.
//
//   A song here is text, turned into grid data by js/compose.js (VALPCompose.fromText):
//     bpm, key (0 = C ... 11 = B), scale (maj | min | pen | blu), lead / bass (sound number), swing (0-60)
//     drums: named 16-step patterns, rows k s h o c = kick, snare, closed hat, open hat, clap ('x' = hit)
//     bars: 8 bars, each [drum pattern name, bass, melody, (second melody line)]
//       bass: 16 chars, '1'-'8' = bass row (scale step from the root, 1 = root), '.' = nothing
//       melody: 16 chars, '0'-'9' 'a' 'b' 'c' = melody row (scale step, 0 = root, 7 = root one octave up), '.' = nothing
//   Bass helper R(pattern, root): 'R' in the pattern becomes the root digit, 'F' its fifth (4 scale steps up).
window.VALPComposeSongs = (() => {
  const R = (p, root, fifth) => p.replace(/R/g, String(root)).replace(/F/g, String(fifth || Math.min(8, root + 4)));
  return [
    {
      id: 'lofi', ico: '🐸', en: 'Frog Pond Lofi', ko: '개구리 연못 로파이', vi: 'Lofi ao ếch',
      sub: { en: 'Slow and cozy', ko: '느리고 포근하게', vi: 'Chậm và ấm áp' },
      bpm: 80, key: 5, scale: 'maj', lead: 3, bass: 0, swing: 35,
      drums: {
        A: { k: 'x......x..x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
        B: { k: 'x......x..x.....', s: '....x.......x..x', h: 'x.x.x.x.x.x.xxx.', o: '..............x.' }
      },
      bars: [
        ['A', R('R.....R.R.......', 1), '4...2...0...2.4.', '2...............'],
        ['A', R('R.....R.R.......', 6), '5...7...5...4...', '7...............'],
        ['A', R('R.....R.R.......', 4), '3...5...7.5.3...', '5...............'],
        ['B', R('R.....R.R...R...', 5), '4...6...8.......', '6...............'],
        ['A', R('R.....R.R.......', 1), '7...9...7...4...', '9...............'],
        ['A', R('R.....R.R.......', 6), '9.7.5...7...9...', 'c...............'],
        ['A', R('R.....R.R.......', 4), 'a...9...7...5...', '7...............'],
        ['B', R('R.....R.R...R...', 5), '4...6...8...7...', '8...............']
      ]
    },
    {
      id: 'march', ico: '🏘️', en: 'Town March', ko: '마을 행진곡', vi: 'Hành khúc thị trấn',
      sub: { en: 'Bright and bouncy', ko: '밝고 통통 튀게', vi: 'Tươi vui nhún nhảy' },
      bpm: 116, key: 0, scale: 'maj', lead: 0, bass: 1, swing: 0,
      drums: {
        A: { k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.' },
        E: { k: 'x...x...x...x...', s: '....x...x.x.xxxx', h: '..x...x...x.....', c: '............x...' }
      },
      bars: [
        ['A', R('R...F...R...F...', 1, 5), '0.0.2.4.7...4...'],
        ['A', R('R...F...R...F...', 1, 5), '9.7.4.2.4.......'],
        ['A', R('R...F...R...F...', 4, 8), '3.3.5.7.a...7...'],
        ['E', R('R...F...R...F...', 5, 2), '8.6.4.6.8.......'],
        ['A', R('R...F...R...F...', 1, 5), '7.7.9.b.c...b...', '4.4.7.9.9...9...'],
        ['A', R('R...F...R...F...', 4, 8), 'a.9.7.5.3...5...'],
        ['A', R('R...F...R...F...', 5, 2), '4.4.6.8.b...8...'],
        ['E', R('R...R...R.......', 1), '7...4...0.......', '9...2...........']
      ]
    },
    {
      id: 'snow', ico: '❄️', en: 'Snow Night', ko: '눈 오는 밤', vi: 'Đêm tuyết',
      sub: { en: 'Quiet, a little sad', ko: '조용하고 살짝 슬프게', vi: 'Yên tĩnh, hơi buồn' },
      bpm: 88, key: 9, scale: 'min', lead: 1, bass: 0, swing: 15,
      drums: {
        A: { k: 'x.........x.....', s: '....x.......x...', h: 'x...x...x...x...', o: '..............x.' },
        B: { k: 'x.........x.....', s: '....x.......x.x.', h: 'x...x...x...x...' }
      },
      bars: [
        ['A', R('R.......R.......', 1), '4.....2.4...7...'],
        ['A', R('R.......R.......', 6), '7.....5.4...2...'],
        ['A', R('R.......R.......', 3), '6.....4.2...4...'],
        ['B', R('R.......R...R...', 7), '6...8...a.....8.'],
        ['A', R('R.......R.......', 1), '9.....7.9...b...', '4...............'],
        ['A', R('R.......R.......', 6), 'c...b...9...7...', '5...............'],
        ['A', R('R.......R.......', 3), '9...7...6...4...', '2...............'],
        ['B', R('R.......R...R...', 7), '6.....8.....7...', '8...........4...']
      ]
    },
    {
      id: 'boss', ico: '👹', en: 'Frank Attacks!', ko: '프랭크의 습격!', vi: 'Frank tấn công!',
      sub: { en: 'Fast boss battle', ko: '빠른 보스전', vi: 'Đánh trùm thật nhanh' },
      bpm: 150, key: 2, scale: 'min', lead: 2, bass: 2, swing: 0,
      drums: {
        A: { k: 'x..x..x.x..x..x.', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', c: '....x.......x...' },
        F: { k: 'x..x..x.x..x..x.', s: '....x.......xxxx', h: 'x.x.x.x.x.x.....', o: '..............x.', c: '....x...........' }
      },
      bars: [
        ['A', R('R.R.RR.RR.R.RR.R', 1), '7.7.7.6.7...4...'],
        ['A', R('R.R.RR.RR.R.RR.R', 1), '7.7.7.8.9...7...'],
        ['A', R('R.R.RR.RR.R.RR.R', 6), 'c.b.9.7.9...5...'],
        ['F', R('R.R.RR.RR.R.RR.R', 7), 'a.9.8.6.8...6...'],
        ['A', R('R.R.RR.RR.R.RR.R', 1), '0.2.4.7.4.2.0.2.'],
        ['A', R('R.R.RR.RR.R.RR.R', 1), '4.7.9.b.9.7.4.7.'],
        ['A', R('R.R.RR.RR.R.RR.R', 6), 'c...c.b.9...7...', '9...9.7.5...4...'],
        ['F', R('R.R.RR.RR.R.RR.R', 5), '4...6...8...b...', '1...4...6...8...']
      ]
    },
    {
      id: 'hop', ico: '🐰', en: 'Happy Hop', ko: '깡총깡총 신나게', vi: 'Nhảy vui vẻ',
      sub: { en: 'Every note sounds good', ko: '어떤 음을 넣어도 잘 어울려요', vi: 'Nốt nào cũng hay' },
      bpm: 128, key: 7, scale: 'pen', lead: 4, bass: 1, swing: 0,
      drums: {
        A: { k: 'x...x...x...x...', h: '..x...x...x...x.', c: '....x.......x...' },
        B: { k: 'x...x...x...x.x.', h: '..x...x...x...x.', o: '..............x.', c: '....x.......x.x.' }
      },
      bars: [
        ['A', R('R.R...R.R.R...R.', 1), '5.7.8.7.5...3...'],
        ['A', R('R.R...R.R.R...R.', 5), '4.5.7...4...3...'],
        ['A', R('R.R...R.R.R...R.', 2), '6.5.3.1.3...6...'],
        ['B', R('R.R...R.R.R...R.', 4), '8...7...6...3...'],
        ['A', R('R.R...R.R.R...R.', 1), '5.7.8.a.8.7.5.7.'],
        ['A', R('R.R...R.R.R...R.', 5), '9...8.7.4...5...'],
        ['A', R('R.R...R.R.R...R.', 2), '6.8.9.8.6...3...'],
        ['B', R('R...R...R.......', 1), '5...3...5.......', '7...5...0.......']
      ]
    }
  ];
})();
