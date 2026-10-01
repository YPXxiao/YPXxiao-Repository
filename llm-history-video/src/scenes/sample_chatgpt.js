// sample_chatgpt.js: the first sample, bars 16–21 (0:40.8–0:56.1), one continuous take with hard cuts on the beat.
//   bars 16–18  dusk over a valley of labs. Clawd walks the road, hopping on the beat, past three little theatres
//               (Copilot, chain of thought, InstructGPT), each titled in its own world (neon, chalk, a banner). The camera
//               whips from one to the next on the downbeats and punches in on every kick. Overhead, the first stars try to
//               fall into order on each downbeat and miss, a little closer each time.
//   bar 19      2022.11.30: the bass drops out and the city goes dark, all but one window. Push in, through it: the
//               ChatGPT page as it looked at launch. Clawd types 你好，你是谁？ and slams Enter; the reply row appears with
//               only a blinking caret, and for the last half-beat everything holds.
//   bar 20      on the downbeat the lead comes in and the answer streams out, a few characters per sixteenth note, the
//               screen pulsing with each one.
//   bar 21      the screen's light floods the room; the camera rockets back out of the window, and a wave of light rolls
//               from it across a sea of city lights to the horizon; the name is written in light over the city.
//   bar 22      5 days, a million users: the camera cranes up as the lights keep spreading.
(() => {
  const GROUND = 905;
  const night = t => kf(t, [[40, .32], [46, .58], [48.4, .8]], x => x);
  const dk = (c, t, k = .6) => mix(c, '#0C0E22', night(t) * k);

  // ---------- strings ----------
  const S = {
    cop: T_('GITHUB COPILOT'), copD: T_('2021.06 · AI 开始帮人写代码'),
    cot: T_('思维链'), cotEn: T_('CHAIN-OF-THOUGHT'), cotD: T_('2022.01 · 让模型一步一步想'),
    ins: T_('InstructGPT'), insD: T_('2022.03 · RLHF：用人类反馈教它听话'), insN: T_('13 亿参数的回答，比 1750 亿的更受人喜欢'),
    date: T_('2022.11.30'), q: T_('？'), a1: T_('你好！有什么可以帮你的吗？'), q2: T_('你能做什么？'), a2: T_('写文章、写代码、翻译、解题……'),
    name: T_('ChatGPT'), sub: T_('GPT-3.5 · 2022.11.30'), tag: T_('第一次，人人都能和 AI 对话'),
  };
  ['ENTER', 'II · 规模', 'III · 涌现', 'PARAMS', '175B', '1.3B', '1', '2', '3', '2021', '2022', 'Copilot', '大模型编年史'].forEach(T_);

  // ---------- the camera: a steady drift with a surge into every downbeat ----------
  const surge = t => { let s = 0; for (let n = 15; n <= 19; n++) s += 140 * easeOut(seg(t, bar(n) - .25, bar(n) + .35)); return s; };
  const whip = t => [17, 18].reduce((s, n) => s + 520 * easeIO(seg(t, bar(n) - .3, bar(n) + .05)), 0);   // whip pans into bars 17, 18
  // words stay readable, the world keeps moving: the camera's own drift is slow (the surges and whips keep the beat),
  // and the speed is carried by things that aren't words: streaks, embers, pulses racing down the road, the lamp posts
  const camX = t => 900 + 90 * (t - 40) + surge(t) + whip(t);
  const camR = t => [17, 18].reduce((r, n) => r + .035 * Math.sin(Math.PI * seg(t, bar(n) - .3, bar(n) + .05)) * (n % 2 ? 1 : -1), 0);
  const STX = n => camX(bar(n) + 1.25) - 120;                  // each theatre sits a little left of centre mid-bar
  const ST = [16, 17, 18].map(n => ({ n, t0: bar(n), x: STX(n) }));
  const tries = [[bar(16), .42], [bar(17), .62], [bar(18), .84]];
  const tryAlign = t => tries.reduce((m, [t0, a]) => Math.max(m, t < t0 ? 0 : t < t0 + .2 ? a * easeOut(seg(t, t0, t0 + .2)) : a * (1 - ease(seg(t, t0 + .35, t0 + 1)))), 0);
  const shrink = t => 1 - .1375 * [0, 1, 2, 3].reduce((n, b) => n + backOut(clamp((t - bar(18, b)) * 5)), 0);

  // ================= bars 16–18: the valley =================
  function valley(t) {
    const k = night(t), cx = camX(t);
    MAIN = { cx, cy: 540 - 30 * Math.sin((t - 40) * .3) + 50 * ease(seg(t, bar(18) - .3, bar(18) + .4)), z: 1 + .035 * kick(t, 8), r: camR(t) };
    screen(); sky(k, t, { sun: 1450 - (cx - 900) * .04 }); orderStars(t, tryAlign(t), k);
    layer(.1, c => { hills(c - 1300, c + 1300, 700, 170, dk('#4B4A78', t, .75), 1); mist(700, 120, dk('#C98A7A', t, .9), .22); }, { blur: 5, fog: .05, fogCol: dk('#3A3060', t) });
    layer(.38, c => {
      hills(c - 1200, c + 1200, 806, 50, dk('#3A4A4A', t, .8), 2);
      for (let i = Math.floor((c - 1200) / 250); i < (c + 1200) / 250; i++) {
        const bx = i * 250 + 60 * hash(i), bh = 170 + 200 * hash(i + 11), bw = 120 + 60 * hash(i + 21);
        building(bx, 812, bw, bh, { key: 'v' + i, night: .45 + .5 * k, col: '#8A6A5A', colorK: .2, roof: hash(i + 5) > .6 ? 44 : 0, ink: '#0E0C16',
          lit: j => hash(j * 7.1 + i) < (k - .2) * 1.2 ? 1 : 0, spill: true });
      }
      mist(800, 90, dk('#9A7A90', t, .9), .16);
    }, { blur: 1.6, fog: .04, fogCol: dk('#2A2650', t) });
    layer(1, c => {
      hills(c - 1100, c + 1100, GROUND + 4, 14, dk('#6E7A48', t, .7), 3, { rim: rgba('#FFD9A0', .35 * (1 - k)) });
      X.fillStyle = dk('#C9B088', t, .65); X.fillRect(c - 1100, GROUND + 18, 2200, 74);                        // the road
      ink([[c - 1100, GROUND + 18], [c + 1100, GROUND + 18]], 2, '#120F18', 'road', { taper: false });
      ink([[c - 1100, GROUND + 54], [c + 1100, GROUND + 54]], 3, '#F2B655', 'thread', { taper: false, emit: '#F2B655' });  // the time-thread
      for (let i = 0; i < 9; i++) light(c - 1100 + frac(i / 9 + t * .06) * 2200, GROUND + 54, 50, P.amber, .5);
      { const kt = lastHit(ONSETS.kick, t), a = t - kt; if (a < .6) {               // a pulse of light racing down the thread on each kick
        const px = c - 900 + 3600 * easeOut(a / .6); ink([[px - 260, GROUND + 54], [px, GROUND + 54]], 7, rgba('#FFE6A0', 1 - a / .6), 'pulse', { taper: true, emit: '#FFD890' }); light(px, GROUND + 54, 140, '#FFD890', 1 - a / .6); } }
      for (const [y, x] of [['2021', ST[0].x - 520], ['2022', ST[1].x - 440]]) {
        shape(rrect(x - 52, GROUND + 6, 104, 48, 16), 'stone' + y, { sharp: true, fill: dk('#A79E92', t, .6), ink: '#120F18', lw: 1.4 });
        text(y, x, GROUND + 41, { font: 'mono', w: 500, size: 26, col: '#120F18', align: 'center' });
      }
      copilot(t, ST[0]); cot(t, ST[1]); rlhf(t, ST[2]);
      guide(t, cx);
    });
    layer(1.7, c => {                                          // lamp posts sweeping past close to the lens
      for (let i = Math.floor((c - 1600) / 1500); i < (c + 1600) / 1500; i++) {
        const x = i * 1500 + 500;
        ink([[x, 1200], [x, 300], [x + 70, 270]], 22, '#07060C', 'post' + i, { taper: false });
        shape(ell(x + 84, 282, 30, 20, 16), 'lamp' + i, { fill: k > .45 ? '#FFE0A0' : '#4A4640', ink: '#07060C', lw: 2, emit: k > .45 ? '#FFC46B' : null });
        if (k > .45) { light(x + 84, 282, 360, P.amber, .7 * seg(k, .45, .6)); beam(x + 84, 290, Math.PI / 2, .5, 900, P.amber, .5 * seg(k, .45, .6)); }
      }
    }, { blur: 9 });
    screen();
    for (let i = 0; i < 46; i++) {                               // embers on the wind, always on the move
      const sp = 260 + 520 * hash(i + 3), x = W + 60 - frac(hash(i) + t * sp / (W + 120)) * (W + 120), y = 200 + 680 * hash(i + 7) + Math.sin(t * 2 + i) * 18;
      const r = 1.2 + 2.2 * hash(i + 9); X.fillStyle = rgba('#FFD9A0', .55 + .4 * hash(i + 1)); X.fillRect(x, y, r * (3 + sp / 160), r);
      if (r > 2.4) light(x, y, 18, '#FFC46B', .5);
    }
    for (const n of [16, 17, 18, 19]) {                          // speed streaks across the frame on each whip / surge
      const q = seg(t, bar(n) - .3, bar(n) + .12), k = Math.sin(Math.PI * q) * (n === 17 || n === 18 ? 1 : .5); if (k <= .02) continue;
      for (let i = 0; i < 38; i++) {
        const y = 60 + (H - 120) * hash(i * 3.3 + n), len = 300 + 900 * hash(i + 5), x = lerp(W + 200, -len - 200, frac(q * (1.4 + hash(i)) + hash(i + 9)));
        const g = X.createLinearGradient(x, 0, x + len, 0); g.addColorStop(0, rgba('#FFF1D0', 0)); g.addColorStop(.7, rgba('#FFF1D0', .55 * k)); g.addColorStop(1, rgba('#FFF1D0', 0));
        X.fillStyle = g; X.fillRect(x, y, len, 1.5 + 2.5 * hash(i + 2));
      }
    }
    hud(t, { date: t < bar(17) - .2 ? '2021.06' : t < bar(18) - .2 ? '2022.01' : '2022.03', chapter: 'II · 规模', year: kf(t, [[bar(16), 2021.45], [bar(17), 2022.05], [bar(18), 2022.2], [bar(19), 2022.6]], easeIO),
      metricLabel: 'PARAMS', metric: t < bar(18, 2) ? '175B' : '1.3B' });
    post(t, { bloom: 1, ca: 0 });
  }

  // Copilot: three programmers under a neon sign, code drifting up from the screens like fireflies. A grey ghost line
  // writes itself in the panel above the middle desk; on beat 3 it turns gold (accepted) and its programmer throws both
  // arms up. The neon flickers on with the station's downbeat; the logo seal stamps on beat 2.
  function copilot(t, st) {
    if (t < st.t0 - 3 || t > st.t0 + 6) return;
    const b = k => bar(16, k), acc = b(2.5);
    neon(st.x - 330, GROUND - 640, [[S.cop, 56, '#FFE2A6', 'en', 76], [S.copD, 28, '#FFC46B', 'cn', 126]], t, { w: 660, h: 156, on: t > b(0) - .05 ? 1 : 0, flick: b(0) - .05 });
    seal('Copilot', st.x + 360, GROUND - 600, 58, t, b(1));
    [-300, -40, 220].forEach((dx, i) => {
      const x = st.x + dx;
      desk(x + 46, GROUND + 14, 1.15, { screen: i === 1 && t > acc ? '#FFD890' : '#9FC4E8', glow: .55 });
      person(x - 20, GROUND + 14, 124, { pose: i === 1 && t > acc ? 'cheer' : 'type', col: ['#4F7EA0', '#C9674A', '#6E8C52'][i], key: 'dev' + i, rim: '#9FC4E8' });
      for (let j = 0; j < 6; j++) {
        const q = frac(t * .5 + hash(j + i * 5)), fx = x + 40 + (hash(j + i * 9) - .5) * 80 + Math.sin(q * 6 + j) * 14, fy = GROUND - 130 - q * 300;
        const col = [P.amber, '#8FD6C8', '#F2A0B4', '#9FC4E8'][(i + j) % 4];
        ink([[fx, fy], [fx + 22 + 16 * hash(j), fy]], 3 * (1 - q * .6), col, 'ff' + i + j, { taper: false, emit: col });
      }
    });
    const px = st.x - 150, py = GROUND - 430, g = seg(t, b(.5), b(1.8));
    shape(rrect(px, py, 400, 150, 14), 'panel', { sharp: true, fill: '#141826', ink: '#05040A', lw: 2, emit: '#2A3550', emitA: .5 });
    ink([[px + 28, py + 38], [px + 240, py + 38]], 4, '#8FD6C8', 'cl1', { taper: false, emit: '#8FD6C8' });
    ink([[px + 56, py + 74], [px + 290, py + 74]], 4, '#9FC4E8', 'cl2', { taper: false, emit: '#9FC4E8' });
    if (g > 0) ink([[px + 56, py + 110], [px + 56 + 300 * g, py + 110]], 4, t > acc ? '#FFD890' : '#5E5A70', 'ghost', { taper: false, emit: t > acc ? '#FFD890' : null });
    if (t > acc) light(px + 210, py + 110, 320, '#FFC46B', 1.2 * Math.exp(-(t - acc) * 3));
  }

  // Chain of thought: a teacher at a big chalkboard titled in chalk; one chalk step per beat climbing to a star.
  function cot(t, st) {
    if (t < st.t0 - 3 || t > st.t0 + 6) return;
    const b = k => bar(17, k), bx = st.x - 300, by = GROUND - 520, bw = 640, bh = 380;
    ink([[bx + 70, by + bh], [bx + 30, GROUND + 14]], 9, '#3A2618', 'easL'); ink([[bx + bw - 70, by + bh], [bx + bw - 30, GROUND + 14]], 9, '#3A2618', 'easR');
    shape(rect(bx - 16, by - 16, bw + 32, bh + 32), 'frame', { sharp: true, fill: '#6B4630', ink: '#120F18', lw: 2 });
    shape(rect(bx, by, bw, bh), 'slate', { sharp: true, fill: '#1F3529', edge: 1.5, edgeW: 30 });
    light(bx + bw / 2, by - 60, 520, '#FFE6B0', .35);                                             // a lamp over the board
    const chalk = '#E9E6D6', ca = easeOut(seg(t, b(0) - .1, b(.3)));
    text(S.cot, bx + 40, by + 70, { font: 'cn', w: 900, size: 54, col: chalk, alpha: ca });
    text(S.cotEn, bx + 220, by + 66, { font: 'en', w: 700, size: 24, col: chalk, alpha: ca * .8, track: 3 });
    text(S.cotD, bx + 42, by + 112, { font: 'cn', w: 500, size: 26, col: chalk, alpha: easeOut(seg(t, b(.3), b(.6))) * .85 });
    for (let i = 0; i < 4; i++) {
      if (t < b(i)) continue;
      const sx = bx + 70 + i * 130, sy = by + bh - 50 - i * 52;
      if (i < 3) { ink([[sx, sy], [sx + 112, sy], [sx + 112, sy - 52]], 4, chalk, 'step' + i, { taper: false }); text(String(i + 1), sx + 46, sy - 16, { font: 'en', w: 700, size: 36, col: chalk, align: 'center', alpha: seg(t, b(i), b(i) + .15) }); }
      else { const k = backOut(seg(t, b(3), b(3.3))); shape(star(sx + 40, sy - 20, 40 * k), 'star', { fill: '#FFE07A', ink: '#120F18', lw: 1.5, emit: '#FFD060' }); light(sx + 40, sy - 20, 240 * k, P.amber, .8); }
    }
    person(bx - 80, GROUND + 14, 136, { pose: 'point', col: '#5E4E8A', key: 'teacher', rim: '#FFE6B0' });
    person(bx + bw + 50, GROUND + 14, 92, { pose: t > b(3) ? 'cheer' : 'stand', col: '#D8994A', key: 'kid', flip: true });
  }

  // InstructGPT: a crowd under a banner raising ✓ / ✗ cards, one round per beat; Clawd holds the biggest ✓.
  function rlhf(t, st) {
    if (t < st.t0 - 3 || t > st.t0 + 6) return;
    const b = k => bar(18, k), beat = Math.floor(clamp((t - b(0)) / BEAT, -1, 3.99));
    // the banner unfurls between two poles on the downbeat
    const u = easeOut(seg(t, b(0) - .15, b(0) + .3)), bl = st.x - 380, br = st.x + 380, by = GROUND - 560;
    ink([[bl, GROUND + 14], [bl, by - 30]], 7, '#3A2618', 'poleL'); ink([[br, GROUND + 14], [br, by - 30]], 7, '#3A2618', 'poleR');
    if (u > .02) {
      const w = (br - bl) * u, sag = Math.sin(t * 2) * 6;
      shape([[bl, by], [bl + w * .5, by + 10 + sag], [bl + w, by], [bl + w, by + 150], [bl + w * .5, by + 160 + sag], [bl, by + 150]], 'banner', { sharp: true, fill: '#E9DCC0', ink: '#120F18', lw: 2, edge: 1.2, edgeW: 16 });
      if (u > .95) { text(S.ins, st.x, by + 70, { font: 'serif', w: 700, size: 62, col: '#1B1622', align: 'center' }); text(S.insD, st.x, by + 120, { font: 'cn', w: 700, size: 28, col: P.clayDk, align: 'center' }); }
    }
    text(S.insN, st.x, by - 60, { font: 'cn', w: 500, size: 30, col: P.cream, align: 'center', alpha: easeOut(seg(t, b(2), b(2.4))), glow: .3 });
    light(st.x, by + 60, 600, '#FFD9A0', .35);
    const card = good => s => {
      shape(rrect(-24 * s, -64 * s, 48 * s, 48 * s, 6 * s), 'card' + good + s, { fill: P.cream, ink: '#120F18', lw: 1.4 });
      if (good) ink([[-13 * s, -40 * s], [-3 * s, -29 * s], [14 * s, -53 * s]], 5 * s, '#4E8A3E', 'ck' + s, { taper: false });
      else { ink([[-12 * s, -52 * s], [12 * s, -28 * s]], 5 * s, '#B0382E', 'x1' + s, { taper: false }); ink([[12 * s, -52 * s], [-12 * s, -28 * s]], 5 * s, '#B0382E', 'x2' + s, { taper: false }); }
    };
    ['#4F7EA0', '#D8994A', '#6E8C52', '#B8607A', '#5E4E8A', '#3E8E8A'].forEach((c, i) => {
      const up = t > b(0) - .2 && (i + beat) % 2 === 0, good = i !== 3 || beat < 2;
      person(st.x - 300 + i * 115 + (i % 2) * 20, GROUND + 14 + (i % 2) * 12, 112 - (i % 3) * 8, { pose: up ? 'hold' : 'stand', col: c, key: 'crowd' + i, prop: up ? card(good) : null, flip: i > 2, rim: '#FFD9A0' });
    });
  }

  // Clawd walks the road with the camera, hopping on the beat; it jumps at the Copilot accept and the chain-of-thought
  // star, and in bar 18 it steps into the crowd and raises the biggest ✓.
  function guide(t, cx) {
    const atCrowd = ease(seg(t, bar(18) - .25, bar(18) + .1)), walkX = cx - 360, crowdX = ST[2].x + 470;
    const x = lerp(walkX, crowdX, atCrowd), hop = [bar(16, 2.5), bar(17, 3)].reduce((h, t0) => Math.max(h, t > t0 && t < t0 + .45 ? Math.sin(Math.PI * (t - t0) / .45) * 70 : 0), 0);
    const beat = Math.floor(clamp((t - bar(18)) / BEAT, -1, 3.99)), up = t > bar(18) && beat % 2 === 1;
    const prop = up ? u2 => { shape(rrect(-1.6 * u2, -3.6 * u2, 3.4 * u2, 3.4 * u2, .5 * u2), 'cbig', { fill: P.cream, ink: '#120F18', lw: 1.6, sharp: true }); ink([[-.8 * u2, -2 * u2], [0, -1.2 * u2], [1.2 * u2, -2.9 * u2]], .55 * u2, '#4E8A3E', 'cbck', { taper: false }); } : null;
    clawd(x, GROUND + 16 - hop, 15, { arm: up ? 1 : hop > 0 ? .8 : .1, rim: '#FFD9A0', prop, bounce: 1.6 });
  }
  // the first stars: scattered, but on each downbeat they reach for a perfect grid and fall back
  const SG = Array.from({ length: 66 }, (_, i) => ({ p: [hash(i * 1.7) * W, 40 + hash(i * 2.9 + 1) * 420], q: [300 + (i % 11) * 132, 90 + Math.floor(i / 11) * 62] }));
  function orderStars(t, al, k) {
    const pts = SG.map((s, i) => { const kk = clamp(al * (1.1 - .25 * hash(i + 4))); return [lerp(s.p[0], s.q[0], kk) + Math.sin(t * .4 + i) * 4, lerp(s.p[1], s.q[1], kk)]; });
    if (al > .5) { X.save(); X.globalCompositeOperation = 'lighter'; X.strokeStyle = rgba('#FFE6B0', .35 * seg(al, .5, 1)); X.lineWidth = 1; X.beginPath();
      pts.forEach((p, i) => { if (i % 11 < 10) { X.moveTo(...p); X.lineTo(...pts[i + 1]); } if (i + 11 < pts.length) { X.moveTo(...p); X.lineTo(...pts[i + 11]); } }); X.stroke(); X.restore(); }
    pts.forEach(([x, y], i) => { const r = 1.6 + 1.8 * hash(i + 8) + 2.5 * al; light(x, y, r * 7, '#FFE6B0', (.25 + .5 * al) * seg(k, .2, .6)); X.fillStyle = rgba('#FFF6E2', .5 + .5 * al); X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill(); });
  }

  // ================= bars 19–22: the city and the page =================
  const N0 = bar(19), IN = bar(19, 1), ENTER = bar(19, 2), FREEZE = bar(19, 3.5), D0 = bar(20), OUT = bar(21), REV = bar(21) + .25, B22 = bar(22);
  TOWERS.forEach(b => { b.h *= .62; }); TOWERS[13] = { x: 1080, w: 180, h: 400, top: 'flat' };
  const GY = 1010, WIN = [1170, GY - 300];
  const Q = T_('你好，你是谁？'), ANS = T_('你好！我是 ChatGPT，一个由 OpenAI 训练的大型语言模型。我可以回答问题、写文章、写代码、翻译，也可以陪你聊天。有什么可以帮你的吗？');
  const USERS = T_('5 天 · 100 万用户'), USERS2 = T_('当时史上增长最快的消费级应用');
  ['New chat', 'ChatGPT', 'Examples', 'Capabilities', 'Limitations', 'Regenerate response', 'Free Research Preview.'].forEach(T_);
  const FIELD_CAM = t => ({ x: 0, h: lerp(160, 700, easeIO(seg(t, B22 - .2, B22 + 2.4))), z: -300 + 400 * seg(t, REV, B22 + 2.5), f: 1000, hy: lerp(600, 380, easeIO(seg(t, B22 - .2, B22 + 2.4))) });

  // the city: a sea of lights to the horizon and the near skyline. R / Rs: how far the wave has rolled (ground / skyline)
  function cityLights(t, R, Rs) {
    screen(); sky(1, t);
    camera(MAIN.cx, MAIN.cy, MAIN.z, MAIN.r);
    const asleep = (x, z) => hash(x * .013 + z * .007) < .03 ? .18 : 0;
    lightField(t, FIELD_CAM(t), (x, z) => Math.max(asleep(x, z), clamp((R - Math.hypot(x - 300, z - 200)) / 700)));
    skyline(GY, t, (x, y) => clamp((Rs - Math.hypot(x - WIN[0], y - WIN[1])) / 140));
    X.fillStyle = '#FFE9B0'; X.fillRect(WIN[0] - 22, WIN[1] - 16, 44, 32); EM.fillStyle = '#FFC46B'; EM.fillRect(WIN[0] - 22, WIN[1] - 16, 44, 32);
    X.fillStyle = '#070812'; X.fillRect(WIN[0] - 1.5, WIN[1] - 16, 3, 32); X.fillRect(WIN[0] - 22, WIN[1] - 1.5, 44, 3);
    light(WIN[0], WIN[1], 160, P.amber, 1); beam(WIN[0], WIN[1] + 16, Math.PI / 2, .6, 300, P.amber, .45);
  }

  function blackout(t) {                                       // 48.42–49.06: dark, then the push into the window
    const k = easeIn(seg(t, N0 + .08, IN)), m = ease(seg(t, N0, IN));
    MAIN = { cx: lerp(960, WIN[0], m), cy: lerp(540, WIN[1], m), z: lerp(1, 18, k), r: 0 };
    cityLights(t, 0, 0);
    screen(); text(S.date, W / 2, 230, { font: 'en', w: 700, size: 118, col: P.cream, align: 'center', track: 12, alpha: easeOut(seg(t, N0, N0 + .2)), glow: .5, blur: (1 - seg(t, N0, N0 + .18)) * 14 });
    hud(t, { date: '2022.11.30', chapter: 'III · 涌现', year: 2022.91, alpha: 1 - k });
    post(t, { bloom: 1.2 });
  }

  // ---------- the page ----------
  const CH = 4, STEP = BEAT / 4, NCH = Math.ceil([...ANS].length / CH);      // the answer: 4 characters per sixteenth
  const chunksAt = t => t < D0 ? 0 : Math.min(NCH, 1 + Math.floor((t - D0) / STEP));
  function uiState(t) {
    if (t < ENTER) return { mode: 'welcome', input: typed(Q, t, IN + .1, ENTER - .12), caret: frac(bpOf(t) * 2) < .55 };
    const n = chunksAt(t), ans = [...ANS].slice(0, n * CH).join(''), lastT = D0 + (n - 1) * STEP;
    return { mode: 'chat', q: Q, answer: ans, waiting: t < D0, streaming: t >= D0 && n < NCH, caret: t > FREEZE && t < D0 ? true : frac(bpOf(t) * 2) < .55,
      fresh: n ? Math.exp(-(t - lastT) * 10) : 0, regen: seg(t, D0 + NCH * STEP, D0 + NCH * STEP + .3) };
  }
  function room(t) {                                           // 49.06–53.76
    const hitK = t > D0 ? kick(t, 7) : 0, enterK = t > ENTER ? Math.exp(-(t - ENTER) * 8) : 0;
    const flood = easeIn(seg(t, OUT - .05, REV));
    // wide on the welcome page and the Enter key; after Enter the camera glides in onto the conversation
    const gl = easeIO(seg(t, ENTER + .05, D0 - .1)), [fx, fy] = [290 + 930 * .8375, 105 + 150 * .8375];
    MAIN = { cx: lerp(960, fx, gl), cy: lerp(540, fy, gl), z: (lerp(1.02, 2.4, gl) + .12 * seg(t, D0, OUT) + .05 * hitK + .03 * enterK) * (1 + 1.5 * flood), r: lerp(0, -.012, gl) };
    camera(MAIN.cx, MAIN.cy, MAIN.z);
    X.fillStyle = '#0B0A13'; X.fillRect(-300, -300, W + 600, H + 600);
    const st = uiState(t), pulse16 = st.fresh || 0;
    light(960, 1150, 1300, '#DDE6FF', .25 + .2 * pulse16 + .4 * enterK);
    // the monitor and the page on it
    shape(rrect(250, 70, 1420, 905, 22), 'mon', { fill: '#121320', ink: '#2A2A3E', lw: 3, sharp: true });
    const ui = chatUI(st), sx = 290, sy = 105, sw = 1340, sh = 838;
    X.save(); X.globalAlpha = 1; X.drawImage(ui, sx, sy, sw, sh); X.restore();
    EM.save(); EM.globalAlpha = .025 + .05 * pulse16; EM.drawImage(ui, sx, sy, sw, sh); EM.restore();
    // the screen's own sheen and the light coming off the new words
    const g = X.createLinearGradient(sx, sy, sx + sw, sy + sh); g.addColorStop(0, 'rgba(255,255,255,.07)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(120,140,255,.05)');
    X.fillStyle = g; X.fillRect(sx, sy, sw, sh);
    if (t > D0) for (let i = 0; i < 26; i++) {                 // sparks leaping off the text on the kicks
      const q = frac((t - D0) * .9 + hash(i)), px = sx + sw * (.42 + .4 * hash(i + 3)), py = sy + sh * (.17 + .12 * hash(i + 5)) - q * 260 * (1 + hash(i + 8));
      light(px + Math.sin(q * 7 + i) * 30, py, 10 + 14 * (1 - q), '#9FFFE0', (1 - q) * (.4 + .6 * hitK));
    }
    ink([[960, 975], [960, 1080]], 40, '#141320', 'stand', { taper: false });
    // Clawd on the desk, lit by the screen, slamming Enter
    shape([[0, 1010], [W, 1010], [W + 200, 1300], [-200, 1300]], 'desk', { fill: '#141221', ink: null, edge: 0, sharp: true });
    const press = t > ENTER - .03 ? Math.exp(-(t - ENTER) * 9) : 0;
    shape(rrect(1450, 1020 + 8 * press, 170, 56, 8), 'enter', { fill: t > ENTER && t < ENTER + .4 ? '#FFE3A0' : '#2E2C40', ink: '#05040A', lw: 2, sharp: true, emit: t > ENTER && t < ENTER + .4 ? '#FFC46B' : null });
    clawd(1640, 1062, 20, { look: -1, rim: '#C8D6FF', bounce: t > D0 ? 1.4 : 0, arm: t < ENTER - .22 ? 1 : t < ENTER + .3 ? lerp(1, -.25, easeIn(seg(t, ENTER - .22, ENTER))) : .2 + .8 * hitK });
    light(1640, 980, 300, '#C8D6FF', .35);
    const kf2 = seg(t, IN, IN + .2);                           // the window frame rushing past the lens
    if (kf2 < 1) { const s2 = lerp(1, 7, easeIn(kf2)); X.fillStyle = '#05050A'; for (const d of [-1, 1]) { X.fillRect(W / 2 + d * 560 * s2 - 70 * s2, -200, 140 * s2, H + 400); X.fillRect(-200, H / 2 + d * 360 * s2 - 60 * s2, W + 400, 120 * s2); } }
    screen();
    if (flood > 0) { X.fillStyle = `rgba(255,248,232,${flood})`; X.fillRect(0, 0, W, H); }
    // the date stays up over the page on a dark plate, then settles into the HUD's date slot
    const dk = easeIO(seg(t, IN + .4, IN + .95));
    if (dk < 1) {
      const sz = lerp(118, 30, dk), cx2 = lerp(W / 2, 96, dk), cy2 = lerp(230, H - 58, dk), al = dk < .5 ? 'center' : 'left';
      const o = { font: dk < .5 ? 'en' : 'mono', w: dk < .5 ? 700 : 500, size: sz, track: lerp(12, 3, dk) }, tw = measure(S.date, o);
      const px = al === 'center' ? cx2 - tw / 2 : cx2;
      X.save(); X.fillStyle = `rgba(11,10,19,${.82 * (1 - dk)})`; X.beginPath(); X.roundRect(px - sz * .45, cy2 - sz * .92, tw + sz * .9, sz * 1.22, sz * .25); X.fill(); X.restore();
      text(S.date, cx2, cy2, { ...o, col: P.cream, align: al, glow: .5 * (1 - dk) });
    }
    hud(t, { date: dk >= 1 ? '2022.11.30' : '', chapter: 'III · 涌现', year: 2022.91, alpha: seg(t, IN + .2, IN + .6) * .8 * (1 - flood) });
    post(t, { bloom: .55, vignette: lerp(1, .45, gl), flash: .35 * enterK + (t > D0 ? .35 * Math.exp(-(t - D0) * 6) : 0) + .12 * pulse16, ca: t > D0 && t < D0 + .25 ? 10 * (1 - (t - D0) / .25) : 0 });
  }

  // ---------- out over the city ----------
  function reveal(t) {                                         // 53.76–
    const lt = t - REV, k = expoOut(seg(t, REV, REV + 1.5));
    const [sx, sy] = lt < .4 ? shake(t, 12 * (1 - lt / .4)) : [0, 0];
    MAIN = { cx: lerp(WIN[0], 960, k) + sx, cy: lerp(WIN[1], 540, k) + sy - 330 * easeIO(seg(t, B22 - .2, B22 + 2.4)), z: lerp(16, .95, k) * (1 + .02 * kick(t)), r: 0 };
    const R = 13000 * expoOut(seg(t, REV, REV + 4.2)), Rs = 2600 * expoOut(seg(t, REV, REV + 1.6));
    cityLights(t, R, Rs);
    camera(MAIN.cx, MAIN.cy, MAIN.z); burst(WIN[0], WIN[1], t, REV, { life: 2.6 });
    screen();
    const from = (() => { camera(MAIN.cx, MAIN.cy, MAIN.z); const p = toScreen(...WIN); screen(); return p; })();
    lightType(S.name, W / 2, 250, t, REV, { from, size: 200, land: 1.2 });
    text(S.sub, W / 2, 352, { font: 'mono', w: 500, size: 26, col: P.cream, align: 'center', track: 8, alpha: seg(t, REV + 1.2, REV + 1.5) });
    const swap = seg(t, B22 - .15, B22 + .15);
    text(S.tag, W / 2, 420, { font: 'cn', w: 700, size: 40, col: '#FFE6B0', align: 'center', alpha: seg(t, REV + 1.5, REV + 1.8) * (1 - swap), glow: .3 });
    if (swap > 0) {
      const u = expoOut(seg(t, B22, B22 + .4));
      text(USERS, W / 2, 440 + (1 - u) * 20, { font: 'cn', w: 900, size: 72, col: '#FFFFFF', align: 'center', alpha: u, glow: .5, blur: (1 - u) * 10 });
      text(USERS2, W / 2, 500, { font: 'cn', w: 500, size: 30, col: '#E9DFCC', align: 'center', alpha: seg(t, bar(22, 1), bar(22, 1.4)) });
    }
    seal('ChatGPT', 1720, 170, 80, t, REV + 1.4, drawOpenAI);
    hud(t, { date: t < B22 ? '2022.11.30' : '2022.12.05', chapter: 'III · 涌现', year: kf(t, [[REV, 2022.91], [B22 + 2, 2022.93]]), alpha: seg(t, REV + .8, REV + 1.4) });
    post(t, { bloom: 1, flash: 1.2 * Math.exp(-lt * 6), ca: lt < .3 ? 14 * (1 - lt / .3) : 0 });
  }

  MBLUR = t => (t > N0 + .3 && t < IN + .15) || (t > OUT - .05 && t < REV + .6) || [17, 18].some(n => t > bar(n) - .3 && t < bar(n) + .05) ? 5 : 1;
  scenes([[0, valley], [N0, blackout], [IN, room], [REV, reveal]]);
})();
