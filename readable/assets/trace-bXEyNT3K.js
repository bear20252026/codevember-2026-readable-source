/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: trace-bXEyNT3K.js
 * Original SHA-256: f19f82ccf5cee2cbdbcae51d84906b80487f9277cfe3ee6c5105b66ac63d12f2
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/trace-bXEyNT3K.js.
 */
var I = Object.defineProperty;
var O = (n, t, s) =>
  t in n
    ? I(n, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: s,
      })
    : (n[t] = s);
var a = (n, t, s) => O(n, typeof t != "symbol" ? t + "" : t, s);
import {
  W as x,
  cg as F,
  aC as L,
  az as C,
  cr as z,
  eb as S,
  ae as M,
  ea as D,
  C as k,
  bs as W,
  co as B,
  bv as K,
  Q as q,
  aL as R,
  cX as E,
  aJ as G,
  be as v,
  a6 as H,
} from "./codevember-DZnWM2p0.js";
import { a as T, P as j } from "./path-trace-uVngd3iX.js";
import "./three.module-DuJ7aB0h.js";
import "./MeshBVH-CMp-pX4V.js";
import "./data-url-C7upSYRT.js";
const U = 0.013;
const V = 0.6;
const g = 128;
const b = 64;
class A {
  constructor(t, s, e, i) {
    a(this, "scene", new C());
    a(this, "sun", new z());
    a(this, "lamps", []);
    a(
      this,
      "land",
      new S({
        vertexColors: true,
        roughness: 0.9,
        metalness: 0,
        side: M,
      }),
    );
    a(
      this,
      "water",
      new D({
        vertexColors: true,
        color: new k(0.32, 0.36, 0.4),
        roughness: 0.06,
        metalness: 0,
        ior: 1.33,
        side: M,
      }),
    );
    a(
      this,
      "lampMaterial",
      new S({
        vertexColors: true,
        roughness: 0.8,
        emissive: new k("#ffb060"),
        emissiveIntensity: 0,
        side: M,
      }),
    );
    a(this, "skyData", new Float32Array(g * b * 4));
    a(this, "skyMap", new W(this.skyData, g, b, B, K));
    a(this, "mesh", null);
    a(this, "facts", {});
    a(this, "lens", new T());
    a(this, "focusAt", 400);
    a(this, "lightKey", "");
    a(this, "airScene", new C());
    a(this, "airCopy");
    a(
      this,
      "depthOnly",
      new q({
        colorWrite: false,
        side: M,
      }),
    );
    a(this, "depth", null);
    a(this, "moving", []);
    this.view = t;
    this.camera = s;
    this.air = i;
    this.airCopy = new x(i.geometry, i.material);
    this.airCopy.renderOrder = i.renderOrder;
    this.airCopy.frustumCulled = false;
    this.airScene.add(this.airCopy);
    t.overlay = this.airScene;
    this.skyMap.mapping = F;
    this.skyMap.minFilter = this.skyMap.magFilter = L;
    this.scene.environment = this.skyMap;
    this.scene.background = e.clone();
    this.scene.add(this.sun, this.sun.target);
  }
  static async create(t, s, e, i, c) {
    let r = null;
    const u = await j.create(
      t,
      {
        samples: 100,
        bounces: 5,
        maxPixelRatio: 2,
      },
      (y) =>
        c({
          ...y,
          ...(r == null ? undefined : r.facts),
        }),
    );
    r = u && new A(u, s, e, i);
    return r;
  }
  follow(t, s) {
    if (this.depth) {
      this.airScene.remove(this.depth);
    }
    for (const [, e] of this.moving) {
      this.airScene.remove(e);
    }
    this.depth = new x(t.geometry, this.depthOnly);
    this.depth.renderOrder = -1;
    this.airScene.add(this.depth);
    this.moving = [];
    for (const e of s) {
      if (!e) {
        continue;
      }
      const i = new R(e.geometry, e.material, e.count);
      i.instanceMatrix = e.instanceMatrix;
      i.frustumCulled = false;
      i.renderOrder = e.renderOrder;
      this.airScene.add(i);
      this.moving.push([e, i]);
    }
  }
  show(t, s) {
    var e;
    if (this.mesh) {
      this.scene.remove(this.mesh);
      this.mesh.geometry.dispose();
    }
    this.mesh = new x(Y(t), [this.land, this.water, this.lampMaterial]);
    this.scene.add(this.mesh);
    this.readLight(s);
    this.lightKey = P(s);
    this.facts = {
      triangles:
        (((e = this.mesh.geometry.index) == null ? undefined : e.count) ?? 0) /
        3,
      lights: 1 + this.lamps.filter((i) => i.visible).length,
    };
    this.focus(this.focusAt);
    this.view.setScene(this.scene, this.lens);
  }
  relight(t) {
    const s = P(t);
    if (s !== this.lightKey) {
      this.lightKey = s;
      this.readLight(t);
      this.view.changed({
        lights: true,
        environment: true,
        materials: true,
      });
    }
  }
  frame(t, s) {
    this.focusAt = s;
    const e = this.lens.aspect !== this.camera.aspect;
    if (t || e) {
      this.focus(s);
    }
    const i = this.air;
    this.airCopy.visible = i.visible;
    this.airCopy.position.copy(i.position);
    this.airCopy.scale.copy(i.scale);
    this.airCopy.quaternion.copy(i.quaternion);
    for (const [c, r] of this.moving) {
      r.visible = c.visible;
      r.count = c.count;
    }
    this.view.frame(t || e);
  }
  focus(t) {
    const s = this.lens;
    const e = this.camera;
    s.position.copy(e.position);
    s.quaternion.copy(e.quaternion);
    s.fov = e.fov;
    s.aspect = e.aspect;
    s.near = e.near;
    s.far = e.far;
    s.updateProjectionMatrix();
    s.updateMatrixWorld();
    s.focusDistance = t;
    s.bokehSize = U * t * 1000;
    s.apertureBlades = 6;
  }
  readLight(t) {
    const s = t.sun;
    this.sun.color.copy(s.color);
    this.sun.intensity = s.intensity;
    this.sun.position.copy(s.position);
    this.sun.target.position.copy(s.target.position);
    this.sun.updateMatrixWorld();
    this.sun.target.updateMatrixWorld();
    while (this.lamps.length < t.lit) {
      const e = new E();
      this.lamps.push(e);
      this.scene.add(e);
    }
    this.lamps.forEach((e, i) => {
      const c = t.lamps[i];
      e.visible = i < t.lit && c.intensity > 0;
      e.color.copy(c.color);
      e.intensity = c.intensity;
      e.decay = c.decay;
      e.distance = c.distance;
      e.position.copy(c.position);
      e.updateMatrixWorld();
    });
    this.lampMaterial.emissive.copy(t.glowColour);
    this.lampMaterial.emissiveIntensity = t.glow;
    J(this.skyData, t.sky, s.position.clone().sub(s.target.position));
    this.skyMap.needsUpdate = true;
  }
  async dispose() {
    var t;
    this.depthOnly.dispose();
    await this.view.dispose();
    if ((t = this.mesh) != null) {
      t.geometry.dispose();
    }
    this.land.dispose();
    this.water.dispose();
    this.lampMaterial.dispose();
    this.skyMap.dispose();
  }
}
function P(n) {
  const t = (e) => e.toFixed(3);
  const s = n.sun.position;
  return [
    t(n.sun.intensity),
    n.sun.color.getHexString(),
    t(s.x),
    t(s.y),
    t(s.z),
    n.sky.color.getHexString(),
    n.sky.groundColor.getHexString(),
    t(n.sky.intensity),
    t(n.glow),
    n.lit,
    ...n.lamps.slice(0, n.lit).map((e) => t(e.intensity)),
  ].join();
}
function Y(n) {
  const {
    positions: t,
    normals: s,
    colours: e,
    ao: i,
    glow: c,
    index: r,
  } = n.mesh;
  const u = r.length / 3;
  const y = (o) => {
    const d = c[r[o * 3]];
    if (d >= V) {
      return 2;
    } else if (d > 0) {
      return 1;
    } else {
      return 0;
    }
  };
  const h = [0, 0, 0];
  for (let o = 0; o < u; o++) {
    h[y(o)]++;
  }
  const f = new Uint32Array(r.length);
  const l = [0, h[0], h[0] + h[1]];
  const w = [...l];
  for (let o = 0; o < u; o++) {
    const d = y(o);
    f.set(r.subarray(o * 3, o * 3 + 3), l[d] * 3);
    l[d]++;
  }
  const m = new Float32Array(e.length);
  for (let o = 0; o < i.length; o++) {
    const d = 1 / (0.55 + i[o] * 0.45);
    m[o * 3] = e[o * 3] * d;
    m[o * 3 + 1] = e[o * 3 + 1] * d;
    m[o * 3 + 2] = e[o * 3 + 2] * d;
  }
  const p = new G();
  p.setAttribute("position", new v(t.slice(), 3));
  p.setAttribute("normal", new v(s.slice(), 3));
  p.setAttribute("color", new v(m, 3));
  p.setIndex(new v(f, 1));
  for (let o = 0; o < 3; o++) {
    if (h[o]) {
      p.addGroup(w[o] * 3, h[o] * 3, o);
    }
  }
  p.computeBoundingSphere();
  return p;
}
function J(n, t, s) {
  const e = s.normalize();
  const i = t.color.clone().multiplyScalar(t.intensity / Math.PI);
  const c = t.groundColor.clone().multiplyScalar(t.intensity / Math.PI);
  const r = new H();
  for (let u = 0; u < b; u++) {
    const y = ((u + 0.5) / b) * Math.PI - Math.PI / 2;
    for (let h = 0; h < g; h++) {
      const f = ((h + 0.5) / g - 0.5) * Math.PI * 2;
      r.set(Math.cos(y) * Math.cos(f), Math.sin(y), Math.cos(y) * Math.sin(f));
      const l = (u * g + h) * 4;
      if (r.y < 0) {
        n[l] = c.r;
        n[l + 1] = c.g;
        n[l + 2] = c.b;
      } else {
        const w = Math.pow(1 - r.y, 3);
        const m = Math.pow(Math.max(0, r.dot(e)), 8) * 0.6;
        const p = 0.8 + w * 0.45 + m;
        n[l] = i.r * p;
        n[l + 1] = i.g * p;
        n[l + 2] = i.b * (p - w * 0.15);
      }
      n[l + 3] = 1;
    }
  }
}
export { A as HomesteadTrace };
