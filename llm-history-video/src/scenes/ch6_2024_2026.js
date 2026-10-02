// ch6_2024_2026.js: bars 52–74 (2:12.4–3:09.7), from the deepest night of the film to morning.
//   🔥 o1 (bars 52–55, the break: the bass drops out). The city's lights go out until only the chalkboard is lit; the
//      camera pushes into the chalk strawberry and comes out in the o1 page: the same question, then 正在思考. We dive
//      into the thinking: a path of light in a maze, hitting walls on the notes and turning back, thoughts drifting off
//      it. The walls fall, the path walks out, and the answer comes back: 3 r's, three seeds lighting on a strawberry.
//   bar 56     Computer Use · MCP: before dawn, a roadside computer whose pointer moves and clicks by itself; behind it a
//              hub (the MCP mark) and cables plugging into tools on the hits.
//   🔥 DeepSeek-R1 (bars 57–59): east, at first light. The DeepSeek page with 深度思考 (R1) on, the grey thinking racing
//      past until 等等，我再想想。; then a GPU tower shaking with its LED ticker (英伟达单日市值蒸发约 5900 亿美元)
//      scrolling in; then the App Store chart, DeepSeek climbing a place a beat to #1.
//   VIII · 智能体 (2025), dawn
//   bar 60     Claude Code: Clawd jumps into the terminal (into its own welcome box), the commands run on the hits and
//              the code flies out of the window to build a little house by the road.
//   bar 61     Manus invitation code, and everybody's Ghibli portrait: a crowd grabs at a golden ticket; then the windows of
//              the houses behind turn into soft painted portraits.
//   bar 62     IMO gold: a gold medal swings down on a ribbon and turns over to show the problem.
//   bar 63     the stars of late 2025: lantern bearers walking in, one name lighting per beat.
//   IX · 现在 (2026), sunrise
//   bar 64     OpenClaw: a lobster molts twice on the kicks (Clawdbot → Moltbot → OpenClaw); beside it the Moltbook tank,
//              lobsters chatting, people pressed to the glass.
//   bar 65     Claude Cowork: software offices topple like dominoes; a stock ticker scrolls in.
//   bar 66     Seedance 2.0: a clapperboard snaps on the kick, a screen unrolls and the film talks.
//   bar 67     the Spring Festival red-packet war: red packets snowing down, milk-tea cups stacking up on the beats.
//   bar 68     Nano Banana 2 · GPT Image 2: two posters with clean lettering; a hand counts its fingers: five.
//   bar 69     April 2026: three runners breaking the tape together.
//   bar 69     (English cut) 2026.04, the busiest release month: GPT-5.5, DeepSeek-V4 and Claude Opus 4.7 race through the tape
//   bar 71     the panorama: the camera rises and the golden line of the whole film lies below, 1948 to 2026, every
//              station lighting in order, the five breakthroughs biggest, and all the seals at once.
//   bars 72–74 the end of the road, morning: the lamp goes out by itself, the gold thread stops, the paper ahead is
//              still blank. Clawd sets down a stone for 2026; a sign of light: 20?? 下一站？ A wink, and dark.
(() => {
  const GROUND = 905, B52 = bar(52), B56 = bar(56), B57 = bar(57), B60 = bar(60), B64 = bar(64), B71 = bar(71), B72 = bar(72), END = DUR;
  const S = {
    q: T_('strawberry 里有几个 r？'), model: T_('ChatGPT o1-preview'), think: T_('正在思考'), done: T_('已思考 7 秒'),
    a1: T_('strawberry 里有 3 个 r。'), a2: T_('分别是第 3、8、9 个字母。'), ph: T_('给“ChatGPT”发送消息'), foot: T_('ChatGPT 也可能会犯错。请核查重要信息。'),
    o1: T_('o1'), o1d: T_('2024.09.12 · 先思考，再回答'), o1L: T_('推理时的算力，成为第二条 Scaling 曲线'),
    th: ['把单词拆开：s-t-r-a-w-b-e-r-r-y', '第 3 个字母是 r', '第 8 个也是 r……', '等等，第 9 个还是 r', '再数一遍：1、2、3'].map(T_),
    cu: T_('Computer Use · MCP'), cuL: T_('2024.10–11 · AI 学会用电脑和工具'), form: T_('预订机票'), from: T_('出发：上海'), to: T_('到达：东京'), sub: T_('提交'), ok: T_('已预订 ✓'),
    r1: T_('DeepSeek-R1'), r1d: T_('2025.01.20 · 开源推理模型'), r1L: T_('纯强化学习，自己学会了反思'), dsq: T_('9.11 和 9.9 哪个大？'), dsHead: T_('已深度思考（用时 12 秒）'),
    dsT: ['嗯，用户问 9.11 和 9.9 哪个大。', '先比整数部分，都是 9。', '再比小数部分：0.11 和 0.9。', '11 比 9 大，所以 9.11 更大？', '等等，我再想想。', '0.9 应该看成 0.90。', '0.90 比 0.11 大。', '所以是 9.9 更大。', '再检查一遍：9.90 − 9.11 = 0.79 > 0。', '没错。'].map(T_),
    dsA: T_('9.9 更大。'), dsA2: T_('把 9.9 写成 9.90，再逐位比较：0.90 > 0.11。'), dsPh: T_('给 DeepSeek 发送消息'), dsR1: T_('深度思考 (R1)'), dsWeb: T_('联网搜索'),
    t2: [['Table 2 | An interesting “aha moment” of an intermediate version of DeepSeek-R1-Zero.', 'cap'], ['Question: If a > 1, then the sum of the real solutions of √(a − √(a + x)) = x is equal to', 'q'],
      ['Response: <think>', ''], ['To solve the equation √(a − √(a + x)) = x, let’s start by squaring both ···', ''], ['(√(a − √(a + x)))² = x²  ⟹  a − √(a + x) = x².', ''],
      ['Rearrange to isolate the inner square root term:', ''], ['(a − x²)² = a + x  ⟹  a² − 2ax² + (x²)² = a + x  ⟹  x⁴ − 2ax² − x + (a² − a) = 0', ''], ['...', ''],
      ['', 'red'], ['Let’s reevaluate this step-by-step to identify if the correct sum can be ···', 'after'], ['We started with the equation:', 'after'], ['√(a − √(a + x)) = x', 'after'],
      ['First, let’s square both sides:', 'after'], ['a − √(a + x) = x²  ⟹  √(a + x) = a − x²', 'after'], ['Next, I could square both sides again, treating the equation: ···', 'after']].map(([a, k]) => [T_(a), k]),
    red: ['Wait,', ' wait.', ' Wait.', ' That’s an aha moment I can flag here.'].map(T_), homage: T_('DeepSeek-R1 论文 · Table 2：“Wait, wait. Wait. That’s an aha moment I can flag here.”'), arx: T_('DeepSeek-AI · DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning · arXiv:2501.12948'),
    nv: T_('英伟达单日市值蒸发约 5900 亿美元 · '), nvd: T_('NVDA  −17%'), store: T_('排行榜'), free: T_('免费 App'), paid: T_('付费 App'), get: T_('获取'), us: T_('美国'),
    apps: [['ChatGPT', '效率'], ['Threads', '社交'], ['Google', '工具'], ['DeepSeek - AI 助手', '效率']].map(([a, b]) => [T_(a), T_(b)]), first: T_('冲上美区 App Store 第一'),
    cc: T_('Claude Code'), ccL: T_('2025.02 · AI 自己写代码、跑命令、交付'), ccW: T_('Welcome to Claude Code!'), ccH: T_('/help for help, /status for your current setup'), ccCwd: T_('cwd: /home/clawd/road'),
    ccP: T_('在路边盖一座小房子'), ccT: [['Write', 'house/walls.ts', 'Wrote 64 lines to house/walls.ts'], ['Write', 'house/roof.ts', 'Wrote 31 lines to house/roof.ts'], ['Bash', 'npm run build', '✓ build succeeded in 1.2s']].map(r => r.map(T_)),
    ccDone: T_('小房子盖好了，灯也通上电了。'),
    manus: T_('Manus 邀请码'), ghibli: T_('2025.03 · 一码难求 · 全网“吉卜力”'),
    imo: T_('IMO 2025'), imoG: T_('金牌'), imoL: T_('2025.07 · AI 达到数学奥赛金牌水平'), imoQ: T_('第 1 题'), imoF: T_('n ≥ 3，平面上的 n 条直线……'),
    stars: T_('2025 下半年 · 群星'),
    claw: ['Clawdbot', 'Moltbot', 'OpenClaw'].map(T_), clawL: T_('2026.01 · 开源个人智能体爆火'), molt: T_('Moltbook · 只许 AI 发帖'),
    cw: T_('Claude Cowork'), cwL: T_('2026.01–02 · 智能体走进办公室'), cwTick: T_('软件股一天蒸发约 2850 亿美元 · '), cwB: ['CRM', '法务', '财务', '设计', '客服', '数据'].map(T_),
    sd: T_('Seedance 2.0'), sdD: T_('2026.02.12'), sdL: T_('电影级 AI 视频，原生音画同步'), sdS: T_('SCENE 1   TAKE 1'), sd1: T_('“你听见了吗？”'), sd2: T_('“是海浪的声音。”'),
    hb: T_('2026 春节 · AI 红包大战'), tea: T_('9 小时 1000 万单'),
    nb: T_('Nano Banana 2'), gi: T_('GPT Image 2'), poster1: T_('新春快乐'), poster2: T_('HAPPY 2026'), imgL: T_('2026.02 / 04 · AI 画图：字写对了，手指也终于是五根了'),
    apr: T_('2026.04 · 史上最密集的发布月'), run: ['GPT-5.5', 'DeepSeek-V4', 'Claude Opus 4.7'].map(T_),
    whale: T_('DeepSeek “鲸鱼娘”'), whaleL: T_('AI 拟人二创出圈'), girls: ['Claude', 'GPT', 'Gemini'].map(T_),
    g6: T_('GPT-6 Astra'), g6d: T_('2026.09.03'), o55: T_('Claude Opus 5.5'), o55d: T_('2026.09.22'), newest: T_('2026.09 · 最新'),
    side: [['Gemini 3.8 Flash', '09.02', 'gemini'], ['DeepSeek V4.1-Flash', '09.10', 'deepseek'], ['Grok 4.7', '09.21', 'grok']].map(([a, b, c]) => [T_(a), T_(b), c]),
    pano: T_('1948 — 2026'), y2025: T_('2025'), y2026: T_('2026'),
    next1: T_('20??'), next2: T_('下一站？'), credit: T_('本片由 Claude 绘制'), tm: T_('文中商标归各自所有者所有'),
  };
  ['VII · 推理', 'VIII · 智能体', 'IX · 现在', '⎿', '>', '✻', '1', '2', '3', '4', '5', 'r'].forEach(T_);

  // ================= the camera on the road at dawn (bars 56, 60–74) =================
  const WH = [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70];
  const surge = t => { let s = 0; for (let n = 57; n <= 71; n++) s += 140 * easeOut(seg(t, bar(n) - .25, bar(n) + .35)); return s; };
  const whip = t => WH.reduce((s, n) => s + (520 + whipX(drift, n)) * easeIO(seg(t, bar(n) - .3, bar(n) + .05)), 0);
  const slowK = t => 1 - easeIO(seg(t, B72 - .3, bar(72, 2.2)));               // the road ends: the camera comes to rest
  const DT = 1 / 240, DRIFT = (() => { const a = []; let x = 0; for (let tt = B56; tt <= END + 1; tt += DT) { a.push(x); x += 300 * slowK(tt) * DT; } return a; })();
  const drift = t => { const f = (t - B56) / DT, i = clamp(Math.floor(f), 0, DRIFT.length - 2); return lerp(DRIFT[i], DRIFT[i + 1], f - i); };
  const DR = paced(drift, B56, END + 1), camX = t => DR(t) + RK() * surge(t) + whip(t);
  const camR = t => WH.reduce((r, n) => r + .03 * Math.sin(Math.PI * seg(t, bar(n) - .3, bar(n) + .05)) * (n % 2 ? 1 : -1), 0);
  const STX = (n, b = 1.3) => camX(bar(n) + b) - 120;
  const X56 = STX(56, 1.1), XS = {}; for (let n = 60; n <= 70; n++) XS[n] = STX(n);
  const XEND = camX(END) + 250;                                                 // where the gold thread stops
  const dayK = t => kf(t, [[B56, 0], [B60, .3], [B64, .55], [bar(68), .78], [B72, .95]], ease);
  const skyK = t => lerp(.9, .12, dayK(t));

  function dawnRoad(t, o = {}) {
    const cx = camX(t), d = dayK(t), crane = o.crane || 0;
    MAIN = { cx: Math.round(cx), cy: 540 + crane, z: 1 + .03 * kickZ(t) * (t < B72 ? 1 : 0), r: camR(t) };
    screen(); sky(skyK(t), t, { sun: 1480 });
    light(1480, 780, 1100, '#FFB070', .55 * seg(d, 0, .35));                    // the glow in the east
    layer(.1, c => { hills(c - 1400, c + 1400, 720, 160, mix('#141630', '#8A7A98', d), 1); mist(720, 110, mix('#2A2550', '#F6D2B4', d), .25 + .1 * d); }, { blur: 5 });
    layer(.38, c => {
      hills(c - 1200, c + 1200, 806, 50, mix('#141826', '#6A6078', d), 2);
      for (let i = Math.floor((c - 1200) / 250); i < (c + 1200) / 250; i++) {
        const bx = i * 250 + 60 * hash(i + 700), bh = 150 + 200 * hash(i + 711), bw = 120 + 60 * hash(i + 721);
        building(bx, 812, bw, bh, { key: 'n' + i, night: lerp(.95, .3, d), col: ['#B8805F', '#8FA6B8', '#C9A27A', '#9A8AB0'][(i % 4 + 4) % 4], colorK: lerp(.1, .5, d), ink: '#07060E', lit: j => hash(j * 7.1 + i) < .28 * (1 - d) ? .85 : 0, spill: d < .4 });
      }
      mist(800, 90, mix('#2A2650', '#F6D8C0', d), .2);
    }, { blur: 1.6, fog: .05 * (1 - d), fogCol: '#141230' });
    layer(1, c => {
      hills(c - 1100, c + 1100, GROUND + 4, 14, mix('#20263A', '#7A6A70', d), 3);
      X.fillStyle = mix('#2A2A3A', '#8C807A', d); X.fillRect(c - 1100, GROUND + 18, 2200, 74);
      ink([[c - 1100, GROUND + 18], [c + 1100, GROUND + 18]], 2, '#07060C', 'road', { taper: false });
      const tx1 = Math.min(c + 1100, XEND);
      if (tx1 > c - 1100) { ink([[c - 1100, GROUND + 54], [tx1, GROUND + 54]], 3, '#F2B655', 'thread', { taper: false, emit: '#F2B655' });
        for (let i = 0; i < 9; i++) { const lx = c - 1100 + frac(i / 9 + t * .06) * 2200; if (lx < tx1) light(lx, GROUND + 54, 50, P.amber, .5); } }
      for (const [y, x] of [[S.y2025, XS[60] - 560], [S.y2026, XS[64] - 560]]) stone(x, y);
      if (t > B56 - 2 && t < B57 + .5) computer(t, X56);
      if (t > B60 - 3 && t < bar(61) + 3) claudeCode(t, XS[60]);
      if (t > bar(61) - 3 && t < bar(62) + 3) manus(t, XS[61]);
      if (t > bar(62) - 3 && t < bar(63) + 3) imo(t, XS[62]);
      if (t > bar(63) - 3 && t < bar(64) + 3) starsParade(t, XS[63]);
      if (t > B64 - 3 && t < bar(65) + 3) lobster(t, XS[64]);
      if (t > bar(65) - 3 && t < bar(66) + 3) cowork(t, XS[65]);
      if (t > bar(66) - 3 && t < bar(67) + 3) seedance(t, XS[66]);
      if (t > bar(67) - 3 && t < bar(68) + 3) redPackets(t, XS[67]);
      if (t > bar(68) - 3 && t < bar(69) + 3) posters(t, XS[68]);
      if (t > bar(69) - 3 && t < bar(70) + 3) finish(t, XS[69]);         // the English cut: April's release race (the whale girl is a Chinese-internet joke)
      if (t > bar(70) - 3 && t < B71 + 2) releases(t, XS[70]);
      if (t > B72 - 3) roadEnd(t);
      guide(t, c);
    });
    if (t < B56 + 1) layer(1.7, c => {                                           // the lamp posts in front, only while it is still night
      const on = 1 - seg(d, .15, .4);
      for (let i = Math.floor((c - 1600) / 1500); i < (c + 1600) / 1500; i++) {
        const x = i * 1500 + 500;
        if ([X56, ...Object.values(XS)].some(Xs => Math.abs(x - 1.7 * (Xs + 120) - (Xs - (Xs + 120))) < 760)) continue;   // never across a station while it is read
        ink([[x, 1200], [x, 300], [x + 70, 270]], 22, '#05040A', 'post' + i, { taper: false });
        shape(ell(x + 84, 282, 30, 20, 16), 'lamp' + i, { fill: mix('#4A4450', '#FFE0A0', on), ink: '#05040A', lw: 2, emit: on > .05 ? '#FFC46B' : null, emitA: on });
        if (on > .02) { light(x + 84, 282, 360, P.amber, .6 * on); beam(x + 84, 290, Math.PI / 2, .5, 900, P.amber, .45 * on); }
      }
    }, { blur: 9 });
    if (o.over) o.over(t);
    titles(t);
    if (o.hud !== false) hud(t, { date: dateAt(t), chapter: chapterAt(t), year: yearAt(t), alpha: 1 - seg(t, bar(73, 2), bar(74)) });
    if (o.post !== false) post(t, { bloom: 1.1, paper: lerp(.32, .22, d), flash: o.flash || 0 });
  }
  const chapterAt = t => t < B60 ? 'VII · 推理' : t < B64 ? 'VIII · 智能体' : t < B72 ? 'IX · 现在' : '';
  const DATES = [[B52, '2024.09', 2024.7], [B56 - .2, '2024.10', 2024.8], [bar(56, 2.4), '2024.11', 2024.86], [B57 - .2, '2025.01', 2025.05], [B60 - .2, '2025.02', 2025.12], [bar(61) - .2, '2025.03', 2025.2],
    [bar(62) - .2, '2025.07', 2025.55], [bar(63) - .2, '2025.08', 2025.62], [bar(63, 2), '2025.11', 2025.88], [B64 - .2, '2026.01', 2026.04], [bar(65) - .2, '2026.02', 2026.1], [bar(68) - .2, '2026.02', 2026.15],
    [bar(69) - .2, '2026.04', 2026.28], [bar(70) - .2, '2026.09', 2026.7], [bar(73, 1.05), '20??', 2026.9]];
  const dateAt = t => DATES.reduce((d, [t0, s]) => t >= t0 ? s : d, '2024.09');
  const yearAt = t => kf(t, DATES.map(([t0, , y]) => [t0, y]), easeIO);

  function stone(x, y) { shape(rrect(x - 52, GROUND + 6, 104, 48, 16), 'stone' + y, { fill: '#7A7480', ink: '#07060C', lw: 1.4, sharp: true }); text(y, x, GROUND + 41, { font: 'mono', w: 500, size: 26, col: '#07060C', align: 'center' }); }

  // Clawd: walks with the camera carrying a little lamp; jumps into the terminal at bar 60 and back out; at the end of the road
  // it stops, the lamp goes out, it sets the stone down, looks at us and winks
  function guide(t, c) {
    const x0 = c - 360, LO = bar(72, 1.03), lampOn = 1 - seg(t, LO, LO + .5);
    const lamp = u => { ink([[0, 0], [0, 1.3 * u]], .25 * u, '#2A2018', 'lampw', { taper: false }); shape(rrect(-.9 * u, 1.3 * u, 1.8 * u, 2.2 * u, .5 * u), 'lampb', { fill: mix('#6A5A48', '#FFE2A0', lampOn), ink: '#2A2018', lw: 1.2, emit: lampOn > .05 ? '#FFC46B' : null, emitA: lampOn });
      if (lampOn > .02) light(0, 2.4 * u, 160 * lampOn, '#FFC46B', .9 * lampOn);
      else if (t < LO + 1.6) { const q = seg(t, LO + .5, LO + 1.6); X.strokeStyle = rgba('#E8E0D0', .5 * (1 - q)); X.lineWidth = 1.5; X.beginPath(); X.moveTo(0, 1.2 * u); X.quadraticCurveTo(8 * Math.sin(q * 6), -10 - 30 * q, 4, -50 * q - 10); X.stroke(); } };
    if (t > B60 - .05 && t < bar(61) + .1) {                                     // into the terminal and back
      const tin = B60, tout = bar(60, 3.47), tx = XS[60] - 400, ty = GROUND - 470;
      if (t < bar(60, .44)) { const u = easeIO(seg(t, tin, bar(60, .44))), px = lerp(x0, tx, u), py = lerp(GROUND + 16, ty, u) - Math.sin(Math.PI * u) * 220, s = lerp(15, 6, u);
        clawd(px, py, s, { arm: .8, bounce: 0 }); return; }
      if (t < tout) return;
      const u = easeIO(seg(t, tout, bar(61) + .1)), px = lerp(tx + 60, x0, u), py = lerp(ty, GROUND + 16, u) - Math.sin(Math.PI * u) * 200;
      clawd(px, py, lerp(6, 15, u), { arm: .9, bounce: 0 }); return;
    }
    if (t > B72 - .3) {                                                           // the end of the road
      const stop = XEND - 250, u = easeOut(seg(t, B72 - .3, bar(72, 2.2))), x = lerp(Math.min(x0, stop), stop, u);
      const look = t > bar(72, 2.27) && t < bar(73) ? -1 : 0, wink = Math.sin(Math.PI * seg(t, bar(73, 3.53), bar(73, 3.53) + .45));
      const put = t > bar(72, 3.5) && t < bar(73, .5) ? .9 : 0;
      clawd(x, GROUND + 16, 15, { arm: put || .3, prop: lamp, bounce: u < 1 ? 1.4 : .4, look, wink });
      return;
    }
    clawd(x0, GROUND + 16, 15, { arm: .3, prop: lamp, rim: dayK(t) < .5 ? '#CFE0FF' : null, bounce: 1.6 });
  }

  // ---------- the seals, in screen space, and the 2026 written in the sunrise ----------
  function titles(t) {
    screen();
    const mono = (name, k) => (c, cx0, cy0, s, col) => drawLogo(name, c, cx0, cy0, s * k, col || '#FFFFFF');
    [['Claude Code', bar(60, 1.48), bar(61) + .35, mono('claudecode', .8)], ['Manus', bar(61, .95), bar(62) + .35, logo('manus')], ['OpenClaw', bar(64, 2.22), bar(65) + .35, logo('openclaw')],
      ['Seedance', bar(66, 2.23), bar(67) + .35, logo('bytedance')]].forEach(([n, t0, t1, lg]) => { if (t < t1) seal(n, 1740, 160, 62, t, t0, lg); });
    const o26 = 1 - seg(t, bar(64, 2.6), bar(64, 3.2));
    if (t > B64 - .1 && o26 > 0) lightType(S.y2026, W / 2, 190, t, B64 - .1, { font: 'en', w: 900, size: 150, track: 24, from: [1480, 700], land: .9, alpha: o26 });
  }

  // ================= 🔥 o1 (bars 52–55) =================
  // the page, in a 1920×1080 frame of its own (dark theme, autumn 2024)
  function o1Page(t, o = {}) {
    X.fillStyle = '#212121'; X.fillRect(0, 0, W, H); X.fillStyle = '#171717'; X.fillRect(0, 0, 260, H);
    for (let i = 0; i < 7; i++) { X.fillStyle = i ? '#2A2A2A' : '#2F2F2F'; X.beginPath(); X.roundRect(14, 90 + i * 46, 232, 34, 8); X.fill(); }
    drawOpenAI(X, 40, 44, 26, '#ECECEC');
    text(S.model, 292, 58, { font: 'ui', w: 600, size: 22, col: '#ECECEC' });
    const mw = measure(S.model, { font: 'ui', w: 600, size: 22 }); ink([[300 + mw, 46], [307 + mw, 53], [314 + mw, 46]], 2.4, '#9B9B9B', 'chev', { taper: false, wob: 0 });
    X.fillStyle = '#5A3FA8'; X.beginPath(); X.arc(1870, 50, 20, 0, TAU); X.fill();
    const cx = 1090, L = cx - 384, R = cx + 384, qf = { font: 'ui', w: 400, size: 22 };
    const qw = measure(S.q, qf) + 48, qa = o.qIn ?? 1;                           // the question, in its bubble on the right
    X.globalAlpha = qa; X.fillStyle = '#2F2F2F'; X.beginPath(); X.roundRect(R - qw, 130 + 20 * (1 - qa), qw, 56, 28); X.fill(); text(S.q, R - qw + 24, 166 + 20 * (1 - qa), { ...qf, col: '#ECECEC' }); X.globalAlpha = 1;
    if (o.think != null) {                                                        // the avatar, and 正在思考 / 已思考 7 秒
      X.strokeStyle = '#424242'; X.lineWidth = 1.5; X.beginPath(); X.arc(L + 16, 262, 17, 0, TAU); X.stroke(); drawOpenAI(X, L + 16, 262, 20, '#ECECEC');
      if (!o.done) {
        const f = { font: 'ui', w: 600, size: 22 }, w0 = measure(S.think, f), sh = frac((t - (o.think || 0)) * .9);
        const g = X.createLinearGradient(L + 50 - 100 + (w0 + 200) * sh - 60, 0, L + 50 - 100 + (w0 + 200) * sh + 60, 0); g.addColorStop(0, '#7A7A7A'); g.addColorStop(.5, '#FFFFFF'); g.addColorStop(1, '#7A7A7A');
        X.save(); setFont(X, f); X.fillStyle = g; X.fillText(S.think, L + 50, 270); X.restore();
      } else { text(S.done, L + 50, 270, { font: 'ui', w: 600, size: 20, col: '#9B9B9B' }); const dw = measure(S.done, { font: 'ui', w: 600, size: 20 }); ink([[L + 60 + dw, 256], [L + 67 + dw, 263], [L + 60 + dw, 270]], 2.2, '#9B9B9B', 'chev2', { taper: false, wob: 0 }); }
    }
    if (o.ans) {                                                                  // the answer, with the three r's lit
      const af = { font: 'ui', w: 400, size: 24 };
      text(typed(S.a1, o.ans, 0, 1), L + 50, 336, { ...af, col: '#ECECEC' });
      if (o.ans >= 1) {
        const word = [...'strawberry'], f = { font: 'mono', w: 500, size: 40 }; let x = L + 50;
        word.forEach((ch, i) => { const cw = measure(ch, f) + 14, r = [2, 7, 8].indexOf(i), lit = r >= 0 ? o.lit[r] : 0;
          if (lit > 0) { X.fillStyle = rgba('#F2C36B', .25 + .35 * lit); X.beginPath(); X.roundRect(x - 4, 362, cw - 6, 56, 8); X.fill(); light(x + cw / 2 - 5, 392, 90, '#F2C36B', .8 * lit); }
          text(ch, x + cw / 2 - 5, 404, { ...f, col: lit > 0 ? '#FFE6A8' : '#BDBDBD', align: 'center' });
          if (lit > 0) text(String(r + 1), x + cw / 2 - 5, 446, { font: 'ui', w: 600, size: 20, col: '#F2C36B', align: 'center', alpha: lit });
          x += cw; });
        text(S.a2, L + 50, 500, { ...af, size: 22, col: '#ECECEC', alpha: o.a2 ?? 0 });
      }
    }
    X.fillStyle = '#2F2F2F'; X.beginPath(); X.roundRect(L, 940, 768, 60, 30); X.fill(); text(S.ph, L + 28, 978, { font: 'ui', w: 400, size: 19, col: '#8E8E8E' });
    X.fillStyle = '#676767'; X.beginPath(); X.arc(R - 30, 970, 18, 0, TAU); X.fill();
    text(S.foot, cx, 1036, { font: 'ui', w: 400, size: 14, col: '#9B9B9B', align: 'center' });
  }
  // draw the page into a screen rectangle (a monitor in the world, or the whole frame); z zooms about (fx, fy) in page units
  function pageAt(draw, rx, ry, rw, a = 1, z = 1, fx = W / 2, fy = H / 2) {
    if (a <= .003) return;
    X.save(); X.globalAlpha = a; X.beginPath(); X.rect(rx, ry, rw, rw * H / W); X.clip();
    X.translate(rx, ry); X.scale(rw / W, rw / W); X.translate(fx, fy); X.scale(z, z); X.translate(-fx, -fy);
    draw(); X.restore();
  }
  // the zoom centre that puts page point (px, py) in the middle of the rectangle when zoomed z times
  const pageFocus = (px, py, z) => z === 1 ? [W / 2, H / 2] : [(W / 2 - px * z) / (1 - z), (H / 2 - py * z) / (1 - z)];

  // the maze: a fixed perfect maze, the route through it with four excursions into dead ends that end on the notes
  const MZ = (() => {
    const C = 14, R = 6, r = lcg(123), open = {}, key = (a, b) => a < b ? a + '_' + b : b + '_' + a, id = (c, rr) => rr * C + c;
    const seen = new Set([id(0, 3)]), stack = [[0, 3]];
    while (stack.length) {
      const [c, rr] = stack[stack.length - 1], nb = [[c + 1, rr], [c - 1, rr], [c, rr + 1], [c, rr - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < C && b < R && !seen.has(id(a, b)));
      if (!nb.length) { stack.pop(); continue; }
      const [a, b] = nb[Math.floor(r() * nb.length)]; open[key(id(c, rr), id(a, b))] = 1; seen.add(id(a, b)); stack.push([a, b]);
    }
    const nbrs = i => { const c = i % C, rr = Math.floor(i / C); return [[c + 1, rr], [c - 1, rr], [c, rr + 1], [c, rr - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < C && b < R).map(([a, b]) => id(a, b)).filter(j => open[key(i, j)]); };
    const start = id(0, 3), goal = id(C - 1, 2), prev = { [start]: -1 }, q = [start];
    while (q.length) { const i = q.shift(); if (i === goal) break; for (const j of nbrs(i)) if (!(j in prev)) { prev[j] = i; q.push(j); } }
    const sol = []; for (let i = goal; i !== -1; i = prev[i]) sol.unshift(i);
    const onSol = new Set(sol);
    const deepest = (from, par) => { let best = [from]; for (const j of nbrs(from)) if (j !== par && !onSol.has(j)) { const p = [from, ...deepest(j, from)]; if (p.length > best.length) best = p; } return best; };
    const branches = []; sol.forEach((i, k) => { for (const j of nbrs(i)) if (!onSol.has(j) && k > 0) branches.push({ k, path: deepest(j, i).slice(0, 3) }); });
    const pick = []; for (const f of [.12, .34, .56, .78]) {                     // four excursions, spread along the way
      const c = branches.filter(b => !pick.length || b.k > pick[pick.length - 1].k).sort((a, b) => Math.abs(a.k - f * sol.length) - Math.abs(b.k - f * sol.length) || b.path.length - a.path.length)[0];
      if (c) pick.push(c); }
    const segs = []; let at = 0;                                                 // [cells...] from one tip (or the start) to the next tip
    pick.forEach(b => { const back = segs.length ? [...segs[segs.length - 1].tipPath].reverse().slice(1) : []; segs.push({ cells: [...back, ...sol.slice(at, b.k + 1), ...b.path], tipPath: [sol[b.k], ...b.path] }); at = b.k + 1; });
    const back = segs.length ? [...segs[segs.length - 1].tipPath].reverse().slice(1) : []; segs.push({ cells: [...back, ...sol.slice(at)], exit: true });
    const walls = []; for (let rr = 0; rr <= R; rr++) for (let c = 0; c < C; c++) { if (rr > 0 && rr < R && open[key(id(c, rr - 1), id(c, rr))]) continue; walls.push([c, rr, c + 1, rr]); }
    for (let c = 0; c <= C; c++) for (let rr = 0; rr < R; rr++) { if (c === 0 && rr === 3) continue; if (c === C && rr === 2) continue; if (c > 0 && c < C && open[key(id(c - 1, rr), id(c, rr))]) continue; walls.push([c, rr, c, rr + 1]); }
    return { C, R, sol, segs, walls, open };
  })();
  const MZ_X = 220, MZ_Y = 290, MZ_S = 106;
  const cellXY = i => [MZ_X + (i % MZ.C + .5) * MZ_S, MZ_Y + (Math.floor(i / MZ.C) + .5) * MZ_S];
  const BUMPS = [bar(53, .94), bar(53, 2), bar(53, 2.95), bar(54, .19)], EXIT = bar(55, .24), MZ_T0 = bar(53, .1);
  // where the head is at time t: each segment runs to its bump time; the last one runs to the exit
  function mzHead(t) {
    const ends = [...BUMPS, EXIT]; let t0 = MZ_T0;
    for (let s = 0; s < MZ.segs.length; s++) {
      const sg = MZ.segs[s], t1 = ends[s] ?? EXIT, pts = sg.cells.map(cellXY);
      if (s === MZ.segs.length - 1) pts.push([MZ_X + MZ.C * MZ_S + 140, pts[pts.length - 1][1]]);
      if (t < t1 || s === MZ.segs.length - 1) { const u = clamp((t - t0) / (t1 - t0)), k = (s === MZ.segs.length - 1 ? easeIn(u) * .35 + u * .65 : u) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(k));
        return { s, p: [lerp(pts[i][0], pts[i + 1][0], k - i), lerp(pts[i][1], pts[i + 1][1], k - i)], trail: [...pts.slice(0, i + 1), [lerp(pts[i][0], pts[i + 1][0], k - i), lerp(pts[i][1], pts[i + 1][1], k - i)]] }; }
      t0 = t1;
    }
  }
  function maze(t, a) {
    if (a <= .003) return;
    X.save(); X.globalAlpha = a;
    const g = X.createRadialGradient(W / 2, 600, 100, W / 2, 600, 1100); g.addColorStop(0, '#12131F'); g.addColorStop(1, '#05050A'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    const fallT = (w, i) => bar(54, [1.92, 1.98, 2.23, 2.49, 2.94, 3.47, 3.93][Math.floor(hash(i * 3.7) * 7)]) + .02 * ((w[0] + w[2]) / 2);
    MZ.walls.forEach((w, i) => {                                                 // the walls, falling in bar 54
      const ft = fallT(w, i), q = seg(t, ft, ft + .35); if (q >= 1) return;
      const x1 = MZ_X + w[0] * MZ_S, y1 = MZ_Y + w[1] * MZ_S, x2 = MZ_X + w[2] * MZ_S, y2 = MZ_Y + w[3] * MZ_S, mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + 60 * easeIn(q);
      X.save(); X.globalAlpha = a * (1 - q); X.translate(mx, my); X.rotate((hash(i) - .5) * 1.4 * q); ink([[x1 - (x1 + x2) / 2, y1 - (y1 + y2) / 2], [x2 - (x1 + x2) / 2, y2 - (y1 + y2) / 2]], 5, '#4A5C88', 'mw' + i, { taper: false, wob: .8 }); X.restore();
    });
    const h = mzHead(t); if (!h) { X.restore(); return; }
    MZ.segs.forEach((sg, s) => {                                                 // the trail: earlier tries dim, the way out bright
      if (s > h.s) return; const pts = s === h.s ? h.trail : sg.cells.map(cellXY), lit = t > bar(54, 1.9) ? 1 : 0;
      X.save(); X.globalCompositeOperation = 'lighter'; X.strokeStyle = rgba('#F2B655', s === h.s ? .85 : .28); X.lineWidth = s === h.s ? 7 : 4; X.lineJoin = X.lineCap = 'round';
      X.beginPath(); pts.forEach(([x, y], i) => (i ? X.lineTo : X.moveTo).call(X, x, y)); X.stroke(); X.restore();
      if (lit && s === h.s) { EM.save(); EM.strokeStyle = '#FFC860'; EM.lineWidth = 6; EM.beginPath(); pts.forEach(([x, y], i) => (i ? EM.lineTo : EM.moveTo).call(EM, x, y)); EM.stroke(); EM.restore(); }
    });
    if (t > bar(54, 1.9)) {                                                      // once the walls go, the true way glows
      const sp = MZ.sol.map(cellXY), q = seg(t, bar(54, 1.9), bar(54, 3)); X.save(); X.globalCompositeOperation = 'lighter'; X.strokeStyle = rgba('#FFD890', .35 * q); X.lineWidth = 12; X.lineJoin = X.lineCap = 'round'; X.beginPath(); sp.forEach(([x, y], i) => (i ? X.lineTo : X.moveTo).call(X, x, y)); X.stroke(); X.restore();
    }
    const [hx, hy] = h.p; light(hx, hy, 160, '#FFD890', 1.1); light(hx, hy, 40, '#FFFFFF', 1); X.fillStyle = '#FFFFFF'; X.beginPath(); X.arc(hx, hy, 7, 0, TAU); X.fill();
    BUMPS.forEach((bt, i) => {                                                   // a wall hit: sparks, a red flash
      const lt = t - bt; if (lt < 0 || lt > .5 || !MZ.segs[i]) return; const p = cellXY(MZ.segs[i].cells[MZ.segs[i].cells.length - 1]);
      light(p[0], p[1], 220, '#FF6A5A', 1.2 * (1 - lt / .5));
      for (let k = 0; k < 10; k++) { const an = hash(k + i * 10) * TAU, rr = 20 + 90 * easeOut(lt / .5); X.fillStyle = rgba('#FFD0A0', 1 - lt / .5); X.beginPath(); X.arc(p[0] + Math.cos(an) * rr, p[1] + Math.sin(an) * rr, 2.5, 0, TAU); X.fill(); }
    });
    [MZ_T0, ...BUMPS].forEach((bt, i) => {                                       // the thoughts drifting off the path
      const lt = t - bt - .1; if (lt < 0 || lt > 1.6) return; const sg = MZ.segs[i - 1], p = i && sg ? cellXY(sg.cells[sg.cells.length - 1]) : cellXY(MZ.sol[0]);
      const x = clamp(p[0] + 30, 120, W - 600), y = p[1] - 40 - 50 * lt;
      text(S.th[i], x, y, { font: 'cn', w: 700, size: 28, col: '#E6E1F0', alpha: seg(lt, 0, .2) * (1 - seg(lt, 1.1, 1.6)), glow: .25 });
    });
    X.restore();
  }
  // a painted strawberry, three of its seeds lighting (the three r's)
  function strawberry(x, y, s, lit) {
    const pts = []; for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, yy = -Math.cos(a); pts.push([x + 120 * s * Math.sin(a) * (.6 + .4 * (-yy)), y + 130 * s * yy + (yy > 0 ? 22 * s * yy : 0)]); }
    light(x, y, 360 * s, '#FF5A5A', .5);
    shape(pts, 'sb', { fill: '#D92E3E', ink: '#4A0A12', lw: 2.5, edge: 1.4, edgeW: 22 * s, emit: '#C02030', emitA: .3 });
    X.fillStyle = 'rgba(255,255,255,.18)'; X.beginPath(); X.ellipse(x - 40 * s, y - 50 * s, 26 * s, 50 * s, -.4, 0, TAU); X.fill();
    const seeds = [[-50, -60], [10, -80], [60, -40], [-70, 10], [-10, -10], [50, 20], [-30, 70], [25, 80], [0, 140]];
    seeds.forEach(([dx, dy], i) => { const r = [4, 5, 7].indexOf(i), l = r >= 0 ? lit[r] : 0, px = x + dx * s, py = y + dy * s;
      X.fillStyle = l > 0 ? mix('#F2D06B', '#FFFFFF', .4 * l) : '#F0D070'; X.beginPath(); X.ellipse(px, py, (5 + 5 * l) * s, (8 + 6 * l) * s, 0, 0, TAU); X.fill();
      if (l > 0) { light(px, py, 120 * s * l, '#FFE08A', 1.3 * l); text(String(r + 1), px + 22 * s, py - 16 * s, { font: 'serif', w: 700, size: 34 * s, col: '#FFF1C8', glow: .7, alpha: l }); } });
    for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * .5; ink([[x, y - 120 * s], [x + Math.cos(a) * 80 * s, y - 120 * s + Math.sin(a) * 30 * s + 20 * s]], 14 * s, '#4F9A3A', 'sbl' + k); }
  }

  const B53 = bar(53), B54 = bar(54);
  function o1(t) {
    const R5 = window.ROAD5;
    if (t < bar(52, .95) + .3) {                                                 // the lights go out; push into the chalk strawberry
      const [bx, by] = R5.berry(), cam0 = { cx: Math.round(R5.camX(t)), cy: 540, z: 1, r: 0 };
      const u = easeIn(seg(t, bar(52, .5), bar(52, .95) + .3)), z = lerp(1, 9, u), cam = { cx: lerp(cam0.cx, bx, easeOut(seg(t, bar(52, .5), bar(52, .95) + .1))), cy: lerp(540, by, easeOut(seg(t, bar(52, .5), bar(52, .95) + .1))), z, r: 0 };
      const dim = seg(t, B52, bar(52, .5)), [sx, sy] = [W / 2 + (R5.board()[0] + 420 - cam.cx) * z, H / 2 + (R5.board()[1] + 200 - cam.cy) * z];
      R5.road(t, { cam, dim, hole: [sx, sy, 560 * z], hud: false, post: false, over: () => {
        camera(cam.cx, cam.cy, cam.z, 0); const [qx, qy] = [R5.board()[0] + 806, R5.board()[1] + 286];
        if (t > bar(52, .18)) text('?', qx, qy, { font: 'chalk', w: 700, size: 70 * backOut(seg(t, bar(52, .18), bar(52, .4))), col: '#FF8A7A', align: 'center' });
        light(R5.berry()[0], R5.berry()[1], 200, '#FF5A5A', .6 * u + .3 * seg(t, bar(52, .5), bar(52, .8))); screen();
      } });
      const red = seg(t, bar(52, .8), bar(52, .95) + .15); if (red > 0) { X.fillStyle = rgba('#B81E2E', red); X.fillRect(0, 0, W, H); }
    }
    const pa = seg(t, bar(52, .95), bar(52, .95) + .3) * (1 - seg(t, bar(52, 3.55), B53));   // the page; we dive into 正在思考
    if (t > bar(52, .95)) {
      if (t > bar(52, .95) + .15) { X.fillStyle = mix('#B81E2E', '#05050A', easeIO(seg(t, bar(52, .95) + .15, bar(52, 1.93)))); X.fillRect(0, 0, W, H); }   // the red sinks to black
      const dive = easeIn(seg(t, bar(52, 3.0), B53)), z = lerp(1, 16, dive);
      const rw = lerp(1600, W, dive), rx = (W - rw) / 2, ry = lerp(40, 0, dive);
      if (pa > .01 && dive < 1) shape(rrect(rx - 12, ry - 12, rw + 24, rw * H / W + 24, 16), 'o1bez', { fill: '#0E0E12', ink: '#000000', lw: 2, sharp: true, wob: 0, alpha: pa });
      pageAt(() => o1Page(t, { qIn: easeOut(seg(t, bar(52, 1.01), bar(52, 1.3))), think: t > bar(52, 1.93) ? bar(52, 1.93) : null }), rx, ry, rw, pa, z, 1090 - 384 + 100, 262);
    }
    if (t > bar(52, 3.4)) {                                                       // inside: the maze
      const ma = seg(t, bar(52, 3.4), B53) * (1 - seg(t, EXIT - .1, EXIT + .25)), zin = lerp(1.6, 1, easeOut(seg(t, bar(52, 3.4), B53 + .2))), zout = lerp(1, .35, easeIn(seg(t, EXIT - .15, EXIT + .3)));
      X.save(); const fx = t < B54 ? W / 2 : MZ_X + MZ.C * MZ_S + 100, fy = t < B54 ? 600 : cellXY(MZ.sol[MZ.sol.length - 1])[1];
      X.translate(fx, fy); X.scale(zin * zout, zin * zout); X.translate(-fx, -fy); maze(t, ma); X.restore();
    }
    if (t > EXIT - .2) {                                                          // out again: the answer, and the strawberry
      const q = easeOut(seg(t, EXIT - .2, EXIT + .3)), rw = lerp(W * 1.6, 1120, q), rx = lerp(-W * .3, 100, q), ry = lerp(-200, 290, q);
      if (q < 1) { X.fillStyle = '#05050A'; X.fillRect(0, 0, W, H); }
      shape(rrect(rx - 14, ry - 14, rw + 28, rw * H / W + 28, 18), 'o1frame', { fill: '#0E0E12', ink: '#000000', lw: 2, sharp: true, wob: 0 });
      const lit = [bar(55, .24), bar(55, .95), bar(55, 1.68)].map(t0 => easeOut(seg(t, t0, t0 + .25)));
      const zf = 2.1, [ffx, ffy] = pageFocus(1060, 330, zf);
      pageAt(() => o1Page(t, { qIn: 1, think: 0, done: true, ans: seg(t, EXIT, EXIT + .3), lit, a2: seg(t, bar(55, 1.9), bar(55, 2.2)) }), rx, ry, rw, 1, zf, ffx, ffy);
      strawberry(1500, 560, 1.15 * q, lit);
      const l3 = seg(t, bar(55, 2.25), bar(55, 2.6)); text(S.o1L, W / 2, 945, { font: 'cn', w: 900, size: 40, col: '#FFE6B0', align: 'center', glow: .6, alpha: l3, track: 2 });
    }
    if (t > B53 - .05) {                                                          // the title, written in light over the maze
      lightType(S.o1, W / 2, 120, t, B53 - .05, { font: 'en', w: 900, size: 130, track: 10, from: [W / 2, 600], land: .8 });
      text(S.o1d, W / 2, 228, { font: 'cn', w: 700, size: 34, col: '#FFE6B0', align: 'center', glow: .4, alpha: seg(t, bar(53, 1), bar(53, 1.4)), track: 2 });
    }
    const fade = seg(t, bar(55, 3.45), B56);                                      // into the road before dawn
    overlay(() => dawnRoad(t, { hud: false, post: false }), fade);
    hud(t, { date: dateAt(t), chapter: 'VII · 推理', year: yearAt(t) });
    post(t, { bloom: 1.2, paper: .2, flash: t > B53 - .05 && t < B53 + .3 ? .35 * (1 - (t - B53 + .05) / .35) : 0 });
  }

  // a whole scene drawn on its own canvas and laid over the frame at alpha a (the layers inside set their own alpha)
  const FADEC = mk(), FADEX = FADEC.getContext('2d');
  function overlay(fn, a) {
    if (a <= .003) return; const main = X; X = FADEX; X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over'; X.clearRect(0, 0, W, H);
    fn(); X = main; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = a; X.drawImage(FADEC, 0, 0); X.restore();
  }

  // ================= bar 56: Computer Use · MCP =================
  function computer(t, x) {
    const b = B56, mw = 700, mh = 420, mx = x - mw / 2 - 120, my = GROUND - 620;
    ink([[mx + mw / 2, my + mh], [mx + mw / 2, GROUND - 120]], 26, '#1A1A22', 'mstand', { taper: false }); shape(rrect(mx + mw / 2 - 120, GROUND - 130, 240, 22, 8), 'mfoot', { fill: '#1A1A22', edge: 0, sharp: true });
    shape(rect(mx - 140, GROUND - 110, mw + 280, 18), 'cdesk', { fill: '#5A3B28', ink: '#120F18', lw: 1.6, sharp: true });
    ink([[mx - 110, GROUND - 92], [mx - 110, GROUND + 14]], 8, '#120F18', 'cdl', { taper: false }); ink([[mx + mw + 110, GROUND - 92], [mx + mw + 110, GROUND + 14]], 8, '#120F18', 'cdr', { taper: false });
    shape(rrect(mx - 16, my - 16, mw + 32, mh + 32, 16), 'mon', { fill: '#121218', ink: '#05040A', lw: 2.4, sharp: true });
    light(mx + mw / 2, my + mh / 2, 700, '#CFE0FF', .5);
    X.save(); X.beginPath(); X.rect(mx, my, mw, mh); X.clip();
    if (t < b + .3) pageAt(() => o1Page(t, { qIn: 1, think: 0, done: true, ans: 1, lit: [1, 1, 1], a2: 1 }), mx, my, mw, 1);   // still the o1 page, for the match
    const da = seg(t, b + .1, b + .35); X.globalAlpha = da;
    X.fillStyle = '#E8EEF6'; X.fillRect(mx, my, mw, mh); X.fillStyle = '#FFFFFF'; X.fillRect(mx, my, mw, 36); drawLogo('claude', X, mx + 22, my + 18, 20); text('Claude', mx + 40, my + 25, { font: 'ui', w: 600, size: 15, col: '#333333', alpha: da });
    X.globalAlpha = da; X.fillStyle = '#FFFFFF'; X.beginPath(); X.roundRect(mx + 160, my + 70, 380, 300, 14); X.fill(); X.strokeStyle = '#D0D6E0'; X.lineWidth = 1.5; X.stroke();
    text(S.form, mx + 350, my + 112, { font: 'ui', w: 700, size: 24, col: '#222222', align: 'center', alpha: da });
    const clicks = [bar(56, .45), bar(56, .94), bar(56, 1.45), bar(56, 1.94)], fld = [[mx + 190, my + 140, S.from], [mx + 190, my + 210, S.to]];
    fld.forEach(([fx, fy, s], i) => { X.globalAlpha = da; X.strokeStyle = t > clicks[i] && t < clicks[i + 1] ? '#2F6FEB' : '#C8CED8'; X.lineWidth = 2; X.beginPath(); X.roundRect(fx, fy, 320, 46, 8); X.stroke();
      if (t > clicks[i] + .08) text(typed(s, t, clicks[i] + .08, clicks[i] + .35), fx + 14, fy + 31, { font: 'ui', w: 400, size: 19, col: '#333333' }); });
    const bOn = t > clicks[3]; X.globalAlpha = da; X.fillStyle = bOn ? '#1F9D55' : '#2F6FEB'; X.beginPath(); X.roundRect(mx + 260, my + 290, 180, 50, 10); X.fill();
    text(bOn ? S.ok : S.sub, mx + 350, my + 323, { font: 'ui', w: 700, size: 20, col: '#FFFFFF', align: 'center', alpha: da });
    // the pointer, moving by itself from target to target, clicking on the notes
    const tg = [[mx + 520, my + 330], [mx + 330, my + 163], [mx + 330, my + 233], [mx + 420, my + 260], [mx + 350, my + 315]];
    let k = 0; while (k < 4 && t > clicks[k]) k++;
    const t0 = k ? clicks[k - 1] : b, t1 = k < 4 ? clicks[k] : t0 + 1, u = easeIO(seg(t, t0 + .05, t1 - .05)), p0 = tg[k], p1 = tg[Math.min(4, k + 1)];
    const px = k < 4 ? lerp(p0[0], p1[0], u) : p1[0], py = k < 4 ? lerp(p0[1], p1[1], u) : p1[1];
    clicks.forEach((ct, ci) => { const lt = t - ct; if (lt > 0 && lt < .35) { const tp = tg[ci + 1]; X.strokeStyle = rgba('#2F6FEB', 1 - lt / .35); X.lineWidth = 3; X.beginPath(); X.arc(tp[0], tp[1], 10 + 50 * lt, 0, TAU); X.stroke(); } });
    X.globalAlpha = da; X.fillStyle = '#111111'; X.strokeStyle = '#FFFFFF'; X.lineWidth = 2; X.beginPath(); X.moveTo(px, py); X.lineTo(px, py + 30); X.lineTo(px + 8, py + 23); X.lineTo(px + 14, py + 35); X.lineTo(px + 19, py + 33); X.lineTo(px + 13, py + 21); X.lineTo(px + 23, py + 21); X.closePath(); X.fill(); X.stroke();
    X.restore();
    // MCP: a hub behind the monitor, cables plugging into the tools on the hits
    const hx = mx + mw + 170, hy = GROUND - 300;
    shape(rrect(hx - 50, hy - 40, 100, 80, 14), 'hub', { fill: '#2A2A34', ink: '#05040A', lw: 2, sharp: true }); drawLogo('mcp', X, hx, hy, 52, '#F2F2F2');
    const tools = [['folder', -60, -330, bar(56, 2.51)], ['cal', 120, -300, bar(56, 2.95)], ['db', 230, -150, bar(56, 3.44)], ['globe', 200, 40, bar(56, 3.5)]];
    tools.forEach(([kind, dx, dy, t0], i) => {
      const tx = hx + dx, ty = hy + dy, q = seg(t, t0 - .25, t0), on = t > t0;
      const ex = lerp(hx, tx, q), ey = lerp(hy, ty, q); ink([[hx, hy], [lerp(hx, ex, .5), lerp(hy, ey, .5) + 40 * (1 - q)], [ex, ey]], 4, on ? '#F2B655' : '#3A3A44', 'cab' + i, { taper: false, emit: on ? '#F2B655' : null });
      shape(rrect(tx - 34, ty - 34, 68, 68, 14), 'tool' + i, { fill: on ? '#F4ECD8' : '#5A5660', ink: '#120F18', lw: 1.6, sharp: true });
      X.strokeStyle = '#2A2630'; X.lineWidth = 3; X.beginPath();
      if (kind === 'folder') { X.moveTo(tx - 20, ty - 12); X.lineTo(tx - 6, ty - 12); X.lineTo(tx - 2, ty - 6); X.lineTo(tx + 20, ty - 6); X.lineTo(tx + 20, ty + 16); X.lineTo(tx - 20, ty + 16); X.closePath(); }
      if (kind === 'cal') { X.rect(tx - 18, ty - 14, 36, 32); X.moveTo(tx - 18, ty - 4); X.lineTo(tx + 18, ty - 4); X.moveTo(tx - 8, ty - 20); X.lineTo(tx - 8, ty - 10); X.moveTo(tx + 8, ty - 20); X.lineTo(tx + 8, ty - 10); }
      if (kind === 'db') { X.ellipse(tx, ty - 12, 18, 7, 0, 0, TAU); X.moveTo(tx - 18, ty - 12); X.lineTo(tx - 18, ty + 12); X.moveTo(tx + 18, ty - 12); X.lineTo(tx + 18, ty + 12); X.moveTo(tx + 18, ty + 12); X.ellipse(tx, ty + 12, 18, 7, 0, 0, Math.PI); }
      if (kind === 'globe') { X.arc(tx, ty, 19, 0, TAU); X.moveTo(tx - 19, ty); X.lineTo(tx + 19, ty); X.ellipse(tx, ty, 8, 19, 0, 0, TAU); }
      X.stroke(); if (on && t < t0 + .3) light(tx, ty, 160, '#FFE6A0', 1 - (t - t0) / .3);
    });
    text(S.cu, mx + mw / 2, my - 80, { font: 'serif', w: 700, size: 48, col: '#FFF1D0', align: 'center', glow: .5, alpha: seg(t, b + .1, b + .4) });
    text(S.cuL, mx + mw / 2, my - 34, { font: 'cn', w: 700, size: 26, col: '#FFE6B0', align: 'center', glow: .3, alpha: seg(t, bar(56, .94), bar(56, 1.3)) });
  }

  // ================= 🔥 DeepSeek-R1 (bars 57–59) =================
  function dsPage(t) {                                                            // the DeepSeek page, 1100×640 units
    X.save(); X.shadowColor = 'rgba(20,30,60,.35)'; X.shadowBlur = 40; X.fillStyle = '#FFFFFF'; X.beginPath(); X.roundRect(0, 0, 1100, 640, 22); X.fill(); X.restore();
    X.save(); X.beginPath(); X.roundRect(0, 0, 1100, 640, 22); X.clip();
    drawLogo('deepseek', X, 44, 38, 34); text('deepseek', 70, 47, { font: 'ui', w: 700, size: 24, col: '#4D6BFE' });
    X.fillStyle = '#F0F0F0'; X.fillRect(0, 74, 1100, 1);
    const qf = { font: 'ui', w: 400, size: 21 }, qw = measure(S.dsq, qf) + 44; X.fillStyle = '#EFF6FF'; X.beginPath(); X.roundRect(1060 - qw, 96, qw, 50, 16); X.fill(); text(S.dsq, 1060 - qw + 22, 129, { ...qf, col: '#262626' });
    X.strokeStyle = '#D6DEE8'; X.lineWidth = 1.5; X.beginPath(); X.arc(56, 190, 20, 0, TAU); X.stroke(); drawLogo('deepseek', X, 56, 190, 26);
    if (t > bar(57, 1.45)) {
      const hf = { font: 'ui', w: 400, size: 17 }, hw = measure(S.dsHead, hf) + 40; X.fillStyle = '#F5F5F5'; X.beginPath(); X.roundRect(92, 172, hw, 36, 10); X.fill(); text(S.dsHead, 108, 196, { ...hf, col: '#8B8B8B' });
      X.fillStyle = '#E5E5E5'; X.fillRect(100, 224, 2, 250);
      X.save(); X.beginPath(); X.rect(104, 220, 960, 258); X.clip();
      const n = S.dsT.length, rate = BEAT / 4, shown = Math.min(n, 1 + Math.floor((t - bar(57, 1.45)) / rate)), aha = 4, ahaT = bar(57, 2.43);   // racing on the sixteenths
      const shownA = t < ahaT ? Math.min(shown, aha) : Math.max(aha + 1, Math.min(n, aha + 1 + Math.floor((t - ahaT - .5) / rate))), off = Math.max(0, shownA - 7) * 34 + (shownA > 7 ? -34 * (1 - seg(t - bar(57, 1.45), (shownA - 1) * rate, (shownA - 1) * rate + .12)) : 0);
      for (let i = 0; i < shownA; i++) { const y = 254 + i * 34 - off, isA = i === aha;
        if (isA) { const k = backOut(seg(t, ahaT, ahaT + .2)); X.fillStyle = rgba('#FFE58A', .9); X.fillRect(118, y - 24, measure(S.dsT[i], { font: 'ui', w: 700, size: 22 }) * k + 8, 32);
          text(S.dsT[i], 122, y, { font: 'ui', w: 700, size: 22, col: '#262626', scale: lerp(1.25, 1, seg(t, ahaT, ahaT + .2)) }); if (t < ahaT + .4) light(240, y - 8, 260, '#FFE58A', 1 - (t - ahaT) / .4); }
        else text(S.dsT[i], 122, y, { font: 'ui', w: 400, size: 19, col: '#8B8B8B', alpha: seg(t - bar(57, 1.45), i * rate, i * rate + .1) });
      }
      X.restore();
    }
    if (t > bar(57, 3.2)) { const k = seg(t, bar(57, 3.2), bar(57, 3.5)); text(S.dsA, 92, 512, { font: 'ui', w: 700, size: 28, col: '#262626', alpha: k }); text(S.dsA2, 92, 546, { font: 'ui', w: 400, size: 18, col: '#555555', alpha: k }); }
    X.strokeStyle = '#E5E5E5'; X.lineWidth = 1.5; X.beginPath(); X.roundRect(40, 566, 1020, 62, 16); X.stroke(); text(S.dsPh, 64, 594, { font: 'ui', w: 400, size: 17, col: '#B0B0B0' });
    const on = t > bar(57, .94), pf = { font: 'ui', w: 500, size: 15 }, pw = measure(S.dsR1, pf) + 28;
    X.fillStyle = on ? '#DBEAFE' : '#FFFFFF'; X.strokeStyle = on ? '#4D6BFE' : '#D6D6D6'; X.lineWidth = 1.2; X.beginPath(); X.roundRect(60, 600, pw, 24, 12); X.fill(); X.stroke(); text(S.dsR1, 74, 617, { ...pf, col: on ? '#4D6BFE' : '#555555' });
    X.fillStyle = '#FFFFFF'; X.strokeStyle = '#D6D6D6'; X.beginPath(); X.roundRect(72 + pw, 600, measure(S.dsWeb, pf) + 28, 24, 12); X.fill(); X.stroke(); text(S.dsWeb, 86 + pw, 617, { ...pf, col: '#555555' });
    X.fillStyle = '#4D6BFE'; X.beginPath(); X.arc(1028, 597, 15, 0, TAU); X.fill(); ink([[1028, 605], [1028, 589]], 2.4, '#FFFFFF', 'dsend', { taper: false, wob: 0 }); ink([[1021, 595], [1028, 588], [1035, 595]], 2.4, '#FFFFFF', 'dsend2', { taper: false, wob: 0 });
    X.restore();
    if (on && t < bar(57, .94) + .4) { X.save(); X.globalCompositeOperation = 'lighter'; X.strokeStyle = rgba('#4D6BFE', 1 - (t - bar(57, .94)) / .4); X.lineWidth = 4; X.beginPath(); X.roundRect(56, 596, pw + 8, 32, 16); X.stroke(); X.restore(); }
  }
  const B58 = bar(58), B59 = bar(59), TW = bar(58, 1.9), CIN = bar(57, .44);
  // the paper's own "aha moment" (Table 2): the red line comes on the beats, and each Wait slams onto the screen
  const AHA = bar(57, 2.6), WAITS = [[bar(57, 3.2), 360, 330, 170, -.09], [bar(57, 3.95), 1590, 450, 190, .07], [bar(58, .46), 990, 180, 230, -.03]], FLAG = bar(58, .93);
  function waits(t, a, from) {                                                    // the three Waits fly out of the 等等 line and slam onto the frame
    if (a <= .003) return;
    WAITS.forEach(([t0, x, y, size, rot], i) => {
      if (t < t0 - .12) return; const lt = t - t0, fly = easeOut(seg(lt, -.12, .02)), k = easeOut(seg(lt, -.12, .1)), sc = lerp(.15, 1, fly) * (1 + .5 * Math.exp(-Math.max(0, lt) * 12)) * (1 + .02 * Math.sin(lt * 8));
      const px = lerp(from[0], x, fly), py = lerp(from[1], y, fly), word = ['Wait,', 'wait.', 'Wait.'][i];
      if (lt > 0 && lt < .7) { const r = 60 + 1000 * expoOut(lt / .7); for (const [c, al, d] of [[X, .6, 1], [EM, 1, .5]]) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba('#FF6A50', (1 - lt / .7) * al * a); c.lineWidth = 16 * (1 - lt / .7) + 2; c.beginPath(); c.ellipse(x * d, y * d, r * d, r * .6 * d, 0, 0, TAU); c.stroke(); c.restore(); } }
      X.save(); X.globalAlpha = a * k; X.translate(px, py); X.rotate(rot * fly); X.scale(sc, sc);
      setFont(X, { font: 'serif', w: 700, size }); X.textAlign = 'center'; X.textBaseline = 'middle';
      for (let e = 7; e >= 1; e--) { X.fillStyle = mix('#5A0A08', '#A01810', e / 7); X.fillText(word, e * 2.2, e * 2.6); }          // the extruded depth
      X.lineWidth = 9; X.strokeStyle = 'rgba(255,255,255,.95)'; X.strokeText(word, 0, 0);
      X.fillStyle = '#E8281E'; X.shadowColor = '#FF3020'; X.shadowBlur = 46; X.fillText(word, 0, 0); X.restore();
      EM.save(); EM.globalAlpha = .65 * a * k; EM.translate(px / 2, py / 2); EM.rotate(rot * fly); EM.scale(sc / 2, sc / 2); setFont(EM, { font: 'serif', w: 700, size }); EM.textAlign = 'center'; EM.textBaseline = 'middle'; EM.fillStyle = '#FF4030'; EM.fillText(word, 0, 0); EM.restore();
    });
  }

  function nvTower(t, x, a) {                                                     // the GPU tower, shaking; its ticker scrolls in
    if (a <= .003) return;
    overlay(() => {
      const [sx, sy] = [0, 1, 2].reduce((s, i) => { const t0 = bar(58, [2.44, 2.95, 3.45][i]), lt = t - t0; if (lt < 0 || lt > .6) return s; const [dx, dy] = shake(t, 9 * (1 - lt / .6)); return [s[0] + dx, s[1] + dy]; }, [0, 0]);
      X.save(); X.translate(sx, sy); const lean = .035 * easeOut(seg(t, bar(58, 3.45), bar(58, 3.45) + .4)); X.translate(x, 860); X.rotate(lean); X.translate(-x, -860);
      const bx = x - 140, top = 150;
      shape([[bx, 860], [bx, top + 120], [bx + 60, top + 60], [bx + 60, top], [bx + 220, top], [bx + 220, top + 60], [bx + 280, top + 120], [bx + 280, 860]], 'nvt', { fill: '#0C0E16', ink: '#000000', lw: 2, sharp: true, wob: .3 });
      for (let r = 0; r < 14; r++) for (let c = 0; c < 5; c++) { if (hash(r * 5 + c) > .6) continue; X.fillStyle = rgba('#76B900', .35 + .4 * hash(r + c * 7)); X.fillRect(bx + 30 + c * 46, top + 160 + r * 40, 22, 16); }
      light(x, top + 80, 260, '#76B900', .8); drawLogo('nvidia', X, x, top + 82, 92); drawLogo('nvidia', EM, x, top + 82, 92);
      [[2.44, [[bx + 60, top + 140], [bx + 110, top + 260], [bx + 80, top + 330], [bx + 150, top + 470]]], [2.95, [[bx + 240, top + 200], [bx + 180, top + 340], [bx + 220, top + 420], [bx + 140, top + 560], [bx + 170, top + 640]]],
        [3.45, [[bx + 20, top + 420], [bx + 90, top + 520], [bx + 60, top + 600], [bx + 130, top + 700]]]].forEach(([bt, pts], k) => { if (t < bar(58, bt)) return;   // a crack per hit
        const q = seg(t, bar(58, bt), bar(58, bt) + .12), n = Math.max(2, Math.ceil(pts.length * q)); ink(pts.slice(0, n), 4, '#FF5A3A', 'crk' + k, { taper: true, emit: '#FF3A20' });
        if (t < bar(58, bt) + .35) light(pts[0][0], pts[0][1], 260, '#FF4A2A', 1.2 * (1 - (t - bar(58, bt)) / .35)); });
      if (t > bar(58, 2.44)) { const al = .5 + .5 * Math.sin(t * 14); light(x, top - 10, 220, '#FF2A1A', .9 * al); X.fillStyle = rgba('#FF3A2A', .6 + .4 * al); X.beginPath(); X.arc(x, top - 6, 12, 0, TAU); X.fill(); }
      X.restore();
      const lx = x - 430, ly = 640, lw = 860, lh = 70;                            // the LED band in front of the tower
      X.save(); X.fillStyle = '#0A0508'; X.fillRect(lx, ly, lw, lh); X.strokeStyle = '#2A1A20'; X.lineWidth = 3; X.strokeRect(lx, ly, lw, lh);
      X.beginPath(); X.rect(lx, ly, lw, lh); X.clip();
      const f = { font: 'cn', w: 900, size: 42 }, tw = measure(S.nv, f); let p = lx + lw - (t - TW) * 520; while (p + tw < lx) p += tw;
      for (; p < lx + lw; p += tw) text(S.nv, p, ly + 50, { ...f, col: '#FF5A48', glow: .8 });
      X.fillStyle = 'rgba(10,5,8,.45)'; for (let yy = ly; yy < ly + lh; yy += 4) X.fillRect(lx, yy, lw, 1.5);
      X.restore();
      if (t > bar(58, 2.44)) {                                                    // the chart below: the drop
        const cx0 = x - 300, cy0 = 770, q = seg(t, bar(58, 2.44), bar(58, 3.1)), pts = [[0, 0], [60, -8], [120, 4], [180, -6], [240, 0], [300, 70], [360, 86], [420, 80], [480, 92]];
        X.fillStyle = 'rgba(12,8,14,.75)'; X.fillRect(cx0 - 20, cy0 - 50, 640, 160);
        const n = Math.max(2, Math.floor(pts.length * q)); ink(pts.slice(0, n).map(([dx, dy]) => [cx0 + dx, cy0 + dy]), 4, '#FF4A3A', 'nvc', { taper: false, emit: '#FF4A3A' });
        text(S.nvd, cx0 + 600, cy0 - 14, { font: 'mono', w: 500, size: 30, col: '#FF6A5A', align: 'right', alpha: seg(t, bar(58, 2.95), bar(58, 3.2)) });
      }
    }, a);
  }
  function appStore(t, x, y, a) {                                                 // the App Store chart on a phone
    if (a <= .003) return;
    const pw = 400, ph = 760; X.save(); X.globalAlpha = a; X.translate(x - pw / 2, y);
    X.fillStyle = '#121216'; X.beginPath(); X.roundRect(-14, -14, pw + 28, ph + 28, 54); X.fill();
    X.fillStyle = '#FFFFFF'; X.beginPath(); X.roundRect(0, 0, pw, ph, 42); X.fill(); X.fillStyle = '#121216'; X.beginPath(); X.roundRect(pw / 2 - 60, 14, 120, 32, 16); X.fill();
    text(S.store, 26, 120, { font: 'ui', w: 700, size: 38, col: '#111111', alpha: a }); text(S.us, pw - 26, 118, { font: 'ui', w: 400, size: 17, col: '#8A8A8E', align: 'right', alpha: a });
    X.globalAlpha = a; X.fillStyle = '#EEEEF0'; X.beginPath(); X.roundRect(24, 146, pw - 48, 36, 9); X.fill(); X.fillStyle = '#FFFFFF'; X.beginPath(); X.roundRect(27, 149, (pw - 54) / 2, 30, 7); X.fill();
    text(S.free, 24 + (pw - 48) / 4, 171, { font: 'ui', w: 600, size: 15, col: '#111111', align: 'center', alpha: a }); text(S.paid, 24 + 3 * (pw - 48) / 4, 171, { font: 'ui', w: 400, size: 15, col: '#555555', align: 'center', alpha: a });
    const moves = [bar(59, .45), bar(59, 1.43), bar(59, 2.18)], m = moves.filter(mt => t > mt).length, mk2 = m ? easeOut(seg(t, moves[m - 1], moves[m - 1] + .22)) : 1;
    S.apps.forEach(([name, cat], i) => {
      const r = i === 3 ? 3 - Math.min(3, m) + (m ? 1 - mk2 : 0) : (i >= 3 - m ? i + (i === 3 - m ? mk2 : 1) : i), ry = 214 + r * 112;
      X.globalAlpha = a;
      if (i === 3 && m === 3) { X.fillStyle = rgba('#FFF4D0', mk2); X.fillRect(0, ry - 10, pw, 104); }
      text(String(Math.round(r) + 1), 30, ry + 54, { font: 'ui', w: 700, size: 22, col: '#111111', align: 'center', alpha: a });
      const ix = 56, iy = ry + 10; X.globalAlpha = a; X.save(); X.beginPath(); X.roundRect(ix, iy, 70, 70, 16); X.clip();
      X.fillStyle = i === 0 || i === 1 ? '#000000' : '#FFFFFF'; X.fillRect(ix, iy, 70, 70); X.restore();
      X.strokeStyle = '#E2E2E6'; X.lineWidth = 1; X.beginPath(); X.roundRect(ix, iy, 70, 70, 16); X.stroke();
      if (i === 0) drawOpenAI(X, ix + 35, iy + 35, 42, '#FFFFFF'); if (i === 1) text('@', ix + 35, iy + 50, { font: 'ui', w: 700, size: 44, col: '#FFFFFF', align: 'center', alpha: a });
      if (i === 2) drawLogo('google', X, ix + 35, iy + 35, 40); if (i === 3) drawLogo('deepseek', X, ix + 35, iy + 35, 46);
      text(name, 142, ry + 42, { font: 'ui', w: 600, size: 18, col: '#111111', alpha: a, maxW: pw - 250 }); text(cat, 142, ry + 66, { font: 'ui', w: 400, size: 14, col: '#8A8A8E', alpha: a });
      X.globalAlpha = a; X.fillStyle = '#EEEEF3'; X.beginPath(); X.roundRect(pw - 92, ry + 32, 70, 30, 15); X.fill(); text(S.get, pw - 57, ry + 53, { font: 'ui', w: 700, size: 15, col: '#0A84FF', align: 'center', alpha: a });
    });
    X.restore();
  }
  function r1(t) {
    screen();
    const lastW = WAITS.reduce((m, w) => t > w[0] ? w[0] : m, -9), hitK = Math.exp(-(t - lastW) * 7), [shx, shy] = t - lastW < .35 ? shake(t, 16 * hitK) : [0, 0];
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141B3A'); g.addColorStop(.5, '#4A4E86'); g.addColorStop(.74, '#E8A882'); g.addColorStop(1, '#3A2A3A'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    const hx = W / 2 + 200, hy = 820;
    { const sg = X.createRadialGradient(hx, hy, 0, hx, hy, 1200); sg.addColorStop(0, rgba('#FFC890', .45)); sg.addColorStop(.4, rgba('#FFC890', .14)); sg.addColorStop(1, rgba('#FFC890', 0));
      X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = sg; X.fillRect(0, 0, W, H); X.restore(); }        // the dawn glow, kept out of the bloom so the page stays readable
    X.save(); X.globalCompositeOperation = 'lighter'; X.translate(hx, hy); X.rotate((t - B57) * .06);   // slow rays turning out of the east
    for (let i = 0; i < 24; i++) { const w = .02 + .025 * hash(i + 40), a0 = Math.PI + i / 24 * Math.PI, gr = X.createRadialGradient(0, 0, 0, 0, 0, 1700);
      gr.addColorStop(0, rgba(t - lastW < 1 ? '#FFB8A0' : '#FFE2B0', .16 + .3 * hitK)); gr.addColorStop(1, rgba('#FFB060', 0)); X.fillStyle = gr; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 1700, a0 - w, a0 + w); X.closePath(); X.fill(); }
    X.restore();
    const br = easeOut(seg(t, B57 - .05, B57 + .9)), wa = (.22 + .35 * Math.exp(-Math.max(0, t - B57) * 2.2) + .3 * hitK) * seg(t, B57 - .05, B57 + .1) * (1 - seg(t, B59 - .3, B59 + .2));
    X.save(); X.globalAlpha = wa; X.translate(hx, hy + 300 - 640 * br); X.rotate(-.35 * (1 - br)); drawLogo('deepseek', X, 0, 0, lerp(520, 820, br), '#FFE0B0'); X.restore();   // the whale of light breaches
    if (t > B57 - .05 && t < B57 + 2.2) for (let i = 0; i < 90; i++) {          // and throws up a spray of light
      const lt = t - B57 - .02 * hash(i), a0 = -Math.PI / 2 + (hash(i * 3.3) - .5) * 2.2, v = 700 + 900 * hash(i * 1.7); if (lt < 0) continue;
      const x = hx + Math.cos(a0) * v * lt, y = hy + Math.sin(a0) * v * lt + 520 * lt * lt, al = 1 - seg(lt, .8, 2);
      X.save(); X.globalCompositeOperation = 'lighter'; X.strokeStyle = rgba('#FFE6B8', .8 * al); X.lineWidth = 2 + 2 * hash(i); X.beginPath(); X.moveTo(x, y); X.lineTo(x - Math.cos(a0) * 30, y - Math.sin(a0) * 30 - 30 * lt); X.stroke(); X.restore();
      EM.fillStyle = rgba('#FFD890', al); EM.beginPath(); EM.arc(x / 2, y / 2, 2, 0, TAU); EM.fill();
    }
    for (let i = 0; i < 40; i++) { const x = hash(i * 3.1) * W, y = hash(i * 7.7) * 300; X.fillStyle = rgba('#FFFFFF', .5 * (1 - seg(t, B57, B60))); X.beginPath(); X.arc(x, y, 1.2 + hash(i), 0, TAU); X.fill(); }
    for (let i = 0; i < 60; i++) { const u = frac(hash(i * 1.3) + (t - B57) * (.08 + .06 * hash(i))), x = hx + (hash(i * 2.9) - .5) * 1800 * u, y = hy - 700 * u;   // embers drifting up
      X.fillStyle = rgba('#FFD8A0', .7 * (1 - u)); X.beginPath(); X.arc(x, y, 1.5 + 2 * hash(i + 5), 0, TAU); X.fill(); }
    skyline(880, t, (x, y) => .25);
    burst(hx, hy, t, B57, { life: .9 });
    if (hitK > .02 && t - lastW < 1) { X.fillStyle = rgba('#FF4A2A', .16 * hitK); X.fillRect(0, 0, W, H); }   // each Wait warms the whole frame
    X.save(); X.translate(shx, shy);
    // the page: centre, then to the left for the tower and the phone; dimmed while the paper speaks
    const left = easeIO(seg(t, TW - .25, TW + .25)), s = lerp(.95, .66, left), pw = 1100 * s, px = lerp(W / 2, 470, left) - pw / 2, py = lerp(262, 300, left) + 80 * (1 - easeOut(seg(t, CIN, CIN + .35)));
    // the push-in: onto 等等，我再想想。 when it pops, held through the Waits, then back out
    const ahaT = bar(57, 2.43), push = 0, z = 1;                                     // the page keeps its size; the Waits come out of the line
    const ax = px + 230 * s, ay = py + 382 * s, fcx = lerp(W / 2, ax, push), fcy = lerp(H / 2, ay, push);
    const toS = (u, v) => [W / 2 + (u - fcx) * z, H / 2 + (v - fcy) * z];
    nvTower(t, 1440, seg(t, TW + .05, TW + .4) * (1 - seg(t, B59 - .25, B59 + .1)));   // behind the page, once the page has moved aside
    overlay(() => { X.translate(W / 2, H / 2); X.scale(z, z); X.translate(-fcx, -fcy); X.translate(px, py); X.scale(s, s); dsPage(t); }, easeOut(seg(t, CIN, CIN + .3)));
    if (t > ahaT && t < ahaT + .6) { const [lx, ly] = toS(ax, ay), k = 1 - (t - ahaT) / .6, fg = X.createRadialGradient(lx, ly, 0, lx, ly, 420);   // the line flares (kept out of the bloom: the page stays legible)
      fg.addColorStop(0, rgba('#FFE58A', .55 * k)); fg.addColorStop(1, rgba('#FFE58A', 0)); X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = fg; X.fillRect(lx - 420, ly - 420, 840, 840); X.restore(); }
    appStore(t, 1440, lerp(1100, 170, easeOut(seg(t, B59 - .3, B59 + .15))), seg(t, B59 - .3, B59));
    waits(t, 1 - seg(t, TW - .4, TW), toS(ax, ay));
    text(S.homage, W / 2, 1000 - 70 * 0, { font: 'serif', w: 700, size: 22, col: '#FFB8A8', align: 'center', alpha: seg(t, FLAG, FLAG + .3) * (1 - seg(t, TW - .3, TW)) });
    X.restore();
    const tAside = seg(t, bar(58, .3), bar(58, .46)) * (1 - seg(t, TW - .05, TW + .3));
    lightType(S.r1, W / 2, 110, t, B57, { font: 'en', w: 900, size: 92, track: 8, from: [hx, hy], land: .9, alpha: (1 - seg(t, B60 - .5, B60)) * (1 - tAside) });
    text(S.r1d, W / 2, 190, { font: 'cn', w: 700, size: 30, col: '#FFE6B0', align: 'center', glow: .4, alpha: seg(t, bar(57, .94), bar(57, 1.3)) * (1 - tAside), track: 2 });
    const sub1 = seg(t, TW, TW + .3) * (1 - seg(t, B59 - .2, B59 + .1)), sub2 = seg(t, bar(59, 2.18), bar(59, 2.5));
    text(S.r1L, lerp(W / 2, 470, left), lerp(975, 925, left), { font: 'cn', w: 900, size: 40, col: '#FFF1D0', align: 'center', glow: .6, alpha: sub1, maxW: lerp(1500, 760, left) });
    text(S.first, 1440, 990, { font: 'cn', w: 900, size: 34, col: '#FFF1D0', align: 'center', glow: .5, alpha: sub2 });
    seal('DeepSeek', 1740, 160, 62, t, bar(59, 2.18), logo('deepseek'));
    const c1 = bar(59, 2.18); if (t > c1 && t < c1 + 2) { const k = t - c1; light(1440, 420, 700, '#FFD36B', 1.4 * Math.exp(-k * 3));   // #1: confetti
      for (let i = 0; i < 80; i++) { const a0 = -Math.PI / 2 + (hash(i * 2.1) - .5) * 2.6, v = 500 + 700 * hash(i * 4.3), x = 1440 + Math.cos(a0) * v * k, y = 420 + Math.sin(a0) * v * k + 700 * k * k; if (y > H + 20) continue;
        X.save(); X.translate(x, y); X.rotate(k * (6 + 8 * hash(i)) + i); X.fillStyle = ['#F2C36B', '#FFE6A8', '#4D6BFE', '#FFFFFF'][i % 4]; X.globalAlpha = 1 - seg(k, 1.4, 2); X.fillRect(-7, -3.5, 14, 7); X.restore(); } }
    overlay(() => dawnRoad(t, { hud: false, post: false }), seg(t, bar(59, 3.45), B60));
    hud(t, { date: dateAt(t), chapter: 'VII · 推理', year: yearAt(t) });
    post(t, { bloom: 1.2, paper: .2, vignette: .5, flash: (t > B57 && t < B57 + .5 ? .8 * Math.exp(-(t - B57) * 7) : 0) + (t - lastW < .3 ? .45 * hitK : 0), ca: (t > B57 && t < B57 + .15) || t - lastW < .12 ? 6 : 0 });
  }

  // ================= VIII · 智能体 (2025) =================
  function claudeCode(t, x) {
    const b = B60, tw = 820, th = 480, tx = x - 560, ty = GROUND - 680;
    for (const px of [tx + 140, tx + tw - 140]) ink([[px, ty + th], [px, GROUND + 14]], 12, '#2A2630', 'tpost' + px, { taper: false });
    shape(rrect(tx - 14, ty - 44, tw + 28, th + 58, 16), 'term', { fill: '#2A2A2E', ink: '#05040A', lw: 2.4, sharp: true });
    ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => { X.fillStyle = c; X.beginPath(); X.arc(tx + 16 + i * 22, ty - 22, 7, 0, TAU); X.fill(); });
    text(S.cc + ' — zsh', tx + tw / 2, ty - 15, { font: 'term', w: 500, size: 15, col: '#B8B8C0', align: 'center' });
    X.fillStyle = '#141416'; X.fillRect(tx, ty, tw, th); light(tx + tw / 2, ty + th / 2, 700, '#D97757', .35);
    const tf = (s, x0, y0, col = '#E6E6E6', size = 17, w = 400) => text(s, x0, y0, { font: 'term', w, size, col });
    if (t > bar(60, .3)) {                                                        // the welcome box, with Clawd now inside it
      X.strokeStyle = '#D97757'; X.lineWidth = 2; X.beginPath(); X.roundRect(tx + 24, ty + 22, tw - 48, 112, 8); X.stroke();
      drawLogo('claudecode', X, tx + 70, ty + 66, 50); tf('✻', tx + 110, ty + 62, '#D97757', 22, 700); tf(S.ccW, tx + 136, ty + 62, '#FFFFFF', 19, 700);
      tf(S.ccH, tx + 112, ty + 92, '#9A9AA4', 15); tf(S.ccCwd, tx + 112, ty + 116, '#9A9AA4', 15);
      if (t < bar(60, .3) + .3) light(tx + 70, ty + 66, 200, '#FFB090', 1 - (t - bar(60, .3)) / .3);
    }
    let y = ty + 176;
    if (t > bar(60, .94)) { tf('>', tx + 30, y, '#9A9AA4', 18, 700); tf(typed(S.ccP, t, bar(60, .94), bar(60, 1.3)), tx + 56, y, '#FFFFFF', 18); y += 46; }
    S.ccT.forEach(([tool, arg, res], i) => {
      const t0 = bar(60, [1.48, 2.23, 2.94][i]); if (t < t0) return;
      X.fillStyle = i < 2 || t > t0 + .25 ? '#4EBA65' : (Math.floor(t * 8) % 2 ? '#E6E6E6' : '#555555'); X.beginPath(); X.arc(tx + 36, y - 6, 6, 0, TAU); X.fill();
      tf(tool, tx + 54, y, '#FFFFFF', 17, 700); const ww = measure(tool, { font: 'term', w: 700, size: 17 }); tf('(' + arg + ')', tx + 56 + ww, y, '#E6E6E6', 17);
      if (t > t0 + .12) tf('⎿  ' + res, tx + 58, y + 28, '#9A9AA4', 15); y += 66;
    });
    if (t > bar(60, 3.47)) { X.fillStyle = '#E6E6E6'; X.beginPath(); X.arc(tx + 36, y - 6, 6, 0, TAU); X.fill(); tf(typed(S.ccDone, t, bar(60, 3.47), bar(60, 3.8)), tx + 54, y, '#FFFFFF', 18); }
    // the house, built out of what flies out of the window
    const hx = x + 440, hb = GROUND + 14, built = [bar(60, 1.48), bar(60, 2.23), bar(60, 2.94)].map(t0 => seg(t, t0 + .1, t0 + .45));
    [bar(60, 1.48), bar(60, 2.23), bar(60, 2.94)].forEach((t0, i) => {          // the code, flying out in strokes
      for (let k = 0; k < 14; k++) { const lt = t - t0 - k * .015; if (lt < 0 || lt > .5) continue; const u = easeIO(lt / .5), sx = tx + tw - 40, sy = ty + 220 + i * 60, ex = hx - 100 + hash(k + i * 20) * 200, ey = hb - [60, 200, 90][i] - hash(k * 3 + i) * 80;
        const px = lerp(sx, ex, u), py = lerp(sy, ey, u) - Math.sin(Math.PI * u) * 160; X.fillStyle = ['#D97757', '#F2B655', '#9FD0FF'][k % 3]; X.fillRect(px - 9, py - 2, 18 + 10 * hash(k), 4); light(px, py, 30, '#FFC890', .5); }
    });
    if (built[0] > 0) { X.save(); X.translate(hx, hb); X.scale(1, built[0]); shape(rect(-120, -170, 240, 170), 'hW', { fill: '#E8D8C0', ink: '#120F18', lw: 2, sharp: true }); X.restore(); }
    if (built[1] > 0) { const q = backOut(built[1]); shape([[hx - 150, hb - 168], [hx, hb - 168 - 120 * q], [hx + 150, hb - 168]], 'hR', { fill: '#C46A4C', ink: '#120F18', lw: 2, sharp: true }); }
    if (built[2] > 0) { const on = t > bar(60, 3.47); shape(rect(hx - 30, hb - 100, 60, 100), 'hD', { fill: '#6A4A30', ink: '#120F18', lw: 1.6, sharp: true });
      for (const wx of [hx - 95, hx + 45]) { shape(rect(wx, hb - 140, 50, 50), 'hWin' + wx, { fill: on ? '#FFE0A0' : '#4A4A58', ink: '#120F18', lw: 1.6, sharp: true, emit: on ? '#FFC46B' : null }); if (on) light(wx + 25, hb - 115, 160, '#FFC46B', .8); } }
    text(S.cc, tx + tw / 2, ty - 116, { font: 'serif', w: 700, size: 52, col: '#F2B49A', align: 'center', glow: .5, alpha: seg(t, b - .1, b + .25) });
    text(S.ccL, tx + tw / 2, ty - 68, { font: 'cn', w: 700, size: 27, col: '#FFF1D0', align: 'center', glow: .3, alpha: seg(t, bar(60, .44), bar(60, .8)) });
  }
  function manus(t, x) {
    const b = bar(61);
    // the crowd and the golden ticket (beats 1–2)
    const tk = [bar(61, .18), bar(61, .95), bar(61, 1.44), bar(61, 1.95)], hands = [-260, -90, 80, 240];
    let i = 0; while (i < 4 && t > tk[i]) i++;
    const away = seg(t, bar(61, 2.2), bar(61, 3.2)), from = i ? hands[i - 1] : 330, to = i < 4 ? hands[i] : hands[3], u = i < 4 ? easeIO(seg(t, i ? tk[i - 1] : b - .6, tk[i])) : 1;
    const tx0 = x - 200 + lerp(from, to, u) + 500 * easeIn(away), ty0 = GROUND - 260 - 60 * Math.sin(Math.PI * u) - 600 * easeIn(away) + Math.sin(t * 9) * 6;
    [-300, -200, -110, -20, 70, 160, 250].forEach((dx, k) => person(x - 200 + dx, GROUND + 14 + (k % 2) * 8, 120, { pose: 'cheer', col: ['#4F7EA0', '#D8994A', '#6E8C52', '#B8607A', '#5E4E8A', '#3E8E8A', '#A84D33'][k], key: 'mc' + k, phase: k * .37, flip: dx > 0 }));
    X.save(); X.translate(tx0, ty0); X.rotate(Math.sin(t * 5) * .2); X.scale(1.3, 1.3);
    light(0, 0, 220, '#FFD36B', 1); X.fillStyle = '#F2C36B'; X.beginPath(); X.roundRect(-110, -50, 220, 100, 10); X.fill(); X.strokeStyle = '#8A5A10'; X.lineWidth = 2; X.setLineDash([6, 5]); X.beginPath(); X.moveTo(40, -50); X.lineTo(40, 50); X.stroke(); X.setLineDash([]);
    drawLogo('manus', X, -70, 0, 50, '#3A2A08');
    if (CJK.test(S.manus)) text(S.manus, -36, 8, { font: 'cn', w: 900, size: 20, col: '#3A2A08' });
    else { const [w1, ...rest] = S.manus.split(' '); text(w1, -36, -5, { font: 'serif', w: 900, size: 24, col: '#3A2A08', maxW: 140 }); text(rest.join(' '), -36, 20, { font: 'serif', w: 700, size: 18, col: '#3A2A08', maxW: 140 }); }   // Manus / invite code
    X.restore();
    // beats 3–4: the windows of the houses behind turn into soft painted portraits
    const hs = [[x + 230, 260, 210], [x + 470, 200, 300]];
    hs.forEach(([hx, hw, hh], k) => {
      shape(rect(hx, GROUND - hh + 14, hw, hh), 'gh' + k, { fill: '#E8D8C4', ink: '#120F18', lw: 2, sharp: true });
      shape([[hx - 14, GROUND - hh + 16], [hx + hw / 2, GROUND - hh - 70], [hx + hw + 14, GROUND - hh + 16]], 'ghr' + k, { fill: '#5A7A9A', ink: '#120F18', lw: 2, sharp: true });
      for (let r = 0; r < Math.floor((hh - 40) / 90); r++) for (let c = 0; c < Math.floor((hw - 20) / 80); c++) {
        const wx = hx + 22 + c * 80, wy = GROUND - hh + 50 + r * 90, n = k * 10 + r * 3 + c, ft = bar(61, [2.43, 2.94, 3.21, 3.45][n % 4]) + .03 * n, q = seg(t, ft, ft + .2);
        X.fillStyle = '#3A3A48'; X.fillRect(wx, wy, 58, 68);
        if (q > 0) portrait(wx + 29, wy + 34, q, n);
      }
    });
    text(S.ghibli, x + 120, GROUND - 600, { font: 'cn', w: 700, size: 30, col: '#FFF1D0', align: 'center', glow: .45, alpha: seg(t, b, b + .3) * (1 - seg(t, bar(62) - .4, bar(62) - .1)) });
  }
  function portrait(x, y, q, n) {                                                 // a soft painted face, Ghibli-ish
    X.save(); X.beginPath(); X.rect(x - 29, y - 34, 58, 68); X.clip(); X.globalAlpha = q;
    const bg = ['#BFD8E8', '#F2D8B0', '#CDE2C0', '#E8C8D8'][n % 4]; X.fillStyle = bg; X.fillRect(x - 29, y - 34, 58, 68);
    X.fillStyle = '#7AA0C0'; X.fillRect(x - 29, y + 14, 58, 20);
    X.fillStyle = ['#3A2A20', '#6A4A2A', '#1A1A20', '#8A5A3A'][n % 4]; X.beginPath(); X.ellipse(x, y - 4, 22, 24, 0, Math.PI, TAU); X.fill(); X.fillRect(x - 22, y - 6, 8, 24); X.fillRect(x + 14, y - 6, 8, 24);
    X.fillStyle = '#F6DCC4'; X.beginPath(); X.ellipse(x, y + 2, 15, 17, 0, 0, TAU); X.fill();
    X.fillStyle = '#2A1A14'; X.beginPath(); X.ellipse(x - 6, y + 2, 2.6, 3.4, 0, 0, TAU); X.ellipse(x + 6, y + 2, 2.6, 3.4, 0, 0, TAU); X.fill();
    X.fillStyle = 'rgba(240,120,110,.45)'; X.beginPath(); X.arc(x - 10, y + 9, 3.5, 0, TAU); X.arc(x + 10, y + 9, 3.5, 0, TAU); X.fill();
    X.restore(); if (q < 1) light(x, y, 80, '#FFF1D0', 1 - q);
  }
  function imo(t, x) {
    const b = bar(62);
    shape(rect(x - 300, GROUND - 120, 200, 134), 'pod2', { fill: '#C9C9D2', ink: '#120F18', lw: 2, sharp: true }); text('2', x - 200, GROUND - 60, { font: 'serif', w: 700, size: 44, col: '#5A5A66', align: 'center' });
    shape(rect(x - 100, GROUND - 190, 200, 204), 'pod1', { fill: '#F2C36B', ink: '#120F18', lw: 2, sharp: true }); text('1', x, GROUND - 110, { font: 'serif', w: 700, size: 54, col: '#7A5010', align: 'center' });
    shape(rect(x + 100, GROUND - 90, 200, 104), 'pod3', { fill: '#C98A5A', ink: '#120F18', lw: 2, sharp: true }); text('3', x + 200, GROUND - 40, { font: 'serif', w: 700, size: 40, col: '#5A3010', align: 'center' });
    // the medal swings down on its ribbon (kick), then turns over to show the problem (kick)
    const drop = easeOut(seg(t, b - .2, bar(62, 1.47))), sw = spring(t, bar(62, 1.47), 4, 9) * .35, cy = lerp(-200, GROUND - 400, drop), turn = seg(t, bar(62, 2.24), bar(62, 2.24) + .3), cs = Math.cos(Math.PI * turn);
    X.save(); X.translate(x, GROUND - 640); X.rotate(sw);
    const my = cy - (GROUND - 640); ink([[-30, -400], [-8, my - 100]], 16, '#2F5FBF', 'rib1', { taper: false }); ink([[30, -400], [8, my - 100]], 16, '#C0283A', 'rib2', { taper: false });
    X.translate(0, my); X.scale(Math.abs(cs) + .02, 1);
    light(0, 0, 300, '#FFD36B', 1); X.fillStyle = '#E8B040'; X.beginPath(); X.arc(0, 0, 120, 0, TAU); X.fill(); X.strokeStyle = '#8A5A10'; X.lineWidth = 5; X.stroke(); X.beginPath(); X.arc(0, 0, 98, 0, TAU); X.stroke();
    if (cs > 0) { text(S.imo, 0, -14, { font: 'serif', w: 700, size: 34, col: '#5A3A08', align: 'center' }); text(S.imoG, 0, 34, { font: 'cn', w: 900, size: 44, col: '#5A3A08', align: 'center' }); }
    else { text(S.imoQ, 0, -20, { font: 'cn', w: 900, size: 28, col: '#5A3A08', align: 'center', maxW: 150 }); text(S.imoF, 0, 22, { font: 'cn', w: 700, size: 15, col: '#5A3A08', align: 'center', maxW: 150 }); }
    X.restore();
    if (t > bar(62, 1.47) && t < bar(62, 1.47) + .3) light(x, GROUND - 400, 400, '#FFF1C0', 1 - (t - bar(62, 1.47)) / .3);
    drawOpenAI(X, x - 200, GROUND - 160, 44, '#F4ECD8'); drawLogo('gemini', X, x + 200, GROUND - 130, 46);
    text(S.imoL, x, GROUND - 740, { font: 'cn', w: 700, size: 30, col: '#FFF1D0', align: 'center', glow: .4, alpha: seg(t, bar(62, .69), bar(62, 1)) });
  }
  function starsParade(t, x) {
    const L = [['GPT-5', 'openai', '#4F7EA0'], ['Claude 4.5', 'claude', '#C46A4C'], ['Gemini 3', 'gemini', '#8E75B2'], ['Kimi K2', 'kimi', '#3A3A44'], ['Grok 4', 'grok', '#6A6E78'], ['Qwen3-Max', 'qwen', '#5E4EB8']];
    const ts = [.19, .70, 1.19, 1.68, 2.20, 2.69].map(bt => bar(63, bt));
    L.forEach(([n, lg, col], i) => {
      const q = easeOut(seg(t, ts[i] - .45, ts[i])), px = lerp(x + 900, x - 520 + i * 200, q) + (t - ts[i]) * 30 * (q >= 1 ? 1 : 0), py = GROUND + 14;
      if (q <= 0) return;
      person(px, py, 120, { pose: 'hold', col, key: 'sp' + i, walk: t * 9 + i, flip: true });
      const lx = px - 56, ly = py - 220 + Math.sin(t * 3 + i) * 4; ink([[px - 22, py - 112], [lx, ly - 34]], 4, '#3A2618', 'spp' + i, { taper: false });
      const lit = seg(t, ts[i], ts[i] + .15); light(lx, ly, 200, '#FFB050', .5 + .5 * lit);
      X.fillStyle = mix('#7A5A40', '#FFE0A8', lit); X.beginPath(); X.ellipse(lx, ly, 44, 52, 0, 0, TAU); X.fill();
      X.fillStyle = 'rgba(255,248,230,.9)'; X.beginPath(); X.arc(lx, ly, 26, 0, TAU); X.fill();
      if (lg === 'openai') drawOpenAI(X, lx, ly, 34, '#111111'); else if (lg === 'kimi') { X.fillStyle = '#0B0B10'; X.beginPath(); X.roundRect(lx - 20, ly - 20, 40, 40, 9); X.fill(); drawLogo('kimi', X, lx, ly, 30); } else drawLogo(lg, X, lx, ly, 36, lg === 'grok' ? '#111111' : null);
      X.fillStyle = '#F4E6C8'; X.fillRect(lx - 60, ly + 60, 120, 34); text(n, lx, ly + 84, { font: 'serif', w: 700, size: 19, col: '#3A1A08', align: 'center', alpha: .4 + .6 * lit });
      if (lit > 0 && lit < 1) light(lx, ly, 300, '#FFF1C0', 1 - lit);
    });
    text(S.stars, x - 20, GROUND - 560, { font: 'cn', w: 900, size: 40, col: '#FFF1D0', align: 'center', glow: .5, alpha: seg(t, bar(63), bar(63, .4)) * (1 - seg(t, B64 - .4, B64 - .1)) });
  }

  // ================= IX · 现在 (2026) =================
  function lobsterShape(x, y, s, key, shell) {                                   // a lobster facing right; shell: an empty moult
    X.save(); X.translate(x, y); X.scale(s, s);
    const col = shell ? 'rgba(230,120,90,.45)' : '#D8442E', inkc = shell ? 'rgba(80,20,10,.5)' : '#3A0A06';
    for (let k = 0; k < 4; k++) ink([[-20 + k * 18, -10], [-30 + k * 18, 22]], 4, inkc, key + 'leg' + k, { taper: false });
    shape(ell(-70, -26, 40, 24, 16), key + 'tail', { fill: col, ink: inkc, lw: 2 }); shape([[-110, -26], [-150, -54], [-150, 2]], key + 'fan', { fill: col, ink: inkc, lw: 2, sharp: true });
    shape(ell(0, -34, 62, 34, 20), key + 'body', { fill: col, ink: inkc, lw: 2.2 });
    ink([[50, -50], [100, -110], [130, -112]], 5, inkc, key + 'arm1'); ink([[50, -24], [104, -40], [130, -36]], 5, inkc, key + 'arm2');
    shape(ell(150, -120, 30, 18, 14, -.3), key + 'cl1', { fill: col, ink: inkc, lw: 2 }); shape(ell(152, -36, 28, 16, 14, .2), key + 'cl2', { fill: col, ink: inkc, lw: 2 });
    ink([[56, -56], [150, -170], [210, -190]], 2, inkc, key + 'ant1', { taper: false }); ink([[60, -52], [170, -140], [230, -146]], 2, inkc, key + 'ant2', { taper: false });
    if (!shell) { X.fillStyle = '#120F18'; X.beginPath(); X.arc(46, -50, 4.5, 0, TAU); X.fill(); }
    X.restore();
  }
  function lobster(t, x) {
    const molts = [bar(64, 1.48), bar(64, 2.22)], m = molts.filter(mt => t > mt).length;
    molts.forEach((mt, i) => { if (t < mt) return; const q = seg(t, mt, mt + .4), sx = x - 360 - i * 260 * easeOut(q) - 120 * easeOut(q); lobsterShape(sx, GROUND + 4, 1.3, 'sh' + i, true);
      text(S.claw[i], sx - 10, GROUND - 130, { font: 'serif', w: 700, size: 26, col: '#F4E6D8', align: 'center', alpha: .9, glow: .2 }); });
    const pop = m ? backOut(seg(t, molts[m - 1], molts[m - 1] + .25)) : 1, lx = x - 200;
    X.save(); X.translate(lx, GROUND + 4); X.scale(pop, pop); X.translate(-lx, -(GROUND + 4)); lobsterShape(lx, GROUND + 4, 1.45, 'lob', false); X.restore();
    X.fillStyle = '#F4E6C8'; X.beginPath(); X.roundRect(lx - 80, GROUND - 200, 160, 44, 10); X.fill(); text(S.claw[m], lx, GROUND - 169, { font: 'serif', w: 700, size: 26, col: '#8A1A10', align: 'center' });
    if (m && t < molts[m - 1] + .3) light(lx, GROUND - 60, 300, '#FFB090', 1 - (t - molts[m - 1]) / .3);
    // the Moltbook tank: lobsters chatting, people pressed to the glass (up after the first molt, so its label is read before the whip)
    const ta = seg(t, bar(64, 1.6), bar(64, 2)), gx = x + 160, gw = 560, gh = 340;
    if (ta > 0) {
      X.save(); X.globalAlpha = ta;
      X.fillStyle = 'rgba(120,190,220,.28)'; X.fillRect(gx, GROUND - gh + 14, gw, gh); X.strokeStyle = 'rgba(220,240,255,.9)'; X.lineWidth = 4; X.strokeRect(gx, GROUND - gh + 14, gw, gh);
      X.restore();
      for (let k = 0; k < 7; k++) { const px = gx + 70 + (k % 4) * 130 + (k > 3 ? 60 : 0), py = GROUND - 30 - (k > 3 ? 120 : 0); X.save(); X.globalAlpha = ta; lobsterShape(px, py, .38, 'tk' + k, false); X.restore();
        const bt = bar(64, 2.3) + k * .1; if (t > bt) { X.fillStyle = rgba('#FFFFFF', ta); X.beginPath(); X.roundRect(px + 10, py - 96, 70, 32, 10); X.fill(); for (let d = 0; d < 3; d++) { X.fillStyle = rgba('#888888', ta); X.beginPath(); X.arc(px + 28 + d * 17, py - 80, 3.5, 0, TAU); X.fill(); } } }
      text(S.molt, gx + gw / 2, GROUND - gh - 14, { font: 'cn', w: 700, size: 28, col: '#FFF1D0', align: 'center', glow: .35, alpha: ta });
      for (const [dx, c] of [[-50, '#4F7EA0'], [gw + 50, '#B8607A']]) person(gx + dx, GROUND + 14, 120, { pose: 'point', col: c, key: 'mb' + dx, flip: dx > 0 });
    }
    text(S.clawL, x - 260, GROUND - 520, { font: 'cn', w: 700, size: 30, col: '#FFF1D0', align: 'center', glow: .4, alpha: seg(t, bar(64, 1), bar(64, 1.3)) * (1 - seg(t, bar(65) - .4, bar(65) - .1)) });   // up early enough to be read
  }
  function cowork(t, x) {
    const b = bar(65), falls = [.69, 1.67, 2.18, 2.67, 3.44, 3.97].map(bt => bar(65, bt));
    S.cwB.forEach((name, i) => {                                                  // the offices, toppling in a row
      const bx = x - 600 + i * 140, h = 300 + 40 * (i % 3), q = easeIn(seg(t, falls[i], falls[i] + .3)), a = q * 1.35;
      X.save(); X.translate(bx + 110, GROUND + 14); X.rotate(a); X.translate(-(bx + 110), -(GROUND + 14));
      shape(rect(bx, GROUND + 14 - h, 110, h), 'cw' + i, { fill: mix('#C8CCD8', '#8890A0', i / 6), ink: '#120F18', lw: 2, sharp: true });
      for (let r = 0; r < Math.floor(h / 50) - 1; r++) for (let c = 0; c < 2; c++) { X.fillStyle = '#5A6070'; X.fillRect(bx + 18 + c * 46, GROUND + 14 - h + 70 + r * 50, 28, 28); }
      X.fillStyle = '#2A3040'; X.fillRect(bx + 8, GROUND + 14 - h + 10, 94, 40); text(name, bx + 55, GROUND + 14 - h + 40, { font: 'cn', w: 900, size: 24, col: '#E8ECF4', align: 'center', maxW: 84 });
      X.restore();
      if (t > falls[i] + .28 && t < falls[i] + .6) light(bx + 230, GROUND, 200, '#E8D8C0', 1 - (t - falls[i] - .28) / .32);
    });
    const sx = x + 240, sy = GROUND - 560, sw = 480, sh = 300;                    // the stock screen and its ticker
    ink([[sx + sw / 2, sy + sh], [sx + sw / 2, GROUND + 14]], 12, '#2A2630', 'cwpost', { taper: false });
    shape(rrect(sx - 12, sy - 12, sw + 24, sh + 24, 12), 'cwscr', { fill: '#101014', ink: '#05040A', lw: 2.2, sharp: true }); X.fillStyle = '#0A0C12'; X.fillRect(sx, sy, sw, sh);
    const q = seg(t, b, bar(65, 3.5)), pts = []; for (let k = 0; k <= 20; k++) { const u = k / 20; if (u > q) break; pts.push([sx + 30 + u * 420, sy + 70 + (u < .3 ? 10 * Math.sin(u * 30) : 10 + 150 * easeIn((u - .3) / .7)) + 6 * hash(k)]); }
    if (pts.length > 1) ink(pts, 4, '#FF4A3A', 'cwc', { taper: false, emit: '#FF4A3A' });
    X.save(); X.beginPath(); X.rect(sx, sy + sh - 62, sw, 62); X.clip(); X.fillStyle = '#16080A'; X.fillRect(sx, sy + sh - 62, sw, 62);
    const f = { font: 'cn', w: 900, size: 34 }, tw = measure(S.cwTick, f); let p = sx + sw - (t - b + .2) * 360; while (p + tw < sx) p += tw;
    for (; p < sx + sw; p += tw) text(S.cwTick, p, sy + sh - 18, { ...f, col: '#FF5A48', glow: .7 });
    X.restore();
    text(S.cw, x - 160, GROUND - 600, { font: 'serif', w: 700, size: 50, col: '#F2B49A', align: 'center', glow: .5, alpha: seg(t, b - .1, b + .25) });
    text(S.cwL, x - 160, GROUND - 552, { font: 'cn', w: 700, size: 27, col: '#FFF1D0', align: 'center', glow: .3, alpha: seg(t, bar(65, .69), bar(65, 1)) });
    drawLogo('claude', X, x - 160 - measure(S.cw, { font: 'serif', w: 700, size: 50 }) / 2 - 40, GROUND - 616, 46);
  }
  function seedance(t, x) {
    const b = bar(66), snap = bar(66, 1.48), unroll = seg(t, bar(66, 2.23), bar(66, 2.23) + .35);
    // the clapperboard
    const cbx = x - 470, cby = GROUND - 420, ang = t < snap ? -.5 * (1 - easeIn(seg(t, b, snap))) - .02 : 0;
    shape(rect(cbx, cby, 300, 200), 'cb', { fill: '#1A1A1E', ink: '#000000', lw: 2, sharp: true });
    text(S.sd, cbx + 150, cby + 70, { font: 'serif', w: 700, size: 34, col: '#FFFFFF', align: 'center' }); text(S.sdD, cbx + 150, cby + 116, { font: 'mono', w: 500, size: 22, col: '#E0E0E0', align: 'center' });
    text(S.sdS, cbx + 150, cby + 160, { font: 'mono', w: 500, size: 16, col: '#A0A0A8', align: 'center' });
    X.save(); X.translate(cbx, cby); X.rotate(ang); X.fillStyle = '#F0F0F0'; X.fillRect(0, -42, 300, 40); X.fillStyle = '#1A1A1E'; for (let k = 0; k < 6; k++) { X.beginPath(); X.moveTo(k * 52 + 10, -42); X.lineTo(k * 52 + 36, -42); X.lineTo(k * 52 + 20, -2); X.lineTo(k * 52 - 6, -2); X.fill(); } X.restore();
    ink([[cbx + 150, cby + 200], [cbx + 150, GROUND + 14]], 10, '#2A2630', 'cbpost', { taper: false });
    if (t > snap && t < snap + .3) light(cbx + 150, cby - 20, 300, '#FFFFFF', 1 - (t - snap) / .3);
    // the screen unrolls; the film speaks
    const sx = x - 100, sw = 640, sh = 380, sy = GROUND - 640;
    ink([[sx - 10, sy - 10], [sx + sw + 10, sy - 10]], 10, '#2A2630', 'sbar', { taper: false });
    if (unroll > 0) {
      const h = sh * easeOut(unroll); X.fillStyle = '#F4F0E8'; X.fillRect(sx, sy, sw, h);
      X.save(); X.beginPath(); X.rect(sx + 14, sy + 14, sw - 28, h - 28); X.clip();
      const g = X.createLinearGradient(0, sy, 0, sy + sh); g.addColorStop(0, '#F4B98A'); g.addColorStop(.55, '#6A88B8'); g.addColorStop(1, '#2A3A5A'); X.fillStyle = g; X.fillRect(sx + 14, sy + 14, sw - 28, sh - 28);
      for (let k = 0; k < 3; k++) { X.strokeStyle = rgba('#FFFFFF', .5); X.lineWidth = 2; X.beginPath(); for (let px = sx + 14; px < sx + sw - 14; px += 8) X.lineTo(px, sy + 250 + k * 30 + 6 * Math.sin(px * .03 + t * 3 + k)); X.stroke(); }
      for (const [dx, c, hd] of [[200, '#3A3A48', '#2A1A14'], [420, '#7A3A3A', '#1A1A1A']]) { X.fillStyle = c; X.fillRect(sx + dx - 18, sy + 190, 36, 70); X.fillStyle = '#E8C0A0'; X.beginPath(); X.arc(sx + dx, sy + 176, 16, 0, TAU); X.fill(); X.fillStyle = hd; X.beginPath(); X.arc(sx + dx, sy + 170, 16, Math.PI, TAU); X.fill(); }
      const l1 = t > bar(66, 2.45), l2 = t > bar(66, 2.94);
      if (l1 && !l2) text(S.sd1, sx + sw / 2, sy + sh - 40, { font: 'cn', w: 700, size: 26, col: '#FFFFFF', align: 'center' });
      if (l2) text(S.sd2, sx + sw / 2, sy + sh - 40, { font: 'cn', w: 700, size: 26, col: '#FFFFFF', align: 'center' });
      X.restore();
      for (let k = 0; k < 9; k++) { const lv = .3 + .7 * Math.abs(Math.sin(t * 9 + k * 1.3)) * Math.max(snare(t, 6), .3); X.fillStyle = '#F2B655'; X.fillRect(sx + sw + 30 + k * 12, sy + 200 - 60 * lv, 7, 120 * lv); }
      light(sx + sw / 2, sy + sh / 2, 600, '#FFE0C0', .3 * unroll);
    }
    text(S.sdL, x - 60, GROUND - 720, { font: 'cn', w: 700, size: 30, col: '#FFF1D0', align: 'center', glow: .4, alpha: seg(t, bar(66, 1.48), bar(66, 1.8)) });
  }
  function redPackets(t, x) {
    const b = bar(67), cups = [.18, .69, 1.20, 1.68, 2.19, 2.68, 3.19].map(bt => bar(67, bt)), n = cups.filter(c => t > c).length;
    for (let k = 0; k < n; k++) {                                                 // milk-tea cups stacking up on the beats
      const q = backOut(seg(t, cups[k], cups[k] + .2)), cx = x + 260 + (k % 2) * 8, cy = GROUND + 14 - k * 84 - 84 * (1 - q);
      shape([[cx - 46, cy - 84], [cx + 46, cy - 84], [cx + 38, cy], [cx - 38, cy]], 'cup' + k, { fill: '#F2E4CC', ink: '#3A2618', lw: 2, sharp: true });
      X.fillStyle = '#C0281E'; X.fillRect(cx - 42, cy - 60, 84, 30); shape(rect(cx - 50, cy - 92, 100, 10), 'lid' + k, { fill: '#FFFFFF', ink: '#3A2618', lw: 1.4, sharp: true });
      if (k === n - 1) { X.fillStyle = '#2A1A10'; X.fillRect(cx + 12, cy - 130, 6, 40); }
    }
    if (n > 2) text(S.tea, x + 340, GROUND - 120 - Math.min(n, 7) * 40, { font: 'cn', w: 900, size: 32, col: '#FFF1D0', glow: .45, maxW: 300, alpha: seg(t, cups[2], cups[2] + .3) });
    // the banner
    shape(rect(x - 520, GROUND - 640, 620, 80), 'hbB', { fill: '#C0281E', ink: '#5A0A06', lw: 2, sharp: true }); text(S.hb, x - 210, GROUND - 588, { font: 'cn', w: 900, size: 34, col: '#FFE08A', align: 'center', maxW: 580 });
    for (const px of [x - 500, x + 80]) ink([[px, GROUND - 560], [px, GROUND + 14]], 8, '#3A2618', 'hbp' + px, { taper: false });
    // red packets snowing down, the three apps' marks on them
    for (let k = 0; k < 26; k++) {
      const st = b - 1 + hash(k * 3.3) * 2.6, u = t - st; if (u < 0) continue;
      const px = x - 700 + hash(k * 1.9) * 1300 + Math.sin(u * 2 + k) * 30, py = -60 + u * 300 + 160 * hash(k + 4); if (py > GROUND + 10) continue;
      X.save(); X.translate(px, py); X.rotate(Math.sin(u * 3 + k) * .4);
      X.fillStyle = '#D8281E'; X.beginPath(); X.roundRect(-24, -32, 48, 64, 5); X.fill(); X.fillStyle = '#B81E16'; X.beginPath(); X.moveTo(-24, -32); X.lineTo(24, -32); X.lineTo(0, -10); X.fill();
      X.fillStyle = '#F2C36B'; X.beginPath(); X.arc(0, 8, 13, 0, TAU); X.fill();
      const lg = ['qwen', 'yuanbao', 'doubao'][k % 3]; if (lg === 'doubao') drawPhoto('doubao', X, 0, 8, 22); else drawLogo(lg, X, 0, 8, 20);
      X.restore();
    }
  }
  function posters(t, x) {
    const b = bar(68);
    const frame = (px, py, pw, ph, key) => { for (const dx of [pw * .2, pw * .8]) ink([[px + dx, py + ph], [px + dx, GROUND + 14]], 8, '#2A2630', key + dx, { taper: false }); shape(rect(px - 10, py - 10, pw + 20, ph + 20), key, { fill: '#2A2630', ink: '#05040A', lw: 2, sharp: true }); };
    const p1 = [x - 540, GROUND - 640, 380, 470], p2 = [x - 60, GROUND - 640, 380, 470];
    const u1 = easeOut(seg(t, b - .1, b + .3)), u2 = easeOut(seg(t, bar(68, 1.67), bar(68, 2)));
    frame(...p1, 'po1'); frame(...p2, 'po2');
    if (u1 > 0) { const [px, py, pw, ph] = p1; X.save(); X.beginPath(); X.rect(px, py, pw, ph * u1); X.clip();
      const g = X.createLinearGradient(0, py, 0, py + ph); g.addColorStop(0, '#C0281E'); g.addColorStop(1, '#7A1010'); X.fillStyle = g; X.fillRect(px, py, pw, ph);
      const pl = CJK.test(S.poster1) ? [S.poster1] : S.poster1.replace(' ', '\n').split('\n');           // HAPPY / NEW YEAR
      pl.forEach((l, i) => text(l, px + pw / 2, py + 110 + (i - (pl.length - 1) / 2) * 66, { font: 'cn', w: 900, size: pl.length > 1 ? 56 : 64, col: '#FFE08A', align: 'center', track: 6, maxW: pw - 40 }));
      hand(px + pw / 2, py + 340, t); X.restore();
      drawLogo('nanobanana', X, px + 40, py + ph + 52, 44); text(S.nb, px + 70, py + ph + 62, { font: 'serif', w: 700, size: 26, col: '#FFF1D0', glow: .3 }); }
    if (u2 > 0) { const [px, py, pw, ph] = p2; X.save(); X.beginPath(); X.rect(px, py, pw, ph * u2); X.clip();
      const g = X.createLinearGradient(0, py, 0, py + ph); g.addColorStop(0, '#1A2A4A'); g.addColorStop(1, '#3A5A8A'); X.fillStyle = g; X.fillRect(px, py, pw, ph);
      text(S.poster2, px + pw / 2, py + 120, { font: 'en', w: 900, size: 46, col: '#FFFFFF', align: 'center', track: 4 });
      for (let k = 0; k < 5; k++) { X.fillStyle = rgba('#FFE6A8', .8); X.beginPath(); X.arc(px + 80 + k * 55, py + 240 + 30 * Math.sin(k), 10, 0, TAU); X.fill(); }
      X.fillStyle = '#F4E6C8'; X.beginPath(); X.arc(px + pw / 2, py + 360, 60, 0, TAU); X.fill(); text('2026', px + pw / 2, py + 372, { font: 'serif', w: 700, size: 30, col: '#1A2A4A', align: 'center' });
      X.restore(); drawOpenAI(X, px + 40, py + ph + 52, 38, '#F4ECD8'); text(S.gi, px + 70, py + ph + 62, { font: 'serif', w: 700, size: 26, col: '#FFF1D0', glow: .3 }); }
    text(S.imgL, x - 160, GROUND - 720, { font: 'cn', w: 700, size: 28, col: '#FFF1D0', align: 'center', glow: .4, alpha: seg(t, b + .1, b + .4) });
  }
  function hand(x, y, t) {                                                        // a hand with five fingers, counted on the beats
    const cnt = [.18, .94, 1.67, 2.17, 2.68].map(bt => bar(68, bt)), n = cnt.filter(c => t > c).length;
    X.fillStyle = '#F2D2B0'; X.strokeStyle = '#5A3A20'; X.lineWidth = 3;
    const F = [[-52, -10, -1.0, 46], [-30, -40, -.22, 70], [-6, -44, -.04, 80], [18, -42, .12, 74], [40, -34, .3, 58]];
    F.forEach(([dx, dy, a, len]) => { X.save(); X.translate(x + dx, y + dy); X.rotate(a); X.beginPath(); X.roundRect(-10, -len, 20, len + 12, 10); X.fill(); X.stroke(); X.restore(); });
    X.beginPath(); X.roundRect(x - 56, y - 44, 108, 104, 30); X.fill(); X.stroke();
    F.forEach(([dx, dy, a, len], i) => { if (i >= n) return; const tx = x + dx + Math.sin(a) * (len + 26), ty = y + dy - Math.cos(a) * (len + 26); text(String(i + 1), tx, ty + 10, { font: 'serif', w: 700, size: 30, col: '#FFE08A', align: 'center', glow: .5 }); });
  }
  function finish(t, x) {
    const br = bar(69, .94);
    for (const px of [x - 330, x + 330]) ink([[px, GROUND - 340], [px, GROUND + 14]], 12, '#E8E0D0', 'fp' + px, { taper: false });
    shape(rect(x - 380, GROUND - 420, 760, 80), 'fban', { fill: '#1A3A6A', ink: '#05040A', lw: 2, sharp: true }); text(S.apr, x, GROUND - 368, { font: 'cn', w: 900, size: 34, col: '#FFF1D0', align: 'center', maxW: 700 });
    if (t < br) ink([[x - 330, GROUND - 120], [x, GROUND - 112], [x + 330, GROUND - 120]], 4, '#F4F0E8', 'tape', { taper: false });
    else { const q = easeOut(seg(t, br, br + .4)); ink([[x - 330, GROUND - 120], [x - 330 + 150 * (1 - q), GROUND - 60 * q - 100], [x - 330 + 40, GROUND - 20 * q]], 4, '#F4F0E8', 'tapeL', { taper: false }); ink([[x + 330, GROUND - 120], [x + 330 - 150 * (1 - q), GROUND - 60 * q - 100], [x + 330 - 40, GROUND - 20 * q]], 4, '#F4F0E8', 'tapeR', { taper: false }); }
    const cross = [.94, 1.45, 1.96].map(bt => bar(69, bt)), cols = ['#4F7EA0', '#4D6BFE', '#C46A4C'];
    S.run.forEach((n, i) => {
      const d = t - cross[i], fx = x + 120 + i * 150, px = d < 0 ? x - 40 + 420 * d : lerp(x - 40, fx, 1 - Math.exp(-d * 3)), py = GROUND + 14 + (i - 1) * 12;   // through the tape, then they slow and stop past the line, cheering
      if (px < x - 1100) return;
      person(px, py, 150, { pose: d > 0 ? 'cheer' : 'stand', col: cols[i], key: 'rn' + i, walk: d < .6 ? t * 16 + i : null, phase: i * .3 });
      const nf = { font: 'serif', w: 700, size: 17 }, nw = measure(n, nf) + 20;
      const ty = py - 112 - i * 34; X.fillStyle = '#FFFFFF'; X.fillRect(px - nw / 2, ty, nw, 30); text(n, px, ty + 22, { ...nf, col: '#111111', align: 'center' });
      if (t > cross[i] && t < cross[i] + .3) light(x, GROUND - 120, 300, '#FFF1C0', 1 - (t - cross[i]) / .3);
    });
  }
  function whaleGirl(t, x) {
    const b = bar(69), px = x - 300, py = GROUND - 660, pw = 520, ph = 560;    // a fan poster, taped up by the road
    for (const dx of [pw * .2, pw * .8]) ink([[px + dx, py + ph], [px + dx, GROUND + 14]], 8, '#3A2618', 'wgp' + dx, { taper: false });
    const q = backOut(seg(t, b - .1, b + .2)); X.save(); X.translate(px + pw / 2, py + ph / 2); X.rotate(-.03); X.scale(q, q); X.translate(-(px + pw / 2), -(py + ph / 2));
    X.fillStyle = '#FFFFFF'; X.fillRect(px, py, pw, ph); X.strokeStyle = '#3A2618'; X.lineWidth = 2; X.strokeRect(px, py, pw, ph);
    X.fillStyle = 'rgba(240,230,190,.85)'; X.fillRect(px + pw / 2 - 50, py - 14, 100, 28);
    const cx = px + pw / 2, hop = Math.abs(Math.sin(Math.PI * seg(t, bar(69, .94), bar(69, 1.45)))) * 10 + Math.abs(Math.sin(Math.PI * seg(t, bar(69, 1.96), bar(69, 2.49)))) * 10;
    drawArt('whaleGirl', X, cx, py + ph - 70 - hop, 480);                       // 我是吃白饭的大肥鱼！ the fans' own picture
    text(S.whale, cx, py + ph - 30, { font: 'cn', w: 900, size: 30, col: '#1A2A6A', align: 'center' }); text(S.whaleL, cx, py + ph - 6, { font: 'cn', w: 700, size: 17, col: '#3A4A7A', align: 'center' });
    X.restore();
    // the other houses' girls, small, on stickers beside her: Claude, GPT, Gemini
    ['claudeGirl', 'gptGirl', 'geminiGirl'].forEach((nm, i) => { const sx0 = px + pw + 80 + i * 112, sy0 = GROUND - 430 + (i % 2) * 60, qq = backOut(seg(t, bar(69, 1.45) + i * .18, bar(69, 1.7) + i * .18));
      if (qq <= 0) return; X.save(); X.translate(sx0, sy0); X.scale(qq, qq); X.rotate((i - 1) * .12);
      X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.roundRect(-46, -66, 98, 140, 8); X.fill(); X.fillStyle = '#FFFFFF'; X.beginPath(); X.roundRect(-50, -70, 100, 140, 8); X.fill();
      drawArt(nm, X, 0, 46, 108); text(S.girls[i], 0, 64, { font: 'serif', w: 700, size: 15, col: '#3A2A20', align: 'center' }); X.restore(); });
  }

  // ---------- 2026.09: the newest, rising on their stands. GPT-6 Astra and Claude Opus 5.5 lead; three more beside them ----------
  function stand(t, t0, px, w, h, key, bg, edge, draw) {
    shape(rect(px - w / 2 - 30, GROUND - 36, w + 60, 50), 'ped' + key, { fill: '#3A3440', ink: '#05040A', lw: 2, sharp: true });
    if (t < t0 - .08) return;
    const q = easeOut(seg(t, t0 - .08, t0 + .3)), hh = h * q, top = GROUND - 36 - hh;
    X.save(); X.beginPath(); X.rect(px - w / 2, top, w, hh); X.clip(); X.fillStyle = bg; X.fillRect(px - w / 2, GROUND - 36 - h, w, h); draw(GROUND - 36 - h); X.restore();
    X.strokeStyle = edge; X.lineWidth = 3; X.strokeRect(px - w / 2, top, w, hh);
    light(px, top + 50, w * 1.2, edge, .45 + 1.1 * Math.exp(-Math.max(0, t - t0) * 5));
  }
  function releases(t, x) {
    const b = bar(70);
    text(S.newest, x + 20, GROUND - 640, { font: 'cn', w: 900, size: 36, col: '#FFF1D0', align: 'center', glow: .5, alpha: seg(t, b, b + .3) });
    // the three beside: smaller, on the hits after the leads
    S.side.forEach(([name, date, lg], i) => {
      const px = x + [-560, 560, 760][i], t0 = bar(70, [1.48, 1.68, 2.23][i]), bg = ['#141826', '#EEF2FF', '#0E0E10'][i], fg = ['#FFFFFF', '#1A2A6A', '#FFFFFF'][i];
      stand(t, t0, px, 160, 270, 's' + i, bg, ['#8E75FF', '#4D6BFE', '#A0A0A8'][i], top => {
        drawLogo(lg, X, px, top + 90, 76, lg === 'grok' ? '#FFFFFF' : null);
        text(name, px, top + 190, { font: 'serif', w: 700, size: name.length > 14 ? 15 : 19, col: fg, align: 'center' });
        text('2026.' + date, px, top + 222, { font: 'mono', w: 500, size: 16, col: i === 1 ? '#4D6BFE' : '#B8B8C8', align: 'center' });
      });
    });
    // the two leads
    stand(t, b, x - 200, 260, 440, 'g6', '#0B1030', '#8FA0FF', top => {
      for (let k = 0; k < 40; k++) { X.fillStyle = rgba('#FFFFFF', .3 + .6 * hash(k + 3)); X.beginPath(); X.arc(x - 320 + hash(k) * 240, top + 10 + hash(k * 2.7) * 420, .8 + 1.6 * hash(k * 5.1), 0, TAU); X.fill(); }
      drawOpenAI(X, x - 200, top + 136, 120, '#FFFFFF');
      text(S.g6, x - 200, top + 300, { font: 'serif', w: 700, size: 36, col: '#FFFFFF', align: 'center' }); text(S.g6d, x - 200, top + 342, { font: 'mono', w: 500, size: 22, col: '#B8C4FF', align: 'center' });
    });
    stand(t, bar(70, .95), x + 240, 260, 440, 'o55', '#F4E6D4', '#D97757', top => {
      drawLogo('claude', X, x + 240, top + 136, 130);
      text(S.o55, x + 240, top + 300, { font: 'serif', w: 700, size: 30, col: '#3A1A08', align: 'center' }); text(S.o55d, x + 240, top + 342, { font: 'mono', w: 500, size: 22, col: '#8A4A2A', align: 'center' });
    });
  }

  // ================= bar 71: the panorama =================
  const PX = y => kf(y, [[1948, 120], [2013, 330], [2017, 470], [2020, 600], [2022, 720], [2022.9, 800], [2024, 1220], [2025, 1470], [2026, 1690], [2026.8, 1800]], x => x);
  const PY = x => 640 + 28 * Math.sin(x * .006) + 16 * Math.sin(x * .013 + 1);
  const STA = [[1948.5, 0], [1950.8, 0], [1966, 0], [2013.5, 0], [2016.2, 0], [2017.45, 2, 'Transformer'], [2018.45, 0], [2018.8, 0], [2019.1, 0], [2020.05, 0], [2020.4, 2, 'GPT-3'], [2021.45, 0], [2022.05, 0], [2022.2, 0],
    [2022.91, 3, 'ChatGPT'], [2022.95, 0], [2023.1, 0], [2023.15, 0], [2023.2, 1], [2023.3, 0], [2023.88, 0], [2023.93, 0], [2024.12, 0], [2024.15, 0], [2024.2, 0], [2024.37, 0], [2024.5, 0], [2024.55, 0], [2024.6, 0],
    [2024.7, 2, 'o1'], [2024.85, 0], [2025.05, 2, 'DeepSeek-R1'], [2025.12, 0], [2025.2, 0], [2025.55, 0], [2025.75, 0], [2026.02, 0], [2026.08, 0], [2026.12, 0], [2026.14, 0], [2026.2, 0], [2026.3, 0], [2026.68, 0], [2026.73, 0]];
  STA.forEach(s => s[2] && T_(s[2]));
  const SEALS = [[2018.45, 'oa'], [2018.8, 'google'], [2021.45, 'copilot'], [2022.91, 'oa'], [2023.1, 'bing'], [2023.15, 'meta'], [2023.2, 'claude'], [2023.21, 'chatglm'], [2023.22, 'wenxin'], [2023.28, 'qwen'], [2023.35, 'spark'],
    [2023.63, 'doubaoP'], [2023.69, 'hunyuan'], [2023.77, 'kimi'], [2023.84, 'grok'], [2023.91, 'deepseek'], [2023.93, 'gemini'], [2023.95, 'mistral'], [2024.15, 'sora'], [2024.3, 'cursor'], [2024.45, 'kling'], [2024.46, 'apple'],
    [2024.66, 'hailuo'], [2025.12, 'claudecode'], [2025.2, 'manus'], [2026.02, 'openclaw'], [2026.12, 'bytedance']];
  function panorama(t) {
    screen();
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6F8EC0'); g.addColorStop(.55, '#E8C8B0'); g.addColorStop(1, '#C8B098'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    light(1700, 160, 900, '#FFE2B0', .9);
    hills(-100, W + 100, 520, 60, '#B8A8B8', 11); hills(-100, W + 100, 700, 50, '#A89A98', 12); hills(-100, W + 100, 880, 40, '#988A82', 13);
    const z = lerp(1.12, 1, easeOut(seg(t, B71 - .3, bar(71, 2)))); X.save(); X.translate(W / 2, 600); X.scale(z, z); X.translate(-W / 2, -600);
    const lineK = easeOut(seg(t, B71 - .2, bar(71, .9))), pts = []; for (let x = 60; x <= 60 + (1800 - 60) * lineK; x += 12) pts.push([x, PY(x)]);
    if (pts.length > 1) { X.save(); X.globalCompositeOperation = 'lighter'; X.strokeStyle = rgba('#FFC860', .35); X.lineWidth = 18; X.lineCap = 'round'; X.beginPath(); pts.forEach(([x, y], i) => (i ? X.lineTo : X.moveTo).call(X, x, y)); X.stroke(); X.restore();
      ink(pts, 5, '#F2B655', 'pline', { taper: false, emit: '#F2B655' }); }
    [1950, 1966, 2013, 2017, 2020, 2022, 2023, 2024, 2025, 2026].forEach(y => { const x = PX(y); text(String(y), x, PY(x) + 52, { font: 'mono', w: 500, size: 18, col: '#4A3A40', align: 'center', alpha: seg(t, B71, bar(71, .5)) }); });
    STA.forEach(([y, k, name], i) => {                                            // the stations light in order, the breakthroughs biggest
      const x = PX(y), py = PY(x), t0 = bar(71, .18) + i / STA.length * 2.2 * BEAT, q = seg(t, t0, t0 + .15); if (q <= 0) return;
      const r = [6, 9, 15, 22][k]; light(x, py, r * 6, '#FFD890', (.6 + .4 * k / 3) * q + (t < t0 + .3 ? .6 * (1 - (t - t0) / .3) : 0));
      X.fillStyle = '#FFF6DC'; X.beginPath(); X.arc(x, py, r * q, 0, TAU); X.fill(); X.strokeStyle = '#B07A20'; X.lineWidth = 2; X.stroke();
      if (name) text(name, x, py - r - (name === 'DeepSeek-R1' ? 50 : 18), { font: 'serif', w: 700, size: k === 3 ? 30 : 22, col: '#3A2410', align: 'center', alpha: q });
    });
    const sa = bar(71, 2.48);                                                      // all the seals at once
    if (t > sa - .05) SEALS.forEach(([y, lg], i) => {
      const x = PX(y), tier = i % 4, dy = [-120, 110, -200, 190][tier], sx = x, sy = PY(x) + dy, q = backOut(seg(t, sa + (i % 5) * .02, sa + .25 + (i % 5) * .02)), r = 30;
      ink([[x, PY(x) + (dy < 0 ? -8 : 8)], [sx, sy + (dy < 0 ? r : -r)]], 1.5, rgba('#8A6A30', .6), 'sst' + i, { taper: false, wob: 0 });
      X.save(); X.translate(sx, sy); X.scale(q, q); X.fillStyle = 'rgba(20,16,28,.85)'; X.beginPath(); X.arc(0, 0, r, 0, TAU); X.fill(); X.strokeStyle = P.gold; X.lineWidth = 2; X.stroke(); X.restore();
      if (q > .6) { if (lg === 'oa') drawOpenAI(X, sx, sy, 32, P.gold); else if (lg === 'doubaoP') drawPhoto('doubao', X, sx, sy, 44); else drawLogo(LOGOS[lg + '_m'] ? lg + '_m' : lg, X, sx, sy, 36, P.gold); }
      if (t < sa + .3) light(sx, sy, 90, P.gold, 1 - (t - sa) / .3);
    });
    X.restore();
    text(S.pano, W / 2, 150, { font: 'serif', w: 700, size: 56, col: '#3A2410', align: 'center', alpha: seg(t, B71, bar(71, .6)), track: 10 });
  }
  function pano(t) {
    // up from the road: a crane into the morning, then the whole line from above; down again to the end of the road
    const a = seg(t, B71 - .25, B71 + .1) * (1 - seg(t, bar(71, 3.4), B72));
    if (a < 1) dawnRoad(t, { crane: craneAt(t), hud: false, post: false });
    overlay(() => panorama(t), a);
    hud(t, { date: t > B71 && t < B72 ? '1948 — 2026' : dateAt(t), chapter: chapterAt(t), year: yearAt(t) });
    post(t, { bloom: 1.1, paper: .22 });
  }

  // one continuous crane: up into the panorama, held there, and eased back down to the road (no jump, no jolt)
  const craneAt = t => -900 * easeIO(seg(t, bar(70, 3.3), B71)) * (1 - easeIO(seg(t, bar(71, 3.4), bar(72, 1.3))));

  // ================= bars 72–74: the end of the road =================
  function roadEnd(t) {
    // past the end of the thread: the paper is still blank
    const x0 = XEND; X.save(); const g = X.createLinearGradient(x0 - 20, 0, x0 + 420, 0); g.addColorStop(0, rgba('#F3EBDD', 0)); g.addColorStop(.6, rgba('#F3EBDD', .92)); g.addColorStop(1, rgba('#F3EBDD', 1)); X.fillStyle = g; X.fillRect(x0 - 40, -800, 3000, 2600); X.restore();
    light(x0, GROUND + 54, 80, '#FFD890', .9); X.fillStyle = '#FFE6A8'; X.beginPath(); X.arc(x0, GROUND + 54, 6, 0, TAU); X.fill();
    if (t > bar(73, .02)) { const q = backOut(seg(t, bar(73, .02), bar(73, .3))); X.save(); X.translate(x0 - 70, GROUND + 30); X.scale(q, q); X.translate(-(x0 - 70), -(GROUND + 30)); stone(x0 - 70, S.y2026); X.restore();
      if (t < bar(73, .02) + .4) for (let k = 0; k < 8; k++) { const lt = (t - bar(73, .02)) / .4, an = Math.PI + hash(k) * Math.PI; X.fillStyle = rgba('#C8B8A0', 1 - lt); X.beginPath(); X.arc(x0 - 70 + Math.cos(an) * 80 * lt, GROUND + 40 + Math.sin(an) * 30 * lt, 4, 0, TAU); X.fill(); } }
    if (t > bar(73, 1.05)) {                                                      // the sign, written in light on the blank page
      const sx = x0 + 420, sy = GROUND - 420, q = seg(t, bar(73, 1.05), bar(73, 1.6));
      X.save(); X.strokeStyle = rgba('#E8A040', .9 * q); X.lineWidth = 4; X.lineCap = 'round';
      X.beginPath(); X.moveTo(sx, GROUND + 14); X.lineTo(sx, GROUND + 14 - 240 * q); X.stroke();
      X.fillStyle = rgba('#1E1828', .88 * q); X.beginPath(); X.roundRect(sx - 270, sy - 110, 540 * q, 280, 20); X.fill(); X.stroke(); X.restore();
      lightType(S.next1, sx, sy - 6, t, bar(73, 1.05), { font: 'en', w: 900, size: 90, track: 8, from: [x0, GROUND + 54], land: .7 });
      lightType(S.next2, sx, sy + 92, t, bar(73, 1.52), { font: 'cn', w: 900, size: 60, track: 6, from: [x0, GROUND + 54], land: .7 });
    }
  }
  function outro(t) {
    dawnRoad(t, { post: false, crane: craneAt(t) });
    const dark = easeIO(seg(t, bar(74) - .2, END - .25)); screen();
    if (dark > 0) { X.fillStyle = rgba('#05040A', dark); X.fillRect(0, 0, W, H); }
    const ca = seg(t, bar(73, 2), bar(73, 2.6)) * (1 - seg(t, END - .45, END - .05));
    text(S.credit, W - 96, H - 92, { font: 'cn', w: 700, size: 24, col: dark > .5 ? '#E9DFCC' : '#3A2A20', align: 'right', alpha: ca, track: 4 });
    text(S.tm, W - 96, H - 58, { font: 'cn', w: 500, size: 16, col: dark > .5 ? '#BDB2A0' : '#5A4A40', align: 'right', alpha: ca, track: 2 });
    post(t, { bloom: 1, paper: .22 });
  }

  const prevMB = MBLUR;
  MBLUR = t => t < B52 ? prevMB(t) : (t > bar(52, .6) && t < bar(52, .95) + .3) ? 4 : (t > bar(52, 3.1) && t < B53 + .1) ? 4 : (t > EXIT - .2 && t < EXIT + .3) ? 4
    : WH.some(n => t > bar(n) - .3 && t < bar(n) + .1) ? 6 : (t > bar(70, 3.3) && t < B71 + .1) || (t > bar(71, 3.4) && t < bar(72, 1.4)) ? 4 : 1;
  scenes([[B52, o1], [B56, dawnRoad], [B57, r1], [B60, dawnRoad], [bar(70, 3.3), pano], [B72, outro]]);
})();
