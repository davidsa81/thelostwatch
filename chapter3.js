'use strict';
/* =========================================================
   THE LOST WATCH — Capítulo 3: Villarreloj, 1347
   Una aldea medieval que todavía no tiene reloj. Maese Alonso intenta
   construir el primero en el campanario... y dentro guarda la tercera pieza.
   Zonas: la aldea, el castillo (norte), el Bosque de los Lobos (oeste) y el monasterio (este).
   ========================================================= */

// ---------- INTERIOR: el taller del campanario ----------
const alonso = { x: 0, y: 0, r: 11, dir: Math.PI / 2, step: 0, seed: 16 };
const BELLS = [['r', 'Roja', '#d6453a', 523], ['o', 'Dorada', '#e8b830', 659], ['a', 'Azul', '#3a7fd0', 784], ['v', 'Verde', '#4aa65a', 1047]];
const BELL_CODE = 'roav';
const ROOMS1347 = {
  tower: {
    house: 0, ox: 2, oy: 2, hoursKey: 'alonso', npcKey: 'alonso', npc: alonso, look: 'alonso', counterX: 5,
    grid: [
      '############',
      '#GGG..RRRR.#',
      '#..........#',
      '#BBBB......#',
      '#..........#',
      '#.......XX.#',
      '#..........#',
      '#..........#',
      '#####DD#####',
    ],
    hides: [[1.4, 7.3, 'barrel'], [10.5, 7.3, 'barrel']],
    front: [3, 2.5], back: [2, 2.3], frontTime: [4, 7], backTime: [5, 9], spawn: [6, 7.6], talkAt: [3, 4.05],
    backLines: ['Esta rueda no gira...', 'Hmm, un diente torcido.', 'Tic... ¿tac? ¡Nada!'],
    busy: 'Un momento, mozo, que se me escapa el engranaje.',
    greet: ['Buenas. No toquéis las cuerdas, por vuestra vida.', 'Pasad, pasad. Cuidado con las ruedas.'], greetRude: '¿Y esos ropajes de brujo? ¡Fuera de mi taller!',
    alarm: { rude: '¡Un brujo en el campanario! ¡GUARDIA!', steal: '¡Las manos quietas! ¡GUARDIA!', behind: '¡Ahí detrás no, duende! ¡GUARDIA!' },
    closed: ['El taller del campanario está cerrado. Dentro se oye un clonc... clonc...', 'El campanario está cerrado y a oscuras.'], closing: 'Se acabó por hoy. Fuera, que cierro.',
    diaryIn: ['tower_in', 'He entrado en el taller del campanario: ruedas de madera enormes, cuatro cuerdas con cintas de colores y un señor con lentes que no para de murmurar.'],
    interact: towerInteractables, drawBack: drawTowerBack, drawFurniture: drawTowerFurniture, update: updateTower,
  },
};
ROOM_STYLE.tower = { floor: '#8a7a66', plank: 'rgba(50,40,30,.35)', wall: '#9a948a', stripe: 'rgba(0,0,0,.04)', side: '#5e5448', front: '#6a5e50', glow: [255, 180, 100] };

// ---------- DATOS DE LA ÉPOCA ----------
const ERA1347 = {
  name: 'Villarreloj, 1347', zoneName: 'Aldea de Villarreloj', year: 1347, chapter: 3, pieceBase: 2,
  title: 'Capítulo 3 · Villarreloj, 1347',
  story: 'La segunda pieza te ha lanzado muy atrás:<br>una aldea medieval... sin un solo reloj.',
  arrive: '⏳ <b>Villarreloj, 1347.</b> No hay coches, ni farolas... ¡ni siquiera un reloj!',
  winText: 'La tercera pieza encaja con un <i>clac</i>. Las campanas del pueblo suenan solas y las agujas marcan un año que aún no ha llegado: <b>2089</b>...',
  endText: 'Fin del capítulo 3.<br>Próximamente: <b>Capítulo 4 · 2089</b>, el futuro.',
  price: 99, ascii: MAPS.aldea, seed: 1347, forest: 0.6,
  style: { grass: '#8cc063', lamp: 'torch', basket: 'basket', collect: 'apple', spear: true, antenna: false },
  music: { bpm: 80 },
  start: [8.5, 18.8], jail: [33.5, 27.5],
  houses: [
    { roof: '#7a4a3a', wall: '#c9c2b4', stone: true, steeple: true, noChimney: true },
    { roof: '#c9a24a', wall: '#efe2c4', thatch: true, timber: true, sign: 'TABERNA' },
    { roof: '#d2ad55', wall: '#f1e4c8', thatch: true, timber: true },
    { roof: '#b8923a', wall: '#e8dcc0', thatch: true },
    { roof: '#c9a24a', wall: '#efe2c4', thatch: true, timber: true },
    { roof: '#a0503a', wall: '#f1e4c8', timber: true },
    { roof: '#8a7a5e', thatch: true, abandoned: true },
  ],
  decoTrees: [], bushes: [], hay: [], coins: [], apples: [], lamps: [], trail: [],
  baskets: [[27.5, 20.4], [36.6, 25.6], [21.5, 18.6], [10.5, 25.5]],
  plaza: { x: 26, y: 19, w: 12, h: 8 },
  shopStall: [29, 20.6], buyStall: [35, 20.6],
  clothesline: [6.5, 14.3],
  hollow: [45, 4],
  abandonedDoor: [42.5, 24.3],
  catPath: [[31.5, 23.5], [35.5, 15.2], [44.5, 15.2], [45.5, 8.5], [45.5, 5.6]],
  watcherSpots: [[3.5, 4.5], [34.5, 31.4], [20.5, 6.5]],
  guards: [
    [[2.5, 17], [45.5, 17]],
    [[26.5, 19.5], [37.5, 19.5], [37.5, 26.5], [26.5, 26.5]],
    [[23.5, 3.5], [23.5, 15], [36.5, 15]],
  ],
  exits: {
    W: { to: 'lobos', at: [46.3, 16.9], sign: [1.6, 15.3] },
    E: { to: 'monasterio', at: [1.6, 16.9], sign: [46.4, 15.3] },
    N: { to: 'castillo', at: [23.9, 32.3], sign: [21.5, 3.6] },
  },
  npcs: [{ id: 'juglar', at: [31.5, 24.6], look: 'juglar', hours: [19, 24], face: Math.PI / 2, talk: talkJuglar, seed: 17, drawExtra: drawLute }],
  spots: [{ type: 'stone', at: [30.5, 31.5], fn: readStone1347 }],
  hours: { alonso: [7, 20], market: [8, 20] },
  deliveries: [],
  shop: [
    { id: 'rod', name: '🎣 Caña de pescar', price: 4, desc: 'En el río pican truchas.' },
    { id: 'basket', name: '🧺 Cesta de mimbre', price: 3, desc: 'Para cargar más cosas.' },
    { id: 'map', name: '🗺️ Mapa de la comarca', price: 3, desc: 'Dibujado a mano por un monje.' },
    { id: 'snack', name: '🍞 Hogaza de pan', price: 2, desc: 'Para correr un buen rato.', use: true },
    { id: 'suit', name: '🧥 Capa de terciopelo', price: 8, desc: 'Pareceréis el hijo de un conde.' },
  ],
  sell: { apple: 1, fish: 1, bigfish: 3, mush: 2 },
  stalls: [{ at: 'shopStall', col: '#8a5a2a', sign: 'BUHONERO', keeper: 'shopkeeper', kind: 'shop' },
           { at: 'buyStall', col: '#6a8a3a', sign: 'MERCADO', keeper: 'fruitseller', kind: 'buy' }],
  mapIcons: ['🧺', '🍎'],
  collect: { emoji: '🍎', full: 'No me caben más manzanas en los bolsillos.', fullBag: 'La cesta está llena.' },
  snackEmoji: '🍞',
  shopInfo: { title: '🧺 Buhonero', greet: '«¡Cintas, cuchillos, hogazas! ¿Qué buscáis, mozo?»', place: 'el puesto del buhonero',
    rude: '¡Fuera, fuera! ¡Con esas ropas de brujo no os vendo nada!',
    msgs: { snack: '🍞 ¡Pan recién hecho! Energía para correr un buen rato.', rod: '🎣 «Las truchas pican al alba.»', basket: '🧺 «Mimbre del bueno.»',
      suit: '🧥 «¡Parecéis el hijo de un conde! Ningún soldado os molestará.»' } },
  sellerInfo: { rude: '¡Atrás, criatura extraña!',
    idle: ['Compro manzanas, setas y pescado. ¡Lo que traigáis!', 'En el Bosque de los Lobos hay setas... si os atrevéis a entrar.', 'Del río salen truchas gordas, mozo.'],
    diary: 'La mujer del mercado compra manzanas, setas y pescado.' },
  job: { label: 'Entregar', thanks: ['¡Gracias!'], last: '¡Listo!', until: 19, expire: '' },
  clothes: [['#f1e4c8', 's'], ['#8a5a3a', 'v'], ['#6a8a4a', 'c'], ['#c0504d', 't']],
  villagers: [
    { home: 2, c: '#a0804a', h: '#6a3a1a', p: '#5a4a3a', dress: true, bun: true, rumor: 'Dicen que el forastero de la choza fabrica cajas que hacen tic-tac. ¡Cosa de brujos!' },
    { home: 3, c: '#6a8a4a', h: '#2a1d14', p: '#4a3b2c', k: '#5a4632', rumor: 'Maese Alonso lleva años con su reloj del campanario. Nunca lo termina.' },
    { home: 4, c: '#c0504d', h: '#e8c45a', p: '#6a4a3a', dress: true, pony: true, rumor: 'Por las noches, en el castillo, se oye a un preso hablar de «trenes» y «teléfonos». Pobre loco.' },
    { home: 5, c: '#7a6a9a', h: '#8a8a8a', p: '#3a3a4a', glasses: true, rumor: 'Los soldados jamás miran dentro de los arbustos. Ni de día ni de noche.' },
  ],
  looks: {
    guard: { skin: '#e8b98f', hair: '#3a2a1a', top: '#8a2a2a', acc: '#e8c45a', pants: '#4a4a52', shoes: '#2a2a2a', hat: 'helmet', hatCol: '#9aa0a8', uniform: true, mustache: true },
    disguised: { skin: '#f2c7a0', hair: '#5a3420', top: '#9a7a52', acc: '#d8c8a0', pants: '#6a5a44', shoes: '#5a3a22', hat: 'cap', hatCol: '#7a5a3a', vest: true },
    suit: { skin: '#f2c7a0', hair: '#5a3420', top: '#3a2a6a', acc: '#e8c45a', pants: '#2a2a3a', shoes: '#3a2a1a', vest: true, hat: 'cap', hatCol: '#5a2a6a' },
    shopkeeper: { skin: '#e2b088', hair: '#4a3020', top: '#8a5a2a', acc: '#efe6d0', pants: '#4a3a2a', shoes: '#3a2a1a', hat: 'cap', hatCol: '#5a3a22', mustache: true },
    fruitseller: { skin: '#d9a77c', hair: '#2a1d14', top: '#6a8a3a', acc: '#efe6d0', pants: '#3a2f2a', shoes: '#3a2a1a', apron: true, dress: true, bun: true },
    alonso: { skin: '#e2b088', hair: '#9a9a9a', top: '#6a4a2a', acc: '#d8c8a0', pants: '#4a3b2c', shoes: '#3a2a1a', apron: true, bald: true, glasses: true, mustache: true },
    bermudo: { skin: '#d9a77c', hair: '#2a1d14', top: '#5a4a3a', acc: '#2a2a2a', pants: '#3a2f2a', shoes: '#2a1a10', apron: true, mustache: true, bald: true },
    mauro: { skin: '#c99a72', hair: '#1a1a1a', top: '#4a4a4a', acc: '#2a2a2a', pants: '#3a3a3a', shoes: '#2a2a2a', hat: 'cap', hatCol: '#3a3a3a', mustache: true },
    anselmo: { skin: '#f0c39a', hair: '#8a6a4a', top: '#7a5a3a', acc: '#d8c8a0', pants: '#7a5a3a', shoes: '#4a3020', dress: true, bald: true },
    lucas: { skin: '#e2b088', hair: '#3a2a1a', top: '#6a5040', acc: '#d8c8a0', pants: '#6a5040', shoes: '#4a3020', dress: true, bald: true, glasses: true },
    juglar: { skin: '#f2c7a0', hair: '#c0602a', top: '#c0392b', acc: '#e8c45a', pants: '#2f6fa0', shoes: '#6a3a22', hat: 'cap', hatCol: '#2f8f4f' },
    hunter: { skin: '#e8b98f', hair: '#3a2a1a', top: '#4a5a2a', acc: '#8a6a3a', pants: '#3a3a2a', shoes: '#2a1a10', hat: 'cap', hatCol: '#3a4a1a', mustache: true },
  },
  keyHay: -1,
  doorFn: tryDoor1347,
  secretsTotal: 11,
  texts: {
    start: 'El reloj me ha lanzado muy atrás... No hay coches ni farolas. Huele a leña y a caballo. ¿Dónde... cuándo estoy?',
    night: 'Ha anochecido. Los soldados hacen la ronda con antorchas.',
    bottle: ['🏺 Has pescado un frasco de barro sellado. Dentro, un pergamino con la letra de A.V.:<br><i>«Las campanas guardan lo que el tiempo pierde.»</i>',
      'He pescado un frasco con un pergamino de A.V.: «Las campanas guardan lo que el tiempo pierde.»'],
    hollow: ['🌳 El árbol hueco... aquí todavía es joven. Dentro, una bolsita de cuero con 4 monedas y una nota:<br><i>«Este árbol me ha acompañado siempre.» — A.V.</i>',
      'El gato negro me llevó al árbol hueco, aquí todavía joven. Nota de A.V.: «Este árbol me ha acompañado siempre».'],
    watcher: ['✉️ La figura encapuchada ha dejado otra nota:<br><i>«Aquí empezó todo. Si te llevas la tercera pieza, ya no podré volver.»</i>',
      'Nota de la figura encapuchada: «Aquí empezó todo. Si te llevas la tercera pieza, ya no podré volver.» ¿Volver adónde?'],
    stolen: 'He sacado la pieza del mecanismo del campanario y he salido sin que me pillen. ¡Ya van tres!',
    caughtPiece: 'Me pillaron con la pieza del campanario. Maese Alonso la ha vuelto a encajar en su reloj.',
  },
  rooms: ROOMS1347,
  init: initChapter3,
  update: updateChapter3,
  drawExtras: drawChapter3Extras,
};
ERAS.push(ERA1347);

// ---------- LÓGICA GENERAL ----------
function initChapter3() { flags.bellH = Math.floor(hour); }
function bellSound(i, vol = 0.05, t0 = 0) {
  if (!actx) return;
  const t = actx.currentTime + t0, f = BELLS[i][3] / 2;
  tone(f, t, 2.2, { type: 'sine', vol }); tone(f * 2.76, t, 1.2, { type: 'sine', vol: vol * 0.35 }); tone(f * 5.4, t, 0.5, { type: 'sine', vol: vol * 0.15 });
}
function updateChapter3(dt) {
  // a mediodía y al atardecer, el sacristán toca las campanas
  const h = Math.floor(hour);
  if (h !== flags.bellH) {
    flags.bellH = h;
    if (h === 12 || h === 19) { const v = inTown() ? 0.05 : 0.015; for (let k = 0; k < 4; k++) bellSound(k % 2 ? 1 : 0, v, k * 0.9); }
  }
}
function drawChapter3Extras(list) {
  if (flags.coal && !player.hidden && scene === 'town') list.push([player.y + 1, () => drawCoalSack(player)]);
}
function readStone1347() {
  sfx('note'); emote(player, '!');
  toast('🪨 Una piedra junto al río. Alguien ha empezado a grabar: <b>«A.V. — 13..»</b>. A su lado hay un cincel todavía caliente... ¡Quien la graba acaba de irse!', 7000);
  addDiary('stone', 'La piedra del río: alguien está grabando «A.V. — 13..» ahora mismo. Esta es la piedra que vi en 1920 y en 1955... recién hecha.');
  addSecret('stone');
}
function tryDoor1347() {
  sfx('no'); say(player, 'Cerrada. Por una rendija se ve una mesa llena de engranajes de madera.', 3);
  addDiary('door1347', 'La choza del forastero, junto al río, está cerrada. Dentro hay engranajes de madera y el dibujo de... ¿un tren?');
}
function talkJuglar(n) {
  n.hop = 0.35; n.dir = angleTo(n, player);
  if (!player.disguised) { say(n, '¡Ja! ¡Qué disfraz tan gracioso! ¿Sois cómico también?', 3); return; }
  say(n, '♪ Rojo es el alba, de oro el mediodía, azul cae la tarde y verde la noche fría... ♪', 6);
  const notes = ['🔴', '🟡', '🔵', '🟢'];
  BELLS.forEach((b, i) => { bellSound(i, 0.035, 3 + i * 0.8); setTimeout(() => { if (scene === 'town' && zn('juglar') === n) say(n, '🎵 ' + notes.slice(0, i + 1).join(' '), 2.5); }, 3000 + i * 800); });
  if (!secrets.has('song')) {
    addDiary('song', 'El juglar de la plaza canta la «balada del relojero»: «Rojo es el alba, de oro el mediodía, azul cae la tarde y verde la noche fría». Cuatro colores en orden.');
    addSecret('song');
  }
}
function drawLute(n) {
  const fx = Math.cos(n.dir) >= 0 ? 1 : -1, x = n.x + fx * 8, y = n.y - 20;
  ell(ctx, x, y, 8, 6, fx * 0.6); fs(ctx, '#c08f55', OUTL, 1.4); circ(ctx, x, y, 2); ctx.fillStyle = '#3a2414'; ctx.fill();
  ctx.strokeStyle = '#7a5232'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + fx * 14, y - 12); ctx.stroke();
}
function drawCoalSack(p) {
  const fx = Math.cos(p.dir) >= 0 ? -1 : 1, x = p.x + fx * 13, y = p.y - 22;
  ell(ctx, x, y, 9, 11); fs(ctx, '#3a3a3a', OUTL, 1.6);
  ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 5, y - 9); ctx.lineTo(x + 5, y - 9); ctx.stroke();
}

// ---------- EL CAMPANARIO ----------
function towerInteractables() {
  const list = [], t = R(...room.talkAt);
  list.push({ ...t, label: 'Hablar', fn: () => { if (npcAI.mode === 'back') { say(alonso, room.busy, 2); return; } talkAlonso(); } });
  list.push({ ...R(7.5, 2.3), label: 'Campanas', fn: openBells });
  list.push({ ...R(10.4, 2.1), label: 'Examinar', fn: lookDrawing });
  list.push({ ...R(9, 6.3), label: 'Examinar', fn: openChest });
  return list;
}
function talkAlonso() {
  const a = alonso; a.hop = 0.35; a.dir = angleTo(a, player);
  if (flags.stoleDone) { emote(a, '!'); say(a, '¡Algún bribón me ha destripado el mecanismo! Como lo pille...', 3); return; }
  if (flags.alonsoGift) { say(a, '¡Tic, tac! ¡Mi reloj anda! Gracias, mozo.', 3); return; }
  if (!player.disguised) { sfx('no'); say(a, 'Con esos ropajes no os quiero en mi taller.', 3); return; }
  if (!flags.alonsoMet) {
    flags.alonsoMet = true;
    say(a, 'Soy Maese Alonso. Construyo el primer reloj de Villarreloj... si es que lo termino algún día.', 5);
    addDiary('alonso', 'En el campanario trabaja Maese Alonso, que intenta construir el primer reloj del pueblo. ¡En 1347 aún no hay ninguno!');
    return;
  }
  if (secrets.has('drawing') && !flags.alonsoAV) {
    flags.alonsoAV = true; emote(a, '…');
    say(a, '¿El dibujo? Me lo hizo el viajero, Adrián. Decía venir de muy lejos... o de muy adelante. Ahora está preso en el castillo, por brujo.', 6);
    addDiary('alonso_av', 'Maese Alonso dice que el dibujo se lo hizo «el viajero Adrián»... que ahora está preso en el castillo, acusado de brujería.');
    return;
  }
  if (flags.alonsoAsk && flags.gotIron && flags.gotWax && flags.pfPlano) { alonsoGift(); return; }
  if (flags.alonsoAsk) {
    const left = [!flags.gotIron && 'hierro dulce de la forja del castillo', !flags.gotWax && 'cera de las abejas del monasterio', !flags.pfPlano && 'el plano de la última rueda, que solo conoce el preso Adrián'].filter(Boolean);
    say(a, `Aún me falta ${left.join('; ')}. ¡Sin eso no hay tic-tac!`, 4); return;
  }
  flags.alonsoAsk = true;
  say(a, 'Si queréis ayudarme, me faltan tres cosas: hierro dulce de la forja del castillo, cera de las abejas del monasterio y el plano de la última rueda. Ese solo lo conoce Adrián, el viajero que está preso en el castillo.', 7);
  addDiary('alonso_ask', 'Maese Alonso necesita tres cosas para acabar su reloj: hierro dulce de la forja del castillo, cera del monasterio y el plano de la última rueda, que solo conoce el preso Adrián.');
}
// Ruta honrada: con el reloj terminado, Alonso te da la pieza
function alonsoGift() {
  if (flags.alonsoGift) return;
  flags.alonsoGift = true; flags.gotIron = flags.gotWax = false; emote(alonso, '!');
  say(alonso, '¡Hierro y cera! Ahora la rueda girará... Y esto: el viajero me dejó una pieza dorada y dijo que un gnomo de gorro verde vendría a por ella. Sois vos, ¿verdad? Tomad.', 7);
  setTimeout(() => {
    if (chapter !== 2 || bought) return;   // te la da aunque ya hayas salido de la sala
    pieces = 3; bought = true; sfx('win'); player.hop = 0.35; sparkles(player.x, player.y - 50, 12);
    for (let k = 0; k < 4; k++) bellSound(k, 0.05, k * 0.5);
    addDiary('piece3', '¡La tercera pieza! Maese Alonso ha terminado su reloj y me la ha dado. «El viajero dijo que vendría un gnomo», ha dicho.');
    setTimeout(showWin, 1600);
  }, 4200);
}
function lookDrawing() {
  sfx('note'); emote(player, '!');
  toast('📜 Clavado en la pared, un dibujo a carboncillo: un reloj de bolsillo abierto con <b>cinco huecos</b>. Debajo: <i>«Lo que me enseñó el viajero. Algún día haré uno así.»</i>', 7500);
  addDiary('drawing', 'En el campanario hay un dibujo de un reloj de bolsillo con cinco huecos, «lo que me enseñó el viajero». Es MI reloj.');
  addSecret('drawing');
}
function openChest() {
  player.stealT = 1.2; player.reach = 0.5; sfx('door');
  toast('📦 En el arcón de Maese Alonso hay un pergamino:<br><i>«El viajero A.V. me confió esta pieza dorada. Dijo que solo saldría del mecanismo cuando sonaran <b>los cuatro colores en su orden</b>.»</i>', 8000);
  addDiary('chest', 'Pergamino del arcón: la pieza dorada solo sale del mecanismo del campanario «cuando suenen los cuatro colores en su orden».');
}
// Las cuatro cuerdas de las campanas
let bellSeq = '';
function openBells() {
  if (pieces >= 3) { say(player, 'Mejor no tocar más las campanas.', 2); return; }
  player.stealT = 1.4; player.reach = 0.4;
  state = 'shop'; setDuck(0.5); bellSeq = '';
  renderBells();
}
function renderBells(msg = '') {
  const dots = BELLS.map((_, i) => { const c = bellSeq[i], b = BELLS.find(b => b[0] === c); return `<span style="color:${b ? b[2] : '#aaa'}">${b ? '●' : '○'}</span>`; }).join(' ');
  showScreen(`<h2>🔔 Las cuerdas del campanario</h2>
    <p class="savedinfo">Cuatro cuerdas con cintas de colores. Cada una toca una campana.</p>
    <div class="jbdisp">${dots}</div>
    <div class="jbkeys bellkeys">${BELLS.map(([k, n, c]) => `<button data-b="${k}" style="--c:${c}">🔔 ${n}</button>`).join('')}</div>
    <p class="shopmsg">${msg}</p>
    <button id="shopClose" class="secondary">Soltar las cuerdas</button>`);
  document.querySelectorAll('[data-b]').forEach(b => b.onclick = () => pullRope(b.dataset.b));
  $('shopClose').onclick = closeShop;
}
function pullRope(k) {
  if (state !== 'shop') return;
  const i = BELLS.findIndex(b => b[0] === k); bellSound(i, 0.06); camShake = 0.12;
  bellSeq += k;
  if (bellSeq.length < 4) { renderBells(); return; }
  if (bellSeq === BELL_CODE) { closeShop(); bellsOpen(); return; }
  bellSeq = '';
  renderBells('Las campanas suenan... pero no pasa nada.');
}
function bellsOpen() {
  const gp = R(2, 0.6);
  camShake = 0.4; player.stealT = 2.4; player.reach = 0.6;
  if (actx) { const t = actx.currentTime; for (let k = 0; k < 8; k++) tone(300 + Math.random() * 500, t + 0.6 + k * 0.07, 0.15, { type: 'square', vol: 0.02, slide: 0.6 }); }
  sparkles(gp.x, gp.y, 14); puff(gp.x, gp.y + 10, 8, '#e8dcc0');
  callGuard();
  setTimeout(() => {
    if (!room) return;
    flags.stolePiece = true; pieces = 3; bought = true;
    sfx('coin'); sparkles(player.x, player.y - 50, 10); player.hop = 0.35;
    say(player, '¡Las ruedas se han abierto y ha caído una pieza dorada! Ahora... ¡a correr!', 3);
    addDiary('bells_open', 'Toqué las campanas en el orden de los colores (roja, dorada, azul, verde): el mecanismo se abrió y soltó la pieza. ¡El ruido ha alertado a todo el pueblo!');
  }, 900);
}
function updateTower(dt) {
  if (npcAI.mode === 'back' && dist(alonso, R(...room.back)) < 6 && Math.random() < dt * 2) { const g = R(2, 1); emit('dust', g.x + (Math.random() - .5) * 40, g.y - 20, { vx: 0, vy: -10, life: 0.8, size: 3 }); }
}
// --- dibujo del taller ---
function gear(x, y, r, teeth, a, col) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) { const rr2 = i % 2 ? r : r + 5, an = i / (teeth * 2) * Math.PI * 2; ctx.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); }
  ctx.closePath(); fs(ctx, col, OUTL, 1.8);
  circ(ctx, 0, 0, r * 0.55); ctx.fillStyle = shade(col, -0.2); ctx.fill();
  for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); rr(ctx, -2, 0, 4, r * 0.9, 1); ctx.fillStyle = shade(col, 0.1); ctx.fill(); }
  circ(ctx, 0, 0, 4); fs(ctx, '#3a2a1a', null);
  ctx.restore();
}
function drawTowerBack(wallTop) {
  // piedras de la pared
  const rx = R(0, 0).x, rw = 12 * TILE;
  ctx.strokeStyle = 'rgba(60,52,44,.25)'; ctx.lineWidth = 1.2;
  for (let y = wallTop + 14, i = 0; y < R(0, 1).y; y += 14, i++) { ctx.beginPath(); ctx.moveTo(rx, y); ctx.lineTo(rx + rw, y); ctx.stroke(); for (let x = rx + (i % 2) * 15; x < rx + rw; x += 30) { ctx.beginPath(); ctx.moveTo(x, y - 14); ctx.lineTo(x, y); ctx.stroke(); } }
  // ventana en arco con cielo
  const wx = R(5.5, 0).x, wy = wallTop + 16, sky = darkness() > 0.5 ? '#2a3a6a' : '#9fd3ec';
  ctx.beginPath(); ctx.moveTo(wx - 16, wy + 52); ctx.lineTo(wx - 16, wy + 16); ctx.arc(wx, wy + 16, 16, Math.PI, 0); ctx.lineTo(wx + 16, wy + 52); ctx.closePath(); fs(ctx, sky, OUTL, 2.2);
  // el mecanismo: ruedas de madera (giran cuando Alonso trabaja)
  const g0 = R(1, 1), spin = npcAI && npcAI.mode === 'back' ? time * 0.6 : 0.2;
  gear(g0.x + 30, g0.y - 34, 30, 12, spin, '#b07a48');
  gear(g0.x + 84, g0.y - 50, 20, 9, -spin * 1.5 + 0.3, '#c08f55');
  gear(g0.x + 92, g0.y - 6, 14, 7, spin * 2, '#a06a3a');
  if (pieces < 3) { const p = Math.sin(time * 3) * 0.3 + 0.7; circ(ctx, g0.x + 30, g0.y - 34, 7); fs(ctx, `rgba(242,200,70,${p})`, OUTL, 1.4); }
  // cuerdas de las campanas con cintas de colores
  BELLS.forEach(([, , c], i) => {
    const x = R(6.4 + i * 0.75, 0).x, sw = Math.sin(time * 1.5 + i) * 2;
    ctx.strokeStyle = '#d8c8a0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, wallTop - 4); ctx.quadraticCurveTo(x + sw, R(0, 1).y - 20, x + sw, R(0, 1.6).y); ctx.stroke();
    rr(ctx, x + sw - 4, R(0, 1.2).y, 8, 12, 3); fs(ctx, c, OUTL, 1.2);
  });
  // el dibujo del viajero
  const d = R(10.4, 0);
  rr(ctx, d.x - 18, wallTop + 30, 36, 40, 2); fs(ctx, '#efe2c4', OUTL, 1.6);
  circ(ctx, d.x, wallTop + 50, 11); ctx.strokeStyle = '#4a3a2a'; ctx.lineWidth = 1.4; ctx.stroke();
  for (let k = 0; k < 5; k++) { const an = k / 5 * Math.PI * 2 - Math.PI / 2; circ(ctx, d.x + Math.cos(an) * 6, wallTop + 50 + Math.sin(an) * 6, 1.8); ctx.stroke(); }
  return { x: wx, y: wy + 40 };
}
function drawTowerFurniture(list) {
  const b = R(1, 3);
  list.push([b.y + TILE, () => {
    rr(ctx, b.x + 2, b.y - 6, 4 * TILE - 4, TILE, 4); fs(ctx, '#8a5a32', OUTL, 2.2);
    rr(ctx, b.x + 2, b.y - 6, 4 * TILE - 4, 9, 3); fs(ctx, '#a8733f', OUTL, 1.6);
    rr(ctx, b.x + 16, b.y - 14, 22, 6, 2); fs(ctx, '#8d8f99', OUTL, 1.2);
    gear(b.x + 70, b.y - 10, 8, 6, 0.3, '#c08f55'); gear(b.x + 104, b.y - 8, 6, 5, 0, '#a06a3a');
    ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(b.x + 130, b.y - 6); ctx.lineTo(b.x + 140, b.y - 18); ctx.stroke();
  }]);
  const c = R(8, 5);
  list.push([c.y + TILE, () => {
    rr(ctx, c.x + 4, c.y - 4, 2 * TILE - 8, TILE - 4, 5); fs(ctx, '#7a4a2a', OUTL, 2);
    rr(ctx, c.x + 2, c.y - 10, 2 * TILE - 4, 12, 5); fs(ctx, '#8a5a32', OUTL, 1.8);
    [c.x + 14, c.x + 2 * TILE - 18].forEach(x => { ctx.fillStyle = '#4a4a52'; ctx.fillRect(x, c.y - 10, 4, TILE - 6); });
    rr(ctx, c.x + TILE - 5, c.y + 2, 10, 9, 2); fs(ctx, '#d9b44a', OUTL, 1.2);
  }]);
}
HIDE_DRAW.barrel = h => {
  const w = Math.sin(h.wob * 30) * h.wob * 4;
  ell(ctx, h.x + 2, h.y + 4, 18, 5); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill();
  ctx.save(); ctx.translate(h.x, h.y); ctx.rotate(w * 0.02);
  rr(ctx, -16, -40, 32, 42, 12); fs(ctx, '#9a6a3a', OUTL, 2);
  ctx.fillStyle = '#4a4a52'; ctx.fillRect(-16, -32, 32, 4); ctx.fillRect(-16, -8, 32, 4);
  ell(ctx, 0, -40, 15, 5); fs(ctx, '#b07a48', OUTL, 1.6);
  ctx.restore();
};

/* ---------------- CASTILLO ---------------- */
const CASTILLO = {
  zoneName: 'Castillo de Villarreloj', ascii: MAPS.castillo, seed: 13, forest: 0.6,
  diary: 'Al norte de la aldea se alza el castillo: murallas de piedra, un foso y soldados por todas partes.',
  start: [23.9, 32.3],
  exits: { S: { to: 'town', at: [23.9, 1.6], sign: [21.5, 32.4] } },
  houses: [
    { roof: '#5a5a68', wall: '#c9c2b4', stone: true, noChimney: true, sign: 'TORRE' },
    { roof: '#5a4a3a', wall: '#b8b2a6', stone: true, sign: 'HERRERÍA' },
    { roof: '#c9a24a', wall: '#e8dcc0', thatch: true, timber: true, sign: 'CUADRAS' },
  ],
  guards: [
    [[21.5, 18.5], [26.5, 18.5]],
    [[12.5, 19.5], [35.5, 19.5], [35.5, 12], [29.5, 11.5], [17.5, 11.5], [12.5, 11.5]],
    [[15.5, 6.5], [33.5, 6.5]],
  ],
  npcs: [{ id: 'bermudo', at: [32.5, 18.4], look: 'bermudo', hours: [7, 19], face: Math.PI / 2, talk: talkBermudo, seed: 18 }],
  blocks: [[34, 18], [15, 8]],
  props: [
    { at: [34.5, 18.9], draw: drawAnvil },
    { at: [15.5, 8.9], draw: drawDummy },
    { at: [20.5, 11.05], draw: drawGrate },
    { at: [26.5, 11.05], draw: drawBanner },
  ],
  spots: [
    { type: 'prisoner', at: [20.5, 11.7], fn: () => talkPrisoner(), label: 'Escuchar' },
    { type: 'shield', at: [26.5, 11.7], fn: lookShield },
  ],
  mapIcons: [[[32.5, 12.5], '⚒️']],
  lights(L) { if (inHours([7, 19]) || darkness() > 0.3) L.push([32.5 * TILE, 17 * TILE, 120, 1]); },
};
function talkBermudo(n) {
  n.hop = 0.35; n.dir = angleTo(n, player);
  if (!player.disguised) { say(n, '¡Largo de mi forja, extranjero!', 2.5); return; }
  if (!flags.bermudoMet) { flags.bermudoMet = true; say(n, 'Bermudo, herrero del señor. Si buscáis espadas, no es mi día.', 3.5); addDiary('bermudo', 'En el castillo trabaja Bermudo, el herrero.'); return; }
  if (flags.alonsoAsk && !flags.gotIron && !flags.alonsoGift) {
    if (flags.coal) {
      flags.coal = false; flags.gotIron = true; sfx('win'); sparkles(n.x, n.y - 30, 8);
      say(n, '¡Carbón del bueno! Tomad: una barra de hierro dulce para el viejo Alonso. Que termine ya ese cacharro.', 5);
      addDiary('iron', 'Bermudo me ha dado hierro dulce a cambio del carbón de Mauro. ¡Ya lo tengo para Maese Alonso!');
      saveGame(); return;
    }
    say(n, '¿Hierro dulce para Alonso? Sin carbón no hay fuego. Mauro, el carbonero del Bosque de los Lobos, tiene sacos.', 5);
    addDiary('iron_need', 'Bermudo necesita carbón para forjar el hierro de Alonso. Lo tiene Mauro, el carbonero del Bosque de los Lobos.');
    return;
  }
  say(n, pick(['El preso de la mazmorra habla de máquinas que vuelan. Pobre diablo.', 'Clang, clang... ¡este martillo pesa más que yo!', 'El señor del castillo tiene un escudo muy raro. Ya lo veréis.']), 4);
}
function talkPrisoner() {
  if (!isNight()) { sfx('rustle'); say(player, 'Una reja a ras de suelo. Abajo está oscuro... y alguien ronca.', 2.6); return; }
  sfx('note'); emote(player, '!');
  toast('🕳️ Por la reja asoma una voz:<br><i>«¿Hay alguien? Me llamo Adrián. No soy de aquí... ni de ahora. Me encerraron por llevar un reloj que hacía tic-tac sin péndulo. Si ves a un gnomo con un reloj de bolsillo, dile que la tercera pieza está en el campanario... y que <b>no se fíe del encapuchado</b>.»</i>', 11000);
  addDiary('prisoner', '¡Adrián Valverde está preso en el castillo, en 1347! Dice que la tercera pieza está en el campanario y que no me fíe del encapuchado.');
  addSecret('prisoner');
}
function lookShield() {
  sfx('note'); emote(player, '?');
  toast('🛡️ El estandarte del señor del castillo: sobre fondo azul, <b>un reloj de bolsillo dorado</b> rodeado de cinco estrellas.<br>¿Un reloj de bolsillo... en 1347?', 7000);
  addDiary('shield', 'El escudo del castillo es un reloj de bolsillo dorado con cinco estrellas. En 1347 todavía no existen los relojes de bolsillo...');
  addSecret('shield');
}
function drawAnvil(p) {
  ell(ctx, p.x + 2, p.y + 2, 18, 5); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill();
  rr(ctx, p.x - 8, p.y - 18, 16, 20, 2); fs(ctx, '#6a4a2a', OUTL, 1.6);
  ctx.beginPath(); ctx.moveTo(p.x - 20, p.y - 28); ctx.lineTo(p.x + 14, p.y - 28); ctx.quadraticCurveTo(p.x + 24, p.y - 26, p.x + 16, p.y - 20); ctx.lineTo(p.x - 14, p.y - 20); ctx.closePath(); fs(ctx, '#4a4a52', OUTL, 1.8);
  if (inHours([7, 19]) && Math.random() < 0.04) emit('spark', p.x, p.y - 30, { vx: (Math.random() - .5) * 80, vy: -60, life: 0.4, size: 3 });
}
function drawDummy(p) {
  ell(ctx, p.x + 2, p.y + 2, 12, 4); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  rr(ctx, p.x - 2.5, p.y - 50, 5, 52, 2); fs(ctx, '#7a5232');
  rr(ctx, p.x - 20, p.y - 40, 40, 5, 2); fs(ctx, '#7a5232');
  rr(ctx, p.x - 12, p.y - 44, 24, 26, 8); fs(ctx, '#d8c08a', OUTL, 1.6);
  circ(ctx, p.x, p.y - 54, 9); fs(ctx, '#d8c08a', OUTL, 1.6);
  ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 2; circ(ctx, p.x, p.y - 32, 5); ctx.stroke();
}
function drawGrate(p) {
  rr(ctx, p.x - 16, p.y - 14, 32, 14, 2); fs(ctx, '#1a1614', OUTL, 1.6);
  ctx.strokeStyle = '#6a6a72'; ctx.lineWidth = 2.4; for (let k = -12; k <= 12; k += 6) { ctx.beginPath(); ctx.moveTo(p.x + k, p.y - 14); ctx.lineTo(p.x + k, p.y); ctx.stroke(); }
  if (isNight() && Math.sin(time * 1.3) > 0.4) { circ(ctx, p.x - 3, p.y - 7, 1.3); circ(ctx, p.x + 3, p.y - 7, 1.3); ctx.fillStyle = '#fff3c0'; ctx.fill(); }
}
function drawBanner(p) {
  const w = Math.sin(time * 2) * 2;
  rr(ctx, p.x - 18, p.y - 62, 36, 4, 2); fs(ctx, '#6a4426');
  ctx.beginPath(); ctx.moveTo(p.x - 15, p.y - 58); ctx.lineTo(p.x + 15, p.y - 58); ctx.lineTo(p.x + 15 + w, p.y - 18); ctx.lineTo(p.x + w, p.y - 26); ctx.lineTo(p.x - 15 + w, p.y - 18); ctx.closePath(); fs(ctx, '#2f5aa0', OUTL, 1.6);
  circ(ctx, p.x + w / 2, p.y - 42, 7); fs(ctx, '#e8c45a', OUTL, 1.2);
  for (let k = 0; k < 5; k++) { const an = k / 5 * Math.PI * 2 - Math.PI / 2; circ(ctx, p.x + w / 2 + Math.cos(an) * 11, p.y - 42 + Math.sin(an) * 11, 1.4); ctx.fillStyle = '#fff3c0'; ctx.fill(); }
}

/* ---------------- BOSQUE DE LOS LOBOS ---------------- */
const WOLF_EYES = [[6, 14], [17, 22], [33, 9], [42, 21], [28, 27], [9, 19]];
const LOBOS = {
  zoneName: 'Bosque de los Lobos', ascii: MAPS.lobos, seed: 29, forest: 0.6, trailAlpha: 0.5, grass: '#74ad58',
  diary: 'Al oeste, el Bosque de los Lobos: oscuro, frondoso y, por la noche, lleno de aullidos.',
  start: [46.3, 16.9],
  exits: { E: { to: 'town', at: [1.6, 16.9], sign: [45.6, 15.2] } },
  houses: [{ roof: '#7a6a4a', wall: '#8a6a4a', planks: true, thatch: true }],
  collect: { kind: 'mush', inv: 'mush', emoji: '🍄', color: '#efe4d2', full: 'No me caben más setas en los bolsillos.', fullBag: 'La cesta está llena de setas.',
    diary: 'En el Bosque de los Lobos crecen setas. Mauro el carbonero y la mujer del mercado las quieren.' },
  guardLook: 'hunter',
  guards: [[[44.5, 17], [33, 17], [26, 19], [20, 16], [14.5, 16], [14.5, 12], [14.5, 16], [20, 16], [26, 19], [33, 17]]],
  npcs: [{ id: 'mauro', at: [27.5, 15.2], look: 'mauro', hours: [6, 21], face: Math.PI / 2, talk: talkMauro, seed: 19 }],
  blocks: [[29, 17], [8, 5, 4, 2], [10, 25]],
  props: [
    { at: [29.5, 17.9], draw: drawKiln },
    { at: [10, 6.95], draw: drawCave },
    { at: [10.5, 25.9], draw: drawShrine },
  ],
  spots: [
    { type: 'cave', at: [9.5, 8.1], fn: lookCave },
    { type: 'shrine', at: [10.5, 26.7], fn: lookShrine },
  ],
  lights(L) { L.push([29.5 * TILE, 17 * TILE, 110, 0.9]); },
  update(dt) {
    if (darkness() > 0.6 && actx && Math.random() < dt * 0.04) { const t = actx.currentTime; tone(380, t, 1.6, { vol: 0.02, slide: 1.4 }); tone(540, t + 1.4, 1.2, { vol: 0.015, slide: 0.7 }); }
  },
  drawExtras(list) {
    if (darkness() < 0.6) return;
    WOLF_EYES.forEach(([x, y], i) => {
      if (Math.sin(time * 0.7 + i * 2.1) < 0.2) return;
      const p = P([x, y]); list.push([p.y + 40, () => { [-5, 5].forEach(o => { ell(ctx, p.x + o, p.y, 2.6, 1.8); ctx.fillStyle = '#ffe36a'; ctx.fill(); }); }]);
    });
  },
};
function talkMauro(n) {
  n.hop = 0.35; n.dir = angleTo(n, player);
  if (!flags.mauroMet) { flags.mauroMet = true; say(n, 'Mauro, carbonero. Aquí la gente no viene... por los lobos. No os alejéis de la lumbre al anochecer.', 4.5); addDiary('mauro', 'En el Bosque de los Lobos vive Mauro, el carbonero.'); return; }
  if (flags.alonsoAsk && !flags.gotIron && !flags.coal && !flags.alonsoGift) {
    if (player.inv.mush >= 3) {
      player.inv.mush -= 3; flags.coal = true; sfx('cloth');
      say(n, '¡Setas para la cena! Trato hecho: aquí tenéis un saco de carbón. Pesa, ¿eh?', 4);
      addDiary('coal', 'Mauro me ha dado un saco de carbón a cambio de tres setas. Ahora, a la forja del castillo.');
      saveGame(); return;
    }
    say(n, '¿Carbón para Bermudo? Traedme tres setas para la cena y os doy un saco.', 4); return;
  }
  say(n, pick(['Al noroeste hay una cueva con pinturas antiguas. Nadie sabe quién las hizo.', 'En la ermita del sur la gente deja monedas para los viajeros.', 'Los lobos no se acercan al humo. Por eso duermo junto al horno.']), 4);
}
function lookCave() {
  sfx('note'); emote(player, '!');
  toast('🪨 Dentro de la cueva, pinturas en la roca: <b>cinco círculos dorados</b> en fila y una figura pequeña con gorro puntiagudo y algo redondo en la mano. Debajo, escrito con carbón: <i>«Él vendrá. — A.V.»</i>', 8500);
  addDiary('cave', 'En la cueva del bosque hay pinturas: cinco círculos dorados y un gnomo con un reloj. Debajo pone: «Él vendrá. — A.V.».');
  addSecret('cave');
}
function lookShrine() {
  if (secrets.has('shrine')) { say(player, 'Una ermita pequeña con velas.', 1.8); return; }
  sfx('coin'); emote(player, '!'); player.coins += 4; flyCoins(player.x, player.y - 30, 4);
  toast('🕯️ En la ermita hay un cuenco con <b>4 monedas</b> y una inscripción: <i>«Para el gnomo del reloj, cuando pase hambre. — A.V.»</i>', 7000);
  addDiary('shrine', 'La ermita del bosque guardaba 4 monedas «para el gnomo del reloj», de A.V. Todo el mundo parece saber que vendría.');
  addSecret('shrine');
}
function drawKiln(p) {
  ell(ctx, p.x + 3, p.y + 3, 30, 9); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(p.x - 28, p.y); ctx.quadraticCurveTo(p.x - 24, p.y - 44, p.x, p.y - 46); ctx.quadraticCurveTo(p.x + 24, p.y - 44, p.x + 28, p.y); ctx.closePath(); fs(ctx, '#5a4a3a', OUTL, 2);
  ctx.strokeStyle = 'rgba(30,20,10,.35)'; ctx.lineWidth = 1.4; for (let k = -36; k < 0; k += 9) { ctx.beginPath(); ctx.moveTo(p.x - 24, p.y + k); ctx.lineTo(p.x + 24, p.y + k); ctx.stroke(); }
  ell(ctx, p.x, p.y - 6, 9, 6); ctx.fillStyle = `rgba(255,${120 + Math.sin(time * 8) * 40},40,1)`; ctx.fill();
  if (Math.random() < 0.2) emit('smoke', p.x + (Math.random() - .5) * 8, p.y - 46, { vx: 4, vy: -20, life: 1.8, size: 5 });
}
function drawCave(p) {
  ell(ctx, p.x + 4, p.y + 4, 80, 14); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(p.x - 82, p.y + 2); ctx.quadraticCurveTo(p.x - 86, p.y - 70, p.x - 20, p.y - 92); ctx.quadraticCurveTo(p.x + 50, p.y - 100, p.x + 80, p.y - 40); ctx.quadraticCurveTo(p.x + 88, p.y - 10, p.x + 80, p.y + 2); ctx.closePath(); fs(ctx, '#8d8a84', OUTL, 2.4);
  ell(ctx, p.x - 30, p.y - 60, 20, 12, -0.4); ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(p.x - 22, p.y + 2); ctx.quadraticCurveTo(p.x - 22, p.y - 44, p.x, p.y - 46); ctx.quadraticCurveTo(p.x + 22, p.y - 44, p.x + 22, p.y + 2); ctx.closePath(); fs(ctx, '#1a1614', OUTL, 2);
  ctx.globalAlpha = 0.5; ell(ctx, p.x + 50, p.y - 20, 14, 8); ctx.fillStyle = '#5a7a3a'; ctx.fill(); ctx.globalAlpha = 1;
}
function drawShrine(p) {
  ell(ctx, p.x + 2, p.y + 3, 18, 5); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  rr(ctx, p.x - 14, p.y - 36, 28, 38, 3); fs(ctx, '#b8b2a6', OUTL, 2);
  ctx.beginPath(); ctx.moveTo(p.x - 19, p.y - 34); ctx.lineTo(p.x, p.y - 52); ctx.lineTo(p.x + 19, p.y - 34); ctx.closePath(); fs(ctx, '#8a4a32', OUTL, 1.8);
  ctx.beginPath(); ctx.moveTo(p.x - 7, p.y - 6); ctx.lineTo(p.x - 7, p.y - 22); ctx.arc(p.x, p.y - 22, 7, Math.PI, 0); ctx.lineTo(p.x + 7, p.y - 6); ctx.closePath(); fs(ctx, '#3a2e26', null);
  rr(ctx, p.x - 1.5, p.y - 16, 3, 8, 1); ctx.fillStyle = '#fbf3dc'; ctx.fill(); drawTorchFlame(p.x, p.y - 16, 0.35);
  if (!secrets.has('shrine')) { ell(ctx, p.x + 10, p.y + 2, 6, 2.5); fs(ctx, '#8a5a32', OUTL, 1); circ(ctx, p.x + 10, p.y, 1.8); ctx.fillStyle = '#f2c230'; ctx.fill(); }
}

/* ---------------- MONASTERIO ---------------- */
const MONASTERIO = {
  zoneName: 'Monasterio de San Telmo', ascii: MAPS.monasterio, seed: 37, forest: 0.6,
  diary: 'Al este de la aldea está el monasterio: un claustro con huerto de hierbas, una cripta y monjes que apenas hablan.',
  start: [1.6, 16.9],
  exits: { W: { to: 'town', at: [46.3, 16.9], sign: [1.6, 15.2] } },
  houses: [
    { roof: '#7a4a3a', wall: '#c9c2b4', stone: true, steeple: true, noChimney: true, sign: 'SAN TELMO' },
    { roof: '#5a5a62', wall: '#a8a39a', stone: true, noChimney: true, sign: 'CRIPTA', dark: true },
  ],
  collect: { kind: 'herb', inv: 'herb', emoji: '🌿', color: '#6ab04c', full: 'No me caben más hierbas.', fullBag: 'La cesta está llena de hierbas.',
    diary: 'En el huerto del claustro crecen hierbas medicinales. Fray Anselmo las usa para sus remedios.' },
  guards: [[[2.5, 17.5], [16.5, 17.5], [16.5, 25], [2.5, 25.5]]],
  npcs: [
    { id: 'anselmo', at: [24.5, 15.4], look: 'anselmo', hours: [6, 21], face: Math.PI / 2, talk: talkAnselmo, seed: 20 },
    { id: 'lucas', at: [30.5, 10.4], look: 'lucas', hours: [6, 21], face: Math.PI / 2, talk: talkLucas, seed: 21 },
  ],
  blocks: [[24, 18], [40, 25], [42, 26], [40, 28]],
  props: [
    { at: [24.5, 18.95], draw: drawLectern },
    { at: [40.5, 25.9], draw: drawBeehive }, { at: [42.5, 26.9], draw: drawBeehive }, { at: [40.5, 28.9], draw: drawBeehive },
    { at: [38.5, 13.2], draw: drawCross }, { at: [40.5, 13.4], draw: drawCross }, { at: [42.3, 13.1], draw: drawCross },
  ],
  spots: [
    { type: 'manuscript', at: [24.5, 19.7], fn: readManuscript },
    { type: 'crypt', at: [39, 9.4], fn: enterCrypt },
  ],
  mapIcons: [[[41.5, 26.5], '🐝']],
};
function talkAnselmo(n) {
  n.hop = 0.35; n.dir = angleTo(n, player);
  if (!flags.anselmoMet) { flags.anselmoMet = true; say(n, 'La paz sea contigo, hijo. Soy Fray Anselmo, el boticario. ¿Te has perdido?', 4); addDiary('anselmo', 'En el monasterio de San Telmo, Fray Anselmo cuida el huerto de hierbas y las colmenas.'); return; }
  if (flags.alonsoAsk && !flags.gotWax && !flags.alonsoGift) {
    if (player.inv.herb >= 3) {
      player.inv.herb -= 3; flags.gotWax = true; sfx('win'); sparkles(n.x, n.y - 30, 8);
      say(n, '¡Salvia, romero y tomillo! Dios te lo pague. Toma esta cera de nuestras abejas para el bueno de Alonso.', 5);
      addDiary('wax', 'Fray Anselmo me ha dado cera de abeja a cambio de tres hierbas del huerto. ¡Ya la tengo para Maese Alonso!');
      saveGame(); return;
    }
    say(n, '¿Cera para Alonso? Con gusto... si me ayudas: recoge tres hierbas del huerto del claustro, que a mí me duelen las rodillas.', 5); return;
  }
  if (secrets.has('crypt') && !flags.anselmoAV) {
    flags.anselmoAV = true; emote(n, '…');
    say(n, '¿La lápida sin nombre? La encargó un forastero, hace años. Dijo que algún día la necesitaría... pero que todavía no.', 5.5);
    return;
  }
  say(n, pick(['El hermano Lucas hizo voto de silencio. Pero mira mucho.', 'Las abejas no pican si vas despacio.', 'En el atril del claustro está el libro de las horas. Míralo con calma.']), 4);
}
function talkLucas(n) {
  n.hop = 0.35; n.dir = angleTo(n, player);
  emote(n, '…'); say(n, '(El hermano Lucas no habla. Te mira fijamente... y señala hacia el campanario de la aldea.)', 3.5);
}
function readManuscript() {
  sfx('note'); emote(player, '?');
  toast('📖 En el atril, un libro de horas iluminado. En una página, <b>cuatro campanas pintadas</b> en fila: <b style="color:#d6453a">roja</b>, <b style="color:#c89a20">dorada</b>, <b style="color:#3a7fd0">azul</b> y <b style="color:#4aa65a">verde</b>. Título: <i>«Las horas del día»</i>.', 9000);
  addDiary('manuscript', 'En el libro de horas del monasterio hay cuatro campanas pintadas en orden: roja, dorada, azul y verde. «Las horas del día».');
  addSecret('manuscript');
}
function enterCrypt() {
  if (!isNight()) { sfx('no'); say(player, 'La cripta está cerrada. Los monjes bajan a rezar de noche.', 2.6); return; }
  sfx('door'); emote(player, '!');
  toast('⚰️ De noche, la cripta está entreabierta. Al fondo, una lápida sin nombre:<br><i>«Aquí NO yace A.V. Se fue a buscar el tiempo perdido.»</i><br>Alguien ha dejado flores frescas.', 9000);
  addDiary('crypt', 'En la cripta del monasterio hay una lápida: «Aquí NO yace A.V. Se fue a buscar el tiempo perdido». Con flores frescas.');
  addSecret('crypt');
}
COLLECT_DRAW.herb = a => {
  ell(ctx, a.x + 1, a.y + 5, 8, 2.6); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.strokeStyle = '#3f7a32'; ctx.lineWidth = 1.6;
  for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(a.x, a.y + 4); ctx.quadraticCurveTo(a.x + k * 3, a.y - 4, a.x + k * 4, a.y - 9); ctx.stroke(); ell(ctx, a.x + k * 4, a.y - 9, 2.6, 4, k * 0.3); ctx.fillStyle = '#6ab04c'; ctx.fill(); }
  circ(ctx, a.x, a.y - 11, 2); ctx.fillStyle = '#b48ad8'; ctx.fill();
};
function drawLectern(p) {
  ell(ctx, p.x + 2, p.y + 2, 14, 4); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  rr(ctx, p.x - 3, p.y - 30, 6, 32, 2); fs(ctx, '#7a5232', OUTL, 1.4);
  ctx.beginPath(); ctx.moveTo(p.x - 16, p.y - 30); ctx.lineTo(p.x + 16, p.y - 30); ctx.lineTo(p.x + 12, p.y - 42); ctx.lineTo(p.x - 12, p.y - 42); ctx.closePath(); fs(ctx, '#8a5a32', OUTL, 1.6);
  rr(ctx, p.x - 13, p.y - 46, 26, 12, 2); fs(ctx, '#f4ead0', OUTL, 1.2);
  ['#d6453a', '#e8b830', '#3a7fd0', '#4aa65a'].forEach((c, i) => { circ(ctx, p.x - 8 + i * 5.3, p.y - 40, 1.8); ctx.fillStyle = c; ctx.fill(); });
}
function drawBeehive(p) {
  ell(ctx, p.x + 2, p.y + 2, 14, 4); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  rr(ctx, p.x - 3, p.y - 10, 6, 12, 1); fs(ctx, '#7a5232');
  for (let k = 0; k < 4; k++) { ell(ctx, p.x, p.y - 14 - k * 7, 14 - k * 2.5, 5); fs(ctx, '#d8b05a', OUTL, 1.4); }
  rr(ctx, p.x - 3, p.y - 16, 6, 4, 2); ctx.fillStyle = '#3a2414'; ctx.fill();
  for (let k = 0; k < 3; k++) { const a = time * 3 + k * 2.1 + p.x; circ(ctx, p.x + Math.cos(a) * 16, p.y - 30 + Math.sin(a * 1.3) * 8, 1.6); ctx.fillStyle = '#2a1d14'; ctx.fill(); }
}
function drawCross(p) {
  ell(ctx, p.x + 2, p.y + 2, 9, 3); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  rr(ctx, p.x - 3, p.y - 30, 6, 32, 1); fs(ctx, '#9a948a', OUTL, 1.4);
  rr(ctx, p.x - 11, p.y - 24, 22, 6, 1); fs(ctx, '#9a948a', OUTL, 1.4);
}

ERA1347.zones = { castillo: CASTILLO, lobos: LOBOS, monasterio: MONASTERIO };
