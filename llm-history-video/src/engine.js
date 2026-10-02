// engine.js: "a hand-painted scroll at night". A Canvas 2D engine that keeps the hand-made look of the first approach
// (boiling ink lines, painted shapes, little characters acting, one continuous parallax world) and adds a cinematic
// finish: a deep palette lit by warm practical lights, fog and depth of field on far layers, bloom from an emissive
// pass, paper texture, film grain, vignette, chromatic aberration on hits and sub-frame motion blur on fast moves.
// Frames are pure functions of t, so they render in parallel and out of order; render.mjs drives window.renderAt.

const W = 1920, H = 1080, TAU = Math.PI * 2;
const BPM = PROJECT.bpm, BEAT = 60 / BPM, OFF = PROJECT.offset || 0, DUR = PROJECT.duration, BOIL = 12;
const bar = (n, b = 0) => OFF + (n * 4 + b) * BEAT;

// ---------- maths ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const easeOut = x => 1 - Math.pow(1 - clamp(x), 3);
const easeIn = x => Math.pow(clamp(x), 3);
const easeIO = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const expoOut = x => { x = clamp(x); return x === 1 ? 1 : 1 - Math.pow(2, -10 * x); };
const backOut = x => { x = clamp(x); const s = 1.7; return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const frac = x => x - Math.floor(x);
const bpOf = t => (t - OFF) / BEAT;
const pulse = (t, k = 6) => Math.exp(-frac(bpOf(t)) * k);
const spring = (t, t0, k = 6, w = 18) => t < t0 ? 0 : Math.exp(-k * (t - t0)) * Math.sin(w * (t - t0));
const wob = (t, f = 1, ph = 0) => Math.sin((t * f + ph) * TAU);
function kf(t, keys, e = ease) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) {
    const [a, va] = keys[i - 1], [b, vb] = keys[i], k = e((t - a) / (b - a));
    return Array.isArray(va) ? va.map((v, j) => lerp(v, vb[j], k)) : lerp(va, vb, k);
  }
  return keys[keys.length - 1][1];
}
// 30 fps comfort: when the film is rendered at 30 fps the hand-drawn boil changes 10 times a second and the grain and shakes
// 15 (even cadences on 30 frames), and they follow the frame's own time, not each motion-blur sub-frame
const FPS_Q = +new URLSearchParams(location.search).get('fps') || 0;   // render.mjs passes ?fps= so that load-time layout already knows
// ?look=30: the 30 fps look at any output rate. A 60 fps render then draws every frame exactly as the 30 fps render would at
// that moment, so a platform that cuts it to 30 fps shows the 30 fps cut, and 60 fps viewers get the same look, smoother.
const LOOK30 = new URLSearchParams(location.search).get('look') === '30';
const LOWFPS = () => LOOK30 || (window.FPS || FPS_Q || 60) <= 30;
let FT = null;
const shake = (t, amt) => { const f = Math.floor((FT ?? t) * (LOWFPS() ? 15 : 24)); return [(hash(f * 1.7) - .5) * 2 * amt, (hash(f * 2.3 + 9) - .5) * 2 * amt]; };
// 30 fps road pace: at 30 fps, text riding the road's steady 300 px/s moves 10 px a frame and doubles on screen. So the 30 fps
// look drives the road at half pace (RK) with half-size downbeat surges, steadily, and never hurries on its own. A bar that whips
// into a new station adds that bar's missing distance to its whip (whipX), so stations keep their spacing and every big move stays
// the whip on the bar line; bars without a whip simply walk on, slower.
const RK = () => LOWFPS() ? .5 : 1;
const whipX = (D, n, s = 140) => (1 - RK()) * (D(bar(n)) - D(bar(n - 1)) + s);
// keep: bars that must still cover their whole distance (stations a bar apart with no whip between them). There the half pace
// breathes: slowest mid-bar while the station is read, 1.5× through the bar line, smoothly, never a dash.
const paceM = (t, keep) => { const k = RK(); if (k === 1) return 1; const u = (t - OFF) / (4 * BEAT), n = Math.floor(u);
  return keep && keep.includes(n) ? k + (1 - k) * (1 + Math.cos(2 * Math.PI * (u - n))) : k; };
// the road drift D(t), driven at that pace from time a to b (a table, so any D works)
function paced(D, a, b, keep) {
  const dt = 1 / 240, tab = [0]; let x = 0;
  for (let s = a; s < b; s += dt) { x += (D(s + dt) - D(s)) * paceM(s + dt / 2, keep); tab.push(x); }
  return t => { const f = (t - a) / dt, i = clamp(Math.floor(f), 0, tab.length - 2); return lerp(tab[i], tab[i + 1], clamp(f - i, 0, 1)); };
}
const hexRGB = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
function mix(a, b, k) { const A = hexRGB(a), B = hexRGB(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); }
const rgba = (h, a) => { const [r, g, b] = hexRGB(h); return `rgba(${r},${g},${b},${a})`; };
const strKey = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 1e6, 7);

// ---------- palette and type ----------
const P = { ink: '#1B1622', night: '#0E1022', indigo: '#1E2348', dusk: '#4A3F6B', ember: '#FF9A4A', amber: '#FFC46B', gold: '#F2C36B',
            cream: '#F6ECD8', bone: '#E9DFCC', clay: '#D97757', clayDk: '#A84D33', teal: '#3E8E8A', rose: '#D9708A', sap: '#6E9F58', sky: '#8EC3E6' };
const FONT = { cn: '"Noto Serif SC"', en: '"Cinzel"', mono: '"JetBrains Mono"', serif: '"Source Serif 4"', chalk: '"Kalam", "ZCOOL KuaiLe"', ui: '"Inter", "Noto Sans SC"', term: '"JetBrains Mono", "Noto Sans SC"' };
const TEXTS = [];
// The English cut: every Chinese string has its English in data/en.js. T_() translates at the source, so typing, reveals and
// measuring all work on the English; text() and measure() translate any literal that skipped T_(). ZH maps an English string
// back to its Chinese, so a translation can keep to roughly the room its Chinese had (see enFit).
const EN = window.EN || {}, ZH = {}, CJK = /[\u3400-\u9fff]/;
const tr = s => EN[s] ?? s;
const T_ = s => { const e = EN[s]; if (e != null) { ZH[e] = s; s = e; } TEXTS.push(s); return s; };
// how many characters long the Chinese of s is (reveal rates were timed in Chinese characters)
const zlen = s => [...(ZH[s] ?? s)].length;
// the first n characters (counted as in the Chinese) of s, as a String that still knows its whole (.full) for fitting
const part = (s, n) => { s = tr(String(s)); const c = [...s], m = Math.round(n * c.length / zlen(s)); if (m <= 0) return ''; if (m >= c.length) return s;
  const r = new String(c.slice(0, m).join('')); r.full = s; return r; };

// ---------- state for the frame being drawn ----------
let T = 0, BOILN = 0;
let cv, OUT, X, EM, EMC, layerC, layerX, halfC, halfX, accC, accX, bloomC, bloomX, paperC, grainC = [], vignC;
let CAM = { cx: W / 2, cy: H / 2, z: 1, r: 0 };
function mk(w = W, h = H) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function lcg(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

// boil: hand-drawn wobble that changes BOIL times a second; jit(key, i) is stable within a boil frame
const jit = (key, i, a) => (hash(strKey(key) * .37 + i * 13.1 + BOILN * 7.7) - .5) * 2 * a;

// ---------- camera: applies to the paint context and the emissive context together ----------
function camera(cx, cy, z = 1, r = 0) {
  CAM = { cx, cy, z, r };
  const c = Math.cos(r) * z, s = Math.sin(r) * z;
  X.setTransform(c, s, -s, c, W / 2 - (cx * c - cy * s), H / 2 - (cx * s + cy * c));
  EM.setTransform(c / 2, s / 2, -s / 2, c / 2, (W / 2 - (cx * c - cy * s)) / 2, (H / 2 - (cx * s + cy * c)) / 2);
}
function screen() { camera(W / 2, H / 2, 1, 0); }
const toScreen = (x, y) => { const { cx, cy, z, r } = CAM, c = Math.cos(r) * z, s = Math.sin(r) * z; return [W / 2 + (x - cx) * c - (y - cy) * s, H / 2 + (x - cx) * s + (y - cy) * c]; };

// ---------- painterly primitives ----------
// smooth closed path through points (quadratic midpoints), with boil
function pathClosed(ctx, pts, key, wob = 1.5, sharp = false) {
  const q = pts.map((p, i) => [p[0] + jit(key, i, wob), p[1] + jit(key, i + 99, wob)]), n = q.length;
  if (sharp) { ctx.beginPath(); ctx.moveTo(...q[0]); for (let i = 1; i < n; i++) ctx.lineTo(...q[i]); ctx.closePath(); return; }
  ctx.beginPath(); ctx.moveTo((q[n - 1][0] + q[0][0]) / 2, (q[n - 1][1] + q[0][1]) / 2);
  for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n]; ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  ctx.closePath();
}
// A painted shape: flat colour, a slightly darker pigment edge (watercolour pooling), optional ink outline.
// o: { fill, edge (0..1 darkening of the rim), ink (colour|null), lw, wob, alpha, emit (colour: also lights the bloom) }
function shape(pts, key, o = {}) {
  X.save(); X.globalAlpha = o.alpha ?? 1;
  pathClosed(X, pts, key, o.wob ?? 1.5, o.sharp);
  X.fillStyle = o.fill || P.bone; X.fill();
  if (o.edge !== 0) { X.lineWidth = o.edgeW || 6; X.strokeStyle = rgba(mix(o.fill || P.bone, '#000000', .35), .28 * (o.edge ?? 1)); X.stroke(); }
  if (o.ink) { pathClosed(X, pts, key + 'i', (o.wob ?? 1.5) * 1.2, o.sharp); X.lineWidth = o.lw || 2; X.strokeStyle = o.ink; X.lineJoin = 'round'; X.stroke(); }
  X.restore();
  if (o.emit) { EM.save(); EM.globalAlpha = o.emitA ?? 1; pathClosed(EM, pts, key, o.wob ?? 1.5, o.sharp); EM.fillStyle = o.emit; EM.fill(); EM.restore(); }
}
// An ink line: tapered, boiling, drawn as a filled ribbon so the width breathes like a brush.
function ink(pts, w, col = P.ink, key = 'l', o = {}) {
  if (pts.length < 2) return;
  const q = pts.map((p, i) => [p[0] + jit(key, i, o.wob ?? 1), p[1] + jit(key, i + 50, o.wob ?? 1)]);
  const L = [], R = [], n = q.length;
  for (let i = 0; i < n; i++) {
    const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    const k = i / (n - 1), taper = o.taper === false ? 1 : Math.min(1, .35 + 2.2 * Math.min(k, 1 - k) + .2), ww = w * taper * (1 + jit(key, i + 7, .12)) / 2;
    L.push([q[i][0] - dy / d * ww, q[i][1] + dx / d * ww]); R.push([q[i][0] + dy / d * ww, q[i][1] - dx / d * ww]);
  }
  const draw = ctx => { ctx.beginPath(); ctx.moveTo(...L[0]); for (const p of L) ctx.lineTo(...p); for (let i = R.length - 1; i >= 0; i--) ctx.lineTo(...R[i]); ctx.closePath(); };
  X.save(); X.globalAlpha = o.alpha ?? 1; X.fillStyle = col; draw(X); X.fill(); X.restore();
  if (o.emit) { EM.save(); EM.fillStyle = o.emit; draw(EM); EM.fill(); EM.restore(); }
}
const ell = (cx, cy, rx, ry, n = 24, rot = 0) => { const p = []; for (let i = 0; i < n; i++) { const a = rot + i / n * TAU; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; };
const rect = (x, y, w, h) => [[x, y], [x + w * .5, y], [x + w, y], [x + w, y + h * .5], [x + w, y + h], [x + w * .5, y + h], [x, y + h], [x, y + h * .5]];
const rrect = (x, y, w, h, r) => { const p = []; for (const [cx, cy, a0] of [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]]) for (let i = 0; i <= 4; i++) { const a = a0 + i / 4 * Math.PI / 2; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; };
const star = (cx, cy, r, inner = .42, n = 5, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, q = i % 2 ? r * inner : r; p.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } return p; };
function through(P0, n = 6) {                                  // Catmull-Rom through points
  if (P0.length < 3) return P0.slice(); const out = [];
  for (let i = 0; i < P0.length - 1; i++) { const p0 = P0[Math.max(0, i - 1)], p1 = P0[i], p2 = P0[i + 1], p3 = P0[Math.min(P0.length - 1, i + 2)];
    for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; out.push([0, 1].map(d => .5 * (2 * p1[d] + (p2[d] - p0[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u2 + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * u3))); } }
  out.push(P0[P0.length - 1]); return out;
}

// ---------- light ----------
// light(x, y, r, col, a): a soft additive glow in the current camera, painted into the frame AND the bloom pass.
function light(x, y, r, col = P.amber, a = 1) {
  if (a <= .002 || r < 1) return;
  const [R, G, B] = hexRGB(col);
  const g = X.createRadialGradient(x, y, 0, x, y, r);
  [[0, 1], [.2, .62], [.5, .2], [1, 0]].forEach(([s, k]) => g.addColorStop(s, `rgba(${R},${G},${B},${.45 * clamp(a) * k})`));
  X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore();
  EM.save(); EM.globalCompositeOperation = 'lighter'; EM.globalAlpha = .5; EM.fillStyle = g; EM.fillRect(x - r, y - r, 2 * r, 2 * r); EM.restore();
}
// a cone of light (a lamp's beam, a window's spill), from (x, y) pointing at angle a, spread s, length L
function beam(x, y, a, s, L, col = P.amber, k = .5) {
  const g = X.createRadialGradient(x, y, 0, x, y, L), [R, G, B] = hexRGB(col);
  g.addColorStop(0, `rgba(${R},${G},${B},${.32 * k})`); g.addColorStop(1, `rgba(${R},${G},${B},0)`);
  X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = g; X.beginPath(); X.moveTo(x, y);
  X.arc(x, y, L, a - s, a + s); X.closePath(); X.fill(); X.restore();
}

// ---------- type ----------
// text(str, x, y, o): o = { font, w, size, col, align, alpha, track, glow (0..1, also feeds the bloom), base, rot, skew }
function setFont(ctx, o) { ctx.font = `${o.w || 700} ${o.size || 48}px ${FONT[o.font || 'cn']}`; ctx.letterSpacing = (o.track || 0) + 'px'; }
function rawMeasure(str, o) { X.save(); setFont(X, o); const w = X.measureText(str).width; X.restore(); return w; }
// translate str, set Latin in Source Serif where the Chinese used Noto Serif SC, and shrink a translation that runs wider
// than 1.6× its Chinese (or than o.maxW), down to 62%. Returns [string, options].
const FIT = new Map();
function enFit(str, o) {
  const s0 = String(str), s = tr(s0), full = String(str.full ?? s), font = o.font || 'cn';
  const f = font === 'cn' && !CJK.test(full) ? { ...o, font: 'serif' } : o, zh = ZH[full] ?? (EN[s0] != null ? s0 : null);
  if ((!zh || o.fit === false) && !o.maxW) return [s, f];   // fit: false where the box grows with its text (pills, bubbles)
  const key = [full, f.font, f.w, f.size, f.track, o.maxW].join('|');
  let k = FIT.get(key);
  if (k == null) { let lim = Infinity; if (zh) lim = 1.6 * rawMeasure(zh, { ...o, font }); if (o.maxW) lim = Math.min(lim, o.maxW);
    k = clamp(lim / rawMeasure(full, f), .62, 1); FIT.set(key, k); }
  return [s, k === 1 ? f : { ...f, size: (f.size || 48) * k }];
}
function measure(str, o) { const [s, f] = enFit(str, o); return rawMeasure(s, f); }
function text(str, x, y, o = {}) {
  if (!str || !String(str) || (o.alpha ?? 1) <= .003) return;
  [str, o] = enFit(str, o);
  for (const ctx of o.glow ? [X, EM] : [X]) {
    ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); if (o.skew) ctx.transform(1, 0, o.skew, 1, 0, 0); if (o.scale) ctx.scale(o.scale, o.scale);
    setFont(ctx, o); ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic'; ctx.globalAlpha = clamp(o.alpha ?? 1);
    if (o.blur > .3 && ctx === X) ctx.filter = `blur(${o.blur}px)`;
    ctx.fillStyle = o.col || P.cream; ctx.fillText(str, 0, 0); ctx.restore();
  }
}
const typed = (s, t, a, b) => { s = tr(String(s)); return part(s, Math.floor(zlen(s) * seg(t, a, b))); };
// wrap s (or the shown part of it) into lines no wider than maxW: words for English, characters for Chinese. Wrapping the
// whole string and then cutting keeps lines from jumping while it types.
function wrapLines(s, maxW, f) {
  const full = String(s.full ?? s), shown = String(s).length, units = CJK.test(full) ? [...full] : full.split(/(?<= )/), lines = [];
  let cur = ''; for (const u of units) { if (cur && measure((cur + u).trimEnd(), f) > maxW) { lines.push(cur); cur = u; } else cur += u; } if (cur) lines.push(cur);
  let left = shown; return lines.map(l => { const v = l.slice(0, Math.max(0, left)); left -= l.length; return v.trimEnd(); }).filter(v => v.length);
}

// ---------- layers (parallax, fog, depth of field) ----------
// layer(depth, fn, o): draws fn(cx) through a camera that pans `depth` times as fast as the main camera, on its own
// canvas, then composites it with optional blur (depth of field) and a fog veil. o: { blur (px), fog (0..1), fogCol, cam }
function layer(depth, fn, o = {}) {
  const c = o.cam || MAIN, prevX = X;
  X = layerX; X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H);
  const z = lerp(1, c.z, Math.min(1, depth));
  camera(c.cx * depth + (o.dx || 0), lerp(H / 2, c.cy, Math.min(1, depth)) + (o.dy || 0), z, c.r * Math.min(1, depth));
  fn(c.cx * depth);
  X = prevX; X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalAlpha = o.alpha ?? 1;
  if (o.blur > .5) {                                           // depth of field: blur at half resolution, then upscale
    halfX.setTransform(1, 0, 0, 1, 0, 0); halfX.clearRect(0, 0, W / 2, H / 2); halfX.filter = `blur(${o.blur / 2}px)`; halfX.drawImage(layerC, 0, 0, W / 2, H / 2); halfX.filter = 'none';
    X.drawImage(halfC, 0, 0, W, H);
  } else X.drawImage(layerC, 0, 0);
  X.globalAlpha = 1;
  if (o.fog) { X.save(); X.globalAlpha = o.fog; X.fillStyle = o.fogCol || P.indigo; X.fillRect(0, 0, W, H); X.restore(); }
  screen();
}
let MAIN = { cx: W / 2, cy: H / 2, z: 1, r: 0 };                // the main camera for this frame, set by the scene

// ---------- post ----------
function makePaper() {
  const c = mk(), g = c.getContext('2d'), r = lcg(11);
  g.fillStyle = '#808080'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H, rr = 120 + r() * 380, gr = g.createRadialGradient(x, y, 0, x, y, rr), a = .06 * r(), v = r() < .5 ? 60 : 200;
    gr.addColorStop(0, `rgba(${v},${v},${v},${a})`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`); g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
  g.lineWidth = 1; for (let i = 0; i < 2600; i++) { const x = r() * W, y = r() * H, l = 5 + r() * 24, a = r() * TAU, v = r() < .5 ? 90 : 170; g.strokeStyle = `rgba(${v},${v},${v},.10)`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  return c;
}
function makeGrain(seed) { const c = mk(W / 2, H / 2), g = c.getContext('2d'), id = g.createImageData(W / 2, H / 2), d = id.data, r = lcg(seed); for (let i = 0; i < d.length; i += 4) { const v = 128 + (r() - .5) * 80; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } g.putImageData(id, 0, 0); return c; }
function makeVignette() { const c = mk(), g = c.getContext('2d'), gr = g.createRadialGradient(W / 2, H * .48, H * .3, W / 2, H / 2, H * 1.02); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(4,3,10,.62)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); return c; }
// post: o = { bloom (0..2), paper (0..1), grain, vignette, ca (px), flash (0..1), exposure }
function post(t, o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.filter = 'none'; X.globalAlpha = 1;
  X.globalCompositeOperation = 'overlay'; X.globalAlpha = o.paper ?? .32; X.drawImage(paperC, 0, 0);       // paper tooth
  // bloom: the emissive pass, blurred twice at quarter resolution, added on top
  if ((o.bloom ?? 1) > 0) {
    bloomX.setTransform(1, 0, 0, 1, 0, 0); bloomX.globalCompositeOperation = 'source-over'; bloomX.clearRect(0, 0, W / 4, H / 4);
    bloomX.filter = 'blur(6px)'; bloomX.drawImage(EMC, 0, 0, W / 4, H / 4); bloomX.filter = 'blur(18px)'; bloomX.globalCompositeOperation = 'lighter'; bloomX.drawImage(EMC, 0, 0, W / 4, H / 4); bloomX.filter = 'none';
    X.globalCompositeOperation = 'lighter'; X.globalAlpha = .4 * (o.bloom ?? 1); X.drawImage(bloomC, 0, 0, W, H);
  }
  X.globalCompositeOperation = 'source-over'; X.globalAlpha = o.vignette ?? 1; X.drawImage(vignC, 0, 0);
  X.globalCompositeOperation = 'overlay'; X.globalAlpha = o.grain ?? .2; X.drawImage(grainC[Math.floor((FT ?? t) * (LOWFPS() ? 15 : 24)) % grainC.length], 0, 0, W, H);
  X.globalCompositeOperation = 'source-over'; X.globalAlpha = 1;
  if (o.flash > .01) { X.globalCompositeOperation = 'lighter'; X.fillStyle = `rgba(255,244,220,${clamp(o.flash)})`; X.fillRect(0, 0, W, H); X.globalCompositeOperation = 'source-over'; }
  if (Math.abs(o.ca || 0) >= 1) chroma(o.ca);
  if (o.bars) { X.fillStyle = '#000'; X.fillRect(0, 0, W, o.bars); X.fillRect(0, H - o.bars, W, o.bars); }       // letterbox
}
function chroma(dx) {
  dx = Math.round(dx); const id = X.getImageData(0, 0, W, H), d = id.data, s = new Uint8ClampedArray(d);
  for (let y = 0; y < H; y++) { const row = y * W * 4; for (let x = 0; x < W; x++) { const i = row + x * 4; d[i] = s[row + clamp(x - dx, 0, W - 1) * 4]; d[i + 2] = s[row + clamp(x + dx, 0, W - 1) * 4 + 2]; } }
  X.putImageData(id, 0, 0);
}

// ---------- the HUD: one hairline ruler and the date, kept quiet ----------
const CREDIT = T_('Made By 颜家之星YanStar');
const RULER = { y0: 1948, y1: 2027, x: 600, w: 720 };
// rulerX(year): position along the ruler. Logarithmic in years-before-now, so the recent past gets the room:
// 1948–2010 share the left fifth, every year since 2017 gets its own wide step.
const rulerK = y => 1 - Math.log(1 + (RULER.y1 - y)) / Math.log(1 + (RULER.y1 - RULER.y0));
const rulerX = y => RULER.x + RULER.w * clamp(rulerK(y));
function hud(t, h) {
  screen(); const a = h.alpha ?? 1, col = 'rgba(233,223,204,.72)', acc = P.amber;
  const yy = H - 64, px = rulerX(h.year);
  X.save(); X.globalAlpha = a; X.strokeStyle = col; X.lineWidth = 1;
  X.beginPath(); X.moveTo(RULER.x, yy); X.lineTo(RULER.x + RULER.w, yy); X.stroke();
  for (let y = 1950; y <= 2026; y += y < 2010 ? 5 : 1) { const x = rulerX(y), M = [1950, 1990, 2010, 2017, 2020, 2022, 2024, 2026].includes(y); X.beginPath(); X.moveTo(x, yy); X.lineTo(x, yy - (M ? 8 : 3)); X.stroke(); }
  X.restore();
  for (const y of [1950, 1990, 2010, 2017, 2020, 2022, 2024, 2026]) text(String(y), rulerX(y), yy + 22, { font: 'mono', w: 400, size: 12, col, align: 'center', alpha: a });
  X.save(); X.globalAlpha = a; X.strokeStyle = acc; X.lineWidth = 2.5; X.beginPath(); X.moveTo(RULER.x, yy); X.lineTo(px, yy); X.stroke(); X.restore();
  light(px, yy, 28, P.amber, a); light(px, yy, 8, '#FFF4D8', a);
  text(h.date || '', 96, H - 58, { font: 'mono', w: 500, size: 30, col: P.cream, alpha: a, track: 3 });
  if (h.chapter) text(h.chapter, 96, H - 98, { font: 'mono', w: 400, size: 13, col, alpha: a * .9, track: 4 });
  const tf = { font: 'cn', w: 700, size: 20, track: 6 }, tw = measure('大模型编年史', tf);
  text('大模型编年史', W - 96, H - 58, { ...tf, col, alpha: a, align: 'right' });
  text(CREDIT, W - 96, H - 98, { font: 'term', w: 400, size: 14, col, alpha: a * .9, align: 'right', track: 3 });   // with the title: shown when it is, hidden when it is not
  if (h.metric) text(h.metric, Math.min(W - 300, W - 96 - tw - 36), H - 58, { font: 'mono', w: 500, size: 22, col: P.amber, alpha: a, align: 'right', track: 2, glow: .3 });
}

// ---------- scenes, frames, motion blur ----------
const SCENES = [];
function scenes(list) { SCENES.push(...list); SCENES.sort((a, b) => a[0] - b[0]); }
let MBLUR = () => 1;                                           // sub-frames per frame, chosen by the scene for fast moves
function drawOnce(t) {
  T = t; BOILN = Math.floor((FT ?? t) * (LOWFPS() ? 10 : BOIL));
  X = OUT; X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over'; X.filter = 'none';
  EM.setTransform(1, 0, 0, 1, 0, 0); EM.globalCompositeOperation = 'source-over'; EM.globalAlpha = 1; EM.clearRect(0, 0, W / 2, H / 2);
  X.fillStyle = P.night; X.fillRect(0, 0, W, H); screen();
  let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
  if (SCENES.length) SCENES[i][1](t, t - SCENES[i][0]);
}
function drawFrame(t) {
  const m = Math.round(MBLUR(t)), n = LOWFPS() ? (m > 1 ? 2 * m : 3) : Math.max(1, m);   // the 30 fps look: a 180° shutter on every frame, twice as dense on the (longer) whips
  FT = t;
  if (n === 1) { drawOnce(t); FT = null; return; }
  const shutter = .5 / 30;                                     // a 180° shutter at 30 fps, whatever the output rate: a 60 fps
                                                               // render that a platform cuts to 30 shows exactly the 30 fps look
  accX.setTransform(1, 0, 0, 1, 0, 0); accX.globalCompositeOperation = 'source-over';
  for (let k = 0; k < n; k++) {
    drawOnce(t + shutter * ((k + .5) / n - .5));
    accX.globalAlpha = 1 / (k + 1); accX.drawImage(cv, 0, 0);    // running average
  }
  OUT.setTransform(1, 0, 0, 1, 0, 0); OUT.globalAlpha = 1; OUT.globalCompositeOperation = 'source-over'; OUT.drawImage(accC, 0, 0);
  FT = null;
}

window.renderAt = async (t, type = 'image/png', q = .92) => { drawFrame(t); return cv.toDataURL(type, q); };
window.renderSheet = async (times, cols = 3, w = 640) => {
  const h = Math.round(w * H / W), rows = Math.ceil(times.length / cols), sc = mk(cols * w, rows * h), c = sc.getContext('2d'), ms = [];
  for (let i = 0; i < times.length; i++) {
    const t0 = performance.now(); drawFrame(times[i]); ms.push(Math.round(performance.now() - t0));
    const x = (i % cols) * w, y = Math.floor(i / cols) * h; c.drawImage(cv, 0, 0, W, H, x, y, w, h);
    c.fillStyle = 'rgba(0,0,0,.65)'; c.fillRect(x, y, 84, 24); c.fillStyle = '#fff'; c.font = '15px sans-serif'; c.fillText(times[i].toFixed(2) + 's', x + 6, y + 17);
  }
  return { url: sc.toDataURL('image/jpeg', .9), ms };
};
window.gpuInfo = () => 'canvas2d';
const LOOPS = {};

window.addEventListener('load', async () => {
  cv = document.getElementById('out'); OUT = X = cv.getContext('2d', { willReadFrequently: true });
  EMC = mk(W / 2, H / 2); EM = EMC.getContext('2d');
  layerC = mk(); layerX = layerC.getContext('2d'); halfC = mk(W / 2, H / 2); halfX = halfC.getContext('2d');
  accC = mk(); accX = accC.getContext('2d'); bloomC = mk(W / 4, H / 4); bloomX = bloomC.getContext('2d');
  paperC = makePaper(); grainC = [1, 2, 3, 4].map(makeGrain); vignC = makeVignette();
  const all = [...new Set(TEXTS.join('') + '0123456789.,·—?？!！、，…%+−× ')].join('');
  for (const [fam, ws] of [[FONT.cn, [500, 700, 900]], [FONT.en, [700, 900]], [FONT.mono, [400, 500]], [FONT.serif, [400, 500, 600, 700, 900]], ['"Inter"', [400, 600]], ['"Noto Sans SC"', [400, 700]], [FONT.chalk, [400, 700]]]) for (const w of ws) await document.fonts.load(`${w} 40px ${fam}`, all);
  await loadLogos(); await loadPhotos();
  window.ready = true;
  if (!location.search.includes('render')) devUI();
});
// ---------- logos: official SVGs rasterised once; drawn in their own colours, or tinted for the gold seals ----------
const LOGOS = {}, LOGO_TINT = {};
async function loadLogos() {
  if (typeof LOGO_SVG === 'undefined') return;
  for (const [k, { w, h, body }] of Object.entries(LOGO_SVG)) {
    const S = 512 / Math.max(w, h), img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w * S}" height="${h * S}" viewBox="0 0 ${w} ${h}">${body}</svg>`);
    await img.decode();
    const c = mk(Math.round(w * S), Math.round(h * S)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); LOGOS[k] = c;
  }
}
const PHOTOS = {};
async function loadPhotos() {
  if (typeof LOGO_IMG === 'undefined') return;
  for (const [k, o] of Object.entries(LOGO_IMG)) { const img = new Image(); img.src = o.src; await img.decode(); PHOTOS[k] = { img, ...o }; }
  if (typeof ART !== 'undefined') for (const [k, src] of Object.entries(ART)) { const img = new Image(); img.src = src; await img.decode(); PHOTOS[k] = { img }; }
}
// a whole picture (fan art), h px tall, its bottom centre at (x, y)
function drawArt(name, ctx, x, y, h) { const p = PHOTOS[name]; if (!p) return; const w = p.img.width * h / p.img.height; ctx.drawImage(p.img, x - w / 2, y - h, w, h); }
// a picture logo cut to its round tile, d = diameter, centred on (x, y)
function drawPhoto(name, ctx, x, y, d) {
  const p = PHOTOS[name]; if (!p) return;
  const k = d / (2 * p.r);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, d / 2, 0, TAU); ctx.clip();
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x - d / 2, y - d / 2, d, d);
  ctx.drawImage(p.img, x - p.cx * k, y - p.cy * k, p.img.width * k, p.img.height * k); ctx.restore();
}
function logoCanvas(name, col) {
  const base = LOGOS[name]; if (!base || !col) return base;
  const key = name + col; if (LOGO_TINT[key]) return LOGO_TINT[key];
  const c = mk(base.width, base.height), g = c.getContext('2d'); g.drawImage(base, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height);
  return (LOGO_TINT[key] = c);
}
// a logo fitted into a size×size box centred on (cx, cy); tinted to col, or in its own colours when col is null
function drawLogo(name, ctx, cx, cy, size, col = null) {
  const c = logoCanvas(name, col); if (!c) return;
  const k = size / Math.max(c.width, c.height), w = c.width * k, h = c.height * k;
  ctx.drawImage(c, cx - w / 2, cy - h / 2, w, h);
}
// for seal(): the same signature as drawOpenAI
const logo = name => (ctx, cx, cy, size, col) => drawLogo(LOGOS[name + '_m'] ? name + '_m' : name, ctx, cx, cy, size * .82, col);   // seals use the monochrome mark when there is one

function devUI() {
  const s = document.getElementById('scrub'), lab = document.getElementById('tt'); s.max = DUR;
  const go = () => { const t0 = performance.now(); drawFrame(+s.value); lab.textContent = `${(+s.value).toFixed(2)}s · ${Math.round(performance.now() - t0)} ms`; };
  s.addEventListener('input', go); s.value = +(new URLSearchParams(location.search).get('t') || 0); go();
}
