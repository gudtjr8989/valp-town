// VALP Town - direct connections between players (WebRTC), with Supabase as the fallback.
//
//   Today every game message goes player -> Supabase (Sydney) -> player. With this file the fast messages
//   (button presses, game snapshots) go straight from one browser to the other, like a call.
//   Supabase is only used to "introduce" the two browsers (they swap connection notes on the room channel),
//   and as the backup road: a player who cannot get a direct line still plays, the old way.
//
//   const net = VALPNet.attach(room, { me: 'Fruckee', host: 'Fruckee' });   // BEFORE room.subscribe(...)
//   net.on('state', (data, from) => ...);                                     // also BEFORE subscribe
//   room.subscribe(st => { if (st === 'SUBSCRIBED') net.ready(); ... });
//   net.send('state', data, ['Jummy', 'Hohoia'], { fast: true });           // to these players
//   net.isDirect('Jummy')  -> true when the direct line is open
//   net.close()
//
//   Only the host and the guests connect (a star): guests talk to the host, the host to every guest.
//   fast: true = a snapshot that is useless when late. It may be dropped, never waits for a lost one,
//   and an older one arriving after a newer one is ignored. Otherwise the message always arrives, in order.
window.VALPNet = (() => {
  const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
  const OFFER_RETRY_MS = 5000, MAX_TRIES = 3;
  const hasRTC = typeof RTCPeerConnection === 'function';
  const lower = s => String(s || '').toLowerCase();

  function attach(room, opt) {
    const me = String(opt.me), host = String(opt.host), isHost = lower(me) === lower(host);
    const peers = new Map();            // lower name -> { name, pc, fast, sure, tries, timer, queue }
    const handlers = {};                // event -> [fn]
    const lastSeq = {};                 // 'from|event' -> newest fast seq seen
    let seq = 0, closed = false, onStatus = null;

    const deliver = (ev, data, from) => (handlers[ev] || []).forEach(fn => { try { fn(data, from); } catch (e) { console.error(e); } });
    // Friendship hearts (supabase/friends.sql): still hearing from a player a minute after the first message = we played together.
    // Noted once per player per page (the server keeps one per day). Guests / before the SQL is run: the call just fails quietly.
    const together = {};
    function playedWith(name) {
      const k = lower(name); if (!k || k === lower(me)) return;
      const f = together[k] || (together[k] = { at: Date.now(), done: false });
      if (f.done || Date.now() - f.at < 60000) return;
      f.done = true;
      try { if (window.VALP && VALP.rpc) VALP.rpc('friend_note', { p_names: [String(name)], p_kind: 2 }).catch(() => {}); } catch (e) { /* ignore */ }
    }
    function received(raw, fromName) {
      let m; try { m = JSON.parse(raw); } catch (e) { return; }
      if (!m || typeof m.e !== 'string') return;
      playedWith(fromName);
      if (m.f) {                          // fast: drop it if a newer one already came
        const k = lower(fromName) + '|' + m.e;
        if (lastSeq[k] != null && m.n <= lastSeq[k]) return;
        lastSeq[k] = m.n;
      }
      deliver(m.e, m.d, fromName);
    }
    const signal = (to, payload) => room.send({ type: 'broadcast', event: 'rtc', payload: { from: me, to, ...payload } }).catch(() => {});
    const changed = () => { if (onStatus) try { onStatus(); } catch (e) { /* ignore */ } };

    function dropPeer(key) {
      const p = peers.get(key); if (!p) return;
      clearTimeout(p.timer);
      try { p.pc.close(); } catch (e) { /* ignore */ }
      peers.delete(key); changed();
    }
    function newPeer(name) {
      const key = lower(name);
      dropPeer(key);
      const pc = new RTCPeerConnection({ iceServers: ICE });
      const p = { name, pc, fast: null, sure: null, tries: 0, timer: null, queue: [] };
      peers.set(key, p);
      pc.onicecandidate = e => { if (e.candidate && !closed) signal(name, { ice: e.candidate.toJSON ? e.candidate.toJSON() : e.candidate }); };
      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed' || pc.connectionState === 'closed') { if (peers.get(key) === p) dropPeer(key); }
        changed();
      };
      const useChannel = dc => {
        dc.onmessage = e => received(e.data, p.name);
        dc.onopen = () => { clearTimeout(p.timer); changed(); };
        dc.onclose = changed;
        if (dc.label === 'fast') p.fast = dc; else p.sure = dc;
      };
      pc.ondatachannel = e => useChannel(e.channel);
      p.useChannel = useChannel;
      return p;
    }
    // a guest calls the host (and calls again if nobody answers)
    async function call() {
      if (closed || isHost || !hasRTC) return;
      const old = peers.get(lower(host));
      if (old && old.sure && old.sure.readyState === 'open') return;
      const tries = old ? old.tries + 1 : 1;
      if (tries > MAX_TRIES) return;
      const p = newPeer(host); p.tries = tries;
      p.useChannel(p.pc.createDataChannel('fast', { ordered: false, maxRetransmits: 0 }));
      p.useChannel(p.pc.createDataChannel('sure', { ordered: true }));
      try {
        await p.pc.setLocalDescription(await p.pc.createOffer());
        signal(host, { sdp: p.pc.localDescription.toJSON ? p.pc.localDescription.toJSON() : p.pc.localDescription, call: tries });
      } catch (e) { console.warn('VALPNet: could not make a call', e); }
      p.timer = setTimeout(() => { if (!isDirectP(p)) call(); }, OFFER_RETRY_MS);
    }
    // connection notes from the other side
    room.on('broadcast', { event: 'rtc' }, async ({ payload: m }) => {
      if (closed || !hasRTC || !m || lower(m.to) !== lower(me) || !m.from) return;
      const key = lower(m.from);
      try {
        if (m.sdp && m.sdp.type === 'offer' && isHost) {           // a guest is calling the host: answer
          const p = newPeer(String(m.from)); p.call = m.call;
          await p.pc.setRemoteDescription(m.sdp);
          for (const c of p.queue) await p.pc.addIceCandidate(c).catch(() => {});
          p.queue = [];
          await p.pc.setLocalDescription(await p.pc.createAnswer());
          signal(m.from, { sdp: p.pc.localDescription.toJSON ? p.pc.localDescription.toJSON() : p.pc.localDescription, call: m.call });
        } else if (m.sdp && m.sdp.type === 'answer' && !isHost) {  // the host answered my call
          const p = peers.get(key);
          if (!p || p.tries !== m.call || p.pc.signalingState !== 'have-local-offer') return;
          await p.pc.setRemoteDescription(m.sdp);
          for (const c of p.queue) await p.pc.addIceCandidate(c).catch(() => {});
          p.queue = [];
        } else if (m.ice) {
          const p = peers.get(key); if (!p) return;
          if (p.pc.remoteDescription) await p.pc.addIceCandidate(m.ice).catch(() => {});
          else p.queue.push(m.ice);
        }
      } catch (e) { console.warn('VALPNet: connection note failed', e); }
    });

    const isDirectP = p => !!(p && p.sure && p.sure.readyState === 'open' && p.fast && p.fast.readyState === 'open');
    const isDirect = name => isDirectP(peers.get(lower(name)));

    function on(ev, fn) {
      if (!handlers[ev]) {
        handlers[ev] = [];
        // the backup road: the same message through Supabase, for players without a direct line
        room.on('broadcast', { event: 'net:' + ev }, ({ payload: m }) => {
          if (closed || !m || !Array.isArray(m.to) || !m.to.some(n => lower(n) === lower(me))) return;
          received(JSON.stringify(m.msg), String(m.from || ''));
        });
      }
      handlers[ev].push(fn);
      return api;
    }
    function send(ev, data, to, o = {}) {
      if (closed) return;
      const msg = { e: ev, d: data };
      if (o.fast) { msg.f = 1; msg.n = ++seq; }
      const raw = JSON.stringify(msg), slow = [];
      for (const name of to || []) {
        const p = peers.get(lower(name)), dc = p && (o.fast ? p.fast : p.sure);
        if (isDirectP(p) && dc.bufferedAmount < 64 * 1024) { try { dc.send(raw); continue; } catch (e) { /* fall through */ } }
        else if (isDirectP(p) && o.fast) continue;          // line is busy: skip this snapshot, the next one is coming
        slow.push(name);
      }
      if (slow.length) room.send({ type: 'broadcast', event: 'net:' + ev, payload: { from: me, to: slow, msg } }).catch(() => {});
    }
    function ready() { if (!isHost) call(); }
    function close() {
      closed = true;
      for (const k of [...peers.keys()]) dropPeer(k);
    }
    // how each player is connected, for the little label in the corner
    function status() {
      return [...peers.values()].map(p => ({ name: p.name, direct: isDirectP(p) }));
    }
    const api = { on, send, ready, close, isDirect, status, onStatus: fn => { onStatus = fn; }, supported: hasRTC };
    return api;
  }
  return { attach, supported: hasRTC };
})();
