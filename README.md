# Codevember 2026 · 原构建可读化

Karim Beyrouti 的 Codevember 2026 没有公开 `.ts` 源码，也没有附带 source map。
原站发布的是 Vite/Rollup 压缩后的 WebGPU/TSL 构建，所以这里不是重写，也不是 Three.js 重建。

## 目录

- `originals/assets/`：从原站抓取的构建文件，逐字节保留；每个文件附 SHA-256。
- `pretty/assets/`：原文件只做 Prettier 格式化（换行、缩进），语义不变。
- `readable/assets/`：用 Webcrack 做反混淆与结构恢复，供阅读；不是运行时替代品。
- `semantic/assets/`：16 件作品的语义命名层，共 243 个顶层别名，局部短名不动；映射见 `semantic/NAMES.md`。
- `symbols/day11.json` … `symbols/day26.json`：16 件的顶层符号表，记录原名、语义名、类型、行号、引用数。
- `annotations/day11.json` … `annotations/day26.json`：16 件的只读解读层，记录流程、调用链、画面映射和可自动抽取的事件。
- `maps/day11.json` … `maps/day26.json`：16 件的符号级回溯源，把顶层符号映射回原构建的字节位置（不是完整 token source map）。
- `index.html`：代码浏览器，左“仅格式化”、右“反混淆”；16 件入口都可切到“语义命名”和“解读模式”。

## 可读性分级

| 层级 | 改了什么 | 适合做什么 |
|---|---|---|
| `originals/` | 0 字节 | 对照原站、核对 SHA |
| `pretty/` | 只换行/缩进 | 看文件结构、搜索代码 |
| `readable/` | Webcrack 自动反混淆 | 读组件/类/函数边界 |
| `semantic/` | 16 件共加 243 个顶层别名 | 找主状态、物理参数、时间预设 |
| `annotations/` | 16 件只读注释，不改源码 | 看入口/主类/配置与关键画面 |
| `maps/` | 16 件符号级字节回溯 | 从语义名查回原构建位置 |

`semantic/` 不是完整可编辑版：函数内部仍是 `l/t/s` 这类编译名，也没有类型与注释。`annotations/` 是可丢弃的解读层，不进入运行时。
它的作用是先把入口和关键对象叫出名字，再决定要不要往下逐函数命名。解读模式只读 `annotations/`，不修改 `originals/`、`pretty/` 或 `readable/`。
Day17 保留人工深注释；其余 15 件是同一 schema 的顶层自动骨架，已带真实调用边和画面映射，尚未逐函数深注。

## 先说明边界

这不是原作者未公开的 TypeScript 原始工程。能把“原代码”拿到的最深一层，是发布构建里的 ESM 模块。
因此这里的“可读化”指：保留原文件、只改变排版/结构呈现；没有改 Three.js 场景、物理、着色器或交互逻辑。
如果原构建本身依赖 WebGPU，阅读版也不会自动变成 WebGL 实现。

## 已完成 16 件

| Day | 作品 | 入口模块 | 模块数 |
|---|---|---|---|
| 11 | Orrery | `orrery-jIcW9b8l.js` | 6 |
| 12 | Voxel valley | `voxel-BkR6gdql.js` | 8 |
| 13 | Glass worlds | `glass-CpAcbh5U.js` | 4 |
| 14 | Cloud flight | `flight-DKvlOcIt.js` | 5 |
| 15 | Kitten in the grass | `kitten-CDE4a3S-.js` | 4 |
| 16 | Homesteads | `homesteads-Cfc_LU65.js` | 13 |
| 17 | Homing | `homing-kWX1lWpQ.js` | 8 |
| 18 | Bonsai in the clouds | `index-DggZJaXK.js` | 13 |
| 19 | A Patch of Earth | `index-AKKK5Nok.js` | 13 |
| 20 | Thirty-six Views of a Patch of Earth | `woodblock-BYJmqUnw.js` | 14 |
| 21 | Mœbius strip | `theatre-3rq4-fYN.js` | 17 |
| 22 | Impressions | `pull-4y9-TpUW.js` | 16 |
| 23 | Fractal Voids | `index-kK3pWuF_.js` | 5 |
| 24 | Splinters of Light | `splinters-of-light-HDLlYzIq.js` | 10 |
| 25 | A Patch of Mœbius | `index-BEp70CHX.js` | 16 |
| 26 | The Babel Beacon | `index-WW-9L0ZL.js` | 7 |

## 验证

- `originals/assets/` 每个文件有 SHA-256，与抓取的原文件一致。
- `pretty/assets/` 全部通过 Prettier Babel 解析。
- `readable/assets/` 全部通过 Prettier Babel 解析；这是阅读版，不宣称运行时等价。
- `semantic/assets/` 全部通过 Babel AST 往返校验；16 个入口在原始构建副本中逐个装载，无页面异常。
- 代码浏览器不显示截图，只显示文本。

## 来源

- 原站：https://karimbeyrouti.github.io/codevember/
- 抓取范围：`codevember-source/runnable/`，25 个路由与 107 个静态文件。
- 本目录只包含 16 件已发布作品的 52 个实际加载模块；未发布的 27–29 不在其中。
