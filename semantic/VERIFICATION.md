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
