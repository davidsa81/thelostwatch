'use strict';
/* =========================================================
   THE LOST WATCH — Capítulo 1: las tres pruebas de Valverde
   El relojero no vende la pieza a cualquiera: hay que demostrarle que
   conoces a su maestro con tres recuerdos (pueblo, bosque y granja).
   También se puede robar, pero la llave la lleva él en el cinturón.
   ========================================================= */
ERA1920.price = 10;
ERA1920.basketCoins = 1;      // robar cestas ya no paga la pieza de una vuelta

const PROOFS = [
  { flag: 'pfRosa', name: '✉️ La carta de Valverde', hint: 'La panadera lo conoció de niña. Se gana su confianza repartiendo pan por la mañana.' },
  { flag: 'pfBruno', name: '🧭 El compás de Valverde', hint: 'Bruno, el leñador del Bosque Viejo, lo veía pasar todos los días.' },
  { flag: 'pfTomasa', name: '⏳ El reloj de arena de Valverde', hint: 'En la Granja del Molino, Valverde durmió en el pajar. Tomasa sabrá algo.' },
];
// Una investigación por época (las de 1955 y 1347 se añaden desde quest2.js)
const QUESTS = [{ start: 'q1', done: 'q1done', title: 'Recuerdos de Valverde', items: PROOFS, all: '¡Los tengo todos! Toca hablar con el relojero.',
  ready: 'Ya puedo volver a hablar con el relojero.', next: () => `<b>🎯 Volver a la relojería</b><div>Comprar la pieza por ${price()} monedas.</div>` }];
const proofCount = () => QUESTS[chapter].items.filter(p => flags[p.flag]).length;
const inDiary = id => diary.some(d => d.id === id);
const questOn = () => chapter === 0 && flags.q1 && !bought;

// Espera a que se cierre la conversación antes de enseñar el hallazgo
function afterTalk(fn) {
  const c = chapter;
  const go = () => {
    if (chapter !== c || state === 'intro' || state === 'story') return;
    if (state !== 'play' || dlg.open || dlg.queue.length) { setTimeout(go, 150); return; }
    fn();
  };
  setTimeout(go, 50);
}
function giveProof(flag, clueText, diaryText) {
  flags[flag] = true;                     // se apunta ya, aunque se cierre el juego a media conversación
  addDiary(flag, diaryText); saveGame();
  afterTalk(() => {
    sfx('win'); player.hop = 0.35; sparkles(player.x, player.y - 50, 12);
    const n = proofCount();
    clue(`${clueText}<br><br><b>Llevo ${n} de 3.</b> ${n === 3 ? QUESTS[chapter].ready : ''}`);
  });
}

// ---------- EL RELOJERO ----------
const _talkClockmakerQ = talkClockmaker;
talkClockmaker = function () {
  if (chapter !== 0 || bought || flags.stoleDone || !player.disguised || flags.q1done) { _talkClockmakerQ(); return; }
  clockmaker.hop = 0.35; clockmaker.dir = angleTo(clockmaker, player);
  if (!flags.q1) {
    flags.q1 = true; emote(clockmaker, '!');
    say(clockmaker, '¿La pieza dorada? No está en venta. Era de mi maestro, Adrián Valverde. Solo se la daré a quien me demuestre que de verdad sabe quién fue.', 6);
    say(clockmaker, 'Tráigame tres recuerdos suyos: uno del pueblo, otro del bosque y otro de la granja. Entonces hablaremos.', 6);
    addDiary('q1', 'El relojero no vende la pieza: era de su maestro, Adrián Valverde. Quiere tres recuerdos suyos: uno del pueblo, otro del bosque y otro de la granja.');
    return;
  }
  const n = proofCount();
  if (n < 3) {
    const p = PROOFS.find(q => !flags[q.flag]);
    say(clockmaker, `${n ? `Lleva ${n} de 3 recuerdos.` : 'Aún no me ha traído ningún recuerdo del maestro.'} ${p.hint}`, 6);
    return;
  }
  flags.q1done = true; emote(clockmaker, '!');
  say(clockmaker, 'La carta, el compás, el reloj de arena... Son suyos, no hay duda. El maestro dijo que un día vendría alguien «de otro tiempo». Era usted.', 6);
  say(clockmaker, `La pieza es suya. Deme solo ${price()} monedas para arreglar el reloj grande y estamos en paz.`, 5);
  addDiary('q1done', 'El relojero ha reconocido los tres recuerdos de Valverde. Me da la pieza por unas pocas monedas, para arreglar su reloj de pie.');
  saveGame();
};

// ---------- PUEBLO: Rosa, la panadera ----------
const _talkBakerQ = talkBaker;
talkBaker = function () {
  if (!questOn() || flags.pfRosa || !player.disguised || job.active) { _talkBakerQ(); return; }
  if (!inDiary('job_done')) {
    if (flags.rosaAsk) { _talkBakerQ(); return; }
    baker.hop = 0.35; baker.dir = angleTo(baker, player); flags.rosaAsk = true;
    say(baker, '¿Valverde? De él no hablo con cualquiera. Ayúdame con un reparto, de los de por la mañana, y te cuento.', 5);
    addDiary('rosa_ask', 'La panadera conoció a Valverde, pero antes quiere que le haga un reparto de pan completo. Los da a primera hora (antes de las 11).');
    return;
  }
  baker.hop = 0.35; baker.dir = angleTo(baker, player);
  if (!secrets.has('photo')) { say(baker, 'Te lo has ganado. ¿Ves la foto de la pared? Mírala bien y luego hablamos.', 4); return; }
  flags.rosaTold = true; emote(baker, '…');
  say(baker, 'La niña de la foto soy yo. Ese señor venía «de muy lejos» y tenía un reloj como el tuyo. Me dejó una carta para su aprendiz... y nunca me atreví a dársela. Llévasela tú.', 7);
  giveProof('pfRosa', '✉️ La carta de Valverde, sin abrir desde 1903:<br><i>«Querido aprendiz: no llores por mí. No me he ido, solo voy por delante. Guarda la pieza hasta que alguien pequeño venga a buscarla.» — A.V.</i>',
    'Rosa, la panadera, me ha dado una carta de Valverde para su aprendiz: «Guarda la pieza hasta que alguien pequeño venga a buscarla».');
};

// ---------- BOSQUE: Bruno y el círculo de piedras ----------
const _talkBrunoQ = talkBruno;
talkBruno = function (n) {
  if (!questOn() || !flags.brunoMet || flags.pfBruno) { _talkBrunoQ(n); return; }
  n.hop = 0.35; n.dir = angleTo(n, player);
  if (flags.brunoHint) { say(n, 'Ya te lo dije: si las piedras fueran un reloj, con las doce arriba, cava donde marcan las tres. Y no me destroces el claro.', 5); return; }
  if (player.inv.mush < 3) {
    say(n, '¿Valverde? Algo enterró por aquí, sí. Pero con el estómago vacío no me acuerdo. Tráeme 3 setas para el guiso.', 5);
    addDiary('bruno_ask', 'Bruno sabe dónde enterró algo Valverde, pero quiere 3 setas a cambio. Crecen por todo el bosque.');
    return;
  }
  player.inv.mush -= 3; flags.brunoHint = true; emote(n, '!'); sfx('cloth');
  say(n, 'Ahora sí. Lo vi cavar en el círculo de piedras, al suroeste. Decía: «Si esto fuera un reloj, con las doce arriba, yo lo escondería a las tres».', 7);
  addDiary('bruno_hint', 'Pista de Bruno: en el círculo de piedras del suroeste, Valverde enterró algo. «Si esto fuera un reloj, con las doce arriba, yo lo escondería a las tres».');
  saveGame();
};
const STONE_AT_THREE = 0;     // STONES[0] es la piedra del este
function digStone(i) {
  (flags.dug = flags.dug || []).push(i);
  player.reach = 0.6; sfx('rustle'); player.stamina = 0; camShake = 0.12;
  puff(player.x, player.y - 8, 10, '#8a6a4a');
  if (i !== STONE_AT_THREE) {
    hour += 0.5; if (hour >= 24) { hour -= 24; day++; }
    say(player, 'Media hora cavando... y solo tierra y lombrices. Aquí no es. Las doce, arriba; las tres...', 3);
    return;
  }
  emote(player, '!');
  giveProof('pfBruno', '🧭 A dos palmos bajo la piedra aparece una caja de hojalata. Dentro, un <b>compás de relojero</b> con una dedicatoria: <i>«A.V. — Mide dos veces, viaja una»</i>.',
    'Bajo la piedra de «las tres» estaba el compás de relojero de Valverde. Lleva grabado: «Mide dos veces, viaja una».');
}
STONES.forEach(([x, y], i) => BOSQUE.spots.push({ type: 'dig', at: [x, y + 0.3], label: 'Cavar', fn: () => digStone(i),
  when: () => questOn() && flags.brunoHint && !flags.pfBruno && !(flags.dug || []).includes(i) }));

// ---------- GRANJA: Tomasa y la placa del molino ----------
const _talkTomasaQ = talkTomasa;
talkTomasa = function (n) {
  if (!questOn() || !flags.tomasaMet || flags.eggJob || flags.pfTomasa) { _talkTomasaQ(n); return; }
  n.hop = 0.35; n.dir = angleTo(n, player);
  if (!inDiary('eggs_done')) {
    if (!flags.tomasaAsk) {
      flags.tomasaAsk = true;
      say(n, '¿El relojero Valverde? Mi abuelo guardó una cosa suya. Échame una mano con los huevos alguna mañana y hablamos.', 5);
      addDiary('tomasa_ask', 'El abuelo de Tomasa guardó algo de Valverde. Primero quiere que le ayude a recoger huevos, por la mañana (antes de la una).');
      return;
    }
    if (hour >= 6 && hour < 13) { const av = flags.tomasaAV; flags.tomasaAV = true; _talkTomasaQ(n); flags.tomasaAV = av; return; }
    say(n, 'Las gallinas ponen por la mañana. Ven antes de la una y buscamos esos huevos.', 4); return;
  }
  if (!secrets.has('mill')) {
    say(n, 'Mi abuelo me hizo prometer que solo se lo daría a quien supiera qué pone en la placa del molino. Está en un aspa: solo se lee cuando se paran.', 6);
    addDiary('tomasa_mill', 'Tomasa solo me dará el recuerdo de Valverde si sé qué pone en la placa del molino. Está en un aspa, y las aspas solo se paran cuando no sopla el viento.');
    return;
  }
  flags.tomasaAV = true; emote(n, '!');
  say(n, '«Lo que el tiempo pierde, el viento lo devuelve»... ¡Eso es! Toma. El relojero se lo dejó a mi abuelo por las noches que durmió en el pajar.', 6);
  giveProof('pfTomasa', '⏳ Un pequeño <b>reloj de arena</b> de latón. La arena cae... hacia arriba. En la base pone: <i>«A.V. — Cinco piezas, cinco tiempos»</i>.',
    'Tomasa me ha dado el reloj de arena de Valverde. La arena cae hacia arriba. En la base pone: «Cinco piezas, cinco tiempos».');
};

// ---------- LA RUTA DEL LADRÓN ----------
// La llave cuelga del cinturón del relojero: hay que acercarse de puntillas mientras trabaja de espaldas.
const heist = { noise: 0, rung: false, alarm: false };
const BELT = { clockshop: { npc: () => clockmaker, opens: 'la vitrina' } };     // quién lleva una llave en el cinturón
const beltBusy = n => npcAI && npcAI.mode === 'back' && Math.sin(n.dir) < 0 && dist(n, R(...room.back)) < 10;
function pickKey() {
  const B = BELT[room.id], n = B.npc();
  if (!beltBusy(n)) { sfx('no'); say(player, 'Ahora no: me vería.', 1.6); return; }
  flags.clockKey = true; player.reach = 0.5; player.stealT = 1.6; sfx('coin'); sparkles(n.x, n.y - 24, 4);
  say(player, '¡La llave es mía! Ni se ha enterado...', 1.8);
  addDiary('clock_key', `Le he quitado la llavecita dorada del cinturón ${chapter ? 'a Maese Alonso' : 'al relojero'} mientras trabajaba. Abre ${B.opens}.`);
}
// oye los pasos: detrás del mostrador hay que ir de puntillas
function heistEars(n) {
  const A = npcAI;
  if (A.mode === 'back' && !player.hidden && player.moving && !player.sneaking && behindCounter() && dist(n, player) < 150) {
    A.mode = 'front'; A.t = 5; A.cool = 0; n.dir = angleTo(n, player);
  }
}
// al coger la pieza hay ruido: hay que esconderse o salir corriendo
function heistNoise(n, text, dt) {
  if (!flags.stolePiece || flags.stoleDone) { heist.noise = 0; heist.rung = heist.alarm = false; return; }
  if (!heist.rung) { heist.rung = true; heist.noise = 0.8; }
  if (heist.noise > 0 && (heist.noise -= dt) <= 0) {
    const A = npcAI; heist.alarm = true; A.mode = 'front'; A.t = 8; A.cool = 8;
    n.raise = 1.3; n.hop = 0.35; emote(n, '!'); sfx('hey'); say(n, text, 2.6); callGuard();
  }
}
const _roomInteractablesQ = roomInteractables;
roomInteractables = function () {
  const list = _roomInteractablesQ();
  const B = BELT[room.id];
  if (B && !flags.clockKey && !bought && npcAI.mode === 'back') list.push({ x: B.npc().x, y: B.npc().y, label: 'Quitar la llave', fn: pickKey });
  return list;
};
const _openVitrinaQ = openVitrina;
openVitrina = function () {
  if (!flags.clockKey) {
    sfx('no'); say(player, 'La vitrina está cerrada con llave. Dentro brilla algo dorado... El relojero lleva una llavecita colgada del cinturón.', 4);
    addDiary('vitrina', 'La pieza está en la vitrina de la relojería, cerrada. La llave la lleva el relojero en el cinturón. Si me acercara de puntillas mientras trabaja de espaldas...');
    return;
  }
  _openVitrinaQ();
};
ROOMS1920.clockshop.update = dt => { heistEars(clockmaker); heistNoise(clockmaker, '¡Mi vitrina! ¡Ladrón! ¡GUARDIA!', dt); };
// Al salir con la pieza y la alarma dada, el guardia más cercano te persigue: hay que despistarlo
function thiefChase() {
  if (!heist.alarm) return false;
  heist.alarm = false;
  const g = guards.filter(q => !q.inRoom).sort((a, b) => dist(a, player) - dist(b, player))[0];
  if (!g) return false;
  setState(g, 'chase'); g.lastSeen = { x: player.x, y: player.y }; g.lost = -4; g.alert = 1; g.hop = 0.35; emote(g, '!');
  say(g, '¡Alto, ladrón!'); sfx('alert');
  return true;
}
const _drawPersonQ = drawPerson;
drawPerson = function (e, L, alpha) {
  _drawPersonQ(e, L, alpha);
  const B = BELT[scene];
  if (!B || e !== B.npc() || flags.clockKey || bought) return;
  const x = e.x + 13, y = e.y - 18 + Math.sin(time * 3);
  circ(ctx, x, y, 3.6); ctx.strokeStyle = '#f2c94a'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.fillStyle = '#f2c94a'; ctx.fillRect(x - 1.1, y + 3, 2.2, 10); ctx.fillRect(x, y + 9, 4, 2);
};

// ---------- DIARIO: lo que falta ----------
const _openDiaryQ = openDiary;
openDiary = function () {
  _openDiaryQ();
  const box = $('diaryQuest');
  const Q = QUESTS[chapter];
  if (!Q || !flags[Q.start] || bought || state !== 'diary') { box.style.display = 'none'; return; }
  box.style.display = 'block';
  box.innerHTML = flags[Q.done] ? Q.next()
    : `<b>🎯 ${Q.title} · ${proofCount()}/3</b>` + Q.items.map(p => flags[p.flag] ? `<div class="done">☑ ${p.name}</div>` : `<div>☐ ${p.hint}</div>`).join('')
      + (proofCount() === 3 ? `<div><b>${Q.all}</b></div>` : '');
};
