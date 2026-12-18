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
