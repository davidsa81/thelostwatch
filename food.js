'use strict';
/* =========================================================
   THE LOST WATCH — Hambre y comida
   El gnomo tiene hambre. Hay que conseguir comida de distintas maneras
   (fruta, moras, pesca, setas, huevos, el mercado, las cestas...)
   y buscar un sitio para comer: las hogueras de cada zona.
   Al comer se ve una escena en primer plano.
   ========================================================= */

const HUNGER_TIME = 560;          // segundos reales para pasar de lleno a vacío (algo más de un día)
// Comida de cada época: [emoji, nombre]
const PICNIC = [['🧀', 'Queso'], ['🍩', 'Rosquilla'], ['🍗', 'Muslo de pollo']];
const SNACK_NAME = ['Bocadillo', 'Hamburguesa', 'Hogaza de pan'];
const SNACK_EMOJI = ['🥪', '🍔', '🍞'];
// v: cuánto llena · cook: hay que asarlo en la hoguera
function foodList() {
  const c = Math.min(chapter, 2);
  const L = [
    { id: 'apple', e: '🍎', n: 'Manzana', v: 0.16, ok: () => ERA.collect.emoji === '🍎' },
    { id: 'berry', e: '🫐', n: 'Moras', v: 0.08 },
    { id: 'picnic', e: PICNIC[c][0], n: PICNIC[c][1], v: 0.3 },
    { id: 'snack', e: SNACK_EMOJI[c], n: SNACK_NAME[c], v: 0.45, energy: true },
    { id: 'egg', e: '🥚', n: 'Huevo', v: 0.2, cook: true, cooked: '🍳', cn: 'Huevo frito' },
    { id: 'mush', e: '🍄', n: 'Setas', v: 0.15, cook: true, cooked: '🍢', cn: 'Pincho de setas' },
    { id: 'fish', e: '🐟', n: 'Pescado', v: 0.32, cook: true, cooked: '🍢', cn: 'Pescado asado' },
    { id: 'bigfish', e: '🐠', n: 'Pez gordo', v: 0.6, cook: true, cooked: '🍖', cn: 'Pez gordo asado' },
  ];
  return L.filter(f => !f.ok || f.ok());
}

// ---------- SITIOS PARA COMER: una hoguera con un tronco en cada zona ----------
// [capítulo, zona, x, y] (casilla de la hoguera)
const EAT_FIRES = [
  [0, 'town', 2, 14], [0, 'bosque', 40, 27], [0, 'granja', 4, 19],
  [1, 'town', 14, 19], [1, 'autocine', 45, 12], [1, 'lago', 2, 12],
  [2, 'town', 11, 19], [2, 'castillo', 21, 31], [2, 'lobos', 38, 24], [2, 'monasterio', 2, 19],
];
EAT_FIRES.forEach(([c, id, x, y]) => {
  const E = ERAS[c]; if (!E) return;
  const z = id === 'town' ? E : E.zones && E.zones[id]; if (!z) return;
  ['props', 'blocks', 'spots'].forEach(k => { if (!z[k]) z[k] = []; });
  z.props.push({ at: [x + 0.5, y + 0.6], draw: drawEatFire });
  z.blocks.push([x, y]);
  z.spots.push({ type: 'eat', at: [x + 0.5, y + 1.45], fn: openEat, label: 'Sentarse a comer' });
  const old = z.lights;
  z.lights = function (L) { if (old) old.call(this, L); L.push([(x + 0.5) * TILE, (y + 0.4) * TILE, 120, 1]); };
});
function drawEatFire(p) {
  // piedras
  ell(ctx, p.x + 2, p.y + 2, 22, 7); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; ell(ctx, p.x + Math.cos(a) * 15, p.y - 2 + Math.sin(a) * 6, 5, 3.6); fs(ctx, '#9a948a', OUTL, 1.2); }
  // leña
  ctx.strokeStyle = '#6a4426'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(p.x - 10, p.y); ctx.lineTo(p.x + 8, p.y - 10); ctx.moveTo(p.x + 10, p.y); ctx.lineTo(p.x - 8, p.y - 10); ctx.stroke();
  drawTorchFlame(p.x, p.y - 6, 0.9 + Math.sin(time * 9) * 0.05);
  if (Math.random() < 0.15) emit('smoke', p.x + (Math.random() - .5) * 6, p.y - 30, { vx: 3, vy: -18, life: 1.6, size: 4 });
  // tronco para sentarse
  rr(ctx, p.x - 24, p.y + 26, 48, 13, 6); fs(ctx, '#8a5a32', OUTL, 1.8);
  ell(ctx, p.x + 22, p.y + 32.5, 4, 6); fs(ctx, '#c08f55', OUTL, 1.2);
}

// ---------- HAMBRE ----------
const _update = update;
update = function (dt) {
  _update(dt);
  if (state !== 'play' || scene !== 'town' || !player) return;
  if (player.hunger === undefined) player.hunger = 1;
  const h0 = player.hunger;
  player.hunger = Math.max(0, h0 - dt / HUNGER_TIME * (player.running ? 1.8 : 1));
  if (h0 >= 0.3 && player.hunger < 0.3) {
    say(player, '¡Grrr! Tengo hambre...', 2); sfx('no');
    if (!flags.hungerHint) { flags.hungerHint = true; toast('🍽️ Tienes hambre. Consigue comida y busca una <b>hoguera</b> para sentarte a comer.', 6000); }
    addDiary('hunger', 'Tengo hambre. Para comer necesito algo de comida (fruta, moras, pescado, setas...) y un sitio: las hogueras con un tronco para sentarse.');
  }
  if (h0 >= 0.12 && player.hunger < 0.12) { say(player, 'Me fallan las piernas... necesito comer YA.', 2.5); sfx('no'); }
  if (player.hunger < 0.12) { player.running = false; if (Math.random() < dt * 0.4) player.shake = 0.15; }
  if (player.hunger <= 0) faint();
};
function faint() {
  sfx('caught'); state = 'fade';
  const f = $('fade'); f.classList.add('on');
  setTimeout(() => {
    if (scene !== 'town') exitScene();
    if (zoneId !== 'town') loadZone('town');
    const s = P(ERA.start); player.x = s.x; player.y = s.y; player.vx = player.vy = 0; player.hidden = false; player.inBush = null;
    const lost = Math.floor(player.coins / 2); player.coins -= lost;
    hour += 3; if (hour >= 24) { hour -= 24; day++; }
    player.hunger = 0.35; player.stamina = 0.5;
    if (typeof placeByTime === 'function') placeByTime();
    f.classList.remove('on'); state = 'play';
    toast(`😵 Te has desmayado de hambre... Alguien te ha traído y te ha dado un poco de sopa.${lost ? ` Al despertar te faltaban <b>${lost} monedas</b>.` : ''}`, 6500);
    addDiary('faint', 'Me desmayé de hambre. No puedo olvidarme de comer.');
  }, 1200);
}

// ---------- MÁS MANERAS DE CONSEGUIR COMIDA ----------
// Moras en algunos arbustos (vuelven a salir cada día)
const _spawnZone = spawnZone;
spawnZone = function () {
  _spawnZone();
  // nada encima de la hoguera ni del tronco
  const fires = spots.filter(sp => sp.type === 'eat');
  const clearOf = o => !fires.some(f => Math.abs(o.x - f.x) < TILE * 1.4 && o.y > f.y - TILE * 2.3 && o.y < f.y + TILE * 0.9);
  bushes = bushes.filter(clearOf); apples = apples.filter(clearOf); coins = coins.filter(clearOf); baskets = baskets.filter(clearOf);
  bushes.forEach((b, i) => { if (b.type === 'bush' && i % 3 === 0) b.berryKey = zoneId + i; });
};
const berriesReady = b => b.berryKey && (flags.berries || {})[b.berryKey] !== day;
const _interactables = interactables;
interactables = function () {
  const list = _interactables();
  if (scene === 'town') bushes.forEach(b => { if (berriesReady(b) && !player.hidden) list.push({ x: b.x, y: b.y + 18, label: 'Coger moras', fn: () => pickBerries(b) }); });
  return list;
};
function pickBerries(b) {
  flags.berries = flags.berries || {}; flags.berries[b.berryKey] = day;
  const n = 2 + Math.floor(Math.random() * 2);
  player.inv.berry = (player.inv.berry || 0) + n; b.wob = 0.4; sfx('rustle');
  say(player, `¡${n} puñados de moras! 🫐`, 1.8);
  addDiary('berries', 'Algunos arbustos tienen moras. Vuelven a salir cada día.');
}
const _drawBush = drawBush;
drawBush = function (b) {
  _drawBush(b);
  if (!berriesReady(b)) return;
  const w = Math.sin((b.wob || 0) * 30) * (b.wob || 0) * 4;
  [[-12, -18], [-4, -26], [8, -22], [13, -12], [-15, -8], [2, -14]].forEach(([dx, dy]) => { circ(ctx, b.x + dx + w, b.y + dy, 2.8); fs(ctx, '#3a2a6a', 'rgba(20,10,40,.6)', 1); circ(ctx, b.x + dx + w - 0.8, b.y + dy - 0.8, 0.8); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); });
};
// En las cestas del mercado también hay comida
const _steal = steal;
steal = function (b) {
  _steal(b);
  const c = Math.min(chapter, 2);
  player.inv.picnic = (player.inv.picnic || 0) + 1;
  setTimeout(() => say(player, `¡Y un poco de ${PICNIC[c][1].toLowerCase()}! ${PICNIC[c][0]}`, 1.8), 700);
};
// Si tienes mucha hambre y no tienes dinero, la vendedora del mercado se apiada de ti (una vez al día)
const _talkFruitseller = talkFruitseller;
talkFruitseller = function () {
  if (player.hunger < 0.35 && player.coins < 2 && flags.pityDay !== day && player.disguised) {
    flags.pityDay = day; const c = Math.min(chapter, 2);
    player.inv.picnic = (player.inv.picnic || 0) + 1; sfx('coin');
    say(fruitseller, `¡Qué carita de hambre! Toma, ${PICNIC[c][1].toLowerCase()}. Hoy invito yo.`, 3.5);
    addDiary('pity', 'Cuando tengo mucha hambre y ni una moneda, la vendedora del mercado me regala algo de comer (una vez al día).');
    return;
  }
  _talkFruitseller();
};

// ---------- LA ESCENA DE COMER (primer plano) ----------
const eat = { item: null, t: 0, phase: '', bites: 0, crumbs: [], fill: 0 };
function openEat() {
  if (player.hunger === undefined) player.hunger = 1;
  state = 'eat'; setDuck(0.6); document.body.classList.add('eating');
  eat.item = null; eat.phase = 'idle'; eat.t = 0; eat.crumbs = []; eat.fill = player.hunger;
  player.dir = Math.PI / 2; player.hidden = false;
  renderEatUI();
}
function closeEat() {
  if (state !== 'eat') return;
  state = 'play'; setDuck(1); document.body.classList.remove('eating');
  $('eatUI').style.display = 'none';
  saveGame();
}
function renderEatUI(msg) {
  const ui = $('eatUI'), iv = player.inv;
  const have = foodList().filter(f => (iv[f.id] || 0) > 0);
  const busy = eat.phase !== 'idle';
  ui.innerHTML = `<div class="eattitle">${msg || (have.length ? '¿Qué te comes?' : 'No tienes nada para comer... 😢')}</div>
    <div class="eatrow">${have.map(f => `<button data-f="${f.id}" ${busy || player.hunger > 0.97 ? 'disabled' : ''}><span class="fe">${f.e}</span><span class="fn">${f.cook ? '🔥 ' : ''}${f.n}</span><b>×${iv[f.id]}</b></button>`).join('')}</div>
    ${have.length ? '' : '<div class="eathint">Puedes conseguir comida cogiendo fruta, moras de los arbustos, pescando y asando el pescado, buscando setas o huevos... o en el mercado.</div>'}
    <button id="eatClose" class="secondary" ${busy ? 'disabled' : ''}>Levantarse</button>`;
  ui.style.display = 'flex';
  ui.querySelectorAll('[data-f]').forEach(b => b.onclick = () => startEat(b.dataset.f));
  $('eatClose').onclick = closeEat;
}
function startEat(id) {
  if (eat.phase !== 'idle') return;
  const f = foodList().find(f => f.id === id); if (!f || !(player.inv[id] > 0)) return;
  player.inv[id]--; eat.item = f; eat.t = 0; eat.bites = 0; eat.fill = player.hunger;
  eat.phase = f.cook ? 'cook' : 'bring';
  if (f.cook) sizzle();
  renderEatUI(f.cook ? `Asando ${f.n.toLowerCase()} en la hoguera...` : `${f.n}... ¡ñam!`);
}
function sizzle() { if (!actx) return; const t = actx.currentTime; for (let k = 0; k < 10; k++) tone(1800 + Math.random() * 1500, t + k * 0.12, 0.08, { type: 'square', vol: 0.006 }); }
function chomp() { if (!actx) return; const t = actx.currentTime; tone(160, t, 0.08, { type: 'square', vol: 0.03, slide: 0.6 }); tone(110, t + 0.06, 0.08, { type: 'square', vol: 0.025, slide: 0.6 }); }
function updateEat(dt) {
  if (state !== 'eat' || !eat.item) return;
  eat.t += dt;
  const f = eat.item;
  if (eat.phase === 'cook' && eat.t > 1.8) { eat.phase = 'bring'; eat.t = 0; sfx('puff'); }
  else if (eat.phase === 'bring' && eat.t > 0.6) { eat.phase = 'bite'; eat.t = 0; }
  else if (eat.phase === 'bite') {
    const b = Math.floor(eat.t / 0.42);
    if (b > eat.bites && eat.bites < 3) {
      eat.bites = b; chomp();
      for (let k = 0; k < 7; k++) eat.crumbs.push({ x: (Math.random() - .5) * 30, y: 0, vx: (Math.random() - .5) * 160, vy: -60 - Math.random() * 90, t: 0, c: f.cook ? '#c08f55' : '#f2d27a' });
    }
    if (eat.bites >= 3 && eat.t > 1.5) {
      eat.phase = 'done'; eat.t = 0;
      player.hunger = Math.min(1, player.hunger + f.v * (f.cook ? 1 : 1));
      if (f.energy) { player.snackT = Math.max(player.snackT || 0, 60); player.stamina = 1; }
      sfx('win');
      addDiary('eat', 'Me he sentado junto a una hoguera a comer. ¡Qué bien sienta!');
    }
  } else if (eat.phase === 'done' && eat.t > 0.9) {
    eat.phase = 'idle'; eat.item = null;
    renderEatUI(player.hunger > 0.97 ? '¡Uf, estoy lleno! 😋' : '¡Rico! ¿Algo más?');
  }
  eat.fill += (player.hunger - eat.fill) * Math.min(1, dt * 3);
  eat.crumbs.forEach(c => { c.t += dt; c.vy += 420 * dt; c.x += c.vx * dt; c.y += c.vy * dt; });
  eat.crumbs = eat.crumbs.filter(c => c.t < 1.2);
}
// dibuja un alimento grande, con mordiscos
function drawFoodBig(f, x, y, size, bites, cooked) {
  const g = drawFoodBig.c || (drawFoodBig.c = document.createElement('canvas'));
  const S = Math.ceil(size * 1.4); g.width = g.height = S;
  const c = g.getContext('2d');
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `${size}px serif`;
  c.fillText(cooked ? f.cooked : f.e, S / 2, S / 2 + size * 0.06);
  c.globalCompositeOperation = 'destination-out';
  for (let k = 0; k < bites; k++) {
    const a = -0.6 + k * 0.55;
    [[0, 0], [0.16, 0.1], [-0.14, 0.12]].forEach(([dx, dy]) => { c.beginPath(); c.arc(S / 2 + Math.cos(a) * size * 0.42 + dx * size * 0.4, S / 2 + Math.sin(a) * size * 0.42 + dy * size * 0.4, size * 0.17, 0, 7); c.fill(); });
  }
  if (bites >= 3) { c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, S, S); }
  ctx.drawImage(g, x - S / 2, y - S / 2);
}
function renderEat() {
  const W = cv.width, H = cv.height, k = dpr;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // fondo: el claro con la hoguera, de cerca
  const night = darkness() > 0.5;
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, night ? '#14203e' : '#9fd3ec'); sky.addColorStop(0.38, night ? '#2a3050' : '#cfe8d0'); sky.addColorStop(0.39, night ? '#2d4a2a' : '#7fb35a'); sky.addColorStop(1, night ? '#1e3320' : '#5e9a44');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  // árboles al fondo
  for (let i = 0; i < 9; i++) { const tx = (i / 8) * W, ty = H * 0.38; circ(ctx, tx, ty - 30 * k, 70 * k); ctx.fillStyle = night ? '#1a2e1c' : '#4f8a3c'; ctx.fill(); }
  const S = Math.min(W * 0.9, H * 0.6) / 110;          // escala del primer plano
  const cx = W / 2 - 10 * Math.min(W * 0.9, H * 0.6) / 110, gy = H * 0.52;
  // resplandor de la hoguera
  const fx = cx + 48 * S, glow = ctx.createRadialGradient(fx, gy, 0, fx, gy, 120 * S);
  glow.addColorStop(0, `rgba(255,170,60,${night ? 0.55 : 0.25})`); glow.addColorStop(1, 'rgba(255,170,60,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  // el gnomo, sentado en el tronco
  ctx.save(); ctx.translate(cx - 10 * S, gy); ctx.scale(S / CH, S / CH);
  rr(ctx, -34, -4, 68, 16, 8); fs(ctx, '#8a5a32', OUTL, 2); ell(ctx, 32, 4, 4, 8); fs(ctx, '#c08f55', OUTL, 1.4);
  const e = { x: 0, y: -12, dir: Math.PI / 2, step: 0, seed: 1, r: 11, hop: 0 };
  const L = playerLook();
  const chew = eat.phase === 'bite' ? Math.abs(Math.sin(eat.t * 15)) : 0;
  drawPerson(e, L);
  // boca masticando
  if (chew > 0) { ell(ctx, 0, -12 + 8 - 40 * CH, 3.5, 1 + chew * 2.6); ctx.fillStyle = '#6a2a2a'; ctx.fill(); }
  ctx.restore();
  // la hoguera en primer plano
  ctx.save(); ctx.translate(fx, gy + 6 * S); ctx.scale(S * 0.9, S * 0.9);
  for (let q = 0; q < 8; q++) { const a = q / 8 * Math.PI * 2; ell(ctx, Math.cos(a) * 15, Math.sin(a) * 6, 5, 3.6); fs(ctx, '#9a948a', OUTL, 1.2); }
  ctx.strokeStyle = '#6a4426'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(8, -10); ctx.moveTo(10, 0); ctx.lineTo(-8, -10); ctx.stroke();
  drawTorchFlame(0, -6, 1.1 + Math.sin(time * 9) * 0.08);
  ctx.restore();
  // el alimento: se asa en un palo, viaja a la boca y recibe mordiscos
  const f = eat.item;
  const mouth = { x: cx - 10 * S, y: gy - (12 - 8 + 40 * CH) * S / CH };
  if (f) {
    const size = 34 * S * 0.45;
    if (eat.phase === 'cook') {
      const px = fx - 4 * S, py = gy - 28 * S + Math.sin(time * 6) * 2;
      ctx.strokeStyle = '#7a5232'; ctx.lineWidth = 2.5 * S * 0.3; ctx.beginPath(); ctx.moveTo(mouth.x + 18 * S, mouth.y + 22 * S); ctx.lineTo(px, py); ctx.stroke();
      const done = eat.t > 1.1;
      drawFoodBig(f, px, py, size, 0, done);
      if (Math.random() < 0.3) eat.crumbs.push({ x: px - mouth.x, y: py - mouth.y, vx: (Math.random() - .5) * 20, vy: -40, t: 0, c: 'rgba(220,220,220,.6)', smoke: true });
    } else if (eat.phase === 'bring' || eat.phase === 'bite') {
      const a = eat.phase === 'bring' ? clamp(eat.t / 0.6, 0, 1) : 1, from = { x: fx - 4 * S, y: gy - 28 * S };
      if (!f.cook) { from.x = cx; from.y = H * 0.95; }
      const ease = 1 - Math.pow(1 - a, 3);
      const x = from.x + (mouth.x + 7 * S - from.x) * ease, y = from.y + (mouth.y + 6 * S - from.y) * ease;
      drawFoodBig(f, x, y + (eat.phase === 'bite' ? Math.sin(eat.t * 15) * 3 : 0), size, eat.bites, f.cook);
    }
  }
  eat.crumbs.forEach(c => { ctx.globalAlpha = 1 - c.t / 1.2; circ(ctx, mouth.x + 10 * S + c.x, mouth.y + 8 * S + c.y, c.smoke ? 6 * k : 2.6 * k); ctx.fillStyle = c.c; ctx.fill(); });
  ctx.globalAlpha = 1;
  if (eat.phase === 'bite' && eat.bites > 0 && eat.t % 0.42 < 0.25) { ctx.font = `bold ${16 * k}px sans-serif`; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 4 * k; ctx.textAlign = 'center'; const nx = clamp(mouth.x - 40 * S, 40 * k, W - 40 * k); ctx.strokeText('¡ñam!', nx, mouth.y - 14 * S); ctx.fillText('¡ñam!', nx, mouth.y - 14 * S); }
  if (eat.phase === 'done') { ctx.font = `${30 * k}px serif`; ctx.textAlign = 'center'; ctx.fillText('😋', mouth.x + 40 * S, mouth.y - 20 * S - eat.t * 30 * k); }
  // barra de hambre grande
  const bw = Math.min(W * 0.6, 320 * k), bx = (W - bw) / 2, by = 22 * k;
  rr(ctx, bx - 6 * k, by - 6 * k, bw + 12 * k, 30 * k, 10 * k); fs(ctx, 'rgba(250,240,215,.92)', '#6b4f3a', 2 * k);
  rr(ctx, bx + 26 * k, by + 4 * k, bw - 32 * k, 10 * k, 5 * k); ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fill();
  rr(ctx, bx + 26 * k, by + 4 * k, (bw - 32 * k) * eat.fill, 10 * k, 5 * k); ctx.fillStyle = hungerCol(eat.fill); ctx.fill();
  ctx.font = `${16 * k}px serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('🍗', bx, by + 9 * k); ctx.textBaseline = 'alphabetic';
}
const hungerCol = h => h < 0.15 ? '#c0392b' : h < 0.3 ? '#d9822b' : '#e0a030';
const _render = render;
render = function () { if (state === 'eat') { renderEat(); return; } _render(); };
const _tickAnims = tickAnims;
tickAnims = function (dt) { _tickAnims(dt); updateEat(dt); };

// ---------- HUD: barra de hambre ----------
const _updateHud = updateHud;
updateHud = function () {
  _updateHud();
  const h = player.hunger ?? 1, el = $('foodFill');
  el.style.width = `${h * 100}%`; el.style.background = hungerCol(h);
  $('foodRow').classList.toggle('low', h < 0.3);
};
// Esc / P cierran la escena de comer (y no abren la pausa)
addEventListener('keydown', e => {
  if (state !== 'eat') return;
  const k = e.key.toLowerCase();
  if ((k === 'escape' || k === 'p') && eat.phase === 'idle') closeEat();
  e.stopImmediatePropagation();
}, true);

// ---------- MENÚ DEL MARCADOR ----------
// El marcador solo enseña energía y hambre; monedas, piezas, hora, mochila y botones van en un menú emergente.
function toggleHudMenu(show) {
  const m = $('hudMenu'), on = show ?? m.style.display === 'none';
  m.style.display = on ? 'block' : 'none';
  $('menuIco').textContent = on ? '✕' : '☰';
}
$('btnMenu').addEventListener('click', () => toggleHudMenu());
['btnTravel', 'btnMap', 'btnDiary', 'btnPause'].forEach(id => $(id).addEventListener('click', () => toggleHudMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Tab' && (state === 'play' || $('hudMenu').style.display !== 'none')) { e.preventDefault(); toggleHudMenu(); } });
const _updateHud2 = updateHud;
updateHud = function () {
  _updateHud2();
  $('menuDot').classList.toggle('on', $('diaryDot').classList.contains('on'));
  if (state === 'intro' && $('hudMenu').style.display !== 'none') toggleHudMenu(false);
};
