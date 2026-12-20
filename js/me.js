// VALP Town - 🏅 My Badges / 내 배지 (2026-12-20)
//   30 badges earned from the records the games already keep on THIS device (localStorage).
//   Guests: device only. Members (after supabase/badges.sql): js/me_sync.js merges with the account so phone and PC match;
//   it may ADD a missing/better valp_best_* record from the account, never lowers one. Other games' keys are only read.
//   Own keys:
//     valp_me_seen   JSON list of badge ids already shown as earned (so new ones get a "NEW" sparkle once)
//     valp_best_me   "🏅 12/30" for the Arcade card
//   Records read (written by each game): valp_best_<game>, valp_arcade_recent, valp_word_stats, valp_fortune,
//   valp_four_stats, valp_best_omok, valp_fish_dex, valp_volley_rec, valp_memory_records, valp_kart_wins,
//   valp_redlight_wins, valp_match_level, valp_defense_stars, valp_fruck_<name>, valp_imposter_caught, ...
(() => {
  const T = (k, v) => VALPLang.t(k, v);
  const $ = id => document.getElementById(id);
  const ko = () => VALPLang.get() === 'ko';

  // Tiếng Việt (vi) texts (2026-12-20); a key missing here falls back to English
  VALPLang.add({ vi: {
      'me.back': '⬅ Làng', 'me.title': '🏅 Huy Hiệu Của Tôi',
      'me.sub': 'Huy hiệu đến từ kỷ lục trò chơi của bạn.',
      'me.all': 'Tất cả', 'me.got': 'Đã có', 'me.todo': 'Chưa có',
      'me.count': '{n} / {t} huy hiệu', 'me.new': 'MỚI',
      'me.toast': '🎉 {n} huy hiệu mới!',
      'me.howTitle': 'Cách nhận', 'me.progress': 'Tiến độ', 'me.earned': '✅ Đã nhận!',
      'me.go': '▶ Chơi {g}', 'me.close': 'Đóng',
      'me.tier1': 'Đồng', 'me.tier2': 'Bạc', 'me.tier3': 'Vàng',
      'me.empty': 'Chưa có gì. Đi chơi một trò nào!',
      'me.device': '💡 Kỷ lục chỉ lưu trên thiết bị này. Điện thoại khác sẽ bắt đầu từ số 0.',
      'me.next': 'Sắp được rồi: {b}',
      'me.syncGuest': '💡 Kỷ lục chỉ lưu trên thiết bị này. Đăng nhập để lưu huy hiệu và kỷ lục vào tài khoản, xem chung trên điện thoại và máy tính.',
      'me.syncWait': '☁️ Đang khớp với tài khoản…',
      'me.syncOk': '☁️ Đã lưu vào tài khoản. Điện thoại và máy tính dùng chung kỷ lục tốt nhất.',
      'me.syncMissing': '💡 Lưu vào tài khoản sắp có. Hiện chỉ hiện kỷ lục trên thiết bị này.',
      'me.syncOff': '💡 Ngoại tuyến: đang hiện kỷ lục trên thiết bị này{c}.', 'me.syncCache': ' và bản lưu tài khoản gần nhất',
      'me.recs': '🏆 Kỷ lục tốt nhất', 'me.recsNone': 'Chưa có kỷ lục.', 'me.fromAcct': '☁️ từ thiết bị khác'
    } });
  VALPLang.add({
    en: {
      'me.back': '⬅ Town', 'me.title': '🏅 My Badges',
      'me.sub': 'Badges come from your game records.',
      'me.all': 'All', 'me.got': 'Earned', 'me.todo': 'Not yet',
      'me.count': '{n} / {t} badges', 'me.new': 'NEW',
      'me.toast': '🎉 {n} new badge(s)!',
      'me.howTitle': 'How to get it', 'me.progress': 'Progress', 'me.earned': '✅ Earned!',
      'me.go': '▶ Play {g}', 'me.close': 'Close',
      'me.tier1': 'Bronze', 'me.tier2': 'Silver', 'me.tier3': 'Gold',
      'me.empty': 'Nothing here yet. Go play a game!',
      'me.device': '💡 Records live on this device only. A different phone starts from zero.',
      'me.next': 'Almost there: {b}',
      'me.syncGuest': '💡 Records live on this device only. Log in to save badges and best records to your account and see them on phone and PC.',
      'me.syncWait': '☁️ Matching with your account…',
      'me.syncOk': '☁️ Saved to your account. Phone and PC share the best records.',
      'me.syncMissing': '💡 Account saving is coming soon. Showing this device\'s records for now.',
      'me.syncOff': '💡 Offline: showing this device\'s records{c}.', 'me.syncCache': ' and your last account copy',
      'me.recs': '🏆 My best records', 'me.recsNone': 'No records yet.', 'me.fromAcct': '☁️ from another device'
    },
    ko: {
      'me.back': '⬅ 마을', 'me.title': '🏅 내 배지',
      'me.sub': '게임 기록으로 배지를 받아요.',
      'me.all': '전체', 'me.got': '받음', 'me.todo': '아직',
      'me.count': '배지 {n} / {t}개', 'me.new': 'NEW',
      'me.toast': '🎉 새 배지 {n}개!',
      'me.howTitle': '받는 방법', 'me.progress': '진행', 'me.earned': '✅ 받았어요!',
      'me.go': '▶ {g} 하러 가기', 'me.close': '닫기',
      'me.tier1': '동', 'me.tier2': '은', 'me.tier3': '금',
      'me.empty': '아직 없어요. 게임하러 가요!',
      'me.device': '💡 기록은 이 기기에만 있어요. 다른 휴대폰에서는 처음부터예요.',
      'me.next': '거의 다 왔어요: {b}',
      'me.syncGuest': '💡 기록은 이 기기에만 있어요. 로그인하면 배지와 최고 기록이 계정에 저장돼서 휴대폰과 PC에서 같이 보여요.',
      'me.syncWait': '☁️ 계정과 맞추는 중…',
      'me.syncOk': '☁️ 계정에 저장됨. 휴대폰과 PC의 가장 좋은 기록을 합쳐서 보여줘요.',
      'me.syncMissing': '💡 계정 저장은 곧 열려요. 지금은 이 기기 기록만 보여요.',
      'me.syncOff': '💡 오프라인: 이 기기 기록{c}만 보여요.', 'me.syncCache': '과 마지막 계정 기록',
      'me.recs': '🏆 내 최고 기록', 'me.recsNone': '아직 기록이 없어요.', 'me.fromAcct': '☁️ 다른 기기 기록'
    }
  });

  // ---------- reading other games' records (never writing them) ----------
  const raw = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const json = (k, def) => { try { const v = JSON.parse(raw(k)); return v == null ? def : v; } catch (e) { return def; } };
  // first number in a saved value: "📖 7/19" -> 7, "195ms" -> 195, "Lv 12" -> 12, "41.2s" -> 41.2
  const num = k => { const m = String(raw(k) || '').match(/\d+(\.\d+)?/); return m ? +m[0] : 0; };
  const keys = () => { const out = []; try { for (let i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } catch (e) { /* ignore */ } return out; };

  function gamesWithRecord() {   // how many different games have a best record on this device
    return keys().filter(k => /^valp_best_[a-z]+$/.test(k) && k !== 'valp_best_me')
      .filter(k => { const v = String(raw(k) || '').trim(); return v && v !== '0' && v !== 'null' && v !== '{}'; }).length;
  }
  function fruckMax() {   // Fruckdoku saves per name: valp_fruck_<name> = { max, best }
    let m = 0;
    keys().forEach(k => { if (/^valp_fruck_/.test(k)) { const p = json(k, null); if (p && typeof p === 'object' && +p.max) m = Math.max(m, +p.max); } });
    return m;
  }
  const sumWins = (rec, kinds) => kinds.reduce((a, k) => a + ((rec && rec[k] && (rec[k].w || 0)) || 0), 0);
  const starsSum = k => { const s = json(k, {}); return Object.values(s || {}).reduce((a, b) => a + (+b || 0), 0); };

  // ---------- the 30 badges ----------
  // [id, emoji, tier (1 bronze, 2 silver, 3 gold), page, ko name, en name, ko how, en how, goal, value(), lowerIsBetter]
  const B = [
    ['first', '🕹️', 1, 'arcade.html', '첫 오락실', 'First Coin', '오락실 게임을 1개 해 보기', 'Play any arcade game', 1,
      () => Math.max(json('valp_arcade_recent', []).length, gamesWithRecord())],
    ['five', '🎮', 1, 'arcade.html', '골고루 탐험가', 'Explorer', '서로 다른 게임 5개에서 기록 남기기', 'Set a record in 5 different games', 5, gamesWithRecord],
    ['fifteen', '🌈', 2, 'arcade.html', '만능 주민', 'All-Rounder', '서로 다른 게임 15개에서 기록 남기기', 'Set a record in 15 different games', 15, gamesWithRecord],
    ['twentyfive', '👑', 3, 'arcade.html', '오락실 정복', 'Arcade Master', '서로 다른 게임 25개에서 기록 남기기', 'Set a record in 25 different games', 25, gamesWithRecord],
    ['flies', '🪰', 1, 'flies.html', '파리 사냥꾼', 'Fly Hunter', '파리 잡기에서 30마리 넘게 잡기', 'Catch 30 flies in Fly Catcher', 30, () => num('valp_best_flies')],
    ['jump', '🐸', 2, 'jump.html', '높이뛰기 선수', 'High Jumper', '프럭키 점프에서 100점 넘기', 'Score 100 in Fruckee Jump', 100, () => num('valp_best_jump')],
    ['balloon', '🎈', 2, 'balloon.html', '하늘 여행', 'Sky Trip', '풍선 토끼로 200m 날기', 'Fly 200 m in Balloon Bunny', 200, () => num('valp_best_balloon_m')],
    ['reaction', '⚡', 2, 'reaction.html', '번개손', 'Lightning Hands', '반응속도 평균 300ms보다 빠르게', 'Average faster than 300 ms in Reaction Test', 300,
      () => num('valp_best_reaction'), true],
    ['typing', '⌨️', 2, 'typing.html', '타자왕', 'Speed Typer', '타자 레이스에서 1분에 200타 넘기', 'Type 200 per minute in Typing Race', 200,
      () => { const b = json('valp_best_typing', null); return b && +b.spm || 0; }],
    ['memory', '🃏', 2, 'memory.html', '기억력 대장', 'Memory Boss', '짝맞추기 어려움(15쌍) 깨기', 'Clear Hard (15 pairs) in Match the Pairs', 1,
      () => { const r = json('valp_memory_records', {}); return r && r.hard ? 1 : 0; }],
    ['merge', '🧩', 2, 'merge.html', '합치기 달인', 'Merge Pro', '발프 합치기에서 2,000점 넘기', 'Score 2,000 in VALP Merge', 2000, () => num('valp_best_merge')],
    ['breaker', '🧱', 2, 'breaker.html', '벽돌 부수기', 'Brick Smasher', '타워 브레이커 3단계 깨기', 'Clear stage 3 in Tower Breaker', 3,
      () => { const b = json('valp_best_breaker', null); return b && +b.level || 0; }],
    ['rhythm', '🥁', 3, 'rhythm.html', '리듬 천재', 'Rhythm Star', '리듬 탭에서 900,000점 넘기', 'Score 900,000 in Rhythm Tap', 900000, () => num('valp_best_rhythm')],
    ['word', '🔤', 2, 'word.html', '단어 연속 3일', 'Word Streak', '오늘의 단어 3일 연속 맞히기', 'Solve Word of the Day 3 days in a row', 3,
      () => { const s = json('valp_word_stats', {}); return +s.maxStreak || 0; }],
    ['fortune', '🥠', 1, 'fortune.html', '쿠키 7개', 'Cookie Fan', '포춘쿠키 7번 열기', 'Open 7 fortune cookies', 7, () => { const s = json('valp_fortune', {}); return +s.n || 0; }],
    ['four', '🔴', 2, 'four.html', '개구리 장군', 'Frog General', '개구리 사목에서 10번 이기기', 'Win 10 games of Frog Four', 10,
      () => { const s = json('valp_four_stats', {}); return (+s.w || 0) + (+s.ow || 0); }],
    ['omok', '⚫', 3, 'omok.html', '오목 고수', 'Omok Master', '오목에서 어려움 컴퓨터 이기기', 'Beat the Hard CPU in Omok', 1,
      () => { const r = json('valp_best_omok', {}); return r && r.hard ? +r.hard[0] || 0 : 0; }],
    ['yut', '🎲', 1, 'yut.html', '윷놀이 3승', 'Yut Winner', '윷놀이에서 3번 이기기', 'Win Yut Nori 3 times', 3, () => num('valp_best_yut')],
    ['fishing', '🎣', 2, 'fishing.html', '물고기 박사', 'Fish Expert', '낚시 도감 10칸 채우기', 'Fill 10 entries in the fish book', 10,
      () => { const d = json('valp_fish_dex', {}); return Object.values(d || {}).filter(Boolean).length; }],
    ['volley', '🏐', 3, 'volley.html', '배구 챔피언', 'Volley Champ', '좀비 배구 어려움에서 이기기', 'Beat the zombies on Hard in Zombie Volley', 1,
      () => sumWins(json('valp_volley_rec', {}), ['hard'])],
    ['arena', '🥊', 2, 'fight.html', '도전자', 'Challenger', '아레나 도전 모드에서 3명 이기기', 'Beat 3 fighters in Arena challenge mode', 3, () => num('valp_best_arena')],
    ['raid', '🧟', 3, 'raid.html', '보스 사냥꾼', 'Boss Hunter', '프랭크 레이드에서 S등급(100%) 받기', 'Get an S grade (100%) in Frank Boss Raid', 100, () => num('valp_best_raid')],
    ['defense', '🛡️', 2, 'defense.html', '마을 수비대', 'Town Guard', '발프 디펜스에서 별 6개 모으기', 'Collect 6 stars in VALP Defense', 6, () => starsSum('valp_defense_stars')],
    ['kart', '🏎️', 1, 'kart.html', '카트 우승', 'Kart Winner', '발프 카트에서 1등 하기', 'Finish 1st in VALP Kart', 1, () => num('valp_kart_wins')],
    ['redlight', '🚦', 1, 'redlight.html', '얼음 땡', 'Freeze Master', '무궁화 꽃이 피었습니다 1등 하기', 'Finish 1st in Red Light, Green Light', 1, () => num('valp_redlight_wins')],
    ['match', '🍬', 2, 'match.html', '사탕 왕국', 'Candy Kingdom', '발프 3매치 10레벨까지 가기', 'Reach level 10 in VALP Match 3', 10, () => num('valp_match_level')],
    ['fruckdoku', '🧠', 3, 'fruckdoku.html', '퍼즐 박사', 'Puzzle Doctor', '프럭도쿠 50단계 깨기', 'Clear level 50 in Fruckdoku', 50, fruckMax],
    ['imposter', '🕵️', 1, 'town.html', '탐정', 'Detective', '마을에서 가짜 주민 1명 잡기', 'Catch 1 imposter in town', 1, () => num('valp_imposter_caught')],
    ['mystery', '🔎', 2, 'town.html', '명탐정', 'Master Sleuth', '오늘의 가짜 프러키 찾기 7번 성공', 'Solve the daily fake-Fruckee mystery 7 times', 7, () => num('valp_mystery_solved')],
    ['coop', '🤝', 1, 'arcade.html', '같이 놀자', 'Team Player', '눈싸움이나 연못 지키기 한 판 하기', 'Play Snowball Fight or Guard the Pond', 1,
      () => num('valp_best_snowball') + num('valp_best_pond') > 0 ? 1 : 0],
    ['party', '🎉', 1, 'arcade.html', '파티 손님', 'Party Guest', '퀴즈, 그림 맞히기, 빙고 중 하나에서 점수 받기', 'Score in Quiz, Draw & Guess or Bingo', 1,
      () => num('valp_best_quiz') + num('valp_best_draw') + num('valp_best_bingo') > 0 ? 1 : 0],
    // 🎯 daily quests (js/quests.js): valp_quests_days = days with all 3 quests done
    ['quest1', '🎯', 1, 'town.html', '첫 퀘스트', 'First Quest', '마을 📋에서 오늘의 퀘스트 3개 다 하기', "Finish all 3 of a day's quests (town 📋)", 1, () => num('valp_quests_days')],
    ['quest7', '⭐', 2, 'town.html', '퀘스트 별 7개', 'Quest Star', '퀘스트 별 7개 모으기 (7일)', 'Collect 7 quest stars (7 days)', 7, () => num('valp_quests_days')],
    ['quest30', '🌟', 3, 'town.html', '퀘스트 영웅', 'Quest Hero', '퀘스트 별 30개 모으기', 'Collect 30 quest stars', 30, () => num('valp_quests_days')]
  ].map(([id, ic, tier, page, kn, en, kh, eh, goal, val, low]) => ({ id, ic, tier, page, kn, en, kh, eh, goal, val, low: !!low }));

  const localVal = b => { try { return +b.val() || 0; } catch (e) { return 0; } };
  // v = this device's number, or the account's (js/me_sync.js) when that is better
  function evaluate(b, v) {
    if (b.low) {   // smaller is better (reaction ms): no record yet = 0 progress
      const got = v > 0 && v <= b.goal;
      const p = v > 0 ? Math.min(1, b.goal / v) : 0;
      return { got, p: got ? 1 : p, txt: v > 0 ? `${v}ms → ${b.goal}ms` : '-' };
    }
    const got = v >= b.goal;
    const shown = Math.min(v, b.goal);
    return { got, p: Math.min(1, v / b.goal), txt: `${fmtN(shown)} / ${fmtN(b.goal)}` };
  }
  const fmtN = n => (Math.round(n * 10) / 10).toLocaleString('en-US');
  // Tiếng Việt (vi) badge names / how-to (2026-12-20). A badge missing here shows English.
  const VI = {
    first: ["Đồng xu đầu tiên", "Chơi một trò bất kỳ ở khu trò chơi"],
    five: ["Nhà thám hiểm", "Lập kỷ lục ở 5 trò chơi khác nhau"],
    fifteen: ["Toàn năng", "Lập kỷ lục ở 15 trò chơi khác nhau"],
    twentyfive: ["Bậc thầy trò chơi", "Lập kỷ lục ở 25 trò chơi khác nhau"],
    flies: ["Thợ săn ruồi", "Bắt 30 con ruồi trong Bắt Ruồi"],
    jump: ["Vận động viên nhảy cao", "Đạt 100 điểm trong Fruckee Nhảy"],
    balloon: ["Du hành bầu trời", "Bay 200 m trong Thỏ Bóng Bay"],
    reaction: ["Tay tia chớp", "Trung bình nhanh hơn 300 ms trong Thử Phản Xạ"],
    typing: ["Vua gõ phím", "Gõ 200 phím mỗi phút trong Đua Gõ Phím"],
    memory: ["Trùm trí nhớ", "Hoàn thành mức Khó (15 cặp) trong Lật Hình Tìm Cặp"],
    merge: ["Cao thủ ghép", "Đạt 2,000 điểm trong VALP Gộp"],
    breaker: ["Phá gạch", "Qua màn 3 trong Phá Tháp"],
    rhythm: ["Ngôi sao nhịp điệu", "Đạt 900,000 điểm trong Gõ Theo Nhịp"],
    word: ["Chuỗi từ vựng", "Đoán đúng Từ của ngày 3 ngày liên tiếp"],
    fortune: ["Fan bánh may mắn", "Mở 7 chiếc bánh may mắn"],
    four: ["Tướng quân ếch", "Thắng 10 ván Bốn Chú Ếch"],
    omok: ["Cao thủ Omok", "Thắng máy mức Khó trong Cờ Omok"],
    yut: ["Vua Yut", "Thắng Yut Nori 3 lần"],
    fishing: ["Chuyên gia cá", "Điền 10 ô trong sổ cá"],
    volley: ["Vô địch bóng chuyền", "Thắng zombie ở mức Khó trong Bóng Chuyền Zombie"],
    arena: ["Kẻ thách đấu", "Hạ 3 võ sĩ trong chế độ thách đấu của Đấu Trường"],
    raid: ["Thợ săn trùm", "Đạt hạng S (100%) trong Đánh Boss Frank"],
    defense: ["Vệ binh của làng", "Thu thập 6 ngôi sao trong Phòng Thủ VALP"],
    kart: ["Nhà vô địch kart", "Về nhất trong VALP Kart"],
    redlight: ["Bậc thầy đứng hình", "Về nhất trong Đèn Đỏ, Đèn Xanh"],
    match: ["Vương quốc kẹo", "Đến màn 10 trong VALP Ghép 3"],
    fruckdoku: ["Tiến sĩ giải đố", "Qua màn 50 trong Fruckdoku"],
    imposter: ["Thám tử", "Bắt 1 kẻ giả mạo trong làng"],
    mystery: ["Thám tử lừng danh", "Giải bí ẩn Fruckee giả 7 lần"],
    coop: ["Đồng đội", "Chơi Ném Tuyết hoặc Bảo Vệ Ao một ván"],
    party: ["Khách dự tiệc", "Ghi điểm trong Đố Vui VALP, Vẽ Và Đoán hoặc Bingo"]
  };
  const TITLES_VI = {"flies.html": "Bắt Ruồi", "jump.html": "Fruckee Nhảy", "balloon.html": "Thỏ Bóng Bay", "reaction.html": "Thử Phản Xạ", "typing.html": "Đua Gõ Phím", "memory.html": "Lật Hình Tìm Cặp", "merge.html": "VALP Gộp", "breaker.html": "Phá Tháp", "rhythm.html": "Gõ Theo Nhịp", "word.html": "Từ của ngày", "fortune.html": "Vận May Hôm Nay", "four.html": "Bốn Chú Ếch", "omok.html": "Cờ Omok", "yut.html": "Yut Nori", "fishing.html": "Câu Cá", "volley.html": "Bóng Chuyền Zombie", "fight.html": "Đấu Trường", "raid.html": "Đánh Boss Frank", "defense.html": "Phòng Thủ VALP", "kart.html": "VALP Kart", "redlight.html": "Đèn Đỏ, Đèn Xanh", "match.html": "VALP Ghép 3", "fruckdoku.html": "Fruckdoku"};
  const vi = () => VALPLang.get() === 'vi';
  const name = b => ko() ? b.kn : (vi() && VI[b.id]) ? VI[b.id][0] : b.en;
  const how = b => ko() ? b.kh : (vi() && VI[b.id]) ? VI[b.id][1] : b.eh;
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  // ---------- state ----------
  let results = {}, filter = 'all', fresh = new Set();
  let acct = null, syncState = null;   // merged account records (members, after badges.sql) - see js/me_sync.js
  const seen = new Set(json('valp_me_seen', []));
  const localVals = {}, localGot = {};
  function compute() {
    results = {};
    B.forEach(b => {
      const lv = localVal(b);
      localVals[b.id] = lv;
      localGot[b.id] = evaluate(b, lv).got;
      const av = acct && acct.vals ? +acct.vals[b.id] || 0 : 0;
      const accBetter = av > 0 && (lv <= 0 || (b.low ? av < lv : av > lv));   // smaller wins for ms badges
      const v = accBetter ? av : lv;
      const r = evaluate(b, v);
      if (!r.got && acct && acct.earned && acct.earned[b.id]) { r.got = true; r.p = 1; }   // earned on another device: kept
      results[b.id] = r;
    });
    const got = B.filter(b => results[b.id].got);
    fresh = new Set(got.filter(b => !seen.has(b.id)).map(b => b.id));
    try {
      localStorage.setItem('valp_best_me', `🏅 ${got.length}/${B.length}`);
      localStorage.setItem('valp_me_seen', JSON.stringify(got.map(b => b.id)));
    } catch (e) { /* private mode */ }
    return got.length;
  }

  // ---------- drawing ----------
  function paint() {
    const n = B.filter(b => results[b.id].got).length;
    $('count').textContent = T('me.count', { n, t: B.length });
    $('bar').style.width = (n / B.length * 100).toFixed(1) + '%';
    const tiers = [1, 2, 3].map(t => {
      const all = B.filter(b => b.tier === t), g = all.filter(b => results[b.id].got).length;
      return `<span class="tc t${t}">${T('me.tier' + t)} ${g}/${all.length}</span>`;
    });
    $('tiers').innerHTML = tiers.join('');
    // the closest badge not earned yet
    const near = B.filter(b => !results[b.id].got && results[b.id].p > 0).sort((a, b) => results[b.id].p - results[a.id].p)[0];
    $('nextLine').innerHTML = near ? T('me.next', { b: `<b>${near.ic} ${esc(name(near))}</b> (${Math.floor(results[near.id].p * 100)}%)` }) : '';
    paintNote();
    paintRecs();
    document.querySelectorAll('#filters .btn').forEach(x => x.classList.toggle('on', x.dataset.f === filter));
    const list = B.filter(b => filter === 'all' || (filter === 'got') === results[b.id].got);
    $('grid').innerHTML = list.length ? list.map(b => {
      const r = results[b.id];
      return `<button type="button" class="badge t${b.tier} ${r.got ? 'got' : 'lock'} ${fresh.has(b.id) ? 'fresh' : ''}" data-id="${b.id}">`
        + (fresh.has(b.id) ? `<span class="newTag">${T('me.new')}</span>` : '')
        + `<span class="ic">${b.ic}</span>${r.got ? '' : '<span class="lk">🔒</span>'}`
        + `<span class="nm">${esc(name(b))}</span>`
        + (r.got ? '' : `<span class="pb"><i style="width:${(r.p * 100).toFixed(0)}%"></i></span>`)
        + '</button>';
    }).join('') : `<p class="empty">${esc(T('me.empty'))}</p>`;
  }

  // ---------- account sync line + best records list ----------
  function paintNote() {
    const el = $('syncNote'); if (!el) return;
    el.textContent = syncState === 'ok' ? T('me.syncOk') : syncState === 'wait' ? T('me.syncWait')
      : syncState === 'missing' ? T('me.syncMissing')
      : syncState === 'offline' && acct ? T('me.syncOff', { c: T('me.syncCache') })
      : syncState === 'offline' ? T('me.syncOff', { c: '' }) : T('me.syncGuest');
  }
  // names for records the badge list does not cover
  const REC_NAMES = {
    arena: 'fight.html', balloon_m: ['풍선 토끼 (거리 m)', 'Balloon Bunny (m)', 'Thỏ Bóng Bay (m)'],
    reaction_trap: ['반응속도 (함정)', 'Reaction Test (trap)', 'Thử Phản Xạ (bẫy)'],
    blocks: ['블록 퍼즐', 'Block Puzzle'], hop: ['길 건너기', 'Hop Hop'], ski: ['눈썰매 슬로프', 'Snow Slope'],
    bombs: ['붐베리 미로', 'Boom Berry Maze'], cook: ['발프 식당', 'VALP Diner'], stamps: ['출석 도장', 'Daily Stamps'],
    snowball: ['눈싸움', 'Snowball Fight'], pond: ['연못 지키기', 'Guard the Pond'], quiz: ['발프 퀴즈', 'VALP Quiz'],
    draw: ['그림 맞히기', 'Draw & Guess'], bingo: ['빙고 나이트', 'Bingo Night'], scout: ['스카우트 서바이버', 'Scout Survivor']
  };
  function recName(id) {
    const m = REC_NAMES[id];
    if (Array.isArray(m)) return ko() ? m[0] : vi() && m[2] ? m[2] : m[1];
    return pageTitle(typeof m === 'string' ? m : id + '.html').replace(/\.html$/, '');
  }
  function recText(k, s) {
    if (String(s).trim()[0] !== '{') return String(s).slice(0, 24);
    let o = {}; try { o = JSON.parse(s) || {}; } catch (e) { o = {}; }
    if (k === 'valp_best_typing') return `${+o.spm || 0}/min`;
    if (k === 'valp_best_breaker') return `${fmtN(+o.score || 0)}` + (o.level ? ` (Lv ${o.level})` : '');
    if (k === 'valp_best_omok') return `🏆 ${['easy', 'normal', 'hard', 'online'].reduce((a, x) => a + ((o[x] && +o[x][0]) || 0), 0)}`;
    return String(window.VALPMeSync ? VALPMeSync.score(k, s) : '');
  }
  function paintRecs() {
    const el = $('recList'); if (!el || !window.VALPMeSync) return;
    const S = VALPMeSync, loc = S.localRecs(), all = Object.assign({}, acct && acct.recs || {});
    Object.entries(loc).forEach(([k, r]) => { if (!all[k] || S.better(k, r.v, +all[k].v)) all[k] = r; });
    const rows = Object.keys(all).sort().map(k => {
      const r = all[k], other = !loc[k] || S.better(k, +r.v, loc[k].v);
      return `<li><span>${esc(recName(k.slice(10)))}</span><b>${esc(recText(k, r.s))}</b>`
        + (other ? `<small>${esc(T('me.fromAcct'))}</small>` : '') + '</li>';
    });
    el.innerHTML = rows.length ? rows.join('') : `<li class="none">${esc(T('me.recsNone'))}</li>`;
  }

  function openBadge(id) {
    const b = B.find(x => x.id === id); if (!b) return;
    const r = results[b.id];
    const gameName = b.page === 'arcade.html' ? (ko() ? '오락실' : vi() ? 'Khu trò chơi' : 'Arcade') : b.page === 'town.html' ? (ko() ? '마을' : vi() ? 'Làng' : 'Town') : pageTitle(b.page);
    $('detail').dataset.id = id;
    $('dIc').textContent = b.ic;
    $('dIc').className = 'dic t' + b.tier + (r.got ? ' got' : ' lock');
    $('dName').textContent = name(b);
    $('dTier').textContent = T('me.tier' + b.tier);
    $('dTier').className = 'tc t' + b.tier;
    $('dHow').textContent = how(b);
    $('dProg').innerHTML = r.got ? esc(T('me.earned'))
      : `${esc(T('me.progress'))}: <b>${esc(r.txt)}</b><span class="pb big"><i style="width:${(r.p * 100).toFixed(0)}%"></i></span>`;
    $('dGo').href = b.page;
    $('dGo').textContent = T('me.go', { g: gameName });
    $('detail').hidden = false;
    if (window.VALPTouch) VALPTouch.buzz(10);
  }
  // the game's name for the "Play" button, from the hub list names kept here (short)
  const TITLES = {
    'flies.html': ['파리 잡기', 'Fly Catcher'], 'jump.html': ['프럭키 점프', 'Fruckee Jump'], 'balloon.html': ['풍선 토끼', 'Balloon Bunny'],
    'reaction.html': ['반응속도', 'Reaction Test'], 'typing.html': ['타자 레이스', 'Typing Race'], 'memory.html': ['짝맞추기', 'Match the Pairs'],
    'merge.html': ['발프 합치기', 'VALP Merge'], 'breaker.html': ['타워 브레이커', 'Tower Breaker'], 'rhythm.html': ['리듬 탭', 'Rhythm Tap'],
    'word.html': ['오늘의 단어', 'Word of the Day'], 'fortune.html': ['오늘의 운세', "Today's Fortune"], 'four.html': ['개구리 사목', 'Frog Four'],
    'omok.html': ['오목', 'Omok'], 'yut.html': ['윷놀이', 'Yut Nori'], 'fishing.html': ['낚시', 'Fishing'], 'volley.html': ['좀비 배구', 'Zombie Volley'],
    'fight.html': ['아레나', 'Arena'], 'raid.html': ['보스 레이드', 'Boss Raid'], 'defense.html': ['발프 디펜스', 'VALP Defense'],
    'kart.html': ['발프 카트', 'VALP Kart'], 'redlight.html': ['무궁화 꽃', 'Red Light'], 'match.html': ['발프 3매치', 'VALP Match 3'],
    'fruckdoku.html': ['프럭도쿠', 'Fruckdoku']
  };
  const pageTitle = p => vi() && TITLES_VI[p] ? TITLES_VI[p] : TITLES[p] ? TITLES[p][ko() ? 0 : 1] : p;

  // little confetti for new badges
  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const em = ['🎉', '✨', '🏅', '⭐', '🎊'];
    for (let i = 0; i < 18; i++) {
      const s = document.createElement('span');
      s.className = 'spark'; s.textContent = em[i % em.length];
      s.style.left = (10 + Math.random() * 80) + 'vw'; s.style.top = '80vh';
      s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      s.style.setProperty('--dy', (-80 - Math.random() * 160) + 'px');
      s.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg');
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1300);
    }
  }
  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.hidden = false; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
    setTimeout(() => { t.hidden = true; }, 3200);
  }

  // ---------- events ----------
  $('grid').addEventListener('click', e => { const el = e.target.closest('.badge'); if (el) openBadge(el.dataset.id); });
  document.querySelectorAll('#filters .btn').forEach(x => { x.onclick = () => { filter = x.dataset.f; paint(); }; });
  $('detail').addEventListener('click', e => { if (e.target === $('detail') || e.target.closest('[data-close]')) $('detail').hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $('detail').hidden = true; });
  VALPLang.onChange(() => { paint(); if (!$('detail').hidden) openBadge($('detail').dataset.id || ''); });
  window.addEventListener('pageshow', e => { if (e.persisted) { compute(); paint(); } });   // back button from a game

  VALPLang.apply();
  compute();
  paint();
  if (fresh.size) { setTimeout(() => { toast(T('me.toast', { n: fresh.size })); confetti(); }, 350); }

  // members: merge with the account (js/me_sync.js + supabase/badges.sql). This device's records are never lowered.
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  let syncing = false;
  async function runSync() {
    if (!window.VALPMeSync || syncing) return;
    syncing = true;
    if (syncState !== 'ok') { syncState = 'wait'; paintNote(); }
    const vals = {}, earned = {};
    B.forEach(b => { if (localVals[b.id] > 0) vals[b.id] = localVals[b.id]; if (localGot[b.id]) earned[b.id] = today(); });
    const before = new Set(B.filter(b => results[b.id].got).map(b => b.id));
    try {
      const r = await VALPMeSync.sync(vals, earned);
      syncState = r.state; acct = r.acct;
      if (acct) VALPMeSync.writeBack(acct);
    } catch (e) { syncState = 'offline'; }
    syncing = false;
    compute(); paint();
    const added = B.filter(b => results[b.id].got && !before.has(b.id)).length;
    if (added) { toast(T('me.toast', { n: added })); confetti(); }
  }
  runSync();
  window.addEventListener('pageshow', e => { if (e.persisted) runSync(); });
  // for tests: window.VALPMe.list() gives each badge and its result
  window.VALPMe = { list: () => B.map(b => ({ id: b.id, ...results[b.id] })), refresh: () => { compute(); paint(); }, open: openBadge, sync: runSync, state: () => syncState, acct: () => acct };
})();
