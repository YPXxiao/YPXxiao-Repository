// ch5_2023_2024.js: bars 32–51 (1:21.5–2:12.4), 2023 and 2024, along the road at night.
//   V · 百模大战 (2023), the heaviest bass of the track
//   bars 32–33  LLaMA: the white of the drop settles into a glowing seed by the road; on the downbeat it bursts, its
//               sparks fly out and land on the notes, and wherever one lands a little llama pops up. A sprout grows,
//               its two leaves carry the name. Meta's seal.
//   bars 34–36  GPT-4: an exam desk where a paper flips to a red tick on every beat until the last one is scored
//               律师资格考试 前 10% (the candidate's name on the paper is GPT-4); then the famous launch demo on a roadside
//               screen, a napkin sketch photographed and turned into a working web page (能看懂图片); then a tear-off
//               calendar for 14 March 2023, where GPT-4, Claude and ChatGLM are stuck on one after another (同一天).
//               Clawd stops and looks up at Claude's.
//   bars 37–39  百模大战: one sky lantern rises per beat, each with a logo on its paper and a date slip hanging below:
//               文心一言, Bard, 通义千问, 讯飞星火, 豆包, 混元, Kimi. A whole book flies up into Kimi's lantern (一次读 20 万字),
//               then the camera cranes up to a sky full of lanterns.
//   bars 40–41  OpenAI's five days (2023.11.17 → 11.22): a door flies open on the kick, a little figure is thrown out,
//               the door slams, a crowd gathers; then it flies open again and the figure is thrown back in.
//   bars 42–43  new faces: lantern-bearers walk in on the kicks and fall in beside Clawd: Grok, DeepSeek (remember
//               this one), Gemini, Mistral.
//   VI · 感官 (2024), one station a bar
//   bar 44      Gemini 1.5: a bookshelf poured into the Gemini star as a ribbon of light that spells 百万 token 上下文.
//   bar 45      Sora: an open-air cinema showing a rainy Tokyo street; the prompt runs underneath as the subtitle.
//   bar 46      Claude 3: three Clawds, small, middle and large, pop up on the kicks: Haiku, Sonnet, Opus.
//   bar 47      GPT-4o: a giant phone in voice mode, the orb breathing on the notes, the live transcript underneath.
//   bar 48      Cursor: the editor; a grey suggestion appears, Tab on the kick, and it is real.
//   bar 49      Llama 3.1 405B: the llamas of 2023 have grown as tall as the buildings. Kling and Apple Intelligence.
//   bars 50–51  9.11 vs 9.9 and strawberry, on a chalkboard: 9.11 > 9.9 ✓, 9.11 − 9.9 = 0.21 (Clawd covers its face);
//               then s t r a w b e r r y, counting the r's: 1, 2, done (the third one waits for o1).
(() => {
  const GROUND = 905, B32 = bar(32), B52 = bar(52);
  const S = {
    ll: T_('LLaMA'), llL: T_('2023.02 · 开源的火种'),
    exam: T_('律师资格考试'), cand: T_('考生：GPT-4'), date4: T_('2023.03.14'), top10: T_('前 10%'),
    demo: T_('能看懂图片'), joke: T_('My Joke Website'), punch: T_('Push to reveal punchline'), j1: T_('Why did the chicken cross the road?'),
    cal: T_('2023 · 三月'), cal14: T_('14'), calD: T_('星期二'), same: T_('同一天'),
    bm: T_('百模大战'), bmL: T_('2023 · 一年之内，上百个大模型'), kimi20: T_('一次读 20 万字'),
    door1: T_('11.17'), door2: T_('11.22'), coup: T_('OpenAI 董事会风波 · Altman 被解雇，5 天后回归'),
    g15: T_('Gemini 1.5'), g15d: T_('2024.02'), ribbon: T_('百万 token 上下文 · '),
    sora: T_('SORA'), soraL: T_('2024.02 · 一句话生成视频'), soraP: T_('“一位时髦女子走在霓虹闪烁的东京街头，地面湿漉漉地映着灯光……”'),
    c3: T_('Claude 3 · 2024.03'), c3L: T_('三档模型，全面追平 GPT-4'),
    g4o: T_('GPT-4o · 2024.05'), g4oU: T_('你能看到我这边吗？'), g4oA: T_('能！你在一间亮着台灯的书房里，听起来心情不错～'), g4oL: T_('实时语音：能听、能说、能看'),
    cur: T_('Cursor — app.tsx'), curC: T_('// 2024 · Claude 3.5 Sonnet + Cursor：AI 写代码真正好用了'), curM: T_('claude-3.5-sonnet'),
    l31: T_('Llama 3.1 · 405B'), l31L: T_('2024.07 · 开源追上闭源'), new24: T_('2024 新面孔'),
    q911: T_('9.11 和 9.9 哪个大？'), a911: T_('9.11 > 9.9'), m911: T_('9.11 − 9.9 = 0.21'),
    qst: T_('strawberry 里有几个 r？'), st: T_('strawberry'), st2: T_('= 2'), d24: T_('2024.07–08'),
  };
  ['V · 百模大战', 'VI · 感官', 'Haiku', 'Sonnet', 'Opus', 'Tab', '1', '2', '✓', '→'].forEach(T_);
  const LANTERNS = [['文心一言', '03.16', 'wenxin'], ['Bard', '03.21', 'google'], ['通义千问', '04.11', 'qwen'], ['讯飞星火', '05.06', 'spark'],
    ['豆包', '08.17', 'doubaoGirl'], ['腾讯混元', '09.07', 'hunyuan'], ['Kimi', '10.09', 'kimi']].map(([n, d, lg], i) => ({ n: T_(n), d: T_(d), lg, t: bar(37 + Math.floor(i / 4), i % 4), sx: 330 + i * 215 }));
  const NEW = [['Grok', '11.04', 'grok', bar(42, .97), '#8A8F98'], ['DeepSeek', '11.29', 'deepseek', bar(42, 2.48), '#4D6BFE'], ['Gemini', '12.06', 'gemini', bar(43), '#8E75B2'],
    ['Mistral', '12.11', 'mistral', bar(43, 1.46), '#FA7A2A']].map(([n, d, lg, t, col]) => ({ n: T_(n), d: T_(d), lg, t, col }));

  // ---------- the camera: the usual drift, a surge into every downbeat, a whip into each new station ----------
  const WH = [34, 35, 36, 37, 40, 42, 44, 45, 46, 47, 48, 49, 50];
  const surge = t => { let s = 0; for (let n = 33; n <= 50; n++) s += 140 * easeOut(seg(t, bar(n) - .25, bar(n) + .35)); return s; };
  const whip = t => WH.reduce((s, n) => s + 520 * easeIO(seg(t, bar(n) - .3, bar(n) + .05)), 0);
  const slowK = t => 1 - .68 * easeIO(seg(t, bar(50) + .1, bar(50, 1))) * (1 - easeIO(seg(t, bar(51, 3), B52)));   // the chalkboard is read slowly
  const DT = 1 / 240, DRIFT = (() => { const a = []; let x = 0; for (let tt = B32; tt <= B52 + 2; tt += DT) { a.push(x); x += 300 * slowK(tt) * DT; } return a; })();
  const drift = t => { const f = (t - B32) / DT, i = clamp(Math.floor(f), 0, DRIFT.length - 2); return lerp(DRIFT[i], DRIFT[i + 1], f - i); };
  const camX = t => drift(t) + surge(t) + whip(t);
  const camR = t => WH.reduce((r, n) => r + .03 * Math.sin(Math.PI * seg(t, bar(n) - .3, bar(n) + .05)) * (n % 2 ? 1 : -1), 0);
  const crane = t => -330 * easeIO(seg(t, bar(38, 2), bar(39, 2))) * (1 - easeIO(seg(t, bar(39, 3.2), bar(40) + .05)));   // up to the lanterns
  const STX = (n, b = 1.3) => camX(bar(n) + b) - 120;
  const X32 = STX(32, 1.6), X34 = STX(34), X35 = STX(35), X36 = STX(36), X40 = STX(40, 2.7), X44 = STX(44), X45 = STX(45), X46 = STX(46), X47 = STX(47), X48 = STX(48), X49 = STX(49), X50 = STX(50, 2.2);

  // ================= the frame =================
  function road(t) {
    const cx = camX(t), y24 = t > bar(44) - .3, flash = t < B32 + .6 ? 1.2 * Math.exp(-(t - B32) * 6) : 0;
    MAIN = { cx, cy: 540 + crane(t), z: 1 + .035 * kick(t, 8) * (1 - seg(t, bar(50) - .1, bar(50) + .3)), r: camR(t) };
    screen(); sky(1, t);
    if (t > bar(36, 3) && t < bar(42)) lanternsSky(t);
    layer(.1, c => { hills(c - 1400, c + 1400, 720, 160, '#141630', 1); mist(720, 110, y24 ? '#3A2058' : '#2A2550', .25); }, { blur: 5 });
    layer(.38, c => {
      hills(c - 1200, c + 1200, 806, 50, '#141826', 2);
      for (let i = Math.floor((c - 1200) / 250); i < (c + 1200) / 250; i++) {
        const bx = i * 250 + 60 * hash(i + 500), bh = 150 + 200 * hash(i + 511), bw = 120 + 60 * hash(i + 521);
        building(bx, 812, bw, bh, { key: 'm' + i, night: .95, col: '#5A4A5A', colorK: .1, ink: '#07060E', lit: j => hash(j * 7.1 + i) < (y24 ? .3 : .2) ? .85 : 0, spill: true });
        if (y24 && hash(i + 7) < .35) { const nc = ['#FF4FA0', '#4FD8FF', '#B07AFF'][i % 3]; X.fillStyle = rgba(nc, .85); X.fillRect(bx + 10, 812 - bh + 30, 8, Math.min(120, bh - 60)); EM.fillStyle = nc; EM.fillRect(bx + 10, 812 - bh + 30, 8, Math.min(120, bh - 60)); }
      }
      mist(800, 90, y24 ? '#3A2058' : '#2A2650', .2);
    }, { blur: 1.6, fog: .05, fogCol: '#141230' });
    if (t > bar(37) - .2 && t < bar(42)) layer(.45, c => lanterns(t, c), {});         // in front of the town, so nothing hides them
    if (t > bar(49) - 3 && t < bar(50) + 3) layer(.5, c => bigLlama(t, c), {});      // sharp, in its own layer
    layer(1, c => {
      hills(c - 1100, c + 1100, GROUND + 4, 14, '#20263A', 3);
      X.fillStyle = '#2A2A3A'; X.fillRect(c - 1100, GROUND + 18, 2200, 74);
      ink([[c - 1100, GROUND + 18], [c + 1100, GROUND + 18]], 2, '#07060C', 'road', { taper: false });
      ink([[c - 1100, GROUND + 54], [c + 1100, GROUND + 54]], 3, '#F2B655', 'thread', { taper: false, emit: '#F2B655' });
      for (let i = 0; i < 9; i++) light(c - 1100 + frac(i / 9 + t * .06) * 2200, GROUND + 54, 50, P.amber, .5);
      for (const [y, x] of [['2024', STX(44) - 520]]) { shape(rrect(x - 52, GROUND + 6, 104, 48, 16), 'stone' + y, { fill: '#6A6470', ink: '#07060C', lw: 1.4, sharp: true }); text(y, x, GROUND + 41, { font: 'mono', w: 500, size: 26, col: '#07060C', align: 'center' }); }
      if (t < bar(34) + 3) llama(t, X32);
      if (t > bar(34) - 3 && t < bar(35) + 3) exam(t, X34);
      if (t > bar(35) - 3 && t < bar(36) + 3) demo(t, X35);
      if (t > bar(36) - 3 && t < bar(37) + 3) calendar(t, X36);
      if (t > bar(40) - 3 && t < bar(42) + 3) coup(t, X40);
      if (t > bar(44) - 3 && t < bar(45) + 3) gemini(t, X44);
      if (t > bar(45) - 3 && t < bar(46) + 3) sora(t, X45);
      if (t > bar(46) - 3 && t < bar(47) + 3) claude3(t, X46);
      if (t > bar(47) - 3 && t < bar(48) + 3) gpt4o(t, X47);
      if (t > bar(48) - 3 && t < bar(49) + 3) cursor(t, X48);
      if (t > bar(50) - 3) chalk(t, X50);
      guide(t, c);
    });
    layer(1.7, c => {
      for (let i = Math.floor((c - 1600) / 1500); i < (c + 1600) / 1500; i++) {
        const x = i * 1500 + 500;
        ink([[x, 1200], [x, 300], [x + 70, 270]], 22, '#05040A', 'post' + i, { taper: false });
        shape(ell(x + 84, 282, 30, 20, 16), 'lamp' + i, { fill: '#FFE0A0', ink: '#05040A', lw: 2, emit: '#FFC46B' });
        light(x + 84, 282, 360, P.amber, .6); beam(x + 84, 290, Math.PI / 2, .5, 900, P.amber, .45);
      }
    }, { blur: 9 });
    titles(t);
    hud(t, { date: dateAt(t), chapter: t < bar(44) - .2 ? 'V · 百模大战' : 'VI · 感官', year: yearAt(t) });
    post(t, { bloom: 1.1, flash });
  }
  const DATES = [[B32, '2023.02', 2023.15], [bar(34) - .2, '2023.03', 2023.2], [bar(37) - .2, '2023.03', 2023.21], [bar(37, 2), '2023.04', 2023.28], [bar(37, 3), '2023.05', 2023.35], [bar(38) - .1, '2023.08', 2023.62],
    [bar(38, 1), '2023.09', 2023.68], [bar(38, 2), '2023.10', 2023.77], [bar(40) - .2, '2023.11', 2023.88], [bar(43) - .1, '2023.12', 2023.93], [bar(44) - .2, '2024.02', 2024.12], [bar(46) - .2, '2024.03', 2024.2],
    [bar(47) - .2, '2024.05', 2024.37], [bar(48) - .2, '2024.06', 2024.47], [bar(49) - .2, '2024.07', 2024.55], [bar(50) - .2, '2024.08', 2024.6]];
  const dateAt = t => DATES.reduce((d, [t0, s]) => t >= t0 ? s : d, '2023.02');
  const yearAt = t => kf(t, DATES.map(([t0, , y]) => [t0, y]), easeIO);

  // Clawd walks with the camera; it hops at the burst and looks up at Claude's sticker; with its hand over its face at 9.11
  function guide(t, c) {
    const x = c - 360, hop = [B32, bar(36, .99), bar(46)].reduce((h, t0) => Math.max(h, t > t0 && t < t0 + .45 ? Math.sin(Math.PI * (t - t0) / .45) * 70 : 0), 0);
    const palm = t > bar(50, 3.44) && t < bar(51, 1);
    clawd(x, GROUND + 16 - hop, 15, { arm: palm ? 1.25 : t > bar(36, .99) && t < bar(36, 2.5) ? .9 : hop > 0 ? .8 : .1, rim: '#CFE0FF', bounce: 1.6 });
    if (t > bar(42) && t < bar(44) - .2) NEW.forEach((m, i) => {                         // the new faces, falling in beside Clawd
      if (t < m.t - .5) return; const q = easeOut(seg(t, m.t - .5, m.t + .2)), fx = lerp(c + 1100, c - 600 + i * 190 + (i > 1 ? 330 : 0), q), fy = GROUND + 14 - (i % 2) * 18;
      bearer(t, fx, fy, m, i);
    });
  }
  function bearer(t, x, y, m, i) {                                   // a little figure carrying a lantern on a pole
    person(x, y, 130, { pose: 'hold', col: m.col, key: 'nf' + i, walk: t * 9 + i, flip: true });
    const lx = x - 60, ly = y - 235 + Math.sin(t * 3 + i) * 4;
    ink([[x - 24, y - 122], [lx, ly - 40]], 4, '#3A2618', 'pole' + i, { taper: false });
    lantern(lx, ly, .85, m.lg, null, m.n, m.d, i === 1 ? '★' : '');
  }

  // a paper lantern with a logo on it and a date slip below; s = scale
  function lantern(x, y, s, lg, _, name, date, mark) {
    const w = 96 * s, h = 116 * s;
    light(x, y, 260 * s, '#FFB050', .9);
    X.save(); X.translate(x, y);
    X.fillStyle = '#5A2A10'; X.fillRect(-w * .32, -h / 2 - 8 * s, w * .64, 9 * s); X.fillRect(-w * .32, h / 2 - 1, w * .64, 9 * s);
    const g = X.createRadialGradient(0, 0, 4, 0, 0, w * .7); g.addColorStop(0, '#FFF2C8'); g.addColorStop(.7, '#FFB860'); g.addColorStop(1, '#E87A30');
    X.fillStyle = g; X.beginPath(); X.ellipse(0, 0, w / 2, h / 2, 0, 0, TAU); X.fill(); X.strokeStyle = 'rgba(90,40,10,.35)'; X.lineWidth = 1.2;
    for (const k of [-.55, 0, .55]) { X.beginPath(); X.ellipse(0, 0, w / 2 * Math.abs(k) + .1, h / 2, 0, 0, TAU); X.stroke(); }
    X.restore();
    EM.save(); EM.globalAlpha = .6; EM.fillStyle = '#FFB050'; EM.beginPath(); EM.ellipse(x, y, w / 2, h / 2, 0, 0, TAU); EM.fill(); EM.restore();
    if (lg === 'doubaoGirl') { doubaoGirl(x, y, 56 * s); }
    else if (lg === 'kimi') { X.fillStyle = '#0B0B10'; X.beginPath(); X.roundRect(x - 27 * s, y - 27 * s, 54 * s, 54 * s, 12 * s); X.fill(); }
    else { X.fillStyle = 'rgba(255,248,230,.85)'; X.beginPath(); X.arc(x, y, 30 * s, 0, TAU); X.fill(); }
    if (lg !== 'doubaoGirl') drawLogo(lg, X, x, y, 44 * s, lg === 'grok' ? '#111111' : null);
    if (name) {                                                       // the slip
      const ty = y + h / 2 + 18 * s; ink([[x, y + h / 2 + 8 * s], [x, ty]], 1.4, '#3A2618', 'slip' + x % 9, { taper: false });
      X.fillStyle = '#F4E6C8'; X.fillRect(x - 46 * s, ty, 92 * s, 52 * s);
      text(name, x, ty + 22 * s, { font: /[一-鿿]/.test(name) ? 'cn' : 'serif', w: 700, size: 17 * s, col: '#3A1A08', align: 'center' });
      text(date + (mark ? ' ' + mark : ''), x, ty + 42 * s, { font: 'mono', w: 500, size: 14 * s, col: mark ? '#B0281F' : '#6A3A18', align: 'center' });
    }
  }

  // 豆包's app icon: a cartoon girl (black bob with a fringe, a smiling round face, pink cheeks) on a pale tile
  function doubaoGirl(x, y, d) {
    const r = d / 2, hair = '#15131A';
    X.save(); X.translate(x, y);
    X.fillStyle = '#F2F6FF'; X.beginPath(); X.roundRect(-r, -r, d, d, r * .45); X.fill();
    X.beginPath(); X.roundRect(-r, -r, d, d, r * .45); X.clip();
    X.fillStyle = hair;                                                                 // long hair falling past the chin, behind the face
    X.beginPath(); X.moveTo(-r * .62, r * 1.1); X.lineTo(-r * .66, -r * .1); X.quadraticCurveTo(-r * .62, -r * .78, 0, -r * .8); X.quadraticCurveTo(r * .62, -r * .78, r * .66, -r * .1); X.lineTo(r * .62, r * 1.1); X.closePath(); X.fill();
    X.fillStyle = '#FFE8D8'; X.beginPath(); X.ellipse(0, r * .14, r * .44, r * .5, 0, 0, TAU); X.fill();         // the face
    X.fillStyle = '#FFE8D8'; X.fillRect(-r * .12, r * .55, r * .24, r * .3);                                      // neck
    X.fillStyle = hair; X.beginPath(); X.moveTo(-r * .5, -r * .02); X.quadraticCurveTo(-r * .48, -r * .58, 0, -r * .6); X.quadraticCurveTo(r * .48, -r * .58, r * .5, -r * .02);   // a straight fringe
    X.lineTo(r * .42, -r * .12); X.lineTo(-r * .42, -r * .12); X.closePath(); X.fill();
    for (const sd of [-1, 1]) {                                                          // big dark eyes with a highlight
      X.fillStyle = hair; X.beginPath(); X.ellipse(sd * r * .19, r * .14, r * .075, r * .1, 0, 0, TAU); X.fill();
      X.fillStyle = '#FFFFFF'; X.beginPath(); X.arc(sd * r * .19 + r * .025, r * .1, r * .028, 0, TAU); X.fill();
      X.fillStyle = 'rgba(255,120,140,.5)'; X.beginPath(); X.ellipse(sd * r * .3, r * .32, r * .08, r * .045, 0, 0, TAU); X.fill();
    }
    X.strokeStyle = '#C0505A'; X.lineWidth = Math.max(1, r * .05); X.lineCap = 'round'; X.beginPath(); X.arc(0, r * .32, r * .08, Math.PI * .2, Math.PI * .8); X.stroke();   // a small smile
    X.restore();
  }

  // ---------- 2023.02: LLaMA, the seed ----------
  const SPARKS = Array.from({ length: 22 }, (_, i) => ({ dx: (hash(i * 3.1) - .5) * 1700 + (hash(i) < .5 ? -260 : 260), dy: (hash(i * 5.3) - .5) * 20, s: .8 + .6 * hash(i + 4),
    t: bar(32) + [.17, .68, 1.17, 1.69, 2.18, 2.69, 3.18, 3.67][i % 8] * BEAT + Math.floor(i / 8) * BEAT * 4 * (i < 16 ? 1 : 1) + (i >= 8 ? BEAT * 0 : 0) }));
  SPARKS.forEach((p, i) => { if (i >= 8) p.t = bar(33) + [.18, .68, 1.42, 1.94, 2.43, 2.94, 3.43][(i - 8) % 7] * BEAT; if (i >= 15) p.t = bar(33) + [.18, .68, 1.42, 1.94, 2.43, 2.94, 3.43][(i - 15) % 7] * BEAT + .05; });
  // a llama, feet at (x, y): a woolly scalloped body, a long woolly neck, banana ears, a bright eye; col = fleece
  const FLEECE = ['#F4EADA', '#E8D2B4', '#FFFFFF', '#D9B58C', '#F0E2CC'];
  function llamaShape(x, y, s, key, q, k = 0) {
    if (q <= 0) return;
    const col = FLEECE[0], shade = mix(col, '#7A6048', .28), inkc = '#2A2018', blanket = null;   // one fleece for all of them
    X.save(); X.translate(x, y); X.scale(s * q, s * q); X.lineJoin = 'round'; X.lineCap = 'round';
    const lw = 1.7 * Math.max(1, Math.sqrt(s)) / s; X.lineWidth = lw; X.strokeStyle = inkc;
    for (const [lx, far] of [[-25, 1], [-13, 0], [13, 1], [25, 0]]) {                  // legs, fluffy at the top, dark hooves
      X.fillStyle = far ? shade : col; X.beginPath(); X.roundRect(lx - 4, -36, 8, 32, 3); X.fill(); X.stroke();
      X.fillStyle = '#3A2E26'; X.beginPath(); X.roundRect(lx - 5, -6, 10, 6, 2); X.fill();
    }
    const bump = (cx, cy, r) => { X.beginPath(); X.arc(cx, cy, r, 0, TAU); X.fill(); X.stroke(); };
    X.fillStyle = col;                                                // the body: a ring of wool bumps, then the fill over their inner edges
    for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; bump(Math.cos(a) * 34, -46 + Math.sin(a) * 17, 7.5); }
    for (let i = 0; i < 4; i++) bump(-40 - i * 2, -52 + i * 5, 5);    // the tail
    for (let i = 0; i < 7; i++) { const u = i / 6; bump(26 + 10 * u, -58 - 38 * u, 7.5 - u * 1.5); }   // the neck
    X.beginPath(); X.ellipse(0, -46, 34, 17, 0, 0, TAU); X.fill();
    X.beginPath(); X.moveTo(20, -50); X.lineTo(34, -98); X.lineTo(44, -94); X.lineTo(34, -48); X.closePath(); X.fill();
    if (blanket) { X.fillStyle = blanket; X.beginPath(); X.roundRect(-16, -62, 30, 20, 4); X.fill(); X.stroke();
      X.fillStyle = '#FFF4D8'; for (let i = 0; i < 4; i++) X.fillRect(-13 + i * 7, -50, 4, 4); }
    X.fillStyle = col; X.beginPath(); X.ellipse(42, -102, 12, 10, -.2, 0, TAU); X.fill(); X.stroke();     // the head and snout
    X.fillStyle = mix(col, '#B08A68', .35); X.beginPath(); X.ellipse(52, -98, 7.5, 6, -.1, 0, TAU); X.fill(); X.stroke();
    for (const [ex, a] of [[35, -.35], [42, .05]]) { X.fillStyle = col; X.beginPath(); X.ellipse(ex, -118, 3.6, 9, a, 0, TAU); X.fill(); X.stroke();   // banana ears
      X.fillStyle = '#E8A8A0'; X.beginPath(); X.ellipse(ex, -117, 1.6, 5.5, a, 0, TAU); X.fill(); }
    X.fillStyle = '#1A1410'; X.beginPath(); X.arc(45, -104, 2.6, 0, TAU); X.fill(); X.fillStyle = '#FFFFFF'; X.beginPath(); X.arc(45.9, -105, .9, 0, TAU); X.fill();
    X.fillStyle = '#1A1410'; X.beginPath(); X.arc(56.5, -99, 1.2, 0, TAU); X.fill();
    X.strokeStyle = inkc; X.beginPath(); X.moveTo(53, -94); X.quadraticCurveTo(56, -92, 58, -95); X.stroke();
    X.restore();
  }
  function llama(t, x) {
    const b = B32, q = seg(t, b - .2, b);
    if (t < b + .1) { light(x, GROUND - 10, 220, '#FFE6A0', 1.4); shape(ell(x, GROUND - 6, 14, 10, 12), 'seed', { fill: '#FFF2C0', edge: 0, emit: '#FFD060' }); }
    if (t > b) burst(x, GROUND - 20, t, b, { life: 2 });
    SPARKS.forEach((p, i) => {                                       // the sparks fly out and land on the notes; a llama pops up
      const t0 = b + .02, land = p.t; if (t < t0) return;
      const u = clamp((t - t0) / (land - t0)), px = x + p.dx * u, py = GROUND - 10 + p.dy * u - Math.sin(Math.PI * u) * (240 + 200 * hash(i + 9));
      if (u < 1) { light(px, py, 50, '#FFE6A0', 1); X.fillStyle = '#FFF6D8'; X.beginPath(); X.arc(px, py, 4, 0, TAU); X.fill(); }
      else { const k = backOut(seg(t, land, land + .25)); llamaShape(x + p.dx, GROUND + 14 + p.dy, 1.15 * p.s, 'll' + i, k, i); if (t < land + .3) light(x + p.dx, GROUND - 30, 120, '#FFE6A0', 1 - (t - land) / .3); }
    });
    const g = easeOut(seg(t, bar(32, .98), bar(32, 1.8)));            // the sprout and its two leaves, carrying the name
    if (g > 0) {
      const top = GROUND - 30 - 380 * g;
      ink([[x, GROUND - 6], [x - 10, GROUND - 180 * g], [x + 4, top]], 10, '#6FBF5A', 'stem', { emit: '#4F9F3A' });
      const leaf = (sd, ly, lg, str, f) => { const L = 300 * lg, pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([x + sd * L * u, ly - 90 * Math.sin(Math.PI * u) * .5 - 20 * u]); }
        for (let i = 20; i >= 0; i--) { const u = i / 20; pts.push([x + sd * L * u, ly + 60 * Math.sin(Math.PI * u) - 20 * u]); }
        shape(pts, 'leaf' + sd, { fill: '#7FD06A', ink: '#1E3A18', lw: 1.6, emit: '#3F8F2A', emitA: .25 });
        if (lg > .8) { const fs = Math.min(f.size, f.size * L * .7 / measure(str, f)); text(str, x + sd * L * .5, ly + fs * .36, { ...f, size: fs, col: '#12300E', align: 'center', alpha: seg(lg, .8, 1) }); } };
      leaf(-1, top + 90, easeOut(seg(t, bar(32, 1.43), bar(32, 2.07))), S.ll, { font: 'serif', w: 700, size: 52 });
      leaf(1, top + 170, easeOut(seg(t, bar(32, 2.07), bar(32, 2.47))), S.llL, { font: 'cn', w: 700, size: 30 });
    }
  }

  // ---------- 2023.03.14: GPT-4 ----------
  function exam(t, x) {
    const b = bar(34);
    X.save(); X.translate(x, GROUND + 14); X.scale(1.3, 1.3); X.translate(-x, -(GROUND + 14));
    shape(rect(x - 260, GROUND - 160, 520, 22), 'examDesk', { fill: '#5A3B28', ink: '#120F18', lw: 1.6, sharp: true });
    ink([[x - 230, GROUND - 140], [x - 230, GROUND + 14]], 8, '#120F18', 'edl', { taper: false }); ink([[x + 230, GROUND - 140], [x + 230, GROUND + 14]], 8, '#120F18', 'edr', { taper: false });
    const flips = [.94, 1.93, 2.93, 3.92].map(bt => b + bt * BEAT), n = flips.filter(f => t > f).length;
    for (let k = 3; k >= 0; k--) {                                    // the stack: the top paper flips over on each beat
      const done = t > flips[k], u = done ? easeIO(seg(t, flips[k], flips[k] + .22)) : 0, py = GROUND - 172 - (3 - k) * 4;
      if (done && u >= 1) continue;
      X.save(); X.translate(x, py); X.scale(1, 1 - 2 * u * (u < .5 ? 1 : 0) + (u >= .5 ? 2 * u - 2 : 0));
      shape(rect(-210, -300, 420, 300), 'exP' + k, { fill: '#F6F1E4', ink: '#2A2418', lw: 1.4, sharp: true }); X.restore();
      if (k === 3 - Math.min(3, n) && u < .5) {
        text(S.exam, x - 190, py - 260, { font: 'cn', w: 900, size: 30, col: '#1B1622' }); text(S.cand, x + 190, py - 262, { font: 'cn', w: 700, size: 22, col: '#1B1622', align: 'right' });
        text(S.date4, x + 190, py - 236, { font: 'mono', w: 500, size: 16, col: '#5A5060', align: 'right' });
        for (let r = 0; r < 6; r++) { X.fillStyle = 'rgba(40,36,50,.35)'; X.fillRect(x - 190, py - 200 + r * 30, 300 - (r % 3) * 50, 6); }
      }
    }
    if (n > 0) {                                                      // the marked pile: red ticks, and the score on the last
      X.fillStyle = '#F6F1E4'; X.fillRect(x - 200, GROUND - 176 - 300, 420, 300); X.strokeStyle = '#2A2418'; X.lineWidth = 1.4; X.strokeRect(x - 200, GROUND - 176 - 300, 420, 300);
      text(S.exam, x - 180, GROUND - 436, { font: 'cn', w: 900, size: 30, col: '#1B1622' }); text(S.cand, x + 200, GROUND - 438, { font: 'cn', w: 700, size: 22, col: '#1B1622', align: 'right' });
      for (let r = 0; r < Math.min(4, n); r++) ink([[x - 170, GROUND - 380 + r * 52], [x - 150, GROUND - 360 + r * 52], [x - 110, GROUND - 410 + r * 52]], 6, '#C0281E', 'tick' + r, { taper: false });
      for (let r = 0; r < 4; r++) { X.fillStyle = 'rgba(40,36,50,.35)'; X.fillRect(x - 90, GROUND - 392 + r * 52, 240 - (r % 2) * 60, 6); }
      if (n >= 4) { const q = backOut(seg(t, flips[3], flips[3] + .2)); X.save(); X.translate(x + 120, GROUND - 230); X.rotate(-.14); X.scale(q, q);
        X.strokeStyle = '#C0281E'; X.lineWidth = 5; X.beginPath(); X.ellipse(0, 0, 96, 58, 0, 0, TAU); X.stroke(); X.restore();
        text(S.top10, x + 120, GROUND - 218, { font: 'cn', w: 900, size: 40 * q, col: '#C0281E', align: 'center', rot: -.14 }); light(x + 120, GROUND - 230, 300, '#FF7A50', Math.exp(-(t - flips[3]) * 4)); }
    }
    X.restore();
  }
  function demo(t, x) {
    const b = bar(35), sw = 900, sh = 480, sx = x - sw / 2, sy = GROUND - 640;
    for (const px of [x - 280, x + 280]) ink([[px, sy + sh], [px, GROUND + 14]], 12, '#2A2630', 'dpost' + px, { taper: false });
    shape(rrect(sx - 16, sy - 16, sw + 32, sh + 32, 18), 'dframe', { fill: '#16141E', ink: '#05040A', lw: 2.4, sharp: true });
    X.fillStyle = '#F7F7F8'; X.fillRect(sx, sy, sw, sh); light(x, sy + sh / 2, 800, '#E8F0FF', .4);
    const nap = easeOut(seg(t, b - .1, b + .2)), px0 = sx + 40, py0 = sy + 60;          // the napkin sketch, photographed
    X.save(); X.translate(px0 + 170, py0 + 170); X.rotate(-.05); X.scale(nap, nap); X.translate(-(px0 + 170), -(py0 + 170));
    X.fillStyle = '#FFFDF6'; X.fillRect(px0, py0, 340, 340); X.strokeStyle = '#BBB'; X.strokeRect(px0, py0, 340, 340);
    text(S.joke, px0 + 30, py0 + 50, { font: 'serif', w: 600, size: 26, col: '#2A2A30' });
    for (let k = 0; k < 2; k++) { X.strokeStyle = '#2A2A30'; X.lineWidth = 2; X.strokeRect(px0 + 30, py0 + 90 + k * 110, 280, 40); X.strokeRect(px0 + 30, py0 + 140 + k * 110, 150, 30); }
    X.restore();
    if (t > bar(35, .94)) {                                            // the arrow, then the page building itself on the beats
      const a = seg(t, bar(35, .94), bar(35, 1.3)); ink([[sx + 400, sy + 230], [lerp(sx + 400, sx + 480, a), sy + 230]], 5, '#10A37F', 'arr', { taper: false });
      if (a >= 1) shape([[sx + 480, sy + 216], [sx + 500, sy + 230], [sx + 480, sy + 244]], 'arrh', { fill: '#10A37F', edge: 0 });
    }
    const wx = sx + 520, wy = sy + 50, ww = 340, wh = 380, r = n => t > bar(35, n);
    if (r(1.43)) { shape(rrect(wx, wy, ww, wh, 10), 'web', { fill: '#FFFFFF', ink: '#D0D0D8', lw: 1.4, sharp: true }); X.fillStyle = '#ECECF1'; X.fillRect(wx, wy, ww, 26); }
    if (r(1.93)) text(S.joke, wx + ww / 2, wy + 74, { font: 'serif', w: 700, size: 28, col: '#111', align: 'center' });
    if (r(2.44)) { text(S.j1, wx + 24, wy + 130, { font: 'serif', w: 600, size: 15, col: '#333' }); shape(rrect(wx + 24, wy + 146, 220, 34, 8), 'btn1', { fill: '#10A37F', edge: 0, sharp: true }); text(S.punch, wx + 134, wy + 168, { font: 'serif', w: 600, size: 14, col: '#FFF', align: 'center' }); }
    if (r(2.93)) { for (let k = 0; k < 2; k++) { X.fillStyle = '#DDD'; X.fillRect(wx + 24, wy + 220 + k * 18, 280 - k * 60, 8); } shape(rrect(wx + 24, wy + 266, 220, 34, 8), 'btn2', { fill: '#10A37F', edge: 0, sharp: true }); text(S.punch, wx + 134, wy + 288, { font: 'serif', w: 600, size: 14, col: '#FFF', align: 'center' }); }
    if (r(3.43)) { X.fillStyle = '#10A37F'; X.fillRect(sx, sy + sh - 54, sw, 54); text(S.demo, x, sy + sh - 18, { font: 'cn', w: 900, size: 30, col: '#FFFFFF', align: 'center' }); }
  }
  function calendar(t, x) {                                           // 14 March 2023, three stickers on the beats
    const b = bar(36), cw = 420, ch = 520, cx = x - cw / 2, cy = GROUND - 640;
    ink([[x, cy - 40], [x, cy]], 3, '#3A2618', 'calnail', { taper: false }); X.fillStyle = '#3A2618'; X.beginPath(); X.arc(x, cy - 42, 6, 0, TAU); X.fill();
    shape(rect(cx, cy, cw, ch), 'cal', { fill: '#FBF7EE', ink: '#2A2418', lw: 2, sharp: true });
    X.fillStyle = '#C0281E'; X.fillRect(cx, cy, cw, 70); text(S.cal, x, cy + 48, { font: 'cn', w: 900, size: 34, col: '#FFFFFF', align: 'center', track: 4 });
    text(S.cal14, x, cy + 250, { font: 'serif', w: 700, size: 190, col: '#1B1622', align: 'center' });
    text(S.calD, x, cy + 300, { font: 'cn', w: 700, size: 26, col: '#5A5060', align: 'center' });
    const st = [[b - BEAT, 'openai', x - 130, 'GPT-4'], [bar(36, .99), 'claude', x, 'Claude'], [bar(36, 1.44), 'chatglm', x + 130, 'ChatGLM']];
    st.forEach(([t0, lg, sx0, name], i) => {
      if (t < t0) return; const q = backOut(seg(t, t0, t0 + .18)), sy0 = cy + 400;
      X.save(); X.translate(sx0, sy0); X.rotate((i - 1) * .12); X.scale(q, q);
      X.fillStyle = 'rgba(0,0,0,.2)'; X.beginPath(); X.arc(3, 4, 54, 0, TAU); X.fill(); X.fillStyle = '#FFFFFF'; X.beginPath(); X.arc(0, 0, 54, 0, TAU); X.fill(); X.strokeStyle = '#D8D0C0'; X.lineWidth = 2; X.stroke(); X.restore();
      if (lg === 'openai') drawOpenAI(X, sx0, sy0 - 6, 52 * q, '#111111'); else drawLogo(lg, X, sx0, sy0 - 6, 56 * q);
      text(name, sx0, sy0 + 40, { font: 'serif', w: 700, size: 15 * q, col: '#333', align: 'center' });
      if (t < t0 + .3) light(sx0, sy0, 200, '#FFF4D8', 1 - (t - t0) / .3);
    });
    if (t > bar(36, 2.06)) { const q = backOut(seg(t, bar(36, 2.06), bar(36, 2.3))); text(S.same, x, cy + 370, { font: 'cn', w: 900, size: 42 * q, col: '#C0281E', align: 'center', rot: -.04 }); }
  }

  // ---------- 2023: 百模大战, sky lanterns ----------
  function lanterns(t, c) {                                          // the named ones, rising in front of the town (layer 0.45)
    LANTERNS.forEach((L, i) => {
      if (t < L.t - .3) return;
      const ax = camX(L.t) * .45 + (L.sx - 960), u = t - L.t + .3, y = 820 - 60 * u - 300 * easeOut(seg(u, 0, .7)), x = ax + Math.sin(u * 1.3 + i) * 14;
      lantern(x, y, 1.25, L.lg, null, L.n, L.d);
      if (i === 6 && t > bar(38, 3)) {                                  // Kimi swallows a whole book
        const q = seg(t, bar(38, 3), bar(39, .5)), bx = lerp(c, x, easeIn(q)), by = lerp(900, y, easeIn(q)) - Math.sin(Math.PI * q) * 120;
        if (q < 1) { X.save(); X.translate(bx, by); X.rotate(q * 7); shape(rect(-34, -24, 68, 48), 'kbook', { fill: '#3E6A8A', ink: '#120F18', lw: 1.4, sharp: true }); X.fillStyle = '#F4ECD8'; X.fillRect(-30, -20, 60, 6); X.restore(); }
        else { light(x, y, 420, '#FFD890', 1.6 * Math.exp(-(t - bar(39, .5)) * 3)); text(S.kimi20, x + 90, y + 10, { font: 'cn', w: 900, size: 38, col: '#FFF1D0', glow: .6, alpha: seg(t, bar(39, .5), bar(39, .9)) }); }
      }
    });
  }
  function lanternsSky(t) {                                          // the sky fills: dozens more drifting up as the camera cranes
    screen(); const k = seg(t, bar(38, 1), bar(39, 2)), out = 1 - seg(t, bar(39, 3.5), bar(40) + .2);
    for (let i = 0; i < 70; i++) { const st = hash(i * 2.3) * 2.5; if (k * 2.5 < st) continue;
      const u = t - bar(38, 1) - st, x = hash(i * 1.7) * W, y = H + 40 - 90 * u - 400 * hash(i * 3.9), s = .25 + .35 * hash(i + 6);
      if (y < -60) continue; X.save(); X.globalAlpha = out; light(x, y, 70 * s * 3, '#FFB050', .7 * out); X.fillStyle = mix('#FFB860', '#FFE8B0', hash(i)); X.beginPath(); X.ellipse(x, y, 48 * s, 58 * s, 0, 0, TAU); X.fill(); X.restore(); }
  }

  // ---------- 2023.11.17–22: OpenAI's five days ----------
  function coup(t, x) {
    const hx = x - 120, hy = GROUND + 14;
    shape(rect(hx - 220, hy - 380, 440, 380), 'oaH', { fill: '#E8E4DC', ink: '#120F18', lw: 2.2, sharp: true });
    shape([[hx - 250, hy - 380], [hx, hy - 470], [hx + 250, hy - 380]], 'oaR', { fill: '#3A3440', ink: '#120F18', lw: 2, sharp: true });
    drawOpenAI(X, hx, hy - 330, 64, '#111111');
    for (const [wx, wy] of [[hx - 170, hy - 250], [hx + 110, hy - 250]]) { X.fillStyle = '#FFE4A8'; X.fillRect(wx, wy, 60, 70); EM.fillStyle = '#FFC46B'; EM.fillRect(wx, wy, 60, 70); }
    const open = [[bar(40) - .05, bar(40, 1.99)], [bar(41, .98), bar(41, 2.47)]].reduce((m, [a, b]) => Math.max(m, t > a && t < b ? easeOut(seg(t, a, a + .12)) : t >= b && t < b + .15 ? 1 - seg(t, b, b + .1) : 0), 0);
    X.fillStyle = '#2A1E14'; X.fillRect(hx - 50, hy - 170, 100, 170); light(hx, hy - 90, 200 * open, '#FFE0A0', open);
    X.save(); X.translate(hx - 50, 0); X.scale(1 - .85 * open, 1); shape(rect(0, hy - 170, 100, 170), 'oaD', { fill: '#7A4A2A', ink: '#120F18', lw: 2, sharp: true }); X.restore();
    const plate = t < bar(41, 1.72) ? S.door1 : S.door2, fl = t > bar(41, 1.72) && t < bar(41, 1.72) + .2;
    X.fillStyle = '#1B1622'; X.fillRect(hx - 54, hy - 214, 108, 34); text(plate, hx, hy - 189, { font: 'mono', w: 500, size: 22, col: fl ? '#FFFFFF' : '#FFD890', align: 'center', scale: fl ? 1.2 : 1 });
    const land = [hx + 420, GROUND + 14];                                // the little figure: out on the kick, back in five days later
    let fx, fy, rot = 0, pose = 'stand';
    if (t < bar(40)) { fx = hx; fy = hy; }
    else if (t < bar(40, .98)) { const u = seg(t, bar(40), bar(40, .98)); fx = lerp(hx, land[0], u); fy = lerp(hy, land[1], u) - Math.sin(Math.PI * u) * 260; rot = u * 6; pose = 'cheer'; }
    else if (t < bar(41, .98)) { fx = land[0]; fy = land[1]; pose = t < bar(40, 1.5) ? 'stand' : 'point'; }
    else if (t < bar(41, 1.72)) { const u = seg(t, bar(41, .98), bar(41, 1.72)); fx = lerp(land[0], hx, u); fy = lerp(land[1], hy, u) - Math.sin(Math.PI * u) * 260; rot = -u * 6; pose = 'cheer'; }
    else { fx = hx; fy = hy; }
    if (!(t > bar(41, 1.72) && open < .2)) { X.save(); X.translate(fx, fy - 60); X.rotate(rot); X.translate(-fx, -(fy - 60)); person(fx, fy, 110, { pose, col: '#3A3A44', key: 'sa' }); X.restore(); }
    if (t > bar(40, .98) && t < bar(40, .98) + .3) light(land[0], GROUND - 20, 160, '#FFF1D0', 1 - (t - bar(40, .98)) / .3);
    [[-560, '#4F7EA0'], [-480, '#D8994A'], [330, '#6E8C52'], [560, '#B8607A'], [640, '#5E4E8A'], [-640, '#3E8E8A']].forEach(([dx, c], i) => {   // the crowd gathers to watch
      const q = easeOut(seg(t, bar(40, 2) + i * .12, bar(40, 3.2) + i * .12)), px = x + dx * lerp(1.8, 1, q);
      person(px, GROUND + 14 + (i % 2) * 10, 96, { pose: t > bar(41, 2.96) ? 'cheer' : 'stand', col: c, key: 'cr' + i, flip: dx > 0, phase: i * .3 });
    });
    text(S.coup, x - 120, GROUND - 520, { font: 'cn', w: 700, size: 26, col: '#FFF1D0', align: 'center', glow: .3, alpha: seg(t, bar(40, .98), bar(40, 1.3)) * (1 - seg(t, bar(42) - .5, bar(42) - .2)) });
  }

  // ---------- 2024.02: Gemini 1.5, a bookshelf poured into the star ----------
  function gemini(t, x) {
    const b = bar(44), shx = x - 380, shy = GROUND - 460, gx = x + 300, gy = GROUND - 470;
    shape(rect(shx, shy, 300, 474), 'shelf', { fill: '#4A3222', ink: '#120F18', lw: 2, sharp: true });
    const drain = seg(t, bar(44, .43), bar(44, 3.2));
    for (let r = 0; r < 5; r++) { X.fillStyle = '#2A1A10'; X.fillRect(shx + 10, shy + 88 + r * 90, 280, 8);
      for (let k = 0; k < 9; k++) { if (hash(r * 9 + k) < drain) continue; X.fillStyle = ['#A84D33', '#3E6A8A', '#6E8C52', '#C9A05A', '#7B5CA8'][(r + k) % 5]; X.fillRect(shx + 16 + k * 30, shy + 30 + r * 90, 24, 58); } }
    text(S.g15, shx + 150, shy - 18, { font: 'serif', w: 700, size: 34, col: '#FFF1D0', align: 'center', glow: .3 });
    text(S.g15d, shx + 150, shy - 56, { font: 'mono', w: 500, size: 18, col: '#CFE0FF', align: 'center' });
    const g = 1 + .15 * snare(t, 8); light(gx, gy, 300 * g, '#8E75FF', 1.1); drawLogo('gemini', X, gx, gy, 120 * g); drawLogo('gemini', EM, gx, gy, 120 * g);
    if (drain > 0) {                                                   // the ribbon: 百万 token 上下文, flowing along a curve into the star
      const f = { font: 'cn', w: 900, size: 30 }, str = S.ribbon.repeat(3), chars = [...str], sp = 30;
      chars.forEach((ch, i) => { const u = frac(i * .045 - (t - bar(44, .43)) * .55); if (u < 0 || u > 1) return; const p0 = [shx + 150, shy + 200], p1 = [x - 20, gy - 260];
        const px = (1 - u) ** 2 * p0[0] + 2 * u * (1 - u) * p1[0] + u * u * gx, py = (1 - u) ** 2 * p0[1] + 2 * u * (1 - u) * p1[1] + u * u * gy;
        text(ch, px, py + 10, { ...f, size: 30 * (1 - .6 * u), col: '#FFE6B0', align: 'center', glow: .6, alpha: seg(u, 0, .1) * (1 - seg(u, .85, 1)) * seg(t, bar(44, .43), bar(44, .8)) }); });
    }
  }

  // ---------- 2024.02: Sora, an open-air cinema in the rain ----------
  function sora(t, x) {
    const b = bar(45), sw = 860, sh = 440, sx = x - sw / 2, sy = GROUND - 640;
    for (const px of [sx + 40, sx + sw - 40]) ink([[px, sy + sh], [px, GROUND + 14]], 12, '#2A2630', 'spost' + px, { taper: false });
    shape(rect(sx - 30, sy - 120, sw + 60, 96), 'marq', { fill: '#1A1418', ink: '#05040A', lw: 2, sharp: true });        // the marquee, its bulbs chasing
    for (let k = 0; k < 40; k++) { const px = sx - 20 + k * (sw + 40) / 39, on = (Math.floor((t - b) * 12) + k) % 3 === 0; for (const py of [sy - 112, sy - 32]) { X.fillStyle = on ? '#FFE6A0' : '#5A4A30'; X.beginPath(); X.arc(px, py, 4, 0, TAU); X.fill(); } }
    text(S.sora, x - 200, sy - 52, { font: 'en', w: 900, size: 52, col: '#FFE6B0', align: 'center', glow: .7, track: 10 });
    text(S.soraL, x + 160, sy - 60, { font: 'cn', w: 700, size: 26, col: '#FFD890', align: 'center', glow: .4 });
    X.save(); X.beginPath(); X.rect(sx, sy, sw, sh); X.clip();                   // the film: a rainy neon street in Tokyo
    const g = X.createLinearGradient(0, sy, 0, sy + sh); g.addColorStop(0, '#0A0C1A'); g.addColorStop(.55, '#151428'); g.addColorStop(1, '#06060C'); X.fillStyle = g; X.fillRect(sx, sy, sw, sh);
    const hz = sy + sh * .55, vx = x + 20;
    for (let k = 0; k < 7; k++) { for (const sd of [-1, 1]) { const d = 1 - k / 7, bx = vx + sd * (60 + 380 * d), bw = 40 + 120 * d, bh = 120 + 230 * d;
      X.fillStyle = '#0E0E1C'; X.fillRect(bx - (sd < 0 ? bw : 0), hz - bh, bw, bh + 4);
      const nc = ['#FF3A8A', '#3AD8FF', '#FFC84A', '#B07AFF'][(k + (sd > 0 ? 2 : 0)) % 4]; X.fillStyle = nc; X.fillRect(bx - sd * 10 - 4, hz - bh + 20, 8 * d + 4, 60 * d + 20); light(bx - sd * 10, hz - bh + 50, 90 * d + 30, nc, .8);
      X.fillStyle = rgba(nc, .35); X.fillRect(bx - sd * 10 - 4, hz + 10, 8 * d + 4, 80 * d + 20); } }                   // and their reflections on the wet road
    X.fillStyle = 'rgba(20,20,40,.6)'; X.fillRect(sx, hz, sw, sh);
    const walk = (t - b) * 2.2, wy = sy + sh - 30 + Math.sin(walk * Math.PI) * 2, ws = 1.6 + .25 * seg(t, b - 1, b + 3);   // the woman walking toward us
    X.fillStyle = '#C0283A'; X.beginPath(); X.moveTo(vx - 14 * ws, wy - 50 * ws); X.lineTo(vx + 14 * ws, wy - 50 * ws); X.lineTo(vx + 18 * ws, wy - 20 * ws); X.lineTo(vx - 18 * ws, wy - 20 * ws); X.fill();
    X.fillStyle = '#0A0A10'; X.fillRect(vx - 16 * ws, wy - 100 * ws, 32 * ws, 52 * ws); for (const d of [-1, 1]) X.fillRect(vx + d * 6 * ws - 3 * ws + Math.sin(walk * Math.PI + d) * 3 * ws, wy - 20 * ws, 6 * ws, 20 * ws);
    X.fillStyle = '#E8C0A0'; X.beginPath(); X.arc(vx, wy - 110 * ws, 10 * ws, 0, TAU); X.fill(); X.fillStyle = '#0A0A10'; X.beginPath(); X.arc(vx, wy - 114 * ws, 10 * ws, Math.PI, TAU); X.fill();
    X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(vx - 4 * ws, wy, 8 * ws, 40 * ws);
    X.strokeStyle = 'rgba(200,210,255,.28)'; X.lineWidth = 1; for (let k = 0; k < 60; k++) { const rx = sx + hash(k * 3.3) * sw, ry = sy + frac(hash(k * 1.1) + (t - b) * 1.6) * sh; X.beginPath(); X.moveTo(rx, ry); X.lineTo(rx - 4, ry + 18); X.stroke(); }
    const pq = [...S.soraP], n = Math.min(pq.length, Math.floor(Math.max(0, t - bar(45, .19)) / (BEAT / 4)) * 2);   // the prompt, as the subtitle
    X.fillStyle = 'rgba(0,0,0,.55)'; X.fillRect(sx, sy + sh - 52, sw, 52); text(pq.slice(0, n).join(''), x, sy + sh - 18, { font: 'cn', w: 500, size: 22, col: '#FFFFFF', align: 'center' });
    X.restore();
    EM.fillStyle = rgba('#B07AFF', .15); EM.fillRect(sx, sy, sw, sh);
  }

  // ---------- 2024.03: Claude 3, three Clawds ----------
  function claude3(t, x) {
    const sz = [[-280, 9, 'Haiku', bar(46)], [0, 15, 'Sonnet', bar(46, 1.47)], [330, 22, 'Opus', bar(46, 2.22)]];
    sz.forEach(([dx, u, name, t0], i) => {
      if (t < t0 - .05) return; const q = backOut(seg(t, t0 - .05, t0 + .2)), px = x + dx;
      X.save(); X.translate(px, GROUND + 14); X.scale(q, q); X.translate(-px, -(GROUND + 14)); clawd(px, GROUND + 16, u, { key: 'c3' + i, bounce: 1, arm: t > bar(46, 3) ? .8 : 0, rim: '#FFD9A0' }); X.restore();
      const ty = GROUND - 9 * u * q - 40; X.fillStyle = '#F4E6D0'; X.beginPath(); X.roundRect(px - 52, ty - 26, 104, 34, 10); X.fill();
      text(name, px, ty - 2, { font: 'serif', w: 700, size: 20, col: '#7A3A20', align: 'center', alpha: q });
      if (t < t0 + .3) light(px, GROUND - 60, 220, '#FFD9A0', 1 - (t - t0) / .3);
    });
    text(S.c3, x + 20, GROUND - 470, { font: 'serif', w: 700, size: 46, col: '#F2B49A', align: 'center', glow: .5, alpha: seg(t, bar(46) - .1, bar(46) + .2) });
    text(S.c3L, x + 20, GROUND - 418, { font: 'cn', w: 700, size: 28, col: '#FFF1D0', align: 'center', glow: .3, alpha: seg(t, bar(46, 2.22), bar(46, 2.6)) });
  }

  // ---------- 2024.05: GPT-4o, a giant phone in voice mode ----------
  function gpt4o(t, x) {
    const b = bar(47), pw = 330, ph = 600, px = x - pw / 2, py = GROUND - 640;
    ink([[x, py + ph], [x, GROUND + 14]], 12, '#2A2630', 'phpost', { taper: false });
    shape(rrect(px - 16, py - 16, pw + 32, ph + 32, 46), 'phone', { fill: '#1A1A20', ink: '#05040A', lw: 2.4, sharp: true });
    X.fillStyle = '#000000'; X.beginPath(); X.roundRect(px, py, pw, ph, 34); X.fill();
    text(S.g4o, x, py + 50, { font: 'serif', w: 700, size: 22, col: '#FFFFFF', align: 'center' });
    const lvl = Math.max(snare(t, 7), kick(t, 6)), r = 70 * (1 + .22 * lvl + .05 * Math.sin(t * 9));       // the orb, breathing on the notes
    const g = X.createRadialGradient(x - 20, py + 250 - 20, 10, x, py + 250, r); g.addColorStop(0, '#FFFFFF'); g.addColorStop(.6, '#D8E8FF'); g.addColorStop(1, '#8FB8FF');
    X.fillStyle = g; X.beginPath(); X.arc(x, py + 250, r, 0, TAU); X.fill(); light(x, py + 250, r * 3, '#A8C8FF', .9); EM.fillStyle = '#C8DCFF'; EM.beginPath(); EM.arc(x, py + 250, r, 0, TAU); EM.fill();
    const u = typed(S.g4oU, t, bar(47, .17), bar(47, .9)), a = t > bar(47, 1.2) ? [...S.g4oA].slice(0, Math.floor((t - bar(47, 1.2)) / (BEAT / 4)) * 2).join('') : '';
    text(u, x, py + 400, { font: 'cn', w: 500, size: 19, col: '#9A9AA8', align: 'center' });
    const lines = a.length > 13 ? [a.slice(0, 13), a.slice(13)] : [a]; lines.forEach((l, i) => text(l, x, py + 440 + i * 30, { font: 'cn', w: 700, size: 21, col: '#FFFFFF', align: 'center' }));
    text(S.g4oL, x, py + ph - 40, { font: 'cn', w: 700, size: 18, col: '#CFE0FF', align: 'center', alpha: seg(t, bar(47, 2.45), bar(47, 2.8)) });
  }

  // ---------- 2024: Cursor, Tab on the kick ----------
  function cursor(t, x) {
    const b = bar(48), sw = 900, sh = 500, sx = x - sw / 2, sy = GROUND - 650;
    for (const px of [x - 300, x + 300]) ink([[px, sy + sh], [px, GROUND + 14]], 12, '#2A2630', 'cpost' + px, { taper: false });
    shape(rrect(sx - 16, sy - 16, sw + 32, sh + 32, 18), 'cframe', { fill: '#101014', ink: '#05040A', lw: 2.4, sharp: true });
    X.fillStyle = '#1E1E22'; X.fillRect(sx, sy, sw, sh); X.fillStyle = '#18181B'; X.fillRect(sx, sy, 170, sh); X.fillRect(sx + sw - 220, sy, 220, sh);
    X.fillStyle = '#2A2A30'; X.fillRect(sx, sy, sw, 34); text(S.cur, x, sy + 23, { font: 'mono', w: 500, size: 15, col: '#C8C8D0', align: 'center' });
    ['src', '  app.tsx', '  api.ts', '  utils.ts', 'package.json'].forEach((f, i) => text(f, sx + 16, sy + 66 + i * 26, { font: 'mono', w: 400, size: 14, col: i === 1 ? '#FFFFFF' : '#8A8A96' }));
    drawLogo('claude', X, sx + sw - 196, sy + 64, 22); text(S.curM, sx + sw - 178, sy + 70, { font: 'mono', w: 400, size: 13, col: '#C8C8D0' });
    X.fillStyle = '#2A2A30'; X.beginPath(); X.roundRect(sx + sw - 206, sy + 90, 190, 70, 8); X.fill();
    const code = [['// ', S.curC], ['export function ', 'useUserCount() {'], ['  const [n, setN] = ', 'useState(0);'], ['  useEffect(() => {', '']], ghost = ['    fetch("/api/users")', '      .then(r => r.json())', '      .then(d => setN(d.count));', '  }, []);', '  return n;', '}'];
    code.forEach(([a, b2], i) => { text(a + b2, sx + 190, sy + 70 + i * 28, { font: 'mono', w: 400, size: 15, col: i === 0 ? '#6A9955' : '#D4D4D4' }); });
    const gh = t > bar(48, .68), acc = t > bar(48, 1.48), fl = acc ? Math.exp(-(t - bar(48, 1.48)) * 5) : 0;
    if (gh) ghost.forEach((l, i) => { if (!acc && t < bar(48, .68) + i * .05) return; text(l, sx + 190, sy + 182 + i * 28, { font: 'mono', w: 400, size: 15, col: acc ? '#D4D4D4' : '#5E5E68' }); });
    if (gh && !acc) { X.fillStyle = '#3A3A44'; X.beginPath(); X.roundRect(sx + 520, sy + 150, 56, 22, 5); X.fill(); text('Tab', sx + 548, sy + 166, { font: 'mono', w: 500, size: 13, col: '#D4D4D4', align: 'center' }); }
    if (fl > .02) { X.fillStyle = rgba('#7FD0FF', .25 * fl); X.fillRect(sx + 180, sy + 160, 520, 180); light(sx + 440, sy + 250, 400, '#7FD0FF', fl); }
  }

  // ---------- 2024.07: Llama 3.1 405B, grown as tall as the buildings (in the buildings' layer) ----------
  function bigLlama(t, c) {
    const x = camX(bar(49) + 1.4) * .5 + 120, q = easeOut(seg(t, bar(49) - .2, bar(49) + .4)), sway = Math.sin(t * 2) * 6;
    llamaShape(x + sway, 830, 4.2, 'big', q, 0);
    [[-420, 1.6], [-300, 1.2], [360, 1.4], [480, 1.0]].forEach(([dx, s], i) => llamaShape(x + dx, 830, s, 'bl' + dx, q, i + 1));
    if (q > .9) { const tx = x + 128, ty = 830 - 238; X.fillStyle = '#C9A45C'; X.beginPath(); X.arc(tx, ty, 26, 0, TAU); X.fill(); X.strokeStyle = '#5A3A10'; X.lineWidth = 2; X.stroke();
      drawLogo('meta', X, tx, ty, 30); text(S.l31, x + 380, 830 - 520, { font: 'serif', w: 700, size: 40, col: '#FFF1D0', align: 'center', glow: .5 });
      text(S.l31L, x + 380, 830 - 478, { font: 'cn', w: 700, size: 24, col: '#FFE6B0', align: 'center', glow: .3 }); }
  }

  // ---------- 2024.07–08: 9.11 vs 9.9, and strawberry (bars 50–51), in chalk ----------
  function chalk(t, x) {
    const bx = x - 420, by = GROUND - 560, bw = 840, bh = 400, chalkC = '#E9E6D6';
    ink([[bx + 80, by + bh], [bx + 40, GROUND + 14]], 9, '#3A2618', 'ceL'); ink([[bx + bw - 80, by + bh], [bx + bw - 40, GROUND + 14]], 9, '#3A2618', 'ceR');
    shape(rect(bx - 16, by - 16, bw + 32, bh + 32), 'cfr', { sharp: true, fill: '#6B4630', ink: '#120F18', lw: 2 });
    shape(rect(bx, by, bw, bh), 'cslate', { sharp: true, fill: '#1F3529', edge: 1.5, edgeW: 30 });
    const w = (str, px, py, t0, size = 40, f = 'serif') => { if (t < t0) return; text(typed(str, t, t0, t0 + .25), px, py, { font: /[一-鿿]/.test(str) ? 'cn' : f, w: 700, size, col: chalkC }); };
    w(S.q911, bx + 40, by + 60, bar(50, .19), 30);
    w(S.a911, bx + 60, by + 140, bar(50, .94), 54);
    if (t > bar(50, 1.92)) ink([[bx + 330, by + 120], [bx + 345, by + 138], [bx + 380, by + 92]], 6, chalkC, 'chk', { taper: false });
    w(S.m911, bx + 60, by + 220, bar(50, 2.69), 46);
    w(S.qst, bx + 470, by + 60, bar(51, .19), 30);
    if (t > bar(51, .68)) {                                            // strawberry, counting the r's
      const f = { font: 'serif', w: 700, size: 52 }, word = [...S.st], ox = bx + 480, oy = by + 160;
      let cx0 = ox; word.forEach((ch, i) => { const cw = measure(ch, f); if (t > bar(51, .68) + i * .03) text(ch, cx0, oy, { ...f, col: chalkC });
        const k = i === 2 ? bar(51, 1.39) : i === 7 ? bar(51, 2.18) : null;
        if (k && t > k) { X.strokeStyle = chalkC; X.lineWidth = 3; X.beginPath(); X.ellipse(cx0 + cw / 2, oy - 16, cw * .8, 30, 0, 0, TAU); X.stroke(); text(i === 2 ? '1' : '2', cx0 + cw / 2, oy + 48, { font: 'serif', w: 700, size: 30, col: '#FFD890', align: 'center' }); }
        cx0 += cw; });
      w(S.st2, ox + 120, oy + 110, bar(51, 2.69), 54);
      if (t > bar(51, 2.69)) ink([[ox + 230, oy + 90], [ox + 245, oy + 108], [ox + 280, oy + 62]], 6, chalkC, 'chk2', { taper: false });
    }
    w(S.d24, bx + bw - 200, by + bh - 30, bar(51, 3.18), 22, 'mono');
  }

  // ---------- the chapter titles, in light ----------
  function titles(t) {
    screen();
    const b = bar(37), out = 1 - seg(t, bar(38, 3), bar(39) - .1);
    if (t > b && out > 0) {
      lightType(S.bm, W / 2, 150, t, b, { font: 'cn', w: 900, size: 120, track: 20, from: [W / 2, 700], land: 1.0, alpha: out });
      text(S.bmL, W / 2, 240, { font: 'cn', w: 700, size: 30, col: '#FFE6B0', align: 'center', glow: .3, alpha: seg(t, bar(37, 1.5), bar(37, 2)) * out });
    }
    // the seals, in screen space, each held until its station has passed
    const mono = (name, k) => (c, cx0, cy0, s, col) => drawLogo(name, c, cx0, cy0, s * k, col || '#FFFFFF');
    [['Meta', bar(32, 2.07), bar(34) - .3, logo('meta'), 1740], ['GPT-4', bar(34, .94), bar(36) - .3, drawOpenAI, 1740], ['Claude', bar(36, .99), bar(37) - .3, logo('claude'), 1600],
      ['ChatGLM', bar(36, 1.44), bar(37) - .3, logo('chatglm'), 1740], ['Gemini', bar(44, .94), bar(45) + .35, logo('gemini'), 1740], ['Sora', bar(45, .68), bar(46) + .35, logo('sora'), 1740],
      ['Cursor', bar(48, 1.48), bar(49) + .35, mono('cursor', .82), 1740], ['Kling', bar(49, .67), bar(50) + .4, logo('kling'), 1600], ['Apple', bar(49, 1.18), bar(50) + .4, mono('apple', .7), 1740]]
      .forEach(([n, t0, t1, lg, sx]) => { if (t < t1) seal(n, sx, sx === 1600 ? 170 : 160, 62, t, t0, lg); });
    if (t > bar(49, .67) && t < bar(50) + .4) text(S.new24, 1670, 250, { font: 'cn', w: 700, size: 20, col: '#E9DFCC', align: 'center', alpha: seg(t, bar(49, .67), bar(49, 1)) });
  }

  // ---------- frames ----------
  const prevMB = MBLUR;
  MBLUR = t => t < B32 ? prevMB(t) : WH.some(n => t > bar(n) - .3 && t < bar(n) + .1) ? 6 : (t > bar(39, 3.2) && t < bar(40) + .1) ? 4 : [33, 38, 39, 41, 43, 51].some(n => t > bar(n) - .25 && t < bar(n) + .2) ? 3 : 1;
  scenes([[B32, road]]);
})();
