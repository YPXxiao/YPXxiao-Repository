# 隐形水印（频道统一）

> 这是私有仓库 `YPXxiao/clawtest` 里 `watermark/` 的副本，**不带密钥**（这个仓库是公开的）。文中提到的 `zhengzhao2016` 也在那个仓库里。要加水印时，把那里的 `watermark/key.json` 拷到这里的 `watermark/`（`.gitignore` 已经挡住它，不会提交），或者设环境变量 `WM_KEY`。

**从 2026-11-27 起，每一部新片的成片都要加这个水印**（用户：“把这个推送到别的仓库，告诉他们新片子也要像这样加水印”）。第一部是 `zhengzhao2016` v7，测试结果在 `zhengzhao2016/README.md` 的“隐形水印”一节。

## 为什么、能防什么

用户 2026-11-27：“总是有人拿我视频去喂ai 然后换个棋谱复刻，然后反过来举报我抄袭”。

- 能做到：画面里藏一层只有程序读得出的密钥图案，记着**片名和版本**。人眼看不出来：亮度最多差 1.5 级，比片子自己的颗粒还弱。经过平台转码、缩小、镜像、截一小段，照样读得出。它证明“这段画面出自我们的渲染”，管用的场景是直接搬运、剪辑二传、拿画面当素材。
- 做不到：
  - 换棋谱重做的片子，画面是别人自己渲的，不会带水印。这种情况要靠发布时间、工程文件（git 提交记录）、第三方时间戳。
  - “只给 AI 看、人看不见”的字也做不到可靠：压缩会先抹掉，AI 读得出的人也看得见，模型还会忽略内容里夹带的指令。
- 已知的弱点：
  - 裁掉边再拉伸回原尺寸，会读不出来（格子对不上；要加位置搜索，还没做）。
  - 纯黑、纯白的画面不带水印，亮的、中间调的画面才有。

## 做法

- 画面按片子自己的像素切成 32×32 的格子，每格叠一个 sin 2πu · sin 2πv 的小图案：四瓣，格子边上为零，平均为零。
- 每格的正负号由频道密钥、片名（文件夹名）、版本号（`VERSION` 里的数字）决定，生成器是 mulberry32。Python、Node、页面着色器三处逐位相同，已核对过。
- 只加在亮度（Y）上，峰值 1.5 级，乘一个按亮度的遮罩：Y 在 32→64 之间渐入，215→232 之间渐出。
- 每一帧都是同一个图案，所以读的时候把整段的帧加起来，几秒就够。

## 新片怎么加（两种办法，图案一样）

### 办法 A：在 ffmpeg 里加（任何引擎都能用，推荐）

`watermark/wm.mjs` 只用 Node 自带的模块，用户电脑上除了 ffmpeg 什么都不用装。在 `render.mjs` 里，每一段送给 ffmpeg 编码的命令都加上水印：

```js
import { wmArgs } from '../watermark/wm.mjs';
const ver = +(readFileSync('VERSION', 'utf8').match(/\d+/) || [0])[0];
const wm = wmArgs({ film: '<片名文件夹>', ver, size: [W, H] });   // 没有密钥时返回 null，照常渲、不加水印，会打印一行提示
// 原来：ffmpeg -f rawvideo … -i - <编码参数> out.mp4
// 改成：ffmpeg -f rawvideo … -i - ...wm.input -filter_complex wm.filter ...wm.map <编码参数> out.mp4
```

注意：

- 帧是 PNG 或 RGBA 的也一样：图里先 `format=yuv420p`，这一步由 `wmChain` 自己做。原来命令里的 `-vf`/`-pix_fmt yuv420p` 要并进这条图，或者去掉。
- 原来用 `-vf` 做缩放、调色的，用 `wmChain(inV, inP, out)` 自己接成一条更长的 `-filter_complex`。
- 最后拼接用的 `-c:v copy` 不动：水印已经在每一段里了。
- 只给成片加。样张、静帧、封面不加。

### 办法 B：在页面的 YUV 转换里加（kokang 一系、把 yuv420p 直接交给 ffmpeg 的引擎）

照 `zhengzhao2016` 改三处：

- `src/main.js` 的 `WM`、`wmGrid`；
- `src/shaders.js` 的 `YUV_FS`；
- `render.mjs` 把 `VERSION` 作为 `?wmv=` 传给页面。

## 交付前核对（每部新片都做）

1. 渲 10 秒左右带水印的样段，跑 `python3 watermark/wm.py detect 样段.mp4`。要读出**这部片的片名和版本**，z 应该在 20 以上，6 以上才算有水印。片名要能被认出来：文件夹里有 `VERSION`，就会按 `src/*.js` 里的 `W = …, H = …` 自动认出尺寸；在别的仓库做的片子，加进 `wm.py` 的 `KNOWN`。
2. `bash watermark/wmtest.sh 样段.mp4 out/wmtest` 模拟五种平台转码，每种都应该读得出。
3. 放大两倍看平滑的地方（渐变背景、人脸），和不加水印的同一帧比，看不出差别。
4. 片子 `README.md` 的版本表里写一行“加隐形水印”。

## 读回（发现可疑视频时）

```
python3 watermark/wm.py detect 可疑视频.mp4            # 任何尺寸、任何压缩；会把认识的每部片 × 每个版本都比一遍，也会试左右镜像
python3 watermark/wm.py detect 可疑视频.mp4 --films=brainiac:1920x1080   # 只比指定的片
```

结果里 `film`、`ver` 是读出来的片名和版本，`z` 是可信度：没有水印时所有候选都在 4 以下，6 以上判为有水印。

## 密钥

- 密钥在 `watermark/key.json`，这个仓库是私有的。
- **不要把它提交到公开仓库**，比如 `YPXxiao/YPXxiao-Repository`。有了密钥，别人就能把水印精确地减掉，或者伪造。
- 在公开仓库里做片子时：从这里把 `key.json` 拷过去放进 `.gitignore`，或者设环境变量 `WM_KEY`；没有密钥时 `wmArgs` 照常渲、不加水印。
- `zhengzhao2016` 的页面代码里把密钥直接写在 `src/main.js` 的 `WM.key` 里（私有仓库，可以）。

## 文件

| 文件 | 内容 |
|---|---|
| `wm.mjs` | 渲染时用：生成图案（PGM）、ffmpeg 的滤镜图（`wmArgs`、`wmChain`、`writePattern`） |
| `wm.py` | 读回（`detect`）、生成图案（`pattern`）、打印滤镜图（`filter`）、给成片加水印做测试（`embed`）、列出认识的片子（`films`） |
| `wmtest.sh` | 模拟平台转码：1080p H.264 2 Mbps、720p crf 28、1080p H.265 1.2 Mbps、540p crf 30、720p 压两遍，逐个读回 |
| `key.json` | 密钥（只在私有仓库） |
