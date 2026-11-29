# 产品界面素材（2 倍图）

由 `tools/ui_capture.py` 实例化 `video_tool.py` 的真实 `App` 组件生成，统一 **3040×1800**（1520×900 逻辑尺寸 ×2）。

| 文件 | 界面状态 | 用途 |
| --- | --- | --- |
| `01-main-window-2x.png` | 5 个文件已添加、未检查 | 主窗口 / 开场展示 |
| `02-check-results-2x.png` | 混合判定，选中 ✗ 行，详情面板展开 | 检查结果（段 2） |
| `03-progress-2x.png` | 处理中 62%，ETA 与速度可见，按钮禁用 | 一键处理进度（段 3） |
| `04-before-2x.png` | 混合判定，未选中 | 处理前对比 |
| `05-after-2x.png` | 全部 ✓，文件名 `_兼容修复` | 处理后对比（段 4） |

## 数据来源

- 5 个 3 秒测试视频，真实 `ffprobe` 判定，覆盖 ✓ 达标 / ⚠ 可播未匹配 / ✗ 不达标。
- 测试视频在 `docs/video/ui-captures/fixtures/`，可用 ffmpeg 重新生成。

## 隐私处理

- 顶部 ffmpeg 路径替换为「ffmpeg：已就绪」，不暴露本机目录。
- 文件路径为示例 `D:\视频\…`，不对应真实文件。

## 重新生成

```bash
python tools/ui_capture.py --mode results   # start | results | progress | before | after
```

脚本把 2 倍 PNG 以 base64 打到 stdout（当前沙箱下 Python 不能直接写盘），由外部命令落盘。
