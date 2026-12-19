'use strict';
/* =========================================================
   THE LOST WATCH — Las investigaciones de 1955 y 1347
   1955: la gramola tiene un hueco sin disco. Hacen falta el disco 1347
         (isla del lago), una aguja (cabina del autocine) y el permiso de Lola.
   1347: además de hierro y cera, Maese Alonso necesita el plano que solo
         conoce Adrián, el preso... y él pone a prueba a quien lo pide.
   ========================================================= */
ERA1955.basketCoins = 2; ERA1347.basketCoins = 2;

/* ---------------- 1955: LA GRAMOLA MUDA ---------------- */
QUESTS[1] = {
  start: 'q2', done: 'q2done', title: 'Arreglar la gramola',
  all: '¡Lo tengo todo! Toca poner el disco en la gramola y marcar su número: 1 · 3 · ? · 7.',
  ready: 'Ya puedo poner el disco en la gramola.', next: () => '',
  items: [
    { flag: 'pfDisco', name: '💿 El disco de Valverde', hint: 'Falta un disco en la gramola. Rosa, la anciana de la plaza, sabrá quién se lo llevó.' },
    { flag: 'pfAguja', name: '🪡 La aguja nueva', hint: 'La aguja está rota. Paco, el de la gasolinera del autocine, entiende de aparatos.' },
    { flag: 'pfLola', name: '🤝 El permiso de Lola', hint: 'Lola no deja que nadie toque su gramola. Se gana su confianza con dos repartos, en días distintos, de 12 a 5 de la tarde.' },
  ],
};
const quest55 = () => chapter === 1 && flags.q2 && !bought;
const jukeboxReady = () => flags.pfDisco && flags.pfAguja;
function startQuest55() {
  flags.q2 = true;
  addDiary('q2', 'En la gramola de Lola brilla algo dorado, justo detrás del hueco de un disco que falta. Para abrirla necesito ese disco, una aguja nueva... y que Lola me deje tocarla.');
}
const _talkLolaQ = talkLola;
talkLola = function () {
  if (chapter === 1 && !flags.q2 && !bought && !flags.stoleDone && player.disguised) {
    lola.hop = 0.35; lola.dir = angleTo(lola, player);
    say(lola, '¿Te gusta mi gramola? Vino de la vieja relojería. Le falta un disco y tiene la aguja rota... y en ese hueco brilla algo que nadie ha podido sacar.', 6);
    say(lola, 'Pero las manos quietas, ¿eh? Ahí solo toca quien se lo gana. ¡Necesito ayuda con los repartos!', 5);
    startQuest55(); return;
  }
  _talkLolaQ();
};
// Tras dos repartos ya no regala la pieza: te deja abrir la gramola
lolaGift = function () {
  if (!flags.q2) startQuest55();
  if (!flags.pfLola) {
    emote(lola, '!');
    say(lola, 'Trabajas bien, cielo. Te dejo tocar la gramola: si consigues que suene el disco que falta, lo que hay dentro es tuyo.', 6);
    giveProof('pfLola', '🤝 Lola se fía de mí. <b>Tengo su permiso</b> para abrir la gramola.', 'Después de dos repartos, Lola me deja abrir la gramola. Si suena el disco que falta, lo que hay dentro es mío.');
    return;
  }
  if (jukeboxReady()) { say(lola, '¡Tienes el disco y la aguja! Venga, ponlo. El número es el de la funda.', 4); return; }
  say(lola, flags.pfDisco ? 'Sin aguja no suena. Paco, el de la gasolinera, arregla de todo.' : 'Falta el disco. Mi madre se sienta en la plaza y se acuerda de todo: pregúntale.', 4.5);
};
const _talkElderQ = talkElder;
talkElder = function () {
  if (!quest55() || !flags.rosaOld || flags.pfDisco || flags.rosaDisc || !player.disguised) { _talkElderQ(); return; }
  const e = elder; e.dir = angleTo(e, player); e.hop = 0.35; flags.rosaDisc = true; emote(e, '!');
  say(e, '¿El disco que falta? Se lo llevó Valverde en 1923. Decía que lo iba a guardar donde nadie llega andando: en la isla del lago, bajo una marca roja.', 7);
  addDiary('rosa_disc', 'Rosa dice que Valverde escondió el disco en la isla del Lago Azul, «bajo una marca roja». Nieves alquila barcas por 2 monedas.');
};
const _digIslandQ = digIsland;
digIsland = function () {
  const was = secrets.has('island');
  if (was && flags.pfDisco) { _digIslandQ(); return; }
  if (!was) _digIslandQ(); else { sfx('rustle'); say(player, 'Espera... en el fondo del hoyo hay algo más, plano y redondo.', 3); }
  if (!secrets.has('island')) return;
  giveProof('pfDisco', '💿 En el hoyo hay también un <b>disco de vinilo</b> envuelto en hule. En la funda pone: <i>«El vals del tiempo — n.º 1 · 3 · ░ · 7»</i>. El agua ha borrado una cifra.',
    'En la isla del lago estaba el disco de Valverde: «El vals del tiempo, n.º 1·3·?·7». Falta una cifra. De noche, la radio del escaparate pita unos números...');
};
const _talkPacoQ = talkPaco;
talkPaco = function (n) {
  if (!quest55() || !flags.pacoDone || flags.pfAguja) { _talkPacoQ(n); return; }
  n.hop = 0.35; n.dir = angleTo(n, player);
  if (!flags.needleHint) {
    flags.needleHint = true; emote(n, '!');
    say(n, '¿Una aguja de gramola? De esas ya no hacen... Pero en la cabina del autocine hay un tocadiscos viejo con una igual.', 5);
    say(n, 'De noche, con la película puesta, el proyeccionista ronca y la puerta se queda abierta. Yo no te he dicho nada.', 5);
    addDiary('paco_needle', 'Paco dice que en la cabina de proyección del autocine hay una aguja igual. De noche, durante la película, el proyeccionista duerme y la puerta queda abierta.');
    return;
  }
  say(n, 'La cabina está al sur de los coches. Ve cuando empiece la película, a partir de las ocho y media.', 4);
};
const _peekBoothQ = peekBooth;
peekBooth = function () {
  if (!flags.needleHint || flags.pfAguja || !movieOn()) { _peekBoothQ(); return; }
  if (!secrets.has('film')) _peekBoothQ();
  player.stealT = 1.6; player.reach = 0.5;
  giveProof('pfAguja', '🪡 Entre ronquido y ronquido, saco la <b>aguja</b> del tocadiscos viejo. Es igual que la de la gramola.', 'He cogido la aguja del tocadiscos de la cabina mientras el proyeccionista roncaba.');
};
const _renderJukeboxQ = renderJukebox;
renderJukebox = function (msg = '') {
  if (!msg && pieces < 2) {
    if (!jukeboxReady()) msg = 'Uno de los huecos está vacío. Detrás brilla algo dorado.';
    else msg = flags.pfLola ? 'El disco y la aguja están puestos. Falta marcar el número de la funda: 1 · 3 · ? · 7.' : '⚠️ Sin el permiso de Lola, llevarse lo de dentro es robar. ¡Y hará ruido!';
  }
  _renderJukeboxQ(msg);
};
const _jukeboxOpensQ = jukeboxOpens;
jukeboxOpens = function () {
  if (!flags.q2) startQuest55();
  if (!jukeboxReady()) {
    player.coins += 1; sfx('no'); room.songT = 1;
    say(player, flags.pfDisco ? 'El disco gira, pero la aguja está rota: no suena nada. Me devuelve la moneda.' : 'El brazo baja... y no encuentra ningún disco: ese hueco está vacío. Me devuelve la moneda.', 4);
    return;
  }
  if (!flags.pfLola) { _jukeboxOpensQ(); return; }        // sin permiso: robo
  const jb = R(9.95, 1.2); flags.lolaGift = true;
  playSong(1); sparkles(jb.x, jb.y, 14); puff(jb.x, jb.y + 10, 8, '#ffe6f2');
  setTimeout(() => {
    if (chapter !== 1 || bought) return;
    pieces = 2; bought = true; flags.jbOpen = true; sfx('win'); player.hop = 0.35; sparkles(player.x, player.y - 50, 12);
    addDiary('piece2', '¡La segunda pieza! Al sonar «El vals del tiempo», la gramola se ha abierto y Lola me la ha regalado. El reloj ha marcado un instante 1347.');
    setTimeout(showWin, 1600);
  }, 2600);
};
const _updateDinerQ = ROOMS1955.diner.update;
ROOMS1955.diner.update = dt => { _updateDinerQ(dt); heistNoise(lola, '¡Mi gramola! ¡Al ladrón! ¡POLICÍA!', dt); };

/* ---------------- 1347: EL PRIMER RELOJ DEL PUEBLO ---------------- */
QUESTS[2] = {
  start: 'alonsoAsk', done: 'bellLeave', title: 'El reloj de Maese Alonso',
  all: '¡Lo tengo todo! Toca volver al campanario.', ready: 'Toca volver al campanario.',
  next: () => '<b>🎯 Tocar las campanas</b><div>Maese Alonso me deja tirar de las cuerdas. Hay que tocarlas en su orden: el juglar canta los colores al anochecer y los monjes los tienen pintados en un libro.</div>',
  items: [
    { flag: 'gotIron', name: '🔩 Hierro dulce', hint: 'Hierro dulce: se lo pido a Bermudo, en la forja del castillo.' },
    { flag: 'gotWax', name: '🐝 Cera de abeja', hint: 'Cera: la tiene Fray Anselmo, en el monasterio.' },
    { flag: 'pfPlano', name: '📐 El plano de Adrián', hint: 'El plano de la última rueda: lo conoce Adrián, preso en el castillo. De noche se le oye por la reja.' },
  ],
};
const quest47 = () => chapter === 2 && flags.alonsoAsk && !bought;
// Con las tres cosas, Alonso acaba el reloj y te deja tocar las campanas
alonsoGift = function () {
  if (flags.bellLeave) { say(alonso, 'El reloj está listo. Tirad de las cuatro cuerdas en su orden, el de las horas del día, y echará a andar.', 4.5); return; }
  flags.bellLeave = true; emote(alonso, '!');
  say(alonso, '¡Hierro, cera y el plano! La última rueda encaja... Ya solo falta despertarlo. Os suelto las cuerdas: tocadlas en su orden, como las horas del día.', 7);
  say(alonso, 'El viajero dijo que, si un gnomo lo hacía sonar, la pieza dorada de dentro sería suya.', 5);
  addDiary('bell_leave', 'El reloj de Maese Alonso está acabado. Me deja tocar las campanas: si acierto el orden de los colores, la pieza dorada es mía.');
  saveGame();
};
BELT.tower = { npc: () => alonso, opens: 'el candado de las cuerdas del campanario' };
const _openBellsQ = openBells;
openBells = function () {
  if (pieces < 3 && !flags.bellLeave && !flags.clockKey) {
    sfx('no'); say(player, 'Las cuerdas están atadas con un candado. Maese Alonso lleva una llavecita en el cinturón...', 4);
    addDiary('ropes', 'Las cuerdas de las campanas tienen un candado. O ayudo a Maese Alonso a acabar su reloj, o le quito la llave del cinturón, de puntillas, mientras trabaja de espaldas.');
    return;
  }
  _openBellsQ();
  if (flags.bellLeave) player.stealT = 0;                // con permiso no es robar
};
const _renderBellsQ = renderBells;
renderBells = function (msg = '') {
  _renderBellsQ(msg || (flags.bellLeave ? '' : '⚠️ Sin el permiso de Maese Alonso, esto es robar. ¡Se oirá en todo el pueblo!'));
};
const _bellsOpenQ = bellsOpen;
bellsOpen = function () {
  if (!flags.bellLeave) { flags.guardCalled = time + 1; _bellsOpenQ(); flags.guardCalled = 0; return; }   // el aviso lo da Alonso al caer la pieza
  const gp = R(2, 0.6); flags.alonsoGift = true; camShake = 0.3; sparkles(gp.x, gp.y, 14);
  for (let k = 0; k < 4; k++) bellSound(k, 0.05, 0.6 + k * 0.5);
  say(alonso, '¡Tic, tac! ¡Anda! ¡Mi reloj anda! Tomad, la pieza del viajero es vuestra.', 5);
  setTimeout(() => {
    if (chapter !== 2 || bought) return;
    pieces = 3; bought = true; sfx('win'); player.hop = 0.35; sparkles(player.x, player.y - 50, 12);
    addDiary('piece3', '¡La tercera pieza! El primer reloj de Villarreloj ya hace tic-tac, y Maese Alonso me ha dado la pieza que guardaba para «un gnomo».');
    setTimeout(showWin, 1600);
  }, 2600);
};
const _updateTowerQ = ROOMS1347.tower.update;
ROOMS1347.tower.update = dt => { _updateTowerQ(dt); heistEars(alonso); heistNoise(alonso, '¡Mi mecanismo! ¡Ladrón! ¡GUARDIA!', dt); };

// ----- Adrián pone a prueba al gnomo -----
const QUIZ = [
  ['¿Cuántos huecos tiene el reloj que llevas?', ['Cinco', 'Tres', 'Doce']],
  ['¿En qué año desaparecí de Villarreloj?', ['1890', '1903', '1931']],
  ['¿Qué dejé para ti en la ermita del Bosque de los Lobos?', ['Unas monedas', 'Una llave', 'Un mapa']],
];
const absHour = () => day * 24 + hour;
let quizI = 0;
const _talkPrisonerQ = talkPrisoner;
talkPrisoner = function () {
  if (!quest47() || !isNight() || !secrets.has('prisoner') || flags.pfPlano) { _talkPrisonerQ(); return; }
  if (flags.quizWait && absHour() < flags.quizWait) { say(player, 'Adrián ya no contesta. Mañana por la noche lo intento otra vez.', 3); return; }
  state = 'shop'; setDuck(0.5); sfx('note'); quizI = 0; renderQuiz();
};
function renderQuiz() {
  const [q, opts] = QUIZ[quizI];
  showScreen(`<h2>🕳️ La voz de la reja</h2>
    <p>«El plano solo se lo doy al gnomo del reloj. Demuéstrame que eres tú.»</p>
    <p><b>${quizI + 1}/3 · ${q}</b></p>
    ${[...opts].sort(() => Math.random() - 0.5).map(o => `<button data-q="${o}">${o}</button>`).join(' ')}
    <p><button id="shopClose" class="secondary">Ahora no lo sé</button></p>`);
  document.querySelectorAll('[data-q]').forEach(b => b.onclick = () => answerQuiz(b.dataset.q));
  $('shopClose').onclick = closeShop;
}
function answerQuiz(a) {
  if (state !== 'shop') return;
  if (a !== QUIZ[quizI][1][0]) {
    flags.quizWait = absHour() + 12; closeShop(); sfx('no');
    say(player, '«No... Tú no eres quien espero.» Y se ha callado. Tendré que buscar la respuesta y volver mañana por la noche.', 5);
    addDiary('quiz_fail', 'Adrián me hace preguntas para saber si soy el gnomo del reloj, y he fallado. Las respuestas están en mis notas: el dibujo del campanario, el año en que desapareció y la ermita del Bosque de los Lobos.');
    return;
  }
  sfx('coin');
  if (++quizI < QUIZ.length) { renderQuiz(); return; }
  closeShop();
  giveProof('pfPlano', '📐 Por la reja sale un pergamino enrollado: <b>el plano de la última rueda</b>.<br><i>«Eres tú. Dáselo a Alonso. Y date prisa: el encapuchado también lo busca.» — Adrián</i>',
    'Adrián me ha reconocido y me ha pasado por la reja el plano de la última rueda del reloj de Maese Alonso.');
}
