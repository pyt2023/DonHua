# 电视端兼容性事实底座

> 票 #7 的研究产出。目标：给 #8 的分镜/旁白一份可引用的事实表，区分「规范硬约束」与「经验规则」。

## 结论摘要

- 老电视拒播通常不是「不认识 MP4」，而是 H.264 的 **Level/DPB/B 帧** 超出硬解能力，或 **moov 在文件尾** 导致无法起播。
- 目标参数：H.264 High@≤4.1、连续 B 帧 = 2、`-refs 1` 且 DPB ≤ Level 上限、AAC 48kHz 立体声 160kbps、MP4 faststart、分辨率保持原值。
- 三条可直接进旁白的句子见文末；「规范硬约束」和「经验规则」必须分开说，避免把经验讲成标准。

## 规范硬约束

### Level 与 MaxDpbMbs

ITU-T H.264 的 Level 约束分辨率、帧率、码率与 **DPB（解码图片缓存）**。FFmpeg 的 `h264_levels.c` 按 Table A-1 实现，Level 4.1 一行是：

```c
{ "4.1", 41, 0, 245760, 8192, 32768, 50000, 62500, 512, 2, 16 }
```

对应：`MaxFS=8192`、**`MaxDpbMbs=32768`**、`MaxBR=50000`、`MaxCPB=62500`。Level 4.0 的 `MaxDpbMbs` 同为 32768；3.1 为 18000。

### DPB 公式

```
DpbMbs = ref × PicWidthInMbs × FrameHeightInMbs
约束：DpbMbs ≤ MaxDpbMbs（且 max_num_ref_frames ≤ 16）
可容纳参考帧数 = floor(MaxDpbMbs / (PicWidthInMbs × FrameHeightInMbs))
```

- 1920×1080：120 × 68 = 8160；floor(32768 / 8160) = **4**。
- 1280×720：80 × 45 = 3600；floor(32768 / 3600) = **9**。

所以 1080p 在 Level 4.1 下最多 4 帧参考；超过就会触碰 Level 的硬约束，硬解可能直接拒播。

### 为什么 `-refs 1` 的 SPS 仍可能报 2–4

x264 用 `-refs 1 -bf 2` 编码后，SPS 的 `max_num_ref_frames` / `max_dec_frame_buffering` 常报 2–4，因为 B 帧重排序也需要 DPB 空间。判定时不能直接比较「1」，要看 **DPB ≤ 声明 Level 的上限**（本工具已按此实现）。

### Profile

High Profile 支持 8-bit 4:2:0；High 10、4:2:2、4:4:4 超出多数老电视硬解。目标设 High 即可，不需要降到 Main。

### faststart

MP4 的 `moov` 是索引。`moov` 在 `mdat` 之后时，播放器要读到文件尾才能建立索引；`-movflags +faststart` 会把 `moov` 移到文件头，便于顺序读取与起播。

## 经验规则（不是规范）

- 老电视对 **Level 标记** 很敏感：即使实际码率不高，标成 Level 5.1 也可能直接拒播；把标记改回 ≤4.1 往往就能播。
- **连续 B 帧 ≥4** 常被老硬解拒播；`-bf 2` 是安全线，0/1/3 属于「可播但不完全匹配」。这不是规范禁止，而是硬件实现差异。
- 音频编码/采样率/声道不符时，部分电视表现为无声或拒播；码率只作提示（静音轨实际码率很低是正常的）。
- >1080p、奇数宽高、非 4:2:0 在部分机型上会出问题；本工具不强制改分辨率，只给提示。

## 本地验证

```powershell
# 基础参数（注意：ffprobe 没有 refs 字段）
ffprobe -v error -select_streams v:0 -show_entries stream=profile,level,has_b_frames,width,height -of default=nw=1 input.mp4
# 从 SPS 读 max_num_ref_frames / max_dec_frame_buffering
ffmpeg -i input.mp4 -c copy -bsf:v trace_headers -f null - 2>&1 | Select-String 'max_num_ref_frames|max_dec_frame_buffering'
# 连续 B 帧：用前 6 秒逐帧 pict_type 的最大连续游程（has_b_frames 区分不了 bf2 与 bf4）
```

## 三条可直接进旁白的句子

1. 「1080p 在 Level 4.1 下，解码缓冲最多放 4 帧参考画面；超过这个数，老电视的硬解就可能直接拒播。」
2. 「连续 B 帧超过 2 个，老芯片的重排序缓冲不够；这就是为什么目标设成 2。」
3. 「moov 放在文件尾，电视得先读完整个文件才能起播；faststart 把它挪到文件头。」

**不要这样说**：

- 「B 帧 4 个就违反 H.264 标准」——不是规范禁止，是硬件实现限制。
- 「refs=1 就等于 DPB=1」——SPS 可能报 2–4，判据是 DPB ≤ Level 上限。
- 「Level 4.1 是 H.264 最高级」——不是，5.x/6.x 更高；只是老电视常见上限。

## 来源

- ITU-T H.264（Advanced video coding）：<https://www.itu.int/rec/T-REC-H.264/en>（Annex A / Table A-1）
- FFmpeg `libavcodec/h264_levels.c`（Table A-1 实现，Level 4.1 行）：<https://github.com/FFmpeg/FFmpeg/blob/master/libavcodec/h264_levels.c>
- FFmpeg 格式文档 `-movflags +faststart`：<https://ffmpeg.org/ffmpeg-formats.html>
- FFmpeg H.264 编码指南（`-bf` / `-refs` / profile / level）：<https://trac.ffmpeg.org/wiki/Encode/H.264>
- DPB 与 MaxDpbMbs 的公式解释（二手，用于交叉核对）：<https://www.cnblogs.com/zyl910/archive/2011/12/08/h264_level.html>
- 产品口径：`使用说明.md` §2/§5、`可播放的mp4视频参考参数.csv`
