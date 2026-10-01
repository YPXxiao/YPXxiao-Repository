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
  shape(rect(x, groundY - h, w, h + 6), key, { fill: wall, ink: o.ink ?? '#0B0A12', lw: 1.6, wob: .8 });
  if (o.roof) shape([[x - 10, groundY - h + 2], [x + w / 2, groundY - h - o.roof], [x + w + 10, groundY - h + 2]], key + 'r', { fill: mix(wall, '#000000', .3), ink: '#0B0A12', lw: 1.4, wob: .6 });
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
  if (o.rim) ink([[hx + 12 * s * f, hy - 6 * s], [hx + 14 * s * f, hy + 6 * s], [x + 15 * s * f, sh + 10 * s], [x + 15 * s * f, hip]], 2.5 * s, o.rim, key + 'rim', { emit: o.rim });
  if (s > .45 && !o.back) for (const d of [-1, 1]) { X.fillStyle = inkc; X.beginPath(); X.ellipse(hx + (4 * f + d * 5) * s, hy + 1 * s, 1.7 * s, 2.3 * s, 0, 0, TAU); X.fill(); }
  if (o.prop) { X.save(); X.translate(hand[0], hand[1]); o.prop(s); X.restore(); }
  return { hand, head: [hx, hy] };
}
// a desk with a glowing screen; (x, y) = floor under its front edge
function desk(x, y, s, o = {}) {
  const key = 'd' + x;
  shape(rect(x - 64 * s, y - 54 * s, 128 * s, 11 * s), key, { fill: '#5A3B28', ink: '#120F18', lw: 1.4 });
  ink([[x - 54 * s, y - 44 * s], [x - 54 * s, y]], 5 * s, '#120F18', key + 'l'); ink([[x + 54 * s, y - 44 * s], [x + 54 * s, y]], 5 * s, '#120F18', key + 'r');
  shape(rrect(x - 36 * s, y - 108 * s, 72 * s, 50 * s, 6 * s), key + 's', { fill: o.screen || '#9FC4E8', ink: '#120F18', lw: 1.4, emit: o.screen || '#9FC4E8', emitA: .8 });
  ink([[x, y - 58 * s], [x, y - 54 * s]], 6 * s, '#120F18', key + 'st');
  light(x, y - 84 * s, 170 * s, '#9FC4E8', o.glow ?? .6);
  beam(x, y - 84 * s, Math.PI * .5, .9, 220 * s, '#9FC4E8', .5);
}
// a hanging neon sign: text in a glowing tube colour, on a dark board
function neon(x, y, lines, t, o = {}) {
  const on = o.on ?? 1, flick = o.flick != null && t < o.flick + .35 ? [0, 1, .2, 1, 0, 1][Math.floor((t - o.flick) * 18) % 6] : 1, k = on * flick;
  const w = o.w || 520, h = o.h || 150, key = 'neon' + x;
  ink([[x + 30, y - 80], [x + 40, y]], 2, '#120F18', key + 'w1'); ink([[x + w - 30, y - 80], [x + w - 40, y]], 2, '#120F18', key + 'w2');
  shape(rrect(x, y, w, h, 14), key, { fill: '#17141F', ink: '#05040A', lw: 2 });
  lines.forEach(([s, size, col, font, dy], i) => text(s, x + w / 2, y + (dy ?? (h / 2 + size * .36)), { font: font || 'en', w: 700, size, col: k > .5 ? col : mix(col, '#17141F', .75), align: 'center', glow: k > .5 ? 1 : 0, track: font === 'mono' ? 3 : 2 }));
  if (k > .5) light(x + w / 2, y + h / 2, w * .9, o.col || P.amber, .35 * k);
}

// ---------- Clawd, redrawn for this engine ----------
// (x, y) = ground between the feet, u = unit (Clawd is 10u wide, 8u tall). o: { arm (0..1 raise right), prop(u), look, bounce, key }
function clawd(x, y, u, o = {}) {
  const key = 'clawd' + (o.key ?? ''), b = (o.bounce ?? 1) * Math.abs(Math.sin(bpOf(T) * Math.PI)) * .35 * u, top = y - 8 * u - b;
  for (const [lx, far] of [[-4, 0], [-2, 1], [1, 1], [3, 0]]) shape(rect(x + lx * u, y - 2.4 * u, u, 2.4 * u), key + 'leg' + lx, { fill: far ? P.clayDk : '#C46A4C', ink: '#120F18', lw: 1.3, wob: .3 });
  const arm = o.arm || 0;
  shape(rect(x - 6.9 * u, top + 3.2 * u, 2.2 * u, u), key + 'aL', { fill: P.clay, ink: '#120F18', lw: 1.3, wob: .3 });
  const ax = x + 4.9 * u, ay = top + 3.5 * u, ang = -1.25 * arm, tip = [ax + Math.cos(ang) * 2.2 * u, ay + Math.sin(ang) * 2.2 * u];
  ink([[ax, ay], tip], u * .95, P.clay, key + 'aR', { taper: false, wob: .3 });
  shape(rect(x - 5 * u, top, 10 * u, 6 * u), key + 'body', { fill: P.clay, ink: '#120F18', lw: 1.8, wob: .5 });
  for (const s of [-1, 1]) shape(rect(x + s * 2.5 * u - .5 * u + (o.look || 0) * .4 * u, top + 1.1 * u, u, 2 * u), key + 'eye' + s, { fill: '#120F18', edge: 0, wob: .2 });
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
function seal(name, x, y, r, t, t0) {
  if (t < t0) return;
  const a = t - t0, k = backOut(clamp(a * 5));
  X.save(); X.translate(x, y); X.scale(k, k); X.rotate(-.06);
  X.fillStyle = 'rgba(14,12,24,.8)'; X.beginPath(); X.arc(0, 0, r, 0, TAU); X.fill();
  X.strokeStyle = P.gold; X.lineWidth = 2.4; X.beginPath(); X.arc(0, 0, r, 0, TAU); X.stroke(); X.lineWidth = 1; X.beginPath(); X.arc(0, 0, r - 9, 0, TAU); X.stroke();
  X.restore();
  if (k > .7) text(name.toUpperCase(), x, y + r * .12, { font: 'en', w: 700, size: Math.min(r * .32, r * 2.4 / name.length), col: P.gold, align: 'center', glow: .5, track: 1 });
  if (a < .35) light(x, y, r * 3, P.gold, 1 - a / .35);
}
