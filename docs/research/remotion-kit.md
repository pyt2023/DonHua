# Remotion / DrawAI 出片套件能力边界

> 票 #14 的研究产出。实测时间：2026-11-29；插件 dsh-remotion v0.13.6，DrawAI 运行时 4.0.484。

## 结论

- **dsh-remotion 插件**是「模板化、受管理工程」：3 个模板、3–30 秒、24fps、16:9/9:16/1:1，适合标题卡/产品卡/图文轮播与快速出片；**装不下本片 90 秒、8 镜、自定义版式**。
- **DrawAI `motion_*`** 是「自定义 Remotion 场景 + 画布宿主」：15 套整片风格、124 张镜头卡/150 样式、`scene-*.tsx`、TTS 旁白 + 字幕、BGM/SFX、QA、剪映导出、样片/成片回填；**本片应走这条**。
- 两条路都是 Remotion 4.x。所谓「优先 Remotion、不走 drawai」在代码层成立：内容是 Remotion TSX，画布只放一个视频节点当渲染入口，不做画布设计。

## 能力对照

| 维度 | dsh-remotion 插件 | DrawAI `motion_*` |
| --- | --- | --- |
| 引擎版本 | Remotion 4.0.545 | Remotion 4.0.484 |
| 工程形态 | 受管理模板工程（title / product / slideshow） | 自定义 `scene-*.tsx` + `timeline.json` |
| 时长 | **3–30 秒/工程** | 任意（本片 90 秒） |
| 画幅 | 16:9 / 9:16 / 1:1 | 1920×1080 等任意 |
| 帧率 | 24fps（默认） | 30fps 等可配 |
| 素材 | 图片 + 1 条背景音频 + 1 条静音背景视频；**20MB/文件、40MB/总** | 图片/音频/视频进工程 `assets/`，无同量级限制 |
| 字幕 | 分镜脚本逐行；**无转写** | `motion_voice` 生成旁白与字幕，可导 SRT |
| 旁白 | **无 TTS** | `motion_voice`（edge-tts，失败退 SAPI） |
| 音效/BGM | 1 条背景音频 | 多轨 BGM/SFX，支持 ducking |
| 预览 | 官方 Studio | `motion_preview` 帧拼图 |
| 导出 | 本地 MP4，**上限 200MB** | `motion_render` film.mp4；`motion_export` 剪映包 |
| 工程备份 | 导出可编辑源码 ZIP | 工程目录即源码 |
| 许可 | Remotion 官方许可（个人/小团队免费，公司需 key） | 同 Remotion 4.x |

## 实测事实

### dsh-remotion

- `remotion_health`：13 个技能全部 ready；`remotion_project list`：3 个模板、0 个工程、`environment.ready=false`。
- 首次 `prepare`：npm 安装 243 个包耗时约 3 分钟；随后「检查或下载 Chrome」，观察 5.5 分钟后仍未完成。
- 已落盘体积：`runtime` 210.1 MB、`npm-cache` 233.3 MB（`C:\Users\pyywyy\.dsh\data\dsh-remotion`）。
- 官方验证记录：标题卡 1280×720、产品卡 720×720，约 6 秒 / 24fps / 144 帧。

### DrawAI `motion_*`

- `motion_setup`：运行时 ready，安装约 47 秒；FFmpeg 9.0.1 走系统 PATH。
- 整片风格 **15 套**：扁平矢量、线条动画、等轴 2.5D、逐帧手绘、拼贴、液态、形变、包豪斯、80s 复古、玻璃拟态、综艺花字、粗描边贴纸科普、像素、赛博 HUD、水墨写意。
- 镜头卡 **124 张 / 150 样式**，按关键词或分类检索；示例检索「文字」返回 33 个样式。
- 直接 Node 调 `@remotion/bundler` + `@remotion/renderer` 被沙箱拦截：`EPERM: mkdtemp` / `writeFile`，不可用。
- 宿主 `motion_project create` 在本会话两次「记录后中断」，结果未知；重试前必须先检查工程目录是否已生成。

## 最短可行流程（本片）

1. 画布只放一个视频节点：1920×1080 / 30fps / 90 秒，不排镜头卡。
2. `motion_project create` 生成 `scene-*.tsx` 工程（重试前先查目录）。
3. 按 [叙事骨架](../video/narrative-outline.md) 与 [视觉方向](../video/style-direction.md) 写 8 个 Remotion 场景。
4. `motion_preview` 抽帧自检 → `motion_render start` 出 3–6 秒样片 → 回填样片节点。
5. 整片 `motion_render start` → `motion_qa` 通过 → 回填主视频节点。

## 已知坑

- `motion_project create` 可能「记录后中断」，先查 `projects/video-compat/` 是否已有工程，别盲目重试。
- 画布必须是 `.drawai`；`.drawio` 会被 `motion_project` 拒绝。
- 不要绕道 `npx remotion`：Node 子进程写盘 EPERM，渲染必须走宿主。
- dsh-remotion 不支持自定义 8 镜版式，且有 30 秒上限；只适合快速卡片/备用。
- 上传素材 20MB/文件、40MB/总；现有 5 张界面图约 3.4MB，够用。
- 商业用途先确认 Remotion 许可；个人/小团队免费。

## 建议

- #5 的渲染通道用 `motion_*` 宿主跑 Remotion TSX；dsh-remotion 的 prepare 可继续跑完，作为模板/Studio 备用。
- 若以后要完全脱离画布，需要先解决 Node 写盘 EPERM，再把 `projects/video-compat/remotion-env-check/` 扩成正式工程；当前不可行。
