# 素材索引（assets index）

- 生成时间：2026-11-29T03:58:47.482Z
- 依据提交：`cb2ef29`
- 覆盖：89 个文件（素材 82，仓库配置 7 保持不动）

## 目录约定

```
brand/
  logos/            个人品牌标识
  ui/               界面组件素材
reference/
  flags/            阵营旗帜、徽标、单位立绘
  icons/            作品/阵营图标
  renders/          渲染图与场景背景
  portals/          门户动画视频
  music/            配乐（非商业用途）
  sfx/              音效
waiting/images/     未识别机器名图片，待人工确认
archive/
  deprecated/       明确不再使用的素材
  duplicates/       重复副本
projects/video-compat/   本次视频工程源码（迁移后新建）
```

## 规则

- **命名**：中文可读名优先；机器名（u=…/哈希/播放器序号）改为「待识别-NNN」；去掉 URL 后缀 @700w、@wm_2 与尾部空格。
- **分类**：brand/{logos,ui}；reference/{flags,icons,renders,portals,music,sfx}；waiting/images；archive/{deprecated,duplicates}。
- **重复**：同内容只留一份，副本进 archive/duplicates，原名记入索引。
- **废弃**：文件名标注「不再使用/实验性」的进 archive/deprecated。
- **大文件**：≥20MB 移 GitHub Release（当前仅 联合旗帜-v3.5），仓内留索引。
- **视频工程**：视频工程源码入 projects/video-compat/；成片与 node_modules 走 Release。

## 归属统计

| 归属 | 数量 |
| --- | ---: |
| waiting/images | 33 |
| reference/flags | 18 |
| reference/music | 10 |
| keep | 7 |
| reference/portals | 6 |
| brand | 5 |
| reference/icons | 3 |
| reference/renders | 3 |
| archive/duplicates | 2 |
| archive/deprecated | 1 |
| reference/sfx | 1 |

## 逐文件映射

| 新路径 | 原名 | 类型 | 大小 | 归属 | 理由 | 存储 |
| --- | --- | --- | ---: | --- | --- | --- |
| `AGENTS.md` | `AGENTS.md` | doc | 0.5 KB | keep | 仓库配置/工具，不属于素材 | git |
| `archive/deprecated/战锤40K人类帝国标志.png` | `待使用/战锤40K人类帝国标志（背景难以去除，不再使用）.png` | image | 1852.3 KB | archive/deprecated | 原文件名标注「不再使用」 | git |
| `archive/duplicates/01(1).png` | `待使用/01(1).png` | image | 6.6 KB | archive/duplicates | 与 待使用/01.png 内容相同，只留原件 | git |
| `archive/duplicates/06(1).png` | `待使用/06(1).png` | image | 4.6 KB | archive/duplicates | 与 进度条1.png 内容相同，只留原件 | git |
| `brand/logos/东煌图标-碧蓝航线.jpg` | `东煌图标（碧蓝航线）.jpg` | image | 98.0 KB | brand | 个人品牌图标 | git |
| `brand/logos/拳头图标.ico` | `拳头图标.ico` | image | 63.3 KB | brand | 个人品牌图标（ico） | git |
| `brand/logos/拳头图标.png` | `拳头图标.png` | image | 457.4 KB | brand | 个人品牌图标 | git |
| `brand/logos/心.webp` | `心.webp` | image | 9.7 KB | brand | 个人品牌装饰 | git |
| `brand/ui/进度条1.png` | `进度条1.png` | image | 4.6 KB | brand | UI 组件素材 | git |
| `docs/agents/domain.md` | `docs/agents/domain.md` | doc | 1.9 KB | keep | 仓库配置/工具，不属于素材 | git |
| `docs/agents/issue-tracker.md` | `docs/agents/issue-tracker.md` | doc | 5.1 KB | keep | 仓库配置/工具，不属于素材 | git |
| `docs/agents/triage-labels.md` | `docs/agents/triage-labels.md` | doc | 1.6 KB | keep | 仓库配置/工具，不属于素材 | git |
| `docs/agents/workspace.yaml` | `docs/agents/workspace.yaml` | doc | 0.7 KB | keep | 仓库配置/工具，不属于素材 | git |
| `gh-auth-wizard.ps1` | `gh-auth-wizard.ps1` | doc | 5.0 KB | keep | 仓库配置/工具，不属于素材 | git |
| `gh-login-wizard.ps1` | `gh-login-wizard.ps1` | doc | 4.9 KB | keep | 仓库配置/工具，不属于素材 | git |
| `reference/flags/爱尔吉亚共和国旗帜.png` | `爱尔吉亚共和国旗帜.png` | image | 861.5 KB | reference/flags | 阵营旗帜 | git |
| `reference/flags/厄普西隆标志.png` | `待使用/厄普西隆标志.png` | image | 44.5 KB | reference/flags | 阵营徽标 | git |
| `reference/flags/焚风标志.png` | `待使用/焚风标志.png` | image | 60.1 KB | reference/flags | 阵营徽标 | git |
| `reference/flags/焚风英雄单位-立牌.png` | `待使用/焚风英雄单位(立牌).png` | image | 1010.0 KB | reference/flags | 阵营单位立牌 | git |
| `reference/flags/焚风英雄单位.png` | `待使用/焚风英雄单位.png` | image | 595.0 KB | reference/flags | 阵营单位立绘 | git |
| `reference/flags/该隐兄弟会.avif` | `该隐兄弟会.png@700w.avif` | image | 5.2 KB | reference/flags | 去掉 URL 后缀 @700w | git |
| `reference/flags/黑色联盟.png` | `黑色联盟.png` | image | 293.0 KB | reference/flags | 阵营旗帜 | git |
| `reference/flags/机械神教标志.png` | `待使用/机械神教标志.png` | image | 908.5 KB | reference/flags | 阵营徽标 | git |
| `reference/flags/联合旗帜-v1.png` | `待使用/联合旗帜.png` | image | 7327.4 KB | reference/flags | 自建旗帜 v1 | git |
| `reference/flags/联合旗帜-v2.0.png` | `待使用/联合旗帜2.0.png` | image | 7011.8 KB | reference/flags | 自建旗帜 v2.0 | git |
| `reference/flags/联合旗帜-v3.5.png` | `待使用/联合旗帜3.5(压缩至20MB以下).png` | image | 20072.5 KB | reference/flags | 自建旗帜 v3.5；≥20MB 移 Release | release |
| `reference/flags/联合旗帜-v3.6.png` | `待使用/联合旗帜3.6(压缩至20MB以下).png` | image | 18897.7 KB | reference/flags | 自建旗帜 v3.6 | git |
| `reference/flags/神意秘会标志.png` | `待使用/神意秘会标志.png` | image | 120.8 KB | reference/flags | 阵营徽标 | git |
| `reference/flags/苏联.jpeg` | `苏联.jpeg` | image | 20.8 KB | reference/flags | 阵营旗帜 | git |
| `reference/flags/同盟国.png` | `同盟国.png` | image | 53.7 KB | reference/flags | 阵营旗帜 | git |
| `reference/flags/心灵终结-所有阵营旗帜.png` | `待使用/心灵终结所有阵营旗帜（整合版）.png` | image | 122.0 KB | reference/flags | 阵营旗帜合集 | git |
| `reference/flags/心灵终结-所有子阵营旗帜.png` | `待使用/心灵终结所有子阵营旗帜.png` | image | 122.0 KB | reference/flags | 子阵营旗帜合集 | git |
| `reference/flags/中古战锤-人类帝国标志.png` | `待使用/中古战锤人类帝国标志.png` | image | 302.9 KB | reference/flags | 阵营徽标 | git |
| `reference/icons/ICA标志-1024.png` | `待使用/1024px-ICA_Logo.png` | image | 168.4 KB | reference/icons | 作品徽标 1024px 版本 | git |
| `reference/icons/ICA标志.png` | `待使用/ICA标志.png` | image | 288.9 KB | reference/icons | 作品徽标 | git |
| `reference/icons/Wolverine_Eliminatable_Providence_2021.png` | `Wolverine_Eliminatable_Providence_2021.png` | image | 140.9 KB | reference/icons | 作品角色图标，可读英文名保留 | git |
| `reference/music/冒险的终点--记《查理九世》27册群像曲 - 茶色岛 _ 心宸er _ 晏卿.mp3` | `待使用/1.冒险的终点--记《查理九世》27册群像曲 - 茶色岛 _ 心宸er _ 晏卿.mp3` | audio | 11970.6 KB | reference/music | 去掉播放序号 | git |
| `reference/music/轻 《我的三体·第四季》- 小晴 -ED.mp3` | `2.轻 《我的三体·第四季》-小晴 -ED.mp3` | audio | 4751.9 KB | reference/music | 去掉播放序号 | git |
| `reference/music/去看星星好不好 - 陈翌朦（TV Version）.mp3` | `2.去看星星好不好 -陈翌朦（TV Version）.mp3` | audio | 9853.1 KB | reference/music | 去掉播放序号 | git |
| `reference/music/权御天下 (2025官方重置版) - 洛天依.mp3` | `待使用/2.权御天下 (2025官方重置版) -洛天依 .mp3` | audio | 9685.4 KB | reference/music | 去掉播放序号与尾部空格 | git |
| `reference/music/希灵的救世日常 (《希灵纪元》动画片头曲)-七海Nana7mi,阿梓,小可学妹.mp3` | `待使用/1.希灵的救世日常 (《希灵纪元》动画片头曲)-七海Nana7mi,阿梓,小可学妹.mp3` | audio | 7647.2 KB | reference/music | 去掉播放序号 | git |
| `reference/music/夜航星 (Night Voyager) - 蔡明希（不才）; 三体宇宙.mp3` | `1.夜航星 (Night Voyager) - 蔡明希（不才）; 三体宇宙.mp3` | audio | 12319.8 KB | reference/music | 去掉播放序号 | git |
| `reference/music/英雄主义（在虚无中永存） - 大叔很下饭.mp3` | `待使用/2.英雄主义（在虚无中永存） -大叔很下饭 .mp3` | audio | 5118.3 KB | reference/music | 去掉播放序号与尾部空格 | git |
| `reference/music/坠落 - 吕子健 _ 张琦 _ 朱旭.mp3` | `待使用/2.坠落 - 吕子健 _ 张琦 _ 朱旭.mp3` | audio | 9137.7 KB | reference/music | 去掉播放序号 | git |
| `reference/music/Constant Moderato Piano Arrange - Mitsukiyo.mp3` | `1.Constant Moderato Piano Arrange -Mitsukiyo .mp3` | audio | 7765.5 KB | reference/music | 去掉播放序号与尾部空格 | git |
| `reference/music/SCP-012-未完乐章.mp3` | `待使用/1.SCP-012-未完乐章.mp3` | audio | 3173.6 KB | reference/music | 去掉播放序号 | git |
| `reference/portals/Abyssal Water Portal.mp4` | `待使用/Abyssal Water Portal.mp4` | video | 6528.1 KB | reference/portals | 门户动画 | git |
| `reference/portals/Ancient Forest Rune Portal.mp4` | `待使用/Ancient Forest Rune Portal.mp4` | video | 5328.1 KB | reference/portals | 门户动画 | git |
| `reference/portals/Arcane Sigil Portal.mp4` | `待使用/Arcane Sigil Portal.mp4` | video | 2105.3 KB | reference/portals | 门户动画 | git |
| `reference/portals/Celestial Galaxy Portal.mp4` | `待使用/Celestial Galaxy Portal.mp4` | video | 4879.3 KB | reference/portals | 门户动画 | git |
| `reference/portals/Clockwork Mechanical Portal.mp4` | `待使用/Clockwork Mechanical Portal.mp4` | video | 6270.4 KB | reference/portals | 门户动画 | git |
| `reference/portals/Lava Inferno Portal.mp4` | `待使用/Lava Inferno Portal.mp4` | video | 6922.0 KB | reference/portals | 门户动画 | git |
| `reference/renders/咖啡杯与书本-渲染图.png` | `咖啡杯与书本（渲染图）.png` | image | 2123.3 KB | reference/renders | 渲染图 | git |
| `reference/renders/坎巴拉太空计划背景.png` | `待使用/坎巴拉太空计划背景.png` | image | 1277.6 KB | reference/renders | 场景背景 | git |
| `reference/renders/椅子-渲染图.png` | `椅子（渲染图）.png` | image | 2810.5 KB | reference/renders | 渲染图 | git |
| `reference/sfx/camera-shutter.wav` | `待使用/camera-shutter.wav` | audio | 103.4 KB | reference/sfx | 音效 | git |
| `waiting/images/待识别-001.jpg` | `待使用/466d674b4679ef0e2a85e4b82e11ffdb.jpeg@wm_2,t_55m+.jpg` | image | 61.0 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-001.png` | `466d674b4679ef0e2a85e4b82e11ffdb.jpeg@wm_2,t_55m+.png` | image | 175.5 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-002.jpeg` | `待使用/91529822720e0cf3d7cae5da830de51fbe096b637cf4.jpeg` | image | 51.5 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-002.png` | `91529822720e0cf3d7cae5da830de51fbe096b637cf4.png` | image | 59.4 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-003.png` | `u=2872556269,1602546337&fm=253&fmt=auto&app=138&f=JPEG.png` | image | 68.2 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-003.psd` | `u=2872556269,1602546337&fm=253&fmt=auto&app=138&f=JPEG.psd` | image | 290.3 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-003.webp` | `u=2872556269,1602546337&fm=253&fmt=auto&app=138&f=JPEG.webp` | image | 5.8 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-004.png` | `u=2316499367,2738388758&fm=253&fmt=auto&app=138&f=JPEG.png` | image | 203.2 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-005.png` | `u=3682249723,2480195331&fm=225&app=113&f=JPEG.png` | image | 153.6 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-006.png` | `待使用/a5c27d1ed21b0ef41bd504bccf9d46da81cb38db9082.png` | image | 1092.6 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-006.webp` | `待使用/a5c27d1ed21b0ef41bd504bccf9d46da81cb38db9082.webp` | image | 62.5 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-007.png` | `待使用/00.png` | image | 12.8 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-008.png` | `待使用/01.png` | image | 6.6 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-009.png` | `待使用/03(1).png` | image | 3.1 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-010.png` | `待使用/04.png` | image | 4.1 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-011.png` | `待使用/05.png` | image | 0.8 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-012.jpeg` | `待使用/300.jpeg` | image | 5.8 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-013.webp` | `待使用/42a98226cffc1e1781ac54aa4390f603738de91e.webp` | image | 10.5 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-014.webp` | `待使用/8601a18b87d6277f9e2f09e4c7720830e924b999569e.webp` | image | 36.5 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-015.png` | `待使用/All.png` | image | 47.5 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-016.jpg` | `待使用/323_171122134601_1_lit.jpg` | image | 55.3 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-017.jpg` | `待使用/35D9531065F33BDF34A026C965AA9049.jpg` | image | 62.0 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-018.png` | `b21bb051f8198618367a107163bb39738bd4b21c48b5.png` | image | 67.5 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-019.jpg` | `待使用/8c3bf5f2ccbdfb8c554c030afae614e0a718fc0f.jpg` | image | 76.9 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-020.jpg` | `待使用/1b91f303918fa0ec45b408d72b9759ee3c6ddbbe.jpg` | image | 95.5 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-021.webp` | `待使用/2c760cf2-afb1-4d43-9f7e-2dd7dfbcbe62.webp` | image | 108.6 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-022.jpg` | `待使用/0D00A0508D2CAC9350A78B08A65B386E.jpg` | image | 244.2 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-023.jpg` | `待使用/7EB0BED6405AF099849F1885859A8EA9.jpg` | image | 275.3 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-024.jpg` | `待使用/2934F3053D9B1B1A5702DF18162F2EE4.jpg` | image | 338.3 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-025.jpg` | `待使用/421F048D8283217E1F0D34F19C986749.jpg` | image | 591.9 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-026.webp` | `待使用/8435e5dde71190ef76c6250521518a16fdfaae51ca9c.webp` | image | 664.2 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-027.jpg` | `待使用/27C077867CC870B845A69789AF7A5AAD.jpg` | image | 838.2 KB | waiting/images | 机器名/未命名，待人工识别 | git |
| `waiting/images/待识别-028.png` | `v2-c8b96637eaea859414089d07f17e1781_r.png` | image | 2008.6 KB | waiting/images | 机器名/未命名，待人工识别 | git |

> 说明：来源与许可未逐项登记；用户已确认本批素材仅作非商业用途，不追究版权。`release` 行将在迁移票中移到 GitHub Release，仓内只留本索引。

## 大文件下载

- `reference/flags/联合旗帜-v3.5.png`（20.55 MB）— [GitHub Release assets-2026-11](https://github.com/pyt2023/DonHua/releases/download/assets-2026-11/%E8%81%94%E5%90%88%E6%97%97%E5%B8%9C-v3.5.png)
