'use strict';
/* =========================================================
   THE LOST WATCH — Sitios para dormir
   De noche, el gnomo puede dormir en algunos sitios (pajar, banco, coche, tienda, paja).
   Se pasa a la mañana siguiente con una escena en primer plano.
   Dormir da hambre, y no se puede dormir con un guardia cerca.
   ========================================================= */

// [capítulo, zona, x, y, tipo, nombre] (dos casillas de ancho: x y x+1)
const SLEEP_SPOTS = [
  [0, 'town', 7, 9, 'bench', 'el banco'], [0, 'granja', 10, 21, 'hay', 'el pajar'],
  [1, 'town', 25, 23, 'bench', 'el banco del parque'], [1, 'autocine', 39, 12, 'car', 'el coche viejo'], [1, 'lago', 5, 18, 'tent', 'la tienda de campaña'],
  [2, 'town', 8, 25, 'straw', 'el montón de paja'], [2, 'lobos', 28, 19, 'straw', 'la paja junto al horno'], [2, 'monasterio', 8, 20, 'cot', 'el catre de los peregrinos'],
];
const SLEEP_DRAW = {};
SLEEP_SPOTS.forEach(([c, id, x, y, type, name]) => {
  const E = ERAS[c]; if (!E) return;
  const z = id === 'town' ? E : E.zones && E.zones[id]; if (!z) return;
  ['props', 'blocks', 'spots'].forEach(k => { if (!z[k]) z[k] = []; });
  z.props.push({ at: [x + 1, y + 0.75], draw: p => SLEEP_DRAW[type](p, false) });
  z.blocks.push([x, y, 2, 1]);
  z.spots.push({ type: 'sleep', at: [x + 1, y + 1.35], fn: () => trySleep(type, name), label: 'Dormir' });
});

// ---------- DIBUJOS DE LAS CAMAS (en el mapa y en el primer plano) ----------
function blanket(x, y, w, col) {
  rr(ctx, x - w / 2, y - 8, w, 14, 6); fs(ctx, col, OUTL, 1.6);
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.5;
  for (let k = -w / 2 + 8; k < w / 2 - 4; k += 9) { ctx.beginPath(); ctx.moveTo(x + k, y - 7); ctx.lineTo(x + k, y + 5); ctx.stroke(); }
}
SLEEP_DRAW.hay = (p, big) => {
  ell(ctx, p.x + 3, p.y + 4, 40, 9); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(p.x - 38, p.y + 4); ctx.quadraticCurveTo(p.x - 36, p.y - 26, p.x, p.y - 28); ctx.quadraticCurveTo(p.x + 36, p.y - 26, p.x + 38, p.y + 4); ctx.closePath(); fs(ctx, '#e3c15a', OUTL, 2);
  ctx.strokeStyle = 'rgba(150,110,30,.5)'; ctx.lineWidth = 1.3;
  for (let k = -30; k < 32; k += 7) { ctx.beginPath(); ctx.moveTo(p.x + k, p.y + 2); ctx.lineTo(p.x + k + 3, p.y - 18); ctx.stroke(); }
  if (!big) blanket(p.x + 8, p.y - 14, 40, '#c0504d');
};
SLEEP_DRAW.straw = (p, big) => {
  ell(ctx, p.x + 2, p.y + 3, 40, 8); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ell(ctx, p.x, p.y - 4, 38, 12); fs(ctx, '#d8b45a', OUTL, 2);
  ctx.strokeStyle = 'rgba(150,110,30,.5)'; ctx.lineWidth = 1.2;
  for (let k = -30; k < 32; k += 6) { ctx.beginPath(); ctx.moveTo(p.x + k, p.y + 2); ctx.lineTo(p.x + k + 4, p.y - 10); ctx.stroke(); }
  if (!big) blanket(p.x + 8, p.y - 8, 36, '#7a6a4a');
};
SLEEP_DRAW.cot = (p, big) => {
  ell(ctx, p.x + 2, p.y + 4, 38, 7); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  [[-32, 0], [32, 0]].forEach(([dx]) => { rr(ctx, p.x + dx - 2, p.y - 12, 4, 15, 1); fs(ctx, '#6a4426'); });
  rr(ctx, p.x - 36, p.y - 18, 72, 10, 3); fs(ctx, '#8a5a32', OUTL, 1.8);
  rr(ctx, p.x - 34, p.y - 24, 68, 8, 4); fs(ctx, '#e8dcc0', OUTL, 1.4);
  if (!big) { rr(ctx, p.x - 32, p.y - 30, 16, 8, 4); fs(ctx, '#f4ead0', OUTL, 1.2); blanket(p.x + 8, p.y - 24, 44, '#6a5a8a'); }
};
SLEEP_DRAW.bench = (p, big) => {
  ell(ctx, p.x + 2, p.y + 4, 38, 7); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  [-28, 28].forEach(dx => { rr(ctx, p.x + dx - 3, p.y - 16, 6, 19, 1); fs(ctx, '#3a3a3a', OUTL, 1.2); });
  rr(ctx, p.x - 36, p.y - 20, 72, 8, 3); fs(ctx, '#a0703f', OUTL, 1.8);
  rr(ctx, p.x - 36, p.y - 40, 72, 7, 3); fs(ctx, '#a0703f', OUTL, 1.6);
  rr(ctx, p.x - 36, p.y - 31, 72, 7, 3); fs(ctx, '#a0703f', OUTL, 1.6);
  if (!big) { ell(ctx, p.x + 14, p.y - 22, 14, 4); fs(ctx, '#d8c8a0', OUTL, 1.2); }   // periódico olvidado
};
SLEEP_DRAW.car = (p, big) => {
  ell(ctx, p.x + 3, p.y + 4, 44, 9); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill();
  rr(ctx, p.x - 42, p.y - 26, 84, 26, 10); fs(ctx, '#7a9a8a', OUTL, 2.2);
  ctx.beginPath(); ctx.moveTo(p.x - 24, p.y - 26); ctx.quadraticCurveTo(p.x - 18, p.y - 48, p.x + 4, p.y - 48); ctx.quadraticCurveTo(p.x + 22, p.y - 48, p.x + 26, p.y - 26); ctx.closePath(); fs(ctx, '#8aaa9a', OUTL, 2);
  rr(ctx, p.x - 16, p.y - 44, 17, 15, 4); fs(ctx, '#bcd8e8', OUTL, 1.4); rr(ctx, p.x + 4, p.y - 44, 17, 15, 4); fs(ctx, '#bcd8e8', OUTL, 1.4);
  [[-26], [26]].forEach(([dx]) => { circ(ctx, p.x + dx, p.y, 9); fs(ctx, '#2a2a2a', OUTL, 1.6); circ(ctx, p.x + dx, p.y, 3.5); ctx.fillStyle = '#9a9a9a'; ctx.fill(); });
  ctx.fillStyle = 'rgba(120,70,30,.35)'; [[-34, -14], [10, -8], [30, -20]].forEach(([dx, dy]) => { ell(ctx, p.x + dx, p.y + dy, 5, 3); ctx.fill(); });   // óxido
};
SLEEP_DRAW.tent = (p, big) => {
  ell(ctx, p.x + 3, p.y + 4, 40, 8); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(p.x - 38, p.y + 2); ctx.lineTo(p.x, p.y - 50); ctx.lineTo(p.x + 38, p.y + 2); ctx.closePath(); fs(ctx, '#d8823a', OUTL, 2.2);
  ctx.beginPath(); ctx.moveTo(p.x - 12, p.y + 2); ctx.lineTo(p.x, p.y - 34); ctx.lineTo(p.x + 12, p.y + 2); ctx.closePath(); fs(ctx, '#5a3a22', OUTL, 1.6);
  ctx.strokeStyle = '#6a4426'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.x, p.y - 50); ctx.lineTo(p.x, p.y - 58); ctx.stroke();
};

// ---------- DORMIR ----------
const sleepIn = { t: 0, type: '', day: 0 };
const sleepyHour = () => hour >= 20 || hour < 5;
function trySleep(type, name) {
  if (!sleepyHour()) { say(player, pick(['Todavía no tengo sueño. Volveré cuando sea de noche.', 'Es pronto para dormir.', '¿Dormir ahora? ¡Si es de día!']), 2.4); return; }
  const g = guards.find(g => dist(g, player) < TILE * 7);
  if (g) { sfx('no'); say(player, '¡Hay un guardia demasiado cerca! Aquí no puedo dormir tranquilo.', 2.6); return; }
  if ((player.hunger ?? 1) < 0.15) { sfx('no'); say(player, 'Con esta hambre no hay quien duerma... Primero tengo que comer.', 2.8); return; }
  // pasa la noche
  if (hour >= 20) day++;
  hour = 7;
  player.hunger = Math.max(0.05, (player.hunger ?? 1) - 0.2);
  player.stamina = 1; player.tired = false; player.snackT = 0;
  player.hidden = false; player.inBush = null; player.vx = player.vy = 0;
  if (typeof placeByTime === 'function') placeByTime();
  resetGuards();
  sleepIn.t = 0; sleepIn.type = type; sleepIn.day = day;
  state = 'sleep'; setDuck(0.25); document.body.classList.add('eating');
  addDiary('sleep', `He dormido en ${name}. Dormir de noche me deja como nuevo... aunque me levanto con hambre.`);
  lullaby();
}
function endSleep() {
  if (state !== 'sleep' || sleepIn.t < 5) return;
  state = 'play'; setDuck(1); document.body.classList.remove('eating');
  toast(`☀️ ¡Buenos días! Día ${day}`, 2500);
  saveGame();
}
function lullaby() {
  if (!actx) return;
  const t = actx.currentTime, n = [523, 659, 587, 494, 523, 440, 494, 392];
  n.forEach((f, i) => tone(f, t + 0.4 + i * 0.42, 0.6, { type: 'sine', vol: 0.025 }));
  [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + 4.1 + i * 0.12, 0.5, { type: 'triangle', vol: 0.025 }));   // amanece
}
addEventListener('keydown', e => {
  if (state !== 'sleep') return;
  if (['e', ' ', 'enter', 'escape'].includes(e.key.toLowerCase())) { if (!e.repeat) endSleep(); e.preventDefault(); }
  e.stopImmediatePropagation();
}, true);
$('game').addEventListener('pointerdown', () => { if (state === 'sleep') endSleep(); });
const _tickAnimsS = tickAnims;
tickAnims = function (dt) {
  _tickAnimsS(dt);
  if (state !== 'sleep') return;
  sleepIn.t += dt;
  if (sleepIn.t > 9) endSleep();
};

// ---------- ESCENA EN PRIMER PLANO ----------
const STARS = Array.from({ length: 60 }, (_, i) => [((i * 97) % 101) / 101, ((i * 53) % 89) / 89 * 0.5, 0.6 + (i % 3) * 0.5]);
function mixCol(a, b, k) {
  const pa = a.match(/\w\w/g).map(h => parseInt(h, 16)), pb = b.match(/\w\w/g).map(h => parseInt(h, 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * k)).join(',')})`;
}
function renderSleep() {
  const W = cv.width, H = cv.height, k = dpr, t = sleepIn.t;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const dawn = clamp((t - 3) / 1.6, 0, 1);
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
  sky.addColorStop(0, mixCol('#0e1630', '#6fb6e8', dawn)); sky.addColorStop(1, mixCol('#2a3060', '#ffd9a0', dawn));
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  // estrellas y luna que se van
  ctx.globalAlpha = 1 - dawn;
  STARS.forEach(([x, y, s], i) => { circ(ctx, x * W, y * H, s * k * (0.8 + Math.sin(time * 3 + i) * 0.3)); ctx.fillStyle = '#fff8d8'; ctx.fill(); });
  const mx = W * 0.78, my = H * 0.14 + t * H * 0.05;
  circ(ctx, mx, my, 26 * k); ctx.fillStyle = '#f6efd0'; ctx.fill(); circ(ctx, mx + 10 * k, my - 6 * k, 22 * k); ctx.fillStyle = mixCol('#0e1630', '#6fb6e8', dawn); ctx.fill();
  ctx.globalAlpha = 1;
  // sol que sale
  if (dawn > 0) { const sy = H * 0.6 - dawn * H * 0.3; const g = ctx.createRadialGradient(W * 0.22, sy, 0, W * 0.22, sy, 90 * k); g.addColorStop(0, 'rgba(255,230,140,.9)'); g.addColorStop(1, 'rgba(255,230,140,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); circ(ctx, W * 0.22, sy, 30 * k); ctx.fillStyle = '#ffd34a'; ctx.fill(); }
  // suelo
  ctx.fillStyle = mixCol('#1e3320', '#7fb35a', dawn); ctx.fillRect(0, H * 0.58, W, H);
  for (let i = 0; i < 9; i++) { circ(ctx, (i / 8) * W, H * 0.58 - 20 * k, 60 * k); ctx.fillStyle = mixCol('#16261a', '#4f8a3c', dawn); ctx.fill(); }
  ctx.fillStyle = mixCol('#1e3320', '#7fb35a', dawn); ctx.fillRect(0, H * 0.58, W, H);
  // la cama y el gnomo
  const S = Math.min(W * 0.9, H * 0.6) / 110, cx = W / 2, gy = H * 0.66;
  const up = clamp((t - 4.6) / 0.5, 0, 1);       // se incorpora al despertar
  ctx.save(); ctx.translate(cx, gy); ctx.scale(S / CH * 0.85, S / CH * 0.85);
  const bed = sleepIn.type === 'car' || sleepIn.type === 'tent' ? 'straw' : sleepIn.type;   // dentro del coche o la tienda, una manta en el suelo
  SLEEP_DRAW[bed]({ x: 0, y: 14 }, true);
  const bedTop = { hay: -14, straw: -4, cot: -22, bench: -18 }[bed];
  ctx.save();
  ctx.translate(-6 + 44 * (1 - up), bedTop + 2); ctx.rotate(-Math.PI / 2 * (1 - up));
  const breath = Math.sin(time * 1.6) * 0.03 * (1 - up);
  ctx.scale(1 + breath, 1 - breath);
  drawPerson({ x: 0, y: -8, dir: Math.PI / 2, step: 0, seed: 1, r: 11, hop: 0 }, playerLook());
  // ojos cerrados
  if (up < 1) { const ey = -45.8 * CH; [-4.4, 4.4].forEach(o => { ell(ctx, o * CH, ey, 3.4 * CH, 3.6 * CH); ctx.fillStyle = playerLook().skin; ctx.fill(); ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(o * CH, ey - 1, 2.4 * CH, 0.25, Math.PI - 0.25); ctx.stroke(); }); }
  ctx.restore();
  if (up < 1) blanket(14, bedTop + 2, 52, '#3f6fb0');
  ctx.restore();
  // Zzz
  if (t < 4.4) for (let i = 0; i < 3; i++) {
    const p = ((t * 0.5 + i / 3) % 1), zx = cx - 30 * S + p * 40 * S, zy = gy - 30 * S - p * 60 * S;
    ctx.globalAlpha = Math.sin(p * Math.PI); ctx.font = `bold ${(14 + p * 16) * k}px sans-serif`; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#2a3060'; ctx.lineWidth = 3 * k; ctx.textAlign = 'center';
    ctx.strokeText('Z', zx, zy); ctx.fillText('Z', zx, zy); ctx.globalAlpha = 1;
  }
  // texto
  ctx.textAlign = 'center'; ctx.font = `bold ${22 * k}px sans-serif`; ctx.lineWidth = 5 * k; ctx.strokeStyle = 'rgba(30,20,12,.8)'; ctx.fillStyle = '#fbeed2';
  const msg = t < 3 ? 'Zzz... buenas noches' : t < 4.6 ? '...' : `¡Buenos días! · Día ${sleepIn.day} · 07:00`;
  ctx.strokeText(msg, W / 2, H * 0.84); ctx.fillText(msg, W / 2, H * 0.84);
  if (t >= 5) { ctx.font = `${14 * k}px sans-serif`; ctx.globalAlpha = 0.7 + Math.sin(time * 4) * 0.3; ctx.strokeText('toca o pulsa E para levantarte', W / 2, H * 0.9); ctx.fillText('toca o pulsa E para levantarte', W / 2, H * 0.9); ctx.globalAlpha = 1; }
  // barrita de hambre: dormir da hambre
  const bw = Math.min(W * 0.5, 240 * k), bx = (W - bw) / 2, by = 22 * k;
  rr(ctx, bx - 6 * k, by - 6 * k, bw + 12 * k, 30 * k, 10 * k); fs(ctx, 'rgba(250,240,215,.92)', '#6b4f3a', 2 * k);
  rr(ctx, bx + 26 * k, by + 4 * k, bw - 32 * k, 10 * k, 5 * k); ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fill();
  rr(ctx, bx + 26 * k, by + 4 * k, (bw - 32 * k) * (player.hunger ?? 1), 10 * k, 5 * k); ctx.fillStyle = hungerCol(player.hunger ?? 1); ctx.fill();
  ctx.font = `${16 * k}px serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('🍗', bx, by + 9 * k); ctx.textBaseline = 'alphabetic';
}
const _renderS = render;
render = function () { if (state === 'sleep') { renderSleep(); return; } _renderS(); };
