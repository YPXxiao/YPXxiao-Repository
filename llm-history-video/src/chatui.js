// chatui.js: the ChatGPT web page as it looked at launch (Nov–Dec 2022, light mode), drawn on its own 1600×1000 canvas
// so it stays crisp when the camera dollies in. A period recreation for the film, not a working UI.
//   chatUI(state) → canvas. state: { mode: 'welcome'|'chat', input, caret (bool), q, answer, waiting (bool), fresh (0..1
//   glow on the newest tokens), regen (0..1), t }
const UI_W = 1600, UI_H = 1000, UI_SANS = '"Inter", "Noto Sans SC", sans-serif';
let UIC = null, UX = null;
function uiFont(w, px) { UX.font = `${w} ${px}px ${UI_SANS}`; UX.letterSpacing = '0px'; }
function uiRR(x, y, w, h, r) { UX.beginPath(); UX.roundRect(x, y, w, h, r); }
// wrap by characters (works for Chinese and English alike); returns lines
function uiWrap(str, maxW) {
  const out = []; let line = '';
  // Latin text wraps at spaces; anything else (Chinese) wraps between characters
  const units = /[\u4e00-\u9fff]/.test(str) ? [...str] : str.split(/(?<= )/);
  for (const u of units) { if (UX.measureText(line + u).width > maxW && line) { out.push(line.trimEnd()); line = u.trimStart(); } else line += u; }
  if (line) out.push(line); return out;
}
function uiIcon(kind, x, y, s = 1, col = '#202123') {
  UX.save(); UX.translate(x, y); UX.scale(s, s); UX.strokeStyle = col; UX.lineWidth = 1.6; UX.lineCap = 'round'; UX.lineJoin = 'round'; UX.beginPath();
  if (kind === 'sun') { UX.arc(0, 0, 5, 0, TAU); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; UX.moveTo(Math.cos(a) * 8, Math.sin(a) * 8); UX.lineTo(Math.cos(a) * 11, Math.sin(a) * 11); } }
  if (kind === 'bolt') { UX.moveTo(2, -11); UX.lineTo(-6, 2); UX.lineTo(1, 2); UX.lineTo(-2, 11); UX.lineTo(6, -2); UX.lineTo(-1, -2); UX.closePath(); }
  if (kind === 'warn') { UX.moveTo(0, -10); UX.lineTo(10, 8); UX.lineTo(-10, 8); UX.closePath(); UX.moveTo(0, -3); UX.lineTo(0, 2); UX.moveTo(0, 5); UX.lineTo(0, 5.5); }
  if (kind === 'plus') { UX.moveTo(-6, 0); UX.lineTo(6, 0); UX.moveTo(0, -6); UX.lineTo(0, 6); }
  if (kind === 'trash') { UX.rect(-5, -4, 10, 11); UX.moveTo(-7, -4); UX.lineTo(7, -4); UX.moveTo(-2, -7); UX.lineTo(2, -7); }
  if (kind === 'moon') { UX.arc(0, 0, 7, -2.2, 2.2); UX.arc(3, 0, 5.5, 1.8, -1.8, true); }
  if (kind === 'chat') { UX.roundRect(-8, -7, 16, 11, 3); UX.moveTo(-3, 4); UX.lineTo(-6, 8); UX.lineTo(-6, 4); }
  if (kind === 'out') { UX.moveTo(-3, -8); UX.lineTo(-8, -8); UX.lineTo(-8, 8); UX.lineTo(-3, 8); UX.moveTo(-2, 0); UX.lineTo(8, 0); UX.moveTo(5, -3); UX.lineTo(8, 0); UX.lineTo(5, 3); }
  if (kind === 'link') { UX.moveTo(-4, -7); UX.lineTo(-8, -7); UX.lineTo(-8, 7); UX.lineTo(6, 7); UX.lineTo(6, 3); UX.moveTo(0, -8); UX.lineTo(8, -8); UX.lineTo(8, 0); UX.moveTo(8, -8); UX.lineTo(-1, 1); }
  if (kind === 'send') { UX.moveTo(-8, -7); UX.lineTo(9, 0); UX.lineTo(-8, 7); UX.lineTo(-5, 0); UX.closePath(); }
  if (kind === 'up') { UX.moveTo(-6, 1); UX.lineTo(-6, 8); UX.lineTo(-9, 8); UX.lineTo(-9, 1); UX.closePath(); UX.moveTo(-6, 2); UX.lineTo(-2, -8); UX.lineTo(2, -6); UX.lineTo(1, -1); UX.lineTo(7, -1); UX.lineTo(5, 8); UX.lineTo(-6, 8); }
  if (kind === 'regen') { UX.arc(0, 0, 7, -.4, 4.4); UX.moveTo(5, -9); UX.lineTo(7, -4); UX.lineTo(2, -3); }
  UX.stroke(); UX.restore();
}
// the assistant's avatar: the green tile with the OpenAI mark
function uiBot(x, y) {
  UX.fillStyle = '#10A37F'; uiRR(x, y, 30, 30, 2); UX.fill();
  drawOpenAI(UX, x + 15, y + 15, 21, '#FFFFFF');
}
function uiUser(x, y) {                                        // the user is Clawd: a terracotta tile with two slit eyes
  UX.fillStyle = '#D97757'; uiRR(x, y, 30, 30, 2); UX.fill(); UX.fillStyle = '#2B2233'; UX.fillRect(x + 8, y + 9, 3.5, 8); UX.fillRect(x + 18.5, y + 9, 3.5, 8);
}
const UI_TXT = {
  ex: ['"Explain quantum computing in simple terms" →', '"Got any creative ideas for a 10 year old’s birthday?" →', '"How do I make an HTTP request in Javascript?" →'],
  cap: ['Remembers what user said earlier in the conversation', 'Allows user to provide follow-up corrections', 'Trained to decline inappropriate requests'],
  lim: ['May occasionally generate incorrect information', 'May occasionally produce harmful instructions or biased content', 'Limited knowledge of world and events after 2021'],
};
function chatUI(st) {
  if (!UIC) { UIC = mk(UI_W, UI_H); UX = UIC.getContext('2d'); }
  UX.setTransform(1, 0, 0, 1, 0, 0); UX.globalAlpha = 1; UX.textBaseline = 'alphabetic'; UX.textAlign = 'left';
  // sidebar
  UX.fillStyle = '#202123'; UX.fillRect(0, 0, 260, UI_H);
  UX.strokeStyle = 'rgba(255,255,255,.2)'; UX.lineWidth = 1; uiRR(12.5, 12.5, 235, 46, 6); UX.stroke();
  uiIcon('plus', 34, 36, 1, '#FFFFFF'); uiFont(400, 14); UX.fillStyle = '#FFFFFF'; UX.fillText('New chat', 54, 41);
  if (st.mode === 'chat') { UX.fillStyle = '#343541'; uiRR(12, 70, 236, 42, 6); UX.fill(); uiIcon('chat', 34, 92, 1, '#ECECF1'); UX.fillStyle = '#ECECF1'; UX.fillText(st.title || 'New chat', 54, 96); }
  UX.fillStyle = 'rgba(255,255,255,.2)'; UX.fillRect(0, 760, 260, 1);
  [['trash', 'Clear conversations'], ['moon', 'Dark mode'], ['link', 'OpenAI Discord'], ['link', 'Updates & FAQ'], ['out', 'Log out']].forEach(([ic, s], i) => {
    const y = 790 + i * 44; uiIcon(ic, 34, y, 1, '#FFFFFF'); uiFont(400, 14); UX.fillStyle = '#FFFFFF'; UX.fillText(s, 54, y + 5);
  });
  // main
  UX.fillStyle = '#FFFFFF'; UX.fillRect(260, 0, UI_W - 260, UI_H);
  const cx = 930;
  if (st.mode === 'welcome') {
    uiFont(600, 36); UX.fillStyle = '#202123'; UX.textAlign = 'center'; UX.fillText('ChatGPT', cx, 230);
    [['sun', 'Examples', UI_TXT.ex], ['bolt', 'Capabilities', UI_TXT.cap], ['warn', 'Limitations', UI_TXT.lim]].forEach(([ic, h, items], c) => {
      const x = cx + (c - 1) * 320; uiIcon(ic, x, 310, 1.1); uiFont(400, 18); UX.fillStyle = '#202123'; UX.textAlign = 'center'; UX.fillText(h, x, 352);
      items.forEach((s, i) => {
        const y = 376 + i * 82; UX.fillStyle = '#F7F7F8'; uiRR(x - 150, y, 300, 70, 6); UX.fill();
        uiFont(400, 14); UX.fillStyle = '#343541'; const L = uiWrap(s, 270); L.forEach((l, j) => UX.fillText(l, x, y + 35 - (L.length - 1) * 9 + j * 19));
      });
    });
    UX.textAlign = 'left';
  } else {
    // the user's row
    UX.fillStyle = '#FFFFFF'; UX.fillRect(260, 0, UI_W - 260, 100);
    UX.fillStyle = 'rgba(0,0,0,.08)'; UX.fillRect(260, 100, UI_W - 260, 1);
    uiUser(cx - 384, 34); uiFont(400, 17); UX.fillStyle = '#343541'; UX.fillText(st.q || '', cx - 334, 56);
    // the assistant's row
    const ans = st.answer || '', lines = (uiFont(400, 17), uiWrap(ans, 700)), rowH = Math.max(110, 64 + lines.length * 30);
    UX.fillStyle = '#F7F7F8'; UX.fillRect(260, 101, UI_W - 260, rowH); UX.fillStyle = 'rgba(0,0,0,.08)'; UX.fillRect(260, 101 + rowH, UI_W - 260, 1);
    uiBot(cx - 384, 128);
    uiFont(400, 17); UX.fillStyle = '#374151';
    lines.forEach((l, i) => UX.fillText(l, cx - 334, 150 + i * 30));
    const last = lines.length ? lines[lines.length - 1] : '', lx = cx - 334 + UX.measureText(last).width + 2, ly = 150 + Math.max(0, lines.length - 1) * 30;
    if ((st.waiting || st.streaming) && st.caret) { UX.fillStyle = '#374151'; UX.fillRect(lines.length ? lx : cx - 334, ly - 16, 9, 20); }
    if (!st.streaming && !st.waiting && ans) { uiIcon('up', cx + 360, 146, 1, '#ACACBE'); UX.save(); UX.translate(cx + 392, 146); UX.scale(1, -1); uiIcon('up', 0, 0, 1, '#ACACBE'); UX.restore(); }
    if (st.regen > 0) {                                        // "Regenerate response", above the input
      UX.globalAlpha = st.regen; UX.fillStyle = '#FFFFFF'; UX.strokeStyle = 'rgba(0,0,0,.15)'; uiRR(cx - 92, 830, 184, 38, 6); UX.fill(); UX.stroke();
      uiIcon('regen', cx - 66, 849, .9, '#40414F'); uiFont(400, 14); UX.fillStyle = '#40414F'; UX.fillText('Regenerate response', cx - 50, 854); UX.globalAlpha = 1;
    }
  }
  // the input, and the footer
  UX.save(); UX.shadowColor = 'rgba(0,0,0,.12)'; UX.shadowBlur = 14; UX.fillStyle = '#FFFFFF'; uiRR(cx - 384, 888, 768, 52, 8); UX.fill(); UX.restore();
  UX.strokeStyle = 'rgba(0,0,0,.12)'; UX.lineWidth = 1; uiRR(cx - 384.5, 888.5, 768, 52, 8); UX.stroke();
  uiFont(400, 17); UX.fillStyle = '#343541'; UX.fillText(st.input || '', cx - 366, 921);
  if (st.mode === 'welcome' && st.caret) { const w = UX.measureText(st.input || '').width; UX.fillStyle = '#343541'; UX.fillRect(cx - 365 + w, 903, 1.6, 22); }
  uiIcon('send', cx + 352, 914, .9, (st.input || '').length ? '#40414F' : '#C5C5D2');
  uiFont(400, 12); UX.fillStyle = '#8E8EA0'; UX.textAlign = 'center';
  UX.fillText('Free Research Preview. Our goal is to make AI systems more natural and safe to interact with. Your feedback will help us improve.', cx, 970);
  UX.textAlign = 'left';
  return UIC;
}
[...UI_TXT.ex, ...UI_TXT.cap, ...UI_TXT.lim, 'Clear conversations', 'Dark mode', 'OpenAI Discord', 'Updates & FAQ', 'Log out', 'Free Research Preview. Our goal is to make AI systems more natural and safe to interact with. Your feedback will help us improve.'].forEach(T_);

// The OpenAI mark as a vector path (24×24 units), drawn from the shape's standard SVG outline.
const OPENAI_PATH = 'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z';
let OPENAI_P2D = null;
// drawOpenAI(ctx, cx, cy, size, col): the mark centred on (cx, cy), `size` px across
function drawOpenAI(ctx, cx, cy, size, col = '#FFFFFF') {
  if (!OPENAI_P2D) OPENAI_P2D = new Path2D(OPENAI_PATH);
  ctx.save(); ctx.translate(cx - size / 2, cy - size / 2); ctx.scale(size / 24, size / 24); ctx.fillStyle = col; ctx.fill(OPENAI_P2D); ctx.restore();
}
