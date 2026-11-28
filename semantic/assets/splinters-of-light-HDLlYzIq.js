/*
 * Codevember 2026 · Splinters of Light · semantic naming layer
 * Original production module: splinters-of-light-HDLlYzIq.js
 * Original SHA-256: a356719a2950bb7c3fcf767f8067626471cec1b10b8553c198da01b4cc090d48
 * This is NOT a reconstruction. It is the published build, deobfuscated,
 * formatted and given 11 top-level aliases.
 * Local compiler names remain. No business logic, numeric data, strings,
 * asset URLs, statement order or rendering code was changed.
 * Byte-for-byte original: originals/splinters-of-light-HDLlYzIq.js.
 */
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = (m.f ||= [
    "assets/panel-CxTzOoWH.js",
    "assets/post-BYBL58dV.js",
    "assets/codevember-DZnWM2p0.js",
    "assets/codevember-BYR8F-_s.css",
    "assets/webgpu-CSyF2qM9.js",
    "assets/rng-CXptGRYr.js",
    "assets/BufferGeometryUtils-CCLN_Tpk.js",
    "assets/three.module-DuJ7aB0h.js",
    "assets/lens-BuN8v8Zo.js",
    "assets/panel-CekO1Wok.js",
    "assets/values-BVj0PxuC.js",
    "assets/panel-BSmx9Qao.css",
  ]),
) => i.map((i) => d[i]);
var O = Object.defineProperty;
var M = (o, e, i) =>
  e in o
    ? O(o, e, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: i,
      })
    : (o[e] = i);
var defineField = (o, e, i) => M(o, typeof e != "symbol" ? e + "" : e, i);
import {
  a6 as y,
  aU as x,
  h as j,
  a as R,
  f as P,
  b as N,
  w as T,
  j as r,
  s as F,
  r as m,
  aV as _,
  aW as A,
  bb as C,
  bN as I,
  aY as Y,
} from "./codevember-DZnWM2p0.js";
import { i as X } from "./device-BjAlnH9D.js";
import { b as z, D, L as H, M as B } from "./post-BYBL58dV.js";
import { P as U } from "./resolution-DeMJQy0C.js";
import "./webgpu-CSyF2qM9.js";
import "./rng-CXptGRYr.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./three.module-DuJ7aB0h.js";
import "./lens-BuN8v8Zo.js";
const W = 38;
const HAS_WEBGPU = X();
const PIXEL_RATIO = HAS_WEBGPU ? 1.5 : 2;
const V = 4;
const G = 24;
const K = 0.0012;
const q = 0.0016;
class SplintersScene {
  constructor(e, i, s) {
    defineField(this, "field");
    defineField(this, "rig");
    defineField(this, "post", new z(undefined, HAS_WEBGPU ? 24 : 36));
    defineField(this, "focusPace", 3);
    defineField(this, "focusNow", 0);
    defineField(this, "dofOn", true);
    defineField(this, "orbit", {
      turn: 0.35,
      tilt: 0.46,
      distance: 15,
    });
    defineField(this, "wantOrbit", {
      ...this.orbit,
    });
    defineField(this, "seed");
    defineField(this, "wheelLifts", false);
    defineField(this, "resolution");
    defineField(this, "stage");
    defineField(this, "stops", []);
    defineField(this, "gone", false);
    defineField(this, "ahead", new y());
    defineField(this, "toLamp", new y());
    this.stage = e;
    this.seed = s.seed;
    const { renderer: a, scene: l, camera: d, canvas: w } = e;
    this.field = new D(a, {
      seed: s.seed,
      count: 350,
      capacity: 480,
      halfSize: 10.5,
      gridDim: 56,
      mapSize: HAS_WEBGPU ? 768 : 1536,
      blocks: 18,
      fewestBlocks: 10,
      blockHeight: 1.74,
    });
    this.lookAsChosen();
    l.add(this.field.group);
    this.rig = new H({
      halfSize: this.field.halfSize,
    });
    this.rig.keepOff(() => this.field.field.blocks);
    this.resolution = new U(
      a,
      {
        adaptiveResolution: true,
        pixelRatio: PIXEL_RATIO,
        minPixelRatio: 1,
      },
      {
        byMean: true,
      },
    );
    this.drawPost();
    d.near = 0.05;
    d.far = 80;
    d.updateProjectionMatrix();
    this.placeCamera(1);
    this.listen(w);
    let g = this.rig.free;
    const p = new y();
    this.stops.push(
      e.onFrame((u, b) => {
        this.resolution.frame();
        this.rig.update(u);
        this.rig.write(this.field.light);
        this.field.update(a, u, b);
        this.placeCamera(u, p);
        this.field.haze.follow(d);
        this.followFocus(u);
        if (this.rig.free !== g) {
          g = this.rig.free;
          i.onFree(g);
        }
      }),
    );
    this.field.warm(a).then(() => {
      if (!this.gone) {
        i.onReady();
      }
    });
  }
  play() {
    this.rig.letGo();
  }
  lookAsChosen() {
    const { light: e, beams: i, haze: s, dust: a } = this.field;
    e.power.value = 1.6;
    i.strength.value = 1.43;
    s.height.value = 0.4;
    s.patchy.value = 0.31;
    s.patch.value = 2.1;
    s.stir.value = 1.8;
    a.size.value = 0.02;
  }
  reseed(e) {
    this.field.reseed(e);
    this.seed = e;
  }
  get bounces() {
    return this.field.beams.count.value;
  }
  set bounces(e) {
    this.field.bounces = e;
  }
  get dof() {
    return this.dofOn;
  }
  set dof(e) {
    if (e !== this.dofOn) {
      this.dofOn = e;
      this.drawPost();
    }
  }
  drawPost() {
    this.stage.setPost((e) => this.post.node(e, this.field.haze, this.dofOn));
  }
  followFocus(e) {
    const { camera: i, renderer: s } = this.stage;
    const a = this.field.light.at.value;
    i.getWorldDirection(this.ahead);
    const l = Math.max(
      0.5,
      this.ahead.dot(this.toLamp.copy(a).sub(i.position)),
    );
    this.focusNow =
      this.focusNow <= 0 ? l : x.damp(this.focusNow, l, this.focusPace, e);
    this.post.lens.focus.value = this.focusNow;
    this.post.lens.follow(i, s.domElement.height);
  }
  get exposure() {
    return this.stage.renderer.toneMappingExposure;
  }
  set exposure(e) {
    this.stage.renderer.toneMappingExposure = e;
  }
  placeCamera(e, i = new y()) {
    const s = this.orbit;
    const a = this.wantOrbit;
    s.turn = x.damp(s.turn, a.turn, 6, e);
    s.tilt = x.damp(s.tilt, a.tilt, 6, e);
    s.distance = x.damp(s.distance, a.distance, 6, e);
    const { camera: l } = this.stage;
    const d = Math.cos(s.tilt) * s.distance;
    l.position.set(
      Math.sin(s.turn) * d,
      Math.sin(s.tilt) * s.distance,
      Math.cos(s.turn) * d,
    );
    l.lookAt(i.set(0, 0, 0.3));
  }
  listen(e) {
    let i = false;
    let s = null;
    let a = null;
    const l = new Map();
    const d = (t) => {
      const h = e.getBoundingClientRect();
      const n = ((t.clientX - h.left) / h.width) * 2 - 1;
      const v = -((t.clientY - h.top) / h.height) * 2 + 1;
      const E = this.rig.pointAt(this.stage.camera, n, v);
      if (E) {
        this.rig.aimAt(E.x, E.z);
      }
    };
    const w = (t, h) => {
      const n = this.wantOrbit;
      n.turn -= t * 0.005;
      n.tilt = x.clamp(n.tilt + h * 0.004, 0.22, 1.35);
    };
    const g = (t) => {
      if (t.pointerType === "touch") {
        l.set(t.pointerId, {
          x: t.clientX,
          y: t.clientY,
        });
        if (l.size === 1) {
          d(t);
        }
        return;
      }
      s = {
        x: t.clientX,
        y: t.clientY,
      };
      i = false;
      e.setPointerCapture(t.pointerId);
    };
    const p = (t) => {
      if (t.pointerType === "touch") {
        const n = l.get(t.pointerId);
        if (!n) {
          return;
        }
        if (l.size >= 2) {
          w((t.clientX - n.x) / 2, (t.clientY - n.y) / 2);
        } else {
          d(t);
        }
        l.set(t.pointerId, {
          x: t.clientX,
          y: t.clientY,
        });
        return;
      }
      if (s) {
        const n = t.clientX - s.x;
        const v = t.clientY - s.y;
        if (!i && Math.hypot(n, v) > 4) {
          i = true;
        }
        if (i) {
          w(t.movementX, t.movementY);
          return;
        }
      }
      const h = a;
      a = {
        x: t.clientX,
        y: t.clientY,
      };
      if (!!h && (h.x !== t.clientX || h.y !== t.clientY)) {
        d(t);
      }
    };
    const u = (t) => {
      l.delete(t.pointerId);
      if (s && !i) {
        d(t);
      }
      s = null;
      i = false;
    };
    const b = (t) => {
      const h = this.wantOrbit;
      h.distance = x.clamp(h.distance * Math.exp(t), V, G);
    };
    const f = (t) => {
      t.preventDefault();
      if (t.ctrlKey) {
        b(t.deltaY * 0.01);
        return;
      }
      const h = (t.deltaY || t.deltaX) * (t.deltaMode === 1 ? 16 : 1);
      if (t.shiftKey !== this.wheelLifts) {
        this.rig.lift(-h * q);
      } else {
        b(h * K);
      }
    };
    e.addEventListener("pointerdown", g);
    e.addEventListener("pointermove", p);
    e.addEventListener("pointerup", u);
    e.addEventListener("pointercancel", u);
    e.addEventListener("wheel", f, {
      passive: false,
    });
    this.stops.push(() => {
      e.removeEventListener("pointerdown", g);
      e.removeEventListener("pointermove", p);
      e.removeEventListener("pointerup", u);
      e.removeEventListener("pointercancel", u);
      e.removeEventListener("wheel", f);
    });
  }
  dispose() {
    this.gone = true;
    for (const e of this.stops) {
      e();
    }
    this.field.dispose();
  }
}
const TITLE = "splinters-of-light";
const QUERY_KEYS = new Set(["seed", "bounces"]);
const readBounces = (o) =>
  Number.isInteger(o) && o >= 0 && o <= B ? o : undefined;
function readSeed() {
  const o = new URLSearchParams(j());
  const e = Number(o.get("seed"));
  const i = Number(o.get("bounces") ?? NaN);
  const s = R(o, QUERY_KEYS);
  return {
    seed: Number.isInteger(e) && e > 0 ? e : undefined,
    bounces: readBounces(i),
    settings: s,
  };
}
function buildUrl(o, e, i) {
  const s = [
    ["seed", String(o)],
    ["bounces", String(e)],
  ];
  for (const [a, l] of Object.entries(i)) {
    if (!QUERY_KEYS.has(a)) {
      s.push([a, typeof l == "number" ? P(l, 4) : String(l)]);
    }
  }
  N(TITLE, T(s));
}
const TAGLINE =
  "Carry the lamp through the glass: two beams out of its sides, the light worked out shard by shard";
const se = r.jsxs(r.Fragment, {
  children: [
    r.jsx("h3", {
      children: "How it’s made",
    }),
    r.jsxs("div", {
      className: "coach__cols",
      children: [
        r.jsxs("section", {
          children: [
            r.jsx("h4", {
              children: "Through the glass",
            }),
            r.jsx("p", {
              children:
                "Every point of the floor walks a grid back to the lamp, and each shard it passes filters the light in the colour its film lets through at that angle, so the shadows turn colour as the lamp swings round.",
            }),
          ],
        }),
        r.jsxs("section", {
          children: [
            r.jsx("h4", {
              children: "Glass to glass",
            }),
            r.jsx("p", {
              children:
                "Each shard is a coloured mirror too: its reflection is followed to the next shard and on, up to five bounces, each shadowed by the glass in its way.",
            }),
          ],
        }),
        r.jsxs("section", {
          children: [
            r.jsx("h4", {
              children: "In the air",
            }),
            r.jsx("p", {
              children:
                "The haze is marched pixel by pixel and lit by the same light, so the beams show as shafts and the glass’s shadows run through them. The lamp stirs it as it sweeps.",
            }),
          ],
        }),
      ],
    }),
    r.jsx("p", {
      className: "coach__links",
      children: r.jsx("a", {
        href: F("docs.html#/dichroic-field"),
        children: "How it’s made, in full (the docs)",
      }),
    }),
    r.jsx("h3", {
      children: "After",
    }),
    r.jsxs("p", {
      children: [
        r.jsx("a", {
          href: "https://www.studiosvensauer.com/en/deviation",
          target: "_blank",
          rel: "noreferrer",
          children: "DEVIATION",
        }),
        " ",
        "by Sven Sauer (Studio Sven Sauer): 1,200 shards of glass, each aligned by hand, and a train carrying a light through them, after texts and studies by Rutger Bregman (",
        r.jsx("em", {
          children: "Humankind",
        }),
        "), shown at The Dark Rooms Exhibition. Train modification, Helldorfer Engineering; electronics, Lukas Esser; creative coding, Markus Graf; production, Sevval Gür and Martin Hussain; music, Theatre of Delays; video, Frank Sauer.",
      ],
    }),
  ],
});
const ie = [
  {
    keys: ["move"],
    touch: ["drag"],
    does: "Carry the lamp",
  },
  {
    keys: ["scroll"],
    touch: [],
    does: "Come nearer, further",
  },
  {
    keys: ["Shift", "scroll"],
    touch: [],
    does: "Raise, lower the lamp",
  },
  {
    keys: ["drag"],
    touch: ["two fingers"],
    does: "Walk round the table",
  },
];
const oe = () => 1 + Math.floor(Math.random() * 99999);
function SplintersApp() {
  const o = m.useRef(null);
  const e = m.useRef(null);
  const i = m.useMemo(readSeed, []);
  const [s, a] = m.useState(false);
  const [l, d] = m.useState(true);
  const [w, g] = m.useState(null);
  const p = m.useCallback(() => {
    var t;
    const f = o.current;
    if (f) {
      buildUrl(
        f.seed,
        f.bounces,
        ((t = e.current) == null ? undefined : t.carry()) ?? i.settings,
      );
    }
  }, [i]);
  const { mount: u, error: b } = _(
    {
      bloom: null,
      fov: W,
      maxPixelRatio: PIXEL_RATIO,
      background: "#040507",
    },
    (f) => {
      let t;
      try {
        t = new SplintersScene(
          f,
          {
            onReady: () => a(true),
            onFree: d,
          },
          {
            seed: i.seed ?? oe(),
          },
        );
      } catch (n) {
        g(n instanceof Error ? n.message : String(n));
        return;
      }
      o.current = t;
      t.bounces = i.bounces ?? 3;
      let h = false;
      Y(
        async () => {
          const { fieldPanel: n } = await import("./panel-CxTzOoWH.js");
          return {
            fieldPanel: n,
          };
        },
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
      ).then(({ fieldPanel: n }) => {
        if (!h) {
          e.current = n(t, i.settings, p);
          p();
        }
      });
      return () => {
        var n;
        h = true;
        if ((n = e.current) != null) {
          n.dispose();
        }
        e.current = null;
        t.dispose();
        o.current = null;
      };
    },
  );
  m.useEffect(() => {
    if (s) {
      p();
    }
  }, [s, p]);
  return r.jsx(A, {
    slug: "splinters-of-light",
    stage: u,
    error: b ?? w,
    loading: s ? null : "Cutting the glass",
    controls: ie,
    coachFoot: TAGLINE,
    coachMore: se,
    coachAt: "middle",
    quiet: true,
    dockLabel: "Splinters of Light",
    dock:
      s &&
      !l &&
      r.jsx(C, {
        solid: true,
        icon: I,
        label: "Let go",
        tip: "Let the lamp go round on its own",
        onClick: () => {
          var f;
          if ((f = o.current) == null) {
            return undefined;
          } else {
            return f.play();
          }
        },
      }),
  });
}
export { SplintersApp as default };
