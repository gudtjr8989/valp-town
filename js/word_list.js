// VALP Town kid-safe word list, used by js/word_filter.js (VALPFilter).
// Anyone can add words here: one word per string, lower case. Save as UTF-8.
//
//   ko       Korean. Matched even inside longer text, spaces/numbers/symbols squeezed out
//            ("시 발", "시1발", "씨.발" are caught). A space inside an entry means "space or no space".
//            Start an entry with "=" to match it only as a whole word (for very short ones like "ㅗ").
//   enAny    English, matched even inside longer words ("fuuuck", "sh1t", "f.u.c.k" are caught).
//   enWhole  English, only as a whole word (so "class", "grape", "cocktail", "hello" stay fine). A plural "s" is caught too.
//   vi       Vietnamese, whole words, exact accents (so "lon bia" or "đeo" stay fine). Spaces mean any spaces.
//   allow    Never hide these, even if a bad word is inside them (e.g. 시발점 = "starting point").
//
// The same list (shorter) is in supabase/word_filter.sql for the server. Add big ones there too.
window.VALP_WORDS = {
  ko: [
    '시발', '씨발', '씨빨', '시빨', '씨팔', '시팔', '쉬발', '쓰발', '씌발', '씨바', '씨부랄', '시부랄', '씨벌', '십발', '씹새', '씹년', '씹할', '씹창', '썅', '쌍놈', '쌍년',
    'ㅅㅂ', 'ㅆㅂ', 'ㅅㅃ', 'ㅆㅃ', 'ㅅ발', 'ㅆ발', '시ㅂ', '씨ㅂ',
    '개새끼', '개새기', '개색기', '개색히', '개세끼', '개쉐끼', '개쌔끼', '개 새끼', '개 새기', '새끼야',
    '병신', '븅신', '빙신', '병싄', '등신', 'ㅂㅅ', 'ㅄ', 'ㅂ ㅅ',
    '좆', '좃', '존나', 'ㅈㄴ', 'ㅈ같', '조까', '좇까',
    '지랄', 'ㅈㄹ', '염병', '엠창', '느금마', '느금', '니애미', '니앰', '니미럴', '니기미', '애미뒤', '애비뒤', '느개비',
    '미친놈', '미친년', '미친새끼', '미친 놈', '미친 년', '또라이', '찐따', '닥쳐', '뒤질래',
    '섹스', '야동', '보지털', '자지털', '젖꼭지',
    '=ㅗ', '=ㅗㅗ', '=ㅗㅗㅗ', '=ㅄ'
  ],
  enAny: [
    'fuck', 'fck', 'motherf', 'shit', 'bitch', 'biatch', 'bastard', 'asshole', 'arsehole', 'dumbass', 'jackass',
    'nigger', 'nigga', 'faggot', 'retard', 'whore', 'slut', 'cunt', 'dickhead', 'porn', 'pussies', 'blowjob', 'handjob', 'wanker',
    'stfu'
  ],
  enWhole: [
    'ass', 'arse', 'dick', 'cock', 'cum', 'tit', 'tits', 'boob', 'boobs', 'pussy', 'sex', 'sexy', 'rape', 'fag', 'wtf',
    'kys', 'fuk', 'fuq', 'kill yourself', 'prick', 'twat', 'milf', 'nude', 'nudes', 'horny', 'bullshit', 'wank'
  ],
  vi: [
    'đụ', 'địt', 'đéo', 'lồn', 'cặc', 'buồi', 'đĩ', 'điếm', 'đồ chó', 'chó đẻ', 'mẹ mày', 'má mày', 'đù má', 'đụ má', 'địt mẹ',
    'đm', 'đmm', 'đcm', 'đkm', 'dmm', 'dcm', 'dkm', 'vcl', 'vkl', 'vl', 'vãi lồn', 'clm', 'cmm', 'cc', 'loz', 'đĩ mẹ',
    'óc chó', 'ngu như chó', 'thằng ngu', 'con ngu', 'dit me', 'du ma'
  ],
  allow: [
    '시발점', '시발역', '시발택시', '아저씨발', '아가씨발', '등신대',
    '개새우', '개새해', 'shiitake', 'scunthorpe', '존나이', '닥쳐오', '닥쳐올'
  ]
};
