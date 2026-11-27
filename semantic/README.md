# Semantic naming sample · Day 17 Homing

This folder is a **reading alias layer**, not a reconstruction and not the runtime.

- Source: `readable/assets/homing-kWX1lWpQ.js` (Webcrack deobfuscation + Prettier).
- Change: **62 top-level identifiers** renamed to domain names (`defineField`, `WorldState`, `PIGEON_PHYSICS`, `SPACE_PHYSICS`, `TIME_PRESETS`, `HomingDemo`, ...).
- Not changed: every local variable (`l`, `t`, `s`, ...), all numbers, strings, imports, exports, asset URLs, statement order and control flow.
- Original bytes: `originals/assets/homing-kWX1lWpQ.js` (SHA-256 `41b68b3c...`).
- Goal: make the entry module navigable before deciding whether deeper local renaming is worth the risk.

## What is still compressed

Local names inside functions are still the build's short names. This sample raises
top-level readability, not full editing comfort. A full pass needs per-function
semantic naming with visual regression after each batch.

## Verify

1. Serve the repository root with any static server.
2. Open `index.html`, choose **DAY 17**, then switch the right pane to **语义命名**.
3. Compare against **仅格式化** and **反混淆** for the same file.
