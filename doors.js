'use strict';
/* =========================================================
   THE LOST WATCH — Puertas
   A las casas y tiendas se entra caminando hasta la puerta, sin pulsar nada.
   Si está cerrada, el gnomo lo dice y se queda fuera.
   (Más adelante, los sitios restringidos pedirán un código o una tarjeta.)
   ========================================================= */
const doorState = { cool: 0, closedMsg: 0 };
const _updateDoors = update;
update = function (dt) {
  _updateDoors(dt);
  if (state !== 'play' || scene !== 'town') return;
  doorState.cool = Math.max(0, doorState.cool - dt);
  doorState.closedMsg = Math.max(0, doorState.closedMsg - dt);
  if (doorState.cool > 0 || player.hidden || fishing) return;
  // hay que ir hacia la puerta (hacia arriba), no basta con pasar por delante
  if (!player.wasInput || Math.sin(player.dir) > -0.5) return;
  for (const id in ROOMS) {
    const def = ROOMS[id];
    if ((def.zone || 'town') !== zoneId) continue;
    const d = doorPos(def.house);
    if (Math.abs(player.x - d.x) > 18 || player.y - d.y > 16 || player.y - d.y < -30) continue;
    if (inHours(ERA.hours[def.hoursKey])) { doorState.cool = 1.5; enterRoom(id); }
    else if (doorState.closedMsg <= 0) { doorState.closedMsg = 3; enterRoom(id); }   // dice que está cerrado
    return;
  }
};
// al salir de una casa, un momento sin volver a entrar
const _leaveRoomDoors = leaveRoom;
leaveRoom = function () { doorState.cool = 1.2; _leaveRoomDoors(); };

// ---------- LA HABITACIÓN EN SU SITIO ----------
// La habitación se dibuja encima de su casa, en el pueblo de verdad y con la misma cámara:
// al entrar o salir no cambia el plano. Los alrededores se ven difuminados y más oscuros.
const blurCv = document.createElement('canvas'), blurCtx = blurCv.getContext('2d');
let roomCam = null;
// desplazamiento habitación → pueblo: la entrada de la habitación cae justo en la puerta de la casa
function roomOffset() {
  const def = ROOMS[room.id], d = doorPos(def.house), sp = R(...def.spawn);
  return { x: d.x - sp.x, y: d.y - 22 - sp.y };
}
function townCam(px, py) {
  let camX = px - vw / 2, camY = py - 30 - vh / 2;
  camX = vw >= WW ? (WW - vw) / 2 : clamp(camX, 0, WW - vw);
  camY = vh >= WH ? (WH - vh) / 2 : clamp(camY, 0, WH - vh);
  return { x: camX, y: camY };
}
function drawRoomBackdrop() {
  roomCam = null;
  if (!room || !ROOMS[room.id] || !townMap) { ctx.fillStyle = '#1d1510'; ctx.fillRect(0, 0, cv.width, cv.height); return; }
  const off = roomOffset();
  const keep = { scene, map, x: player.x, y: player.y, hidden: player.hidden, inField: player.inField, shake: camShake };
  const savedBubbles = bubbles.splice(0), savedParts = parts.splice(0);
  try {
    scene = 'town'; map = townMap; camShake = 0;
    player.x = keep.x + off.x; player.y = keep.y + off.y; player.hidden = true; player.inField = false;
    render();                                   // el pueblo, tal cual está ahora
    const c = townCam(player.x, player.y);
    roomCam = { x: c.x - off.x, y: c.y - off.y };
  } finally {
    scene = keep.scene; map = keep.map; player.x = keep.x; player.y = keep.y; player.hidden = keep.hidden; player.inField = keep.inField; camShake = keep.shake;
    bubbles.push(...savedBubbles); parts.push(...savedParts);
  }
  // difuminado barato: se reduce y se vuelve a ampliar
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const bw = Math.max(1, Math.round(cv.width / 5)), bh = Math.max(1, Math.round(cv.height / 5));
  if (blurCv.width !== bw || blurCv.height !== bh) { blurCv.width = bw; blurCv.height = bh; }
  blurCtx.imageSmoothingEnabled = true; blurCtx.imageSmoothingQuality = 'high';
  blurCtx.filter = 'blur(1.6px)'; blurCtx.drawImage(cv, 0, 0, bw, bh); blurCtx.filter = 'none';
  ctx.imageSmoothingEnabled = true; ctx.drawImage(blurCv, 0, 0, cv.width, cv.height);
  const night = hour >= 20 || hour < 6;
  ctx.fillStyle = night ? 'rgba(8,8,24,.55)' : 'rgba(20,14,10,.42)'; ctx.fillRect(0, 0, cv.width, cv.height);
}
// sin fundido a negro al entrar y salir: el plano no cambia
let noFade = false;
const _fadeSwapDoors = fadeSwap;
fadeSwap = function (fn) { if (noFade) { fn(); return; } _fadeSwapDoors(fn); };

// ---------- ANIMACIÓN DE LA PUERTA ----------
// Al entrar: la puerta se abre hacia dentro, el gnomo cruza y se funde. Al salir: aparece en la puerta abierta y se cierra detrás.
const doorAnim = { house: -1, o: 0, target: 0, wait: 0 };
let doorway = null;   // entrada en curso: { id, t }
const _enterRoomDoors = enterRoom;
enterRoom = function (id) {
  const def = ROOMS[id];
  if (scene !== 'town' || state !== 'play' || !inHours(ERA.hours[def.hoursKey])) { _enterRoomDoors(id); return; }
  const d = doorPos(def.house);
  doorway = { id, t: 0, x: d.x, y: d.y };
  Object.assign(doorAnim, { house: def.house, o: 0, target: 1, wait: 0 });
  player.vx = player.vy = 0; player.dir = -Math.PI / 2;
  state = 'doorway'; sfx('door');
};
const _leaveRoomAnim = leaveRoom;
leaveRoom = function () {
  if (state !== 'play') return;
  const h = room && ROOMS[room.id] ? ROOMS[room.id].house : -1;
  noFade = true; try { _leaveRoomAnim(); } finally { noFade = false; }
  // sale por la puerta abierta, que se cierra detrás al poco
  Object.assign(doorAnim, { house: h, o: 1, target: 0, wait: 0.45 });
};
const _tickDoors = tickAnims;
tickAnims = function (dt) {
  _tickDoors(dt);
  if (doorAnim.wait > 0) doorAnim.wait -= dt;
  else if (doorAnim.o !== doorAnim.target) {
    const was = doorAnim.o;
    doorAnim.o = doorAnim.target > doorAnim.o ? Math.min(1, doorAnim.o + dt * 3.2) : Math.max(0, doorAnim.o - dt * 2.6);
    if (doorAnim.target === 0 && doorAnim.o === 0 && was > 0 && actx) noise(actx.currentTime, .12, { vol: .1, freq: 280 });   // clac al cerrarse
  }
  if (state === 'doorway' && doorway) {
    doorway.t += dt;
    if (doorAnim.o > 0.7) {   // cruza la puerta andando
      const ty = doorway.y - 22;
      player.x += (doorway.x - player.x) * Math.min(1, dt * 10);
      if (player.y > ty) { player.y = Math.max(ty, player.y - 70 * dt); player.step += 70 * dt; player.moving = true; }
    }
    if (doorway.t > 0.75) {
      const id = doorway.id; doorway = null; state = 'play';
      noFade = true; try { _enterRoomDoors(id); } finally { noFade = false; }
      doorAnim.o = 0; doorAnim.target = 0;
    }
  }
};
// se dibuja encima de la fachada: hueco oscuro con luz cálida y la hoja girando sobre la bisagra
const _drawHouseDoor = drawHouseDyn;
drawHouseDyn = function (h, i) {
  _drawHouseDoor(h, i);
  if (doorAnim.house !== i || doorAnim.o <= 0 || scene !== 'town') return;
  const G = houseGeom(h), dx = h.x * TILE + G.doorX, dy = h.y * TILE + G.doorY, o = doorAnim.o;
  const arch = (c, x0, w) => { c.beginPath(); c.moveTo(x0, dy + 34); c.lineTo(x0, dy + 12); c.arc(x0 + w / 2, dy + 12, w / 2, Math.PI, 0); c.lineTo(x0 + w, dy + 34); c.closePath(); };
  // hueco: interior en penumbra con luz cálida del fondo
  arch(ctx, dx, 24);
  const g = ctx.createLinearGradient(0, dy, 0, dy + 34); g.addColorStop(0, '#2a1a10'); g.addColorStop(1, '#6a4422');
  fs(ctx, g, OUTL, 2);
  ctx.save(); arch(ctx, dx, 24); ctx.clip();
  ctx.globalAlpha = 0.55 * o; ell(ctx, dx + 12, dy + 30, 14, 6); ctx.fillStyle = '#ffd890'; ctx.fill(); ctx.globalAlpha = 1;
  ctx.restore();
  // hoja de la puerta: se estrecha hacia la bisagra (izquierda) al abrirse hacia dentro
  const w = 24 * Math.cos(o * Math.PI * 0.45);
  if (w > 1) {
    ctx.beginPath(); ctx.moveTo(dx, dy + 34); ctx.lineTo(dx, dy + 12);
    ctx.quadraticCurveTo(dx, dy, dx + w * 0.5, dy + 1 + o * 2); ctx.quadraticCurveTo(dx + w, dy + 2 + o * 3, dx + w, dy + 12 + o * 2);
    ctx.lineTo(dx + w, dy + 33 - o * 2); ctx.closePath();
    fs(ctx, shade('#8a5a33', -0.25 * o), OUTL, 1.6);
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1;
    for (let k = 6; k < 24; k += 6) { const xx = dx + k * w / 24; ctx.beginPath(); ctx.moveTo(xx, dy + 5); ctx.lineTo(xx, dy + 32); ctx.stroke(); }
    circ(ctx, dx + w * 0.75, dy + 21, 1.6); ctx.fillStyle = '#f2c230'; ctx.fill();
  }
  // luz que sale al suelo mientras está abierta
  ctx.save(); ctx.globalAlpha = 0.35 * o; ctx.beginPath(); ctx.moveTo(dx + 2, dy + 34); ctx.lineTo(dx + 22, dy + 34); ctx.lineTo(dx + 32, dy + 54); ctx.lineTo(dx - 8, dy + 54); ctx.closePath();
  ctx.fillStyle = '#ffd890'; ctx.fill(); ctx.restore();
};
