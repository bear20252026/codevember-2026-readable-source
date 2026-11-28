/*
 * Codevember 2026 · Kitten in the grass · semantic naming layer
 * Original production module: kitten-CDE4a3S-.js
 * Original SHA-256: b30913a96d4b06dafa082f11e276f13323ab3e2d40788016195bc21d46444d98
 * This is NOT a reconstruction. It is the published build, deobfuscated,
 * formatted and given 17 top-level aliases.
 * Local compiler names remain. No business logic, numeric data, strings,
 * asset URLs, statement order or rendering code was changed.
 * Byte-for-byte original: originals/kitten-CDE4a3S-.js.
 */
var qe = Object.defineProperty;
var _e = (i, t, s) =>
  t in i
    ? qe(i, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: s,
      })
    : (i[t] = s);
var defineField = (i, t, s) => _e(i, typeof t != "symbol" ? t + "" : t, s);
import {
  u as Mt,
  a6 as Y,
  ak as Pt,
  v as P,
  bq as Kt,
  y as O,
  as as vt,
  g as Z,
  p as yt,
  x as ct,
  A as K,
  m as T,
  C as Fe,
  aR as As,
  aJ as Es,
  be as wt,
  Q as zt,
  ae as Ms,
  X as ot,
  d as Ft,
  c as se,
  al as Ts,
  W as At,
  d1 as De,
  a_ as $t,
  i as B,
  a7 as bt,
  aP as ks,
  o as Ht,
  a5 as Xs,
  d2 as Ue,
  a4 as Fs,
  a3 as ft,
  e as ie,
  B as Ks,
  Y as ee,
  Z as Zs,
  z as ts,
  b0 as It,
  ad as Tt,
  am as Le,
  bW as ce,
  ab as Ws,
  aF as Ge,
  cv as He,
  br as re,
  bs as Be,
  co as Ve,
  aw as Ye,
  aC as le,
  aU as V,
  l as ps,
  D as je,
  a$ as Re,
  b2 as Xe,
  c6 as Ke,
  c5 as Ze,
  q as he,
  d3 as $e,
  F as Ls,
  aq as Rt,
  bF as Qe,
  aM as Ee,
  ar as Je,
  bE as Is,
  aZ as tn,
  aB as sn,
  L as en,
  r as Ps,
  aV as nn,
  j as ue,
  aW as on,
  b_ as an,
} from "./codevember-DZnWM2p0.js";
import { i as cn } from "./device-BjAlnH9D.js";
import { L as rn } from "./lens-BuN8v8Zo.js";
const scaledColor = (i, t = 1) => new Fe(i).multiplyScalar(t);
const color = (i, t = 1) => Mt(scaledColor(i, t));
const ENVIRONMENT = {
  sun: Mt(new Y(-0.42, 0.62, -0.66).normalize()),
  sunColour: color("#ffe9c2", 3.1),
  sky: color("#cfe2e6", 0.9),
  bounce: color("#8fb04a", 0.5),
  time: Mt(0),
  walked: Mt(0),
  pixel: Mt(0.00025),
};
const $s = (i) => Pt(i.x, i.z.add(ENVIRONMENT.walked));
const cs = (i) => {
  const t = $s(
    P(
      i.x.sub(ENVIRONMENT.sun.x.div(ENVIRONMENT.sun.y).mul(i.y)),
      0,
      i.z.sub(ENVIRONMENT.sun.z.div(ENVIRONMENT.sun.y).mul(i.y)),
    ),
  );
  const s = ENVIRONMENT.time;
  const e = Kt(P(t.x.mul(1.5), t.y.mul(0.32), s.mul(0.07)));
  const n = Kt(P(t.x.mul(5.3).add(11), t.y.mul(1.4), s.mul(0.22)));
  return O(-0.2, 0.25, e.add(n.mul(0.4)).add(0.12))
    .mul(0.84)
    .add(0.16);
};
const ln = P(1.18, 1, 0.46);
const fs = (i, t, s, e, n, o = 1) => {
  const a = ENVIRONMENT.sun;
  const c = vt(Z(t, a).mul(0.6).add(0.4), 0, 1);
  const h = vt(Z(s, a.negate()).mul(0.5).add(0.5), 0, 1);
  const r = h.mul(h).mul(1.25).add(0.2).mul(e);
  const u = yt(ct(Z(t, K(a.add(s))), 0), 26).mul(0.22);
  return i
    .mul(T(ENVIRONMENT.bounce, ENVIRONMENT.sky, t.y.mul(0.5).add(0.5)).mul(o))
    .add(
      i.mul(c).add(i.mul(ln).mul(r)).add(u).mul(ENVIRONMENT.sunColour).mul(n),
    );
};
const linearColor = (i, t = 1) => {
  const s = scaledColor(i, t);
  return P(s.r, s.g, s.b);
};
const Os = [
  [0, -0.35, 0],
  [1, -1.35, 0],
  [1.95, -1.55, 1],
  [2.35, -0.95, 1],
  [2, -0.1, 0],
  [1.25, 0.15, 0],
  [1.7, 0.65, 0],
  [1.55, 1.3, 0],
  [0.9, 1.55, 0],
  [0.2, 1, 0],
  [0, 0.4, 0],
];
class hn {
  constructor() {
    defineField(this, "group", new As());
    defineField(this, "at", new Y(-0.5, 0.42, 0.1));
    defineField(this, "speed", new Y());
    defineField(this, "wings", []);
    defineField(this, "owned", []);
    defineField(this, "clock", 0);
    defineField(this, "fleeing", 0);
    defineField(this, "away", new Y());
    const t = [];
    const s = [];
    for (let l = 0; l + 1 < Os.length; l++) {
      const [d, b, m] = Os[l];
      const [x, g, v] = Os[l + 1];
      t.push(0, 0, 0, d * 0.008, 0, b * 0.008, x * 0.008, 0, g * 0.008);
      s.push(0, m, v);
    }
    const e = new Es();
    e.setAttribute("position", new wt(new Float32Array(t), 3));
    e.setAttribute("tip", new wt(new Float32Array(s), 1));
    e.computeVertexNormals();
    const n = new zt({
      side: Ms,
    });
    const o = ot("tip", "float");
    const a = P(1, 0.97, 0.86)
      .mul(o.oneMinus())
      .add(P(1, 0.42, 0.06).mul(o));
    const c = K(Ft.sub(se));
    const h = Z(c, ENVIRONMENT.sun.negate()).mul(0.5).add(0.5);
    n.colorNode = a.mul(
      ENVIRONMENT.sky
        .mul(0.55)
        .add(
          ENVIRONMENT.sunColour.mul(
            h.mul(0.16).add(Z(Ts, ENVIRONMENT.sun).abs().mul(0.12)),
          ),
        ),
    );
    for (const l of [1, -1]) {
      const d = new As();
      const b = new At(e, n);
      b.scale.x = l;
      d.add(b);
      this.wings.push(d);
      this.group.add(d);
    }
    const r = new De(0.0011, 0.014, 3, 6);
    r.rotateX(Math.PI / 2);
    const u = new zt();
    u.colorNode = P(0.05, 0.04, 0.035).mul(ENVIRONMENT.sky);
    this.group.add(new At(r, u));
    this.owned.push(e, n, r, u);
    this.group.position.copy(this.at);
  }
  flee() {
    this.fleeing = 1.3;
    this.away.set(this.at.x > 0 ? -0.16 : 0.16, 0.1, 0.02);
  }
  update(t, s) {
    this.clock += t;
    this.fleeing = Math.max(0, this.fleeing - t);
    const e = this.clock;
    us.copy(s).add(
      ss.set(
        Math.sin(e * 3.1) * 0.022 + Math.sin(e * 7.3) * 0.012,
        Math.sin(e * 4.3) * 0.016 + Math.sin(e * 9.1) * 0.008,
        Math.sin(e * 2.3) * 0.02,
      ),
    );
    if (this.fleeing > 0) {
      us.addScaledVector(this.away, Math.min(1, this.fleeing * 2));
    }
    us.y = Math.max(0.05, us.y);
    ss.copy(us).sub(this.at);
    if (this.fleeing <= 0) {
      ss.clampLength(0, 0.14);
    }
    ss.multiplyScalar(this.fleeing > 0 ? 120 : 46);
    ss.addScaledVector(this.speed, -11);
    this.speed.addScaledVector(ss, t);
    this.at.addScaledVector(this.speed, t);
    const n = Math.sin(e * 62);
    const o = 0.25 + (0.5 + n * 0.5) * 0.95;
    this.wings[0].rotation.z = o;
    this.wings[1].rotation.z = -o;
    this.group.position.copy(this.at);
    this.group.position.y += n * 0.003;
    const a = Math.atan2(-this.speed.x, -this.speed.z - 0.05);
    this.group.rotation.set(0.35, a * 0.7, -this.speed.x * 2.5, "YXZ");
  }
  dispose() {
    for (const t of this.owned) {
      t.dispose();
    }
  }
}
const ss = new Y();
const us = new Y();
const SHED_BOUNDS = {
  z: -46,
  wide: 40,
  tall: 14,
  foot: -1.5,
};
const un = 0.075;
const de = 13;
const me = (i, t) => {
  const s = O(-2.2, -9.5, t);
  const e = ft(i.mul(0.83).add(1.2))
    .mul(0.5)
    .add(ft(i.mul(2.1).add(t.mul(0.35)).add(4.1)).mul(0.32))
    .add(ft(i.mul(4.9).sub(1.7)).mul(0.14));
  return s.mul(s).mul(e.mul(0.12).add(0.17));
};
const pe = (i, t) =>
  ft(i.x.mul(3.1).add(i.y.mul(1.7)))
    .mul(ft(i.y.mul(2.3).sub(i.x.mul(0.9)).add(1.3)))
    .mul(0.6)
    .add(ft(i.x.mul(6.3).sub(i.y.mul(4.1)).add(2)).mul(0.4))
    .mul(
      O(-0.5, -3.5, t)
        .mul(0.04)
        .add(O(0.3, 0.9, t).mul(0.012)),
    );
class dn {
  constructor(t) {
    defineField(this, "group", new As());
    defineField(this, "press", Mt(new $t(0, -0.05, 0.05, 0.11)));
    defineField(this, "bodies", [
      Mt(new $t(0, 0.15, 0.07, 0.04)),
      Mt(new $t(0, 0.1, 0, 0.045)),
      Mt(new $t(0, 0.1, -0.09, 0.045)),
    ]);
    defineField(this, "owned", []);
    const { lens: s, lite: e = false } = t;
    const n = e ? 0.45 : 1;
    const o = e ? 1.4 : 1;
    const a = [
      {
        blades: Math.round(n * 140000),
        across: 0.62,
        near: 1.42,
        far: -1.3,
        width: o * 0.0027,
        tall: [0.03, 0.085],
        yields: true,
      },
      {
        blades: Math.round(n * 52000),
        across: 1.15,
        near: -1,
        far: -4.2,
        width: o * 0.0042,
        tall: [0.04, 0.095],
      },
      {
        blades: Math.round(n * 46000),
        across: 2.6,
        near: -3.8,
        far: -de + 1.2,
        width: o * 0.0085,
        tall: [0.045, 0.11],
      },
    ];
    this.group.add(this.ground(), this.backdrop());
    for (const c of a) {
      this.group.add(this.lawn(c, s));
    }
    this.group.add(this.stalks(e ? 500 : 1200, s));
    this.group.add(this.tufts(e ? 900 : 2200, s));
  }
  trees(t, s) {
    const e = Kt(P(t.x.mul(0.42), t.y.mul(0.19), 13));
    return T(
      1,
      O(-0.22, 0.12, e.add(0.06)).mul(0.78).add(0.22),
      O(-1.2, -3.6, s),
    );
  }
  shade(t) {
    let s = B(1);
    for (const e of this.bodies) {
      const n = e.xyz.sub(t);
      const o = ct(Z(n, ENVIRONMENT.sun), 0);
      const a = n.sub(ENVIRONMENT.sun.mul(o)).length();
      s = s.mul(O(e.w.mul(0.5), e.w.mul(1.7), a).mul(0.85).add(0.15));
    }
    return s;
  }
  blade(t, s) {
    const e = t.near - t.far;
    const n = bt(s.y.add(ENVIRONMENT.walked.div(e)));
    const o = t.clear ?? 0;
    const a = s.x.mul(2).sub(1);
    const c = ks(a).mul(
      Ht(a)
        .mul(t.across - o)
        .add(o),
    );
    const h = B(t.near).sub(n.mul(e));
    const r = $s(P(c, 0, h));
    const u = P(c, me(c, h).add(pe(r, h)), h);
    const l = 0.22 / e;
    const d = O(0, l, n).mul(O(1, 1 - l, n));
    const b = Kt(P(r.x.mul(2.3), r.y.mul(2.3), 5))
      .mul(0.5)
      .add(0.5);
    const m = O(0.15, 0.7, Kt(P(r.x.mul(6.1).add(40), r.y.mul(6.1), 9)));
    const x = r.div(un);
    const g = Xs(x).add(0.5);
    const v = (Q) => He(P(g.x, g.y, Q));
    const E = bt(x).sub(Pt(v(1.5), v(2.5)).mul(0.6).add(0.2));
    const I = E.length();
    const C = O(0.5, 0.95, v(3.5)).mul(O(0.04, 0.17, Ht(c)).mul(0.8).add(0.2));
    const z = E.div(ct(I, 0.05));
    const R = P(z.x, 0, z.y)
      .mul(vt(I.mul(1.6), 0, 1))
      .mul(C.mul(0.7).add(0.25));
    const w = Ue(P(r.x.mul(1.3), r.y.mul(1.3), 31));
    const k = P(w.x, 0, w.y).mul(0.6);
    const f = bt(s.w.mul(7.13)).mul(6.2832);
    const A = P(Fs(f), 0, ft(f));
    const S = P(ft(f).negate(), 0, Fs(f));
    const M = ENVIRONMENT.time;
    const U = P(1, 0, 0.35).mul(
      ft(M.mul(1.9).add(r.x.mul(3.1)).add(r.y.mul(2.3)).add(s.z.mul(40)))
        .mul(0.05)
        .add(ft(M.mul(0.55).add(r.x.mul(0.8)).sub(r.y.mul(0.5))).mul(0.11))
        .add(0.06),
    );
    const L = u.xz.sub(this.press.xy);
    const F = L.div(this.press.zw);
    const W = ie(Z(F, F).negate());
    const H = L.div(ct(L.length(), 0.01)).mul(W).mul(0.9);
    const $ = P(H.x, 0, H.y);
    const rt = L.y.sub(0.1);
    const tt = ie(L.x.div(0.075).mul(L.x.div(0.075)).negate())
      .mul(O(-0.05, 0.1, rt))
      .mul(B(1).sub(O(0.4, 0.75, rt)));
    const st = Ft.z.sub(u.z);
    return {
      root: u,
      g: r,
      ends: d,
      rich: b,
      dry: m,
      big: C,
      off: I,
      splay: R,
      flow: k,
      across: A,
      forward: S,
      wind: U,
      push: $,
      near: W,
      low: tt,
      view: st,
    };
  }
  shape(t, s, e, n, o, a, c, h) {
    const r = P(0, 1, 0).add(c);
    const u = B(1).div(Ks(Z(r, r).add(Z(h, h).mul(0.6))));
    const l = t
      .add(s.mul(e).mul(o))
      .add(r.mul(n).add(h.mul(n).mul(n)).mul(a).mul(u));
    const d = K(Ft.sub(l));
    const b = K(r.add(h.mul(n.mul(2))));
    const m = K(ee(s, b));
    const x = K(m.mul(ks(Z(m, d))).add(s.mul(e).mul(0.45)));
    return {
      at: l,
      v: d,
      n: x,
    };
  }
  green(t, s, e, n) {
    const o = linearColor("#0b2412");
    const a = T(
      T(linearColor("#27501c"), linearColor("#4a7826"), s),
      linearColor("#6a8030"),
      e.mul(0.5),
    );
    const c = T(linearColor("#86a942"), linearColor("#b0ad5c"), e.mul(0.7));
    return T(o, T(a, c, O(0.25, 1, t)), O(0, 0.4, t)).mul(
      n.mul(0.36).add(0.82),
    );
  }
  corners(t) {
    const s = [];
    const e = [];
    t.forEach((o, a) => {
      if (a < t.length - 1) {
        s.push(-1, o, 0, 1, o, 0);
      } else {
        s.push(0, o, 0);
      }
      if (a === 0) {
        return;
      }
      const c = (a - 1) * 2;
      if (a < t.length - 1) {
        e.push(c, c + 1, c + 2, c + 1, c + 3, c + 2);
      } else {
        e.push(c, c + 1, c + 2);
      }
    });
    const n = new Zs();
    n.setAttribute("position", new wt(new Float32Array(s), 3));
    n.setIndex(e);
    return n;
  }
  sunk(t, s) {
    return O(t.cap.mul(0.6), t.cap.mul(1.05), t.blurAt(ct(s, 0.05))).mul(
      ts(s, t.focus),
    );
  }
  lawn(t, s) {
    const e = this.corners([0, 0.28, 0.54, 0.78, 1]);
    e.setAttribute("seed", this.seeds(t.blades, 7 + t.blades));
    e.instanceCount = t.blades;
    const n = It.x;
    const o = It.y;
    const a = ot("seed", "vec4");
    const c = this.blade(t, a);
    const h = ts(0.995, a.w);
    const r = ts(0.95, bt(a.w.mul(91.7))).mul(B(1).sub(h));
    const u = yt(bt(a.w.mul(57.3)), 1.5);
    const l = t.yields ? this.sunk(s, c.view) : B(0);
    const d = c.big
      .mul(ct(B(1).sub(c.off.mul(c.off).mul(0.6)), 0.3))
      .mul(T(0.75, 0.3, O(0.8, 3.5, c.view.sub(1.5).abs())))
      .add(1);
    const b = T(t.tall[0], t.tall[1], yt(a.z, 1.6))
      .mul(c.rich.mul(0.6).add(0.7))
      .mul(d)
      .mul(T(1, 2.3, h))
      .mul(T(1, 1.5, r))
      .mul(c.ends)
      .mul(B(1).sub(l))
      .mul(B(1).sub(c.near.mul(0.55)))
      .mul(B(1).sub(c.low.mul(T(0.4, 0.8, h))));
    const m = B(t.width)
      .mul(T(0.5, 1.3, u))
      .add(c.view.mul(0.0007))
      .mul(T(1, 0.4, h))
      .mul(T(1, 0.42, r))
      .mul(B(1).sub(yt(o, 2.2)));
    const x = yt(bt(a.z.mul(13.7)), 2)
      .mul(0.95)
      .add(0.1);
    const g = c.splay
      .mul(0.8)
      .add(c.flow.mul(0.5))
      .add(c.forward.mul(x.mul(0.25)))
      .add(c.push.mul(0.5))
      .mul(T(1, 0.4, h))
      .add(c.forward.mul(r).mul(1.9));
    const v = c.forward
      .mul(x)
      .add(c.splay.mul(0.5))
      .add(c.flow.mul(0.4))
      .add(c.wind)
      .add(c.push)
      .mul(T(1, 0.45, h));
    const {
      at: E,
      v: I,
      n: C,
    } = this.shape(c.root, c.across, n, o, m, b, g, v);
    const z = new zt({
      side: Ms,
    });
    z.positionNode = E;
    const R = cs(E).mul(this.shade(E)).mul(this.trees(c.g, c.root.z));
    const w = T(
      this.green(o, c.rich, c.dry, bt(a.w.mul(31.7))),
      T(linearColor("#b9a565"), linearColor("#e0d39b"), o),
      r,
    );
    const k = O(0, 0.6, o);
    z.colorNode = Tt(
      fs(
        w,
        C,
        I,
        o
          .mul(0.6)
          .add(0.4)
          .mul(T(1, 0.5, r)),
        R,
        T(0.45, 1, k),
      ).mul(T(0.3, 1, k)),
    );
    const f = new At(e, z);
    f.frustumCulled = false;
    this.owned.push(e, z);
    return f;
  }
  stalks(t, s) {
    const e = {
      across: 0.8,
      near: 1.3,
      far: -5.2,
      clear: 0.12,
    };
    const n = this.corners([
      0, 0.14, 0.28, 0.42, 0.56, 0.7, 0.8, 0.86, 0.92, 0.97, 1,
    ]);
    n.setAttribute("seed", this.seeds(t, 4711));
    n.instanceCount = t;
    const o = It.x;
    const a = It.y;
    const c = ot("seed", "vec4");
    const h = this.blade(e, c);
    const r = ts(0.68, bt(c.w.mul(17.3)));
    const u = this.sunk(s, h.view);
    const l = T(T(0.12, 0.2, c.z), T(0.16, 0.27, c.z), r)
      .mul(h.rich.mul(0.4).add(0.8))
      .mul(h.ends)
      .mul(B(1).sub(u))
      .mul(B(1).sub(h.near.mul(0.5)));
    const d = O(0.76, 0.86, a).mul(B(1).sub(O(0.9, 1, a)));
    const b = Ft.sub(h.root).length();
    const m = T(
      B(0.0036)
        .add(h.view.mul(0.0006))
        .mul(B(1).sub(yt(a, 2.2))),
      ct(B(0.00055).add(d.mul(0.0034)), ENVIRONMENT.pixel.mul(b).mul(0.5)).mul(
        B(1).sub(O(0.97, 1, a)),
      ),
      r,
    );
    const x = bt(c.z.mul(13.7));
    const g = P(Ht(h.forward.x).mul(ks(h.root.x)), 0, h.forward.z);
    const v = h.flow
      .mul(0.35)
      .add(g.mul(T(0.2, 0.28, r).mul(x)))
      .add(h.push.mul(0.4));
    const E = g
      .mul(T(x.mul(0.8).add(0.45), x.mul(0.25), r))
      .add(
        g
          .mul(r)
          .mul(O(0.6, 1, a))
          .mul(0.5),
      )
      .add(h.wind.mul(1.5))
      .add(h.push);
    const {
      at: I,
      v: C,
      n: z,
    } = this.shape(h.root, h.across, o, a, m, l, v, E);
    const R = new zt({
      side: Ms,
    });
    R.positionNode = I;
    const w = cs(I).mul(this.shade(I)).mul(this.trees(h.g, h.root.z));
    const k = T(
      this.green(a, h.rich, h.dry, bt(c.w.mul(31.7))),
      T(
        T(linearColor("#4f6f2a"), linearColor("#8f9a52"), a),
        linearColor("#c2ae72"),
        d,
      ),
      r,
    );
    R.colorNode = Tt(
      fs(
        k,
        z,
        C,
        ct(
          a
            .mul(0.6)
            .add(0.4)
            .mul(T(1, 0.5, r)),
          d.mul(0.6),
        ),
        w,
        T(0.5, 1, O(0, 0.4, a)),
      ).mul(T(0.3, 1, O(0, 0.35, a))),
    );
    const f = new At(n, R);
    f.frustumCulled = false;
    this.owned.push(n, R);
    return f;
  }
  tufts(t, s) {
    const e = {
      across: 0.36,
      near: 1.44,
      far: 0,
    };
    const n = [0, 0.3, 0.6, 0.85, 1];
    const o = [];
    const a = [];
    n.forEach((L, F) => {
      o.push(-1, L, 0, 1, L, 0);
      if (F === 0) {
        return;
      }
      const W = (F - 1) * 2;
      a.push(W, W + 1, W + 2, W + 1, W + 3, W + 2);
    });
    const c = new Zs();
    c.setAttribute("position", new wt(new Float32Array(o), 3));
    c.setIndex(a);
    c.setAttribute("seed", this.seeds(t, 99));
    c.instanceCount = t;
    const h = It.x;
    const r = It.y;
    const u = ot("seed", "vec4");
    const l = this.blade(e, u);
    const d = ct(l.view, 0.05);
    const b = s.blurAt(d);
    const m = b.mul(d).mul(s.tanHalf).mul(2);
    const x = O(s.cap.mul(0.6), s.cap.mul(1.05), b)
      .mul(ts(d, s.focus))
      .mul(l.ends);
    const g = ts(0.875, bt(u.w.mul(23.1)));
    const v = B(0.007);
    const E = T(0.05, 0.135, yt(u.z, 2.4))
      .mul(l.rich.mul(0.4).add(0.8))
      .mul(Ht(l.root.x).mul(2.6).add(0.5))
      .mul(T(1, 1.7, g))
      .add(m.mul(0.6));
    const I = v
      .mul(T(1, 0.6, g))
      .add(m)
      .mul(B(1).sub(r.mul(0.35)));
    const C = l.forward
      .mul(
        yt(bt(u.z.mul(13.7)), 2)
          .mul(0.95)
          .add(0.1),
      )
      .add(l.forward.mul(g).mul(0.9))
      .add(l.wind);
    const z = l.root
      .add(P(1, 0, 0).mul(h).mul(I))
      .add(C.mul(E).mul(r).mul(r))
      .add(P(0, 1, 0).mul(E).mul(r));
    const R = new zt({
      side: Ms,
      transparent: true,
      depthWrite: false,
    });
    R.positionNode = z;
    const w = K(Ft.sub(z));
    const k = O(
      0.3,
      0.7,
      Kt(P(l.g.x.mul(4.1), l.g.y.mul(4.1), 77))
        .mul(0.5)
        .add(0.5)
        .add(bt(u.w.mul(53.3)).sub(0.5).mul(0.7))
        .sub(g.mul(0.3)),
    );
    const f = fs(
      this.green(r.mul(0.55).add(0.15), l.rich, l.dry, bt(u.w.mul(31.7))),
      P(0, 0.5, 0.86),
      w,
      B(0.7),
      cs(z).mul(T(0.08, 1, k)),
      0.7,
    ).mul(T(0.45, 1, r));
    R.colorNode = Tt(f);
    const A = Tt(h);
    const S = Tt(r);
    const M = Tt(x.mul(vt(v.mul(1.9).div(v.add(m)), 0, 0.7)));
    R.opacityNode = M.mul(B(1).sub(A.mul(A))).mul(O(1, 0.55, S));
    const U = new At(c, R);
    U.frustumCulled = false;
    U.renderOrder = 5;
    this.owned.push(c, R);
    return U;
  }
  seeds(t, s) {
    let e = s >>> 0;
    const n = () => {
      e = (e * 1664525 + 1013904223) >>> 0;
      return e / 4294967296;
    };
    const o = new Float32Array(t * 4);
    for (let a = 0; a < o.length; a++) {
      o[a] = n();
    }
    return new Le(o, 4);
  }
  ground() {
    const t = de + 1.6;
    const s = new ce(9, t, 90, 180);
    s.rotateX(-Math.PI / 2);
    s.translate(0, 0, 1.6 - t / 2);
    const e = new zt();
    const n = It;
    const o = $s(n);
    const a = P(n.x, me(n.x, n.z).add(pe(o, n.z)), n.z);
    e.positionNode = a;
    const c = Kt(P(o.x.mul(2.3), o.y.mul(2.3), 5))
      .mul(0.5)
      .add(0.5);
    const h = T(linearColor("#0d2410"), linearColor("#27501a"), c);
    const r = T(linearColor("#4f8a26"), linearColor("#93b247"), c);
    const u = O(4, 11, Ft.z.sub(a.z));
    const l = T(cs(a).mul(this.shade(a)), cs(a).mul(0.9), u).mul(
      this.trees(o, a.z),
    );
    e.colorNode = Tt(fs(T(h, r, u), P(0, 1, 0), K(Ft.sub(a)), B(0.5), l, 0.8));
    const d = new At(s, e);
    d.frustumCulled = false;
    this.owned.push(s, e);
    return d;
  }
  backdrop() {
    const t = mn();
    const s = new ce(SHED_BOUNDS.wide, SHED_BOUNDS.tall);
    s.translate(0, SHED_BOUNDS.foot + SHED_BOUNDS.tall / 2, SHED_BOUNDS.z);
    const e = new zt();
    const n = Ws().add(
      Pt(
        ft(ENVIRONMENT.time.mul(0.31).add(Ws().y.mul(9))),
        ft(ENVIRONMENT.time.mul(0.23).add(Ws().x.mul(7))),
      ).mul(0.0012),
    );
    e.colorNode = Ge(t, n).rgb;
    const o = new At(s, e);
    o.frustumCulled = false;
    this.owned.push(s, e, t);
    return o;
  }
  dispose() {
    for (const t of this.owned) {
      t.dispose();
    }
  }
}
function Se(i, t, s) {
  const e = (m, x) => {
    let g = (m * 374761393 + x * 668265263 + s * 1442695041) | 0;
    g = Math.imul(g ^ (g >>> 13), 1274126177);
    return ((g ^ (g >>> 16)) >>> 0) / 4294967296;
  };
  const n = Math.floor(i);
  const o = Math.floor(t);
  const a = i - n;
  const c = t - o;
  const h = a * a * (3 - a * 2);
  const r = c * c * (3 - c * 2);
  const u = e(n, o);
  const l = e(n + 1, o);
  const d = e(n, o + 1);
  const b = e(n + 1, o + 1);
  return u + (l - u) * h + (d - u) * r + (u - l - d + b) * h * r;
}
function es(i, t, s, e = 4) {
  let n = 0;
  let o = 0.5;
  for (let a = 0; a < e; a++) {
    n += Se(i, t, s + a * 17) * o;
    i *= 2.03;
    t *= 2.03;
    o *= 0.5;
  }
  return n / (1 - 0.5 ** e);
}
const ut = (i, t, s) => {
  const e = Math.min(1, Math.max(0, (s - i) / (t - i)));
  return e * e * (3 - e * 2);
};
const qs = (i, t, s, e, n, o) =>
  Math.max(0, 1 - Math.hypot((i - s) / n, (t - e) / o));
function mn() {
  const t = Math.round((SHED_BOUNDS.tall * 1280) / SHED_BOUNDS.wide);
  const s = new Float32Array(t * 1280 * 3);
  const e = new Float32Array(t * 1280);
  const n = SHED_BOUNDS.wide / 1280;
  const o = (f, A = 1) => {
    const S = parseInt(f.slice(1), 16);
    return [(S >> 16) & 255, (S >> 8) & 255, S & 255].map(
      (M) => (M / 255) ** 2.2 * A,
    );
  };
  const a = o("#06180f");
  const c = o("#0f3a26");
  const h = o("#2a6a28");
  const r = o("#8fbb3a", 1.6);
  const u = o("#eef6f2", 7);
  const l = o("#121a12");
  const d = o("#2f6a24");
  const b = o("#a3c44c", 1.5);
  const m = (f, A, S) => {
    for (let M = 0; M < 3; M++) {
      f[M] += (A[M] - f[M]) * S;
    }
  };
  for (let f = 0; f < t; f++) {
    for (let A = 0; A < 1280; A++) {
      const S = (A - 640) * n;
      const M = SHED_BOUNDS.foot + f * n;
      const U = es(S * 0.3 + 3, M * 0.36, 1);
      const L = Math.min(1, ut(4.5, 9.5, S) + ut(-6.5, -10.5, S));
      const F = es(S * 2.2, M * 2.2 + 3, 8, 3);
      const W =
        ut(0.42, 0.66, es(S * 0.55 + 11, M * 0.7 + 7, 2)) *
        (1 - L * 0.7) *
        ut(0.4, 2.2, M);
      const H = [...a];
      m(H, c, ut(0.25, 0.6, U));
      m(H, h, ut(0.42, 0.78, U) * (1 - L * 0.55));
      const $ = W * ut(0.35, 0.7, F);
      m(H, r, $ * 0.85);
      const rt =
        Math.max(
          qs(S, M, -4.6, 5.6, 3.4, 3.2),
          qs(S, M, -7, 2.3, 1.3, 1.1) * 0.85,
          qs(S, M, 1.4, 7.9, 3.6, 2.2),
          ut(7.5, 12.5, M) * (1 - ut(1, 8, S) * 0.8),
        ) +
        (es(S * 0.4 + 9, M * 0.45, 3, 3) - 0.5) * 0.7;
      const tt = es(S * 1.7, M * 1.7, 4, 3);
      const st = Math.min(
        1,
        ut(0.32, 0.5, rt) * ut(0.36, 0.52, tt) +
          ut(0.12, 0.34, rt) * ut(0.64, 0.7, tt),
      );
      m(H, u, st);
      const Q = S + M * 0.06;
      const nt =
        ut(0.16, 0.05, Math.abs(((Q * 0.21 + 0.37) % 1) - 0.5)) *
        ut(0.35, 0.6, Se(Math.floor(Q * 0.21 + 0.37) * 3.1, 0, 5)) *
        ut(8, 3, M);
      m(H, l, nt * (1 - st) * 0.8);
      const et = 0.9 + es(S * 0.5 + 21, 0, 6, 3) * 1.5 + F * 0.5;
      const ht = ut(et + 0.3, et - 0.3, M);
      const p = ut(et - 1.1, et, M) * (0.3 + ut(0.4, 0.6, F) * 0.7);
      const G = [...d];
      m(G, b, p * (1 - L * 0.6));
      m(H, G, ht);
      s.set(H, (f * 1280 + A) * 3);
      e[f * 1280 + A] = Math.max($, ht * p * 0.5) * (1 - st);
    }
  }
  let x = 4242;
  const g = () => {
    x = (x * 1664525 + 1013904223) >>> 0;
    return x / 4294967296;
  };
  for (let f = 0, A = 0; f < 900 && A < 60000; A++) {
    const S = Math.floor(g() * 1280);
    const M = Math.floor(t * (0.12 + g() * 0.88));
    if (g() > 0.06 + e[M * 1280 + S] * 0.94) {
      continue;
    }
    f++;
    const U = 5 + g() ** 3 * 60;
    const L = (M * 1280 + S) * 3;
    s[L] += U * 0.8;
    s[L + 1] += U * 1;
    s[L + 2] += U * 0.5;
  }
  const v = 0.2 / n;
  const E = Math.floor(v);
  const I = [];
  for (let f = -E; f <= E; f++) {
    I.push(Math.sqrt(v * v - f * f));
  }
  const C = I.reduce((f, A) => f + A * 2 + 1, 0);
  const z = new Float64Array(t * 1281 * 3);
  for (let f = 0; f < t; f++) {
    for (let A = 0; A < 3; A++) {
      let S = 0;
      for (let M = 0; M < 1280; M++) {
        S += s[(f * 1280 + M) * 3 + A];
        z[(f * 1281 + M + 1) * 3 + A] = S;
      }
    }
  }
  const R = (f, A, S) => s[(f * 1280 + Math.min(1279, Math.max(0, A))) * 3 + S];
  const w = new Uint16Array(t * 1280 * 4);
  for (let f = 0; f < t; f++) {
    for (let A = 0; A < 1280; A++) {
      const S = (f * 1280 + A) * 4;
      for (let M = 0; M < 3; M++) {
        let U = 0;
        for (let L = 0; L < I.length; L++) {
          const F = Math.min(t - 1, Math.max(0, f + L - E));
          const W = Math.floor(I[L]);
          const H = I[L] - W;
          const $ = Math.max(0, A - W);
          const rt = Math.min(1279, A + W) + 1;
          U +=
            z[(F * 1281 + rt) * 3 + M] -
            z[(F * 1281 + $) * 3 + M] +
            ($ - (A - W)) * R(F, 0, M) +
            (A + W + 1 - rt) * R(F, 1279, M) +
            H * (R(F, A - W - 1, M) + R(F, A + W + 1, M));
        }
        w[S + M] = re.toHalfFloat(Math.min(60000, U / C));
      }
      w[S + 3] = re.toHalfFloat(1);
    }
  }
  const k = new Be(w, 1280, t, Ve, Ye);
  k.minFilter = le;
  k.magFilter = le;
  k.needsUpdate = true;
  return k;
}
const KITTEN_ORIGIN = [0, 0.1465, 0.058];
const offsetPoint = (i, t, s) => [
  KITTEN_ORIGIN[0] + i,
  KITTEN_ORIGIN[1] + t,
  KITTEN_ORIGIN[2] + s,
];
const TAIL_PROFILE = [
  [0, 0.118, -0.118],
  [0, 0.147, -0.13],
  [0, 0.178, -0.136],
  [0, 0.209, -0.137],
  [0, 0.239, -0.134],
  [0, 0.268, -0.128],
];
const dt = 8;
function Et(i) {
  const t = Math.min(1, Math.max(0, i)) * (TAIL_PROFILE.length - 1);
  const s = Math.min(TAIL_PROFILE.length - 2, Math.floor(t));
  const e = TAIL_PROFILE[s];
  const n = TAIL_PROFILE[s + 1];
  return [
    e[0] + (n[0] - e[0]) * (t - s),
    e[1] + (n[1] - e[1]) * (t - s),
    e[2] + (n[2] - e[2]) * (t - s),
  ];
}
const fe = (i) => 0.0068 - i ** 2.6 * 0.0047;
const SKELETON = {
  root: {
    parent: null,
    at: [0, 0.105, -0.085],
  },
  hips: {
    parent: "root",
    at: [0, 0.105, -0.085],
  },
  spine: {
    parent: "root",
    at: [0, 0.106, -0.045],
  },
  chest: {
    parent: "spine",
    at: [0, 0.105, -0.006],
  },
  neck: {
    parent: "chest",
    at: [0, 0.116, 0.016],
  },
  head: {
    parent: "neck",
    at: offsetPoint(0, -0.012, -0.02),
  },
  earL: {
    parent: "head",
    at: offsetPoint(0.0212, 0.0172, -0.005),
  },
  earR: {
    parent: "head",
    at: offsetPoint(-0.0212, 0.0172, -0.005),
  },
  tail1: {
    parent: "hips",
    at: Et(0 / dt),
  },
  tail2: {
    parent: "tail1",
    at: Et(1 / dt),
  },
  tail3: {
    parent: "tail2",
    at: Et(2 / dt),
  },
  tail4: {
    parent: "tail3",
    at: Et(3 / dt),
  },
  tail5: {
    parent: "tail4",
    at: Et(4 / dt),
  },
  tail6: {
    parent: "tail5",
    at: Et(5 / dt),
  },
  tail7: {
    parent: "tail6",
    at: Et(6 / dt),
  },
  tail8: {
    parent: "tail7",
    at: Et(7 / dt),
  },
  foreL: {
    parent: "chest",
    at: [0.0165, 0.092, 0.008],
  },
  foreL2: {
    parent: "foreL",
    at: [0.017, 0.06, -0.008],
  },
  foreLPaw: {
    parent: "foreL2",
    at: [0.0165, 0.016, 0.004],
  },
  foreR: {
    parent: "chest",
    at: [-0.0165, 0.092, 0.008],
  },
  foreR2: {
    parent: "foreR",
    at: [-0.017, 0.06, -0.008],
  },
  foreRPaw: {
    parent: "foreR2",
    at: [-0.0165, 0.016, 0.004],
  },
  hindL: {
    parent: "hips",
    at: [0.0205, 0.096, -0.098],
  },
  hindL2: {
    parent: "hindL",
    at: [0.0215, 0.05, -0.127],
  },
  hindLPaw: {
    parent: "hindL2",
    at: [0.0205, 0.014, -0.11],
  },
  hindR: {
    parent: "hips",
    at: [-0.0205, 0.096, -0.098],
  },
  hindR2: {
    parent: "hindR",
    at: [-0.0215, 0.05, -0.127],
  },
  hindRPaw: {
    parent: "hindR2",
    at: [-0.0205, 0.014, -0.11],
  },
};
const Ss = Object.keys(SKELETON);
const BONE_INDEX = Object.fromEntries(Ss.map((i, t) => [i, t]));
const ne = Object.fromEntries(
  Ss.map((i) => {
    const { parent: t, at: s } = SKELETON[i];
    return [
      i,
      {
        parent: t === null ? -1 : BONE_INDEX[t],
        at: s,
      },
    ];
  }),
);
const pn = Array.from(
  {
    length: dt,
  },
  (i, t) => BONE_INDEX.tail1 + t,
);
const hs = {
  radius: 0.0068,
  at: [
    offsetPoint(0.0118, -0.0042, 0.0226),
    offsetPoint(-0.0118, -0.0042, 0.0226),
  ],
  axis: [
    [0.22, 0.02, 1],
    [-0.22, 0.02, 1],
  ],
};
function fn(i, t, s = 0) {
  const e = i / 0.74;
  const n = Math.max(0, 1 - e * e);
  const o = e * 0.1;
  const a = n ** 0.62 * -0.49 * (1 + e * 0.12) + o;
  const c = n ** 0.45 * 0.5 * (1 - e * 0.12) + o;
  const h = c + (a + 0.03 - c) * s;
  const r = (Math.abs(i) - 0.74) * 7;
  if (r > 0) {
    return -Math.hypot(r, t - o);
  } else {
    return Math.min(h - t, t - a);
  }
}
function it(i, t, s) {
  const [e, n, o] = typeof s == "number" ? [s, s, s] : s;
  const a = Math.min(e, n, o);
  return {
    bone: i,
    lo: [t[0] - e, t[1] - n, t[2] - o],
    hi: [t[0] + e, t[1] + n, t[2] + o],
    distance(c, h, r) {
      const u = (c - t[0]) / e;
      const l = (h - t[1]) / n;
      const d = (r - t[2]) / o;
      const b = Math.sqrt(u * u + l * l + d * d);
      if (b < 0.000001) {
        return -a;
      }
      const m = u / e;
      const x = l / n;
      const g = d / o;
      return (b * (b - 1)) / Math.sqrt(m * m + x * x + g * g);
    },
  };
}
function Ut(i, t, s, e, n) {
  const o = [s[0] - t[0], s[1] - t[1], s[2] - t[2]];
  const a = o[0] * o[0] + o[1] * o[1] + o[2] * o[2];
  const c = Math.max(e, n);
  return {
    bone: i,
    lo: [
      Math.min(t[0], s[0]) - c,
      Math.min(t[1], s[1]) - c,
      Math.min(t[2], s[2]) - c,
    ],
    hi: [
      Math.max(t[0], s[0]) + c,
      Math.max(t[1], s[1]) + c,
      Math.max(t[2], s[2]) + c,
    ],
    distance(h, r, u) {
      const l = h - t[0];
      const d = r - t[1];
      const b = u - t[2];
      const m = Math.min(1, Math.max(0, (l * o[0] + d * o[1] + b * o[2]) / a));
      const x = l - o[0] * m;
      const g = d - o[1] * m;
      const v = b - o[2] * m;
      return Math.sqrt(x * x + g * g + v * v) - (e + (n - e) * m);
    },
  };
}
const ns = (i) => ne[i].at;
const wn = (i) => [-i[0], i[1], i[2]];
function _s(i, t, s) {
  const e = i * 7;
  const n = [Infinity, Infinity, Infinity];
  const o = [-Infinity, -Infinity, -Infinity];
  for (const a of s) {
    for (let c = 0; c < 3; c++) {
      n[c] = Math.min(n[c], a.lo[c] - e);
      o[c] = Math.max(o[c], a.hi[c] + e);
    }
  }
  return {
    blend: i,
    into: t,
    parts: s,
    lo: n,
    hi: o,
  };
}
function gn() {
  const i = [
    it(BONE_INDEX.hips, [0, 0.104, -0.094], [0.0235, 0.028, 0.035]),
    it(BONE_INDEX.spine, [0, 0.099, -0.05], [0.026, 0.0305, 0.044]),
    it(BONE_INDEX.chest, [0, 0.102, -0.008], [0.0215, 0.032, 0.034]),
    it(BONE_INDEX.chest, [0, 0.098, 0.012], [0.0165, 0.023, 0.017]),
    Ut(
      BONE_INDEX.neck,
      [0, 0.112, 0.008],
      offsetPoint(0, -0.012, -0.016),
      0.0245,
      0.0225,
    ),
  ];
  for (const t of [1, -1]) {
    const s = (l) => (t > 0 ? l : wn(l));
    const e = t > 0 ? BONE_INDEX.foreL : BONE_INDEX.foreR;
    const n = s(ns("foreL"));
    const o = s(ns("foreL2"));
    const a = s(ns("foreLPaw"));
    i.push(
      it(e, s([0.0145, 0.097, 0.004]), [0.0105, 0.019, 0.0155]),
      Ut(e, n, o, 0.0112, 0.0092),
      Ut(e + 1, o, a, 0.0082, 0.0068),
      it(e + 2, s([0.0165, 0.0085, 0.012]), [0.0096, 0.008, 0.0135]),
      it(e + 2, s([0.0125, 0.0062, 0.0215]), 0.0046),
      it(e + 2, s([0.0205, 0.0062, 0.0215]), 0.0046),
      it(e + 2, s([0.0165, 0.0064, 0.0235]), [0.0062, 0.0046, 0.0046]),
    );
    const c = t > 0 ? BONE_INDEX.hindL : BONE_INDEX.hindR;
    const h = s(ns("hindL"));
    const r = s(ns("hindL2"));
    const u = s(ns("hindLPaw"));
    i.push(
      it(c, s([0.0215, 0.086, -0.098]), [0.013, 0.026, 0.026]),
      Ut(c, h, r, 0.0125, 0.0085),
      Ut(c + 1, r, u, 0.0078, 0.0068),
      it(c + 2, s([0.0205, 0.0085, -0.099]), [0.0096, 0.008, 0.0165]),
    );
  }
  for (let t = 0; t < dt; t++) {
    i.push(
      Ut(
        BONE_INDEX.tail1 + t,
        Et(t / dt),
        Et((t + 1) / dt),
        fe(t / dt),
        fe((t + 1) / dt),
      ),
    );
  }
  i.push(Ut(BONE_INDEX.hips, [0, 0.108, -0.108], Et(0), 0.0115, 0.0066));
  return i;
}
function bn() {
  const i = [
    it(BONE_INDEX.head, offsetPoint(0, 0.003, -0.004), [0.0312, 0.0252, 0.031]),
    it(
      BONE_INDEX.head,
      offsetPoint(0, 0.0065, 0.009),
      [0.0235, 0.0195, 0.0195],
    ),
    it(
      BONE_INDEX.head,
      offsetPoint(0, -0.0132, 0.0205),
      [0.0098, 0.0085, 0.0108],
    ),
    Ut(
      BONE_INDEX.head,
      offsetPoint(0, -0.004, 0.0235),
      offsetPoint(0, -0.0108, 0.0302),
      0.0056,
      0.005,
    ),
    it(
      BONE_INDEX.head,
      offsetPoint(0, -0.0204, 0.0212),
      [0.0056, 0.0042, 0.006],
    ),
  ];
  for (const t of [1, -1]) {
    i.push(
      it(
        BONE_INDEX.head,
        offsetPoint(t * 0.0205, -0.0075, 0.004),
        [0.0132, 0.0125, 0.016],
      ),
      it(
        BONE_INDEX.head,
        offsetPoint(t * 0.011, -0.0138, 0.006),
        [0.0098, 0.008, 0.014],
      ),
      it(
        BONE_INDEX.head,
        offsetPoint(t * 0.005, -0.0164, 0.0272),
        [0.0051, 0.0047, 0.0052],
      ),
      it(BONE_INDEX.head, offsetPoint(t * 0.0125, -0.0128, 0.0145), 0.0102),
      it(
        BONE_INDEX.head,
        offsetPoint(t * 0.0125, 0.0078, 0.0202),
        [0.009, 0.0045, 0.005],
      ),
    );
  }
  return i;
}
function yn() {
  return hs.at.map((i) => it(BONE_INDEX.head, i, hs.radius - 0.0002));
}
const we = 0.007;
const Ds = 0.03;
class xn {
  constructor() {
    defineField(this, "groups", [
      _s(0.0035, 0.0035, gn()),
      _s(0.0024, 0.0035, bn()),
      _s(0.0011, 0.0011, yn()),
    ]);
    defineField(this, "pulls", new Float64Array(Ss.length));
  }
  distance(t, s, e) {
    let n = Ds;
    for (const { blend: o, into: a, parts: c, lo: h, hi: r } of this.groups) {
      if (
        t < h[0] ||
        t > r[0] ||
        s < h[1] ||
        s > r[1] ||
        e < h[2] ||
        e > r[2]
      ) {
        continue;
      }
      const u = o * 7;
      let l = 0;
      for (const b of c) {
        if (
          !(t < b.lo[0] - u) &&
          !(t > b.hi[0] + u) &&
          !(s < b.lo[1] - u) &&
          !(s > b.hi[1] + u) &&
          !(e < b.lo[2] - u) &&
          !(e > b.hi[2] + u)
        ) {
          l += Math.exp(-b.distance(t, s, e) / o);
        }
      }
      if (l <= 0) {
        continue;
      }
      const d = -o * Math.log(l);
      n = n >= Ds ? d : -a * Math.log(Math.exp(-n / a) + Math.exp(-d / a));
    }
    return Math.min(n, Ds);
  }
  normal(t, s, e) {
    const o = this.distance(t + 0.0006, s, e) - this.distance(t - 0.0006, s, e);
    const a = this.distance(t, s + 0.0006, e) - this.distance(t, s - 0.0006, e);
    const c = this.distance(t, s, e + 0.0006) - this.distance(t, s, e - 0.0006);
    const h = Math.hypot(o, a, c) || 1;
    return [o / h, a / h, c / h];
  }
  bones(t, s, e) {
    const n = this.pulls.fill(0);
    for (const { parts: h } of this.groups) {
      for (const r of h) {
        const u = r.distance(t, s, e);
        if (u < we * 8) {
          n[r.bone] += Math.exp(-Math.max(u, 0) / we);
        }
      }
    }
    const o = [0, 0, 0, 0];
    const a = [0, 0, 0, 0];
    for (let h = 0; h < 4; h++) {
      let r = 0;
      for (let u = 1; u < n.length; u++) {
        if (n[u] > n[r]) {
          r = u;
        }
      }
      o[h] = r;
      a[h] = n[r];
      n[r] = 0;
    }
    const c = a[0] + a[1] + a[2] + a[3];
    if (c <= 0) {
      return {
        index: [0, 0, 0, 0],
        weight: [1, 0, 0, 0],
      };
    }
    for (let h = 0; h < 4; h++) {
      a[h] /= c;
    }
    return {
      index: o,
      weight: a,
    };
  }
  open(t, s) {
    let e = 1;
    for (const n of [0.005, 0.012, 0.028]) {
      e = Math.min(
        e,
        this.distance(t[0] + s[0] * n, t[1] + s[1] * n, t[2] + s[2] * n) / n,
      );
    }
    return Math.min(1, Math.max(0, e));
  }
  surface(t, s) {
    const e = Math.hypot(...s);
    const n = [s[0] / e, s[1] / e, s[2] / e];
    let o = 0;
    for (let a = 0; a < 600; a++) {
      const c = this.distance(
        t[0] + n[0] * o,
        t[1] + n[1] * o,
        t[2] + n[2] * o,
      );
      if (c >= 0) {
        break;
      }
      o += Math.max(0.0001, -c * 0.6);
    }
    return [t[0] + n[0] * o, t[1] + n[1] * o, t[2] + n[2] * o];
  }
}
function Mn(i, t = 0.00125, s = 0.0025) {
  const e = {
    position: [],
    normal: [],
    boneIndex: [],
    boneWeight: [],
    open: [],
    ear: [],
    index: [],
  };
  ge(
    e,
    i,
    t,
    offsetPoint(-0.043, -0.036, -0.043),
    offsetPoint(0.043, 0.036, 0.045),
    true,
  );
  ge(e, i, s, [-0.05, -0.004, -0.165], [0.05, 0.285, 0.11], false);
  be(e, 1);
  be(e, -1);
  return e;
}
function ge(i, t, s, e, n, o) {
  const a = Math.ceil((n[0] - e[0]) / s) + 1;
  const c = Math.ceil((n[1] - e[1]) / s) + 1;
  const h = Math.ceil((n[2] - e[2]) / s) + 1;
  const r = new Float32Array(a * c * h);
  const u = (w, k, f) => w + a * (k + c * f);
  const l = 4;
  const d = s * l * 1.35;
  for (let w = 0; w < h; w += l) {
    for (let k = 0; k < c; k += l) {
      for (let f = 0; f < a; f += l) {
        const A = (l - 1) / 2;
        const S = t.distance(
          e[0] + (f + A) * s,
          e[1] + (k + A) * s,
          e[2] + (w + A) * s,
        );
        const M = Math.abs(S) > d;
        for (let U = w; U < Math.min(h, w + l); U++) {
          for (let L = k; L < Math.min(c, k + l); L++) {
            for (let F = f; F < Math.min(a, f + l); F++) {
              r[u(F, L, U)] = M
                ? S
                : t.distance(e[0] + F * s, e[1] + L * s, e[2] + U * s);
            }
          }
        }
      }
    }
  }
  const b = [
    [0, 1],
    [2, 3],
    [4, 5],
    [6, 7],
    [0, 2],
    [1, 3],
    [4, 6],
    [5, 7],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ];
  const m = new Int32Array(a * c * h).fill(-1);
  const x = [];
  const g = new Float32Array(8);
  for (let w = 0; w < h - 1; w++) {
    for (let k = 0; k < c - 1; k++) {
      for (let f = 0; f < a - 1; f++) {
        let A = 0;
        for (let F = 0; F < 8; F++) {
          g[F] = r[u(f + (F & 1), k + ((F >> 1) & 1), w + (F >> 2))];
          if (g[F] < 0) {
            A++;
          }
        }
        if (A === 0 || A === 8) {
          continue;
        }
        let S = 0;
        let M = 0;
        let U = 0;
        let L = 0;
        for (const [F, W] of b) {
          if (g[F] < 0 == g[W] < 0) {
            continue;
          }
          const H = g[F] / (g[F] - g[W]);
          S += (F & 1) + ((W & 1) - (F & 1)) * H;
          M += ((F >> 1) & 1) + (((W >> 1) & 1) - ((F >> 1) & 1)) * H;
          U += (F >> 2) + ((W >> 2) - (F >> 2)) * H;
          L++;
        }
        m[u(f, k, w)] = x.length / 3;
        x.push(
          e[0] + (f + S / L) * s,
          e[1] + (k + M / L) * s,
          e[2] + (w + U / L) * s,
        );
      }
    }
  }
  const v = [];
  for (let w = 1; w < h - 1; w++) {
    for (let k = 1; k < c - 1; k++) {
      for (let f = 1; f < a - 1; f++) {
        const A = r[u(f, k, w)] < 0;
        if (A !== r[u(f + 1, k, w)] < 0) {
          v.push(
            m[u(f, k - 1, w - 1)],
            m[u(f, k, w - 1)],
            m[u(f, k, w)],
            m[u(f, k - 1, w)],
          );
        }
        if (A !== r[u(f, k + 1, w)] < 0) {
          v.push(
            m[u(f - 1, k, w - 1)],
            m[u(f, k, w - 1)],
            m[u(f, k, w)],
            m[u(f - 1, k, w)],
          );
        }
        if (A !== r[u(f, k, w + 1)] < 0) {
          v.push(
            m[u(f - 1, k - 1, w)],
            m[u(f, k - 1, w)],
            m[u(f, k, w)],
            m[u(f - 1, k, w)],
          );
        }
      }
    }
  }
  const E = x.length / 3;
  const I = [];
  for (let w = 0; w < E; w++) {
    I.push(t.bones(x[w * 3], x[w * 3 + 1], x[w * 3 + 2]));
  }
  const C = (w) => (I[w].index[0] === BONE_INDEX.head ? 1 : 0);
  const z = new Int32Array(E).fill(-1);
  const R = (w) => {
    if (z[w] >= 0) {
      return z[w];
    }
    const k = x[w * 3];
    const f = x[w * 3 + 1];
    const A = x[w * 3 + 2];
    const S = t.normal(k, f, A);
    z[w] = i.position.length / 3;
    i.position.push(k, f, A);
    i.normal.push(...S);
    i.boneIndex.push(...I[w].index);
    i.boneWeight.push(...I[w].weight);
    i.open.push(t.open([k, f, A], S));
    i.ear.push(0, 0, 0);
    return z[w];
  };
  for (let w = 0; w < v.length; w += 4) {
    const k = v[w];
    const f = v[w + 1];
    const A = v[w + 2];
    const S = v[w + 3];
    if (k < 0 || f < 0 || A < 0 || S < 0) {
      continue;
    }
    const M = C(k) + C(f) + C(A) + C(S);
    if (o ? M < 1 : M > 3) {
      continue;
    }
    const U = R(k);
    const L = R(f);
    const F = R(A);
    const W = R(S);
    Rs(i, U, L, F);
    Rs(i, U, F, W);
  }
}
function Rs(i, t, s, e) {
  const n = i.position;
  const o = i.normal;
  const a = n[s * 3] - n[t * 3];
  const c = n[s * 3 + 1] - n[t * 3 + 1];
  const h = n[s * 3 + 2] - n[t * 3 + 2];
  const r = n[e * 3] - n[t * 3];
  const u = n[e * 3 + 1] - n[t * 3 + 1];
  const l = n[e * 3 + 2] - n[t * 3 + 2];
  if (
    (c * l - h * u) * (o[t * 3] + o[s * 3] + o[e * 3]) +
      (h * r - a * l) * (o[t * 3 + 1] + o[s * 3 + 1] + o[e * 3 + 1]) +
      (a * u - c * r) * (o[t * 3 + 2] + o[s * 3 + 2] + o[e * 3 + 2]) >=
    0
  ) {
    i.index.push(t, s, e);
  } else {
    i.index.push(t, e, s);
  }
}
const gs = {
  tall: 0.0295,
  wide: 0.0134,
  cup: 0.0062,
};
function be(i, t) {
  const s = ne[t > 0 ? "earL" : "earR"].at;
  const e = t > 0 ? BONE_INDEX.earL : BONE_INDEX.earR;
  const n = (l) => {
    const d = Math.hypot(...l);
    return [l[0] / d, l[1] / d, l[2] / d];
  };
  const o = (l, d) => [
    l[1] * d[2] - l[2] * d[1],
    l[2] * d[0] - l[0] * d[2],
    l[0] * d[1] - l[1] * d[0],
  ];
  const a = n([t * 0.24, 1, -0.24]);
  const c = n(o(a, [t * 0.3, 0, 1]));
  const h = n(o(c, a));
  const r = 10;
  const u = 14;
  for (const l of [1, -1]) {
    const d = i.position.length / 3;
    for (let b = 0; b <= u; b++) {
      const m = -0.3 + (b * 1.3) / u;
      for (let x = 0; x <= r; x++) {
        const g = -1 + (x * 2) / r;
        const v = Math.max(m, 0);
        const E = gs.wide * (1 - v ** 1.5) * (m < 0 ? 1 - m * 0.25 : 1);
        const I = gs.wide * 0.3 * v * t;
        const C = gs.cup * (1 - g * g) * (1 - v * 0.6);
        const z =
          l < 0
            ? Math.sqrt(Math.max(0, 1 - g * g)) * 0.0026 * (1 - v * 0.75)
            : 0;
        const R = v * 0.004 * v - C - z;
        const w = [0, 0, 0];
        for (let A = 0; A < 3; A++) {
          w[A] = s[A] + a[A] * m * gs.tall + c[A] * (g * E + I) + h[A] * R;
        }
        i.position.push(...w);
        const k = n([
          (h[0] - c[0] * g * 0.9) * l,
          (h[1] - c[1] * g * 0.9) * l,
          (h[2] - c[2] * g * 0.9) * l,
        ]);
        i.normal.push(...k);
        i.boneIndex.push(e, BONE_INDEX.head, 0, 0);
        const f = Math.min(1, Math.max(0, (m + 0.3) / 0.4));
        i.boneWeight.push(f, 1 - f, 0, 0);
        i.open.push(l > 0 ? 0.55 + v * 0.45 : 1);
        i.ear.push(g * t, m, l);
      }
    }
    for (let b = 0; b < u; b++) {
      for (let m = 0; m < r; m++) {
        const x = d + b * (r + 1) + m;
        Rs(i, x, x + 1, x + r + 2);
        Rs(i, x, x + r + 2, x + r + 1);
      }
    }
  }
}
const Qt = (i) => {
  const t = new Fe(i);
  return [t.r, t.g, t.b];
};
const Gt = Qt("#e4bb8c");
const os = Qt("#f2dabb");
const Ot = Qt("#fbf2e4");
const Vt = Qt("#d39a61");
const kn = Qt("#c2804a");
const Us = Qt("#b06f3b");
const vs = Qt("#35211a");
const J = (i, t, s) => [
  i[0] + (t[0] - i[0]) * s,
  i[1] + (t[1] - i[1]) * s,
  i[2] + (t[2] - i[2]) * s,
];
const q = (i, t, s) => {
  const e = Math.min(1, Math.max(0, (s - i) / (t - i)));
  return e * e * (3 - e * 2);
};
const bs = Math.PI * 2;
const _t = (i, t, s) => Math.sqrt(i * i + t * t + s * s);
function vn(i) {
  const t = hs.at.map((s, e) => {
    const n = hs.axis[e];
    const o = Math.hypot(...n);
    const a = [n[0] / o, n[1] / o, n[2] / o];
    const c = Math.hypot(a[2], a[0]);
    const h = [a[2] / c, 0, -a[0] / c];
    const r = [
      a[1] * h[2] - a[2] * h[1],
      a[2] * h[0] - a[0] * h[2],
      a[0] * h[1] - a[1] * h[0],
    ];
    const u = e === 0 ? 1 : -1;
    return {
      at: s,
      out: [h[0] * u, h[1] * u, h[2] * u],
      up: r,
      axis: a,
    };
  });
  return {
    nose: i.surface(offsetPoint(0, -0.0132, 0.0205), [0, 0.2, 1]),
    eyes: t,
  };
}
function zn(i, t) {
  const s = [i[0] - t.at[0], i[1] - t.at[1], i[2] - t.at[2]];
  const e = _t(s[0], s[1], s[2]) || 1;
  const n = (o) => (s[0] * o[0] + s[1] * o[1] + s[2] * o[2]) / e;
  return {
    out: n(t.out),
    up: n(t.up),
    front: n(t.axis),
    far: e / hs.radius,
  };
}
function We(i, t) {
  const s = t.eyes[i[0] > 0 ? 0 : 1];
  const e = zn(i, s);
  if (e.front < 0.1 || e.far > 1.6) {
    return {
      eye: s,
      inside: -9,
    };
  } else {
    return {
      eye: s,
      inside: fn(e.out, e.up),
    };
  }
}
const oe = (i) => i >= BONE_INDEX.tail1 && i <= BONE_INDEX.tail8;
const An = (i) => Math.min(1, Math.max(0, (i - 0.118) / 0.15));
function ye(i, t, s, e, n, o) {
  const a = n - s;
  const c = o - e;
  const h = Math.min(
    1,
    Math.max(0, ((i - s) * a + (t - e) * c) / (a * a + c * c)),
  );
  const r = i - s - a * h;
  const u = t - e - c * h;
  return Math.sqrt(r * r + u * u);
}
const Ns = (i) =>
  i === BONE_INDEX.foreLPaw ||
  i === BONE_INDEX.foreRPaw ||
  i === BONE_INDEX.hindLPaw ||
  i === BONE_INDEX.hindRPaw;
const ae = (i) => i >= BONE_INDEX.foreL && !Ns(i);
function Pe(i, t, s, e, n) {
  const [o, a, c] = i;
  if (e[2] !== 0) {
    const l = Math.max(q(0.62, 0.96, Math.abs(e[0])), q(0.78, 1, e[1]));
    if (e[2] > 0) {
      return Ot;
    } else {
      return J(J(Gt, Vt, 0.5), os, l * 0.7);
    }
  }
  if (oe(s)) {
    const l = q(0, 0.6, Math.sin((a * bs) / 0.027));
    const d = q(0.3, 0.9, Math.abs(t[2]));
    return J(
      J(J(Gt, Vt, 0.75), kn, 0.2 + l * 0.3 + d * 0.35),
      os,
      (1 - d) * 0.3,
    );
  }
  if (Ns(s)) {
    return Ot;
  }
  if (ae(s)) {
    const l = q(0.2, 0.8, Math.sin((a * bs) / 0.014));
    return J(
      J(Ot, J(Gt, Vt, l * 0.14), q(0.016, 0.05, a)),
      os,
      q(0.3, 0.9, t[2]) * 0.3,
    );
  }
  if (s === BONE_INDEX.head) {
    const l = a - KITTEN_ORIGIN[1];
    const d = c - KITTEN_ORIGIN[2];
    const b = _t(o - n.nose[0], a - n.nose[1], c - n.nose[2]);
    let m = Gt;
    const x = q(0.006, 0.022, l) * q(0.03, 0.012, d);
    m = J(m, Vt, x * 0.3);
    const g = Math.abs(o);
    const v = Math.min(
      ye(g, l, 0.0116, 0.0048, 0.0138, 0.0196),
      ye(g, l, 0.0138, 0.0196, 0, 0.0088),
    );
    m = J(m, Us, q(0.0019, 0.0008, v) * q(-0.004, 0.006, d) * 0.8);
    const E = q(0.45, 0.85, Math.cos(((g - 0.0046) * bs) / 0.0092));
    const I = q(0.0165, 0.0215, l) * q(-0.026, -0.01, d);
    m = J(m, Us, E * I * q(0.02, 0.016, g) * 0.6);
    for (const [z, R] of [
      [0.0015, 0.5],
      [0.0075, 0.3],
    ]) {
      const w =
        q(0.0022, 0.0008, Math.abs(l + z + (g - 0.02) * 0.2)) *
        q(0.021, 0.025, g) *
        q(-0.012, 0.008, d);
      m = J(m, Us, w * R);
    }
    m = J(
      m,
      Vt,
      q(0.0065, 0.003, g) * q(-0.0125, -0.008, l) * q(0.004, 0, l) * 0.4,
    );
    const { inside: C } = We(i, n);
    m = J(m, os, q(-0.95, -0.3, C) * 0.5);
    m = J(m, os, q(-0.004, -0.018, l) * 0.55);
    m = J(m, Ot, q(0.0135, 0.007, b) * q(-0.0105, -0.014, l));
    m = J(m, Ot, q(-0.0185, -0.0225, l) * q(0.004, 0.016, d));
    m = J(m, vs, q(-0.12, -0.07, C) * 0.3);
    return m;
  }
  const h = q(0.25, 0.9, t[1]);
  const r = q(0, 0.7, Math.sin((c * bs) / 0.021 + Math.abs(o) * 60));
  let u = J(Gt, Vt, h * (0.26 + r * 0.24));
  u = J(u, Vt, (1 - h) * q(-0.3, 0.3, t[1]) * r * 0.13);
  u = J(u, os, q(-0.05, -0.6, t[1]) * 0.75);
  u = J(u, Ot, q(0.25, 0.8, t[2]) * q(0.13, 0.1, a) * 0.45);
  return u;
}
function Tn(i, t, s, e, n, o) {
  const [a, c, h] = i;
  let r = [0, -0.25, -1];
  let u = 0.0068;
  let l = 0.3;
  let d = 0.00019;
  let b = 0.25;
  let m = 0.4;
  let x = 1;
  let g = 0.02;
  const v = Pe(i, t, s, e, n);
  if (e[2] !== 0) {
    const z = Math.max(q(0.62, 0.96, Math.abs(e[0])), q(0.78, 1, e[1]));
    r = [Math.sign(a) * 0.34, 1, -0.2];
    d = 0.00013;
    m = 0.25;
    if (e[2] > 0) {
      const R = q(0, -0.75, e[0]) * q(0.62, 0.05, e[1]);
      if (o > Math.max(z * 0.9, R * 0.3)) {
        return null;
      }
      if (z * 0.9 >= R * 0.3) {
        u = 0.0016;
        l = 0.35;
        x = 0.25;
        g = 0.16;
      } else {
        u = 0.0115;
        l = 0.5;
        r = [Math.sign(a) * 1.1, 0.9, 0.5];
        b = 0.6;
        m = 0.5;
        x = 0;
        g = 0;
      }
    } else {
      u = 0.0016 + z * 0.0008;
      l = 0.14 + z * 0.3;
      g = 0.02 + z * 0.22;
    }
  } else if (oe(s)) {
    const z = An(c);
    r = [0, 1, -0.1];
    u = 0.0094 - q(0.5, 1, z) * 0.0056;
    l = 0.62 - q(0.6, 1, z) * 0.2;
    d = 0.0002;
    b = 0.85 - q(0.3, 0.9, Math.abs(t[2])) * 0.45;
    m = 0.6;
    g = 0.07;
  } else if (Ns(s)) {
    r = [0, -0.5, 1];
    u = 0.0019;
    l = 0.2;
    d = 0.00015;
    g = 0;
  } else if (ae(s)) {
    r = [0, -1, 0.08];
    u = 0.0026 + q(0.035, 0.08, c) * 0.0014;
    l = 0.2;
    d = 0.00016;
    g = 0.012;
  } else if (s === BONE_INDEX.head) {
    const z = c - KITTEN_ORIGIN[1];
    const R = h - KITTEN_ORIGIN[2];
    const w = _t(a - n.nose[0], c - n.nose[1], h - n.nose[2]);
    if (w < 0.0036 && z > -0.0168) {
      return null;
    }
    const { eye: k, inside: f } = We(i, n);
    if (f > -0.07) {
      return null;
    }
    r = [a - n.nose[0], c - n.nose[1] - 0.004, h - n.nose[2] - 0.006];
    const A = q(0.016, 0.03, Math.abs(a)) * q(0.004, -0.012, z);
    const S = A * q(0.012, -0.004, R);
    u = 0.0024 + q(0.01, -0.01, R) * 0.0012 + A * 0.0012;
    u += S * 0.0016;
    l = 0.11 + A * 0.08 + S * 0.14;
    d = 0.00013 + A * 0.00003;
    b = 0.15;
    m = 0.18;
    g = 0.008 + S * 0.045 + q(0.012, 0.024, z) * 0.025;
    const M =
      q(0.0075, 0.004, Math.abs(a)) * q(-0.014, -0.009, z) * q(0.008, 0.002, z);
    const U = Math.max(q(0.013, 0.007, w), M);
    u = V.lerp(u, 0.0014, U);
    l = V.lerp(l, 0.08, U);
    const L = q(-0.8, -0.2, f);
    u = V.lerp(u, 0.0013, L);
    l = V.lerp(l, 0.07, L);
    g *= 1 - Math.max(U, L);
    if (L > 0.05) {
      const F = [
        a - k.at[0] - k.axis[0] * 0.008,
        c - k.at[1] - k.axis[1] * 0.008,
        h - k.at[2] - k.axis[2] * 0.008,
      ];
      const W = _t(F[0], F[1], F[2]) || 1;
      const H = _t(r[0], r[1], r[2]) || 1;
      r = J(
        [r[0] / H, r[1] / H, r[2] / H],
        [F[0] / W, F[1] / W, F[2] / W],
        L * 0.8,
      );
    }
    if (z < -0.018) {
      r = J(r, [0, -0.5, -1], 0.6);
      u *= 0.8;
    }
  } else {
    const z = q(0.25, 0.8, t[2]) * q(0.132, 0.1, c);
    u = 0.0062 + z * 0.002 + q(-0.3, -0.8, t[1]) * 0.002;
    if (z > 0.4) {
      r = [0, -1, 0.1];
    }
    l = 0.3 + z * 0.08;
  }
  const E = r[0] * t[0] + r[1] * t[1] + r[2] * t[2];
  const I = [r[0] - t[0] * E, r[1] - t[1] * E, r[2] - t[2] * E];
  const C = _t(I[0], I[1], I[2]);
  if (C < 0.000001) {
    return null;
  } else {
    return {
      length: u,
      lift: l,
      groom: [I[0] / C, I[1] / C, I[2] / C],
      tint: v,
      width: d,
      pale: b,
      stray: m,
      deep: x,
      fly: g,
    };
  }
}
function Fn(i, t) {
  if (t > 0) {
    return 1.4;
  } else if (t < 0) {
    return 3;
  } else if (i === BONE_INDEX.head) {
    return 3.4;
  } else if (Ns(i)) {
    return 2.4;
  } else if (ae(i)) {
    return 1.9;
  } else if (oe(i)) {
    return 1.7;
  } else {
    return 1;
  }
}
function Ln(i, t, s) {
  let e = 20261113;
  const n = () => {
    e = (e * 1664525 + 1013904223) >>> 0;
    return e / 4294967296;
  };
  const o = Math.min(1.7, Math.sqrt(240000 / s));
  const a = i.position;
  const c = i.index.length / 3;
  const h = new Float32Array(c);
  let r = 0;
  for (let x = 0; x < c; x++) {
    const g = i.index[x * 3];
    const v = i.index[x * 3 + 1];
    const E = i.index[x * 3 + 2];
    const I = a[v * 3] - a[g * 3];
    const C = a[v * 3 + 1] - a[g * 3 + 1];
    const z = a[v * 3 + 2] - a[g * 3 + 2];
    const R = a[E * 3] - a[g * 3];
    const w = a[E * 3 + 1] - a[g * 3 + 1];
    const k = a[E * 3 + 2] - a[g * 3 + 2];
    const f = _t(C * k - z * w, z * R - I * k, I * w - C * R) * 0.5;
    h[x] = f * Fn(i.boneIndex[g * 4], i.ear[g * 3 + 2]);
    r += h[x];
  }
  const u = Math.ceil(s * 1.05) + 64;
  const l = {
    count: 0,
    root: new Float32Array(u * 3),
    out: new Float32Array(u * 3),
    groom: new Float32Array(u * 3),
    fur: new Float32Array(u * 4),
    tint: new Float32Array(u * 4),
    bones: new Float32Array(u * 4),
  };
  const d = [0, 0, 0];
  const b = [0, 0, 0];
  const m = [0, 0, 0];
  for (let x = 0; x < c; x++) {
    const g = (h[x] / r) * s;
    const v = Math.floor(g) + (n() < g % 1 ? 1 : 0);
    const E = i.index[x * 3];
    const I = i.index[x * 3 + 1];
    const C = i.index[x * 3 + 2];
    for (let z = 0; z < v && l.count < u; z++) {
      let R = n();
      let w = n();
      if (R + w > 1) {
        R = 1 - R;
        w = 1 - w;
      }
      const k = 1 - R - w;
      for (let _ = 0; _ < 3; _++) {
        d[_] = a[E * 3 + _] * R + a[I * 3 + _] * w + a[C * 3 + _] * k;
        b[_] =
          i.normal[E * 3 + _] * R +
          i.normal[I * 3 + _] * w +
          i.normal[C * 3 + _] * k;
        m[_] =
          i.ear[E * 3 + _] * R + i.ear[I * 3 + _] * w + i.ear[C * 3 + _] * k;
      }
      const f = _t(b[0], b[1], b[2]) || 1;
      b[0] /= f;
      b[1] /= f;
      b[2] /= f;
      const A = R >= w && R >= k ? E : w >= k ? I : C;
      const S = n();
      const M = Tn(d, b, i.boneIndex[A * 4], m, t, S);
      if (!M) {
        continue;
      }
      const U = l.count++;
      l.root.set(d, U * 3);
      l.out.set(b, U * 3);
      const L = n() < 0.085 ? 1 : 0;
      const F = n() < M.fly ? 1 : 0;
      const W = M.stray * 0.6;
      const H = M.stray * 0.55 + F * 0.7;
      const $ =
        M.groom[0] +
        W * Math.sin(d[0] * 690 + d[1] * 410 + d[2] * 250) +
        H * (n() - 0.5);
      const rt =
        M.groom[1] +
        W * Math.sin(d[1] * 730 - d[2] * 380 + d[0] * 210 + 2) +
        H * (n() - 0.5);
      const tt =
        M.groom[2] +
        W * Math.sin(d[2] * 650 + d[0] * 440 - d[1] * 290 + 4) +
        H * (n() - 0.5);
      const st = _t($, rt, tt) || 1;
      l.groom.set([$ / st, rt / st, tt / st], U * 3);
      const Q = F * (0.25 + n() * 0.45);
      l.fur.set(
        [
          Math.max(
            M.length * (0.72 + S * 0.56) * (1 + L * 0.5) * (1 + Q),
            F * (0.0034 + n() * 0.002),
          ),
          F ? 0.78 + n() * 0.2 : Math.min(0.9, M.lift + L * 0.12),
          (F ? 0 : Math.round(M.deep * 4)) + n() * 0.999,
          M.width * o * (1 - L * 0.25) * (1 - F * 0.3),
        ],
        U * 4,
      );
      const nt = m[2] > 0 ? 1 : i.open[E] * R + i.open[I] * w + i.open[C] * k;
      const et = 0.08 + M.stray * 0.4;
      const ht = (1 - et / 2 + et * n()) * (0.42 + nt * 0.58);
      l.tint.set(
        [
          M.tint[0] * ht,
          M.tint[1] * ht,
          M.tint[2] * ht,
          Math.min(1, M.pale + L * 0.3 + F * 0.5),
        ],
        U * 4,
      );
      const p = i.boneWeight[A * 4];
      const G = i.boneWeight[A * 4 + 1];
      l.bones.set(
        [i.boneIndex[A * 4], i.boneIndex[A * 4 + 1], p / (p + G), G / (p + G)],
        U * 4,
      );
    }
  }
  return l;
}
const zs = () =>
  ENVIRONMENT.sky
    .mul(1.35)
    .add(ENVIRONMENT.bounce.mul(0.6))
    .mul(P(1.05, 1, 0.92));
const ls = [-0.3, 0.78, 0.55];
function xe(i, t, s) {
  const e = i.div(0.74);
  const n = ct(B(1).sub(e.mul(e)), 0);
  const o = e.mul(0.1);
  const a = yt(n, 0.62).mul(-0.49).mul(e.mul(0.12).add(1)).add(o);
  const c = yt(n, 0.45)
    .mul(0.5)
    .mul(B(1).sub(e.mul(0.12)))
    .add(o);
  const h = T(c, a.add(0.03), s);
  const r = ct(Ht(i).sub(0.74), 0).mul(7);
  const u = he(h.sub(t), t.sub(a));
  return {
    inside: ps(Pt(r, he(u, 0)))
      .negate()
      .add(ct(u, 0)),
    lid: h,
    bottom: a,
  };
}
function Rn(i, t, s, e, n, o) {
  e.eyes.forEach((a, c) => {
    i.add(En(s, a, c === 0 ? 1 : -1, t, n, o));
  });
  i.add(In(e, t, o));
  for (const a of Sn(s, e, t, o)) {
    i.add(a);
  }
}
function En(i, t, s, e, n, o) {
  const h = [];
  const r = [];
  const u = [];
  for (let et = 0; et <= 22; et++) {
    const ht = (et / 22) * 1.12;
    for (let p = 0; p < 56; p++) {
      const G = (p / 56) * Math.PI * 2;
      const _ = Math.sin(ht) * Math.cos(G);
      const X = Math.sin(ht) * Math.sin(G);
      const mt = Math.cos(ht);
      const kt = [
        t.out[0] * _ + t.up[0] * X + t.axis[0] * mt,
        t.out[1] * _ + t.up[1] * X + t.axis[1] * mt,
        t.out[2] * _ + t.up[2] * X + t.axis[2] * mt,
      ];
      const xt = i.surface(t.at, kt);
      const Jt = Math.max(
        hs.radius + 0.00028,
        Math.hypot(xt[0] - t.at[0], xt[1] - t.at[1], xt[2] - t.at[2]) + 0.00042,
      );
      h.push(
        t.at[0] + kt[0] * Jt - e.x,
        t.at[1] + kt[1] * Jt - e.y,
        t.at[2] + kt[2] * Jt - e.z,
      );
      r.push(...kt);
      u.push(_, X, mt);
    }
  }
  const l = [];
  for (let et = 0; et < 22; et++) {
    for (let ht = 0; ht < 56; ht++) {
      const p = et * 56 + ht;
      const G = et * 56 + ((ht + 1) % 56);
      const _ = p + 56;
      const X = G + 56;
      if (s > 0) {
        l.push(p, _, G, G, _, X);
      } else {
        l.push(p, G, _, G, X, _);
      }
    }
  }
  const d = new Es();
  d.setAttribute("position", new wt(new Float32Array(h), 3));
  d.setAttribute("normal", new wt(new Float32Array(r), 3));
  d.setAttribute("ball", new wt(new Float32Array(u), 3));
  d.setIndex(l);
  const b = new zt();
  const m = K(ot("ball", "vec3"));
  const x = xe(m.x, m.y, 0);
  const g = xe(m.x, m.y, n.blink);
  b.maskNode = x.inside.greaterThan(-0.055).and(m.z.greaterThan(0.2));
  const v = K(Ft.sub(se));
  const E = (et) => K($e.mul(Ls(et[0], et[1], et[2], 0)).xyz);
  const I = P(Z(v, E(t.out)), Z(v, E(t.up)), Z(v, E(t.axis)));
  const C = m.z.sub(0.78).mul(0.7);
  const z = m.xy
    .sub(I.xy.div(ct(I.z, 0.35)).mul(C))
    .sub(Pt(n.gaze.x.mul(s), n.gaze.y))
    .div(0.66);
  const R = ps(z);
  const w = O(
    1.07,
    0.93,
    ps(Pt(z.x.div(T(0.16, 0.6, n.wide)), z.y.div(T(0.56, 0.63, n.wide)))),
  );
  const k = je(z.y, z.x);
  const f = ft(
    k
      .mul(37)
      .add(ft(k.mul(11)).mul(1.6))
      .add(R.mul(9)),
  )
    .mul(0.5)
    .add(0.5);
  const A = T(P(0.3, 0.45, 0.58), P(0.1, 0.21, 0.37), O(0.4, 0.82, R))
    .mul(f.mul(0.3).add(0.82))
    .mul(T(1, 0.22, O(0.8, 1, R)));
  const S = vt(Z(K(z), Pt(0.35, -0.94)), 0, 1)
    .mul(O(0.35, 0.85, R))
    .mul(0.45)
    .add(0.8);
  const M = P(0.07, 0.05, 0.045);
  const U = T(T(A.mul(S), M, O(0.98, 1.06, R)), P(0.0015, 0.0015, 0.002), w);
  const L = T(0.22, 1, O(0, 0.5, g.lid.sub(m.y))).mul(
    T(0.55, 1, O(0, 0.14, g.inside)),
  );
  const F = Re(v.negate(), Ts);
  const W = ct(Z(Ts, v), 0);
  const H = yt(B(1).sub(W), 5).mul(0.96).add(0.04);
  const $ = T(
    T(P(0.16, 0.3, 0.06), P(0.03, 0.08, 0.025), O(-0.3, 0.05, F.y)),
    ENVIRONMENT.sky.mul(1.5),
    O(0.08, 0.55, F.y),
  );
  const rt = O(0.955, 0.99, Z(F, K(P(ls[0], ls[1], ls[2]))));
  const tt = U.mul(zs())
    .mul(L)
    .add($.mul(H).mul(L.mul(0.6).add(0.4)))
    .add(ENVIRONMENT.sky.mul(rt).mul(1.5));
  const st = P(vs[0], vs[1], vs[2])
    .mul(1.5)
    .mul(zs())
    .add(
      ENVIRONMENT.sky
        .mul(O(0.05, 0, Ht(g.inside.add(0.03))))
        .mul(O(0, -0.3, m.y))
        .mul(0.035),
    );
  const Q = P(Gt[0], Gt[1], Gt[2]).mul(0.62).mul(zs());
  b.colorNode = T(
    T(Q, st, O(-0.12, -0.055, g.inside)),
    tt,
    O(-0.012, 0.014, g.inside),
  );
  const nt = new At(d, b);
  nt.name = s > 0 ? "eyeL" : "eyeR";
  o.push(d, b);
  return nt;
}
function In(i, t, s) {
  const e = new Xe(1, 32, 22);
  const n = e.getAttribute("position");
  const o = new Float32Array(n.count * 3);
  for (let v = 0; v < n.count; v++) {
    const E = n.getX(v);
    const I = n.getY(v);
    const C = n.getZ(v);
    o.set([E, I, C], v * 3);
    const z = V.lerp(0.34, 1, V.smoothstep(I, -0.95, 0.3));
    const R =
      C > 0
        ? (1 - V.smoothstep(Math.abs(E), 0, 0.24)) *
          0.14 *
          (1 - V.smoothstep(I, -0.75, 0.15))
        : 0;
    n.setXYZ(
      v,
      E * z * 0.0041,
      (I - Math.max(0, I) * 0.14 * (1 - E * E)) * 0.0031,
      (C > 0 ? C - R : C * 0.6) * 0.0026,
    );
  }
  e.setAttribute("ball", new wt(o, 3));
  e.computeVertexNormals();
  const a = new zt();
  const c = ot("ball", "vec3");
  const h = Pt(Ht(c.x), c.y);
  const r = Pt(0.34, -0.36);
  const u = Pt(0.74, 0.02);
  const l = vt(Z(h.sub(r), u.sub(r)).div(Z(u.sub(r), u.sub(r))), 0, 1);
  const d = O(0.15, 0.06, ps(h.sub(r).sub(u.sub(r).mul(l)))).mul(
    O(0, 0.25, c.z),
  );
  const b = T(P(0.6, 0.2, 0.19), P(0.84, 0.36, 0.33), O(-0.7, 0.6, c.y)).mul(
    T(0.62, 1, O(0.05, 0.6, c.z)),
  );
  const m = K(Ft.sub(se));
  const x = yt(ct(Z(Re(m.negate(), Ts), K(P(ls[0], ls[1], ls[2]))), 0), 26);
  a.colorNode = T(b, P(0.1, 0.035, 0.035), d)
    .mul(zs())
    .add(ENVIRONMENT.sky.mul(x).mul(0.4));
  const g = new At(e, a);
  g.position
    .set(...i.nose)
    .add(new Y(0, 0.0003, -0.0012))
    .sub(t);
  g.rotation.x = 0.3;
  s.push(e, a);
  return g;
}
function Sn(i, t, s, e) {
  const [, n, o] = t.nose;
  const a = (l, d) =>
    new Y(...i.surface([l, d, o - 0.012], [0, 0, 1]))
      .add(new Y(0, 0, 0.00055))
      .sub(s);
  const c = n - 0.0056;
  const h = n - 0.0028;
  const r = [[0, 0.25, 0.5, 0.75, 1].map((l) => a(0, h + (c - h) * l))];
  for (const l of [1, -1]) {
    r.push(
      [0, 0.2, 0.4, 0.6, 0.8, 1].map((d) =>
        a(
          l * 0.0034 * d,
          c - Math.sin(Math.PI * d * 0.85) * 0.0007 - d * 0.0004,
        ),
      ),
    );
  }
  const u = new zt();
  u.colorNode = P(0.3, 0.15, 0.13).mul(ENVIRONMENT.sky);
  e.push(u);
  return r.map((l) => {
    const d = new Ke(new Ze(l), 12, 0.00017, 5);
    e.push(d);
    return new At(d, u);
  });
}
function Nn(i, t, s, e, n) {
  const a = [];
  const c = [];
  const h = [];
  const r = [];
  const u = [];
  let l = 77;
  const d = () => {
    l = (l * 1664525 + 1013904223) >>> 0;
    return l / 4294967296;
  };
  const b = (L, F, W, H) => {
    const $ = a.length / 3;
    const rt = Math.hypot(...F);
    const tt = F.map((st) => st / rt);
    for (let st = 0; st <= 12; st++) {
      const Q = st / 12;
      for (const nt of [-1, 1]) {
        a.push(
          L[0] + tt[0] * W * Q,
          L[1] + tt[1] * W * Q - H * Q * Q,
          L[2] + tt[2] * W * Q - H * 0.9 * Q * Q,
        );
        c.push(tt[0] * W, tt[1] * W - H * 2 * Q, tt[2] * W - H * 1.8 * Q);
        h.push(nt, Q);
        r.push(...L);
      }
      if (st > 0) {
        const nt = $ + (st - 1) * 2;
        u.push(nt, nt + 1, nt + 2, nt + 1, nt + 3, nt + 2);
      }
    }
  };
  for (const L of [1, -1]) {
    for (let F = 0; F < 4; F++) {
      for (let W = 0; W < 3; W++) {
        const H = i.surface(offsetPoint(L * 0.005, -0.0164, 0.0272), [
          L * (0.45 + W * 0.3),
          0.42 - F * 0.3,
          1 - W * 0.28,
        ]);
        const $ = 1 - Math.abs(F - 1.5) / 3;
        b(
          H,
          [
            L,
            0.26 - F * 0.19 + (d() - 0.5) * 0.08,
            0.2 - W * 0.12 + (d() - 0.5) * 0.06,
          ],
          (0.03 + W * 0.012 + d() * 0.008) * $,
          0.003 + d() * 0.004,
        );
      }
    }
    for (let F = 0; F < 2; F++) {
      const W = i.surface(KITTEN_ORIGIN, [L * (0.36 + F * 0.08), 0.34, 1]);
      b(W, [L * (0.4 + F * 0.3), 1, 0.55], 0.017 + d() * 0.007, 0.002);
    }
  }
  const m = a.length / 3;
  const x = new Float32Array(m * 4);
  const g = new Float32Array(m * 4);
  for (let L = 0; L < m; L++) {
    x[L * 4] = BONE_INDEX.head;
    g[L * 4] = 1;
  }
  const v = new Es();
  v.setAttribute("position", new wt(new Float32Array(a), 3));
  v.setAttribute("run", new wt(new Float32Array(c), 3));
  v.setAttribute("corner", new wt(new Float32Array(h), 2));
  v.setAttribute("foot", new wt(new Float32Array(r), 3));
  v.setAttribute("boneIndex", new wt(x, 4));
  v.setAttribute("boneWeight", new wt(g, 4));
  v.setIndex(u);
  const E = ot("corner", "vec2");
  const I = ot("foot", "vec3");
  const C = e.mul(0.55).mul(ks(I.x)).negate();
  const z = (L) =>
    P(
      L.x.mul(Fs(C)).add(L.z.mul(ft(C))),
      L.y,
      L.z.mul(Fs(C)).sub(L.x.mul(ft(C))),
    );
  const R = t(I.add(z(It.sub(I))), 1);
  const w = K(t(z(ot("run", "vec3")), 0));
  const k = Ft.sub(R);
  const f = K(k);
  const A = B(0.00011).mul(B(1).sub(E.y.mul(0.8)));
  const S = ct(A, ENVIRONMENT.pixel.mul(k.length()).mul(0.5));
  const M = new zt();
  M.positionNode = R.add(K(ee(w, f)).mul(E.x).mul(S));
  M.colorNode = Tt(
    P(1, 0.98, 0.94).mul(
      ENVIRONMENT.sky.mul(0.85).add(ENVIRONMENT.sunColour.mul(s(R)).mul(0.45)),
    ),
  );
  M.alphaToCoverage = true;
  M.opacityNode = Tt(T(0.8, 0.2, E.y).mul(vt(A.div(S), 0.25, 1)));
  const U = new At(v, M);
  U.frustumCulled = false;
  n.push(v, M);
  return U;
}
const pt = (i, t, s) => {
  const e = Math.min(1, Math.max(0, (s - i) / (t - i)));
  return e * e * (3 - e * 2);
};
const as = (i, t) => i + (t - i) * Math.random();
const Ce = 0.56;
const Ct = 0.62;
const Xt = 0.2;
const Qs = Xt * Ce;
const Me = Qs * Ct;
const Gs = {
  under: 0.02,
  near: 0.028,
};
const Hs = 0.8;
const Wn = 0.42;
const ke = -0.045;
const Bs = 0.42;
const Yt = {
  lasts: [0.8, 1.2],
  rate: [8.5, 10.5],
  turn: 0.15,
  roll: 0.1,
  shift: 0.0045,
};
const ve = [0.15, 0.25];
const Pn = 0.42;
const Cn = 0.34;
const On = 3.5;
const qn = 0.26;
const _n = 22;
const St = 0.18;
const Dn = 6.4;
const ze = 0.34;
const Un = 1.35;
class Spring {
  constructor(t = 0) {
    defineField(this, "speed", 0);
    this.at = t;
  }
  follow(t, s, e) {
    const n = 1 + e * 2 * s;
    const o = e * s * s;
    const a = 1 / (n + e * o);
    const c = (n * this.at + e * this.speed + e * o * t) * a;
    this.speed = (this.speed + o * (t - this.at)) * a;
    this.at = c;
    return c;
  }
  snap(t) {
    this.at = t;
    this.speed = 0;
  }
}
class Gn {
  constructor(t = {}) {
    defineField(this, "group", new As());
    defineField(this, "face", new Y(0, 0.13, 0.09));
    defineField(this, "speed", Xt);
    defineField(this, "gone", 0);
    defineField(this, "x", 0);
    defineField(this, "ahead", 0);
    defineField(this, "launched", false);
    defineField(this, "bodies", [new $t(), new $t(), new $t()]);
    defineField(this, "bones", []);
    defineField(this, "rest", []);
    defineField(this, "matrices", []);
    defineField(this, "legs", []);
    defineField(this, "owned", []);
    defineField(this, "gaze", Mt(new Rt(0, 0)));
    defineField(this, "blink", Mt(0));
    defineField(this, "wide", Mt(ze));
    defineField(this, "flare", Mt(0));
    defineField(this, "sunOn", Mt(1));
    defineField(this, "mode", "walk");
    defineField(this, "clock", 0);
    defineField(this, "since", 0);
    defineField(this, "phase", 0);
    defineField(this, "pace", Xt);
    defineField(this, "gait", 1);
    defineField(this, "heading", 0);
    defineField(this, "low", 0.017);
    defineField(this, "tip", 0.05);
    defineField(this, "back", 0);
    defineField(this, "carriage", 0.38);
    defineField(this, "keen", 0);
    defineField(this, "taut", 0);
    defineField(this, "stream", 0);
    defineField(this, "earsForward", 0);
    defineField(this, "earsOut", 0);
    defineField(this, "prey", new Y(0, 0.18, 0.3));
    defineField(this, "unseen", 9);
    defineField(this, "noticed", 0);
    defineField(this, "waited", 0);
    defineField(this, "patience", 2.4);
    defineField(this, "rested", 9);
    defineField(this, "eager", 0);
    defineField(this, "wiggleFor", 1);
    defineField(this, "wiggleRate", 10);
    defineField(this, "wiggleTurn", 0);
    defineField(this, "holdFor", 0.2);
    defineField(this, "shuffled", 0);
    defineField(this, "nextTread", 0);
    defineField(this, "treadLeft", true);
    defineField(this, "leapFrom", new Rt());
    defineField(this, "leapTo", new Rt());
    defineField(this, "leapHigh", 0.06);
    defineField(this, "aimed", false);
    defineField(this, "steady", [new Spring(), new Spring(), new Spring()]);
    defineField(this, "headYaw", new Spring());
    defineField(this, "headPitch", new Spring());
    defineField(this, "fixed", new Rt());
    defineField(this, "fixTo", new Rt());
    defineField(this, "sinceLook", 0);
    defineField(this, "nextLook", 0.6);
    defineField(this, "fresh", true);
    defineField(this, "tailEnd", new Spring());
    defineField(this, "tautening", new Spring());
    defineField(this, "streaming", new Spring());
    defineField(this, "hipsAt", new Y());
    defineField(this, "neckRest", new Y());
    defineField(this, "neckLong", 0.03);
    defineField(this, "nextBlink", 2);
    defineField(this, "blinking", -1);
    defineField(this, "nextFlick", 1.5);
    defineField(this, "flick", {
      ear: 0,
      at: -1,
    });
    const s = new xn();
    const e = Mn(s, t.fine, t.coarse);
    const n = vn(s);
    Ss.forEach((l, d) => {
      const b = ne[l];
      const m = new Qe();
      m.name = l;
      const x = new Y(...b.at);
      this.rest.push(x);
      if (b.parent < 0) {
        m.position.copy(x);
        this.group.add(m);
      } else {
        m.position.copy(x).sub(this.rest[b.parent]);
        this.bones[b.parent].add(m);
      }
      this.bones[d] = m;
      this.matrices.push(new Ee());
    });
    const o = (l, d, b, m) => {
      const x = BONE_INDEX[l];
      const g = this.rest[x];
      const v = this.rest[x + 1];
      const E = this.rest[x + 2];
      this.legs.push({
        upper: this.bones[x],
        lower: this.bones[x + 1],
        paw: this.bones[x + 2],
        parent: this.bones[BONE_INDEX[d]],
        from: g.clone().sub(this.rest[BONE_INDEX[d]]),
        upperLength: g.distanceTo(v),
        lowerLength: v.distanceTo(E),
        restUpper: v.clone().sub(g).normalize(),
        restLower: E.clone().sub(v).normalize(),
        home: E.clone(),
        beat: b,
        fore: m,
        planted: new Rt(),
        stepping: -1,
        stepFrom: new Rt(),
        stepTo: new Rt(),
        stepTime: 0.2,
        stepHigh: 0.02,
        walking: true,
        wasDown: true,
        held: 0,
        hold: 0,
      });
    };
    this.hipsAt
      .copy(this.rest[BONE_INDEX.hips])
      .sub(this.rest[BONE_INDEX.root]);
    this.neckRest
      .copy(this.rest[BONE_INDEX.head])
      .sub(this.rest[BONE_INDEX.neck]);
    this.neckLong = this.neckRest.length();
    this.neckRest.normalize();
    o("hindL", "hips", 0, false);
    o("foreL", "chest", 0.25, true);
    o("hindR", "hips", 0.5, false);
    o("foreR", "chest", 0.75, true);
    const a = Je(this.matrices, "mat4");
    const c = (l, d, b) => a.element(d.toInt()).mul(l).xyz.mul(b);
    const h = (l, d) => {
      const b = ot("boneIndex", "vec4");
      const m = ot("boneWeight", "vec4");
      const x = Ls(l, d);
      return c(x, b.x, m.x)
        .add(c(x, b.y, m.y))
        .add(c(x, b.z, m.z))
        .add(c(x, b.w, m.w));
    };
    const r = (l, d) => {
      const b = ot("bones", "vec4");
      const m = Ls(l, d);
      return c(m, b.x, b.z).add(c(m, b.y, b.w));
    };
    const u = (l) => T(0.45, 1, cs(l)).mul(this.sunOn);
    this.group.add(this.skinMesh(e, n, h, u));
    this.group.add(this.furMesh(Ln(e, n, t.hairs ?? 240000), r, u));
    this.group.add(Nn(s, h, u, this.flare, this.owned));
    Rn(
      this.bones[BONE_INDEX.head],
      this.rest[BONE_INDEX.head],
      s,
      n,
      {
        gaze: this.gaze,
        blink: this.blink,
        wide: this.wide,
      },
      this.owned,
    );
    for (const l of this.legs) {
      const d = l.beat;
      j.set(l.home.x * Hs, 0, l.home.z + (0.5 - Math.min(d, Ct) / Ct) * Me);
      this.place(j, j);
      l.planted.set(j.x, j.z);
      if (d >= Ct) {
        this.step(l, null, (1 - Ct) * Ce, l.fore ? 0.036 : 0.018);
        l.stepping = (d - Ct) / (1 - Ct);
      }
    }
    this.update(0, null, new Y(0, 0.152, 1.5));
  }
  around(t) {
    return T(
      T(ENVIRONMENT.bounce, ENVIRONMENT.sky, 0.4).mul(1.3),
      ENVIRONMENT.sky.mul(1.36),
      t.y.mul(0.5).add(0.5),
    ).mul(P(1.12, 1, 0.84));
  }
  skinMesh(t, s, e, n) {
    const o = t.position.length / 3;
    const a = new Float32Array(o * 3);
    const c = new Float32Array(o);
    for (let z = 0; z < o; z++) {
      const R = t.position.slice(z * 3, z * 3 + 3);
      const w = t.normal.slice(z * 3, z * 3 + 3);
      const k = t.ear.slice(z * 3, z * 3 + 3);
      const f = 0.42 + t.open[z] * 0.58;
      a.set(
        Pe(R, w, t.boneIndex[z * 4], k, s).map((A) => A * f),
        z * 3,
      );
      if (k[2] > 0) {
        c[z] = (1 - pt(0.72, 0.98, Math.abs(k[0]))) * (1 - pt(0.82, 1, k[1]));
        const A =
          (1 - pt(0.05, 0.6, k[1])) * (1 - pt(0.2, 0.9, Math.abs(k[0])));
        const S = [0.9 - A * 0.36, 0.43 - A * 0.24, 0.37 - A * 0.2];
        for (let M = 0; M < 3; M++) {
          a[z * 3 + M] += (S[M] - a[z * 3 + M]) * c[z];
        }
      }
    }
    const h = new Es();
    const r = (z, R, w) => h.setAttribute(z, new wt(new Float32Array(R), w));
    r("position", t.position, 3);
    r("normal", t.normal, 3);
    r("boneIndex", t.boneIndex, 4);
    r("boneWeight", t.boneWeight, 4);
    r("tint", a, 3);
    r("bare", c, 1);
    h.setIndex(t.index);
    const u = new zt();
    const l = e(It, 1);
    u.positionNode = l;
    const d = K(e(ot("normal", "vec3"), 0));
    const b = n(l);
    const m = vt(Z(d, ENVIRONMENT.sun).mul(0.6).add(0.4), 0, 1);
    const x = this.around(d);
    const g = ot("tint", "vec3")
      .mul(ENVIRONMENT.sunColour.mul(m).mul(b).add(x))
      .mul(0.6);
    const v = K(Ft.sub(l));
    const E = vt(Z(v, ENVIRONMENT.sun.negate()).mul(0.6).add(0.55), 0, 1);
    const I = ot("tint", "vec3").mul(
      x
        .mul(0.62)
        .add(
          P(1, 0.42, 0.25)
            .mul(ENVIRONMENT.sunColour)
            .mul(E.mul(E))
            .mul(b)
            .mul(0.85),
        ),
    );
    u.colorNode = Tt(T(g, I, ot("bare", "float")));
    const C = new At(h, u);
    C.frustumCulled = false;
    this.owned.push(h, u);
    return C;
  }
  furMesh(t, s, e) {
    const n = new Zs();
    n.setAttribute(
      "position",
      new wt(
        new Float32Array([-1, 0, 0, 1, 0, 0, -1, 0.55, 0, 1, 0.55, 0, 0, 1, 0]),
        3,
      ),
    );
    n.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
    const o = (st, Q, nt) =>
      n.setAttribute(st, new Le(Q.subarray(0, t.count * nt), nt));
    o("root", t.root, 3);
    o("out", t.out, 3);
    o("groom", t.groom, 3);
    o("fur", t.fur, 4);
    o("tint", t.tint, 4);
    o("bones", t.bones, 4);
    n.instanceCount = t.count;
    const a = It.x;
    const c = It.y;
    const h = ot("fur", "vec4");
    const r = s(ot("root", "vec3"), 1);
    const u = K(s(ot("out", "vec3"), 0));
    const l = K(s(ot("groom", "vec3"), 0));
    const d = K(T(l, u, h.y));
    const b = B(1).sub(vt(Xs(h.z), 0, 1));
    const m = ft(ENVIRONMENT.time.mul(2.6).add(bt(h.z).mul(40)))
      .mul(0.04)
      .mul(T(1, 3, b));
    const x = l
      .mul(0.6)
      .sub(u.mul(0.22))
      .mul(T(1, 0.35, b))
      .add(P(m, T(-0.28, -0.12, b), m.mul(0.5)));
    const g = r.add(
      d
        .mul(c)
        .add(x.mul(c.mul(c).mul(0.5)))
        .mul(h.x),
    );
    const v = K(d.add(x.mul(c)));
    const E = Ft.sub(g);
    const I = K(E);
    const C = h.w.mul(B(1).sub(c.mul(0.75)));
    const z = ct(C, ENVIRONMENT.pixel.mul(E.length()).mul(0.5));
    const R = new zt();
    R.positionNode = g.add(K(ee(v, I)).mul(a).mul(z));
    const w = e(r);
    const k = Z(u, ENVIRONMENT.sun);
    const f = Z(v, ENVIRONMENT.sun);
    const A = vt(k.mul(0.6).add(0.4), 0, 1).mul(
      T(1, Ks(ct(B(1).sub(f.mul(f)), 0)), 0.4),
    );
    const S = K(ENVIRONMENT.sun.add(I));
    const M = Z(v, S).sub(0.06);
    const U = yt(Ks(ct(B(1).sub(M.mul(M)), 0)), 30)
      .mul(O(-0.1, 0.5, k))
      .mul(0.09);
    const L = ot("tint", "vec4");
    const F = L.xyz;
    const W = T(
      F.mul(0.92),
      T(F, P(Ot[0], Ot[1], Ot[2]), L.w),
      O(0.25, 1, c),
    ).mul(
      T(
        T(1, T(0.82, 0.5, O(0.002, 0.008, h.x)), Xs(h.z).div(4)),
        1,
        O(0, 0.7, c),
      ),
    );
    const H = yt(B(1).sub(Ht(Z(u, I))), 2.4);
    const $ = vt(Z(I, ENVIRONMENT.sun.negate()).mul(0.5).add(0.55), 0, 1);
    const rt = ENVIRONMENT.sunColour
      .mul(ct(H, b.mul(0.4)))
      .mul($.mul($))
      .mul(O(-0.45, 0.3, k))
      .mul(w)
      .mul(c.mul(0.7).add(0.3))
      .mul(Dn);
    R.colorNode = Tt(
      W.mul(ENVIRONMENT.sunColour.mul(A).mul(w).add(this.around(u)))
        .add(ENVIRONMENT.sunColour.mul(U).mul(w))
        .add(T(W, P(1, 1, 1), 0.6).mul(rt)),
    );
    R.alphaToCoverage = true;
    R.opacityNode = Tt(
      T(1, T(0.3, 0.5, b), O(0.35, 1, c)).mul(T(1, vt(C.div(z), 0.45, 1), b)),
    );
    const tt = new At(n, R);
    tt.frustumCulled = false;
    this.owned.push(n, R);
    return tt;
  }
  pounce() {
    if (this.mode !== "walk" && this.mode !== "stalk") {
      return false;
    } else {
      this.eager = 1.5;
      return true;
    }
  }
  get pouncing() {
    return this.mode !== "walk" && this.mode !== "stalk";
  }
  place(t, s) {
    const e = Math.cos(this.heading);
    const n = Math.sin(this.heading);
    const o = t.x;
    const a = t.z - ke;
    return s.set(this.x + o * e + a * n, t.y, this.ahead + ke + a * e - o * n);
  }
  landing(t, s, e, n) {
    this.place(j.set(t.home.x * Hs, 0, t.home.z + s), j);
    const o = this.pace * e;
    return n.set(
      j.x + Math.sin(this.heading) * o,
      j.z + this.gone + Math.cos(this.heading) * o,
    );
  }
  step(t, s, e, n) {
    if (t.stepping >= 0) {
      const o = t.stepping;
      const a = o * o * (3 - o * 2);
      if (a > 0.9) {
        return false;
      } else {
        if (s) {
          t.stepFrom
            .lerp(t.stepTo, a)
            .addScaledVector(s, -a)
            .divideScalar(1 - a);
          t.stepTo.copy(s);
        }
        t.walking = s === null;
        return true;
      }
    }
    t.walking = s === null;
    if (s) {
      t.stepTo.copy(s);
    }
    t.stepFrom.copy(t.planted);
    t.stepping = 0;
    t.stepTime = e;
    t.stepHigh = n;
    return true;
  }
  crouch() {
    this.mode = "coil";
    this.since = 0;
    this.eager = 0;
    this.wiggleFor = as(Yt.lasts[0], Yt.lasts[1]);
    this.wiggleRate = as(Yt.rate[0], Yt.rate[1]);
    this.wiggleTurn = 0;
    this.holdFor = as(ve[0], ve[1]);
    this.shuffled = 0;
    this.nextTread = 0;
  }
  shuffle(t) {
    const s = this.legs[t];
    this.place(
      j.set(
        s.home.x * (s.fore ? 0.55 : 1.12),
        0,
        s.home.z + (s.fore ? 0.002 : 0.014),
      ),
      j,
    );
    if (
      this.step(s, Lt.set(j.x, j.z + this.gone), 0.15, s.fore ? 0.016 : 0.011)
    ) {
      if (t === this.legs.length - 1) {
        s.hold = 0.012;
      }
      return true;
    } else {
      return false;
    }
  }
  tread() {
    const t = this.legs[this.treadLeft ? 0 : 2];
    this.treadLeft = !this.treadLeft;
    if (!(t.stepping >= 0)) {
      Lt.copy(t.planted);
      Lt.x += (Math.random() - 0.5) * 0.004;
      Lt.y += (Math.random() - 0.5) * 0.004;
      this.step(t, Lt, 0.13, 0.0065);
    }
  }
  launch() {
    this.mode = "leap";
    this.since = 0;
    this.launched = true;
    this.aimed = false;
    const t = this.prey.x - this.face.x;
    const s = this.prey.z - this.face.z;
    const e = V.clamp(Math.hypot(t, s) - 0.01, 0.07, 0.16);
    const n = V.clamp(
      Math.atan2(t, Math.max(0.02, s)),
      this.heading - 0.3,
      this.heading + 0.3,
    );
    this.leapFrom.set(this.x, this.ahead);
    this.leapTo.set(
      V.clamp(this.x + Math.sin(n) * e, -0.11, 0.11),
      this.ahead + Math.cos(n) * e,
    );
    this.leapHigh = V.clamp(this.prey.y - 0.07, 0.05, 0.1);
    this.x = this.leapTo.x;
    this.ahead = this.leapTo.y;
    for (const o of this.legs) {
      this.place(
        j.set(o.home.x * Hs, 0, o.home.z + (o.fore ? 0.03 : 0.012)),
        j,
      );
      o.stepTo.set(j.x, j.z + this.gone);
      o.stepping = -1;
      o.hold = 0;
    }
    this.x = this.leapFrom.x;
    this.ahead = this.leapFrom.y;
  }
  update(t, s, e, n = 1) {
    this.sunOn.value = n;
    this.launched = false;
    if (this.mode === "freeze") {
      this.since += t;
      if (this.since < this.holdFor) {
        return;
      }
      this.launch();
    }
    this.clock += t;
    this.since += t;
    this.rested += t;
    this.eager = Math.max(0, this.eager - t);
    const { bones: o } = this;
    const a = (p) => 1 - Math.exp(-t * p);
    const c = (p, G, _) => p + (G - p) * a(_);
    if (s) {
      this.prey.copy(s);
      this.unseen = 0;
    } else {
      this.unseen += t;
    }
    const h = s !== null;
    const r = {
      pace: Xt,
      low: 0.017,
      tip: 0.05,
      back: 0,
      carriage: 0.38,
      keen: 0,
      taut: 0,
      stream: 0,
      earsForward: 0,
      earsOut: 0,
      quick: 6,
    };
    let u = 0;
    let l = 0;
    let d = 0;
    let b = 0;
    let m = 0;
    let x = 0;
    let g = 0;
    if (this.mode === "walk") {
      this.noticed = h ? this.noticed + t : 0;
      if (h && (this.noticed > 0.3 || this.eager > 0)) {
        this.mode = "stalk";
        this.since = 0;
        this.waited = 0;
        this.patience = as(1.5, 3.2);
      }
    }
    if (this.mode === "stalk") {
      r.pace = Xt * Wn;
      r.low = 0.026;
      r.tip = 0.1;
      r.carriage = 0.22;
      r.keen = 0.25;
      r.earsForward = 0.12;
      const p = Math.hypot(
        this.prey.x - this.face.x,
        this.prey.z - this.face.z,
      );
      if (h && p < 0.36 && this.prey.y < 0.36) {
        this.waited += t;
      }
      if (
        h &&
        (this.eager > 0 || (this.waited > this.patience && this.rested > 3.5))
      ) {
        this.crouch();
      } else if (this.unseen > 1.4) {
        this.mode = "walk";
        this.since = 0;
      }
    }
    if (this.mode === "coil") {
      const p = this.since;
      r.pace = 0;
      r.low = 0.031;
      r.tip = 0.2;
      r.back = 0.014;
      r.carriage = 0.14;
      r.keen = 0.25;
      r.earsForward = 0.12;
      r.taut = pt(0, Bs, p);
      r.quick = 7;
      while (
        this.shuffled < 4 &&
        p > 0.03 + this.shuffled * 0.085 &&
        this.shuffle(this.shuffled)
      ) {
        this.shuffled++;
      }
      const G = (p - Bs) / this.wiggleFor;
      if (G > 0) {
        const _ = pt(0, 0.5, G);
        r.keen = 0.25 + _ * 0.75;
        r.earsForward = 0.12 + _ * 0.24;
        r.earsOut = _ * 0.2;
        const X = Math.sin(this.wiggleTurn);
        this.wiggleTurn +=
          Math.PI * 2 * this.wiggleRate * (1 + Math.min(1, G) * 0.2) * t;
        const mt = Math.sin(this.wiggleTurn);
        if (G >= 1 && X * mt <= 0) {
          this.mode = "freeze";
          this.since = 0;
        } else {
          const xt = pt(0, 0.4, G);
          u = mt * xt;
          l = mt * xt;
          if (p > this.nextTread && xt > 0.3 && G < 1 - 0.15 / this.wiggleFor) {
            this.tread();
            this.nextTread = p + 0.16;
          }
        }
        const kt = Math.sin(Math.PI * 2 * On * (p - Bs));
        d = -Math.sign(kt);
      }
    }
    if (this.mode === "leap") {
      const p = Math.min(1, this.since / Pn);
      const G =
        p < St
          ? (p * p) / (St * 2 * (1 - St / 2))
          : (p - St / 2) / (1 - St / 2);
      this.x = V.lerp(this.leapFrom.x, this.leapTo.x, G);
      this.ahead = V.lerp(this.leapFrom.y, this.leapTo.y, G);
      const _ = V.clamp((p - St / 2) / (1 - St / 2), 0, 1);
      b = this.leapHigh * 4 * _ * (1 - _);
      r.pace = 0;
      r.low = 0;
      r.tip = V.lerp(-0.5, 0.42, pt(0.08, 0.95, p));
      r.carriage = 0.36;
      r.keen = 1;
      r.stream = pt(0.1, 0.35, p);
      r.earsForward = -0.3;
      r.quick = 26;
      x = pt(0, St, p) * (1 - pt(0.64, 0.96, p));
      g = pt(St, St + 0.18, p) * (1 - pt(0.7, 1, p));
      if (p >= 0.5 && !this.aimed) {
        this.aimed = true;
        for (const X of this.legs) {
          X.planted.copy(X.stepTo);
        }
      }
      if (p >= 1) {
        this.mode = "land";
        this.since = 0;
        this.rested = 0;
        this.phase = 0;
        for (const X of this.legs) {
          X.wasDown = true;
        }
      }
    }
    if (this.mode === "land") {
      const p = Math.min(1, this.since / Cn);
      r.pace = 0;
      r.low = 0.017;
      r.tip = 0.05 + (1 - pt(0, 0.6, p)) * 0.4;
      r.keen = 0.5;
      r.stream = (1 - p) * 0.5;
      r.quick = 14;
      m = Math.sin(Math.PI * Math.min(1, p * 1.15)) * 0.02;
      if (p >= 1) {
        this.mode = h ? "stalk" : "walk";
        this.since = 0;
        this.waited = 0;
        this.patience = as(2.2, 4);
      }
    }
    this.pace = c(this.pace, r.pace, r.pace > this.pace ? 3 : 9);
    this.gait = c(this.gait, Math.min(1, this.pace / Xt), 6);
    this.low = c(this.low, r.low, r.quick);
    this.tip = c(this.tip, r.tip, r.quick);
    this.back = c(this.back, r.back, r.quick);
    this.carriage = c(this.carriage, r.carriage, r.quick);
    this.keen = c(this.keen, r.keen, 10);
    this.taut = this.tautening.follow(r.taut, 11, t);
    this.stream = this.streaming.follow(r.stream, 13, t);
    this.earsForward = c(this.earsForward, r.earsForward, 12);
    this.earsOut = c(this.earsOut, r.earsOut, 12);
    if (this.mode !== "leap") {
      let p = this.heading;
      if (this.mode === "walk") {
        p =
          Math.sin(this.clock * 0.55 + 1) * 0.2 +
          Math.sin(this.clock * 1.37) * 0.06 -
          this.x * 3.2;
      } else if (this.mode === "stalk" || this.mode === "coil") {
        p =
          Math.atan2(
            this.prey.x - this.x,
            Math.max(0.06, this.prey.z - this.ahead),
          ) * 0.85;
        if (p * this.x > 0) {
          p *= 1 - pt(0.05, 0.1, Math.abs(this.x));
        }
      }
      this.heading = c(
        this.heading,
        V.clamp(p, -0.5, 0.5),
        this.mode === "coil" ? 3 : 1.4,
      );
      const G = this.pace * t;
      this.x = V.clamp(this.x + Math.sin(this.heading) * G, -0.12, 0.12);
      const _ = this.mode === "coil" ? 0 : this.ahead * a(2.2);
      this.ahead -= _;
      this.gone += Math.cos(this.heading) * G + _;
    }
    this.speed = this.pace * Math.cos(this.heading);
    this.phase = (this.phase + (this.pace / Qs) * t) % 1;
    const { gait: v } = this;
    const E = this.phase * Math.PI * 2;
    const I = Math.cos(this.heading);
    const C = Math.sin(this.heading);
    const z = o[BONE_INDEX.root];
    this.place(this.rest[BONE_INDEX.root], z.position);
    const R = Math.sin(E) * 0.0028 * v;
    z.position.x += R * I - this.back * C;
    z.position.z += -R * C - this.back * I;
    z.position.y += -this.low + Math.cos(E * 2) * 0.0014 * v - m + b;
    z.rotation.set(
      this.tip,
      this.heading + Math.sin(E + 1) * 0.03 * v,
      Math.sin(E) * 0.028 * v,
      "YXZ",
    );
    const w = o[BONE_INDEX.hips];
    const k = Math.sin(E) * -0.07 * v;
    Nt.setFromEuler(ms.set(-this.tip * 0.25, k, 0, "XYZ"));
    w.quaternion.setFromEuler(
      ms.set(-this.tip * 0.25, k + Yt.turn * u, Yt.roll * l, "XYZ"),
    );
    w.position.copy(this.hipsAt);
    w.position.x -= Yt.shift * u;
    Te.copy(w.quaternion).invert().multiply(Nt);
    o[BONE_INDEX.spine].rotation.set(0, Math.sin(E) * 0.03 * v, 0);
    o[BONE_INDEX.chest].rotation.set(this.tip * 0.2, Math.sin(E) * 0.04 * v, 0);
    this.group.updateMatrixWorld(true);
    const f = this.mode === "walk" || this.mode === "stalk";
    const A = V.clamp(((1 - Ct) * Qs) / Math.max(this.pace, 0.001), 0.16, 0.5);
    for (const p of this.legs) {
      const G = (this.phase + p.beat) % 1 < Ct;
      if (f && this.pace > 0.015 && p.stepping < 0) {
        this.landing(p, 0, 0, Lt);
        if ((!G && p.wasDown) || Lt.distanceTo(p.planted) > 0.075) {
          this.step(p, null, A, p.fore ? 0.042 : 0.018);
        }
      }
      p.wasDown = G;
      if (p.stepping >= 0) {
        p.stepping += t / p.stepTime;
        if (p.walking) {
          this.landing(
            p,
            (Me / 2) * Math.min(1, this.pace / (Xt * 0.3)),
            Math.max(0, 1 - p.stepping) * p.stepTime,
            p.stepTo,
          );
        }
        if (p.stepping >= 1) {
          p.planted.copy(p.stepTo);
          p.stepping = -1;
        }
      }
      p.held = c(p.held, p.hold, 14);
      let _ = 0;
      if (p.stepping >= 0) {
        const xt = p.stepping;
        Lt.lerpVectors(p.stepFrom, p.stepTo, xt * xt * (3 - xt * 2));
        _ = Math.sin(Math.PI * xt ** 1.3) ** 1.1;
      } else {
        Lt.copy(p.planted);
      }
      jt.set(Lt.x, p.home.y + _ * p.stepHigh + p.held, Lt.y - this.gone);
      j.copy(p.from);
      p.parent.localToWorld(j);
      jt.y = Math.min(jt.y, Math.max(p.home.y, j.y - Gs.under));
      lt.copy(jt).sub(j);
      const X = lt.length();
      if (X < Gs.near && X > 0.00001) {
        jt.copy(j).addScaledVector(lt, Gs.near / X);
      }
      let mt =
        _ * Math.min(1, p.stepHigh / 0.03) * (p.fore ? 0.95 : 0.5) +
        p.held * 55;
      const kt = p.fore ? x : g;
      if (kt > 0) {
        j.copy(p.from).add(
          p.fore ? lt.set(0, -0.05, 0.05) : lt.set(0, -0.058, -0.05),
        );
        p.parent.localToWorld(j);
        jt.lerp(j, kt);
        mt = V.lerp(mt, p.fore ? -0.5 : 0.9, kt);
      }
      this.reach(p, jt, mt);
    }
    const S = this.mode === "walk" ? e : this.prey;
    const M = o[BONE_INDEX.neck];
    const U = o[BONE_INDEX.head];
    o[BONE_INDEX.chest].getWorldQuaternion(Nt);
    M.getWorldPosition(ys);
    if (this.fresh) {
      ds.copy(this.neckRest).multiplyScalar(this.neckLong).add(ys);
    } else {
      ds.set(this.steady[0].at, this.steady[1].at, this.steady[2].at);
    }
    lt.copy(S).sub(ds);
    const L =
      this.heading +
      V.clamp(Math.atan2(lt.x, lt.z) - this.heading, -1.15, 1.15);
    const F = V.clamp(
      Math.atan2(lt.y, Math.sqrt(lt.x * lt.x + lt.z * lt.z)),
      -0.55,
      0.85,
    );
    const W = this.mode === "walk" ? 5.5 : this.mode === "leap" ? 14 : 10;
    if (this.fresh) {
      this.headYaw.snap(L);
      this.headPitch.snap(F);
    }
    const H = this.headYaw.follow(L, W, t);
    const $ = this.headPitch.follow(F, W, t);
    const rt = this.heading + (H - this.heading) * 0.35;
    const tt = this.carriage + $ * 0.15;
    ds.set(
      Math.sin(rt) * Math.cos(tt),
      Math.sin(tt),
      Math.cos(rt) * Math.cos(tt),
    )
      .multiplyScalar(this.neckLong)
      .add(ys);
    const st = this.mode === "leap" || this.mode === "land" ? 60 : 9;
    this.steady.forEach((p, G) => {
      const _ = ds.getComponent(G);
      if (this.fresh) {
        p.snap(_);
      } else {
        p.follow(_, st, t);
      }
    });
    Ys.set(this.steady[0].at, this.steady[1].at, this.steady[2].at)
      .sub(ys)
      .normalize()
      .applyQuaternion(is.copy(Nt).invert());
    M.quaternion.setFromUnitVectors(this.neckRest, Ys);
    is.setFromEuler(ms.set(-$, H, -(H - this.heading) * 0.14, "YXZ"));
    U.quaternion.copy(Nt).multiply(M.quaternion).invert().multiply(is);
    this.sinceLook += t;
    const Q = Math.atan2(lt.x, lt.z);
    const nt = Math.atan2(lt.y, Math.sqrt(lt.x * lt.x + lt.z * lt.z));
    if (
      (Math.hypot(Q - this.fixTo.x, nt - this.fixTo.y) > 0.035 &&
        this.sinceLook > 0.09) ||
      this.sinceLook > this.nextLook
    ) {
      this.fixTo.set(Q, nt);
      this.sinceLook = 0;
      this.nextLook = as(0.4, 1.2);
    }
    this.fixed.lerp(this.fixTo, this.fresh ? 1 : a(70));
    this.gaze.value.set(
      V.clamp((this.fixed.x - H) * 0.62 + (H - this.heading) * 0.1, -0.2, 0.2),
      V.clamp((this.fixed.y - $) * 0.62 + $ * 0.08, -0.14, 0.16),
    );
    this.wide.value = c(
      this.wide.value,
      this.mode === "leap"
        ? 0.82
        : this.mode === "land"
          ? 0.6
          : ze * (1 + (Un - 1) * pt(0.25, 1, this.keen)),
      9,
    );
    this.flare.value = this.keen;
    if (this.blinking < 0 && this.clock > this.nextBlink) {
      if (f || this.mode === "land") {
        this.blinking = 0;
      } else {
        this.nextBlink = this.clock + 0.5;
      }
    }
    if (this.blinking >= 0) {
      this.blinking += t / 0.17;
      this.blink.value = Math.sin(Math.PI * Math.min(1, this.blinking)) ** 0.7;
      if (this.blinking >= 1) {
        this.blinking = -1;
        this.blink.value = 0;
        this.nextBlink = this.clock + 2.2 + Math.random() * 4;
      }
    }
    if (this.clock > this.nextFlick) {
      if (f) {
        this.flick = {
          ear: Math.random() < 0.5 ? 0 : 1,
          at: this.clock,
        };
      }
      this.nextFlick = this.clock + 1.2 + Math.random() * 3.5;
    }
    [BONE_INDEX.earL, BONE_INDEX.earR].forEach((p, G) => {
      const _ = G === 0 ? 1 : -1;
      const X = this.clock - this.flick.at;
      const mt =
        this.flick.ear === G && X < 0.22 ? Math.sin((Math.PI * X) / 0.22) : 0;
      o[p].rotation.set(
        this.earsForward,
        _ * (mt * 0.5 - Math.max(0, this.earsForward)) +
          (H - this.heading) * 0.12,
        -_ * (mt * 0.2 + this.earsOut),
      );
    });
    const et = this.tailEnd.follow(
      Math.sin(this.clock * 9) * 0.1 * this.keen * (1 - this.taut) +
        qn * d * this.taut,
      _n,
      t,
    );
    for (let p = 0; p < dt; p++) {
      const G = p / (dt - 1);
      const _ = G * 2.8;
      const X = pt(0.5, 1, G);
      const mt =
        (Math.sin(this.clock * 1.4 - _) * 0.034 * (0.6 + G) +
          Math.sin(E - _) * 0.022 * v) *
        (1 - this.taut);
      const kt = X * -0.3 * X * (1 - this.taut * 0.55) * (1 - this.stream);
      const xt = p >= dt - 2 ? et : p === dt - 3 ? et * 0.4 : 0;
      const Jt = o[pn[p]];
      Jt.quaternion.setFromEuler(
        ms.set(
          (p === 0 ? -1 : -0.075) * this.stream -
            (p === 0 ? this.tip * 0.8 : 0) +
            X * 0.03,
          0,
          mt + kt + xt,
          "XYZ",
        ),
      );
      if (p === 0) {
        Jt.quaternion.premultiply(Te);
      }
    }
    this.group.updateMatrixWorld(true);
    for (let p = 0; p < o.length; p++) {
      this.matrices[p]
        .copy(o[p].matrixWorld)
        .multiply(
          Vn.makeTranslation(-this.rest[p].x, -this.rest[p].y, -this.rest[p].z),
        );
    }
    this.face.set(0, 0.009, 0.05).applyMatrix4(U.matrixWorld);
    const ht = (p, G, _, X) => {
      j.set(..._).applyMatrix4(o[G].matrixWorld);
      p.set(j.x, j.y, j.z, X);
    };
    ht(this.bodies[0], BONE_INDEX.head, [0, 0.012, 0.02], 0.036);
    ht(this.bodies[1], BONE_INDEX.chest, [0, 0, 0], 0.036);
    ht(this.bodies[2], BONE_INDEX.hips, [0, 0, -0.005], 0.036);
    this.fresh = false;
  }
  reach(t, s, e) {
    const n = t.parent.worldToLocal(Hn.copy(s)).sub(t.from);
    const { upperLength: o, lowerLength: a } = t;
    const c = V.clamp(n.length(), Math.abs(o - a) + 0.0001, o + a - 0.0001);
    n.normalize();
    const h = (o * o + c * c - a * a) / (o * 2 * c);
    const r = Vs.set(0, -n.z, n.y);
    if (r.lengthSq() < 1e-8) {
      r.set(0, 0, -1);
    } else {
      r.normalize();
    }
    const u = Ys.copy(n)
      .multiplyScalar(h)
      .addScaledVector(r, Math.sqrt(Math.max(0, 1 - h * h)));
    const l = Bn.copy(n).multiplyScalar(c).addScaledVector(u, -o).normalize();
    Nt.setFromUnitVectors(t.restUpper, u);
    t.upper.quaternion.copy(Nt);
    Vs.copy(t.restLower).applyQuaternion(Nt);
    is.setFromUnitVectors(Vs, l).multiply(Nt);
    t.lower.quaternion.copy(Nt).invert().multiply(is);
    Ae.setFromEuler(ms.set(e, 0, 0, "XYZ"));
    t.paw.quaternion.copy(is).invert().multiply(Ae);
  }
  dispose() {
    for (const t of this.owned) {
      t.dispose();
    }
  }
}
const j = new Y();
const lt = new Y();
const Hn = new Y();
const Vs = new Y();
const Ys = new Y();
const Bn = new Y();
const jt = new Y();
const ys = new Y();
const ds = new Y();
const Lt = new Rt();
const Vn = new Ee();
const Nt = new Is();
const is = new Is();
const Ae = new Is();
const Te = new Is();
const ms = new tn();
const rs = cn();
const Yn = rs ? 1.25 : 1.5;
const Js = 14.5;
const jn = 120;
const Xn = "#3a6a2a";
const APERTURE_PRESETS = [
  {
    name: "f/1.4",
    aperture: 0.067,
  },
  {
    name: "f/2",
    aperture: 0.047,
  },
  {
    name: "f/4",
    aperture: 0.0235,
  },
  {
    name: "f/8",
    aperture: 0.0118,
  },
];
const Oe = 1;
const Kn = {
  strength: 0.26,
};
const COLOR_GRADE = {
  contrast: 1.16,
  about: 0.5,
  cool: P(0.84, 1, 1.06),
  crush: 0.86,
  shadowsBelow: 0.42,
  warm: P(1.07, 1, 0.88),
  lightsAbove: 0.7,
};
const Zt = new rn(rs ? 28 : 40);
Zt.beyond.value = 30;
const Zn = (i) => {
  const t = Zt.picture(i);
  const s = sn(i.getTextureNode("output"), Kn.strength, 0.6, 1.9);
  const e = T(1, 0.66, O(0.3, 1, ps(en.sub(0.5)).mul(1.35)));
  const n = yt(
    ct(t.rgb.add(s.rgb).mul(e), 0).div(COLOR_GRADE.about),
    P(COLOR_GRADE.contrast, COLOR_GRADE.contrast, COLOR_GRADE.contrast),
  ).mul(COLOR_GRADE.about);
  const o = Z(n, P(0.2126, 0.7152, 0.0722));
  const a = O(COLOR_GRADE.shadowsBelow, 0.02, o);
  const c = O(COLOR_GRADE.lightsAbove, 2.6, o);
  return Ls(
    n
      .mul(T(P(1, 1, 1), COLOR_GRADE.cool, a))
      .mul(T(1, COLOR_GRADE.crush, a.mul(a)))
      .mul(T(P(1, 1, 1), COLOR_GRADE.warm, c)),
    1,
  );
};
const $n =
  typeof matchMedia !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;
const js = new Y(0, 0.148, 1.5);
const xs = new Y(0, 0.125, 0.09);
const Qn = 0.03;
const Jn = 6;
const to = 0.44;
class so {
  constructor(t, s) {
    defineField(this, "garden");
    defineField(this, "kitten");
    defineField(this, "butterfly");
    defineField(this, "lead", new Y(-0.6, 0.5, 0.05));
    defineField(this, "about", false);
    defineField(this, "idle", 0);
    defineField(this, "face", xs.clone());
    defineField(this, "removers", []);
    defineField(this, "stop");
    defineField(this, "pointer", new Rt(0, 0));
    defineField(this, "sway", new Rt(0, 0));
    defineField(this, "aperture", APERTURE_PRESETS[Oe].aperture);
    defineField(this, "clock", 0);
    defineField(this, "hold", null);
    defineField(this, "rate", 1);
    defineField(this, "watching", null);
    this.stage = t;
    const { scene: e, canvas: n } = t;
    this.garden = new dn({
      lens: Zt,
      lite: rs,
    });
    e.add(this.garden.group);
    this.kitten = new Gn({
      hairs: rs ? 90000 : 240000,
      fine: rs ? 0.0016 : 0.00125,
      coarse: rs ? 0.003 : 0.0025,
    });
    e.add(this.kitten.group);
    this.butterfly = new hn();
    e.add(this.butterfly.group);
    this.listen(n);
    this.stop = t.onFrame((o) => this.frame(o));
    s.onReady();
  }
  studio(t, s, e = 20) {
    this.garden.group.visible = false;
    this.butterfly.group.visible = false;
    this.aperture = 0.0001;
    this.hold = {
      eye: new Y(...t),
      at: new Y(...s),
      fov: e,
    };
    this.watching = new Y(0, 0.16, 1.5);
  }
  setStop(t) {
    this.aperture = APERTURE_PRESETS[t].aperture;
  }
  listen(t) {
    const s = (o, a, c) => {
      o.addEventListener(a, c);
      this.removers.push(() => o.removeEventListener(a, c));
    };
    const e = (o) => {
      const a = t.getBoundingClientRect();
      this.pointer.set(
        V.clamp(((o.clientX - a.left) / a.width) * 2 - 1, -1, 1),
        V.clamp(1 - ((o.clientY - a.top) / a.height) * 2, -1, 1),
      );
      if (this.about) {
        this.idle = 0;
      }
    };
    s(window, "pointermove", e);
    let n = null;
    s(t, "pointerdown", (o) => {
      e(o);
      if (o.pointerType === "mouse") {
        if (o.button === 0) {
          this.press();
        }
      } else {
        n = {
          x: o.clientX,
          y: o.clientY,
          at: performance.now(),
        };
      }
    });
    s(window, "pointerup", (o) => {
      if (!n) {
        return;
      }
      const a =
        performance.now() - n.at < 350 &&
        Math.hypot(o.clientX - n.x, o.clientY - n.y) < 14;
      n = null;
      if (a) {
        this.press();
      }
    });
    s(window, "keydown", (o) => {
      if (
        o.code === "Space" &&
        !o.repeat &&
        (!(o.target instanceof HTMLElement) ||
          !o.target.closest("button, a, input"))
      ) {
        o.preventDefault();
        this.press();
      }
    });
  }
  press() {
    if (this.about) {
      this.pounce();
    } else {
      this.about = true;
      this.idle = 0;
    }
  }
  pounce() {
    this.idle = 0;
    this.kitten.pounce();
  }
  frame(t) {
    const { camera: s, renderer: e } = this.stage;
    t *= this.rate;
    this.clock += t;
    ENVIRONMENT.time.value = this.clock;
    this.idle += t;
    if (this.idle >= Jn) {
      this.about = false;
    }
    const { kitten: n, garden: o, butterfly: a } = this;
    if (this.about) {
      this.lead.set(
        this.pointer.x * 0.22 + n.x * 0.5,
        V.clamp(0.17 + this.pointer.y * 0.13, 0.07, 0.3),
        0.17 + n.ahead,
      );
    } else {
      this.lead.set(a.at.x < 0 ? -0.62 : 0.62, 0.5, 0.05);
    }
    a.update(t, this.lead);
    const c = !this.watching && a.at.distanceTo(n.face) < to;
    n.update(t, c ? a.at : null, this.watching ?? s.position);
    if (n.launched) {
      a.flee();
      this.about = false;
    }
    ENVIRONMENT.walked.value = n.gone;
    o.press.value.set(n.x, -0.02 + n.ahead, 0.045, 0.12);
    n.bodies.forEach((r, u) => o.bodies[u].value.copy(r));
    this.face.lerp(n.face, 1 - Math.exp(-t * 6));
    const h = 1 - Math.exp(-t * 3);
    if (!$n) {
      this.sway.lerp(this.pointer, h);
    }
    if (this.hold) {
      s.position.copy(this.hold.eye);
      s.lookAt(this.hold.at);
      s.fov = this.hold.fov ?? Js;
    } else {
      const r = this.face.y - xs.y;
      s.position.set(
        js.x + this.sway.x * 0.075 + this.face.x * 0.5,
        js.y + this.sway.y * 0.028 + r * 0.35,
        js.z,
      );
      s.lookAt(this.face.x * 0.8, xs.y + Qn + r * 0.6, xs.z + n.ahead * 0.5);
      const u = Math.max(1, (1.35 / s.aspect) ** 0.6);
      s.fov = V.radToDeg(Math.atan(Math.tan((Js * Math.PI) / 360) * u)) * 2;
    }
    s.updateProjectionMatrix();
    Zt.focus.value = s.position.distanceTo(this.face);
    Zt.aperture.value = V.lerp(
      Zt.aperture.value,
      this.aperture,
      1 - Math.exp(-t * 5),
    );
    Zt.follow(s, e.domElement.height);
    ENVIRONMENT.pixel.value =
      (Math.tan((s.fov * Math.PI) / 360) * 2) /
      Math.max(1, e.domElement.height);
  }
  dispose() {
    this.stop();
    for (const t of this.removers) {
      t();
    }
    this.garden.dispose();
    this.kitten.dispose();
    this.butterfly.dispose();
  }
}
const KITTEN_HINTS = [
  {
    keys: ["click", "or", "Space"],
    touch: ["tap"],
    does: "Call the butterfly, then pounce",
  },
  {
    keys: ["move"],
    touch: ["swipe"],
    does: "Lead it about",
  },
];
const APERTURE_NAMES = APERTURE_PRESETS.map((i) => i.name);
function KittenApp() {
  const i = Ps.useRef(null);
  const [t, s] = Ps.useState(false);
  const [e, n] = Ps.useState(Oe);
  const { mount: o, error: a } = nn(
    {
      background: Xn,
      fov: Js,
      far: jn,
      post: Zn,
      exposure: 0.86,
      maxPixelRatio: Yn,
    },
    (c) => {
      const h = new so(c, {
        onReady: () => s(true),
      });
      i.current = h;
      return () => {
        h.dispose();
        i.current = null;
      };
    },
  );
  return ue.jsx(on, {
    slug: "kitten",
    stage: o,
    error: a,
    loading: t ? null : "Growing the grass",
    controls: KITTEN_HINTS,
    quiet: true,
    dockLabel: "The lens",
    dock: ue.jsx(an, {
      label: "Lens",
      options: APERTURE_NAMES,
      value: e,
      onChange: (c) => {
        var h;
        n(c);
        if ((h = i.current) != null) {
          h.setStop(c);
        }
      },
    }),
  });
}
export { KittenApp as default };
