// lib.js: the building blocks of the one-take scroll world, shared by every chapter: bar timing, text, parallax layers,
// sky, buildings, people, animated title cards, signposts, logo badges and the token creature (字灵).
// Everything is a pure function of t, like the rest of the kit. Washes are always fully opaque (washOp 255): a
// partial-opacity wash costs ~50x more in software WebGL. Light goes through light() (added in the 2D composite).

// ---------- timing ----------
const bar = (n, beat = 0) => OFF + (n * 4 + beat) * BEAT;   // time of beat `beat` (0..3, may be fractional) of bar n

// ---------- text ----------
// Source Han Serif / Noto Serif SC for Chinese, Source Serif 4 for Latin. Text is drawn on the 2D compositor, so it
// never boils: the paint around it wobbles, the words stay still.
const SERIF = '"Source Serif 4", "Noto Serif SC", serif';
const TEXTS = [];
const T_ = s => (TEXTS.push(s), s);                         // register a string for font preloading
const font = (w, px) => `${w} ${px}px ${SERIF}`;
function say(txt, x, y, px, col = PAL.ink, o = {}) {
  letter(txt, x, y, px, col, { font: font(o.w || 700, px), ink: false, align: o.align || 'left', ...o });
}
window.preloadFonts = async () => {
  const all = [...new Set(TEXTS.join('') + '0123456789.·｜—?？!！、，…')].join('');
  for (const fam of ['"Noto Serif SC"', '"Source Serif 4"']) for (const w of [500, 700]) await document.fonts.load(`${w} 40px ${fam}`, all);
};

// ---------- parallax ----------
// layer(cx, cy, zoom, depth, fn): draws fn(cx') in a camera that pans `depth` times as fast as the main one
// (1 = the main layer, < 1 = far away, > 1 = foreground passing close). One camera level at a time.
function layer(cx, cy, zoom, depth, fn) {
  const z = lerp(1, zoom, Math.min(1, depth));
  camBegin(cx * depth, lerp(H / 2, cy, Math.min(1, depth)), z); fn(cx * depth); camEnd();
}

// ---------- sky ----------
// A sky painted as a few stacked bands; k: 0 = warm day, .5 = dusk, 1 = night. Stars fade in after dusk.
function sky(k, t, o = {}) {
  const top = kf(k, [[0, [0xB8, 0xD4, 0xE8]], [.5, [0x6B, 0x5A, 0x9C]], [1, [0x16, 0x18, 0x34]]], x => x);
  const bot = kf(k, [[0, [0xF6, 0xE2, 0xC0]], [.5, [0xF0, 0x9A, 0x6E]], [1, [0x2A, 0x2A, 0x58]]], x => x);
  const hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  for (let i = 0; i < 5; i++) {
    boilSeed('sky' + i);
    paint(rectPts(-80, -80 + i * 230, W + 160, 300, 4), { wash: hex(top.map((v, j) => lerp(v, bot[j], i / 4))), ink: null });
  }
  if (o.sun != null && k < .75) {                           // a low sun that sinks as k rises
    const sy = lerp(380, 820, seg(k, .2, .7));
    boilSeed('sun'); light(o.sun, sy, 420, '#FFB070', .7 * (1 - seg(k, .5, .75)));
    paint(ellPts(o.sun, sy, 70, 70, 24, 1), { wash: '#FFD08A', ink: null });
  }
  if (k > .55) for (let i = 0; i < 60; i++) {
    const tw = .5 + .5 * Math.sin(t * (1.5 + hash(i + 3) * 2) + i), r = (1.6 + 2.6 * hash(i + 7)) * tw * seg(k, .55, .9);
    if (r < .8) continue;
    boilSeed('star' + i);
    paint(starPts(hash(i) * W, hash(i + 40) * 560, r * 2.2, .35, 4), { wash: PAL.cream, ink: null });
  }
}

// ---------- terrain ----------
// A rolling band of hills from x0 to x1 (world px), drawn as canvas-sized pieces so p5.brush keeps their outlines.
function hills(x0, x1, baseY, amp, col, key, o = {}) {
  const step = 700;
  for (let x = Math.floor(x0 / step) * step; x < x1; x += step) {
    boilSeed('hill' + key + x);
    const P = [];
    for (let k = 0; k <= 10; k++) { const xx = x + k * step / 10; P.push([xx, baseY - amp * (.5 + .5 * Math.sin(xx * .0031 + key) * Math.sin(xx * .0013 + key * 2))]); }
    P.push([x + step + 2, baseY + 600], [x - 2, baseY + 600]);
    paint(P, { wash: col, ink: o.ink === false ? null : mixCol(col, PAL.ink, .5), sw: .7 });
  }
}

// ---------- buildings ----------
// A painted block with windows. lit(i, x, y) 0..1 says how lit each window is; colorK 0..1 blends grey to its colour.
function building(x, groundY, w, h, o = {}) {
  const key = o.key ?? x, ck = o.colorK ?? 0, kn = [...String(key)].reduce((h, c) => h * 31 + c.charCodeAt(0), 7) % 9973;
  boilSeed('bld' + key);
  const base = mixCol('#5C5A6E', o.col || '#B8805F', ck);
  const body = o.night ? mixCol(base, '#1A1B33', .55 * (1 - ck * .6)) : base;
  paint(rectPts(x, groundY - h, w, h + 4, 1.2), { wash: body, ink: PAL.ink, sw: .9 });
  if (o.roof) paint([[x - 10, groundY - h], [x + w / 2, groundY - h - o.roof], [x + w + 10, groundY - h]], { wash: mixCol(body, PAL.ink, .25), ink: PAL.ink, sw: .9 });
  const cols = Math.max(1, Math.floor((w - 20) / 34)), rows = Math.max(1, Math.floor((h - 30) / 46));
  const ww = 18, wh = 24, gx = (w - cols * 34) / 2 + 8;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, wx = x + gx + c * 34, wy = groundY - h + 22 + r * 46, L = o.lit ? clamp(o.lit(i, wx + ww / 2, wy + wh / 2)) : 0;
    const wc = L > .05 ? mixCol('#3B3550', ['#FFD27A', '#FFE9B0', '#FFC4A0', '#BFE3FF'][Math.floor(hash(i + kn * 1.3) * 4)], L) : mixCol(body, PAL.ink, .35);
    paint(rectPts(wx, wy, ww, wh), { wash: wc, ink: null });
    if (L > .5 && o.glowWin) light(wx + ww / 2, wy + wh / 2, 40 * L, '#FFC766', .3 * L);
  }
}

// ---------- people ----------
// A small painted person. (x, y) = feet. h = height in px. o: { col, skin, hair, pose: 'stand' | 'sit' | 'type' |
// 'cheer' | 'point' | 'hold', flip, t, dy, arm (0..1 raise), walk (phase), prop(s) drawn at the raised hand, key }
function person(x, y, h, o = {}) {
  const t = o.t ?? T, s = h / 100, f = o.flip ? -1 : 1, col = o.col || PAL.teal, skin = o.skin || '#F2C9A5';
  const sit = o.pose === 'sit' || o.pose === 'type', bounce = o.pose === 'cheer' ? -Math.abs(Math.sin((bpOf(t) + (o.phase || 0)) * Math.PI)) * 12 * s : 0;
  const by = y + (o.dy || 0) + bounce, hip = sit ? by - 34 * s : by - 44 * s, sh = hip - 34 * s;
  boilSeed('pp' + (o.key ?? x));
  if (sit) inkLine([[x, hip], [x + 22 * s * f, hip + 2 * s], [x + 24 * s * f, by]], 4.2 * s, PAL.ink, 'ink', .3);
  else for (const d of [-1, 1]) inkLine([[x + d * 6 * s, hip], [x + d * 8 * s + (o.walk != null ? Math.sin(o.walk + d * 1.5) * 9 * s : 0), by]], 4.4 * s, PAL.ink, 'ink', .2);
  paint(rrPts(x - 15 * s, sh, 30 * s, hip - sh + 8 * s, 10 * s, .6), { wash: col, ink: PAL.ink, sw: clamp(.7 * s, .35, 1) });
  const raise = o.pose === 'cheer' ? 1 : o.pose === 'point' || o.pose === 'hold' ? .8 : (o.arm || 0);
  const typ = o.pose === 'type' ? Math.sin(t * 22 + x) * 3 * s : 0;
  const hand = o.pose === 'type' ? [x + 30 * s * f, sh + 22 * s + typ] : [x + (14 + 18 * (1 - raise)) * s * f, sh + lerp(30, -26, raise) * s];
  inkLine([[x + 12 * s * f, sh + 6 * s], [lerp(x + 22 * s * f, hand[0], .5), lerp(sh + 18 * s, hand[1], .5)], hand], 4 * s, PAL.ink, 'ink', .4);
  const other = o.pose === 'cheer' ? [x - 30 * s * f, sh - 24 * s] : o.pose === 'type' ? [x + 28 * s * f, sh + 26 * s - typ] : [x - 16 * s * f, sh + 34 * s];
  inkLine([[x - 12 * s * f, sh + 6 * s], other], 4 * s, PAL.ink, 'ink', .4);
  const hx = x + 2 * s * f, hy = sh - 15 * s;
  paint(ellPts(hx, hy, 14 * s, 15 * s, 14, .4), { wash: skin, ink: PAL.ink, sw: clamp(.7 * s, .35, 1) });
  paint(ellPts(hx - 2 * s * f, hy - 9 * s, 13 * s, 8 * s, 12, .3), { wash: o.hair || '#3A2E2A', ink: null });
  if (s > .5 && !o.back) for (const d of [-1, 1]) paint(ellPts(hx + (4 * f + d * 5) * s, hy + 1 * s, 1.6 * s, 2 * s, 6), { wash: PAL.ink, ink: null });
  if (o.prop) { push(); translate(hand[0], hand[1]); o.prop(s); pop(); }
  return { hand, head: [hx, hy] };
}
// A desk with a glowing screen, for people at work. (x, y) = floor point under the desk's front edge.
function desk(x, y, s, t, o = {}) {
  boilSeed('desk' + x);
  paint(rectPts(x - 60 * s, y - 52 * s, 120 * s, 10 * s), { wash: '#7A5236', ink: PAL.ink, sw: .7 });
  inkLine([[x - 52 * s, y - 42 * s], [x - 52 * s, y]], 3 * s, '#5B3E2B', 'ink', 0);
  inkLine([[x + 52 * s, y - 42 * s], [x + 52 * s, y]], 3 * s, '#5B3E2B', 'ink', 0);
  paint(rrPts(x - 34 * s, y - 104 * s, 68 * s, 48 * s, 5 * s), { wash: o.screen || '#2E2A3A', ink: PAL.ink, sw: .8 });
  if (o.glow) light(x, y - 80 * s, 120 * s, '#BFE3FF', o.glow);
}

// ---------- title cards (screen space) ----------
// A station's title arrives on its beat: a fat paint swash sweeps in, the date stamps down, the name and the line land
// one after the other. At t1 the swash drags off and takes the words with it.  st: { t0, t1, date, name, line, line2, col }
function titleCard(st, t, o = {}) {
  if (t < st.t0 - .05 || t > st.t1 + .32) return;
  const x = o.x ?? 90, y = o.y ?? 110, w = o.w ?? 1000, inK = easeOut(seg(t, st.t0 - .05, st.t0 + .22)), outK = ease(seg(t, st.t1, st.t1 + .3));
  const x0 = x - 60 + outK * (w + 260), x1 = lerp(x - 60, x + w, inK);
  if (x1 - x0 > 20) {
    boilSeed('swash' + st.t0);
    const hh = st.line2 ? 280 : 228, P = [];
    for (let k = 0; k <= 8; k++) P.push([lerp(x0, x1, k / 8), y - 6 + Math.sin(k * .9) * 8 + jit(3)]);
    P.push([x1 + 24, y + hh * .5]);
    for (let k = 8; k >= 0; k--) P.push([lerp(x0, x1, k / 8) + 18 * Math.sin(k), y - 6 + hh + Math.sin(k * .7 + 1) * 10 + jit(3)]);
    const c = st.col || PAL.cream;
    paint(P, { wash: c, fill: mixCol(c, '#FFFFFF', .3), fillOp: 60, bleed: .05, tex: .6, ink: null,
      hatch: { d: 34, a: .05, o: { rand: .5 }, b: 'charcoal', c: mixCol(c, PAL.ink, .12), w: .5 } });
  }
  const age = t - st.t0, a = 1 - outK, dx = outK * 500;
  say(st.date, x + dx, y + 46, 56, o.dateCol || PAL.clayDk, { pop: age * 5, alpha: a, rot: -.02 });
  say(st.name, x + dx, y + 128, 92, o.nameCol || PAL.ink, { pop: (age - .07) * 5, alpha: a });
  say(st.line, x + 4 + dx, y + 200, 44, o.lineCol || '#3E3444', { w: 500, pop: (age - .15) * 5, alpha: a });
  if (st.line2) say(st.line2, x + 4 + dx, y + 252, 32, o.lineCol || '#5A4F5E', { w: 500, alpha: clamp((age - BEAT * 2) * 4) * a });
}

// ---------- signposts (world space) ----------
// The trail a station leaves in the world: a wooden sign planted by the road, right as its title card leaves.
function signpost(x, groundY, t, t0, label, date) {
  if (t < t0) return;
  const k = backOut(clamp((t - t0) * 4)), wobA = spring(t, t0, 6, 16) * .12;
  boilSeed('sign' + x);
  push(); translate(x, groundY); rotate(wobA);
  inkLine([[0, 0], [0, -150 * k]], 3, '#5B3E2B', 'ink', 0);
  paint(rrPts(-100, -196 * k, 200, 68 * k, 8, .8), { wash: '#D7AE7C', fill: '#A8784E', fillOp: 50, tex: .6, ink: PAL.ink, sw: .9 });
  pop();
  if (k > .8) { say(label, x, groundY - 172, 28, PAL.ink, { align: 'center' }); say(date, x, groundY - 144, 18, '#4A3828', { align: 'center', w: 500 }); }
}

// ---------- logo badges ----------
// A round paper badge stamped on a beat. The official logo goes inside, unaltered; until the files are in, the badge
// carries the family's name as a placeholder.
function badge(name, x, y, r, t, t0) {
  if (t < t0) return;
  const age = t - t0, k = backOut(clamp(age * 4.5)), drop = (1 - clamp(age * 6)) * -40;
  boilSeed('badge' + name);
  paint(ellPts(x, y + drop, r * k, r * k, 26, .8), { wash: '#FFFDF6', ink: PAL.ink, sw: 1.4 });
  const ring = ellPts(x, y + drop, (r - 9) * k, (r - 9) * k, 24, .5);
  inkLine(ring.concat([ring[0]]), .7, PAL.clayDk, 'inkfine', .5);
  if (k > .6) say(name, x, y + drop + 2, Math.min(r * .38, r * 3 / name.length), PAL.ink, { align: 'center', pop: age * 4 });
  if (age < .4) light(x, y, r * 3, '#FFF1C9', .6 * (1 - age / .4));
}

// ---------- the token creature (字灵) ----------
// A soft body full of small warm lights (tokens). align 0..1 pulls the lights from their loose drift into one ordered
// pattern of rings: the film's picture of "emergence". At 1 every light sits in place in the same frame.
const TOK_N = 70, TOK_RINGS = [6, 12, 20, 32];
const tokTarget = i => {
  let r = 0, n = i; while (n >= TOK_RINGS[r]) { n -= TOK_RINGS[r]; r++; }
  const a = n / TOK_RINGS[r] * TAU + r * .4; return [Math.cos(a) * (r + 1) / 4, Math.sin(a) * (r + 1) / 4];
};
// o: { s (scale; 1 = giant), align, stagger, open (0..1 eyes), glowK, dark, warm, beatGlow, walk (phase), key }
function tokenCreature(x, ground, t, o = {}) {
  const s = o.s ?? 1, rx = 210 * s, ry = 260 * s, al = clamp(o.align || 0);
  const bob = Math.sin(bpOf(t) * Math.PI) * 6 * s + (o.walk != null ? Math.abs(Math.sin(o.walk)) * 14 * s : 0), cy = ground - ry - 18 * s - bob;
  const warm = !o.dark || o.warm, body = warm ? (o.dark ? '#F6CF86' : '#F3D9A8') : '#4A4384';
  boilSeed('tokbody' + (o.key || ''));
  if (o.glowK) light(x, cy, rx * 2.4, '#FFC766', o.glowK);
  paint(ellPts(x, ground + 4, rx * .9, 14 * s + 4, 20, 1), { wash: o.dark ? '#151834' : '#9C8E74', ink: null });
  for (const d of [-1, 1]) {                                 // two stubby legs
    const lx = x + d * rx * .38 + (o.walk != null ? Math.sin(o.walk + d * 1.6) * 26 * s : 0);
    inkLine([[x + d * rx * .34, cy + ry * .85], [lx, ground]], 16 * s, warm ? '#C98A3C' : '#6E64B0', 'ink', .2);
  }
  paint(ellPts(x, cy, rx, ry, 30, 2 * s), { wash: body, fill: warm ? '#E8AA38' : '#7B5CA8', fillOp: 70, bleed: .12, tex: .5,
    ink: o.dark && !warm ? '#9C93D8' : PAL.ink, sw: clamp(1.2 * s, .5, 1.4) });
  for (let i = 0; i < TOK_N; i++) {
    const a = hash(i) * TAU, r = Math.sqrt(hash(i + 50)) * .86, dA = wob(t, .23 + hash(i + 9) * .3, hash(i + 3)) * .5;
    const loose = [Math.cos(a + dA) * r, Math.sin(a + dA) * r], tight = tokTarget(i).map(v => v * .86);
    const k = o.stagger ? clamp(al * (1.15 - .3 * hash(i + 7))) : al;
    const px = x + lerp(loose[0], tight[0], k) * rx, py = cy + lerp(loose[1], tight[1], k) * ry;
    const pr = (5 + 4 * hash(i + 20)) * Math.max(.45, s) * (1 + .3 * (o.beatGlow || 0) * pulse(t, 5));
    boilSeed('tok' + i + (o.key || ''));
    paint(ellPts(px, py, pr, pr, 8, .4), { wash: warm ? mixCol('#FFF1C9', '#FFFFFF', hash(i + 30)) : mixCol('#FFD98A', '#FFF1C9', hash(i + 30)),
      ink: warm ? mixCol(PAL.ochre, '#FFF1C9', .3) : null, sw: .35 });
  }
  boilSeed('tokeyes' + (o.key || ''));
  const ex = rx * .32, ey = cy - ry * .38, es = Math.max(.5, s), op = clamp(o.open || 0);
  for (const side of [-1, 1]) {
    if (op < .15) inkLine([[x + side * ex - 16 * es, ey], [x + side * ex, ey + 8 * es], [x + side * ex + 16 * es, ey]], 1.6 * es, warm ? PAL.ink : '#C9C2EE', 'ink', .8);
    else {
      paint(ellPts(x + side * ex, ey, 13 * es, 22 * es * op, 14, .5), { wash: PAL.ink, ink: null });
      paint(ellPts(x + side * ex + 4 * es, ey - 8 * es * op, 4.5 * es, 5 * es, 8), { wash: PAL.cream, ink: null });
    }
  }
  return { cx: x, cy, rx, ry };
}
// A ring of paint bursting outward along the ground: the shockwave when the lights try to align.
function shock(x, y, t, t0, r1 = 600, col = '#FFE6A8') {
  const a = t - t0; if (a < 0 || a > .6) return;
  const k = easeOut(a / .6), r = 40 + r1 * k, w = 14 * (1 - k) + 1, ring = ellPts(x, y, r, r * .22, 36);
  boilSeed('shock' + t0);
  inkLine(ring.concat([ring[0]]), w, col, 'ink', .6);
  light(x, y, r * .8, '#FFE6A8', .3 * (1 - k));
}
