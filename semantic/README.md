# Semantic naming layer · 16 works

This folder is a **reading alias layer**, not a reconstruction and not the runtime.

- Source: `readable/assets/<entry>` (Webcrack deobfuscation + Prettier).
- Change: top-level identifiers only. 16 works, 243 aliases.
- Not changed: local compiler names (`l`, `t`, `s`, ...), all numbers, strings, imports, exports, asset URLs, statement order and control flow.
- Original bytes: `originals/assets/<entry>`; SHA-256 is in the manifest and in each file header.
- Verification: every semantic file passes a Babel AST round-trip test (rename forward, then back, compare with the original AST). All 16 entry modules load in a copy of the original build with no page exceptions.

## What is still compressed

Function-local names are still the build's short names. This layer makes state,
configuration, classes and app entry points navigable; it is not a full
per-function rename. Deeper naming should be done one function at a time with a
visual check after each batch.

## Files

`assets/<entry>.js` mirrors the entry module name. `NAMES.md` lists every alias
per work. The browser in `../index.html` switches any entry between
**反混淆** and **语义命名** with the right-pane dropdown. Day17 also reads
`../annotations/day17.json` for the read-only **解读模式**.
