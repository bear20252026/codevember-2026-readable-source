/*
 * Codevember 2026 · Homesteads · semantic naming layer
 * Original production module: homesteads-Cfc_LU65.js
 * Original SHA-256: cbd58f44a9fd4aee02ee8a267aedc794e92d2b1858106c087dc55d4d2cfddb6e
 * This is NOT a reconstruction. It is the published build, deobfuscated,
 * formatted and given 14 top-level aliases.
 * Local compiler names remain. No business logic, numeric data, strings,
 * asset URLs, statement order or rendering code was changed.
 * Byte-for-byte original: originals/homesteads-Cfc_LU65.js.
 */
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = (m.f ||= [
    "assets/trace-bXEyNT3K.js",
    "assets/codevember-DZnWM2p0.js",
    "assets/codevember-BYR8F-_s.css",
    "assets/path-trace-uVngd3iX.js",
    "assets/three.module-DuJ7aB0h.js",
    "assets/MeshBVH-CMp-pX4V.js",
    "assets/data-url-C7upSYRT.js",
  ]),
) => i.map((i) => d[i]);
var vs = Object.defineProperty;
var bs = (i, s, a) =>
  s in i
    ? vs(i, s, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: a,
      })
    : (i[s] = a);
var defineField = (i, s, a) => bs(i, typeof s != "symbol" ? s + "" : s, a);
import {
  cU as js,
  cr as Ss,
  cs as _s,
  cX as Ls,
  bf as Ns,
  i as ss,
  c as A,
  X as ns,
  y as ts,
  a3 as Ts,
  cY as Ps,
  cZ as Cs,
  m as es,
  z as Is,
  aM as rs,
  aY as Es,
  C as j,
  aJ as As,
  be as I,
  W as zs,
  a6 as W,
  c_ as Z,
  Q as hs,
  F as as,
  aL as cs,
  aQ as ls,
  aB as Fs,
  l as Rs,
  L as Ds,
  u as T,
  j as t,
  r as k,
  aV as Os,
  aW as Bs,
  cV as Hs,
  bb as ds,
  bc as J,
  b_ as us,
  c$ as Us,
  d0 as $s,
  b as Vs,
  s as is,
} from "./codevember-DZnWM2p0.js";
import { V as Ks, O as Ws, d as Gs } from "./OrbitControls-DcJEWO65.js";
import { i as Ys } from "./device-BjAlnH9D.js";
import { T as Xs } from "./trace-pill-DLFFPGr3.js";
import "./cloud-noise-7u1VXvl-.js";
import "./three.module-DuJ7aB0h.js";
function qs() {
  const i = new Worker(
    new URL("./homestead-diorama.worker-Cby-3bkH.js", import.meta.url),
    {
      type: "module",
    },
  );
  const s = new Map();
  let a = 0;
  i.onmessage = (e) => {
    const n = s.get(e.data.id);
    if (n) {
      s.delete(e.data.id);
      if ("error" in e.data) {
        n.reject(new Error(e.data.error));
      } else {
        n.resolve(e.data.diorama);
      }
    }
  };
  return {
    make(e) {
      return new Promise((n, o) => {
        const h = a++;
        s.set(h, {
          resolve: n,
          reject: o,
        });
        const c = {
          id: h,
          options: e,
        };
        i.postMessage(c);
      });
    },
    dispose() {
      i.terminate();
      s.clear();
    },
  };
}
const CAMERA_FOCUS = {
  distance: T(300),
  range: T(160),
};
const TIME_PRESETS = [
  {
    name: "Dawn",
    at: 0.06,
  },
  {
    name: "Day",
    at: 0.38,
  },
  {
    name: "Dusk",
    at: 0.95,
  },
  {
    name: "Night",
    at: 1.35,
  },
];
const WEATHER_PRESETS = [
  {
    name: "Clear",
    cover: 0,
  },
  {
    name: "Fair",
    cover: 0.14,
  },
  {
    name: "Heavy",
    cover: 0.24,
  },
];
const DEVICE = Ys();
const Zs = DEVICE ? 1.5 : 2;
const NIGHT_SKY = "#1b1e27";
function Js(i) {
  const s = i.getTextureNode("output");
  const a = Gs(
    s,
    i.getViewZNode(),
    CAMERA_FOCUS.distance,
    CAMERA_FOCUS.range,
    1,
  );
  const e = Fs(s, 0.5, 0.4, 0.92);
  const n = es(ss(1), ss(0.64), ts(0.35, 0.95, Rs(Ds.sub(0.5)).mul(1.35)));
  return as(a.rgb.add(e.rgb).mul(n), 1);
}
const smoothstep = (i, s, a) => {
  const e = Math.max(0, Math.min(1, (a - i) / (s - i)));
  return e * e * (3 - e * 2);
};
const U = T(0);
const ms = T(new j("#ffb060"));
const fs = T(new j("#bcd8e8"));
const P = T(100000);
const z = T(0);
const Qs = T(new j("#ffc27a"));
const st = 0.9;
const tt = 1;
const et = 2.4;
const REDUCED_MOTION =
  typeof matchMedia !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;
const easeInOut = (i) =>
  i < 0.5 ? i * 4 * i * i : 1 - Math.pow(i * -2 + 2, 3) / 2;
function at(i, s) {
  const a = i.size / 2;
  const e = i.size * 2.1;
  const [n, o, h] = i.focus;
  const c = n - a;
  const r = h - a;
  const l = Math.hypot(c, r) > i.size * 0.08 ? Math.atan2(r, c) : Math.PI / 4;
  const m = [[c, o + 3, r]];
  for (let p = 0; p < 6; p++) {
    const y = (p / 6) * Math.PI * 2;
    m.push([c + Math.cos(y) * 14, o + 1, r + Math.sin(y) * 14]);
  }
  const x = (p, y) => {
    const w = Math.floor(p + a);
    const S = Math.floor(y + a);
    if (w < 0 || S < 0 || w >= i.size || S >= i.size) {
      return -1000000000;
    } else {
      return i.tops[S * i.size + w];
    }
  };
  let f = {
    score: Infinity,
    round: l + 0.45,
    up: 30,
  };
  const v =
    s === undefined
      ? Array.from(
          {
            length: 24,
          },
          (p, y) => (y / 24) * Math.PI * 2,
        )
      : Array.from(
          {
            length: 10,
          },
          (p, y) => s - 0.5 + (y / 9) * 1.25,
        );
  for (const p of v) {
    for (const y of [24, 30, 38, 46]) {
      const w = (y * Math.PI) / 180;
      const S = [
        Math.cos(w) * Math.cos(p),
        Math.sin(w),
        Math.cos(w) * Math.sin(p),
      ];
      let _ = 0;
      for (const [Y, E, X] of m) {
        for (let g = 2; g < e; g += 1.5) {
          const B = Y + S[0] * g;
          const d = X + S[2] * g;
          if (Math.abs(B) > a || Math.abs(d) > a) {
            break;
          }
          const b = x(B, d) - (E + S[1] * g);
          if (b > 0) {
            _ += Math.min(b, 6);
          }
        }
      }
      let C = p - (l + 0.45);
      C = Math.abs(Math.atan2(Math.sin(C), Math.cos(C)));
      const O = _ + C * (s === undefined ? 6 : 1) + Math.abs(y - 30) * 0.8;
      if (O < f.score) {
        f = {
          score: O,
          round: p,
          up: y,
        };
      }
    }
  }
  const M = (f.up * Math.PI) / 180;
  return new W(
    Math.cos(M) * Math.cos(f.round),
    Math.sin(M),
    Math.cos(M) * Math.sin(f.round),
  ).multiplyScalar(e);
}
const ps = T(new j("#d8d8dc"));
const SMOKE_PUFFS = 9;
const it = DEVICE ? 0 : 8;
const FLIES_COUNT = 46;
const HAS_WEBGPU =
  !DEVICE && typeof navigator !== "undefined" && !!navigator.gpu;
class ot {
  constructor(s, a) {
    defineField(this, "paused", false);
    defineField(this, "maker", qs());
    defineField(this, "controls");
    defineField(this, "sun");
    defineField(this, "sky");
    defineField(this, "material");
    defineField(this, "clouds");
    defineField(this, "land", null);
    defineField(this, "smoke", null);
    defineField(this, "flies", null);
    defineField(this, "lampLights", []);
    defineField(this, "lit", 0);
    defineField(this, "diorama", null);
    defineField(this, "asked", 0);
    defineField(this, "time", -1);
    defineField(this, "timeTo", 0.38);
    defineField(this, "touched", false);
    defineField(this, "stop");
    defineField(this, "matrix", new rs());
    defineField(this, "trace", null);
    defineField(this, "traced", HAS_WEBGPU);
    defineField(this, "relightDue", false);
    defineField(this, "seen", new rs());
    defineField(this, "phase", "still");
    defineField(this, "phaseFor", 0);
    defineField(this, "waiting", null);
    defineField(this, "timeLater", false);
    defineField(this, "traceDue", false);
    defineField(this, "glide", null);
    this.stage = s;
    this.on = a;
    const { scene: e, camera: n, canvas: o, renderer: h } = s;
    h.shadowMap.enabled = true;
    h.shadowMap.type = js;
    n.near = 2;
    n.far = 4000;
    n.position.set(260, 190, 300);
    n.updateProjectionMatrix();
    this.sun = new Ss("#ffe3bd", 3.2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(DEVICE ? 2048 : 4096);
    const c = this.sun.shadow.camera;
    c.left = c.bottom = -260;
    c.right = c.top = 260;
    c.near = 1;
    c.far = 1400;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.3;
    this.sun.shadow.radius = 4;
    this.sky = new _s("#d2ddff", "#4a3e2c", 1.7);
    e.add(this.sun, this.sun.target, this.sky);
    for (let v = 0; v < it; v++) {
      const M = new Ls("#ffae58", 0, 34, 1.8);
      M.position.set(0, -10000, 0);
      this.lampLights.push(M);
      e.add(M);
    }
    this.clouds = new Ks(
      {
        size: 8,
        base: 20,
        top: 50,
        tops: new Float32Array(64),
      },
      {
        cover: WEATHER_PRESETS[1].cover,
        rayleigh: 0.0017,
        mie: 0.0036,
      },
    );
    this.clouds.mesh.visible = false;
    e.add(this.clouds.mesh);
    const r = new Ns({
      roughness: 0.9,
      metalness: 0,
    });
    const l = DEVICE ? ss(1) : this.clouds.shadow(A);
    const m = ns("glow", "float");
    const x = ts(0.6, 0.9, m);
    const f = Ts(Ps.mul(1.2).add(A.x.mul(0.31)).add(A.z.mul(0.23)))
      .mul(0.18)
      .add(1);
    r.colorNode = Cs().rgb.mul(es(0.45, 1, l));
    r.aoNode = ns("ao", "float");
    r.emissiveNode = es(fs.mul(m).mul(0.55).mul(f), ms.mul(U), x).add(
      Qs.mul(z).mul(ts(P.sub(2.2), P, A.y)),
    );
    r.opacityNode = Is(A.y, P);
    r.alphaTest = 0.5;
    this.material = r;
    this.controls = new Ws(n, o);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.minDistance = 40;
    this.controls.maxDistance = 900;
    this.controls.maxPolarAngle = Math.PI * 0.47;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.45;
    this.controls.addEventListener("start", () => {
      if (!this.touched) {
        this.on.input();
      }
      this.touched = true;
      this.glide = null;
      this.controls.autoRotate = false;
    });
    this.stop = s.onFrame((v) => this.frame(v));
    if (HAS_WEBGPU) {
      this.loadTrace();
    }
  }
  async loadTrace() {
    const { HomesteadTrace: s } = await Es(
      async () => {
        const { HomesteadTrace: n } = await import("./trace-bXEyNT3K.js");
        return {
          HomesteadTrace: n,
        };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    );
    const a = this.stage.canvas.parentElement;
    if (!a || this.asked < 0) {
      return;
    }
    const e = await s.create(
      a,
      this.stage.camera,
      new j(NIGHT_SKY),
      this.clouds.mesh,
      (n) => {
        var o;
        var h;
        if (this.traced) {
          if ((h = (o = this.on).traced) != null) {
            h.call(o, n);
          }
        }
      },
    );
    if (e) {
      if (this.asked < 0) {
        e.dispose();
        return;
      }
      this.trace = e;
      if (this.diorama && this.phase === "still") {
        e.show(this.diorama, this.traceLight());
      } else if (this.diorama) {
        this.traceDue = true;
      }
      if (this.land) {
        e.follow(this.land, [this.smoke, this.flies]);
      }
    }
  }
  picture() {
    return new Promise((s, a) => {
      const e = this.stage.onFrame(() => {
        e();
        queueMicrotask(() => {
          var n;
          try {
            const o = this.stage.canvas;
            const h = document.createElement("canvas");
            h.width = o.width;
            h.height = o.height;
            const c = h.getContext("2d");
            if (!c) {
              throw new Error("No 2D canvas");
            }
            c.drawImage(o, 0, 0);
            const r = (n = this.trace) == null ? undefined : n.view;
            if (r && this.traced) {
              const l = Number(getComputedStyle(r.canvas).opacity);
              if (l > 0) {
                c.globalAlpha = l;
                c.drawImage(r.canvas, 0, 0, h.width, h.height);
              }
            }
            h.toBlob((l) => (l ? s(l) : a(new Error("No image"))), "image/png");
          } catch (o) {
            a(o);
          }
        });
      });
    });
  }
  setTraced(s) {
    var a;
    var e;
    var n;
    this.traced = s && HAS_WEBGPU;
    if (!this.traced) {
      if ((a = this.trace) != null) {
        a.frame(
          true,
          this.stage.camera.position.distanceTo(this.controls.target),
        );
      }
      if ((n = (e = this.on).traced) != null) {
        n.call(e, null);
      }
    }
  }
  traceLight() {
    return {
      sun: this.sun,
      sky: this.sky,
      lamps: this.lampLights,
      lit: this.lit,
      glow: U.value,
      glowColour: ms.value,
    };
  }
  show(s) {
    const a = ++this.asked;
    if (
      this.land &&
      !REDUCED_MOTION &&
      this.phase !== "melt" &&
      this.phase !== "wait"
    ) {
      this.phase = "melt";
      this.phaseFor = 0;
      if (this.smoke) {
        this.smoke.visible = false;
      }
      if (this.flies) {
        this.flies.visible = false;
      }
    }
    this.maker
      .make({
        seed: s,
        voxel: DEVICE ? 0.75 : 0.5,
      })
      .then((e) => {
        if (a === this.asked) {
          if (this.phase === "melt") {
            this.waiting = e;
          } else {
            this.arrive(e);
          }
          this.on.made({
            plan: e.plan,
            ground: e.ground,
            stats: e.stats,
            size: e.size,
            voxel: e.voxel,
          });
        }
      })
      .catch((e) => {
        if (a === this.asked) {
          this.on.failed(e instanceof Error ? e.message : String(e));
        }
      });
  }
  arrive(s) {
    this.waiting = null;
    if (this.timeLater) {
      this.timeLater = false;
      this.light((this.time = this.timeTo));
    }
    this.phase = REDUCED_MOTION ? "still" : "build";
    this.swap(s);
    if (!REDUCED_MOTION) {
      this.phaseFor = 0;
      P.value = -1;
      z.value = 1;
      if (this.smoke) {
        this.smoke.visible = false;
      }
      if (this.flies) {
        this.flies.visible = false;
      }
    }
  }
  swap(s) {
    var p;
    var y;
    const { scene: a, camera: e } = this.stage;
    const n = !this.land;
    this.drop();
    this.diorama = s;
    const o = new As();
    o.setAttribute("position", new I(s.mesh.positions, 3));
    o.setAttribute("normal", new I(s.mesh.normals, 3));
    o.setAttribute("color", new I(s.mesh.colours, 3));
    o.setAttribute("ao", new I(s.mesh.ao, 1));
    o.setAttribute("glow", new I(s.mesh.glow, 1));
    o.setIndex(new I(s.mesh.index, 1));
    o.computeBoundingSphere();
    this.land = new zs(o, this.material);
    this.land.castShadow = true;
    this.land.receiveShadow = true;
    a.add(this.land);
    const h = s.size / 2;
    const c = new W(0, s.focus[1] + 6, 0);
    const r = e.position.clone().sub(this.controls.target);
    const l = at(s, n ? undefined : Math.atan2(r.z, r.x) + tt);
    if (n || REDUCED_MOTION) {
      this.controls.target.copy(c);
      e.position.copy(c).add(l);
    } else {
      this.glide = {
        target: [this.controls.target.clone(), c],
        from: [
          new Z().setFromVector3(e.position.clone().sub(this.controls.target)),
          new Z().setFromVector3(l),
        ],
      };
    }
    this.controls.maxDistance = s.size * 3;
    this.controls.update();
    const m = this.sun.shadow.camera;
    m.left = m.bottom = -s.size * 0.86;
    m.right = m.top = s.size * 0.86;
    m.far = s.size * 4;
    m.updateProjectionMatrix();
    this.sun.target.position.set(0, s.focus[1], 0);
    const x = 1 / s.voxel;
    this.clouds.setZoom(x);
    this.clouds.setCeiling(s.size * 1.3);
    this.clouds.setBounds({
      size: s.size,
      base: s.groundHigh / x + 34,
      top: s.groundHigh / x + 62,
      tops: Float32Array.from(s.tops, (w) => w / x),
      ground: s.groundLow / x,
    });
    this.clouds.mesh.visible = !DEVICE;
    const f = s.lights.length / 3;
    this.lit = Math.min(f, this.lampLights.length);
    this.lampLights.forEach((w, S) => {
      if (S >= this.lit) {
        return w.position.set(0, -10000, 0);
      }
      const _ = Math.floor((S * f) / this.lit) * 3;
      w.position.set(s.lights[_] - h, s.lights[_ + 1] + 1, s.lights[_ + 2] - h);
    });
    this.light(this.time < 0 ? this.timeTo : this.time);
    if (this.phase === "still") {
      if ((p = this.trace) != null) {
        p.show(s, this.traceLight());
      }
    } else {
      this.traceDue = true;
    }
    const v = s.smokes.length / 3;
    if (v) {
      const w = new hs({
        transparent: true,
      });
      w.colorNode = as(ps, 0.3);
      w.depthWrite = false;
      this.smoke = new cs(new ls(1, 1, 1), w, v * SMOKE_PUFFS);
      this.smoke.frustumCulled = false;
      a.add(this.smoke);
    }
    const M = new hs();
    M.colorNode = as(2.4, 3, 0.9, 1);
    this.flies = new cs(new ls(0.5, 0.5, 0.5), M, FLIES_COUNT);
    this.flies.frustumCulled = false;
    a.add(this.flies);
    if ((y = this.trace) != null) {
      y.follow(this.land, [this.smoke, this.flies]);
    }
  }
  drop() {
    const { scene: s } = this.stage;
    for (const a of [this.land, this.smoke, this.flies]) {
      if (a) {
        s.remove(a);
        a.geometry.dispose();
        if (a !== this.land) {
          a.material.dispose();
        }
      }
    }
    this.land = this.smoke = this.flies = null;
  }
  setCover(s) {
    this.clouds.look.cover = s;
  }
  setTime(s) {
    if (this.time < 0) {
      this.light((this.time = s));
    }
    this.timeTo = s;
    if (this.phase === "melt" || this.phase === "wait") {
      this.timeLater = true;
    }
  }
  glideTo(s) {
    const a = this.glide;
    if (!a) {
      return;
    }
    const [e, n] = a.from;
    let o = n.theta - e.theta;
    o = Math.atan2(Math.sin(o), Math.cos(o));
    const h = new Z(
      e.radius + (n.radius - e.radius) * s,
      e.phi + (n.phi - e.phi) * s,
      e.theta + o * s,
    );
    this.controls.target.lerpVectors(a.target[0], a.target[1], s);
    this.stage.camera.position.setFromSpherical(h).add(this.controls.target);
    if (s >= 1) {
      this.glide = null;
    }
  }
  change(s) {
    var e;
    var n;
    if (this.phase === "still") {
      return;
    }
    this.phaseFor += s;
    const a = (((e = this.diorama) == null ? undefined : e.top) ?? 120) + 3;
    if (this.phase === "melt") {
      const o = Math.min(1, this.phaseFor / st);
      P.value = a + (-1 - a) * easeInOut(o);
      z.value = smoothstep(0, 0.25, o);
      this.clouds.setOpacity(1 - easeInOut(o));
      if (o >= 1) {
        this.phase = "wait";
        if (this.waiting) {
          this.arrive(this.waiting);
        }
      }
    } else if (this.phase === "wait") {
      P.value = -1;
      this.clouds.setOpacity(0);
      if (this.waiting) {
        this.arrive(this.waiting);
      }
    } else {
      const o = Math.min(1, this.phaseFor / et);
      P.value = -1 + (a + 1) * easeInOut(o);
      this.glideTo(easeInOut(o));
      z.value = 1 - smoothstep(0.75, 1, o);
      this.clouds.setOpacity(smoothstep(0.6, 1, o));
      if (o >= 1) {
        this.phase = "still";
        P.value = 100000;
        z.value = 0;
        if (this.smoke) {
          this.smoke.visible = true;
        }
        if (this.flies) {
          this.flies.visible = true;
        }
        if (this.traceDue && this.diorama) {
          this.traceDue = false;
          if ((n = this.trace) != null) {
            n.show(this.diorama, this.traceLight());
          }
        }
      }
    }
  }
  light(s) {
    var w;
    this.relightDue = true;
    const a = s > 1.08;
    const e = 1 - smoothstep(1, 1.08, s);
    const n = smoothstep(1.08, 1.3, s);
    const o = smoothstep(1.02, 1.3, s);
    const h = Math.min(s, 1);
    const c = Math.max(0, Math.sin(Math.PI * h));
    const r = ((5 + c * 56) * Math.PI) / 180;
    const l = ((h - 0.5) * 200 * Math.PI) / 180;
    const m = a
      ? new W(-0.5, 0.72, 0.48).normalize()
      : new W(
          Math.cos(r) * Math.sin(l),
          Math.sin(r),
          -Math.cos(r) * Math.cos(l),
        );
    const x = (((w = this.diorama) == null ? undefined : w.size) ?? 300) * 1.6;
    this.sun.position.copy(m).multiplyScalar(x).add(this.sun.target.position);
    const f = smoothstep(0.08, 0.75, c);
    const v = new j(h < 0.5 ? "#ff9a78" : "#ff7436");
    const M = a ? new j("#9db6ff") : v.clone().lerp(new j("#fff1de"), f);
    this.sun.color.copy(M);
    this.sun.intensity = a ? n * 0.9 : (2 + smoothstep(0, 0.6, c) * 1.5) * e;
    this.clouds.sun.value.copy(m);
    this.clouds.sunColour.value
      .set(M.r, M.g, M.b)
      .multiplyScalar(a ? n * 0.4 : (1.1 + f * 0.4) * e);
    this.sky.color
      .set(h < 0.5 ? "#8f96d6" : "#a088c0")
      .lerp(new j("#d2ddff"), f)
      .lerp(new j("#3c4c8c"), o);
    this.sky.groundColor
      .set("#3a3036")
      .lerp(new j("#4a3e2c"), f)
      .lerp(new j("#14161f"), o);
    this.sky.intensity = (1.45 + f * 0.3) * (1 - o * 0.5);
    const p = this.sky.color;
    this.clouds.skyColour.value
      .set(p.r, p.g, p.b)
      .multiplyScalar((0.25 + f * 0.12) * (1 - o * 0.55));
    const y = 1 - smoothstep(0.25, 0.7, f);
    U.value = (3.2 + o * 1.2) * y;
    this.lampLights.forEach((S, _) => {
      S.intensity = _ < this.lit ? (26 + o * 30) * y : 0;
    });
    fs.value
      .set(h < 0.5 ? "#ffb89a" : "#ffa050")
      .lerp(new j("#cfe6f4"), f * 0.9)
      .multiplyScalar(0.3 + f * 0.7)
      .lerp(new j("#3a4a78"), o);
    ps.value.set("#6a6470").lerp(new j("#dcdce0"), f).lerp(new j("#3a3c4a"), o);
  }
  frame(s) {
    const { camera: a } = this.stage;
    this.change(s);
    if (
      !this.timeLater &&
      this.time >= 0 &&
      Math.abs(this.timeTo - this.time) > 0.0001
    ) {
      this.time += (this.timeTo - this.time) * (1 - Math.exp(-s * 2.2));
      this.light(this.time);
    }
    this.controls.autoRotate = !this.touched && !this.paused && !this.traced;
    if (!this.paused && !DEVICE) {
      this.clouds.update(s);
    }
    this.controls.update(s);
    this.clouds.setEye(a.position, a.near);
    if (this.trace && this.traced) {
      a.updateMatrixWorld();
      const c =
        Math.abs(this.timeTo - this.time) > 0.001 || this.phase !== "still";
      const r = !a.matrixWorld.equals(this.seen) || c;
      this.seen.copy(a.matrixWorld);
      if (!c && this.relightDue) {
        this.relightDue = false;
        this.trace.relight(this.traceLight());
      }
      this.trace.frame(r, a.position.distanceTo(this.controls.target));
    }
    CAMERA_FOCUS.distance.value = a.position.distanceTo(this.controls.target);
    CAMERA_FOCUS.range.value = CAMERA_FOCUS.distance.value * 0.55;
    const e = this.diorama;
    if (!e) {
      return;
    }
    const n = e.size / 2;
    const o = performance.now() / 1000;
    const h = this.matrix;
    if (this.smoke) {
      const c = e.smokes.length / 3;
      for (let r = 0; r < c; r++) {
        for (let l = 0; l < SMOKE_PUFFS; l++) {
          const m = (o * 0.16 + l / SMOKE_PUFFS + r * 0.37) % 1;
          const x = (0.9 + m * 2.2) * (1 - smoothstep(0.7, 1, m));
          h.makeScale(x, x, x);
          h.setPosition(
            e.smokes[r * 3] - n + m * 9 + Math.sin(o + l * 2.1) * 0.8,
            e.smokes[r * 3 + 1] + m * 26,
            e.smokes[r * 3 + 2] - n + Math.cos(o * 0.8 + l) * 0.8,
          );
          this.smoke.setMatrixAt(r * SMOKE_PUFFS + l, h);
        }
      }
      this.smoke.instanceMatrix.needsUpdate = true;
    }
    if (this.flies) {
      const c = U.value > 1.2 ? 1 : 0;
      for (let r = 0; r < FLIES_COUNT; r++) {
        const l = r * 2.399;
        const m = 14 + ((r * 37) % 60);
        const x = Math.sin(o * (1.4 + (r % 5) * 0.3) + r) > 0.2 ? c : 0;
        h.makeScale(x, x, x);
        h.setPosition(
          e.focus[0] -
            n +
            Math.cos(l + o * 0.07) * m +
            Math.sin(o * 0.6 + r) * 3,
          e.focus[1] + 4 + ((r * 13) % 9) + Math.sin(o * 0.9 + r * 1.7) * 1.5,
          e.focus[2] -
            n +
            Math.sin(l + o * 0.07) * m +
            Math.cos(o * 0.5 + r) * 3,
        );
        this.flies.setMatrixAt(r, h);
      }
      this.flies.instanceMatrix.needsUpdate = true;
    }
  }
  dispose() {
    var s;
    this.stop();
    this.asked = -1;
    if ((s = this.trace) != null) {
      s.dispose();
    }
    this.trace = null;
    this.drop();
    this.material.dispose();
    this.stage.scene.remove(this.clouds.mesh);
    this.clouds.dispose();
    this.controls.dispose();
    this.maker.dispose();
  }
}
const ks = ({ r1: i, r2: s, n: a = 8 }) =>
  t.jsx("g", {
    className: "sky__rays",
    children: Array.from(
      {
        length: a,
      },
      (e, n) => {
        const o = (n / a) * Math.PI * 2;
        return t.jsx(
          "line",
          {
            x1: 10 + Math.cos(o) * i,
            y1: 10 + Math.sin(o) * i,
            x2: 10 + Math.cos(o) * s,
            y2: 10 + Math.sin(o) * s,
          },
          n,
        );
      },
    ),
  });
const ws = ({ kind: i }) =>
  t.jsxs("svg", {
    viewBox: "0 0 20 20",
    className: `sky sky--${i}`,
    "aria-hidden": "true",
    children: [
      t.jsx("defs", {
        children: t.jsx("clipPath", {
          id: `sky-above-${i}`,
          children: t.jsx("rect", {
            x: "0",
            y: "0",
            width: "20",
            height: "13.5",
          }),
        }),
      }),
      t.jsx("g", {
        className: "sky__rise",
        clipPath: `url(#sky-above-${i})`,
        children: t.jsxs("g", {
          transform: "translate(0 3.5)",
          children: [
            t.jsx(ks, {
              r1: 6,
              r2: 8.2,
              n: 10,
            }),
            t.jsx("circle", {
              className: "sky__sun",
              cx: "10",
              cy: "10",
              r: "4.2",
            }),
          ],
        }),
      }),
      t.jsx("line", {
        className: "sky__ground",
        x1: "2",
        y1: "14.5",
        x2: "18",
        y2: "14.5",
      }),
      t.jsx("line", {
        className: "sky__ground sky__ground--far",
        x1: "5",
        y1: "17",
        x2: "15",
        y2: "17",
      }),
    ],
  });
const os = ({ className: i = "" }) =>
  t.jsxs("g", {
    className: `sky__sunny ${i}`,
    children: [
      t.jsx(ks, {
        r1: 5.8,
        r2: 8,
      }),
      t.jsx("circle", {
        className: "sky__sun",
        cx: "10",
        cy: "10",
        r: "3.8",
      }),
    ],
  });
const Q =
  "M5.5 15.5h9.2a3.3 3.3 0 0 0 .3-6.6 4.5 4.5 0 0 0-8.6-1A3.8 3.8 0 0 0 5.5 15.5z";
const nt = [
  t.jsx(
    ws,
    {
      kind: "dawn",
    },
    "dawn",
  ),
  t.jsx(
    "svg",
    {
      viewBox: "0 0 20 20",
      className: "sky sky--day",
      "aria-hidden": "true",
      children: t.jsx(os, {}),
    },
    "day",
  ),
  t.jsx(
    ws,
    {
      kind: "dusk",
    },
    "dusk",
  ),
  t.jsxs(
    "svg",
    {
      viewBox: "0 0 20 20",
      className: "sky sky--night",
      "aria-hidden": "true",
      children: [
        t.jsx("path", {
          className: "sky__moon",
          d: "M13.8 13.9A6 6 0 0 1 8 3.4a6.4 6.4 0 1 0 8.4 8.6 6 6 0 0 1-2.6 1.9z",
        }),
        t.jsx("path", {
          className: "sky__star",
          d: "M15 2.6l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z",
        }),
        t.jsx("circle", {
          className: "sky__star sky__star--2",
          cx: "17.4",
          cy: "9",
          r: "0.7",
        }),
      ],
    },
    "night",
  ),
];
const rt = [
  t.jsx(
    "svg",
    {
      viewBox: "0 0 20 20",
      className: "sky sky--clear",
      "aria-hidden": "true",
      children: t.jsx(os, {}),
    },
    "clear",
  ),
  t.jsxs(
    "svg",
    {
      viewBox: "0 0 20 20",
      className: "sky sky--fair",
      "aria-hidden": "true",
      children: [
        t.jsx("g", {
          transform: "translate(3 -3) scale(0.78)",
          children: t.jsx(os, {}),
        }),
        t.jsx("g", {
          className: "sky__drift",
          children: t.jsx("path", {
            className: "sky__cloud",
            d: Q,
            transform: "translate(-1.5 1.5)",
          }),
        }),
      ],
    },
    "fair",
  ),
  t.jsxs(
    "svg",
    {
      viewBox: "0 0 20 20",
      className: "sky sky--heavy",
      "aria-hidden": "true",
      children: [
        t.jsx("path", {
          className: "sky__cloud sky__cloud--back",
          d: Q,
          transform: "translate(3 -3.5) scale(0.85)",
        }),
        t.jsx("path", {
          className: "sky__cloud sky__cloud--dark",
          d: Q,
          transform: "translate(-1.5 1.5)",
        }),
        t.jsxs("g", {
          className: "sky__drops",
          children: [
            t.jsx("line", {
              x1: "7",
              y1: "18",
              x2: "6.4",
              y2: "19.6",
            }),
            t.jsx("line", {
              x1: "10.5",
              y1: "18",
              x2: "9.9",
              y2: "19.6",
            }),
            t.jsx("line", {
              x1: "14",
              y1: "18",
              x2: "13.4",
              y2: "19.6",
            }),
          ],
        }),
      ],
    },
    "heavy",
  ),
];
const ht = [
  {
    keys: ["drag"],
    does: "Turn",
  },
  {
    keys: ["scroll"],
    does: "Come closer",
  },
  {
    keys: ["R"],
    does: "Roll another homestead",
  },
];
const ct = TIME_PRESETS.map((i) => i.name);
const lt = WEATHER_PRESETS.map((i) => i.name);
const dt = is();
const ut = `${dt}?lat=0.9862&lon=154.8613&alt=2.1&tilt=-19.7&heading=-21.5&sun=150`;
const mt = "M10 2.8l1.7 5.5 5.5 1.7-5.5 1.7-1.7 5.5-1.7-5.5-5.5-1.7 5.5-1.7z";
const ft = "M10 3.5v9M6 8.5l4 4 4-4M4.5 15.5h11";
const pt =
  "M10 3.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M3.5 10h13M10 3.5c-2 2-2.6 4.4-2.6 6.5s.6 4.5 2.6 6.5M10 3.5c2 2 2.6 4.4 2.6 6.5s-.6 4.5-2.6 6.5";
const gt = t.jsxs(t.Fragment, {
  children: [
    t.jsx("h3", {
      children: "How it’s made",
    }),
    t.jsxs("div", {
      className: "coach__cols",
      children: [
        t.jsxs("section", {
          children: [
            t.jsx("h4", {
              children: "From a number",
            }),
            t.jsx("p", {
              children:
                "The planet’s own homestead generator lays each one out from its number: the ground, the house by the water, the clearing, fields and paths, and a kit of 26 buildings. A worker builds it in half-metre voxels.",
            }),
          ],
        }),
        t.jsxs("section", {
          children: [
            t.jsx("h4", {
              children: "Drawn live",
            }),
            t.jsx("p", {
              children:
                "three.js on WebGPU, its shaders in TSL: a sun with soft shadows, and the planet’s own cloud model marched through the air over the block.",
            }),
          ],
        }),
        t.jsxs("section", {
          children: [
            t.jsx("h4", {
              children: "Path-traced",
            }),
            t.jsxs("p", {
              children: [
                "Hold still on a desktop and it’s traced, light bouncing for real, by",
                " ",
                t.jsx("a", {
                  href: "https://github.com/gkjohnson/three-gpu-pathtracer",
                  children: "three-gpu-pathtracer",
                }),
                ", then cleaned up by Open Image Denoise. The clouds, smoke and fireflies go on moving over it.",
              ],
            }),
          ],
        }),
      ],
    }),
    t.jsxs("p", {
      className: "coach__links",
      children: [
        t.jsx("a", {
          href: is("docs.html#/homesteads"),
          children: "The homestead docs",
        }),
        t.jsx("a", {
          href: is("docs.html#/path-tracer"),
          children: "Path-traced stills",
        }),
      ],
    }),
    t.jsxs("p", {
      className: "coach__credits",
      children: [
        "Path tracing by",
        " ",
        t.jsx("a", {
          href: "https://github.com/gkjohnson/three-gpu-pathtracer",
          children: "three-gpu-pathtracer",
        }),
        " ",
        "and",
        " ",
        t.jsx("a", {
          href: "https://github.com/gkjohnson/three-mesh-bvh",
          children: "three-mesh-bvh",
        }),
        ", both by ",
        t.jsx("a", {
          href: "https://github.com/gkjohnson",
          children: "Garrett Johnson",
        }),
        "; denoising by",
        " ",
        t.jsx("a", {
          href: "https://github.com/pissang/oidn-webgpu",
          children: "oidn-webgpu",
        }),
        " (",
        t.jsx("a", {
          href: "https://github.com/pissang",
          children: "pissang",
        }),
        "), on Intel’s Open Image Denoise; drawn with ",
        t.jsx("a", {
          href: "https://threejs.org",
          children: "three.js",
        }),
        ".",
      ],
    }),
  ],
});
const CLOUD_STORAGE_KEY = "codevember.homesteads.clouds";
function wt() {
  try {
    const i = WEATHER_PRESETS.findIndex(
      (s) => s.name === localStorage.getItem(CLOUD_STORAGE_KEY),
    );
    if (i >= 0) {
      return i;
    }
  } catch {}
  return 1;
}
const xt = [0.2, 0.4, 0.25, 0.15];
function yt(i) {
  let s = Math.random();
  for (let a = 0; a < i.length; a++) {
    if ((s -= i[a]) < 0) {
      return a;
    }
  }
  return i.length - 1;
}
const kt = [
  [[10, 10]],
  [
    [6.5, 6.5],
    [13.5, 13.5],
  ],
  [
    [6, 6],
    [10, 10],
    [14, 14],
  ],
  [
    [6.5, 6.5],
    [13.5, 6.5],
    [6.5, 13.5],
    [13.5, 13.5],
  ],
  [
    [6, 6],
    [14, 6],
    [10, 10],
    [6, 14],
    [14, 14],
  ],
  [
    [6.5, 5.5],
    [13.5, 5.5],
    [6.5, 10],
    [13.5, 10],
    [6.5, 14.5],
    [13.5, 14.5],
  ],
];
function Mt({ seed: i, busy: s, onRoll: a }) {
  const e = k.useRef(i);
  const n = kt[i % 6];
  return t.jsxs("button", {
    type: "button",
    className: `roll${s ? " is-busy" : ""}`,
    "data-tip": "Another homestead · R",
    onClick: a,
    children: [
      t.jsx(
        "span",
        {
          className: "roll__die",
          "data-rolled": i !== e.current,
          children: t.jsxs("svg", {
            viewBox: "0 0 20 20",
            "aria-hidden": "true",
            children: [
              t.jsx("rect", {
                x: "1.5",
                y: "1.5",
                width: "17",
                height: "17",
                rx: "4.5",
              }),
              n.map(([o, h]) =>
                t.jsx(
                  "circle",
                  {
                    cx: o,
                    cy: h,
                    r: "1.7",
                  },
                  `${o},${h}`,
                ),
              ),
            ],
          }),
        },
        i,
      ),
      t.jsx("span", {
        className: "roll__label",
        children: "Random homestead",
      }),
    ],
  });
}
const vt = {
  riverside: "Riverside smallholding",
  stilt: "Stilt house on the flood plain",
  terraces: "Hillside terraces",
  forestGarden: "Forest garden",
  stripFarm: "Farm of long strips",
  compound: "Family compound",
  keepers: "Forest keepers’ station",
};
function bt() {
  const i = new URLSearchParams(location.hash.split("?")[1] ?? "").get("time");
  const s = TIME_PRESETS.findIndex((a) => a.name.toLowerCase() === i);
  if (s >= 0) {
    return s;
  } else {
    return 1;
  }
}
function xs(i) {
  for (const s of $s) {
    i.delete(s);
  }
  Vs("homesteads", String(i));
}
function jt() {
  const i = new URLSearchParams(location.hash.split("?")[1] ?? "").get("seed");
  const s = Number(i);
  if (i !== null && Number.isFinite(s)) {
    return Math.abs(Math.floor(s));
  } else {
    return 1;
  }
}
function HomesteadsApp() {
  const i = k.useRef(null);
  const [s, a] = k.useState(jt);
  const [e, n] = k.useState(null);
  const [o, h] = k.useState(null);
  const [c, r] = k.useState(bt);
  const [l, m] = k.useState(wt);
  const [x, f] = k.useState(false);
  const [v, M] = k.useState(false);
  const [p, y] = k.useState(HAS_WEBGPU);
  const [w, S] = k.useState(null);
  const [_, C] = k.useState(false);
  const { mount: O, error: Y } = Os(
    {
      background: NIGHT_SKY,
      post: Js,
      maxPixelRatio: Zs,
    },
    (d) => {
      const b = new ot(d, {
        made: (H) => {
          n(H);
          h(null);
        },
        failed: h,
        input: () => f(true),
        traced: S,
      });
      i.current = b;
      M(true);
      return () => {
        M(false);
        b.dispose();
        i.current = null;
      };
    },
  );
  k.useEffect(() => {
    if (!i.current) {
      return;
    }
    n(null);
    i.current.show(s);
    const d = new URLSearchParams(location.hash.split("?")[1] ?? "");
    d.set("seed", String(s));
    xs(d);
  }, [s, v]);
  k.useEffect(() => {
    const d = new URLSearchParams(location.hash.split("?")[1] ?? "");
    d.set("time", TIME_PRESETS[c].name.toLowerCase());
    xs(d);
  }, [c]);
  k.useEffect(() => {
    var d;
    if ((d = i.current) != null) {
      d.setTime(TIME_PRESETS[c].at);
    }
  }, [c, v]);
  k.useEffect(() => {
    var d;
    if ((d = i.current) != null) {
      d.setCover(WEATHER_PRESETS[l].cover);
    }
    try {
      localStorage.setItem(CLOUD_STORAGE_KEY, WEATHER_PRESETS[l].name);
    } catch {}
  }, [l, v]);
  k.useEffect(() => {
    var d;
    if ((d = i.current) != null) {
      d.setTraced(p);
    }
  }, [p, v]);
  const E = k.useCallback(() => {
    a(Math.floor(Math.random() * 100000));
    r(yt(xt));
    f(true);
  }, []);
  const X = k.useCallback(() => {
    var d;
    if ((d = i.current) != null) {
      d.picture()
        .then((b) => {
          const H = URL.createObjectURL(b);
          const q = document.createElement("a");
          q.href = H;
          q.download = `homestead-${s}.png`;
          q.click();
          setTimeout(() => URL.revokeObjectURL(H), 1000);
        })
        .catch((b) => console.warn("Homesteads: no picture", b));
    }
  }, [s]);
  k.useEffect(() => {
    const d = (b) => {
      if (
        !(b.target instanceof HTMLInputElement) &&
        !b.metaKey &&
        !b.ctrlKey &&
        !b.altKey
      ) {
        if (b.key === "r" || b.key === "R") {
          E();
        }
      }
    };
    addEventListener("keydown", d);
    return () => removeEventListener("keydown", d);
  }, [E]);
  const g = e == null ? undefined : e.plan;
  const B = g
    ? `${g.household.adults + g.household.children} (${g.household.years} years here)`
    : "…";
  return t.jsx(Bs, {
    slug: "homesteads",
    stage: O,
    error: Y ?? o,
    loading: e ? null : `Clearing homestead ${s}`,
    hud:
      p && w
        ? t.jsx(Xs, {
            status: w,
            open: _,
            onToggle: () => C((d) => !d),
          })
        : null,
    controls: ht,
    touched: x,
    notesShut: true,
    quiet: true,
    coachMore: gt,
    info: t.jsx(Us, {
      id: s,
      swatch: "#e0b070",
      name: (g == null ? undefined : g.name) ?? `Homestead ${s}`,
      epithet: g ? `${vt[g.character]} · No. ${s}` : "In the forest",
      about: g
        ? t.jsxs(t.Fragment, {
            children: [
              g.about,
              " They live by ",
              g.household.living,
              ". Laid out from its number alone, on ground made from the same number: every one is different.",
            ],
          })
        : "A clearing in the forest, laid out from a number.",
      facts: [
        ["Cleared", g ? `${g.facts.clearedAcres.toFixed(1)} acres` : "…"],
        ["Tilled", g ? `${g.facts.tilledAcres.toFixed(1)} acres` : "…"],
        ["Buildings", g ? String(g.buildings.length) : "…"],
        ["People", B],
      ],
    }),
    split: true,
    dockLabel: "Homesteads",
    dock: t.jsxs(t.Fragment, {
      children: [
        t.jsx(us, {
          label: "Time of day",
          options: ct,
          icons: nt,
          value: c,
          onChange: (d) => {
            r(d);
            f(true);
          },
        }),
        t.jsx(Mt, {
          seed: s,
          busy: !e,
          onRoll: E,
        }),
        !DEVICE &&
          t.jsx(us, {
            label: "Clouds",
            options: lt,
            icons: rt,
            value: l,
            onChange: m,
          }),
        HAS_WEBGPU &&
          t.jsx(ds, {
            className: "traced",
            icon: t.jsx(J, {
              d: mt,
            }),
            tip: p
              ? "Path tracing when still · on"
              : "Path tracing when still · off",
            held: p,
            onClick: () => y((d) => !d),
          }),
      ],
    }),
    asideLabel: "Share",
    aside: t.jsxs(t.Fragment, {
      children: [
        t.jsx(Hs, {}),
        t.jsx(ds, {
          icon: t.jsx(J, {
            d: ft,
          }),
          tip: "Save the picture as it is now",
          onClick: X,
          disabled: !e,
        }),
        t.jsx("a", {
          className: "ctl ctl--icon",
          href: ut,
          "aria-label": "Homesteads on the planet itself",
          "data-tip": "Homesteads on the planet itself",
          children: t.jsx(J, {
            d: pt,
          }),
        }),
      ],
    }),
  });
}
export { HomesteadsApp as default };
