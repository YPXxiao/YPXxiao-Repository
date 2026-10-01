// sample_chatgpt.js: the first sample, bars 16–21 (0:40.8–0:56.1).
//   bar 16  2021.06 GitHub Copilot   an engraved code editor; a grey ghost line writes itself and turns red when accepted
//   bar 17  2022.01 chain of thought  a wireframe staircase builds one step per beat up to the answer
//   bar 18  2022.03 InstructGPT       a balance: the small model the humans preferred outweighs the 175B one
//   bar 19  2022.11.30                the lights go out; a chat box, a question mark, one spark, a held half-beat
//   bar 20  ChatGPT                   on the beat the lead comes in: the spark bursts into a field of lights that falls
//                                     into perfect rings, gold on black. It answers.
//   bar 21                            5 days, 1 million people
(() => {
  // ---------- strings ----------
  const S = {
    a1: T_('它开始'), a2: T_('替我们'), a3: T_('写代码。'), aSub: T_('GITHUB COPILOT · 2021.06'),
    b1: T_('我们教它'), b2: T_('一步一步'), b3: T_('地想。'), bSub: T_('CHAIN-OF-THOUGHT · 2022.01'),
    c1: T_('人类的偏好，'), c2: T_('胜过了'), c3: T_('规模。'), cSub: T_('INSTRUCTGPT · RLHF · 2022.03'), cNote: T_('13 亿参数的回答，比 1750 亿的更受人喜欢'),
    d0: T_('2022.11.30'), q: T_('？'),
    e1: T_('它，'), e2: T_('开口了。'), eName: T_('CHATGPT'), eSub: T_('GPT-3.5 · 2022.11.30'), ans: T_('你好！有什么可以帮你的吗？'),
    f1: T_('5 天，'), f2: T_('100 万人。'), fSub: T_('当时史上增长最快的消费级应用'),
  };
  ['II · 规模', 'III · 涌现', '175B', '1.3B', 'PARAMS', 'USERS', 'TAB', '1', '2', '3', '大模型编年史'].forEach(T_);

  // ---------- the camera glides one page to the right at each station, landing on the downbeat ----------
  const pageX = n => (n - 16) * W;
  const camKeys = [[0, 0]]; for (const n of [17, 18]) camKeys.push([bar(n) - .45, pageX(n - 1)], [bar(n), pageX(n)]);
  const camX = t => kf(t, camKeys, easeIO);
  const headline = (lines, t, x = 150, y = 380, o = {}) => lines.forEach((parts, i) => kline(parts, x, y + i * 122, t, { font: 'cn', w: 900, size: 104, ...o }));
  const subline = (s, t, t0, x = 154, y = 560, o = {}) => text(s, x, y, { font: 'en', w: 700, size: 26, track: 5, col: P.inkSoft, alpha: easeOut(seg(t, t0, t0 + .3)), ...o });
  const rule = (t, t0, x = 154, y = 590, w = 520, col = P.red) => new Art([[[x, y], [x + w, y]]]).draw(seg(t, t0, t0 + .4), { col, lw: 2 });

  // ================= bar 16: Copilot =================
  const A = (() => {
    const x = 1010, y = 220, w = 720, h = 500, polys = [G.rect(x, y, w, h), [[x, y + 46], [x + w, y + 46]], [[x + 66, y + 46], [x + 66, y + h]]];
    for (let i = 0; i < 3; i++) polys.push(G.circle(x + 26 + i * 22, y + 23, 6, 16));
    const code = [];
    for (let i = 0; i < 11; i++) { const ind = [0, 1, 2, 2, 1, 2, 3, 3, 2, 1, 0][i] * 34, len = 120 + 300 * hash(i + 3); code.push([[x + 96 + ind, y + 84 + i * 36], [x + 96 + ind + len, y + 84 + i * 36]]); }
    const ghost = code.splice(8, 1)[0];
    ghost[1][0] = ghost[0][0] + 380;
    return { frame: new Art(polys), code: new Art(code), ghost, x, y, w, h };
  })();
  function copilot(t) {
    const b = k => bar(16, k), acc = b(2.5);
    headline([[[S.a1, P.ink, b(0)]], [[S.a2, P.ink, b(1)], [S.a3, P.red, b(1.5)]]], t);
    subline(S.aSub, t, b(.5)); rule(t, b(.5));
    A.frame.draw(seg(t, b(-.5), b(.6)), { col: P.ink, lw: 2.2 });
    A.code.draw(seg(t, b(.2), b(1.4)), { col: P.inkSoft, lw: 5 });
    // the ghost suggestion: dashed and faint while it writes itself, solid red once accepted
    const g = seg(t, b(1.5), b(2.4));
    if (g > 0) {
      X.save(); X.lineCap = 'round'; X.lineWidth = 5;
      if (t < acc) { X.setLineDash([10, 10]); X.strokeStyle = 'rgba(92,81,69,.45)'; } else X.strokeStyle = P.red;
      X.beginPath(); X.moveTo(...A.ghost[0]); X.lineTo(lerp(A.ghost[0][0], A.ghost[1][0], g), A.ghost[1][1]); X.stroke(); X.restore();
      if (t > acc) glowAt(lerp(A.ghost[0][0], A.ghost[1][0], .5), A.ghost[0][1], 260, '#FFF1D0', .6 * Math.exp(-(t - acc) * 4));
    }
    // the Tab key, pressed on the accept beat
    const press = t > acc - .05 ? Math.exp(-(t - acc) * 8) : 0, kx = A.x + A.w - 200, ky = A.y + A.h + 50;
    new Art([G.rect(kx, ky + press * 8, 150, 70)]).draw(seg(t, b(1), b(1.5)), { col: P.ink, lw: 2 });
    text('TAB', kx + 75, ky + 46 + press * 8, { font: 'mono', w: 500, size: 26, col: t > acc ? P.red : P.inkSoft, align: 'center', alpha: seg(t, b(1.2), b(1.5)), track: 4 });
    seal('Copilot', A.x + A.w - 10, A.y - 10, 62, t, b(3));
  }

  // ================= bar 17: chain of thought =================
  const stairs = (yaw) => {
    // the staircase turns slowly about its own centre; the camera stays put
    const cam0 = { x: .2, y: -2.1, z: -12, pitch: .32, f: 1150, cx: 1390, cy: 960 }, steps = [];
    const turnP = ([x, y, z]) => { x -= .2; return [x * Math.cos(yaw) - z * Math.sin(yaw) + .2, y, x * Math.sin(yaw) + z * Math.cos(yaw)]; };
    const cam = { ...cam0 }, P3 = (polys) => proj3(polys.map(p => p.map(turnP)), cam);
    for (let i = 0; i < 4; i++) {
      const x0 = -3 + i * 1.6, x1 = x0 + 1.6, y0 = -i * 1.05, y1 = y0 - 1.05, z0 = -1.4, z1 = 1.4;
      const box = [[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y0, z0]], [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [x0, y1, z0]],
        [[x0, y0, z0], [x0, y1, z0]], [[x1, y0, z0], [x1, y1, z0]], [[x1, y0, z1], [x1, y1, z1]], [[x0, y0, z1], [x0, y1, z1]]];
      steps.push({ art: new Art(P3(box)), top: proj(turnP([lerp(x0, x1, .5), y1, 0]), cam) });
    }
    return steps;
  };
  function cot(t) {
    const b = k => bar(17, k), steps = stairs(lerp(-.5, -.3, seg(t, b(-.5), b(4))));
    headline([[[S.b1, P.ink, b(0)]], [[S.b2, P.red, b(1)], [S.b3, P.ink, b(1.6)]]], t);
    subline(S.bSub, t, b(.5)); rule(t, b(.5));
    steps.forEach((s, i) => {
      s.art.draw(seg(t, b(i - .05), b(i + .45)), { col: P.ink, lw: 2 });
      if (i < 3 && t > b(i + .2)) text(String(i + 1), s.top[0], s.top[1] - 22, { font: 'en', w: 700, size: 44, col: P.inkSoft, align: 'center', alpha: easeOut(seg(t, b(i + .2), b(i + .45))) });
    });
    // the reasoning trace, dashed, step to step, and the answer on top
    const trace = steps.map(s => s.top), k = seg(t, b(.3), b(3));
    X.save(); X.setLineDash([6, 10]); X.strokeStyle = P.red; X.lineWidth = 2; X.beginPath(); X.moveTo(...trace[0]);
    for (let i = 1; i < trace.length; i++) { const q = clamp(k * 3 - (i - 1)); if (q <= 0) break; X.lineTo(lerp(trace[i - 1][0], trace[i][0], q), lerp(trace[i - 1][1], trace[i][1], q)); }
    X.stroke(); X.restore();
    if (t > b(3)) {
      const q = backOut(seg(t, b(3), b(3.3))), [sx, sy] = [trace[3][0], trace[3][1] - 70];
      const rays = []; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; rays.push([[sx + Math.cos(a) * 30 * q, sy + Math.sin(a) * 30 * q], [sx + Math.cos(a) * 62 * q, sy + Math.sin(a) * 62 * q]]); }
      new Art([G.circle(sx, sy, 22 * q, 32), ...rays]).draw(1, { col: P.red, lw: 2.6 });
      glowAt(sx, sy, 180, '#FFF1D0', .5 * Math.exp(-(t - b(3)) * 3));
    }
  }

  // ================= bar 18: InstructGPT =================
  function rlhf(t) {
    const b = k => bar(18, k);
    headline([[[S.c1, P.ink, b(0)]], [[S.c2, P.ink, b(1)], [S.c3, P.red, b(1.5)]]], t);
    subline(S.cSub, t, b(.5)); rule(t, b(.5));
    text(S.cNote, 154, 650, { font: 'cn', w: 500, size: 32, col: P.inkSoft, alpha: easeOut(seg(t, b(2.2), b(2.6))) });
    // the balance: tipped toward the giant, then over to the small one, with an overshoot
    const px = 1370, py = 300, L = 300;
    const ang = t < b(2) ? lerp(0, .2, easeOut(seg(t, b(0), b(.8)))) : lerp(.2, -.24, backOut(seg(t, b(2), b(2.5))));
    const draw0 = seg(t, b(-.4), b(.6));
    new Art([[[px, py - 30], [px, 820]], [[px - 160, 820], [px + 160, 820]], G.circle(px, py - 44, 14, 24)]).draw(draw0, { col: P.ink, lw: 2.4 });
    const ends = [-1, 1].map(s => [px + s * L * Math.cos(ang), py + s * L * Math.sin(ang)]);
    new Art([[ends[0], ends[1]]]).draw(draw0, { col: P.ink, lw: 3 });
    ends.forEach(([ex, ey], i) => {
      const panY = ey + 230, panW = 130, big = i === 0;
      new Art([[[ex, ey], [ex - panW, panY]], [[ex, ey], [ex + panW, panY]], G.circle(ex, panY, panW, 40, 0, Math.PI, 26)]).draw(draw0, { col: P.ink, lw: 2 });
      const s = big ? 150 : 56, cx = ex, top = panY - s;                     // a wireframe cube sitting in each pan
      const d = s * .35, cube = [G.rect(cx - s / 2, top, s, s), G.rect(cx - s / 2 + d, top - d, s, s), [[cx - s / 2, top], [cx - s / 2 + d, top - d]],
        [[cx + s / 2, top], [cx + s / 2 + d, top - d]], [[cx + s / 2, top + s], [cx + s / 2 + d, top + s - d]]];
      new Art(cube).draw(seg(t, b(.2), b(1)), { col: big ? P.inkSoft : P.ink, lw: 2 });
      text(big ? '175B' : '1.3B', cx + d / 2, top + s / 2 - d / 2 + 14, { font: 'en', w: 700, size: big ? 46 : 26, col: big ? P.inkSoft : P.red, align: 'center', alpha: seg(t, b(.6), b(1)) });
      if (!big) for (let j = 0; j < 3; j++) {                                // the humans' ✓, dropping into the small model's pan
        const t0 = b(1 + j * .3), q = easeIn(seg(t, t0, t0 + .3)); if (t < t0) continue;
        const mx = cx - 40 + j * 40, my = lerp(140, panY - 20, q);
        new Art([[[mx - 10, my], [mx - 2, my + 10], [mx + 14, my - 10]]]).draw(1, { col: P.red, lw: 3 });
      }
    });
    if (t > b(3)) {                                                          // a red ✓ stamped beside the winner
      const k = backOut(seg(t, b(3), b(3.25))), [sx, sy] = [ends[1][0] + 40, ends[1][1] + 110];
      X.save(); X.translate(sx, sy); X.scale(k, k); new Art([[[-40, 0], [-12, 30], [44, -36]]]).draw(1, { col: P.red, lw: 7 }); X.restore();
    }
  }

  // ================= bars 16–18: the parchment pages, the camera, the HUD =================
  const paramsAt = t => t < bar(18, 2) ? '175B' : '1.3B';
  function pages(t) {
    background(0);
    const cx = camX(t);
    for (const [n, fn] of [[16, copilot], [17, cot], [18, rlhf]]) {
      const ox = pageX(n) - cx; if (Math.abs(ox) > W) continue;
      X.save(); X.translate(ox, 0); X.beginPath(); X.rect(0, 0, W, H); X.clip(); fn(t); X.restore();
    }
    const yr = kf(t, [[bar(16), 2021.45], [bar(17), 2022.05], [bar(18), 2022.2], [bar(19), 2022.6]], easeIO);
    const date = t < bar(17) - .2 ? '2021.06' : t < bar(18) - .2 ? '2022.01' : '2022.03';
    hud(t, { chapter: 'II · 规模', date, dateLabel: 'DATE', metricLabel: 'PARAMS', metric: paramsAt(t), metricK: t < bar(18, 2) ? .92 : lerp(.92, .45, backOut(seg(t, bar(18, 2), bar(18, 2.4)))), year: yr });
    finish(t, 0);
  }

  // ================= bar 19: the lights go out =================
  const N0 = bar(19), FREEZE = bar(19, 3.5), D0 = bar(20);
  const BOX = { x: 560, y: 520, w: 800, h: 120 };
  function boxArt(y = BOX.y) { const r = 24, { x, w, h } = BOX, p = []; for (const [cx, cy, a0] of [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]]) for (let i = 0; i <= 8; i++) { const a = a0 + i / 8 * Math.PI / 2; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } p.push(p[0]); return new Art([p]); }
  function night(t) {
    const tm = Math.min(t, FREEZE), lt = t - N0;
    const flick = lt < .2 ? [1, .3, 1, .6, 1][Math.floor(lt * 25) % 5] : 1;   // the light stutters out
    background(flick);
    text(S.d0, W / 2, 330, { font: 'en', w: 700, size: 128, col: P.cream, align: 'center', track: 10, alpha: easeOut(seg(t, N0, N0 + .2)), glow: .25, blur: (1 - seg(t, N0, N0 + .2)) * 12 });
    boxArt().draw(seg(t, bar(19, 1), bar(19, 1.3)), { col: P.gold, lw: 2, glow: .4 });
    const typedQ = tm > bar(19, 2);
    if (typedQ) text(S.q, BOX.x + 40, BOX.y + 84, { font: 'cn', w: 700, size: 64, col: P.cream });
    if (t > bar(19, 1.2) && frac(bpOf(tm) * 2) < .55) { X.fillStyle = P.gold; X.fillRect(BOX.x + (typedQ ? 112 : 42), BOX.y + 30, 5, 60); }
    if (tm > bar(19, 3)) { const k = easeOut(seg(tm, bar(19, 3), FREEZE)), [jx, jy] = tm < FREEZE ? shake(tm, 3) : [0, 0]; spark(W / 2 + jx, 455 + jy, tm, .6 + .7 * k); }
    hud(t, { chapter: 'III · 涌现', date: '2022.11.30', metricLabel: 'USERS', metric: '0', metricK: 0, year: 2022.91, dark: 1, spark: false });
    finish(t, 1);
  }

  // ================= bars 20–21: ChatGPT =================
  // 150 lights burst out of the spark and settle into rings, every one in place in the same frame
  const RINGS = [8, 16, 26, 40, 60], CEN = [960, 560];
  const ringPos = i => { let r = 0, n = i; while (n >= RINGS[r]) { n -= RINGS[r]; r++; } const a = n / RINGS[r] * TAU + r * .35; return [CEN[0] + Math.cos(a) * (64 + r * 66), CEN[1] + Math.sin(a) * (64 + r * 66) * .62, r]; };
  const NL = RINGS.reduce((a, b) => a + b, 0);
  function field(t, alpha = 1) {
    const lt = t - D0, burst = easeOut(seg(lt, 0, .35)), settle = easeIO(seg(lt, .25, .9));
    const pts = [];
    for (let i = 0; i < NL; i++) {
      const a = hash(i) * TAU, rr = 200 + 700 * hash(i + 9), loose = [W / 2 + Math.cos(a) * rr * burst, 455 + Math.sin(a) * rr * .6 * burst];
      const [tx, ty, r] = ringPos(i), rot = (r % 2 ? -1 : 1) * lt * .08 * (5 - r);
      const ox = tx - CEN[0], oy = (ty - CEN[1]) / .62, rx = CEN[0] + (ox * Math.cos(rot) - oy * Math.sin(rot)), ry = CEN[1] + (ox * Math.sin(rot) + oy * Math.cos(rot)) * .62;
      pts.push([lerp(loose[0], rx, settle), lerp(loose[1], ry, settle), r]);
    }
    // ring lines, drawn on as the lights settle
    if (settle > .6) {
      let i0 = 0;
      for (const n of RINGS) { const ring = pts.slice(i0, i0 + n).map(p => [p[0], p[1]]); ring.push(ring[0]); new Art([ring]).draw(seg(lt, .7, 1.3), { col: P.gold, lw: 1.2, glow: .5, alpha: .55 * alpha }); i0 += n; }
    }
    for (const [x, y, r] of pts) glowAt(x, y, 16 + 8 * pulse(t, 5), r % 2 ? P.goldHi : P.gold, alpha);
  }
  function chatgpt(t) {
    const lt = t - D0, [sx, sy] = lt < .5 ? shake(t, 14 * (1 - lt / .5)) : [0, 0];
    background(1);
    X.save(); X.translate(sx, sy);
    field(t, 1 - seg(t, bar(21) - .2, bar(21) + .3) * .7);
    // "it spoke." then the name
    const out1 = bar(20, 2) - .1;
    kline([[S.e1, P.gold, D0], [S.e2, P.cream, bar(20, 1)]], W / 2, 250, t, { font: 'cn', w: 900, size: 120, align: 'center', glow: .5, out: out1 });
    const nk = seg(t, bar(20, 2), bar(20, 2.3));
    if (nk > 0 && t < bar(21) + .3) {
      const a = (1 - seg(t, bar(21) - .1, bar(21) + .2));
      text(S.eName, W / 2, 255, { font: 'en', w: 900, size: 190, col: P.gold, align: 'center', track: lerp(60, 18, easeOut(nk)), glow: .9 * a, alpha: easeOut(nk) * a, blur: (1 - nk) * 16 });
      text(S.eSub, W / 2, 318, { font: 'mono', w: 500, size: 24, col: P.cream, align: 'center', track: 8, alpha: seg(t, bar(20, 2.4), bar(20, 2.8)) * a });
    }
    seal('ChatGPT', 1640, 250, 74, t, bar(20, 3), { dark: true });
    // the chat box drops to the bottom and the answer types itself
    const by = lerp(BOX.y, 790, easeOut(seg(lt, 0, .4))), ba = 1 - seg(t, bar(21) - .25, bar(21) + .1);
    boxArt(by).draw(1, { col: P.gold, lw: 2, glow: .5, alpha: ba });
    text(S.q, BOX.x + 40, by + 84, { font: 'cn', w: 700, size: 64, col: P.cream, alpha: (1 - seg(t, D0 + .25, D0 + .4)) * ba });
    text(typed(S.ans, t, D0 + .35, D0 + 1.8), BOX.x + 40, by + 78, { font: 'cn', w: 700, size: 52, col: P.cream, alpha: seg(t, D0 + .3, D0 + .4) * ba });
    // bar 21: five days, a million people
    if (t > bar(21) - .1) usersBar(t);
    X.restore();
    if (lt < .4) glowAt(W / 2, 455, 1600, '#FFF4D8', 1.6 * Math.exp(-lt * 9));      // the flash
    const users = t < bar(21) ? 0 : Math.round(1e6 * easeIn(seg(t, bar(21, .5), bar(21, 3.6))) / 1000) * 1000;
    hud(t, { chapter: 'III · 涌现', date: '2022.11.30', metricLabel: 'USERS', metric: users.toLocaleString('en-US'), metricK: users / 1e6, year: 2022.91, dark: 1, spark: true });
    finish(t, 1);
    if (lt < .32) chroma(22 * (1 - lt / .32) * (Math.floor(lt * 30) % 2 ? 1 : -1));
  }
  // 100 little people, one lighting up per sixteenth, while the counter runs to a million
  const PEOPLE = (() => { const out = []; for (let r = 0; r < 7; r++) for (let c = 0; c < 14; c++) out.push([1060 + c * 52, 520 + r * 62]); return out; })();
  function usersBar(t) {
    const b = k => bar(21, k);
    kline([[S.f1, P.cream, b(0)], [S.f2, P.gold, b(.5)]], 150, 600, t, { font: 'cn', w: 900, size: 110, glow: .5 });
    text(S.fSub, 154, 680, { font: 'cn', w: 500, size: 32, col: '#CFC2A8', alpha: seg(t, b(1), b(1.4)) });
    PEOPLE.forEach(([x, y], i) => {
      const lit = t > lerp(b(.5), b(3.6), i / PEOPLE.length), col = lit ? P.gold : '#5A5246';
      new Art([G.circle(x, y - 22, 8, 16), G.circle(x, y + 8, 15, 20, Math.PI, TAU, 14)]).draw(seg(t, b(0) + i * .004, b(.3) + i * .004), { col, lw: 1.6, glow: lit ? .6 : 0 });
    });
  }

  scenes([[0, pages], [N0, night], [D0, chatgpt]]);
})();
