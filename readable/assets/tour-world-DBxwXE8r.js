/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: tour-world-DBxwXE8r.js
 * Original SHA-256: f1509c35355cfabff5c514e7a74cb3e988f5e7309c595002b358a94f2213a8d7
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/tour-world-DBxwXE8r.js.
 */
var Xc = Object.defineProperty;
var Jc = (o, t, e) =>
  t in o
    ? Xc(o, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: e,
      })
    : (o[t] = e);
var x = (o, t, e) => Jc(o, typeof t != "symbol" ? t + "" : t, e);
import {
  cd as mi,
  ce as pi,
  cf as Zc,
  aJ as Ms,
  be as ht,
  $ as Qc,
  u as E,
  aq as Kt,
  a6 as _,
  t as t0,
  C as Wt,
  bR as Ya,
  aw as Hs,
  cg as e0,
  aC as ye,
  aF as Gt,
  Q as so,
  ch as s0,
  ak as kt,
  ab as ws,
  i as F,
  ci as Vr,
  cj as n0,
  U as Ve,
  d as Wo,
  c as _e,
  F as Mt,
  aI as gi,
  e as Ft,
  o as is,
  n as et,
  l as ce,
  x as W,
  v as U,
  g as pe,
  p as Rs,
  y as R,
  m as N,
  A as Nt,
  ck as o0,
  cl as a0,
  as as le,
  q as ft,
  B as i0,
  cm as r0,
  aM as vs,
  cn as c0,
  ax as Tn,
  ay as wi,
  br as Xn,
  bs as Hn,
  co as Ys,
  bY as In,
  I as ts,
  av as mo,
  aB as yi,
  bv as l0,
  bB as Ea,
  bz as wn,
  bA as ja,
  aD as h0,
  a5 as ge,
  a7 as Bt,
  a3 as Ut,
  cp as Pn,
  bV as Kr,
  aH as Yr,
  a0 as u0,
  cq as d0,
  c0 as Os,
  X as vt,
  aN as Ha,
  ad as no,
  ai as oa,
  bf as us,
  ae as xs,
  aE as f0,
  bt as m0,
  aR as ds,
  W as Ke,
  cr as p0,
  cs as g0,
  bq as Fn,
  bu as Mi,
  a4 as aa,
  am as Jn,
  aK as bi,
  aL as Vo,
  bE as Ko,
  bU as _s,
  ct as Xr,
  cu as w0,
  V as Ra,
  Z as Xa,
  Y as po,
  b0 as y0,
  aQ as M0,
  cv as b0,
  b2 as x0,
  R as k0,
  cw as xi,
  aU as qt,
  _ as ki,
  cx as Oa,
  cy as yn,
  cz as v0,
  bg as Ja,
  bT as Jr,
  bn as Za,
  a_ as co,
  cA as A0,
  b9 as S0,
} from "./codevember-DZnWM2p0.js";
import {
  A as z0,
  R as Qa,
  M as ti,
  O as La,
  a as Do,
  b as Zr,
  c as Qr,
  C as T0,
  n as I0,
  d as tc,
  u as vi,
} from "./cloud-volume-DnOXOMsP.js";
import { R as Rn } from "./rng-CXptGRYr.js";
import { f as P0, l as F0 } from "./cloud-noise-7u1VXvl-.js";
import { d as E0 } from "./data-url-C7upSYRT.js";
import "./three.module-DuJ7aB0h.js";
import { a as j0 } from "./BufferGeometryUtils-CCLN_Tpk.js";
const Vt = 63.6;
const Ai = {
  seed: 8,
  faceAcres: 120,
  faceSize: 192,
  hydrologySize: 64,
};
const go = (o, t) => ((t + 1) / 2) * o.spec.faceSize + o.apron - 0.5;
const H0 = 1229867341;
const R0 = 1;
const on = {
  sea: [-16, 16],
  across: [-8, 8],
  width: [0, 4],
  union: [-8, 8],
  current: [-4, 4],
};
const Si = (o, t, e) => t + (o / 65535) * (e - t);
function O0(o) {
  const t = new DataView(o);
  if (t.getUint32(0, true) !== H0) {
    throw new Error("Not a mini planet");
  }
  if (t.getUint32(4, true) !== R0) {
    throw new Error("A mini planet of another version");
  }
  const e = t.getUint32(8, true);
  const s = JSON.parse(new TextDecoder().decode(new Uint8Array(o, 12, e)));
  const n = s.size * s.size;
  const a = s.deepest - 1;
  const i = s.highest + 1;
  const r = [
    [a, i],
    [...on.sea],
    [...on.across],
    [...on.width],
    [...on.union],
    [a, i],
    [...on.current],
    [...on.current],
  ];
  const c = n * 8 * 2 + n * 4;
  const l = 12 + Math.ceil(e / 4) * 4;
  const h = [];
  for (let d = 0; d < 6; d++) {
    const u = l + d * c;
    const f = new Uint16Array(o, u, n * 8);
    const m = new Float32Array(n * 4);
    const p = new Float32Array(n * 4);
    for (let g = 0; g < n; g++) {
      for (let y = 0; y < 4; y++) {
        const [M, b] = r[y];
        m[g * 4 + y] = Si(f[g * 8 + y], M, b);
        const [A, v] = r[4 + y];
        p[g * 4 + y] = Si(f[g * 8 + 4 + y], A, v);
      }
    }
    const w = new Uint8Array(o.slice(u + n * 16, u + c));
    h.push({
      land: m,
      water: p,
      cover: w,
    });
  }
  return {
    ...s,
    faces: h,
  };
}
const dt = 1024;
class L0 {
  constructor(t) {
    x(this, "planet");
    x(this, "radius");
    x(this, "size");
    x(this, "cell");
    x(this, "vertical", 1);
    x(this, "keep");
    x(this, "forest");
    x(this, "stamps", new Map());
    x(this, "version", 0);
    this.planet = t;
    this.radius = t.radius;
    this.size = t.size;
    this.cell = t.spec.faceAcres / t.spec.faceSize;
    this.keep = t.faces.map(() => new Uint8Array(dt * dt).fill(255));
    this.forest = t.faces.map(() => new Uint8Array(dt * dt).fill(255));
  }
  setStamp(t, e) {
    const s = this.stamps.get(t);
    if (e) {
      this.stamps.set(t, e);
    } else {
      this.stamps.delete(t);
    }
    const n = new Set();
    for (const a of [s, e]) {
      if (a) {
        this.restamp(a.face, a.x0, a.y0, a.x1, a.y1);
        n.add(a.face);
      }
    }
    return n;
  }
  paintForest(t, e, s, n = false) {
    const a = new Set();
    const i = dt / this.size;
    const r = e / this.cell;
    const c = [0, 0, 0];
    for (let l = 0; l < 6; l++) {
      const h = mi(l, 0, 0);
      if (t[0] * h[0] + t[1] * h[1] + t[2] * h[2] < 0.4) {
        continue;
      }
      const [d, u] = pi(l, t[0], t[1], t[2]);
      const f = go(this.planet, d);
      const m = go(this.planet, u);
      const p = Math.floor((f - r * 1.6 + 0.5) * i);
      const w = Math.ceil((f + r * 1.6 + 0.5) * i);
      const g = Math.floor((m - r * 1.6 + 0.5) * i);
      const y = Math.ceil((m + r * 1.6 + 0.5) * i);
      if (w < 0 || y < 0 || p >= dt || g >= dt) {
        continue;
      }
      const M = this.forest[l];
      for (let b = Math.max(0, g); b <= Math.min(dt - 1, y); b++) {
        for (let A = Math.max(0, p); A <= Math.min(dt - 1, w); A++) {
          this.direction(l, (A + 0.5) / i - 0.5, (b + 0.5) / i - 0.5, c);
          const v = c[0] * t[0] + c[1] * t[1] + c[2] * t[2];
          const k = Math.acos(Math.min(1, v)) * this.radius;
          if (k > e) {
            continue;
          }
          const z = k / e;
          const S = n
            ? 1 - Math.min(1, Math.max(0, (z - 0.85) / 0.15))
            : 1 - z * z;
          const I = b * dt + A;
          M[I] = Math.max(0, Math.min(255, M[I] + s * S * 255));
        }
      }
      this.restamp(l, p, g, w, y);
      a.add(l);
    }
    return a;
  }
  restamp(t, e, s, n, a) {
    this.version++;
    const i = this.keep[t];
    const r = this.forest[t];
    const c = [...this.stamps.values()].filter(
      (l) => l.face === t && l.x1 >= e && l.x0 <= n && l.y1 >= s && l.y0 <= a,
    );
    for (let l = Math.max(0, s); l <= Math.min(dt - 1, a); l++) {
      for (let h = Math.max(0, e); h <= Math.min(dt - 1, n); h++) {
        let d = r[l * dt + h] / 255;
        for (const u of c) {
          if (!(h < u.x0) && !(h > u.x1) && !(l < u.y0) && !(l > u.y1)) {
            d *= u.value(h, l);
          }
        }
        i[l * dt + h] = Math.round(Math.max(0, Math.min(1, d)) * 255);
      }
    }
  }
  locate(
    t,
    e,
    s,
    n = {
      face: 0,
      i: 0,
      j: 0,
    },
  ) {
    const a = Zc(t, e, s);
    const [i, r] = pi(a, t, e, s);
    n.face = a;
    n.i = go(this.planet, i);
    n.j = go(this.planet, r);
    return n;
  }
  direction(t, e, s, n = [0, 0, 0]) {
    const { apron: a, spec: i } = this.planet;
    const r = ((e + 0.5 - a) / i.faceSize) * 2 - 1;
    const c = ((s + 0.5 - a) / i.faceSize) * 2 - 1;
    return mi(t, r, c, n);
  }
  land(t, e) {
    return this.read(this.planet.faces[t.face].land, 4, e, t);
  }
  water(t, e) {
    return this.read(this.planet.faces[t.face].water, 4, e, t);
  }
  cover(t, e) {
    return this.read(this.planet.faces[t.face].cover, 4, e, t) / 255;
  }
  kept(t) {
    const e = this.keep[t.face];
    const s = dt / this.size;
    const n = Math.max(0, Math.min(dt - 1, Math.floor((t.i + 0.5) * s)));
    const a = Math.max(0, Math.min(dt - 1, Math.floor((t.j + 0.5) * s)));
    return e[a * dt + n] / 255;
  }
  read(t, e, s, { i: n, j: a }) {
    const i = this.size;
    const r = Math.max(0, Math.min(i - 1.001, n));
    const c = Math.max(0, Math.min(i - 1.001, a));
    const l = Math.floor(r);
    const h = Math.floor(c);
    const d = r - l;
    const u = c - h;
    const f = (h * i + l) * e + s;
    const m = t[f];
    const p = t[f + e];
    const w = t[f + i * e];
    const g = t[f + i * e + e];
    return (m * (1 - d) + p * d) * (1 - u) + (w * (1 - d) + g * d) * u;
  }
  height(t, e, s) {
    return this.land(this.locate(t, e, s), 0);
  }
  surface(t, e, s) {
    const n = this.height(t, e, s);
    return this.radius + (Math.max(n, 0) * this.vertical) / Vt;
  }
}
const N0 = 1597334677;
const C0 = 3812015801;
const B0 = 2246822519;
const q0 = 3266489917;
const D0 = [2654435769, 2246822507, 3266489909, 668265263];
const zi = 1048576;
function Ti(o) {
  o = Math.imul(o ^ (o >>> 16), B0) >>> 0;
  o = Math.imul(o ^ (o >>> 13), q0) >>> 0;
  return (o ^ (o >>> 16)) >>> 0;
}
function ze(o, t, e = [0, 0, 0, 0]) {
  const s = (o + zi) >>> 0;
  const n = (t + zi) >>> 0;
  const a = Ti((Math.imul(s, N0) ^ Math.imul(n, C0)) >>> 0);
  for (let i = 0; i < 4; i++) {
    e[i] = (Ti((a ^ D0[i]) >>> 0) & 16777215) / 16777216;
  }
  return e;
}
const Ii = (o) => o * o * (3 - o * 2);
const wo = [
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];
function Js(o, t, e = 0) {
  const s = Math.floor(o);
  const n = Math.floor(t);
  const a = Ii(o - s);
  const i = Ii(t - n);
  const r = ze(s + e, n, wo[0])[0];
  const c = ze(s + 1 + e, n, wo[1])[0];
  const l = ze(s + e, n + 1, wo[2])[0];
  const h = ze(s + 1 + e, n + 1, wo[3])[0];
  const d = r + (c - r) * a;
  const u = l + (h - l) * a;
  return d + (u - d) * i;
}
const U0 = 13;
const ec = U0 / 2 / Vt;
const Zs = (o, t) => Math.abs(o) - Math.max(t * 0.5, ec);
const sc = 7.5;
const ms = {
  shoulder: 1.25,
  cut: 1,
  fill: 0.67,
  steep: 1.5,
  reach: 30,
  near: 8,
  far: 14,
};
const Pi = (o, t, e) => {
  const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
  return s * s * (3 - s * 2);
};
function xn(o, t, e, s, n, a, i) {
  const r = n - e;
  const c = a - s;
  const l = r * r + c * c;
  const h =
    l > 0 ? Math.max(0, Math.min(1, ((o - e) * r + (t - s) * c) / l)) : 0;
  i.t = h;
  i.d = Math.hypot(e + r * h - o, s + c * h - t);
  return i;
}
const Ws = (o, t, e, s, n, a) => (e - o) * (a - t) - (s - t) * (n - o);
function $0(o, t, e, s, n, a, i, r) {
  const c = Ws(o, t, e, s, n, a);
  const l = Ws(o, t, e, s, i, r);
  const h = Ws(n, a, i, r, o, t);
  const d = Ws(n, a, i, r, e, s);
  return c * l <= 0 && h * d <= 0;
}
function G0(o, t, e, s, n) {
  const [a, i, r, c, l, h] = n;
  const d = (m, p) => {
    const w = Ws(a, i, r, c, m, p);
    const g = Ws(r, c, l, h, m, p);
    const y = Ws(l, h, a, i, m, p);
    return (w >= 0 && g >= 0 && y >= 0) || (w <= 0 && g <= 0 && y <= 0);
  };
  if (d(o, t) || d(e, s)) {
    return 0;
  }
  const u = {
    d: 0,
    t: 0,
  };
  let f = Infinity;
  for (let m = 0; m < 3; m++) {
    const p = n[m * 2];
    const w = n[m * 2 + 1];
    const g = n[((m + 1) % 3) * 2];
    const y = n[((m + 1) % 3) * 2 + 1];
    if ($0(o, t, e, s, p, w, g, y)) {
      return 0;
    }
    f = Math.min(
      f,
      xn(p, w, o, t, e, s, u).d,
      xn(o, t, p, w, g, y, u).d,
      xn(e, s, p, w, g, y, u).d,
    );
  }
  return f;
}
const eo = class eo {
  constructor(t, e, s) {
    x(this, "n");
    x(this, "side");
    x(this, "step");
    x(this, "version", 0);
    x(this, "naturalHeights", null);
    x(this, "gradedHeights", null);
    x(this, "lines", new Map());
    x(this, "cells", new Map());
    x(this, "naturalAt");
    x(this, "waterFrom");
    x(this, "f", {
      d: 0,
      t: 0,
    });
    this.n = Math.round(t / sc);
    this.side = this.n + 1;
    this.step = t / this.n;
    this.naturalAt = e;
    this.waterFrom = s;
  }
  get natural() {
    return (this.naturalHeights ??= new Float32Array(
      this.side * this.side,
    ).fill(NaN));
  }
  get graded() {
    return (this.gradedHeights ??= new Float32Array(this.side * this.side).fill(
      NaN,
    ));
  }
  get any() {
    return this.lines.size > 0;
  }
  naturalOf(t) {
    let e = this.natural[t];
    if (e !== e) {
      const s = t % this.side;
      const n = (t - s) / this.side;
      e = this.naturalAt(s * this.step, n * this.step);
      this.natural[t] = e;
      e = this.natural[t];
    }
    return e;
  }
  vertex(t) {
    if (!this.gradedHeights) {
      return this.naturalOf(t);
    }
    const e = this.gradedHeights[t];
    if (e === e) {
      return e;
    } else {
      return this.naturalOf(t);
    }
  }
  isGraded(t) {
    if (!this.gradedHeights) {
      return false;
    }
    const e = this.gradedHeights[t];
    return e === e;
  }
  at(t, e) {
    if (!this.lines.size) {
      return NaN;
    }
    const s = this.n;
    const n = t / this.step;
    const a = e / this.step;
    if (n < 0 || a < 0 || n > s || a > s) {
      return NaN;
    }
    const i = Math.min(s - 1, Math.floor(n));
    const r = Math.min(s - 1, Math.floor(a));
    const c = n - i;
    const l = a - r;
    const h = this.side;
    const d = r * h + i;
    const u = this.graded;
    if (c + l < 1) {
      const M = u[d];
      const b = u[d + 1];
      const A = u[d + h];
      if (M !== M && b !== b && A !== A) {
        return NaN;
      }
      const v = M === M ? M : this.naturalOf(d);
      const k = b === b ? b : this.naturalOf(d + 1);
      const z = A === A ? A : this.naturalOf(d + h);
      return v + c * (k - v) + l * (z - v);
    }
    const f = u[d + h + 1];
    const m = u[d + h];
    const p = u[d + 1];
    if (f !== f && m !== m && p !== p) {
      return NaN;
    }
    const w = f === f ? f : this.naturalOf(d + h + 1);
    const g = m === m ? m : this.naturalOf(d + h);
    const y = p === p ? p : this.naturalOf(d + 1);
    return w + (1 - c) * (g - w) + (1 - l) * (y - w);
  }
  set(t, e) {
    const s = this.lines.get(t);
    let n = s ? s.box : null;
    if (s) {
      this.lines.delete(t);
    }
    if (e && e.points.length >= 2) {
      const a = [];
      let i = Infinity;
      let r = Infinity;
      let c = -Infinity;
      let l = -Infinity;
      for (let h = 0; h < e.points.length; h++) {
        if (h > 0) {
          a.push(!e.bridge[h - 1] && !e.bridge[h]);
        }
        const [d, u] = e.points[h];
        i = Math.min(i, d);
        r = Math.min(r, u);
        c = Math.max(c, d);
        l = Math.max(l, u);
      }
      if (a.some(Boolean)) {
        const h = {
          ...e,
          on: a,
          box: [i, r, c, l],
        };
        this.lines.set(t, h);
        n = n
          ? [
              Math.min(n[0], i),
              Math.min(n[1], r),
              Math.max(n[2], c),
              Math.max(n[3], l),
            ]
          : h.box;
      }
    }
    if (n) {
      this.index();
      this.version++;
      return this.regrade(n);
    } else {
      return null;
    }
  }
  window(t, e, s, n) {
    if (!this.gradedHeights) {
      return null;
    }
    const a = this.step;
    const i = this.n;
    const r = Math.max(0, Math.floor(t / a));
    const c = Math.max(0, Math.floor(e / a));
    const l = Math.min(i, Math.ceil(s / a));
    const h = Math.min(i, Math.ceil(n / a));
    if (l < r || h < c) {
      return null;
    }
    const d = l - r + 1;
    const u = h - c + 1;
    const f = new Float32Array(d * u);
    let m = false;
    for (let p = 0; p < u; p++) {
      for (let w = 0; w < d; w++) {
        const g = this.graded[(c + p) * this.side + r + w];
        f[p * d + w] = g;
        if (g === g) {
          m = true;
        }
      }
    }
    if (m) {
      return {
        i0: r,
        j0: c,
        w: d,
        h: u,
        heights: f,
      };
    } else {
      return null;
    }
  }
  load(t) {
    for (let e = 0; e < t.h; e++) {
      for (let s = 0; s < t.w; s++) {
        this.graded[(t.j0 + e) * this.side + t.i0 + s] = t.heights[e * t.w + s];
      }
    }
    if (!this.lines.size) {
      this.lines.set(-1, {
        points: [],
        heights: [],
        bridge: [],
        half: 0,
        on: [],
        box: [0, 0, 0, 0],
      });
    }
    this.version++;
  }
  key(t, e) {
    return (t + 1024) * 4096 + (e + 1024);
  }
  index() {
    this.cells.clear();
    const t = eo.CELL;
    for (const [e, s] of this.lines) {
      const n = s.points;
      for (let a = 1; a < n.length; a++) {
        if (!s.on[a - 1]) {
          continue;
        }
        const i = Math.floor(Math.min(n[a - 1][0], n[a][0]) / t);
        const r = Math.floor(Math.max(n[a - 1][0], n[a][0]) / t);
        const c = Math.floor(Math.min(n[a - 1][1], n[a][1]) / t);
        const l = Math.floor(Math.max(n[a - 1][1], n[a][1]) / t);
        for (let h = c; h <= l; h++) {
          for (let d = i; d <= r; d++) {
            const u = this.key(d, h);
            const f = this.cells.get(u);
            if (f) {
              f.push([e, a]);
            } else {
              this.cells.set(u, [[e, a]]);
            }
          }
        }
      }
    }
  }
  near(t, e, s, n) {
    n.length = 0;
    const a = eo.CELL;
    for (let i = Math.floor((e - s) / a); i <= Math.floor((e + s) / a); i++) {
      for (let r = Math.floor((t - s) / a); r <= Math.floor((t + s) / a); r++) {
        const c = this.cells.get(this.key(r, i));
        if (c) {
          for (const l of c) {
            n.push(l);
          }
        }
      }
    }
    return n;
  }
  slopeAt(t, e) {
    const s = this.side;
    const n = this.n;
    const a = this.naturalOf(e * s + Math.max(0, t - 1));
    const i = this.naturalOf(e * s + Math.min(n, t + 1));
    const r = this.naturalOf(Math.max(0, e - 1) * s + t);
    const c = this.naturalOf(Math.min(n, e + 1) * s + t);
    const l = this.step * 2;
    return Math.hypot(i - a, c - r) / l;
  }
  regrade(t) {
    const e = this.step;
    const s = this.n;
    const n = this.side;
    const a = ms.reach + e * 2;
    const i = Math.max(0, Math.floor((t[0] - a) / e));
    const r = Math.max(0, Math.floor((t[1] - a) / e));
    const c = Math.min(s, Math.ceil((t[2] + a) / e));
    const l = Math.min(s, Math.ceil((t[3] + a) / e));
    const h = c - i + 1;
    const d = l - r + 1;
    const u = new Int32Array(h * d).fill(-1);
    const f = new Float32Array(h * d).fill(Infinity);
    const m = [0, 0, 0, 0, 0, 0];
    const p = this.f;
    for (const [v, k] of this.lines) {
      const z = a + k.half + e * 2;
      if (
        k.box[2] < t[0] - z ||
        k.box[0] > t[2] + z ||
        k.box[3] < t[1] - z ||
        k.box[1] > t[3] + z
      ) {
        continue;
      }
      const S = Math.max(0.5, k.half - 0.25);
      const I = k.points;
      for (let T = 1; T < I.length; T++) {
        if (!k.on[T - 1]) {
          continue;
        }
        const [P, j] = I[T - 1];
        const [H, L] = I[T];
        const C = Math.max(0, i - 1, Math.floor((Math.min(P, H) - S) / e));
        const q = Math.min(s - 1, c, Math.floor((Math.max(P, H) + S) / e));
        const O = Math.max(0, r - 1, Math.floor((Math.min(j, L) - S) / e));
        const D = Math.min(s - 1, l, Math.floor((Math.max(j, L) + S) / e));
        for (let B = O; B <= D; B++) {
          for (let $ = C; $ <= q; $++) {
            const G = $ * e;
            const V = B * e;
            for (let J = 0; J < 2; J++) {
              if (J === 0) {
                m[0] = G;
                m[1] = V;
                m[2] = G;
                m[3] = V + e;
                m[4] = G + e;
                m[5] = V;
              } else {
                m[0] = G + e;
                m[1] = V + e;
                m[2] = G;
                m[3] = V + e;
                m[4] = G + e;
                m[5] = V;
              }
              if (!(G0(P, j, H, L, m) > S)) {
                for (let Q = 0; Q < 3; Q++) {
                  const Y = Math.round(m[Q * 2] / e);
                  const ct = Math.round(m[Q * 2 + 1] / e);
                  if (Y < i || Y > c || ct < r || ct > l) {
                    continue;
                  }
                  const it = (ct - r) * h + (Y - i);
                  xn(Y * e, ct * e, P, j, H, L, p);
                  if (p.d < f[it]) {
                    f[it] = p.d;
                    u[it] = v;
                  }
                }
              }
            }
          }
        }
      }
    }
    const w = [];
    let g = Infinity;
    let y = Infinity;
    let M = -Infinity;
    let b = -Infinity;
    const A = ms.reach;
    for (let v = r; v <= l; v++) {
      for (let k = i; k <= c; k++) {
        const z = v * n + k;
        const S = (v - r) * h + (k - i);
        const I = k * e;
        const T = v * e;
        const P = this.graded[z];
        const j = this.naturalOf(z);
        let H = j;
        let L = Infinity;
        const C = u[S];
        if (C >= 0) {
          H = this.levelOn(this.lines.get(C), I, T);
          L = 0;
        } else {
          let B = -Infinity;
          let $ = Infinity;
          let G = -1;
          let V = -1;
          for (const [J, Q] of this.near(I, T, A, w)) {
            const Y = this.lines.get(J);
            const ct = Y.points[Q - 1];
            const it = Y.points[Q];
            xn(I, T, ct[0], ct[1], it[0], it[1], p);
            if (p.d > A) {
              continue;
            }
            L = Math.min(L, p.d);
            const Z =
              Y.heights[Q - 1] + (Y.heights[Q] - Y.heights[Q - 1]) * p.t;
            const mt = Math.max(0, p.d - (Y.half + ms.shoulder));
            if (G < 0) {
              const ot = this.slopeAt(k, v) * ms.steep;
              G = Math.max(ms.cut, ot);
              V = Math.max(ms.fill, ot);
            }
            B = Math.max(B, Z - mt * V);
            $ = Math.min($, Z + mt * G);
          }
          if (L < Infinity) {
            H = B > $ ? (B + $) / 2 : Math.min($, Math.max(B, j));
          }
        }
        let q = H - j;
        if (q !== 0 && ((q *= 1 - Pi(A - 8, A, L)), q !== 0)) {
          const B = this.waterFrom(I, T);
          if (B < ms.far) {
            q *= Pi(ms.near, ms.far, B);
          }
        }
        const O = Math.abs(q) > 0.005 ? j + q : NaN;
        const D = O !== O ? P !== P : Math.abs(O - P) < 0.0001;
        this.graded[z] = O;
        if (!D) {
          g = Math.min(g, k);
          y = Math.min(y, v);
          M = Math.max(M, k);
          b = Math.max(b, v);
        }
      }
    }
    if (M < g) {
      return null;
    } else {
      return {
        i0: g,
        j0: y,
        i1: M,
        j1: b,
        x0: g * e,
        z0: y * e,
        x1: M * e,
        z1: b * e,
      };
    }
  }
  levelOn(t, e, s) {
    const n = this.f;
    let a = Infinity;
    let i = 0;
    const r = t.points;
    for (let c = 1; c < r.length; c++) {
      if (t.on[c - 1]) {
        xn(e, s, r[c - 1][0], r[c - 1][1], r[c][0], r[c][1], n);
        if (n.d < a) {
          a = n.d;
          i = t.heights[c - 1] + (t.heights[c] - t.heights[c - 1]) * n.t;
        }
      }
    }
    return i;
  }
};
x(eo, "CELL", 32);
let Na = eo;
const ae = {
  groves: 4,
  size: 300,
  seed: 1,
  hills: 1,
  hillFrom: 40,
  hillFull: 80,
  steepFrom: 0.35,
  steepFull: 0.6,
  patches: 0,
  patchSize: 260,
};
const Ge = {
  sink: 0.4,
  depth: 1.8,
  slope: 0.12,
  reach: 9,
  mouth: 0.3,
};
const _0 = -40;
const W0 = -0.6;
const Uo = (o, t, e) => Math.min(1, Math.max(0, (e - o) / (t - o)));
const _n = (o, t, e) => {
  const s = Uo(o, t, e);
  return s * s * (3 - s * 2);
};
function V0(o, t, e) {
  if (ae.hills <= 0 && ae.patches <= 0) {
    return 0;
  }
  const s = o.landHeightAt(t, e);
  const n = 25;
  const a =
    Math.hypot(
      o.landHeightAt(t + n, e) - o.landHeightAt(t - n, e),
      o.landHeightAt(t, e + n) - o.landHeightAt(t, e - n),
    ) /
    (n * 2);
  const i = Js(t / 90, e / 90, 43) - 0.5;
  const r = Uo(ae.hillFrom + i * 30, ae.hillFull + i * 30, s);
  const c =
    Uo(ae.steepFrom + i * 0.12, ae.steepFull + i * 0.12, a) * Uo(8, 20, s);
  const l = Math.min(1, Math.max(r, c * 0.9));
  return Math.max(l * ae.hills, l * K0(t, e));
}
function K0(o, t) {
  if (ae.patches <= 0) {
    return 0;
  }
  const e = ae.patchSize;
  const s =
    Js(o / e, t / e, 59) * 0.75 + Js((o / e) * 2.9, (t / e) * 2.9, 61) * 0.25;
  const n = 1 - ae.patches;
  return _n(n - 0.04, n + 0.04, s);
}
function nc(o, t, e) {
  return Math.max(Y0(o.groves, t, e), V0(o, t, e));
}
function Y0(o, t, e) {
  let s = 0;
  for (const n of o) {
    if (
      Math.abs(n.x - t) > ae.size * 1.6 ||
      Math.abs(n.z - e) > ae.size * 1.6
    ) {
      continue;
    }
    const a = 1 + (Js(t / 70, e / 70, 31) - 0.5) * 0.55;
    for (const [i, r, c] of n.lobes) {
      const l = (Math.hypot(i - t, r - e) / c) * a;
      const h = 1 - Math.min(1, Math.max(0, (l - 0.55) / 0.45));
      if (h > s) {
        s = h * h * (3 - h * 2);
      }
    }
  }
  return s;
}
function X0(o, t, e, s) {
  const n = nc(o, t, e);
  if (n > 0) {
    return n * Math.max(0.7, s);
  } else {
    return 0;
  }
}
function Fi(o) {
  const t = o.land;
  const e = o.size;
  const s = (c) => {
    const l =
      Math.sin(c * 12.9898 + (t.planet.spec.seed + ae.seed) * 78.233) *
      43758.5453;
    return l - Math.floor(l);
  };
  const n = [];
  const a = 24;
  for (let c = 0; c < a; c++) {
    for (let l = 0; l < a; l++) {
      const h = e * (0.12 + ((l + s(l * 31 + c)) * 0.76) / a);
      const d = e * (0.12 + ((c + s(c * 17 + l + 400)) * 0.76) / a);
      const u = o.cellAt(h, d);
      if (t.land(u, 1) < 0.3 || t.water(u, 0) < 0.6) {
        continue;
      }
      const m = t.cover(u, 3);
      const p = 30;
      const w =
        Math.hypot(
          o.landHeightAt(h + p, d) - o.landHeightAt(h - p, d),
          o.landHeightAt(h, d + p) - o.landHeightAt(h, d - p),
        ) /
        (p * 2);
      const g =
        (0.4 + t.cover(u, 0)) * (1 - m) * (1 - Math.min(1, w)) +
        s(l * 7 + c * 13 + 900) * 0.25;
      n.push({
        x: h,
        z: d,
        score: g,
      });
    }
  }
  n.sort((c, l) => l.score - c.score);
  const i = e / (Math.sqrt(Math.max(1, ae.groves)) + 0.6);
  const r = [];
  for (const c of n) {
    if (r.length >= ae.groves) {
      break;
    }
    if (r.some((f) => Math.hypot(f.x - c.x, f.z - c.z) < i)) {
      continue;
    }
    const l = r.length * 101 + 7;
    const h = (ae.size / 2) * (0.75 + s(l) * 0.6);
    const d = [[c.x, c.z, h]];
    const u = 2 + Math.floor(s(l + 1) * 3);
    for (let f = 0; f < u; f++) {
      const m = s(l + 2 + f) * Math.PI * 2;
      const p = h * (0.45 + s(l + 9 + f) * 0.4);
      d.push([
        c.x + Math.cos(m) * p,
        c.z + Math.sin(m) * p,
        h * (0.45 + s(l + 17 + f) * 0.35),
      ]);
    }
    r.push({
      x: c.x,
      z: c.z,
      lobes: d,
    });
  }
  return r;
}
function Ei(o) {
  const t = o.land;
  const e = o.spec.face;
  const s = t.forest[e];
  s.fill(0);
  const n = dt / t.size;
  const { i0: a, j0: i, cells: r } = o.spec;
  const c = Math.max(0, Math.floor(a * n) - 2);
  const l = Math.min(dt - 1, Math.ceil((a + r + 1) * n) + 2);
  const h = Math.max(0, Math.floor(i * n) - 2);
  const d = Math.min(dt - 1, Math.ceil((i + r + 1) * n) + 2);
  for (let u = h; u <= d; u += 2) {
    for (let f = c; f <= l; f += 2) {
      const [m, p] = o.toBoard((f + 1) / n - 0.5, (u + 1) / n - 0.5);
      const w = nc(o, m, p);
      if (w <= 0) {
        continue;
      }
      const g = Math.round(Math.min(1, w * 1.3) * 255);
      for (let y = 0; y < 2 && u + y <= d; y++) {
        for (let M = 0; M < 2 && f + M <= l; M++) {
          s[(u + y) * dt + f + M] = g;
        }
      }
    }
  }
  t.restamp(e, 0, 0, dt - 1, dt - 1);
}
const J0 = 120;
function Z0(o, t = J0) {
  const e = o.size;
  const s = o.apron + 4;
  const n = (o.spec.faceAcres / o.spec.faceSize) * Vt;
  let a = {
    face: 0,
    i0: s,
    j0: s,
    cells: t,
  };
  let i = -Infinity;
  for (let r = 0; r < 6; r++) {
    const { land: c, water: l } = o.faces[r];
    for (let h = s; h + t < e - s; h += 4) {
      for (let d = s; d + t < e - s; d += 4) {
        let u = 0;
        let f = 0;
        let m = 0;
        let p = Infinity;
        let w = -Infinity;
        let g = 0;
        let y = 0;
        for (let k = h; k < h + t; k += 2) {
          for (let z = d; z < d + t; z += 2) {
            const S = k * e + z;
            const I = c[S * 4];
            const T = c[S * 4 + 1];
            y++;
            if (T < 0) {
              if (z - d < 4 || k - h < 4 || d + t - z < 5 || h + t - k < 5) {
                g++;
              }
              continue;
            }
            u++;
            const P = Math.abs(c[S * 4 + 2]) - c[S * 4 + 3] * 0.5;
            if (Math.min(l[S * 4], P) < 0.1) {
              f++;
            }
            const j = (c[(S + 1) * 4] - c[(S - 1) * 4]) / (n * 2);
            const H = (c[(S + e) * 4] - c[(S - e) * 4]) / (n * 2);
            if (Math.hypot(j, H) < 0.08) {
              m++;
            }
            p = Math.min(p, I);
            w = Math.max(w, I);
          }
        }
        const M = u / y;
        const b = m / Math.max(u, 1);
        const A = w - p;
        const v =
          -Math.abs(M - 0.88) * 4 +
          Math.min(f / 60, 1) * 2 +
          -Math.abs(b - 0.55) * 3 +
          -Math.abs(A - 220) / 160 +
          (g > 0 && M < 0.97 ? 0.5 : 0);
        if (v > i) {
          i = v;
          a = {
            face: r,
            i0: d,
            j0: h,
            cells: t,
          };
        }
      }
    }
  }
  return a;
}
function ji(o, t, e, s, n) {
  return (
    t +
    n *
      0.5 *
      (e - o + n * (o * 2 - t * 5 + e * 4 - s + n * ((t - e) * 3 + s - o)))
  );
}
class Q0 {
  constructor(t, e) {
    x(this, "spec");
    x(this, "land");
    x(this, "cellM");
    x(this, "size");
    x(this, "groves", []);
    x(this, "grade");
    x(this, "spot", {
      face: 0,
      i: 0,
      j: 0,
    });
    this.land = t;
    this.spec = e;
    this.cellM = t.cell * Vt;
    this.size = e.cells * this.cellM;
    this.grade = new Na(
      this.size,
      (s, n) => this.landGround(s, n),
      (s, n) => {
        const a = this.shore(s, n);
        if (a) {
          return a.from;
        } else {
          return Infinity;
        }
      },
    );
  }
  cellAt(
    t,
    e,
    s = {
      face: 0,
      i: 0,
      j: 0,
    },
  ) {
    s.face = this.spec.face;
    s.i = this.spec.i0 + t / this.cellM;
    s.j = this.spec.j0 + e / this.cellM;
    return s;
  }
  toBoard(t, e) {
    return [(t - this.spec.i0) * this.cellM, (e - this.spec.j0) * this.cellM];
  }
  landHeight(t, e) {
    const { land: s } = this;
    const n = s.size;
    const a = s.planet.faces[this.spec.face].land;
    const i = this.spec.i0 + t / this.cellM;
    const r = this.spec.j0 + e / this.cellM;
    const c = Math.floor(i);
    const l = Math.floor(r);
    const h = i - c;
    const d = r - l;
    const u = (p, w) => {
      const g = Math.min(n - 1, Math.max(0, p));
      const y = Math.min(n - 1, Math.max(0, w));
      return a[(y * n + g) * 4];
    };
    const f = (p) => ji(u(c - 1, p), u(c, p), u(c + 1, p), u(c + 2, p), h);
    const m = ji(f(l - 1), f(l), f(l + 1), f(l + 2), d);
    return Math.max(m, 0) * s.vertical;
  }
  riverEdge(t, e) {
    const s = this.cellAt(t, e, this.spot);
    const n = this.land.water(s, 0);
    if (n >= 1.5) {
      return n;
    }
    const a = Zs(this.land.land(s, 2), this.land.land(s, 3));
    return Math.min(n, a);
  }
  riverLevel(t, e) {
    const { land: s } = this;
    const n = this.cellAt(t, e, this.spot);
    const { i: a, j: i } = n;
    const r = s.land(n, 2);
    n.i = a + 0.5;
    const c = s.land(n, 2);
    n.i = a - 0.5;
    const l = c - s.land(n, 2);
    n.i = a;
    n.j = i + 0.5;
    const h = s.land(n, 2);
    n.j = i - 0.5;
    const d = h - s.land(n, 2);
    const u = Math.hypot(l, d) || 1;
    const f = r * Vt;
    const m = this.landHeight(t - (l / u) * f, e - (d / u) * f);
    return Math.max(m - Ge.sink, 0);
  }
  shore(t, e) {
    const s = this.cellAt(t, e, this.spot);
    const n = this.land.land(s, 1);
    const a = this.land.water(s, 0);
    const i = (Ge.reach * 2) / Vt;
    if (n < 0) {
      return {
        level: 0,
        from: n * Vt,
        lake: true,
      };
    }
    if (n >= i && a >= 1.5) {
      return null;
    }
    const r = this.riverEdge(t, e);
    if (n <= r) {
      if (n >= i) {
        return null;
      } else {
        return {
          level: 0,
          from: n * Vt,
          lake: true,
        };
      }
    } else if (r >= i) {
      return null;
    } else {
      return {
        level: this.riverLevel(t, e) * _n(0, Ge.mouth, n),
        from: r * Vt,
        lake: false,
      };
    }
  }
  waterLevel(t, e) {
    const s = this.shore(t, e);
    if (s) {
      return s.level;
    } else {
      return this.landHeight(t, e) - Ge.sink;
    }
  }
  wet(t, e) {
    const s = this.shore(t, e);
    return s !== null && s.level > this.ground(t, e);
  }
  ground(t, e) {
    const s = this.grade.at(t, e);
    if (s === s) {
      return s;
    } else {
      return this.landGround(t, e);
    }
  }
  landGround(t, e) {
    const s = this.landHeight(t, e);
    const n = this.shore(t, e);
    if (!n) {
      return s;
    }
    const { level: a, from: i, lake: r } = n;
    const c = Ge.reach;
    const l = 1 - _n(c, c * 2, Math.abs(i));
    const h = a + Ge.slope * i;
    if (i >= 0) {
      return s + (Math.min(s, h) - s) * l;
    }
    let d = a - Ge.depth;
    if (r) {
      const f = this.cellAt(t, e, this.spot);
      d = Math.max(_0, Math.min(W0, this.land.land(f, 0) * this.land.vertical));
    }
    let u = d + (h - d) * l;
    if (r) {
      const f = this.riverEdge(t, e) * Vt;
      if (f < 0) {
        const m = 1 - _n(c, c * 2, -f);
        const p = -1.8 + (Ge.slope * f + Ge.depth) * m;
        const w = _n(-25, 0, i);
        u = Math.min(u, u + (p - u) * w);
      }
    }
    return u;
  }
  height(t, e) {
    const s = this.grade.at(t, e);
    if (s === s) {
      return s;
    } else {
      return this.landHeightAt(t, e);
    }
  }
  landHeightAt(t, e) {
    const s = this.shore(t, e);
    if (s) {
      if (s.from < 0) {
        return s.level;
      } else {
        return this.landGround(t, e);
      }
    } else {
      return this.landHeight(t, e);
    }
  }
  bed(t, e) {
    return this.ground(t, e);
  }
}
function sf(o, t, e, s, n, a = false) {
  const i = o.land;
  const r = o.spec.face;
  const c = i.forest[r];
  const l = dt / i.size;
  const h = a ? s + 16 : s;
  const d = (w, g) => (g + w / o.cellM + 0.5) * l;
  const u = Math.max(0, Math.floor(d(t - h, o.spec.i0)) - 1);
  const f = Math.min(dt - 1, Math.ceil(d(t + h, o.spec.i0)) + 1);
  const m = Math.max(0, Math.floor(d(e - h, o.spec.j0)) - 1);
  const p = Math.min(dt - 1, Math.ceil(d(e + h, o.spec.j0)) + 1);
  for (let w = m; w <= p; w++) {
    for (let g = u; g <= f; g++) {
      const [y, M] = o.toBoard((g + 0.5) / l - 0.5, (w + 0.5) / l - 0.5);
      const b = Math.hypot(y - t, M - e);
      if (b > h) {
        continue;
      }
      const A = a
        ? 1 - Math.min(1, Math.max(0, (b - s - 8) / 8))
        : 1 - (b / s) ** 2;
      const v = w * dt + g;
      c[v] = Math.max(0, Math.min(255, c[v] + n * A * 255));
    }
  }
  i.restamp(r, u, m, f, p);
}
function At(o) {
  let t = o >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let e = t;
    e = Math.imul(e ^ (e >>> 15), e | 1);
    e ^= e + Math.imul(e ^ (e >>> 7), e | 61);
    return ((e ^ (e >>> 14)) >>> 0) / 4294967296;
  };
}
const bt = (o) => [o[0] ** 2.2, o[1] ** 2.2, o[2] ** 2.2];
const tl = (o) => {
  const t = parseInt(o.replace("#", "").slice(0, 6), 16) || 0;
  return bt([(t >> 16) / 255, ((t >> 8) & 255) / 255, (t & 255) / 255]);
};
const ei = (o) => Math.min(1, Math.max(0, o));
const Et = (o) => {
  const t = Math.hypot(o[0], o[1], o[2]) || 1;
  return [o[0] / t, o[1] / t, o[2] / t];
};
const Ls = (o, t) => [o[0] - t[0], o[1] - t[1], o[2] - t[2]];
const Te = (o, t) => [
  o[1] * t[2] - o[2] * t[1],
  o[2] * t[0] - o[0] * t[2],
  o[0] * t[1] - o[1] * t[0],
];
function en(o) {
  const t = new Array(o.p.length).fill(0);
  for (let e = 0; e < o.i.length; e += 3) {
    const [s, n, a] = [o.i[e], o.i[e + 1], o.i[e + 2]];
    const i = [o.p[s * 3], o.p[s * 3 + 1], o.p[s * 3 + 2]];
    const r = [o.p[n * 3], o.p[n * 3 + 1], o.p[n * 3 + 2]];
    const c = [o.p[a * 3], o.p[a * 3 + 1], o.p[a * 3 + 2]];
    const l = Te(Ls(r, i), Ls(c, i));
    for (const h of [s, n, a]) {
      t[h * 3] += l[0];
      t[h * 3 + 1] += l[1];
      t[h * 3 + 2] += l[2];
    }
  }
  for (let e = 0; e < t.length; e += 3) {
    const s = Et([t[e], t[e + 1], t[e + 2]]);
    t[e] = s[0];
    t[e + 1] = s[1];
    t[e + 2] = s[2];
  }
  o.n = t;
  return o;
}
const Hi = new Map();
function oc(o) {
  let t = Hi.get(o);
  if (!t) {
    const e = new Qc(1, o);
    e.deleteAttribute("normal");
    e.deleteAttribute("uv");
    const s = j0(e);
    t = {
      p: Array.from(s.attributes.position.array),
      i: Array.from(s.index.array),
    };
    Hi.set(o, t);
  }
  return t;
}
function si(o, t) {
  const e = At(o.seed);
  const s = Array.from(
    {
      length: 5,
    },
    () => {
      const l = e() * Math.PI * 2;
      const h = e() * 1.6 - 0.6;
      const d = Math.sqrt(Math.max(0, 1 - h * h));
      return [Math.cos(l) * d, h, Math.sin(l) * d, t * (0.5 + e())];
    },
  );
  const n = oc(1);
  let a = 0;
  let i = 0;
  const r = n.p.length / 3;
  for (let l = 0; l < n.p.length; l += 3) {
    const h = Et([n.p[l], n.p[l + 1], n.p[l + 2]]);
    const d = 0.9 + oo(s, h);
    a += (h[0] * d) / r;
    i += (h[2] * d) / r;
  }
  const c = [o.c[0] - a * o.r, o.c[1], o.c[2] - i * o.r];
  return {
    rand: e,
    bumps: s,
    at: c,
  };
}
function oo(o, t) {
  let e = 0;
  for (const [s, n, a, i] of o) {
    const r = ei((t[0] * s + t[1] * n + t[2] * a - 0.35) / 0.65);
    e += i * r * r * (3 - r * 2);
  }
  return e;
}
function ac(o, t, e = 0.22, s = 0) {
  const n = Et(t);
  const { bumps: a, at: i } = si(o, e);
  const r = o.r * Math.max(0.05, 0.9 + oo(a, n) - s);
  const c = n[1] < 0 ? 0.72 : 1;
  return [
    i[0] + n[0] * r,
    i[1] + n[1] * r * (o.squash ?? 1) * c,
    i[2] + n[2] * r,
  ];
}
function el(o, t, e = 0.22, s = 0.6) {
  let n = Infinity;
  let a = t;
  for (const i of o) {
    const { bumps: r, at: c } = si(i, e);
    const l = t[1] < c[1] ? 0.72 : 1;
    const h = [
      (t[0] - c[0]) / i.r,
      (t[1] - c[1]) / (i.r * (i.squash ?? 1) * l),
      (t[2] - c[2]) / i.r,
    ];
    const d = Math.hypot(h[0], h[1], h[2]);
    if (d < 0.000001) {
      return t;
    }
    const u = 0.9 + oo(r, [h[0] / d, h[1] / d, h[2] / d]);
    const f = d / u;
    if (f >= n) {
      continue;
    }
    n = f;
    const m = f <= s ? 1 : s / f;
    a = [
      c[0] + (t[0] - c[0]) * m,
      c[1] + (t[1] - c[1]) * m,
      c[2] + (t[2] - c[2]) * m,
    ];
  }
  return a;
}
function lo(o, t, e, s = 0.45, n = 0.22, a = 0) {
  const i = {
    p: [],
    n: [],
    i: [],
  };
  const r = o.reduce(
    (d, u) =>
      Math.max(
        d,
        Math.hypot(u.c[0] - e[0], u.c[2] - e[2]) + u.r,
        Math.abs(u.c[1] - e[1]) + u.r * (u.squash ?? 1),
      ),
    0.01,
  );
  const c = o.map((d) => si(d, n));
  const l = t <= 0 ? 0.78 : t === 1 ? 0.9 : 0.96;
  const h = (d, u) => {
    const f = o[d];
    const m = c[d].at;
    const p = f.squash ?? 1;
    const w = u[1] < m[1] ? 0.72 : 1;
    const g = [
      (u[0] - m[0]) / f.r,
      (u[1] - m[1]) / (f.r * p * w),
      (u[2] - m[2]) / f.r,
    ];
    const y = Math.hypot(g[0], g[1], g[2]);
    if (y < 0.000001) {
      return true;
    }
    const M = [g[0] / y, g[1] / y, g[2] / y];
    const b = (0.9 + oo(c[d].bumps, M) - a) * l;
    return y < b * 0.95;
  };
  o.forEach((d, u) => {
    const f = oc(t);
    const { rand: m, bumps: p, at: w } = c[u];
    const g = d.squash ?? 1;
    const y = [];
    for (let v = 0; v < f.p.length; v += 3) {
      const k = Et([f.p[v], f.p[v + 1], f.p[v + 2]]);
      const z = oo(p, k);
      const S = k[1] < 0 ? 0.72 : 1;
      const I = a ? (m() - 0.5) * 2 * a : 0;
      const T = d.r * (0.9 + z + I);
      y.push(w[0] + k[0] * T, w[1] + k[1] * T * g * S, w[2] + k[2] * T);
    }
    const M = en({
      p: y,
      n: [],
      i: f.i.slice(),
    });
    const b = [];
    for (let v = 0; v < M.i.length; v += 3) {
      const k = [0, 1, 2].map((I) => {
        const T = M.i[v + I] * 3;
        return [y[T], y[T + 1], y[T + 2]];
      });
      const z = [0, 1, 2].map((I) => (k[0][I] + k[1][I] + k[2][I]) / 3);
      if (!o.some((I, T) => T !== u && h(T, z) && k.every((P) => h(T, P)))) {
        b.push(M.i[v], M.i[v + 1], M.i[v + 2]);
      }
    }
    for (let v = 0; v < y.length; v += 3) {
      const k = Et([
        (y[v] - e[0]) / r,
        ((y[v + 1] - e[1]) / r) * 1.3,
        (y[v + 2] - e[2]) / r,
      ]);
      const z = Et([
        M.n[v] * (1 - s) + k[0] * s,
        M.n[v + 1] * (1 - s) + k[1] * s,
        M.n[v + 2] * (1 - s) + k[2] * s,
      ]);
      M.n[v] = z[0];
      M.n[v + 1] = z[1];
      M.n[v + 2] = z[2];
    }
    const A = i.p.length / 3;
    i.p.push(...y);
    i.n.push(...M.n);
    for (const v of b) {
      i.i.push(v + A);
    }
  });
  return i;
}
function Xt(o, t, e, s, n, a = 0.16) {
  const i = At(n);
  const r = [o[0], o[1] + e * 0.5, o[2]];
  const c = i() * Math.PI;
  for (let d = 0; d < s; d++) {
    const u = c + ((d + 0.5) / s) * Math.PI * 2;
    const f = t * (0.6 + (i() - 0.5) * 0.08);
    r.push(
      o[0] + Math.cos(u) * f,
      o[1] + e * (0.3 + (i() - 0.5) * 0.06),
      o[2] + Math.sin(u) * f,
    );
  }
  for (let d = 0; d < s; d++) {
    const u = c + (d / s) * Math.PI * 2;
    const f = t * (d % 2 ? 1 - a : 1) * (0.94 + i() * 0.12);
    r.push(
      o[0] + Math.cos(u) * f,
      o[1] - e * (0.08 + i() * 0.06),
      o[2] + Math.sin(u) * f,
    );
  }
  const l = [];
  for (let d = 0; d < s; d++) {
    const u = 1 + d;
    const f = 1 + ((d + 1) % s);
    const m = 1 + s + d;
    const p = 1 + s + ((d + 1) % s);
    l.push(0, f, u, u, f, p, u, p, m);
  }
  const h = en({
    p: r,
    n: [],
    i: l,
  });
  for (let d = 0; d < s; d++) {
    const u = (1 + s + d) * 3;
    const f = Et([h.p[u] - o[0], t * -0.25, h.p[u + 2] - o[2]]);
    h.n[u] = f[0];
    h.n[u + 1] = f[1];
    h.n[u + 2] = f[2];
  }
  return h;
}
function we(o, t, e, s = 0, n = [0, 0, 0], a = 0) {
  const i = At(e);
  const r = {
    p: [],
    n: [],
    i: [],
  };
  const c = [];
  const l = a + i() * Math.PI * 2;
  o.forEach((h, d) => {
    c.push(r.p.length / 3);
    if (h.r <= 0.00001) {
      r.p.push(n[0], n[1] + h.y, n[2]);
      return;
    }
    for (let u = 0; u < t; u++) {
      const f = l + ((u + (d % 2) * 0.5) / t) * Math.PI * 2;
      const m = u % 2 === 1;
      const p = h.r * (m ? (h.wave ?? 1) : 1) * (1 + (i() - 0.5) * 2 * s);
      const w = h.y - (m ? 0 : (h.drop ?? 0)) + (i() - 0.5) * s * h.r * 0.6;
      r.p.push(n[0] + Math.cos(f) * p, n[1] + w, n[2] + Math.sin(f) * p);
    }
  });
  for (let h = 0; h < o.length - 1; h++) {
    const d = c[h];
    const u = c[h + 1];
    const f = o[h].r <= 0.00001;
    const m = o[h + 1].r <= 0.00001;
    if (!f || !m) {
      for (let p = 0; p < t; p++) {
        const w = (p + 1) % t;
        if (f) {
          r.i.push(d, u + p, u + w);
        } else if (m) {
          r.i.push(d + p, u, d + w);
        } else if (h % 2 === 0) {
          r.i.push(d + p, u + p, d + w);
          r.i.push(d + w, u + p, u + w);
        } else {
          r.i.push(d + p, u + p, u + w);
          r.i.push(d + p, u + w, d + w);
        }
      }
    }
  }
  en(r);
  return r;
}
function Ri(o, t, e, s) {
  const n = {
    p: [],
    n: [],
    i: [],
  };
  const a = o.length;
  const i = Et(t);
  const r = Et([s[0], s[1] + 0.35, s[2]]);
  for (let c = 0; c < a; c++) {
    const l = e(c / (a - 1));
    const h = o[c];
    n.p.push(h[0] - i[0] * l, h[1] - i[1] * l, h[2] - i[2] * l);
    n.p.push(h[0] + i[0] * l, h[1] + i[1] * l, h[2] + i[2] * l);
    n.n.push(...r, ...r);
  }
  for (let c = 0; c < a - 1; c++) {
    const l = c * 2;
    n.i.push(l, l + 2, l + 1, l + 1, l + 2, l + 3);
  }
  return n;
}
function sl(o, t, e, s) {
  const n = Et(t);
  const a = Et(Math.abs(n[1]) > 0.9 ? Te(n, [1, 0, 0]) : Te(n, [0, 1, 0]));
  const i = Te(n, a);
  const r = [
    a[0] * Math.cos(s) + i[0] * Math.sin(s),
    a[1] * Math.cos(s) + i[1] * Math.sin(s),
    a[2] * Math.cos(s) + i[2] * Math.sin(s),
  ];
  const c = Te(n, r);
  const l = (d, u) => [
    o[0] + r[0] * d + c[0] * u,
    o[1] + r[1] * d + c[1] * u,
    o[2] + r[2] * d + c[2] * u,
  ];
  return {
    p: [
      ...l(-e * 0.5, 0),
      ...l(0, e * 0.32),
      ...l(e * 0.6, 0),
      ...l(0, -e * 0.32),
    ],
    n: [...n, ...n, ...n, ...n],
    i: [0, 1, 2, 0, 2, 3],
  };
}
function st(o, t, e, s = false) {
  const n = {
    p: [],
    n: [],
    i: [],
  };
  const a = o.length;
  for (let i = 0; i < a; i++) {
    const r = o[Math.max(0, i - 1)];
    const c = o[Math.min(a - 1, i + 1)];
    const l = Et(Ls(c, r));
    const h = Et(Math.abs(l[1]) > 0.9 ? Te(l, [1, 0, 0]) : Te(l, [0, 1, 0]));
    const d = Te(h, l);
    for (let u = 0; u < e; u++) {
      const f = (u / e) * Math.PI * 2;
      const m = h[0] * Math.cos(f) + d[0] * Math.sin(f);
      const p = h[1] * Math.cos(f) + d[1] * Math.sin(f);
      const w = h[2] * Math.cos(f) + d[2] * Math.sin(f);
      const g = t[i];
      n.p.push(o[i][0] + m * g, o[i][1] + p * g, o[i][2] + w * g);
      n.n.push(m, p, w);
    }
  }
  for (let i = 0; i < a - 1; i++) {
    for (let r = 0; r < e; r++) {
      const c = i * e + r;
      const l = i * e + ((r + 1) % e);
      const h = c + e;
      const d = l + e;
      n.i.push(c, h, l, l, h, d);
    }
  }
  if (s) {
    const i = o[a - 1];
    const r = o[a - 2];
    const c = Et(Ls(i, r));
    const l = n.p.length / 3;
    n.p.push(
      i[0] + c[0] * t[a - 1] * 2 + t[a - 1] * 0.8,
      i[1] + c[1] * t[a - 1] * 2.5,
      i[2] + c[2] * t[a - 1],
    );
    n.n.push(c[0], c[1], c[2]);
    const h = (a - 1) * e;
    for (let d = 0; d < e; d++) {
      n.i.push(h + d, l, h + ((d + 1) % e));
    }
  }
  return n;
}
function Ye(o, t, e, s, n) {
  const a = Et(t);
  const i = [];
  for (let r = 0; r <= n; r++) {
    const c = r / n;
    i.push([
      o[0] + a[0] * e * c,
      o[1] + a[1] * e * c + s * e * c * c,
      o[2] + a[2] * e * c,
    ]);
  }
  return i;
}
function En(o, t, e, s = 0) {
  const n = {
    p: [],
    n: [],
    i: [],
  };
  const a = o.length;
  for (let i = 0; i < a; i++) {
    const r = i / (a - 1);
    const c = o[Math.max(0, i - 1)];
    const l = o[Math.min(a - 1, i + 1)];
    const h = Et(Ls(l, c));
    const d = Et(Te(h, [0, 1, 0]));
    const u = t(r) * (i % 2 === 1 ? 1 - s : 1);
    const f = o[i];
    const m = u * e;
    n.p.push(f[0] - d[0] * u, f[1] - m, f[2] - d[2] * u);
    n.p.push(f[0], f[1], f[2]);
    n.p.push(f[0] + d[0] * u, f[1] - m, f[2] + d[2] * u);
  }
  for (let i = 0; i < a - 1; i++) {
    const r = i * 3;
    const c = r + 3;
    n.i.push(
      r,
      r + 1,
      c,
      c,
      r + 1,
      c + 1,
      r + 1,
      r + 2,
      c + 1,
      c + 1,
      r + 2,
      c + 2,
    );
  }
  en(n);
  for (let i = 0; i < n.n.length; i += 3) {
    if (n.n[i + 1] < 0) {
      n.n[i] *= -1;
      n.n[i + 1] *= -1;
      n.n[i + 2] *= -1;
    }
  }
  return n;
}
function ni(o, t) {
  const e = {
    p: [],
    n: [],
    i: [],
  };
  const s = o.length;
  for (let n = 0; n < s; n++) {
    const a = n / (s - 1);
    const i = o[Math.max(0, n - 1)];
    const r = o[Math.min(s - 1, n + 1)];
    const c = Et(Te(Et(Ls(r, i)), [0, 1, 0]));
    const l = t(a);
    const h = o[n];
    e.p.push(h[0] - c[0] * l, h[1], h[2] - c[2] * l);
    e.p.push(h[0] + c[0] * l, h[1], h[2] + c[2] * l);
  }
  for (let n = 0; n < s - 1; n++) {
    const a = n * 2;
    e.i.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  en(e);
  for (let n = 0; n < e.n.length; n += 3) {
    if (e.n[n + 1] < 0) {
      e.n[n] *= -1;
      e.n[n + 1] *= -1;
      e.n[n + 2] *= -1;
    }
  }
  return e;
}
function nl(o, t, e, s) {
  const n = Math.cos(o);
  const a = Math.sin(o);
  const i = 0.004;
  const r = -a * i;
  const c = n * i;
  const l = [];
  for (const d of [1, -1]) {
    l.push(n * s * 0.6 + r * d, t, a * s * 0.6 + c * d);
    l.push(n * s * 0.8 + r * d, -0.01, a * s * 0.8 + c * d);
    l.push(n * e + r * d, -0.01, a * e + c * d);
    l.push(n * (s + e) * 0.45 + r * d, t * 0.35, a * (s + e) * 0.45 + c * d);
  }
  return en({
    p: l,
    n: [],
    i: [0, 1, 3, 1, 2, 3, 4, 7, 5, 5, 7, 6],
  });
}
function Qs(o, t) {
  const e = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ];
  const s = [];
  const n = [];
  for (const i of e) {
    s.push(o[0] + i[0] * t, o[1] + i[1] * t, o[2] + i[2] * t);
    n.push(...i);
  }
  return {
    p: s,
    n,
    i: [0, 2, 4, 4, 2, 1, 1, 2, 5, 5, 2, 0, 4, 3, 0, 1, 3, 4, 5, 3, 1, 0, 3, 5],
  };
}
const Oi = Array.from(
  {
    length: 14,
  },
  (o, t) => {
    const e = (t + 0.5) / 14;
    const s = Math.sqrt(e);
    const n = t * 2.39996;
    return [Math.cos(n) * s, Math.sqrt(1 - e), Math.sin(n) * s];
  },
);
function te(o) {
  return (t, e) => {
    const s = Et(Math.abs(e[1]) > 0.9 ? Te(e, [1, 0, 0]) : Te(e, [0, 1, 0]));
    const n = Te(e, s);
    let a = 0;
    for (const i of Oi) {
      const r = [
        s[0] * i[0] + e[0] * i[1] + n[0] * i[2],
        s[1] * i[0] + e[1] * i[1] + n[1] * i[2],
        s[2] * i[0] + e[2] * i[1] + n[2] * i[2],
      ];
      let c = r[1] < -0.2 ? 0.45 : 0;
      for (const l of o) {
        if (c >= 1) {
          break;
        }
        const h = l.squash ?? 1;
        const d = l.r * 0.85;
        const u = (t[0] - l.c[0]) / d;
        const f = (t[1] - l.c[1]) / (d * h);
        const m = (t[2] - l.c[2]) / d;
        const p = u * u + f * f + m * m - 1;
        if (p < 0) {
          continue;
        }
        const w = r[0] / d;
        const g = r[1] / (d * h);
        const y = r[2] / d;
        const M = w * w + g * g + y * y;
        const b = u * w + f * g + m * y;
        if (!(b > 0)) {
          if (b * b - M * p > 0) {
            c = 1;
          }
        }
      }
      a += 1 - Math.min(1, c);
    }
    return a / Oi.length;
  };
}
function jt(o, t, e, s = 1) {
  return (n, a) => {
    const i = ei((n[1] - o) / Math.max(0.001, t - o));
    const r = e(n, a);
    const c =
      (0.22 + r * 0.78) *
      (0.7 + i * 0.42) *
      (0.8 + Math.max(0, a[1]) * 0.28) *
      s;
    const l = i * r;
    return [
      c * (0.9 + l * 0.22),
      c * (0.98 + l * 0.06),
      c * (1.16 - l * 0.4),
      1,
    ];
  };
}
function yt(o, t) {
  return (e, s) => {
    const a = (0.62 + ei(e[1] / 0.25) * 0.38) * (t ? 0.45 + t(e, s) * 0.55 : 1);
    return [o[0] * a, o[1] * a, o[2] * a, 0];
  };
}
function He(o, t = 0) {
  return (e, s) => {
    const n = 0.75 + Math.max(0, s[1]) * 0.25;
    return [o[0] * n, o[1] * n, o[2] * n, t];
  };
}
class tt {
  constructor(t) {
    x(this, "P", []);
    x(this, "N", []);
    x(this, "C", []);
    x(this, "I", []);
    x(this, "rand");
    this.rand = At(t);
  }
  add(t, e, s = 0, n = 0, a = false) {
    if (!t.n.length) {
      en(t);
    }
    const i = this.P;
    const r = this.N;
    const c = this.C;
    const l = this.I;
    if (s <= 0) {
      const h = i.length / 3;
      for (let d = 0; d < t.p.length; d += 3) {
        const u = [t.p[d], t.p[d + 1], t.p[d + 2]];
        const f = [t.n[d], t.n[d + 1], t.n[d + 2]];
        i.push(...u);
        r.push(...f);
        c.push(...e(u, f));
      }
      for (const d of t.i) {
        l.push(d + h);
      }
      return this;
    }
    for (let h = 0; h < t.i.length; h += 3) {
      const d = [0, 1, 2].map((g) => {
        const y = t.i[h + g] * 3;
        return [t.p[y], t.p[y + 1], t.p[y + 2]];
      });
      const u = Et(Te(Ls(d[1], d[0]), Ls(d[2], d[0])));
      const f = 1 + (this.rand() - 0.5) * 2 * n;
      const m = (this.rand() - 0.5) * n;
      const p = i.length / 3;
      let w = null;
      if (a) {
        const g = [0, 1, 2].map((b) => (d[0][b] + d[1][b] + d[2][b]) / 3);
        const y = [0, 1, 2].map((b) => t.i[h + b] * 3);
        const M = Et([
          y.reduce((b, A) => b + t.n[A], 0),
          y.reduce((b, A) => b + t.n[A + 1], 0),
          y.reduce((b, A) => b + t.n[A + 2], 0),
        ]);
        w = e(g, M);
      }
      for (let g = 0; g < 3; g++) {
        const y = t.i[h + g] * 3;
        const M = Et([
          t.n[y] * (1 - s) + u[0] * s,
          t.n[y + 1] * (1 - s) + u[1] * s,
          t.n[y + 2] * (1 - s) + u[2] * s,
        ]);
        const b = w ?? e(d[g], [t.n[y], t.n[y + 1], t.n[y + 2]]);
        i.push(...d[g]);
        r.push(...M);
        c.push(b[0] * f * (1 + m), b[1] * f, b[2] * f * (1 - m), b[3]);
      }
      l.push(p, p + 1, p + 2);
    }
    return this;
  }
  build(t = 1) {
    const e = new Ms();
    const s = new Float32Array(this.P);
    for (let i = 0; i < s.length; i += 3) {
      s[i] *= t;
      s[i + 2] *= t;
    }
    const n = new Float32Array(this.N);
    for (let i = 0; i < n.length; i += 3) {
      const r = Et([n[i] / t, n[i + 1], n[i + 2] / t]);
      n[i] = r[0];
      n[i + 1] = r[1];
      n[i + 2] = r[2];
    }
    e.setAttribute("position", new ht(s, 3));
    e.setAttribute("normal", new ht(n, 3));
    e.setAttribute("color", new ht(new Float32Array(this.C), 4));
    const a = s.length / 3;
    e.setIndex(
      new ht(a < 65536 ? new Uint16Array(this.I) : new Uint32Array(this.I), 1),
    );
    e.computeBoundingSphere();
    return e;
  }
  reach() {
    let t = 0;
    for (let e = 0; e < this.P.length; e += 3) {
      t = Math.max(t, Math.hypot(this.P[e], this.P[e + 2]));
    }
    return t;
  }
  get triangles() {
    return this.I.length / 3;
  }
}
const Ie = 0.92;
const Pe = 0.07;
const Tt = {
  conifer: bt([0.36, 0.26, 0.19]),
  oak: bt([0.4, 0.3, 0.22]),
  olive: bt([0.46, 0.4, 0.33]),
  birch: bt([0.88, 0.86, 0.82]),
  birchMark: bt([0.14, 0.13, 0.12]),
  palm: bt([0.62, 0.5, 0.34]),
  palmDark: bt([0.5, 0.39, 0.26]),
  acacia: bt([0.38, 0.28, 0.2]),
  dead: bt([0.44, 0.33, 0.25]),
  twig: bt([0.5, 0.41, 0.33]),
};
const ol = bt([0.55, 0.45, 0.28]);
const tn = (o) => Math.min(1, Math.max(0, o));
function Ns(o, t, e = {}) {
  const s = Math.max(...t.map((r) => r.c[1] + r.r * (r.squash ?? 1)));
  const n = Math.min(...t.map((r) => r.c[1] - r.r * (r.squash ?? 1) * 0.7));
  const a = [
    t.reduce((r, c) => r + c.c[0], 0) / t.length,
    (s + n) / 2,
    t.reduce((r, c) => r + c.c[2], 0) / t.length,
  ];
  const i = lo(
    t,
    e.detail ?? 1,
    a,
    e.bend ?? 0.35,
    e.lumps ?? 0.12,
    e.jag ?? 0.1,
  );
  o.add(i, e.paint ?? jt(n, s, te(t), e.lift ?? 1), Ie, Pe);
  return {
    top: s,
    bottom: n,
  };
}
function ia(o, t, e, s, n, a) {
  for (const i of e) {
    const r = [
      i.c[0] * 0.9,
      i.c[1] - i.r * (i.squash ?? 1) * 0.22,
      i.c[2] * 0.9,
    ];
    const c = [
      (t[0] + r[0]) * 0.5,
      t[1] + (r[1] - t[1]) * 0.7,
      (t[2] + r[2]) * 0.5,
    ];
    o.add(st([t, c, r], [s, s * 0.75, s * 0.5], n), a, 0.6);
  }
}
const ra = (o, t, e, s) =>
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0, t, 0],
      ],
      [e, e * 0.6],
      3,
    ),
    s,
  );
const kn = (o, t, e) =>
  jt(o, t, (s, n) =>
    n[1] < -0.2
      ? 0.22
      : 0.32 + tn(Math.hypot(s[0], s[2]) / Math.max(0.001, e)) * 0.68,
  );
function ic(o, t, e, s = {}) {
  return [
    {
      y: o + (s.under ?? 0.05) * e,
      r: 0,
    },
    {
      y: o,
      r: t,
      wave: s.wave ?? 0.8,
      drop: (s.droop ?? 0.12) * e,
    },
    {
      y: o + e * 0.42,
      r: t * (s.shoulder ?? 0.55),
    },
    {
      y: o + e,
      r: 0,
    },
  ];
}
function al() {
  const o = new tt(2011);
  const t = new tt(2012);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0, 0.5, 0],
      ],
      [0.032, 0.018],
      5,
    ),
    yt(Tt.conifer),
    0.6,
  );
  const e = 6;
  for (let s = 0; s < e; s++) {
    const n = s / (e - 1);
    const a = 0.1 + n * 0.64;
    const i = (1 - n * 0.68) * 0.24;
    const r = 0.27 - n * 0.02;
    o.add(we(ic(a, i, r), 8, 2100 + s, 0.08), kn(0.08, 1, i), Ie, Pe);
  }
  t.add(
    we(
      [
        {
          y: 0.13,
          r: 0,
        },
        {
          y: 0.1,
          r: 0.24,
        },
        {
          y: 0.64,
          r: 0,
        },
      ],
      6,
      2101,
    ),
    kn(0.08, 1, 0.24),
  );
  t.add(
    we(
      [
        {
          y: 0.5,
          r: 0,
        },
        {
          y: 0.47,
          r: 0.16,
        },
        {
          y: 1,
          r: 0,
        },
      ],
      6,
      2102,
    ),
    kn(0.08, 1, 0.16),
  );
  return {
    b: o,
    far: t,
  };
}
function il() {
  const o = new tt(2021);
  const t = new tt(2022);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.004, 0.45, 0],
        [0, 0.9, 0],
      ],
      [0.036, 0.024, 0.01],
      5,
    ),
    yt(Tt.conifer),
    0.6,
  );
  const e = 7;
  for (let s = 0; s < e; s++) {
    const n = s / (e - 1);
    const a = 0.12 + n * 0.66;
    const i = (1 - n) ** 0.9 * 0.36 + 0.06;
    const r = 0.13 - n * 0.03;
    o.add(
      we(
        ic(a, i, r, {
          under: 0.25,
          shoulder: 0.42,
          droop: 0.3,
          wave: 0.86,
        }),
        8,
        2200 + s,
        0.07,
      ),
      kn(0.1, 1, i),
      Ie,
      Pe,
    );
  }
  o.add(
    we(
      [
        {
          y: 0.9,
          r: 0,
        },
        {
          y: 0.87,
          r: 0.05,
        },
        {
          y: 1.02,
          r: 0,
        },
      ],
      6,
      2299,
    ),
    kn(0.1, 1, 0.05),
    Ie,
    Pe,
  );
  for (const [s, n, a] of [
    [0.12, 0.42, 0.24],
    [0.4, 0.3, 0.24],
    [0.66, 0.18, 0.34],
  ]) {
    t.add(
      we(
        [
          {
            y: s + a * 0.2,
            r: 0,
          },
          {
            y: s,
            r: n,
          },
          {
            y: s + a,
            r: 0,
          },
        ],
        6,
        2290 + s * 10,
      ),
      kn(0.1, 1, n),
    );
  }
  return {
    b: o,
    far: t,
  };
}
function rl() {
  const o = new tt(2031);
  const t = new tt(2032);
  const e = [
    {
      c: [0, 0.76, 0],
      r: 0.21,
      squash: 0.88,
      seed: 31,
    },
    {
      c: [0.21, 0.6, 0.05],
      r: 0.18,
      squash: 0.85,
      seed: 32,
    },
    {
      c: [-0.17, 0.63, 0.13],
      r: 0.17,
      squash: 0.85,
      seed: 33,
    },
    {
      c: [0.02, 0.6, -0.21],
      r: 0.17,
      squash: 0.85,
      seed: 34,
    },
    {
      c: [-0.14, 0.5, -0.08],
      r: 0.13,
      squash: 0.85,
      seed: 35,
    },
  ];
  const s = te(e);
  const n = yt(Tt.oak, s);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.012, 0.2, 0],
        [0, 0.4, 0.01],
      ],
      [0.048, 0.036, 0.027],
      6,
    ),
    n,
    0.6,
  );
  ia(o, [0.005, 0.36, 0.005], e.slice(1, 5), 0.02, 4, n);
  Ns(o, e, {
    jag: 0.09,
  });
  t.add(Xt([0, 0.68, 0], 0.42, 0.56, 8, 31, 0.14), es(0.5, 0.98));
  return {
    b: o,
    far: t,
  };
}
const es = (o, t, e = 1) =>
  jt(o, t, (s, n) => 0.5 + Math.max(0, n[1]) * 0.38, e);
function cl() {
  const o = new tt(2041);
  const t = new tt(2042);
  const e = [
    {
      c: [0, 0.8, 0],
      r: 0.19,
      squash: 0.6,
      seed: 41,
    },
    {
      c: [0.27, 0.67, 0.05],
      r: 0.17,
      squash: 0.58,
      seed: 42,
    },
    {
      c: [-0.25, 0.71, -0.06],
      r: 0.17,
      squash: 0.58,
      seed: 43,
    },
    {
      c: [0.08, 0.57, 0.24],
      r: 0.15,
      squash: 0.58,
      seed: 44,
    },
    {
      c: [-0.1, 0.56, -0.22],
      r: 0.14,
      squash: 0.58,
      seed: 45,
    },
  ];
  const s = te(e);
  const n = yt(Tt.olive, s);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.04, 0.16, 0.01],
        [-0.01, 0.32, 0.02],
      ],
      [0.055, 0.044, 0.034],
      6,
    ),
    n,
    0.6,
  );
  ia(o, [-0.005, 0.3, 0.015], e, 0.022, 4, n);
  Ns(o, e, {
    jag: 0.08,
    lumps: 0.18,
    lift: 1.05,
  });
  t.add(Xt([0, 0.68, 0], 0.46, 0.4, 8, 41, 0.18), es(0.55, 0.95));
  return {
    b: o,
    far: t,
  };
}
function ll() {
  const o = new tt(2051);
  const t = new tt(2052);
  const e = At(2050);
  const s = [
    {
      c: [0, 0.74, 0],
      r: 0.22,
      squash: 0.9,
      seed: 51,
    },
    {
      c: [0.18, 0.58, 0.08],
      r: 0.16,
      squash: 0.9,
      seed: 52,
    },
    {
      c: [-0.16, 0.6, 0.1],
      r: 0.16,
      squash: 0.9,
      seed: 53,
    },
    {
      c: [0.02, 0.56, -0.18],
      r: 0.15,
      squash: 0.9,
      seed: 54,
    },
  ];
  const n = te(s);
  const a = yt(Tt.oak, n);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.01, 0.2, 0],
        [0, 0.42, 0],
      ],
      [0.04, 0.03, 0.022],
      6,
    ),
    a,
    0.6,
  );
  ia(o, [0, 0.38, 0], s.slice(1), 0.016, 4, a);
  const i = Math.max(...s.map((c) => c.c[1] + c.r * (c.squash ?? 1)));
  o.add(
    lo(s, 0, [0, 0.66, 0], 0.4, 0.1, 0.1),
    jt(0.4, i, (c, l) => n(c, l) * 0.55),
    Ie,
    Pe,
  );
  const r = jt(0.4, i + 0.05, n, 1.04);
  for (let c = 0; c < 84; c++) {
    const l = s[c % s.length];
    const h = e() * Math.PI * 2;
    const d = e() * 1.5 - 0.5;
    const u = Math.sqrt(Math.max(0, 1 - d * d));
    const f = [Math.cos(h) * u, d, Math.sin(h) * u];
    const m = ac(l, f, 0.1, 0.2);
    if (
      s.some(
        (w) =>
          w !== l &&
          Math.hypot(m[0] - w.c[0], m[1] - w.c[1], m[2] - w.c[2]) < w.r * 0.9,
      )
    ) {
      continue;
    }
    const p = [f[0], f[1] + 0.6, f[2]];
    o.add(sl(m, p, 0.15 + e() * 0.06, e() * Math.PI * 2), r, 1, Pe * 1.4);
  }
  t.add(Xt([0, 0.66, 0], 0.38, 0.58, 8, 51, 0.3), es(0.45, 0.98));
  return {
    b: o,
    far: t,
  };
}
function hl() {
  const o = new tt(2061);
  const t = new tt(2062);
  const e = [
    {
      c: [0, 0.74, 0],
      r: 0.25,
      squash: 1.02,
      seed: 61,
    },
    {
      c: [0.18, 0.43, 0.03],
      r: 0.1,
      squash: 0.95,
      seed: 62,
    },
    {
      c: [-0.15, 0.36, -0.05],
      r: 0.08,
      squash: 0.95,
      seed: 63,
    },
  ];
  const s = te(e);
  const n = yt(Tt.oak, s);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0, 0.28, 0],
        [0, 0.7, 0],
      ],
      [0.03, 0.024, 0.016],
      6,
    ),
    n,
    0.6,
  );
  o.add(
    st(
      [
        [0, 0.33, 0],
        [0.165, 0.425, 0.027],
      ],
      [0.012, 0.007],
      3,
    ),
    n,
  );
  o.add(
    st(
      [
        [0, 0.27, 0],
        [-0.137, 0.352, -0.046],
      ],
      [0.01, 0.006],
      3,
    ),
    n,
  );
  Ns(o, e, {
    jag: 0.07,
    bend: 0.25,
  });
  t.add(Xt([0, 0.72, 0], 0.32, 0.5, 7, 61, 0.08), es(0.5, 1));
  ra(t, 0.55, 0.03, yt(Tt.oak));
  return {
    b: o,
    far: t,
  };
}
function ul() {
  const o = new tt(2071);
  const t = new tt(2072);
  const e = [
    {
      c: [0.03, 0.7, 0],
      r: 0.17,
      squash: 1.75,
      seed: 71,
    },
    {
      c: [-0.12, 0.42, 0.02],
      r: 0.1,
      squash: 1,
      seed: 72,
    },
  ];
  const s = te(e);
  const n = yt(Tt.oak, s);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.005, 0.14, 0],
        [0.028, 0.46, 0],
        [0.03, 0.66, 0],
      ],
      [0.028, 0.022, 0.016, 0.01],
      5,
    ),
    n,
    0.6,
  );
  o.add(
    st(
      [
        [0.004, 0.13, 0],
        [-0.06, 0.26, 0.01],
        [-0.115, 0.4, 0.02],
      ],
      [0.017, 0.013, 0.009],
      4,
    ),
    n,
    0.6,
  );
  Ns(o, e, {
    jag: 0.08,
    bend: 0.3,
  });
  t.add(Xt([0.02, 0.66, 0], 0.21, 0.72, 7, 71, 0.06), es(0.45, 1));
  ra(t, 0.4, 0.028, yt(Tt.oak));
  return {
    b: o,
    far: t,
  };
}
function dl() {
  const o = new tt(2081);
  const t = new tt(2082);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0, 0.2, 0],
      ],
      [0.028, 0.02],
      5,
    ),
    yt(Tt.oak),
    0.6,
  );
  const e = (s, n) => 0.62 + Math.max(0, n[1]) * 0.3;
  o.add(
    we(
      [
        {
          y: 0.1,
          r: 0,
        },
        {
          y: 0.17,
          r: 0.085,
          wave: 0.85,
        },
        {
          y: 0.3,
          r: 0.125,
          wave: 0.82,
        },
        {
          y: 0.47,
          r: 0.14,
          wave: 0.86,
        },
        {
          y: 0.64,
          r: 0.125,
          wave: 0.82,
        },
        {
          y: 0.8,
          r: 0.095,
          wave: 0.85,
        },
        {
          y: 0.92,
          r: 0.05,
        },
        {
          y: 1,
          r: 0,
        },
      ],
      7,
      2080,
      0.16,
    ),
    jt(0.1, 1, e),
    Ie,
    Pe,
  );
  t.add(
    we(
      [
        {
          y: 0.1,
          r: 0,
        },
        {
          y: 0.3,
          r: 0.14,
        },
        {
          y: 0.62,
          r: 0.15,
        },
        {
          y: 1,
          r: 0,
        },
      ],
      5,
      2083,
    ),
    jt(0.1, 1, e),
  );
  return {
    b: o,
    far: t,
  };
}
function fl() {
  const o = new tt(2091);
  const t = new tt(2092);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0, 0.12, 0],
      ],
      [0.03, 0.024],
      5,
    ),
    yt(Tt.conifer),
    0.6,
  );
  const s = jt(
    0.06,
    1,
    (a, i) => 0.45 + Math.max(0, i[1]) * 0.35 + tn((a[1] - 0.2) / 0.8) * 0.2,
  );
  o.add(
    we(
      [
        {
          y: 0.06,
          r: 0,
        },
        {
          y: 0.12,
          r: 0.1,
        },
        {
          y: 0.23,
          r: 0.145,
          wave: 0.72,
        },
        {
          y: 0.37,
          r: 0.15,
          wave: 0.78,
        },
        {
          y: 0.52,
          r: 0.13,
          wave: 0.74,
        },
        {
          y: 0.67,
          r: 0.1,
          wave: 0.8,
        },
        {
          y: 0.81,
          r: 0.065,
          wave: 0.82,
        },
        {
          y: 0.93,
          r: 0.03,
        },
        {
          y: 1,
          r: 0,
        },
      ],
      8,
      2090,
      0.14,
    ),
    s,
    Ie,
    Pe,
  );
  const n = At(2093);
  for (let a = 0; a < 3; a++) {
    const i = a * 2.2 + n();
    const r = 0.11;
    const c = 0.16 + a * 0.11;
    o.add(
      we(
        [
          {
            y: 0,
            r: 0,
          },
          {
            y: 0.04,
            r: 0.06,
          },
          {
            y: 0.14,
            r: 0.05,
          },
          {
            y: 0.3,
            r: 0,
          },
        ],
        5,
        2094 + a,
        0.12,
        [Math.cos(i) * r, c, Math.sin(i) * r],
      ),
      s,
      Ie,
      Pe,
    );
  }
  t.add(
    we(
      [
        {
          y: 0.06,
          r: 0,
        },
        {
          y: 0.3,
          r: 0.145,
        },
        {
          y: 0.6,
          r: 0.11,
        },
        {
          y: 1,
          r: 0,
        },
      ],
      5,
      2095,
    ),
    s,
  );
  return {
    b: o,
    far: t,
  };
}
const ml = (o, t) => {
  if (o[1] < 0.06) {
    return He(Tt.birchMark)(o, t);
  }
  const e = Math.atan2(o[2], o[0]);
  const s = Math.sin(o[1] * 97.3 + Math.floor(e * 1.6) * 3.1) * 43758.5453;
  const a = s - Math.floor(s) < 0.24 ? Tt.birchMark : Tt.birch;
  const i = 0.8 + Math.max(0, t[0] * 0.5 + 0.5) * 0.2;
  return [a[0] * i, a[1] * i, a[2] * i, 0];
};
function pl() {
  const o = new tt(2101);
  const t = new tt(2102);
  const e = Array.from(
    {
      length: 11,
    },
    (a, i) => {
      const r = i / 10;
      return [
        Math.sin(r * 5.1) * 0.012,
        r * 0.92 - 0.02,
        Math.cos(r * 3.7) * 0.008,
      ];
    },
  );
  const s = e.map((a, i) => 0.03 - i * 0.0018);
  o.add(st(e, s, 5), ml, 0.7, 0, true);
  const n = [
    {
      c: [0.02, 0.84, 0],
      r: 0.135,
      squash: 1.05,
      seed: 101,
    },
    {
      c: [0.16, 0.65, 0.04],
      r: 0.11,
      squash: 1,
      seed: 102,
    },
    {
      c: [-0.15, 0.55, -0.03],
      r: 0.1,
      squash: 1,
      seed: 103,
    },
    {
      c: [0.12, 0.4, -0.08],
      r: 0.08,
      squash: 1,
      seed: 104,
    },
  ];
  for (const a of n.slice(1)) {
    const i = a.c[1] - a.r * 0.2;
    o.add(
      st(
        [
          [0, i - 0.07, 0],
          [a.c[0] * 0.88, i, a.c[2] * 0.88],
        ],
        [0.008, 0.004],
        3,
      ),
      He(Tt.birch),
    );
  }
  Ns(o, n, {
    jag: 0.08,
    bend: 0.2,
    lift: 1.04,
  });
  t.add(
    st(
      [
        [0, -0.02, 0],
        [0, 0.8, 0],
      ],
      [0.03, 0.014],
      3,
    ),
    He(Tt.birch),
  );
  t.add(Xt([0.01, 0.66, 0], 0.27, 0.62, 7, 101, 0.12), es(0.45, 1, 1.04));
  return {
    b: o,
    far: t,
  };
}
function gl() {
  const o = new tt(2111);
  const t = new tt(2112);
  const e = At(2110);
  const s = [
    {
      c: [0, 0.82, 0],
      r: 0.21,
      squash: 0.62,
      seed: 111,
    },
    {
      c: [0.2, 0.74, 0.06],
      r: 0.17,
      squash: 0.6,
      seed: 112,
    },
    {
      c: [-0.16, 0.75, 0.13],
      r: 0.16,
      squash: 0.6,
      seed: 113,
    },
    {
      c: [-0.03, 0.73, -0.2],
      r: 0.16,
      squash: 0.6,
      seed: 114,
    },
  ];
  const n = te(s);
  const a = yt(Tt.oak, n);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.02, 0.24, 0],
        [0, 0.5, 0.01],
      ],
      [0.055, 0.042, 0.032],
      6,
    ),
    a,
    0.6,
  );
  ia(o, [0, 0.46, 0.005], s.slice(1), 0.022, 4, a);
  Ns(o, s, {
    detail: 1,
    jag: 0.08,
    bend: 0.3,
    lift: 1.02,
  });
  const i = jt(0.15, 0.85, (c) => 0.5 + tn((c[1] - 0.15) / 0.6) * 0.4, 1.06);
  const r = 30;
  for (let c = 0; c < r; c++) {
    const l = (c / r) * Math.PI * 2 + (e() - 0.5) * 0.25;
    const h = c % 3 === 2;
    const d = (h ? 0.2 : 0.3) + e() * 0.06;
    const u = 0.76 - e() * 0.06 - (h ? 0.04 : 0);
    const f = (h ? 0.42 : 0.5) + e() * 0.14;
    const m = Math.cos(l);
    const p = Math.sin(l);
    const w = el(s, [m * d, u, p * d], 0.12, 0.7);
    const g = [0, 1, 2, 3].map((y) => {
      const M = y / 3;
      const b = Math.sin(M * Math.PI * 0.7) * 0.05;
      return [w[0] + m * b, w[1] - (f - (u - w[1])) * M, w[2] + p * b];
    });
    o.add(
      Ri(g, [-p, 0, m], (y) => (1 - y * 0.55) * 0.034, [m, 0, p]),
      i,
      1,
      Pe,
    );
  }
  t.add(Xt([0, 0.6, 0], 0.39, 0.85, 8, 111, 0.1), es(0.3, 1, 1.04));
  for (let c = 0; c < 5; c++) {
    const l = c * 1.256 + 0.3;
    const h = Math.cos(l);
    const d = Math.sin(l);
    t.add(
      Ri(
        [
          [h * 0.33, 0.56, d * 0.33],
          [h * 0.35, 0.24, d * 0.35],
        ],
        [-d, 0, h],
        () => 0.1,
        [h, 0, d],
      ),
      es(0.2, 0.9, 1.04),
    );
  }
  return {
    b: o,
    far: t,
  };
}
function wl(o, t, e, s, n) {
  const a = At(s);
  const i = a() * 6;
  for (let r = 0; r < e; r++) {
    const c = i + r * 2.39996 + (a() - 0.5) * 0.3;
    const h = 1.5 - ((r + a() * 0.5) / e) * 1.9;
    const d = (0.88 + a() * 0.24) * 0.36;
    const u = Ye(t, [Math.cos(c), h, Math.sin(c)], d, -0.45, 4);
    o.add(
      En(
        u,
        (f) => Math.sin(Math.PI * Math.min(1, f * 0.9 + 0.1)) * 0.052 + 0.002,
        0.45,
        0.5,
      ),
      n,
      Ie,
      Pe,
    );
  }
}
function yl() {
  const o = new tt(2121);
  const t = new tt(2122);
  const e = 11;
  const s = Array.from(
    {
      length: e,
    },
    (l, h) => [0, (h / (e - 1)) * 0.74 - 0.02, 0],
  );
  const n = s.map((l, h) => (h % 2 ? 0.032 : 0.038) - h * 0.0006);
  o.add(
    st(s, n, 6),
    (l) => {
      const d =
        Math.floor((l[1] + 0.02) / (0.74 / (e - 1)) + 0.5) % 2
          ? Tt.palmDark
          : Tt.palm;
      const u = 0.78 + tn(l[1] / 0.15) * 0.22;
      return [d[0] * u, d[1] * u, d[2] * u, 0];
    },
    0.75,
    0.04,
    true,
  );
  const a = [0, 0.73, 0];
  const i = jt(0.5, 1.02, (l) => 0.55 + tn((l[1] - 0.6) / 0.35) * 0.45, 1.02);
  o.add(Qs([0, a[1] + 0.01, 0], 0.04), i, Ie);
  wl(o, a, 16, 2123, i);
  const r = At(2124);
  for (let l = 0; l < 3; l++) {
    const h = l * 2.1 + r();
    const d = Ye(
      [0, a[1] - 0.03, 0],
      [Math.cos(h) * 0.35, -1, Math.sin(h) * 0.35],
      0.2,
      0.2,
      2,
    );
    o.add(
      En(d, (u) => Math.sin(Math.PI * Math.min(1, u + 0.1)) * 0.03, 0.5),
      He(ol),
      Ie,
    );
  }
  t.add(st([s[0], s[5], s[e - 1]], [0.038, 0.034, 0.03], 3), He(Tt.palm));
  const c = At(2125);
  for (let l = 0; l < 6; l++) {
    const h = l * 1.047 + c() * 0.4;
    t.add(
      ni(
        Ye(a, [Math.cos(h), l % 2 ? 0.2 : 0.9, Math.sin(h)], 0.38, -0.45, 2),
        (d) => Math.sin(Math.PI * Math.min(1, d * 0.9 + 0.1)) * 0.06 + 0.002,
      ),
      es(0.5, 1.02, 1.02),
    );
  }
  return {
    b: o,
    far: t,
  };
}
const Ml = (o, t, e, s) =>
  we(
    [
      {
        y: 0.012,
        r: 0,
      },
      {
        y: 0,
        r: t,
        wave: 0.86,
        drop: e * 0.15,
      },
      {
        y: e * 0.6,
        r: t * 0.6,
      },
      {
        y: e,
        r: 0,
      },
    ],
    8,
    s,
    0.08,
    o,
  );
function bl() {
  const o = new tt(2131);
  const t = new tt(2132);
  const e = yt(Tt.acacia);
  const s = [
    [[0.08, 0.9, 0.02], 0.33],
    [[-0.3, 0.8, 0.1], 0.24],
    [[0.36, 0.74, 0.14], 0.2],
    [[-0.06, 0.7, -0.3], 0.21],
    [[0.28, 0.64, -0.24], 0.15],
    [[-0.3, 0.66, -0.16], 0.13],
  ];
  const n = [0.03, 0.34, 0.01];
  o.add(
    st([[0, -0.02, 0], [0.025, 0.18, 0], n], [0.04, 0.032, 0.026], 5),
    e,
    0.6,
  );
  for (const [r, c] of s) {
    const l = [r[0] * 0.88, r[1] + c * 0.38 * 0.4, r[2] * 0.88];
    const h = [
      n[0] + (l[0] - n[0]) * 0.45,
      n[1] + (l[1] - n[1]) * 0.6,
      n[2] + (l[2] - n[2]) * 0.45,
    ];
    o.add(st([n, h, l], [0.018, 0.012, 0.007], 4), e, 0.6);
  }
  const a = (r, c) => (c[1] < -0.2 ? 0.28 : 0.72 + c[1] * 0.28);
  const i = jt(0.55, 1, a, 1.02);
  s.forEach(([r, c], l) => o.add(Ml(r, c, c * 0.38, 2133 + l), i, Ie, Pe));
  for (const [r, c] of s.slice(0, 2)) {
    t.add(
      we(
        [
          {
            y: 0.01,
            r: 0,
          },
          {
            y: 0,
            r: c,
          },
          {
            y: c * 0.38,
            r: 0,
          },
        ],
        6,
        2139,
        0,
        r,
      ),
      jt(0.55, 1, a, 1.02),
    );
  }
  ra(t, 0.7, 0.03, e);
  return {
    b: o,
    far: t,
  };
}
function xl() {
  const o = new tt(2141);
  const t = new tt(2142);
  const e = yt(Tt.dead);
  const s = At(2140);
  const n = [
    [0, -0.02, 0],
    [0.02, 0.18, 0],
    [-0.01, 0.38, 0.01],
    [0.01, 0.56, 0],
  ];
  o.add(st(n, [0.06, 0.042, 0.03, 0.02], 5, true), e, 0.6);
  for (let r = 0; r < 4; r++) {
    const c = r * 1.57 + s() * 0.6;
    o.add(
      st(
        [
          [Math.cos(c) * 0.02, 0.07, Math.sin(c) * 0.02],
          [Math.cos(c) * 0.1, -0.015, Math.sin(c) * 0.1],
        ],
        [0.024, 0.008],
        3,
      ),
      e,
      0.6,
    );
  }
  const a = (r, c, l, h, d) => {
    const u = 0.7 + s() * 0.6;
    const f = [Math.cos(c), u, Math.sin(c)];
    const m = Math.hypot(...f);
    const p = [
      r[0] + (f[0] / m) * l * 0.5 + (s() - 0.5) * 0.03,
      r[1] + (f[1] / m) * l * 0.45,
      r[2] + (f[2] / m) * l * 0.5 + (s() - 0.5) * 0.03,
    ];
    const w = [
      r[0] + (f[0] / m) * l,
      r[1] + (f[1] / m) * l * 1.05,
      r[2] + (f[2] / m) * l,
    ];
    o.add(st([r, p, w], [h, h * 0.65, h * 0.3], d ? 3 : 4), e, 0.6);
    return {
      mid: p,
      end: w,
    };
  };
  const i = [];
  for (let r = 0; r < 5; r++) {
    const c = 0.32 + r * 0.05;
    const l = r * 2.3 + s() * 0.5;
    const { mid: h, end: d } = a([0, c, 0], l, 0.26 + s() * 0.1, 0.018, 0);
    i.push(d);
    a(h, l + 0.9, 0.12 + s() * 0.05, 0.008, 1);
    a(d, l - 0.6, 0.1, 0.005, 1);
  }
  a(n[3], 0.4, 0.2, 0.012, 1);
  a(n[3], 3.4, 0.16, 0.01, 1);
  t.add(st([n[0], n[2], n[3]], [0.05, 0.03, 0.02], 3), e);
  for (const r of i.slice(0, 4)) {
    t.add(st([[0, 0.38, 0], r], [0.014, 0.006], 3), e);
  }
  return {
    b: o,
    far: t,
  };
}
function kl() {
  const o = new tt(2151);
  const t = new tt(2152);
  const e = yt(Tt.dead);
  const s = At(2150);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.01, 0.12, 0],
        [0.03, 0.22, 0.01],
      ],
      [0.12, 0.095, 0.07],
      6,
      true,
    ),
    e,
    0.6,
  );
  for (let n = 0; n < 5; n++) {
    const a = n * 1.26 + s() * 0.5;
    const i = 0.28 + s() * 0.12;
    o.add(
      st(
        [
          [Math.cos(a) * 0.05, 0.08, Math.sin(a) * 0.05],
          [Math.cos(a) * i * 0.55, 0.03, Math.sin(a) * i * 0.55],
          [Math.cos(a + 0.2) * i, -0.01, Math.sin(a + 0.2) * i],
        ],
        [0.06, 0.03, 0.01],
        4,
      ),
      e,
      0.6,
    );
  }
  for (let n = 0; n < 3; n++) {
    const a = n * 2.1 + 0.4 + s() * 0.4;
    const i = 0.42 + s() * 0.12;
    const r = [0.02, 0.2, 0];
    const c = [Math.cos(a) * i * 0.5, 0.44, Math.sin(a) * i * 0.5];
    const l = [
      Math.cos(a + 0.25) * i,
      0.7 + s() * 0.25,
      Math.sin(a + 0.25) * i,
    ];
    o.add(st([r, c, l], [0.05, 0.03, 0.01], 4), e, 0.6);
    for (const [h, d] of [
      [c, 0.9],
      [l, -0.7],
    ]) {
      o.add(
        st(
          [
            h,
            [
              h[0] + Math.cos(a + d) * 0.14,
              h[1] + 0.12,
              h[2] + Math.sin(a + d) * 0.14,
            ],
          ],
          [0.01, 0.003],
          3,
        ),
        e,
      );
    }
    if (n < 2) {
      t.add(st([r, l], [0.03, 0.008], 3), e);
    }
  }
  t.add(
    st(
      [
        [0, -0.02, 0],
        [0.02, 0.22, 0],
      ],
      [0.08, 0.05],
      3,
    ),
    e,
  );
  for (let n = 0; n < 2; n++) {
    const a = n * 2.5 + 1;
    t.add(
      st(
        [
          [0, 0.06, 0],
          [Math.cos(a) * 0.32, -0.01, Math.sin(a) * 0.32],
        ],
        [0.035, 0.01],
        3,
      ),
      e,
    );
  }
  return {
    b: o,
    far: t,
  };
}
function vl() {
  const o = new tt(2161);
  const t = new tt(2162);
  const e = [
    {
      c: [0, 0.76, 0],
      r: 0.2,
      squash: 1.1,
      seed: 161,
    },
    {
      c: [0.16, 0.5, 0.03],
      r: 0.1,
      squash: 1,
      seed: 162,
    },
    {
      c: [-0.14, 0.42, -0.04],
      r: 0.085,
      squash: 1,
      seed: 163,
    },
  ];
  const s = te(e);
  const n = yt(Tt.oak, s);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.005, 0.3, 0],
        [0, 0.62, 0],
      ],
      [0.026, 0.018, 0.011],
      5,
    ),
    n,
    0.6,
  );
  for (const a of e.slice(1)) {
    o.add(
      st(
        [
          [0, a.c[1] - 0.12, 0],
          [a.c[0] * 0.75, a.c[1] - 0.04, a.c[2] * 0.75],
        ],
        [0.009, 0.005],
        3,
      ),
      n,
    );
  }
  Ns(o, e, {
    jag: 0.08,
    bend: 0.25,
    lift: 1.03,
  });
  t.add(Xt([0, 0.7, 0], 0.28, 0.6, 6, 161, 0.1), es(0.45, 1, 1.03));
  ra(t, 0.5, 0.022, yt(Tt.oak));
  return {
    b: o,
    far: t,
  };
}
function Al() {
  const o = new tt(2171);
  const t = new tt(2172);
  Ns(
    o,
    [
      {
        c: [0, 0.37, 0],
        r: 0.48,
        squash: 0.92,
        seed: 171,
      },
      {
        c: [0.34, 0.22, 0.12],
        r: 0.3,
        squash: 0.9,
        seed: 172,
      },
      {
        c: [-0.3, 0.2, -0.14],
        r: 0.26,
        squash: 0.9,
        seed: 173,
      },
    ],
    {
      jag: 0.09,
      bend: 0.35,
    },
  );
  t.add(Xt([0, 0.28, 0], 0.62, 1.1, 7, 171, 0.12), es(0.1, 0.85));
  return {
    b: o,
    far: t,
  };
}
function Sl() {
  const o = new tt(2181);
  const t = new tt(2182);
  const e = At(2180);
  const s = jt(
    0,
    0.9,
    (a) => 0.55 + tn(Math.hypot(a[0], a[2]) / 0.4 + a[1] * 0.5) * 0.45,
    1.02,
  );
  const n = 14;
  for (let a = 0; a < n; a++) {
    const i = a * 2.39996 + e() * 0.2;
    const r = 1 - a / n;
    const c = 0.35 + r * 2.4;
    const l = 0.5 + r * 0.48;
    const h = Ye(
      [0, 0.02, 0],
      [Math.cos(i), c, Math.sin(i)],
      l,
      -0.18 - (1 - r) * 0.2,
      3,
    );
    o.add(
      En(
        h,
        (d) => (1 - d) ** 0.8 * 0.095 * Math.min(1, d * 5 + 0.4) + 0.002,
        -0.55,
      ),
      s,
      Ie,
      Pe,
    );
  }
  for (let a = 0; a < 7; a++) {
    const i = a * 0.9 + e() * 0.3;
    const r = a % 2 === 0;
    t.add(
      ni(
        Ye(
          [0, 0.02, 0],
          [Math.cos(i), r ? 3 : 0.5, Math.sin(i)],
          r ? 0.75 : 0.5,
          r ? -0.05 : -0.2,
          1,
        ),
        (c) => (1 - c) * 0.09 + 0.002,
      ),
      s,
    );
  }
  return {
    b: o,
    far: t,
  };
}
function zl() {
  const o = new tt(2191);
  const t = new tt(2192);
  const e = At(2190);
  const s = yt(Tt.twig);
  for (let n = 0; n < 7; n++) {
    const a = n * 2.39996 + e() * 0.4;
    const i = 0.25 + e() * 0.2;
    const r = 0.8 + e() * 0.22;
    const c = Math.cos(a);
    const l = Math.sin(a);
    const h = [c * i * 0.4, r * 0.5, l * i * 0.4];
    const d = [c * i, r, l * i];
    o.add(
      st([[c * 0.01, -0.01, l * 0.01], h, d], [0.022, 0.012, 0.004], 3),
      s,
      0.6,
    );
    for (const u of [0.8, -0.9]) {
      const f =
        u > 0
          ? h
          : [
              h[0] + (d[0] - h[0]) * 0.44,
              h[1] + (d[1] - h[1]) * 0.44,
              h[2] + (d[2] - h[2]) * 0.44,
            ];
      o.add(
        st(
          [
            f,
            [
              f[0] + Math.cos(a + u) * 0.18,
              f[1] + 0.2,
              f[2] + Math.sin(a + u) * 0.18,
            ],
          ],
          [0.007, 0.002],
          3,
        ),
        s,
      );
    }
    if (n < 4) {
      t.add(st([[0, -0.01, 0], d], [0.02, 0.004], 3), s);
    }
  }
  return {
    b: o,
    far: t,
  };
}
function Tl() {
  const o = new tt(2201);
  const t = new tt(2202);
  const s = jt(0, 1, (a, i) => 0.5 + tn(a[1]) * 0.3 + Math.max(0, i[1]) * 0.2);
  [
    [0, 0, 1, 0.1],
    [0.13, 0.05, 0.74, 0.08],
    [-0.12, 0.07, 0.66, 0.078],
    [0.04, -0.14, 0.55, 0.072],
    [-0.08, -0.1, 0.42, 0.064],
    [0.17, -0.09, 0.34, 0.058],
  ].forEach(([a, i, r, c], l) => {
    o.add(
      we(
        [
          {
            y: -0.02,
            r: c,
            wave: 0.8,
          },
          {
            y: r * 0.72,
            r: c,
            wave: 0.8,
          },
          {
            y: r * 0.92,
            r: c * 0.72,
            wave: 0.85,
          },
          {
            y: r,
            r: 0,
          },
        ],
        6,
        2203 + l,
        0.05,
        [a, 0, i],
      ),
      s,
      Ie,
      Pe,
    );
    if (l < 3) {
      t.add(
        we(
          [
            {
              y: -0.02,
              r: c,
            },
            {
              y: r * 0.8,
              r: c,
            },
            {
              y: r,
              r: 0,
            },
          ],
          4,
          2210 + l,
          0,
          [a, 0, i],
        ),
        s,
      );
    }
  });
  return {
    b: o,
    far: t,
  };
}
const Il = {
  spruce: al,
  fir: il,
  oak: rl,
  olive: cl,
  maple: ll,
  lollipop: hl,
  oval: ul,
  poplar: dl,
  cypress: fl,
  birch: pl,
  willow: gl,
  datePalm: yl,
  acacia: bl,
  deadTree: xl,
  deadfall: kl,
  sapling: vl,
  shrub: Al,
  agave: Sl,
  twigs: zl,
  cactus: Tl,
};
const $t = [
  "canopy",
  "layered",
  "columnar",
  "emergent",
  "palm",
  "oilPalm",
  "banana",
  "treeFern",
  "bamboo",
  "bush",
  "fruit",
  "mango",
  "golden",
  "snag",
  "spruce",
  "fir",
  "oak",
  "olive",
  "maple",
  "lollipop",
  "oval",
  "poplar",
  "cypress",
  "birch",
  "willow",
  "datePalm",
  "acacia",
  "deadTree",
  "deadfall",
  "sapling",
  "shrub",
  "agave",
  "twigs",
  "cactus",
];
const ao = {
  canopy: {
    blades: false,
    bend: 1,
    flutter: 0.5,
  },
  layered: {
    blades: false,
    bend: 0.8,
    flutter: 0.6,
  },
  columnar: {
    blades: false,
    bend: 1,
    flutter: 0.4,
  },
  emergent: {
    blades: false,
    bend: 0.6,
    flutter: 0.4,
  },
  palm: {
    blades: true,
    bend: 1.6,
    flutter: 1.6,
  },
  oilPalm: {
    blades: true,
    bend: 0.8,
    flutter: 1.4,
  },
  banana: {
    blades: true,
    bend: 0.8,
    flutter: 1.8,
  },
  treeFern: {
    blades: true,
    bend: 0.9,
    flutter: 1.2,
  },
  bamboo: {
    blades: false,
    bend: 2,
    flutter: 1.2,
  },
  bush: {
    blades: false,
    bend: 0.3,
    flutter: 0.5,
    small: true,
  },
  fruit: {
    blades: false,
    bend: 0.6,
    flutter: 0.5,
  },
  mango: {
    blades: false,
    bend: 0.6,
    flutter: 0.4,
  },
  golden: {
    blades: false,
    bend: 1,
    flutter: 0.6,
  },
  snag: {
    blades: false,
    bend: 0.2,
    flutter: 0,
  },
  spruce: {
    blades: false,
    bend: 0.45,
    flutter: 0.15,
  },
  fir: {
    blades: false,
    bend: 0.45,
    flutter: 0.2,
  },
  oak: {
    blades: false,
    bend: 0.7,
    flutter: 0.5,
  },
  olive: {
    blades: false,
    bend: 0.55,
    flutter: 0.5,
  },
  maple: {
    blades: true,
    bend: 0.85,
    flutter: 0.8,
  },
  lollipop: {
    blades: false,
    bend: 0.8,
    flutter: 0.45,
  },
  oval: {
    blades: false,
    bend: 0.9,
    flutter: 0.5,
  },
  poplar: {
    blades: false,
    bend: 1.3,
    flutter: 0.8,
  },
  cypress: {
    blades: false,
    bend: 0.6,
    flutter: 0.2,
  },
  birch: {
    blades: false,
    bend: 1.25,
    flutter: 0.9,
  },
  willow: {
    blades: true,
    bend: 0.8,
    flutter: 0.7,
    swing: 1,
  },
  datePalm: {
    blades: true,
    bend: 0.6,
    flutter: 1.2,
  },
  acacia: {
    blades: false,
    bend: 0.45,
    flutter: 0.35,
  },
  deadTree: {
    blades: false,
    bend: 0.12,
    flutter: 0,
  },
  deadfall: {
    blades: false,
    bend: 0,
    flutter: 0,
    small: true,
  },
  sapling: {
    blades: false,
    bend: 1.1,
    flutter: 0.7,
    small: true,
  },
  shrub: {
    blades: false,
    bend: 0.25,
    flutter: 0.5,
    small: true,
  },
  agave: {
    blades: true,
    bend: 0.04,
    flutter: 0.1,
    small: true,
  },
  twigs: {
    blades: false,
    bend: 0.3,
    flutter: 0,
    small: true,
  },
  cactus: {
    blades: false,
    bend: 0.03,
    flutter: 0,
    small: true,
  },
};
const Yt = {
  canopy: bt([0.42, 0.37, 0.31]),
  pale: bt([0.62, 0.58, 0.52]),
  palm: bt([0.55, 0.47, 0.37]),
  oilPalm: bt([0.32, 0.25, 0.16]),
  stem: bt([0.44, 0.5, 0.26]),
  fern: bt([0.2, 0.15, 0.11]),
  culm: bt([0.5, 0.56, 0.27]),
  fruit: bt([0.38, 0.3, 0.22]),
  snag: bt([0.6, 0.58, 0.54]),
};
const Pl = bt([0.96, 0.56, 0.12]);
const Fl = bt([0.5, 0.47, 0.2]);
const El = bt([0.46, 0.38, 0.2]);
const jl = bt([0.82, 0.7, 0.48]);
const Hl = [
  bt([0.96, 0.76, 0.16]),
  bt([0.98, 0.86, 0.3]),
  bt([0.9, 0.62, 0.1]),
];
const Xe = (o, t, e = 1) =>
  jt(o, t, (s, n) => 0.5 + Math.max(0, n[1]) * 0.38, e);
function jn(o, t, e, s, n, a = 0.85) {
  const i = s() * Math.PI * 2;
  return Array.from(
    {
      length: o,
    },
    (r, c) => {
      const l = i + (c / o) * Math.PI * 2 + (s() - 0.5) * 0.5;
      const h = t * (0.85 + s() * 0.3);
      return {
        c: [Math.cos(l) * h, e + (s() - 0.5) * 0.06, Math.sin(l) * h],
        r: n(),
        squash: a,
        seed: Math.floor(s() * 1000000000),
      };
    },
  );
}
function ho(o, t, e, s, n, a) {
  for (const i of e) {
    const r = [
      i.c[0] * 0.9,
      i.c[1] - i.r * (i.squash ?? 1) * 0.22,
      i.c[2] * 0.9,
    ];
    const c = [
      (t[0] + r[0]) * 0.5,
      t[1] + (r[1] - t[1]) * 0.7,
      (t[2] + r[2]) * 0.5,
    ];
    o.add(st([t, c, r], [s, s * 0.75, s * 0.5], n), a);
  }
}
function Cs(o, t, e, s, n, a = 0.45) {
  const i = Math.max(...t.map((h) => h.c[1] + h.r * (h.squash ?? 1)));
  const r = Math.min(...t.map((h) => h.c[1] - h.r * (h.squash ?? 1) * 0.7));
  const c = [
    t.reduce((h, d) => h + d.c[0], 0) / t.length,
    (i + r) / 2,
    t.reduce((h, d) => h + d.c[2], 0) / t.length,
  ];
  const l = lo(t, e, c, a);
  o.add(l, n ?? jt(r, i, te(t)), s, s ? 0.055 : 0);
  return {
    top: i,
    bottom: r,
  };
}
const oi =
  (o, t = 0.8) =>
  (e) =>
    o * Math.sin(Math.PI * Math.min(1, e)) ** t + 0.002;
const ca = (o, t) => ni(o, oi(t, 0.7));
function Rl() {
  const o = new tt(11);
  const t = new tt(12);
  const e = At(101);
  const s = [
    {
      c: [0.01, 0.8, -0.01],
      r: 0.17,
      squash: 0.85,
      seed: 3,
    },
    ...jn(5, 0.2, 0.68, e, () => 0.14 + e() * 0.03),
  ];
  const n = te(s);
  const a = yt(Yt.canopy, n);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.012, 0.3, 0],
        [0, 0.55, 0.01],
      ],
      [0.032, 0.022, 0.016],
      6,
    ),
    a,
  );
  ho(o, [0.005, 0.47, 0.005], s.slice(1, 4), 0.012, 4, a);
  Cs(o, s, 1, 0.22);
  t.add(Xt([0, 0.73, 0], 0.38, 0.5, 8, 5, 0.18), Xe(0.62, 0.98));
  return {
    b: o,
    far: t,
  };
}
function Ol() {
  const o = new tt(21);
  const t = new tt(22);
  const e = At(202);
  const s = [
    ...jn(3, 0.19, 0.44, e, () => 0.21 + e() * 0.02, 0.32),
    ...jn(2, 0.13, 0.64, e, () => 0.18 + e() * 0.02, 0.34),
    {
      c: [0.02, 0.8, 0],
      r: 0.17,
      squash: 0.38,
      seed: 7,
    },
    {
      c: [0, 0.92, 0.01],
      r: 0.09,
      squash: 0.6,
      seed: 9,
    },
  ];
  const n = te(s);
  const a = yt(Yt.canopy, n);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.01, 0.45, 0],
        [0, 0.9, 0],
      ],
      [0.03, 0.02, 0.01],
      6,
    ),
    a,
  );
  for (const i of s.slice(0, 5)) {
    o.add(
      st(
        [
          [0, i.c[1] - 0.04, 0],
          [i.c[0] * 0.7, i.c[1] - 0.02, i.c[2] * 0.7],
        ],
        [0.01, 0.005],
        3,
      ),
      a,
    );
  }
  Cs(o, s.slice(0, 6), 1, 0.22);
  o.add(
    lo([s[6]], 0, s[6].c, 0.3),
    jt(0.4, 1, () => 1),
  );
  t.add(Xt([0, 0.62, 0], 0.43, 0.6, 8, 2, 0.12), Xe(0.5, 0.95));
  return {
    b: o,
    far: t,
  };
}
function Ll() {
  const o = new tt(31);
  const t = new tt(32);
  const e = [
    {
      c: [0, 0.66, 0],
      r: 0.165,
      squash: 1.85,
      seed: 1,
    },
    {
      c: [0.11, 0.52, 0.04],
      r: 0.1,
      squash: 1.1,
      seed: 2,
    },
    {
      c: [-0.09, 0.6, 0.08],
      r: 0.1,
      squash: 1.1,
      seed: 3,
    },
    {
      c: [0.02, 0.72, -0.12],
      r: 0.09,
      squash: 1.1,
      seed: 4,
    },
    {
      c: [0.08, 0.82, 0.06],
      r: 0.075,
      squash: 1.1,
      seed: 5,
    },
  ];
  const s = te(e);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.006, 0.25, 0],
        [0, 0.45, 0],
      ],
      [0.026, 0.019, 0.014],
      6,
    ),
    yt(Yt.canopy, s),
  );
  Cs(o, e, 1, 0.2, undefined, 0.6);
  t.add(Xt([0, 0.64, 0], 0.22, 0.72, 6, 8, 0.1), Xe(0.5, 1));
  return {
    b: o,
    far: t,
  };
}
function Nl() {
  const o = new tt(41);
  const t = new tt(42);
  const e = At(404);
  const s = [
    {
      c: [0, 0.905, 0],
      r: 0.17,
      squash: 0.5,
      seed: 11,
    },
    ...jn(5, 0.27, 0.86, e, () => 0.155 + e() * 0.04, 0.5),
  ];
  const n = te(s);
  const a = yt(Yt.pale, n);
  const i = e() * 6;
  for (let r = 0; r < 5; r++) {
    const c = i + (r / 5) * Math.PI * 2 + e() * 0.4;
    o.add(nl(c, 0.07 + e() * 0.03, 0.06 + e() * 0.03, 0.022), a);
  }
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.008, 0.4, 0],
        [0, 0.76, 0.005],
      ],
      [0.026, 0.019, 0.015],
      6,
    ),
    a,
  );
  ho(o, [0, 0.72, 0], s.slice(1), 0.011, 3, a);
  Cs(o, s, 1, 0.2, undefined, 0.5);
  t.add(Xt([0, 0.87, 0], 0.46, 0.28, 8, 6, 0.2), Xe(0.8, 1.05));
  t.add(
    st(
      [
        [0, -0.02, 0],
        [0, 0.8, 0],
      ],
      [0.022, 0.014],
      3,
    ),
    yt(Yt.pale),
  );
  return {
    b: o,
    far: t,
  };
}
function ai(o, t, e, s, n, a) {
  const i = At(n);
  const r = i() * 6;
  for (let c = 0; c < e; c++) {
    const l = r + c * 2.39996 + (i() - 0.5) * 0.3;
    const h = (c + i() * 0.5) / e;
    const d = s.rise[1] + (s.rise[0] - s.rise[1]) * h;
    const u = s.bend[1] + (s.bend[0] - s.bend[1]) * h;
    const f = s.length * (0.85 + i() * 0.3);
    const m = Ye(t, [Math.cos(l), d, Math.sin(l)], f, u, s.steps);
    o.add(En(m, oi(s.wide), s.fold, s.notch), a);
  }
}
function Cl() {
  const o = new tt(51);
  const t = new tt(52);
  const e = Array.from(
    {
      length: 9,
    },
    (h, d) => {
      const u = d / 8;
      return [Math.sin(u * 1.25) * 0.17, u * 0.86 - 0.02, 0];
    },
  );
  const s = e.map((h, d) => (d === 0 ? 0.04 : 0.03 - d * 0.001));
  const n = st(e, s, 6);
  const a = He(Yt.palm);
  o.add(n, (h, d) => {
    const u = a(h, d);
    const f = Math.round(h[1] * 8 * 2) % 2 ? 0.82 : 1;
    const m = 0.7 + Math.min(1, h[1] / 0.2) * 0.3;
    return [u[0] * f * m, u[1] * f * m, u[2] * f * m, 0];
  });
  const i = e[8];
  const r = (h) =>
    0.55 + Math.min(1, Math.max(0, (h[1] - i[1] + 0.2) / 0.3)) * 0.45;
  const c = jt(i[1] - 0.3, i[1] + 0.08, (h) => r(h));
  ai(
    o,
    i,
    11,
    {
      length: 0.52,
      rise: [-0.05, 0.6],
      bend: [-0.8, -0.35],
      wide: 0.072,
      fold: 0.5,
      notch: 0.35,
      steps: 6,
    },
    7,
    c,
  );
  for (let h = 0; h < 4; h++) {
    const d = h * 1.7;
    o.add(
      Qs([i[0] + Math.cos(d) * 0.03, i[1] - 0.035, Math.sin(d) * 0.03], 0.019),
      He(Fl),
    );
  }
  o.add(
    Qs([i[0], i[1] + 0.005, 0], 0.03),
    jt(i[1] - 0.1, i[1] + 0.05, () => 0.8),
  );
  t.add(st([e[0], e[4], e[8]], [0.035, 0.028, 0.024], 3), He(Yt.palm));
  const l = At(9);
  for (let h = 0; h < 6; h++) {
    const d = h * 1.047 + l() * 0.4;
    t.add(
      ca(Ye(i, [Math.cos(d), 0.4, Math.sin(d)], 0.52, -0.6, 2), 0.085),
      Xe(i[1] - 0.3, i[1] + 0.08),
    );
  }
  return {
    b: o,
    far: t,
  };
}
function Bl() {
  const o = new tt(61);
  const t = new tt(62);
  const e = [0, 0.5, 0];
  const s = He(Yt.oilPalm);
  o.add(
    st([[0, -0.02, 0], [0, 0.25, 0], e], [0.055, 0.05, 0.046], 7),
    yt(Yt.oilPalm),
  );
  const n = At(66);
  for (let i = 0; i < 7; i++) {
    const r = i * 2.4;
    const c = 0.1 + (i / 7) * 0.38;
    o.add(
      Qs([Math.cos(r) * 0.05, c, Math.sin(r) * 0.05], 0.022 + n() * 0.01),
      s,
    );
  }
  const a = jt(
    0.3,
    0.95,
    (i) => 0.6 + Math.min(1, Math.max(0, (i[1] - 0.4) / 0.4)) * 0.4,
  );
  ai(
    o,
    [e[0], e[1] - 0.035, e[2]],
    14,
    {
      length: 0.5,
      rise: [0.5, 1.6],
      bend: [-1.3, -0.5],
      wide: 0.05,
      fold: 0.4,
      notch: 0.45,
      steps: 5,
    },
    13,
    a,
  );
  t.add(st([[0, -0.02, 0], e], [0.05, 0.045], 3), s);
  for (let i = 0; i < 7; i++) {
    const r = i * 0.9 + n() * 0.3;
    const c = i % 2 === 0;
    const l = Ye(
      e,
      [Math.cos(r), c ? 1.6 : 0.6, Math.sin(r)],
      0.48,
      c ? -0.6 : -1,
      2,
    );
    t.add(ca(l, 0.06), Xe(0.3, 0.95));
  }
  return {
    b: o,
    far: t,
  };
}
function ql() {
  const o = new tt(71);
  const t = new tt(72);
  const e = At(77);
  const s = jt(
    0.3,
    0.95,
    (a) => 0.55 + Math.min(1, Math.max(0, (a[1] - 0.35) / 0.5)) * 0.45,
    1.05,
  );
  [
    [0.04, 0, 0.02],
    [-0.05, 0, 0.04],
    [0.01, 0, -0.06],
  ].forEach((a, i) => {
    const r = 0.42 + i * 0.06 + e() * 0.04;
    const c = [a[0] * 2, r, a[2] * 2];
    o.add(st([[a[0], -0.02, a[2]], c], [0.034, 0.026], 5), yt(Yt.stem));
    const l = e() * Math.PI * 2;
    for (let u = 0; u < 4; u++) {
      const f = l + u * 1.6 + e() * 0.5;
      const m = Ye(
        c,
        [Math.cos(f), 1.5 - u * 0.25, Math.sin(f)],
        0.46,
        -1.25 - u * 0.15,
        6,
      );
      o.add(
        En(
          m,
          (p) =>
            p < 0.12
              ? 0.008
              : Math.sin((Math.PI * (p - 0.1)) / 0.9) ** 0.45 * 0.095,
          0.25,
          0.22,
        ),
        s,
      );
    }
    const h = e() * Math.PI * 2;
    const d = Ye(
      [c[0], c[1] - 0.06, c[2]],
      [Math.cos(h) * 0.3, -1, Math.sin(h) * 0.3],
      0.2,
      0.4,
      3,
    );
    o.add(En(d, oi(0.035), 0.6, 0.3), He(El));
  });
  t.add(
    st(
      [
        [0, -0.02, 0],
        [0, 0.48, 0],
      ],
      [0.06, 0.04],
      3,
    ),
    yt(Yt.stem),
  );
  for (let a = 0; a < 6; a++) {
    const i = a * 1.047 + e() * 0.4;
    const r = a % 2 === 0;
    const c = Ye(
      [0, 0.5, 0],
      [Math.cos(i), r ? 1.4 : 0.7, Math.sin(i)],
      0.56,
      r ? -1.2 : -1.4,
      2,
    );
    t.add(ca(c, 0.1), Xe(0.3, 0.95, 1.05));
  }
  return {
    b: o,
    far: t,
  };
}
function Dl() {
  const o = new tt(81);
  const t = new tt(82);
  const e = [0.02, 0.72, 0];
  o.add(
    st([[0, -0.02, 0], [0.025, 0.4, 0], e], [0.034, 0.026, 0.028], 5),
    yt(Yt.fern),
  );
  const s = jt(
    0.45,
    0.95,
    (a) => 0.55 + Math.min(1, Math.max(0, (a[1] - 0.55) / 0.35)) * 0.45,
    1.08,
  );
  ai(
    o,
    e,
    9,
    {
      length: 0.52,
      rise: [0.35, 1.2],
      bend: [-1.5, -1],
      wide: 0.075,
      fold: 0.3,
      notch: 0.6,
      steps: 7,
    },
    17,
    s,
  );
  o.add(Qs([e[0], e[1] + 0.01, 0], 0.035), He(bt([0.36, 0.28, 0.16])));
  t.add(st([[0, -0.02, 0], e], [0.03, 0.028], 3), yt(Yt.fern));
  const n = At(88);
  for (let a = 0; a < 7; a++) {
    const i = a * 0.9 + n() * 0.3;
    t.add(
      ca(Ye(e, [Math.cos(i), 0.6, Math.sin(i)], 0.5, -1.2, 2), 0.08),
      Xe(0.45, 0.95, 1.08),
    );
  }
  return {
    b: o,
    far: t,
  };
}
function Ul() {
  const o = new tt(91);
  const t = new tt(92);
  const e = At(99);
  const s = [];
  const n = [];
  for (let r = 0; r < 7; r++) {
    const c = r * 0.9 + e() * 0.4;
    const l = r === 0 ? 0.02 : 0.1 + e() * 0.1;
    const h = [Math.cos(c) * 0.035, -0.02, Math.sin(c) * 0.035];
    const d = r === 0 ? 1 : 0.78 + e() * 0.2;
    const u = Array.from(
      {
        length: 4,
      },
      (f, m) => {
        const p = m / 3;
        const w = l * p + l * 1.2 * p * p;
        return [
          h[0] + Math.cos(c) * w * d,
          h[1] + d * p * (1 - p * 0.15 * p),
          h[2] + Math.sin(c) * w * d,
        ];
      },
    );
    n.push(u);
    for (const f of [0.58, 0.86]) {
      const m = Math.min(2, Math.floor(f * 3));
      const p = f * 3 - m;
      const w = u[m].map((y, M) => y + (u[m + 1][M] - y) * p);
      const g = 0.085 + e() * 0.02;
      s.push({
        c: [
          w[0] + Math.cos(c) * g * 0.35,
          w[1] - g * 0.2,
          w[2] + Math.sin(c) * g * 0.35,
        ],
        r: g,
        squash: 1.35,
        seed: Math.floor(e() * 1000000000),
      });
    }
  }
  const a = te(s);
  for (const r of n) {
    o.add(st(r, [0.013, 0.012, 0.01, 0.007], 3), yt(Yt.culm, a));
  }
  const i = Math.max(...s.map((r) => r.c[1] + r.r * 1.35));
  o.add(lo(s, 0, [0, 0.62, 0], 0.45, 0.3), jt(0.3, i, a, 1.02), 0.25, 0.07);
  t.add(Xt([0, 0.6, 0], 0.46, 0.52, 6, 4, 0.22), Xe(0.45, 0.98, 1.02));
  return {
    b: o,
    far: t,
  };
}
function $l() {
  const o = new tt(101);
  const t = new tt(102);
  Cs(
    o,
    [
      {
        c: [0, 0.38, 0],
        r: 0.4,
        squash: 0.85,
        seed: 1,
      },
      {
        c: [0.3, 0.15, 0.12],
        r: 0.3,
        squash: 0.85,
        seed: 2,
      },
      {
        c: [-0.26, 0.14, -0.18],
        r: 0.29,
        squash: 0.85,
        seed: 3,
      },
      {
        c: [0.04, 0.12, -0.32],
        r: 0.26,
        squash: 0.85,
        seed: 4,
      },
    ],
    1,
    0.22,
  );
  t.add(Xt([0, 0.42, 0], 0.7, 0.8, 6, 5, 0.12), Xe(0.2, 0.85));
  return {
    b: o,
    far: t,
  };
}
function Gl() {
  const o = new tt(111);
  const t = new tt(112);
  const e = [
    {
      c: [0, 0.68, 0],
      r: 0.26,
      squash: 0.9,
      seed: 1,
    },
    {
      c: [0.17, 0.52, 0.06],
      r: 0.2,
      squash: 0.9,
      seed: 2,
    },
    {
      c: [-0.14, 0.52, 0.12],
      r: 0.2,
      squash: 0.9,
      seed: 3,
    },
    {
      c: [-0.02, 0.5, -0.18],
      r: 0.2,
      squash: 0.9,
      seed: 4,
    },
  ];
  const s = te(e);
  const n = yt(Yt.fruit, s);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.01, 0.2, 0],
        [0, 0.4, 0],
      ],
      [0.034, 0.026, 0.02],
      6,
    ),
    n,
  );
  ho(o, [0, 0.3, 0], e.slice(1), 0.014, 4, n);
  Cs(o, e, 1, 0.22);
  const a = At(1111);
  for (let i = 0; i < 14; i++) {
    const r = e[i % e.length];
    const c = a() * Math.PI * 2;
    const l = a() * 1.1 - 0.45;
    const h = Math.sqrt(1 - Math.min(1, l * l));
    const d = [Math.cos(c) * h, l, Math.sin(c) * h];
    const u = ac(r, d, 0.22, 0.03);
    if (
      !e.some(
        (f) =>
          f !== r &&
          Math.hypot(u[0] - f.c[0], u[1] - f.c[1], u[2] - f.c[2]) < f.r * 0.95,
      )
    ) {
      o.add(Qs(u, 0.034), He(Pl));
    }
  }
  t.add(Xt([0, 0.62, 0], 0.41, 0.6, 8, 6), Xe(0.4, 0.95));
  return {
    b: o,
    far: t,
  };
}
function _l() {
  const o = new tt(121);
  const t = new tt(122);
  const e = At(1212);
  const s = [
    {
      c: [0, 0.74, 0],
      r: 0.25,
      squash: 0.78,
      seed: 1,
    },
    ...jn(6, 0.28, 0.54, e, () => 0.2 + e() * 0.03, 0.78),
  ];
  const n = te(s);
  const a = yt(Yt.fruit, n);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.01, 0.16, 0],
        [0, 0.32, 0],
      ],
      [0.045, 0.035, 0.026],
      6,
    ),
    a,
  );
  ho(o, [0, 0.26, 0], s.slice(1, 5), 0.018, 4, a);
  Cs(o, s, 1, 0.2, undefined, 0.55);
  t.add(Xt([0, 0.64, 0], 0.5, 0.56, 8, 7), Xe(0.4, 0.95));
  return {
    b: o,
    far: t,
  };
}
function Wl() {
  const o = new tt(131);
  const t = new tt(132);
  const e = At(1313);
  const s = [
    {
      c: [0, 0.82, 0],
      r: 0.16,
      squash: 0.75,
      seed: 1,
    },
    ...jn(4, 0.24, 0.7, e, () => 0.14 + e() * 0.02, 0.7),
  ];
  const n = te(s);
  const a = yt(Yt.canopy, n);
  o.add(
    st(
      [
        [0, -0.02, 0],
        [0.01, 0.25, 0],
        [0, 0.48, 0],
      ],
      [0.03, 0.022, 0.016],
      6,
    ),
    a,
  );
  ho(o, [0, 0.44, 0], s.slice(1), 0.012, 4, a);
  const i = jt(0.5, 0.95, n);
  const r = (c, l, h) => (d, u) => {
    const f = Math.min(1, Math.max(0, (d[1] - c) / (l - c)));
    const m = Math.sin(d[0] * 47 + d[2] * 31) * Math.sin(d[1] * 39 - d[0] * 17);
    if (f * 0.8 + m * 0.12 + u[1] * 0.45 < 0.42) {
      return i(d, u);
    }
    const p = Hl[Math.abs(Math.floor(m * 7)) % 3];
    const w = 0.55 + h(d, u) * 0.45;
    return [p[0] * w, p[1] * w, p[2] * w, 0];
  };
  Cs(o, s, 1, 0.22, r(0.55, 0.95, n));
  t.add(
    Xt([0, 0.74, 0], 0.41, 0.42, 8, 3),
    r(0.5, 0.95, (c, l) => 0.5 + Math.max(0, l[1]) * 0.5),
  );
  return {
    b: o,
    far: t,
  };
}
function Vl() {
  const o = new tt(141);
  const t = new tt(142);
  const e = yt(Yt.snag);
  const s = [
    [0, -0.02, 0],
    [0.012, 0.35, 0],
    [-0.01, 0.62, 0.008],
    [0.015, 0.8, 0],
  ];
  o.add(st(s, [0.034, 0.024, 0.018, 0.014], 6, true), e);
  const n = At(1414);
  const a = [];
  for (let i = 0; i < 3; i++) {
    const r = i * 2.1 + n();
    const c = 0.45 + i * 0.1;
    const l = [0, c, 0];
    const h = [
      Math.cos(r) * (0.07 + n() * 0.07),
      c + 0.06 + n() * 0.06,
      Math.sin(r) * (0.07 + n() * 0.07),
    ];
    a.push([l, h]);
    o.add(st([l, h], [0.01, 0.006], 4, true), e);
  }
  for (const i of [0.22, 0.3]) {
    const r = Qs([0.026, i, 0.01], 0.022);
    for (let c = 1; c < r.p.length; c += 3) {
      r.p[c] = i + (r.p[c] - i) * 0.3;
    }
    o.add(r, He(jl));
  }
  t.add(st([s[0], s[2], s[3]], [0.03, 0.02, 0.014], 3), e);
  for (const [i, r] of a.slice(0, 2)) {
    t.add(st([i, r], [0.012, 0.006], 3), e);
  }
  return {
    b: o,
    far: t,
  };
}
const Kl = {
  canopy: Rl,
  layered: Ol,
  columnar: Ll,
  emergent: Nl,
  palm: Cl,
  oilPalm: Bl,
  banana: ql,
  treeFern: Dl,
  bamboo: Ul,
  bush: $l,
  fruit: Gl,
  mango: _l,
  golden: Wl,
  snag: Vl,
  ...Il,
};
const Li = new Map();
function Yl(o) {
  let t = Li.get(o);
  if (!t) {
    const { b: e, far: s } = Kl[o]();
    const n = e.reach() * 2;
    t = {
      near: e.build(1 / n),
      far: s.build(1 / n),
      across: n,
      triangles: [e.triangles, s.triangles],
    };
    Li.set(o, t);
  }
  return t;
}
function Ca(o, t) {
  const e = Yl(o);
  return (t ? e.far : e.near).clone();
}
const la = {
  coldFrom: 55,
  coldFull: 100,
  coldWander: 18,
  steepCold: 0.75,
  warmTo: 22,
  dryFrom: 2,
  dryFull: 8,
  dryRegions: 0.9,
  dryThins: 0.6,
  stands: 0.75,
  standSize: 220,
  edge: 0.5,
};
const Ue = (o, t, e) => {
  const s = Math.min(1, Math.max(0, (e - o) / (t - o || 0.000001)));
  return s * s * (3 - s * 2);
};
const Xl = (o) => Math.min(1, Math.max(0, o));
const rc = (o, t, e) => o + (t - o) * e;
function Ba(o, t = {}, e = la) {
  const s = (Js(o.x / 260, o.z / 260, 71) - 0.5) * 2 * e.coldWander;
  const n = Ue(e.coldFrom + s, e.coldFull + s, o.y);
  const a =
    Ue(e.steepCold * 0.75, e.steepCold * 1.3, o.slope) *
    Ue(e.warmTo, e.coldFrom + s, o.y);
  t.cold = Math.max(n, a * 0.75);
  t.warm = (1 - Ue(e.warmTo * 0.6, e.warmTo * 1.6, o.y)) * (1 - t.cold);
  t.mid = Math.max(0, 1 - t.cold - t.warm);
  t.wet = Math.max(
    o.bank,
    o.shore,
    o.gully * 0.6,
    (1 - o.upland) * 0.4 * t.warm,
  );
  const i = Ue(0.48, 0.78, Js(o.x / 1100 + 3.1, o.z / 1100 + 7.7, 97));
  const r = Ue(e.dryFrom, e.dryFull, o.water);
  t.dry = Xl(
    (r * rc(1, i * 1.6, e.dryRegions) * (0.6 + o.ridge * 0.4) +
      o.mesa +
      o.bare * 0.6 +
      o.rock * 0.4) *
      (1 - Ue(0.15, 0.55, t.wet)) *
      (1 - t.cold * 0.8) *
      Ue(0.2, 0.8, o.upland + o.mesa),
  );
  t.stony = Math.max(
    o.rock,
    o.bare * 0.6,
    o.mesa * 0.7,
    o.burnt,
    Ue(0.9, 1.4, o.slope) * 0.7,
  );
  t.edge = 1 - Ue(0.12, Math.max(0.15, e.edge), o.ground);
  return t;
}
const nt = Object.fromEntries($t.map((o, t) => [o, t]));
const Jl = new Set(
  ["emergent", "golden", "snag", "deadTree", "deadfall"].map((o) => nt[o]),
);
const Zl = new Set(
  [
    "canopy",
    "layered",
    "columnar",
    "emergent",
    "mango",
    "golden",
    "oak",
    "maple",
    "fir",
    "olive",
  ].map((o) => nt[o]),
);
function Ql(o, t, e, s = Ba(o), n = la) {
  e.fill(0);
  const { cold: a, warm: i, mid: r, wet: c, dry: l, stony: h, edge: d } = s;
  const u = o.shore * o.lake;
  const f = o.shore * (1 - o.lake);
  const m = 1 - o.upland;
  const p = 1 - l;
  const w = (i + r * 0.35) * (1 - a) ** 2;
  const g = (1 - a) * (o.bank ** 1.5 * 1.5 + u * 1.3) * (1 - l * 0.5);
  if (t) {
    e[nt.shrub] = (1 - l * 0.5) * 0.6;
    e[nt.bush] = i * 0.3;
    e[nt.sapling] = p * 0.4 * (1 - a * 0.5);
    e[nt.oak] = (r + i * o.upland) * 0.25 * (1 - l * 0.6);
    e[nt.birch] = (0.08 + c * 0.3) * (r + a * 0.5) * p;
    e[nt.poplar] = o.bank * (r + i * 0.5) * 0.5;
    e[nt.willow] = g * 1.1;
    e[nt.spruce] = a * 0.7;
    e[nt.palm] = i * (f * 1.4 + u * 0.2);
    e[nt.oilPalm] = i * 0.25 * o.bank;
    e[nt.banana] = i * (o.bank * 0.5 + 0.03);
    e[nt.treeFern] = i * 0.4 * o.gully;
    e[nt.bamboo] = i * (o.bank * 0.4 * o.gully + o.bank * 0.08);
    e[nt.fruit] = i * 0.03;
    e[nt.mango] = i * 0.025;
    e[nt.golden] = i * 0.003;
    e[nt.lollipop] = (1 - a) * 0.04 * p;
    e[nt.oval] = (1 - a) * 0.03 * p;
    e[nt.acacia] = l * (i + r * 0.4) * 1.1;
    e[nt.olive] = l * (1 - a) * 0.45;
    e[nt.datePalm] = l * i * (0.2 + o.shore + o.bank) * 0.8;
    e[nt.twigs] = l * 0.7 + h * 0.2;
    e[nt.agave] = l * (0.12 + h * 0.9) * w;
    e[nt.cactus] = l * (0.04 + h * 0.6) * w;
    e[nt.deadTree] = h * 0.15 + o.burnt * 0.5 + l * 0.03;
    e[nt.deadfall] = 0.03 + h * 0.1;
    e[nt.snag] = h * 0.06;
  } else {
    e[nt.spruce] = a ** 1.3 * 1.1 * (1 - l * 0.5);
    e[nt.fir] = a * 0.55 * (1 - c * 0.4);
    const y = r + i * o.upland * 0.8;
    e[nt.oak] = y * 0.8 * (1 - c * 0.6) * (1 - l * 0.5);
    e[nt.maple] = y * 0.5 * (1 - c) * (1 - l * 0.6) * (0.4 + o.upland * 0.6);
    e[nt.birch] = (r * (0.06 + c * 0.7) + a * (1 - a) * 1.5) * (1 - l * 0.7);
    e[nt.poplar] = (r + i * 0.5) * o.bank * 0.7 * p;
    e[nt.willow] = g;
    const M = i * (0.35 + m * 0.65) * p;
    e[nt.canopy] = M * 1.1;
    e[nt.layered] = M * 0.32;
    e[nt.columnar] = M * 0.35 * (1 - o.bank * 0.6);
    e[nt.emergent] =
      M *
      0.035 *
      Ue(0.6, 0.9, o.ground) *
      (1 - o.gully) *
      (1 - o.bank) *
      (1 - o.shore);
    e[nt.mango] = M * 0.03;
    e[nt.golden] = M * 0.0025;
    e[nt.palm] = i * (f * 1.6 + u * 0.3);
    e[nt.oilPalm] = i * (o.bank * 0.5 + o.shore * 0.1 + 0.01);
    e[nt.banana] = i * 0.14 * o.bank;
    e[nt.treeFern] = (i + r * 0.6) * (o.gully * 0.7 + 0.012) * p;
    e[nt.bamboo] =
      i * (o.bank * 0.45 * o.gully + o.bank * 0.16 + o.gully * 0.04);
    e[nt.olive] = l * (1 - a) * (0.5 + r * 0.5) * 0.9;
    e[nt.acacia] = l * (i * 1.1 + r * 0.3);
    e[nt.datePalm] = l * i * (0.15 + o.shore + o.bank) * 0.7;
    e[nt.deadTree] = h * 0.12 + o.burnt * 0.5 + o.upland * 0.006 * (1 - d);
    e[nt.snag] = M * 0.015 + h * 0.04;
    e[nt.deadfall] = (1 - d) * 0.006 + h * 0.03;
    for (const b of Zl) {
      e[b] *= 1 - d * 0.7;
    }
    e[nt.sapling] = d * 0.55 * (1 - a * 0.6) * (1 - l * 0.5);
    e[nt.shrub] = d * 0.5 * (1 - l * 0.5);
    e[nt.bush] = d * 0.3 * i + (1 - o.ground) * 0.1 * i;
    e[nt.twigs] = d * l * 0.6;
    e[nt.agave] = d * l * h * 0.6 * w;
  }
  if (n.stands > 0) {
    const y = Math.max(20, n.standSize);
    for (let M = 0; M < e.length; M++) {
      if (e[M] <= 0 || Jl.has(M)) {
        continue;
      }
      const b = Js(o.x / y, o.z / y, 131 + M * 17);
      const A = Ue(0.3, 0.72, b);
      e[M] *= rc(1, 0.03 + A * 2 * A, n.stands);
    }
  }
  return e;
}
function th(o, t, e = la) {
  return o.ground * (1 - e.dryThins * t.dry);
}
const wt = (o, t, e, s, n, a) => ({
  share: o,
  low: t,
  high: e,
  across: s,
  colour: n,
  vary: a,
});
const vn = {
  canopy: wt(1, 17, 29, 0.8, "#3f6a2b", 0.8),
  layered: wt(1, 15, 26, 0.92, "#4b7530", 0.7),
  columnar: wt(1, 20, 32, 0.45, "#2f5b2c", 0.7),
  emergent: wt(1, 36, 50, 0.85, "#4d6c33", 0.6),
  palm: wt(1, 10, 18, 1.3, "#6c8c34", 0.5),
  oilPalm: wt(1, 7, 12, 0.85, "#4f7c2d", 0.5),
  banana: wt(1, 3.5, 6, 0.95, "#78a83c", 0.45),
  treeFern: wt(1, 4, 8, 0.95, "#4c8a3a", 0.5),
  bamboo: wt(1, 10, 17, 0.9, "#5f8a3a", 0.4),
  bush: wt(1, 2.2, 4.5, 1.35, "#4d6e27", 0.7),
  fruit: wt(1, 5, 9, 0.85, "#2f6127", 0.5),
  mango: wt(1, 9, 15, 1.05, "#2a5524", 0.5),
  golden: wt(1, 14, 22, 0.85, "#557a2e", 0.5),
  snag: wt(1, 14, 28, 0.25, "#8a8578", 0.3),
  spruce: wt(1, 14, 30, 0.5, "#2f5a2c", 0.5),
  fir: wt(1, 12, 24, 0.89, "#4a7531", 0.5),
  oak: wt(1, 10, 20, 0.83, "#45742c", 0.6),
  olive: wt(1, 7, 12, 0.88, "#808f70", 0.4),
  maple: wt(1, 9, 17, 0.78, "#6c862e", 0.55),
  lollipop: wt(1, 6, 11, 0.64, "#6a9636", 0.5),
  oval: wt(1, 7, 13, 0.43, "#3f6f2e", 0.5),
  poplar: wt(1, 15, 26, 0.3, "#668f37", 0.45),
  cypress: wt(1, 9, 18, 0.34, "#3b6a33", 0.4),
  birch: wt(1, 9, 18, 0.54, "#76a03c", 0.5),
  willow: wt(1, 8, 14, 0.81, "#74a042", 0.4),
  datePalm: wt(1, 9, 17, 0.8, "#809e52", 0.4),
  acacia: wt(1, 7, 13, 1.15, "#7b9140", 0.45),
  deadTree: wt(1, 7, 14, 0.61, "#8a7a68", 0.3),
  deadfall: wt(1, 2.4, 4, 1.26, "#8a7a68", 0.3),
  sapling: wt(1, 2.5, 5, 0.54, "#6c9739", 0.6),
  shrub: wt(1, 1.2, 2.6, 1.34, "#3e6a2a", 0.6),
  agave: wt(1, 1.2, 2.2, 0.95, "#5c8966", 0.4),
  twigs: wt(1, 1, 2.2, 0.84, "#8a7a68", 0.3),
  cactus: wt(1, 1.5, 4, 0.49, "#5a8a40", 0.4),
};
const ls = {
  time: E(0),
  sway: E(1),
  swaySpeed: E(1),
  flutter: E(1),
  wind: E(new Kt(0.8, 0.6)),
  leafLight: E(1),
  barkLight: E(1),
  roughness: E(0.78),
  smallFade: E(new Kt(800, 1000)),
};
const ii = {
  spacing: 9,
  density: 0.8,
  near: 420,
  smallReach: 1100,
  open: 0.6,
  lean: 1,
  thinShorter: 0.35,
  species: vn,
};
const eh = {
  canopy: "Canopy broadleaf",
  layered: "Tiered broadleaf",
  columnar: "Columnar broadleaf",
  emergent: "Emergent giant",
  palm: "Coconut palm",
  oilPalm: "Oil palm",
  banana: "Banana",
  treeFern: "Tree fern",
  bamboo: "Bamboo",
  bush: "Understorey shrub",
  fruit: "Fruit tree (citrus)",
  mango: "Mango / breadfruit",
  golden: "Golden flowering",
  snag: "Dead snag",
  spruce: "Spruce",
  fir: "Fir",
  oak: "Oak",
  olive: "Olive",
  maple: "Maple",
  lollipop: "Lollipop",
  oval: "Oval",
  poplar: "Poplar",
  cypress: "Cypress",
  birch: "Birch",
  willow: "Willow",
  datePalm: "Date palm",
  acacia: "Acacia",
  deadTree: "Dead tree",
  deadfall: "Deadfall",
  sapling: "Sapling",
  shrub: "Shrub",
  agave: "Agave",
  twigs: "Dry twigs",
  cactus: "Cactus",
};
function nf(o, { refresh: t }, e = "look") {
  const s = ii;
  o.section(e, "Forest")
    .bind(s, "density", {
      range: {
        min: 0,
        max: 1.5,
        step: 0.01,
      },
      doc: "How much of the planet’s canopy stands as forest",
      change: t,
    })
    .bind(s, "spacing", {
      label: "spacing (m)",
      range: {
        min: 5,
        max: 20,
        step: 0.5,
      },
      doc: "Metres between the points trees may stand on (fewer, bigger gaps)",
      change: t,
    })
    .bind(s, "open", {
      label: "in the open",
      range: {
        min: 0,
        max: 4,
        step: 0.05,
      },
      doc: "How often scrub and lone trees stand outside the woods",
      change: t,
    })
    .bind(s, "lean", {
      label: "palms lean",
      range: {
        min: 0,
        max: 3,
        step: 0.05,
      },
      doc: "How far palms lean out over water and down slopes",
      change: t,
    })
    .bind(s, "thinShorter", {
      label: "thin, shorter",
      range: {
        min: 0,
        max: 1,
        step: 0.01,
      },
      doc: "How much shorter trees are where the forest thins",
      change: t,
    })
    .bind(s, "near", {
      label: "whole within (m)",
      range: {
        min: 100,
        max: 1500,
        step: 10,
      },
      doc: "Trees nearer the camera than this are drawn whole, the rest as a few triangles",
    })
    .bind(s, "smallReach", {
      label: "small within (m)",
      range: {
        min: 300,
        max: 5000,
        step: 10,
      },
      doc: "Shrubs, saplings, agave, cactus and the like shrink away past this far from the camera, and aren’t drawn beyond it",
    });
  const n = la;
  o.section(e, "Where each grows")
    .bind(n, "coldFrom", {
      label: "conifers from (m)",
      range: {
        min: 0,
        max: 300,
        step: 1,
      },
      doc: "How high (m over the sea) the conifers begin: spruce and fir, birches where they come in",
      change: t,
    })
    .bind(n, "coldFull", {
      label: "conifers all (m)",
      range: {
        min: 1,
        max: 400,
        step: 1,
      },
      doc: "How high the forest is all conifers",
      change: t,
    })
    .bind(n, "coldWander", {
      label: "conifer line wanders (m)",
      range: {
        min: 0,
        max: 80,
        step: 1,
      },
      doc: "How far the conifers’ line wanders up and down the hills",
      change: t,
    })
    .bind(n, "steepCold", {
      label: "steep as high",
      range: {
        min: 0.1,
        max: 2,
        step: 0.01,
      },
      doc: "How steep (rise over run) an upper slope is to grow conifers, whatever its height",
      change: t,
    })
    .bind(n, "warmTo", {
      label: "lowland to (m)",
      range: {
        min: 0,
        max: 150,
        step: 1,
      },
      doc: "Under this height, the warm lowland: palms, bananas, bamboo, the rainforest’s own broadleaves",
      change: t,
    })
    .bind(n, "dryFrom", {
      label: "dry from (acres)",
      range: {
        min: 0,
        max: 16,
        step: 0.1,
      },
      doc: "How far from any water the ground starts to be dry (olives, acacias, agave, cactus)",
      change: t,
    })
    .bind(n, "dryFull", {
      label: "dry at (acres)",
      range: {
        min: 0.1,
        max: 24,
        step: 0.1,
      },
      doc: "How far from water the ground’s as dry as it gets",
      change: t,
    })
    .bind(n, "dryRegions", {
      label: "dry in regions",
      range: {
        min: 0,
        max: 1,
        step: 0.01,
      },
      doc: "How much the dry ground’s in regions of its own (0: wherever it’s far from water)",
      change: t,
    })
    .bind(n, "dryThins", {
      label: "dry thins woods",
      range: {
        min: 0,
        max: 1,
        step: 0.01,
      },
      doc: "How much dry ground thins the forest to an open wood",
      change: t,
    })
    .bind(n, "stands", {
      label: "in stands",
      range: {
        min: 0,
        max: 1,
        step: 0.01,
      },
      doc: "How much each kind grows in stands of its own (0: all mixed at random)",
      change: t,
    })
    .bind(n, "standSize", {
      label: "stand size (m)",
      range: {
        min: 20,
        max: 800,
        step: 5,
      },
      doc: "How big a stand of one kind is, give or take",
      change: t,
    })
    .bind(n, "edge", {
      label: "edge reach",
      range: {
        min: 0.15,
        max: 1,
        step: 0.01,
      },
      doc: "How far into a wood its edge reaches (of its density), where saplings and shrubs grow and the trees are shorter",
      change: t,
    });
  const a = ls;
  o.section(e, "Trees’ look")
    .uniform(
      a.sway,
      "sway",
      {
        min: 0,
        max: 4,
        step: 0.01,
      },
      {
        doc: "How far trunks bend in the wind",
      },
    )
    .uniform(
      a.swaySpeed,
      "wind speed",
      {
        min: 0,
        max: 4,
        step: 0.01,
      },
      {
        doc: "How fast the wind comes and goes",
      },
    )
    .uniform(
      a.flutter,
      "flutter",
      {
        min: 0,
        max: 4,
        step: 0.01,
      },
      {
        doc: "How much leaves and fronds flutter at the crown’s edge",
      },
    )
    .uniform(
      a.leafLight,
      "leaves",
      {
        min: 0.3,
        max: 2,
        step: 0.01,
      },
      {
        doc: "Leaves’ brightness",
      },
    )
    .uniform(
      a.barkLight,
      "bark",
      {
        min: 0.3,
        max: 2,
        step: 0.01,
      },
      {
        doc: "Bark’s, fruit’s and flowers’ brightness",
      },
    )
    .uniform(
      a.roughness,
      "roughness",
      {
        min: 0.2,
        max: 1,
        step: 0.01,
      },
      {
        doc: "How dull the leaves are (lower is glossier)",
      },
    );
  for (const i of $t) {
    const r = s.species[i];
    o.section(e, eh[i])
      .bind(r, "share", {
        range: {
          min: 0,
          max: 5,
          step: 0.05,
        },
        doc: "How often it’s chosen where it grows (0: never)",
        change: t,
      })
      .bind(r, "low", {
        label: "shortest (m)",
        range: {
          min: 0.5,
          max: 70,
          step: 0.1,
        },
        doc: "Its shortest height",
        change: t,
      })
      .bind(r, "high", {
        label: "tallest (m)",
        range: {
          min: 0.5,
          max: 70,
          step: 0.1,
        },
        doc: "Its tallest height",
        change: t,
      })
      .bind(r, "across", {
        label: "crown across",
        range: {
          min: 0.1,
          max: 3,
          step: 0.01,
        },
        doc: "Its crown’s width, as a share of its height",
        change: t,
      })
      .bind(r, "colour", {
        doc: "Its leaves’ colour (#rrggbb), before each tree’s own",
        change: t,
      })
      .bind(r, "vary", {
        label: "colours vary",
        range: {
          min: 0,
          max: 1,
          step: 0.01,
        },
        doc: "How far each tree’s colour strays from it",
        change: t,
      });
  }
}
const Ni = Zr.map((o) => o / Qa);
const sh = Qr / ti;
const Ci = [512, 256];
const nh = 2.1;
const fa = new Wt(0.16, 0.17, 0.09);
const ma = (o, t, e) => {
  const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
  return s * s * (3 - s * 2);
};
function oh(o, t) {
  const e = ((o - 6) / 12) * Math.PI;
  return Math.sin(e) / Math.hypot(1, t);
}
class ah {
  constructor(t, e) {
    x(this, "air");
    x(this, "settings", {
      backdrop: "plain",
      plain: "#000000",
      sunShown: true,
      sun: 3.4,
      moon: 0.08,
      sky: 1,
      bounce: 1,
      lean: 0.35,
      turn: 0,
      adapt: 0.7,
      lift: 12,
      duskFill: 2,
    });
    x(this, "uniforms", {
      airAmount: E(0.45),
      groundKm: E(0.9),
      lowHaze: E(1.4),
      lowHazeHeight: E(260),
      fill: E(1),
      deckTop: E(-880),
      deckDepth: E(420),
      deckSize: E(2300),
      deckCover: E(0.82),
      deckAir: E(3),
      deckDrift: E(6),
      deckShade: E(0.75),
      boardShadow: E(0.8),
      stars: E(1),
      exposure: E(1),
    });
    x(this, "exposureNow", E(1));
    x(this, "units", E(0.34));
    x(this, "sunAir", E(new _(8, 8, 8)));
    x(this, "skyRound", E(new _(1, 1, 1)));
    x(this, "sunLight", E(new _(3, 3, 3)));
    x(this, "skyUp", E(new _(0.3, 0.4, 0.6)));
    x(this, "land", E(new _(0.05, 0.05, 0.03)));
    x(this, "boardSize", E(4800));
    x(this, "boardBase", E(-70));
    x(this, "drift", E(new Kt()));
    x(this, "toSun", new _(0.5, 0.5, 0.2).normalize());
    x(this, "night", 0);
    x(this, "sunUp", 0.5);
    x(this, "autoExposure", 1);
    x(this, "shade", null);
    x(this, "environment");
    x(this, "fog");
    x(this, "background");
    x(this, "renderer");
    x(this, "scene");
    x(this, "panorama");
    x(this, "panoramaNode");
    x(this, "quad");
    x(this, "pmrem");
    x(this, "envTarget", null);
    x(this, "noise", P0());
    x(this, "noiseNode", t0(this.noise));
    x(this, "plainColour", E(new Wt("#000000")));
    x(this, "nightU", E(0));
    x(this, "disposed", false);
    x(this, "stale", true);
    x(this, "discShown", E(1));
    this.renderer = t;
    this.scene = e;
    this.air = new z0({
      altitude: 0.9,
      sun: 10,
      rayleigh: 1,
      haze: 1,
      ozone: 1.6,
    });
    this.air.cirrus.value = 0.35;
    this.noiseNode.mergeable = false;
    F0((a) => {
      if (this.disposed) {
        a.dispose();
        return;
      }
      this.noise.dispose();
      this.noise = a;
      this.noiseNode.value = a;
    });
    this.panorama = new Ya(Ci[0], Ci[1], {
      type: Hs,
      depthBuffer: false,
    });
    const s = this.panorama.texture;
    s.mapping = e0;
    s.minFilter = ye;
    s.magFilter = ye;
    s.generateMipmaps = false;
    this.panoramaNode = Gt(s);
    const n = new so();
    n.colorNode = this.panoramaAt(s0(kt(ws().x, F(1).sub(ws().y))));
    this.quad = new Vr(n);
    this.pmrem = new n0(t);
    this.environment = this.makeEnvironment();
    this.fog = Ve(() => {
      const { through: a, light: i } = this.aerial(Wo, _e);
      return Mt(gi.rgb.mul(a).add(i), gi.a);
    })();
    this.background = this.backdrop();
    e.backgroundNode = this.background;
    e.fogNode = this.fog;
    e.environment = this.environment;
    e.environmentIntensity = 1;
  }
  get panoramaTarget() {
    return this.panorama;
  }
  get environmentIntensity() {
    return this.scene.environmentIntensity;
  }
  setFog(t) {
    this.scene.fogNode = t ? this.fog : null;
  }
  makeEnvironment() {
    this.drawPanorama();
    this.envTarget = this.pmrem.fromEquirectangular(
      this.panorama.texture,
      this.envTarget,
    );
    return this.envTarget.texture;
  }
  drawPanorama() {
    const t = this.renderer;
    const e = t.getRenderTarget();
    t.setRenderTarget(this.panorama);
    this.quad.render(t);
    t.setRenderTarget(e);
  }
  sunAt(t, e = new _()) {
    const s = ((t - 6) / 12) * Math.PI;
    const n = this.settings.lean;
    const a = 1 / Math.hypot(1, n);
    e.set(-Math.cos(s), Math.sin(s) * a, Math.sin(s) * n * a);
    const i = (this.settings.turn * Math.PI) / 180;
    const r = e.x * Math.cos(i) - e.z * Math.sin(i);
    const c = e.x * Math.sin(i) + e.z * Math.cos(i);
    return e.set(r, e.y, c).normalize();
  }
  moonAt(t, e = new _()) {
    return this.sunAt(t + 12, e);
  }
  setHour(t, e, s) {
    const n = this.settings;
    const a = this.air;
    const i = this.sunAt(t);
    const r = oh(t, n.lean);
    this.sunUp = r;
    const c = 1 - ma(-0.16, -0.08, r);
    this.night = c;
    const l = c > 0.5;
    if (l) {
      this.moonAt(t, i);
    }
    this.toSun.copy(i);
    const h = 0.004;
    const d = i.clone();
    let u = 1;
    if (!l && r < h) {
      const S = Math.hypot(i.x, i.z) || 1;
      const I = Math.sqrt(1 - h * h) / S;
      d.set(i.x * I, h, i.z * I);
      u = Math.exp((r - h) * 14);
    }
    a.sun.value.copy(d);
    a.night.value = l ? 1 : Math.min(1, Math.max(0, -r / 0.1)) * 0.45;
    this.nightU.value = a.night.value;
    this.units.value = (n.sun / a.strength.value) * u;
    const f = this.units.value;
    const m = a.sunLight(new Wt());
    if (l) {
      m.multiplyScalar(n.moon);
    } else {
      m.multiplyScalar(ma(-0.025, 0.02, r));
    }
    this.sunAir.value.set(m.r, m.g, m.b);
    const { up: p, round: w } = a.ambient();
    this.skyRound.value.set(w.r, w.g, w.b);
    const g = m.clone().multiplyScalar(f);
    this.sunLight.value.set(g.r, g.g, g.b);
    const y = p.clone().multiplyScalar(f * n.sky);
    this.skyUp.value.set(y.r, y.g, y.b);
    const M = g
      .clone()
      .multiplyScalar(Math.max(i.y, 0))
      .add(y.clone().multiplyScalar(Math.PI));
    const b = new Wt(fa.r * M.r, fa.g * M.g, fa.b * M.b).multiplyScalar(
      n.bounce / Math.PI,
    );
    this.land.value.set(b.r, b.g, b.b);
    this.plainColour.value
      .set(n.plain)
      .multiplyScalar(Math.max(0.04, Math.min(1, (w.g * f) / 0.5)));
    const A = (S) => S.r * 0.2126 + S.g * 0.7152 + S.b * 0.0722;
    const v = A(g) * Math.max(i.y, 0) + A(y) * Math.PI;
    const k = Math.pow(nh / Math.max(v, 0.0001), n.adapt);
    this.autoExposure = Math.min(n.lift, Math.max(0.75, k));
    this.exposureNow.value = this.uniforms.exposure.value * this.autoExposure;
    const z = ma(0.06, -0.06, r) * (l ? 0.5 : 1);
    this.scene.environmentIntensity = n.sky * (1 + n.duskFill * z);
    if (e) {
      e.color.copy(g);
      e.intensity = 1;
    }
    if (s) {
      s.color.copy(y).multiplyScalar(Math.PI);
      s.groundColor.copy(b).multiplyScalar(Math.PI);
      s.intensity = 0;
    }
    this.stale = true;
    return c;
  }
  update(t) {
    this.exposureNow.value = this.uniforms.exposure.value * this.autoExposure;
    this.drift.value.x += this.uniforms.deckDrift.value * t * 0.8;
    this.drift.value.y += this.uniforms.deckDrift.value * t * 0.6;
    if (this.stale) {
      this.stale = false;
      this.makeEnvironment();
    }
  }
  refresh() {
    this.stale = true;
  }
  redo() {
    this.background = this.backdrop();
    this.scene.backgroundNode = this.background;
  }
  fit(t, e) {
    this.boardSize.value = t;
    this.boardBase.value = e;
  }
  meanDensity(t, e, s) {
    const n = e.sub(t);
    const a = Ft(t.div(s).negate());
    const i = Ft(e.div(s).negate());
    const r = is(n).lessThan(s.mul(0.001));
    const c = et(r, s, n);
    return et(r, Ft(t.add(e).mul(0.5).div(s).negate()), a.sub(i).mul(s).div(c));
  }
  aerial(t, e, s = F(1)) {
    const n = this.uniforms;
    const a = this.air;
    const i = e.sub(t);
    const r = ce(i);
    const c = r.mul(0.001).mul(n.airAmount).mul(s);
    const l = n.groundKm.add(t.y.mul(0.001));
    const h = n.groundKm.add(e.y.mul(0.001));
    const d = c.mul(this.meanDensity(l, h, F(Qa)));
    const u = c.mul(this.meanDensity(l, h, F(ti)));
    const f = c.mul(this.meanDensity(W(t.y, 0), W(e.y, 0), n.lowHazeHeight));
    const m = U(...Ni)
      .mul(a.rayleigh)
      .mul(d);
    const p = u.mul(a.haze).add(f.mul(n.lowHaze)).mul(sh);
    const w = U(...La).mul(a.ozone.mul(Ni[1]).mul(a.rayleigh));
    const g = m.add(w.mul(d)).add(p.mul(Do));
    const y = Ft(g.negate());
    const M = i.div(W(r, 0.001));
    const b = pe(M, a.sun);
    const A = F(3 / (Math.PI * 16)).mul(b.mul(b).add(1));
    const v = a.forward;
    const k = v.mul(v);
    const z = F(3 / (Math.PI * 8))
      .mul(F(1).sub(k))
      .mul(b.mul(b).add(1))
      .div(k.add(2).mul(Rs(W(k.add(1).sub(v.mul(b).mul(2)), 0.0001), 1.5)));
    const S = this.sunAir.mul(Math.PI).mul(m.mul(A).add(p.mul(z)));
    const I = this.skyRound.mul(n.fill).mul(m.add(p));
    const T = S.add(I)
      .div(W(g, U(0.00001)))
      .mul(F(1).sub(y))
      .mul(this.units);
    return {
      through: y,
      light: T,
    };
  }
  panoramaAt(t) {
    const e = this.air.skyAt(t, false).mul(this.units);
    const s = R(0, -0.12, t.y);
    return Mt(N(e, this.land, s), 1);
  }
  skyAt(t) {
    const e = Nt(U(t.x, W(t.y, 0.012), t.z));
    return this.panoramaNode.sample(o0(e)).level(F(0)).rgb;
  }
  disc(t) {
    const e = this.air;
    const s = a0(le(pe(t, e.sun), -1, 1));
    const n = e.discSize;
    const a = ft(s.div(n), 1);
    const i = N(0.55, 1, i0(F(1).sub(a.mul(a))));
    const r = F(1).sub(R(n.mul(0.92), n.mul(1.08), s));
    const c = W(s.sub(n), 0).div(n);
    const l = Ft(c.mul(-0.9))
      .mul(0.3)
      .add(Ft(c.mul(-0.18)).mul(0.04))
      .mul(N(1, 0.25, this.nightU));
    return this.sunAir
      .mul(r.mul(i).mul(e.discBright).add(l))
      .mul(this.units)
      .mul(this.discShown)
      .mul(R(-0.02, 0.01, t.y));
  }
  overHorizon(t) {
    const e = this.air
      .stars(t)
      .mul(this.units)
      .mul(this.uniforms.stars)
      .mul(R(0, 0.06, t.y));
    return this.skyAt(t).add(this.disc(t)).add(e);
  }
  backdrop() {
    const t = Nt(r0);
    switch (this.settings.backdrop) {
      case "plain":
        if (this.settings.sunShown) {
          return Ve(() => {
            const e = this.air
              .stars(t)
              .mul(this.units)
              .mul(this.uniforms.stars)
              .mul(this.nightU)
              .mul(R(0, 0.06, t.y));
            return Mt(this.plainColour.add(this.disc(t)).add(e), 1);
          })();
        } else {
          return Mt(this.plainColour, 1);
        }
      case "sky":
        return Ve(() => {
          const e = N(1, 0.72, R(0, -0.7, t.y));
          const s = this.skyAt(t).mul(e);
          const n = et(t.y.greaterThan(0), this.overHorizon(t), s);
          return Mt(n, 1);
        })();
      default:
        return Ve(() => Mt(this.cloudSea(Wo, t), 1))();
    }
  }
  read(t) {
    return this.noiseNode.sample(t).level(F(0));
  }
  heapsAt(t) {
    const e = this.uniforms;
    const s = t.add(this.drift).div(e.deckSize);
    const n = this.read(U(s.mul(0.29), 0.13))
      .r.mul(0.6)
      .add(this.read(U(s.mul(0.113).add(0.37), 0.71)).r.mul(0.4));
    const a = this.read(U(s, 0.61));
    const i = F(1).sub(a.g.mul(0.7).add(a.b.mul(0.3)));
    const r = this.read(U(s.mul(2.7).add(0.21), 0.43)).r;
    const c = n.mul(0.5).add(i.mul(0.26)).add(r.mul(0.12)).add(a.r.mul(0.12));
    const l = le(c.sub(0.3).div(0.36), 0, 1);
    const h = e.deckCover;
    return le(l.sub(F(1).sub(h)).div(W(h, 0.01)), 0, 1);
  }
  deckAt(t) {
    const e = this.uniforms;
    return e.deckTop.sub(e.deckDepth.mul(F(1).sub(this.heapsAt(t))));
  }
  cloudSea(t, e) {
    const s = this.uniforms;
    const n = U(0).toVar();
    const a = e.y.lessThan(-0.004);
    const i = this.overHorizon(e);
    n.assign(i);
    const r = ft(e.y, -0.004);
    const c = s.deckTop.sub(t.y).div(r);
    const l = s.deckTop.sub(s.deckDepth).sub(t.y).div(r);
    const h = ft(l.sub(c), s.deckSize.mul(2.5));
    const d = c.toVar();
    const u = c.toVar();
    const f = F(1).toVar();
    const m = 6;
    for (let ot = 1; ot <= m; ot++) {
      const lt = c.add(h.mul(ot / m));
      const xt = t.add(e.mul(lt));
      const pt = xt.y.sub(this.deckAt(xt.xz));
      const Ht = pt.lessThan(0).and(f.greaterThanEqual(0));
      const gt = u.add(lt.sub(u).mul(f.div(W(f.sub(pt), 0.001))));
      d.assign(et(Ht, gt, d));
      f.assign(et(f.greaterThanEqual(0), pt, f));
      u.assign(lt);
    }
    d.assign(et(f.greaterThanEqual(0), c.add(h), d));
    const p = t.add(e.mul(d));
    const w = this.heapsAt(p.xz);
    const g = s.deckSize.mul(0.05);
    const y = this.heapsAt(p.xz.add(kt(g, 0)));
    const M = this.heapsAt(p.xz.add(kt(0, g)));
    const b = Nt(
      U(w.sub(y).mul(s.deckDepth).div(g), 1, w.sub(M).mul(s.deckDepth).div(g)),
    );
    const A = this.air.sun;
    const v = W(A.y, 0.02);
    let k = F(0);
    for (const ot of [0.04, 0.12, 0.3]) {
      const lt = p.add(A.mul(s.deckSize.mul(ot)));
      k = k.add(W(this.deckAt(lt.xz).sub(lt.y), 0).div(s.deckDepth));
    }
    const z = Ft(k.mul(-4).mul(s.deckShade));
    const S = this.boardSize;
    const I = this.boardBase.mul(0.5);
    const T = p.xz.add(A.xz.mul(I.sub(p.y).div(v)));
    const P = S.mul(0.012);
    const j = (ot, lt) =>
      R(lt.negate(), lt, ot.x)
        .mul(R(lt.negate(), lt, S.sub(ot.x)))
        .mul(R(lt.negate(), lt, ot.y))
        .mul(R(lt.negate(), lt, S.sub(ot.y)));
    const H = F(1).sub(
      j(T, P)
        .mul(s.boardShadow)
        .mul(R(0, 0.06, A.y)),
    );
    const L = this.shade ? this.shade(p) : F(1);
    const C = this.boardBase.sub(p.y);
    const q = j(p.xz, C.mul(0.8)).mul(0.55);
    const O = N(0.44999999999999996, 1, w)
      .mul(F(1).sub(q))
      .mul(N(0.75, 1, b.y));
    const D = pe(b, A).mul(0.8).add(0.2).max(0);
    const B = pe(e, A).max(0);
    const $ = Rs(B, 8).mul(F(1).sub(w).mul(0.6).add(0.4));
    const G = 0.9 / Math.PI;
    const V = this.sunLight
      .mul(D.add($.mul(1.5)))
      .mul(z)
      .mul(H)
      .mul(L);
    const J = this.skyUp.mul(Math.PI).mul(O);
    const Q = V.add(J).mul(G);
    const { through: Y, light: ct } = this.aerial(t, p, s.deckAir);
    const it = Q.mul(Y).add(ct);
    const Z = R(45000, 140000, d);
    const mt = N(it, this.skyAt(e), Z);
    n.assign(et(a, N(mt, i, R(-0.03, -0.004, e.y)), i));
    return n;
  }
  dispose() {
    var t;
    this.disposed = true;
    this.noise.dispose();
    this.panorama.dispose();
    if ((t = this.envTarget) != null) {
      t.dispose();
    }
    this.pmrem.dispose();
    this.quad.material.dispose();
    this.air.dispose();
  }
}
function ih(o, t, e) {
  const s = t.air;
  const n = t.uniforms;
  const a = () => {
    t.refresh();
    e();
  };
  o.section("sky", "Backdrop", true)
    .bind(t.settings, "backdrop", {
      label: "backdrop",
      doc: "What’s round the board: clouds (a sea of cloud far below), sky, or plain.",
      change: () => t.redo(),
    })
    .bind(t.settings, "sunShown", {
      label: "sun in the black",
      doc: "The sun’s disc in the plain backdrop (the moon’s by night), and the stars by night.",
      change: () => t.redo(),
    })
    .bind(t.settings, "plain", {
      label: "plain colour",
      doc: "The plain backdrop’s colour.",
      change: e,
    })
    .uniform(
      n.deckTop,
      "cloud sea top",
      {
        min: -4000,
        max: -300,
        step: 10,
      },
      {
        doc: "How far under the board’s sea level the sea of cloud’s tops are (m).",
      },
    )
    .uniform(
      n.deckDepth,
      "cloud sea heaps",
      {
        min: 0,
        max: 1200,
        step: 10,
      },
      {
        doc: "How deep the sea of cloud’s heaps go (m).",
      },
    )
    .uniform(
      n.deckSize,
      "cloud sea size",
      {
        min: 300,
        max: 6000,
        step: 10,
      },
      {
        doc: "How big the sea of cloud’s heaps are across (m).",
      },
    )
    .uniform(
      n.deckCover,
      "cloud sea cover",
      {
        min: 0,
        max: 1,
        step: 0.01,
      },
      {
        doc: "How much of the sea below is cloud (0: none, 1: all).",
      },
    )
    .uniform(
      n.deckAir,
      "cloud sea air",
      {
        min: 0,
        max: 10,
        step: 0.05,
      },
      {
        doc: "The air down to the sea of cloud, × the air on the board.",
      },
    )
    .uniform(
      n.deckDrift,
      "cloud sea drift",
      {
        min: 0,
        max: 60,
        step: 0.5,
      },
      {
        doc: "How fast the sea of cloud drifts (m/s).",
      },
    )
    .uniform(
      n.deckShade,
      "cloud sea shade",
      {
        min: 0,
        max: 1,
        step: 0.01,
      },
      {
        doc: "How deep the shade between the sea of cloud’s heaps is.",
      },
    )
    .uniform(
      n.boardShadow,
      "board shadow",
      {
        min: 0,
        max: 1,
        step: 0.01,
      },
      {
        doc: "How dark the board’s shadow on the sea of cloud is.",
      },
    )
    .uniform(
      n.stars,
      "stars",
      {
        min: 0,
        max: 4,
        step: 0.05,
      },
      {
        doc: "How bright the stars are by night.",
      },
    );
  o.section("sky", "Air", true)
    .uniform(
      s.rayleigh,
      "rayleigh",
      {
        min: 0,
        max: 4,
        step: 0.01,
      },
      {
        doc: "The air’s Rayleigh scattering (the sky’s blue), × Earth’s.",
        change: a,
      },
    )
    .uniform(
      s.haze,
      "haze",
      {
        min: 0,
        max: 8,
        step: 0.01,
      },
      {
        doc: "The air’s haze (Mie scattering), × Earth’s.",
        change: a,
      },
    )
    .uniform(
      s.ozone,
      "ozone",
      {
        min: 0,
        max: 5,
        step: 0.01,
      },
      {
        doc: "Ozone, × Earth’s: takes the orange out of the sky overhead at dusk.",
        change: a,
      },
    )
    .uniform(
      s.forward,
      "haze forward",
      {
        min: 0,
        max: 0.95,
        step: 0.01,
      },
      {
        doc: "How much the haze scatters forward (Mie g): the glow round the sun.",
        change: a,
      },
    )
    .uniform(
      s.altitude,
      "eye altitude",
      {
        min: 0,
        max: 10,
        step: 0.05,
      },
      {
        doc: "How high in the air (km) the sky and the light are seen from.",
        change: a,
      },
    )
    .uniform(
      s.cirrus,
      "high cloud",
      {
        min: 0,
        max: 1,
        step: 0.01,
      },
      {
        doc: "How much high cirrus there is in the sky.",
        change: a,
      },
    )
    .uniform(
      s.discSize,
      "sun size",
      {
        min: 0.002,
        max: 0.05,
        step: 0.001,
      },
      {
        doc: "The sun’s disc (half its width across the sky, radians).",
      },
    )
    .uniform(
      n.airAmount,
      "air amount",
      {
        min: 0,
        max: 8,
        step: 0.05,
      },
      {
        doc: "The air between things on the board, × the real air as far as they are.",
      },
    )
    .uniform(
      n.groundKm,
      "board altitude",
      {
        min: 0,
        max: 5,
        step: 0.05,
      },
      {
        doc: "How high the board stands over the sea (km): the air’s thinner higher.",
      },
    )
    .uniform(
      n.lowHaze,
      "low haze",
      {
        min: 0,
        max: 20,
        step: 0.1,
      },
      {
        doc: "A haze lying low over the board, in its valleys, × Earth’s haze.",
      },
    )
    .uniform(
      n.lowHazeHeight,
      "low haze height",
      {
        min: 20,
        max: 2000,
        step: 10,
      },
      {
        doc: "How high the low haze reaches (m, its scale height).",
      },
    )
    .uniform(
      n.fill,
      "sky in haze",
      {
        min: 0,
        max: 3,
        step: 0.05,
      },
      {
        doc: "The sky’s own light in the haze (light scattered more than once), × the sun’s.",
      },
    );
  o.section("sky", "Light", true)
    .bind(t.settings, "sun", {
      label: "sun",
      range: {
        min: 0,
        max: 10,
        step: 0.05,
      },
      doc: "The sun’s light on the board at its brightest (three’s intensity).",
      change: a,
    })
    .bind(t.settings, "moon", {
      label: "moon",
      range: {
        min: 0,
        max: 1,
        step: 0.01,
      },
      doc: "The moon’s light by night, as a share of the sun’s.",
      change: a,
    })
    .bind(t.settings, "sky", {
      label: "sky light",
      range: {
        min: 0,
        max: 3,
        step: 0.01,
      },
      doc: "The sky’s light on the board, × the air’s own.",
      change: a,
    })
    .bind(t.settings, "bounce", {
      label: "land light",
      range: {
        min: 0,
        max: 3,
        step: 0.01,
      },
      doc: "The light up off the land onto what faces down.",
      change: a,
    })
    .bind(t.settings, "lean", {
      label: "sun lean",
      range: {
        min: -6,
        max: 6,
        step: 0.01,
      },
      doc: "How far north the sun’s ring is tipped (atan of it: 0 overhead at noon, 1 45° high, 3 a low winter sun). The day arc’s horizon gates tip it too.",
      change: e,
    })
    .bind(t.settings, "turn", {
      label: "sun turn",
      range: {
        min: -180,
        max: 180,
        step: 1,
      },
      doc: "Which way the sun rises: its east-to-west way turned (degrees).",
      change: e,
    })
    .uniform(
      n.exposure,
      "exposure",
      {
        min: 0.1,
        max: 4,
        step: 0.01,
      },
      {
        doc: "The picture’s exposure.",
      },
    )
    .bind(t.settings, "adapt", {
      label: "adapt",
      range: {
        min: 0,
        max: 1,
        step: 0.01,
      },
      doc: "How much the exposure follows the light (dusk and night lifted towards the day’s).",
      change: e,
    })
    .bind(t.settings, "duskFill", {
      label: "dusk fill",
      range: {
        min: 0,
        max: 8,
        step: 0.05,
      },
      doc: "More of the sky’s light on the board at dusk (and half as much by night).",
      change: e,
    })
    .bind(t.settings, "lift", {
      label: "night lift",
      range: {
        min: 1,
        max: 20,
        step: 0.1,
      },
      doc: "The most the exposure’s lifted by, by night.",
      change: e,
    });
}
const rh = 0.6180339887498949;
const Bi = 0.85;
const cc = 3;
const pa = 160;
function ch(o, t, e, s) {
  const n = new Rn(o * 7919 + 13);
  const a = e / 2;
  const i = Math.round((t * s * s) / (Math.PI * a * a));
  const r = [];
  for (let c = 0; c < i; c++) {
    const l = n.range(0, s);
    const h = n.range(0, s);
    const d = a * n.range(0.55, 1.45);
    const u = Math.min(1, (d / a) * n.range(0.45, 0.85));
    const f = [[0, 0, d * 0.7, u]];
    const m = n.int(3, 6);
    for (let g = 0; g < m; g++) {
      const y = n.range(0, Math.PI * 2);
      const M = d * n.range(0.3, 0.65);
      f.push([
        Math.cos(y) * M,
        Math.sin(y) * M,
        d * n.range(0.3, 0.55),
        u * n.range(0.35, 0.8),
      ]);
    }
    const p = f.length;
    for (let g = 0; g < p * 2; g++) {
      const [y, M, b, A] = f[n.int(0, p - 1)];
      const v = n.range(0, Math.PI * 2);
      const k = b * n.range(0.1, 0.7);
      f.push([
        y + Math.cos(v) * k,
        M + Math.sin(v) * k,
        b * n.range(0.25, 0.45),
        Math.min(1, A * n.range(0.95, 1.2)),
      ]);
    }
    let w = 0;
    for (const [g, y, M] of f) {
      w = Math.max(w, Math.hypot(g, y) + M);
    }
    r.push({
      x: l,
      z: h,
      r: d,
      extent: w,
      lobes: f,
      fed: false,
      used: 0,
    });
  }
  return r;
}
function lh(o) {
  return {
    data: new Uint8Array(o * o * 4),
    whole: new Float32Array(o * o * 4),
    touched: [],
    owned: new Float32Array(o * o).fill(-1),
    cover: new Float32Array(o * o),
    tall: new Float32Array(o * o),
  };
}
function hh(o, t, e, s) {
  const { data: n, whole: a, owned: i, cover: r, tall: c } = t;
  const l = new Set(t.touched);
  for (const u of t.touched) {
    i[u] = -1;
    r[u] = 0;
    c[u] = 0;
    n[u * 4] = 0;
    n[u * 4 + 1] = 0;
    a[u * 4] = 0;
    a[u * 4 + 1] = 0;
    a[u * 4 + 2] = 0;
  }
  const h = s / e;
  for (const u of o) {
    if (!u.fed) {
      continue;
    }
    const f = u.extent + cc * h;
    const m = Math.ceil(f / h);
    const p = Math.floor(u.x / h);
    const w = Math.floor(u.z / h);
    for (let g = -m; g <= m; g++) {
      for (let y = -m; y <= m; y++) {
        const M = (((p + y) % e) + e) % e;
        const b = (((w + g) % e) + e) % e;
        const A = (p + y + 0.5) * h - u.x;
        const v = (w + g + 0.5) * h - u.z;
        const k = Math.hypot(A, v);
        if (k > f) {
          continue;
        }
        let z = 0;
        let S = 0;
        for (const [P, j, H, L] of u.lobes) {
          const C = Math.hypot(A - P, v - j) / H;
          if (C >= 1) {
            continue;
          }
          const q = 1 - C * C;
          z = Math.max(z, q ** 1.5);
          S = Math.max(S, L * Math.sqrt(q));
        }
        const I = b * e + M;
        l.add(I);
        const T = z > 0 ? 1 + z : 1 - k / f;
        if (T > i[I]) {
          i[I] = T;
          a[I * 4] = -A;
          a[I * 4 + 1] = -v;
          a[I * 4 + 2] = u.extent;
        }
        if (!(z <= 0)) {
          r[I] = Math.max(r[I], z);
          c[I] = Math.max(c[I], S);
        }
      }
    }
  }
  const d = [...l];
  for (const u of d) {
    n[u * 4] = Math.round(Math.min(1, r[u]) * 255);
    n[u * 4 + 1] = Math.round(Math.min(1, c[u]) * 255);
  }
  t.touched = d.filter((u) => i[u] > -1);
  return d;
}
class uh {
  constructor(t, e, s) {
    x(this, "rng");
    x(this, "next", null);
    x(this, "turn", 0);
    x(this, "across", 0);
    x(this, "perCloud");
    this.clouds = t;
    this.wrap = e;
    this.rng = new Rn(s * 104729 + 7);
    this.across = this.rng.next();
    this.perCloud = t.length ? (e * e) / t.length : Infinity;
  }
  prime(t, e) {
    for (const r of this.clouds) {
      r.fed = false;
    }
    this.next = null;
    const { dx: s, dz: n } = this.way(e);
    const a = e.board * 2 + this.reachMost() * 4;
    const i = 50;
    for (let r = a; r >= 0; r -= i) {
      this.step(
        {
          x: t.x - s * r,
          y: t.y - n * r,
        },
        e,
      );
    }
  }
  way(t) {
    const e = (t.wind * Math.PI) / 180;
    const s = t.speed < 0 ? -1 : 1;
    return {
      dx: Math.cos(e) * s,
      dz: Math.sin(e) * s,
    };
  }
  reachMost() {
    let t = 0;
    for (const e of this.clouds) {
      t = Math.max(t, e.extent);
    }
    return t;
  }
  placed(t, e, s) {
    const n = this.wrap;
    const a = t.x + e.x - s;
    const i = t.z + e.y - s;
    return {
      x: a - n * Math.round(a / n) + s,
      z: i - n * Math.round(i / n) + s,
    };
  }
  crossing(t, e, s, n, a) {
    const i = s / 2;
    const r = i - t * a;
    const c = i + t * n;
    let l = -Infinity;
    let h = Infinity;
    for (const [d, u] of [
      [r, n],
      [c, a],
    ]) {
      if (Math.abs(u) < 0.000001) {
        if (d < e || d > s - e) {
          return null;
        }
        continue;
      }
      const f = (e - d) / u;
      const m = (s - e - d) / u;
      l = Math.max(l, Math.min(f, m));
      h = Math.min(h, Math.max(f, m));
    }
    if (l < h) {
      return [l, h];
    } else {
      return null;
    }
  }
  apart(t, e) {
    const s = this.wrap;
    let n = Math.abs(t.x - e.x) % s;
    let a = Math.abs(t.z - e.z) % s;
    n = Math.min(n, s - n);
    a = Math.min(a, s - a);
    return Math.hypot(n, a);
  }
  step(t, e) {
    const s = e.board;
    const n = s / 2;
    const { dx: a, dz: i } = this.way(e);
    const r = this.wrap / 256;
    let c = false;
    const l = [];
    for (const m of this.clouds) {
      if (!m.fed) {
        continue;
      }
      const p = this.placed(m, t, n);
      const w = p.x - n;
      const g = p.z - n;
      const y = Math.min(p.x, s - p.x, p.z, s - p.z);
      const M = w * a + g * i;
      const b = -w * i + g * a;
      const A = y >= m.extent - pa;
      const v = A ? null : this.crossing(b, m.extent - pa, s, a, i);
      const k = !!v && M < v[1];
      l.push({
        c: m,
        m: p,
        along: M,
        across: b,
        seen: A,
        coming: k,
      });
    }
    const h = l.filter((m) => m.seen);
    const d = (m, p) =>
      h.every((w) => this.apart(m, w.m) >= p + w.c.extent + cc * 2 * r);
    for (const m of l) {
      if (!m.seen && !m.coming) {
        if (d(m.m, m.c.extent)) {
          m.c.fed = false;
          c = true;
        }
      }
    }
    const u = l.filter((m) => m.c.fed && (m.seen || m.coming));
    const f = n * (Math.abs(a) + Math.abs(i));
    for (let m = 0; m < 8; m++) {
      const p = this.clouds.filter((P) => !P.fed);
      if (!p.length) {
        break;
      }
      const w = p.reduce((P, j) => (j.used < P.used ? j : P));
      const g = w.extent - pa;
      const y = Math.max(f - w.extent, r);
      const M = u.reduce((P, j) => (!P || j.along < P.along ? j : P), null);
      if (!this.next || !this.crossing(this.next.across, g, s, a, i)) {
        this.next = this.drawNext(y, g, s, a, i);
      }
      if (!this.next) {
        break;
      }
      const { gap: b, across: A } = this.next;
      const v = this.crossing(A, g, s, a, i)[0] - r;
      const k = M ? M.along - b : Infinity;
      if (k < -(f + 500)) {
        break;
      }
      let z = Math.min(k, v);
      const S = (P) => ({
        x: n - A * i + P * a,
        z: n + A * a + P * i,
      });
      for (let P = 0; P < 6 && !d(S(z), w.extent); P++) {
        z -= w.extent;
      }
      const I = S(z);
      if (!d(I, w.extent)) {
        break;
      }
      const T = this.wrap;
      w.x = (((I.x - t.x) % T) + T) % T;
      w.z = (((I.z - t.y) % T) + T) % T;
      w.fed = true;
      w.used = ++this.turn;
      c = true;
      u.push({
        c: w,
        m: I,
        along: z,
        across: A,
        seen: false,
        coming: true,
      });
      this.next = null;
    }
    return c;
  }
  drawNext(t, e, s, n, a) {
    const i =
      (this.perCloud / Math.max(t * 2 * Bi, 1)) * this.rng.range(0.75, 1.25);
    for (let r = 0; r < 6; r++) {
      this.across = (this.across + rh) % 1;
      const c = (this.across * 2 - 1) * t * Bi;
      if (this.crossing(c, e, s, n, a)) {
        return {
          gap: i,
          across: c,
        };
      }
    }
    return null;
  }
}
const Ze = 14000;
const lc = Ze;
const an = 256;
const yo = 60;
class Yo {
  constructor(t, e, s = null) {
    x(this, "volume");
    x(this, "settings", {
      on: true,
      cover: 0.18,
      size: 1320,
      seed: 7,
      wind: 35,
      speed: 9,
    });
    x(this, "uniforms", {
      base: E(390),
      depth: E(240),
      billows: E(560),
      skin: E(0.45),
      shadow: E(0.85),
      eyeClear: E(90),
      overClear: E(0.75),
      clearNear: E(120),
      clearFar: E(520),
      clearUnder: E(80),
      bright: E(0.8),
      aired: E(1),
      edgeFade: E(1200),
      baseSoft: E(0.5),
    });
    x(this, "weather", {
      cover: E(1),
      light: 1,
    });
    x(this, "stage");
    x(this, "sky");
    x(this, "feed");
    x(this, "paint", lh(an));
    x(this, "wholeHalf", new Uint16Array(an * an * 4));
    x(this, "map");
    x(this, "mapNode");
    x(this, "wholeMap");
    x(this, "wholeNode");
    x(this, "travelled", E(new Kt()));
    x(this, "boardSize", E(4800));
    x(this, "eye");
    x(this, "world");
    x(this, "projectionInverse");
    x(this, "forShadow", false);
    x(this, "glow", null);
    x(this, "picture", null);
    x(this, "marchedSize", E(new Kt(1, 1)));
    x(this, "shown", E(0));
    x(this, "onMarched", () => {});
    x(this, "disposeHistory", () => {});
    x(this, "lastLook", new _());
    x(this, "lastEye", new _());
    x(this, "viewProjection", new vs());
    x(this, "air");
    x(this, "untraced", new c0());
    x(this, "traced", Gt(this.untraced));
    x(this, "tracedCover", Gt(this.untraced));
    x(this, "tracedGain", E(1));
    x(this, "tracedRicher", E(1));
    x(this, "tracedAir", E(1));
    x(this, "tracedOver", E(1));
    x(this, "tracedShade", E(0.8));
    x(this, "backdrop", E(new Wt(0, 0, 0)));
    x(this, "tracing", false);
    x(this, "over", null);
    x(this, "depths", null);
    x(this, "field", (t, e) => {
      const s = this.uniforms;
      const n = t.xz.sub(this.travelled);
      const a = this.mapNode.sample(n.div(Ze)).level(F(0));
      const i = s.base.add(s.depth.mul(W(a.g, 0.08)));
      const r = t.y.sub(s.base).div(W(i.sub(s.base), 1));
      const c = R(0, W(s.baseSoft, 0.005), r).mul(le(F(1).sub(r.mul(r)), 0, 1));
      const l = this.wholeAt(t, n);
      const h = a.r.mul(c).mul(this.weather.cover);
      const d = U(n.x, t.y.sub(e.mul(1.5)), n.y);
      return {
        cover: h,
        size: s.billows,
        at: d,
        skin: s.skin,
        thickness: this.forShadow ? l : l.mul(this.clearing(t)),
      };
    });
    this.air = s;
    this.stage = t;
    this.sky = e;
    this.eye = E(t.camera.position);
    this.world = E(t.camera.matrixWorld);
    this.projectionInverse = E(t.camera.projectionMatrixInverse);
    this.map = Yo.made(this.paint.data, Tn);
    this.wholeMap = Yo.made(this.wholeHalf, Hs);
    this.lay();
    this.mapNode = Gt(this.map);
    this.mapNode.mergeable = false;
    this.wholeNode = Gt(this.wholeMap);
    this.wholeNode.mergeable = false;
    this.traced.mergeable = false;
    this.tracedCover.mergeable = false;
    this.volume = new T0(this.field, {
      steps: 64,
      reach: 40000,
      nearStep: 12,
      grow: 0.0016,
      fill: true,
      hazeCentre: new _(0, -10000000, 0),
      hazeRadius: 1,
    });
    const n = this.volume;
    n.density.value = 0.05;
    n.selfShade.value = 3;
    n.warp.value = 0.1;
    n.haze.value = 0;
    n.fog.value = 0;
    this.fit(4800);
    e.shade = (a) => this.shadowAt(a);
    e.redo();
    this.compose();
  }
  setTrace(t, e = null, s = null) {
    if (t !== this.tracing || e !== this.over || s !== this.depths) {
      this.tracing = t;
      this.over = t ? e : null;
      this.depths = t ? s : null;
      if (!t) {
        this.traced.value = this.untraced;
        this.tracedCover.value = this.untraced;
      }
      this.compose();
    }
  }
  depthsOf(t) {
    if (!this.tracing || !this.depths) {
      return t;
    } else {
      return wi(this.depths, this.stage.camera);
    }
  }
  fit(t) {
    this.boardSize.value = t;
    const e = this.uniforms;
    this.volume.setBounds(
      new _(-yo, e.base.value - 20, -yo),
      new _(t + yo, e.base.value + e.depth.value + 40, t + yo),
    );
    this.volume.floor.value = e.base.value;
    this.volume.crown.value = e.base.value + e.depth.value;
  }
  get maps() {
    return {
      cover: this.map,
      whole: this.wholeMap,
    };
  }
  redo() {
    this.lay();
    this.fit(this.boardSize.value);
  }
  lay() {
    const t = this.settings;
    this.feed = new uh(ch(t.seed, t.cover, t.size, Ze), Ze, t.seed);
    this.feed.prime(this.travelled.value, this.feedView());
    this.paintMaps();
  }
  feedView() {
    return {
      board: this.boardSize.value,
      edgeFade: this.uniforms.edgeFade.value,
      wind: this.settings.wind,
      speed: this.settings.speed,
    };
  }
  paintMaps() {
    const t = hh(this.feed.clouds, this.paint, an, Ze);
    const e = this.paint.whole;
    const s = this.wholeHalf;
    for (const n of t) {
      for (let a = 0; a < 3; a++) {
        const i = Math.max(-60000, Math.min(60000, e[n * 4 + a]));
        s[n * 4 + a] = Xn.toHalfFloat(i);
      }
    }
    this.map.needsUpdate = true;
    this.wholeMap.needsUpdate = true;
  }
  static made(t, e) {
    const s = new Hn(t, an, an, Ys, e);
    s.wrapS = In;
    s.wrapT = In;
    s.minFilter = ye;
    s.magFilter = ye;
    s.generateMipmaps = false;
    s.needsUpdate = true;
    return s;
  }
  wholeAt(t, e) {
    const s = this.wholeNode.sample(e.div(Ze)).level(F(0));
    const n = t.xz.add(s.xy);
    const a = this.boardSize;
    const i = ft(ft(n.x, a.sub(n.x)), ft(n.y, a.sub(n.y)));
    const r = s.z;
    const c = W(this.uniforms.edgeFade, r.add(200));
    return R(r, c, i);
  }
  coverAt(t) {
    const e = t.sub(this.travelled);
    return this.mapNode
      .sample(e.div(Ze))
      .level(F(0))
      .r.mul(this.weather.cover)
      .mul(this.volume.presence);
  }
  clearing(t) {
    const e = this.uniforms;
    const s = ce(t.sub(this.eye));
    const n = R(e.eyeClear.mul(0.35), e.eyeClear, s);
    const a = R(0, W(e.clearUnder, 1), this.eye.y.sub(t.y));
    const i = F(1).sub(R(e.clearNear, e.clearFar, s));
    const r = n.mul(F(1).sub(a.mul(i).mul(e.overClear)));
    return r.mul(r);
  }
  shadowAt(t) {
    return Ve(() => {
      const e = this.uniforms;
      const s = this.volume;
      const n = W(s.sun.y, 0.06);
      const a = F(0).toVar();
      this.forShadow = true;
      for (const c of [0.15, 0.42]) {
        const l = e.base.add(e.depth.mul(c));
        const h = t.add(s.sun.mul(l.sub(t.y).div(n)));
        a.addAssign(s.cloudAt(h, null));
      }
      this.forShadow = false;
      const i = Ft(a.mul(s.density).mul(e.billows).mul(-0.6));
      const r = N(F(1), i, e.shadow.mul(this.shown)).toVar();
      ts(t.y.greaterThan(e.base), () => {
        r.assign(1);
      });
      return r;
    })();
  }
  setOn(t) {
    this.settings.on = t;
    this.shown.value = t ? 1 : 0;
    this.compose();
  }
  update(t) {
    const e = this.settings;
    if (!e.on) {
      return;
    }
    const s = (e.wind * Math.PI) / 180;
    this.travelled.value.x += Math.cos(s) * e.speed * t;
    this.travelled.value.y += Math.sin(s) * e.speed * t;
    const n = this.travelled.value;
    if (Math.abs(n.x) > Ze * 8) {
      n.x -= Math.sign(n.x) * Ze * 8;
    }
    if (Math.abs(n.y) > Ze * 8) {
      n.y -= Math.sign(n.y) * Ze * 8;
    }
    if (this.feed.step(n, this.feedView())) {
      this.paintMaps();
    }
    this.volume.update(t);
    const a = this.volume;
    const i = this.sky;
    const r = this.uniforms.bright.value * this.weather.light;
    const c =
      a.sun.value.angleTo(i.toSun) > 0.002 ||
      Math.abs(a.sunColour.value.x - i.sunLight.value.x * 0.32 * r) >
        0.0001 + a.sunColour.value.x * 0.01 ||
      Math.abs(a.skyUp.value.y - i.skyUp.value.y * 0.8 * r) >
        0.000001 + a.skyUp.value.y * 0.01;
    a.sun.value.copy(i.toSun);
    a.sunColour.value.copy(i.sunLight.value).multiplyScalar(r * 0.32);
    a.skyUp.value.copy(i.skyUp.value).multiplyScalar(r * 0.8);
    a.skyRound.value
      .copy(i.skyRound.value)
      .multiplyScalar(i.units.value * 0.6 * r);
    a.horizon.value.copy(i.skyRound.value).multiplyScalar(i.units.value);
    a.airReach.value = 45000 / Math.max(0.05, i.uniforms.airAmount.value);
    const l = this.stage.camera;
    a.lastViewProjection.value.copy(this.viewProjection);
    l.updateMatrixWorld();
    this.viewProjection.multiplyMatrices(
      l.projectionMatrix,
      l.matrixWorldInverse,
    );
    const h = l.getWorldDirection(new _());
    const d = h.angleTo(this.lastLook);
    const u =
      l.position.distanceTo(this.lastEye) / Math.max(l.position.length(), 1);
    this.lastLook.copy(h);
    this.lastEye.copy(l.position);
    const f = (d + u) * (this.marchedSize.value.y / 0.6);
    a.settle.value = c ? 0 : Math.max(0, Math.min(1, 1 - f / 40)) * 0.9;
    this.onMarched();
  }
  compose() {
    const { camera: t, renderer: e } = this.stage;
    const s = this.sky;
    this.shown.value = this.settings.on ? 1 : 0;
    this.disposeHistory();
    this.disposeHistory = () => {};
    this.onMarched = () => {};
    const n = this.picture;
    if (n) {
      this.glow = null;
      this.stage.setPost((a) => n(a));
      return;
    }
    if (!this.settings.on) {
      this.stage.setPost((a) => {
        const i = this.depthsOf(a);
        const r = this.sceneColour(a, i);
        const c = this.aired(r, i, e.samples);
        const l = mo(Mt(c.mul(s.exposureNow), 1));
        const h = yi(l, 0.18, 0.5, 1.5);
        this.glow = h;
        return Mt(l.rgb.add(h.rgb), 1);
      });
      return;
    }
    this.stage.setPost((a) => {
      var k;
      var z;
      var S;
      const i = this.depthsOf(a);
      const r = i.getTextureNode("depth");
      const c = new Ya(1, 1, {
        type: Hs,
      });
      const l = mo(I0(r, e.samples), null, null, {
        resolutionScale: 0.5,
        type: l0,
      });
      const h = mo(this.volume.march(l, t, null, Gt(c.texture)), null, null, {
        resolutionScale: 0.5,
      });
      let d = false;
      this.onMarched = () => {
        const I = h.renderTarget;
        if (!!I && !(I.width < 2)) {
          this.marchedSize.value.set(I.width, I.height);
          if (c.width !== I.width || c.height !== I.height) {
            c.setSize(I.width, I.height);
            e.initRenderTarget(c);
            d = false;
            this.volume.settle.value = 0;
            return;
          }
          if (d) {
            e.copyTextureToTexture(I.texture, c.texture);
          }
          d = true;
        }
      };
      this.disposeHistory = () => c.dispose();
      const u = tc(r, e.samples, t);
      const f = vi(h, l, t, this.marchedSize, u.near);
      const m = Ve(() => {
        const I = f.toVar();
        ts(u.farShare.greaterThan(0).and(u.farShare.lessThan(1)), () => {
          I.assign(vi(h, l, t, this.marchedSize, u.far, true));
        });
        return I;
      })();
      const p = F(1).sub(u.farShare);
      const w = p.mul(f.a).add(u.farShare.mul(m.a));
      const g = this.sceneColour(a, i);
      const y =
        ((z = (k = this.air) == null ? undefined : k.parts) == null
          ? undefined
          : z.call(k, r, e.samples)) ?? null;
      let M = f.rgb.mul(p).add(m.rgb.mul(u.farShare));
      let b;
      if (y && (S = this.air) != null && S.throughTo) {
        const I = this.air.throughTo(this.toLayer());
        const T = le(
          F(1)
            .sub(I)
            .div(W(F(1).sub(y.through), U(0.001))),
          0,
          1,
        );
        const P = this.uniforms.aired;
        M = M.mul(N(U(1), I, P)).add(y.light.mul(T).mul(P).mul(F(1).sub(w)));
        const j = this.tracing ? this.tracedAir : F(1);
        b = g
          .mul(N(U(1), y.through, j))
          .add(y.light.mul(j))
          .mul(w)
          .add(M);
      } else {
        b = this.aired(g, i, e.samples).mul(w).add(M);
      }
      b = b.mul(s.exposureNow);
      const A = mo(Mt(b, 1));
      const v = yi(A, 0.18, 0.5, 1.5);
      this.glow = v;
      return Mt(A.rgb.add(v.rgb), 1);
    });
  }
  toLayer() {
    const t = this.uniforms;
    const e = Nt(Ea(ws(), F(0.5), this.projectionInverse));
    const n = Nt(this.world.mul(Mt(e, 0)).xyz).y;
    const a = et(n.abs().lessThan(0.0001), F(0.0001), n);
    const i = t.base.sub(this.eye.y).div(a);
    const r = t.base.add(t.depth).sub(this.eye.y).div(a);
    const c = W(ft(i, r), 0);
    const l = W(W(i, r), c);
    return c.add(ft(l, c.add(6000))).mul(0.5);
  }
  aired(t, e, s) {
    if (!this.air) {
      return t;
    }
    const n = this.air.over(t, e.getTextureNode("depth"), s);
    if (this.tracing) {
      return N(t, n, this.tracedAir);
    } else {
      return n;
    }
  }
  sceneColour(t, e) {
    if (!this.tracing) {
      return t.getTextureNode("output").rgb;
    }
    const s = this.stage.scene.background;
    if (s instanceof Wt) {
      this.backdrop.value.copy(s);
    }
    const n = e.getTextureNode("depth");
    let a = Ve(() => {
      const i = n.size(wn(0));
      const r = ja(ws().mul(kt(i)));
      const c = n.load(r).level(wn(0)).r;
      const l = Ea(ws(), c, this.projectionInverse);
      const h = this.world.mul(Mt(l, 1)).xyz;
      const d = N(F(1), this.shadowAt(h), this.tracedShade);
      const u = le(this.tracedCover.sample(ws()).a, 0, 1);
      const f = this.traced
        .sample(ws())
        .rgb.div(W(u, 0.0001))
        .mul(this.tracedGain)
        .mul(d);
      const m = pe(f, U(0.2126, 0.7152, 0.0722));
      const p = W(N(U(m), f, this.tracedRicher), U(0));
      return N(this.backdrop, p, u);
    })();
    if (this.over) {
      const i = wi(this.over, this.stage.camera).getTextureNode("output");
      const r = this.tracedOver;
      a = a.mul(F(1).sub(i.a.mul(r))).add(i.rgb.mul(r));
    }
    return a;
  }
  dispose() {
    this.disposeHistory();
    this.volume.dispose();
    this.map.dispose();
    this.wholeMap.dispose();
  }
}
function dh(o, t, { wind: e = true } = {}) {
  const s = t.uniforms;
  const n = t.volume;
  const a = () => t.redo();
  const i = o
    .section("sky", "Clouds", true)
    .bind(t.settings, "on", {
      label: "cumulus",
      doc: "Whether there are cumulus over the board (off: no march, no shadows).",
      change: () => t.setOn(t.settings.on),
    })
    .bind(t.settings, "cover", {
      label: "cover",
      range: {
        min: 0,
        max: 0.6,
        step: 0.01,
      },
      doc: "How much of the sky has cumulus in it.",
      change: a,
    })
    .bind(t.settings, "size", {
      label: "size",
      range: {
        min: 200,
        max: 3000,
        step: 10,
      },
      doc: "How big a cumulus is across (m).",
      change: a,
    })
    .bind(t.settings, "seed", {
      label: "seed",
      range: {
        min: 1,
        max: 999,
        step: 1,
      },
      doc: "Which clouds: each seed its own.",
      change: a,
    })
    .uniform(
      s.base,
      "base",
      {
        min: 300,
        max: 4000,
        step: 10,
      },
      {
        doc: "How high their flat bases are (m, over the board’s sea level).",
        change: a,
      },
    )
    .uniform(
      s.depth,
      "height",
      {
        min: 100,
        max: 3000,
        step: 10,
      },
      {
        doc: "How high the tallest climb over their bases (m).",
        change: a,
      },
    )
    .uniform(
      s.billows,
      "billows",
      {
        min: 50,
        max: 1500,
        step: 5,
      },
      {
        doc: "How big their billows are (m).",
      },
    )
    .uniform(
      s.skin,
      "billowing",
      {
        min: 0,
        max: 1,
        step: 0.01,
      },
      {
        doc: "How far the billows eat into each cumulus (0: smooth heaps; 1: all billows).",
      },
    )
    .uniform(
      n.density,
      "density",
      {
        min: 0.002,
        max: 0.2,
        step: 0.001,
      },
      {
        doc: "How dense they are (per metre).",
      },
    )
    .uniform(
      n.presence,
      "presence",
      {
        min: 0,
        max: 1,
        step: 0.01,
      },
      {
        doc: "How much of them there is: less, and they shrink to their cores.",
      },
    )
    .uniform(
      s.bright,
      "brightness",
      {
        min: 0,
        max: 3,
        step: 0.01,
      },
      {
        doc: "How bright their sunlit sides are, × the sun’s.",
      },
    )
    .uniform(
      n.selfShade,
      "self shade",
      {
        min: 0,
        max: 8,
        step: 0.05,
      },
      {
        doc: "How grey their sides away from the sun go, × their thickness towards it (1: the planet’s).",
      },
    )
    .uniform(
      n.warp,
      "strands",
      {
        min: 0,
        max: 1,
        step: 0.01,
      },
      {
        doc: "How far their billows are warped (sheared into strands): 0 keeps them round; the planet’s is 0.7.",
      },
    )
    .uniform(
      s.shadow,
      "shadow",
      {
        min: 0,
        max: 1,
        step: 0.01,
      },
      {
        doc: "How dark their shadows on the land are.",
      },
    )
    .uniform(
      s.aired,
      "air over",
      {
        min: 0,
        max: 1,
        step: 0.01,
      },
      {
        doc: "How much of the board’s air volume lies over them, as over the land as far (0: none).",
      },
    )
    .uniform(
      s.edgeFade,
      "edge fade",
      {
        min: 0,
        max: 1200,
        step: 10,
      },
      {
        doc: "A cloud whose middle is nearer an edge than this (m) thins away as a whole, gone before any of it hangs over the black.",
      },
    )
    .uniform(
      s.baseSoft,
      "soft bases",
      {
        min: 0,
        max: 0.5,
        step: 0.01,
      },
      {
        doc: "How soft their flat bases are, a share of each one’s height (0: cut flat).",
      },
    );
  if (e) {
    i.bind(t.settings, "wind", {
      label: "wind from",
      range: {
        min: -180,
        max: 180,
        step: 1,
      },
      doc: "Which way the wind carries them (degrees round from the board’s x).",
    }).bind(t.settings, "speed", {
      label: "wind speed",
      range: {
        min: 0,
        max: 60,
        step: 0.5,
      },
      doc: "How fast they drift (m/s).",
    });
  }
  i.uniform(
    s.eyeClear,
    "clear round eye",
    {
      min: 0,
      max: 600,
      step: 5,
    },
    {
      doc: "Within this of the eye (m) cloud thins away: the camera in a cloud sees out.",
    },
  )
    .uniform(
      s.overClear,
      "clear from over",
      {
        min: 0,
        max: 1,
        step: 0.01,
      },
      {
        doc: "From over them, how much of the cloud under the eye and near it thins, so the land shows (0: none).",
      },
    )
    .uniform(
      s.clearNear,
      "clear near",
      {
        min: 0,
        max: 3000,
        step: 10,
      },
      {
        doc: "From over them, cloud under the eye nearer than this (m) thins all the way to clear from over.",
      },
    )
    .uniform(
      s.clearFar,
      "clear far",
      {
        min: 10,
        max: 5000,
        step: 10,
      },
      {
        doc: "From over them, cloud further than this (m) from the eye isn’t thinned.",
      },
    )
    .uniform(
      s.clearUnder,
      "clear under",
      {
        min: 1,
        max: 500,
        step: 1,
      },
      {
        doc: "How far under the eye (m) cloud must be to thin all the way; none level with it or over it.",
      },
    )
    .uniform(
      n.fill,
      "fitted steps",
      {
        min: 0,
        max: 1,
        step: 1,
      },
      {
        doc: "The march’s steps fitted to each view, so a long way through the layer reaches its far side (0: fixed steps, which ran out).",
      },
    );
  const r = t.glow;
  if (r) {
    o.section("sky", "Picture", false)
      .uniform(
        r.strength,
        "bloom",
        {
          min: 0,
          max: 2,
          step: 0.01,
        },
        {
          doc: "How much what’s brightest glows.",
        },
      )
      .uniform(
        r.radius,
        "bloom radius",
        {
          min: 0,
          max: 1,
          step: 0.01,
        },
        {
          doc: "How far the glow spreads.",
        },
      )
      .uniform(
        r.threshold,
        "bloom threshold",
        {
          min: 0,
          max: 4,
          step: 0.01,
        },
        {
          doc: "How bright a thing must be to glow.",
        },
      );
  }
}
const hc = 256;
const ys = [0, 0, 0, 0];
function fh(o, t, e) {
  const s = new Float32Array(o * o);
  const n = new Float32Array(t * t);
  const a = new Float32Array(t * t);
  for (let c = 0; c < t; c++) {
    for (let l = 0; l < t; l++) {
      const h = ze(l + e * 131, c - e * 71, ys)[0] * Math.PI * 2;
      n[c * t + l] = Math.cos(h);
      a[c * t + l] = Math.sin(h);
    }
  }
  const i = (c) => c * c * c * (c * (c * 6 - 15) + 10);
  const r = t / o;
  for (let c = 0; c < o; c++) {
    const l = (c + 0.5) * r;
    const h = Math.floor(l);
    const d = l - h;
    const u = i(d);
    const f = h % t;
    const m = (h + 1) % t;
    for (let p = 0; p < o; p++) {
      const w = (p + 0.5) * r;
      const g = Math.floor(w);
      const y = w - g;
      const M = i(y);
      const b = g % t;
      const A = (g + 1) % t;
      const v = (T, P, j) => n[T] * P + a[T] * j;
      const k = v(f * t + b, y, d);
      const z = v(f * t + A, y - 1, d);
      const S = v(m * t + b, y, d - 1);
      const I = v(m * t + A, y - 1, d - 1);
      s[c * o + p] = (k + (z - k) * M) * (1 - u) + (S + (I - S) * M) * u;
    }
  }
  return s;
}
function bs(o, t, e, s) {
  const n = new Float32Array(o * o);
  let a = 1;
  for (let i = 0; i < e; i++) {
    const r = t << i;
    if (r > o / 4) {
      break;
    }
    const c = fh(o, r, s + i * 17);
    for (let l = 0; l < n.length; l++) {
      n[l] += c[l] * a;
    }
    a *= 0.5;
  }
  return mh(n);
}
function mh(o) {
  let t = 0;
  for (const s of o) {
    t += s;
  }
  t /= o.length;
  let e = 0;
  for (const s of o) {
    e += (s - t) ** 2;
  }
  e = Math.sqrt(e / o.length) || 1;
  for (let s = 0; s < o.length; s++) {
    o[s] = Math.min(1, Math.max(0, 0.5 + (o[s] - t) / (e * 5)));
  }
  return o;
}
function ph(o, t, e) {
  const s = new Float32Array(o * o);
  const n = new Float32Array(o * o);
  const a = new Float32Array(t * t);
  const i = new Float32Array(t * t);
  for (let c = 0; c < t; c++) {
    for (let l = 0; l < t; l++) {
      ze(l + e * 53, c + e * 29, ys);
      a[c * t + l] = l + 0.1 + ys[0] * 0.8;
      i[c * t + l] = c + 0.1 + ys[1] * 0.8;
    }
  }
  const r = t / o;
  for (let c = 0; c < o; c++) {
    for (let l = 0; l < o; l++) {
      const h = (l + 0.5) * r;
      const d = (c + 0.5) * r;
      const u = Math.floor(h);
      const f = Math.floor(d);
      let m = Infinity;
      let p = Infinity;
      for (let w = -1; w <= 1; w++) {
        for (let g = -1; g <= 1; g++) {
          const y = u + g;
          const M = f + w;
          const b = ((y % t) + t) % t;
          const A = ((M % t) + t) % t;
          const v = a[A * t + b] + (y - b);
          const k = i[A * t + b] + (M - A);
          const z = Math.hypot(v - h, k - d);
          if (z < m) {
            p = m;
            m = z;
          } else if (z < p) {
            p = z;
          }
        }
      }
      s[c * o + l] = m;
      n[c * o + l] = p;
    }
  }
  return {
    f1: s,
    f2: n,
  };
}
function Mo(o, t, e, s, n) {
  const a = new Float32Array(o * o);
  const i = o / t;
  const r = s * i;
  for (let c = 0; c < t; c++) {
    for (let l = 0; l < t; l++) {
      ze(l + n * 97, c + n * 41, ys);
      if (ys[2] > e) {
        continue;
      }
      const h = (l + 0.2 + ys[0] * 0.6) * i;
      const d = (c + 0.2 + ys[1] * 0.6) * i;
      const u = r * (0.7 + ys[3] * 0.6);
      for (let f = Math.floor(d - u - 1); f <= d + u + 1; f++) {
        for (let m = Math.floor(h - u - 1); m <= h + u + 1; m++) {
          const p = Math.hypot(m + 0.5 - h, f + 0.5 - d) / u;
          if (p >= 1) {
            continue;
          }
          const w = ((m % o) + o) % o;
          const y = (((f % o) + o) % o) * o + w;
          a[y] = Math.max(a[y], Math.min(1, (1 - p) * 2.5));
        }
      }
    }
  }
  return a;
}
function Zn(o, t) {
  const e = new Uint8Array(t * t * 4);
  for (let n = 0; n < t * t; n++) {
    for (let a = 0; a < 4; a++) {
      e[n * 4 + a] = Math.round(Math.min(1, Math.max(0, o[a][n])) * 255);
    }
  }
  const s = new Hn(e, t, t, Ys, Tn);
  s.wrapS = In;
  s.wrapT = In;
  s.magFilter = ye;
  s.minFilter = h0;
  s.generateMipmaps = true;
  s.anisotropy = 8;
  s.needsUpdate = true;
  return s;
}
function gh(o = hc) {
  const t = bs(o, 4, 6, 1);
  const e = bs(o, 4, 6, 2);
  const { f1: s, f2: n } = ph(o, 16, 3);
  const a = new Float32Array(o * o);
  const i = new Float32Array(o * o);
  for (let w = 0; w < s.length; w++) {
    a[w] = Math.min(1, s[w] / 0.75);
    i[w] = Math.min(1, (n[w] - s[w]) / 0.6);
  }
  const r = Zn([t, e, a, i], o);
  const c = bs(o, 8, 5, 4);
  const l = new Float32Array(o * o);
  for (let w = 0; w < l.length; w++) {
    const g = Math.max(0, 1 - s[w] / 0.7);
    l[w] = c[w] * 0.6 + g * g * 0.4;
  }
  const h = new Float32Array(o * o);
  const d = new Float32Array(o * o);
  let u = 0.000001;
  for (let w = 0; w < o; w++) {
    for (let g = 0; g < o; g++) {
      const y = (A, v) => l[((v + o) % o) * o + ((A + o) % o)];
      const M = (y(g + 1, w) - y(g - 1, w)) * 0.5 * o;
      const b = (y(g, w + 1) - y(g, w - 1)) * 0.5 * o;
      h[w * o + g] = M;
      d[w * o + g] = b;
      u = Math.max(u, Math.abs(M), Math.abs(b));
    }
  }
  const f = 1 / (u * 0.33);
  for (let w = 0; w < h.length; w++) {
    h[w] = 0.5 + Math.max(-1, Math.min(1, h[w] * f)) * 0.5;
    d[w] = 0.5 + Math.max(-1, Math.min(1, d[w] * f)) * 0.5;
  }
  const m = Zn([h, d, l, new Float32Array(o * o)], o);
  const p = Zn(
    [
      Mo(o, 48, 0.55, 0.22, 5),
      Mo(o, 40, 0.5, 0.2, 6),
      Mo(o, 44, 0.4, 0.2, 7),
      Mo(o, 36, 0.6, 0.3, 8),
    ],
    o,
  );
  return {
    noise: r,
    relief: m,
    speckle: p,
  };
}
function bo(o) {
  const t = new Hn(new Uint8Array(o), 1, 1, Ys, Tn);
  t.wrapS = In;
  t.wrapT = In;
  t.magFilter = ye;
  t.minFilter = ye;
  t.needsUpdate = true;
  return t;
}
const Ln = 128;
const xo = (o) => {
  const t = Gt(o);
  t.mergeable = false;
  return t;
};
const rt = {
  amount: E(0),
  cover: E(1),
  from: E(0.35),
  full: E(1),
  travelled: E(new Kt()),
  size: E(4800),
  edgeFade: E(1200),
  base: E(390),
  lean: E(new Kt()),
  light: E(new _(0.2, 0.21, 0.23)),
  time: E(0),
  veil: E(0.6),
  veilSize: E(260),
  wet: E(0),
  wetness: E(0.8),
  ripples: E(1),
  ringSize: E(2.4),
  splash: E(0.7),
  map: xo(bo([0, 0, 0, 255])),
  whole: xo(bo([0, 0, 0, 0])),
  noise: xo(bo([128, 128, 128, 255])),
  field: xo(bo([0, 0, 0, 255])),
};
let Nn = null;
const $o = {
  map: rt.map.value,
  whole: rt.whole.value,
  field: rt.field.value,
};
function of() {
  rt.amount.value = 0;
  rt.wet.value = 0;
  rt.map.value = $o.map;
  rt.whole.value = $o.whole;
  rt.field.value = $o.field;
}
function af() {
  if (Nn) {
    return Nn;
  }
  const o = bs(Ln, 3, 4, 71);
  const t = bs(Ln, 7, 3, 73);
  const e = new Float32Array(Ln * Ln).fill(0.5);
  Nn = Zn([o, t, e, e], Ln);
  rt.noise.value = Nn;
  return Nn;
}
function wh(o, t) {
  const e = rt.whole.sample(t.div(lc)).level(F(0));
  const s = o.add(e.xy);
  const n = rt.size;
  const a = ft(ft(s.x, n.sub(s.x)), ft(s.y, n.sub(s.y)));
  const i = e.z;
  return R(i, W(rt.edgeFade, i.add(200)), a);
}
function yh(o) {
  const t = o.sub(rt.travelled);
  return rt.map.sample(t.div(lc)).level(F(0)).r.mul(rt.cover).mul(wh(o, t));
}
const qi = 256;
class rf {
  constructor() {
    x(this, "target");
    x(this, "quad");
    this.target = new Ya(qi, qi, {
      type: Hs,
      depthBuffer: false,
    });
    const t = this.target.texture;
    t.minFilter = ye;
    t.magFilter = ye;
    t.wrapS = Pn;
    t.wrapT = Pn;
    t.generateMipmaps = false;
    const e = new so();
    const s = ws().mul(rt.size);
    const n = yh(s);
    const a = rt.noise.sample(s.sub(rt.travelled).div(rt.veilSize)).level(F(0));
    e.colorNode = U(
      R(rt.from, rt.full, n),
      R(0.6, 1.6, n),
      R(0.25, 0.75, a.r.mul(0.65).add(a.g.mul(0.35))),
    );
    this.quad = new Vr(e);
  }
  draw(t) {
    const e = t.getRenderTarget();
    t.setRenderTarget(this.target);
    this.quad.render(t);
    t.setRenderTarget(e);
    if (rt.field.value !== this.target.texture) {
      rt.field.value = this.target.texture;
    }
  }
  dispose() {
    if (rt.field.value === this.target.texture) {
      rt.field.value = $o.field;
    }
    this.target.dispose();
    this.quad.material.dispose();
  }
}
function ri(o) {
  return rt.field.sample(o.div(rt.size)).level(F(0));
}
function Mh(o) {
  return ri(o).r.mul(rt.amount);
}
function bh(o) {
  const t = F(0).toVar();
  const e = U(0).toVar();
  ts(rt.amount.greaterThan(0).and(o.y.lessThan(rt.base.add(60))), () => {
    const s = W(rt.base.sub(o.y), 0);
    const n = ri(o.xz.sub(rt.lean.mul(s)));
    const a = n.r.mul(rt.amount);
    ts(a.greaterThan(0.002), () => {
      const i = n.b;
      const r = F(1).sub(R(rt.base.sub(40), rt.base.add(60), o.y));
      t.assign(
        a
          .mul(N(F(0.3), F(1), i))
          .mul(r)
          .mul(rt.veil)
          .mul(0.001),
      );
      e.assign(rt.light.mul(F(1).sub(n.g.mul(0.35))));
    });
  });
  return {
    density: t,
    light: e,
  };
}
const uc = (o) =>
  Bt(Ut(kt(pe(o, kt(127.1, 311.7)), pe(o, kt(269.5, 183.3)))).mul(43758.5453));
const xh = 0.6;
function Di(o, t, e, s) {
  const n = o.div(t).add(kt(e * 0.37, e * 0.61));
  const a = ge(n);
  const i = Bt(n).sub(0.5);
  const r = uc(a.add(e * 17.13));
  const c = i.sub(r.sub(0.5).mul(0.3));
  const l = ce(c);
  const d = Bt(rt.time.mul(s).add(r.x.mul(5.7)).add(r.y.mul(3.1))).div(xh);
  const u = F(1).sub(R(0.92, 1, d));
  const f = l.sub(d.mul(0.3)).div(0.04);
  const m = Ut(f.mul(2.2)).mul(Ft(f.mul(f).negate()));
  const p = F(1).sub(ft(d, 1));
  const w = c.div(W(l, 0.0001)).mul(m.mul(p.mul(p)).mul(u));
  const g = Ft(l.div(0.045).pow(2).negate()).mul(F(1).sub(R(0, 0.12, d)));
  return U(w, g);
}
function kh(o, t) {
  return Ve(() => {
    const e = Mt(0).toVar();
    const s = t.toVar();
    ts(rt.amount.greaterThan(0), () => {
      const n = Mh(o);
      e.z.assign(n);
      const a = rt.ringSize;
      const i = a.mul(0.04);
      ts(n.greaterThan(0.002).and(s.lessThan(i.mul(2.2))), () => {
        const r = F(1).sub(R(i.mul(0.6), i.mul(2.2), s));
        const c = Di(o, a, 0, 0.83)
          .add(Di(o, a.mul(0.71), 1, 1.13))
          .mul(r);
        const l = n.mul(rt.ripples);
        const h = ce(c.xy).mul(0.22);
        const d = ft(c.z.mul(0.6).add(h), 0.5).mul(l);
        e.assign(Mt(c.xy.mul(l.mul(0.9)), n, d));
      });
    });
    return e;
  })();
}
function vh(o, t, e, s, n, a, i) {
  return Ve(() => {
    const r = Mt(o, t).toVar();
    const c = s.toVar();
    ts(rt.wet.greaterThan(0.002), () => {
      const l = ri(e).r;
      const h = rt.wet.mul(rt.wetness).mul(N(F(0.6), F(1), l));
      const d = W(n.x, n.y);
      const u = F(0).toVar();
      ts(d.greaterThan(0.01), () => {
        const y = Gt(i, e.div(37)).level(F(0));
        u.assign(
          R(0.42, 0.3, y.g)
            .mul(d)
            .mul(R(0.4, 0.9, h)),
        );
      });
      const f = a.mul(F(1).sub(d));
      const m = N(N(F(0.58), F(0.8), f), F(0.5), d);
      const p = o.mul(N(F(1), m, h)).mul(N(F(1), F(0.75), u));
      const w = N(N(F(0.7), F(0.9), f), F(0.32), d);
      const g = N(N(t, ft(t, w), h), F(0.06), u);
      r.assign(Mt(p, g));
      ts(
        rt.amount
          .greaterThan(0)
          .and(c.lessThan(Cn.at.mul(1.2)))
          .and(l.greaterThan(0.01)),
        () => {
          const y = F(1).sub(R(Cn.at.mul(0.4), Cn.at.mul(1.2), c));
          const M = Ui(e, Cn.cell, 0, 1.3)
            .add(Ui(e, Cn.cell * 0.77, 1, 1.7))
            .mul(y)
            .mul(l)
            .mul(rt.amount)
            .mul(rt.splash);
          r.assign(Mt(N(p, U(0.62, 0.65, 0.7), ft(M, 1)), g));
        },
      );
    });
    return r;
  })();
}
const Cn = {
  cell: 0.9,
  at: E(0.05),
};
function Ui(o, t, e, s) {
  const n = o.div(t).add(kt(e * 0.53, e * 0.29));
  const a = ge(n);
  const i = uc(a.add(e * 31.7 + 5.1));
  const r = Bt(n).sub(0.5).sub(i.sub(0.5).mul(0.5));
  const c = ce(r).mul(t);
  const l = Bt(rt.time.mul(s).add(i.x.mul(4.3)).add(i.y.mul(2.9)));
  const h = F(1).sub(R(0.02, 0.1, l));
  const d = N(F(0.03), F(0.11), R(0, 0.1, l));
  return F(1)
    .sub(R(d.mul(0.6), d, c))
    .mul(h);
}
const ko = Zr.map((o) => o / Qa / 1000);
const $i = Qr / ti / 1000;
class Ah {
  constructor(t, e) {
    x(this, "settings", {
      on: true,
      steps: 20,
    });
    x(this, "uniforms", {
      top: E(1800),
      amount: E(2.2),
      rayleighHeight: E(1100),
      haze: E(0.8),
      hazeHeight: E(240),
      feather: E(40),
      shafts: E(1),
      fill: E(1),
      glow: E(1),
    });
    x(this, "weather", {
      haze: E(1),
      hazeHeight: E(1),
    });
    x(this, "sky");
    x(this, "camera");
    x(this, "size", E(4800));
    x(this, "base", E(-70));
    x(this, "eye");
    x(this, "world");
    x(this, "projectionInverse");
    x(this, "toSun");
    x(this, "shadowMatrix", E(new vs()));
    x(this, "shadowTexture", null);
    x(this, "light", null);
    x(this, "onCompose", () => {});
    this.sky = e;
    this.camera = t.camera;
    this.eye = E(t.camera.position);
    this.world = E(t.camera.matrixWorld);
    this.projectionInverse = E(t.camera.projectionMatrixInverse);
    this.toSun = E(e.toSun);
  }
  fit(t, e) {
    this.size.value = t;
    this.base.value = e;
  }
  shadowFrom(t) {
    this.light = t;
    this.shadowTexture = null;
  }
  update() {
    var e;
    var s;
    const t =
      (s = (e = this.light) == null ? undefined : e.shadow.map) == null
        ? undefined
        : s.depthTexture;
    if (t && t !== this.shadowTexture && this.settings.on) {
      this.shadowTexture = t;
      this.onCompose();
    }
    if (this.light) {
      this.shadowMatrix.value.copy(this.light.shadow.matrix);
    }
  }
  setOn(t) {
    this.settings.on = t;
    this.sky.setFog(!t);
    this.onCompose();
  }
  over(t, e, s) {
    const n = this.parts(e, s);
    if (n) {
      return t.mul(n.through).add(n.light);
    } else {
      return t;
    }
  }
  parts(t, e) {
    if (!this.settings.on) {
      return null;
    }
    const s = tc(t, e, this.camera);
    const { rd: n, along: a } = this.view();
    const i = et(s.skyShare.greaterThan(0.999), F(10000000), s.near.mul(a));
    return this.march(this.eye, n, i);
  }
  throughTo(t) {
    if (this.settings.on) {
      return this.through(this.eye, this.view().rd, t);
    } else {
      return U(1);
    }
  }
  view() {
    const t = Nt(Ea(ws(), F(0.5), this.projectionInverse));
    return {
      rd: Nt(this.world.mul(Mt(t, 0)).xyz),
      along: F(1).div(W(t.z.negate(), 0.0001)),
    };
  }
  march(t, e, s) {
    const n = this.uniforms;
    const a = this.sky;
    const i = a.air;
    const c = Ve(() => {
      const h = U(1).toVar();
      const d = U(0).toVar();
      const u = F(0).toVar();
      const f = U(0, this.base, 0);
      const m = U(this.size, n.top, this.size);
      const p = F(1).div(et(e.abs().lessThan(U(0.000001)), U(0.000001), e));
      const w = f.sub(t).mul(p);
      const g = m.sub(t).mul(p);
      const y = W(W(ft(w, g).x, ft(w, g).y), ft(w, g).z);
      const M = ft(ft(W(w, g).x, W(w, g).y), W(w, g).z);
      const b = W(y, 0);
      const A = ft(M, s);
      ts(A.greaterThan(b), () => {
        const v = this.settings.steps;
        const k = A.sub(b).div(v);
        const z = Kr(Yr.xy);
        const S = this.toSun;
        const I = pe(e, S);
        const T = F(3 / (Math.PI * 16)).mul(I.mul(I).add(1));
        const P = i.forward;
        const j = P.mul(P);
        const H = F(3 / (Math.PI * 8))
          .mul(F(1).sub(j))
          .mul(I.mul(I).add(1))
          .div(j.add(2).mul(Rs(W(j.add(1).sub(P.mul(I).mul(2)), 0.0001), 1.5)));
        const L = n.amount;
        const C = U(...ko)
          .mul(i.rayleigh)
          .mul(L);
        const q = U(...La)
          .mul(i.ozone.mul(ko[1]).mul(i.rayleigh))
          .mul(L);
        const O = n.haze.mul(this.weather.haze);
        const D = n.hazeHeight.mul(this.weather.hazeHeight);
        const B = F($i).mul(i.haze).mul(O).mul(L);
        const $ = a.sunAir.mul(Math.PI).mul(n.glow);
        const G = a.skyRound.mul(n.fill).mul(n.glow);
        const V = F(1).div(et(S.abs().lessThan(U(0.000001)), U(0.000001), S));
        const J = W(S.y, 0.002);
        const Q = (ct, it, Z) =>
          Ft(ct.negate().div(Z))
            .mul(Z.div(J))
            .mul(F(1).sub(Ft(it.mul(J).negate().div(Z))));
        const Y = this.shadowTexture;
        u0(v, ({ i: ct }) => {
          const it = b.add(k.mul(F(ct).add(z)));
          const Z = t.add(e.mul(it));
          const mt = W(Z.y, 0);
          const ot = n.feather;
          const lt = R(0, ot, Z.x)
            .mul(R(0, ot, this.size.sub(Z.x)))
            .mul(R(0, ot, Z.z))
            .mul(R(0, ot, this.size.sub(Z.z)))
            .mul(R(0, ot.mul(3), n.top.sub(Z.y)));
          const xt = Ft(mt.negate().div(n.rayleighHeight)).mul(lt);
          const pt = Ft(mt.negate().div(D)).mul(lt);
          const Ht = C.mul(xt);
          const gt = B.mul(pt);
          const he = bh(Z);
          const fs = Ht.add(q.mul(xt)).add(gt.mul(Do)).add(he.density);
          const Fe = f.sub(Z).mul(V);
          const ue = m.sub(Z).mul(V);
          const be = W(ft(ft(W(Fe, ue).x, W(Fe, ue).y), W(Fe, ue).z), 0);
          const ee = C.add(q)
            .mul(Q(mt, be, n.rayleighHeight))
            .add(B.mul(Do).mul(Q(mt, be, D)));
          let de = Ft(ee.negate());
          if (Y) {
            const Le = this.shadowMatrix.mul(Mt(Z, 1));
            const fe = Le.xyz.div(Le.w);
            const xe = U(fe.x, fe.y.oneMinus(), fe.z);
            const Ss = xe.x
              .greaterThanEqual(0)
              .and(xe.x.lessThanEqual(1))
              .and(xe.y.greaterThanEqual(0))
              .and(xe.y.lessThanEqual(1))
              .and(xe.z.lessThanEqual(1));
            const Je = Gt(Y, xe.xy).level(F(0)).compare(xe.z);
            const zs = et(Ss, Je, F(1));
            de = de.mul(F(1).sub(n.shafts.mul(F(1).sub(zs))));
          }
          const Oe = $.mul(de)
            .mul(Ht.mul(T).add(gt.mul(H)))
            .add(G.mul(Ht.add(gt)))
            .add(he.light.div(W(a.units, 0.000001)).mul(he.density));
          const ut = Ft(fs.mul(k).negate());
          d.addAssign(h.mul(Oe.mul(F(1).sub(ut)).div(W(fs, U(1e-9)))));
          h.mulAssign(ut);
          u.addAssign(he.density.mul(k));
        });
      });
      return Mt(d.mul(a.units), u);
    })();
    return {
      through: this.through(t, e, s).mul(Ft(c.a.negate())),
      light: c.rgb,
    };
  }
  through(t, e, s) {
    const n = this.uniforms;
    const a = this.sky.air;
    return Ve(() => {
      const i = U(0, this.base, 0);
      const r = U(this.size, n.top, this.size);
      const c = F(1).div(et(e.abs().lessThan(U(0.000001)), U(0.000001), e));
      const l = i.sub(t).mul(c);
      const h = r.sub(t).mul(c);
      const d = W(W(ft(l, h).x, ft(l, h).y), ft(l, h).z);
      const u = ft(ft(W(l, h).x, W(l, h).y), W(l, h).z);
      const f = W(d, 0);
      const m = W(ft(u, s), f);
      const p = W(t.y.add(e.y.mul(f)), 0);
      const w = W(t.y.add(e.y.mul(m)), 0);
      const g = m.sub(f);
      const y = (k) => {
        const z = w.sub(p);
        const S = Ft(p.add(w).mul(0.5).negate().div(k));
        const I = k
          .mul(Ft(p.negate().div(k)).sub(Ft(w.negate().div(k))))
          .div(et(z.abs().lessThan(1), F(1), z));
        return et(z.abs().lessThan(1), S, I).mul(g);
      };
      const M = n.amount;
      const b = y(n.rayleighHeight);
      const A = y(n.hazeHeight.mul(this.weather.hazeHeight));
      const v = U(...ko)
        .mul(a.rayleigh)
        .add(U(...La).mul(a.ozone.mul(ko[1]).mul(a.rayleigh)))
        .mul(b)
        .add(
          F($i).mul(a.haze).mul(n.haze.mul(this.weather.haze)).mul(Do).mul(A),
        )
        .mul(M);
      return le(Ft(v.negate()), 0, 1);
    })();
  }
}
function Sh(o, t) {
  const e = t.uniforms;
  o.section("sky", "Air volume", true)
    .bind(t.settings, "on", {
      label: "air volume",
      doc: "A box of air standing on the board, Rayleigh and Mie, shafts through it (off: the materials’ own air).",
      change: () => t.setOn(t.settings.on),
    })
    .bind(t.settings, "steps", {
      label: "steps",
      range: {
        min: 4,
        max: 64,
        step: 1,
      },
      doc: "How many steps each pixel’s view through the air takes.",
      change: () => t.onCompose(),
    })
    .uniform(
      e.amount,
      "thickness",
      {
        min: 0,
        max: 30,
        step: 0.1,
      },
      {
        doc: "How thick the air is, × Earth’s at sea level.",
      },
    )
    .uniform(
      e.top,
      "lid",
      {
        min: 300,
        max: 6000,
        step: 10,
      },
      {
        doc: "How high the air reaches (m over the board’s sea level).",
      },
    )
    .uniform(
      e.rayleighHeight,
      "rayleigh height",
      {
        min: 100,
        max: 8000,
        step: 10,
      },
      {
        doc: "How fast the Rayleigh air thins going up (its scale height, m).",
      },
    )
    .uniform(
      e.haze,
      "haze",
      {
        min: 0,
        max: 20,
        step: 0.05,
      },
      {
        doc: "The Mie haze, × Earth’s: it lies lower, in the valleys.",
      },
    )
    .uniform(
      e.hazeHeight,
      "haze height",
      {
        min: 20,
        max: 3000,
        step: 5,
      },
      {
        doc: "How fast the haze thins going up (its scale height, m).",
      },
    )
    .uniform(
      e.shafts,
      "shafts",
      {
        min: 0,
        max: 1,
        step: 0.01,
      },
      {
        doc: "How much the hills’ shadows cut the air’s sunlight.",
      },
    )
    .uniform(
      e.feather,
      "feather",
      {
        min: 0,
        max: 1000,
        step: 5,
      },
      {
        doc: "How far in from the box’s sides (m) the air thins away.",
      },
    )
    .uniform(
      e.fill,
      "sky light",
      {
        min: 0,
        max: 3,
        step: 0.01,
      },
      {
        doc: "The sky’s own light in the air (what more scattering adds).",
      },
    )
    .uniform(
      e.glow,
      "glow",
      {
        min: 0,
        max: 4,
        step: 0.01,
      },
      {
        doc: "How bright what the air scatters is.",
      },
    );
}
const zh = {
  shallow: "#5ab8a6",
  deep: "#1b6b8f",
  foam: "#eef3ee",
};
const Gi = (o, t = new Wt()) => t.set(o).convertSRGBToLinear();
const Th = 256;
function Ih(o = Th) {
  const t = bs(o, 6, 4, 21);
  const e = bs(o, 9, 3, 23);
  const s = new Float32Array(o * o);
  for (let c = 0; c < s.length; c++) {
    const l = 1 - Math.abs(e[c] * 2 - 1);
    s[c] = t[c] * 0.55 + l * l * 0.45;
  }
  const n = new Float32Array(o * o);
  const a = new Float32Array(o * o);
  let i = 0.000001;
  for (let c = 0; c < o; c++) {
    for (let l = 0; l < o; l++) {
      const h = (f, m) => s[((m + o) % o) * o + ((f + o) % o)];
      const d = (h(l + 1, c) - h(l - 1, c)) * 0.5 * o;
      const u = (h(l, c + 1) - h(l, c - 1)) * 0.5 * o;
      n[c * o + l] = d;
      a[c * o + l] = u;
      i = Math.max(i, Math.abs(d), Math.abs(u));
    }
  }
  const r = 1 / (i * 0.4);
  for (let c = 0; c < n.length; c++) {
    n[c] = 0.5 + Math.max(-1, Math.min(1, n[c] * r)) * 0.5;
    a[c] = 0.5 + Math.max(-1, Math.min(1, a[c] * r)) * 0.5;
  }
  return Zn([n, a, bs(o, 8, 4, 25), bs(o, 4, 3, 27)], o);
}
class Ph {
  constructor() {
    x(this, "colours", {
      ...zh,
    });
    x(this, "c");
    x(this, "u", {
      deepAt: E(3.5),
      clarity: E(0.45),
      most: E(0.97),
      edge: E(1.2),
      foam: E(0.4),
      foamWidth: E(1.6),
      ripple: E(0.25),
      rippleScale: E(9),
      flow: E(1),
      wind: E(0.25),
      gloss: E(0.1),
      farGloss: E(0.2),
      reflect: E(2),
      flooded: E(0.55),
      table: E(0),
      nightDim: E(0.65),
    });
    x(this, "tile");
    this.tile = Ih();
    this.c = Object.fromEntries(
      Object.entries(this.colours).map(([t, e]) => [t, E(Gi(e))]),
    );
  }
  applyColours() {
    for (const [t, e] of Object.entries(this.colours)) {
      Gi(e, this.c[t].value);
    }
  }
  ripples(t, e, s, n) {
    const a = Math.cos(n);
    const i = Math.sin(n);
    const r = t.sub(e);
    const c = kt(r.x.mul(a).sub(r.y.mul(i)), r.x.mul(i).add(r.y.mul(a)))
      .div(s)
      .add(kt(n * 0.31, 0.17));
    const l = Gt(this.tile, c);
    const h = l.xy.sub(0.5).mul(2);
    return {
      slope: kt(h.x.mul(a).add(h.y.mul(i)), h.x.mul(-i).add(h.y.mul(a))),
      foam: l.z,
      slow: l.w,
    };
  }
  surface(t, e, s, n) {
    const a = this.u;
    const i = this.c;
    const r = new d0({
      metalness: 0,
      ior: 1.333,
      transparent: true,
      depthWrite: false,
    });
    const c = _e.xz;
    const l = ce(Os(c));
    const h = (it, Z) => Gt(it, Z).level(F(0));
    const d = c
      .div(e.cellM)
      .add(kt(e.corner[0] + 0.5, e.corner[1] + 0.5))
      .div(e.size);
    const u = h(e.land, d);
    const f = h(e.water, d);
    const { river: m, sea: p } = t.waterline(u, f, c, l);
    const w = vt("ground", "float");
    const g = W(
      vt("level", "float").add(a.table),
      w.add(vt("trickle", "float")),
    );
    r.positionNode = U(Ha.x, g, Ha.z);
    const y = this.ripples(c, kt(0), F(23), 2.9).slow.sub(0.5);
    const M = no(g.sub(w)).add(y.mul(0.05));
    const b = W(M, 0).div(Ge.slope);
    const A = R(0, Ge.mouth, p).mul(F(1).sub(R(0.1, 0.4, m)));
    const v = f.zw.mul(A).mul(a.flow);
    const k = 3;
    const z = this.ripples(c, kt(0), F(61), 0.4);
    const S = Bt(s.div(k).add(z.slow));
    const I = Bt(S.add(0.5));
    const T = F(1).sub(S.mul(2).sub(1).abs());
    const P = kt(0.6, 0.8).mul(s.mul(a.wind));
    const j = (it) => v.mul(it.sub(0.5).mul(k)).add(P);
    const H = (it, Z) => {
      const mt = this.ripples(c, j(S), it, Z);
      const ot = this.ripples(c, j(I), it, Z + 0.9);
      return {
        slope: N(ot.slope, mt.slope, T),
        foam: N(ot.foam, mt.foam, T),
      };
    };
    const L = H(a.rippleScale, 1.1);
    const C = H(a.rippleScale.mul(0.37), 2.3);
    const q = kh(c, l);
    const O = L.slope.add(C.slope.mul(0.6)).mul(a.ripple).add(q.xy);
    const D = Nt(U(O.x.negate(), 1, O.y.negate()));
    r.normalNode = oa.mul(Mt(D, 0)).xyz.normalize();
    const B = W(a.foamWidth, l.mul(2));
    const $ = R(0, B.mul(0.3), b).mul(F(1).sub(R(B.mul(0.45), B, b)));
    const G = R(0.3, 0.75, z.foam.mul(0.75).add(L.foam.mul(0.25)));
    const V = $.mul(N(F(0.3), F(1), G))
      .mul(a.foam)
      .mul(ft(a.foamWidth.div(B), 1));
    const J = F(1).sub(Ft(M.negate().div(a.deepAt)));
    r.colorNode = N(N(i.shallow, i.deep, J), i.foam, W(V, q.w)).mul(
      F(1).sub(n.mul(a.nightDim)),
    );
    const Q = R(0, W(a.edge, l.mul(1.5)), b);
    const Y = Gt(e.use, c.div(e.board)).xy;
    const ct = ft(
      F(1).sub(Ft(M.negate().div(a.clarity))),
      N(a.most, a.flooded, W(Y.x, Y.y)),
    );
    r.opacityNode = W(ct, V).mul(Q);
    r.roughnessNode = N(
      W(
        N(a.gloss, a.farGloss, R(0.08, 0.5, l.div(a.rippleScale))),
        q.z.mul(0.3),
      ),
      F(0.6),
      V,
    );
    r.specularColorNode = U(a.reflect);
    r.receivedShadowPositionNode = _e.add(U(0, 2.5, 0));
    return r;
  }
  side() {
    const t = this.u;
    const e = this.c;
    const s = new us({
      roughness: 0.2,
      transparent: true,
      depthWrite: false,
      side: xs,
    });
    const n = W(vt("top", "float").sub(_e.y), 0);
    const a = F(1).sub(Ft(n.negate().div(t.deepAt)));
    const i = F(1)
      .sub(R(0, 0.25, n))
      .mul(0.35);
    s.colorNode = N(N(e.shallow, e.deep, a.mul(0.6).add(0.4)), e.foam, i);
    s.opacityNode = N(F(0.75), t.most, a);
    return s;
  }
  dispose() {
    this.tile.dispose();
  }
}
const Fh = [
  [
    "deepAt",
    "deep at (m)",
    0.5,
    20,
    0.1,
    "How deep the water is (m) for its deep colour, most of the way",
  ],
  [
    "clarity",
    "clarity (m)",
    0.1,
    8,
    0.05,
    "How far down the bed shows (m): there, two thirds hidden",
  ],
  [
    "most",
    "hides at most",
    0.3,
    1,
    0.01,
    "The most of the bed the water hides, however deep (1: none shows)",
  ],
  [
    "edge",
    "edge (m)",
    0.1,
    8,
    0.1,
    "How softly the water’s edge fades onto the bank (m)",
  ],
  [
    "foam",
    "foam",
    0,
    1.5,
    0.01,
    "How much the foam along the water’s edge shows (0: none)",
  ],
  [
    "foamWidth",
    "foam width (m)",
    0.2,
    6,
    0.1,
    "How wide the foam’s line is (m)",
  ],
  [
    "ripple",
    "ripples",
    0,
    1.5,
    0.01,
    "How strong the ripples are (0: a mirror)",
  ],
  [
    "rippleScale",
    "ripple size (m)",
    1,
    40,
    0.1,
    "How big the larger ripples are (m across; the smaller about a third)",
  ],
  [
    "flow",
    "flow",
    0,
    4,
    0.01,
    "How fast the rivers carry their ripples (× their current)",
  ],
  [
    "wind",
    "wind (m/s)",
    0,
    2,
    0.01,
    "How fast the lakes’ ripples drift in the wind",
  ],
  [
    "gloss",
    "roughness",
    0,
    0.5,
    0.005,
    "How rough the water is close in (0: a mirror; the sun’s glints sharp)",
  ],
  [
    "farGloss",
    "far roughness",
    0,
    0.8,
    0.005,
    "How rough it is far off, where the ripples are under a pixel (the glints spread)",
  ],
  [
    "reflect",
    "reflection",
    0,
    10,
    0.01,
    "How much of the sky (and the sun) it reflects looking down on it, × water’s own (1); towards the horizon, all of it",
  ],
  [
    "flooded",
    "over roads",
    0,
    1,
    0.01,
    "The most the water hides of what’s built under it (roads, yards, fields), so a flooded road still shows",
  ],
  [
    "nightDim",
    "night dim",
    0,
    1,
    0.01,
    "How much darker the water’s colour goes by night and at dusk (0: not at all; the sky in it stays)",
  ],
];
const _i = {
  shallow: "The water in its shallows",
  deep: "Deep water",
  foam: "The foam along its edge",
};
function cf(o, t, e = "land", s) {
  const n = o.section(e, "Water");
  if (s) {
    n.bind(s, "waterTable", {
      label: "water table (m)",
      range: {
        min: -20,
        max: 30,
        step: 0.1,
      },
      doc: "The groundwater, over the land’s own waters (0): raised, the low ground by the water fills and the streams widen; lowered, the shallows and the wet ground drain (the frame’s W.T. handle drags it).",
      change: () => s.setWaterTable(s.waterTable),
    });
  }
  for (const [i, r, c, l, h, d] of Fh) {
    n.uniform(
      t.u[i],
      r,
      {
        min: c,
        max: l,
        step: h,
      },
      {
        doc: d,
      },
    );
  }
  const a = o.section(e, "Water: colours");
  for (const i of Object.keys(_i)) {
    a.bind(t.colours, i, {
      doc: _i[i],
      change: () => t.applyColours(),
    });
  }
}
const Eh = {
  lush: "#56733a",
  green: "#6d8443",
  olive: "#7f8248",
  straw: "#a39d70",
  soil: "#86704f",
  flowerYellow: "#e2c440",
  flowerWhite: "#e9e7dd",
  flowerBlue: "#7d92d4",
  litter: "#6b5338",
  litterDark: "#3b2f21",
  moss: "#4c5728",
  rock: "#7c766e",
  rockWarm: "#8f765c",
  rockDark: "#57514b",
  lichen: "#8d8c66",
  sand: "#b3a888",
  wetSand: "#7d7058",
  mud: "#4a3f2f",
  gravel: "#8a8170",
  worn: "#9b7a57",
  bed: "#8a7f63",
};
const Wi = (o, t = new Wt()) => t.set(o).convertSRGBToLinear();
class Vi {
  constructor() {
    x(this, "textures");
    x(this, "colours", {
      ...Eh,
    });
    x(this, "c");
    x(this, "u", {
      broadScale: E(1400),
      driftScale: E(190),
      clumpScale: E(26),
      fineScale: E(3.4),
      tuftScale: E(0.85),
      speckScale: E(2.6),
      dryness: E(0.34),
      dryVariety: E(0.9),
      wetGreen: E(0.55),
      heightDry: E(0.2),
      slopeDry: E(0.5),
      dryPatches: E(0.25),
      clumpContrast: E(0.3),
      fineContrast: E(0.2),
      flowers: E(0.6),
      flowerPatches: E(0.4),
      moss: E(0.35),
      canopyShade: E(0.2),
      litterContrast: E(0.35),
      strataSpacing: E(7),
      strata: E(0.6),
      cracks: E(0.5),
      lichen: E(0.4),
      bank: E(0.1),
      beach: E(0.14),
      wetMargin: E(0.035),
      shoreWobble: E(0.035),
      wear: E(0.85),
      relief: E(1),
      reliefMeadow: E(0.35),
      reliefLitter: E(0.5),
      reliefRock: E(1.1),
      reliefSand: E(0.25),
    });
    this.textures = gh();
    this.c = Object.fromEntries(
      Object.entries(this.colours).map(([t, e]) => [t, E(Wi(e))]),
    );
  }
  applyColours() {
    for (const [t, e] of Object.entries(this.colours)) {
      Wi(e, this.c[t].value);
    }
  }
  tile(t, e, s, n, a, i) {
    const r = Math.cos(n);
    const c = Math.sin(n);
    const l = kt(e.x.mul(r).sub(e.y.mul(c)), e.x.mul(c).add(e.y.mul(r)))
      .div(s)
      .add(kt(...a));
    if (i) {
      return Gt(t, l);
    }
    const h = W(f0(F(hc * 0.6).div(s)), 0);
    return Gt(t, l).level(h);
  }
  patch(t, e, s, n, a, i, r) {
    const c = r.rg.sub(0.5).mul(s).mul(0.7);
    const l = this.tile(t, e.add(c), s, n, a, i);
    const h = this.tile(
      t,
      e.sub(c.yx),
      s.mul(1.37),
      n + 2.4,
      [a[1] + 0.31, a[0] + 0.57],
      i,
    );
    const d = R(0.4, 0.6, r.g.mul(0.6).add(r.r.mul(0.4)));
    const u = d.mul(d).add(d.oneMinus().mul(d.oneMinus())).sqrt();
    return N(l, h, d).sub(0.5).div(u).add(0.5);
  }
  waterline(t, e, s, n) {
    const a = e.x;
    const i = ft(
      a,
      et(a.lessThan(1.5), is(t.z).sub(W(t.w.mul(0.5), ec)), F(8)),
    );
    const r = t.y;
    const c = this.tile(
      this.textures.noise,
      s,
      F(23),
      3.3,
      [0.21, 0.57],
      n,
    ).g.mul(this.u.shoreWobble);
    return {
      river: i,
      sea: r,
      shore: ft(i, r).add(c),
      wobble: c,
    };
  }
  slopeOf(t, e) {
    const s = t.xy.sub(0.5).mul(2);
    const n = Math.cos(e);
    const a = Math.sin(e);
    return kt(s.x.mul(n).add(s.y.mul(a)), s.x.mul(-a).add(s.y.mul(n)));
  }
  paint(t, e) {
    const { p: s, height: n, slope: a, px: i } = t;
    const r = this.u;
    const c = this.c;
    const l = this.textures;
    const h = (nn, da) => Gt(nn, da).level(F(0));
    const d = s
      .div(e.cellM)
      .add(kt(e.corner[0] + 0.5, e.corner[1] + 0.5))
      .div(e.size);
    const u = h(e.land, d);
    const f = h(e.water, d);
    const m = h(e.cover, d);
    const p = h(e.keep, d).r;
    const w = h(e.use, s.div(e.board)).xy;
    const g = this.patch(
      l.noise,
      s,
      r.broadScale,
      0.7,
      [0.13, 0.71],
      i,
      this.tile(l.noise, s, r.broadScale.mul(2.3), 3.9, [0.83, 0.29], i),
    );
    const y = this.patch(l.noise, s, r.driftScale, 2.1, [0.37, 0.19], i, g);
    const M = this.patch(l.noise, s, r.clumpScale, 4, [0.61, 0.43], i, y);
    const b = i
      ? this.patch(l.noise, s, r.fineScale, 5.3, [0.29, 0.83], i, M)
      : Mt(0.5, 0.5, 0.5, 0.5);
    const A = i
      ? this.tile(l.noise, s, r.tuftScale, 1.2, [0.77, 0.07], i)
      : Mt(0.5, 0.5, 0.5, 0.5);
    const v = i
      ? this.tile(l.speckle, s, r.speckScale, 0.4, [0.5, 0.5], i)
      : Mt(0);
    const k = this.waterline(u, f, s, i);
    const z = k.sea;
    const S = h(
      e.rise,
      s
        .div(e.board)
        .mul(e.riseSize - 1)
        .add(0.5)
        .div(e.riseSize),
    ).r;
    const I = S.sub(e.table);
    const T = W(
      I.div(Ge.slope * Vt).add(k.wobble),
      k.shore.sub(is(e.table).mul(3)),
    );
    const P = R(0, -0.6, S).mul(R(0.01, 0.06, T));
    const j = y.g.sub(0.5).mul(0.07).add(M.g.sub(0.5).mul(0.05));
    const H = k.river.add(j.mul(0.15));
    const L = z.add(j);
    const C = W(
      R(0.25, 0.75, m.a),
      R(0.34, 0.56, a.add(y.r.sub(0.5).mul(0.12))),
    );
    const q = p
      .mul(F(1).sub(C))
      .mul(R(0.02, 0.12, H))
      .mul(R(0.04, 0.2, L))
      .mul(R(0.02, 0.1, T));
    const O = R(0.25, 0.85, q);
    const D = W(
      F(1).sub(R(0.12, 1.1, H)),
      F(1)
        .sub(R(0.25, 1.6, L))
        .mul(0.7),
    );
    const B = le(
      r.dryness
        .add(g.r.sub(0.5).mul(1.2).mul(r.dryVariety))
        .add(y.r.sub(0.5).mul(0.7).mul(r.dryVariety))
        .add(
          M.r
            .sub(0.5)
            .mul(0.35)
            .mul(r.dryVariety)
            .mul(F(1).sub(R(0.12, 0.4, a).mul(0.7))),
        )
        .add(R(140, 420, n).mul(r.heightDry))
        .add(R(0.03, 0.3, a).mul(r.slopeDry).mul(0.4))
        .sub(D.mul(r.wetGreen)),
      0,
      1,
    );
    const $ = N(
      N(N(c.lush, c.green, R(0, 0.4, B)), c.olive, R(0.35, 0.72, B)),
      c.straw,
      R(0.68, 1, B),
    );
    const G = F(1).sub(R(0.12, 0.4, a).mul(0.7));
    const V = r.clumpContrast.mul(G);
    const J = N($, c.olive, M.g.sub(0.45).max(0).mul(0.5))
      .mul(F(1).add(M.r.sub(0.5).mul(2).mul(V)))
      .mul(F(1).add(y.g.sub(0.5).mul(V)));
    const Q = R(
      F(0.92).sub(r.dryPatches.mul(0.3)),
      F(1.02).sub(r.dryPatches.mul(0.3)),
      y.g.mul(0.45).add(M.r.mul(0.35)).add(B.mul(0.3)),
    ).mul(r.dryPatches.min(1).mul(0.85));
    const Y = N(J, N(c.soil, c.straw, 0.35), Q);
    const ct = Y.mul(
      F(1).add(b.r.sub(0.5).mul(2).mul(r.fineContrast).mul(G)),
    ).mul(F(1).add(A.r.sub(0.5).mul(1.6).mul(r.fineContrast)));
    const it = (nn) =>
      R(F(1).sub(r.flowerPatches), F(1.2).sub(r.flowerPatches), nn);
    const Z = F(1).sub(B.mul(0.6)).mul(F(1).sub(Q)).mul(r.flowers);
    const mt = it(M.g.mul(0.7).add(y.r.mul(0.3)));
    const ot = it(M.r.mul(0.6).add(y.g.oneMinus().mul(0.4)));
    const lt = it(M.g.oneMinus().mul(0.6).add(g.g.mul(0.4)));
    const pt = N(
      N(
        N(ct, c.flowerYellow, v.r.mul(mt).mul(Z)),
        c.flowerWhite,
        v.g.mul(ot).mul(Z).mul(0.75),
      ),
      c.flowerBlue,
      v.b.mul(lt).mul(Z).mul(0.7),
    );
    const Ht = b.r.mul(0.5).add(A.b.oneMinus().mul(0.5));
    const gt = N(
      c.litterDark,
      c.litter,
      R(
        0.2,
        0.85,
        Ht.mul(r.litterContrast).add(F(0.5).mul(F(1).sub(r.litterContrast))),
      ),
    );
    const he = R(
      F(1).sub(r.moss),
      F(1.2).sub(r.moss),
      M.g.mul(0.7).add(b.g.mul(0.3)),
    );
    const fs = N(gt, c.moss, he.mul(0.75)).mul(
      F(1).sub(R(0.5, 1, q).mul(r.canopyShade)),
    );
    const Fe = n
      .div(r.strataSpacing)
      .add(y.r.sub(0.5).mul(2.2))
      .add(M.r.sub(0.5).mul(0.5));
    const ue = ge(Fe);
    const be = Bt(Fe);
    const ee = (nn) => {
      const da = Bt(Ut(nn.mul(12.9898)).mul(43758.5453));
      const Yc = Bt(Ut(nn.mul(78.233)).mul(12543.13));
      return N(
        N(c.rock, c.rockWarm, R(0.45, 0.9, da)),
        c.rockDark,
        R(0.6, 1, Yc).mul(0.8),
      );
    };
    const de = i ? Os(Fe) : F(1);
    const Oe = N(ee(ue.sub(1)), ee(ue), R(0, W(de.mul(1.5), 0.12), be));
    const Le = N(c.rock, Oe, r.strata.mul(F(1).sub(R(0.35, 0.9, de))))
      .mul(F(1).sub(R(0.12, 0, b.a).mul(r.cracks).mul(0.55)))
      .mul(F(1).add(b.r.sub(0.5).mul(0.3)));
    const fe = F(1).sub(R(0.25, 0.55, a));
    const xe = N(Le, c.lichen, fe.mul(R(0.5, 0.75, M.g)).mul(r.lichen));
    const Ss = R(0.1, 0.45, C).mul(F(1).sub(R(0.6, 0.95, C)));
    const Je = N(pt, fs, O);
    const zs = N(N(c.sand, c.wetSand, 0.4), c.mud, 0.45);
    const Bs = N(Je, zs, m.b);
    const Ne = R(-0.02, 0.02, k.river.sub(z));
    const sn = N(r.bank, r.beach, Ne);
    const Ee = R(-0.3, 0.4, j.mul(14));
    const Ce = R(0.004, -0.012, T);
    const Ts = R(r.wetMargin, 0, T);
    const X = W(R(sn, sn.mul(0.3), T).mul(Ee), Ts);
    const It = N(
      N(c.gravel, c.sand, b.g.mul(0.6).add(Ne.mul(0.3))).mul(
        F(1).sub(v.a.mul(M.g).mul(0.2)),
      ),
      N(c.mud, c.wetSand, b.g.mul(0.35)),
      Ts,
    );
    const St = N(Bs, It, X.mul(0.85));
    const Ct = N(c.bed, c.mud, R(0.4, 0.8, b.g)).mul(
      F(1).sub(R(0, -0.2, T).mul(0.35)),
    );
    const Be = N(
      N(St, N(c.bed, c.straw, R(0.1, 0.6, T).mul(0.35)), P.mul(0.75)),
      Ct,
      Ce,
    );
    const ss = N(
      Be,
      N(c.gravel, c.rockDark, v.a),
      Ss.mul(0.35).mul(F(1).sub(Ce)),
    );
    const Is = N(ss, xe, C);
    const fi = w.y.mul(r.wear).mul(F(1).sub(C));
    const Dc = N(Is, N(Is, c.straw, 0.45), R(0.05, 0.5, fi));
    const Uc = N(
      Dc,
      c.worn.mul(F(1).add(b.r.sub(0.5).mul(0.2))),
      R(0.5, 0.95, fi.add(M.r.sub(0.5).mul(0.25)).add(b.g.sub(0.5).mul(0.2))),
    );
    const $c = N(Uc, Ct, Ce.mul(C));
    const Gc = N(F(0.95), F(0.45), W(Ts, Ce));
    const _c = i
      ? this.slopeOf(
          this.tile(l.relief, s, r.fineScale, 5.3, [0.29, 0.83], i),
          5.3,
        ).add(
          this.slopeOf(
            this.tile(l.relief, s, r.tuftScale, 1.2, [0.77, 0.07], i),
            1.2,
          ).mul(0.6),
        )
      : kt(0);
    const Wc = N(
      N(N(r.reliefMeadow, r.reliefLitter, O), r.reliefSand, W(X, Ce)),
      r.reliefRock,
      C,
    ).mul(r.relief);
    const Vc = F(1)
      .sub(O)
      .mul(F(1).sub(m.b))
      .mul(F(1).sub(X))
      .mul(F(1).sub(C))
      .mul(R(0.02, 0.06, H))
      .mul(R(0.03, 0.08, T))
      .mul(F(1).sub(P.mul(0.6)))
      .mul(F(1).sub(Q.mul(0.8)));
    const Kc = N(F(1.2), F(0.55), B).mul(F(1).sub(R(0.6, 1.5, q).mul(0.3)));
    return {
      albedo: $c,
      roughness: Gc,
      relief: _c.mul(Wc),
      meadow: Vc,
      grass: Y,
      lush: Kc,
      use: w,
      flowers: Mt(mt, ot, lt, Z),
      patches: kt(M.r, y.r),
    };
  }
  static detailNormal(t, e) {
    return Nt(U(t.x.sub(e.x), t.y, t.z.sub(e.y)));
  }
  dispose() {
    for (const t of Object.values(this.textures)) {
      t.dispose();
    }
  }
}
const Ot = 2048;
const io = (o) => Math.min(1, Math.max(0, o));
const ps = (o, t, e) => {
  const s = io((e - o) / (t - o));
  return s * s * (3 - s * 2);
};
class vo {
  constructor() {
    x(this, "values", new Map());
    x(this, "x0", Infinity);
    x(this, "y0", Infinity);
    x(this, "x1", -Infinity);
    x(this, "y1", -Infinity);
  }
  put(t, e, s, n) {
    if (t < 0 || e < 0 || t >= Ot || e >= Ot) {
      return;
    }
    const a = Math.round(io(s) * 255);
    const i = Math.round(io(n) * 255);
    if (!a && !i) {
      return;
    }
    const r = e * Ot + t;
    const c = this.values.get(r);
    if (c === undefined) {
      this.values.set(r, (a << 8) | i);
      this.x0 = Math.min(this.x0, t);
      this.y0 = Math.min(this.y0, e);
      this.x1 = Math.max(this.x1, t);
      this.y1 = Math.max(this.y1, e);
    } else {
      this.values.set(r, (Math.max(c >> 8, a) << 8) | Math.max(c & 255, i));
    }
  }
  done() {
    if (!this.values.size) {
      return null;
    }
    const t = new Uint32Array(this.values.size);
    const e = new Uint8Array(this.values.size * 2);
    let s = 0;
    for (const [n, a] of this.values) {
      t[s] = n;
      e[s * 2] = a >> 8;
      e[s * 2 + 1] = a & 255;
      s++;
    }
    return {
      x0: this.x0,
      y0: this.y0,
      x1: this.x1,
      y1: this.y1,
      index: t,
      values: e,
    };
  }
}
class jh {
  constructor(t) {
    x(this, "patch");
    x(this, "texel");
    x(this, "data", new Uint8Array(Ot * Ot * 2));
    x(this, "texture");
    x(this, "version", 0);
    x(this, "stamps", new Map());
    x(this, "dirty", null);
    x(this, "sent", false);
    this.patch = t;
    this.texel = t.size / Ot;
    const e = new Hn(this.data, Ot, Ot, m0, Tn);
    e.minFilter = ye;
    e.magFilter = ye;
    e.wrapS = Pn;
    e.wrapT = Pn;
    e.generateMipmaps = false;
    e.needsUpdate = true;
    this.texture = e;
  }
  toTexel(t, e) {
    return [t / this.texel, e / this.texel];
  }
  set(t, e, s = 1) {
    const n = this.stamps.get(t);
    if (!e || s <= 0) {
      if (!n) {
        return;
      }
      this.stamps.delete(t);
      this.redo(n.shape);
      return;
    }
    if (!n || n.shape !== e || n.strength !== s) {
      this.stamps.set(t, {
        shape: e,
        strength: s,
      });
      if (n && n.shape !== e) {
        this.redo(n.shape);
      }
      this.redo(e);
    }
  }
  has(t) {
    return this.stamps.has(t);
  }
  shape(t) {
    var e;
    return ((e = this.stamps.get(t)) == null ? undefined : e.shape) ?? null;
  }
  at(t, e) {
    const s = Math.min(Ot - 1.001, Math.max(0, t / this.texel - 0.5));
    const n = Math.min(Ot - 1.001, Math.max(0, e / this.texel - 0.5));
    const a = Math.floor(s);
    const i = Math.floor(n);
    const r = s - a;
    const c = n - i;
    const l = this.data;
    const h = [0, 0];
    for (let d = 0; d < 2; d++) {
      const u = l[(i * Ot + a) * 2 + d];
      const f = l[(i * Ot + a + 1) * 2 + d];
      const m = l[((i + 1) * Ot + a) * 2 + d];
      const p = l[((i + 1) * Ot + a + 1) * 2 + d];
      h[d] =
        ((u * (1 - r) + f * r) * (1 - c) + (m * (1 - r) + p * r) * c) / 255;
    }
    return h;
  }
  redo(t) {
    const { x0: e, y0: s, x1: n, y1: a } = t;
    const i = this.data;
    for (let c = s; c <= a; c++) {
      i.fill(0, (c * Ot + e) * 2, (c * Ot + n + 1) * 2);
    }
    for (const { shape: c, strength: l } of this.stamps.values()) {
      if (c.x1 < e || c.x0 > n || c.y1 < s || c.y0 > a) {
        continue;
      }
      const { index: h, values: d } = c;
      for (let u = 0; u < h.length; u++) {
        const f = h[u];
        const m = f % Ot;
        const p = (f - m) / Ot;
        if (m < e || m > n || p < s || p > a) {
          continue;
        }
        const w = Math.round(d[u * 2] * l);
        const g = Math.round(d[u * 2 + 1] * l);
        if (w > i[f * 2]) {
          i[f * 2] = w;
        }
        if (g > i[f * 2 + 1]) {
          i[f * 2 + 1] = g;
        }
      }
    }
    this.version++;
    const r = this.dirty;
    this.dirty = r
      ? [
          Math.min(r[0], e),
          Math.min(r[1], s),
          Math.max(r[2], n),
          Math.max(r[3], a),
        ]
      : [e, s, n, a];
  }
  flush(t) {
    var h;
    var d;
    const e = this.dirty;
    if (!e) {
      return;
    }
    const s = t.backend;
    const n = s == null ? undefined : s.device;
    const a = this.sent
      ? (d =
          (h = s == null ? undefined : s.get) == null
            ? undefined
            : h.call(s, this.texture)) == null
        ? undefined
        : d.texture
      : undefined;
    if (!n || !a) {
      this.texture.needsUpdate = true;
      this.sent = true;
      this.dirty = null;
      return;
    }
    const [i, r, c, l] = e;
    n.queue.writeTexture(
      {
        texture: a,
        origin: {
          x: i,
          y: r,
          z: 0,
        },
      },
      this.data,
      {
        offset: (r * Ot + i) * 2,
        bytesPerRow: Ot * 2,
      },
      {
        width: c - i + 1,
        height: l - r + 1,
        depthOrArrayLayers: 1,
      },
    );
    this.dirty = null;
  }
  road(t, e, s) {
    const n = new vo();
    const a = e / 2;
    const i = Math.max(a + s, a + 1.6);
    const r = this.texel;
    const c = new Map();
    for (let l = 1; l < t.length; l++) {
      const [h, d] = t[l - 1];
      const [u, f] = t[l];
      const m = Math.floor((Math.min(h, u) - i) / r);
      const p = Math.ceil((Math.max(h, u) + i) / r);
      const w = Math.floor((Math.min(d, f) - i) / r);
      const g = Math.ceil((Math.max(d, f) + i) / r);
      const y = u - h;
      const M = f - d;
      const b = y * y + M * M;
      for (let A = w; A <= g; A++) {
        for (let v = m; v <= p; v++) {
          const k = (v + 0.5) * r;
          const z = (A + 0.5) * r;
          const S = b > 0 ? io(((k - h) * y + (z - d) * M) / b) : 0;
          const I = Math.hypot(k - h - y * S, z - d - M * S);
          if (I > i) {
            continue;
          }
          const T = A * Ot + v;
          const P = c.get(T);
          if (P === undefined || I < P) {
            c.set(T, I);
          }
        }
      }
    }
    for (const [l, h] of c) {
      const d = l % Ot;
      const u = (l - d) / Ot;
      const f = 1 - ps(a * 0.85, i, h);
      n.put(d, u, 1 - ps(a + 0.3, a + 1.4, h), f * f);
    }
    return n.done();
  }
  stead(t, e, s, n, a, i) {
    const r = new vo();
    const c = this.texel;
    const l = s / 2;
    const h = Math.floor((t - l) / c);
    const d = Math.ceil((t + l) / c);
    const u = Math.floor((e - l) / c);
    const f = Math.ceil((e + l) / c);
    const m = (p) => Math.min(a - 1.001, Math.max(0, (p / s) * a - 0.5));
    for (let p = u; p <= f; p++) {
      for (let w = h; w <= d; w++) {
        const g = (w + 0.5) * c - (t - l);
        const y = (p + 0.5) * c - (e - l);
        if (g < 0 || y < 0 || g > s || y > s) {
          continue;
        }
        const M = m(g);
        const b = m(y);
        const A = Math.floor(M);
        const v = Math.floor(b);
        const k = M - A;
        const z = b - v;
        const S = (L) => {
          const C = n[(v * a + A) * 4 + L];
          const q = n[(v * a + A + 1) * 4 + L];
          const O = n[((v + 1) * a + A) * 4 + L];
          const D = n[((v + 1) * a + A + 1) * 4 + L];
          return (C * (1 - k) + q * k) * (1 - z) + (O * (1 - k) + D * k) * z;
        };
        const I = S(1);
        const T = S(2);
        const P = n[(Math.round(b) * a + Math.round(M)) * 4 + 3] ?? 0;
        let j = ps(1.2, -0.6, I);
        let H = j;
        if (P > 0.5) {
          const L = Math.floor((P - 1) / 64);
          const C = ps(0.6, -0.8, T);
          const q = i.has(L);
          H = Math.max(H, C * (q ? 0.2 : 1));
          if (q) {
            j = Math.max(j, C * 0.6);
          }
        }
        r.put(w, p, H, j);
      }
    }
    return r.done();
  }
  lot(t) {
    const e = new vo();
    for (const n of [t.building, ...(t.extras ?? [])]) {
      this.rect(e, n.at, n.angle, n.width + 3, n.depth + 3, 1.5, 1, 1);
    }
    const s = t.plot ?? t.at;
    this.rect(e, s, t.angle, t.frontage, t.depth, 3, 0.25, 0.3);
    this.line(e, t.front, t.building.at, 0.8, 1.2, 0.9, 0.9);
    if (t.garden) {
      this.rows(e, t.garden);
    }
    return e.done();
  }
  rows(t, e) {
    const s = this.texel;
    const n = Math.cos(e.angle);
    const a = Math.sin(e.angle);
    const i = Math.hypot(e.width, e.depth) / 2 + 1;
    for (let r = Math.floor((e.at[1] - i) / s); r <= (e.at[1] + i) / s; r++) {
      for (let c = Math.floor((e.at[0] - i) / s); c <= (e.at[0] + i) / s; c++) {
        const l = (c + 0.5) * s - e.at[0];
        const h = (r + 0.5) * s - e.at[1];
        const d = l * n + h * a;
        const u = -l * a + h * n;
        const f = Math.max(
          Math.abs(u) - e.width / 2,
          Math.abs(d) - e.depth / 2,
        );
        const m = 1 - ps(-0.5, 0.8, f);
        if (m <= 0) {
          continue;
        }
        const p = 0.5 + Math.cos((u / 1.6) * Math.PI * 2) * 0.5;
        t.put(c, r, m, m * (0.25 + ps(0.35, 0.65, p) * 0.65));
      }
    }
  }
  square(t, e) {
    const s = new vo();
    const n = this.texel;
    const a = e + 3;
    for (let i = Math.floor((t[1] - a) / n); i <= (t[1] + a) / n; i++) {
      for (let r = Math.floor((t[0] - a) / n); r <= (t[0] + a) / n; r++) {
        const c = Math.hypot((r + 0.5) * n - t[0], (i + 0.5) * n - t[1]);
        const l = 1 - ps(e - 2, e + 3, c);
        s.put(r, i, l, l);
      }
    }
    return s.done();
  }
  rect(t, e, s, n, a, i, r, c) {
    const l = this.texel;
    const h = Math.cos(s);
    const d = Math.sin(s);
    const u = Math.hypot(n, a) / 2 + i;
    for (let f = Math.floor((e[1] - u) / l); f <= (e[1] + u) / l; f++) {
      for (let m = Math.floor((e[0] - u) / l); m <= (e[0] + u) / l; m++) {
        const p = (m + 0.5) * l - e[0];
        const w = (f + 0.5) * l - e[1];
        const g = p * h + w * d;
        const y = -p * d + w * h;
        const M = Math.max(Math.abs(y) - n / 2, Math.abs(g) - a / 2);
        const b = 1 - ps(-i * 0.5, i, M);
        if (b > 0) {
          t.put(m, f, b * r, b * c);
        }
      }
    }
  }
  line(t, e, s, n, a, i, r) {
    const c = this.texel;
    const l = n + a;
    const h = s[0] - e[0];
    const d = s[1] - e[1];
    const u = h * h + d * d;
    for (
      let f = Math.floor((Math.min(e[1], s[1]) - l) / c);
      f <= (Math.max(e[1], s[1]) + l) / c;
      f++
    ) {
      for (
        let m = Math.floor((Math.min(e[0], s[0]) - l) / c);
        m <= (Math.max(e[0], s[0]) + l) / c;
        m++
      ) {
        const p = (m + 0.5) * c;
        const w = (f + 0.5) * c;
        const g = u > 0 ? io(((p - e[0]) * h + (w - e[1]) * d) / u) : 0;
        const y = Math.hypot(p - e[0] - h * g, w - e[1] - d * g);
        const M = 1 - ps(n, l, y);
        if (M > 0) {
          t.put(m, f, M * i, M * r);
        }
      }
    }
  }
  dispose() {
    this.texture.dispose();
  }
}
const Ao = sc;
const rn = -70;
const So = (o, t, e) => U(o ** 2.2, t ** 2.2, e ** 2.2);
function Bn(o, t, e, s) {
  const n = new Hn(o, t, t, e, s);
  n.minFilter = ye;
  n.magFilter = ye;
  n.generateMipmaps = false;
  n.needsUpdate = true;
  return n;
}
function Hh(o, t, e, s = 0) {
  let n = F(0);
  let a = 0.5;
  let i = 1;
  for (let r = 0; r < t; r++) {
    const c = F(1).sub(R(0.2, 0.45, e.mul(i)));
    n = n.add(Fn(U(o.mul(i), s + r * 7.1)).mul(c.mul(a)));
    a *= 0.5;
    i *= 2.03;
  }
  return n.mul(1.6);
}
class Rh {
  constructor(t, e = null) {
    x(this, "group", new ds());
    x(this, "board");
    x(this, "sun");
    x(this, "sky");
    x(this, "textures");
    x(this, "look");
    x(this, "use");
    x(this, "heights");
    x(this, "heightSide");
    x(this, "hour", 15.5);
    x(this, "uniforms", {
      time: E(0),
      night: E(0),
    });
    x(this, "waterLook");
    x(this, "water");
    x(this, "level0");
    x(this, "trickle");
    x(this, "wet");
    x(this, "steps");
    x(this, "rise");
    x(this, "reach", 0);
    x(this, "tableMoved", false);
    x(this, "reshapeTimer", 0);
    x(this, "reshapedAt", 0);
    x(this, "ground");
    x(this, "waterMesh");
    x(this, "sides", []);
    x(this, "keepDirty", false);
    x(this, "air");
    x(this, "sunLit", new Wt());
    this.board = t;
    this.air = e;
    const { land: s, spec: n } = t;
    const a = s.size;
    const i = s.planet.faces[n.face];
    const r = (m) => {
      const p = new Uint16Array(m.length);
      for (let w = 0; w < m.length; w++) {
        p[w] = Xn.toHalfFloat(m[w]);
      }
      return p;
    };
    this.textures = {
      land: Bn(r(i.land), a, Ys, Hs),
      water: Bn(r(i.water), a, Ys, Hs),
      cover: Bn(i.cover, a, Ys, Tn),
      keep: Bn(s.keep[n.face], dt, Mi, Tn),
    };
    this.look = new Vi();
    this.use = new jh(t);
    this.heightSide = Math.round(t.size / Ao) + 1;
    this.heights = new Float32Array(this.heightSide * this.heightSide);
    const c = this.groundGeometry();
    this.waterLook = new Ph();
    const l = this.heightSide;
    this.level0 = new Float32Array(l * l);
    this.trickle = new Float32Array(l * l);
    this.wet = new Uint8Array(l * l);
    this.steps = new Uint16Array(l * l);
    this.rise = Bn(new Uint16Array(l * l), l, Mi, Hs);
    this.waterLevels();
    this.ground = new Ke(c, this.groundMaterial());
    this.ground.receiveShadow = true;
    this.ground.castShadow = true;
    this.group.add(this.ground);
    this.waterMesh = new Ke(
      this.waterGeometry(),
      this.waterLook.surface(
        this.look,
        this.maps(),
        this.uniforms.time,
        this.uniforms.night,
      ),
    );
    this.waterMesh.receiveShadow = true;
    this.group.add(this.waterMesh);
    for (const m of this.sideMeshes()) {
      this.sides.push(m);
      this.group.add(m);
    }
    const h = this.waterLook;
    this.water = {
      look: h,
      get table() {
        return h.u.table.value;
      },
      setTable: (m) => this.setTable(m),
    };
    const d = t.size;
    this.sun = new p0("#fff3df", 3.2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(4096, 4096);
    const u = this.sun.shadow.camera;
    u.left = -d * 0.75;
    u.right = d * 0.75;
    u.top = d * 0.75;
    u.bottom = -d * 0.75;
    u.near = 10;
    u.far = d * 3;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.6;
    this.sun.target.position.set(d / 2, 0, d / 2);
    this.group.add(this.sun, this.sun.target);
    this.sky = new g0("#bcd6ff", "#5d5236", 1.1);
    this.group.add(this.sky);
    const f = e == null ? undefined : e.shade;
    if (f) {
      this.sun.colorNode = E(this.sunLit).mul(f(_e));
    }
    this.setHour(this.hour);
  }
  setHour(t) {
    this.hour = t;
    const e = this.air;
    if (e) {
      const f = e.setHour(t, this.sun, this.sky);
      const m = this.board.size;
      this.sun.position.set(m / 2, 0, m / 2).addScaledVector(e.toSun, m * 1.4);
      const p = Math.max(0, e.sunUp);
      this.uniforms.night.value = Math.min(
        1,
        f + (1 - Math.min(1, p / 0.1)) * 0.6,
      );
      this.sunLit.copy(this.sun.color).multiplyScalar(this.sun.intensity);
      return;
    }
    const s = ((t - 6) / 12) * Math.PI;
    const n = Math.sin(s);
    const a = this.board.size;
    const i = new _(-Math.cos(s), Math.max(n, -0.3), 0.35).normalize();
    this.sun.position.set(a / 2, 0, a / 2).addScaledVector(i, a * 1.4);
    const r = Math.max(0, n);
    const c = new Wt("#fff4e2");
    const l = new Wt("#ffb25e");
    const h = new Wt("#ff6a3a");
    const d =
      r > 0.35
        ? c
        : r > 0.12
          ? l.clone().lerp(c, (r - 0.12) / 0.23)
          : h.clone().lerp(l, r / 0.12);
    const u = 1 - Math.min(1, Math.max(0, (n + 0.08) / 0.2));
    this.sun.color.copy(d).lerp(new Wt("#8fa8ff"), u);
    this.sun.intensity =
      Math.min(1, Math.max(0, n + 0.05) / 0.25) * 3.4 * (1 - u) + u * 0.35;
    if (u > 0.5) {
      this.sun.position
        .set(a / 2, 0, a / 2)
        .addScaledVector(
          i.set(-i.x, Math.abs(i.y) + 0.4, -i.z).normalize(),
          a * 1.4,
        );
    }
    this.sky.color
      .set("#bcd6ff")
      .lerp(new Wt("#ffcf9e"), (1 - r) * 0.35 * (1 - u))
      .lerp(new Wt("#1b2a55"), u);
    this.sky.groundColor.set("#5d5236").lerp(new Wt("#0c0d14"), u);
    this.sky.intensity = (1 - u * 0.75) * 1.15;
    this.uniforms.night.value = Math.min(
      1,
      u + (1 - Math.min(1, r / 0.1)) * 0.6,
    );
  }
  groundGeometry() {
    const t = this.board;
    const e = Math.round(t.size / Ao);
    const s = e + 1;
    const n = new Float32Array(s * s * 3);
    const a = new Float32Array(s * s * 2);
    for (let c = 0; c <= e; c++) {
      for (let l = 0; l <= e; l++) {
        const h = (l / e) * t.size;
        const d = (c / e) * t.size;
        const u = t.cellAt(h, d);
        const f = t.ground(h, d);
        const m = c * s + l;
        n.set([h, f, d], m * 3);
        this.heights[m] = f;
        a.set([u.i, u.j], m * 2);
      }
    }
    const i = [];
    for (let c = 0; c < e; c++) {
      for (let l = 0; l < e; l++) {
        const h = c * s + l;
        i.push(h, h + s, h + 1, h + 1, h + s, h + s + 1);
      }
    }
    const r = new Ms();
    r.setAttribute("position", new ht(n, 3));
    r.setAttribute("cell", new ht(a, 2));
    r.setIndex(i);
    r.computeVertexNormals();
    r.computeBoundingSphere();
    return r;
  }
  groundMaterial() {
    const t = new us({
      roughness: 0.92,
    });
    const e = _e.xz;
    const s = Nt(vt("normal", "vec3"));
    const n = this.look.paint(
      {
        p: e,
        height: _e.y,
        slope: F(1).sub(s.y),
        px: ce(Os(e)),
      },
      this.maps(),
    );
    const a = vh(
      n.albedo,
      n.roughness,
      e,
      ce(Os(e)),
      n.use,
      n.meadow,
      this.look.textures.noise,
    );
    t.colorNode = a.rgb;
    t.roughnessNode = a.a;
    t.normalNode = oa.mul(Mt(Vi.detailNormal(s, n.relief), 0)).xyz.normalize();
    return t;
  }
  traceable() {
    return {
      ground: this.ground,
      water: this.waterMesh,
      sides: this.sides,
    };
  }
  maps() {
    const t = this.board;
    return {
      land: this.textures.land,
      water: this.textures.water,
      cover: this.textures.cover,
      keep: this.textures.keep,
      use: this.use.texture,
      cellM: t.cellM,
      corner: [t.spec.i0, t.spec.j0],
      size: t.land.size,
      board: t.size,
      rise: this.rise,
      riseSize: this.heightSide,
      table: this.waterLook.u.table,
    };
  }
  surface() {
    const t = this.heights;
    const e = this.waterLook.u.table.value;
    const s = new Float32Array(t.length);
    for (let n = 0; n < t.length; n++) {
      s[n] = Math.max(t[n], this.level0[n] + e, t[n] + this.trickle[n]);
    }
    return s;
  }
  groundAt(t, e) {
    const s = this.heightSide;
    const n = s - 1;
    const a = this.board.size / n;
    const i = Math.min(n - 0.0001, Math.max(0, t / a));
    const r = Math.min(n - 0.0001, Math.max(0, e / a));
    const c = Math.floor(i);
    const l = Math.floor(r);
    const h = i - c;
    const d = r - l;
    const u = this.heights;
    const f = u[l * s + c];
    const m = u[l * s + c + 1];
    const p = u[(l + 1) * s + c];
    const w = u[(l + 1) * s + c + 1];
    let g;
    let y;
    let M;
    if (h + d < 1) {
      g = f + h * (m - f) + d * (p - f);
      y = (m - f) / a;
      M = (p - f) / a;
    } else {
      g = w + (1 - h) * (p - w) + (1 - d) * (m - w);
      y = (w - p) / a;
      M = (w - m) / a;
    }
    return [g, 1 / Math.sqrt(1 + y * y + M * M)];
  }
  waterLevels() {
    const t = this.board;
    const e = this.heightSide;
    const s = e - 1;
    const n = this.level0;
    const a = this.trickle;
    const i = this.wet;
    const r = new Int32Array(e * e);
    let c = 0;
    const l = {
      face: 0,
      i: 0,
      j: 0,
    };
    for (let m = 0; m <= s; m++) {
      for (let p = 0; p <= s; p++) {
        const w = (p / s) * t.size;
        const g = (m / s) * t.size;
        const y = m * e + p;
        a[y] = -1000;
        t.cellAt(w, g, l);
        const M = t.land.land(l, 1);
        if (M > 0.6 && t.land.water(l, 0) > 0.4) {
          continue;
        }
        const b = t.waterLevel(w, g);
        if (
          !(b <= this.heights[y] + 0.001) &&
          ((n[y] = b), (i[y] = 1), (r[c++] = y), M > 0)
        ) {
          const A = -t.riverEdge(w, g) * Vt;
          a[y] = (A - 3) * 0.04;
        }
      }
    }
    const h = i.slice();
    const d = this.steps;
    for (let m = 0; m < c; m++) {
      const p = r[m];
      const w = p % e;
      const g = (p - w) / e;
      const y = (M) => {
        if (!h[M]) {
          h[M] = 1;
          n[M] = n[p];
          d[M] = Math.min(65535, d[p] + 1);
          r[c++] = M;
        }
      };
      if (w > 0) {
        y(p - 1);
      }
      if (w < s) {
        y(p + 1);
      }
      if (g > 0) {
        y(p - e);
      }
      if (g < s) {
        y(p + e);
      }
    }
    if (c === 0) {
      for (let m = 0; m < n.length; m++) {
        n[m] = this.heights[m] - 50;
      }
    }
    const u = new Float32Array(n.length);
    for (let m = 0; m < 6; m++) {
      u.set(n);
      for (let p = 1; p < s; p++) {
        for (let w = 1; w < s; w++) {
          const g = p * e + w;
          if (!i[g]) {
            n[g] = (u[g] * 4 + u[g - 1] + u[g + 1] + u[g - e] + u[g + e]) / 8;
          }
        }
      }
    }
    for (let m = 0; m < n.length; m++) {
      if (i[m] || n[m] <= this.heights[m]) {
        continue;
      }
      const p = 0.25 + d[m] * Ao * 0.01;
      n[m] = this.heights[m] - p;
    }
    const f = this.rise.image.data;
    for (let m = 0; m < f.length; m++) {
      const p = Math.max(-60, Math.min(60, this.heights[m] - n[m]));
      f[m] = Xn.toHalfFloat(p);
    }
    this.rise.needsUpdate = true;
  }
  regrade(t) {
    const e = this.board.grade;
    const s = this.heightSide;
    const n = s - 1;
    const a = this.ground.geometry;
    const i = a.attributes.position;
    const r = a.attributes.normal;
    const c = i.array;
    const l = this.rise.image.data;
    for (let y = t.j0; y <= t.j1; y++) {
      for (let M = t.i0; M <= t.i1; M++) {
        const b = y * s + M;
        const A = e.vertex(b);
        this.heights[b] = A;
        c[b * 3 + 1] = A;
        if (!this.wet[b] && this.level0[b] > A) {
          this.level0[b] = A - (0.25 + this.steps[b] * Ao * 0.01);
        }
        const v = Math.max(-60, Math.min(60, A - this.level0[b]));
        l[b] = Xn.toHalfFloat(v);
      }
    }
    const h = Math.max(0, t.i0 - 1);
    const d = Math.max(0, t.j0 - 1);
    const u = Math.min(n, t.i1 + 1);
    const f = Math.min(n, t.j1 + 1);
    const m = r.array;
    for (let y = d; y <= f; y++) {
      for (let M = h; M <= u; M++) {
        m.fill(0, (y * s + M) * 3, (y * s + M) * 3 + 3);
      }
    }
    const p = (y, M, b) => {
      const A = c[y * 3];
      const v = c[y * 3 + 1];
      const k = c[y * 3 + 2];
      const z = c[b * 3] - c[M * 3];
      const S = c[b * 3 + 1] - c[M * 3 + 1];
      const I = c[b * 3 + 2] - c[M * 3 + 2];
      const T = A - c[M * 3];
      const P = v - c[M * 3 + 1];
      const j = k - c[M * 3 + 2];
      const H = S * j - I * P;
      const L = I * T - z * j;
      const C = z * P - S * T;
      for (const q of [y, M, b]) {
        const O = q % s;
        const D = (q - O) / s;
        if (!(O < h) && !(O > u) && !(D < d) && !(D > f)) {
          m[q * 3] += H;
          m[q * 3 + 1] += L;
          m[q * 3 + 2] += C;
        }
      }
    };
    for (let y = Math.max(0, d - 1); y < Math.min(n, f + 1); y++) {
      for (let M = Math.max(0, h - 1); M < Math.min(n, u + 1); M++) {
        const b = y * s + M;
        p(b, b + s, b + 1);
        p(b + 1, b + s, b + s + 1);
      }
    }
    for (let y = d; y <= f; y++) {
      for (let M = h; M <= u; M++) {
        const b = (y * s + M) * 3;
        const A = Math.hypot(m[b], m[b + 1], m[b + 2]) || 1;
        m[b] /= A;
        m[b + 1] /= A;
        m[b + 2] /= A;
      }
    }
    const w = d * s * 3;
    const g = (f - d + 1) * s * 3;
    for (const y of [i, r]) {
      y.addUpdateRange(w, g);
      y.needsUpdate = true;
    }
    this.rise.needsUpdate = true;
  }
  waterGeometry() {
    const t = this.board;
    const e = this.heightSide;
    const s = e - 1;
    const n = this.level0;
    const a = this.trickle;
    const i = this.reach;
    const r = new Uint8Array(e * e);
    for (let g = 0; g < r.length; g++) {
      const y = Math.max(n[g] + i, this.heights[g] + a[g]);
      r[g] = y > this.heights[g] + 0.001 ? 1 : 0;
    }
    const c = new Int32Array(e * e).fill(-1);
    const l = [];
    const h = [];
    const d = [];
    const u = [];
    const f = [];
    const m = (g, y) => {
      const M = y * e + g;
      if (c[M] < 0) {
        c[M] = l.length / 3;
        l.push((g / s) * t.size, n[M], (y / s) * t.size);
        h.push(this.heights[M]);
        d.push(n[M]);
        u.push(a[M]);
      }
      return c[M];
    };
    for (let g = 0; g < s; g++) {
      for (let y = 0; y < s; y++) {
        const M = g * e + y;
        if (!r[M] && !r[M + 1] && !r[M + e] && !r[M + e + 1]) {
          continue;
        }
        const b = m(y, g);
        const A = m(y + 1, g);
        const v = m(y, g + 1);
        const k = m(y + 1, g + 1);
        f.push(b, v, A, A, v, k);
      }
    }
    const p = new Ms();
    p.setAttribute("position", new ht(new Float32Array(l), 3));
    const w = new Float32Array(l.length);
    for (let g = 1; g < w.length; g += 3) {
      w[g] = 1;
    }
    p.setAttribute("normal", new ht(w, 3));
    p.setAttribute("ground", new ht(new Float32Array(h), 1));
    p.setAttribute("level", new ht(new Float32Array(d), 1));
    p.setAttribute("trickle", new ht(new Float32Array(u), 1));
    p.setIndex(f);
    p.computeBoundingSphere();
    if (p.boundingSphere) {
      p.boundingSphere.radius += 40;
    }
    return p;
  }
  setTable(t) {
    const e = Math.max(-30, Math.min(40, t));
    this.waterLook.u.table.value = e;
    const s = performance.now();
    if (
      !this.tableMoved ||
      (e > this.reach - 0.5 && s - this.reshapedAt > 300)
    ) {
      this.tableMoved = true;
      this.reshape(e, false);
    }
    clearTimeout(this.reshapeTimer);
    this.reshapeTimer = window.setTimeout(() => this.reshape(e, true), 250);
  }
  reshape(t, e) {
    this.reshapedAt = performance.now();
    const s = Math.max(t, 0) + (e ? 0 : 2);
    if (s !== this.reach) {
      this.reach = s;
      const a = this.waterMesh.geometry;
      this.waterMesh.geometry = this.waterGeometry();
      a.dispose();
    }
    const n = this.sides[1];
    if (n) {
      const a = n.geometry;
      n.geometry = this.sideWater(t);
      a.dispose();
    }
  }
  *edgeSteps() {
    const t = this.heightSide;
    const e = t - 1;
    for (const [s, n, a, i] of [
      [0, 0, 1, 0],
      [1, 0, 0, 1],
      [1, 1, -1, 0],
      [0, 1, 0, -1],
    ]) {
      for (let r = 0; r < e; r++) {
        const c = s * e + a * r;
        const l = n * e + i * r;
        yield [l * t + c, (l + i) * t + c + a];
      }
    }
  }
  vertexAt(t) {
    const e = this.heightSide;
    const s = t % e;
    const n = this.board.size / (e - 1);
    return [s * n, ((t - s) / e) * n];
  }
  sideWater(t) {
    const e = this.heights;
    const s = [];
    const n = [];
    const a = (r) => Math.max(this.level0[r] + t, e[r] + this.trickle[r]);
    for (const [r, c] of this.edgeSteps()) {
      const [l, h] = this.vertexAt(r);
      const [d, u] = this.vertexAt(c);
      const f = e[r];
      const m = e[c];
      const p = a(r);
      const w = a(c);
      if (p > f && w > m) {
        s.push(l, p, h, l, f, h, d, m, u);
        s.push(l, p, h, d, m, u, d, w, u);
        n.push(p, p, w, p, w, w);
      } else if (p > f || w > m) {
        const g = (p - f) / (p - f - (w - m));
        const y = [l + (d - l) * g, f + (m - f) * g, h + (u - h) * g];
        const [M, b, A, v] = p > f ? [l, p, f, h] : [d, w, m, u];
        s.push(M, b, v, M, A, v, ...y);
        n.push(b, b, y[1]);
      }
    }
    const i = new Ms();
    i.setAttribute("position", new ht(new Float32Array(s), 3));
    i.computeVertexNormals();
    i.setAttribute("top", new ht(new Float32Array(n), 1));
    return i;
  }
  sideMeshes() {
    const t = this.heights;
    const e = [];
    const s = [];
    for (const [p, w] of this.edgeSteps()) {
      const [g, y] = this.vertexAt(p);
      const [M, b] = this.vertexAt(w);
      const A = t[p];
      const v = t[w];
      e.push(g, A, y, g, rn, y, M, rn, b);
      e.push(g, A, y, M, rn, b, M, v, b);
      s.push(A, rn, rn, A, rn, v);
    }
    const n = (p) => {
      const w = new Ms();
      w.setAttribute("position", new ht(new Float32Array(p), 3));
      w.computeVertexNormals();
      return w;
    };
    const a = new us({
      roughness: 1,
      side: xs,
    });
    const i = _e.y;
    const c = vt("top", "float").sub(i);
    const l = Hh(kt(_e.x.add(_e.z).div(30), i.div(6)), 2, F(0))
      .mul(0.5)
      .add(0.5);
    const h = N(So(0.22, 0.15, 0.1), So(0.5, 0.29, 0.17), R(0.8, 3, c));
    const d = N(So(0.42, 0.38, 0.34), So(0.32, 0.3, 0.29), l);
    a.colorNode = N(h, d, R(8, 20, c.add(l.mul(6))));
    const u = n(e);
    u.setAttribute("top", new ht(new Float32Array(s), 1));
    const f = new Ke(u, a);
    f.castShadow = true;
    f.receiveShadow = true;
    const m = new Ke(this.sideWater(0), this.waterLook.side());
    m.renderOrder = 2;
    return [f, m];
  }
  keepChanged() {
    this.keepDirty = true;
  }
  update(t, e) {
    this.uniforms.time.value += t;
    this.sunLit.copy(this.sun.color).multiplyScalar(this.sun.intensity);
    if (this.keepDirty) {
      this.keepDirty = false;
      this.textures.keep.needsUpdate = true;
    }
    if (e) {
      this.use.flush(e);
    }
  }
  dispose() {
    this.ground.geometry.dispose();
    this.waterMesh.geometry.dispose();
    for (const t of this.sides) {
      t.geometry.dispose();
    }
    this.rise.dispose();
    clearTimeout(this.reshapeTimer);
    for (const t of Object.values(this.textures)) {
      t.dispose();
    }
    this.look.dispose();
    this.waterLook.dispose();
    this.use.dispose();
  }
}
const oe = {
  length: 64,
  width: 24,
  gap: 5,
  split: 0.35,
  steepest: 0.42,
  paddyReach: 90,
  paddies: 0.65,
  hedges: 0.45,
};
const dc = [
  ["maize", 3],
  ["manioc", 2.4],
  ["beans", 1.6],
  ["sugarcane", 1.2],
  ["pasture", 1.8],
  ["fallow", 0.8],
  ["pineapple", 0.8],
  ["yam", 0.6],
  ["vegetables", 0.5],
];
const Oh = dc.reduce((o, [, t]) => o + t, 0);
const Lh = 380;
const Ki = 11;
const qn = 13;
const Yi = 7;
const Xi = 3.5;
function Se(...o) {
  let t = 2654435769;
  for (const e of o) {
    t = Math.imul(t ^ (Math.round(e) | 0), 2246822507);
    t ^= t >>> 13;
    t = Math.imul(t, 3266489909);
    t ^= t >>> 16;
  }
  return t >>> 0;
}
const rs = (o) => (o % 100003) / 100003;
function ci(o, t) {
  const e = o.land;
  const s = e.water(t, 0);
  const n = s < 1.5 ? Zs(e.land(t, 2), e.land(t, 3)) : Infinity;
  return Math.min(e.land(t, 1), s, n) * Vt;
}
function ha(o) {
  const t = Math.cos(o.angle);
  const e = Math.sin(o.angle);
  return {
    ux: t,
    uz: e,
    vx: -e,
    vz: t,
  };
}
function Xo(o, t, e) {
  const { ux: s, uz: n, vx: a, vz: i } = ha(o);
  const r = t - o.ox;
  const c = e - o.oz;
  return [r * s + c * n, r * a + c * i];
}
function ie(o, t, e) {
  const { ux: s, uz: n, vx: a, vz: i } = ha(o);
  return [o.ox + t * s + e * a, o.oz + t * n + e * i];
}
function Nh(o, t) {
  if (!o.stagger || t === 0) {
    return 0;
  } else {
    return rs(Se(o.seed, t, 3)) * (o.length + o.gap);
  }
}
function Ji(o, t, e, s, n) {
  const { ux: a, uz: i } = ha(o);
  const [r, c] = ie(o, (t + e) / 2, (s + n) / 2);
  return {
    cx: r,
    cz: c,
    ux: a,
    uz: i,
    hu: (e - t) / 2,
    hv: (n - s) / 2,
  };
}
function zo(o, t, e) {
  const s = t.cx - o.cx;
  const n = t.cz - o.cz;
  const a = (i, r, c) =>
    i.hu * Math.abs(i.ux * r + i.uz * c) +
    i.hv * Math.abs(-i.uz * r + i.ux * c);
  for (const [i, r] of [
    [o.ux, o.uz],
    [-o.uz, o.ux],
    [t.ux, t.uz],
    [-t.uz, t.ux],
  ]) {
    if (Math.abs(s * i + n * r) > a(o, i, r) + a(t, i, r) + e) {
      return false;
    }
  }
  return true;
}
function ga(o, t, e, s, n) {
  return [ie(o, t, s), ie(o, e, s), ie(o, e, n), ie(o, t, n)];
}
class Ch {
  constructor(t, e, s, n) {
    x(this, "world");
    x(this, "spot", {
      face: 0,
      i: 0,
      j: 0,
    });
    x(this, "ground", new Map());
    x(this, "plots", []);
    x(this, "homes", []);
    this.world = t;
    const a = n + oe.length * 2 + 60;
    for (const i of t.steads.steads.values()) {
      if (i.going) {
        continue;
      }
      const r = i.metres ?? 256;
      if (!(Math.hypot(i.x - e, i.z - s) > a + r * 0.75)) {
        if (i.plots && i.frame) {
          for (const c of i.plots) {
            this.plots.push(Ji(i.frame, c.u0, c.u1, c.v0, c.v1));
          }
        } else {
          this.homes.push(i);
        }
      }
    }
  }
  groundAt(t, e) {
    const s = Math.round(t / 2) * 65536 + Math.round(e / 2);
    const n = this.ground.get(s);
    if (n !== undefined) {
      return n;
    }
    const a = this.judge(t, e);
    this.ground.set(s, a);
    return a;
  }
  judge(t, e) {
    const { patch: s, roads: n, towns: a } = this.world;
    const i = 12;
    if (t < i || e < i || t > s.size - i || e > s.size - i) {
      return "the board’s edge";
    }
    const r = s.land;
    const c = s.cellAt(t, e, this.spot);
    if (ci(s, c) < 4) {
      return "the water";
    }
    if (r.cover(c, 3) > 0.45) {
      return "bare rock";
    }
    const l = 8;
    if (
      Math.hypot(
        s.landHeightAt(t + l, e) - s.landHeightAt(t - l, e),
        s.landHeightAt(t, e + l) - s.landHeightAt(t, e - l),
      ) /
        (l * 2) >
      oe.steepest
    ) {
      return "too steep";
    } else if (n.covers(t, e, 3)) {
      return "a road";
    } else if (a.densityAt(t, e) > 0.3) {
      return "a town";
    } else {
      return null;
    }
  }
  homeAt(t, e, s) {
    const n = t.metres ?? 256;
    const a = e - t.x + n / 2;
    const i = s - t.z + n / 2;
    if (a < 0 || i < 0 || a > n || i > n) {
      return false;
    }
    if (!t.tile || !t.plan) {
      return Math.hypot(e - t.x, s - t.z) < n * 0.45;
    }
    const r = t.tileN ?? Math.round(Math.sqrt(t.tile.length / 4));
    const c = Math.min(r - 1, Math.max(0, Math.floor((a / n) * r)));
    const h =
      (Math.min(r - 1, Math.max(0, Math.floor((i / n) * r))) * r + c) * 4;
    return t.tile[h + 1] < 2.5 || t.tile[h + 2] < oe.gap * 0.6;
  }
  blocked(t, e, s, n, a) {
    const i = Ji(t, e, s, n, a);
    for (const u of this.plots) {
      if (zo(i, u, t.gap * 0.98)) {
        return "farmed already";
      }
    }
    const r = this.homes.filter((u) => {
      const f = u.metres ?? 256;
      return (
        Math.abs(u.x - i.cx) < f / 2 + i.hu + i.hv &&
        Math.abs(u.z - i.cz) < f / 2 + i.hu + i.hv
      );
    });
    for (const u of r) {
      const f = u.plan;
      if (!f) {
        continue;
      }
      const m = u.metres ?? 256;
      const p = u.x - m / 2;
      const w = u.z - m / 2;
      if (
        zo(
          i,
          {
            cx: u.x,
            cz: u.z,
            ux: 1,
            uz: 0,
            hu: m / 2,
            hv: m / 2,
          },
          0,
        )
      ) {
        for (const g of f.buildings) {
          const y = Math.hypot(g.width, g.depth) / 2 + 3;
          const M = {
            cx: p + g.at[0],
            cz: w + g.at[1],
            ux: 1,
            uz: 0,
            hu: y,
            hv: y,
          };
          if (zo(i, M, 0)) {
            return "a homestead";
          }
        }
        for (const g of u.trees) {
          if (g.cut || g.height < 1.5) {
            continue;
          }
          const y = Math.max(0.8, g.width * 0.35);
          const M = {
            cx: g.x,
            cz: g.z,
            ux: 1,
            uz: 0,
            hu: y,
            hv: y,
          };
          if (zo(i, M, 0)) {
            return "a homestead’s trees";
          }
        }
      }
    }
    const c = 1;
    const l = (u, f) => ie(t, u, f);
    if (r.length) {
      for (let u = e - c; u <= s + c + 0.000001; u += Xi) {
        for (let f = n - c; f <= a + c + 0.000001; f += Xi) {
          const [m, p] = l(Math.min(u, s + c), Math.min(f, a + c));
          for (const w of r) {
            if (this.homeAt(w, m, p)) {
              return "a homestead";
            }
          }
        }
      }
    }
    const h = Math.max(1, Math.ceil((s - e) / Yi));
    const d = Math.max(1, Math.ceil((a - n) / Yi));
    for (let u = 0; u <= h; u++) {
      for (let f = 0; f <= d; f++) {
        const [m, p] = l(e + ((s - e) * u) / h, n + ((a - n) * f) / d);
        const w = this.groundAt(m, p);
        if (w) {
          return w;
        }
      }
    }
    return null;
  }
}
function Bh(o, t, e, s) {
  var y;
  let n = null;
  let a = s + oe.length * 1.5 + oe.gap;
  for (const M of o.steads.steads.values()) {
    if (!M.going && !!M.plots && !!M.frame) {
      for (const b of M.plots) {
        const A = Math.hypot(b.x - t, b.z - e);
        if (A < a) {
          a = A;
          n = M;
        }
      }
    }
  }
  if (n != null && n.frame) {
    return {
      frame: n.frame,
      from: n,
    };
  }
  let i = null;
  a = Infinity;
  for (const M of o.steads.steads.values()) {
    if (M.going || M.plots || (y = M.plan) == null || !y.fields.length) {
      continue;
    }
    const b = M.metres ?? 256;
    const A = Math.hypot(M.x - t, M.z - e);
    if (A < s + b * 0.6 && A < a) {
      a = A;
      i = M;
    }
  }
  if (i != null && i.plan) {
    const M = i.plan;
    const b = i.metres ?? 256;
    const k = {
      ox: 0,
      oz: 0,
      angle:
        ((M.fields.reduce((O, D) => (D.area > O.area ? D : O)).rows.angle %
          Math.PI) +
          Math.PI) %
        Math.PI,
      length: oe.length,
      width: oe.width,
      gap: oe.gap,
      stagger: false,
      seed: Se(i.seed, 17),
    };
    let z = Infinity;
    let S = -Infinity;
    let I = Infinity;
    let T = -Infinity;
    for (const O of M.fields) {
      for (const [D, B] of O.outline) {
        const [$, G] = Xo(k, i.x + D - b / 2, i.z + B - b / 2);
        z = Math.min(z, $);
        S = Math.max(S, $);
        I = Math.min(I, G);
        T = Math.max(T, G);
      }
    }
    const [P, j] = Xo(k, t, e);
    const H = P > (z + S) / 2 ? S + k.gap : z - k.gap - k.length;
    const L = j > (I + T) / 2 ? T + k.gap : I - k.gap - k.width;
    const [C, q] = ie(k, H, L);
    k.ox = C;
    k.oz = q;
    return {
      frame: k,
      from: i,
    };
  }
  const { patch: r } = o;
  const c = 24;
  const l = r.landHeightAt(t + c, e) - r.landHeightAt(t - c, e);
  const h = r.landHeightAt(t, e + c) - r.landHeightAt(t, e - c);
  const d = Se(r.land.planet.spec.seed, t, e, 23);
  const f = {
    ox: 0,
    oz: 0,
    angle:
      (((Math.hypot(l, h) / (c * 2) > 0.015
        ? Math.atan2(l, -h)
        : rs(Se(d, 1)) * Math.PI) %
        Math.PI) +
        Math.PI) %
      Math.PI,
    length: oe.length,
    width: oe.width,
    gap: oe.gap,
    stagger: true,
    seed: d,
  };
  const { ux: m, uz: p, vx: w, vz: g } = ha(f);
  f.ox = t - m * (f.length / 2) - w * (f.width / 2);
  f.oz = e - p * (f.length / 2) - g * (f.width / 2);
  return {
    frame: f,
    from: null,
  };
}
function qh(o, t, e, s, n) {
  const { patch: a } = o;
  const i = a.cellAt(e, s);
  const r = ci(a, i);
  const c = 10;
  const l =
    Math.hypot(
      a.landHeightAt(e + c, s) - a.landHeightAt(e - c, s),
      a.landHeightAt(e, s + c) - a.landHeightAt(e, s - c),
    ) /
    (c * 2);
  const h = Se(t.seed, n, 41);
  if (r < oe.paddyReach && l < 0.05 && rs(h) < oe.paddies) {
    if (rs(Se(h, 2)) < 0.85) {
      return "rice";
    } else {
      return "taro";
    }
  }
  let d = rs(Se(h, 5)) * Oh;
  for (const [u, f] of dc) {
    d -= f;
    if (d < 0) {
      return u;
    }
  }
  return "maize";
}
function Dh(o, t, e, s, n = () => null) {
  var M;
  const { frame: a, from: i } = Bh(o, t, e, s);
  const r = new Ch(o, t, e, s);
  const c = a.length + a.gap;
  const l = a.width + a.gap;
  const [h, d] = Xo(a, t, e);
  const u = [];
  const f = new Map();
  const m = (b, A, v, k, z, S, I) => {
    const T = z - k;
    const P = I - S;
    const j = [
      [k, z, S, I],
      [k, k + T * 0.66, S, I],
      [z - T * 0.66, z, S, I],
      [k, k + T * 0.45, S, I],
      [z - T * 0.45, z, S, I],
      [k, z, S, S + P * 0.5 - a.gap / 4],
      [k, z, I - P * 0.5 + a.gap / 4, I],
    ];
    let H = null;
    for (const [L, C, q, O] of j) {
      const D = C - L;
      const B = O - q;
      if (D < Ki || B < Ki || D * B < Lh) {
        continue;
      }
      const $ = r.blocked(a, L, C, q, O);
      if ($) {
        H ??= $;
        continue;
      }
      const [G, V] = ie(a, (L + C) / 2, (q + O) / 2);
      const J = Se(b, A, v);
      const Q = qh(o, a, G, V, J);
      const Y = rs(Se(a.seed, J, 7)) < 0.12;
      let ct = 0;
      if (v === 0 && rs(Se(a.seed, b, A, 11)) < oe.hedges * 0.6) {
        ct |= 1;
      }
      if (rs(Se(a.seed, A, 13)) < oe.hedges) {
        ct |= 2;
      }
      u.push({
        u0: L,
        u1: C,
        v0: q,
        v1: O,
        x: G,
        z: V,
        outline: ga(a, L, C, q, O),
        crop: Q,
        rows: a.angle + (Y ? Math.PI / 2 : 0),
        hedges: ct,
      });
      return;
    }
    if (H) {
      f.set(H, (f.get(H) ?? 0) + 1);
    }
  };
  const p = Math.floor((d - s) / l);
  const w = Math.ceil((d + s) / l);
  for (let b = p; b <= w; b++) {
    const A = Nh(a, b);
    const v = b * l;
    const k = v + a.width;
    const z = Math.floor((h - s - A) / c) - 1;
    const S = Math.ceil((h + s - A) / c) + 1;
    for (let I = z; I <= S; I++) {
      const T = A + I * c;
      const P = T + a.length;
      if (!(Math.hypot((T + P) / 2 - h, (v + k) / 2 - d) > s)) {
        if (rs(Se(a.seed, I, b, 29)) < oe.split) {
          const j = 0.35 + rs(Se(a.seed, I, b, 31)) * 0.3;
          const H = T + a.length * j;
          m(I, b, 1, T, H - a.gap / 2, v, k);
          m(I, b, 2, H + a.gap / 2, P, v, k);
        } else {
          m(I, b, 0, T, P, v, k);
        }
      }
    }
  }
  let g = null;
  if (!i && u.length >= 2) {
    const b = n(t, e) ?? [t, e];
    const A = u
      .map((v, k) => ({
        k,
        d: Math.hypot(v.x - b[0], v.z - b[1]),
      }))
      .sort((v, k) => v.d - k.d);
    for (const { k: v } of A) {
      const k = u[v];
      if (k.u1 - k.u0 < qn + a.gap + 18) {
        continue;
      }
      const z =
        Math.hypot(...Zi(ie(a, k.u0, (k.v0 + k.v1) / 2), b)) <=
        Math.hypot(...Zi(ie(a, k.u1, (k.v0 + k.v1) / 2), b));
      const S = z ? k.u0 : k.u1 - qn;
      const I = S + qn;
      if (z) {
        k.u0 += qn + a.gap;
      } else {
        k.u1 -= qn + a.gap;
      }
      const [T, P] = ie(a, (k.u0 + k.u1) / 2, (k.v0 + k.v1) / 2);
      k.x = T;
      k.z = P;
      k.outline = ga(a, k.u0, k.u1, k.v0, k.v1);
      const [j, H] = ie(a, (S + I) / 2, (k.v0 + k.v1) / 2);
      g = {
        x: j,
        z: H,
        angle: a.angle + (z ? Math.PI : 0),
        yard: ga(a, S, I, k.v0 + 2, k.v1 - 2),
      };
      break;
    }
  }
  let y = null;
  if (!u.length) {
    const b =
      (M = [...f.entries()].sort((A, v) => v[1] - A[1])[0]) == null
        ? undefined
        : M[0];
    y =
      b === "farmed already"
        ? "All farmed here"
        : `No room: ${b ?? "the ground"}`;
  }
  return {
    frame: a,
    plots: u,
    hut: g,
    from: i,
    note: y,
    why: f,
  };
}
const Zi = (o, t) => [o[0] - t[0], o[1] - t[1]];
function Uh(o, t, e) {
  const n = new Map();
  for (const c of o.plots) {
    const l = Math.floor(c.x / 300) * 4096 + Math.floor(c.z / 300);
    const h = n.get(l);
    if (h) {
      h.push(c);
    } else {
      n.set(l, [c]);
    }
  }
  const a = o.hut;
  let i = false;
  const r = [];
  for (const [c, l] of n) {
    let h = Infinity;
    let d = Infinity;
    let u = -Infinity;
    let f = -Infinity;
    const m = (g, y) => {
      h = Math.min(h, g);
      d = Math.min(d, y);
      u = Math.max(u, g);
      f = Math.max(f, y);
    };
    for (const g of l) {
      for (const [y, M] of g.outline) {
        m(y, M);
      }
    }
    let p = false;
    if (a && !i) {
      const g = o.plots.reduce((y, M) =>
        Math.hypot(M.x - a.x, M.z - a.z) < Math.hypot(y.x - a.x, y.z - a.z)
          ? M
          : y,
      );
      if (l.includes(g)) {
        for (const [y, M] of a.yard) {
          m(y, M);
        }
        p = true;
        i = true;
      }
    }
    const w = Math.ceil(Math.max(u - h, f - d) + 28);
    r.push({
      x: (h + u) / 2,
      z: (d + f) / 2,
      seed: Se(t, c, l.length),
      place: "plains",
      character: "stripFarm",
      fieldsOnly: true,
      metres: w,
      set: e,
      plots: l,
      frame: o.frame,
      hut: p ? a : null,
    });
  }
  return r;
}
function lf(o, t, e, s) {
  for (const n of [...o.steads.values()]) {
    if (n.going || !n.plots) {
      continue;
    }
    const a = n.metres ?? 256;
    if (Math.hypot(n.x - t, n.z - e) > s + a * 0.75) {
      continue;
    }
    const i = n.plots.filter((l) => !fc(l, t, e, s));
    const r = !!n.hut && Math.hypot(n.hut.x - t, n.hut.z - e) < s;
    if ((i.length === n.plots.length && !r) || (o.remove(n.id), !i.length)) {
      continue;
    }
    const c = {
      frame: n.frame,
      plots: i,
      hut: r ? null : (n.hut ?? null),
    };
    for (const l of Uh(c, n.seed, n.set)) {
      o.add({
        ...l,
        grown: true,
      });
    }
  }
}
function fc(o, t, e, s) {
  if (
    Math.hypot(o.x - t, o.z - e) < s ||
    o.outline.some(([a, i]) => Math.hypot(a - t, i - e) < s)
  ) {
    return true;
  }
  const n = o.outline;
  for (let a = 0; a < n.length; a++) {
    const [i, r] = n[a];
    const [c, l] = n[(a + 1) % n.length];
    const h = c - i;
    const d = l - r;
    const u = Math.max(
      0,
      Math.min(1, ((t - i) * h + (e - r) * d) / (h * h + d * d || 1)),
    );
    if (Math.hypot(i + h * u - t, r + d * u - e) < s) {
      return true;
    }
  }
  return false;
}
function hf(o, t, e, s) {
  const n = [];
  for (const a of o.steads.values()) {
    if (a.going || !a.plots) {
      continue;
    }
    const i = a.metres ?? 256;
    if (!(Math.hypot(a.x - t, a.z - e) > s + i * 0.75)) {
      for (const r of a.plots) {
        if (fc(r, t, e, s)) {
          n.push(r);
        }
      }
    }
  }
  return n;
}
function $h(o, t, e, s = 0) {
  for (const n of o.steads.values()) {
    if (n.going || !n.plots || !n.frame) {
      continue;
    }
    const a = n.metres ?? 256;
    if (Math.abs(n.x - t) > a / 2 + s || Math.abs(n.z - e) > a / 2 + s) {
      continue;
    }
    const [i, r] = Xo(n.frame, t, e);
    for (const c of n.plots) {
      if (i > c.u0 - s && i < c.u1 + s && r > c.v0 - s && r < c.v1 + s) {
        return true;
      }
    }
  }
  return false;
}
const Qi = (o, t, e) => {
  const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
  return s * s * (3 - s * 2);
};
const ke = (o, t, e) => o + (t - o) * e;
const To = (o) => o - Math.floor(o);
const qe = (o) => o ** 2.2;
function Gh(o, t, e) {
  let s;
  if (o < 0.33) {
    const u = o / 0.33;
    s = [ke(1, 1.12, u), ke(1, 1.03, u), ke(1, 0.64, u)];
  } else if (o < 0.66) {
    const u = (o - 0.33) / 0.33;
    s = [ke(0.78, 1, u), ke(0.98, 1, u), ke(1.2, 1, u)];
  } else {
    const u = (o - 0.66) / 0.34;
    s = [ke(1, 1.18, u), ke(1, 1.14, u), ke(1, 0.72, u)];
  }
  const n = ke(0.78, 1.22, To(o * 7.31));
  let a = t.map((u, f) => u * s[f] * n);
  const i = Qi(0.55, 1, To(o * 19.3)) * 0.3;
  const r = a[0] * 0.3 + a[1] * 0.55 + a[2] * 0.15;
  const c = [r * 0.97, r * 1.03, r * 0.98];
  a = a.map((u, f) => ke(u, c[f], i));
  const l = Qi(0.94, 0.99, o) * 0.6;
  const h = [qe(0.35), qe(0.45), qe(0.21)];
  a = a.map((u, f) => ke(u, h[f], l));
  const d = To(o * 71.3);
  if (d > 0.996) {
    const u =
      To(o * 13.7) < 0.8
        ? [qe(0.78), qe(0.62), qe(0.1)]
        : [qe(0.72), qe(0.72), qe(0.64)];
    a = a.map((f, m) => ke(f, u[m], 0.55));
  } else if (d < 0.015) {
    const u = [qe(0.45), qe(0.3), qe(0.18)];
    a = a.map((f, m) => ke(f, u[m], 0.35));
  }
  e[0] = a[0];
  e[1] = a[1];
  e[2] = a[2];
  return e;
}
function qa(o, t, e = false) {
  const s = ao[o];
  const n = ls;
  const a = new us({
    metalness: 0,
  });
  if (s.blades) {
    a.side = xs;
  }
  const i = vt("base", "vec4");
  let r = F(1);
  if (t) {
    const M = vt("keepAt", "vec4");
    const b = Gt(t, M.xy).level(F(0)).r;
    const A = M.z
      .mul(b)
      .mul(1.05)
      .add(R(0.02, 0.1, b).mul(0.03));
    r = et(
      M.w.lessThanEqual(0),
      R(0.1, 0.5, b),
      R(M.w.sub(0.08), M.w.add(0.02), A).mul(R(0.015, 0.06, b)),
    );
  }
  if (e && s.small) {
    const M = ce(i.xyz.sub(Wo));
    r = r.mul(F(1).sub(R(n.smallFade.x, n.smallFade.y, M)));
  }
  const c = Ha.sub(i.xyz);
  const l = W(i.w, 0.1);
  const h = ft(W(c.y.div(l), 0), 1.3);
  const d = i.x.mul(0.37).add(i.z.mul(0.21));
  const u = n.time.mul(n.swaySpeed);
  const f = e
    ? Ut(u.mul(1.3).add(d)).mul(0.65).add(0.25)
    : Ut(u.mul(1.3).add(d))
        .mul(0.65)
        .add(Ut(u.mul(0.51).add(d.mul(1.7))).mul(0.35))
        .add(0.25);
  const m = h
    .mul(h)
    .mul(l)
    .mul(n.sway)
    .mul(s.bend * 0.014)
    .mul(f);
  const p = n.wind;
  if (e) {
    a.positionNode = i.xyz.add(
      U(c.x.add(m.mul(p.x)), c.y, c.z.add(m.mul(p.y))).mul(r),
    );
  } else {
    const M = ce(c.xz).div(l);
    const b = M.mul(h)
      .mul(l)
      .mul(n.flutter)
      .mul(s.flutter * 0.012)
      .mul(Ut(u.mul(3.3).add(d.mul(2)).add(c.x.mul(0.4)).add(c.z.mul(0.3))));
    const A = s.swing
      ? M.mul(ft(W(F(1).sub(h), 0), 1))
          .mul(l)
          .mul(n.sway)
          .mul(s.swing * 0.03)
          .mul(Ut(u.mul(1.7).add(d.mul(1.3)).add(c.y.mul(0.25))))
      : F(0);
    a.positionNode = i.xyz.add(
      U(
        c.x
          .add(m.mul(p.x))
          .add(b.mul(aa(d)).mul(0.4))
          .add(A.mul(p.x)),
        c.y.add(b),
        c.z.add(m.mul(p.y)).add(A.mul(p.y)),
      ).mul(r),
    );
  }
  const w = vt("color", "vec4");
  const g = w.rgb.mul(vt("tint", "vec3")).mul(n.leafLight);
  const y = w.rgb.mul(n.barkLight);
  a.colorNode = N(y, g, w.a);
  a.roughnessNode = N(F(0.92), n.roughness, w.a);
  return a;
}
const tr = new Map();
const _h = new Set([
  "canopy",
  "layered",
  "columnar",
  "emergent",
  "mango",
  "golden",
]);
function Da(o, t, e, s, n = [0, 0, 0]) {
  const a = vn[o];
  let i = tr.get(a.colour);
  if (!i) {
    i = tl(a.colour);
    tr.set(a.colour, i);
  }
  const r = a.vary;
  if (_h.has(o)) {
    Gh(t, i, n);
    for (let p = 0; p < 3; p++) {
      n[p] = i[p] + (n[p] - i[p]) * r;
    }
    return n;
  }
  const c = 1 + r * 0.5 * (t - 0.5);
  const l = r * 0.45 * (e - 0.5);
  const h = i[0] * c * (1 + l * 0.7);
  const d = i[1] * c * (1 + l * 0.15);
  const u = i[2] * c * (1 - l);
  const f = h * 0.3 + d * 0.55 + u * 0.15;
  const m = r * 0.35 * s * s;
  n[0] = h + (f - h) * m;
  n[1] = d + (f - d) * m;
  n[2] = u + (f - u) * m;
  return n;
}
const se = 16;
const Wh = 1100;
const er = 7;
const Vh = (o, t, e) => {
  const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
  return s * s * (3 - s * 2);
};
const Io = (o, t, e) => o + (t - o) * e;
const cn = (o) => o - Math.floor(o);
const Kh = {
  palm: 0.32,
  oilPalm: 0.12,
  bamboo: 0.1,
  datePalm: 0.05,
  willow: 0.07,
};
class Yh {
  constructor(t, e = {}) {
    x(this, "group", new ds());
    x(this, "settings");
    x(this, "look", ls);
    x(this, "land");
    x(this, "blocks", []);
    x(this, "sets", []);
    x(this, "materials", []);
    x(this, "taken", new Set());
    x(this, "plantings", []);
    x(this, "lastEye", new _(Infinity, 0, 0));
    x(this, "lastFar", []);
    x(this, "lastReach", 0);
    x(this, "dirty", true);
    x(this, "refreshTimer", 0);
    x(this, "weights", new Float32Array($t.length));
    x(this, "habitat", {});
    x(this, "lastSmall", []);
    x(this, "count", 0);
    this.land = t;
    this.settings = e.settings ?? ii;
    if (e.sun) {
      e.sun.shadow.camera.layers.enable(0);
      e.sun.shadow.camera.layers.enable(er);
    }
    const s = e.keep ?? null;
    this.materials = $t.map((n) => [qa(n, s), qa(n, s, true)]);
    this.place();
    this.fit();
  }
  get time() {
    return ls.time;
  }
  refresh() {
    clearTimeout(this.refreshTimer);
    this.place();
    for (const [t, e, s, n] of this.plantings) {
      this.plantAt(t, e, s, n === 1);
    }
    this.fit();
  }
  refreshSoon(t = 120) {
    clearTimeout(this.refreshTimer);
    this.refreshTimer = window.setTimeout(() => this.refresh(), t);
  }
  site(t, e, s) {
    return this.land.site(t, e, s, this.settings);
  }
  choose(t, e, s) {
    const n = this.weights;
    Ql(t, e, n, Ba(t, this.habitat));
    let a = 0;
    for (let r = 0; r < n.length; r++) {
      n[r] *= this.settings.species[$t[r]].share;
      a += n[r];
    }
    if (a <= 0) {
      return -1;
    }
    let i = s * a;
    for (let r = 0; r < n.length; r++) {
      i -= n[r];
      if (i < 0 && n[r] > 0) {
        return r;
      }
    }
    return n.length - 1;
  }
  grow(t, e, s, n, a, i, r) {
    const c = $t[t];
    const l = this.settings.species[c];
    let h = Io(l.low, Math.max(l.low, l.high), a[1]);
    if (!ao[c].small) {
      h *= Io(1 - this.settings.thinShorter, 1, n.ground);
    }
    if (i) {
      h *= Io(0.55, 0.85, a[3]);
    }
    const d = h * l.across * Io(0.88, 1.12, cn(a[1] * 5.31));
    let u = a[3] * Math.PI * 2;
    let f = cn(a[2] * 3.7) * 0.035;
    if (c === "spruce" || c === "fir" || c === "cypress") {
      f = 0;
    }
    let m = Math.cos(u * 1.7);
    let p = Math.sin(u * 1.7);
    const w = Kh[c];
    if (w) {
      const M = Math.max(n.shore, n.bank, Vh(0.08, 0.4, n.slope));
      f = this.settings.lean * (0.04 + w * M * (0.5 + cn(a[2] * 7.1)));
      const b = (cn(a[3] * 9.7) - 0.5) * 1.2;
      const A = Math.atan2(n.dz, n.dx) + b;
      m = Math.cos(A);
      p = Math.sin(A);
      if (c === "palm") {
        u = Math.atan2(-p, m);
      }
    }
    const g = Da(c, a[2], cn(a[3] * 7.31), cn(a[2] * 13.7), [0, 0, 0]);
    const y = 0.3 + Math.min(3, n.slope * d * 0.04);
    return {
      x: e,
      y: this.land.height(e, s) - y,
      sink: y,
      z: s,
      height: h,
      width: d,
      turn: u,
      lean: f,
      lx: m,
      lz: p,
      tint: g,
      keep: r,
    };
  }
  chunkOf(t, e) {
    const s = this.land.size;
    const n = Math.min(se - 1, Math.max(0, Math.floor((t / s) * se)));
    return Math.min(se - 1, Math.max(0, Math.floor((e / s) * se))) * se + n;
  }
  add(t, e) {
    const s = this.blocks[t][this.chunkOf(e.x, e.z)];
    s.trees.push(e);
    s.packed = null;
    this.count++;
  }
  place() {
    const t = this.land;
    const e = this.settings;
    const s = Math.max(3, e.spacing);
    const n = Math.floor(t.size / s);
    const a = [0, 0, 0, 0];
    const i = [0, 0, 0, 0];
    const r = {};
    this.blocks = $t.map(() =>
      Array.from(
        {
          length: se * se,
        },
        () => ({
          trees: [],
          packed: null,
        }),
      ),
    );
    this.taken.clear();
    this.count = 0;
    for (let c = 0; c < n; c++) {
      for (let l = 0; l < n; l++) {
        ze(l + 7919, c + 104729, a);
        const h = (l + 0.5 + (a[0] - 0.5) * 0.85) * s;
        const d = (c + 0.5 + (a[1] - 0.5) * 0.85) * s;
        if (!this.site(h, d, r) || r.ground <= 0.005) {
          continue;
        }
        const u = th(r, Ba(r, this.habitat));
        const f = a[3] < u * 1.05 + 0.03;
        if (!f) {
          const p =
            e.open *
            (0.1 +
              r.bank * 0.22 +
              r.shore * 0.3 +
              r.gully * 0.12 +
              this.habitat.dry * 0.3) *
            (1 - r.rock * 0.7);
          if (
            (!(r.ground > 0.03) && !(r.bank > 0.3) && !(r.shore > 0.3)) ||
            a[2] >= p
          ) {
            continue;
          }
        }
        ze(l + 15485863, c + 32452843, i);
        const m = this.choose(r, !f, i[0]);
        if (!(m < 0)) {
          this.add(
            m,
            this.grow(
              m,
              h,
              d,
              r,
              i,
              false,
              f ? [r.u, r.v, u, a[3]] : [r.u, r.v, 1, 0],
            ),
          );
          this.taken.add(c * n + l);
        }
      }
    }
    this.dirty = true;
  }
  plant(t, e, s, n = false) {
    this.plantings.push(n ? [t, e, s, 1] : [t, e, s]);
    const a = this.plantAt(t, e, s, n);
    if (a) {
      this.fit();
    }
    return a;
  }
  plantAt(t, e, s, n = false) {
    const a = this.land;
    const i = Math.max(3, this.settings.spacing);
    const r = [0, 0, 0, 0];
    const c = [0, 0, 0, 0];
    const l = {};
    const h = Math.floor(a.size / i);
    const d = Math.max(0, Math.floor((t - s) / i));
    const u = Math.min(h - 1, Math.ceil((t + s) / i));
    const f = Math.max(0, Math.floor((e - s) / i));
    const m = Math.min(h - 1, Math.ceil((e + s) / i));
    let p = 0;
    for (let w = f; w <= m; w++) {
      for (let g = d; g <= u; g++) {
        const y = w * h + g;
        if (this.taken.has(y)) {
          continue;
        }
        ze(g + 7919, w + 104729, r);
        const M = (g + 0.5 + (r[0] - 0.5) * 0.85) * i;
        const b = (w + 0.5 + (r[1] - 0.5) * 0.85) * i;
        const A = Math.hypot(M - t, b - e) / s;
        if (A > 1 || r[3] > 1.05 - A * A * 0.6 || !this.site(M, b, l)) {
          continue;
        }
        l.ground = Math.max(l.ground, (1 - l.rock) * 0.8);
        ze(g + 15485863, w + 32452843, c);
        const v = this.choose(l, false, c[0]);
        if (!(v < 0)) {
          this.add(
            v,
            this.grow(v, M, b, l, c, true, [
              l.u,
              l.v,
              1,
              n ? r[3] : r[3] * 0.5,
            ]),
          );
          this.taken.add(y);
          p++;
        }
      }
    }
    if (p) {
      this.dirty = true;
    }
    return p;
  }
  settle(t, e, s, n) {
    const a = this.land;
    const i = a.size / se;
    const r = Math.max(0, Math.floor(t / i));
    const c = Math.min(se - 1, Math.floor(s / i));
    const l = Math.max(0, Math.floor(e / i));
    const h = Math.min(se - 1, Math.floor(n / i));
    for (const d of this.blocks) {
      for (let u = l; u <= h; u++) {
        for (let f = r; f <= c; f++) {
          const m = d[u * se + f];
          for (const p of m.trees) {
            if (p.x < t || p.x > s || p.z < e || p.z > n) {
              continue;
            }
            const w = a.height(p.x, p.z) - p.sink;
            if (w !== p.y) {
              p.y = w;
              m.packed = null;
              this.dirty = true;
            }
          }
        }
      }
    }
  }
  fit() {
    $t.forEach((t, e) => {
      const s = this.blocks[e].reduce((h, d) => h + d.trees.length, 0);
      const n = this.sets[e];
      if (n && n.capacity >= s) {
        return;
      }
      const a = Math.max(Wh, Math.ceil(s * 1.25) + 256);
      if (n) {
        for (const h of [n.near.mesh, n.far.mesh, n.shade]) {
          h.removeFromParent();
          h.geometry.dispose();
          h.dispose();
        }
      }
      const [i, r] = [false, true].map((h) => {
        const d = Ca(t, h);
        const u = new Jn(new Float32Array(a * 4), 4);
        const f = new Jn(new Float32Array(a * 3), 3);
        const m = new Jn(new Float32Array(a * 4), 4);
        for (const w of [u, f, m]) {
          w.setUsage(bi);
        }
        d.setAttribute("keepAt", u);
        d.setAttribute("tint", f);
        d.setAttribute("base", m);
        const p = new Vo(d, this.materials[e][h ? 1 : 0], a);
        p.count = 0;
        p.visible = false;
        p.castShadow = h;
        p.receiveShadow = true;
        p.frustumCulled = false;
        p.instanceMatrix.setUsage(bi);
        p.name = `trees: ${t}${h ? ", far" : ""}`;
        this.group.add(p);
        return {
          mesh: p,
          keep: u,
          tint: f,
          base: m,
        };
      });
      const c = Ca(t, true);
      c.setAttribute("keepAt", i.keep);
      c.setAttribute("tint", i.tint);
      c.setAttribute("base", i.base);
      const l = new Vo(c, this.materials[e][1], a);
      l.instanceMatrix = i.mesh.instanceMatrix;
      l.count = 0;
      l.visible = false;
      l.castShadow = true;
      l.frustumCulled = false;
      l.layers.set(er);
      l.name = `trees: ${t}, near's shadows`;
      this.group.add(l);
      this.sets[e] = {
        near: i,
        far: r,
        shade: l,
        capacity: a,
      };
    });
    this.dirty = true;
  }
  pack(t) {
    const e = t.trees.length;
    const s = {
      matrix: new Float32Array(e * 16),
      keep: new Float32Array(e * 4),
      tint: new Float32Array(e * 3),
      base: new Float32Array(e * 4),
    };
    const n = new vs();
    const a = new Ko();
    const i = new Ko();
    const r = new _();
    const c = new _();
    const l = new _(0, 1, 0);
    const h = new _();
    t.trees.forEach((d, u) => {
      a.setFromAxisAngle(l, d.turn);
      if (d.lean > 0) {
        i.setFromAxisAngle(h.set(d.lz, 0, -d.lx), d.lean);
        a.premultiply(i);
      }
      n.compose(c.set(d.x, d.y, d.z), a, r.set(d.width, d.height, d.width));
      n.toArray(s.matrix, u * 16);
      s.keep.set(d.keep, u * 4);
      s.tint.set(d.tint, u * 3);
      s.base[u * 4] = d.x;
      s.base[u * 4 + 1] = d.y;
      s.base[u * 4 + 2] = d.z;
      s.base[u * 4 + 3] = d.height;
    });
    t.packed = s;
    return s;
  }
  update(t, e) {
    ls.time.value += t;
    const s = this.land.size / se;
    const n = this.settings.near + s * 0.7;
    const a = Math.max(n, this.settings.smallReach);
    const i = a - s * 0.72;
    ls.smallFade.value.set(i * 0.72, i);
    if (n !== this.lastReach) {
      this.dirty = true;
    }
    if (!this.dirty && e.distanceTo(this.lastEye) < 40) {
      return;
    }
    this.lastEye.copy(e);
    this.lastReach = n;
    const r = [];
    const c = [];
    for (let l = 0; l < se * se; l++) {
      const h = ((l % se) + 0.5) * s;
      const d = (Math.floor(l / se) + 0.5) * s;
      const u = Math.hypot(h - e.x, d - e.z, e.y * 0.6);
      r.push(u > n);
      c.push(u > a);
    }
    if (
      !!this.dirty ||
      !r.every((l, h) => l === this.lastFar[h]) ||
      !c.every((l, h) => l === this.lastSmall[h])
    ) {
      this.dirty = false;
      this.lastFar = r;
      this.lastSmall = c;
      this.sets.forEach((l, h) => {
        const d = [0, 0];
        const u = [l.near, l.far];
        const f = !!ao[$t[h]].small;
        this.blocks[h].forEach((m, p) => {
          if (!m.trees.length || (f && c[p])) {
            return;
          }
          const w = m.packed ?? this.pack(m);
          const g = r[p] ? 1 : 0;
          const y = u[g];
          const M = d[g];
          y.mesh.instanceMatrix.array.set(w.matrix, M * 16);
          y.keep.array.set(w.keep, M * 4);
          y.tint.array.set(w.tint, M * 3);
          y.base.array.set(w.base, M * 4);
          d[g] += m.trees.length;
        });
        u.forEach((m, p) => {
          const w = d[p];
          m.mesh.count = w;
          m.mesh.visible = w > 0;
          if (!w) {
            return;
          }
          const g = [
            [m.mesh.instanceMatrix, 16],
            [m.keep, 4],
            [m.tint, 3],
            [m.base, 4],
          ];
          for (const [y, M] of g) {
            y.clearUpdateRanges();
            y.addUpdateRange(0, w * M);
            y.needsUpdate = true;
          }
        });
        l.shade.count = d[0];
        l.shade.visible = d[0] > 0;
      });
    }
  }
  kindAt(t, e, s, n = false) {
    const a = {};
    if (!this.site(t, e, a)) {
      return null;
    }
    a.ground = Math.max(a.ground, n ? 0.3 : 0.85);
    const i = this.choose(a, n, s);
    if (i < 0) {
      return null;
    } else {
      return $t[i];
    }
  }
  traceable() {
    return $t.map((t, e) => {
      const s = this.blocks[e] ?? [];
      const n = s.reduce((l, h) => l + h.trees.length, 0);
      const a = new Float32Array(n * 16);
      const i = new Float32Array(n * 4);
      const r = new Float32Array(n * 3);
      let c = 0;
      for (const l of s) {
        if (!l.trees.length) {
          continue;
        }
        const h = l.packed ?? this.pack(l);
        a.set(h.matrix, c * 16);
        i.set(h.keep, c * 4);
        r.set(h.tint, c * 3);
        c += l.trees.length;
      }
      return {
        kind: t,
        count: n,
        matrix: a,
        keep: i,
        tint: r,
      };
    });
  }
  counts() {
    return Object.fromEntries(
      $t.map((t, e) => [
        t,
        [this.sets[e].near.mesh.count, this.sets[e].far.mesh.count],
      ]),
    );
  }
  dispose() {
    clearTimeout(this.refreshTimer);
    for (const t of this.sets) {
      for (const e of [t.near.mesh, t.far.mesh, t.shade]) {
        e.geometry.dispose();
        e.dispose();
      }
    }
    for (const t of this.materials.flat()) {
      t.dispose();
    }
  }
}
const Xh = {
  river: {
    riverside: 2,
    stilt: 1.5,
    forestGarden: 1.2,
    keepers: 1,
    compound: 0.6,
    terraces: 0.6,
    stripFarm: 0.12,
  },
  lake: {
    riverside: 2,
    stilt: 1.5,
    forestGarden: 1.2,
    keepers: 1,
    compound: 0.6,
    terraces: 0.6,
    stripFarm: 0.12,
  },
  plains: {
    stripFarm: 2.5,
    compound: 2,
    riverside: 1,
    forestGarden: 0.4,
    keepers: 0.3,
    terraces: 0.3,
  },
  forest: {
    keepers: 2.5,
    forestGarden: 2.5,
    terraces: 0.8,
    compound: 0.4,
    stripFarm: 0.1,
  },
  mesa: {
    keepers: 4,
    forestGarden: 1,
    compound: 0.2,
    terraces: 0.2,
    stripFarm: 0.05,
  },
};
const Es = (o, t, e) => {
  const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
  return s * s * (3 - s * 2);
};
const Jh = (o, t, e, s) => (s < t ? Es(o, t, s) : 1 - Es(t, e, s));
const qs = [0.45, 0.8, 1.6];
const Po = [2, 25];
const sr = 3;
const Zh = 4;
const nr = 0.45;
function wa(o, t) {
  if (o.height < 3 || o.sea < Zh || o.rock > 0.3 || o.slope > 0.15) {
    return null;
  }
  const e = 1 - Es(0.02, 0.15, o.slope);
  if (t < nr) {
    if (o.slope > 0.1) {
      return null;
    } else {
      return {
        place: "mesa",
        quality: e * (1 - t / nr),
      };
    }
  }
  if (t < 1.2) {
    return null;
  }
  const s = (i, r) =>
    Jh(qs[0], qs[1], qs[2], i) *
    Es(Po[0], Po[0] + 2, r) *
    (1 - Es(Po[1] - 8, Po[1], r));
  const n = o.river < qs[2] ? s(o.river, o.riverBelow) : 0;
  const a = o.lake < qs[2] ? s(o.lake, o.lakeBelow) : 0;
  if (n > 0 || a > 0) {
    if (a > n) {
      return {
        place: "lake",
        quality: a * e,
      };
    } else {
      return {
        place: "river",
        quality: n * e,
      };
    }
  } else if (o.river < qs[2] || o.lake < qs[2]) {
    return null;
  } else if (o.relief < 10 && o.slope < 0.06 && o.canopy < 0.7) {
    return {
      place: "plains",
      quality: (1 - Es(3, 10, o.relief)) * (1 - Es(0.2, 0.7, o.canopy)),
    };
  } else if (o.canopy > 0.85 && o.river > sr && o.lake > sr && o.slope < 0.12) {
    return {
      place: "forest",
      quality: e * (1 - Es(8, 30, o.relief)),
    };
  } else {
    return null;
  }
}
const Qh = 1500;
const or = 4;
function mc(o) {
  const t = o.size;
  const e = o.spec.faceAcres / o.spec.faceSize;
  return o.faces.map((s) => {
    const n = new Int8Array(t * t).fill(-1);
    const a = new Uint8Array(t * t);
    const i = [];
    const r = [];
    const c = (l) => s.land[l * 4 + 1] < 0;
    for (let l = 0; l < t * t; l++) {
      if (!c(l) || a[l]) {
        continue;
      }
      r.length = 0;
      i.push(l);
      a[l] = 1;
      while (i.length) {
        const d = i.pop();
        r.push(d);
        const u = d % t;
        const f = (d - u) / t;
        const m = (p) => {
          if (c(p) && !a[p]) {
            a[p] = 1;
            i.push(p);
          }
        };
        if (u > 0) {
          m(d - 1);
        }
        if (u < t - 1) {
          m(d + 1);
        }
        if (f > 0) {
          m(d - t);
        }
        if (f < t - 1) {
          m(d + t);
        }
      }
      const h = r.length * e * e < Qh ? 1 : 0;
      for (const d of r) {
        n[d] = h;
      }
    }
    return n;
  });
}
class tu {
  constructor(t) {
    x(this, "land");
    x(this, "lakes");
    x(this, "mesas");
    this.land = t;
    this.lakes = mc(t.planet);
    this.mesas = t.planet.features
      .filter((e) => e.kind === "mesa")
      .map((e) => ({
        direction: e.direction,
        across: e.across ?? 20,
      }));
  }
  lakeNear(t, e, s) {
    const n = this.land.size;
    const a = this.lakes[t];
    const i = {
      face: t,
      i: e,
      j: s,
    };
    const r = 0.5;
    const c =
      this.land.land(
        {
          face: t,
          i: e + r,
          j: s,
        },
        1,
      ) -
      this.land.land(
        {
          face: t,
          i: e - r,
          j: s,
        },
        1,
      );
    const l =
      this.land.land(
        {
          face: t,
          i: e,
          j: s + r,
        },
        1,
      ) -
      this.land.land(
        {
          face: t,
          i: e,
          j: s - r,
        },
        1,
      );
    const h = Math.hypot(c, l) || 1;
    const d = this.land.land(i, 1) / this.land.cell + 0.6;
    const u = Math.round(e - (c / h) * d);
    const f = Math.round(s - (l / h) * d);
    for (let m = 0; m <= 2; m++) {
      for (let p = -m; p <= m; p++) {
        for (let w = -m; w <= m; w++) {
          const g = Math.min(n - 1, Math.max(0, u + w));
          const y = Math.min(n - 1, Math.max(0, f + p));
          const M = a[y * n + g];
          if (M >= 0) {
            return M === 1;
          }
        }
      }
    }
    return false;
  }
  sample(t, e, s) {
    const n = this.land;
    const a = {
      face: t,
      i: e,
      j: s,
    };
    const i = n.land(a, 1);
    if (i < 0.3) {
      return null;
    }
    const r = n.water(a, 0);
    if (r < 0.2) {
      return null;
    }
    const c = n.land(a, 0);
    const l = 0.5 / n.cell;
    const h =
      (n.land(
        {
          face: t,
          i: e + l,
          j: s,
        },
        0,
      ) -
        n.land(
          {
            face: t,
            i: e - l,
            j: s,
          },
          0,
        )) /
      Vt;
    const d =
      (n.land(
        {
          face: t,
          i: e,
          j: s + l,
        },
        0,
      ) -
        n.land(
          {
            face: t,
            i: e,
            j: s - l,
          },
          0,
        )) /
      Vt;
    let u = c;
    let f = c;
    const m = 1.5 / n.cell;
    for (let b = 0; b < 8; b++) {
      const A = (b / 8) * Math.PI * 2;
      const v = n.land(
        {
          face: t,
          i: e + Math.cos(A) * m,
          j: s + Math.sin(A) * m,
        },
        0,
      );
      u = Math.min(u, v);
      f = Math.max(f, v);
    }
    let p = Infinity;
    let w = 0;
    if (r < or) {
      p = r;
      w = c - n.water(a, 1);
    }
    let g = Infinity;
    let y = 0;
    let M = i;
    if (i < or && this.lakeNear(t, e, s)) {
      g = i;
      y = c;
      M = Infinity;
    }
    return {
      height: c,
      slope: Math.hypot(h, d),
      relief: f - u,
      canopy: n.cover(a, 0) * n.kept(a),
      rock: n.cover(a, 3),
      river: p,
      riverBelow: w,
      lake: g,
      lakeBelow: y,
      sea: M,
    };
  }
  onMesa(t, e, s) {
    let n = Infinity;
    for (const { direction: a, across: i } of this.mesas) {
      const r = Math.min(1, t * a[0] + e * a[1] + s * a[2]);
      if (!(r < 0.99)) {
        n = Math.min(n, (Math.acos(r) * this.land.radius) / (i / 2));
      }
    }
    return n;
  }
  judge(t, e, s) {
    const n = this.land.locate(t, e, s);
    const a = this.sample(n.face, n.i, n.j);
    if (a) {
      return wa(a, this.onMesa(t, e, s));
    } else {
      return null;
    }
  }
  judgeLoose(t, e, s) {
    const n = this.land.locate(t, e, s);
    return this.judgeCell(n.face, n.i, n.j, [t, e, s]);
  }
  judgeCell(t, e, s, n = this.land.direction(t, e, s)) {
    const [a, i, r] = n;
    const c = this.sample(t, e, s);
    if (!c || c.height < 3 || c.sea < 2 || c.rock > 0.3 || c.slope > 0.15) {
      return null;
    }
    const l = wa(c, this.onMesa(a, i, r));
    if (l && l.quality > 0.05) {
      return l;
    } else if (c.river < 0.45 || c.lake < 0.45) {
      return null;
    } else {
      return {
        place: c.canopy < 0.6 ? "plains" : "forest",
        quality: (1 - c.slope / 0.15) * 0.25,
      };
    }
  }
  whyCell(t, e, s) {
    const n = this.sample(t, e, s);
    if (n) {
      if (n.height < 3 || n.sea < 2) {
        return "by the water";
      } else if (n.rock > 0.3) {
        return "bare rock";
      } else if (n.slope > 0.15) {
        return "too steep";
      } else {
        return null;
      }
    } else {
      return "water";
    }
  }
  why(t, e, s) {
    const n = this.land.locate(t, e, s);
    const a = this.sample(n.face, n.i, n.j);
    if (a) {
      if (a.height < 3 || a.sea < 4) {
        return "by the sea";
      } else if (a.rock > 0.3) {
        return "bare rock";
      } else if (a.slope > 0.15) {
        return "too steep";
      } else if (wa(a, this.onMesa(t, e, s))) {
        return null;
      } else {
        return "too near the water";
      }
    } else {
      return "water";
    }
  }
}
class eu extends Yh {
  constructor(t, e) {
    super(su(t), {
      keep: e.textures.keep,
      sun: e.sun,
      settings: ii,
    });
  }
}
const gs = (o, t, e) => {
  const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
  return s * s * (3 - s * 2);
};
function su(o) {
  const t = o.land;
  const e = nu(o);
  const s = [];
  const n = [];
  const a = o.cellM / t.cell;
  for (const r of t.planet.features) {
    if (r.kind === "waterfall") {
      continue;
    }
    const c = t.locate(...r.direction);
    if (c.face !== o.spec.face) {
      continue;
    }
    const [l, h] = o.toBoard(c.i, c.j);
    const d = ((r.across ?? 20) / 2) * a;
    if (!(l < -d) && !(h < -d) && !(l > o.size + d) && !(h > o.size + d)) {
      (r.kind === "mesa" ? s : n).push({
        x: l,
        z: h,
        r: d,
      });
    }
  }
  const i = (r, c) => {
    const l = t.size;
    const h = Math.min(l - 1, Math.max(0, Math.round(r)));
    const d = Math.min(l - 1, Math.max(0, Math.round(c)));
    return e[d * l + h];
  };
  return {
    get size() {
      return o.size;
    },
    height: (r, c) => o.height(r, c),
    site(r, c, l, h) {
      const d = o;
      const u = d.cellAt(r, c);
      const f = t.land(u, 1);
      if (f < 0.05) {
        return null;
      }
      const m = t.water(u, 0);
      const p = Zs(t.land(u, 2), t.land(u, 3));
      const w = Math.min(m, m < 1.5 ? p : 8);
      if (w < 0.03 || d.wet(r, c)) {
        return null;
      }
      const g = 25;
      const y = d.landHeightAt(r, c);
      const M = d.landHeightAt(r - g, c);
      const b = d.landHeightAt(r + g, c);
      const A = d.landHeightAt(r, c - g);
      const v = d.landHeightAt(r, c + g);
      const k = (b - M) / (g * 2);
      const z = (v - A) / (g * 2);
      const S = Math.hypot(k, z);
      const I = (M + b + A + v - y * 4) / (g * g);
      const T = Math.max(gs(0.25, 0.75, t.cover(u, 3)), gs(0.9, 1.4, S));
      const P = X0(d, r, c, t.cover(u, 0));
      l.x = r;
      l.z = c;
      l.ground =
        Math.min(1, P * h.density) *
        (1 - T) *
        gs(0.03, 0.14, w) *
        gs(0.05, 0.25, f);
      l.shore = 1 - gs(0.25, 1.4, f);
      l.bank = (1 - gs(0.12, 0.9, w)) * (1 - l.shore * 0.5);
      l.gully = gs(0.022, 0.06, I);
      l.ridge = gs(0.015, 0.05, -I);
      l.rock = T;
      l.slope = S;
      l.water = Math.min(f, w);
      l.lake = i(u.i, u.j);
      l.upland = t.cover(u, 1);
      l.bare = t.cover(u, 2);
      l.mesa = ar(s, r, c, 0.8, 1.25);
      l.burnt = ar(n, r, c, 0.5, 1.6) * 0.8;
      const j = S || 1;
      l.dx = S ? -k / j : 1;
      l.dz = S ? -z / j : 0;
      l.u = (u.i + 0.5) / t.size;
      l.v = (u.j + 0.5) / t.size;
      l.y = y;
      return l;
    },
  };
}
function ar(o, t, e, s, n) {
  let a = 0;
  for (const i of o) {
    const r = Math.hypot(i.x - t, i.z - e) / i.r;
    a = Math.max(a, 1 - gs(s, n, r));
  }
  return a;
}
function nu(o) {
  const t = o.land.planet;
  const e = t.size;
  const s = mc(t)[o.spec.face];
  const n = new Float32Array(e * e);
  const a = new Uint8Array(e * e);
  let i = [];
  for (let r = 0; r < e * e; r++) {
    if (!(s[r] < 0)) {
      n[r] = s[r];
      a[r] = 1;
      i.push(r);
    }
  }
  while (i.length) {
    const r = [];
    for (const c of i) {
      const l = c % e;
      const h = (c - l) / e;
      const d = (u) => {
        if (!a[u]) {
          a[u] = 1;
          n[u] = n[c];
          r.push(u);
        }
      };
      if (l > 0) {
        d(c - 1);
      }
      if (l < e - 1) {
        d(c + 1);
      }
      if (h > 0) {
        d(c - e);
      }
      if (h < e - 1) {
        d(c + e);
      }
    }
    i = r;
  }
  return n;
}
function je(o, t) {
  let e = 0;
  for (const [, n] of t) {
    e += n;
  }
  let s = o.next() * e;
  for (const [n, a] of t) {
    s -= a;
    if (s <= 0) {
      return n;
    }
  }
  return t[t.length - 1][0];
}
const ln = [
  ["thatch", 3],
  ["palm", 2],
];
const ya = [
  ["bamboo", 2],
  ["wattle", 2],
  ["plank", 1.5],
];
function zt(o, t, e) {
  return {
    kind: o,
    role: t,
    plan: "rect",
    base: {
      kind: "ground",
      height: 0,
    },
    walls: "plank",
    veranda: {
      depth: 0,
      wrap: false,
    },
    door: 0,
    smoke: false,
    lantern: false,
    features: [],
    shows: "clearing",
    ...e,
  };
}
const Qe = {
  house: {
    role: "home",
    title: "a thatched house",
    siting: "house",
    design: (o) =>
      zt("house", "home", {
        width: o.range(6.2, 8.6),
        depth: o.range(4.4, 5.6),
        wall: o.range(2.1, 2.5),
        walls: je(o, [...ya, ["clay", 1]]),
        roof: {
          form: o.next() < 0.55 ? "hip" : "gable",
          cover: je(o, ln),
          rise: o.range(2, 2.9),
          overhang: o.range(0.6, 0.9),
        },
        veranda: {
          depth: o.next() < 0.55 ? o.range(1.2, 1.6) : 0,
          wrap: false,
        },
        door: o.range(-0.25, 0.25),
        smoke: o.next() < 0.3,
        lantern: o.next() < 0.6,
        features: o.next() < 0.5 ? ["shutters"] : [],
      }),
  },
  verandaHouse: {
    role: "home",
    title: "a tin-roofed house with a wide veranda",
    siting: "house",
    design: (o) =>
      zt("verandaHouse", "home", {
        width: o.range(8.5, 11.5),
        depth: o.range(6.2, 7.6),
        base: {
          kind: "stilts",
          height: o.range(0.5, 0.9),
        },
        wall: o.range(2.4, 2.8),
        walls: "plank",
        roof: {
          form: o.next() < 0.6 ? "hip" : "gable",
          cover: "tin",
          rise: o.range(1.5, 2.1),
          overhang: 0.5,
        },
        veranda: {
          depth: o.range(1.6, 2.2),
          wrap: true,
        },
        door: o.range(-0.15, 0.15),
        lantern: true,
        features: ["steps", "shutters"],
      }),
  },
  stiltHouse: {
    role: "home",
    title: "a house on tall stilts",
    siting: "house",
    design: (o) =>
      zt("stiltHouse", "home", {
        width: o.range(6, 8.6),
        depth: o.range(4.5, 6),
        base: {
          kind: "stilts",
          height: o.range(1.8, 3),
        },
        wall: o.range(2, 2.4),
        walls: je(o, [
          ["plank", 3],
          ["bamboo", 1.5],
        ]),
        roof: {
          form: "gable",
          cover: je(o, [...ln, ["tin", 1]]),
          rise: o.range(1.8, 2.6),
          overhang: o.range(0.6, 0.9),
        },
        veranda: {
          depth: o.range(1.2, 1.6),
          wrap: false,
        },
        door: o.range(-0.2, 0.2),
        smoke: o.next() < 0.4,
        lantern: o.next() < 0.7,
        features: ["ladder"],
      }),
  },
  roundhouse: {
    role: "home",
    title: "a great round house under a cone of thatch",
    siting: "house",
    design: (o) => {
      const t = o.range(9, 14);
      return zt("roundhouse", "home", {
        plan: o.next() < 0.75 ? "round" : "oval",
        width: t,
        depth: t * o.range(0.85, 1),
        wall: o.range(1.5, 2),
        walls: je(o, [
          ["wattle", 2],
          ["clay", 1.5],
          ["bamboo", 1],
        ]),
        roof: {
          form: "cone",
          cover: "thatch",
          rise: t * o.range(0.5, 0.62),
          overhang: o.range(0.8, 1.2),
        },
        smoke: true,
        lantern: o.next() < 0.5,
      });
    },
  },
  longhouse: {
    role: "home",
    title: "a longhouse",
    siting: "house",
    design: (o) =>
      zt("longhouse", "home", {
        width: o.range(16, 24),
        depth: o.range(6.5, 8),
        base:
          o.next() < 0.5
            ? {
                kind: "stilts",
                height: o.range(0.8, 1.4),
              }
            : {
                kind: "ground",
                height: 0,
              },
        wall: o.range(2, 2.4),
        walls: je(o, ya),
        roof: {
          form: "gable",
          cover: je(o, ln),
          rise: o.range(3, 4.2),
          overhang: o.range(0.8, 1.1),
        },
        veranda: {
          depth: o.range(1.4, 1.8),
          wrap: false,
        },
        door: o.range(-0.3, 0.3),
        smoke: true,
        lantern: o.next() < 0.6,
        features: ["steps"],
      }),
  },
  raftHouse: {
    role: "home",
    title: "a house on a raft, moored at the bank",
    siting: "water",
    design: (o) =>
      zt("raftHouse", "home", {
        width: o.range(6, 7.6),
        depth: o.range(4, 5),
        base: {
          kind: "raft",
          height: 0.4,
        },
        wall: o.range(1.9, 2.2),
        walls: je(o, [
          ["plank", 2],
          ["bamboo", 2],
        ]),
        roof: {
          form: "gable",
          cover: je(o, [
            ["palm", 2],
            ["tin", 1.5],
          ]),
          rise: o.range(1.2, 1.7),
          overhang: 0.5,
        },
        veranda: {
          depth: 1.2,
          wrap: false,
        },
        lantern: true,
      }),
  },
  treeHouse: {
    role: "home",
    title: "a house built round a great tree",
    siting: "tree",
    design: (o) =>
      zt("treeHouse", "home", {
        plan: o.next() < 0.5 ? "round" : "rect",
        width: o.range(5.2, 6.6),
        depth: o.range(4.8, 5.8),
        base: {
          kind: "tree",
          height: o.range(4, 6.5),
        },
        wall: o.range(1.9, 2.2),
        walls: je(o, ya),
        roof: {
          form: o.next() < 0.6 ? "cone" : "hip",
          cover: je(o, ln),
          rise: o.range(2.2, 3),
          overhang: 0.8,
        },
        veranda: {
          depth: 1,
          wrap: true,
        },
        lantern: true,
        features: ["tree", "ladder"],
      }),
  },
  cookhouse: {
    role: "work",
    title: "a cook house",
    siting: "yard",
    design: (o) =>
      zt("cookhouse", "work", {
        width: o.range(3.4, 4.6),
        depth: o.range(2.9, 3.6),
        wall: 2,
        walls: o.next() < 0.6 ? "open" : "wattle",
        roof: {
          form: "gable",
          cover: je(o, ln),
          rise: o.range(1.2, 1.7),
          overhang: 0.6,
        },
        smoke: true,
      }),
  },
  granary: {
    role: "work",
    title: "a granary on rat-guard posts",
    siting: "yard",
    design: (o) =>
      zt("granary", "work", {
        plan: o.next() < 0.4 ? "round" : "rect",
        width: o.range(2.4, 3.2),
        depth: o.range(2.4, 3),
        base: {
          kind: "stilts",
          height: o.range(1.2, 1.6),
        },
        wall: 1.6,
        walls: o.next() < 0.5 ? "wattle" : "plank",
        roof: {
          form: o.next() < 0.5 ? "cone" : "hip",
          cover: "thatch",
          rise: o.range(1.6, 2.3),
          overhang: 0.5,
        },
        features: ["ratGuards", "ladder"],
      }),
  },
  dryingPatio: {
    role: "work",
    title: "a drying floor under a sliding roof",
    siting: "yard",
    design: (o) =>
      zt("dryingPatio", "work", {
        width: o.range(5.5, 8),
        depth: o.range(4, 5),
        wall: 1.3,
        walls: "open",
        roof: {
          form: "gable",
          cover: o.next() < 0.6 ? "tin" : "palm",
          rise: o.range(0.8, 1.2),
          overhang: 0.3,
        },
        features: ["slidingRoof"],
      }),
  },
  smokehouse: {
    role: "work",
    title: "a smokehouse",
    siting: "yard",
    design: (o) =>
      zt("smokehouse", "work", {
        width: o.range(2.4, 3),
        depth: o.range(2.4, 3),
        wall: 2.3,
        walls: o.next() < 0.5 ? "clay" : "wattle",
        roof: {
          form: "gable",
          cover: "thatch",
          rise: o.range(1.1, 1.5),
          overhang: 0.4,
        },
        smoke: true,
      }),
  },
  pressShed: {
    role: "work",
    title: "a manioc press shed",
    siting: "yard",
    design: (o) =>
      zt("pressShed", "work", {
        width: o.range(4, 5.6),
        depth: o.range(3, 3.7),
        wall: 2,
        walls: "open",
        roof: {
          form: "gable",
          cover: "palm",
          rise: o.range(1.1, 1.5),
          overhang: 0.5,
        },
      }),
  },
  boatShed: {
    role: "work",
    title: "a boat shed",
    siting: "bank",
    design: (o) =>
      zt("boatShed", "work", {
        width: o.range(3.2, 4),
        depth: o.range(6, 8),
        wall: 1.9,
        walls: "open",
        roof: {
          form: "gable",
          cover: je(o, ln),
          rise: o.range(1.4, 1.9),
          overhang: 0.5,
        },
      }),
  },
  mill: {
    role: "work",
    title: "a small mill with a waterwheel",
    siting: "bank",
    design: (o) =>
      zt("mill", "work", {
        width: o.range(3.6, 4.6),
        depth: o.range(3, 3.6),
        wall: 2.3,
        walls: "plank",
        roof: {
          form: "gable",
          cover: o.next() < 0.5 ? "plank" : "thatch",
          rise: o.range(1.3, 1.7),
          overhang: 0.5,
        },
        features: ["waterwheel"],
      }),
  },
  kiln: {
    role: "work",
    title: "a clay kiln",
    siting: "away",
    design: (o) => {
      const t = o.range(2.2, 3);
      return zt("kiln", "work", {
        plan: "round",
        width: t,
        depth: t,
        wall: 1.2,
        walls: "clay",
        roof: {
          form: "none",
          cover: "thatch",
          rise: 0.9,
          overhang: 0,
        },
        smoke: true,
        shows: "yard",
      });
    },
  },
  store: {
    role: "work",
    title: "a store",
    siting: "yard",
    design: (o) =>
      zt("store", "work", {
        width: o.range(3, 4.6),
        depth: o.range(2.6, 3.4),
        wall: 2.1,
        walls: "plank",
        roof: {
          form: "gable",
          cover: o.next() < 0.5 ? "tin" : "thatch",
          rise: o.range(1, 1.4),
          overhang: 0.4,
        },
      }),
  },
  shelter: {
    role: "work",
    title: "an open shelter",
    siting: "fields",
    design: (o) =>
      zt("shelter", "work", {
        width: o.range(5, 8),
        depth: o.range(3.4, 4.6),
        wall: 2.1,
        walls: "open",
        roof: {
          form: "shed",
          cover: o.next() < 0.6 ? "tin" : "palm",
          rise: o.range(0.8, 1.2),
          overhang: 0.4,
        },
      }),
  },
  coop: {
    role: "work",
    title: "a hen coop",
    siting: "yard",
    design: (o) =>
      zt("coop", "work", {
        width: o.range(1.8, 2.4),
        depth: o.range(1.4, 1.8),
        base: {
          kind: "stilts",
          height: 0.6,
        },
        wall: 1,
        walls: "wattle",
        roof: {
          form: "shed",
          cover: "palm",
          rise: 0.5,
          overhang: 0.3,
        },
        features: ["ladder"],
        shows: "yard",
      }),
  },
  latrine: {
    role: "work",
    title: "a latrine",
    siting: "away",
    design: (o) =>
      zt("latrine", "work", {
        width: 1.4,
        depth: 1.4,
        wall: 2,
        walls: o.next() < 0.5 ? "plank" : "wattle",
        roof: {
          form: "shed",
          cover: o.next() < 0.5 ? "tin" : "palm",
          rise: 0.4,
          overhang: 0.2,
        },
        shows: "yard",
      }),
  },
  nursery: {
    role: "care",
    title: "a seedling nursery under shade cloth",
    siting: "fields",
    design: (o) =>
      zt("nursery", "care", {
        width: o.range(7, 12),
        depth: o.range(4.5, 6),
        wall: 2.2,
        walls: "open",
        roof: {
          form: "flat",
          cover: "cloth",
          rise: 0.2,
          overhang: 0.2,
        },
        features: ["seedlings"],
      }),
  },
  seedStore: {
    role: "care",
    title: "a seed store",
    siting: "yard",
    design: (o) =>
      zt("seedStore", "care", {
        width: o.range(3, 4),
        depth: o.range(2.6, 3.2),
        base: {
          kind: "stilts",
          height: o.range(0.8, 1.2),
        },
        wall: 2,
        walls: "plank",
        roof: {
          form: "gable",
          cover: "tin",
          rise: 1.1,
          overhang: 0.4,
        },
        features:
          o.next() < 0.6
            ? ["ratGuards", "shutters", "solarPanel"]
            : ["ratGuards", "shutters"],
      }),
  },
  lookout: {
    role: "care",
    title: "a lookout tower over the canopy",
    siting: "rise",
    design: (o) =>
      zt("lookout", "care", {
        width: 3.2,
        depth: 3.2,
        base: {
          kind: "stilts",
          height: o.range(26, 34),
        },
        wall: 1.1,
        walls: "rail",
        roof: {
          form: "hip",
          cover: o.next() < 0.5 ? "tin" : "thatch",
          rise: 1.2,
          overhang: 0.5,
        },
        lantern: o.next() < 0.6,
        features: ["ladder"],
        shows: "far",
      }),
  },
  canopyPlatform: {
    role: "care",
    title: "a platform up in the canopy",
    siting: "tree",
    design: (o) => {
      const t = o.range(3, 4.2);
      return zt("canopyPlatform", "care", {
        plan: "round",
        width: t,
        depth: t,
        base: {
          kind: "tree",
          height: o.range(11, 17),
        },
        wall: 1,
        walls: "rail",
        roof:
          o.next() < 0.4
            ? {
                form: "cone",
                cover: "palm",
                rise: 1.4,
                overhang: 0.4,
              }
            : {
                form: "none",
                cover: "palm",
                rise: 0,
                overhang: 0,
              },
        features: ["tree", "ladder"],
      });
    },
  },
  researchHut: {
    role: "home",
    title: "a research hut with a weather mast",
    siting: "house",
    design: (o) =>
      zt("researchHut", "home", {
        width: o.range(5, 6.6),
        depth: o.range(4, 4.8),
        base: {
          kind: "stilts",
          height: o.range(0.8, 1.4),
        },
        wall: 2.3,
        walls: "plank",
        roof: {
          form: o.next() < 0.5 ? "shed" : "gable",
          cover: "tin",
          rise: o.range(0.9, 1.3),
          overhang: 0.5,
        },
        veranda: {
          depth: 1.3,
          wrap: false,
        },
        lantern: true,
        features: ["steps", "solarPanel", "weatherMast", "shutters"],
      }),
  },
  birdHide: {
    role: "care",
    title: "a bird hide at the water",
    siting: "bank",
    design: (o) =>
      zt("birdHide", "care", {
        width: o.range(3, 4),
        depth: o.range(2, 2.4),
        base:
          o.next() < 0.5
            ? {
                kind: "stilts",
                height: o.range(0.6, 1),
              }
            : {
                kind: "ground",
                height: 0,
              },
        wall: 1.9,
        walls: "wattle",
        roof: {
          form: "shed",
          cover: "palm",
          rise: 0.4,
          overhang: 0.3,
        },
        features: ["slit"],
      }),
  },
  shrine: {
    role: "accent",
    title: "a small shrine under the biggest tree",
    siting: "tree",
    design: (o) => {
      const t = o.range(1, 1.4);
      return zt("shrine", "accent", {
        width: t,
        depth: t,
        base: {
          kind: "stilts",
          height: o.range(0.9, 1.2),
        },
        wall: 0.7,
        walls: "open",
        roof: {
          form: o.next() < 0.5 ? "hip" : "gable",
          cover: "plank",
          rise: 0.6,
          overhang: 0.25,
        },
        lantern: true,
        shows: "yard",
      });
    },
  },
};
const Jo = {
  manioc: {
    name: "manioc",
    rows: 1.1,
    plants: 1,
    height: 2,
    habit: "shrub",
    wet: false,
  },
  maize: {
    name: "maize",
    rows: 0.9,
    plants: 0.4,
    height: 2.2,
    habit: "stalk",
    wet: false,
  },
  rice: {
    name: "rice",
    rows: 0.3,
    plants: 0.2,
    height: 0.8,
    habit: "paddy",
    wet: true,
  },
  taro: {
    name: "taro",
    rows: 0.8,
    plants: 0.6,
    height: 0.9,
    habit: "paddy",
    wet: true,
  },
  beans: {
    name: "beans",
    rows: 0.8,
    plants: 0.3,
    height: 0.5,
    habit: "low",
    wet: false,
  },
  yam: {
    name: "yams",
    rows: 1.3,
    plants: 1.3,
    height: 0.7,
    habit: "mound",
    wet: false,
  },
  pineapple: {
    name: "pineapple",
    rows: 1,
    plants: 0.5,
    height: 0.8,
    habit: "low",
    wet: false,
  },
  sugarcane: {
    name: "sugar cane",
    rows: 1.4,
    plants: 0.5,
    height: 3,
    habit: "stalk",
    wet: false,
  },
  vegetables: {
    name: "vegetables",
    rows: 1.2,
    plants: 0.4,
    height: 0.4,
    habit: "bed",
    wet: false,
  },
  pasture: {
    name: "pasture",
    rows: 0,
    plants: 0,
    height: 0.3,
    habit: "grass",
    wet: false,
  },
  fallow: {
    name: "fallow",
    rows: 0,
    plants: 0,
    height: 1.2,
    habit: "grass",
    wet: false,
  },
};
[...Object.keys(Jo)];
const Ua = 2.5;
const Lt = 32;
const hn = 14;
const Ds = 180000;
const Fo = {
  enabled: true,
  density: 2.6,
  full: 95,
  thinning: 1.6,
  reach: 340,
  blades: 6,
  budget: 3,
};
class ou {
  constructor(t, e) {
    x(this, "group", new ds());
    x(this, "settings", {
      ...Fo,
    });
    x(this, "u", {
      height: E(0.55),
      heightVariety: E(0.45),
      patchiness: E(0.6),
      width: E(0.07),
      spread: E(0.12),
      lean: E(0.45),
      wind: E(0.35),
      windSpeed: E(1.6),
      windTurn: E(0.6),
      gustScale: E(60),
      gustSpeed: E(6),
      tips: E(0.35),
      feet: E(0.45),
      jitter: E(0.12),
      flowers: E(0.35),
      flowerSize: E(0.055),
      flowerPixels: E(16),
      worn: E(0.75),
      minPixels: E(1.1),
      fadePixels: E(3),
    });
    x(this, "board");
    x(this, "view");
    x(this, "chunks", new Map());
    x(this, "across");
    x(this, "roots", _s(new Float32Array(Ds * 4), "vec4"));
    x(this, "dice", _s(new Float32Array(Ds * 4), "vec4"));
    x(this, "look", _s(Ds, "vec4"));
    x(this, "shape", _s(Ds, "vec4"));
    x(this, "eye", E(new _()));
    x(this, "pixel", E(0.001));
    x(this, "count", E(0, "uint"));
    x(this, "full", E(Fo.full));
    x(this, "thinning", E(Fo.thinning));
    x(this, "reach", E(Fo.reach));
    x(this, "time", E(0));
    x(this, "way", E(new Kt(1, 0)));
    x(this, "push", E(1));
    x(this, "gusted", E(new Kt()));
    x(this, "drive", null);
    x(this, "compute");
    x(this, "mesh");
    x(this, "geometry");
    x(this, "material");
    x(this, "drawn", 0);
    x(this, "lastEye", new _(Infinity, 0, 0));
    x(this, "lastLook", new _());
    x(this, "stale", true);
    x(this, "frustum", new Xr());
    x(this, "matrix", new vs());
    x(this, "spot", {
      face: 0,
      i: 0,
      j: 0,
    });
    x(this, "buffer", new Kt());
    x(this, "tufts", 0);
    x(this, "fields", null);
    this.board = t;
    this.view = e;
    this.across = Math.ceil(t.size / Lt);
    this.compute = this.makeCompute();
    this.geometry = this.tuftGeometry(this.settings.blades);
    this.material = this.makeMaterial();
    this.mesh = new Ke(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.receiveShadow = true;
    this.mesh.castShadow = false;
    this.mesh.renderOrder = 1;
    this.group.add(this.mesh);
  }
  refresh() {
    this.chunks.clear();
    if (this.geometry.userData.blades !== this.settings.blades) {
      this.geometry.dispose();
      this.geometry = this.tuftGeometry(this.settings.blades);
      this.mesh.geometry = this.geometry;
    }
    this.stale = true;
  }
  regrade(t, e, s, n) {
    const a = Math.max(0, Math.floor(t / Lt));
    const i = Math.min(this.across - 1, Math.floor(s / Lt));
    const r = Math.max(0, Math.floor(e / Lt));
    const c = Math.min(this.across - 1, Math.floor(n / Lt));
    for (let l = r; l <= c; l++) {
      for (let h = a; h <= i; h++) {
        this.chunks.delete(l * this.across + h);
      }
    }
    this.stale = true;
  }
  make(t, e) {
    const s = this.board;
    const n = s.land;
    const a = this.view;
    const i = Math.max(1, Math.round(Lt * Math.sqrt(this.settings.density)));
    const r = Lt / i;
    const c = [0, 0, 0, 0];
    const l = [0, 0, 0, 0];
    const h = [];
    let d = Infinity;
    let u = -Infinity;
    for (let g = 0; g < i; g++) {
      for (let y = 0; y < i; y++) {
        const M = t * i + y;
        const b = e * i + g;
        ze(M + 3001, b - 7919, c);
        const A = t * Lt + (y + 0.5 + (c[0] - 0.5) * 0.9) * r;
        const v = e * Lt + (g + 0.5 + (c[1] - 0.5) * 0.9) * r;
        if (A < 0.5 || v < 0.5 || A > s.size - 0.5 || v > s.size - 0.5) {
          continue;
        }
        const k = s.cellAt(A, v, this.spot);
        if (n.land(k, 1) < 0.03) {
          continue;
        }
        const z = n.water(k, 0);
        const S = Zs(n.land(k, 2), n.land(k, 3));
        if (Math.min(z, z < 1.5 ? S : 8) < 0.012 || n.cover(k, 3) > 0.85) {
          continue;
        }
        const [I, T] = a.groundAt(A, v);
        if (!(T < 0.62)) {
          ze(M - 5003, b + 1543, l);
          h.push(A, I, v, c[2], c[3] * Math.PI * 2, 0.7 + l[0] * 0.6, T, l[1]);
          d = Math.min(d, I);
          u = Math.max(u, I);
        }
      }
    }
    const f = h.length / 8;
    const m = Array.from(
      {
        length: f,
      },
      (g, y) => y,
    ).sort((g, y) => h[g * 8 + 3] - h[y * 8 + 3]);
    const p = new Float32Array(f * 4);
    const w = new Float32Array(f * 4);
    m.forEach((g, y) => {
      for (let M = 0; M < 4; M++) {
        p[y * 4 + M] = h[g * 8 + M];
        w[y * 4 + M] = h[g * 8 + 4 + M];
      }
    });
    return {
      roots: p,
      dice: w,
      count: f,
      low: d,
      high: u,
    };
  }
  share(t) {
    const e = this.settings;
    if (t > e.reach) {
      return 0;
    } else if (t <= e.full) {
      return 1;
    } else {
      return Math.pow(e.full / t, e.thinning);
    }
  }
  gather(t) {
    const e = this.settings;
    const s = t.position;
    t.updateMatrixWorld();
    this.matrix.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.matrix, t.coordinateSystem);
    const n = new _();
    const a = new _();
    const i = {
      min: n,
      max: a,
      isBox3: true,
    };
    const r = Math.ceil(e.reach / Lt) + 1;
    const c = Math.max(0, Math.floor(s.x / Lt) - r);
    const l = Math.min(this.across - 1, Math.floor(s.x / Lt) + r);
    const h = Math.max(0, Math.floor(s.z / Lt) - r);
    const d = Math.min(this.across - 1, Math.floor(s.z / Lt) + r);
    const u = [];
    for (let y = h; y <= d; y++) {
      for (let M = c; M <= l; M++) {
        const b = this.chunks.get(y * this.across + M);
        const A = M * Lt;
        const v = y * Lt;
        const k = b ? b.low : -10;
        const z = b ? b.high + 2 : 900;
        const S = Math.max(A - s.x, 0, s.x - A - Lt);
        const I = Math.max(v - s.z, 0, s.z - v - Lt);
        const T = Math.max(k - s.y, 0, s.y - z);
        const P = Math.hypot(S, T, I);
        if (!(P > e.reach) && (!b || !!b.count)) {
          n.set(A - hn, k - hn, v - hn);
          a.set(A + Lt + hn, z + hn, v + Lt + hn);
          if (this.frustum.intersectsBox(i)) {
            u.push({
              ci: M,
              cj: y,
              d: P,
            });
          }
        }
      }
    }
    u.sort((y, M) => y.d - M.d);
    const f = performance.now();
    const m = this.roots.value.array;
    const p = this.dice.value.array;
    let w = 0;
    let g = false;
    for (const { ci: y, cj: M, d: b } of u) {
      const A = M * this.across + y;
      let v = this.chunks.get(A);
      if (!v) {
        if (performance.now() - f > e.budget) {
          g = true;
          continue;
        }
        v = this.make(y, M);
        this.chunks.set(A, v);
      }
      const k = Math.min(
        v.count,
        Math.ceil(v.count * Math.min(1, this.share(b) * 1.15 + 0.02)),
        Ds - w,
      );
      if (
        !(k <= 0) &&
        (m.set(v.roots.subarray(0, k * 4), w * 4),
        p.set(v.dice.subarray(0, k * 4), w * 4),
        (w += k),
        w >= Ds)
      ) {
        break;
      }
    }
    if (this.chunks.size > 900) {
      for (const y of this.chunks.keys()) {
        const M = y % this.across;
        const b = (y - M) / this.across;
        if (
          Math.hypot((M + 0.5) * Lt - s.x, (b + 0.5) * Lt - s.z) >
          e.reach * 2.5
        ) {
          this.chunks.delete(y);
        }
      }
    }
    for (const y of [this.roots.value, this.dice.value]) {
      y.clearUpdateRanges();
      y.addUpdateRange(0, Math.max(4, w * 4));
      y.needsUpdate = true;
    }
    this.drawn = w;
    this.tufts = w;
    return g;
  }
  update(t, e, s) {
    var h;
    var d;
    const n = this.settings;
    this.time.value += t;
    const a =
      ((h = this.drive) == null ? undefined : h.turn) ?? this.u.windTurn.value;
    this.way.value.set(Math.cos(a), Math.sin(a));
    this.push.value = ((d = this.drive) == null ? undefined : d.push) ?? 1;
    const i = this.gusted.value.addScaledVector(
      this.way.value,
      this.u.gustSpeed.value * t,
    );
    const r = this.u.gustScale.value * 64;
    if (Math.abs(i.x) > r) {
      i.x -= Math.sign(i.x) * r;
    }
    if (Math.abs(i.y) > r) {
      i.y -= Math.sign(i.y) * r;
    }
    this.mesh.visible = n.enabled;
    if (!n.enabled) {
      return;
    }
    this.full.value = n.full;
    this.thinning.value = n.thinning;
    this.reach.value = n.reach;
    const c = e.position;
    const l = e.getWorldDirection(new _());
    if (
      this.stale ||
      c.distanceToSquared(this.lastEye) > 9 ||
      l.dot(this.lastLook) < 0.9997
    ) {
      this.stale = this.gather(e);
      this.lastEye.copy(c);
      this.lastLook.copy(l);
    }
    this.eye.value.copy(c);
    s.getDrawingBufferSize(this.buffer);
    this.pixel.value =
      (Math.tan((e.fov * Math.PI) / 360) * 2) / Math.max(1, this.buffer.y);
    this.count.value = this.drawn;
    this.geometry.instanceCount = this.drawn;
    this.mesh.visible = this.drawn > 0;
    if (this.drawn > 0) {
      s.compute(this.compute);
    }
  }
  async traceable(t) {
    const e = this.mesh.visible ? this.drawn : 0;
    const s = async (r) =>
      e
        ? new Float32Array(await t.getArrayBufferAsync(r.value)).slice(0, e * 4)
        : new Float32Array(0);
    const [n, a] = await Promise.all([s(this.look), s(this.shape)]);
    const i = this.u;
    return {
      count: e,
      roots: this.roots.value.array.slice(0, e * 4),
      dice: this.dice.value.array.slice(0, e * 4),
      look: n,
      shape: a,
      blades: this.settings.blades,
      density: this.settings.density,
      full: this.settings.full,
      thinning: this.settings.thinning,
      reach: this.settings.reach,
      fadePixels: i.fadePixels.value,
      heightVariety: i.heightVariety.value,
      width: i.width.value,
      spread: i.spread.value,
      lean: i.lean.value,
      tips: i.tips.value,
      feet: i.feet.value,
      jitter: i.jitter.value,
      flowerSize: i.flowerSize.value,
      flowers: {
        yellow: this.view.look.c.flowerYellow.value,
        white: this.view.look.c.flowerWhite.value,
        blue: this.view.look.c.flowerBlue.value,
      },
    };
  }
  growsOn(t) {
    return le(t.meadow, 0, 1).mul(F(1).sub(R(0.05, 0.45, t.use.x)));
  }
  tallOn(t) {
    const e = this.u;
    return e.height
      .mul(t.lush)
      .mul(
        N(
          F(1),
          t.patches.x.mul(1.3).add(t.patches.y.mul(0.5)).add(0.1),
          e.patchiness,
        ),
      )
      .mul(F(1).sub(t.use.y.mul(e.worn)));
  }
  fieldMaterials() {
    if (this.fields) {
      return this.fields;
    }
    const t = this.view.look;
    const e = Nt(vt("normal", "vec3"));
    const s = t.paint(
      {
        p: _e.xz,
        height: _e.y,
        slope: F(1).sub(e.y),
        px: null,
      },
      this.view.maps(),
    );
    const n = (a) => {
      const i = new so({
        fog: false,
      });
      i.colorNode = a;
      i.toneMapped = false;
      return i;
    };
    this.fields = [
      n(Rs(W(s.grass, U(0)), U(1 / 2.2))),
      n(U(this.growsOn(s), le(this.tallOn(s).div(Ua), 0, 1), 0)),
    ];
    return this.fields;
  }
  makeCompute() {
    const t = this.u;
    const e = this.view.look;
    const s = this.view.maps();
    return Ve(() => {
      const n = Ra;
      ts(n.greaterThanEqual(this.count), () => {
        w0();
      });
      const a = this.roots.element(n);
      const i = this.dice.element(n);
      const r = a.xz;
      const c = e.paint(
        {
          p: r,
          height: a.y,
          slope: F(1).sub(i.z),
          px: null,
        },
        s,
      );
      const l = ce(this.eye.sub(a.xyz));
      const h = et(
        l.lessThan(this.full),
        F(1),
        Rs(this.full.div(l), this.thinning),
      );
      const d = le(h.sub(a.w).div(h.mul(0.3).add(0.02)), 0, 1);
      const u = F(1).sub(R(this.reach.mul(0.72), this.reach, l));
      const f = this.tallOn(c).mul(
        N(
          F(1).sub(t.heightVariety),
          F(1).add(t.heightVariety),
          i.y.sub(0.7).div(0.6),
        ),
      );
      const m = f.div(l.mul(this.pixel));
      const p = R(t.fadePixels.mul(0.5), t.fadePixels, m);
      const g = this.growsOn(c).mul(d).mul(u).mul(p);
      const y = c.grass.mul(F(1).add(i.w.sub(0.5).mul(2).mul(t.jitter)));
      const M = c.flowers;
      const b = M.w
        .mul(t.flowers)
        .mul(0.35)
        .mul(R(t.flowerPixels, t.flowerPixels.mul(1.5), m));
      const A = i.w;
      const v = et(
        A.lessThan(b.mul(M.x)),
        F(1),
        et(
          A.lessThan(b.mul(M.x.add(M.y))),
          F(2),
          et(A.lessThan(b.mul(M.x.add(M.y).add(M.z))), F(3), F(0)),
        ),
      );
      const k = this.way;
      const z = Gt(e.textures.noise, r.sub(this.gusted).div(t.gustScale)).level(
        F(2),
      ).r;
      const S = Ut(
        this.time
          .mul(t.windSpeed)
          .add(r.x.mul(0.21))
          .add(r.y.mul(0.17))
          .add(a.w.mul(6.283)),
      );
      const I = t.wind
        .mul(this.push)
        .mul(R(0.25, 0.85, z).mul(1.4).add(0.25))
        .mul(S.mul(0.35).add(0.65));
      this.look.element(n).assign(Mt(y, g));
      this.shape.element(n).assign(Mt(f, v, k.mul(I)));
    })().compute(Ds, [64, 1, 1]);
  }
  tuftGeometry(t) {
    const e = [];
    const s = [];
    const n = [];
    const a = [0, 0, 0, 0];
    for (let l = 0; l < t; l++) {
      ze(l * 7 + 3, l * 13 + 1, a);
      const h = ((l + a[0] * 0.8) / t) * Math.PI * 2;
      const d = 0.2 + a[1] * 0.8;
      const u = 0.35 + a[2] * 0.65;
      const f = e.length / 4;
      for (const [m, p] of [
        [0, -1],
        [0, 1],
        [0.55, -1],
        [0.55, 1],
        [1, 0],
      ]) {
        e.push(h, d, u, a[3]);
        s.push(m, p, 0);
      }
      n.push(f, f + 1, f + 2, f + 1, f + 3, f + 2);
      n.push(f + 2, f + 3, f + 4);
    }
    const i = e.length / 4;
    for (const [l, h] of [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ]) {
      e.push(0, 0, 0, 0.5);
      s.push(l, h, 1);
    }
    n.push(i, i + 1, i + 2, i, i + 2, i + 3);
    const r = new Xa();
    const c = e.length / 4;
    r.setAttribute("position", new ht(new Float32Array(c * 3), 3));
    r.setAttribute("blade", new ht(new Float32Array(e), 4));
    r.setAttribute("at", new ht(new Float32Array(s), 3));
    r.setIndex(n);
    r.instanceCount = 0;
    r.userData.blades = t;
    return r;
  }
  makeMaterial() {
    const t = this.u;
    const e = this.view.look;
    const s = new us({
      side: xs,
      roughness: 0.85,
    });
    const n = Ra;
    const a = this.roots.element(n);
    const i = this.dice.element(n);
    const r = this.look.element(n);
    const c = this.shape.element(n);
    const l = vt("blade", "vec4");
    const h = vt("at", "vec3");
    const d = h.x;
    const u = h.y;
    const f = h.z;
    const m = r.w;
    const p = i.y;
    const w = c.x.mul(m.sqrt());
    const g = l.x.add(i.x);
    const y = kt(aa(g), Ut(g));
    const M = U(0, 1, 0);
    const b = l.z.mul(t.lean).mul(w);
    const A = a.xyz.add(U(y.x, 0, y.y).mul(l.y.mul(t.spread).mul(p)));
    const v = U(c.z, 0, c.w).mul(w);
    const k = d.mul(d);
    const z = A.add(M.mul(d.mul(w).mul(F(1).sub(k.mul(0.15)))))
      .add(U(y.x, 0, y.y).mul(b.mul(d.mul(0.4).add(k.mul(0.6)))))
      .add(v.mul(k));
    const S = Nt(this.eye.sub(z));
    const I = ce(this.eye.sub(z));
    const T = Nt(U(y.x.mul(l.z.mul(t.lean)), 1, y.y.mul(l.z.mul(t.lean))));
    const P = Nt(po(T, S).add(U(y.y.negate(), 0, y.x).mul(0.2)));
    const j = I.mul(this.pixel).mul(t.minPixels);
    const H = W(t.width.mul(p), j).mul(F(1).sub(d).pow(0.8));
    const L = z.add(P.mul(u.mul(H).mul(0.5)));
    const C = c.y.greaterThan(0.5);
    const q = a.xyz.add(M.mul(w.mul(1.02))).add(U(y.x, 0, y.y).mul(b.mul(0.6)));
    const O = Nt(po(M, S).add(U(0.001, 0, 0)));
    const D = Nt(po(S, O));
    const B = W(t.flowerSize, I.mul(this.pixel).mul(1.4));
    const $ = q
      .add(v)
      .add(O.mul(d.mul(B)))
      .add(D.mul(u.mul(B)));
    const G = m.greaterThan(0.02).and(f.lessThan(0.5).or(C));
    s.positionNode = et(G, et(f.greaterThan(0.5), $, L), a.xyz);
    const V = r.xyz
      .mul(F(1).add(l.w.sub(0.5).mul(t.jitter)))
      .mul(N(F(1).sub(t.feet), F(1), d.pow(0.7)));
    const J = N(V, V.mul(U(1.3, 1.25, 0.9)), k.mul(t.tips));
    const Q = et(
      c.y.lessThan(1.5),
      e.c.flowerYellow,
      et(c.y.lessThan(2.5), e.c.flowerWhite, e.c.flowerBlue),
    );
    s.colorNode = no(et(f.greaterThan(0.5), Q, J));
    const Y = Nt(po(P, T));
    const ct = et(pe(Y, S).lessThan(0), Y.negate(), Y);
    const it = Nt(M.mul(0.7).add(ct.mul(0.3)));
    s.normalNode = no(oa.mul(Mt(it, 0)).xyz).normalize();
    return s;
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
    for (const t of this.fields ?? []) {
      t.dispose();
    }
    this.chunks.clear();
  }
}
const au = 0;
const iu = 1;
const ru = 2;
const cu = 3;
const lu = 4;
const hu = 5;
const uu = 6;
const du = 7;
const fu = 8;
const mu = 9;
const pu = 10;
const gu = 11;
const wu = 12;
const yu = 13;
const Mu = 14;
const Wn = 15;
const Zo = 0;
const Re = 1;
const As = 2;
const Qn = 3;
const pc = 6;
const bu = 0.6;
const xu = 0.12;
function ku(o) {
  const t = new Float32Array((o.length / 3) * 4);
  const e = (n) => [o[n * 3], o[n * 3 + 1], o[n * 3 + 2]];
  const s = (n, a, i, r) => {
    const c = Math.hypot(a, i, r);
    if (!(c < 0.000001)) {
      t.set([a / c, i / c, r / c, c], n * 4);
    }
  };
  for (let n = 0; n + 2 < o.length / 3; n += 3) {
    const a = [e(n), e(n + 1), e(n + 2)];
    const i = [
      [0, 1],
      [1, 2],
      [2, 0],
    ]
      .map(([h, d]) => [
        Math.hypot(a[h][0] - a[d][0], a[h][1] - a[d][1], a[h][2] - a[d][2]),
        h,
        d,
      ])
      .sort((h, d) => h[0] - d[0]);
    const [r, c, l] = i[0];
    if (r < i[1][0] * bu) {
      const h = [0, 1, 2].map((d) => (a[c][d] - a[l][d]) / 2);
      s(n + c, h[0], h[1], h[2]);
      s(n + l, -h[0], -h[1], -h[2]);
    } else {
      const h = [0, 1, 2].map((u) => (a[0][u] + a[1][u] + a[2][u]) / 3);
      if (
        Math.max(
          ...a.map((u) => Math.hypot(u[0] - h[0], u[1] - h[1], u[2] - h[2])),
        ) > xu
      ) {
        continue;
      }
      for (let u = 0; u < 3; u++) {
        s(n + u, a[u][0] - h[0], a[u][1] - h[1], a[u][2] - h[2]);
      }
    }
  }
  return t;
}
class Me {
  constructor(t) {
    x(this, "positions", []);
    x(this, "parts", []);
    x(this, "seed");
    this.seed = t;
  }
  rand() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }
  tri(t, e, s, n = Zo) {
    this.positions.push(...t, ...e, ...s);
    this.parts.push(n, n, n);
  }
  stem(t, e, s, n, a, i = Re) {
    for (const r of [0, Math.PI / 2]) {
      const c = (Math.cos(r) * a) / 2;
      const l = (Math.sin(r) * a) / 2;
      this.tri([t - c, e - l, s], [t + c, e + l, s], [t, e, n], i);
    }
  }
  leaf(t, e, s, n, a, i) {
    const r = Math.cos(e);
    const c = Math.sin(e);
    const l = -c * (i / 2);
    const h = r * (i / 2);
    const d = [t[0] + r * s * 0.5, t[1] + c * s * 0.5, t[2] + n];
    const u = [t[0] + r * s, t[1] + c * s, t[2] + n - a];
    const f = [d[0] + l, d[1] + h, d[2]];
    const m = [d[0] - l, d[1] - h, d[2]];
    this.tri(t, f, m);
    this.tri(f, u, m);
  }
  done() {
    const t = [];
    const e = [];
    const s = [];
    const n = [];
    const a = new Map();
    const i = ku(this.positions);
    for (let l = 0; l < this.parts.length; l++) {
      const h = this.positions[l * 3];
      const d = this.positions[l * 3 + 1];
      const u = this.positions[l * 3 + 2];
      const f = [0, 1, 2, 3].map((w) => i[l * 4 + w]);
      const m = `${h.toFixed(5)},${d.toFixed(5)},${u.toFixed(5)},${this.parts[l]},${f.map((w) => w.toFixed(3)).join(",")}`;
      let p = a.get(m);
      if (p === undefined) {
        p = e.length;
        a.set(m, p);
        t.push(h, d, u);
        e.push(this.parts[l]);
        s.push(...f);
      }
      n.push(p);
    }
    const r = [0, 0, 0];
    for (let l = 0; l + 2 < this.parts.length; l += 3) {
      const [h, d, u] = [l, l + 1, l + 2].map((p) =>
        this.positions.slice(p * 3, p * 3 + 3),
      );
      const f = [d[0] - h[0], d[1] - h[1], d[2] - h[2]];
      const m = [u[0] - h[0], u[1] - h[1], u[2] - h[2]];
      r[this.parts[l] % Qn] +=
        Math.hypot(
          f[1] * m[2] - f[2] * m[1],
          f[2] * m[0] - f[0] * m[2],
          f[0] * m[1] - f[1] * m[0],
        ) / 2;
    }
    const c = r[0] + r[1] + r[2] || 1;
    return {
      positions: new Float32Array(t),
      parts: new Float32Array(e),
      sides: new Float32Array(s),
      shares: [r[Re] / c, r[As] / c],
      index: new Uint16Array(n),
    };
  }
}
function vu() {
  const o = new Me(11);
  o.stem(0, 0, 0, 1, 0.035);
  let t = o.rand() * Math.PI * 2;
  for (let e = 0; e < 8; e++) {
    const s = 0.18 + e * 0.085;
    t += Math.PI + (o.rand() - 0.5) * 0.9;
    o.leaf([0, 0, s], t, 0.36 + o.rand() * 0.1, 0.07, 0.16, 0.055);
  }
  o.tri([-0.03, 0, 0.95], [0.03, 0, 0.95], [0.01, 0.02, 1.08], As);
  o.tri([0, -0.03, 0.95], [0, 0.03, 0.95], [0.02, 0.01, 1.06], As);
  return o.done();
}
function Au() {
  const o = new Me(23);
  for (let t = 0; t < 3; t++) {
    const e = (t / 3) * Math.PI * 2 + o.rand();
    const s = [Math.cos(e) * 0.12, Math.sin(e) * 0.12, 0.72 + o.rand() * 0.2];
    o.tri([-0.012, 0, 0], [0.012, 0, 0], s, Re);
    o.tri([0, -0.012, 0], [0, 0.012, 0], s, Re);
    for (const [n, a] of [
      [0, 0.24],
      [-0.16, 0.2],
    ]) {
      const i = 5 + Math.floor(o.rand() * 2);
      const r = o.rand() * Math.PI;
      for (let c = 0; c < i; c++) {
        o.leaf(
          [s[0], s[1], s[2] + n],
          r + (c / i) * Math.PI * 2,
          a,
          0.02,
          0.08,
          0.045,
        );
      }
    }
  }
  return o.done();
}
function Su() {
  const o = new Me(37);
  for (let t = 0; t < 9; t++) {
    const e = (t / 9) * Math.PI * 2 + o.rand();
    const s = 0.06 + o.rand() * 0.1;
    const n = 0.025;
    const a = -Math.sin(e) * n;
    const i = Math.cos(e) * n;
    const r = Math.cos(e) * 0.03;
    const c = Math.sin(e) * 0.03;
    o.tri(
      [r - a, c - i, 0],
      [r + a, c + i, 0],
      [r + Math.cos(e) * s, c + Math.sin(e) * s, 0.75 + o.rand() * 0.25],
    );
  }
  return o.done();
}
function zu() {
  const o = new Me(41);
  const t = 6;
  for (let e = 0; e < t; e++) {
    const s = (e / t) * Math.PI * 2 + o.rand() * 0.6;
    const n = 0.22 + o.rand() * 0.18;
    const a = 0.55 + o.rand() * 0.35;
    const i = Math.cos(s);
    const r = Math.sin(s);
    const c = [i * n, r * n, a];
    o.tri([r * -0.01, i * 0.01, 0], [r * 0.01, i * -0.01, 0], c, Re);
    const l = 0.5 + o.rand() * 0.15;
    const h = l * 0.42;
    const d = [c[0] + i * l, c[1] + r * l, c[2] - 0.12];
    const u = [c[0] + i * l * 0.45, c[1] + r * l * 0.45, c[2] - 0.02];
    const f = [u[0] - r * h, u[1] + i * h, u[2]];
    const m = [u[0] + r * h, u[1] - i * h, u[2]];
    o.tri(c, f, m);
    o.tri(f, d, m);
  }
  return o.done();
}
function Tu() {
  const o = new Me(53);
  for (let t = 0; t < 14; t++) {
    const e = (t / 14) * Math.PI * 2 + o.rand() * 0.4;
    const s = 0.55 + o.rand() * 0.25;
    const n = 0.45 + o.rand() * 0.45;
    const a = 0.07;
    const i = -Math.sin(e) * a;
    const r = Math.cos(e) * a;
    o.tri([i, r, 0.05], [-i, -r, 0.05], [Math.cos(e) * s, Math.sin(e) * s, n]);
  }
  o.stem(0, 0, 0.1, 0.55, 0.12, As);
  return o.done();
}
function Iu() {
  const o = new Me(67);
  const t = [0, 0, 1];
  for (let e = 0; e < 3; e++) {
    const s = (e / 3) * Math.PI * 2 + o.rand() * 0.5;
    const n = [Math.cos(s) * 0.3, Math.sin(s) * 0.3, 0];
    const a = [-n[0] * 0.12, -n[1] * 0.12, 1.04];
    const i = -Math.sin(s) * 0.012;
    const r = Math.cos(s) * 0.012;
    o.tri([n[0] - i, n[1] - r, 0], [n[0] + i, n[1] + r, 0], a, Re);
    o.tri([n[0], n[1], 0], [n[0], n[1], 0.04], a, Re);
    const c = 9;
    for (let l = 0; l < c; l++) {
      const h = 0.08 + (l / c) * 0.86 + (o.rand() - 0.5) * 0.06;
      const d = [n[0] + (t[0] - n[0]) * h, n[1] + (t[1] - n[1]) * h, h];
      const u = s + (o.rand() - 0.5) * 2.4;
      const f = (1.15 - h * 0.45) * 0.13 * (0.8 + o.rand() * 0.4);
      o.leaf(d, u, f, 0.02, 0.06, f * 0.9);
    }
  }
  for (let e = 0; e < 4; e++) {
    o.leaf([0, 0, 1], o.rand() * Math.PI * 2, 0.14, -0.02, 0.1, 0.11);
  }
  return o.done();
}
function On(o, t, e, s, n, a = Zo) {
  const i = Math.atan2(n[1] - e, n[0] - t) + Math.PI / 2;
  const r = (Math.cos(i) * s) / 2;
  const c = (Math.sin(i) * s) / 2;
  o.tri([t - r, e - c, 0], [t + r, e + c, 0], n, a);
}
function Pu() {
  const o = new Me(71);
  for (let t = 0; t < 11; t++) {
    const e = o.rand() * Math.PI * 2;
    const s = o.rand() * 0.12;
    const n = Math.cos(e) * s;
    const a = Math.sin(e) * s;
    const i = 0.04 + o.rand() * 0.14;
    On(o, n, a, 0.03, [
      n + Math.cos(e) * i,
      a + Math.sin(e) * i,
      0.7 + o.rand() * 0.3,
    ]);
  }
  for (let t = 0; t < 2; t++) {
    const e = o.rand() * Math.PI * 2;
    const s = Math.cos(e) * 0.05;
    const n = Math.sin(e) * 0.05;
    o.stem(s, n, 0, 1.02, 0.012);
    o.stem(s, n, 0.78, 0.93, 0.045, As);
  }
  return o.done();
}
function Fu() {
  const o = new Me(79);
  for (let t = 0; t < 9; t++) {
    const e = (t / 9) * Math.PI * 2 + o.rand() * 0.5;
    o.leaf(
      [Math.cos(e) * 0.04, Math.sin(e) * 0.04, 0],
      e,
      0.3 + o.rand() * 0.35,
      0.55 + o.rand() * 0.3,
      0.15 + o.rand() * 0.35,
      0.045,
    );
  }
  for (let t = 0; t < 3; t++) {
    const e = o.rand() * Math.PI * 2;
    const s = 0.1 + o.rand() * 0.15;
    const n = [Math.cos(e) * s, Math.sin(e) * s, 0.9 + o.rand() * 0.12];
    On(o, 0, 0, 0.012, n, Re);
    o.leaf(n, e, 0.12, 0.02, 0.07, 0.05);
    const a = o.parts.length;
    o.parts.fill(As, a - 6, a);
  }
  return o.done();
}
function Eu() {
  const o = new Me(83);
  for (let t = 0; t < 2; t++) {
    const e = t * Math.PI + o.rand();
    const s = Math.cos(e) * 0.06;
    const n = Math.sin(e) * 0.06;
    const a = [s * 1.5, n * 1.5, 0.85 + t * 0.15];
    On(o, s, n, 0.025, a, Re);
    for (let i = 0; i < 4; i++) {
      const r = 0.12 + i * 0.17 + (t ? 0.08 : 0);
      o.leaf(
        [s, n, r],
        e + i * 2.4 + o.rand(),
        0.24 - i * 0.035,
        0.04,
        0.1,
        0.11 - i * 0.015,
      );
    }
    for (let i = 0; i < 3; i++) {
      const r = (i / 3) * Math.PI * 2 + o.rand();
      const c = 0.07;
      o.tri(
        a,
        [a[0] + Math.cos(r) * c, a[1] + Math.sin(r) * c, a[2] + 0.03],
        [
          a[0] + Math.cos(r + 1.2) * c,
          a[1] + Math.sin(r + 1.2) * c,
          a[2] + 0.02,
        ],
        As,
      );
    }
  }
  return o.done();
}
function ju() {
  const o = new Me(89);
  for (let t = 0; t < 5; t++) {
    const e = (t / 5) * Math.PI * 2 + o.rand() * 0.8;
    const s = 0.15 + o.rand() * 0.25;
    const n = [Math.cos(e) * s, Math.sin(e) * s, 0.5 + o.rand() * 0.4];
    On(o, 0, 0, 0.03, n, Re);
    const a = 0.18 + o.rand() * 0.12;
    for (let i = 0; i < 14; i++) {
      const r = o.rand() * Math.PI * 2;
      const c = Math.acos(1 - o.rand() * 2);
      const l = [
        n[0] + Math.cos(r) * Math.sin(c) * a,
        n[1] + Math.sin(r) * Math.sin(c) * a,
        n[2] + Math.cos(c) * a * 0.8,
      ];
      o.leaf(l, o.rand() * Math.PI * 2, 0.13, 0.03, 0.05, 0.08);
    }
  }
  return o.done();
}
function Hu() {
  const o = new Me(97);
  const t = 7;
  for (let e = 0; e < t; e++) {
    const s = (e / t) * Math.PI * 2 + o.rand() * 0.5;
    const n = Math.cos(s);
    const a = Math.sin(s);
    const i = 0.7 + o.rand() * 0.3;
    const r = 0.75 + o.rand() * 0.25;
    const c = (h) => [
      n * i * h,
      a * i * h,
      r * Math.sin(h * Math.PI * 0.85) * (1 - h * 0.25),
    ];
    const l = 4;
    for (let h = 0; h < l; h++) {
      const d = c(h / l);
      const u = c((h + 1) / l);
      const f = (1 - (h / l) * 0.65) * 0.2;
      for (const m of [-1, 1]) {
        o.tri(d, u, [
          (d[0] + u[0]) / 2 - a * f * m,
          (d[1] + u[1]) / 2 + n * f * m,
          (d[2] + u[2]) / 2 - 0.03,
        ]);
      }
    }
  }
  return o.done();
}
function Ru() {
  const o = new Me(101);
  const t = 6;
  for (let e = 0; e < t; e++) {
    const s = (e / t) * Math.PI * 2 + o.rand() * 0.7;
    const n = Math.cos(s);
    const a = Math.sin(s);
    const i = 0.45 + o.rand() * 0.35;
    const r = 0.1 + o.rand() * 0.15;
    const c = [n * r, a * r, i];
    On(o, n * 0.02, a * 0.02, 0.03, c, Re);
    const l = 0.42 + o.rand() * 0.18;
    const h = l * 0.24;
    const d = 0.12 + o.rand() * 0.15;
    const u = [c[0] + n * l, c[1] + a * l, c[2] + d - 0.18];
    const f = [c[0] + n * l * 0.5, c[1] + a * l * 0.5, c[2] + d];
    const m = [f[0] - a * h, f[1] + n * h, f[2] - 0.03];
    const p = [f[0] + a * h, f[1] - n * h, f[2] - 0.03];
    o.tri(c, m, f);
    o.tri(c, f, p);
    o.tri(m, u, f);
    o.tri(f, u, p);
  }
  return o.done();
}
function Ou() {
  const o = new Me(103);
  for (let t = 0; t < 4; t++) {
    o.leaf(
      [0, 0, 0.02],
      (t / 4) * Math.PI * 2 + o.rand(),
      0.3,
      0.12,
      0.12,
      0.12,
    );
  }
  for (let t = 0; t < 5; t++) {
    const e = o.rand() * Math.PI * 2;
    const s = 0.05 + o.rand() * 0.2;
    const n = [Math.cos(e) * s, Math.sin(e) * s, 0.6 + o.rand() * 0.4];
    On(o, 0, 0, 0.02, n, Re);
    const a = 0.1 + o.rand() * 0.05;
    const i = 5;
    const r = o.rand() * Math.PI;
    for (let c = 0; c < i; c++) {
      const l = r + (c / i) * Math.PI * 2;
      const h = l + (Math.PI * 2) / i;
      o.tri(
        n,
        [n[0] + Math.cos(l) * a, n[1] + Math.sin(l) * a, n[2] + 0.02],
        [
          n[0] + Math.cos(h) * a * 0.45,
          n[1] + Math.sin(h) * a * 0.45,
          n[2] + 0.01,
        ],
        As,
      );
    }
  }
  return o.done();
}
function Lu() {
  const o = new Me(107);
  const t = 7;
  const s = [
    {
      r: 0.75,
      z: -0.15,
    },
    {
      r: 0.62,
      z: 0.5,
    },
  ].map(({ r: a, z: i }) =>
    Array.from(
      {
        length: t,
      },
      (r, c) => {
        const l = (c / t) * Math.PI * 2;
        const h = a * (0.8 + o.rand() * 0.35);
        return [Math.cos(l) * h, Math.sin(l) * h * 0.8, i + o.rand() * 0.12];
      },
    ),
  );
  const n = [0.05, 0.03, 0.85];
  for (let a = 0; a < t; a++) {
    const i = (a + 1) % t;
    const [r, c] = s;
    o.tri(r[a], r[i], c[i], Qn + Zo);
    o.tri(r[a], c[i], c[a], Qn + Zo);
    o.tri(c[a], c[i], n, Qn + (o.rand() < 0.4 ? As : Re));
  }
  return o.done();
}
function Nu() {
  const o = new Me(109);
  for (let t = 0; t < 14; t++) {
    const e = o.rand() * Math.PI * 2;
    const s = Math.sqrt(o.rand()) * 0.5;
    const n = [Math.cos(e) * s, Math.sin(e) * s];
    const a = o.rand() * Math.PI;
    const i = 0.1 + o.rand() * 0.07;
    const r = i * 0.4;
    const c = Math.cos(a);
    const l = Math.sin(a);
    const h = 0.04 + o.rand() * 0.04;
    const d = pc + Math.floor(o.rand() * 3);
    const u = [n[0] - c * i, n[1] - l * i, h];
    const f = [n[0] + c * i, n[1] + l * i, h + 0.01];
    const m = [n[0] - l * r, n[1] + c * r, h + 0.015];
    const p = [n[0] + l * r, n[1] - c * r, h];
    o.tri(u, m, f, d);
    o.tri(u, f, p, d);
  }
  return o.done();
}
function Cu() {
  const o = [];
  o[au] = vu();
  o[iu] = Au();
  o[ru] = Su();
  o[cu] = zu();
  o[lu] = Tu();
  o[hu] = Iu();
  o[uu] = Pu();
  o[du] = Fu();
  o[fu] = Eu();
  o[mu] = ju();
  o[pu] = Hu();
  o[gu] = Ru();
  o[wu] = Ou();
  o[yu] = Lu();
  o[Mu] = Nu();
  if (o.length !== Wn) {
    throw new Error("a crop shape is missing");
  }
  return o;
}
const Ps = 32;
const Eo = 200000;
const ir = 1024;
const Bu = 97;
const jo = {
  enabled: true,
  crops: 1,
  wild: 0.8,
  gardens: 1,
  full: 300,
  thinning: 1.3,
  reach: 750,
  simpleFrom: 170,
};
class qu {
  constructor(t, e, s) {
    x(this, "group", new ds());
    x(this, "settings", {
      ...jo,
    });
    x(this, "u", {
      height: E(1),
      sway: E(1),
      brightness: E(1),
      fadePixels: E(3),
      minPixels: E(0.9),
    });
    x(this, "hidden", false);
    x(this, "drawn", 0);
    x(this, "sownCount", 0);
    x(this, "sowMs", 0);
    x(this, "board");
    x(this, "view");
    x(this, "steads");
    x(this, "worker");
    x(this, "sown", new Map());
    x(this, "chunks", new Map());
    x(this, "across");
    x(this, "freeSlots", []);
    x(this, "a", _s(new Float32Array(Eo * 4), "vec4"));
    x(this, "b", _s(new Float32Array(Eo * 4), "vec4"));
    x(this, "grown", _s(new Float32Array(ir), "float"));
    x(this, "eye", E(new _()));
    x(this, "pixel", E(0.001));
    x(this, "full", E(jo.full));
    x(this, "thinning", E(jo.thinning));
    x(this, "reach", E(jo.reach));
    x(this, "meshes", []);
    x(this, "material");
    x(this, "lastEye", new _(Infinity, 0, 0));
    x(this, "lastLook", new _());
    x(this, "stale", true);
    x(this, "frustum", new Xr());
    x(this, "matrix", new vs());
    x(this, "spot", {
      face: 0,
      i: 0,
      j: 0,
    });
    x(this, "buffer", new Kt());
    x(this, "asked", 0);
    this.board = t;
    this.view = e;
    this.steads = s;
    this.across = Math.ceil(t.size / Ps) + 1;
    for (let i = ir - 1; i >= 0; i--) {
      this.freeSlots.push(i);
    }
    this.worker = new Worker(
      new URL("./plants.worker-BCVeL-fg.js", import.meta.url),
      {
        type: "module",
      },
    );
    this.worker.onmessage = (i) => this.sowed(i.data);
    const n = Cu().flatMap((i) => [i, Du(i)]);
    const a = E(0, "uint").onObjectUpdate(
      ({ object: i }) => i.userData.offset ?? 0,
    );
    this.material = this.makeMaterial(a);
    for (let i = 0; i < Wn * 2; i++) {
      const r = n[i];
      const c = new Xa();
      c.setAttribute("position", new ht(r.positions, 3));
      c.setAttribute("part", new ht(r.parts, 1));
      c.setAttribute("sides", new ht(r.sides, 4));
      c.setIndex(new ht(r.index, 1));
      c.instanceCount = 0;
      const l = new Ke(c, this.material);
      l.userData.offset = 0;
      l.frustumCulled = false;
      l.receiveShadow = true;
      l.castShadow = false;
      l.renderOrder = 1;
      l.visible = false;
      this.meshes.push(l);
      this.group.add(l);
    }
  }
  resow() {
    for (const t of [...this.sown.keys()]) {
      this.drop(t);
    }
    this.stale = true;
  }
  regrade(t, e, s, n) {
    for (const a of [...this.sown.keys()]) {
      const i = this.steads.steads.get(a);
      if (!i) {
        continue;
      }
      const r = (i.metres ?? 256) / 2;
      if (
        !(i.x + r < t) &&
        !(i.x - r > s) &&
        !(i.z + r < e) &&
        !(i.z - r > n)
      ) {
        this.drop(a);
      }
    }
  }
  far(t, e) {
    const s = (t.metres ?? 256) / 2;
    const n = Math.max(0, Math.abs(e.x - t.x) - s);
    const a = Math.max(0, Math.abs(e.z - t.z) - s);
    const i = Math.max(0, e.y - this.board.height(t.x, t.z) - 30);
    return Math.hypot(n, i, a);
  }
  sow(t) {
    const e = t.plan;
    const s = this.freeSlots.pop();
    if (!e || s === undefined) {
      return;
    }
    const n = this.settings;
    const a = this.board;
    const i = a.land;
    const r = t.metres ?? 256;
    const c = t.x - r / 2;
    const l = t.z - r / 2;
    const h = Bu;
    const d = {
      n: h,
      height: new Float32Array(h * h),
      water: new Uint8Array(h * h),
      forest: new Float32Array(h * h),
      shore: new Float32Array(h * h),
    };
    for (let m = 0; m < h; m++) {
      for (let p = 0; p < h; p++) {
        const w = c + (p / (h - 1)) * r;
        const g = l + (m / (h - 1)) * r;
        const y = m * h + p;
        const M = a.cellAt(w, g, this.spot);
        d.height[y] = this.view.groundAt(w, g)[0];
        const b = ci(a, M);
        d.shore[y] = b;
        d.water[y] = b < 0 ? 1 : 0;
        d.forest[y] = i.cover(M, 0) * i.kept(M);
      }
    }
    const u = [];
    if (t.plots && t.frame) {
      const m = t.frame;
      const p = m.gap / 2;
      const w = ([g, y]) => [g - c, y - l];
      for (const g of t.plots) {
        if (g.hedges & 1) {
          u.push([w(ie(m, g.u0 - p, g.v0)), w(ie(m, g.u0 - p, g.v1))]);
        }
        if (g.hedges & 2) {
          u.push([w(ie(m, g.u0, g.v0 - p)), w(ie(m, g.u1, g.v0 - p))]);
        }
      }
    }
    const f = {
      id: t.id,
      plan: e,
      ground: d,
      tile: t.tile ? t.tile.slice() : null,
      tileN: t.tileN,
      hedges: u,
      corner: [0, 0],
      origin: [c, l],
      board: a.size,
      chunk: Ps,
      crops: n.crops,
      wild: n.wild,
      gardens: n.gardens,
    };
    this.sown.set(t.id, {
      slot: s,
      keys: [],
      pending: true,
      count: 0,
    });
    this.asked++;
    this.worker.postMessage(f);
  }
  sowed(t) {
    this.asked = Math.max(0, this.asked - 1);
    const e = this.sown.get(t.id);
    const s = this.steads.steads.get(t.id);
    if (!e || !e.pending) {
      return;
    }
    e.pending = false;
    if (!s || s.going) {
      this.drop(t.id);
      return;
    }
    const n = e.slot * 2;
    for (const a of t.runs) {
      const i = a.b;
      for (let l = 3; l < i.length; l += 4) {
        i[l] += n;
      }
      const r = a.cj * this.across + a.ci;
      let c = this.chunks.get(r);
      if (!c) {
        c = {
          runs: [],
          low: Infinity,
          high: -Infinity,
        };
        this.chunks.set(r, c);
      }
      c.runs.push({
        shape: a.shape,
        count: a.count,
        tall: a.tall,
        a: a.a,
        b: i,
      });
      c.low = Math.min(c.low, a.low);
      c.high = Math.max(c.high, a.high);
      if (!e.keys.includes(r)) {
        e.keys.push(r);
      }
    }
    e.count = t.count;
    this.sowMs = t.ms;
    this.stale = true;
  }
  drop(t) {
    const e = this.sown.get(t);
    if (e) {
      this.sown.delete(t);
      for (const s of e.keys) {
        const n = this.chunks.get(s);
        if (n) {
          n.runs = n.runs.filter((a) => Math.floor(a.b[3] / 2) !== e.slot);
          if (!n.runs.length) {
            this.chunks.delete(s);
          }
        }
      }
      this.grown.value.array[e.slot] = 0;
      this.freeSlots.push(e.slot);
      this.stale = true;
    }
  }
  gather(t) {
    const e = this.settings;
    const s = t.position;
    t.updateMatrixWorld();
    this.matrix.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.matrix, t.coordinateSystem);
    const n = new _();
    const a = new _();
    const i = {
      min: n,
      max: a,
      isBox3: true,
    };
    const r = [];
    const c = 12;
    for (const [M, b] of this.chunks) {
      const A = M % this.across;
      const v = (M - A) / this.across;
      const k = A * Ps;
      const z = v * Ps;
      const S = Math.max(k - s.x, 0, s.x - k - Ps);
      const I = Math.max(z - s.z, 0, s.z - z - Ps);
      const T = Math.max(b.low - s.y, 0, s.y - b.high);
      const P = Math.hypot(S, T, I);
      if (!(P > e.reach)) {
        n.set(k - c, b.low - c, z - c);
        a.set(k + Ps + c, b.high + c, z + Ps + c);
        if (this.frustum.intersectsBox(i)) {
          r.push({
            chunk: b,
            d: P,
          });
        }
      }
    }
    r.sort((M, b) => M.d - b.d);
    const l = [];
    const h = new Array(Wn * 2).fill(0);
    let d = 0;
    const u = this.u.fadePixels.value * 0.5 * this.pixel.value;
    const f = this.u.height.value;
    for (const { chunk: M, d: b } of r) {
      const A = b <= e.full ? 1 : Math.pow(e.full / Math.max(b, 1), e.thinning);
      for (const v of M.runs) {
        if (v.tall * f < u * Math.max(b, 1)) {
          continue;
        }
        const k = Math.min(
          v.count,
          Math.ceil(v.count * Math.min(1, A * 1.15 + 0.02)),
          Eo - d,
        );
        if (k <= 0) {
          continue;
        }
        const z = v.shape * 2 + (b > e.simpleFrom ? 1 : 0);
        l.push({
          run: v,
          take: k,
          mesh: z,
        });
        h[z] += k;
        d += k;
      }
      if (d >= Eo) {
        break;
      }
    }
    const m = new Array(Wn * 2).fill(0);
    let p = 0;
    for (let M = 0; M < Wn * 2; M++) {
      m[M] = p;
      p += h[M];
    }
    const w = [...m];
    const g = this.a.value.array;
    const y = this.b.value.array;
    for (const { run: M, take: b, mesh: A } of l) {
      const v = m[A];
      g.set(M.a.subarray(0, b * 4), v * 4);
      y.set(M.b.subarray(0, b * 4), v * 4);
      m[A] += b;
    }
    for (const M of [this.a.value, this.b.value]) {
      M.clearUpdateRanges();
      M.addUpdateRange(0, Math.max(4, d * 4));
      M.needsUpdate = true;
    }
    this.meshes.forEach((M, b) => {
      const A = M.geometry;
      A.instanceCount = h[b];
      M.visible = h[b] > 0;
      M.userData.offset = w[b];
    });
    this.drawn = d;
  }
  update(t, e, s) {
    var d;
    const n = this.settings;
    this.group.visible = n.enabled && !this.hidden;
    if (!this.group.visible) {
      return;
    }
    this.full.value = n.full;
    this.thinning.value = n.thinning;
    this.reach.value = n.reach;
    const a = e.position;
    let i = false;
    for (const u of this.steads.steads.values()) {
      if (!this.sown.has(u.id) && !u.going && !!u.plan && !!u.stamped) {
        if (i || this.asked >= 2) {
          break;
        }
        if (!(this.far(u, a) > n.reach + 120)) {
          this.sow(u);
          i = true;
        }
      }
    }
    const r = this.grown.value.array;
    let c = false;
    for (const [u, f] of this.sown) {
      const m = this.steads.steads.get(u);
      if (!m) {
        this.drop(u);
        continue;
      }
      if (!f.pending && this.far(m, a) > n.reach * 1.6 + 200) {
        this.drop(u);
        continue;
      }
      const p = (d = m.patch) == null ? undefined : d.userData;
      const w = Math.min(
        (p == null ? undefined : p.fade) ?? 0,
        (p == null ? undefined : p.unroll) ?? 0,
      );
      if (r[f.slot] !== w) {
        r[f.slot] = w;
        c = true;
      }
    }
    if (c) {
      this.grown.value.needsUpdate = true;
    }
    this.sownCount = this.sown.size;
    s.getDrawingBufferSize(this.buffer);
    this.pixel.value =
      (Math.tan((e.fov * Math.PI) / 360) * 2) / Math.max(1, this.buffer.y);
    const l = e.getWorldDirection(new _());
    const h = Math.max(3, a.y * 0.01);
    if (
      this.stale ||
      a.distanceToSquared(this.lastEye) > h * h ||
      l.dot(this.lastLook) < 0.9995
    ) {
      this.stale = false;
      this.gather(e);
      this.lastEye.copy(a);
      this.lastLook.copy(l);
    }
    this.eye.value.copy(a);
  }
  traceable() {
    const t = this.group.visible;
    const e = this.meshes.map((n, a) => ({
      shape: a >> 1,
      offset: n.userData.offset ?? 0,
      count: t ? n.geometry.instanceCount : 0,
    }));
    const s = e.reduce((n, a) => Math.max(n, a.offset + a.count), 0);
    return {
      runs: e,
      a: this.a.value.array.slice(0, s * 4),
      b: this.b.value.array.slice(0, s * 4),
      grown: this.grown.value.array.slice(),
      height: this.u.height.value,
      brightness: this.u.brightness.value,
      fadePixels: this.u.fadePixels.value,
      full: this.settings.full,
      thinning: this.settings.thinning,
      reach: this.settings.reach,
    };
  }
  makeMaterial(t) {
    const e = this.u;
    const s = new us({
      side: xs,
      roughness: 0.82,
    });
    const n = Ra.add(t);
    const a = this.a.element(n);
    const i = this.b.element(n);
    const r = a.xyz;
    const c = a.w.mul(e.height);
    const l = ge(i.w.mul(0.5));
    const h = i.w.sub(l.mul(2));
    const d = this.grown.element(l.toUint());
    const u = ce(this.eye.sub(r));
    const f = et(
      u.lessThan(this.full),
      F(1),
      Rs(this.full.div(W(u, 1)), this.thinning),
    );
    const m = le(f.sub(h).div(f.mul(0.3).add(0.02)), 0, 1);
    const p = F(1).sub(R(this.reach.mul(0.75), this.reach, u));
    const w = c.div(u.mul(this.pixel));
    const g = R(e.fadePixels.mul(0.5), e.fadePixels, w);
    const y = m.mul(p).mul(g).mul(d);
    const M = c.mul(y.sqrt());
    const b = Bt(Ut(pe(r.xz, kt(12.9898, 78.233))).mul(43758.55)).mul(
      Math.PI * 2,
    );
    const A = aa(b);
    const v = Ut(b);
    const k = y0;
    const z = U(k.x.mul(A).sub(k.y.mul(v)), k.z, k.x.mul(v).add(k.y.mul(A)));
    const S = vt("part", "float");
    const I = S.greaterThanEqual(Qn - 0.5);
    const T = ls.wind;
    const P = ls.time.mul(ls.swaySpeed);
    const j = r.x.mul(0.37).add(r.z.mul(0.21));
    const H = Ut(P.mul(0.8).sub(pe(r.xz, T).mul(0.045)))
      .mul(0.35)
      .add(0.65);
    const L = Ut(P.mul(2.1).add(j)).mul(0.4).add(0.6);
    const C = le(z.y, 0, 1.4);
    const q = C.mul(C)
      .mul(e.sway)
      .mul(ls.sway)
      .mul(H.mul(L))
      .mul(0.28)
      .mul(et(I, F(0), F(1)));
    const O = z.add(U(T.x, 0, T.y).mul(q));
    const D = vt("sides", "vec4");
    const B = U(D.x.mul(A).sub(D.y.mul(v)), D.z, D.x.mul(v).add(D.y.mul(A)));
    const $ = u.mul(this.pixel).mul(e.minPixels).mul(0.5);
    const G = W($.sub(D.w.mul(M)), 0);
    const V = r
      .add(O.mul(M))
      .add(B.mul(G).mul(et(D.w.greaterThan(0), F(1), F(0))));
    s.positionNode = et(y.greaterThan(0.02), V, r);
    const J = S.sub(ge(S.div(3)).mul(3));
    const Q = et(
      J.lessThan(0.5),
      Ma(i.x),
      et(J.lessThan(1.5), Ma(i.y), Ma(i.z)),
    );
    const Y = S.greaterThanEqual(pc - 0.5);
    const ct = et(I, F(1), N(F(0.62), F(1), le(z.y.mul(1.4), 0, 1)));
    s.colorNode = no(Q.mul(ct).mul(e.brightness));
    const it = U(z.x, 0, z.z);
    const Z = et(
      Y,
      U(0, 1, 0),
      Nt(U(0, 1, 0).add(it.mul(et(I, F(1.6), F(0.9))))),
    );
    s.normalNode = no(oa.mul(Mt(Z, 0)).xyz).normalize();
    return s;
  }
  dispose() {
    this.worker.terminate();
    for (const t of this.meshes) {
      t.geometry.dispose();
    }
    this.material.dispose();
    this.chunks.clear();
    this.sown.clear();
  }
}
function Du(o) {
  const t = o.positions;
  const e = o.index;
  const s = [];
  let n = 0;
  for (let m = 0; m + 2 < e.length; m += 3) {
    const [p, w, g] = [e[m], e[m + 1], e[m + 2]];
    const y = t[w * 3] - t[p * 3];
    const M = t[w * 3 + 1] - t[p * 3 + 1];
    const b = t[w * 3 + 2] - t[p * 3 + 2];
    const A = t[g * 3] - t[p * 3];
    const v = t[g * 3 + 1] - t[p * 3 + 1];
    const k = t[g * 3 + 2] - t[p * 3 + 2];
    const z = Math.hypot(M * k - b * v, b * A - y * k, y * v - M * A) / 2;
    s.push({
      k: m,
      area: z,
    });
    n += z;
  }
  s.sort((m, p) => p.area - m.area);
  const a = Math.max(2, Math.ceil(s.length / 3));
  const i = [];
  let r = 0;
  for (const m of s) {
    if (i.length >= a || (r >= n * 0.6 && i.length >= 2)) {
      break;
    }
    i.push(m.k);
    r += m.area;
  }
  const c = Math.min(1.45, Math.sqrt(n / Math.max(r, 0.000001)));
  const l = new Map();
  const h = [];
  const d = [];
  const u = [];
  const f = [];
  for (const m of i) {
    for (let p = 0; p < 3; p++) {
      const w = e[m + p];
      let g = l.get(w);
      if (g === undefined) {
        g = l.size;
        l.set(w, g);
        h.push(t[w * 3] * c, t[w * 3 + 1] * c, t[w * 3 + 2]);
        d.push(o.parts[w]);
        for (let y = 0; y < 3; y++) {
          u.push(o.sides[w * 4 + y]);
        }
        u.push(o.sides[w * 4 + 3] * c);
      }
      f.push(g);
    }
  }
  return {
    positions: new Float32Array(h),
    parts: new Float32Array(d),
    sides: new Float32Array(u),
    shares: o.shares,
    index: new Uint16Array(f),
  };
}
function Ma(o) {
  const t = ge(o.add(0.5).div(65536));
  const e = o.sub(t.mul(65536));
  const s = ge(e.add(0.5).div(256));
  const n = e.sub(s.mul(256));
  const a = U(t, s, n).div(255);
  return a.mul(a);
}
const Uu = [
  [
    "crops",
    "crops",
    {
      min: 0,
      max: 2,
      step: 0.05,
    },
    "How many crop plants: as many as their rows’ spacing gives, times this (sown again)",
    true,
  ],
  [
    "wild",
    "wild plants",
    {
      min: 0,
      max: 3,
      step: 0.05,
    },
    "How much grows wild about the homesteads and fields: reeds, long grass, weeds, scrub, ferns, flowers, stones, fallen leaves (sown again)",
    true,
  ],
  [
    "gardens",
    "gardens",
    {
      min: 0,
      max: 3,
      step: 0.05,
    },
    "Hedgerows along the headlands, gardens by the homes, flowers round the yards, weeds at the fences (sown again)",
    true,
  ],
  [
    "full",
    "all within",
    {
      min: 20,
      max: 800,
      step: 5,
    },
    "Out to this far from the camera (m) every plant’s drawn; past it they thin",
    false,
  ],
  [
    "thinning",
    "thinning",
    {
      min: 0.3,
      max: 4,
      step: 0.05,
    },
    "How fast they thin past that",
    false,
  ],
  [
    "reach",
    "reach",
    {
      min: 50,
      max: 1500,
      step: 10,
    },
    "No plants further from the camera than this (m)",
    false,
  ],
  [
    "simpleFrom",
    "simple from",
    {
      min: 0,
      max: 1500,
      step: 10,
    },
    "Past this far (m) each plant’s drawn as its biggest leaves only, fewer triangles where it’s a few pixels",
    false,
  ],
];
const $u = [
  [
    "height",
    "height",
    {
      min: 0.2,
      max: 3,
      step: 0.01,
    },
    "Each plant’s height, × its own",
  ],
  [
    "sway",
    "sway",
    {
      min: 0,
      max: 4,
      step: 0.01,
    },
    "How far they bend in the wind (× the trees’ sway)",
  ],
  [
    "brightness",
    "brightness",
    {
      min: 0.3,
      max: 2,
      step: 0.01,
    },
    "Their colours, × this",
  ],
  [
    "fadePixels",
    "fade at px",
    {
      min: 0.5,
      max: 12,
      step: 0.1,
    },
    "Each shrinks into the ground as it gets to this many pixels tall (none sparkle far off)",
  ],
  [
    "minPixels",
    "least width px",
    {
      min: 0,
      max: 3,
      step: 0.05,
    },
    "A leaf’s or stem’s least width on the screen (pixels)",
  ],
];
function uf(o, t, e = "land") {
  const s = o.section(e, "Plants");
  s.bind(t.settings, "enabled", {
    label: "plants",
    doc: "Crops in the fields, gardens, hedges and what grows wild about the homesteads, near the camera",
  });
  for (const [n, a, i, r, c] of Uu) {
    s.bind(t.settings, n, {
      label: a,
      range: i,
      doc: r,
      change: c ? () => t.resow() : undefined,
    });
  }
  for (const [n, a, i, r] of $u) {
    s.uniform(t.u[n], a, i, {
      doc: r,
    });
  }
}
function gc(o) {
  const t = [0];
  for (let e = 1; e < o.length; e++) {
    t.push(t[e - 1] + Math.hypot(o[e][0] - o[e - 1][0], o[e][1] - o[e - 1][1]));
  }
  return t;
}
function Gu(o, t, e) {
  if (o.length < 2) {
    return null;
  }
  const s = gc(o);
  const n = s[s.length - 1];
  let a = Infinity;
  let i = -Infinity;
  for (const u of t) {
    let f = Infinity;
    let m = 0;
    for (let p = 1; p < o.length; p++) {
      const [w, g] = o[p - 1];
      const [y, M] = o[p];
      const b = y - w;
      const A = M - g;
      const v = b * b + A * A;
      const k =
        v > 0
          ? Math.max(
              0,
              Math.min(1, ((u.at[0] - w) * b + (u.at[1] - g) * A) / v),
            )
          : 0;
      const z = Math.hypot(u.at[0] - w - b * k, u.at[1] - g - A * k);
      if (z < f) {
        f = z;
        m = s[p - 1] + (s[p] - s[p - 1]) * k;
      }
    }
    if (!(f > u.reach)) {
      a = Math.min(a, m);
      i = Math.max(i, m);
    }
  }
  if (!Number.isFinite(a)) {
    return null;
  }
  const r = e.least ?? 12;
  let c = Math.max(0, Math.floor((a - e.margin) / e.slot));
  let l = c * e.slot;
  let h = Math.min(n, i + e.margin);
  const d = e.bridge;
  if (d) {
    const u = (f) => {
      let m = 0;
      while (m < s.length - 1 && s[m + 1] < f) {
        m++;
      }
      const p = Math.min(s.length - 1, m + 1);
      return !!d[f - s[m] <= s[p] - f ? m : p];
    };
    while (u(l) && l + e.slot <= a) {
      c++;
      l = c * e.slot;
    }
    while (c > 0 && u(l)) {
      c--;
      l = c * e.slot;
    }
    while (u(h) && h > i) {
      h = Math.max(i, h - 2);
    }
    while (h < n && u(h)) {
      h = Math.min(n, h + 2);
    }
  }
  if (l < r) {
    l = 0;
    c = 0;
  }
  if (n - h < r) {
    h = n;
  }
  if (l <= 0 && h >= n) {
    return null;
  } else {
    return {
      from: l,
      to: h,
      slots: c,
    };
  }
}
function _u(o, t, e, s, n) {
  const a = gc(o);
  const i = {
    points: [],
    heights: [],
    bridge: [],
  };
  const r = (c) => {
    let l = 1;
    while (l < a.length - 1 && a[l] < c) {
      l++;
    }
    const h = a[l] - a[l - 1];
    const d = h > 0 ? Math.min(1, Math.max(0, (c - a[l - 1]) / h)) : 0;
    i.points.push([
      o[l - 1][0] + (o[l][0] - o[l - 1][0]) * d,
      o[l - 1][1] + (o[l][1] - o[l - 1][1]) * d,
    ]);
    i.heights.push(t[l - 1] + (t[l] - t[l - 1]) * d);
    i.bridge.push(d < 0.5 ? e[l - 1] : e[l]);
  };
  r(s);
  for (let c = 0; c < o.length; c++) {
    if (!(a[c] <= s + 0.05) && !(a[c] >= n - 0.05)) {
      i.points.push([o[c][0], o[c][1]]);
      i.heights.push(t[c]);
      i.bridge.push(e[c]);
    }
  }
  r(n);
  return i;
}
function Wu(o, t, e, s, n) {
  const a = (l) => (t * l[0] + e * l[1]) / s;
  let i = Infinity;
  let r = -Infinity;
  for (const l of o) {
    const h = a(l);
    i = Math.min(i, h);
    r = Math.max(r, h);
  }
  let c = o;
  for (let l = Math.floor(i) + 1; l < r; l++) {
    if (l <= i) {
      continue;
    }
    const h = [];
    const d = [];
    for (let u = 0; u < c.length; u++) {
      const f = c[u];
      const m = c[(u + 1) % c.length];
      const p = a(f) - l;
      const w = a(m) - l;
      if (p <= 0) {
        h.push(f);
      }
      if (p >= 0) {
        d.push(f);
      }
      if ((p < 0 && w > 0) || (p > 0 && w < 0)) {
        const g = p / (p - w);
        const y = [
          f[0] + (m[0] - f[0]) * g,
          f[1] + (m[1] - f[1]) * g,
          f[2] + (m[2] - f[2]) * g,
          f[3] + (m[3] - f[3]) * g,
        ];
        h.push(y);
        d.push(y);
      }
    }
    if (h.length >= 3) {
      n.push(h);
    }
    c = d;
    if (c.length < 3) {
      return;
    }
  }
  if (c.length >= 3) {
    n.push(c);
  }
}
function Vu(o, t) {
  let e = [o];
  for (const [s, n] of [
    [1, 0],
    [0, 1],
    [1, 1],
  ]) {
    const a = [];
    for (const i of e) {
      Wu(i, s, n, t, a);
    }
    e = a;
  }
  return e;
}
function Ku(o) {
  let t = 0;
  for (let e = 0; e < o.length; e++) {
    const s = o[e];
    const n = o[(e + 1) % o.length];
    const a = o[(e + 2) % o.length];
    const i = (n[0] - s[0]) * (a[1] - n[1]) - (n[1] - s[1]) * (a[0] - n[0]);
    if (Math.abs(i) < 1e-9) {
      continue;
    }
    const r = Math.sign(i);
    if (t && r !== t) {
      return false;
    }
    t = r;
  }
  return t !== 0;
}
const ne = {
  road: 5,
  street: 4.5,
  track: 2.6,
};
const rr = {
  road: 4,
  street: 3,
  track: 2.5,
};
const cr = {
  grade: 60,
  bridge: 2.5,
};
class Yu {
  constructor() {
    x(this, "items", []);
    x(this, "keys", []);
  }
  get size() {
    return this.items.length;
  }
  push(t, e) {
    const { items: s, keys: n } = this;
    s.push(t);
    n.push(e);
    let a = s.length - 1;
    while (a > 0) {
      const i = (a - 1) >> 1;
      if (n[i] <= n[a]) {
        break;
      }
      [s[i], s[a]] = [s[a], s[i]];
      [n[i], n[a]] = [n[a], n[i]];
      a = i;
    }
  }
  pop() {
    const { items: t, keys: e } = this;
    const s = t[0];
    const n = t.pop();
    const a = e.pop();
    if (t.length) {
      t[0] = n;
      e[0] = a;
      let i = 0;
      while (true) {
        const r = i * 2 + 1;
        const c = r + 1;
        let l = i;
        if (r < t.length && e[r] < e[l]) {
          l = r;
        }
        if (c < t.length && e[c] < e[l]) {
          l = c;
        }
        if (l === i) {
          break;
        }
        [t[l], t[i]] = [t[i], t[l]];
        [e[l], e[i]] = [e[i], e[l]];
        i = l;
      }
    }
    return s;
  }
}
function Xu(o, t, e, s) {
  const n = {
    face: t,
    i: e,
    j: s,
  };
  const a = o.water(n, 0);
  const i = Zs(o.land(n, 2), o.land(n, 3));
  return Math.min(a, a < 1.5 ? i : 8) < 0.04;
}
function Ju(o, t, e, s, n, a) {
  const i = o.size;
  const r = Vt * o.cell;
  const c = 10;
  const [l, h, d, u] = n ?? [1, 1, i - 2, i - 2];
  const f = Math.max(l, Math.floor(Math.min(e[0], s[0])) - c);
  const m = Math.min(d, Math.ceil(Math.max(e[0], s[0])) + c);
  const p = Math.max(h, Math.floor(Math.min(e[1], s[1])) - c);
  const w = Math.min(u, Math.ceil(Math.max(e[1], s[1])) + c);
  const g = m - f + 1;
  const y = w - p + 1;
  if (g < 1 || y < 1) {
    return null;
  }
  const M = (O, D) => (D - p) * g + (O - f);
  const b = o.planet.faces[t];
  const A = (O, D) => Math.max(b.land[(D * i + O) * 4], 0);
  const v = (O, D) => b.land[(D * i + O) * 4 + 1] < 0.05;
  const k = (O, D) => {
    const B = (D * i + O) * 4;
    const $ = Math.abs(b.land[B + 2]) - b.land[B + 3] * 0.5;
    return Math.min(b.water[B], $) < 0.05;
  };
  const z = new Float64Array(g * y).fill(Infinity);
  const S = new Int32Array(g * y).fill(-1);
  const I = (O) => Math.min(m, Math.max(f, Math.round(O)));
  const T = (O) => Math.min(w, Math.max(p, Math.round(O)));
  const P = [I(e[0]), T(e[1])];
  const j = [I(s[0]), T(s[1])];
  const H = new Yu();
  const L = M(P[0], P[1]);
  z[L] = 0;
  H.push(L, 0);
  const C = M(j[0], j[1]);
  while (H.size) {
    const O = H.pop();
    if (O === C) {
      break;
    }
    const D = (O % g) + f;
    const B = Math.floor(O / g) + p;
    const $ = A(D, B);
    const G = k(D, B);
    for (let V = -1; V <= 1; V++) {
      for (let J = -1; J <= 1; J++) {
        if (!J && !V) {
          continue;
        }
        const Q = D + J;
        const Y = B + V;
        if (Q < f || Y < p || Q > m || Y > w || v(Q, Y)) {
          continue;
        }
        const ct = Math.hypot(J, V);
        const it = Math.abs(A(Q, Y) - $) / (ct * r);
        let Z = ct * o.cell * (1 + cr.grade * it * it);
        if (k(Q, Y) && !G) {
          Z += cr.bridge;
        }
        if (a) {
          Z += a(Q, Y);
        }
        const mt = M(Q, Y);
        const ot = z[O] + Z;
        if (ot < z[mt]) {
          z[mt] = ot;
          S[mt] = O;
          const lt = (mt % g) + f - j[0];
          const xt = Math.floor(mt / g) + p - j[1];
          H.push(mt, ot + Math.hypot(lt, xt) * o.cell);
        }
      }
    }
  }
  if (S[C] < 0 && C !== L) {
    return null;
  }
  const q = [];
  for (
    let O = C;
    O >= 0 && (q.push([(O % g) + f, Math.floor(O / g) + p]), O !== L);
    O = S[O]
  );
  q.reverse();
  q[0] = [e[0], e[1]];
  q[q.length - 1] = [s[0], s[1]];
  return q;
}
function Zu(o, t, e, s, n = 4, a = {}) {
  if (e.length < 2) {
    return null;
  }
  const i = [];
  for (const f of e) {
    const m = i[i.length - 1];
    if (!m || Math.hypot(f[0] - m[0], f[1] - m[1]) * o.cell > 2) {
      i.push(f);
    }
  }
  const r = e[e.length - 1];
  const c = i[i.length - 1];
  if (Math.hypot(r[0] - c[0], r[1] - c[1]) > 0.3) {
    i.push(r);
  }
  if (i.length < 2) {
    return null;
  }
  let l = [];
  if (a.straight) {
    l = i;
  } else {
    for (let f = 1; f < i.length; f++) {
      const m = Ju(o, t, i[f - 1], i[f], a.bounds, a.avoid);
      if (m) {
        l = l.concat(l.length ? m.slice(1) : m);
      }
    }
  }
  if (l.length < 2) {
    return null;
  }
  const h = Qu(lr(lr(l)), n / (Vt * o.cell));
  const d = h.map(
    ([f, m]) =>
      Xu(o, t, f, m) ||
      o.land(
        {
          face: t,
          i: f,
          j: m,
        },
        1,
      ) < 0.02,
  );
  const u = h.map(([f, m]) => s(f, m));
  for (let f = 0; f < h.length; f++) {
    if (!d[f]) {
      continue;
    }
    let m = f;
    while (m + 1 < h.length && d[m + 1]) {
      m++;
    }
    const p = u[Math.max(0, f - 1)];
    const w = u[Math.min(h.length - 1, m + 1)];
    const g = o.water(
      {
        face: t,
        i: h[f][0],
        j: h[f][1],
      },
      1,
    );
    const y = Math.max(p, w, g + 2) + 0.4;
    for (let M = f; M <= m; M++) {
      u[M] = y;
    }
    for (let M = 1; M <= 3; M++) {
      const b = M / 4;
      if (f - M >= 0) {
        u[f - M] = Math.max(u[f - M], y * (1 - b) + u[f - M] * b);
      }
      if (m + M < h.length) {
        u[m + M] = Math.max(u[m + M], y * (1 - b) + u[m + M] * b);
      }
    }
    f = m;
  }
  return {
    cells: h,
    heights: u,
    bridge: d,
  };
}
function lr(o) {
  if (o.length < 3) {
    return o;
  }
  const t = [o[0]];
  for (let e = 0; e < o.length - 1; e++) {
    const [s, n] = o[e];
    const [a, i] = o[e + 1];
    t.push([s * 0.75 + a * 0.25, n * 0.75 + i * 0.25]);
    t.push([s * 0.25 + a * 0.75, n * 0.25 + i * 0.75]);
  }
  t.push(o[o.length - 1]);
  return t;
}
function Qu(o, t) {
  const e = [o[0]];
  let s = 0;
  for (let i = 1; i < o.length; i++) {
    const [r, c] = o[i - 1];
    const [l, h] = o[i];
    const d = Math.hypot(l - r, h - c);
    if (d < 1e-9) {
      continue;
    }
    let u = t - s;
    while (u <= d) {
      e.push([r + ((l - r) * u) / d, c + ((h - c) * u) / d]);
      u += t;
    }
    s = d - (u - t);
  }
  const n = o[o.length - 1];
  const a = e[e.length - 1];
  if (Math.hypot(n[0] - a[0], n[1] - a[1]) > t * 0.25) {
    e.push(n);
  }
  return e;
}
function An(o, t, e, s) {
  const n = s[0] - e[0];
  const a = s[1] - e[1];
  const i = n * n + a * a;
  const r =
    i > 0 ? Math.max(0, Math.min(1, ((o - e[0]) * n + (t - e[1]) * a) / i)) : 0;
  return Math.hypot(e[0] + n * r - o, e[1] + a * r - t);
}
const td = {
  apart: 10,
  stub: 30,
  end: 6,
  knot: 22,
};
function ed(o, t, e) {
  const s = e[0] - t[0];
  const n = e[1] - t[1];
  const a = s * s + n * n;
  const i =
    a > 0
      ? Math.max(0, Math.min(1, ((o[0] - t[0]) * s + (o[1] - t[1]) * n) / a))
      : 0;
  return [t[0] + s * i, t[1] + n * i];
}
class li {
  constructor(t, e = 24) {
    x(this, "lines");
    x(this, "cell");
    x(this, "cells", new Map());
    x(this, "most", 0);
    this.lines = t;
    this.cell = e;
    t.forEach((s, n) => {
      this.most = Math.max(this.most, s.half);
      const a = s.points;
      for (let i = 1; i < a.length; i++) {
        const r = Math.floor(Math.min(a[i - 1][0], a[i][0]) / e);
        const c = Math.floor(Math.max(a[i - 1][0], a[i][0]) / e);
        const l = Math.floor(Math.min(a[i - 1][1], a[i][1]) / e);
        const h = Math.floor(Math.max(a[i - 1][1], a[i][1]) / e);
        for (let d = l; d <= h; d++) {
          for (let u = r; u <= c; u++) {
            const f = (u + 32768) * 65536 + (d + 32768);
            const m = this.cells.get(f);
            if (m) {
              m.push([n, i]);
            } else {
              this.cells.set(f, [[n, i]]);
            }
          }
        }
      }
    });
  }
  near(t, e, s, n = -1) {
    const a = this.cell;
    let i = null;
    for (let r = Math.floor((e - s) / a); r <= Math.floor((e + s) / a); r++) {
      for (let c = Math.floor((t - s) / a); c <= Math.floor((t + s) / a); c++) {
        for (const [l, h] of this.cells.get(
          (c + 32768) * 65536 + (r + 32768),
        ) ?? []) {
          if (l === n) {
            continue;
          }
          const d = this.lines[l].points;
          const u = An(t, e, d[h - 1], d[h]);
          if (u <= s && (!i || u < i.d)) {
            i = {
              line: l,
              d: u,
              at: ed([t, e], d[h - 1], d[h]),
            };
          }
        }
      }
    }
    return i;
  }
}
function sd(o, t, e, s = [], n = td) {
  const a = o.length;
  if (a < 2) {
    return [];
  }
  const i = Math.max(0, ...e.lines.map((m) => m.half));
  const r = t + i + n.apart;
  const c = o.map(([m, p]) => {
    const w = e.near(m, p, r);
    if (w && w.d <= t + e.lines[w.line].half + n.apart) {
      return w;
    } else {
      return null;
    }
  });
  const l = (m, p) => {
    let w = 0;
    for (let g = m + 1; g <= p; g++) {
      w += Math.hypot(o[g][0] - o[g - 1][0], o[g][1] - o[g - 1][1]);
    }
    return w;
  };
  const h = [];
  const d = (m) => {
    let p = m.at;
    let w = n.knot;
    for (const g of [...s, ...h]) {
      const y = Math.hypot(g[0] - m.at[0], g[1] - m.at[1]);
      if (y < w) {
        w = y;
        p = [g[0], g[1]];
      }
    }
    return p;
  };
  const u = [];
  let f = 0;
  while (f < a) {
    if (c[f]) {
      f++;
      continue;
    }
    let m = f;
    while (m + 1 < a && !c[m + 1]) {
      m++;
    }
    const p = f > 0 ? c[f - 1] : null;
    const w = m + 1 < a ? c[m + 1] : null;
    const g = p ? f - 1 : f;
    const y = w ? m + 1 : m;
    const M = l(g, y);
    let b = true;
    if (p && w) {
      if (M < n.stub) {
        b = false;
      } else if (p.line === w.line) {
        let A = 0;
        const v = e.lines[p.line];
        for (let k = f; k <= m; k++) {
          const z = v.points;
          let S = Infinity;
          for (let I = 1; I < z.length; I++) {
            S = Math.min(S, An(o[k][0], o[k][1], z[I - 1], z[I]));
          }
          A = Math.max(A, S);
        }
        if (A < (t + v.half + n.apart) * 3) {
          b = false;
        }
      }
    } else if (M < n.end) {
      b = false;
    }
    if (b) {
      u.push({
        from: g,
        to: y,
        start: p ? d(p) : null,
        end: w ? d(w) : null,
      });
      const A = u[u.length - 1];
      if (A.end) {
        h.push(A.end);
      }
    }
    f = m + 1;
  }
  return u;
}
function nd(o) {
  const t = o.map((a, i) => i);
  const e = (a) => {
    while (t[a] !== a) {
      t[a] = t[t[a]];
      a = t[a];
    }
    return a;
  };
  const s = new li(o);
  const n = Math.max(0, ...o.map((a) => a.half));
  o.forEach((a, i) => {
    const r = a.points;
    for (let c = 0; c < r.length; c += c === 0 || c >= r.length - 3 ? 1 : 2) {
      const l = s.near(r[c][0], r[c][1], a.half + n + 2, i);
      if (l && l.d <= a.half + o[l.line].half + 2) {
        t[e(l.line)] = e(i);
      }
    }
  });
  return o.map((a, i) => e(i));
}
const od = {
  reach: 30,
};
function wc(o, t) {
  const e = t[0];
  const s = t[t.length - 1];
  const n = Math.round;
  return `${o[0]}${n(e[0])},${n(e[1])}:${n(s[0])},${n(s[1])}`;
}
class ad {
  constructor(t) {
    x(this, "group", new ds());
    x(this, "roads", new Map());
    x(this, "version", 0);
    x(this, "patch");
    x(this, "next", 1);
    x(this, "material");
    x(this, "postMaterial");
    x(this, "postGeometry", new M0(0.35, 1, 0.35));
    x(this, "previewMesh", null);
    x(this, "joins", []);
    x(this, "onKeep", () => {});
    x(this, "avoid", null);
    x(this, "use", null);
    x(this, "groundAt", null);
    x(this, "onGrade", () => {});
    this.patch = t;
    this.material = this.makeMaterial();
    this.postMaterial = new us({
      roughness: 0.9,
    });
    this.postMaterial.colorNode = U(0.3, 0.21, 0.13).pow(U(2.2));
  }
  get junctions() {
    return this.joins
      .filter((t) => {
        const e = this.roads.get(t.road);
        return e && !e.going;
      })
      .map((t) => t.at);
  }
  nearest(t, e, s = ["road", "street"]) {
    let n = null;
    let a = Infinity;
    let i = null;
    for (const r of this.roads.values()) {
      if (!r.going && !!s.includes(r.kind)) {
        for (let c = 1; c < r.points.length; c++) {
          const l = r.points[c - 1];
          const h = r.points[c];
          const d = An(t, e, l, h);
          if (d < a) {
            a = d;
            i = r;
            const u = h[0] - l[0];
            const f = h[1] - l[1];
            const m = u * u + f * f;
            const p =
              m > 0
                ? Math.max(
                    0,
                    Math.min(1, ((t - l[0]) * u + (e - l[1]) * f) / m),
                  )
                : 0;
            n = [l[0] + u * p, l[1] + f * p];
          }
        }
      }
    }
    return {
      point: n,
      far: a,
      road: i,
    };
  }
  way(t, e = "road", s = {}) {
    if (t.length < 2) {
      return null;
    }
    const n = t.map((m) => [m[0], m[1]]);
    const a = [];
    const i = s.nearest ?? ((m, p) => this.nearest(m, p));
    if (s.join !== false) {
      for (const m of [0, n.length - 1]) {
        const { point: p, far: w } = i(n[m][0], n[m][1]);
        if (p && w < od.reach) {
          n[m] = p;
          if (e !== "track") {
            a.push([p[0], p[1]]);
          }
        }
      }
    }
    const r = this.patch;
    const c = n.map(([m, p]) => {
      const w = r.cellAt(m, p);
      return [w.i, w.j];
    });
    const { i0: l, j0: h, cells: d } = r.spec;
    const u = s.avoid === undefined ? this.avoid : s.avoid;
    const f = Zu(
      r.land,
      r.spec.face,
      c,
      (m, p) => {
        const [w, g] = r.toBoard(m, p);
        return r.height(w, g);
      },
      e === "track" ? 3 : 4,
      {
        straight: s.straight,
        avoid:
          u && e !== "track"
            ? (m, p) => {
                const [w, g] = r.toBoard(m, p);
                return u(w, g);
              }
            : undefined,
        bounds: [
          Math.ceil(l),
          Math.ceil(h),
          Math.floor(l + d) - 1,
          Math.floor(h + d) - 1,
        ],
      },
    );
    if (f) {
      return {
        points: f.cells.map(([m, p]) => r.toBoard(m, p)),
        heights: f.heights,
        bridge: f.bridge,
        joined: a,
      };
    } else {
      return null;
    }
  }
  lines() {
    const t = [];
    for (const e of this.roads.values()) {
      if (!e.going && e.kind !== "track") {
        t.push({
          points: e.points,
          half: ne[e.kind] / 2,
        });
      }
    }
    return t;
  }
  ways(t, e = "road", s = {}) {
    const n = this.way(t, e, s);
    if (!n) {
      return [];
    }
    if (s.straight) {
      return [n];
    }
    const a = new li(s.lines ?? this.lines());
    return sd(
      n.points,
      ne[e] / 2,
      a,
      e === "track" ? [] : (s.junctions ?? this.junctions),
    ).map((r) => {
      const c = n.points.slice(r.from, r.to + 1);
      const l = n.heights.slice(r.from, r.to + 1);
      const h = n.bridge.slice(r.from, r.to + 1);
      const d = [];
      const u = c.length - 1;
      if (r.start) {
        c[0] = r.start;
        if (!h[0]) {
          l[0] = this.patch.height(...r.start);
        }
        d.push(r.start);
      }
      if (r.end) {
        c[u] = r.end;
        if (!h[u]) {
          l[u] = this.patch.height(...r.end);
        }
        d.push(r.end);
      }
      for (const f of n.joined) {
        if (
          (r.from === 0 &&
          Math.hypot(f[0] - n.points[0][0], f[1] - n.points[0][1]) < 1
            ? true
            : r.to === n.points.length - 1 &&
              Math.hypot(
                f[0] - n.points[n.points.length - 1][0],
                f[1] - n.points[n.points.length - 1][1],
              ) < 1) &&
          !d.some((p) => Math.hypot(p[0] - f[0], p[1] - f[1]) < 1)
        ) {
          d.push(f);
        }
      }
      return {
        points: c,
        heights: l,
        bridge: h,
        joined: e === "track" ? [] : d,
      };
    });
  }
  addAll(t, e = "road", s = {}) {
    const n = [];
    this.ways(t, e, s).forEach((a, i) => {
      const r = s.name && (i === 0 ? s.name : `${s.name}.${i}`);
      const c = this.add(a.points, e, {
        laid: a,
        ...(r
          ? {
              name: r,
            }
          : {}),
      });
      if (c) {
        n.push(c);
      }
    });
    return n;
  }
  add(t, e = "road", s = {}) {
    const n = s.laid ?? this.way(t, e, s);
    if (!n) {
      return null;
    }
    const { points: a, heights: i, bridge: r } = n;
    const c = this.next++;
    this.grade(c, e, a, i, r);
    const l = this.ribbon(a, i, r, e);
    l.userData.laid = 0;
    this.group.add(l);
    const h = this.posts(a, i, r, e);
    if (h) {
      this.group.add(h);
    }
    const d = {
      id: c,
      kind: e,
      name: s.name ?? wc(e, a),
      points: a,
      heights: i,
      bridge: r,
      joined: n.joined,
      first: n.first ?? 0,
      mesh: l,
      posts: h,
      age: 0,
      going: false,
    };
    this.roads.set(c, d);
    this.version++;
    for (const u of n.joined) {
      this.joins.push({
        at: u,
        road: c,
      });
    }
    this.stamp(d, 1);
    return d;
  }
  grade(t, e, s, n = [], a = []) {
    const i = this.patch.grade.set(
      t,
      s && e !== "track"
        ? {
            points: s,
            heights: n,
            bridge: a,
            half: ne[e] / 2,
          }
        : null,
    );
    if (!i) {
      return;
    }
    this.onGrade(i);
    const r = this.patch.grade.step;
    for (const c of this.roads.values()) {
      if (c.id === t) {
        continue;
      }
      const l = ne[c.kind] / 2 + r;
      if (
        c.points.some(
          ([d, u]) =>
            d > i.x0 - l && d < i.x1 + l && u > i.z0 - l && u < i.z1 + l,
        )
      ) {
        this.relay(c);
      }
    }
  }
  relay(t) {
    const e = t.mesh;
    const s = this.ribbon(t.points, t.heights, t.bridge, t.kind);
    s.userData.laid = e.userData.laid;
    e.removeFromParent();
    e.geometry.dispose();
    t.mesh = s;
    this.group.add(s);
  }
  named(t) {
    for (const e of this.roads.values()) {
      if (!e.going && e.name === t) {
        return e;
      }
    }
    return null;
  }
  ribbon(t, e, s, n) {
    const a = ne[n] / 2;
    const i = t.length;
    const r = [];
    const c = [];
    const l = [];
    const h = [];
    const d = (T) => {
      const P = t[Math.max(0, T - 1)];
      const j = t[Math.min(i - 1, T + 1)];
      const H = j[0] - P[0];
      const L = j[1] - P[1];
      const C = Math.hypot(H, L) || 1;
      return [-L / C, H / C];
    };
    const u = 0.12;
    const f = this.patch;
    const m = this.groundAt ?? ((T, P) => f.height(T, P));
    const p = [];
    const w = [];
    let g = 0;
    for (let T = 0; T < i; T++) {
      const [P, j] = t[T];
      if (T > 0) {
        g += Math.hypot(P - t[T - 1][0], j - t[T - 1][1]);
      }
      w.push(g);
      const [H, L] = d(T);
      for (const C of [-1, 1]) {
        const q = P + H * C * a;
        const O = j + L * C * a;
        const D = s[T] ? e[T] : m(q, O) + u;
        p.push(q, D, O);
      }
    }
    const y = (T, P, j, H, L, C) => {
      r.push(T, P, j);
      c.push(H, L);
      l.push(C);
      return r.length / 3 - 1;
    };
    const M = f.grade.step;
    const b = new Map();
    const A = (T) => {
      const P = Math.round(T[0] * 256) * 2097152 + Math.round(T[1] * 256);
      let j = b.get(P);
      if (j === undefined) {
        j = y(T[0], m(T[0], T[1]) + u, T[1], T[2], T[3], 0);
        b.set(P, j);
      }
      return j;
    };
    const v = (T) => {
      for (const P of Vu(T, M)) {
        const j = P.map(A);
        for (let H = 1; H < j.length - 1; H++) {
          h.push(j[0], j[H], j[H + 1]);
        }
      }
    };
    const k = (T, P) => [
      p[(T * 2 + P) * 3],
      p[(T * 2 + P) * 3 + 2],
      P ? 1 : -1,
      w[T],
    ];
    for (let T = 0; T < i - 1; T++) {
      if (s[T] || s[T + 1]) {
        const j = [];
        for (const [H, L] of [
          [T, 0],
          [T, 1],
          [T + 1, 0],
          [T + 1, 1],
        ]) {
          const C = (H * 2 + L) * 3;
          j.push(y(p[C], p[C + 1], p[C + 2], L ? 1 : -1, w[H], s[H] ? 1 : 0));
        }
        h.push(j[0], j[2], j[1], j[1], j[2], j[3]);
        continue;
      }
      const P = [k(T, 0), k(T + 1, 0), k(T + 1, 1), k(T, 1)];
      if (Ku(P)) {
        v(P);
      } else {
        v([k(T, 0), k(T + 1, 0), k(T, 1)]);
        v([k(T, 1), k(T + 1, 0), k(T + 1, 1)]);
      }
    }
    for (const [T, P, j] of [
      [0.92, 1.1, [2, 3, 2, 3]],
      [-0.7, 0, [2, 2, 2, 2]],
    ]) {
      for (let H = 0; H < i - 1; H++) {
        if (!!s[H] && !!s[H + 1]) {
          for (const L of [0, 1]) {
            const C = (H * 2 + L) * 3;
            const q = ((H + 1) * 2 + L) * 3;
            const O = L ? 1 : -1;
            const D = [
              y(p[C], p[C + 1] + T, p[C + 2], O, w[H], j[0]),
              y(p[C], p[C + 1] + P, p[C + 2], O, w[H], j[1]),
              y(p[q], p[q + 1] + T, p[q + 2], O, w[H + 1], j[2]),
              y(p[q], p[q + 1] + P, p[q + 2], O, w[H + 1], j[3]),
            ];
            h.push(D[0], D[2], D[1], D[1], D[2], D[3]);
          }
        }
      }
    }
    const z = new Ms();
    z.setAttribute("position", new ht(new Float32Array(r), 3));
    z.setAttribute("road", new ht(new Float32Array(c), 2));
    z.setAttribute("deck", new ht(new Float32Array(l), 1));
    const S = new Float32Array(r.length / 3).fill(
      n === "street" ? 1 : n === "track" ? 2 : 0,
    );
    z.setAttribute("kind", new ht(S, 1));
    z.setIndex(h);
    z.computeVertexNormals();
    z.computeBoundingSphere();
    const I = new Ke(z, this.material);
    I.receiveShadow = true;
    I.castShadow = true;
    I.renderOrder = 2;
    I.userData.length = g;
    return I;
  }
  posts(t, e, s, n) {
    const a = [];
    const i = ne[n] / 2 - 0.3;
    const r = new Ko();
    for (let l = 0; l < t.length; l++) {
      if (!s[l]) {
        continue;
      }
      const h = t[Math.max(0, l - 1)];
      const d = t[Math.min(t.length - 1, l + 1)];
      const u = d[0] - h[0];
      const f = d[1] - h[1];
      const m = Math.hypot(u, f) || 1;
      const p = ne[n] / 2 - 0.1;
      for (const w of [-1, 1]) {
        for (const g of [0, 0.5]) {
          const y = t[l][0] + u * g * 0.5 - (f / m) * p * w;
          const M = t[l][1] + f * g * 0.5 + (u / m) * p * w;
          a.push(
            new vs().compose(
              new _(y, e[l] + 0.55, M),
              r,
              new _(0.45, 1.1, 0.45),
            ),
          );
        }
      }
    }
    for (let l = 0; l < t.length; l += 2) {
      if (!s[l]) {
        continue;
      }
      const h = t[Math.max(0, l - 1)];
      const d = t[Math.min(t.length - 1, l + 1)];
      const u = d[0] - h[0];
      const f = d[1] - h[1];
      const m = Math.hypot(u, f) || 1;
      for (const p of [-1, 1]) {
        const w = t[l][0] - (f / m) * i * p;
        const g = t[l][1] + (u / m) * i * p;
        const y = Math.min(this.patch.bed(w, g), e[l] - 1);
        const M = e[l] - y + 0.6;
        a.push(
          new vs().compose(new _(w, y + M / 2 - 0.6, g), r, new _(1, M, 1)),
        );
      }
    }
    if (!a.length) {
      return null;
    }
    const c = new Vo(this.postGeometry, this.postMaterial, a.length);
    a.forEach((l, h) => c.setMatrixAt(h, l));
    c.castShadow = true;
    c.receiveShadow = true;
    return c;
  }
  makeMaterial() {
    const t = new us({
      roughness: 0.95,
      side: xs,
      transparent: true,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -6,
    });
    const e = rd("laid");
    const s = vt("road", "vec2");
    const n = vt("deck", "float");
    const a = vt("kind", "float");
    const i = s.x;
    const r = s.y;
    const c = Fn(U(r.mul(0.35), i.mul(2), 3.1))
      .mul(0.5)
      .add(0.5);
    const l = Fn(U(r.mul(1.7), i.mul(6), 7.7))
      .mul(0.5)
      .add(0.5);
    const h = N(U(0.55, 0.32, 0.18), U(0.66, 0.44, 0.27), c).pow(U(2.2));
    const d = N(U(0.54, 0.41, 0.3), U(0.62, 0.5, 0.38), c).pow(U(2.2));
    const u = R(0.5, 0.6, a).mul(R(1.5, 1.4, a));
    const f = R(0.18, 0.02, is(is(i).sub(0.5))).mul(F(1).sub(u));
    const m = R(0.22, 0.05, is(i))
      .mul(R(0.35, 0.7, l))
      .mul(F(1).sub(u));
    const w = R(0.75, 1, is(i)).add(m).clamp(0, 1);
    const g = N(N(h, d, u), h.mul(0.62), f.mul(0.8));
    const y = N(g, U(0.26, 0.36, 0.13).pow(U(2.2)), w.mul(0.75));
    const M = Bt(r.div(0.4));
    const A = N(U(0.4, 0.28, 0.17), U(0.52, 0.38, 0.24), l)
      .pow(U(2.2))
      .mul(N(0.55, 1, R(0, 0.12, M).mul(R(1, 0.88, M))));
    t.colorNode = et(n.greaterThan(0.5), A, y);
    const v = et(n.greaterThan(1.5), F(1), R(1, 0.82, is(i)));
    const k = Os(r).mul(2).add(1);
    const z = R(e.add(k), e.sub(k), r);
    t.opacityNode = v.mul(z);
    t.alphaTest = 0.02;
    return t;
  }
  stamp(t, e) {
    const s = this.patch;
    const n = s.land;
    const a = dt / n.size;
    const i = ne[t.kind] / 2 + rr[t.kind];
    const r = 3;
    let c = Infinity;
    let l = Infinity;
    let h = -Infinity;
    let d = -Infinity;
    for (const [k, z] of t.points) {
      c = Math.min(c, k);
      h = Math.max(h, k);
      l = Math.min(l, z);
      d = Math.max(d, z);
    }
    const u = i + r + s.cellM;
    const f = (k, z) => {
      const S = s.cellAt(k, z);
      return [(S.i + 0.5) * a, (S.j + 0.5) * a];
    };
    const [m, p] = f(c - u, l - u);
    const [w, g] = f(h + u, d + u);
    const y = t.points;
    const M = i + r;
    const b = Math.max(M, 8);
    const A = new Map();
    const v = (k, z) => (k + 2048) * 8192 + (z + 2048);
    for (let k = 1; k < y.length; k++) {
      const [z, S] = y[k - 1];
      const [I, T] = y[k];
      const P = Math.floor(Math.min(z, I) / b);
      const j = Math.floor(Math.max(z, I) / b);
      const H = Math.floor(Math.min(S, T) / b);
      const L = Math.floor(Math.max(S, T) / b);
      for (let C = H; C <= L; C++) {
        for (let q = P; q <= j; q++) {
          const O = A.get(v(q, C));
          if (O) {
            O.push(k);
          } else {
            A.set(v(q, C), [k]);
          }
        }
      }
    }
    n.setStamp(
      -t.id,
      e <= 0
        ? null
        : {
            face: s.spec.face,
            x0: Math.max(0, Math.floor(m)),
            y0: Math.max(0, Math.floor(p)),
            x1: Math.min(dt - 1, Math.ceil(w)),
            y1: Math.min(dt - 1, Math.ceil(g)),
            value: (k, z) => {
              const [S, I] = s.toBoard(
                (k + 0.5) / a - 0.5,
                (z + 0.5) / a - 0.5,
              );
              let T = Infinity;
              const P = Math.floor(S / b);
              const j = Math.floor(I / b);
              for (let L = j - 1; L <= j + 1; L++) {
                for (let C = P - 1; C <= P + 1; C++) {
                  for (const q of A.get(v(C, L)) ?? []) {
                    T = Math.min(T, An(S, I, y[q - 1], y[q]));
                  }
                }
              }
              return 1 - (1 - id(i, i + r, T)) * e;
            },
          },
    );
    this.onKeep();
    this.stampUse(t, e);
  }
  stampUse(t, e) {
    const s = this.use;
    if (!s) {
      return;
    }
    const n = `road:${t.id}`;
    const a =
      e > 0 ? (s.shape(n) ?? s.road(t.points, ne[t.kind], rr[t.kind])) : null;
    s.set(n, a, e);
  }
  preview(t, e = "road") {
    if (this.previewMesh) {
      this.previewMesh.removeFromParent();
      this.previewMesh.geometry.dispose();
      this.previewMesh = null;
    }
    if (!t || t.length < 2) {
      return;
    }
    const s = t.map(([a, i]) => this.patch.height(a, i) + 0.3);
    const n = this.ribbon(
      t,
      s,
      t.map(() => false),
      e === "road" ? "track" : e,
    );
    n.userData.laid = 1000000000;
    n.castShadow = false;
    this.previewMesh = n;
    this.group.add(n);
  }
  redraw() {
    var t;
    var e;
    var s;
    for (const n of this.roads.values()) {
      if (n.going) {
        continue;
      }
      this.grade(n.id, n.kind, n.points, n.heights, n.bridge);
      const a = n.mesh.userData.laid;
      n.mesh.removeFromParent();
      n.mesh.geometry.dispose();
      if ((t = n.posts) != null) {
        t.removeFromParent();
      }
      if ((e = n.posts) != null) {
        e.dispose();
      }
      n.mesh = this.ribbon(n.points, n.heights, n.bridge, n.kind);
      n.mesh.userData.laid = a;
      this.group.add(n.mesh);
      n.posts = this.posts(n.points, n.heights, n.bridge, n.kind);
      if (n.posts) {
        this.group.add(n.posts);
      }
      if ((s = this.use) != null) {
        s.set(`road:${n.id}`, null);
      }
      this.stamp(n, 1);
    }
  }
  trim(t, e) {
    var i;
    var r;
    var c;
    const s = this.roads.get(t);
    if (!s || s.going) {
      return false;
    }
    const n = _u(s.points, s.heights, s.bridge, e.from, e.to);
    if (n.points.length < 2) {
      return false;
    }
    this.stamp(s, 0);
    if ((i = this.use) != null) {
      i.set(`road:${s.id}`, null);
    }
    s.points = n.points;
    s.heights = n.heights;
    s.bridge = n.bridge;
    s.first += e.slots;
    this.grade(s.id, s.kind, s.points, s.heights, s.bridge);
    const a = (l) =>
      n.points.some(([h, d]) => Math.hypot(h - l[0], d - l[1]) < 12);
    s.joined = s.joined.filter(a);
    this.joins = this.joins.filter((l) => l.road !== t || a(l.at));
    s.mesh.removeFromParent();
    s.mesh.geometry.dispose();
    if ((r = s.posts) != null) {
      r.removeFromParent();
    }
    if ((c = s.posts) != null) {
      c.dispose();
    }
    s.mesh = this.ribbon(s.points, s.heights, s.bridge, s.kind);
    s.mesh.userData.laid = s.mesh.userData.length + 10;
    s.age = Math.max(s.age, 10000);
    this.group.add(s.mesh);
    s.posts = this.posts(s.points, s.heights, s.bridge, s.kind);
    if (s.posts) {
      this.group.add(s.posts);
    }
    this.stamp(s, 1);
    this.version++;
    return true;
  }
  remove(t) {
    const e = this.roads.get(t);
    if (!!e && !e.going) {
      e.going = true;
      e.age = 0;
      this.version++;
      this.stamp(e, 0);
      this.grade(e.id, e.kind, null);
      this.relay(e);
    }
  }
  covers(t, e, s = 0) {
    for (const n of this.roads.values()) {
      if (n.going) {
        continue;
      }
      const a = ne[n.kind] / 2 + s;
      let i = n.mesh.userData.box;
      if (!i) {
        i = [Infinity, Infinity, -Infinity, -Infinity];
        for (const [c, l] of n.points) {
          i[0] = Math.min(i[0], c);
          i[1] = Math.min(i[1], l);
          i[2] = Math.max(i[2], c);
          i[3] = Math.max(i[3], l);
        }
        n.mesh.userData.box = i;
      }
      if (t < i[0] - a || e < i[1] - a || t > i[2] + a || e > i[3] + a) {
        continue;
      }
      const r = n.points;
      for (let c = 1; c < r.length; c++) {
        if (An(t, e, r[c - 1], r[c]) < a) {
          return true;
        }
      }
    }
    return false;
  }
  near(t, e, s) {
    return [...this.roads.values()].filter(
      (n) =>
        !n.going && n.points.some(([a, i]) => Math.hypot(a - t, i - e) < s),
    );
  }
  update(t) {
    var e;
    var s;
    for (const n of [...this.roads.values()]) {
      n.age += t;
      const a = n.mesh.userData.length;
      if (n.going) {
        n.mesh.userData.laid = a * Math.max(0, 1 - n.age / 0.8);
        if (n.age > 0.8) {
          n.mesh.removeFromParent();
          n.mesh.geometry.dispose();
          if ((e = n.posts) != null) {
            e.removeFromParent();
          }
          if ((s = n.posts) != null) {
            s.dispose();
          }
          this.roads.delete(n.id);
        }
      } else {
        n.mesh.userData.laid = Math.min(a + 10, n.age * 140);
      }
    }
  }
  traceable() {
    const t = [];
    const e = [];
    for (const s of this.roads.values()) {
      if (!s.going) {
        t.push(s.mesh);
        if (s.posts) {
          e.push(s.posts);
        }
      }
    }
    return {
      ribbons: t,
      posts: e,
      plank: this.postMaterial,
    };
  }
  dispose() {
    var t;
    for (const e of this.roads.values()) {
      e.mesh.geometry.dispose();
      if ((t = e.posts) != null) {
        t.dispose();
      }
    }
    this.material.dispose();
    this.postMaterial.dispose();
    this.postGeometry.dispose();
  }
}
function id(o, t, e) {
  const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
  return s * s * (3 - s * 2);
}
function rd(o) {
  return E(0, "float").onObjectUpdate(
    ({ object: t }) => t.userData[o] ?? 1000000000,
  );
}
function yc(o, t) {
  const e = o.positions.length / 3;
  const s = [];
  for (let a = 0; a < e; a++) {
    if (!t(o.parts[a * 2])) {
      s.push(a);
    }
  }
  if (s.length === e) {
    return o;
  }
  const n = (a, i) => {
    const r = new Float32Array(s.length * i);
    s.forEach((c, l) => {
      for (let h = 0; h < i; h++) {
        r[l * i + h] = a[c * i + h];
      }
    });
    return r;
  };
  return {
    positions: n(o.positions, 3),
    normals: n(o.normals, 3),
    colours: n(o.colours, 3),
    glow: n(o.glow, 1),
    surface: n(o.surface, 4),
    finish: n(o.finish, 2),
    parts: n(o.parts, 2),
  };
}
const K = {
  plain: 0,
  thatch: 1,
  palm: 2,
  tin: 3,
  cloth: 4,
  shingle: 5,
  plank: 6,
  bamboo: 7,
  wattle: 8,
  clay: 9,
  wood: 10,
  opening: 11,
  light: 12,
  stone: 13,
  logs: 14,
  fabric: 15,
  heap: 16,
  leaves: 17,
};
const cd = {
  thatch: K.thatch,
  palm: K.palm,
  tin: K.tin,
  cloth: K.cloth,
  plank: K.shingle,
};
const Mc = {
  plank: K.plank,
  bamboo: K.bamboo,
  wattle: K.wattle,
  clay: K.clay,
  open: K.wood,
  rail: K.wood,
};
const at = (o, t, e) => [o ** 2.2, t ** 2.2, e ** 2.2];
const ld = {
  thatch: [at(0.45, 0.36, 0.23), at(0.52, 0.43, 0.28), at(0.38, 0.31, 0.21)],
  palm: [at(0.47, 0.42, 0.27), at(0.4, 0.37, 0.24), at(0.53, 0.47, 0.3)],
  tin: [
    at(0.54, 0.54, 0.52),
    at(0.5, 0.33, 0.24),
    at(0.56, 0.42, 0.33),
    at(0.42, 0.47, 0.5),
  ],
  cloth: [at(0.28, 0.42, 0.55), at(0.66, 0.62, 0.52), at(0.35, 0.45, 0.33)],
  plank: [at(0.36, 0.29, 0.22), at(0.42, 0.34, 0.25)],
};
const bc = {
  plank: [at(0.43, 0.33, 0.24), at(0.5, 0.4, 0.3)],
  bamboo: [at(0.58, 0.51, 0.34), at(0.52, 0.47, 0.32)],
  wattle: [at(0.53, 0.43, 0.32), at(0.58, 0.47, 0.35)],
  clay: [at(0.64, 0.5, 0.38), at(0.8, 0.78, 0.72), at(0.7, 0.62, 0.5)],
  open: [at(0.36, 0.29, 0.22)],
  rail: [at(0.36, 0.29, 0.22)],
};
const hd = {
  thatch: 0.3,
  palm: 0.18,
  tin: 0,
  cloth: 0,
  plank: 0.05,
};
const me = at(0.33, 0.26, 0.19);
const to = at(0.09, 0.07, 0.06);
const xc = at(0.46, 0.4, 0.28);
const ud = at(0.5, 0.48, 0.42);
const De = 0.18;
class dd {
  constructor() {
    x(this, "positions", []);
    x(this, "normals", []);
    x(this, "colours", []);
    x(this, "glow", []);
    x(this, "surface", []);
    x(this, "finishes", []);
    x(this, "glowing", 0);
    x(this, "finish", K.plain);
    x(this, "overhang", 0);
    x(this, "foot", 0);
    x(this, "top", 0);
    x(this, "centre", [0, 0, 0]);
  }
  making(t, e, s, n = 0) {
    this.finish = t;
    this.foot = e;
    this.top = s;
    this.overhang = n;
  }
  triangle(t, e, s, n) {
    const a = e[0] - t[0];
    const i = e[1] - t[1];
    const r = e[2] - t[2];
    const c = s[0] - t[0];
    const l = s[1] - t[1];
    const h = s[2] - t[2];
    let d = i * h - r * l;
    let u = r * c - a * h;
    let f = a * l - i * c;
    const m = Math.hypot(d, u, f);
    if (m < 1e-9) {
      return;
    }
    d /= m;
    u /= m;
    f /= m;
    const [p, w, g] = this.centre;
    const y = (t[0] + e[0] + s[0]) / 3 - p;
    const M = (t[1] + e[1] + s[1]) / 3 - w;
    const b = (t[2] + e[2] + s[2]) / 3 - g;
    const A = [t, e, s];
    if (d * y + u * M + f * b < 0) {
      d = -d;
      u = -u;
      f = -f;
      A.reverse();
    }
    const v = Math.hypot(d, u);
    const k = v < 0.3;
    const z = k ? 1 : -u / v;
    const S = k ? 0 : d / v;
    const I = k ? 1 : 1 / v;
    for (const T of A) {
      this.positions.push(T[0], T[1], T[2]);
      this.normals.push(d, u, f);
      this.colours.push(n[0], n[1], n[2]);
      this.glow.push(this.glowing);
      this.surface.push(
        T[0] * z + T[1] * S,
        k ? T[1] : T[2] * I,
        (T[2] - this.foot) * I,
        (this.top - T[2]) * I,
      );
      this.finishes.push(this.finish, this.overhang);
    }
  }
  quad(t, e, s, n, a) {
    this.triangle(t, e, s, a);
    this.triangle(t, s, n, a);
  }
  box(t, e, s, n, a, i, r) {
    const c = this.corners(t, e, s, n);
    for (let l = 0; l < 4; l++) {
      const h = c[l];
      const d = c[(l + 1) % 4];
      this.quad([...h, a], [...d, a], [...d, i], [...h, i], r);
    }
    this.quad([...c[0], i], [...c[1], i], [...c[2], i], [...c[3], i], r);
  }
  corners(t, e, s, n) {
    const a = Math.cos(e);
    const i = Math.sin(e);
    const r = (c, l) => [t[0] + l * a - c * i, t[1] + l * i + c * a];
    return [
      r(-s / 2, -n / 2),
      r(-s / 2, n / 2),
      r(s / 2, n / 2),
      r(s / 2, -n / 2),
    ];
  }
  cylinder(t, e, s, n, a, i, r, c = 12) {
    const l = this.ring(t, e, s, n, c);
    for (let h = 0; h < c; h++) {
      const d = l[h];
      const u = l[(h + 1) % c];
      this.quad([...d, a], [...u, a], [...u, i], [...d, i], r);
    }
  }
  beam(t, e, s, n, a = 6, i = s >= 0.1) {
    const r = e[0] - t[0];
    const c = e[1] - t[1];
    const l = e[2] - t[2];
    const h = Math.hypot(r, c, l);
    if (h < 0.000001) {
      return;
    }
    const d = [r / h, c / h, l / h];
    const u = Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    let f = [
      d[1] * u[2] - d[2] * u[1],
      d[2] * u[0] - d[0] * u[2],
      d[0] * u[1] - d[1] * u[0],
    ];
    const m = Math.hypot(f[0], f[1], f[2]);
    f = f.map((y) => y / m);
    const p = [
      d[1] * f[2] - d[2] * f[1],
      d[2] * f[0] - d[0] * f[2],
      d[0] * f[1] - d[1] * f[0],
    ];
    const w = this.centre;
    this.centre = [(t[0] + e[0]) / 2, (t[1] + e[1]) / 2, (t[2] + e[2]) / 2];
    const g = (y, M) => {
      const b = (M / a) * Math.PI * 2;
      const A = Math.cos(b) * s;
      const v = Math.sin(b) * s;
      return [
        y[0] + f[0] * A + p[0] * v,
        y[1] + f[1] * A + p[1] * v,
        y[2] + f[2] * A + p[2] * v,
      ];
    };
    for (let y = 0; y < a; y++) {
      const M = g(t, y);
      const b = g(t, y + 1);
      const A = g(e, y);
      const v = g(e, y + 1);
      this.quad(M, b, v, A, n);
      if (i) {
        this.triangle(t, b, M, n);
        this.triangle(e, A, v, n);
      }
    }
    this.centre = w;
  }
  ring(t, e, s, n, a) {
    const i = Math.cos(e);
    const r = Math.sin(e);
    const c = [];
    for (let l = 0; l < a; l++) {
      const h = (l / a) * Math.PI * 2;
      const d = Math.cos(h) * s;
      const u = Math.sin(h) * n;
      c.push([t[0] + u * i - d * r, t[1] + u * r + d * i]);
    }
    return c;
  }
}
function hr(o, t, e, s, n, a, i) {
  const { form: r, rise: c, overhang: l } = t.roof;
  const h = l;
  if (r === "none") {
    return;
  }
  const d = cd[t.roof.cover];
  const u = hd[t.roof.cover];
  const f = (T, P, j) => {
    if (!(u <= 0)) {
      o.making(d, P - u, j);
      for (const [H, L] of T) {
        o.quad([...H, P - u], [...L, P - u], [...L, P], [...H, P], i);
      }
    }
  };
  if (t.plan !== "rect" || r === "cone") {
    o.making(d, a - h * 0.3, a + c);
    const T = 14;
    const P = o.ring(e, t.angle, s / 2 + h, n / 2 + h, T);
    const j = [e[0], e[1], a + c];
    for (let H = 0; H < T; H++) {
      const L = P[H];
      const C = P[(H + 1) % T];
      o.triangle([...L, a - h * 0.3], [...C, a - h * 0.3], j, i);
    }
    f(
      P.map((H, L) => [H, P[(L + 1) % T]]),
      a - h * 0.3,
      a + c,
    );
    return;
  }
  const [m, p, w, g] = o.corners(e, t.angle, s + h * 2, n + h * 2);
  const y = a - h * 0.35;
  if (r === "flat") {
    o.making(d, a, a + 0.25);
    o.box(e, t.angle, s + h * 2, n + h * 2, a, a + 0.25, i);
    return;
  }
  o.making(d, y, a + c);
  if (r === "shed") {
    const T = a + c;
    o.quad([...m, T], [...p, y], [...w, y], [...g, T], i);
    o.triangle([...m, y], [...p, y], [...m, T], i);
    o.triangle([...g, T], [...w, y], [...g, y], i);
    f([[p, w]], y, T);
    return;
  }
  const M = (T, P) => [(T[0] + P[0]) / 2, (T[1] + P[1]) / 2];
  const b = M(m, p);
  const A = M(g, w);
  const v = a + c;
  if (r === "gable") {
    o.quad([...p, y], [...w, y], [...A, v], [...b, v], i);
    o.quad([...g, y], [...m, y], [...b, v], [...A, v], i);
    f(
      [
        [p, w],
        [g, m],
      ],
      y,
      v,
    );
    const T = bc[t.walls][0];
    o.making(Mc[t.walls], y, v);
    o.triangle([...m, y], [...p, y], [...b, v], T);
    o.triangle([...w, y], [...g, y], [...A, v], T);
    return;
  }
  const k = Math.min(0.5, (n + h * 2) / (s + h * 2) / 2);
  const z = (T, P, j) => [T[0] + (P[0] - T[0]) * j, T[1] + (P[1] - T[1]) * j];
  const S = z(b, A, k);
  const I = z(b, A, 1 - k);
  o.quad([...p, y], [...w, y], [...I, v], [...S, v], i);
  o.quad([...g, y], [...m, y], [...S, v], [...I, v], i);
  o.triangle([...m, y], [...p, y], [...S, v], i);
  o.triangle([...w, y], [...g, y], [...I, v], i);
  f(
    [
      [m, p],
      [p, w],
      [w, g],
      [g, m],
    ],
    y,
    v,
  );
}
function fd(o, t, e, s) {
  const n = (v) => v[Math.floor(s.next() * v.length)];
  const a = n(ld[t.roof.cover]);
  const i = n(bc[t.walls]);
  const r = t.floor;
  const c = r + t.wall;
  const l = t.plan !== "rect";
  const h = t.veranda.depth;
  const d = t.veranda.wrap;
  const u = t.width;
  const f = t.depth;
  const m = d ? u + h * 2 : u;
  const p = f + (d ? h * 2 : h);
  const w = d ? 0 : h / 2;
  const g = [Math.cos(t.angle), Math.sin(t.angle)];
  const y = [t.at[0] + g[0] * w, t.at[1] + g[1] * w];
  o.centre = [t.at[0], t.at[1], Math.min(r, e) + 0.3];
  const M = t.base.kind !== "ground" && r - e > 0.4;
  const b = t.roof.form === "none" ? 0 : t.roof.overhang;
  o.making(K.wood, e, r);
  if (M) {
    const v = l
      ? o.ring(t.at, t.angle, u / 2, f / 2, 6)
      : o.corners(y, t.angle, m - De, p - De);
    for (const k of v) {
      o.box(k, t.angle, De, De, e - 0.3, r, me);
    }
    o.box(y, t.angle, m, p, r - 0.25, r, me);
  } else if (h > 0 && !l) {
    o.box(y, t.angle, m, p, e - 0.2, r + 0.1, me);
  }
  const A = M ? r : e;
  o.making(Mc[t.walls], A, c, b + (d ? h : 0));
  if (t.walls === "open" || t.walls === "rail") {
    const v = l
      ? o.ring(t.at, t.angle, u / 2, f / 2, 6)
      : o.corners(t.at, t.angle, u - De, f - De);
    for (const k of v) {
      o.box(k, t.angle, De, De, r, c, me);
    }
    if (t.walls === "rail" && !l) {
      o.box(t.at, t.angle, u, f, r, r + 1, me);
    }
  } else if (l) {
    o.cylinder(t.at, t.angle, u / 2, f / 2, r, c, i);
    o.making(K.opening, r, c, b);
    o.glowing = t.role === "home" ? 0.6 : 0;
    const v = [
      t.at[0] + g[0] * (f / 2 + 0.03),
      t.at[1] + g[1] * (f / 2 + 0.03),
    ];
    o.box(v, t.angle, 0.9, 0.06, r, r + Math.min(1.9, t.wall * 0.85), to);
    o.glowing = 0;
  } else {
    o.box(t.at, t.angle, u, f, Math.min(r, e), c, i);
    const v = (j, H) => {
      const L = (H ? -1 : 1) * (f / 2 + 0.02);
      return [t.at[0] + g[0] * L - g[1] * j, t.at[1] + g[1] * L + g[0] * j];
    };
    const k = Math.min(1, u * 0.3);
    const z = t.door * (u - k);
    const S = r + Math.min(2, t.wall * 0.85);
    const I = t.role === "home";
    o.making(K.opening, r, c, b);
    o.glowing = I ? 0.35 : 0;
    o.box(v(z, false), t.angle, k, 0.04, r, S, to);
    const T = r + t.wall * 0.42;
    const P = Math.min(T + 0.6, r + t.wall * 0.85);
    if (t.wall > 1.8 && P > T + 0.2) {
      const j = [];
      if (u > 3.2) {
        for (const H of [-u / 2 + 0.9, u / 2 - 0.9]) {
          if (Math.abs(H - z) > k) {
            j.push([H, false]);
          }
        }
      }
      if (u > 2.4) {
        j.push([(s.next() - 0.5) * (u - 2), true]);
      }
      for (const [H, L] of j) {
        o.glowing = I && s.next() < 0.65 ? 1 : 0;
        o.box(v(H, L), t.angle, 0.6, 0.04, T, P, to);
      }
    }
    if (t.lantern) {
      o.making(K.light, r, c, b);
      o.glowing = 2;
      const j = z + (k / 2 + 0.3) * (z > 0 ? -1 : 1);
      o.box(v(j, false), t.angle, 0.2, 0.2, S - 0.1, S + 0.15, xc);
    }
    o.glowing = 0;
  }
  o.making(K.wood, r, c, b);
  if (h > 0 && !l) {
    const v = o.corners(y, t.angle, m - De, p - De);
    for (const k of [v[1], v[2]]) {
      o.box(k, t.angle, De, De, r, c, me);
    }
  }
  if (l) {
    hr(o, t, t.at, u, f, c, a);
  } else {
    hr(o, t, y, m, p, c, a);
  }
}
function md(o, t, e) {
  for (const s of t.props) {
    if (s.kind !== "lantern" && s.kind !== "lightString") {
      continue;
    }
    const n = e(s.at[0], s.at[1]);
    o.centre = [s.at[0], s.at[1], n];
    if (s.kind === "lantern") {
      const d = n + Math.max(1.2, s.size[2]);
      o.glowing = 0;
      o.making(K.wood, n, d);
      o.box(s.at, 0, 0.1, 0.1, n - 0.2, d - 0.2, me);
      o.making(K.light, n, d);
      o.glowing = 2;
      o.box(s.at, 0, 0.26, 0.26, d - 0.25, d + 0.05, xc);
      continue;
    }
    const a = s.size[0];
    const i = s.size[2];
    const r = Math.cos(s.angle);
    const c = Math.sin(s.angle);
    const l = (d) => [s.at[0] + r * a * (d - 0.5), s.at[1] + c * a * (d - 0.5)];
    o.glowing = 0;
    o.making(K.wood, n, n + i);
    for (const d of [0, 1]) {
      const [u, f] = l(d);
      o.centre = [u, f, e(u, f)];
      o.box([u, f], s.angle, 0.12, 0.12, e(u, f) - 0.2, n + i, me);
    }
    o.glowing = 1.6;
    o.making(K.light, n, n + i);
    const h = Math.max(4, Math.round(a / 0.9));
    for (let d = 1; d < h; d++) {
      const u = d / h;
      const [f, m] = l(u);
      const p = Math.sin(Math.PI * u) * Math.min(0.8, a * 0.06);
      o.centre = [f, m, n];
      o.box([f, m], s.angle, 0.14, 0.14, n + i - p - 0.14, n + i - p, ud);
    }
  }
  o.glowing = 0;
}
const ba = at(0.27, 0.21, 0.16);
const gn = at(0.55, 0.43, 0.3);
const pd = at(0.5, 0.45, 0.37);
const gd = at(0.42, 0.3, 0.2);
const wd = at(0.22, 0.16, 0.11);
const yd = at(0.5, 0.48, 0.44);
const Md = at(0.62, 0.36, 0.22);
const ur = at(0.16, 0.14, 0.13);
const dr = at(0.6, 0.6, 0.58);
const bd = at(0.3, 0.24, 0.15);
const kc = at(0.16, 0.27, 0.1);
const Ho = at(0.62, 0.52, 0.3);
const xd = at(0.55, 0.55, 0.5);
const xa = [
  at(0.85, 0.83, 0.78),
  at(0.7, 0.24, 0.18),
  at(0.25, 0.4, 0.62),
  at(0.83, 0.66, 0.24),
  at(0.32, 0.52, 0.36),
  at(0.6, 0.35, 0.55),
];
function kd(o, t, e, s, n) {
  for (const a of t.props) {
    const [i, r, c] = a.size;
    const l = Math.cos(a.angle);
    const h = Math.sin(a.angle);
    const d = (g, y) => [a.at[0] + l * g - h * y, a.at[1] + h * g + l * y];
    const u = e(a.at[0], a.at[1]);
    const f = a.afloat ? Math.max(u, s) : u;
    const m = (g, y, M) => [...d(g, y), M];
    const p = (g, y, M, b = 0.05) => {
      const [A, v] = d(g, y);
      o.making(K.wood, e(A, v), M);
      o.beam([A, v, e(A, v) - 0.2], [A, v, M], b, me, 5);
    };
    o.centre = [a.at[0], a.at[1], f + 0.05];
    o.glowing = 0;
    const w = (g) => g[Math.floor(n.next() * g.length)];
    switch (a.kind) {
      case "canoe": {
        const g = f + 0.05;
        const y = Math.max(0.35, c);
        const M = [0, 0.12, 0.35, 0.65, 0.88, 1];
        const b = (A) => (r / 2) * Math.sin(Math.PI * A) ** 0.6;
        o.making(K.wood, g - 0.1, g + y);
        o.centre = [a.at[0], a.at[1], g + y * 0.6];
        for (let A = 0; A < M.length - 1; A++) {
          const v = M[A];
          const k = M[A + 1];
          const z = (v - 0.5) * i;
          const S = (k - 0.5) * i;
          for (const I of [-1, 1]) {
            o.quad(
              m(z, I * b(v), g + y),
              m(S, I * b(k), g + y),
              m(S, 0, g - 0.1),
              m(z, 0, g - 0.1),
              gd,
            );
          }
          o.quad(
            m(z, -b(v) * 0.8, g + y * 0.5),
            m(S, -b(k) * 0.8, g + y * 0.5),
            m(S, b(k) * 0.8, g + y * 0.5),
            m(z, b(v) * 0.8, g + y * 0.5),
            wd,
          );
        }
        break;
      }
      case "jetty": {
        const g = Math.max(u, s) + 0.45;
        o.making(K.wood, g - 0.1, g);
        o.box(a.at, a.angle, r, i, g - 0.1, g, pd);
        for (let y = -i / 2 + 0.3; y <= i / 2; y += 2) {
          for (const M of [-r / 2 + 0.1, r / 2 - 0.1]) {
            p(y, M, g);
          }
        }
        break;
      }
      case "woodpile": {
        o.making(K.logs, u, u + c);
        o.box(a.at, a.angle, r, i, u, u + c, gn);
        break;
      }
      case "washingLine": {
        const g = Math.max(1.7, c);
        p(-i / 2, 0, u + g);
        p(i / 2, 0, u + g);
        o.making(K.wood, u, u + g);
        o.beam(
          m(-i / 2, 0, u + g - 0.1),
          m(i / 2, 0, u + g - 0.1),
          0.015,
          me,
          3,
        );
        o.making(K.fabric, u, u + g);
        o.centre = [...d(0, -1), u + g];
        for (let y = -i / 2 + 0.5; y < i / 2 - 0.6; y += 0.4 + n.next() * 0.5) {
          const M = 0.4 + n.next() * 0.5;
          const b = 0.4 + n.next() * 0.5;
          const A = u + g - 0.1;
          o.quad(
            m(y, 0, A),
            m(y + M, 0, A),
            m(y + M, 0.02, A - b),
            m(y, 0.02, A - b),
            w(xa),
          );
          y += M;
        }
        break;
      }
      case "hearth": {
        o.making(K.stone, u, u + 0.25);
        for (let g = 0; g < 7; g++) {
          const y = (g / 7) * Math.PI * 2;
          const M = [
            a.at[0] + Math.cos(y) * 0.55,
            a.at[1] + Math.sin(y) * 0.55,
          ];
          o.centre = [M[0], M[1], u];
          o.box(M, y, 0.26, 0.22, u - 0.05, u + 0.18 + n.next() * 0.08, yd);
        }
        o.centre = [a.at[0], a.at[1], u - 0.2];
        o.making(K.heap, u, u + 0.1);
        o.glowing = 1.4;
        o.cylinder(a.at, 0, 0.35, 0.35, u - 0.05, u + 0.06, ur, 8);
        o.box(a.at, 0, 0.6, 0.6, u + 0.05, u + 0.06, ur);
        o.glowing = 0;
        break;
      }
      case "dryingRack":
      case "fishRack": {
        const g = Math.max(1.4, c);
        for (const M of [-i / 2, i / 2]) {
          p(M, 0, u + g);
        }
        o.making(K.wood, u, u + g);
        o.beam(m(-i / 2, 0, u + g), m(i / 2, 0, u + g), 0.04, me, 4);
        const y = a.kind === "fishRack";
        o.making(y ? K.plain : K.thatch, u, u + g);
        for (let M = -i / 2 + 0.3; M < i / 2 - 0.2; M += y ? 0.25 : 0.4) {
          const [b, A] = d(M, 0);
          o.centre = [b, A, u + g - 0.3];
          o.box(
            [b, A],
            a.angle,
            y ? 0.08 : 0.2,
            y ? 0.03 : 0.2,
            u + g - (y ? 0.45 : 0.7),
            u + g - 0.04,
            y ? xd : Ho,
          );
        }
        break;
      }
      case "waterJar": {
        o.making(K.clay, u, u + 0.6);
        o.cylinder(a.at, 0, 0.24, 0.24, u, u + 0.55, Md, 8);
        o.making(K.opening, u, u + 0.6);
        o.box(a.at, 0, 0.28, 0.28, u + 0.55, u + 0.56, to);
        break;
      }
      case "mortar": {
        o.making(K.wood, u, u + 0.5);
        o.cylinder(a.at, 0, 0.2, 0.2, u, u + 0.5, ba, 8);
        o.box(a.at, 0, 0.36, 0.36, u + 0.5, u + 0.5, ba);
        o.beam(
          [a.at[0], a.at[1], u + 0.45],
          [a.at[0] + 0.05, a.at[1], u + 1.5],
          0.04,
          gn,
          4,
        );
        break;
      }
      case "bench": {
        o.making(K.wood, u, u + 0.45);
        o.box(a.at, a.angle, 0.35, Math.max(1.2, i), u + 0.4, u + 0.46, gn);
        for (const g of [-0.45, 0.45]) {
          const [y, M] = d(g * Math.max(1.2, i), 0);
          o.box([y, M], a.angle, 0.3, 0.08, u, u + 0.4, me);
        }
        break;
      }
      case "hammock": {
        for (const b of [-i / 2, i / 2]) {
          p(b, 0, u + 1.4 + 0.2);
        }
        o.making(K.fabric, u, u + 1.4);
        const y = w(xa);
        const M = 8;
        for (let b = 0; b < M; b++) {
          const A = (b / M - 0.5) * i * 0.85;
          const v = ((b + 1) / M - 0.5) * i * 0.85;
          const k = (z) => u + 1.4 - Math.cos((Math.PI * z) / (i * 0.85)) * 0.6;
          o.quad(
            m(A, -0.45, k(A) + 0.05),
            m(v, -0.45, k(v) + 0.05),
            m(v, 0.45, k(v) + 0.05),
            m(A, 0.45, k(A) + 0.05),
            y,
          );
        }
        break;
      }
      case "fishTrap": {
        const g = f;
        o.making(K.wattle, g - 0.3, g + 0.4);
        o.cylinder(a.at, a.angle, 0.3, 0.3, g - 0.3, g + 0.3, Ho, 8);
        p(0, 0.35, g + 0.8);
        break;
      }
      case "beehive": {
        p(0, 0, u + 0.8, 0.06);
        o.making(K.bamboo, u + 0.8, u + 1.25);
        o.cylinder(a.at, 0, 0.2, 0.2, u + 0.8, u + 1.25, gn, 8);
        o.making(K.thatch, u + 1.2, u + 1.55);
        o.centre = [a.at[0], a.at[1], u + 1.2];
        const g = o.ring(a.at, 0, 0.32, 0.32, 8);
        for (let y = 0; y < 8; y++) {
          o.triangle(
            [...g[y], u + 1.2],
            [...g[(y + 1) % 8], u + 1.2],
            [a.at[0], a.at[1], u + 1.55],
            Ho,
          );
        }
        break;
      }
      case "scarecrow": {
        p(0, 0, u + 1.8, 0.04);
        o.making(K.wood, u, u + 1.8);
        o.beam(m(0, -0.6, u + 1.4), m(0, 0.6, u + 1.4), 0.03, me, 4);
        o.making(K.fabric, u, u + 1.8);
        o.box(a.at, a.angle, 0.45, 0.2, u + 0.9, u + 1.45, w(xa));
        o.making(K.thatch, u + 1.6, u + 1.95);
        o.cylinder(a.at, 0, 0.25, 0.25, u + 1.75, u + 1.8, Ho, 8);
        break;
      }
      case "log": {
        const g = Math.max(0.2, r / 2);
        const y = d(-i / 2, 0);
        const M = d(i / 2, 0);
        o.making(K.wood, u, u + g * 2);
        o.beam(
          [...y, e(y[0], y[1]) + g * 0.8],
          [...M, e(M[0], M[1]) + g * 0.8],
          g,
          ba,
          7,
        );
        break;
      }
      case "trough": {
        o.making(K.wood, u, u + c);
        o.box(a.at, a.angle, r, i, u, u + c, me);
        o.making(K.opening, u, u + c);
        o.box(a.at, a.angle, r * 0.7, i * 0.9, u + c, u + c + 0.005, to);
        break;
      }
      case "compost": {
        o.making(K.heap, u, u + 0.7);
        const g = o.ring(a.at, 0, 0.9, 0.75, 9);
        const y = [a.at[0], a.at[1], u + 0.7];
        for (let M = 0; M < 9; M++) {
          o.triangle([...g[M], u - 0.05], [...g[(M + 1) % 9], u - 0.05], y, bd);
        }
        break;
      }
      case "rainTank": {
        o.making(K.tin, u, u + 1.2);
        o.cylinder(a.at, 0, 0.45, 0.45, u, u + 1.2, dr, 10);
        o.box(a.at, 0, 0.9, 0.9, u + 1.2, u + 1.21, dr);
        break;
      }
      case "seedTray": {
        o.making(K.wood, u, u + 0.8);
        o.box(a.at, a.angle, 0.6, Math.max(1, i), u + 0.6, u + 0.75, gn);
        o.making(K.leaves, u, u + 0.9);
        o.box(a.at, a.angle, 0.5, Math.max(1, i) * 0.9, u + 0.75, u + 0.85, kc);
        for (const g of [-0.4, 0.4]) {
          p(g * Math.max(1, i), 0, u + 0.6);
        }
        break;
      }
    }
  }
  o.glowing = 0;
}
function vd(o, t, e) {
  for (const s of t.fences) {
    const n = s.closed ? [...s.line, s.line[0]] : s.line;
    for (let a = 0; a + 1 < n.length; a++) {
      const i = n[a];
      const r = n[a + 1];
      const c = Math.hypot(r[0] - i[0], r[1] - i[1]);
      if (c < 0.05) {
        continue;
      }
      const l = Math.max(1, Math.round(c / 2));
      for (let h = 0; h < l; h++) {
        const d = h / l;
        const u = (h + 1) / l;
        const f = [i[0] + (r[0] - i[0]) * d, i[1] + (r[1] - i[1]) * d];
        const m = [i[0] + (r[0] - i[0]) * u, i[1] + (r[1] - i[1]) * u];
        const p = [(f[0] + m[0]) / 2, (f[1] + m[1]) / 2];
        if (s.gate && Math.hypot(p[0] - s.gate[0], p[1] - s.gate[1]) < 1) {
          continue;
        }
        const w = e(f[0], f[1]);
        const g = e(m[0], m[1]);
        const y = s.height;
        const M = Math.hypot(m[0] - f[0], m[1] - f[1]) || 1;
        o.centre = [
          p[0] - (m[1] - f[1]) / M,
          p[1] + (m[0] - f[0]) / M,
          (w + g) / 2 - 1,
        ];
        if (s.kind === "hedge") {
          o.making(K.leaves, Math.min(w, g), Math.max(w, g) + y);
          const b = Math.atan2(m[1] - f[1], m[0] - f[0]);
          o.box(
            p,
            b,
            0.8,
            Math.hypot(m[0] - f[0], m[1] - f[1]) + 0.3,
            Math.min(w, g) - 0.1,
            (w + g) / 2 + y,
            kc,
          );
          continue;
        }
        o.making(K.wood, w, w + y);
        o.beam([f[0], f[1], w - 0.2], [f[0], f[1], w + y], 0.05, me, 5);
        if (s.kind === "rail") {
          for (const b of [0.45, 0.9]) {
            o.beam(
              [f[0], f[1], w + y * b],
              [m[0], m[1], g + y * b],
              0.035,
              gn,
              4,
            );
          }
        } else {
          o.making(K.wattle, Math.min(w, g), Math.max(w, g) + y);
          o.quad(
            [f[0], f[1], w - 0.05],
            [m[0], m[1], g - 0.05],
            [m[0], m[1], g + y],
            [f[0], f[1], w + y],
            at(0.37, 0.31, 0.23),
          );
        }
      }
    }
  }
}
function Ad(o) {
  return o.base.kind !== "tree" || o.kind !== "canopyPlatform";
}
function vc(o, t, e = -Infinity) {
  const s = new dd();
  const n = new Rn(o.seed ^ 1540483477).fork("mesh");
  const a = [];
  const i = (c, l) => {
    for (let h = a.length / 2; h < s.positions.length / 3; h++) {
      const [d, u, f] = s.positions.slice(h * 3, h * 3 + 3);
      a.push(c, f - (l ?? t(d, u)));
    }
  };
  o.buildings.forEach((c, l) => {
    if (!Ad(c)) {
      return;
    }
    const h = t(c.at[0], c.at[1]);
    fd(s, c, h, n.fork(c.id));
    i(l, h);
  });
  const r = o.buildings.length;
  md(s, o, t);
  i(r);
  kd(s, o, t, e, n.fork("props"));
  i(r + 1);
  vd(s, o, t);
  i(r + 2);
  return {
    parts: new Float32Array(a),
    positions: new Float32Array(s.positions),
    normals: new Float32Array(s.normals),
    colours: new Float32Array(s.colours),
    glow: new Float32Array(s.glow),
    surface: new Float32Array(s.surface),
    finish: new Float32Array(s.finishes),
  };
}
function Sd(o, t, e, s, n) {
  const a = vt("surface", "vec4");
  const i = vt("finish", "vec2");
  const r = i.x;
  const c = i.y;
  const l = a.x;
  const h = a.y;
  const d = a.z;
  const u = a.w;
  const f = (Ee) => is(r.sub(Ee)).lessThan(0.5);
  const m = W(Os(l), Os(h));
  const p = (Ee) => F(1).sub(R(Ee * 0.25, Ee * 0.6, m));
  const w = o.r.mul(53).add(o.g.mul(17));
  const g = (Ee, Ce, Ts) => Fn(U(Ee, Ce, w.add(Ts)));
  const y = (Ee, Ce) => b0(kt(Ee, w.add(Ce)));
  const M = pe(o, U(0.2126, 0.7152, 0.0722));
  const b = f(K.palm);
  const A = et(b, 0.24, 0.34);
  const v = Bt(h.div(A));
  const k = N(1, N(0.6, 1.05, R(0, 0.45, v)), et(b, p(0.24), p(0.34)));
  const z = g(l.mul(11), h.mul(0.7), 1)
    .mul(et(b, 0.3, 0.2))
    .mul(p(0.12))
    .add(1);
  const S = R(0.1, 0.7, g(l.mul(0.45), h.mul(0.5), 2));
  const I = R(0.2, 0.75, g(l.mul(0.9), h.mul(0.9), 3))
    .mul(F(1).sub(R(0.3, 1.6, d)))
    .mul(0.45);
  let T = o.mul(k).mul(z);
  T = N(T, U(M.mul(0.82)).mul(U(1, 0.97, 0.92)), S.mul(0.55));
  T = N(T, U(0.035, 0.05, 0.015), I);
  T = T.mul(N(0.5, 1, R(0, 0.22, d))).mul(N(0.72, 1, R(0.05, 0.3, u)));
  const P = Bt(l.div(0.86));
  const j = N(1, N(0.7, 1, R(0, 0.035, ft(P, P.oneMinus()))), p(0.86));
  const H = Ut(l.mul((Math.PI * 2) / 0.076))
    .mul(0.14)
    .mul(p(0.076))
    .add(1);
  const L = R(
    0.05,
    0.65,
    g(l.mul(0.7), h.mul(1.4), 4).add(
      F(1)
        .sub(R(0, 1.4, d))
        .mul(0.35),
    ),
  );
  const C = g(l.mul(7), h.mul(0.35), 5).mul(0.12).add(1);
  let q = o.mul(j).mul(H).mul(C);
  q = N(q, U(0.13, 0.045, 0.018), L.mul(0.75));
  const O = o
    .mul(g(l.mul(1.3), h.mul(2.2), 6).mul(0.16).add(1))
    .mul(N(1, 0.8, R(0.4, 0.8, g(l.mul(0.6), h.mul(0.6), 7))));
  const D = ge(h.div(0.3));
  const B = ge(l.add(y(D, 8).mul(0.5)).div(0.2));
  const $ = o
    .mul(
      N(
        1,
        y(B.add(D.mul(31)), 9)
          .mul(0.35)
          .add(0.8),
        p(0.2),
      ),
    )
    .mul(N(1, N(0.62, 1, R(0, 0.3, Bt(h.div(0.3)))), p(0.3)));
  const G = ge(h.div(0.22));
  const V = Bt(h.div(0.22));
  const J = Bt(l.add(y(G, 10).mul(2.4)).div(2.4));
  const Q = o
    .mul(N(1, y(G, 11).mul(0.32).add(0.82), p(0.22)))
    .mul(N(1, N(0.5, 1, R(0.04, 0.12, V)), p(0.22)))
    .mul(N(1, N(0.55, 1, R(0, 0.012, ft(J, J.oneMinus()))), p(0.6)))
    .mul(g(l.mul(0.5), h.mul(12), 12).mul(0.08).mul(p(0.08)).add(1));
  const Y = ge(l.div(0.075));
  const ct = Ut(Bt(l.div(0.075)).mul(Math.PI))
    .mul(0.25)
    .add(0.8);
  const it = R(0, 0.06, Bt(h.div(0.38)));
  const Z = o
    .mul(N(1, y(Y, 13).mul(0.3).add(0.85), p(0.075)))
    .mul(N(0.95, ct, p(0.075)))
    .mul(N(1, N(0.7, 1, it), p(0.38)));
  const mt = R(0.35, 0.55, g(l.mul(1.6), h.mul(1.6), 14));
  const ot = Ut(l.mul(28))
    .mul(Ut(h.mul(28)))
    .mul(0.25)
    .mul(p(0.22))
    .add(0.75);
  const lt = o.mul(g(l.mul(2.2), h.mul(2.2), 15).mul(0.1).add(1));
  const xt = N(lt, o.mul(U(0.72, 0.62, 0.5)).mul(ot), mt.mul(0.8));
  const pt = R(0.1, 0.6, g(l.mul(5), h.mul(0.35), 16))
    .mul(F(1).sub(R(0, 1.3, u)))
    .mul(0.28);
  const Ht = o
    .mul(g(l.mul(0.8), h.mul(0.8), 17).mul(0.1).add(1))
    .mul(g(l.mul(4), h.mul(4), 18).mul(0.05).mul(p(0.3)).add(1))
    .mul(F(1).sub(pt));
  const gt = o.mul(g(l.mul(3), h.mul(0.35), 19).mul(0.14).add(1));
  const he = Bt(kt(l, h).div(0.15)).sub(0.5);
  const fs = R(0.42, 0.3, he.length());
  const Fe = N(
    o.mul(0.35),
    o.mul(g(l.mul(9), h.mul(9), 21).mul(0.15).add(1.05)),
    N(0.7, fs, p(0.15)),
  );
  const ue = o.mul(g(l.mul(3), h.mul(1.2), 22).mul(0.14).add(1));
  const be = o.mul(g(l.mul(6), h.mul(6), 23).mul(0.18).add(0.95));
  const ee = o.mul(g(l.mul(4), h.mul(4), 24).mul(0.25).add(0.95));
  const de = o.mul(
    g(l.mul(2.5), h.mul(2.5), 25)
      .mul(0.3)
      .add(1)
      .mul(g(l.mul(9), h.mul(9), 26).mul(0.12).mul(p(0.1)).add(1)),
  );
  const Oe = f(K.plank).or(f(K.bamboo)).or(f(K.wattle)).or(f(K.clay));
  let ut = o;
  ut = et(f(K.thatch).or(b), T, ut);
  ut = et(f(K.tin), q, ut);
  ut = et(f(K.cloth), O, ut);
  ut = et(f(K.shingle), $, ut);
  ut = et(f(K.plank), Q, ut);
  ut = et(f(K.bamboo), Z, ut);
  ut = et(f(K.wattle), xt, ut);
  ut = et(f(K.clay), Ht, ut);
  ut = et(f(K.wood), gt, ut);
  ut = et(f(K.logs), Fe, ut);
  ut = et(f(K.fabric), ue, ut);
  ut = et(f(K.stone), be, ut);
  ut = et(f(K.heap), ee, ut);
  ut = et(f(K.leaves), de, ut);
  const Le = F(1)
    .sub(R(0.05, g(l.mul(2.5), h, 20).mul(0.12).add(0.42), d))
    .mul(et(Oe.or(f(K.wood)), 0.5, 0));
  ut = N(ut, U(0.09, 0.055, 0.035), Le);
  const fe = Oe.or(f(K.wood)).or(f(K.opening));
  const xe = et(
    fe,
    N(0.62, 1, R(0, 0.6, d)).mul(
      N(N(1, 0.55, R(0, 0.4, c)), 1, R(0, c.add(0.5), u)),
    ),
    1,
  );
  const Ss = W(pe(t, s), 0.02);
  const Je = c.mul(W(n, 0)).div(Ss).add(c.mul(0.3));
  const zs = et(
    fe.and(c.greaterThan(0.01)),
    R(Je.sub(0.06), Je.add(0.06), u),
    1,
  );
  const Bs = Nt(Wo.sub(e));
  const Ne = Nt(s.add(Bs));
  const sn = et(
    f(K.tin),
    Rs(W(pe(t, Ne), 0), 48)
      .mul(L.mul(0.8).oneMinus())
      .mul(0.6),
    0,
  );
  return {
    albedo: ut,
    ambient: xe,
    direct: zs,
    shine: sn,
  };
}
const $e = 256;
const Vn = 128;
const Vs = 64;
const _t = {
  clearing: 1.1,
  fields: 1.4,
  first: 0.5,
  each: 0.22,
  rise: 0.9,
};
const df = {
  first: _t.first,
  each: _t.each,
  rise: _t.rise,
};
const un = 8000;
const ns = (o) => {
  const t = parseInt(o.slice(1), 16);
  return [(t >> 16) / 255, ((t >> 8) & 255) / 255, (t & 255) / 255].map(
    (e) => e ** 2.2,
  );
};
const fr = {
  manioc: "#6f9a4c",
  maize: "#c9bc5c",
  rice: "#93cc80",
  taro: "#5fa07c",
  beans: "#86ad5c",
  yam: "#958f52",
  pineapple: "#a9a65c",
  sugarcane: "#9cbf6c",
  vegetables: "#64b260",
  pasture: "#a3c477",
  fallow: "#a79a6c",
  orchard: "#8aa564",
};
const mr = {
  manioc: "#4f7a34",
  maize: "#7f8f3c",
  rice: "#6aa052",
  taro: "#3f7d54",
  beans: "#5f8a3e",
  yam: "#6d7239",
  pineapple: "#7c8046",
  sugarcane: "#74994a",
  vegetables: "#478a44",
  pasture: "#6f8d48",
  fallow: "#8a7f55",
  orchard: "#627f42",
};
const $a = [...Object.keys(Jo), "orchard"];
const pr = new Set(["pasture", "fallow", "orchard"].map((o) => $a.indexOf(o)));
const gr = {
  forest: "canopy",
  emergent: "emergent",
  shade: "oak",
  palm: "oilPalm",
  coconut: "palm",
  banana: "banana",
  cacao: "fruit",
  citrus: "fruit",
  mango: "mango",
  papaya: "treeFern",
  breadfruit: "mango",
  sapling: "sapling",
  stump: "snag",
};
const wr = ["lollipop", "oak", "oval", "lollipop"];
const yr = ["lollipop", "oval", "cypress", "lollipop", "oval"];
const zd = new Set(["canopy", "layered", "columnar", "mango", "golden"]);
const Td = new Set([
  "canopy",
  "emergent",
  "layered",
  "fruit",
  "mango",
  "golden",
  "columnar",
  "oak",
  "maple",
  "lollipop",
  "oval",
]);
function Mr(o, t, e) {
  const s = t * vn[o].across;
  if (Td.has(o)) {
    return s * Math.min(1.3, Math.max(0.75, (e * 2.2) / s));
  } else {
    return s;
  }
}
class Id {
  constructor(t, e) {
    x(this, "group", new ds());
    x(this, "steads", new Map());
    x(this, "landPatch");
    x(this, "worker");
    x(this, "next", 1);
    x(
      this,
      "treeMeshes",
      $t.map(() => null),
    );
    x(
      this,
      "treeTints",
      $t.map(() => null),
    );
    x(
      this,
      "treeBases",
      $t.map(() => null),
    );
    x(this, "buildingsMaterial");
    x(this, "growingMaterial");
    x(this, "seedMaterial");
    x(this, "fieldTone", E(1));
    x(this, "sphere", new x0(1, 16, 8));
    x(this, "toSun", E(new _(0, 1, 0)));
    x(this, "night", E(0));
    x(this, "onMade", () => {});
    x(this, "drawsOwn");
    x(this, "drawsTree");
    x(this, "extra", []);
    x(this, "clearOf", null);
    x(this, "wildKind", null);
    x(this, "onKeep", () => {});
    x(this, "groundAt", null);
    x(this, "groundStep", 0);
    x(this, "keepTimer", 0);
    x(this, "use", null);
    x(this, "onKeepNow", null);
    this.landPatch = t;
    this.worker = e();
    this.worker.postMessage({
      type: "planet",
      planet: t.land.planet,
    });
    this.worker.onmessage = (n) => this.made(n.data);
    const s = this.buildingMaterials();
    this.buildingsMaterial = s.material;
    this.growingMaterial = s.growing;
    this.seedMaterial = new so({
      transparent: true,
      depthWrite: false,
      blending: k0,
    });
    this.seedMaterial.colorNode = Mt(1, 0.8, 0.5, 1).mul(dn("fade", 1));
  }
  recut() {
    const t = this.clearOf;
    for (const e of this.steads.values()) {
      for (const s of e.trees) {
        s.cut = t ? !t(s.x, s.z, kr(s.width)) : false;
      }
    }
    for (const e of this.extra) {
      e.cut = t ? !t(e.x, e.z, 1.5) : false;
    }
  }
  meshFor(t) {
    let e = this.treeMeshes[t];
    if (e) {
      return e;
    }
    const s = $t[t];
    const n = Ca(s, false);
    const a = new Jn(new Float32Array(un * 3), 3);
    const i = new Jn(new Float32Array(un * 4), 4);
    n.setAttribute("tint", a);
    n.setAttribute("base", i);
    e = new Vo(n, qa(s, null), un);
    e.count = 0;
    e.castShadow = true;
    e.receiveShadow = true;
    e.frustumCulled = false;
    e.name = `homesteads' trees: ${s}`;
    this.treeMeshes[t] = e;
    this.treeTints[t] = a;
    this.treeBases[t] = i;
    this.group.add(e);
    return e;
  }
  traceable() {
    var n;
    var a;
    const t = [];
    const e = [];
    for (const i of this.steads.values()) {
      if (i.group.visible) {
        if ((n = i.patch) != null && n.visible) {
          t.push(i.patch);
        }
        if ((a = i.buildings) != null && a.visible) {
          e.push(i.buildings);
        }
      }
    }
    const s = this.treeMeshes.flatMap((i, r) =>
      i && i.count > 0 && i.visible
        ? [
            {
              kind: $t[r],
              mesh: i,
              tint: this.treeTints[r].array,
            },
          ]
        : [],
    );
    return {
      patches: t,
      buildings: e,
      trees: s,
      night: this.night.value,
    };
  }
  light(t, e) {
    this.toSun.value.copy(t.position).sub(t.target.position).normalize();
    this.night.value = e;
  }
  add(t) {
    const e = this.landPatch;
    const s = e.cellAt(t.x, t.z);
    const n = this.next++;
    const a = new ds();
    const i = new Ke(this.sphere, this.seedMaterial);
    i.position.set(t.x, e.height(t.x, t.z) + 4, t.z);
    i.scale.setScalar(6);
    i.renderOrder = 4;
    a.add(i);
    this.group.add(a);
    const r = t.metres ?? $e;
    const c = t.plots ? Math.min(256, Math.max(Vn, Math.ceil(r / 1.4))) : Vn;
    const l = {
      ...t,
      id: n,
      ci: s.i,
      cj: s.j,
      plan: null,
      tile: null,
      tileN: c,
      stamped: false,
      age: t.grown ? 60 : 0,
      going: false,
      group: a,
      patch: null,
      buildings: null,
      seedLight: i,
      trees: [],
    };
    this.steads.set(n, l);
    const h = {
      type: "plan",
      id: n,
      face: e.spec.face,
      ci: s.i,
      cj: s.j,
      seed: t.seed,
      lean: t.character ? undefined : Xh[t.place],
      character: t.character,
      metres: r,
      tile: c,
      patch: Vs,
      board: e.spec,
      grade: e.grade.window(t.x - r / 2, t.z - r / 2, t.x + r / 2, t.z + r / 2),
    };
    if (t.plots) {
      const d = t.x - r / 2;
      const u = t.z - r / 2;
      const f = (p) => [p[0] - d, p[1] - u];
      h.plots = t.plots.map((p) => ({
        outline: p.outline.map(f),
        crop: p.crop,
        rows: p.rows,
      }));
      const m = t.hut;
      h.hut = m
        ? {
            at: f([m.x, m.z]),
            angle: m.angle,
            yard: m.yard.map(f),
          }
        : null;
    }
    this.worker.postMessage(h);
    return l;
  }
  remove(t) {
    const e = this.steads.get(t);
    if (!!e && !e.going) {
      e.going = true;
      e.age = Math.max(0, this.grownFor(e) - e.age);
    }
  }
  grownAt(t) {
    const e = this.grownFor(t);
    if (t.going) {
      return Math.max(0, e - t.age);
    } else {
      return Math.min(t.age, e);
    }
  }
  treesFrom(t, e) {
    var n;
    const s = ((n = t.plan) == null ? undefined : n.buildings.length) ?? 0;
    return _t.first + s * _t.each * 0.6 + (e % 11) * 0.05;
  }
  grownFor(t) {
    var s;
    const e = ((s = t.plan) == null ? undefined : s.buildings.length) ?? 0;
    return (
      Math.max(
        _t.clearing + _t.fields,
        _t.first + (e + 3) * _t.each + _t.rise,
      ) + 0.8
    );
  }
  ofGroup(t) {
    return [...this.steads.values()].filter((e) => e.set === t && !e.going);
  }
  near(t, e, s) {
    return [...this.steads.values()].filter(
      (n) => !n.going && Math.hypot(n.x - t, n.z - e) < s,
    );
  }
  house(t) {
    var s;
    const e = (s = t.plan) == null ? undefined : s.house;
    if (e) {
      return [t.x + e[0] - $e / 2, t.z + e[1] - $e / 2];
    } else {
      return [t.x, t.z];
    }
  }
  made(t) {
    const e = this.steads.get(t.id);
    if (e) {
      if ("error" in t) {
        console.warn("homestead", t.error);
        this.drop(e);
        return;
      }
      if (e.fieldsOnly && !e.plots) {
        const s = t.plan.buildings.find((n) =>
          ["shelter", "store", "granary"].includes(n.kind),
        );
        t.plan.buildings = s ? [s] : [];
        t.plan.props = [];
        t.plan.trees = t.plan.trees.filter((n) => n.kind !== "shade");
        t.mesh = Pd(t);
      }
      e.plan = t.plan;
      e.tile = t.tile;
      this.buildPatch(e, t);
      e.made = t;
      this.buildBuildings(e, t);
      this.plantTrees(e, t.plan);
      this.onMade(e);
    }
  }
  regrade(t, e, s, n) {
    const a = this.groundAt;
    const i = this.landPatch;
    for (const r of this.steads.values()) {
      const c = (r.metres ?? $e) / 2;
      if (r.x + c < t || r.x - c > s || r.z + c < e || r.z - c > n) {
        continue;
      }
      const l = r.patch;
      if (l && a) {
        const u = l.geometry.attributes.position;
        const f = u.array;
        for (let m = 0; m < f.length; m += 3) {
          f[m + 1] = a(f[m], f[m + 2]) + 0.12;
        }
        u.needsUpdate = true;
        l.geometry.computeVertexNormals();
        l.geometry.computeBoundingSphere();
      }
      const h = r.buildings;
      const d = h == null ? undefined : h.userData.shift;
      if (h && d && r.plan) {
        const u = h.geometry;
        const f = u.attributes.position;
        const m = f.array;
        const p = u.attributes.parts;
        const w = r.plan.buildings.map((y) =>
          this.gradeShift(...this.at(r, y.at[0], y.at[1])),
        );
        let g = false;
        for (let y = 0; y < d.length; y++) {
          const M = p.getX(y);
          const b =
            M < w.length ? w[M] : this.gradeShift(m[y * 3], m[y * 3 + 2]);
          if (b !== d[y]) {
            m[y * 3 + 1] += b - d[y];
            d[y] = b;
            g = true;
          }
        }
        if (g) {
          f.needsUpdate = true;
          u.computeBoundingSphere();
        }
      }
      for (const u of r.trees) {
        u.y = i.height(u.x, u.z) - 0.2;
      }
    }
  }
  gradeShift(t, e) {
    const s = this.landPatch.grade.at(t, e);
    if (s === s) {
      return s - this.landPatch.landHeightAt(t, e);
    } else {
      return 0;
    }
  }
  at(t, e, s) {
    const n = t.metres ?? $e;
    return [t.x + e - n / 2, t.z + s - n / 2];
  }
  buildPatch(t, e) {
    const s = t.metres ?? $e;
    const [n, a] = this.at(t, 0, 0);
    const i = !!this.groundAt && this.groundStep > 0;
    const r = (b) => {
      if (!i) {
        return Array.from(
          {
            length: Vs + 1,
          },
          (k, z) => (z / Vs) * s,
        );
      }
      const A = this.groundStep;
      const v = [0];
      for (let k = Math.ceil(b / A); k * A < b + s; k++) {
        const z = k * A - b;
        if (z > A * 0.05 && z < s - A * 0.05) {
          v.push(z);
        }
      }
      v.push(s);
      return v;
    };
    const c = r(n);
    const l = r(a);
    const h = c.length;
    const d = l.length;
    const u = new Float32Array(h * d * 3);
    const f = new Float32Array(h * d * 2);
    for (let b = 0; b < d; b++) {
      for (let A = 0; A < h; A++) {
        const v = c[A];
        const k = l[b];
        const [z, S] = this.at(t, v, k);
        const I = i ? this.groundAt(z, S) : e.heights[b * (Vs + 1) + A];
        u.set([z, I + 0.12, S], (b * h + A) * 3);
        f.set([v, k], (b * h + A) * 2);
      }
    }
    const m = [];
    for (let b = 0; b < d - 1; b++) {
      for (let A = 0; A < h - 1; A++) {
        const v = b * h + A;
        m.push(v, v + h, v + 1, v + 1, v + h, v + h + 1);
      }
    }
    const p = new Ms();
    p.setAttribute("position", new ht(u, 3));
    p.setAttribute("plan", new ht(f, 2));
    p.setIndex(m);
    p.computeVertexNormals();
    p.computeBoundingSphere();
    const w = new Uint16Array(e.tile.length);
    for (let b = 0; b < w.length; b++) {
      w[b] = Xn.toHalfFloat(Math.max(-1000, Math.min(1000, e.tile[b])));
    }
    const g = t.tileN;
    const y = new Hn(w, g, g, Ys, Hs);
    y.minFilter = ye;
    y.magFilter = ye;
    y.wrapS = Pn;
    y.wrapT = Pn;
    y.needsUpdate = true;
    const M = new Ke(p, this.patchMaterial(y, t.metres ?? $e, g));
    M.receiveShadow = true;
    M.renderOrder = 1;
    M.userData.tile = y;
    M.userData.house = t.plan.house;
    M.userData.fade = 0;
    M.userData.unroll = 0;
    t.patch = M;
    t.group.add(M);
  }
  remake() {
    var t;
    var e;
    var s;
    for (const n of this.steads.values()) {
      if (!n.made) {
        continue;
      }
      const a = (t = n.buildings) == null ? undefined : t.userData.age;
      if ((e = n.buildings) != null) {
        e.removeFromParent();
      }
      if ((s = n.buildings) != null) {
        s.geometry.dispose();
      }
      n.buildings = null;
      this.buildBuildings(n, n.made);
      if (n.buildings && a !== undefined) {
        n.buildings.userData.age = a;
      }
    }
  }
  buildBuildings(t, e) {
    var f;
    const s = this.drawsOwn;
    const n = ((f = t.plan) == null ? undefined : f.buildings) ?? [];
    const a = s
      ? yc(e.mesh, (m) => {
          const p = n[m];
          return !!p && !s(t, p, m);
        })
      : e.mesh;
    const i = a.positions.length / 3;
    if (!i) {
      return;
    }
    const r = new Float32Array(i * 3);
    const c = new Float32Array(i * 3);
    for (let m = 0; m < i; m++) {
      const [p, w] = this.at(t, a.positions[m * 3], a.positions[m * 3 + 1]);
      r.set([p, a.positions[m * 3 + 2], w], m * 3);
      c.set(
        [a.normals[m * 3], a.normals[m * 3 + 2], a.normals[m * 3 + 1]],
        m * 3,
      );
    }
    const l = new Float32Array(i);
    const h = t.plan
      ? t.plan.buildings.map((m) =>
          this.gradeShift(...this.at(t, m.at[0], m.at[1])),
        )
      : [];
    for (let m = 0; m < i; m++) {
      const p = a.parts[m * 2];
      l[m] = p < h.length ? h[p] : this.gradeShift(r[m * 3], r[m * 3 + 2]);
    }
    const d = new Ms();
    d.setAttribute("position", new ht(r, 3));
    d.setAttribute("normal", new ht(c, 3));
    d.setAttribute("color", new ht(a.colours, 3));
    d.setAttribute("glow", new ht(a.glow, 1));
    d.setAttribute("surface", new ht(a.surface, 4));
    d.setAttribute("finish", new ht(a.finish, 2));
    d.setAttribute("parts", new ht(a.parts, 2));
    d.computeBoundingSphere();
    const u = new Ke(d, this.growingMaterial);
    u.castShadow = true;
    u.receiveShadow = true;
    u.userData.age = 0;
    u.userData.shift = l;
    t.buildings = u;
    t.group.add(u);
  }
  plantTrees(t, e) {
    const s = this.landPatch;
    const n = [...e.trees, ...e.orchards.flatMap((u) => u.trees)];
    const a = [0, 0, 0];
    const i = (u, f, m) =>
      Math.abs(Math.sin(u * 12.9898 + f * 78.233 + m * 37.719) * 43758.5453) %
      1;
    const r = (u, f, m, p, w) => {
      const [g, y] = this.at(t, u, f);
      if (s.wet(g, y)) {
        return;
      }
      Da(m, i(u, f, 0), i(u, f, 3), i(f, u, 4), a);
      const M = this.clearOf;
      t.trees.push({
        cut: M ? !M(g, y, kr(w)) : false,
        kind: $t.indexOf(m),
        x: g,
        y: s.height(g, y) - 0.2,
        z: y,
        height: p,
        width: w,
        turn: i(f, u, 1) * Math.PI * 2,
        tint: [a[0], a[1], a[2]],
      });
    };
    const c = this.wildKind;
    for (const u of n) {
      if (u.kind === "stump") {
        continue;
      }
      let f = gr[u.kind];
      if (u.kind === "forest" || u.kind === "emergent") {
        const [p, w] = this.at(t, u.at[0], u.at[1]);
        const g =
          c == null ? undefined : c(p, w, i(u.at[0], u.at[1], 6), false);
        if (g && !ao[g].small && (u.kind === "forest" || !zd.has(g))) {
          f = g;
        }
      } else if (u.kind === "shade") {
        f = wr[Math.floor(i(u.at[0], u.at[1], 7) * wr.length)];
      }
      const m =
        f === "bush" || f === "sapling"
          ? Math.max(2, u.height * 0.6)
          : u.height * 0.9;
      r(u.at[0], u.at[1], f, m, Mr(f, m, u.crown));
    }
    const l = e.clearing.outline;
    const [h, d] = e.house;
    for (let u = 0; u < l.length; u++) {
      const [f, m] = l[u];
      const [p, w] = l[(u + 1) % l.length];
      const g = Math.hypot(p - f, w - m);
      const y = Math.max(1, Math.round(g / 4));
      const M = (w - m) / (g || 1);
      const b = -(p - f) / (g || 1);
      for (let A = 0; A < y; A++) {
        const v = (A + i(f, m, A)) / y;
        const k = f + (p - f) * v;
        const z = m + (w - m) * v;
        const S = (k - h) * M + (z - d) * b > 0 ? 1 : -1;
        const I = 0.5 + i(f, w, A) * 2;
        const T = 2.5 + i(k, z, 2) * 4;
        const P = i(z, k, 5);
        const j = k + M * I * S;
        const H = z + b * I * S;
        if (Math.hypot(j - h, H - d) < 45 && P < 0.3) {
          const B = P < 0.1 ? "cypress" : P < 0.18 ? "poplar" : "lollipop";
          const $ = vn[B];
          const G = $.low + ($.high - $.low) * i(k, z, 8) * 0.7;
          r(j, H, B, G, G * $.across);
          continue;
        }
        const [L, C] = this.at(t, j, H);
        const q = c == null ? undefined : c(L, C, P, true);
        if (q) {
          const B = vn[q];
          const $ = ao[q].small ? 1 : 0.45 + i(k, z, 9) * 0.3;
          const G = (B.low + (B.high - B.low) * i(k, z, 2)) * $;
          r(j, H, q, G, G * B.across);
          continue;
        }
        const O = P < 0.08 ? "banana" : P < 0.13 ? "treeFern" : "bush";
        const D = O === "bush" ? T : T * 1.2;
        r(j, H, O, D, D * vn[O].across);
      }
    }
  }
  drop(t) {
    var e;
    var s;
    var n;
    var a;
    var i;
    var r;
    var c;
    t.group.removeFromParent();
    if ((e = t.patch) != null) {
      e.geometry.dispose();
    }
    if ((n = (s = t.patch) == null ? undefined : s.material) != null) {
      n.dispose();
    }
    if ((i = (a = t.patch) == null ? undefined : a.userData.tile) != null) {
      i.dispose();
    }
    for (const l of ((r = t.patch) == null ? undefined : r.userData.fields) ??
      []) {
      l.dispose();
    }
    if ((c = t.buildings) != null) {
      c.geometry.dispose();
    }
    this.steads.delete(t.id);
    this.stamp(t, 0);
  }
  update(t) {
    var l;
    var h;
    let e = false;
    const s = this.treeMeshes.map(() => 0);
    const n = new vs();
    const a = new Ko();
    const i = new _();
    const r = new _();
    const c = new _(0, 1, 0);
    for (const d of [...this.steads.values()]) {
      d.age += t;
      const u = this.grownFor(d);
      const f = d.going ? Math.max(0, u - d.age) : Math.min(d.age, u);
      if (d.going && f <= 0) {
        this.drop(d);
        e = true;
        continue;
      }
      const m = d.going || d.age < u + 0.1 || !d.stamped;
      const p = d.going ? 0 : Math.max(0, 1 - f / 0.9);
      d.seedLight.userData.fade = p;
      d.seedLight.visible = p > 0.01;
      d.seedLight.scale.setScalar(4 + (1 - p) * 18);
      const w = br(f / _t.clearing);
      if (m && d.plan) {
        this.stamp(d, w);
        e = true;
      }
      if (d.patch) {
        d.patch.userData.fade = w;
        d.patch.userData.unroll = br((f - _t.clearing * 0.5) / _t.fields);
      }
      if (d.buildings) {
        d.buildings.userData.age = f;
        const b = !d.going && f >= u - 0.05;
        d.buildings.material = b
          ? this.buildingsMaterial
          : this.growingMaterial;
      }
      const g = this.drawsTree;
      const y = ((l = d.plan) == null ? undefined : l.buildings.length) ?? 0;
      const M = _t.first + y * _t.each * 0.6;
      d.trees.forEach((b, A) => {
        if (b.cut || (g && !g(b.x, b.z))) {
          return;
        }
        const v = xr((f - M - (A % 11) * 0.05) / 0.7);
        if (v <= 0.01) {
          return;
        }
        const k = s[b.kind]++;
        if (!(k >= un)) {
          a.setFromAxisAngle(c, b.turn);
          i.set(b.width * v, b.height * v, b.width * v);
          n.compose(r.set(b.x, b.y, b.z), a, i);
          this.meshFor(b.kind).setMatrixAt(k, n);
          this.treeTints[b.kind].setXYZ(k, ...b.tint);
          this.treeBases[b.kind].setXYZW(
            k,
            b.x,
            b.y,
            b.z,
            Math.max(0.1, b.height * v),
          );
        }
      });
    }
    for (const d of this.extra) {
      if (d.cut || (this.drawsTree && !this.drawsTree(d.x, d.z))) {
        continue;
      }
      const u = xr(d.grown);
      if (u <= 0.01) {
        continue;
      }
      const f =
        d.kind === "shade"
          ? yr[
              Math.floor(
                Math.abs(Math.sin(d.x * 0.513 + d.z * 0.871) * 43758.5453) %
                  yr.length,
              )
            ]
          : gr[d.kind];
      const m = $t.indexOf(f);
      const p = s[m]++;
      if (p >= un) {
        continue;
      }
      a.setFromAxisAngle(c, d.x * 0.37);
      const w = Mr(f, d.height, d.crown) * u;
      const g = this.landPatch.height(d.x, d.z) - 0.2;
      i.set(w, d.height * u, w);
      n.compose(r.set(d.x, g, d.z), a, i);
      this.meshFor(m).setMatrixAt(p, n);
      const y = Da(f, Math.abs(Math.sin(d.x * 0.731 + d.z * 0.197)), 0.5, 0.3);
      this.treeTints[m].setXYZ(p, y[0], y[1], y[2]);
      this.treeBases[m].setXYZW(p, d.x, g, d.z, Math.max(0.1, d.height * u));
    }
    this.treeMeshes.forEach((d, u) => {
      if (!d) {
        return;
      }
      const f = Math.min(un, s[u]);
      d.count = f;
      d.visible = f > 0;
      if (!f) {
        return;
      }
      const m = [
        [d.instanceMatrix, 16],
        [this.treeTints[u], 3],
        [this.treeBases[u], 4],
      ];
      for (const [p, w] of m) {
        p.clearUpdateRanges();
        p.addUpdateRange(0, f * w);
        p.needsUpdate = true;
      }
    });
    if (e) {
      this.keepTimer = 0.6;
    } else if (this.keepTimer > 0) {
      this.keepTimer -= t;
      if (this.keepTimer <= 0) {
        this.onKeep();
      }
    }
    if (e) {
      if ((h = this.onKeepNow) != null) {
        h.call(this);
      }
    }
  }
  stamp(t, e) {
    const s = this.landPatch;
    const n = s.land;
    const a = t.tile;
    if (!a && e > 0) {
      return;
    }
    const i = dt / n.size;
    const r = t.metres ?? $e;
    const c = r / 2;
    const l = s.cellAt(t.x - c, t.z - c);
    const h = s.cellAt(t.x + c, t.z + c);
    n.setStamp(
      t.id,
      e <= 0
        ? null
        : {
            face: s.spec.face,
            x0: Math.max(0, Math.floor((l.i + 0.5) * i)),
            y0: Math.max(0, Math.floor((l.j + 0.5) * i)),
            x1: Math.min(dt - 1, Math.ceil((h.i + 0.5) * i)),
            y1: Math.min(dt - 1, Math.ceil((h.j + 0.5) * i)),
            value: (d, u) => {
              const [f, m] = s.toBoard(
                (d + 0.5) / i - 0.5,
                (u + 0.5) / i - 0.5,
              );
              const p = Ed(a, f - t.x + c, m - t.z + c, r, t.tileN);
              return 1 - (1 - Fd(-3, 6, p)) * e;
            },
          },
    );
    this.stampUse(t, e);
    t.stamped = e >= 1 && !!a;
  }
  stampUse(t, e) {
    const s = this.use;
    if (!s) {
      return;
    }
    const n = `stead:${t.id}`;
    const a =
      e > 0 && t.tile
        ? (s.shape(n) ?? s.stead(t.x, t.z, t.metres ?? $e, t.tile, t.tileN, pr))
        : null;
    s.set(n, a, e);
  }
  patchMaterial(t, e, s = Vn) {
    const n = new us({
      roughness: 0.95,
      transparent: true,
      depthWrite: false,
      side: xs,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
    });
    const a = dn("fade", 1);
    const i = dn("unroll", 1);
    const r = new Kt();
    const c = E(r).onObjectUpdate(({ object: $ }) => {
      const G = $.userData.house;
      return r.set(
        (G == null ? undefined : G[0]) ?? 0,
        (G == null ? undefined : G[1]) ?? 0,
      );
    });
    const l = vt("plan", "vec2");
    const h = l.div(e);
    const d = Gt(t, h).level(F(0));
    const u = d.x;
    const f = d.y;
    const m = d.z;
    const p = le(ge(h.mul(s)), 0, s - 1);
    const w = xi(t, ja(wn(p.x), wn(p.y))).w;
    const g = ce(Os(l));
    const y = Fn(U(l.div(3.1), 1.7))
      .mul(0.5)
      .add(0.5);
    const M = Fn(U(l.div(0.9), 4.2))
      .mul(0.5)
      .add(0.5);
    const b = N(
      U(...ns("#4b6a22")),
      U(...ns("#6f8530")),
      y.mul(0.7).add(M.mul(0.3)),
    );
    const A = U(...ns("#33461a"));
    let v = N(b, A, R(-9, 0, u));
    const k = ge(w.sub(1).div(64));
    const z = w.sub(1).sub(k.mul(64)).div(64).mul(Math.PI);
    let S = U(...ns(fr.fallow));
    let I = F(1);
    $a.forEach(($, G) => {
      var J;
      S = et(k.equal(G), U(...ns(fr[$] ?? "#8a9a5a")), S);
      const V = ((J = Jo[$]) == null ? undefined : J.rows) || 2.5;
      I = et(k.equal(G), F(Math.max(0.6, V)), I);
    });
    S = S.mul(this.fieldTone);
    const T = pe(l, kt(Ut(z).negate(), aa(z)));
    const P = Bt(T.div(I));
    const j = R(0, 0.25, is(P.sub(0.5)).mul(2).oneMinus()).mul(
      F(1).sub(R(0.2, 0.6, g.div(I))),
    );
    const H = N(
      S.mul(0.62),
      S.mul(N(0.85, 1.08, M)),
      j.oneMinus().mul(0.7).add(0.3),
    );
    const L = ce(l.sub(c));
    const C = i.mul(e * 0.75);
    const q = R(C.add(6), C.sub(6), L);
    const O = R(0.4, -0.4, m)
      .mul(et(w.greaterThan(0.5), F(1), F(0)))
      .mul(q);
    v = N(v, N(U(...ns("#6b5236")), H, R(-0.2, -1.2, m)), O);
    const D = N(U(...ns("#8a6844")), U(...ns("#9c7c58")), M);
    const B = R(0.35, -0.35, f.add(y.sub(0.5).mul(0.6))).mul(q);
    v = N(v, D, B);
    n.colorNode = v;
    n.opacityNode = B.max(O)
      .mul(R(2, -3, u))
      .mul(a);
    return n;
  }
  patchFieldMaterials(t, e, s = Vn) {
    const n = dn("fade", 1);
    const a = dn("unroll", 1);
    const i = new Kt();
    const r = E(i).onObjectUpdate(({ object: k }) => {
      const z = k.userData.house;
      return i.set(
        (z == null ? undefined : z[0]) ?? 0,
        (z == null ? undefined : z[1]) ?? 0,
      );
    });
    const c = vt("plan", "vec2");
    const l = c.div(e);
    const h = Gt(t, l).level(F(0));
    const d = h.x;
    const u = h.z;
    const f = le(ge(l.mul(s)), 0, s - 1);
    const m = xi(t, ja(wn(f.x), wn(f.y))).w;
    const p = ge(m.sub(1).div(64));
    let w = U(...ns(mr.fallow));
    let g = U(0.5, 0.3 / Ua, 0.5);
    $a.forEach((k, z) => {
      var T;
      w = et(p.equal(z), U(...ns(mr[k] ?? "#5d7a3a")), w);
      const S = pr.has(z);
      const I = S
        ? k === "pasture"
          ? 0.4
          : 0.3
        : (((T = Jo[k]) == null ? undefined : T.height) ?? 1);
      g = et(
        p.equal(z),
        U(k === "fallow" ? 0.5 : 1, Math.min(1, I / Ua), S ? 0.5 : 1),
        g,
      );
    });
    const y = ce(c.sub(r));
    const M = a.mul(e * 0.75);
    const b = R(M.add(6), M.sub(6), y);
    const A = R(-0.3, -1.1, u)
      .mul(et(m.greaterThan(0.5), F(1), F(0)))
      .mul(b)
      .mul(R(2, -3, d))
      .mul(n);
    const v = (k) => {
      const z = new so({
        fog: false,
        transparent: true,
        depthWrite: false,
        side: xs,
      });
      z.colorNode = k;
      z.opacityNode = A;
      z.toneMapped = false;
      return z;
    };
    return [v(Rs(W(w, U(0)), U(1 / 2.2))), v(g)];
  }
  fieldPatches() {
    const t = [];
    for (const e of this.steads.values()) {
      const s = e.patch;
      if (!e.group.visible || s == null || !s.visible) {
        continue;
      }
      let n = s.userData.fields;
      if (!n) {
        n = this.patchFieldMaterials(s.userData.tile, e.metres ?? $e, e.tileN);
        s.userData.fields = n;
      }
      t.push({
        mesh: s,
        colour: n[0],
        stands: n[1],
      });
    }
    return t;
  }
  buildingMaterials() {
    const t = (e) => {
      const s = new us({
        side: xs,
        roughness: 0.85,
      });
      const n = dn("age", 1000000000);
      const a = vt("parts", "vec2");
      const i = F(_t.first).add(a.x.mul(_t.each));
      const r = n.sub(i).div(_t.rise).mul(14);
      const c = Nt(vt("normal", "vec3"));
      const l = Sd(
        vt("color", "vec3"),
        c,
        vt("position", "vec3"),
        this.toSun,
        this.toSun.y,
      );
      s.colorNode = l.albedo.mul(N(0.75, 1, l.direct)).mul(1.6);
      s.aoNode = l.ambient;
      s.roughnessNode = N(F(0.85), F(0.35), l.shine.clamp(0, 1));
      const h = U(1, 0.58, 0.26).mul(
        vt("glow", "float").mul(this.night).mul(2.2),
      );
      if (e) {
        const d = R(0.6, 0, r.sub(a.y)).mul(R(-0.1, 0.2, r.sub(a.y)));
        s.emissiveNode = h.add(U(1, 0.7, 0.4).mul(d.mul(0.8)));
        s.maskNode = r.sub(a.y).add(Kr(Yr.xy).mul(0.5)).greaterThan(0.25);
      } else {
        s.emissiveNode = h;
      }
      return s;
    };
    return {
      material: t(false),
      growing: t(true),
    };
  }
  dispose() {
    this.worker.terminate();
    for (const t of [...this.steads.values()]) {
      this.drop(t);
    }
    for (const t of this.treeMeshes) {
      if (t) {
        t.geometry.dispose();
        t.material.dispose();
        t.dispose();
      }
    }
    this.buildingsMaterial.dispose();
    this.growingMaterial.dispose();
    this.seedMaterial.dispose();
    this.sphere.dispose();
  }
}
function Pd(o) {
  const t = Vs + 1;
  const e = o.plan.size;
  const s = (n, a) => {
    const i = Math.min(t - 1.001, Math.max(0, (n / e) * Vs));
    const r = Math.min(t - 1.001, Math.max(0, (a / e) * Vs));
    const c = Math.floor(i);
    const l = Math.floor(r);
    const h = i - c;
    const d = r - l;
    const u = o.heights;
    const f = u[l * t + c] * (1 - h) + u[l * t + c + 1] * h;
    const m = u[(l + 1) * t + c] * (1 - h) + u[(l + 1) * t + c + 1] * h;
    return f * (1 - d) + m * d;
  };
  return vc(o.plan, s, 0);
}
function br(o) {
  const t = Math.min(1, Math.max(0, o));
  return t * t * (3 - t * 2);
}
function xr(o) {
  if (o <= 0) {
    return 0;
  } else if (o >= 1) {
    return 1;
  } else {
    return 1 - Math.cos(o * Math.PI * 1.5) * Math.exp(-o * 4.5);
  }
}
function Fd(o, t, e) {
  const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
  return s * s * (3 - s * 2);
}
function Ed(o, t, e, s, n = Vn) {
  const a = (p) => Math.min(n - 1.001, Math.max(0, (p / s) * n - 0.5));
  const i = a(t);
  const r = a(e);
  const c = Math.floor(i);
  const l = Math.floor(r);
  const h = i - c;
  const d = r - l;
  const u = (p, w) => o[(w * n + p) * 4];
  const f = u(c, l) + (u(c + 1, l) - u(c, l)) * h;
  const m = u(c, l + 1) + (u(c + 1, l + 1) - u(c, l + 1)) * h;
  return f + (m - f) * d;
}
function dn(o, t) {
  return E(0, "float").onObjectUpdate(({ object: e }) => e.userData[o] ?? t);
}
function kr(o) {
  return Math.min(3, 0.6 + o * 0.12);
}
const jd = () =>
  new Worker(new URL("./steads.worker-BNFU3XYK.js", import.meta.url), {
    type: "module",
  });
const Ac = {
  front: 15,
  setback: 4,
  square: 24,
  squareFrom: 1.8,
  stallsFrom: 2.1,
  sideFrom: 2.6,
  sideEvery: 7,
  sideLongest: 170,
  sideShortest: 30,
  laneShortest: 70,
  sideGrade: 0.16,
  sideFade: 0.8,
  sideSquare: 0.6,
  sideApart: 45,
  thresholdLow: 0.35,
  thresholdSpread: 2.4,
  green: 22,
  market: 30,
  stallsMost: 9,
  core: 0.3,
  edge: 0.5,
  shops: 0.5,
  terraces: 0.35,
  workshops: 0.45,
  gardens: 0.5,
  yardTrees: 0.55,
};
function Pt(...o) {
  let t = 2166136261;
  for (const e of o) {
    t = Math.imul(t ^ (e | 0), 16777619);
    t ^= t >>> 15;
    t = Math.imul(t, 739982445);
    t ^= t >>> 12;
  }
  return t >>> 0;
}
const Rt = (o) => (o & 16777215) / 16777215;
function Hd(o) {
  let t = 2166136261;
  for (let e = 0; e < o.length; e++) {
    t = Math.imul(t ^ o.charCodeAt(e), 16777619);
  }
  return (t >>> 0) & 2147483647;
}
const ka = (o) => (o.name ? Hd(o.name) : o.id);
const Rd = (o) => o.name ?? String(o.id);
function vr(o, t) {
  const e = [];
  let s = t / 2;
  let n = 0;
  for (let a = 1; a < o.length; a++) {
    const [i, r] = o[a - 1];
    const [c, l] = o[a];
    const h = Math.hypot(c - i, l - r);
    if (h < 0.000001) {
      continue;
    }
    const d = [(c - i) / h, (l - r) / h];
    let u = s;
    while (u <= h) {
      e.push({
        at: [i + d[0] * u, r + d[1] * u],
        dir: d,
        s: n + u,
      });
      u += t;
    }
    s = u - h;
    n += h;
  }
  return e;
}
function Ks(o, t, e) {
  const s = e[0] - t[0];
  const n = e[1] - t[1];
  const a = s * s + n * n;
  const i =
    a > 0
      ? Math.max(0, Math.min(1, ((o[0] - t[0]) * s + (o[1] - t[1]) * n) / a))
      : 0;
  return Math.hypot(t[0] + s * i - o[0], t[1] + n * i - o[1]);
}
function Qo(o) {
  let t = Infinity;
  let e = Infinity;
  let s = -Infinity;
  let n = -Infinity;
  for (const [i, r] of o.points) {
    t = Math.min(t, i);
    e = Math.min(e, r);
    s = Math.max(s, i);
    n = Math.max(n, r);
  }
  const a = o.half;
  return [t - a, e - a, s + a, n + a];
}
function Sn(o, t, e, s = Infinity) {
  let n = {
    at: t.points[0],
    dir: [1, 0],
    d: Infinity,
  };
  if (
    e &&
    (o[0] < e[0] - s || o[1] < e[1] - s || o[0] > e[2] + s || o[1] > e[3] + s)
  ) {
    return n;
  }
  for (let a = 1; a < t.points.length; a++) {
    const i = t.points[a - 1];
    const r = t.points[a];
    const c = r[0] - i[0];
    const l = r[1] - i[1];
    const h = c * c + l * l;
    if (h < 1e-9) {
      continue;
    }
    const d = Math.max(
      0,
      Math.min(1, ((o[0] - i[0]) * c + (o[1] - i[1]) * l) / h),
    );
    const u = [i[0] + c * d, i[1] + l * d];
    const f = Math.hypot(u[0] - o[0], u[1] - o[1]);
    if (f < n.d) {
      const m = Math.sqrt(h);
      n = {
        at: u,
        dir: [c / m, l / m],
        d: f,
      };
    }
  }
  return n;
}
function Mn(o, t, e, s) {
  const n = Math.cos(t);
  const a = Math.sin(t);
  const i = (r, c) => [o[0] + c * n - r * a, o[1] + c * a + r * n];
  return [
    i(-e / 2, -s / 2),
    i(-e / 2, s / 2),
    i(e / 2, s / 2),
    i(e / 2, -s / 2),
  ];
}
function js(o) {
  var r;
  var c;
  var l;
  var h;
  const t = ((r = o.veranda) == null ? undefined : r.depth) ?? 0;
  const e = Math.min(0.6, o.roof.overhang);
  const s = o.width + ((c = o.veranda) != null && c.wrap ? t * 2 : 0) + e * 2;
  const n = o.depth + t * ((l = o.veranda) != null && l.wrap ? 2 : 1) + e * 2;
  const a = (h = o.veranda) != null && h.wrap ? 0 : t / 2;
  const i = [o.at[0] + Math.cos(o.angle) * a, o.at[1] + Math.sin(o.angle) * a];
  return Mn(i, o.angle, s, n);
}
function bn(o, t) {
  for (const e of [o, t]) {
    for (let s = 0; s < e.length; s++) {
      const n = e[s];
      const a = e[(s + 1) % e.length];
      const i = a[1] - n[1];
      const r = n[0] - a[0];
      let c = Infinity;
      let l = -Infinity;
      for (const [u, f] of o) {
        const m = u * i + f * r;
        c = Math.min(c, m);
        l = Math.max(l, m);
      }
      let h = Infinity;
      let d = -Infinity;
      for (const [u, f] of t) {
        const m = u * i + f * r;
        h = Math.min(h, m);
        d = Math.max(d, m);
      }
      if (l <= h || d <= c) {
        return false;
      }
    }
  }
  return true;
}
function Od(o, t, e, s) {
  const n = (a, i, r) =>
    (i[0] - a[0]) * (r[1] - a[1]) - (i[1] - a[1]) * (r[0] - a[0]);
  if (n(o, t, e) * n(o, t, s) < 0 && n(e, s, o) * n(e, s, t) < 0) {
    return 0;
  } else {
    return Math.min(Ks(o, e, s), Ks(t, e, s), Ks(e, o, t), Ks(s, o, t));
  }
}
function ta(o, t) {
  let e = 0;
  for (let s = 0; s < t.length; s++) {
    const n = t[s];
    const a = t[(s + 1) % t.length];
    const i = (a[0] - n[0]) * (o[1] - n[1]) - (a[1] - n[1]) * (o[0] - n[0]);
    if (i !== 0) {
      if (e === 0) {
        e = Math.sign(i);
      } else if (Math.sign(i) !== e) {
        return false;
      }
    }
  }
  return true;
}
class Sc {
  constructor(t) {
    x(this, "cell", 32);
    x(this, "cells", new Map());
    x(this, "ends");
    x(this, "of");
    x(this, "seen");
    x(this, "query", 0);
    x(this, "streets");
    x(this, "most", 0);
    x(this, "a", [0, 0]);
    x(this, "b", [0, 0]);
    this.streets = t;
    let e = 0;
    for (const n of t) {
      e += Math.max(0, n.points.length - 1);
    }
    this.ends = new Float64Array(e * 4);
    this.of = new Int32Array(e);
    this.seen = new Int32Array(e);
    let s = 0;
    t.forEach((n, a) => {
      this.most = Math.max(this.most, n.half);
      const i = n.points;
      for (let r = 1; r < i.length; r++) {
        const [c, l] = i[r - 1];
        const [h, d] = i[r];
        this.ends.set([c, l, h, d], s * 4);
        this.of[s] = a;
        const u = Math.floor(Math.min(c, h) / this.cell);
        const f = Math.floor(Math.max(c, h) / this.cell);
        const m = Math.floor(Math.min(l, d) / this.cell);
        const p = Math.floor(Math.max(l, d) / this.cell);
        for (let w = m; w <= p; w++) {
          for (let g = u; g <= f; g++) {
            const y = this.key(g, w);
            const M = this.cells.get(y);
            if (M) {
              M.push(s);
            } else {
              this.cells.set(y, [s]);
            }
          }
        }
        s++;
      }
    });
  }
  key(t, e) {
    return (t + 32768) * 65536 + (e + 32768);
  }
  each(t, e, s, n, a) {
    const i = this.cell;
    const r = ++this.query;
    const c = this.ends;
    for (let l = Math.floor(e / i); l <= Math.floor(n / i); l++) {
      for (let h = Math.floor(t / i); h <= Math.floor(s / i); h++) {
        const d = this.cells.get(this.key(h, l));
        if (d) {
          for (const u of d) {
            if (this.seen[u] === r) {
              continue;
            }
            this.seen[u] = r;
            const f = u * 4;
            if (
              !(Math.max(c[f], c[f + 2]) < t) &&
              !(Math.min(c[f], c[f + 2]) > s) &&
              !(Math.max(c[f + 1], c[f + 3]) < e) &&
              !(Math.min(c[f + 1], c[f + 3]) > n)
            ) {
              a(u);
            }
          }
        }
      }
    }
  }
  seg(t) {
    const e = this.ends;
    const s = t * 4;
    this.a[0] = e[s];
    this.a[1] = e[s + 1];
    this.b[0] = e[s + 2];
    this.b[1] = e[s + 3];
  }
  edge(t, e, s = -1) {
    let n = Infinity;
    const a = e + this.most;
    this.each(t[0] - a, t[1] - a, t[0] + a, t[1] + a, (i) => {
      const r = this.of[i];
      if (r === s) {
        return;
      }
      this.seg(i);
      const c = Ks(t, this.a, this.b) - this.streets[r].half;
      if (c < n) {
        n = c;
      }
    });
    return n;
  }
  clear(t, e) {
    const [s, n, a, i] = Ga(t);
    const r = e + this.most;
    let c = Infinity;
    this.each(s - r, n - r, a + r, i + r, (l) => {
      const h = this.streets[this.of[l]].half;
      this.seg(l);
      if (ta(this.a, t) || ta(this.b, t)) {
        c = Math.min(c, -h);
        return;
      }
      for (let d = 0; d < t.length; d++) {
        const u = Od(this.a, this.b, t[d], t[(d + 1) % t.length]) - h;
        if (u < c) {
          c = u;
        }
      }
    });
    return c;
  }
}
class Ld {
  constructor() {
    x(this, "cell", 24);
    x(this, "cells", new Map());
    x(this, "polys", []);
    x(this, "boxes", []);
  }
  add(t) {
    const e = Ga(t);
    const s = this.polys.length;
    this.polys.push(t);
    this.boxes.push(e);
    this.cellsOf(e, (n) => {
      const a = this.cells.get(n);
      if (a) {
        a.push(s);
      } else {
        this.cells.set(n, [s]);
      }
    });
  }
  hits(t) {
    const e = Ga(t);
    let s = false;
    this.cellsOf(e, (n) => {
      if (!s) {
        for (const a of this.cells.get(n) ?? []) {
          const i = this.boxes[a];
          if (
            !(i[2] <= e[0]) &&
            !(i[0] >= e[2]) &&
            !(i[3] <= e[1]) &&
            !(i[1] >= e[3]) &&
            bn(t, this.polys[a])
          ) {
            s = true;
            return;
          }
        }
      }
    });
    return s;
  }
  cellsOf(t, e) {
    const s = this.cell;
    for (let n = Math.floor(t[1] / s); n <= Math.floor(t[3] / s); n++) {
      for (let a = Math.floor(t[0] / s); a <= Math.floor(t[2] / s); a++) {
        e((a + 32768) * 65536 + (n + 32768));
      }
    }
  }
}
function Ga(o) {
  let t = Infinity;
  let e = Infinity;
  let s = -Infinity;
  let n = -Infinity;
  for (const [a, i] of o) {
    t = Math.min(t, a);
    e = Math.min(e, i);
    s = Math.max(s, a);
    n = Math.max(n, i);
  }
  return [t, e, s, n];
}
function Nd(o, t) {
  if (o < 1.5) {
    if (t < 0.6) {
      return "house";
    } else if (t < 0.78) {
      return "verandaHouse";
    } else if (t < 0.88) {
      return "granary";
    } else if (t < 0.97) {
      return "cookhouse";
    } else {
      return "shrine";
    }
  } else if (o < 2.4) {
    if (t < 0.4) {
      return "house";
    } else if (t < 0.62) {
      return "verandaHouse";
    } else if (t < 0.82) {
      return "store";
    } else if (t < 0.9) {
      return "cookhouse";
    } else if (t < 0.96) {
      return "shelter";
    } else {
      return "longhouse";
    }
  } else if (t < 0.36) {
    return "store";
  } else if (t < 0.66) {
    return "verandaHouse";
  } else if (t < 0.88) {
    return "house";
  } else if (t < 0.95) {
    return "longhouse";
  } else {
    return "mill";
  }
}
function Cd(o) {
  switch (o) {
    case "store":
      return "shop";
    case "cookhouse":
    case "shelter":
      return "work";
    case "granary":
      return "store";
    case "mill":
      return "mill";
    case "shrine":
      return "civic";
    default:
      return "home";
  }
}
function Bd(o, t) {
  if (o) {
    if (t < 0.34) {
      return "house";
    } else if (t < 0.74) {
      return "verandaHouse";
    } else if (t < 0.9) {
      return "stiltHouse";
    } else {
      return "longhouse";
    }
  } else if (t < 0.46) {
    return "house";
  } else if (t < 0.68) {
    return "verandaHouse";
  } else if (t < 0.86) {
    return "stiltHouse";
  } else {
    return "longhouse";
  }
}
const Ar = ["pressShed", "smokehouse", "dryingPatio", "kiln", "pressShed"];
function qd(o, t, e, s, n) {
  const a = t.kind === "town";
  if (e < o.core) {
    if (s < o.shops) {
      return "shop";
    } else if (a && s < o.shops + (1 - o.shops) * o.terraces * 1.4) {
      return "terrace";
    } else if (s > 0.94) {
      return "work";
    } else {
      return "home";
    }
  }
  if (e < o.edge) {
    if (a) {
      if (s < o.terraces * 0.45) {
        return "terrace";
      } else if (s < o.terraces * 0.45 + o.shops * 0.3) {
        return "shop";
      } else if (s > 1 - o.workshops * 0.2) {
        return "work";
      } else {
        return "home";
      }
    } else if (s < o.shops * 0.12) {
      return "shop";
    } else if (s > 1 - o.workshops * 0.15) {
      return "work";
    } else if (s > 1 - o.workshops * 0.25) {
      return "store";
    } else {
      return "home";
    }
  }
  if (n && a && s < 0.5) {
    return "mill";
  }
  const i = o.workshops * (a ? 1 : 0.4);
  if (s < i * 0.55) {
    return "work";
  } else if (s < i) {
    return "store";
  } else {
    return "home";
  }
}
function Gs(o, t, e, s, n, a, i, r) {
  const c = Qe[o].design(t);
  if (c.plan !== "rect") {
    c.plan = "rect";
  }
  const l = n - 2.5;
  if (c.width > l) {
    const u = l / c.width;
    c.width *= u;
    c.depth = Math.max(3, c.depth * Math.max(u, 0.8));
  }
  if (i > 1.6 && c.roof.cover === "thatch" && t.next() < (i - 1.4) * 0.45) {
    c.roof = {
      ...c.roof,
      cover: "tin",
      form: c.roof.form === "cone" ? "hip" : c.roof.form,
    };
  }
  if (c.roof.form === "cone") {
    c.roof = {
      ...c.roof,
      form: "hip",
    };
  }
  const h =
    c.base.kind === "stilts"
      ? c.base
      : {
          kind: "ground",
          height: 0,
        };
  const d = h.kind === "stilts" ? a + h.height : a + 0.2;
  return {
    ...c,
    base: h,
    id: r,
    at: e,
    angle: s,
    floor: d,
  };
}
function _a(o, t) {
  o.floor = o.base.kind === "stilts" ? t + o.base.height : t + 0.2;
  return o;
}
function Dd(o, t, e, s) {
  return {
    ...Qe.store.design(o),
    id: s,
    width: Math.min(t - 2.5, o.range(7, 11.5)),
    depth: o.range(5.5, 7.5),
    wall: o.range(2.6, 3.1),
    walls: o.next() < 0.7 ? "plank" : "clay",
    roof: {
      form: o.next() < 0.55 ? "gable" : "hip",
      cover: e || o.next() < 0.5 ? "tin" : "thatch",
      rise: o.range(1.2, 1.7),
      overhang: 0.5,
    },
    veranda: {
      depth: o.range(1.6, 2.2),
      wrap: false,
    },
    lantern: true,
    features: ["shutters"],
    base: {
      kind: "ground",
      height: 0,
    },
  };
}
function Ud(o, t, e) {
  return {
    ...Qe.verandaHouse.design(o),
    id: e,
    role: "accent",
    width: t - 3,
    depth: o.range(8, 9.5),
    wall: 3,
    roof: {
      form: "hip",
      cover: "tin",
      rise: 2.3,
      overhang: 0.6,
    },
    veranda: {
      depth: 2.2,
      wrap: false,
    },
    smoke: true,
    lantern: true,
    features: ["steps", "shutters"],
  };
}
function $d(o, t, e) {
  return {
    ...Qe.store.design(o),
    id: e,
    width: t - 2.5,
    depth: o.range(8, 10),
    wall: o.range(3, 3.6),
    walls: "plank",
    roof: {
      form: "gable",
      cover: "tin",
      rise: 1.8,
      overhang: 0.5,
    },
    veranda: {
      depth: 0,
      wrap: false,
    },
    base: {
      kind: "ground",
      height: 0,
    },
  };
}
function Gd(o, t, e, s) {
  return {
    ...Qe.house.design(o),
    id: s,
    width: t,
    depth: e,
    wall: o.range(2.6, 3),
    walls: o.next() < 0.5 ? "clay" : "plank",
    roof: {
      form: "gable",
      cover: o.next() < 0.75 ? "tin" : "thatch",
      rise: o.range(1.6, 2.2),
      overhang: 0.3,
    },
    veranda: {
      depth: o.next() < 0.5 ? 1.2 : 0,
      wrap: false,
    },
    base: {
      kind: "ground",
      height: 0,
    },
    lantern: o.next() < 0.5,
  };
}
const Kn = (o, t, e, s) =>
  _a(
    {
      ...o,
      at: t,
      angle: e,
      floor: 0,
    },
    s,
  );
const Sr = ["banana", "papaya", "citrus", "mango", "banana", "coconut"];
const _d = (o) => {
  var t;
  var e;
  return (
    o.depth / 2 +
    (((t = o.veranda) == null ? undefined : t.depth) ?? 0) *
      ((e = o.veranda) != null && e.wrap, 1) +
    Math.min(0.6, o.roof.overhang)
  );
};
function fn(o, t, e, s, n, a) {
  for (const [i, r] of s) {
    const c = [t[0] + Math.cos(i) * r, t[1] + Math.sin(i) * r];
    const l = Kn(n, c, i + Math.PI, o.height(c[0], c[1]));
    const h = js(l);
    if (
      !h.some(([d, u]) => Math.hypot(d - t[0], u - t[1]) > e + 4) &&
      o.free(c[0], c[1]) &&
      !(o.index.clear(h, 3) < 1.5) &&
      !a.some((d) => bn(h, d))
    ) {
      a.push(h);
      return l;
    }
  }
  return null;
}
const We = (o, t, e, s) => ({
  kind: o,
  at: t,
  angle: e,
  size: s,
  afloat: false,
  shows: "yard",
});
function Wd(o, t, e, s, n) {
  const a = s.kind === "town";
  const i = a ? t.market : t.green;
  const r = `${a ? "mk" : "gr"}${Math.round(s.at[0])},${Math.round(s.at[1])}`;
  const c = new Rn(Pt(e, Math.round(s.at[0]), Math.round(s.at[1]), 7));
  let l = 0;
  let h = Infinity;
  for (const k of n) {
    const z = Sn(s.at, k);
    if (z.d < h) {
      h = z.d;
      l = Math.atan2(z.dir[1], z.dir[0]);
    }
  }
  const d = Math.floor(c.next() * 4);
  const u = (k) => l + Math.PI / 4 + ((d + k) % 4) * (Math.PI / 2);
  const f = (k, z) => [0, 1, 2, 3].map((S) => [u(k + S), z]);
  const m = (k) => i - _d(k) - 1;
  const p = [];
  const w = [];
  const g = [];
  const y = [];
  const M = [];
  const b = (k) => {
    if (k) {
      w.push(k);
    }
    return k;
  };
  if (a) {
    const k = {
      ...Qe.longhouse.design(c.fork("hall")),
      id: `${r}hall`,
      role: "accent",
      width: c.range(12, 14),
      depth: c.range(7.5, 8.5),
      wall: 3.2,
      walls: "clay",
      base: {
        kind: "ground",
        height: 0,
      },
      roof: {
        form: "hip",
        cover: "tin",
        rise: 2.8,
        overhang: 0.7,
      },
      veranda: {
        depth: 1.8,
        wrap: false,
      },
      lantern: true,
      features: ["steps", "shutters"],
    };
    b(fn(o, s.at, i, f(0, m(k)), k, p));
    const z = c.range(8, 9.5);
    const S = {
      ...Qe.roundhouse.design(c.fork("temple")),
      id: `${r}temple`,
      role: "accent",
      plan: "round",
      width: z,
      depth: z,
      wall: 3,
      walls: "clay",
      base: {
        kind: "ground",
        height: 0,
      },
      roof: {
        form: "cone",
        cover: c.next() < 0.5 ? "plank" : "thatch",
        rise: z * 0.7,
        overhang: 0.9,
      },
      veranda: {
        depth: 0,
        wrap: false,
      },
      smoke: false,
      lantern: true,
    };
    b(fn(o, s.at, i, f(2, m(S)), S, p));
  } else {
    const k = {
      ...Qe.longhouse.design(c.fork("meeting")),
      id: `${r}meeting`,
      role: "accent",
      width: c.range(10, 11.5),
      depth: c.range(5.8, 6.6),
      wall: 2.6,
      walls: "open",
      base: {
        kind: "ground",
        height: 0,
      },
      roof: {
        form: "gable",
        cover: "thatch",
        rise: 3.4,
        overhang: 0.9,
      },
      veranda: {
        depth: 0,
        wrap: false,
      },
      lantern: true,
      features: [],
    };
    b(fn(o, s.at, i, f(0, m(k)), k, p));
  }
  const A = b(
    fn(
      o,
      s.at,
      i,
      [...f(1, i * 0.36), ...f(1, i * 0.55)],
      {
        ...Qe.kiln.design(c.fork("well")),
        id: `${r}well`,
        role: "accent",
        plan: "round",
        width: 2,
        depth: 2,
        wall: 0.85,
        walls: "clay",
        roof: {
          form: "none",
          cover: "plank",
          rise: 0,
          overhang: 0,
        },
        smoke: false,
        shows: "clearing",
      },
      p,
    ),
  );
  if (A) {
    const k = [
      A.at[0] + Math.cos(A.angle + Math.PI / 2) * 1.8,
      A.at[1] + Math.sin(A.angle + Math.PI / 2) * 1.8,
    ];
    y.push(We("waterJar", k, 0, [0.6, 0.6, 0.8]));
  }
  for (const [k, z] of [...f(3, i * 0.45), ...f(3, i * 0.3)]) {
    const S = [s.at[0] + Math.cos(k) * z, s.at[1] + Math.sin(k) * z];
    if (
      !(o.index.edge(S, 6) < 3.5) &&
      !!o.free(S[0], S[1]) &&
      !p.some((I) => ta(S, I))
    ) {
      M.push({
        kind: "shade",
        at: S,
        height: c.range(16, 22),
        crown: c.range(6, 8),
        shows: "clearing",
      });
      p.push(Mn(S, 0, 2.5, 2.5));
      b(
        fn(
          o,
          s.at,
          i,
          [
            [k + 0.35, z + 3],
            [k - 0.35, z + 3],
            [k, z + 4],
          ],
          {
            ...Qe.shrine.design(c.fork("shrine")),
            id: `${r}shrine`,
          },
          p,
        ),
      );
      break;
    }
  }
  if (a) {
    const k = Math.max(0, Math.round(t.stallsMost));
    const z = [];
    for (let S = 0; S < 4; S++) {
      for (const I of [0.42, 0.7]) {
        for (const T of [-0.3, 0, 0.3]) {
          z.push([u(S) + T / I, i * I]);
        }
      }
    }
    for (let S = 0; S < z.length && g.length < k; S++) {
      const I = Qe.shelter.design(c.fork(`stall${S}`));
      const T = fn(
        o,
        s.at,
        i,
        [z[S]],
        {
          ...I,
          id: `${r}s${S}`,
          width: c.range(3.6, 4.6),
          depth: c.range(2.6, 3.2),
          roof: {
            ...I.roof,
            overhang: 0.3,
          },
        },
        p,
      );
      if (T) {
        g.push(T);
      }
    }
  }
  const v = a ? 8 : 6;
  for (let k = 0; k < v; k++) {
    const z = u(0) + ((k + 0.5) / v) * Math.PI * 2;
    const S = i * 0.86;
    const I = [s.at[0] + Math.cos(z) * S, s.at[1] + Math.sin(z) * S];
    if (!(o.index.edge(I, 4) < 1.5) && !p.some((T) => ta(I, T))) {
      y.push(
        k % 2
          ? We("bench", I, z + Math.PI / 2, [2, 0.5, 0.5])
          : We("lantern", I, 0, [0.3, 0.3, 2.4]),
      );
    }
  }
  return {
    key: r,
    kind: a ? "market" : "green",
    at: s.at,
    radius: i,
    trees: M,
    stalls: g,
    marks: w,
    props: y,
  };
}
function Vd(o, t, e, s, n) {
  const a = `sq${Math.round(s[0])},${Math.round(s[1])}`;
  const i = new Rn(Pt(e, Math.round(s[0]), Math.round(s[1])));
  const r = t.square * (n > 2.5 ? 1.15 : 1);
  const c = [
    {
      kind: "shade",
      at: [s[0] + i.range(-3, 3), s[1] + i.range(-3, 3)],
      height: i.range(16, 22),
      crown: i.range(6, 8),
      shows: "clearing",
    },
  ];
  const l = [];
  if (n > t.stallsFrom) {
    const d = n > 2.6 ? 6 : 4;
    for (let u = 0; u < d; u++) {
      const f = (u / d) * Math.PI * 2 + i.range(-0.2, 0.2);
      const m = r * 0.62;
      const p = [s[0] + Math.cos(f) * m, s[1] + Math.sin(f) * m];
      const w = Gs(
        "shelter",
        i.fork(`stall${u}`),
        p,
        f + Math.PI,
        7,
        o.height(p[0], p[1]),
        n,
        `${a}s${u}`,
      );
      if (o.free(p[0], p[1])) {
        if (!(o.index.clear(js(w), 3) < 1.5)) {
          l.push(w);
        }
      }
    }
  }
  const h = [
    We("rainTank", [s[0] + 5, s[1] - 4], 0, [1.4, 1.4, 1.8]),
    We("bench", [s[0] - 4, s[1] + 3], 0.6, [2, 0.5, 0.5]),
    We("lantern", [s[0] + 2, s[1] + 6], 0, [0.3, 0.3, 2.2]),
  ].filter((d) => o.index.edge(d.at, 4) > 1);
  return {
    key: a,
    kind: "junction",
    at: s,
    radius: r,
    trees: c,
    stalls: l,
    marks: [],
    props: h,
  };
}
function zr(o) {
  const {
    seed: t,
    streets: e,
    junctions: s,
    density: n,
    height: a,
    free: i,
  } = o;
  const r = o.lie ?? a;
  const c = o.water ?? (() => false);
  const l = o.within ?? (() => true);
  const h = (o.places ?? []).filter((P) => l(P.at[0], P.at[1]));
  const d = {
    ...Ac,
    ...o.options,
  };
  const u = d.front;
  const f = d.setback;
  const m = new Sc(e);
  const p = e.map(Qo);
  const w = {
    index: m,
    free: i,
    height: a,
  };
  const g = [];
  const y = [];
  const M = [];
  for (const P of h) {
    y.push(Wd(w, d, t, P, e));
  }
  for (const P of s) {
    if (!l(P[0], P[1])) {
      continue;
    }
    const j = n(P[0], P[1]);
    if (
      !(j < d.squareFrom) &&
      !y.some(
        (H) =>
          Math.hypot(P[0] - H.at[0], P[1] - H.at[1]) <
          H.radius + (H.kind === "junction" ? 12 : 60),
      )
    ) {
      y.push(Vd(w, d, t, P, j));
    }
  }
  const b = (P, j) =>
    y.some((H) => Math.hypot(P[0] - H.at[0], P[1] - H.at[1]) < H.radius + j);
  const A = 4;
  const v = [];
  const k = [];
  const z = e.filter((P) => {
    var j;
    return P.side && ((j = P.name) == null || !j.startsWith("ss"));
  });
  for (const P of e) {
    if (P.side) {
      continue;
    }
    vr(P.points, u).forEach(({ at: H, dir: L }, C) => {
      const q = C + (P.first ?? 0);
      if (q % d.sideEvery === Math.floor(d.sideEvery / 2)) {
        for (const O of [-1, 1]) {
          const D = `ss${ka(P)}.${q}.${O}`;
          const B = Pt(t, ka(P), q, O, 3);
          if (Rt(B) > 0.6 || !l(H[0], H[1]) || n(H[0], H[1]) < d.sideFrom) {
            continue;
          }
          const $ = [-L[1] * O, L[0] * O];
          const G = [H[0] + $[0] * P.half, H[1] + $[1] * P.half];
          const V = [];
          e.forEach((ot, lt) => {
            if (ot.id !== P.id && ot.name !== D) {
              V.push({
                s: ot,
                box: p[lt],
              });
            }
          });
          v.forEach((ot, lt) =>
            V.push({
              s: ot,
              box: k[lt],
            }),
          );
          let J = G;
          let Q = false;
          let Y = false;
          let ct = r(G[0], G[1]);
          for (let ot = A; ot <= d.sideLongest; ot += A) {
            const lt = [G[0] + $[0] * ot, G[1] + $[1] * ot];
            let xt = null;
            for (const { s: Ht, box: gt } of V) {
              const he = Sn(lt, Ht, gt, 1);
              if (he.d < Ht.half + 1) {
                xt = he;
                break;
              }
            }
            if (xt) {
              Y = Math.abs($[0] * xt.dir[0] + $[1] * xt.dir[1]) > d.sideSquare;
              J = xt.at;
              Q = true;
              break;
            }
            const pt = r(lt[0], lt[1]);
            if (
              !i(lt[0], lt[1]) ||
              b(lt, 6) ||
              n(lt[0], lt[1]) < d.sideFrom - d.sideFade ||
              Math.abs(pt - ct) / A > d.sideGrade
            ) {
              break;
            }
            ct = pt;
            J = lt;
          }
          if (
            Y ||
            Math.hypot(J[0] - G[0], J[1] - G[1]) <
              (Q ? d.sideShortest : d.laneShortest)
          ) {
            continue;
          }
          const Z = [(G[0] + J[0]) / 2, (G[1] + J[1]) / 2];
          if (
            M.some(
              (ot) =>
                Ks(Z, ot.from, ot.to) < d.sideApart * (Q && ot.joins ? 0.7 : 1),
            ) ||
            z.some((ot) => Sn(Z, ot).d < d.sideApart * 0.8 - ot.half)
          ) {
            continue;
          }
          M.push({
            key: D,
            from: G,
            to: J,
            joins: Q,
          });
          const mt = {
            id: -1 - v.length,
            points: [G, J],
            half: P.half * 0.8,
            side: true,
            name: D,
          };
          v.push(mt);
          k.push(Qo(mt));
        }
      }
    });
  }
  if (o.sidesOnly) {
    return {
      lots: [],
      squares: y,
      sideStreets: M,
    };
  }
  const S = [];
  e.forEach((P, j) => {
    const H = ka(P);
    vr(P.points, u).forEach(({ at: L, dir: C }, q) => {
      const O = q + (P.first ?? 0);
      if (l(L[0], L[1])) {
        for (const D of [-1, 1]) {
          const B = Pt(t, H, O, D);
          const $ = d.thresholdLow + Rt(B) * d.thresholdSpread;
          const G = n(L[0], L[1]);
          if (G < $) {
            continue;
          }
          const V = [-C[1] * D, C[0] * D];
          let J = null;
          let Q = Infinity;
          for (const Z of h) {
            const mt = Math.hypot(L[0] - Z.at[0], L[1] - Z.at[1]) / Z.reach;
            if (mt < 1 && mt < Q) {
              Q = mt;
              J = Z;
            }
          }
          const Y = Rt(Pt(B, 1));
          let ct;
          let it = null;
          if (J) {
            const Z = [
              L[0] + V[0] * (P.half + f + 22),
              L[1] + V[1] * (P.half + f + 22),
            ];
            ct = qd(d, J, Q, Y, c(Z[0], Z[1]));
          } else {
            it = Nd(G, Y);
            ct = Cd(it);
          }
          S.push({
            street: P,
            s: j,
            k: O,
            side: D,
            at: L,
            dir: C,
            n: V,
            h: B,
            threshold: $,
            d: G,
            place: J,
            use: ct,
            kind: it,
          });
        }
      }
    });
  });
  for (const P of h) {
    if (P.kind !== "town") {
      continue;
    }
    let j = null;
    let H = Infinity;
    for (const L of S) {
      if (L.place !== P || L.use !== "shop") {
        continue;
      }
      const C = L.street.half + f + 4.5;
      const q = [L.at[0] + L.n[0] * C, L.at[1] + L.n[1] * C];
      if (b(q, 8)) {
        continue;
      }
      const O = Math.hypot(L.at[0] - P.at[0], L.at[1] - P.at[1]);
      if (O < H) {
        H = O;
        j = L;
      }
    }
    if (j) {
      j.use = "inn";
    }
  }
  const I = new Ld();
  for (const P of S) {
    const j = T(P);
    if (j) {
      g.push(j);
    }
  }
  function T(P) {
    var Ce;
    var Ts;
    const {
      street: j,
      s: H,
      k: L,
      side: C,
      at: q,
      dir: O,
      n: D,
      h: B,
      d: $,
      place: G,
      use: V,
    } = P;
    const J = (G == null ? undefined : G.kind) === "town" || (!G && $ > 2.4);
    const Q = `l${Rd(j)}.${L}.${C}`;
    const Y = new Rn(B);
    const ct = 9;
    const it = [
      q[0] + D[0] * (j.half + f + ct / 2),
      q[1] + D[1] * (j.half + f + ct / 2),
    ];
    if (
      !i(it[0], it[1]) ||
      b(it, 4) ||
      M.some((X) => Ks(it, X.from, X.to) < 9) ||
      m.edge(it, f + 2, H) < f + 2
    ) {
      return null;
    }
    const Z = Math.atan2(-D[1], -D[0]);
    const mt = [O[0], O[1]];
    const ot =
      V === "shop" || V === "inn"
        ? Math.min(f, 1.5)
        : V === "terrace"
          ? Math.min(f, 2)
          : V === "work" || V === "store"
            ? f + 1
            : f;
    const lt = (X) => a(X[0], X[1]);
    const xt = j.half + ot;
    const pt = (X, It = 0) => [
      q[0] + D[0] * X + mt[0] * It,
      q[1] + D[1] * X + mt[1] * It,
    ];
    const Ht = [];
    let gt;
    switch (V) {
      case "shop": {
        const X = Dd(Y.fork("shop"), u, J, Q);
        gt = Kn(X, pt(xt + X.depth / 2 + X.veranda.depth), Z, 0);
        break;
      }
      case "inn": {
        const X = Ud(Y.fork("inn"), u, Q);
        gt = Kn(X, pt(xt + X.depth / 2 + X.veranda.depth), Z, 0);
        break;
      }
      case "terrace": {
        const X = u >= 13 ? (Rt(Pt(B, 12)) < 0.55 ? 2 : 3) : 2;
        const It = (u - 1.2) / X;
        const St = Y.range(6.5, 8.5);
        for (let Ct = 0; Ct < X; Ct++) {
          const Be = Gd(Y.fork(`row${Ct}`), It - 0.7, St, `${Q}r${Ct}`);
          const ss = (Ct - (X - 1) / 2) * It;
          Ht.push(Kn(Be, pt(xt + St / 2 + Be.veranda.depth, ss), Z, 0));
        }
        gt = Ht.shift();
        gt.id = Q;
        break;
      }
      case "store": {
        if (Rt(Pt(B, 13)) < 0.55) {
          const X = $d(Y.fork("warehouse"), u, Q);
          gt = Kn(X, pt(xt + X.depth / 2), Z, 0);
        } else {
          gt = Gs("granary", Y.fork("g0"), it, Z, u, 0, $, Q);
          gt.at = pt(xt + gt.depth / 2, -3.2);
          const X = Gs("granary", Y.fork("g1"), it, Z, u, 0, $, `${Q}g`);
          X.at = pt(xt + X.depth / 2, 3.2);
          Ht.push(X);
        }
        break;
      }
      case "mill": {
        gt = Gs("mill", Y.fork("mill"), it, Z, u, 0, $, Q);
        gt.at = pt(xt + gt.depth / 2);
        break;
      }
      case "work": {
        const X = P.kind ?? Ar[Math.floor(Rt(Pt(B, 14)) * Ar.length)];
        gt = Gs(X, Y.fork("work"), it, Z, u, 0, $, Q);
        gt.at = pt(
          xt +
            gt.depth / 2 +
            (((Ce = gt.veranda) == null ? undefined : Ce.depth) ?? 0),
          -1.5,
        );
        break;
      }
      default: {
        const X = P.kind ?? Bd(J, Rt(Pt(B, 15)));
        gt = Gs(X, Y, it, Z, u, 0, $, Q);
        gt.at = pt(
          xt +
            gt.depth / 2 +
            (((Ts = gt.veranda) == null ? undefined : Ts.depth) ?? 0),
        );
        break;
      }
    }
    Ht.unshift(gt);
    for (const X of Ht) {
      _a(X, lt(X.at));
      if (!i(X.at[0], X.at[1])) {
        return null;
      }
      const It = js(X);
      if (m.clear(It, 2) < 0.8 || I.hits(It)) {
        return null;
      }
    }
    const he = (X) =>
      Math.abs((X.at[0] - q[0]) * D[0] + (X.at[1] - q[1]) * D[1]) + X.depth / 2;
    const fs = Math.max(...Ht.map(he));
    const Fe = V === "home" || V === "terrace";
    const ue = fs + 2;
    const be = Rt(Pt(B, 20)) < 0.5 ? -1 : 1;
    let ee = null;
    if (Fe && Rt(Pt(B, 16)) < d.gardens) {
      const X = u * (V === "terrace" ? 0.72 : 0.5);
      const It = Y.range(6, 9);
      const St = {
        at: pt(ue + It / 2, -be * (u / 2 - X / 2 - 1)),
        angle: Z,
        width: X,
        depth: It,
      };
      const Ct = Mn(St.at, Z, X + 1, It + 1);
      if (i(St.at[0], St.at[1]) && m.clear(Ct, 2) > 1 && !I.hits(Ct)) {
        ee = St;
      }
    }
    const de = [];
    const Oe = [];
    if (Fe) {
      if (Rt(Pt(B, 17)) < 0.3) {
        Oe.push("granary");
      }
      if (Rt(Pt(B, 18)) < 0.22) {
        Oe.push("cookhouse");
      }
      if (Rt(Pt(B, 19)) < 0.15) {
        Oe.push("coop");
      }
    } else if (V === "work" || V === "mill") {
      Oe.push("store");
    }
    let ut = ue;
    for (const [X, It] of Oe.slice(0, 2).entries()) {
      const St = Gs(It, Y.fork(`out${X}`), it, Z, u, 0, $, `${Q}o${X}`);
      const Ct = X === 1 && !ee;
      const Be = (Ct ? -be : be) * (u / 2 - St.width / 2 - 1.2);
      St.at = pt((Ct ? ue : ut) + St.depth / 2 + 0.5, Be);
      _a(St, lt(St.at));
      const ss = js(St);
      if (i(St.at[0], St.at[1])) {
        if (
          !(m.clear(ss, 2) < 1) &&
          !I.hits(ss) &&
          !Ht.some((Is) => bn(ss, js(Is))) &&
          !de.some((Is) => bn(ss, js(Is))) &&
          (!ee || !bn(ss, Mn(ee.at, Z, ee.width + 1, ee.depth + 1)))
        ) {
          de.push(St);
          if (!Ct) {
            ut = he(St) + 1;
          }
        }
      }
    }
    const Le =
      Math.max(
        fs + (V === "shop" || V === "inn" ? 6 : 9),
        ee ? ue + ee.depth + 4 : 0,
        ...de.map((X) => he(X) + 3),
      ) - j.half;
    const fe = ee;
    for (const X of [...Ht, ...de]) {
      I.add(js(X));
    }
    const xe = pt(j.half + Le);
    const Ss = u / 2 - 0.4;
    const Je = (X, It) => [X[0] + mt[0] * Ss * It, X[1] + mt[1] * Ss * It];
    const zs = pt(j.half + ot - 1);
    const Bs = [];
    if ($ < 2.8 && V !== "shop" && V !== "inn" && Rt(Pt(B, 2)) < 0.7) {
      const X = [Je(zs, -1), Je(xe, -1), Je(xe, 1), Je(zs, 1)];
      if (m.clear(X, 2) > 0.5) {
        Bs.push({
          kind: Rt(Pt(B, 4)) < 0.5 ? "wattle" : "rail",
          line: X,
          closed: false,
          height: 1.1,
          shows: "yard",
        });
      }
    }
    if (fe) {
      const X = Mn(fe.at, Z, fe.width + 0.8, fe.depth + 0.8);
      Bs.push({
        kind: "wattle",
        line: X,
        closed: true,
        height: 0.9,
        gate: [(X[0][0] + X[3][0]) / 2, (X[0][1] + X[3][1]) / 2],
        shows: "yard",
      });
    }
    const Ne = [];
    if ($ > 1.4 && Rt(Pt(B, 6)) < 0.5) {
      const X = pt(j.half + 1.5);
      if (m.edge(X, 2) > 0.6) {
        Ne.push(We("lantern", X, 0, [0.3, 0.3, 2.2]));
      }
    }
    const sn = pt(j.half + Le - 3, -be * 3);
    if (Rt(Pt(B, 8)) < 0.35) {
      Ne.push(
        We(
          Rt(Pt(B, 9)) < 0.5 ? "woodpile" : "waterJar",
          sn,
          Z + 0.4,
          [1.6, 0.8, 0.8],
        ),
      );
    }
    if (V === "shop" && Rt(Pt(B, 10)) < 0.5) {
      Ne.push(
        We(
          "bench",
          pt(xt - 0.6, u / 2 - 2.5),
          Z + Math.PI / 2,
          [1.8, 0.5, 0.5],
        ),
      );
    }
    if (V === "inn") {
      Ne.push(
        We("lightString", pt(xt - 0.4), Z + Math.PI / 2, [u - 3, 0.2, 3]),
      );
    }
    if (V === "work" && Rt(Pt(B, 11)) < 0.6) {
      Ne.push(We("dryingRack", pt(ue + 2, be * 3), Z, [3, 1, 1.4]));
    }
    if (Fe && !fe && Rt(Pt(B, 21)) < 0.3) {
      Ne.push(We("washingLine", pt(ue + 2.5), Z + Math.PI / 2, [5, 0.1, 1.8]));
    }
    const Ee = [];
    if (Rt(Pt(B, 22)) < d.yardTrees && V !== "shop" && V !== "inn") {
      const X = Rt(Pt(B, 23)) < 0.3 ? 2 : 1;
      for (let It = 0; It < X; It++) {
        const St = Sr[Math.floor(Rt(Pt(B, 24, It)) * Sr.length)];
        const Ct = pt(
          j.half + Le - 2.5 - It * 4,
          (u / 2 - 2.2) * (It ? be : -be),
        );
        const Be = St === "mango" ? 3.4 : St === "citrus" ? 2.2 : 2.6;
        if (
          !(m.edge(Ct, Be + 2) < Be) &&
          !!i(Ct[0], Ct[1]) &&
          ![...Ht, ...de].some((Is) => bn(Mn(Ct, 0, Be, Be), js(Is)))
        ) {
          Ee.push({
            kind: St,
            at: Ct,
            height:
              St === "coconut"
                ? Y.range(9, 13)
                : St === "mango"
                  ? Y.range(7, 10)
                  : Y.range(3.5, 6),
            crown: Be,
            shows: "clearing",
          });
        }
      }
    }
    return {
      key: Q,
      street: j.id,
      front: q,
      at: gt.at,
      plot: pt(j.half + Le / 2),
      angle: Z,
      frontage: u,
      depth: Le,
      use: V,
      building: gt,
      extras: [...Ht.slice(1), ...de],
      garden: fe,
      trees: Ee,
      fences: Bs,
      props: Ne,
      density: $,
      threshold: P.threshold,
      place: G == null ? undefined : G.key,
    };
  }
  return {
    lots: g,
    squares: y,
    sideStreets: M,
  };
}
const zc = (o) => [o.building, ...o.extras];
const Tc = (o) => [...o.stalls, ...o.marks];
const Ic = {
  lanes: 4,
  laneLength: 85,
  laneApart: 52,
  onRoad: 45,
  ownStreet: 90,
  crossLength: 210,
  block: 125,
  backStreet: 70,
  bridge: 45,
  apart: 32,
  grade: 0.18,
  fieldsMost: 6,
  fieldsSize: 150,
  fieldsOut: 30,
};
const Go = (o, t) =>
  `${o === "town" ? "t" : "v"}${Math.round(t[0])},${Math.round(t[1])}`;
function Dn(...o) {
  let t = 2166136261;
  for (const e of o) {
    t = Math.imul(t ^ (e | 0), 16777619);
    t ^= t >>> 15;
    t = Math.imul(t, 739982445);
    t ^= t >>> 12;
  }
  return t >>> 0;
}
const Un = (o) => (o & 16777215) / 16777215;
const $n = 4;
function Kd(o, t, e) {
  let s = 0;
  let n = 0;
  let a = Infinity;
  for (let h = 1; h < o.length; h++) {
    const d = o[h - 1];
    const u = o[h];
    const f = u[0] - d[0];
    const m = u[1] - d[1];
    const p = f * f + m * m;
    if (p < 1e-9) {
      continue;
    }
    const w = Math.max(
      0,
      Math.min(1, ((t[0] - d[0]) * f + (t[1] - d[1]) * m) / p),
    );
    const g = Math.hypot(d[0] + f * w - t[0], d[1] + m * w - t[1]);
    if (g < a) {
      a = g;
      s = h;
      n = w;
    }
  }
  if (!s) {
    return null;
  }
  let i = s;
  let r = n;
  let c = Math.abs(e);
  const l = e >= 0;
  while (true) {
    const h = o[i - 1];
    const d = o[i];
    const u = Math.hypot(d[0] - h[0], d[1] - h[1]);
    const f = [(d[0] - h[0]) / u, (d[1] - h[1]) / u];
    const m = l ? (1 - r) * u : r * u;
    if (c <= m) {
      const p = l ? r + c / u : r - c / u;
      return {
        at: [h[0] + (d[0] - h[0]) * p, h[1] + (d[1] - h[1]) * p],
        dir: f,
      };
    }
    c -= m;
    if (l) {
      if (i + 1 >= o.length) {
        return null;
      }
      i++;
      r = 0;
    } else {
      if (i - 1 < 1) {
        return null;
      }
      i--;
      r = 1;
    }
  }
}
function Yd(o) {
  const t = {
    ...Ic,
    ...o.options,
  };
  const { kind: e, seed: s, free: n, height: a } = o;
  const i = e === "town";
  const r = o.water ?? (() => false);
  const c = (S) => ({
    kind: e,
    key: Go(e, o.at),
    at: o.at,
    axis: [1, 0],
    streets: [],
    fields: [],
    why: S,
  });
  let l = null;
  let h = {
    at: o.at,
    dir: [1, 0],
    d: Infinity,
  };
  for (const S of o.streets) {
    const I = Sn(o.at, S);
    if (I.d < h.d) {
      h = I;
      l = S;
    }
  }
  if (!l) {
    return c("No road near");
  }
  const d = o.streets.map((S) => ({
    s: S,
    box: Qo(S),
  }));
  const u = [];
  const f = (S) => {
    u.push(S);
    const I = {
      id: -1000 - u.length,
      points: [S.from, S.to],
      half: o.half,
      side: true,
      name: S.name,
    };
    d.push({
      s: I,
      box: Qo(I),
    });
    return I;
  };
  let m = o.at;
  let p;
  let w;
  const g = Go(e, o.at);
  if (h.d <= t.onRoad) {
    m = h.at;
    p = h.dir;
    w = l;
  } else {
    const S = [(o.at[0] - h.at[0]) / h.d, (o.at[1] - h.at[1]) / h.d];
    const I = [h.at[0] + S[0] * l.half, h.at[1] + S[1] * l.half];
    const T = h.d - l.half + t.ownStreet * (i ? 2 : 1);
    const P = M(I, S, T, l, 0);
    if (P.length < h.d - l.half + 10) {
      return c(P.why ?? "No way in from the road");
    }
    m = o.at;
    p = S;
    w = f({
      name: `${g}.m`,
      from: I,
      to: P.to,
      role: "main",
      joins: P.joins,
    });
  }
  const y = Go(e, m);
  if (!n(m[0], m[1])) {
    return c("the ground at its middle");
  }
  function M(S, I, T, P, j, H = Infinity) {
    let L = S;
    let C = false;
    let q = null;
    let O = null;
    let D = a(S[0], S[1]);
    for (let B = $n; B <= T; B += $n) {
      const $ = [S[0] + I[0] * B, S[1] + I[1] * B];
      if (Math.hypot($[0] - m[0], $[1] - m[1]) > H) {
        O = "its edge";
        break;
      }
      let G = null;
      for (const { s: J, box: Q } of d) {
        if (J === P && B < J.half + 8) {
          continue;
        }
        const Y = Sn($, J, Q, 1);
        if (Y.d < J.half + 1) {
          G = Y.at;
          q = J;
          break;
        }
      }
      if (G) {
        L = G;
        C = true;
        break;
      }
      if (!n($[0], $[1])) {
        let J = 0;
        if (j > 0 && r($[0], $[1])) {
          for (let Y = $n; Y <= j; Y += $n) {
            const ct = [$[0] + I[0] * Y, $[1] + I[1] * Y];
            if (n(ct[0], ct[1])) {
              J = Y;
              break;
            }
          }
        }
        if (!J || B + J > T) {
          O = "the ground";
          break;
        }
        B += J;
        const Q = [S[0] + I[0] * B, S[1] + I[1] * B];
        D = a(Q[0], Q[1]);
        L = Q;
        continue;
      }
      const V = a($[0], $[1]);
      if (Math.abs(V - D) / $n > t.grade) {
        O = "too steep";
        break;
      }
      D = V;
      L = $;
    }
    return {
      to: L,
      joins: C,
      met: q,
      why: O,
      length: Math.hypot(L[0] - S[0], L[1] - S[1]),
    };
  }
  function b(S, I, T) {
    const P = Math.hypot(I[0] - S[0], I[1] - S[1]);
    for (const j of [0.35, 0.5, 0.65]) {
      const H = [S[0] + (I[0] - S[0]) * j, S[1] + (I[1] - S[1]) * j];
      for (const { s: L, box: C } of d) {
        if (T.includes(L)) {
          continue;
        }
        if (Sn(H, L, C, t.apart).d < Math.min(t.apart, P * 0.45)) {
          return true;
        }
      }
    }
    return false;
  }
  function A(S, I, T, P, j, H, L, C, q = 0) {
    const O = [T[0] + P[0] * j, T[1] + P[1] * j];
    if (!n(O[0], O[1])) {
      return null;
    }
    const D = M(O, P, H, C, q, o.reach * 0.72);
    if (D.length < (D.joins ? Math.min(L, 30) : L) || b(O, D.to, [C, D.met])) {
      return null;
    } else {
      return f({
        name: S,
        from: O,
        to: D.to,
        role: I,
        joins: D.joins,
      });
    }
  }
  const v = (S) => Kd(w.points, m, S);
  const k = (S, I) => [-S[1] * I, S[0] * I];
  const z = [];
  if (i) {
    const S = {};
    for (const C of [0, t.block, -t.block]) {
      const q = v(C);
      if (q) {
        for (const O of [1, -1]) {
          const D = k(q.dir, O);
          const B =
            t.crossLength *
            (C === 0 ? 1 : 0.72) *
            (0.9 + Un(Dn(s, C, O, 5)) * 0.2);
          S[`${C},${O}`] = A(
            `${y}.c${Math.round(C)}${O > 0 ? "+" : "-"}`,
            "cross",
            q.at,
            D,
            w.half,
            B,
            45,
            w,
            t.bridge,
          );
        }
      }
    }
    for (const C of [1, -1]) {
      const q = S[`0,${C}`];
      if (!q) {
        continue;
      }
      const [O, D] = q.points;
      const B = Math.hypot(D[0] - O[0], D[1] - O[1]);
      if (B < t.backStreet + 10) {
        continue;
      }
      const $ = [
        O[0] + ((D[0] - O[0]) / B) * t.backStreet,
        O[1] + ((D[1] - O[1]) / B) * t.backStreet,
      ];
      for (const G of [1, -1]) {
        A(
          `${y}.b${C > 0 ? "+" : "-"}${G > 0 ? "+" : "-"}`,
          "back",
          $,
          [p[0] * G, p[1] * G],
          0,
          t.block * 1.5,
          55,
          q,
          t.bridge,
        );
      }
    }
    const I = new Sc(d.map((C) => C.s));
    const T = t.fieldsSize;
    const P = o.reach + t.fieldsOut + T / 2;
    const j = 28;
    const H = Un(Dn(s, 6)) * Math.PI * 2;
    const L = o.taken ?? (() => false);
    for (let C = 0; C < j && z.length < Math.round(t.fieldsMost); C++) {
      const q = H + (C * Math.PI * 2) / j;
      const O = [m[0] + Math.cos(q) * P, m[1] + Math.sin(q) * P];
      if (
        z.some(
          (G) =>
            Math.abs(G.at[0] - O[0]) < (G.metres + T) / 2 + 8 &&
            Math.abs(G.at[1] - O[1]) < (G.metres + T) / 2 + 8,
        )
      ) {
        continue;
      }
      let D = true;
      for (const G of [-0.45, 0, 0.45]) {
        for (const V of [-0.45, 0, 0.45]) {
          const J = [O[0] + G * T, O[1] + V * T];
          if (!n(J[0], J[1]) || L(J[0], J[1])) {
            D = false;
          }
        }
      }
      if (!D) {
        continue;
      }
      const B = T / 2;
      const $ = [
        [O[0] - B, O[1] - B],
        [O[0] + B, O[1] - B],
        [O[0] + B, O[1] + B],
        [O[0] - B, O[1] + B],
      ];
      if (!(I.clear($, 6) < 6)) {
        z.push({
          at: O,
          metres: T,
        });
      }
    }
  } else {
    let S = 0;
    for (const D of [-1, 1]) {
      const B = k(p, D);
      for (const $ of [25, 50, 80]) {
        for (const G of [-1, 0, 1]) {
          const V = [
            m[0] + B[0] * $ + p[0] * G * t.laneApart,
            m[1] + B[1] * $ + p[1] * G * t.laneApart,
          ];
          if (n(V[0], V[1])) {
            S += D;
          }
        }
      }
    }
    const I = S === 0 ? (Un(Dn(s, 2)) < 0.5 ? -1 : 1) : Math.sign(S);
    const T = Un(Dn(s, 1)) < 0.5;
    const P = t.laneApart;
    const j = T
      ? [
          [P, I],
          [-P, I],
          [0, -I],
          [P * 2, -I],
          [P * -2, -I],
          [P * 2, I],
        ]
      : [
          [0, -I],
          [0, I],
          [P * 1.2, I],
          [-P * 1.2, -I],
          [-P * 1.2, I],
          [P * 1.2, -I],
        ];
    const H = {};
    let L = 0;
    for (const [D, B] of j) {
      if (L >= Math.round(t.lanes)) {
        break;
      }
      const $ = v(D);
      if (!$) {
        continue;
      }
      const G = k($.dir, B);
      const V = t.laneLength * (0.8 + Un(Dn(s, D, B, 4)) * 0.4);
      const J = A(
        `${y}.l${Math.round(D)}${B > 0 ? "+" : "-"}`,
        "lane",
        $.at,
        G,
        w.half,
        V,
        32,
        w,
      );
      H[`${D},${B}`] = J;
      if (J) {
        L++;
      }
    }
    const C = H[`${P},${I}`];
    const q = H[`${-P},${I}`];
    const O = t.laneLength * 0.62;
    if (T && q && C) {
      const [D, B] = [q.points[0], q.points[1]];
      const $ = Math.hypot(B[0] - D[0], B[1] - D[1]);
      const G = Math.hypot(
        C.points[1][0] - C.points[0][0],
        C.points[1][1] - C.points[0][1],
      );
      if ($ > O + 6 && G > O + 6) {
        const V = [
          D[0] + ((B[0] - D[0]) / $) * O,
          D[1] + ((B[1] - D[1]) / $) * O,
        ];
        const J = C.points[0];
        const Q = J[0] - D[0];
        const Y = J[1] - D[1];
        const ct = Math.hypot(Q, Y);
        A(`${y}.b`, "back", V, [Q / ct, Y / ct], 0, P * 2.6, 40, q);
      }
    }
  }
  return {
    kind: e,
    key: y,
    at: m,
    axis: p,
    streets: u,
    fields: z,
    why: null,
  };
}
const Xd = (o) => o != null && !!o.startsWith("ss");
function hi(o, t, e = true) {
  const s = o.streets();
  const n = zr({
    ...t,
    streets: s,
    sidesOnly: true,
  }).sideStreets;
  const a = new Map();
  for (const c of s) {
    if (Xd(c.name)) {
      a.set(c.name, c);
    }
  }
  const i = (c, l) => Math.hypot(c[0] - l[0], c[1] - l[1]) < 3;
  let r = false;
  for (const c of n) {
    const l = a.get(c.key);
    if (l) {
      const h = l.points[0];
      const d = l.points[l.points.length - 1];
      if (i(h, c.from) && i(d, c.to)) {
        continue;
      }
      o.removeSide(c.key);
    }
    if (o.addSide(c)) {
      r = true;
    }
  }
  if (r && e) {
    return hi(o, t, false);
  }
  for (const c of a.keys()) {
    if (!n.some((l) => l.key === c)) {
      o.removeSide(c);
    }
  }
  return zr({
    ...t,
    streets: s,
  });
}
class Wa {
  constructor(t) {
    x(this, "cell", 30);
    x(this, "cells", new Map());
    for (const e of t) {
      const s = this.key(
        Math.floor(e.at[0] / this.cell),
        Math.floor(e.at[1] / this.cell),
      );
      const n = this.cells.get(s);
      if (n) {
        n.push(e);
      } else {
        this.cells.set(s, [e]);
      }
    }
  }
  key(t, e) {
    return (t + 32768) * 65536 + (e + 32768);
  }
  count(t, e, s) {
    const n = Math.floor((t - s) / this.cell);
    const a = Math.floor((e - s) / this.cell);
    const i = Math.floor((t + s) / this.cell);
    const r = Math.floor((e + s) / this.cell);
    let c = 0;
    for (let l = a; l <= r; l++) {
      for (let h = n; h <= i; h++) {
        for (const d of this.cells.get(this.key(h, l)) ?? []) {
          if (Math.hypot(d.at[0] - t, d.at[1] - e) < s) {
            c++;
          }
        }
      }
    }
    return c;
  }
}
function Jd(o, t, e) {
  const s = t ? zc(t) : e ? Tc(e) : [];
  return {
    seed: (t ? Tr(o) : Tr(o) ^ 85) >>> 0,
    buildings: s,
    props: t ? t.props : ((e == null ? undefined : e.props) ?? []),
    fences: t ? t.fences : [],
  };
}
function Zd(o, t) {
  const e = o ? o.plot : t.at;
  const s = o ? Math.hypot(o.frontage, o.depth) / 2 + 1 : t.radius;
  return {
    at: e,
    reach: s,
  };
}
function Tr(o) {
  let t = 2166136261;
  for (let e = 0; e < o.length; e++) {
    t = Math.imul(t ^ o.charCodeAt(e), 16777619);
  }
  return t >>> 0;
}
const mn = 2.2;
const Qd = 2.15;
class t1 {
  constructor(t) {
    x(this, "group", new ds());
    x(this, "free", () => true);
    x(this, "water", () => false);
    x(this, "places", () => []);
    x(this, "onTrees", () => {});
    x(this, "last", null);
    x(this, "lots", new Wa([]));
    x(this, "settings", {
      ...Ac,
    });
    x(this, "plan", {
      ...Ic,
    });
    x(this, "built", new Map());
    x(this, "materials");
    x(this, "drawsOwn");
    this.materials = t;
  }
  lie(t, e) {
    return this.height(t, e);
  }
  freeAt(t, e) {
    return this.inside(t, e) && this.free(t, e);
  }
  input() {
    return {
      seed: this.seed(),
      junctions: this.junctions(),
      places: this.places(),
      density: (t, e) => this.densityAt(t, e),
      height: (t, e) => this.height(t, e),
      lie: (t, e) => this.lie(t, e),
      free: (t, e) => this.freeAt(t, e),
      water: (t, e) => this.water(t, e),
      options: this.settings,
    };
  }
  layout() {
    const t = hi(this.streetBook(), this.input());
    this.last = t;
    this.lots = new Wa(t.lots);
    const e = new Map();
    for (const s of t.lots) {
      e.set(s.key, {
        lot: s,
      });
    }
    for (const s of t.squares) {
      e.set(s.key, {
        square: s,
      });
    }
    for (const [s, n] of e) {
      const a = this.built.get(s);
      if (!a || !!a.going) {
        if (a != null && a.going) {
          a.going = false;
          a.age = Math.max(0, mn - a.age);
          continue;
        }
        this.build(s, n.lot, n.square);
      }
    }
    for (const [s, n] of this.built) {
      if (!e.has(s) && !n.going) {
        n.going = true;
        n.age = 0;
      }
    }
  }
  build(t, e, s) {
    const { at: n, reach: a } = Zd(e, s);
    const i = {
      key: t,
      mesh: null,
      age: 0,
      going: false,
      at: n,
      reach: a,
      trees:
        (e == null ? undefined : e.trees) ??
        (s == null ? undefined : s.trees) ??
        [],
      lot: e,
      square: s,
    };
    this.makeMesh(i);
    this.built.set(t, i);
  }
  makeMesh(t) {
    var d;
    const { key: e, lot: s, square: n } = t;
    const a = Jd(e, s, n);
    const i = this.drawsOwn;
    const r = a.buildings;
    let c = vc(a, (u, f) => this.height(u, f), 0);
    if (i) {
      c = yc(c, (u) => {
        const f = r[u];
        return !!f && !i(t, f, u);
      });
    }
    if (!c.positions.length) {
      return;
    }
    const l =
      ((d = this.geometry) == null ? undefined : d.call(this, c, t)) ?? e1(c);
    const h = new Ke(l, this.materials.growing);
    h.castShadow = true;
    h.receiveShadow = true;
    h.userData.age = 0;
    this.group.add(h);
    t.mesh = h;
  }
  remake() {
    var t;
    var e;
    for (const s of this.built.values()) {
      if ((t = s.mesh) != null) {
        t.removeFromParent();
      }
      if ((e = s.mesh) != null) {
        e.geometry.dispose();
      }
      s.mesh = null;
      this.makeMesh(s);
    }
  }
  update(t) {
    var s;
    var n;
    var a;
    var i;
    const e = [];
    for (const [r, c] of [...this.built]) {
      c.age += t;
      const l = c.going ? Math.max(0, mn - c.age) : Math.min(c.age, mn);
      if (c.mesh) {
        c.mesh.userData.age = l;
        c.mesh.material =
          !c.going && l >= Qd ? this.materials.done : this.materials.growing;
      }
      const h = Math.min(1, Math.max(0, (l - 0.3) / 1.2));
      if (c.going || c.age < 1) {
        if ((s = this.clear) != null) {
          s.call(this, c, Math.min(1, l / 0.8));
        }
      }
      for (const d of c.trees) {
        e.push({
          x: d.at[0],
          z: d.at[1],
          tree: d,
          grown: h,
        });
      }
      if (c.going && l <= 0) {
        if ((n = c.mesh) != null) {
          n.removeFromParent();
        }
        if ((a = c.mesh) != null) {
          a.geometry.dispose();
        }
        if ((i = this.clear) != null) {
          i.call(this, c, 0);
        }
        this.built.delete(r);
      }
    }
    this.onTrees(e);
  }
  *standing() {
    for (const t of this.built.values()) {
      const e = t.going ? Math.max(0, mn - t.age) : Math.min(t.age, mn);
      yield {
        spot: t,
        grown: e / mn,
      };
    }
  }
  counts() {
    let t = 0;
    let e = 0;
    let s = 0;
    for (const n of this.built.values()) {
      if (!n.going) {
        if (n.square) {
          e++;
          s += Tc(n.square).length;
        } else if (n.lot) {
          t++;
          s += zc(n.lot).length;
        }
      }
    }
    return {
      lots: t,
      squares: e,
      buildings: s,
    };
  }
  traceable() {
    var e;
    const t = [];
    for (const s of this.built.values()) {
      if ((e = s.mesh) != null && e.visible && !s.going) {
        t.push(s.mesh);
      }
    }
    return t;
  }
  dispose() {
    var t;
    for (const e of this.built.values()) {
      if ((t = e.mesh) != null) {
        t.geometry.dispose();
      }
    }
  }
}
function e1(o) {
  const t = o.positions.length / 3;
  const e = new Float32Array(t * 3);
  const s = new Float32Array(t * 3);
  for (let a = 0; a < t; a++) {
    e.set(
      [o.positions[a * 3], o.positions[a * 3 + 2], o.positions[a * 3 + 1]],
      a * 3,
    );
    s.set(
      [o.normals[a * 3], o.normals[a * 3 + 2], o.normals[a * 3 + 1]],
      a * 3,
    );
  }
  const n = new Ms();
  n.setAttribute("position", new ht(e, 3));
  n.setAttribute("normal", new ht(s, 3));
  n.setAttribute("color", new ht(o.colours, 3));
  n.setAttribute("glow", new ht(o.glow, 1));
  n.setAttribute("surface", new ht(o.surface, 4));
  n.setAttribute("finish", new ht(o.finish, 2));
  n.setAttribute("parts", new ht(o.parts, 2));
  n.computeBoundingSphere();
  return n;
}
const Ae = 128;
function Pc(o, t, e, s, n, a) {
  const i = t / Ae;
  const r = Math.ceil(n / i) + 1;
  const c = Math.floor(e / i);
  const l = Math.floor(s / i);
  for (let h = l - r; h <= l + r; h++) {
    for (let d = c - r; d <= c + r; d++) {
      if (d < 0 || h < 0 || d >= Ae || h >= Ae) {
        continue;
      }
      const u = (d + 0.5) * i - e;
      const f = (h + 0.5) * i - s;
      const m = Math.hypot(u, f) / n;
      if (m > 1) {
        continue;
      }
      const p = 1 - m * m;
      const w = h * Ae + d;
      o[w] = a > 0 ? Math.max(o[w], a * Math.min(1, p * 1.6)) : o[w] * (1 - p);
    }
  }
}
function Va(o, t, e, s) {
  const n = Math.min(Ae - 1.001, Math.max(0, (e / t) * Ae - 0.5));
  const a = Math.min(Ae - 1.001, Math.max(0, (s / t) * Ae - 0.5));
  const i = Math.floor(n);
  const r = Math.floor(a);
  const c = n - i;
  const l = a - r;
  const h = o[r * Ae + i];
  const d = o[r * Ae + i + 1];
  const u = o[(r + 1) * Ae + i];
  const f = o[(r + 1) * Ae + i + 1];
  return (h * (1 - c) + d * c) * (1 - l) + (u * (1 - c) + f * c) * l;
}
function ui(o) {
  const t = [];
  for (const e of o) {
    if (!e.going && e.kind !== "track") {
      t.push({
        id: e.id,
        points: e.points,
        half: ne[e.kind] / 2,
        side: e.kind === "street",
        name: e.name,
        ...(e.first
          ? {
              first: e.first,
            }
          : {}),
      });
    }
  }
  return t;
}
class s1 {
  constructor(t) {
    x(this, "roads");
    this.roads = t;
  }
  streets() {
    return ui(this.roads.roads.values());
  }
  addSide(t) {
    return !!this.roads.add([t.from, t.to], "street", {
      straight: true,
      join: false,
      name: t.key,
    });
  }
  removeSide(t) {
    const e = this.roads.named(t);
    if (e) {
      this.roads.remove(e.id);
    }
  }
}
class n1 extends t1 {
  constructor(e, s, n) {
    super(n);
    x(this, "density", new Float32Array(Ae * Ae));
    x(this, "use", null);
    x(this, "patch");
    x(this, "roads");
    x(this, "stampId", 1000000);
    x(this, "stampIds", new Map());
    x(this, "useShapes", new WeakMap());
    this.patch = e;
    this.roads = s;
  }
  seed() {
    return this.patch.land.planet.spec.seed;
  }
  streetBook() {
    return new s1(this.roads);
  }
  junctions() {
    return this.roads.junctions;
  }
  densityAt(e, s) {
    return Va(this.density, this.patch.size, e, s);
  }
  height(e, s) {
    return this.patch.height(e, s);
  }
  lie(e, s) {
    return this.patch.landHeightAt(e, s);
  }
  inside(e, s) {
    const n = this.patch.size;
    return e > 20 && s > 20 && e < n - 20 && s < n - 20;
  }
  paint(e, s, n, a) {
    Pc(this.density, this.patch.size, e, s, n, a);
    this.layout();
  }
  clear(e, s) {
    this.stampUse(e, s);
    let n = this.stampIds.get(e.key);
    if (n === undefined) {
      n = this.stampId++;
      this.stampIds.set(e.key, n);
    }
    const a = this.patch;
    const i = a.land;
    const r = dt / i.size;
    const c = e.reach + 4;
    const l = a.cellAt(e.at[0] - c, e.at[1] - c);
    const h = a.cellAt(e.at[0] + c, e.at[1] + c);
    i.setStamp(
      n,
      s <= 0
        ? null
        : {
            face: a.spec.face,
            x0: Math.max(0, Math.floor((l.i + 0.5) * r)),
            y0: Math.max(0, Math.floor((l.j + 0.5) * r)),
            x1: Math.min(dt - 1, Math.ceil((h.i + 0.5) * r)),
            y1: Math.min(dt - 1, Math.ceil((h.j + 0.5) * r)),
            value: (d, u) => {
              const [f, m] = a.toBoard(
                (d + 0.5) / r - 0.5,
                (u + 0.5) / r - 0.5,
              );
              const p = Math.hypot(f - e.at[0], m - e.at[1]);
              return 1 - (1 - Math.min(1, Math.max(0, (p - e.reach) / 4))) * s;
            },
          },
    );
  }
  stampUse(e, s) {
    const n = this.use;
    if (!n) {
      return;
    }
    let a = this.useShapes.get(e);
    if (a === undefined) {
      a = e.lot
        ? n.lot(e.lot)
        : e.square
          ? n.square(e.square.at, e.square.radius)
          : null;
      this.useShapes.set(e, a);
    }
    n.set(`lot:${e.key}`, s > 0 ? a : null, s);
  }
}
const o1 = (o) => E0(`mini-planet/${o}.bin`);
async function a1(o) {
  const t = await fetch(o);
  if (!t.ok) {
    throw new Error(`No mini planet at ${o}`);
  }
  return O0(await t.arrayBuffer());
}
function i1() {
  const o = new Worker(new URL("./maker.worker-BJQT0UHz.js", import.meta.url), {
    type: "module",
  });
  let t = 1;
  const e = new Map();
  o.onmessage = (s) => {
    var i;
    const n = s.data;
    const a = e.get(n.id);
    if (a) {
      if ("step" in n) {
        if ((i = a.onStep) != null) {
          i.call(a, n.step);
        }
      } else {
        e.delete(n.id);
        if ("planet" in n) {
          a.resolve(n.planet);
        } else {
          a.reject(new Error(n.error));
        }
      }
    }
  };
  return {
    make(s, n) {
      const a = t++;
      return new Promise((i, r) => {
        e.set(a, {
          resolve: i,
          reject: r,
          onStep: n,
        });
        o.postMessage({
          id: a,
          spec: s,
        });
      });
    },
    dispose() {
      o.terminate();
      for (const s of e.values()) {
        s.reject(new Error("Stopped"));
      }
      e.clear();
    },
  };
}
const va = [
  "Heron",
  "Tapir",
  "Kapok",
  "Otter",
  "Toucan",
  "Macaw",
  "Jaguar",
  "Cedar",
  "Orchid",
  "Kingfisher",
  "Firefly",
  "Monkey",
  "Old",
  "Quiet",
  "Green",
  "Long",
  "Morning",
  "Two Rains",
  "Red Earth",
  "Tall Fig",
  "Blue Morpho",
  "Honey",
  "Mist",
  "Agouti",
  "Ibis",
];
const r1 = {
  hamlet: ["Huts", "Clearing", "End", "Corner", "Houses", "Patch"],
  village: ["Crossing", "Ford", "Market", "Bridge", "Meeting", "Landing"],
  town: ["Town", "Market", "Junction", "Bridges", "Port", "Mills"],
};
function c1(o, t) {
  const e = (o >>> 0) % va.length;
  const s = r1[t];
  const n = Math.floor((o >>> 0) / va.length) % s.length;
  return `${va[e]} ${s[n]}`;
}
function Fc() {
  return {
    turnSpeed: 1,
    tiltSpeed: 2.4,
    follow: 30,
    zoomSpeed: 1,
    pinchSpeed: 1,
    zoomGlide: 9,
    zoomLean: 20,
    leanNear: 150,
    leanFar: 1400,
    recentre: 1,
    throws: true,
    throwDecay: 3.5,
    ringFastest: 3,
    pivotFar: 2.5,
    heightSpeed: 2.5,
    keyPan: 0.8,
    keyTurn: 70,
    keyTilt: 45,
    keyZoom: 1.6,
    keyEase: 8,
    nearest: 15,
    farthest: 24000,
    pitchLeast: 10,
    pitchMost: 86,
    clearance: 6,
    liftRise: 10,
    liftFall: 1.5,
    idleSpin: 1.1,
    idleAfter: 8,
    scrollPans: false,
    inland: 0,
    inlandStops: false,
  };
}
function ff(o, t) {
  const e = t;
  o.section("Camera", "Camera moves")
    .bind(e, "turnSpeed", {
      label: "Turn speed",
      range: {
        min: 0.2,
        max: 3,
        step: 0.05,
      },
      doc: "Turns round for a drag across the whole view.",
    })
    .bind(e, "tiltSpeed", {
      label: "Tilt speed",
      range: {
        min: 0.5,
        max: 6,
        step: 0.1,
      },
      doc: "Radians of tilt for a drag the height of the view.",
    })
    .bind(e, "follow", {
      label: "Follow",
      range: {
        min: 0,
        max: 80,
        step: 1,
      },
      doc: "How quickly a drag is followed (1/s); 0 follows at once.",
    })
    .bind(e, "throws", {
      label: "Glide on",
      doc: "Let go while moving, the view glides on and slows.",
    })
    .bind(e, "throwDecay", {
      label: "Glide slows",
      range: {
        min: 0.5,
        max: 12,
        step: 0.1,
      },
      doc: "How quickly a glide slows (1/s).",
    })
    .bind(e, "ringFastest", {
      label: "Ring fastest",
      range: {
        min: 0.5,
        max: 4,
        step: 0.1,
      },
      doc: "The fastest the gizmo's ring turns the view, as many times a plain turn.",
    })
    .bind(e, "pivotFar", {
      label: "Far pivot",
      range: {
        min: 1,
        max: 10,
        step: 0.1,
      },
      doc: "A turn pressed on ground further than this many times the middle of the view goes round the middle.",
    })
    .bind(e, "heightSpeed", {
      label: "Height speed",
      range: {
        min: 0.5,
        max: 6,
        step: 0.1,
      },
      doc: "How far the gizmo's knob takes it up or down (e-folds a view height).",
    });
  o.section("Camera", "Camera zoom")
    .bind(e, "zoomSpeed", {
      label: "Wheel",
      range: {
        min: 0.2,
        max: 4,
        step: 0.05,
      },
      doc: "How strongly the wheel zooms.",
    })
    .bind(e, "pinchSpeed", {
      label: "Pinch",
      range: {
        min: 0.2,
        max: 4,
        step: 0.05,
      },
      doc: "How strongly a trackpad's pinch zooms.",
    })
    .bind(e, "zoomGlide", {
      label: "Glide",
      range: {
        min: 0,
        max: 30,
        step: 0.5,
      },
      doc: "How quickly a zoom glides in (1/s); 0 is at once.",
    })
    .bind(e, "zoomLean", {
      label: "Lean",
      range: {
        min: 0,
        max: 40,
        step: 1,
      },
      doc: "How far the view leans to the horizon as it comes in (degrees).",
    })
    .bind(e, "leanNear", {
      label: "Lean near",
      range: {
        min: 40,
        max: 1000,
        step: 10,
      },
      doc: "All the lean by this near (m).",
    })
    .bind(e, "leanFar", {
      label: "Lean far",
      range: {
        min: 300,
        max: 5000,
        step: 50,
      },
      doc: "No lean from this far (m).",
    })
    .bind(e, "recentre", {
      label: "Recentre",
      range: {
        min: 0,
        max: 1,
        step: 0.05,
      },
      doc: "Zoomed out far, how much it goes out from the board's middle, not the pointer.",
    })
    .bind(e, "scrollPans", {
      label: "Two fingers move",
      doc: "A trackpad's two-finger scroll moves the view; off, it zooms as a wheel does.",
    });
  o.section("Camera", "Camera keys")
    .bind(e, "keyPan", {
      label: "Move",
      range: {
        min: 0.1,
        max: 3,
        step: 0.05,
      },
      doc: "The arrows: the view's distance moved a second.",
    })
    .bind(e, "keyTurn", {
      label: "Turn",
      range: {
        min: 10,
        max: 180,
        step: 5,
      },
      doc: "Shift and left or right: degrees a second.",
    })
    .bind(e, "keyTilt", {
      label: "Tilt",
      range: {
        min: 10,
        max: 120,
        step: 5,
      },
      doc: "Shift and up or down: degrees a second.",
    })
    .bind(e, "keyZoom", {
      label: "Zoom",
      range: {
        min: 0.2,
        max: 4,
        step: 0.1,
      },
      doc: "+ and -: e-folds a second.",
    })
    .bind(e, "keyEase", {
      label: "Ease",
      range: {
        min: 1,
        max: 30,
        step: 0.5,
      },
      doc: "How quickly a key gets going and stops (1/s).",
    });
  o.section("Camera", "Camera limits")
    .bind(e, "nearest", {
      label: "Nearest",
      range: {
        min: 2,
        max: 400,
        step: 1,
      },
      doc: "The nearest the wheel brings it to the ground looked at (m).",
    })
    .bind(e, "farthest", {
      label: "Farthest",
      range: {
        min: 2000,
        max: 40000,
        step: 100,
      },
      doc: "The farthest the wheel or the gizmo’s knob takes it from the point looked at (m).",
    })
    .bind(e, "pitchLeast", {
      label: "Lowest",
      range: {
        min: 2,
        max: 45,
        step: 1,
      },
      doc: "The lowest it looks down from (degrees over level).",
    })
    .bind(e, "pitchMost", {
      label: "Highest",
      range: {
        min: 45,
        max: 89,
        step: 1,
      },
      doc: "The steepest it looks down (degrees over level).",
    })
    .bind(e, "clearance", {
      label: "Clearance",
      range: {
        min: 1,
        max: 200,
        step: 1,
      },
      doc: "How high over the ground under it it keeps (m; trees stand to 50, so low it goes in among them).",
    })
    .bind(e, "liftRise", {
      label: "Lift rises",
      range: {
        min: 1,
        max: 30,
        step: 0.5,
      },
      doc: "How quickly the floor lifts the view as a hill comes (1/s).",
    })
    .bind(e, "liftFall", {
      label: "Lift falls",
      range: {
        min: 0.2,
        max: 10,
        step: 0.1,
      },
      doc: "And lets it down past it (1/s).",
    })
    .bind(e, "idleSpin", {
      label: "Idle turn",
      range: {
        min: 0,
        max: 6,
        step: 0.1,
      },
      doc: "Left alone, it turns slowly (degrees a second; 0, never).",
    })
    .bind(e, "idleAfter", {
      label: "Idle after",
      range: {
        min: 2,
        max: 60,
        step: 1,
      },
      doc: "After this long left alone (s).",
    });
}
const Ir = new _(0, 1, 0);
const ve = Math.PI / 180;
const l1 = 8;
const h1 = 0.035;
function Pr(o, t, e) {
  return e.set(
    Math.sin(o) * Math.cos(t),
    Math.sin(t),
    Math.cos(o) * Math.cos(t),
  );
}
class ea {
  constructor(t, e, s = {}, n = Fc()) {
    x(this, "camera");
    x(this, "board");
    x(this, "settings");
    x(this, "pose");
    x(this, "lift", 0);
    x(this, "centre", new _());
    x(this, "holding", false);
    x(this, "idle", 0);
    x(this, "top", 0);
    x(this, "pan", new Kt());
    x(this, "drift", new Kt());
    x(this, "turn", {
      yaw: 0,
      pitch: 0,
      about: new _(),
    });
    x(this, "zoom", {
      amount: 0,
      about: new _(),
      lean: true,
    });
    x(this, "keyVelocity", {
      across: 0,
      ahead: 0,
      round: 0,
      over: 0,
      inOut: 0,
    });
    x(this, "held", {
      across: 0,
      ahead: 0,
      round: 0,
      over: 0,
      inOut: 0,
    });
    x(this, "trail", []);
    x(this, "unsettled", true);
    x(this, "frameMs", 16);
    x(this, "v", new _());
    x(this, "w", new _());
    x(this, "e", new _());
    x(this, "r", new _());
    x(this, "o", new _());
    x(this, "d", new _());
    x(this, "inlandEye", new _());
    this.camera = t;
    this.board = e;
    this.settings = n;
    const a = e.size;
    const i = ea.startPose(e);
    const r = s.x ?? i.x;
    const c = s.z ?? i.z;
    this.pose = {
      x: r,
      z: c,
      y: s.y ?? e.height(r, c),
      distance: s.distance ?? i.distance,
      yaw: s.yaw ?? i.yaw,
      pitch: s.pitch ?? i.pitch,
    };
    const l = 120;
    for (let h = 0; h <= l; h++) {
      for (let d = 0; d <= l; d++) {
        this.top = Math.max(this.top, e.height((d / l) * a, (h / l) * a));
      }
    }
    this.top = this.top * 1.05 + 5;
    this.place();
  }
  get goal() {
    return this.pose;
  }
  static startPose(t) {
    const e = t.size;
    const s = e * (2498 / 4800);
    const n = e * (1769 / 4800);
    return {
      x: s,
      y: t.height(s, n),
      z: n,
      distance: e * (11056 / 4800),
      yaw: ve * 147.2,
      pitch: ve * 27.13,
    };
  }
  get atStart() {
    const t = ea.startPose(this.board);
    const e = this.pose;
    const s = Math.atan2(Math.sin(e.yaw - t.yaw), Math.cos(e.yaw - t.yaw));
    if (Math.abs(s) > 0.000001 || Math.abs(e.pitch - t.pitch) > 0.000001) {
      return false;
    } else {
      return this.eye(t, new _()).distanceTo(this.camera.position) < 0.01;
    }
  }
  snap(t) {
    this.catch();
    const e = this.settings;
    const s = this.pose;
    Object.assign(s, t);
    s.distance = Math.max(s.distance, 1);
    s.pitch = qt.clamp(s.pitch, e.pitchLeast * ve, e.pitchMost * ve);
    this.keepOn();
    const n = this.eye(s, this.v);
    this.lift = Math.max(0, this.floorAt(n.x, n.z) - n.y);
    this.place();
    this.unsettled = false;
  }
  ray(t, e, s, n) {
    const a = this.camera;
    s.copy(a.position);
    n.set(t, e, 0.5).unproject(a).sub(s).normalize();
  }
  groundAt(t, e) {
    this.ray(t, e, this.o, this.d);
    return this.groundHit(this.o, this.d);
  }
  levelAt(t, e, s, n = new _()) {
    this.ray(t, e, this.o, this.d);
    const a = this.o;
    const i = this.d;
    if (a.y <= s) {
      return n.set(a.x, s, a.z);
    }
    const r = Math.max(-i.y, h1);
    const c = (a.y - s) / r;
    return n.set(a.x + i.x * c, s, a.z + i.z * c);
  }
  groundHit(t, e) {
    const s = this.board;
    const n = s.size;
    let a = 0;
    let i = Infinity;
    const r = (u, f, m, p) => {
      if (Math.abs(f) < 1e-9) {
        return u >= m && u <= p;
      }
      let w = (m - u) / f;
      let g = (p - u) / f;
      if (w > g) {
        [w, g] = [g, w];
      }
      a = Math.max(a, w);
      i = Math.min(i, g);
      return i > a;
    };
    if (
      !r(t.x, e.x, 0, n) ||
      !r(t.z, e.z, 0, n) ||
      !r(t.y, e.y, -1, this.top)
    ) {
      return null;
    }
    const c = (u) => t.y + e.y * u - s.height(t.x + e.x * u, t.z + e.z * u);
    const l = (u) => new _(t.x + e.x * u, t.y + e.y * u, t.z + e.z * u);
    if (c(a) <= 0) {
      return l(a);
    }
    const h = Math.max(Math.hypot(e.x, e.z), 0.25);
    const d = (s.cellM * 0.33) / h;
    for (let u = a; u < i; u += d) {
      const f = Math.min(u + d, i);
      if (c(f) <= 0) {
        let m = u;
        let p = f;
        for (let w = 0; w < 16; w++) {
          const g = (m + p) / 2;
          if (c(g) > 0) {
            m = g;
          } else {
            p = g;
          }
        }
        return l(p);
      }
    }
    return null;
  }
  ground(t, e) {
    const s = this.board.size;
    return this.board.height(qt.clamp(t, 0, s), qt.clamp(e, 0, s));
  }
  floorAt(t, e) {
    const s = Math.max(this.settings.clearance, 20);
    return (
      Math.max(
        this.ground(t, e),
        this.ground(t + s, e),
        this.ground(t - s, e),
        this.ground(t, e + s),
        this.ground(t, e - s),
      ) + this.settings.clearance
    );
  }
  eye(t, e) {
    Pr(t.yaw, t.pitch, e).multiplyScalar(t.distance);
    return e.set(e.x + t.x, e.y + t.y, e.z + t.z);
  }
  over(t) {
    const e = this.eye(t, this.e);
    return e.y - this.floorAt(e.x, e.z);
  }
  catch() {
    this.flushTurn();
    this.pan.set(0, 0);
    this.drift.set(0, 0);
    this.zoom.amount = 0;
    this.trail.length = 0;
    this.poke();
  }
  poke() {
    this.idle = 0;
  }
  grabPan(t, e, s) {
    const n = this.levelAt(e, s, t.y, this.v);
    this.pan.set(t.x - n.x, t.z - n.z);
    const a = this.pose;
    this.trail.push({
      t: performance.now(),
      x: a.x + this.pan.x,
      z: a.z + this.pan.y,
    });
    if (this.trail.length > 12) {
      this.trail.shift();
    }
    this.poke();
  }
  scrollPan(t, e, s, n, a) {
    const i = this.levelAt(e, s, t, this.v);
    const r = i.x;
    const c = i.z;
    const l = this.levelAt(n, a, t, this.v);
    this.pan.x += r - l.x;
    this.pan.y += c - l.z;
    this.poke();
  }
  panBy(t, e) {
    this.pose.x += t;
    this.pose.z += e;
    this.keepOn();
    this.unsettled = true;
  }
  letGo() {
    const t = this.settings;
    const e = this.trail;
    const s = performance.now();
    this.drift.set(0, 0);
    const n = Math.max(60, this.frameMs * 2.5);
    const a = Math.max(110, this.frameMs * 4.5);
    if (t.throws && e.length > 1 && s - e[e.length - 1].t < n) {
      const i = e[e.length - 1];
      let r = i;
      for (const l of e) {
        if (s - l.t < a) {
          r = l;
          break;
        }
      }
      const c = (i.t - r.t) / 1000;
      if (c > 0.012) {
        this.drift.set((i.x - r.x) / c, (i.z - r.z) / c);
        const l = this.pose.distance * 3;
        if (this.drift.length() > l) {
          this.drift.setLength(l);
        }
      }
    }
    e.length = 0;
  }
  orbit(t, e, s) {
    if (!this.turn.about.equals(s)) {
      this.turn.about.copy(s);
    }
    this.turn.yaw += t;
    this.turn.pitch += e;
    this.poke();
  }
  zoomAt(t, e, s = true) {
    this.zoom.amount += t;
    this.zoom.about.copy(e);
    this.zoom.lean = s;
    this.poke();
  }
  keys(t) {
    Object.assign(this.held, t);
    if (Object.values(t).some((e) => e !== 0)) {
      this.poke();
    }
  }
  leanAt(t) {
    const e = this.settings;
    return (1 - qt.smoothstep(t, e.leanNear, e.leanFar)) * e.zoomLean * ve;
  }
  unlifted(t, e) {
    return e.set(t.x, t.y - this.lift, t.z);
  }
  rotate(t, e, s) {
    const n = this.pose;
    const a = this.settings;
    const i = this.v.set(n.x - s.x, n.y - s.y, n.z - s.z);
    if (t) {
      i.applyAxisAngle(Ir, t);
      n.yaw += t;
      n.x = s.x + i.x;
      n.z = s.z + i.z;
    }
    let r = 0;
    if (e) {
      const c = a.pitchLeast * ve;
      const l = a.pitchMost * ve;
      r = qt.clamp(n.pitch + e, c, l) - n.pitch;
      const h = this.w.set(-Math.cos(n.yaw), 0, Math.sin(n.yaw));
      if (r < 0) {
        const d = Math.min(0, this.over(n));
        const u = {
          ...n,
        };
        const f = (m) => {
          const p = this.d.copy(i).applyAxisAngle(h, r * m);
          u.x = s.x + p.x;
          u.y = s.y + p.y;
          u.z = s.z + p.z;
          u.pitch = n.pitch + r * m;
          return this.over(u) >= d - 0.000001;
        };
        if (!f(1)) {
          let m = 0;
          let p = 1;
          for (let w = 0; w < 12; w++) {
            const g = (m + p) / 2;
            if (f(g)) {
              m = g;
            } else {
              p = g;
            }
          }
          r *= m;
        }
      }
      i.applyAxisAngle(this.w.set(-Math.cos(n.yaw), 0, Math.sin(n.yaw)), r);
      n.pitch += r;
    }
    n.x = s.x + i.x;
    n.y = s.y + i.y;
    n.z = s.z + i.z;
    this.unsettled = true;
    return r;
  }
  scale(t, e, s) {
    const n = this.pose;
    const a = this.settings;
    const i = n.distance;
    const r = this.r.copy(e);
    if (t > 0) {
      const b = this.board.size;
      const A = a.recentre * qt.smoothstep(i, b * 0.5, b * 1.3);
      r.x += (b / 2 - r.x) * A;
      r.z += (b / 2 - r.z) * A;
    }
    const c = Math.min(i, a.nearest);
    const l = qt.clamp(i * Math.exp(t), c, a.farthest);
    if (Math.abs(l - i) < 1e-9) {
      return 0;
    }
    const h = a.pitchLeast * ve;
    const d = a.pitchMost * ve;
    const u = (b) =>
      s
        ? qt.clamp(
            n.pitch - (this.leanAt(b) - this.leanAt(i)),
            Math.min(h, n.pitch),
            Math.max(d, n.pitch),
          ) - n.pitch
        : 0;
    const f = new _(n.x - r.x, n.y - r.y, n.z - r.z);
    const m = new _(-Math.cos(n.yaw), 0, Math.sin(n.yaw));
    const p = {
      ...n,
    };
    const w = (b, A) => {
      const v = i * Math.pow(l / i, b);
      const k = u(v);
      const z = this.d.copy(f).applyAxisAngle(m, k);
      z.multiplyScalar(v / i);
      A.x = r.x + z.x;
      A.y = r.y + z.y;
      A.z = r.z + z.z;
      A.distance = v;
      A.pitch = n.pitch + k;
    };
    const g = l < i ? Math.min(0, this.over(n)) : this.pastInland(n);
    const y = (b) => {
      w(b, p);
      if (l < i) {
        return this.over(p) >= g - 0.000001;
      } else {
        return this.pastInland(p) <= g + 0.000001;
      }
    };
    let M = 1;
    if ((l < i || (a.inland > 0 && a.inlandStops)) && !y(1)) {
      let b = 0;
      let A = 1;
      for (let v = 0; v < 12; v++) {
        const k = (b + A) / 2;
        if (y(k)) {
          b = k;
        } else {
          A = k;
        }
      }
      M = b;
    }
    w(M, n);
    this.keepOn();
    this.unsettled = true;
    return M;
  }
  pastInland(t) {
    const e = this.board.size;
    const s = qt.clamp(this.settings.inland, 0, e / 2 - 1);
    if (s <= 0) {
      return 0;
    }
    const n = this.eye(t, this.inlandEye);
    const a = (i, r) => Math.max(0, s - i, i - (e - s), s - r, r - (e - s));
    return Math.max(a(n.x, n.z), a(t.x, t.z));
  }
  keepOn() {
    const t = this.board.size;
    const e = qt.clamp(this.settings.inland, 0, t / 2 - 1);
    const s = this.pose;
    s.x = qt.clamp(s.x, e, t - e);
    s.z = qt.clamp(s.z, e, t - e);
    if (e <= 0) {
      return;
    }
    const n = this.eye(s, this.e);
    s.x += qt.clamp(n.x, e, t - e) - n.x;
    s.z += qt.clamp(n.z, e, t - e) - n.z;
    s.x = qt.clamp(s.x, e, t - e);
    s.z = qt.clamp(s.z, e, t - e);
  }
  flushTurn() {
    const t = this.turn;
    if (t.yaw || t.pitch) {
      this.rotate(t.yaw, t.pitch, this.unlifted(t.about, this.o));
    }
    t.yaw = 0;
    t.pitch = 0;
  }
  update(t) {
    const e = this.settings;
    const s = this.pose;
    this.idle += t;
    this.frameMs += (t * 1000 - this.frameMs) * 0.2;
    const n = e.follow > 0 ? 1 - Math.exp(-t * e.follow) : 1;
    if (this.pan.lengthSq() > 0) {
      const u = this.pan.length() < 0.01 ? 1 : n;
      this.panBy(this.pan.x * u, this.pan.y * u);
      this.pan.multiplyScalar(1 - u);
    }
    if (this.drift.lengthSq() > 0) {
      this.panBy(this.drift.x * t, this.drift.y * t);
      this.drift.multiplyScalar(Math.exp(-t * e.throwDecay));
      if (this.drift.length() < s.distance * 0.004) {
        this.drift.set(0, 0);
      }
    }
    const a = this.turn;
    if (a.yaw || a.pitch) {
      const f = Math.abs(a.yaw) + Math.abs(a.pitch) < 0.0001 ? 1 : n;
      const m = a.yaw * f;
      const p = a.pitch * f;
      a.yaw -= m;
      a.pitch -= p;
      const w = this.rotate(m, p, this.unlifted(a.about, this.o));
      if (Math.abs(w - p) > 1e-7 && Math.sign(a.pitch) === Math.sign(p)) {
        a.pitch = 0;
      }
    }
    const i = this.zoom;
    if (i.amount) {
      const u = e.zoomGlide > 0 ? 1 - Math.exp(-t * e.zoomGlide) : 1;
      const f = Math.abs(i.amount) < 0.0001 ? 1 : u;
      const m = i.amount * f;
      i.amount -= m;
      if (this.scale(m, this.unlifted(i.about, this.o), i.lean) < 1) {
        i.amount = 0;
      }
    }
    this.keysFor(t);
    if (!this.holding && e.idleSpin > 0 && this.idle > e.idleAfter) {
      const u = Math.min(1, (this.idle - e.idleAfter) / 3);
      this.rotate(
        e.idleSpin * ve * t * u,
        0,
        this.unlifted(this.centre, this.o),
      );
    }
    const r = e.pitchLeast * ve;
    const c = e.pitchMost * ve;
    if (s.pitch < r - 0.000001 || s.pitch > c + 0.000001) {
      s.pitch += (qt.clamp(s.pitch, r, c) - s.pitch) * n;
    }
    if (e.inland > 0) {
      this.keepOn();
    }
    const l = this.eye(s, this.v);
    const h = Math.max(0, this.floorAt(l.x, l.z) - l.y);
    const d = h > this.lift ? e.liftRise : e.liftFall;
    this.lift += (h - this.lift) * (1 - Math.exp(-t * d));
    this.place();
    if (this.still) {
      this.settle();
    }
  }
  keysFor(t) {
    const e = this.settings;
    const s = this.keyVelocity;
    const n = this.held;
    const a = 1 - Math.exp(-t * e.keyEase);
    for (const d of Object.keys(s)) {
      s[d] += (n[d] - s[d]) * a;
      if (Math.abs(s[d]) < 0.001 && !n[d]) {
        s[d] = 0;
      }
    }
    if (!s.across && !s.ahead && !s.round && !s.over && !s.inOut) {
      return;
    }
    const i = this.pose;
    const r = e.keyPan * i.distance * t;
    const c = Math.cos(i.yaw);
    const l = Math.sin(i.yaw);
    this.panBy(
      (s.across * c - s.ahead * l) * r,
      (-s.across * l - s.ahead * c) * r,
    );
    const h = this.unlifted(this.centre, this.o);
    if (s.round || s.over) {
      this.rotate(
        -s.round * e.keyTurn * ve * t,
        s.over * e.keyTilt * ve * t,
        h,
      );
    }
    if (s.inOut) {
      this.scale(s.inOut * e.keyZoom * t, h, true);
    }
  }
  get still() {
    return (
      !this.holding &&
      this.pan.lengthSq() === 0 &&
      this.drift.lengthSq() === 0 &&
      !this.turn.yaw &&
      !this.turn.pitch &&
      !this.zoom.amount &&
      Object.values(this.keyVelocity).every((t) => t === 0)
    );
  }
  settle() {
    if (!this.unsettled) {
      return;
    }
    this.unsettled = false;
    const t = this.centre;
    const s = this.camera.position.distanceTo(t);
    if (!(s > 1)) {
      return;
    }
    const n = this.pose;
    n.x = t.x;
    n.y = t.y - this.lift;
    n.z = t.z;
    n.distance = s;
  }
  place() {
    const t = this.pose;
    const e = this.camera;
    const s = this.w.set(t.x, t.y + this.lift, t.z);
    const n = Pr(t.yaw, t.pitch, this.v).multiplyScalar(t.distance).add(s);
    const a = this.ground(n.x, n.z) + l1;
    if (n.y < a) {
      this.lift += a - n.y;
      s.y += a - n.y;
      n.y = a;
    }
    e.position.copy(n);
    e.up.copy(Ir);
    e.lookAt(s);
    const i = t.distance;
    const r = n.y - this.ground(n.x, n.z);
    e.near = qt.clamp(Math.min(i * 0.02, r * 0.5), 0.5, 50);
    e.far = i + this.board.size * 4;
    e.updateProjectionMatrix();
    e.updateMatrixWorld();
    this.o.copy(n);
    this.d.subVectors(s, n).normalize();
    const c = this.groundHit(this.o, this.d);
    this.centre.copy(c ?? s);
  }
}
const Fr = 140;
const Er = 5;
const jr = (o) => Math.round(o / Er) * Er;
function Hr(...o) {
  let t = 2166136261;
  for (const e of o) {
    t = Math.imul(t ^ (e | 0), 16777619);
    t ^= t >>> 15;
    t = Math.imul(t, 739982445);
    t ^= t >>> 12;
  }
  return t >>> 0;
}
function Ec(o, t) {
  const e = [];
  for (const s of o) {
    if (s.kind !== "village" && s.kind !== "town") {
      continue;
    }
    const n = [s.x, s.z];
    e.push({
      key: Go(s.kind, n),
      kind: s.kind,
      at: n,
      reach: s.reach ?? (s.kind === "town" ? t.townReach : t.villageReach),
    });
  }
  return e;
}
function u1(o, t, e, s) {
  let n = null;
  let a = Infinity;
  for (const i of o) {
    if (i.kind !== "village" && i.kind !== "town") {
      continue;
    }
    const r = i.reach ?? (i.kind === "town" ? t.townReach : t.villageReach);
    const c = Math.hypot(i.x - e, i.z - s);
    if (c < Math.max(120, r * 0.75) && c < a) {
      a = c;
      n = i;
    }
  }
  return n;
}
function d1(o, t, e, s) {
  const a = o.landHeightAt(t + 20, e) - o.landHeightAt(t - 20, e);
  let r = -(o.landHeightAt(t, e + 20) - o.landHeightAt(t, e - 20));
  let c = a;
  const l = Math.hypot(r, c);
  if (l < 0.001) {
    r = 1;
    c = 0.3;
  } else {
    r /= l;
    c /= l;
  }
  const h = o.size;
  const d = (u) => Math.min(h - 30, Math.max(30, u));
  return [
    [d(t - r * s * 0.5), d(e - c * s * 0.5)],
    [t, e],
    [d(t + r * s * 0.5), d(e + c * s * 0.5)],
  ];
}
function mf(o, t, e, s, n = true) {
  const a = t === "town";
  const i = a ? 3 : 2;
  const r = a ? o.settings.townReach : o.settings.villageReach;
  const c = {
    mode: "none",
    group: null,
    plan: null,
    through: null,
    why: null,
    at: [e, s],
    reach: r,
    level: i,
  };
  if (!n) {
    const v = o.nearest(e, s);
    if (!v.point || v.far > Fr) {
      return c;
    } else {
      o.paint(e, s, r, i);
      return {
        ...c,
        mode: "more",
      };
    }
  }
  const l = [jr(e), jr(s)];
  c.at = l;
  const h = u1(o.groups(), o.settings, l[0], l[1]);
  if (h && (!a || h.kind !== "village")) {
    o.paint(l[0], l[1], r, i);
    return {
      ...c,
      mode: "more",
      group: h,
    };
  }
  const d = h ?? null;
  const u = d ? [d.x, d.z] : l;
  const f = o.patch;
  let m = [];
  const p = `t${u[0]},${u[1]}`;
  const w = o.nearest(u[0], u[1]);
  if (!w.point || w.far > Fr) {
    const v = d1(f, u[0], u[1], r * 2 + 60);
    m = o.roads.ways(v, "road", {
      nearest: (k, z) => o.nearest(k, z),
      avoid: (k, z) => o.avoid(k, z),
      lines: o.lines(),
      junctions: o.junctions(),
    });
    if (!m.length) {
      return {
        ...c,
        why: "No way for a road here",
      };
    }
  }
  const g = (v) => (v ? `${p}.${v}` : p);
  const y = o.streets();
  m.forEach((v, k) => {
    y.push({
      id: -1 - k,
      points: v.points,
      half: ne.road / 2,
      name: g(k),
    });
  });
  const M = f.land.planet.spec.seed;
  const b = Yd({
    kind: t,
    seed: Hr(M, Math.round(u[0]), Math.round(u[1]), 17),
    at: u,
    streets: y,
    reach: r,
    half: ne.street / 2,
    free: (v, k) => o.free(v, k),
    height: (v, k) => f.landHeightAt(v, k),
    water: (v, k) => o.towns.water(v, k),
    taken: (v, k) => o.taken(v, k),
    options: o.towns.plan,
  });
  c.plan = b;
  c.through = m[0] ?? null;
  if (b.why) {
    return {
      ...c,
      why: `No room for a ${t} here: ${b.why}`,
    };
  }
  m.forEach((v, k) => {
    o.lay(v.points, "road", {
      name: g(k),
      laid: v,
    });
  });
  for (const v of b.streets) {
    o.lay([v.from, v.to], "street", {
      straight: true,
      join: false,
      name: v.name,
    });
  }
  if (d) {
    o.dropGroup(d);
  }
  const A = o.addGroup(t, b.at[0], b.at[1], r);
  if (d) {
    for (const v of d.joined) {
      A.joined.add(v);
    }
  }
  b.fields.forEach((v, k) => {
    o.farm(
      v.at,
      v.metres,
      Hr(M, Math.round(v.at[0]), Math.round(v.at[1]), k, 23),
      A,
    );
  });
  o.paint(b.at[0], b.at[1], r, i);
  jc(o, A);
  return {
    ...c,
    mode: d ? "grow" : "new",
    group: A,
    at: b.at,
  };
}
function jc(o, t) {
  if (!o.settings.autoJoin) {
    return;
  }
  let e = null;
  let s = o.settings.joinReach;
  for (const a of o.groups()) {
    if (a.id === t.id || t.joined.has(a.id)) {
      continue;
    }
    const i = Math.hypot(a.x - t.x, a.z - t.z);
    if (i < s && i > 120) {
      s = i;
      e = a;
    }
  }
  if (!e) {
    return;
  }
  const n = o.lines();
  if (f1(n, sa(o, t, e), sa(o, e, t))) {
    t.joined.add(e.id);
    e.joined.add(t.id);
    return;
  }
  Hc(o, t, e);
}
function f1(o, t, e) {
  const s = new li(o);
  const n = s.near(t[0], t[1], 3);
  const a = s.near(e[0], e[1], 3);
  if (!n || !a) {
    return false;
  }
  if (n.line === a.line) {
    return true;
  }
  const i = nd(o);
  return i[n.line] === i[a.line];
}
function sa(o, t, e) {
  if (t.kind === "village" || t.kind === "town") {
    const n = Math.hypot(e.x - t.x, e.z - t.z) || 1;
    const a =
      t.reach ??
      (t.kind === "town" ? o.settings.townReach : o.settings.villageReach);
    const i = Math.min(a * 0.9, n * 0.45);
    const r = [t.x + ((e.x - t.x) / n) * i, t.z + ((e.z - t.z) / n) * i];
    const c = o.nearest(r[0], r[1]);
    if (c.point && c.far < 160) {
      return c.point;
    }
  }
  const s = o.nearest(t.x, t.z);
  if (s.point && s.far < 160) {
    return s.point;
  } else {
    return [t.x, t.z];
  }
}
function Hc(o, t, e) {
  const s = [sa(o, t, e), sa(o, e, t)];
  const n = o.roads.ways(s, "road", {
    nearest: (a, i) => o.nearest(a, i),
    avoid: (a, i) => o.avoid(a, i),
    lines: o.lines(),
    junctions: o.junctions(),
  });
  if (!n.length && !o.roads.way(s, "road")) {
    return null;
  }
  for (const a of n) {
    o.lay(a.points, "road", {
      laid: a,
    });
  }
  t.joined.add(e.id);
  e.joined.add(t.id);
  if (n.length) {
    o.tracks();
    o.relay();
  }
  return n;
}
function m1(o, t, e, s, n) {
  const a = s.fewest + (o % (Math.max(s.most, s.fewest) - s.fewest + 1));
  const i = [];
  const r = s.apart;
  for (let c = 0; c < 40 && i.length < a; c++) {
    const l = (o % 628) / 100 + c * 2.39996;
    const h = c === 0 ? 0 : r * (0.8 + (c % 3) * 0.35);
    const d = t + Math.cos(l) * h;
    const u = e + Math.sin(l) * h;
    if (!i.some(([f, m]) => Math.hypot(f - d, m - u) < r * 0.93)) {
      if (n(d, u)) {
        i.push([d, u]);
      }
    }
  }
  return i;
}
function Rc(o, t, e, s) {
  let n = 0;
  for (const [a, i] of e) {
    const r = Math.hypot(a - o, i - t);
    if (r < 45) {
      n += (1 - r / 45) * 6;
    }
  }
  return n + s.count(o, t, 14) * 4;
}
class pf {
  constructor(t) {
    x(this, "patch");
    x(this, "roads");
    x(this, "towns");
    x(this, "settings");
    x(this, "laid", []);
    x(this, "gone", new Set());
    x(this, "farms", []);
    x(this, "joins");
    x(this, "density");
    x(this, "groupList");
    x(this, "last", null);
    x(this, "lots");
    x(this, "areas", []);
    x(this, "houses");
    x(this, "next", 1000000);
    x(this, "nextGroup", -1);
    this.patch = t.patch;
    this.roads = t.roads;
    this.towns = t.towns;
    this.settings = t.settings;
    for (const e of t.roads.roads.values()) {
      if (!e.going && e.kind !== "track") {
        this.laid.push({
          id: e.id,
          kind: e.kind,
          name: e.name,
          points: e.points,
          made: false,
        });
      }
    }
    this.joins = t.roads.junctions.slice();
    this.density = t.towns.density.slice();
    this.groupList = [...t.groups].map((e) => ({
      ...e,
      steads: e.steads.slice(),
      joined: new Set(e.joined),
    }));
    this.houses = t.houses.slice();
    this.lots = t.towns.lots;
    this.last = t.towns.last;
  }
  around(t, e) {
    this.areas.push({
      at: t,
      r: e,
    });
  }
  nearest(t, e) {
    let s = null;
    let n = Infinity;
    for (const a of this.laid) {
      if (this.gone.has(a.name)) {
        continue;
      }
      const i = a.points;
      for (let r = 1; r < i.length; r++) {
        const c = An(t, e, i[r - 1], i[r]);
        if (c < n) {
          n = c;
          const l = i[r][0] - i[r - 1][0];
          const h = i[r][1] - i[r - 1][1];
          const d = l * l + h * h;
          const u =
            d > 0
              ? Math.max(
                  0,
                  Math.min(
                    1,
                    ((t - i[r - 1][0]) * l + (e - i[r - 1][1]) * h) / d,
                  ),
                )
              : 0;
          s = [i[r - 1][0] + l * u, i[r - 1][1] + h * u];
        }
      }
    }
    return {
      point: s,
      far: n,
    };
  }
  lay(t, e, s) {
    const n =
      s.laid ??
      this.roads.way(t, e, {
        ...s,
        nearest: (r, c) => this.nearest(r, c),
        avoid: s.avoid === undefined ? (r, c) => this.avoid(r, c) : s.avoid,
      });
    if (!n) {
      return null;
    }
    const a = s.name ?? wc(e, n.points);
    this.gone.delete(a);
    this.laid.push({
      id: this.next++,
      kind: e,
      name: a,
      points: n.points,
      made: true,
      way: n,
    });
    if (e !== "track") {
      for (const r of n.joined) {
        this.joins.push(r);
      }
    }
    const i = n.points;
    if (e === "road") {
      this.around(i[0], 260);
      this.around(i[i.length - 1], 260);
    }
    return n;
  }
  streets() {
    return ui(this.laid.filter((t) => !this.gone.has(t.name)));
  }
  lines() {
    return this.laid
      .filter((t) => !this.gone.has(t.name) && t.kind !== "track")
      .map((t) => ({
        points: t.points,
        half: ne[t.kind] / 2,
      }));
  }
  junctions() {
    return this.joins;
  }
  farm(t, e, s, n) {
    this.farms.push({
      at: t,
      metres: e,
      seed: s,
    });
    this.houses.push(t);
    n.steads.push(-1);
  }
  paint(t, e, s, n) {
    Pc(this.density, this.patch.size, t, e, s, n);
    this.around([t, e], s + 120);
    this.relay();
  }
  relay() {
    const t = {
      streets: () => this.streets(),
      addSide: (n) =>
        !!this.lay([n.from, n.to], "street", {
          straight: true,
          join: false,
          name: n.key,
        }),
      removeSide: (n) => {
        this.gone.add(n);
      },
    };
    const e = this.towns.input();
    const s = this.areas;
    this.last = hi(t, {
      ...e,
      junctions: this.joins,
      places: Ec(this.groupList, this.settings),
      density: (n, a) => Va(this.density, this.patch.size, n, a),
      free: (n, a) => this.free(n, a),
      within: (n, a) =>
        s.some((i) => Math.hypot(n - i.at[0], a - i.at[1]) < i.r),
    });
    this.lots = new Wa(this.last.lots);
  }
  groups() {
    return this.groupList;
  }
  addGroup(t, e, s, n) {
    const a = {
      id: this.nextGroup--,
      kind: t,
      x: e,
      z: s,
      reach: n,
      steads: [],
      joined: new Set(),
    };
    this.groupList.push(a);
    return a;
  }
  dropGroup(t) {
    const e = this.groupList.findIndex((s) => s.id === t.id);
    if (e >= 0) {
      this.groupList.splice(e, 1);
    }
  }
  tracks() {}
  avoid(t, e) {
    return Rc(t, e, this.houses, this.lots);
  }
  free(t, e) {
    if (!this.towns.freeAt(t, e)) {
      return false;
    }
    for (const s of this.farms) {
      if (Math.hypot(s.at[0] - t, s.at[1] - e) < s.metres * 0.42) {
        return false;
      }
    }
    return true;
  }
  taken(t, e) {
    return Va(this.density, this.patch.size, t, e) > 0.4;
  }
  made() {
    return this.laid.filter((t) => t.made && !this.gone.has(t.name));
  }
}
const p1 = /^t-?\d+,-?\d+(\.\d+)?$/;
function Aa(...o) {
  let t = 2166136261;
  for (const e of o) {
    t = Math.imul(t ^ (e | 0), 16777619);
    t ^= t >>> 15;
    t = Math.imul(t, 739982445);
    t ^= t >>> 12;
  }
  return t >>> 0;
}
function g1() {
  return {
    eraseFells: true,
    autoJoin: true,
    joinReach: 1800,
    trackReach: 260,
    townSlope: 0.3,
    villageReach: 170,
    townReach: 320,
    woodsReach: 200,
    eraseReach: 600,
    fieldsReach: 130,
    hamletFewest: 7,
    hamletMost: 12,
    hamletApart: 177,
    buildSpeed: 1,
  };
}
class gf {
  constructor(t, e) {
    x(this, "stage");
    x(this, "sky");
    x(this, "clouds");
    x(this, "air");
    x(this, "board", null);
    x(this, "view", null);
    x(this, "forest", null);
    x(this, "grass", null);
    x(this, "plants", null);
    x(this, "camera", null);
    x(this, "roads", null);
    x(this, "steads", null);
    x(this, "towns", null);
    x(this, "judge", null);
    x(this, "cameraSettings", Fc());
    x(this, "hour", 15.5);
    x(this, "hourRate", 0);
    x(this, "settings", g1());
    x(this, "shown", {
      trees: true,
      roads: true,
      homesteads: true,
      towns: true,
    });
    x(this, "held", false);
    x(this, "onBoard", () => {});
    x(this, "onLeave", () => {});
    x(this, "composeTimer", 0);
    x(this, "groups", new Map());
    x(this, "nextGroup", 1);
    x(this, "tracks", new Map());
    x(this, "maker", null);
    x(this, "events");
    x(this, "stops", []);
    x(this, "keepVersion", -1);
    x(this, "roadVersion", -1);
    x(this, "tidyIn", 0);
    x(this, "waterTable", 0);
    this.stage = t;
    this.events = e;
    t.renderer.shadowMap.enabled = true;
    this.sky = new ah(t.renderer, t.scene);
    this.air = new Ah(t, this.sky);
    this.sky.setFog(!this.air.settings.on);
    this.clouds = new Yo(t, this.sky, this.air);
    this.air.onCompose = () => {
      clearTimeout(this.composeTimer);
      this.composeTimer = window.setTimeout(() => this.clouds.compose(), 120);
    };
    this.stops.push(t.onFrame((s) => this.frame(s)));
  }
  get placed() {
    return this.groups;
  }
  async open(t = Ai.seed) {
    this.events.onBusy("Forming the land");
    try {
      const e = await a1(o1(t)).catch(() => this.make(t));
      this.show(e);
    } catch (e) {
      this.events.onError(e instanceof Error ? e.message : String(e));
    }
    this.events.onBusy(null);
  }
  async make(t) {
    this.maker ??= i1();
    this.events.onBusy("Forming the land");
    return this.maker.make(
      {
        ...Ai,
        seed: t,
      },
      (e) => this.events.onBusy(`Forming the land: ${e}`),
    );
  }
  async newWorld(t = Math.floor(Math.random() * 1000000) + 11) {
    try {
      this.show(await this.make(t));
    } catch (e) {
      this.events.onError(e instanceof Error ? e.message : String(e));
    }
    this.events.onBusy(null);
    this.events.onChange();
  }
  parts() {
    return [
      this.view,
      this.forest,
      this.grass,
      this.plants,
      this.roads,
      this.steads,
      this.towns,
    ];
  }
  show(t) {
    var p;
    const { scene: e } = this.stage;
    if (this.board) {
      this.onLeave();
    }
    for (const w of this.parts()) {
      if (w) {
        e.remove(w.group);
        w.dispose();
      }
    }
    this.groups.clear();
    this.tracks.clear();
    const s = new L0(t);
    const n = new Q0(s, Z0(t));
    this.board = n;
    n.groves = Fi(n);
    Ei(n);
    this.sky.fit(n.size, -70);
    this.clouds.fit(n.size);
    this.air.fit(n.size, -70);
    const a = new Rh(n, this.sky);
    if (this.waterTable) {
      a.water.setTable(this.waterTable);
    }
    this.air.shadowFrom(a.sun);
    const i = new eu(n, a);
    const r = new ou(n, a);
    const c = new ad(n);
    const l = new Id(n, jd);
    const h = new n1(n, c, {
      growing: l.growingMaterial,
      done: l.buildingsMaterial,
    });
    const d = new tu(s);
    const u = new qu(n, a, l);
    Object.assign(this, {
      view: a,
      forest: i,
      grass: r,
      plants: u,
      roads: c,
      steads: l,
      towns: h,
      judge: d,
    });
    c.use = l.use = h.use = a.use;
    l.groundAt = (w, g) => a.groundAt(w, g)[0];
    l.groundStep = n.size / (a.heightSide - 1);
    c.groundAt = l.groundAt;
    c.onGrade = (w) => {
      a.regrade(w);
      const g = n.grade.step;
      const [y, M, b, A] = [w.x0 - g, w.z0 - g, w.x1 + g, w.z1 + g];
      i.settle(y, M, b, A);
      r.regrade(y, M, b, A);
      u.regrade(y, M, b, A);
      l.regrade(y, M, b, A);
    };
    h.free = (w, g) => {
      const y = n.cellAt(w, g);
      if (s.land(y, 1) < 0.15 || s.cover(y, 3) > 0.5) {
        return false;
      }
      const M = s.water(y, 0);
      const b = Zs(s.land(y, 2), s.land(y, 3));
      if (Math.min(M, M < 1.5 ? b : 8) < 0.12) {
        return false;
      }
      const A = 6;
      if (
        Math.hypot(
          n.landHeightAt(w + A, g) - n.landHeightAt(w - A, g),
          n.landHeightAt(w, g + A) - n.landHeightAt(w, g - A),
        ) /
          (A * 2) >
        this.settings.townSlope
      ) {
        return false;
      }
      for (const k of l.steads.values()) {
        if (k.going) {
          continue;
        }
        const z = (k.metres ?? $e) * 0.42;
        if (Math.hypot(k.x - w, k.z - g) < z) {
          return false;
        }
      }
      return true;
    };
    h.places = () => Ec(this.groups.values(), this.settings);
    h.water = (w, g) => {
      const y = n.cellAt(w, g);
      if (s.land(y, 1) < 0.15) {
        return true;
      }
      const M = s.water(y, 0);
      const b = Zs(s.land(y, 2), s.land(y, 3));
      return Math.min(M, M < 1.5 ? b : 8) < 0.12;
    };
    const f = new WeakMap();
    h.onTrees = (w) => {
      l.extra = w.flatMap((g) => {
        let y = f.get(g.tree);
        if (!y) {
          y = {
            version: -1,
            cut: false,
            wet: n.wet(g.x, g.z),
          };
          f.set(g.tree, y);
        }
        if (y.version !== c.version) {
          y.version = c.version;
          y.cut = c.covers(g.x, g.z, Math.min(2, g.tree.crown * 0.4));
        }
        if (y.wet) {
          return [];
        } else {
          return [
            {
              x: g.x,
              z: g.z,
              height: g.tree.height,
              crown: g.tree.crown,
              kind: g.tree.kind,
              grown: g.grown,
              cut: y.cut,
            },
          ];
        }
      });
    };
    l.clearOf = (w, g, y) => !c.covers(w, g, y);
    l.wildKind = (w, g, y, M) => i.kindAt(w, g, y, M);
    c.avoid = (w, g) => Rc(w, g, this.houses(), h.lots);
    l.onMade = (w) => {
      this.trackFor(w);
      this.events.onChange();
    };
    for (const w of [a, i, r, u, c, l, h]) {
      e.add(w.group);
    }
    const m =
      this.camera && !this.camera.atStart ? this.camera.pose : undefined;
    this.camera = new ea(
      this.stage.camera,
      n,
      m && {
        x: m.x,
        z: m.z,
        distance: m.distance,
        yaw: m.yaw,
        pitch: m.pitch,
      },
      this.cameraSettings,
    );
    this.showParts();
    if ((p = this.boardShown) != null) {
      p.call(this);
    }
    this.onBoard();
    this.events.onChange();
  }
  setWaterTable(t) {
    var e;
    this.waterTable = t;
    if ((e = this.view) != null) {
      e.water.setTable(t);
    }
    this.events.onChange();
  }
  showParts() {
    const {
      forest: t,
      roads: e,
      steads: s,
      towns: n,
      plants: a,
      shown: i,
    } = this;
    if (t) {
      t.group.visible = i.trees;
    }
    if (a) {
      a.hidden = !i.homesteads;
    }
    if (e) {
      e.group.visible = i.roads;
    }
    if (s) {
      s.group.visible = i.homesteads;
    }
    if (n) {
      n.group.visible = i.towns;
    }
  }
  relayTowns() {
    var t;
    if ((t = this.towns) != null) {
      t.layout();
    }
    this.events.onChange();
  }
  redrawRoads() {
    var t;
    var e;
    if ((t = this.roads) != null) {
      t.redraw();
    }
    if ((e = this.towns) != null) {
      e.layout();
    }
    this.events.onChange();
  }
  retrack() {
    const { roads: t, steads: e } = this;
    if (!!t && !!e) {
      for (const [s, n] of this.tracks) {
        const a = e.steads.get(s);
        if (!a) {
          continue;
        }
        const [i, r] = e.house(a);
        if (t.nearest(i, r).far > this.settings.trackReach) {
          t.remove(n);
          this.tracks.delete(s);
        }
      }
      for (const s of e.steads.values()) {
        this.trackFor(s);
      }
      this.events.onChange();
    }
  }
  rewood() {
    const t = this.board;
    if (t) {
      t.groves = Fi(t);
      Ei(t);
    }
  }
  setHour(t) {
    this.hour = t;
    this.events.onChange();
  }
  declareSky(t) {
    ih(t, this.sky, () => {
      var e;
      if ((e = this.view) == null) {
        return undefined;
      } else {
        return e.setHour(this.hour);
      }
    });
    dh(t, this.clouds, {
      wind: false,
    });
    Sh(t, this.air);
  }
  group(t, e, s) {
    var a;
    const n = {
      id: this.nextGroup++,
      kind: t,
      x: e,
      z: s,
      steads: [],
      joined: new Set(),
    };
    this.groups.set(n.id, n);
    if ((a = this.grouped) != null) {
      a.call(this, n);
    }
    return n;
  }
  nearGroup(t, e, s, n) {
    let a = null;
    let i = s;
    for (const r of this.groups.values()) {
      if (n && !n.includes(r.kind)) {
        continue;
      }
      const c = Math.hypot(r.x - t, r.z - e);
      if (c < i) {
        i = c;
        a = r;
      }
    }
    return a;
  }
  farmland(t, e) {
    const { board: s, steads: n, roads: a, towns: i } = this;
    return Dh(
      {
        patch: s,
        steads: n,
        roads: a,
        towns: i,
      },
      t,
      e,
      this.settings.fieldsReach,
      (r, c) => this.joinTarget(r, c),
    );
  }
  joinTarget(t, e) {
    if (!this.settings.autoJoin || !this.roads) {
      return null;
    }
    let s = null;
    let n = this.settings.joinReach;
    for (const i of this.groups.values()) {
      const r = Math.hypot(i.x - t, i.z - e);
      if (r < n && r > 120) {
        n = r;
        s = i;
      }
    }
    if (!s) {
      return null;
    }
    const a = this.roads.nearest(s.x, s.z);
    if (a.point && a.far < 160) {
      return a.point;
    } else {
      return [s.x, s.z];
    }
  }
  builtNear(t, e, s) {
    var n;
    var a;
    if (
      ((n = this.steads) != null && n.near(t, e, s).length) ||
      (this.steads && $h(this.steads, t, e, s * 0.5))
    ) {
      return true;
    } else {
      return (
        (((a = this.towns) == null ? undefined : a.densityAt(t, e)) ?? 0) > 0.4
      );
    }
  }
  hamlet(t, e) {
    const { steads: s, judge: n, board: a, roads: i } = this;
    if (!s || !n || !a || !i) {
      return "No land yet";
    }
    const r = Aa(a.land.planet.spec.seed, Math.round(t), Math.round(e), 5);
    const { hamletFewest: c, hamletMost: l, hamletApart: h } = this.settings;
    const d = m1(
      r,
      t,
      e,
      {
        fewest: c,
        most: l,
        apart: h,
      },
      (w, g) => {
        if (this.builtNear(w, g, 60)) {
          return false;
        }
        const y = a.cellAt(w, g);
        return !!n.judgeCell(y.face, y.i, y.j);
      },
    );
    if (d.length < 2) {
      return "No room for a hamlet here";
    }
    const u = this.group("hamlet", t, e);
    const f = ["compound", "riverside", "forestGarden"];
    d.forEach(([w, g], y) => {
      const M = a.cellAt(w, g);
      const b = n.judgeCell(M.face, M.i, M.j);
      const A = s.add({
        x: w,
        z: g,
        seed: Aa(r, y),
        place: (b == null ? undefined : b.place) ?? "forest",
        character: y === 0 ? "compound" : f[(r + y) % f.length],
        metres: 150,
        set: u.id,
      });
      u.steads.push(A.id);
    });
    const [m, p] = d[0];
    for (const [w, g] of d.slice(1)) {
      i.addAll(
        [
          [m, p],
          [w, g],
        ],
        "track",
        {
          join: false,
        },
      );
    }
    this.joinNearest(u);
    return null;
  }
  houses() {
    const t = this.steads;
    if (!t) {
      return [];
    }
    const e = [];
    for (const s of t.steads.values()) {
      if (!s.going) {
        e.push(t.house(s));
      }
    }
    return e;
  }
  engine() {
    const { board: t, roads: e, towns: s, steads: n } = this;
    if (!t || !e || !s || !n) {
      return null;
    } else {
      return {
        patch: t,
        roads: e,
        towns: s,
        settings: this.settings,
        nearest: (a, i) => {
          const r = e.nearest(a, i);
          return {
            point: r.point,
            far: r.far,
          };
        },
        lay: (a, i, r) => e.add(a, i, r),
        streets: () => ui(e.roads.values()),
        lines: () => e.lines(),
        junctions: () => e.junctions,
        farm: (a, i, r, c) => {
          const l = n.add({
            x: a[0],
            z: a[1],
            seed: r,
            place: "plains",
            character: "stripFarm",
            fieldsOnly: true,
            metres: i,
            set: c.id,
          });
          c.steads.push(l.id);
        },
        paint: (a, i, r, c) => s.paint(a, i, r, c),
        relay: () => s.layout(),
        groups: () => this.groups.values(),
        addGroup: (a, i, r, c) => {
          const l = this.group(a, i, r);
          l.reach = c;
          return l;
        },
        dropGroup: (a) => {
          var i;
          this.groups.delete(a.id);
          if ((i = this.grouped) != null) {
            i.call(this, a, true);
          }
        },
        tracks: () => {
          for (const a of n.steads.values()) {
            this.trackFor(a);
          }
        },
        avoid: (a, i) => {
          var r;
          return ((r = e.avoid) == null ? undefined : r.call(e, a, i)) ?? 0;
        },
        free: (a, i) => s.freeAt(a, i),
        taken: (a, i) => s.densityAt(a, i) > 0.4,
      };
    }
  }
  joinNearest(t) {
    const e = this.engine();
    if (e) {
      jc(e, t);
    }
  }
  connect(t, e) {
    const s = this.engine();
    if (s) {
      Hc(s, t, e);
    }
  }
  tidyRoads() {
    const { roads: t, towns: e, board: s } = this;
    if (!t || !e || !s || !e.last) {
      return;
    }
    const n = e.settings.front;
    const a = [...t.roads.values()].filter((c) => !c.going);
    const i = this.houses();
    let r = false;
    for (const c of a) {
      if (c.kind !== "road" || !p1.test(c.name)) {
        continue;
      }
      const l = [];
      const h = `l${c.name}.`;
      for (const f of e.last.lots) {
        if (f.key.startsWith(h)) {
          l.push({
            at: f.front,
            reach: 16,
          });
        }
      }
      for (const f of e.last.squares) {
        l.push({
          at: f.at,
          reach: f.radius + 6,
        });
      }
      const d = ne[c.kind] / 2;
      for (const f of a) {
        if (f.id === c.id) {
          continue;
        }
        const m = d + ne[f.kind] / 2 + 2;
        const p = f.points;
        for (
          let w = 0;
          w < p.length;
          w += w === 0 || w >= p.length - 3 ? 1 : 2
        ) {
          l.push({
            at: p[w],
            reach: m,
          });
        }
      }
      for (const f of i) {
        l.push({
          at: f,
          reach: 24,
        });
      }
      for (const f of c.points) {
        if (Math.min(f[0], f[1], s.size - f[0], s.size - f[1]) < 40) {
          l.push({
            at: f,
            reach: 1,
          });
        }
      }
      const u = Gu(c.points, l, {
        margin: n,
        slot: n,
        bridge: c.bridge,
      });
      if (u && t.trim(c.id, u)) {
        r = true;
      }
    }
    if (r) {
      e.layout();
    }
  }
  trackFor(t) {
    const { roads: e, steads: s } = this;
    if (
      !e ||
      !s ||
      t.going ||
      !t.plan ||
      t.fieldsOnly ||
      this.tracks.has(t.id)
    ) {
      return;
    }
    const [n, a] = s.house(t);
    const { point: i, far: r } = e.nearest(n, a);
    if (!i || r > this.settings.trackReach || r < 8) {
      return;
    }
    const c = e.ways([[n, a], i], "track", {
      join: false,
    })[0];
    const l = c == null ? undefined : c.points[0];
    if (c && l && Math.hypot(l[0] - n, l[1] - a) < 1) {
      const h = e.add(c.points, "track", {
        laid: c,
      });
      if (h) {
        this.tracks.set(t.id, h.id);
      }
    }
  }
  frame(t) {
    var d;
    var u;
    var f;
    var m;
    const {
      view: e,
      forest: s,
      camera: n,
      roads: a,
      steads: i,
      towns: r,
      board: c,
    } = this;
    if (!e || !s || !n || !a || !i || !r || !c) {
      return;
    }
    const l = this.held;
    if (!l) {
      this.hour = (this.hour + this.hourRate * t + 24) % 24;
    }
    if ((d = this.steer) != null) {
      d.call(this, t);
    }
    if (e.hour !== this.hour) {
      e.setHour(this.hour);
    }
    const h = l ? 0 : t * this.settings.buildSpeed;
    a.update(h);
    i.light(e.sun, e.uniforms.night.value);
    i.update(h);
    r.update(h);
    if (c.land.version !== this.keepVersion) {
      this.keepVersion = c.land.version;
      e.keepChanged();
    }
    e.update(l ? 0 : t, this.stage.renderer);
    this.sky.update(t);
    this.clouds.update(t);
    this.air.update();
    s.update(l ? 0 : t, this.stage.camera.position);
    if (!l) {
      if ((u = this.grass) != null) {
        u.update(t, this.stage.camera, this.stage.renderer);
      }
      if ((f = this.plants) != null) {
        f.update(t, this.stage.camera, this.stage.renderer);
      }
    }
    if (a.version !== this.roadVersion) {
      this.roadVersion = a.version;
      this.tidyIn = 0.35;
      i.recut();
    }
    if (this.tidyIn > 0 && !l) {
      this.tidyIn -= t;
      if (this.tidyIn <= 0) {
        this.tidyRoads();
      }
    }
    for (const [p, w] of this.tracks) {
      const g = i.steads.get(p);
      if (!g || g.going) {
        a.remove(w);
        this.tracks.delete(p);
      }
    }
    if ((m = this.drawn) != null) {
      m.call(this, t);
    }
  }
  labelled() {
    const t = [];
    const { steads: e, board: s } = this;
    if (!e || !s) {
      return t;
    }
    const n = s.land.planet.spec.seed;
    for (const a of this.groups.values()) {
      if (a.kind === "fields") {
        continue;
      }
      if (a.kind === "homestead") {
        const r = e.steads.get(a.steads[0]);
        if (!r || r.going || !r.plan) {
          continue;
        }
      }
      const i = this.nameOf(a, n);
      if (i) {
        t.push({
          id: a.id,
          name: i,
          kind: a.kind,
          x: a.x,
          y: s.height(a.x, a.z),
          z: a.z,
        });
      }
    }
    return t;
  }
  clear() {
    var t;
    var e;
    var s;
    var n;
    var a;
    var i;
    for (const r of ((t = this.steads) == null
      ? undefined
      : t.steads.values()) ?? []) {
      if ((e = this.steads) != null) {
        e.remove(r.id);
      }
    }
    for (const r of ((s = this.roads) == null ? undefined : s.roads.values()) ??
      []) {
      if ((n = this.roads) != null) {
        n.remove(r.id);
      }
    }
    if ((a = this.towns) != null) {
      a.density.fill(0);
    }
    if ((i = this.towns) != null) {
      i.layout();
    }
    this.groups.clear();
    this.tracks.clear();
    this.events.onChange();
  }
  projectParts() {
    const { board: t, roads: e, steads: s, towns: n, forest: a } = this;
    if (!t || !e || !s || !n || !a) {
      return null;
    } else {
      return {
        board: t,
        roads: e,
        steads: s,
        towns: n,
        forest: a,
        groups: this.groups,
        tracks: this.tracks,
        nextGroup: () => this.nextGroup,
        setNextGroup: (i) => {
          this.nextGroup = i;
        },
        nameOf: (i) => this.nameOf(i),
      };
    }
  }
  counts() {
    var l;
    var h;
    var d;
    var u;
    const t = [
      ...(((l = this.steads) == null ? undefined : l.steads.values()) ?? []),
    ].filter((f) => !f.going);
    const e = t.filter((f) => !f.fieldsOnly).length;
    const s = t
      .filter((f) => f.fieldsOnly)
      .reduce((f, m) => {
        var p;
        return f + (((p = m.plots) == null ? undefined : p.length) ?? 1);
      }, 0);
    const n = [
      ...(((h = this.roads) == null ? undefined : h.roads.values()) ?? []),
    ].filter((f) => !f.going);
    const a = n.reduce((f, m) => f + (m.mesh.userData.length ?? 0), 0) / 1000;
    const i = n.filter((f) => f.bridge.some(Boolean)).length;
    const r = ((d = this.towns) == null ? undefined : d.counts()) ?? {
      squares: 0,
      buildings: 0,
    };
    const c = {
      homestead: 0,
      hamlet: 0,
      fields: 0,
      village: 0,
      town: 0,
    };
    for (const f of this.groups.values()) {
      c[f.kind]++;
    }
    return {
      places: c,
      homes: e,
      fields: s,
      km: a,
      bridges: i,
      buildings: r.buildings,
      squares: r.squares,
      roads: n.filter((f) => f.kind !== "track").length,
      tracks: n.filter((f) => f.kind === "track").length,
      groups: this.groups.size,
      trees: ((u = this.forest) == null ? undefined : u.count) ?? 0,
    };
  }
  nameOf(
    t,
    e = ((s) =>
      (s = this.board) == null ? undefined : s.land.planet.spec.seed)() ?? 0,
  ) {
    var n;
    var a;
    var i;
    if (t.kind === "fields") {
      return null;
    } else if (t.kind === "homestead") {
      return (
        ((i =
          (a =
            (n = this.steads) == null
              ? undefined
              : n.steads.get(t.steads[0])) == null
            ? undefined
            : a.plan) == null
          ? undefined
          : i.name) ?? null
      );
    } else {
      return c1(Aa(e, Math.round(t.x), Math.round(t.z)), t.kind);
    }
  }
  nameNear(t, e, s = 900) {
    let n = null;
    let a = s;
    for (const i of this.groups.values()) {
      if (i.kind === "fields") {
        continue;
      }
      const r = Math.hypot(i.x - t, i.z - e);
      if (r < a) {
        a = r;
        n = i;
      }
    }
    if (n) {
      return this.nameOf(n);
    } else {
      return null;
    }
  }
  dispose() {
    var t;
    clearTimeout(this.composeTimer);
    for (const e of this.stops) {
      e();
    }
    this.stops = [];
    if ((t = this.maker) != null) {
      t.dispose();
    }
    for (const e of this.parts()) {
      if (e != null) {
        e.dispose();
      }
    }
    this.clouds.dispose();
    this.sky.dispose();
  }
}
const Rr = new Ja();
const Ro = new _();
class Oc extends Xa {
  constructor() {
    super();
    this.isLineSegmentsGeometry = true;
    this.type = "LineSegmentsGeometry";
    const t = [
      -1, 2, 0, 1, 2, 0, -1, 1, 0, 1, 1, 0, -1, 0, 0, 1, 0, 0, -1, -1, 0, 1, -1,
      0,
    ];
    const e = [-1, 2, 1, 2, -1, 1, 1, 1, -1, -1, 1, -1, -1, -2, 1, -2];
    const s = [0, 2, 1, 2, 3, 1, 2, 4, 3, 4, 5, 3, 4, 6, 5, 6, 7, 5];
    this.setIndex(s);
    this.setAttribute("position", new ki(t, 3));
    this.setAttribute("uv", new ki(e, 2));
  }
  applyMatrix4(t) {
    const e = this.attributes.instanceStart;
    const s = this.attributes.instanceEnd;
    if (e !== undefined) {
      e.applyMatrix4(t);
      s.applyMatrix4(t);
      e.needsUpdate = true;
    }
    if (this.boundingBox !== null) {
      this.computeBoundingBox();
    }
    if (this.boundingSphere !== null) {
      this.computeBoundingSphere();
    }
    return this;
  }
  setPositions(t) {
    let e;
    if (t instanceof Float32Array) {
      e = t;
    } else if (Array.isArray(t)) {
      e = new Float32Array(t);
    }
    const s = new Oa(e, 6, 1);
    this.setAttribute("instanceStart", new yn(s, 3, 0));
    this.setAttribute("instanceEnd", new yn(s, 3, 3));
    this.instanceCount = this.attributes.instanceStart.count;
    this.computeBoundingBox();
    this.computeBoundingSphere();
    return this;
  }
  setColors(t) {
    let e;
    if (t instanceof Float32Array) {
      e = t;
    } else if (Array.isArray(t)) {
      e = new Float32Array(t);
    }
    const s = new Oa(e, 6, 1);
    this.setAttribute("instanceColorStart", new yn(s, 3, 0));
    this.setAttribute("instanceColorEnd", new yn(s, 3, 3));
    return this;
  }
  fromWireframeGeometry(t) {
    this.setPositions(t.attributes.position.array);
    return this;
  }
  fromEdgesGeometry(t) {
    this.setPositions(t.attributes.position.array);
    return this;
  }
  fromMesh(t) {
    this.fromWireframeGeometry(new v0(t.geometry));
    return this;
  }
  fromLineSegments(t) {
    const e = t.geometry;
    this.setPositions(e.attributes.position.array);
    return this;
  }
  computeBoundingBox() {
    if (this.boundingBox === null) {
      this.boundingBox = new Ja();
    }
    const t = this.attributes.instanceStart;
    const e = this.attributes.instanceEnd;
    if (t !== undefined && e !== undefined) {
      this.boundingBox.setFromBufferAttribute(t);
      Rr.setFromBufferAttribute(e);
      this.boundingBox.union(Rr);
    }
  }
  computeBoundingSphere() {
    if (this.boundingSphere === null) {
      this.boundingSphere = new Jr();
    }
    if (this.boundingBox === null) {
      this.computeBoundingBox();
    }
    const t = this.attributes.instanceStart;
    const e = this.attributes.instanceEnd;
    if (t !== undefined && e !== undefined) {
      const s = this.boundingSphere.center;
      this.boundingBox.getCenter(s);
      let n = 0;
      for (let a = 0, i = t.count; a < i; a++) {
        Ro.fromBufferAttribute(t, a);
        n = Math.max(n, s.distanceToSquared(Ro));
        Ro.fromBufferAttribute(e, a);
        n = Math.max(n, s.distanceToSquared(Ro));
      }
      this.boundingSphere.radius = Math.sqrt(n);
      if (isNaN(this.boundingSphere.radius)) {
        console.error(
          "THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",
          this,
        );
      }
    }
  }
  toJSON() {}
}
const Or = new _();
const Lr = new _();
const Jt = new co();
const Zt = new co();
const os = new co();
const Sa = new _();
const za = new vs();
const Qt = new A0();
const Nr = new _();
const Oo = new Ja();
const Lo = new Jr();
const as = new co();
const Ta = new co();
let cs;
let Xs;
function Cr(o, t, e) {
  as.set(0, 0, -t, 1).applyMatrix4(o.projectionMatrix);
  as.multiplyScalar(1 / as.w);
  as.x = Xs / e.width;
  as.y = Xs / e.height;
  as.applyMatrix4(o.projectionMatrixInverse);
  as.multiplyScalar(1 / as.w);
  return Math.abs(Math.max(as.x, as.y));
}
function w1(o, t) {
  const e = o.matrixWorld;
  const s = o.geometry;
  const n = s.attributes.instanceStart;
  const a = s.attributes.instanceEnd;
  const i = Math.min(s.instanceCount, n.count);
  for (let r = 0, c = i; r < c; r++) {
    Qt.start.fromBufferAttribute(n, r);
    Qt.end.fromBufferAttribute(a, r);
    Qt.applyMatrix4(e);
    const l = new _();
    const h = new _();
    cs.distanceSqToSegment(Qt.start, Qt.end, h, l);
    if (h.distanceTo(l) < Xs * 0.5) {
      t.push({
        point: h,
        pointOnLine: l,
        distance: cs.origin.distanceTo(h),
        object: o,
        face: null,
        faceIndex: r,
        uv: null,
        uv1: null,
      });
    }
  }
}
function y1(o, t, e) {
  const s = t.projectionMatrix;
  const n = o.matrixWorld;
  const a = o._resolution;
  const i = o.geometry;
  const r = i.attributes.instanceStart;
  const c = i.attributes.instanceEnd;
  const l = Math.min(i.instanceCount, r.count);
  const h = -t.near;
  cs.at(1, os);
  os.w = 1;
  os.applyMatrix4(t.matrixWorldInverse);
  os.applyMatrix4(s);
  os.multiplyScalar(1 / os.w);
  os.x *= a.x / 2;
  os.y *= a.y / 2;
  os.z = 0;
  Sa.copy(os);
  za.multiplyMatrices(t.matrixWorldInverse, n);
  for (let d = 0, u = l; d < u; d++) {
    Jt.fromBufferAttribute(r, d);
    Zt.fromBufferAttribute(c, d);
    Jt.w = 1;
    Zt.w = 1;
    Jt.applyMatrix4(za);
    Zt.applyMatrix4(za);
    if (Jt.z > h && Zt.z > h) {
      continue;
    }
    if (Jt.z > h) {
      const y = Jt.z - Zt.z;
      const M = (Jt.z - h) / y;
      Jt.lerp(Zt, M);
    } else if (Zt.z > h) {
      const y = Zt.z - Jt.z;
      const M = (Zt.z - h) / y;
      Zt.lerp(Jt, M);
    }
    Jt.applyMatrix4(s);
    Zt.applyMatrix4(s);
    Jt.multiplyScalar(1 / Jt.w);
    Zt.multiplyScalar(1 / Zt.w);
    Jt.x *= a.x / 2;
    Jt.y *= a.y / 2;
    Zt.x *= a.x / 2;
    Zt.y *= a.y / 2;
    Qt.start.copy(Jt);
    Qt.start.z = 0;
    Qt.end.copy(Zt);
    Qt.end.z = 0;
    const m = Qt.closestPointToPointParameter(Sa, true);
    Qt.at(m, Nr);
    const p = qt.lerp(Jt.z, Zt.z, m);
    const w = p >= -1 && p <= 1;
    const g = Sa.distanceTo(Nr) < Xs * 0.5;
    if (w && g) {
      Qt.start.fromBufferAttribute(r, d);
      Qt.end.fromBufferAttribute(c, d);
      Qt.start.applyMatrix4(n);
      Qt.end.applyMatrix4(n);
      const y = new _();
      const M = new _();
      cs.distanceSqToSegment(Qt.start, Qt.end, M, y);
      e.push({
        point: M,
        pointOnLine: y,
        distance: cs.origin.distanceTo(M),
        object: o,
        face: null,
        faceIndex: d,
        uv: null,
        uv1: null,
      });
    }
  }
}
class M1 extends Ke {
  constructor(
    t = new Oc(),
    e = new Za({
      color: Math.random() * 16777215,
    }),
  ) {
    super(t, e);
    this.isLineSegments2 = true;
    this.type = "LineSegments2";
    this._resolution = new Kt();
  }
  computeLineDistances() {
    const t = this.geometry;
    const e = t.attributes.instanceStart;
    const s = t.attributes.instanceEnd;
    const n = new Float32Array(e.count * 2);
    for (let i = 0, r = 0, c = e.count; i < c; i++, r += 2) {
      Or.fromBufferAttribute(e, i);
      Lr.fromBufferAttribute(s, i);
      n[r] = r === 0 ? 0 : n[r - 1];
      n[r + 1] = n[r] + Or.distanceTo(Lr);
    }
    const a = new Oa(n, 2, 1);
    t.setAttribute("instanceDistanceStart", new yn(a, 1, 0));
    t.setAttribute("instanceDistanceEnd", new yn(a, 1, 1));
    return this;
  }
  onBeforeRender(t) {
    t.getViewport(Ta);
    this._resolution.set(Ta.z, Ta.w);
  }
  raycast(t, e) {
    const s = this.material.worldUnits;
    const n = t.camera;
    if (n === null && !s) {
      console.error(
        'LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.',
      );
    }
    if (s === false && (this._resolution.x === 0 || this._resolution.y === 0)) {
      return;
    }
    const a = (t.params.Line2 !== undefined && t.params.Line2.threshold) || 0;
    cs = t.ray;
    const i = this.matrixWorld;
    const r = this.geometry;
    Xs = this.material.linewidth + a;
    if (r.boundingSphere === null) {
      r.computeBoundingSphere();
    }
    Lo.copy(r.boundingSphere).applyMatrix4(i);
    let l;
    if (s) {
      l = Xs * 0.5;
    } else {
      const d = Math.max(n.near, Lo.distanceToPoint(cs.origin));
      l = Cr(n, d, this._resolution);
    }
    Lo.radius += l;
    if (cs.intersectsSphere(Lo) === false) {
      return;
    }
    if (r.boundingBox === null) {
      r.computeBoundingBox();
    }
    Oo.copy(r.boundingBox).applyMatrix4(i);
    let h;
    if (s) {
      h = Xs * 0.5;
    } else {
      const d = Math.max(n.near, Oo.distanceToPoint(cs.origin));
      h = Cr(n, d, this._resolution);
    }
    Oo.expandByScalar(h);
    if (cs.intersectsBox(Oo) !== false) {
      if (s) {
        w1(this, e);
      } else {
        y1(this, n, e);
      }
    }
  }
}
class Lc extends Oc {
  constructor() {
    super();
    this.isLineGeometry = true;
    this.type = "LineGeometry";
  }
  setPositions(t) {
    const e = t.length - 3;
    const s = new Float32Array(e * 2);
    for (let n = 0; n < e; n += 3) {
      s[n * 2] = t[n];
      s[n * 2 + 1] = t[n + 1];
      s[n * 2 + 2] = t[n + 2];
      s[n * 2 + 3] = t[n + 3];
      s[n * 2 + 4] = t[n + 4];
      s[n * 2 + 5] = t[n + 5];
    }
    super.setPositions(s);
    return this;
  }
  setColors(t) {
    const e = t.length - 3;
    const s = new Float32Array(e * 2);
    for (let n = 0; n < e; n += 3) {
      s[n * 2] = t[n];
      s[n * 2 + 1] = t[n + 1];
      s[n * 2 + 2] = t[n + 2];
      s[n * 2 + 3] = t[n + 3];
      s[n * 2 + 4] = t[n + 4];
      s[n * 2 + 5] = t[n + 5];
    }
    super.setColors(s);
    return this;
  }
  setFromPoints(t) {
    const e = t.length - 1;
    const s = new Float32Array(e * 6);
    for (let n = 0; n < e; n++) {
      s[n * 6] = t[n].x;
      s[n * 6 + 1] = t[n].y;
      s[n * 6 + 2] = t[n].z || 0;
      s[n * 6 + 3] = t[n + 1].x;
      s[n * 6 + 4] = t[n + 1].y;
      s[n * 6 + 5] = t[n + 1].z || 0;
    }
    super.setPositions(s);
    return this;
  }
  fromLine(t) {
    const e = t.geometry;
    this.setPositions(e.attributes.position.array);
    return this;
  }
}
class b1 extends M1 {
  constructor(
    t = new Lc(),
    e = new Za({
      color: Math.random() * 16777215,
    }),
  ) {
    super(t, e);
    this.isLine2 = true;
    this.type = "Line2";
  }
}
function x1() {
  return {
    on: true,
    always: false,
    onMove: true,
    alwaysShown: 0.35,
    size: 0.07,
    brightness: 1,
    others: 0.45,
    width: 2.2,
    edge: 3.2,
    edgeShade: 0.85,
    colour: "#fff3d6",
    reach: 1.7,
    grab: 11,
    linger: 3.5,
    fadeIn: 14,
    fadeOut: 2.5,
    arcTurn: 24,
    stand: 48,
    arcSize: 0.7,
    knobGap: 0.12,
  };
}
function wf(o, t) {
  const e = t;
  o.section("Camera", "Camera gizmo")
    .bind(e, "on", {
      label: "Gizmo",
      doc: "The gizmo at all.",
    })
    .bind(e, "always", {
      label: "Always",
      doc: "Faintly all the while, not only near the pointer.",
    })
    .bind(e, "onMove", {
      label: "On a move",
      doc: "While a drag moves the view (or a click with the hand), at the ground taken hold of, and after, there, as after a turn.",
    })
    .bind(e, "alwaysShown", {
      label: "Always shown",
      range: {
        min: 0.05,
        max: 1,
        step: 0.05,
      },
      doc: "How brightly it shows all the while (of its brightest).",
    })
    .bind(e, "size", {
      label: "Size",
      range: {
        min: 0.03,
        max: 0.2,
        step: 0.005,
      },
      doc: "Its ring's radius, a share of the view's height.",
    })
    .bind(e, "brightness", {
      label: "Brightness",
      range: {
        min: 0.2,
        max: 1,
        step: 0.05,
      },
      doc: "Its brightest.",
    })
    .bind(e, "others", {
      label: "Other handles",
      range: {
        min: 0,
        max: 1,
        step: 0.05,
      },
      doc: "How brightly the handles not under the pointer show.",
    })
    .bind(e, "width", {
      label: "Line width",
      range: {
        min: 0.5,
        max: 5,
        step: 0.1,
      },
      doc: "Its lines’ width (px).",
    })
    .bind(e, "edge", {
      label: "Edge width",
      range: {
        min: 1,
        max: 5,
        step: 0.1,
      },
      doc: "Their dark edge, as many times wider.",
    })
    .bind(e, "edgeShade", {
      label: "Edge shade",
      range: {
        min: 0,
        max: 1,
        step: 0.05,
      },
      doc: "How dark the edge is.",
    })
    .bind(e, "colour", {
      label: "Colour",
      doc: "Its colour (CSS).",
    })
    .bind(e, "reach", {
      label: "Reach",
      range: {
        min: 1,
        max: 4,
        step: 0.1,
      },
      doc: "The pointer within this many of its radii brings it up.",
    })
    .bind(e, "grab", {
      label: "Grab",
      range: {
        min: 4,
        max: 24,
        step: 1,
      },
      doc: "A handle is held within this far of its line (px).",
    })
    .bind(e, "linger", {
      label: "Linger",
      range: {
        min: 0,
        max: 5,
        step: 0.1,
      },
      doc: "How long it stays after a turn or a move, fading (s); held while the pointer’s at it.",
    })
    .bind(e, "fadeIn", {
      label: "Fade in",
      range: {
        min: 1,
        max: 40,
        step: 0.5,
      },
      doc: "How quickly it comes (1/s).",
    })
    .bind(e, "fadeOut", {
      label: "Fade out",
      range: {
        min: 0.5,
        max: 30,
        step: 0.5,
      },
      doc: "How quickly it goes (1/s).",
    })
    .bind(e, "arcTurn", {
      label: "Arc turn",
      range: {
        min: 0,
        max: 80,
        step: 1,
      },
      doc: "How far its arc is turned from square on to the camera (degrees).",
    })
    .bind(e, "stand", {
      label: "Arc stands to",
      range: {
        min: 10,
        max: 89,
        step: 1,
      },
      doc: "The tilt (degrees down) past which its arc leans back, to stay an arc.",
    })
    .bind(e, "arcSize", {
      label: "Arc size",
      range: {
        min: 0.3,
        max: 1.2,
        step: 0.05,
      },
      doc: "Its arc's radius, a share of its ring's.",
    })
    .bind(e, "knobGap", {
      label: "Knob gap",
      range: {
        min: 0,
        max: 1,
        step: 0.02,
      },
      doc: "How far its height knob stands clear over the ring and the arc (radii).",
    });
}
const No = new _(0, 1, 0);
const Ia = Math.PI / 180;
const Br = 64;
const qr = 36;
const Dr = 24;
const k1 = 0.3;
const v1 = [0.125, 0.625];
const Co = 0.2;
const Pa = 0.13;
const Ur = 0.27;
class A1 {
  constructor(t = x1()) {
    x(this, "group", new ds());
    x(this, "settings");
    x(this, "at", new _());
    x(this, "radius", 0);
    x(this, "radiusPx", 0);
    x(this, "shown", 0);
    x(this, "parts");
    x(this, "colour", "");
    x(this, "p", new _());
    x(this, "q", new _());
    this.settings = t;
    const e = (l, h) => new _(l, 0, h);
    const s = (l, h) => new _(l, h, 0);
    const n = (l, h, d = 1) => {
      const u = l - k1 * d;
      return [
        h(Math.cos(u) * 1.18, Math.sin(u) * 1.18),
        h(Math.cos(l), Math.sin(l)),
        h(Math.cos(u) * 0.82, Math.sin(u) * 0.82),
      ];
    };
    const a = [];
    for (let l = 0; l <= Br; l++) {
      const h = (l / Br) * Math.PI * 2;
      a.push(e(Math.cos(h), Math.sin(h)));
    }
    const i = [];
    for (let l = 0; l <= qr; l++) {
      const h = Co + (l / qr) * (Math.PI - Co * 2);
      i.push(s(Math.cos(h), Math.sin(h)));
    }
    const r = [];
    for (let l = 0; l <= Dr; l++) {
      const h = (l / Dr) * Math.PI * 2;
      r.push(new _(Math.cos(h) * Pa, Math.sin(h) * Pa, 0));
    }
    const c = (l) => [
      new _(-0.1, l * 0.2, 0),
      new _(0, l * Ur, 0),
      new _(0.1, l * 0.2, 0),
    ];
    this.parts = {
      turn: this.part([a, ...v1.map((l) => n(l * Math.PI * 2, e))]),
      tilt: this.part([i, n(Co, s, -1), n(Math.PI - Co, s, 1)]),
      height: this.part([r, c(1), c(-1)]),
    };
    this.group.visible = false;
  }
  part(t) {
    const e = (i) =>
      new Za({
        color: i ? new Wt(0, 0, 0) : new Wt(1, 1, 1),
        linewidth: 1,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        worldUnits: false,
        toneMapped: false,
      });
    const s = e(false);
    const n = e(true);
    const a = new ds();
    a.matrixAutoUpdate = false;
    for (const i of t) {
      const r = new Lc();
      r.setPositions(i.flatMap((c) => [c.x, c.y, c.z]));
      for (const [c, l] of [
        [n, 7],
        [s, 7.5],
      ]) {
        const h = new b1(r, c);
        h.renderOrder = l;
        h.frustumCulled = false;
        a.add(h);
      }
    }
    this.group.add(a);
    return {
      holder: a,
      light: s,
      dark: n,
      points: [t[0]],
      shown: 0,
    };
  }
  update(t, e, s, n, a, { want: i, lit: r }) {
    const c = this.settings;
    const l = c.on && a ? Math.max(i, c.always ? c.alwaysShown : 0) : 0;
    const h = l > this.shown ? c.fadeIn : c.fadeOut;
    this.shown += (l - this.shown) * (1 - Math.exp(-t * h));
    if (this.shown < 0.005 && l === 0) {
      this.shown = 0;
    }
    this.group.visible = this.shown > 0;
    if (!this.group.visible || !a) {
      return;
    }
    if (c.colour !== this.colour) {
      this.colour = c.colour;
      for (const u of Object.values(this.parts)) {
        u.light.color.set(c.colour);
      }
    }
    const d = 1 - Math.exp(-t * 12);
    for (const [u, f] of Object.entries(this.parts)) {
      const m = !r || r === u ? 1 : c.others;
      f.shown += (m - f.shown) * d;
      const p = this.shown * f.shown * c.brightness;
      f.light.opacity = p;
      f.dark.opacity = p * c.edgeShade;
      const w = c.width * (0.75 + f.shown * 0.25) * n;
      f.light.linewidth = w;
      f.dark.linewidth = w * c.edge;
      f.holder.visible = p > 0.005;
    }
    this.place(e, s, a);
  }
  place(t, e, s) {
    const n = this.settings;
    this.at.copy(s);
    const a = t.position.distanceTo(s);
    const i = 0.82 + Math.min(1, this.shown / 0.6) * 0.18;
    const r = n.size * i * 2 * Math.tan((t.fov * Ia) / 2) * Math.max(a, 1);
    this.radius = r;
    this.radiusPx = n.size * i * e;
    const c = new _().copy(s).addScaledVector(No, 0.5);
    const l = this.parts.turn.holder;
    l.matrix.makeScale(r, r, r).setPosition(c);
    l.matrixWorldNeedsUpdate = true;
    const h = t.matrixWorld.elements;
    const d = this.q.set(-h[8], 0, -h[10]);
    if (d.lengthSq() < 1e-8) {
      d.set(h[4], 0, h[6]);
    }
    d.normalize();
    const u = new _().crossVectors(d, No);
    const f = n.arcTurn * Ia;
    u.multiplyScalar(Math.cos(f)).addScaledVector(d, Math.sin(f));
    const m = new _().crossVectors(u, No).normalize();
    if (m.dot(d) > 0) {
      m.negate();
    }
    const p = Math.asin(Math.min(1, Math.max(-1, h[9])));
    const w = Math.max(0, p - n.stand * Ia);
    const g = new _()
      .copy(No)
      .multiplyScalar(Math.cos(w))
      .addScaledVector(m, -Math.sin(w));
    const y = new _().crossVectors(u, g);
    const M = this.parts.tilt.holder;
    const b = r * n.arcSize;
    M.matrix.makeBasis(u, g, y).scale(this.p.setScalar(b)).setPosition(c);
    M.matrixWorldNeedsUpdate = true;
    const A = new _(h[4], h[5], h[6]).normalize();
    const v = Math.max(r * d.dot(A), b * g.dot(A));
    const k = this.parts.height.holder;
    const z = this.p.copy(c).addScaledVector(A, v + r * (n.knobGap + Ur));
    k.matrix
      .makeRotationFromQuaternion(t.quaternion)
      .scale(this.q.setScalar(r))
      .setPosition(z);
    k.matrixWorldNeedsUpdate = true;
  }
  screenAt(t, e, s) {
    return this.toScreen(t, e, s);
  }
  toScreen(t, e, s) {
    const n = this.q.copy(t).project(e);
    if (n.z > -1 && n.z < 1) {
      return {
        x: s.left + ((n.x + 1) / 2) * s.width,
        y: s.top + ((1 - n.y) / 2) * s.height,
      };
    } else {
      return null;
    }
  }
  handleAt(t, e, s, n) {
    if (!this.group.visible || this.shown < 0.15) {
      return null;
    }
    const a = (u) => {
      let f = Infinity;
      let m = null;
      const p = u.holder.matrix;
      for (const w of u.points) {
        let g = null;
        let y = null;
        for (const M of w) {
          const b = this.p.copy(M).applyMatrix4(p).clone();
          const A = this.toScreen(b, s, n);
          if (g && A && y) {
            const v = A.x - g.x;
            const k = A.y - g.y;
            const z = Math.min(
              1,
              Math.max(
                0,
                ((t - g.x) * v + (e - g.y) * k) / (v * v + k * k || 1),
              ),
            );
            const S = Math.hypot(t - g.x - v * z, e - g.y - k * z);
            if (S < f) {
              f = S;
              m = y.clone().lerp(b, z);
            }
          }
          g = A;
          y = b;
        }
      }
      return {
        least: f,
        point: m,
      };
    };
    const i = this.settings.grab;
    const r = a(this.parts.height);
    const c = this.toScreen(
      this.p.setFromMatrixPosition(this.parts.height.holder.matrix),
      s,
      n,
    );
    if (
      (c && Math.hypot(t - c.x, e - c.y) < Pa * this.radiusPx + i * 0.5) ||
      r.least <= i
    ) {
      return {
        kind: "height",
        at: this.at.clone(),
      };
    }
    const h = a(this.parts.tilt);
    const d = a(this.parts.turn);
    if (Math.min(h.least, d.least) > i) {
      return null;
    } else if (h.least <= d.least) {
      return {
        kind: "tilt",
        at: this.at.clone(),
      };
    } else {
      return {
        kind: "turn",
        at: d.point ?? this.at.clone(),
      };
    }
  }
  dispose() {
    for (const t of Object.values(this.parts)) {
      t.light.dispose();
      t.dark.dispose();
      for (const e of t.holder.children) {
        e.geometry.dispose();
      }
    }
  }
}
const Nc = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#000" stroke-opacity="0.55" stroke-width="4"><path d="M19 12a7 7 0 1 1-2.3-5.2"/><path d="M19.5 3.5v4h-4"/></g><g stroke="#fff" stroke-width="2"><path d="M19 12a7 7 0 1 1-2.3-5.2"/><path d="M19.5 3.5v4h-4"/></g><circle cx="12" cy="12" r="1.6" fill="#fff" stroke="#000" stroke-opacity="0.55"/></svg>')}") 12 12, move`;
const S1 = {
  pan: "grabbing",
  orbit: Nc,
  turn: "ew-resize",
  tilt: "ns-resize",
  height: "ns-resize",
};
const Fa = 0.4;
const z1 = 0.8;
const T1 = new Set([
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "Equal",
  "Minus",
  "NumpadAdd",
  "NumpadSubtract",
]);
class yf {
  constructor(t, e) {
    x(this, "gizmo");
    x(this, "host");
    x(this, "drag", null);
    x(this, "touches", new Map());
    x(this, "pinch", null);
    x(this, "pointer", null);
    x(this, "shift", false);
    x(this, "hovered", null);
    x(this, "caster", new S0());
    x(this, "ndcAt", new Kt());
    x(this, "near", false);
    x(this, "since", Infinity);
    x(this, "lastAbout", new _());
    x(this, "held", new Set());
    x(this, "gesture", {
      last: -Infinity,
      pad: false,
    });
    x(this, "stops", []);
    this.host = t;
    this.gizmo = new A1(e);
    const s = t.canvas;
    const n = (c) => this.wheel(c);
    const a = (c) => this.key(c);
    const i = () => {
      this.held.clear();
      this.shift = false;
    };
    const r = (c) => {
      if (c.button === 1) {
        c.preventDefault();
      }
    };
    s.addEventListener("wheel", n, {
      passive: false,
    });
    s.addEventListener("mousedown", r);
    window.addEventListener("keydown", a);
    window.addEventListener("keyup", a);
    window.addEventListener("blur", i);
    this.stops.push(() => {
      s.removeEventListener("wheel", n);
      s.removeEventListener("mousedown", r);
      window.removeEventListener("keydown", a);
      window.removeEventListener("keyup", a);
      window.removeEventListener("blur", i);
    });
  }
  get busy() {
    return !!this.drag || !!this.pinch || (!!this.hovered && this.inHand());
  }
  press(t) {
    const e = this.host.camera();
    this.shift = t.shiftKey;
    this.pointer = {
      x: t.clientX,
      y: t.clientY,
    };
    if (!e) {
      return false;
    }
    e.poke();
    if (t.pointerType === "touch") {
      this.touches.set(t.pointerId, {
        x: t.clientX,
        y: t.clientY,
      });
      if (this.touches.size === 2) {
        this.pinchStart(e);
        return true;
      }
      if (this.touches.size > 2) {
        return true;
      }
    }
    if (this.drag) {
      return true;
    }
    if (t.button === 1) {
      t.preventDefault();
    }
    const s = this.kindFor(t);
    if (s) {
      this.begin(t, s, e);
      return true;
    } else {
      return false;
    }
  }
  kindFor(t) {
    const e = this.host.looking();
    const s = this.rotating();
    const n = t.button === 0;
    const a = t.button === 2 || (n && t.ctrlKey && !e);
    if (
      (a || t.button === 1 || (n && (e || s || t.shiftKey))) &&
      (this.hover(t.clientX, t.clientY), this.hovered && this.available())
    ) {
      return this.hovered.kind;
    } else if (a) {
      if (t.shiftKey) {
        return "pan";
      } else {
        return "orbit";
      }
    } else if (t.button === 1) {
      if (t.shiftKey) {
        return "orbit";
      } else {
        return "pan";
      }
    } else if (n && s) {
      if (t.shiftKey) {
        return "pan";
      } else {
        return "orbit";
      }
    } else if (n && e) {
      if (t.shiftKey) {
        return "orbit";
      } else {
        return "pan";
      }
    } else if (n && t.shiftKey) {
      return "orbit";
    } else {
      return null;
    }
  }
  begin(t, e, s) {
    s.catch();
    s.holding = true;
    const n = this.ndc(t.clientX, t.clientY);
    let a;
    if (e === "pan") {
      const r = s.camera.position;
      const c = s.centre.y < r.y - 1 ? s.centre.y : s.ground(r.x, r.z);
      a = this.under(s, n) ?? s.levelAt(n.x, n.y, c);
    } else if (e === "orbit") {
      a = this.pivotAt(s, n);
    } else {
      a = this.gizmo.at.clone();
    }
    const i = {
      id: t.pointerId,
      kind: e,
      x: t.clientX,
      y: t.clientY,
      ground: a,
    };
    if (e === "turn" && this.hovered) {
      i.ring = this.ringWay(this.hovered.at, a, s);
    }
    this.drag = i;
    this.cursor();
  }
  under(t, e) {
    const s = t.groundAt(e.x, e.y);
    const n = this.host.pick;
    if (!n) {
      return s;
    }
    this.caster.setFromCamera(this.ndcAt.set(e.x, e.y), t.camera);
    const a = n(this.caster);
    if (!a) {
      return s;
    }
    if (!s) {
      return a;
    }
    const i = t.camera.position;
    if (i.distanceToSquared(a) < i.distanceToSquared(s)) {
      return a;
    } else {
      return s;
    }
  }
  pivotAt(t, e) {
    const s = this.under(t, e);
    const n = t.camera.position;
    const a = n.distanceTo(t.centre);
    if (s && n.distanceTo(s) < a * t.settings.pivotFar) {
      return s;
    } else {
      return t.centre.clone();
    }
  }
  ringWay(t, e, s) {
    const n = this.host.canvas.getBoundingClientRect();
    const a = new _().subVectors(t, e);
    const i = new _(0, 1, 0);
    const r = new _();
    const c = (m) => {
      r.copy(a).applyAxisAngle(i, -m).add(e).project(s.camera);
      return new Kt((r.x * n.width) / 2, (-r.y * n.height) / 2);
    };
    const l = 0.02;
    const h = c(l)
      .sub(c(-l))
      .divideScalar(l * 2);
    const d = h.length();
    if (!(d > 0.000001)) {
      return;
    }
    const u = s.settings;
    const f = (Math.PI * 2 * u.turnSpeed) / Math.max(n.width, 1);
    return {
      way: h.divideScalar(d),
      perRadian: Math.max(d, 1 / (f * u.ringFastest)),
    };
  }
  move(t) {
    this.pointer = {
      x: t.clientX,
      y: t.clientY,
    };
    this.shift = t.shiftKey;
    const e = this.host.camera();
    if (e != null) {
      e.poke();
    }
    if (
      t.pointerType === "touch" &&
      this.touches.has(t.pointerId) &&
      (this.touches.set(t.pointerId, {
        x: t.clientX,
        y: t.clientY,
      }),
      this.pinch && e)
    ) {
      this.pinchMove(e);
      return true;
    }
    const s = this.drag;
    if (!s || s.id !== t.pointerId || !e) {
      this.hover(t.clientX, t.clientY);
      this.cursor();
      return false;
    }
    const n = t.clientX - s.x;
    const a = t.clientY - s.y;
    s.x = t.clientX;
    s.y = t.clientY;
    const i = this.host.canvas.getBoundingClientRect();
    const r = e.settings;
    const c = (Math.PI * 2 * r.turnSpeed) / Math.max(i.width, 1);
    const l = r.tiltSpeed / Math.max(i.height, 1);
    switch (s.kind) {
      case "pan": {
        const h = this.ndc(t.clientX, t.clientY);
        e.grabPan(s.ground, h.x, h.y);
        break;
      }
      case "orbit":
        e.orbit(-n * c, a * l, s.ground);
        break;
      case "turn": {
        const h = s.ring;
        const d = h ? (n * h.way.x + a * h.way.y) / h.perRadian : -n * c;
        e.orbit(d, 0, s.ground);
        break;
      }
      case "tilt":
        e.orbit(0, a * l, s.ground);
        break;
      case "height":
        e.zoomAt((-a * r.heightSpeed) / Math.max(i.height, 1), s.ground, false);
        break;
    }
    return true;
  }
  release(t) {
    const e = this.host.camera();
    if (
      t.pointerType === "touch" &&
      (this.touches.delete(t.pointerId), this.pinch)
    ) {
      if (this.touches.size < 2) {
        this.pinch = null;
        if (e) {
          e.holding = false;
        }
      }
      return true;
    }
    const s = this.drag;
    if (!s || s.id !== t.pointerId) {
      return false;
    } else {
      this.drag = null;
      if (e) {
        e.holding = false;
        if (s.kind === "pan") {
          e.letGo();
        }
      }
      if (s.kind !== "pan" || this.gizmo.settings.onMove) {
        this.since = 0;
        this.lastAbout.copy(s.ground);
      }
      this.cursor();
      return true;
    }
  }
  leave() {
    if (!this.drag) {
      this.pointer = null;
      this.near = false;
      this.hovered = null;
    }
  }
  pinchState() {
    const [t, e] = [...this.touches.values()];
    return {
      x: (t.x + e.x) / 2,
      y: (t.y + e.y) / 2,
      apart: Math.max(Math.hypot(e.x - t.x, e.y - t.y), 1),
      angle: Math.atan2(e.y - t.y, e.x - t.x),
    };
  }
  pinchStart(t) {
    this.drag = null;
    t.catch();
    t.holding = true;
    const e = this.pinchState();
    const s = this.ndc(e.x, e.y);
    const n = this.under(t, s) ?? t.levelAt(s.x, s.y, t.centre.y);
    this.pinch = {
      ...e,
      ground: n,
    };
  }
  pinchMove(t) {
    const e = this.pinch;
    if (!e) {
      return;
    }
    const s = this.pinchState();
    const n = this.ndc(s.x, s.y);
    t.grabPan(e.ground, n.x, n.y);
    t.zoomAt(Math.log(e.apart / s.apart), e.ground, true);
    let a = s.angle - e.angle;
    if (a > Math.PI) {
      a -= Math.PI * 2;
    }
    if (a < -Math.PI) {
      a += Math.PI * 2;
    }
    t.orbit(a, 0, e.ground);
    Object.assign(e, s);
  }
  wheel(t) {
    t.preventDefault();
    const e = this.host.camera();
    if (!e) {
      return;
    }
    const s = e.settings;
    const n = this.ndc(t.clientX, t.clientY);
    const a = t.deltaMode === 1 ? 16 : t.deltaMode === 2 ? 400 : 1;
    const i = t.deltaX * a;
    const r = t.deltaY * a;
    const c = () => this.under(e, n) ?? e.centre.clone();
    if (t.ctrlKey) {
      e.zoomAt(r * 0.01 * s.pinchSpeed, c());
      return;
    }
    if (s.scrollPans && this.trackpad(t)) {
      const l = this.host.canvas.getBoundingClientRect();
      if (t.shiftKey) {
        const h = (Math.PI * 2 * s.turnSpeed) / Math.max(l.width, 1);
        const d = s.tiltSpeed / Math.max(l.height, 1);
        e.orbit(i * h, -r * d, e.centre.clone());
      } else {
        const h = this.ndc(t.clientX - i, t.clientY - r);
        const d = (this.under(e, n) ?? e.centre).y;
        e.scrollPan(d, n.x, n.y, h.x, h.y);
      }
      return;
    }
    e.zoomAt(r * 0.0016 * s.zoomSpeed, c());
  }
  trackpad(t) {
    const e = this.gesture;
    const s = t.timeStamp - e.last > 160;
    e.last = t.timeStamp;
    if (!s) {
      return e.pad;
    }
    const n = t.wheelDeltaY;
    if (t.deltaMode !== 0) {
      e.pad = false;
    } else if (n) {
      e.pad = n === t.deltaY * -3;
    } else {
      e.pad = true;
    }
    return e.pad;
  }
  key(t) {
    this.shift = t.shiftKey;
    const e = t.target;
    if (
      !(e instanceof HTMLInputElement) &&
      !(e instanceof HTMLTextAreaElement) &&
      !(e instanceof HTMLSelectElement) &&
      (!(e instanceof HTMLElement) || !e.isContentEditable)
    ) {
      if (!T1.has(t.code)) {
        queueMicrotask(() => this.cursor());
        return;
      }
      if (t.type === "keydown") {
        if (t.metaKey || t.ctrlKey || t.altKey) {
          return;
        }
        this.held.add(t.code);
      } else {
        this.held.delete(t.code);
      }
      t.preventDefault();
    }
  }
  heldKeys() {
    const t = this.held;
    const e = (t.has("ArrowRight") ? 1 : 0) - (t.has("ArrowLeft") ? 1 : 0);
    const s = (t.has("ArrowUp") ? 1 : 0) - (t.has("ArrowDown") ? 1 : 0);
    const n =
      (t.has("Minus") || t.has("NumpadSubtract") ? 1 : 0) -
      (t.has("Equal") || t.has("NumpadAdd") ? 1 : 0);
    if (this.shift) {
      return {
        across: 0,
        ahead: 0,
        round: e,
        over: -s,
        inOut: n,
      };
    } else {
      return {
        across: e,
        ahead: s,
        round: 0,
        over: 0,
        inOut: n,
      };
    }
  }
  available() {
    const t = this.gizmo.settings;
    if (t.on) {
      return (
        t.always ||
        this.host.looking() ||
        this.rotating() ||
        this.shift ||
        this.lingering() ||
        (!!this.drag && this.drag.kind !== "pan")
      );
    } else {
      return false;
    }
  }
  lingering() {
    return this.since < this.gizmo.settings.linger;
  }
  inHand() {
    return (
      this.available() &&
      (this.host.looking() ||
        this.rotating() ||
        this.shift ||
        (!!this.drag && this.drag.kind !== "pan"))
    );
  }
  hover(t, e) {
    const s = this.host.camera();
    this.hovered = null;
    this.near = false;
    if (!s) {
      return;
    }
    const n = this.host.canvas.getBoundingClientRect();
    const a = this.gizmo;
    const i = a.screenAt(this.standsAt(s), s.camera, n);
    const r = a.settings.reach * Math.max(a.settings.size * n.height, 20);
    this.near = !!i && Math.hypot(t - i.x, e - i.y) < r;
    if (this.near || a.settings.always) {
      this.hovered = a.handleAt(t, e, s.camera, n);
    }
  }
  standsAt(t) {
    const e = this.drag;
    if (e && (e.kind !== "pan" || this.gizmo.settings.onMove)) {
      return e.ground;
    } else if (this.lingering()) {
      return this.lastAbout;
    } else {
      return t.centre;
    }
  }
  cursor() {
    var e;
    const t =
      ((e = this.drag) == null ? undefined : e.kind) ??
      (this.hovered && this.inHand() ? this.hovered.kind : null);
    this.host.canvas.style.cursor = t
      ? S1[t]
      : this.host.looking()
        ? "grab"
        : this.rotating()
          ? Nc
          : "";
  }
  rotating() {
    var t;
    var e;
    return (
      ((e = (t = this.host).rotating) == null ? undefined : e.call(t)) ?? false
    );
  }
  ndc(t, e) {
    const s = this.host.canvas.getBoundingClientRect();
    return {
      x: ((t - s.left) / Math.max(s.width, 1)) * 2 - 1,
      y: -((e - s.top) / Math.max(s.height, 1)) * 2 + 1,
    };
  }
  update(t) {
    var f;
    const e = this.host.camera();
    const s = this.gizmo;
    if (!e) {
      s.group.visible = false;
      return;
    }
    e.keys(this.heldKeys());
    e.update(t);
    const n = this.drag;
    const a = !!n && n.kind !== "pan";
    const i = s.settings;
    const r = !!n && n.kind === "pan" && i.onMove;
    if (this.pointer && !n) {
      this.hover(this.pointer.x, this.pointer.y);
    }
    const c = this.inHand();
    if (this.lingering() && (this.hovered || (c && this.near))) {
      this.since = Math.min(this.since, i.linger * Fa);
    } else {
      this.since += t;
    }
    const l = this.standsAt(e);
    let h = a ? 1 : r ? 0.7 : c && this.near ? 0.8 : 0;
    if (this.lingering()) {
      const m = qt.clamp((this.since / i.linger - Fa) / (z1 - Fa), 0, 1);
      h = Math.max(h, (1 - m * m * (3 - m * 2)) * 0.85);
    }
    const d =
      n && n.kind !== "pan" && n.kind !== "orbit"
        ? n.kind
        : c
          ? (((f = this.hovered) == null ? undefined : f.kind) ?? null)
          : null;
    const u = this.host.canvas.clientHeight || 1;
    s.update(t, e.camera, u, this.host.pixelRatio(), l, {
      want: h,
      lit: d,
    });
  }
  dispose() {
    for (const t of this.stops) {
      t();
    }
    this.gizmo.dispose();
  }
}
const I1 = {
  town: 8,
  village: 6,
  hamlet: 3,
  homestead: 2,
  fields: 2,
  bridge: 2,
  road: 1,
  lake: 1,
  river: 1,
  hill: 1,
  grove: 1,
  caravan: 1,
  outpost: 1,
  lookout: 1,
  curio: 4,
};
const Fs = {
  town: 10,
  lookout: 9.5,
  village: 8,
  lake: 7.5,
  caravan: 7.2,
  river: 7,
  outpost: 6.8,
  curio: 6.6,
  hill: 6.5,
  bridge: 6,
  hamlet: 5,
  road: 4.5,
  fields: 4,
  grove: 3.5,
  homestead: 3,
};
const hs = (o, t, e, s) => Math.hypot(o - e, t - s);
const $r = (o, t, e = `${t}s`) =>
  `${o.toLocaleString("en")} ${o === 1 ? t : e}`;
function Yn(o) {
  if (o < 950) {
    return `${Math.max(10, Math.round(o / 10) * 10)} m`;
  } else {
    return `${(o / 1000).toFixed(1)} km`;
  }
}
function P1(o) {
  const t = o / 10000;
  if (t < 10) {
    return `${Math.max(0.1, Math.round(t * 10) / 10)} hectares`;
  } else {
    return `${Math.round(t)} hectares`;
  }
}
function ro(o) {
  let t = 0;
  for (let e = 1; e < o.length; e++) {
    t += hs(o[e][0], o[e][1], o[e - 1][0], o[e - 1][1]);
  }
  return t;
}
function ks(o, t) {
  const e = o.length;
  if (e === 1) {
    return [o[0][0], o[0][1]];
  }
  if (t <= 0) {
    const [r, c] = [o[0], o[1]];
    const l = hs(r[0], r[1], c[0], c[1]) || 1;
    return [r[0] + ((r[0] - c[0]) / l) * -t, r[1] + ((r[1] - c[1]) / l) * -t];
  }
  let s = t;
  for (let r = 1; r < e; r++) {
    const c = o[r - 1];
    const l = o[r];
    const h = hs(c[0], c[1], l[0], l[1]);
    if (s <= h && h > 0) {
      return [c[0] + ((l[0] - c[0]) * s) / h, c[1] + ((l[1] - c[1]) * s) / h];
    }
    s -= h;
  }
  const n = o[e - 2];
  const a = o[e - 1];
  const i = hs(n[0], n[1], a[0], a[1]) || 1;
  return [a[0] + ((a[0] - n[0]) / i) * s, a[1] + ((a[1] - n[1]) / i) * s];
}
function na(o, t) {
  const e = ro(o);
  const s = Math.max(1, Math.round(e / t));
  const n = [];
  for (let a = 0; a <= s; a++) {
    n.push(ks(o, (e * a) / s));
  }
  return n;
}
function Ka(o, t = 2) {
  let e = o;
  for (let s = 0; s < t; s++) {
    e = e.map((a, i) => {
      if (i === 0 || i === e.length - 1) {
        return [a[0], a[1]];
      }
      const r = e[i - 1];
      const c = e[i + 1];
      return [(r[0] + a[0] * 2 + c[0]) / 4, (r[1] + a[1] * 2 + c[1]) / 4];
    });
  }
  return e;
}
const di = 120;
function F1(o) {
  const t = di;
  const e = o.size / t;
  const s = new Uint8Array(t * t);
  for (let i = 0; i < t; i++) {
    for (let r = 0; r < t; r++) {
      s[i * t + r] = o.lake((r + 0.5) * e, (i + 0.5) * e) ? 1 : 0;
    }
  }
  const n = [];
  const a = new Uint8Array(t * t);
  for (let i = 0; i < t * t; i++) {
    if (!s[i] || a[i]) {
      continue;
    }
    const r = [i];
    a[i] = 1;
    let c = false;
    let l = 0;
    let h = 0;
    for (let w = 0; w < r.length; w++) {
      const g = r[w];
      const y = g % t;
      const M = (g - y) / t;
      l += y;
      h += M;
      if (y === 0 || M === 0 || y === t - 1 || M === t - 1) {
        c = true;
      }
      for (const [b, A] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const v = y + b;
        const k = M + A;
        if (v < 0 || k < 0 || v >= t || k >= t) {
          continue;
        }
        const z = k * t + v;
        if (!!s[z] && !a[z]) {
          a[z] = 1;
          r.push(z);
        }
      }
    }
    const d = l / r.length;
    const u = h / r.length;
    let f = r[0];
    let m = Infinity;
    for (const w of r) {
      const g = w % t;
      const y = (w - g) / t;
      const M = (g - d) ** 2 + (y - u) ** 2;
      if (M < m) {
        m = M;
        f = w;
      }
    }
    const p = f % t;
    n.push({
      x: (p + 0.5) * e,
      z: ((f - p) / t + 0.5) * e,
      area: r.length * e * e,
      edge: c,
    });
  }
  return n.sort((i, r) => r.area - i.area);
}
function E1(o) {
  const t = di;
  const e = o.size / t;
  const s = (l) => {
    const h = l % t;
    return [(h + 0.5) * e, ((l - h) / t + 0.5) * e];
  };
  const n = new Uint8Array(t * t);
  for (let l = 0; l < t * t; l++) {
    const [h, d] = s(l);
    n[l] = !o.lake(h, d) && o.river(h, d) < e * 0.75 ? 1 : 0;
  }
  const a = (l) => {
    const h = new Int32Array(t * t).fill(-1);
    const d = new Int32Array(t * t).fill(-1);
    const u = [l];
    h[l] = 0;
    let f = l;
    for (let m = 0; m < u.length; m++) {
      const p = u[m];
      f = p;
      const w = p % t;
      const g = (p - w) / t;
      for (let y = -1; y <= 1; y++) {
        for (let M = -1; M <= 1; M++) {
          if (!M && !y) {
            continue;
          }
          const b = w + M;
          const A = g + y;
          if (b < 0 || A < 0 || b >= t || A >= t) {
            continue;
          }
          const v = A * t + b;
          if (!!n[v] && !(h[v] >= 0)) {
            h[v] = h[p] + 1;
            d[v] = p;
            u.push(v);
          }
        }
      }
    }
    return {
      last: f,
      back: d,
      reached: u,
    };
  };
  let i = [];
  const r = new Uint8Array(t * t);
  for (let l = 0; l < t * t; l++) {
    if (!n[l] || r[l]) {
      continue;
    }
    const h = a(l);
    for (const f of h.reached) {
      r[f] = 1;
    }
    const d = a(h.last);
    const u = [];
    for (let f = d.last; f >= 0; f = d.back[f]) {
      u.push(f);
    }
    if (u.length > i.length) {
      i = u;
    }
  }
  if (i.length * e < 400) {
    return null;
  }
  const c = i.map((l) => {
    const [h, d] = s(l);
    let u = h;
    let f = d;
    let m = o.river(h, d);
    for (let p = -2; p <= 2; p++) {
      for (let w = -2; w <= 2; w++) {
        const g = h + (w * e) / 4;
        const y = d + (p * e) / 4;
        const M = o.river(g, y);
        if (M < m) {
          m = M;
          u = g;
          f = y;
        }
      }
    }
    return [u, f];
  });
  return na(Ka(na(c, 40), 3), 20);
}
function j1(o, t = 160, e = 320) {
  const s = ro(o);
  if (s < e * 2) {
    return {
      at: s / 2,
      turn: 0,
    };
  }
  let n = s / 2;
  let a = -1;
  for (let i = e; i <= s - e; i += 20) {
    const r = ks(o, i - t);
    const c = ks(o, i);
    const l = ks(o, i + t);
    const h = Math.abs(
      Math.atan2(
        (c[0] - r[0]) * (l[1] - c[1]) - (c[1] - r[1]) * (l[0] - c[0]),
        (c[0] - r[0]) * (l[0] - c[0]) + (c[1] - r[1]) * (l[1] - c[1]),
      ),
    );
    if (h > a) {
      a = h;
      n = i;
    }
  }
  return {
    at: n,
    turn: Math.max(0, a),
  };
}
function H1(o) {
  const t = di;
  const e = o.size / t;
  let s = {
    x: o.size / 2,
    z: o.size / 2,
    height: -Infinity,
  };
  for (let n = 4; n < t - 4; n++) {
    for (let a = 4; a < t - 4; a++) {
      const i = (a + 0.5) * e;
      const r = (n + 0.5) * e;
      const c = o.height(i, r);
      if (c > s.height) {
        s = {
          x: i,
          z: r,
          height: c,
        };
      }
    }
  }
  return s;
}
function Bo(o, t, e, s) {
  let n = null;
  let a = s;
  for (const i of o) {
    if (!i.name) {
      continue;
    }
    const r = hs(i.x, i.z, t, e) - (i.kind === "town" ? 200 : 0);
    if (r < a) {
      a = r;
      n = i;
    }
  }
  return n;
}
function R1(o) {
  const t = [];
  const e = o.points;
  let s = 0;
  let n = -1;
  let a = 0;
  for (let i = 0; i < e.length; i++) {
    if (i > 0) {
      s += hs(e[i][0], e[i][1], e[i - 1][0], e[i - 1][1]);
    }
    const r = !!o.bridge[i];
    if (r && n < 0) {
      n = i;
      a = s;
    }
    if (n >= 0 && (!r || i === e.length - 1)) {
      const c = r ? s : s - hs(e[i][0], e[i][1], e[i - 1][0], e[i - 1][1]);
      const l = (a + c) / 2;
      const [h, d] = ks(e, l);
      t.push({
        at: l,
        length: Math.max(c - a, 8),
        x: h,
        z: d,
      });
      n = -1;
    }
  }
  return t;
}
function Mf(o, t) {
  const e = [];
  const s = t.groups;
  for (const h of s) {
    if (h.kind === "fields") {
      if (h.fields < 1) {
        continue;
      }
      const u = Bo(s, h.x, h.z, 700);
      e.push({
        kind: "fields",
        x: h.x,
        z: h.z,
        reach: Math.max(h.reach, 120),
        title: u ? `Fields by ${u.name}` : "Farmland",
        note: $r(h.fields, "field"),
        weight: Fs.fields + Math.min(1, h.fields / 40),
      });
      continue;
    }
    if (!h.name) {
      continue;
    }
    const d = h.homes > 0 ? `, ${$r(h.homes, "home")}` : "";
    e.push({
      kind: h.kind,
      x: h.x,
      z: h.z,
      reach: h.reach,
      title: h.name,
      note: h.kind === "homestead" ? "homestead" : `${h.kind}${d}`,
      weight: Fs[h.kind] + Math.min(1, h.homes / 400),
    });
  }
  let n = null;
  for (const h of t.roads) {
    if (h.kind === "track" || h.points.length < 2) {
      continue;
    }
    const d = R1(h);
    for (const f of d) {
      const m = Bo(s, f.x, f.z, 600);
      e.push({
        kind: "bridge",
        x: f.x,
        z: f.z,
        reach: Math.max(60, f.length),
        title: m ? `The bridge by ${m.name}` : "A bridge",
        note: `${Yn(f.length)} over the water`,
        line: Ka(na(h.points, 20), 2),
        focus: f.at,
        weight: Fs.bridge + Math.min(1, f.length / 120),
      });
    }
    const u = ro(h.points);
    if (
      h.kind === "road" &&
      !d.length &&
      u > ((n == null ? undefined : n.length) ?? 500)
    ) {
      n = {
        road: h,
        length: u,
      };
    }
  }
  if (n) {
    const { road: h, length: d } = n;
    const [u, f] = ks(h.points, d / 2);
    const m = h.points[0];
    const p = h.points[h.points.length - 1];
    const w = Bo(s, m[0], m[1], 500);
    const g = Bo(s, p[0], p[1], 500);
    const y =
      w && g && w !== g
        ? `The road from ${w.name} to ${g.name}`
        : w || g
          ? `The road to ${(w ?? g).name}`
          : "The long road";
    e.push({
      kind: "road",
      x: u,
      z: f,
      reach: 200,
      title: y,
      note: Yn(d),
      line: Ka(na(h.points, 20), 2),
      focus: d / 2,
      weight: Fs.road,
    });
  }
  const a = F1(o).filter((h) => h.area > 6000);
  const i = a.find((h) => !h.edge) ?? a[0];
  if (i) {
    const h = i.area < 25000;
    e.push({
      kind: "lake",
      x: i.x,
      z: i.z,
      reach: Math.sqrt(i.area / Math.PI),
      title: i.edge ? "The open water" : h ? "The pond" : "The lake",
      note: i.edge ? "at the board’s edge" : P1(i.area),
      weight: Fs.lake - (i.edge ? 2 : 0),
    });
  }
  const r = E1(o);
  if (r) {
    const h = j1(r);
    const [d, u] = ks(r, h.at);
    e.push({
      kind: "river",
      x: d,
      z: u,
      reach: 200,
      title: h.turn > 0.5 ? "The river’s bend" : "The river",
      note: `${Yn(ro(r))} across the board`,
      line: r,
      focus: h.at,
      weight: Fs.river,
    });
  }
  const c = H1(o);
  if (c.height > 25) {
    e.push({
      kind: "hill",
      x: c.x,
      z: c.z,
      reach: 260,
      title: "The highest hill",
      note: `${Math.round(c.height)} m`,
      weight: Fs.hill,
    });
  }
  t.groves
    .filter((h) => o.canopy(h.x, h.z) > 0)
    .sort((h, d) => d.r - h.r)
    .forEach((h, d) => {
      e.push({
        kind: "grove",
        x: h.x,
        z: h.z,
        reach: h.r,
        title: d === 0 ? "A grove" : "Another grove",
        note: `forest, ${Yn(h.r * 2)} across`,
        weight: Fs.grove - d * 0.1,
      });
    });
  return e;
}
function bf(o, t) {
  const e = !o.some(
    (i) => i.kind === "town" || i.kind === "village" || i.kind === "hamlet",
  );
  const s = [...o].sort((i, r) => r.weight - i.weight);
  const n = [];
  const a = new Map();
  for (const i of s) {
    if (n.length >= t) {
      break;
    }
    const r = a.get(i.kind) ?? 0;
    const c = i.kind === "grove" && e ? 2 : I1[i.kind];
    if (
      !(r >= c) &&
      !n.some((h) => hs(h.x, h.z, i.x, i.z) < Math.max(250, h.reach * 0.8))
    ) {
      n.push(i);
      a.set(i.kind, r + 1);
    }
  }
  return n;
}
function xf(o, t) {
  const e = [...o];
  const s = [];
  let [n, a] = t;
  while (e.length) {
    let r = 0;
    let c = Infinity;
    e.forEach((h, d) => {
      const u = hs(n, a, h.x, h.z);
      if (u < c) {
        c = u;
        r = d;
      }
    });
    const [l] = e.splice(r, 1);
    s.push(l);
    n = l.x;
    a = l.z;
  }
  const i = (r, c) => hs(r.x, r.z, c.x, c.z);
  for (let r = 0; r < 20; r++) {
    let c = false;
    for (let l = 1; l < s.length - 1; l++) {
      for (let h = l + 1; h < s.length; h++) {
        const d =
          i(s[l - 1], s[l]) + (h + 1 < s.length ? i(s[h], s[h + 1]) : 0);
        if (
          i(s[l - 1], s[h]) + (h + 1 < s.length ? i(s[l], s[h + 1]) : 0) <
          d - 0.000001
        ) {
          s.splice(l, h - l + 1, ...s.slice(l, h + 1).reverse());
          c = true;
        }
      }
    }
    if (!c) {
      break;
    }
  }
  return s;
}
const O1 = {
  stop: 8,
  height: 1,
  clearance: 24,
  overTrees: 12,
  inland: 0,
  climb: 1,
};
const uo = Math.PI / 180;
const pn = 0.05;
const L1 = uo * 11;
const N1 = uo * 35;
const C1 = uo * 24;
const re = (o, t, e) => Math.min(e, Math.max(t, o));
const Dt = (o, t, e) => o + (t - o) * e;
const Cc = (o) => {
  const t = re(o, 0, 1);
  return t * t * (3 - t * 2);
};
const fo = (o, t) => Math.atan2(Math.sin(t - o), Math.cos(t - o));
function zn(o, t) {
  const e = o[0] - t[0];
  const s = o[1] - t[1];
  const n = o[2] - t[2];
  const a = Math.hypot(e, n);
  return {
    eye: [o[0], o[1], o[2]],
    yaw: Math.atan2(e, n),
    pitch: Math.atan2(s, a),
    dist: Math.max(1, Math.hypot(a, s)),
  };
}
function _o(o) {
  const t = Math.cos(o.pitch) * o.dist;
  return [
    o.eye[0] - Math.sin(o.yaw) * t,
    o.eye[1] - Math.sin(o.pitch) * o.dist,
    o.eye[2] - Math.cos(o.yaw) * t,
  ];
}
const Bc = {
  town: {
    out: (o) => o * 1.15 + 100,
    up: 0.38,
    close: 0.8,
    rise: 0.85,
    look: 8,
    seconds: 1.15,
  },
  village: {
    out: (o) => o * 1.3 + 100,
    up: 0.36,
    close: 0.85,
    rise: 0.9,
    look: 6,
    seconds: 1,
  },
  hamlet: {
    out: () => 320,
    up: 0.34,
    close: 0.8,
    rise: 0.9,
    look: 4,
    seconds: 0.9,
  },
  homestead: {
    out: () => 210,
    up: 0.36,
    close: 0.72,
    rise: 0.85,
    look: 3,
    seconds: 0.75,
  },
  fields: {
    out: (o) => o * 1.2 + 160,
    up: 0.6,
    close: 0.9,
    rise: 1,
    look: 0,
    seconds: 0.8,
  },
  lake: {
    out: (o) => re(o * 1.2 + 60, 260, 800),
    up: 0.16,
    close: 1,
    rise: 1.15,
    look: 0,
    seconds: 1,
  },
  hill: {
    out: () => 430,
    up: 0.13,
    close: 0.85,
    rise: 2.4,
    look: -20,
    seconds: 1,
  },
  grove: {
    out: (o) => o * 1.2 + 140,
    up: 0.34,
    close: 0.85,
    rise: 0.9,
    look: 22,
    seconds: 0.75,
  },
  caravan: {
    out: () => 170,
    up: 0.28,
    close: 0.75,
    rise: 0.85,
    look: 3,
    seconds: 0.85,
  },
  outpost: {
    out: (o) => o * 1.4 + 130,
    up: 0.32,
    close: 0.8,
    rise: 0.9,
    look: 10,
    seconds: 0.9,
  },
  curio: {
    out: (o) => o * 1.6 + 110,
    up: 0.3,
    close: 0.78,
    rise: 0.9,
    look: 4,
    seconds: 0.85,
  },
  lookout: {
    out: () => 150,
    up: 0.2,
    close: 0.7,
    rise: 0.8,
    look: 2,
    seconds: 1.15,
  },
  bridge: {
    out: () => 190,
    up: 0.32,
    close: 0.8,
    rise: 0.9,
    look: 3,
    seconds: 0.8,
  },
  road: {
    out: () => 260,
    up: 0.32,
    close: 0.8,
    rise: 0.9,
    look: 0,
    seconds: 0.8,
  },
  river: {
    out: () => 260,
    up: 0.28,
    close: 0.85,
    rise: 0.9,
    look: 0,
    seconds: 0.9,
  },
};
function kf(o) {
  return Bc[o.kind].out(o.reach);
}
const Us = {
  back: 100,
  ahead: 170,
  up: 52,
  fastest: 62,
  least: 220,
};
const Gr = uo * 18;
const ua = 0.25;
function B1(o, t, e, s, n, a = 1) {
  const i = Bc[t.kind];
  const r = n.stop * i.seconds;
  const c = o.height(t.x, t.z);
  const l = Math.atan2(e[0] - t.x, e[1] - t.z);
  let h = s ? fo(l, Math.atan2(t.x - s[0], t.z - s[1])) : a * 100 * uo;
  h = (Math.abs(h) < 0.001 ? a : Math.sign(h)) * re(Math.abs(h), N1, L1 * r);
  const u = i.out(t.reach);
  const f = Math.max(35, u * i.up) * n.height;
  const m = [t.x, t.aim ?? c + i.look, t.z];
  const p = t.aim === undefined ? 0 : t.reach;
  const w = [];
  const g = Math.max(2, Math.round(r / ua));
  for (let y = 0; y <= g; y++) {
    const M = y / g;
    const b = l + h * M;
    const A = u * Dt(1, i.close, M);
    const v = f * Dt(1, i.rise, M);
    const k = [t.x + Math.sin(b) * A, c + v, t.z + Math.cos(b) * A];
    w.push({
      ...zn(k, m),
      t: r * M,
      subject: true,
      clear: p,
    });
  }
  return w;
}
function q1(o, t, e, s) {
  if (!t.line || t.line.length < 2) {
    return null;
  }
  let n = t.line;
  const a = ro(n);
  if (a < Us.least) {
    return null;
  }
  let i = re(t.focus ?? a / 2, 0, a);
  const r = n[0];
  const c = n[n.length - 1];
  if (
    Math.hypot(c[0] - e[0], c[1] - e[1]) < Math.hypot(r[0] - e[0], r[1] - e[1])
  ) {
    n = [...n].reverse();
    i = a - i;
  }
  const l = s.stop;
  const h = Math.max(2, Math.round(l / ua));
  const d = (m) => {
    const p = re(i - m * 0.4, 0, a - m);
    const w = [];
    for (let g = 0; g <= h; g++) {
      const y = g / h;
      const M = p + m * y;
      const [b, A] = ks(n, M - Us.back);
      const [v, k] = ks(n, M + Us.ahead);
      const z = o.height(v, k);
      const S = [b, Math.max(o.height(b, A), z) + Us.up * s.height, A];
      const I = [v, z + 2, k];
      w.push({
        ...zn(S, I),
        t: l * y,
        subject: true,
      });
    }
    return w;
  };
  let u = Math.min(a, Us.fastest * l);
  let f = d(u);
  for (let m = 0; m < 3; m++) {
    let p = 0;
    for (let w = 1; w < f.length; w++) {
      p = Math.max(p, Math.abs(fo(f[w - 1].yaw, f[w].yaw)) / (l / h));
    }
    if (p <= Gr || u <= Us.least) {
      break;
    }
    u = Math.max(Us.least, (u * Gr) / p);
    f = d(u);
  }
  return f;
}
function _r(o, t) {
  const e = Math.hypot(
    t.eye[0] - o.eye[0],
    t.eye[1] - o.eye[1],
    t.eye[2] - o.eye[2],
  );
  const s = Math.abs(fo(o.yaw, t.yaw));
  return re(Math.max(3.5 + Math.log(1 + e / 500) * 3.6, (s * 1.5) / C1), 3, 14);
}
const qc = (o) => o - (Math.sin(Math.PI * 2 * o) * 0.85) / (Math.PI * 2);
function D1(o, t, e, s = 1) {
  const n = Math.hypot(t.eye[0] - o.eye[0], t.eye[2] - o.eye[2]);
  const a = Math.abs(t.eye[1] - o.eye[1]);
  const i = Math.min(450, n * 0.11) * Math.max(0, 1 - a / (n * 0.2 + 1)) * s;
  const r = fo(o.yaw, t.yaw);
  const c = [];
  const l = Math.max(2, Math.round(e / ua));
  for (let h = 1; h < l; h++) {
    const d = h / l;
    const u = qc(d);
    const f = Cc(d);
    c.push({
      eye: [
        Dt(o.eye[0], t.eye[0], u),
        Dt(o.eye[1], t.eye[1], u) + i * Math.sin(Math.PI * u),
        Dt(o.eye[2], t.eye[2], u),
      ],
      yaw: o.yaw + r * f,
      pitch: Dt(o.pitch, t.pitch, f),
      dist: o.dist * Math.pow(t.dist / o.dist, f),
      t: e * d,
      subject: false,
    });
  }
  return c;
}
function $s(o, t, e = 3) {
  let s = o;
  const n = o.length;
  for (let a = 0; a < e; a++) {
    const i = new Float32Array(n);
    let r = 0;
    const c = (l) => s[re(l, 0, n - 1)];
    for (let l = -t; l <= t; l++) {
      r += c(l);
    }
    for (let l = 0; l < n; l++) {
      i[l] = r / (t * 2 + 1);
      r += c(l + t + 1) - c(l - t);
    }
    s = i;
  }
  return s;
}
function U1(o, t) {
  const e = o.length;
  const s = new Float32Array(e);
  for (let n = 0; n < e; n++) {
    let a = -Infinity;
    for (let i = Math.max(0, n - t); i <= Math.min(e - 1, n + t); i++) {
      if (o[i] > a) {
        a = o[i];
      }
    }
    s[n] = a;
  }
  return s;
}
const $1 = [
  [0, 0],
  [25, 0],
  [-25, 0],
  [0, 25],
  [0, -25],
  [42, 42],
  [-42, 42],
  [42, -42],
  [-42, -42],
];
function G1(o, t, e, s) {
  let n = -Infinity;
  for (const [a, i] of $1) {
    const r = o.height(t + a, e + i);
    const c = o.canopy(t + a, e + i);
    n = Math.max(n, r + s.clearance, c > 0 ? r + c + s.overTrees : -Infinity);
  }
  return n;
}
function _1(o, t, e, s = 0) {
  let n = 0;
  const a = 14;
  for (let i = 1; i <= a; i++) {
    const r = (i * 0.8) / a;
    const c = Dt(t[0], e[0], r);
    const l = Dt(t[2], e[2], r);
    if (s > 0 && Math.hypot(c - e[0], l - e[2]) < s) {
      continue;
    }
    const h = Dt(t[1], e[1], r);
    const d = o.height(c, l) + 3;
    if (d > h) {
      n = Math.max(n, (d - h) / (1 - r));
    }
  }
  return Math.min(n, 200);
}
function vf(o, t, e, s, n, a = O1) {
  const i = [];
  const r = [];
  const c = [];
  let l = 0;
  const h = a.inland;
  const d = o.size - a.inland;
  const u = (A, v, k, z = 0) => {
    let S = A;
    if (h > 0) {
      const P = re(S.eye[0], h, d);
      const j = re(S.eye[2], h, d);
      if (P !== S.eye[0] || j !== S.eye[2]) {
        S = zn([P, S.eye[1], j], _o(S));
      }
    }
    const I = i[i.length - 1];
    const T = I ? I.yaw + fo(I.yaw, S.yaw) : S.yaw;
    i.push({
      eye: S.eye,
      yaw: T,
      pitch: S.pitch,
      dist: S.dist,
      t: v,
      subject: k,
      clear: z,
    });
  };
  const f = (A, v = 1) => {
    const k = i[i.length - 1];
    const z = _r(k, A) * v;
    for (const S of D1(k, A, z, a.climb)) {
      u(S, l + S.t, false);
    }
    l += z;
    return z;
  };
  u(e, 0, false);
  l = 1.25;
  u(e, l, false);
  t.forEach((A, v) => {
    const k = i[i.length - 1];
    const z = [k.eye[0], k.eye[2]];
    const S = t[v + 1];
    const I = S ? [S.x, S.z] : s ? [s.x, s.z] : [o.size / 2, o.size / 2];
    const T = q1(o, A, z, a);
    const P = T ?? B1(o, A, z, I, a, v % 2 ? -1 : 1);
    if (v === 0) {
      const H = P[0];
      const L = e.eye[0] - H.eye[0];
      const C = e.eye[2] - H.eye[2];
      const q = Math.hypot(L, C);
      if (q > 1800) {
        const O = re(H.eye[0] + (L / q) * 700, 0, o.size);
        const D = re(H.eye[2] + (C / q) * 700, 0, o.size);
        const B = [O, o.height(O, D) + a.height * 75, D];
        const $ = zn(B, _o(H));
        f($);
        u($, l, false);
        f(H, 1.2);
      } else {
        f(H);
      }
    } else {
      f(P[0]);
    }
    const j = l;
    for (const H of P) {
      u(H, j + H.t, true, H.clear);
    }
    l = j + P[P.length - 1].t;
    c.push({
      kind: T ? "run" : "arc",
      from: j,
      to: l,
      title: A.title,
    });
    r.push({
      from: j - 0.6,
      to: l - 0.4,
      title: A.title,
      note: A.note,
    });
  });
  if (!s) {
    const A = i[i.length - 1];
    l += 1.2;
    u(A, l, false);
    return Wr(o, i, l, r, c, a);
  }
  const m = i[i.length - 1];
  const p = Math.cos(s.pitch) * s.distance;
  const w = {
    eye: [
      s.x + Math.sin(m.yaw) * p,
      s.y + Math.sin(s.pitch) * s.distance,
      s.z + Math.cos(m.yaw) * p,
    ],
    yaw: m.yaw,
    pitch: s.pitch,
    dist: s.distance,
  };
  const g = l;
  const y = _r(m, w);
  const M = _o(m);
  const b = Math.round(y / ua);
  for (let A = 1; A < b; A++) {
    const v = A / b;
    const k = qc(v);
    const z = Cc(v);
    const S = [
      Dt(m.eye[0], w.eye[0], k),
      Dt(m.eye[1], w.eye[1], k),
      Dt(m.eye[2], w.eye[2], k),
    ];
    const I = [Dt(M[0], s.x, z), Dt(M[1], s.y, z), Dt(M[2], s.z, z)];
    u(zn(S, I), g + y * v, false);
  }
  l += y;
  u(w, l, false);
  l += 1.6;
  u(w, l, false);
  c.push({
    kind: "reveal",
    from: g,
    to: l,
    title: n.title,
  });
  r.push({
    from: g + y * 0.4,
    to: l,
    ...n,
  });
  return Wr(o, i, l, r, c, a);
}
function Wr(o, t, e, s, n, a) {
  const i = Math.ceil(e / pn) + 1;
  const r = new Float32Array(i);
  const c = new Float32Array(i);
  const l = new Float32Array(i);
  let h = new Float32Array(i);
  let d = new Float32Array(i);
  let u = new Float32Array(i);
  const f = new Uint8Array(i);
  const m = new Float32Array(i);
  let p = 0;
  for (let S = 0; S < i; S++) {
    const I = Math.min(e, S * pn);
    while (p < t.length - 2 && t[p + 1].t <= I) {
      p++;
    }
    const T = t[p];
    const P = t[Math.min(p + 1, t.length - 1)];
    const j = P.t > T.t ? re((I - T.t) / (P.t - T.t), 0, 1) : 0;
    r[S] = Dt(T.eye[0], P.eye[0], j);
    c[S] = Dt(T.eye[1], P.eye[1], j);
    l[S] = Dt(T.eye[2], P.eye[2], j);
    h[S] = Dt(T.yaw, P.yaw, j);
    d[S] = Dt(T.pitch, P.pitch, j);
    u[S] = T.dist * Math.pow(P.dist / T.dist, j);
    f[S] = T.subject && P.subject ? 1 : 0;
    m[S] = f[S] ? Math.min(T.clear ?? 0, P.clear ?? 0) : 0;
  }
  const w = Math.round(0.4 / pn);
  const g = $s(r, w);
  const y = $s(c, w);
  const M = $s(l, w);
  h = $s(h, w);
  d = $s(d, w);
  u = $s(u, w);
  const b = new Float32Array(i);
  const A = [];
  for (let S = 0; S < i; S++) {
    const I = [g[S], y[S], M[S]];
    const T = _o({
      eye: I,
      yaw: h[S],
      pitch: d[S],
      dist: u[S],
    });
    A.push(T);
    let P = G1(o, I[0], I[2], a) - I[1];
    if (f[S]) {
      P = Math.max(P, _1(o, I, T, m[S]));
    }
    b[S] = Math.max(0, P);
  }
  const v = Math.round(0.5 / pn);
  const k = $s(U1(b, v * 2 + 1), v, 2);
  const z = new Float32Array(i * 3);
  for (let S = 0; S < i; S++) {
    const I = [g[S], y[S] + k[S], M[S]];
    z.set(I, S * 3);
    if (k[S] > 0.001) {
      const T = zn(I, A[S]);
      d[S] = T.pitch;
      u[S] = T.dist;
    }
  }
  return {
    length: (i - 1) * pn,
    step: pn,
    count: i,
    eye: z,
    yaw: h,
    pitch: d,
    dist: u,
    captions: s,
    shots: n,
  };
}
function W1(o, t, e, s, n) {
  return (
    t +
    n *
      0.5 *
      (e - o + n * (o * 2 - t * 5 + e * 4 - s + n * ((t - e) * 3 + s - o)))
  );
}
function Af(o, t) {
  const e = re(t / o.step, 0, o.count - 1);
  const s = Math.min(o.count - 2, Math.floor(e));
  const n = e - s;
  const a = (r) => re(r, 0, o.count - 1);
  const i = (r, c = 1, l = 0) =>
    W1(
      r[a(s - 1) * c + l],
      r[a(s) * c + l],
      r[a(s + 1) * c + l],
      r[a(s + 2) * c + l],
      n,
    );
  return {
    eye: [i(o.eye, 3, 0), i(o.eye, 3, 1), i(o.eye, 3, 2)],
    yaw: i(o.yaw),
    pitch: i(o.pitch),
    dist: Math.max(1, i(o.dist)),
  };
}
function Sf(o, t) {
  for (const e of o.captions) {
    if (t >= e.from && t < e.to) {
      return e;
    }
  }
  return null;
}
function zf(o, t, e, s, n = 0) {
  const a = re(o.pitch, e, s);
  const [i, r, c] = o.eye;
  const l = Math.cos(a);
  const h = -Math.sin(o.yaw) * l;
  const d = -Math.cos(o.yaw) * l;
  let u = 0;
  let f = Infinity;
  for (const [p, w] of [
    [i, h],
    [c, d],
  ]) {
    if (Math.abs(w) < 1e-9) {
      continue;
    }
    const g = (n - p) / w;
    const y = (t - n - p) / w;
    u = Math.max(u, Math.min(g, y));
    f = Math.min(f, Math.max(g, y));
  }
  const m = Math.max(1, f >= u ? re(o.dist, u, f) : o.dist);
  return {
    x: i + h * m,
    y: r - Math.sin(a) * m,
    z: c + d * m,
    distance: m,
    yaw: o.yaw,
    pitch: a,
  };
}
const qo = {
  from: 6.2,
  to: 17.3,
};
function Tf(o, t, e) {
  if (o < qo.from || o >= qo.to) {
    return o;
  }
  const s = Math.min(1, (qo.to - o) / 0.5);
  return Math.min(qo.to, o + (e / 60) * t * Math.max(s, 0.02));
}
const V1 = 48;
const Gn = (o, t, e = `${t}s`) =>
  `${o.toLocaleString("en")} ${o === 1 ? t : e}`;
function If(o) {
  const t = o.size;
  const e = (n) => Math.min(t, Math.max(0, n));
  const s = {
    face: 0,
    i: 0,
    j: 0,
  };
  return {
    size: t,
    height: (n, a) => o.height(e(n), e(a)),
    lake: (n, a) => {
      const i = o.shore(e(n), e(a));
      return !!i && i.lake && i.from < 0;
    },
    river: (n, a) => o.riverEdge(e(n), e(a)) * Vt,
    canopy: (n, a) => (o.land.kept(o.cellAt(e(n), e(a), s)) > 0.3 ? V1 : 0),
  };
}
function Pf(o) {
  var a;
  const t = o.board;
  const e = o.projectParts();
  const s = {
    groups: [],
    roads: [],
    groves: ((t == null ? undefined : t.groves) ?? []).map((i) => ({
      x: i.x,
      z: i.z,
      r: Math.max(
        ...i.lobes.map(([r, c, l]) => Math.hypot(r - i.x, c - i.z) + l),
      ),
    })),
  };
  if (!e) {
    return s;
  }
  const n = ((a = e.towns.last) == null ? undefined : a.lots) ?? [];
  for (const i of e.groups.values()) {
    const r = i.steads
      .map((d) => e.steads.steads.get(d))
      .filter((d) => !!d && !d.going);
    const c = r.filter((d) => d.fieldsOnly);
    const l = c.reduce((d, u) => {
      var f;
      return d + (((f = u.plots) == null ? undefined : f.length) ?? 1);
    }, 0);
    const h = {
      kind: i.kind,
      x: i.x,
      z: i.z,
      name: e.nameOf(i),
      homes: r.length - c.length,
      fields: l,
      reach: i.kind === "hamlet" ? 220 : 110,
    };
    if (i.kind === "village" || i.kind === "town") {
      h.reach =
        i.reach ??
        (i.kind === "town" ? o.settings.townReach : o.settings.villageReach);
      h.homes = 0;
      for (const d of n) {
        if (
          (d.use === "home" || d.use === "terrace") &&
          !(Math.hypot(d.at[0] - i.x, d.at[1] - i.z) > h.reach * 1.25)
        ) {
          h.homes += d.use === "terrace" ? 1 + d.extras.length : 1;
        }
      }
    } else if (i.kind === "fields") {
      if (!c.length) {
        continue;
      }
      h.x = c.reduce((d, u) => d + u.x, 0) / c.length;
      h.z = c.reduce((d, u) => d + u.z, 0) / c.length;
      h.reach = Math.max(
        ...c.map(
          (d) => Math.hypot(d.x - h.x, d.z - h.z) + (d.metres ?? $e) / 2,
        ),
      );
    }
    s.groups.push(h);
  }
  for (const i of e.roads.roads.values()) {
    if (!i.going) {
      s.roads.push({
        kind: i.kind,
        points: i.points,
        bridge: i.bridge,
      });
    }
  }
  return s;
}
function Ff(o, t) {
  var r;
  const e = o.counts();
  const n = [
    e.places.town && Gn(e.places.town, "town"),
    e.places.village && Gn(e.places.village, "village"),
    e.places.hamlet && Gn(e.places.hamlet, "hamlet"),
    e.places.homestead && Gn(e.places.homestead, "homestead"),
    e.fields && Gn(e.fields, "field"),
  ]
    .filter((c) => c)
    .slice(0, 3)
    .join(", ");
  const a = e.km >= 0.1 ? `${e.km.toFixed(1)} km of road` : "";
  const i =
    [n, a].filter(Boolean).join(" · ") ||
    `${Yn(((r = o.board) == null ? undefined : r.size) ?? 0)} of open land`;
  return {
    title: t,
    note: i,
  };
}
export {
  ff as $,
  vr as A,
  ea as B,
  Va as C,
  hf as D,
  df as E,
  oe as F,
  yf as G,
  ih as H,
  sf as I,
  lf as J,
  dt as K,
  M1 as L,
  Aa as M,
  Uh as N,
  ae as O,
  gf as P,
  ii as Q,
  od as R,
  $e as S,
  O1 as T,
  ne as U,
  rr as V,
  Fs as W,
  cr as X,
  cf as Y,
  uf as Z,
  nf as _,
  If as a,
  wf as a0,
  Ai as a1,
  c1 as a2,
  a1 as a3,
  o1 as a4,
  Vt as a5,
  rt as a6,
  rf as a7,
  af as a8,
  Mh as a9,
  of as aa,
  lc as ab,
  Sd as ac,
  K as ad,
  ao as ae,
  Ca as af,
  Cu as ag,
  Ua as ah,
  Qn as ai,
  pc as aj,
  Pf as b,
  bf as c,
  vf as d,
  fo as e,
  Mf as f,
  Sf as g,
  Tf as h,
  zf as i,
  Af as j,
  kf as k,
  Oc as l,
  Yn as m,
  ls as n,
  jr as o,
  Bo as p,
  sa as q,
  xf as r,
  oh as s,
  Ff as t,
  f1 as u,
  zn as v,
  pf as w,
  mf as x,
  zc as y,
  Hd as z,
};
