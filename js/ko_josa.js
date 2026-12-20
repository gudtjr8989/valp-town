// Korean particles (조사) that depend on the word before them: "꽃다발을(를)" -> "꽃다발을", "미나와(과)" -> "미나와".
// window.VALPJosa(text) looks at the letter right before each "을(를) / 와(과) / (이)가 / (은)는 / (으)로" and keeps the right one.
// Text with no such marks (English, Vietnamese) comes back unchanged. Before an emoji or a sign it keeps both, as before.
window.VALPJosa = (() => {
  const PAIRS = {   // [after a final consonant (받침), after a vowel]
    '을(를)': ['을', '를'], '를(을)': ['을', '를'], '와(과)': ['과', '와'], '과(와)': ['과', '와'],
    '(이)가': ['이', '가'], '이(가)': ['이', '가'], '(은)는': ['은', '는'], '은(는)': ['은', '는'],
    '(으)로': ['으로', '로'], '(이)에요': ['이에요', '예요'], '(이)랑': ['이랑', '랑'], '(아)야': ['아', '야']
  };
  const RE = /([^\s])(을\(를\)|를\(을\)|와\(과\)|과\(와\)|\(이\)가|이\(가\)|\(은\)는|은\(는\)|\(으\)로|\(이\)에요|\(이\)랑|\(아\)야)/g;
  // true = ends in a consonant sound, false = vowel, null = can't tell (emoji, sign)
  function batchim(ch, mark) {
    const c = ch.charCodeAt(0);
    if (c >= 0xAC00 && c <= 0xD7A3) {
      const f = (c - 0xAC00) % 28;
      if (mark === '(으)로' && f === 8) return false;   // ㄹ받침 + 로 (서울로)
      return f !== 0;
    }
    if (/[0-9]/.test(ch)) {                              // read as Korean numbers: 영 일 이 삼 사 오 육 칠 팔 구
      if (mark === '(으)로' && /[178]/.test(ch)) return false;
      return /[013678]/.test(ch);
    }
    if (/[a-z]/i.test(ch)) return !/[aeiouwy]/i.test(ch);   // rough guess for English names (Bob -> 을, Mike -> 를)
    return null;
  }
  return function josa(text) {
    if (text == null) return text;
    return String(text).replace(RE, (m, ch, mark) => {
      const b = batchim(ch, mark);
      return b == null ? m : ch + PAIRS[mark][b ? 0 : 1];
    });
  };
})();
