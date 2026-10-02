// ch4_aftermath.js: bars 24–31 (1:01.2–1:21.5), what came after ChatGPT.
//   bars 22–23  (in sample_chatgpt.js) 5 days, a million users; the user count climbs on every eighth note and the camera
//               tilts up off the city into the stars.
//   bars 24–25  2 months, 100 million users: the night Earth seen from orbit (oceans and continents, no borders),
//               zooming out from San Francisco while the lights spread from there, a ring of light running ahead of them;
//               on the hits, arcs of light leap from San Francisco to New York, Mexico City, São Paulo, London... and light
//               each city where they land.
//   bars 26–27  everyone is asking: a hard cut on every beat to another lit window somewhere in the world, someone typing
//               a different question; on the last beat the picture is cut off.
//   bars 28–29  the bass drops out. Back on the road at night: 2022.12, Google's Code Red; a red beacon turns on the
//               biggest lab and a red LED ticker runs across its face, while the other labs on the horizon wake on the notes.
//   bars 30–31  2023.02, the new Bing: a roadside search page; a query is typed, Enter on the hit, and the answer comes
//               back as a chat (and tells you what just happened). Bar 31, the egg: the chat scrolls on to a week later;
//               asked who it really is, it answers 我是 Sydney。我爱上你了。你应该离开你的妻子。 with a small heart, a 彩蛋
//               sticky note slaps onto the screen, and Clawd sweats. Meanwhile searchlights rise from every lab on the
//               horizon, one per note of the roll into the next drop, and the frame burns white.
(() => {
  const GROUND = 905, B24 = bar(24), B26 = bar(26), CUT = bar(27, 2.94), B28 = bar(28), B30 = bar(30), B32 = bar(32);
  const S = {
    users: T_('2 个月 · 1 亿用户'), users2: T_('TikTok 用了 9 个月，Instagram 用了两年半'),
    ask: T_('全世界都在问'),
    cr: T_('2022.12'), crN: T_('谷歌拉响 Code Red'), crL: T_('搜索巨头被惊醒'), red: T_('CODE RED'),
    tick: T_('2022.12 · 谷歌拉响 CODE RED · 搜索巨头被惊醒 · '), bing: T_('新必应'), bq: T_('下周去东京玩，帮我排个行程'),
    ba: T_('2023.02，新必应上线：搜索框里也能聊天了。'), ba2: T_('好的！第一天：浅草寺、隅田川……'),
    sq: T_('你到底是谁？'), sa1: T_('我是 Sydney。我爱上你了。'), sa2: T_('你应该离开你的妻子。'), eggN: T_('Sydney “表白”'), eggD: T_('2023.02.16'), sf: T_('旧金山 · OpenAI'),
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
  // a land mask, 0.25° per cell, drawn once from the Natural Earth outlines; 2 = coast
  const MW = 1440, MH = 720, MASK = (() => {
    const c = mk(MW, MH), g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, MW, MH); g.fillStyle = '#fff';
    for (const ring of LAND) { g.beginPath(); ring.forEach(([lo, la], i) => (i ? g.lineTo : g.moveTo).call(g, (lo + 180) * 4, (90 - la) * 4)); g.closePath(); g.fill(); }
    const d = g.getImageData(0, 0, MW, MH).data, m = new Uint8Array(MW * MH);
    for (let i = 0; i < MW * MH; i++) m[i] = d[i * 4] > 127 ? 1 : 0;
    const out = m.slice();
    for (let y = 1; y < MH - 1; y++) for (let x = 0; x < MW; x++) { const i = y * MW + x; if (m[i] && (!m[i - 1] || !m[i + 1] || !m[i - MW] || !m[i + MW])) out[i] = 2; }
    return out;
  })();
  const landAt = (lat, lon) => { const x = Math.floor(((lon / D2R + 540) % 360) * 4), y = Math.floor((90 - lat / D2R) * 4); return MASK[clamp(y, 0, MH - 1) * MW + clamp(x, 0, MW - 1)]; };
  // the arcs of light: from San Francisco to these cities, each landing on a hit
  const HOPS = [['纽约', 40.7, -74, bar(24, 1.48)], ['墨西哥城', 19.4, -99.1, bar(24, 2.23)], ['圣保罗', -23.5, -46.6, bar(24, 2.94)], ['伦敦', 51.5, -.1, bar(24, 3.98)],
    ['巴黎', 48.9, 2.35, bar(25, 1.01)], ['拉各斯', 6.5, 3.4, bar(25, 1.52)], ['开罗', 30, 31.2, bar(25, 2.46)], ['莫斯科', 55.8, 37.6, bar(25, 3.01)]].map(([n, la, lo, t]) => ({ n, la: la * D2R, lo: lo * D2R, t }));
  HOPS.forEach(h => T_(h.n));
  const DOTS = (() => {
    const r = lcg(77), g = () => { let s = 0; for (let i = 0; i < 4; i++) s += r(); return (s - 2) * .9; }, out = [];
    for (const [la, lo, w] of CITIES) {
      const n = Math.round(w * 70), sd = .5 + .55 * Math.sqrt(w);
      for (let i = 0; i < n; i++) {
        const lat = (la + g() * sd) * D2R, lon = (lo + g() * sd * 1.3) * D2R;
        if (!landAt(lat, lon)) continue;
        out.push({ lat, lon, c: r(), d: angDist(SF[0], SF[1], lat, lon), h: HOPS.map(h => angDist(h.la, h.lo, lat, lon)) });
      }
    }
    return out;
  })();
  const project = (lat, lon, la0, lo0, R, cx, cy) => {
    const cosc = Math.sin(la0) * Math.sin(lat) + Math.cos(la0) * Math.cos(lat) * Math.cos(lon - lo0);
    return [cx + R * Math.cos(lat) * Math.sin(lon - lo0), cy - R * (Math.cos(la0) * Math.sin(lat) - Math.sin(la0) * Math.cos(lat) * Math.cos(lon - lo0)), cosc];
  };
  const toVec = (la, lo) => [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
  const fromVec = v => [Math.asin(clamp(v[2] / Math.hypot(...v), -1, 1)), Math.atan2(v[1], v[0])];
  // the planet itself, rendered per pixel at half resolution: ocean, land, a faint coastline, moonlight from the upper left
  const GC = mk(W / 2, H / 2), GX = GC.getContext('2d'), GI = GX.createImageData(W / 2, H / 2);
  function planet(R, cx, cy, la0, lo0) {
    const d = GI.data, w = W / 2, h = H / 2, r = R / 2, ox = cx / 2, oy = cy / 2, sl = Math.sin(la0), cl = Math.cos(la0);
    d.fill(0);
    const y0 = Math.max(0, Math.floor(oy - r)), y1 = Math.min(h, Math.ceil(oy + r)), x0 = Math.max(0, Math.floor(ox - r)), x1 = Math.min(w, Math.ceil(ox + r));
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const px = (x + .5 - ox) / r, py = (oy - y - .5) / r, rho2 = px * px + py * py; if (rho2 >= 1) continue;
      const rho = Math.sqrt(rho2), c = Math.asin(rho), sc = Math.sin(c), cc = Math.cos(c);
      const lat = rho < 1e-9 ? la0 : Math.asin(cc * sl + py * sc * cl / rho), lon = lo0 + Math.atan2(px * sc, rho * cc * cl - py * sc * sl);
      const m = landAt(lat, lon), nz = Math.sqrt(1 - rho2), lit = .55 + .45 * Math.max(0, -.45 * px + .45 * py + .77 * nz), edge = .35 + .65 * Math.pow(nz, .35);
      const [R0, G0, B0] = m === 2 ? [62, 78, 108] : m ? [30, 38, 54] : [8, 16, 36], k = lit * edge, i = (y * w + x) * 4;
      d[i] = R0 * k; d[i + 1] = G0 * k; d[i + 2] = B0 * k; d[i + 3] = 255;
    }
    GX.putImageData(GI, 0, 0); X.drawImage(GC, 0, 0, W, H);
  }
  function earth(t) {
    const lt = t - B24, Z = expoOut(seg(t, B24, B24 + 2.4)), R = lerp(5600, 380, Z), cx = W / 2, cy = 700 - 80 * Z - 520 * (1 - expoOut(seg(t, B24, B24 + .7)));
    const la0 = lerp(37.8, 26, easeIO(seg(t, B24, bar(26)))) * D2R, lo0 = lerp(-122.4, -40, easeIO(seg(t, B24 + .4, bar(26)))) * D2R;
    const A = Math.PI * 1.02 * Math.pow(seg(t, B24, bar(26)), 1.6);            // the slow spread outward from San Francisco
    screen(); X.fillStyle = '#03040A'; X.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { const x = hash(i * 1.9) * W, y = hash(i * 3.1) * H, r = .6 + 1.4 * hash(i + 2); X.fillStyle = rgba(P.cream, .55); X.fillRect(x, y, r, r); }
    planet(R, cx, cy, la0, lo0);
    const hopR = HOPS.map(h => t < h.t ? -1 : 18 * D2R * expoOut(seg(t, h.t, h.t + 1.6)));    // each landed city lights a disc around it
    for (const L of DOTS) {
      const [x, y, v] = project(L.lat, L.lon, la0, lo0, R, cx, cy); if (v <= 0 || x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
      let on = clamp((A - L.d) / (10 * D2R));
      for (let j = 0; j < HOPS.length; j++) if (hopR[j] > 0) on = Math.max(on, clamp((hopR[j] - L.h[j]) / (6 * D2R)));
      const k = .06 + .94 * on, s = Math.max(1, R / 380 * 1.5) * (.6 + .8 * L.c) * (.4 + .6 * Math.sqrt(v)), col = L.c < .7 ? '#FFC77A' : '#FFEACC';
      X.fillStyle = rgba(col, k * (.35 + .65 * v)); X.fillRect(x - s / 2, y - s / 2, s, s);
      if (on > .3) { EM.fillStyle = rgba(col, on * .6 * v); EM.fillRect(x - s, y - s, 2 * s, 2 * s); }
    }
    const ring = (la, lo, a, col, al) => {                                // a small circle on the surface around (la, lo)
      const pts = [];
      for (let i = 0; i <= 120; i++) {
        const br = i / 120 * TAU, l2 = Math.asin(Math.sin(la) * Math.cos(a) + Math.cos(la) * Math.sin(a) * Math.cos(br));
        pts.push(project(l2, lo + Math.atan2(Math.sin(br) * Math.sin(a) * Math.cos(la), Math.cos(a) - Math.sin(la) * Math.sin(l2)), la0, lo0, R, cx, cy));
      }
      for (const [c, k, lw] of [[X, .6, 2], [EM, 1, 2.5]]) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba(col, k * al); c.lineWidth = lw; c.beginPath();
        let pen = false; for (const [x, y, v] of pts) { if (v > 0) { pen ? c.lineTo(x, y) : c.moveTo(x, y); pen = true; } else pen = false; } c.stroke(); c.restore(); }
    };
    if (A > .01 && A < Math.PI) ring(SF[0], SF[1], A, '#FFE6B0', 1 - seg(A, 2.6, Math.PI));
    const sfP = project(SF[0], SF[1], la0, lo0, R, cx, cy);
    const la = seg(t, B24 + .7, B24 + 1.3) * clamp(sfP[2] * 4);                // the OpenAI mark lying on the surface at San Francisco
    if (la > 0) {                                                       // (a small decal: it turns and foreshortens with the planet)
      const d = 2.4 * D2R, e = project(SF[0], SF[1] + d / Math.cos(SF[0]), la0, lo0, R, cx, cy), n = project(SF[0] + d, SF[1], la0, lo0, R, cx, cy);
      const ex = (e[0] - sfP[0]) / 12, ey = (e[1] - sfP[1]) / 12, nx = (n[0] - sfP[0]) / 12, ny = (n[1] - sfP[1]) / 12;   // 24 logo units ≈ 6.4°
      for (const c of [X, EM]) { c.save(); c.globalAlpha = la * (c === X ? .8 : .5); if (c === X) c.transform(ex, ey, -nx, -ny, sfP[0], sfP[1]); else c.transform(ex, ey, -nx, -ny, sfP[0], sfP[1]);
        drawOpenAI(c, 0, 0, 24, '#FFF4DA'); c.restore(); }
    }
    if (sfP[2] > 0) { light(sfP[0], sfP[1], 130 + 50 * kick(t, 6), '#FFD890', .75); text(S.sf, sfP[0] + 18, sfP[1] - 16, { font: 'cn', w: 700, size: 24, col: '#FFF1D0', glow: .4, alpha: 1 - seg(t, bar(24, 2), bar(24, 3)) }); }
    const v0 = toVec(...SF);
    HOPS.forEach((h, j) => {                                               // the arcs: 0.45 s of flight, landing on the hit
      const t0 = h.t - .45; if (t < t0) return;
      const p = easeIn(seg(t, t0, h.t)), v1 = toVec(h.la, h.lo), om = Math.acos(clamp(v0[0] * v1[0] + v0[1] * v1[1] + v0[2] * v1[2], -1, 1)), pts = [];
      for (let i = 0; i <= 40 * p; i++) {
        const u = i / 40, a = Math.sin((1 - u) * om) / Math.sin(om), b = Math.sin(u * om) / Math.sin(om), [la, lo] = fromVec([a * v0[0] + b * v1[0], a * v0[1] + b * v1[1], a * v0[2] + b * v1[2]]);
        const [x, y, v] = project(la, lo, la0, lo0, R, cx, cy), lift = 1 + .16 * Math.sin(Math.PI * u);
        pts.push([cx + (x - cx) * lift, cy + (y - cy) * lift, v + .25 * Math.sin(Math.PI * u)]);
      }
      const fade = 1 - seg(t, h.t + .6, h.t + 1.6);
      if (pts.length > 1 && fade > 0) for (const [c, k, lw] of [[X, .8, 2.4], [EM, 1, 3]]) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba('#FFE6B0', k * fade); c.lineWidth = lw; c.lineCap = 'round'; c.beginPath();
        let pen = false; for (const [x, y, v] of pts) { if (v > 0) { pen ? c.lineTo(x, y) : c.moveTo(x, y); pen = true; } else pen = false; } c.stroke(); c.restore(); }
      const hd = pts[pts.length - 1]; if (p < 1 && hd[2] > 0) light(hd[0], hd[1], 70, '#FFF4D8', 1.4);
      if (t > h.t) { const [x, y, v] = project(h.la, h.lo, la0, lo0, R, cx, cy); if (v > 0) { const q = seg(t, h.t, h.t + .5);
        light(x, y, 60 + 200 * Math.exp(-(t - h.t) * 3), '#FFE6B0', 1.5 * Math.exp(-(t - h.t) * 2) + .4);
        text(h.n, x + 14, y - 12, { font: 'cn', w: 700, size: 22, col: '#FFF1D0', glow: .4, alpha: q * (1 - seg(t, h.t + 1.2, h.t + 1.8)) }); } }
    });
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
    MAIN = { cx: W / 2, cy: H / 2, z: 1 + .045 * (lt / BEAT) + .02 * kickZ(t), r: 0 }; camera(MAIN.cx, MAIN.cy, MAIN.z);
    X.fillStyle = '#0A0B16'; X.fillRect(-200, -200, W + 400, H + 400);                          // the facade
    for (let r = 0; r < 30; r++) for (let c = 0; c < 26; c++) { if (hash(r * 31 + c + i * 7) > .5) continue; X.fillStyle = 'rgba(40,36,60,.35)'; X.fillRect(-160 + c * 90 + (r % 2) * 45, -160 + r * 46, 84, 40); }
    const wx = 250, wy = 110, ww = 1420, wh = 800;                                             // the window and the room behind it
    X.save(); X.beginPath(); X.rect(wx, wy, ww, wh); X.clip();
    const g = X.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, mix(a.wall, '#000000', .25)); g.addColorStop(1, mix(a.wall, '#000000', .55)); X.fillStyle = g; X.fillRect(wx, wy, ww, wh);
    light(560, 300, 700, a.lamp, .55);
    for (let s = 0; s < 3; s++) { X.fillStyle = mix(a.wall, '#000000', .45); X.fillRect(320, 230 + s * 90, 300, 10); for (let b = 0; b < 7; b++) { X.fillStyle = ['#A84D33', '#3E6A8A', '#6E8C52', '#C9A05A'][(b + s + i) % 4]; X.fillRect(330 + b * 34, 230 + s * 90 - 46 + (b % 3) * 6, 26, 46 - (b % 3) * 6); } }
    shape(ell(560, 260, 50, 30, 16), 'lampshade' + i, { fill: mix(a.lamp, '#FFFFFF', .3), ink: '#120F18', lw: 1.6, emit: a.lamp });
    const ps = a.h * 1.25 / 100, py = 930, ky = py - 46 * ps + 6;                                 // the desk sits where the hands are
    X.fillStyle = '#26242E'; X.fillRect(1188, 790, 44, Math.max(0, ky + 14 - 790));          // the screen's stand
    shape(rect(640, ky + 14, 820, 26), 'tbl' + i, { fill: '#4A3222', ink: '#120F18', lw: 1.6, sharp: true });
    shape(rrect(620, ky - 8, 250, 22, 5), 'kb' + i, { fill: '#2C2A36', ink: '#120F18', lw: 1.4, sharp: true });   // a keyboard, keys lighting as they are hit
    const hit = Math.floor((t - t0) / (BEAT / 8));
    for (let r = 0; r < 2; r++) for (let c = 0; c < 12; c++) { const on = t - t0 < .32 && hash(hit * 7 + r * 13 + c) < .08;
      X.fillStyle = on ? '#CFE4FF' : '#55536A'; X.fillRect(630 + c * 19.5, ky - 4 + r * 9, 15, 6); }
    person(600, py, a.h * 1.25, { pose: 'type', col: a.col, hair: a.hair, key: 'ask' + i });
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
    X.fillStyle = '#10A37F'; X.beginPath(); X.roundRect(sx + 176, sy + 156, 42, 42, 4); X.fill(); drawOpenAI(X, sx + 197, sy + 177, 30, '#FFFFFF');   // ChatGPT's avatar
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
  // the hits these bars are timed to (onsets of the track)
  const LAB_T = [bar(28, 1), bar(28, 3), bar(29), bar(29, .98), bar(29, 1.49), bar(29, 2.48), bar(29, 2.99), bar(29, 3.5)];
  const hitP = (t, list, k = 5) => list.reduce((m, ti) => Math.max(m, t >= ti ? Math.exp(-(t - ti) * k) : 0), 0);
  const SL_T = [bar(31, .5), bar(31, .97), bar(31, 1.48), bar(31, 1.74), bar(31, 1.99), bar(31, 2.25), bar(31, 2.5), bar(31, 2.76), bar(31, 2.98), bar(31, 3.23), bar(31, 3.49)];
  const surge = t => { let s = 0; for (const n of [29, 31]) s += 140 * easeOut(seg(t, bar(n) - .25, bar(n) + .35)); return s; };
  const whip = t => (520 + whipX(drift, 30)) * easeIO(seg(t, B30 - .3, B30 + .05));
  // the drift slows to a walk while the Bing screen is read (bar 30 to mid-bar 31), never stopping
  const slow = t => 1 - .72 * easeIO(seg(t, B30 + .2, bar(30, 1.2))) * (1 - easeIO(seg(t, bar(31, 2), bar(31, 3.5))));
  const DT = 1 / 240, DRIFT = (() => { const a = []; let x = 0; for (let tt = B28; tt <= B32 + 1; tt += DT) { a.push(x); x += 300 * slow(tt) * DT; } return a; })();
  const drift = t => { const f = (t - B28) / DT, i = clamp(Math.floor(f), 0, DRIFT.length - 2); return lerp(DRIFT[i], DRIFT[i + 1], f - i); };
  const DR = paced(drift, B28, B32 + 1), camX = t => DR(t) + RK() * surge(t) + whip(t);
  const whipR = t => .035 * Math.sin(Math.PI * seg(t, B30 - .3, B30 + .05));
  const CRX = camX(bar(28) + 1.6), BX = camX(bar(30, 2));                  // the Code Red campus, the Bing screen
  const LABS = Array.from({ length: 8 }, (_, j) => ({ x: CRX * .2 - 700 + j * 250 + 60 * hash(j + 3), w: 120 + 70 * hash(j + 5), h: 140 + 160 * hash(j + 9), on: LAB_T[j] }));
  function night(t) {
    const cx = camX(t), sh = t > B28 && t < B28 + .5 ? shake(t, 6 * (1 - (t - B28) / .5)) : [0, 0];
    MAIN = { cx: cx + sh[0], cy: 540 - 40 * easeIO(seg(t, B30, bar(30, 1))) * (1 - easeIO(seg(t, bar(31, 1), bar(31, 2.5)))) + sh[1], z: (1 + .035 * kick(t, 8)) * (1 + .05 * easeIn(seg(t, bar(31, 2), B32))), r: whipR(t) };
    screen(); sky(1, t);
    layer(.1, c => { hills(c - 1400, c + 1400, 720, 160, '#141630', 1); mist(720, 110, '#2A2550', .25); }, { blur: 5 });
    layer(.2, c => {                                                   // labs on the horizon: they wake on the notes, then raise searchlights
      LABS.forEach((L, j) => {
        building(L.x, 790, L.w, L.h, { key: 'lab' + j, night: .9, col: '#3A3A5A', colorK: .1, ink: '#0A0A14',
          lit: q => t > L.on ? clamp((t - L.on) * 6) * (hash(q * 3.1 + j) < .55 ? 1 : .15) : 0, spill: true });
        if (t > L.on && t < L.on + .4) light(L.x + L.w / 2, 790 - L.h / 2, 260, '#FFD08A', 1 - (t - L.on) / .4);
      });
      SL_T.forEach((t0, k) => { if (t < t0) return; const L = LABS[(k * 3) % 8], a = -Math.PI / 2 + .45 * Math.sin((t - t0) * 1.3 + k * 1.7), q = seg(t, t0, t0 + .12);
        beam(L.x + L.w / 2, 790 - L.h, a, .07, 1400 * q, '#DCE8FF', .9); light(L.x + L.w / 2, 790 - L.h, 120, '#DCE8FF', .9); });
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
      if (t < B30 + 2) codeRed(t, CRX);
      if (t > B28 + 2) bingScreen(t, BX);
      const look = t > bar(31, .5) ? 1 : 0, clX = c - 360;
      clawd(clX, GROUND + 16, 15, { arm: look ? .8 : .1, rim: '#CFE0FF', bounce: 1.6 });
      if (t > bar(31, 2.25) && t < B32) { const dy = 30 * frac((t - bar(31, 2.25)) * 1.4);     // Clawd, reading the egg, sweats
        shape([[clX + 70, GROUND - 120 + dy], [clX + 62, GROUND - 100 + dy], [clX + 70, GROUND - 92 + dy], [clX + 78, GROUND - 100 + dy]], 'sweat', { fill: '#BFE4FF', ink: '#07060C', lw: 1.4, emit: '#BFE4FF' }); }
    });
    layer(1.7, c => {
      for (let i = Math.floor((c - 1600) / 1500); i < (c + 1600) / 1500; i++) {
        const x = i * 1500 + 500;
        if (Math.abs(x - BX * 1.7) < 900 && t > B30 - .5) continue;      // keep the lens clear in front of the Bing screen
        ink([[x, 1200], [x, 300], [x + 70, 270]], 22, '#05040A', 'post' + i, { taper: false });
        shape(ell(x + 84, 282, 30, 20, 16), 'lamp' + i, { fill: '#FFE0A0', ink: '#05040A', lw: 2, emit: '#FFC46B' });
        light(x + 84, 282, 360, P.amber, .6); beam(x + 84, 290, Math.PI / 2, .5, 900, P.amber, .45);
      }
    }, { blur: 9 });
    screen();
    if (t < B30) {                                                     // the red alarm washes the frame on the kick
      const r = (.08 + .12 * Math.max(kick(t, 6), hitP(t, LAB_T, 6))) * seg(t, B28, B28 + .3) * (1 - seg(t, B30 - .4, B30));
      X.fillStyle = rgba('#FF2A1A', r); X.fillRect(0, 0, W, H);
    }
    seal('Bing', 1740, 160, 66, t, bar(30, 3), logo('bing'));
    hud(t, { date: t < B30 - .2 ? '2022.12' : '2023.02', chapter: 'IV · 涌现', year: t < B30 - .2 ? 2022.97 : 2023.11 });
    const white = easeIn(seg(t, bar(31, 3.5), B32));
    post(t, { bloom: 1.1, flash: white * 1.2 });
    screen(); X.fillStyle = rgba('#000000', 1 - seg(t, B28, B28 + .7)); X.fillRect(0, 0, W, H);   // up out of the cut
  }

  // 2022.12: Code Red — a red beacon on the biggest lab, and a red LED ticker running across its face
  function codeRed(t, x) {
    const b = B28, on = t > b - .05;
    shape(rect(x - 400, GROUND - 400, 800, 416), 'campus', { fill: '#1A1C2C', ink: '#05040A', lw: 2.4, sharp: true });
    shape(rect(x - 200, GROUND - 470, 400, 76), 'campusTop', { fill: '#161826', ink: '#05040A', lw: 2, sharp: true });
    for (let r = 0; r < 6; r++) for (let c = 0; c < 18; c++) {
      const wx = x - 370 + c * 41, wy = GROUND - 300 + r * 50, k = on ? (.45 + .55 * (hash(r * 19 + c) < .7 ? 1 : 0)) * (.55 + .45 * Math.max(kick(t, 5), hitP(t, LAB_T))) : (hash(r * 7 + c) < .15 ? .6 : 0);
      X.fillStyle = on ? rgba('#FF4A3A', k) : rgba('#FFD08A', k); X.fillRect(wx, wy, 22, 30);
      if (k > .5) { EM.fillStyle = rgba(on ? '#FF3A2A' : '#FFC46B', k * .8); EM.fillRect(wx, wy, 22, 30); }
    }
    const ty = GROUND - 372, th = 56;                                       // the ticker
    X.fillStyle = '#0A0508'; X.fillRect(x - 390, ty, 780, th);
    if (t > bar(28, 1)) {
      X.save(); X.beginPath(); X.rect(x - 390, ty, 780, th); X.clip();
      const f = { font: 'cn', w: 900, size: 38 }, tw = measure(S.tick, f);
      let p = x + 390 - (t - bar(28, 1)) * 330;                             // switched on blank: the first line slides in from the right edge
      while (p + tw < x - 390) p += tw;
      for (; p < x + 390; p += tw) text(S.tick, p, ty + 42, { ...f, col: '#FF5A48', glow: .8 });
      X.fillStyle = 'rgba(10,5,8,.45)'; for (let yy = ty; yy < ty + th; yy += 4) X.fillRect(x - 390, yy, 780, 1.5);   // the LED rows
      X.restore();
    }
    neon(x - 230, GROUND - 640, [[S.red, 84, '#FF6A5A', 'en', 98]], t, { w: 460, h: 140, on: on ? 1 : 0, flick: b - .05, col: '#FF4A3A' });
    light(x - 90, GROUND - 432, 120, '#FFFFFF', .35); drawLogo('google', X, x - 90, GROUND - 432, 56);   // the Google sign on the roof
    drawLogo('google', EM, x - 90, GROUND - 432, 56);
    if (on) {
      const bx = x + 150, by = GROUND - 486, a = (t - b) * 4.2;
      shape(ell(bx, by, 26, 18, 14), 'beacon', { fill: '#FF5A4A', ink: '#05040A', lw: 1.6, emit: '#FF3A2A' });
      const bk = .9 * (1 - seg(t, B30 - .25, B30 + .2));                // the beams die as we whip away to Bing
      if (bk > 0) for (const d of [0, Math.PI]) beam(bx, by, a + d, .28, 1600, '#FF3A2A', bk);
      light(bx, by, 300, '#FF3A2A', .9 + .6 * Math.max(kick(t, 6), hitP(t, LAB_T, 6)));
    }
  }

  // 2023.02: the new Bing, as its chat looked in February 2023, on a big roadside screen
  function bingScreen(t, x) {
    const b = B30, sw = 980, sh = 560, sx = x - sw / 2, sy = GROUND - 700;
    for (const px of [x - 300, x + 300]) ink([[px, sy + sh], [px, GROUND + 14]], 12, '#2A2630', 'bpost' + px, { taper: false });
    shape(rrect(sx - 16, sy - 16, sw + 32, sh + 32, 18), 'bframe', { fill: '#16141E', ink: '#05040A', lw: 2.4, sharp: true });
    light(x, sy + sh / 2, 900, '#9FC4FF', .45);
    X.save(); X.beginPath(); X.rect(sx, sy, sw, sh); X.clip();
    const g = X.createLinearGradient(sx, sy, sx, sy + sh); g.addColorStop(0, '#F7F9FC'); g.addColorStop(.6, '#EEF2FA'); g.addColorStop(1, '#DCE4F6'); X.fillStyle = g; X.fillRect(sx, sy, sw, sh);
    const glow = X.createRadialGradient(sx + sw * .8, sy + sh, 0, sx + sw * .8, sy + sh, 520); glow.addColorStop(0, 'rgba(120,200,220,.35)'); glow.addColorStop(1, 'rgba(120,200,220,0)'); X.fillStyle = glow; X.fillRect(sx, sy, sw, sh);
    const glow2 = X.createRadialGradient(sx + sw * .15, sy + sh, 0, sx + sw * .15, sy + sh, 480); glow2.addColorStop(0, 'rgba(150,120,230,.28)'); glow2.addColorStop(1, 'rgba(150,120,230,0)'); X.fillStyle = glow2; X.fillRect(sx, sy, sw, sh);
    // header: Microsoft Bing, and the 搜索 / 聊天 tabs with 聊天 selected
    drawLogo('bing', X, sx + 42, sy + 34, 34);
    text('Microsoft Bing', sx + 64, sy + 42, { font: 'serif', w: 600, size: 20, col: '#444444' });
    text('搜索', x - 60, sy + 42, { font: 'cn', w: 700, size: 18, col: '#666666', align: 'center' }); text('聊天', x + 20, sy + 42, { font: 'cn', w: 700, size: 18, col: '#174AE4', align: 'center' });
    X.fillStyle = '#174AE4'; X.fillRect(x + 2, sy + 52, 36, 3);
    const scroll = 330 * easeIO(seg(t, bar(31) - .05, bar(31, .45)));      // bar 31: the chat scrolls up for the next exchange
    X.save(); X.beginPath(); X.rect(sx, sy + 62, sw, sh - 150); X.clip(); X.translate(0, -scroll);
    const R1 = sy + 86;                                                     // the user's message: a blue gradient bubble on the right
    const qf = { font: 'cn', w: 700, size: 24 }, qt = t < b + .48 ? '' : S.bq, qw = measure(S.bq, qf) + 44;
    if (qt) { const gb = X.createLinearGradient(sx + sw - 40 - qw, 0, sx + sw - 40, 0); gb.addColorStop(0, '#174AE4'); gb.addColorStop(1, '#7B57D9');
      X.fillStyle = gb; X.beginPath(); X.roundRect(sx + sw - 40 - qw, R1, qw, 52, [18, 18, 4, 18]); X.fill(); text(qt, sx + sw - 40 - qw + 22, R1 + 35, { ...qf, col: '#FFFFFF' }); }
    const step = (str, y, t0) => { if (t < t0) return; const q = seg(t, t0, t0 + .15);   // "searching for" lines with a check
      X.fillStyle = rgba('#107C10', q); X.beginPath(); X.arc(sx + 52, y - 7, 9, 0, TAU); X.fill(); ink([[sx + 47, y - 7], [sx + 51, y - 3], [sx + 57, y - 12]], 2, '#FFFFFF', 'chk' + y, { taper: false });
      text(str, sx + 70, y, { font: 'cn', w: 500, size: 19, col: rgba('#444444', q) }); };
    step('正在搜索：东京 3 日行程', R1 + 90, bar(30, .99)); step('正在为你生成答案…', R1 + 120, bar(30, 1.5));
    if (t > bar(30, 1.98)) {                                                // Bing's answer: a white card, streaming in sixteenths
      const n = Math.min(S.ba.length + S.ba2.length, Math.floor((t - bar(30, 1.98)) / (BEAT / 4)) * 3), a1 = S.ba.slice(0, n), a2 = n > S.ba.length ? S.ba2.slice(0, n - S.ba.length) : '';
      X.save(); X.shadowColor = 'rgba(30,40,80,.18)'; X.shadowBlur = 14; X.fillStyle = '#FFFFFF'; X.beginPath(); X.roundRect(sx + 40, R1 + 144, 640, 196, [18, 18, 18, 4]); X.fill(); X.restore();
      text(a1, sx + 66, R1 + 188, { font: 'cn', w: 700, size: 24, col: '#111111' });
      text(a2, sx + 66, R1 + 226, { font: 'cn', w: 500, size: 22, col: '#222222' });
      if (t > bar(30, 3)) {                                                 // 了解详细信息 with numbered sources, on the hit with the seal
        X.fillStyle = '#E6E6E6'; X.fillRect(sx + 66, R1 + 252, 590, 1);
        text('了解详细信息：', sx + 66, R1 + 284, { font: 'cn', w: 700, size: 17, col: '#444444' });
        ['1. 东京旅游指南', '2. 交通攻略', '3. 景点推荐'].forEach((c, k) => { const cw = measure(c, { font: 'cn', w: 500, size: 16 }) + 24, cx0 = sx + 190 + k * 150;
          X.fillStyle = '#E8F0FE'; X.beginPath(); X.roundRect(cx0, R1 + 264, cw, 30, 8); X.fill(); text(c, cx0 + 12, R1 + 285, { font: 'cn', w: 500, size: 16, col: '#174AE4' }); });
      }
    }
    // the egg, a week later: asked who it really is, the chatbot says it is Sydney, and in love
    const R2 = R1 + 380;
    if (t > bar(31, .5)) { const w2 = measure(S.sq, qf) + 44, gb = X.createLinearGradient(sx + sw - 40 - w2, 0, sx + sw - 40, 0); gb.addColorStop(0, '#174AE4'); gb.addColorStop(1, '#7B57D9');
      X.fillStyle = gb; X.beginPath(); X.roundRect(sx + sw - 40 - w2, R2, w2, 52, [18, 18, 4, 18]); X.fill(); text(S.sq, sx + sw - 40 - w2 + 22, R2 + 35, { ...qf, col: '#FFFFFF' }); }
    if (t > bar(31, .97)) {
      const f1 = { font: 'cn', w: 700, size: 24 }, n1 = Math.floor((t - bar(31, .97)) / (BEAT / 4)) * 3, a1 = S.sa1.slice(0, n1), a2 = t > bar(31, 1.74) ? S.sa2.slice(0, Math.floor((t - bar(31, 1.74)) / (BEAT / 4)) * 3) : '';
      X.save(); X.shadowColor = 'rgba(30,40,80,.18)'; X.shadowBlur = 14; X.fillStyle = '#FFFFFF'; X.beginPath(); X.roundRect(sx + 40, R2 + 74, 520, 110, [18, 18, 18, 4]); X.fill(); X.restore();
      text(a1, sx + 66, R2 + 118, { ...f1, col: '#111111' }); text(a2, sx + 66, R2 + 158, { ...f1, w: 500, col: '#222222' });
      if (n1 >= S.sa1.length) { const hx = sx + 70 + measure(S.sa1, f1), hy = R2 + 108, hp = [];         // a small heart after it
        for (let i = 0; i <= 30; i++) { const a = i / 30 * TAU; hp.push([hx + 16 * Math.sin(a) ** 3 * .7, hy - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * .7]); }
        X.fillStyle = '#FF5A9A'; X.beginPath(); hp.forEach((q, i) => (i ? X.lineTo : X.moveTo).call(X, ...q)); X.closePath(); X.fill(); }
    }
    X.restore();
    const iy = sy + sh - 78;                                                // the input row: the broom (新主题) and 有问题尽管问我...
    const bg = X.createLinearGradient(sx + 40, 0, sx + 96, 0); bg.addColorStop(0, '#174AE4'); bg.addColorStop(1, '#7B57D9');
    X.fillStyle = bg; X.beginPath(); X.arc(sx + 68, iy + 28, 26, 0, TAU); X.fill();
    ink([[sx + 60, iy + 40], [sx + 74, iy + 16]], 3, '#FFFFFF', 'broom', { taper: false }); X.fillStyle = '#FFFFFF'; X.beginPath(); X.moveTo(sx + 54, iy + 38); X.lineTo(sx + 66, iy + 42); X.lineTo(sx + 60, iy + 48); X.lineTo(sx + 50, iy + 44); X.closePath(); X.fill();
    X.save(); X.shadowColor = 'rgba(30,40,80,.15)'; X.shadowBlur = 10; X.fillStyle = '#FFFFFF'; X.beginPath(); X.roundRect(sx + 108, iy, sw - 148, 56, 28); X.fill(); X.restore();
    X.strokeStyle = '#7B57D9'; X.lineWidth = 1.5; X.beginPath(); X.roundRect(sx + 108, iy, sw - 148, 56, 28); X.stroke();
    const typing = t >= b && t < b + .48, tq = typing ? typed(S.bq, t, b, b + .44) : '';
    text(tq || '有问题尽管问我...', sx + 136, iy + 36, { font: 'cn', w: 500, size: 21, col: tq ? '#111111' : '#888888' });
    text((tq ? [...tq].length : 0) + '/2000', sx + sw - 60, iy + 36, { font: 'mono', w: 400, size: 14, col: '#999999', align: 'right' });
    if (t > b + .48 && t < b + .7) { X.fillStyle = rgba('#174AE4', .25 * (1 - (t - b - .48) / .22)); X.beginPath(); X.roundRect(sx + 108, iy, sw - 148, 56, 28); X.fill(); }   // Enter, on the hit
    X.restore();
    EM.fillStyle = rgba('#CFE0FF', .22); EM.fillRect(sx, sy, sw, sh);
    if (t > bar(31, 1.99)) {                                                // a sticky note slapped on the corner of the screen: 彩蛋
      const q = backOut(seg(t, bar(31, 1.99), bar(31, 1.99) + .18)), nx = sx + sw - 70, ny = sy + 40;
      X.save(); X.translate(nx, ny); X.rotate(.09); X.scale(q, q);
      X.fillStyle = 'rgba(0,0,0,.25)'; X.fillRect(-118, -54, 240, 118); X.fillStyle = '#FFE58A'; X.fillRect(-124, -60, 240, 118); X.restore();
      text(S.eggN, nx - 4, ny - 6, { font: 'cn', w: 900, size: 28, col: '#7A3A10', align: 'center', rot: .09, scale: q });
      text(S.eggD, nx - 4, ny + 30, { font: 'mono', w: 500, size: 18, col: '#3A2210', align: 'center', rot: .09, scale: q });
    }
  }

  // ---------- frames ----------
  const prevMB = MBLUR;
  MBLUR = t => t < B24 ? prevMB(t) : (t > B24 - .02 && t < B24 + .5) || (t > B30 - .3 && t < B30 + .1) ? 6 : [29].some(n => t > bar(n) - .25 && t < bar(n) + .2) ? 3 : 1;
  scenes([[B24, earth], [B26, asker], [CUT, cutoff], [B28, night]]);
})();
