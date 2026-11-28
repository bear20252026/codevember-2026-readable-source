# 验证记录

- 16 件作品，243 个顶层别名。
- 每个语义文件都做了 Babel AST 往返校验：正向改名后再反向改回，与 `readable` 原文 AST 完全一致。
- 16 个入口都装进原始构建副本，逐个路由加载；标题正确，canvas 存在，页面异常 0。
- `originals/`、`pretty/`、`readable/` 本轮未改动。

| Day | 作品 | 入口 | 顶层别名 | canvas | 运行时 |
|---|---|---|---|---|---|
| 11 | Orrery | `orrery-jIcW9b8l.js` | 9 | 1 | 通过 |
| 12 | Voxel valley | `voxel-BkR6gdql.js` | 8 | 1 | 通过 |
| 13 | Glass worlds | `glass-CpAcbh5U.js` | 15 | 1 | 通过 |
| 14 | Cloud flight | `flight-DKvlOcIt.js` | 7 | 1 | 通过 |
| 15 | Kitten in the grass | `kitten-CDE4a3S-.js` | 17 | 1 | 通过 |
| 16 | Homesteads | `homesteads-Cfc_LU65.js` | 14 | 1 | 通过 |
| 17 | Homing | `homing-kWX1lWpQ.js` | 62 | 1 | 通过 |
| 18 | Bonsai in the clouds | `index-DggZJaXK.js` | 16 | 1 | 通过 |
| 19 | A Patch of Earth | `index-AKKK5Nok.js` | 14 | 1 | 通过 |
| 20 | Thirty-six Views of a Patch of Earth | `woodblock-BYJmqUnw.js` | 7 | 1 | 通过 |
| 21 | Mœbius strip | `theatre-3rq4-fYN.js` | 15 | 51 | 通过 |
| 22 | Impressions | `pull-4y9-TpUW.js` | 15 | 1 | 通过 |
| 23 | Fractal Voids | `index-kK3pWuF_.js` | 10 | 1 | 通过 |
| 24 | Splinters of Light | `splinters-of-light-HDLlYzIq.js` | 11 | 1 | 通过 |
| 25 | A Patch of Mœbius | `index-BEp70CHX.js` | 13 | 1 | 通过 |
| 26 | The Babel Beacon | `index-WW-9L0ZL.js` | 10 | 1 | 通过 |

说明：AST 往返证明只改了标识符，数值、字符串、资源地址、语句顺序和控制流未变；运行检查证明改名没有破坏入口装载。动画逐帧像素对比不在本轮范围内，不能用它宣称任意时刻像素完全一致。

## Day17 解读层

- `symbols/day17.json`：65 条符号记录，包含原名、语义名、类型、原始行、语义行、引用数和角色。
- `annotations/day17.json`：21 个关键符号、6 条流程、6 张画面映射、6 类事件。
- `maps/day17.json`：65 条符号级回溯源，记录 originalOffset / originalLine / semanticLine。
- 浏览器“解读模式”：21 张符号卡、6 条流程正常渲染，页面异常 0；点击卡片可跳到左侧语义源码对应行。
- 解读模式只读取 `annotations/` 和 `semantic/`；`originals/`、`pretty/`、`readable/` 未改动。

## 16 件解读层

| Day | 作品 | 顶层别名 | 解读卡 | 流程 | 画面映射 | 事件 |
|---|---|---|---|---|---|---|
| 11 | Orrery | 9 | 6 | 3 | 4 | 1 |
| 12 | Voxel valley | 8 | 8 | 3 | 5 | 0 |
| 13 | Glass worlds | 15 | 12 | 2 | 5 | 0 |
| 14 | Cloud flight | 7 | 6 | 3 | 5 | 0 |
| 15 | Kitten in the grass | 17 | 12 | 4 | 7 | 0 |
| 16 | Homesteads | 14 | 11 | 2 | 6 | 0 |
| 17 | Homing | 65 | 21 | 6 | 6 | 6 |
| 18 | Bonsai in the clouds | 16 | 13 | 3 | 6 | 4 |
| 19 | A Patch of Earth | 14 | 13 | 3 | 5 | 8 |
| 20 | Thirty-six Views of a Patch of Earth | 7 | 7 | 3 | 5 | 1 |
| 21 | Mœbius strip | 15 | 12 | 3 | 5 | 8 |
| 22 | Impressions | 15 | 11 | 3 | 6 | 7 |
| 23 | Fractal Voids | 10 | 7 | 2 | 5 | 5 |
| 24 | Splinters of Light | 11 | 10 | 4 | 5 | 5 |
| 25 | A Patch of Mœbius | 13 | 9 | 3 | 5 | 8 |
| 26 | The Babel Beacon | 10 | 9 | 4 | 6 | 8 |

- 16 件 `symbols/` 全部由 `semantic/NAMES.md` 的 243 条别名抽取；每件的原始行、语义行、字节偏移都能回溯。
- 16 件 `annotations/` 已装入浏览器；逐日切换后卡片、流程、画面映射正常渲染。
- Day17 是人工深注释；其余 15 件覆盖入口模块里所有非辅助顶层符号、真实调用边和画面映射，但函数内部仍是编译短名。两者都不进入运行时。

### 浏览器检查

- 本地 Chromium 逐日测试 16 件：解读卡 6–21 张、流程 2–6 条、画面映射 4–7 张，全部加载成功。
- 页面异常 0；唯一控制台错误是站点根目录缺 `favicon.ico` 的 404，与解读层无关。
- 点击符号卡的 `Lxxx` 会滚动左侧 `semantic` 源码到对应行。
- 普通模式仍默认显示 `pretty`；切到语义/解读只改浏览器呈现，不加载改过的运行文件。
