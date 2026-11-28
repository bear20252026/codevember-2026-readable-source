# Read-only interpretation layer

`day11.json` … `day26.json` are sidecars, not source code. They are never loaded by the runtime.

- `work.originalSha256` binds each note to the published build.
- `symbols[]` describes the entry, main class, configs and UI components.
- `flows[]` describes the boot / main / config order.
- `visualMap[]` maps code symbols to visible parts.
- `events[]` lists browser events that could be extracted from the semantic entry.
- `line` numbers refer to `semantic/assets/<entry>`; the browser switches the left pane to that file in interpretation mode.

`../symbols/dayX.json` is the alias table with raw/semantic names and lines.
`../maps/dayX.json` maps each top-level alias back to a byte offset in
`originals/assets/<entry>`.

Day17 keeps the deeper manual annotation: 21 symbols, 6 flows, 6 visual maps and 6 events.
The other 15 cover every non-helper top-level symbol in the entry module, plus real call edges, flows, visual maps and extractable browser events. Function bodies still keep compiler short names. No annotation changes the runtime.

If the original or semantic file changes, regenerate the JSON instead of
editing annotations by hand.
