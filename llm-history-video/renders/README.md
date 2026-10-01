# 渲染成片

| 文件 | 内容 |
|---|---|
| `0000-0212_60fps.mp4` | 0:00–2:12.4，60 帧：开场标题 → 前世 → Transformer → GPT-1/2 → Scaling Laws → GPT-3 → OpenAI API → 黄昏山谷 → ChatGPT → 1 亿用户（地球）→ 全世界都在问 → Code Red → 新必应（含 Sydney 彩蛋）→ 第三章 · 百模大战 → 第四章 · 感官（含 2024 新面孔：可灵、Apple Intelligence、海螺；9.11 与 strawberry 黑板） |
| `0212-0310_60fps.mp4` | 2:12.4–3:09.7，60 帧：o1 → Computer Use · MCP → DeepSeek-R1 → 2025 智能体（Claude Code、Manus 与吉卜力、IMO 金牌、群星）→ 2026（OpenClaw、Claude Cowork、Seedance 2.0、红包大战、AI 画图、鲸鱼娘、2026.09 最新：GPT-6 Astra · Claude Opus 5.5 · Gemini 3.8 Flash · DeepSeek V4.1-Flash · Grok 4.7）→ 全景回顾 → 路的尽头：下一站？ |

两段首尾相接，合起来就是完整的 3:09.7。全片右下角署名 Made By 颜家之星YanStar。

- 运动模糊快门固定为 30 帧下的 180°，平台把 60 帧压成 30 帧后观感与 30 帧样片一致。
- GitHub 单文件上限 100MB，所以仓库里是压过的版本（前段约 5.4 Mbps，后段约 7 Mbps）。高码率完整母版通过 claude.ai 私有页面分段中转下载。
- 重新渲染：`node render.mjs --frames --range=0:189.7 --workers=4`，再用 ffmpeg 合成（见 `render.mjs` 顶部说明）。
