# Read-only interpretation layer

`day17.json` is a sidecar, not source code. It is never loaded by the runtime.

- `work.originalSha256` binds the note to the published build.
- `symbols[]` describes classes, configs, functions and UI components.
- `flows[]` describes boot, input, per-frame, space, auto and UI order.
- `visualMap[]` maps code symbols to visible parts.
- `events[]` maps browser events to handlers.
- `line` numbers refer to `semantic/assets/homing-kWX1lWpQ.js`; the browser
  switches the left pane to that file in interpretation mode.

`../symbols/day17.json` is the alias table with raw/semantic names and lines.
`../maps/day17.json` maps each top-level alias back to a byte offset in
`originals/assets/homing-kWX1lWpQ.js`.

If the original or semantic file changes, regenerate the JSON instead of
editing annotations by hand.
