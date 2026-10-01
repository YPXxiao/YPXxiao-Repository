// ch1_dawn.js: bars 0–15 (0:00–0:40.8). One take along the road, from the dark before dawn to noon.
//   bar 0       the title, written in light across the night sky by a spark from Clawd's lamp; then the camera cranes
//               down to the road.
//   bars 0–3    before dawn. Clawd lights a lamp and walks: 1948 Shannon's teletype guessing the next letter; 1950 Turing's
//               two curtains; 1966 ELIZA's green terminal; 2013 word2vec in the stars; 2016 a Go stone.
//   bars 4–7    Transformer, a breakthrough cut-scene: the sun leaps over the horizon on the drop and every word in the air
//               links to every other at once, a web of light; the name is written in light across the sky (bar 4).
//               The paper's first page drifts down and stands by the road (bar 5). What attention does: in 小猫没有跳上
//               桌子，因为它太累了, 它 looks at every word and takes most from 小猫 (bar 6); and why it mattered: an RNN reads
//               one word at a time, a Transformer reads them all at once, so a thousand GPUs can work together (bar 7).
//   bars 8–11   morning: 2018 GPT-1 · BERT eating books (pre-training); 2019 GPT-2 writes the unicorn story and is put
//               under glass, the papers spin in (太危险) and in November it is stamped released; 2020 Scaling Laws.
//   bars 12–15  GPT-3, a breakthrough cut-scene at noon: a colossal machine rises behind the hill; Clawd shows it three
//               examples and it answers the fourth by itself. Then the afternoon passes in a few seconds, the sun
//               sinking and the colours running into the valley's dusk, so bar 16 carries on in the same shot.
(() => {
  const GROUND = 905, END = bar(16) - .3;
  // ---------- the day: before dawn → sunrise on bar 4 → morning → noon → early afternoon ----------
  const day = t => kf(t, [[0, 0], [7.6, .05], [bar(4) - .1, .25], [bar(4) + .6, .42], [bar(7), .6], [bar(12), .95], [bar(15), 1], [END, .9]], x => x);

  // ---------- the first page of the paper (arXiv 1706.03762) ----------
  const PAPER = [['Ashish Vaswani*', 'Google Brain'], ['Noam Shazeer*', 'Google Brain'], ['Niki Parmar*', 'Google Research'], ['Jakob Uszkoreit*', 'Google Research'],
    ['Llion Jones*', 'Google Research'], ['Aidan N. Gomez* †', 'University of Toronto'], ['Łukasz Kaiser*', 'Google Brain'], ['Illia Polosukhin* ‡', ''],
    ['Attention Is All You Need'], ['Abstract'], ['1  Introduction'], ['arXiv:1706.03762v1  [cs.CL]  12 Jun 2017'],
    ['31st Conference on Neural Information Processing Systems (NIPS 2017), Long Beach, CA, USA.']];
  const ABSTRACT = 'The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. Experiments on two machine translation tasks show these models to be superior in quality while being more parallelizable and requiring significantly less time to train.';

  // ---------- strings ----------
  const S = {
    s48: T_('1948'), sh: T_('香农'), shL: T_('预测下一个字母'), tele: T_('THE NEXT LETTE'),
    s50: T_('1950'), tu: T_('图灵测试'), tuL: T_('机器能思考吗？'),
    s66: T_('1966'), el: T_('ELIZA'), elL: T_('第一个聊天机器人'), el1: T_('> I FEEL SAD.'), el2: T_('WHY DO YOU FEEL SAD?'),
    w2v: T_('2013 · word2vec · 词语变成了向量'), king: T_('国王'), man: T_('男人'), woman: T_('女人'), queen: T_('女王'),
    s16: T_('2016'), ag: T_('AlphaGo'), agL: T_('4:1 战胜李世石'),
    tf: T_('Transformer'), tfS: T_('ATTENTION IS ALL YOU NEED · 2017.06'), tfL: T_('注意力就是一切 · 现代大模型的共同祖先'),
    it: ['小猫', '没有', '跳上', '桌子', '，', '因为', '它', '太累', '了'].map(T_), itW: [.58, .03, .06, .14, .01, .04, .05, .08, .01],
    itQ: T_('“它”指的是谁？'), itA: T_('它 = 小猫'), itL: T_('注意力：每个词都看一遍整句话，按相关程度取用信息'),
    rnn: T_('RNN · 以前'), rnnL: T_('一个词一个词地读'), par: T_('TRANSFORMER · 现在'), parL: T_('所有词同时计算'),
    gpuL: T_('能用成千上万块 GPU 一起训练 → 模型可以越堆越大'),
    pap: T_('这是一篇论文'), papL: T_('Google · 8 位作者 · 2017.06'),
    news: T_('每日科技'), newsEn: T_('THE DAILY TECH'), newsH: T_('“太危险，不能发布”'), newsS: T_('OpenAI 分阶段放出 GPT-2'),
    stamp: T_('2019.11 完整发布'), stamp2: T_('15 亿参数'),
    s18: T_('2018'), g1: T_('GPT-1 · BERT'), g1L: T_('预训练时代开启'), mask: T_('[MASK]'),
    s19: T_('2019.02'), g2: T_('GPT-2'), g2L: T_('“太危险”，暂不完整发布'),
    sl: T_('SCALING LAWS'), slD: T_('2020.01'), slL: T_('越大越强，而且可以预测'), cx: T_('算力 →'), cy: T_('损失'),
    g3: T_('GPT-3'), g3S: T_('1750 亿参数 · 2020.05'), g3L: T_('给几个例子，它就会'), icl: T_('上下文学习：不改一个参数，看几个例子就学会'),
    title: T_('大模型编年史'), titleEn: T_('A CHRONICLE OF LARGE LANGUAGE MODELS'), titleY: T_('1948 — 2026'),
    c1: T_('猫 → cat'), c2: T_('狗 → dog'), c3: T_('鸟 → '), bird: T_('bird'), q: T_('?'),
  };
  PAPER.forEach(l => T_(l[0])); ABSTRACT.split(' ').forEach(T_);
  ['I · 前世', 'II · 架构', 'III · 规模', 'R', 'S', 'D', 'N', 'Google', 'OpenAI', '大模型编年史'].forEach(T_);
  const WORDS = ['Attention', 'is', 'all', 'you', 'need', 'the', 'cat', 'sat', 'on', 'mat', 'it', 'was', 'tired', '注意力', '就是', '一切',
    'Query', 'Key', 'Value', 'self', 'token', 'next', 'word', 'language', 'model', '我', '你', '它', 'love', 'dream', 'light', 'read',
    'the', 'world', 'and', 'then', '世界', '语言', 'learn', 'sun', 'rise', 'every', 'word', 'sees', 'every', 'other', 'word', '!'].map(T_);

  // ---------- the camera ----------
  const speed = t => t < bar(4) ? 280 * t : 280 * bar(4) + 300 * (t - bar(4));
  const surge = t => { let s = 0; for (let n = 1; n <= 16; n++) s += (n < 4 ? 80 : 140) * easeOut(seg(t, bar(n) - .25, bar(n) + .35)); return s; };
  const WHIPS = [8, 9, 11, 12, 16];
  const whip = t => WHIPS.reduce((s, n) => s + 520 * easeIO(seg(t, bar(n) - .3, bar(n) + .05)), 0);
  const camX = t => 600 + speed(t) + surge(t) + whip(t);
  const camR = t => WHIPS.reduce((r, n) => r + .035 * Math.sin(Math.PI * seg(t, bar(n) - .3, bar(n) + .05)) * (n % 2 ? 1 : -1), 0);
  const crane = t => -420 * (1 - easeIO(seg(t, bar(0, 2.2), bar(1) + .15)));      // the opening: looking up into the sky
  const V = () => window.VALLEY, dusk = t => easeIO(seg(t, bar(15, .5), END));           // afternoon → the valley's dusk
  const camY = t => 540 + crane(t) - 30 * Math.sin((t - 40) * .3) * dusk(t) - 70 * ease(seg(t, bar(4) - .2, bar(4) + 1)) * (1 - ease(seg(t, bar(4, 3), bar(5) + .2))) - 90 * ease(seg(t, bar(12) - .1, bar(12) + .9)) * (1 - ease(seg(t, bar(13, 3), bar(14, 1))));
  const STX = (n, b = 1.25) => camX(bar(n) + b) - 120;
  const FSX = STX(15, .2) + 200;                               // the few-shot easel
  window.CH1_END_X = camX(END);                                // the valley (bar 16 on) carries on from this camera position

  // ---------- sky by time of day ----------
  function daySky(k, t, sunX, dy, q) {
    X.save(); X.translate(0, dy);
    const keys = [[0, ['#05071A', '#141634']], [.25, ['#101640', '#5A3E6A']], [.42, ['#2A3A78', '#F0925E']], [.6, ['#6F9AD0', '#F4D6AE']], [1, ['#4D88D4', '#CFE4F4']]];
    let i = 1; while (i < keys.length - 1 && keys[i][0] < k) i++;
    const [k0, [a0, b0]] = keys[i - 1], [k1, [a1, b1]] = keys[i], u = clamp((k - k0) / (k1 - k0));
    const g = X.createLinearGradient(0, -80, 0, 960); g.addColorStop(0, mix(a0, a1, u)); g.addColorStop(.8, mix(b0, b1, u)); g.addColorStop(1, mix(b0, b1, u));
    X.fillStyle = g; X.fillRect(-400, -400, W + 800, H + 800);
    const starA = 1 - seg(k, .25, .5);
    if (starA > 0) for (let i = 0; i < 110; i++) {
      const tw = .55 + .45 * Math.sin(t * (1.3 + hash(i + 3) * 2) + i), r = (1 + 2 * hash(i + 7)) * tw, x = hash(i) * (W + 200) - 100, y = hash(i + 40) * 640 - 40;
      X.fillStyle = rgba(P.cream, .85 * starA); X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill(); if (r > 2) light(x, y, r * 6, P.cream, .3 * starA);
    }
    if (q > 0 && V()) { X.globalAlpha = q; V().sky(t); X.globalAlpha = 1; }   // dusk: the valley's sky, faded in over the day's
    if (k > .2) {                                                // the sun: up over the horizon on the drop, climbing to noon,
      const sy = kf(k, [[.2, 860], [.3, 760], [.42, 560], [.6, 380], [1, 190]], x => x), warm = 1 - seg(k, .42, .8);   // then down to dusk
      const e = q > 0 && V() ? q : 0, x = lerp(sunX, e ? V().sunX(t) : 0, e), y = lerp(sy, e ? V().sunY(t) : 0, e);
      light(x, y, lerp(lerp(700, 420, seg(k, .5, 1)), 520, e), mix(mix('#FFE8C0', '#FF9A5A', warm), '#FF9A5A', e), lerp(lerp(.9, .4, seg(k, .5, 1)), .8, e));
      shape(ell(x, y, lerp(72, 66, e), lerp(72, 66, e), 30), 'sun', { fill: mix(mix('#FFF6DE', '#FFC27A', warm), '#FFD49A', e), edge: 0, emit: mix('#FFD7A0', '#FFB070', e) });
    }
    X.restore();
  }
  const dk = (c, k, a = .75) => mix(c, '#0A0C20', (1 - clamp(k / .6)) * a);   // a colour, darkened before dawn

  // ================= the frame =================
  function road(t) {
    const k = day(t), cx = camX(t), q = V() ? dusk(t) : 0, nk = V() ? V().night(t) : 0;
    const vd = (c, a) => V() ? V().dk(c, t, a) : c, to = (a, b) => q > 0 ? mix(a, vd(...b), q) : a;   // a day colour → the valley's
    const push = 1 + .16 * easeIO(seg(t, bar(5) + .1, bar(5, 1.6))) * (1 - easeIO(seg(t, bar(5, 3.2), bar(6) - .05)));   // in to the paper
    MAIN = { cx, cy: camY(t), z: (1 + .035 * kick(t, 8)) * push, r: camR(t) };
    screen(); daySky(k, t, 1300 - (cx - 600) * .02, -crane(t) * .35, q);
    if (t > bar(3) - .2 && t < bar(4) + .3) word2vec(t);
    layer(.1, c => { hills(c - 1300, c + 1300, 700, 170, to(dk('#7E8AB8', k, .85), ['#4B4A78', .75]), 1); mist(700, 120, to(dk('#E8C9B0', k, .9), ['#C98A7A', .9]), lerp(.25, .22, q)); },
      { blur: 5, fog: .05, fogCol: to(dk('#9AA8D0', k), ['#3A3060', .6]) });
    if (t > bar(12) - .4 && t < END + .1) layer(.22, c => giant(t, c), { blur: 2.2, alpha: 1 - q });
    layer(.38, c => {                                            // the same street of buildings as the valley's, so they carry on
      hills(c - 1200, c + 1200, 806, 50, to(dk('#6E8A70', k, .85), ['#3A4A4A', .8]), 2);
      for (let i = Math.floor((c - 1200) / 250); i < (c + 1200) / 250; i++) {
        const bx = i * 250 + 60 * hash(i), bh = 170 + 200 * hash(i + 11), bw = 120 + 60 * hash(i + 21);
        building(bx, 812, bw, bh, { key: 'v' + i, night: lerp(lerp(.9, .15, clamp(k / .6)), .45 + .5 * nk, q), col: to('#B08A70', ['#8A6A5A', 0]), colorK: lerp(.25 * clamp(k / .6), .2, q), roof: hash(i + 5) > .6 ? 44 : 0, ink: '#0E0C16',
          lit: j => lerp(k < .45 && hash(j * 7.1 + i) < .25 ? 1 - k / .45 : 0, hash(j * 7.1 + i) < (nk - .2) * 1.2 ? 1 : 0, q), spill: true });
      }
      mist(800, 90, to(dk('#D8C8D8', k, .9), ['#9A7A90', .9]), lerp(.18, .16, q));
    }, { blur: 1.6, fog: .04, fogCol: to(dk('#B0B8D8', k), ['#2A2650', .6]) });
    layer(1, c => {
      hills(c - 1100, c + 1100, GROUND + 4, 14, to(dk('#7E9A52', k), ['#6E7A48', .7]), 3, q > 0 ? { rim: rgba('#FFD9A0', .35 * (1 - nk) * q) } : {});
      X.fillStyle = to(dk('#D2BA8E', k, .7), ['#C9B088', .65]); X.fillRect(c - 1100, GROUND + 18, 2200, 74);
      ink([[c - 1100, GROUND + 18], [c + 1100, GROUND + 18]], 2, '#120F18', 'road', { taper: false });
      ink([[c - 1100, GROUND + 54], [c + 1100, GROUND + 54]], 3, '#F2B655', 'thread', { taper: false, emit: '#F2B655' });
      for (let i = 0; i < 9; i++) light(c - 1100 + frac(i / 9 + t * .06) * 2200, GROUND + 54, 50, P.amber, lerp(.5 * (1 - .5 * clamp(k)), .5, q));
      for (const [y, x] of [['2010', STX(3) - 600], ['2018', STX(8) - 520], ['2020', STX(11) - 480]]) {
        shape(rrect(x - 52, GROUND + 6, 104, 48, 16), 'stone' + y, { fill: dk('#A79E92', k, .6), ink: '#120F18', lw: 1.4, sharp: true });
        text(y, x, GROUND + 41, { font: 'mono', w: 500, size: 26, col: '#120F18', align: 'center' });
      }
      if (t < bar(2) + 3) shannon(t, STX(0, 1.9));
      if (t > bar(1) - 3 && t < bar(3) + 3) turing(t, STX(1));
      if (t > bar(2) - 3 && t < bar(4) + 3) eliza(t, STX(2));
      if (t > bar(3) - 3 && t < bar(5) + 3) alphago(t, STX(3, 2.6));
      if (t > bar(4) - .5 && t < bar(5) + .5) attention(t, c, k);
      if (t > bar(5) - 3 && t < bar(6) + 3) paper(t, STX(5, 1.5) - 60);
      if (t > bar(6) - 3 && t < bar(7) + 3) itCat(t, STX(6, 1.4) + 220);
      if (t > bar(7) - 3 && t < bar(8) + 3) parallel(t, STX(7, 1.4) + 220);
      if (t > bar(8) - 3 && t < bar(9) + 3) pretrain(t, STX(8, 1.4), k);
      if (t > bar(9) - 3 && t < bar(10) + 3) gpt2(t, STX(9, 1.25), k);
      if (t > bar(10) - 3 && t < bar(11) + 3) news(t, STX(10, 1.25));
      if (t > bar(11) - 3 && t < bar(12) + 3) scaling(t, STX(11), k);
      if (t > bar(13) && t < END) fewshot(t, FSX, k);
      if (V() && t > bar(15) - 1) V().ahead(t);                   // the valley's first stone and the Copilot station coming into view
      guide(t, c, k, q);
    });
    layer(1.7, c => {                                            // lamp posts sweeping past close to the lens (lit before dawn)
      for (let i = Math.floor((c - 1600) / 1500); i < (c + 1600) / 1500; i++) {
        const x = i * 1500 + 500, on = k < .4;
        ink([[x, 1200], [x, 300], [x + 70, 270]], 22, '#07060C', 'post' + i, { taper: false });
        shape(ell(x + 84, 282, 30, 20, 16), 'lamp' + i, { fill: on ? '#FFE0A0' : '#4A4640', ink: '#07060C', lw: 2, emit: on ? '#FFC46B' : null });
        if (on) { light(x + 84, 282, 360, P.amber, .7 * (1 - k / .4)); beam(x + 84, 290, Math.PI / 2, .5, 900, P.amber, .5 * (1 - k / .4)); }
      }
    }, { blur: 9 });
    breakthroughText(t);
    opening(t);
    const date = t < bar(1) + .3 ? '1948' : t < bar(2) - .2 ? '1950' : t < bar(3) - .2 ? '1966' : t < bar(3, 2.3) ? '2013' : t < bar(4) - .2 ? '2016' : t < bar(8) - .2 ? '2017.06'
      : t < bar(9) - .2 ? '2018' : t < bar(10, 2) ? '2019.02' : t < bar(11) - .2 ? '2019.11' : t < bar(12) - .2 ? '2020.01' : '2020.05';
    const year = kf(t, [[0, 1948], [bar(1), 1950], [bar(2), 1966], [bar(3), 2013], [bar(3, 2.5), 2016], [bar(4), 2017.45], [bar(7), 2017.6], [bar(8), 2018.45], [bar(9), 2019.12], [bar(10, 2), 2019.85], [bar(11), 2020.06], [bar(12), 2020.4], [bar(15), 2020.6], [END, 2021.35]], easeIO);
    hud(t, { date, chapter: t < bar(4) - .2 ? 'I · 前世' : t < bar(12) - .2 ? 'II · 架构' : 'III · 规模', year, alpha: seg(t, bar(0, 3), bar(1) + .2), metricLabel: t > bar(9) - .2 ? 'PARAMS' : '', metric: t > bar(12) - .2 ? '175B' : t > bar(9) - .2 ? '1.5B' : '' });
    const lt4 = t - bar(4), lt12 = t - bar(12);
    post(t, { bloom: lerp(lerp(1, .5, seg(k, .45, .8)), 1, q), paper: lerp(lerp(.32, .2, seg(k, .45, .8)), .32, q), flash: (lt4 > 0 ? 1.2 * Math.exp(-lt4 * 6) : 0) + (lt12 > 0 ? 1.1 * Math.exp(-lt12 * 6) : 0),
      ca: (lt4 > 0 && lt4 < .3 ? 14 * (1 - lt4 / .3) : 0) + (lt12 > 0 && lt12 < .3 ? 14 * (1 - lt12 / .3) : 0) });
  }

  // Clawd walks the road with the camera, carrying a lamp until the sun is up
  function guide(t, c, k, q) {
    const x = c - lerp(590, 360, q), lampK = 1 - seg(k, .35, .5), hop = [bar(3, 2.5), bar(4), bar(6, 2), bar(12), bar(15)].reduce((h, t0) => Math.max(h, t > t0 && t < t0 + .45 ? Math.sin(Math.PI * (t - t0) / .45) * 70 : 0), 0);
    const strike = seg(t, .25, .5);                                // the lamp catches at the start
    const prop = lampK > .02 ? u => { ink([[0, 0], [0, -1.2 * u]], .25 * u, '#2A1E14', 'lampH', { taper: false });
      shape(rrect(-1 * u, -3.4 * u, 2 * u, 2.4 * u, .4 * u), 'lantern', { fill: mix('#3A2A1A', '#FFE3A0', strike * lampK), ink: '#120F18', lw: 1.4, sharp: true, emit: strike > .5 ? '#FFC46B' : null });
      if (strike > 0) light(0, -2.2 * u, 300 * strike * lampK, '#FFC46B', 1.1 * lampK); } : null;
    clawd(x, GROUND + 16 - hop, 15, { arm: prop ? .9 : hop > 0 ? .8 : .1, rim: k < .4 || q > .5 ? '#FFD9A0' : null, prop, bounce: 1.6 });
  }

  // ---------- 1948: Shannon ----------
  function shannon(t, x) {
    desk(x - 140, GROUND + 14, 1.2, { screen: '#3A3428', glow: 0 });
    shape(rrect(x - 230, GROUND - 120, 180, 70, 8), 'tele', { fill: '#4A4034', ink: '#120F18', lw: 1.6, sharp: true });
    shape(rect(x - 214, GROUND - 260, 150, 150), 'paper', { fill: '#EFE6D0', ink: '#120F18', lw: 1.2, sharp: true });
    const pick = t > bar(0, 3.5), cand = 'RSDN'[Math.floor(Math.max(0, t - .4) / (BEAT / 4)) % 4];
    text(S.tele, x - 206, GROUND - 210, { font: 'mono', w: 500, size: 13, col: '#2A2218' });
    text(pick ? 'R' : cand, x - 206 + measure(S.tele, { font: 'mono', w: 500, size: 13 }) + 1, GROUND - 210, { font: 'mono', w: 500, size: 13, col: pick ? P.clayDk : '#8A7E68' });
    if (!pick) ['R .83', 'S .07', 'D .04'].forEach((s, i) => text(s, x - 200, GROUND - 180 + i * 18, { font: 'mono', w: 400, size: 11, col: '#6A5E48' }));
    light(x - 140, GROUND - 200, 260, '#FFC46B', .5);
    board(x + 60, GROUND - 330, 270, 160, [[S.s48, 30, '#3A2210', 'mono', 44, 500], [S.sh, 50, '#1B1210', 'cn', 100], [S.shL, 26, '#3A2210', 'cn', 138, 700]], { posts: true, groundY: GROUND + 14, k: seg(t, bar(0, 2.8), bar(0, 3.1)) });
    light(x + 195, GROUND - 260, 340, '#FFC46B', .35);
  }
  // ---------- 1950: Turing ----------
  function turing(t, x) {
    const b = bar(1);
    for (const d of [-1, 1]) {
      shape(rect(x + d * 130 - 90, GROUND - 330, 180, 344), 'booth' + d, { fill: '#3A2A3A', ink: '#120F18', lw: 2, sharp: true });
      shape(rect(x + d * 130 - 76, GROUND - 316, 152, 316), 'cur' + d, { fill: d < 0 ? '#7A3040' : '#2E4A6A', ink: '#120F18', lw: 1.2, sharp: true });
      for (let f = 1; f < 5; f++) ink([[x + d * 130 - 76 + f * 30, GROUND - 312], [x + d * 130 - 76 + f * 30 + Math.sin(t * 2 + f) * 3, GROUND - 4]], 2, 'rgba(0,0,0,.35)', 'fold' + d + f, { taper: false });
    }
    neon(x - 70, GROUND - 520, [['?', 110, '#9FE0FF', 'en', 118]], t, { w: 140, h: 150, on: t > b - .05 ? 1 : 0, flick: b - .05, col: '#9FE0FF' });
    person(x, GROUND + 14, 120, { pose: 'point', col: '#C9A05A', key: 'judge', flip: t % 1.2 > .6, rim: '#9FE0FF' });
    board(x + 300, GROUND - 330, 270, 160, [[S.s50, 30, '#3A2210', 'mono', 44, 500], [S.tu, 46, '#1B1210', 'cn', 98], [S.tuL, 26, '#3A2210', 'cn', 138, 700]], { posts: true, groundY: GROUND + 14, k: seg(t, b - .1, b + .2) });
    light(x + 435, GROUND - 260, 320, '#FFC46B', .3);
  }
  // ---------- 1966: ELIZA ----------
  function eliza(t, x) {
    const b = bar(2);
    desk(x, GROUND + 14, 1.5, { screen: '#0E1A10', glow: 0 });
    shape(rrect(x - 150, GROUND - 330, 300, 230, 18), 'crt', { fill: '#C8BC9C', ink: '#120F18', lw: 2, sharp: true });
    shape(rrect(x - 124, GROUND - 306, 248, 168, 14), 'crtS', { fill: '#0A1A0C', edge: 0, sharp: true, emit: '#103A18', emitA: .6 });
    const g = '#7CFF8A', l1 = typed(S.el1, t, b, b + .5), l2 = t > b + BEAT * 1.5 ? typed(S.el2, t, b + BEAT * 1.5, b + BEAT * 3) : '';
    text(l1, x - 110, GROUND - 270, { font: 'mono', w: 500, size: 16, col: g, glow: .6 });
    text(l2, x - 110, GROUND - 236, { font: 'mono', w: 500, size: 16, col: g, glow: .6 });
    if (frac(bpOf(t) * 2) < .55) { X.fillStyle = g; X.fillRect(x - 110 + (l2 ? measure(l2, { font: 'mono', w: 500, size: 16 }) : 0), GROUND - (l2 ? 250 : 284), 9, 16); }
    light(x, GROUND - 220, 300, '#5CFF7A', .35);
    board(x + 230, GROUND - 330, 290, 160, [[S.s66, 30, '#3A2210', 'mono', 44, 500], [S.el, 50, '#1B1210', 'en', 100, 700], [S.elL, 26, '#3A2210', 'cn', 138, 700]], { posts: true, groundY: GROUND + 14, k: seg(t, b - .1, b + .2) });
    light(x + 375, GROUND - 260, 320, '#FFC46B', .3);
  }
  // ---------- 2013: word2vec, in the stars ----------
  function word2vec(t) {
    const b = bar(3), a = (1 - seg(t, bar(4) - .1, bar(4) + .3)) * seg(t, b - .2, b + .2);
    const P4 = { man: [560, 380], king: [720, 170], woman: [1140, 410], queen: [1300, 200] };
    const st = (p, r) => { light(...p, 40, '#FFF1D0', a); X.fillStyle = rgba('#FFF6E2', a); X.beginPath(); X.arc(...p, r, 0, TAU); X.fill(); };
    const seg2 = (p, q, k) => { if (k <= 0) return; X.save(); X.strokeStyle = rgba('#FFE6B0', .8 * a); X.lineWidth = 2; X.setLineDash([8, 8]); X.beginPath(); X.moveTo(...p); X.lineTo(lerp(p[0], q[0], k), lerp(p[1], q[1], k)); X.stroke(); X.restore(); };
    seg2(P4.man, P4.king, seg(t, b, b + .4)); seg2(P4.woman, P4.queen, seg(t, b + BEAT, b + BEAT + .4)); seg2(P4.man, P4.woman, seg(t, b + BEAT * 1.5, b + BEAT * 1.5 + .4)); seg2(P4.king, P4.queen, seg(t, b + BEAT * 1.5, b + BEAT * 1.5 + .4));
    for (const [k, p] of Object.entries(P4)) { st(p, 7); text(S[k], p[0] + 16, p[1] - 12, { font: 'cn', w: 900, size: 34, col: '#FFF1D0', alpha: a * seg(t, b - .1, b + .3) }); }
    text(S.w2v, 930, 100, { font: 'cn', w: 900, size: 40, col: '#FFF1D0', align: 'center', alpha: a * seg(t, b + .1, b + .5), track: 2 });
  }
  // ---------- 2016: AlphaGo ----------
  function alphago(t, x) {
    const t0 = bar(3, 2.5);
    shape([[x - 200, GROUND - 40], [x + 200, GROUND - 40], [x + 240, GROUND + 6], [x - 240, GROUND + 6]], 'goT', { fill: '#A87A4A', ink: '#120F18', lw: 2, sharp: true });
    X.save(); X.strokeStyle = 'rgba(40,24,10,.6)'; X.lineWidth = 1; for (let i = 0; i < 9; i++) { const u = i / 8; X.beginPath(); X.moveTo(lerp(x - 190, x - 228, 0) + u * 380, GROUND - 38); X.lineTo(x - 228 + u * 456, GROUND + 4); X.stroke(); X.beginPath(); X.moveTo(lerp(x - 190, x - 228, u), GROUND - 38 + u * 42); X.lineTo(lerp(x + 190, x + 228, u), GROUND - 38 + u * 42); X.stroke(); } X.restore();
    for (let i = 0; i < 14; i++) { const u = hash(i + 3), v = hash(i + 9); X.fillStyle = i % 2 ? '#F2EEE4' : '#141218'; X.beginPath(); X.ellipse(x - 200 + u * 400 + v * 20, GROUND - 34 + v * 36, 9, 5, 0, 0, TAU); X.fill(); }
    if (t > t0 - .25) { const q = seg(t, t0 - .25, t0), sx = x + 40, sy = lerp(GROUND - 200, GROUND - 14, easeIn(q)); X.fillStyle = '#141218'; X.beginPath(); X.ellipse(sx, sy, 10, 6, 0, 0, TAU); X.fill(); if (t > t0) light(sx, GROUND - 14, 160, '#FFF1D0', 1.2 * Math.exp(-(t - t0) * 4)); }
    board(x + 270, GROUND - 330, 280, 160, [[S.s16, 30, '#3A2210', 'mono', 44, 500], [S.ag, 46, '#1B1210', 'en', 98, 700], [S.agL, 26, '#3A2210', 'cn', 138, 700]], { posts: true, groundY: GROUND + 14, k: seg(t, t0 - .05, t0 + .25) });
  }

  // ---------- 2017: Transformer — every word links to every other ----------
  const TOK = WORDS.map((w, i) => ({ w, x: (hash(i * 1.7) - .5) * 1800, y: 360 + 200 * hash(i * 2.9 + 1), ph: hash(i + 5) * TAU }));
  function attention(t, c, k) {
    const b4 = bar(4), on = seg(t, b4, b4 + .12), fade = 1 - seg(t, bar(5) - .35, bar(5) + .15);
    const pos = TOK.map(o => [c + o.x + Math.sin(t * .5 + o.ph) * 14, o.y + Math.cos(t * .6 + o.ph) * 10]);
    if (on > 0) {                                                 // every token to every other, weights from a hash, all at once
      X.save(); X.globalCompositeOperation = 'lighter';
      for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) {
        const wgt = hash(i * 31 + j * 7); if (wgt < .78) continue;
        const a = (wgt - .78) / .22 * on * fade * (.45 + .55 * kick(t, 5));
        X.strokeStyle = rgba('#FFD890', .5 * a); X.lineWidth = .6 + 2 * a; X.beginPath(); X.moveTo(...pos[i]); X.lineTo(...pos[j]); X.stroke();
        EM.strokeStyle = rgba('#FFD890', .8 * a); EM.lineWidth = 1.4; EM.beginPath(); EM.moveTo(...pos[i]); EM.lineTo(...pos[j]); EM.stroke();
      }
      X.restore();
    }
    const vis = seg(t, b4 - .5, b4) * fade;
    TOK.forEach((o, i) => {
      const [x, y] = pos[i], f = { font: /[一-鿿]/.test(o.w) ? 'cn' : 'serif', w: 700, size: 22 }, tw = measure(o.w, f) + 24;
      X.save(); X.globalAlpha = vis; X.fillStyle = on > 0 ? 'rgba(30,22,10,.55)' : 'rgba(20,20,40,.45)'; X.beginPath(); X.roundRect(x - tw / 2, y - 18, tw, 30, 15); X.fill();
      X.strokeStyle = on > 0 ? rgba('#FFD890', .8) : 'rgba(200,200,255,.35)'; X.lineWidth = 1.2; X.stroke(); X.restore();
      text(o.w, x, y + 5, { ...f, col: on > 0 ? '#FFF1D0' : '#C8CCF0', align: 'center', alpha: vis, glow: on > 0 ? .4 : 0 });
    });
  }

  // ---------- 2017.06: the paper itself, drifting down to stand by the road ----------
  function paper(t, x) {
    const b = bar(5), fall = easeOut(seg(t, b - .42, b)), w = 470, h = 608, px = x - w / 2, py = GROUND - 650 - (1 - fall) * 1150;
    if (t < b - .42) return;
    const rot = (1 - fall) * .22 * Math.sin(t * 7), land = t > b ? Math.exp(-(t - b) * 5) : 0;
    for (const lx of [px + 70, px + w - 70]) ink([[lx, GROUND - 60], [lx, GROUND + 14]], 6, '#6A5030', 'pleg' + lx % 7, { taper: false });
    light(x, GROUND - 340, 620, '#FFE6B0', .35 + .8 * land);
    X.save(); X.translate(x, py + h / 2); X.rotate(rot); X.translate(-x, -(py + h / 2));
    X.fillStyle = 'rgba(20,14,10,.25)'; X.fillRect(px + 10, py + 12, w, h);
    shape(rect(px, py, w, h), 'page', { fill: '#F8F4EA', ink: '#120F18', lw: 1.4, sharp: true, wob: .4 });
    const ser = (str, y, size, wgt = 600, o = {}) => text(str, o.x ?? x, y, { font: 'serif', w: wgt, size, col: o.col || '#16131C', align: o.align || 'center' });
    X.save(); X.translate(px + 22, py + h - 70); X.rotate(-Math.PI / 2); text(PAPER[11][0], 0, 0, { font: 'serif', w: 600, size: 12, col: '#8A8690' }); X.restore();
    const hl = easeOut(seg(t, b + BEAT, b + BEAT * 1.4));                          // the highlighter across the title
    if (hl > 0) { X.fillStyle = rgba('#FFD45A', .75); X.fillRect(x - 160, py + 50, 320 * hl, 30); EM.fillStyle = rgba('#FFC860', .35); EM.fillRect(x - 160, py + 50, 320 * hl, 30); }
    ser(PAPER[8][0], py + 74, 25, 700);
    for (let i = 0; i < 8; i++) {
      const cx = px + 70 + (i % 4) * 110, cy = py + 116 + Math.floor(i / 4) * 46;
      text(PAPER[i][0], cx, cy, { font: 'serif', w: 700, size: 9.5, col: '#16131C', align: 'center' });
      text(PAPER[i][1], cx, cy + 13, { font: 'serif', w: 600, size: 8.5, col: '#4A4652', align: 'center' });
    }
    ser(PAPER[9][0], py + 232, 13, 700);
    const f = { font: 'serif', w: 600, size: 9.6 }, lw = 340, words = ABSTRACT.split(' '), sp = measure(' ', f);
    let lx = x - lw / 2, ly = py + 256; const hiA = words.indexOf('based'), hiB = hiA + 4, hk = easeOut(seg(t, b + BEAT * 2, b + BEAT * 2.4));
    words.forEach((wd, i) => {
      const ww = measure(wd, f); if (lx + ww > x + lw / 2) { lx = x - lw / 2; ly += 13; }
      if (i >= hiA && i <= hiB && hk > 0) { X.fillStyle = rgba('#FFD45A', .7 * hk); X.fillRect(lx - 1, ly - 9, ww + (i < hiB ? sp : 0) + 2, 12); }
      text(wd, lx, ly, { ...f, col: '#26222C' }); lx += ww + sp;
    });
    text(PAPER[10][0], px + 64, ly + 34, { font: 'serif', w: 700, size: 12, col: '#16131C' });
    for (let i = 0; i < 9; i++) { const yy = ly + 54 + i * 13; if (yy > py + h - 50) break; X.fillStyle = 'rgba(60,56,70,.28)'; X.fillRect(px + 64, yy - 6, (i % 5 === 4 ? 200 : lw), 4); }
    X.fillStyle = 'rgba(60,56,70,.5)'; X.fillRect(px + 64, py + h - 40, 120, 1);
    text(PAPER[12][0], px + 64, py + h - 26, { font: 'serif', w: 600, size: 7.6, col: '#4A4652' });
    X.restore();
    board(x + 300, GROUND - 300, 300, 130, [[S.pap, 40, '#1B1210', 'cn', 60, 900], [S.papL, 22, '#3A2210', 'cn', 100, 700]], { kind: 'brass', posts: true, groundY: GROUND + 14, k: seg(t, b + BEAT * .5, b + BEAT * .8) });
  }

  // a line of text on a dark glass plate, readable over a bright sky or dark roofs alike
  function caption(str, x, y, o = {}) {
    const a = o.alpha ?? 1; if (a <= .003) return;
    const f = { font: o.font || 'cn', w: o.w || 700, size: o.size || 30, track: o.track || 0 }, tw = measure(str, f) + f.size * 1.2, h = f.size * 1.55, sc = o.scale || 1;
    X.save(); X.globalAlpha = a * .82; X.translate(x, y); X.scale(sc, sc); X.fillStyle = '#14101C'; X.beginPath(); X.roundRect(-tw / 2, -h / 2, tw, h, h / 2); X.fill();
    X.globalAlpha = a; X.strokeStyle = rgba(o.rim || '#D8B46A', .8); X.lineWidth = 1.4; X.stroke(); X.restore();
    text(str, x, y + f.size * .36 * sc, { ...f, col: o.col || '#FFF1D0', align: 'center', alpha: a, glow: o.glow ?? .2, scale: sc });
  }
  // a word in the air: a dark glass pill with a gold rim
  function pill(w, x, y, o = {}) {
    const f = { font: /[一-鿿，]/.test(w) ? 'cn' : 'serif', w: 700, size: o.size || 34 }, tw = Math.max(measure(w, f) + 30, f.size * 1.4), h = f.size * 1.3, a = o.alpha ?? 1, on = o.on ?? 0;
    X.save(); X.globalAlpha = a; X.fillStyle = mix('#1A1626', '#5A3A10', on * .6); X.beginPath(); X.roundRect(x - tw / 2, y - h / 2, tw, h, h / 2); X.fill();
    X.strokeStyle = rgba(mix('#B8B4D8', '#FFD890', Math.min(1, on + .3)), .9); X.lineWidth = 1.6 + 1.6 * on; X.stroke(); X.restore();
    if (on > .3) light(x, y, tw, '#FFC46B', .5 * on * a);
    text(w, x, y + f.size * .36, { ...f, col: mix('#D8DAF4', '#FFF4D8', on), align: 'center', alpha: a, glow: on * .5 });
    return tw;
  }
  // lay a row of words out centred on x; returns their centres
  function row(words, x, size, gap = 12) {
    const ws = words.map(w => Math.max(measure(w, { font: /[一-鿿，]/.test(w) ? 'cn' : 'serif', w: 700, size }) + 30, size * 1.4));
    let cx = x - (ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1)) / 2; return ws.map(w => { const c = cx + w / 2; cx += w + gap; return c; });
  }
  // an arc of attention between two words, drawn up to fraction p
  function arc(x0, x1, y, wgt, p, col, a = 1, hk = .32) {
    if (p <= 0 || a <= 0) return;
    const mx = (x0 + x1) / 2, my = y - 60 * hk / .32 - Math.abs(x1 - x0) * hk, pts = [];
    for (let i = 0; i <= 28 * p; i++) { const u = i / 28; pts.push([(1 - u) ** 2 * x0 + 2 * u * (1 - u) * mx + u * u * x1, (1 - u) ** 2 * y + 2 * u * (1 - u) * my + u * u * y]); }
    if (pts.length < 2) return;
    const hot = col !== '#3A4E86';
    for (const [c, al, lw] of hot ? [[X, .9, 2 + 16 * wgt], [EM, .9, 1 + 8 * wgt]] : [[X, .85, 1.5 + 16 * wgt]]) { c.save(); c.strokeStyle = rgba(col, al * a * (.35 + .65 * Math.min(1, wgt * 3))); c.lineWidth = lw; c.lineCap = 'round';
      c.beginPath(); pts.forEach((q, i) => (i ? c.lineTo : c.moveTo).call(c, ...q)); c.stroke(); c.restore(); }
  }

  // ---------- 2017: what attention does — 它 looks at every word, and takes most from 小猫 ----------
  function itCat(t, x) {
    const b = bar(6), y = 560, xs = row(S.it, x, 34), iIt = 6, fly = expoOut(seg(t, b - .35, b + .1)), A = 1 - seg(t, bar(7) - .2, bar(7) + .2);
    if (A <= 0) return;
    const lift = easeOut(seg(t, b + BEAT * .5, b + BEAT * .8)), arcs = seg(t, b + BEAT, b + BEAT * 1.5), win = seg(t, b + BEAT * 2, b + BEAT * 2.2);
    S.it.forEach((w, i) => { if (i === iIt) return;
      arc(xs[iIt], xs[i], y - 26 - lift * 40, S.itW[i], arcs, i === 0 && win > 0 ? '#FFC23A' : '#3A4E86', A);
      if (arcs > .6) caption(Math.round(S.itW[i] * 100) + '%', xs[i], y - 50, { font: 'mono', w: 500, size: i === 0 ? 20 : 14, col: i === 0 && win > 0 ? '#FFE08A' : '#D8DCF0', alpha: seg(arcs, .6, 1) * A, rim: i === 0 && win > 0 ? '#FFC23A' : '#6A78A8' });
    });
    if (win > 0 && win < 1) { const u = easeIO(win), mx = (xs[0] + xs[iIt]) / 2, my = y - 66 - lift * 40 - Math.abs(xs[iIt] - xs[0]) * .32, yy = y - 26 - lift * 40;   // a bead of meaning: 小猫 → 它
      const bx = (1 - u) ** 2 * xs[0] + 2 * u * (1 - u) * mx + u * u * xs[iIt], by = (1 - u) ** 2 * yy + 2 * u * (1 - u) * my + u * u * yy; light(bx, by, 110, '#FFC23A', 1.6 * A);
      shape(ell(bx, by, 9, 9, 10), 'bead', { fill: '#FFF2C0', edge: 0, emit: '#FFC23A' }); }
    S.it.forEach((w, i) => {
      const sx = x + (hash(i * 3.3) - .5) * 1300, sy = 300 + 300 * hash(i * 5.1);
      pill(w, lerp(sx, xs[i], fly), lerp(sy, y, fly) - (i === iIt ? lift * 40 : 0), { alpha: seg(t, b - .4, b - .2) * A, on: i === iIt ? lift : i === 0 ? win : 0 });
    });
    caption(win > .5 ? S.itA : S.itQ, xs[iIt] - 120, y - 270, { w: 900, size: 42, col: win > .5 ? '#FFE08A' : '#FFF1D0', alpha: lift * A, glow: .4, rim: win > .5 ? '#FFC23A' : '#D8B46A', scale: win > .5 ? lerp(1.3, 1, easeOut(seg(t, b + BEAT * 2.1, b + BEAT * 2.4))) : 1 });
    caption(S.itL, x, y + 92, { size: 28, alpha: seg(t, b + BEAT * 3, b + BEAT * 3.3) * A });
  }
  // ---------- 2017: why it mattered — all the words at once, so the work spreads over many GPUs ----------
  function parallel(t, x) {
    const b = bar(7), ws = S.it.slice(0, 8), xa = row(ws, x + 110, 28, 10), ya = 420, yb = 585, a = seg(t, b - .4, b - .1) * (1 - seg(t, bar(8) - .2, bar(8) + .2));
    if (a <= 0) return;
    const lab = (s1, s2, y, col, rim) => { const f = { font: 'cn', w: 700, size: 20 }, w = Math.max(measure(s1, f), measure(s2, f)) + 30, cx = xa[0] - 50 - w / 2;
      caption(s1, cx, y - 15, { size: 20, col, rim, alpha: a }); text(s2, cx, y + 26, { ...f, size: 17, col: '#1B1622', align: 'center', alpha: a }); };
    lab(S.rnn, S.rnnL, ya, '#D8DCF0', '#6A78A8'); lab(S.par, S.parL, yb, '#FFE08A', '#FFC23A');
    const cur = Math.floor(clamp((t - b) / BEAT * 1.5, 0, 7.99));               // the RNN: one word after another
    ws.forEach((w, i) => { pill(w, xa[i], ya, { size: 28, alpha: a, on: t > b && i === cur ? 1 : t > b && i < cur ? .25 : 0 }); });
    const all = seg(t, b + BEAT, b + BEAT * 1.15), pulse = t > b + BEAT ? .55 + .45 * kick(t, 5) : 0;    // the Transformer: everything at once
    if (all > 0) for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) arc(xa[i], xa[j], yb - 20, .05 + .1 * hash(i * 9 + j), all, '#FFC23A', pulse * a, .1);
    ws.forEach((w, i) => pill(w, xa[i], yb, { size: 28, alpha: a, on: all * pulse }));
    const g = seg(t, b + BEAT * 2, b + BEAT * 2.1);                             // a rack of GPUs, all lighting together
    for (let i = 0; i < 16; i++) { const gx = x - 405 + i * 54 + 110, gy = 680;
      shape(rrect(gx - 20, gy - 14, 40, 28, 4), 'gpu' + i, { fill: g > 0 ? mix('#2A2A3A', '#3A5A2A', g) : '#22222E', ink: '#0B0A12', lw: 1.2, sharp: true, alpha: a });
      if (g > 0) { X.fillStyle = rgba('#9CFF7A', a * g * (.6 + .4 * kick(t, 4))); X.fillRect(gx - 12, gy - 4, 24, 8); EM.fillStyle = rgba('#7CFF5A', g); EM.fillRect(gx - 12, gy - 4, 24, 8); } }
    caption(S.gpuL, x + 110, 752, { size: 28, alpha: seg(t, b + BEAT * 2.2, b + BEAT * 2.6) * a });
  }

  // ---------- 2018: GPT-1 · BERT, eating books ----------
  function pretrain(t, x, k) {
    const b = bar(8);
    shape(rect(x - 520, GROUND - 120, 200, 134), 'cart', { fill: '#6A4A30', ink: '#120F18', lw: 2, sharp: true });
    for (let i = 0; i < 18; i++) shape(rect(x - 512 + (i % 6) * 32, GROUND - 120 - Math.floor(i / 6) * 40 - 34, 26, 34), 'bk' + i, { fill: ['#A84D33', '#3E6A8A', '#6E8C52', '#C9A05A', '#7B5CA8'][i % 5], ink: '#120F18', lw: 1, sharp: true });
    const machines = [[x - 120, 'GPT-1', '→'], [x + 260, 'BERT', '↔']];
    machines.forEach(([mx, name, arrow], m) => {
      shape(rrect(mx - 130, GROUND - 300, 260, 314, 18), 'mach' + m, { fill: dk(m ? '#4A6A8A' : '#7A5A8A', k, .4), ink: '#120F18', lw: 2.4, sharp: true });
      shape(ell(mx, GROUND - 300, 70, 26, 22), 'hop' + m, { fill: '#2A2230', ink: '#120F18', lw: 2 });
      shape(rrect(mx - 100, GROUND - 230, 200, 90, 10), 'win' + m, { fill: '#141826', edge: 0, sharp: true, emit: '#2A3550', emitA: .5 });
      const words = m ? ['The', S.mask, 'sat'] : ['The', 'cat', 'sat'], lit = Math.floor(clamp((t - b) / (BEAT / 2), 0, 12)) % 4;
      words.forEach((w, i) => text(m && i === 1 && t > b + BEAT * 2 ? 'cat' : w, mx - 66 + i * 66, GROUND - 178, { font: 'serif', w: 700, size: 22, col: (m ? true : i <= lit) ? '#FFE6A0' : '#5E5A70', align: 'center', glow: .3 }));
      text(arrow, mx, GROUND - 150, { font: 'serif', w: 700, size: 26, col: '#9FC4E8', align: 'center' });
      text(name, mx, GROUND - 60, { font: 'en', w: 900, size: 40, col: '#FFF1D0', align: 'center', glow: .3 });
      for (let j = 0; j < 4; j++) {                                 // a book flies into the hopper on every beat
        const t0 = b + j * BEAT + m * BEAT / 2, q = seg(t, t0, t0 + .45); if (q <= 0 || q >= 1) continue;
        const [bx, by] = [lerp(x - 420, mx, q), lerp(GROUND - 200, GROUND - 310, q) - 160 * Math.sin(Math.PI * q)];
        X.save(); X.translate(bx, by); X.rotate(q * 6); shape(rect(-14, -18, 28, 36), 'fly' + m + j, { fill: ['#A84D33', '#3E6A8A', '#6E8C52', '#C9A05A'][j], ink: '#120F18', lw: 1, sharp: true }); X.restore();
      }
    });
    board(x - 170, GROUND - 610, 520, 170, [[S.s18, 30, '#3A2210', 'mono', 44, 500], [S.g1, 54, '#1B1210', 'en', 104, 900], [S.g1L, 28, '#3A2210', 'cn', 146, 700]], { kind: 'paper', k: seg(t, b - .1, b + .2) });
    seal('OpenAI', x + 400, GROUND - 560, 56, t, b + BEAT, drawOpenAI); seal('Google', x + 520, GROUND - 520, 50, t, b + BEAT * 1.5);
  }
  // ---------- 2019: GPT-2, the unicorn story, then the glass ----------
  function gpt2(t, x, k) {
    const b = bar(9);
    shape(rrect(x - 160, GROUND - 260, 320, 274, 18), 'g2', { fill: dk('#5A6A8A', k, .4), ink: '#120F18', lw: 2.4, sharp: true });
    text('GPT-2', x, GROUND - 60, { font: 'en', w: 900, size: 44, col: '#FFF1D0', align: 'center', glow: .3 });
    const roll = seg(t, b, b + BEAT * 2);                            // the story unrolls out of the top
    const ph = 260 * roll;
    shape(rect(x - 120, GROUND - 260 - ph, 240, ph + 6), 'scroll', { fill: '#F2EAD8', ink: '#120F18', lw: 1.2, sharp: true });
    for (let i = 0; i < Math.floor(ph / 22); i++) ink([[x - 100, GROUND - 266 - i * 22], [x - 100 + 120 + 70 * hash(i), GROUND - 266 - i * 22]], 2.2, '#8A7E68', 'sl' + i, { taper: false });
    if (t > b + BEAT * 1.5) {                                        // the unicorn
      const q = backOut(seg(t, b + BEAT * 1.5, b + BEAT * 2)), ux = x + 200, uy = GROUND - 420;
      X.save(); X.translate(ux, uy); X.scale(q, q);
      shape([[-60, 0], [-40, -30], [20, -34], [44, -60], [62, -54], [54, -26], [60, 10], [40, 14], [36, 50], [24, 50], [20, 16], [-30, 16], [-34, 50], [-46, 50], [-48, 14]], 'uni', { fill: '#F4F0FF', ink: '#120F18', lw: 2 });
      ink([[52, -58], [72, -100]], 5, '#FFD86A', 'horn', { emit: '#FFD86A' }); X.restore();
      light(ux, uy, 200 * q, '#E6D8FF', .6);
    }
    const dome = easeIn(seg(t, bar(9, 2.6), bar(9, 3))), dy = lerp(-500, 0, dome);
    if (dome > 0) {
      X.save(); X.globalAlpha = .55; X.fillStyle = 'rgba(200,230,255,.25)'; X.beginPath(); X.ellipse(x, GROUND - 200 + dy, 250, 330, 0, Math.PI, TAU); X.lineTo(x + 250, GROUND + 14 + dy); X.lineTo(x - 250, GROUND + 14 + dy); X.closePath(); X.fill();
      X.strokeStyle = 'rgba(230,245,255,.9)'; X.lineWidth = 3; X.stroke(); X.restore();
      ink([[x - 150, GROUND - 420 + dy], [x - 190, GROUND - 260 + dy]], 6, 'rgba(255,255,255,.6)', 'shine', { taper: true });
      if (dome >= 1) light(x, GROUND - 200, 400, '#E0F0FF', .8 * Math.exp(-(t - bar(9, 3)) * 5));
    }
    if (t > bar(9, 3.4)) { const q = backOut(seg(t, bar(9, 3.4), bar(9, 3.7))); X.save(); X.translate(x, GROUND - 140); X.scale(q, q);
      shape(rrect(-34, -20, 68, 56, 8), 'lock', { fill: '#C9A45C', ink: '#120F18', lw: 2, sharp: true }); X.strokeStyle = '#120F18'; X.lineWidth = 7; X.beginPath(); X.arc(0, -20, 22, Math.PI, TAU); X.stroke(); X.restore(); }
    board(x - 600, GROUND - 400, 330, 170, [[S.s19, 30, '#3A2210', 'mono', 44, 500], [S.g2, 50, '#1B1210', 'en', 100, 900], [S.g2L, 25, '#3A2210', 'cn', 142, 700]], { posts: true, groundY: GROUND + 14, k: seg(t, b - .1, b + .2) });
  }
  // ---------- 2019: the papers spin in — 太危险 — and in November it is stamped released ----------
  function news(t, x) {
    const b = bar(10), q = easeOut(seg(t, b - .2, b + .3)), nw = 540, nh = 380, ny = GROUND - 600;
    ink([[x - 200, ny + nh], [x - 200, GROUND + 14]], 9, '#3A2618', 'nL', { taper: false }); ink([[x + 200, ny + nh], [x + 200, GROUND + 14]], 9, '#3A2618', 'nR', { taper: false });
    if (q > 0) {
      X.save(); X.translate(x, ny + nh / 2); X.rotate((1 - q) * Math.PI * 4); X.scale(lerp(.08, 1, q), lerp(.08, 1, q)); X.translate(-x, -(ny + nh / 2));
      shape(rect(x - nw / 2, ny, nw, nh), 'newsp', { fill: '#EDE6D4', ink: '#120F18', lw: 2, sharp: true, wob: .5 });
      text(S.news, x, ny + 52, { font: 'cn', w: 900, size: 40, col: '#16131C', align: 'center', track: 10 });
      text(S.newsEn, x, ny + 76, { font: 'en', w: 700, size: 13, col: '#4A4652', align: 'center', track: 6 });
      X.fillStyle = '#16131C'; X.fillRect(x - nw / 2 + 24, ny + 88, nw - 48, 3); X.fillRect(x - nw / 2 + 24, ny + 94, nw - 48, 1);
      text(S.newsH, x, ny + 160, { font: 'cn', w: 900, size: 54, col: '#16131C', align: 'center' });
      text(S.newsS, x, ny + 200, { font: 'cn', w: 700, size: 24, col: '#5A2A1A', align: 'center' });
      shape(rect(x - nw / 2 + 28, ny + 222, 170, 130), 'nimg', { fill: '#C8C0AE', ink: '#120F18', lw: 1, sharp: true });
      X.save(); X.translate(x - nw / 2 + 113, ny + 292); X.scale(.9, .9);
      shape([[-60, 0], [-40, -30], [20, -34], [44, -60], [62, -54], [54, -26], [60, 10], [40, 14], [36, 50], [24, 50], [20, 16], [-30, 16], [-34, 50], [-46, 50], [-48, 14]], 'nuni', { fill: '#F4F0FF', ink: '#120F18', lw: 1.6 });
      ink([[52, -58], [70, -96]], 4, '#B8902A', 'nhorn'); X.restore();
      for (let i = 0; i < 9; i++) { X.fillStyle = 'rgba(40,36,50,.35)'; X.fillRect(x - nw / 2 + 218, ny + 230 + i * 14, i % 4 === 3 ? 170 : 290, 5); }
      if (t > bar(10, 2)) {                                                   // the stamp, slammed on beat 3
        const sq = easeIn(seg(t, bar(10, 2) - .12, bar(10, 2))), sc = lerp(2.4, 1, sq);
        X.save(); X.translate(x + 120, ny + 290); X.rotate(-.16); X.scale(sc, sc); X.globalAlpha = sq;
        X.strokeStyle = '#C0281E'; X.lineWidth = 5; X.strokeRect(-150, -46, 300, 92); X.lineWidth = 2; X.strokeRect(-142, -38, 284, 76); X.restore();
        text(S.stamp, x + 120, ny + 286, { font: 'cn', w: 900, size: 34, col: '#C0281E', align: 'center', rot: -.16, alpha: sq, scale: sc });
        text(S.stamp2, x + 120 + 4, ny + 318, { font: 'cn', w: 700, size: 20, col: '#C0281E', align: 'center', rot: -.16, alpha: sq, scale: sc });
        if (sq >= 1) light(x + 120, ny + 290, 420, '#FF7A50', .9 * Math.exp(-(t - bar(10, 2)) * 5));
      }
      X.restore();
    }
    [[-420, '#4F7EA0'], [-330, '#D8994A'], [330, '#6E8C52'], [430, '#B8607A']].forEach(([dx, c], i) => {     // reporters, flashing on the beats
      const cam = s => { shape(rrect(-16 * s, -70 * s, 32 * s, 22 * s, 4 * s), 'cam' + i + s, { fill: '#2A2830', ink: '#0B0A12', lw: 1.2 }); };
      person(x + dx, GROUND + 14, 112, { pose: 'hold', col: c, key: 'rep' + i, flip: dx > 0, prop: cam });
      const ft = b + (i % 2 ? BEAT * .5 : 0) + Math.floor(clamp((t - b - (i % 2 ? BEAT * .5 : 0)) / BEAT, 0, 3)) * BEAT;
      if (t > ft && t < ft + .25 && t > b) { const fx = x + dx + (dx > 0 ? -34 : 34), fy = GROUND - 110; light(fx, fy, 260, '#FFFFFF', 1.4 * (1 - (t - ft) / .25)); shape(star(fx, fy, 22 * (1 - (t - ft) / .25)), 'fl' + i, { fill: '#FFFFFF', edge: 0, emit: '#FFFFFF' }); }
    });
  }

  // ---------- 2020.01: Scaling Laws, a billboard ----------
  function scaling(t, x, k) {
    const b = bar(11), bx = x - 360, by = GROUND - 640, bw = 720, bh = 420;
    ink([[bx + 120, by + bh], [bx + 120, GROUND + 14]], 12, '#3A2E28', 'bbL', { taper: false }); ink([[bx + bw - 120, by + bh], [bx + bw - 120, GROUND + 14]], 12, '#3A2E28', 'bbR', { taper: false });
    shape(rect(bx, by, bw, bh), 'bb', { fill: '#F2EAD8', ink: '#120F18', lw: 3, sharp: true });
    text(S.sl, bx + 40, by + 62, { font: 'en', w: 900, size: 40, col: '#1B1622' }); text(S.slD, bx + bw - 40, by + 62, { font: 'mono', w: 500, size: 26, col: '#8A3A22', align: 'right' });
    text(S.slL, bx + 40, by + 104, { font: 'cn', w: 700, size: 28, col: '#3A2E28' });
    const ox = bx + 90, oy = by + bh - 60, aw = bw - 160, ah = bh - 190;
    ink([[ox, oy - ah], [ox, oy], [ox + aw, oy]], 3, '#1B1622', 'axes', { taper: false });
    text(S.cx, ox + aw, oy + 36, { font: 'cn', w: 700, size: 20, col: '#3A2E28', align: 'right' }); text(S.cy, ox - 12, oy - ah - 10, { font: 'cn', w: 700, size: 20, col: '#3A2E28' });
    const q = seg(t, b, b + BEAT * 2.5);
    for (let i = 0; i < 9; i++) { const u = i / 8; if (u > q + .05) break; const px = ox + 30 + u * (aw - 60), py = oy - ah + 30 + u * (ah - 60) + (hash(i) - .5) * 16; X.fillStyle = '#B0281F'; X.beginPath(); X.arc(px, py, 6, 0, TAU); X.fill(); }
    if (q > 0) ink([[ox + 20, oy - ah + 20], [lerp(ox + 20, ox + aw - 20, q), lerp(oy - ah + 20, oy - 20, q)]], 4, '#B0281F', 'law', { taper: false });
    light(x, by + bh / 2, 600, '#FFF1D0', .2);
  }

  // ---------- 2020.05: GPT-3 rises ----------
  // A colossal stepped cylinder far behind the town (its own parallax layer, hazed by the air between, its foot hidden by
  // the hills and roofs in front). It heaves up out of the ground on the drop in a cloud of dust, lit from the sun's side;
  // its 96 layers are rings of light, and on every kick a pulse runs up through them, a forward pass. The eye opens
  // when it is up, and flares when it answers the fourth example.
  const GX = camX(bar(12) + .6) * .22 + 380, GB = 840;
  const TIERS = [[0, 330, 330, 300], [330, 560, 230, 205], [560, 720, 150, 130]];   // [from, to] above the foot, half-widths
  function giant(t, c) {
    const b = bar(12), rise = easeOut(seg(t, b - .05, b + 1.3)), dy = (1 - rise) * 900;
    if (rise <= 0) return;
    const sh = t > b && t < b + 1.2 ? shake(t, 9 * (1 - (t - b) / 1.2)) : [0, 0];
    const sunS = clamp(((1300 - (camX(t) - 600) * .02) - (GX - c + W / 2)) / 500, -1, 1), phi = sunS * 1.1;   // where the sun is
    const shade = u => { const th = Math.asin(2 * u - 1), l = Math.max(0, Math.cos(th - phi));
      return mix(mix('#141724', '#D6BE9C', .06 + .8 * l * l), '#8FA6C4', .12); };
    X.save(); X.translate(sh[0], sh[1] + dy);
    const kt = t - lastHit(ONSETS.kick, t), front = GB - kt / .5 * 760, pk = Math.exp(-kt * 1.6);
    TIERS.forEach(([a, z, hw0, hw1], ti) => {
      const y0 = GB - a, y1 = GB - z, hw = y => lerp(hw0, hw1, (y0 - y) / (y0 - y1));
      const g = X.createLinearGradient(GX - hw0, 0, GX + hw0, 0); for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, shade(i / 10));
      X.fillStyle = g; X.beginPath(); X.moveTo(GX - hw0, y0 + 20); X.lineTo(GX - hw1, y1); X.lineTo(GX + hw1, y1); X.lineTo(GX + hw0, y0 + 20); X.closePath(); X.fill();
      X.strokeStyle = 'rgba(12,12,22,.28)'; X.lineWidth = 2;                       // ribs, closer together towards the edges
      for (let d = -75; d <= 75; d += 25) { const sn = Math.sin(d * Math.PI / 180); X.beginPath(); X.moveTo(GX + hw0 * sn, y0 + 20); X.lineTo(GX + hw1 * sn, y1); X.stroke(); }
      for (let y = y0 - 10; y > y1 + 6; y -= 9) {                                // the layers: rings of small lights
        const w = hw(y), boost = Math.exp(-(((y - front) / 46) ** 2)) * pk;
        X.fillStyle = 'rgba(10,12,24,.22)'; X.fillRect(GX - w, y + 3, 2 * w, 1.5);
        for (let d = -62.5; d <= 62.5; d += 25) {
          const sn = Math.sin(d * Math.PI / 180), face = Math.cos(d * Math.PI / 180), on = hash(y * .37 + d + ti * 5) < .55 + .3 * kick(t, 4);
          const L = face * ((on ? .6 : .1) + 1.3 * boost); if (L < .05) continue;
          const lx = GX + w * sn - 7 * face;
          X.fillStyle = rgba(mix('#4A6A90', '#CFF0FF', clamp(L)), clamp(.35 + L)); X.fillRect(lx, y, 14 * face, 3);
          if (L > .4) { EM.fillStyle = rgba('#7FC8FF', clamp(L - .3)); EM.fillRect(lx, y - 1, 14 * face, 5); }
        }
      }
      const ly = y1, lw = hw1 + 16;                                              // a ledge round the top of the tier
      X.fillStyle = shade(.5); X.beginPath(); X.ellipse(GX, ly, lw, 11, 0, 0, TAU); X.fill();
      X.strokeStyle = rgba('#FFE9C8', .55); X.lineWidth = 2; X.beginPath(); X.ellipse(GX, ly, lw, 11, 0, sunS < 0 ? Math.PI * .55 : -Math.PI * .45, sunS < 0 ? Math.PI * 1.45 : Math.PI * .45); X.stroke();
      const ex = sunS < 0 ? -1 : 1;                                             // the sunlit edge
      ink([[GX + ex * hw0, y0 + 20], [GX + ex * hw1, y1]], 3, rgba('#FFEBD0', .75 * Math.abs(sunS) + .2), 'grim' + ti, { taper: false });
      ink([[GX - ex * hw0, y0 + 20], [GX - ex * hw1, y1]], 2.4, 'rgba(10,9,16,.6)', 'gdk' + ti, { taper: false });
    });
    const top = GB - 720;                                                        // the crown, its eye and a mast
    X.fillStyle = shade(.45); X.beginPath(); X.ellipse(GX, top, 130, 62, 0, Math.PI, TAU); X.fill();
    ink([[GX, top - 62], [GX, top - 150]], 5, '#2A2E40', 'mast', { taper: false });
    const blink = frac(bpOf(t)) < .2 ? 1 : .2; X.fillStyle = rgba('#FF6A50', blink); X.beginPath(); X.arc(GX, top - 152, 6, 0, TAU); X.fill(); if (blink > .5) light(GX, top - 152, 60, '#FF6A50', .8);
    const ey = GB - 640, open = easeOut(seg(t, b + 1.1, b + 1.4)), flare = t > bar(15) ? Math.exp(-(t - bar(15)) * 3.5) : 0;
    X.fillStyle = '#0A0B14'; X.beginPath(); X.ellipse(GX, ey, 100, 36, 0, 0, TAU); X.fill();                 // socket, iris, core
    if (open > 0) { X.fillStyle = mix('#C8761E', '#FFD27A', flare); X.beginPath(); X.ellipse(GX, ey, 80 * open, 24 * open, 0, 0, TAU); X.fill();
      X.fillStyle = mix('#FFE7A8', '#FFFFFF', flare); X.beginPath(); X.ellipse(GX, ey, 34 * open, 14 * open, 0, 0, TAU); X.fill();
      EM.fillStyle = '#FFB050'; EM.beginPath(); EM.ellipse(GX, ey, 40 * open, 16 * open, 0, 0, TAU); EM.fill();
      light(GX, ey, (200 + 520 * flare) * open, '#FFB050', .55 + 1.2 * flare); }
    X.save(); X.globalCompositeOperation = 'source-atop';                      // the air between: haze, thickest at the foot
    const hz = X.createLinearGradient(0, GB, 0, GB - 900); hz.addColorStop(0, rgba('#BFD0E6', .5)); hz.addColorStop(.4, rgba('#BFD0E6', .16)); hz.addColorStop(1, rgba('#BFD0E6', .04));
    X.fillStyle = hz; X.fillRect(GX - 500, GB - 1000, 1000, 1100); X.restore();
    X.restore();
    const lt = t - b;                                                           // dust thrown up round its foot
    if (lt > 0 && lt < 4) for (let i = 0; i < 18; i++) {
      const px = GX + (hash(i) - .5) * 1000 + (hash(i + 2) - .5) * 140 * lt, py = GB - 30 - 120 * hash(i + 3) - lt * 40 * hash(i + 5);
      const r = (110 + 120 * hash(i + 7)) * (.5 + 1.1 * expoOut(clamp(lt / 1.6))), a = .6 * seg(lt, 0, .2) * (1 - seg(lt, .8, 4));
      const g = X.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, rgba('#E4D8C4', a)); g.addColorStop(.6, rgba('#D8CCB8', a * .45)); g.addColorStop(1, rgba('#D8CCB8', 0));
      X.fillStyle = g; X.fillRect(px - r, py - r, 2 * r, 2 * r);
    }
    if (t > b) burst(GX, GB - 420, t, b, { life: 2.6 });
  }
  // ---------- few-shot: three examples on an easel; it answers the fourth ----------
  function fewshot(t, x, k) {
    const b = bar(14);
    ink([[x - 230, GROUND + 14], [x - 180, GROUND - 330]], 8, '#3A2618', 'eL'); ink([[x + 230, GROUND + 14], [x + 180, GROUND - 330]], 8, '#3A2618', 'eR');
    shape(rect(x - 260, GROUND - 400, 520, 330), 'easel', { fill: '#F2EAD8', ink: '#120F18', lw: 3, sharp: true });
    [[S.c1, b], [S.c2, b + BEAT], [S.c3, b + BEAT * 2]].forEach(([s, t0], i) => {
      if (t < t0) return; const q = backOut(seg(t, t0, t0 + .2));
      text(s, x - 200, GROUND - 330 + i * 90, { font: 'cn', w: 900, size: 54 * q, col: '#1B1622' });
    });
    const qx = x - 200 + measure(S.c3, { font: 'cn', w: 900, size: 54 }), qy = GROUND - 150;
    if (t > b + BEAT * 2 && t < bar(15)) text(S.q, qx, qy, { font: 'en', w: 900, size: 54, col: '#B0281F', alpha: frac(bpOf(t) * 2) < .6 ? 1 : .3 });
    if (t > bar(15)) { const q = expoOut(seg(t, bar(15), bar(15) + .3)); text(S.bird, qx, qy, { font: 'serif', w: 700, size: 58 * lerp(1.6, 1, q), col: '#B0281F', glow: .6 * (1 - q) + .2 }); light(qx + 60, qy - 20, 260, '#FFC46B', 1.2 * Math.exp(-(t - bar(15)) * 3)); }
    if (t > bar(15, .5)) text(S.icl, x, GROUND - 440, { font: 'cn', w: 700, size: 30, col: '#1B1622', align: 'center', alpha: seg(t, bar(15, .5), bar(15, .9)) });
    [[-380, '#4F7EA0'], [-470, '#D8994A'], [350, '#6E8C52'], [450, '#B8607A']].forEach(([dx, c], i) => person(x + dx, GROUND + 14, 104, { pose: t > bar(15) + i * .08 ? 'cheer' : 'stand', col: c, key: 'fs' + i, flip: dx > 0, phase: i * .3 }));
  }

  // ---------- the opening title: a spark from the lamp writes it across the night sky ----------
  function opening(t) {
    if (t > bar(1) + .3) return;
    screen();
    const lift = (crane(t) + 420) * .78, out = 1 - seg(t, bar(0, 2.6), bar(1) + .1), y = 410 - lift;
    lightType(S.title, W / 2, y, t, .3, { from: [W / 2 - 590, 1180], font: 'cn', w: 900, size: 156, track: 30, land: 1.05, alpha: out });
    const la = seg(t, 1.2, 1.55) * out, rule = easeOut(seg(t, 1.25, 1.9));
    text(S.titleEn, W / 2, y + 112, { font: 'mono', w: 500, size: 24, col: '#FFF1D0', align: 'center', track: 9, alpha: la });
    X.save(); X.globalAlpha = out; X.strokeStyle = rgba('#F2B655', .9); X.lineWidth = 2;
    for (const d of [-1, 1]) { X.beginPath(); X.moveTo(W / 2 + d * 150, y + 168); X.lineTo(W / 2 + d * (150 + 330 * rule), y + 168); X.stroke(); }
    X.restore();
    for (const d of [-1, 1]) if (rule > 0) light(W / 2 + d * (150 + 330 * rule), y + 168, 40, P.amber, out);
    text(S.titleY, W / 2, y + 180, { font: 'en', w: 700, size: 34, col: '#F2D08A', align: 'center', track: 6, alpha: la, glow: .3 });
    if (t > 1.35) light(W / 2, y, 900, '#FFC46B', .5 * Math.exp(-(t - 1.35) * 2.5) * out);
  }

  // ---------- the breakthrough titles, written in light across the sky ----------
  function breakthroughText(t) {
    screen();
    const b4 = bar(4), out4 = 1 - seg(t, bar(5) - .75, bar(5) - .4);
    if (t > b4 && out4 > 0) {
      lightType(S.tf, W / 2, 165, t, b4, { from: [W / 2 + 340, 560], size: 150, land: 1.1, alpha: out4 });
      text(S.tfS, W / 2, 272, { font: 'mono', w: 500, size: 24, col: '#FFF1D0', align: 'center', track: 6, alpha: seg(t, b4 + 1.1, b4 + 1.4) * out4 });
      text(S.tfL, W / 2, 330, { font: 'cn', w: 700, size: 34, col: '#FFE6B0', align: 'center', alpha: seg(t, bar(4, 2.5), bar(4, 2.9)) * out4, glow: .3 });
    }
    if (t > b4 && t < bar(5) - .3) seal('Google', 1740, 160, 66, t, bar(4, 2));
    const b12 = bar(12), out12 = 1 - seg(t, bar(13, 3), bar(14) - .1);
    if (t > b12 && out12 > 0) {
      X.save(); X.globalAlpha = out12;
      lightType(S.g3, 560, 190, t, b12, { from: [W / 2 + 300, 420], size: 170, land: 1.0 });
      X.restore();
      text(S.g3S, 560, 278, { font: 'mono', w: 500, size: 28, col: '#FFF1D0', align: 'center', track: 6, alpha: seg(t, b12 + 1, b12 + 1.3) * out12 });
      text(S.g3L, 560, 336, { font: 'cn', w: 900, size: 40, col: '#FFE6B0', align: 'center', alpha: seg(t, bar(13), bar(13) + .3) * out12, glow: .3 });
      if (out12 > .5) seal('OpenAI', 1740, 160, 66, t, bar(12, 2), drawOpenAI);
    }
  }

  MBLUR = t => WHIPS.some(n => t > bar(n) - .3 && t < bar(n) + .1) || (t > bar(4) - .02 && t < bar(4) + .4) || (t > bar(12) - .02 && t < bar(12) + .4) ? 6
    : [1, 2, 3, 5, 6, 7, 10, 13, 14, 15].some(n => t > bar(n) - .25 && t < bar(n) + .2) ? 3 : 1;
  const prevMB = MBLUR;
  scenes([[0, road]]);
  window.CH1_MBLUR = prevMB;
  window.CH1_TAIL = t => fewshot(t, FSX, 1);                   // the valley keeps drawing the easel until it has passed
})();
