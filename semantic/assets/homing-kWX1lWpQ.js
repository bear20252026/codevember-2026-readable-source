/*
 * Codevember 2026 · Homing · semantic naming sample
 * Original production module: homing-kWX1lWpQ.js
 * Original SHA-256: 41b68b3c994ec87140439af55f091c21da029832ea67ac43f8adbc7fd6f559a7
 * This is NOT a reconstruction. It is the published build, deobfuscated and
 * formatted, with 62 top-level identifiers renamed to domain-readable aliases.
 * Local variable names are still the compiler's short names. No business logic,
 * numeric data, asset URLs, order of operations or rendering code was changed.
 * The byte-for-byte original remains in originals/homing-kWX1lWpQ.js.
 */
var nativeDefineProperty = Object.defineProperty;
var definePropertyValue = (l, t, s) =>
  t in l
    ? nativeDefineProperty(l, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: s,
      })
    : (l[t] = s);
var defineField = (l, t, s) =>
  definePropertyValue(l, typeof t != "symbol" ? t + "" : t, s);
import {
  j as v,
  r as Y,
  d4 as ja,
  d5 as jo,
  d6 as K,
  d7 as Ks,
  d8 as eo,
  d9 as rr,
  da as hr,
  C as R,
  bW as Vt,
  am as Ot,
  aK as ss,
  Q as B,
  X as G,
  a7 as Hs,
  i as O,
  B as Ea,
  v as A,
  a4 as us,
  a3 as zt,
  d as Dt,
  y as C,
  z as H,
  b0 as ct,
  ab as rs,
  aL as pt,
  u as T,
  a6 as b,
  aq as ye,
  R as hs,
  a5 as Qs,
  ak as Rt,
  db as de,
  p as ts,
  x as St,
  dc as Oi,
  dd as La,
  ae as bt,
  aN as ji,
  c as xt,
  aZ as Rs,
  bE as Q,
  aM as ht,
  aJ as es,
  be as q,
  aR as Et,
  m as I,
  ad as Fe,
  o as wt,
  e as it,
  aa as lr,
  V as Ca,
  cY as Uo,
  cX as cr,
  W as X,
  de as ur,
  D as we,
  aO as hn,
  df as qo,
  dg as Fa,
  cL as Ht,
  aU as U,
  c7 as Wi,
  bq as kt,
  cq as dr,
  as as qt,
  U as mr,
  dh as ln,
  c0 as Ra,
  g as Jt,
  cJ as fr,
  cR as pr,
  cO as yr,
  q as wr,
  A as gt,
  al as ls,
  $ as bs,
  b7 as tt,
  b2 as ge,
  b6 as gr,
  bf as oo,
  aQ as ot,
  a$ as Wo,
  di as xr,
  n as br,
  dj as Do,
  dk as Mr,
  b5 as vr,
  aG as kr,
  cK as zr,
  aE as Ar,
  H as Sr,
  dl as Nr,
  cr as Ir,
  cs as Tr,
  dm as io,
  aV as Or,
  aW as jr,
} from "./codevember-DZnWM2p0.js";
import { i as be } from "./device-BjAlnH9D.js";
import { C as Er } from "./cloud-sea-BCK2p5ns.js";
import { P as Gi, S as cn } from "./planets-CRzqTkK0.js";
import { c as Lr } from "./surface-maker-Ckf5nmvY.js";
import { S as Cr, W as no, G as un, A as Fr } from "./bodies-B2v3WFcI.js";
import "./cloud-noise-7u1VXvl-.js";
function AutoPigeonNotice() {
  return v.jsxs("div", {
    className: "pigeon__auto",
    role: "status",
    children: [
      v.jsx("b", {
        className: "pigeon__auto-title",
        children: "Auto pigeon",
      }),
      v.jsxs("span", {
        className: "pigeon__auto-says",
        children: [
          "Flying itself.",
          " ",
          v.jsx("span", {
            className: "pigeon__keys--desk",
            children: "Click or press a key",
          }),
          v.jsx("span", {
            className: "pigeon__keys--touch",
            children: "Tap",
          }),
          " to take over",
        ],
      }),
    ],
  });
}
const INK = "#15131b";
const LONG_WORD_LIMIT = 16;
function isLongWord(l) {
  var t;
  return (
    l.kind === "say" &&
    (((t = l.word) == null ? undefined : t.length) ?? 0) > LONG_WORD_LIMIT
  );
}
function createSeededRandom(l) {
  let t = l >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let s = t;
    s = Math.imul(s ^ (s >>> 15), s | 1);
    s ^= s + Math.imul(s ^ (s >>> 7), s | 61);
    return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
  };
}
const fixed1 = (l) => l.toFixed(1);
function CrashCaption({
  id: l,
  x: t,
  y: s,
  word: e = "CRASH!",
  kind: o = "crash",
}) {
  const i = Y.useId();
  const n = o === "crash";
  const r = isLongWord({
    word: e,
    kind: o,
  });
  const h = Y.useMemo(() => {
    const a = createSeededRandom(l * 7919 + 13);
    const u = t * 100;
    const d = s * 100;
    const f = [0].map(() => {
      let z = "";
      for (let k = 0; k < 60; k++) {
        const j = ((k + a()) / 60) * Math.PI * 2;
        const E = 22 + a() * 24;
        const S = 0.0015 + a() * a() * 0.008;
        const L = 170;
        z += `M${fixed1(u + Math.cos(j) * E)} ${fixed1(d + Math.sin(j) * E)}L${fixed1(u + Math.cos(j - S) * L)} ${fixed1(d + Math.sin(j - S) * L)}L${fixed1(u + Math.cos(j + S) * L)} ${fixed1(d + Math.sin(j + S) * L)}Z`;
      }
      return z;
    });
    const m = 17;
    const p = [];
    for (let M = 0; M < m * 2; M++) {
      const z = ((M + (a() - 0.5) * 0.5) / (m * 2)) * Math.PI * 2;
      const k =
        o === "say"
          ? M % 2
            ? 0.8 + a() * 0.03
            : 0.9 + a() * 0.06
          : M % 2
            ? 0.63 + a() * 0.07
            : 0.84 + a() * 0.3;
      p.push(
        `${fixed1(Math.cos(z) * 172 * k)},${fixed1(Math.sin(z) * 98 * k)}`,
      );
    }
    let y = 0;
    const x = Math.min(1.25, 6 / e.length);
    const w = [...e].map((M) => {
      const z = (a() - 0.5) * 16;
      const k = {
        ch: M,
        size: (84 + a() * 22) * x,
        dy: z - y,
        turn: (a() - 0.5) * 13,
      };
      y = z;
      return k;
    });
    const g = a() < 0.5 ? -1 : 1;
    return {
      lines: f,
      burst: p.join(" "),
      letters: w,
      left: Math.min(74, Math.max(26, u + g * (8 + a() * 8))),
      top: Math.min(60, Math.max(24, d - 30)),
      tilt: -g * (4 + a() * 7),
    };
  }, [l, t, s, e, o]);
  if (r) {
    return v.jsx("div", {
      className: "pigeon__crash",
      role: "status",
      children: v.jsx("div", {
        className: "pigeon__caption",
        style: {
          left: `${t * 100}%`,
          top: `max(92px, ${s * 100}%)`,
        },
        children: e,
      }),
    });
  } else {
    return v.jsxs("div", {
      className: "pigeon__crash",
      role: "status",
      "aria-label": e,
      children: [
        n &&
          v.jsx("div", {
            className: "pigeon__flash",
          }),
        n &&
          v.jsx("svg", {
            className: "pigeon__lines",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            "aria-hidden": "true",
            children: v.jsx("path", {
              d: h.lines[0],
            }),
          }),
        v.jsx("div", {
          className: `pigeon__bang pigeon__bang--${o}`,
          style: {
            left: `${h.left}%`,
            top: `${h.top}%`,
            "--tilt": `${h.tilt}deg`,
          },
          children: v.jsxs("svg", {
            viewBox: "-215 -135 430 270",
            "aria-hidden": "true",
            children: [
              v.jsxs("defs", {
                children: [
                  v.jsx("pattern", {
                    id: `${i}tone`,
                    width: "7",
                    height: "7",
                    patternUnits: "userSpaceOnUse",
                    patternTransform: "rotate(38)",
                    children: v.jsx("circle", {
                      cx: "3.5",
                      cy: "3.5",
                      r: "1.4",
                      fill: INK,
                    }),
                  }),
                  v.jsxs("linearGradient", {
                    id: `${i}fade`,
                    x1: "0.2",
                    y1: "0.1",
                    x2: "0.9",
                    y2: "1",
                    children: [
                      v.jsx("stop", {
                        offset: "0.42",
                        stopColor: "#fff",
                        stopOpacity: "0",
                      }),
                      v.jsx("stop", {
                        offset: "1",
                        stopColor: "#fff",
                        stopOpacity: "1",
                      }),
                    ],
                  }),
                  v.jsx("mask", {
                    id: `${i}mask`,
                    children: v.jsx("rect", {
                      x: "-215",
                      y: "-135",
                      width: "430",
                      height: "270",
                      fill: `url(#${i}fade)`,
                    }),
                  }),
                  v.jsx("clipPath", {
                    id: `${i}clip`,
                    children: v.jsx("polygon", {
                      points: h.burst,
                    }),
                  }),
                ],
              }),
              v.jsx("polygon", {
                className: "pigeon__drop",
                points: h.burst,
                transform: "translate(5 6)",
              }),
              v.jsx("polygon", {
                className: "pigeon__burst",
                points: h.burst,
              }),
              v.jsx("g", {
                className: "pigeon__tone",
                clipPath: `url(#${i}clip)`,
                mask: `url(#${i}mask)`,
                children: v.jsx("rect", {
                  x: "-215",
                  y: "-135",
                  width: "430",
                  height: "270",
                  fill: `url(#${i}tone)`,
                }),
              }),
              v.jsx("text", {
                className: "pigeon__word",
                x: "0",
                y: "32",
                textAnchor: "middle",
                children: h.letters.map((a, u) =>
                  v.jsx(
                    "tspan",
                    {
                      fontSize: fixed1(a.size),
                      dy: fixed1(a.dy),
                      rotate: fixed1(a.turn),
                      children: a.ch,
                    },
                    u,
                  ),
                ),
              }),
            ],
          }),
        }),
      ],
    });
  }
}
function createCellRandom(l, t, s) {
  let e = (Math.imul(l, 374761393) ^ Math.imul(t, 668265263) ^ s) >>> 0;
  return () => {
    e = Math.imul(e ^ (e >>> 13), 1274126177) >>> 0;
    e = (e ^ (e >>> 16)) >>> 0;
    return e / 4294967296;
  };
}
const CELL_SIZE = 130;
const CELL_HEIGHT = 43;
function findAmbient(l, t) {
  const s = createCellRandom(l, t, 32350);
  if (s() > 0.46) {
    return null;
  }
  const e = (l + 0.2 + s() * 0.6) * CELL_SIZE;
  const o = (t + 0.2 + s() * 0.6) * CELL_SIZE;
  return {
    x: e,
    y: K(e, o),
    z: o,
    r: 12 + s() * 6,
    rise: 17 + s() * 6,
  };
}
function findAmbientAt(l, t, s) {
  const e = findAmbient(Math.floor(l / CELL_SIZE), Math.floor(s / CELL_SIZE));
  if (!e) {
    return 0;
  }
  const o = Math.hypot(l - e.x, s - e.z);
  if (o >= e.r || t > CELL_HEIGHT) {
    return 0;
  }
  const i = 1 - smooth01((o / e.r - 0.45) / 0.55);
  const n =
    smooth01((t - e.y - 0.5) / 3) * (1 - smooth01((t - CELL_HEIGHT + 9) / 9));
  return e.rise * i * n;
}
const smooth01 = (l) => {
  const t = Math.min(1, Math.max(0, l));
  return t * t * (3 - t * 2);
};
const SCENE_DENSITY = {
  sheep: 1,
  homesteads: 1,
  cosmonauts: 0,
};
const SITE_CELL = 11;
function findSite(l, t) {
  var r;
  var h;
  const s = createCellRandom(l, t, 23534);
  const e = (l + 0.17 + s() * 0.66) * SITE_CELL;
  const o = (t + 0.17 + s() * 0.66) * SITE_CELL;
  const i =
    Math.sin(e * 0.019 + 2.1) * Math.sin(o * 0.0157 + 0.4) +
    Math.sin(e * 0.051 - o * 0.043) * 0.3;
  const n = smooth01((i - 0.45) / 0.25);
  if (
    s() > (0.003 + n * 0.42) * SCENE_DENSITY.sheep ||
    ja(e, o) > 0.05 ||
    ((h = (r = jo).at) != null && h.call(r, e, o)) ||
    K(e, o) < Ks.sea + 0.5
  ) {
    return null;
  }
  for (let a = Math.round((o - 3) / eo); a <= Math.round((o + 3) / eo); a++) {
    for (let u = Math.round((e - 3) / eo); u <= Math.round((e + 3) / eo); u++) {
      const d = rr(u, a);
      if (d && Math.hypot(d.x - e, d.z - o) < 3) {
        return null;
      }
    }
  }
  return {
    i: l,
    j: t,
    x: e,
    y: K(e, o),
    z: o,
    size: 1.45 + s() * 0.45,
    turn: s(),
    dice: s(),
    black: s() < 0.085,
  };
}
function findSiteAt(l, t, s) {
  const e = findSite(Math.floor(l / SITE_CELL), Math.floor(s / SITE_CELL));
  if (!e) {
    return null;
  }
  const o = l - e.x;
  const i = t - (e.y + e.size * 0.8);
  const n = s - e.z;
  const r = e.size * 1.3;
  if (o * o + i * i * 0.8 + n * n < r * r) {
    return e;
  } else {
    return null;
  }
}
const ZERO = 0;
const WORLD_SIZE = 240;
function findRidge(l, t) {
  var n;
  var r;
  if (SCENE_DENSITY.cosmonauts <= 0) {
    return null;
  }
  const s = createCellRandom(l, t, 49246);
  if (s() > SCENE_DENSITY.cosmonauts * 0.3) {
    return null;
  }
  const e = (l + 0.2 + s() * 0.6) * WORLD_SIZE;
  const o = (t + 0.2 + s() * 0.6) * WORLD_SIZE;
  const i = K(e, o);
  if (i < Ks.sea + 0.5 || ((r = (n = jo).at) != null && r.call(n, e, o))) {
    return null;
  } else {
    return {
      i: l,
      j: t,
      x: e,
      y: i,
      z: o,
      turn: s(),
      dice: s(),
      ...(() => {
        const h = SCENE_DENSITY.cosmonauts >= 1 && s() < ZERO * 0.32;
        return {
          golfer: h,
          flag: !h && s() < 0.55,
        };
      })(),
    };
  }
}
const HOME_LAND = {
  name: "Home",
  land: {
    relief: 1,
    crest: 0,
    woods: 1,
    lone: 1,
  },
  turf: ["#3c8128", "#9fb646", "#c9b458"],
  blade: 1,
  bloom: 1,
  petals: ["#f2efe0", "#ffbd10", "#f24d80", "#6b57f2"],
  crowns: ["#2a6322", "#5c8f2a", "#8a8f2a"],
  bark: "#4a3a2c",
  shallow: "#2a9c9a",
  deep: "#0a3a5a",
  seaGlow: 0,
  cracks: "#ff5a14",
  crackGlow: 0,
  grain: 0,
  far: {
    sea: "#0a454f",
    deep: "#020a26",
    woods: "#0a260b",
    dry: "#805c2b",
    snow: "#ebf0f7",
    wetter: 0,
    seaGlow: 0,
    weather: "#edeff5",
    cover: 1,
  },
  sky: {},
  clouds: 0.5,
  air: 1,
  mist: 1,
  stars: 0,
  sheep: 1,
  homesteads: 0,
};
const LAND_PRESETS = {
  verdance: {
    ...HOME_LAND,
    mist: 0.5,
    homesteads: 1,
  },
  ember: {
    ...HOME_LAND,
    name: "Ember",
    land: {
      relief: 1.1,
      crest: 0.35,
      sea: -5.5,
      terrace: 0.06,
      craters: 0.2,
      woods: 0.12,
      lone: 0.4,
    },
    turf: ["#231716", "#3d2b28", "#5e4033"],
    blade: 0,
    bloom: 0,
    crowns: ["#2a1a16", "#45251a", "#7a3216"],
    bark: "#140d0b",
    shallow: "#d2400e",
    deep: "#ffa23a",
    seaGlow: 1.3,
    cracks: "#ff5a14",
    crackGlow: 1.1,
    grain: 0.5,
    far: {
      sea: "#ff5a18",
      deep: "#ffa040",
      woods: "#1a1210",
      dry: "#3a2622",
      snow: "#5a4a46",
      wetter: 0.06,
      seaGlow: 0.9,
      weather: "#4a3a36",
      cover: 0.6,
    },
    sky: {
      zenith: ["#2e1410", 0.9, 0.3],
      horizon: ["#e0642c", 0.8, 0.55],
      under: ["#4a2420", 0.8, 0.45],
      skyLight: ["#c06a4a", 0.6],
      bounce: ["#ff6428", 0.65],
      sunColour: ["#ffae78", 0.4],
    },
    clouds: 0.32,
    air: 0.55,
    mist: 1.3,
    sheep: 0,
  },
  saffra: {
    ...HOME_LAND,
    name: "Saffra",
    land: {
      relief: 1.05,
      crest: 0.85,
      sea: -5.5,
      woods: 0,
      lone: 0.3,
    },
    turf: ["#b25f38", "#d99a62", "#f0c890"],
    blade: 0,
    bloom: 0,
    crowns: ["#5e6e34", "#7f8446", "#a08a4a"],
    bark: "#5a3a24",
    shallow: "#efe7d8",
    deep: "#ddd0bb",
    grain: 1,
    far: {
      sea: "#d8cbb5",
      deep: "#c8b8a0",
      woods: "#7a4a2a",
      dry: "#a0522d",
      snow: "#f0e8e0",
      wetter: -0.12,
      seaGlow: 0,
      weather: "#e8c8a8",
      cover: 0.3,
    },
    sky: {
      zenith: ["#b98463", 0.55],
      horizon: ["#f2b98e", 0.55],
      under: ["#a07050", 0.55],
      skyLight: ["#d6a27e", 0.55],
      bounce: ["#c47042", 0.65],
      sunColour: ["#ffe0c0", 0.2],
    },
    clouds: 0.12,
    air: 0.8,
    mist: 0.3,
    sheep: 0.35,
  },
  thalassa: {
    ...HOME_LAND,
    name: "Thalassa",
    land: {
      relief: 1.1,
      crest: 0,
      sea: -6.5,
      woods: 1.4,
      lone: 2.2,
    },
    turf: ["#2a9a3a", "#78c84a", "#c6e070"],
    blade: 1.25,
    bloom: 2.6,
    petals: ["#ffffff", "#ff9a20", "#ff3a5a", "#ff66c8"],
    crowns: ["#16722a", "#38a03e", "#2a8a5a"],
    bark: "#4a3424",
    shallow: "#2ad2c4",
    deep: "#0a4f92",
    far: {
      sea: "#18a8c0",
      deep: "#063a7a",
      woods: "#0a5a1a",
      dry: "#6aa040",
      snow: "#e8f0f0",
      wetter: 0.32,
      seaGlow: 0,
      weather: "#ffffff",
      cover: 1.1,
    },
    sky: {
      zenith: ["#1888e0", 0.4],
      horizon: ["#a8eaf2", 0.4],
      skyLight: ["#a0d8f0", 0.3],
      bounce: ["#60c0a0", 0.4],
    },
    clouds: 0.6,
    mist: 0.8,
    sheep: 0.6,
    homesteads: 0.7,
  },
  rime: {
    ...HOME_LAND,
    name: "Rime",
    land: {
      relief: 1.1,
      crest: 0.2,
      sea: -6,
      terrace: 0.08,
      woods: 0.8,
      lone: 1,
    },
    turf: ["#bccde4", "#e6eefa", "#ffffff"],
    blade: 0.35,
    bloom: 0.35,
    petals: ["#a8d4ff", "#ffffff", "#c4a8ff", "#86f0ff"],
    crowns: ["#c4d6ea", "#f4f8ff", "#9db6d2"],
    bark: "#55606e",
    shallow: "#a6dcf2",
    deep: "#3c78b0",
    grain: 0.3,
    far: {
      sea: "#a0c8e0",
      deep: "#5a88b0",
      woods: "#8aa0b8",
      dry: "#c8d8e8",
      snow: "#ffffff",
      wetter: 0,
      seaGlow: 0,
      weather: "#eef4ff",
      cover: 0.5,
    },
    sky: {
      zenith: ["#5a8ad0", 0.3],
      horizon: ["#d0e8ff", 0.4],
      under: ["#a0b8d0", 0.4],
      skyLight: ["#c0d8ff", 0.4],
      bounce: ["#d0e8ff", 0.6],
      sunColour: ["#f0f4ff", 0.3],
    },
    clouds: 0.3,
    air: 1.2,
    mist: 1.4,
    sheep: 0.5,
    homesteads: 0.3,
  },
  pale: {
    ...HOME_LAND,
    name: "Pale",
    land: {
      relief: 0.7,
      crest: 0.4,
      craters: 1,
      woods: 0,
      lone: 0,
    },
    turf: ["#66666c", "#96969c", "#c4c4c8"],
    blade: 0,
    bloom: 0,
    grain: 0.8,
    far: {
      sea: "#3a3a40",
      deep: "#2a2a30",
      woods: "#5a5a60",
      dry: "#7a7a80",
      snow: "#d0d0d4",
      wetter: -1,
      seaGlow: 0,
      weather: "#ffffff",
      cover: 0,
    },
    sky: {
      zenith: ["#000000", 1],
      horizon: ["#1c1c24", 1, 0.12],
      under: ["#101014", 1, 0.12],
      skyLight: ["#5a5a6a", 0.8, 0.45],
      bounce: ["#808088", 0.5],
      sunColour: ["#fffaf2", 1],
    },
    clouds: 0,
    air: 4,
    mist: 0,
    stars: 1,
    sheep: 0.12,
    cosmonauts: 1,
  },
  aurel: {
    ...HOME_LAND,
    name: "Aurel",
    land: {
      relief: 1.15,
      crest: 0,
      woods: 0,
      lone: 0,
    },
    turf: ["#b98a5a", "#f2e6cc", "#e8d3a8"],
    blade: 0,
    bloom: 0,
    far: {
      sea: "#d9b98a",
      deep: "#9a6a44",
      woods: "#c0603a",
      dry: "#b98a5a",
      snow: "#f2e6cc",
      wetter: 0.2,
      seaGlow: 0,
      weather: "#f2e6cc",
      cover: 1.2,
    },
    sky: {
      zenith: ["#c09060", 0.5],
      horizon: ["#f0d8b0", 0.5],
      under: ["#a08060", 0.5],
      skyLight: ["#e0c8a0", 0.5],
      bounce: ["#d0a070", 0.6],
      sunColour: ["#fff0d0", 0.2],
    },
    clouds: 0.85,
    air: 0.7,
    mist: 1.6,
    sheep: 0,
  },
};
Object.assign(LAND_PRESETS, {
  amaranth: {
    ...HOME_LAND,
    name: "Amaranth",
    land: {
      relief: 1.05,
      crest: 0.1,
      sea: -6.5,
      woods: 1.2,
      lone: 1.4,
    },
    turf: ["#8a2a7a", "#c45aa8", "#f0a0c8"],
    blade: 1.1,
    bloom: 1.8,
    petals: ["#ffe9a8", "#7af0e0", "#ffffff", "#ffb020"],
    crowns: ["#0f6a6a", "#1fa08a", "#3ac0b0"],
    bark: "#2a2238",
    shallow: "#58d0c8",
    deep: "#1a3a7a",
    far: {
      sea: "#2a8aa0",
      deep: "#141e5a",
      woods: "#0f5a5e",
      dry: "#a04a8e",
      snow: "#f6e8f4",
      wetter: 0.15,
      seaGlow: 0,
      weather: "#ffe8f4",
      cover: 0.9,
    },
    sky: {
      zenith: ["#5a3aa8", 0.5],
      horizon: ["#ffc0a8", 0.55],
      under: ["#a07090", 0.5],
      skyLight: ["#d0a8e8", 0.45],
      bounce: ["#c060a0", 0.5],
      sunColour: ["#ffe0d0", 0.25],
    },
    clouds: 0.45,
    sheep: 0.8,
  },
  brimstone: {
    ...HOME_LAND,
    name: "Brimstone",
    land: {
      relief: 1.1,
      crest: 0.5,
      sea: -6,
      terrace: 0.1,
      craters: 0.2,
      woods: 0.1,
      lone: 0.3,
    },
    turf: ["#6a5a1a", "#a8922a", "#d8c85a"],
    blade: 0,
    bloom: 0,
    crowns: ["#3a3418", "#5a4a1e", "#7a6a2a"],
    bark: "#1e1a10",
    shallow: "#c8e03a",
    deep: "#7aa81a",
    seaGlow: 0.7,
    cracks: "#e8ff5a",
    crackGlow: 0.5,
    grain: 0.7,
    far: {
      sea: "#b8d82a",
      deep: "#7a9a18",
      woods: "#3a3414",
      dry: "#8a7424",
      snow: "#e8e0a0",
      wetter: -0.05,
      seaGlow: 0.5,
      weather: "#d8d090",
      cover: 0.8,
    },
    sky: {
      zenith: ["#6a6a2a", 0.7, 0.6],
      horizon: ["#e0d070", 0.7],
      under: ["#7a7030", 0.7],
      skyLight: ["#c8c070", 0.6],
      bounce: ["#b0a030", 0.6],
      sunColour: ["#fff0a0", 0.4],
    },
    clouds: 0.4,
    air: 0.6,
    mist: 1.5,
    sheep: 0,
  },
  noctis: {
    ...HOME_LAND,
    name: "Noctis",
    land: {
      relief: 1.05,
      crest: 0.15,
      sea: -6.5,
      woods: 0.9,
      lone: 1.2,
    },
    turf: ["#0c1a22", "#12303a", "#1c4a50"],
    blade: 0.9,
    bloom: 2.4,
    petals: ["#5af0ff", "#a0ffb0", "#ff7af0", "#fff8a0"],
    crowns: ["#0a2a30", "#0f4a4a", "#18686a"],
    bark: "#06090c",
    shallow: "#2af0e0",
    deep: "#0a5a8a",
    seaGlow: 1.1,
    cracks: "#4affe8",
    crackGlow: 0.6,
    grain: 0.2,
    far: {
      sea: "#18c8c0",
      deep: "#0a4a7a",
      woods: "#082028",
      dry: "#12303a",
      snow: "#3a6a78",
      wetter: 0.1,
      seaGlow: 0.8,
      weather: "#20405a",
      cover: 0.5,
    },
    sky: {
      zenith: ["#04061a", 0.95, 0.25],
      horizon: ["#1a2a5a", 0.9, 0.4],
      under: ["#0a1028", 0.9, 0.3],
      skyLight: ["#3a5aa0", 0.8, 0.6],
      bounce: ["#0f4a5a", 0.7],
      sunColour: ["#a8c8ff", 0.7],
    },
    clouds: 0.2,
    air: 1.4,
    mist: 0.9,
    stars: 0.9,
    sheep: 0.3,
  },
  aurum: {
    ...HOME_LAND,
    name: "Aurum",
    land: {
      relief: 1,
      crest: 0.05,
      sea: -7,
      woods: 1.5,
      lone: 1.6,
    },
    turf: ["#b8862a", "#e0b84a", "#f4dc8a"],
    blade: 1.1,
    bloom: 0.8,
    petals: ["#fff4d0", "#ff7a1a", "#d83a2a", "#ffd040"],
    crowns: ["#9c4a14", "#cf8418", "#e2b62c"],
    bark: "#3a2618",
    shallow: "#3a9aa8",
    deep: "#103a5a",
    far: {
      sea: "#1a5a70",
      deep: "#061a38",
      woods: "#a0401a",
      dry: "#c89a3a",
      snow: "#f4ecd8",
      wetter: 0.05,
      seaGlow: 0,
      weather: "#fff4e0",
      cover: 0.8,
    },
    sky: {
      zenith: ["#3a7ad0", 0.3],
      horizon: ["#ffe0a8", 0.45],
      skyLight: ["#f0d0a0", 0.35],
      bounce: ["#d09040", 0.5],
      sunColour: ["#ffd9a0", 0.3],
    },
    clouds: 0.35,
    mist: 1.1,
  },
  coralline: {
    ...HOME_LAND,
    name: "Coralline",
    land: {
      relief: 0.95,
      crest: 0,
      sea: -6,
      woods: 0.5,
      lone: 1.8,
    },
    turf: ["#f0a8a0", "#f8cfc0", "#fff0e0"],
    blade: 0.25,
    bloom: 1.2,
    petals: ["#ffffff", "#ff5a8a", "#ffa040", "#7ae0ff"],
    crowns: ["#1a8a4a", "#3ab060", "#7ad080"],
    bark: "#6a4a34",
    shallow: "#5aeada",
    deep: "#0a7ab0",
    grain: 0.4,
    far: {
      sea: "#28c0d0",
      deep: "#0a5a9a",
      woods: "#2a8a50",
      dry: "#f0b8a8",
      snow: "#fff4ee",
      wetter: 0.2,
      seaGlow: 0,
      weather: "#ffffff",
      cover: 0.7,
    },
    sky: {
      zenith: ["#2a9ae8", 0.4],
      horizon: ["#ffd8d0", 0.45],
      skyLight: ["#c0e0f8", 0.3],
      bounce: ["#f0a090", 0.5],
    },
    clouds: 0.4,
    mist: 0.6,
    sheep: 0.5,
  },
  onyx: {
    ...HOME_LAND,
    name: "Onyx",
    land: {
      relief: 1.1,
      crest: 0.6,
      craters: 0.5,
      terrace: 0.1,
      sea: -6.5,
      woods: 0,
      lone: 0,
    },
    turf: ["#15131c", "#262232", "#3c3650"],
    blade: 0,
    bloom: 0,
    shallow: "#d8e4ff",
    deep: "#8aa0d8",
    cracks: "#b8c8ff",
    crackGlow: 0.8,
    grain: 0.6,
    far: {
      sea: "#c0d0f0",
      deep: "#7088c0",
      woods: "#1a1824",
      dry: "#2a2636",
      snow: "#d0d8f0",
      wetter: -0.3,
      seaGlow: 0.2,
      weather: "#8a80b0",
      cover: 0.3,
    },
    sky: {
      zenith: ["#1a1038", 0.85, 0.4],
      horizon: ["#7a5ab0", 0.8, 0.6],
      under: ["#2a2048", 0.8, 0.5],
      skyLight: ["#8a78c8", 0.7, 0.8],
      bounce: ["#5a4a90", 0.6],
      sunColour: ["#e8e0ff", 0.5],
    },
    clouds: 0.1,
    air: 1.8,
    mist: 0.4,
    stars: 0.5,
    sheep: 0,
  },
  verdigris: {
    ...HOME_LAND,
    name: "Verdigris",
    land: {
      relief: 1.1,
      crest: 0.75,
      sea: -6,
      terrace: 0.06,
      woods: 0,
      lone: 0.2,
    },
    turf: ["#2a7a68", "#5ab098", "#a8d8c0"],
    blade: 0,
    bloom: 0,
    crowns: ["#7a4a2a", "#a0623a", "#c8884a"],
    bark: "#3a2418",
    shallow: "#e8a05a",
    deep: "#b0602a",
    grain: 0.9,
    far: {
      sea: "#c8804a",
      deep: "#8a4a20",
      woods: "#2a6a5a",
      dry: "#4a9a84",
      snow: "#d8f0e8",
      wetter: -0.1,
      seaGlow: 0,
      weather: "#f0d0b0",
      cover: 0.4,
    },
    sky: {
      zenith: ["#c07840", 0.55],
      horizon: ["#f8c890", 0.55],
      under: ["#a06a40", 0.55],
      skyLight: ["#e0b080", 0.5],
      bounce: ["#4a9a84", 0.55],
      sunColour: ["#ffe4c0", 0.25],
    },
    clouds: 0.15,
    air: 0.75,
    mist: 0.4,
    sheep: 0.2,
  },
  tempest: {
    ...HOME_LAND,
    name: "Tempest",
    land: {
      relief: 1.15,
      crest: 0,
      woods: 0,
      lone: 0,
    },
    turf: ["#2a5a9a", "#d8ecff", "#8ac0e8"],
    blade: 0,
    bloom: 0,
    far: {
      sea: "#6aa0d8",
      deep: "#1a3a7a",
      woods: "#f0f8ff",
      dry: "#3a6aa8",
      snow: "#e8f4ff",
      wetter: 0.2,
      seaGlow: 0,
      weather: "#e8f4ff",
      cover: 1.2,
    },
    sky: {
      zenith: ["#1a4a9a", 0.55],
      horizon: ["#b8dcff", 0.5],
      under: ["#3a6aa8", 0.5],
      skyLight: ["#a8d0f8", 0.5],
      bounce: ["#5a90d0", 0.6],
      sunColour: ["#f0f8ff", 0.2],
    },
    clouds: 0.9,
    air: 0.7,
    mist: 1.6,
    sheep: 0,
  },
  ash: {
    ...HOME_LAND,
    name: "Ash",
    land: {
      relief: 0.8,
      crest: 0.5,
      craters: 0.9,
      woods: 0,
      lone: 0,
    },
    turf: ["#2e2826", "#4a423e", "#6e645c"],
    blade: 0,
    bloom: 0,
    grain: 0.9,
    far: {
      sea: "#1e1a18",
      deep: "#141210",
      woods: "#3a3430",
      dry: "#4a423e",
      snow: "#8a807a",
      wetter: -1,
      seaGlow: 0,
      weather: "#ffffff",
      cover: 0,
    },
    sky: {
      zenith: ["#000000", 1],
      horizon: ["#1c1a18", 1, 0.12],
      under: ["#100e0c", 1, 0.12],
      skyLight: ["#6a5a52", 0.8, 0.45],
      bounce: ["#80746c", 0.5],
      sunColour: ["#fffaf2", 1],
    },
    clouds: 0,
    air: 4,
    mist: 0,
    stars: 1,
    sheep: 0,
    cosmonauts: 0.6,
  },
  frost: {
    ...HOME_LAND,
    name: "Frost",
    land: {
      relief: 0.75,
      crest: 0.3,
      craters: 0.7,
      sea: -7,
      woods: 0,
      lone: 0,
    },
    turf: ["#a8c4e0", "#dcecfa", "#ffffff"],
    blade: 0,
    bloom: 0,
    shallow: "#c8ecff",
    deep: "#6aa8d8",
    cracks: "#8ad0ff",
    crackGlow: 0.25,
    grain: 0.3,
    far: {
      sea: "#b0d8f0",
      deep: "#6a98c8",
      woods: "#c0d4e8",
      dry: "#dce8f4",
      snow: "#ffffff",
      wetter: -0.5,
      seaGlow: 0,
      weather: "#ffffff",
      cover: 0,
    },
    sky: {
      zenith: ["#000208", 1],
      horizon: ["#1a2438", 1, 0.15],
      under: ["#0c1220", 1, 0.12],
      skyLight: ["#6a80a8", 0.8, 0.5],
      bounce: ["#a0c0e0", 0.5],
      sunColour: ["#f4f8ff", 1],
    },
    clouds: 0,
    air: 4,
    mist: 0,
    stars: 1,
    sheep: 0,
    cosmonauts: 0.5,
  },
});
function fnv1a(l) {
  let t = 2166136261;
  for (const s of l) {
    t = Math.imul(t ^ s.charCodeAt(0), 16777619) >>> 0;
  }
  return () => {
    t = Math.imul(t ^ (t >>> 15), 2246822507) >>> 0;
    t = Math.imul(t ^ (t >>> 13), 3266489909) >>> 0;
    return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
  };
}
const MIST = 0.22;
function landIndex(l, t) {
  if (t === "home") {
    return 0;
  } else {
    return (fnv1a(t + l)() - 0.5) * MIST * Math.PI * 2;
  }
}
function landPreset(l, t) {
  const s = LAND_PRESETS[l] ?? HOME_LAND;
  if (t === "home") {
    return s;
  }
  const e = fnv1a(t + l);
  const o = (e() - 0.5) * MIST;
  const i = 0.85 + e() * 0.35;
  const n = new R();
  const r = {
    h: 0,
    s: 0,
    l: 0,
  };
  const h = (d) => {
    n.set(d).getHSL(r);
    n.setHSL((r.h + o + 1) % 1, Math.min(1, r.s * i), r.l);
    return `#${n.getHexString()}`;
  };
  const a = (d) => d.map(h);
  const u = {};
  for (const [d, f] of Object.entries(s.sky)) {
    u[d] = [h(f[0]), f[1]];
  }
  return {
    ...s,
    land: {
      ...s.land,
      relief: Math.min(1.15, s.land.relief * (0.8 + e() * 0.35)),
      crest: Math.min(1, Math.max(0, s.land.crest + (e() - 0.5) * 0.5)),
      terrace: e() < 0.35 ? e() * 0.12 : (s.land.terrace ?? 0),
      craters: e() < 0.3 ? 0.3 + e() * 0.7 : (s.land.craters ?? 0),
    },
    turf: a(s.turf),
    petals: a(s.petals),
    crowns: a(s.crowns),
    shallow: h(s.shallow),
    deep: h(s.deep),
    far: {
      ...s.far,
      sea: h(s.far.sea),
      deep: h(s.far.deep),
      woods: h(s.far.woods),
      dry: h(s.far.dry),
      snow: h(s.far.snow),
    },
    sky: u,
  };
}
const setLinearColor = (l, t) => {
  const s = new R(t);
  l.value.set(s.r, s.g, s.b);
};
function buildLandRelief(l, t) {
  hr({
    relief: l.land.relief,
    crest: l.land.crest,
    sea: l.land.sea ?? -1000000000,
    craters: l.land.craters ?? 0,
    terrace: l.land.terrace ?? 0,
    woods: l.land.woods,
    lone: l.land.lone,
  });
  SCENE_DENSITY.sheep = l.sheep;
  SCENE_DENSITY.homesteads = l.homesteads;
  SCENE_DENSITY.cosmonauts = l.cosmonauts ?? 0;
  const s = t.meadow.look;
  setLinearColor(s.lush, l.turf[0]);
  setLinearColor(s.pale, l.turf[1]);
  setLinearColor(s.gold, l.turf[2]);
  s.blade.value = l.blade;
  s.bloom.value = l.bloom;
  l.petals.forEach((o, i) => setLinearColor(s.petals[i], o));
  l.crowns.forEach((o, i) => setLinearColor(s.crowns[i], o));
  setLinearColor(s.bark, l.bark);
  setLinearColor(s.shallow, l.shallow);
  setLinearColor(s.deep, l.deep);
  s.seaGlow.value = l.seaGlow;
  setLinearColor(s.cracks, l.cracks);
  s.crackGlow.value = l.crackGlow;
  s.grain.value = l.grain;
  const e = t.space.look;
  setLinearColor(e.sea, l.far.sea);
  setLinearColor(e.deep, l.far.deep);
  setLinearColor(e.woods, l.far.woods);
  setLinearColor(e.dry, l.far.dry);
  setLinearColor(e.snow, l.far.snow);
  e.wetter.value = l.far.wetter;
  e.seaGlow.value = l.far.seaGlow;
  setLinearColor(e.weather, l.far.weather);
  e.cover.value = l.far.cover;
  t.cover.value = l.clouds;
}
const luminance = (l) => l.r * 0.3 + l.g * 0.59 + l.b * 0.11;
const scratchColor = new R();
function configureSky(l, t) {
  for (const [s, e] of Object.entries(t.sky)) {
    const o = l[s];
    scratchColor.set(e[0]);
    const i = luminance(scratchColor);
    const n = luminance(o);
    if (i > 0.0001) {
      scratchColor.multiplyScalar((n / i) * (e[2] ?? 1));
    } else {
      scratchColor.setRGB(0, 0, 0);
    }
    o.lerp(scratchColor, e[1]);
  }
}
const SKY_EDGE = 6;
class LandMass {
  constructor(t = 240) {
    defineField(this, "mesh");
    defineField(this, "tint", T(new b(1, 1, 1)));
    defineField(this, "home");
    defineField(
      this,
      "slots",
      Array.from(
        {
          length: SKY_EDGE,
        },
        () => null,
      ),
    );
    defineField(this, "scanned", [NaN, NaN]);
    defineField(this, "clock", T(0));
    defineField(this, "right", T(new b(1, 0, 0)));
    defineField(this, "up", T(new b(0, 1, 0)));
    this.seeds = t;
    const s = SKY_EDGE * t;
    this.home = new Float32Array(s * 4);
    const e = new Float32Array(s * 4);
    let o = 99;
    const i = () => {
      o = (o * 1664525 + 1013904223) >>> 0;
      return o / 4294967296;
    };
    for (let z = 0; z < s * 4; z++) {
      e[z] = i();
    }
    const n = new Vt(2, 2);
    const r = new Ot(this.home, 4);
    r.setUsage(ss);
    n.setAttribute("home", r);
    n.setAttribute("dice", new Ot(e, 4));
    const h = new B({
      transparent: true,
      depthWrite: false,
    });
    const a = G("home", "vec4");
    const u = G("dice", "vec4");
    const d = this.clock;
    const f = Hs(u.y.add(d.mul(u.w.mul(0.025).add(0.03))));
    const m = a.y.add(0.8).add(f.mul(O(CELL_HEIGHT + 2).sub(a.y)));
    const p = a.w.mul(Ea(u.z).mul(0.5).add(0.08)).mul(f.mul(0.8).add(0.45));
    const y = u.x
      .mul(6.2832)
      .add(d.mul(u.w.mul(0.6).add(0.8)))
      .add(f.mul(5));
    const x = A(
      a.x.add(us(y).mul(p)),
      m.add(zt(d.mul(1.7).add(u.w.mul(30))).mul(0.3)),
      a.z.add(zt(y).mul(p)),
    );
    const w = x.sub(Dt).length();
    const g = O(0.055)
      .add(w.mul(0.0015))
      .mul(C(0, 0.1, f))
      .mul(O(1).sub(C(0.82, 1, f)))
      .mul(H(0.5, a.w));
    const M = ct.xy;
    h.positionNode = x.add(this.right.mul(M.x).add(this.up.mul(M.y)).mul(g));
    h.colorNode = this.tint;
    h.opacityNode = O(1)
      .sub(C(0.25, 1, rs().sub(0.5).length().mul(2)))
      .mul(0.85);
    this.mesh = new pt(n, h, s);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
  }
  get columns() {
    return this.slots;
  }
  scan(t) {
    const s = Math.floor(t.x / CELL_SIZE);
    const e = Math.floor(t.z / CELL_SIZE);
    if (s === this.scanned[0] && e === this.scanned[1]) {
      return;
    }
    this.scanned = [s, e];
    const o = [];
    for (let a = e - 2; a <= e + 2; a++) {
      for (let u = s - 2; u <= s + 2; u++) {
        const d = findAmbient(u, a);
        if (d) {
          o.push(d);
        }
      }
    }
    const i = (a) => Math.hypot(a.x - t.x, a.z - t.z);
    o.sort((a, u) => i(a) - i(u));
    const n = o.slice(0, SKY_EDGE);
    const r = (a, u) => a !== null && a.x === u.x && a.z === u.z;
    const h = this.slots.map((a) => (n.some((u) => r(a, u)) ? a : null));
    for (const a of n) {
      if (!h.some((u) => r(u, a))) {
        h[h.indexOf(null)] = a;
      }
    }
    h.forEach((a, u) => {
      if (a !== this.slots[u]) {
        for (let d = 0; d < this.seeds; d++) {
          this.home.set(
            a ? [a.x, a.y, a.z, a.r] : [0, 0, 0, 0],
            (u * this.seeds + d) * 4,
          );
        }
      }
    });
    this.slots = h;
    this.mesh.geometry.getAttribute("home").needsUpdate = true;
  }
  update(t, s, e) {
    this.clock.value += t;
    this.mesh.visible = e;
    if (!e) {
      return;
    }
    this.scan(s.position);
    const o = s.matrixWorld.elements;
    this.right.value.set(o[0], o[1], o[2]);
    this.up.value.set(o[4], o[5], o[6]);
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
class DistantHills {
  constructor(t = 700, s = 84) {
    defineField(this, "mesh");
    defineField(this, "night", T(0));
    defineField(this, "centre", T(new ye()));
    defineField(this, "clock", T(0));
    defineField(this, "right", T(new b(1, 0, 0)));
    defineField(this, "up", T(new b(0, 1, 0)));
    const e = new Float32Array(t * 4);
    let o = 4242;
    const i = () => {
      o = (o * 1664525 + 1013904223) >>> 0;
      return o / 4294967296;
    };
    for (let M = 0; M < t; M++) {
      e.set([i() * s, i() * s, i(), i()], M * 4);
    }
    const n = new Vt(2, 2);
    n.setAttribute("fly", new Ot(e, 4));
    const r = new B({
      transparent: true,
      depthWrite: false,
      blending: hs,
    });
    const h = G("fly", "vec4");
    const a = this.clock;
    const u = h.xy.sub(this.centre);
    const d = u.sub(Qs(u.div(s).add(0.5)).mul(s));
    const f = this.centre
      .add(d)
      .add(
        Rt(
          zt(a.mul(0.31).add(h.z.mul(40))),
          us(a.mul(0.27).add(h.w.mul(40))),
        ).mul(1.6),
      );
    const m = A(
      f.x,
      de(f)
        .add(0.5)
        .add(h.z.mul(2.4))
        .add(zt(a.mul(0.9).add(h.w.mul(50))).mul(0.3)),
      f.y,
    );
    const p = ts(St(zt(a.mul(h.w.mul(1.4).add(1.3)).add(h.z.mul(60))), 0), 3);
    const y = O(1).sub(C(s * 0.3, s * 0.48, d.length()));
    const x = m.sub(Dt).length();
    const w = O(0.05).add(x.mul(0.0024)).mul(y);
    const g = ct.xy;
    r.positionNode = m.add(this.right.mul(g.x).add(this.up.mul(g.y)).mul(w));
    r.colorNode = A(0.72, 1, 0.26)
      .mul(O(1).sub(C(0.1, 1, rs().sub(0.5).length().mul(2))))
      .mul(p.mul(5.5))
      .mul(this.night);
    this.mesh = new pt(n, r, t);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
    this.mesh.visible = false;
  }
  update(t, s, e, o) {
    this.clock.value += t;
    this.night.value = o;
    this.mesh.visible = o > 0.01;
    if (!this.mesh.visible) {
      return;
    }
    this.centre.value.set(s.position.x + e.x * 26, s.position.z + e.z * 26);
    const i = s.matrixWorld.elements;
    this.right.value.set(i[0], i[1], i[2]);
    this.up.value.set(i[4], i[5], i[6]);
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
const HILL_RADIUS = 520;
const HILL_ASPECT = 1.1;
const HILL_SPAN = 110;
const HILL_SCALE = HILL_SPAN * HILL_ASPECT;
const HILL_INNER = HILL_SCALE * 0.47;
function Kr(l, t, s) {
  let e = (Math.imul(l, 374761393) ^ Math.imul(t, 668265263) ^ s) >>> 0;
  return () => {
    e = Math.imul(e ^ (e >>> 13), 1274126177) >>> 0;
    e = (e ^ (e >>> 16)) >>> 0;
    return e / 4294967296;
  };
}
function Qr(l, t) {
  let s = Infinity;
  let e = -Infinity;
  let o = 0;
  const i = HILL_SCALE * 0.42;
  for (let r = 0; r < 24; r++) {
    const h = r * 2.39996;
    const a = i * Math.sqrt((r + 0.5) / 24);
    const u = l + Math.cos(h) * a;
    const d = t + Math.sin(h) * a;
    const f = K(u, d);
    s = Math.min(s, f);
    e = Math.max(e, f);
    o = Math.max(o, ja(u, d));
  }
  const n = K(l, t) < Ks.sea + 1.5 ? 1000 : 0;
  return {
    score: (e - s) / Ks.relief + o * 6 + n,
    drop: e - s,
  };
}
const Ci = new Map();
const Ua = (l, t) => (l + 32768) * 65536 + (t + 32768);
function Jr() {
  Ci.clear();
}
function Wa(l, t) {
  if (SCENE_DENSITY.homesteads <= 0) {
    return null;
  }
  const s = Ua(l, t);
  const e = Ci.get(s);
  if (e !== undefined) {
    return e;
  }
  const o = Kr(l, t, 360109);
  let i = null;
  if (o() < SCENE_DENSITY.homesteads * 0.62) {
    let n = {
      score: Infinity,
      drop: 0,
      x: 0,
      z: 0,
    };
    const r = 0.5 - (HILL_INNER + 4) / HILL_RADIUS;
    for (let h = 0; h < 36; h++) {
      const a = (l + 0.5 + (o() - 0.5) * 2 * r) * HILL_RADIUS;
      const u = (t + 0.5 + (o() - 0.5) * 2 * r) * HILL_RADIUS;
      const d = Qr(a, u);
      if (d.score < n.score) {
        n = {
          ...d,
          x: a,
          z: u,
        };
      }
    }
    if (n.score < 16 && n.drop < 15) {
      i = {
        i: l,
        j: t,
        x: n.x,
        z: n.z,
        x0: n.x - HILL_SCALE / 2,
        z0: n.z - HILL_SCALE / 2,
        seed: Math.floor(o() * 2147483648),
      };
    }
  }
  Ci.set(s, i);
  return i;
}
function th(l, t) {
  if (SCENE_DENSITY.homesteads <= 0) {
    return false;
  }
  const s = Wa(Math.floor(l / HILL_RADIUS), Math.floor(t / HILL_RADIUS));
  if (!s) {
    return false;
  }
  const e = l - s.x;
  const o = t - s.z;
  return e * e + o * o < HILL_INNER * HILL_INNER;
}
const Lo = new Map();
function sh(l, t, s) {
  if (Lo.size === 0) {
    return false;
  }
  const e = Lo.get(
    Ua(Math.floor(l / HILL_RADIUS), Math.floor(s / HILL_RADIUS)),
  );
  if (!e) {
    return false;
  }
  for (let o = 0; o < e.length; o += 8) {
    if (t < e[o + 6] - 1 || t > e[o + 6] + e[o + 7]) {
      continue;
    }
    const i = l - e[o];
    const n = s - e[o + 1];
    if (
      !(Math.abs(i * e[o + 2] + n * e[o + 3]) > e[o + 4]) &&
      !(Math.abs(-i * e[o + 3] + n * e[o + 2]) > e[o + 5])
    ) {
      return true;
    }
  }
  return false;
}
const ms = {
  springs: new Map(),
  knocks: new Map(),
  scares: new Map(),
};
function Zo(l, t, s, e) {
  for (const o of ms[l].values()) {
    const i = o(t, s, e);
    if (i) {
      return i;
    }
  }
  return null;
}
const PIGEON_PHYSICS = {
  cruise: 16,
  least: 4,
  light: 8,
  heavy: 34,
  fall: 30,
  sink: 3.5,
  pullOut: 0.6,
  drag: 0.004,
  yaw: 0.6,
  floor: 2.6,
  lift: 45,
  crash: 27,
  throw: 3.4,
  throws: 5,
  tree: 21,
  heap: 1.9,
  carry: 2.4,
  spring: 15,
  rebound: 0.3,
  orbit: 5,
  blast: 205,
  push: 1.1,
  airFrom: 110,
  airTo: 400,
  space: 26,
  plunge: 260,
  recover: 55,
};
function eh(l) {
  const t = Math.min(
    1,
    Math.max(
      0,
      (l - PIGEON_PHYSICS.airFrom) /
        (PIGEON_PHYSICS.airTo - PIGEON_PHYSICS.airFrom),
    ),
  );
  return 1 - t * t * (3 - t * 2);
}
class oh {
  constructor() {
    defineField(this, "x", 0);
    defineField(this, "y", 14);
    defineField(this, "z", 0);
    defineField(this, "vx", 0);
    defineField(this, "vy", 0);
    defineField(this, "vz", PIGEON_PHYSICS.cruise);
    defineField(this, "yaw", 0);
    defineField(this, "grounded", false);
    defineField(this, "since", 0);
    defineField(this, "run", 0);
    defineField(this, "heap", 0);
    defineField(this, "ground", 0);
    defineField(this, "slope", {
      x: 0,
      z: 0,
    });
    defineField(this, "lift", 0);
    defineField(this, "sprung", 0);
    defineField(this, "knocked", 0);
    defineField(this, "scared", 0);
    defineField(this, "inLeaves", false);
    defineField(this, "boost", 0);
    defineField(this, "away", false);
    defineField(this, "air", 1);
    this.ground = K(this.x, this.z);
    this.y = this.ground + 14;
  }
  get speed() {
    return Math.hypot(this.vx, this.vy, this.vz);
  }
  step(t, s, e, o = []) {
    const i = Math.max(1, Math.ceil(t / 0.008333333333333333));
    for (let n = 0; n < i; n++) {
      this.sub(t / i, s, e, o);
    }
    return o;
  }
  sub(t, s, e, o) {
    const i = PIGEON_PHYSICS;
    if (this.heap > 0) {
      this.tumble(t);
      return;
    }
    this.yaw += (e * i.yaw - this.yaw) * (1 - Math.exp(-t * 2.2));
    const n = Math.sin(this.yaw);
    const r = Math.cos(this.yaw);
    let h = Math.max(i.least, this.vx * n + this.vz * r);
    const a = (this.air = eh(this.y));
    if (a < 0.05) {
      this.away = true;
    } else if (this.away && a > 0.3 && this.vy < 0) {
      this.away = false;
      o.push({
        kind: "reentry",
        speed: -this.vy,
      });
    }
    if (this.boost > 0) {
      this.boost -= t;
      this.vy += (i.blast - this.vy) * (1 - Math.exp(-t * 6));
      s = false;
    }
    const u = s ? i.heavy : i.light;
    this.vy -= (i.space + (u - i.space) * a) * t;
    const d = i.plunge + (i.fall - i.plunge) * a;
    if (this.vy < -d) {
      this.vy = -d;
    }
    if (!s) {
      if (this.vy < -3.5 && !this.grounded && a > 0) {
        const x = this.vy;
        this.vy += (-3.5 - this.vy) * (1 - Math.exp(-t * 3.2 * a));
        if (x < i.sink * -2) {
          h = Math.sqrt(h * h + i.pullOut * (x * x - this.vy * this.vy));
        }
      }
      if (h < i.cruise) {
        h += (i.cruise - h) * (1 - Math.exp(-t * 1.2 * a));
      }
    }
    const f = h - i.cruise;
    if (f > 0) {
      h -= i.drag * (s ? 0.5 : 1) * f * f * a * t;
    }
    const m = findAmbientAt(this.x, this.y, this.z);
    if (m > 0 && this.lift <= 0) {
      o.push({
        kind: "thermal",
      });
    }
    this.lift = m;
    if (!s && m > 0 && m > this.vy) {
      this.vy += (m - this.vy) * (1 - Math.exp(-t * i.carry));
    }
    if (!s) {
      const x = Math.min(1, Math.max(0, (h - 45) / 60));
      const w = i.floor + (i.recover - i.floor) * x;
      const g = this.y - this.ground;
      const M = h * (n * this.slope.x + r * this.slope.z);
      const z = (w - g) * 2.5;
      if (g < w + 3 && this.vy - M < z) {
        this.vy += Math.min(i.lift * t, z - (this.vy - M));
      }
      const k = 0.6;
      const E = (K(this.x + n * h * k, this.z + r * h * k) + w - this.y) / k;
      if (this.vy < E) {
        this.vy += Math.min(i.lift * t, E - this.vy);
      }
    }
    this.vx = n * h;
    this.vz = r * h;
    this.x += this.vx * t;
    this.y += this.vy * t;
    this.z += this.vz * t;
    this.since += t;
    this.ground = K(this.x, this.z);
    Oi(this.x, this.z, this.slope);
    const p =
      La(this.x, this.y + 0.2, this.z) || sh(this.x, this.y + 0.2, this.z);
    if (p && this.speed > i.tree) {
      o.push({
        kind: "crash",
        speed: this.speed,
        into: "tree",
      });
      this.vx *= -0.25;
      this.vz *= -0.25;
      this.vy = 4;
      this.heap = i.heap;
      this.run = 0;
      this.grounded = false;
      this.since = 0;
      this.inLeaves = false;
      return;
    }
    if (p && !this.inLeaves) {
      o.push({
        kind: "leaves",
      });
    }
    this.inLeaves = p;
    this.sprung -= t;
    const y =
      this.sprung <= 0 ? findSiteAt(this.x, this.y + 0.2, this.z) : null;
    if (y) {
      o.push({
        kind: "bounce",
        sheep: y,
        speed: this.speed,
      });
      this.vy =
        i.spring +
        i.rebound * Math.max(0, -this.vy) +
        i.throw * Math.min(this.run, i.throws);
      this.y = Math.max(this.y, y.y + y.size * 1.1);
      this.run++;
      this.grounded = false;
      this.since = 0;
      this.sprung = 0.5;
      if (y.black || this.run >= i.orbit) {
        this.blast(o);
      }
      return;
    }
    if (this.sprung <= 0) {
      const x = Zo("springs", this.x, this.y + 0.2, this.z);
      if (x) {
        o.push({
          kind: "spring",
          hit: x,
          speed: this.speed,
        });
        this.vy =
          i.spring +
          i.rebound * Math.max(0, -this.vy) +
          i.throw * Math.min(this.run, i.throws);
        this.y = Math.max(this.y, x.y);
        this.run++;
        this.grounded = false;
        this.since = 0;
        this.sprung = 0.5;
        if (this.run >= i.orbit) {
          this.blast(o);
        }
        return;
      }
    }
    this.knocked -= t;
    if (this.knocked <= 0) {
      const x = Zo("knocks", this.x, this.y + 0.2, this.z);
      if (x) {
        o.push({
          kind: "knock",
          hit: x,
        });
        const w = this.x - x.x;
        const g = this.z - x.z;
        const M = Math.hypot(w, g) || 1;
        this.x += (w / M) * 1.2;
        this.z += (g / M) * 1.2;
        this.vx *= 0.35;
        this.vz *= 0.35;
        this.vy = Math.max(this.vy, 5);
        this.knocked = 0.6;
        return;
      }
    }
    this.scared -= t;
    if (this.scared <= 0 && this.y - this.ground < 7) {
      const x = Zo("scares", this.x, this.y + 0.2, this.z);
      if (x) {
        o.push({
          kind: "scare",
          hit: x,
        });
        this.vy = Math.max(this.vy, 0) + 9;
        this.grounded = false;
        this.scared = 1.5;
      }
    }
    if (this.y <= this.ground) {
      const x = Math.hypot(this.slope.x, 1, this.slope.z);
      const w = -this.slope.x / x;
      const g = 1 / x;
      const M = -this.slope.z / x;
      const z = -(this.vx * w + this.vy * g + this.vz * M);
      this.y = this.ground;
      if (z > 0) {
        if (!this.grounded && z > i.crash) {
          o.push({
            kind: "crash",
            speed: this.speed,
            into: "land",
          });
          const k = z * 1.45;
          this.vx = (this.vx + w * k) * 0.45;
          this.vy = (this.vy + g * k) * 0.45 + 3;
          this.vz = (this.vz + M * k) * 0.45;
          this.heap = i.heap;
          this.run = 0;
          this.grounded = false;
          this.since = 0;
          return;
        }
        this.vx += w * z;
        this.vy += g * z;
        this.vz += M * z;
      }
      if (!this.grounded) {
        this.grounded = true;
        this.since = 0;
        o.push({
          kind: "land",
          hard: Math.max(0, z) / i.crash,
        });
      }
    } else if (this.grounded && this.y > this.ground + 0.2) {
      this.grounded = false;
      const x = this.since > 0.3 && this.speed > i.cruise * 1.25 && this.vy > 3;
      if (x) {
        this.vy += i.throw * Math.min(this.run, i.throws);
        this.run++;
        if (this.run >= i.orbit) {
          this.blast(o);
        }
      } else if (this.since > 0.3) {
        this.run = 0;
      }
      o.push({
        kind: "launch",
        speed: this.speed,
        clean: x,
      });
      this.since = 0;
    }
  }
  blast(t = []) {
    this.boost = PIGEON_PHYSICS.push;
    this.grounded = false;
    this.since = 0;
    this.heap = 0;
    this.run = 0;
    t.push({
      kind: "blast",
    });
  }
  tumble(t) {
    this.heap -= t;
    this.vy -= t * 22;
    this.x += this.vx * t;
    this.y += this.vy * t;
    this.z += this.vz * t;
    this.ground = K(this.x, this.z);
    Oi(this.x, this.z, this.slope);
    if (this.y <= this.ground) {
      const s = Math.hypot(this.slope.x, 1, this.slope.z);
      const e = -this.slope.x / s;
      const o = 1 / s;
      const i = -this.slope.z / s;
      const n = -(this.vx * e + this.vy * o + this.vz * i);
      this.y = this.ground;
      if (n > 0) {
        const r = n * 1.4;
        this.vx = (this.vx + e * r) * 0.8;
        this.vy = this.vy + o * r;
        this.vz = (this.vz + i * r) * 0.8;
      }
    }
    if (this.heap <= 0) {
      this.heap = 0;
      this.yaw = Math.max(
        -0.6,
        Math.min(PIGEON_PHYSICS.yaw, Math.atan2(this.vx, Math.max(this.vz, 1))),
      );
      this.vy = Math.max(this.vy, 2);
      this.since = 0;
    }
  }
}
const SPACE_PHYSICS = {
  slow: 8,
  launch: 7.6,
  least: 4.5,
  most: 32,
  sunPull: 22,
  reach: 3.6,
  reachPlus: 2.4,
  close: 1.32,
  homeClose: 1.12,
  catch: 1.45,
  drawIn: 0.55,
  swing: 6.4,
  kick: 1.2,
  settle: 1.5,
  glide: 0.75,
  land: 2.6,
  regrab: 0.5,
  edge: 74,
};
const Pe = (l) => l.kind === "world" || l.kind === "moon" || l.kind === "giant";
function Fi(l = "verdance") {
  const t = [
    {
      id: "sun",
      kind: "sun",
      r: 4.2,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      distance: 0,
      period: 1,
      phase: 0,
      done: false,
    },
  ];
  for (const s of Gi) {
    const e = s.type === "giant" ? "giant" : "world";
    t.push({
      id: s.id,
      kind: s.id === l ? "home" : e,
      natural: e,
      r: s.type === "giant" ? s.giant.radius : s.look.radius,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      distance: s.orbit.distance,
      period: s.orbit.period,
      phase: s.orbit.phase,
      done: s.id === l,
    });
    if (s.type === "world" && s.moon) {
      const o = s.moon.name.toLowerCase();
      t.push({
        id: o,
        kind: o === l ? "home" : "moon",
        natural: "moon",
        r: s.moon.look.radius,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        distance: s.moon.distance,
        period: s.moon.period,
        phase: 0.2,
        of: s.id,
        done: o === l,
      });
    }
  }
  return t;
}
class WorldState {
  constructor(t = 0, s = {}) {
    defineField(this, "bodies");
    defineField(this, "setup");
    defineField(this, "home");
    defineField(this, "sun");
    defineField(this, "x", 0);
    defineField(this, "y", 0);
    defineField(this, "vx", 0);
    defineField(this, "vy", 0);
    defineField(this, "hooked", null);
    defineField(this, "landing", false);
    defineField(this, "far", 0);
    defineField(this, "way", 1);
    defineField(this, "shy", null);
    defineField(this, "left", null);
    defineField(this, "leftAt", -10);
    defineField(this, "angle", 0);
    defineField(this, "swing", 0);
    defineField(this, "slings", 0);
    defineField(this, "state", "fly");
    defineField(this, "hookedAt", 0);
    defineField(this, "time", 0);
    defineField(this, "clock");
    this.clock = t;
    this.setup = {
      bodies: s.bodies ?? Fi(),
      pull: s.pull ?? SPACE_PHYSICS.sunPull,
      edge: s.edge ?? SPACE_PHYSICS.edge,
      escapes: s.escapes ?? true,
      homeCatch: s.homeCatch ?? true,
      enterAfter: s.enterAfter ?? 0,
      coreAfter: s.coreAfter ?? 0,
      homeLast: s.homeLast ?? true,
      falloff: s.falloff ?? "square",
      pace: s.pace ?? 1,
    };
    this.bodies = this.setup.bodies;
    this.sun = this.bodies.find((e) => e.kind === "sun");
    this.home = this.bodies.find((e) => e.kind === "home") ?? this.sun;
    this.place();
  }
  place() {
    const t = new Map();
    for (const e of this.bodies) {
      if (e.kind === "sun") {
        t.set(e.id, {
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
        });
        continue;
      }
      const o = e.period * SPACE_PHYSICS.slow;
      const i = e.phase * Math.PI * 2 + (this.clock / o) * Math.PI * 2;
      const n = (Math.PI * 2) / o;
      const r = {
        x: Math.cos(i) * e.distance,
        y: Math.sin(i) * e.distance,
        vx: -Math.sin(i) * e.distance * n,
        vy: Math.cos(i) * e.distance * n,
      };
      const h = e.of ? t.get(e.of) : null;
      if (h) {
        r.x += h.x;
        r.y += h.y;
        r.vx += h.vx;
        r.vy += h.vy;
      }
      t.set(e.id, r);
    }
    const s = t.get(this.home.id);
    for (const e of this.bodies) {
      const o = t.get(e.id);
      e.x = o.x - s.x;
      e.y = o.y - s.y;
      e.vx = o.vx - s.vx;
      e.vy = o.vy - s.vy;
    }
  }
  launch(t, s, e) {
    this.x = t * e;
    this.y = s * e;
    this.vx = t * SPACE_PHYSICS.launch;
    this.vy = s * SPACE_PHYSICS.launch;
  }
  put(t, s, e, o) {
    this.x = t;
    this.y = s;
    this.vx = e;
    this.vy = o;
    this.hooked = null;
    this.landing = false;
    this.state = "fly";
  }
  get entering() {
    const t = this.hooked;
    if (!t) {
      return 0;
    }
    if (t.kind === "sun") {
      const e = this.setup.coreAfter;
      if (e > 0) {
        return Math.min(1, (this.time - this.hookedAt) / e);
      } else {
        return 0;
      }
    }
    if (this.landing) {
      return 1;
    }
    const s =
      this.setup.enterAfter > 0
        ? this.setup.enterAfter
        : Pe(t) || t.kind === "home"
          ? SPACE_PHYSICS.land
          : 0;
    if (s > 0) {
      return Math.min(1, (this.time - this.hookedAt) / s);
    } else {
      return 0;
    }
  }
  static reach(t) {
    return t.reach ?? t.r * SPACE_PHYSICS.reach + SPACE_PHYSICS.reachPlus;
  }
  nearest() {
    let t = null;
    let s = Infinity;
    for (const i of this.bodies) {
      if (
        (i.kind === "home" && this.setup.homeLast) ||
        i === this.shy ||
        (i === this.left && this.time - this.leftAt < SPACE_PHYSICS.regrab)
      ) {
        continue;
      }
      const r = Math.hypot(i.x - this.x, i.y - this.y) / WorldState.reach(i);
      if (r < 1 && r < s) {
        s = r;
        t = i;
      }
    }
    if (t || this.time < 0.5) {
      return t;
    }
    const e = this.home;
    if (Math.hypot(e.x - this.x, e.y - this.y) < WorldState.reach(e)) {
      return e;
    } else {
      return null;
    }
  }
  step(t, s, e = []) {
    t *= this.setup.pace;
    const o = Math.max(1, Math.ceil(t / (1 / 120)));
    for (let i = 0; i < o && this.state === "fly"; i++) {
      this.sub(t / o, s, e);
    }
    return e;
  }
  sub(t, s, e) {
    this.time += t;
    this.clock += t;
    this.place();
    if (
      this.shy &&
      Math.hypot(this.shy.x - this.x, this.shy.y - this.y) >
        WorldState.reach(this.shy)
    ) {
      this.shy = null;
    }
    if (s && !this.hooked) {
      const m = this.nearest();
      if (m) {
        this.hook(m, e);
      }
    } else if (!s && this.hooked && !this.landing) {
      this.unhook(e);
    }
    const o = this.hooked;
    if (
      o &&
      (o.kind === "sun"
        ? this.setup.coreAfter > 0 &&
          this.time - this.hookedAt > this.setup.coreAfter
        : this.setup.enterAfter > 0 &&
          this.time - this.hookedAt > this.setup.enterAfter)
    ) {
      this.state = "entered";
      e.push({
        kind: "enter",
        body: o,
      });
      return;
    }
    if (
      o &&
      !this.landing &&
      this.setup.enterAfter <= 0 &&
      (Pe(o) || o.kind === "home") &&
      this.time - this.hookedAt > SPACE_PHYSICS.land &&
      ((this.landing = true), o.kind !== "home")
    ) {
      const m = o.x;
      const p = o.y;
      this.rehome(o);
      e.push({
        kind: "arrive",
        body: o,
        dx: m,
        dy: p,
      });
    }
    if (o) {
      const m =
        o.r * (this.landing ? SPACE_PHYSICS.homeClose : SPACE_PHYSICS.close);
      const p = this.far;
      this.far =
        m +
        (this.far - m) *
          Math.exp(
            -t * (this.landing ? SPACE_PHYSICS.settle : SPACE_PHYSICS.drawIn),
          );
      this.swing = Math.min(SPACE_PHYSICS.most, (this.swing * p) / this.far);
      if (this.landing) {
        this.swing +=
          (o.r * SPACE_PHYSICS.glide - this.swing) * (1 - Math.exp(-t * 4));
      }
      this.angle += (this.way * this.swing * t) / this.far;
      this.x = o.x + Math.cos(this.angle) * this.far;
      this.y = o.y + Math.sin(this.angle) * this.far;
      const y = this.way * this.swing;
      this.vx = o.vx - Math.sin(this.angle) * y;
      this.vy = o.vy + Math.cos(this.angle) * y;
      if (this.landing && this.far < o.r * (SPACE_PHYSICS.homeClose + 0.04)) {
        this.state = "home";
        e.push({
          kind: "home",
          speed: this.swing,
        });
      }
      return;
    }
    const i = Math.hypot(this.x, this.y);
    if (
      this.time > 1.5 &&
      this.setup.homeCatch &&
      i < this.home.r * SPACE_PHYSICS.catch &&
      this.x * this.vx + this.y * this.vy < 0
    ) {
      this.landing = true;
      this.hook(this.home, e);
      return;
    }
    const n = this.sun.x - this.x;
    const r = this.sun.y - this.y;
    const h = Math.hypot(n, r);
    const a =
      this.setup.falloff === "flat"
        ? this.setup.pull / (Math.max(h, this.sun.r) * h)
        : this.setup.pull / (h * h * h);
    this.vx += n * a * t;
    this.vy += r * a * t;
    const u = this.setup.edge;
    if (h > u && this.setup.escapes) {
      this.state = "escaped";
      e.push({
        kind: "escape",
      });
      return;
    } else if (h > u) {
      this.vx += (n / h) * 3 * t;
      this.vy += (r / h) * 3 * t;
      if (h - u < 0.05) {
        e.push({
          kind: "edge",
        });
      }
    }
    let d = Math.hypot(this.vx, this.vy);
    const f = Math.min(SPACE_PHYSICS.most, Math.max(SPACE_PHYSICS.least, d));
    if (f !== d) {
      this.vx *= f / d;
      this.vy *= f / d;
      d = f;
    }
    this.x += this.vx * t;
    this.y += this.vy * t;
    for (const m of this.bodies) {
      const p = this.x - m.x;
      const y = this.y - m.y;
      const x = Math.hypot(p, y);
      const w =
        m.r * (m.kind === "home" ? SPACE_PHYSICS.homeClose + 0.04 : 1.06);
      if (x >= w) {
        continue;
      }
      if (m.kind === "home") {
        this.state = "home";
        e.push({
          kind: "home",
          speed: d,
        });
        return;
      }
      if (Pe(m)) {
        const E = m.x;
        const S = m.y;
        this.rehome(m);
        this.landing = true;
        this.hook(m, e);
        e.push({
          kind: "arrive",
          body: m,
          dx: E,
          dy: S,
        });
        return;
      }
      const g = p / x;
      const M = y / x;
      this.x = m.x + g * w;
      this.y = m.y + M * w;
      const z = this.vx - m.vx;
      const k = this.vy - m.vy;
      const j = z * g + k * M;
      if (j < 0) {
        if (m.kind === "sun") {
          const E = -M;
          const S = g;
          const L = z * E + k * S;
          const N = L === 0 ? 1 : Math.sign(L);
          this.vx -= j * 2 * g;
          this.vy -= j * 2 * M;
          this.vx -= E * N * j * 0.9;
          this.vy -= S * N * j * 0.9;
          e.push({
            kind: "hot",
          });
        } else {
          this.vx -= j * g;
          this.vy -= j * M;
          e.push({
            kind: "skim",
            body: m,
          });
        }
      }
    }
  }
  catchOn(t) {
    const s = Math.random() * Math.PI * 2;
    const e = t.r * SPACE_PHYSICS.close * 1.7;
    const o = Math.random() < 0.5 ? 1 : -1;
    this.place();
    this.put(
      t.x + Math.cos(s) * e,
      t.y + Math.sin(s) * e,
      t.vx - Math.sin(s) * SPACE_PHYSICS.swing * o,
      t.vy + Math.cos(s) * SPACE_PHYSICS.swing * o,
    );
    this.hook(t, []);
  }
  hook(t, s) {
    const e = this.x - t.x;
    const o = this.y - t.y;
    const i = Math.hypot(e, o);
    const n = this.vx - t.vx;
    const r = this.vy - t.vy;
    const h = e * r - o * n;
    this.way = h >= 0 ? 1 : -1;
    this.angle = Math.atan2(o, e);
    this.far = Math.max(i, t.r * SPACE_PHYSICS.close);
    const a = Math.abs(h) / i;
    this.swing = Math.max(SPACE_PHYSICS.swing, a, Math.hypot(n, r) * 0.7);
    this.hooked = t;
    this.hookedAt = this.time;
    const u = !t.done;
    if (u) {
      t.done = true;
      this.slings++;
    }
    s.push({
      kind: "hook",
      body: t,
      first: u,
    });
  }
  unhook(t) {
    const s = this.hooked;
    this.hooked = null;
    this.left = s;
    this.leftAt = this.time;
    const e = this.vx - s.vx;
    const o = this.vy - s.vy;
    const i = Math.hypot(e, o);
    const n = Math.min(SPACE_PHYSICS.most, i * SPACE_PHYSICS.kick);
    this.vx = s.vx + (e / i) * n;
    this.vy = s.vy + (o / i) * n;
    t.push({
      kind: "throw",
      body: s,
      speed: Math.hypot(this.vx, this.vy),
    });
  }
  rehome(t) {
    if (this.home !== this.sun && this.home.kind === "home") {
      this.home.kind = this.home.natural ?? "world";
    }
    this.x -= t.x;
    this.y -= t.y;
    this.vx -= t.vx;
    this.vy -= t.vy;
    t.kind = "home";
    t.done = true;
    this.home = t;
    this.setup.homeCatch = true;
    this.place();
  }
  get fromHome() {
    return Math.hypot(this.x, this.y) / this.home.r;
  }
}
const js = {
  show: 25,
  most: 50,
  launch: 90,
  relax: 35,
  jump: 75,
  swing: 3,
  rest: 0.9,
};
const ao = ["land", "star", "cluster"];
const Xo = {
  x: 0,
  z: 0,
};
function Ko(l, t) {
  const s = Math.sin(l.yaw);
  const e = Math.cos(l.yaw);
  Oi(l.x + s * t, l.z + e * t, Xo);
  return Xo.x * s + Xo.z * e;
}
function ih(l) {
  if (l.y > 150 || l.heap > 0) {
    return false;
  }
  if (l.grounded) {
    return Ko(l, 1.5) < 0.02;
  }
  const t = Math.max(6, Math.hypot(l.vx, l.vz) * 0.5);
  return Ko(l, t) < -0.12 && Ko(l, t + 14) < 0.05;
}
class nh {
  constructor(t = Math.random) {
    defineField(this, "random");
    defineField(this, "clock", 0);
    defineField(this, "at", "");
    defineField(this, "level", null);
    defineField(this, "stage", 0);
    defineField(this, "jumped", false);
    defineField(this, "planAt", 0);
    defineField(this, "trip", null);
    defineField(this, "been", new Set());
    defineField(this, "sheep", null);
    defineField(this, "thermal", null);
    defineField(this, "rode", false);
    defineField(this, "riding", false);
    defineField(this, "lookIn", 0);
    defineField(this, "dodge", 0);
    defineField(this, "dodgeWay", 1);
    defineField(this, "wander", 0);
    defineField(this, "committed", null);
    defineField(this, "target", null);
    defineField(this, "heldFor", 0);
    defineField(this, "rest", 0);
    defineField(this, "throws", 0);
    defineField(this, "slings", 1);
    defineField(this, "lastCos", -2);
    this.random = t;
    this.wander = t() * 100;
  }
  get plan() {
    var t;
    return (
      ((t = this.trip) == null ? undefined : t.plan) ??
      ao[this.planAt % ao.length]
    );
  }
  ask(t, s) {
    this.clock += t;
    this.see(s);
    if (s.busy) {
      return {
        hold: false,
        steer: this.drift(s.flight),
      };
    } else {
      this.stage += t;
      if (s.level === "valley" || !s.system) {
        return this.valley(t, s.flight);
      } else {
        return this.space(t, s.system, s.level, s.place);
      }
    }
  }
  see({ level: t, place: s, system: e }) {
    const o = `${t}:${s}`;
    if (o === this.at) {
      return;
    }
    const i = this.level;
    if (t !== "valley" && (i === "valley" || !this.trip)) {
      this.trip = {
        plan: ao[this.planAt % ao.length],
        galaxy: false,
        cluster: false,
      };
    }
    if (t === "valley" && i && i !== "valley" && this.trip) {
      const n = this.trip;
      if (n.plan === "land" || (n.plan === "star" ? n.galaxy : n.cluster)) {
        this.planAt++;
      }
      this.trip = null;
    }
    if (this.trip && t === "galaxy") {
      this.trip.galaxy = true;
      this.been.add(`galaxy:${s}`);
    }
    if (this.trip && t === "cluster") {
      this.trip.cluster = true;
    }
    if (t === "system" && e && e.home !== e.sun) {
      this.been.add(`${s}/${e.home.id}`);
    }
    this.at = o;
    this.level = t;
    this.stage = 0;
    this.jumped = false;
    this.sheep = null;
    this.thermal = null;
    this.rode = false;
    this.riding = false;
    this.committed = null;
    this.target = null;
    this.heldFor = 0;
    this.rest = 0;
    this.throws = 0;
    this.slings = 1 + Math.floor(this.random() * 2);
  }
  drift(t) {
    const s = this.clock + this.wander;
    const e = Math.sin(s * 0.23) * 0.45 + Math.sin(s * 0.071 + 1.3) * 0.25;
    return Math.max(
      -1,
      Math.min(1, e + (t.yaw / PIGEON_PHYSICS.yaw - e) * 0.2),
    );
  }
  valley(t, s) {
    let e = this.drift(s);
    if (
      this.stage > js.launch &&
      !this.jumped &&
      !s.away &&
      s.boost <= 0 &&
      s.heap <= 0
    ) {
      this.jumped = true;
      return {
        hold: false,
        steer: e,
        jump: "launch",
      };
    }
    let o = ih(s);
    if (s.away || s.boost > 0 || s.heap > 0) {
      return {
        hold: false,
        steer: e,
      };
    }
    this.lookIn -= t;
    if (this.lookIn <= 0) {
      this.lookIn = 0.2;
      this.look(s);
    }
    const i = Math.sin(s.yaw);
    const n = Math.cos(s.yaw);
    const r = Math.hypot(s.vx, s.vz);
    if (findAmbientAt(s.x, s.y, s.z) > 0 && (this.thermal || this.riding)) {
      this.riding = true;
      const u = this.thermal;
      if (u) {
        e = this.towards(s, u.x, u.z);
      }
      return {
        hold: false,
        steer: e,
      };
    }
    if (this.riding) {
      this.riding = false;
      this.rode = true;
      this.thermal = null;
    }
    const a = this.sheep;
    if (a) {
      const u = a.x - s.x;
      const d = a.z - s.z;
      const f = u * i + d * n;
      const m = u * n - d * i;
      if (f < -2) {
        this.sheep = null;
      } else {
        e = this.towards(s, a.x, a.z);
        const p = s.y - (a.y + a.size * 1.1);
        if (p > 0 && !s.grounded) {
          const y = r * Math.sqrt((p * 2) / PIGEON_PHYSICS.heavy);
          if (f < y + 12) {
            o = f < y + 1.5 && Math.abs(m) < 2.6;
          }
        }
      }
    } else if (this.thermal) {
      const u = this.thermal;
      const d = (u.x - s.x) * i + (u.z - s.z) * n;
      if (d < -u.r) {
        this.thermal = null;
      } else {
        e = this.towards(s, u.x, u.z);
        if (d < u.r * 3) {
          o = false;
        }
      }
    }
    this.dodge -= t;
    if (this.dodge <= 0 && s.speed > PIGEON_PHYSICS.tree * 0.9 && !s.grounded) {
      for (const u of [6, 11, 16]) {
        if (La(s.x + i * u, s.y + 0.2, s.z + n * u)) {
          this.dodge = 0.8;
          this.dodgeWay = s.yaw > 0 ? -1 : 1;
          break;
        }
      }
    }
    if (this.dodge > 0) {
      e = this.dodgeWay;
    }
    return {
      hold: o,
      steer: e,
    };
  }
  towards(t, s, e) {
    const o = Math.atan2(s - t.x, Math.max(1, e - t.z));
    return Math.max(-1, Math.min(1, o / PIGEON_PHYSICS.yaw));
  }
  look(t) {
    const s = Math.sin(t.yaw);
    const e = Math.cos(t.yaw);
    const o = (d, f, m, p) => {
      const y = (d - t.x) * s + (f - t.z) * e;
      if (y < m || y > p) {
        return null;
      }
      const x = Math.atan2(d - t.x, f - t.z);
      if (Math.abs(x) > PIGEON_PHYSICS.yaw * 0.9) {
        return null;
      } else {
        return y + Math.abs(x - t.yaw) * 40;
      }
    };
    if (!this.rode && !this.thermal && !this.sheep && this.stage > 5) {
      let d = Infinity;
      const f = Math.floor((t.x - 170) / CELL_SIZE);
      const m = Math.floor((t.x + 170) / CELL_SIZE);
      const p = Math.floor((t.z + 20) / CELL_SIZE);
      const y = Math.floor((t.z + 240) / CELL_SIZE);
      for (let x = p; x <= y; x++) {
        for (let w = f; w <= m; w++) {
          const g = findAmbient(w, x);
          if (!g) {
            continue;
          }
          const M = o(g.x, g.z, 30, 240);
          if (M !== null && M < d) {
            d = M;
            this.thermal = g;
          }
        }
      }
    }
    if (this.thermal || this.sheep || t.y - t.ground > 26) {
      return;
    }
    const i = this.stage > js.show;
    let n = Infinity;
    const r = Math.floor((t.x - 45) / SITE_CELL);
    const h = Math.floor((t.x + 45) / SITE_CELL);
    const a = Math.floor((t.z + 10) / SITE_CELL);
    const u = Math.floor((t.z + 70) / SITE_CELL);
    for (let d = a; d <= u; d++) {
      for (let f = r; f <= h; f++) {
        const m = findSite(f, d);
        if (!m || (m.black && !i)) {
          continue;
        }
        const p = o(m.x, m.z, 16, 70);
        if (p === null) {
          continue;
        }
        const y = p - (m.black && this.stage > js.most ? 200 : 0);
        if (y < n) {
          n = y;
          this.sheep = m;
        }
      }
    }
  }
  goal(t) {
    const s = this.trip;
    if (t === "system") {
      if (!s || s.plan === "land" || s.galaxy) {
        return "land";
      } else {
        return "escape";
      }
    } else if (
      t === "galaxy" &&
      (s == null ? undefined : s.plan) === "cluster" &&
      !s.cluster
    ) {
      return "escape";
    } else {
      return "enter";
    }
  }
  key(t, s, e) {
    if (t === "cluster") {
      return `galaxy:${e.id}`;
    } else if (t === "galaxy") {
      return `star:${s}/${e.id}`;
    } else {
      return `${s}/${e.id}`;
    }
  }
  wanted(t, s, e, o, i) {
    if (i === "escape" || o.kind === "sun" || o === t.shy) {
      return false;
    }
    const n = this.stage > js.relax;
    if (s === "system") {
      if (!Pe(o) && (!n || o.kind !== "home")) {
        return false;
      }
    } else if (o.kind !== "star" && (!n || o.kind !== "home")) {
      return false;
    }
    return n || !this.been.has(this.key(s, e, o));
  }
  space(t, s, e, o) {
    const n = this.goal(e);
    const r = (p) => this.wanted(s, e, o, p, n);
    if (this.stage > js.jump && !this.jumped) {
      this.jumped = true;
      this.stage = js.relax;
      const p = this.pick(s, r);
      return {
        hold: false,
        steer: 0,
        jump: n === "escape" ? "out" : "in",
        target: p == null ? undefined : p.id,
      };
    }
    const h =
      e === "system" &&
      n === "land" &&
      this.throws < this.slings &&
      this.stage < 25;
    const a = s.hooked;
    if (a) {
      if (s.landing || this.committed === a) {
        return {
          hold: true,
          steer: 0,
        };
      }
      if (!h && r(a) && this.heldFor < 0.1) {
        this.committed = a;
        this.been.add(this.key(e, o, a));
        return {
          hold: true,
          steer: 0,
        };
      }
      this.heldFor += t;
      const p = this.course(
        s,
        n,
        r,
        a.vx + (s.vx - a.vx) * SPACE_PHYSICS.kick,
        a.vy + (s.vy - a.vy) * SPACE_PHYSICS.kick,
      );
      const y = n === "escape" ? 0.9 : 0.35;
      const x = this.lastCos > y - 0.25 && p < this.lastCos;
      this.lastCos = p;
      if (
        (this.heldFor > 0.35 && (p > y || x) && !this.homeward(s, r, a)) ||
        s.entering > 0.72 ||
        this.heldFor > js.swing
      ) {
        this.throws++;
        this.rest = js.rest;
        this.heldFor = 0;
        this.lastCos = -2;
        return {
          hold: false,
          steer: 0,
        };
      } else {
        return {
          hold: true,
          steer: 0,
        };
      }
    }
    this.committed = null;
    this.heldFor = 0;
    this.lastCos = -2;
    this.rest -= t;
    if (this.rest > 0) {
      return {
        hold: false,
        steer: 0,
      };
    }
    const u = s.nearest();
    if (!u) {
      return {
        hold: false,
        steer: 0,
      };
    }
    if (!h && r(u)) {
      return {
        hold: true,
        steer: 0,
      };
    }
    const d = this.course(s, n, r, s.vx, s.vy);
    const f = Math.hypot(s.vx - s.sun.vx, s.vy - s.sun.vy);
    return {
      hold: h || (n === "escape" ? d < 0.8 || (f < 9 && d < 0.97) : d < 0),
      steer: 0,
    };
  }
  course(t, s, e, o, i) {
    if (s === "escape") {
      const p = t.x - t.sun.x;
      const y = t.y - t.sun.y;
      const x = o - t.sun.vx;
      const w = i - t.sun.vy;
      return (
        (p * x + y * w) / ((Math.hypot(p, y) || 1) * (Math.hypot(x, w) || 1))
      );
    }
    const n = this.pick(t, e);
    if (!n) {
      return 1;
    }
    const r = o - n.vx;
    const h = i - n.vy;
    const a = Math.hypot(r, h) || 1;
    const u = n.x - t.x;
    const d = n.y - t.y;
    if ((u * r + d * h) / a <= 0) {
      return -1;
    } else {
      return 1 - Math.abs(u * h - d * r) / a / WorldState.reach(n);
    }
  }
  homeward(t, s, e) {
    const o = t.home;
    if (!t.setup.homeCatch || o === t.sun || o === e || s(o)) {
      return false;
    }
    const i = e.vx + (t.vx - e.vx) * SPACE_PHYSICS.kick - o.vx;
    const n = e.vy + (t.vy - e.vy) * SPACE_PHYSICS.kick - o.vy;
    const r = Math.hypot(i, n) || 1;
    const h = o.x - t.x;
    const a = o.y - t.y;
    const u = (h * i + a * n) / r;
    const d = Math.abs(h * n - a * i) / r;
    return u > 0 && u < 30 && d < o.r * (SPACE_PHYSICS.catch + 1);
  }
  pick(t, s) {
    const e = t.hooked;
    const o = this.target;
    if (o && o !== e && t.bodies.includes(o) && s(o)) {
      return o;
    }
    let i = null;
    let n = Infinity;
    for (const r of t.bodies) {
      if (r === e || !s(r)) {
        continue;
      }
      const h = Math.hypot(r.x - t.x, r.y - t.y);
      if (h < n) {
        n = h;
        i = r;
      }
    }
    if (!e) {
      this.target = i;
    }
    return i;
  }
}
function ah() {
  const l = [];
  const t = [];
  const s = (...o) => {
    for (const [i, n, r, h] of o) {
      l.push(i, n, r);
      t.push(h);
    }
  };
  s([0, 0, 0.26, 0], [-0.055, 0, 0, 0], [0.055, 0, 0, 0]);
  s([-0.055, 0, 0, 0], [0.055, 0, 0, 0], [0, 0, -0.2, 0]);
  s([0, 0, -0.12, 0], [-0.07, 0, -0.32, 0], [0.07, 0, -0.32, 0]);
  for (const o of [-1, 1]) {
    s(
      [o * 0.04, 0, 0.11, 0],
      [o * 0.04, 0, -0.08, 0],
      [o * 0.27, 0, 0.07, 0.5],
    );
    s(
      [o * 0.04, 0, -0.08, 0],
      [o * 0.27, 0, 0.07, 0.5],
      [o * 0.25, 0, -0.07, 0.5],
    );
    s(
      [o * 0.27, 0, 0.07, 0.5],
      [o * 0.25, 0, -0.07, 0.5],
      [o * 0.5, 0, -0.09, 1],
    );
  }
  const e = new es();
  e.setAttribute("position", new q(new Float32Array(l), 3));
  e.setAttribute("flap", new q(new Float32Array(t), 1));
  return e;
}
const ro = new b();
const Qo = new Q();
const mn = new Rs(0, 0, 0, "YXZ");
const fn = new b();
const rh = new ht();
class Ga {
  constructor(t, s) {
    defineField(this, "mesh");
    defineField(this, "beat");
    this.most = t;
    const e = ah();
    this.beat = new Float32Array(t * 2);
    const o = new Ot(this.beat, 2);
    o.setUsage(ss);
    e.setAttribute("beat", o);
    const i = new B({
      side: bt,
    });
    const n = G("beat", "vec2");
    const r = G("flap", "float");
    const h = zt(n.x.sub(r.mul(0.7)))
      .mul(r)
      .mul(n.y)
      .mul(0.3)
      .add(r.mul(0.05));
    i.positionNode = ji.add(G("rise", "vec3").mul(h));
    i.colorNode = s(A(0.045, 0.045, 0.055), A(0, 1, 0), xt, 0, false);
    const a = new Ot(new Float32Array(t * 3), 3);
    a.setUsage(ss);
    e.setAttribute("rise", a);
    this.mesh = new pt(e, i, t);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
  }
  put(t, s, e, o, i, n, r, h) {
    if (!(t >= this.most)) {
      mn.set(-o, e, i);
      Qo.setFromEuler(mn);
      fn.setScalar(n);
      this.mesh.setMatrixAt(t, rh.compose(s, Qo, fn));
      this.beat[t * 2] = r;
      this.beat[t * 2 + 1] = h;
      ro.set(0, n, 0).applyQuaternion(Qo);
      this.mesh.geometry
        .getAttribute("rise")
        .array.set([ro.x, ro.y, ro.z], t * 3);
    }
  }
  show(t) {
    this.mesh.count = Math.min(t, this.most);
    this.mesh.visible = t > 0;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.geometry.getAttribute("beat").needsUpdate = true;
    this.mesh.geometry.getAttribute("rise").needsUpdate = true;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
const hh = 10;
class lh {
  constructor(t, s) {
    defineField(this, "birds");
    defineField(this, "n");
    defineField(this, "own");
    defineField(this, "at");
    defineField(this, "v");
    defineField(this, "phase");
    defineField(this, "centre", new b());
    defineField(this, "clock", 0);
    defineField(this, "state", "away");
    defineField(this, "since", 0);
    defineField(this, "p", new b());
    this.n = t;
    this.birds = new Ga(t, s);
    this.own = new Float32Array(t * 3);
    this.at = new Float32Array(t * 3);
    this.v = new Float32Array(t * 3);
    this.phase = new Float32Array(t);
    let e = 31;
    const o = () => {
      e = (e * 1664525 + 1013904223) >>> 0;
      return e / 4294967296;
    };
    for (let i = 0; i < t; i++) {
      let n;
      let r;
      let h;
      do {
        n = o() * 2 - 1;
        r = o() * 2 - 1;
        h = o() * 2 - 1;
      } while (n * n + r * r + h * h > 1);
      const a = 0.55 + o() * 0.45;
      this.own.set([n * a, r * a, h * a], i * 3);
      this.phase[i] = o() * 6.28;
    }
  }
  update(t, s, e) {
    this.clock += t;
    this.since += t;
    const o = this.clock;
    const i = this.centre;
    const n = Math.sin(e.yaw);
    const r = Math.cos(e.yaw);
    if (s && this.state !== "here") {
      if (this.state === "away") {
        i.set(e.x + n * 300 - r * 150, 0, e.z + r * 300 + n * 150);
        i.y = K(i.x, i.z) + 30;
        for (let M = 0; M < this.n; M++) {
          this.at.set(
            [
              i.x + this.own[M * 3] * 40,
              i.y + this.own[M * 3 + 1] * 12,
              i.z + this.own[M * 3 + 2] * 40,
            ],
            M * 3,
          );
          this.v.set([r * 20, 0, -n * 20], M * 3);
        }
      }
      this.state = "here";
      this.since = 0;
    } else if (!s && this.state === "here") {
      this.state = "going";
      this.since = 0;
    } else if (this.state === "going" && this.since > hh) {
      this.state = "away";
    }
    if (this.state === "away") {
      this.birds.show(0);
      return;
    }
    const h = this.state === "going";
    const a = e.x + n * 185 + r * (Math.sin(o * 0.13) * 38 + (h ? 260 : 0));
    const u = e.z + r * 185 - n * (Math.sin(o * 0.13) * 38 + (h ? 260 : 0));
    const d = K(i.x, i.z) + 27 + Math.sin(o * 0.21) * 9 + (h ? 90 : 0);
    const f = 1 - Math.exp(-t * (h ? 0.35 : 0.55));
    i.x += (a - i.x) * f;
    i.z += (u - i.z) * f;
    i.y += (d - i.y) * (1 - Math.exp(-t * 0.8));
    const m = 34 + Math.sin(o * 0.23) * 13;
    const p = 8 + Math.sin(o * 0.31 + 1) * 4;
    const y = 17 + Math.sin(o * 0.19 + 2) * 8;
    const x = o * 0.33;
    const w = Math.sin(o * 0.27) * 1.3;
    const g = this.p;
    for (let M = 0; M < this.n; M++) {
      const z = M * 3;
      const k = this.own[z];
      const j = this.own[z + 1];
      const E = this.own[z + 2];
      const S = x + k * w;
      const L = k * m;
      const N = E * y * Math.cos(k * w) - j * p * Math.sin(k * w);
      const F =
        j * p * Math.cos(k * w) +
        E * y * Math.sin(k * w) * 0.5 +
        Math.sin(k * 3.4 + o * 1.1) * 6;
      g.set(
        i.x + L * Math.cos(S) - N * Math.sin(S),
        i.y + F,
        i.z + L * Math.sin(S) + N * Math.cos(S),
      );
      let $ = (g.x - this.at[z]) * 1.5;
      let P = (g.y - this.at[z + 1]) * 1.5;
      let V = (g.z - this.at[z + 2]) * 1.5;
      const _ = Math.sqrt($ * $ + P * P + V * V);
      const D = 42;
      if (_ > D) {
        $ *= D / _;
        P *= D / _;
        V *= D / _;
      }
      const ut = this.at[z] - e.x;
      const nt = this.at[z + 1] - e.y;
      const Lt = this.at[z + 2] - e.z;
      const Mt = ut * ut + nt * nt + Lt * Lt;
      if (Mt < 150) {
        const Bt = ((1 - Mt / 150) * 60) / Math.sqrt(Mt + 0.5);
        $ += ut * Bt;
        P += nt * Bt;
        V += Lt * Bt;
      }
      const st = 1 - Math.exp(-t * 2.4);
      this.v[z] += ($ - this.v[z]) * st;
      this.v[z + 1] += (P - this.v[z + 1]) * st;
      this.v[z + 2] += (V - this.v[z + 2]) * st;
      this.at[z] += this.v[z] * t;
      this.at[z + 1] += this.v[z + 1] * t;
      this.at[z + 2] += this.v[z + 2] * t;
      const Ft = Math.sqrt(this.v[z] ** 2 + this.v[z + 2] ** 2);
      this.phase[M] += t * (17 + (M % 7));
      this.birds.put(
        M,
        g.set(this.at[z], this.at[z + 1], this.at[z + 2]),
        Math.atan2(this.v[z], this.v[z + 2]),
        Math.atan2(this.v[z + 1], Math.max(Ft, 1)) * 0.7,
        0,
        1.5,
        this.phase[M],
        1,
      );
    }
    this.birds.show(this.n);
  }
  dispose() {
    this.birds.dispose();
  }
}
class Di {
  constructor(t) {
    defineField(this, "group", new Et());
    defineField(this, "fade", T(1));
    defineField(this, "origin", T(new b()));
    defineField(this, "ex", T(new b(1, 0, 0)));
    defineField(this, "ey", T(new b(0, 1, 0)));
    defineField(this, "ez", T(new b(0, 0, 1)));
    defineField(this, "focus", T(new ye()));
    defineField(this, "slope", T(new ye()));
    defineField(this, "right", T(new b(1, 0, 0)));
    defineField(this, "up", T(new b(0, 1, 0)));
    defineField(this, "clock", T(0));
    defineField(this, "owned", []);
    defineField(this, "a", new b());
    defineField(this, "b", new b());
    t.forEach((s, e) => this.group.add(this.make(s, e)));
  }
  make(t, s) {
    const e = t.count;
    let o = ((t.seed ?? 1) * 7919 + s * 104729) >>> 0;
    const i = () => {
      o = (o + 1831565813) >>> 0;
      let N = o;
      N = Math.imul(N ^ (N >>> 15), N | 1);
      N ^= N + Math.imul(N ^ (N >>> 7), N | 61);
      return ((N ^ (N >>> 14)) >>> 0) / 4294967296;
    };
    const n = new Float32Array(e * 4);
    const r = new Float32Array(e * 3);
    const h = new Float32Array(e * 2);
    const a = new R();
    for (let N = 0; N < e; N++) {
      const F = i() ** 4;
      n.set([i(), i(), i(), t.size[0] + (t.size[1] - t.size[0]) * F], N * 4);
      t.colour(i, a);
      r.set([a.r, a.g, a.b], N * 3);
      h.set(
        t.kind === "star"
          ? [i() * 40, 0.6 + i() * 2.4]
          : [i() * Math.PI, 0.3 + i() * 0.7],
        N * 2,
      );
    }
    const u = new Vt(2, 2);
    u.setAttribute("seed", new Ot(n, 4));
    u.setAttribute("tone", new Ot(r, 3));
    u.setAttribute("aux", new Ot(h, 2));
    const d = new B({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: hs,
    });
    const f = G("seed", "vec4");
    const m = G("aux", "vec2");
    const p = t.period;
    const y = I(t.depth[0], t.depth[1], f.z);
    const x = this.focus.add(this.slope.mul(y));
    const w = Hs(f.xy.sub(x.div(p)).add(0.5))
      .sub(0.5)
      .mul(p);
    const g = x.add(w);
    const M = this.origin
      .add(this.ex.mul(g.x))
      .add(this.ey.mul(g.y))
      .add(this.ez.mul(y));
    const z = M.sub(Dt).length();
    const k = ct.xy;
    d.positionNode = M.add(
      this.right.mul(k.x).add(this.up.mul(k.y)).mul(f.w.mul(z)),
    );
    const j = Fe(O(1).sub(C(p * 0.4, p * 0.5, St(wt(w.x), wt(w.y)))));
    const E = rs().sub(0.5).mul(2);
    let S;
    if (t.kind === "star") {
      const N = E.length();
      const F = zt(this.clock.mul(m.y).add(m.x)).mul(0.22).add(1);
      S = O(1)
        .sub(C(0, 0.4, N))
        .add(
          O(1)
            .sub(C(0, 1, N))
            .pow(2.5)
            .mul(0.45),
        )
        .mul(F);
    } else {
      const N = us(m.x);
      const F = zt(m.x);
      const P = Rt(
        E.x.mul(N).sub(E.y.mul(F)),
        E.x.mul(F).add(E.y.mul(N)).div(m.y),
      ).length();
      S = it(P.mul(P).mul(-9))
        .mul(0.9)
        .add(it(P.mul(-3.2)).mul(0.3))
        .mul(O(1).sub(C(0.75, 1, P)));
    }
    d.colorNode = G("tone", "vec3").mul(S).mul(j).mul(this.fade);
    const L = new pt(u, d, e);
    L.frustumCulled = false;
    L.renderOrder = t.front ? 7 : -4;
    this.owned.push(u, d);
    return L;
  }
  update(t, s, e, o) {
    this.clock.value += t;
    this.group.visible = this.fade.value > 0.003;
    if (!this.group.visible) {
      return;
    }
    const i = o(0, 0, this.origin.value);
    const n = o(1, 0, this.ex.value).sub(i);
    const r = o(0, 1, this.ey.value).sub(i);
    const h = n.length();
    const a = this.ez.value.crossVectors(n, r).setLength(h);
    if (this.a.copy(s.position).sub(e).dot(a) < 0) {
      a.negate();
    }
    const u = this.a.copy(e).sub(i);
    const d = 1 / (h * h);
    this.focus.value.set(u.dot(n) * d, u.dot(r) * d);
    const f = this.b.copy(e).sub(s.position);
    const m = f.dot(a) * d;
    if (Math.abs(m) > 1e-9) {
      this.slope.value.set((f.dot(n) * d) / m, (f.dot(r) * d) / m);
    }
    const p = s.matrixWorld.elements;
    this.right.value.set(p[0], p[1], p[2]);
    this.up.value.set(p[4], p[5], p[6]);
  }
  dispose() {
    for (const t of this.owned) {
      t.dispose();
    }
  }
}
const SPACE_NEBULA = {
  stars: 150,
  size: 82,
  edge: 96,
  pull: 36,
  home: 54,
  away: 46,
  speed: 11,
  reach: 6.5,
  reachPer: 3,
  enter: 2.6,
  core: 4.5,
};
function Hi(l) {
  let t = l >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let s = t;
    s = Math.imul(s ^ (s >>> 15), s | 1);
    s ^= s + Math.imul(s ^ (s >>> 7), s | 61);
    return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
  };
}
const Xs = {
  type: "spiral",
  seed: 0,
  arms: 2,
  twist: 2.1,
  turn: 0,
  spiral: 1,
  bar: 0,
  squash: 1,
  clumps: 0,
  ring: 0,
  gas: 1,
  warm: 0,
};
const xe = {
  at: 0.6,
  wide: 0.13,
};
function pn(l, t, s = Xs) {
  const e = 7 + t * (SPACE_NEBULA.size - 7);
  const o = (l * Math.PI * 2) / s.arms + Math.log(e / 7) * s.twist;
  return {
    d: e,
    a: o,
  };
}
const Co = new Map();
function Va(l, t = Xs, s = true) {
  const e = Hi(l * 131 + 7);
  const o = (d, f, m, p, y) => ({
    id: d,
    kind: f,
    r: m,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    distance: p,
    period: Infinity,
    phase: y / (Math.PI * 2),
    reach:
      f === "sun" ? undefined : SPACE_NEBULA.reach + m * SPACE_NEBULA.reachPer,
    done: false,
  });
  const i = [o("core", "sun", 3.2, 0, 0)];
  const n = [];
  if (s) {
    const d = pn(0, (SPACE_NEBULA.home - 7) / (SPACE_NEBULA.size - 7));
    i.push(o("home", "home", 0.9, d.d, d.a));
    Co.set("home", 0.55);
    n.push(d);
  }
  const r = Array.from(
    {
      length: 5,
    },
    () => ({
      x: (e() - 0.5) * SPACE_NEBULA.size * 1.1,
      y: (e() - 0.5) * SPACE_NEBULA.size * 1.1,
    }),
  );
  const h = (d, f) =>
    n.every((m) => {
      const p = Math.cos(f) * d - Math.cos(m.a) * m.d;
      const y = Math.sin(f) * d - Math.sin(m.a) * m.d;
      return Math.hypot(p, y) > 6.2;
    });
  let a = 0;
  const u = SPACE_NEBULA.stars + i.length;
  for (let d = 0; i.length < u && a < 6000; a++) {
    let f;
    let m;
    const p = e();
    if (t.ring > 0.5) {
      if (p < 0.86) {
        f =
          SPACE_NEBULA.size * xe.at +
          (e() + e() - 1) * SPACE_NEBULA.size * xe.wide * 1.5;
        m = e() * Math.PI * 2;
      } else {
        f = 8 + e() * 9;
        m = e() * Math.PI * 2;
      }
    } else if (p < 1 - t.spiral) {
      const g = SPACE_NEBULA.size * 0.85 * Math.sqrt(e());
      const M = e() * Math.PI * 2;
      const z = Math.cos(M) * g;
      const k = Math.sin(M) * g * t.squash;
      f = Math.hypot(z, k);
      m = Math.atan2(k, z);
    } else if (e() < t.clumps) {
      const g = r[Math.floor(e() * r.length)];
      const M = g.x + (e() - 0.5) * 26;
      const z = g.y + (e() - 0.5) * 26;
      f = Math.hypot(M, z);
      m = Math.atan2(z, M);
    } else if (p < 1 - t.spiral * 0.2) {
      const g = pn(Math.floor(e() * t.arms), e(), t);
      f = g.d + (e() - 0.5) * 7;
      m = g.a + (e() - 0.5) * (t.type === "flocculent" ? 0.7 : 0.35);
    } else {
      f = 9 + e() * (SPACE_NEBULA.size - 9);
      m = e() * Math.PI * 2;
    }
    if (f < 8 || !h(f, m)) {
      continue;
    }
    n.push({
      d: f,
      a: m,
    });
    const y = e() ** 2;
    const x = `star${d++}`;
    i.push(o(x, "star", 0.45 + y * 0.9, f, m));
    const w = e();
    Co.set(
      x,
      t.ring > 0.5
        ? f < 24
          ? 0.1 + w * 0.4
          : 0.5 + w * 0.5
        : t.warm < -0.2
          ? w * 0.55
          : t.warm > 0.3
            ? 0.4 + w * 0.6
            : w,
    );
  }
  return i;
}
function yn(l, t, s) {
  const e = new WorldState(0, {
    bodies: Va(l),
    pull: SPACE_NEBULA.pull,
    edge: SPACE_NEBULA.edge,
    escapes: true,
    homeCatch: false,
    enterAfter: SPACE_NEBULA.enter,
    coreAfter: SPACE_NEBULA.core,
    homeLast: false,
    falloff: "flat",
  });
  const o = t * -e.sun.y + s * e.sun.x >= 0 ? 1 : -1;
  const i = Math.hypot(e.sun.x, e.sun.y);
  const n = -e.sun.x / i;
  const r = -e.sun.y / i;
  const h = o * 2 * Math.asin(Math.min(1, SPACE_NEBULA.away / (i * 2)));
  const a = Math.cos(h);
  const u = Math.sin(h);
  const d = e.sun.x + i * (n * a - r * u);
  const f = e.sun.y + i * (n * u + r * a);
  e.x = d;
  e.y = f;
  const m = d - e.sun.x;
  const p = f - e.sun.y;
  const y = Math.hypot(m, p);
  e.vx = (-p / y) * o * SPACE_NEBULA.speed;
  e.vy = (m / y) * o * SPACE_NEBULA.speed;
  return e;
}
function ch(l, t, s) {
  const e = new WorldState(0, {
    bodies: Va(l.seed, l, false),
    pull: SPACE_NEBULA.pull,
    edge: SPACE_NEBULA.edge,
    escapes: true,
    homeCatch: false,
    enterAfter: SPACE_NEBULA.enter,
    coreAfter: SPACE_NEBULA.core,
    homeLast: false,
    falloff: "flat",
  });
  Ba(e, t, s);
  return e;
}
function Ba(l, t, s) {
  const e = SPACE_NEBULA.edge - 10;
  const o = l.sun.x + t * e;
  const i = l.sun.y + s * e;
  l.put(o, i, -t * 9 - s * 4, -s * 9 + t * 4);
}
const _s = {
  ember: {
    r: 0.85,
  },
  saffra: {
    r: 1.05,
  },
  thalassa: {
    r: 1.2,
  },
  rime: {
    r: 0.95,
  },
  aurel: {
    r: 3.4,
    giant: true,
  },
  pale: {
    r: 0.6,
    moon: true,
  },
  amaranth: {
    r: 1.25,
  },
  brimstone: {
    r: 0.9,
  },
  noctis: {
    r: 1,
  },
  aurum: {
    r: 1.3,
  },
  coralline: {
    r: 1.1,
  },
  onyx: {
    r: 0.8,
  },
  verdigris: {
    r: 1,
  },
  tempest: {
    r: 2.9,
    giant: true,
  },
  ash: {
    r: 0.5,
    moon: true,
  },
  frost: {
    r: 0.55,
    moon: true,
  },
};
function qa(l) {
  let t = 7;
  for (const u of l) {
    t = Math.imul(t ^ u.charCodeAt(0), 2654435761) >>> 0;
  }
  const s = Hi(t);
  const e = Object.keys(_s);
  for (let u = e.length - 1; u > 0; u--) {
    const d = Math.floor(s() * (u + 1));
    [e[u], e[d]] = [e[d], e[u]];
  }
  const o = e.slice(0, 3 + Math.floor(s() * 4));
  const i = o
    .filter((u) => !_s[u].moon)
    .sort((u, d) => +!!_s[u].giant - +!!_s[d].giant);
  const n = o.filter((u) => _s[u].moon);
  const r = [
    {
      id: "sun",
      kind: "sun",
      r: 3 + s() * 2.5,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      distance: 0,
      period: 1,
      phase: 0,
      done: false,
    },
  ];
  const h = (u) => _s[u].r * (0.85 + s() * 0.35);
  let a = 11;
  for (const u of [...i]) {
    const d = !!_s[u].giant;
    const f = h(u);
    const m = n.length && f > 0.9 && s() < 0.6 ? n.shift() : null;
    a += 6 + s() * 9 + (d ? 6 : 0) + (m ? 3 : 0);
    r.push({
      id: u,
      kind: d ? "giant" : "world",
      natural: d ? "giant" : "world",
      r: f,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      distance: a,
      period: 25 + a * (1.6 + s()),
      phase: s(),
      done: false,
    });
    if (m) {
      r.push({
        id: m,
        kind: "moon",
        natural: "moon",
        r: h(m),
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        distance: f * (d ? 2.9 : 2.3) + 1.5 + s() * 1.2,
        period: 14 + s() * 12,
        phase: s(),
        of: u,
        done: false,
      });
      if (d) {
        a += 3;
      }
    }
  }
  for (const u of n) {
    a += 6 + s() * 8;
    r.push({
      id: u,
      kind: "world",
      natural: "world",
      r: h(u),
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      distance: a,
      period: 25 + a * (1.6 + s()),
      phase: s(),
      done: false,
    });
  }
  return r;
}
function uh(l, t = "") {
  const s = qa(l);
  const e = Math.max(...s.filter((n) => !n.of).map((n) => n.distance));
  const o = new WorldState(0, {
    bodies: s,
    edge: e + 22,
    homeCatch: false,
  });
  const i = s.find((n) => n.id === t);
  if (i) {
    o.rehome(i);
  }
  return o;
}
function wn(l) {
  let t = 2166136261;
  for (const r of l) {
    t = Math.imul(t ^ r.charCodeAt(0), 16777619) >>> 0;
  }
  const s = Hi(t);
  const e = [
    "Al",
    "Be",
    "Ca",
    "Dra",
    "El",
    "Fo",
    "Ga",
    "Hy",
    "Ix",
    "Ka",
    "Lu",
    "Mi",
    "No",
    "Or",
    "Pe",
    "Qua",
    "Ri",
    "Sa",
    "Tor",
    "Ul",
    "Ve",
    "Wy",
    "Zo",
  ];
  const o = [
    "ra",
    "ne",
    "lo",
    "mi",
    "ta",
    "ri",
    "sa",
    "ga",
    "ru",
    "ze",
    "vi",
    "do",
  ];
  const i = ["x", "n", "a", "is", "on", "us", "el", "ar", "ia", "or"];
  const n = (r) => r[Math.floor(s() * r.length)];
  return n(e) + (s() < 0.7 ? n(o) : "") + n(i);
}
function ns(l, t) {
  const s = [
    new R(1, 0.45, 0.3),
    new R(1, 0.7, 0.42),
    new R(1, 0.92, 0.75),
    new R(0.95, 0.97, 1),
    new R(0.65, 0.78, 1),
  ];
  const e = Math.min(0.999, Math.max(0, l)) * (s.length - 1);
  const o = Math.floor(e);
  return t.copy(s[o]).lerp(s[o + 1], e - o);
}
const Yi = {
  points: 1,
  sheet: 1,
  marks: 1,
};
class pe {
  constructor(t, s = 1, e = 0) {
    defineField(this, "mesh");
    defineField(this, "grow");
    defineField(this, "geometry", new Vt(2, 2));
    defineField(this, "material");
    defineField(this, "opacity", T(1));
    this.material = new B({
      transparent: true,
      depthWrite: false,
      blending: hs,
    });
    const o = (this.grow = e > 0 ? 2.6 : 1);
    const i = rs()
      .sub(0.5)
      .mul(o * 2);
    const n = i.length();
    const r = O(1).sub(C(0, s * 0.22, n));
    const h = O(1)
      .sub(C(0, 1, n))
      .pow(2.5)
      .mul(0.55);
    let a = r.add(h);
    if (e > 0) {
      const u = wt(i.x);
      const d = wt(i.y);
      const f = it(d.mul(-24))
        .mul(it(u.mul(-1.7)))
        .add(it(u.mul(-24)).mul(it(d.mul(-1.7))))
        .mul(O(1).sub(C(o * 0.6, o, St(u, d))))
        .mul(e);
      const m = lr(Ca);
      const p = zt(Uo.mul(m.mul(2.6).add(1.2)).add(m.mul(60)))
        .mul(0.16)
        .add(1);
      a = a.add(f).mul(p);
      this.material.colorNode = A(1, 1, 1).mul(r.mul(1.4).add(1));
    }
    this.material.opacityNode = a.mul(this.opacity);
    this.mesh = new pt(this.geometry, this.material, t);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
const ys = {
  faceSize: 112,
  meshSize: 144,
  hydrologySize: 40,
};
const ks = (l) => ({
  type: "world",
  look: {
    ...l,
    radius: 1,
  },
});
const Fo = {
  amaranth: ks({
    surface: {
      kind: "temperate",
      seed: 1,
      ...ys,
      landFraction: 0.66,
      relief: 0.055,
    },
    sea: "water",
    seaColour: "#0c3a66",
    air: {
      colour: [0.5, 0.3, 0.9],
      height: 0.065,
      strength: 0.9,
    },
    clouds: {
      cover: 0.45,
      seed: 3,
      drift: 0.012,
      tint: "#ffe8f4",
    },
    spin: 0.05,
    tilt: 0.3,
    forming: "#e0a0ff",
    recolour: {
      turn: 2.75,
    },
  }),
  brimstone: ks({
    surface: {
      kind: "desert",
      seed: 1,
      ...ys,
      landFraction: 0.7,
      relief: 0.075,
      mountainHeight: 2000,
    },
    sea: "water",
    seaColour: "#8a9a10",
    air: {
      colour: [0.75, 0.7, 0.2],
      height: 0.07,
      strength: 0.7,
    },
    clouds: {
      cover: 0.4,
      seed: 9,
      drift: 0.02,
      tint: "#e0d890",
    },
    spin: 0.04,
    tilt: 0.1,
    forming: "#e8e070",
    recolour: {
      turn: 0.55,
      tint: "#f0e0a0",
    },
  }),
  noctis: ks({
    surface: {
      kind: "lava",
      seed: 1,
      ...ys,
      landFraction: 0.6,
      relief: 0.06,
      mountainHeight: 1700,
    },
    sea: "lava",
    air: {
      colour: [0.15, 0.6, 0.8],
      height: 0.06,
      strength: 0.6,
    },
    spin: 0.03,
    tilt: 0.25,
    forming: "#60e8ff",
    recolour: {
      turn: 2.85,
    },
  }),
  aurum: ks({
    surface: {
      kind: "temperate",
      seed: 1,
      ...ys,
      landFraction: 0.74,
      relief: 0.05,
    },
    sea: "water",
    seaColour: "#0a3a5a",
    air: {
      colour: [0.3, 0.5, 1],
      height: 0.06,
      strength: 0.9,
    },
    clouds: {
      cover: 0.35,
      seed: 14,
      drift: 0.01,
    },
    spin: 0.05,
    tilt: 0.5,
    forming: "#ffd890",
    recolour: {
      turn: -0.95,
      tint: "#ffe6c0",
    },
  }),
  coralline: ks({
    surface: {
      kind: "tropical",
      seed: 1,
      ...ys,
      landFraction: 0.2,
      relief: 0.045,
      mountainHeight: 1300,
    },
    sea: "water",
    seaColour: "#0a6a8a",
    air: {
      colour: [0.25, 0.6, 1],
      height: 0.07,
      strength: 1.1,
    },
    clouds: {
      cover: 0.4,
      seed: 21,
      drift: 0.016,
    },
    spin: 0.07,
    tilt: 0.15,
    forming: "#ffc0c8",
    recolour: {
      tint: "#ffd2d6",
    },
  }),
  onyx: ks({
    surface: {
      kind: "barren",
      seed: 1,
      ...ys,
      landFraction: 0.7,
      relief: 0.065,
      erosionPasses: 4,
    },
    sea: "ice",
    air: {
      colour: [0.5, 0.35, 0.9],
      height: 0.04,
      strength: 0.5,
    },
    spin: 0.05,
    tilt: 0.6,
    forming: "#b0a0ff",
    recolour: {
      tint: "#4a4468",
    },
  }),
  verdigris: ks({
    surface: {
      kind: "desert",
      seed: 1,
      ...ys,
      landFraction: 0.88,
      relief: 0.08,
      mountainHeight: 2100,
    },
    air: {
      colour: [0.9, 0.6, 0.35],
      height: 0.065,
      strength: 0.6,
    },
    spin: 0.06,
    tilt: 0.35,
    forming: "#80e0c0",
    recolour: {
      turn: 2.3,
    },
  }),
  ash: ks({
    surface: {
      kind: "barren",
      seed: 1,
      ...ys,
      landFraction: 0.75,
      relief: 0.06,
      erosionPasses: 4,
    },
    spin: 0.3,
    forming: "#a09088",
    recolour: {
      tint: "#7a675c",
    },
  }),
  frost: ks({
    surface: {
      kind: "ice",
      seed: 1,
      ...ys,
      landFraction: 0.6,
      relief: 0.05,
    },
    sea: "ice",
    spin: 0.25,
    forming: "#e0f0ff",
  }),
  tempest: {
    type: "giant",
    giant: {
      radius: 1,
      look: {
        bands: ["#2a5aa8", "#8ac0e8", "#1a3a7a", "#d8ecff", "#4a80c8"],
        storm: "#f4faff",
        seed: 8.2,
      },
      rings: {
        inner: 1.5,
        outer: 2,
        tint: "#b8d4f0",
        tilt: 0.2,
      },
      air: {
        colour: [0.3, 0.55, 1],
        height: 0.035,
        strength: 0.6,
      },
      spin: 0.18,
      tilt: 0.55,
    },
  },
};
for (const l of Gi) {
  Fo[l.id] =
    l.type === "giant"
      ? {
          type: "giant",
          giant: l.giant,
        }
      : {
          type: "world",
          look: l.look,
        };
  if (l.type === "world" && l.moon) {
    Fo[l.moon.name.toLowerCase()] = {
      type: "world",
      look: l.moon.look,
    };
  }
}
function dh(l) {
  let t = 2166136261;
  for (const s of l) {
    t = Math.imul(t ^ s.charCodeAt(0), 16777619) >>> 0;
  }
  return t;
}
const Jo = (l, t) =>
  `#${new R(l).offsetHSL(t / (Math.PI * 2), 0, 0).getHexString()}`;
function mh(l, t, s) {
  var r;
  var h;
  const e = Fo[l] ?? Fo.saffra;
  const o = dh(t + l);
  const i = landIndex(l, t);
  if (e.type === "giant") {
    const a = e.giant;
    return {
      type: "giant",
      giant: {
        ...a,
        radius: s,
        look: {
          ...a.look,
          bands: a.look.bands.map((u) => Jo(u, i)),
          storm: a.look.storm && Jo(a.look.storm, i),
          seed: (o % 4000) / 100,
        },
        rings:
          a.rings && o % 5 !== 0
            ? {
                inner: 1.3 + ((o >>> 3) % 30) / 100,
                outer: 1.9 + ((o >>> 8) % 50) / 100,
                tint: Jo(a.rings.tint ?? "#d8c7a4", i),
                tilt: (((o >>> 5) % 100) / 100 - 0.5) * 0.5,
              }
            : undefined,
        tilt: (((o >>> 11) % 100) / 100) * 0.7,
      },
    };
  }
  const n = e.look;
  return {
    type: "world",
    look: {
      ...n,
      radius: s,
      surface: {
        ...n.surface,
        ...ys,
        seed: 1 + (o % 90000),
        trees: 0,
      },
      clouds: n.clouds && {
        ...n.clouds,
        seed: o % 97,
      },
      tilt: (((o >>> 7) % 100) / 100) * 0.7,
      recolour: {
        turn: (((r = n.recolour) == null ? undefined : r.turn) ?? 0) + i,
        tint: (h = n.recolour) == null ? undefined : h.tint,
      },
    },
  };
}
const fh = be();
const gn = fh ? 260 : 720;
const ti = 16;
class ph {
  constructor() {
    defineField(this, "group", new Et());
    defineField(this, "rocks", new pe(gn, 1.4));
    defineField(this, "heads", new pe(2, 1, 0.7));
    defineField(this, "tails", new pe(ti * 2, 2.2));
    defineField(this, "belt", []);
    defineField(this, "comets", []);
    defineField(this, "of", null);
    defineField(this, "turn", 0);
    defineField(this, "m", new ht());
    defineField(this, "v", new b());
    defineField(this, "s", new b());
    defineField(this, "c", new R());
    this.heads.mesh.renderOrder = 4;
    this.tails.mesh.renderOrder = 4;
    this.group.add(this.rocks.mesh, this.tails.mesh, this.heads.mesh);
  }
  lay(t) {
    this.of = t;
    this.belt.length = 0;
    this.comets.length = 0;
    const s = t.bodies
      .filter((h) => h.kind !== "sun" && !h.of)
      .map((h) => h.distance)
      .sort((h, a) => h - a);
    let e = (Math.round(s.reduce((h, a) => h + a * 7.13, 3)) | 1) >>> 0;
    const o = () => {
      e = (e * 1664525 + 1013904223) >>> 0;
      return e / 4294967296;
    };
    let i = 0;
    let n = 0;
    for (let h = 1; h < s.length; h++) {
      if (s[h] - s[h - 1] > n) {
        n = s[h] - s[h - 1];
        i = (s[h] + s[h - 1]) / 2;
      }
    }
    if (n > 8) {
      const h = Math.min(3.2, n * 0.2);
      for (let a = 0; a < gn; a++) {
        const u = 0.16 + o() ** 3 * 0.5;
        this.belt.push({
          a: o() * Math.PI * 2,
          d: i + (o() + o() - 1) * h,
          z: (o() - 0.5) * 0.7,
          size: 0.5 + o() ** 2 * 1.3,
          c: new R(0.9, 0.78, 0.66).multiplyScalar(u),
        });
      }
    }
    const r = s[s.length - 1] ?? 40;
    for (let h = 0; h < 2; h++) {
      this.comets.push({
        a: r * (0.55 + o() * 0.4),
        e: 0.62 + o() * 0.22,
        lie: o() * Math.PI * 2,
        at: o() * Math.PI * 2,
        rate: 0.7 + o() * 0.6,
      });
    }
  }
  update(t, s, e, o, i) {
    if (s !== this.of) {
      this.lay(s);
    }
    this.group.visible = i > 0.003;
    if (!this.group.visible) {
      return;
    }
    this.turn += t * 0.006;
    const n = o.position;
    const r = s.sun;
    this.rocks.opacity.value = i;
    this.heads.opacity.value = i;
    this.tails.opacity.value = i;
    let h = 0;
    for (const d of this.belt) {
      const f = d.a + this.turn * (40 / d.d);
      e(r.x + Math.cos(f) * d.d, r.y + Math.sin(f) * d.d, this.v);
      const m = this.v.distanceTo(n);
      this.m.compose(
        this.v,
        o.quaternion,
        this.s.setScalar(m * 0.0016 * d.size),
      );
      this.rocks.mesh.setMatrixAt(h, this.m);
      this.rocks.mesh.setColorAt(h, d.c);
      h++;
    }
    this.rocks.mesh.count = h;
    this.rocks.mesh.instanceMatrix.needsUpdate = true;
    if (this.rocks.mesh.instanceColor) {
      this.rocks.mesh.instanceColor.needsUpdate = true;
    }
    let a = 0;
    let u = 0;
    for (const d of this.comets) {
      const f = (d.a * (1 - d.e * d.e)) / (1 + d.e * Math.cos(d.at));
      d.at += (t * d.rate * 6 * d.a) / (f * f);
      const m = d.at + d.lie;
      const p = r.x + Math.cos(m) * f;
      const y = r.y + Math.sin(m) * f;
      const x = Math.min(1, 14 / f);
      e(p, y, this.v);
      const w = this.v.distanceTo(n);
      this.m.compose(
        this.v,
        o.quaternion,
        this.s.setScalar(w * 0.0042 * this.heads.grow * (0.6 + x)),
      );
      this.heads.mesh.setMatrixAt(a, this.m);
      this.heads.mesh.setColorAt(
        a,
        this.c.setRGB(0.75, 0.9, 1).multiplyScalar(0.5 + x),
      );
      a++;
      const g = 2 + 46 / Math.max(6, f);
      for (let M = 1; M <= ti; M++) {
        const z = (M / ti) ** 1.3;
        e(p + Math.cos(m) * g * z, y + Math.sin(m) * g * z, this.v);
        const k = this.v.distanceTo(n);
        this.m.compose(
          this.v,
          o.quaternion,
          this.s.setScalar(k * 0.0034 * (1 + z * 1.6)),
        );
        this.tails.mesh.setMatrixAt(u, this.m);
        this.tails.mesh.setColorAt(
          u,
          this.c
            .setRGB(0.55, 0.78, 1)
            .multiplyScalar((0.3 + x) * 0.34 * (1 - z) ** 1.4),
        );
        u++;
      }
    }
    this.heads.mesh.count = a;
    this.tails.mesh.count = u;
    for (const d of [this.heads, this.tails]) {
      d.mesh.instanceMatrix.needsUpdate = true;
      if (d.mesh.instanceColor) {
        d.mesh.instanceColor.needsUpdate = true;
      }
    }
  }
  dispose() {
    this.rocks.dispose();
    this.heads.dispose();
    this.tails.dispose();
  }
}
const si = new R(0.8, 0.86, 0.98);
const xn = new R(1, 0.82, 0.46);
const yh = 1.4;
function Zi() {
  return new ur(0.8, 1, 192);
}
function Xi(l, t, s, e) {
  const o = ct;
  const i = new B({
    transparent: true,
    depthWrite: false,
    side: bt,
  });
  const n = we(o.y, o.x).div(Math.PI * 2);
  const r = H(0.5, Hs(n.mul(72).add(e.mul(0.2))));
  const h = wt(O(1).sub(o.xy.length()).sub(s));
  const a = O(1).sub(C(s.mul(0.5), s, h));
  i.colorNode = l;
  i.opacityNode = r.mul(a).mul(t);
  return i;
}
function Ki(l, t, s) {
  const e = l.fov ?? 50;
  const o = Math.max(0.000001, t.distanceTo(l.position));
  const i = typeof innerHeight == "number" ? innerHeight : 900;
  const n = (s / (o * Math.tan(((e / 2) * Math.PI) / 180))) * (i / 2);
  return Math.min(0.09, yh / Math.max(1, n));
}
class xs {
  constructor(t, s = 8) {
    defineField(this, "mesh");
    defineField(this, "tone", T(new b(1, 1, 1)));
    defineField(this, "opacity", T(1));
    defineField(this, "matrix", new ht());
    defineField(this, "size", new b());
    defineField(this, "p", new b());
    defineField(this, "geometry");
    defineField(this, "material");
    this.most = t;
    this.geometry = new Vt(2, 2);
    this.material = new B({
      transparent: true,
      depthWrite: false,
      side: bt,
    });
    this.material.colorNode = this.tone;
    this.material.opacityNode = O(1)
      .sub(C(0.55, 1, rs().sub(0.5).length().mul(2)))
      .mul(this.opacity);
    this.mesh = new pt(this.geometry, this.material, t);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = s;
  }
  colour(t) {
    this.tone.value.set(t.r, t.g, t.b);
  }
  lay(t, s, e, o) {
    let i = 0;
    for (let n = 0; n < s && i < this.most; n++) {
      this.p.set(t[n].x, t[n].y, t[n].z);
      const r = o(n) * this.p.distanceTo(e.position);
      if (!(r <= 0)) {
        this.matrix.compose(this.p, e.quaternion, this.size.setScalar(r));
        this.mesh.setMatrixAt(i++, this.matrix);
      }
    }
    this.mesh.count = i;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
const wh = () => T(new b(1, 1, 1));
const bn = () => T(0);
const Ge = 0.0017;
const Qi = 0.0032;
const Ji = 0.011;
const tn = new R(1.1, 1.05, 0.94);
const sn = new R(1, 0.86, 0.55);
const ho = 120;
const Le = be();
const ze = (l) =>
  Le
    ? {
        ...l,
        air: undefined,
      }
    : l;
const ei = new R(1, 0.86, 0.62);
class gh {
  constructor(t) {
    defineField(this, "group", new Et());
    defineField(this, "light", new cr("#fff0d8", 3.4, 0, 0));
    defineField(this, "slots", new Map());
    defineField(this, "away", new Map());
    defineField(this, "awayStar", "");
    defineField(this, "sun");
    defineField(this, "hoop", Zi());
    defineField(this, "clock", T(0));
    defineField(this, "time", 0);
    defineField(this, "maker", null);
    defineField(this, "eye", new b());
    defineField(this, "orbits", new xs(ho * 9, 7));
    defineField(this, "tether", new xs(40, 9));
    defineField(this, "you", new xs(1, 10));
    defineField(this, "glow", new xs(1, 9));
    defineField(this, "orbitAt", []);
    defineField(
      this,
      "tetherAt",
      Array.from(
        {
          length: 40,
        },
        () => new b(),
      ),
    );
    defineField(this, "at", new b());
    defineField(this, "deep");
    defineField(this, "wanderers", new ph());
    defineField(this, "tone", new R());
    defineField(this, "owned", []);
    this.scale = t;
    this.owned.push(this.hoop);
    this.sun = new Cr(cn.radius * t);
    this.add(this.slots, "sun", this.sun);
    for (const e of Gi) {
      if (e.type === "world" && e.moon) {
        this.add(
          this.slots,
          e.moon.name.toLowerCase(),
          new no(
            ze({
              ...e.moon.look,
              radius: e.moon.look.radius * t,
            }),
          ),
        );
      }
      if (e.type === "giant") {
        this.add(
          this.slots,
          e.id,
          new un(
            ze({
              ...e.giant,
              radius: e.giant.radius * t,
            }),
          ),
        );
      } else {
        this.add(
          this.slots,
          e.id,
          new no(
            ze({
              ...e.look,
              radius: e.look.radius * t,
              surface: {
                ...e.look.surface,
                trees: 0,
              },
            }),
          ),
        );
      }
    }
    const s = new R();
    this.deep = new Di([
      {
        count: Le ? 900 : 2800,
        period: 2000,
        depth: [-950, -170],
        size: [0.0006, 0.0018],
        kind: "star",
        colour: (e, o) => ns(e(), o).multiplyScalar(0.2 + e() ** 3 * 1.4),
      },
      {
        count: Le ? 250 : 760,
        period: 640,
        depth: [-160, -20],
        size: [0.0008, 0.0023],
        kind: "star",
        colour: (e, o) => ns(e(), o).multiplyScalar(0.25 + e() ** 3 * 1.2),
      },
      {
        count: Le ? 30 : 80,
        period: 2800,
        depth: [-1300, -500],
        size: [0.003, 0.011],
        kind: "smudge",
        colour: (e, o) =>
          o
            .copy(s.setRGB(1, 0.8, 0.6))
            .lerp(s.setRGB(0.55, 0.7, 1), e())
            .multiplyScalar(0.12 + e() * 0.22),
      },
      {
        count: Le ? 20 : 50,
        period: 320,
        depth: [6, 30],
        size: [0.0007, 0.0017],
        kind: "star",
        front: true,
        colour: (e, o) => ns(e(), o).multiplyScalar(0.25 + e() * 0.5),
      },
    ]);
    this.group.add(
      this.deep.group,
      this.wanderers.group,
      this.orbits.mesh,
      this.tether.mesh,
      this.you.mesh,
      this.glow.mesh,
      this.light,
    );
    this.you.colour(tn);
    this.glow.colour(sn);
    for (let e = 0; e < ho * 9; e++) {
      this.orbitAt.push(new b());
    }
    this.orbits.colour(si);
    this.tether.colour(xn);
    this.group.visible = false;
  }
  add(t, s, e) {
    const o = wh();
    const i = bn();
    const n = bn();
    const r = Xi(o, i, n, this.clock);
    const h = new X(this.hoop, r);
    h.renderOrder = 8;
    h.frustumCulled = false;
    this.group.add(h);
    if (e) {
      this.group.add(e.group);
    }
    const a = {
      body: e,
      ring: h,
      tone: o,
      show: i,
      thin: n,
    };
    t.set(s, a);
    if (t === this.slots) {
      this.owned.push(r);
      if (e) {
        this.owned.push(e);
      }
    }
    return a;
  }
  make() {
    if (this.maker) {
      return;
    }
    const t = (this.maker = Lr(2));
    for (const { body: s } of this.slots.values()) {
      if (s instanceof no) {
        t.make(s.look.surface).then((e) => {
          if (this.maker) {
            s.setSurface(e);
          }
        });
      }
    }
  }
  visit(t, s) {
    var e;
    for (const o of this.away.values()) {
      this.group.remove(o.ring);
      o.ring.material.dispose();
      if (o.body) {
        this.group.remove(o.body.group);
        o.body.dispose();
      }
    }
    this.away.clear();
    this.awayStar = t;
    this.make();
    for (const o of s) {
      if (o.kind === "sun") {
        continue;
      }
      const i = mh(o.id, t, o.r * this.scale);
      if (i.type === "giant") {
        this.add(this.away, o.id, new un(ze(i.giant)));
        continue;
      }
      const n = new no(ze(i.look));
      this.add(this.away, o.id, n);
      if ((e = this.maker) != null) {
        e.make(i.look.surface).then((r) => {
          if (this.maker && this.awayStar === t) {
            n.setSurface(r);
          }
        });
      }
    }
  }
  update(t, s, e, o, i, n, r) {
    this.time += t;
    this.clock.value = this.time;
    this.group.visible = s !== null;
    if (!s) {
      return;
    }
    const h = r.star === "home";
    if (!h && r.star !== this.awayStar) {
      this.visit(r.star, s.bodies);
    }
    const a = h ? this.slots : this.away;
    i.getWorldPosition(this.eye);
    const u = s.hooked ? null : s.nearest();
    for (const w of [this.slots, this.away]) {
      for (const g of w.values()) {
        if (g.body) {
          g.body.group.visible = false;
        }
        g.ring.visible = false;
      }
    }
    if (h) {
      this.sun.tint.value.set(1, 1, 1);
      this.light.color.set("#fff0d8");
    } else {
      const w = r.star.slice(r.star.indexOf("/") + 1);
      const g = ns(Co.get(w) ?? 0.5, this.tone);
      this.light.color.copy(g).lerp(si, 0.35);
      this.sun.tint.value.set(
        Math.min(1.8, g.r / ei.r),
        Math.min(1.8, g.g / ei.g),
        Math.min(1.8, g.b / ei.b),
      );
    }
    for (const w of s.bodies) {
      const g = w.kind === "sun" ? this.slots.get("sun") : a.get(w.id);
      if (!g) {
        continue;
      }
      const M = e(w.x, w.y, this.at);
      g.ring.visible = true;
      if (g.body && (w.kind !== "home" || r.standIn)) {
        g.body.group.visible = true;
        g.body.group.position.copy(M);
        g.body.group.scale.setScalar(
          (n / this.scale) * (w.kind === "sun" ? w.r / cn.radius : 1),
        );
        g.body.update(t, this.eye);
      }
      g.ring.position.copy(M);
      g.ring.quaternion.copy(i.quaternion);
      g.ring.scale.setScalar(WorldState.reach(w) * n);
      g.thin.value = Ki(i, M, WorldState.reach(w) * n);
      const z = s.hooked === w || u === w;
      const k = z ? xn : si;
      g.tone.value.set(k.r, k.g, k.b);
      const j = (s.hooked === w ? 0.75 : z ? 0.55 : 0.1) * r.marks;
      g.show.value += (j - g.show.value) * (1 - Math.exp(-t * 10));
      if (w.kind === "sun") {
        this.light.position.copy(M);
      }
    }
    let d = 0;
    const f = s.sun;
    for (const w of s.bodies) {
      if (w.kind === "sun") {
        continue;
      }
      const g = w.of ? s.bodies.find((j) => j.id === w.of) : null;
      const M = g ? g.x : f.x;
      const z = g ? g.y : f.y;
      const k = Math.hypot(w.x - M, w.y - z);
      for (let j = 0; j < ho && d < this.orbitAt.length; j++) {
        const E = (j / ho) * Math.PI * 2;
        e(M + Math.cos(E) * k, z + Math.sin(E) * k, this.orbitAt[d++]);
      }
    }
    this.orbits.opacity.value = r.marks * 0.2 * r.points;
    this.orbits.lay(this.orbitAt, d, i, () => 0.0011);
    this.wanderers.update(t, s, e, i, r.points);
    this.deep.fade.value = r.points;
    this.deep.update(t, i, r.look, e);
    const m = s.hooked;
    let p = 0;
    if (m && r.marks > 0.02) {
      const w = e(m.x, m.y, this.at);
      const g = this.tetherAt.length;
      const M = o.distanceTo(w);
      const z = m.r * n;
      for (let k = 1; k < g; k++) {
        const j = k / g;
        if (j * M > M - z) {
          break;
        }
        this.tetherAt[p++].copy(o).lerp(w, j);
      }
    }
    const y = s.entering;
    this.tether.opacity.value = (0.6 + y * 0.4) * r.marks;
    this.tether.lay(this.tetherAt, p, i, () => Ge * (1 + y * 1.3));
    const x = 1 + Math.sin(this.time * 1.6) * 0.08;
    this.you.opacity.value = r.marks * 0.9;
    this.you.lay([o], 1, i, () => Qi);
    this.glow.opacity.value = r.marks * 0.18;
    this.glow.lay([o], 1, i, () => Ji * x);
  }
  dispose() {
    var t;
    var s;
    if ((t = this.maker) != null) {
      t.dispose();
    }
    this.maker = null;
    for (const e of this.owned) {
      e.dispose();
    }
    for (const e of this.away.values()) {
      e.ring.material.dispose();
      if ((s = e.body) != null) {
        s.dispose();
      }
    }
    this.deep.dispose();
    this.wanderers.dispose();
    this.orbits.dispose();
    this.tether.dispose();
    this.you.dispose();
    this.glow.dispose();
  }
}
function Da(l, t, s = 5, e = 0.2, o) {
  const i = e >= 1;
  const n = Rt(t.seed.mul(17.3), t.seed.mul(-9.1));
  const r = (te, se, so) => Ht(te.add(n).add(se), Math.min(so, s), 2.03, 0.55);
  const h = (te, se, so) =>
    o
      ? Ht(A(te.add(n).add(se), o), Math.min(so, s), 2.03, 0.55)
      : r(te, se, so);
  const a = Rt(r(l.mul(0.028), 0, 3), r(l.mul(0.028), 23.7, 3));
  const u = l.add(a.mul(I(9, 18, t.clumps)));
  const d = u.length();
  const f = l.length();
  const m = we(u.y, u.x);
  const p = SPACE_NEBULA.size * xe.at;
  const y = SPACE_NEBULA.size * xe.wide;
  const x = d.sub(p).div(y);
  const w = it(x.mul(x).negate());
  const g = r(Rt(m.mul(5), d.mul(0.05)), 31, 3)
    .mul(0.5)
    .add(0.75);
  const M = C(9, 17, d)
    .mul(O(1).sub(C(p - y * 2.2, p, d)))
    .add(C(p + y * 1.2, p + y * 3, d))
    .clamp(0, 1);
  const z = O(1).sub(M.mul(t.ring).mul(0.94));
  const k = m.sub(hn(St(d, 7).div(7)).mul(t.twist));
  const j = us(k.mul(t.arms)).mul(0.5).add(0.5).pow(2.5);
  const E = C(-0.05, 0.45, r(u.mul(0.035), 77, 3));
  const S = I(I(j, E, t.clumps), w.mul(g), t.ring);
  const L = us(k.add(0.42).mul(t.arms))
    .mul(0.5)
    .add(0.5)
    .pow(9)
    .mul(t.clumps.oneMinus())
    .mul(t.ring.oneMinus());
  const N = O(1).sub(
    L.mul(C(-0.2, 0.5, r(u.mul(0.09), 5.1, 4)))
      .mul(C(6, 18, d))
      .mul(0.92),
  );
  const F = d.div(SPACE_NEBULA.size).clamp(0, 1);
  const $ = C(SPACE_NEBULA.size + 30, SPACE_NEBULA.size - 6, f);
  const P = h(u.mul(0.045), 1.3, 5);
  const V = C(-0.05, 0.6, P);
  const _ = O(1)
    .sub(wt(P.sub(0.12)).mul(5))
    .clamp(0, 1)
    .pow(3);
  const D = O(1).sub(C(0.1, 0.5, r(u.mul(0.07), 61, 4)).mul(0.75));
  const ut = C(-0.15, 0.3, r(l.mul(0.02), 41, 2));
  const nt = C(0.05, 0.55, r(u.mul(0.06), 13, 4))
    .mul(S.mul(0.7).add(0.3))
    .mul(ut);
  const Lt = A(0.02, 0.028, 0.09);
  const Mt = A(0.1, 0.24, 0.9);
  const st = A(0.05, 0.6, 0.85);
  const Ft = A(0.85, 0.08, 0.7);
  const Bt = A(1, 0.25, 0.55);
  const Pt = A(1, 0.33, 0.07);
  const He = A(0.75, 0.13, 0.04);
  const Xt = I(
    I(A(1, 0.72, 0.4), A(1, 0.4, 0.2), t.warm.negate().clamp(0, 1)),
    A(0.74, 0.86, 1),
    t.warm.clamp(0, 1),
  );
  const Is = Lt.mul(it(f.div(-50))).mul(0.9);
  const Ye = I(Mt, st, C(0.3, 0.9, V.mul(ut.oneMinus())))
    .mul(S.mul(0.8).add(0.1))
    .mul(V)
    .mul(I(C(0.15, 0.55, F).max(t.clumps.mul(0.6)), w.mul(1.5), t.ring))
    .mul(0.36);
  const Me = it(d.div(-17)).mul(t.clumps.mul(-0.7).add(1));
  const Vo = I(He, Pt, V)
    .mul(V.mul(0.55))
    .add(I(Pt, Xt, _.pow(2)).mul(_).mul(1.1))
    .mul(Me.mul(1.35))
    .mul(S.mul(0.6).add(0.4));
  const Ze = I(Ft, Bt, _)
    .mul(nt)
    .mul(V.mul(0.8).add(_.mul(0.5)))
    .mul(I(0.55, 0.9, t.clumps))
    .mul(Me.oneMinus().mul(0.7).add(0.3));
  const Xe = Xt.mul(
    it(f.div(-3.5))
      .mul(i ? 2.6 : 1.1)
      .add(it(f.div(-12)).mul(0.18)),
  );
  const Ps = wt(l.x).div(22);
  const Ke = Xt.mul(it(l.y.div(3.4).mul(l.y.div(3.4)).negate()))
    .mul(O(1).sub(C(0.55, 1, Ps)))
    .mul(0.55)
    .mul(t.bar);
  const Qe = qo(Ye.add(Ze), t.turn).add(Vo).mul(t.gas).mul(z);
  const ve = we(l.y, l.x).sub(hn(St(f, 7).div(7)).mul(t.twist));
  const Je = us(ve.mul(t.arms)).mul(0.5).add(0.5).pow(2);
  const J = us(ve.add(0.42).mul(t.arms)).mul(0.5).add(0.5).pow(8);
  const Ct = f.sub(p).div(y);
  const Kt = it(Ct.mul(Ct).negate());
  const Ts = I(
    it(f.div(-24))
      .mul(Je.mul(0.75).add(0.25).mul(t.clumps.oneMinus()).add(E.mul(t.clumps)))
      .mul(
        O(1).sub(
          J.mul(0.6)
            .mul(C(6, 16, f))
            .mul(t.clumps.oneMinus()),
        ),
      ),
    Kt.mul(g)
      .mul(0.5)
      .add(it(f.div(-7)).mul(0.5)),
    t.ring,
  );
  const Os = qo(
    I(
      Xt.mul(A(1, 1.19, 1.7)).min(A(1, 0.9, 0.8)),
      A(0.62, 0.78, 1),
      C(8, 50, f),
    ),
    t.turn.mul(0.5),
  ).mul(Ts);
  let $t = Is.add(
    Qe.mul(N)
      .mul(D)
      .mul(i ? 0.8 : 1 - e * 0.45),
  )
    .add(Os.mul(e * 1.1))
    .add(Xe)
    .add(Ke);
  if (i) {
    const te = Fa(A(l.mul(0.42).add(n), t.seed));
    const se = C(0.16, 0.02, te).mul(Ts.mul(2.2).add(S.mul(0.25)).clamp(0, 1));
    $t = $t
      .add(A(0.8, 0.88, 1).mul(se).mul(0.75))
      .add(Xt.mul(it(f.div(-46))).mul(0.045))
      .add(
        qo(Mt, t.turn)
          .mul(it(f.div(-34)))
          .mul(t.gas.min(1.3))
          .mul(0.09),
      );
  }
  $t = $t.mul($);
  const $s = Rt(l.x, l.y.div(t.squash)).length();
  const to = r(l.mul(0.4), 91, 2).mul(0.25).add(1);
  const ir = Xt.mul(A(1, 1.11, 1.4))
    .min(A(1, 0.92, 0.82))
    .mul(it($s.div(-11)).mul(i ? 1.5 : 0.95))
    .add(Xt.mul(A(0.95, 0.86, 0.95)).mul(it($s.div(-34)).mul(0.28)))
    .add(A(0.5, 0.36, 0.3).mul(it($s.div(-70)).mul(0.08)))
    .mul(to)
    .mul(C(SPACE_NEBULA.size + 30, SPACE_NEBULA.size * 0.5, $s));
  return I(ir, $t, t.spiral);
}
const $e = be();
class xh {
  constructor(t) {
    defineField(this, "mesh");
    defineField(this, "opacity", T(1));
    defineField(this, "geometry", new Vt(2, 2));
    defineField(this, "material");
    this.material = new B({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: bt,
      blending: hs,
    });
    const s = rs().sub(0.5).mul(2);
    const e = s.length();
    const o = O(Ca).mul(7.31);
    const i = Ht(A(s.mul(1.7), o.add(Uo.mul(0.03))), 4, 2.1, 0.55);
    const n = C(1, 0.1, e.add(i.mul(0.6)));
    const r = O(1).sub(wt(i).mul(2.4)).clamp(0, 1).pow(3);
    const h = it(e.mul(e).mul(-7));
    this.material.colorNode = A(1, 1, 1).add(
      A(1.2, 1.1, 1).mul(h.mul(0.9).add(r.mul(0.5))),
    );
    this.material.opacityNode = n
      .pow(2.2)
      .mul(r.mul(0.4).add(0.6))
      .mul(0.38)
      .mul(this.opacity);
    this.mesh = new pt(this.geometry, this.material, t);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.mesh.renderOrder = 0;
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
class bh {
  constructor() {
    defineField(this, "group", new Et());
    defineField(this, "fade", T(1));
    defineField(this, "owned", []);
    const t = new Vt(2, 2);
    const s = ct.xy;
    const e = s.length();
    const o = we(s.y, s.x);
    const i = o.add(Uo.mul(0.5).div(e.add(0.18))).add(e.mul(6));
    const n = Ht(A(us(i).mul(2.2), zt(i).mul(2.2), e.mul(16)), 3, 2.1, 0.55)
      .mul(0.45)
      .add(0.8)
      .clamp(0.3, 1.3);
    const r = O(0.24).div(e.max(0.16)).pow(1.7);
    const h = us(o.sub(0.6)).mul(0.3).add(1);
    const a = O(1).sub(C(0.3, 1, e));
    const u = it(e.sub(0.2).div(0.035).pow(2).negate());
    const d = new B({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: bt,
      blending: hs,
    });
    d.colorNode = I(A(1, 0.5, 0.2), A(1, 0.86, 0.62), r.clamp(0, 1))
      .mul(r.min(1.6).mul(0.5))
      .mul(n)
      .mul(h)
      .mul(a.mul(a))
      .mul(C(0.13, 0.24, e))
      .add(A(1, 0.9, 0.72).mul(u).mul(0.9))
      .mul(this.fade);
    d.opacityNode = O(1);
    const f = new B({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: bt,
    });
    f.colorNode = A(0.01, 0.008, 0.012);
    f.opacityNode = O(1)
      .sub(C(0.1, 0.21, e))
      .mul(0.92)
      .mul(this.fade);
    for (const [m, p] of [
      [f, 2],
      [d, 3],
    ]) {
      const y = new X(t, m);
      y.frustumCulled = false;
      y.renderOrder = p;
      this.group.add(y);
      this.owned.push(m);
    }
    this.owned.push(t);
    this.group.matrixAutoUpdate = false;
  }
  dispose() {
    for (const t of this.owned) {
      t.dispose();
    }
  }
}
class Mh {
  constructor() {
    defineField(this, "mesh");
    defineField(this, "paint", {
      seed: T(0),
      arms: T(2),
      twist: T(2.1),
      turn: T(0),
      spiral: T(1),
      bar: T(0),
      squash: T(1),
      clumps: T(0),
      ring: T(0),
      gas: T(1),
      warm: T(0),
    });
    defineField(this, "fade", T(1));
    defineField(this, "flow", T(0));
    defineField(this, "geometry");
    defineField(this, "material");
    const t = SPACE_NEBULA.size + 34;
    this.geometry = new Vt(t * 2, t * 2);
    this.material = new B({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: bt,
      blending: hs,
    });
    this.material.colorNode = Da(
      ct.xy,
      this.paint,
      5,
      0.2,
      $e ? undefined : this.flow,
    ).mul(this.fade);
    this.material.opacityNode = O(1);
    this.mesh = new X(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.matrixAutoUpdate = false;
    this.mesh.renderOrder = -1;
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
const Mn = new R(1, 0.82, 0.46);
const vh = new R(0.8, 0.86, 0.98);
const kh = new R(1.15, 0.92, 0.55);
const vn = $e ? 1500 : 3200;
const kn = 22;
const zn = [
  new R(1, 0.3, 0.52),
  new R(1, 0.24, 0.2),
  new R(0.2, 0.8, 0.92),
  new R(0.62, 0.36, 1),
];
class zh {
  constructor(t) {
    defineField(this, "group", new Et());
    defineField(this, "stars");
    defineField(this, "dust");
    defineField(this, "puffs", new xh(kn));
    defineField(this, "nebula", new Mh());
    defineField(this, "heart", new bh());
    defineField(this, "deep");
    defineField(this, "dustAt", []);
    defineField(this, "puffAt", []);
    defineField(this, "ring");
    defineField(this, "ringTone", T(new b(1, 1, 1)));
    defineField(this, "ringShow", T(0));
    defineField(this, "ringThin", T(0));
    defineField(this, "clock", T(0));
    defineField(this, "tether", new xs(40, 9));
    defineField(this, "you", new xs(1, 10));
    defineField(this, "glow", new xs(1, 9));
    defineField(
      this,
      "tetherAt",
      Array.from(
        {
          length: 40,
        },
        () => new b(),
      ),
    );
    defineField(this, "m", new ht());
    defineField(this, "v", new b());
    defineField(this, "s", new b());
    defineField(this, "o", new b());
    defineField(this, "ex", new b());
    defineField(this, "ey", new b());
    defineField(this, "ez", new b());
    defineField(this, "c", new R());
    defineField(this, "time", 0);
    defineField(this, "owned", []);
    this.scale = t;
    this.stars = new pe(SPACE_NEBULA.stars + 4, 1, 0.5);
    this.dust = new pe(vn, 2);
    const s = new R();
    this.deep = new Di([
      {
        count: $e ? 800 : 2400,
        period: 900,
        depth: [-170, -12],
        size: [0.0007, 0.0021],
        kind: "star",
        colour: (i, n) => ns(i(), n).multiplyScalar(0.22 + i() ** 3 * 1.3),
      },
      {
        count: $e ? 180 : 520,
        period: 3800,
        depth: [-1700, -380],
        size: [0.0022, 0.0095],
        kind: "smudge",
        colour: (i, n) =>
          n
            .copy(s.setRGB(1, 0.82, 0.6))
            .lerp(s.setRGB(0.55, 0.7, 1), i())
            .multiplyScalar(0.16 + i() ** 2 * 0.4),
      },
      {
        count: $e ? 40 : 110,
        period: 420,
        depth: [8, 46],
        size: [0.0008, 0.0024],
        kind: "star",
        front: true,
        colour: (i, n) => ns(i(), n).multiplyScalar(0.3 + i() ** 2 * 0.7),
      },
    ]);
    this.lay(Xs);
    const e = Zi();
    const o = Xi(this.ringTone, this.ringShow, this.ringThin, this.clock);
    this.ring = new X(e, o);
    this.ring.frustumCulled = false;
    this.ring.renderOrder = 8;
    this.owned.push(e, o);
    this.tether.colour(Mn);
    this.you.colour(tn);
    this.glow.colour(sn);
    this.group.add(
      this.deep.group,
      this.nebula.mesh,
      this.puffs.mesh,
      this.dust.mesh,
      this.stars.mesh,
      this.heart.group,
      this.ring,
      this.tether.mesh,
      this.you.mesh,
      this.glow.mesh,
    );
    this.group.visible = false;
  }
  update(t, s, e, o, i, n = o, r = Yi) {
    this.time += t;
    this.clock.value = this.time;
    this.group.visible = s !== null;
    if (!s) {
      return;
    }
    const h = i.position;
    const a = 0.5 + Math.sin(this.time * 1.6) * 0.5;
    this.nebula.flow.value = this.time * 0.035;
    this.nebula.fade.value = r.sheet;
    this.stars.opacity.value = r.points;
    this.dust.opacity.value = r.points;
    this.puffs.opacity.value = r.points;
    this.deep.fade.value = r.points;
    this.stars.mesh.visible = this.dust.mesh.visible = r.points > 0.003;
    this.puffs.mesh.visible = r.points > 0.003;
    const u = s.sun;
    const d = e(u.x, u.y, this.o);
    const f = e(u.x + 1, u.y, this.ex).sub(d);
    const m = e(u.x, u.y + 1, this.ey).sub(d);
    const p = this.ez.crossVectors(f, m).setLength(f.length());
    if (this.v.copy(h).sub(d).dot(p) < 0) {
      p.negate();
    }
    let y = 0;
    const x = this.stars.grow;
    for (const S of s.bodies) {
      e(S.x, S.y, this.v);
      const L = this.v.distanceTo(h);
      let N;
      if (S.kind === "sun") {
        this.c.setRGB(1, 0.8, 0.55).multiplyScalar(0.5);
        N = L * 0.034;
      } else if (S.kind === "home") {
        this.c.copy(kh);
        N = L * 0.012;
      } else {
        ns(Co.get(S.id) ?? 0.5, this.c).multiplyScalar(0.7 + S.r * 0.5);
        N = L * (0.006 + S.r * 0.006);
      }
      this.m.compose(this.v, i.quaternion, this.s.setScalar(N * x));
      this.stars.mesh.setMatrixAt(y, this.m);
      this.stars.mesh.setColorAt(y, this.c);
      y++;
    }
    this.stars.mesh.count = y;
    this.stars.mesh.instanceMatrix.needsUpdate = true;
    if (this.stars.mesh.instanceColor) {
      this.stars.mesh.instanceColor.needsUpdate = true;
    }
    this.nebula.mesh.matrix.makeBasis(f, m, p).setPosition(d);
    this.nebula.mesh.matrixWorldNeedsUpdate = true;
    this.nebula.mesh.visible = r.sheet > 0.003;
    this.heart.fade.value = r.points;
    this.heart.group.visible = r.points > 0.003;
    this.heart.group.matrix
      .makeBasis(f, m, p)
      .scale(this.s.setScalar(u.r * 2.3))
      .setPosition(d);
    this.heart.group.matrixWorldNeedsUpdate = true;
    let w = 0;
    for (const S of this.dustAt) {
      this.v
        .copy(d)
        .addScaledVector(f, S.x)
        .addScaledVector(m, S.y)
        .addScaledVector(p, S.z);
      const L = this.v.distanceTo(h);
      this.m.compose(
        this.v,
        i.quaternion,
        this.s.setScalar(L * 0.0035 * S.size),
      );
      this.dust.mesh.setMatrixAt(w, this.m);
      this.dust.mesh.setColorAt(w, S.c);
      w++;
    }
    this.dust.mesh.count = w;
    this.dust.mesh.instanceMatrix.needsUpdate = true;
    if (this.dust.mesh.instanceColor) {
      this.dust.mesh.instanceColor.needsUpdate = true;
    }
    let g = 0;
    for (const S of this.puffAt) {
      this.v
        .copy(d)
        .addScaledVector(f, S.x)
        .addScaledVector(m, S.y)
        .addScaledVector(p, S.z);
      this.m.makeBasis(f, m, p).scale(this.s.setScalar(S.size));
      this.m.setPosition(this.v);
      this.puffs.mesh.setMatrixAt(g, this.m);
      this.puffs.mesh.setColorAt(g, S.c);
      g++;
    }
    this.puffs.mesh.count = g;
    this.puffs.mesh.instanceMatrix.needsUpdate = true;
    if (this.puffs.mesh.instanceColor) {
      this.puffs.mesh.instanceColor.needsUpdate = true;
    }
    this.deep.update(t, i, n, e);
    const M = s.hooked ?? s.nearest();
    const z = M ? WorldState.reach(M) * f.length() : 0;
    if (M) {
      e(M.x, M.y, this.ring.position);
      this.ring.quaternion.copy(i.quaternion);
      this.ring.scale.setScalar(z);
      this.ringThin.value = Ki(i, this.ring.position, z);
      const S = s.hooked ? Mn : vh;
      this.ringTone.value.set(S.r, S.g, S.b);
    }
    const k = (M ? (s.hooked ? 0.75 : 0.45) : 0) * r.marks;
    this.ringShow.value += (k - this.ringShow.value) * (1 - Math.exp(-t * 8));
    this.ring.visible = this.ringShow.value > 0.01;
    const j = s.hooked;
    let E = 0;
    if (j && r.marks > 0.5) {
      const S = e(j.x, j.y, this.v);
      const L = this.tetherAt.length;
      const N = Math.max(1, Math.round(L * s.entering));
      for (let F = 1; F < L && E < N; F++) {
        this.tetherAt[E++].copy(o).lerp(S, F / L);
      }
    }
    this.tether.opacity.value = 0.75;
    this.tether.lay(this.tetherAt, E, i, (S) => (S === E - 1 ? Ge * 1.6 : Ge));
    this.you.opacity.value = r.marks * 0.9;
    this.you.lay([o], 1, i, () => Qi);
    this.glow.opacity.value = r.marks * 0.18;
    this.glow.lay([o], 1, i, () => Ji * (1 + a * 0.08));
  }
  shape(t) {
    const s = this.nebula.paint;
    s.seed.value = (t.seed * 0.618) % 97;
    s.arms.value = t.arms;
    s.twist.value = t.twist;
    s.turn.value = t.turn;
    s.spiral.value = t.spiral;
    s.bar.value = t.bar;
    s.squash.value = t.squash;
    s.clumps.value = t.clumps;
    s.ring.value = t.ring;
    s.gas.value = t.gas;
    s.warm.value = t.warm;
    this.lay(t);
  }
  lay(t) {
    this.dustAt.length = 0;
    this.puffAt.length = 0;
    let s = 11 + t.seed;
    const e = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    const o = () => {
      let a;
      let u;
      let d;
      if (t.ring > 0.5) {
        const f = e() < 0.16;
        const m = e() * Math.PI * 2;
        const p = f
          ? e() * 12
          : SPACE_NEBULA.size * xe.at +
            (e() + e() - 1) * SPACE_NEBULA.size * xe.wide * 1.3;
        d = f ? 0.1 : 0.6;
        a = Math.cos(m) * p;
        u = Math.sin(m) * p;
      } else if (e() > t.spiral) {
        d = e();
        const f = SPACE_NEBULA.size * 0.9 * d ** 1.4;
        const m = e() * Math.PI * 2;
        a = Math.cos(m) * f;
        u = Math.sin(m) * f * t.squash;
      } else {
        const f = Math.floor(e() * t.arms);
        d = e() ** 0.8;
        const m = 3 + d * (SPACE_NEBULA.size + 6);
        const p =
          (f * Math.PI * 2) / t.arms +
          Math.log(Math.max(m, 7) / 7) * t.twist +
          (e() - 0.5) * (0.9 + t.clumps * 3);
        const y = (e() - 0.5) * (4 + m * 0.12) * (1 + t.clumps * 2);
        a = Math.cos(p) * m + Math.cos(p + 1.57) * y;
        u = Math.sin(p) * m + Math.sin(p + 1.57) * y;
      }
      return {
        x: a,
        y: u,
        along: d,
      };
    };
    const i = t.gas < 0.5;
    const n = i ? 12 : 0;
    const r = vn - n * 26;
    for (let a = 0; a < r; a++) {
      const { x: u, y: d, along: f } = o();
      const m = new R();
      const p = i
        ? 0.08 + e() * 0.38
        : t.warm > 0.3
          ? 0.45 + e() * 0.55
          : 0.25 + e() * 0.6;
      ns(p, m).multiplyScalar(0.08 + (1 - f) * 0.22);
      const y = 1.2 + Math.exp(-Math.hypot(u, d) / 16) * 6;
      this.dustAt.push({
        x: u,
        y: d,
        z: (e() + e() - 1) * y * (i ? 2.2 : 1),
        size: 0.6 + e() * 1.6,
        c: m,
      });
    }
    for (let a = 0; a < n; a++) {
      const u = e() * Math.PI * 2;
      const d = 24 + e() * 62;
      const f = Math.cos(u) * d;
      const m = Math.sin(u) * d * Math.max(0.6, t.squash);
      const p = (e() - 0.5) * 26;
      for (let y = 0; y < 26; y++) {
        const x = (e() + e() + e() - 1.5) * 2.4;
        const w = e() * Math.PI * 2;
        const g = new R();
        ns(0.15 + e() * 0.4, g).multiplyScalar(
          Math.exp(-Math.abs(x) * 0.9) * 0.3 + 0.06,
        );
        this.dustAt.push({
          x: f + Math.cos(w) * x,
          y: m + Math.sin(w) * x,
          z: p + (e() - 0.5) * 2,
          size: 0.5 + e() * 0.9,
          c: g,
        });
      }
    }
    const h = t.gas < 0.5 ? 0 : Math.min(kn, Math.round(t.gas * 13));
    for (let a = 0; a < h; a++) {
      let u = o();
      for (let f = 0; f < 6 && Math.hypot(u.x, u.y) < 16; f++) {
        u = o();
      }
      const d = zn[Math.floor(e() * zn.length)].clone();
      d.offsetHSL(t.turn / (Math.PI * 2), 0, 0).multiplyScalar(
        0.45 + e() * 0.4,
      );
      this.puffAt.push({
        x: u.x,
        y: u.y,
        z: 1.2 + e() * 3.2,
        size: 5 + e() ** 2 * 9,
        c: d,
      });
    }
  }
  dispose() {
    this.nebula.dispose();
    this.heart.dispose();
    this.stars.dispose();
    this.dust.dispose();
    this.puffs.dispose();
    this.deep.dispose();
    for (const t of this.owned) {
      t.dispose();
    }
    for (const t of [this.tether, this.you, this.glow]) {
      t.dispose();
    }
  }
}
const GALAXY_FIELD = {
  galaxies: 24,
  size: 80,
  edge: 100,
  pull: 26,
  reach: 4,
  reachPer: 1.5,
  enter: 2.6,
  pace: 2,
  drawn: 1.5,
};
function Ah(l) {
  let t = l >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let s = t;
    s = Math.imul(s ^ (s >>> 15), s | 1);
    s ^= s + Math.imul(s ^ (s >>> 7), s | 61);
    return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
  };
}
const Ns = new Map();
const me = new Map();
const en = new Map();
const Ri = [];
const Sh = {
  type: "elliptical",
  seed: 41,
  arms: 2,
  twist: 2,
  turn: 0,
  spiral: 0,
  bar: 0,
  squash: 0.72,
  clumps: 0,
  ring: 0,
  gas: 0,
  warm: -0.35,
};
const Nh = [
  "Ar",
  "Bel",
  "Cor",
  "Del",
  "Eri",
  "Fen",
  "Gal",
  "Hes",
  "Ith",
  "Kal",
  "Lyr",
  "Mor",
  "Nym",
  "Oph",
  "Per",
  "Quel",
  "Rhe",
  "Sel",
  "Tal",
  "Ur",
  "Vel",
  "Xan",
  "Yr",
  "Zeph",
];
const Ih = ["a", "e", "i", "o", "an", "en", "ar", "or", "is", "el"];
const Th = [
  "dra",
  "nis",
  "tis",
  "mede",
  "lon",
  "thea",
  "rion",
  "vane",
  "sca",
  "dor",
  "mira",
  "quel",
];
function Oh(l) {
  const t = (s) => s[Math.floor(l() * s.length)];
  return t(Nh) + (l() < 0.6 ? t(Ih) : "") + t(Th);
}
const jh = [
  "spiral",
  "spiral",
  "spiral",
  "spiral",
  "spiral",
  "barred",
  "barred",
  "barred",
  "flocculent",
  "flocculent",
  "flocculent",
  "elliptical",
  "elliptical",
  "elliptical",
  "elliptical",
  "lenticular",
  "lenticular",
  "ring",
  "ring",
  "irregular",
  "irregular",
  "starburst",
  "starburst",
];
const An = [0, -0.9, 0.85, -1.9, 1.8, 2.7, -2.7, 0.4, -0.45, 1.3, -1.4];
function Sn(l, t, s) {
  const e = Math.floor(l() * 900) + 3;
  const o = An[s % An.length] + (l() - 0.5) * 0.3;
  const i = {
    type: t,
    seed: e,
    turn: o,
    arms: 2,
    twist: 2,
    spiral: 1,
    bar: 0,
    squash: 1,
    clumps: 0,
    ring: 0,
    gas: 1,
    warm: (l() - 0.5) * 0.5,
  };
  switch (t) {
    case "elliptical":
      return {
        ...i,
        spiral: 0,
        squash: 0.45 + l() * 0.55,
        gas: 0,
        warm: -0.15 - l() * 0.75,
      };
    case "lenticular":
      return {
        ...i,
        arms: 2,
        twist: 2.6 + l(),
        spiral: 0.38 + l() * 0.14,
        squash: 0.8 + l() * 0.2,
        gas: 0.3,
        warm: -0.1 - l() * 0.4,
      };
    case "ring":
      return {
        ...i,
        arms: 2,
        twist: 1.2,
        ring: 1,
        gas: 0.9,
        warm: 0.15 + l() * 0.3,
      };
    case "irregular":
      return {
        ...i,
        twist: 1.4,
        clumps: 0.75 + l() * 0.25,
        gas: 1.15,
        warm: 0.3 + l() * 0.4,
      };
    case "starburst":
      return {
        ...i,
        arms: 2,
        twist: 1.1 + l() * 0.5,
        clumps: 0.45 + l() * 0.15,
        gas: 1.7,
        warm: 0.55 + l() * 0.35,
      };
    case "flocculent":
      return {
        ...i,
        arms: 5 + Math.floor(l() * 3),
        twist: 2.4 + l() * 1.2,
        clumps: 0.28 + l() * 0.12,
        gas: 1.1,
      };
    case "barred":
      return {
        ...i,
        arms: 2,
        twist: 1.5 + l() * 1.1,
        bar: 0.8 + l() * 0.2,
        clumps: l() * 0.15,
      };
    default:
      return {
        ...i,
        arms: l() < 0.55 ? 2 : l() < 0.7 ? 3 : 4,
        twist: 1.3 + l() * 1.6,
        clumps: l() * 0.2,
      };
  }
}
function Pi(l = 2026) {
  const t = Ah(l);
  const s = (a, u, d, f, m) => ({
    id: a,
    kind: u,
    r: d,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    distance: f,
    period: Infinity,
    phase: m / (Math.PI * 2),
    reach: u === "sun" ? 2 : GALAXY_FIELD.reach + d * GALAXY_FIELD.reachPer,
    done: false,
  });
  const e = [s("middle", "sun", 0.4, 0, 0)];
  const o = [];
  const i = (a, u, d) =>
    o.every((f) => Math.hypot(a - f.x, u - f.y) > f.r + d + 7);
  const n = (a, u, d, f) => {
    o.push({
      x: Math.cos(f) * d,
      y: Math.sin(f) * d,
      r: u,
    });
    e.push(s(a, "star", u, d, f));
    en.set(a, {
      tip: 0.15 + t() * 1,
      spin: t() * Math.PI * 2,
    });
  };
  Ri.length = 0;
  Ns.set("home", Xs);
  me.set("home", "The Milky Way");
  n("home", 4.2, 42, 0.6);
  const r = [...jh];
  for (let a = r.length - 1; a > 0; a--) {
    const u = Math.floor(t() * (a + 1));
    [r[a], r[u]] = [r[u], r[a]];
  }
  let h = 0;
  for (let a = 0; e.length < GALAXY_FIELD.galaxies + 1 && h < 4000; h++) {
    const u = 14 + Math.sqrt(t()) * (GALAXY_FIELD.size - 14);
    const d = t() * Math.PI * 2;
    const f = Sn(t, r[a % r.length], a);
    const m =
      f.type === "irregular" || f.type === "starburst"
        ? 1.6 + t() * 1.2
        : f.type === "elliptical"
          ? 2.2 + t() * 3.6
          : 2.8 + t() * 2.8;
    const p = Math.cos(d) * u;
    const y = Math.sin(d) * u;
    if (!i(p, y, m)) {
      continue;
    }
    const x = `galaxy${a++}`;
    Ns.set(x, f);
    me.set(x, Oh(t));
    n(x, m, u, d);
    if (m > 3.6) {
      const w = t() < 0.5 ? 1 : 2;
      for (let g = 0; g < w; g++) {
        const M = m * GALAXY_FIELD.drawn * (1.25 + t() * 0.7);
        const z = t() * Math.PI * 2;
        Ri.push({
          x: p + Math.cos(z) * M,
          y: y + Math.sin(z) * M,
          r: 0.45 + t() * 0.5,
          shape: Sn(t, t() < 0.6 ? "irregular" : "elliptical", a + g),
          tip: t() * 1.1,
          spin: t() * Math.PI * 2,
        });
      }
    }
  }
  return e;
}
function Eh(l, t, s) {
  const e = new WorldState(0, {
    bodies: Pi(),
    pull: GALAXY_FIELD.pull,
    edge: GALAXY_FIELD.edge,
    escapes: false,
    homeCatch: false,
    enterAfter: GALAXY_FIELD.enter * GALAXY_FIELD.pace,
    pace: GALAXY_FIELD.pace,
    homeLast: false,
    falloff: "flat",
  });
  const o = e.bodies.find((n) => n.id === l) ?? e.bodies[1];
  const i = o.r * GALAXY_FIELD.drawn * (SPACE_NEBULA.edge / SPACE_NEBULA.size);
  e.put(o.x + t * i, o.y + s * i, t * 8, s * 8);
  e.shy = o;
  return e;
}
const ee = be();
const Nn = new R(1, 0.82, 0.46);
const Lh = new R(0.8, 0.86, 0.98);
const Us = 72;
const In = SPACE_NEBULA.size + 34;
const lo = 900;
const Ch = 7.5;
const Tn = 30;
function Fh(l, t, s) {
  const e = new Vt(lo * 2, lo * 2);
  const o = new B({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    side: bt,
    blending: hs,
  });
  const i = ct.xy;
  const n = A(i.x, i.y, l);
  const r = A(
    Ht(n.mul(0.004), 3, 2, 0.5),
    Ht(n.mul(0.004).add(17), 3, 2, 0.5),
    0,
  ).mul(60);
  const h = n.add(r);
  const a = O(1)
    .sub(wt(Ht(h.mul(0.006), 4, 2.1, 0.5)).mul(3.2))
    .clamp(0, 1)
    .pow(5);
  const u = O(1)
    .sub(wt(Ht(h.mul(0.011).add(40), 3, 2.1, 0.5)).mul(3.6))
    .clamp(0, 1)
    .pow(5);
  const d = a.mul(u);
  const f = C(-0.1, 0.7, Ht(h.mul(0.0035), 2));
  const m = A(0.16, 0.1, 0.36);
  const p = A(0.42, 0.14, 0.3);
  const y = A(0.03, 0.09, 0.13);
  const x = O(1).sub(C(lo * 0.45, lo, i.length()));
  o.colorNode = m
    .mul(a.add(u.mul(0.6)))
    .mul(0.14)
    .add(p.mul(d).mul(0.55))
    .add(y.mul(f).mul(0.22))
    .add(A(0.015, 0.012, 0.04).mul(it(i.length().div(-260))))
    .mul(x)
    .mul(t)
    .mul(s);
  o.opacityNode = O(1);
  const w = new X(e, o);
  w.frustumCulled = false;
  w.matrixAutoUpdate = false;
  w.renderOrder = -3;
  return {
    mesh: w,
    geometry: e,
    material: o,
  };
}
class Rh {
  constructor(t) {
    defineField(this, "group", new Et());
    defineField(this, "galaxies");
    defineField(this, "gp", new Float32Array(Us * 4));
    defineField(this, "gq", new Float32Array(Us * 4));
    defineField(this, "gr", new Float32Array(Us * 4));
    defineField(this, "fade", T(1));
    defineField(this, "webs", []);
    defineField(this, "deep");
    defineField(this, "jets");
    defineField(this, "novas", new pe(3, 1, 0.9));
    defineField(this, "nova", {
      x: 0,
      y: 0,
      age: 9,
      life: 2.2,
      next: 1.5,
    });
    defineField(this, "ring");
    defineField(this, "ringTone", T(new b(1, 1, 1)));
    defineField(this, "ringShow", T(0));
    defineField(this, "ringThin", T(0));
    defineField(this, "clock", T(0));
    defineField(this, "tether", new xs(40, 9));
    defineField(this, "you", new xs(1, 10));
    defineField(this, "glow", new xs(1, 9));
    defineField(
      this,
      "tetherAt",
      Array.from(
        {
          length: 40,
        },
        () => new b(),
      ),
    );
    defineField(this, "m", new ht());
    defineField(this, "basis", new ht());
    defineField(this, "turn", new ht());
    defineField(this, "v", new b());
    defineField(this, "s", new b());
    defineField(this, "o", new b());
    defineField(this, "ex", new b());
    defineField(this, "ey", new b());
    defineField(this, "ez", new b());
    defineField(this, "c", new R());
    defineField(this, "t1", new b());
    defineField(this, "t2", new b());
    defineField(this, "t3", new b());
    defineField(this, "time", 0);
    defineField(this, "owned", []);
    this.scale = t;
    {
      const n = new Vt(In * 2, In * 2);
      n.setAttribute("gp", new Ot(this.gp, 4));
      n.setAttribute("gq", new Ot(this.gq, 4));
      n.setAttribute("gr", new Ot(this.gr, 4));
      const r = new B({
        transparent: true,
        depthWrite: false,
        side: bt,
        blending: hs,
      });
      const h = G("gp", "vec4");
      const a = G("gq", "vec4");
      const u = G("gr", "vec4");
      r.colorNode = Da(
        ct.xy,
        {
          seed: h.x,
          arms: h.y,
          twist: h.z,
          turn: h.w,
          spiral: a.x,
          bar: a.y,
          squash: a.z,
          clumps: a.w,
          ring: u.x,
          gas: u.y,
          warm: u.z,
        },
        3,
        1,
      )
        .mul(u.w)
        .mul(this.fade)
        .mul(1.2);
      r.opacityNode = O(1);
      this.galaxies = new pt(n, r, Us);
      this.galaxies.frustumCulled = false;
      this.galaxies.count = 0;
      this.galaxies.renderOrder = 1;
      this.owned.push(n, r);
    }
    for (const [n, r, h, a] of ee
      ? [[0, -40, 1, 1]]
      : [
          [0, -40, 1, 1],
          [31, -330, 2.4, 0.75],
        ]) {
      const u = Fh(n, a, this.fade);
      this.webs.push({
        mesh: u.mesh,
        depth: r,
        size: h,
      });
      this.owned.push(u.geometry, u.material);
    }
    const s = new R();
    const e = (n, r, h) =>
      r
        .copy(s.setRGB(1, 0.8, 0.58))
        .lerp(s.setRGB(0.5, 0.68, 1), n())
        .lerp(s.setRGB(1, 0.5, 0.75), n() < 0.2 ? 0.6 : 0)
        .multiplyScalar(h * (0.35 + n() ** 2));
    this.deep = new Di([
      {
        count: ee ? 300 : 900,
        period: 1500,
        depth: [-520, -60],
        size: [0.003, 0.012],
        kind: "smudge",
        colour: (n, r) => e(n, r, 0.42),
      },
      {
        count: ee ? 700 : 2200,
        period: 5200,
        depth: [-2600, -600],
        size: [0.0012, 0.0046],
        kind: "smudge",
        colour: (n, r) => e(n, r, 0.3),
      },
      {
        count: ee ? 900 : 3000,
        period: 3000,
        depth: [-1500, -200],
        size: [0.0006, 0.0015],
        kind: "star",
        colour: (n, r) => ns(n(), r).multiplyScalar(0.3 + n() ** 3 * 0.9),
      },
      {
        count: ee ? 400 : 1300,
        period: 1300,
        depth: [-430, -30],
        size: [0.0009, 0.0027],
        kind: "star",
        colour: (n, r) => ns(n(), r).multiplyScalar(0.35 + n() ** 3 * 1.6),
      },
      {
        count: ee ? 20 : 60,
        period: 420,
        depth: [8, 40],
        size: [0.0008, 0.002],
        kind: "star",
        front: true,
        colour: (n, r) => ns(n(), r).multiplyScalar(0.3 + n() * 0.6),
      },
    ]);
    {
      const n = new Vt(1, 1);
      const r = new B({
        transparent: true,
        depthWrite: false,
        depthTest: false,
        side: bt,
        blending: hs,
      });
      const h = wt(rs().y.sub(0.5)).mul(2);
      const a = wt(rs().x.sub(0.5)).mul(2);
      const u = h.mul(0.55).add(0.06);
      const d = it(a.div(u).pow(2).mul(-3));
      const f = Ht(A(h.mul(9).sub(Uo.mul(0.35)), a.mul(2), 3.1), 3)
        .mul(0.45)
        .add(0.75);
      const m = O(1)
        .sub(h)
        .pow(1.6)
        .mul(C(0, 0.05, h));
      r.colorNode = A(0.5, 0.72, 1)
        .mul(d)
        .mul(f)
        .mul(m)
        .mul(1.5)
        .add(
          A(1, 0.95, 0.9)
            .mul(it(h.mul(-40)))
            .mul(d),
        )
        .mul(this.fade);
      r.opacityNode = O(1);
      this.jets = new X(n, r);
      this.jets.frustumCulled = false;
      this.jets.matrixAutoUpdate = false;
      this.jets.renderOrder = 2;
      this.owned.push(n, r);
    }
    this.novas.mesh.renderOrder = 3;
    const o = Zi();
    const i = Xi(this.ringTone, this.ringShow, this.ringThin, this.clock);
    this.ring = new X(o, i);
    this.ring.frustumCulled = false;
    this.ring.renderOrder = 8;
    this.owned.push(o, i);
    this.tether.colour(Nn);
    this.you.colour(tn);
    this.glow.colour(sn);
    this.group.add(
      this.deep.group,
      ...this.webs.map((n) => n.mesh),
      this.galaxies,
      this.jets,
      this.novas.mesh,
      this.ring,
      this.tether.mesh,
      this.you.mesh,
      this.glow.mesh,
    );
    this.group.visible = false;
  }
  sheet(t, s, e, o, i, n, r, h) {
    this.turn.makeRotationZ(n);
    this.turn.multiply(this.m.makeRotationX(i));
    this.turn.multiply(this.m.makeRotationZ(-n));
    this.m.copy(this.basis).multiply(this.turn);
    this.m.scale(this.s.setScalar((e * o) / SPACE_NEBULA.size));
    this.m.setPosition(s);
    this.galaxies.setMatrixAt(t, this.m);
    this.gp.set([(r.seed * 0.618) % 97, r.arms, r.twist, r.turn], t * 4);
    this.gq.set([r.spiral, r.bar, r.squash, r.clumps], t * 4);
    this.gr.set([r.ring, r.gas, r.warm, h], t * 4);
  }
  update(t, s, e, o, i, n = o, r = Yi, h = null) {
    this.time += t;
    this.clock.value = this.time;
    this.group.visible = s !== null;
    if (!s) {
      return;
    }
    const a = i.position;
    this.fade.value = r.sheet;
    this.deep.fade.value = r.sheet;
    const u = s.sun;
    const d = e(u.x, u.y, this.o);
    const f = e(u.x + 1, u.y, this.ex).sub(d);
    const m = f.length();
    const p = e(u.x, u.y + 1, this.ey).sub(d);
    const y = this.ez.crossVectors(f, p).setLength(m);
    this.basis.makeBasis(
      this.t1.copy(f).divideScalar(m),
      this.t2.copy(p).divideScalar(m),
      this.t3.copy(y).divideScalar(m),
    );
    const x = this.v.copy(a).sub(d).dot(y) < 0 ? -1 : 1;
    for (const N of this.webs) {
      N.mesh.matrix
        .copy(this.basis)
        .scale(this.s.setScalar(m * N.size))
        .setPosition(this.v.copy(d).addScaledVector(y, N.depth * x));
      N.mesh.matrixWorldNeedsUpdate = true;
    }
    let w = 0;
    for (const N of s.bodies) {
      const F = Ns.get(N.id);
      if (!F || w >= Us) {
        continue;
      }
      const $ = en.get(N.id) ?? {
        tip: 0,
        spin: 0,
      };
      this.sheet(
        w++,
        e(N.x, N.y, this.v),
        N.r * GALAXY_FIELD.drawn,
        m,
        $.tip,
        $.spin,
        F,
        h && h.id === N.id ? h.show : 1,
      );
    }
    for (const N of Ri) {
      if (w >= Us) {
        break;
      }
      this.sheet(
        w++,
        e(u.x + N.x, u.y + N.y, this.v),
        N.r * GALAXY_FIELD.drawn,
        m,
        N.tip,
        N.spin,
        N.shape,
        1,
      );
    }
    if (w < Us) {
      this.sheet(w++, d, Ch, m, 0.35, 0.8, Sh, 1);
    }
    this.galaxies.count = w;
    this.galaxies.instanceMatrix.needsUpdate = true;
    for (const N of ["gp", "gq", "gr"]) {
      this.galaxies.geometry.getAttribute(N).needsUpdate = true;
    }
    {
      const N = this.t1
        .copy(y)
        .divideScalar(m)
        .applyAxisAngle(this.t2.copy(f).divideScalar(m), 0.35);
      const F = this.t2.copy(a).sub(d).cross(N).normalize();
      const $ = this.t3.crossVectors(F, N);
      this.jets.matrix
        .makeBasis(F.multiplyScalar(m * Tn * 0.2), N.multiplyScalar(m * Tn), $)
        .setPosition(d);
      this.jets.matrixWorldNeedsUpdate = true;
    }
    this.deep.update(t, i, n, e);
    const g = this.nova;
    g.age += t;
    g.next -= t;
    if (g.next <= 0) {
      const N = s.bodies.filter(($) => Ns.has($.id));
      const F = N[Math.floor(Math.random() * N.length)];
      if (F) {
        const $ = Math.random() * Math.PI * 2;
        const P = Math.sqrt(Math.random()) * F.r * GALAXY_FIELD.drawn * 0.55;
        g.x = F.x + Math.cos($) * P;
        g.y = F.y + Math.sin($) * P;
        g.age = 0;
        g.life = 1.6 + Math.random() * 1.2;
      }
      g.next = 2.2 + Math.random() * 3.6;
    }
    const M =
      g.age < g.life
        ? Math.min(1, g.age / 0.12) * Math.exp(-g.age * (3.2 / g.life))
        : 0;
    if (M > 0.01 && r.sheet > 0.5) {
      e(g.x, g.y, this.v);
      const N = this.v.distanceTo(a);
      this.m.compose(
        this.v,
        i.quaternion,
        this.s.setScalar(N * 0.011 * this.novas.grow * (0.5 + M * 0.5)),
      );
      this.novas.mesh.setMatrixAt(0, this.m);
      this.novas.mesh.setColorAt(
        0,
        this.c.setRGB(0.85, 0.92, 1).multiplyScalar(M * 2.2),
      );
      this.novas.mesh.count = 1;
      this.novas.mesh.instanceMatrix.needsUpdate = true;
      if (this.novas.mesh.instanceColor) {
        this.novas.mesh.instanceColor.needsUpdate = true;
      }
    } else {
      this.novas.mesh.count = 0;
    }
    const z = s.nearest();
    const k = s.hooked ?? (z && z.kind !== "sun" ? z : null);
    if (k) {
      e(k.x, k.y, this.ring.position);
      this.ring.quaternion.copy(i.quaternion);
      this.ring.scale.setScalar(WorldState.reach(k) * m);
      this.ringThin.value = Ki(i, this.ring.position, WorldState.reach(k) * m);
      const N = s.hooked ? Nn : Lh;
      this.ringTone.value.set(N.r, N.g, N.b);
    }
    const j = (k ? (s.hooked ? 0.75 : 0.45) : 0) * r.marks;
    this.ringShow.value += (j - this.ringShow.value) * (1 - Math.exp(-t * 8));
    this.ring.visible = this.ringShow.value > 0.01;
    const E = s.hooked;
    let S = 0;
    if (E && E.kind !== "sun" && r.marks > 0.5) {
      const N = e(E.x, E.y, this.v);
      const F = this.tetherAt.length;
      const $ = Math.max(1, Math.round(F * s.entering));
      for (let P = 1; P < F && S < $; P++) {
        this.tetherAt[S++].copy(o).lerp(N, P / F);
      }
    }
    this.tether.opacity.value = 0.75;
    this.tether.lay(this.tetherAt, S, i, (N) => (N === S - 1 ? Ge * 1.6 : Ge));
    const L = 0.5 + Math.sin(this.time * 1.6) * 0.5;
    this.you.opacity.value = r.marks * 0.9;
    this.you.lay([o], 1, i, () => Qi);
    this.glow.opacity.value = r.marks * 0.18;
    this.glow.lay([o], 1, i, () => Ji * (1 + L * 0.08));
  }
  dispose() {
    this.deep.dispose();
    this.novas.dispose();
    for (const t of this.owned) {
      t.dispose();
    }
    for (const t of [this.tether, this.you, this.glow]) {
      t.dispose();
    }
  }
}
const Ae = (l) => U.smoothstep(l, 0, 1);
class Ph {
  constructor() {
    defineField(this, "on", false);
    defineField(this, "out", true);
    defineField(this, "t", 1);
    defineField(this, "z", 0);
    defineField(this, "inner", new ht());
    defineField(this, "outer", new ht());
    defineField(this, "innerScale", 1);
    defineField(this, "outerScale", 1);
    defineField(this, "seconds", 2.2);
    defineField(this, "ratio", 1);
    defineField(this, "tilt", new Q());
    defineField(this, "untilt", new Q());
    defineField(this, "pI", new b());
    defineField(this, "pA", new b());
    defineField(this, "cI", new b());
    defineField(this, "bO", new b());
    defineField(this, "drift", new b());
    defineField(this, "q", new Q());
    defineField(this, "s", new b());
    defineField(this, "v", new b());
    defineField(this, "base", new b());
    defineField(this, "m", new ht());
    defineField(this, "none", new Q());
  }
  begin(t) {
    this.on = true;
    this.out = t.out;
    this.t = 0;
    this.seconds = t.seconds ?? 2.2;
    this.ratio = Math.max(1.001, t.ratio);
    this.tilt.copy(t.tilt ?? this.none);
    this.untilt.copy(this.tilt).invert();
    this.pI.copy(t.pigeonInner);
    this.cI.copy(t.centreInner);
    this.bO.copy(t.bodyOuter);
    this.pA.copy(t.out ? t.pigeonOuter : t.pigeonInner);
    this.drift
      .copy(this.cI)
      .sub(this.pI)
      .applyQuaternion(this.tilt)
      .multiplyScalar(-1 / this.ratio)
      .add(this.bO)
      .sub(t.pigeonOuter);
    this.set();
  }
  step(t) {
    if (this.on) {
      this.t = Math.min(1, this.t + t / this.seconds);
      if (this.t >= 1) {
        this.on = false;
        this.inner.identity();
        this.outer.identity();
        this.innerScale = this.outerScale = 1;
        this.z = this.out ? 1 : 0;
        return true;
      } else {
        this.set();
        return false;
      }
    } else {
      return false;
    }
  }
  set() {
    const t = U.smootherstep(this.t, 0, 1);
    const s = (this.z = this.out ? t : 1 - t);
    const e = Math.pow(this.ratio, -s);
    this.q.copy(this.none).slerp(this.tilt, s);
    this.base.copy(this.pA).addScaledVector(this.drift, Ae(s));
    this.inner
      .compose(this.base, this.q, this.s.setScalar(e))
      .multiply(this.m.makeTranslation(-this.pI.x, -this.pI.y, -this.pI.z));
    this.innerScale = e;
    this.v
      .copy(this.cI)
      .sub(this.pI)
      .applyQuaternion(this.q)
      .multiplyScalar(e)
      .add(this.base);
    this.q.multiply(this.untilt);
    this.outer
      .compose(this.v, this.q, this.s.setScalar(e * this.ratio))
      .multiply(this.m.makeTranslation(-this.bO.x, -this.bO.y, -this.bO.z));
    this.outerScale = e * this.ratio;
  }
  get innerPoints() {
    return 1 - Ae(this.z / 0.5);
  }
  get innerSheet() {
    return 1 - Ae((this.z - 0.78) / 0.22);
  }
  get outerAll() {
    return Ae((this.z - 0.08) / 0.5);
  }
  get outerBody() {
    return Ae((this.z - 0.78) / 0.22);
  }
}
class $h {
  constructor(t, s) {
    defineField(this, "mesh");
    defineField(this, "at");
    defineField(this, "tone");
    defineField(this, "turn");
    defineField(this, "v");
    defineField(this, "state");
    defineField(this, "next", 0);
    defineField(this, "right", T(new b(1, 0, 0)));
    defineField(this, "up", T(new b(0, 1, 0)));
    defineField(this, "live", 0);
    this.count = t;
    this.at = new Float32Array(t * 4);
    this.tone = new Float32Array(t * 4);
    this.turn = new Float32Array(t);
    this.v = new Float32Array(t * 3);
    this.state = new Float32Array(t * 7);
    const e = new Vt(2, 2);
    for (const [m, p, y] of [
      ["fleck", this.at, 4],
      ["tone", this.tone, 4],
      ["turn", this.turn, 1],
    ]) {
      const x = new Ot(p, y);
      x.setUsage(ss);
      e.setAttribute(m, x);
    }
    const o = new B({
      side: bt,
    });
    const i = G("fleck", "vec4");
    const n = G("tone", "vec4");
    const r = G("turn", "float");
    const h = ct.xy.mul(Rt(0.62, 1));
    const a = us(r);
    const u = zt(r);
    const d = Rt(h.x.mul(a).sub(h.y.mul(u)), h.x.mul(u).add(h.y.mul(a))).mul(
      i.w,
    );
    o.positionNode = i.xyz.add(this.right.mul(d.x)).add(this.up.mul(d.y));
    o.colorNode = I(
      Fe(s(n.xyz, A(0, 1, 0), i.xyz, 0.6, false)),
      n.xyz.mul(n.w),
      H(0.001, n.w),
    );
    const f = rs().sub(0.5).mul(2);
    o.opacityNode = H(wt(f.x).add(f.y.mul(f.y).mul(0.9)), O(0.95));
    o.alphaTest = 0.5;
    this.mesh = new pt(e, o, t);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
  }
  emit(t, s, e) {
    const o = this.next++ % this.count;
    this.at.set([t.x, t.y, t.z, e.size], o * 4);
    this.tone.set([e.colour.r, e.colour.g, e.colour.b, e.glow ?? 0], o * 4);
    this.turn[o] = Math.random() * 6.28;
    this.v.set([s.x, s.y, s.z], o * 3);
    this.state.set(
      [
        e.life,
        e.life,
        e.size,
        (Math.random() - 0.5) * 9,
        e.drag ?? 1.6,
        e.fall ?? 3,
        e.grow ?? 1,
      ],
      o * 7,
    );
    this.live = Math.max(this.live, e.life);
  }
  burst(t, s, e, o, i) {
    const n = new b();
    for (let r = 0; r < t; r++) {
      n.set(Math.random() - 0.5, Math.random() * 0.8 + 0.1, Math.random() - 0.5)
        .normalize()
        .multiplyScalar(o * (0.35 + Math.random() * 0.65))
        .add(e);
      this.emit(s, n, i(r));
    }
  }
  update(t, s, e) {
    this.live -= t;
    this.mesh.visible = this.live > 0;
    if (this.live <= 0) {
      return;
    }
    const o = s.matrixWorld.elements;
    this.right.value.set(o[0], o[1], o[2]);
    this.up.value.set(o[4], o[5], o[6]);
    const { at: i, v: n, state: r } = this;
    for (let h = 0; h < this.count; h++) {
      const a = h * 7;
      if (r[a] <= 0) {
        continue;
      }
      r[a] -= t;
      const u = h * 4;
      const d = h * 3;
      if (r[a] <= 0) {
        i[u + 3] = 0;
        continue;
      }
      const f = Math.exp(-t * r[a + 4]);
      n[d] *= f;
      n[d + 1] = n[d + 1] * f - r[a + 5] * t;
      n[d + 2] *= f;
      i[u] += n[d] * t;
      i[u + 1] += n[d + 1] * t;
      i[u + 2] += n[d + 2] * t;
      if (r[a + 5] > 0 && i[u + 1] < 30) {
        const p = e(i[u], i[u + 2]) + 0.06;
        if (i[u + 1] < p) {
          i[u + 1] = p;
          n[d] = n[d + 1] = n[d + 2] = 0;
          r[a + 3] *= Math.exp(-t * 8);
        }
      }
      this.turn[h] += r[a + 3] * t;
      const m = 1 - r[a] / r[a + 1];
      i[u + 3] = r[a + 2] * (1 + (r[a + 6] - 1) * m) * Math.min(1, r[a] / 0.35);
    }
    for (const h of ["fleck", "tone", "turn"]) {
      this.mesh.geometry.getAttribute(h).needsUpdate = true;
    }
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
class oi {
  constructor(t) {
    defineField(this, "mesh");
    defineField(this, "position");
    defineField(this, "fade");
    defineField(this, "points", []);
    defineField(this, "clock", 0);
    defineField(this, "laid", 0);
    defineField(this, "side", new b());
    defineField(this, "along", new b());
    defineField(this, "n");
    defineField(this, "widthScale", 1);
    this.options = t;
    const s = (this.n = t.points ?? 48);
    this.position = new Float32Array(s * 2 * 3);
    this.fade = new Float32Array(s * 2);
    const e = new Float32Array(s * 2);
    const o = new Uint16Array((s - 1) * 6);
    for (let m = 0; m < s; m++) {
      e[m * 2] = -1;
      e[m * 2 + 1] = 1;
      if (m < s - 1) {
        const p = m * 2;
        o.set([p, p + 1, p + 2, p + 1, p + 3, p + 2], m * 6);
      }
    }
    const i = new es();
    const n = new q(this.position, 3);
    const r = new q(this.fade, 1);
    n.setUsage(ss);
    r.setUsage(ss);
    i.setAttribute("position", n);
    i.setAttribute("fade", r);
    i.setAttribute("across", new q(e, 1));
    i.setIndex(new q(o, 1));
    const h = new B({
      transparent: true,
      depthWrite: false,
      side: bt,
    });
    const a = G("fade", "float");
    const u = G("across", "float");
    const d = A(...t.head.toArray());
    const f = A(...t.tail.toArray());
    h.colorNode = I(f, d, a.mul(a).mul(a));
    h.opacityNode = a.mul(O(1).sub(u.mul(u))).mul(t.opacity ?? 1);
    this.mesh = new X(i, h);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.mesh.renderOrder = 6;
  }
  update(t, s, e, o) {
    this.clock += t;
    const { points: i, n, options: r } = this;
    while (i.length && this.clock - i[i.length - 1].born > r.life) {
      i.pop();
    }
    if (e > 0 || i.length) {
      if (!i.length || this.clock - this.laid > 1 / 60) {
        this.laid = this.clock;
        const h =
          i.length >= n
            ? i.pop()
            : {
                at: new b(),
                born: 0,
                strength: 0,
              };
        h.at.copy(s);
        h.born = this.clock;
        h.strength = e;
        i.unshift(h);
      } else {
        i[0].at.copy(s);
        i[0].strength = Math.max(i[0].strength, e);
      }
    }
    this.mesh.visible = i.length > 1;
    if (this.mesh.visible) {
      for (let h = 0; h < n; h++) {
        const a = i[Math.min(h, i.length - 1)];
        const u = i[Math.max(0, Math.min(h, i.length - 1) - 1)];
        const d = i[Math.min(i.length - 1, h + 1)];
        const f = Math.min(1, (this.clock - a.born) / r.life);
        this.along.copy(u.at).sub(d.at);
        this.side
          .copy(o.position)
          .sub(a.at)
          .cross(this.along)
          .normalize()
          .multiplyScalar(
            ((r.width[0] + (r.width[1] - r.width[0]) * f) / 2) *
              this.widthScale,
          );
        const m = h * 6;
        this.position[m] = a.at.x - this.side.x;
        this.position[m + 1] = a.at.y - this.side.y;
        this.position[m + 2] = a.at.z - this.side.z;
        this.position[m + 3] = a.at.x + this.side.x;
        this.position[m + 4] = a.at.y + this.side.y;
        this.position[m + 5] = a.at.z + this.side.z;
        const p = h < i.length ? a.strength * (1 - f) : 0;
        this.fade[h * 2] = this.fade[h * 2 + 1] = p;
      }
      this.mesh.geometry.getAttribute("position").needsUpdate = true;
      this.mesh.geometry.getAttribute("fade").needsUpdate = true;
    }
  }
  clear() {
    this.points.length = 0;
    this.mesh.visible = false;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
const ii = 5.2;
const _h = new b(0, 1, 0);
const Uh = new b();
const Wh = new Q();
class Gh {
  constructor() {
    defineField(this, "mesh");
    defineField(this, "heat", T(0));
    defineField(this, "clock", T(0));
    const t = [];
    for (let h = 0; h <= 28; h++) {
      const a = 1.15 - (h / 28) * ii;
      const u =
        a > -0.2
          ? Math.sqrt(Math.max(0, 1 - ((a + 0.2) / 1.35) ** 2)) * 1.4
          : (1 - ((-0.2 - a) / (ii - 1.35)) ** 0.75) * 1.4;
      t.push(new ye(Math.max(0.001, u), a));
    }
    const e = new Wi(t, 28);
    const o = new B({
      transparent: true,
      depthWrite: false,
      side: bt,
    });
    const i = O(1.15).sub(ct.y).div(ii);
    const n = Rt(ct.x, ct.z).normalize();
    const r = kt(
      A(n.x.mul(2.6), n.y.mul(2.6), i.mul(6).sub(this.clock.mul(11))),
    )
      .mul(0.5)
      .add(0.5);
    o.colorNode = I(
      I(A(1.25, 0.9, 0.3), A(1.05, 0.36, 0.02), ts(i, 0.35)),
      A(0.75, 0.05, 0),
      i,
    );
    o.opacityNode = I(O(0.92), ts(r, 1.5).mul(1.25).min(1), C(0.05, 0.3, i))
      .mul(ts(O(1).sub(i), 1.2))
      .mul(this.heat);
    this.mesh = new X(e, o);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.mesh.renderOrder = 7;
  }
  update(t, s, e, o, i) {
    this.clock.value += t;
    this.heat.value = o;
    this.mesh.visible = o > 0.01;
    if (this.mesh.visible) {
      this.mesh.position.copy(s);
      this.mesh.quaternion.copy(
        Wh.setFromUnitVectors(_h, Uh.copy(e).normalize()),
      );
      this.mesh.scale.setScalar(i * (0.9 + o * 0.25));
    }
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
const Zt = (l) => new R(l);
const Ys = Zt("#8794a8");
const rt = Zt("#a7b3c3");
const Nt = Zt("#c0cad5");
const fs = Zt("#6c7a90");
const Zs = Zt("#23262f");
const Ro = Zt("#3a3c47");
const Vh = Zt("#4c5970");
const Bh = Zt("#8f8498");
const vs = Zt("#eef1f4");
const qh = Zt("#2b2b31");
const Dh = Zt("#f0641a");
const Hh = Zt("#d76d76");
const ni = Zt("#19b07c");
const ai = Zt("#a04fc8");
const Ha = 0;
const $i = 1;
const Ya = 2;
function Ve(l) {
  let t = l >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let s = t;
    s = Math.imul(s ^ (s >>> 15), s | 1);
    s ^= s + Math.imul(s ^ (s >>> 7), s | 61);
    return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
  };
}
class Be {
  constructor(t = 1, s = 0) {
    defineField(this, "position", []);
    defineField(this, "colour", []);
    defineField(this, "uv", []);
    defineField(this, "kind", []);
    defineField(this, "hinge", []);
    defineField(this, "flex", []);
    defineField(this, "lean", []);
    defineField(this, "index", []);
    defineField(this, "rand");
    this.arm = s;
    this.rand = Ve(t);
  }
  point(t, s, e, o, i = 0) {
    this.position.push(...t);
    this.colour.push(s.r, s.g, s.b);
    this.uv.push(...e);
    this.kind.push(o, i, 0, 0);
    this.hinge.push(t[0], t[2], this.arm, 0);
    this.flex.push(0, 0, 0, 0);
    this.lean.push(0, 0, 0, 0);
    return this.position.length / 3 - 1;
  }
  sheet(t, s, e) {
    const o = [];
    for (let i = 0; i < t; i++) {
      o.push([]);
      for (let n = 0; n < s; n++) {
        o[i].push(e(i, n));
      }
    }
    for (let i = 0; i + 1 < t; i++) {
      for (let n = 0; n + 1 < s; n++) {
        const r = o[i][n];
        const h = o[i][n + 1];
        const a = o[i + 1][n];
        const u = o[i + 1][n + 1];
        this.index.push(r, a, h, h, a, u);
      }
    }
  }
  ball(t, s, e, o = 10, i = 7) {
    this.sheet(i + 1, o + 1, (n, r) => {
      const h = (n / i) * Math.PI;
      const a = (r / o) * Math.PI * 2;
      return this.point(
        [
          t[0] + Math.sin(h) * Math.cos(a) * s[0],
          t[1] + Math.cos(h) * s[1],
          t[2] + Math.sin(h) * Math.sin(a) * s[2],
        ],
        e,
        [0, 0],
        Ya,
      );
    });
  }
  quill(t, s, e, o, i = {}, n = [0, 0]) {
    const {
      bow: r = 0.03,
      rise: h = 0,
      lead: a = 0.5,
      curl: u = 0,
      tip: d = 0.72,
      point: f = 0.5,
      base: m = 0.2,
      camber: p = 0.11,
      louvre: y = 0.004,
      rows: x = 10,
      cols: w = 5,
      vary: g = 0.07,
      soft: M = 0,
      gloss: z = 0,
      hue: k = 0,
      fold: j = 0,
      flick: E = 0,
      bend: S = 0,
      twist: L = 0,
      lean: N = 0,
    } = i;
    const F = this.rand();
    const $ = 1 + (this.rand() - 0.5) * g;
    const P = x >= 8 ? 2 : 1.6;
    this.sheet(x, w, (V, _) => {
      const D = 1 - (1 - V / (x - 1)) ** P;
      const ut = (_ / (w - 1)) * 2 - 1;
      const nt = (D - d) / (1 - d);
      const Lt =
        Math.min(1, m + D * 3.4) * (D < d ? 1 : Math.max(0, 1 - nt * nt) ** f);
      const Mt = e * (ut > 0 ? a : 1 - a) * Lt * ut;
      const st = t(
        D * s,
        Mt - u * D * D * s,
        h * D - ut * ut * e * p * Lt + ut * y - D * D * r,
      );
      const Ft = o(D);
      this.position.push(st[0], st[1], st[2]);
      this.colour.push(Ft.r * $, Ft.g * $, Ft.b * $);
      this.uv.push(ut, D);
      this.kind.push($i, z, F, M);
      this.hinge.push(n[0], n[1], this.arm, j);
      this.flex.push(S, E, e * 0.5 * L, k);
      this.lean.push(st[3] ?? 0, st[4] ?? 0, st[5] ?? 0, st.length > 3 ? N : 0);
      return this.position.length / 3 - 1;
    });
  }
  feather(t, s, e, o, i, n = {}) {
    const r = Math.sin(s);
    const h = -Math.cos(s);
    const a = Math.cos(s);
    const u = Math.sin(s);
    this.quill(
      (d, f, m) => [t[0] + r * d + a * f, t[1] + m, t[2] + h * d + u * f],
      e,
      o,
      i,
      n,
      [t[0], t[2]],
    );
  }
  geometry() {
    const t = new es();
    const s = (i, n, r) => t.setAttribute(i, new q(new Float32Array(n), r));
    s("position", this.position, 3);
    s("color", this.colour, 3);
    s("uv", this.uv, 2);
    s("kind", this.kind, 4);
    s("hinge", this.hinge, 4);
    s("flex", this.flex, 4);
    t.setIndex(this.index);
    t.computeVertexNormals();
    const e = t.getAttribute("normal");
    const o = new b();
    for (let i = 0; i < e.count; i++) {
      const n = this.lean[i * 4 + 3];
      if (!(n <= 0)) {
        o.fromBufferAttribute(e, i)
          .multiplyScalar(1 - n)
          .add({
            x: this.lean[i * 4] * n,
            y: this.lean[i * 4 + 1] * n,
            z: this.lean[i * 4 + 2] * n,
          })
          .normalize();
        e.setXYZ(i, o.x, o.y, o.z);
      }
    }
    return t;
  }
}
const It =
  (...l) =>
  (t) => {
    const s = new R();
    for (let e = 0; e + 1 < l.length; e++) {
      const [o, i] = l[e];
      const [n, r] = l[e + 1];
      if (t <= n || e + 2 === l.length) {
        const h = Math.min(1, Math.max(0, (t - o) / (n - o || 1)));
        return s.copy(i).lerp(r, h * h * (3 - h * 2));
      }
    }
    return s.copy(l[l.length - 1][1]);
  };
const On = [
  [-0.44, 0.035, 0.012, 0.012],
  [-0.36, 0.03, 0.075, 0.06],
  [-0.24, 0.012, 0.135, 0.12],
  [-0.1, 0, 0.18, 0.165],
  [0.04, -0.008, 0.2, 0.19],
  [0.16, 0, 0.19, 0.19],
  [0.26, 0.04, 0.15, 0.16],
  [0.335, 0.105, 0.1, 0.115],
  [0.39, 0.16, 0.086, 0.09],
  [0.44, 0.195, 0.094, 0.094],
  [0.495, 0.207, 0.09, 0.088],
  [0.54, 0.204, 0.066, 0.066],
  [0.572, 0.198, 0.03, 0.032],
  [0.585, 0.196, 0.004, 0.004],
];
function Go(l) {
  const t = On.length - 1;
  const s = Math.min(t - 0.000001, Math.max(0, l * t));
  const e = Math.floor(s);
  const o = s - e;
  const i = (r) => On[Math.min(t, Math.max(0, r))];
  const n = [0, 0, 0, 0];
  for (let r = 0; r < 4; r++) {
    const [h, a, u, d] = [i(e - 1)[r], i(e)[r], i(e + 1)[r], i(e + 2)[r]];
    n[r] =
      (a * 2 +
        (u - h) * o +
        (h * 2 - a * 5 + u * 4 - d) * o * o +
        (a * 3 - h - u * 3 + d) * o * o * o) *
      0.5;
  }
  return n;
}
const Ss = (l, t, s) => Math.min(1, Math.max(0, (l - t) / (s - t)));
function as(l, t) {
  const [s, e, o, i] = Go(l);
  const n = Math.cos(t);
  const r = n < 0 ? 1 + Math.max(0, 1 - Math.abs(s - 0.1) * 5) * 0.12 : 1;
  return [Math.sin(t) * Math.max(0, o), e + n * Math.max(0, i) * r, s];
}
const on = (l, t) => Math.hypot(l[0] - t[0], l[1] - t[1], l[2] - t[2]);
const Se = (l, t) => on(as(l + 0.003, t), as(l - 0.003, t)) / 0.006;
const Yh = (l, t) => on(as(l, t + 0.01), as(l, t - 0.01)) / 0.02;
function Zh(l, t) {
  const s = as(l, t);
  const e = as(Math.min(1, l + 0.004), t);
  const o = as(Math.max(0, l - 0.004), t);
  const i = as(l, t + 0.02);
  const n = as(l, t - 0.02);
  const r = [e[0] - o[0], e[1] - o[1], e[2] - o[2]];
  const h = [i[0] - n[0], i[1] - n[1], i[2] - n[2]];
  const a = [
    r[1] * h[2] - r[2] * h[1],
    r[2] * h[0] - r[0] * h[2],
    r[0] * h[1] - r[1] * h[0],
  ];
  const [u, d] = Go(l);
  const f = a[0] * s[0] + a[1] * (s[1] - d) + a[2] * (s[2] - u);
  const m = Math.hypot(a[0], a[1], a[2]) * (f < 0 ? -1 : 1) || 1;
  return [a[0] / m, a[1] / m, a[2] / m];
}
function Za(l, t, s, e) {
  e.copy(Ys).lerp(Nt, Math.max(0, -t) * 0.5);
  const o = Math.max(0, 1 - Math.abs(l + 0.25) / 0.1) * Math.max(0, t);
  e.lerp(vs, Math.min(1, o * 1.7));
  e.lerp(fs, Ss(l, -0.31, -0.4) * 0.8);
  const i = Ss(l, 0.02, 0.2) * Ss(l, 0.34, 0.22) * Ss(-t, -0.5, 0.5);
  e.lerp(Bh, i * 0.7);
  e.lerp(Vh, Ss(l, 0.29, 0.4));
  return {
    gloss: Ss(l, 0.17, 0.25) * Ss(l, 0.44, 0.37) * (0.65 + Math.abs(s) * 0.35),
    hue: Ss(l, 0.34, 0.2),
  };
}
const zs = [
  [-0.45, 0.07],
  [-0.2, 0.088],
  [0.05, 0.078],
  [0.2, 0.06],
  [0.3, 0.044],
  [0.4, 0.031],
  [0.5, 0.023],
  [0.58, 0.016],
];
function Xh(l) {
  for (let t = 0; t + 1 < zs.length; t++) {
    if (l <= zs[t + 1][0] || t + 2 === zs.length) {
      const s = Ss(l, zs[t][0], zs[t + 1][0]);
      return zs[t][1] + (zs[t + 1][1] - zs[t][1]) * s;
    }
  }
  return zs[0][1];
}
const Kh = [0.08, 0.214, 0.489];
function Qh(l) {
  const t = Ve(11);
  const s = new R();
  const e = new R();
  for (let o = 0.975, i = 0; o > 0.1; i++) {
    const [n, , r, h] = Go(o);
    const a = Xh(n);
    const u = a * 0.76;
    const d = Math.max(Se(o, 0), Se(o, Math.PI / 2), Se(o, Math.PI));
    const f = (a * 0.36) / d;
    {
      const m = Math.PI * 2 * Math.hypot(r, h) * Math.SQRT1_2;
      const p = Math.max(8, Math.round(m / (u * 0.54)));
      for (let y = 0; y < p; y++) {
        const x = ((y + (i % 2) * 0.5 + (t() - 0.5) * 0.35) / p) * Math.PI * 2;
        const w = o + (t() - 0.5) * 0.4 * f;
        const g = (t() - 0.5) * 0.4;
        const M = Math.cos(g);
        const z = Math.sin(g);
        const k = Se(w, x);
        const j = (P, V, _) => {
          const D = P * M - V * z;
          const ut = P * z + V * M;
          let nt = w - D / k;
          nt = w - D / Se((w + nt) / 2, x);
          nt = Math.min(0.985, Math.max(0.05, nt));
          const Lt = x + ut / Math.max(0.03, Yh(nt, x));
          const Mt = as(nt, Lt);
          const st = Zh(nt, Lt);
          return [
            Mt[0] + st[0] * _,
            Mt[1] + st[1] * _,
            Mt[2] + st[2] * _,
            -st[0],
            -st[1],
            -st[2],
          ];
        };
        const E = as(w, x);
        if (
          E[2] > 0.545 &&
          (Math.hypot(E[0], E[1] - 0.172) < 0.036 ||
            Math.hypot(E[0], (E[1] - 0.2) * 1.5) < 0.03)
        ) {
          continue;
        }
        let S = a * (0.88 + t() * 0.24);
        for (const P of [1, 0.6, 0.3, 0]) {
          S *= P || 0;
          let V = true;
          for (let _ = 0; _ <= 4 && V; _++) {
            const D = j((S * _) / 4, 0, 0);
            V = on([Math.abs(D[0]), D[1], D[2]], Kh) > 0.023;
          }
          if (V) {
            break;
          }
        }
        if (S < a * 0.15) {
          continue;
        }
        const L = j(S * 0.7, 0, 0);
        const { gloss: N, hue: F } = Za(L[2], Math.cos(x), Math.sin(x), s);
        e.copy(s).multiplyScalar(0.72);
        const $ = a > 0.04;
        l.quill(j, S, u * (0.9 + t() * 0.2), It([0, e], [0.55, s], [1, s]), {
          rows: $ ? 7 : 5,
          cols: $ ? 5 : 3,
          base: 0.5,
          tip: 0.5,
          point: 0.42,
          bow: 0,
          rise: S * (0.05 + t() * 0.06) + 0.001,
          camber: 0.13,
          louvre: (t() - 0.5) * 0.004,
          vary: 0.09,
          soft: 1,
          gloss: N,
          hue: F,
          lean: 0.72,
        });
      }
    }
    o -= f;
  }
}
function Jh() {
  const l = new Be(5);
  const t = 56;
  const s = 28;
  const e = new R();
  l.sheet(t, s + 1, (n, r) => {
    const h = n / (t - 1);
    const a = (r / s) * Math.PI * 2 + Math.PI;
    const u = as(h, a);
    Za(u[2], Math.cos(a), Math.sin(a), e);
    return l.point(u, e.multiplyScalar(0.5), [r / s, h], Ha);
  });
  Qh(l);
  const o = 7;
  l.sheet(o, 11, (n, r) => {
    const h = n / (o - 1);
    const a = (r / 10) * Math.PI * 2;
    const u = (1 - h) ** 0.7 * 0.033;
    return l.point(
      [
        Math.sin(a) * u,
        0.176 - h * h * 0.024 + Math.cos(a) * u * 0.85,
        0.565 + h * 0.078,
      ],
      qh,
      [0, 0],
      Ya,
    );
  });
  l.ball([0, 0.2, 0.572], [0.027, 0.017, 0.027], vs, 10, 6);
  const i = Ve(23);
  for (const n of [-1, 1]) {
    l.ball([n * 0.077, 0.214, 0.488], [0.016, 0.024, 0.024], Nt, 10, 7);
    l.ball([n * 0.083, 0.214, 0.489], [0.014, 0.019, 0.019], Dh, 10, 7);
    l.ball([n * 0.092, 0.214, 0.49], [0.008, 0.0105, 0.0105], Zs, 8, 6);
    l.ball([n * 0.055, -0.15, -0.17], [0.012, 0.011, 0.036], Hh, 8, 6);
    l.ball([n * 0.055, -0.14, -0.12], [0.018, 0.024, 0.03], Nt, 8, 6);
    const r = It([0, Ys], [0.7, rt], [1, Nt]);
    for (let h = 0; h < 7; h++) {
      l.feather(
        [n * (0.13 - h * 0.008), 0.126 - h * 0.004, 0.18 - h * 0.045],
        n * (0.62 - h * 0.07 + (i() - 0.5) * 0.05),
        0.2 + h * 0.008 + i() * 0.012,
        0.092,
        r,
        {
          bow: 0.07,
          rows: 9,
          tip: 0.6,
          louvre: n * 0.005,
        },
      );
    }
    for (let h = 0; h < 6; h++) {
      l.feather(
        [n * (0.09 - h * 0.006), 0.156 - h * 0.006, 0.21 - h * 0.05],
        n * (0.45 - h * 0.06 + (i() - 0.5) * 0.05),
        0.15 + i() * 0.012,
        0.086,
        It([0, Ys], [1, rt]),
        {
          bow: 0.06,
          rows: 8,
          tip: 0.55,
          louvre: n * 0.005,
        },
      );
    }
    for (let h = 0; h < 2; h++) {
      for (let a = 0; a < 3; a++) {
        l.feather(
          [n * (0.02 + a * 0.03), -0.035 - h * 0.012, -0.22 + h * 0.07],
          n * (0.06 + a * 0.12 + (i() - 0.5) * 0.04),
          0.28 - h * 0.07,
          0.085,
          It([0, Nt], [1, Ys]),
          {
            bow: -0.055 + h * 0.03,
            rows: 8,
            tip: 0.55,
            camber: -0.1,
          },
        );
      }
    }
  }
  for (let n = 0; n < 4; n++) {
    const r = 2.5 - n * 0.25;
    const h = -0.31 + n * 0.05;
    const [, a, , u] = Go(0.109 + n * 0.03);
    for (let d = -r; d <= r; d++) {
      l.feather(
        [d * 0.03, a + u * (1 - d * d * 0.02) - 0.004, h],
        d * 0.1 + (i() - 0.5) * 0.04,
        0.18 - n * 0.012 + i() * 0.01,
        0.074,
        It([0, n > 1 ? vs : Nt], [0.5, n > 2 ? vs : Ys], [1, n > 2 ? Nt : fs]),
        {
          rows: 8,
          tip: 0.55,
          bow: 0.05 + n * 0.012,
          louvre: -Math.sign(d) * 0.004,
        },
      );
    }
  }
  return l.geometry();
}
function t0() {
  const l = new Be(7);
  l.feather(
    [0, 0, 0],
    0,
    0.44,
    0.096,
    It([0, Ys], [0.5, fs], [0.68, Zs], [0.9, Zs], [1, fs]),
    {
      bow: 0.02,
      rows: 13,
      tip: 0.84,
      point: 0.42,
      louvre: 0,
      vary: 0,
    },
  );
  return l.geometry();
}
function s0() {
  const l = new Be(9);
  l.feather([0, 0, 0.11], 0, 0.22, 0.085, It([0, vs], [0.35, Nt], [1, Ys]), {
    bow: 0.025,
    rows: 9,
    base: 0.3,
    tip: 0.5,
    soft: 0.7,
    louvre: 0,
    camber: 0.16,
  });
  return l.geometry();
}
function Io(l, t) {
  const s = Math.min(1, Math.max(0, t / l.span));
  return {
    x: l.from[0] + (l.to[0] - l.from[0]) * s,
    y: l.from[1] + (l.to[1] - l.from[1]) * s,
    z: l.from[2] + (l.to[2] - l.from[2]) * s,
    r: l.radius[0] + (l.radius[1] - l.radius[0]) * s,
  };
}
function Xa(l, t) {
  const o = new R().copy(rt).multiplyScalar(0.6);
  l.sheet(12, 8, (i, n) => {
    const r = Io(t, (i / 11) * t.span);
    const h = (n / 7) * Math.PI * 1.15 - 0.25;
    return l.point(
      [r.x, r.y + Math.cos(h) * r.r * 0.8 * 0.8, r.z + Math.sin(h) * r.r * 0.8],
      o,
      [0, 0],
      Ha,
    );
  });
}
function Po(l, t, s, e, o = {}) {
  const i = o.under ? 1 : -1;
  const n = new R();
  e.forEach(({ round: r, length: h, count: a, colour: u }, d) => {
    for (let f = 0; f < a; f++) {
      const m = ((f + (d % 2) * 0.5 + s() * 0.6) / a) * t.span;
      const p = (y, x, w) => {
        const g = Io(t, m + x);
        const M = r + (i * y) / g.r;
        const z = o.under ? M - Math.PI : -M;
        if (z <= 0) {
          return [
            g.x,
            g.y + Math.cos(M) * (g.r * 0.8 + w),
            g.z + Math.sin(M) * (g.r + w),
          ];
        }
        const k = z * g.r;
        return [g.x, g.y - i * (g.r * 0.8 + w - k * 0.14), g.z - k];
      };
      l.quill(
        p,
        h * (0.9 + s() * 0.2),
        (t.span / a) * (2.3 + s() * 0.6),
        It([0, n.copy(u).multiplyScalar(1.35)], [0.35, u]),
        {
          rows: 6,
          cols: 3,
          base: 0.5,
          tip: 0.45,
          bow: 0,
          rise: 0.0025,
          camber: 0.035,
          louvre: 0.0015,
          soft: 0.3,
          vary: 0.08,
          ...o,
        },
        [Io(t, m).x, Io(t, m).z],
      );
    }
  });
}
const _i = 0.36;
const Es = 1.05;
function e0() {
  const l = new Be(31, 1);
  const t = Ve(37);
  const s = _i;
  const e = {
    span: s,
    from: [0, 0.016, 0.118],
    to: [s, 0.016, 0.104],
    radius: [0.024, 0.02],
  };
  const o = (a) => (t() - 0.5) * a;
  Xa(l, e);
  const i = It([0, vs], [1, Nt]);
  [
    {
      z: 0.03,
      y: -0.012,
      length: 0.16,
      n: 12,
      bow: 0.014,
    },
    {
      z: 0.066,
      y: -0.019,
      length: 0.12,
      n: 12,
      bow: 0.008,
    },
    {
      z: 0.098,
      y: -0.024,
      length: 0.09,
      n: 13,
      bow: 0.004,
    },
  ].forEach((a, u) => {
    for (let d = 0; d < a.n; d++) {
      const f = (d + (u % 2) * 0.5) / a.n;
      l.feather(
        [0.004 + f * s, a.y, a.z],
        0.03 + f * 0.17 + o(0.04),
        a.length * (1 + o(0.12)),
        0.066,
        i,
        {
          bow: a.bow,
          camber: -0.1,
          rows: 7,
          tip: 0.5,
          base: 0.45,
          soft: 0.5,
          fold: Es * (0.9 - u * 0.2),
        },
      );
    }
  });
  Po(
    l,
    e,
    t,
    [
      {
        round: 2.1,
        length: 0.07,
        count: 16,
        colour: Nt,
      },
    ],
    {
      under: true,
      fold: Es * 0.3,
    },
  );
  const n = It(
    [0, rt],
    [0.52, rt],
    [0.63, Zs],
    [0.82, Zs],
    [0.93, fs],
    [1, Nt],
  );
  for (let a = 0; a < 12; a++) {
    const u = a / 11;
    l.feather(
      [0.012 + u * s, -a * 0.0011, 0],
      0.02 + u * 0.17 + o(0.012),
      (0.3 + u * 0.035) * (1 + o(0.03)),
      0.072,
      n,
      {
        lead: 0.42,
        rows: 12,
        tip: 0.8,
        point: 0.42,
        fold: Es,
        bend: 0.02 + u * 0.015,
        twist: 0.25,
        vary: 0.04,
      },
    );
  }
  for (let a = 0; a < 3; a++) {
    l.feather(
      [0 + a * 0.03, 0.012 + (2 - a) * 0.004, 0.03],
      -0.2 + a * 0.1,
      0.27 + a * 0.012,
      0.095,
      It([0, rt], [0.55, rt], [0.7, Ro], [0.88, Ro], [1, fs]),
      {
        rows: 11,
        tip: 0.66,
        fold: Es,
      },
    );
  }
  const r = It([0, rt], [0.5, rt], [0.66, Zs], [1, Zs]);
  for (let a = 0; a < 13; a++) {
    const u = a / 12;
    l.feather(
      [0.006 + u * s, 0.016 - a * 0.0006, 0.045],
      0.03 + u * 0.18 + o(0.02),
      (1 + o(0.05)) * 0.165,
      0.064,
      r,
      {
        bow: 0.02,
        lead: 0.45,
        rows: 9,
        tip: 0.66,
        fold: Es,
        vary: 0.04,
      },
    );
  }
  const h = It([0, rt], [1, Nt]);
  for (let a = 0; a < 13; a++) {
    const u = a / 12;
    l.feather(
      [0.012 + u * (s - 0.012), 0.025 - a * 0.0004, 0.08],
      0.05 + u * 0.16 + o(0.04),
      (1 + o(0.08)) * 0.112,
      0.06,
      h,
      {
        bow: 0.02,
        rows: 8,
        tip: 0.55,
        base: 0.4,
        fold: Es * 0.9,
      },
    );
  }
  for (let a = 0; a < 4; a++) {
    const u = 14 + a;
    for (let d = 0; d < u; d++) {
      const f = (d + (a % 2) * 0.5 + t() * 0.25) / u;
      l.feather(
        [f * s, 0.031 + a * 0.002, 0.097 + a * 0.011 - f * 0.012],
        0.08 + f * 0.13 + o(0.08),
        (0.082 - a * 0.011) * (1 + o(0.12)),
        0.056 - a * 0.004,
        It([0, fs], [0.4, rt], [1, a ? rt : Nt]),
        {
          bow: 0.024 - a * 0.004,
          rows: 7,
          tip: 0.5,
          base: 0.45,
          soft: 0.45,
          vary: 0.1,
          fold: Es * (0.75 - a * 0.12),
        },
      );
    }
  }
  Po(
    l,
    e,
    t,
    [
      {
        round: 0.5,
        length: 0.05,
        count: 18,
        colour: rt,
      },
      {
        round: 1.05,
        length: 0.048,
        count: 20,
        colour: rt,
      },
      {
        round: 1.6,
        length: 0.045,
        count: 20,
        colour: rt,
      },
      {
        round: 2.15,
        length: 0.045,
        count: 20,
        colour: rt,
      },
      {
        round: 2.7,
        length: 0.045,
        count: 20,
        colour: Nt,
      },
    ],
    {
      fold: Es * 0.25,
    },
  );
  return l.geometry();
}
const o0 = (l, t) => 1.3 + t * 0.15 - l;
function i0() {
  const l = new Be(41);
  const t = Ve(43);
  const s = {
    span: 0.2,
    from: [0, 0.016, 0.104],
    to: [0.19, 0.01, 0.15],
    radius: [0.02, 0.008],
  };
  const e = (h) => (t() - 0.5) * h;
  const o = (h, a, u = 1) => ({
    fold: o0(h, a) * u,
    flick: 1.3,
  });
  Xa(l, s);
  const i = It([0, vs], [0.6, Nt], [1, rt]);
  [
    {
      z: 0.03,
      y: -0.03,
      length: 0.15,
      n: 9,
      bow: 0.012,
    },
    {
      z: 0.07,
      y: -0.034,
      length: 0.1,
      n: 8,
      bow: 0.006,
    },
  ].forEach((h, a) => {
    for (let u = 0; u < h.n; u++) {
      const d = (u + a * 0.5) / h.n;
      const f = 0.24 + d * 1 + e(0.05);
      l.feather(
        [0.004 + d * 0.17, h.y - d * 0.01, h.z + d * 0.05],
        f,
        h.length * (1 + e(0.1)),
        0.06,
        i,
        {
          bow: h.bow,
          camber: -0.1,
          rows: 7,
          tip: 0.5,
          base: 0.45,
          soft: 0.5,
          ...o(f, d, 0.9 - a * 0.2),
        },
      );
    }
  });
  Po(
    l,
    s,
    t,
    [
      {
        round: 2.1,
        length: 0.06,
        count: 10,
        colour: Nt,
      },
    ],
    {
      under: true,
    },
  );
  const n = It([0, rt], [0.3, rt], [0.62, fs], [1, Ro]);
  for (let h = 0; h < 10; h++) {
    const a = h / 9;
    const u = 0.2 + a * 1.1 + e(0.012);
    l.feather(
      [0.01 + a * 0.17, -0.014 - h * 0.0012, 0 + a * 0.06],
      u,
      0.33 +
        Math.sin(Math.min(1, a * 1.25) * Math.PI * 0.62) * 0.21 -
        Math.max(0, a - 0.85) * 0.2,
      0.08 - a * 0.018,
      n,
      {
        bow: 0.035,
        lead: 0.36 - a * 0.12,
        curl: 0.05,
        rows: 14,
        tip: 0.74,
        point: 0.56,
        vary: 0.04,
        bend: 0.05 + a * 0.07,
        twist: 0.6 + a * 0.4,
        ...o(u, a),
      },
    );
  }
  const r = It([0, rt], [0.55, fs], [1, Ro]);
  for (let h = 0; h < 9; h++) {
    const a = h / 8;
    const u = 0.24 + a * 1.05 + e(0.02);
    l.feather(
      [0.006 + a * 0.17, 0.004 - h * 0.0008, 0.04 + a * 0.045],
      u,
      (1 + e(0.05)) * 0.155,
      0.06,
      r,
      {
        bow: 0.02,
        lead: 0.4,
        rows: 9,
        tip: 0.6,
        point: 0.6,
        ...o(u, a),
      },
    );
  }
  for (let h = 0; h < 7; h++) {
    const a = h / 6;
    const u = 0.4 + a * 0.9 + e(0.05);
    l.feather(
      [a * 0.165, 0.02 - h * 0.0005, 0.08 + a * 0.035],
      u,
      (1 + e(0.1)) * 0.08,
      0.056,
      It([0, fs], [1, rt]),
      {
        rows: 7,
        tip: 0.5,
        base: 0.4,
        soft: 0.4,
        ...o(u, a, 0.8),
      },
    );
  }
  for (let h = 0; h < 3; h++) {
    l.feather(
      [0.005 + h * 0.012, 0.03 - h * 0.003, 0.1],
      1 + h * 0.1,
      0.11 - h * 0.015,
      0.045,
      It([0, rt], [1, fs]),
      {
        bow: 0.01,
        lead: 0.35,
        rows: 8,
        point: 0.6,
        fold: 0.3,
        flick: 1.3,
      },
    );
  }
  Po(
    l,
    s,
    t,
    [
      {
        round: 0.5,
        length: 0.05,
        count: 10,
        colour: rt,
      },
      {
        round: 1.1,
        length: 0.045,
        count: 11,
        colour: rt,
      },
      {
        round: 1.7,
        length: 0.04,
        count: 11,
        colour: rt,
      },
      {
        round: 2.3,
        length: 0.04,
        count: 11,
        colour: rt,
      },
    ],
    {},
  );
  return l.geometry();
}
class Ka {
  constructor() {
    defineField(this, "group", new Et());
    defineField(this, "sun", T(new b(0, 1, 0)));
    defineField(this, "sunColour", T(new b(1, 1, 1)));
    defineField(this, "material");
    defineField(this, "loose");
    defineField(this, "fold", T(0));
    defineField(this, "reach", T(1));
    defineField(this, "flick", T(0));
    defineField(this, "load", T(0));
    defineField(this, "part", T(0));
    defineField(this, "wings", []);
    defineField(this, "tipAt", new b());
    defineField(this, "tail", []);
    defineField(this, "owned", []);
    const t = this.plumage();
    this.material = t;
    const s = Jh();
    const e = e0();
    const o = i0();
    const i = t0();
    this.loose = s0();
    this.owned.push(t, s, e, o, i, this.loose);
    const n = o.getAttribute("position");
    for (let h = 0; h < n.count; h++) {
      if (n.getX(h) > this.tipAt.x) {
        this.tipAt.fromBufferAttribute(n, h);
      }
    }
    this.tipAt.multiplyScalar(0.94);
    this.group.add(new X(s, t));
    for (const h of [1, -1]) {
      const a = new Et();
      a.scale.x = h;
      const u = new Et();
      u.position.set(0.135, 0.085, 0.06);
      u.rotation.order = "YZX";
      u.add(new X(e, t));
      const d = new Et();
      d.position.set(_i, 0, 0);
      d.rotation.order = "YZX";
      d.add(new X(o, t));
      u.add(d);
      a.add(u);
      this.group.add(a);
      this.wings.push({
        arm: u,
        hand: d,
      });
    }
    const r = new Et();
    r.position.set(0, 0.046, -0.3);
    for (let h = 0; h < 12; h++) {
      const a = new X(i, t);
      a.position.set((h - 5.5) * 0.011, -Math.abs(h - 5.5) * 0.0045, 0);
      r.add(a);
      this.tail.push(a);
    }
    this.group.add(r);
    this.group.rotation.order = "YXZ";
  }
  plumage() {
    const t = new dr({
      metalness: 0,
      side: bt,
      sheen: 1,
      sheenRoughness: 0.5,
      sheenColor: new R("#aab8cc").multiplyScalar(0.3),
      alphaTest: 0.5,
      alphaToCoverage: true,
    });
    const s = G("color", "vec3");
    const e = G("uv", "vec2");
    const o = G("kind", "vec4");
    const i = G("hinge", "vec4");
    const n = G("flex", "vec4");
    const r = O(1).sub(qt(wt(o.x.sub($i)), 0, 1));
    const h = qt(o.x.sub($i), 0, 1);
    const a = o.z;
    const u = o.w;
    t.positionNode = mr(() => {
      const Mt = i.w.mul(qt(this.fold.add(n.y.mul(this.flick)), 0, 1));
      const st = us(Mt);
      const Ft = zt(Mt);
      const Bt = ji.xz.sub(i.xy);
      const Pt = ln.toVar();
      ln.assign(
        A(Pt.x.mul(st).sub(Pt.z.mul(Ft)), Pt.y, Pt.x.mul(Ft).add(Pt.z.mul(st))),
      );
      return A(
        Bt.x
          .mul(st)
          .sub(Bt.y.mul(Ft))
          .add(i.x.mul(I(O(1), this.reach, i.z))),
        ji.y
          .add(n.x.mul(e.y).mul(e.y).mul(this.load))
          .add(e.x.mul(n.z).mul(this.part)),
        Bt.x.mul(Ft).add(Bt.y.mul(st)).add(i.y),
      );
    })();
    const d = wt(e.x);
    const f = e.y;
    const m = f.mul(150).sub(d.mul(22)).add(a.mul(40));
    const p = zt(m).mul(O(1).sub(C(0.7, 2.2, Ra(m))));
    const y = I(0.05, 0.012, f);
    const x = O(1)
      .sub(C(y, y.add(0.04), d))
      .mul(O(1).sub(C(0.8, 0.97, f)))
      .mul(O(1).sub(u.mul(0.65)));
    const w = ts(O(1).sub(qt(wt(Jt(fr, pr)), 0, 1)), 1.2);
    const g = I(
      A(ni.r, ni.g, ni.b),
      A(ai.r, ai.g, ai.b),
      qt(
        n.w.mul(0.75).add(w.mul(1.3)).add(a.sub(0.5).mul(0.45)).sub(0.12),
        0,
        1,
      ),
    ).mul(w.mul(1.05).add(0.6));
    const z = I(s, g, o.y.mul(C(0.1, 0.55, f)).mul(0.92))
      .mul(p.mul(0.055).add(1))
      .mul(I(1, 0.9, C(0, 0.4, e.x)))
      .mul(O(1).sub(C(0.55, 1, d).mul(0.22)))
      .mul(C(0, 0.28, f).mul(0.36).add(0.64))
      .mul(
        u
          .mul(C(0.72, 1, St(d, f)))
          .mul(0.1)
          .add(1),
      );
    const k = I(z, z.mul(0.5), x.mul(0.7));
    const j = I(
      I(A(Nt.r, Nt.g, Nt.b).mul(p.mul(0.04).add(0.66)), k, 0.5),
      A(vs.r, vs.g, vs.b),
      x.mul(0.45),
    );
    const E = I(k, j, yr.mul(0.5).add(0.5));
    const S = I(s, E, r);
    t.colorNode = S;
    const L = f
      .mul(a.mul(5).add(7))
      .sub(d.mul(0.9))
      .add(a.mul(31))
      .add(H(0, e.x).mul(57));
    const N = Qs(L);
    const F = Hs(zt(N.mul(12.9898).add(a.mul(78.233))).mul(43758.5));
    const $ = H(0.9, F)
      .mul(C(0.2, 0.3, f))
      .mul(O(1).sub(u));
    const P = wt(Hs(L).sub(0.5)).sub(
      d.sub(F.sub(0.9).mul(3.5).add(0.5)).max(0).mul(0.28),
    );
    const V = f.mul(a.mul(8).add(16)).sub(d.mul(1.5));
    const _ = wt(Hs(V).sub(0.5))
      .mul(2)
      .mul(
        Hs(zt(Qs(V).add(a.mul(91)).mul(12.9898)).mul(43758.5))
          .mul(0.7)
          .add(0.3),
      );
    const D = O(1).sub(u.mul(_).mul(0.2)).sub(d);
    const ut = wr(I(O(1), P, $), I(O(1), D, H(0.01, u)));
    t.opacityNode = I(O(1), qt(ut.mul(6).add(0.5), 0, 1), r);
    t.roughnessNode = I(I(O(0.72), O(0.36), o.y), O(0.22), h);
    const nt = gt(xt.sub(Dt));
    const Lt = ts(qt(Jt(nt, this.sun), 0, 1), 2.5);
    t.emissiveNode = S.mul(this.sunColour)
      .mul(Lt)
      .mul(r.mul(0.3))
      .mul(O(1).sub(u.mul(0.8)));
    return t;
  }
  pose({ phase: t, beat: s, tuck: e, fan: o, askew: i = 0 }) {
    const n = 1 - e;
    const r = Math.max(0, Math.cos(t)) * s * n;
    const h = r * 0.35;
    const a = 1 - e * 0.42 - r * 0.1;
    this.wings.forEach(({ arm: d, hand: f }, m) => {
      const p = t + m * i;
      d.rotation.z = n * 0.2 + Math.sin(p) * 0.85 * s * n + e * 0.12;
      f.rotation.z = n * -0.1 + Math.sin(p - 1.1) * 0.7 * s * n - e * 0.14;
      d.rotation.y = e * 1.25;
      f.rotation.y = e * 0.3 + h;
      f.position.x = _i * a;
    });
    this.fold.value = e;
    this.reach.value = a;
    this.flick.value = h;
    this.load.value = n * (0.3 - Math.cos(t) * s);
    this.part.value = 0.25 + r * 1.6;
    const u = 0.03 + o * 0.085;
    this.tail.forEach((d, f) => {
      d.rotation.y = -(f - 5.5) * u;
      d.rotation.z = (f - 5.5) * 0.035;
    });
  }
  tip(t, s) {
    return this.wings[t].hand.localToWorld(s.copy(this.tipAt));
  }
  dispose() {
    for (const t of this.owned) {
      t.dispose();
    }
  }
}
const ri = [
  [-2.4, 0.4, -1.6],
  [2.8, 0.7, -2.9],
  [-4.6, 1.1, -4.6],
  [4.9, -0.1, -1.2],
];
const n0 = 1.4;
const a0 = 3.2;
const r0 = 5;
const h0 = 8;
class l0 {
  constructor(t, s, e, o) {
    defineField(this, "birds", []);
    defineField(this, "state", "away");
    defineField(this, "t", 0);
    defineField(this, "inCloud", 0);
    defineField(this, "rest", 0);
    defineField(this, "yawBefore", 0);
    this.base = o;
    for (let i = 0; i < Math.min(s, ri.length); i++) {
      const n = new Ka();
      n.group.visible = false;
      n.group.scale.setScalar(e * (0.92 + ((i * 37) % 10) / 60));
      t.add(n.group);
      this.birds.push({
        pigeon: n,
        slot: ri[i],
        phase: i * 1.7,
        rate: 11.5 + i * 0.6,
        at: new b(),
        v: new b(),
        yaw: 0,
        roll: 0,
        way: ri[i][0] > 0 ? 1 : -1,
      });
    }
  }
  light(t, s) {
    for (const e of this.birds) {
      e.pigeon.sun.value.copy(t);
      e.pigeon.sunColour.value.copy(s);
    }
  }
  update(t, s) {
    if (!this.birds.length) {
      return;
    }
    const e = Math.sin(s.yaw);
    const o = Math.cos(s.yaw);
    const i = t > 0 ? (s.yaw - this.yawBefore) / t : 0;
    this.yawBefore = s.yaw;
    this.t += t;
    this.rest -= t;
    const n = s.y > this.base + 2.5 && s.y < 120 && s.heap <= 0;
    this.inCloud = n ? this.inCloud + t : 0;
    if (this.state === "away" && this.inCloud > n0 && this.rest <= 0) {
      this.state = "with";
      this.t = 0;
    } else if (
      this.state === "with" &&
      (s.y < this.base - 1 || s.y > 120 || s.heap > 0)
    ) {
      this.state = "going";
      this.t = 0;
      for (const h of this.birds) {
        h.v.set(s.vx, Math.max(1.5, s.vy * 0.2 + 2), s.vz);
        h.yaw = s.yaw;
      }
    } else if (this.state === "going" && this.t > r0) {
      this.state = "away";
      this.rest = h0;
      for (const h of this.birds) {
        h.pigeon.group.visible = false;
      }
    }
    if (this.state === "away") {
      return;
    }
    const r = U.clamp(-i * 1.3, -1, 1);
    for (const h of this.birds) {
      const a = h.pigeon.group;
      a.visible = true;
      if (this.state === "with") {
        const u = U.smootherstep(this.t / a0, 0, 1);
        const [d, f, m] = h.slot;
        const p = Math.sin(this.t * 0.7 + h.phase) * 0.35;
        const y = d * (1 + (1 - u) * 3) + p;
        const x = f + (1 - u) * 4 + Math.sin(this.t * 1.1 + h.phase) * 0.2;
        const w = m - (1 - u) * 16;
        h.at.set(s.x + o * y + e * w, s.y + 0.22 + x, s.z - e * y + o * w);
        h.yaw = s.yaw - h.way * (1 - u) * 0.35;
        h.roll += (r - h.roll) * (1 - Math.exp(-t * 4));
        const g = 1 - u;
        h.phase += t * h.rate * (1 + g * 0.5);
        a.position.copy(h.at);
        a.rotation.set(
          -Math.atan2(s.vy, Math.hypot(s.vx, s.vz)) * 0.6,
          h.yaw,
          h.roll,
        );
        h.pigeon.pose({
          phase: h.phase,
          beat: 0.55 + g * 0.45,
          tuck: 0,
          fan: 0.5,
        });
      } else {
        h.yaw += h.way * 0.5 * t;
        const u = Math.hypot(h.v.x, h.v.z);
        h.v.x = Math.sin(h.yaw) * u;
        h.v.z = Math.cos(h.yaw) * u;
        h.at.addScaledVector(h.v, t);
        h.roll += (h.way * 0.6 - h.roll) * (1 - Math.exp(-t * 3));
        h.phase += t * h.rate * 1.4;
        a.position.copy(h.at);
        a.rotation.set(-0.35, h.yaw, h.roll);
        h.pigeon.pose({
          phase: h.phase,
          beat: 1,
          tuck: 0,
          fan: 0.8,
        });
      }
    }
  }
  dispose() {
    for (const t of this.birds) {
      t.pigeon.group.removeFromParent();
      t.pigeon.dispose();
    }
  }
}
const jn = 200;
const En = 180;
const c0 = 13;
const u0 = 9;
function d0() {
  const l = [];
  const t = [];
  const s = [];
  const e = (r, h) => {
    const a = r.index ? r.toNonIndexed() : r;
    a.computeVertexNormals();
    l.push(...a.getAttribute("position").array);
    t.push(...a.getAttribute("normal").array);
    for (let u = 0; u < a.getAttribute("position").count; u++) {
      s.push(h);
    }
    if (a !== r) {
      a.dispose();
    }
    r.dispose();
  };
  const o = (r, h, a, u) => {
    const d = new bs(1, a);
    const f = d.getAttribute("position");
    const m = new b();
    for (let p = 0; p < f.count; p++) {
      m.fromBufferAttribute(f, p);
      const y =
        Math.sin(m.x * 5.3 + m.y * 2.9 + u) *
          Math.sin(m.y * 4.7 + m.z * 3.9 + u * 1.7) *
          Math.sin(m.z * 5.9 + m.x * 2.3) *
          0.17 +
        Math.sin(m.x * 13 + u) * Math.sin(m.y * 12 + m.z * 11) * 0.05;
      m.multiplyScalar(1 + y);
      f.setXYZ(p, m.x * h[0] + r[0], m.y * h[1] + r[1], m.z * h[2] + r[2]);
    }
    e(d, 0);
  };
  const i = (r, h, a = [0, 0, 0]) => {
    r.applyMatrix4(
      new ht().compose(
        new b(...h),
        new Q().setFromEuler(new Rs(...a)),
        new b(1, 1, 1),
      ),
    );
    e(r, 1);
  };
  o([0, 0.84, -0.02], [0.5, 0.45, 0.76], 3, 0.4);
  o([0, 1.14, 0.66], [0.19, 0.15, 0.19], 1, 2.2);
  o([0, 0.88, -0.8], [0.13, 0.13, 0.12], 1, 4.1);
  i(new bs(1, 2).scale(0.15, 0.165, 0.27), [0, 0.98, 0.88], [0.5, 0, 0]);
  for (const r of [-1, 1]) {
    i(
      new bs(1, 1).scale(0.115, 0.03, 0.06),
      [r * 0.22, 1.06, 0.74],
      [0, 0, r * -0.5],
    );
    for (const h of [-1, 1]) {
      i(new tt(0.055, 0.042, 0.56, 6), [r * 0.23, 0.28, h * 0.42 - 0.03]);
    }
  }
  const n = new es();
  n.setAttribute("position", new q(new Float32Array(l), 3));
  n.setAttribute("normal", new q(new Float32Array(t), 3));
  n.setAttribute("part", new q(new Float32Array(s), 1));
  return n;
}
function Qa(l, t) {
  const s = d0();
  const e = new Float32Array(t * 2);
  const o = new Ot(e, 2);
  o.setUsage(ss);
  s.setAttribute("own", o);
  const i = new B();
  const n = G("part", "float");
  const r = G("own", "vec2");
  const h = I(A(0.86, 0.82, 0.72), A(0.97, 0.95, 0.9), r.x);
  const a = I(h, A(0.085, 0.075, 0.07), r.y);
  const u = I(A(0.13, 0.11, 0.1), A(0.03, 0.03, 0.03), r.y);
  const d = ct;
  const f = kt(d.mul(11)).mul(0.5).add(0.5);
  const m = C(0.3, 1.05, d.y);
  const p = I(a.mul(f.mul(0.35).add(0.72)).mul(m.mul(0.55).add(0.45)), u, n);
  const y = A(
    kt(d.mul(15).add(3)),
    kt(d.mul(15).add(17)),
    kt(d.mul(15).add(29)),
  ).mul(O(1).sub(n).mul(0.6));
  i.colorNode = l(p, gt(ls.add(y).add(A(0, 0.2, 0))), xt, I(0.4, 0, n));
  const x = new pt(s, i, t);
  x.frustumCulled = false;
  return {
    mesh: x,
    own: e,
  };
}
const Ln = (l, t) => (l + 32768) * 65536 + (t + 32768);
const Cn = new b();
const Fn = new Q();
const Rn = new b();
const m0 = new b(0, 1, 0);
const f0 = new ht();
class p0 {
  constructor(t) {
    defineField(this, "mesh");
    defineField(this, "onStart", () => {});
    defineField(this, "own");
    defineField(this, "all", new Map());
    defineField(this, "scanned", [NaN, NaN]);
    defineField(this, "round", 0);
    const s = Qa(t, En);
    this.mesh = s.mesh;
    this.own = s.own;
    this.mesh.count = 0;
  }
  scan(t) {
    const s = Math.round(t.x / SITE_CELL);
    const e = Math.round(t.z / SITE_CELL);
    if (s === this.scanned[0] && e === this.scanned[1]) {
      return;
    }
    this.scanned = [s, e];
    this.round++;
    const o = Math.ceil(jn / SITE_CELL);
    for (let i = e - o; i <= e + o; i++) {
      for (let n = s - o; n <= s + o; n++) {
        const r = Ln(n, i);
        const h = this.all.get(r);
        if (h) {
          h.seen = this.round;
          continue;
        }
        const a = findSite(n, i);
        if (a) {
          this.all.set(r, {
            sheep: a,
            hop: 0,
            hopV: 0,
            squash: 0,
            squashV: 0,
            wait: 0,
            yaw: a.turn * Math.PI * 2,
            started: false,
            seen: this.round,
          });
        }
      }
    }
    for (const [i, n] of this.all) {
      if (n.seen !== this.round) {
        this.all.delete(i);
      }
    }
  }
  reset() {
    this.all.clear();
    this.scanned = [NaN, NaN];
  }
  spring(t) {
    const s = this.all.get(Ln(t.i, t.j));
    if (s) {
      s.squashV += 15;
    }
  }
  update(t, s, e, o) {
    this.mesh.visible = o > 0;
    if (!this.mesh.visible) {
      return;
    }
    this.scan(s);
    let i = 0;
    for (const n of this.all.values()) {
      if (i >= En) {
        break;
      }
      const r = n.sheep;
      const h = r.x - e.x;
      const a = r.z - e.z;
      const d = Math.hypot(h, a) < c0 && e.y - r.y < u0;
      if (d && !n.started) {
        this.onStart(r);
      }
      n.started = d;
      n.wait -= t;
      if (d) {
        if (n.hop <= 0 && n.wait <= 0) {
          n.hopV = 3.6 + Math.random() * 2.6;
          n.wait = 0.3 + Math.random() * 0.5;
        }
        const p =
          ((Math.atan2(h, a) - n.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        n.yaw += p * (1 - Math.exp(-t * 5));
      }
      if (n.hop > 0 || n.hopV > 0) {
        n.hop += n.hopV * t;
        n.hopV -= t * 20;
        if (n.hop <= 0) {
          n.hop = 0;
          n.hopV = 0;
        }
      }
      n.squashV += (-n.squash * 240 - n.squashV * 13) * t;
      n.squash = Math.min(1, Math.max(-0.5, n.squash + n.squashV * t));
      const f =
        Math.min(
          1,
          Math.max(0, (1 - Math.hypot(r.x - s.x, r.z - s.z) / jn) / 0.1),
        ) * o;
      if (!(f <= 0)) {
        Cn.set(r.x, r.y - 0.06 + n.hop, r.z);
        Fn.setFromAxisAngle(m0, n.yaw);
        Rn.set(
          1 + n.squash * 0.3,
          1 - n.squash * 0.5 + n.hopV * 0.012,
          1 + n.squash * 0.3,
        ).multiplyScalar(r.size * f);
        this.own[i * 2] = r.dice;
        this.own[i * 2 + 1] = r.black ? 1 : 0;
        this.mesh.setMatrixAt(i++, f0.compose(Cn, Fn, Rn));
      }
    }
    this.mesh.count = i;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.geometry.getAttribute("own").needsUpdate = true;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
const Pn = 26;
function y0(l, t) {
  const s = new B({
    transparent: true,
    depthWrite: false,
  });
  const e = gt(xt.sub(Dt));
  const o = ts(O(1).sub(wt(Jt(ls, e))), 2.4);
  const i = ts(Jt(Wo(e, ls), l).max(0), 50);
  s.colorNode = A(0.82, 0.92, 1).mul(o.mul(0.9).add(0.25)).add(i.mul(4));
  s.opacityNode = o.mul(0.75).add(0.07).add(i).mul(t);
  return s;
}
const w0 = () => T(new b(0, 1, 0));
const g0 = () => T(0);
class x0 {
  constructor(t) {
    defineField(this, "helmet", new Et());
    defineField(this, "group", new Et());
    defineField(this, "sun", w0());
    defineField(this, "amount", g0());
    defineField(this, "satellite", new Et());
    defineField(this, "lamp");
    defineField(this, "sheep");
    defineField(this, "bowl");
    defineField(this, "adrift", new Et());
    defineField(this, "owned", []);
    defineField(this, "armed", false);
    defineField(this, "top", new b());
    defineField(this, "way", new b(0, 0, 1));
    defineField(this, "things", []);
    defineField(this, "clock", 0);
    defineField(this, "tmp", new b());
    const s = new ge(1, 28, 20);
    const e = y0(this.sun, this.amount);
    this.owned.push(s, e);
    {
      const o = new X(s, e);
      o.scale.setScalar(0.2);
      o.position.set(0, 0.2, 0.49);
      const i = new gr(0.115, 0.02, 8, 24);
      const n = new oo({
        color: new R("#c9ccd4"),
        metalness: 0.6,
        roughness: 0.35,
      });
      const r = new X(i, n);
      r.position.set(0, 0.13, 0.36);
      r.rotation.x = 0.55;
      this.owned.push(i, n);
      this.helmet.add(o, r);
      this.helmet.visible = false;
    }
    {
      const o = new oo({
        color: new R("#d9a441"),
        metalness: 0.75,
        roughness: 0.42,
      });
      const i = new oo({
        color: new R("#1a3fa8"),
        metalness: 0.35,
        roughness: 0.3,
      });
      const n = new oo({
        color: new R("#e8e8ea"),
        metalness: 0.1,
        roughness: 0.6,
      });
      this.lamp = new B({
        color: new R(6, 0.3, 0.15),
      });
      const r = new ot(1, 1, 1);
      const h = new tt(1, 1, 1, 8);
      const a = new X(r, o);
      a.scale.set(0.8, 0.8, 1.15);
      const u = new X(h, n);
      u.scale.set(0.035, 3.6, 0.035);
      u.rotation.z = Math.PI / 2;
      const d = new X(s, n);
      d.scale.set(0.42, 0.42, 0.14);
      d.position.set(0, 0, 0.66);
      const f = new X(h, n);
      f.scale.set(0.02, 0.7, 0.02);
      f.position.set(0.2, 0.7, -0.3);
      const m = new X(s, this.lamp);
      m.scale.setScalar(0.07);
      m.position.set(0.2, 1.07, -0.3);
      this.satellite.add(a, u, d, f, m);
      for (const p of [-1, 1]) {
        const y = new X(r, i);
        y.scale.set(1.25, 0.03, 0.7);
        y.position.set(p * 1.2, 0, 0);
        this.satellite.add(y);
      }
      this.owned.push(o, i, n, this.lamp, r, h);
    }
    {
      const o = Qa(t, 1);
      this.sheep = o.mesh;
      o.own.set([0.7, 0]);
      this.bowl = new X(s, e);
      this.bowl.scale.setScalar(0.42);
      this.bowl.position.set(0, 1.05, 0.78);
      this.sheep.position.set(0, -0.84, 0);
      this.bowl.position.y -= 0.84;
      this.adrift.add(this.sheep, this.bowl);
      this.adrift.scale.setScalar(1.6);
    }
    this.group.add(this.satellite, this.adrift);
    this.group.visible = false;
    this.things = [
      {
        it: this.satellite,
        off: new b(),
        v: new b(),
        spin: new b(0.1, 0.25, 0.05),
        hit: 0,
      },
      {
        it: this.adrift,
        off: new b(),
        v: new b(),
        spin: new b(0.3, 0.2, 0.25),
        hit: 0,
      },
    ];
  }
  arm() {
    this.armed = true;
    const [t, s] = this.things;
    t.off.set(3.2, -12, 16);
    t.v.set(-0.5, 0, 0);
    t.spin.set(0.1, 0.25, 0.05);
    s.off.set(-5.5, -17, -18);
    s.v.set(0.3, 0.2, 0);
    s.spin.set(0.3, 0.2, 0.25);
    for (const e of this.things) {
      e.hit = 0;
    }
  }
  update(t, s, e) {
    this.clock += t;
    this.amount.value = Math.min(1, e * 2.5);
    const o = Math.min(1, e * 4);
    this.helmet.visible = o > 0.01;
    this.helmet.scale.setScalar(o < 1 ? o * (1.25 - o * 0.25) : 1);
    if (!this.armed || e <= 0.02) {
      if (e <= 0.02 && s.vy < 0) {
        this.armed = false;
      }
      this.group.visible = false;
      return null;
    }
    this.group.visible = true;
    if (s.vy > 14) {
      const n = s.vy / Pn;
      this.top.set(
        s.x + s.vx * n,
        s.y + (s.vy * s.vy) / (Pn * 2),
        s.z + s.vz * n,
      );
      const r = Math.hypot(s.vx, s.vz) || 1;
      this.way.set(s.vx / r, 0, s.vz / r);
    }
    this.lamp.color
      .setRGB(6, 0.3, 0.15)
      .multiplyScalar(this.clock % 1.4 < 0.18 ? 1 : 0.04);
    let i = null;
    this.things.forEach((n, r) => {
      n.off.addScaledVector(n.v, t);
      n.it.position
        .copy(this.top)
        .addScaledVector(this.way, n.off.z)
        .addScaledVector(this.tmp.set(-this.way.z, 0, this.way.x), n.off.x);
      n.it.position.y += n.off.y;
      n.it.rotation.x += n.spin.x * t;
      n.it.rotation.y += n.spin.y * t;
      n.it.rotation.z += n.spin.z * t;
      n.hit -= t;
      const h = r === 0 ? 1.9 : 2.1;
      const a = this.tmp.set(s.x, s.y + 0.2, s.z).sub(n.it.position);
      if (n.hit <= 0 && a.length() < h) {
        n.hit = 1.5;
        a.normalize();
        const u = this.way.x * -a.x + this.way.z * -a.z;
        n.v.set(
          -(-this.way.z * a.x + this.way.x * a.z) * 5,
          -a.y * 5 + 1,
          u * 5 + 3,
        );
        n.spin.set(2.5 + Math.random() * 2, 1.5 + Math.random() * 2, 2);
        i = r === 0 ? "satellite" : "sheep";
      }
    });
    return i;
  }
  where(t, s) {
    return s.copy(this.things[t === "satellite" ? 0 : 1].it.position);
  }
  dispose() {
    for (const t of this.owned) {
      t.dispose();
    }
    this.sheep.geometry.dispose();
    this.sheep.material.dispose();
  }
}
const lt = {
  wood: 0,
  cloth: 1,
  straw: 2,
  hat: 3,
  metal: 4,
  blade: 5,
};
function Gt(l, t, s, e = [0, 0, 0], o = [0, 0, 0]) {
  t.applyMatrix4(
    new ht().compose(
      new b(...e),
      new Q().setFromEuler(new Rs(...o)),
      new b(1, 1, 1),
    ),
  );
  const i = t.index ? t.toNonIndexed() : t;
  i.computeVertexNormals();
  l.position.push(...i.getAttribute("position").array);
  l.normal.push(...i.getAttribute("normal").array);
  for (let n = 0; n < i.getAttribute("position").count; n++) {
    l.part.push(s);
  }
  if (i !== t) {
    i.dispose();
  }
  t.dispose();
}
function fe(l, t, s, e, o) {
  const i = new b(...t);
  const n = new b(...s).sub(i);
  const r = new tt(e, e, n.length(), 5);
  r.applyQuaternion(
    new Q().setFromUnitVectors(new b(0, 1, 0), n.clone().normalize()),
  );
  const h = i.addScaledVector(n, 0.5);
  Gt(l, r, o, [h.x, h.y, h.z]);
}
function qe(l, t) {
  const s = new es();
  s.setAttribute("position", new q(new Float32Array(l.position), 3));
  s.setAttribute("normal", new q(new Float32Array(l.normal), 3));
  s.setAttribute("part", new q(new Float32Array(l.part), 1));
  const e = new Ot(new Float32Array(t), 1);
  e.setUsage(ss);
  s.setAttribute("own", e);
  return s;
}
function b0(l) {
  const t = {
    position: [],
    normal: [],
    part: [],
  };
  Gt(t, new tt(0.07, 0.09, 2.9, 6), lt.wood, [0, 1.45, 0]);
  Gt(t, new ot(0.62, 0.8, 0.3), lt.cloth, [0, 2.05, 0]);
  Gt(t, new tt(0.3, 0.12, 0.3, 7), lt.straw, [0, 1.55, 0]);
  Gt(t, new bs(0.24, 1), lt.straw, [0, 2.72, 0]);
  Gt(t, new tt(0.42, 0.42, 0.03, 12), lt.hat, [0, 2.9, 0]);
  Gt(t, new tt(0.17, 0.2, 0.25, 10), lt.hat, [0, 3.02, 0]);
  return qe(t, l);
}
function M0(l) {
  const t = {
    position: [],
    normal: [],
    part: [],
  };
  Gt(t, new ot(0.75, 0.2, 0.2), lt.cloth, [0.38, 0, 0]);
  Gt(
    t,
    new tt(0.03, 0.12, 0.2, 6),
    lt.straw,
    [0.84, 0, 0],
    [0, 0, Math.PI / 2],
  );
  return qe(t, l);
}
function v0(l) {
  const t = {
    position: [],
    normal: [],
    part: [],
  };
  const s = 9;
  const e = (o) => {
    const i = 1.2 - (o * 0.95) / s;
    return [
      [-i, -i],
      [i, -i],
      [i, i],
      [-i, i],
    ];
  };
  for (let o = 0; o < 4; o++) {
    const [i, n] = e(0)[o];
    const [r, h] = e(s)[o];
    fe(t, [i, 0, n], [r, s, h], 0.06, lt.metal);
  }
  for (const o of [2.2, 4.4, 6.6]) {
    const i = e(o);
    for (let n = 0; n < 4; n++) {
      const [r, h] = i[n];
      const [a, u] = i[(n + 1) % 4];
      fe(t, [r, o, h], [a, o, u], 0.03, lt.metal);
      const d = e(o + 2.2);
      fe(
        t,
        [r, o, h],
        [d[(n + 1) % 4][0], o + 2.2, d[(n + 1) % 4][1]],
        0.02,
        lt.metal,
      );
    }
  }
  Gt(t, new ot(0.7, 0.12, 0.7), lt.wood, [0, s, 0]);
  fe(t, [0, 0.4, 0], [0, s, 0], 0.025, lt.metal);
  Gt(t, new ot(1.6, 0.45, 0.7), lt.wood, [1.6, 0.22, 0]);
  return qe(t, l);
}
function k0(l) {
  const t = {
    position: [],
    normal: [],
    part: [],
  };
  Gt(t, new ot(0.22, 0.22, 0.6), lt.metal, [0, 0, 0]);
  fe(t, [0, 0, -0.2], [0, 0.1, -2.4], 0.03, lt.metal);
  Gt(t, new ot(0.03, 0.9, 1.1), lt.blade, [0, 0.2, -2.3]);
  return qe(t, l);
}
function z0(l) {
  const t = {
    position: [],
    normal: [],
    part: [],
  };
  Gt(t, new tt(0.16, 0.16, 0.2, 10), lt.metal, [0, 0, 0], [Math.PI / 2, 0, 0]);
  const s = 16;
  for (let e = 0; e < s; e++) {
    const o = (e / s) * Math.PI * 2;
    Gt(
      t,
      new ot(0.22, 1.2, 0.02),
      lt.blade,
      [Math.sin(o) * 0.95, Math.cos(o) * 0.95, 0.05],
      [0.35, 0, -o],
    );
  }
  for (let e = 0; e < s; e++) {
    const o = (e / s) * Math.PI * 2;
    const i = ((e + 1) / s) * Math.PI * 2;
    fe(
      t,
      [Math.sin(o) * 1.25, Math.cos(o) * 1.25, 0.05],
      [Math.sin(i) * 1.25, Math.cos(i) * 1.25, 0.05],
      0.02,
      lt.metal,
    );
  }
  return qe(t, l);
}
const Ne = 40;
const Ws = 16;
const A0 = 0.7;
const Gs = new b();
const co = new Q();
const uo = new b();
const hi = new b(0, 1, 0);
const $n = new b(0, 0, 1);
const Vs = new ht();
const oe = new ht();
const ie = new Q();
const li = new b(1, 1, 1);
const ne = 9.3;
class S0 {
  constructor(t) {
    defineField(this, "crow");
    defineField(this, "sleeves");
    defineField(this, "tower");
    defineField(this, "vane");
    defineField(this, "fan");
    defineField(this, "clock", 0);
    defineField(this, "flap", new Map());
    defineField(this, "farms", []);
    const s = new B({
      side: bt,
    });
    const e = G("part", "float");
    const o = G("own", "float");
    const i = (f) => H(f - 0.5, e).mul(H(e, f + 0.5));
    const n = ct;
    const r = kt(n.mul(A(30, 4, 30)))
      .mul(0.15)
      .add(0.9);
    const h = Qs(n.x.mul(9))
      .add(Qs(n.y.mul(9)))
      .mod(2);
    const a = I(
      I(A(0.5, 0.06, 0.05), A(0.75, 0.2, 0.12), h),
      I(A(0.18, 0.28, 0.48), A(0.62, 0.5, 0.12), H(0.66, o)),
      H(0.33, o),
    );
    let u = A(0.36, 0.25, 0.15).mul(r);
    u = I(u, a, i(lt.cloth));
    u = I(u, A(0.78, 0.62, 0.3).mul(r), i(lt.straw));
    u = I(u, A(0.22, 0.16, 0.1), i(lt.hat));
    u = I(u, A(0.5, 0.5, 0.52), i(lt.metal));
    u = I(u, A(0.72, 0.72, 0.7), i(lt.blade));
    s.colorNode = t.lit(u, gt(ls), xt, 0);
    const d = (f, m) => {
      const p = new pt(f, s, m);
      p.count = 0;
      p.frustumCulled = false;
      return p;
    };
    this.crow = d(b0(Ne), Ne);
    this.sleeves = d(M0(Ne * 2), Ne * 2);
    this.tower = d(v0(Ws), Ws);
    this.vane = d(k0(Ws), Ws);
    this.fan = d(z0(Ws), Ws);
    ms.scares.set("scarecrow", (f, m, p) => {
      for (const y of this.farms) {
        if (y.grown < 0.5) {
          continue;
        }
        const x = y.scarecrows;
        for (let w = 0; w < x.length; w += 4) {
          if (
            !(Math.hypot(f - x[w], p - x[w + 2]) > 6) &&
            !(m - x[w + 1] > 7)
          ) {
            return {
              owner: "scarecrow",
              id: this.keyOf(x[w], x[w + 2]),
              x: x[w],
              y: x[w + 1] + 3.4,
              z: x[w + 2],
              word: "SHOO!",
            };
          }
        }
      }
      return null;
    });
    ms.knocks.set("pump", (f, m, p) => {
      for (const y of this.farms) {
        if (y.grown < 0.5) {
          continue;
        }
        const x = y.pumps;
        for (let w = 0; w < x.length; w += 4) {
          const g = f - x[w];
          const M = p - x[w + 2];
          const z = m - x[w + 1];
          const k = Math.hypot(g, M, z - ne) < 1.6;
          const j = z > 0 && z < ne && Math.hypot(g, M) < 1.2 - (z * 0.9) / ne;
          if (!!k || !!j) {
            return {
              owner: "pump",
              id: w,
              x: x[w],
              y: x[w + 1] + ne,
              z: x[w + 2],
              word: "CLONK!",
            };
          }
        }
      }
      return null;
    });
  }
  get meshes() {
    return [this.crow, this.sleeves, this.tower, this.vane, this.fan];
  }
  keyOf(t, s) {
    return Math.round(t) * 100003 + Math.round(s);
  }
  scare(t) {
    this.flap.set(t, 1.6);
  }
  update(t, s) {
    this.clock += t;
    this.farms = s;
    let e = 0;
    let o = 0;
    const i = this.crow.geometry.getAttribute("own").array;
    const n = this.sleeves.geometry.getAttribute("own").array;
    for (const [r, h] of this.flap) {
      if (h - t <= 0) {
        this.flap.delete(r);
      } else {
        this.flap.set(r, h - t);
      }
    }
    for (const r of s) {
      if (r.grown <= 0) {
        continue;
      }
      const h = r.scarecrows;
      for (let u = 0; u < h.length && e < Ne; u += 4) {
        const d =
          (Math.abs(Math.sin(h[u] * 12.9898 + h[u + 2] * 78.233)) * 43758.5) %
          1;
        co.setFromAxisAngle(hi, h[u + 3] + d);
        Gs.set(h[u], h[u + 1] - 0.15, h[u + 2]);
        uo.set(1, r.grown, 1);
        Vs.compose(Gs, co, uo);
        this.crow.setMatrixAt(e, Vs);
        i[e] = d;
        const f = this.flap.get(this.keyOf(h[u], h[u + 2])) ?? 0;
        const m =
          Math.sin(this.clock * 1.7 + d * 9) * 0.08 +
          Math.min(1, f) * 0.7 * Math.sin(this.clock * 22);
        for (const p of [-1, 1]) {
          ie.setFromAxisAngle($n, p * m);
          if (p < 0) {
            ie.multiply(new Q().setFromAxisAngle(hi, Math.PI));
          }
          oe.compose(Gs.set(p * 0.3, 2.3, 0), ie, li);
          this.sleeves.setMatrixAt(e * 2 + (p < 0 ? 0 : 1), oe.premultiply(Vs));
          n[e * 2 + (p < 0 ? 0 : 1)] = d;
        }
        e++;
      }
      const a = r.pumps;
      for (let u = 0; u < a.length && o < Ws; u += 4) {
        co.setFromAxisAngle(hi, A0 + (a[u + 3] - 0.5) * 0.2);
        Gs.set(a[u], a[u + 1] - 0.1, a[u + 2]);
        uo.set(1, r.grown, 1);
        Vs.compose(Gs, co, uo);
        this.tower.setMatrixAt(o, Vs);
        oe.compose(Gs.set(0, ne, 0), ie.identity(), li).premultiply(Vs);
        this.vane.setMatrixAt(o, oe);
        ie.setFromAxisAngle($n, this.clock * (2.2 + a[u + 3]));
        oe.compose(Gs.set(0, ne, 0.45), ie, li).premultiply(Vs);
        this.fan.setMatrixAt(o, oe);
        o++;
      }
    }
    this.crow.count = e;
    this.sleeves.count = e * 2;
    this.tower.count = this.vane.count = this.fan.count = o;
    for (const r of this.meshes) {
      r.instanceMatrix.needsUpdate = true;
    }
    this.crow.geometry.getAttribute("own").needsUpdate = true;
    this.sleeves.geometry.getAttribute("own").needsUpdate = true;
  }
  dispose() {
    ms.scares.delete("scarecrow");
    ms.knocks.delete("pump");
    for (const t of this.meshes) {
      t.geometry.dispose();
    }
    this.crow.material.dispose();
  }
}
const _n = 900;
const Un = 780;
const mo = 900;
const Wn = (l, t) => (l + 32768) * 65536 + (t + 32768);
const fo = new b();
const po = new b();
const ci = new Q();
const N0 = new b(0, 1, 0);
const Gn = new ht();
class I0 {
  constructor(t) {
    defineField(this, "group", new Et());
    defineField(this, "lamps", T(0));
    defineField(this, "farm");
    defineField(this, "material");
    defineField(this, "crowns");
    defineField(this, "trunks");
    defineField(this, "leaf");
    defineField(this, "all", new Map());
    defineField(this, "worker");
    defineField(this, "asked", -1);
    defineField(this, "next", 0);
    defineField(this, "round", 0);
    defineField(this, "era", 0);
    defineField(this, "jobEra", new Map());
    defineField(this, "keys", new Map());
    this.meadow = t;
    jo.at = th;
    const s = t.lit;
    this.farm = new S0(t);
    this.group.add(...this.farm.meshes);
    this.material = new B();
    const e = gt(G("normal", "vec3"));
    const o = kt(xt.mul(2.3)).mul(0.08).add(1);
    const i = G("color", "vec3").mul(o).mul(1.15);
    this.material.colorNode = s(i, e, xt, 0).add(
      A(1, 0.62, 0.3).mul(G("glow", "float").mul(this.lamps)),
    );
    const n = new bs(1, 2);
    const r = n.getAttribute("position");
    const h = new b();
    for (let y = 0; y < r.count; y++) {
      h.fromBufferAttribute(r, y);
      h.multiplyScalar(
        1 + Math.sin(h.x * 5.1 + h.y * 3.3) * 0.12 * Math.sin(h.z * 4.7 + 1),
      );
      r.setXYZ(y, h.x, h.y, h.z);
    }
    const a = n.getAttribute("normal");
    for (let y = 0; y < r.count; y++) {
      h.fromBufferAttribute(r, y).normalize();
      a.setXYZ(y, h.x, h.y, h.z);
    }
    this.leaf = new Float32Array(mo * 3);
    const u = new Ot(this.leaf, 3);
    u.setUsage(ss);
    n.setAttribute("leaf", u);
    const d = new B();
    const f = kt(ct.mul(3.1)).mul(0.25).add(0.85);
    d.colorNode = s(
      G("leaf", "vec3").mul(f),
      gt(ls.add(A(0, 0.25, 0))),
      xt,
      0.3,
    );
    this.crowns = new pt(n, d, mo);
    const m = new tt(0.5, 0.7, 1, 6);
    m.translate(0, 0.5, 0);
    const p = new B();
    p.colorNode = s(A(0.09, 0.06, 0.04), ls, xt, O(0));
    this.trunks = new pt(m, p, mo);
    for (const y of [this.crowns, this.trunks]) {
      y.count = 0;
      y.frustumCulled = false;
      this.group.add(y);
    }
    this.worker = new Worker(
      new URL("./steads.worker-BQBUfAHW.js", import.meta.url),
      {
        type: "module",
      },
    );
    this.worker.onmessage = (y) => {
      const { id: x } = y.data;
      const w = this.jobEra.get(x);
      this.jobEra.delete(x);
      if (this.asked === x) {
        this.asked = -1;
      }
      if (w !== this.era) {
        return;
      }
      if ("error" in y.data) {
        console.warn("homestead:", y.data.error);
        return;
      }
      const g = this.keys.get(x);
      this.keys.delete(x);
      const M = g === undefined ? null : this.all.get(g);
      if (M) {
        this.build(M, y.data.made);
      }
    };
  }
  build(t, s) {
    t.made = s;
    const e = new es();
    e.setAttribute("position", new q(s.positions, 3));
    e.setAttribute("normal", new q(s.normals, 3));
    e.setAttribute("color", new q(s.colours, 3));
    e.setAttribute("glow", new q(s.glow, 1));
    e.computeBoundingSphere();
    t.mesh = new X(e, this.material);
    this.group.add(t.mesh);
    Lo.set(Wn(t.site.i, t.site.j), s.boxes);
  }
  drop(t, s) {
    if (s.mesh) {
      s.mesh.geometry.dispose();
      this.group.remove(s.mesh);
    }
    if (s.slot >= 0) {
      this.meadow.setYard(s.slot);
    }
    Lo.delete(t);
    this.all.delete(t);
  }
  nearest(t, s) {
    let e = null;
    for (const o of this.all.values()) {
      const i = o.made
        ? t === "scarecrow"
          ? o.made.scarecrows
          : o.made.pumps
        : null;
      if (o.made && (!i || !i.length)) {
        continue;
      }
      const n = i ? i[0] : o.site.x;
      const r = i ? i[2] : o.site.z;
      const h = Math.hypot(n - s.x, r - s.z) + (i ? 0 : 100000);
      if (!e || h < e.d) {
        e = {
          x: n,
          z: r,
          d: h,
        };
      }
    }
    return e;
  }
  reset() {
    for (const [t, s] of this.all) {
      this.drop(t, s);
    }
    this.era++;
    this.asked = -1;
    Jr();
  }
  update(t, s, e) {
    this.group.visible = e > 0;
    this.round++;
    const o = Math.floor(s.x / HILL_RADIUS);
    const i = Math.floor(s.z / HILL_RADIUS);
    const n = Math.ceil(_n / HILL_RADIUS);
    let r = null;
    for (let m = i - n; m <= i + n; m++) {
      for (let p = o - n; p <= o + n; p++) {
        const y = Wa(p, m);
        if (!y) {
          continue;
        }
        const x = Math.hypot(y.x - s.x, y.z - s.z);
        if (x > _n) {
          continue;
        }
        const w = Wn(p, m);
        let g = this.all.get(w);
        if (!g) {
          g = {
            site: y,
            made: null,
            mesh: null,
            slot: -1,
            seen: 0,
          };
          this.all.set(w, g);
        }
        g.seen = this.round;
        if (!g.made && (!r || x < r.far)) {
          if (![...this.keys.values()].includes(w)) {
            r = {
              one: g,
              key: w,
              far: x,
            };
          }
        }
      }
    }
    for (const [m, p] of this.all) {
      if (p.seen !== this.round) {
        this.drop(m, p);
      }
    }
    if (this.asked < 0 && r) {
      const m = this.next++;
      this.asked = m;
      this.keys.set(m, r.key);
      this.jobEra.set(m, this.era);
      const p = {
        id: m,
        site: r.one.site,
        land: {
          ...Ks,
        },
      };
      this.worker.postMessage(p);
    }
    const h = [...this.all.values()]
      .filter((m) => m.made)
      .map((m) => ({
        o: m,
        far: Math.hypot(m.site.x - s.x, m.site.z - s.z),
      }))
      .sort((m, p) => m.far - p.far);
    const a = new Set(
      h
        .slice(0, xr)
        .filter((m) => m.far < Un)
        .map((m) => m.o),
    );
    const u = new Set();
    for (const m of h) {
      if (!a.has(m.o) && m.o.slot >= 0) {
        this.meadow.setYard(m.o.slot);
        m.o.slot = -1;
      }
      if (m.o.slot >= 0) {
        u.add(m.o.slot);
      }
    }
    for (const m of a) {
      if (m.slot >= 0) {
        continue;
      }
      let p = 0;
      while (u.has(p)) {
        p++;
      }
      u.add(p);
      m.slot = p;
      const y = m.made;
      this.meadow.setYard(
        p,
        {
          x: m.site.x0,
          z: m.site.z0,
          size: HILL_SCALE,
        },
        y.paint,
        y.lie,
      );
    }
    let d = 0;
    const f = [];
    for (const m of h) {
      const p = m.o;
      const y = Math.min(1, Math.max(0, (1 - m.far / Un) / 0.12)) * e;
      if (p.mesh) {
        p.mesh.visible = y > 0;
        const w = Math.max(y, 0.001);
        p.mesh.scale.set(1, w, 1);
        p.mesh.position.y = p.made.ground * (1 - w);
      }
      if (y <= 0) {
        continue;
      }
      f.push({
        scarecrows: p.made.scarecrows,
        pumps: p.made.pumps,
        grown: y,
      });
      const x = p.made.trees;
      for (let w = 0; w < x.length && d < mo; w += 8, d++) {
        const g = x[w + 3] * y;
        const M = x[w + 4];
        const z = Math.min(g * 0.42, M * 1.1);
        ci.setFromAxisAngle(N0, w);
        fo.set(x[w], x[w + 1] + g - z, x[w + 2]);
        po.set(M, z, M).multiplyScalar(y);
        this.crowns.setMatrixAt(d, Gn.compose(fo, ci, po));
        this.leaf.set([x[w + 5], x[w + 6], x[w + 7]], d * 3);
        const k = Math.max(0.15, M * 0.09);
        fo.set(x[w], x[w + 1] - 0.3, x[w + 2]);
        po.set(k, g - z * 0.6 + 0.3, k);
        this.trunks.setMatrixAt(d, Gn.compose(fo, ci, po));
      }
    }
    for (const m of [this.crowns, this.trunks]) {
      m.count = d;
      m.instanceMatrix.needsUpdate = true;
    }
    this.crowns.geometry.getAttribute("leaf").needsUpdate = true;
    this.farm.update(t, f);
  }
  dispose() {
    this.reset();
    jo.at = null;
    this.worker.terminate();
    this.farm.dispose();
    this.material.dispose();
    for (const t of [this.crowns, this.trunks]) {
      t.geometry.dispose();
      t.material.dispose();
    }
  }
}
const Ja = {
  boot: 0,
  tread: 1,
};
const Vn = new b();
const Bn = new Q();
const qn = new b();
const T0 = new b(0, 1, 0);
const O0 = new ht();
const j0 = new Q().setFromAxisAngle(new b(1, 0, 0), -Math.PI / 2);
class tr {
  constructor(t, s = 1200) {
    defineField(this, "mesh");
    defineField(this, "own");
    defineField(this, "n", 0);
    this.most = s;
    const e = new Vt(1, 1);
    this.own = new Float32Array(s * 2);
    const o = new Ot(this.own, 2);
    o.setUsage(ss);
    e.setAttribute("own", o);
    const i = new B({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const n = G("own", "vec2");
    const r = n.x;
    const h = H(0.5, n.y);
    const a = rs().sub(0.5);
    const u = Rt(a.x.mul(I(1.15, 0.95, a.y.add(0.5))), a.y);
    const d = O(1)
      .sub(C(0.36, 0.5, u.mul(Rt(1.35, 1)).length()))
      .mul(
        H(0, zt(a.y.mul(38)))
          .mul(0.4)
          .add(0.6),
      );
    const f = H(0, zt(a.y.mul(26).add(wt(a.x).mul(9))));
    const m = O(1)
      .sub(C(0.38, 0.5, wt(a.x)))
      .mul(f.mul(0.45).add(0.55));
    const p = I(d, m, h);
    const y = xt;
    const w = t
      .turf(y.xz, y.y)
      .mul(0.45)
      .add(A(0.02, 0.02, 0.02));
    i.colorNode = t.lit(w, A(0, 1, 0), y, 0, false);
    i.opacityNode = St(p.mul(r), 0).mul(0.85);
    this.mesh = new pt(e, i, s);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
  }
  begin() {
    this.n = 0;
  }
  add(t, s, e, o, i, n, r) {
    if (!(this.n >= this.most) && !(n <= 0.01)) {
      Vn.set(t, K(t, s) + 0.03, s);
      Bn.setFromAxisAngle(T0, e + Math.PI).multiply(j0);
      qn.set(o, i, 1);
      this.mesh.setMatrixAt(this.n, O0.compose(Vn, Bn, qn));
      this.own[this.n * 2] = n;
      this.own[this.n * 2 + 1] = r;
      this.n++;
    }
  }
  end() {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.geometry.getAttribute("own").needsUpdate = true;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
const Dn = 420;
const Bs = 48;
const E0 = 22;
const L0 = 14;
const C0 = 2.2;
const Hn = new b(0.36, 1.42, 0);
const Yn = 3.2;
const ft = {
  suit: 0,
  visor: 1,
  dark: 2,
  pack: 3,
  pole: 4,
  flag: 5,
};
function At(l, t, s, e = [0, 0, 0], o = [0, 0, 0]) {
  t.applyMatrix4(
    new ht().compose(
      new b(...e),
      new Q().setFromEuler(new Rs(...o)),
      new b(1, 1, 1),
    ),
  );
  const i = t.index ? t.toNonIndexed() : t;
  i.computeVertexNormals();
  l.position.push(...i.getAttribute("position").array);
  l.normal.push(...i.getAttribute("normal").array);
  for (let n = 0; n < i.getAttribute("position").count; n++) {
    l.part.push(s);
  }
  if (i !== t) {
    i.dispose();
  }
  t.dispose();
}
function De(l) {
  const t = new es();
  t.setAttribute("position", new q(new Float32Array(l.position), 3));
  t.setAttribute("normal", new q(new Float32Array(l.normal), 3));
  t.setAttribute("part", new q(new Float32Array(l.part), 1));
  return t;
}
const Cs = (l, t = 2) => new bs(l, t);
function F0() {
  const l = {
    position: [],
    normal: [],
    part: [],
  };
  for (const t of [-1, 1]) {
    At(l, new tt(0.12, 0.13, 0.62, 10), ft.suit, [t * 0.14, 0.5, 0]);
    At(l, Cs(0.14).scale(1, 0.9, 1.05), ft.suit, [t * 0.14, 0.48, 0.02]);
    At(l, new ot(0.2, 0.17, 0.32), ft.dark, [t * 0.14, 0.09, 0.04]);
  }
  At(l, Cs(1, 3).scale(0.33, 0.42, 0.25), ft.suit, [0, 1.12, 0]);
  At(l, new ot(0.26, 0.16, 0.06), ft.dark, [0, 1.16, 0.23]);
  At(l, new ot(0.5, 0.6, 0.22), ft.pack, [0, 1.2, -0.3]);
  At(l, new tt(0.085, 0.1, 0.6, 8), ft.suit, [-0.42, 1.12, 0], [0, 0, -0.18]);
  At(l, Cs(0.1, 1), ft.dark, [-0.48, 0.8, 0.02]);
  for (const t of [-1, 1]) {
    At(l, Cs(0.13), ft.suit, [t * 0.33, 1.42, 0]);
  }
  At(l, Cs(0.25, 3), ft.suit, [0, 1.7, 0]);
  At(l, Cs(1, 3).scale(0.2, 0.15, 0.13), ft.visor, [0, 1.7, 0.14]);
  return De(l);
}
function R0() {
  const l = {
    position: [],
    normal: [],
    part: [],
  };
  At(l, new tt(0.085, 0.1, 0.6, 8), ft.suit, [0, -0.3, 0]);
  At(l, Cs(0.1, 1), ft.dark, [0, -0.64, 0.02]);
  return De(l);
}
function P0() {
  const l = {
    position: [],
    normal: [],
    part: [],
  };
  At(l, new tt(0.018, 0.022, 0.82, 5), ft.pole, [0, -1.02, 0.1], [-0.25, 0, 0]);
  At(l, new ot(0.08, 0.08, 0.22), ft.dark, [0, -1.4, 0.22]);
  return De(l);
}
function $0() {
  const l = {
    position: [],
    normal: [],
    part: [],
  };
  At(l, new tt(0.025, 0.03, 2.7, 6), ft.pole, [0, 1.35, 0]);
  At(
    l,
    new tt(0.015, 0.015, 0.95, 5),
    ft.pole,
    [0.47, 2.62, 0],
    [0, 0, Math.PI / 2],
  );
  const t = new Vt(0.95, 0.6, 8, 4);
  const s = t.getAttribute("position");
  for (let e = 0; e < s.count; e++) {
    s.setZ(e, Math.sin(s.getX(e) * 11) * 0.025 * Math.sin(s.getY(e) * 7 + 1));
  }
  At(l, t, ft.flag, [0.48, 2.32, 0]);
  return De(l);
}
const Zn = (l, t) => (l + 32768) * 65536 + (t + 32768);
const ae = new b();
const yo = new Q();
const re = new b();
const Xn = new b(0, 1, 0);
const wo = new ht();
const qs = new ht();
const go = new Q();
const _0 = new Q();
const Kn = new b(1, 1, 1);
const U0 = new b(0, 0, 1);
const W0 = new b(1, 0, 0);
const ui = 0.8;
const di = 44;
const Qn = 9;
const mi = (l) => {
  const t = Math.min(1, Math.max(0, l));
  return t * t * (3 - t * 2);
};
function Jn(l, t, s) {
  const e = 5 + l.dice * 6;
  const o = 4 + ((l.dice * 7) % 1) * 6;
  const i = 0.5 / e;
  const n = 0.42 / o;
  const r = l.turn * 6.28;
  const h = l.dice * 6.28;
  s.x = l.x + e * Math.sin(i * t + r);
  s.z = l.z + o * (Math.sin(n * t + h) - Math.sin(h));
  s.dx = e * i * Math.cos(i * t + r);
  s.dz = o * n * Math.cos(n * t + h);
  return s;
}
const ps = {
  x: 0,
  z: 0,
  dx: 0,
  dz: 0,
};
class G0 {
  constructor(t) {
    defineField(this, "body");
    defineField(this, "arm");
    defineField(this, "flag");
    defineField(this, "club");
    defineField(this, "ball");
    defineField(this, "prints");
    defineField(this, "onWave", () => {});
    defineField(this, "all", new Map());
    defineField(this, "scanned", [NaN, NaN]);
    defineField(this, "round", 0);
    defineField(this, "clock", 0);
    defineField(this, "seenAt", new b());
    const s = new B({
      side: bt,
    });
    const e = G("part", "float");
    const o = (M) => H(M - 0.5, e).mul(H(e, M + 0.5));
    const i = ct;
    const n = qt(i.y.mul(-2.2).add(1.1), 0, 1).mul(0.25);
    const r = Rt(i.x.sub(0.48), i.y.sub(2.32)).length();
    const h = H(0.13, r).mul(H(r, 0.18));
    const a = H(r, 0.075);
    const u = I(
      I(A(0.05, 0.36, 0.14), A(0.92, 0.92, 0.88), h),
      A(0.1, 0.32, 0.75),
      a,
    );
    let d = I(A(0.86, 0.86, 0.84), A(0.55, 0.52, 0.48), n);
    d = I(d, A(0.08, 0.08, 0.09), o(ft.dark));
    d = I(d, A(0.6, 0.6, 0.6), o(ft.pack));
    d = I(d, A(0.5, 0.5, 0.52), o(ft.pole));
    d = I(d, u, o(ft.flag));
    const f = o(ft.visor);
    d = I(d, A(0.32, 0.2, 0.05), f);
    const m = gt(ls);
    const p = t.lit(d, m, xt, 0, false);
    const y = gt(xt.sub(Dt));
    const x = ts(St(Jt(Wo(y, m), t.sun), 0), 60).mul(6);
    const w = ts(O(1).sub(qt(Jt(y.negate(), m), 0, 1)), 3).mul(0.5);
    s.colorNode = br(
      f.greaterThan(0.5),
      p.add(A(1, 0.85, 0.55).mul(x.add(w))),
      p,
    );
    this.body = new pt(F0(), s, Bs);
    this.arm = new pt(R0(), s, Bs);
    this.flag = new pt($0(), s, Bs);
    this.club = new pt(P0(), s, Bs);
    const g = {
      position: [],
      normal: [],
      part: [],
    };
    At(g, Cs(0.09), ft.suit);
    this.ball = new pt(De(g), s, Bs);
    for (const M of this.meshes) {
      M.count = 0;
      M.frustumCulled = false;
    }
    this.prints = new tr(t, Bs * di);
  }
  get meshes() {
    return [this.body, this.arm, this.flag, this.club, this.ball];
  }
  scan(t) {
    const s = Math.round(t.x / WORLD_SIZE);
    const e = Math.round(t.z / WORLD_SIZE);
    if (s === this.scanned[0] && e === this.scanned[1]) {
      return;
    }
    this.scanned = [s, e];
    this.round++;
    const o = Math.ceil(Dn / WORLD_SIZE);
    for (let i = e - o; i <= e + o; i++) {
      for (let n = s - o; n <= s + o; n++) {
        const r = Zn(n, i);
        const h = this.all.get(r);
        if (h) {
          h.seen = this.round;
          continue;
        }
        const a = findRidge(n, i);
        if (a) {
          this.all.set(r, this.fresh(a));
        }
      }
    }
    for (const [i, n] of this.all) {
      if (n.seen < this.round) {
        this.all.delete(i);
      }
    }
  }
  fresh(t) {
    return {
      c: t,
      x: t.x,
      y: t.y,
      z: t.z,
      yaw: t.turn * Math.PI * 2,
      walked: 60 + t.dice * 400,
      hop: 0,
      hopV: 0,
      wait: 0,
      wave: 0,
      phase: t.dice * 6,
      started: false,
      seen: this.round,
      swing: t.dice * Qn,
      ball: {
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        flying: false,
      },
    };
  }
  reset() {
    this.all.clear();
    this.scanned = [NaN, NaN];
  }
  standBy(t, s, e) {
    const o = {
      i: 100000 + this.all.size,
      j: 0,
      x: t,
      y: K(t, s),
      z: s,
      turn: Math.random(),
      dice: Math.random(),
      flag: !e,
      golfer: e,
    };
    const i = this.fresh(o);
    i.seen = Infinity;
    this.all.set(Zn(o.i, o.j), i);
  }
  update(t, s, e, o) {
    const i = o > 0;
    for (const a of this.meshes) {
      a.visible = i;
    }
    this.prints.mesh.visible = i;
    if (!i) {
      return;
    }
    this.clock += t;
    this.scan(s);
    let n = 0;
    let r = 0;
    let h = 0;
    this.prints.begin();
    for (const a of this.all.values()) {
      if (n >= Bs) {
        break;
      }
      const u = a.c;
      const d = e.x - a.x;
      const f = e.z - a.z;
      const m = Math.hypot(d, f) < E0 && e.y - a.y < L0;
      if (m && !a.started) {
        this.onWave(u, this.seenAt.set(a.x, a.y, a.z));
      }
      a.started = m;
      const p =
        Math.min(
          1,
          Math.max(0, (1 - Math.hypot(a.x - s.x, a.z - s.z) / Dn) / 0.1),
        ) * o;
      const y = (C0 / 1.95) * p;
      let x = 0;
      if (u.golfer) {
        a.yaw = u.turn * Math.PI * 2;
      } else if (m) {
        const z =
          ((Math.atan2(d, f) - a.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        a.yaw += z * (1 - Math.exp(-t * 2.5));
      } else {
        a.walked += t;
        Jn(u, a.walked, ps);
        a.x = ps.x;
        a.z = ps.z;
        a.yaw = Math.atan2(ps.dx, ps.dz);
        x = Math.abs(Math.sin((Math.PI * a.walked) / ui)) * 0.16;
      }
      a.y = K(a.x, a.z);
      a.wait -= t;
      if (m && a.hop <= 0 && a.wait <= 0) {
        a.hopV = 2.6 + u.dice;
        a.wait = 0.4 + Math.random() * 0.6;
      }
      if (a.hop > 0 || a.hopV > 0) {
        a.hop += a.hopV * t;
        a.hopV -= Yn * t;
        if (a.hop <= 0) {
          a.hop = 0;
          a.hopV = 0;
        }
      }
      const w = m && !u.golfer ? 1 : 0;
      a.wave += (w - a.wave) * (1 - Math.exp(-t * 3));
      a.phase += t * 7;
      if (p <= 0) {
        continue;
      }
      if (!u.golfer) {
        const M = Math.floor(a.walked / ui);
        for (let z = 0; z < di; z++) {
          const k = M - z;
          if (k < 0) {
            break;
          }
          Jn(u, k * ui, ps);
          const j = Math.atan2(ps.dx, ps.dz);
          const E = (k % 2 ? 0.17 : -0.17) * y;
          this.prints.add(
            ps.x + Math.cos(j) * E,
            ps.z - Math.sin(j) * E,
            j,
            y * 0.24,
            y * 0.4,
            (1 - z / di) * p,
            Ja.boot,
          );
        }
      }
      const g = Math.sin(this.clock * 1.3 + u.dice * 9) * 0.012;
      ae.set(a.x, a.y - 0.05 + a.hop + x + g, a.z);
      yo.setFromAxisAngle(Xn, a.yaw);
      re.setScalar(y);
      wo.compose(ae, yo, re);
      this.body.setMatrixAt(n, wo);
      if (u.golfer) {
        a.swing = (a.swing + t) % Qn;
        const M = a.swing;
        const z =
          M < 1.4
            ? mi(M / 1.4) * -2.3
            : M < 1.75
              ? -2.3 + mi((M - 1.4) / 0.35) * 4.3
              : M < 3
                ? 2
                : (1 - mi((M - 3) / 1.2)) * 2;
        go.setFromAxisAngle(W0, -z - 0.3);
        qs.compose(Hn, go, Kn).premultiply(wo);
        this.arm.setMatrixAt(n, qs);
        this.club.setMatrixAt(h, qs);
        const k = a.ball;
        const j = Math.sin(a.yaw);
        const E = Math.cos(a.yaw);
        if (M < 1.6) {
          k.flying = false;
          k.x = a.x + j * 0.6 * y;
          k.z = a.z + E * 0.6 * y;
          k.y = K(k.x, k.z) + 0.09;
        } else if (!k.flying && M < 1.8) {
          k.flying = true;
          k.vx = j * 9;
          k.vz = E * 9;
          k.vy = 6.5;
        }
        if (k.flying) {
          k.x += k.vx * t;
          k.y += k.vy * t;
          k.z += k.vz * t;
          k.vy -= Yn * t;
          const S = K(k.x, k.z) + 0.09;
          if (k.y < S) {
            k.y = S;
            k.vy = Math.abs(k.vy) * 0.3;
            k.vx *= 0.6;
            k.vz *= 0.6;
            if (Math.hypot(k.vx, k.vz) < 0.3) {
              k.vx = k.vz = k.vy = 0;
            }
          }
        }
        ae.set(k.x, k.y, k.z);
        re.setScalar(p);
        this.ball.setMatrixAt(h, qs.compose(ae, _0, re));
        h++;
      } else {
        const M = a.wave * (2.5 + Math.sin(a.phase) * 0.35);
        go.setFromAxisAngle(U0, M + (1 - a.wave) * 0.18);
        qs.compose(Hn, go, Kn);
        this.arm.setMatrixAt(n, qs.premultiply(wo));
      }
      n++;
      if (u.flag) {
        const M = u.turn * Math.PI * 2;
        ae.set(u.x + Math.cos(M) * 1.4, u.y - 0.1, u.z - Math.sin(M) * 1.4);
        yo.setFromAxisAngle(Xn, M + 0.6);
        re.setScalar(y);
        this.flag.setMatrixAt(r++, qs.compose(ae, yo, re));
      }
    }
    this.prints.end();
    this.body.count = this.arm.count = n;
    this.flag.count = r;
    this.club.count = this.ball.count = h;
    for (const a of this.meshes) {
      a.instanceMatrix.needsUpdate = true;
    }
  }
  dispose() {
    for (const t of this.meshes) {
      t.geometry.dispose();
    }
    this.body.material.dispose();
    this.prints.dispose();
  }
}
const et = {
  metal: 0,
  foil: 1,
  dark: 2,
  light: 3,
  frame: 4,
  white: 5,
};
function vt(l, t, s, e = [0, 0, 0], o = [0, 0, 0]) {
  t.applyMatrix4(
    new ht().compose(
      new b(...e),
      new Q().setFromEuler(new Rs(...o)),
      new b(1, 1, 1),
    ),
  );
  const i = t.index ? t.toNonIndexed() : t;
  i.computeVertexNormals();
  l.position.push(...i.getAttribute("position").array);
  l.normal.push(...i.getAttribute("normal").array);
  for (let n = 0; n < i.getAttribute("position").count; n++) {
    l.part.push(s);
  }
  if (i !== t) {
    i.dispose();
  }
  t.dispose();
}
function nn(l) {
  const t = new es();
  t.setAttribute("position", new q(new Float32Array(l.position), 3));
  t.setAttribute("normal", new q(new Float32Array(l.normal), 3));
  t.setAttribute("part", new q(new Float32Array(l.part), 1));
  return t;
}
function ta(l, t, s, e) {
  const o = new b(...t);
  const i = new b(...s).sub(o);
  const n = new tt(e, e, i.length(), 5);
  n.applyQuaternion(
    new Q().setFromUnitVectors(new b(0, 1, 0), i.clone().normalize()),
  );
  const r = o.addScaledVector(i, 0.5);
  vt(l, n, et.frame, [r.x, r.y, r.z]);
}
function V0() {
  const l = {
    position: [],
    normal: [],
    part: [],
  };
  vt(l, new ot(1.7, 0.12, 3), et.frame, [0, 0.62, 0]);
  vt(l, new ot(1.2, 0.35, 0.7), et.foil, [0, 0.85, -1.1]);
  vt(l, new ot(0.9, 0.3, 0.5), et.foil, [0, 0.83, 1.15]);
  for (const t of [-1, 1]) {
    for (const s of [-1, 1]) {
      vt(l, new ot(0.42, 0.06, 0.95), et.metal, [t * 0.98, 1, s * 1.05]);
    }
  }
  for (const t of [-1, 1]) {
    vt(l, new ot(0.5, 0.06, 0.5), et.frame, [t * 0.38, 0.92, 0]);
    vt(l, new ot(0.5, 0.5, 0.05), et.frame, [t * 0.38, 1.18, -0.25]);
  }
  vt(l, new ot(0.3, 0.45, 0.2), et.metal, [0, 1.05, 0.55]);
  vt(l, new tt(0.03, 0.03, 1.1, 5), et.frame, [0.3, 1.4, 0.85]);
  vt(
    l,
    new ge(0.42, 16, 6, 0, Math.PI * 2, 0, Math.PI / 4),
    et.white,
    [0.3, 1.75, 0.85],
    [-0.9, 0, 0],
  );
  vt(l, new tt(0.012, 0.012, 1.6, 4), et.frame, [-0.6, 1.6, -1.2]);
  return nn(l);
}
function B0() {
  const l = {
    position: [],
    normal: [],
    part: [],
  };
  vt(l, new tt(0.45, 0.45, 0.3, 14), et.dark, [0, 0, 0], [0, 0, Math.PI / 2]);
  for (let t = 0; t < 7; t++) {
    const s = (t / 7) * Math.PI * 2;
    vt(
      l,
      new ot(0.32, 0.05, 0.12),
      et.metal,
      [0, Math.cos(s) * 0.45, Math.sin(s) * 0.45],
      [s, 0, 0],
    );
  }
  return nn(l);
}
function q0() {
  const l = {
    position: [],
    normal: [],
    part: [],
  };
  vt(l, new tt(1.25, 1.25, 1.1, 8), et.foil, [0, 1.35, 0]);
  vt(l, new ot(1.6, 1.1, 1.4), et.metal, [0, 2.45, 0.05]);
  vt(
    l,
    new tt(0.35, 0.35, 0.3, 10),
    et.dark,
    [0, 2.4, 0.75],
    [Math.PI / 2, 0, 0],
  );
  for (let t = 0; t < 4; t++) {
    const s = (t / 4) * Math.PI * 2 + Math.PI / 4;
    const e = Math.cos(s);
    const o = Math.sin(s);
    ta(l, [e * 1.1, 1.6, o * 1.1], [e * 2.1, 0.1, o * 2.1], 0.06);
    ta(l, [e * 1.2, 0.85, o * 1.2], [e * 1.75, 0.6, o * 1.75], 0.035);
    vt(l, new tt(0.3, 0.34, 0.08, 10), et.frame, [e * 2.1, 0.05, o * 2.1]);
  }
  vt(l, new tt(0.03, 0.03, 0.8, 5), et.frame, [-0.55, 3.3, -0.3]);
  vt(
    l,
    new ge(0.5, 16, 6, 0, Math.PI * 2, 0, Math.PI / 4),
    et.white,
    [-0.55, 3.7, -0.3],
    [-0.7, 0.4, 0],
  );
  vt(l, new bs(0.11, 1), et.light, [0.55, 3.08, 0.3]);
  return nn(l);
}
const xo = 620;
const D0 = 520;
const sa = 420;
const bo = 8;
const ea = 12;
const fi = 3;
const pi = 90;
const oa = 0.75;
const yi = (l, t) => (l + 32768) * 65536 + (t + 32768);
function ia(l, t, s) {
  let e = (Math.imul(l, 374761393) ^ Math.imul(t, 668265263) ^ s) >>> 0;
  return () => {
    e = Math.imul(e ^ (e >>> 13), 1274126177) >>> 0;
    e = (e ^ (e >>> 16)) >>> 0;
    return e / 4294967296;
  };
}
const Ie = new b();
const Mo = new Q();
const na = new Q();
const Te = new b(1, 1, 1);
const aa = new b(0, 1, 0);
const wi = new b(1, 0, 0);
const ra = new b(0, 0, 1);
const vo = new ht();
const ha = new ht();
const la = new Q();
class H0 {
  constructor(t) {
    defineField(this, "rover");
    defineField(this, "wheels");
    defineField(this, "lander");
    defineField(this, "prints");
    defineField(this, "onBeep", () => {});
    defineField(this, "blink", T(0));
    defineField(this, "rovers", new Map());
    defineField(this, "landers", new Map());
    defineField(this, "round", 0);
    defineField(this, "scanned", [NaN, NaN]);
    defineField(this, "clock", 0);
    defineField(this, "seenAt", new b());
    const s = new B({
      side: bt,
    });
    const e = G("part", "float");
    const o = (p) => H(p - 0.5, e).mul(H(e, p + 0.5));
    const i = ct;
    const n = kt(i.mul(9)).mul(0.5).add(0.5);
    let r = A(0.7, 0.7, 0.72);
    r = I(r, I(A(0.55, 0.36, 0.08), A(0.85, 0.62, 0.2), n), o(et.foil));
    r = I(r, A(0.07, 0.07, 0.08), o(et.dark));
    r = I(r, A(0.32, 0.32, 0.34), o(et.frame));
    r = I(r, A(0.92, 0.92, 0.9), o(et.white));
    r = I(r, A(0.3, 0.02, 0.02), o(et.light));
    const h = gt(
      ls.add(
        A(kt(i.mul(14)), kt(i.mul(14).add(7)), kt(i.mul(14).add(13))).mul(
          o(et.foil).mul(0.45),
        ),
      ),
    );
    const a = t.lit(r, h, xt, 0, false);
    const u = gt(xt.sub(Dt));
    const d = o(et.foil).add(o(et.metal).mul(0.4));
    const f = ts(St(Jt(Wo(u, h), t.sun), 0), 30)
      .mul(3)
      .mul(d);
    const m = o(et.light).mul(this.blink).mul(6);
    s.colorNode = a.add(A(1, 0.85, 0.55).mul(f)).add(A(1, 0.1, 0.06).mul(m));
    this.rover = new pt(V0(), s, bo);
    this.wheels = new pt(B0(), s, bo * 4);
    this.lander = new pt(q0(), s, ea);
    for (const p of this.meshes) {
      p.count = 0;
      p.frustumCulled = false;
    }
    this.prints = new tr(t, bo * pi * 2);
    ms.springs.set("rover", (p, y, x) => {
      for (const w of this.rovers.values()) {
        if (
          !(Math.hypot(p - w.x, x - w.z) > 2.1) &&
          !(y < w.y - 0.3) &&
          !(y > w.y + w.hop + 2.3)
        ) {
          return {
            owner: "rover",
            id: w.key,
            x: w.x,
            y: w.y + w.hop + 2.4,
            z: w.z,
            word: "BOING!",
          };
        }
      }
      return null;
    });
    ms.knocks.set("lander", (p, y, x) => {
      for (const w of this.landers.values()) {
        if (
          !(Math.hypot(p - w.x, x - w.z) > 2.4) &&
          !(y < w.y - 0.5) &&
          !(y > w.y + 3.9)
        ) {
          return {
            owner: "lander",
            id: w.key,
            x: w.x,
            y: w.y + 2,
            z: w.z,
            word: "CLANG!",
          };
        }
      }
      return null;
    });
  }
  get meshes() {
    return [this.rover, this.wheels, this.lander];
  }
  react(t) {
    if (t.owner !== "rover") {
      return;
    }
    const s = this.rovers.get(t.id);
    if (s) {
      s.hopV = 3.5;
    }
  }
  scan(t) {
    const s = Math.round(t.x / 64);
    const e = Math.round(t.z / 64);
    if (s === this.scanned[0] && e === this.scanned[1]) {
      return;
    }
    this.scanned = [s, e];
    this.round++;
    const o = SCENE_DENSITY.cosmonauts > 0;
    if (o && SCENE_DENSITY.cosmonauts >= 0.6) {
      const i = Math.floor(t.x / xo);
      const n = Math.floor(t.z / xo);
      for (let r = n - 1; r <= n + 1; r++) {
        for (let h = i - 1; h <= i + 1; h++) {
          const a = yi(h, r);
          const u = this.rovers.get(a);
          if (u) {
            u.seen = this.round;
            continue;
          }
          const d = ia(h, r, 8307);
          if (d() > SCENE_DENSITY.cosmonauts * 0.7) {
            continue;
          }
          const f = (h + 0.3 + d() * 0.4) * xo;
          const m = (r + 0.3 + d() * 0.4) * xo;
          if (!(K(f, m) < Ks.sea + 1)) {
            this.rovers.set(a, this.newRover(a, f, m, d));
          }
        }
      }
    }
    if (o && Ks.craters > 0) {
      const i = Math.floor(t.x / Do);
      const n = Math.floor(t.z / Do);
      const r = Math.ceil(sa / Do);
      for (let h = n - r; h <= n + r; h++) {
        for (let a = i - r; a <= i + r; a++) {
          const u = yi(a, h);
          const d = this.landers.get(u);
          if (d) {
            d.seen = this.round;
            continue;
          }
          const f = ia(a, h, 6733);
          if (f() > 0.06) {
            continue;
          }
          const m = Mr(a, h);
          if (m) {
            this.landers.set(u, this.newLander(u, m.x, m.z, f));
          }
        }
      }
    }
    for (const [i, n] of this.rovers) {
      if (n.seen < this.round) {
        this.rovers.delete(i);
      }
    }
    for (const [i, n] of this.landers) {
      if (n.seen < this.round) {
        this.landers.delete(i);
      }
    }
  }
  newRover(t, s, e, o) {
    return {
      key: t,
      cx: s,
      cz: e,
      rx: 30 + o() * 25,
      rz: 22 + o() * 25,
      phase: o() * 6.28,
      t: 0,
      x: s,
      y: 0,
      z: e,
      yaw: 0,
      hop: 0,
      hopV: 0,
      seen: this.round,
    };
  }
  newLander(t, s, e, o) {
    return {
      key: t,
      x: s,
      y: K(s, e) - 0.55,
      z: e,
      yaw: o() * 6.28,
      tilt: (o() - 0.5) * 0.5,
      roll: (o() - 0.5) * 0.4,
      beeped: false,
      seen: this.round,
    };
  }
  standBy(t, s, e) {
    const o = yi(30000 + this.rovers.size + this.landers.size, 0);
    let i = 1;
    const n = () => (i = (i * 16807) % 2147483647) / 2147483647;
    if (t === "rover") {
      const r = this.newRover(o, s - 30, e, n);
      r.rx = 30;
      r.rz = 22;
      r.phase = 0;
      r.seen = Infinity;
      this.rovers.set(o, r);
    } else {
      const r = this.newLander(o, s, e, n);
      r.seen = Infinity;
      this.landers.set(o, r);
    }
  }
  along(t, s, e) {
    const i = (fi / ((t.rx + t.rz) / 2)) * s + t.phase;
    e.x = t.cx + t.rx * Math.cos(i);
    e.z = t.cz + t.rz * Math.sin(i);
    e.yaw = Math.atan2(-t.rx * Math.sin(i), t.rz * Math.cos(i));
    return e;
  }
  reset() {
    this.rovers.clear();
    this.landers.clear();
    this.scanned = [NaN, NaN];
  }
  update(t, s, e, o) {
    const i = o > 0 && SCENE_DENSITY.cosmonauts > 0;
    for (const a of this.meshes) {
      a.visible = i;
    }
    this.prints.mesh.visible = i;
    if (!i) {
      return;
    }
    this.clock += t;
    this.blink.value = this.clock % 1.3 < 0.18 ? 1 : 0;
    this.scan(s);
    const n = {
      x: 0,
      z: 0,
      yaw: 0,
    };
    let r = 0;
    this.prints.begin();
    for (const a of this.rovers.values()) {
      a.t += t;
      this.along(a, a.t, n);
      a.x = n.x;
      a.z = n.z;
      a.yaw = n.yaw;
      a.y = K(a.x, a.z);
      if (a.hop > 0 || a.hopV > 0) {
        a.hop += a.hopV * t;
        a.hopV -= t * 3.2;
        if (a.hop <= 0) {
          a.hop = a.hopV = 0;
        }
      }
      const u = Math.hypot(a.x - s.x, a.z - s.z);
      const d = Math.min(1, Math.max(0, (1 - u / D0) / 0.1)) * o;
      if (d <= 0 || r >= bo) {
        continue;
      }
      const f = Math.sin(a.yaw);
      const m = Math.cos(a.yaw);
      const p = Math.atan2(
        K(a.x - f * 1.2, a.z - m * 1.2) - K(a.x + f * 1.2, a.z + m * 1.2),
        2.4,
      );
      const y = Math.atan2(
        K(a.x + m * 0.9, a.z - f * 0.9) - K(a.x - m * 0.9, a.z + f * 0.9),
        1.8,
      );
      Mo.setFromAxisAngle(aa, a.yaw)
        .multiply(na.setFromAxisAngle(wi, p))
        .multiply(new Q().setFromAxisAngle(ra, y));
      Ie.set(a.x, a.y + a.hop - 0.02, a.z);
      Te.setScalar(d);
      vo.compose(Ie, Mo, Te);
      this.rover.setMatrixAt(r, vo);
      la.setFromAxisAngle(wi, (a.t * fi) / 0.45);
      let x = 0;
      for (const w of [-1, 1]) {
        for (const g of [-1, 1]) {
          ha.compose(Ie.set(w * 0.98, 0.45, g * 1.05), la, Te.set(1, 1, 1));
          this.wheels.setMatrixAt(r * 4 + x++, ha.premultiply(vo));
        }
      }
      for (let w = 1; w <= pi; w++) {
        const g = a.t - (w * oa) / fi;
        this.along(a, g, n);
        const M = (1 - w / pi) * d;
        for (const z of [-0.98, 0.98]) {
          this.prints.add(
            n.x + Math.cos(n.yaw) * z,
            n.z - Math.sin(n.yaw) * z,
            n.yaw,
            0.3,
            oa * 1.05,
            M,
            Ja.tread,
          );
        }
      }
      r++;
    }
    this.rover.count = r;
    this.wheels.count = r * 4;
    this.prints.end();
    let h = 0;
    for (const a of this.landers.values()) {
      const u = Math.hypot(a.x - s.x, a.z - s.z);
      const d = Math.min(1, Math.max(0, (1 - u / sa) / 0.1)) * o;
      const f = Math.hypot(e.x - a.x, e.z - a.z) < 16 && e.y - a.y < 14;
      if (f && !a.beeped) {
        this.onBeep(this.seenAt.set(a.x, a.y + 4, a.z));
      }
      a.beeped = f;
      if (!(d <= 0) && !(h >= ea)) {
        Mo.setFromAxisAngle(aa, a.yaw)
          .multiply(na.setFromAxisAngle(wi, a.tilt))
          .multiply(new Q().setFromAxisAngle(ra, a.roll));
        Ie.set(a.x, a.y, a.z);
        Te.setScalar(d);
        this.lander.setMatrixAt(h++, vo.compose(Ie, Mo, Te));
      }
    }
    this.lander.count = h;
    for (const a of this.meshes) {
      a.instanceMatrix.needsUpdate = true;
    }
  }
  dispose() {
    ms.springs.delete("rover");
    ms.knocks.delete("lander");
    for (const t of this.meshes) {
      t.geometry.dispose();
    }
    this.rover.material.dispose();
    this.prints.dispose();
  }
}
const Qt = {
  envelope: 0,
  wicker: 1,
  rope: 2,
  skin: 3,
  coat: 4,
  flame: 5,
};
function Fs(l, t, s, e = [0, 0, 0], o = [0, 0, 0], i = false) {
  t.applyMatrix4(
    new ht().compose(
      new b(...e),
      new Q().setFromEuler(new Rs(...o)),
      new b(1, 1, 1),
    ),
  );
  if (i) {
    t.computeVertexNormals();
  }
  const n = t.index ? t.toNonIndexed() : t;
  if (!i) {
    n.computeVertexNormals();
  }
  l.position.push(...n.getAttribute("position").array);
  l.normal.push(...n.getAttribute("normal").array);
  for (let r = 0; r < n.getAttribute("position").count; r++) {
    l.part.push(s);
  }
  if (n !== t) {
    n.dispose();
  }
  t.dispose();
}
function an(l, t) {
  const s = new es();
  s.setAttribute("position", new q(new Float32Array(l.position), 3));
  s.setAttribute("normal", new q(new Float32Array(l.normal), 3));
  s.setAttribute("part", new q(new Float32Array(l.part), 1));
  const e = new Ot(new Float32Array(t * 2), 2);
  e.setUsage(ss);
  s.setAttribute("own", e);
  return s;
}
const $o = 6.2;
const _e = 3.3;
function Y0(l) {
  const t = {
    position: [],
    normal: [],
    part: [],
  };
  const s = [];
  for (let e = 0; e <= 24; e++) {
    const o = e / 24;
    const i = -Math.PI / 2 + o * Math.PI;
    const n =
      o < 0.35
        ? 0.55 + (_e - 0.55) * Math.sin(((o / 0.35) * Math.PI) / 2) ** 0.8
        : _e *
          Math.cos(Math.max(0, i - (-Math.PI / 2 + Math.PI * 0.35)) * 0.86);
    const r =
      o < 0.35
        ? 2.6 + (o / 0.35) * ($o - 2.6)
        : $o + _e * Math.sin(((o - 0.35) / 0.65) * (Math.PI / 2));
    s.push(new ye(Math.max(0.01, n), r));
  }
  Fs(t, new Wi(s, 24), Qt.envelope, [0, 0, 0], [0, 0, 0], true);
  return an(t, l);
}
function Z0(l) {
  const t = {
    position: [],
    normal: [],
    part: [],
  };
  Fs(t, new ot(1.3, 1, 1.3), Qt.wicker, [0, 0.5, 0]);
  Fs(t, new ot(1.4, 0.12, 1.4), Qt.wicker, [0, 1.02, 0]);
  for (const [s, e] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]) {
    const o = new b(s * 0.62, 1.05, e * 0.62);
    const i = new b(s * 0.55, 2.65, e * 0.55);
    const n = i.clone().sub(o);
    const r = new tt(0.025, 0.025, n.length(), 4);
    r.applyQuaternion(
      new Q().setFromUnitVectors(new b(0, 1, 0), n.normalize()),
    );
    const h = o.add(i).multiplyScalar(0.5);
    Fs(t, r, Qt.rope, [h.x, h.y, h.z]);
  }
  Fs(t, new tt(0.2, 0.25, 0.35, 8), Qt.rope, [0, 2.1, 0]);
  for (const s of [-0.32, 0.32]) {
    Fs(t, new tt(0.2, 0.24, 0.55, 8), Qt.coat, [s, 1.25, 0.1]);
    Fs(t, new bs(0.15, 1), Qt.skin, [s, 1.66, 0.1]);
  }
  return an(t, l);
}
function X0(l) {
  const t = {
    position: [],
    normal: [],
    part: [],
  };
  Fs(t, new vr(0.22, 1.1, 8), Qt.flame, [0, 0.55, 0]);
  return an(t, l);
}
const Oe = 6;
const ca = 260;
const gi = 760;
const ua = 0.7;
const da = 1.6;
const je = new b();
const ko = new Q();
const he = new b();
const xi = new ht();
class K0 {
  constructor(t) {
    defineField(this, "envelope");
    defineField(this, "basket");
    defineField(this, "flame");
    defineField(this, "on", false);
    defineField(this, "all", []);
    defineField(this, "next", 0);
    defineField(this, "clock", 0);
    const s = new B({
      side: bt,
    });
    const e = G("part", "float");
    const o = G("own", "vec2");
    const i = (g) => H(g - 0.5, e).mul(H(e, g + 0.5));
    const n = ct;
    const r = Qs(
      we(n.z, n.x)
        .div(Math.PI * 2)
        .add(0.5)
        .mul(12),
    ).mod(3);
    const h = o.x;
    const a = (g, M, z) => I(I(g, M, H(0.5, r)), z, H(1.5, r));
    const u = a(A(0.85, 0.2, 0.12), A(0.95, 0.75, 0.15), A(0.95, 0.92, 0.85));
    const d = a(A(0.12, 0.32, 0.7), A(0.95, 0.95, 0.92), A(0.15, 0.6, 0.35));
    const f = a(A(0.6, 0.15, 0.6), A(0.2, 0.65, 0.75), A(0.95, 0.55, 0.15));
    let m = I(I(u, d, H(0.33, h)), f, H(0.66, h));
    m = I(m, A(0.15, 0.12, 0.1), H(0.5, n.y.sub(4.8).abs().mul(-1).add(0.65)));
    const p = kt(n.mul(A(22, 30, 22)))
      .mul(0.2)
      .add(0.85);
    let y = m;
    y = I(y, A(0.55, 0.38, 0.18).mul(p), i(Qt.wicker));
    y = I(y, A(0.3, 0.27, 0.22), i(Qt.rope));
    y = I(y, A(0.85, 0.62, 0.48), i(Qt.skin));
    y = I(y, I(A(0.2, 0.3, 0.55), A(0.65, 0.2, 0.15), o.y), i(Qt.coat));
    const x = t.lit(y, gt(ls), xt, 0.25);
    s.colorNode = I(x, A(1.2, 0.7, 0.25), i(Qt.flame));
    const w = (g) => {
      const M = new pt(g, s, Oe);
      M.count = 0;
      M.frustumCulled = false;
      return M;
    };
    this.envelope = w(Y0(Oe));
    this.basket = w(Z0(Oe));
    this.flame = w(X0(Oe));
    ms.springs.set("balloon", (g, M, z) => {
      if (!this.on) {
        return null;
      }
      for (const k of this.all) {
        if (!(Math.hypot(g - k.x, M - (k.y + $o), z - k.z) > _e + 0.6)) {
          return {
            owner: "balloon",
            id: k.id,
            x: k.x,
            y: k.y + $o + _e + 0.8,
            z: k.z,
            word: "BOING!",
          };
        }
      }
      return null;
    });
  }
  get meshes() {
    return [this.envelope, this.basket, this.flame];
  }
  react(t) {
    const s = this.all.find((e) => e.id === t.id);
    if (s) {
      s.squashV -= 6;
      s.over -= 1.5;
    }
  }
  spawn(t, s, e) {
    const o = Math.random() * Math.PI * 2;
    const i = ca + Math.random() * (gi - ca - 120);
    const n = s ?? t.x + Math.cos(o) * i;
    const r = e ?? t.z + Math.sin(o) * i;
    const h = 12 + Math.random() * 8;
    return {
      id: this.next++,
      x: n,
      y: Math.min(K(n, r) + h, 22),
      z: r,
      over: h,
      phase: Math.random() * 6,
      palette: Math.random(),
      squash: 0,
      squashV: 0,
      burn: 0,
      nextBurn: 2 + Math.random() * 8,
      wave: 0,
    };
  }
  standBy(t, s, e) {
    this.on = true;
    if (this.all.length >= Oe) {
      this.all.shift();
    }
    this.all.push(this.spawn(e, t, s));
  }
  update(t, s, e, o) {
    const i = this.on && o > 0;
    for (const a of this.meshes) {
      a.visible = i;
    }
    if (!i) {
      this.all = [];
      return;
    }
    this.clock += t;
    this.all = this.all.filter((a) => Math.hypot(a.x - s.x, a.z - s.z) < gi);
    while (this.all.length < 4) {
      this.all.push(this.spawn(s));
    }
    const n = this.envelope.geometry.getAttribute("own").array;
    const r = this.basket.geometry.getAttribute("own").array;
    let h = 0;
    for (const a of this.all) {
      a.x += Math.sin(ua) * da * t;
      a.z += Math.cos(ua) * da * t;
      const u = Math.min(
        K(a.x, a.z) + a.over + Math.sin(this.clock * 0.15 + a.phase) * 1.5,
        24,
      );
      a.y += (u - a.y) * (1 - Math.exp(-t * 0.3));
      a.over += (14 - a.over) * t * 0.05;
      a.squashV += (-a.squash * 30 - a.squashV * 3) * t;
      a.squash += a.squashV * t;
      a.nextBurn -= t;
      if (a.nextBurn <= 0) {
        a.burn = 1 + Math.random() * 1.5;
        a.nextBurn = 6 + Math.random() * 10;
      }
      a.burn = Math.max(0, a.burn - t);
      const d = Math.hypot(e.x - a.x, e.y - a.y, e.z - a.z) < 30;
      a.wave += ((d ? 1 : 0) - a.wave) * (1 - Math.exp(-t * 2));
      const f = Math.hypot(a.x - s.x, a.z - s.z);
      const m = Math.min(1, Math.max(0, (1 - f / gi) / 0.12)) * o;
      if (m <= 0) {
        continue;
      }
      const p =
        Math.sin(this.clock * 0.9 + a.phase) * 0.03 +
        a.wave * 0.04 * Math.sin(this.clock * 6);
      ko.setFromEuler(new Rs(p, a.phase, p * 0.6));
      je.set(a.x, a.y, a.z);
      he.set(
        1 + a.squash * 0.25,
        1 - a.squash * 0.35,
        1 + a.squash * 0.25,
      ).multiplyScalar(m);
      this.envelope.setMatrixAt(h, xi.compose(je, ko, he));
      he.setScalar(m);
      this.basket.setMatrixAt(h, xi.compose(je, ko, he));
      je.y += m * 2.3;
      const y =
        a.burn > 0 ? 0.8 + Math.sin(this.clock * 40 + a.phase) * 0.4 : 0.001;
      he.set(m, y * m, m);
      this.flame.setMatrixAt(h, xi.compose(je, ko, he));
      n[h * 2] = a.palette;
      r[h * 2 + 1] = (a.palette * 7) % 1;
      h++;
    }
    for (const a of this.meshes) {
      a.count = h;
      a.instanceMatrix.needsUpdate = true;
      a.geometry.getAttribute("own").needsUpdate = true;
    }
  }
  dispose() {
    ms.springs.delete("balloon");
    for (const t of this.meshes) {
      t.geometry.dispose();
    }
    this.envelope.material.dispose();
  }
}
function os(l, t, s, e = [0, 0, 0], o = [0, 0, 0]) {
  t.applyMatrix4(
    new ht().compose(
      new b(...e),
      new Q().setFromEuler(new Rs(...o)),
      new b(1, 1, 1),
    ),
  );
  t.computeVertexNormals();
  const i = t.index ? t.toNonIndexed() : t;
  l.position.push(...i.getAttribute("position").array);
  l.normal.push(...i.getAttribute("normal").array);
  for (let n = 0; n < i.getAttribute("position").count; n++) {
    l.part.push(s);
  }
  if (i !== t) {
    i.dispose();
  }
  t.dispose();
}
function sr(l) {
  const t = new es();
  t.setAttribute("position", new q(new Float32Array(l.position), 3));
  t.setAttribute("normal", new q(new Float32Array(l.normal), 3));
  t.setAttribute("part", new q(new Float32Array(l.part), 1));
  return t;
}
const Ue = {
  hull: 0,
  dome: 1,
  lights: 2,
};
function Q0() {
  const l = {
    position: [],
    normal: [],
    part: [],
  };
  const t = [];
  for (let s = 0; s <= 16; s++) {
    const e = s / 16;
    const o = -Math.PI / 2 + e * Math.PI;
    t.push(
      new ye(
        Math.max(0.01, Math.cos(o) ** 0.6 * 0.5),
        Math.sin(o) * 0.09 + (e > 0.5 ? 0.02 : 0),
      ),
    );
  }
  os(l, new Wi(t, 32), Ue.hull);
  os(
    l,
    new ge(0.2, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    Ue.dome,
    [0, 0.08, 0],
  );
  for (let s = 0; s < 10; s++) {
    const e = (s / 10) * Math.PI * 2;
    os(l, new bs(0.035, 1), Ue.lights, [
      Math.cos(e) * 0.44,
      0,
      Math.sin(e) * 0.44,
    ]);
  }
  return sr(l);
}
const is = {
  hide: 0,
  dark: 1,
  pink: 2,
  horn: 3,
};
function J0() {
  const l = {
    position: [],
    normal: [],
    part: [],
  };
  os(l, new ot(0.9, 0.75, 1.7), is.hide, [0, 1, 0]);
  os(l, new ot(0.5, 0.5, 0.6), is.hide, [0, 1.25, 1.05]);
  os(l, new ot(0.42, 0.25, 0.2), is.pink, [0, 1.12, 1.4]);
  for (const t of [-1, 1]) {
    os(
      l,
      new tt(0.03, 0.05, 0.25, 5),
      is.horn,
      [t * 0.2, 1.58, 1],
      [0, 0, t * -0.6],
    );
    os(l, new ot(0.22, 0.08, 0.12), is.dark, [t * 0.33, 1.38, 0.95]);
    for (const s of [-0.6, 0.6]) {
      os(l, new ot(0.18, 0.65, 0.18), is.hide, [t * 0.3, 0.32, s]);
      os(l, new ot(0.19, 0.1, 0.19), is.dark, [t * 0.3, 0.05, s]);
    }
  }
  os(l, new tt(0.025, 0.025, 0.7, 4), is.dark, [0, 0.95, -0.95], [0.3, 0, 0]);
  os(l, new bs(0.16, 1), is.pink, [0, 0.55, 0.25]);
  return sr(l);
}
const le = (l) => {
  const t = Math.min(1, Math.max(0, l));
  return t * t * (3 - t * 2);
};
class tl {
  constructor(t) {
    defineField(this, "group", new Et());
    defineField(this, "onWord", () => {});
    defineField(this, "saucer");
    defineField(this, "beam");
    defineField(this, "cow");
    defineField(this, "clock", T(0));
    defineField(this, "beamOn", T(0));
    defineField(this, "mode", "off");
    defineField(this, "t", 0);
    defineField(this, "nextVisit", 50 + Math.random() * 60);
    defineField(this, "nextAbduction", 150 + Math.random() * 200);
    defineField(this, "trail", []);
    defineField(this, "time", 0);
    defineField(this, "from", new b());
    defineField(this, "away", new b());
    defineField(this, "spot", new b());
    defineField(this, "size", 1);
    defineField(this, "mooed", false);
    {
      const s = new B();
      const e = G("part", "float");
      const o = (y) => H(y - 0.5, e).mul(H(e, y + 0.5));
      const i = gt(ls);
      const n = gt(xt.sub(Dt));
      const r = St(Jt(i, t), 0).mul(0.8).add(0.18);
      const h = ts(St(Jt(Wo(n, i), t), 0), 24).mul(1.4);
      const a = ct;
      const u = kt(a.mul(A(60, 2, 60)))
        .mul(0.06)
        .add(1);
      const d = A(0.62, 0.64, 0.68).mul(u).mul(r).add(h);
      const f = A(0.35, 0.95, 0.75).mul(0.55).add(h);
      const m = we(a.z, a.x).mul(1.6).add(this.clock.mul(9));
      const p = I(
        A(1.4, 0.3, 0.2),
        A(0.3, 1.2, 1.4),
        zt(m).mul(0.5).add(0.5),
      ).mul(
        H(0, zt(m.mul(2)))
          .mul(0.8)
          .add(0.4),
      );
      s.colorNode = I(I(d, f, o(Ue.dome)), p, o(Ue.lights));
      this.saucer = new X(Q0(), s);
    }
    {
      const s = new B({
        transparent: true,
        depthWrite: false,
        side: bt,
        blending: hs,
      });
      const e = rs().y;
      const o = zt(e.mul(28).sub(this.clock.mul(6)))
        .mul(0.25)
        .add(0.75);
      s.colorNode = A(0.45, 1, 0.75)
        .mul(O(0.12).add(e.mul(0.3)))
        .mul(o)
        .mul(this.beamOn);
      const i = new tt(0.18, 1, 1, 24, 1, true);
      i.translate(0, -0.5, 0);
      this.beam = new X(i, s);
    }
    {
      const s = new B();
      const e = G("part", "float");
      const o = (u) => H(u - 0.5, e).mul(H(e, u + 0.5));
      const n = C(0.1, 0.2, kt(ct.mul(2.6).add(4)));
      let r = I(A(0.92, 0.9, 0.86), A(0.06, 0.05, 0.05), n);
      r = I(r, A(0.06, 0.05, 0.05), o(is.dark));
      r = I(r, A(0.85, 0.55, 0.55), o(is.pink));
      r = I(r, A(0.85, 0.82, 0.7), o(is.horn));
      const h = gt(ls);
      const a = qt(h.y.mul(0.6).add(0.5), 0.15, 1)
        .mul(this.beamOn.mul(1.1).add(0.15))
        .add(0.05);
      s.colorNode = r.mul(a).add(A(0.05, 0.12, 0.08).mul(this.beamOn));
      this.cow = new X(J0(), s);
    }
    for (const s of [this.saucer, this.beam, this.cow]) {
      s.frustumCulled = false;
      s.visible = false;
      this.group.add(s);
    }
  }
  visit() {
    this.nextVisit = 0;
  }
  abduct() {
    this.nextAbduction = 0;
  }
  update(t, s, e, o, i, n) {
    this.time += t;
    this.clock.value += t;
    this.t += t;
    if (i) {
      for (
        this.trail.push({
          t: this.time,
          x: s.x,
          y: s.y,
          z: s.z,
        });
        this.trail.length && this.trail[0].t < this.time - 3;

      ) {
        this.trail.shift();
      }
    } else {
      this.trail = [];
    }
    if (this.mode === "off") {
      if (i) {
        this.nextVisit -= t;
        if (this.nextVisit <= 0) {
          this.start("follow", s, e, o);
        }
      } else if (n) {
        this.nextAbduction -= t;
        if (this.nextAbduction <= 0) {
          this.start("abduct", s, e, o);
        }
      }
    }
    if ((this.mode === "follow" || this.mode === "leave") && !i) {
      this.stop();
    }
    if (this.mode === "abduct" && i) {
      this.stop();
    }
    if (this.mode === "follow") {
      this.follow(s, o);
    } else if (this.mode === "leave") {
      this.leave();
    } else if (this.mode === "abduct") {
      this.abducting();
    }
  }
  start(t, s, e, o) {
    this.mode = t;
    this.t = 0;
    this.mooed = false;
    this.size = o;
    this.saucer.visible = true;
    if (t === "follow") {
      this.from.set(s.x - e.z * o * 60, s.y + o * 25, s.z + e.x * o * 60);
    } else {
      const i = s.x + e.x * 70;
      const n = s.z + e.z * 70;
      this.spot.set(i, K(i, n), n);
      this.from.set(i - 120, this.spot.y + 140, n + 40);
    }
  }
  stop() {
    this.mode = "off";
    this.saucer.visible = this.beam.visible = this.cow.visible = false;
    this.beamOn.value = 0;
    this.nextVisit = 60 + Math.random() * 80;
    this.nextAbduction = 200 + Math.random() * 300;
  }
  place(t, s, e = 0) {
    this.saucer.position.copy(t);
    this.saucer.scale.setScalar(s);
    this.saucer.rotation.set(e, this.time * 3, e * 0.5);
  }
  follow(t, s) {
    this.size += (s - this.size) * 0.05;
    const e = this.size * 2.2;
    const o = this.trail.find((r) => r.t >= this.time - 0.9) ?? this.trail[0];
    const i = o ? this.away.set(o.x, o.y, o.z) : this.away.copy(t);
    i.y += e * 0.6 + Math.sin(this.time * 2.3) * e * 0.15;
    const n = this.from.clone().lerp(i, le(this.t / 1.6));
    this.place(n, e, Math.sin(this.time * 1.7) * 0.25);
    if (this.t > 14) {
      this.mode = "leave";
      this.t = 0;
      this.from.copy(n);
      this.away.set(Math.random() - 0.5, 0.6, Math.random() - 0.5).normalize();
      this.onWord(n, "ZOOM!");
    }
  }
  leave() {
    const t = this.size * 2.2;
    const s = this.from
      .clone()
      .addScaledVector(this.away, t * 140 * this.t * this.t);
    this.place(s, t * Math.max(0.01, 1 - this.t / 1.2), 0.4);
    if (this.t > 1.2) {
      this.stop();
    }
  }
  abducting() {
    const t = this.t;
    const s = this.spot.clone();
    s.y += 16;
    const e = 9;
    let o;
    if (t < 3) {
      o = this.from.clone().lerp(s, le(t / 3));
    } else if (t < 12) {
      o = s.clone().add(new b(0, Math.sin(t * 1.3) * 0.3, 0));
    } else {
      o = s.clone().add(new b(-((t - 12) ** 2) * 60, (t - 12) ** 2 * 40, 0));
    }
    this.place(o, e, t < 3 ? (1 - t / 3) * 0.4 : 0);
    const i = le((t - 3) / 0.8) * (1 - le((t - 11) / 0.6));
    this.beamOn.value = i;
    this.beam.visible = i > 0.01;
    this.beam.position.copy(o);
    this.beam.position.y -= 0.3;
    this.beam.scale.set(6, o.y - this.spot.y + 0.5, 6);
    const n = le((t - 4.2) / 6.3);
    this.cow.visible = t > 0 && t < 11;
    if (t > 4.2 && !this.mooed) {
      this.mooed = true;
      this.onWord(this.spot.clone().setY(this.spot.y + 3), "MOO?!");
    }
    this.cow.position.set(this.spot.x, this.spot.y + n * 14.4, this.spot.z);
    this.cow.rotation.set(n * 0.4, 0.6 + n * 2.5, n * 0.3);
    this.cow.scale.setScalar((1 - le((t - 10.3) / 0.6)) * 1.6);
    if (t > 14) {
      this.stop();
    }
  }
  dispose() {
    for (const t of [this.saucer, this.beam, this.cow]) {
      t.geometry.dispose();
      t.material.dispose();
    }
  }
}
const As = {
  every: 1.2,
  more: 3,
  near: 45,
  far: 260,
  side: 0.55,
  width: 2.8,
  life: 0.55,
};
const Ds = 220;
function Ui(l, t, s, e, o) {
  if (s === 0) {
    o.push(t.clone());
    return;
  }
  const i = l.clone().lerp(t, 0.4 + Math.random() * 0.2);
  const n = l.distanceTo(t) * e;
  i.x += (Math.random() - 0.5) * n;
  i.y += (Math.random() - 0.5) * n * 0.4;
  i.z += (Math.random() - 0.5) * n;
  Ui(l, i, s - 1, e, o);
  Ui(i, t, s - 1, e, o);
}
function bi(l, t, s, e) {
  const o = [l.clone()];
  Ui(l, t, s, e, o);
  return o;
}
class sl {
  constructor() {
    defineField(this, "mesh");
    defineField(this, "flash", 0);
    defineField(this, "onStrike", () => {});
    defineField(this, "position", new Float32Array(Ds * 4 * 3));
    defineField(this, "bright", new Float32Array(Ds * 4));
    defineField(this, "pieces", []);
    defineField(this, "age", Infinity);
    defineField(this, "pulses", []);
    defineField(this, "wait", 2 + Math.random() * 3);
    defineField(this, "side", new b());
    defineField(this, "along", new b());
    defineField(this, "toEye", new b());
    const t = new Float32Array(Ds * 4);
    const s = new Uint16Array(Ds * 6);
    for (let u = 0; u < Ds; u++) {
      t.set([-1, 1, -1, 1], u * 4);
      const d = u * 4;
      s.set([d, d + 1, d + 2, d + 1, d + 3, d + 2], u * 6);
    }
    const e = new es();
    const o = new q(this.position, 3);
    const i = new q(this.bright, 1);
    o.setUsage(ss);
    i.setUsage(ss);
    e.setAttribute("position", o);
    e.setAttribute("bright", i);
    e.setAttribute("across", new q(t, 1));
    e.setIndex(new q(s, 1));
    const n = new B({
      transparent: true,
      depthWrite: false,
      side: bt,
    });
    const r = wt(G("across", "float"));
    const h = G("bright", "float");
    const a = O(1).sub(C(0.1, 0.26, r));
    n.colorNode = I(A(0.32, 0.3, 0.95), A(1.1, 1.12, 1.2), a);
    n.opacityNode = a.add(O(1).sub(r).pow(1.6).mul(0.75)).mul(h).min(1);
    this.mesh = new X(e, n);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.mesh.renderOrder = 6;
  }
  strike(t, s) {
    const e = [];
    const o = t
      .clone()
      .add(new b((Math.random() - 0.5) * 30, 0, (Math.random() - 0.5) * 30));
    o.y = s + 3;
    const i = bi(o, t, 5, 0.32);
    const n = As.width;
    for (let a = 1; a < i.length; a++) {
      e.push({
        a: i[a - 1],
        b: i[a],
        width: n,
        branch: false,
      });
    }
    const r = 3 + Math.floor(Math.random() * 4);
    for (let a = 0; a < r; a++) {
      const u = i[1 + Math.floor(Math.random() * i.length * 0.7)];
      const d = u.y - t.y;
      const f = u
        .clone()
        .add(
          new b(
            (Math.random() - 0.5) * d * 0.9,
            -d * (0.25 + Math.random() * 0.45),
            (Math.random() - 0.5) * d * 0.9,
          ),
        );
      const m = bi(u, f, 3, 0.4);
      for (let p = 1; p < m.length; p++) {
        e.push({
          a: m[p - 1],
          b: m[p],
          width: n * 0.55,
          branch: true,
        });
      }
      if (Math.random() < 0.4) {
        const p = m[Math.floor(m.length / 2)];
        const y = p
          .clone()
          .add(
            new b(
              (Math.random() - 0.5) * d * 0.4,
              -d * 0.2,
              (Math.random() - 0.5) * d * 0.4,
            ),
          );
        const x = bi(p, y, 2, 0.45);
        for (let w = 1; w < x.length; w++) {
          e.push({
            a: x[w - 1],
            b: x[w],
            width: n * 0.35,
            branch: true,
          });
        }
      }
    }
    this.pieces = e.slice(0, Ds);
    this.age = 0;
    this.pulses = [0];
    const h = Math.floor(Math.random() * 3);
    for (let a = 0; a < h; a++) {
      this.pulses.push(0.09 + a * 0.11 + Math.random() * 0.06);
    }
  }
  update(t, s, e, o, i, n) {
    if (e) {
      this.wait -= t;
      if (this.wait <= 0) {
        this.wait = As.every + Math.random() * As.more;
        const m = s.position;
        const p = As.near + Math.random() * (As.far - As.near);
        const y = (Math.random() * 2 - 1) * As.side * p;
        const x = m.x + o.x * p + o.z * y;
        const w = m.z + o.z * p - o.x * y;
        const g = new b(x, n(x, w), w);
        if (g.y < i - 6) {
          this.strike(g, i);
          this.onStrike(g, Math.hypot(x - m.x, w - m.z));
        }
      }
    } else {
      this.wait = Math.max(this.wait, 1.5);
    }
    if (this.age > As.life) {
      this.mesh.visible = false;
      this.flash = 0;
      return;
    }
    this.age += t;
    let r = 0;
    for (const m of this.pulses) {
      const p = this.age - m;
      if (p >= 0) {
        r = Math.max(r, Math.exp(-p / 0.05));
      }
    }
    const h =
      Math.max(0, 1 - this.age / As.life) * 0.35 * (this.age > 0 ? 1 : 0);
    const a = Math.max(r, h);
    const u = Math.exp(-this.age / 0.07);
    this.flash = r;
    this.mesh.visible = true;
    const d = s.position;
    const f = this.pieces.length;
    for (let m = 0; m < Ds; m++) {
      const p = m * 12;
      if (m >= f) {
        this.bright.fill(0, m * 4, m * 4 + 4);
        this.position.fill(0, p, p + 12);
        continue;
      }
      const y = this.pieces[m];
      this.along.copy(y.b).sub(y.a);
      const x = this.along.length();
      this.along.divideScalar(x || 1);
      this.toEye.copy(d).sub(y.a);
      this.side
        .copy(this.toEye)
        .cross(this.along)
        .normalize()
        .multiplyScalar(y.width / 2);
      const w = this.along.x * y.width * 0.25;
      const g = this.along.y * y.width * 0.25;
      const M = this.along.z * y.width * 0.25;
      const z = y.a.x - w;
      const k = y.a.y - g;
      const j = y.a.z - M;
      const E = y.b.x + w;
      const S = y.b.y + g;
      const L = y.b.z + M;
      const N = this.side;
      this.position.set(
        [
          z - N.x,
          k - N.y,
          j - N.z,
          z + N.x,
          k + N.y,
          j + N.z,
          E - N.x,
          S - N.y,
          L - N.z,
          E + N.x,
          S + N.y,
          L + N.z,
        ],
        p,
      );
      const F = y.branch ? r * u : a;
      this.bright.fill(F, m * 4, m * 4 + 4);
    }
    this.mesh.geometry.getAttribute("position").needsUpdate = true;
    this.mesh.geometry.getAttribute("bright").needsUpdate = true;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
const el = be();
const ol = 420;
const ma = 7300;
const fa = 80;
function pa(l, t, s) {
  const e = new Float32Array((t + 1) * s * 3);
  for (let r = 0; r <= t; r++) {
    const h = l > 0 ? l * (ma / l) ** (r / t) : ma * (r / t) ** 1.6;
    for (let a = 0; a < s; a++) {
      const u = (a / s) * Math.PI * 2;
      e.set([Math.cos(u) * h, 0, Math.sin(u) * h], (r * s + a) * 3);
    }
  }
  const o = new Uint32Array(t * s * 6);
  let i = 0;
  for (let r = 0; r < t; r++) {
    for (let h = 0; h < s; h++) {
      const a = r * s + h;
      const u = r * s + ((h + 1) % s);
      o.set([a, u, a + s, u, u + s, a + s], i);
      i += 6;
    }
  }
  const n = new es();
  n.setAttribute("position", new q(e, 3));
  n.setIndex(new q(o, 1));
  return n;
}
class il {
  constructor({ meadow: t, amount: s, limb: e, stars: o = 2600, radius: i }) {
    defineField(this, "group", new Et());
    defineField(this, "amount");
    defineField(this, "limb");
    defineField(this, "moonAt", new b(0.35, -0.3, 0.9).normalize());
    defineField(this, "meadow");
    defineField(this, "land");
    defineField(this, "weather");
    defineField(this, "stars");
    defineField(this, "halo");
    defineField(this, "moon");
    defineField(this, "air");
    defineField(this, "radius");
    defineField(this, "showMoon", true);
    defineField(this, "showStars", true);
    defineField(this, "starShow", T(1));
    defineField(this, "airShows", T(0));
    defineField(this, "far", T(1500));
    defineField(this, "look", {
      sea: T(new b(0.04, 0.27, 0.33)),
      deep: T(new b(0.008, 0.04, 0.15)),
      woods: T(new b(0.04, 0.15, 0.045)),
      dry: T(new b(0.5, 0.36, 0.17)),
      snow: T(new b(0.92, 0.94, 0.97)),
      wetter: T(0),
      seaGlow: T(0),
      weather: T(new b(0.93, 0.94, 0.96)),
      cover: T(1),
    });
    defineField(this, "right", T(new b(1, 0, 0)));
    defineField(this, "up", T(new b(0, 1, 0)));
    defineField(this, "clock", T(0));
    this.meadow = t;
    this.radius = i;
    this.amount = s;
    this.limb = e;
    const { centre: n, curve: r, sun: h } = t;
    const a = (f) =>
      gt(A(f.x.sub(n.x).mul(r), f.y.mul(r).add(1), f.z.sub(n.y).mul(r)));
    const u = (f) =>
      St(
        C(
          qt(t.rim, 470, 1080).add(30),
          qt(t.rim, 470, 1080).add(630),
          f.sub(n).length(),
        ),
        C(0.15, 0.7, t.flatten),
      );
    const d = (f, m) => {
      const p = this.look;
      const y = A(f.x, 0, f.y);
      const x = u(f);
      const w = Ht(y.mul(0.0009), 4, 2, 0.5);
      const g = C(0.05, 0.5, kt(y.mul(0.0043)));
      const M = C(0.15, 0.7, kt(y.mul(0.0015).add(31)));
      const z = C(0.5, 0.72, w);
      let k = I(m, m.mul(m).mul(1.9), x.mul(0.6));
      k = I(k, p.woods, g.mul(x).mul(0.8));
      k = I(k, p.dry, M.mul(x).mul(0.7));
      k = I(k, p.snow, z.mul(x));
      return k;
    };
    t.tint = d;
    {
      const f = new B();
      const m = ct.xz;
      const p = kr(zr(Ar(St(m.length().mul(0.03), 1))));
      const y = Qs(m.add(n).div(p).add(0.5)).mul(p);
      const x = t.drawn(y);
      const g = O(1)
        .sub(C(t.rim, t.rim.add(80), m.length()))
        .mul(m.length().mul(0.005).add(1.5));
      f.positionNode = t.bend(A(y.x, x.sub(g), y.y));
      const M = Fe(y);
      const z = Fe(x);
      const k = M.sub(n).length();
      const j = t.sunk(M);
      const E = A(M.x, 0, M.y);
      const S = qt(t.rim, 470, 1080);
      const L = Ht(E.mul(0.0009), 4, 2, 0.5);
      const N = O(1).sub(C(S.add(90), S.add(730), k));
      const F = this.look;
      const $ = L.sub(0.12).sub(F.wetter).add(N.mul(1.5));
      const P = C(-0.015, 0.03, $);
      const V = O(1).sub(C(-0.4, 0, $));
      const _ = I(F.sea, F.deep, V);
      const D = C(S.add(30), S.add(630), k);
      const ut = de(M);
      const nt = 0.4;
      const Lt = gt(
        A(
          de(M.sub(Rt(nt, 0))).sub(de(M.add(Rt(nt, 0)))),
          nt * 2,
          de(M.sub(Rt(0, nt))).sub(de(M.add(Rt(0, nt)))),
        ),
      );
      const Mt = St(St(D, j), O(1).sub(P));
      const st = d(M, t.turf(M, ut.mul(j.oneMinus()), Ra(M).length()));
      const Ft = a(xt);
      const Bt = gt(xt.sub(Dt));
      const Pt = ts(qt(Jt(Ft, gt(h.sub(Bt))), 0, 1), 90).mul(O(1).sub(P));
      f.colorNode = t
        .lit(
          I(_, st, P).add(Pt.mul(2.5).mul(O(1).sub(F.seaGlow.min(1)))),
          gt(I(Lt, A(0, 1, 0), Mt)),
          A(M.x, I(z, 10, this.amount), M.y),
          D.oneMinus().mul(0.5),
          false,
          xt,
        )
        .add(_.mul(O(1).sub(P)).mul(F.seaGlow));
      f.opacityNode = H(t.rim.sub(48), k);
      f.alphaTest = 0.5;
      this.land = new X(pa(ol, 120, 256), f);
      this.land.frustumCulled = false;
    }
    {
      const f = new B({
        transparent: true,
        depthWrite: false,
        side: bt,
      });
      const m = ct.xz.add(n);
      f.positionNode = t.bend(A(m.x, fa, m.y));
      const p = Fe(m);
      const y = p.sub(n).length();
      const x = A(p.x.add(this.clock.mul(3)), 0, p.y).mul(0.0011);
      const w = x.add(
        A(kt(x.mul(0.6).add(11)), 0, kt(x.mul(0.6).add(47))).mul(0.9),
      );
      const g = Ht(w, 5, 2.1, 0.55);
      f.colorNode = t.lit(
        this.look.weather,
        A(0, 1, 0),
        A(p.x, fa, p.y),
        0.2,
        false,
        xt,
      );
      f.opacityNode = C(0.16, 0.5, g)
        .mul(this.look.cover)
        .mul(I(0.55, 1, C(300, 1000, y)))
        .mul(this.amount);
      this.weather = new X(pa(0, 64, 144), f);
      this.weather.frustumCulled = false;
      this.weather.renderOrder = 5;
    }
    {
      const f = new Float32Array(o * 4);
      const m = new Float32Array(o * 3);
      let p = 7;
      const y = () => {
        p = (p * 1664525 + 1013904223) >>> 0;
        return p / 4294967296;
      };
      const x = new b(0.35, 0.8, 0.5).normalize();
      const w = new b();
      for (let E = 0; E < o; E++) {
        do {
          w.set(y() * 2 - 1, y() * 2 - 1, y() * 2 - 1);
        } while (w.lengthSq() > 1 || w.lengthSq() < 0.01);
        w.normalize();
        if (E % 2) {
          w.addScaledVector(x, -w.dot(x) * (0.7 + y() * 0.28));
          w.normalize();
        }
        const S = y() ** 5;
        f.set([w.x, w.y, w.z, 0.0011 + S * 0.0028], E * 4);
        const L = y();
        const N = 0.5 + S * 3.2;
        m.set(
          [
            N * (0.8 + L * 0.3),
            N * (0.85 + Math.abs(L - 0.5) * 0.1),
            N * (1.1 - L * 0.35),
          ],
          E * 3,
        );
      }
      const g = new Vt(2, 2);
      g.setAttribute("star", new Ot(f, 4));
      g.setAttribute("tone", new Ot(m, 3));
      const M = new B({
        transparent: true,
        depthWrite: false,
        blending: hs,
      });
      const z = G("star", "vec4");
      const k = ct.xy;
      M.positionNode = Dt.add(z.xyz.mul(this.far)).add(
        this.right.mul(k.x).add(this.up.mul(k.y)).mul(z.w.mul(this.far)),
      );
      const j = O(1).sub(C(0.25, 1, rs().sub(0.5).length().mul(2)));
      M.colorNode = G("tone", "vec3")
        .mul(j)
        .mul(this.amount)
        .mul(this.starShow);
      this.stars = new pt(g, M, o);
      this.stars.frustumCulled = false;
      this.stars.renderOrder = 1;
    }
    {
      const f = new B({
        transparent: true,
        depthWrite: false,
        side: Sr,
        blending: hs,
      });
      f.positionNode = Dt.add(ct.mul(this.far.mul(1.04)));
      const m = gt(xt.sub(Dt));
      const p = O(1).div(St(r, 0.000001));
      const y = A(n.x, p.negate(), n.y);
      const x = y.sub(Dt);
      const w = x.length();
      const g = Jt(x, m);
      const M = Ea(St(w.mul(w).sub(g.mul(g)), 0));
      const z = St(I(w, M, H(0, g)).sub(p), 0);
      const k = it(z.div(-26)).add(it(z.div(-120)).mul(0.22));
      const j = gt(Dt.add(m.mul(St(g, 0))).sub(y));
      const E = C(-0.3, 0.35, Jt(j, h));
      f.colorNode = this.limb
        .mul(k)
        .mul(E.mul(0.94).add(0.06))
        .mul(this.amount);
      this.halo = new X(new ge(1, 48, 32), f);
      this.halo.frustumCulled = false;
      this.halo.renderOrder = 2;
    }
    {
      const f = new B({
        transparent: true,
        depthWrite: false,
      });
      const m = ct;
      const p = O(1).sub(C(0.05, 0.3, Fa(m.mul(3.3))));
      const y = C(0, 0.5, Ht(m.mul(1.4), 3, 2, 0.5));
      const x = O(0.62)
        .sub(y.mul(0.22))
        .sub(p.mul(0.16))
        .add(kt(m.mul(14)).mul(0.04));
      const w = C(-0.04, 0.25, Jt(ls, h));
      f.colorNode = A(1, 0.98, 0.93).mul(x).mul(w.mul(1.5).add(0.025));
      f.opacityNode = this.amount;
      this.moon = new X(new ge(1, 40, 28), f);
      this.moon.frustumCulled = false;
      this.moon.renderOrder = 3;
    }
    this.air = new Fr(
      {
        colour: [0.16, 0.4, 1],
        height: 0.07,
        strength: 1.1,
      },
      i,
      0,
    );
    this.air.fade.value = 0;
    this.group.add(
      this.land,
      this.weather,
      this.stars,
      this.halo,
      this.moon,
      this.air.group,
    );
    this.group.visible = false;
  }
  update(t, s, e) {
    this.clock.value += t;
    const o = this.amount.value > 0.002;
    this.land.visible = this.meadow.curve.value > 0;
    this.weather.visible = this.halo.visible = o;
    this.stars.visible = o && this.showStars;
    this.moon.visible = o && this.showMoon;
    this.group.visible = this.land.visible;
    if (!this.group.visible) {
      return;
    }
    const i = e * 0.8;
    this.far.value = i;
    const n = s.matrixWorld.elements;
    this.right.value.set(n[0], n[1], n[2]);
    this.up.value.set(n[4], n[5], n[6]);
    this.moon.position.copy(s.position).addScaledVector(this.moonAt, i * 0.9);
    this.moon.scale.setScalar(i * 0.9 * 0.062);
    const r = this.meadow.centre.value;
    this.air.group.position.set(r.x, -this.radius, r.y);
    const h =
      s.position.distanceTo(this.air.group.position) > this.radius * 1.075;
    this.air.fade.value = this.airShows.value * this.amount.value;
    this.air.group.visible = !el && h && this.air.fade.value > 0.01;
    this.air.update(s.position);
  }
  dispose() {
    for (const t of this.air.owned) {
      t.dispose();
    }
    for (const t of [
      this.land,
      this.weather,
      this.stars,
      this.halo,
      this.moon,
    ]) {
      t.geometry.dispose();
      t.material.dispose();
    }
  }
}
const IS_MOBILE = be();
const nl = IS_MOBILE ? 1 : 1.5;
const To = 60;
const Mi = 30;
const al = 54;
const vi = 30;
const zo = 1.45;
const rl = 0.1;
const ki = 0.45;
const PREFERS_REDUCED_MOTION =
  typeof matchMedia !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;
const ws = 2400;
const ya = ws / 1.4;
const zi = 3000;
const Ai = 3000;
const wa = 140;
const hl = 560;
const ga = 260;
const ll = 780;
const xa = 110;
const cl = 260;
const Si = 1800;
const ul = 8000;
const Ni = 40;
const dl = 4.2;
const ba = 70;
const _o = null;
const Oo = null;
const Ma = 15;
const er =
  typeof location !== "undefined" &&
  /[?&]auto(?![\w=])/.test(location.search + location.hash);
const va =
  er ||
  (!PREFERS_REDUCED_MOTION &&
    !_o &&
    !Oo &&
    (typeof location === "undefined" ||
      !/[?&]debug\b/.test(location.search + location.hash)));
const smoothstep01 = (l) => U.smoothstep(l, 0, 1);
const scaledColor = (l, t = 1) => new R(l).multiplyScalar(t);
const sphericalDirection = (l, t) =>
  new b(Math.cos(l) * Math.sin(t), Math.sin(l), Math.cos(l) * Math.cos(t));
const ka = 3;
const ml = 5;
const fl = [
  "cosmonaut",
  "rover",
  "lander",
  "scarecrow",
  "pump",
  "balloon",
  "ufo",
  "cow",
];
const TIME_PRESETS = [
  {
    name: "Dawn",
    mist: 0.85,
    light: {
      sun: sphericalDirection(0.2, 0.75),
      sunColour: scaledColor("#ff9a78", 3.2),
      zenith: scaledColor("#2c4aa8"),
      horizon: scaledColor("#f4b79c"),
      under: scaledColor("#a79a9c"),
      skyLight: scaledColor("#8f9be0", 1.15),
      bounce: scaledColor("#a890a0", 0.6),
    },
  },
  {
    name: "Day",
    light: {
      sun: sphericalDirection(0.6, 0.55),
      sunColour: scaledColor("#fff0d8", 2.6),
      zenith: scaledColor("#2a6cd0"),
      horizon: scaledColor("#b6d4ee"),
      under: scaledColor("#8fb3a6"),
      skyLight: scaledColor("#a9c4ea", 1),
      bounce: scaledColor("#9fb08a", 0.7),
    },
  },
  {
    name: "Dusk",
    mist: 0.12,
    light: {
      sun: sphericalDirection(0.14, -0.6),
      sunColour: scaledColor("#ff7436", 3.4),
      zenith: scaledColor("#27286b"),
      horizon: scaledColor("#e88a58"),
      under: scaledColor("#8a6a78"),
      skyLight: scaledColor("#a088c8", 1.1),
      bounce: scaledColor("#a8627c", 0.55),
    },
  },
  {
    name: "Night",
    stars: 1,
    mist: 0.4,
    light: {
      sun: sphericalDirection(0.7, 2.4),
      sunColour: scaledColor("#b9c8ff", 1.5),
      zenith: scaledColor("#060a22"),
      horizon: scaledColor("#1d2a55"),
      under: scaledColor("#121a38"),
      skyLight: scaledColor("#3f50a0", 0.75),
      bounce: scaledColor("#1c2550", 0.45),
    },
  },
];
const Ls = (() => {
  var t;
  const l =
    typeof location === "undefined"
      ? NaN
      : Number(
          new URLSearchParams(location.search).get("time") ??
            ((t = /[?&]time=(\d)/.exec(location.hash)) == null
              ? undefined
              : t[1]) ??
            NaN,
        );
  if (l >= 0 && l < TIME_PRESETS.length) {
    return Math.floor(l);
  } else {
    return 0;
  }
})();
const Ii = ["sunColour", "zenith", "horizon", "under", "skyLight", "bounce"];
const Ee = (l) => ({
  sun: l.sun.clone(),
  sunColour: l.sunColour.clone(),
  zenith: l.zenith.clone(),
  horizon: l.horizon.clone(),
  under: l.under.clone(),
  skyLight: l.skyLight.clone(),
  bounce: l.bounce.clone(),
});
const za = ["#2f6b24", "#4d8a2a", "#6d9a2c", "#8a8f2a"].map((l) => new R(l));
const pl = ["#f2efe0", "#ffbd10", "#f24d80", "#6b57f2"].map((l) => new R(l));
const yl = ["#3c8128", "#6d9a33", "#9fb646"].map((l) => new R(l));
const Aa = new R("#f4f1e6");
const wl = new R("#17140f");
const Ti = [new R(1, 0.75, 0.3), new R(1, 0.4, 0.08)];
const So = (l) => l[Math.floor(Math.random() * l.length)];
function gl() {
  const l = [];
  const t = [];
  const s = (o, i, n) => {
    for (let r = 0; r < 10; r++) {
      const h = (a) => {
        const u = (a / 10) * Math.PI * 2 + Math.PI / 2;
        const d = (a % 2 ? 0.46 : 1) * o;
        return [Math.cos(u) * d, Math.sin(u) * d, i];
      };
      l.push(0, 0, i, ...h(r), ...h(r + 1));
      for (let a = 0; a < 3; a++) {
        t.push(n.r, n.g, n.b);
      }
    }
  };
  s(1.32, -0.03, new R("#15131b"));
  s(1, 0, new R("#ffd84a").multiplyScalar(1.15));
  const e = new es();
  e.setAttribute("position", new q(new Float32Array(l), 3));
  e.setAttribute("color", new q(new Float32Array(t), 3));
  return e;
}
const Sa = 3;
class xl {
  constructor(t, s) {
    defineField(this, "stage");
    defineField(this, "cb");
    defineField(this, "sea");
    defineField(this, "meadow");
    defineField(this, "space");
    defineField(this, "out", T(0));
    defineField(this, "limb", T(new b(0.5, 0.7, 1)));
    defineField(this, "seen", Ee(TIME_PRESETS[Ls].light));
    defineField(this, "outBefore", -1);
    defineField(this, "glare", 0.5);
    defineField(this, "round", 0);
    defineField(this, "above", 0.6);
    defineField(this, "adrift", 0);
    defineField(this, "roll2", 0);
    defineField(this, "system", null);
    defineField(this, "where", "home");
    defineField(this, "zoom", new Ph());
    defineField(this, "rise", 0);
    defineField(this, "swung", 0);
    defineField(this, "other", null);
    defineField(this, "zoomBody", "");
    defineField(this, "galaxyId", "home");
    defineField(this, "clusterView", new Rh(Ai));
    defineField(this, "galaxy", null);
    defineField(this, "star", "home");
    defineField(this, "ground", {
      star: "home",
      body: "verdance",
      trip: 0,
    });
    defineField(this, "biome", LAND_PRESETS.verdance);
    defineField(this, "tinted", Ee(TIME_PRESETS[0].light));
    defineField(this, "galaxyView", new zh(zi));
    defineField(this, "toldGalaxy", false);
    defineField(this, "devGalaxy", _o === "galaxy");
    defineField(this, "trips", 0);
    defineField(this, "joined", false);
    defineField(this, "visited", false);
    defineField(this, "slung", 0);
    defineField(this, "pinned", false);
    defineField(this, "bendAt", new b());
    defineField(this, "plane", {
      across: new b(1, 0, 0),
      up: new b(0, 1, 0),
      normal: new b(0, 0, 1),
      lx: 0,
      ly: 1,
    });
    defineField(this, "wide", {
      at: new b(),
      look: new b(),
      set: false,
    });
    defineField(this, "dive", 0);
    defineField(this, "growth", 1);
    defineField(this, "devSpace", _o);
    defineField(this, "trace", []);
    defineField(this, "turnedTo", 0);
    defineField(this, "flapped", 10);
    defineField(this, "moons");
    defineField(this, "streak");
    defineField(this, "bird", new Ka());
    defineField(this, "flock");
    defineField(this, "flight", new oh());
    defineField(this, "sunLight");
    defineField(this, "skyLight");
    defineField(this, "light", Ee(TIME_PRESETS[Ls].light));
    defineField(this, "from", Ee(TIME_PRESETS[Ls].light));
    defineField(this, "to", TIME_PRESETS[Ls].light);
    defineField(this, "turning", 1);
    defineField(this, "time", Ls);
    defineField(this, "starsFrom", 0);
    defineField(this, "mistFrom", 0);
    defineField(this, "feathers", []);
    defineField(this, "nextFeather", 0);
    defineField(this, "owned", []);
    defineField(this, "removers", []);
    defineField(this, "stop");
    defineField(this, "held", false);
    defineField(this, "steer", 0);
    defineField(this, "keys", new Set());
    defineField(this, "turningBy", 0);
    defineField(this, "touched", false);
    defineField(this, "auto", null);
    defineField(this, "idle", -1);
    defineField(this, "clock", 0);
    defineField(this, "phase", 0);
    defineField(this, "beat", 1);
    defineField(this, "tuck", 0);
    defineField(this, "fan", 0.4);
    defineField(this, "intro", 0);
    defineField(this, "pitch", 0);
    defineField(this, "roll", 0);
    defineField(this, "spin", 0);
    defineField(this, "yawBefore", 0);
    defineField(this, "eyeY", 0);
    defineField(this, "fov", To);
    defineField(this, "shaken", 10);
    defineField(this, "stun", 0);
    defineField(this, "jolt", 0);
    defineField(this, "over", 1);
    defineField(this, "twirl", 0);
    defineField(this, "twirlWay", 1);
    defineField(this, "squash", 0);
    defineField(this, "squashV", 0);
    defineField(this, "askew", 0);
    defineField(this, "dizzy", 0);
    defineField(this, "vyBefore", 0);
    defineField(this, "stars", []);
    defineField(this, "swoops", 0);
    defineField(this, "best", 0);
    defineField(this, "factsIn", 0);
    defineField(this, "events", []);
    defineField(this, "at", new b());
    defineField(this, "tmp", new b());
    defineField(this, "tmp2", new b());
    defineField(this, "thermals", new LandMass(IS_MOBILE ? 110 : 240));
    defineField(this, "fireflies", new DistantHills(IS_MOBILE ? 300 : 700));
    defineField(this, "kites");
    defineField(this, "starlings");
    defineField(this, "orbiters");
    defineField(this, "herd");
    defineField(this, "steads", null);
    defineField(this, "reactions", new Map());
    defineField(this, "cosmonauts");
    defineField(this, "moonThings");
    defineField(this, "balloons");
    defineField(this, "ufo");
    defineField(this, "balloonsAlways", false);
    defineField(this, "flecks");
    defineField(this, "vapour");
    defineField(this, "flame");
    defineField(this, "fire", new Gh());
    defineField(this, "lightning", new sl());
    defineField(this, "flashEl", null);
    defineField(this, "heat", 0);
    defineField(this, "wakeDue", 0);
    defineField(this, "sparkDue", 0);
    defineField(this, "baaIn", 0);
    defineField(this, "flourish", 1);
    defineField(this, "pin", null);
    defineField(this, "spot", (t, s, e) => this.spotIn(this.unit, t, s, e));
    defineField(this, "told", false);
    defineField(this, "calm", {
      x: 0,
      y: 0,
      size: 16,
      vx: 0,
      vy: 0,
      vs: 0,
    });
    defineField(this, "focusOn", "");
    defineField(this, "aheadOn", "");
    defineField(this, "aheadFor", 0);
    defineField(this, "toldCluster", false);
    defineField(this, "dropping", false);
    defineField(this, "dev", {
      world: (t, s = "home") => {
        this.ground = {
          star: s,
          body: t,
          trip: this.trips,
        };
        this.biome = landPreset(t, s);
        this.applyWorld();
        this.toValley();
      },
      time: (t) => this.setTime(t),
      space: () => {
        if (!this.system) {
          this.toValley();
          this.devSpace = "sling";
        }
      },
      galaxy: () => {
        if (this.where !== "galaxy") {
          if (this.system) {
            this.toGalaxy();
          } else {
            this.devGalaxy = true;
            this.dev.space();
          }
        }
      },
      cluster: () => {
        if (this.where !== "cluster") {
          if (this.where !== "galaxy") {
            this.dev.galaxy();
            this.devThen = () => this.dev.cluster();
            return;
          }
          this.toCluster();
        }
      },
      galaxyIn: (t) => {
        if (this.where !== "cluster") {
          this.dev.cluster();
          this.devThen = () => this.dev.galaxyIn(t);
          return;
        }
        const s = this.system;
        const e = s.bodies.filter((i) => Ns.has(i.id) && i.id !== "home");
        const o =
          s.bodies.find((i) => i.id === t) ??
          e[Math.floor(Math.random() * e.length)];
        this.intoGalaxy(o);
      },
      galaxyOf: (t) => {
        if (!Ns.size) {
          Pi();
        }
        const s = [...Ns].filter(([o, i]) => o !== "home" && i.type === t);
        const e = s[Math.floor(Math.random() * s.length)];
        this.dev.galaxyIn(e == null ? undefined : e[0]);
      },
      star: () => {
        if (this.where !== "galaxy") {
          this.dev.galaxy();
          this.devThen = () => this.dev.star();
          return;
        }
        const s = this.system.bodies.filter((o) => o.kind === "star");
        const e = s[Math.floor(Math.random() * s.length)];
        this.intoStar(e);
      },
      dive: (t) => {
        const s = this.system;
        const e = this.where === "galaxy" || this.where === "cluster";
        const o = s && !e ? s.bodies.find((a) => a.id === t) : null;
        if (!o || !s) {
          const a = Fi().some((u) => u.id === t);
          if (!s) {
            this.dev.space();
          } else if (this.where === "cluster") {
            this.dev.galaxyIn("home");
          } else if (this.where !== "galaxy") {
            this.toGalaxy();
          } else {
            const u = (f) =>
              this.galaxyId === "home" ? f.id : `${this.galaxyId}/${f.id}`;
            const d = a
              ? s.bodies.find((f) => f.kind === "home")
              : s.bodies.find(
                  (f) => f.kind === "star" && qa(u(f)).some((m) => m.id === t),
                );
            if (!d) {
              return;
            }
            this.intoStar(d);
          }
          this.devThen = () => this.dev.dive(t);
          return;
        }
        if (o.kind === "home") {
          s.put(o.x + o.r * 2.4, o.y, -9, 0);
          return;
        }
        const i = s.x - o.x;
        const n = s.y - o.y;
        const r = Math.hypot(i, n) || 1;
        const h = o.r * 3;
        s.put(
          o.x + (i / r) * h,
          o.y + (n / r) * h,
          (-i / r) * 9 + o.vx,
          (-n / r) * 9 + o.vy,
        );
      },
      show: (t) => {
        var a;
        const e = ["cosmonaut", "rover", "lander"].includes(t)
          ? "pale"
          : "verdance";
        const o = TIME_PRESETS.findIndex((u) => u.name === "Night");
        const i = TIME_PRESETS.findIndex((u) => u.name === "Day");
        if (t === "ufo") {
          if (this.system) {
            this.ufo.visit();
          } else {
            this.dev.space();
            this.devThen = () => this.ufo.visit();
          }
          return;
        }
        if (this.system || this.ground.body !== e) {
          this.dev.world(e);
        }
        const n = this.flight;
        const r = (u) => ({
          x: n.x + Math.sin(n.yaw) * u,
          z: n.z + Math.cos(n.yaw) * u,
        });
        if (t === "cow") {
          this.setTime(o);
          this.ufo.abduct();
          return;
        }
        if (t === "balloon") {
          if (!["Dawn", "Day"].includes(TIME_PRESETS[this.time].name)) {
            this.setTime(i);
          }
          this.balloonsAlways = true;
          const u = r(70);
          this.balloons.standBy(u.x, u.z, this.stage.camera.position);
          return;
        }
        if (t === "scarecrow" || t === "pump") {
          const u = (a = this.steads) == null ? undefined : a.nearest(t, n);
          if (u) {
            n.x = u.x - Math.sin(n.yaw) * 45;
            n.z = u.z - Math.cos(n.yaw) * 45;
            n.y = K(n.x, n.z) + 10;
          }
          return;
        }
        const h = r(75);
        if (t === "cosmonaut") {
          this.cosmonauts.standBy(h.x, h.z, false);
        } else {
          this.moonThings.standBy(t, h.x, h.z);
        }
      },
      now: () => ({
        where: this.system ? this.where : "valley",
        galaxy: me.get(this.galaxyId) ?? this.galaxyId,
        star: this.star,
        ground: {
          ...this.ground,
        },
        world: this.biome.name,
        time: TIME_PRESETS[this.time].name,
      }),
    });
    defineField(this, "devThen", null);
    this.stage = t;
    this.cb = s;
    const { scene: e, camera: o, canvas: i } = t;
    e.background = new R("#000000");
    o.near = 0.1;
    o.far = Si;
    o.updateProjectionMatrix();
    this.sea = new Er({
      base: Mi,
      top: al,
      steps: IS_MOBILE ? 40 : 64,
      reach: 720,
      grow: 0.05,
      sunSteps: IS_MOBILE ? 2 : 3,
      detail: !IS_MOBILE,
      deck: 0,
      scale: 2.2,
    });
    this.sea.cover.value = 0.5;
    this.sea.glare.value = 0.5;
    this.sea.onReady = () => {
      this.idle = 0;
      s.onReady();
    };
    this.meadow = new Nr({
      blades: IS_MOBILE ? 110000 : 420000,
      patch: IS_MOBILE ? 64 : 96,
      trees: IS_MOBILE ? 500 : 1500,
      reach: 1240,
      grid: IS_MOBILE ? 220 : 360,
      haze: (h) => I(this.sea.hazeAt(h), this.limb, this.out),
      shade: (h) => this.sea.shadowAt(h),
    });
    this.meadow.airTop.value = 130;
    this.space = new il({
      meadow: this.meadow,
      amount: this.out,
      limb: this.limb,
      stars: IS_MOBILE ? 1200 : 2600,
      radius: ws,
    });
    e.add(
      this.sea.sky,
      this.meadow.land,
      this.meadow.grass,
      this.meadow.trees,
      this.space.group,
      this.sea.clouds,
    );
    this.sunLight = new Ir("#ffffff", 1.5);
    this.skyLight = new Tr("#ffffff", "#ffffff", 2.4);
    e.add(this.sunLight, this.sunLight.target, this.skyLight);
    this.sea.stars.value = TIME_PRESETS[Ls].stars ?? 0;
    this.meadow.mist.value = TIME_PRESETS[Ls].mist ?? 0;
    if (Oo) {
      this.ground.body = Oo;
      this.biome = LAND_PRESETS[Oo];
    }
    this.applyWorld();
    this.bird.group.scale.setScalar(zo);
    e.add(this.bird.group);
    this.kites = new Ga(18, this.meadow.lit);
    this.starlings = new lh(IS_MOBILE ? 300 : 1100, this.meadow.lit);
    this.orbiters = new x0(this.meadow.lit);
    this.moons = new gh(ya);
    this.streak = new oi({
      life: 1.5,
      points: 96,
      width: [1.1, 0.1],
      head: new R(0.95, 1, 1.1),
      tail: new R(0.4, 0.55, 0.95),
      opacity: 0.4,
    });
    e.add(
      this.moons.group,
      this.galaxyView.group,
      this.clusterView.group,
      this.streak.mesh,
    );
    this.bird.group.add(this.orbiters.helmet);
    e.add(this.kites.mesh, this.starlings.birds.mesh, this.orbiters.group);
    this.herd = new p0(this.meadow.lit);
    this.herd.onStart = (h) => this.baa(h);
    this.cosmonauts = new G0(this.meadow);
    this.cosmonauts.onWave = (h, a) => this.hail(h, a);
    e.add(...this.cosmonauts.meshes, this.cosmonauts.prints.mesh);
    this.moonThings = new H0(this.meadow);
    this.moonThings.onBeep = (h) => {
      this.tmp2.copy(h).project(this.stage.camera);
      if (!(Math.abs(this.tmp2.x) > 0.85) && !(this.tmp2.z > 1)) {
        this.cb.onWord(this.onScreen(h, "BEEP!", "say"));
      }
    };
    this.reactions.set("rover", (h) => this.moonThings.react(h));
    e.add(...this.moonThings.meshes, this.moonThings.prints.mesh);
    this.balloons = new K0(this.meadow);
    this.reactions.set("balloon", (h) => this.balloons.react(h));
    e.add(...this.balloons.meshes);
    this.ufo = new tl(this.meadow.sun);
    this.ufo.onWord = (h, a) => {
      this.tmp2.copy(h).project(this.stage.camera);
      if (!(Math.abs(this.tmp2.x) > 0.9) && !(this.tmp2.z > 1)) {
        this.cb.onWord(this.onScreen(h, a, "pow"));
      }
    };
    e.add(this.ufo.group);
    if (!IS_MOBILE) {
      this.steads = new I0(this.meadow);
      const h = this.steads.farm;
      this.reactions.set("scarecrow", (a) => h.scare(a.id));
      e.add(this.steads.group);
    }
    this.flecks = new $h(IS_MOBILE ? 220 : 460, this.meadow.lit);
    this.vapour = [0, 1].map(
      () =>
        new oi({
          life: 0.3,
          points: 24,
          width: [0.05, 0.5],
          head: new R(1.5, 1.55, 1.6),
          tail: new R(1.2, 1.25, 1.3),
          opacity: 0.22,
        }),
    );
    this.flame = new oi({
      life: 0.75,
      points: 56,
      width: [0.5, 2.6],
      head: new R(1.25, 0.8, 0.22),
      tail: new R(0.95, 0.16, 0),
      opacity: 0.92,
    });
    e.add(
      this.thermals.mesh,
      this.fireflies.mesh,
      this.herd.mesh,
      this.flecks.mesh,
      ...this.vapour.map((h) => h.mesh),
      this.flame.mesh,
      this.fire.mesh,
      this.lightning.mesh,
    );
    if (i.parentElement) {
      const h = document.createElement("div");
      h.style.cssText =
        "position:absolute;inset:0;pointer-events:none;opacity:0;mix-blend-mode:screen;background:linear-gradient(rgba(200,220,255,0.75),rgba(170,195,255,0.25) 70%,rgba(170,195,255,0.12))";
      i.parentElement.appendChild(h);
      this.flashEl = h;
    }
    this.flock = new l0(e, IS_MOBILE ? 2 : 4, zo, Mi);
    for (let h = 0; h < vi; h++) {
      const a = new X(this.bird.loose, this.bird.material);
      a.visible = false;
      e.add(a);
      this.feathers.push({
        mesh: a,
        v: new b(),
        spin: new b(),
        life: 0,
      });
    }
    const n = gl();
    const r = new B({
      vertexColors: true,
    });
    this.owned.push(n, r);
    for (let h = 0; h < Sa; h++) {
      const a = new X(n, r);
      a.visible = false;
      e.add(a);
      this.stars.push(a);
    }
    this.eyeY = this.flight.y + 1.5;
    this.place(0);
    this.listen(i);
    this.stop = t.onFrame((h) => this.frame(h));
  }
  setTime(t) {
    this.from = Ee(this.light);
    this.to = TIME_PRESETS[t].light;
    this.starsFrom = this.sea.stars.value;
    this.mistFrom = this.meadow.mist.value;
    this.time = t;
    this.turning = 0;
    this.cb.onTime(t);
  }
  applyWorld() {
    var s;
    var e;
    var o;
    var i;
    buildLandRelief(this.biome, {
      meadow: this.meadow,
      space: this.space,
      cover: this.sea.cover,
    });
    this.meadow.air.value = this.biome.air * 520;
    if ((s = this.herd) != null) {
      s.reset();
    }
    if ((e = this.steads) != null) {
      e.reset();
    }
    if ((o = this.cosmonauts) != null) {
      o.reset();
    }
    if ((i = this.moonThings) != null) {
      i.reset();
    }
    const t = TIME_PRESETS[this.time];
    this.sea.stars.value = Math.max(t.stars ?? 0, this.biome.stars);
    this.meadow.mist.value = Math.min(1, (t.mist ?? 0) * this.biome.mist);
    this.space.showMoon = this.ground.body === "verdance";
    this.applyLight();
  }
  applyLight() {
    var o;
    var i;
    const t = this.tinted;
    for (const n of Ii) {
      t[n].copy(this.light[n]);
    }
    t.sun.copy(this.light.sun);
    configureSky(t, this.biome);
    const s = this.out.value;
    const e = this.seen;
    e.sun.copy(t.sun);
    for (const n of Ii) {
      e[n].copy(t[n]);
    }
    e.zenith.multiplyScalar(1 - smoothstep01(s * 1.7));
    e.horizon.multiplyScalar(1 - smoothstep01((s - 0.3) / 0.7));
    e.under.multiplyScalar(1 - smoothstep01((s - 0.15) / 0.7));
    this.sea.setLight(e);
    this.limb.value.setFromColor(t.horizon).multiplyScalar(1.15);
    this.meadow.mistColour.value
      .setFromColor(t.horizon)
      .multiplyScalar(0.92)
      .addScaledVector(this.tmp.setFromColor(t.sunColour), 0.05);
    this.thermals.tint.value
      .setFromColor(t.sunColour)
      .multiplyScalar(0.3)
      .addScaledVector(this.tmp.setFromColor(t.skyLight), 0.75);
    this.outBefore = s;
    this.meadow.sun.value.copy(t.sun);
    this.meadow.sunColour.value.setFromColor(t.sunColour).multiplyScalar(0.75);
    this.meadow.skyLight.value.setFromColor(t.skyLight);
    this.meadow.bounce.value.setFromColor(t.bounce);
    this.sunLight.color.copy(t.sunColour);
    this.skyLight.color.copy(t.skyLight).multiplyScalar(1 - s * 0.75);
    this.skyLight.groundColor.copy(t.bounce).lerp(t.skyLight, 0.55);
    this.bird.sun.value.copy(t.sun);
    if ((o = this.orbiters) != null) {
      o.sun.value.copy(t.sun);
    }
    this.bird.sunColour.value.setFromColor(t.sunColour);
    if ((i = this.flock) != null) {
      i.light(this.bird.sun.value, this.bird.sunColour.value);
    }
  }
  moveLight(t) {
    if (this.turning >= 1) {
      if (this.out.value !== this.outBefore) {
        this.applyLight();
      }
      return;
    }
    this.turning = Math.min(1, this.turning + t / ml);
    const s = U.smootherstep(this.turning, 0, 1);
    const e = this.light;
    const o = U.smoothstep(this.from.sun.angleTo(this.to.sun), 0.8, 1.3);
    this.glare = (1 - o * Math.sin(Math.PI * s) ** 0.6) * 0.5;
    this.sea.stars.value = U.lerp(
      this.starsFrom,
      Math.max(TIME_PRESETS[this.time].stars ?? 0, this.biome.stars),
      s,
    );
    this.meadow.mist.value = U.lerp(
      this.mistFrom,
      Math.min(1, (TIME_PRESETS[this.time].mist ?? 0) * this.biome.mist),
      s,
    );
    e.sun.copy(this.from.sun).lerp(this.to.sun, s).normalize();
    for (const i of Ii) {
      e[i].copy(this.from[i]).lerp(this.to[i], s);
    }
    this.applyLight();
  }
  listen(t) {
    const s = (n, r, h) => {
      n.addEventListener(r, h);
      this.removers.push(() => n.removeEventListener(r, h));
    };
    const e = () => {
      if (!this.touched) {
        this.touched = true;
        this.stopAuto();
        this.cb.onInput();
      }
    };
    const o = (n) => {
      const r = t.getBoundingClientRect();
      const h = (n.clientX - (r.left + r.width / 2)) / (r.width * 0.4);
      const a = (u) =>
        Math.sign(u) * U.smoothstep(Math.min(1, Math.abs(u)), 0.08, 1);
      this.steer = a(h);
    };
    s(t, "pointerdown", (n) => {
      t.setPointerCapture(n.pointerId);
      this.held = true;
      e();
      o(n);
    });
    s(t, "pointermove", (n) => {
      if (n.pointerType === "mouse" || n.buttons !== 0) {
        o(n);
      }
    });
    const i = () => (this.held = false);
    s(t, "pointerup", i);
    s(t, "pointercancel", i);
    s(t, "contextmenu", (n) => n.preventDefault());
    s(window, "keydown", (n) => {
      if (n.target instanceof HTMLInputElement) {
        return;
      }
      const r = n.key.toLowerCase();
      if (/^(arrow(left|right|down|up)|[asdw]| )$/.test(r)) {
        n.preventDefault();
        this.keys.add(r);
        e();
      }
    });
    s(window, "keyup", (n) => this.keys.delete(n.key.toLowerCase()));
    s(window, "blur", () => {
      this.keys.clear();
      this.held = false;
    });
  }
  asked(t) {
    if (this.auto) {
      return this.autoAsked(t);
    }
    const s = (...n) => n.some((r) => this.keys.has(r));
    const e = (s("arrowright", "d") ? 1 : 0) - (s("arrowleft", "a") ? 1 : 0);
    if (e) {
      this.steer = U.clamp(this.steer + e * t * 1.4, -1, 1);
    } else if (this.turningBy && !this.joined) {
      this.steer = -this.flight.yaw / PIGEON_PHYSICS.yaw;
    }
    this.turningBy = e;
    const o = this.steer;
    return {
      hold: this.held || s("s", " ") || (!this.joined && s("arrowdown")),
      steer: -o,
    };
  }
  onScreen(t, s, e) {
    this.tmp2.copy(t).project(this.stage.camera);
    return {
      x: U.clamp(this.tmp2.x * 0.5 + 0.5, 0.1, 0.9),
      y: U.clamp(0.5 - this.tmp2.y * 0.5, 0.1, 0.9),
      word: s,
      kind: e,
    };
  }
  baa(t) {
    if (!(this.baaIn > 0)) {
      this.tmp.set(t.x, t.y + 2.2, t.z);
      this.tmp2.copy(this.tmp).project(this.stage.camera);
      if (!(Math.abs(this.tmp2.x) > 0.85) && !(Math.abs(this.tmp2.y) > 0.8)) {
        if (!(this.tmp2.z > 1)) {
          this.baaIn = 2.5;
          this.cb.onWord(this.onScreen(this.tmp, "BAA!", "say"));
        }
      }
    }
  }
  hail(t, s) {
    if (
      (this.baaIn > 0 && !t.golfer) ||
      (this.tmp.set(s.x, s.y + 2.6, s.z),
      this.tmp2.copy(this.tmp).project(this.stage.camera),
      Math.abs(this.tmp2.x) > 0.85 || Math.abs(this.tmp2.y) > 0.8) ||
      this.tmp2.z > 1
    ) {
      return;
    }
    this.baaIn = 3;
    const e = ["HELLO!", "HOUSTON?!", "A BIRD?!", "HI THERE!"];
    const o = t.golfer
      ? "FORE!"
      : e[Math.floor(t.dice * 97 + this.clock) % e.length];
    this.cb.onWord(this.onScreen(this.tmp, o, "say"));
  }
  puff(t, s) {
    const e = this.flight;
    for (let o = 0; o < t; o++) {
      const i = this.feathers[this.nextFeather++ % vi];
      i.life = 2.2 + Math.random() * 2.2;
      i.mesh.visible = true;
      i.mesh.position.set(e.x, e.y + 0.2, e.z);
      i.mesh.scale.setScalar(0.8 + Math.random() * 0.9);
      i.v
        .set(
          Math.random() - 0.5,
          Math.random() * 0.9 + 0.2,
          Math.random() - 0.5,
        )
        .multiplyScalar(4 + s * 5)
        .add(this.tmp.set(e.vx, 0, e.vz).multiplyScalar(0.55));
      i.spin.set(
        Math.random() * 8 - 4,
        Math.random() * 8 - 4,
        Math.random() * 8 - 4,
      );
    }
  }
  drift(t) {
    for (const s of this.feathers) {
      if (s.life <= 0) {
        continue;
      }
      s.life -= t;
      if (s.life <= 0) {
        s.mesh.visible = false;
        continue;
      }
      s.v.multiplyScalar(Math.exp(-t * 2.2));
      s.v.y -= t * 2.4;
      s.mesh.position.addScaledVector(s.v, t);
      const e = K(s.mesh.position.x, s.mesh.position.z) + 0.05;
      if (s.mesh.position.y < e) {
        s.mesh.position.y = e;
        s.v.set(0, 0, 0);
        s.spin.multiplyScalar(Math.exp(-t * 8));
      }
      s.mesh.rotation.x += s.spin.x * t;
      s.mesh.rotation.y += s.spin.y * t;
      s.mesh.rotation.z += s.spin.z * t;
      if (s.life < 0.4) {
        s.mesh.scale.multiplyScalar(Math.exp(-t * 6));
      }
    }
  }
  fly(t) {
    var E;
    const s = this.flight;
    const e = this.asked(t);
    this.events.length = 0;
    this.toSystem();
    if (this.devGalaxy && this.system && this.where === "home") {
      this.devGalaxy = false;
      this.toGalaxy();
    }
    if (this.devThen && this.system && this.system.time > 1.2) {
      const S = this.devThen;
      this.devThen = null;
      S();
    }
    const o = this.zoom;
    if (o.step(t)) {
      this.other = null;
    }
    const i =
      (o.on ? 0.12 + smoothstep01(o.t * 1.15) * 0.88 : 1) *
      (1 - U.smoothstep(this.rise, 0, 0.55) * 0.97);
    if (this.system) {
      this.orbit(t * i, (e.hold && !o.on) || this.dropping);
    } else {
      s.step(t, e.hold, e.steer, this.events);
    }
    for (const S of this.events) {
      if (S.kind === "crash") {
        this.puff(vi, 1);
        this.shaken = 0;
        this.over =
          s.vx * Math.sin(s.yaw) + s.vz * Math.cos(s.yaw) >= 0 ? 1 : -1;
        this.twirlWay = Math.random() < 0.5 ? -1 : 1;
        this.squashV = 14;
        if (!PREFERS_REDUCED_MOTION) {
          this.stun = rl;
          this.jolt = ki;
        }
        this.tmp.set(s.x, s.y + 0.22, s.z);
        if (S.into === "tree") {
          this.flecks.burst(26, this.tmp, this.tmp2.set(0, 2, 0), 9, () => ({
            colour: So(za),
            size: 0.1 + Math.random() * 0.09,
            life: 2 + Math.random() * 2,
            fall: 2.2,
          }));
        }
        this.cb.onWord(
          this.onScreen(
            this.tmp,
            S.into === "tree" ? "THWACK!" : "CRASH!",
            "crash",
          ),
        );
      } else if (S.kind === "land") {
        if (S.hard > 0.55) {
          this.puff(3, S.hard * 0.5);
        }
      } else if (S.kind === "leaves") {
        this.tmp.set(s.x, s.y + 0.22, s.z);
        this.flecks.burst(
          16,
          this.tmp,
          this.tmp2.set(s.vx * 0.5, 1, s.vz * 0.5),
          5,
          () => ({
            colour: So(za),
            size: 0.09 + Math.random() * 0.08,
            life: 1.8 + Math.random() * 2,
            fall: 2,
          }),
        );
      } else if (S.kind === "bounce") {
        const L = S.sheep;
        this.herd.spring(L);
        this.squashV += 9;
        this.tmp.set(L.x, L.y + L.size * 1.1, L.z);
        this.flecks.burst(18, this.tmp, this.tmp2.set(0, 3, 0), 7, () => ({
          colour: L.black ? wl : Aa,
          size: 0.11 + Math.random() * 0.12,
          life: 1.6 + Math.random() * 1.8,
          drag: 2.4,
          fall: 1.5,
        }));
        this.cb.onWord(this.onScreen(this.tmp, "BOING!", "pow"));
      } else if (
        S.kind === "spring" ||
        S.kind === "knock" ||
        S.kind === "scare"
      ) {
        const L = S.hit;
        if ((E = this.reactions.get(L.owner)) != null) {
          E(L, S.kind);
        }
        if (S.kind === "spring") {
          this.squashV += 9;
        }
        if (S.kind === "knock") {
          this.puff(2, 0.4);
        }
        this.tmp.set(L.x, L.y, L.z);
        this.cb.onWord(
          this.onScreen(
            this.tmp,
            L.word,
            S.kind === "spring" ? "pow" : S.kind === "knock" ? "crash" : "say",
          ),
        );
      } else if (S.kind === "blast") {
        this.blasted();
      }
    }
    if (s.run !== this.swoops) {
      if (s.run > this.swoops && s.run % ka === 0) {
        this.setTime((this.time + 1) % TIME_PRESETS.length);
        if (!PREFERS_REDUCED_MOTION) {
          this.flourish = 0;
        }
      }
      this.swoops = s.run;
      this.cb.onSwoops(this.swoops);
    }
    this.best = Math.max(this.best, s.y - s.ground);
    const n = Math.hypot(s.vx, s.vz);
    this.baaIn -= t;
    this.flourish = Math.min(1, this.flourish + t / 0.75);
    if (s.grounded && s.heap <= 0 && n > 9) {
      for (this.wakeDue += t * n * 1.1; this.wakeDue > 1; ) {
        this.wakeDue--;
        const S = Math.random() < 0.22;
        this.flecks.emit(
          this.tmp.set(
            s.x + (Math.random() - 0.5) * 0.9,
            s.y + 0.15,
            s.z + (Math.random() - 0.5) * 0.9,
          ),
          this.tmp2.set(
            s.vx * 0.3 + (Math.random() - 0.5) * 5,
            2 + Math.random() * 4,
            s.vz * 0.3 + (Math.random() - 0.5) * 5,
          ),
          {
            colour: So(S ? pl : yl),
            size: S ? 0.07 : 0.05 + Math.random() * 0.05,
            life: 1 + Math.random() * 1.4,
            fall: S ? 2.5 : 6,
            drag: S ? 2.6 : 1.8,
          },
        );
      }
    }
    const r =
      s.vy < -45 && s.y > 70
        ? U.clamp((-s.vy - 45) / 100, 0, 1) *
          smoothstep01((PIGEON_PHYSICS.airTo + 190 - s.y) / 240)
        : 0;
    this.heat +=
      (r - this.heat) * (1 - Math.exp(-t * (r > this.heat ? 7 : 1.6)));
    this.sparkDue += t * this.heat * 70;
    while (this.sparkDue > 1) {
      this.sparkDue--;
      this.tmp.set(
        s.x + (Math.random() - 0.5) * 0.6,
        s.y + 0.2 + (Math.random() - 0.5) * 0.6,
        s.z + (Math.random() - 0.5) * 0.6,
      );
      if (this.heat > 0.3) {
        this.flecks.emit(
          this.tmp,
          this.tmp2
            .set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)
            .multiplyScalar(14)
            .add({
              x: s.vx * 0.4,
              y: s.vy * 0.4,
              z: s.vz * 0.4,
            }),
          {
            colour: So(Ti),
            size: 0.05 + Math.random() * 0.06,
            life: 0.4 + Math.random() * 0.5,
            glow: 1.5,
            fall: 0,
            drag: 1,
          },
        );
      }
    }
    const h = s.heap > 0;
    this.shaken += h ? 0 : t;
    const a = h ? 1 - s.heap / PIGEON_PHYSICS.heap : 1;
    const u = h && a < 0.7;
    if (h && this.vyBefore < -1.5 && s.vy > 0) {
      this.squashV += Math.min(12, -this.vyBefore * 0.9);
      this.puff(2, 0.4);
    }
    this.vyBefore = s.vy;
    this.squashV += (-this.squash * 260 - this.squashV * 17) * t;
    this.squash = U.clamp(this.squash + this.squashV * t, -0.5, 1);
    const d = h
      ? u
        ? 0.3 + Math.sin(this.phase * 0.43) * 0.25
        : 0.1
      : this.system
        ? this.system.hooked
          ? 0.7
          : 0.1
        : e.hold || s.boost > 0 || (s.vy > 60 && s.air < 1)
          ? s.grounded
            ? 0.6
            : 1
          : (1 - s.air) * 0.16;
    this.tuck += (d - this.tuck) * (1 - Math.exp(-t * 9));
    const f = this.shaken < 2.2;
    const m = u ? 2.3 : h ? 1.1 : f ? 0.5 : 0;
    this.askew += (m - this.askew) * (1 - Math.exp(-t * 6));
    const p = (h && a > 0.45) || (!h && this.shaken < 1.7);
    this.dizzy += ((p ? 1 : 0) - this.dizzy) * (1 - Math.exp(-t * 9));
    const y = h
      ? u
        ? 0.6
        : 1
      : e.hold
        ? 0
        : f
          ? 1
          : 1 -
            U.smoothstep(
              n,
              PIGEON_PHYSICS.cruise * 1.08,
              PIGEON_PHYSICS.cruise * 1.5,
            );
    this.flapped += t;
    const x = this.system && this.flapped < 0.6 ? 1 : 0;
    this.beat +=
      (Math.max(y * s.air, x) - this.beat) * (1 - Math.exp(-t * (x ? 14 : 5)));
    const w = h ? 1 : e.hold ? 0 : 0.3 + this.beat * 0.6;
    this.fan += (w - this.fan) * (1 - Math.exp(-t * 6));
    this.phase += t * (u ? 16 : h ? 24 : f ? 19 : 12.5);
    const g = Math.PI * 2;
    if (u) {
      const S = 15 - a * 11;
      this.spin += t * S * this.over;
      this.twirl += t * S * 0.55 * this.twirlWay;
    } else {
      const S = 1 - Math.exp(-t * 7);
      this.spin += (Math.round(this.spin / g) * g - this.spin) * S;
      this.twirl += (Math.round(this.twirl / g) * g - this.twirl) * S;
    }
    const M = this.joined
      ? 0
      : (1 - s.air) * (1 - smoothstep01(Math.abs(s.vy) / 80));
    this.adrift += (M - this.adrift) * (1 - Math.exp(-t * 1.5));
    this.roll2 +=
      t * 1.1 * this.adrift +
      (Math.round(this.roll2 / g) * g - this.roll2) *
        (1 - Math.exp(-t * 4)) *
        (1 - smoothstep01(this.adrift * 5));
    if (!h) {
      const S = Math.atan2(s.vy, n);
      this.pitch += (S - this.pitch) * (1 - Math.exp(-t * 10));
    }
    if (!this.joined && this.slung <= 0) {
      this.turnedTo = s.yaw;
    } else {
      const L = (this.joined ? Math.atan2(s.vx, s.vz) : s.yaw) - this.turnedTo;
      this.turnedTo +=
        Math.atan2(Math.sin(L), Math.cos(L)) *
        (1 - Math.exp(-t * (this.joined ? 14 : 4)));
    }
    const z = this.turnedTo - this.yawBefore;
    const k = Math.atan2(Math.sin(z), Math.cos(z)) / t;
    this.yawBefore = this.turnedTo;
    const j = U.clamp(-k * 1.3, -1, 1);
    this.roll += (j - this.roll) * (1 - Math.exp(-t * 5));
  }
  place(t) {
    const s = this.flight;
    const e = this.stage.camera;
    const o = Math.hypot(s.vx, s.vz);
    const i = Math.sin(s.yaw);
    const n = Math.cos(s.yaw);
    this.at.set(s.x, s.y + 0.22, s.z);
    const r = this.bird.group;
    r.position.copy(this.at);
    r.position.y += Math.sin(this.phase - 0.6) * 0.05 * this.beat;
    const h = Math.max(0, 1 - this.shaken / 2.2) ** 2;
    const a = Math.sin(this.shaken * 13) * 0.4 * h;
    const u = Math.sin(this.shaken * 34) * 0.22 * Math.exp(-this.shaken * 4);
    r.rotation.set(
      -this.pitch + this.spin,
      this.turnedTo + (s.heap > 0 ? 0 : u),
      this.roll +
        this.twirl +
        this.roll2 +
        smoothstep01(this.flourish) * Math.PI * 2 +
        (s.heap > 0 ? 0 : a),
    );
    const d = zo * this.growth;
    r.scale.set(
      d * (1 + this.squash * 0.22),
      d * (1 - this.squash * 0.38),
      d * (1 + this.squash * 0.22),
    );
    this.bird.pose({
      phase: this.phase,
      beat: this.beat,
      tuck: this.tuck,
      fan: this.fan,
      askew: this.askew,
    });
    r.updateMatrixWorld(true);
    const f =
      s.heap > 0
        ? 0
        : smoothstep01(
            (s.speed - PIGEON_PHYSICS.cruise * 1.45) /
              (PIGEON_PHYSICS.cruise * 0.9),
          ) *
          (1 - this.tuck) *
          s.air *
          (1 - this.heat);
    this.vapour.forEach(($, P) =>
      $.update(t, this.bird.tip(P, this.tmp), f, e),
    );
    const m = s.boost > 0 ? 1 : smoothstep01((s.vy - 70) / 60);
    const p = this.tmp2.set(s.vx, s.vy, s.vz).normalize();
    this.flame.update(
      t,
      this.tmp.copy(this.at).addScaledVector(p, -0.5),
      Math.max(m, this.heat),
      e,
    );
    this.fire.update(t, this.at, p, this.heat, 0.9);
    this.intro = Math.min(1, this.intro + (t / 6) * (this.touched ? 3 : 1));
    const y = U.smootherstep(this.intro, 0, 1);
    const x = s.yaw + Math.PI - (1 - y) * 2.55;
    const w = U.lerp(2.1, 4 + Math.max(0, o - PIGEON_PHYSICS.cruise) * 0.05, y);
    const g = s.x + Math.sin(x) * w;
    const M = s.z + Math.cos(x) * w;
    const z = s.y + U.lerp(0.5, 2, y);
    this.eyeY =
      t > 0 ? this.eyeY + (z - this.eyeY) * (1 - Math.exp(-t * 4.5)) : z;
    this.eyeY = U.clamp(this.eyeY, z - 5, z + 7);
    this.eyeY = Math.max(this.eyeY, K(g, M) + 0.9);
    e.position.set(g, this.eyeY, M);
    const k =
      To +
      U.clamp((o - PIGEON_PHYSICS.cruise) * 0.55, 0, 18) * (1 - this.slung) -
      (To - Ni) * this.slung * (1 - this.dive);
    this.fov = t > 0 ? this.fov + (k - this.fov) * (1 - Math.exp(-t * 3)) : k;
    if (Math.abs(e.fov - this.fov) > 0.01) {
      e.fov = this.fov;
      e.updateProjectionMatrix();
    }
    e.up.set(0, 1, 0).applyAxisAngle(this.tmp.set(i, 0, n), this.roll * 0.25);
    e.lookAt(
      this.tmp
        .set(
          s.x + i * 7,
          s.y + 0.6 + U.clamp(s.vy * 0.1, -2.5, 2.5),
          s.z + n * 7,
        )
        .lerp(this.at, 1 - U.smootherstep(this.intro, 0.55, 1)),
    );
    const j = smoothstep01((s.y - xa) / (cl - xa));
    if (j > 0) {
      const $ = s.boost > 0 || s.vy > 50 ? 0.85 : s.vy < -50 ? 1 : 0.68;
      this.above += ($ - this.above) * (1 - Math.exp(-t * 1.2));
      this.round += t * 0.12 * (1 - s.air);
      const P = s.yaw + Math.PI + this.round;
      const V = 5.5 + this.out.value * 2.5;
      e.position.lerp(
        this.tmp
          .set(
            Math.sin(P) * Math.cos(this.above),
            Math.sin(this.above),
            Math.cos(P) * Math.cos(this.above),
          )
          .multiplyScalar(V)
          .add(this.at),
        j,
      );
      e.up.set(0, 1, 0);
      e.lookAt(this.at);
    } else if (this.round) {
      this.round = 0;
      this.above = 0.6;
    }
    this.slung +=
      ((this.joined ? 1 : 0) - this.slung) * (1 - Math.exp(-t * 1.7));
    if (!this.joined && this.slung < 0.002) {
      this.slung = 0;
    }
    if (this.slung > 0 && this.system) {
      this.systemCamera(t);
    }
    const E = e.position.distanceTo(this.at);
    this.streak.widthScale = Math.max(1, E / 420);
    this.streak.update(t, this.at, this.joined && this.dive < 0.12 ? 1 : 0, e);
    const S = this.joined ? U.clamp(E / 30, 1, 420) : 1;
    this.growth =
      t > 0 && S > this.growth
        ? this.growth + (S - this.growth) * (1 - Math.exp(-t * 4))
        : S;
    if (this.dizzy > 0.02) {
      r.updateMatrixWorld();
      this.tmp.set(0, 0.36, 0.46).applyMatrix4(r.matrixWorld);
      const $ = performance.now() / 1000;
      this.stars.forEach((P, V) => {
        const _ = $ * 5.5 + (V / Sa) * Math.PI * 2;
        P.visible = true;
        P.position.set(
          this.tmp.x + Math.cos(_) * 0.5,
          this.tmp.y + Math.sin(_ * 2 + V) * 0.05,
          this.tmp.z + Math.sin(_) * 0.5,
        );
        P.quaternion.copy(e.quaternion);
        P.rotateZ($ * 4 + V * 2);
        P.scale.setScalar(this.dizzy * 0.13 * (1 + Math.sin($ * 9 + V) * 0.2));
      });
    } else if (this.stars[0].visible) {
      for (const $ of this.stars) {
        $.visible = false;
      }
    }
    const L = PREFERS_REDUCED_MOTION
      ? 0
      : Math.max(
          this.jolt > 0 ? (this.jolt / ki) ** 2 * 0.3 : 0,
          this.heat * 0.09,
          s.boost > 0 ? 0.07 : 0,
        );
    if (L > 0) {
      const $ = L;
      const P = performance.now() / 1000;
      e.position.x += Math.sin(P * 83) * $;
      e.position.y += Math.sin(P * 67 + 1) * $;
      e.rotation.z += Math.sin(P * 71 + 2) * $ * 0.09;
    }
    e.updateMatrixWorld();
    const N = Math.max(0, s.y - s.ground);
    const F = this.light.sun;
    this.meadow.shadow.value.set(
      s.x - (F.x / Math.max(F.y, 0.25)) * N,
      s.z - (F.z / Math.max(F.y, 0.25)) * N,
      0.75 + N * 0.1,
      0.6 / (1 + N * 0.09),
    );
    this.meadow.skimmer.value.copy(this.at);
    this.sunLight.position.copy(this.at).addScaledVector(F, 50);
    this.sunLight.target.position.copy(this.at);
  }
  climb(t) {
    const s = this.meadow;
    s.curve.value = smoothstep01((t - wa) / (hl - wa)) / ws;
    s.sward.value = 1 - smoothstep01((t - 70) / 90);
    s.flatten.value = smoothstep01((t - 300) / 420);
    s.grass.visible = s.sward.value > 0;
    s.treeScale = 1 - smoothstep01((t - 200) / 140);
    const e = smoothstep01((t - ga) / (ll - ga));
    this.out.value = e;
    s.rim.value =
      s.curve.value > 0 ? 1080 - smoothstep01(e * 2) * 610 : 1000000000;
    const o =
      (1 - smoothstep01((t - 190) / 260)) * Math.min(1, this.biome.clouds * 2);
    this.sea.density.value = o * 1.5;
    this.sea.clouds.visible = o > 0;
    this.sea.glare.value = this.glare * (1 - e * 0.72);
    s.airTop.value = 130 - e * 75;
    const i = this.stage.camera;
    const n = Si + (ul - Si) * e;
    if (!this.system && Math.abs(i.far - n) > 1) {
      i.far = n;
      i.near = 0.1 + e * 2.4;
      i.updateProjectionMatrix();
    }
  }
  middle(t) {
    return t.set(this.bendAt.x, -ws, this.bendAt.z);
  }
  get unit() {
    var s;
    if (this.where === "galaxy") {
      return zi;
    }
    if (this.where === "cluster") {
      return Ai;
    }
    const t = (s = this.system) == null ? undefined : s.home;
    if (this.where === "home" && t && t.kind === "home") {
      return ws / t.r;
    } else {
      return ya;
    }
  }
  get level() {
    if (this.where === "galaxy") {
      return "galaxy";
    } else if (this.where === "cluster") {
      return "cluster";
    } else {
      return "system";
    }
  }
  spotIn(t, s, e, o) {
    const i = this.plane;
    const n = s * i.lx + e * i.ly;
    const r = -s * i.ly + e * i.lx;
    return this.middle(o)
      .addScaledVector(i.up, n * t)
      .addScaledVector(i.across, r * t);
  }
  leaving() {
    const t = this.system;
    return {
      system: t,
      level: this.level,
      unit: this.unit,
      star: this.star,
      pigeon: this.spot(t.x, t.y, new b()),
      look: this.wide.look.clone(),
      far: this.stage.camera.position.distanceTo(this.wide.look),
      framed: this.wide.set,
    };
  }
  zoomTo(t, s) {
    const e = this.system;
    const o = this.spot(e.x, e.y, new b());
    this.other = t;
    this.zoomBody = s.id ?? "";
    this.zoom.begin({
      out: s.out,
      ratio: s.ratio,
      tilt: s.tilt,
      pigeonInner: s.out ? t.pigeon : o,
      pigeonOuter: s.out ? o : t.pigeon,
      centreInner: s.centre,
      bodyOuter: s.body,
    });
    this.dive = 0;
    this.focusOn = "";
    this.aheadOn = "";
    this.streak.clear();
    if (!t.framed) {
      this.wide.set = false;
      return;
    }
    const i = this.plane;
    const n = t.look.clone().sub(t.pigeon);
    const r = n.dot(i.up) / this.unit;
    const h = n.dot(i.across) / this.unit;
    const a = this.calm;
    a.x = e.x + r * i.lx - h * i.ly;
    a.y = e.y + r * i.ly + h * i.lx;
    a.size = (t.far * Math.tan(U.degToRad(Ni / 2))) / this.unit;
    a.vx = a.vy = a.vs = 0;
    this.wide.set = true;
  }
  tiltOf(t) {
    const s = en.get(t) ?? {
      tip: 0,
      spin: 0,
    };
    const e = this.plane;
    const o = e.up
      .clone()
      .multiplyScalar(e.lx)
      .addScaledVector(e.across, -e.ly);
    const i = e.up.clone().multiplyScalar(e.ly).addScaledVector(e.across, e.lx);
    const n = o
      .multiplyScalar(Math.cos(s.spin))
      .addScaledVector(i, Math.sin(s.spin))
      .normalize();
    return new Q().setFromAxisAngle(n, s.tip);
  }
  galaxyRatio(t) {
    return (zi * SPACE_NEBULA.size) / (t * GALAXY_FIELD.drawn * Ai);
  }
  drawn(t) {
    const s = this.zoom;
    const e = this.system;
    if (e && this.level === t) {
      if (!s.on) {
        return {
          system: e,
          unit: this.unit,
          star: this.star,
          scale: 1,
          place: this.spot,
          shown: Yi,
        };
      }
      const r = !s.out;
      const h = r ? s.inner : s.outer;
      const a = U.smoothstep(s.t, 0.6, 1);
      return {
        system: e,
        unit: this.unit,
        star: this.star,
        scale: r ? s.innerScale : s.outerScale,
        place: (u, d, f) => this.spot(u, d, f).applyMatrix4(h),
        shown: r
          ? {
              points: s.innerPoints,
              sheet: s.innerSheet,
              marks: a,
            }
          : {
              points: s.outerAll,
              sheet: s.outerAll,
              marks: a,
            },
      };
    }
    const o = this.other;
    if (!s.on || !o || o.level !== t) {
      return null;
    }
    const i = s.out;
    const n = i ? s.inner : s.outer;
    return {
      system: o.system,
      unit: o.unit,
      star: o.star,
      scale: i ? s.innerScale : s.outerScale,
      place: (r, h, a) => this.spotIn(o.unit, r, h, a).applyMatrix4(n),
      shown: i
        ? {
            points: s.innerPoints,
            sheet: s.innerSheet,
            marks: 0,
          }
        : {
            points: s.outerAll,
            sheet: s.outerAll,
            marks: 0,
          },
    };
  }
  toSystem() {
    const t = this.flight;
    if (this.system || this.visited || !t.away || t.vy <= 0 || t.y < 700) {
      return;
    }
    this.pinned = true;
    this.bendAt.set(t.x, this.stage.camera.position.y, t.z);
    this.star = this.ground.star;
    const s = (this.system = this.systemFor(
      this.ground.star,
      this.ground.body,
    ));
    const e = Math.hypot(s.sun.x, s.sun.y);
    const o = this.plane;
    o.lx = s.sun.x / e;
    o.ly = s.sun.y / e;
    const i = Math.hypot(t.vx, t.vz) || 1;
    o.across.set(t.vx / i, 0, t.vz / i);
    if (Math.hypot(t.vx, t.vz) < 0.001) {
      o.across.set(1, 0, 0);
    }
    o.up.set(0, 1, 0);
    o.normal.crossVectors(o.across, o.up).normalize();
    const n = (Math.random() < 0.5 ? -1 : 1) * 0.7;
    const r = Math.cos(n);
    const h = Math.sin(n);
    s.launch(o.lx * r - o.ly * h, o.lx * h + o.ly * r, (ws + t.y) / this.unit);
    this.joined = true;
    this.dive = 0;
    this.swung = 0;
    this.wide.set = false;
    this.rise = 1;
    t.boost = 0;
    this.moons.make();
    this.space.showMoon = false;
    this.sunLight.intensity = 0;
    this.cb.onSlings(0, true);
    if (!this.told) {
      this.told = true;
      this.cb.onWord({
        x: 0.5,
        y: 0.2,
        word: "HOLD TO SWING ROUND A WORLD! LET GO TO FLING, HOLD ON TO LAND!",
        kind: "say",
      });
    }
  }
  systemFor(t, s) {
    if (t !== "home") {
      return uh(t, s);
    } else {
      return new WorldState(this.clock * 3, {
        bodies: Fi(s),
        homeCatch: s !== "",
      });
    }
  }
  arrive(t, s, e) {
    this.calm.x -= s;
    this.calm.y -= e;
    this.ground = {
      star: this.star,
      body: t.id,
      trip: this.trips,
    };
    this.biome = landPreset(t.id, this.star);
    this.where = "home";
    this.applyWorld();
    this.tmp.set(this.flight.x, this.flight.y + 0.22, this.flight.z);
    this.cb.onWord(
      this.onScreen(
        this.tmp,
        `DOWN TO ${this.biome.name.toUpperCase()}!`,
        "pow",
      ),
    );
  }
  orbit(t, s) {
    const e = this.system;
    const o = this.flight;
    const i = [];
    e.step(t, s, i);
    if (e.landing || !e.hooked) {
      this.dropping = false;
    }
    for (const n of i) {
      if (n.kind === "arrive") {
        this.arrive(n.body, n.dx, n.dy);
      }
    }
    if (e.landing) {
      const n = this.plane;
      const r = Math.atan2(n.ly, n.lx);
      const h = Math.hypot(e.x, e.y) || 1;
      const a = 1 - Math.exp(-t * 2.5);
      n.lx += (e.x / h - n.lx) * a;
      n.ly += (e.y / h - n.ly) * a;
      const u = Math.hypot(n.lx, n.ly) || 1;
      n.lx /= u;
      n.ly /= u;
      const d = Math.atan2(n.ly, n.lx) - r;
      this.swung += Math.atan2(Math.sin(d), Math.cos(d));
    }
    this.follow();
    this.tmp.set(o.x, o.y + 0.22, o.z);
    for (const n of i) {
      if (n.kind === "hook") {
        if (n.first && n.body.kind !== "home") {
          this.sparkle(Ti[0], 16);
          this.cb.onSlings(e.slings, true);
          this.cb.onWord(
            this.onScreen(
              this.tmp,
              `${(this.where === "cluster" ? (me.get(n.body.id) ?? n.body.id) : n.body.kind === "star" ? wn(n.body.id) : n.body.id).toUpperCase()}!`,
              "pow",
            ),
          );
          if (e.slings % ka === 0) {
            this.setTime((this.time + 1) % TIME_PRESETS.length);
          }
        }
      } else if (n.kind === "throw") {
        this.flapped = 0;
        this.sparkle(Ti[1], 10);
        this.cb.onWord(
          this.onScreen(this.tmp, n.speed > 8 ? "SLINGSHOT!" : "WHEE!", "pow"),
        );
      } else if (n.kind === "skim") {
        this.puff(2, 0.3);
        this.cb.onWord(this.onScreen(this.tmp, "SKIM!", "say"));
      } else if (n.kind === "hot") {
        this.heat = 1;
        this.cb.onWord(this.onScreen(this.tmp, "TOO HOT!", "crash"));
      } else if (n.kind === "edge") {
        this.cb.onWord(
          this.onScreen(
            this.tmp,
            this.where === "cluster"
              ? "THE EDGE OF THE CLUSTER!"
              : "THE EDGE OF THE GALAXY!",
            "say",
          ),
        );
      } else if (n.kind === "escape") {
        if (this.where === "galaxy") {
          this.toCluster();
        } else {
          this.toGalaxy();
        }
        this.follow();
        return;
      } else if (n.kind === "enter") {
        if (this.where === "cluster") {
          this.intoGalaxy(n.body);
        } else if (n.body.kind === "sun") {
          this.intoHeart();
        } else {
          this.intoStar(n.body);
        }
        this.follow();
        return;
      } else if (n.kind === "home") {
        if (this.where === "galaxy") {
          this.intoStar(e.home);
          this.follow();
        } else {
          this.landed();
        }
        return;
      }
    }
  }
  follow() {
    const t = this.system;
    const s = this.flight;
    this.spot(t.x, t.y, this.tmp);
    const e = t.vx * this.unit;
    const o = t.vy * this.unit;
    const i = this.plane;
    const n = e * i.lx + o * i.ly;
    const r = -e * i.ly + o * i.lx;
    s.x = this.tmp.x;
    s.y = this.tmp.y;
    s.z = this.tmp.z;
    s.vx = i.across.x * r + i.up.x * n;
    s.vy = i.across.y * r + i.up.y * n;
    s.vz = i.across.z * r + i.up.z * n;
    s.air = 0;
    s.away = true;
    s.lift = 0;
    s.heap = 0;
  }
  sparkle(t, s) {
    const e = this.flight;
    this.flecks.burst(
      s,
      this.tmp,
      this.tmp2.set(e.vx, e.vy, e.vz).normalize().multiplyScalar(4),
      9,
      () => ({
        colour: t,
        size: 0.1 + Math.random() * 0.1,
        life: 0.5 + Math.random() * 0.5,
        glow: 1.6,
        fall: 0,
        drag: 1.5,
      }),
    );
  }
  landed() {
    const t = this.system;
    const s = this.flight;
    const e = this.middle(new b());
    const i = new b(s.x, s.y, s.z).clone().sub(e);
    const n = i.length();
    i.divideScalar(n);
    const r = Math.acos(U.clamp(i.y, -1, 1));
    const h = new b(i.x, 0, i.z);
    if (h.lengthSq() < 1e-9) {
      h.set(0, 0, 1);
    }
    h.normalize();
    s.x = this.bendAt.x + h.x * r * ws;
    s.z = this.bendAt.z + h.z * r * ws;
    s.y = n - ws;
    s.vx = 0;
    s.vz = PIGEON_PHYSICS.cruise * 1.6;
    s.vy = -70;
    s.yaw = 0;
    s.away = true;
    s.air = 0;
    s.heap = 0;
    s.boost = 0;
    s.grounded = false;
    this.system = null;
    this.rise = 0;
    this.swung = 0;
    this.galaxy = null;
    this.galaxyId = "home";
    this.where = "home";
    this.visited = true;
    this.pinned = false;
    this.joined = false;
    this.slung = 0;
    this.round = 0;
    this.above = 1;
    this.turnedTo = 0;
    this.yawBefore = 0;
    this.space.showMoon = this.ground.body === "verdance";
    this.sunLight.intensity = 1.5;
    this.setTime(this.time);
    this.cb.onSlings(t.slings, false);
    this.cb.onWord({
      x: 0.5,
      y: 0.34,
      word:
        this.ground.body === "verdance" && this.ground.star === "home"
          ? r < 0.25
            ? "HOME!"
            : "HOME… ISH!"
          : `${this.biome.name.toUpperCase()}!`,
      kind: "pow",
    });
  }
  toGalaxy() {
    const t = this.system;
    const s = this.leaving();
    const e = this.spot(t.sun.x, t.sun.y, new b());
    const o = this.star.indexOf("/");
    const i = o < 0 ? "home" : this.star.slice(0, o);
    const n = o < 0 ? this.star : this.star.slice(o + 1);
    if (this.galaxy && this.galaxyId !== i) {
      this.galaxy = null;
    }
    this.galaxyId = i;
    if (!this.galaxy && i === "home" && n === "home") {
      const a = Math.hypot(t.x - t.sun.x, t.y - t.sun.y) || 1;
      this.galaxyView.shape({
        ...Xs,
        seed: this.trips + 1,
      });
      this.galaxy = yn(++this.trips, (t.x - t.sun.x) / a, (t.y - t.sun.y) / a);
    } else {
      this.galaxy ??= this.makeGalaxy(i);
      const a = this.galaxy;
      const u = a.bodies.find((y) => y.id === n) ?? a.bodies[1];
      const d = t.x - t.sun.x;
      const f = t.y - t.sun.y;
      const m = Math.hypot(d, f) || 1;
      const p = WorldState.reach(u) * 1.25;
      a.put(u.x + (d / m) * p, u.y + (f / m) * p, (d / m) * 11, (f / m) * 11);
    }
    this.system = this.galaxy;
    this.where = "galaxy";
    const r = this.galaxy;
    const h =
      r.bodies.find((a) => (n === "home" ? a.kind === "home" : a.id === n)) ??
      r.bodies[1];
    this.zoomTo(s, {
      out: true,
      ratio: ba,
      centre: e,
      body: this.spot(h.x, h.y, new b()),
    });
    this.cb.onWord({
      x: 0.5,
      y: 0.3,
      word: "ESCAPED!",
      kind: "pow",
    });
    if (!this.toldGalaxy) {
      this.toldGalaxy = true;
      this.cb.onWord({
        x: 0.5,
        y: 0.18,
        word: "HOLD ROUND ANY STAR TO GO IN",
        kind: "say",
      });
    }
  }
  makeGalaxy(t) {
    if (t === "home") {
      const e = Math.max(1, this.trips);
      this.galaxyView.shape({
        ...Xs,
        seed: e,
      });
      return yn(e, 1, 0);
    }
    if (!Ns.has(t)) {
      Pi();
    }
    const s = Ns.get(t) ?? Xs;
    this.galaxyView.shape(s);
    return ch(s, 1, 0);
  }
  toCluster() {
    const t = this.system;
    const s = this.leaving();
    const e = this.spot(t.sun.x, t.sun.y, new b());
    const o = Math.hypot(t.x - t.sun.x, t.y - t.sun.y) || 1;
    const i = (this.system = Eh(
      this.galaxyId,
      (t.x - t.sun.x) / o,
      (t.y - t.sun.y) / o,
    ));
    this.where = "cluster";
    const n = i.bodies.find((r) => r.id === this.galaxyId) ?? i.bodies[1];
    this.zoomTo(s, {
      out: true,
      ratio: this.galaxyRatio(n.r),
      centre: e,
      body: this.spot(n.x, n.y, new b()),
      tilt: this.tiltOf(n.id),
      id: n.id,
    });
    this.cb.onWord({
      x: 0.5,
      y: 0.3,
      word: "OUT OF THE GALAXY!",
      kind: "pow",
    });
    if (!this.toldCluster) {
      this.toldCluster = true;
      this.cb.onWord({
        x: 0.5,
        y: 0.18,
        word: "THE LOCAL CLUSTER: HOLD ROUND A GALAXY TO GO IN",
        kind: "say",
      });
    }
  }
  intoGalaxy(t) {
    const s = this.system;
    const e = this.leaving();
    const o = this.spot(t.x, t.y, new b());
    const i = Math.hypot(s.x - t.x, s.y - t.y) || 1;
    if (this.galaxyId !== t.id || !this.galaxy) {
      this.galaxyId = t.id;
      this.galaxy = this.makeGalaxy(t.id);
    }
    Ba(this.galaxy, (s.x - t.x) / i, (s.y - t.y) / i);
    this.system = this.galaxy;
    this.where = "galaxy";
    this.star = "home";
    const n = this.galaxy;
    this.zoomTo(e, {
      out: false,
      ratio: this.galaxyRatio(t.r),
      centre: this.spot(n.sun.x, n.sun.y, new b()),
      body: o,
      tilt: this.tiltOf(t.id),
      id: t.id,
    });
    this.cb.onWord({
      x: 0.5,
      y: 0.3,
      word: `${(me.get(t.id) ?? "A GALAXY").toUpperCase()}!`,
      kind: "pow",
    });
  }
  intoHeart() {
    const t = this.system.bodies.filter((s) => s.kind !== "sun");
    if (t.length) {
      this.intoStar(t[Math.floor(Math.random() * t.length)], true);
    }
  }
  get autoIn() {
    if (this.idle < 0 || this.touched || this.auto || !va) {
      return null;
    } else {
      return Math.min(1, this.idle / Ma);
    }
  }
  get entering() {
    const t = this.system;
    if (!t || this.zoom.on) {
      return null;
    }
    const s = t.hooked;
    if (!s) {
      return null;
    }
    const e = t.entering;
    if (e <= 0) {
      return null;
    }
    const o =
      s.kind === "sun"
        ? "Into the heart"
        : this.where === "cluster"
          ? `Into ${me.get(s.id) ?? "the galaxy"}`
          : s.kind === "star"
            ? `Into ${wn(s.id)}`
            : this.where === "galaxy"
              ? "Into the home star"
              : s.kind === "home"
                ? `Down to ${this.biome.name}`
                : `Down to ${landPreset(s.id, this.star).name}`;
    return {
      k: e,
      what: o,
    };
  }
  intoStar(t, s = false) {
    const e = this.galaxyId === "home" ? t.id : `${this.galaxyId}/${t.id}`;
    const o = e === this.ground.star;
    const i = this.systemFor(e, o ? this.ground.body : "");
    const n = this.system;
    let r = n.x - t.x;
    let h = n.y - t.y;
    const a = Math.hypot(r, h) || 1;
    r /= a;
    h /= a;
    const u = i.setup.edge - 8;
    i.put(i.sun.x + r * u, i.sun.y + h * u, -r * 9, -h * 9);
    const d = s ? i.bodies.filter(Pe) : [];
    if (d.length) {
      i.catchOn(d[Math.floor(Math.random() * d.length)]);
      this.dropping = true;
    }
    const f = this.leaving();
    const m = this.spot(t.x, t.y, new b());
    this.system = i;
    this.where = o ? "home" : "foreign";
    this.star = e;
    this.zoomTo(f, {
      out: false,
      ratio: ba,
      centre: this.spot(i.sun.x, i.sun.y, new b()),
      body: m,
    });
    this.cb.onWord({
      x: 0.5,
      y: 0.3,
      word: d.length ? "SPAT OUT SOMEWHERE!" : o ? "HOME STAR!" : "A NEW SUN!",
      kind: "pow",
    });
  }
  systemCamera(t) {
    const s = this.stage.camera;
    const e = this.system;
    const o = (J) => (t > 0 ? 1 - Math.exp(-t * J) : 1);
    const i = this.at;
    const n = this.plane;
    const r = s.position.clone().sub(i);
    const h = s.up.clone();
    this.rise = Math.max(0, this.rise - t / dl);
    const a = U.smoothstep(this.rise, 0, 1);
    const u = (J) => Math.hypot(J.x - e.x, J.y - e.y) - WorldState.reach(J);
    if (e.hooked) {
      this.focusOn = e.hooked.id;
    } else {
      let J = e.bodies[0];
      for (const Kt of e.bodies) {
        if (u(Kt) < u(J)) {
          J = Kt;
        }
      }
      const Ct = e.bodies.find((Kt) => Kt.id === this.focusOn);
      if (!Ct || u(J) < u(Ct) - 4) {
        this.focusOn = J.id;
      }
    }
    const d = e.bodies.find((J) => J.id === this.focusOn);
    const f = Math.hypot(e.vx, e.vy) || 1;
    const m = e.vx / f;
    const p = e.vy / f;
    let y = null;
    let x = Infinity;
    for (const J of e.bodies) {
      if (J === d) {
        continue;
      }
      const Ct = J.x - e.x;
      const Kt = J.y - e.y;
      const Ts = Math.hypot(Ct, Kt);
      const Os = (Ct * m + Kt * p) / Ts;
      if (Os < 0.5 || Ts > 45) {
        continue;
      }
      const $t = Ts * (1.6 - Os);
      if ($t < x) {
        x = $t;
        y = J;
      }
    }
    if ((y == null ? undefined : y.id) !== this.aheadOn) {
      this.aheadFor += t;
      if (this.aheadFor > 0.8) {
        this.aheadOn = (y == null ? undefined : y.id) ?? "";
        this.aheadFor = 0;
      }
    } else {
      this.aheadFor = 0;
    }
    const w = e.bodies.find((J) => J.id === this.aheadOn) ?? null;
    const g = e.setup.pace * 1.4;
    const M = e.x + e.vx * g;
    const z = e.y + e.vy * g;
    const k = 3 + f * 0.4 * e.setup.pace;
    let j = Math.min(e.x, M) - k;
    let E = Math.max(e.x, M) + k;
    let S = Math.min(e.y, z) - k;
    let L = Math.max(e.y, z) + k;
    const N = (J, Ct) => {
      j = Math.min(j, J.x - Ct);
      E = Math.max(E, J.x + Ct);
      S = Math.min(S, J.y - Ct);
      L = Math.max(L, J.y + Ct);
    };
    N(d, WorldState.reach(d) * 0.8);
    if (w) {
      N(w, WorldState.reach(w) * 0.6);
    }
    const F = (j + E) / 2;
    const $ = (S + L) / 2;
    const P =
      this.where === "galaxy"
        ? e.hooked === e.sun
          ? 21
          : 38
        : this.where === "cluster"
          ? 30
          : d.kind === "home"
            ? 34
            : 22;
    const V = Math.max(
      (Math.max(E - j, (L - S) / Math.max(0.6, s.aspect)) / 2) * 1.2,
      P,
    );
    if (!this.wide.set) {
      if (this.rise > 0) {
        this.calm.x = F;
        this.calm.y = $;
        this.calm.size = V;
      } else {
        this.calm.x = e.x;
        this.calm.y = e.y;
        this.calm.size = s.position.distanceTo(i) / this.unit / 2;
      }
      this.calm.vx = this.calm.vy = this.calm.vs = 0;
      this.wide.set = true;
    }
    const _ = this.calm;
    const D = (J, Ct, Kt, Ts) => {
      if (t <= 0) {
        return Ct;
      }
      const Os = 2 / Ts;
      const $t = Os * t;
      const $s = 1 / (1 + $t + $t * 0.48 * $t + $t * 0.235 * $t * $t);
      const to = J - Ct;
      const Bo = (_[Kt] + Os * to) * t;
      _[Kt] = (_[Kt] - Os * Bo) * $s;
      return Ct + (to + Bo) * $s;
    };
    _.x = D(_.x, F, "vx", 1.8);
    _.y = D(_.y, $, "vy", 1.8);
    _.size = D(_.size, V, "vs", 2.4);
    const ut = this.spot(_.x, _.y, new b());
    const nt = U.degToRad(Ni / 2);
    const Lt = (_.size * this.unit) / Math.tan(nt);
    const Mt = n.up.clone().applyAxisAngle(n.normal, this.swung);
    const st = n.normal.clone().addScaledVector(Mt, -0.55).normalize();
    this.wide.at.copy(ut).addScaledVector(st, Lt);
    this.wide.look.copy(ut);
    const Ft = Math.hypot(e.x, e.y) / e.home.r;
    const Bt = e.hooked === e.home ? 1 - U.smoothstep(Ft, 1.16, 1.75) : 0;
    this.dive += (Bt - this.dive) * o(4);
    const Pt = U.smootherstep(this.dive, 0, 1);
    const He = this.middle(new b());
    const Xt = i.clone().sub(He).normalize();
    const Is = new b(this.flight.vx, this.flight.vy, this.flight.vz);
    Is.addScaledVector(Xt, -Is.dot(Xt));
    if (Is.lengthSq() < 0.000001) {
      Is.set(0, 0, 1);
    }
    Is.normalize();
    const Ye = Is.clone()
      .multiplyScalar(-Math.cos(1))
      .addScaledVector(Xt, Math.sin(1))
      .multiplyScalar(8);
    const Me = this.wide.at.clone().sub(i);
    const Vo = Math.max(1, Me.length());
    const Ze = Math.exp(U.lerp(Math.log(Vo), Math.log(Ye.length()), Pt));
    const Xe = Me.normalize().lerp(Ye.clone().normalize(), Pt).normalize();
    const Ps = Math.exp(
      U.lerp(Math.log(Ze), Math.log(Math.max(1, r.length())), a),
    );
    const Ke = U.smoothstep(a, 0.7, 1);
    const Qe = 1 - U.smoothstep(a, 0.1, 0.5);
    const rn = r.normalize().clone().multiplyScalar(0.5).add(Xt);
    Xe.multiplyScalar(Qe)
      .addScaledVector(r, Ke)
      .addScaledVector(rn.normalize(), Math.max(0, 1 - Ke - Qe))
      .normalize()
      .multiplyScalar(Ps);
    s.position.copy(i).add(Xe);
    s.up.copy(Mt).lerp(Xt, Pt).lerp(h, a).normalize();
    this.tmp.copy(this.wide.look).lerp(i, Pt);
    if (a > 0) {
      this.tmp.lerp(i, 1 - Math.min(1, Ps / Ze));
      const J = U.smoothstep(1 - a, 0, 0.25) * U.smoothstep(a, 0, 0.35);
      this.tmp.addScaledVector(
        this.tmp2.copy(He).sub(i).normalize(),
        Ps * Math.tan(0.3) * J,
      );
    }
    s.lookAt(this.tmp);
    const ve = Ps + U.lerp(3400, 240, a) * this.unit;
    const Je = U.clamp(Ps * 0.01, 0.1, 1500);
    if (Math.abs(s.far - ve) > 10 || Math.abs(s.near - Je) > 0.05) {
      s.far = ve;
      s.near = Je;
      s.updateProjectionMatrix();
    }
  }
  wheel() {
    let t = 0;
    if (this.flight.y < 200 && TIME_PRESETS[this.time].name !== "Night") {
      this.thermals.columns.forEach((s, e) => {
        if (!s) {
          return;
        }
        const o = e % 2 ? 1 : -1;
        for (let i = 0; i < 3; i++) {
          const n = this.clock * 0.33 * o + i * 2.1 + e * 1.3;
          const r = s.r * (0.75 + i * 0.22);
          this.kites.put(
            t++,
            this.tmp.set(
              s.x + Math.cos(n) * r,
              CELL_HEIGHT - 7 - i * 6 + Math.sin(this.clock * 0.5 + i) * 1.2,
              s.z + Math.sin(n) * r,
            ),
            Math.atan2(-Math.sin(n) * o, Math.cos(n) * o),
            0,
            o * 0.45,
            4,
            this.clock * 2 + i,
            0.05,
          );
        }
      });
    }
    this.kites.show(t);
  }
  toSpace() {
    if (!this.devSpace) {
      return;
    }
    const t = this.flight;
    t.y = 705;
    t.vy = 200;
    t.vx = 0;
    t.vz = 20;
    t.away = true;
    t.air = 0;
    t.boost = 0;
    t.heap = 0;
    t.grounded = false;
    this.intro = 1;
    this.orbiters.arm();
    this.devSpace = null;
  }
  startAuto(t) {
    if (!(this.idle < 0) && !this.touched && !this.auto && !!va) {
      this.idle += t;
      if (!!er || !(this.idle < Ma)) {
        this.auto = new nh();
        this.idle = -1;
        this.cb.onAuto(true);
      }
    }
  }
  stopAuto() {
    if (this.auto) {
      this.auto = null;
      this.turningBy = 0;
      this.steer = this.joined ? 0 : -this.flight.yaw / PIGEON_PHYSICS.yaw;
      this.cb.onAuto(false);
    }
  }
  autoAsked(t) {
    const s = this.system;
    const e = s
      ? this.where === "galaxy" || this.where === "cluster"
        ? this.where
        : "system"
      : "valley";
    const o = this.auto.ask(t, {
      level: e,
      place:
        this.where === "cluster"
          ? "cluster"
          : this.where === "galaxy"
            ? this.galaxyId
            : this.star,
      flight: this.flight,
      system: s,
      busy: this.zoom.on || (s !== null && this.rise > 0.05),
    });
    if (o.jump === "launch") {
      this.launch();
    } else if (o.jump === "out" && s) {
      if (this.where === "galaxy") {
        this.toCluster();
      } else if (this.where !== "cluster") {
        this.toGalaxy();
      }
    } else if (o.jump === "in" && s) {
      if (this.where === "cluster") {
        this.dev.galaxyIn();
      } else if (this.where === "galaxy") {
        this.dev.star();
      } else if (o.target) {
        this.dev.dive(o.target);
      }
    }
    return {
      hold: o.hold,
      steer: o.steer,
    };
  }
  toValley() {
    const t = this.flight;
    const s = this.system !== null || t.y > 400;
    this.system = null;
    this.rise = 0;
    this.zoom.on = false;
    this.other = null;
    this.galaxy = null;
    this.galaxyId = "home";
    this.where = "home";
    this.star = this.ground.star;
    this.visited = false;
    this.pinned = false;
    this.joined = false;
    this.slung = 0;
    this.round = 0;
    this.above = 1;
    this.turnedTo = 0;
    this.yawBefore = 0;
    this.dive = 0;
    this.devSpace = null;
    this.devGalaxy = false;
    if (s) {
      t.x = this.bendAt.x;
      t.z = this.bendAt.z;
    }
    t.y = K(t.x, t.z) + 30;
    t.vx = 0;
    t.vy = 0;
    t.vz = PIGEON_PHYSICS.cruise;
    t.yaw = 0;
    t.away = false;
    t.air = 0;
    t.heap = 0;
    t.boost = 0;
    t.grounded = false;
    this.space.showMoon = this.ground.body === "verdance";
    this.sunLight.intensity = 1.5;
    this.setTime(this.time);
    this.cb.onSlings(0, false);
  }
  launch() {
    this.flight.blast();
    this.blasted();
  }
  blasted() {
    const t = this.flight;
    this.puff(6, 0.8);
    this.orbiters.arm();
    this.system = null;
    this.galaxy = null;
    this.galaxyId = "home";
    this.where = "home";
    this.visited = false;
    this.joined = false;
    this.pinned = false;
    this.moons.make();
    this.tmp.set(t.x, t.y + 0.22, t.z);
    this.cb.onWord(this.onScreen(this.tmp, "WHOOSH!", "pow"));
  }
  frame(t) {
    const s = this.stun > 0 ? t * 0.04 : t;
    this.stun -= t;
    this.jolt -= t;
    this.clock += s;
    if (this.pin) {
      this.flight.y = this.pin.y;
      this.flight.vy = this.pin.vy ?? 0;
    }
    this.startAuto(t);
    this.toSpace();
    this.climb(
      this.system
        ? this.stage.camera.position.distanceTo(this.middle(this.tmp)) - ws
        : this.flight.y,
    );
    this.moveLight(t);
    if (s > 0) {
      this.fly(s);
    }
    this.drift(s);
    this.place(s);
    this.flock.update(s, this.flight);
    const e = this.stage.camera;
    const o = this.flight;
    this.herd.update(s, e.position, this.at, 1 - smoothstep01((o.y - 90) / 90));
    this.cosmonauts.update(
      s,
      e.position,
      this.at,
      1 - smoothstep01((o.y - 90) / 90),
    );
    this.moonThings.update(
      s,
      e.position,
      this.at,
      1 - smoothstep01((o.y - 90) / 90),
    );
    const i = ["Dawn", "Day"].includes(TIME_PRESETS[this.time].name);
    this.balloons.on =
      this.ground.body === "verdance" && (i || this.balloonsAlways);
    this.balloons.update(
      s,
      e.position,
      this.at,
      1 - smoothstep01((o.y - 120) / 120),
    );
    {
      const m = e.getWorldDirection(this.tmp);
      const p = Math.hypot(m.x, m.z) || 1;
      this.ufo.update(
        s,
        this.at,
        {
          x: m.x / p,
          z: m.z / p,
        },
        zo * this.growth,
        !!this.system,
        !this.system &&
          this.ground.body === "verdance" &&
          TIME_PRESETS[this.time].name === "Night" &&
          o.y < 150,
      );
    }
    if (this.steads) {
      this.steads.update(s, e.position, 1 - smoothstep01((o.y - 90) / 90));
      const m = TIME_PRESETS[this.time].name;
      const p = m === "Night" ? 1 : m === "Dusk" ? 0.6 : m === "Dawn" ? 0.3 : 0;
      const y = this.steads.lamps;
      y.value += (p - y.value) * (1 - Math.exp(-t * 1.5));
    }
    this.flecks.update(s, e, K);
    this.thermals.update(s, e, o.y < 170);
    this.wheel();
    this.starlings.update(
      s,
      TIME_PRESETS[this.time].name === "Dusk" && o.y < 220,
      o,
    );
    const n = this.wide.set && this.system ? this.wide.look : this.at;
    const r = this.drawn("system");
    const h = 1 - U.smootherstep(this.rise, 0, 0.8);
    const a = U.smootherstep(this.slung, 0, 1) * h;
    this.moons.update(
      s,
      (r == null ? undefined : r.system) ?? null,
      (r == null ? undefined : r.place) ?? this.spot,
      this.at,
      e,
      ((r == null ? undefined : r.unit) ?? this.unit) *
        ((r == null ? undefined : r.scale) ?? 1),
      {
        star: (r == null ? undefined : r.star) ?? "home",
        points: ((r == null ? undefined : r.shown.points) ?? 1) * a,
        marks:
          ((r == null ? undefined : r.shown.marks) ?? 1) * (1 - this.dive) * h,
        standIn: this.zoom.on,
        look: n,
      },
    );
    const u = this.drawn("galaxy");
    this.galaxyView.update(
      s,
      (u == null ? undefined : u.system) ?? null,
      (u == null ? undefined : u.place) ?? this.spot,
      this.at,
      e,
      n,
      u == null ? undefined : u.shown,
    );
    const d = this.drawn("cluster");
    this.clusterView.update(
      s,
      (d == null ? undefined : d.system) ?? null,
      (d == null ? undefined : d.place) ?? this.spot,
      this.at,
      e,
      n,
      d == null ? undefined : d.shown,
      this.zoom.on && this.zoomBody
        ? {
            id: this.zoomBody,
            show: this.zoom.outerBody,
          }
        : null,
    );
    const f = this.orbiters.update(s, o, this.out.value);
    if (f) {
      this.orbiters.where(f, this.tmp);
      if (f === "sheep") {
        o.vy = Math.max(o.vy, 0) + 34;
        this.squashV += 9;
        this.flecks.burst(
          16,
          this.tmp,
          this.tmp2.set(o.vx, o.vy * 0.3, o.vz),
          6,
          () => ({
            colour: Aa,
            size: 0.11 + Math.random() * 0.12,
            life: 2.5 + Math.random() * 2,
            drag: 0.6,
            fall: 0,
          }),
        );
      } else {
        this.puff(6, 0.7);
        if (!PREFERS_REDUCED_MOTION) {
          this.jolt = ki * 0.7;
        }
      }
      this.cb.onWord(
        this.onScreen(this.tmp, f === "sheep" ? "BOING!" : "BONK!", "pow"),
      );
    }
    this.lightning.update(
      s,
      e,
      !this.system && this.ground.body === "tempest" && o.y < 400,
      {
        x: Math.sin(o.yaw),
        z: Math.cos(o.yaw),
      },
      Mi,
      K,
    );
    if (this.flashEl) {
      this.flashEl.style.opacity = (this.lightning.flash * 0.45).toFixed(3);
    }
    this.fireflies.update(
      s,
      e,
      {
        x: Math.sin(o.yaw),
        z: Math.cos(o.yaw),
      },
      (TIME_PRESETS[this.time].stars ?? 0) *
        this.meadow.sward.value *
        Math.min(1, this.biome.blade * 2),
    );
    if (!this.pinned) {
      this.bendAt.copy(e.position);
    }
    this.bendAt.y = e.position.y;
    this.meadow.update(s, this.bendAt, {
      x: Math.sin(o.yaw),
      z: Math.cos(o.yaw),
    });
    if (this.system) {
      this.spot(this.system.sun.x, this.system.sun.y, io.value);
      this.light.sun.copy(io.value).sub(this.middle(this.tmp)).normalize();
      this.applyLight();
      if (r) {
        r.place(r.system.sun.x, r.system.sun.y, io.value);
      }
    } else {
      io.value.copy(this.light.sun).multiplyScalar(1000000);
    }
    this.space.airShows.value = this.system
      ? (1 - this.dive) * U.smoothstep(1 - this.rise, 0.05, 0.75)
      : 0;
    this.sea.update(s, e.position, e.far);
    this.space.starShow.value = 1 - a;
    if (this.system) {
      this.sea.stars.value *= 1 - a;
    }
    this.space.update(s, e, e.far);
    if (this.system && (this.where !== "home" || this.zoom.on)) {
      this.space.group.visible = false;
      this.meadow.land.visible = false;
      this.meadow.grass.visible = false;
      this.meadow.trees.visible = false;
    } else {
      this.meadow.land.visible = true;
      this.meadow.trees.visible = true;
    }
    this.factsIn -= t;
    if (this.factsIn <= 0) {
      this.factsIn = 0.15;
      this.cb.onFacts({
        height: Math.max(0, o.y - o.ground),
        speed: o.speed * 3.6,
        best: this.best,
      });
    }
  }
  dispose() {
    var t;
    var s;
    this.stop();
    for (const e of this.removers) {
      e();
    }
    this.sea.dispose();
    this.meadow.dispose();
    this.space.dispose();
    this.herd.dispose();
    if ((t = this.steads) != null) {
      t.dispose();
    }
    this.cosmonauts.dispose();
    this.moonThings.dispose();
    this.balloons.dispose();
    this.ufo.dispose();
    this.flecks.dispose();
    this.thermals.dispose();
    this.fireflies.dispose();
    this.kites.dispose();
    this.starlings.dispose();
    this.orbiters.dispose();
    this.moons.dispose();
    this.streak.dispose();
    for (const e of [...this.vapour, this.flame, this.fire]) {
      e.dispose();
    }
    this.lightning.dispose();
    if ((s = this.flashEl) != null) {
      s.remove();
    }
    this.bird.dispose();
    this.flock.dispose();
    for (const e of this.owned) {
      e.dispose();
    }
  }
}
const DEBUG_MODE =
  typeof location !== "undefined" &&
  /[?&]debug\b/.test(location.search + location.hash);
const Ia = Object.keys(LAND_PRESETS);
const bl = [
  "spiral",
  "barred",
  "flocculent",
  "elliptical",
  "lenticular",
  "ring",
  "irregular",
  "starburst",
];
const Ml = {
  position: "absolute",
  top: 64,
  right: 12,
  zIndex: 40,
  width: 248,
  padding: "10px 12px",
  borderRadius: 10,
  background: "rgba(14, 18, 38, 0.82)",
  backdropFilter: "blur(6px)",
  border: "1px solid rgba(255, 255, 255, 0.14)",
  color: "#e8ecf8",
  font: "12px/1.35 ui-sans-serif, system-ui, sans-serif",
  pointerEvents: "auto",
};
const ce = {
  margin: "8px 0 4px",
  fontSize: 10,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  opacity: 0.6,
};
const ue = {
  display: "flex",
  flexWrap: "wrap",
  gap: 4,
};
const vl = {
  padding: "3px 7px",
  borderRadius: 6,
  border: "1px solid rgba(255, 255, 255, 0.18)",
  background: "rgba(255, 255, 255, 0.07)",
  color: "inherit",
  font: "inherit",
  cursor: "pointer",
};
function DebugPanel({ scene: l }) {
  const [t, s] = Y.useState("");
  const [e, o] = Y.useState(false);
  const [i, n] = Y.useState(true);
  Y.useEffect(() => {
    const a = setInterval(() => {
      if (!l) {
        return;
      }
      const u = l.dev.now();
      s(
        `${u.where} · ${u.galaxy} · ${u.world}${u.ground.star !== "home" ? ` (round ${u.ground.star})` : ""} · ${u.time}`,
      );
    }, 400);
    return () => clearInterval(a);
  }, [l]);
  if (!l) {
    return null;
  }
  const r = () => (e ? `star${Math.floor(Math.random() * 150)}` : "home");
  const h = (a, u, d) =>
    v.jsx(
      "button",
      {
        type: "button",
        style: vl,
        title: d,
        onPointerDown: (f) => f.stopPropagation(),
        onClick: (f) => {
          f.stopPropagation();
          f.currentTarget.blur();
          u();
        },
        children: a,
      },
      a,
    );
  return v.jsxs("div", {
    style: Ml,
    onPointerDown: (a) => a.stopPropagation(),
    onKeyDown: (a) => a.stopPropagation(),
    children: [
      v.jsxs("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
        },
        children: [
          v.jsx("strong", {
            children: "Debug",
          }),
          h(i ? "hide" : "show", () => n(!i)),
        ],
      }),
      i &&
        v.jsxs(v.Fragment, {
          children: [
            v.jsx("div", {
              style: ce,
              children: "Land in the valley of",
            }),
            v.jsx("div", {
              style: ue,
              children: Ia.map((a) =>
                h(LAND_PRESETS[a].name, () => l.dev.world(a, r())),
              ),
            }),
            v.jsxs("label", {
              style: {
                display: "flex",
                gap: 6,
                marginTop: 6,
              },
              children: [
                v.jsx("input", {
                  type: "checkbox",
                  checked: e,
                  onChange: (a) => o(a.target.checked),
                }),
                "round another star (its own colours, its own hills)",
              ],
            }),
            v.jsx("div", {
              style: ce,
              children: "Fly in from space onto",
            }),
            v.jsx("div", {
              style: ue,
              children: Ia.map((a) =>
                h(
                  LAND_PRESETS[a].name,
                  () => l.dev.dive(a),
                  "Out to the solar system if need be, then straight into it",
                ),
              ),
            }),
            v.jsx("div", {
              style: ce,
              children: "Go",
            }),
            v.jsxs("div", {
              style: ue,
              children: [
                h("Space", () => l.dev.space(), "The climb off the planet"),
                h("Galaxy", () => l.dev.galaxy()),
                h("A star", () => l.dev.star(), "Into a random star"),
                h("Cluster", () => l.dev.cluster(), "Out past the galaxy"),
                h("A galaxy", () => l.dev.galaxyIn(), "Into a random galaxy"),
                h("Valley", () =>
                  l.dev.world(l.dev.now().ground.body, l.dev.now().ground.star),
                ),
              ],
            }),
            v.jsx("div", {
              style: ce,
              children: "Into a galaxy that's",
            }),
            v.jsx("div", {
              style: ue,
              children: bl.map((a) =>
                h(a, () => l.dev.galaxyOf(a), `A ${a} galaxy`),
              ),
            }),
            v.jsx("div", {
              style: ce,
              children: "Show me",
            }),
            v.jsx("div", {
              style: ue,
              children: fl.map((a) =>
                h(
                  a,
                  () => l.dev.show(a),
                  {
                    cosmonaut:
                      "On Pale: one walking, footprints behind, by a flag",
                    rover: "On Pale: a rover and its tracks (springy)",
                    lander: "On Pale: an old lander, its light blinking (hard)",
                    scarecrow:
                      "On home: to the nearest homestead with one (press again if it was still being made)",
                    pump: "On home: to the nearest homestead with a wind pump (press again if need be)",
                    balloon: "On home by day: a balloon ahead",
                    ufo: "Out in space: the saucer comes to follow",
                    cow: "On home at night: a cow beamed up ahead",
                  }[a],
                ),
              ),
            }),
            v.jsx("div", {
              style: ce,
              children: "Time",
            }),
            v.jsx("div", {
              style: ue,
              children: TIME_PRESETS.map((a, u) =>
                h(a.name, () => l.dev.time(u)),
              ),
            }),
            v.jsx("div", {
              style: {
                marginTop: 8,
                opacity: 0.7,
              },
              children: t,
            }),
          ],
        }),
    ],
  });
}
function EditPanel({ read: l }) {
  const t = Y.useRef(null);
  const [s, e] = Y.useState(() => l() !== null);
  const o = Y.useRef(l);
  o.current = l;
  Y.useEffect(() => {
    let i = 0;
    let n = s;
    const r = () => {
      i = requestAnimationFrame(r);
      const h = o.current();
      if ((h !== null) !== n) {
        e((n = h !== null));
      }
      if (h !== null && t.current) {
        t.current.style.transform = `scaleX(${h})`;
      }
    };
    i = requestAnimationFrame(r);
    return () => cancelAnimationFrame(i);
  }, []);
  return v.jsxs("p", {
    className: `pigeon__auto-in${s ? "" : " is-gone"}`,
    role: "progressbar",
    children: [
      v.jsx("b", {
        children: "Hands off?",
      }),
      v.jsx("span", {
        children: "The auto pigeon takes over in",
      }),
      v.jsx("span", {
        className: "pigeon__auto-in-bar",
        children: v.jsx("i", {
          ref: t,
        }),
      }),
    ],
  });
}
function HowToPlay({ gone: l, autoIn: t }) {
  return v.jsxs("div", {
    className: `pigeon__how${l ? " is-gone" : ""}`,
    "aria-hidden": l,
    children: [
      v.jsx("h2", {
        className: "pigeon__how-title",
        children: "How to be a pigeon",
      }),
      v.jsxs("ol", {
        className: "pigeon__panels",
        children: [
          v.jsxs("li", {
            children: [
              v.jsx("b", {
                className: "pigeon__shout",
                children: "Hold!",
              }),
              v.jsxs("span", {
                className: "pigeon__keys pigeon__keys--desk",
                "aria-hidden": "true",
                children: [
                  v.jsx("kbd", {
                    className: "pigeon__space",
                    children: "Space",
                  }),
                  v.jsx("i", {
                    children: "or",
                  }),
                  v.jsxs("svg", {
                    className: "pigeon__mouse",
                    viewBox: "0 0 22 32",
                    children: [
                      v.jsx("rect", {
                        x: "1.5",
                        y: "1.5",
                        width: "19",
                        height: "29",
                        rx: "9.5",
                      }),
                      v.jsx("path", {
                        className: "is-lit",
                        d: "M11 2.2A8.8 8.8 0 0 0 2.2 11v3H11Z",
                      }),
                      v.jsx("path", {
                        d: "M11 2v12M2 14h18",
                      }),
                    ],
                  }),
                ],
              }),
              v.jsx("span", {
                className: "pigeon__keys pigeon__keys--touch",
                "aria-hidden": "true",
                children: v.jsxs("svg", {
                  className: "pigeon__finger",
                  viewBox: "0 0 32 32",
                  children: [
                    v.jsx("circle", {
                      cx: "16",
                      cy: "16",
                      r: "13",
                    }),
                    v.jsx("circle", {
                      className: "is-lit",
                      cx: "16",
                      cy: "16",
                      r: "6.5",
                    }),
                  ],
                }),
              }),
              v.jsx("span", {
                className: "pigeon__says",
                children: "Fold your wings and dive",
              }),
            ],
          }),
          v.jsxs("li", {
            children: [
              v.jsx("b", {
                className: "pigeon__shout",
                children: "Let go!",
              }),
              v.jsx("span", {
                className: "pigeon__keys",
                "aria-hidden": "true",
                children: v.jsxs("svg", {
                  className: "pigeon__swoop",
                  viewBox: "0 0 56 32",
                  children: [
                    v.jsx("path", {
                      d: "M3 5C10 30 30 34 49 8",
                    }),
                    v.jsx("path", {
                      d: "M40 7.5 49.5 7 50 17",
                    }),
                  ],
                }),
              }),
              v.jsx("span", {
                className: "pigeon__says",
                children: "Ride up the far side and get flung",
              }),
            ],
          }),
          v.jsxs("li", {
            children: [
              v.jsx("b", {
                className: "pigeon__shout",
                children: "Steer",
              }),
              v.jsxs("span", {
                className: "pigeon__keys pigeon__keys--desk",
                "aria-hidden": "true",
                children: [
                  v.jsx("kbd", {
                    children: "←",
                  }),
                  v.jsx("kbd", {
                    children: "→",
                  }),
                ],
              }),
              v.jsx("span", {
                className: "pigeon__keys pigeon__keys--touch",
                "aria-hidden": "true",
                children: v.jsx("svg", {
                  className: "pigeon__swoop",
                  viewBox: "0 0 56 32",
                  children: v.jsx("path", {
                    d: "M22 16H5M11 9.5 4.5 16 11 22.5M34 16h17M45 9.5 51.5 16 45 22.5",
                  }),
                }),
              }),
              v.jsxs("span", {
                className: "pigeon__says",
                children: [
                  v.jsx("span", {
                    className: "pigeon__keys--desk",
                    children: "Arrows or the pointer",
                  }),
                  v.jsx("span", {
                    className: "pigeon__keys--touch",
                    children: "Hold to one side",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      v.jsxs("ul", {
        className: "pigeon__tips",
        children: [
          v.jsxs("li", {
            children: [
              v.jsxs("svg", {
                viewBox: "-12 -12 24 24",
                "aria-hidden": "true",
                children: [
                  v.jsx("circle", {
                    className: "is-fill",
                    r: "5",
                  }),
                  v.jsx("path", {
                    d: "M0-10v2.6M0 7.4V10M-10 0h2.6M7.4 0H10M-7 -7l1.9 1.9M5.1 5.1 7 7M-7 7l1.9-1.9M5.1-5.1 7-7",
                  }),
                ],
              }),
              v.jsxs("span", {
                children: [
                  v.jsx("em", {
                    children: "3",
                  }),
                  " swoops in a row: the day moves on",
                ],
              }),
            ],
          }),
          v.jsxs("li", {
            children: [
              v.jsxs("svg", {
                viewBox: "-12 -12 24 24",
                "aria-hidden": "true",
                children: [
                  v.jsx("path", {
                    className: "is-paper",
                    d: "M-7 1.5a3 3 0 0 1 1-5.6 3.4 3.4 0 0 1 6-1.4 3.2 3.2 0 0 1 5.2 2 3 3 0 0 1-.8 5.6 3 3 0 0 1-5 1.4 3.2 3.2 0 0 1-5.4-.2 2.4 2.4 0 0 1-1-1.8Z",
                  }),
                  v.jsx("path", {
                    d: "M-4.5 4.8v4M3 4.8v4",
                  }),
                  v.jsx("ellipse", {
                    className: "is-ink",
                    cx: "7.2",
                    cy: "-2.4",
                    rx: "2.6",
                    ry: "2",
                  }),
                ],
              }),
              v.jsxs("span", {
                children: [
                  "Sheep are springy. ",
                  v.jsx("em", {
                    children: "Boing!",
                  }),
                ],
              }),
            ],
          }),
          v.jsxs("li", {
            children: [
              v.jsxs("svg", {
                viewBox: "-12 -12 24 24",
                "aria-hidden": "true",
                children: [
                  v.jsx("path", {
                    className: "is-fill",
                    d: "M2-10 8-3 1 4-5-3Z",
                  }),
                  v.jsx("path", {
                    d: "M1 4C0 7-3 6-4 8.5s-3 2-4 2.5",
                  }),
                  v.jsx("path", {
                    d: "M-6 6.5 -4 8.5M-9 9.5l1.5 1.5",
                  }),
                ],
              }),
              v.jsx("span", {
                children: "Kites wheel where the air rises",
              }),
            ],
          }),
          v.jsxs("li", {
            children: [
              v.jsxs("svg", {
                viewBox: "-12 -12 24 24",
                "aria-hidden": "true",
                children: [
                  v.jsx("path", {
                    className: "is-fill",
                    d: "M4-9c3 1 4 4 3 7L1 4l-4-4 6-6Z",
                  }),
                  v.jsx("path", {
                    d: "M-3 0-6 0-2-4M1 4v3l4-4M-3 4l-5 5M-5 2l-4 3M0 6l-3 4",
                  }),
                ],
              }),
              v.jsxs("span", {
                children: [
                  v.jsx("em", {
                    children: "5",
                  }),
                  " in a row: off the planet!",
                ],
              }),
            ],
          }),
        ],
      }),
      v.jsxs("p", {
        className: "pigeon__space-tip",
        children: [
          v.jsxs("svg", {
            viewBox: "0 0 40 24",
            "aria-hidden": "true",
            children: [
              v.jsx("ellipse", {
                className: "is-ring",
                cx: "20",
                cy: "12",
                rx: "17",
                ry: "9.5",
              }),
              v.jsx("circle", {
                className: "is-fill",
                cx: "20",
                cy: "12",
                r: "5.5",
              }),
              v.jsx("path", {
                className: "is-path",
                d: "M34 5.5C38 2 39 1 39.5 0.5",
              }),
            ],
          }),
          v.jsxs("span", {
            children: [
              v.jsx("b", {
                children: "In space:",
              }),
              " hold to swing round the nearest world, let go to fling off it, or keep holding to land on it; out among the stars, hold round one to go in",
            ],
          }),
        ],
      }),
      t &&
        v.jsx(EditPanel, {
          read: t,
        }),
    ],
  });
}
function or(l, t, s, e = 0.12) {
  const o = [];
  for (let i = 0; i < l * 2; i++) {
    const n = (i / (l * 2)) * Math.PI * 2;
    const r = i % 2 ? s : t * (1 - e * ((i * 7) % 3) * 0.5);
    o.push(`${(Math.cos(n) * r).toFixed(1)},${(Math.sin(n) * r).toFixed(1)}`);
  }
  return o.join(" ");
}
or(11, 30, 21);
const Sl = or(9, 15, 10.5, 0.1);
function useAutoHide(l, t = 900) {
  const [s, e] = Y.useState(false);
  const o = Y.useRef(l);
  Y.useEffect(() => {
    if (Object.is(o.current, l)) {
      return;
    }
    o.current = l;
    e(true);
    const i = setTimeout(() => e(false), t);
    return () => clearTimeout(i);
  }, [l, t]);
  return s;
}
function Nl({ what: l }) {
  return v.jsxs("span", {
    className: "pigeon-loading",
    children: [
      l,
      v.jsxs("span", {
        className: "pigeon-loading__dots",
        "aria-hidden": "true",
        children: [
          v.jsx("i", {
            children: ".",
          }),
          v.jsx("i", {
            children: ".",
          }),
          v.jsx("i", {
            children: ".",
          }),
        ],
      }),
    ],
  });
}
function SwoopCounter({ i: l }) {
  if (l === 3) {
    return v.jsxs("svg", {
      viewBox: "-12 -12 24 24",
      "aria-hidden": "true",
      children: [
        v.jsx("path", {
          className: "is-fill",
          d: "M3.5-7.5A8 8 0 1 0 7 4 6.5 6.5 0 0 1 3.5-7.5Z",
        }),
        v.jsx("path", {
          className: "is-star",
          d: "M7-8l.9 2 2 .9-2 .9L7-2.2l-.9-2-2-.9 2-.9Z",
        }),
      ],
    });
  }
  if (l === 1) {
    return v.jsxs("svg", {
      viewBox: "-12 -12 24 24",
      "aria-hidden": "true",
      children: [
        v.jsx("circle", {
          className: "is-fill",
          r: "5",
        }),
        v.jsx("path", {
          d: "M0-10v2.6M0 7.4V10M-10 0h2.6M7.4 0H10M-7 -7l1.9 1.9M5.1 5.1 7 7M-7 7l1.9-1.9M5.1-5.1 7-7",
        }),
      ],
    });
  }
  const t = l === 0;
  return v.jsxs("svg", {
    viewBox: "-12 -12 24 24",
    "aria-hidden": "true",
    children: [
      v.jsx("path", {
        className: "is-fill",
        d: "M-6 4A6 6 0 0 1 6 4Z",
      }),
      v.jsx("path", {
        d: "M-10.5 4h21M0-5.5v-2.5M-6.5-2.8-8.2-4.5M6.5-2.8 8.2-4.5",
      }),
      v.jsx("path", {
        d: t ? "M0 9.5V6.5M-2 8.5 0 6.5 2 8.5" : "M0 6.5v3M-2 7.5 0 9.5 2 7.5",
      }),
    ],
  });
}
function Hud({
  height: l,
  speed: t,
  highest: s,
  mostSlings: e = 0,
  times: o,
  time: i,
  inSpace: n = false,
}) {
  const r = useAutoHide(s, 1100);
  const h = useAutoHide(e, 1600);
  return v.jsxs("div", {
    className: `pigeon-dash${n ? " is-space" : ""}`,
    children: [
      v.jsxs("dl", {
        className: "pigeon-dash__figs",
        children: [
          v.jsxs("div", {
            children: [
              v.jsx("dt", {
                children: "Height",
              }),
              v.jsx("dd", {
                children: l,
              }),
            ],
          }),
          v.jsxs("div", {
            children: [
              v.jsx("dt", {
                children: "Speed",
              }),
              v.jsx("dd", {
                children: t,
              }),
            ],
          }),
          v.jsxs("div", {
            className: r ? "is-new" : "",
            children: [
              v.jsx("dt", {
                children: "Highest",
              }),
              v.jsx("dd", {
                children: s,
              }),
            ],
          }),
          (n || e > 0) &&
            v.jsxs("div", {
              className: `pigeon-dash__slings${h ? " is-new" : ""}`,
              children: [
                v.jsx("dt", {
                  children: "Most slings",
                }),
                v.jsx("dd", {
                  children: e,
                }),
              ],
            }),
        ],
      }),
      v.jsx("span", {
        className: "pigeon-dash__sep",
        "aria-hidden": "true",
      }),
      v.jsxs("div", {
        className: "pigeon-dash__day",
        children: [
          v.jsx("ol", {
            "aria-label": `Time of day: ${o[i]}`,
            children: o.map((a, u) =>
              v.jsxs(
                "li",
                {
                  className: u === i ? "is-on" : "",
                  "aria-current": u === i ? "step" : undefined,
                  title: a,
                  children: [
                    u === i &&
                      v.jsx(
                        "svg",
                        {
                          className: "pigeon-dash__burst",
                          viewBox: "-17 -17 34 34",
                          children: v.jsx("polygon", {
                            points: Sl,
                          }),
                        },
                        i,
                      ),
                    v.jsx(SwoopCounter, {
                      i: u,
                    }),
                  ],
                },
                a,
              ),
            ),
          }),
          v.jsx(
            "span",
            {
              className: "pigeon-dash__now",
              "aria-hidden": "true",
              children: o[i],
            },
            i,
          ),
        ],
      }),
    ],
  });
}
function Ol(l) {
  const [s, e] = Y.useState(0);
  Y.useEffect(() => {}, [null]);
  return l;
}
function jl({ read: l }) {
  const [t, s] = Y.useState(null);
  const e = Y.useRef(null);
  const o = Y.useRef(null);
  const i = Y.useRef(l);
  i.current = l;
  Y.useEffect(() => {
    let n = 0;
    let r = null;
    let h = 0;
    let a = 0;
    const u = (d) => {
      var m;
      var p;
      var y;
      var x;
      n = requestAnimationFrame(u);
      const f = i.current();
      if (f && f.k < 1) {
        h = 0;
        a = f.k;
        if (f.what !== r) {
          s((r = f.what));
        }
        if (e.current) {
          e.current.style.transform = `scaleX(${f.k})`;
        }
        if ((m = o.current) != null) {
          m.classList.remove("is-gone");
        }
      } else if (r !== null) {
        if (h) {
          if (d - h > 400) {
            if ((x = o.current) != null) {
              x.classList.remove("is-done");
            }
            s((r = null));
          }
        } else {
          h = d;
          const w = !!f || a > 0.85;
          if (w && e.current) {
            e.current.style.transform = "scaleX(1)";
          }
          if ((p = o.current) != null) {
            p.classList.toggle("is-done", w);
          }
          if ((y = o.current) != null) {
            y.classList.add("is-gone");
          }
        }
      }
    };
    n = requestAnimationFrame(u);
    return () => cancelAnimationFrame(n);
  }, []);
  if (t === null) {
    return null;
  } else {
    return v.jsxs("div", {
      className: "pigeon-hold",
      ref: o,
      role: "progressbar",
      "aria-label": t,
      children: [
        v.jsxs("span", {
          className: "pigeon-hold__what",
          children: ["Hold on… ", t],
        }),
        v.jsx("span", {
          className: "pigeon-hold__bar",
          children: v.jsx("i", {
            ref: e,
          }),
        }),
      ],
    });
  }
}
const El = TIME_PRESETS.map((l) => l.name);
function formatHeight(l) {
  const t = Math.min(
    l < 150 ? l : Math.exp((l - 150) / 135) * 150,
    149600000000,
  );
  if (t < 1000) {
    return `${Math.round(t)} m`;
  } else if (t >= 10000000000) {
    return `${(t / 149600000000).toFixed(2)} AU`;
  } else if (t >= 1000000000) {
    return `${Math.round(t / 1000000000)}M km`;
  } else if (t >= 10000000) {
    return `${Math.round(t / 1000).toLocaleString("en")} km`;
  } else {
    return `${t < 10000 ? (t / 1000).toFixed(1) : Math.round(t / 1000)} km`;
  }
}
function HomingDemo() {
  const l = Y.useRef(null);
  const [t, s] = Y.useState(null);
  const [e, o] = Y.useState(false);
  const [i, n] = Y.useState(null);
  const [r, h] = Y.useState(0);
  const [a, u] = Y.useState(0);
  const [d, f] = Y.useState(false);
  const [m, p] = Y.useState(0);
  const [y, x] = Y.useState([]);
  const w = Y.useRef(0);
  Y.useEffect(() => {
    var F;
    if ((F = document.fonts) != null) {
      F.load("80px Bangers");
    }
  }, []);
  const [g, M] = Y.useState(false);
  const [z, k] = Y.useState(false);
  const [j, E] = Y.useState(Ls);
  const { mount: S, error: L } = Or(
    {
      bloom: {
        strength: 0.25,
        radius: 0.6,
        threshold: 1.6,
      },
      fov: To,
      far: 1800,
      maxPixelRatio: nl,
    },
    (F) => {
      const $ = new xl(F, {
        onReady: () => o(true),
        onFacts: n,
        onSwoops: h,
        onSlings: (P, V) => {
          u(P);
          f(V);
          p((_) => Math.max(_, P));
        },
        onFlaps: () => {},
        onWord: (P) =>
          x((V) => {
            const _ = {
              id: ++w.current,
              ...P,
            };
            const D = isLongWord(P);
            return [...V.filter((ut) => isLongWord(ut) !== D).slice(-1), _];
          }),
        onTime: E,
        onInput: () => M(true),
        onAuto: k,
      });
      l.current = $;
      s($);
      return () => {
        $.dispose();
        l.current = null;
        s(null);
      };
    },
  );
  const N = Ol({
    swoops: r,
    time: j,
    slings: a,
    inSpace: d,
    mostSlings: m,
  });
  return v.jsxs(jr, {
    slug: "homing",
    stage: S,
    error: L,
    loading: e
      ? null
      : v.jsx(Nl, {
          what: "Raising the clouds",
        }),
    coach: (F) =>
      e &&
      !_o &&
      !DEBUG_MODE &&
      v.jsx(HowToPlay, {
        gone: F,
        autoIn: () => {
          var $;
          return (($ = l.current) == null ? undefined : $.autoIn) ?? null;
        },
      }),
    touched: g || z,
    dockLabel: "Homing",
    dock: v.jsx(Hud, {
      height: i ? formatHeight(i.height) : "…",
      speed: i ? `${Math.round(i.speed)} km/h` : "…",
      highest: i ? formatHeight(i.best) : "…",
      mostSlings: N.mostSlings,
      times: El,
      time: N.time,
      inSpace: N.inSpace,
    }),
    children: [
      N.inSpace &&
        v.jsx("i", {
          className: "pigeon-space",
          hidden: true,
        }),
      z && v.jsx(AutoPigeonNotice, {}),
      e &&
        v.jsx(jl, {
          read: () => {
            var F;
            return ((F = l.current) == null ? undefined : F.entering) ?? null;
          },
        }),
      y.map((F) =>
        v.jsx(
          CrashCaption,
          {
            ...F,
          },
          F.id,
        ),
      ),
      DEBUG_MODE &&
        e &&
        v.jsx(DebugPanel, {
          scene: t,
        }),
    ],
  });
}
export { HomingDemo as default };
