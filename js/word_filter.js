// VALPFilter - kid-safe text filter for everything players type (chat, guestbook, letters, nameplates, guesses ...).
//   VALPFilter.clean(text)  -> same text with bad words turned into *** and phone numbers / e-mails turned into 🔒
//   VALPFilter.check(text)  -> { text, bad, pii }  (bad / pii = true when something was hidden)
// The word list lives in js/word_list.js (window.VALP_WORDS). Until it has loaded, only phone numbers / e-mails are hidden.
// js/valp.js loads both files on every page. Pages use it like:  const wf = s => window.VALPFilter ? VALPFilter.clean(s) : s;
// The server does the same with public.valp_clean() (supabase/word_filter.sql), so old browsers cannot get around it.
(() => {
  if (window.VALPFilter) return;
  const HANGUL = '\\u1100-\\u11FF\\u3130-\\u318F\\uAC00-\\uD7A3';
  const isHangul = c => /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7A3]/.test(c);
  const isLetter = c => /[\p{L}\p{M}]/u.test(c);
  const LEET = { '0': 'o', '1': 'i', '!': 'i', '|': 'i', '3': 'e', '4': 'a', '@': 'a', '5': 's', '$': 's', '7': 't' };
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // ---------- a "view" of the text made for matching, with a map back to the real positions ----------
  // ko: only Hangul is kept, digits/symbols/latin inside are dropped ("시1발" -> "시발")
  // en: latin letters (leet 0/1/3/4/5/7/@/$ read as letters when next to letters), other symbols = space
  // vi: letters as they are, symbols = space
  // Then letter-spacing is undone: a space between two one-letter pieces goes away ("f u c k", "시 발").
  function view(text, mode) {
    const out = [];
    const push = (c, i) => {
      if (c === ' ') { if (out.length && out[out.length - 1].c !== ' ') out.push({ c, i }); return; }
      out.push({ c, i });
    };
    for (let i = 0; i < text.length; i++) {
      const raw = text[i], c = raw.toLowerCase();
      if (/\s/.test(raw)) { push(' ', i); continue; }
      if (mode === 'ko') {
        if (isHangul(c)) push(c, i);
        else if (isLetter(c) && !/[a-z]/.test(c)) push(' ', i);   // other scripts break a word; digits/symbols/latin are dropped
        continue;
      }
      if (mode === 'en') {
        if (/[a-z]/.test(c)) { push(c, i); continue; }
        if (LEET[c]) {
          // leet only counts when it touches a latin letter (so "1:30" or "!!" stay as they are)
          let j = i - 1; while (j >= 0 && LEET[text[j]]) j--;
          let k = i + 1; while (k < text.length && LEET[text[k]]) k++;
          if ((j >= 0 && /[a-z]/i.test(text[j])) || (k < text.length && /[a-z]/i.test(text[k]))) { push(LEET[c], i); continue; }
        }
        if (isLetter(c)) { push('#', i); continue; }                // other scripts: a "letter" that is never part of a word here
        if (c === '*' || c === '_' || c === '-' || c === '.' || c === "'") continue;   // dropped inside words: "sh.it", "f-u-c-k" are caught
        push(' ', i); continue;
      }
      if (isLetter(c)) push(c, i); else push(' ', i);              // vi
    }
    // undo letter-spacing: drop a space when the pieces on both sides are one letter long
    const runLen = (from, dir) => { let n = 0; for (let k = from; k >= 0 && k < out.length && out[k].c !== ' '; k += dir) n++; return n; };
    const keep = [];
    for (let k = 0; k < out.length; k++) {
      if (out[k].c === ' ' && runLen(k - 1, -1) === 1 && runLen(k + 1, 1) === 1) continue;
      keep.push(out[k]);
    }
    // the above looks at the original neighbours, so "f u c k" -> "fuck" in one go
    return { m: keep.map(o => o.c).join(''), map: keep.map(o => o.i) };
  }

  // ---------- build the patterns once from window.VALP_WORDS ----------
  let built = null, builtFrom = null;
  const NOT_KO = `(?<![${HANGUL}])`, NOT_KO_END = `(?![${HANGUL}])`;
  function koPart(w) { return w.split('').map(c => c === ' ' ? ' ?' : escRe(c)).join(''); }
  function enPart(w) {
    let p = '';
    for (let i = 0; i < w.length;) {
      let j = i; while (j < w.length && w[j] === w[i]) j++;
      const c = w[i], n = j - i;
      p += c === ' ' ? ' ?' : escRe(c) + (n === 1 ? '+' : `{${n},}`);
      i = j;
    }
    return p;
  }
  function viPart(w) { return w.split('').map(c => c === ' ' ? ' ?' : escRe(c)).join(''); }
  const alt = (list, f) => list.slice().sort((a, b) => b.length - a.length).map(f).join('|');
  function build() {
    const W = window.VALP_WORDS;
    if (!W) return null;
    if (built && builtFrom === W) return built;
    const norm = a => (a || []).map(w => String(w).normalize('NFC').toLowerCase().trim()).filter(Boolean);
    const ko = norm(W.ko), koAny = ko.filter(w => w[0] !== '='), koWhole = ko.filter(w => w[0] === '=').map(w => w.slice(1));
    const allow = norm(W.allow);
    const src = [];
    if (koAny.length) src.push(alt(koAny, koPart));
    if (koWhole.length) src.push(`${NOT_KO}(?:${alt(koWhole, koPart)})${NOT_KO_END}`);
    const enAny = norm(W.enAny), enWhole = norm(W.enWhole), vi = norm(W.vi);
    built = {
      ko: src.length ? new RegExp(src.join('|'), 'g') : null,
      koAllow: allow.length ? new RegExp(alt(allow, koPart), 'g') : null,
      en: (enAny.length || enWhole.length) ? new RegExp([
        enAny.length ? `(?:${alt(enAny, enPart)})[a-z]*` : '',
        enWhole.length ? `(?<![a-z#])(?:${alt(enWhole, enPart)})(?:e?s)?(?![a-z#])` : ''
      ].filter(Boolean).join('|'), 'g') : null,
      enAllow: allow.length ? new RegExp(alt(allow, w => escRe(w)), 'g') : null,
      vi: vi.length ? new RegExp(`(?<![\\p{L}\\p{M}])(?:${alt(vi, viPart)})(?![\\p{L}\\p{M}])`, 'gu') : null
    };
    builtFrom = W;
    return built;
  }

  // find bad words in one view and add their real positions to `hits`
  function scan(text, mode, re, allowRe, hits) {
    if (!re) return;
    const v = view(text, mode);
    if (!v.m.trim()) return;
    const allowed = [];
    if (allowRe) { allowRe.lastIndex = 0; let a; while ((a = allowRe.exec(v.m))) { allowed.push([a.index, a.index + a[0].length]); if (!a[0].length) allowRe.lastIndex++; } }
    re.lastIndex = 0; let m;
    while ((m = re.exec(v.m))) {
      if (!m[0].length) { re.lastIndex++; continue; }
      let s = m.index, e = s + m[0].length;
      while (s < e && v.m[s] === ' ') s++;
      while (e > s && v.m[e - 1] === ' ') e--;
      if (s >= e || allowed.some(([a, b]) => s >= a && e <= b)) continue;
      hits.push([v.map[s], v.map[e - 1]]);
    }
  }

  // ---------- phone numbers and e-mails ----------
  const EMAIL = /[\p{L}\p{N}._%+-]+\s*(?:@|＠)\s*[\p{L}\p{N}-]+(?:\s*\.\s*[\p{L}\p{N}-]+)*\s*\.\s*[a-z]{2,}/giu;
  const PHONE = /\+?\(?\d[\d\s().\-]{6,}\d/g;
  const DATE = /^(?:19|20)\d\d\s*[.\-/]\s*\d{1,2}\s*[.\-/]\s*\d{1,2}/;
  function hidePii(text) {
    let pii = false;
    text = text.replace(EMAIL, () => { pii = true; return '🔒'; });
    text = text.replace(PHONE, m => {
      const digits = m.replace(/\D/g, '').length;
      const lead = m.trim()[0];
      if (digits < 9 || digits > 15 || DATE.test(m.trim())) return m;
      if (digits === 9 && lead !== '0' && lead !== '+') return m;
      pii = true;
      const tail = m.match(/\s+$/);
      return '🔒' + (tail ? tail[0] : '');
    });
    return { text, pii };
  }

  function check(input) {
    if (input == null) return { text: '', bad: false, pii: false };
    let text = String(input);
    if (!text) return { text, bad: false, pii: false };
    text = text.normalize('NFC');
    const p = hidePii(text); text = p.text;
    const B = build();
    let bad = false;
    if (B) {
      const hits = [];
      scan(text, 'ko', B.ko, B.koAllow, hits);
      scan(text, 'en', B.en, B.enAllow, hits);
      scan(text, 'vi', B.vi, null, hits);
      if (hits.length) {
        bad = true;
        const a = text.split('');
        for (const [s, e] of hits) for (let i = s; i <= e; i++) if (!/\s/.test(a[i])) a[i] = '*';
        text = a.join('').replace(/\*{7,}/g, '******');
      }
    }
    return { text, bad, pii: p.pii };
  }
  const clean = s => check(s).text;

  window.VALPFilter = { clean, check, ready: () => !!window.VALP_WORDS };
})();
