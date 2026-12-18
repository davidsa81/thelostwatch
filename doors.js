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

// ---------- FONDO AL ENTRAR ----------
// Al entrar se guarda una foto del pueblo tal como estaba; dentro se ve detrás, oscurecida y desenfocada.
const backdrop = document.createElement('canvas'), backdropCtx = backdrop.getContext('2d');
let backdropOk = false;
function snapBackdrop() {
  try {
    backdrop.width = Math.max(1, Math.round(cv.width / 2)); backdrop.height = Math.max(1, Math.round(cv.height / 2));
    const g = backdropCtx; g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'blur(3px)';
    g.drawImage(cv, 0, 0, backdrop.width, backdrop.height); g.filter = 'none';
    backdropOk = true;
  } catch (e) { backdropOk = false; }
}
const _enterRoomDoors = enterRoom;
enterRoom = function (id) {
  if (scene === 'town' && state === 'play' && inHours(ERA.hours[ROOMS[id].hoursKey])) snapBackdrop();
  _enterRoomDoors(id);
};
function drawRoomBackdrop() {
  ctx.fillStyle = '#1d1510'; ctx.fillRect(0, 0, cv.width, cv.height);
  if (!backdropOk) return;
  ctx.drawImage(backdrop, 0, 0, cv.width, cv.height);
  // más oscuro y algo azulado de noche
  const night = hour >= 20 || hour < 6;
  ctx.fillStyle = night ? 'rgba(8,8,24,.72)' : 'rgba(20,14,10,.58)'; ctx.fillRect(0, 0, cv.width, cv.height);
  // viñeta: los bordes aún más oscuros, la habitación destaca en el centro
  const v = ctx.createRadialGradient(cv.width / 2, cv.height / 2, Math.min(cv.width, cv.height) * 0.3, cv.width / 2, cv.height / 2, Math.max(cv.width, cv.height) * 0.75);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, cv.width, cv.height);
}
