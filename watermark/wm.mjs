// wm.mjs: the channel's invisible watermark for a render (watermark/README.md; wm.py reads it back). Node's own modules
// only, so a render on the user's machine needs nothing but ffmpeg.
//
//   import { wmArgs } from '../watermark/wm.mjs';
//   const wm = wmArgs({ film: 'zhengzhao2016', ver: 7, size: [1080, 1920] });   // null: no key here, render unmarked
//   ffmpeg … -i <the frames> ...wm.input ... -filter_complex wm.filter -map '[wm]' …   (or wm.chain for a longer graph)
//
// The pattern: C×C px cells (C = 32 at the film's own size), each sin 2πu · sin 2πv, its sign keyed by the key, the
// film (its folder name) and the version (mulberry32, the same seed and order as wm.py and zhengzhao2016's wmGrid);
// written once per render as a PGM (128 ± 127), added to the Y plane by ffmpeg's lut2 at 1.5 levels at its peak,
// scaled by the luma mask (nothing in the blacks and whites).
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
export const CELL = 32, AMP = 1.5;

// the key: WM_KEY in the environment, else watermark/key.json (in the private YPXxiao/clawtest only; never commit it
// to a public repository)
export function wmKey() {
  if (process.env.WM_KEY) return Number(process.env.WM_KEY) >>> 0;
  const f = join(HERE, 'key.json');
  return existsSync(f) ? Number(JSON.parse(readFileSync(f, 'utf8')).key) >>> 0 : null;
}

const crc16 = bytes => { let c = 0xFFFF; for (const b of bytes) { c ^= b << 8; for (let i = 0; i < 8; i++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; } return c; };
const mulberry32 = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return (t ^ t >>> 14) >>> 0; };

// each cell's sign, row by row from the top left (true: +)
export function wmChips(film, ver, [W, H], key = wmKey(), cell = CELL) {
  const gx = Math.ceil(W / cell), gy = Math.ceil(H / cell), id = crc16([...new TextEncoder().encode(film)]);
  const r = mulberry32(key ^ (id << 12) ^ (ver & 0xFFF) ^ Math.imul(cell, 0x9E3779B1));
  return { gx, gy, s: Array.from({ length: gx * gy }, () => (r() & 1) === 1) };
}

// the pattern as a binary PGM (W × H, 8 bit, 128 + 127 × pattern): ffmpeg reads it as a grey picture
export function writePattern(file, film, ver, size, key = wmKey(), cell = CELL) {
  const [W, H] = size, { gx, s } = wmChips(film, ver, size, key, cell);
  const sh = Array.from({ length: cell }, (_, i) => Math.sin(2 * Math.PI * (i + .5) / cell));
  const head = Buffer.from(`P5\n${W} ${H}\n255\n`), px = Buffer.alloc(W * H);
  for (let y = 0; y < H; y++) {
    const cy = Math.floor(y / cell), sy = sh[y % cell];
    for (let x = 0; x < W; x++) {
      const v = (s[cy * gx + Math.floor(x / cell)] ? 1 : -1) * sh[x % cell] * sy;
      px[y * W + x] = Math.min(255, Math.max(1, Math.round(128 + 127 * v)));
    }
  }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, Buffer.concat([head, px]));
  return file;
}

// the filter graph: [inV] the film's frames (any pixel format), [inP] the pattern → [out], yuv420p. Only the Y plane
// changes (as zhengzhao2016's YUV_FS does); lut2 repeats the one-frame pattern for the whole stretch.
export function wmChain(inV = '0:v', inP = '1:v', out = 'wm', amp = AMP) {
  const m = 'st(0,clip((x-32)/32,0,1))*0+st(1,clip((x-215)/17,0,1))*0+ld(0)*ld(0)*(3-2*ld(0))*(1-ld(1)*ld(1)*(3-2*ld(1)))';
  return `[${inV}]format=yuv420p,extractplanes=y+u+v[wy][wu][wv];[${inP}]format=gray[wp];` +
    `[wy][wp]lut2=c0='clip(x+(y-128)*${amp}/127*(${m}),0,255)'[wy2];[wy2][wu][wv]mergeplanes=0x001020:yuv420p[${out}]`;
}

// everything a render needs: the pattern written to a file, ffmpeg's extra input and the graph; null with no key
// (the render goes on unmarked and says so). inputIndex: which ffmpeg input the pattern will be (1 when the frames are
// input 0)
export function wmArgs({ film, ver, size, dir = join(tmpdir(), 'wm'), inputIndex = 1, inV = '0:v', amp = AMP }) {
  const key = wmKey();
  if (key == null) { console.log('(watermark: no key — watermark/key.json from the private YPXxiao/clawtest, or WM_KEY — the video is unmarked)'); return null; }
  const file = writePattern(join(dir, `wm_${film}_v${ver}_${size[0]}x${size[1]}.pgm`), film, ver, size, key);
  return { file, input: ['-i', file], filter: wmChain(inV, `${inputIndex}:v`, 'wm', amp), map: ['-map', '[wm]'] };
}
