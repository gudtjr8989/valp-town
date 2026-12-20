// VALP Quiz Night - the questions. EDIT THIS FILE to change the quiz.
// 발프 퀴즈 문제 파일입니다. 이 파일만 고치면 문제가 바뀝니다.
//
// How to add a question (문제 추가하는 법): copy one { ... } block, paste it, change the words.
//   q : the question  { ko: '한국어', en: 'English' }  (one language only is fine: q: '문제')
//   a : exactly 2 to 4 answers, each { ko, en } or a plain '글'
//   c : which answer is right, counted from 0 (0 = first answer, 1 = second, ...)
//   tag : a small label shown above the question ('VALP', '게임', ...)
// The quiz mixes the order of the answers by itself, so you may always write the right one first.
// No personal information (real names, ages, where people live, phone numbers) in questions, please.
// 문제에 개인정보(실명, 나이, 사는 곳, 연락처)는 넣지 마세요.
window.VALP_QUIZ = {
  title: { ko: '발프 퀴즈', en: 'VALP Quiz' },
  questions: [
    // ---------- VALP & VALP Town ----------
    { tag: 'VALP', q: { ko: 'VALP 연맹이 활동하는 모바일 게임은?', en: 'Which mobile game is the VALP alliance in?' },
      a: [{ ko: '다크 워 서바이벌', en: 'Dark War Survival' }, { ko: '마인크래프트', en: 'Minecraft' }, { ko: '쿠키런', en: 'Cookie Run' }, { ko: '카트라이더', en: 'KartRider' }], c: 0 },
    { tag: 'VALP', q: { ko: '연맹장 캐릭터 "프럭키"는 어떤 동물일까요?', en: 'What animal is the leader\'s character "Fruckee"?' },
      a: [{ ko: '개구리 🐸', en: 'Frog 🐸' }, { ko: '토끼 🐰', en: 'Rabbit 🐰' }, { ko: '오리 🦆', en: 'Duck 🦆' }, { ko: '고양이 🐱', en: 'Cat 🐱' }], c: 0 },
    { tag: 'VALP', q: { ko: '프럭키의 집 앞에만 있는 특별한 것은?', en: 'What special thing is in front of Fruckee\'s home?' },
      a: [{ ko: '작은 연못', en: 'A little pond' }, { ko: '수영장', en: 'A swimming pool' }, { ko: '눈사람', en: 'A snowman' }, { ko: '분수대', en: 'A fountain' }], c: 0 },
    { tag: 'VALP', q: { ko: '호호이아 캐릭터가 언제나 들고 있는 것은?', en: 'What does the Hohoia character always hold?' },
      a: [{ ko: '장미 🌹', en: 'A rose 🌹' }, { ko: '우산 ☂️', en: 'An umbrella ☂️' }, { ko: '마이크 🎤', en: 'A microphone 🎤' }, { ko: '책 📖', en: 'A book 📖' }], c: 0 },
    { tag: 'VALP', q: { ko: '바비 롤리 캐릭터가 늘 들고 다니는 물건은?', en: 'What does the Barbie Loli character always carry?' },
      a: [{ ko: '식칼 🔪', en: 'A cleaver 🔪' }, { ko: '사탕 🍭', en: 'A lollipop 🍭' }, { ko: '거울 🪞', en: 'A mirror 🪞' }, { ko: '풍선 🎈', en: 'A balloon 🎈' }], c: 0 },
    { tag: 'VALP', q: { ko: '소바미소마루 캐릭터는 어떤 동물일까요?', en: 'What animal is the SobaMisoMaru character?' },
      a: [{ ko: '순록 🦌', en: 'Reindeer 🦌' }, { ko: '여우 🦊', en: 'Fox 🦊' }, { ko: '펭귄 🐧', en: 'Penguin 🐧' }, { ko: '다람쥐 🐿️', en: 'Squirrel 🐿️' }], c: 0 },
    { tag: 'VALP', q: { ko: '너겟 캐릭터는 무엇을 닮았을까요?', en: 'What does the nuggets character look like?' },
      a: [{ ko: '너겟 오리', en: 'A nugget duck' }, { ko: '감자튀김', en: 'French fries' }, { ko: '햄버거', en: 'A burger' }, { ko: '치즈 고양이', en: 'A cheese cat' }], c: 0 },
    { tag: 'VALP', q: { ko: '발프타운 보스 레이드에 나오는 보스의 이름은?', en: 'What is the name of the boss in the VALP Town Boss Raid?' },
      a: [{ ko: '프랭크', en: 'Frank' }, { ko: '드라큘라', en: 'Dracula' }, { ko: '킹콩', en: 'King Kong' }, { ko: '좀비킹', en: 'Zombie King' }], c: 0 },
    { tag: 'VALP', q: { ko: '발프타운 배구 게임의 이름은 "○○ 배구"! ○○에 들어갈 말은?', en: 'VALP Town\'s volleyball game is called "___ Volley". What goes in the blank?' },
      a: [{ ko: '좀비', en: 'Zombie' }, { ko: '로봇', en: 'Robot' }, { ko: '외계인', en: 'Alien' }, { ko: '공룡', en: 'Dino' }], c: 0 },
    { tag: 'VALP', q: { ko: '"프럭도쿠"는 어떤 퍼즐을 바탕으로 한 게임일까요?', en: '"Fruckdoku" is based on which kind of puzzle?' },
      a: [{ ko: '스도쿠 (숫자 퍼즐)', en: 'Sudoku (number puzzle)' }, { ko: '십자말풀이', en: 'Crossword' }, { ko: '미로 찾기', en: 'Maze' }, { ko: '직소 퍼즐', en: 'Jigsaw puzzle' }], c: 0 },
    { tag: 'VALP', q: { ko: '연맹 직급에서 보통 "연맹장"을 뜻하는 것은?', en: 'In alliance ranks, which one usually means the alliance leader?' },
      a: ['R5', 'R4', 'R3', 'R1'], c: 0 },

    // ---------- 게임 상식 / game knowledge ----------
    { tag: { ko: '게임', en: 'Games' }, q: { ko: '게임 채팅에서 "GG"는 무슨 뜻일까요?', en: 'In game chat, what does "GG" mean?' },
      a: ['Good Game', 'Go Go', 'Great Gold', 'Give Gift'], c: 0 },
    { tag: { ko: '게임', en: 'Games' }, q: { ko: '"AFK"는 무슨 뜻일까요?', en: 'What does "AFK" mean?' },
      a: [{ ko: '자리 비움 (Away From Keyboard)', en: 'Away From Keyboard' }, { ko: '공격 시작 (Attack First, Kill)', en: 'Attack First, Kill' }, { ko: '친구 추가 (Add Friend, OK)', en: 'Add Friend, OK' }, { ko: '자동 전투 (Auto Fight Key)', en: 'Auto Fight Key' }], c: 0 },
    { tag: { ko: '게임', en: 'Games' }, q: { ko: '블록 쌓기 게임 "테트리스"가 처음 만들어진 나라는?', en: 'In which country was the block game "Tetris" first made?' },
      a: [{ ko: '소련 (지금의 러시아)', en: 'The Soviet Union (now Russia)' }, { ko: '일본', en: 'Japan' }, { ko: '미국', en: 'USA' }, { ko: '한국', en: 'Korea' }], c: 0 },
    { tag: { ko: '게임', en: 'Games' }, q: { ko: '슈퍼 마리오의 원래 직업은?', en: 'What is Super Mario\'s job?' },
      a: [{ ko: '배관공', en: 'Plumber' }, { ko: '요리사', en: 'Chef' }, { ko: '목수', en: 'Carpenter' }, { ko: '경찰', en: 'Police officer' }], c: 0 },
    { tag: { ko: '게임', en: 'Games' }, q: { ko: '포켓몬 "피카츄"의 타입은?', en: 'What type is the Pokémon "Pikachu"?' },
      a: [{ ko: '전기 ⚡', en: 'Electric ⚡' }, { ko: '불꽃 🔥', en: 'Fire 🔥' }, { ko: '물 💧', en: 'Water 💧' }, { ko: '풀 🌿', en: 'Grass 🌿' }], c: 0 },
    { tag: { ko: '게임', en: 'Games' }, q: { ko: '팩맨을 쫓아다니는 유령은 모두 몇 마리일까요?', en: 'How many ghosts chase Pac-Man?' },
      a: ['4', '3', '5', '6'], c: 0 },
    { tag: { ko: '게임', en: 'Games' }, q: { ko: '마인크래프트에서 몰래 다가와 "펑!" 터지는 초록색 몹은?', en: 'In Minecraft, which green mob sneaks up and goes "boom"?' },
      a: [{ ko: '크리퍼', en: 'Creeper' }, { ko: '좀비', en: 'Zombie' }, { ko: '엔더맨', en: 'Enderman' }, { ko: '슬라임', en: 'Slime' }], c: 0 },
    { tag: { ko: '상식', en: 'Trivia' }, q: { ko: '보통 주사위에서 서로 마주 보는 두 면의 눈을 더하면?', en: 'On a normal die, opposite faces always add up to...?' },
      a: ['7', '6', '8', '12'], c: 0 },
    { tag: { ko: '상식', en: 'Trivia' }, q: { ko: '체스판은 모두 몇 칸일까요?', en: 'How many squares are on a chessboard?' },
      a: ['64', '81', '100', '49'], c: 0 }
  ]
};
