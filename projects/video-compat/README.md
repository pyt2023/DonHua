# 《视频一键处理工具》介绍片工程

90 秒、16:9、1080p、中文旁白 + 硬字幕的产品介绍片；先讲老电视拒播的痛点，再给 H.264 Level / B 帧 / AAC / faststart 的参数证据。

## 成片

| 文件 | 时长 | 分辨率 | 大小 | SHA256 |
| --- | --- | --- | --- | --- |
| [exports/donhua-intro-90s.mp4](exports/donhua-intro-90s.mp4) | 90.01s | 1920×1080 / 30fps | 5.85MB | `1fc36317c9ed27c1769037fb0a67e20345a356906bf05089a921bdd4034772f9` |
| [exports/sample-shot-1-5s.mp4](exports/sample-shot-1-5s.mp4) | 5.00s | 1920×1080 / 30fps | 578KB | `15c4f8468426f845863b22460dc7bf185546cebd2e5f3e34eca93bfc97786fc7` |

## 画布与节点

- `donhua-intro-a.drawai`：A 段（0–49.3s）。**n1「主片 A」** 是成片（`clip-2`，海报 945 帧 = 35%）；**n5「样片 A · shot-1」** 是 5 秒样片（`clip-1`）。
- `donhua-intro-b.drawai`：B 段（49.3–90s），4 镜。
- 媒体在 `donhua-intro-a.drawai.media/`；字体、bundle、渲染中间帧不入仓（见根 `.gitignore`）。

## 源码

两段工程在 `.drawai-motion/v2/`：

- A：`7892ab1258…`（scene-0..3、timeline.json、theme.ts、scene-kit、assets/voice）
- B：`b5328a6aec…`（scene-0..3，同上）

场景对应：A `scene-0..3` = 钩子/三参数/检查/一键；B `scene-0..3` = 对比/参数卡/CTA/结束卡。分镜与旁白见 [docs/video/storyboard.md](../../docs/video/storyboard.md)。

## 声音与字幕

- 旁白：17 句，`zh-CN-XiaoxiaoNeural`，+10%；A 9 句 / B 8 句；字幕已烧进成片。
- BGM：`Constant Moderato Piano Arrange -Mitsukiyo`，取自用户本地音乐库，按用户明确授权仅用于本非商业介绍片；**公开分发前请自行确认授权**。
- 字体：Noto Sans SC / Noto Serif SC（SIL Open Font License）；工程字体文件不入仓，系统已安装同名族。

## 复现

1. 用 DrawAI 打开对应 `.drawai` 画布，`motion_project open` 读回工程。
2. 改 `scene-*.tsx` 后先 `motion_preview` 抽帧；整片渲染走 `motion_render frames` 出 PNG，再用宿主 `ffmpeg` 编码（内置 mp4 mux 在本机沙箱下被拦，见 #5）。
3. 旁白/字幕：`motion_voice` 生成 `timeline.audio` 与 `timeline.subtitles`；用 ffmpeg `subtitles` 滤镜烧字幕、`amix` 混 BGM。

## QA 记录

- 通过：无纯黑段、无连续空白帧、无单帧闪烁、无削波；最长静止段 3.3s。
- 例外：`frames` 用 A 时间轴 1479 比对 A+B 成片 2700（误报）；`energy-ppt` 判低动（干净 UI 卡片风格，动效集中在入场）。详见 #11 的关闭评论。
