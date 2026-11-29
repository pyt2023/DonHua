# 视频工程

规格：1920×1080 / 30fps / 1440 帧（48.00 秒）

## 分镜

- shot-1：第 0–239 帧，文件 scene-0.tsx
- shot-2：第 240–419 帧，文件 scene-1.tsx
- shot-3：第 420–839 帧，文件 scene-2.tsx
- shot-4：第 840–1439 帧，文件 scene-3.tsx

## 分镜表

- shot-1：钩子：老电视不认格式；画面 客厅电视 + U 盘 + 「不支持的视频格式」；切到电脑同一条 MP4 正常播放；文案 同一部电影，电脑能放，电视说格式不支持——不是电视坏了，是参数太新。
- shot-2：痛点：三个参数；画面 Level 5.1 / 连续 B 帧 4 / moov 在文件尾，逐条标红；电视图标「拒播」；文案 Level 高过 4.1、B 帧太多、moov 还在文件尾，老电视的硬解直接拒播。
- shot-3：检查：先看清差在哪；画面 桌面拖文件夹进工具；表格逐行 ✗/⚠/✓；选中一行展开详情面板；文案 先别急着转码。把视频或整个文件夹拖进来，它逐个检查编码、Profile、Level、连续 B 帧、参考帧、音频和封装，红叉就是差在哪。
- shot-4：一键处理：只修该修的；画面 多选 → 一键处理 → 进度条/ETA；音频/moov 秒级完成，编码问题走重编码；文案 选中要处理的文件，点一键处理。它只修不达标的项：音频或封装问题直接复制视频流，几秒完成；只有编码、B 帧、参考帧不达标才重新编码。进度条会告诉你还要多久。

## 音频

（无音频）

## 约定

- 内置素材可用 motion_assets list 查看：builtin/paper.svg、builtin/grain.svg、builtin/grid.svg 可用 staticFile 引用；builtin/whoosh.wav、builtin/impact.wav 可通过 motion_audio add 加入时间轴。素材是 DrawAI 程序生成的通用素材，不是上游原片素材。
- 工程内置 Noto Sans SC、Noto Serif SC 及常用上游字体，场景可按字体名使用；个别字体与上游特定字重可能仍需补充。
- 需要纹理或乐器单音时，先看用户素材和 motion_assets {action:"list",nodeId}，再用 {action:"library",nodeId,query:"纸张"} 或 query:"钢琴" 搜索插件库；{action:"use",nodeId,assetId:id} 导入所选条目。图片用返回的 file 调 staticFile，声音须另用 motion_audio {action:"add",nodeId,file,role:"sfx",at:秒} 放入时间轴；先查看来源和许可，试听确认电平。单音不是完整配乐。
- 插件素材随安装包提供，素材 ID 不是工作区路径。不要猜路径、从其他工程拷贝素材或手写 manifest.json；使用 library 返回的 ID 调 use，失败时报告具体错误。
- 一场景一文件，单文件不超过 120 行；共享元素放 components/。
- 场景组件 default export，签名 ({ shot, anchors, assets, render }) => ReactNode；时间用 useCurrentFrame()，相对本段起点。
- scene-kit/ 是场景层脚手架：det.ts（确定性随机 + Halton 抖动，禁 Math.random）、grow.ts（弹簧/落体/生长曲线闭式解）、look.tsx（SSAA/软阴影/色调映射/颗粒/暗角）。要画质就先看这三件，别在场景里另写一套。
- 累积采样数与快门时长从 render.samples / render.shutter 读，不要写死数字。
- 改完先渲染 3 帧看图（motion_preview），确认后再跑全片（motion_render）。
- 配色主题：custom（颜色/字体从 theme.ts 取，别手写十六进制）。

- 时间轴改动只改 timeline.json 的 startFrame / durationFrames，不要改场景文件里的绝对帧号。

## 描述

《视频一键处理工具》介绍片 A 段：钩子→痛点→检查→一键。方向 A 明亮工具感。

