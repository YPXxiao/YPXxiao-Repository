// world.js: the painted pieces of the scroll world: sky, hills, buildings, people, desks, signs, Clawd and the token
// creature (字灵). Everything draws in the current camera with the painterly primitives from engine.js.

// ---------- sky ----------
// k: 0 = late afternoon, .5 = dusk, 1 = deep night. A few stacked bands, a sinking sun, stars after dusk.
function sky(k, t, o = {}) {
  const top = kf(k, [[0, [0x6F, 0x8C, 0xB8]], [.5, [0x3A, 0x30, 0x62]], [1, [0x0A, 0x0C, 0x1E]]], x => x);
  const bot = kf(k, [[0, [0xF2, 0xC9, 0x96]], [.5, [0xE0, 0x7C, 0x5C]], [1, [0x1E, 0x1D, 0x40]]], x => x);
  const g = X.createLinearGradient(0, -80, 0, 980), h = c => `rgb(${c.map(Math.round).join(',')})`;
  g.addColorStop(0, h(top)); g.addColorStop(.75, h(bot)); g.addColorStop(1, h(bot.map((v, i) => lerp(v, top[i], .3))));
  X.fillStyle = g; X.fillRect(-400, -400, W + 800, H + 800);
  if (o.sun != null && k < .78) {
    const sy = lerp(420, 860, seg(k, .15, .72)), a = 1 - seg(k, .55, .78);
    light(o.sun, sy, 520, '#FF9A5A', .8 * a); shape(ell(o.sun, sy, 66, 66, 28), 'sun', { fill: '#FFD49A', edge: 0, emit: '#FFB070', emitA: a });
  }
  if (k > .5) for (let i = 0; i < 90; i++) {
    const tw = .55 + .45 * Math.sin(t * (1.3 + hash(i + 3) * 2) + i), r = (1 + 2.2 * hash(i + 7)) * tw * seg(k, .5, .9), x = hash(i) * (W + 200) - 100, y = hash(i + 40) * 600 - 40;
    if (r < .5) continue;
    X.fillStyle = rgba(P.cream, .85); X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill();
    if (r > 2) light(x, y, r * 6, P.cream, .35);
  }
}
// a band of rolling hills between x0 and x1
function hills(x0, x1, baseY, amp, col, key, o = {}) {
  const pts = [], step = 60;
  for (let x = Math.floor(x0 / step) * step; x <= x1 + step; x += step) pts.push([x, baseY - amp * (.5 + .5 * Math.sin(x * .0031 + key) * Math.sin(x * .0013 + key * 2.1))]);
  X.save(); X.fillStyle = col; X.beginPath(); X.moveTo(pts[0][0], baseY + 900);
  for (const [x, y] of pts) X.lineTo(x, y + jit('h' + key, x, 1.2)); X.lineTo(pts[pts.length - 1][0], baseY + 900); X.closePath(); X.fill();
  if (o.rim) { X.strokeStyle = o.rim; X.lineWidth = 2; X.beginPath(); pts.forEach(([x, y], i) => (i ? X.lineTo : X.moveTo).call(X, x, y + jit('h' + key, x, 1.2))); X.stroke(); }
  X.restore();
}
// mist: a soft band of fog lying over a layer
function mist(y, h, col, a) { const g = X.createLinearGradient(0, y - h, 0, y + h); g.addColorStop(0, rgba(col, 0)); g.addColorStop(.5, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); X.fillStyle = g; X.fillRect(CAM.cx - 2000, y - h, 4000, 2 * h); }

// ---------- buildings ----------
// lit(i, x, y) 0..1 per window; colorK blends the walls from grey-night to their own colour
function building(x, groundY, w, h, o = {}) {
  const key = 'b' + (o.key ?? x), ck = o.colorK ?? 0, nightK = o.night ?? .6;
  const wall = mix(mix('#3B3A52', o.col || '#B8805F', ck), '#0B0C1C', nightK * (1 - ck * .55));
  shape(rect(x, groundY - h, w, h + 6), key, { fill: wall, ink: o.ink ?? '#0B0A12', lw: 1.6, wob: .8, sharp: true });
  if (o.roof) shape([[x - 10, groundY - h + 2], [x + w / 2, groundY - h - o.roof], [x + w + 10, groundY - h + 2]], key + 'r', { fill: mix(wall, '#000000', .3), ink: '#0B0A12', lw: 1.4, wob: .6, sharp: true });
  const cols = Math.max(1, Math.floor((w - 24) / 36)), rows = Math.max(1, Math.floor((h - 34) / 48)), gx = (w - cols * 36) / 2 + 9, kn = strKey(key);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, wx = x + gx + c * 36, wy = groundY - h + 24 + r * 48, L = o.lit ? clamp(o.lit(i, wx + 9, wy + 13)) : 0;
    const wc = L > .03 ? mix(mix(wall, '#000000', .35), ['#FFCF7A', '#FFE7B0', '#FFB98A', '#CBE6FF'][Math.floor(hash(i + kn) * 4)], L) : mix(wall, '#000000', .35);
    X.fillStyle = wc; X.fillRect(wx, wy, 18, 26);
    if (L > .3) { EM.fillStyle = rgba(wc, L); EM.fillRect(wx, wy, 18, 26); if (o.spill) light(wx + 9, wy + 13, 44, '#FFC46B', .22 * L); }
  }
}

// ---------- people ----------
// (x, y) = feet; h = height px. o: { col, skin, hair, pose: 'stand'|'type'|'cheer'|'point'|'hold', flip, t, walk, prop(s), key, rim (colour) }
function person(x, y, h, o = {}) {
  const t = o.t ?? T, s = h / 100, f = o.flip ? -1 : 1, key = 'p' + (o.key ?? x), col = o.col || P.teal, skin = o.skin || '#E9BE98';
  const sit = o.pose === 'type', bounce = o.pose === 'cheer' ? -Math.abs(Math.sin((bpOf(t) + (o.phase || 0)) * Math.PI)) * 12 * s : 0;
  const by = y + bounce, hip = sit ? by - 34 * s : by - 44 * s, sh = hip - 34 * s, inkc = o.ink || '#120F18';
  if (sit) ink([[x, hip], [x + 22 * s * f, hip + 2 * s], [x + 24 * s * f, by]], 6 * s, inkc, key + 'l');
  else for (const d of [-1, 1]) ink([[x + d * 6 * s, hip], [x + d * 8 * s + (o.walk != null ? Math.sin(o.walk + d * 1.5) * 9 * s : 0), by]], 6.4 * s, inkc, key + 'l' + d);
  shape(rrect(x - 15 * s, sh, 30 * s, hip - sh + 8 * s, 10 * s), key + 'b', { fill: col, ink: inkc, lw: Math.max(1, 1.6 * s), wob: .6 * s });
  const raise = o.pose === 'cheer' ? 1 : o.pose === 'point' || o.pose === 'hold' ? .85 : (o.arm || 0);
  const typ = sit ? Math.sin(t * 22 + x) * 3 * s : 0;
  const hand = sit ? [x + 30 * s * f, sh + 22 * s + typ] : [x + (14 + 18 * (1 - raise)) * s * f, sh + lerp(30, -28, raise) * s];
  ink([[x + 12 * s * f, sh + 6 * s], [lerp(x + 22 * s * f, hand[0], .5), lerp(sh + 18 * s, hand[1], .5)], hand], 5.5 * s, inkc, key + 'a');
  const other = o.pose === 'cheer' ? [x - 30 * s * f, sh - 26 * s] : sit ? [x + 28 * s * f, sh + 26 * s - typ] : [x - 16 * s * f, sh + 34 * s];
  ink([[x - 12 * s * f, sh + 6 * s], other], 5.5 * s, inkc, key + 'a2');
  const hx = x + 2 * s * f, hy = sh - 15 * s;
  shape(ell(hx, hy, 14 * s, 15 * s, 16), key + 'h', { fill: skin, ink: inkc, lw: Math.max(1, 1.5 * s), wob: .5 * s });
  shape(ell(hx - 2 * s * f, hy - 8 * s, 13 * s, 8 * s, 14), key + 'hr', { fill: o.hair || '#2C2220', edge: 0, wob: .5 * s });
  if (o.rim) for (const [c, a] of [[X, .7], [EM, .45]]) {             // rim light: a thin edge along the back of the head and the side of the body
    c.save(); c.strokeStyle = rgba(o.rim, a); c.lineWidth = Math.max(1, 1.3 * s); c.lineCap = 'round'; c.beginPath();
    if (f > 0) c.ellipse(hx, hy, 14 * s, 15 * s, 0, -1.25, .55); else c.ellipse(hx, hy, 14 * s, 15 * s, 0, Math.PI - .55, Math.PI + 1.25);
    c.moveTo(x + 15 * s * f, sh + 11 * s); c.lineTo(x + 15 * s * f, hip - 2 * s); c.stroke(); c.restore();
  }
  if (s > .45 && !o.back) for (const d of [-1, 1]) { X.fillStyle = inkc; X.beginPath(); X.ellipse(hx + (4 * f + d * 5) * s, hy + 1 * s, 1.7 * s, 2.3 * s, 0, 0, TAU); X.fill(); }
  if (o.prop) { X.save(); X.translate(hand[0], hand[1]); o.prop(s); X.restore(); }
  return { hand, head: [hx, hy] };
}
// a desk with a glowing screen; (x, y) = floor under its front edge
function desk(x, y, s, o = {}) {
  const key = 'd' + x;
  shape(rect(x - 64 * s, y - 54 * s, 128 * s, 11 * s), key, { fill: '#5A3B28', ink: '#120F18', lw: 1.4, sharp: true });
  ink([[x - 54 * s, y - 44 * s], [x - 54 * s, y]], 5 * s, '#120F18', key + 'l'); ink([[x + 54 * s, y - 44 * s], [x + 54 * s, y]], 5 * s, '#120F18', key + 'r');
  shape(rrect(x - 36 * s, y - 108 * s, 72 * s, 50 * s, 6 * s), key + 's', { sharp: true, fill: o.screen || '#9FC4E8', ink: '#120F18', lw: 1.4, emit: o.screen || '#9FC4E8', emitA: .8 });
  ink([[x, y - 58 * s], [x, y - 54 * s]], 6 * s, '#120F18', key + 'st');
  light(x, y - 84 * s, 170 * s, '#9FC4E8', o.glow ?? .6);
  beam(x, y - 84 * s, Math.PI * .5, .9, 220 * s, '#9FC4E8', .5);
}
// a hanging neon sign: text in a glowing tube colour, on a dark board
function neon(x, y, lines, t, o = {}) {
  const on = o.on ?? 1, flick = o.flick != null && t < o.flick + .35 ? [0, 1, .2, 1, 0, 1][Math.floor((t - o.flick) * 18) % 6] : 1, k = on * flick;
  const w = o.w || 520, h = o.h || 150, key = 'neon' + x;
  ink([[x + 30, y - 80], [x + 40, y]], 2, '#120F18', key + 'w1'); ink([[x + w - 30, y - 80], [x + w - 40, y]], 2, '#120F18', key + 'w2');
  shape(rrect(x, y, w, h, 14), key, { fill: '#17141F', ink: '#05040A', lw: 2, sharp: true });
  lines.forEach(([s, size, col, font, dy], i) => text(s, x + w / 2, y + (dy ?? (h / 2 + size * .36)), { font: font || 'en', w: 700, size, col: k > .5 ? col : mix(col, '#17141F', .75), align: 'center', glow: k > .5 ? 1 : 0, track: font === 'mono' ? 3 : 2 }));
  if (k > .5) light(x + w / 2, y + h / 2, w * .9, o.col || P.amber, .35 * k);
}

// ---------- Clawd, redrawn for this engine ----------
// (x, y) = ground between the feet, u = unit (Clawd is 10u wide, 8u tall). o: { arm (0..1 raise right), prop(u), look, bounce, key }
function clawd(x, y, u, o = {}) {
  const key = 'clawd' + (o.key ?? ''), b = (o.bounce ?? 1) * Math.abs(Math.sin(bpOf(T) * Math.PI)) * .35 * u, top = y - 8 * u - b;
  for (const [lx, far] of [[-4, 0], [-2, 1], [1, 1], [3, 0]]) shape(rect(x + lx * u, y - 2.4 * u, u, 2.4 * u), key + 'leg' + lx, { fill: far ? P.clayDk : '#C46A4C', ink: '#120F18', lw: 1.3, wob: .3, sharp: true });
  const arm = o.arm || 0;
  shape(rect(x - 6.9 * u, top + 3.2 * u, 2.2 * u, u), key + 'aL', { fill: P.clay, ink: '#120F18', lw: 1.3, wob: .3, sharp: true });
  const ax = x + 4.9 * u, ay = top + 3.5 * u, ang = -1.25 * arm, tip = [ax + Math.cos(ang) * 2.2 * u, ay + Math.sin(ang) * 2.2 * u];
  ink([[ax, ay], tip], u * .95, P.clay, key + 'aR', { taper: false, wob: .3 });
  shape(rect(x - 5 * u, top, 10 * u, 6 * u), key + 'body', { fill: P.clay, ink: '#120F18', lw: 1.8, wob: .5, sharp: true });
  if (!o.back) for (const s of [-1, 1]) { const wk = s > 0 ? clamp(o.wink || 0) : 0, eh = 2 * u * (1 - .85 * wk);   // o.wink closes the right eye
    shape(rect(x + s * 2.5 * u - .5 * u + (o.look || 0) * .4 * u, top + 1.1 * u + (2 * u - eh) * .6, u, eh), key + 'eye' + s, { fill: '#120F18', edge: 0, wob: .2, sharp: true }); }
  if (o.prop) { X.save(); X.translate(...tip); o.prop(u); X.restore(); }
  if (o.rim) ink([[x + 5 * u, top + .3 * u], [x + 5 * u, top + 5.8 * u]], u * .3, o.rim, key + 'rim', { emit: o.rim, taper: false });
}

// ---------- the token creature (字灵) ----------
// A soft body full of small warm lights. align 0..1 pulls the lights from a loose drift into ordered rings: the
// film's picture of "emergence"; at 1 every light sits in place in the same frame.
const TOK_N = 74, TOK_RINGS = [6, 12, 20, 36];
const tokTarget = i => { let r = 0, n = i; while (n >= TOK_RINGS[r]) { n -= TOK_RINGS[r]; r++; } const a = n / TOK_RINGS[r] * TAU + r * .4; return [Math.cos(a) * (r + 1) / 4, Math.sin(a) * (r + 1) / 4]; };
// o: { s, align, stagger, open (0..1), glow, walk, key, awake (warm & bright) }
function creature(x, ground, t, o = {}) {
  const s = o.s ?? 1, rx = 200 * s, ry = 250 * s, al = clamp(o.align || 0), key = 'cr' + (o.key || '');
  const bob = Math.sin(bpOf(t) * Math.PI) * 6 * s + (o.walk != null ? Math.abs(Math.sin(o.walk)) * 12 * s : 0), cy = ground - ry - 22 * s - bob;
  const awake = o.awake ?? 0, body = mix('#E8B46A', '#FFE2A8', awake), glowK = (o.glow ?? .4) + awake * .6;
  shape(ell(x, ground + 4, rx * .9, 12 * s + 4, 22), key + 'sh', { fill: 'rgba(0,0,0,0)', edge: 0 });
  X.save(); X.fillStyle = 'rgba(5,4,12,.45)'; X.beginPath(); X.ellipse(x, ground + 4, rx * .9, 12 * s + 4, 0, 0, TAU); X.fill(); X.restore();
  light(x, cy, rx * 2.6, '#FFB45A', .55 * glowK);
  for (const d of [-1, 1]) { const lx = x + d * rx * .38 + (o.walk != null ? Math.sin(o.walk + d * 1.6) * 24 * s : 0); ink([[x + d * rx * .34, cy + ry * .82], [lx, ground]], 18 * s, '#A9692F', key + 'leg' + d); }
  shape(ell(x, cy, rx, ry, 34), key + 'body', { fill: body, ink: '#2A1A10', lw: Math.max(1.2, 2.2 * s), edge: 1.4, edgeW: 14 * s, emit: '#FFB45A', emitA: .25 + .5 * awake });
  for (let i = 0; i < TOK_N; i++) {
    const a = hash(i) * TAU, r = Math.sqrt(hash(i + 50)) * .84, dA = wob(t, .23 + hash(i + 9) * .3, hash(i + 3)) * .5;
    const loose = [Math.cos(a + dA) * r, Math.sin(a + dA) * r], tight = tokTarget(i).map(v => v * .84), k = o.stagger ? clamp(al * (1.15 - .3 * hash(i + 7))) : al;
    const px = x + lerp(loose[0], tight[0], k) * rx, py = cy + lerp(loose[1], tight[1], k) * ry, pr = (4.5 + 3.5 * hash(i + 20)) * Math.max(.45, s) * (1 + .35 * awake * pulse(t, 5));
    X.fillStyle = mix('#FFF0C8', '#FFFFFF', hash(i + 30)); X.beginPath(); X.arc(px, py, pr, 0, TAU); X.fill();
    EM.fillStyle = '#FFD890'; EM.beginPath(); EM.arc(px, py, pr * 1.4, 0, TAU); EM.fill();
  }
  const ex = rx * .32, ey = cy - ry * .4, es = Math.max(.5, s), op = clamp(o.open || 0);
  for (const sd of [-1, 1]) {
    if (op < .15) ink([[x + sd * ex - 16 * es, ey], [x + sd * ex, ey + 8 * es], [x + sd * ex + 16 * es, ey]], 3.2 * es, '#2A1A10', key + 'e' + sd);
    else { shape(ell(x + sd * ex, ey, 13 * es, 22 * es * op, 16), key + 'e' + sd, { fill: '#1B1210', edge: 0, wob: .3 }); X.fillStyle = P.cream; X.beginPath(); X.arc(x + sd * ex + 4 * es, ey - 8 * es * op, 4.5 * es, 0, TAU); X.fill(); }
  }
  return { cx: x, cy, rx, ry };
}
// a ring of light bursting outward along the ground: the shockwave when the lights try to align
function shock(x, y, t, t0, r1 = 700) {
  const a = t - t0; if (a < 0 || a > .7) return;
  const k = expoOut(a / .7), r = 40 + r1 * k;
  X.save(); X.globalCompositeOperation = 'lighter'; X.strokeStyle = rgba('#FFD890', .7 * (1 - k)); X.lineWidth = 10 * (1 - k) + 1;
  X.beginPath(); X.ellipse(x, y, r, r * .2, 0, 0, TAU); X.stroke(); X.restore();
  EM.save(); EM.strokeStyle = rgba('#FFD890', 1 - k); EM.lineWidth = 8; EM.beginPath(); EM.ellipse(x, y, r, r * .2, 0, 0, TAU); EM.stroke(); EM.restore();
}
// a logo seal: a gold ring stamped on a beat. The official logo goes inside, unaltered; until then, the family's name.
function seal(name, x, y, r, t, t0, logo) {
  if (t < t0) return;
  const a = t - t0, k = backOut(clamp(a * 5));
  X.save(); X.translate(x, y); X.scale(k, k); X.rotate(-.06);
  X.fillStyle = 'rgba(14,12,24,.8)'; X.beginPath(); X.arc(0, 0, r, 0, TAU); X.fill();
  X.strokeStyle = P.gold; X.lineWidth = 2.4; X.beginPath(); X.arc(0, 0, r, 0, TAU); X.stroke(); X.lineWidth = 1; X.beginPath(); X.arc(0, 0, r - 9, 0, TAU); X.stroke();
  X.restore();
  if (k > .7 && logo) { logo(X, x, y, r * 1.05, P.gold); logo(EM, x, y, r * 1.05, '#FFC860'); }
  else if (k > .7) text(name.toUpperCase(), x, y + r * .12, { font: 'en', w: 700, size: Math.min(r * .32, r * 2.4 / name.length), col: P.gold, align: 'center', glow: .5, track: 1 });
  if (a < .35) light(x, y, r * 3, P.gold, 1 - a / .35);
}

// ---------- the token spirit (字灵), v2 ----------
// No outline: a soft luminous figure (a round head over a tapering body) with ~130 warm lights moving inside it.
// align 0..1 pulls every light from its drift onto an even hexagonal lattice that keeps the same silhouette: order
// appearing inside the figure, the film's picture of "emergence". At 1 they hold in the same frame and threads join them.
// o: { s (scale), align, stagger, open (0..1: two bright eyes), awake (0..1), lean }
const WISP_N = 130;
const wispIn = (x, y) => Math.hypot(x, (y + .6) * 1.05) < .36 || (y > -.36 && y < .9 && Math.abs(x) < lerp(.4, .14, (y + .36) / 1.26) * (y > .7 ? Math.sqrt(1 - ((y - .7) / .2) ** 2) : 1));
const WISP = (() => {
  const loose = []; for (let i = 0; loose.length < WISP_N; i++) { const x = (hash(i * 2.13) - .5) * .9, y = hash(i * 3.71 + 5) * 1.6 - .98; if (wispIn(x, y)) loose.push([x, y]); }
  const lat = [], d = .085; for (let r = -14; r <= 12; r++) for (let c = -6; c <= 6; c++) { const x = c * d + (r % 2 ? d / 2 : 0), y = r * d * .87; if (wispIn(x, y)) lat.push([x, y]); }
  lat.sort((a, b) => Math.hypot(a[0], a[1] + .1) - Math.hypot(b[0], b[1] + .1));
  const tgt = lat.slice(0, WISP_N).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  const order = loose.map((p, i) => i).sort((a, b) => loose[a][1] - loose[b][1] || loose[a][0] - loose[b][0]);   // nearest-ish pairing
  return order.map((li, k) => ({ p: loose[li], q: tgt[k] || loose[li], size: .7 + .7 * hash(li + 11), ph: hash(li + 23) * TAU }));
})();
function wispBody(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x, y - .6 * s, .36 * s, .34 * s, 0, 0, TAU);
  ctx.moveTo(x - .4 * s, y - .36 * s);
  ctx.bezierCurveTo(x - .44 * s, y + .2 * s, x - .2 * s, y + .9 * s, x, y + .92 * s);
  ctx.bezierCurveTo(x + .2 * s, y + .9 * s, x + .44 * s, y + .2 * s, x + .4 * s, y - .36 * s); ctx.closePath();
}
function wisp(x, y, t, o = {}) {
  const s = (o.s ?? 1) * 230, al = clamp(o.align || 0), awake = o.awake ?? 0, br = 1 + .025 * Math.sin(t * 2.2);
  light(x, y - .1 * s, s * 2, '#FFB45A', .3 + .15 * awake);
  // the body: a soft warm glow in the figure's shape, brighter at the core, no line around it
  for (const [ctx, a] of [[X, .30 + .08 * awake], [EM, .32 + .1 * awake]]) {
    const g = ctx.createRadialGradient(x, y - .25 * s, 0, x, y - .1 * s, s * 1.05);
    g.addColorStop(0, rgba('#FFE7B8', a)); g.addColorStop(.6, rgba('#F2A64E', a * .55)); g.addColorStop(1, rgba('#C8642E', 0));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; wispBody(ctx, x, y, s * br); ctx.fill(); ctx.restore();
  }
  const pts = WISP.map((w, i) => {
    const k = o.stagger ? clamp(al * (1.15 - .3 * hash(i + 7))) : al;
    const dx = Math.sin(t * (.7 + .6 * hash(i)) + w.ph) * .04, dy = Math.cos(t * (.6 + .5 * hash(i + 3)) + w.ph) * .05;
    return [x + lerp(w.p[0] + dx, w.q[0], k) * s * br, y + lerp(w.p[1] + dy, w.q[1], k) * s * br, w];
  });
  if (al > .5) {                                               // threads between neighbours on the lattice
    const a = seg(al, .5, 1);
    for (const [c, alpha, lw] of [[X, .32 * a, 1.1], [EM, .5 * a, 1]]) {
      c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba('#FFD890', alpha); c.lineWidth = lw; c.beginPath();
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < Math.min(pts.length, i + 14); j++) {
        const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]); if (d < .1 * s) { c.moveTo(pts[i][0], pts[i][1]); c.lineTo(pts[j][0], pts[j][1]); }
      }
      c.stroke(); c.restore();
    }
  }
  for (const [px, py, w] of pts) {
    const r = w.size * (2.6 + 1.4 * awake * pulse(t, 5)) * Math.sqrt(o.s ?? 1);
    light(px, py, r * 5, '#FFC46B', .45 + .05 * awake);
    X.fillStyle = '#FFF6E2'; X.beginPath(); X.arc(px, py, r, 0, TAU); X.fill();
  }
  const op = clamp(o.open || 0);
  for (const sd of [-1, 1]) {
    const ex = x + sd * .13 * s, ey = y - .6 * s;
    if (op <= .05) { X.strokeStyle = rgba('#5A2E14', .8); X.lineWidth = 3 * Math.sqrt(o.s ?? 1); X.beginPath(); X.arc(ex, ey - 4, 10 * Math.sqrt(o.s ?? 1), .2 * Math.PI, .8 * Math.PI); X.stroke(); }
    else { X.fillStyle = '#3A1E0E'; X.beginPath(); X.ellipse(ex, ey, 9 * op * Math.sqrt(o.s ?? 1), 14 * op * Math.sqrt(o.s ?? 1), 0, 0, TAU); X.fill(); light(ex, ey, 30 * op, '#FFFFFF', .8); X.fillStyle = '#FFFFFF'; X.beginPath(); X.ellipse(ex, ey, 6 * op * Math.sqrt(o.s ?? 1), 11 * op * Math.sqrt(o.s ?? 1), 0, 0, TAU); X.fill(); }
  }
  return { cx: x, cy: y, s };
}

// ---------- beat sync ----------
// kick(t, k): 1 on each kick of the BGM (from data/onsets.js), decaying with rate k. Drives camera punches and flashes.
const lastHit = (list, t) => { let lo = 0, hi = list.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (list[m] <= t) { r = m; lo = m + 1; } else hi = m - 1; } return r < 0 ? -1e9 : list[r]; };
const kick = (t, k = 9) => Math.exp(-(t - lastHit(ONSETS.kick, t)) * k);
const snare = (t, k = 12) => Math.exp(-(t - lastHit(ONSETS.snare, t)) * k);
// the camera's punch on each kick: a 60 ms attack instead of an instant jump, and gentler at 30 fps
const kickZ = t => { const d = t - lastHit(ONSETS.kick, t); return (LOWFPS() ? .6 : 1) * (d < .06 ? d / .06 : Math.exp(-(d - .06) * 8)); };

// ---------- breakthrough cut-scenes: shared pieces ----------
// shootingStar: a streak of light climbing to a point and hanging there before the impact at t0 (its trail turns gold
// on `turn` seconds before t0). Returns the head position.
function shootingStar(t, t0, from, to, o = {}) {
  const tl = t0 - (o.flight ?? 1.25), gold = t0 - (o.turn ?? .6), k = seg(t, tl, t0 - .12); if (t < tl || t > t0 + .05) return;
  const p = q => { const e = easeIO(q); return [lerp(from[0], to[0], e), lerp(from[1], to[1], e) - (o.arc ?? 260) * Math.sin(e * Math.PI)]; };
  const isGold = t > gold, g = seg(t, gold, gold + .12), col = isGold ? '#FFD36B' : '#B79CFF', hot = isGold ? '#FFF4C8' : '#E8DEFF';
  const trail = []; for (let i = 0; i <= 26; i++) trail.push(p(Math.max(0, k - i * .018)));
  for (let i = 0; i < trail.length - 1; i++) {
    const a = 1 - i / trail.length; X.save(); X.globalCompositeOperation = 'lighter'; X.strokeStyle = rgba(col, .8 * a); X.lineWidth = 16 * a + 1; X.lineCap = 'round';
    X.beginPath(); X.moveTo(...trail[i]); X.lineTo(...trail[i + 1]); X.stroke(); X.restore();
    EM.strokeStyle = rgba(col, a); EM.lineWidth = 12 * a; EM.lineCap = 'round'; EM.beginPath(); EM.moveTo(...trail[i]); EM.lineTo(...trail[i + 1]); EM.stroke();
  }
  const [hx, hy] = p(k), hang = seg(t, t0 - .35, t0);
  light(hx, hy, 160 + 220 * g + 300 * hang, col, 1); light(hx, hy, 40 + 60 * hang, hot, 1);
  for (let i = 0; i < 10; i++) { const q = frac(t * 3 + hash(i)), a = hash(i + 4) * TAU; light(hx - (trail[3][0] - hx) * q * 4 + Math.cos(a) * 30 * q, hy - (trail[3][1] - hy) * q * 4 + Math.sin(a) * 30 * q, 14 * (1 - q), hot, 1 - q); }
  if (g > 0 && g < 1) light(hx, hy, 900 * g, '#FFD36B', 1.2 * (1 - g));            // the gold "tell"
  return [hx, hy];
}
// glyphPoints(str, o, step): points sampled inside a string's glyphs (centred on 0, 0), cached; for type made of light
const GLYPHS = {};
function glyphPoints(str, o, step = 6) {
  const key = str + JSON.stringify(o) + step; if (GLYPHS[key]) return GLYPHS[key];
  const c = mk(2400, 600), g = c.getContext('2d'); setFont(g, o); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(str, 1200, 300);
  const d = g.getImageData(0, 0, 2400, 600).data, pts = [];
  for (let y = 0; y < 600; y += step) for (let x = 0; x < 2400; x += step) if (d[(y * 2400 + x) * 4 + 3] > 128) pts.push([x - 1200 + (hash(x * 7 + y) - .5) * step * .6, y - 300 + (hash(y * 3 + x) - .5) * step * .6]);
  return (GLYPHS[key] = pts);
}
// burst(x, y, t, t0): the impact: a flash, rays turning out of the point, shockwave rings
function burst(x, y, t, t0, o = {}) {
  const lt = t - t0; if (lt < 0 || lt > (o.life ?? 2.5)) return;
  const fade = 1 - seg(lt, (o.life ?? 2.5) - .8, o.life ?? 2.5);
  light(x, y, 900 + 400 * expoOut(lt), '#FFD58A', 1.4 * Math.exp(-lt * 2.2) + .25 * fade);
  X.save(); X.globalCompositeOperation = 'lighter'; X.translate(x, y); X.rotate(lt * .18);
  for (let i = 0; i < 22; i++) {
    const w = .025 + .03 * hash(i), r = 2200 * expoOut(seg(lt, 0, .5)), a = (.16 + .1 * hash(i + 3)) * fade * (Math.exp(-lt * 1.2) * .8 + .2) * (1 + .5 * kick(t));
    const g = X.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, rgba('#FFF1C8', a)); g.addColorStop(1, rgba('#FFB850', 0));
    X.fillStyle = g; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r, i / 22 * TAU - w, i / 22 * TAU + w); X.closePath(); X.fill();
  }
  X.restore();
  for (let i = 0; i < 3; i++) { const q = seg(lt, i * .1, .9 + i * .1); if (q <= 0 || q >= 1) continue; const r = 60 + 1500 * expoOut(q);
    for (const [c, al] of [[X, .7], [EM, 1]]) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba('#FFE6A0', (1 - q) * al); c.lineWidth = 16 * (1 - q) + 2; c.beginPath(); c.ellipse(x, y, r, r * .55, 0, 0, TAU); c.stroke(); c.restore(); } }
}
// lightType(str, cx, cy, t, t0, o): a word made of light. At t0 its particles fly out from (o.from) and home in on the
// letters, staggered; once they land the word solidifies with a sheen sweeping across it.
function lightType(str, cx, cy, t, t0, o = {}) {
  const lt = t - t0; if (lt < 0) return;
  const f = { font: o.font === 'cn' && !CJK.test(str) ? 'serif' : o.font || 'en', w: o.w || 900, size: o.size || 220, track: o.track ?? 8 }, pts = glyphPoints(str, f, o.step || 7), from = o.from || [cx, cy];
  const land = o.land ?? 1.3, solid = seg(lt, land - .25, land + .2), A = o.alpha ?? 1; if (A <= .003) return;
  for (let i = 0; i < pts.length; i++) {
    const h = hash(i * 1.37), a = h * TAU, sp = 300 + 700 * hash(i + 9), d0 = .25 + .35 * hash(i + 4), k = easeIO(seg(lt, d0, d0 + .55 + .3 * hash(i + 2)));
    const out = expoOut(seg(lt, 0, d0)), ox = from[0] + Math.cos(a) * sp * out, oy = from[1] + Math.sin(a) * sp * .6 * out;
    const x = lerp(ox, cx + pts[i][0], k), y = lerp(oy, cy + pts[i][1], k), r = 1.8 + 1.4 * h;
    if (solid > .98) break;
    X.fillStyle = rgba('#FFF4DA', (1 - solid) * A); X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill();
    EM.fillStyle = rgba('#FFC860', .8 * (1 - solid) * A); EM.beginPath(); EM.arc(x, y, r * 1.8, 0, TAU); EM.fill();
  }
  if (solid > 0) {
    X.save(); X.globalAlpha *= solid * A; setFont(X, f); X.textAlign = 'center'; X.textBaseline = 'middle';
    const sheen = frac((lt - land) / 2.2) * 2.6 - .8, gr = X.createLinearGradient(cx - 700, 0, cx + 700, 0);
    gr.addColorStop(0, '#E8B04A'); gr.addColorStop(clamp(sheen - .07), '#F5C766'); gr.addColorStop(clamp(sheen), '#FFFBEA'); gr.addColorStop(clamp(sheen + .07), '#F5C766'); gr.addColorStop(1, '#D9962E');
    X.fillStyle = gr; X.shadowColor = '#FFB040'; X.shadowBlur = 30; X.fillText(str, cx, cy); X.restore();
    EM.save(); EM.globalAlpha = .5 * solid * A; setFont(EM, f); EM.textAlign = 'center'; EM.textBaseline = 'middle'; EM.fillStyle = '#FFC860'; EM.fillText(str, cx, cy); EM.restore();
  }
}

// ---------- the city at night, done as light ----------
// A field of city lights on a ground plane seen in perspective (blocks, avenues, moving traffic), reaching the horizon
// through haze, and a near skyline of dark towers with sparse warm windows. Nothing is coloured in: the light carries it.
// lit(x, z) 0..1 says how far the wave of light has reached a ground point.
const FIELD = (() => {
  const L = [], r = lcg(31);
  for (let bx = -40; bx <= 40; bx++) for (let bz = 1; bz <= 70; bz++) {
    const n = 2 + Math.floor(r() * 7 * (1 - bz / 90));
    for (let i = 0; i < n; i++) L.push({ x: bx * 150 + 20 + r() * 110, z: bz * 150 + 20 + r() * 110, c: r(), ph: r() });
  }
  return L;
})();
// cam: { x, h (height), z (position along the ground), f, hy (horizon y on screen) }
function fieldPt(x, z, cam) { const zz = z - cam.z; if (zz < 40) return null; return [W / 2 + cam.f * (x - cam.x) / zz, cam.hy + cam.f * cam.h / zz, zz]; }
function lightField(t, cam, lit) {
  // haze and the glow of the city on the low sky
  const glowK = clamp(lit(0, 3000) * 1.2), hz = X.createLinearGradient(0, cam.hy - 260, 0, cam.hy + 60);
  hz.addColorStop(0, rgba('#2A2550', 0)); hz.addColorStop(.75, rgba(mix('#3A3260', '#E0904A', glowK), .55)); hz.addColorStop(1, rgba(mix('#1A1838', '#FFB060', glowK), .7));
  X.fillStyle = hz; X.fillRect(0, cam.hy - 260, W, 320);
  X.fillStyle = '#05050C'; X.fillRect(0, cam.hy, W, H - cam.hy + 400);
  // avenues: faint lines of light running to the horizon, with traffic
  for (let ax = -40; ax <= 40; ax += 4) {
    const x = ax * 150, a = fieldPt(x, 160, cam), b = fieldPt(x, 10500, cam); if (!a || !b) continue;
    const k = lit(x, 3000); if (k < .02) continue;
    const g = X.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, rgba('#FFC27A', .55 * k)); g.addColorStop(1, rgba('#FFC27A', 0));
    X.strokeStyle = g; X.lineWidth = 1.6; X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.stroke();
    for (let c = 0; c < 6; c++) { const z = 200 + frac(t * (.02 + .02 * hash(ax + c)) + hash(c * 7 + ax)) * 9000, p = fieldPt(x + (c % 2 ? 18 : -18), z, cam); if (!p) continue;
      const s = Math.max(1.2, 2600 / p[2]); X.fillStyle = c % 2 ? rgba('#FFE9C0', k) : rgba('#FF6A50', k); X.fillRect(p[0] - s / 2, p[1] - s / 4, s, s / 2); }
  }
  // the lights of the blocks
  for (const L of FIELD) {
    const p = fieldPt(L.x, L.z, cam); if (!p || p[0] < -20 || p[0] > W + 20 || p[1] > H + 10) continue;
    const k = lit(L.x, L.z); if (k < .02) continue;
    const fog = clamp(1 - p[2] / 11000), s = Math.max(.9, 1900 / p[2]) * (.7 + .6 * L.c), tw = .85 + .15 * Math.sin(t * 3 + L.ph * 40);
    const col = L.c < .62 ? '#FFC77A' : L.c < .88 ? '#FFEACC' : '#BFD8FF';
    X.fillStyle = rgba(col, k * tw * (.35 + .65 * fog)); X.fillRect(p[0] - s / 2, p[1] - s / 2, s, s * .8);
    if (s > 2.2) { EM.fillStyle = rgba(col, k * .7 * fog); EM.fillRect(p[0] - s, p[1] - s, s * 2, s * 1.6); }
  }
}
// The near skyline: dark towers, a faint rim of sky light along their tops, sparse warm windows lit by winLit(x, y).
const TOWERS = Array.from({ length: 26 }, (_, i) => {
  const w = 90 + 120 * hash(i * 3.3), h = 220 + 520 * Math.pow(hash(i * 5.1 + 2), 1.4); return { x: -900 + i * 150 + 40 * hash(i), w, h, top: hash(i + 9) > .7 ? 'spire' : hash(i + 4) > .5 ? 'step' : 'flat' };
});
function skyline(groundY, t, winLit, o = {}) {
  for (const b of TOWERS) {
    if (o.skip && o.skip(b)) continue;
    const x = b.x, y = groundY - b.h, pts = [[x, groundY], [x, y], [x + b.w, y], [x + b.w, groundY]];
    if (b.top === 'step') pts.splice(2, 0, [x + b.w * .25, y], [x + b.w * .25, y - 40], [x + b.w * .75, y - 40], [x + b.w * .75, y]);
    if (b.top === 'spire') pts.splice(2, 0, [x + b.w * .45, y], [x + b.w * .5, y - 120], [x + b.w * .55, y]);
    shape(pts, 'tw' + x, { fill: '#070812', ink: null, edge: 0, sharp: true, wob: .3 });
    const rim = X.createLinearGradient(0, y - 40, 0, y + 60); rim.addColorStop(0, rgba('#8A90C8', .35)); rim.addColorStop(1, rgba('#8A90C8', 0));
    X.fillStyle = rim; X.fillRect(x, y, b.w, 60);
    const cols = Math.floor(b.w / 22), rows = Math.floor((b.h - 30) / 30), kn = strKey(x);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (hash(r * 13.1 + c * 7.7 + kn) > .32) continue;
      const wx = x + 8 + c * 22, wy = y + 26 + r * 30, k = winLit(wx, wy) * (hash(r + c * 3 + kn) > .15 ? 1 : .3); if (k < .03) continue;
      const col = hash(r * 3 + c + kn) < .75 ? '#FFCB80' : '#E8F0FF';
      X.fillStyle = rgba(col, k); X.fillRect(wx, wy, 9, 13); EM.fillStyle = rgba(col, k * .8); EM.fillRect(wx - 3, wy - 3, 15, 19);
    }
  }
  X.fillStyle = '#04040A'; X.fillRect(-2000, groundY - 2, 6000, 800);
}

// ---------- painted boards ----------
// board(x, y, w, h, lines, o): a sign in the world (wood, paper, slate or brass), with lines of text
//   lines: [[str, size, col, font, dy, w], ...]; o: { kind: 'wood'|'paper'|'slate'|'brass', posts (bool), groundY, k (0..1 pop-in), t0 }
function board(x, y, w, h, lines, o = {}) {
  const k = o.k ?? 1; if (k <= .01) return;
  const kind = o.kind || 'wood', key = 'board' + Math.round(x);
  const fill = { wood: '#B98A5C', paper: '#EADFC8', slate: '#22302A', brass: '#C9A45C' }[kind], ink = '#120F18';
  if (o.posts) { ink && (() => { const gy = o.groundY ?? y + h + 200; [[x + w * .18], [x + w * .82]].forEach(([px], i) => { const pts = [[px, y + h], [px, gy]]; X.save(); X.fillStyle = '#3A2618'; X.fillRect(px - 5, y + h - 4, 10, gy - y - h + 4); X.restore(); }); })(); }
  X.save(); X.translate(x + w / 2, y + h); X.scale(1, backOut(k)); X.translate(-(x + w / 2), -(y + h));
  shape(rrect(x, y, w, h, kind === 'paper' ? 4 : 10), key, { fill, ink, lw: 2, sharp: true, edge: 1.2, edgeW: 14 });
  if (kind === 'wood') for (let i = 1; i < 4; i++) { X.strokeStyle = 'rgba(70,40,20,.25)'; X.lineWidth = 1.2; X.beginPath(); X.moveTo(x + 10, y + h * i / 4 + Math.sin(i) * 3); X.lineTo(x + w - 10, y + h * i / 4 - Math.sin(i) * 3); X.stroke(); }
  X.restore();
  if (k > .8) lines.forEach(([s, size, col, font, dy, wgt]) => text(s, x + w / 2, y + dy, { font: font || 'cn', w: wgt || 900, size, col: col || ink, align: 'center', track: font === 'en' || font === 'mono' ? 2 : 1, maxW: w - 28 }));
}
