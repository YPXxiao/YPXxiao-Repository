import puppeteer from 'puppeteer-core';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const b = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage();
await p.goto(pathToFileURL(resolve('studio.html')).href + '?render', { waitUntil: 'networkidle0' });
await p.waitForFunction('window.ready === true');
const r = await p.evaluate(async (t, off, pre) => {
  if (pre) (0, eval)(pre);
  for (const name of (off || '').split(',').filter(Boolean)) window[name] = () => ({ cx: 0, cy: 0, rx: 1, ry: 1, hand: [0, 0], head: [0, 0] });
  try { const ms = []; for (let i = 0; i < +(window.REPS || 2); i++) { T = t + i / 24 * (window.STEP || 0); const t0 = performance.now(); await redraw(); ms.push(Math.round(performance.now() - t0)); } return 'ok ' + ms.join(' ') + ' ms'; } catch (e) { return e.stack; } }, +process.argv[2], process.argv[3], process.argv[4]);
console.log(r); await b.close();
