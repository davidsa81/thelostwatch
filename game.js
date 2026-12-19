'use strict';
/* =========================================================
   THE LOST WATCH — motor del juego + Capítulo 1: Villarreloj, 1920
   Estilo cartoon dibujado por código (sin imágenes externas).
   Cada época es un objeto de datos (ERA). El capítulo 2 vive en chapter2.js.
   ========================================================= */

// ---------- CONFIGURACIÓN ----------
const TILE = 40, COLS = 48, ROWS = 34;
const WW = COLS * TILE, WH = ROWS * TILE;
const GRASS = 0, ROAD = 1, PLAZA = 2, HOUSE = 3, TREE = 4, WATER = 5, BRIDGE = 6, FURN = 7, WALL = 8;   // FURN: mueble (bloquea el paso, no la vista) · WALL: muro de piedra
const TOTAL_PIECES = 5;
const CH = 1.45;                       // tamaño de los personajes
const OUTL = 'rgba(45,28,18,.92)';     // color del contorno

// ---------- DATOS DE LA ÉPOCA (coordenadas en casillas) ----------
const ERA1920 = {
  name: 'Villarreloj, 1920', chapter: 1, pieceBase: 0,
  title: 'Capítulo 1 · Villarreloj, 1920',
  story: 'Eres un gnomo del bosque. Entre las raíces de tu casa<br>encontraste un viejo reloj de bolsillo. Le diste cuerda... y todo cambió.',
  style: { road: 'dirt', plaza: 'cobble', lamp: 'gas', antenna: false, basket: 'basket', collect: 'apple' },
  music: { bpm: 92, swing: false },
  spots: [{ type: 'note', at: [4.5, 14.6], fn: readNote }, { type: 'stone', at: [44.2, 25.5], fn: readStone }],
  stalls: [{ at: 'shopStall', col: '#4f8a5f', sign: 'ULTRAMARINOS', keeper: 'shopkeeper', kind: 'shop' },
           { at: 'buyStall', col: '#c0504d', sign: 'FRUTA Y PESCADO', keeper: 'fruitseller', kind: 'buy' }],
  mapIcons: ['🏪', '🍎'],
  collect: { emoji: '🍎', full: 'No me caben más manzanas en los bolsillos.', fullBag: 'La cesta está llena.' },
  snackEmoji: '🥪',
  shopInfo: { title: '🏪 Ultramarinos', greet: '«Pase, pase. ¿Qué se le ofrece?»', place: 'el ultramarinos de la plaza',
    rude: '¡Fuera de aquí, bicho raro! Aquí solo atiendo a gente decente.',
    msgs: { snack: '🥪 ¡Ñam! Te sientes con energía para correr un buen rato.', rod: '🎣 «Buena caña. En el río pican más al amanecer... o eso dicen.»', basket: '🧺 «Para que no se le caigan las manzanas.»',
      suit: '🎩 «¡Hecho un señor! Nadie le mirará dos veces.»' } },
  sellerInfo: { rude: '¡Ay, qué susto! Vete, que espantas a la clientela.',
    idle: ['Compro fruta y pescado fresco. ¡Lo que me traigas!', 'Si traes manzanas o pescado, te los pago bien.', 'El bosque está lleno de manzanos, ¿lo sabías?'],
    diary: 'La señora del puesto de la plaza me compra manzanas y pescado. Es un buen trato.' },
  job: { label: 'Entregar pan', thanks: ['¡Pan recién hecho! Gracias.', '¡Qué bien huele! Toma.', 'Justo a tiempo, gracias.'], last: 'Último pan entregado. A cobrar.',
    until: 12, expire: '🕛 Mediodía... el pan ya no está recién hecho. Hoy no hay paga extra.' },
  texts: {
    start: 'Le di cuerda al viejo reloj que encontré entre las raíces de mi casa y todo se volvió blanco. He despertado en otro bosque, cerca de un pueblo de humanos. El reloj se ha parado.',
    night: 'Ha anochecido. Las calles se vacían, el relojero cierra... y los guardias encienden sus faroles.',
    bottle: ['🍾 Una botella con un papel dentro: <i>«Si lees esto, el reloj ya te ha elegido. No confíes en quien vive de contar las horas.» — A.V.</i>',
      'He pescado una botella con un mensaje de A.V.: «No confíes en quien vive de contar las horas». ¿El relojero? Pero la nota del bosque decía que él guarda la pieza...'],
    hollow: ['🌳 Dentro del tronco hueco: 4 monedas y una página arrancada:<br><i>«El reloj no viaja al pasado: viaja hacia lo que se perdió.» — A.V.</i>',
      'El gato negro me llevó a un árbol hueco. Dentro, una página de A.V.: «El reloj no viaja al pasado: viaja hacia lo que se perdió.»'],
    watcher: ['✉️ Una nota escrita a toda prisa:<br><i>«No eres el único que busca las piezas.»</i>',
      'La figura encapuchada dejó una nota: «No eres el único que busca las piezas.» Alguien más está detrás del reloj.'],
    stolen: 'He robado la pieza de la vitrina del relojero y he escapado. El reloj ha vuelto a hacer tic-tac. No me siento muy orgulloso.',
    caughtPiece: 'Me pillaron con la pieza robada. Me la han quitado... y la llavecita también.',
  },
  price: 15,
  start: [3.5, 16.5],
  jail: [33.5, 28.7],
  houses: [
    { x: 14, y: 5, w: 6, h: 5, roof: '#c8643c' },
    { x: 22, y: 4, w: 5, h: 5, roof: '#a85a3a', wall: '#f3dccb' },
    { x: 31, y: 4, w: 7, h: 6, roof: '#7a4a8a', sign: 'RELOJERÍA', clock: true, wall: '#efe6d6' },
    { x: 39, y: 5, w: 5, h: 5, roof: '#7d6a5e', abandoned: true },
    { x: 14, y: 21, w: 7, h: 5, roof: '#d98a3a', sign: 'PANADERÍA', wall: '#f6e6c8' },
    { x: 22, y: 24, w: 5, h: 5, roof: '#4f8a6a', wall: '#e8efe0' },
    { x: 31, y: 23, w: 6, h: 5, roof: '#4f6a9a', sign: 'COMISARÍA', wall: '#e3e6ec' },
    { x: 39, y: 22, w: 5, h: 6, roof: '#b4503c' },
  ],
  decoTrees: [[12, 2], [19, 2], [26, 2], [35, 2], [42, 2], [37, 30], [43, 31], [13, 12], [20, 12]],
  bushes: [[21.5, 11.5], [36.5, 11.5], [21.5, 22.5], [36.5, 22.5], [13.5, 14.5], [13.5, 18.5],
           [26.5, 10.5], [30.5, 11.5], [41.5, 14.5], [41.5, 19.5], [24.5, 31.5], [35.5, 31.5],
           [10.5, 10.5], [8.5, 22.5]],
  hay: [[5.5, 8.5], [7.5, 26.5]],
  coins: [[4.5, 5.5], [9.5, 12.5], [6.5, 29.5], [42.5, 30.5], [38.5, 2.5]],
  baskets: [[24.5, 14], [33.5, 14], [24.5, 19.5], [33.5, 19.5], [15, 26.9]],
  // --- Día y noche ---
  lamps: [[22.4, 12.4], [35.6, 12.4], [22.4, 21.6], [35.6, 21.6], [14, 15.4], [41, 15.4], [30.3, 6], [30.3, 27]],
  baker: [17.5, 26.6],
  hours: { clockmaker: [8, 20], baker: [6, 14], market: [7, 20] },
  deliveries: [
    { house: 0, name: 'la casa de tejado rojo, junto al tendedero', short: 'tejado rojo' },
    { house: 1, name: 'la casa de tejado marrón, al norte de la plaza', short: 'tejado marrón' },
    { house: 5, name: 'la casa de tejado verde', short: 'tejado verde' },
    { house: 7, name: 'la casa grande junto al río', short: 'casa del río' },
  ],
  // --- Mercado: tienda y puesto de compra ---
  shopStall: [26, 13.4],
  buyStall: [32, 13.4],
  apples: [[4.5, 19.5], [7.5, 20.5], [5.5, 24.5], [9.5, 27.5], [3.5, 29.5], [8.5, 6.5], [6.5, 3.5], [10.5, 8.5], [2.5, 22.5], [10.5, 24.5]],
  shop: [
    { id: 'rod', name: '🎣 Caña de pescar', price: 4, desc: 'Dicen que en el río pican.' },
    { id: 'basket', name: '🧺 Cesta grande', price: 3, desc: 'Para cargar más fruta.' },
    { id: 'map', name: '🗺️ Mapa del pueblo', price: 3, desc: 'Para no perderse.' },
    { id: 'snack', name: '🥪 Bocadillo', price: 2, desc: 'Da energía para correr un buen rato.', use: true },
    { id: 'suit', name: '🎩 Traje de domingo', price: 8, desc: 'Nadie sospecha de alguien tan elegante.' },
  ],
  sell: { apple: 1, fish: 1, bigfish: 3 },
  clothesline: [17, 11.2],
  clothes: [['#f3ecd8', 's'], ['#7a5a40', 'v'], ['#5a4632', 'c'], ['#a9c3dc', 't']],
  clockmaker: [34.5, 10.7],
  plaza: { x: 22, y: 12, w: 14, h: 10 },
  guards: [
    [[23, 13], [34.5, 13], [34.5, 20.5], [23, 20.5]],
    [[28.5, 2.5], [28.5, 31]],
    [[12, 27.8], [21, 27.8], [21, 30.5], [12, 30.5]],
  ],
  villagers: [
    { home: 0, c: '#c0504d', h: '#6a3a22', k: '#e2cfa4', p: '#3a2f2a', rumor: 'Dicen que el relojero sacó algo brillante del río este invierno.' },
    { home: 1, c: '#4f8a5f', h: '#2a1d14', k: '#5a4030', p: '#4a3b2c', rumor: 'La panadera deja cestas en la plaza y nunca las cuenta.' },
    { home: 5, c: '#8a6cbf', h: '#d1903a', p: '#3a3a4a', dress: true, bun: true, rumor: 'Los guardias son unos zoquetes: jamás miran dentro de los arbustos.' },
    { home: 7, c: '#d0953a', h: '#7a4a2a', k: '#6a4a2a', p: '#3a2f2a', rumor: 'Junto al río hay una piedra con letras. Nadie sabe quién las grabó.' },
  ],
  // --- Secretos ---
  keyHay: 0,
  abandonedDoor: [41.5, 10.3],
  hollow: [2, 3],
  trail: [[9, 11, 9, 15], [3, 11, 9, 11], [3, 4, 3, 11], [2, 4, 2, 4]],
  catPath: [[21.5, 16.5], [13.5, 16.5], [9.5, 13.5], [6.5, 11.5], [3.5, 8.5], [2.5, 4.6]],
  watcherSpots: [[12.5, 21.5], [44.2, 12.5], [31.5, 31.8]],
  secretsTotal: 7,
};
// Época activa (el capítulo 2 se añade desde chapter2.js)
let ERA = ERA1920, chapter = 0;
const ERAS = [ERA1920];

// ---------- UTILIDADES ----------
const $ = id => document.getElementById(id);
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const angleTo = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const P = ([x, y]) => ({ x: x * TILE, y: y * TILE });
function rng(seed) {
  return function () {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shade(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  const f = v => clamp(Math.round(a < 0 ? v * (1 + a) : v + (255 - v) * a), 0, 255);
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
const easeOutBack = k => { const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };

// ---------- AYUDAS DE DIBUJO ----------
function rr(g, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function circ(g, x, y, r) { g.beginPath(); g.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2); }
function ell(g, x, y, rx, ry, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2); }
function fs(g, fill, stroke = OUTL, lw = 1.8) { g.fillStyle = fill; g.fill(); if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } }
// Sprite pre-dibujado a doble resolución (para que se vea nítido)
function sprite(w, h, ax, ay, fn) {
  const k = 2, c = document.createElement('canvas');
  c.width = w * k; c.height = h * k;
  const g = c.getContext('2d'); g.scale(k, k); g.translate(ax, ay); g.lineJoin = 'round'; g.lineCap = 'round';
  fn(g);
  return { c, w, h, ax, ay };
}
function drawSprite(s, x, y, sx = 1, sy = 1, skew = 0) {
  ctx.save(); ctx.translate(x, y);
  if (skew) ctx.transform(1, 0, skew, 1, 0, 0);
  ctx.scale(sx, sy);
  ctx.drawImage(s.c, -s.ax, -s.ay, s.w, s.h);
  ctx.restore();
}

/* =========================================================
   MAPA
   ========================================================= */
let map = [], townMap = null;
// ---------- ZONAS ----------
// Cada capítulo tiene varias zonas unidas por caminos. La zona 'town' es el propio objeto de la época;
// las demás viven en ERA.zones y suelen dibujarse con un mapa de texto (maps.js).
let Z = ERA1920, zoneId = 'town', ST = ERA1920.style, zoneMem = {};
const ZONE_LISTS = ['houses', 'decoTrees', 'bushes', 'hay', 'coins', 'baskets', 'lamps', 'apples', 'spots', 'stalls', 'guards', 'villagers', 'trail', 'cars', 'blocks', 'npcs', 'props'];
function zoneData(id) {
  const z = id === 'town' ? ERA : ERA.zones[id];
  if (!z._norm) { ZONE_LISTS.forEach(k => { if (!z[k]) z[k] = []; }); z._norm = true; }
  return z;
}
const inTown = () => zoneId === 'town';
const zoneName = id => { const z = id === 'town' ? ERA : ERA.zones[id]; return z.zoneName || z.name; };
function buildMap() {
  map = [];
  for (let y = 0; y < ROWS; y++) map.push(new Array(COLS).fill(GRASS));
  if (Z.ascii) buildAsciiMap(); else buildLegacyMap();
  if (Z.ascii && Z.plaza) { const pz = Z.plaza; for (let j = pz.y; j < pz.y + pz.h; j++) for (let i = pz.x; i < pz.x + pz.w; i++) if (map[j][i] === GRASS) map[j][i] = PLAZA; }
  Z.houses.forEach(h => { for (let j = h.y; j < h.y + h.h; j++) for (let i = h.x; i < h.x + h.w; i++) map[j][i] = HOUSE; });
  Z.cars.forEach(([x, y]) => { map[y][x] = FURN; map[y][x + 1] = FURN; });   // coches aparcados
  Z.blocks.forEach(([x, y, w = 1, h = 1]) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) map[j][i] = FURN; });
  Z._fieldSet = new Set(Z._fields.map(([x, y]) => y * COLS + x));
  Z._fenceSet = new Set(Z._fences.map(([x, y]) => y * COLS + x));
}
// Pueblo del capítulo 1 (generado por código)
function buildLegacyMap() {
  const r = rng(1920);
  const fill = (x, y, w, h, t) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (map[j] && i >= 0 && i < COLS) map[j][i] = t; };
  for (let y = 1; y < ROWS - 1; y++) for (let x = 1; x <= 11; x++) if (r() < (Z.forest || 0.3)) map[y][x] = TREE;
  fill(1, 16, 46, 2, ROAD);
  fill(28, 1, 2, 32, ROAD);
  const pz = Z.plaza; fill(pz.x, pz.y, pz.w, pz.h, PLAZA);
  fill(45, 0, 1, ROWS, WATER);
  fill(45, 16, 1, 2, BRIDGE);
  Z.houses.forEach(h => fill(h.x, h.y, h.w, h.h, HOUSE));
  Z.decoTrees.forEach(([x, y]) => { map[y][x] = TREE; });
  for (let x = 0; x < COLS; x++) { map[0][x] = TREE; map[ROWS - 1][x] = TREE; }
  for (let y = 0; y < ROWS; y++) { map[y][0] = TREE; map[y][COLS - 1] = TREE; }
  (Z.exitTiles || []).forEach(([x, y]) => { map[y][x] = ROAD; });
  const clear = ([cx, cy], rad) => {
    for (let y = 1; y < ROWS - 1; y++) for (let x = 1; x < COLS - 1; x++)
      if (map[y][x] === TREE && Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < rad && !Z.decoTrees.some(([a, b]) => a === x && b === y)) map[y][x] = GRASS;
  };
  clear(Z.start, 2.6); Z.spots.forEach(sp => clear(sp.at, 1.6));
  [...Z.coins, ...Z.hay, ...Z.bushes].forEach(p => clear(p, 1.5));
  Z.apples.forEach(p => clear(p, 1.1));
  Z.npcs.forEach(n => clear(n.at, 1.4)); Z.props.forEach(p => clear(p.at, 1.4));
  Object.values(Z.exits || {}).forEach(e => { clear(e.at, 1.5); if (e.sign) clear(e.sign, 1); });
  Z._trail = [];
  Z.trail.forEach(([ax, ay, bx, by]) => { for (let y = ay; y <= by; y++) for (let x = ax; x <= bx; x++) { map[y][x] = GRASS; Z._trail.push([x, y]); } });
  if (Z.hollow) map[Z.hollow[1]][Z.hollow[0]] = TREE;
  Z._fields = Z._fields || []; Z._sand = Z._sand || []; Z._fences = Z._fences || [];
}
// Zonas dibujadas con texto. Leyenda:
// . hierba  , sendero  # camino  ~ agua  = puente/muelle  T árbol  t bosque (al azar)  f valla  w trigal  s arena  p plaza
// 0-9 casas (su índice en Z.houses)  b arbusto  h pajar  c moneda  a recolectable  L farola
const ASCII_TILE = { '.': GRASS, ',': GRASS, '#': ROAD, '~': WATER, '=': BRIDGE, 'T': TREE, 't': TREE, 'f': FURN, 'w': GRASS, 's': GRASS, 'p': PLAZA, 'W': WALL };
function buildAsciiMap() {
  const first = !Z._parsed, r = rng(Z.seed || 7), rand = new Set(), hb = {};
  if (first) { Z._trail = []; Z._fields = []; Z._sand = []; Z._fences = []; }
  Z.ascii.forEach((row, y) => [...row].forEach((ch, x) => {
    let t = ASCII_TILE[ch];
    if (ch === 't') { if (r() < (Z.forest || 0.62)) rand.add(y * COLS + x); else t = GRASS; }
    else if (ch >= '0' && ch <= '9') { t = HOUSE; const b = hb[ch] || (hb[ch] = { x0: x, y0: y, x1: x, y1: y }); b.x0 = Math.min(b.x0, x); b.y0 = Math.min(b.y0, y); b.x1 = Math.max(b.x1, x); b.y1 = Math.max(b.y1, y); }
    else if (t === undefined) {
      // un objeto (moneda, arbusto, farola...) toma el suelo que lo rodea
      const nb = [Z.ascii[y][x - 1], Z.ascii[y][x + 1], (Z.ascii[y - 1] || '')[x], (Z.ascii[y + 1] || '')[x]], cnt = c => nb.filter(n => n === c).length;
      t = cnt('#') >= 2 ? ROAD : cnt('p') >= 2 ? PLAZA : GRASS;
      if (first && cnt('s') >= 2) Z._sand.push([x, y]); else if (first && cnt(',') >= 2) Z._trail.push([x, y]);
      if (first) {
        const c = [x + 0.5, y + 0.5];
        if (ch === 'b') Z.bushes.push(c); else if (ch === 'h') Z.hay.push(c); else if (ch === 'c') Z.coins.push(c);
        else if (ch === 'a') Z.apples.push(c); else if (ch === 'L') Z.lamps.push([x + 0.5, y + 0.75]);
      }
    }
    if (first) {
      if (ch === ',') Z._trail.push([x, y]); else if (ch === 'w') Z._fields.push([x, y]);
      else if (ch === 's') Z._sand.push([x, y]); else if (ch === 'f') Z._fences.push([x, y]);
    }
    map[y][x] = t;
  }));
  if (first) for (const d in hb) { const b = hb[d]; Z.houses[+d] = Object.assign(Z.houses[+d] || {}, { x: b.x0, y: b.y0, w: b.x1 - b.x0 + 1, h: b.y1 - b.y0 + 1 }); }
  // abre hueco entre los árboles alrededor de cada cosa importante
  const pts = [Z.start, ...Z.spots.map(s => s.at), ...Z.npcs.map(n => n.at), ...Z.props.map(p => p.at), ...Z.coins, ...Z.bushes, ...Z.hay, ...Z.apples, ...Z.lamps,
    ...Z.guards.flat(), ...Object.values(Z.exits || {}).flatMap(e => [e.at, e.sign])].filter(Boolean);
  for (const [cx, cy] of pts) for (let y = Math.floor(cy) - 1; y <= Math.floor(cy) + 1; y++) for (let x = Math.floor(cx) - 1; x <= Math.floor(cx) + 1; x++)
    if (rand.has(y * COLS + x) && Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < 1.25) rand.delete(y * COLS + x);
  // las copas tapan hacia arriba: sin árboles justo debajo de senderos y caminos
  for (let y = 0; y < ROWS - 1; y++) for (let x = 0; x < COLS; x++) if (',#='.includes(Z.ascii[y][x])) rand.delete((y + 1) * COLS + x);
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (Z.ascii[y][x] === 't') map[y][x] = rand.has(y * COLS + x) ? TREE : GRASS;
  Z._parsed = true;
}
function isSolid(tx, ty) {
  if (tx < 0 || ty < 0 || tx >= COLS || ty >= ROWS) return true;
  const t = map[ty][tx];
  return t === HOUSE || t === TREE || t === WATER || t === FURN || t === WALL;
}
function blocksSight(x, y) {
  const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
  if (tx < 0 || ty < 0 || tx >= COLS || ty >= ROWS) return true;
  const t = map[ty][tx];
  return t === HOUSE || t === TREE || t === WALL;
}
const solidAt = (x, y) => isSolid(Math.floor(x / TILE), Math.floor(y / TILE));
const collides = (x, y, r) => solidAt(x - r, y - r) || solidAt(x + r, y - r) || solidAt(x - r, y + r) || solidAt(x + r, y + r);
function moveEnt(e, dx, dy) {
  if (!collides(e.x + dx, e.y, e.r)) e.x += dx;
  if (!collides(e.x, e.y + dy, e.r)) e.y += dy;
}
function los(ax, ay, bx, by) {
  const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / 10);
  for (let i = 1; i < n; i++) { const t = i / n; if (blocksSight(ax + (bx - ax) * t, ay + (by - ay) * t)) return false; }
  return true;
}
function findPath(sx, sy, gx, gy) {
  if (isSolid(gx, gy) || (sx === gx && sy === gy)) return null;
  const prev = new Int32Array(COLS * ROWS).fill(-1);
  const start = sy * COLS + sx, goal = gy * COLS + gx;
  prev[start] = start;
  const q = [start]; let head = 0;
  while (head < q.length) {
    const c = q[head++];
    if (c === goal) break;
    const cx = c % COLS, cy = (c / COLS) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = cx + dx, ny = cy + dy;
      if (isSolid(nx, ny)) continue;
      const n = ny * COLS + nx;
      if (prev[n] !== -1) continue;
      prev[n] = c; q.push(n);
    }
  }
  if (prev[goal] === -1) return null;
  const path = [];
  for (let c = goal; c !== start; c = prev[c]) path.push([c % COLS, (c / COLS) | 0]);
  return path.reverse();
}

/* =========================================================
   ARTE: suelo pre-dibujado, árboles, arbustos, casas
   ========================================================= */
const GS = 1.5; // resolución del suelo
let ground;
const SPR = {};
const chimneys = [];

function buildGround() {
  ground = document.createElement('canvas');
  ground.width = WW * GS; ground.height = WH * GS;
  const g = ground.getContext('2d'); g.scale(GS, GS); g.lineCap = 'round'; g.lineJoin = 'round';
  const r = rng(42), T = TILE;
  const tileAt = (x, y) => (x < 0 || y < 0 || x >= COLS || y >= ROWS) ? -1 : map[y][x];
  const at = (x, y) => map[clamp(Math.floor(y / T), 0, ROWS - 1)][clamp(Math.floor(x / T), 0, COLS - 1)];
  const special = new Set([...Z._sand, ...Z._fields].map(([x, y]) => y * COLS + x));
  const plain = (x, y) => !special.has(Math.floor(y / T) * COLS + Math.floor(x / T));
  g.fillStyle = Z.grass || ST.grass || '#8cc46a'; g.fillRect(0, 0, WW, WH);
  for (let i = 0; i < 340; i++) { g.globalAlpha = 0.13; ell(g, r() * WW, r() * WH, 20 + r() * 55, 12 + r() * 30, r() * 3); g.fillStyle = r() < 0.5 ? '#6ea650' : '#a9d981'; g.fill(); }
  g.globalAlpha = 0.2; g.fillStyle = '#4e7f3a';
  if (!Z.ascii) for (let i = 0; i < 140; i++) { ell(g, 20 + r() * 460, 20 + r() * (WH - 40), 30 + r() * 40, 20 + r() * 30, r() * 3); g.fill(); }
  else for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (map[y][x] === TREE && r() < 0.3) { ell(g, (x + .5) * T, (y + .5) * T, 30 + r() * 30, 20 + r() * 20, r() * 3); g.fill(); }
  g.globalAlpha = 1;
  // arena de playa
  if (Z._sand.length) {
    g.fillStyle = '#ecd9a6'; Z._sand.forEach(([x, y]) => { rr(g, x * T - 5, y * T - 5, T + 10, T + 10, 16); g.fill(); });
    Z._sand.forEach(([x, y]) => { for (let k = 0; k < 4; k++) { circ(g, (x + r()) * T, (y + r()) * T, 1.2 + r()); g.fillStyle = r() < .5 ? '#d8c18a' : '#fff4d6'; g.fill(); } });
  }
  // trigales
  if (Z._fields.length) {
    g.fillStyle = '#d6b458'; Z._fields.forEach(([x, y]) => { rr(g, x * T - 3, y * T - 3, T + 6, T + 6, 8); g.fill(); });
    g.strokeStyle = '#b8923a'; g.lineWidth = 1.6;
    Z._fields.forEach(([x, y]) => { for (let k = 6; k < T; k += 10) { g.beginPath(); g.moveTo(x * T, y * T + k); g.lineTo(x * T + T, y * T + k); g.stroke(); } });
    g.strokeStyle = '#efd77e'; g.lineWidth = 1.4;
    Z._fields.forEach(([x, y]) => { for (let k = 0; k < 8; k++) { const px = (x + r()) * T, py = (y + r()) * T; g.beginPath(); g.moveTo(px, py); g.lineTo(px - 2, py - 7); g.moveTo(px, py); g.lineTo(px + 2, py - 6); g.stroke(); } });
  }
  // senderos
  g.fillStyle = `rgba(170,140,90,${Z.trailAlpha || 0.22})`;
  Z._trail.forEach(([x, y]) => { ell(g, (x + .5) * T + (r() - .5) * 8, (y + .5) * T + (r() - .5) * 8, 15, 12, r() * 3); g.fill(); });
  // briznas y flores
  g.strokeStyle = '#6a9e4c'; g.lineWidth = 1.6;
  for (let i = 0; i < 1500; i++) { const x = r() * WW, y = r() * WH; const t = at(x, y); if ((t !== GRASS && t !== TREE) || !plain(x, y)) continue; g.beginPath(); g.moveTo(x - 3, y - 4); g.lineTo(x, y); g.lineTo(x + 3, y - 5); g.stroke(); }
  const fc = ['#ffffff', '#ffe066', '#ff9ec4', '#c9a7ff'];
  for (let i = 0; i < 170; i++) {
    const x = r() * WW, y = r() * WH; if (at(x, y) !== GRASS || !plain(x, y)) continue;
    const col = fc[Math.floor(r() * 4)];
    for (let k = 0; k < 3; k++) { circ(g, x + (r() - .5) * 14, y + (r() - .5) * 9, 2.3); g.fillStyle = col; g.fill(); }
  }
  // agua: manchas redondeadas para que las orillas sean suaves
  const wet = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (map[y][x] === WATER || map[y][x] === BRIDGE) wet.push([x, y]);
  const blob = (rad, col) => { g.fillStyle = col; wet.forEach(([x, y]) => { circ(g, (x + .5) * T, (y + .5) * T, rad); g.fill(); }); };
  if (wet.length) {
    blob(T * 0.86, Z.bank || '#8a7350'); blob(T * 0.78, '#4b8db9'); blob(T * 0.71, '#5ea7d6');
    g.fillStyle = 'rgba(255,255,255,.16)'; wet.forEach(([x, y]) => { if (r() < 0.25) { ell(g, (x + r()) * T, (y + r()) * T, 8 + r() * 6, 2.5); g.fill(); } });
  }
  // caminos: borde y relleno
  // los coches aparcados sobre el asfalto siguen teniendo asfalto debajo
  const onRoad = (x, y) => map[y][x] === ROAD || (map[y][x] === FURN && Z.ascii && Z.ascii[y][x] === '#') || (map[y][x] === FURN && Z.cars.some(([cx, cy]) => cy === y && (cx === x || cx + 1 === x)));
  const roads = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (onRoad(x, y)) roads.push([x * T, y * T]);
  const isR = (x, y) => x >= 0 && y >= 0 && x < COLS && y < ROWS && onRoad(x, y);
  if (ST.road === 'asphalt') {
    // acera de baldosas y asfalto con línea discontinua
    g.fillStyle = '#c9c4b8'; roads.forEach(([x, y]) => { g.fillRect(x - 7, y - 7, T + 14, T + 14); });
    g.strokeStyle = 'rgba(120,110,95,.35)'; g.lineWidth = 1;
    roads.forEach(([x, y]) => { g.strokeRect(x - 7, y - 7, (T + 14) / 2, (T + 14) / 2); g.strokeRect(x + T / 2, y + T / 2, (T + 14) / 2, (T + 14) / 2); });
    g.fillStyle = '#5d6168'; roads.forEach(([x, y]) => g.fillRect(x, y, T, T));
    roads.forEach(([x, y]) => { for (let k = 0; k < 4; k++) { ell(g, x + r() * T, y + r() * T, 1 + r() * 1.5, 1 + r()); g.fillStyle = r() < 0.5 ? '#52565c' : '#6c7077'; g.fill(); } });
    g.fillStyle = '#f2d04a';
    roads.forEach(([px, py]) => {
      const x = px / T, y = py / T;
      if (isR(x, y + 1) && !isR(x, y - 1) && !isR(x, y + 2) && x % 2) g.fillRect(px + 6, py + T - 2, 26, 4);
      if (isR(x + 1, y) && !isR(x - 1, y) && !isR(x + 2, y) && y % 2) g.fillRect(px + T - 2, py + 6, 4, 26);
    });
  } else {
    g.fillStyle = '#b8986a'; roads.forEach(([x, y]) => { rr(g, x - 4, y - 4, T + 8, T + 8, 12); g.fill(); });
    g.fillStyle = '#dcc392'; roads.forEach(([x, y]) => g.fillRect(x, y, T, T));
    roads.forEach(([x, y]) => { for (let k = 0; k < 3; k++) { ell(g, x + r() * T, y + r() * T, 2 + r() * 2.5, 1.5 + r() * 1.5); g.fillStyle = r() < 0.5 ? '#c4a777' : '#e8d4a8'; g.fill(); } });
  }
  // plaza
  if (Z.plaza) {
    const pz = Z.plaza, px0 = pz.x * T, py0 = pz.y * T, pw = pz.w * T, ph = pz.h * T;
    rr(g, px0 - 6, py0 - 6, pw + 12, ph + 12, 16); g.fillStyle = ST.plaza === 'tiles' ? '#9a8f86' : '#a3977f'; g.fill();
    g.save(); rr(g, px0, py0, pw, ph, 12); g.clip();
    if (ST.plaza === 'tiles') {
      // baldosas de colores y parterres
      for (let y = py0, row = 0; y < py0 + ph; y += 20, row++) for (let x = px0, col = 0; x < px0 + pw; x += 20, col++) {
        g.fillStyle = (row + col) % 2 ? '#e9dcc8' : '#d8a99a'; g.fillRect(x, y, 20, 20);
      }
      g.fillStyle = 'rgba(255,255,255,.18)'; for (let y = py0; y < py0 + ph; y += 20) g.fillRect(px0, y, pw, 1.5);
      [[px0 + 70, py0 + 60], [px0 + pw - 70, py0 + 60], [px0 + 70, py0 + ph - 60], [px0 + pw - 70, py0 + ph - 60]].forEach(([x, y]) => {
        ell(g, x, y, 34, 22); fs(g, '#6fae52', '#4d7f3a', 3);
        for (let k = 0; k < 9; k++) { circ(g, x + (r() - .5) * 46, y + (r() - .5) * 26, 3); g.fillStyle = ['#ff6b8a', '#ffd34d', '#fff'][k % 3]; g.fill(); }
      });
    } else {
      g.fillStyle = '#b8aa90'; g.fillRect(px0, py0, pw, ph);
      const tones = ['#d3c6ac', '#dcd0b8', '#c9bb9f', '#d8cab0'];
      for (let y = py0, row = 0; y < py0 + ph; y += 16, row++) for (let x = px0 - (row % 2) * 13; x < px0 + pw; x += 26) {
        rr(g, x + 1.5, y + 1.5, 23, 13, 5); g.fillStyle = tones[Math.floor(r() * 4)]; g.fill();
      }
    }
    g.restore();
    // fuente decorativa en el centro de la plaza
    const fx = px0 + pw / 2, fy = py0 + ph / 2;
    ell(g, fx, fy, 30, 20); fs(g, '#9aa3ad'); ell(g, fx, fy - 2, 24, 15); g.fillStyle = '#6fb6e0'; g.fill();
    ell(g, fx - 6, fy - 6, 8, 3); g.fillStyle = 'rgba(255,255,255,.6)'; g.fill();
  }
  // puentes y embarcaderos (tablones + barandillas del lado del agua)
  const isWet = (x, y) => tileAt(x, y) === WATER;
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (map[y][x] === BRIDGE) {
    const px = x * T, py = y * T, horiz = (!isWet(x - 1, y)) + (!isWet(x + 1, y)) >= (!isWet(x, y - 1)) + (!isWet(x, y + 1));
    g.fillStyle = '#a9733f'; g.fillRect(px - 1, py - 1, T + 2, T + 2);
    g.strokeStyle = '#6e4626'; g.lineWidth = 1.5;
    for (let k = 0; k <= T; k += 8) { g.beginPath(); if (horiz) { g.moveTo(px + k, py); g.lineTo(px + k, py + T); } else { g.moveTo(px, py + k); g.lineTo(px + T, py + k); } g.stroke(); }
    g.fillStyle = '#7a4f2a';
    if (isWet(x, y - 1)) g.fillRect(px - 3, py - 3, T + 6, 5);
    if (isWet(x, y + 1)) g.fillRect(px - 3, py + T - 2, T + 6, 5);
    if (isWet(x - 1, y)) g.fillRect(px - 3, py - 3, 5, T + 6);
    if (isWet(x + 1, y)) g.fillRect(px + T - 2, py - 3, 5, T + 6);
  }
  if (Z.paint) Z.paint(g, r);
  // sombras de árboles y casas
  g.fillStyle = 'rgba(30,50,20,.2)';
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (map[y][x] === TREE) { ell(g, x * T + 28, y * T + 34, 30, 13); g.fill(); }
  g.fillStyle = 'rgba(0,0,0,.18)';
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (map[y][x] === WALL) g.fillRect(x * T + 8, y * T + 10, T, T);
  g.fillStyle = 'rgba(0,0,0,.15)';
  Z.houses.forEach(h => { rr(g, h.x * T + 12, h.y * T + 4, h.w * T, h.h * T + 12, 14); g.fill(); });
}

function treeSprite(pal, seed) {
  return sprite(96, 110, 48, 102, g => {
    rr(g, -7, -36, 14, 37, 5); fs(g, '#7a5232');
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(1, -34, 5, 33);
    const C = [[0, -66, 27], [-21, -52, 19], [21, -52, 19], [0, -44, 21], [-11, -79, 15], [12, -77, 16]];
    C.forEach(([x, y, r]) => { circ(g, x, y + 2, r + 2.6); g.fillStyle = pal[2]; g.fill(); });
    C.forEach(([x, y, r]) => { circ(g, x, y, r); g.fillStyle = pal[1]; g.fill(); });
    g.globalAlpha = 0.6; C.forEach(([x, y, r]) => { circ(g, x - r * 0.25, y - r * 0.32, r * 0.58); g.fillStyle = pal[0]; g.fill(); }); g.globalAlpha = 1;
    const r = rng(seed); g.fillStyle = pal[0];
    for (let i = 0; i < 12; i++) { ell(g, -26 + r() * 52, -92 + r() * 52, 3.2, 1.8, r() * 3); g.fill(); }
  });
}
function bushSprite() {
  return sprite(76, 60, 38, 50, g => {
    const C = [[-14, -16, 15], [14, -16, 15], [0, -27, 17], [0, -14, 17]];
    C.forEach(([x, y, r]) => { circ(g, x, y + 2, r + 2.5); g.fillStyle = '#2f6a30'; g.fill(); });
    C.forEach(([x, y, r]) => { circ(g, x, y, r); g.fillStyle = '#4f9d48'; g.fill(); });
    g.globalAlpha = 0.55; C.forEach(([x, y, r]) => { circ(g, x - r * 0.25, y - r * 0.35, r * 0.55); g.fillStyle = '#7cc46a'; g.fill(); }); g.globalAlpha = 1;
    [[-16, -20], [8, -30], [17, -12], [-4, -10], [2, -22]].forEach(([x, y]) => { circ(g, x, y, 2.6); fs(g, '#d6453a', null); circ(g, x - .8, y - .8, .8); g.fillStyle = '#fff'; g.fill(); });
  });
}
// Espigas altas (para esconderse en el trigal)
function wheatSprite() {
  return sprite(70, 70, 35, 60, g => {
    const r = rng(9);
    for (let i = 0; i < 22; i++) {
      const x = -26 + r() * 52, h = 34 + r() * 18, lean = (r() - .5) * 8;
      g.strokeStyle = '#b8923a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + lean / 2, -h / 2, x + lean, -h); g.stroke();
      ell(g, x + lean, -h - 4, 2.6, 6, lean * 0.04); fs(g, '#efcf6a', '#a98030', 1);
    }
  });
}
function haySprite() {
  return sprite(80, 64, 40, 54, g => {
    ell(g, 0, -20, 31, 23); fs(g, '#e6c25a', OUTL, 2);
    g.strokeStyle = '#c49a34'; g.lineWidth = 1.4;
    const r = rng(5); for (let i = 0; i < 18; i++) { const x = -24 + r() * 48, y = -34 + r() * 26; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 4, y + 5, x + 2, y + 10); g.stroke(); }
    ell(g, -9, -31, 12, 6); g.fillStyle = 'rgba(255,240,170,.6)'; g.fill();
    g.strokeStyle = '#d9b44a'; g.lineWidth = 2; g.beginPath(); g.moveTo(-3, -42); g.lineTo(-6, -50); g.moveTo(1, -43); g.lineTo(2, -51); g.moveTo(4, -42); g.lineTo(8, -48); g.stroke();
  });
}
function houseGeom(h) {
  const w = h.w * TILE, hh = h.h * TILE, wallH = 48, wallTop = hh - wallH, rTop = -34, rBot = wallTop + 8, rh = rBot - rTop;
  return { w, hh, wallH, wallTop, rTop, rBot, rh, ridge: rTop + rh * 0.42, doorX: w / 2 - 12, doorY: wallTop + wallH - 37 };
}
function houseSprite(h) {
  const G = houseGeom(h), { w, hh, wallH, wallTop, rTop, rBot, rh, ridge, doorX, doorY } = G;
  const R = h.roof, ab = h.abandoned;
  const up = h.steeple ? 150 : 0;
  return sprite(w + 30, hh + 66 + up, 15, 58 + up, g => {
    // campanario (detrás del tejado)
    if (h.steeple) {
      const tw = 46, tx = w / 2 - tw / 2, top = rTop - 120;
      rr(g, tx, top, tw, 140, 3); fs(g, h.wall || '#c9c2b4', OUTL, 2.2);
      g.strokeStyle = 'rgba(60,50,40,.25)'; g.lineWidth = 1;
      for (let yy = top + 10; yy < top + 140; yy += 12) { g.beginPath(); g.moveTo(tx + 2, yy); g.lineTo(tx + tw - 2, yy); g.stroke(); }
      g.beginPath(); g.moveTo(tx + 10, top + 52); g.lineTo(tx + 10, top + 26); g.arc(w / 2, top + 26, 13, Math.PI, 0); g.lineTo(tx + tw - 10, top + 52); g.closePath(); fs(g, '#3a2e26', OUTL, 1.8);
      g.beginPath(); g.moveTo(tx - 6, top + 2); g.lineTo(w / 2, top - 46); g.lineTo(tx + tw + 6, top + 2); g.closePath(); fs(g, R, OUTL, 2.2);
      g.strokeStyle = '#6a5a44'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(w / 2, top - 46); g.lineTo(w / 2, top - 62); g.moveTo(w / 2 - 6, top - 56); g.lineTo(w / 2 + 6, top - 56); g.stroke();
      if (h.clock) { circ(g, w / 2, top + 82, 15); fs(g, '#d9b44a', OUTL, 2); circ(g, w / 2, top + 82, 11.5); fs(g, '#fbf3dc', null); }
    }
    // fachada
    rr(g, 4, wallTop, w - 8, wallH, 7); fs(g, ab ? '#b8ad9e' : (h.wall || '#f1e4c8'), OUTL, 2.2);
    if (h.stone) { g.strokeStyle = 'rgba(70,60,50,.3)'; g.lineWidth = 1.2; for (let k = wallTop + 9, i = 0; k < wallTop + wallH - 3; k += 9, i++) { g.beginPath(); g.moveTo(6, k); g.lineTo(w - 6, k); g.stroke(); for (let xx = 8 + (i % 2) * 9; xx < w - 6; xx += 18) { g.beginPath(); g.moveTo(xx, k - 9); g.lineTo(xx, k); g.stroke(); } } }
    if (h.timber) { g.strokeStyle = '#5a3a22'; g.lineWidth = 4; g.beginPath(); g.moveTo(6, wallTop + 4); g.lineTo(w - 6, wallTop + 4); for (let xx = 10; xx < w - 4; xx += 34) { g.moveTo(xx, wallTop + 3); g.lineTo(xx, wallTop + wallH - 3); g.moveTo(xx, wallTop + 6); g.lineTo(xx + 16, wallTop + wallH / 2); } g.stroke(); }
    if (h.planks) { g.strokeStyle = 'rgba(70,40,20,.35)'; g.lineWidth = 1.2; for (let k = wallTop + 8; k < wallTop + wallH - 4; k += 8) { g.beginPath(); g.moveTo(6, k); g.lineTo(w - 6, k); g.stroke(); } }
    g.fillStyle = 'rgba(0,0,0,.1)'; g.fillRect(6, wallTop + wallH - 10, w - 12, 8);
    // puerta en arco
    g.beginPath(); g.moveTo(doorX, doorY + 34); g.lineTo(doorX, doorY + 12); g.arc(doorX + 12, doorY + 12, 12, Math.PI, 0); g.lineTo(doorX + 24, doorY + 34); g.closePath();
    fs(g, ab ? '#6e5a48' : '#8a5a33', OUTL, 2);
    g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1.2;
    for (let k = 6; k < 24; k += 6) { g.beginPath(); g.moveTo(doorX + k, doorY + 4); g.lineTo(doorX + k, doorY + 33); g.stroke(); }
    circ(g, doorX + 18, doorY + 21, 1.8); fs(g, '#f2c230', null);
    if (ab) {
      rr(g, doorX - 3, doorY + 10, 30, 5, 2); g.save(); g.translate(doorX + 12, doorY + 22); g.rotate(-0.35); rr(g, -16, -2.5, 32, 5, 2); fs(g, '#b08050'); g.restore(); fs(g, '#b08050');
      rr(g, doorX + 15, doorY + 18, 7, 7, 2); fs(g, '#8d8f99');
    }
    // ventanas
    for (const wx of [16, w - 16 - 26]) {
      if (Math.abs(wx + 13 - w / 2) < 34) continue;
      const wy = wallTop + 9;
      if (!ab) { rr(g, wx - 7, wy - 1, 7, 24, 2); fs(g, '#5f8f5a'); rr(g, wx + 26, wy - 1, 7, 24, 2); fs(g, '#5f8f5a'); }
      rr(g, wx, wy, 26, 22, 5); fs(g, '#fbf6ea', OUTL, 2);
      rr(g, wx + 3, wy + 3, 20, 16, 3); g.fillStyle = ab ? '#3a3a42' : '#9fd3ec'; g.fill();
      if (!ab) {
        g.beginPath(); g.moveTo(wx + 6, wy + 16); g.lineTo(wx + 13, wy + 5); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; g.stroke();
        g.strokeStyle = '#fbf6ea'; g.lineWidth = 2; g.beginPath(); g.moveTo(wx + 13, wy + 3); g.lineTo(wx + 13, wy + 19); g.moveTo(wx + 3, wy + 11); g.lineTo(wx + 23, wy + 11); g.stroke();
        rr(g, wx - 3, wy + 21, 32, 6, 2); fs(g, '#8a5a33');
        ['#ff6b8a', '#ffd34d', '#ff9a3c', '#c48bff'].forEach((c, i) => { circ(g, wx + 2 + i * 7.5, wy + 20, 3); fs(g, c, null); });
      } else {
        for (const a of [0.5, -0.45]) { g.save(); g.translate(wx + 13, wy + 11); g.rotate(a); rr(g, -16, -2.5, 32, 5, 2); fs(g, '#a07448'); g.restore(); }
      }
    }
    // tejado
    rr(g, -9, rTop, w + 18, rh, h.thatch ? 22 : 13); g.fillStyle = R; g.fill();
    g.save(); rr(g, -9, rTop, w + 18, rh, h.thatch ? 22 : 13); g.clip();
    g.fillStyle = shade(R, 0.18); g.fillRect(-9, rTop, w + 18, ridge - rTop);
    if (h.thatch) {
      // paja: briznas en capas
      const r = rng(h.x * 7 + h.y);
      for (let yy = rTop + 6; yy < rBot + 6; yy += 9) for (let xx = -9; xx < w + 9; xx += 5) {
        g.strokeStyle = r() < 0.5 ? shade(R, -0.25) : shade(R, 0.25); g.lineWidth = 1.3;
        g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + (r() - .5) * 3, yy + 8 + r() * 4); g.stroke();
      }
      g.fillStyle = shade(R, -0.3); for (let yy = ridge + 14; yy < rBot; yy += 18) g.fillRect(-9, yy, w + 18, 2);
    } else {
      g.strokeStyle = shade(R, -0.22); g.lineWidth = 1.6;
      for (let yy = ridge + 11; yy < rBot + 4; yy += 11) for (let xx = -9; xx < w + 9; xx += 14) { g.beginPath(); g.arc(xx + 7, yy, 7, 0, Math.PI); g.stroke(); }
      g.strokeStyle = shade(R, 0.04);
      for (let yy = rTop + 9; yy < ridge; yy += 10) { g.beginPath(); g.moveTo(-9, yy); g.lineTo(w + 9, yy); g.stroke(); }
    }
    if (ab) {
      const r = rng(77);
      for (let k = 0; k < 5; k++) { ell(g, 15 + r() * (w - 30), rTop + 15 + r() * (rh - 40), 6 + r() * 6, 4 + r() * 3); fs(g, '#2a2420', shade(R, -0.35), 2); }
      g.globalAlpha = 0.35; for (let k = 0; k < 6; k++) { ell(g, r() * w, rTop + r() * rh, 10, 6); g.fillStyle = '#5a7a3a'; g.fill(); } g.globalAlpha = 1;
    }
    g.restore();
    g.strokeStyle = shade(R, -0.38); g.lineWidth = 5; g.beginPath(); g.moveTo(-3, ridge); g.lineTo(w + 3, ridge); g.stroke();
    g.strokeStyle = shade(R, 0.35); g.lineWidth = 2; g.beginPath(); g.moveTo(0, ridge - 2.5); g.lineTo(w, ridge - 2.5); g.stroke();
    rr(g, -9, rTop, w + 18, rh, h.thatch ? 22 : 13); g.strokeStyle = OUTL; g.lineWidth = 2.4; g.stroke();
    g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(5, rBot, w - 10, 6);
    // antena de televisión (años 50)
    if (ST.antenna && !ab && h.antenna !== false) {
      const ax = w * 0.32;
      g.strokeStyle = '#4a4a52'; g.lineWidth = 2; g.beginPath(); g.moveTo(ax, rTop + 6); g.lineTo(ax, rTop - 30); g.stroke();
      g.lineWidth = 1.6; [-30, -23, -16].forEach((yy, i) => { g.beginPath(); g.moveTo(ax - 14 + i * 3, rTop + yy); g.lineTo(ax + 14 - i * 3, rTop + yy); g.stroke(); });
    }
    // chimenea
    if (!h.sign && !ab && !h.noChimney) {
      const cx = w * 0.7;
      rr(g, cx, rTop - 14, 18, 30, 3); fs(g, '#b5654a');
      g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 1; for (let yy = rTop - 8; yy < rTop + 14; yy += 6) { g.beginPath(); g.moveTo(cx + 1, yy); g.lineTo(cx + 17, yy); g.stroke(); }
      rr(g, cx - 3, rTop - 19, 24, 7, 2); fs(g, '#7d4636');
    }
    // letrero
    if (h.sign && h.neon) {
      // letrero luminoso (el brillo se añade en drawHouseDyn)
      g.font = 'bold 15px "Trebuchet MS", sans-serif'; g.textAlign = 'center';
      const tw = g.measureText(h.sign).width, sy = rBot - 34;
      rr(g, w / 2 - tw / 2 - 12, sy, tw + 24, 28, 12); fs(g, '#2a2440', OUTL, 2.4);
      g.lineWidth = 4; g.strokeStyle = h.neon; g.strokeText(h.sign, w / 2, sy + 20);
      g.fillStyle = '#fff4fb'; g.fillText(h.sign, w / 2, sy + 20);
      if (h.awning) for (let i = 0; i * 18 < w - 8; i++) {
        g.beginPath(); const ax = 4 + i * 18; g.moveTo(ax, wallTop - 4); g.lineTo(ax + 18, wallTop - 4); g.lineTo(ax + 18, wallTop + 10); g.quadraticCurveTo(ax + 9, wallTop + 16, ax, wallTop + 10); g.closePath();
        fs(g, i % 2 ? '#fbf3e2' : h.awning, OUTL, 1.4);
      }
    } else if (h.sign) {
      g.font = 'bold 13px "Trebuchet MS", sans-serif'; g.textAlign = 'center';
      const tw = g.measureText(h.sign).width, sy = rBot - 30;
      rr(g, w / 2 - tw / 2 - 11, sy, tw + 22, 24, 7); fs(g, '#7a4f2a');
      rr(g, w / 2 - tw / 2 - 7, sy + 3, tw + 14, 18, 5); g.fillStyle = '#f6ead0'; g.fill();
      g.fillStyle = '#3a2414'; g.fillText(h.sign, w / 2, sy + 17);
    }
    if (h.clock && !h.steeple) { circ(g, w / 2, ridge + 30, 19); fs(g, '#d9b44a', OUTL, 2.2); circ(g, w / 2, ridge + 30, 15); fs(g, '#fbf3dc', null); }
  });
}
function buildArt() {
  SPR.trees = [
    treeSprite(['#7cc864', '#4f9a47', '#2f5f2e'], 1),
    treeSprite(['#8fd06e', '#5aa64e', '#356a33'], 2),
    treeSprite(['#f2b55a', '#d9833a', '#8a4a22'], 3),
  ];
  SPR.bush = bushSprite();
  SPR.hay = haySprite();
  SPR.houses = Z.houses.map(houseSprite);
  SPR.wheat = wheatSprite();
  chimneys.length = 0;
  Z.houses.forEach(h => { if (!h.sign && !h.abandoned && !h.noChimney) { const G = houseGeom(h); chimneys.push({ x: h.x * TILE + G.w * 0.7 + 9, y: h.y * TILE + G.rTop - 20 }); } });
}

/* =========================================================
   PERSONAJES (vectoriales y animados)
   ========================================================= */
const LOOKS = {
  // el protagonista: un gnomo con gorro puntiagudo, barba blanca y cesta a la espalda
  modern: { skin: '#f4b99a', hair: '#f4f1ea', top: '#c9e0a8', acc: '#e8f0d8', pants: '#5f8a3a', shoes: '#6a4426', gnome: true, gnomeVest: '#6fa83a', hat: 'gnome', hatCol: '#7cb83e' },
  disguised: { skin: '#f2c7a0', hair: '#5a3420', top: '#7a5a40', acc: '#efe6d0', pants: '#4a3b2c', shoes: '#ff5fa8', hat: 'cap', hatCol: '#5a4632', vest: true },
  guard: { skin: '#e8b98f', hair: '#3a2a1a', top: '#2f4677', acc: '#d8b23a', pants: '#1f2c4d', shoes: '#1a1a1a', hat: 'helmet', hatCol: '#22305a', uniform: true, mustache: true },
  clockmaker: { skin: '#ebbe98', hair: '#e8e8e8', top: '#5e4b70', acc: '#efe6d0', pants: '#3a3a4a', shoes: '#3a2a1a', apron: true, glasses: true, bald: true },
  hood: { hood: true, hair: '#2a2533', top: '#2a2533', pants: '#1a1820', shoes: '#111' },
  suit: { skin: '#f2c7a0', hair: '#5a3420', top: '#33343f', acc: '#f4f0e6', pants: '#2a2b33', shoes: '#ff5fa8', hat: 'cap', hatCol: '#1e1f26', vest: true },
  shopkeeper: { skin: '#e2b088', hair: '#4a3020', top: '#6a8a5a', acc: '#efe6d0', pants: '#3a3a4a', shoes: '#3a2a1a', hat: 'cap', hatCol: '#8a3a2a', apron: true, mustache: true },
  fruitseller: { skin: '#d9a77c', hair: '#2a1d14', top: '#c0504d', acc: '#efe6d0', pants: '#3a2f2a', shoes: '#3a2a1a', apron: true, dress: true, bun: true },
  baker: { skin: '#f0c39a', hair: '#8a4a2a', top: '#f3ecd8', acc: '#e3a853', pants: '#6a5a4a', shoes: '#3a2a1a', hat: 'chef', hatCol: '#ffffff', apron: true, dress: true },
};
const LOOKS_BASE = { ...LOOKS };
function applyEraLooks() {
  for (const k in LOOKS) if (/^v\d+$/.test(k)) delete LOOKS[k];
  Object.assign(LOOKS, LOOKS_BASE, ERA.looks || {});
  ERA.villagers.forEach((v, i) => {
    LOOKS['v' + i] = { skin: v.skin || (i % 2 ? '#d9a77c' : '#f2c7a0'), hair: v.h, top: v.c, acc: v.acc || shade(v.c, 0.5), pants: v.p, shoes: v.shoes || '#3a2a1a', hat: v.k ? 'cap' : null, hatCol: v.k, dress: v.dress, bun: v.bun, quiff: v.quiff, pony: v.pony, glasses: v.glasses };
  });
}
applyEraLooks();

function drawPerson(e, L, alpha = 1) {
  const moving = e.step !== e._ls; e._ls = e.step;
  e._walk = clamp((e._walk || 0) + (moving ? 0.25 : -0.2), 0, 1);
  const running = e === player && player.running && moving;
  const w = e._walk, ph = e.step * (running ? 0.085 : 0.1);       // pasos más largos y pausados
  const fx = Math.cos(e.dir), fy = Math.sin(e.dir), back = fy < -0.5;
  const hopK = e.hop > 0 ? Math.sin((1 - e.hop / 0.35) * Math.PI) : 0;
  // balanceo suave (curva redondeada, sin "rebote" seco en cada paso)
  const bob = -Math.pow(Math.sin(ph), 2) * (running ? 2.2 : 1.1) * w - hopK * 14;
  const sway = Math.sin(ph) * (running ? 0.03 : 0.045) * w;
  const breathe = Math.sin(time * 2.4 + (e.seed || 0)) * 0.018;
  const landK = e.land > 0 ? Math.sin(e.land / 0.22 * Math.PI) : 0;
  const sneakK = e === player && player.sneaking ? 0.08 : 0;
  const sy = 1 + breathe - 0.012 * Math.cos(ph * 2) * w + hopK * 0.1 - landK * 0.12 - sneakK;
  const sx = 1 - breathe * 0.5 + 0.01 * Math.cos(ph * 2) * w - hopK * 0.06 + landK * 0.1 + sneakK * 0.6;
  const shake = e.shake > 0 ? Math.sin(time * 70) * 2.5 : 0;
  const talking = bubbles.some(b => b.ent === e);

  ctx.save(); ctx.globalAlpha = alpha; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.translate(e.x + shake, e.y + 8);
  ctx.scale(CH, CH);
  ell(ctx, 0, 0, 13 * (1 - hopK * 0.35), 5 * (1 - hopK * 0.35)); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  ctx.translate(0, bob);
  ctx.rotate((e === player ? (player.lean || 0) : (running ? fx * 0.12 : 0)) + sway);
  ctx.scale(sx, sy);

  // Piernas: zancada adelante/atrás, levantando poco el pie
  const side = Math.abs(fx) > 0.6;
  [[-4.5, 0], [4.5, Math.PI]].forEach(([lx, o]) => {
    const s = Math.sin(ph + o);
    const lift = Math.max(0, Math.cos(ph + o)) * (running ? 3 : 1.8) * w, off = side ? fx * s * (running ? 6 : 5) * w : 0;
    rr(ctx, lx - 3.5 + off, -18, 7, 16 - lift, 3); fs(ctx, L.pants);
    ell(ctx, lx + off + fx * 1.5, -2.5 - lift, 4.8, 3.2); fs(ctx, L.shoes);
  });
  if (L.dress) { ctx.beginPath(); ctx.moveTo(-10, -31); ctx.lineTo(10, -31); ctx.lineTo(15, -9); ctx.quadraticCurveTo(0, -5, -15, -9); ctx.closePath(); fs(ctx, L.top); }

  // Brazos
  const arm = (sd) => {
    let a = Math.PI / 2 + sd * Math.sin(ph) * 0.6 * w;
    if (running) a += sd * 0.5;
    if (sd === 1 && e.reach > 0) a = -0.15;
    if (sd === 1 && e.raise > 0) a = -Math.PI / 2 + 0.35 + Math.sin(time * 18) * 0.15;
    const sxp = sd * 11, syp = -29, hx = sxp + Math.cos(a) * 11, hy = syp + Math.sin(a) * 11;
    ctx.strokeStyle = OUTL; ctx.lineWidth = 7.6; ctx.beginPath(); ctx.moveTo(sxp, syp); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.strokeStyle = L.top; ctx.lineWidth = 4.6; ctx.stroke();
    circ(ctx, hx, hy, 3.3); fs(ctx, L.skin || '#1a1720', OUTL, 1.4);
  };
  if (back) { arm(-1); arm(1); }

  // Cesta del gnomo, a la espalda
  const basket = () => {
    ctx.save(); ctx.translate(back ? 0 : (Math.abs(fx) > 0.6 ? -fx * 11 : 0), back ? -25 : (Math.abs(fx) > 0.6 ? -30 : -33));
    rr(ctx, -9, -10, 18, 16, 4); fs(ctx, '#b07a3a', OUTL, 1.6);
    ctx.strokeStyle = 'rgba(90,50,20,.55)'; ctx.lineWidth = 1; for (let k = -5; k <= 3; k += 4) { ctx.beginPath(); ctx.moveTo(-9, k); ctx.lineTo(9, k); ctx.stroke(); }
    ell(ctx, 0, -10, 9, 3); fs(ctx, '#6fa83a', OUTL, 1.2);
    circ(ctx, 2, -14, 5); fs(ctx, '#e0403a', OUTL, 1.4); circ(ctx, 0.5, -15.5, 1.4); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
    ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(2, -19); ctx.lineTo(2.5, -21.5); ctx.stroke(); ell(ctx, 4.5, -21, 2.2, 1.1, -0.4); ctx.fillStyle = '#4f9a3a'; ctx.fill();
    ctx.restore();
  };
  if (L.gnome && !back) basket();
  // Cuerpo
  rr(ctx, -11, -35, 22, 22, 9); fs(ctx, L.top);
  if (L.gnome && back) basket();
  if (L.gnomeVest && !back) {
    [-1, 1].forEach(sd => { ctx.beginPath(); ctx.moveTo(sd * 2.5, -34); ctx.lineTo(sd * 10, -32); ctx.lineTo(sd * 10.5, -15); ctx.lineTo(sd * 3.5, -14); ctx.closePath(); fs(ctx, L.gnomeVest, OUTL, 1.1); });
    [-29, -24, -19].forEach(y => { circ(ctx, -4.2, y, 1); ctx.fillStyle = '#5a3a1a'; ctx.fill(); });
    ctx.fillStyle = '#5a3a1a'; ctx.fillRect(-11, -17, 22, 2.6);
  }
  if (L.gnome && !back) {
    // correas de la cesta sobre los hombros
    ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 2.2;
    if (Math.abs(fx) > 0.6) { ctx.beginPath(); ctx.moveTo(-fx * 6, -34); ctx.lineTo(fx * 3, -18); ctx.stroke(); }
    else [-1, 1].forEach(sd => { ctx.beginPath(); ctx.moveTo(sd * 8, -35); ctx.quadraticCurveTo(sd * 9.5, -27, sd * 8.5, -20); ctx.stroke(); });
  }
  if (!back) {
    if (L.hoodie) { rr(ctx, -6, -23, 12, 6, 3); ctx.fillStyle = shade(L.top, -0.15); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-3, -33); ctx.lineTo(-3, -27); ctx.moveTo(3, -33); ctx.lineTo(3, -27); ctx.stroke(); }
    if (L.vest) { rr(ctx, -4, -35, 8, 21, 2); ctx.fillStyle = L.acc; ctx.fill(); [-30, -25, -20].forEach(y => { circ(ctx, 0, y, 0.9); ctx.fillStyle = '#3a2a1a'; ctx.fill(); }); }
    if (L.uniform) { [-31, -26, -21].forEach(y => { circ(ctx, 0, y, 1.3); ctx.fillStyle = L.acc; ctx.fill(); }); ctx.fillStyle = '#2a1d14'; ctx.fillRect(-11, -17, 22, 3); ctx.fillStyle = L.acc; ctx.fillRect(-2, -17.5, 4, 4); }
    if (L.apron) { rr(ctx, -8, -29, 16, 18, 4); fs(ctx, '#f3ecd8', OUTL, 1.2); }
    if (!L.hoodie && !L.vest && !L.uniform && !L.apron && !L.hood) { ell(ctx, 0, -34, 6, 2.6); ctx.fillStyle = L.acc; ctx.fill(); }
  }
  if (!back) { arm(-1); arm(1); }

  // Cabeza
  const hy = -48;
  if (L.hood) {
    circ(ctx, 0, hy - 1, 15.5); fs(ctx, L.hair);
    if (!back) {
      ell(ctx, fx * 3, hy + 1.5, 9.5, 9); ctx.fillStyle = '#0e0c12'; ctx.fill();
      [-1, 1].forEach(s => { ell(ctx, fx * 4 + s * 3.6, hy + 1, 1.8, 1.4); ctx.fillStyle = '#f7e45a'; ctx.fill(); });
    }
    ctx.restore(); return;
  }
  circ(ctx, 0, hy - 1, 13.8); fs(ctx, L.bald ? L.skin : L.hair);
  if (L.bun) { circ(ctx, 0, hy - 15, 5.5); fs(ctx, L.hair); }
  if (L.pony) { ell(ctx, -fx * 9, hy + 6, 4.5, 9, -fx * 0.3); fs(ctx, L.hair); }
  if (L.quiff) { ell(ctx, fx * 4, hy - 13, 10, 5.5, -0.2); fs(ctx, L.hair); }
  if (L.gnome) [-1, 1].forEach(sd => { if (back || Math.abs(fx) < 0.6 || sd === -Math.sign(fx)) { ell(ctx, sd * 12.5 + fx * 2, hy + 1, 3.2, 4.6, sd * 0.4); fs(ctx, L.skin, OUTL, 1.2); ell(ctx, sd * 12.5 + fx * 2, hy + 1.5, 1.4, 2.6, sd * 0.4); ctx.fillStyle = 'rgba(220,110,100,.5)'; ctx.fill(); } });
  if (!back) {
    circ(ctx, fx * 2, hy + 1.6, 12); ctx.fillStyle = L.skin; ctx.fill();
    if (L.bald) { ell(ctx, -11, hy + 1, 3.5, 6); fs(ctx, L.hair, null); ell(ctx, 11, hy + 1, 3.5, 6); fs(ctx, L.hair, null); }
    const blink = ((time + (e.seed || 0)) % 3.4) < 0.13;
    [-1, 1].forEach(s => {
      const ex = fx * 4 + s * 4.4, ey = hy + 1 + Math.max(0, fy) * 1.2;
      ell(ctx, ex, ey, 2.1, blink ? 0.35 : 2.8); ctx.fillStyle = '#2a1d14'; ctx.fill();
      if (!blink) { circ(ctx, ex + 0.7, ey - 1, 0.8); ctx.fillStyle = '#fff'; ctx.fill(); }
      ell(ctx, fx * 4 + s * 7.5, hy + 6, 2.6, 1.6); ctx.fillStyle = 'rgba(255,110,110,.33)'; ctx.fill();
    });
    if (L.gnome) {
      // barba blanca y esponjosa (se mueve un poco al hablar)
      const bw = talking ? Math.sin(time * 16) * 0.8 : 0, bx = fx * 3;
      ctx.beginPath(); ctx.moveTo(bx - 10.5, hy + 2); ctx.quadraticCurveTo(bx - 12, hy + 15, bx - 4, hy + 20 + bw); ctx.quadraticCurveTo(bx, hy + 24 + bw, bx + 4, hy + 20 + bw); ctx.quadraticCurveTo(bx + 12, hy + 15, bx + 10.5, hy + 2);
      ctx.quadraticCurveTo(bx, hy + 8, bx - 10.5, hy + 2); ctx.closePath(); fs(ctx, L.hair, OUTL, 1.3);
      ctx.strokeStyle = 'rgba(160,150,140,.45)'; ctx.lineWidth = 0.9; [[-5, 8, -4, 16], [0, 10, 0, 19], [5, 8, 4, 16]].forEach(([a, b, c2, d]) => { ctx.beginPath(); ctx.moveTo(bx + a, hy + b); ctx.quadraticCurveTo(bx + a * 1.3, hy + (b + d) / 2, bx + c2, hy + d); ctx.stroke(); });
      [-1, 1].forEach(sd => { ell(ctx, bx + sd * 3.4, hy + 6.5, 4.2, 2.2, sd * 0.3); fs(ctx, L.hair, OUTL, 1); });
      [-1, 1].forEach(sd => { ell(ctx, fx * 4 + sd * 4.6, hy - 3.2, 3.4, 1.6, -sd * 0.2); fs(ctx, L.hair, OUTL, 0.8); ell(ctx, fx * 4 + sd * 7.6, hy + 3.6, 2.8, 1.8); ctx.fillStyle = 'rgba(240,90,90,.4)'; ctx.fill(); });
      ell(ctx, fx * 5, hy + 4.2, 3.4, 3); fs(ctx, '#f0907a', OUTL, 1.1); circ(ctx, fx * 5 - 1, hy + 3.2, 0.9); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
    }
    if (L.glasses) { ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 1.1; [-1, 1].forEach(s => { circ(ctx, fx * 4 + s * 4.4, hy + 1, 3.6); ctx.stroke(); }); }
    if (L.mustache) { [-1, 1].forEach(s => { ell(ctx, fx * 4 + s * 2.6, hy + 5.6, 3, 1.5, s * 0.25); ctx.fillStyle = L.hair; ctx.fill(); }); }
    if (talking && !L.gnome) { ell(ctx, fx * 4, hy + 8, 2.2, 0.8 + Math.abs(Math.sin(time * 16)) * 2); ctx.fillStyle = '#7a2a2a'; ctx.fill(); }
    else if (!L.mustache && !L.gnome) { ctx.beginPath(); ctx.arc(fx * 4, hy + 6, 2.6, 0.25, Math.PI - 0.25); ctx.strokeStyle = '#5a2a1a'; ctx.lineWidth = 1.2; ctx.stroke(); }
  }
  if (L.gnome && back) [-1, 1].forEach(sd => { ell(ctx, sd * 9, hy + 9, 4, 6, sd * 0.3); fs(ctx, L.hair, OUTL, 1); });
  if (L.hat === 'gnome') {
    // gorro puntiagudo que cae hacia atrás y se balancea al andar
    // cono alto que termina en punta afilada, algo doblada hacia atrás y balanceándose al andar
    const side = Math.abs(fx) > 0.6, sway2 = Math.sin(ph) * 1.5 * w + Math.sin(time * 2.2) * 0.6;
    const tx = (side ? -fx * 9 : 5) + sway2, ty = hy - 42;
    ctx.beginPath(); ctx.moveTo(-13.5, hy - 7);
    ctx.quadraticCurveTo(-9, hy - 24, tx, ty);              // lado izquierdo hasta la punta
    ctx.quadraticCurveTo(side ? -fx * 2 : 8, hy - 22, 13.5, hy - 7);   // y baja por el otro lado
    ctx.closePath(); fs(ctx, L.hatCol, OUTL, 1.7);
    ctx.beginPath(); ctx.moveTo(-6, hy - 10); ctx.quadraticCurveTo(-5, hy - 22, tx * 0.6, ty + 9); ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 2.4; ctx.stroke();
    ell(ctx, 0, hy - 7, 14.5, 4.2); fs(ctx, shade(L.hatCol, -0.22), OUTL, 1.4);
  } else if (L.hat === 'cap') {
    ell(ctx, 0, hy - 8, 14, 7.5); fs(ctx, L.hatCol);
    if (!back) { ell(ctx, fx * 6, hy - 4 + Math.max(0, fy) * 2, 9, 3.4); fs(ctx, shade(L.hatCol, -0.2)); }
  } else if (L.hat === 'helmet') {
    ell(ctx, 0, hy - 12, 12, 13); fs(ctx, L.hatCol);
    ell(ctx, 0, hy - 3, 14.5, 4); fs(ctx, shade(L.hatCol, -0.25));
    circ(ctx, 0, hy - 25, 2.4); fs(ctx, '#d8b23a');
    if (!back) { circ(ctx, fx * 3, hy - 12, 3.2); fs(ctx, '#f2c230', OUTL, 1.2); }
  }
  if (L.hat === 'cop') {
    ell(ctx, 0, hy - 10, 13.5, 7); fs(ctx, L.hatCol);
    rr(ctx, -12, hy - 9, 24, 5, 2); fs(ctx, shade(L.hatCol, -0.3));
    if (!back) { ell(ctx, fx * 5, hy - 4 + Math.max(0, fy) * 2, 10, 3.2); fs(ctx, '#1a1a1a'); circ(ctx, fx * 3, hy - 11, 2.6); fs(ctx, '#e8c45a', OUTL, 1); }
  }
  if (L.hat === 'paper') {   // gorrito de camarera
    rr(ctx, -9, hy - 15, 18, 6, 2); fs(ctx, L.hatCol);
  }
  if (L.hat === 'chef') {
    rr(ctx, -10, hy - 13, 20, 7, 2); fs(ctx, L.hatCol);
    [[-7, -19, 7], [7, -19, 7], [0, -23, 8.5]].forEach(([x, y, r]) => { circ(ctx, x, hy + y, r); fs(ctx, L.hatCol); });
  }
  if (L.phones) {
    ctx.beginPath(); ctx.arc(0, hy - 1, 14.6, Math.PI * 1.08, Math.PI * 1.92); ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 2.6; ctx.stroke();
    [-1, 1].forEach(s => { rr(ctx, s * 13.8 - 3, hy - 3, 6, 9, 3); fs(ctx, L.acc, OUTL, 1.3); });
  }
  // Emoticono
  if (e.emote) {
    const k = clamp((e.emote.max - e.emote.t) / 0.2, 0, 1), sc = easeOutBack(k);
    ctx.save(); ctx.translate(0, -80); ctx.scale(sc / sy, sc / sx);
    circ(ctx, 0, 0, 10); fs(ctx, '#fffaf0', OUTL, 1.6);
    ctx.font = 'bold 15px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = e.emote.ch === '!' ? '#e03a2a' : '#3a2a1a'; ctx.fillText(e.emote.ch, 0, 1);
    ctx.restore();
  }
  ctx.restore();
}

function drawCat(c) {
  const moving = c.step !== c._ls; c._ls = c.step; const ph = c.step * 0.35;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.translate(c.x, c.y + 6); ctx.scale(CH * 0.85, CH * 0.85);
  ell(ctx, 0, 0, 13, 4); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  if (Math.cos(c.dir) < 0) ctx.scale(-1, 1);
  ctx.translate(0, moving ? -Math.abs(Math.sin(ph)) * 2 : 0);
  const sw = Math.sin(time * 3);
  ctx.strokeStyle = '#15141a'; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(-10, -8); ctx.quadraticCurveTo(-21, -12 + sw * 5, -17 + sw * 4, -25); ctx.stroke();
  ctx.lineWidth = 3;
  [-7, -3, 4, 8].forEach((lx, i) => { const l = moving ? Math.sin(ph + i * 1.6) * 2.5 : 0; ctx.beginPath(); ctx.moveTo(lx, -6); ctx.lineTo(lx + l, 0); ctx.stroke(); });
  ell(ctx, 0, -9, 12, 7); fs(ctx, '#1d1c24', '#0c0b10', 1.5);
  circ(ctx, 11, -16, 7); fs(ctx, '#1d1c24', '#0c0b10', 1.5);
  ctx.fillStyle = '#1d1c24'; ctx.beginPath(); ctx.moveTo(6, -20); ctx.lineTo(7, -28); ctx.lineTo(11, -22); ctx.moveTo(12, -22); ctx.lineTo(16, -28); ctx.lineTo(17, -19); ctx.fill();
  const blink = ((time + 1.3) % 2.8) < 0.12;
  [12, 15.5].forEach(x => { ell(ctx, x, -17, 1.4, blink ? 0.3 : 2); ctx.fillStyle = '#f2e04d'; ctx.fill(); });
  ctx.restore();
}

/* =========================================================
   PARTÍCULAS
   ========================================================= */
const parts = [];
function emit(type, x, y, o = {}) {
  const life = o.life || 1;
  parts.push({ type, x, y, sx: x, sy: y, vx: o.vx || 0, vy: o.vy || 0, life, max: life, size: o.size || 4, col: o.col || '#fff', rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8 });
}
function puff(x, y, n = 10, col = '#ffffff') {
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 30 + Math.random() * 50; emit('puff', x + Math.cos(a) * 8, y + Math.sin(a) * 6, { vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.6 - 15, life: 0.5 + Math.random() * 0.4, size: 6 + Math.random() * 6, col }); }
}
function leaves(x, y, n = 6, col = '#5aa64e') {
  for (let i = 0; i < n; i++) emit('leaf', x + (Math.random() - .5) * 30, y - 10 - Math.random() * 20, { vx: (Math.random() - .5) * 70, vy: -40 - Math.random() * 40, life: 0.9 + Math.random() * 0.5, size: 3 + Math.random() * 2, col });
}
function sparkles(x, y, n = 5) {
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28; emit('spark', x, y, { vx: Math.cos(a) * 60, vy: Math.sin(a) * 60 - 30, life: 0.5 + Math.random() * 0.3, size: 4 }); }
}
function flyCoins(x, y, n) { for (let i = 0; i < n; i++) emit('fly', x, y, { life: 0.45 + i * 0.12 }); }
function updateParts(dt) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.life -= dt;
    if (p.life <= 0) { parts.splice(i, 1); continue; }
    if (p.type === 'fly') {
      const k = 1 - p.life / p.max;
      p.x = lerp(p.sx, player.x, k); p.y = lerp(p.sy, player.y - 30, k) - Math.sin(k * Math.PI) * 60;
      continue;
    }
    p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
    if (p.type === 'leaf') { p.vy += 120 * dt; p.vx *= 0.97; }
    else if (p.type === 'puff' || p.type === 'dust') { p.vx *= 0.92; p.vy *= 0.92; }
    else if (p.type === 'smoke') { p.vx += Math.sin(time + p.sy) * 4 * dt; }
    else if (p.type === 'spark') { p.vy += 80 * dt; }
  }
}
function drawParts() {
  for (const p of parts) {
    const a = p.life / p.max;
    ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.4);
    if (p.type === 'puff') { circ(ctx, p.x, p.y, p.size * (1.6 - a * 0.6)); ctx.fillStyle = p.col; ctx.fill(); }
    else if (p.type === 'dust') { ctx.globalAlpha = a * 0.5; circ(ctx, p.x, p.y, p.size * (1.5 - a * 0.5)); ctx.fillStyle = '#d8c7a0'; ctx.fill(); }
    else if (p.type === 'smoke') { ctx.globalAlpha = a * 0.45; circ(ctx, p.x, p.y, p.size * (2.2 - a * 1.2)); ctx.fillStyle = '#e8e4de'; ctx.fill(); }
    else if (p.type === 'leaf') { ell(ctx, p.x, p.y, p.size, p.size * 0.55, p.rot); ctx.fillStyle = p.col; ctx.fill(); }
    else if (p.type === 'spark') {
      ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = '#fff3a0';
      ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? p.size * 0.35 : p.size; ctx.lineTo(Math.cos(i * Math.PI / 4) * r, Math.sin(i * Math.PI / 4) * r); } ctx.fill();
    } else if (p.type === 'fly') { ell(ctx, p.x, p.y, 6, 6); fs(ctx, '#f2c230', '#a07810', 1.5); }
    ctx.restore();
  }
}

/* =========================================================
   ESTADO DEL JUEGO
   ========================================================= */
let state = 'intro';
let player, guards, villagers, baskets, coins, bushes, clockmaker, line, spots = [], lola, elder, znpcs = [];
let pieces = 0, bought = false, time = 0, camShake = 0;
const bubbles = [];
let diary = [];
let secrets, hasKey, houseOpen, hollowDone, cat, watcher, door;
let smokeT = 0;

// ---------- RELOJ DEL JUEGO (día y noche) ----------
const DAY_SECONDS = 480;              // un día completo dura 8 minutos reales
let hour = 9, day = 1, baker, job, flags;
let shopkeeper, fruitseller, apples, fishing;

// ---------- INTERIORES ----------
// Cada sala es una cuadrícula: # pared · P puerta lateral (pared) · D puerta · . suelo · cualquier otra letra = mueble
const ROOMS1920 = {
  bakery: {
    house: 4, ox: 2, oy: 2, hoursKey: 'baker', npcKey: 'baker', look: 'baker',
    grid: [
      '############',
      '#SSSS..OO..#',
      '#..........#',
      '#CCCCCCC...#',
      '#..........#',
      'P..........#',
      '#..........#',
      '#..........#',
      '#####DD#####',
    ],
    hides: [[1.5, 7.4, 'sack'], [2.7, 7.5, 'sack'], [9.8, 7.4, 'sack']],
    front: [4.5, 2.5], back: [8, 2.4], frontTime: [5, 9], backTime: [3.5, 6], spawn: [6, 7.6], talkAt: [4.5, 4.05],
    backLines: ['¡Uy, el pan!', 'A ver ese horno...', 'Que no se me queme...'],
    busy: '¡Un momentito, que se me quema el pan!',
    greet: ['¡Buenos días! Pasa, pasa.', '¡Hola! ¿Qué te pongo?'], greetRude: '¡¿Y tú quién eres?!',
    alarm: { rude: '¡Un bicho raro en mi tienda! ¡GUARDIA!', steal: '¡Al ladrón! ¡GUARDIA!', behind: '¡Eh! ¡Ahí detrás no se puede pasar! ¡GUARDIA!' },
    closed: ['Cerrado. Aún huele a pan...', 'Cerrado. Todo está a oscuras.'], closing: '¡Cerramos! Fuera, fuera, que me voy a casa.',
    diaryIn: ['bakery_in', 'He entrado en la panadería. Huele de maravilla. Hay sacos de harina en un rincón y una puertecita a la izquierda.'],
  },
  clockshop: {
    house: 2, ox: 2, oy: 2, hoursKey: 'clockmaker', npcKey: 'clockmaker', look: 'clockmaker',
    grid: [
      '############',
      '#SSS..G.BBB#',
      '#..........#',
      '#CCCC..VVV.#',
      '#..........#',
      '#..........#',
      '#..........#',
      '#..........#',
      '#####DD#####',
    ],
    hides: [[1.5, 6.6, 'cabinet'], [10.5, 6.6, 'cabinet']],
    front: [2.5, 2.5], back: [9, 2.35], frontTime: [4, 7], backTime: [5, 9], spawn: [6, 7.6], talkAt: [2.5, 4.05],
    backLines: ['Veamos este muelle...', 'Hmm, un engranaje torcido.', 'Tic, tac, tic...'],
    busy: 'Un segundo... estoy con una pieza delicadísima.',
    greet: ['Buenos días. No toque nada, por favor.', 'Pase. Y cierre, que entra polvo.'], greetRude: '¿Y esas pintas? ¡Fuera de mi tienda!',
    alarm: { rude: '¡Un forastero entre mis relojes! ¡GUARDIA!', steal: '¡Ladrón! ¡Mis relojes! ¡GUARDIA!', behind: '¡Eh! ¡No toque nada ahí detrás! ¡GUARDIA!' },
    closed: ['«CERRADO». Dentro se oye tic-tac.', '«CERRADO». Dentro se oye tic-tac.'], closing: 'Es la hora de cerrar. Fuera, joven.',
    diaryIn: ['clock_in', 'He entrado en la relojería. Cientos de tic-tacs a la vez. El relojero trabaja de espaldas en su banco... a ratos.'],
  },
};
ERA1920.rooms = ROOMS1920;
let ROOMS = ROOMS1920;
let scene = 'town', room = null, roomReturn = null, roomGuard = null, npcAI = null;
const R = (x, y) => ({ x: (room.ox + x) * TILE, y: (room.oy + y) * TILE });
const roomNpc = () => room.npc || ({ baker, clockmaker, lola })[room.npcKey];
const inHours = ([a, b]) => hour >= a && hour < b;
const isNight = () => hour >= 21 || hour < 6;
function darkness() {                 // 0 = pleno día, 1 = noche cerrada
  if (hour >= 7 && hour < 18) return 0;
  if (hour >= 18 && hour < 21) return (hour - 18) / 3;
  if (hour >= 21 || hour < 5) return 1;
  return 1 - (hour - 5) / 2;
}
const duskGlow = () => Math.max(0, 1 - Math.abs(hour - 19.2) / 1.4, 1 - Math.abs(hour - 6) / 1.2);
function clockStr() { const h = Math.floor(hour), m = Math.floor((hour - h) * 6) * 10; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; }
function doorPos(i) { const h = Z.houses[i]; return { x: (h.x + h.w / 2) * TILE, y: (h.y + h.h) * TILE + 12 }; }
const lampPos = () => Z.lamps.map(P);
function litAt(p) { return darkness() < 0.5 || lampPos().some(l => dist(l, p) < 115); }
function houseWindows(h) {
  const G = houseGeom(h), out = [];
  for (const wx of [16, G.w - 16 - 26]) if (Math.abs(wx + 13 - G.w / 2) >= 34) out.push({ x: h.x * TILE + wx + 13, y: h.y * TILE + G.wallTop + 20, lx: wx, ly: G.wallTop + 9 });
  return out;
}
const windowsLit = () => (hour >= 18.5 && hour < 23.5) || (hour >= 5 && hour < 7);

function makePlayer() {
  const s = P(Z.start || ERA.start);
  return { x: s.x, y: s.y, r: 11, dir: Math.PI / 2, coins: 0, disguised: false, hidden: false, running: false, moving: false, stamina: 1, stealT: 0, step: 0, seed: 1, dustT: 0, inBush: null,
    inv: { rod: false, basket: false, map: false, suit: false, apple: 0, fish: 0, bigfish: 0, mush: 0, egg: 0, herb: 0, berry: 0, snack: 0, picnic: 0 }, snackT: 0, hunger: 1 };
}
function resetGuards() {
  guards = Z.guards.map((path, i) => {
    const wps = path.map(P);
    return { x: wps[0].x, y: wps[0].y, r: 12, dir: 0, wps, wi: 1 % wps.length, state: 'patrol', alert: 0, lost: 0, timer: 0, path: null, repath: 0, lastSeen: null, target: null, step: 0, seed: i * 2.3 };
  });
}
// Crea lo que hay en la zona actual: guardias, vecinos, objetos, personajes...
function spawnZone() {
  resetGuards();
  const pz = Z.plaza;
  villagers = Z.villagers.map((v, i) => {
    const A = v.area || (pz ? [pz.x, pz.y, pz.w, pz.h] : [4, 4, COLS - 8, ROWS - 8]);
    const x = (A[0] + 1 + Math.random() * (A[2] - 2)) * TILE, y = (A[1] + 1 + Math.random() * (A[3] - 2)) * TILE;
    return { look: 'v' + i, rumor: v.rumor, idx: i, area: A, x, y, r: 11, dir: Math.random() * 6, tx: x, ty: y, wait: Math.random() * 2, cool: 0, step: 0, seed: Math.random() * 10, path: null, repath: 0, inside: false };
  });
  baskets = Z.baskets.map(p => ({ ...P(p), full: true, t: 0, wob: 0 }));
  coins = Z.coins.map(p => ({ ...P(p), taken: false }));
  bushes = [...Z.bushes.map(p => ({ ...P(p), type: 'bush', wob: 0 })), ...Z.hay.map((p, i) => ({ ...P(p), type: 'hay', key: i === Z.keyHay, wob: 0 }))];
  line = Z.clothesline ? P(Z.clothesline) : null;
  spots = Z.spots.map(sp => ({ ...sp, ...P(sp.at) }));
  elder = Z.elder ? { ...P(Z.elder), r: 11, dir: Math.PI / 2, step: 0, seed: 9 } : null;
  const s1 = Z.shopStall && P(Z.shopStall), s2 = Z.buyStall && P(Z.buyStall);
  shopkeeper = s1 ? { x: s1.x, y: s1.y - 8, r: 11, dir: Math.PI / 2, step: 0, seed: 5 } : null;
  fruitseller = s2 ? { x: s2.x, y: s2.y - 8, r: 11, dir: Math.PI / 2, step: 0, seed: 6 } : null;
  const C = Z.collect || ERA.collect;
  apples = Z.apples.map(p => ({ ...P(p), takenDay: 0, kind: C.kind || ST.collect }));
  znpcs = Z.npcs.map(n => ({ ...n, ...P(n.at), r: 11, dir: n.dir ?? Math.PI / 2, step: 0, seed: n.seed || 3, away: false }));
  fishing = null; bubbles.length = 0; parts.length = 0;
}
// Cada zona recuerda qué monedas, cestas y frutos se han cogido
function storeZone() {
  if (!coins) return;
  zoneMem[zoneId] = { coins: coins.map(c => c.taken), baskets: baskets.map(b => [b.full, Math.round(b.t)]), apples: apples.map(a => a.takenDay) };
}
function restoreZone() {
  const m = zoneMem[zoneId]; if (!m) return;
  (m.coins || []).forEach((t, i) => { if (coins[i]) coins[i].taken = t; });
  (m.baskets || []).forEach(([f, t], i) => { if (baskets[i]) { baskets[i].full = f; baskets[i].t = t; } });
  (m.apples || []).forEach((t, i) => { if (apples[i]) apples[i].takenDay = t; });
}
function loadZone(id) {
  storeZone();
  zoneId = id; Z = zoneData(id); ST = { ...ERA.style, ...(Z.style || {}) };
  buildMap(); townMap = map; buildGround(); buildArt();
  spawnZone(); restoreZone();
  if (Z.enter) Z.enter();
}
// Cruza a otra zona por un camino del borde del mapa
function changeZone(to, at) {
  if (state !== 'play' || scene !== 'town') return;
  sfx('cloth');
  fadeSwap(() => {
    loadZone(to);
    const p = P(at); player.x = p.x; player.y = p.y; player.vx = player.vy = 0; player.hidden = false; player.inBush = null;
    toast(`📍 ${zoneName(to)}`, 2200);
    if (Z.diary) addDiary('zone' + chapter + '_' + to, Z.diary);
    if (typeof placeByTime === 'function') placeByTime();
  });
}
function exitAt() {
  if (!Z.exits) return null;
  const tx = Math.floor(player.x / TILE), ty = Math.floor(player.y / TILE);
  const side = tx <= 0 ? 'W' : tx >= COLS - 1 ? 'E' : ty <= 0 ? 'N' : ty >= ROWS - 1 ? 'S' : null;
  return side && Z.exits[side];
}
function initWorld(zone = 'town') {
  if (scene !== 'town') exitScene();
  zoneMem = {}; coins = null;
  loadZone(zone);
  player = makePlayer();
  clockmaker = { ...P(ERA.clockmaker || [0, 0]), r: 11, dir: Math.PI / 2, step: 0, seed: 4 };
  lola = { x: 0, y: 0, r: 11, dir: Math.PI / 2, step: 0, seed: 8 };
  bubbles.length = 0; parts.length = 0;
  diary = [];
  pieces = ERA.pieceBase || 0; bought = false;
  secrets = new Set(); hasKey = false; houseOpen = false; hollowDone = false;
  door = P(ERA.abandonedDoor);
  const cp = ERA.catPath.map(P);
  cat = { x: cp[0].x, y: cp[0].y, r: 8, dir: Math.PI, wps: cp, wi: 0, moving: false, seen: false, step: 0, path: null, repath: 0 };
  watcher = { i: 0, ...P(ERA.watcherSpots[0]), dir: 0, alpha: 0, gone: false, cool: 0, note: null, step: 0, seed: 7 };
  hour = 9; day = 1;
  baker = { ...P(ERA.baker || [0, 0]), r: 11, dir: Math.PI / 2, step: 0, seed: 2 };
  job = { active: false, targets: [], delivered: [], doneDay: 0 };
  flags = {};
  door.ent = { x: door.x, y: door.y };
  if (ERA.init) ERA.init();
}
// Cambia de época: nuevos personajes, interiores y música (el mapa lo crea initWorld)
function setEra(i) {
  if (scene !== 'town') exitScene();
  chapter = i; ERA = ERAS[i]; ERA.zones = ERA.zones || {};
  applyEraLooks();
  ROOMS = ERA.rooms || {};
  for (const id in ROOMS) delete ROOMS[id].map;
  setMusic();
}
// Coloca a los vecinos según la hora (al cargar o despertar)
function placeByTime() {
  villagers.forEach(v => { v.inside = isNight(); if (v.inside) Object.assign(v, doorPos(Z.villagers[v.idx].home)); v.path = null; });
}
const price = () => houseOpen ? 5 : ERA.price;
function emote(e, ch, t = 1.3) { e.emote = { ch, t, max: t }; }
function addSecret(id) {
  if (secrets.has(id)) return;
  secrets.add(id);
  toast(`🔍 Secreto descubierto (${secrets.size}/${ERA.secretsTotal})`, 2200);
  saveGame();   // misión completada: se guarda
}

// ---------- DIARIO ----------
function addDiary(id, text) {
  if (diary.some(d => d.id === id)) return;
  diary.push({ id, text });
  $('diaryDot').classList.add('on');
  if (diary.length > 1 && !toastBusy) toast('📓 Nueva anotación en el diario', 1800);
}
function openDiary() {
  if (state !== 'play') return;
  state = 'diary'; setDuck(0.5);
  document.querySelector('.diarycard h2').textContent = `📓 Diario · 🔍 ${secrets.size}/${ERA.secretsTotal}`;
  $('diaryList').innerHTML = diary.map(d => `<li>${d.text}</li>`).join('');
  $('diary').style.display = 'flex';
  $('diaryDot').classList.remove('on');
}
function closeDiary() { if (state !== 'diary') return; $('diary').style.display = 'none'; state = 'play'; setDuck(1); }
$('btnDiary').addEventListener('click', () => state === 'diary' ? closeDiary() : openDiary());
$('diaryClose').addEventListener('click', closeDiary);

// ---------- BOCADILLOS / AVISOS ----------
function say(ent, text, t = 2.2) {
  const i = bubbles.findIndex(b => b.ent === ent); if (i >= 0) bubbles.splice(i, 1);
  bubbles.push({ ent, text, t, max: t });
}
const toastQueue = []; let toastBusy = false;
function toast(text, ms = 3500) { if (ms >= 5000) { clue(text); return; } toastQueue.push([text, ms]); if (!toastBusy) nextToast(); }
// Pistas y textos importantes: cuadro grande que para el juego hasta que el jugador lo cierra
const clueQueue = []; let clueOpenT = 0, cluePrev = 'play';
function clue(text) { clueQueue.push(text); if (state !== 'clue') nextClue(); else $('clueMore').textContent = `(${clueQueue.length} más)`; }
function nextClue() {
  if (!clueQueue.length) return;
  if (state !== 'clue') cluePrev = state;
  state = 'clue'; clueOpenT = performance.now();
  $('clueText').innerHTML = clueQueue.shift();
  $('clueMore').textContent = clueQueue.length ? `(${clueQueue.length} más)` : '';
  $('clue').style.display = 'flex';
}
function closeClue() {
  if (state !== 'clue' || performance.now() - clueOpenT < 400) return;
  sfx('cloth');
  if (clueQueue.length) { nextClue(); return; }
  $('clue').style.display = 'none';
  state = ['fade', 'clue', 'intro'].includes(cluePrev) ? 'play' : cluePrev;
}
$('clue').addEventListener('click', closeClue);
addEventListener('keydown', e => {
  if (state !== 'clue') return;
  if (['e', ' ', 'enter', 'escape'].includes(e.key.toLowerCase())) { if (!e.repeat) closeClue(); e.preventDefault(); }   // la tecla mantenida no cierra
  e.stopImmediatePropagation();
}, true);
function nextToast() {
  const el = $('toast');
  if (!toastQueue.length) { toastBusy = false; el.style.opacity = 0; return; }
  toastBusy = true;
  const [text, ms] = toastQueue.shift();
  el.innerHTML = text; el.style.opacity = 1;
  setTimeout(() => { el.style.opacity = 0; setTimeout(nextToast, 250); }, ms);
}

/* =========================================================
   AUDIO: música y efectos sintetizados (sin archivos)
   ========================================================= */
const SET_KEY = 'thelostwatch_settings';
const settings = Object.assign({ music: 0.5, sfx: 0.8 }, (() => { try { return JSON.parse(localStorage.getItem(SET_KEY)) || {}; } catch (e) { return {}; } })());
function saveSettings() { try { localStorage.setItem(SET_KEY, JSON.stringify(settings)); } catch (e) { /* sin almacenamiento */ } }
let actx = null, musicGain, sfxGain, noiseBuf, duck = 1, tension = 0;

function audioInit() {
  if (actx) { if (actx.state === 'suspended') actx.resume(); return; }
  try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  const comp = actx.createDynamicsCompressor(); comp.connect(actx.destination);
  musicGain = actx.createGain(); musicGain.gain.value = 0; musicGain.connect(comp);
  sfxGain = actx.createGain(); sfxGain.connect(comp);
  noiseBuf = actx.createBuffer(1, actx.sampleRate, actx.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  applyVolumes();
  startMusic();
}
function applyVolumes() {
  if (!actx) return;
  musicGain.gain.setTargetAtTime(settings.music * 0.6 * duck, actx.currentTime, 0.25);
  sfxGain.gain.setTargetAtTime(settings.sfx, actx.currentTime, 0.05);
}
function setDuck(v) { duck = v; applyVolumes(); }
function tone(f, t, d, { type = 'triangle', vol = 0.05, out = sfxGain, attack = 0.005, slide = 0 } = {}) {
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(out); o.start(t); o.stop(t + d + 0.05);
}
function noise(t, d, { vol = 0.05, freq = 2000, q = 1, type = 'bandpass', out = sfxGain } = {}) {
  const s = actx.createBufferSource(); s.buffer = noiseBuf;
  const f = actx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = actx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.02);
}
function sfx(type) {
  if (!actx) return;
  const t = actx.currentTime;
  const seq = (notes, opt) => { let tt = t; for (const [f, d] of notes) { tone(f, tt, d * 1.6, opt); tt += d; } };
  switch (type) {
    case 'coin': seq([[988, .06], [1319, .12]], { type: 'square', vol: .03 }); break;
    case 'alert': tone(520, t, .14, { type: 'square', vol: .045 }); tone(390, t + .12, .3, { type: 'square', vol: .045 }); break;
    case 'hey': tone(620, t, .14, { vol: .06, slide: 1.3 }); break;
    case 'cloth': noise(t, .4, { vol: .12, freq: 3000, q: .7 }); seq([[523, .07], [659, .07], [784, .12]], { vol: .05 }); break;
    case 'caught': seq([[392, .18], [330, .18], [262, .45]], { type: 'square', vol: .045 }); break;
    case 'win': seq([[523, .12], [659, .12], [784, .12], [1047, .45]], { vol: .07 }); break;
    case 'note': noise(t, .15, { vol: .08, freq: 5000, q: .5 }); tone(880, t + .05, .22, { vol: .03 }); break;
    case 'no': tone(190, t, .22, { type: 'square', vol: .035, slide: .8 }); break;
    case 'rustle': noise(t, .28, { vol: .14, freq: 2500, q: .6 }); break;
    case 'meow': tone(650, t, .4, { vol: .05, slide: 1.45 }); break;
    case 'door': tone(95, t, .7, { type: 'sawtooth', vol: .025, slide: 1.7 }); noise(t + .1, .4, { vol: .07, freq: 500 }); break;
    case 'puff': noise(t, .45, { vol: .09, freq: 1200, q: .5 }); break;
  }
}
function footstep(onRoad) { if (actx) noise(actx.currentTime, 0.07, { vol: onRoad ? 0.05 : 0.03, freq: onRoad ? 1500 : 650, q: 1.3 }); }

// Música: progresión acogedora (Do - Lam - Fa - Sol) que se vuelve tensa en las persecuciones
let EIGHTH = 60 / 92 / 2;
function setMusic() { EIGHTH = 60 / ERA.music.bpm / 2; if (actx) melodies = [genMelody(11 + chapter * 100), genMelody(23 + chapter * 100), genMelody(11 + chapter * 100), genMelody(37 + chapter * 100)]; }
const CHORDS = [[48, [60, 64, 67]], [45, [57, 60, 64]], [41, [57, 60, 65]], [43, [59, 62, 67]]];
const SCALE = [60, 62, 64, 67, 69, 72, 74, 76];
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
let mStep = 0, mNext = 0, melodies = [];
function genMelody(seed) { const r = rng(seed); return Array.from({ length: 16 }, (_, i) => r() < (i % 2 ? 0.3 : 0.62) ? SCALE[Math.floor(r() * SCALE.length)] : null); }
function startMusic() {
  setMusic();
  mNext = actx.currentTime + 0.2; mStep = 0;
  setInterval(() => {
    while (mNext < actx.currentTime + 0.15) {
      playStep(mStep, mNext);
      const sw = ERA.music.swing && tension <= 0.5 ? (mStep % 2 ? 0.67 : 1.33) : 1;   // ritmo "swing" de los 50
      mNext += EIGHTH * (tension > 0.5 ? 0.75 : 1) * sw; mStep++;
    }
  }, 25);
}
function playStep(s, t) {
  const [root, chord] = CHORDS[Math.floor(s / 16) % 4], out = musicGain, tense = tension > 0.5;
  if (s % 16 === 0) chord.forEach(n => { tone(mtof(n), t, EIGHTH * 17, { type: 'sine', vol: tense ? 0.012 : 0.022, attack: 0.7, out }); tone(mtof(n - 12) * 1.003, t, EIGHTH * 17, { type: 'triangle', vol: 0.008, attack: 0.9, out }); });
  if (!tense) {
    if (ERA.music.swing) { if (s % 2 === 0) tone(mtof(root - 12 + [0, 4, 7, 9, 12, 9, 7, 4][(s / 2) % 8]), t, EIGHTH * 1.6, { type: 'triangle', vol: 0.07, attack: 0.01, out }); if (s % 4 === 2) noise(t, 0.08, { vol: 0.03, freq: 1800, q: 0.8, out }); }
    else if (s % 4 === 0) tone(mtof(root), t, EIGHTH * 3, { type: 'sine', vol: 0.07, attack: 0.01, out });
    const n = melodies[Math.floor(s / 64) % 4][s % 16];
    if (n) { tone(mtof(n), t, EIGHTH * 1.8, { vol: 0.03, out }); tone(mtof(n), t + EIGHTH * 3, EIGHTH * 1.5, { vol: 0.009, out }); }
    if (s % 2 === 1) noise(t, 0.04, { vol: 0.01, freq: 8000, type: 'highpass', out });
    if (s % 8 === 0 && Math.random() < 0.2) { const bt = t + Math.random() * 0.6, bf = 2400 + Math.random() * 1500; for (let k = 0; k < 3; k++) tone(bf, bt + k * 0.09, 0.07, { type: 'sine', vol: 0.012, slide: 1.25, out }); }
  } else {
    tone(mtof(root - 12), t, EIGHTH * 0.8, { type: 'triangle', vol: 0.06, out });
    tone(mtof(root + 12 + [0, 3, 7, 10][s % 4]), t, EIGHTH * 0.5, { type: 'square', vol: 0.016, out });
    noise(t, 0.03, { vol: s % 2 ? 0.012 : 0.025, freq: 6000, type: 'highpass', out });
  }
}

// ---------- ENTRADA ----------
const keys = {};
const isTouch = ('ontouchstart' in window) || matchMedia('(pointer:coarse)').matches;
if (isTouch) document.body.classList.add('touch');
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  keys[k] = true;
  if (k === 't' && !e.repeat) askTravel();
  if (['e', ' ', 'enter'].includes(k) && state === 'play') { if (!e.repeat) act(); e.preventDefault(); }
  if (k === 'm') openMap();
  if (state === 'shop' || state === 'map') { if (k === 'escape' || k === 'p') { closeShop(); closeMap(); } return; }
  if (k === 'j') state === 'diary' ? closeDiary() : openDiary();
  if (k === 'escape' || k === 'p') {
    if (state === 'diary') closeDiary();
    else if (state === 'pause') closePause();
    else openPause();
  }
  if (e.key.startsWith('Arrow')) e.preventDefault();
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

const stick = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
const STICK_R = 42;            // radio de recorrido del joystick (px)
let touchRun = false;
// Joystick flotante: aparece donde apoyas el dedo y desaparece al soltar
function showStick(x, y) {
  const el = $('stick');
  el.style.left = x + 'px'; el.style.top = y + 'px';
  el.classList.add('on');
}
addEventListener('touchstart', e => {
  if (state !== 'play') return;
  for (const t of e.changedTouches) {
    if (t.target.closest && t.target.closest('button, .card, #hud, #hudMenu')) continue;
    // cualquier parte libre de la pantalla sirve, salvo la esquina de los botones
    const inButtons = t.clientX > innerWidth - 190 && t.clientY > innerHeight - 170;
    if (stick.id === null && !inButtons) { stick.id = t.identifier; stick.ox = t.clientX; stick.oy = t.clientY; stick.x = stick.y = 0; showStick(t.clientX, t.clientY); }
  }
}, { passive: true });
addEventListener('touchmove', e => {
  for (const t of e.changedTouches) if (t.identifier === stick.id) {
    let dx = t.clientX - stick.ox, dy = t.clientY - stick.oy; const d = Math.hypot(dx, dy);
    // si el dedo se aleja mucho, la base le sigue (no hay que volver al punto inicial)
    if (d > STICK_R * 1.6) { const k = (d - STICK_R * 1.6) / d; stick.ox += dx * k; stick.oy += dy * k; dx -= dx * k; dy -= dy * k; showStick(stick.ox, stick.oy); }
    const dd = Math.hypot(dx, dy);
    if (dd > STICK_R) { dx = dx / dd * STICK_R; dy = dy / dd * STICK_R; }
    stick.x = dx / STICK_R; stick.y = dy / STICK_R;
    $('knob').style.transform = `translate(${dx}px,${dy}px)`;
  }
}, { passive: true });
const endTouch = e => { for (const t of e.changedTouches) if (t.identifier === stick.id) { stick.id = null; stick.x = stick.y = 0; $('knob').style.transform = ''; $('stick').classList.remove('on'); } };
addEventListener('touchend', endTouch); addEventListener('touchcancel', endTouch);
$('btnAct').addEventListener('touchstart', e => { e.preventDefault(); if (state === 'play') act(); });
$('btnAct').addEventListener('click', () => { if (state === 'play' && !isTouch) act(); });
// Correr: solo mientras mantienes pulsado el botón (por defecto, anda)
const setRun = on => { touchRun = on; $('btnRun').classList.toggle('on', on); };
$('btnRun').addEventListener('touchstart', e => { e.preventDefault(); setRun(true); });
$('btnRun').addEventListener('touchend', e => { e.preventDefault(); setRun(false); });
$('btnRun').addEventListener('touchcancel', () => setRun(false));
addEventListener('blur', () => setRun(false));

/* =========================================================
   INTERACCIONES (etiquetas neutras: sin pistas)
   ========================================================= */
function interactables() {
  if (scene !== 'town') return roomInteractables();
  const list = spots.filter(sp => !sp.when || sp.when()).map(sp => ({ x: sp.x, y: sp.y, label: sp.label || 'Examinar', fn: sp.fn }));
  if (line && !player.disguised) list.push({ ...line, label: 'Coger ropa', fn: takeClothes });
  if (inHours(ERA.hours.market)) baskets.forEach(b => { if (b.full) list.push({ x: b.x, y: b.y, label: 'Coger', fn: () => steal(b) }); });
  // a las casas se entra caminando hasta la puerta (doors.js), sin pulsar nada
  if (inHours(ERA.hours.market)) {
    if (shopkeeper) list.push({ x: shopkeeper.x, y: shopkeeper.y + 30, label: 'Comprar', fn: openShop });
    if (fruitseller) list.push({ x: fruitseller.x, y: fruitseller.y + 30, label: 'Hablar', fn: talkFruitseller });
  }
  if (player.inv.rod && !fishing && waterNear()) list.push({ x: player.x, y: player.y + 38, label: 'Pescar', fn: startFishing });
  if (job.active && inTown()) job.targets.forEach(t => { if (!job.delivered.includes(t)) list.push({ ...doorPos(ERA.deliveries[t].house), label: ERA.job.label, fn: () => deliver(t) }); });
  villagers.forEach(v => { if (!v.inside) list.push({ x: v.x, y: v.y, label: 'Hablar', fn: () => talkVillager(v) }); });
  bushes.forEach(b => { if (b.type === 'hay') list.push({ x: b.x, y: b.y, label: 'Examinar', fn: () => searchHay(b) }); });
  if (inTown()) {
    list.push({ ...door, label: 'Examinar', fn: ERA.doorFn || tryDoor });
    const [hx, hy] = ERA.hollow;
    list.push({ x: (hx + 0.5) * TILE, y: (hy + 1.1) * TILE, label: 'Examinar', fn: searchHollow });
    if (watcher.note) list.push({ ...watcher.note, label: 'Examinar', fn: readWatcherNote });
  }
  if (elder && !elder.away) list.push({ x: elder.x, y: elder.y, label: 'Hablar', fn: ERA.talkElder });
  znpcs.forEach(n => { if (!n.away && n.talk) list.push({ x: n.x, y: n.y, label: n.label || 'Hablar', fn: () => n.talk(n) }); });
  if (Z.interact) list.push(...Z.interact());
  return list;
}
function nearestInteractable() {
  let best = null, bd = 54;
  for (const it of interactables()) { const d = dist(it, player); if (d < bd) { bd = d; best = it; } }
  return best;
}
function act() {
  if (fishing) { reelIn(); return; }
  const it = nearestInteractable();
  if (it) { player.dir = angleTo(player, it); it.fn(); }
}
function readNote() {
  sfx('note'); emote(player, '?');
  toast('📜 <i>«Cinco piezas, cinco tiempos. La primera la guarda quien vive de contar las horas.» — A.V.</i>', 6000);
  addDiary('note', 'Una nota en el suelo del bosque: «Cinco piezas, cinco tiempos. La primera la guarda quien vive de contar las horas.» Firmado: A.V.');
}
function readStone() {
  sfx('note'); emote(player, '?');
  toast('🪨 Hay algo grabado en la piedra: <b>«A.V. — 1347»</b>', 4500);
  addDiary('stone', 'Una piedra junto al río con un grabado: «A.V. — 1347». Otra vez esas iniciales... ¿y ese año?');
  addSecret('stone');
}
function takeClothes() {
  player.disguised = true; player.spin = 0.55; sfx('cloth');
  puff(player.x, player.y - 30, 14, '#fff8e8');
  setTimeout(() => say(player, 'Esto me queda... raro.', 2), 500);
  addDiary('clothes', 'He cogido ropa de un tendedero. Ahora me parezco un poco más a la gente de aquí.');
}
function steal(b) {
  b.full = false; b.t = 45; b.wob = 0.4; player.coins += 3; player.stealT = 1.5; player.reach = 0.45;
  sfx('coin'); flyCoins(b.x, b.y - 8, 3);
  setTimeout(() => sparkles(player.x, player.y - 40, 6), 500);
}
function talkClockmaker() {
  clockmaker.hop = 0.35; clockmaker.dir = angleTo(clockmaker, player);
  if (flags.stoleDone) { emote(clockmaker, '!'); say(clockmaker, 'Alguien me robó una pieza de la vitrina... ¡Como lo pille!', 3); return; }
  if (bought) { say(clockmaker, 'Ese reloj suyo... no es de este tiempo, ¿verdad?', 3); return; }
  if (!player.disguised) {
    sfx('no'); emote(clockmaker, '!');
    say(clockmaker, '¿Y esas pintas? No atiendo a forasteros.', 3);
    addDiary('clock_rude', 'El relojero ni me ha mirado a la cara. No le gustan los forasteros.');
    return;
  }
  if (houseOpen && !clockmaker.toldValverde) {
    clockmaker.toldValverde = true; emote(clockmaker, '!');
    say(clockmaker, '¿Valverde? Fue mi maestro. Desapareció en 1890... Dijo que un día vendría alguien «de otro tiempo». Por él, la pieza es suya por 5 monedas.', 6);
    addDiary('clock_valverde', 'El relojero fue aprendiz de Adrián Valverde, que desapareció en 1890 anunciando que vendría alguien «de otro tiempo». Ahora me deja la pieza por 5 monedas.');
    return;
  }
  if (player.coins < price()) {
    say(clockmaker, houseOpen ? 'Por el maestro, 5 monedas. Ni una menos.' : `¿Esta pieza dorada? Rarísima. Por ${ERA.price} monedas es suya.`, 3.5);
    addDiary('clock_price', `El relojero tiene una pieza dorada... y encaja con mi reloj. Pide ${ERA.price} monedas.`);
    return;
  }
  player.coins -= price(); pieces = 1; bought = true; sfx('win');
  player.hop = 0.35; sparkles(player.x, player.y - 50, 12);
  say(clockmaker, 'Trato hecho, joven.', 3);
  addDiary('piece1', '¡La primera pieza! Al encajarla, el reloj ha vuelto a hacer tic-tac.');
  setTimeout(showWin, 1400);
}
function talkVillager(v) {
  if (!player.disguised || player.stealT > 0) { villagerAlarm(v); return; }
  v.wait = 3.5; v.dir = angleTo(v, player); v.hop = 0.35;
  say(v, v.rumor, 4);
  addDiary('rumor' + v.idx, `Un vecino me contó: «${v.rumor}»`);
}
// ----- Panadería: trabajo de repartidor -----
function talkBaker() {
  baker.hop = 0.35; baker.dir = angleTo(baker, player);
  if (!player.disguised) { sfx('no'); say(baker, '¡Uy! Con esas pintas no te contrato, que me espantas a la clientela.', 3.5); return; }
  if (secrets.has('photo') && !flags.rosaTold) {
    flags.rosaTold = true; emote(baker, '…');
    say(baker, '¿Has visto mi foto? Ese señor me regaló un bollo y me dijo que venía «de muy lejos». Tenía un reloj como el tuyo... Nunca volvió.', 7);
    addDiary('rosa', 'La panadera se llama Rosa. De niña conoció a A.V.: decía venir «de muy lejos» y llevaba un reloj como el mío. Nunca volvió.');
    return;
  }
  if (job.active) {
    const left = job.targets.filter(t => !job.delivered.includes(t));
    if (!left.length) {
      job.active = false; job.doneDay = day; player.coins += 3; sfx('win'); flyCoins(baker.x, baker.y - 30, 3);
      say(baker, '¡Todo entregado! Toma, 3 monedas extra. Vuelve mañana si quieres.', 3.5);
      addDiary('job_done', 'He terminado un reparto para la panadera. Es dinero honrado... y nadie sospecha de un repartidor.');
      saveGame();
    } else say(baker, `Aún te falta: ${left.map(t => ERA.deliveries[t].short).join(', ')}.`, 3.5);
    return;
  }
  if (job.doneDay === day) { say(baker, 'Por hoy ya está. Vuelve mañana temprano.', 3); return; }
  if (hour >= 11) { say(baker, 'El pan de hoy ya está repartido. Ven mañana tempranito.', 3); return; }
  const pool = [0, 1, 2, 3].sort(() => Math.random() - 0.5).slice(0, 3);
  job.active = true; job.targets = pool; job.delivered = [];
  const names = pool.map(t => ERA.deliveries[t].name);
  say(baker, `¿Buscas trabajo? Lleva pan a ${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}. ¡Antes de mediodía!`, 7);
  addDiary('job' + day, `Día ${day}: la panadera me ha encargado llevar pan a ${names.slice(0, -1).join(', ')} y ${names[names.length - 1]} antes de mediodía.`);
}
function deliver(t) {
  job.delivered.push(t); player.coins += 2; player.reach = 0.4; sfx('coin');
  const d = doorPos(ERA.deliveries[t].house);
  flyCoins(d.x, d.y - 20, 2);
  say({ x: d.x, y: d.y + 10 }, pick(ERA.job.thanks), 2.2);
  if (job.delivered.length === job.targets.length) setTimeout(() => say(player, ERA.job.last, 2), 900);
}
// ----- Ultramarinos (tienda) -----
function openShop() {
  shopkeeper.hop = 0.35;
  if (!player.disguised) { sfx('no'); say(shopkeeper, ERA.shopInfo.rude, 3.5); return; }
  state = 'shop'; setDuck(0.5); sfx('door');
  renderShop();
}
function renderShop(msg = '') {
  const inv = player.inv;
  const rows = ERA.shop.map(it => {
    const owned = !it.use && inv[it.id];
    const can = !owned && player.coins >= it.price;
    return `<div class="shoprow${owned ? ' owned' : ''}">
      <div><b>${it.name}</b><small>${it.desc}</small></div>
      <button data-buy="${it.id}" ${can ? '' : 'disabled'}>${owned ? '✔ Tuyo' : `🪙 ${it.price}`}</button></div>`;
  }).join('');
  showScreen(`<h2>${ERA.shopInfo.title}</h2>
    <p class="savedinfo">${ERA.shopInfo.greet} · Tienes 🪙 ${player.coins}</p>
    <div class="shoplist">${rows}</div>
    <p class="shopmsg">${msg}</p>
    <button id="shopClose">Salir</button>`);
  document.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => buy(b.dataset.buy));
  $('shopClose').onclick = closeShop;
}
function buy(id) {
  const it = ERA.shop.find(i => i.id === id);
  if (player.coins < it.price) return;
  player.coins -= it.price; sfx('coin');
  let msg = '';
  if (id === 'snack') { player.inv.snack = (player.inv.snack || 0) + 1; msg = `${ERA.snackEmoji} Guardado en la mochila. Cómetelo junto a una hoguera: llena la tripa y da energía para correr.`; }
  else {
    player.inv[id] = true;
    msg = id === 'map' ? `🗺️ Ya puedes consultar el mapa (${isTouch ? 'botón 🗺️' : 'tecla M'}).` : ERA.shopInfo.msgs[id];
    if (id === 'suit') { player.spin = 0.55; puff(player.x, player.y - 30, 14, '#fff8e8'); }
    addDiary('buy_' + id, `He comprado ${it.name.slice(it.name.indexOf(' ') + 1).toLowerCase()} en ${ERA.shopInfo.place}.`);
    saveGame();
  }
  renderShop(msg);
}
function closeShop() { if (state !== 'shop') return; hideScreen(); state = 'play'; setDuck(1); }

// ----- Puesto del mercado: compra fruta y pescado -----
function talkFruitseller() {
  const f = fruitseller, inv = player.inv;
  f.hop = 0.35; f.dir = angleTo(f, player);
  if (!player.disguised) { sfx('no'); say(f, ERA.sellerInfo.rude, 3); return; }
  const S = ERA.sell, EM = { apple: ERA.collect.emoji, fish: '🐟', bigfish: '🐠', mush: '🍄' };
  const total = Object.keys(S).reduce((t, k) => t + (inv[k] || 0) * S[k], 0);
  if (!total) { say(f, pick(ERA.sellerInfo.idle), 3.5); return; }
  const parts = [];
  for (const k in S) if (inv[k]) { parts.push(`${inv[k]} ${EM[k] || ''}`); inv[k] = 0; }
  player.coins += total; sfx('win'); flyCoins(f.x, f.y - 30, Math.min(total, 6));
  say(f, `${parts.join(' + ')}... ¡Toma, ${total} monedas!`, 3);
  addDiary('sold', ERA.sellerInfo.diary);
  saveGame();
}

// ----- Pesca -----
// Agua a un paso del jugador (para pescar)
function waterNear() {
  if (scene !== 'town') return null;
  const px = player.x / TILE, py = player.y / TILE; let best = null, bd = 1.45;
  for (let y = Math.floor(py) - 2; y <= Math.floor(py) + 2; y++) for (let x = Math.floor(px) - 2; x <= Math.floor(px) + 2; x++) {
    if (!map[y] || map[y][x] !== WATER) continue;
    const d = Math.hypot(x + .5 - px, y + .5 - py); if (d < bd) { bd = d; best = { x: (x + .5) * TILE, y: (y + .5) * TILE }; }
  }
  return best;
}
function startFishing() {
  const w = waterNear(); if (!w) return;
  fishing = { phase: 'wait', t: 5 + Math.random() * 6, bob: { x: w.x + (Math.random() - .5) * 10, y: w.y + (Math.random() - .5) * 8 } };
  player.dir = angleTo(player, fishing.bob); player.reach = 0.4; sfx('cloth');
  puff(fishing.bob.x, fishing.bob.y, 4, '#cfe8f5');
}
function updateFishing(dt) {
  const f = fishing; f.t -= dt;
  if (f.phase === 'wait' && f.t <= 0) { f.phase = 'bite'; f.t = 0.65; emote(player, '!'); sfx('alert'); puff(f.bob.x, f.bob.y, 6, '#cfe8f5'); }
  else if (f.phase === 'bite' && f.t <= 0) { fishing = null; sfx('no'); say(player, pick(['¡Se ha escapado!', 'Vaya, demasiado lento...', 'Casi...']), 1.8); }
}
function reelIn() {
  const f = fishing; fishing = null; player.reach = 0.4;
  if (f.phase !== 'bite') { sfx('rustle'); say(player, 'Nada... habrá que esperar a que piquen.', 1.8); return; }
  const r = Math.random(), early = hour >= 5 && hour < 9;
  puff(f.bob.x, f.bob.y, 10, '#cfe8f5'); player.hop = 0.35;
  if (!flags.bottle && r < 0.07) {
    flags.bottle = true; sfx('note');
    toast(ERA.texts.bottle[0], 7000);
    addDiary('bottle', ERA.texts.bottle[1]);
    saveGame(); return;
  }
  if (r < 0.17) { sfx('no'); say(player, 'Una bota vieja. Genial.', 2); emote(player, '…'); return; }
  if (r < (early ? 0.5 : 0.32)) { player.inv.bigfish++; sfx('win'); say(player, '¡Menudo pez! 🐠', 2); sparkles(player.x, player.y - 40, 8); }
  else { player.inv.fish++; sfx('coin'); say(player, '¡Un pez! 🐟', 1.6); }
  addDiary('fish', 'He pescado en el río. Seguro que alguien en el pueblo me compra el pescado.');
}

// ----- Manzanas del bosque -----
const appleCap = () => player.inv.basket ? 10 : 3;
function updateApples() {
  const C = Z.collect || ERA.collect, key = C.inv || 'apple';
  for (const a of apples) {
    if (a.takenDay >= day || dist(a, player) > 22) continue;
    if (player.inv[key] >= appleCap()) {
      if (!(flags.fullT > time)) { flags.fullT = time + 4; say(player, player.inv.basket ? C.fullBag : C.full, 2); }
      continue;
    }
    a.takenDay = day; player.inv[key]++; sfx('coin'); leaves(a.x, a.y - 6, 4, C.color || (ST.collect === 'apple' ? '#d6453a' : '#bfe3d0'));
    say(player, `${C.emoji} ${player.inv[key]}/${appleCap()}`, 1);
    if (C.diary) addDiary('collect_' + key, C.diary);
  }
}

// ----- Mapa -----
function openMap() {
  if (!player.inv.map || (state !== 'play' && state !== 'map')) return;
  if (state === 'map') { closeMap(); return; }
  state = 'map'; setDuck(0.5); sfx('cloth');
  showScreen(`<h2>🗺️ ${zoneName(zoneId)}</h2><canvas id="mapCv"></canvas><br><button id="mapClose">Cerrar</button>`);
  const c = $('mapCv'), S = 10; c.width = COLS * S; c.height = ROWS * S; const g = c.getContext('2d');
  const col = { [GRASS]: '#9cc46a', [ROAD]: ST.road === 'asphalt' ? '#8c8f96' : '#d9c08e', [PLAZA]: '#cdb894', [HOUSE]: '#9cc46a', [TREE]: '#4d8a46', [WATER]: '#5fa8d3', [BRIDGE]: '#a8794a', [FURN]: '#b59a6a', [WALL]: '#8d8a84' };
  const sand = new Set(Z._sand.map(([x, y]) => y * COLS + x));
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const k = y * COLS + x; g.fillStyle = Z._fieldSet.has(k) ? '#d8b85c' : sand.has(k) ? '#ead6a0' : col[map[y][x]]; g.fillRect(x * S, y * S, S, S); }
  g.textAlign = 'center'; g.font = 'bold 11px Trebuchet MS';
  Z.houses.forEach(h => {
    g.fillStyle = h.roof; g.strokeStyle = '#3a2a1e'; g.lineWidth = 2; g.fillRect(h.x * S, h.y * S, h.w * S, h.h * S); g.strokeRect(h.x * S, h.y * S, h.w * S, h.h * S);
    const label = h.sign || (h.abandoned ? '?' : '');
    if (label) { g.fillStyle = '#fff'; g.fillText(label, (h.x + h.w / 2) * S, (h.y + h.h / 2) * S + 4); }
  });
  [[Z.shopStall, ERA.mapIcons[0]], [Z.buyStall, ERA.mapIcons[1]], ...(Z.mapIcons || [])].forEach(([p, e]) => { if (!p) return; g.font = '16px sans-serif'; g.fillText(e, p[0] * S, p[1] * S + 6); });
  // salidas hacia otras zonas
  g.font = 'bold 12px Trebuchet MS';
  Object.entries(Z.exits || {}).forEach(([side, e]) => {
    const [x, y] = e.at, tx = side === 'W' ? 4 : side === 'E' ? COLS - 4 : x, ty = side === 'N' ? 2.5 : side === 'S' ? ROWS - 2 : y;
    const label = (side === 'W' ? '← ' : '') + zoneName(e.to) + (side === 'E' ? ' →' : '');
    g.textAlign = side === 'W' ? 'left' : side === 'E' ? 'right' : 'center';
    g.lineWidth = 3; g.strokeStyle = '#3a2a1e'; g.strokeText(label, (side === 'W' ? 1 : side === 'E' ? COLS - 1 : tx) * S, ty * S - 6);
    g.fillStyle = '#fff6d8'; g.fillText(label, (side === 'W' ? 1 : side === 'E' ? COLS - 1 : tx) * S, ty * S - 6);
  });
  g.textAlign = 'center';
  g.fillStyle = '#e8402a'; g.strokeStyle = '#fff'; g.lineWidth = 2;
  g.beginPath(); g.arc(player.x / TILE * S, player.y / TILE * S, 6, 0, Math.PI * 2); g.fill(); g.stroke();
  $('mapClose').onclick = closeMap;
}
function closeMap() { if (state !== 'map') return; hideScreen(); state = 'play'; setDuck(1); }

// =========================================================
//   INTERIORES: entrar, salir, tenderos y guardias
// =========================================================
function buildRoomMap(def) {
  const m = [];
  for (let y = 0; y < ROWS; y++) m.push(new Array(COLS).fill(HOUSE));
  def.grid.forEach((row, ly) => [...row].forEach((ch, lx) => {
    m[def.oy + ly][def.ox + lx] = ch === '#' || ch === 'P' ? HOUSE : (ch === '.' || ch === 'D') ? PLAZA : FURN;
  }));
  return m;
}
function enterRoom(id) {
  const def = ROOMS[id];
  if (!inHours(ERA.hours[def.hoursKey])) { sfx('no'); say(player, def.closed[hour >= 21 || hour < 6 ? 1 : 0], 2.2); return; }
  const chaser = guards.find(g => g.state === 'chase');
  roomReturn = { ...doorPos(def.house) }; roomReturn.y += 8;
  fadeSwap(() => {
    scene = id; room = { ...def, id, hides: def.hides.map(([x, y, type]) => ({ x: (def.ox + x) * TILE, y: (def.oy + y) * TILE, type, wob: 0 })) };
    def.map = def.map || buildRoomMap(def); map = def.map;
    const sp = R(...def.spawn); player.x = sp.x; player.y = sp.y; player.dir = -Math.PI / 2; player.vx = player.vy = 0;
    bubbles.length = 0; parts.length = 0; fishing = null; roomGuard = null;
    const npc = roomNpc(), f = R(...def.front);
    Object.assign(npc, { x: f.x, y: f.y, dir: Math.PI / 2, path: null, repath: 0 });
    npcAI = { mode: 'front', t: def.frontTime[0] + Math.random() * 2, cool: 1.5, tick: 0 };
    sfx('door');
    addDiary(...def.diaryIn);
    setTimeout(() => { if (room) say(npc, player.disguised ? pick(def.greet) : def.greetRude, 2.2); }, 300);
    if (chaser) setTimeout(() => guardEnters(chaser, true), 1600);
  });
}
function fadeSwap(fn) {
  const f = $('fade'); const prev = state; state = 'fade'; f.classList.add('on');
  setTimeout(() => { fn(); f.classList.remove('on'); if (state === 'fade') state = prev === 'fade' ? 'play' : prev; }, 380);
}
// Sale sin transición (al ser atrapado o reiniciar)
function exitScene() {
  if (scene === 'town') return;
  if (roomGuard) restoreGuard(roomGuard, false);
  scene = 'town'; room = null; map = townMap; roomGuard = null; npcAI = null;
  bubbles.length = 0; parts.length = 0;
}
function leaveRoom() {
  if (state !== 'play') return;
  const chasing = roomGuard && roomGuard.rstate === 'chase' ? roomGuard : null;
  const escapedWithPiece = flags.stolePiece && !flags.stoleDone;
  fadeSwap(() => {
    exitScene();
    player.x = roomReturn.x; player.y = roomReturn.y + 6; player.dir = Math.PI / 2; player.vx = player.vy = 0;
    sfx('door');
    if (chasing) { chasing.x = roomReturn.x; chasing.y = roomReturn.y - 4; setState(chasing, 'chase'); chasing.lastSeen = { x: player.x, y: player.y }; chasing.alert = 1; }
    if (escapedWithPiece && !chasing) {
      flags.stoleDone = true;
      addDiary('piece_stolen', ERA.texts.stolen);
      setTimeout(showWin, 900);
    }
  });
}
function restoreGuard(g, chasing) {
  const d = roomReturn || P(Z.start || ERA.start);
  g.x = d.x; g.y = d.y + 6; g.inRoom = false; g.path = null;
  setState(g, chasing ? 'chase' : 'investigate'); g.target = { x: d.x, y: d.y + 30 }; g.alert = 0.5;
}
// Un guardia entra en la sala (persiguiéndote o avisado por el tendero)
function guardEnters(g, chasing) {
  if (scene === 'town' || roomGuard || state === 'caught') return;
  const sp = R(6, 8.2);
  g.inRoom = true; g.x = sp.x; g.y = sp.y; g.dir = -Math.PI / 2; g.path = null; g.repath = 0;
  g.rstate = chasing ? 'chase' : 'search'; g.rt = 8; g.lastSeen = { x: player.x, y: player.y }; g.rtarget = null;
  roomGuard = g; sfx('door'); emote(g, '!'); g.hop = 0.35;
  say(g, chasing ? '¡No te escondas, granuja!' : '¿Dónde está ese ladronzuelo?', 2.2);
}
function callGuard() {
  if (roomGuard || flags.guardCalled > time) return;
  flags.guardCalled = time + 10;
  const d = doorPos(room.house);
  const g = guards.filter(g => !g.inRoom).sort((a, b) => dist(a, d) - dist(b, d))[0];
  if (g) setTimeout(() => guardEnters(g, false), 2600);
}
function randomFloor() {
  for (let i = 0; i < 40; i++) {
    const lx = 1 + Math.floor(Math.random() * 10), ly = 1 + Math.floor(Math.random() * 7);
    if (room.grid[ly][lx] === '.') return R(lx + 0.5, ly + 0.5);
  }
  return R(6, 6);
}
const behindCounter = () => player.y < R(0, 3).y && (room.counterX === undefined || player.x < R(room.counterX, 0).x);
function updateRoom(dt) {
  // escondites (sacos, armarios)
  const hide = room.hides.find(h => dist(h, player) < 20);
  if (hide && room.inHide !== hide) { hide.wob = 0.5; sfx(hide.type === 'cabinet' ? 'door' : 'rustle'); if (hide.type === 'sack') puff(hide.x, hide.y - 14, 5, '#fbf6ea'); }
  room.inHide = hide || null;
  player.hidden = !!hide; player.inBush = hide || null;
  // salir por la puerta
  if (player.y > R(0, 8.45).y && !player.hidden) { leaveRoom(); return; }
  // el tendero alterna entre atender (mirando la sala) y trabajar (de espaldas)
  const A = npcAI, npc = roomNpc(); A.t -= dt; A.cool -= dt;
  if (A.mode === 'front') {
    const c = R(...room.front); goTo(npc, c.x, c.y, 55, dt);
    if (dist(npc, c) < 4) turnTo(npc, angleTo(npc, player), dt, 4);
    if (A.t <= 0) { A.mode = 'back'; A.t = room.backTime[0] + Math.random() * (room.backTime[1] - room.backTime[0]); if (Math.random() < 0.45) say(npc, pick(room.backLines), 1.6); }
  } else {
    const o = R(...room.back);
    if (goTo(npc, o.x, o.y, 60, dt) < 4) {
      turnTo(npc, -Math.PI / 2, dt, 8); npc.reach = 0.3;
      if (Math.random() < dt * (room.id === 'bakery' ? 6 : room.id === 'clockshop' ? 2 : 0)) emit('spark', o.x + (Math.random() - .5) * 26, o.y - 34, { vx: (Math.random() - .5) * 40, vy: -40, life: 0.5, size: 3 });
    }
    if (A.t <= 0) { A.mode = 'front'; A.t = room.frontTime[0] + Math.random() * (room.frontTime[1] - room.frontTime[0]); }
  }
  // ¿te ve haciendo algo raro?
  const facing = A.mode === 'front' || npc.dir > 0;
  if (facing && A.cool <= 0 && canSee(npc, 300, 1.15)) {
    let why = null;
    if (!player.disguised) why = room.alarm.rude;
    else if (player.stealT > 0) why = room.alarm.steal;
    else if (behindCounter()) why = room.alarm.behind;
    if (why) { A.cool = 8; npc.raise = 1.3; npc.hop = 0.35; emote(npc, '!'); say(npc, why, 2.6); sfx('hey'); callGuard(); }
  }
  // tic-tac de la relojería
  if (room.id === 'clockshop' && actx) {
    A.tick -= dt;
    if (A.tick <= 0) { A.tick = 0.5; const t = actx.currentTime; tone(A.tock ? 1900 : 2400, t, 0.03, { type: 'square', vol: 0.012 }); A.tock = !A.tock; }
  }
  // cierre
  if (!inHours(ERA.hours[room.hoursKey]) && !flags.closing) {
    flags.closing = true; say(npc, room.closing, 2.5);
    setTimeout(() => { flags.closing = false; if (scene !== 'town') leaveRoom(); }, 2500);
  }
  if (room.update) room.update(dt);
  if (roomGuard) updateRoomGuard(roomGuard, dt);
}
function updateRoomGuard(g, dt) {
  const sees = canSee(g, 340, 1.1);
  if (sees) { if (g.rstate !== 'chase') { emote(g, '!'); sfx('alert'); } g.rstate = 'chase'; g.lastSeen = { x: player.x, y: player.y }; g.rt = 7; }
  if (g.rstate === 'chase') {
    goTo(g, g.lastSeen.x, g.lastSeen.y, 150, dt);
    if (dist(g, player) < 26) { caught(g); return; }
    if (!sees && dist(g, g.lastSeen) < 12) { g.rstate = 'search'; emote(g, '?'); }
  } else if (g.rstate === 'search') {
    g.rt -= dt;
    if (!g.rtarget || dist(g, g.rtarget) < 10) g.rtarget = randomFloor();
    goTo(g, g.rtarget.x, g.rtarget.y, 70, dt);
    if (g.rt <= 0) { g.rstate = 'leave'; say(g, pick(['Aquí no hay nadie...', 'Se habrá escapado.', 'Pues juraría que...']), 2); }
  } else {
    const d = R(6, 8.4);
    if (goTo(g, d.x, d.y, 80, dt) < 12) { restoreGuard(g, false); roomGuard = null; sfx('door'); }
  }
}
// ----- Cosas que hacer dentro -----
function roomInteractables() {
  if (room.interact) return room.interact();
  const list = [], t = R(...room.talkAt);
  const talk = room.id === 'bakery' ? talkBaker : talkClockmaker;
  list.push({ ...t, label: 'Hablar', fn: () => { if (npcAI.mode === 'back') { say(roomNpc(), room.busy, 2); return; } talk(); } });
  if (room.id === 'bakery') {
    list.push({ ...R(1.1, 5.5), label: 'Examinar', fn: searchPantry });
    if (flags.breadDay !== day) list.push({ ...R(2.5, 2.25), label: 'Coger', fn: takeBread });
    list.push({ ...R(9.5, 1.3), label: 'Examinar', fn: lookPhoto });
  } else {
    if (!flags.clockKey) list.push({ ...R(4.5, 1.3), label: 'Coger', fn: takeClockKey });
    list.push({ ...R(6.5, 2.2), label: 'Examinar', fn: lookGrandfather });
    list.push({ ...R(10.5, 2.2), label: 'Examinar', fn: readClockNotebook });
    if (!bought) list.push({ ...R(8.5, 4.15), label: 'Examinar', fn: openVitrina });
  }
  return list;
}
// --- Panadería ---
function searchPantry() {
  player.reach = 0.5; sfx('door');
  if (!flags.pantry) {
    flags.pantry = true; player.stealT = 1.6; player.coins += 3; sfx('coin'); flyCoins(player.x - 20, player.y - 20, 3);
    toast('🍪 En la despensa hay una lata de galletas... con 3 monedas dentro.', 3500);
    addDiary('pantry', 'En la despensa de la panadería encontré una lata de galletas con monedas. No sé si debería haberlas cogido...');
  } else say(player, pick(['Sacos de harina y tarros de mermelada.', 'Huele a canela.', 'Nada más que harina.']), 1.8);
}
function takeBread() {
  flags.breadDay = day; player.stealT = 1.6; player.reach = 0.5; sfx('cloth');
  player.snackT = Math.max(player.snackT, 45); player.stamina = 1;
  say(player, '¡Un bollo calentito! Ñam.', 1.8); sparkles(player.x, player.y - 40, 4);
}
function lookPhoto() {
  sfx('note'); emote(player, '?');
  toast('🖼️ Una foto antigua: una niña con delantal junto a un señor con un reloj de bolsillo... <b>idéntico al tuyo</b>. Detrás pone: <i>«Para Rosa, de A.V. — 1903»</i>.', 7000);
  addDiary('photo', 'En la pared de la panadería hay una foto de 1903: la panadera de niña junto a un hombre con MI reloj. Firmada por A.V. ¿Quién es ese hombre?');
  addSecret('photo');
}
// --- Relojería ---
function takeClockKey() {
  flags.clockKey = true; player.stealT = 1.6; player.reach = 0.5; sfx('coin'); sparkles(player.x, player.y - 50, 4);
  say(player, 'Una llavecita dorada...', 1.8);
  addDiary('clock_key', 'Detrás del mostrador de la relojería colgaba una llavecita dorada. Me la he guardado.');
}
function lookGrandfather() {
  sfx('note'); emote(player, '?');
  toast('🕰️ El gran reloj de pie está parado. Sus agujas marcan la <b>1:47</b>... <i>1347</i>, como la piedra del río.', 6000);
  addDiary('grandfather', 'El reloj de pie de la relojería está parado a la 1:47. 1347... el mismo número que la piedra del río. No puede ser casualidad.');
  addSecret('grandfather');
}
function readClockNotebook() {
  player.stealT = 1.2; player.reach = 0.5; sfx('cloth');
  toast('📒 Un cuaderno de notas del relojero: <i>«El maestro dijo que vendría alguien de otro tiempo a por las piezas. Si es verdad... ¿por qué iba a dárselas?»</i>', 7000);
  addDiary('clock_notebook', 'He leído el cuaderno del relojero: sabe que alguien vendría «de otro tiempo» a por las piezas... y duda si dármelas. ¿Por eso me cobra tanto?');
}
function openVitrina() {
  if (!flags.clockKey) { sfx('no'); say(player, 'La vitrina está cerrada con llave. Dentro brilla algo dorado...', 2.4); return; }
  if (flags.stolePiece) return;
  flags.stolePiece = true; pieces = 1; bought = true; player.stealT = 2.2; player.reach = 0.6; player.hop = 0.35;
  sfx('door'); setTimeout(() => sfx('coin'), 200); sparkles(player.x, player.y - 50, 10);
  say(player, '¡La tengo! Ahora... a salir sin que me vea.', 2.4);
}

// ----- Dibujo de las salas -----
const ROOM_STYLE = {
  bakery: { floor: '#c99a62', plank: 'rgba(110,70,35,.35)', wall: '#f1dcb4', stripe: 'rgba(200,150,90,.25)', rug: ['#b5503c', '#f0c97a'], side: '#7a5434', front: '#8a5f3a', glow: [255, 150, 60] },
  clockshop: { floor: '#9a6a44', plank: 'rgba(60,35,20,.4)', wall: '#3f5a4e', stripe: 'rgba(240,220,160,.08)', rug: ['#5e4b70', '#e8c45a'], side: '#4a3324', front: '#5e3f28', glow: [255, 210, 120] },
};
function renderRoom() {
  const S = ROOM_STYLE[room.id];
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  drawRoomBackdrop();   // el pueblo alrededor, difuminado (doors.js)
  const rw = room.grid[0].length * TILE, rh = room.grid.length * TILE, rx = room.ox * TILE, ry = room.oy * TILE;
  let camX = player.x - vw / 2, camY = player.y - 30 - vh / 2;
  camX = vw >= rw + 40 ? rx + rw / 2 - vw / 2 : clamp(camX, rx - 20, rx + rw + 20 - vw);
  camY = vh >= rh + 120 ? ry + rh / 2 - vh / 2 - 30 : clamp(camY, ry - 100, ry + rh + 20 - vh);
  if (roomCam) { camX = roomCam.x; camY = roomCam.y; }   // misma cámara que el pueblo (doors.js)
  if (camShake > 0) { camX += (Math.random() - .5) * 10 * camShake; camY += (Math.random() - .5) * 10 * camShake; }
  ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, -camX * dpr * zoom, -camY * dpr * zoom);
  if (S.checker) {
    // suelo de cuadros blancos y negros
    for (let y = ry, i = 0; y < ry + rh; y += 20, i++) for (let x = rx, j = 0; x < rx + rw; x += 20, j++) { ctx.fillStyle = (i + j) % 2 ? S.checker[0] : S.checker[1]; ctx.fillRect(x, y, 20, 20); }
  } else {
    // suelo de tablones
    ctx.fillStyle = S.floor; ctx.fillRect(rx, ry, rw, rh);
    ctx.strokeStyle = S.plank; ctx.lineWidth = 2;
    for (let y = ry; y < ry + rh; y += 20) { ctx.beginPath(); ctx.moveTo(rx, y); ctx.lineTo(rx + rw, y); ctx.stroke(); }
    for (let y = ry, i = 0; y < ry + rh; y += 20, i++) for (let x = rx + (i % 2) * 37; x < rx + rw; x += 74) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 20); ctx.stroke(); }
  }
  // alfombra
  if (S.rug) {
    rr(ctx, R(3.5, 5).x, R(3.5, 5).y, 5 * TILE, 2.2 * TILE, 10); fs(ctx, S.rug[0], OUTL, 2);
    rr(ctx, R(3.8, 5.25).x, R(3.8, 5.25).y, 4.4 * TILE, 1.7 * TILE, 8); ctx.strokeStyle = S.rug[1]; ctx.lineWidth = 2; ctx.stroke();
  }
  // pared del fondo
  const wallTop = ry - 90;
  rr(ctx, rx, wallTop, rw, ry + TILE - wallTop, 0); fs(ctx, S.wall, null);
  ctx.fillStyle = S.stripe; for (let x = rx + 10; x < rx + rw; x += 26) ctx.fillRect(x, wallTop, 10, ry + TILE - wallTop);
  ctx.fillStyle = S.side; ctx.fillRect(rx, ry + TILE - 12, rw, 12);
  const glowAt = room.drawBack ? room.drawBack(wallTop) : room.id === 'bakery' ? drawBakeryBack(wallTop) : drawClockshopBack(wallTop);

  // objetos y personajes ordenados por profundidad
  const list = [];
  const ct = R(1, 3);
  if (room.drawFurniture) room.drawFurniture(list);
  else if (room.id === 'bakery') list.push([ct.y + TILE, () => drawCounter(ct.x, ct.y, 7)]);
  else { list.push([ct.y + TILE, () => drawCounter(ct.x, ct.y, 4)]); list.push([R(7, 3).y + TILE, () => drawVitrina(R(7, 3))]); }
  room.hides.forEach(h => list.push([h.y, () => (HIDE_DRAW[h.type] || drawCabinet)(h)]));
  const npc = roomNpc();
  list.push([npc.y, () => { drawPerson(npc, LOOKS[room.look]); if (room.id === 'clockshop' && npcAI.mode === 'back' && dist(npc, R(...room.back)) < 6) drawLoupe(npc); }]);
  if (!player.hidden) list.push([player.y, () => drawPerson(player, playerLook())]);
  if (roomGuard) list.push([roomGuard.y, () => drawPerson(roomGuard, LOOKS.guard)]);
  list.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn());
  // paredes laterales (y la despensa de la panadería)
  ctx.fillStyle = S.side; ctx.fillRect(rx - 16, wallTop, 16, ry + rh - wallTop + 10); ctx.fillRect(rx + rw, wallTop, 16, ry + rh - wallTop + 10);
  if (room.grid.some(r => r[0] === 'P')) {
    const pd = R(0, 5);
    rr(ctx, pd.x - 14, pd.y - 4, 18, TILE + 8, 3); fs(ctx, '#5e8a6a', OUTL, 2);
    circ(ctx, pd.x, pd.y + TILE / 2 + 2, 2.5); ctx.fillStyle = '#e8c45a'; ctx.fill();
  }
  // pared de delante con la puerta
  const fy = ry + rh - TILE + 8, d0 = R(5, 8).x, d1 = R(7, 8).x;
  ctx.fillStyle = S.front; ctx.fillRect(rx - 16, fy, d0 - rx + 16, TILE + 20); ctx.fillRect(d1, fy, rx + rw + 16 - d1, TILE + 20);
  ctx.fillStyle = 'rgba(255,240,200,.35)'; ctx.fillRect(d0, fy, d1 - d0, TILE + 20);
  rr(ctx, d0 + 8, fy - 14, d1 - d0 - 16, 14, 4); fs(ctx, '#7a9a5a', OUTL, 1.5);
  drawParts();
  drawBubbles();
  // luz cálida y viñeta
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const k = dpr * zoom, gx = (glowAt.x - camX) * k, gy = (glowAt.y - camY) * k, fl = 0.85 + Math.sin(time * 7) * 0.1;
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 220 * k); g.addColorStop(0, `rgba(${S.glow},${0.22 * fl})`); g.addColorStop(1, `rgba(${S.glow},0)`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.globalCompositeOperation = 'source-over';
  const grd = ctx.createRadialGradient(cv.width / 2, cv.height / 2, Math.min(cv.width, cv.height) * 0.35, cv.width / 2, cv.height / 2, Math.max(cv.width, cv.height) * 0.75);
  grd.addColorStop(0, 'rgba(255,220,150,0)'); grd.addColorStop(1, 'rgba(40,22,10,.5)');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, cv.width, cv.height);
}
function drawBakeryBack(wallTop) {
  // ventana con cortinas
  const wx = R(6, 0).x, wy = wallTop + 18;
  rr(ctx, wx - 26, wy, 52, 46, 5); fs(ctx, '#a9d8ef', OUTL, 2.4);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx, wy + 46); ctx.moveTo(wx - 26, wy + 23); ctx.lineTo(wx + 26, wy + 23); ctx.stroke();
  [-1, 1].forEach(sd => { ctx.beginPath(); ctx.moveTo(wx + sd * 30, wy - 4); ctx.quadraticCurveTo(wx + sd * 18, wy + 26, wx + sd * 32, wy + 52); ctx.lineTo(wx + sd * 36, wy + 52); ctx.lineTo(wx + sd * 36, wy - 4); ctx.closePath(); fs(ctx, '#d9665a', OUTL, 1.6); });
  // la foto
  const ph = R(9.5, 0);
  rr(ctx, ph.x - 15, wallTop + 30, 30, 36, 3); fs(ctx, '#7a5434', OUTL, 2);
  rr(ctx, ph.x - 10, wallTop + 35, 20, 26, 2); fs(ctx, '#d8c8a8', null);
  ctx.fillStyle = '#6a5a4a'; circ(ctx, ph.x - 4, wallTop + 45, 3); ctx.fill(); circ(ctx, ph.x + 4, wallTop + 42, 3.5); ctx.fill();
  rr(ctx, ph.x - 7, wallTop + 48, 6, 10, 2); ctx.fill(); rr(ctx, ph.x + 1, wallTop + 46, 7, 12, 2); ctx.fill();
  // estanterías con pan
  const s0 = R(1, 1), sw = 4 * TILE;
  rr(ctx, s0.x + 2, s0.y - 50, sw - 4, TILE + 46, 4); fs(ctx, '#8a5a32', OUTL, 2.2);
  [s0.y - 40, s0.y - 10, s0.y + 18].forEach((y, i) => {
    ctx.fillStyle = '#6a4224'; ctx.fillRect(s0.x + 8, y + 18, sw - 16, 5);
    for (let k = 0; k < 6; k++) {
      if (i === 2 && flags.breadDay === day && k < 3) continue;
      const bx = s0.x + 22 + k * 24;
      if ((k + i) % 2) { ell(ctx, bx, y + 12, 10, 6); fs(ctx, '#d99a4a', OUTL, 1.4); ctx.strokeStyle = '#a8682a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(bx - 4, y + 8); ctx.lineTo(bx - 1, y + 15); ctx.moveTo(bx + 2, y + 8); ctx.lineTo(bx + 5, y + 15); ctx.stroke(); }
      else { circ(ctx, bx, y + 11, 7); fs(ctx, '#e8b060', OUTL, 1.4); }
    }
  });
  // horno de ladrillo
  const o = R(7, 1), ow = 2 * TILE, glow = 0.75 + Math.sin(time * 7) * 0.12 + Math.sin(time * 17) * 0.06;
  rr(ctx, o.x + 2, o.y - 62, ow - 4, TILE + 58, 14); fs(ctx, '#b5503c', OUTL, 2.4);
  ctx.strokeStyle = 'rgba(90,30,20,.35)'; ctx.lineWidth = 1.5;
  for (let y = o.y - 50; y < o.y + TILE - 6; y += 11) { ctx.beginPath(); ctx.moveTo(o.x + 6, y); ctx.lineTo(o.x + ow - 6, y); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(o.x + 18, o.y + 26); ctx.lineTo(o.x + 18, o.y - 2); ctx.arc(o.x + ow / 2, o.y - 2, ow / 2 - 18, Math.PI, 0); ctx.lineTo(o.x + ow - 18, o.y + 26); ctx.closePath();
  fs(ctx, `rgba(255,${120 + glow * 60},40,1)`, OUTL, 2);
  ctx.fillStyle = `rgba(255,230,120,${glow * 0.8})`; ell(ctx, o.x + ow / 2, o.y + 18, 18, 6); ctx.fill();
  rr(ctx, o.x + 26, o.y - 84, 28, 26, 3); fs(ctx, '#8a3a2a', OUTL, 2);
  if (Math.random() < 0.15) emit('smoke', o.x + 40 + (Math.random() - .5) * 8, o.y - 84, { vx: 4, vy: -24, life: 1.6, size: 4 });
  return { x: o.x + ow / 2, y: o.y };
}
// Reloj de pared genérico
function wallClock(x, y, r, speed, face = '#fbf3e2', rim = '#8a5a32', frozen = null) {
  circ(ctx, x, y, r + 3); fs(ctx, rim, OUTL, 2);
  circ(ctx, x, y, r); fs(ctx, face, null);
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78); ctx.lineTo(x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92); ctx.stroke(); }
  const hA = frozen ? frozen[0] : time * speed * 0.08, mA = frozen ? frozen[1] : time * speed;
  ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(hA) * r * 0.5, y - Math.cos(hA) * r * 0.5); ctx.stroke();
  ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(mA) * r * 0.78, y - Math.cos(mA) * r * 0.78); ctx.stroke();
  circ(ctx, x, y, 1.8); ctx.fillStyle = '#3a2a1a'; ctx.fill();
}
function drawClockshopBack(wallTop) {
  // relojes por toda la pared
  [[1.3, 30, 13, 1.1], [2.4, 22, 10, 2.3], [3.4, 40, 15, 0.7], [4.6, 26, 9, 3.1], [5.3, 58, 8, 1.7], [7.6, 30, 12, 1.4], [8.6, 52, 9, 2.6], [9.7, 24, 11, 0.9], [10.6, 50, 13, 1.9]]
    .forEach(([lx, oy, r, sp], i) => wallClock(R(lx, 0).x, wallTop + oy, r, sp, i % 3 ? '#fbf3e2' : '#f3e2b8', ['#8a5a32', '#c9a23a', '#5e4b70'][i % 3]));
  // reloj de cuco
  const cx = R(8.2, 0).x, cy = wallTop + 4;
  ctx.beginPath(); ctx.moveTo(cx - 16, cy + 14); ctx.lineTo(cx, cy); ctx.lineTo(cx + 16, cy + 14); ctx.closePath(); fs(ctx, '#6a3a22', OUTL, 1.6);
  // la llavecita colgada (detrás del mostrador)
  if (!flags.clockKey) {
    const k = R(4.5, 0); const ky = wallTop + 92 + Math.sin(time * 2) * 1;
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(k.x, wallTop + 82); ctx.lineTo(k.x, ky - 6); ctx.stroke();
    circ(ctx, k.x, ky - 3, 4); ctx.strokeStyle = '#e8c45a'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = '#e8c45a'; ctx.fillRect(k.x - 1.2, ky, 2.4, 11); ctx.fillRect(k.x, ky + 7, 4, 2); ctx.fillRect(k.x, ky + 10, 3, 2);
    if (Math.sin(time * 2.5) > 0.9) sparkles(k.x, ky + 4, 1);
  }
  // estantería con relojes de mesa
  const s0 = R(1, 1), sw = 3 * TILE;
  rr(ctx, s0.x + 2, s0.y - 44, sw - 4, TILE + 40, 4); fs(ctx, '#5e3f28', OUTL, 2.2);
  [s0.y - 34, s0.y - 4, s0.y + 22].forEach((y, i) => {
    ctx.fillStyle = '#3e2818'; ctx.fillRect(s0.x + 8, y + 16, sw - 16, 4);
    for (let k = 0; k < 3; k++) {
      const bx = s0.x + 22 + k * 34;
      rr(ctx, bx - 10, y - 4, 20, 20, 5); fs(ctx, ['#c9a23a', '#8a5a32', '#7a6a9a'][(k + i) % 3], OUTL, 1.4);
      wallClock(bx, y + 5, 6, 1 + k + i, '#fbf3e2', 'rgba(0,0,0,0)');
    }
  });
  // reloj de pie (parado a la 1:47)
  const g = R(6, 1), gx = g.x + TILE / 2;
  rr(ctx, gx - 17, g.y - 86, 34, TILE + 80, 8); fs(ctx, '#6a3a22', OUTL, 2.4);
  ctx.beginPath(); ctx.arc(gx, g.y - 84, 17, Math.PI, 0); fs(ctx, '#6a3a22', OUTL, 2.4);
  wallClock(gx, g.y - 66, 13, 0, '#fbf3e2', '#c9a23a', [Math.PI * 2 * (1 + 47 / 60) / 12, Math.PI * 2 * 47 / 60]);
  rr(ctx, gx - 9, g.y - 46, 18, 50, 4); fs(ctx, '#2a1a10', OUTL, 1.4);
  ctx.strokeStyle = '#c9a23a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(gx, g.y - 44); ctx.lineTo(gx, g.y - 8); ctx.stroke();
  circ(ctx, gx, g.y - 6, 5); fs(ctx, '#e8c45a', OUTL, 1.2);
  // banco de trabajo con lámpara y engranajes
  const b = R(8, 1), bw = 3 * TILE;
  rr(ctx, b.x + 2, b.y - 6, bw - 4, TILE + 2, 4); fs(ctx, '#8a5a32', OUTL, 2.2);
  rr(ctx, b.x, b.y - 14, bw, 12, 3); fs(ctx, '#a8784a', OUTL, 2);
  [[20, 6, '#c9a23a'], [34, 4, '#b8b8c0'], [70, 7, '#c9a23a'], [86, 3.5, '#b8b8c0']].forEach(([o, r, c]) => drawGear(b.x + o, b.y - 10, r, c, time * (o % 2 ? 1 : -1)));
  // libreta
  rr(ctx, b.x + bw - 34, b.y - 22, 22, 14, 2); fs(ctx, '#6a8a5a', OUTL, 1.4);
  ctx.strokeStyle = '#efe6d0'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(b.x + bw - 30, b.y - 15); ctx.lineTo(b.x + bw - 16, b.y - 15); ctx.stroke();
  // flexo
  ctx.strokeStyle = '#3a3a46'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(b.x + 50, b.y - 12); ctx.lineTo(b.x + 42, b.y - 50); ctx.lineTo(b.x + 62, b.y - 64); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(b.x + 52, b.y - 70); ctx.lineTo(b.x + 74, b.y - 64); ctx.lineTo(b.x + 64, b.y - 52); ctx.closePath(); fs(ctx, '#3a6a5a', OUTL, 1.6);
  return { x: b.x + 66, y: b.y - 50 };
}
function drawGear(x, y, r, col, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr2 = i % 2 ? r : r * 1.3; ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2 * 0.6); }
  ctx.closePath(); fs(ctx, col, OUTL, 1);
  ctx.restore();
}
function drawLoupe(npc) {
  const x = npc.x + 6, y = npc.y - 62;
  circ(ctx, x, y, 5); ctx.fillStyle = 'rgba(200,230,255,.7)'; ctx.fill(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1.6; ctx.stroke();
}
function drawVitrina(p) {
  const w = 3 * TILE, x = p.x, y = p.y;
  ell(ctx, x + w / 2, y + TILE + 4, w / 2 + 4, 7); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  rr(ctx, x + 4, y + 6, w - 8, TILE - 6, 4); fs(ctx, '#5e3f28', OUTL, 2.2);
  rr(ctx, x + 2, y - 34, w - 4, 42, 4); fs(ctx, 'rgba(200,235,250,.35)', OUTL, 2.2);
  ctx.fillStyle = '#8a3a4a'; ctx.fillRect(x + 8, y - 2, w - 16, 8);
  // relojes de bolsillo expuestos
  [[22, '#b8b8c0'], [w - 22, '#c9a23a']].forEach(([o, c]) => { circ(ctx, x + o, y - 6, 7); fs(ctx, c, OUTL, 1.4); circ(ctx, x + o, y - 6, 4.5); ctx.fillStyle = '#fbf3e2'; ctx.fill(); });
  if (!bought) {
    drawGear(x + w / 2, y - 12, 9, '#f2c230', time * 0.6);
    if (Math.sin(time * 3) > 0.85) sparkles(x + w / 2, y - 14, 1);
  }
  ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 12, y - 28); ctx.lineTo(x + 24, y - 16); ctx.stroke();
  // cerradura
  circ(ctx, x + w - 12, y + 16, 3); ctx.fillStyle = '#e8c45a'; ctx.fill();
}
function drawCounter(x, y, tiles) {
  const w = tiles * TILE;
  ell(ctx, x + w / 2, y + TILE + 4, w / 2 + 6, 8); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  rr(ctx, x + 2, y - 14, w - 4, 20, 5); fs(ctx, '#d6b07a', OUTL, 2.2);
  rr(ctx, x + 4, y + 4, w - 8, TILE - 2, 4); fs(ctx, '#9a6a3a', OUTL, 2.2);
  for (let i = 0; i < Math.floor((w - 20) / 44); i++) { rr(ctx, x + 14 + i * 44, y + 12, 34, TILE - 18, 3); ctx.strokeStyle = '#7a5028'; ctx.lineWidth = 1.5; ctx.stroke(); }
  rr(ctx, x + w - 64, y - 34, 40, 26, 4); fs(ctx, '#c9a23a', OUTL, 2);
  rr(ctx, x + w - 58, y - 28, 28, 8, 2); fs(ctx, '#3a2a1a', null);
  if (room.id === 'bakery') {
    [[40, '#d99a4a'], [70, '#e8b060'], [100, '#d99a4a']].forEach(([o, c]) => { ell(ctx, x + o, y - 10, 12, 6); fs(ctx, c, OUTL, 1.4); });
    signBox('PAN 1 MONEDA', x + 178, y - 16, 8, 70, '#f3ecd8');
  } else {
    wallClock(x + 30, y - 12, 8, 2, '#fbf3e2', '#c9a23a');
    signBox('REPARACIONES', x + 72, y - 16, 8, 64, '#f3ecd8');
  }
}
function drawSack(sk) {
  const s = 1 + (sk.wob > 0 ? Math.sin(sk.wob * 40) * 0.08 : 0);
  ctx.save(); ctx.translate(sk.x, sk.y); ctx.scale(s, 1 / s);
  ell(ctx, 2, 8, 22, 7); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-19, 6); ctx.quadraticCurveTo(-24, -24, -10, -38); ctx.lineTo(10, -38); ctx.quadraticCurveTo(24, -24, 19, 6); ctx.closePath();
  fs(ctx, '#ece2cc', OUTL, 2.2);
  ctx.strokeStyle = '#b89a6a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-11, -34); ctx.lineTo(11, -34); ctx.stroke();
  ctx.fillStyle = '#b89a6a'; ctx.font = 'bold 9px Trebuchet MS'; ctx.textAlign = 'center'; ctx.fillText('HARINA', 0, -12);
  if (player.hidden && player.inBush === sk) peekEyes(0, -42);
  ctx.restore();
}
function drawCabinet(c) {
  const s = 1 + (c.wob > 0 ? Math.sin(c.wob * 40) * 0.05 : 0);
  ctx.save(); ctx.translate(c.x, c.y); ctx.scale(s, 1 / s);
  ell(ctx, 2, 8, 26, 7); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  rr(ctx, -24, -96, 48, 104, 6); fs(ctx, '#6a4226', OUTL, 2.4);
  rr(ctx, -28, -104, 56, 12, 4); fs(ctx, '#7a5434', OUTL, 2);
  const hidden = player.hidden && player.inBush === c;
  rr(ctx, -20, -88, 19, 88, 3); fs(ctx, '#8a5a32', OUTL, 1.6);
  rr(ctx, 1, -88, 19, 88, 3); fs(ctx, '#8a5a32', OUTL, 1.6);
  if (hidden) { ctx.fillStyle = '#1a0f08'; ctx.fillRect(-1.5, -80, 3, 70); peekEyes(0, -62, 0.8); }
  circ(ctx, -4, -44, 2); circ(ctx, 4, -44, 2); ctx.fillStyle = '#e8c45a'; ctx.fill();
  ctx.restore();
}
const HIDE_DRAW = { sack: drawSack, cabinet: drawCabinet };
// Disfrazado sigue siendo un gnomo: cambia la ropa, pero no la barba, la nariz ni las orejas
const _gnomeLooks = {};
const playerLook = () => {
  if (!player.disguised) return LOOKS.modern;
  const k = player.inv.suit ? 'suit' : 'disguised', base = LOOKS[k];
  const c = _gnomeLooks[k];
  if (c && c.base === base) return c.look;
  const look = { ...base, gnome: true, skin: LOOKS.modern.skin, hair: LOOKS.modern.hair, shoes: LOOKS.modern.shoes, hat: base.hat || 'gnome', hatCol: base.hat ? base.hatCol : shade(base.top, -0.1) };
  _gnomeLooks[k] = { base, look };
  return look;
};
function peekEyes(x, y, sc = 1) {
  const blink = Math.sin(time * 3) > 0.95;
  [-5, 5].forEach(ex => { ell(ctx, x + ex * sc, y, 3.2 * sc, blink ? 0.6 : 3.4 * sc); fs(ctx, '#fff', OUTL, 1.2); if (!blink) { circ(ctx, x + ex * sc + Math.sin(time) * 1.2, y + 0.5, 1.5 * sc); ctx.fillStyle = '#222'; ctx.fill(); } });
}

// ----- Dormir -----
function sleep() {
  state = 'sleep'; sfx('note');
  const f = $('fade'); f.classList.add('on');
  setTimeout(() => {
    if (hour >= 7) day++;
    hour = 7; resetGuards(); placeByTime(); bubbles.length = 0;
    addDiary('slept', 'He dormido en un pajar. No es una cama, pero huele a campo.');
    f.classList.remove('on'); state = 'play';
    say(player, '¡Buenos días! Qué bien he dormido.', 2.5);
  }, 1400);
}
function searchHay(b) {
  b.wob = 0.5; sfx('rustle'); leaves(b.x, b.y - 10, 8, '#e6c25a');
  if (!(b.key && !hasKey) && (hour >= 20 || hour < 6)) { sleep(); return; }
  if (b.key && !hasKey) {
    hasKey = true; sfx('note'); emote(player, '!');
    toast('🗝️ Entre la paja hay algo duro... <b>una llave oxidada</b>. Lleva grabadas dos letras: <b>A.V.</b>', 5000);
    addDiary('key', 'Encontré una llave oxidada escondida en un pajar del bosque. Tiene grabado «A.V.». ¿Qué abrirá?');
    addSecret('key');
  } else if (b.key) say(player, 'Aquí ya no hay nada más.', 1.5);
  else say(player, 'Solo paja... y un ratón que sale corriendo.', 2);
}
function tryDoor() {
  if (houseOpen) { say(player, 'Ya no queda nada dentro.', 1.5); return; }
  if (!hasKey) {
    sfx('no'); say(player, 'Cerrada. Un candado viejo y oxidado.', 2);
    addDiary('door', 'Hay una casa abandonada al este de la relojería. La puerta tiene un candado oxidado.');
    return;
  }
  houseOpen = true; player.coins += 5; sfx('door'); setTimeout(() => sfx('note'), 600); emote(player, '!');
  puff(door.x, door.y - 25, 16, '#cfc6b8'); camShake = 0.2;
  toast('🚪 La llave encaja. Dentro, todo cubierto de polvo... Un retrato: un hombre con <b>tu mismo reloj</b>. Debajo pone: <b>«Adrián Valverde, relojero, 1887»</b>.<br>En un cajón, 5 monedas.', 7500);
  addDiary('house', 'La casa abandonada era de Adrián Valverde, relojero. ¡A.V.! En su retrato lleva MI reloj... y es de 1887.');
  addSecret('house');
}
function searchHollow() {
  if (hollowDone) { say(player, 'El hueco está vacío.', 1.5); return; }
  hollowDone = true; player.coins += 4; sfx('note'); emote(player, '!');
  const [hx, hy] = ERA.hollow; leaves((hx + .5) * TILE, hy * TILE + 20, 10);
  toast(ERA.texts.hollow[0], 7000);
  addDiary('hollow', ERA.texts.hollow[1]);
  addSecret('hollow');
}
function readWatcherNote() {
  sfx('note'); emote(player, '!');
  toast(ERA.texts.watcher[0], 6500);
  addDiary('watcher', ERA.texts.watcher[1]);
  addSecret('watcher');
  watcher.note = null;
}

/* =========================================================
   ACTUALIZACIÓN
   ========================================================= */
function turnTo(e, a, dt, speed = 7) {
  const d = Math.atan2(Math.sin(a - e.dir), Math.cos(a - e.dir));
  e.dir += clamp(d, -speed * dt, speed * dt);
}
function canSee(e, range, half) {
  if (player.hidden) return false;
  const d = dist(e, player);
  if (d > range) return false;
  if (d > 34) {
    const a = Math.atan2(Math.sin(angleTo(e, player) - e.dir), Math.cos(angleTo(e, player) - e.dir));
    if (Math.abs(a) > half) return false;
  }
  return los(e.x, e.y, player.x, player.y);
}
function goTo(e, tx, ty, speed, dt) {
  e.repath -= dt;
  if (e.repath <= 0) {
    e.path = findPath(Math.floor(e.x / TILE), Math.floor(e.y / TILE), Math.floor(tx / TILE), Math.floor(ty / TILE));
    e.repath = 0.35;
  }
  let nx = tx, ny = ty;
  if (e.path && e.path.length) {
    const [ptx, pty] = e.path[0];
    nx = (ptx + 0.5) * TILE; ny = (pty + 0.5) * TILE;
    if (Math.hypot(nx - e.x, ny - e.y) < 6) { e.path.shift(); if (!e.path.length) { nx = tx; ny = ty; } }
  }
  const dx = nx - e.x, dy = ny - e.y, d = Math.hypot(dx, dy);
  if (d > 1) {
    const s = Math.min(speed * dt, d);
    moveEnt(e, dx / d * s, dy / d * s);
    turnTo(e, Math.atan2(dy, dx), dt);
    e.step += s;
  }
  return Math.hypot(tx - e.x, ty - e.y);
}
function setState(g, s) { g.state = s; g.repath = 0; g.path = null; }

function updatePlayer(dt) {
  let mx = 0, my = 0;
  if (keys['a'] || keys['arrowleft']) mx -= 1;
  if (keys['d'] || keys['arrowright']) mx += 1;
  if (keys['w'] || keys['arrowup']) my -= 1;
  if (keys['s'] || keys['arrowdown']) my += 1;
  if (stick.id !== null) { mx += stick.x; my += stick.y; }
  let m = Math.hypot(mx, my);
  if (m > 1) { mx /= m; my /= m; m = 1; }
  if ((keys['c'] || keys['control']) && m > 0.5) { mx *= 0.5 / m; my *= 0.5 / m; m = 0.5; }   // de puntillas
  const input = m > 0.15;
  // Agotado: al vaciar la barra no puede volver a correr hasta recuperar un 40 % (evita el tembleque correr/andar)
  if (player.stamina <= 0.001 && !player.snackT) { if (!player.tired) say(player, '¡Uf, uf...!', 1.4); player.tired = true; }
  if (player.tired && player.stamina >= 0.4) player.tired = false;
  player.running = (keys['shift'] || touchRun) && input && !player.tired;
  player.snackT = Math.max(0, (player.snackT || 0) - dt);
  player.stamina = clamp(player.stamina + (player.running && !player.snackT ? -0.33 : 0.18) * dt, 0, 1);
  if (fishing && input) { fishing = null; say(player, 'Mejor lo dejo.', 1.2); }
  // Movimiento con inercia: acelera y frena suave, como un personaje con peso
  const top = player.running ? 215 : 125 * clamp(m, 0.45, 1);   // con el joystick a medias, anda de puntillas
  player.sneaking = input && !player.running && m < 0.6;
  player.vx = player.vx || 0; player.vy = player.vy || 0;
  const tvx = input ? mx / Math.max(m, 1e-3) * top : 0, tvy = input ? my / Math.max(m, 1e-3) * top : 0;
  const k = 1 - Math.exp(-dt * (input ? (player.running ? 9 : 12) : 16));
  player.vx += (tvx - player.vx) * k; player.vy += (tvy - player.vy) * k;
  const spd = Math.hypot(player.vx, player.vy);
  if (spd < 4 && !input) { player.vx = player.vy = 0; }
  const ox = player.x, oy = player.y;
  if (spd > 0) moveEnt(player, player.vx * dt, player.vy * dt);
  const moved = Math.hypot(player.x - ox, player.y - oy);
  if (moved < spd * dt * 0.3) { player.vx *= 0.5; player.vy *= 0.5; }       // contra una pared: no "patina"
  if (player.wasInput && !input && spd > 90) player.land = 0.22;            // frenazo: pequeño aplastamiento
  player.wasInput = input;
  player.moving = moved > 0.05 * 60 * dt;
  if (input && !(player.spin > 0)) turnTo(player, Math.atan2(my, mx), dt, 16);
  player.step += moved * (player.sneaking ? 0.75 : 1);
  player.lean = (player.lean || 0) + ((input ? clamp(player.vx / 215, -1, 1) * (player.running ? 0.16 : 0.07) : 0) - (player.lean || 0)) * Math.min(1, dt * 10);
  player.land = Math.max(0, (player.land || 0) - dt);
  if (player.moving && !player.hidden && !player.sneaking) {   // de puntillas no hace ruido
    player.footT = (player.footT || 0) - dt * (player.running ? 1.7 : 1);
    if (player.footT <= 0) { player.footT = 0.27; const t = map[Math.floor(player.y / TILE)][Math.floor(player.x / TILE)]; footstep(t === ROAD || t === PLAZA || t === BRIDGE); }
  }
  if (player.running) { player.dustT -= dt; if (player.dustT <= 0) { player.dustT = 0.07; emit('dust', player.x + (Math.random() - .5) * 10, player.y + 8, { vx: -mx * 30, vy: -10, life: 0.5, size: 5 }); } }
  player.stealT = Math.max(0, player.stealT - dt);
  const bush = scene === 'town' ? bushes.find(b => dist(b, player) < 19) || null : null;
  if (bush && !player.inBush) { bush.wob = 0.5; sfx('rustle'); leaves(bush.x, bush.y - 10, 5, bush.type === 'hay' ? '#e6c25a' : '#5aa64e'); }
  player.inBush = bush; player.hidden = !!bush;
  // trigal: andando (sin correr) no te ven entre las espigas
  const inField = !bush && scene === 'town' && Z._fieldSet && Z._fieldSet.has(Math.floor(player.y / TILE) * COLS + Math.floor(player.x / TILE)) && !player.running;
  if (inField && !player.inField) { sfx('rustle'); leaves(player.x, player.y - 14, 4, '#e6c25a'); }
  player.inField = inField; if (inField) player.hidden = true;
  if (bush && player.moving && Math.random() < 0.05) bush.wob = Math.max(bush.wob, 0.2);
  if (scene === 'town') for (const c of coins) if (!c.taken && dist(c, player) < 22) { c.taken = true; player.coins += 1; sfx('coin'); sparkles(c.x, c.y - 6, 6); say(player, '+1 🪙', 1); }
}

// De noche los guardias ven menos... salvo si estás bajo una farola
function guardView(g) {
  const chasing = g.state === 'chase';
  let range = chasing ? 290 : 220;
  if (!litAt(player)) range *= 1 - darkness() * 0.42;
  return [range, chasing ? 0.95 : 0.62];
}
function updateGuard(g, dt) {
  const chasing = g.state === 'chase';
  const [range, half] = guardView(g);
  const sees = canSee(g, range, half);
  const d = dist(g, player);
  const suspicious = !player.disguised || player.stealT > 0 || (player.running && d < 180 && !job.active && !player.inv.suit);

  if (!chasing) {
    if (sees && suspicious) {
      const close = 1 + Math.max(0, (220 - d) / 220);
      const rate = !player.disguised ? 1.5 : (player.stealT > 0 ? 3 : 1.1);
      g.alert = Math.min(1, g.alert + dt * rate * close);
      g.lastSeen = { x: player.x, y: player.y };
      if (g.alert >= 1) {
        setState(g, 'chase'); g.lost = 0; g.hop = 0.35; emote(g, '!');
        say(g, pick(['¡Alto ahí!', '¡Eh, tú!', '¡Detente, granuja!'])); sfx('alert');
        if (!player.disguised) addDiary('stares', 'Los guardias no me quitan ojo. Con esta ropa llamo demasiado la atención.');
      }
    } else g.alert = Math.max(0, g.alert - dt * 0.3);
  }

  switch (g.state) {
    case 'patrol': {
      const wp = g.wps[g.wi];
      if (g.alert > 0.15) { if (g.lastSeen) turnTo(g, angleTo(g, g.lastSeen), dt, 5); }
      else if (goTo(g, wp.x, wp.y, 65, dt) < 8) g.wi = (g.wi + 1) % g.wps.length;
      break;
    }
    case 'investigate':
      if (goTo(g, g.target.x, g.target.y, 105, dt) < 24) { setState(g, 'search'); g.timer = 3.5; emote(g, '?', 1.5); }
      break;
    case 'chase':
      if (sees) { g.lastSeen = { x: player.x, y: player.y }; g.lost = 0; } else g.lost += dt;
      goTo(g, g.lastSeen.x, g.lastSeen.y, 150, dt);
      if (d < 24 && !player.hidden) { caught(g); return; }
      if (g.lost > 2.5) { setState(g, 'search'); g.timer = 4; g.alert = 0.6; emote(g, '?', 1.5); say(g, '¿Dónde se ha metido?'); }
      break;
    case 'search':
      g.dir += dt * 2.2; g.timer -= dt;
      if (g.timer <= 0) {
        let bi = 0, bd = Infinity;
        g.wps.forEach((w, i) => { const dd = dist(w, g); if (dd < bd) { bd = dd; bi = i; } });
        g.wi = bi; g.alert = 0; setState(g, 'patrol');
        say(g, pick(['Habrá sido el viento...', 'Bah, nada.', 'Qué raro...']));
      }
      break;
  }
}
function reportSuspect(x, y) {
  let best = null, bd = 520;
  for (const g of guards) { if (g.state === 'chase') continue; const d = Math.hypot(g.x - x, g.y - y); if (d < bd) { bd = d; best = g; } }
  if (best) { best.target = { x, y }; best.alert = Math.max(best.alert, 0.5); setState(best, 'investigate'); emote(best, '?'); say(best, '¿Qué pasa por ahí?'); }
}
function villagerAlarm(v) {
  v.cool = 9; v.wait = 1.5; v.dir = angleTo(v, player); v.hop = 0.35; v.raise = 1.3; emote(v, '!');
  say(v, player.disguised ? '¡Al ladrón!' : pick(['¡Qué pintas más raras!', '¿Y esa ropa?', '¡Un forastero!', '¡Guardia, mire eso!']));
  sfx('hey'); reportSuspect(player.x, player.y);
  if (!player.disguised) addDiary('stares', 'La gente me señala y avisa a los guardias. Con esta ropa llamo demasiado la atención.');
}
function pickVillagerTarget(v) {
  const A = v.area;
  v.tx = (A[0] + 0.8 + Math.random() * (A[2] - 1.6)) * TILE; v.ty = (A[1] + 0.8 + Math.random() * (A[3] - 1.6)) * TILE;
}
function updateVillager(v, dt) {
  v.cool -= dt;
  const home = doorPos(Z.villagers[v.idx].home);
  if (isNight()) {                       // de noche, cada vecino se va a su casa
    if (!v.inside && goTo(v, home.x, home.y, 60, dt) < 12) { v.inside = true; if (dist(v, player) < 300) sfx('door'); }
    return;
  }
  if (v.inside) { v.inside = false; Object.assign(v, home); v.dir = Math.PI / 2; pickVillagerTarget(v); v.wait = 0; }
  v.wait -= dt;
  if (v.wait <= 0 && goTo(v, v.tx, v.ty, 40, dt) < 8) { v.wait = 1 + Math.random() * 3; pickVillagerTarget(v); }
  const suspicious = !player.disguised || player.stealT > 0;
  if (v.cool <= 0 && suspicious && canSee(v, 170, 0.8)) villagerAlarm(v);
}
// Gato negro: huye de ti por un sendero hasta el árbol hueco
function updateCat(dt) {
  if (cat.moving) {
    const wp = cat.wps[cat.wi + 1];
    if (Math.random() < 0.3) emit('dust', cat.x, cat.y + 6, { life: 0.4, size: 3 });
    if (goTo(cat, wp.x, wp.y, 125, dt) < 6) { cat.wi++; cat.moving = false; cat.dir = cat.wi === cat.wps.length - 1 ? -Math.PI / 2 : Math.PI; }
  } else if (cat.wi < cat.wps.length - 1 && dist(cat, player) < 110) {
    cat.moving = true; cat.repath = 0; sfx('meow'); say(cat, 'Miau.', 1.2);
    if (!cat.seen) { cat.seen = true; addDiary('cat', 'Un gato negro me miraba fijamente. Cuando me acerqué, salió corriendo hacia el bosque.'); }
  }
}
// Figura encapuchada: te observa de lejos y desaparece si te acercas
function updateWatcher(dt) {
  if (watcher.gone) return;
  if (!watcher.fading && !isNight()) { watcher.alpha = Math.max(0, watcher.alpha - dt); return; }   // solo aparece de noche
  if (watcher.cool > 0) { watcher.cool -= dt; return; }
  const d = dist(watcher, player);
  watcher.dir = angleTo(watcher, player);
  if (watcher.fading) {
    watcher.alpha -= dt * 2.5;
    if (watcher.alpha <= 0) {
      watcher.fading = false; watcher.alpha = 0; watcher.i++;
      if (watcher.i === 1) addDiary('hooded1', 'Una figura encapuchada me observaba de lejos. Cuando me acerqué, se esfumó.');
      if (watcher.i >= ERA.watcherSpots.length) { watcher.gone = true; watcher.note = { x: watcher.x, y: watcher.y + 4 }; addDiary('hooded3', 'La figura encapuchada otra vez. Esta vez ha dejado caer algo al desaparecer.'); return; }
      watcher.cool = 15; Object.assign(watcher, P(ERA.watcherSpots[watcher.i]));
    }
    return;
  }
  if (d < 330 && los(watcher.x, watcher.y, player.x, player.y)) watcher.alpha = Math.min(1, watcher.alpha + dt * 1.5);
  if (d < 165 && watcher.alpha > 0.3) { watcher.fading = true; sfx('puff'); puff(watcher.x, watcher.y - 30, 14, '#3a3446'); }
}
// Personajes propios de cada zona: miran al jugador y se van a casa fuera de su horario
function updateZnpcs(dt) {
  for (const n of znpcs) {
    const away = !!n.hours && !inHours(n.hours);
    if (away !== n.away) { n.away = away; if (dist(n, player) < 300) puff(n.x, n.y - 20, 6, '#fbf6ea'); }
    if (away) continue;
    if (dist(n, player) < 150) turnTo(n, angleTo(n, player), dt, 3);
    else if (n.face !== undefined) turnTo(n, n.face, dt, 2);
    if (n.update) n.update(n, dt);
  }
}
const zn = id => znpcs.find(n => n.id === id);
function updateClock(dt) {
  hour += dt * 24 / DAY_SECONDS;
  if (hour >= 24) { hour -= 24; day++; }
  if (hour >= 21 && flags.nightDay !== day) {
    flags.nightDay = day;
    addDiary('night', ERA.texts.night);
  }
  if (hour >= 22.5 && !flags.sleepy) { flags.sleepy = true; say(player, 'Qué sueño... necesito un sitio blandito donde dormir.', 3); }
  if (job.active && hour >= ERA.job.until && hour < 22) {
    job.active = false; job.doneDay = day;
    toast(ERA.job.expire, 4000);
  }
}
function update(dt) {
  time += dt;
  updateClock(dt);
  updatePlayer(dt);
  if (scene !== 'town') {
    updateRoom(dt);
    for (let i = bubbles.length - 1; i >= 0; i--) { bubbles[i].t -= dt; if (bubbles[i].t <= 0) bubbles.splice(i, 1); }
    tension += ((roomGuard && roomGuard.rstate === 'chase' ? 1 : 0) - tension) * Math.min(1, dt * 2);
    return;
  }
  const ex = exitAt(); if (ex) { changeZone(ex.to, ex.at); return; }
  if (fishing) updateFishing(dt);
  updateApples();
  if (flags.stolePiece && !flags.stoleDone && !guards.some(g => g.state === 'chase')) {
    flags.stoleDone = true;
    addDiary('piece_stolen', ERA.texts.stolen);
    setTimeout(showWin, 900);
  }
  if (ERA.update) ERA.update(dt);
  if (Z.update) Z.update(dt);
  updateZnpcs(dt);
  if (inTown()) { updateCat(dt); updateWatcher(dt); }
  for (const g of guards) { updateGuard(g, dt); if (state !== 'play') return; }
  for (const v of villagers) updateVillager(v, dt);
  for (const b of baskets) if (!b.full) { b.t -= dt; if (b.t <= 0) b.full = true; }
  for (let i = bubbles.length - 1; i >= 0; i--) { bubbles[i].t -= dt; if (bubbles[i].t <= 0) bubbles.splice(i, 1); }
  const target = guards.some(g => g.state === 'chase') ? 1 : 0;
  tension += (target - tension) * Math.min(1, dt * (target ? 4 : 0.6));
  smokeT -= dt;
  if (smokeT <= 0) { smokeT = 0.45; for (const c of chimneys) emit('smoke', c.x + (Math.random() - .5) * 4, c.y, { vx: 6, vy: -22, life: 2.6, size: 5 }); }
}
// Animaciones que siguen aunque el juego esté en pausa (p. ej. al ser atrapado)
function tickAnims(dt) {
  const ents = [player, ...guards, ...villagers, ...znpcs, clockmaker, baker, shopkeeper, fruitseller, cat, watcher, lola, elder].filter(Boolean);
  if (room) for (const h of room.hides) if (h.wob > 0) h.wob = Math.max(0, h.wob - dt);
  for (const e of ents) {
    for (const k of ['hop', 'shake', 'reach', 'spin', 'raise']) if (e[k] > 0) e[k] = Math.max(0, e[k] - dt);
    if (e.spin > 0) e.dir += dt * 24;
    if (e.emote) { e.emote.t -= dt; if (e.emote.t <= 0) e.emote = null; }
  }
  for (const b of bushes) if (b.wob > 0) b.wob = Math.max(0, b.wob - dt);
  for (const b of baskets) if (b.wob > 0) b.wob = Math.max(0, b.wob - dt);
  camShake = Math.max(0, camShake - dt);
  updateParts(dt);
}

/* =========================================================
   PANTALLAS
   ========================================================= */
function showScreen(html) { const s = $('screen'); s.classList.remove('intro'); s.innerHTML = `<div class="card">${html}</div>`; s.style.display = 'flex'; }
function hideScreen() { $('screen').style.display = 'none'; }
// ---------- GUARDAR / CARGAR PARTIDA ----------
const SAVE_KEY = 'thelostwatch_save_v1';
function readSave() { try { const d = JSON.parse(localStorage.getItem(SAVE_KEY)); return d && d.v === 1 ? d : null; } catch (e) { return null; } }
function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* sin almacenamiento */ } }
function saveGame() {
  if (!player || state === 'intro') return;
  const data = {
    v: 1, date: Date.now(), chapter, zone: zoneId,
    player: { x: scene === 'town' ? player.x : roomReturn.x, y: scene === 'town' ? player.y : roomReturn.y, coins: player.coins, disguised: player.disguised, dir: player.dir, hunger: player.hunger },
    pieces, bought, diary, secrets: [...secrets], hasKey, houseOpen, hollowDone, told: !!clockmaker.toldValverde,
    cat: { wi: cat.wi, x: cat.x, y: cat.y, seen: cat.seen },
    watcher: { i: watcher.i, gone: watcher.gone, note: watcher.note, x: watcher.x, y: watcher.y },
    zoneMem: (storeZone(), zoneMem),
    hour, day, job, flags, inv: player.inv,
  };
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch (e) { return; }
  const ic = $('saveIcon'); ic.classList.add('on'); setTimeout(() => ic.classList.remove('on'), 1200);
}
function loadGame() {
  const d = readSave(); if (!d) return false;
  if ((d.chapter || 0) !== chapter) setEra(d.chapter || 0);
  initWorld(d.zone && (d.zone === 'town' || ERA.zones[d.zone]) ? d.zone : 'town');
  Object.assign(player, d.player);
  pieces = d.pieces; bought = d.bought; diary = d.diary || []; secrets = new Set(d.secrets);
  hasKey = d.hasKey; houseOpen = d.houseOpen; hollowDone = d.hollowDone; clockmaker.toldValverde = d.told;
  Object.assign(cat, d.cat); cat.moving = false;
  Object.assign(watcher, d.watcher); watcher.alpha = 0; watcher.fading = false;
  zoneMem = d.zoneMem || { town: { coins: d.coins, baskets: d.baskets, apples: d.apples } };
  restoreZone();
  if (d.hour !== undefined) { hour = d.hour; day = d.day; job = d.job; flags = d.flags || {}; }
  if (d.inv) Object.assign(player.inv, d.inv);
  placeByTime();
  return true;
}

function startPlay() {
  hideScreen(); state = 'play'; setDuck(1);
  addDiary('start', ERA.texts.start);
  toast(`📓 Tu diario guarda lo que descubres. ${isTouch ? 'Tócalo arriba' : 'Pulsa J'} para leerlo.`, 4500);
}
// Botón que pide confirmación con un segundo toque
function confirmBtn(el, question, action) {
  el.onclick = () => { if (!el.dataset.sure) { el.dataset.sure = 1; el.textContent = question; el.classList.add('danger'); return; } action(); };
}
// ---------- LOGO ANIMADO ----------
const LOGO_FONT = "'Palatino Linotype','Book Antiqua',Palatino,Georgia,serif";
const logoKid = { x: 0, y: 0, dir: Math.PI / 2, step: 0, seed: 3, r: 11 };
function drawLogo(g, W, H) {
  const main = ctx; ctx = g;
  g.clearRect(0, 0, W, H);
  const cx = W / 2 - 20, cy = 140, R0 = 92;
  // halo dorado
  const halo = g.createRadialGradient(cx, cy, 20, cx, cy, 190);
  halo.addColorStop(0, 'rgba(255,214,120,.55)'); halo.addColorStop(1, 'rgba(255,214,120,0)');
  g.fillStyle = halo; g.fillRect(0, 0, W, H);
  // engranajes flotando al fondo
  [[cx - 150, 70, 22, 0.4], [cx + 165, 48, 16, -0.6], [cx - 125, 205, 14, 0.8], [cx + 190, 190, 11, -1]].forEach(([x, y, r, sp]) => {
    g.globalAlpha = 0.35; drawGear(x, y + Math.sin(time + x) * 4, r, '#c9a23a', time * sp); g.globalAlpha = 1;
  });
  // el gnomo asomando por detrás del reloj, saludando
  g.save(); g.translate(cx + 124, cy + 86); g.scale(1.65, 1.65);
  logoKid.raise = 1; logoKid.dir = Math.PI / 2 + Math.sin(time * 0.8) * 0.25;
  drawPerson(logoKid, LOOKS.modern);
  g.restore();
  // cadena
  g.strokeStyle = '#b8902a'; g.lineWidth = 3;
  for (let i = 0; i < 14; i++) {
    const t = i / 13, x = cx - 20 - t * 150, y = cy - R0 - 30 + Math.sin(t * Math.PI) * 70 + Math.sin(time * 1.5 + t * 3) * 4;
    g.beginPath(); g.ellipse(x, y, 6, 4, t * 2, 0, Math.PI * 2); g.stroke();
  }
  // corona y argolla
  circ(g, cx, cy - R0 - 26, 13); g.lineWidth = 6; g.strokeStyle = OUTL; g.stroke(); g.lineWidth = 3.5; g.strokeStyle = '#e8c45a'; g.stroke();
  rr(g, cx - 11, cy - R0 - 16, 22, 18, 4); fs(g, '#e8c45a', OUTL, 2.4);
  // caja del reloj
  const rim = g.createLinearGradient(cx - R0, cy - R0, cx + R0, cy + R0);
  rim.addColorStop(0, '#fff0a8'); rim.addColorStop(0.45, '#e8b83a'); rim.addColorStop(1, '#9a6a1a');
  circ(g, cx, cy, R0 + 8); fs(g, rim, OUTL, 3.5);
  circ(g, cx, cy, R0 - 2); fs(g, '#fbf3e2', OUTL, 2);
  const face = g.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, R0);
  face.addColorStop(0, 'rgba(255,255,255,.7)'); face.addColorStop(1, 'rgba(230,210,170,.5)');
  circ(g, cx, cy, R0 - 2); g.fillStyle = face; g.fill();
  // números
  g.fillStyle = '#4a3020'; g.font = `bold 17px ${LOGO_FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((n, i) => {
    const a = i / 12 * Math.PI * 2 - Math.PI / 2;
    g.font = `bold ${i % 3 ? 12 : 17}px ${LOGO_FONT}`;
    g.fillText(n, cx + Math.cos(a) * (R0 - 20), cy + Math.sin(a) * (R0 - 20));
  });
  // agujas girando al revés (viaje en el tiempo)
  const mA = -time * 1.4, hA = -time * 0.12;
  g.strokeStyle = '#2a1a10'; g.lineCap = 'round';
  g.lineWidth = 6; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(hA) * 42, cy - Math.cos(hA) * 42); g.stroke();
  g.lineWidth = 3.5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(mA) * 66, cy - Math.cos(mA) * 66); g.stroke();
  circ(g, cx, cy, 6); fs(g, '#c9a23a', OUTL, 2);
  // brillo del cristal
  g.save(); circ(g, cx, cy, R0 - 2); g.clip();
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(cx - 34, cy - 44, 42, 16, -0.6, 0, Math.PI * 2); g.fill();
  g.restore();
  // la mano del gnomo agarrando el borde del reloj
  circ(g, cx + R0 + 2, cy + 18, 9); fs(g, LOOKS.modern.skin, OUTL, 2.2);
  // destellos
  for (let i = 0; i < 5; i++) {
    const a = time * 0.5 + i * 1.26, k = (Math.sin(time * 3 + i * 2) + 1) / 2;
    const x = cx + Math.cos(a) * (R0 + 34), y = cy + Math.sin(a) * (R0 + 26);
    g.fillStyle = `rgba(255,240,170,${k})`; g.beginPath();
    for (let j = 0; j < 8; j++) { const r = j % 2 ? 2 : 7 * k + 2, b = j / 8 * Math.PI * 2; g.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r); }
    g.fill();
  }
  // título
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.font = `italic bold 30px ${LOGO_FONT}`;
  g.lineWidth = 6; g.strokeStyle = '#3a2414'; g.strokeText('The Lost', W / 2, H - 70);
  g.fillStyle = '#fbeed2'; g.fillText('The Lost', W / 2, H - 70);
  const bounce = Math.sin(time * 2) * 2;
  g.font = `bold 66px ${LOGO_FONT}`;
  const tg = g.createLinearGradient(0, H - 66, 0, H - 14);
  tg.addColorStop(0, '#fff3b0'); tg.addColorStop(0.5, '#f2c230'); tg.addColorStop(1, '#b87a10');
  g.fillStyle = 'rgba(40,20,5,.45)'; g.fillText('WATCH', W / 2 + 3, H - 12 + 5 + bounce);
  g.lineWidth = 10; g.lineJoin = 'round'; g.strokeStyle = '#3a2414'; g.strokeText('WATCH', W / 2, H - 12 + bounce);
  g.fillStyle = tg; g.fillText('WATCH', W / 2, H - 12 + bounce);
  g.lineWidth = 1.5; g.strokeStyle = 'rgba(255,255,255,.6)'; g.strokeText('WATCH', W / 2, H - 14 + bounce);
  ctx = main;
}
function startLogo() {
  const c = $('logoCv'); if (!c) return;
  const W = 440, H = 340, k = Math.min(window.devicePixelRatio || 1, 2);
  c.width = W * k; c.height = H * k;
  const g = c.getContext('2d');
  const frame = () => {
    if (!document.body.contains(c)) return;
    g.setTransform(k, 0, 0, k, 0, 0); drawLogo(g, W, H);
    requestAnimationFrame(frame);
  };
  frame();
}
function showIntro() {
  state = 'intro'; setDuck(0.6);
  const d = readSave(), E = d ? ERAS[d.chapter || 0] || ERA1920 : ERA1920;
  showScreen(`
    <canvas id="logoCv" aria-label="The Lost Watch"></canvas>
    <p class="sub">${E.title}</p>
    <p class="story">${E.story}</p>
    ${d ? `<button id="contGame" class="big">▶ Continuar</button><p class="savedinfo">Día ${d.day || 1} · 🪙 ${d.player.coins} · ⌚ ${d.pieces}/${TOTAL_PIECES} · 🔍 ${d.secrets.length}/${E.secretsTotal}</p>` : ''}
    <button id="newGame" class="${d ? 'secondary' : 'big'}">${d ? 'Nueva partida' : '▶ Jugar'}</button>
    <details class="controls"><summary>🎮 Controles</summary>
      <b>PC:</b> WASD / flechas · <b>Mayús</b> correr · <b>C</b> de puntillas · <b>E</b> / <b>Espacio</b> interactuar · <b>J</b> diario · <b>M</b> mapa · <b>Esc</b> pausa<br>
      <b>Móvil:</b> arrastra el dedo para moverte (poco = de puntillas) · mantén 🏃 para correr · ✋ interactuar · 📓 diario · ⏸ pausa
    </details>`);
  $('screen').classList.add('intro');
  startLogo();
  if (d) $('contGame').onclick = () => { audioInit(); sfx('note'); loadGame(); hideScreen(); state = 'play'; setDuck(1); toast('💾 Partida cargada', 1800); };
  const start = () => { audioInit(); sfx('note'); clearSave(); if (chapter !== 0) setEra(0); initWorld(); playStory(0, startPlay); };
  if (d) confirmBtn($('newGame'), '¿Seguro? Se borrará tu partida', start); else $('newGame').onclick = start;
}

// ---------- MENÚ DE PAUSA ----------
function openPause() {
  if (state !== 'play') return;
  state = 'pause'; setDuck(0.35);
  showScreen(`
    <h2>⏸ Pausa</h2>
    <div class="settings">
      <label>🎵 Música <input type="range" id="volMusic" min="0" max="1" step="0.05" value="${settings.music}"></label>
      <label>🔊 Efectos <input type="range" id="volSfx" min="0" max="1" step="0.05" value="${settings.sfx}"></label>
    </div>
    <button id="resumeBtn">▶ Continuar</button><br>
    <button id="saveBtn" class="secondary">💾 Guardar partida</button>
    <button id="fsBtn" class="secondary">⛶ Pantalla completa</button><br>
    <button id="menuBtn" class="secondary">🏠 Menú principal</button>
    <button id="restartBtn" class="secondary">↺ Reiniciar partida</button>
    <p class="savedinfo">💾 También se guarda sola al completar una misión.</p>`);
  $('saveBtn').onclick = () => { saveGame(); sfx('note'); $('saveBtn').textContent = '✔ Partida guardada'; };
  $('volMusic').oninput = e => { settings.music = +e.target.value; applyVolumes(); saveSettings(); };
  $('volSfx').oninput = e => { settings.sfx = +e.target.value; applyVolumes(); saveSettings(); };
  $('volSfx').onchange = () => sfx('coin');
  $('resumeBtn').onclick = closePause;
  $('fsBtn').onclick = () => { const el = document.documentElement; if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); };
  confirmBtn($('menuBtn'), '¿Salir? Lo no guardado se perderá', showIntro);
  confirmBtn($('restartBtn'), '¿Seguro? Perderás todo el progreso', () => { clearSave(); if (chapter !== 0) setEra(0); initWorld(); startPlay(); });
}
function closePause() { if (state !== 'pause') return; hideScreen(); state = 'play'; setDuck(1); }
$('btnPause').addEventListener('click', () => state === 'pause' ? closePause() : openPause());
$('btnMap').addEventListener('click', openMap);
function caught(g) {
  state = 'caught'; sfx('caught');
  player.shake = 0.7; g.hop = 0.35; emote(g, '!'); camShake = 0.45;
  g.dir = angleTo(g, player); player.dir = angleTo(player, g);
  setTimeout(showCaught, 800);
}
function showCaught() {
  const lost = Math.ceil(player.coins / 2);
  showScreen(`
    <h2>🚨 ¡Te han pillado!</h2>
    <p>Te llevan a la comisaría y te sueltan con una advertencia.</p>
    <p>Te quitan ${player.disguised ? 'la ropa y ' : ''}<b>${lost}</b> monedas.</p>
    <button id="contBtn">Continuar</button>`);
  $('contBtn').onclick = () => {
    if (scene !== 'town') exitScene();
    if (flags.stolePiece && !flags.stoleDone) {
      flags.stolePiece = false; flags.clockKey = false; pieces = ERA.pieceBase || 0; bought = false;
      addDiary('piece_taken', ERA.texts.caughtPiece);
    }
    player.coins -= lost; player.disguised = false; player.stealT = 0;
    if (!inTown()) loadZone('town');
    const j = P(ERA.jail); player.x = j.x; player.y = j.y; player.stamina = 1; player.dir = Math.PI / 2;
    resetGuards(); bubbles.length = 0;
    addDiary('caught', 'Me han pillado y me han quitado parte de lo que tenía. Tengo que ser más discreto.');
    hideScreen(); state = 'play';
  };
}
function showWin() {
  $('diary').style.display = 'none';
  state = 'win';
  const next = ERAS[chapter + 1];
  showScreen(`
    <h2>⌚ Pieza ${pieces} de ${TOTAL_PIECES}</h2>
    <p>${ERA.winText || 'El reloj vuelve a hacer <i>tic-tac</i>. Las agujas giran solas, cada vez más rápido...'}</p>
    <p>Secretos descubiertos: <b>${secrets.size}/${ERA.secretsTotal}</b></p>
    ${next ? `<button id="travelBtn" class="big">⏩ Viajar a ${next.year}</button><br>` : `<p class="sub">${ERA.endText || 'Continuará...'}</p>`}
    <button id="keepBtn" class="secondary">Seguir explorando</button><button id="againBtn" class="secondary">Jugar de nuevo</button>`);
  saveGame();
  if (next) $('travelBtn').onclick = () => travelTo(chapter + 1);
  $('keepBtn').onclick = () => { hideScreen(); state = 'play'; if (next) toast(`⏩ Cuando quieras viajar a ${next.year}: ${isTouch ? 'menú ☰ → Viajar' : 'menú ☰ → Viajar, o tecla T'}`, 4900); };
  confirmBtn($('againBtn'), '¿Seguro? Empezarás desde cero', () => { clearSave(); if (chapter !== 0) setEra(0); initWorld(); hideScreen(); startPlay(); });
}
// Con la pieza de esta época ya conseguida se puede viajar cuando se quiera (menú ☰ o tecla T)
function canTravel() { return !!ERAS[chapter + 1] && bought && !(flags.stolePiece && !flags.stoleDone); }
function askTravel() {
  if (state !== 'play' || !canTravel()) return;
  if (guards.some(g => g.state === 'chase') || (roomGuard && roomGuard.rstate === 'chase')) { toast('🚨 Ahora no: ¡te están persiguiendo!', 2500); return; }
  showWin();
}
$('btnTravel').addEventListener('click', askTravel);
// Viaje en el tiempo: destello, agujas locas... y una nueva época
function travelTo(i) {
  hideScreen(); state = 'fade'; sfx('win');
  const f = $('fade'); f.classList.add('white', 'on');
  if (actx) { const t = actx.currentTime; for (let k = 0; k < 14; k++) tone(300 + k * 90, t + k * 0.07, 0.25, { type: 'sine', vol: 0.03, slide: 1.5 }); }
  setTimeout(() => {
    const keep = pieces;
    setEra(i); initWorld(); pieces = Math.max(keep, ERA.pieceBase || 0);
    f.classList.remove('on');
    setTimeout(() => f.classList.remove('white'), 700);
    saveGame();
    playStory(i, () => { startPlay(); toast(ERA.arrive || `⏳ ${ERA.name}`, 3500); saveGame(); });
  }, 1600);
}

/* =========================================================
   DIBUJO
   ========================================================= */
const cv = $('game'); let ctx = cv.getContext('2d');
let vw = 0, vh = 0, zoom = 1, dpr = 1;
function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
  zoom = clamp(Math.min(innerWidth, innerHeight) / 520, 0.72, 1.35);
  vw = innerWidth / zoom; vh = innerHeight / zoom;
}
addEventListener('resize', resize);

function drawWater(x0, x1, y0, y1) {
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath();
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
    if (map[ty][tx] !== WATER || (tx + ty * 3) % 2) continue;
    const x = tx * TILE, y = ty * TILE, o = Math.sin(time * 2 + ty + tx * 0.7) * 5;
    ctx.moveTo(x + 9 + o, y + 12); ctx.lineTo(x + 19 + o, y + 12); ctx.moveTo(x + 18 - o, y + 29); ctx.lineTo(x + 30 - o, y + 29);
  }
  ctx.stroke();
}
// Valla de madera (une los postes vecinos)
function drawFence(tx, ty) {
  const x = tx * TILE + 20, y = ty * TILE + 30, F = Z._fenceSet;
  if (F.has(ty * COLS + tx + 1)) { rr(ctx, x, y - 24, TILE, 5, 2); fs(ctx, '#c08f55', OUTL, 1.3); rr(ctx, x, y - 13, TILE, 5, 2); fs(ctx, '#c08f55', OUTL, 1.3); }
  if (F.has((ty + 1) * COLS + tx)) { rr(ctx, x - 2.5, y - 20, 5, TILE, 2); fs(ctx, '#c08f55', OUTL, 1.2); }
  rr(ctx, x - 4, y - 30, 8, 32, 2); fs(ctx, '#9a6a3a', OUTL, 1.6);
}
// Muro de piedra (con almenas)
function drawWallTile(tx, ty) {
  const x = tx * TILE, y = ty * TILE, top = map[ty - 1] && map[ty - 1][tx] === WALL, H = 34;
  const y0 = top ? y : y - H;
  rr(ctx, x - 0.5, y0, TILE + 1, y + TILE - y0, 0); fs(ctx, '#a7a297', null);
  ctx.strokeStyle = 'rgba(60,52,44,.35)'; ctx.lineWidth = 1.2;
  for (let k = y0 + 10, i = 0; k < y + TILE; k += 10, i++) { ctx.beginPath(); ctx.moveTo(x, k); ctx.lineTo(x + TILE, k); ctx.stroke(); for (let xx = x + (i % 2) * 10; xx < x + TILE; xx += 20) { ctx.beginPath(); ctx.moveTo(xx, k - 10); ctx.lineTo(xx, k); ctx.stroke(); } }
  ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(x, y + TILE - 6, TILE, 6);
  if (!top) {
    ctx.fillStyle = '#bcb7ab'; ctx.fillRect(x, y0, TILE, 8);
    for (let k = 0; k < 2; k++) { rr(ctx, x + 3 + k * 20, y0 - 9, 14, 11, 2); fs(ctx, '#b3aea2', OUTL, 1.4); }
  }
  ctx.strokeStyle = OUTL; ctx.lineWidth = 1.6;
  if (!map[ty][tx - 1] || map[ty][tx - 1] !== WALL) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y + TILE); ctx.stroke(); }
  if (!map[ty][tx + 1] || map[ty][tx + 1] !== WALL) { ctx.beginPath(); ctx.moveTo(x + TILE, y0); ctx.lineTo(x + TILE, y + TILE); ctx.stroke(); }
  if (!map[ty + 1] || map[ty + 1][tx] !== WALL) { ctx.beginPath(); ctx.moveTo(x, y + TILE); ctx.lineTo(x + TILE, y + TILE); ctx.stroke(); }
}
function drawSpear(g) {
  const fx = Math.cos(g.dir) >= 0 ? 1 : -1, x = g.x - fx * 15, b = Math.sin((g.step || 0) * 0.35) * 1.5;
  ctx.strokeStyle = '#6a4426'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, g.y - 6 + b); ctx.lineTo(x, g.y - 66 + b); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 4, g.y - 64 + b); ctx.lineTo(x, g.y - 78 + b); ctx.lineTo(x + 4, g.y - 64 + b); ctx.closePath(); fs(ctx, '#c8ccd4', OUTL, 1.2);
}
// Poste con la flecha hacia otra zona
function drawSignpost(e, side) {
  const p = P(e.sign), name = zoneName(e.to), left = side === 'W' || (side !== 'E' && e.at[0] < COLS / 2);
  ell(ctx, p.x + 2, p.y + 3, 10, 4); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  rr(ctx, p.x - 3, p.y - 56, 6, 58, 2); fs(ctx, '#8a5a33');
  ctx.font = 'bold 10px Trebuchet MS';
  const w = Math.max(64, ctx.measureText(name).width + 26), x0 = left ? p.x - w + 14 : p.x - 14, y0 = p.y - 58;
  ctx.beginPath();
  if (left) { ctx.moveTo(x0, y0 + 9); ctx.lineTo(x0 + 10, y0); ctx.lineTo(x0 + w, y0); ctx.lineTo(x0 + w, y0 + 18); ctx.lineTo(x0 + 10, y0 + 18); }
  else { ctx.moveTo(x0, y0); ctx.lineTo(x0 + w - 10, y0); ctx.lineTo(x0 + w, y0 + 9); ctx.lineTo(x0 + w - 10, y0 + 18); ctx.lineTo(x0, y0 + 18); }
  ctx.closePath(); fs(ctx, '#e8cf9a', OUTL, 1.8);
  ctx.fillStyle = '#4a2e18'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(name, x0 + w / 2 + (left ? 4 : -4), y0 + 9.5); ctx.textBaseline = 'alphabetic';
}
// Escondido en el trigal: solo asoman los ojos
function drawWheatHide() {
  const sw = Math.sin(time * 3) * 0.03;
  drawSprite(SPR.wheat, player.x, player.y + 12, 1, 1, sw);
  const blink = (time % 2.6) < 0.12, fx = Math.cos(player.dir) * 3;
  [-1, 1].forEach(sd => {
    ell(ctx, player.x + fx + sd * 5.5, player.y - 30, 3.6, blink ? 0.6 : 4.4); fs(ctx, '#fffaf0', OUTL, 1.2);
    if (!blink) { circ(ctx, player.x + fx * 1.6 + sd * 5.5, player.y - 29, 1.8); ctx.fillStyle = '#2a1d14'; ctx.fill(); }
  });
  drawSprite(SPR.wheat, player.x + 8, player.y + 16, 0.8, 0.75, -sw);
}
function drawClothesline() {
  const lx = line.x, ly = line.y;
  [-62, 58].forEach(o => { rr(ctx, lx + o, ly - 44, 5, 48, 2); fs(ctx, '#7a5232'); });
  ctx.strokeStyle = '#f5efe0'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(lx - 60, ly - 42); ctx.quadraticCurveTo(lx, ly - 32, lx + 60, ly - 42); ctx.stroke();
  const clothes = player.disguised ? [ERA.clothes[0], ERA.clothes[3]] : ERA.clothes;
  clothes.forEach(([c, k], i) => {
    const cx = lx - 40 + i * 26, cy = ly - 38 + Math.abs(cx - lx) * -0.08 + 6;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.sin(time * 2.5 + i) * 0.12);
    if (k === 'c') { ell(ctx, 0, 5, 9, 5); fs(ctx, c); ell(ctx, 3, 8, 7, 2.5); fs(ctx, shade(c, -0.2)); }
    else { ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.lineTo(12, 6); ctx.lineTo(7, 7); ctx.lineTo(7, 19); ctx.lineTo(-7, 19); ctx.lineTo(-7, 7); ctx.lineTo(-12, 6); ctx.closePath(); fs(ctx, c); if (k === 'v') { ctx.fillStyle = '#efe6d0'; ctx.fillRect(-2, 1, 4, 17); } }
    ctx.fillStyle = '#c8a26a'; ctx.fillRect(-1.5, -3, 3, 5);
    ctx.restore();
  });
}
function drawNote(note) {
  ctx.save(); ctx.translate(note.x, note.y); ctx.rotate(0.3 + Math.sin(time * 3) * 0.05);
  rr(ctx, -10, -7, 20, 14, 2); fs(ctx, '#f7f0dc', OUTL, 1.4);
  ctx.strokeStyle = '#a89a8a'; ctx.lineWidth = 1; [-2, 2].forEach(y => { ctx.beginPath(); ctx.moveTo(-6, y); ctx.lineTo(6, y); ctx.stroke(); });
  ctx.restore();
}
function drawStone(stone) {
  ell(ctx, stone.x + 3, stone.y + 9, 18, 6); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(stone.x - 17, stone.y + 8); ctx.quadraticCurveTo(stone.x - 19, stone.y - 14, stone.x - 2, stone.y - 18); ctx.quadraticCurveTo(stone.x + 18, stone.y - 15, stone.x + 17, stone.y + 8); ctx.closePath(); fs(ctx, '#a3a7af', OUTL, 2);
  ell(ctx, stone.x - 5, stone.y - 9, 7, 4); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
  ctx.strokeStyle = '#6f7380'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(stone.x - 8, stone.y - 2); ctx.lineTo(stone.x - 5, stone.y - 8); ctx.lineTo(stone.x - 2, stone.y - 2); ctx.moveTo(stone.x + 2, stone.y - 8); ctx.lineTo(stone.x + 5, stone.y - 2); ctx.lineTo(stone.x + 8, stone.y - 8); ctx.stroke();
}
const SPOT_DRAW = { note: drawNote, stone: drawStone };
function drawGroundProps() {
  for (const sp of spots) if (SPOT_DRAW[sp.type] && !sp.tall) SPOT_DRAW[sp.type](sp);
  // cestas (solo con el mercado abierto)
  if (inHours(ERA.hours.market)) for (const b of baskets) {
    if (ST.basket !== 'basket') { BASKET_DRAW[ST.basket](b); continue; }
    const s = 1 + (b.wob > 0 ? Math.sin(b.wob * 40) * 0.08 : 0);
    ctx.save(); ctx.translate(b.x, b.y); ctx.scale(s, 1 / s);
    ell(ctx, 2, 10, 17, 5); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
    if (b.full) {
      ell(ctx, -5, -6, 8, 5, -0.3); fs(ctx, '#e3a853', OUTL, 1.4); ell(ctx, 5, -7, 8, 5, 0.3); fs(ctx, '#d9963f', OUTL, 1.4);
      circ(ctx, 1, -3, 4); fs(ctx, '#d6453a', OUTL, 1.2); ctx.fillStyle = '#4f9a47'; ell(ctx, 3, -7, 2, 1, 0.5); ctx.fill();
    }
    ctx.beginPath(); ctx.moveTo(-15, -2); ctx.lineTo(15, -2); ctx.lineTo(11, 10); ctx.lineTo(-11, 10); ctx.closePath(); fs(ctx, '#c08a4a', OUTL, 1.6);
    ctx.strokeStyle = '#8a5f30'; ctx.lineWidth = 1; for (let k = -9; k <= 9; k += 4.5) { ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k * 0.8, 9); ctx.stroke(); }
    rr(ctx, -16, -4, 32, 4, 2); fs(ctx, '#a0703a', OUTL, 1.2);
    ctx.restore();
  }
  drawApples();
  // monedas girando
  for (const c of coins) if (!c.taken) {
    const yy = c.y + Math.sin(time * 4 + c.x) * 2 - 6, sx = Math.abs(Math.cos(time * 3 + c.x));
    ell(ctx, c.x, c.y + 6, 6, 2.5); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
    ell(ctx, c.x, yy, 7 * sx + 1, 7); fs(ctx, '#f2c230', '#a07810', 1.6);
    ell(ctx, c.x - 2 * sx, yy - 2, 2 * sx + 0.3, 3); ctx.fillStyle = '#fff6c0'; ctx.fill();
  }
  // nota de la figura encapuchada
  if (inTown() && watcher.note) {
    const n = watcher.note;
    rr(ctx, n.x - 9, n.y - 6, 18, 12, 2); fs(ctx, '#e8dcc0', OUTL, 1.4);
    ctx.strokeStyle = '#8a7a60'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(n.x - 9, n.y - 6); ctx.lineTo(n.x, n.y + 1); ctx.lineTo(n.x + 9, n.y - 6); ctx.stroke();
    circ(ctx, n.x, n.y + 1, 2); ctx.fillStyle = '#a03030'; ctx.fill();
  }
}
function drawCone(g) {
  const chasing = g.state === 'chase';
  const [range, half] = guardView(g), rays = 24;
  ctx.beginPath(); ctx.moveTo(g.x, g.y);
  for (let i = 0; i <= rays; i++) {
    const a = g.dir - half + (2 * half * i) / rays, cx = Math.cos(a), cy = Math.sin(a);
    let d = 0; while (d < range && !blocksSight(g.x + cx * d, g.y + cy * d)) d += 8;
    ctx.lineTo(g.x + cx * d, g.y + cy * d);
  }
  ctx.closePath();
  const k = g.alert, col = chasing ? '230,60,40' : `255,${Math.round(225 - k * 150)},${Math.round(110 - k * 80)}`;
  const grd = ctx.createRadialGradient(g.x, g.y, 10, g.x, g.y, range);
  grd.addColorStop(0, `rgba(${col},${0.34 + k * 0.1})`); grd.addColorStop(1, `rgba(${col},0.04)`);
  ctx.fillStyle = grd; ctx.fill();
}
function drawBush(b) {
  const s = b.wob > 0 ? Math.sin(b.wob * 35) * 0.07 * (b.wob / 0.5) : 0;
  drawSprite(b.type === 'hay' ? SPR.hay : SPR.bush, b.x, b.y + 12, 1 + s, 1 - s);
  if (player.inBush === b) {
    const blink = (time % 2.6) < 0.12, fx = Math.cos(player.dir) * 3;
    [-1, 1].forEach(sd => {
      ell(ctx, b.x + fx + sd * 5.5, b.y - 16, 3.6, blink ? 0.6 : 4.4); fs(ctx, '#fffaf0', OUTL, 1.2);
      if (!blink) { circ(ctx, b.x + fx * 1.6 + sd * 5.5, b.y - 15, 1.8); ctx.fillStyle = '#2a1d14'; ctx.fill(); }
    });
  }
}
function drawTree(tx, ty) {
  const x = tx * TILE + 20, y = ty * TILE + 34;
  const v = (tx * 7 + ty * 13) % 10 === 0 ? 2 : (tx + ty) % 2;
  const behind = Math.abs(player.x - x) < 44 && player.y < y - 4 && player.y > y - 108;   // el jugador queda tapado: la copa se transparenta
  if (behind) ctx.globalAlpha = 0.45;
  drawSprite(SPR.trees[v], x, y, 1, 1, Math.sin(time * 1.2 + tx * 0.7 + ty) * 0.025);
  ctx.globalAlpha = 1;
  if (inTown() && tx === ERA.hollow[0] && ty === ERA.hollow[1]) { ell(ctx, x, y - 10, 4.5, 6); fs(ctx, '#2a1a10', '#4a2e1a', 1.5); }
}
function drawHouseDyn(h, i) {
  const x = h.x * TILE, y = h.y * TILE, G = houseGeom(h);
  drawSprite(SPR.houses[i], x, y);
  if (h.clock) {
    const cx = x + G.w / 2, cy = y + (h.steeple ? G.rTop - 38 : G.ridge + 30);
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(time) * 11, cy + Math.sin(time) * 11);
    ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(time / 12) * 7, cy + Math.sin(time / 12) * 7); ctx.stroke();
    circ(ctx, cx, cy, 2); ctx.fillStyle = '#3a2a1a'; ctx.fill();
  }
  if (!h.abandoned && windowsLit()) for (const w of houseWindows(h)) {
    rr(ctx, x + w.lx + 3, y + w.ly + 3, 20, 16, 3); ctx.fillStyle = 'rgba(255,214,120,.92)'; ctx.fill();
    ctx.strokeStyle = '#fbf6ea'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + w.lx + 13, y + w.ly + 3); ctx.lineTo(x + w.lx + 13, y + w.ly + 19); ctx.moveTo(x + w.lx + 3, y + w.ly + 11); ctx.lineTo(x + w.lx + 23, y + w.ly + 11); ctx.stroke();
  }
  if (h.neon && darkness() > 0.15) {
    const cx = x + G.w / 2, cy = y + G.rBot - 20, k = darkness() * (0.8 + Math.sin(time * 9) * 0.06 + (Math.random() < 0.01 ? -0.4 : 0));
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const gr = ctx.createRadialGradient(cx, cy, 4, cx, cy, 110); gr.addColorStop(0, `rgba(255,90,180,${0.45 * k})`); gr.addColorStop(1, 'rgba(255,90,180,0)');
    ctx.fillStyle = gr; ctx.fillRect(cx - 110, cy - 110, 220, 220); ctx.restore();
  }
  if (h.abandoned && houseOpen) {
    const dx = x + G.doorX, dy = y + G.doorY;
    ctx.beginPath(); ctx.moveTo(dx, dy + 34); ctx.lineTo(dx, dy + 12); ctx.arc(dx + 12, dy + 12, 12, Math.PI, 0); ctx.lineTo(dx + 24, dy + 34); ctx.closePath(); fs(ctx, '#1e1a18', OUTL, 2);
    rr(ctx, dx - 6, dy + 4, 6, 30, 2); fs(ctx, '#6e5a48');
  }
}
function drawTorchFlame(x, y, s = 1) {
  const f = Math.sin(time * 13 + x) * 1.5 * s;
  ctx.beginPath(); ctx.moveTo(x - 5 * s, y); ctx.quadraticCurveTo(x - 6 * s, y - 10 * s, x + f, y - 17 * s); ctx.quadraticCurveTo(x + 6 * s, y - 9 * s, x + 5 * s, y); ctx.closePath(); fs(ctx, '#ff9a3c', '#c0502a', 1.2);
  ctx.beginPath(); ctx.moveTo(x - 2.5 * s, y); ctx.quadraticCurveTo(x, y - 9 * s - f, x + 2.5 * s, y); ctx.closePath(); ctx.fillStyle = '#ffe08a'; ctx.fill();
}
function drawLamp(l) {
  const on = darkness() > 0.25;
  if (ST.lamp === 'torch') {
    // poste de madera con antorcha
    ell(ctx, l.x + 3, l.y + 3, 8, 3); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
    rr(ctx, l.x - 3, l.y - 58, 6, 60, 2); fs(ctx, '#7a5232', OUTL, 1.4);
    rr(ctx, l.x - 6, l.y - 66, 12, 10, 3); fs(ctx, '#4a3324', OUTL, 1.4);
    if (on) drawTorchFlame(l.x, l.y - 65); else { ell(ctx, l.x, l.y - 67, 5, 2.5); ctx.fillStyle = '#3a3a3a'; ctx.fill(); }
    return;
  }
  if (ST.lamp === 'modern') {
    // farola moderna con brazo curvo
    ell(ctx, l.x + 3, l.y + 3, 9, 3.5); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
    rr(ctx, l.x - 3, l.y - 86, 6, 88, 2); fs(ctx, '#5a6068');
    ctx.strokeStyle = OUTL; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(l.x, l.y - 84); ctx.quadraticCurveTo(l.x, l.y - 98, l.x + 16, l.y - 96); ctx.stroke();
    ctx.strokeStyle = '#5a6068'; ctx.lineWidth = 3.5; ctx.stroke();
    ell(ctx, l.x + 18, l.y - 93, 11, 5); fs(ctx, '#5a6068');
    ell(ctx, l.x + 18, l.y - 90, 8, 3); ctx.fillStyle = on ? '#fff2b0' : '#d8d8d0'; ctx.fill();
    return;
  }
  ell(ctx, l.x + 3, l.y + 3, 9, 3.5); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  rr(ctx, l.x - 2.5, l.y - 62, 5, 64, 2); fs(ctx, '#3a3a46');
  rr(ctx, l.x - 6, l.y - 4, 12, 5, 2); fs(ctx, '#3a3a46');
  rr(ctx, l.x - 8, l.y - 80, 16, 19, 4); fs(ctx, on ? '#ffe28a' : '#e8e2c8', OUTL, 2);
  ctx.strokeStyle = '#3a3a46'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(l.x, l.y - 80); ctx.lineTo(l.x, l.y - 61); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(l.x - 11, l.y - 79); ctx.lineTo(l.x, l.y - 88); ctx.lineTo(l.x + 11, l.y - 79); ctx.closePath(); fs(ctx, '#3a3a46');
}
function drawLantern(g) {
  const fx = Math.cos(g.dir), x = g.x + (fx >= 0 ? 17 : -17), y = g.y - 24 + Math.sin(time * 6 + g.seed) * 1.2;
  if (ST.lamp === 'torch') { rr(ctx, x - 2, y - 6, 4, 18, 1.5); fs(ctx, '#7a5232', OUTL, 1); drawTorchFlame(x, y - 6, 0.8); return; }
  ctx.strokeStyle = '#3a3a46'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y - 9); ctx.lineTo(x, y - 5); ctx.stroke();
  rr(ctx, x - 5, y - 5, 10, 12, 3); fs(ctx, '#ffd86a', OUTL, 1.6);
}
function drawBread(e) {
  const fx = Math.cos(e.dir), x = e.x + (fx >= 0 ? 16 : -16), y = e.y - 26;
  ell(ctx, x, y, 11, 5, fx >= 0 ? -0.5 : 0.5); fs(ctx, '#e3a853', OUTL, 1.6);
  ctx.strokeStyle = '#b5762e'; ctx.lineWidth = 1.2;
  for (const o of [-4, 0, 4]) { ctx.beginPath(); ctx.moveTo(x + o - 2, y - 3); ctx.lineTo(x + o + 2, y + 2); ctx.stroke(); }
}
// Cartel que se ajusta a su texto (reduce la letra si no cabe en maxW)
function signBox(text, cx, cy, size, maxW, bg = '#f6ecd4') {
  let fsz = size;
  ctx.font = `bold ${fsz}px Trebuchet MS`;
  while (ctx.measureText(text).width > maxW - 12 && fsz > 6) { fsz -= 0.5; ctx.font = `bold ${fsz}px Trebuchet MS`; }
  const tw = ctx.measureText(text).width, w = tw + 12, h = fsz + 8;
  rr(ctx, cx - w / 2, cy - h / 2, w, h, 4); fs(ctx, bg, OUTL, 1.5);
  ctx.fillStyle = '#3a2414'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, cx, cy + 0.5);
  ctx.textBaseline = 'alphabetic';
}
// Puesto del mercado con toldo de rayas
const STALL_GOODS = {};
function drawStall(p, col, sign, keeper, look) {
  const x = p.x, y = p.y, open = inHours(ERA.hours.market);
  ell(ctx, x + 3, y + 16, 46, 9); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  if (open) drawPerson(keeper, LOOKS[look]);
  if (STALL_GOODS[sign]) { STALL_GOODS[sign](x, y, col, open); signBox(sign, x, y - 81, 10, 96); return; }
  // mostrador
  rr(ctx, x - 40, y - 8, 80, 24, 4); fs(ctx, '#a8784a', OUTL, 2);
  ctx.strokeStyle = '#8a5f36'; ctx.lineWidth = 1.2; for (let k = -30; k <= 30; k += 15) { ctx.beginPath(); ctx.moveTo(x + k, y - 4); ctx.lineTo(x + k, y + 13); ctx.stroke(); }
  if (open) {
    if (sign === 'ULTRAMARINOS') {
      [[-28, '#e3a853'], [-14, '#c9c2b0'], [2, '#7a5a40'], [18, '#d6453a'], [30, '#4f8a5f']].forEach(([o, c], i) => { rr(ctx, x + o - 5, y - 18 - (i % 2) * 3, 10, 12, 2); fs(ctx, c, OUTL, 1.3); });
    } else {
      for (let i = 0; i < 7; i++) { circ(ctx, x - 30 + i * 6, y - 11 - (i % 2) * 3, 4); fs(ctx, '#d6453a', OUTL, 1); }
      ell(ctx, x + 22, y - 12, 12, 5); fs(ctx, '#8fb4c9', OUTL, 1.3);
      ctx.beginPath(); ctx.moveTo(x + 33, y - 12); ctx.lineTo(x + 38, y - 17); ctx.lineTo(x + 38, y - 7); ctx.closePath(); fs(ctx, '#8fb4c9', OUTL, 1.3);
    }
  } else { rr(ctx, x - 38, y - 18, 76, 12, 4); fs(ctx, '#b8ad9e', OUTL, 1.5); }
  // postes y toldo
  [-38, 38].forEach(o => { rr(ctx, x + o - 2.5, y - 62, 5, 56, 2); fs(ctx, '#7a5434', OUTL, 1.4); });
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); const ax = x - 46 + i * 15.3;
    ctx.moveTo(ax, y - 72); ctx.lineTo(ax + 15.3, y - 72); ctx.lineTo(ax + 15.3, y - 56); ctx.quadraticCurveTo(ax + 7.6, y - 50, ax, y - 56); ctx.closePath();
    fs(ctx, i % 2 ? '#fbf3e2' : col, OUTL, 1.6);
  }
  signBox(sign, x, y - 81, 10, 96);
}
const BASKET_DRAW = {}, COLLECT_DRAW = {};
function drawApples() {
  for (const a of apples) if (a.takenDay < day) {
    if (a.kind !== 'apple') { COLLECT_DRAW[a.kind](a); continue; }
    ell(ctx, a.x + 1, a.y + 6, 6, 2.4); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
    circ(ctx, a.x, a.y, 6); fs(ctx, '#d6453a', OUTL, 1.5);
    ell(ctx, a.x - 2, a.y - 2, 1.6, 2.2); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
    ell(ctx, a.x + 2.5, a.y - 7, 3, 1.4, -0.5); ctx.fillStyle = '#4f9a47'; ctx.fill();
  }
}
function drawRod() {
  const f = fishing, bob = f.bob, dip = f.phase === 'bite' ? 4 + Math.sin(time * 40) * 2 : Math.sin(time * 3) * 1.2;
  const sd = bob.x >= player.x ? 1 : -1, hx = player.x + 16 * sd, hy = player.y - 30, tx = player.x + 40 * sd, ty = player.y - 62;
  ctx.strokeStyle = '#7a5434'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(bob.x - 6, ty + 10, bob.x, bob.y + dip - 4); ctx.stroke();
  ell(ctx, bob.x, bob.y + dip + 2, 8 + Math.sin(time * 4) * 2, 2.5); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.stroke();
  circ(ctx, bob.x, bob.y + dip - 2, 3.5); fs(ctx, '#e8402a', OUTL, 1.2);
}
// Capa de oscuridad con "agujeros" de luz
const lightCv = document.createElement('canvas'), lctx = lightCv.getContext('2d');
function drawLighting(camX, camY) {
  const dk = darkness(), du = duskGlow();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (du > 0.01) { ctx.fillStyle = `rgba(255,120,50,${0.17 * du})`; ctx.fillRect(0, 0, cv.width, cv.height); }
  if (dk <= 0.01) return;
  if (lightCv.width !== cv.width || lightCv.height !== cv.height) { lightCv.width = cv.width; lightCv.height = cv.height; }
  const k = dpr * zoom, lights = [];
  const flick = Math.sin(time * 9) * 0.03 + Math.sin(time * 23) * 0.02;
  lampPos().forEach(l => lights.push([l.x + (ST.lamp === 'modern' ? 18 : 0), l.y - 40, 135 * (1 + flick), 1]));
  guards.forEach(g => lights.push([g.x, g.y - 20, 95, 0.9]));
  if (windowsLit()) Z.houses.forEach(h => { if (!h.abandoned && !h.dark) houseWindows(h).forEach(w => lights.push([w.x, w.y + 18, 55, 0.75])); });
  if (Z.lights) Z.lights(lights);
  Z.houses.forEach(h => { if (h.neon) lights.push([(h.x + h.w / 2) * TILE, (h.y + h.h) * TILE - 30, 120, 0.9]); });
  lights.push([player.x, player.y - 25, 70, 0.4]);
  lctx.globalCompositeOperation = 'source-over';
  lctx.clearRect(0, 0, lightCv.width, lightCv.height);
  lctx.fillStyle = `rgba(14,22,62,${0.66 * dk})`; lctx.fillRect(0, 0, lightCv.width, lightCv.height);
  lctx.globalCompositeOperation = 'destination-out';
  for (const [x, y, r, s] of lights) {
    const sx = (x - camX) * k, sy = (y - camY) * k, R = r * k;
    if (sx < -R || sy < -R || sx > lightCv.width + R || sy > lightCv.height + R) continue;
    const g = lctx.createRadialGradient(sx, sy, 0, sx, sy, R);
    g.addColorStop(0, `rgba(0,0,0,${s})`); g.addColorStop(0.55, `rgba(0,0,0,${s * 0.55})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    lctx.fillStyle = g; lctx.beginPath(); lctx.arc(sx, sy, R, 0, Math.PI * 2); lctx.fill();
  }
  ctx.drawImage(lightCv, 0, 0);
  // brillo cálido de farolas y faroles
  ctx.globalCompositeOperation = 'lighter';
  for (const [x, y, r] of lights.slice(0, Z.lamps.length + guards.length)) {
    const sx = (x - camX) * k, sy = (y - camY) * k, R = r * 0.55 * k;
    const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, R);
    g.addColorStop(0, `rgba(255,190,90,${0.22 * dk})`); g.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, R, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
}
function drawBubbles() {
  ctx.font = 'bold 13px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  for (const b of bubbles) {
    const lines = wrapText(b.text, 230);
    const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 20, h = lines.length * 17 + 10;
    const top = b.ent === cat ? 44 : (b.ent === player && player.hidden ? 50 : 100);
    const pop = easeOutBack(clamp((b.max - b.t) / 0.18, 0, 1));
    const x = b.ent.x, y = b.ent.y - top - h;
    ctx.save(); ctx.globalAlpha = Math.min(1, b.t * 3);
    ctx.translate(x, y + h); ctx.scale(pop, pop); ctx.translate(-x, -(y + h));
    rr(ctx, x - w / 2 + 2, y + 3, w, h, 10); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
    rr(ctx, x - w / 2, y, w, h, 10); fs(ctx, '#fffaf0', OUTL, 2);
    ctx.beginPath(); ctx.moveTo(x - 6, y + h - 1); ctx.lineTo(x, y + h + 8); ctx.lineTo(x + 6, y + h - 1); fs(ctx, '#fffaf0', null);
    ctx.strokeStyle = OUTL; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 6, y + h); ctx.lineTo(x, y + h + 8); ctx.lineTo(x + 6, y + h); ctx.stroke();
    ctx.fillStyle = '#3a2414'; lines.forEach((l, i) => ctx.fillText(l, x, y + 19 + i * 17));
    ctx.restore();
  }
}
function wrapText(text, maxW) {
  const words = text.split(' '), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur);
  return lines;
}
function drawGuardMarks() {
  for (const g of guards) {
    if (g.state === 'chase' || g.alert <= 0 || g.emote) continue;
    ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, g.x - 16, g.y - 102, 32, 7, 3.5); ctx.fill();
    ctx.fillStyle = '#f0902a'; rr(ctx, g.x - 16, g.y - 102, 32 * g.alert, 7, 3.5); ctx.fill();
  }
}

function render() {
  if (scene !== 'town') { renderRoom(); return; }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#2b2118'; ctx.fillRect(0, 0, cv.width, cv.height);
  let camX = player.x - vw / 2, camY = player.y - 30 - vh / 2;
  camX = vw >= WW ? (WW - vw) / 2 : clamp(camX, 0, WW - vw);
  camY = vh >= WH ? (WH - vh) / 2 : clamp(camY, 0, WH - vh);
  if (camShake > 0) { camX += (Math.random() - .5) * 10 * camShake; camY += (Math.random() - .5) * 10 * camShake; }
  ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, -camX * dpr * zoom, -camY * dpr * zoom);
  ctx.imageSmoothingEnabled = true;
  const x0 = Math.max(0, Math.floor(camX / TILE) - 2), y0 = Math.max(0, Math.floor(camY / TILE) - 1);
  const x1 = Math.min(COLS - 1, Math.ceil((camX + vw) / TILE) + 1), y1 = Math.min(ROWS - 1, Math.ceil((camY + vh) / TILE) + 3);

  // Suelo (pre-dibujado)
  const sx = Math.max(0, camX), sy = Math.max(0, camY), sw = Math.min(vw, WW - sx), sh = Math.min(vh, WH - sy);
  ctx.drawImage(ground, sx * GS, sy * GS, sw * GS, sh * GS, sx, sy, sw, sh);
  drawWater(x0, x1, y0, y1);
  drawGroundProps();
  for (const g of guards) drawCone(g);

  // Objetos ordenados por profundidad
  const list = [];
  Z.houses.forEach((h, i) => list.push([(h.y + h.h) * TILE, () => drawHouseDyn(h, i)]));
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
    const t = map[ty][tx];
    if (t === TREE) list.push([ty * TILE + 34, () => drawTree(tx, ty)]);
    else if (t === WALL) list.push([ty * TILE + TILE, () => drawWallTile(tx, ty)]);
    else if (t === FURN && Z._fenceSet.has(ty * COLS + tx)) list.push([ty * TILE + 30, () => drawFence(tx, ty)]);
  }
  bushes.forEach(b => list.push([b.y + 14, () => drawBush(b)]));
  if (line) list.push([line.y, drawClothesline]);
  lampPos().forEach(l => list.push([l.y, () => drawLamp(l)]));
  Z.props.forEach(pr => { const p = P(pr.at); list.push([p.y + (pr.dy || 0), () => pr.draw(p, pr)]); });
  Object.entries(Z.exits || {}).forEach(([side, e]) => { if (e.sign) list.push([e.sign[1] * TILE, () => drawSignpost(e, side)]); });
  Z.stalls.forEach(st => { const p = P(Z[st.at]); list.push([p.y + 14, () => drawStall(p, st.col, st.sign, st.kind === 'shop' ? shopkeeper : fruitseller, st.keeper)]); });
  for (const sp of spots) if (sp.tall && SPOT_DRAW[sp.type]) list.push([sp.y, () => SPOT_DRAW[sp.type](sp)]);
  if (ERA.drawExtras) ERA.drawExtras(list);
  if (Z.drawExtras) Z.drawExtras(list);
  villagers.forEach(v => { if (!v.inside) list.push([v.y, () => drawPerson(v, LOOKS[v.look])]); });
  const night = darkness() > 0.3;
  const GL = LOOKS[Z.guardLook || 'guard'];
  guards.forEach(g => list.push([g.y, () => { if (ST.spear) drawSpear(g); drawPerson(g, GL); if (night) drawLantern(g); }]));
  if (elder && !elder.away) list.push([elder.y, () => drawPerson(elder, LOOKS.elder)]);
  znpcs.forEach(n => { if (!n.away) list.push([n.y, () => { drawPerson(n, LOOKS[n.look]); if (n.drawExtra) n.drawExtra(n); }]); });
  if (inTown()) {
    list.push([cat.y, () => drawCat(cat)]);
    if (!watcher.gone && watcher.alpha > 0.01) list.push([watcher.y, () => drawPerson(watcher, LOOKS.hood, watcher.alpha)]);
  }
  if (player.inField) list.push([player.y, drawWheatHide]);
  if (!player.hidden) list.push([player.y, () => { drawPerson(player, playerLook()); if (fishing) drawRod(); if (job.active && job.delivered.length < job.targets.length) (ERA.drawCarry || drawBread)(player); }]);
  list.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn());

  drawParts();
  drawLighting(camX, camY);
  ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, -camX * dpr * zoom, -camY * dpr * zoom);
  drawGuardMarks();
  drawBubbles();

  // Luz cálida y viñeta
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const grd = ctx.createRadialGradient(cv.width / 2, cv.height / 2, Math.min(cv.width, cv.height) * 0.4, cv.width / 2, cv.height / 2, Math.max(cv.width, cv.height) * 0.8);
  grd.addColorStop(0, 'rgba(255,220,150,0)'); grd.addColorStop(1, 'rgba(60,35,15,.35)');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, cv.width, cv.height);
}

// ---------- HUD ----------
let lastHud = '';
function updateHud() {
  const clk = `${darkness() > 0.5 ? '🌙' : '☀️'} ${clockStr()}`;
  const iv = player.inv, invTxt = [iv.apple && `${ERA.collect.emoji}${iv.apple}`, iv.fish && `🐟${iv.fish}`, iv.bigfish && `🐠${iv.bigfish}`, iv.mush && `🍄${iv.mush}`, iv.egg && `🥚${iv.egg}`, iv.berry && `🫐${iv.berry}`, iv.snack && `${ERA.snackEmoji}${iv.snack}`, iv.picnic && `${PICNIC[Math.min(chapter, 2)][0]}${iv.picnic}`, iv.herb && `🌿${iv.herb}`, player.snackT > 0 && ERA.snackEmoji].filter(Boolean).join(' ');
  const trav = canTravel() ? ERAS[chapter + 1].year : '';
  const s = `${player.coins}|${pieces}|${clk}|${day}|${invTxt}|${iv.map}|${trav}`;
  if (s !== lastHud) {
    lastHud = s; $('hCoins').textContent = `🪙 ${player.coins}`; $('hPiece').textContent = `⌚ ${pieces}/${TOTAL_PIECES}`;
    $('hClock').textContent = clk; $('hClock').title = `Día ${day}`;
    $('hInv').textContent = invTxt; $('hInv').style.display = invTxt ? '' : 'none';
    $('btnMap').style.display = iv.map ? '' : 'none';
    $('btnTravel').style.display = trav ? '' : 'none'; $('btnTravel').textContent = `⏩ Viajar a ${trav}`;
  }
  const sf = $('stamFill'); sf.style.width = `${player.stamina * 100}%`; sf.style.background = player.tired ? '#c0392b' : player.stamina < 0.25 ? '#d9822b' : '#6aa84f';
  const it = state === 'play' ? nearestInteractable() : null;
  const pr = $('prompt');
  if (it) { pr.style.display = 'block'; pr.textContent = `${isTouch ? '✋' : 'E'} · ${it.label}`; } else pr.style.display = 'none';
  $('btnAct').classList.toggle('ready', !!it);
}

// ---------- BUCLE PRINCIPAL ----------
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (state === 'play') update(dt); else time += dt;
  tickAnims(dt);
  render();
  updateHud();
  requestAnimationFrame(loop);
}

// Arranque (se llama desde index.html, cuando ya están cargados todos los capítulos)
function boot() {
  ERA.zones = ERA.zones || {};
  applyEraLooks();
  initWorld();
  resize();
  showIntro();
  requestAnimationFrame(loop);
}
