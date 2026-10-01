# 渲染成片

| 文件 | 内容 |
|---|---|
| `0000-0212_60fps.mp4` | 0:00–2:12.4，60 帧：开场标题 → 前世 → Transformer → GPT-1/2 → Scaling Laws → GPT-3 → OpenAI API → 黄昏山谷 → ChatGPT → 1 亿用户（地球）→ 全世界都在问 → Code Red → 新必应（含 Sydney 彩蛋）→ 第三章 · 百模大战（LLaMA、GPT-4、百模灯笼、OpenAI 风波、新面孔）→ 第四章 · 感官（Gemini 1.5、Sora、Claude 3、GPT-4o、Cursor、Llama 3.1、9.11 与 strawberry 黑板） |

- 运动模糊快门固定为 30 帧下的 180°，平台把 60 帧压成 30 帧后观感与 30 帧样片一致。
- GitHub 单文件上限 100MB，所以仓库里是压过的版本（约 5.4 Mbps）。无损级母版（CRF 16）通过 claude.ai 私有页面分段中转下载。
- 重新渲染：`node render.mjs --frames --range=0:132.45 --workers=4`，再用 ffmpeg 合成（见 `render.mjs` 顶部说明）。
