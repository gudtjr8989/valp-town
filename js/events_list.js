// VALP Town - 📅 event list for calendar.html
//
// HOW TO ADD AN EVENT (Harry / R4s): copy one { ... } block below, change it, save, push.
//   when     : start time in KOREA time (KST), 'YYYY-MM-DD HH:MM' (24h). The calendar shows it in every
//              visitor's own local time, plus KST and UTC.
//   minutes  : how long it lasts (optional, default 60)
//   emoji    : one emoji for the card
//   title    : { en: '...', ko: '...' }  (one language is fine too: just write a plain string)
//   where    : (optional) { en, ko } e.g. 'VALP Town square', 'Discord voice', 'In game: State 123'
//   note     : (optional) { en, ko } one or two short lines
//   link     : (optional) a page to open, e.g. 'town.html' or 'quiz.html'
//   repeat   : (optional) 'weekly' = same day + time every week, until 'until' (KST date 'YYYY-MM-DD')
//
// Keep real names, private info and money out of this file: it is public on the website.
window.VALP_EVENTS = [
  {
    when: '2026-12-20 09:00', minutes: 6 * 24 * 60, emoji: '🎄',
    title: { en: 'Christmas tree in VALP Town', ko: '발프타운 크리스마스 트리' },
    where: { en: 'VALP Town square', ko: '발프타운 광장' },
    note: { en: 'Pick up ornaments around town (new ones every 6 hours, 5 a day) and hang them on the big tree below VALP Tower.',
            ko: '마을 곳곳의 오너먼트를 주워서 (6시간마다 새로 나와요, 하루 5개) VALP 타워 아래 큰 트리에 걸어요.' },
    link: 'town.html'
  },
  {
    when: '2026-12-25 00:00', minutes: 24 * 60, emoji: '🎅',
    title: { en: 'Merry Christmas!', ko: '메리 크리스마스!' },
    note: { en: 'Christmas Day in Korea.', ko: '한국 시간 크리스마스 당일.' }
  },
  {
    when: '2027-01-01 00:00', minutes: 30, emoji: '🎆',
    title: { en: 'New Year countdown (Korea)', ko: '새해 카운트다운 (한국)' },
    where: { en: 'VALP Town square', ko: '발프타운 광장' },
    note: { en: 'Happy New Year 2027 from Korea time.', ko: '한국 시간으로 2027년 새해!' },
    link: 'town.html'
  }
];
