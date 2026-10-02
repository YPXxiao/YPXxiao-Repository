# 渲染成片（英文版）

英文版（`claude/llm-history-video-en` 分支）：画面里所有能换成英文的文字都换成了英文，译文在 `data/en.js`；其余与 B 站版相同。

| 文件 | 内容 |
|---|---|
| `0000-0212_60fps.mp4` | 0:00–2:12.4，60 帧：开场标题 → 前世 → Transformer → GPT-1/2 → Scaling Laws → GPT-3 → OpenAI API → 黄昏山谷 → ChatGPT → 1 亿用户（地球）→ 全世界都在问 → Code Red → 新必应（含 Sydney 彩蛋）→ 第三章 · 百模大战 → 第四章 · 感官（含 2024 新面孔：可灵、Apple Intelligence、海螺；9.11 与 strawberry 黑板） |
| `0212-0310_60fps.mp4` | 2:12.4–3:09.7，60 帧：o1 → Computer Use · MCP → DeepSeek-R1 → 2025 智能体（Claude Code、Manus 与吉卜力、IMO 金牌、群星）→ 2026（OpenClaw、Claude Cowork、Seedance 2.0、红包大战、AI 画图、鲸鱼娘、2026.09 最新：GPT-6 Astra · Claude Opus 5.5 · Gemini 3.8 Flash · DeepSeek V4.1-Flash · Grok 4.7）→ 全景回顾 → 路的尽头：下一站？ |

两段首尾相接，合起来就是完整的 3:09.7。全片右下角署名 Made By 颜家之星YanStar。

- 这是 30 帧观感优化版（`claude/llm-history-video-30fps` 分支），按 `--look=30` 以 60 帧渲染：道路匀速以正常速度的 50% 前进，不再自己突进；换站的甩镜（卡在小节线上）顺带补足这一小节少走的距离，开场与 GPT-3 例子板两段平缓地呼吸以保持站距；字不再重影，过渡前出现的字幕都提前到能读完；每一帧都带 30 帧下 180° 的运动模糊，手绘抖动 10 次/秒、颗粒与震动 15 次/秒。
- 偶数帧与 30 帧版逐像素一致：B 站等平台把 60 帧压成 30 帧时，看到的就是 30 帧优化版；开 60 帧的观众看到同样的画面，更顺滑。
- GitHub 单文件上限 100MB，所以仓库里是压过的版本（前段约 5.4 Mbps，后段约 7 Mbps）。高码率完整母版通过 claude.ai 私有页面分段中转下载。
- 重新渲染：`node render.mjs --frames --fps=60 --look=30 --frames-dir=out/frames60 --workers=4`（只要 30 帧就用 `--fps=30`），再用 ffmpeg 合成（见 `render.mjs` 顶部说明）。
