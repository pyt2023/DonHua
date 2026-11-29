# 视频工程

规格：1920×1080 / 30fps / 1260 帧（42.00 秒）

## 分镜

- shot-1：第 0–419 帧，文件 scene-0.tsx
- shot-2：第 420–779 帧，文件 scene-1.tsx
- shot-3：第 780–1079 帧，文件 scene-2.tsx
- shot-4：第 1080–1259 帧，文件 scene-3.tsx

## 分镜表

- shot-1：对比 + 安全点；画面 处理前红叉 → 处理后绿勾；输出 `_兼容修复`；原文件时间戳不变；分辨率保持原值；文案 处理完自动复检，红叉变绿勾。原文件不动，输出另存为「_兼容修复」，分辨率也保持不变。同一条片子，现在电视能播了。
- shot-2：参数卡：一句原理；画面 四格 High@4.1 / 连续B=2 / AAC 48k / faststart；底部一句原理条；文案 这些不是玄学：Level 决定解码缓冲，连续 B 帧超过两个老芯片就吃力；音频 AAC 48k、moov 前置，电视才认。
- shot-3：收尾 CTA；画面 工具窗口定格 +「工具获取方式见简介」；文案 需要的话，工具获取方式见简介。
- shot-4：结束卡；画面 工具名「视频一键处理工具」+ VideoCheckTool.exe + v1.3.0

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

《视频一键处理工具》介绍片 B 段：对比→参数卡→CTA→结束卡。方向 A 明亮工具感。

