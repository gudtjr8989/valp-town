// VALP Town - VALP Tower, 1F Hall of Fame (2026-12-11).
// First made by Harry with Antigravity (valp-tower/app.js); moved into the town's usual shape:
// tower.html + js/tower.js + js/tower_members.js, css/valp.css, English / 한국어 / Tiếng Việt, phone joystick, your own character.
//   24 x 18 tiles of 40px = a 960 x 720 canvas. 8 statue slots (S1-S8); fill them in js/tower_members.js.
VALPLang.add({
  en: {
    'tw.title': 'VALP Tower - 1F Hall of Fame', 'tw.back': '⬅ Back to town', 'tw.feedback': '💬 Feedback',
    'tw.floor': '1F', 'tw.hall': 'HALL OF FAME',
    'tw.help': 'WASD / Arrows: move · E / Space or click: look',
    'tw.entrance': '▼ EXIT TO TOWN', 'tw.elevator': '[ ELEVATOR / STAIRS ]', 'tw.info': 'INFO PLAQUE', 'tw.bench': 'HALL BENCH',
    'tw.inspect': '[E] Look', 'tw.run': 'RUN',
    'tw.memorial': 'VALP HALL OF FAME — MEMORIAL', 'tw.msgFrom': 'MESSAGE FROM US', 'tw.close': 'Close', 'tw.escHint': 'Esc: close',
    'tw.empty': 'Empty slot {id}', 'tw.emptyRole': 'Waiting for an honoree', 'tw.emptyMsg': 'This place is kept for a VALP legend.',
    'tw.defaultRole': 'Former VALP member', 'tw.noProfile': 'PROFILE'
  },
  ko: {
    'tw.title': 'VALP 타워 - 1층 명예의 전당', 'tw.back': '⬅ 마을로', 'tw.feedback': '💬 의견',
    'tw.floor': '1층', 'tw.hall': '명예의 전당',
    'tw.help': 'WASD / 방향키: 이동 · E / 스페이스 또는 클릭: 보기',
    'tw.entrance': '▼ 마을로 나가기', 'tw.elevator': '[ 엘리베이터 / 계단 ]', 'tw.info': '안내판', 'tw.bench': '벤치',
    'tw.inspect': '[E] 보기', 'tw.run': '달리기',
    'tw.memorial': 'VALP 명예의 전당 — 기념', 'tw.msgFrom': '우리가 전하는 말', 'tw.close': '닫기', 'tw.escHint': 'Esc: 닫기',
    'tw.empty': '빈 자리 {id}', 'tw.emptyRole': '주인공을 기다리고 있어요', 'tw.emptyMsg': 'VALP의 전설을 위해 비워 둔 자리예요.',
    'tw.defaultRole': '전 VALP 멤버', 'tw.noProfile': '프로필'
  },
  vi: {
    'tw.title': 'Tháp VALP - Tầng 1 Đại sảnh Danh vọng', 'tw.back': '⬅ Về thị trấn', 'tw.feedback': '💬 Góp ý',
    'tw.floor': 'Tầng 1', 'tw.hall': 'ĐẠI SẢNH DANH VỌNG',
    'tw.help': 'WASD / phím mũi tên: di chuyển · E / Space hoặc nhấp: xem',
    'tw.entrance': '▼ RA THỊ TRẤN', 'tw.elevator': '[ THANG MÁY / CẦU THANG ]', 'tw.info': 'BẢNG THÔNG TIN', 'tw.bench': 'GHẾ DÀI',
    'tw.inspect': '[E] Xem', 'tw.run': 'CHẠY',
    'tw.memorial': 'ĐẠI SẢNH DANH VỌNG VALP — TƯỞNG NHỚ', 'tw.msgFrom': 'LỜI NHẮN TỪ CHÚNG TÔI', 'tw.close': 'Đóng', 'tw.escHint': 'Esc: đóng',
    'tw.empty': 'Chỗ trống {id}', 'tw.emptyRole': 'Đang chờ người được vinh danh', 'tw.emptyMsg': 'Chỗ này dành cho một huyền thoại VALP.',
    'tw.defaultRole': 'Cựu thành viên VALP', 'tw.noProfile': 'HỒ SƠ'
  }
});

(async () => {
  "use strict";
  const tr = (key, vars) => VALPLang.t(key, vars), pk = v => VALPLang.pick(v);
  const $ = id => document.getElementById(id);
  VALPLang.apply();
  document.title = tr('tw.title');

  // ---------- who am I (members and guests, like the town) ----------
  let me = null;
  try { me = await VALP.getPlayer(); } catch { me = null; }
  if (!me && location.protocol !== 'file:') { location.replace('login.html'); return; }   // a local file is for testing
  if (!me) me = { game_name: 'Fruckee', character_id: 'fruckee', sprite_url: null };

  // Grid & Scale: 24 x 18 tiles @ 40px = 960 x 720 canvas
  const TILE = 40;
  const COLS = 24;
  const ROWS = 18;
  const CANVAS_W = COLS * TILE;
  const CANVAS_H = ROWS * TILE;
  const FONT = "Galmuri11, 'Trebuchet MS', sans-serif";

  // walk sheets are 3 frames x 4 rows of 32px (rows: down, left, right, up), same as the town
  const F = 32, DRAW = 48;                 // drawn at 1.5x so a 40px tile fits the character
  const DIR = { down: 0, left: 1, right: 2, up: 3 };
  const CYCLE = [1, 0, 2, 0];

  const canvas = $("game");
  const ctx = canvas.getContext("2d");
  canvas.width = CANVAS_W; canvas.height = CANVAS_H;

  // Memorial window
  const modal = $("memorial");
  const modalSlotId = $("mmSlot");
  const modalMemberName = $("mmName");
  const modalMemberRole = $("mmRole");
  const modalMemberMessage = $("mmMsg");
  const modalAvatarImg = $("mmImg");
  const modalAvatarFallback = $("mmFallback");
  const modalAvatarInitials = $("mmInitials");
  const modalCloseBtn = $("mmClose");

  // Statue slots: 4 on left (x=6..7), 4 on right (x=16..17), 2x2 footprint, 2 tiles vertical gap
  const STATUE_SLOTS = [
    { id: "S1", col: 6, row: 2, side: "left" },
    { id: "S2", col: 6, row: 6, side: "left" },
    { id: "S3", col: 6, row: 10, side: "left" },
    { id: "S4", col: 6, row: 14, side: "left" },
    { id: "S5", col: 16, row: 2, side: "right" },
    { id: "S6", col: 16, row: 6, side: "right" },
    { id: "S7", col: 16, row: 10, side: "right" },
    { id: "S8", col: 16, row: 14, side: "right" }
  ];

  const CARPET = { col: 9, row: 2, w: 6, h: 16 };
  const ELEVATOR = { col: 9, row: 0, w: 6, h: 2 };
  const ENTRANCE = { col: 10, row: 17, w: 4, h: 1 };
  const RECEPTION = { col: 2, row: 14, w: 3, h: 2 };
  const BENCH = { col: 19, row: 14, w: 3, h: 2 };

  // Merge member data with statue slots (a slot with no name is empty)
  const rawMembers = Array.isArray(window.VALP_TOWER_MEMBERS) ? window.VALP_TOWER_MEMBERS : [];
  const memberById = new Map(rawMembers.map((m) => [m.id, m]));
  const statues = STATUE_SLOTS.map((slot) => {
    const member = memberById.get(slot.id) || { id: slot.id, name: "" };
    return { ...slot, w: 2, h: 2, member, spriteImg: loadOptionalImage(member.spriteUrl) };
  });
  const isAssigned = s => Boolean(s.member && pk(s.member.name).trim());

  // my character (the town's walk sheet), or the image the member uploaded
  const mySprite = await new Promise(res => {
    const tryUrl = (urls) => {
      if (!urls.length) return res(null);
      const [u, sheet] = urls[0];
      const im = new Image();
      im.onload = () => res({ img: im, sheet });
      im.onerror = () => tryUrl(urls.slice(1));
      im.src = u;
    };
    const list = [];
    if (me.character_id) list.push([`images/character/${me.character_id}_walk.png`, true]);
    if (me.sprite_url) list.push([me.sprite_url, false]);
    tryUrl(list);
  });

  const colliders = buildColliders();

  // Player (1x1 tile box, starts at the entrance)
  const player = {
    x: 11.5 * TILE,      // the middle of the door
    y: 15.6 * TILE,      // you arrive just inside the door (walk back down through it to leave)
    size: TILE,
    hitboxPad: 6,
    speed: 210,          // px per second
    dir: DIR.up,
    moving: false,
    anim: 0,
    name: me.game_name
  };

  const keys = new Set();
  let nearbyStatue = null;
  let hoveredStatue = null;
  let activeModalStatue = null;

  function loadOptionalImage(url) {
    if (!url || typeof url !== "string" || !url.trim()) return null;
    const img = new Image();
    img.loaded = false;
    img.failed = false;
    img.onload = () => { img.loaded = true; };
    img.onerror = () => { img.failed = true; };
    img.src = url.trim();
    return img;
  }
  function buildColliders() {
    const list = [];
    const rect = (col, row, w, h) => ({
      x: col * TILE,
      y: row * TILE,
      w: w * TILE,
      h: h * TILE
    });

    // Outer walls
    list.push(rect(0, 0, COLS, 1)); // Top wall
    list.push(rect(0, 0, 1, ROWS)); // Left wall
    list.push(rect(COLS - 1, 0, 1, ROWS)); // Right wall
    // Bottom wall split around main entrance (cols 10..13 open threshold)
    list.push(rect(0, ROWS - 1, ENTRANCE.col, 1));
    list.push(rect(ENTRANCE.col + ENTRANCE.w, ROWS - 1, COLS - (ENTRANCE.col + ENTRANCE.w), 1));

    // Elevator / Stairs recess at top center
    list.push(rect(ELEVATOR.col, ELEVATOR.row, ELEVATOR.w, ELEVATOR.h));

    // Bottom corner fixtures
    list.push(rect(RECEPTION.col, RECEPTION.row, RECEPTION.w, RECEPTION.h));
    list.push(rect(BENCH.col, BENCH.row, BENCH.w, BENCH.h));

    // 8 statue pedestals (2x2 tiles each)
    for (const s of statues) {
      list.push(rect(s.col, s.row, s.w, s.h));
    }

    return list;
  }

  function rectsOverlap(a, b) {
    return (
      a.x < b.x + b.w &&
      a.x + a.w > b.x &&
      a.y < b.y + b.h &&
      a.y + a.h > b.y
    );
  }

  function getPlayerHitbox(px = player.x, py = player.y) {
    const pad = player.hitboxPad;
    return {
      x: px + pad,
      y: py + pad,
      w: player.size - pad * 2,
      h: player.size - pad * 2
    };
  }

  function hitsAnyCollider(box) {
    if (box.x < 0 || box.y < 0 || box.x + box.w > CANVAS_W || box.y + box.h > CANVAS_H) {
      return true;
    }
    for (const c of colliders) {
      if (rectsOverlap(box, c)) return true;
    }
    return false;
  }

  // ---------- the town's controls (same as js/town.js) ----------
  // drag anywhere to move (a floating joystick), the hand button to look, hold RUN (or Shift) to run
  const isTouch = VALPTouch.isTouch;
  if (isTouch) document.body.classList.add("touch");
  const WALK_SPEED = player.speed, RUN_SPEED = player.speed * 5 / 3;   // the town runs 2.5 / 1.5 times faster than it walks
  const joy = { on: false, id: null, bx: 0, by: 0, x: 0, y: 0, dragged: false };
  const joyCv = $("joy"), jctx = joyCv.getContext("2d");
  const ghost = isTouch ? VALPTouch.ghost() : null;       // "drag to move" circle, like the town
  const startsJoy = el => el === canvas || el === joyCv || el === document.body || el === document.documentElement;
  window.addEventListener("pointerdown", e => {
    if (joy.on || activeModalStatue || !startsJoy(e.target)) return;
    Object.assign(joy, { on: true, id: e.pointerId, bx: e.clientX, by: e.clientY, x: e.clientX, y: e.clientY, dragged: false });
  });
  window.addEventListener("pointermove", e => {
    if (!joy.on || e.pointerId !== joy.id) return;
    joy.x = e.clientX; joy.y = e.clientY;
    if (Math.hypot(joy.x - joy.bx, joy.y - joy.by) > 10) joy.dragged = true;   // a drag to walk is not a tap on a statue
  });
  const endJoy = e => { if (e.pointerId === joy.id) { joy.on = false; joy.id = null; } };
  window.addEventListener("pointerup", endJoy); window.addEventListener("pointercancel", endJoy);

  const actBtn = $("act"), actImg = $("actImg");
  const btnUpSrc = actImg.src, btnDownImg = new Image(); btnDownImg.src = "images/ui/interact_button_pressed.png";
  actBtn.addEventListener("pointerdown", () => { if (btnDownImg.complete && btnDownImg.naturalWidth) actImg.src = btnDownImg.src; });
  actBtn.addEventListener("pointerup", () => { actImg.src = btnUpSrc; });
  actBtn.addEventListener("pointerleave", () => { actImg.src = btnUpSrc; });

  const runBtn = $("runBtn");
  let runHeld = false;
  const setRun = on => { runHeld = on; runBtn.classList.toggle("on", on); };
  runBtn.addEventListener("pointerdown", e => { e.preventDefault(); runBtn.setPointerCapture(e.pointerId); setRun(true); });
  runBtn.addEventListener("pointerup", () => setRun(false));
  runBtn.addEventListener("pointercancel", () => setRun(false));
  runBtn.addEventListener("contextmenu", e => e.preventDefault());
  const statueTitle = s => isAssigned(s) ? pk(s.member.name) : tr("tw.empty", { id: s.id });

  let leaving = false;
  function updatePlayer(dt) {
    if (leaving) return;
    if (activeModalStatue) { player.moving = false; return; }

    let dx = 0;
    let dy = 0;
    if (keys.has("KeyW") || keys.has("ArrowUp")) dy -= 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) dy += 1;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) dx -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) dx += 1;
    if (joy.on) {
      const jx = (joy.x - joy.bx) / 40, jy = (joy.y - joy.by) / 40;
      if (Math.hypot(jx, jy) > 0.25) { dx += jx; dy += jy; }
    }

    const len = Math.hypot(dx, dy);
    player.moving = len > 0.05;
    if (player.moving) {
      if (len > 1) { dx /= len; dy /= len; }
      player.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? DIR.left : DIR.right) : (dy < 0 ? DIR.up : DIR.down);
      const running = keys.has("ShiftLeft") || keys.has("ShiftRight") || runHeld;
      player.speed = running ? RUN_SPEED : WALK_SPEED;
      player.anim += dt * (running ? 14 : 9);   // legs move faster when running

      const nextX = player.x + dx * player.speed * dt;
      if (!hitsAnyCollider(getPlayerHitbox(nextX, player.y))) player.x = nextX;
      const nextY = player.y + dy * player.speed * dt;
      if (!hitsAnyCollider(getPlayerHitbox(player.x, nextY))) player.y = nextY;
    }

    // walking down out of the door at the bottom (6 o'clock) takes you back to town
    const pcx = player.x + player.size / 2, pcy = player.y + player.size / 2;
    if (!leaving && pcy > ENTRANCE.row * TILE + 8 &&
        pcx > ENTRANCE.col * TILE && pcx < (ENTRANCE.col + ENTRANCE.w) * TILE) {
      leaving = true;
      location.href = "town.html";
      return;
    }

    nearbyStatue = findNearbyStatue();
    if (nearbyStatue) { actBtn.hidden = false; $("actLabel").textContent = (isTouch ? "" : "[E] ") + statueTitle(nearbyStatue); }
    else actBtn.hidden = true;
    if (ghost) ghost.show(!joy.on && !activeModalStatue);
  }

  // 1-tile interaction zone in front of each statue (aisle-facing side & south front)
  function findNearbyStatue() {
    const pcx = player.x + player.size / 2;
    const pcy = player.y + player.size / 2;

    let best = null;
    let bestDist = Infinity;

    for (const s of statues) {
      const sx = s.col * TILE;
      const sy = s.row * TILE;
      const sw = s.w * TILE;
      const sh = s.h * TILE;

      // Front interaction zone: 1 tile toward the center aisle + 1 tile south
      const aisleZone =
        s.side === "left"
          ? { x: sx + sw, y: sy - 4, w: TILE, h: sh + 8 }
          : { x: sx - TILE, y: sy - 4, w: TILE, h: sh + 8 };

      const southZone = { x: sx - 4, y: sy + sh, w: sw + 8, h: TILE };

      const pPoint = { x: pcx - 4, y: pcy - 4, w: 8, h: 8 };
      if (rectsOverlap(pPoint, aisleZone) || rectsOverlap(pPoint, southZone)) {
        const scx = sx + sw / 2;
        const scy = sy + sh / 2;
        const d = Math.hypot(pcx - scx, pcy - scy);
        if (d < bestDist) {
          bestDist = d;
          best = s;
        }
      }
    }
    return best;
  }

  function getStatueAtCanvasPoint(cx, cy) {
    for (const s of statues) {
      const sx = s.col * TILE;
      // Include the tall monument silhouette rising ~32px above the 2x2 pedestal
      const sy = s.row * TILE - 32;
      const sw = s.w * TILE;
      const sh = s.h * TILE + 32;
      if (cx >= sx && cx <= sx + sw && cy >= sy && cy <= sy + sh) {
        return s;
      }
    }
    return null;
  }

  function canvasCoordsFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const scaleY = CANVAS_H / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  }

  // ---------- memorial window ----------
  function fillModal(statue) {
    const m = statue.member;
    const empty = !isAssigned(statue);
    const name = empty ? tr("tw.empty", { id: statue.id }) : pk(m.name);
    modalSlotId.textContent = statue.id;
    modalMemberName.textContent = name;
    modalMemberRole.textContent = empty ? tr("tw.emptyRole") : (pk(m.role) || tr("tw.defaultRole"));
    modalMemberMessage.textContent = empty ? tr("tw.emptyMsg") : pk(m.message);

    const initials = empty ? "?" : name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
    modalAvatarInitials.textContent = initials || "?";
  }

  function openModal(statue) {
    if (!statue) return;
    activeModalStatue = statue;
    keys.clear();
    joy.on = false; joy.id = null; setRun(false);
    actBtn.hidden = true;
    fillModal(statue);

    const url = statue.member.avatarUrl;
    if (url && url.trim()) {
      modalAvatarImg.onload = () => { modalAvatarImg.hidden = false; modalAvatarFallback.hidden = true; };
      modalAvatarImg.onerror = () => { modalAvatarImg.hidden = true; modalAvatarFallback.hidden = false; };
      modalAvatarImg.hidden = false;
      modalAvatarFallback.hidden = true;
      modalAvatarImg.src = url.trim();
    } else {
      modalAvatarImg.removeAttribute("src");
      modalAvatarImg.hidden = true;
      modalAvatarFallback.hidden = false;
    }

    modal.hidden = false;
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (!activeModalStatue) return;
    activeModalStatue = null;
    modal.hidden = true;
  }
  VALPLang.onChange(() => { document.title = tr("tw.title"); if (activeModalStatue) fillModal(activeModalStatue); });

  // ---------- input ----------
  window.addEventListener("keydown", (e) => {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;   // typing in the feedback box
    if (e.code === "Escape" && activeModalStatue) {
      e.preventDefault();
      closeModal();
      return;
    }
    if (activeModalStatue) return;

    if (e.code === "KeyE" || e.code === "Space") {
      if (nearbyStatue) {
        e.preventDefault();
        openModal(nearbyStatue);
      }
      return;
    }
    if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "ShiftLeft", "ShiftRight"].includes(e.code)) {
      e.preventDefault();
      keys.add(e.code);
    }
  });
  window.addEventListener("keyup", (e) => { keys.delete(e.code); });
  window.addEventListener("blur", () => { keys.clear(); });

  canvas.addEventListener("mousemove", (e) => {
    if (activeModalStatue) { canvas.style.cursor = "default"; hoveredStatue = null; return; }
    const pt = canvasCoordsFromEvent(e);
    hoveredStatue = getStatueAtCanvasPoint(pt.x, pt.y);
    canvas.style.cursor = hoveredStatue ? "pointer" : "default";
  });
  canvas.addEventListener("mouseleave", () => { hoveredStatue = null; canvas.style.cursor = "default"; });
  canvas.addEventListener("click", (e) => {
    if (activeModalStatue) return;
    if (joy.dragged) { joy.dragged = false; return; }
    const pt = canvasCoordsFromEvent(e);
    const clicked = getStatueAtCanvasPoint(pt.x, pt.y);
    if (clicked) openModal(clicked);
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  actBtn.addEventListener("click", () => { if (nearbyStatue && !activeModalStatue) openModal(nearbyStatue); });

  // ---------- screen size (leave room for the phone buttons) ----------
  function fit() {
    if (isTouch) { VALPTouch.place(canvas, CANVAS_W, CANVAS_H, { top: 52, side: 150, bottom: 170 }); return; }
    // computer: keep the whole hall below the top bar
    const top = 52, k = Math.max(0.3, Math.min(innerWidth / CANVAS_W, (innerHeight - top - 6) / CANVAS_H));
    canvas.style.width = Math.floor(CANVAS_W * k) + "px";
    canvas.style.height = Math.floor(CANVAS_H * k) + "px";
    canvas.style.top = top + "px";
    canvas.style.transform = "translate(-50%, 0)";
  }
  fit();
  addEventListener("resize", fit);
  VALPTouch.onChange(fit);
  VALPTouch.exitButton({ gear: true });

  // ---------- drawing ----------
  function drawFloor() {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = c * TILE;
        const y = r * TILE;
        const even = (r + c) % 2 === 0;
        ctx.fillStyle = even ? "#1b1e28" : "#181b24";
        ctx.fillRect(x, y, TILE, TILE);

        ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
      }
    }
  }

  function drawCarpet() {
    const x = CARPET.col * TILE;
    const y = CARPET.row * TILE;
    const w = CARPET.w * TILE;
    const h = CARPET.h * TILE;

    // Crimson ceremonial carpet
    ctx.fillStyle = "#6e1922";
    ctx.fillRect(x, y, w, h);

    // Subtle inner runner weave
    ctx.fillStyle = "#7d1e28";
    ctx.fillRect(x + 10, y + 4, w - 20, h - 4);

    // Gold trim borders
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 3, y + 2, w - 6, h - 2);

    ctx.strokeStyle = "rgba(212, 175, 55, 0.35)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 10, y + 8, w - 20, h - 10);
  }

  function drawWallsAndEntrance() {
    // Wall base
    ctx.fillStyle = "#2b2f3d";
    ctx.fillRect(0, 0, CANVAS_W, TILE); // Top
    ctx.fillRect(0, 0, TILE, CANVAS_H); // Left
    ctx.fillRect(CANVAS_W - TILE, 0, TILE, CANVAS_H); // Right

    // Bottom wall left & right of entrance
    ctx.fillRect(0, CANVAS_H - TILE, ENTRANCE.col * TILE, TILE);
    const rightStart = (ENTRANCE.col + ENTRANCE.w) * TILE;
    ctx.fillRect(rightStart, CANVAS_H - TILE, CANVAS_W - rightStart, TILE);

    // Inner gold architectural trim along walls
    ctx.strokeStyle = "#8a7332";
    ctx.lineWidth = 2;
    ctx.strokeRect(TILE, TILE, CANVAS_W - TILE * 2, CANVAS_H - TILE * 2);

    // Main Entrance threshold (bottom center)
    const ex = ENTRANCE.col * TILE;
    const ey = ENTRANCE.row * TILE;
    const ew = ENTRANCE.w * TILE;
    ctx.fillStyle = "#232736";
    ctx.fillRect(ex, ey, ew, TILE);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 2;
    ctx.strokeRect(ex + 1, ey + 1, ew - 2, TILE - 2);

    // Entrance pillars
    ctx.fillStyle = "#3a4054";
    ctx.fillRect(ex - 10, ey - 4, 12, TILE + 4);
    ctx.fillRect(ex + ew - 2, ey - 4, 12, TILE + 4);

    ctx.fillStyle = "#d4af37";
    ctx.font = `bold 11px ${FONT}`;
    ctx.textAlign = "center";
    ctx.fillText(tr("tw.entrance"), ex + ew / 2, ey + 24);
  }

  function drawElevatorStairs() {
    const x = ELEVATOR.col * TILE;
    const y = ELEVATOR.row * TILE;
    const w = ELEVATOR.w * TILE;
    const h = ELEVATOR.h * TILE;

    // Recess frame
    ctx.fillStyle = "#12141b";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);

    // Left: Elevator doors
    const doorW = w * 0.44;
    ctx.fillStyle = "#252938";
    ctx.fillRect(x + 8, y + 26, doorW, h - 32);
    ctx.strokeStyle = "#6c738d";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 8, y + 26, doorW, h - 32);
    ctx.beginPath();
    ctx.moveTo(x + 8 + doorW / 2, y + 26);
    ctx.lineTo(x + 8 + doorW / 2, y + h - 6);
    ctx.stroke();

    // Right: Stairs steps
    const stairX = x + 16 + doorW;
    const stairW = w - (16 + doorW) - 8;
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#2f3447" : "#252938";
      ctx.fillRect(stairX, y + 26 + i * 12, stairW, 12);
    }
    ctx.strokeStyle = "#6c738d";
    ctx.strokeRect(stairX, y + 26, stairW, h - 32);

    // Header plaque
    ctx.fillStyle = "#191c27";
    ctx.fillRect(x + 6, y + 4, w - 12, 18);
    ctx.fillStyle = "#d4af37";
    ctx.font = `bold 11px ${FONT}`;
    ctx.textAlign = "center";
    ctx.fillText(tr("tw.elevator"), x + w / 2, y + 16);
  }

  function drawCornerFixtures() {
    // Bottom-left: Reception / Info Plaque
    const rx = RECEPTION.col * TILE;
    const ry = RECEPTION.row * TILE;
    const rw = RECEPTION.w * TILE;
    const rh = RECEPTION.h * TILE;

    ctx.fillStyle = "#242836";
    ctx.fillRect(rx, ry, rw, rh);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 2;
    ctx.strokeRect(rx + 2, ry + 2, rw - 4, rh - 4);

    ctx.fillStyle = "#32374a";
    ctx.fillRect(rx + 10, ry + 10, rw - 20, rh - 26);

    ctx.fillStyle = "#d4af37";
    ctx.font = `bold 11px ${FONT}`;
    ctx.textAlign = "center";
    ctx.fillText(tr("tw.info"), rx + rw / 2, ry + rh - 10);

    // Bottom-right: Hall Bench / Decor
    const bx = BENCH.col * TILE;
    const by = BENCH.row * TILE;
    const bw = BENCH.w * TILE;
    const bh = BENCH.h * TILE;

    // Bench seat
    ctx.fillStyle = "#3c2a21";
    ctx.fillRect(bx + 6, by + 16, bw - 36, bh - 30);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx + 6, by + 16, bw - 36, bh - 30);

    // Architectural planter decor next to bench
    ctx.fillStyle = "#2b3040";
    ctx.fillRect(bx + bw - 26, by + 12, 22, 22);
    ctx.strokeStyle = "#d4af37";
    ctx.strokeRect(bx + bw - 26, by + 12, 22, 22);
    ctx.fillStyle = "#2e5c3e";
    ctx.beginPath();
    ctx.arc(bx + bw - 15, by + 23, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#a6a29a";
    ctx.font = `bold 11px ${FONT}`;
    ctx.textAlign = "center";
    ctx.fillText(tr("tw.bench"), bx + (bw - 24) / 2, by + bh - 6);
  }

  function drawStatue(s) {
    const x = s.col * TILE;
    const y = s.row * TILE;
    const w = s.w * TILE; // 80px
    const h = s.h * TILE; // 80px

    const isHighlighted = s === nearbyStatue || s === hoveredStatue;

    // Floor shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
    ctx.fillRect(x + 4, y + h - 8, w - 8, 12);

    // Dark stone/marble 2x2 pedestal
    ctx.fillStyle = "#222532";
    ctx.fillRect(x + 2, y + 18, w - 4, h - 20);

    // Pedestal top marble slab
    ctx.fillStyle = "#303547";
    ctx.fillRect(x + 6, y + 12, w - 12, 16);

    // Gold trim
    ctx.strokeStyle = isHighlighted ? "#ffe074" : "#d4af37";
    ctx.lineWidth = isHighlighted ? 2.5 : 2;
    ctx.strokeRect(x + 2, y + 18, w - 4, h - 20);
    ctx.strokeRect(x + 6, y + 12, w - 12, 16);


    // Tall monument statue (~1.7x fruckee height) only when a sprite or honoree is assigned
    if (s.spriteImg && s.spriteImg.loaded && !s.spriteImg.failed) {
      ctx.drawImage(s.spriteImg, x + 8, y - 34, w - 16, 66);
    } else if (isAssigned(s)) {
      const cx = x + w / 2;
      const baseTop = y + 18;

      // Monument silhouette placeholder (clean geometric/architectural plinth + figure)
      ctx.fillStyle = isHighlighted ? "#c5cbd8" : "#98a0b3";
      // Torso / cloak block
      ctx.beginPath();
      ctx.moveTo(cx - 16, baseTop);
      ctx.lineTo(cx - 12, baseTop - 36);
      ctx.lineTo(cx + 12, baseTop - 36);
      ctx.lineTo(cx + 16, baseTop);
      ctx.closePath();
      ctx.fill();

      // Shoulders
      ctx.fillRect(cx - 15, baseTop - 36, 30, 8);

      // Head silhouette
      ctx.beginPath();
      ctx.arc(cx, baseTop - 47, 9, 0, Math.PI * 2);
      ctx.fill();

      // Subtle architectural highlight edge
      ctx.strokeStyle = isHighlighted ? "#fff3c4" : "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Nameplate on front of pedestal
    ctx.fillStyle = "#12141c";
    ctx.fillRect(x + 10, y + h - 24, w - 20, 16);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 10, y + h - 24, w - 20, 16);

    ctx.fillStyle = "#f2efe9";
    ctx.font = `bold 11px ${FONT}`;
    ctx.textAlign = "center";
    ctx.fillText(s.id, x + w / 2, y + h - 12);
  }

  function drawPlayer() {
    const cx = player.x + player.size / 2;
    const feet = player.y + player.size - 3;

    ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
    ctx.beginPath();
    ctx.ellipse(cx, feet, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    const dx = Math.round(cx - DRAW / 2), dy = Math.round(feet - DRAW + 2);
    if (mySprite && mySprite.sheet) {
      const frame = player.moving ? CYCLE[Math.floor(player.anim) % 4] : 0;
      ctx.drawImage(mySprite.img, frame * F, player.dir * F, F, F, dx, dy, DRAW, DRAW);
    } else if (mySprite) {
      ctx.drawImage(mySprite.img, 0, 0, mySprite.img.width, mySprite.img.height, dx, dy, DRAW, DRAW);
    } else {
      ctx.fillStyle = "#ffd166"; ctx.strokeStyle = "#1d2340"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, feet - 16, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // name tag, like the town
    ctx.font = `bold 12px ${FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    const labelW = ctx.measureText(player.name).width + 12;
    ctx.fillStyle = "rgba(20, 24, 36, 0.85)";
    ctx.fillRect(Math.round(cx - labelW / 2), dy - 16, Math.round(labelW), 17);
    ctx.fillStyle = "#ffd166";
    ctx.fillText(player.name, cx, dy - 3);
  }

  function drawInspectPrompt(statue) {
    if (!statue || activeModalStatue || isTouch) return;   // phones use the hand button, like the town
    const cx = (statue.col + statue.w / 2) * TILE;
    const topY = statue.row * TILE - 42;
    const text = tr("tw.inspect");

    ctx.font = `bold 13px ${FONT}`;
    const boxW = ctx.measureText(text).width + 20;
    const boxH = 22;
    const boxX = cx - boxW / 2;
    const boxY = Math.max(6, topY);

    ctx.fillStyle = "rgba(15, 17, 24, 0.94)";
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    ctx.fillStyle = "#ffe074";
    ctx.textAlign = "center";
    ctx.fillText(text, cx, boxY + 16);
  }

  function render() {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    drawFloor();
    drawCarpet();
    drawWallsAndEntrance();
    drawElevatorStairs();
    drawCornerFixtures();

    // statues and me sorted by their bottom edge, so I can walk behind a statue's head
    const drawables = [
      ...statues.map((s) => ({ sortY: (s.row + s.h) * TILE, draw: () => drawStatue(s) })),
      { sortY: player.y + player.size, draw: drawPlayer }
    ];
    drawables.sort((a, b) => a.sortY - b.sortY);
    for (const item of drawables) item.draw();

    drawInspectPrompt(nearbyStatue);
    drawJoy();
  }

  // the floating joystick, drawn over the whole screen exactly like the town's
  function drawJoy() {
    const dpr = window.devicePixelRatio || 1, w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
    if (joyCv.width !== w || joyCv.height !== h) { joyCv.width = w; joyCv.height = h; }
    jctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    jctx.clearRect(0, 0, innerWidth, innerHeight);
    if (!joy.on) return;
    jctx.fillStyle = "rgba(255,255,255,.12)"; jctx.strokeStyle = "rgba(255,255,255,.4)"; jctx.lineWidth = 2;
    jctx.beginPath(); jctx.arc(joy.bx, joy.by, 44, 0, Math.PI * 2); jctx.fill(); jctx.stroke();
    const jx = joy.x - joy.bx, jy = joy.y - joy.by, l = Math.hypot(jx, jy), m = l > 44 ? 44 / l : 1;
    jctx.fillStyle = "rgba(255,209,102,.85)";
    jctx.beginPath(); jctx.arc(joy.bx + jx * m, joy.by + jy * m, 18, 0, Math.PI * 2); jctx.fill();
  }

  // ---------- main loop ----------
  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    updatePlayer(dt);
    render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
