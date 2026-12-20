// VALP Town - the Radio Station (2026-12-18): walk up to the Radio Station and open it to listen to songs.
//
//   VALPRadio.html()        what goes in the town window: the YouTube player, the song list and the credits
//   VALPRadio.bind(box)     make the song buttons work (call after the html is in the window)
//
// Nothing plays by itself: the music starts only when a player opens the radio, and stops when the window closes
// (town.js empties the window). The songs play in YouTube's own player, which must stay visible (YouTube's rules),
// so the creators keep their views and the credit links are always there.
//
// SONGS: add a song with its YouTube id (the part after watch?v=) and the credit its creator asks for.
//
// ON/OFF SWITCH (2026-12-20, Harry: "일단 라디오 타워는 봉인하자"): ON = false closes the radio. Walking up to the
// Radio Station then only says "getting ready", and the 🧭 guide list hides it. Set ON = true to open it again.
window.VALPRadio = (() => {
  const ON = false;
  const SONGS = [
    { id: 'jvkstwLRWps', title: '저기, 안녕', artist: "정원's" },
    { id: 'mEJ57t570rg', title: '떠날 수가 없나요', artist: "정원's" },
    { id: 'LBWLE6SnjCk', title: '이제야, 알겠어', artist: 'Yellow Note' },
  ];
  const KEY = 'valp_radio';

  const lang = () => {
    if (window.VALPLang) return VALPLang.get();
    try { const l = localStorage.getItem('valp_lang'); if (l === 'ko' || l === 'en' || l === 'vi') return l; } catch (e) { /* ignore */ }
    return /^ko/i.test(navigator.language || '') ? 'ko' : 'en';
  };
  const TX = {
    en: { title: '📻 VALP Radio', songs: 'Songs (tap to play)', now: 'Now playing', credit: 'Songs by their creators, played on YouTube.',
      stop: 'The music stops when you close this window.', yt: 'Original song',
      closed: '📻 The radio is getting ready. It will open again soon!' },
    ko: { title: '📻 VALP 라디오', songs: '노래 목록 (누르면 재생)', now: '지금 나오는 곡', credit: '노래는 만든 분들의 YouTube 원곡 영상으로 재생돼요.',
      stop: '이 창을 닫으면 음악이 멈춰요.', yt: '원곡',
      closed: '📻 라디오는 지금 준비 중이에요. 곧 다시 열게요!' }
  };
  TX.vi = { title: '📻 Đài VALP', songs: 'Bài hát (chạm để phát)', now: 'Đang phát', credit: 'Bài hát của các tác giả, phát trên YouTube.',
    stop: 'Nhạc sẽ dừng khi bạn đóng cửa sổ này.', yt: 'Bài gốc',
    closed: '📻 Đài đang chuẩn bị. Sẽ mở lại sớm thôi!' };
  const tx = k => (TX[lang()] || TX.en)[k];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const okId = id => /^[\w-]{11}$/.test(id);
  const songs = SONGS.filter(s => okId(s.id));

  let cur = 0;
  try { cur = Math.min(songs.length - 1, Math.max(0, parseInt(localStorage.getItem(KEY) || '0', 10) || 0)); } catch (e) { /* private mode */ }

  // YouTube player: starts at song i, then plays the rest of the list in order (and loops back to the start)
  function src(i) {
    const order = songs.slice(i).concat(songs.slice(0, i)).map(s => s.id);
    const q = new URLSearchParams({ autoplay: '1', playsinline: '1', rel: '0', playlist: order.slice(1).concat(order[0]).join(','), loop: '1' });
    return `https://www.youtube-nocookie.com/embed/${order[0]}?${q}`;
  }
  const watch = s => `https://www.youtube.com/watch?v=${s.id}`;

  function html() {
    if (!songs.length) return `<p>${esc(tx('stop'))}</p>`;
    const list = songs.map((s, i) => `<li><button class="btn ${i === cur ? 'gold' : 'ghost'} small" type="button" data-radio="${i}">♪ ${esc(s.title)}</button>
      <small>${esc(s.artist)} · <a href="${esc(watch(s))}" target="_blank" rel="noopener">${esc(tx('yt'))}</a></small></li>`).join('');
    return `
      <div style="position:relative;width:100%;aspect-ratio:16/9;min-height:200px;background:#000;border:3px solid var(--line)">
        <iframe id="radioPlayer" src="${esc(src(cur))}" title="VALP Radio" style="position:absolute;inset:0;width:100%;height:100%;border:0"
          allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </div>
      <p id="radioNow" style="margin:8px 0">${esc(tx('now'))}: <b>${esc(songs[cur].title)}</b> - ${esc(songs[cur].artist)}</p>
      <h3 style="margin:10px 0 6px">${esc(tx('songs'))}</h3>
      <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:6px">${list}</ul>
      <p class="hint" style="margin-top:10px">${esc(tx('credit'))} ${esc(tx('stop'))}</p>`;
  }

  function bind(box) {
    box.querySelectorAll('[data-radio]').forEach(b => {
      b.onclick = () => {
        cur = +b.dataset.radio;
        try { localStorage.setItem(KEY, String(cur)); } catch (e) { /* private mode */ }
        box.querySelector('#radioPlayer').src = src(cur);
        box.querySelector('#radioNow').innerHTML = `${esc(tx('now'))}: <b>${esc(songs[cur].title)}</b> - ${esc(songs[cur].artist)}`;
        box.querySelectorAll('[data-radio]').forEach(o => { o.className = 'btn small ' + (+o.dataset.radio === cur ? 'gold' : 'ghost'); });
      };
    });
  }

  return { on: ON, html, bind, title: () => tx('title'), closedText: () => tx('closed'), songs };
})();
