'use strict';
/* =========================================================
   THE LOST WATCH — Capítulo 2: Villarreloj, 1955
   El mismo pueblo, 35 años después: asfalto, neón, coches,
   la Cafetería Luna... y una gramola que guarda la segunda pieza.
   Usa el motor de game.js (este archivo se carga después).
   ========================================================= */

// ---------- INTERIOR: Cafetería Luna (la antigua panadería) ----------
const ROOMS1955 = {
  diner: {
    house: 4, ox: 2, oy: 2, hoursKey: 'lola', npcKey: 'lola', look: 'lola', counterX: 8,
    grid: [
      '############',
      '#KKKK....JJ#',
      '#..........#',
      '#CCCCCCC...#',
      '#..........#',
      '#.TT....TT.#',
      '#..........#',
      '#..........#',
      '#####DD#####',
    ],
    hides: [[10.4, 6.9, 'phone'], [1.4, 7.4, 'plant']],
    front: [4.5, 2.5], back: [2.5, 2.35], frontTime: [5, 9], backTime: [4, 7], spawn: [6, 7.6], talkAt: [4.5, 4.05],
    backLines: ['¡Marchando un batido!', 'A ver esa plancha...', 'Tralarí, tralará...'],
    busy: 'Un segundito, cielo, que se me sale la leche.',
    greet: ['¡Hola, cielo! ¿Un batido?', '¡Bienvenido a la Cafetería Luna!'], greetRude: '¿Y tú de qué circo te has escapado?',
    alarm: { rude: '¡Un bicho raro en mi cafetería! ¡POLICÍA!', steal: '¡Eh! ¡Las manos quietas! ¡POLICÍA!', behind: '¡Detrás de la barra no, gnomo! ¡POLICÍA!' },
    closed: ['Cerrado. Huele a patatas fritas...', 'Cerrado. El neón está apagado.'], closing: '¡Cerramos! Hasta mañana, cielo.',
    diaryIn: ['diner_in', 'He entrado en la Cafetería Luna: suelo de cuadros, taburetes rojos y una gramola enorme que brilla al fondo.'],
    interact: dinerInteractables, drawBack: drawDinerBack, drawFurniture: drawDinerFurniture, update: updateDiner,
  },
};
ROOM_STYLE.diner = { checker: ['#f4f1ea', '#2e2e3a'], wall: '#a8ddd4', stripe: 'rgba(255,255,255,.2)', side: '#e8506a', front: '#c0392b', glow: [255, 110, 190] };

// ---------- DATOS DE LA ÉPOCA ----------
const ERA1955 = {
  name: 'Villarreloj, 1955', year: 1955, chapter: 2, pieceBase: 1,
  title: 'Capítulo 2 · Villarreloj, 1955',
  story: 'La primera pieza te trajo aquí:<br>el mismo pueblo, 35 años después.',
  arrive: '⏳ <b>Villarreloj, 1955.</b> El mismo pueblo... 35 años después.',
  winText: 'La segunda pieza encaja con un <i>clic</i>. Las agujas se vuelven locas y, por un instante, el reloj marca <b>1347</b>...',
  endText: 'Fin del capítulo 2.<br>Próximamente: <b>Capítulo 3 · 1347</b>, la Edad Media.',
  price: 99, forest: 0.24,
  style: { grass: '#86c065', road: 'asphalt', plaza: 'tiles', lamp: 'modern', antenna: true, basket: 'crate', collect: 'bottle' },
  music: { bpm: 126, swing: true },
  start: [3.5, 16.5],
  jail: [33.5, 28.7],
  houses: [
    { x: 14, y: 5, w: 6, h: 5, roof: '#e0707a', wall: '#fdf1e4' },
    { x: 22, y: 4, w: 5, h: 5, roof: '#4fb0b0', wall: '#fff6e0' },
    { x: 31, y: 4, w: 7, h: 6, roof: '#6a5a9a', sign: 'RADIO · TV', wall: '#e8f0f4' },
    { x: 39, y: 5, w: 5, h: 5, roof: '#7d6a5e', abandoned: true },
    { x: 14, y: 21, w: 7, h: 5, roof: '#e85a8a', sign: 'CAFETERÍA LUNA', neon: '#ff4fa8', awning: '#e8506a', wall: '#fdf6ec', antenna: false },
    { x: 22, y: 24, w: 5, h: 5, roof: '#8fc06a', wall: '#fffbe8' },
    { x: 31, y: 23, w: 6, h: 5, roof: '#3d5a8a', sign: 'POLICÍA', wall: '#e8ecf2' },
    { x: 39, y: 22, w: 5, h: 6, roof: '#f0a040', wall: '#fdf1e4' },
  ],
  decoTrees: ERA1920.decoTrees,
  bushes: ERA1920.bushes,
  hay: ERA1920.hay,
  coins: [[4.5, 5.5], [9.5, 12.5], [6.5, 29.5], [42.5, 30.5], [38.5, 2.5]],
  baskets: ERA1920.baskets,
  lamps: ERA1920.lamps,
  cars: [[8, 15, '#e05a5a'], [17, 19, '#5bc0de'], [38, 18, '#f0c040']],
  elder: [26.4, 20.35], bench: [25.3, 20.45],
  hours: { lola: [8, 22], market: [8, 21], elder: [9, 19] },
  deliveries: [
    { house: 0, name: 'la casa de tejado rosa, junto al tendedero', short: 'tejado rosa' },
    { house: 1, name: 'la casa de tejado turquesa, al norte de la plaza', short: 'tejado turquesa' },
    { house: 5, name: 'la casa de tejado verde', short: 'tejado verde' },
    { house: 7, name: 'la casa naranja junto al río', short: 'casa naranja' },
  ],
  shopStall: ERA1920.shopStall,
  buyStall: ERA1920.buyStall,
  apples: ERA1920.apples,
  shop: [
    { id: 'rod', name: '🎣 Caña de pescar', price: 4, desc: 'Dicen que en el río pican.' },
    { id: 'basket', name: '👜 Bolsa de lona', price: 3, desc: 'Para cargar más botellas.' },
    { id: 'map', name: '🗺️ Plano del pueblo', price: 3, desc: 'Para no perderse.' },
    { id: 'snack', name: '🥤 Refresco de cola', price: 2, desc: 'Burbujas para correr un buen rato.', use: true },
    { id: 'suit', name: '🧥 Cazadora de cuero', price: 8, desc: 'Nadie sospecha de alguien tan moderno.' },
  ],
  sell: { apple: 1, fish: 1, bigfish: 3 },
  spots: [
    { type: 'stone', at: [44.2, 25.5], fn: readStone1955 },
    { type: 'board', at: [23.3, 12.55], fn: readPaper, tall: true },
    { type: 'radio', at: [31.75, 10.4], fn: listenRadio, tall: true },
  ],
  stalls: [{ at: 'shopStall', col: '#2f8fb0', sign: 'KIOSCO', keeper: 'shopkeeper', kind: 'shop' },
           { at: 'buyStall', col: '#e8a030', sign: 'COMPRO BOTELLAS', keeper: 'fruitseller', kind: 'buy' }],
  mapIcons: ['📰', '🍾'],
  collect: { emoji: '🍾', full: 'No me caben más botellas en los bolsillos.', fullBag: 'La bolsa está llena.' },
  snackEmoji: '🥤',
  shopInfo: { title: '📰 Kiosco', greet: '«¡Tebeos, refrescos, chucherías! ¿Qué va a ser?»', place: 'el kiosco de la plaza',
    rude: '¡Largo de aquí, payaso! Este kiosco es para gente normal.',
    msgs: { snack: '🥤 ¡Glup, glup! Burbujas de energía para correr un buen rato.', rod: '🎣 «Dicen que al amanecer pican los gordos.»', basket: '👜 «Para que quepan más botellas.»',
      suit: '🧥 «¡Pareces una estrella de cine! Nadie sospechará de ti.»' } },
  sellerInfo: { rude: '¡Fuera! No compro nada a forasteros tan raros.',
    idle: ['Compro botellas vacías y pescado fresco. ¡Lo que traigas!', 'Cada botella vacía, una moneda. En el bosque hay muchas, de los picnics.', 'El río va lleno de peces, gnomito.'],
    diary: 'El señor del puesto de la plaza compra botellas vacías y pescado. Hay muchas botellas tiradas en el bosque.' },
  job: { label: 'Entregar batido', thanks: ['¡Un batido de fresa! Gracias, gnomito.', '¡Qué rico! Toma.', '¡Justo lo que me apetecía!'], last: 'Último batido entregado. A cobrar.',
    until: 19, expire: '🕖 Los batidos se han derretido... Hoy no hay propina.' },
  clothesline: [17, 11.2],
  clothes: [['#ffffff', 's'], ['#c0392b', 'v'], ['#2b2b2b', 'c'], ['#3b5b8c', 't']],
  plaza: { x: 22, y: 12, w: 14, h: 10 },
  guards: ERA1920.guards,
  villagers: [
    { home: 0, c: '#e86a8a', h: '#e8c45a', p: '#e86a8a', dress: true, pony: true, rumor: 'Lola, la de la cafetería, no deja que nadie toque su gramola. ¡Ni para limpiarla!' },
    { home: 1, c: '#2b2b2b', acc: '#f4f4f4', h: '#1a1a1a', p: '#3b5b8c', quiff: true, rumor: 'Por las noches, la radio del escaparate pita sola. Mi abuela dice que son fantasmas.' },
    { home: 5, c: '#7fc6c6', h: '#8a4a2a', p: '#3a3a4a', dress: true, bun: true, rumor: 'Los policías de aquí jamás miran dentro de los setos. Ni ahora ni nunca.' },
    { home: 7, c: '#f0a040', h: '#5a3420', p: '#5a4a3a', k: '#6a4a2a', glasses: true, rumor: 'La casa del viejo Valverde lleva cerrada desde 1890. El Ayuntamiento la tapió.' },
  ],
  looks: {
    guard: { skin: '#e8b98f', hair: '#3a2a1a', top: '#1f3a6a', acc: '#d8d8e0', pants: '#1a2a4a', shoes: '#111', hat: 'cop', hatCol: '#1f3a6a', uniform: true, mustache: true },
    disguised: { skin: '#f2c7a0', hair: '#5a3420', top: '#f4f4f4', acc: '#dcdcdc', pants: '#3b5b8c', shoes: '#ff5fa8', quiff: true },
    suit: { skin: '#f2c7a0', hair: '#5a3420', top: '#1e1e22', acc: '#f4f4f4', pants: '#3b5b8c', shoes: '#ff5fa8', quiff: true, vest: true },
    shopkeeper: { skin: '#e2b088', hair: '#4a3020', top: '#3a6a8a', acc: '#efe6d0', pants: '#3a3a4a', shoes: '#3a2a1a', hat: 'cap', hatCol: '#c0392b', glasses: true },
    fruitseller: { skin: '#d9a77c', hair: '#2a1d14', top: '#4f8a5f', acc: '#efe6d0', pants: '#3a2f2a', shoes: '#3a2a1a', apron: true, mustache: true, hat: 'cap', hatCol: '#3a3a3a' },
    lola: { skin: '#f0c39a', hair: '#c0392b', top: '#ff8fb1', acc: '#fff', pants: '#ff8fb1', shoes: '#ffffff', apron: true, dress: true, pony: true, hat: 'paper', hatCol: '#ffffff' },
    elder: { skin: '#f0c39a', hair: '#e8e8e8', top: '#8a6cbf', acc: '#efe6d0', pants: '#4a3b5c', shoes: '#3a2a1a', dress: true, bun: true, glasses: true },
  },
  // --- Secretos ---
  keyHay: -1,
  abandonedDoor: ERA1920.abandonedDoor,
  doorFn: tryDoor1955,
  hollow: ERA1920.hollow,
  trail: ERA1920.trail,
  catPath: ERA1920.catPath,
  watcherSpots: [[12.5, 21.5], [44.2, 12.5], [31.5, 31.8]],
  secretsTotal: 7,
  texts: {
    start: 'El reloj me ha traído al mismo bosque... pero algo ha cambiado. Se oyen motores a lo lejos. ¿En qué año estoy?',
    night: 'Ha anochecido. El neón de la cafetería se enciende y la policía hace la ronda con linternas.',
    bottle: ['🍾 Otra botella con un mensaje, con la letra de A.V.:<br><i>«La música guarda lo que el tiempo pierde.»</i>',
      'He pescado otra botella de A.V.: «La música guarda lo que el tiempo pierde.»'],
    hollow: ['🌳 El mismo árbol hueco, 35 años después. Dentro, una lata oxidada con 4 monedas y una nota:<br><i>«La segunda pieza no se compra: se escucha.» — A.V.</i>',
      'El gato negro (¿el mismo de 1920?) me llevó otra vez al árbol hueco. Nota de A.V.: «La segunda pieza no se compra: se escucha.»'],
    watcher: ['✉️ La figura encapuchada ha dejado otra nota:<br><i>«Tú otra vez. Esta vez he llegado antes... pero no sé abrirla.»</i>',
      'Otra nota de la figura encapuchada: «Esta vez he llegado antes... pero no sé abrirla.» ¿Abrir el qué?'],
    stolen: 'He sacado la pieza de la gramola y he salido de la cafetería sin que me pillen. ¡Ya van dos!',
    caughtPiece: 'Me pillaron con la pieza de la gramola. Me la han quitado y Lola la ha vuelto a guardar dentro.',
  },
  rooms: ROOMS1955,
  talkElder: () => talkElder(),
  init: initChapter2,
  update: updateChapter2,
  drawExtras: drawChapter2Extras,
  drawCarry: drawShake,
};
ERAS.push(ERA1955);

// ---------- LÓGICA DEL CAPÍTULO ----------
function initChapter2() {
  if (elder) elder.away = !inHours(ERA.hours.elder);
  flags.jobsDone = flags.jobsDone || 0;
}
function updateChapter2(dt) {
  if (elder) {
    const away = !inHours(ERA.hours.elder);
    if (away !== elder.away) { elder.away = away; if (dist(elder, player) < 300) { sfx('door'); puff(elder.x, elder.y - 20, 6, '#fbf6ea'); } }
    if (!away && dist(elder, player) < 160) turnTo(elder, angleTo(elder, player), dt, 3);
  }
  // la radio del escaparate pita de noche: 1... 3... 4... 7
  const radio = spots.find(s => s.type === 'radio');
  if (radio && radioOn() && actx && dist(radio, player) < 260) {
    flags.radioT = (flags.radioT || 0) - dt;
    if (flags.radioT <= 0) {
      const seq = [1, 3, 4, 7]; flags.radioI = ((flags.radioI || 0) + 1) % 20;
      let k = 0, n = -1; for (const c of seq) { if (flags.radioI < k + c) { n = flags.radioI - k; break; } k += c + 1; }
      flags.radioT = n < 0 ? 0.55 : 0.2;
      if (n >= 0) tone(880, actx.currentTime, 0.09, { type: 'sine', vol: 0.03 * clamp(1 - dist(radio, player) / 260, 0, 1) + 0.005 });
    }
  }
}
const radioOn = () => hour >= 21 || hour < 5;

function readStone1955() {
  sfx('note'); emote(player, '?');
  toast('🪨 La piedra del río. Bajo «A.V. — 1347», alguien ha grabado algo nuevo: <b>«Te espero allí.»</b>', 6000);
  addDiary('stone', 'La piedra del río tiene un grabado nuevo bajo el de A.V.: «Te espero allí». ¿Allí... dónde? ¿O cuándo?');
  addSecret('stone');
}
function readPaper() {
  sfx('cloth'); emote(player, '?');
  toast('📰 <b>EL ECO DE VILLARRELOJ · 1955</b><br>«Hace 65 años desaparecía el relojero <b>Adrián Valverde</b>. En 1931, al jubilarse su aprendiz, la vieja relojería pasó a vender radios, y todo lo de dentro se subastó: relojes, herramientas... <b>y una gramola</b>.»', 9000);
  addDiary('newspaper', 'El periódico del tablón dice que, en 1931, todo lo de la vieja relojería se subastó... incluida una gramola. La tienda ahora vende radios.');
  addSecret('newspaper');
}
function listenRadio() {
  if (!radioOn()) { emote(player, '…'); say(player, 'Una radio en el escaparate. Está apagada... de momento.', 2.4); addDiary('radio_off', 'En el escaparate de la tienda de radios hay un aparato precioso. De día está apagado.'); return; }
  sfx('note'); emote(player, '!');
  toast('📻 La radio del escaparate se ha encendido sola. Entre el ruido, pitidos:<br><b>· &nbsp; · · · &nbsp; · · · · &nbsp; · · · · · · ·</b><br>Uno... tres... cuatro... siete.', 8000);
  addDiary('radio', 'De noche, la radio del escaparate se enciende sola y pita: 1, 3, 4, 7. Otra vez ese número.');
  addSecret('radio');
}
function tryDoor1955() {
  sfx('no'); say(player, 'Tapiada con tablones. Un cartel: «Propiedad municipal. Prohibido el paso».', 3);
  addDiary('door55', 'La casa de Valverde sigue cerrada. Ahora está tapiada con tablones. Han pasado 35 años y nadie ha vuelto a entrar.');
}
function talkElder() {
  const e = elder; e.dir = angleTo(e, player); e.hop = 0.35;
  if (!player.disguised) { say(e, '¡Ay, qué ropas más raras lleváis los jóvenes de hoy!', 3); return; }
  if (!flags.rosaOld) {
    flags.rosaOld = true; emote(e, '!'); sfx('note');
    say(e, '¡Ay, Dios mío! ¡Tú eres el gnomo del reloj! Te vi en la plaza en 1920... ¡y no has envejecido ni un día!', 5);
    setTimeout(() => { if (state === 'play' && scene === 'town') say(e, 'Me llamo Rosa. Mi hija Lola tiene la cafetería. Su gramola salió de la vieja relojería... A veces juraría que canta sola.', 7); }, 5200);
    addDiary('rosa_old', 'Rosa, la panadera de 1920, es ya una anciana. ¡Me ha reconocido! Dice que la gramola de su hija Lola salió de la vieja relojería.');
    addSecret('rosa');
    return;
  }
  say(e, pick(['Valverde siempre decía: «cinco piezas, cinco tiempos».', 'Mi Lola trabaja demasiado. Échale una mano, anda.', 'Qué rápido pasa el tiempo... menos para ti, por lo visto.']), 3.5);
}

// ----- Cafetería: Lola, batidos y la gramola -----
function dinerInteractables() {
  const list = [], t = R(...room.talkAt);
  list.push({ ...t, label: 'Hablar', fn: () => { if (npcAI.mode === 'back') { say(lola, room.busy, 2); return; } talkLola(); } });
  list.push({ ...R(9.95, 2.3), label: pieces >= 2 ? 'Examinar' : 'Gramola', fn: openJukebox });
  list.push({ ...R(8.3, 1.4), label: 'Examinar', fn: lookPhoto1955 });
  if (flags.shakeDay !== day) list.push({ ...R(5.6, 1.4), label: 'Coger', fn: takeShake });
  return list;
}
function talkLola() {
  lola.hop = 0.35; lola.dir = angleTo(lola, player);
  if (flags.stoleDone) { emote(lola, '!'); say(lola, '¡Algún gamberro me ha destripado la gramola! Como lo pille...', 3); return; }
  if (flags.lolaGift) { say(lola, '¡Hola, cielo! La gramola suena mejor que nunca.', 3); return; }
  if (!player.disguised) { sfx('no'); say(lola, 'Con esas pintas no te sirvo ni un vaso de agua.', 3); return; }
  if (secrets.has('photo') && !flags.lolaPhoto) {
    flags.lolaPhoto = true; emote(lola, '…');
    say(lola, '¿La foto? La hizo mi madre en 1920. Dice que ese gnomo borroso venía «de otro tiempo». ¡Cosas de mi madre!', 6);
    addDiary('lola_photo', 'Lola dice que la foto de 1920 la hizo su madre, Rosa. Según Rosa, el gnomo borroso venía «de otro tiempo». Ese gnomo soy yo.');
    return;
  }
  if (flags.jobsDone >= 2 && !job.active) { lolaGift(); return; }
  if (job.active) {
    const left = job.targets.filter(t => !job.delivered.includes(t));
    if (!left.length) {
      job.active = false; job.doneDay = day; flags.jobsDone++; player.coins += 3; sfx('win'); flyCoins(lola.x, lola.y - 30, 3);
      say(lola, flags.jobsDone === 1 ? '¡Todo repartido! 3 monedas de propina. Me caes bien, cielo: vuelve mañana.' : '¡Qué rapidez! Toma tu propina... y espera, que quiero contarte algo.', 4);
      addDiary('job55_' + flags.jobsDone, `He repartido batidos para Lola (${flags.jobsDone} ${flags.jobsDone === 1 ? 'vez' : 'veces'}). Parece que empieza a fiarse de mí.`);
      saveGame();
    } else say(lola, `Aún te falta: ${left.map(t => ERA.deliveries[t].short).join(', ')}. ¡Que se derriten!`, 3.5);
    return;
  }
  if (job.doneDay === day) { say(lola, 'Por hoy ya está, cielo. Vuelve mañana después de comer.', 3); return; }
  if (hour < 12) { say(lola, 'Los repartos de batidos son por la tarde. Vuelve después de las doce.', 3); return; }
  if (hour >= 17) { say(lola, 'Uy, ya es tarde para repartir. Mañana después de comer, ¿vale?', 3); return; }
  const pool = [0, 1, 2, 3].sort(() => Math.random() - 0.5).slice(0, 3);
  job.active = true; job.targets = pool; job.delivered = [];
  const names = pool.map(t => ERA.deliveries[t].name);
  say(lola, `¿Quieres ganarte unas monedas? Lleva batidos a ${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}. ¡Antes de las siete, que se derriten!`, 7);
  addDiary('job55_day' + day, `Día ${day}: Lola me ha encargado llevar batidos a ${names.slice(0, -1).join(', ')} y ${names[names.length - 1]} antes de las siete.`);
}
// Ruta honrada: Lola te regala la pieza
function lolaGift() {
  if (flags.lolaGift) return;
  flags.lolaGift = true; emote(lola, '!');
  say(lola, 'Trabajas bien, cielo. Mi gramola vino de la vieja relojería y dentro hay un cacharro dorado que hace ruido. Mi madre dice que es para ti... Toma.', 7);
  setTimeout(() => {
    if (chapter !== 1 || bought) return;   // te la da aunque ya hayas salido de la sala
    pieces = 2; bought = true; sfx('win'); player.hop = 0.35; sparkles(player.x, player.y - 50, 12);
    addDiary('piece2', '¡La segunda pieza! Lola la ha sacado de su gramola y me la ha regalado. Al encajarla, el reloj ha marcado un instante 1347.');
    setTimeout(showWin, 1600);
  }, 4200);
}
function takeShake() {
  flags.shakeDay = day; player.stealT = 1.6; player.reach = 0.5; sfx('cloth');
  player.snackT = Math.max(player.snackT, 45); player.stamina = 1;
  say(player, '¡Batido de fresa! Sorbe, sorbe...', 1.8); sparkles(player.x, player.y - 40, 4);
}
function lookPhoto1955() {
  sfx('note'); emote(player, '!');
  toast('🖼️ Una foto de la plaza en 1920, firmada «Rosa». Al fondo, algo borroso: un gnomo con <b>gorro verde puntiagudo y barba blanca</b>...<br><b>¡ERES TÚ!</b>', 7500);
  addDiary('photo', 'En la cafetería hay una foto de la plaza en 1920. Al fondo, borroso, salgo YO, con mi gorro y mi barba. Ya estuve en este pueblo... hace 35 años.');
  addSecret('photo');
}

// ----- La gramola (con teclado de números) -----
const SONGS = [['1203', 'Rock del reloj'], ['2218', 'Luna de Villarreloj'], ['3105', 'Bésame en la gramola'], ['4410', 'El twist del abuelo']];
let jbCode = '';
function openJukebox() {
  if (pieces >= 2) { say(player, flags.stoleDone ? 'La gramola está abierta y sin la pieza.' : 'La gramola suena alegre.', 2); return; }
  state = 'shop'; setDuck(0.5); sfx('note'); jbCode = '';
  renderJukebox();
}
function renderJukebox(msg = '') {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '▶'];
  showScreen(`<h2>🎵 Gramola</h2>
    <p class="savedinfo">Elige una canción con los números · 1 canción = 🪙 1 · Tienes 🪙 ${player.coins}</p>
    <div class="jbsongs">${SONGS.map(([c, n]) => `<div><b>${c}</b> · ${n}</div>`).join('')}</div>
    <div id="jbDisp" class="jbdisp">${(jbCode + '____').slice(0, 4).split('').join(' ')}</div>
    <div class="jbkeys">${keys.map(k => `<button data-k="${k}"${k === '▶' ? ' class="play"' : ''}>${k}</button>`).join('')}</div>
    <p class="shopmsg">${msg}</p>
    <button id="shopClose" class="secondary">Salir</button>`);
  document.querySelectorAll('[data-k]').forEach(b => b.onclick = () => jbPress(b.dataset.k));
  $('shopClose').onclick = closeShop;
}
function jbPress(k) {
  if (state !== 'shop' || !$('jbDisp')) return;
  if (k === '▶') { jbPlay(); return; }
  if (k === '⌫') jbCode = jbCode.slice(0, -1); else if (jbCode.length < 4) jbCode += k;
  if (actx) tone(1200 + (+k || 0) * 60, actx.currentTime, 0.05, { type: 'square', vol: 0.02 });
  $('jbDisp').textContent = (jbCode + '____').slice(0, 4).split('').join(' ');
}
addEventListener('keydown', e => {
  if (state !== 'shop' || !$('jbDisp')) return;
  if (/^[0-9]$/.test(e.key)) jbPress(e.key);
  else if (e.key === 'Backspace') jbPress('⌫');
  else if (e.key === 'Enter') jbPlay();
});
function jbPlay() {
  if (jbCode.length < 4) { renderJukebox('Hacen falta cuatro números.'); return; }
  if (player.coins < 1) { renderJukebox('Necesitas una moneda.'); return; }
  const code = jbCode; jbCode = '';
  player.coins -= 1; sfx('coin');
  const song = SONGS.find(s => s[0] === code);
  if (code === '1347') { closeShop(); jukeboxOpens(); return; }
  if (!song) { player.coins += 1; renderJukebox('La gramola zumba... no hay ninguna canción con ese número. Te devuelve la moneda.'); return; }
  closeShop(); playSong(SONGS.indexOf(song));
  addDiary('jukebox', 'He puesto una canción en la gramola de la cafetería. Tiene un teclado de números... de cuatro cifras.');
}
// Una cancioncilla de los 50 (8 compases cortos)
function playSong(i) {
  room.songT = 7; setDuck(0.25);
  say(lola, pick(['¡Ay, me encanta esta!', '¡Esta es la mía!', '¡Subid el volumen!']), 2);
  if (!actx) return;
  const t0 = actx.currentTime + 0.1, beat = 0.24, roots = [[60, 69, 65, 67], [62, 67, 64, 60], [65, 64, 62, 60], [67, 65, 69, 72]][i];
  const r = rng(500 + i);
  for (let b = 0; b < 28; b++) {
    const root = roots[Math.floor(b / 7) % 4], t = t0 + b * beat;
    tone(mtof(root - 24 + [0, 4, 7, 9][b % 4]), t, beat * 0.9, { type: 'triangle', vol: 0.08, out: sfxGain });
    if (b % 2 === 0) noise(t, 0.05, { vol: 0.04, freq: 7000, type: 'highpass' });
    if (r() < 0.75) tone(mtof(root + [0, 4, 7, 12, 9][Math.floor(r() * 5)]), t + (b % 2 ? beat * 0.33 : 0), beat * 0.8, { type: 'square', vol: 0.025 });
  }
  setTimeout(() => setDuck(1), 7000);
}
// 1347: la gramola se atasca, chisporrotea... y suelta la pieza
function jukeboxOpens() {
  const jb = R(9.95, 1.2);
  room.songT = 2.2; camShake = 0.35; player.stealT = 2.4; player.reach = 0.6;
  if (actx) { const t = actx.currentTime; for (let k = 0; k < 10; k++) tone(200 + Math.random() * 900, t + k * 0.08, 0.12, { type: 'sawtooth', vol: 0.025, slide: 0.5 }); }
  sparkles(jb.x, jb.y, 14); puff(jb.x, jb.y + 10, 8, '#ffe6f2');
  setTimeout(() => {
    if (!room) return;
    flags.stolePiece = true; pieces = 2; bought = true; flags.jbOpen = true;
    sfx('coin'); sparkles(player.x, player.y - 50, 10); player.hop = 0.35;
    say(player, '¡Ha salido una pieza dorada! Ahora... a salir de aquí sin que me vea.', 3);
    addDiary('jukebox_open', 'Marqué 1347 en la gramola: se atascó, echó chispas y soltó una pieza dorada. ¡Tengo que salir sin que me pillen!');
  }, 900);
}
function updateDiner(dt) {
  if (room.songT > 0) {
    room.songT -= dt;
    if (Math.random() < dt * 6) { const jb = R(9.95, 0.6); emit('spark', jb.x + (Math.random() - .5) * 40, jb.y, { vx: (Math.random() - .5) * 50, vy: -50, life: 0.8, size: 4 }); }
    if (npcAI.mode === 'front') lola.hop = lola.hop > 0 ? lola.hop : (Math.random() < dt * 2 ? 0.35 : 0);
  }
}

// ---------- DIBUJO ----------
function drawCar([tx, ty, col]) {
  const x = tx * TILE, y = ty * TILE;
  ctx.save(); ctx.lineJoin = 'round';
  ell(ctx, x + 41, y + 36, 42, 8); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  // carrocería con aletas
  ctx.beginPath(); ctx.moveTo(x + 2, y + 28); ctx.lineTo(x + 2, y + 14); ctx.quadraticCurveTo(x + 4, y + 8, x + 14, y + 8); ctx.lineTo(x + 22, y + 8);
  ctx.quadraticCurveTo(x + 28, y - 8, x + 42, y - 8); ctx.lineTo(x + 54, y - 8); ctx.quadraticCurveTo(x + 64, y - 6, x + 66, y + 6); ctx.lineTo(x + 76, y + 4); ctx.lineTo(x + 80, y + 12); ctx.lineTo(x + 80, y + 28); ctx.closePath();
  fs(ctx, col, OUTL, 2.2);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x + 6, y + 12, 70, 4);
  // ventanas
  ctx.beginPath(); ctx.moveTo(x + 27, y + 7); ctx.quadraticCurveTo(x + 32, y - 4, x + 42, y - 4); ctx.lineTo(x + 46, y - 4); ctx.lineTo(x + 46, y + 7); ctx.closePath(); fs(ctx, '#bfe4f2', OUTL, 1.6);
  ctx.beginPath(); ctx.moveTo(x + 50, y - 4); ctx.lineTo(x + 54, y - 4); ctx.quadraticCurveTo(x + 61, y - 3, x + 62, y + 7); ctx.lineTo(x + 50, y + 7); ctx.closePath(); fs(ctx, '#bfe4f2', OUTL, 1.6);
  // parachoques cromados y faros
  rr(ctx, x - 1, y + 24, 12, 6, 3); fs(ctx, '#e8eaee', OUTL, 1.4); rr(ctx, x + 70, y + 24, 12, 6, 3); fs(ctx, '#e8eaee', OUTL, 1.4);
  circ(ctx, x + 77, y + 16, 3); fs(ctx, darkness() > 0.4 ? '#fff6b0' : '#f4f4f4', OUTL, 1.2);
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + 48, y + 9); ctx.lineTo(x + 48, y + 26); ctx.stroke();
  // ruedas con banda blanca
  [18, 62].forEach(wx => { circ(ctx, x + wx, y + 30, 8); fs(ctx, '#222', OUTL, 1.6); circ(ctx, x + wx, y + 30, 4.5); fs(ctx, '#f4f4f4', null); circ(ctx, x + wx, y + 30, 2); ctx.fillStyle = '#aab'; ctx.fill(); });
  ctx.restore();
}
function drawBench([bx, by]) {
  const x = bx * TILE, y = by * TILE;
  ell(ctx, x + 2, y + 6, 26, 5); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  [-18, 16].forEach(o => { rr(ctx, x + o, y - 8, 4, 14, 1); fs(ctx, '#3a3a46'); });
  rr(ctx, x - 24, y - 14, 48, 7, 3); fs(ctx, '#b5763e', OUTL, 1.6);
  rr(ctx, x - 24, y - 30, 48, 6, 3); fs(ctx, '#b5763e', OUTL, 1.6);
  rr(ctx, x - 24, y - 22, 48, 5, 2); fs(ctx, '#a0663a', OUTL, 1.4);
}
function drawChapter2Extras(list) {
  Z.cars.forEach(c => list.push([(c[1] + 1) * TILE, () => drawCar(c)]));
  if (Z.bench) list.push([Z.bench[1] * TILE, () => drawBench(Z.bench)]);
}
// Tablón con el periódico
SPOT_DRAW.board = sp => {
  const x = sp.x, y = sp.y;
  ell(ctx, x + 2, y + 4, 22, 5); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  [-16, 14].forEach(o => { rr(ctx, x + o, y - 50, 4, 52, 1); fs(ctx, '#6a4a2a'); });
  rr(ctx, x - 22, y - 62, 44, 36, 4); fs(ctx, '#8a5a32', OUTL, 2);
  rr(ctx, x - 17, y - 57, 34, 26, 2); fs(ctx, '#f4efe0', OUTL, 1.2);
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(x - 13, y - 53, 26, 3);
  ctx.fillStyle = '#9a9080'; for (let k = 0; k < 4; k++) ctx.fillRect(x - 13 + (k % 2) * 14, y - 47 + Math.floor(k / 2) * 7, 11, 4);
};
// Radio en el escaparate (brilla de noche)
SPOT_DRAW.radio = sp => {
  const x = sp.x, y = sp.y - 44, on = radioOn();
  if (on) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 2, x, y, 34); g.addColorStop(0, `rgba(255,200,110,${0.5 + Math.sin(time * 9) * 0.15})`); g.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = g; ctx.fillRect(x - 34, y - 34, 68, 68); ctx.restore(); }
  rr(ctx, x - 9, y - 6, 18, 12, 4); fs(ctx, '#a0582a', OUTL, 1.2);
  circ(ctx, x - 3, y, 3); ctx.fillStyle = on ? '#ffe08a' : '#d8c8a0'; ctx.fill();
  rr(ctx, x + 2, y - 3, 5, 6, 1); ctx.fillStyle = '#3a2a1a'; ctx.fill();
};
// Cajas de refrescos (en vez de cestas)
BASKET_DRAW.crate = b => {
  const s = 1 + (b.wob > 0 ? Math.sin(b.wob * 40) * 0.08 : 0);
  ctx.save(); ctx.translate(b.x, b.y); ctx.scale(s, 1 / s);
  ell(ctx, 2, 10, 18, 5); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  if (b.full) for (let i = 0; i < 4; i++) { const bx = -11 + i * 7.3; rr(ctx, bx - 2.5, -12, 5, 12, 2); fs(ctx, i % 2 ? '#5a2a1a' : '#7a3a22', OUTL, 1); ctx.fillStyle = '#e8e8e8'; ctx.fillRect(bx - 1.5, -14, 3, 2.5); }
  rr(ctx, -15, -3, 30, 13, 2); fs(ctx, '#d9443a', OUTL, 1.6);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 6px Trebuchet MS'; ctx.textAlign = 'center'; ctx.fillText('COLA', 0, 6);
  ctx.restore();
};
// Botellas vacías tiradas
COLLECT_DRAW.bottle = a => {
  ell(ctx, a.x + 1, a.y + 5, 8, 2.4); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(-0.9);
  rr(ctx, -3.5, -7, 7, 13, 3); fs(ctx, '#7fc8a8', OUTL, 1.3);
  rr(ctx, -1.6, -12, 3.2, 6, 1); fs(ctx, '#7fc8a8', OUTL, 1.1);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-2, -5, 1.4, 8);
  ctx.restore();
};
// Kiosco y puesto de botellas
function kioskBase(x, y, col, open, goods) {
  rr(ctx, x - 40, y - 8, 80, 24, 4); fs(ctx, '#e8e2d4', OUTL, 2);
  ctx.fillStyle = col; ctx.fillRect(x - 38, y + 6, 76, 5);
  if (open) goods(); else { rr(ctx, x - 38, y - 18, 76, 12, 4); fs(ctx, '#b8b0a4', OUTL, 1.5); }
  [-38, 38].forEach(o => { rr(ctx, x + o - 2.5, y - 62, 5, 56, 2); fs(ctx, '#d8dce2', OUTL, 1.4); });
  rr(ctx, x - 48, y - 74, 96, 16, 8); fs(ctx, col, OUTL, 2);
  for (let i = 0; i < 7; i++) { circ(ctx, x - 39 + i * 13, y - 58, 5); fs(ctx, i % 2 ? '#fbf3e2' : col, OUTL, 1.2); }
}
STALL_GOODS['KIOSCO'] = (x, y, col, open) => kioskBase(x, y, col, open, () => {
  [['#e8402a', -30], ['#f2c230', -18], ['#4f8acb', -6], ['#5fb36a', 6], ['#e86a8a', 18], ['#8a6cbf', 30]].forEach(([c, o], i) => {
    ctx.save(); ctx.translate(x + o, y - 14 - (i % 2) * 2); ctx.rotate((i % 3 - 1) * 0.12); rr(ctx, -5, -7, 10, 13, 1.5); fs(ctx, c, OUTL, 1.1); ctx.fillStyle = '#fff'; ctx.fillRect(-3, -4, 6, 2); ctx.restore();
  });
});
STALL_GOODS['COMPRO BOTELLAS'] = (x, y, col, open) => kioskBase(x, y, col, open, () => {
  for (let i = 0; i < 6; i++) { const bx = x - 30 + i * 8; rr(ctx, bx - 2.5, y - 22, 5, 13, 2); fs(ctx, i % 2 ? '#7fc8a8' : '#5a2a1a', OUTL, 1); }
  ell(ctx, x + 24, y - 13, 11, 5); fs(ctx, '#8fb4c9', OUTL, 1.3);
  ctx.beginPath(); ctx.moveTo(x + 34, y - 13); ctx.lineTo(x + 39, y - 18); ctx.lineTo(x + 39, y - 8); ctx.closePath(); fs(ctx, '#8fb4c9', OUTL, 1.3);
});
// Batido en la mano (durante el reparto)
function drawShake(e) {
  const fx = Math.cos(e.dir), x = e.x + (fx >= 0 ? 16 : -16), y = e.y - 30;
  ctx.beginPath(); ctx.moveTo(x - 6, y - 8); ctx.lineTo(x + 6, y - 8); ctx.lineTo(x + 4, y + 8); ctx.lineTo(x - 4, y + 8); ctx.closePath(); fs(ctx, '#ffb3c8', OUTL, 1.5);
  ell(ctx, x, y - 9, 7, 3.5); fs(ctx, '#fffaf2', OUTL, 1.2); circ(ctx, x, y - 13, 2.4); fs(ctx, '#d6453a', null);
  ctx.strokeStyle = '#e8402a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + 2, y - 10); ctx.lineTo(x + 6, y - 20); ctx.stroke();
}
// Escondites de la cafetería: cabina de teléfono y maceta grande
HIDE_DRAW.phone = c => {
  const s = 1 + (c.wob > 0 ? Math.sin(c.wob * 40) * 0.05 : 0), hidden = player.hidden && player.inBush === c;
  ctx.save(); ctx.translate(c.x, c.y); ctx.scale(s, 1 / s);
  ell(ctx, 2, 8, 24, 7); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  rr(ctx, -22, -104, 44, 112, 6); fs(ctx, '#c0392b', OUTL, 2.4);
  rr(ctx, -17, -86, 34, 84, 3); fs(ctx, hidden ? '#2a1a1a' : '#bfe4f2', OUTL, 1.6);
  ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 2; for (let k = -64; k < 0; k += 22) { ctx.beginPath(); ctx.moveTo(-17, k); ctx.lineTo(17, k); ctx.stroke(); }
  rr(ctx, -15, -100, 30, 10, 3); fs(ctx, '#f4f1ea', OUTL, 1.2);
  ctx.fillStyle = '#c0392b'; ctx.font = 'bold 7px Trebuchet MS'; ctx.textAlign = 'center'; ctx.fillText('TELÉFONO', 0, -92.5);
  if (hidden) peekEyes(0, -60, 0.8);
  ctx.restore();
};
HIDE_DRAW.plant = c => {
  const s = 1 + (c.wob > 0 ? Math.sin(c.wob * 40) * 0.08 : 0), hidden = player.hidden && player.inBush === c;
  ctx.save(); ctx.translate(c.x, c.y); ctx.scale(s, 1 / s);
  ell(ctx, 2, 8, 22, 6); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  [[-14, -46, -0.5], [12, -50, 0.5], [0, -62, 0], [-20, -30, -0.9], [20, -32, 0.9]].forEach(([lx, ly, a]) => { ell(ctx, lx, ly, 9, 22, a); fs(ctx, '#4f9d48', OUTL, 1.6); });
  if (hidden) peekEyes(0, -40, 0.8);
  ctx.beginPath(); ctx.moveTo(-16, -18); ctx.lineTo(16, -18); ctx.lineTo(12, 6); ctx.lineTo(-12, 6); ctx.closePath(); fs(ctx, '#e8a030', OUTL, 2);
  ctx.restore();
};
// Pared del fondo: cocina, batidora, menú, foto y gramola
function drawDinerBack(wallTop) {
  // ventanilla de la cocina y batidora
  const k0 = R(1, 1), kw = 4 * TILE;
  rr(ctx, k0.x + 4, wallTop + 22, kw - 8, 50, 6); fs(ctx, '#f4f1ea', OUTL, 2.2);
  rr(ctx, k0.x + 12, wallTop + 30, kw - 24, 34, 4); fs(ctx, '#4a3a3a', null);
  ctx.fillStyle = 'rgba(255,190,120,.35)'; ctx.fillRect(k0.x + 12, wallTop + 30, kw - 24, 34);
  rr(ctx, k0.x + 2, k0.y - 8, kw - 4, TILE + 6, 4); fs(ctx, '#d8dce2', OUTL, 2.2);
  ctx.fillStyle = '#e8506a'; ctx.fillRect(k0.x + 4, k0.y + 2, kw - 8, 5);
  // batidora con vasos
  const m = R(3.5, 1);
  rr(ctx, m.x - 12, m.y - 40, 24, 34, 5); fs(ctx, '#9fd8d0', OUTL, 1.8);
  rr(ctx, m.x - 4, m.y - 26, 8, 18, 2); fs(ctx, '#ffb3c8', OUTL, 1.2);
  if (flags.shakeDay !== day) [[R(5.6, 1).x, '#ffb3c8'], [R(5.6, 1).x + 14, '#f4e2b8']].forEach(([gx, c]) => { ctx.beginPath(); ctx.moveTo(gx - 5, m.y - 22); ctx.lineTo(gx + 5, m.y - 22); ctx.lineTo(gx + 3, m.y - 8); ctx.lineTo(gx - 3, m.y - 8); ctx.closePath(); fs(ctx, c, OUTL, 1.2); });
  // menú
  const mn = R(6, 0);
  rr(ctx, mn.x - 26, wallTop + 14, 52, 40, 4); fs(ctx, '#2e2e3a', OUTL, 2);
  ctx.fillStyle = '#fff4fb'; ctx.font = 'bold 8px Trebuchet MS'; ctx.textAlign = 'center';
  ['BATIDOS 🪙1', 'PERRITOS 🪙2', 'TARTA 🪙1'].forEach((t, i) => ctx.fillText(t, mn.x, wallTop + 27 + i * 10));
  // reloj de neón
  wallClock(R(6, 0).x, wallTop + 72, 11, 1.5, '#fff4fb', '#ff4fa8');
  // la foto
  const ph = R(8.3, 0);
  rr(ctx, ph.x - 14, wallTop + 34, 28, 32, 3); fs(ctx, '#e8e2d4', OUTL, 2);
  rr(ctx, ph.x - 10, wallTop + 38, 20, 22, 1); fs(ctx, '#b8a888', null);
  ctx.fillStyle = '#7a6a5a'; ctx.fillRect(ph.x - 8, wallTop + 50, 16, 8);
  circ(ctx, ph.x + 5, wallTop + 47, 2.5); ctx.fillStyle = 'rgba(34,196,230,.7)'; ctx.fill();
  // gramola
  const j = R(9, 1), jw = 2 * TILE, cx = j.x + jw / 2, open = pieces >= 2;
  const glow = 0.6 + Math.sin(time * 4) * 0.25 + (room.songT > 0 ? 0.3 : 0);
  rr(ctx, j.x + 4, j.y - 70, jw - 8, TILE + 64, 8); fs(ctx, '#7a3a22', OUTL, 2.4);
  ctx.beginPath(); ctx.arc(cx, j.y - 66, jw / 2 - 4, Math.PI, 0); fs(ctx, '#7a3a22', OUTL, 2.4);
  ctx.beginPath(); ctx.arc(cx, j.y - 64, jw / 2 - 12, Math.PI, 0); ctx.lineTo(j.x + jw - 12, j.y - 30); ctx.lineTo(j.x + 12, j.y - 30); ctx.closePath();
  fs(ctx, `hsl(${(time * 60) % 360},85%,${60 + glow * 10}%)`, OUTL, 1.8);
  ctx.strokeStyle = '#ffe9a8'; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(j.x + 20 + k * 13, j.y - 34); ctx.lineTo(j.x + 20 + k * 13, j.y - 78 + Math.abs(k - 1.5) * 6); ctx.stroke(); }
  rr(ctx, j.x + 14, j.y - 26, jw - 28, 18, 3); fs(ctx, open ? '#1a1414' : '#f4e2b8', OUTL, 1.6);
  if (!open) { ctx.fillStyle = '#7a3a22'; for (let k = 0; k < 4; k++) ctx.fillRect(j.x + 18 + k * 12, j.y - 22, 8, 3); }
  else { drawGear(cx, j.y - 17, 4, '#6a5a4a', time); }
  rr(ctx, j.x + 18, j.y - 4, jw - 36, 10, 3); fs(ctx, '#d8dce2', OUTL, 1.2);
  ctx.fillStyle = '#3a2a1a'; for (let k = 0; k < 5; k++) { circ(ctx, j.x + 24 + k * 8, j.y + 1, 1.6); ctx.fill(); }
  return { x: cx, y: j.y - 40 };
}
function drawDinerFurniture(list) {
  // barra cromada con taburetes
  const ct = R(1, 3), w = 7 * TILE;
  list.push([ct.y + TILE, () => {
    ell(ctx, ct.x + w / 2, ct.y + TILE + 4, w / 2 + 6, 8); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
    rr(ctx, ct.x + 2, ct.y - 14, w - 4, 18, 6); fs(ctx, '#e8eaee', OUTL, 2.2);
    rr(ctx, ct.x + 4, ct.y + 4, w - 8, TILE - 2, 4); fs(ctx, '#e8506a', OUTL, 2.2);
    ctx.fillStyle = '#f4f1ea'; ctx.fillRect(ct.x + 6, ct.y + 14, w - 12, 4);
    rr(ctx, ct.x + w - 70, ct.y - 34, 38, 24, 4); fs(ctx, '#9fd8d0', OUTL, 2);
    rr(ctx, ct.x + w - 64, ct.y - 28, 26, 8, 2); fs(ctx, '#2e2e3a', null);
    ell(ctx, ct.x + 50, ct.y - 12, 14, 5); fs(ctx, '#f4e2b8', OUTL, 1.3);
    circ(ctx, ct.x + 50, ct.y - 18, 8); fs(ctx, '#ffb3c8', OUTL, 1.2);
    signBox('BATIDOS 1 MONEDA', ct.x + 150, ct.y - 18, 8, 84, '#fff4fb');
  }]);
  for (let k = 0; k < 6; k++) {
    const sx = ct.x + 26 + k * 44, sy = R(0, 4.35).y;
    list.push([sy, () => { rr(ctx, sx - 1.5, sy - 12, 3, 14, 1); fs(ctx, '#d8dce2'); ell(ctx, sx, sy - 13, 9, 4); fs(ctx, '#e8402a', OUTL, 1.5); }]);
  }
  // mesas redondas
  [R(3, 6), R(9, 6)].forEach(t => list.push([t.y, () => {
    ell(ctx, t.x, t.y + 2, 34, 8); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
    rr(ctx, t.x - 3, t.y - 26, 6, 26, 2); fs(ctx, '#d8dce2', OUTL, 1.4);
    ell(ctx, t.x, t.y - 28, 32, 11); fs(ctx, '#f4f1ea', OUTL, 2);
    ell(ctx, t.x, t.y - 28, 26, 8); ctx.strokeStyle = '#e8506a'; ctx.lineWidth = 2; ctx.stroke();
    circ(ctx, t.x - 8, t.y - 32, 3.5); fs(ctx, '#e8402a', OUTL, 1); rr(ctx, t.x + 4, t.y - 38, 5, 9, 1); fs(ctx, '#f2c230', OUTL, 1);
  }]));
}
