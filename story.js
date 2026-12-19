'use strict';
/* =========================================================
   THE LOST WATCH — Historia y conversaciones
   1) Escenas animadas que cuentan la historia: al empezar una partida nueva
      y en cada viaje a otra época. Se avanzan tocando y se pueden saltar.
   2) Conversaciones: cuando alguien habla al interactuar, el texto sale
      en grande abajo y el juego se para hasta que el jugador pulsa.
   ========================================================= */

// ---------- UTILIDADES DE DIBUJO ----------
const stSU = () => Math.min(cv.width, cv.height) / 100;          // unidad de escena
function stSkyGrad(top, bottom, h = 1) {
  const g = ctx.createLinearGradient(0, 0, 0, cv.height * h);
  g.addColorStop(0, top); g.addColorStop(1, bottom); ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height * 2);
}
const stSTAR_POS = Array.from({ length: 80 }, (_, i) => [((i * 137) % 997) / 997, ((i * 71) % 433) / 433 * 0.55, 0.5 + (i % 4) * 0.35]);
function stStars(alpha = 1) {
  const u = stSU();
  stSTAR_POS.forEach(([x, y, s], i) => { ctx.globalAlpha = alpha * (0.5 + Math.sin(time * 2 + i) * 0.4); circ(ctx, x * cv.width, y * cv.height, s * u * 0.25); ctx.fillStyle = '#fff8d8'; ctx.fill(); });
  ctx.globalAlpha = 1;
}
function stMoon(x, y, r) {
  const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 3); g.addColorStop(0, 'rgba(255,245,200,.35)'); g.addColorStop(1, 'rgba(255,245,200,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  circ(ctx, x, y, r); ctx.fillStyle = '#f8f0cc'; ctx.fill();
  [[-0.3, -0.2, 0.18], [0.25, 0.15, 0.12], [-0.05, 0.35, 0.09]].forEach(([a, b, c]) => { circ(ctx, x + a * r, y + b * r, c * r); ctx.fillStyle = 'rgba(200,190,150,.45)'; ctx.fill(); });
}
function stTreeLine(y, col, size, seed = 1, speed = 0) {
  const W = cv.width, u = stSU(), n = Math.ceil(W / (size * u * 1.2)) + 2;
  for (let i = -1; i < n; i++) {
    const x = i * size * u * 1.2 + ((seed * 37) % 13) * u + (speed ? (time * speed * u) % (size * u * 1.2) : 0);
    const h = size * u * (0.9 + ((i * seed * 7) % 5) * 0.1);
    circ(ctx, x, y - h * 0.6, h * 0.62); ctx.fillStyle = col; ctx.fill();
  }
  ctx.fillStyle = col; ctx.fillRect(0, y - size * u * 0.4, W, cv.height);
}
function stGround(y, col) { ctx.fillStyle = col; ctx.fillRect(0, y, cv.width, cv.height * 2); }
function stGnomeAt(x, y, scale, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale * 0.55 / CH, scale * 0.55 / CH);
  if (o.rot) ctx.rotate(o.rot);
  drawPerson({ x: 0, y: -8, dir: o.dir ?? Math.PI / 2, step: o.step || 0, seed: 2, r: 11, hop: 0, raise: o.raise || 0, reach: o.reach || 0 }, o.look || LOOKS.modern, o.alpha ?? 1);
  ctx.restore();
}
function stGlow(x, y, r, col, a) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0));
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
const stGOLD = 'rgba(255,210,110,A)';
// reloj de bolsillo grande: piezas puestas, agujas y brillo
function stBigWatch(x, y, R, o = {}) {
  const pieces = o.pieces || 0, a1 = o.a1 ?? -1, a2 = o.a2 ?? 0.6;
  if (o.glow) stGlow(x, y, R * 2.4, stGOLD, o.glow);
  // cadena
  ctx.strokeStyle = '#c9a23a'; ctx.lineWidth = R * 0.05;
  for (let i = 0; i < 9; i++) { ell(ctx, x - R * 0.15 - i * R * 0.13, y - R * 1.25 - Math.sin(i * 0.5) * R * 0.2 * i * 0.2, R * 0.07, R * 0.045, i * 0.4); ctx.stroke(); }
  // corona (se gira al dar cuerda)
  ctx.save(); ctx.translate(x, y - R * 1.04);
  rr(ctx, -R * 0.11, -R * 0.12, R * 0.22, R * 0.2, R * 0.04); fs(ctx, '#d9b44a', OUTL, R * 0.025);
  ctx.strokeStyle = 'rgba(90,60,20,.6)'; ctx.lineWidth = R * 0.015;
  for (let k = 0; k < 5; k++) { const xx = -R * 0.09 + ((k * R * 0.045 + (o.crown || 0) * R * 0.3) % (R * 0.2)); ctx.beginPath(); ctx.moveTo(xx, -R * 0.11); ctx.lineTo(xx, R * 0.07); ctx.stroke(); }
  ctx.restore();
  circ(ctx, x, y - R * 1.2, R * 0.1); ctx.strokeStyle = '#d9b44a'; ctx.lineWidth = R * 0.04; ctx.stroke();
  // caja
  circ(ctx, x, y, R); fs(ctx, '#d9b44a', OUTL, R * 0.035);
  circ(ctx, x, y, R * 0.88); fs(ctx, '#fbf3dc', '#b08a2a', R * 0.02);
  // números
  ctx.fillStyle = '#4a3a2a'; ctx.font = `bold ${R * 0.16}px Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ['XII', 'III', 'VI', 'IX'].forEach((t, i) => { const a = -Math.PI / 2 + i * Math.PI / 2; ctx.fillText(t, x + Math.cos(a) * R * 0.68, y + Math.sin(a) * R * 0.68); });
  ctx.textBaseline = 'alphabetic';
  // cinco huecos para las piezas
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i + 0.5) / 5 * Math.PI * 2, px = x + Math.cos(a) * R * 0.45, py = y + Math.sin(a) * R * 0.45;
    circ(ctx, px, py, R * 0.085);
    if (i < pieces) { fs(ctx, '#f2c230', OUTL, R * 0.02); if (o.newPiece === i) stGlow(px, py, R * 0.3, stGOLD, 0.6 + Math.sin(time * 6) * 0.3); }
    else fs(ctx, '#3a2e26', '#8a6a3a', R * 0.015);
  }
  // A.V. grabado
  ctx.fillStyle = 'rgba(120,90,40,.55)'; ctx.font = `italic ${R * 0.13}px Georgia, serif`; ctx.textAlign = 'center'; ctx.fillText('A.V.', x, y + R * 0.3);
  // agujas
  [[a1, R * 0.45, R * 0.05], [a2, R * 0.65, R * 0.03]].forEach(([a, l, w]) => { ctx.strokeStyle = '#2a1d14'; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke(); });
  circ(ctx, x, y, R * 0.06); fs(ctx, '#d9b44a', OUTL, R * 0.02);
  ctx.textAlign = 'left';
}
function stBigYear(text, alpha = 1, y) {
  const u = stSU(); ctx.globalAlpha = alpha;
  y = Math.max(y ?? cv.height * 0.22, (story.shift || 0) + u * 14);
  ctx.font = `bold ${u * 14}px Georgia, serif`; ctx.textAlign = 'center';
  ctx.lineWidth = u * 1.6; ctx.strokeStyle = 'rgba(40,25,10,.8)'; ctx.fillStyle = '#ffe39a';
  ctx.strokeText(text, cv.width / 2, y); ctx.fillText(text, cv.width / 2, y);
  ctx.globalAlpha = 1; ctx.textAlign = 'left';
}
function stFireflies(n, yMin, yMax) {
  const W = cv.width, H = cv.height, u = stSU();
  for (let i = 0; i < n; i++) {
    const x = ((i * 0.618 + time * 0.02 * (1 + i % 3)) % 1) * W, y = (yMin + (Math.sin(time * 0.7 + i * 2.3) * 0.5 + 0.5) * (yMax - yMin)) * H;
    stGlow(x, y, u * 2.2, 'rgba(230,255,120,A)', 0.5 + Math.sin(time * 4 + i) * 0.4);
  }
}
// casa del gnomo: un roble con una puerta redonda entre las raíces
function stGnomeHome(x, y, s) {
  ctx.fillStyle = '#4a3020';
  ctx.beginPath(); ctx.moveTo(x - 30 * s, y); ctx.quadraticCurveTo(x - 12 * s, y - 10 * s, x - 13 * s, y - 70 * s); ctx.lineTo(x + 13 * s, y - 70 * s); ctx.quadraticCurveTo(x + 12 * s, y - 10 * s, x + 32 * s, y); ctx.closePath(); fs(ctx, '#5a3a24', OUTL, s * 1.4);
  [[-1, 0.8], [1, 0.6]].forEach(([sd, k]) => { ctx.beginPath(); ctx.moveTo(x + sd * 14 * s, y - 6 * s); ctx.quadraticCurveTo(x + sd * 34 * s, y - 4 * s * k, x + sd * 44 * s, y + 1 * s); ctx.strokeStyle = '#5a3a24'; ctx.lineWidth = 5 * s; ctx.stroke(); });
  [[-28, -88, 34], [10, -100, 38], [30, -80, 30], [-6, -118, 30]].forEach(([dx, dy, r]) => { circ(ctx, x + dx * s, y + dy * s, r * s); fs(ctx, '#2f5a2a', OUTL, s * 1.2); });
  // puerta y ventana encendidas
  ctx.beginPath(); ctx.moveTo(x - 7 * s, y); ctx.lineTo(x - 7 * s, y - 12 * s); ctx.arc(x, y - 12 * s, 7 * s, Math.PI, 0); ctx.lineTo(x + 7 * s, y); ctx.closePath(); fs(ctx, '#a0602a', OUTL, s * 1.2);
  circ(ctx, x + 4 * s, y - 8 * s, s * 0.9); ctx.fillStyle = '#e8c45a'; ctx.fill();
  circ(ctx, x, y - 34 * s, 4.5 * s); fs(ctx, '#ffd36a', OUTL, s); stGlow(x, y - 34 * s, 22 * s, stGOLD, 0.35);
  // seta al lado
  rr(ctx, x + 36 * s, y - 9 * s, 4 * s, 9 * s, s); fs(ctx, '#f4ead0', OUTL, s * 0.8);
  ell(ctx, x + 38 * s, y - 9 * s, 9 * s, 5 * s); fs(ctx, '#d6453a', OUTL, s * 0.9);
  [[-4, -10], [2, -12], [5, -8]].forEach(([dx, dy]) => { circ(ctx, x + (38 + dx) * s, y + dy * s, s * 1.1); ctx.fillStyle = '#fff'; ctx.fill(); });
}
function stVillage(y, s, era) {
  const W = cv.width;
  [[0.12, 1], [0.3, 0.8], [0.62, 1.1], [0.82, 0.9]].forEach(([fx, k], i) => {
    const x = W * fx, w = 30 * s * k, h = 22 * s * k;
    rr(ctx, x - w / 2, y - h, w, h, s); fs(ctx, era === 1955 ? ['#f4d9d9', '#d9ecf4', '#f4ecd0', '#e0f0d8'][i] : '#e8dcc0', OUTL, s * 0.8);
    ctx.beginPath(); ctx.moveTo(x - w / 2 - 4 * s, y - h); ctx.lineTo(x, y - h - 16 * s * k); ctx.lineTo(x + w / 2 + 4 * s, y - h); ctx.closePath(); fs(ctx, ['#b8503a', '#7a4a3a', '#a0603a', '#8a4a3a'][i], OUTL, s * 0.8);
    rr(ctx, x - 4 * s, y - h * 0.55, 8 * s, 7 * s, s); ctx.fillStyle = '#9fd3ec'; ctx.fill();
  });
  // campanario con reloj
  const cx = W * 0.47;
  rr(ctx, cx - 9 * s, y - 60 * s, 18 * s, 60 * s, s); fs(ctx, '#d8d0c0', OUTL, s * 0.9);
  ctx.beginPath(); ctx.moveTo(cx - 12 * s, y - 60 * s); ctx.lineTo(cx, y - 80 * s); ctx.lineTo(cx + 12 * s, y - 60 * s); ctx.closePath(); fs(ctx, '#6a4a3a', OUTL, s * 0.9);
  circ(ctx, cx, y - 48 * s, 6 * s); fs(ctx, '#fbf3dc', OUTL, s * 0.7);
  ctx.strokeStyle = '#2a1d14'; ctx.lineWidth = s * 0.8; ctx.beginPath(); ctx.moveTo(cx, y - 48 * s); ctx.lineTo(cx, y - 52 * s); ctx.moveTo(cx, y - 48 * s); ctx.lineTo(cx + 3 * s, y - 48 * s); ctx.stroke();
}
function stCastle(x, y, s, torches) {
  ctx.fillStyle = '#4a4458';
  const wall = (x0, w, h) => { rr(ctx, x0, y - h, w, h, 0); fs(ctx, '#5a5468', OUTL, s); for (let k = 0; k < w / (8 * s) - 1; k++) { rr(ctx, x0 + k * 8 * s + 1 * s, y - h - 5 * s, 5 * s, 5 * s, 0); fs(ctx, '#5a5468', OUTL, s * 0.7); } };
  wall(x - 60 * s, 120 * s, 34 * s);
  wall(x - 70 * s, 22 * s, 56 * s); wall(x + 48 * s, 22 * s, 56 * s); wall(x - 15 * s, 30 * s, 80 * s);
  [[x - 59 * s, 56], [x + 59 * s, 56], [x, 80]].forEach(([tx, h]) => {
    ctx.beginPath(); ctx.moveTo(tx - 1, y - (h + 5) * s); ctx.lineTo(tx - 1, y - (h + 22) * s); ctx.strokeStyle = OUTL; ctx.lineWidth = s; ctx.stroke();
    const wv = Math.sin(time * 3 + tx) * 2 * s; ctx.beginPath(); ctx.moveTo(tx, y - (h + 22) * s); ctx.lineTo(tx + 12 * s + wv, y - (h + 19) * s); ctx.lineTo(tx, y - (h + 15) * s); ctx.closePath(); fs(ctx, '#c0392b', OUTL, s * 0.6);
  });
  ctx.beginPath(); ctx.moveTo(x - 9 * s, y); ctx.lineTo(x - 9 * s, y - 14 * s); ctx.arc(x, y - 14 * s, 9 * s, Math.PI, 0); ctx.lineTo(x + 9 * s, y); ctx.closePath(); fs(ctx, '#2a1d14', OUTL, s);
  [[x - 30 * s, 50], [x + 30 * s, 50], [x, 62]].forEach(([wx, h]) => { rr(ctx, wx - 2.5 * s, y - h * s, 5 * s, 8 * s, 2 * s); ctx.fillStyle = '#ffcf6a'; ctx.fill(); });
  if (torches) [[x - 16 * s], [x + 16 * s]].forEach(([tx]) => { drawTorchFlame(tx, y - 20 * s, s * 0.6); stGlow(tx, y - 22 * s, 16 * s, stGOLD, 0.5); });
}
function stHooded(x, y, s, a) {
  ctx.globalAlpha = a;
  ctx.beginPath(); ctx.moveTo(x - 14 * s, y); ctx.quadraticCurveTo(x - 16 * s, y - 40 * s, x, y - 52 * s); ctx.quadraticCurveTo(x + 16 * s, y - 40 * s, x + 14 * s, y); ctx.closePath(); ctx.fillStyle = '#16141c'; ctx.fill();
  ell(ctx, x, y - 38 * s, 8 * s, 8 * s); ctx.fillStyle = '#05040a'; ctx.fill();
  [-1, 1].forEach(sd => { ell(ctx, x + sd * 3.4 * s, y - 39 * s, 1.6 * s, 1.1 * s); ctx.fillStyle = '#f7e45a'; ctx.fill(); });
  ctx.globalAlpha = 1;
}
function stWhiteSwirl(t) {
  const W = cv.width, H = cv.height, u = stSU();
  stSkyGrad('#fffdf2', '#ffe9b0');
  ctx.save(); ctx.translate(W / 2, H * 0.45);
  for (let i = 0; i < 12; i++) {
    const a = t * (2 + i * 0.15) + i * 0.52, r = (i * 6 + 8) * u * (0.6 + t * 0.12);
    ctx.globalAlpha = 0.5; ctx.fillStyle = '#c9a23a'; ctx.font = `bold ${u * (5 + i % 3)}px Georgia, serif`; ctx.textAlign = 'center';
    ctx.fillText(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i], Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.globalAlpha = 1; ctx.restore();
  stGlow(W / 2, H * 0.45, u * 40, 'rgba(255,255,255,A)', 0.9);
}

// ---------- LAS HISTORIAS ----------
// Cada escena: texto que se lee + dibujo animado (t = segundos desde que empezó la escena)
const STORIES = {
  0: [
    { text: 'En lo más profundo del bosque, entre las raíces de un roble viejísimo, vivía un gnomo con un gorro verde y una barba muy blanca.',
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#0e1630', '#2a3060', 0.7); stStars(); stMoon(W * 0.8, H * 0.15, u * 6);
        stTreeLine(H * 0.62, '#16261a', 16, 2); stGround(H * 0.7, '#1e3320'); stGnomeHome(W * 0.5, H * 0.72, u * 0.55); stFireflies(10, 0.45, 0.8);
        stGnomeAt(W * 0.5 + u * 22, H * 0.8, u * 0.9, { dir: Math.PI * 0.6 }); } },
    { text: 'Una noche de luna llena, mientras buscaba setas, algo dorado brilló entre la tierra...',
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#0e1630', '#2a3060', 0.7); stStars(); stMoon(W * 0.2, H * 0.12, u * 5);
        stTreeLine(H * 0.6, '#16261a', 18, 5); stGround(H * 0.68, '#1e3320');
        const gx = W * 0.5, gy = H * 0.72; stGlow(gx + u * 10, gy + u * 2, u * (14 + Math.sin(t * 4) * 3), stGOLD, 0.7);
        if (Math.sin(t * 5) > 0.6) { circ(ctx, gx + u * (8 + Math.sin(t * 9) * 4), gy - u * 2, u * 0.7); ctx.fillStyle = '#fff3c0'; ctx.fill(); }
        stGnomeAt(gx - u * 6, gy, u * 1.3, { dir: 0.3, reach: Math.sin(t * 3) > 0 ? 1 : 0 }); stFireflies(6, 0.4, 0.7); } },
    { text: 'Era un reloj de bolsillo antiquísimo. Tenía cinco huecos vacíos... y dos letras grabadas: A.V.',
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#1a1410', '#3a2a1a'); stGlow(W / 2, H * 0.42, u * 50, stGOLD, 0.25);
        stBigWatch(W / 2, H * 0.42, u * 26 * Math.min(1, 0.6 + t * 0.5), { a1: -1.2, a2: 0.4, glow: 0.3 }); } },
    { text: 'Le dio cuerda. Clic... clic... clic... ¡Y las agujas empezaron a girar solas, cada vez más deprisa!',
      enter() { if (actx) for (let k = 0; k < 6; k++) setTimeout(() => sfx('note'), k * 380); },
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#1a1410', '#3a2a1a'); const sp = Math.pow(t, 2.2);
        stBigWatch(W / 2, H * 0.42, u * 26, { a1: -1.2 + sp * 0.7, a2: 0.4 + sp * 6, crown: t * 3, glow: Math.min(1, t * 0.25) });
        if (t > 2.5) { ctx.globalAlpha = Math.min(1, (t - 2.5) * 0.4); ctx.fillStyle = '#fffdf2'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; } } },
    { text: '...y el bosque, la luna y su casa desaparecieron en un remolino de luz.',
      enter() { sfx('win'); },
      draw(t) { stWhiteSwirl(t); const W = cv.width, H = cv.height, u = stSU();
        stGnomeAt(W / 2, H * 0.55, u * 1.1, { rot: t * 2.5, dir: Math.PI / 2 }); } },
    { text: 'Cuando abrió los ojos, era de día. El reloj se había parado. A lo lejos se veían tejados, chimeneas y un campanario... ¡un pueblo de humanos!',
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#8fd0f0', '#e8f4d8', 0.65);
        stGlow(W * 0.15, H * 0.12, u * 18, 'rgba(255,230,140,A)', 0.8); circ(ctx, W * 0.15, H * 0.12, u * 5); ctx.fillStyle = '#ffd34a'; ctx.fill();
        stVillage(H * 0.55, u * 0.7, 1920); stTreeLine(H * 0.66, '#4f8a3c', 12, 3); stGround(H * 0.7, '#7fb35a');
        const up = Math.min(1, Math.max(0, (t - 1.2) / 0.6)); stGnomeAt(W * 0.5, H * 0.82, u * 1.2, { rot: -Math.PI / 2 * (1 - up) });
        stBigYear('1920', Math.min(1, t * 0.6), H * 0.2); } },
    { text: 'Para volver a casa tendrá que encontrar las cinco piezas del reloj. Pero cuidado: a los guardias del pueblo no les gustan nada los gnomos que andan fisgando...',
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#8fd0f0', '#e8f4d8', 0.65); stVillage(H * 0.55, u * 0.7, 1920); stGround(H * 0.62, '#7fb35a');
        stBigWatch(W * 0.5, H * 0.3, u * 14, { a1: -1.2, a2: 0.4, glow: 0.3 });
        stGnomeAt(W * 0.36, H * 0.86, u * 1.2, { dir: 0 });
        const gx = W * (0.95 - ((t * 0.04) % 0.25)); stGnomeAt(gx, H * 0.84, u * 1.1, { dir: Math.PI, step: t * 6, look: LOOKS.guard });
        if (Math.sin(t * 3) > 0) { ctx.font = `bold ${u * 6}px sans-serif`; ctx.fillStyle = '#e03a2a'; ctx.fillText('!', gx - u, H * 0.84 - u * 28); } } },
  ],
  1: [
    { text: 'La primera pieza encajó con un clic. Las agujas giraron hacia delante, muy deprisa... 1925... 1940... 1950...',
      enter() { sfx('win'); },
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#1a1410', '#3a2a1a'); const sp = Math.pow(t, 1.8);
        stBigWatch(W / 2, H * 0.48, u * 24, { pieces: 1, newPiece: 0, a1: sp * 1.2, a2: sp * 9, glow: 0.5 });
        stBigYear(String(Math.min(1955, 1920 + Math.floor(t * 9))), 1, H * 0.15); } },
    { text: 'Villarreloj, 1955. Han pasado 35 años. Coches relucientes, música en la cafetería y letreros de luces por todas partes.',
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#ffb070', '#ffe0b0', 0.6); stVillage(H * 0.58, u * 0.7, 1955); stGround(H * 0.62, '#7fb35a');
        ctx.fillStyle = '#5a5a62'; ctx.fillRect(0, H * 0.7, W, u * 12); ctx.fillStyle = '#f4f4f4'; for (let x = 0; x < W; x += u * 10) ctx.fillRect(x, H * 0.76, u * 5, u * 0.8);
        const cx = ((t * 0.18) % 1.4 - 0.2) * W, cy = H * 0.74;
        rr(ctx, cx - u * 14, cy - u * 6, u * 28, u * 7, u * 3); fs(ctx, '#d6453a', OUTL, u * 0.4); rr(ctx, cx - u * 7, cy - u * 11, u * 14, u * 6, u * 2.5); fs(ctx, '#e8f4f8', OUTL, u * 0.4);
        [-8, 8].forEach(d => { circ(ctx, cx + d * u, cy + u, u * 2.6); fs(ctx, '#2a2a2a'); });
        const on = Math.sin(t * 5) > -0.3; ctx.font = `bold ${u * 6}px sans-serif`; ctx.textAlign = 'center'; ctx.fillStyle = on ? '#ff5fa8' : '#7a3a5a';
        if (on) stGlow(W * 0.78, H * 0.38, u * 14, 'rgba(255,95,168,A)', 0.4); ctx.fillText('DINER', W * 0.78, H * 0.4); ctx.textAlign = 'left';
        ['♪', '♫'].forEach((n, i) => { ctx.globalAlpha = 0.5 + Math.sin(t * 3 + i) * 0.5; ctx.fillStyle = '#5a3a6a'; ctx.font = `${u * 5}px serif`; ctx.fillText(n, W * (0.7 + i * 0.08), H * (0.32 - ((t * 0.05 + i * 0.3) % 0.2))); }); ctx.globalAlpha = 1;
        stGnomeAt(W * 0.25, H * 0.68, u * 1.1, { dir: 0 }); stBigYear('1955', Math.min(1, t * 0.6), H * 0.16); } },
    { text: 'Pero el gnomo no es el único que viaja en el tiempo. Entre los árboles, una figura encapuchada le vigila... y también busca las piezas.',
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#0e1630', '#2a3060', 0.7); stStars(0.6); stTreeLine(H * 0.66, '#16261a', 18, 4); stGround(H * 0.72, '#1e3320');
        stHooded(W * 0.72, H * 0.74, u * 0.9, Math.min(1, t * 0.35) * (0.7 + Math.sin(t * 2) * 0.3));
        stGnomeAt(W * 0.3, H * 0.84, u * 1.1, { dir: 0.15 }); } },
  ],
  2: [
    { text: 'La segunda pieza giró al revés. ¡Las agujas retrocedieron siglos! 1900... 1700... 1500...',
      enter() { sfx('win'); },
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#1a1410', '#3a2a1a'); const sp = Math.pow(t, 1.8);
        stBigWatch(W / 2, H * 0.48, u * 24, { pieces: 2, newPiece: 1, a1: -sp * 1.2, a2: -sp * 9, glow: 0.5 });
        stBigYear(String(Math.max(1347, 1955 - Math.floor(t * t * 70))), 1, H * 0.15); } },
    { text: 'Villarreloj, 1347. Murallas de piedra, antorchas y campanas. En esta época... ¡todavía no existe ni un solo reloj!',
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#3a2a5a', '#e89a6a', 0.65); stStars(0.4);
        ctx.fillStyle = '#5a6a3a'; ctx.beginPath(); ctx.moveTo(0, H * 0.66); ctx.quadraticCurveTo(W * 0.5, H * 0.42, W, H * 0.66); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
        stCastle(W * 0.5, H * 0.52, u * 0.42, true); stGround(H * 0.74, '#4a6a32');
        stGnomeAt(W * 0.3, H * 0.88, u * 1.1, { dir: -0.4 }); stBigYear('1347', Math.min(1, t * 0.6), H * 0.16); } },
    { text: 'Dicen que en la mazmorra del castillo encerraron a un forastero por brujería... porque llevaba una cajita que hacía tic-tac.',
      draw(t) { const W = cv.width, H = cv.height, u = stSU(); stSkyGrad('#14101a', '#2a2234');
        rr(ctx, W * 0.3, H * 0.25, W * 0.4, H * 0.3, u); fs(ctx, '#0a080c', '#6a6a72', u * 0.8);
        for (let k = 1; k < 6; k++) { const x = W * 0.3 + k * W * 0.4 / 6; ctx.strokeStyle = '#6a6a72'; ctx.lineWidth = u * 1.4; ctx.beginPath(); ctx.moveTo(x, H * 0.25); ctx.lineTo(x, H * 0.55); ctx.stroke(); }
        if (Math.sin(t * 1.3) > -0.6) [-1, 1].forEach(sd => { circ(ctx, W * 0.5 + sd * u * 3, H * 0.4, u * 0.9); ctx.fillStyle = '#fff3c0'; ctx.fill(); });
        ctx.font = `italic ${u * 4.5}px Georgia, serif`; ctx.textAlign = 'center'; ctx.fillStyle = `rgba(255,240,200,${0.4 + Math.sin(t * 4) * 0.3})`; ctx.fillText('tic... tac...', W * 0.5, H * 0.65); ctx.textAlign = 'left'; } },
  ],
};

// ---------- REPRODUCTOR DE HISTORIAS ----------
const story = { list: null, i: 0, t: 0, chars: 0, fade: 0, onEnd: null };
function playStory(key, onEnd) {
  const list = STORIES[key];
  if (!list) { onEnd && onEnd(); return; }
  Object.assign(story, { list, i: 0, t: 0, chars: 0, fade: 1, onEnd });
  hideScreen(); state = 'story'; setDuck(0.6); document.body.classList.add('eating');
  $('storyUI').style.display = 'flex';
  enterScene();
}
function enterScene() { story.t = 0; story.chars = 0; const s = story.list[story.i]; if (s.enter) s.enter(); updateStoryUI(); }
function updateStoryUI() {
  const s = story.list[story.i], full = story.chars >= s.text.length;
  $('storyText').textContent = s.text.slice(0, Math.floor(story.chars));
  $('storyNext').textContent = !full ? '▸▸' : story.i < story.list.length - 1 ? 'Siguiente ▸' : '¡A jugar! ▸';
  $('storyDots').textContent = story.list.map((_, i) => i === story.i ? '●' : '○').join(' ');
}
function storyNext() {
  if (state !== 'story') return;
  const s = story.list[story.i];
  if (story.chars < s.text.length) { story.chars = s.text.length; updateStoryUI(); return; }
  sfx('cloth');
  if (story.i < story.list.length - 1) { story.i++; story.fade = 1; enterScene(); } else endStory();
}
function endStory() {
  if (state !== 'story') return;
  $('storyUI').style.display = 'none'; document.body.classList.remove('eating');
  state = 'play'; setDuck(1);
  const f = story.onEnd; story.onEnd = null; if (f) f();
}
$('storyUI').addEventListener('click', e => { if (e.target.id === 'storySkip') return; storyNext(); });
$('storySkip').addEventListener('click', e => { e.stopPropagation(); sfx('cloth'); endStory(); });
$('game').addEventListener('pointerdown', () => { if (state === 'story') storyNext(); });
addEventListener('keydown', e => {
  if (state !== 'story') return;
  const k = e.key.toLowerCase();
  if (['e', ' ', 'enter', 'arrowright'].includes(k)) { if (!e.repeat) storyNext(); e.preventDefault(); }
  if (k === 'escape') endStory();
  e.stopImmediatePropagation();
}, true);
const _renderStory = render;
render = function () {
  if (state !== 'story') { _renderStory(); return; }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // la escena se dibuja por encima del cuadro de texto
  const box = document.querySelector('.storybox'), top = box ? box.getBoundingClientRect().top * dpr : cv.height;
  const shift = Math.max(0, (cv.height - top) * 0.7); story.shift = shift;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.save(); ctx.translate(0, -shift);
  story.list[story.i].draw(story.t);
  ctx.restore();
  if (story.fade > 0) { ctx.globalAlpha = story.fade; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.globalAlpha = 1; }
};
const _tickStory = tickAnims;
tickAnims = function (dt) {
  _tickStory(dt);
  if (state === 'story') {
    story.t += dt; story.fade = Math.max(0, story.fade - dt * 2.2);
    const s = story.list[story.i];
    if (story.chars < s.text.length) { story.chars = Math.min(s.text.length, story.chars + dt * 38); updateStoryUI(); }
  }
  if (dlg.open) tickDialog(dt);
};

// ---------- CONVERSACIONES EN GRANDE ----------
// Lo que se dice al interactuar (hablar, examinar, coger...) sale abajo en grande y para el juego.
// Los gritos de los guardias y los comentarios sueltos siguen saliendo en bocadillos.
const NPC_NAMES = { juglar: 'El juglar', mauro: 'Mauro, el carbonero', bermudo: 'Bermudo, el herrero', anselmo: 'Fray Anselmo', lucas: 'Hermano Lucas', alonso: 'Maese Alonso',
  baker: 'Rosa, la panadera', clockmaker: 'El relojero', lola: 'Lola', bruno: 'Bruno, el leñador', tomasa: 'Tomasa, la granjera', paco: 'Paco', nieves: 'Nieves' };
const dlg = { open: false, queue: [], until: 0, openT: 0, prev: 'play', chars: 0, cur: null };
const _act = act;
act = function () { dlg.until = performance.now() + 6000; _act(); };
const _sayD = say;
say = function (ent, text, t) {
  if (dialogFor(ent, text)) { dlg.queue.push({ ent, text, name: speakerName(ent), look: speakerLook(ent) }); if (!dlg.open) setTimeout(nextDialog, 0); return; }
  _sayD(ent, text, t);
};
function dialogFor(ent, text) {
  if (!ent || !text || (!dlg.open && performance.now() > dlg.until)) return false;
  if (guards.includes(ent) || ent === roomGuard || ent === watcher) return false;
  if (/GUARDIA|POLIC|AGENTE|SOCORRO/.test(text)) return false;
  if (ent === cat || !speakerLook(ent)) return false;       // gatos y animales: siempre en bocadillo
  if (TRIVIAL.some(r => r.test(text))) return false;          // frases sin importancia: bocadillo
  return true;
}
// Frases sin importancia: salen en bocadillo encima de quien habla y no paran el juego
const TRIVIAL = [
  /^Miau/i, /^\+\d/, /^🥚/, /^🎵/, /pez!/, /puñados de moras/, /bota vieja/, /^Mejor lo dejo/, /^¡Uf/, /Tengo hambre/,
  /^Esto me queda/, /Ñam/, /Sorbe/, /ya no hay nada/, /está vacío/, /no queda nada/, /molino cruje/, /^¡?[^ ]{1,12}[!.?…]*$/,
];
function nextDialog() {
  if (dlg.open) return;
  if (!dlg.queue.length) return;
  if (state === 'clue' || state === 'fade') { setTimeout(nextDialog, 200); return; }
  if (state !== 'play') { dlg.queue.splice(0).forEach(d => _sayD(d.ent, d.text, 3)); return; }
  const d = dlg.queue.shift();
  dlg.open = true; dlg.cur = d; dlg.chars = 0; dlg.openT = performance.now(); dlg.prev = state; state = 'dialog';
  $('dlgName').textContent = d.name;
  $('dlgText').textContent = '';
  $('dlg').style.display = 'flex'; $('dlg').classList.toggle('me', d.ent === player);
  drawPortrait();
}
function tickDialog(dt) {
  const d = dlg.cur; if (!d) return;
  // seguro: si otra pantalla ha tomado el control, el cuadro no se queda enganchado (una pista sí vuelve a la conversación)
  if (state !== 'dialog' && state !== 'clue') { dlg.open = false; dlg.cur = null; dlg.queue.length = 0; $('dlg').style.display = 'none'; return; }
  if (dlg.chars < d.text.length) { dlg.chars = Math.min(d.text.length, dlg.chars + dt * 45); $('dlgText').textContent = d.text.slice(0, Math.floor(dlg.chars)); }
  drawPortrait();
}
function dialogNext() {
  if (!dlg.open || performance.now() - dlg.openT < 250) return;
  const d = dlg.cur;
  if (dlg.chars < d.text.length) { dlg.chars = d.text.length; $('dlgText').textContent = d.text; return; }
  sfx('cloth');
  dlg.open = false; dlg.cur = null; $('dlg').style.display = 'none';
  if (state === 'dialog') state = dlg.prev === 'dialog' ? 'play' : dlg.prev;
  dlg.until = performance.now() + 3000;    // por si aún llegan frases de la misma conversación
  if (dlg.queue.length) nextDialog();
  else if (heldToasts.length) setTimeout(() => heldToasts.splice(0).forEach(([t, ms]) => toast(t, ms)), 250);
}
// Los avisos cortos (p. ej. «Nueva anotación en el diario») esperan a que se cierre la conversación,
// para que no salgan a la vez y desaparezcan antes de poder leerlos.
const heldToasts = [];
const _toastD = toast;
toast = function (text, ms = 3500) {
  if (ms < 5000 && (dlg.open || dlg.queue.length || state === 'dialog')) {
    if (!heldToasts.some(h => h[0] === text)) heldToasts.push([text, Math.max(ms, 2500)]);
    return;
  }
  _toastD(text, ms);
};
// solo cuenta un toque que empieza con el cuadro ya abierto (no el mismo toque que abrió la conversación)
$('dlg').addEventListener('pointerdown', () => { dlg.downT = performance.now(); });
$('dlg').addEventListener('click', () => { if ((dlg.downT || 0) > dlg.openT) dialogNext(); });
addEventListener('keydown', e => {
  if (state !== 'dialog') return;
  if (['e', ' ', 'enter', 'escape'].includes(e.key.toLowerCase())) { if (!e.repeat) dialogNext(); e.preventDefault(); }   // la tecla mantenida no cierra
  e.stopImmediatePropagation();
}, true);
function speakerName(ent) {
  if (ent === player) return 'Tú';
  if (ent === shopkeeper) return ERA.shopInfo.title.replace(/^\S+\s/, '');
  if (ent === fruitseller) return 'La vendedora del mercado';
  if (ent === elder) return chapter === 1 ? 'Rosa, ya anciana' : 'El anciano';
  if (room && typeof roomNpc === 'function' && ent === roomNpc()) return NPC_NAMES[room.npcKey] || 'Alguien';
  if (ent.id && NPC_NAMES[ent.id]) return NPC_NAMES[ent.id];
  if (villagers.includes(ent)) return LOOKS[ent.look] && LOOKS[ent.look].dress ? 'Una vecina' : 'Un vecino';
  if (ent.id) return ent.id[0].toUpperCase() + ent.id.slice(1);
  return '';
}
function speakerLook(ent) {
  if (ent === player) return playerLook();
  if (ent === shopkeeper) return LOOKS.shopkeeper;
  if (ent === fruitseller) return LOOKS.fruitseller;
  if (ent === elder) return LOOKS.elder;
  if (room && typeof roomNpc === 'function' && ent === roomNpc()) return LOOKS[room.look];
  if (ent.look && LOOKS[ent.look]) return LOOKS[ent.look];
  return null;
}
const portraitCv = $('dlgFace'), portraitCtx = portraitCv.getContext('2d');
function drawPortrait() {
  const d = dlg.cur; if (!d) return;
  const L = d.look, k = Math.min(window.devicePixelRatio || 1, 2), S = 92;
  if (portraitCv.width !== S * k) { portraitCv.width = portraitCv.height = S * k; }
  const g = portraitCtx; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, S * k, S * k);
  if (!L) return;
  const main = ctx; ctx = g;
  try {
    g.setTransform(k, 0, 0, k, 0, 0); g.lineJoin = 'round'; g.lineCap = 'round';
    const talking = dlg.chars < d.text.length;
    ctx.save(); ctx.translate(S / 2, S * 0.5 + (talking ? Math.abs(Math.sin(time * 12)) * 1.5 : 0)); ctx.scale(1.35, 1.35); ctx.translate(0, 62);
    drawPerson({ x: 0, y: 0, dir: Math.PI / 2, step: 0, seed: 4, r: 11, hop: 0 }, L);
    ctx.restore();
  } finally { ctx = main; }
}
// La pantalla de «pieza conseguida» espera a que se cierren las conversaciones y las pistas
const _showWinD = showWin;
let winWait = null;
showWin = function () {
  const now = { chapter, pieces };
  clearTimeout(winWait);
  const tryWin = () => {
    if (state === 'intro' || state === 'story' || chapter !== now.chapter || pieces !== now.pieces) return;   // se ha empezado otra partida
    if (state !== 'play' || dlg.open || dlg.queue.length) { winWait = setTimeout(tryWin, 200); return; }
    _showWinD();
  };
  tryWin();
};
