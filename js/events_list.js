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
//   room     : (optional) the host's room link made in host.html, e.g. 'quiz.html?room=ABCD'.
//              The town banner's [Join ▶] button opens it when the event starts (else 'link', else the calendar).
//   soonHours: (optional) how many hours before the start the town banner appears (default 3)
//   banner   : (optional) false = no banner in town for this event
//
// Keep real names, private info and money out of this file: it is public on the website.
window.VALP_EVENTS = [
  {
    when: '2026-12-20 09:00', minutes: 6 * 24 * 60, emoji: '🎄',
    title: { en: 'Christmas tree in VALP Town', ko: '발프타운 크리스마스 트리', vi: 'Cây thông Noel ở VALP Town' },
    where: { en: 'VALP Town square', ko: '발프타운 광장', vi: 'Quảng trường VALP Town' },
    note: { en: 'Pick up ornaments around town (new ones every 6 hours, 5 a day) and hang them on the big tree below VALP Tower.',
            ko: '마을 곳곳의 오너먼트를 주워서 (6시간마다 새로 나와요, 하루 5개) VALP 타워 아래 큰 트리에 걸어요.',
            vi: 'Nhặt đồ trang trí quanh thị trấn (6 tiếng có đợt mới, 5 cái mỗi ngày) và treo lên cây thông lớn dưới Tháp VALP.' },
    link: 'town.html'
  },
  {
    when: '2026-12-14 09:00', minutes: 7 * 24 * 60, emoji: '🎣', repeat: 'weekly',
    title: { en: 'Weekly Fishing Derby', ko: '주간 낚시 대회', vi: 'Giải câu cá hằng tuần' },
    where: { en: 'Fishing pond', ko: '낚시터', vi: 'Hồ câu cá' },
    note: { en: 'Catch the biggest single fish of the week! The board resets every Monday 09:00 Korea. Visitors can join too.',
            ko: '이번 주에 가장 큰 물고기 한 마리를 잡으면 우승! 매주 월요일 오전 9시에 새로 시작해요. 방문자도 참가 가능.',
            vi: 'Câu con cá lớn nhất tuần! Bảng xếp hạng làm mới mỗi thứ Hai 09:00 giờ Hàn Quốc. Khách cũng tham gia được.' },
    link: 'fishing.html'
  },
  {
    when: '2026-12-25 00:00', minutes: 24 * 60, emoji: '🎅',
    title: { en: 'Merry Christmas!', ko: '메리 크리스마스!', vi: 'Giáng sinh vui vẻ!' },
    note: { en: 'Christmas Day in Korea.', ko: '한국 시간 크리스마스 당일.', vi: 'Ngày Giáng sinh theo giờ Hàn Quốc.' }
  },
  {
    when: '2027-01-01 00:00', minutes: 30, emoji: '🎆',
    title: { en: 'New Year countdown (Korea)', ko: '새해 카운트다운 (한국)', vi: 'Đếm ngược năm mới (giờ Hàn Quốc)' },
    where: { en: 'VALP Town square', ko: '발프타운 광장', vi: 'Quảng trường VALP Town' },
    note: { en: 'Happy New Year 2027 from Korea time.', ko: '한국 시간으로 2027년 새해!', vi: 'Chúc mừng năm mới 2027 theo giờ Hàn Quốc!' },
    link: 'town.html', banner: false   // town_newyear.js already shows its own countdown in town
  }
];
