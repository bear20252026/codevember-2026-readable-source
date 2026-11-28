/*
 * Codevember 2026 · Glass worlds · semantic naming layer
 * Original production module: glass-CpAcbh5U.js
 * Original SHA-256: 98d75c638387e1e14b7470c2abebdd7097ea8d511dc96448412dd12c395b06ee
 * This is NOT a reconstruction. It is the published build, deobfuscated,
 * formatted and given 15 top-level aliases.
 * Local compiler names remain. No business logic, numeric data, strings,
 * asset URLs, statement order or rendering code was changed.
 * Byte-for-byte original: originals/glass-CpAcbh5U.js.
 */
var nativeDefineProperty = Object.defineProperty;
var definePropertyValue = (t, e, i) =>
  e in t
    ? nativeDefineProperty(t, e, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: i,
      })
    : (t[e] = i);
var defineField = (t, e, i) =>
  definePropertyValue(t, typeof e != "symbol" ? e + "" : e, i);
import {
  ds as ue,
  dB as fe,
  C as D,
  dC as pe,
  a6 as x,
  dD as ke,
  cr as J,
  dE as ge,
  r as M,
  aV as ye,
  b as we,
  dF as T,
  j as m,
  aW as be,
  bb as j,
  bc as I,
  bd as O,
  bZ as ve,
  c$ as Se,
} from "./codevember-DZnWM2p0.js";
import { i as oe } from "./device-BjAlnH9D.js";
import { c as xe } from "./surface-maker-Ckf5nmvY.js";
const Me = (t) => {
  let e = (t * 2654435761) >>> 0 || 1;
  return () => {
    e = (e + 1831565813) >>> 0;
    let i = e;
    i = Math.imul(i ^ (i >>> 15), i | 1);
    i ^= i + Math.imul(i ^ (i >>> 7), i | 61);
    return ((i ^ (i >>> 14)) >>> 0) / 4294967296;
  };
};
const FLUID_KINDS = [
  "magma",
  "water",
  "ink",
  "mercury",
  "acid",
  "honey",
  "oil",
];
const FLUID_DENSITY = {
  magma: 3,
  water: 3,
  ink: 2,
  mercury: 1.5,
  acid: 1.5,
  honey: 1,
  oil: 1,
};
const Fe = [
  ["mercury", "water"],
  ["water", "oil"],
  ["mercury", "magma"],
  ["honey", "water"],
  ["honey", "oil"],
  ["acid", "ink"],
  ["acid", "oil"],
  ["mercury", "honey", "oil"],
  ["mercury", "water", "oil"],
  ["honey", "water", "oil"],
  ["mercury", "acid", "ink"],
  ["honey", "acid", "oil"],
];
const Ce = {
  magma: "#ff6a24",
  water: "#2fb7d6",
  mercury: "#d9dee7",
  acid: "#8cff4a",
  honey: "#f0a22a",
  oil: "#3a3550",
};
const Ee = {
  magma: "#5a1a10",
  water: "#0e3a5c",
  mercury: "#2a3446",
  acid: "#16401a",
  honey: "#4a2a0a",
  oil: "#241c3a",
};
const Ne = {
  magma:
    "Molten rock in a shell of glass, crusting over as it cools and splitting open where it turns.",
  water:
    "A small sea sealed in glass. Shake it and the waves run round the hollow; it settles level whichever way it’s turned.",
  mercury:
    "Quicksilver: heavy, quick and bright, holding the room’s lights in its surface.",
  acid: "Something that glows, bubbles rising through it, lighting the glass green.",
  honey:
    "Thick, slow and warm. Turn the glass and it barely moves, then creeps back to level long after.",
  oil: "Black oil, a rainbow in its surface where the light lies on it.",
};
const GLASS_TINTS = [
  {
    name: "Clear",
    tint: "#ffffff",
    absorb: [4, 8],
  },
  {
    name: "Clear",
    tint: "#f4fbff",
    absorb: [3, 6],
  },
  {
    name: "Sea glass",
    tint: "#9fe8d8",
    absorb: [0.8, 1.6],
  },
  {
    name: "Smoke",
    tint: "#9aa0aa",
    absorb: [0.9, 1.6],
  },
  {
    name: "Amber",
    tint: "#ffc77a",
    absorb: [0.9, 1.8],
  },
  {
    name: "Cobalt",
    tint: "#7fa4ff",
    absorb: [0.8, 1.5],
  },
  {
    name: "Rose",
    tint: "#ffb0c8",
    absorb: [1, 2],
  },
  {
    name: "Uranium",
    tint: "#d8ff8a",
    absorb: [1, 2],
  },
];
const ze = [
  "Vi",
  "Lu",
  "Sil",
  "Ae",
  "Cry",
  "O",
  "Thal",
  "Ne",
  "Ky",
  "Mer",
  "Ib",
  "Sol",
  "Fen",
  "Ar",
];
const Te = [
  "tra",
  "me",
  "ri",
  "la",
  "so",
  "pha",
  "ne",
  "ca",
  "lo",
  "ve",
  "thy",
  "ra",
];
const je = ["n", "a", "is", "on", "ae", "yx", "el", "ine", "us", "ia", "or"];
const normalizeFluid = (t) => (t === "ink" ? "water" : t);
const Ie = {
  magma: 1,
  water: 1,
  acid: 0.9,
  honey: 0.85,
  mercury: 0.45,
  oil: 0.4,
};
const MIST_PRESETS = [
  {
    name: "Mist",
    tint: "#f2f5f8",
    density: 0.9,
    fill: 0.5,
    swatch: "#e6ebf0",
  },
  {
    name: "Soot",
    tint: "#5a5e66",
    density: 1.2,
    fill: 0.5,
    swatch: "#4a4e57",
  },
  {
    name: "Violet smoke",
    tint: "#c7b2ff",
    density: 0.9,
    fill: 0.5,
    swatch: "#a88cff",
  },
  {
    name: "Sea fog",
    tint: "#b5ecec",
    density: 0.85,
    fill: 0.5,
    swatch: "#7fd3d3",
  },
];
const Ae = {
  name: "Ember smoke",
  tint: "#6a5a55",
  density: 1.1,
  glow: "#ff5a1c",
  swatch: "#ff6a24",
};
const Re = {
  n: 0,
  name: "Merel",
  epithet: "Frosted glass · molten · ember smoke",
  about:
    "Molten rock in a shell of glass, crusting over as it cools and splitting open where it turns. Ember smoke settles over it.",
  look: {
    tint: "#ffb0c8",
    absorb: 1.03,
    ior: 1.57,
    dispersion: 1.38,
    roughness: 0.006,
    frost: 0,
    iridescence: 0,
    hollow: 0.795,
    layers: [
      {
        kind: "magma",
        share: 0.2,
      },
    ],
    core: 0.293,
    smoke: {
      tint: "#6a5a55",
      density: 1.1,
      fill: 0.8,
      glow: "#ff5a1c",
    },
  },
  crust: {
    kind: "barren",
    seed: 32879,
    faceSize: 96,
    hydrologySize: 24,
    landFraction: 0.56,
    relief: 0.0424,
    mountainHeight: 1997,
  },
  core: {
    kind: "lava",
    seed: 50397,
    faceSize: 64,
    hydrologySize: 24,
    meshSize: 64,
    landFraction: 0.6,
    relief: 0.04,
  },
  accent: "#5a1a10",
  glassName: "Frosted",
  swatch: "#ff6a24",
  caustics: 1,
  smokeName: "Ember smoke",
};
const WORLD_SEEDS = [
  9, 68, 11, 2159, 4, 3885, 2048, 1453, 1198, 2097, 1682, 1352, 785, 740, 2195,
  290, 524, 3561, 2441, 120, 3873, 271, 458, 2063, 1556, 1372, 98, 2763, 1916,
  3451, 2492, 573, 2104, 3278, 3542, 634,
];
function worldForSeed(t) {
  if (t === 0) {
    return structuredClone(Re);
  } else if (t <= WORLD_SEEDS.length) {
    return {
      ...buildWorld(WORLD_SEEDS[t - 1]),
      n: t,
    };
  } else {
    return buildWorld(t);
  }
}
function buildWorld(t) {
  const e = Me(t * 97 + 13);
  const i = (d) => d[Math.floor(e() * d.length)];
  const s = (d, p) => d + (p - d) * e();
  let a;
  const o = t >= 1 && t <= FLUID_KINDS.length;
  if (o) {
    a = [
      {
        kind: normalizeFluid(FLUID_KINDS[t - 1]),
        share: s(0.38, 0.6),
      },
    ];
  } else if (e() < 0.32) {
    const d = i(Fe);
    const p = s(0.42, 0.68) / d.length;
    a = d.map((g) => ({
      kind: normalizeFluid(g),
      share: p * s(0.7, 1.3),
    }));
  } else {
    const d = Object.values(FLUID_DENSITY).reduce((v, z) => v + z, 0);
    let p = e() * d;
    let g = "water";
    for (const v of FLUID_KINDS) {
      p -= FLUID_DENSITY[v];
      if (p <= 0) {
        g = normalizeFluid(v);
        break;
      }
    }
    a = [
      {
        kind: g,
        share: s(0.22, 0.68),
      },
    ];
  }
  const l = a[a.length - 1].kind;
  const u = t === 1 || t === 2 ? GLASS_TINTS[0] : i(GLASS_TINTS);
  const y = t === 11 ? "Crystal" : u.name;
  const w = e() < 0.18;
  const h = w ? s(0.18, 0.32) : s(0, 0.05);
  const f = s(0.74, 0.86);
  const b = !o && e() < 0.3;
  const A = i(
    ["magma", "ink", "acid", "mercury"].filter((d) => d !== a[0].kind),
  );
  const P = A !== "ink" ? A : a[0].kind === "mercury" ? "magma" : "mercury";
  const F =
    t === 8 || (!o && !b && e() < 0.28)
      ? {
          kind: P,
          radius: s(0.2, 0.3),
        }
      : undefined;
  if (F) {
    const d = a.reduce((g, v) => g + v.share, 0);
    const p = s(0.3, 0.46);
    if (d > p) {
      for (const g of a) {
        g.share *= p / d;
      }
    }
  }
  const c = b ? s(0.26, 0.36) : undefined;
  const r = e();
  if (t === 2 || t === 3 || r < 0.22 || (r > 0.7 && l !== "honey")) {
    e();
    e();
  }
  const k = {
    tint: u.tint,
    absorb: s(...u.absorb),
    ior: s(1.35, 1.75),
    dispersion: e() < 0.75 ? s(3, 9) : s(0.5, 2),
    roughness: h,
    frost: !w && e() < 0.35 ? s(0.15, 0.4) : 0,
    iridescence: e() < 0.16 ? s(0.5, 1) : 0,
    hollow: f,
    layers: a,
    core: c,
    liquidCore: F,
  };
  if (t === 11) {
    k.layers[0].share = 0.54;
    Object.assign(k, {
      tint: "#eef5fa",
      absorb: 2.6,
      ior: 1.6,
      dispersion: 6.5,
      roughness: 0,
      frost: 0,
      iridescence: 0.2,
      ripple: 0.04,
      bubbles: 0.9,
      polish: 1,
    });
  }
  const E = {
    kind: "barren",
    seed: Math.floor(e() * 100000),
    faceSize: 96,
    hydrologySize: 24,
    landFraction: s(0.3, 0.6),
    relief: t === 11 ? s(0.005, 0.007) : s(0.003, 0.045),
    mountainHeight: s(1200, 2400),
  };
  const R = a.some((d) => d.kind === "magma");
  const ne = b
    ? {
        kind: R ? "lava" : l === "water" ? "temperate" : "barren",
        seed: Math.floor(e() * 100000),
        faceSize: 64,
        hydrologySize: 24,
        meshSize: 64,
        landFraction: 0.6,
        relief: 0.08,
      }
    : null;
  const ae = i(ze) + (e() < 0.6 ? i(Te) : "") + i(je);
  const _ = e();
  const re = MIST_PRESETS[Math.floor(e() * MIST_PRESETS.length)];
  const le = s(0.3, 0.7);
  const X = t === 12 || (t > FLUID_KINDS.length && t !== 11 && _ < 0.55);
  const N = X && (t === 12 || _ < 0.27);
  let S = null;
  let B = null;
  if (X) {
    const p = !N && a.some((g) => g.kind === "magma") ? Ae : re;
    k.smoke = {
      tint: p.tint,
      density: p.density,
      fill: le,
      glow: p.glow,
    };
    S = p.name;
    B = p.swatch;
    if (N) {
      k.layers = [];
    } else {
      const g = a.reduce((z, he) => z + he.share, 0);
      const v = s(0.14, 0.24);
      k.layers = a.map((z) => ({
        ...z,
        share: (z.share * v) / g,
      }));
    }
  }
  if (t !== 11) {
    const d = k.layers.reduce((g, v) => g + v.share, 0);
    const p = Math.min(1.22, 0.76 / Math.max(d, 0.01));
    if (p > 1) {
      k.layers = k.layers.map((g) => ({
        ...g,
        share: g.share * p,
      }));
    }
  }
  const L = k.layers.map((d) => d.kind);
  const ce = {
    magma: "molten",
    water: "sea",
    mercury: "quicksilver",
    acid: "glowing",
    honey: "honeyed",
    oil: "oil",
  };
  let H =
    L.length > 1
      ? `${y} glass · ${L.length === 2 ? "two" : "three"} liquids`
      : `${w ? "Frosted" : y} glass · ${ce[l]}`;
  let G = Ne[l];
  if (L.length > 1) {
    G = `${L.length === 2 ? "Two" : "Three"} liquids that won’t mix, the lighter floating on the heavier; the nearer two are in weight, the slower and higher their boundary rolls.`;
  }
  if (N && S) {
    H = `${w ? "Frosted" : y} glass · ${S.toLowerCase()}`;
    G =
      "Filled with smoke, heavy as dry-ice fog: it settles low, swings as the glass turns and churns when it’s shaken.";
  } else if (S) {
    H += ` · ${S.toLowerCase()}`;
  }
  const W =
    S && !N
      ? `${S} settles over it.`
      : F
        ? `At its heart, a ball of ${F.kind === "mercury" ? "quicksilver" : F.kind === "magma" ? "magma" : "glowing acid"} that heaves when shaken.`
        : b
          ? "A small world turns inside it."
          : null;
  if (W) {
    G += ` ${W}`;
  }
  return {
    n: t,
    name: ae,
    epithet: H,
    about: G,
    look: k,
    crust: E,
    core: ne,
    accent: Ee[l],
    glassName: w ? "Frosted" : y,
    swatch: N && B ? B : Ce[l],
    caustics: N ? 0.7 : Ie[l],
    smokeName: S,
  };
}
const IS_MOBILE_DEVICE = oe();
const MAX_PIXEL_RATIO = 5.6;
const Le = 1.15;
const Ge = IS_MOBILE_DEVICE ? 0.55 : 2.3 / MAX_PIXEL_RATIO;
const De = 9 / MAX_PIXEL_RATIO;
const Oe = (t) => 1 - Math.pow(1 - t, 3);
const $e = (t) => 1 + Math.pow(t - 1, 3) * 2.5 + Math.pow(t - 1, 2) * 1.5;
class qe {
  constructor(e, i) {
    defineField(this, "stage");
    defineField(this, "events");
    defineField(this, "world", null);
    defineField(this, "recipe", null);
    defineField(this, "next", null);
    defineField(this, "grow", 1);
    defineField(this, "shrink", -1);
    defineField(this, "maker", xe(2));
    defineField(this, "made", new Map());
    defineField(this, "env");
    defineField(this, "ambient", new ue("#8090b0", 0.12));
    defineField(
      this,
      "sky",
      fe({
        value: new D("#0e3a5c"),
      }),
    );
    defineField(this, "skyGoal", new D("#0e3a5c"));
    defineField(this, "shadow", pe());
    defineField(this, "causticGoal", new D("#ffffff"));
    defineField(this, "stopFrame");
    defineField(this, "removers", []);
    defineField(this, "held", false);
    defineField(this, "pending", new x());
    defineField(this, "spin", new x(0.05, 0.18, 0));
    defineField(this, "idleFor", 0);
    defineField(this, "place", new x());
    defineField(this, "placeSpeed", new x());
    defineField(this, "push", new x());
    defineField(this, "lastPointer", {
      x: 0,
      y: 0,
    });
    defineField(this, "fingers", new Map());
    defineField(this, "pinchSpan", 0);
    defineField(this, "zoomNow", 1);
    defineField(this, "zoomGoal", 1);
    defineField(this, "clock", 0);
    defineField(this, "shaking", 0);
    defineField(this, "shakeDir", 0);
    this.stage = e;
    this.events = i;
    const { scene: s, camera: a, renderer: o } = e;
    this.env = ke(o);
    s.environment = this.env;
    s.environmentIntensity = 1;
    s.add(this.sky.mesh, this.shadow.mesh);
    const l = new J("#fff3e6", 2);
    l.position.set(-3, 4, 3);
    const u = new J("#9cc4ff", 1.6);
    u.position.set(3, 1, -4);
    s.add(l, u, this.ambient);
    a.position.set(0, 0.35, this.framed());
    a.lookAt(0, 0, 0);
    this.listen(e.canvas);
    this.stopFrame = e.onFrame((y) => this.frame(y));
  }
  get current() {
    return this.recipe;
  }
  show(e) {
    const i = worldForSeed(e);
    this.make(i);
    if (this.world) {
      this.next = i;
      if (this.shrink < 0) {
        this.shrink = 0;
      }
    } else {
      this.build(i);
    }
    this.make(worldForSeed(e + 1));
  }
  shake() {
    var e;
    this.shaking = 0.9;
    if ((e = this.world) != null) {
      e.kick(0.75);
    }
    this.shakeDir = Math.random() * Math.PI;
    this.spin.add(
      new x(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5,
      ).multiplyScalar(6),
    );
    this.idleFor = 0;
    this.events.onInput();
  }
  turnOver() {
    this.spin.set(4.2, this.spin.y * 0.3, 0);
    this.idleFor = 0;
    this.events.onInput();
  }
  zoom(e) {
    this.zoomGoal = Math.min(De, Math.max(Ge, this.zoomGoal * e));
  }
  framed() {
    const e = this.stage.camera.aspect || 1;
    return (MAX_PIXEL_RATIO / Math.min(1, e)) * (IS_MOBILE_DEVICE ? Le : 1);
  }
  key(e) {
    return JSON.stringify(e);
  }
  surface(e) {
    const i = this.key(e);
    let s = this.made.get(i);
    if (
      !s &&
      ((s = this.maker.make(e)), this.made.set(i, s), this.made.size > 12)
    ) {
      const a = this.made.keys().next().value;
      this.made.delete(a);
    }
    return s;
  }
  make(e) {
    this.surface(e.crust);
    if (e.core) {
      this.surface(e.core);
    }
  }
  build(e) {
    var a;
    var o;
    if ((a = this.world) != null) {
      a.group.removeFromParent();
    }
    if ((o = this.world) != null) {
      o.dispose();
    }
    const i = !/[?&]sim=0/.test(location.hash);
    const s = new ge(e.look, i ? this.stage.renderer : undefined, {
      lite: IS_MOBILE_DEVICE,
    });
    s.spinner.quaternion.random();
    s.spin.copy(this.spin);
    this.world = s;
    this.recipe = e;
    this.stage.scene.add(s.group);
    this.skyGoal.set(e.swatch);
    this.causticGoal.set(e.swatch).lerp(new D("#ffffff"), 0.12);
    this.shadow.strength.value = e.caustics;
    this.grow = 0;
    s.group.scale.setScalar(0.001);
    this.surface(e.crust).then((l) => {
      if (this.world === s) {
        s.setCrust(l);
        this.events.onReady(e.n, l.stats);
      }
    });
    if (e.core) {
      const l = e.core.kind === "lava";
      this.surface(e.core).then((u) => {
        if (this.world === s) {
          s.setCore(u, l);
        }
      });
    }
  }
  frame(e) {
    var w;
    this.clock += e;
    const i = this.world;
    let s = 1;
    if (this.shrink >= 0) {
      this.shrink = Math.min(1, this.shrink + e / 0.35);
      s = 1 - Oe(this.shrink);
      if (this.shrink >= 1 && this.next) {
        const h = this.next;
        this.next = null;
        this.shrink = -1;
        this.build(h);
        s = 0.001;
      }
    } else if (this.grow < 1) {
      this.grow = Math.min(1, this.grow + e / 0.8);
      s = Math.max(0.001, $e(this.grow));
    }
    if (this.held) {
      const h = this.pending
        .clone()
        .divideScalar(Math.max(e, 0.004166666666666667));
      this.spin.lerp(h, 1 - Math.exp(-e * 30));
      this.pending.set(0, 0, 0);
      this.idleFor = 0;
    } else {
      this.idleFor += e;
      const h = new x(0.04, 0.16, 0);
      const f = this.idleFor > 2.5 ? 0.6 : 0.9;
      this.spin.lerp(h, 1 - Math.exp(-e * f));
    }
    const a = new x(0, Math.sin(this.clock * 0.8) * 0.04, 0);
    if (this.shaking > 0) {
      this.shaking = Math.max(0, this.shaking - e);
      const h = Math.min(1, this.shaking / 0.3);
      if ((w = this.world) != null) {
        w.rattle(h, e);
      }
      const f = this.shakeDir + this.clock * 3;
      const b = Math.sin(this.clock * 24) * 0.2 * h;
      a.x += Math.cos(f) * b;
      a.y += Math.sin(this.clock * 17) * 0.1 * h;
      a.z += Math.sin(f) * b * 0.5;
    }
    const o = a.sub(this.place).multiplyScalar(70);
    o.addScaledVector(this.placeSpeed, -5);
    this.push.copy(o);
    this.placeSpeed.addScaledVector(o, e);
    this.place.addScaledVector(this.placeSpeed, e);
    if (i) {
      i.spin.copy(this.spin);
      i.group.position.copy(this.place);
      i.group.scale.setScalar(s);
      i.update(e, this.push);
    }
    this.sky.tint.value.lerp(this.skyGoal, 1 - Math.exp(-e * 2));
    this.shadow.caustic.value.lerp(this.causticGoal, 1 - Math.exp(-e * 2));
    if (i) {
      this.shadow.clock.value = i.waveClock;
    }
    const l = this.shadow.mesh;
    l.position.set(this.place.x, -1.32, this.place.z);
    l.scale.setScalar(Math.max(0.001, s) * 1.25);
    this.shadow.shade.value = Math.max(0, 1 - (this.place.y + 0.04) * 1.5);
    this.zoomNow += (this.zoomGoal - this.zoomNow) * (1 - Math.exp(-e * 6));
    const u = this.framed() * this.zoomNow;
    const y = this.stage.camera;
    y.position.set(0, u * 0.08, u);
    y.lookAt(0, -u * 0.055, 0);
  }
  listen(e) {
    const i = (o, l, u) => {
      e.addEventListener(o, l, u);
      this.removers.push(() => e.removeEventListener(o, l));
    };
    const s = () => {
      const [o, l] = [...this.fingers.values()];
      return Math.hypot(o.x - l.x, o.y - l.y);
    };
    i("pointerdown", (o) => {
      if (o.button === 0) {
        e.setPointerCapture(o.pointerId);
        this.fingers.set(o.pointerId, {
          x: o.clientX,
          y: o.clientY,
        });
        if (this.fingers.size === 2) {
          this.held = false;
          this.pinchSpan = s();
        } else if (this.fingers.size === 1) {
          this.held = true;
          this.lastPointer = {
            x: o.clientX,
            y: o.clientY,
          };
        }
        this.events.onInput();
      }
    });
    i("pointermove", (o) => {
      const l = this.fingers.get(o.pointerId);
      if (l) {
        l.x = o.clientX;
        l.y = o.clientY;
      }
      if (this.fingers.size === 2) {
        const h = s();
        if (this.pinchSpan > 0 && h > 0) {
          this.zoom(this.pinchSpan / h);
        }
        this.pinchSpan = h;
        return;
      }
      if (!this.held) {
        return;
      }
      const u = o.clientX - this.lastPointer.x;
      const y = o.clientY - this.lastPointer.y;
      this.lastPointer = {
        x: o.clientX,
        y: o.clientY,
      };
      const w = (2.6 / Math.max(300, e.clientHeight)) * this.zoomNow;
      this.pending.x += y * w;
      this.pending.y += u * w;
    });
    const a = (o) => {
      this.fingers.delete(o.pointerId);
      this.held = false;
      this.pinchSpan = 0;
    };
    i("pointerup", a);
    i("pointercancel", a);
    i(
      "wheel",
      (o) => {
        o.preventDefault();
        this.zoom(Math.exp(o.deltaY * 0.0012));
        this.events.onInput();
      },
      {
        passive: false,
      },
    );
  }
  dispose() {
    var e;
    this.stopFrame();
    for (const i of this.removers) {
      i();
    }
    if ((e = this.world) != null) {
      e.dispose();
    }
    this.maker.dispose();
    this.env.dispose();
    this.sky.mesh.geometry.dispose();
    this.shadow.dispose();
    this.sky.mesh.material.dispose();
  }
}
const readSeedFromHash = () => {
  const t = /[?&]n=(-?\d+)/.exec(location.hash);
  const e = t ? Number(t[1]) : 0;
  if (Number.isFinite(e) && e >= 1) {
    return Math.floor(e);
  } else {
    return 0;
  }
};
const Pe = [
  {
    keys: ["drag"],
    does: "Turn the glass",
  },
  {
    keys: ["scroll"],
    does: "Come closer",
  },
  {
    keys: ["←", "→"],
    does: "Another world",
  },
  {
    keys: ["Space"],
    does: "Shake",
  },
  {
    keys: ["F"],
    does: "Turn it over",
  },
  {
    keys: ["R"],
    does: "Any world",
  },
];
const Be = m.jsxs(I, {
  children: [
    m.jsx("rect", {
      x: "4",
      y: "4",
      width: "12",
      height: "12",
      rx: "2.5",
    }),
    m.jsx("circle", {
      cx: "7.5",
      cy: "7.5",
      r: "0.9",
      className: "fill",
    }),
    m.jsx("circle", {
      cx: "12.5",
      cy: "12.5",
      r: "0.9",
      className: "fill",
    }),
    m.jsx("circle", {
      cx: "10",
      cy: "10",
      r: "0.9",
      className: "fill",
    }),
  ],
});
function GlassWorldsApp() {
  const t = M.useRef(null);
  const [e, i] = M.useState(readSeedFromHash);
  const [s, a] = M.useState(null);
  const [o, l] = M.useState(false);
  const u = M.useRef(e);
  const { mount: y, error: w } = ye(
    {
      bloom: {
        strength: 0.1,
        radius: 0.3,
        threshold: 2.2,
      },
      fov: 34,
      maxPixelRatio: oe() ? 1.25 : 2,
    },
    (c) => {
      const r = new qe(c, {
        onReady: (k, C) =>
          a({
            n: k,
            stats: C,
          }),
        onInput: () => l(true),
      });
      r.show(u.current);
      t.current = r;
      return () => {
        r.dispose();
        t.current = null;
      };
    },
  );
  const h = M.useCallback((c) => {
    var E;
    const r = Math.max(0, c);
    u.current = r;
    i(r);
    if ((E = t.current) != null) {
      E.show(r);
    }
    const k = /[?&]sim=0/.test(location.hash) ? "sim=0" : "";
    const C = [r ? `n=${r}` : "", k].filter(Boolean).join("&");
    we("glass", C);
  }, []);
  M.useEffect(() => {
    const c = () => {
      const r = readSeedFromHash();
      if (r !== u.current) {
        h(r);
      }
    };
    addEventListener("hashchange", c);
    return () => removeEventListener("hashchange", c);
  }, [h]);
  M.useEffect(() => {
    const c = (r) => {
      var k;
      var C;
      var E;
      var R;
      if (!(r.target instanceof HTMLInputElement)) {
        if (r.key === "ArrowRight") {
          h(u.current + 1);
        } else if (r.key === "ArrowLeft") {
          h(u.current - 1);
        } else if (r.key === " " || r.key === "s") {
          r.preventDefault();
          if ((k = t.current) != null) {
            k.shake();
          }
        } else if (r.key === "f" || r.key === "o") {
          if ((C = t.current) != null) {
            C.turnOver();
          }
        } else if (r.key === "r") {
          h(8 + Math.floor(Math.random() * 99990));
        } else if (r.key === "+" || r.key === "=") {
          if ((E = t.current) != null) {
            E.zoom(0.8);
          }
        } else if (r.key === "-") {
          if ((R = t.current) != null) {
            R.zoom(1.25);
          }
        }
      }
    };
    addEventListener("keydown", c);
    return () => removeEventListener("keydown", c);
  }, [h]);
  const f = worldForSeed(e);
  const b = s && s.n === e ? s.stats : null;
  const q = [...f.look.layers].sort(
    (c, r) => T[c.kind].density - T[r.kind].density,
  );
  const A = [f.smokeName, ...q.map((c) => T[c.kind].name)]
    .filter(Boolean)
    .join(" on ");
  const P =
    q
      .map((c) => T[c.kind].density.toFixed(T[c.kind].density < 10 ? 2 : 1))
      .join(" / ") || "—";
  const F = Math.round(f.look.layers.reduce((c, r) => c + r.share, 0) * 100);
  return m.jsx(be, {
    slug: "glass",
    stage: y,
    error: w,
    loading: b
      ? null
      : m.jsx(m.Fragment, {
          children: "Raising the glass’s mountains",
        }),
    controls: Pe,
    coachFoot: "Turn it and the liquid stays level",
    touched: o,
    info: m.jsx(Se, {
      id: e,
      swatch: f.swatch,
      name: f.name,
      epithet: f.epithet,
      about: f.about,
      facts: [
        ["Liquid", A],
        ["Density g/cm³", P],
        ["Filled", f.look.layers.length ? `${F}%` : "—"],
        ["Glass", f.glassName],
        ["Index", f.look.ior.toFixed(2)],
        ["Dispersion", f.look.dispersion.toFixed(1)],
        [
          "Highest",
          b ? `${Math.round(b.highest).toLocaleString("en-GB")} m` : "…",
        ],
      ],
    }),
    dockLabel: "Glass worlds",
    dock: m.jsxs(m.Fragment, {
      children: [
        m.jsx(j, {
          icon: m.jsx(I, {
            d: O.prev,
          }),
          tip: "The world before · ←",
          onClick: () => h(e - 1),
          disabled: e === 0,
        }),
        m.jsxs("span", {
          className: "dock__count",
          children: [
            m.jsx("span", {
              className: "ctl__dot",
              style: {
                background: f.swatch,
              },
            }),
            "No. ",
            e,
          ],
        }),
        m.jsx(j, {
          icon: m.jsx(I, {
            d: O.next,
          }),
          tip: "The next world · →",
          onClick: () => h(e + 1),
        }),
        m.jsx(ve, {}),
        m.jsx(j, {
          solid: true,
          icon: m.jsx(I, {
            d: O.shake,
          }),
          label: "Shake",
          tip: "Shake · Space",
          onClick: () => {
            var c;
            if ((c = t.current) == null) {
              return undefined;
            } else {
              return c.shake();
            }
          },
        }),
        m.jsx(j, {
          solid: true,
          icon: m.jsx(I, {
            d: O.turn,
          }),
          label: "Turn over",
          tip: "Turn it over · F",
          onClick: () => {
            var c;
            if ((c = t.current) == null) {
              return undefined;
            } else {
              return c.turnOver();
            }
          },
        }),
        m.jsx(j, {
          solid: true,
          icon: Be,
          label: "Any",
          tip: "Any world · R",
          onClick: () => h(8 + Math.floor(Math.random() * 99990)),
        }),
      ],
    }),
  });
}
export { GlassWorldsApp as default };
