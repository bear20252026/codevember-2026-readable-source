/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: voxel-scene-Czw5idom.js
 * Original SHA-256: eaba31603f6bee2fa3886d4713dfb30c75362630249ac4ca62c4ad42e736fdef
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/voxel-scene-Czw5idom.js.
 */
var ct = Object.defineProperty;
var lt = (g, t, s) =>
  t in g
    ? ct(g, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: s,
      })
    : (g[t] = s);
var r = (g, t, s) => lt(g, typeof t != "symbol" ? t + "" : t, s);
import {
  cU as mt,
  cr as ut,
  cs as dt,
  W as $,
  aJ as K,
  aR as Z,
  a6 as P,
  u as B,
  b9 as ft,
  aq as gt,
  bg as pt,
  C as I,
  bf as nt,
  i as E,
  c as O,
  cZ as q,
  m as N,
  X as G,
  al as X,
  aF as xt,
  o as J,
  a3 as wt,
  cY as Mt,
  dL as Y,
  dM as Q,
  be as F,
  dN as vt,
  dO as zt,
  aB as bt,
  y as kt,
  l as yt,
  L as At,
  F as Tt,
  dP as St,
  bs as Ct,
  co as Ft,
  bv as Lt,
  bw as tt,
} from "./codevember-DZnWM2p0.js";
import { V as Pt, O as Bt, d as Rt } from "./OrbitControls-DcJEWO65.js";
import { d as Dt } from "./data-url-C7upSYRT.js";
import { i as Wt } from "./device-BjAlnH9D.js";
function It(g = "/planet") {
  const t = new Worker(
    new URL("./diorama.worker-DxuLrjez.js", import.meta.url),
    {
      type: "module",
    },
  );
  const s = new Map();
  let e = 0;
  t.onmessage = (o) => {
    const i = s.get(o.data.id);
    if (i) {
      s.delete(o.data.id);
      if ("error" in o.data) {
        i.reject(new Error(o.data.error));
      } else {
        i.resolve(o.data.diorama);
      }
    }
  };
  return {
    make(o, i) {
      return new Promise((a, n) => {
        const c = e++;
        s.set(c, {
          resolve: a,
          reject: n,
        });
        const f = {
          id: c,
          base: g,
          site: o,
          options: i,
        };
        t.postMessage(f);
      });
    },
    dispose() {
      t.terminate();
      s.clear();
    },
  };
}
const _ = {
  distance: B(300),
  range: B(140),
};
const Xt = [
  {
    name: "Dawn",
    at: 0.05,
  },
  {
    name: "Day",
    at: 0.4,
  },
  {
    name: "Dusk",
    at: 0.95,
  },
];
const Jt = [
  {
    name: "Clear",
    cover: 0.16,
  },
  {
    name: "Fair",
    cover: 0.28,
  },
  {
    name: "Heavy",
    cover: 0.7,
  },
];
function Yt(g) {
  const t = g.getTextureNode("output");
  const s = Rt(t, g.getViewZNode(), _.distance, _.range, 1.2);
  const e = bt(t, 0.55, 0.45, 0.9);
  const o = N(E(1), E(0.62), kt(0.35, 0.95, yt(At.sub(0.5)).mul(1.35)));
  return Tt(s.rgb.add(e.rgb).mul(o), 1);
}
const U = Wt();
const Qt = U ? 1.5 : 2;
const Et = "#1b1e27";
const R = B(0);
const j = B(0);
const Vt = B(new I(Et));
const rt = 7;
const ht = St(128, rt);
const Ot = (() => {
  const t = new Float32Array(65536);
  for (let e = 0; e < 16384; e++) {
    t.set(ht.top.subarray(e * 3, e * 3 + 3), e * 4);
    t[e * 4 + 3] = 1;
  }
  const s = new Ct(t, 128, 128, Ft, Lt);
  s.minFilter = tt;
  s.magFilter = tt;
  s.needsUpdate = true;
  return s;
})();
const st = B(1);
const et = B(new I("#ffc98a"));
const D = (g, t, s) => {
  const e = Math.max(0, Math.min(1, (s - g) / (t - g)));
  return e * e * (3 - e * 2);
};
function Nt() {
  const g = ht;
  const t = new K();
  t.setAttribute("position", new F(g.positions, 3));
  t.setAttribute("normal", new F(g.normals, 3));
  t.setAttribute("color", new F(g.colours, 3));
  t.setAttribute("ao", new F(g.ao, 1));
  t.setIndex(new F(g.index, 1));
  t.computeBoundingSphere();
  const s = new nt({
    roughness: 0.95,
    metalness: 0,
    vertexColors: true,
  });
  s.aoNode = G("ao");
  const e = new $(t, s);
  e.receiveShadow = true;
  e.castShadow = true;
  return e;
}
const l = 128;
const Ut = 48;
const W = [1, 2, 4];
const H = 840;
const it = 6;
const ot = 40;
const $t = 0.6;
const Kt = 1.3;
const Gt = 2.5;
const at = new P(-0.55, 0.62, -0.55).normalize();
class ts {
  constructor(
    t,
    s,
    e = {
      sink: Kt,
      hold: $t,
      rise: Gt,
    },
  ) {
    r(this, "paused", false);
    r(this, "group", new Z());
    r(this, "mesh", null);
    r(this, "material");
    r(this, "clipMaterial");
    r(this, "clouds");
    r(this, "controls");
    r(this, "maker", It(Dt("planet")));
    r(this, "sun");
    r(this, "rise", 1);
    r(this, "sink", 1);
    r(this, "sinking", false);
    r(this, "flatFor", 0);
    r(this, "cloudFade", 0);
    r(this, "next", null);
    r(this, "wanted", 0);
    r(this, "stopFrame");
    r(this, "target", new P());
    r(this, "sky");
    r(this, "time", -1);
    r(this, "timeTo", 0.4);
    r(this, "roaming", null);
    r(this, "centre", {
      x: 0,
      z: 0,
    });
    r(this, "area", null);
    r(this, "areaAsked", 0);
    r(this, "areaBuilding", false);
    r(this, "scale", 1);
    r(this, "scaleTo", 1);
    r(this, "levelTo", null);
    r(this, "cloudK", 1);
    r(this, "walls", []);
    r(this, "topsAt", "");
    r(this, "vel", {
      x: 0,
      z: 0,
    });
    r(this, "moved", {
      x: 0,
      z: 0,
    });
    r(this, "buildSecs", 0.3);
    r(this, "clip", B(1000000));
    r(this, "windowTops", new Float32Array(l * l));
    r(this, "landTop", 0);
    r(this, "ray", new ft());
    r(this, "pointer", new gt());
    r(this, "block", new pt());
    r(this, "deckWatch", null);
    r(this, "inset", 0);
    r(this, "viewAt", "");
    this.stage = t;
    this.on = s;
    this.timing = e;
    const { scene: o, camera: i, canvas: a, renderer: n } = t;
    n.shadowMap.enabled = true;
    n.shadowMap.type = mt;
    this.sun = new ut("#ffe3bd", 3.2);
    this.sun.position.copy(at).multiplyScalar(220);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(U ? 2048 : 4096);
    const c = this.sun.shadow.camera;
    c.left = -l * 0.85;
    c.right = l * 0.85;
    c.top = l * 0.85;
    c.bottom = -l * 0.85;
    c.near = 1;
    c.far = 600;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.25;
    this.sun.shadow.radius = 4;
    o.add(this.sun, this.sun.target);
    this.sky = new dt("#d2ddff", "#4a3e2c", 1.7);
    o.add(this.sky);
    o.add(this.group, Nt());
    this.clouds = new Pt({
      size: l,
      base: 20,
      top: 50,
      tops: new Float32Array(l * l),
    });
    this.clouds.sun.value.copy(at);
    this.clouds.mesh.visible = false;
    o.add(this.clouds.mesh);
    this.material = this.landMaterial(false);
    this.clipMaterial = this.landMaterial(true);
    for (const [z, m] of [
      ["x", 1],
      ["x", -1],
      ["z", 1],
      ["z", -1],
    ]) {
      const u = new $(new K(), this.clipMaterial);
      u.castShadow = true;
      u.receiveShadow = true;
      u.visible = false;
      this.group.add(u);
      this.walls.push({
        axis: z,
        sign: m,
        mesh: u,
        at: "",
        first: 0,
        last: -1,
        cap: 0,
      });
    }
    i.fov = 24;
    i.near = 1;
    i.far = 3000;
    i.updateProjectionMatrix();
    const f = l * 0.7;
    const h = (i.fov * Math.PI) / 360;
    const d = Math.atan(Math.tan(h) * i.aspect);
    const p = f / Math.sin(Math.min(h, d));
    i.position.set(1, 0.9, 1.05).normalize().multiplyScalar(p);
    this.controls = new Bt(i, a);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.35;
    this.controls.minDistance = l * 0.9;
    this.controls.maxDistance = Math.max(l * 5, p * 1.6);
    this.controls.maxPolarAngle = Math.PI * 0.46;
    this.controls.target.set(0, 12, 0);
    this.controls.addEventListener("start", () => s.input());
    this.stopFrame = t.onFrame((z) => this.frame(z));
  }
  show(t) {
    const s = ++this.wanted;
    if (this.mesh) {
      this.sinking = true;
    }
    this.maker
      .make(t, {
        voxelsPerCell: l / t.cells,
        trees: 0.78,
        exaggeration: 2,
        mostRelief: t.mostRelief ?? 40,
        seed: t.face * 1000 + t.x + t.y,
        ...t.build,
      })
      .then(
        (e) => {
          if (s === this.wanted) {
            this.next = {
              d: e,
              name: t.name,
            };
          }
        },
        (e) => this.on.failed(e.message),
      );
  }
  swapArea(t) {
    if (!this.mesh || !t.voxels) {
      return;
    }
    const s = this.mesh.visible;
    this.dropLand();
    this.mesh = this.makeLand(t);
    this.mesh.visible = s;
    this.area = {
      ox: t.origin[0],
      oz: t.origin[1],
      size: t.size,
      levels: t.levels,
      voxels: t.voxels,
      tops: t.tops,
    };
    this.landTop = t.tops.reduce((e, o) => Math.max(e, o), 0);
    this.resetWalls();
    this.slide();
  }
  makeLand(t) {
    const s = (o) => {
      const i = new K();
      i.setAttribute("position", new F(o.positions, 3));
      i.setAttribute("normal", new F(o.normals, 3));
      i.setAttribute("color", new F(o.colours, 3));
      i.setAttribute("ao", new F(o.ao, 1));
      i.setAttribute("glow", new F(o.glow, 1));
      i.setIndex(new F(o.index, 1));
      i.computeBoundingSphere();
      const a = new $(i, this.material);
      a.castShadow = true;
      a.receiveShadow = true;
      return a;
    };
    let e;
    if (t.chunks) {
      e = new Z();
      for (const o of t.chunks) {
        const i = s(o.mesh);
        i.userData.columns = [o.x0, o.z0, o.x1, o.z1];
        e.add(i);
      }
    } else {
      e = s(t.mesh);
    }
    this.group.add(e);
    return e;
  }
  dropLand() {
    if (this.mesh) {
      this.group.remove(this.mesh);
      this.mesh.traverse((t) => {
        if (t instanceof $) {
          t.geometry.dispose();
        }
      });
      this.mesh = null;
    }
  }
  swap(t) {
    const s = !this.mesh;
    this.dropLand();
    this.mesh = this.makeLand(t);
    if (this.roaming && t.voxels) {
      this.area = {
        ox: t.origin[0],
        oz: t.origin[1],
        size: t.size,
        levels: t.levels,
        voxels: t.voxels,
        tops: t.tops,
      };
      this.landTop = t.tops.reduce((i, a) => Math.max(i, a), 0);
      this.resetWalls();
      this.slide();
    }
    this.clouds.setBounds({
      size: this.roaming ? l : t.size,
      base: t.slab + (t.highest - t.slab) * 0.5,
      top: t.highest + 16,
      tops: this.roaming ? this.windowTops : t.tops,
      ground: t.slab,
    });
    this.clouds.mesh.visible = !U;
    this.target.set(0, t.slab + (t.highest - t.slab) * 0.3, 0);
    this.rise = 0;
    let e = 0;
    let o = 0;
    for (let i = 0; i < t.size; i++) {
      for (let a = 0; a < t.size; a++) {
        const n = Math.pow(Math.max(0, t.tops[i * t.size + a] - t.slab), 2);
        e += (a - t.size / 2) * n;
        o += (i - t.size / 2) * n;
      }
    }
    if (s && Math.hypot(e, o) > 0) {
      const i = Math.atan2(-o, -e);
      const a = Math.PI / 2;
      const n = this.roaming
        ? Math.round((i - a / 2) / a) * a + a / 2 + 0.12
        : i + 0.35;
      this.turnCamera(n - this.azimuth());
    }
  }
  setTime(t) {
    if (this.time < 0) {
      this.light((this.time = t));
    }
    this.timeTo = t;
  }
  light(t) {
    const s = Math.sin(Math.PI * t);
    const e = ((4 + s * 58) * Math.PI) / 180;
    const o = ((t - 0.5) * 200 * Math.PI) / 180;
    const i = new P(
      Math.cos(e) * Math.sin(o),
      Math.sin(e),
      -Math.cos(e) * Math.cos(o),
    );
    this.sun.position.copy(i).multiplyScalar(220);
    this.clouds.sun.value.copy(i);
    const a = D(0.08, 0.75, s);
    const c = new I(t < 0.5 ? "#ff9a78" : "#ff7436")
      .clone()
      .lerp(new I("#fff1de"), a);
    this.sun.color.copy(c);
    this.sun.intensity = 2 + D(0, 0.6, s) * 1.4;
    this.sky.color
      .set(t < 0.5 ? "#8f96d6" : "#a088c0")
      .lerp(new I("#d2ddff"), a);
    this.sky.groundColor.set("#3a3036").lerp(new I("#4a3e2c"), a);
    this.sky.intensity = 1.25 + a * 0.45;
    this.clouds.sunColour.value
      .set(c.r, c.g, c.b)
      .multiplyScalar(1.1 + a * 0.4);
    const h = this.sky.color;
    this.clouds.skyColour.value
      .set(h.r, h.g, h.b)
      .multiplyScalar(0.25 + a * 0.12);
    st.value = 1.6 - a * 0.6;
    et.value
      .set(t < 0.5 ? "#ffae8c" : "#ff9a3c")
      .lerp(new I("#e6f0ff"), a * 0.85);
  }
  forward() {
    const t = this.stage.camera.position;
    const s = this.controls.target;
    const e = s.x - t.x;
    const o = s.z - t.z;
    if (Math.abs(e) > Math.abs(o)) {
      return [Math.sign(e), 0];
    } else {
      return [0, Math.sign(o)];
    }
  }
  azimuth() {
    const t = this.stage.camera.position;
    const s = this.controls.target;
    return Math.atan2(t.z - s.z, t.x - s.x);
  }
  turnCamera(t) {
    const s = this.stage.camera.position;
    const e = this.controls.target;
    const o = s.x - e.x;
    const i = s.z - e.z;
    const a = Math.cos(t);
    const n = Math.sin(t);
    s.x = e.x + o * a - i * n;
    s.z = e.z + o * n + i * a;
  }
  landMaterial(t) {
    const s = new nt({
      roughness: 0.88,
      metalness: 0,
      vertexColors: false,
    });
    const e = U ? E(1) : this.clouds.shadow(O);
    const o = q()
      .rgb.mul(q().rgb)
      .mul(N(0.42, 1, e))
      .mul(G("glow", "float").mul(-0.75).add(1));
    const i = X.y.greaterThan(0.5).select(E(1), E(0));
    const a = xt(Ot).sample(O.xz.add(l / 2).div(l)).rgb;
    s.colorNode = N(a.mul(i), o, R);
    s.aoNode = N(1, G("ao", "float"), R);
    s.roughnessNode = N(0.95, 0.88, R);
    if (t) {
      s.maskNode = J(O.x).lessThan(this.clip).and(J(O.z).lessThan(this.clip));
    }
    const n = wt(Mt.mul(1.3).add(O.x.mul(0.35)).add(O.z.mul(0.21)))
      .mul(0.12)
      .add(1);
    s.emissiveNode = et
      .mul(G("glow"))
      .mul(N(1.1, 2.3, e))
      .mul(st)
      .mul(n)
      .mul(j)
      .add(Vt.mul(R.oneMinus()).mul(X.y.greaterThan(0.5).select(E(0), E(1))));
    return s;
  }
  roamTo(t, s, e, o, i) {
    this.roaming = {
      face: t,
      k: o,
      ...i,
    };
    this.clip.value = l / 2;
    this.clouds.setCeiling(l * 0.75);
    this.controls.enablePan = false;
    this.centre = {
      x: s,
      z: e,
    };
    this.scale = 1;
    this.scaleTo = 1;
    this.levelTo = null;
    this.cloudK = o;
    this.clampCentre();
    this.buildArea(true);
  }
  turnWithShift(t) {
    this.controls.mouseButtons.LEFT = t ? Y.PAN : Y.ROTATE;
  }
  get roamCentre() {
    return {
      ...this.centre,
    };
  }
  glide(t, s) {
    if (!this.roaming || !this.area || this.sinking) {
      return;
    }
    const e = {
      ...this.centre,
    };
    this.moved.x += t;
    this.moved.z += s;
    this.centre.x += t;
    this.centre.z += s;
    this.clampCentre();
    const o = this.area;
    const i = o.size / 2 - l / 2 / this.scale - 1;
    const a = (c) => c + o.size / 2;
    this.centre.x = Math.max(a(o.ox) - i, Math.min(a(o.ox) + i, this.centre.x));
    this.centre.z = Math.max(a(o.oz) - i, Math.min(a(o.oz) + i, this.centre.z));
    const n = this.cloudK / this.roaming.k;
    this.clouds.shift((e.x - this.centre.x) * n, (e.z - this.centre.z) * n);
    this.slide();
  }
  glideScreen(t, s) {
    const { camera: e, canvas: o } = this.stage;
    const i = this.controls.target;
    const a = i.x - e.position.x;
    const n = i.z - e.position.z;
    const c = Math.hypot(a, n) || 1;
    const h =
      (e.position.distanceTo(i) * 2 * Math.tan((e.fov * Math.PI) / 360)) /
      Math.max(1, o.clientHeight);
    const d = -n / c;
    const p = a / c;
    const z = a / c;
    const m = n / c;
    const u = Math.max(0.3, Math.abs(Math.cos(this.controls.getPolarAngle())));
    const v = ((-t * d + (s * z) / u) * h) / this.scale;
    const y = ((-t * p + (s * m) / u) * h) / this.scale;
    this.glide(v, y);
    return [v, y];
  }
  zoomBy(t) {
    const s = this.roaming;
    if (!s) {
      return;
    }
    const e = W[W.length - 1] * 2;
    const o = W[0];
    const i = (s.k * this.scaleTo * t) / s.k;
    this.scaleTo = Math.max(o / s.k, Math.min(e / s.k, i));
  }
  overLand(t, s) {
    const { camera: e, canvas: o } = this.stage;
    const i = o.getBoundingClientRect();
    this.pointer.set(
      ((t - i.left) / i.width) * 2 - 1,
      -((s - i.top) / i.height) * 2 + 1,
    );
    this.ray.setFromCamera(this.pointer, e);
    const a = this.landTop * this.scale * this.group.scale.y;
    this.block.min.set(-l / 2, -rt, -l / 2);
    this.block.max.set(l / 2, Math.max(1, a), l / 2);
    return this.ray.ray.intersectsBox(this.block);
  }
  planetView() {
    const t = this.roaming;
    if (!t) {
      return null;
    }
    const s = 180 / Math.PI;
    const e = this.centre.x / t.k;
    const o = this.centre.z / t.k;
    const i = Q(t.face, e, o);
    const a = Math.asin(i[1]) * s;
    const n = Math.atan2(i[0], i[2]) * s;
    const c = (C, L) => {
      const w = Q(t.face, e + C, o + L);
      return new P(w[0] - i[0], w[1] - i[1], w[2] - i[2]).normalize();
    };
    const f = c(1, 0);
    const h = c(0, 1);
    const d = new P(...i);
    const p = new P(0, 1, 0).addScaledVector(d, -d.y).normalize();
    const z = new P().crossVectors(new P(0, 1, 0), d).normalize();
    const { camera: m } = this.stage;
    const u = this.controls.target;
    const v = f
      .clone()
      .multiplyScalar(u.x - m.position.x)
      .addScaledVector(h, u.z - m.position.z);
    const y = Math.atan2(v.dot(z), v.dot(p)) * s;
    const T = 490 / H / (t.k * this.scale);
    const x = Math.max(1, (m.position.y - u.y) * T);
    const A = this.controls.getPolarAngle() * s;
    const S = ((((n + 90 - this.timeTo * 180 + 180) % 360) + 360) % 360) - 180;
    return {
      lat: a,
      lon: n,
      alt: x,
      tilt: A,
      heading: y,
      sun: S,
    };
  }
  get windowVoxels() {
    return l / this.scale;
  }
  get voxelsPerCell() {
    var t;
    return (((t = this.roaming) == null ? undefined : t.k) ?? 1) * this.scale;
  }
  zoomStep(t) {
    const s = this.roaming;
    if (!s || !this.area) {
      return;
    }
    const e = this.scale;
    this.scale += (this.scaleTo - this.scale) * Math.min(1, t * 7);
    if (Math.abs(this.scaleTo - this.scale) < 0.0001) {
      this.scale = this.scaleTo;
    }
    const o = W.indexOf(s.k);
    if (this.scale > 2 && o < W.length - 1) {
      if (this.levelTo === null) {
        this.buildLevel(W[o + 1]);
      }
      if (this.levelTo !== null) {
        this.scale = Math.min(this.scale, 2);
      }
    } else if (this.scale < 1 && o > 0) {
      if (this.levelTo === null) {
        this.buildLevel(W[o - 1]);
      }
      if (this.levelTo !== null) {
        this.scale = Math.max(this.scale, 1);
      }
    }
    if (this.scale !== e) {
      this.glide(0, 0);
    }
  }
  buildLevel(t) {
    const s = this.roaming;
    if (!s) {
      return;
    }
    this.levelTo = t;
    const e = t / s.k;
    this.buildArea(false, t, {
      x: this.centre.x * e,
      z: this.centre.z * e,
    });
  }
  clampCentre() {
    if (!this.roaming) {
      return;
    }
    const t = H * this.roaming.k - l / 2;
    this.centre.x = Math.max(l / 2, Math.min(t, this.centre.x));
    this.centre.z = Math.max(l / 2, Math.min(t, this.centre.z));
  }
  buildArea(
    t,
    s = ((o) => ((o = this.roaming) == null ? undefined : o.k))() ?? 1,
    e = this.centre,
  ) {
    const i = this.roaming;
    if (!i) {
      return;
    }
    const a = l + Ut * 2;
    const n = H * s - a;
    const c = Math.max(0, Math.min(n, Math.round(e.x - a / 2)));
    const f = Math.max(0, Math.min(n, Math.round(e.z - a / 2)));
    const h = ++this.areaAsked;
    if (t) {
      this.wanted++;
      if (this.mesh) {
        this.sinking = true;
      }
    }
    this.areaBuilding = true;
    const d = performance.now();
    this.maker
      .make(
        {
          face: i.face,
          x: c / s,
          y: f / s,
          cells: a / s,
        },
        {
          voxelsPerCell: s,
          trees: 0.78,
          exaggeration: i.exaggeration,
          mostRelief: 40,
          seed: i.seed,
          steady: true,
          keepVoxels: true,
          chunk: 16,
        },
      )
      .then(
        (p) => {
          if (h !== this.areaAsked) {
            return;
          }
          this.areaBuilding = false;
          const z = (performance.now() - d) / 1000;
          this.buildSecs += (z - this.buildSecs) * 0.3;
          if (t) {
            this.next = {
              d: p,
              name: "Roaming",
            };
          } else if (this.levelTo !== null && this.roaming) {
            const m = this.levelTo / this.roaming.k;
            this.roaming.k = this.levelTo;
            this.levelTo = null;
            this.centre.x *= m;
            this.centre.z *= m;
            this.scale /= m;
            this.scaleTo /= m;
            this.swapArea(p);
          } else {
            this.swapArea(p);
          }
        },
        (p) => this.on.failed(p.message),
      );
  }
  slide() {
    var m;
    const t = this.area;
    if (!t || !this.mesh) {
      return;
    }
    const s = this.centre.x - (t.ox + t.size / 2);
    const e = this.centre.z - (t.oz + t.size / 2);
    const o = this.scale;
    this.mesh.scale.setScalar(o);
    const i = ((m = this.roaming) == null ? undefined : m.k) ?? 1;
    const a = this.cloudK / i;
    this.clouds.setZoom((o * i) / this.cloudK);
    this.mesh.position.set(-s * o, 0, -e * o);
    const n = l / 2;
    const c = (u, v) => (u - t.size / 2 - v) * o;
    for (const u of this.mesh.children) {
      if (!(u instanceof $)) {
        continue;
      }
      const [v, y, T, x] = u.userData.columns;
      const A = c(v, s);
      const S = c(T, s);
      const C = c(y, e);
      const L = c(x, e);
      const w = S <= -n || A >= n || L <= -n || C >= n;
      const b = A >= -n && S <= n && C >= -n && L <= n;
      u.visible = !w;
      u.material = b ? this.material : this.clipMaterial;
    }
    for (const u of this.walls) {
      this.placeWall(u, s, e, o);
    }
    const f = `${t.ox},${t.oz},${Math.floor(s)},${Math.floor(e)},${o}`;
    if (!U && f !== this.topsAt) {
      this.topsAt = f;
      const u = t.size / 2;
      for (let v = 0; v < l; v++) {
        const y = Math.min(
          t.size - 1,
          Math.max(0, Math.floor((v - l / 2 + 0.5) / o + u + e)),
        );
        for (let T = 0; T < l; T++) {
          const x = Math.min(
            t.size - 1,
            Math.max(0, Math.floor((T - l / 2 + 0.5) / o + u + s)),
          );
          this.windowTops[v * l + T] = t.tops[y * t.size + x] * a;
        }
      }
      this.clouds.setTops(this.windowTops);
    }
    const h = (u) => Math.max(-ot, Math.min(ot, u * this.buildSecs * 1.5));
    const d = h(this.vel.x);
    const p = h(this.vel.z);
    const z = (t.size / 2 - l / 2 / o) / 3;
    if (!this.areaBuilding && (Math.abs(s + d) > z || Math.abs(e + p) > z)) {
      this.buildArea(false, undefined, {
        x: this.centre.x + d,
        z: this.centre.z + p,
      });
    }
  }
  get mostSpeed() {
    return 35 / Math.max(0.05, this.buildSecs);
  }
  resetWalls() {
    for (const t of this.walls) {
      t.at = "";
    }
  }
  placeWall(t, s, e, o) {
    const i = this.area;
    if (!i) {
      return;
    }
    const a = i.size / 2;
    const n = l / 2 / o;
    const { axis: c, sign: f } = t;
    const h = c === "x" ? s : e;
    const d = c === "x" ? e : s;
    const p = Math.floor(f * n + a + h - (f > 0 ? 0.0001 : -0.0001));
    const z = Math.floor(-n + a + d);
    const m = Math.floor(n + a + d - 0.0001);
    const u = `${i.ox},${i.oz},${i.levels},${p}`;
    if (u !== t.at || z < t.first || m > t.last) {
      t.at = u;
      t.first = Math.max(0, z - it);
      t.last = Math.min(i.size - 1, m + it);
      this.buildWall(t, p);
    }
    const v = f * (l / 2 - 0.002);
    const y = -d * o;
    t.mesh.scale.setScalar(o);
    if (c === "x") {
      t.mesh.position.set(v, 0, y);
    } else {
      t.mesh.position.set(y, 0, v);
    }
  }
  buildWall(t, s) {
    const e = this.area;
    const o = this.roaming;
    if (!e || !o) {
      return;
    }
    const { axis: i, sign: a } = t;
    const n = e.size / 2;
    const c = t.last - t.first + 1;
    const f = s < 0 || s >= e.size ? 0 : c * e.levels;
    if (f > t.cap) {
      const x = Math.ceil(f * 1.25);
      const A = new K();
      const S = (b, k, M = 0) => new F(new Float32Array(b * k).fill(M), k);
      A.setAttribute("position", S(x * 4, 3));
      A.setAttribute("normal", S(x * 4, 3));
      A.setAttribute("color", S(x * 4, 3));
      A.setAttribute("ao", S(x * 4, 1, 1));
      A.setAttribute("glow", S(x * 4, 1));
      const C = new Uint32Array(x * 6);
      const L = (i === "x") == a > 0;
      for (let b = 0; b < x; b++) {
        const k = b * 4;
        C.set(
          L
            ? [k, k + 2, k + 1, k, k + 3, k + 2]
            : [k, k + 1, k + 2, k, k + 2, k + 3],
          b * 6,
        );
      }
      A.setIndex(new F(C, 1));
      const w = A.getAttribute("normal").array;
      for (let b = 0; b < x * 4; b++) {
        w[b * 3] = i === "x" ? a : 0;
        w[b * 3 + 2] = i === "x" ? 0 : a;
      }
      t.mesh.geometry.dispose();
      t.mesh.geometry = A;
      t.cap = x;
    }
    const h = t.mesh.geometry;
    const d = h.getAttribute("position");
    const p = h.getAttribute("color");
    const z = h.getAttribute("glow");
    const m = d.array;
    const u = p.array;
    const v = z.array;
    const y = [0, 0, 0];
    let T = 0;
    if (f > 0) {
      for (let x = t.first; x <= t.last; x++) {
        const A = i === "x" ? s : x;
        const S = i === "x" ? x : s;
        const C = x - n;
        const L = C + 1;
        for (let w = 0; w < e.levels; w++) {
          const b = e.voxels[(w * e.size + S) * e.size + A];
          if (!b) {
            continue;
          }
          vt(b, e.ox + A, w, e.oz + S, o.seed, y);
          const k = zt(b);
          const M = T * 12;
          if (i === "x") {
            m[M + 1] = w;
            m[M + 2] = C;
            m[M + 4] = w;
            m[M + 5] = L;
            m[M + 7] = w + 1;
            m[M + 8] = L;
            m[M + 10] = w + 1;
            m[M + 11] = C;
          } else {
            m[M] = C;
            m[M + 1] = w;
            m[M + 3] = L;
            m[M + 4] = w;
            m[M + 6] = L;
            m[M + 7] = w + 1;
            m[M + 9] = C;
            m[M + 10] = w + 1;
          }
          for (let V = 0; V < 4; V++) {
            u[M + V * 3] = y[0];
            u[M + V * 3 + 1] = y[1];
            u[M + V * 3 + 2] = y[2];
            v[T * 4 + V] = k;
          }
          T++;
        }
      }
    }
    d.needsUpdate = true;
    p.needsUpdate = true;
    z.needsUpdate = true;
    h.setDrawRange(0, T * 6);
    h.computeBoundingSphere();
  }
  setCover(t) {
    this.clouds.look.cover = t;
  }
  setDeck(t) {
    var e;
    if ((e = this.deckWatch) != null) {
      e.disconnect();
    }
    this.deckWatch = null;
    this.inset = 0;
    if (!t) {
      return;
    }
    const s = () => {
      const o = this.stage.canvas.getBoundingClientRect();
      const i = t.getBoundingClientRect();
      this.inset = Math.max(0, o.bottom - i.top);
    };
    this.deckWatch = new ResizeObserver(s);
    this.deckWatch.observe(t);
    this.deckWatch.observe(this.stage.canvas);
    s();
  }
  placeView() {
    const { camera: t, canvas: s } = this.stage;
    const e = s.clientWidth;
    const o = s.clientHeight;
    const i = e < o ? Math.round(Math.min(this.inset, o * 0.5) / 2) : 0;
    const a = `${e},${o},${i}`;
    if (a !== this.viewAt) {
      this.viewAt = a;
      if (i > 0) {
        t.setViewOffset(e, o, 0, i, e, o);
      } else {
        t.clearViewOffset();
      }
    }
  }
  frame(t) {
    const { camera: s } = this.stage;
    this.placeView();
    if (!this.paused && !U) {
      this.clouds.update(t);
    }
    if (t > 0) {
      const h = Math.min(1, t * 6);
      this.vel.x += (this.moved.x / t - this.vel.x) * h;
      this.vel.z += (this.moved.z / t - this.vel.z) * h;
    }
    this.moved.x = 0;
    this.moved.z = 0;
    if (this.time >= 0 && this.time !== this.timeTo) {
      const h = (this.timeTo - this.time) * Math.min(1, t * 2.2);
      this.time =
        Math.abs(this.timeTo - this.time) < 0.002 ? this.timeTo : this.time + h;
      this.light(this.time);
    }
    if (this.sinking && this.sink > 0) {
      this.sink = Math.max(0, this.sink - t / this.timing.sink);
      const h = 1 - this.sink;
      const d = 1 - Math.pow(1 - h, 3);
      this.group.scale.y = Math.max(0.001, 1 - d);
    }
    if (this.sinking && this.sink === 0) {
      this.flatFor += t;
    }
    if (this.next && (!this.mesh || this.flatFor >= this.timing.hold)) {
      const { d: h, name: d } = this.next;
      this.next = null;
      this.swap(h);
      this.sinking = false;
      this.sink = 1;
      this.flatFor = 0;
      this.on.made({
        ...h.stats,
        name: d,
      });
    }
    if (this.rise < 1 && !this.sinking) {
      this.rise = Math.min(1, this.rise + t / this.timing.rise);
      const h = this.rise;
      const d = h * h * h * (h * (h * 6 - 15) + 10);
      this.group.scale.y = Math.max(0.001, d);
    }
    this.zoomStep(t);
    this.clouds.setGroundScale(this.group.scale.y);
    const e = this.group.scale.y;
    R.value = this.mesh
      ? this.sinking
        ? D(0.02, 1, e)
        : Math.min(1, Math.max(0, (e - 0.02) * 1.65))
      : 0;
    if (this.mesh) {
      this.mesh.visible = e > 0.02;
    }
    for (const h of this.walls) {
      h.mesh.visible = !!this.area && e > 0.02;
    }
    const o = this.rise;
    const i = !this.sinking && o < 1;
    const a = this.sinking
      ? D(0.4, 1, R.value)
      : i
        ? D(0.4, 1, o)
        : this.mesh
          ? 1
          : 0;
    const n = this.sinking
      ? D(0, 0.7, R.value)
      : i
        ? D(0.33, 1, o)
        : this.mesh
          ? 1
          : 0;
    const c = Math.min(1, t * 12);
    this.cloudFade += (a - this.cloudFade) * c;
    j.value += (n - j.value) * c;
    this.clouds.setOpacity(this.cloudFade);
    this.controls.target.lerp(this.target, Math.min(1, t * 3));
    this.controls.autoRotate = !this.paused;
    this.controls.update(t);
    const f = s.position.distanceTo(this.controls.target);
    _.distance.value = f;
    _.range.value = f * 0.9;
  }
  dispose() {
    this.stopFrame();
    this.setDeck(null);
    this.controls.dispose();
    this.maker.dispose();
    this.clouds.dispose();
    this.dropLand();
    for (const t of this.walls) {
      t.mesh.geometry.dispose();
    }
    this.material.dispose();
    this.clipMaterial.dispose();
  }
}
export { Et as B, U as L, Qt as M, Jt as S, Xt as T, ts as V, Yt as d };
