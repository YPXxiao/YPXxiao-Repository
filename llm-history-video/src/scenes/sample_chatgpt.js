// sample_chatgpt.js: the first sample, bars 16–21 (0:40.8–0:56.1), shot as one continuous take.
//   bars 16–18  dusk over a valley of labs. The camera drifts right past three little theatres (Copilot, chain of thought,
//               InstructGPT) while the giant walks along behind them. On each downbeat its lights try to fall into
//               order and miss, a little closer each time; a shockwave rolls out from its feet.
//   bar 19      2022.11.30: the bass drops out and every light in the city goes dark but one window. The camera pushes
//               through it, into a room: a cursor, a question mark, a held half-beat.
//   bars 20–21  ChatGPT, on the beat the lead melody comes in: the screen floods with light, the creature leaps out of the
//               window with every light in place, and the camera pulls back as a wave of light and colour rolls across
//               the whole city.
(() => {
  const GROUND = 905;
  const night = t => kf(t, [[40, .3], [46, .55], [48.4, .78]], x => x);   // dusk deepens toward 2022.11.30
  const dk = (c, t, k = .55) => mixCol(c, '#1E1F3A', night(t) * k);       // a colour, darkened by the falling night

  // ---------- the camera: a steady drift with a small surge on every downbeat ----------
  const surge = t => { let s = 0; for (let n = 15; n <= 19; n++) s += 70 * easeOut(seg(t, bar(n), bar(n) + .5)); return s; };
  const camX = t => 900 + 240 * (t - 40) + surge(t);
  const STX = n => camX(bar(n) + 1.2) - 60;                                 // a station's set piece sits mid-frame mid-bar

  const ST = [
    { n: 16, date: '2021.06', name: 'GitHub Copilot', short: 'Copilot', line: 'AI 开始帮人写代码', col: '#F2D9A8', badge: 'Copilot' },
    { n: 17, date: '2022.01', name: '思维链 CoT', short: '思维链', line: '让模型一步一步想', col: '#CFE3D2' },
    { n: 18, date: '2022.03', name: 'InstructGPT', short: 'InstructGPT', line: 'RLHF：用人类反馈教它听话', line2: '13 亿参数的回答，比 1750 亿的更受人喜欢', col: '#F4C9B8' },
  ];
  ST.forEach(s => { s.t0 = bar(s.n); s.t1 = bar(s.n + 1) - .3; s.x = STX(s.n); [s.date, s.name, s.short, s.line, s.line2 || '', s.badge || ''].forEach(T_); });
  const Q1 = T_('？'), A1 = T_('你好！有什么可以帮你的吗？'), Q2 = T_('你能做什么？'), A2 = T_('写文章、写代码、翻译、解题……');
  ['ChatGPT', '2022.11.30', 'GPT-3.5', '2021', '2022', '1', '2', '3'].forEach(T_);

  // the three near-misses: how far the giant's lights get toward order on each downbeat of bars 16–18
  const tries = [[bar(16), .42], [bar(17), .62], [bar(18), .84]];
  const tryAlign = t => tries.reduce((m, [t0, a]) => Math.max(m, t < t0 ? 0 : t < t0 + .2 ? a * easeOut(seg(t, t0, t0 + .2)) : a * (1 - ease(seg(t, t0 + .35, t0 + 1)))), 0);
  const shrink = t => 1 - .1375 * [0, 1, 2, 3].reduce((n, b) => n + backOut(clamp((t - bar(18, b)) * 5)), 0);

  // ================= bars 16–18: the valley at dusk =================
  function valley(t) {
    const k = night(t), cx = camX(t);
    sky(k, t, { sun: 1500 - (cx - 900) * .05 });
    // far mountains, then the lab skyline, both drifting slower than the road
    layer(cx, 540, 1, .12, c => { hills(c - 1300, c + 1300, 690, 150, dk('#8E8FB3', t, .7), 1, { ink: false }); });
    layer(cx, 540, 1, .4, c => {
      hills(c - 1200, c + 1200, 800, 60, dk('#7F8C86', t, .7), 2, { ink: false });
      for (let i = Math.floor((c - 1200) / 260); i < (c + 1200) / 260; i++) {
        const bx = i * 260 + 60 * hash(i), bh = 160 + 180 * hash(i + 11), bw = 120 + 60 * hash(i + 21);
        building(bx, 812, bw, bh, { key: 'v' + i, night: true, col: '#9A7A68', colorK: .25, roof: hash(i + 5) > .6 ? 40 : 0,
          lit: (j) => hash(j * 7.1 + i) < k * .9 ? 1 : 0, glowWin: k > .6 });
      }
    });
    // the road, its glowing time-thread and the year stones
    layer(cx, 540, 1, 1, c => {
      hills(c - 1100, c + 1100, GROUND + 6, 16, dk('#97A26A', t), 3);
      for (let x = Math.floor((c - 1100) / 600) * 600; x < c + 1100; x += 600) {
        boilSeed('road' + x);
        paint(rectPts(x - 2, GROUND + 16, 604, 70, 1), { wash: dk('#D8C49C', t), ink: null });
        inkLine([[x, GROUND + 16 + jit(1)], [x + 600, GROUND + 16 + jit(1)]], 1, PAL.ink, 'ink', .3);
        inkLine([[x, GROUND + 51], [x + 300, GROUND + 52 + jit(1)], [x + 600, GROUND + 51]], 2.2, '#F2B655', 'ink', .4);   // the thread
      }
      for (let i = 0; i < 8; i++) light(c - 1000 + frac(i / 8 + t * .05) * 2000, GROUND + 51, 60, '#FFC766', .35);
      for (const [y, x] of [['2021', STX(16) - 420], ['2022', STX(17) - 380]]) {
        boilSeed('stone' + y); paint(rrPts(x - 52, GROUND + 4, 104, 50, 16, 1), { wash: dk('#B9B2A6', t), ink: PAL.ink, sw: .9 });
        say(y, x, GROUND + 30, 30, PAL.ink, { align: 'center' });
      }
      // the little theatres
      copilot(t, ST[0]); cot(t, ST[1]); rlhf(t, ST[2]);
      for (const s of ST) signpost(s.x + 330, GROUND + 14, t, s.t1 + .25, s.short, s.date);
      // the giant walks along behind, its lights trying for order on each downbeat
      const gx = cx + 620, s = shrink(t);
      for (const [t0] of tries) shock(gx, GROUND + 40, t, t0, 700);
      tokenCreature(gx, GROUND + 30, t, { s, align: tryAlign(t), stagger: true, walk: cx / 70, glowK: .25 * k });
    });
    // foreground: lamp posts sweeping past close to the lens
    layer(cx, 540, 1, 1.6, c => {
      for (let i = Math.floor((c - 1400) / 1100); i < (c + 1400) / 1100; i++) {
        const x = i * 1100 + 300; boilSeed('post' + i);
        inkLine([[x, 1100], [x, 330], [x + 60, 300]], 12, '#1E1A26', 'ink', .4);
        paint(ellPts(x + 70, 310, 26, 18, 14, 1), { wash: k > .5 ? '#FFE3A0' : '#6E6A60', ink: '#1E1A26', sw: 1.2 });
        if (k > .5) light(x + 70, 310, 260, '#FFC766', .5 * seg(k, .5, .7));
        paint(ellPts(x - 30, 1095, 160, 70, 18, 3), { wash: '#26301F', ink: null });
      }
    });
    for (const s of ST) titleCard(s, t);
    badge('Copilot', 1090, 170, 66, t, bar(16, 1));
  }

  // Copilot: three programmers at their desks, code drifting up from the screens like fireflies. Above the middle desk a
  // grey "ghost" line writes itself; on beat 3 it turns gold (accepted) and its programmer throws both arms up.
  function copilot(t, st) {
    if (t < st.t0 - 2 || t > st.t1 + 3) return;
    const acc = bar(16, 2);
    [-300, -40, 220].forEach((dx, i) => {
      const x = st.x + dx;
      desk(x + 46, GROUND + 14, 1.1, t, { screen: '#2C3550', glow: .35 + .4 * night(t) });
      person(x - 18, GROUND + 14, 120, { pose: i === 1 && t > acc ? 'cheer' : 'type', col: ['#5E8FB0', '#D97757', '#7B9A5A'][i], key: 'dev' + i, t });
      for (let j = 0; j < 5; j++) {                          // code fireflies
        const q = frac(t * .5 + hash(j + i * 5)), fx = x + 30 + (hash(j + i * 9) - .5) * 70 + Math.sin(q * 6 + j) * 14, fy = GROUND - 110 - q * 260;
        boilSeed('ff' + i + j);
        inkLine([[fx, fy], [fx + 20 + 16 * hash(j), fy]], 2.4 * (1 - q * .6), [PAL.ochre, PAL.teal, PAL.rose, PAL.sky][(i + j) % 4], 'inkfine', 0);
        light(fx + 10, fy, 26, '#FFE6A8', .4 * (1 - q));
      }
    });
    // the ghost line, over the middle desk
    const px = st.x - 150, py = GROUND - 420, g = seg(t, bar(16, .5), bar(16, 1.8));
    boilSeed('panel'); paint(rrPts(px, py, 380, 150, 14, 1), { wash: '#262B40', ink: PAL.ink, sw: 1 });
    inkLine([[px + 26, py + 36], [px + 230, py + 36]], 3, PAL.teal, 'inkfine', 0);
    inkLine([[px + 52, py + 70], [px + 280, py + 70]], 3, PAL.sky, 'inkfine', 0);
    if (g > 0) inkLine([[px + 52, py + 104], [px + 52 + 290 * g, py + 104]], 3, t > acc ? PAL.ochre : '#7A7790', 'inkfine', 0);
    if (t > acc) { light(px + 200, py + 104, 220, '#FFC766', .7 * Math.exp(-(t - acc) * 3)); emote('spark', px + 360, py + 20, 30, clamp((t - acc) * 4), t - acc); }
  }

  // Chain of thought: a teacher at a big chalkboard, one chalk step per beat climbing to a star.
  function cot(t, st) {
    if (t < st.t0 - 2.5 || t > st.t1 + 3) return;
    const bx = st.x - 230, by = GROUND - 400, bw = 560, bh = 300;
    boilSeed('board');
    inkLine([[bx + 60, by + bh], [bx + 30, GROUND + 14]], 5, '#6B4A33', 'ink', 0); inkLine([[bx + bw - 60, by + bh], [bx + bw - 30, GROUND + 14]], 5, '#6B4A33', 'ink', 0);
    paint(rectPts(bx - 14, by - 14, bw + 28, bh + 28, 1), { wash: '#8A5D3B', ink: PAL.ink, sw: 1 });
    paint(rectPts(bx, by, bw, bh, 1), { wash: '#2F4A3C', ink: null });
    for (let b = 0; b < 4; b++) {
      if (t < bar(17, b)) continue;
      const sx = bx + 60 + b * 120, sy = by + bh - 60 - b * 60;
      boilSeed('chalk' + b);
      if (b < 3) { inkLine([[sx, sy], [sx + 100, sy], [sx + 100, sy - 60]], 2.6, '#EDEBDD', 'dry', 0); say(String(b + 1), sx + 40, sy - 26, 40, '#EDEBDD', { align: 'center', pop: (t - bar(17, b)) * 6 }); }
      else { const k = backOut(clamp((t - bar(17, 3)) * 4)); paint(starPts(sx + 30, sy - 10, 46 * k, .45, 5), { wash: '#FFE27A', ink: PAL.ink, sw: .8 }); light(sx + 30, sy - 10, 200 * k, '#FFC766', .6); }
    }
    person(bx - 70, GROUND + 14, 130, { pose: 'point', col: '#6C5A9A', key: 'teacher', t });
    person(bx + bw + 40, GROUND + 14, 90, { pose: t > bar(17, 3) ? 'cheer' : 'stand', col: '#E0A64A', key: 'kid', t, flip: true });
  }

  // InstructGPT: a crowd (Clawd among them) raising ✓ / ✗ cards, one round per beat; the giant shrinks on each one.
  function rlhf(t, st) {
    if (t < st.t0 - 2.5 || t > st.t1 + 3) return;
    const card = good => s => {
      paint(rrPts(-22 * s, -60 * s, 44 * s, 44 * s, 6 * s), { wash: PAL.cream, ink: PAL.ink, sw: .7 });
      if (good) inkLine([[-12 * s, -38 * s], [-3 * s, -28 * s], [13 * s, -50 * s]], 3.4 * s, PAL.sap, 'ink', 0);
      else { inkLine([[-11 * s, -50 * s], [11 * s, -28 * s]], 3.4 * s, PAL.rose, 'ink', 0); inkLine([[11 * s, -50 * s], [-11 * s, -28 * s]], 3.4 * s, PAL.rose, 'ink', 0); }
    };
    const beat = Math.floor(clamp((t - bar(18)) / BEAT, -1, 3.99));
    const cols = ['#5E8FB0', '#E0A64A', '#7B9A5A', '#C46A8A', '#6C5A9A', '#4E9C98'];
    cols.forEach((c, i) => {
      const up = t > bar(18) - .2 && (i + beat) % 2 === 0, good = i !== 3 || beat < 2;
      person(st.x - 320 + i * 120 + (i % 2) * 20, GROUND + 14 + (i % 2) * 10, 110 - (i % 3) * 8, { pose: up ? 'hold' : 'stand', col: c, key: 'crowd' + i, t, prop: up ? card(good) : null, flip: i > 2 });
    });
    const cu = 13, up = t > bar(18) && beat % 2 === 1;
    clawd(st.x + 420, GROUND + 18, cu, { ...feel('determined', t), aR: up ? 1.3 : .2, armR: up ? (u, sw) => {
      paint(rrPts(u * .2, -u * 1.7, u * 3.2, u * 3.2, u * .5), { wash: PAL.cream, ink: PAL.ink, sw });
      inkLine([[u * 1, -u * .1], [u * 1.6, u * .6], [u * 2.8, -u * .9]], sw * 2.4, PAL.sap, 'ink', 0);
    } : null, boilKey: 'clawd', noShadow: true });
  }

  // ================= bar 19 → 21: the city =================
  const N0 = bar(19), IN = bar(19, 1), FREEZE = bar(19, 3.5), D0 = bar(20);
  const WIN = [1236, 566];                                   // the one window still lit at 2022.11.30
  const CITY = Array.from({ length: 15 }, (_, i) => ({ x: -520 + i * 220 + 50 * hash(i + 3), w: 150 + 50 * hash(i + 8), h: 230 + 330 * hash(i + 13),
    col: ['#D97757', '#5E8FB0', '#E0A64A', '#7B9A5A', '#C46A8A', '#6C5A9A', '#4E9C98'][i % 7] }));
  CITY.splice(8, 1, { x: 1146, w: 180, h: 420, col: '#E0A64A', home: true });
  const waveR = t => t < D0 ? 0 : 2600 * easeOut(seg(t, D0, D0 + 2.2));

  function city(t, dark) {
    const R = waveR(t);
    sky(1, t);
    if (!dark) {                                             // colour arrives in the sky with the wave: three bands of aurora
      [[PAL.teal, 300, 0], [PAL.rose, 210, 1], [PAL.violet, 380, 2]].forEach(([c, y, i]) => {
        const k = seg(R, 400 + i * 300, 1400 + i * 300); if (k <= 0) return;
        boilSeed('aur' + i);
        const P = []; for (let j = 0; j <= 8; j++) P.push([-200 + j * 300 * k, y + Math.sin(j * .8 + t * .6 + i) * 60]);
        paint(ribbon(P, 30, 120 * k), { wash: mixCol('#232650', c, .7), ink: null });
      });
    }
    hills(-800, 2800, 760, 90, dark ? '#0F0E18' : '#262A50', 7, { ink: false });
    for (const b of CITY) {
      const cxB = b.x + b.w / 2, d = Math.hypot(cxB - WIN[0], 900 - b.h / 2 - WIN[1]);
      if (dark) { boilSeed('bk' + b.x); paint(rectPts(b.x, 900 - b.h, b.w, b.h + 4, 1), { wash: '#0D0C15', ink: '#2A2840', sw: .7 }); continue; }
      building(b.x, 900, b.w, b.h, { key: 'c' + b.x, night: true, col: b.col, colorK: clamp((R - d) / 500), roof: b.home ? 0 : hash(b.x) > .55 ? 50 : 0, glowWin: true,
        lit: (i, wx, wy) => (hash(i * 3.7 + b.x) < .8 ? 1 : 0) * clamp((R - Math.hypot(wx - WIN[0], wy - WIN[1])) / 160) });
    }
    // the window
    boilSeed('win');
    paint(rectPts(WIN[0] - 34, WIN[1] - 26, 68, 52, .5), { wash: '#FFE9B0', ink: PAL.ink, sw: 1 });
    inkLine([[WIN[0], WIN[1] - 26], [WIN[0], WIN[1] + 26]], 2, PAL.ink, 'ink', 0); inkLine([[WIN[0] - 34, WIN[1]], [WIN[0] + 34, WIN[1]]], 2, PAL.ink, 'ink', 0);
    light(WIN[0], WIN[1], 160, '#FFC766', .9);
    boilSeed('street'); paint(rectPts(-900, 900, 4000, 400), { wash: dark ? '#0D0C15' : '#1C1C33', ink: null });
  }

  function blackout(t) {                                     // 48.42–49.06: dark city, then the push into the window
    const k = easeIn(seg(t, N0 + .1, IN));
    camBegin(lerp(960, WIN[0], ease(seg(t, N0, IN))), lerp(540, WIN[1], ease(seg(t, N0, IN))), lerp(1, 15, k));
    city(t, true);
    camEnd();
    say('2022.11.30', W / 2, 200, 120, PAL.cream, { align: 'center', pop: (t - N0) * 5, screen: true });
  }

  function room(t) {                                         // 49.06–50.96: inside, at the screen
    const tm = Math.min(t, FREEZE), push = 1 + .06 * seg(t, IN, FREEZE);
    camBegin(960, 520, push);
    boilSeed('room'); paint(rectPts(-100, -100, W + 200, H + 200), { wash: '#141221', ink: null });
    light(960, 470, 900, '#9DB8FF', .55);
    boilSeed('mon'); paint(rrPts(560, 200, 800, 500, 26, 1), { wash: '#1A1C30', ink: '#4A4870', sw: 1.4 });
    paint(rrPts(590, 228, 740, 444, 14, 1), { wash: '#232A52', ink: null });
    inkLine([[960, 700], [960, 780]], 16, '#2A2840', 'ink', 0);
    paint(rrPts(640, 520, 640, 100, 16, .8), { wash: '#2E3566', ink: '#B9B4D6', sw: 1 });
    const typed = tm > bar(19, 2);
    if (typed) say(Q1, 680, 571, 64, PAL.cream, { pop: (t - bar(19, 2)) * 6 });
    if (frac(bpOf(tm) * 2) < .55) { boilSeed('cur'); paint(rectPts(typed ? 752 : 682, 545, 6, 54), { wash: PAL.cream, ink: null }); }
    // the lights inside the screen gather, faster and tighter, and hold
    const g = ease(seg(tm, bar(19, 2.6), FREEZE));
    if (tm > bar(19, 1.6)) for (let i = 0; i < 40; i++) {
      const a = hash(i) * TAU + tm * (1 + 3 * g), r = lerp(300 * Math.sqrt(hash(i + 9)), 60 + 26 * (i % 3), g);
      boilSeed('rt' + i); paint(ellPts(960 + Math.cos(a) * r, 380 + Math.sin(a) * r * .5, 5, 5, 8), { wash: '#FFE6A8', ink: null });
    }
    if (g > 0) light(960, 380, 120 + 200 * g, '#FFC766', .3 + .5 * g);
    // desk edge and the person, from behind, in the foreground
    paint(rectPts(-100, 860, W + 200, 300, 2), { wash: '#1E1A2A', ink: '#3A3550', sw: 1 });
    person(470, 1240, 720, { col: '#2C2840', skin: '#3A3350', hair: '#15131F', back: true, pose: 'stand', key: 'user', t: tm });
    camEnd();
    // the window frame flying past the lens as we come through it
    const k = seg(t, IN, IN + .18);
    if (k < 1) { const s = lerp(1, 6, easeIn(k)); boilSeed('frame'); for (const d of [-1, 1]) {
      paint(rectPts(W / 2 + d * 520 * s - 60 * s, -100, 120 * s, H + 200), { wash: '#0D0C15', ink: null });
      paint(rectPts(-100, H / 2 + d * 330 * s - 50 * s, W + 200, 100 * s), { wash: '#0D0C15', ink: null }); } }
  }

  function chatgpt(t) {                                      // 50.96–: out through the window, into the light
    const lt = t - D0, k = easeOut(seg(t, D0, D0 + 1.6)), sh = lt < .45 ? shakeXY(t, 12 * (1 - lt / .45)) : [0, 0];
    camBegin(lerp(WIN[0], 960, k) + sh[0], lerp(WIN[1], 520, k) + sh[1], lerp(9, .92, k) * (1 - .04 * seg(t, bar(21), bar(22))));
    city(t, false);
    // sparks of light rising from every lit window the wave has passed
    for (let i = 0; i < 46; i++) {
      const b = CITY[i % CITY.length], q = frac(t * .35 + hash(i + 2)), sx = b.x + b.w * hash(i + 5), sy = 900 - b.h * hash(i + 6) - q * 420;
      if (waveR(t) < Math.hypot(sx - WIN[0], sy - WIN[1]) + 200) continue;
      const r = 6 * Math.sin(q * Math.PI); if (r < 1) continue;
      boilSeed('sp' + i); paint(ellPts(sx, sy, r, r, 8), { wash: '#FFE6A8', ink: null }); light(sx, sy, 30, '#FFC766', .5);
    }
    // the creature leaps out of the window onto the roof: every light in place, eyes open
    const j = seg(t, D0 + .1, D0 + .55), roof = 900 - 420;
    const [jx, jy] = arcPt([WIN[0], WIN[1] + 40], [WIN[0] + 10, roof], 160, easeOut(j));
    if (j > 0) tokenCreature(jx, j < 1 ? jy : roof, t, { s: .42, align: 1, open: backOut(clamp((lt - .3) * 4)), dark: true, warm: true, glowK: 1, beatGlow: 1, key: 'cg' });
    // people come out onto the roofs and cheer (bar 21)
    [[2, -1], [4, 1], [6, 0], [10, 1], [12, -1]].forEach(([bi, f], i) => {
      const b = CITY[bi]; if (t < bar(21) + i * .12) return;
      person(b.x + b.w * .5, 900 - b.h, 46, { pose: 'cheer', col: ['#D97757', '#5E8FB0', '#E0A64A', '#7B9A5A', '#C46A8A'][i], key: 'roof' + i, t, phase: i * .3, flip: f < 0 });
    });
    camEnd();
    // the answer, written on a ribbon of light across the sky
    const bk = easeOut(seg(t, D0 + .25, D0 + .7));
    if (bk > 0) {
      boilSeed('banner');
      const P = [[1150, 640], [900, 470], [520, 420], [130, 440]].map(([x, y], i) => [lerp(1150, x, bk), lerp(640, y, bk) + Math.sin(t * 1.6 + i) * 10]);
      paint(ribbon(P, 30, 128 * bk), { wash: PAL.cream, fill: '#FFF1C9', fillOp: 60, bleed: .04, tex: .5, ink: PAL.ink, sw: 1.1 });
      light(600, 430, 520, '#FFE6A8', .35);
      const typeOut = (s, a, b) => s.slice(0, Math.floor(s.length * seg(t, a, b)));
      if (t < bar(21) - .1) say(typeOut(A1, D0 + .65, D0 + 2.1), 170, 440, 50, PAL.ink);
      else { say(typeOut(Q2, bar(21), bar(21) + .45), 760, 386, 30, '#6A5F6C', { w: 500 }); say(typeOut(A2, bar(21) + .55, bar(21) + 2), 170, 448, 46, PAL.ink); }
    }
    // the title
    boilSeed('ttl');
    const tk = easeOut(seg(t, D0, D0 + .25));
    paint(ribbon([[60, 150], [500 * tk + 60, 136], [900 * tk + 60, 150]], 150, 120), { wash: '#E8AA38', fill: '#FFD08A', fillOp: 60, tex: .6, ink: null });
    say('ChatGPT', 110, 150, 150, PAL.ink, { pop: lt * 4 });
    say('2022.11.30 · GPT-3.5', 120, 262, 46, PAL.cream, { w: 600, pop: (lt - .15) * 4 });
    badge('ChatGPT', 1720, 160, 100, t, bar(20, 1));
    const fl = Math.exp(-lt * 7); if (fl > .03) light(W / 2, H / 2, 2600, '#FFFFFF', 1.6 * fl);   // the flash
  }

  shots([[0, valley], [N0, blackout], [IN, room], [D0, chatgpt]]);
})();
