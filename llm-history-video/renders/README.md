# 渲染成片

| 文件 | 内容 | 帧率 |
|---|---|---|
| `0000-0058_ch1_to_chatgpt_60fps.mp4` | 0:00–0:58.6：开场标题 → 前世 → Transformer（光网、论文首页、注意力科普）→ GPT-1/2 → Scaling Laws → GPT-3 → OpenAI API → 黄昏山谷 → ChatGPT | 60 |
| `0000-0058_ch1_to_chatgpt_30fps.mp4` | 同上，从 60 帧版逐帧抽出 | 30 |

- 上传 B 站 / YouTube 用 60 帧版（支持 1080P60）；不支持 60 帧的平台用 30 帧版。
- 运动模糊快门固定为 30 帧下的 180°，平台把 60 帧压成 30 帧后和 30 帧版观感一致。
- GitHub 单文件上限 100MB，仓库的 Git LFS 额度已用完，所以成片以普通文件提交：60 帧约 12 Mbps，30 帧约 8 Mbps（即 YouTube 推荐的 1080p 码率）。
- 重新渲染：`node render.mjs --frames --range=0:58.6 --workers=4`，再用 ffmpeg 合成（见 `render.mjs` 顶部说明）。
