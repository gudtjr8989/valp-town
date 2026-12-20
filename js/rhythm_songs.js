// VALP Town - Rhythm Tap: real songs (2026-12-20)
//   These songs are NOT copied into the game. Each one plays in YouTube's own player, visible on the stage,
//   and the notes follow the video's clock. The creators keep their views, and the credit + link are always shown.
//
//   Add a song:   { id, yt: '<the 11 letters after watch?v=>', emoji, title: { ko, en }, artist, credit, grid, charts }
//     grid:   the beat of the song { bpm, off (seconds of the first beat), start (seconds where notes begin) } or null.
//             With a grid the game can make "Auto" charts by itself.
//     charts: official charts made by a person listening to the song: { easy|normal|hard: { k: 4|5, n: [[ms, lane], ...] } }
//             Make one in the game with "🎙 Make a chart", press "📋 Copy chart code" and paste it here (or send it to Claude).
window.VALP_RHYTHM_YT = [
  {
    id: 'jeogi', yt: 'jvkstwLRWps', emoji: '🌅',
    title: { ko: '저기, 안녕', en: 'Jeogi, Annyeong (Hey, Hello)' },
    artist: "정원's",
    enabled: false,   // switch on only after the creator says yes
    grid: null,
    charts: {}
  },
  { id: 'tteonal', yt: 'mEJ57t570rg', emoji: '🚪', title: { ko: '떠날 수가 없나요', en: 'Tteonal Suga Eomnayo' }, artist: "정원's", enabled: false, grid: null, charts: {} },
  { id: 'ijeya', yt: 'LBWLE6SnjCk', emoji: '💛', title: { ko: '이제야, 알겠어', en: 'Ijeya, Algesseo' }, artist: 'Yellow Note', enabled: false, grid: null, charts: {} }
];
