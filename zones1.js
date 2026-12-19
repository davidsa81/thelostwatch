'use strict';
/* =========================================================
   THE LOST WATCH — Capítulo 1: fuera del pueblo
   Bosque Viejo (al oeste) y Granja del Molino (al este, cruzando el puente).
   ========================================================= */

// ---------- El pueblo se abre por los dos extremos del camino ----------
Object.assign(ERA1920, {
  zoneName: 'Villarreloj',
  exitTiles: [[0, 16], [0, 17], [47, 16], [47, 17]],
  exits: { W: { to: 'bosque', at: [45.3, 17], sign: [1.6, 15.3] }, E: { to: 'granja', at: [2.3, 17], sign: [46.6, 15.3] } },
  secretsTotal: 12,
});
ERA1920.sell.mush = 2;
ERA1920.looks = Object.assign(ERA1920.looks || {}, {
  bruno: { skin: '#e2b088', hair: '#6a3a1a', top: '#b5402e', acc: '#2a2a2a', pants: '#4a3b2c', shoes: '#3a2a1a', mustache: true, hat: 'cap', hatCol: '#3a5a3a', vest: true },
  tomasa: { skin: '#f0c39a', hair: '#8a5a2a', top: '#7fa65a', acc: '#efe6d0', pants: '#6a4a3a', shoes: '#3a2a1a', dress: true, apron: true, bun: true },
  ranger: { skin: '#e8b98f', hair: '#3a2a1a', top: '#5a6a3a', acc: '#c8a24a', pants: '#3a3a2a', shoes: '#1a1a1a', hat: 'cap', hatCol: '#4a5a2a', uniform: true, mustache: true },
});

/* ---------------- BOSQUE VIEJO ---------------- */
const STONES = [[13, 26.6], [12.1, 28.4], [10, 29.2], [7.9, 28.4], [7, 26.6], [7.9, 24.8], [10, 24], [12.1, 24.8]];
const BOSQUE = {
  zoneName: 'Bosque Viejo', ascii: MAPS.bosque, forest: 0.55, seed: 11, trailAlpha: 0.5, grass: '#7fb85e',
  diary: 'Al oeste del pueblo empieza el Bosque Viejo. Los senderos se enredan y los árboles tapan el cielo.',
  start: [45.3, 17],
  exits: { E: { to: 'town', at: [1.8, 17], sign: [45.6, 15.2] } },
  houses: [{ roof: '#6a4a2a', wall: '#a8784a', planks: true }],
  collect: { kind: 'mush', inv: 'mush', emoji: '🍄', color: '#efe4d2', full: 'No me caben más setas en los bolsillos.', fullBag: 'La cesta está llena de setas.',
    diary: 'En el bosque crecen setas. En el pueblo seguro que alguien me las compra.' },
  guardLook: 'ranger',
  guards: [[[44.5, 17], [33, 17], [24.5, 19.5], [20.5, 23.5], [14.5, 24.5], [20.5, 23.5], [24.5, 19.5], [33, 17]]],
  npcs: [{ id: 'bruno', at: [28.6, 16.7], look: 'bruno', hours: [7, 20], face: Math.PI / 2, talk: n => talkBruno(n), seed: 12 }],
  blocks: [[28, 13], [10, 26], [38, 27], ...STONES.map(([x, y]) => [Math.floor(x), Math.floor(y)])],
  props: [
    { at: [28.6, 13.9], draw: drawWoodpile },
    { at: [19.4, 17.6], draw: drawStump },
    { at: [10.5, 26.9], draw: drawSundial },
    ...STONES.map(at => ({ at, draw: drawMenhir })),
    { at: [38.5, 27.9], draw: drawWell },
    { at: [41.5, 7.6], draw: drawCamp, dy: -6 },
  ],
  spots: [
    { type: 'sundial', at: [10.5, 27.6], fn: readSundial },
    { type: 'well', at: [38.5, 28.6], fn: useWell },
    { type: 'camp', at: [41.5, 8.3], fn: readCamp },
    { type: 'cabin', at: [24.5, 16.4], fn: knockCabin, label: 'Llamar' },
  ],
  lights(L) { if (isNight()) L.push([41.5 * TILE, 7.2 * TILE, 110, 0.9]); },
  update(dt) {
    // luciérnagas de noche
    if (darkness() > 0.6 && Math.random() < dt * 3) emit('spark', player.x + (Math.random() - .5) * 500, player.y + (Math.random() - .5) * 320, { vx: (Math.random() - .5) * 20, vy: -8, life: 1.6, size: 3 });
  },
};
function talkBruno(n) {
  n.hop = 0.35; n.dir = angleTo(n, player);
  if (!flags.brunoMet) {
    flags.brunoMet = true;
    say(n, '¿Un gnomo en mi bosque? Me da igual cómo vistas, barbas: aquí los árboles no van con el cuento.', 4.5);
    addDiary('bruno', 'En el Bosque Viejo vive Bruno, un leñador gruñón. A él le da igual cómo vista.');
    return;
  }
  if (secrets.has('sundial') && !flags.brunoAV) {
    flags.brunoAV = true; emote(n, '!');
    say(n, '¿Valverde? Venía cada día a mediodía a mirar la sombra de las piedras. Decía que el sol es el reloj más viejo del mundo.', 6);
    addDiary('bruno_av', 'Bruno conoció a Valverde: iba cada día a mediodía al círculo de piedras a «mirar la sombra».');
    return;
  }
  if (player.inv.mush >= 3) {
    const k = player.inv.mush; player.inv.mush = 0; player.coins += k * 2; sfx('win'); flyCoins(n.x, n.y - 30, Math.min(6, k * 2));
    say(n, `¡Setas! Para mi guiso. Toma, ${k * 2} monedas.`, 3); saveGame(); return;
  }
  say(n, pick(['Al norte hay un lago. Los peces gordos pican al amanecer.',
    'Las piedras del claro del suroeste son un reloj de sol. Mi abuelo decía que a mediodía «despierta».',
    'En el pozo viejo hay algo que brilla. Yo ahí no meto la mano.',
    'Alguien acampa por el nordeste, entre los árboles. No me gusta nada.',
    'Si me traes setas, te las compro. Tres por lo menos.']), 4);
}
function knockCabin() {
  const b = zn('bruno');
  sfx('door');
  if (b && b.away) say(player, 'Al otro lado de la puerta se oyen ronquidos.', 2.2);
  else say(player, 'La puerta está atrancada. Bruno no deja entrar a nadie.', 2.2);
}
function readSundial() {
  sfx('note');
  if (darkness() > 0.5) { say(player, 'Un reloj de sol... de noche no sirve de mucho.', 2.4); return; }
  addDiary('sundial_seen', 'En un claro del suroeste del bosque hay un círculo de piedras con un reloj de sol en el centro.');
  if (secrets.has('sundial') || hour < 11.5 || hour >= 12.5) { say(player, `Un reloj de sol de piedra. La sombra marca las ${Math.floor(hour)}.`, 2.6); return; }
  emote(player, '!'); player.coins += 5; sparkles(player.x, player.y - 40, 10); camShake = 0.15;
  toast('☀️ Mediodía: la sombra cae justo sobre una de las piedras. Debajo hay un hueco con <b>5 monedas</b> y una nota:<br><i>«El tiempo se esconde donde cae la sombra.» — A.V.</i>', 8000);
  addDiary('sundial', 'A mediodía, la sombra del reloj de sol señaló una piedra del círculo. Debajo, 5 monedas y una nota de A.V.: «El tiempo se esconde donde cae la sombra».');
  addSecret('sundial');
}
function useWell() {
  if (secrets.has('well')) { say(player, 'Solo se ve agua oscura... y mi reflejo.', 2); return; }
  if (!player.inv.rod) {
    sfx('rustle'); say(player, 'Ahí abajo brilla algo metálico... pero no llego ni de broma.', 3);
    addDiary('well_seen', 'En el fondo del pozo viejo del bosque brilla algo. Necesito algo largo para alcanzarlo.');
    return;
  }
  sfx('cloth'); player.reach = 0.6; emote(player, '!');
  setTimeout(() => {
    sfx('note'); player.coins += 3; sparkles(player.x, player.y - 40, 8);
    toast('🪣 Con la caña de pescar enganchas una cajita de lata. Dentro hay <b>3 monedas</b> y un engranaje diminuto con una inscripción: <b>«A.V. — pieza de prueba»</b>.', 7500);
    addDiary('well', 'He pescado en el pozo una cajita de A.V. con un engranaje de prueba. Valverde fabricaba piezas para el reloj... ¿o lo estaba reparando?');
    addSecret('well');
  }, 900);
}
function readCamp() {
  if (secrets.has('camp')) { say(player, isNight() ? 'La hoguera arde... pero aquí no hay nadie.' : 'Las cenizas están frías.', 2); return; }
  sfx('note'); emote(player, '!');
  toast('🔥 Restos de una hoguera y una manta raída. Entre las cenizas, una hoja medio quemada:<br><i>«...el gnomo ya ha llegado. Tengo que reunir las piezas antes que él...»</i>', 8000);
  addDiary('camp', 'En un claro escondido del bosque alguien ha acampado. Una hoja quemada dice: «...el gnomo ya ha llegado. Tengo que reunir las piezas antes que él...». ¿Habla de mí?');
  addSecret('camp');
}
// --- dibujos del bosque ---
function drawWoodpile(p) {
  ell(ctx, p.x, p.y + 4, 30, 7); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  [[-18, -4], [0, -4], [18, -4], [-9, -18], [9, -18], [0, -31]].forEach(([x, y]) => {
    rr(ctx, p.x + x - 9, p.y + y - 7, 18, 14, 6); fs(ctx, '#9a6a3a', OUTL, 1.6);
    circ(ctx, p.x + x + 5, p.y + y, 5.5); fs(ctx, '#e8c08a', OUTL, 1.2); circ(ctx, p.x + x + 5, p.y + y, 2.4); ctx.strokeStyle = '#b8864a'; ctx.lineWidth = 1; ctx.stroke();
  });
}
function drawStump(p) {
  ell(ctx, p.x + 2, p.y + 4, 18, 5); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  rr(ctx, p.x - 15, p.y - 16, 30, 20, 6); fs(ctx, '#8a5a33', OUTL, 1.8);
  ell(ctx, p.x, p.y - 16, 15, 6); fs(ctx, '#e3b882', OUTL, 1.6); ell(ctx, p.x, p.y - 16, 8, 3); ctx.strokeStyle = '#b8864a'; ctx.lineWidth = 1; ctx.stroke();
  ctx.save(); ctx.translate(p.x + 4, p.y - 22); ctx.rotate(0.5);
  rr(ctx, -2, -22, 4, 24, 2); fs(ctx, '#b07a48', OUTL, 1.2);
  ctx.beginPath(); ctx.moveTo(-2, -22); ctx.lineTo(-12, -26); ctx.lineTo(-12, -14); ctx.lineTo(-2, -15); ctx.closePath(); fs(ctx, '#aab0b8', OUTL, 1.3);
  ctx.restore();
}
function drawMenhir(p) {
  ell(ctx, p.x + 3, p.y + 4, 14, 5); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(p.x - 12, p.y + 3); ctx.quadraticCurveTo(p.x - 15, p.y - 30, p.x - 3, p.y - 46); ctx.quadraticCurveTo(p.x + 12, p.y - 40, p.x + 12, p.y + 3); ctx.closePath();
  fs(ctx, '#9aa0a8', OUTL, 2);
  ell(ctx, p.x - 3, p.y - 30, 4, 9); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fill();
  ctx.globalAlpha = 0.5; ell(ctx, p.x + 4, p.y - 8, 6, 4); ctx.fillStyle = '#6a8a4a'; ctx.fill(); ctx.globalAlpha = 1;
}
function drawSundial(p) {
  ell(ctx, p.x, p.y + 2, 24, 8); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  rr(ctx, p.x - 10, p.y - 22, 20, 24, 3); fs(ctx, '#b5b0a6', OUTL, 1.8);
  ell(ctx, p.x, p.y - 24, 22, 9); fs(ctx, '#d6d0c4', OUTL, 2);
  ctx.strokeStyle = '#8a857c'; ctx.lineWidth = 1;
  for (let k = 0; k < 12; k++) { const a = Math.PI + (k / 11) * Math.PI; ctx.beginPath(); ctx.moveTo(p.x + Math.cos(a) * 14, p.y - 24 + Math.sin(a) * 5.5); ctx.lineTo(p.x + Math.cos(a) * 19, p.y - 24 + Math.sin(a) * 7.5); ctx.stroke(); }
  // sombra según la hora del día
  if (darkness() < 0.6) {
    const a = Math.PI + clamp((hour - 6) / 12, 0, 1) * Math.PI, noon = hour >= 11.5 && hour < 12.5;
    ctx.strokeStyle = noon ? 'rgba(40,20,10,.75)' : 'rgba(40,30,20,.45)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(p.x, p.y - 24); ctx.lineTo(p.x - Math.cos(a) * 18, p.y - 24 - Math.sin(a) * 7); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(p.x - 1, p.y - 24); ctx.lineTo(p.x + 1, p.y - 24); ctx.lineTo(p.x + 1, p.y - 36); ctx.closePath(); fs(ctx, '#8a857c', OUTL, 1.2);
}
function drawWell(p) {
  ell(ctx, p.x + 2, p.y + 4, 26, 8); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  [-20, 20].forEach(o => { rr(ctx, p.x + o - 2.5, p.y - 62, 5, 50, 2); fs(ctx, '#7a5232'); });
  ctx.beginPath(); ctx.moveTo(p.x - 28, p.y - 56); ctx.lineTo(p.x, p.y - 74); ctx.lineTo(p.x + 28, p.y - 56); ctx.closePath(); fs(ctx, '#8a4a32', OUTL, 2);
  ctx.strokeStyle = '#d8c8a0'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p.x, p.y - 60); ctx.lineTo(p.x, p.y - 34); ctx.stroke();
  rr(ctx, p.x - 5, p.y - 36, 10, 9, 2); fs(ctx, '#8a8f99', OUTL, 1.2);
  rr(ctx, p.x - 24, p.y - 24, 48, 26, 8); fs(ctx, '#a8a29a', OUTL, 2);
  ctx.strokeStyle = 'rgba(60,50,40,.4)'; ctx.lineWidth = 1;
  for (let y = -16; y < 0; y += 8) for (let x = -22 + ((y / 8) % 2 ? 6 : 0); x < 22; x += 12) { ctx.strokeRect(p.x + x, p.y + y, 12, 8); }
  ell(ctx, p.x, p.y - 24, 22, 6); fs(ctx, '#1e2a30', OUTL, 1.8);
  if (!secrets.has('well') && Math.sin(time * 2.3) > 0.6) { circ(ctx, p.x + 5, p.y - 24, 1.8); ctx.fillStyle = '#ffe9a0'; ctx.fill(); }
}
function drawCamp(p) {
  const lit = isNight();
  ell(ctx, p.x + 26, p.y + 2, 16, 7); fs(ctx, '#7a5a8a', OUTL, 1.4);   // manta
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; ell(ctx, p.x + Math.cos(a) * 13, p.y + Math.sin(a) * 6, 5, 3.5); fs(ctx, '#8d8f99', OUTL, 1.2); }
  rr(ctx, p.x - 11, p.y - 4, 22, 5, 2); fs(ctx, '#6a4426', OUTL, 1.2);
  if (lit) {
    const f = Math.sin(time * 14) * 2;
    ctx.beginPath(); ctx.moveTo(p.x - 7, p.y - 2); ctx.quadraticCurveTo(p.x - 6, p.y - 18 + f, p.x, p.y - 24 - f); ctx.quadraticCurveTo(p.x + 6, p.y - 16, p.x + 7, p.y - 2); ctx.closePath(); fs(ctx, '#ff9a3c', '#c0502a', 1.2);
    ctx.beginPath(); ctx.moveTo(p.x - 3, p.y - 2); ctx.quadraticCurveTo(p.x, p.y - 12 - f, p.x + 3, p.y - 2); ctx.closePath(); ctx.fillStyle = '#ffe08a'; ctx.fill();
    if (Math.random() < 0.15) emit('spark', p.x, p.y - 20, { vx: (Math.random() - .5) * 20, vy: -40, life: 0.8, size: 3 });
  } else { ell(ctx, p.x, p.y - 2, 8, 3); ctx.fillStyle = '#4a4a4a'; ctx.fill(); }
}

/* ---------------- GRANJA DEL MOLINO ---------------- */
const EGG_PTS = [[12.5, 8.5], [25.5, 8.4], [5.5, 15.5], [19.5, 15.6], [33.5, 15.5], [8.5, 18.5], [24.5, 18.5], [36.5, 18.5], [10.5, 28.5], [29.5, 4.5]];
let chickens = [];
const GRANJA = {
  zoneName: 'Granja del Molino', ascii: MAPS.granja, forest: 0.7, seed: 23, trailAlpha: 0.4, grass: '#93c86c',
  diary: 'Al este, cruzando el puente, está la Granja del Molino: trigales, un granero rojo y un molino de viento enorme.',
  start: [2.3, 17],
  exits: { W: { to: 'town', at: [46.3, 17], sign: [1.6, 15.3] } },
  houses: [{ roof: '#b4503c', wall: '#f1e4c8' }, { roof: '#7a3226', wall: '#c0503a', sign: 'GRANJA LA ESPIGA', planks: true }],
  guards: [[[3, 17], [27.5, 17], [30.5, 15], [30.5, 7.5], [35, 7]]],
  npcs: [{ id: 'tomasa', at: [11.6, 15.4], look: 'tomasa', hours: [6, 20], face: Math.PI / 2, talk: n => talkTomasa(n), seed: 13 }],
  blocks: [[36, 3, 3, 3], [9, 23]],
  props: [
    { at: [37.5, 6], draw: drawWindmill },
    { at: [9.5, 23.8], draw: drawScarecrow },
  ],
  spots: [
    { type: 'mill', at: [37.5, 6.5], fn: lookMill },
    { type: 'scarecrow', at: [9.5, 24.6], fn: lookScarecrow },
  ],
  mapIcons: [[[37.5, 4.5], '🌬️']],
  enter() {
    chickens = Array.from({ length: 6 }, (_, i) => ({ x: (4.6 + Math.random() * 5) * TILE, y: (9.5 + Math.random() * 3) * TILE, tx: 0, ty: 0, t: Math.random() * 2, dir: Math.random() * 6, run: 0, seed: i }));
  },
  update(dt) {
    for (const c of chickens) {
      const d = dist(c, player);
      if (d < 70 && c.run <= 0) { c.run = 0.8; c.dir = angleTo(player, c) + (Math.random() - .5); if (Math.random() < 0.5) tone(900 + Math.random() * 300, actx ? actx.currentTime : 0, 0.08, { type: 'square', vol: 0.012, slide: 0.7 }); }
      c.t -= dt; if (c.t <= 0 && c.run <= 0) { c.t = 1 + Math.random() * 2; c.dir = Math.random() * Math.PI * 2; c.walk = Math.random() < 0.6; }
      const sp = c.run > 0 ? 110 : c.walk ? 22 : 0; c.run -= dt;
      c.x = clamp(c.x + Math.cos(c.dir) * sp * dt, 4.3 * TILE, 9.7 * TILE); c.y = clamp(c.y + Math.sin(c.dir) * sp * dt, 9.3 * TILE, 12.6 * TILE);
      c.step = (c.step || 0) + sp * dt;
    }
    // huevos del encargo de Tomasa
    if (flags.eggs) for (let i = flags.eggs.length - 1; i >= 0; i--) {
      const p = P(EGG_PTS[flags.eggs[i]]); if (Math.hypot(p.x - player.x, p.y - player.y) > 22) continue;
      flags.eggs.splice(i, 1); player.inv.egg = (player.inv.egg || 0) + 1; sfx('coin'); sparkles(p.x, p.y - 6, 4);
      say(player, `🥚 ${player.inv.egg}/6`, 1);
    }
  },
  drawExtras(list) {
    chickens.forEach(c => list.push([c.y, () => drawChicken(c)]));
    if (flags.eggs) flags.eggs.forEach(i => { const p = P(EGG_PTS[i]); list.push([p.y, () => drawEgg(p)]); });
  },
};
function talkTomasa(n) {
  n.hop = 0.35; n.dir = angleTo(n, player);
  if (!flags.tomasaMet) {
    flags.tomasaMet = true;
    say(n, player.disguised ? '¡Buenos días! ¿Eres nuevo en el pueblo? Soy Tomasa, la de la granja.' : '¡Ay, qué ropas tan raras! ¿Vienes de la capital? Bueno, aquí todos son bienvenidos. Soy Tomasa.', 4.5);
    addDiary('tomasa', 'En la Granja del Molino vive Tomasa. Es amable incluso con forasteros raros como yo.');
    return;
  }
  if (flags.eggJob) {
    const have = player.inv.egg || 0;
    if (have >= 6) {
      flags.eggJob = false; flags.eggs = null; flags.eggDay = day; player.inv.egg = 0;
      player.coins += 6; sfx('win'); flyCoins(n.x, n.y - 30, 6);
      say(n, '¡Seis huevos y ni uno roto! Toma, 6 monedas. ¡Vuelve otro día!', 3.5);
      addDiary('eggs_done', 'He recogido huevos para Tomasa y me ha pagado 6 monedas. Las gallinas los dejan por toda la granja.');
      saveGame(); return;
    }
    say(n, `Llevas ${have} de 6. Esas gallinas los dejan en los sitios más raros...`, 3); return;
  }
  if (secrets.has('mill') && !flags.tomasaAV) {
    flags.tomasaAV = true; emote(n, '!');
    say(n, 'Mi abuelo decía que un relojero arregló el molino a cambio de dormir en el pajar. Hablaba solo... de «cinco piezas».', 5.5);
    addDiary('tomasa_av', 'El abuelo de Tomasa conoció a A.V.: arregló el molino a cambio de dormir en el pajar y hablaba de «cinco piezas».');
    return;
  }
  if (flags.eggDay !== day && hour >= 6 && hour < 13) {
    flags.eggJob = true;
    flags.eggs = EGG_PTS.map((_, i) => i).sort(() => Math.random() - 0.5).slice(0, 7);
    say(n, '¿Me echas una mano? Las gallinas se escapan del gallinero y ponen huevos por toda la granja. Tráeme 6 y te pago.', 5);
    addDiary('eggs_job', 'Tomasa me ha pedido que busque 6 huevos por la granja. Las gallinas los dejan en cualquier rincón.');
    return;
  }
  say(n, pick(['El molino no para ni de noche... bueno, de noche sí, que no sopla el viento.', 'Si quieres trabajo, ven por la mañana.', 'Ese espantapájaros lleva aquí desde que era niña. Asusta más a la gente que a los pájaros.', 'Los guardias del pueblo nunca miran en los trigales.']), 4);
}
function lookMill() {
  if (secrets.has('mill')) { say(player, 'El molino cruje con el viento.', 1.8); return; }
  if (!isNight()) {
    sfx('rustle'); say(player, 'Las aspas giran tan rápido que marean. La puerta está cerrada con un pasador.', 3);
    addDiary('mill_day', 'El molino de la granja tiene la puerta cerrada y unas aspas que no paran de girar.');
    return;
  }
  sfx('door'); emote(player, '!'); player.coins += 3; sparkles(player.x, player.y - 40, 8);
  toast('🌙 De noche, sin viento, las aspas se paran... y en una de ellas brilla una placa de latón:<br><i>«Reparado por A.V., 1889. Lo que el tiempo pierde, el viento lo devuelve.»</i><br>Detrás de la placa hay <b>3 monedas</b>.', 8500);
  addDiary('mill', 'De noche las aspas del molino se paran. Una placa dice: «Reparado por A.V., 1889. Lo que el tiempo pierde, el viento lo devuelve».');
  addSecret('mill');
}
function lookScarecrow() {
  if (!player.disguised) {
    player.disguised = true; player.spin = 0.55; flags.scareBare = true; sfx('cloth'); puff(player.x, player.y - 30, 14, '#f1e0b0');
    setTimeout(() => say(player, 'Perdona, espantapájaros... te tomo prestada la ropa.', 2.5), 500);
    addDiary('scarecrow_clothes', 'Le he cogido la ropa al espantapájaros de la granja. Huele a paja, pero ya no llamo tanto la atención.');
    return;
  }
  if (secrets.has('scarecrow')) { say(player, 'El espantapájaros me mira con sus ojos de botón.', 2); return; }
  sfx('note'); emote(player, '?');
  toast('🧥 En un bolsillo del espantapájaros hay un papel doblado:<br><i>«Cinco piezas. La primera, en un taller. La segunda, dentro de una canción. Las demás... mucho más atrás.» — A.V.</i>', 9000);
  addDiary('scarecrow', 'Nota de A.V. en el espantapájaros: «La primera, en un taller. La segunda, dentro de una canción. Las demás... mucho más atrás».');
  addSecret('scarecrow');
}
// --- dibujos de la granja ---
function drawWindmill(p) {
  const x = p.x, y = p.y;
  ell(ctx, x + 6, y + 2, 62, 14); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 52, y); ctx.lineTo(x - 34, y - 130); ctx.lineTo(x + 34, y - 130); ctx.lineTo(x + 52, y); ctx.closePath(); fs(ctx, '#f1e4c8', OUTL, 2.4);
  ctx.strokeStyle = 'rgba(120,90,60,.25)'; ctx.lineWidth = 1.2; for (let k = -120; k < 0; k += 14) { ctx.beginPath(); ctx.moveTo(x - 52 + (k + 130) * 0.14, y + k); ctx.lineTo(x + 52 - (k + 130) * 0.14, y + k); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(x - 42, y - 128); ctx.quadraticCurveTo(x, y - 178, x + 42, y - 128); ctx.closePath(); fs(ctx, '#8a3a2a', OUTL, 2.2);
  ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x - 12, y - 26); ctx.arc(x, y - 26, 12, Math.PI, 0); ctx.lineTo(x + 12, y); ctx.closePath(); fs(ctx, '#7a4a2a', OUTL, 2);
  circ(ctx, x, y - 82, 9); fs(ctx, '#bfe4f2', OUTL, 1.8);
  // aspas (paradas de noche, cuando no hay viento)
  const a = isNight() ? 0.35 : time * 1.4, hx = x, hy = y - 136;
  for (let k = 0; k < 4; k++) {
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(a + k * Math.PI / 2);
    rr(ctx, -2.5, -96, 5, 96, 2); fs(ctx, '#6a4426', OUTL, 1.4);
    rr(ctx, 3, -92, 18, 70, 2); fs(ctx, 'rgba(250,244,230,.92)', OUTL, 1.4);
    ctx.strokeStyle = 'rgba(120,90,60,.5)'; ctx.lineWidth = 1; for (let j = -86; j < -24; j += 12) { ctx.beginPath(); ctx.moveTo(3, j); ctx.lineTo(21, j); ctx.stroke(); }
    if (k === 0 && isNight() && !secrets.has('mill')) { rr(ctx, 6, -60, 12, 8, 2); fs(ctx, '#e8c45a', OUTL, 1); }
    ctx.restore();
  }
  circ(ctx, hx, hy, 7); fs(ctx, '#5a3a22', OUTL, 1.6);
}
function drawScarecrow(p) {
  const x = p.x, y = p.y, sw = Math.sin(time * 1.6) * 0.04, bare = flags.scareBare;
  ell(ctx, x + 2, y + 2, 14, 4); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.save(); ctx.translate(x, y); ctx.rotate(sw);
  rr(ctx, -2.5, -66, 5, 68, 2); fs(ctx, '#7a5232');
  rr(ctx, -30, -52, 60, 5, 2); fs(ctx, '#7a5232');
  if (!bare) { ctx.beginPath(); ctx.moveTo(-26, -54); ctx.lineTo(26, -54); ctx.lineTo(16, -18); ctx.lineTo(-16, -18); ctx.closePath(); fs(ctx, '#5a7a9a', OUTL, 1.8); rr(ctx, -6, -42, 12, 8, 2); fs(ctx, '#c0504d', OUTL, 1); }
  else { ctx.strokeStyle = '#e6c25a'; ctx.lineWidth = 2; for (let k = -24; k <= 24; k += 6) { ctx.beginPath(); ctx.moveTo(k, -52); ctx.lineTo(k * 0.7, -34); ctx.stroke(); } }
  circ(ctx, 0, -70, 12); fs(ctx, '#e8d49a', OUTL, 1.8);
  [-4, 4].forEach(o => { circ(ctx, o, -72, 2); ctx.fillStyle = '#2a1d14'; ctx.fill(); });
  ctx.strokeStyle = '#2a1d14'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-5, -65); ctx.lineTo(5, -65); ctx.stroke();
  ell(ctx, 0, -80, 18, 4); fs(ctx, '#c49a34', OUTL, 1.6); rr(ctx, -9, -92, 18, 12, 4); fs(ctx, '#c49a34', OUTL, 1.6);
  ctx.restore();
}
function drawChicken(c) {
  const b = Math.abs(Math.sin((c.step || 0) * 0.3)) * 2, fx = Math.cos(c.dir) >= 0 ? 1 : -1;
  ell(ctx, c.x, c.y + 4, 9, 3); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.strokeStyle = '#e8a030'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(c.x - 2, c.y - 4); ctx.lineTo(c.x - 3, c.y + 3); ctx.moveTo(c.x + 2, c.y - 4); ctx.lineTo(c.x + 3, c.y + 3); ctx.stroke();
  ell(ctx, c.x, c.y - 9 - b, 10, 8); fs(ctx, '#fbf6ea', OUTL, 1.5);
  ell(ctx, c.x - fx * 8, c.y - 13 - b, 4, 6, -fx * 0.5); fs(ctx, '#fbf6ea', OUTL, 1.3);
  circ(ctx, c.x + fx * 8, c.y - 17 - b, 5.5); fs(ctx, '#fbf6ea', OUTL, 1.5);
  ell(ctx, c.x + fx * 8, c.y - 23 - b, 3, 2.4); fs(ctx, '#d6453a', null);
  ctx.beginPath(); ctx.moveTo(c.x + fx * 12, c.y - 18 - b); ctx.lineTo(c.x + fx * 17, c.y - 16 - b); ctx.lineTo(c.x + fx * 12, c.y - 14 - b); ctx.closePath(); fs(ctx, '#f2a530', null);
  circ(ctx, c.x + fx * 9, c.y - 18 - b, 1.2); ctx.fillStyle = '#2a1d14'; ctx.fill();
}
function drawEgg(p) {
  ell(ctx, p.x + 1, p.y + 4, 6, 2.2); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ell(ctx, p.x, p.y - 2, 5, 6.5); fs(ctx, '#fbf3e2', OUTL, 1.3);
  ell(ctx, p.x - 1.5, p.y - 4, 1.4, 2); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
}
// Setas (recolectable del bosque)
COLLECT_DRAW.mush = a => {
  ell(ctx, a.x + 1, a.y + 5, 7, 2.4); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  rr(ctx, a.x - 2.5, a.y - 4, 5, 9, 2); fs(ctx, '#f3ecd8', OUTL, 1.2);
  ctx.beginPath(); ctx.arc(a.x, a.y - 3, 7.5, Math.PI, 0); ctx.closePath(); fs(ctx, '#d6453a', OUTL, 1.4);
  [[-3, -6], [2.5, -7], [4, -4]].forEach(([x, y]) => { circ(ctx, a.x + x, a.y + y, 1.3); ctx.fillStyle = '#fff'; ctx.fill(); });
};

ERA1920.zones = { bosque: BOSQUE, granja: GRANJA };
