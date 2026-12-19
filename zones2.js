'use strict';
/* =========================================================
   THE LOST WATCH — Capítulo 2: Villarreloj crece
   Un pueblo nuevo (1955), el Autocine Estrella (oeste) y el Lago Azul (este).
   ========================================================= */

// ---------- El pueblo de 1955: calles nuevas, avenida y río al sur ----------
Object.assign(ERA1955, {
  zoneName: 'Villarreloj', ascii: MAPS.town55, seed: 55, forest: 0.6,
  start: [8.5, 19.5], jail: [41.5, 8.6],
  houses: [
    { roof: '#e0707a', wall: '#fdf1e4' },
    { roof: '#6a5a9a', sign: 'RADIO · TV', wall: '#e8f0f4' },
    { roof: '#4fb0b0', wall: '#fff6e0' },
    { roof: '#e85a8a', sign: 'CAFETERÍA LUNA', neon: '#ff4fa8', awning: '#e8506a', wall: '#fdf6ec', antenna: false },
    { roof: '#3d5a8a', sign: 'POLICÍA', wall: '#e8ecf2' },
    { roof: '#8fc06a', wall: '#fffbe8' },
    { roof: '#7d6a5e', abandoned: true },
    { roof: '#f0a040', wall: '#fdf1e4' },
  ],
  decoTrees: [], bushes: [], hay: [], coins: [], apples: [], lamps: [], trail: [],
  baskets: [[26, 14], [37.6, 20.6], [23.2, 18.5], [24.4, 26.6]],
  cars: [[25, 11, '#e05a5a'], [36, 11, '#5bc0de'], [42, 19, '#f0c040']],
  elder: [28.5, 19.3], bench: [27.3, 19.4],
  plaza: { x: 25, y: 13, w: 14, h: 9 },
  shopStall: [28, 14.6], buyStall: [35, 14.6],
  clothesline: [15.5, 12.2],
  hollow: [4, 14],
  abandonedDoor: [15.5, 26.3],
  catPath: [[25.5, 17.5], [18.5, 19.5], [12.5, 19.5], [6.5, 19.5], [6.5, 15.5], [4.6, 15.6]],
  watcherSpots: [[10.5, 11.5], [45.5, 24.5], [30.5, 31.3]],
  guards: [
    [[2.5, 10], [45.5, 10]],
    [[25.5, 13.5], [38.5, 13.5], [38.5, 21.5], [25.5, 21.5]],
    [[20.5, 11.5], [20.5, 26.5], [38.5, 26.5]],
  ],
  spots: [
    { type: 'stone', at: [33.5, 31.4], fn: readStone1955 },
    { type: 'board', at: [23.3, 12.6], fn: readPaper, tall: true },
    { type: 'radio', at: [11.75, 8.4], fn: listenRadio, tall: true },
  ],
  deliveries: [
    { house: 0, name: 'la casa de tejado rosa, al noroeste', short: 'tejado rosa' },
    { house: 2, name: 'la casa de tejado turquesa, junto a la cafetería', short: 'tejado turquesa' },
    { house: 5, name: 'la casa de tejado verde, junto al tendedero', short: 'tejado verde' },
    { house: 7, name: 'la casa naranja del sureste', short: 'casa naranja' },
  ],
  exits: { W: { to: 'autocine', at: [46.3, 9.5], sign: [1.6, 8.3] }, E: { to: 'lago', at: [1.6, 9.5], sign: [46.4, 8.3] } },
  secretsTotal: 11,
});
ERA1955.villagers[1].home = 2;
ROOMS1955.diner.house = 3;
Object.assign(ERA1955.looks, {
  paco: { skin: '#d9a77c', hair: '#2a1d14', top: '#3b5b8c', acc: '#e8e8e8', pants: '#3b5b8c', shoes: '#2a2a2a', hat: 'cap', hatCol: '#d84a3a', mustache: true },
  nieves: { skin: '#f0c39a', hair: '#e8c45a', top: '#e8504a', acc: '#ffffff', pants: '#2f6fa0', shoes: '#ffffff', pony: true },
});

/* ---------------- AUTOCINE ESTRELLA ---------------- */
const movieOn = () => hour >= 20.5 || hour < 1.5;
const AUTOCINE = {
  zoneName: 'Autocine Estrella', ascii: MAPS.autocine, seed: 31, forest: 0.6,
  diary: 'Al oeste del pueblo hay un autocine enorme, una gasolinera y un desguace lleno de chatarra.',
  start: [46.3, 9.5],
  exits: { E: { to: 'town', at: [1.6, 9.5], sign: [46.4, 11.4] } },
  houses: [
    { roof: '#3a3a4a', wall: '#d8d0c0', sign: 'PROYECCIÓN', antenna: false, noChimney: true },
    { roof: '#d84a3a', wall: '#f4f0e8', sign: 'GASOLINERA', antenna: false, noChimney: true, neon: '#ffd04a' },
  ],
  cars: [[3, 13, '#e05a5a'], [7, 13, '#7fd18a'], [11, 13, '#f0c040'], [4, 17, '#5bc0de'], [9, 17, '#c07fd8'], [32, 16, '#8a7a6a'], [38, 19, '#7a8a9a']],
  blocks: [[3, 3, 12, 2], [33, 8], [36, 8], [22, 5, 4, 1], [35, 21], [41, 15]],
  guards: [[[44, 11.5], [17, 11.5], [16.5, 21.5], [2.5, 23.5], [16.5, 21.5], [17, 11.5]]],
  npcs: [{ id: 'paco', at: [34.6, 8.7], look: 'paco', hours: [7, 21], face: Math.PI / 2, talk: n => talkPaco(n), seed: 14 }],
  props: [
    { at: [9, 4.95], draw: drawScreen },
    { at: [33.5, 8.8], draw: drawPump }, { at: [36.5, 8.8], draw: drawPump },
    { at: [24, 5.95], draw: drawBillboard },
    { at: [35.5, 21.8], draw: drawTires }, { at: [41.5, 15.8], draw: drawTires },
    { at: [9, 26.2], draw: drawBeam, dy: 2000 },
  ],
  spots: [
    { type: 'billboard', at: [23.5, 6.7], fn: readBillboard },
    { type: 'film', at: [8.5, 26.3], fn: () => peekBooth() },
    { type: 'junk', at: [40.5, 17.5], fn: searchJunk },
  ],
  mapIcons: [[[9, 3.6], '🎬'], [[35, 2.6], '⛽']],
  paint(g) {
    // líneas de aparcamiento del autocine
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 3;
    for (const row of [12, 16, 20]) for (let x = 2.5; x < 15.5; x += 2) { g.beginPath(); g.moveTo(x * TILE, row * TILE + 6); g.lineTo(x * TILE, (row + 2) * TILE - 6); g.stroke(); }
    g.fillStyle = 'rgba(30,30,30,.25)';
    [[5, 9], [12, 19], [3, 21], [26, 10]].forEach(([x, y]) => { ell(g, x * TILE, y * TILE, 16, 8, 0.4); g.fill(); });
    // tierra del desguace
    g.fillStyle = 'rgba(140,110,70,.35)'; rr(g, 29.5 * TILE, 14.5 * TILE, 13.5 * TILE, 8.5 * TILE, 20); g.fill();
  },
  lights(L) {
    if (movieOn()) L.push([9 * TILE, 4 * TILE, 300, 1], [8.5 * TILE, 22 * TILE, 90, 0.9]);
    if (darkness() > 0.3) L.push([35 * TILE, 8 * TILE, 160, 1]);
  },
  update() {
    // motores y música de la película a lo lejos
    if (movieOn() && actx && dist(player, P([9, 10])) < 500 && Math.random() < 0.01) tone(300 + Math.random() * 300, actx.currentTime, 0.25, { vol: 0.01 });
  },
  drawExtras(list) {
    if (flags.pacoQuest && !flags.pacoKeys) { const p = P([40.5, 17.3]); list.push([p.y, () => { if (Math.sin(time * 4) > 0.3) { circ(ctx, p.x, p.y - 4, 2.5); ctx.fillStyle = '#fff3a0'; ctx.fill(); } }]); }
  },
};
function talkPaco(n) {
  n.hop = 0.35; n.dir = angleTo(n, player);
  if (!flags.pacoMet) {
    flags.pacoMet = true;
    say(n, '¡Hola, amiguito! Gasolinera Paco: super, normal y aire gratis. ¿Un gnomo por aquí? ¿Te has perdido?', 4);
    addDiary('paco', 'En la gasolinera del autocine trabaja Paco, un mecánico simpático.');
    return;
  }
  if (flags.pacoKeys && !flags.pacoDone) {
    flags.pacoDone = true; player.coins += 5; sfx('win'); flyCoins(n.x, n.y - 30, 5);
    say(n, '¡Mis llaves! ¿Dónde estaban? ¿En el coche viejo? Toma, 5 monedas. ¡Eres un fenómeno!', 4.5);
    addDiary('paco_done', 'He encontrado las llaves de Paco en el desguace. Me ha dado 5 monedas.');
    saveGame(); return;
  }
  if (!flags.pacoQuest) {
    flags.pacoQuest = true;
    say(n, 'Oye, ¿me haces un favor? Se me han caído las llaves del camión en el desguace, entre la chatarra. Si las encuentras, te pago.', 5);
    addDiary('paco_quest', 'Paco ha perdido las llaves de su camión en el desguace del autocine.');
    return;
  }
  if (flags.pacoDone && secrets.has('billboard') && !flags.pacoAV) {
    flags.pacoAV = true; emote(n, '!');
    say(n, '¿Relojes Valverde? Ese cartel lleva ahí desde antes de la guerra. Nadie ha llamado nunca a ese número... dicen que no da tono, que suena música.', 6);
    addDiary('paco_av', 'Paco dice que nadie ha llamado al número del cartel de Relojes Valverde. Dicen que al marcarlo «suena música».');
    return;
  }
  say(n, pick(['La peli empieza a las nueve de la noche. Hoy echan «La invasión de los relojes».', 'El proyeccionista se duerme en cuanto arranca la película. Ronca más que el motor de un camión.',
    flags.pacoQuest && !flags.pacoKeys ? 'Las llaves brillan, búscalas por el fondo del desguace.' : 'Del pueblo viene la policía a dar vueltas por el aparcamiento. Ojo con ellos.']), 4);
}
function searchJunk() {
  if (!flags.pacoQuest || flags.pacoKeys) { sfx('rustle'); say(player, 'Chatarra, ruedas y un coche viejo de 1920 sin ruedas.', 2.2); return; }
  flags.pacoKeys = true; sfx('coin'); sparkles(player.x, player.y - 30, 6); emote(player, '!');
  say(player, '¡Aquí están las llaves de Paco! Brillaban entre las ruedas.', 2.5);
}
function readBillboard() {
  sfx('note');
  if (secrets.has('billboard')) { say(player, 'RELOJES VALVERDE · Tel. 1-3-?-7', 2); return; }
  emote(player, '?');
  toast('🪧 Un cartel viejísimo, medio despegado:<br><b>«RELOJES VALVERDE — ¡Puntuales desde 1889! — Tel. 1·3·░·7»</b><br>Uno de los números se ha borrado con la lluvia.', 8000);
  addDiary('billboard', 'En el autocine hay un cartel antiguo: «Relojes Valverde — Tel. 1·3·?·7». Falta un número. ¿Dónde lo habré oído?');
  addSecret('billboard');
}
function peekBooth() {
  if (!movieOn()) { sfx('door'); say(player, 'Cabina de proyección. Un cartel: «Sesión de noche a las 21 h».', 2.6); return; }
  if (secrets.has('film')) { say(player, 'El proyeccionista sigue roncando.', 1.8); return; }
  sfx('door'); emote(player, '!');
  toast('🎞️ La puerta de la cabina está entreabierta y el proyeccionista ronca. Junto al proyector hay una lata de película vieja:<br><b>«A.V. — 1890 — PRUEBA DE TIEMPO»</b>.<br>A contraluz, un fotograma muestra un reloj de bolsillo... con <b>cinco huecos</b> en la esfera.', 9000);
  addDiary('film', 'En la cabina del autocine hay una película de A.V. de 1890. En un fotograma sale mi reloj, con cinco huecos para cinco piezas.');
  addSecret('film');
}
// --- dibujos del autocine ---
function drawScreen(p) {
  const w = 12 * TILE - 20, h = 104, x0 = p.x - w / 2, y0 = p.y - h - 40;
  [-w / 2 + 30, 0, w / 2 - 30].forEach(o => { rr(ctx, p.x + o - 5, y0 + h - 4, 10, 46, 2); fs(ctx, '#6a6f78', OUTL, 1.6); });
  rr(ctx, x0 - 8, y0 - 8, w + 16, h + 16, 6); fs(ctx, '#3a3d44', OUTL, 2.4);
  ctx.save(); rr(ctx, x0, y0, w, h, 3); ctx.clip();
  if (!movieOn()) { ctx.fillStyle = '#f2f0ea'; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = 'rgba(0,0,0,.06)'; for (let k = 0; k < w; k += 30) ctx.fillRect(x0 + k, y0, 2, h); }
  else {
    // la película: un reloj gigante que persigue a un cohete entre estrellas
    const t = time * 0.6;
    ctx.fillStyle = '#1d2a4a'; ctx.fillRect(x0, y0, w, h);
    for (let k = 0; k < 30; k++) { circ(ctx, x0 + ((k * 97 + t * 40) % w), y0 + (k * 37) % h, 1.4); ctx.fillStyle = '#fff'; ctx.fill(); }
    const cx = x0 + ((t * 90) % (w + 200)) - 100, cy = y0 + h / 2 + Math.sin(t * 2) * 18;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.3);
    ell(ctx, 0, 0, 22, 9); fs(ctx, '#e8e8ee', OUTL, 1.5); circ(ctx, 6, 0, 3.5); ctx.fillStyle = '#6fb6e0'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-34 - Math.random() * 8, -4); ctx.lineTo(-34 - Math.random() * 8, 4); ctx.closePath(); ctx.fillStyle = '#ff9a3c'; ctx.fill();
    ctx.restore();
    const kx = cx - 110; circ(ctx, kx, cy + 6, 26); fs(ctx, '#f2d04a', OUTL, 2); circ(ctx, kx, cy + 6, 20); ctx.fillStyle = '#fffbe8'; ctx.fill();
    ctx.strokeStyle = '#2a1d14'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(kx, cy + 6); ctx.lineTo(kx + Math.cos(t * 6) * 14, cy + 6 + Math.sin(t * 6) * 14); ctx.moveTo(kx, cy + 6); ctx.lineTo(kx + Math.cos(t) * 9, cy + 6 + Math.sin(t) * 9); ctx.stroke();
    ctx.globalAlpha = 0.08 + Math.random() * 0.06; ctx.fillStyle = '#fff'; ctx.fillRect(x0, y0, w, h); ctx.globalAlpha = 1;
  }
  ctx.restore();
  ctx.font = 'bold 15px Trebuchet MS'; ctx.textAlign = 'center';
  rr(ctx, p.x - 92, y0 - 34, 184, 24, 6); fs(ctx, '#c0392b', OUTL, 2);
  ctx.fillStyle = movieOn() && Math.sin(time * 5) > -0.6 ? '#fff3a0' : '#fbe8d0'; ctx.fillText('★ AUTOCINE ESTRELLA ★', p.x, y0 - 17);
}
function drawBeam(p) {
  if (!movieOn()) return;
  ctx.save(); ctx.globalAlpha = 0.1 + Math.sin(time * 9) * 0.015;
  const g = ctx.createLinearGradient(p.x, p.y - 4.5 * TILE, p.x, 4 * TILE);
  g.addColorStop(0, '#fffbe0'); g.addColorStop(1, 'rgba(255,251,224,.2)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p.x - 6, p.y - 4.3 * TILE); ctx.lineTo(3.3 * TILE, 2.6 * TILE); ctx.lineTo(14.7 * TILE, 2.6 * TILE); ctx.lineTo(p.x + 6, p.y - 4.3 * TILE); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function drawPump(p) {
  ell(ctx, p.x + 2, p.y + 2, 14, 5); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  rr(ctx, p.x - 11, p.y - 44, 22, 46, 5); fs(ctx, '#d84a3a', OUTL, 2);
  circ(ctx, p.x, p.y - 49, 10); fs(ctx, '#fbf6ea', OUTL, 1.8); ctx.fillStyle = '#d84a3a'; ctx.font = 'bold 9px Trebuchet MS'; ctx.textAlign = 'center'; ctx.fillText('SUPER', p.x, p.y - 46);
  rr(ctx, p.x - 7, p.y - 34, 14, 10, 2); fs(ctx, '#fff8d8', OUTL, 1.2);
  ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(p.x + 11, p.y - 20); ctx.quadraticCurveTo(p.x + 20, p.y - 10, p.x + 15, p.y - 30); ctx.stroke();
}
function drawBillboard(p) {
  const w = 4 * TILE - 6;
  [-w / 2 + 14, w / 2 - 14].forEach(o => { rr(ctx, p.x + o - 3, p.y - 50, 6, 52, 2); fs(ctx, '#7a5232', OUTL, 1.4); });
  ctx.save(); ctx.translate(p.x, p.y - 74); ctx.rotate(-0.02);
  rr(ctx, -w / 2, -34, w, 68, 4); fs(ctx, '#efe2c4', OUTL, 2.2);
  ctx.globalAlpha = 0.85; ctx.textAlign = 'center';
  ctx.fillStyle = '#7a2a20'; ctx.font = 'bold 16px Georgia'; ctx.fillText('RELOJES VALVERDE', 0, -12);
  ctx.fillStyle = '#4a3a2a'; ctx.font = 'italic 10px Georgia'; ctx.fillText('¡Puntuales desde 1889!', 0, 4);
  ctx.font = 'bold 12px Georgia'; ctx.fillText('Tel. 1 · 3 ·    · 7', 0, 22);
  ctx.globalAlpha = 1; ell(ctx, 13, 18, 8, 6); ctx.fillStyle = '#c9b48e'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(w / 2, -34); ctx.lineTo(w / 2 - 22, -34); ctx.lineTo(w / 2, -14); ctx.closePath(); fs(ctx, '#d8c8a2', OUTL, 1.4);
  ctx.restore();
}
function drawTires(p) {
  ell(ctx, p.x + 2, p.y + 2, 22, 6); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  for (let k = 0; k < 4; k++) { ell(ctx, p.x + (k % 2 ? 3 : -2), p.y - 6 - k * 9, 17, 7); fs(ctx, '#2e2e32', '#111', 1.6); ell(ctx, p.x + (k % 2 ? 3 : -2), p.y - 7 - k * 9, 7, 2.8); ctx.fillStyle = '#5a5a60'; ctx.fill(); }
}

/* ---------------- LAGO AZUL ---------------- */
const LAGO = {
  zoneName: 'Lago Azul', ascii: MAPS.lago, seed: 47, forest: 0.6, bank: '#d8c38a',
  diary: 'Al este del pueblo está el Lago Azul: una playa, un embarcadero y una isla pequeña en medio del agua.',
  start: [1.6, 9.5],
  exits: { W: { to: 'town', at: [46.3, 9.5], sign: [1.6, 8.2] } },
  houses: [{ roof: '#2f7fb0', wall: '#f4efe0', sign: 'BARCAS', planks: true, noChimney: true, antenna: false }],
  cars: [[7, 6, '#e05a5a'], [11, 6, '#f0c040']],
  blocks: [[31, 8]],
  guards: [[[2.5, 11.5], [15.5, 11.5], [15.5, 22.5], [20.5, 31.5], [15.5, 22.5], [15.5, 11.5]]],
  npcs: [{ id: 'nieves', at: [16.5, 13.6], look: 'nieves', hours: [9, 20], face: Math.PI / 2, talk: talkNieves, seed: 15 }],
  props: [
    { at: [31.5, 8.9], draw: drawTower },
    { at: [24.5, 9.6], draw: p => drawUmbrella(p, '#e8504a') }, { at: [38.5, 10.4], draw: p => drawUmbrella(p, '#4fb0b0') }, { at: [29.5, 31.4], draw: p => drawUmbrella(p, '#f0c040') },
    { at: [37.5, 20.9], draw: drawXRock },
    { at: [28.7, 15.1], draw: p => { if (!flags.onIsland) drawRowboat(p); } },
    { at: [35.4, 19.9], draw: p => { if (flags.onIsland) drawRowboat(p); } },
  ],
  spots: [
    { type: 'tower', at: [31.5, 9.7], fn: useBinoculars },
    { type: 'logbook', at: [11, 17.4], fn: readLogbook },
    { type: 'xrock', at: [37.5, 20.2], fn: () => digIsland() },
    { type: 'boatback', at: [36.6, 19.3], fn: rowBack, label: 'Volver en barca' },
  ],
  mapIcons: [[[31.5, 7.5], '🔭'], [[38, 19], '🏝️']],
  lights(L) { if (windowsLit()) L.push([31.5 * TILE, 7 * TILE, 70, 0.6]); },
};
function talkNieves(n) {
  n.hop = 0.35; n.dir = angleTo(n, player);
  if (!flags.nievesMet) {
    flags.nievesMet = true;
    say(n, '¡Barcas, barcas! Dos monedas y te llevo a remar hasta la isla. ¿Te animas?', 4);
    addDiary('nieves', 'Nieves alquila barcas en el Lago Azul. Por 2 monedas te lleva hasta la isla.');
    return;
  }
  if (secrets.has('logbook') && !flags.nievesAV) {
    flags.nievesAV = true; emote(n, '!');
    say(n, '¿Has leído el libro? Ayer vino un encapuchado y pagó con monedas antiquísimas. Se fue a la isla y... no le vi volver.', 5.5);
    return;
  }
  if (player.coins < 2) { say(n, 'Sin dos monedas no hay barca, lo siento. ¡Las barcas no reman solas!', 3); return; }
  player.coins -= 2; sfx('coin');
  say(n, '¡Al agua! No te caigas, que está fría.', 2);
  fadeSwap(() => {
    flags.onIsland = true; const p = P([37.5, 19.5]); player.x = p.x; player.y = p.y; player.vx = player.vy = 0;
    toast('🚣 Remas hasta la isla del lago.', 2500);
    addDiary('island_trip', 'He alquilado una barca y he remado hasta la isla del Lago Azul.');
  });
}
function rowBack() {
  if (!flags.onIsland && dist(player, P([37.5, 19.5])) > 200) return;
  sfx('cloth');
  fadeSwap(() => { flags.onIsland = false; const p = P([26.5, 14.5]); player.x = p.x; player.y = p.y; player.vx = player.vy = 0; });
}
function useBinoculars() {
  sfx('note');
  if (darkness() > 0.6) { say(player, 'Unos prismáticos en la torre del socorrista. De noche no se ve nada.', 2.4); return; }
  toast('🔭 Con los prismáticos de la torre ves la isla del lago. En una roca, junto al árbol, hay una <b>X</b> pintada de rojo.', 6000);
  addDiary('binoculars', 'Desde la torre del socorrista, con los prismáticos, se ve una roca con una X roja en la isla del lago.');
  flags.sawX = true;
}
function readLogbook() {
  if (secrets.has('logbook')) { say(player, 'El libro de las barcas. Ya lo he leído.', 1.8); return; }
  sfx('note'); emote(player, '?');
  toast('📖 Colgado junto a la puerta, el libro de alquiler de barcas. Dos líneas destacan:<br><i>«Agosto de 1923 — A. Valverde — a la isla. No devolvió la barca.»</i><br><i>«Ayer — un señor encapuchado — a la isla. Pagó con monedas de 1890.»</i>', 9500);
  addDiary('logbook', 'Libro de las barcas: Valverde fue a la isla en 1923 y no devolvió la barca. Ayer, un encapuchado pagó con monedas de 1890 y también fue a la isla.');
  addSecret('logbook');
}
function digIsland() {
  if (secrets.has('island')) { say(player, 'El hoyo de la X ya está vacío.', 1.8); return; }
  if (!flags.sawX) { sfx('rustle'); say(player, 'Una roca con una X pintada... Suena hueco al pisar alrededor.', 2.6); flags.sawX = true; return; }
  sfx('win'); camShake = 0.2; player.coins += 6; sparkles(player.x, player.y - 40, 12); emote(player, '!');
  toast('🏝️ Cavas junto a la X y aparece una caja de hojalata con <b>6 monedas</b> y una nota de A.V.:<br><i>«Si has llegado hasta aquí, ya sabes escuchar. La tercera pieza está mucho más atrás, donde las campanas dan la hora.»</i>', 9500);
  addDiary('island', 'En la isla del lago, bajo la X, había una caja de A.V.: «La tercera pieza está mucho más atrás, donde las campanas dan la hora».');
  addSecret('island');
}
// --- dibujos del lago ---
function drawTower(p) {
  ell(ctx, p.x + 3, p.y + 2, 22, 6); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  [[-14, 1], [14, -1]].forEach(([o, s]) => { ctx.strokeStyle = '#f4f4f4'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(p.x + o, p.y); ctx.lineTo(p.x + o * 0.6, p.y - 54); ctx.stroke(); });
  rr(ctx, p.x - 18, p.y - 64, 36, 12, 2); fs(ctx, '#e8504a', OUTL, 1.8);
  rr(ctx, p.x - 16, p.y - 92, 32, 28, 3); fs(ctx, '#fbf6ea', OUTL, 1.8);
  ctx.beginPath(); ctx.moveTo(p.x - 22, p.y - 90); ctx.lineTo(p.x, p.y - 106); ctx.lineTo(p.x + 22, p.y - 90); ctx.closePath(); fs(ctx, '#e8504a', OUTL, 1.8);
  rr(ctx, p.x - 6, p.y - 84, 12, 6, 3); fs(ctx, '#2a2a2a'); circ(ctx, p.x - 3, p.y - 81, 2); circ(ctx, p.x + 3, p.y - 81, 2); ctx.fillStyle = '#6fb6e0'; ctx.fill();
}
function drawUmbrella(p, col) {
  ell(ctx, p.x + 8, p.y + 2, 26, 8); ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fill();
  rr(ctx, p.x - 24, p.y - 8, 26, 12, 3); fs(ctx, '#fbf6ea', OUTL, 1.2); rr(ctx, p.x - 24, p.y - 8, 26, 4, 2); ctx.fillStyle = col; ctx.fill();
  rr(ctx, p.x + 6, p.y - 50, 3, 52, 1); fs(ctx, '#e8e0d0', OUTL, 1);
  ctx.beginPath(); ctx.moveTo(p.x - 20, p.y - 42); ctx.quadraticCurveTo(p.x + 7, p.y - 70, p.x + 34, p.y - 42); ctx.closePath(); fs(ctx, col, OUTL, 1.8);
  ctx.fillStyle = '#fff'; [[-8, -48], [22, -48]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(p.x + 7, p.y - 64); ctx.lineTo(p.x + x, p.y + y + 6); ctx.lineTo(p.x + x + 8, p.y + y + 6); ctx.closePath(); ctx.fill(); });
}
function drawRowboat(p) {
  const b = Math.sin(time * 2) * 1.5;
  ell(ctx, p.x, p.y + 4 + b, 30, 8); ctx.fillStyle = 'rgba(20,60,90,.3)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(p.x - 32, p.y - 8 + b); ctx.quadraticCurveTo(p.x, p.y + 12 + b, p.x + 32, p.y - 8 + b); ctx.closePath(); fs(ctx, '#b06a3a', OUTL, 2);
  ctx.strokeStyle = '#7a4a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p.x - 14, p.y - 6 + b); ctx.lineTo(p.x - 14, p.y + 2 + b); ctx.moveTo(p.x + 10, p.y - 6 + b); ctx.lineTo(p.x + 10, p.y + 2 + b); ctx.stroke();
  ctx.strokeStyle = '#d8b07a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(p.x - 22, p.y - 14 + b); ctx.lineTo(p.x + 4, p.y + 8 + b); ctx.stroke();
}
function drawXRock(p) {
  ell(ctx, p.x + 2, p.y + 3, 20, 6); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(p.x - 20, p.y + 2); ctx.quadraticCurveTo(p.x - 18, p.y - 22, p.x, p.y - 24); ctx.quadraticCurveTo(p.x + 20, p.y - 20, p.x + 19, p.y + 2); ctx.closePath(); fs(ctx, '#9aa0a8', OUTL, 2);
  if (!secrets.has('island')) { ctx.strokeStyle = '#d6453a'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(p.x - 7, p.y - 17); ctx.lineTo(p.x + 7, p.y - 5); ctx.moveTo(p.x + 7, p.y - 17); ctx.lineTo(p.x - 7, p.y - 5); ctx.stroke(); }
  else { ell(ctx, p.x + 16, p.y + 6, 10, 4); ctx.fillStyle = '#6a4a2a'; ctx.fill(); }
}

Object.assign(ERA1955.zones = ERA1955.zones || {}, { autocine: AUTOCINE, lago: LAGO });
