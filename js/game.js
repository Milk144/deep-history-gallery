// From Predators to Monsters: game engine.
// Content lives in content.js, layout in rooms.js, pixel art in sprites.js and room-art.js.
(() => {
  "use strict";

  const U = 6;                       // screen pixels per game pixel
  const VIEW_W = 160, VIEW_H = 100;  // visible game pixels
  const SPEED = 48;                  // game pixels per second
  const NEAR = 32;                   // how close you must be to press E

  const $ = (id) => document.getElementById(id);
  const canvas = $("world");
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  const S = {
    screen: "title",
    char: "dan",
    room: "lobby",
    x: 40, y: 73,
    camX: 0,
    visited: new Set(),
    keys: {},
    near: null,
    hover: null,
    moving: false,
    dir: "down",
    sitting: false,
    pushT: 0,
    animT: 0,
    mouse: null,
  };
  const images = {};

  // ---------- screens ----------
  const SCREENS = ["title", "select", "howto", "loading", "closeup", "missed", "end"];
  function show(name) {
    S.screen = name;
    SCREENS.forEach((s) => ($(s).hidden = s !== name));
    const playing = name === "play";
    $("hud").hidden = !(playing || name === "closeup");
    $("hud").classList.toggle("lobby", S.room === "lobby");
    $("wallText").hidden = !(playing && S.room === "lobby");
    if (!playing) $("tooltip").hidden = true;
  }

  // ---------- drawing ----------
  function px(n) { return Math.round(n * U); }

  function fillPattern(p, x, y, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(px(x - S.camX), px(y), px(w), px(h));
    ctx.clip();
    const ox = p.ox || 0, oy = p.oy || 0;
    const sx = Math.floor((x - ox) / p.w) * p.w + ox;
    const sy = Math.floor((y - oy) / p.h) * p.h + oy;
    for (let ty = sy; ty < y + h; ty += p.h) {
      for (let tx = sx; tx < x + w; tx += p.w) {
        for (const r of p.rects) {
          ctx.fillStyle = r[4];
          ctx.fillRect(px(tx + r[0] - S.camX), px(ty + r[1]), px(r[2]), px(r[3]));
        }
      }
    }
    ctx.restore();
  }

  function drawRects(rects, ox, oy, patterns, useCam = true) {
    const cx = useCam ? S.camX : 0;
    for (const r of rects) {
      if (typeof r[4] === "object") {
        fillPattern(patterns[r[4].pattern], ox + r[0], oy + r[1], r[2], r[3]);
        continue;
      }
      ctx.globalAlpha = r[5] == null ? 1 : r[5];
      ctx.fillStyle = r[4];
      ctx.fillRect(px(ox + r[0] - cx), px(oy + r[1]), px(r[2]), px(r[3]));
    }
    ctx.globalAlpha = 1;
  }

  function drawSprite(spriteName, imagePath, gx, gy) {
    const img = imagePath && images[imagePath];
    if (img && img.complete && img.naturalWidth) {
      ctx.drawImage(img, px(gx - S.camX), px(gy), img.naturalWidth * U, img.naturalHeight * U);
    } else {
      drawRects(SPRITES[spriteName] || [], gx, gy, {});
    }
  }

  // Draw a text-grid sprite (see characters.js). flip mirrors it left-right.
  function drawGrid(rows, pal, gx, gy, flip) {
    const w = rows[0].length;
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      for (let c = 0; c < w; c++) {
        const ch = row[c];
        if (ch === ".") continue;
        ctx.fillStyle = pal[ch] || "#ff00ff";
        const cx = flip ? w - 1 - c : c;
        ctx.fillRect(px(gx + cx - S.camX), px(gy + r), U, U);
      }
    }
  }

  function drawPlayer() {
    const c = CONTENT.characters[S.char];
    const art = CHARACTER_ART[c.sprite];
    const room = ROOMS[S.room];
    const frame = Math.floor(S.animT * 8) % 2;   // alternates while walking
    if (room.view === "side") {
      const y = room.floorY - 27;
      if (!S.moving) { drawSprite(c.sprite, c.image, S.x - 8, y); return; }
      const legs = CHARACTER_ART.bigLegs[frame === 0 ? 1 : 0];
      drawGrid(art.bigSide.concat(legs), art.palette, S.x - 8, y, S.dir === "left");
      return;
    }
    const L = CHARACTER_ART.smallLegs;
    if (S.sitting) {
      // came from above: sit facing the screen; came from below: sit with your back to it
      if (S.sitDir === "down") drawGrid(art.small.down.concat(CHARACTER_ART.sitLegs), art.palette, S.x - 5, S.y - 13, false);
      else drawGrid(art.small.up.concat(CHARACTER_ART.sitLegsBack), art.palette, S.x - 5, S.y - 11, false);
      return;
    }
    let upper, legs, flip = false;
    if (S.dir === "left" || S.dir === "right") {
      upper = art.small.side;
      legs = S.moving ? L.side[frame === 0 ? 1 : 0] : L.side[0];
      flip = S.dir === "left";
    } else {
      upper = S.dir === "up" ? art.small.up : art.small.down;
      legs = S.moving ? L.front[1 + frame] : L.front[0];
    }
    drawGrid(upper.concat(legs), art.palette, S.x - 5, S.y - 15, flip);
  }

  // Objects are drawn at 60% size: rendered once to a small canvas, then scaled.
  const OBJ_SCALE = 0.6;
  const objCache = {};
  function objectCanvas(o) {
    const key = o.image || o.sprite;
    if (objCache[key]) return objCache[key];
    const img = o.image && images[o.image];
    if (o.image && !(img && img.naturalWidth)) return null;
    const cv = document.createElement("canvas");
    cv.width = img ? img.naturalWidth : 24;
    cv.height = img ? img.naturalHeight : 24;
    const c2 = cv.getContext("2d");
    if (img) c2.drawImage(img, 0, 0);
    else for (const r of SPRITES[o.sprite]) { c2.globalAlpha = r[5] == null ? 1 : r[5]; c2.fillStyle = r[4]; c2.fillRect(r[0], r[1], r[2], r[3]); }
    return (objCache[key] = cv);
  }
  function objectBox(o) {
    const size = 24 * (o.scale || OBJ_SCALE), inset = (24 - size) / 2;
    return { x: o.x + inset, y: o.y + 24 - size, size };
  }
  function drawObject(o) {
    const cv = objectCanvas(o);
    if (!cv) return;
    const b = objectBox(o);
    const s = o.scale || OBJ_SCALE;
    ctx.drawImage(cv, px(b.x - S.camX), px(b.y), Math.round(cv.width * s * U), Math.round(cv.height * s * U));
  }

  function render() {
    const room = ROOMS[S.room];
    const art = ROOM_ART[S.room];
    ctx.fillStyle = "#1a1410";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const bg = room.background && images[room.background];
    if (bg && bg.naturalWidth) ctx.drawImage(bg, px(-S.camX), 0, bg.naturalWidth * U, bg.naturalHeight * U);
    else drawRects(art.bg, 0, 0, art.patterns);

    // depth-sort objects and the player by their feet
    const items = room.objects.map((o) => ({ y: o.y + 30, draw: () => drawObject(o) }));
    if (room.view === "top") items.push({ y: S.y, draw: drawPlayer });
    items.sort((a, b) => a.y - b.y).forEach((i) => i.draw());
    if (room.view === "side") drawPlayer();

    drawRects(art.fg, 0, 0, art.patterns);
    updateHud();
  }

  // ---------- HUD ----------
  function buildDoorLabels() {
    const box = $("doorLabels");
    box.innerHTML = "";
    for (const d of ROOMS[S.room].doors) {
      if (!d.label) continue;
      const el = document.createElement("div");
      el.className = "door-label" + (d.exit ? " exit" : "") + (S.room === "lobby" ? " dark" : "");
      el.textContent = d.label;
      el.dataset.x = d.labelAt.x;
      el.style.top = px(d.labelAt.y) + "px";
      box.appendChild(el);
    }
  }

  function updateHud() {
    const room = ROOMS[S.room];
    $("roomName").textContent = room.name;
    $("tracker").textContent = `VIEWED ${S.visited.size}/${OBJECT_ORDER.length}`;
    for (const el of $("doorLabels").children) el.style.left = px(+el.dataset.x - S.camX) + "px";

    const prompt = $("prompt");
    if (S.screen !== "play") { prompt.hidden = true; return; }
    if (room.view === "side") {
      const d = doorAt(S.x);
      prompt.hidden = !d;
      if (d) {
        $("promptText").textContent = "ENTER " + d.label;
        prompt.firstElementChild.textContent = "W";
        prompt.style.left = px(S.x - S.camX) + "px";
        prompt.style.top = px(room.floorY - 34) + "px";
      }
    } else {
      const o = room.objects.find((ob) => ob.id === S.near);
      prompt.hidden = !o;
      if (o) {
        prompt.firstElementChild.textContent = "E";
        $("promptText").textContent = "INSPECT";
        prompt.style.left = px(o.x + 12 - S.camX) + "px";
        prompt.style.top = px(objectBox(o).y) - 32 + "px";
      }
    }
  }

  // ---------- movement & collision ----------
  function hits(b, x, y) {
    // feet box: 6 wide, 3 tall
    return x + 3 > b.x && x - 3 < b.x + b.w && y > b.y && y - 3 < b.y + b.h;
  }

  function canStand(room, x, y) {
    const f = room.floor;
    let ok = x - 3 >= f.x1 && x + 3 <= f.x2 && y - 3 >= f.y1 && y <= f.y2;
    if (!ok) {
      for (const d of room.doors) {
        if (x - 3 < d.x1 || x + 3 > d.x2) continue;
        if (d.side === "bottom" && y > f.y2 - 4 && y <= 100) ok = true;
        if (d.side === "top" && y < f.y1 + 4 && y >= 8) ok = true;
      }
    }
    if (!ok) return false;
    return !room.blocks.some((b) => hits(b, x, y));
  }

  function doorAt(x) {
    return ROOMS[S.room].doors.find((d) => x >= d.x1 && x <= d.x2);
  }

  function enterRoom(name, spawn) {
    S.room = name;
    const room = ROOMS[name];
    if (room.view === "side") { S.x = spawn ? spawn.x : room.start.x; S.y = room.floorY; }
    else { S.x = spawn.x; S.y = spawn.y; }
    S.near = null;
    S.dir = "down";
    S.sitting = false;
    $("hud").classList.toggle("lobby", name === "lobby");
    buildDoorLabels();
    $("wallText").hidden = !(S.screen === "play" && name === "lobby");
    updateCamera();
  }

  function updateCamera() {
    const w = ROOMS[S.room].width;
    S.camX = Math.max(0, Math.min(w - VIEW_W, S.x - VIEW_W / 2));
  }

  function step(dt) {
    const room = ROOMS[S.room];
    const k = S.keys;
    let dx = (k.d || k.arrowright ? 1 : 0) - (k.a || k.arrowleft ? 1 : 0);
    let dy = room.view === "top" ? (k.s || k.arrowdown ? 1 : 0) - (k.w || k.arrowup ? 1 : 0) : 0;
    if (S.sitting) return;              // stay seated until a fresh move key press (see keydown)
    S.moving = !!(dx || dy);
    if (S.moving) S.animT += dt;
    if (dx > 0) S.dir = "right"; else if (dx < 0) S.dir = "left";
    else if (dy < 0) S.dir = "up"; else if (dy > 0) S.dir = "down";
    if (dx && dy) { dx *= Math.SQRT1_2; dy *= Math.SQRT1_2; }

    if (room.view === "side") {
      S.x = Math.max(room.minX, Math.min(room.maxX, S.x + dx * SPEED * dt));
    } else {
      const nx = S.x + dx * SPEED * dt, ny = S.y + dy * SPEED * dt;
      if (canStand(room, nx, S.y)) S.x = nx;
      const movedY = canStand(room, S.x, ny);
      if (movedY) S.y = ny;
      // Easter egg: lean into a bench for a moment and you sit down on it
      const seat = room.seat;
      if (seat && dy && !dx && !movedY && S.x >= seat.x1 && S.x <= seat.x2) {
        S.pushT += dt;
        if (S.pushT > 0.5) { S.sitting = true; S.sitDir = dy > 0 ? "down" : "up"; S.pushT = 0; S.moving = false; S.y = seat.y; S.dir = S.sitDir; return; }
      } else S.pushT = 0;
      // walked through a doorway?
      for (const d of room.doors) {
        if (S.x < d.x1 || S.x > d.x2) continue;
        if ((d.side === "bottom" && S.y > room.floor.y2 + 5) || (d.side === "top" && S.y < room.floor.y1 - 6)) {
          useDoor(d);
          return;
        }
      }
      // nearest object within reach
      let best = null, bestD = NEAR;
      for (const o of room.objects) {
        const dist = Math.hypot(S.x - (o.x + 12), S.y - (o.y + 30));
        if (dist < bestD) { best = o.id; bestD = dist; }
      }
      S.near = best;
    }
    updateCamera();
  }

  function useDoor(d) {
    if (d.exit) { leaveGallery(); return; }
    enterRoom(d.to, d.spawn);
  }

  // ---------- objects ----------
  function tombHtml(id) {
    const t = CONTENT.objects[id].tombstone;
    return `<span class="t">${t[0]}</span>` + t.slice(1).map((l) => `<span>${l}</span>`).join("");
  }

  function openCloseup(id) {
    const o = CONTENT.objects[id];
    S.visited.add(id);
    S.current = id;
    S.slide = 0;
    showSlide();
    $("cuTomb").innerHTML = tombHtml(id);
    $("cuDesc").textContent = o.description;
    $("tooltip").hidden = true;
    show("closeup");
  }

  // Close-up photos: one image, or a carousel when an object has several
  function photosOf(id) {
    const o = CONTENT.objects[id];
    return o.photos || (o.photo ? [o.photo] : []);
  }
  function showSlide() {
    const list = photosOf(S.current);
    const box = $("cuPhoto");
    if (!list.length) { box.innerHTML = "[photo]"; return; }
    S.slide = (S.slide + list.length) % list.length;
    const name = CONTENT.objects[S.current].tombstone[0].replace(/<[^>]+>/g, "");
    let html = `<img src="${list[S.slide]}" alt="Photo ${S.slide + 1} of ${list.length}: ${name}">`;
    if (list.length > 1) {
      html += `<button class="cu-arrow left" aria-label="Previous photo" data-step="-1">‹</button>` +
              `<button class="cu-arrow right" aria-label="Next photo" data-step="1">›</button>` +
              `<div class="cu-dots">` + list.map((_, i) => `<span class="${i === S.slide ? "on" : ""}"></span>`).join("") + `</div>`;
    }
    box.innerHTML = html;
    box.querySelectorAll(".cu-arrow").forEach((b) => (b.onclick = () => { S.slide += +b.dataset.step; showSlide(); }));
  }

  function closeOverlay() {
    show("play");
    $("wallText").hidden = S.room !== "lobby";
  }

  function objectUnderMouse() {
    if (!S.mouse || S.screen !== "play") return null;
    const room = ROOMS[S.room];
    const gx = S.mouse.x / U + S.camX, gy = S.mouse.y / U;
    return room.objects.find((o) => {
      const b = objectBox(o);
      return gx >= b.x && gx <= b.x + b.size && gy >= b.y && gy <= b.y + b.size;
    }) || null;
  }

  function updateTooltip() {
    const tip = $("tooltip");
    const o = objectUnderMouse();
    S.hover = o ? o.id : null;
    canvas.style.cursor = o ? "pointer" : "default";
    if (!o) { tip.hidden = true; return; }
    tip.innerHTML = tombHtml(o.id).replace(/<span>/g, "<span>") + `<span class="h">click or E to open</span>`;
    tip.hidden = false;
    let left = S.mouse.x + 18, top = S.mouse.y - 20;
    if (left + 230 > 960) left = S.mouse.x - 240;
    if (top + tip.offsetHeight > 590) top = 590 - tip.offsetHeight;
    tip.style.left = left + "px";
    tip.style.top = Math.max(8, top) + "px";
  }

  // ---------- map, exit, end ----------
  // ---------- minimap (top right, toggled by clicking the VIEWED counter) ----------
  function updateMinimap() {
    const mm = $("minimap");
    if (mm.hidden) return;
    mm.querySelectorAll(".mroom").forEach((el) => el.classList.toggle("here", el.dataset.room === S.room));
    const spot = (roomId, gx, gy) => {
      const el = mm.querySelector(`.mroom[data-room="${roomId}"]`);
      return {
        x: el.offsetLeft + 5 + (gx / ROOMS[roomId].width) * (el.offsetWidth - 10),
        y: el.offsetTop + 5 + (gy / 100) * (el.offsetHeight - 10)
      };
    };
    let html = "";
    for (const id of OBJECT_ORDER) {
      const roomId = OBJECT_ROOM[id];
      const o = ROOMS[roomId].objects.find((ob) => ob.id === id);
      const p = spot(roomId, o.x + 12, o.y + 20);
      html += `<span class="dot ${S.visited.has(id) ? "seen" : "unseen"}" style="left:${p.x}px;top:${p.y}px"></span>`;
    }
    const me = S.room === "lobby" ? spot("lobby", S.x, 50) : spot(S.room, S.x, S.y);
    html += `<span class="dot you" style="left:${me.x}px;top:${me.y}px"></span>`;
    $("miniDots").innerHTML = html;
  }

  function leaveGallery() {
    const missed = OBJECT_ORDER.filter((id) => !S.visited.has(id));
    if (missed.length) {
      $("missedText").textContent = `You haven't looked at ${missed.length} object${missed.length > 1 ? "s" : ""} yet:`;
      $("missedList").innerHTML = missed.map((id) =>
        `<li>${CONTENT.objects[id].tombstone[0].replace(/<[^>]+>/g, "")} (${ROOMS[OBJECT_ROOM[id]].name.toLowerCase().replace("room", "Room")})</li>`).join("");
      S.y = ROOMS.room3.floor.y2 - 2;
      show("missed");
    } else finish();
  }

  function finish() {
    $("endTitle").textContent = CONTENT.title;
    $("endCount").textContent = `You viewed ${S.visited.size} of ${OBJECT_ORDER.length} objects.`;
    show("end");
  }

  function resetGame() {
    S.visited.clear();
    $("minimap").hidden = true;
    show("title");
  }

  // ---------- character select ----------
  function drawCardSprites() {
    document.querySelectorAll(".card").forEach((card) => {
      const c = card.querySelector("canvas").getContext("2d");
      c.imageSmoothingEnabled = false;
      c.clearRect(0, 0, 160, 280);
      const ch = CONTENT.characters[card.dataset.char];
      const img = ch.image && images[ch.image];
      if (img && img.naturalWidth) { c.drawImage(img, 0, 0, 160, 280); return; }
      for (const r of SPRITES[ch.sprite]) { c.fillStyle = r[4]; c.fillRect(r[0] * 10, r[1] * 10, r[2] * 10, r[3] * 10); }
    });
  }

  function pick(name) {
    S.char = name;
    document.querySelectorAll(".card").forEach((c) => c.classList.toggle("selected", c.dataset.char === name));
    $("playBtn").textContent = "PLAY AS " + CONTENT.characters[name].name.toUpperCase();
  }

  // ---------- loading ----------
  function preload(done) {
    const paths = new Set();
    Object.keys(CONTENT.objects).forEach((id) => photosOf(id).forEach((p) => paths.add(p)));
    Object.values(CONTENT.characters).forEach((c) => c.image && paths.add(c.image));
    Object.values(ROOMS).forEach((r) => {
      r.background && paths.add(r.background);
      r.objects.forEach((o) => o.image && paths.add(o.image));
    });
    const list = [...paths];
    let n = 0;
    const tick = () => {
      n++;
      $("barFill").style.width = Math.round((n / Math.max(1, list.length)) * 100) + "%";
      if (n >= list.length) setTimeout(done, 300);
    };
    if (!list.length) { $("barFill").style.width = "100%"; setTimeout(done, 300); return; }
    list.forEach((p) => {
      if (images[p]) { tick(); return; }
      const img = new Image();
      img.onload = img.onerror = tick;
      img.src = p;
      images[p] = img;
    });
  }

  function startGame() {
    show("loading");
    preload(() => {
      show("play");
      enterRoom("lobby");
      $("wallText").hidden = false;
    });
  }

  // ---------- input ----------
  window.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) e.preventDefault();
    S.keys[key] = true;
    if (e.repeat) return;
    if (S.sitting && ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
      S.sitting = false;
      const seat = ROOMS[S.room].seat;
      S.y = S.sitDir === "down" ? seat.standAbove : seat.standBelow;
    }

    switch (S.screen) {
      case "title":
        if (key === "enter") { show("select"); drawCardSprites(); }
        break;
      case "select":
        if (key === "a" || key === "arrowleft") pick("dan");
        if (key === "d" || key === "arrowright") pick("matt");
        if (key === "enter") show("howto");
        break;
      case "howto":
        if (key === "enter") startGame();
        break;
      case "play": {
        const room = ROOMS[S.room];
        if (room.view === "side" && (key === "w" || key === "arrowup")) {
          const d = doorAt(S.x);
          if (d) enterRoom(d.to, d.spawn);
        } else if (key === "e" && S.near) openCloseup(S.near);
        break;
      }
      case "closeup":
        if (key === "escape" || key === "e") closeOverlay();
        else if ((key === "arrowleft" || key === "a") && photosOf(S.current).length > 1) { S.slide--; showSlide(); }
        else if ((key === "arrowright" || key === "d") && photosOf(S.current).length > 1) { S.slide++; showSlide(); }
        break;
      case "missed":
        if (key === "escape") closeOverlay();
        break;
    }
  });
  window.addEventListener("keyup", (e) => { S.keys[e.key.toLowerCase()] = false; });
  window.addEventListener("blur", () => { S.keys = {}; });

  canvas.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    S.mouse = { x: (e.clientX - r.left) * (960 / r.width), y: (e.clientY - r.top) * (600 / r.height) };
  });
  canvas.addEventListener("mouseleave", () => { S.mouse = null; });
  canvas.addEventListener("click", () => {
    const o = objectUnderMouse();
    if (o) openCloseup(o.id);
  });

  $("startBtn").onclick = () => { show("select"); drawCardSprites(); };
  document.querySelectorAll(".card").forEach((c) => (c.onclick = () => pick(c.dataset.char)));
  $("playBtn").onclick = () => show("howto");
  $("beginBtn").onclick = startGame;
  $("tracker").onclick = () => { $("minimap").hidden = !$("minimap").hidden; updateMinimap(); };
  $("cuBack").onclick = closeOverlay;
  $("goBackBtn").onclick = closeOverlay;
  $("finishBtn").onclick = finish;
  $("againBtn").onclick = resetGame;

  // ---------- fit to window ----------
  function fit() {
    const s = Math.min(window.innerWidth / 960, window.innerHeight / 600);
    $("game").style.transform = `scale(${s})`;
  }
  window.addEventListener("resize", fit);
  fit();

  // ---------- text ----------
  $("titleText").textContent = CONTENT.title;
  $("subtitleText").textContent = CONTENT.subtitle;
  $("wallTitle").textContent = CONTENT.title;
  $("wallBody").textContent = CONTENT.wallText;
  pick("dan");

  // ---------- main loop ----------
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (S.screen === "play") {
      step(dt);
      updateTooltip();
    }
    if (["play", "closeup", "missed"].includes(S.screen)) render();
    if (S.screen === "play") updateMinimap();
    requestAnimationFrame(loop);
  }
  show("title");
  requestAnimationFrame(loop);

  // for quick testing from the browser console
  window.GAME = { state: S, enterRoom, openCloseup };
})();
