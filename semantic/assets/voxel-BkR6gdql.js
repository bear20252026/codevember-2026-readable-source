/*
 * Codevember 2026 · Voxel valley · semantic naming layer
 * Original production module: voxel-BkR6gdql.js
 * Original SHA-256: 3b7300986f01a721151355aa75dd6697c58375c03b48cfd3c26144d65463b9f5
 * This is NOT a reconstruction. It is the published build, deobfuscated,
 * formatted and given 8 top-level aliases.
 * Local compiler names remain. No business logic, numeric data, strings,
 * asset URLs, statement order or rendering code was changed.
 * Byte-for-byte original: originals/voxel-BkR6gdql.js.
 */
import {
  r as s,
  aV as J,
  j as e,
  aW as Q,
  bb as O,
  bc as R,
  bd as V,
  bZ as A,
  b_ as D,
  aX as ee,
  c$ as te,
} from "./codevember-DZnWM2p0.js";
import {
  S as K,
  T as H,
  L as se,
  V as ne,
  M as ae,
  d as oe,
  B as re,
} from "./voxel-scene-Czw5idom.js";
import "./OrbitControls-DcJEWO65.js";
import "./cloud-noise-7u1VXvl-.js";
import "./three.module-DuJ7aB0h.js";
import "./data-url-C7upSYRT.js";
import "./device-BjAlnH9D.js";
const VOXEL_SIZE = 64;
const VALLEYS = [
  {
    name: "Serpent Valley",
    about:
      "A river twists down a valley between steep wooded spurs, fed from the ridges.",
    face: 2,
    x: 326,
    y: 436,
    cells: VOXEL_SIZE,
  },
  {
    name: "Under the Crags",
    about:
      "Bare rock on the heights, the forest below, and a river finding its way round them.",
    face: 0,
    x: 196,
    y: 456,
    cells: VOXEL_SIZE,
  },
  {
    name: "The Coil",
    about:
      "Tight bends crowding one another on low ground, a range rising behind.",
    face: 4,
    x: 456,
    y: 126,
    cells: VOXEL_SIZE,
  },
  {
    name: "The Wide Bends",
    about:
      "One broad river swinging from side to side as it crosses the forest, hills on either hand.",
    face: 0,
    x: 112,
    y: 160,
    cells: VOXEL_SIZE,
  },
  {
    name: "Rock Reach",
    about:
      "A river winding through the woods between hills, granite breaking through on the heights.",
    face: 2,
    x: 200,
    y: 392,
    cells: VOXEL_SIZE,
  },
  {
    name: "The Crater Lake",
    about:
      "The volcano from the tour: a cone of forest and bare rock five hundred metres high, a lake in its crater, the land round its foot.",
    face: 3,
    x: 734,
    y: 491,
    cells: 84,
    mostRelief: 62,
  },
  {
    name: "Granite Ridge",
    about:
      "A long ridge of bare granite over the forest, and a river running the length of its foot.",
    face: 2,
    x: 640,
    y: 456,
    cells: VOXEL_SIZE,
  },
];
const formatCount = (a) => Math.round(a).toLocaleString("en-GB");
const formatLatitude = (a, k, r) =>
  `${Math.abs(a).toFixed(1)}° ${a >= 0 ? k : r}`;
const VOXEL_HINTS = [
  {
    keys: ["drag"],
    does: "Turn",
  },
  {
    keys: ["scroll"],
    does: "Come closer",
  },
  {
    keys: ["←", "→"],
    does: "Another place",
  },
  {
    keys: ["Space"],
    does: "Pause",
  },
];
const SURFACE_NAMES = K.map((a) => a.name);
const TIME_NAMES = H.map((a) => a.name);
function VoxelApp() {
  const a = s.useRef(null);
  const k = s.useRef(null);
  const [r, v] = s.useState(0);
  const [o, M] = s.useState(null);
  const [X, $] = s.useState(null);
  const [E, N] = s.useState(false);
  const [L, G] = s.useState(1);
  const [T, q] = s.useState(1);
  const [U, y] = s.useState(false);
  const [h, _] = s.useState(false);
  const [w, S] = s.useState(false);
  const [j, Y] = s.useState(null);
  const C = s.useRef(null);
  const F = s.useRef(null);
  const { mount: Z, error: z } = J(
    {
      background: re,
      post: oe,
      maxPixelRatio: ae,
    },
    (t) => {
      const n = new ne(t, {
        made: (l) => {
          M(l);
          $(null);
        },
        failed: $,
        input: () => y(true),
      });
      a.current = n;
      _(true);
      return () => {
        _(false);
        n.dispose();
        a.current = null;
      };
    },
  );
  s.useEffect(() => {
    if (a.current) {
      M(null);
      a.current.show(VALLEYS[r]);
    }
  }, [r, h]);
  s.useEffect(() => {
    if (a.current) {
      a.current.paused = E;
    }
  }, [E, h]);
  s.useEffect(() => {
    var t;
    if ((t = a.current) != null) {
      t.setDeck(k.current);
    }
  }, [h]);
  s.useEffect(() => {
    var t;
    if ((t = a.current) != null) {
      t.setCover(K[L].cover);
    }
  }, [L, h]);
  s.useEffect(() => {
    var t;
    if ((t = a.current) != null) {
      t.setTime(H[T].at);
    }
  }, [T, h]);
  s.useEffect(() => {
    if (!w) {
      return;
    }
    let t = 0;
    const n = () => {
      var B;
      t = requestAnimationFrame(n);
      const i = (B = C.current) == null ? undefined : B.getBoundingClientRect();
      if (!i) {
        return;
      }
      const c = Math.min(Math.max(i.width, 220), innerWidth - 16);
      const p = Math.min(
        Math.max(8, i.left + i.width / 2 - c / 2),
        innerWidth - 8 - c,
      );
      const g = innerHeight - i.top + 6;
      Y((x) =>
        x && x.left === p && x.width === c && x.bottom === g
          ? x
          : {
              left: p,
              width: c,
              bottom: g,
            },
      );
    };
    n();
    const l = (i) => {
      var p;
      var g;
      const c = i.target;
      if (
        ((p = F.current) == null || !p.contains(c)) &&
        ((g = C.current) == null || !g.contains(c))
      ) {
        S(false);
      }
    };
    const I = (i) => {
      if (i.key === "Escape") {
        S(false);
      }
    };
    addEventListener("pointerdown", l);
    addEventListener("keydown", I);
    return () => {
      cancelAnimationFrame(t);
      removeEventListener("pointerdown", l);
      removeEventListener("keydown", I);
    };
  }, [w]);
  const f = s.useCallback((t) => {
    v((n) => (n + t + VALLEYS.length) % VALLEYS.length);
    y(true);
  }, []);
  s.useEffect(() => {
    const t = (n) => {
      if (!(n.target instanceof HTMLInputElement)) {
        if (n.key === "ArrowRight") {
          f(1);
        } else if (n.key === "ArrowLeft") {
          f(-1);
        } else if (n.key === " ") {
          n.preventDefault();
          N((l) => !l);
        } else if (/^[1-9]$/.test(n.key)) {
          const l = Number(n.key) - 1;
          if (l < VALLEYS.length) {
            v(l);
          }
        }
      }
    };
    addEventListener("keydown", t);
    return () => removeEventListener("keydown", t);
  }, [f]);
  const m = VALLEYS[r];
  const P = o
    ? `./?lat=${o.lat.toFixed(3)}&lon=${o.lon.toFixed(3)}&alt=40&tilt=55`
    : null;
  return e.jsx(Q, {
    slug: "voxel",
    stage: Z,
    error: z ?? X,
    loading: o ? null : `Building ${m.name}`,
    controls: VOXEL_HINTS,
    touched: U,
    deckRef: k,
    info: e.jsx(te, {
      id: r,
      swatch: "#86c995",
      name: m.name,
      epithet: o
        ? `${formatLatitude(o.lat, "N", "S")} · ${formatLatitude(o.lon, "E", "W")}`
        : "On the planet",
      about: e.jsxs(e.Fragment, {
        children: [
          m.about,
          " Cut from the planet on the front page, a square",
          " ",
          o ? `${formatCount(o.acres)} acres` : "",
          " across: its ground, river and forest as the generator made them, built in voxels.",
          P &&
            e.jsxs(e.Fragment, {
              children: [
                " ",
                e.jsx("a", {
                  href: P,
                  children: "See it on the planet",
                }),
              ],
            }),
        ],
      }),
      facts: [
        ["Highest", o ? `${formatCount(o.highestMetres)} m` : "…"],
        ["Lowest", o ? `${formatCount(o.lowest)} m` : "…"],
        ["Trees", o ? formatCount(o.trees) : "…"],
        ["Voxels", o ? formatCount(o.voxels) : "…"],
      ],
    }),
    dockLabel: "Places",
    dock: e.jsxs(e.Fragment, {
      children: [
        e.jsx(O, {
          icon: e.jsx(R, {
            d: V.prev,
          }),
          tip: "The place before · ←",
          onClick: () => f(-1),
        }),
        e.jsxs("button", {
          type: "button",
          ref: C,
          className: "ctl picker",
          onClick: () => S((t) => !t),
          "aria-haspopup": "listbox",
          "aria-expanded": w,
          "aria-label": `${m.name}: all the places`,
          children: [
            e.jsx("span", {
              className: "ctl__dot",
              style: {
                background: "#86c995",
              },
            }),
            e.jsx("span", {
              className: "picker__name",
              children: m.name,
            }),
            e.jsxs("span", {
              className: "picker__count",
              children: [r + 1, "/", VALLEYS.length],
            }),
            e.jsx(R, {
              d: "M6 8l4 4 4-4",
            }),
          ],
        }),
        e.jsx(O, {
          icon: e.jsx(R, {
            d: V.next,
          }),
          tip: "The next place · →",
          onClick: () => f(1),
        }),
        !se &&
          e.jsxs(e.Fragment, {
            children: [
              e.jsx(A, {}),
              e.jsx(D, {
                label: "Clouds",
                options: SURFACE_NAMES,
                value: L,
                onChange: G,
              }),
            ],
          }),
        e.jsx(A, {}),
        e.jsx(D, {
          label: "Time of day",
          options: TIME_NAMES,
          value: T,
          onChange: (t) => {
            q(t);
            y(true);
          },
        }),
        e.jsx(A, {}),
        e.jsx(ee, {
          paused: E,
          onToggle: () => N((t) => !t),
        }),
      ],
    }),
    children:
      w &&
      j &&
      e.jsx("ul", {
        className: "places pane",
        role: "listbox",
        "aria-label": "Places",
        ref: F,
        style: {
          left: j.left,
          width: j.width,
          bottom: j.bottom,
        },
        children: VALLEYS.map((t, n) =>
          e.jsx(
            "li",
            {
              children: e.jsxs("button", {
                type: "button",
                role: "option",
                "aria-selected": r === n,
                className: `ctl${r === n ? " is-on" : ""}`,
                onClick: () => {
                  v(n);
                  y(true);
                  S(false);
                },
                children: [
                  e.jsx("span", {
                    className: "places__num",
                    children: n + 1,
                  }),
                  t.name,
                ],
              }),
            },
            t.name,
          ),
        ),
      }),
  });
}
export { VoxelApp as default };
