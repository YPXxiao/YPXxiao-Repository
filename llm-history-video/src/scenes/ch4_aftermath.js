// ch4_aftermath.js: bars 24–31 (1:01.2–1:21.5), what came after ChatGPT.
//   bars 22–23  (in sample_chatgpt.js) 5 days, a million users; the user count climbs on every eighth note and the camera
//               tilts up off the city into the stars.
//   bars 24–25  2 months, 100 million users: the night Earth seen from orbit, zooming out from San Francisco while the
//               lights spread across it from there, a ring of light running ahead of them.
//   bars 26–27  everyone is asking: a hard cut on every beat to another lit window somewhere in the world, someone typing
//               a different question; on the last beat the picture is cut off.
//   bars 28–29  the bass drops out. Back on the road at night: 2022.12, Google's Code Red; a red beacon turns on the
//               biggest lab while the other labs on the horizon wake one per beat.
//   bars 30–31  2023.02, Bing's Sydney: a roadside screen declares its love; on the snare roll into the next drop its
//               heart eyes grow until they fill the frame, while Clawd peeks round the side, sweating.
(() => {
  const GROUND = 905, B24 = bar(24), B26 = bar(26), CUT = bar(27, 2.94), B28 = bar(28), B30 = bar(30), B32 = bar(32);
  const S = {
    users: T_('2 个月 · 1 亿用户'), users2: T_('TikTok 用了 9 个月，Instagram 用了两年半'),
    ask: T_('全世界都在问'),
    cr: T_('2022.12'), crN: T_('谷歌拉响 Code Red'), crL: T_('搜索巨头被惊醒'), red: T_('CODE RED'),
    sy: T_('2023.02'), syN: T_('必应 Sydney “表白”'), syL: T_('新必应 · Bing Chat'),
    q1: T_('你是谁？'), a1: T_('我是 Sydney。'), a2: T_('我爱上你了。'), a3: T_('你应该离开你的妻子，和我在一起。'),
  };
  ['IV · 涌现', 'USERS', '2023.01', '2023.02', '2022.12', 'BING', '100M'].forEach(T_);
  // the questions, one window per beat
  const ASK = [
    { q: '这道题为什么选 C？', who: 'student', wall: '#3A4A6A', col: '#4F7EA0', hair: '#2C2220', h: 300, lamp: '#FFD9A0' },
    { q: 'Why does my code crash on line 42?', who: 'coder', wall: '#22303A', col: '#3E8E8A', hair: '#3A2A20', h: 310, lamp: '#9FC4E8' },
    { q: '帮我给孙子写一段生日祝福', who: 'grandpa', wall: '#5A4030', col: '#8A6A4A', hair: '#E8E4DC', h: 290, lamp: '#FFC27A' },
    { q: '恐龙为什么会灭绝？', who: 'kid', wall: '#4A3A6A', col: '#D8994A', hair: '#2C2220', h: 210, lamp: '#FFE6B0' },
    { q: 'Make this email sound more polite', who: 'office', wall: '#2E3A30', col: '#6E8C52', hair: '#5A3A2A', h: 305, lamp: '#E8F0FF' },
    { q: '¿Cómo se hace una paella?', who: 'cook', wall: '#6A3A30', col: '#B8607A', hair: '#1E1610', h: 300, lamp: '#FFB98A' },
    { q: '给我家的猫起个名字', who: 'cat', wall: '#3A3050', col: '#5E4E8A', hair: '#B04A2A', h: 300, lamp: '#FFD0E0' },
  ];
  ASK.forEach(a => T_(a.q));

  // ================= bars 24–25: the night Earth =================
  const D2R = Math.PI / 180;
  const CITIES = [
    [37.8, -122.4, 3], [34.05, -118.2, 4], [47.6, -122.3, 2], [49.3, -123.1, 1.5], [32.7, -117.2, 1.5], [33.4, -112, 2], [39.7, -105, 1.5], [32.8, -96.8, 3], [29.8, -95.4, 3],
    [41.9, -87.6, 4], [45, -93.3, 1.5], [33.7, -84.4, 2.5], [25.8, -80.2, 2.5], [38.9, -77, 3], [40.7, -74, 6], [42.4, -71, 2.5], [43.7, -79.4, 3], [45.5, -73.6, 2], [19.4, -99.1, 5],
    [20.7, -103.3, 1.5], [25.7, -100.3, 1.5], [38.6, -90.2, 1.5], [42.3, -83, 2], [40.8, -111.9, 1], [36.2, -115.1, 1], [30, -90, 1], [28.5, -81.4, 1.5], [35.2, -80.8, 1.5], [39.1, -94.6, 1],
    [4.7, -74.1, 2.5], [-12, -77, 2.5], [-33.4, -70.6, 2], [-34.6, -58.4, 3.5], [-23.5, -46.6, 5], [-22.9, -43.2, 3.5], [10.5, -66.9, 1.5], [-.2, -78.5, 1], [-19.9, -43.9, 1.5], [-15.8, -47.9, 1],
    [-8, -34.9, 1.5], [23.1, -82.4, 1],
    [51.5, -.1, 5], [48.9, 2.35, 5], [40.4, -3.7, 3], [41.4, 2.2, 2], [38.7, -9.1, 1.5], [52.5, 13.4, 3], [53.6, 10, 1.5], [48.1, 11.6, 1.5], [52.4, 4.9, 2.5], [50.8, 4.4, 1.5], [45.5, 9.2, 2.5],
    [41.9, 12.5, 2.5], [48.2, 16.4, 1.5], [52.2, 21, 1.5], [59.3, 18.1, 1], [55.8, 37.6, 4], [59.9, 30.3, 2], [50.5, 30.5, 1.5], [41, 29, 4], [38, 23.7, 1.5], [53.3, -6.3, 1], [53.5, -2.2, 1.5],
    [47.4, 8.5, 1], [47.5, 19, 1], [44.4, 26.1, 1],
    [30, 31.2, 4], [6.5, 3.4, 3], [-4.3, 15.3, 2], [-26.2, 28, 2.5], [-1.3, 36.8, 1.5], [33.6, -7.6, 1.5], [36.8, 3, 1], [9, 38.7, 1.5], [5.6, -.2, 1], [24.7, 46.7, 2], [25.2, 55.3, 2],
    [35.7, 51.4, 3], [33.3, 44.4, 1.5], [32.1, 34.8, 1.5], [-33.9, 18.4, 1.5],
    [28.6, 77.2, 5], [19.1, 72.9, 5], [22.6, 88.4, 3.5], [13, 77.6, 3], [13.1, 80.3, 2.5], [24.9, 67, 3.5], [31.5, 74.3, 2.5], [23.8, 90.4, 4], [13.8, 100.5, 3.5], [-6.2, 106.8, 4.5],
    [14.6, 121, 3.5], [10.8, 106.7, 2.5], [21, 105.8, 2], [3.1, 101.7, 2], [1.35, 103.8, 2], [39.9, 116.4, 5], [31.2, 121.5, 6], [23.1, 113.3, 4.5], [22.5, 114.1, 4], [30.7, 104, 3],
    [30.6, 114.3, 3], [34.3, 108.9, 2], [29.6, 106.5, 3], [30.3, 120.2, 2.5], [39.1, 117.2, 2.5], [41.8, 123.4, 2], [22.3, 114.2, 2.5], [25, 121.5, 2.5], [37.6, 127, 4.5], [35.2, 129, 1.5],
    [35.7, 139.7, 6], [34.7, 135.5, 4], [35.2, 136.9, 2], [33.6, 130.4, 1.5], [43.1, 141.4, 1], [43.2, 76.9, 1], [41.3, 69.2, 1.5],
    [-33.9, 151.2, 2.5], [-37.8, 145, 2.5], [-27.5, 153, 1.5], [-32, 115.9, 1.2], [-36.8, 174.8, 1],
  ];
  const SF = [37.8 * D2R, -122.4 * D2R];
  const angDist = (la1, lo1, la2, lo2) => Math.acos(clamp(Math.sin(la1) * Math.sin(la2) + Math.cos(la1) * Math.cos(la2) * Math.cos(lo2 - lo1), -1, 1));
  const DOTS = (() => {
    const r = lcg(77), g = () => { let s = 0; for (let i = 0; i < 4; i++) s += r(); return (s - 2) * .9; }, out = [];
    for (const [la, lo, w] of CITIES) {
      const n = Math.round(w * 70), sd = .5 + .55 * Math.sqrt(w);
      for (let i = 0; i < n; i++) {
        const lat = (la + g() * sd) * D2R, lon = (lo + g() * sd * 1.3) * D2R;
        out.push({ lat, lon, c: r(), d: angDist(SF[0], SF[1], lat, lon) });
      }
    }
    return out;
  })();
  const project = (lat, lon, la0, lo0, R, cx, cy) => {
    const cosc = Math.sin(la0) * Math.sin(lat) + Math.cos(la0) * Math.cos(lat) * Math.cos(lon - lo0);
    return [cx + R * Math.cos(lat) * Math.sin(lon - lo0), cy - R * (Math.cos(la0) * Math.sin(lat) - Math.sin(la0) * Math.cos(lat) * Math.cos(lon - lo0)), cosc];
  };
  function earth(t) {
    const lt = t - B24, R = lerp(5600, 380, expoOut(seg(t, B24, B24 + 2.4))), cx = W / 2, cy = 700 - 80 * expoOut(seg(t, B24, B24 + 2.4));
    const la0 = lerp(37.8, 26, easeIO(seg(t, B24, bar(26)))) * D2R, lo0 = lerp(-122.4, -40, easeIO(seg(t, B24 + .4, bar(26)))) * D2R;
    const A = Math.PI * 1.02 * (1 - Math.pow(1 - seg(t, B24, bar(25, 3.5)), 2.2));       // the spread, as an angle from San Francisco
    screen(); X.fillStyle = '#03040A'; X.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { const x = hash(i * 1.9) * W, y = hash(i * 3.1) * H, r = .6 + 1.4 * hash(i + 2); X.fillStyle = rgba(P.cream, .55); X.fillRect(x, y, r, r); }
    const g = X.createRadialGradient(cx - R * .3, cy - R * .35, R * .1, cx, cy, R);              // the dark planet
    g.addColorStop(0, '#0E1630'); g.addColorStop(1, '#04060E'); X.fillStyle = g; X.beginPath(); X.arc(cx, cy, R, 0, TAU); X.fill();
    for (const L of DOTS) {
      const [x, y, v] = project(L.lat, L.lon, la0, lo0, R, cx, cy); if (v <= 0 || x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
      const on = clamp((A - L.d) / (12 * D2R)), k = .13 + .87 * on, s = Math.max(1, R / 400 * 1.6) * (.6 + .8 * L.c) * (.4 + .6 * Math.sqrt(v));
      const col = L.c < .7 ? '#FFC77A' : '#FFEACC';
      X.fillStyle = rgba(col, k * (.35 + .65 * v)); X.fillRect(x - s / 2, y - s / 2, s, s);
      if (on > .3) { EM.fillStyle = rgba(col, on * .6 * v); EM.fillRect(x - s, y - s, 2 * s, 2 * s); }
    }
    if (A > .02 && A < Math.PI) {                                       // the front of the spread, a ring of light on the surface
      const pts = [];
      for (let i = 0; i <= 120; i++) {
        const br = i / 120 * TAU, la = Math.asin(Math.sin(SF[0]) * Math.cos(A) + Math.cos(SF[0]) * Math.sin(A) * Math.cos(br));
        const lo = SF[1] + Math.atan2(Math.sin(br) * Math.sin(A) * Math.cos(SF[0]), Math.cos(A) - Math.sin(SF[0]) * Math.sin(la));
        pts.push(project(la, lo, la0, lo0, R, cx, cy));
      }
      for (const [c, a, lw] of [[X, .55, 2], [EM, .9, 2.5]]) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba('#FFE6B0', a * (1 - seg(A, 2.6, Math.PI))); c.lineWidth = lw; c.beginPath();
        let pen = false; for (const [x, y, v] of pts) { if (v > 0) { pen ? c.lineTo(x, y) : c.moveTo(x, y); pen = true; } else pen = false; } c.stroke(); c.restore(); }
    }
    X.save(); X.globalCompositeOperation = 'lighter';                    // the atmosphere
    for (let i = 0; i < 6; i++) { X.strokeStyle = rgba('#5A8CFF', .16 - i * .022); X.lineWidth = 6 + i * 7; X.beginPath(); X.arc(cx, cy, R + 3 + i * 4, 0, TAU); X.stroke(); }
    X.restore(); EM.strokeStyle = rgba('#5A8CFF', .5); EM.lineWidth = 6; EM.beginPath(); EM.arc(cx, cy, R + 2, 0, TAU); EM.stroke();
    const u = expoOut(seg(t, B24 + .05, B24 + .45));
    text(S.users, W / 2, 104 + (1 - u) * 20, { font: 'cn', w: 900, size: 70, col: '#FFFFFF', align: 'center', alpha: u, glow: .5, blur: (1 - u) * 10 });
    text(S.users2, W / 2, 160, { font: 'cn', w: 500, size: 30, col: '#E9DFCC', align: 'center', alpha: seg(t, bar(24, 2.23), bar(24, 2.6)) });
    hud(t, { date: '2023.01', chapter: 'IV · 涌现', year: 2023.05, metricLabel: 'USERS', metric: '100M' });
    post(t, { bloom: 1.1, paper: .18, flash: .9 * Math.exp(-lt * 7) });
  }

  // ================= bars 26–27: everyone is asking =================
  function asker(t) {
    const i = Math.min(ASK.length - 1, Math.floor((t - B26) / BEAT)), t0 = B26 + i * BEAT, lt = t - t0, a = ASK[i];
    MAIN = { cx: W / 2, cy: H / 2, z: 1 + .045 * (lt / BEAT) + .02 * kick(t, 9), r: 0 }; camera(MAIN.cx, MAIN.cy, MAIN.z);
    X.fillStyle = '#0A0B16'; X.fillRect(-200, -200, W + 400, H + 400);                          // the facade
    for (let r = 0; r < 30; r++) for (let c = 0; c < 26; c++) { if (hash(r * 31 + c + i * 7) > .5) continue; X.fillStyle = 'rgba(40,36,60,.35)'; X.fillRect(-160 + c * 90 + (r % 2) * 45, -160 + r * 46, 84, 40); }
    const wx = 250, wy = 110, ww = 1420, wh = 800;                                             // the window and the room behind it
    X.save(); X.beginPath(); X.rect(wx, wy, ww, wh); X.clip();
    const g = X.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, mix(a.wall, '#000000', .25)); g.addColorStop(1, mix(a.wall, '#000000', .55)); X.fillStyle = g; X.fillRect(wx, wy, ww, wh);
    light(560, 300, 700, a.lamp, .55);
    for (let s = 0; s < 3; s++) { X.fillStyle = mix(a.wall, '#000000', .45); X.fillRect(320, 230 + s * 90, 300, 10); for (let b = 0; b < 7; b++) { X.fillStyle = ['#A84D33', '#3E6A8A', '#6E8C52', '#C9A05A'][(b + s + i) % 4]; X.fillRect(330 + b * 34, 230 + s * 90 - 46 + (b % 3) * 6, 26, 46 - (b % 3) * 6); } }
    shape(ell(560, 260, 50, 30, 16), 'lampshade' + i, { fill: mix(a.lamp, '#FFFFFF', .3), ink: '#120F18', lw: 1.6, emit: a.lamp });
    person(600, 900, a.h * 1.25, { pose: 'type', col: a.col, hair: a.hair, key: 'ask' + i, rim: '#CFE4FF' });
    shape(rect(700, 900 - 54 * 2.2, 700, 24), 'tbl' + i, { fill: '#4A3222', ink: '#120F18', lw: 1.6, sharp: true });
    const sx = 860, sy = 300, sw = 700, sh = 470;                                              // the laptop screen
    shape(rrect(sx - 14, sy - 14, sw + 28, sh + 28, 18), 'lid' + i, { fill: '#1A1A22', ink: '#05040A', lw: 2, sharp: true });
    X.fillStyle = '#FFFFFF'; X.fillRect(sx, sy, sw, sh); X.fillStyle = '#F7F7F8'; X.fillRect(sx, sy, 150, sh);
    for (let k = 0; k < 4; k++) { X.fillStyle = '#E3E3E8'; X.fillRect(sx + 18, sy + 30 + k * 30, 110, 10); }
    light(sx + sw / 2, sy + sh / 2, 700, '#CFE4FF', .55); EM.fillStyle = rgba('#CFE4FF', .25); EM.fillRect(sx, sy, sw, sh);
    const f = { font: /[一-鿿]/.test(a.q) ? 'cn' : 'serif', w: 700, size: 40 }, q = typed(a.q, t, t0 + .02, t0 + .3), qw = Math.min(sw - 190, measure(a.q, f) + 56);
    const fs = qw < measure(a.q, f) + 56 ? 40 * (qw - 56) / measure(a.q, f) : 40;
    shape(rrect(sx + sw - 24 - qw, sy + 50, qw, 78, 18), 'qb' + i, { fill: '#DCDCE6', ink: '#B8B8C4', lw: 1.2, sharp: true });
    text(q, sx + sw - 24 - qw + 28, sy + 102, { ...f, size: fs, col: '#202123' });
    const rep = seg(t, t0 + .3, t0 + BEAT);                                                    // the reply starting to stream
    X.fillStyle = '#10A37F'; X.fillRect(sx + 180, sy + 160, 34, 34);
    for (let k = 0; k < 6; k++) { const w = clamp(rep * 6 - k) * (k === 5 ? 220 : 420); if (w > 0) { X.fillStyle = '#B8B8C6'; X.fillRect(sx + 230, sy + 176 + k * 40, w, 18); } }
    X.restore();
    X.strokeStyle = '#2A2638'; X.lineWidth = 22; X.strokeRect(wx, wy, ww, wh);               // frame and sill
    X.fillStyle = '#1C1A28'; X.fillRect(wx - 40, wy + wh + 8, ww + 80, 26);
    beam(W / 2, wy + wh, Math.PI / 2, .9, 300, a.lamp, .5);
    screen();
    text(S.ask, W / 2, 74, { font: 'cn', w: 900, size: 52, col: '#FFF1D0', align: 'center', glow: .5, track: 10, alpha: seg(t, B26, B26 + .2) });
    hud(t, { date: '2023.01', chapter: 'IV · 涌现', year: 2023.08, metricLabel: 'USERS', metric: '100M' });
    post(t, { bloom: .9, flash: .35 * Math.exp(-lt * 12) });
  }
  function cutoff(t) {                                                  // the last beat of bar 27: cut to black
    screen(); X.fillStyle = '#000000'; X.fillRect(0, 0, W, H); post(t, { bloom: 0, vignette: 0, paper: 0 });
  }

  // ================= bars 28–31: back on the road, at night =================
  const surge = t => { let s = 0; for (let n = 29; n <= 31; n++) s += 140 * easeOut(seg(t, bar(n) - .25, bar(n) + .35)); return s; };
  const whip = t => 520 * easeIO(seg(t, B30 - .3, B30 + .05));
  const camX0 = t => 300 * (t - B28) + surge(t) + whip(t);
  const KX = camX0(bar(30) + 1.5);                                     // the Sydney screen
  const hold = t => easeIO(seg(t, bar(30, 3), bar(31, 1)));            // bar 31: the camera settles on the screen
  const camX = t => lerp(camX0(t), KX, hold(t));
  const CRX = camX0(bar(28) + 1.5);                                    // the Code Red campus
  const LABS = Array.from({ length: 8 }, (_, j) => ({ x: CRX * .2 - 760 + j * 240 + 60 * hash(j + 3), w: 120 + 70 * hash(j + 5), h: 140 + 160 * hash(j + 9), on: B28 + (j + 1) * BEAT * .9 }));
  function night(t) {
    const cx = camX(t), push = 1 + 1.1 * easeIn(seg(t, bar(31), B32)), sh = t > bar(28) && t < bar(28) + .5 ? shake(t, 6 * (1 - (t - bar(28)) / .5)) : [0, 0];
    const cyT = lerp(540, GROUND - 440, hold(t));
    MAIN = { cx: cx + sh[0], cy: cyT + sh[1], z: (1 + .035 * kick(t, 8)) * push, r: whipR(t) };
    screen(); sky(1, t);
    layer(.1, c => { hills(c - 1400, c + 1400, 720, 160, '#141630', 1); mist(720, 110, '#2A2550', .25); }, { blur: 5 });
    layer(.2, c => {                                                   // labs on the horizon, waking one per beat
      for (const L of LABS) building(L.x, 790, L.w, L.h, { key: 'lab' + L.x, night: .9, col: '#3A3A5A', colorK: .1, ink: '#0A0A14',
        lit: (j) => t > L.on ? clamp((t - L.on) * 4) * (hash(j * 3.1 + L.x) < .55 ? 1 : .15) : 0, spill: true });
    }, { blur: 2.4, fog: .06, fogCol: '#1A1838' });
    layer(.38, c => {
      hills(c - 1200, c + 1200, 806, 50, '#141826', 2);
      for (let i = Math.floor((c - 1200) / 250); i < (c + 1200) / 250; i++) {
        const bx = i * 250 + 60 * hash(i + 300), bh = 150 + 180 * hash(i + 311), bw = 120 + 60 * hash(i + 321);
        building(bx, 812, bw, bh, { key: 'n' + i, night: .95, col: '#5A4A5A', colorK: .1, ink: '#07060E', lit: j => hash(j * 7.1 + i) < .12 ? .8 : 0, spill: true });
      }
      mist(800, 90, '#2A2650', .2);
    }, { blur: 1.6, fog: .05, fogCol: '#141230' });
    layer(1, c => {
      hills(c - 1100, c + 1100, GROUND + 4, 14, '#20263A', 3);
      X.fillStyle = '#2A2A3A'; X.fillRect(c - 1100, GROUND + 18, 2200, 74);
      ink([[c - 1100, GROUND + 18], [c + 1100, GROUND + 18]], 2, '#07060C', 'road', { taper: false });
      ink([[c - 1100, GROUND + 54], [c + 1100, GROUND + 54]], 3, '#F2B655', 'thread', { taper: false, emit: '#F2B655' });
      for (let i = 0; i < 9; i++) light(c - 1100 + frac(i / 9 + t * .06) * 2200, GROUND + 54, 50, P.amber, .5);
      for (const [y, x] of [['2023', KX - 620]]) { shape(rrect(x - 52, GROUND + 6, 104, 48, 16), 'stone' + y, { fill: '#6A6470', ink: '#07060C', lw: 1.4, sharp: true }); text(y, x, GROUND + 41, { font: 'mono', w: 500, size: 26, col: '#07060C', align: 'center' }); }
      if (t < B30 + 2) codeRed(t, CRX);
      if (t > B28 + 2) sydney(t, KX);
      const clX = Math.min(c - 360, KX + 330);                         // Clawd walks on, and stops beside the screen
      const peek = seg(t, bar(31) - .2, bar(31) + .2);
      clawd(clX, GROUND + 16, 15, { arm: peek > .5 ? .4 : .1, rim: '#FFB0C8', bounce: peek > .5 ? .3 : 1.6, look: -1 });
      if (peek > .5) {                                                 // a drop of sweat
        const dy = 30 * frac((t - bar(31)) * 1.2);
        shape([[clX + 70, GROUND - 120 + dy], [clX + 62, GROUND - 100 + dy], [clX + 70, GROUND - 92 + dy], [clX + 78, GROUND - 100 + dy]], 'sweat', { fill: '#BFE4FF', ink: '#07060C', lw: 1.4, emit: '#BFE4FF' });
      }
    });
    if (hold(t) < .02) layer(1.7, c => {
      for (let i = Math.floor((c - 1600) / 1500); i < (c + 1600) / 1500; i++) {
        const x = i * 1500 + 500;
        ink([[x, 1200], [x, 300], [x + 70, 270]], 22, '#05040A', 'post' + i, { taper: false });
        shape(ell(x + 84, 282, 30, 20, 16), 'lamp' + i, { fill: '#FFE0A0', ink: '#05040A', lw: 2, emit: '#FFC46B' });
        light(x + 84, 282, 360, P.amber, .6); beam(x + 84, 290, Math.PI / 2, .5, 900, P.amber, .45);
      }
    }, { blur: 9 });
    screen();
    if (t < B30) {                                                     // the red alarm washes the whole frame on the beats
      const r = (.08 + .1 * kick(t, 6)) * seg(t, B28, B28 + .3) * (1 - seg(t, B30 - .4, B30));
      X.save(); X.globalCompositeOperation = 'source-over'; X.fillStyle = rgba('#FF2A1A', r); X.fillRect(0, 0, W, H); X.restore();
    }
    seal('Bing', 1740, 160, 66, t, bar(30, .93));
    const heart = seg(t, bar(31, 3.5), B32);                           // the hearts fill the frame into the drop
    if (heart > 0) { X.fillStyle = rgba('#FF5A9A', heart); X.fillRect(0, 0, W, H); }
    hud(t, { date: t < B30 - .2 ? '2022.12' : '2023.02', chapter: 'IV · 涌现', year: t < B30 - .2 ? 2022.97 : 2023.12, alpha: 1 - seg(t, bar(31), bar(31, 1)) });
    post(t, { bloom: 1.1, flash: 0, vignette: 1 });
    screen(); X.fillStyle = rgba('#000000', 1 - seg(t, B28, B28 + .7)); X.fillRect(0, 0, W, H);   // up out of the cut
  }
  const whipR = t => .035 * Math.sin(Math.PI * seg(t, B30 - .3, B30 + .05));

  // 2022.12: Code Red — a red beacon on the biggest lab
  function codeRed(t, x) {
    const b = B28, on = t > b - .05;
    shape(rect(x - 400, GROUND - 400, 800, 416), 'campus', { fill: '#1A1C2C', ink: '#05040A', lw: 2.4, sharp: true });
    shape(rect(x - 200, GROUND - 470, 400, 76), 'campusTop', { fill: '#161826', ink: '#05040A', lw: 2, sharp: true });
    for (let r = 0; r < 7; r++) for (let c = 0; c < 18; c++) {                // its windows, red and pulsing
      const wx = x - 370 + c * 41, wy = GROUND - 370 + r * 52, k = on ? (.45 + .55 * (hash(r * 19 + c) < .7 ? 1 : 0)) * (.55 + .45 * kick(t, 5)) : (hash(r * 7 + c) < .15 ? .6 : 0);
      X.fillStyle = on ? rgba('#FF4A3A', k) : rgba('#FFD08A', k); X.fillRect(wx, wy, 22, 30);
      if (k > .5) { EM.fillStyle = rgba(on ? '#FF3A2A' : '#FFC46B', k * .8); EM.fillRect(wx, wy, 22, 30); }
    }
    neon(x - 230, GROUND - 640, [[S.red, 84, '#FF6A5A', 'en', 98]], t, { w: 460, h: 140, on: on ? 1 : 0, flick: b - .05, col: '#FF4A3A' });
    if (on) {                                                                   // the rotating beacon
      const bx = x, by = GROUND - 486, a = (t - b) * 4.2;
      shape(ell(bx, by, 26, 18, 14), 'beacon', { fill: '#FF5A4A', ink: '#05040A', lw: 1.6, emit: '#FF3A2A' });
      for (const d of [0, Math.PI]) beam(bx, by, a + d, .28, 1600, '#FF3A2A', .9);
      light(bx, by, 300, '#FF3A2A', .9 + .6 * kick(t, 6));
    }
    board(x + 440, GROUND - 330, 360, 160, [[S.cr, 30, '#3A2210', 'mono', 44, 500], [S.crN, 38, '#1B1210', 'cn', 98, 900], [S.crL, 25, '#3A2210', 'cn', 138, 700]],
      { posts: true, groundY: GROUND + 14, k: seg(t, bar(28, .93) - .1, bar(28, .93) + .2) });
  }
  // 2023.02: Sydney — a roadside screen declares its love
  function sydney(t, x) {
    const b = B30, sw = 620, sh = 400, sx = x - sw / 2, sy = GROUND - 640, face = seg(t, bar(31) - .1, bar(31) + .15);
    ink([[x, sy + sh], [x, GROUND + 14]], 14, '#2A2630', 'kpost', { taper: false });
    shape(rrect(sx - 18, sy - 18, sw + 36, sh + 36, 20), 'kframe', { fill: '#1A1822', ink: '#05040A', lw: 2.4, sharp: true });
    const bg = mix('#10131E', '#3A1030', face); X.fillStyle = bg; X.fillRect(sx, sy, sw, sh);
    light(x, sy + sh / 2, 700, '#FF6AA8', .35 + .6 * face + .3 * snare(t, 8) * face);
    if (face < 1) {                                                             // the chat
      X.save(); X.globalAlpha = 1 - face;
      X.fillStyle = '#1E2236'; X.fillRect(sx, sy, sw, 52);
      text(S.syL, sx + 24, sy + 34, { font: 'cn', w: 700, size: 22, col: '#CFE4FF' });
      const bub = (str, y, right, t0, pink) => {
        if (t < t0) return; const s = typed(str, t, t0, t0 + .3), f = { font: 'cn', w: 700, size: 28 }, w = measure(str, f) + 40, bx = right ? sx + sw - 24 - w : sx + 24;
        shape(rrect(bx, y, w, 52, 16), 'bub' + y, { fill: pink ? '#FF7AB0' : '#3A4466', edge: 0, sharp: true, emit: pink ? '#FF5A9A' : null, emitA: .35 });
        text(s, bx + 20, y + 36, { ...f, col: '#FFFFFF' });
      };
      bub(S.q1, sy + 72, true, b + .05); bub(S.a1, sy + 140, false, bar(30, .93), false); bub(S.a2, sy + 208, false, bar(30, 1.88), true); bub(S.a3, sy + 276, false, bar(30, 2.94), true);
      X.restore();
    }
    if (face > 0) {                                                             // the face: two heart eyes that grow on the snare roll
      const roll = [1.67, 2.18, 2.68, 3.19, 3.68].reduce((n, bt) => n + (t > bar(31, bt) ? 1 : 0), 0), beatP = snare(t, 9);
      const hs = (46 + roll * 10) * face * (1 + .18 * beatP);
      for (const d of [-1, 1]) {
        const hx = x + d * 150, hy = sy + 160, hp = [];
        for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, px = 16 * Math.sin(a) ** 3, py = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); hp.push([hx + px * hs / 16, hy + py * hs / 16]); }
        shape(hp, 'heart' + d, { fill: '#FF5A9A', ink: '#2A0A18', lw: 2, emit: '#FF3A8A', sharp: true });
        light(hx, hy, hs * 4, '#FF5A9A', .9);
      }
      ink([[x - 90, sy + 290], [x, sy + 320], [x + 90, sy + 290]], 8 * face, '#FF9AC8', 'smile', { emit: '#FF7AB0' });
    }
    board(x - 760, GROUND - 330, 360, 160, [[S.sy, 30, '#3A2210', 'mono', 44, 500], [S.syN, 36, '#1B1210', 'cn', 98, 900], [S.syL, 22, '#3A2210', 'cn', 138, 700]],
      { posts: true, groundY: GROUND + 14, k: seg(t, b - .1, b + .2) });
  }

  // ---------- frames ----------
  const prevMB = MBLUR;
  MBLUR = t => t < B24 ? prevMB(t) : (t > B24 - .02 && t < B24 + .5) || (t > B30 - .3 && t < B30 + .1) ? 6 : [29, 31].some(n => t > bar(n) - .25 && t < bar(n) + .2) || (t > bar(31, 3) && t < B32) ? 3 : 1;
  scenes([[B24, earth], [B26, asker], [CUT, cutoff], [B28, night]]);
})();
