/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: bodies-B2v3WFcI.js
 * Original SHA-256: 7db0299cc05bad0eb00d328c1ec737a68855498e0f2868c9dbae5c39cf6316f6
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/bodies-B2v3WFcI.js.
 */
var Q = Object.defineProperty;
var T = (o, t, s) =>
  t in o
    ? Q(o, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: s,
      })
    : (o[t] = s);
var i = (o, t, s) => T(o, typeof t != "symbol" ? t + "" : t, s);
import {
  a8 as X,
  cP as W,
  am as P,
  l as Z,
  ab as _,
  i as U,
  y as Y,
  ac as k,
  aR as G,
  d_ as tt,
  d$ as st,
  e0 as et,
  e1 as nt,
  e2 as ot,
  W as C,
  aJ as q,
  be as S,
  bf as H,
  df as j,
  cZ as D,
  dI as E,
  X as at,
  u as J,
  a6 as z,
  e3 as it,
  e4 as rt,
  e5 as ct,
  de as lt,
  e6 as ut,
  e7 as R,
  af as ht,
  H as dt,
  $ as K,
  C as x,
  aM as ft,
  aL as wt,
  aK as pt,
  bE as gt,
  b7 as mt,
  b5 as bt,
} from "./codevember-DZnWM2p0.js";
const N = (o = 24) => new K(1, o);
class L {
  constructor(t, s, r = 0, e = 0.5, c = 1) {
    i(this, "group", new G());
    i(this, "front");
    i(this, "back");
    i(this, "outer");
    i(this, "at", new z());
    i(this, "owned", []);
    i(this, "fade", J(1));
    this.outer = s * (1 + t.height);
    const a = N(16);
    const u = R(t, s, ht, s, 1, this.fade, c);
    const h = R(t, s, dt, s * (1 + r * 0.3), e, this.fade);
    this.owned.push(a, u, h);
    this.front = new C(a, u);
    this.back = new C(a, h);
    for (const d of [this.front, this.back]) {
      d.scale.setScalar(this.outer);
      d.renderOrder = 3;
      d.frustumCulled = false;
      this.group.add(d);
    }
    this.back.visible = false;
  }
  update(t) {
    const s =
      this.group.getWorldPosition(this.at).distanceTo(t) < this.outer * 1.002;
    this.front.visible = !s;
    this.back.visible = s;
  }
}
function Mt(o) {
  const t = [];
  const s = new mt(0.06, 0.09, 0.5, 5, 1, true);
  s.translate(0, 0.25, 0);
  t.push(s);
  if (o) {
    for (const [l, v, p] of [
      [0.42, 0.7, 0.55],
      [0.32, 0.6, 0.85],
      [0.2, 0.5, 1.12],
    ]) {
      const w = new bt(l, v, 7, 1);
      w.translate(0, p, 0);
      t.push(w);
    }
  } else {
    const l = new K(0.42, 1);
    l.scale(1, 0.85, 1);
    l.translate(0, 0.78, 0);
    t.push(l);
  }
  const r = new x("#5a4030");
  const e = new x("#ffffff");
  let c = 0;
  const a = (l) => (l.index ? l.toNonIndexed() : l);
  for (const l of t) {
    c += a(l).attributes.position.count;
  }
  const u = new Float32Array(c * 3);
  const h = new Float32Array(c * 3);
  const d = new Float32Array(c * 3);
  let b = 0;
  t.forEach((l, v) => {
    const p = a(l);
    p.computeVertexNormals();
    const w = p.attributes.position.count;
    u.set(p.attributes.position.array, b * 3);
    h.set(p.attributes.normal.array, b * 3);
    const g = v === 0 ? r : e;
    for (let n = 0; n < w; n++) {
      d.set([g.r, g.g, g.b], (b + n) * 3);
    }
    b += w;
    p.dispose();
    l.dispose();
  });
  const f = new q();
  f.setAttribute("position", new S(u, 3));
  f.setAttribute("normal", new S(h, 3));
  f.setAttribute("color", new S(d, 3));
  return f;
}
function yt(o, t) {
  const s = new G();
  const r = [];
  const e = [
    [new x("#2f6a2c"), new x("#4f8a36")],
    [new x("#1f4a2a"), new x("#36633a")],
  ];
  const c = new z(0, 1, 0);
  const a = new z();
  const u = new gt();
  const h = new z();
  const d = new ft();
  const b = new x();
  for (const f of [0, 1]) {
    let l = 0;
    for (let n = 4; n < o.length; n += 6) {
      if (o[n] === f) {
        l++;
      }
    }
    if (!l) {
      continue;
    }
    const v = Mt(f === 1);
    const p = new H({
      roughness: 0.95,
      metalness: 0,
      vertexColors: true,
    });
    r.push(v, p);
    const w = new wt(v, p, l);
    w.instanceMatrix.setUsage(pt);
    let g = 0;
    for (let n = 0; n < o.length; n += 6) {
      if (o[n + 4] !== f) {
        continue;
      }
      a.set(o[n], o[n + 1], o[n + 2]);
      u.setFromUnitVectors(c, a.clone().normalize());
      const m = t * o[n + 3];
      h.set(m, m * (f ? 1.25 : 1), m);
      d.compose(a, u, h);
      w.setMatrixAt(g, d);
      const [M, y] = e[f];
      b.copy(M).lerp(y, o[n + 5]);
      w.setColorAt(g, b);
      g++;
    }
    w.computeBoundingSphere();
    s.add(w);
  }
  return {
    group: s,
    owned: r,
  };
}
class At {
  constructor(t) {
    i(this, "group", new G());
    i(this, "spinner", new G());
    i(this, "radius");
    i(this, "look");
    i(this, "stats", null);
    i(this, "forming");
    i(this, "surface", null);
    i(this, "air", null);
    i(this, "reveal", 1);
    i(this, "owned", []);
    var e;
    this.look = t;
    this.radius = t.radius;
    const s = t.radius;
    this.group.rotation.z = t.tilt ?? 0;
    this.group.add(this.spinner);
    const r = tt(t.forming);
    this.forming = this.mesh(N(8), r);
    this.forming.scale.setScalar(s);
    this.group.add(this.forming);
    if (t.sea) {
      const c =
        t.sea === "lava"
          ? st(((e = t.recolour) == null ? undefined : e.turn) ?? 0)
          : t.sea === "ice"
            ? et()
            : nt(t.seaColour);
      const a = this.mesh(N(32), c);
      a.scale.setScalar(s);
      a.visible = false;
      a.name = "sea";
      this.spinner.add(a);
    }
    if (t.clouds) {
      const c = this.mesh(N(24), ot(t.clouds));
      c.scale.setScalar(s * (1 + t.surface.relief * 0.9 + 0.006));
      c.renderOrder = 2;
      c.visible = false;
      c.name = "clouds";
      this.spinner.add(c);
    }
    if (t.air) {
      this.air = new L(t.air, s, t.surface.relief);
      this.owned.push(...this.air.owned);
      this.group.add(this.air.group);
    }
  }
  mesh(t, s) {
    this.owned.push(t, s);
    return new C(t, s);
  }
  get ready() {
    return this.surface !== null;
  }
  setSurface(t) {
    const s = new q();
    s.setAttribute("position", new S(t.positions, 3));
    s.setAttribute("normal", new S(t.normals, 3));
    s.setAttribute("color", new S(t.colours, 3));
    s.setAttribute("glow", new S(t.glow, 1));
    s.setIndex(new S(t.index, 1));
    s.computeBoundingSphere();
    const r = new H({
      roughness: 0.92,
      metalness: 0,
    });
    const e = this.look.recolour;
    const c = e != null && e.turn ? j(D(), U(e.turn)) : D();
    r.colorNode = e != null && e.tint ? c.mul(E(e.tint)) : c;
    if (this.look.sea === "lava") {
      const u = E("#ff6a20");
      r.emissiveNode = (e != null && e.turn ? j(u, U(e.turn)) : u)
        .mul(at("glow", "float"))
        .mul(1.4);
    }
    const a = this.mesh(s, r);
    a.scale.setScalar(this.radius);
    this.spinner.add(a);
    this.surface = a;
    if (t.trees.length) {
      const u = yt(t.trees, 0.0019);
      u.group.scale.setScalar(this.radius);
      this.owned.push(...u.owned);
      this.spinner.add(u.group);
    }
    for (const u of ["sea", "clouds"]) {
      const h = this.spinner.getObjectByName(u);
      if (h) {
        h.visible = true;
      }
    }
    this.stats = t.stats;
    this.reveal = 0;
  }
  update(t, s) {
    var r;
    if (s) {
      if ((r = this.air) != null) {
        r.update(s);
      }
    }
    this.spinner.rotation.y += (this.look.spin ?? 0.05) * t;
    if (this.reveal < 1) {
      this.reveal = Math.min(1, this.reveal + t / 0.9);
      const e = 1 - Math.pow(1 - this.reveal, 3);
      this.spinner.scale.setScalar(0.85 + e * 0.15);
      this.forming.scale.setScalar(this.radius * (1 + e * 0.04));
      this.forming.visible = this.reveal < 1;
    }
  }
  dispose() {
    for (const t of this.owned) {
      t.dispose();
    }
  }
}
class xt {
  constructor(t) {
    i(this, "group", new G());
    i(this, "spinner", new G());
    i(this, "radius");
    i(this, "spec");
    i(this, "air", null);
    i(this, "owned", []);
    this.spec = t;
    this.radius = t.radius;
    this.group.rotation.z = t.tilt ?? 0;
    this.group.add(this.spinner);
    const s = N(32);
    const r = ct(t.look);
    this.owned.push(s, r);
    const e = new C(s, r);
    e.scale.setScalar(t.radius);
    this.spinner.add(e);
    if (t.rings) {
      const { inner: c, outer: a } = t.rings;
      const u = new lt(c * t.radius, a * t.radius, 256, 1);
      const h = ut(c * t.radius, a * t.radius, t.radius, t.rings.tint);
      this.owned.push(u, h);
      const d = new C(u, h);
      d.rotation.x = -Math.PI / 2 + (t.rings.tilt ?? 0);
      d.renderOrder = 1;
      this.group.add(d);
    }
    if (t.air) {
      this.air = new L(t.air, t.radius);
      this.owned.push(...this.air.owned);
      this.group.add(this.air.group);
    }
  }
  update(t, s) {
    var r;
    if (s) {
      if ((r = this.air) != null) {
        r.update(s);
      }
    }
    this.spinner.rotation.y += (this.spec.spin ?? 0.08) * t;
  }
  dispose() {
    for (const t of this.owned) {
      t.dispose();
    }
  }
}
class Gt {
  constructor(t, s = "#ffb35a") {
    i(this, "group", new G());
    i(this, "radius");
    i(this, "tint", J(new z(1, 1, 1)));
    i(this, "owned", []);
    i(this, "face");
    this.radius = t;
    const r = N(32);
    const e = it(this.tint);
    const c = rt(s, this.tint);
    this.owned.push(r, e, c);
    this.face = new C(r, e);
    this.face.scale.setScalar(t);
    this.group.add(this.face);
    const a = new k(c);
    a.scale.setScalar(t * 9);
    a.renderOrder = 4;
    this.group.add(a);
  }
  update(t) {
    this.face.rotation.y += t * 0.02;
  }
  dispose() {
    for (const t of this.owned) {
      t.dispose();
    }
  }
}
function Nt(o = 6000, t = 2500, s = 7) {
  let r = s >>> 0;
  const e = () => {
    r = (r + 1831565813) >>> 0;
    let n = r;
    n = Math.imul(n ^ (n >>> 15), n | 1);
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61);
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
  const c = new Float32Array(o * 3);
  const a = new Float32Array(o * 3);
  const u = new Float32Array(o);
  const h = 0.3;
  const d = 0.86;
  const b = 0.41;
  const f = [
    [0.7, 0.8, 1],
    [1, 1, 1],
    [1, 0.92, 0.8],
    [1, 0.78, 0.6],
  ];
  for (let n = 0; n < o; n++) {
    let m = e() * 2 - 1;
    let M = e() * 2 - 1;
    let y = e() * 2 - 1;
    let A = Math.hypot(m, M, y) || 1;
    m /= A;
    M /= A;
    y /= A;
    const V = n < o * 0.45;
    if (V) {
      const I = m * h + M * d + y * b;
      const O = 1 - (1 - Math.pow(e(), 3)) * 0.92;
      m -= h * I * (1 - O);
      M -= d * I * (1 - O);
      y -= b * I * (1 - O);
      A = Math.hypot(m, M, y);
      m /= A;
      M /= A;
      y /= A;
    }
    c.set([m * t, M * t, y * t], n * 3);
    const $ = Math.pow(e(), V ? 6 : 4);
    const B = f[Math.floor(e() * f.length)];
    const F = 0.25 + $ * 2.5;
    a.set([B[0] * F, B[1] * F, B[2] * F], n * 3);
    u[n] = 0.6 + $ * 1.8;
  }
  const l = new X({
    transparent: true,
    depthWrite: false,
    sizeAttenuation: false,
  });
  l.positionNode = W(new P(c, 3));
  const v = W(new P(a, 3));
  const p = W(new P(u, 1));
  l.scaleNode = p.mul(0.0011);
  const w = Z(_().sub(0.5)).mul(2);
  l.colorNode = v;
  l.opacityNode = U(1).sub(Y(0.2, 1, w));
  const g = new k(l);
  g.count = o;
  g.frustumCulled = false;
  g.renderOrder = -1;
  return g;
}
export { L as A, xt as G, Gt as S, At as W, Nt as s };
