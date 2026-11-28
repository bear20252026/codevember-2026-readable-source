/*
 * Codevember 2026 · Fractal Voids · semantic naming layer
 * Original production module: index-kK3pWuF_.js
 * Original SHA-256: 906ba9d0d1cf18b2785fdc75587e1edcab5a595cf09d7d5c2397ac422deda379
 * This is NOT a reconstruction. It is the published build, deobfuscated,
 * formatted and given 10 top-level aliases.
 * Local compiler names remain. No business logic, numeric data, strings,
 * asset URLs, statement order or rendering code was changed.
 * Byte-for-byte original: originals/index-kK3pWuF_.js.
 */
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = (m.f ||= [
    "assets/panel-BN19C9a2.js",
    "assets/panel-CekO1Wok.js",
    "assets/values-BVj0PxuC.js",
    "assets/panel-BSmx9Qao.css",
    "assets/codevember-DZnWM2p0.js",
    "assets/codevember-BYR8F-_s.css",
    "assets/device-BjAlnH9D.js",
    "assets/lens-BuN8v8Zo.js",
    "assets/three.module-DuJ7aB0h.js",
  ]),
) => i.map((i) => d[i]);
var Ms = Object.defineProperty;
var Ss = (l, t, s) =>
  t in l
    ? Ms(l, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: s,
      })
    : (l[t] = s);
var defineField = (l, t, s) => Ss(l, typeof t != "symbol" ? t + "" : t, s);
import {
  u,
  a6 as y,
  a_ as St,
  U as pt,
  o as ct,
  l as ss,
  m as E,
  F as G,
  v as V,
  i as L,
  a5 as bs,
  as as Q,
  ak as J,
  g as H,
  x as U,
  n as es,
  q as mt,
  aM as dt,
  aq as ft,
  C as W,
  ar as zs,
  y as Z,
  p as at,
  ab as is,
  A as xt,
  a7 as ks,
  bV as Ls,
  aH as Fs,
  a0 as As,
  I as et,
  a$ as Es,
  B as Dt,
  e as It,
  at as Wt,
  aU as x,
  aF as Vs,
  z as it,
  av as os,
  aw as bt,
  bR as Rs,
  aB as Os,
  L as Ts,
  h as Ns,
  a as Ps,
  f as _s,
  b as Ds,
  w as Is,
  r as D,
  aV as Ws,
  j as K,
  aW as Hs,
  aX as Us,
  bZ as Ht,
  b_ as js,
  b$ as qs,
  aY as Cs,
} from "./codevember-DZnWM2p0.js";
import { i as Gs } from "./device-BjAlnH9D.js";
import { L as Bs } from "./lens-BuN8v8Zo.js";
import "./three.module-DuJ7aB0h.js";
const FORM_DEFAULTS = {
  cell: [1, 1, 1],
  swell: 1.2,
  fold: 1,
  twist: 0,
  tube: 0,
  thickness: 0,
  shift: [0, 0, 0],
  inside: 0,
  level: 0,
};
function Ks(l, t, s) {
  const e = (n, a) => n + (a - n) * s;
  const i = (n, a) => [e(n[0], a[0]), e(n[1], a[1]), e(n[2], a[2])];
  return {
    cell: i(l.cell, t.cell),
    swell: e(l.swell, t.swell),
    fold: e(l.fold, t.fold),
    twist: e(l.twist, t.twist),
    tube: e(l.tube, t.tube),
    thickness: e(l.thickness, t.thickness),
    shift: i(l.shift, t.shift),
    inside: e(l.inside, t.inside),
    level: e(l.level, t.level),
  };
}
function $s(l) {
  const t = {
    cell: [0, 0, 0],
    swell: 0,
    fold: 0,
    twist: 0,
    tube: 0,
    thickness: 0,
    shift: [0, 0, 0],
    inside: 0,
    level: 0,
  };
  for (const [s, e] of l) {
    for (let i = 0; i < 3; i++) {
      t.cell[i] += s.cell[i] * e;
      t.shift[i] += s.shift[i] * e;
    }
    t.swell += s.swell * e;
    t.fold += s.fold * e;
    t.twist += s.twist * e;
    t.tube += s.tube * e;
    t.thickness += s.thickness * e;
    t.inside += s.inside * e;
    t.level += s.level * e;
  }
  return t;
}
class FractalForm {
  constructor(t = FORM_DEFAULTS, s = 8) {
    defineField(this, "cell", u(new y(1, 1, 1)));
    defineField(this, "shape", u(new St(1.2, 1, 0, 0)));
    defineField(this, "more", u(new St(1, 0, 0, 0)));
    defineField(this, "shift", u(new y()));
    defineField(this, "form", {
      ...FORM_DEFAULTS,
    });
    defineField(this, "rounds");
    this.rounds = s;
    this.set(t);
  }
  set(t) {
    this.form = t;
    this.cell.value.set(...t.cell);
    this.shape.value.set(t.swell, t.fold, t.tube, t.thickness);
    this.more.value.set(
      Math.cos(t.twist),
      Math.sin(t.twist),
      t.inside,
      t.level,
    );
    this.shift.value.set(...t.shift);
  }
  distance(t, s, e, i, n = Infinity) {
    const a = this.form;
    const [h, r, d] = a.cell;
    const c = h * a.fold;
    const v = r * a.fold;
    const g = d * a.fold;
    const p = Math.cos(a.twist);
    const f = Math.sin(a.twist);
    const [m, w, z] = a.shift;
    let M = 1;
    let P = 1000000000;
    let S = 1000000000;
    let R = 1000000000;
    let b = 1000000000;
    for (let F = 0; F < this.rounds; F++) {
      t -= h * 2 * Math.floor(t / (h * 2) + 0.5);
      s -= r * 2 * Math.floor(s / (r * 2) + 0.5);
      e -= d * 2 * Math.floor(e / (d * 2) + 0.5);
      t = Math.min(Math.max(t, -c), c) * 2 - t;
      s = Math.min(Math.max(s, -v), v) * 2 - s;
      e = Math.min(Math.max(e, -g), g) * 2 - e;
      const _ = p * t - f * e;
      e = f * t + p * e;
      t = _;
      const N = t * t + s * s + e * e;
      const j = Math.max(a.swell / Math.max(N, 1e-8), a.inside);
      t *= j;
      s *= j;
      e *= j;
      M *= j;
      t += m;
      s += w;
      e += z;
      if (i) {
        if (F > 0 && M / j <= n) {
          P = Math.min(P, Math.abs(N - a.swell) / a.swell);
        }
        S = Math.min(S, Math.abs(t));
        R = Math.min(R, Math.abs(e));
        b = Math.min(b, N);
      }
    }
    if (i) {
      i[0] = P;
      i[1] = S;
      i[2] = R;
      i[3] = b;
    }
    const A = Math.abs(s - a.level) - a.thickness;
    const B = Math.sqrt(t * t + e * e) - a.thickness;
    return ((A + (B - A) * a.tube) * 0.25) / M;
  }
  distanceNode(t) {
    return Ct(this.rounds).distance(
      t,
      this.cell,
      this.shift,
      this.shape,
      this.more,
    );
  }
  trapNode(t, s) {
    return Ct(this.rounds).trap(
      t,
      this.cell,
      this.shift,
      this.shape,
      this.more,
      s,
    );
  }
}
const Ut = [
  {
    name: "p",
    type: "vec3",
  },
  {
    name: "cell",
    type: "vec3",
  },
  {
    name: "shift",
    type: "vec3",
  },
  {
    name: "shape",
    type: "vec4",
  },
  {
    name: "more",
    type: "vec4",
  },
];
function jt(l, [t, s, e, i, n], a) {
  const h = V(t).toVar();
  const r = L(1).toVar();
  const d = s.mul(2);
  const c = s.mul(i.y);
  const v = n.x;
  const g = n.y;
  for (let p = 0; p < l; p++) {
    h.subAssign(d.mul(bs(h.div(d).add(0.5))));
    h.assign(Q(h, c.negate(), c).mul(2).sub(h));
    h.xz.assign(J(v.mul(h.x).sub(g.mul(h.z)), g.mul(h.x).add(v.mul(h.z))));
    const f = H(h, h);
    const m = U(i.x.div(U(f, 1e-8)), n.z);
    h.mulAssign(m);
    r.mulAssign(m);
    h.addAssign(e);
    if (a) {
      const w = r.div(m).lessThanEqual(a.finest);
      const z = p > 0 ? es(w, ct(f.sub(i.x)).div(i.x), 1000000000) : 1000000000;
      a.into.assign(mt(a.into, G(z, ct(h.x), ct(h.z), f)));
    }
  }
  return {
    p: h,
    scale: r,
  };
}
const qt = new Map();
function Ct(l) {
  let t = qt.get(l);
  if (!t) {
    const s = pt((i) => {
      const n = [...i];
      const { p: a, scale: h } = jt(l, n, null);
      const r = n[3];
      const d = ct(a.y.sub(n[4].w)).sub(r.w);
      const c = ss(a.xz).sub(r.w);
      return E(d, c, r.z).mul(0.25).div(h);
    }).setLayout({
      name: `fractalDistance${l}`,
      type: "float",
      inputs: Ut,
    });
    const e = pt((i) => {
      const n = [...i];
      const a = G(1000000000).toVar();
      jt(l, n.slice(0, 5), {
        into: a,
        finest: n[5],
      });
      return a;
    }).setLayout({
      name: `fractalTrap${l}`,
      type: "vec4",
      inputs: [
        ...Ut,
        {
          name: "finest",
          type: "float",
        },
      ],
    });
    t = {
      distance: (...i) => s(...i),
      trap: (...i) => e(...i),
    };
    qt.set(l, t);
  }
  return t;
}
const q = (l) => new W(l);
const Mt = 4;
class Ys {
  constructor(t, s = 160) {
    defineField(this, "eye", u(new y()));
    defineField(this, "toWorld", u(new dt()));
    defineField(this, "tanHalf", u(0.4));
    defineField(this, "aspect", u(1.5));
    defineField(this, "pixel", u(0.001));
    defineField(this, "jitter", u(new ft()));
    defineField(this, "size", u(new ft(1, 1)));
    defineField(this, "seed", u(0));
    defineField(this, "detail", u(1));
    defineField(this, "stride", u(0.9));
    defineField(this, "far", u(12));
    defineField(this, "reach", u(0.05));
    defineField(this, "body", u(new W()));
    defineField(this, "mottle", u(new W()));
    defineField(this, "rim", u(new W()));
    defineField(this, "glow", u(new W()));
    defineField(this, "glowStrength", u(1));
    defineField(this, "lantern", u(new W()));
    defineField(this, "lanternStrength", u(1));
    defineField(
      this,
      "lanternsAt",
      Array.from(
        {
          length: Mt,
        },
        () => new St(0, 0, 0, 0),
      ),
    );
    defineField(this, "lanterns", zs(this.lanternsAt, "vec4"));
    defineField(this, "lanternReach", u(0.08));
    defineField(this, "lanternSize", u(0.012));
    defineField(this, "hazeLit", u(new W()));
    defineField(this, "hazeDeep", u(new W()));
    defineField(this, "haze", u(0.3));
    defineField(this, "depth", u(3));
    defineField(this, "debug", u(0));
    defineField(this, "light", u(new W()));
    defineField(this, "lightStrength", u(1));
    defineField(this, "lightFrom", u(new y(0, 1, 0)));
    defineField(this, "lightGlow", u(1));
    defineField(this, "skyFill", u(new W()));
    defineField(this, "groundFill", u(new W()));
    defineField(this, "shine", u(0.5));
    defineField(this, "rimWidth", u(0.06));
    defineField(this, "metal", u(0.5));
    defineField(this, "occlusion", u(0.8));
    this.field = t;
    this.steps = s;
  }
  setLook(t) {
    this.body.value.copy(q(t.body));
    this.mottle.value.copy(q(t.mottle));
    this.rim.value.copy(q(t.rim));
    this.glow.value.copy(q(t.glow));
    this.glowStrength.value = t.glowStrength;
    this.lantern.value.copy(q(t.lantern));
    this.lanternStrength.value = t.lanternStrength;
    this.hazeLit.value.copy(q(t.hazeLit));
    this.hazeDeep.value.copy(q(t.hazeDeep));
    this.haze.value = t.haze;
    this.depth.value = t.hazeDepth;
    this.light.value.copy(q(t.light));
    this.lightStrength.value = t.lightStrength;
    this.lightFrom.value.set(...t.lightFrom).normalize();
    this.lightGlow.value = t.lightGlow;
    this.skyFill.value.copy(q(t.skyFill));
    this.groundFill.value.copy(q(t.groundFill));
    this.shine.value = t.shine;
    this.occlusion.value = t.occlusion;
    this.metal.value = t.metal;
    this.rimWidth.value = t.rimWidth;
  }
  follow(t, s, e) {
    t.updateMatrixWorld();
    this.eye.value.setFromMatrixPosition(t.matrixWorld);
    this.toWorld.value.copy(t.matrixWorld);
    this.tanHalf.value = Math.tan((t.fov * Math.PI) / 360);
    this.aspect.value = t.aspect;
    this.size.value.set(s, e);
    this.pixel.value = (this.tanHalf.value * 2) / Math.max(1, e);
  }
  hazeAlong(t, s) {
    const e = U(H(t, this.lightFrom), 0);
    const i = t.y.mul(-0.5).add(0.5);
    const n = Q(Z(0, this.depth, s).mul(0.75).add(i.mul(0.45)), 0, 1);
    return E(this.hazeLit, this.hazeDeep, n)
      .add(this.light.mul(at(e, 6).mul(0.25).mul(this.lightGlow)))
      .add(this.light.mul(at(e, 40).mul(0.5).mul(this.lightGlow)));
  }
  march() {
    const t = (e) => this.field.distanceNode(e);
    const s = this.steps;
    return pt(() => {
      const e = is().add(this.jitter.div(this.size));
      const i = J(e.x.mul(2).sub(1), L(1).sub(e.y.mul(2)));
      const n = V(
        i.x.mul(this.tanHalf).mul(this.aspect),
        i.y.mul(this.tanHalf),
        -1,
      );
      const a = xt(this.toWorld.mul(G(n, 0)).xyz);
      const h = this.eye;
      const r = L(1).div(n.length());
      const d = ks(Ls(Fs.xy).add(this.seed));
      const c = L(0).toVar();
      const v = t(h).mul(d.mul(0.5)).toVar();
      c.assign(v);
      const g = L(0).toVar();
      const p = L(0).toVar();
      As(s, () => {
        v.assign(t(h.add(a.mul(c))));
        et(v.lessThan(c.mul(this.pixel).mul(this.detail)), () => {
          g.assign(1);
          Wt();
        });
        c.addAssign(v.mul(this.stride));
        p.addAssign(1);
        et(c.greaterThan(this.far), () => {
          Wt();
        });
      });
      const f = V(this.hazeAlong(a, this.far)).toVar();
      et(g.greaterThan(0.5), () => {
        const S = h.add(a.mul(c));
        const R = U(c.mul(this.pixel), 0.000001);
        const b = J(1, -1).mul(0.5773).mul(R);
        const A = xt(
          b.xyy
            .mul(t(S.add(b.xyy)))
            .add(b.yyx.mul(t(S.add(b.yyx))))
            .add(b.yxy.mul(t(S.add(b.yxy))))
            .add(b.xxx.mul(t(S.add(b.xxx)))),
        );
        const B = mt(this.reach, c.mul(0.3));
        const F = L(0).toVar();
        for (let O = 1; O <= 5; O++) {
          const st = B.mul(O / 5);
          F.addAssign(st.sub(t(S.add(A.mul(st)))).mul(Math.pow(0.7, O)));
        }
        const _ = Q(L(1).sub(F.div(B).mul(2.2)), 0, 1);
        const N = E(L(1), _.mul(_), this.occlusion);
        const j = this.field.trapNode(S, L(1).div(c.mul(this.pixel).mul(6)));
        const Vt = Z(0.02, 0.5, mt(j.y, j.z));
        const lt = Z(this.rimWidth, this.rimWidth.mul(0.3), j.x);
        const wt = E(E(this.body, this.mottle, Vt), this.rim, lt.mul(0.8));
        const yt = this.lightFrom;
        const Rt = U(H(A, yt), 0);
        const rs = E(this.groundFill, this.skyFill, A.y.mul(0.5).add(0.5));
        const cs = U(H(A, yt.negate()), 0).mul(0.15);
        const ds = xt(yt.sub(a));
        const us = Q(L(1).add(H(a, A)), 0, 1);
        const ps = at(us, 4);
        const ms = at(U(H(A, ds), 0), 48)
          .mul(Rt)
          .mul(this.shine)
          .mul(E(0.25, 1, lt));
        const fs = ps.mul(this.shine).mul(0.6);
        const Ot = E(V(1), wt.mul(1.6), this.metal);
        const gs = wt
          .mul(
            this.light
              .mul(Rt.mul(this.lightStrength))
              .mul(E(0.35, 1, N))
              .add(rs.mul(N))
              .add(this.light.mul(cs).mul(N)),
          )
          .add(Ot.mul(this.light).mul(ms.mul(this.lightStrength)).mul(N))
          .add(
            Ot.mul(this.hazeAlong(Es(a, A), c))
              .mul(fs)
              .mul(N),
          );
        const Tt = lt.mul(Z(0.2, 0.9, L(1).sub(_)));
        const ws = this.glow
          .mul(Tt.mul(this.glowStrength))
          .mul(E(0.4, 1, L(1).sub(_)));
        const Nt = V(0).toVar();
        const Pt = this.lanternReach.mul(this.lanternReach);
        for (let O = 0; O < Mt; O++) {
          const st = this.lanterns.element(O);
          const vt = st.xyz.sub(S);
          const _t = H(vt, vt);
          const xs = U(H(A, vt.div(Dt(_t).add(0.000001))), 0);
          Nt.addAssign(xs.mul(st.w).mul(Pt.div(_t.add(Pt.mul(0.02)))));
        }
        const ys = wt
          .mul(this.lantern)
          .mul(Nt.mul(this.lanternStrength).mul(E(0.5, 1, N)));
        f.assign(gs.add(ws).add(ys));
        const vs = L(1).sub(It(c.mul(this.haze).negate()));
        f.assign(E(f, this.hazeAlong(a, c), vs));
        et(this.debug.greaterThan(0.5), () => {
          const O = V(0).toVar();
          et(this.debug.lessThan(1.5), () => {
            O.assign(A.mul(0.5).add(0.5));
          })
            .ElseIf(this.debug.lessThan(2.5), () => {
              O.assign(V(N));
            })
            .ElseIf(this.debug.lessThan(3.5), () => {
              O.assign(V(Dt(j.w)));
            })
            .ElseIf(this.debug.lessThan(4.5), () => {
              O.assign(V(lt, Vt, Tt));
            })
            .Else(() => {
              O.assign(V(p.div(s)));
            });
          f.assign(O);
        });
      });
      const m = Z(s * 0.25, s, p).mul(L(1).sub(g));
      f.addAssign(this.hazeLit.mul(m.mul(0.15)));
      const w = E(this.far, c, g);
      const z = this.lanternSize.mul(this.lanternSize);
      const M = L(0).toVar();
      for (let S = 0; S < Mt; S++) {
        const R = this.lanterns.element(S);
        const b = Q(H(R.xyz.sub(h), a), 0, w);
        const A = R.xyz.sub(h.add(a.mul(b)));
        const B = H(A, A);
        const F = z.div(B.add(z));
        M.addAssign(
          R.w
            .mul(F.mul(0.6).add(F.mul(F).mul(2)))
            .mul(It(b.mul(this.haze).negate())),
        );
      }
      f.addAssign(this.lantern.mul(M.mul(this.lanternStrength)));
      const P = E(this.far.mul(4), c, g).mul(r);
      return G(f, P);
    })();
  }
}
const Xs = [
  [0, 1],
  [12, 8],
  [26, 10],
  [44, 12],
  [66, 10],
  [90, 8],
];
const Zs = 0.18;
const Qs = 2.2;
const Js = 1.1;
const Gt = 0.75;
const te = 1.7;
const Bt = 0.3;
const se = 30;
const ee = 2.5;
const ie = 0.25;
const k = new y();
const T = new y();
const I = new y();
const Kt = new y();
const ot = new y();
const C = new y();
const $ = new y();
const ht = new y();
class oe {
  constructor(t, s, e = 1) {
    defineField(this, "position", new y());
    defineField(this, "velocity", new y());
    defineField(this, "forward", new y(0, 0, -1));
    defineField(this, "up", new y(0, 1, 0));
    defineField(this, "bank", 0);
    defineField(this, "speed", 0);
    defineField(this, "throttle", 1);
    defineField(this, "look", {
      yaw: 0,
      pitch: 0,
    });
    defineField(this, "held", false);
    defineField(this, "clear", 1);
    defineField(this, "here", 1);
    defineField(this, "options");
    defineField(this, "distance");
    defineField(this, "worldUp");
    defineField(this, "wish", new y(0, 0, -1));
    defineField(this, "aim", new y(0, 0, -1));
    defineField(this, "room", 1);
    defineField(this, "spin", new y());
    defineField(this, "lastHere", 1);
    defineField(this, "closing", 0);
    defineField(this, "closeFor", 0);
    defineField(this, "time", 0);
    defineField(this, "seed");
    defineField(this, "slope", 1);
    defineField(this, "rescues", 0);
    defineField(this, "pressure", 0);
    defineField(this, "onWrap", null);
    defineField(this, "wrapped", new y());
    this.distance = t;
    this.options = s;
    this.worldUp = new y(...(s.up ?? [0, 1, 0])).normalize();
    this.seed = e;
    this.time = e * 37.1;
  }
  start(t, s, e = 600) {
    let i = -1;
    let n = this.seed * 9301 + 49297;
    const a = () => {
      n = (n * 16807) % 2147483647;
      return n / 2147483647;
    };
    for (let h = 0; h < e; h++) {
      k.set(a() - 0.5, a() - 0.5, a() - 0.5)
        .multiplyScalar(s * 2)
        .add(t);
      const r = this.distance(k.x, k.y, k.z);
      if (r > i) {
        i = r;
        this.position.copy(k);
      }
    }
    this.forward.copy(this.clearestWay(this.forward, 0, 0, this.ahead()));
    this.aim.copy(this.forward);
    this.up.copy(this.worldUp);
    this.levelUp(1);
    this.velocity.set(0, 0, 0);
    this.speed = 0;
    this.room = i;
    this.lastHere = i;
    this.closing = 0;
    this.closeFor = 0;
    return i;
  }
  free(t, s, e) {
    const i = this.options.clearance;
    const n = this.distance(t.x, t.y, t.z);
    const a = Math.min(i * 0.6, n * 0.8);
    let h = 0;
    for (let r = 0; r < 48 && h < e; r++) {
      const d = this.distance(t.x + s.x * h, t.y + s.y * h, t.z + s.z * h);
      if (d < a) {
        return h;
      }
      h += Math.max(d * 0.9, i * 0.15);
    }
    return Math.min(h, e);
  }
  gradient(t, s) {
    const e = this.options.clearance * 0.3;
    const i = this.distance;
    t.set(
      i(s.x + e, s.y, s.z) - i(s.x - e, s.y, s.z),
      i(s.x, s.y + e, s.z) - i(s.x, s.y - e, s.z),
      i(s.x, s.y, s.z + e) - i(s.x, s.y, s.z - e),
    );
    const n = t.length();
    this.slope = n / (e * 2);
    if (n > 1e-12) {
      return t.divideScalar(n);
    } else {
      return t.set(0, 1, 0);
    }
  }
  ahead() {
    const t = this.options.clearance;
    return Math.max(t * (this.options.lookahead ?? 14), this.speed * Qs);
  }
  clearestWay(t, s, e, i) {
    I.crossVectors(t, this.up);
    if (I.lengthSq() < 0.000001) {
      I.set(1, 0, 0).cross(t);
    }
    I.normalize();
    Kt.crossVectors(I, t).normalize();
    const n = this.time * 0.7;
    const a = [];
    let h = -Infinity;
    for (const [d, c] of Xs) {
      const v = x.degToRad(d);
      for (let g = 0; g < c; g++) {
        const p = n + (g / c) * Math.PI * 2;
        T.copy(t)
          .multiplyScalar(Math.cos(v))
          .addScaledVector(I, Math.sin(v) * Math.cos(p))
          .addScaledVector(Kt, Math.sin(v) * Math.sin(p))
          .normalize();
        const f = this.free(this.position, T, i) / i;
        if (d === 0) {
          this.clear = f;
        }
        const m =
          f * 1.6 +
          T.dot(this.wish) * s +
          T.dot(t) * e -
          Math.abs(T.dot(this.worldUp)) * 0.25;
        a.push({
          x: T.x,
          y: T.y,
          z: T.z,
          score: m,
        });
        h = Math.max(h, m);
      }
    }
    const r = new y();
    for (const d of a) {
      const c = Math.exp((d.score - h) / Zs);
      r.x += d.x * c;
      r.y += d.y * c;
      r.z += d.z * c;
    }
    if (r.lengthSq() > 1e-12) {
      return r.normalize();
    } else {
      return r.copy(t);
    }
  }
  wrap() {
    var i;
    var n;
    var a;
    const t = (n = (i = this.options).period) == null ? undefined : n.call(i);
    if (!t) {
      return;
    }
    const s = this.position;
    const e = this.wrapped.set(
      t[0] * Math.round(s.x / t[0]),
      t[1] * Math.round(s.y / t[1]),
      t[2] * Math.round(s.z / t[2]),
    );
    if (e.lengthSq() !== 0) {
      s.sub(e);
      if ((a = this.onWrap) != null) {
        a.call(this, e);
      }
    }
  }
  rescue() {
    this.rescues++;
    this.pressure = 0;
    const t = this.options.clearance;
    const s = ot.copy(this.position);
    let e = -Infinity;
    for (const i of [2, 4, 8, 16]) {
      for (let n = 0; n < 48; n++) {
        const a = 1 - ((n + 0.5) * 2) / 48;
        const h = Math.sqrt(1 - a * a);
        const r = n * 2.399963 + this.time;
        T.set(Math.cos(r) * h, a, Math.sin(r) * h)
          .multiplyScalar(i * t)
          .add(s);
        const d = this.distance(T.x, T.y, T.z);
        if (d > e) {
          e = d;
          this.position.copy(T);
        }
      }
      if (e > t * 0.8) {
        break;
      }
    }
    this.velocity.multiplyScalar(0.3);
    this.room = e;
  }
  levelUp(t) {
    k.copy(this.worldUp).addScaledVector(
      this.forward,
      -this.worldUp.dot(this.forward),
    );
    const s = k.length();
    if (s > 0.05) {
      k.divideScalar(s);
      this.up.lerp(k, Math.min(1, t * s));
    }
    this.up.addScaledVector(this.forward, -this.up.dot(this.forward));
    this.up.normalize();
  }
  update(t) {
    if (t <= 0) {
      return;
    }
    this.time += t;
    const s = this.options;
    const e = s.clearance;
    const i = this.time;
    this.wish
      .set(
        Math.sin(i * 0.043 + 1.3) + Math.sin(i * 0.101 + 4.1) * 0.6,
        Math.sin(i * 0.031 + 2.2) * 0.45,
        Math.cos(i * 0.037 + 0.4) + Math.cos(i * 0.089 + 2.6) * 0.6,
      )
      .normalize();
    if (this.held) {
      this.wish.lerp(this.lookWay(k), 0.85).normalize();
    }
    const n = this.distance(this.position.x, this.position.y, this.position.z);
    this.here = n;
    const a = (this.lastHere - n) / t;
    this.lastHere = n;
    this.closing = x.damp(this.closing, a, 10, t);
    const h = this.closing > 0.000001 ? n / this.closing : Infinity;
    const r = Math.max(
      x.smoothstep(-n, -e * ee, -e * 0.5),
      x.smoothstep(-h, -0.7, -0.13999999999999999),
    );
    this.closeFor = n < e ? this.closeFor + t : 0;
    const d = x.smoothstep(this.closeFor, 0.25, 0.6);
    if (r > 0 || d > 0) {
      this.gradient(ht, this.position);
    }
    const c =
      this.speed > e * 0.05
        ? ot.copy(this.velocity).divideScalar(this.speed)
        : ot.copy(this.forward);
    const v = this.clearestWay(
      c,
      (this.held ? 1.4 : 0.45) * (1 - d),
      (1 - d) * 0.6,
      this.ahead(),
    );
    if (d > 0) {
      v.lerp(ht, d * 0.6).normalize();
    }
    const g = Math.max(1 - this.clear, r);
    this.aim.lerp(v, 1 - Math.exp(-t / x.lerp(0.6, 0.15, g))).normalize();
    this.room = x.damp(this.room, n, 3, t);
    const p = Math.min(this.room / e, 0.6 + this.clear * 5);
    const f = this.clear * this.ahead();
    const m =
      Math.min(s.pace * e * x.clamp(p, 0.35, 5) * this.throttle, f / Js + e) *
      (1 - r * 0.6);
    C.copy(this.aim).multiplyScalar(m).sub(this.velocity);
    C.multiplyScalar(1 / x.lerp(0.7, 0.3, g));
    const w = s.pace * e * (1.2 + g * 4) + e;
    if (C.length() > w) {
      C.setLength(w);
    }
    if (this.speed > e * 0.05) {
      k.copy(this.velocity).divideScalar(this.speed);
      const F = C.dot(k);
      $.copy(C).addScaledVector(k, -F);
      const _ = this.speed * x.lerp(Gt, Gt * 2.2, g);
      if ($.length() > _) {
        $.setLength(_);
      }
      C.copy(k).multiplyScalar(F).add($);
    }
    if (r > 0) {
      const F = -this.velocity.dot(ht);
      const _ = Math.max(0, this.closing) + e * 2 + Math.max(0, F);
      C.addScaledVector(ht, (r * _) / ie);
    }
    this.velocity.addScaledVector(C, t);
    this.position.addScaledVector(this.velocity, t);
    this.speed = this.velocity.length();
    this.wrap();
    const z = this.distance(this.position.x, this.position.y, this.position.z);
    let M = z;
    const P = Math.max(
      z < e * 0.35 ? 1 : 0,
      x.smoothstep(-z, -e * 0.8, -e * 0.4),
    );
    this.pressure = x.damp(this.pressure, P, P > this.pressure ? 14 : 1.2, t);
    for (let F = 0; F < 6 && M < e * 0.35; F++) {
      this.gradient($, this.position);
      const _ = Math.min((e * 0.35 - M) / Math.max(this.slope, 0.1), e);
      this.position.addScaledVector($, _);
      const N = this.velocity.dot($);
      if (N < 0) {
        this.velocity.addScaledVector($, -N);
      }
      M = this.distance(this.position.x, this.position.y, this.position.z);
    }
    if (M < e * 0.34) {
      this.rescue();
    }
    ot.copy(this.forward);
    const S = x.smoothstep(this.speed, e, e * 6);
    if (this.speed > e * 0.05) {
      k.copy(this.velocity).divideScalar(this.speed);
    } else {
      k.copy(this.aim);
    }
    k.lerp(this.aim, 1 - S * 0.85).normalize();
    const R = te;
    this.spin
      .addScaledVector(T.copy(k).sub(this.forward), R * R * t)
      .multiplyScalar(Math.max(0, 1 - R * 2 * t));
    this.spin.addScaledVector(this.forward, -this.spin.dot(this.forward));
    const b = x.degToRad(se);
    if (this.spin.length() > b) {
      this.spin.setLength(b);
    }
    this.forward.addScaledVector(this.spin, t).normalize();
    I.crossVectors(this.forward, this.up).normalize();
    const A = ot.sub(this.forward).dot(I) / t;
    const B = x.clamp(A * 0.6, -Bt, Bt);
    this.bank = x.damp(this.bank, B, 0.9, t);
    this.levelUp(t * 0.6);
    if (!this.held) {
      this.look.yaw = x.damp(this.look.yaw, 0, 0.8, t);
      this.look.pitch = x.damp(this.look.pitch, 0, 0.8, t);
    }
  }
  lookWay(t) {
    I.crossVectors(this.forward, this.up).normalize();
    t.copy(this.forward);
    t.applyAxisAngle(this.up, this.look.yaw);
    I.applyAxisAngle(this.up, this.look.yaw);
    t.applyAxisAngle(I, this.look.pitch);
    return t.normalize();
  }
  place(t) {
    t.position.copy(this.position);
    const s = this.lookWay(k);
    t.up.copy(this.up).applyAxisAngle(s, this.bank).normalize();
    t.lookAt(T.copy(this.position).add(s));
  }
}
const $t = Array.from(
  {
    length: 16,
  },
  (l, t) => [Yt(t + 1, 2) - 0.5, Yt(t + 1, 3) - 0.5],
);
function Yt(l, t) {
  let s = 1;
  let e = 0;
  while (l > 0) {
    s /= t;
    e += s * (l % t);
    l = Math.floor(l / t);
  }
  return e;
}
class ne {
  constructor(t, s, e) {
    defineField(this, "keep", u(0.9));
    defineField(this, "picture");
    defineField(
      this,
      "history",
      new Rs(1, 1, {
        type: bt,
      }),
    );
    defineField(this, "then", u(new dt()));
    defineField(this, "now", new dt());
    defineField(this, "fresh", u(1));
    defineField(this, "texel", u(new ft(1, 1)));
    defineField(this, "frame", 0);
    defineField(this, "cut", true);
    defineField(this, "moved", new dt());
    this.view = t;
    const i = t;
    const n = pt(() => {
      const a = is();
      const h = s.sample(a).toVar();
      const r = V(h.rgb).toVar();
      const d = V(h.rgb).toVar();
      for (const [S, R] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ]) {
        const b = s.sample(a.add(this.texel.mul(J(S, R)))).rgb;
        r.assign(mt(r, b));
        d.assign(U(d, b));
      }
      const c = J(a.x.mul(2).sub(1), L(1).sub(a.y.mul(2)));
      const v = V(c.x.mul(i.tanHalf).mul(i.aspect), c.y.mul(i.tanHalf), -1);
      const g = i.eye.add(i.toWorld.mul(G(v, 0)).xyz.mul(h.a));
      const p = this.then.mul(G(g, 1));
      const f = p.xy.div(p.w);
      const m = J(f.x.mul(0.5).add(0.5), L(0.5).sub(f.y.mul(0.5)));
      const w = Vs(this.history.texture, m).rgb;
      const z = Q(w, r, d);
      const M = it(0, m.x)
        .mul(it(m.x, 1))
        .mul(it(0, m.y))
        .mul(it(m.y, 1))
        .mul(it(0, p.w));
      const P = es(this.fresh.greaterThan(0.5), L(0), this.keep.mul(M));
      return G(E(h.rgb, z, P), h.a);
    });
    this.picture = os(n(), null, null, {
      resolutionScale: e,
      type: bt,
    });
  }
  shift(t) {
    this.then.value.multiply(this.moved.makeTranslation(t.x, t.y, t.z));
  }
  reset() {
    this.cut = true;
  }
  before(t) {
    const s = this.picture.renderTarget;
    if (!!s && !(s.width < 2)) {
      this.texel.value.set(1 / s.width, 1 / s.height);
      if (this.history.width !== s.width || this.history.height !== s.height) {
        this.history.setSize(s.width, s.height);
        t.initRenderTarget(this.history);
        this.cut = true;
      } else if (!this.cut) {
        t.copyTextureToTexture(s.texture, this.history.texture);
      }
      this.fresh.value = this.cut ? 1 : 0;
      this.cut = false;
      this.then.value.copy(this.now);
    }
  }
  aim(t) {
    const [s, e] = $t[this.frame++ % $t.length];
    this.view.jitter.value.set(s, e);
    this.view.seed.value = (this.frame * 0.618034) % 1;
    t.updateMatrixWorld();
    this.now.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse);
  }
  dispose() {
    this.history.dispose();
  }
}
const Y = new y();
const Xt = new y();
const Zt = new y();
class ae {
  constructor(t, s, e) {
    defineField(this, "all");
    defineField(this, "time", 0);
    defineField(this, "seed", 7);
    defineField(this, "distance");
    defineField(this, "pilot");
    defineField(this, "out");
    this.distance = t;
    this.pilot = s;
    this.out = e;
    this.all = e.map((i, n) => ({
      at: new y(),
      drift: new y(),
      lit: 0,
      going: false,
      phase: n * 2.3,
    }));
    this.all.forEach((i, n) => {
      this.place(i);
      i.lit = -n * 0.6;
    });
  }
  random() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }
  place(t) {
    const s = this.pilot.options.clearance;
    const e = this.pilot;
    Xt.crossVectors(e.forward, e.up).normalize();
    Zt.copy(e.up);
    const i = Math.max(s * 5, e.speed * 1.2);
    const n = Math.max(s * 9, e.speed * 2.5);
    for (
      let a = 0;
      a < 12 &&
      (t.at
        .copy(e.position)
        .addScaledVector(e.forward, i + this.random() * n)
        .addScaledVector(Xt, s * (this.random() - 0.5) * 8)
        .addScaledVector(Zt, s * (this.random() - 0.5) * 5),
      !(this.distance(t.at.x, t.at.y, t.at.z) > s * 0.4));
      a++
    );
    t.drift.set(this.random() - 0.5, this.random() - 0.5, this.random() - 0.5);
    t.going = false;
    t.lit = 0;
  }
  shift(t) {
    for (const s of this.all) {
      s.at.sub(t);
    }
  }
  update(t) {
    this.time += t;
    const s = this.pilot.options.clearance;
    const e = this.pilot;
    this.all.forEach((i, n) => {
      const a = this.time * 0.35 + i.phase;
      Y.set(Math.sin(a * 1.3), Math.sin(a * 0.9 + 1.7), Math.cos(a * 1.1));
      i.drift.lerp(Y, 1 - Math.exp(-t * 0.4)).normalize();
      i.at.addScaledVector(i.drift, s * 0.35 * t);
      const h = this.distance(i.at.x, i.at.y, i.at.z);
      if (h < s * 0.3) {
        e.gradient(Y, i.at);
        i.at.addScaledVector(Y, (s * 0.3 - h) * Math.min(1, t * 3));
      }
      Y.copy(i.at).sub(e.position);
      const r = Y.dot(e.forward);
      const d = Math.max(s * 30, e.speed * 5);
      if (!i.going && (r < -s * 2 || Y.length() > d)) {
        i.going = true;
      }
      i.lit = x.clamp(i.lit + (i.going ? -t : t) * 0.6, -1, 1);
      if (i.going && i.lit <= 0) {
        this.place(i);
      }
      this.out[n].set(i.at.x, i.at.y, i.at.z, Math.max(0, i.lit) ** 2);
    });
  }
}
const MATERIAL_PALETTES = {
  copper: {
    title: "Copper",
    body: "#b45a3a",
    mottle: "#7a2e26",
    rim: "#f2c06a",
    glow: "#ffc35a",
    glowStrength: 1.1,
    lantern: "#ffb85a",
    lanternStrength: 1.2,
    hazeLit: "#c49a92",
    hazeDeep: "#1d4b8f",
    haze: 0.28,
    hazeDepth: 2.2,
    light: "#ffe2c4",
    lightStrength: 2.2,
    lightFrom: [-0.5, 0.8, 0.35],
    lightGlow: 1,
    skyFill: "#8aa6d8",
    groundFill: "#5a3040",
    shine: 0.7,
    occlusion: 0.85,
    metal: 0.5,
    rimWidth: 0.06,
    aperture: 0.05,
    bloom: 0.55,
    contrast: 1.2,
    saturation: 1.15,
    page: ["#1b2234", "#07090f"],
  },
  bone: {
    title: "Bone",
    body: "#d9ccab",
    mottle: "#6e5a34",
    rim: "#c9a54e",
    glow: "#ffae4a",
    glowStrength: 1.4,
    lantern: "#ffa040",
    lanternStrength: 1.4,
    hazeLit: "#b9cbbd",
    hazeDeep: "#47665f",
    haze: 0.35,
    hazeDepth: 3,
    light: "#fff2dc",
    lightStrength: 2,
    lightFrom: [0.3, 0.9, -0.2],
    lightGlow: 1,
    skyFill: "#9fb8ae",
    groundFill: "#2e2c24",
    shine: 0.45,
    occlusion: 0.95,
    metal: 0.5,
    rimWidth: 0.05,
    aperture: 0.04,
    bloom: 0.4,
    contrast: 1.22,
    saturation: 1,
    page: ["#202824", "#0a0d0c"],
  },
  vein: {
    title: "Vein",
    body: "#a0b43a",
    mottle: "#4a5a18",
    rim: "#c0161a",
    glow: "#ff3a1a",
    glowStrength: 0.18,
    lantern: "#fff0b0",
    lanternStrength: 1.8,
    hazeLit: "#5a4420",
    hazeDeep: "#0c0805",
    haze: 0.4,
    hazeDepth: 2,
    light: "#ffd890",
    lightStrength: 3.6,
    lightFrom: [0.1, 0.4, 0.9],
    lightGlow: 0.6,
    skyFill: "#8a7a40",
    groundFill: "#2a1a0c",
    shine: 0.5,
    occlusion: 0.9,
    metal: 0.9,
    rimWidth: 0.12,
    aperture: 0.05,
    bloom: 0.7,
    contrast: 1.15,
    saturation: 1.2,
    page: ["#1a0e0a", "#050303"],
  },
};
const MATERIAL_KEYS = ["copper", "bone", "vein"];
const Lt = "bone";
const PORTAL_FORM = {
  ...FORM_DEFAULTS,
  cell: [1.85, 1.82, 1.85],
  fold: 0.48,
  swell: 1.15,
  inside: 1,
  level: 0.4,
};
const FORM_PRESETS = [
  {
    name: "Lace",
    form: PORTAL_FORM,
  },
  {
    name: "Portals",
    form: {
      ...PORTAL_FORM,
      cell: [1.85, 1.1, 1.85],
      swell: 1,
      fold: 0.5,
    },
  },
  {
    name: "Ribs",
    form: {
      ...PORTAL_FORM,
      twist: 0.06,
      fold: 0.46,
    },
  },
  {
    name: "Vaults",
    form: {
      ...PORTAL_FORM,
      swell: 1,
      fold: 0.5,
      level: 0.6,
    },
  },
  {
    name: "Weave",
    form: {
      ...PORTAL_FORM,
      cell: [1.66, 1.37, 2.06],
      swell: 0.96,
      fold: 0.45,
    },
  },
];
const as = 9;
const ls = 1;
const le = 4;
const LOOP_FORMS = FORM_PRESETS.filter((l) => l.form.twist === 0);
function hash3(l, t, s) {
  let e = (l * 374761393 + t * 668265263 + s * 2246822519) >>> 0;
  e = Math.imul(e ^ (e >>> 13), 1274126177) >>> 0;
  return ((e ^ (e >>> 16)) >>> 0) / 4294967296;
}
function cachedField(l, t) {
  const s = `${l}:${t}`;
  let e = nt.get(s);
  if (!e) {
    e = he(l, t);
    nt.set(s, e);
    if (nt.size > 400) {
      nt.delete(nt.keys().next().value);
    }
  }
  return e;
}
const nt = new Map();
function he(l, t) {
  if (t === 0) {
    return FORM_PRESETS[0];
  }
  if (t % le === 0) {
    return LOOP_FORMS[Math.floor(hash3(l, t, 99) * LOOP_FORMS.length)];
  }
  for (let s = 0; s < 8; s++) {
    const e = (a, h, r) => h + (r - h) * hash3(l, t, a + s * 20);
    const i = {
      ...PORTAL_FORM,
      cell: [e(1, 1.4, 2.3), e(2, 1.1, 2.4), e(3, 1.4, 2.3)],
      swell: e(4, 0.92, 1.3),
      fold: e(5, 0.38, 0.55),
      level: e(6, 0.3, 0.72),
      thickness: e(9, 0, 0.04),
      shift: [e(10, -0.12, 0.12), e(11, -0.06, 0.06), e(12, -0.12, 0.12)],
    };
    i.fold = Math.min(i.fold, hs(i));
    const n = cachedField(l, t - 1).form;
    if (Qt(i) && Qt(Ks(n, i, 0.5))) {
      return {
        name: de(i),
        form: i,
      };
    }
  }
  return LOOP_FORMS[Math.floor(hash3(l, t, 98) * LOOP_FORMS.length)];
}
function Qt(l) {
  Jt.set(l);
  const t = [];
  let s = 0;
  for (let e = 0; e < ts; e++) {
    const i = Jt.distance(
      (hash3(7, e, 1) * 2 - 1) * l.cell[0],
      (hash3(7, e, 2) * 2 - 1) * l.cell[1],
      (hash3(7, e, 3) * 2 - 1) * l.cell[2],
    );
    t.push(i);
    s = Math.max(s, i);
  }
  t.sort((e, i) => i - e);
  return t[Math.floor(ts / 10)] >= re && s >= ce;
}
const Jt = new FractalForm(PORTAL_FORM);
const ts = 240;
const re = 0.11;
const ce = 0.2;
const hs = (l) => (me * Math.sqrt(l.swell)) / Math.max(...l.cell);
function de(l) {
  if (l.cell[1] < 1.35) {
    return "Portals";
  } else if (l.level > 0.55) {
    return "Vaults";
  } else if (l.fold < 0.465) {
    return "Weave";
  } else if (l.swell > 1.2) {
    return "Bloom";
  } else if (l.cell[1] > 2) {
    return "Halls";
  } else {
    return "Lace";
  }
}
const ue = [
  ["swell", 0.05, 0.47, 0],
  ["level", 0.1, 0.31, 1.1],
  ["cell.y", 0.12, 0.19, 3.1],
  ["cell.x", 0.08, 0.23, 4.4],
  ["shift.y", 0.02, 0.37, 2.3],
];
function pe(l, t = as, s = ls, e = 1) {
  const i = Math.max(0, l) / t;
  const n = Math.floor(i);
  const a = i - n;
  const h = (g) => cachedField(e, Math.max(0, g)).form;
  const r = a * a;
  const d = r * a;
  const c = $s([
    [h(n - 1), d * -0.5 + r - a * 0.5],
    [h(n), d * 1.5 - r * 2.5 + 1],
    [h(n + 1), d * -1.5 + r * 2 + a * 0.5],
    [h(n + 2), d * 0.5 - r * 0.5],
  ]);
  const v = s * Math.min(1, l / 4);
  for (const [g, p, f, m] of ue) {
    const w = v * p * Math.sin(l * f + m);
    if (g === "cell.y") {
      c.cell[1] += w;
    } else if (g === "cell.x") {
      c.cell[0] += w;
    } else if (g === "shift.y") {
      c.shift[1] += w;
    } else {
      c[g] += w;
    }
  }
  c.cell[1] = Math.max(c.cell[1], 1.1);
  c.fold = Math.min(c.fold, hs(c));
  return {
    ...c,
    name: cachedField(e, Math.round(i)).name,
  };
}
const me = 0.93;
const fe = {
  clearance: 0.035,
  pace: 5.2,
};
const ge = (l) => ({
  ...fe,
  period: () => {
    const [t, s, e] = l.form.cell;
    return [t * 2, s * 2, e * 2];
  },
});
const we = new y(0.3, 0.6, 0.2);
const ye = 1.5;
const ve = 3;
const xe = (l, t) => l * (1 - t * 0.92);
const ut = Gs();
const At = 62;
const Me = ut ? 0.4 : 0.5;
const Se = 2;
const be = [
  [0, 0],
  [0.22, 0],
  [-0.22, 0],
  [0, 0.22],
  [0, -0.22],
  [0.16, 0.16],
  [-0.16, 0.16],
  [0.16, -0.16],
  [-0.16, -0.16],
];
class ze {
  constructor(t, s = {}, e = {}) {
    defineField(
      this,
      "field",
      new FractalForm(FORM_PRESETS[0].form, ut ? 7 : 8),
    );
    defineField(this, "view", new Ys(this.field, ut ? 110 : 160));
    defineField(this, "lens", new Bs(ut ? 24 : 36));
    defineField(this, "pilot");
    defineField(this, "lanterns");
    defineField(this, "paused", false);
    defineField(this, "morphing", true);
    defineField(this, "clock", 0);
    defineField(this, "pinned", null);
    defineField(this, "pinnedName", "");
    defineField(this, "perForm", as);
    defineField(this, "breath", ls);
    defineField(this, "look", Lt);
    defineField(this, "seed");
    defineField(this, "focus", 0.3);
    defineField(this, "bloomStrength", u(0.5));
    defineField(this, "contrast", u(1.15));
    defineField(this, "saturation", u(1.1));
    defineField(this, "stops", []);
    defineField(this, "shown", {
      ...MATERIAL_PALETTES[Lt],
    });
    defineField(this, "aperture", {
      value: 0.05,
    });
    defineField(this, "size", new ft());
    defineField(this, "aim", new y());
    defineField(this, "steady", null);
    defineField(this, "marched", null);
    defineField(this, "detail", Me);
    this.stage = t;
    this.on = s;
    const { camera: i, canvas: n } = t;
    this.seed = e.seed ?? ve;
    this.look = e.look ?? this.look;
    i.fov = At;
    i.near = 0.001;
    i.far = 100;
    i.updateProjectionMatrix();
    this.pilot = new oe(
      (p, f, m) => this.field.distance(p, f, m),
      ge(this.field),
      this.seed,
    );
    this.field.set(this.formNow());
    this.pilot.start(we, ye);
    this.lanterns = new ae(
      (p, f, m) => this.field.distance(p, f, m),
      this.pilot,
      this.view.lanternsAt,
    );
    this.pilot.onWrap = (p) => {
      var f;
      this.lanterns.shift(p);
      if ((f = this.steady) != null) {
        f.shift(p);
      }
    };
    this.setLook(this.look);
    this.compose();
    let a = null;
    const h = (p) => {
      if (p.button === 0) {
        n.setPointerCapture(p.pointerId);
        a = {
          x: p.clientX,
          y: p.clientY,
          yaw: this.pilot.look.yaw,
          pitch: this.pilot.look.pitch,
        };
        this.pilot.held = true;
      }
    };
    const r = (p) => {
      if (!a) {
        return;
      }
      const f = (At * Math.PI) / 180 / n.clientHeight;
      this.pilot.look.yaw = x.clamp(a.yaw - (p.clientX - a.x) * f, -1.4, 1.4);
      this.pilot.look.pitch = x.clamp(
        a.pitch - (p.clientY - a.y) * f,
        -1.1,
        1.1,
      );
    };
    const d = () => {
      a = null;
      this.pilot.held = false;
    };
    const c = (p) => {
      p.preventDefault();
      this.pilot.throttle = x.clamp(
        this.pilot.throttle * Math.exp(-p.deltaY * 0.0015),
        0.15,
        4,
      );
    };
    n.addEventListener("pointerdown", h);
    n.addEventListener("pointermove", r);
    n.addEventListener("pointerup", d);
    n.addEventListener("pointercancel", d);
    n.addEventListener("wheel", c, {
      passive: false,
    });
    this.stops.push(() => {
      n.removeEventListener("pointerdown", h);
      n.removeEventListener("pointermove", r);
      n.removeEventListener("pointerup", d);
      n.removeEventListener("pointercancel", d);
      n.removeEventListener("wheel", c);
    });
    let v = true;
    let g = 0;
    this.stops.push(
      t.onFrame((p) => {
        var m;
        var w;
        var z;
        var M;
        const f = this.paused ? 0 : p;
        if (this.morphing) {
          this.clock += xe(f, this.pilot.pressure);
        }
        if ((m = this.steady) != null) {
          m.before(t.renderer);
        }
        this.field.set(this.formNow());
        this.swingLight();
        this.pilot.update(f);
        this.lanterns.update(f);
        this.pilot.place(i);
        if ((w = this.steady) != null) {
          w.aim(i);
        }
        this.follow(p);
        if (v) {
          v = false;
          requestAnimationFrame(() => {
            var P;
            var S;
            if ((S = (P = this.on).onReady) == null) {
              return undefined;
            } else {
              return S.call(P);
            }
          });
        }
        g -= p;
        if (g <= 0) {
          g = 0.25;
          if ((M = (z = this.on).onFacts) != null) {
            M.call(z, {
              speed: this.pilot.speed / this.pilot.options.clearance,
              clear: this.pilot.clear,
              form: this.pinned ? this.pinnedName : this.formNow().name,
            });
          }
        }
      }),
    );
  }
  formNow() {
    if (this.pinned) {
      return {
        ...this.pinned,
        name: this.pinnedName,
      };
    } else {
      return pe(this.clock, this.perForm, this.breath, this.seed);
    }
  }
  pin(t, s = "Held") {
    this.pinned = t;
    this.pinnedName = s;
  }
  get byHand() {
    return this.pinned !== null && this.pinnedName === "Held";
  }
  setLook(t) {
    this.look = t;
    this.apply({
      ...MATERIAL_PALETTES[t],
    });
  }
  tweak(t) {
    this.apply({
      ...this.shown,
      ...t,
    });
    return this.shown;
  }
  apply(t) {
    var e;
    this.shown = t;
    if ((e = this.steady) != null) {
      e.reset();
    }
    this.view.setLook(t);
    this.bloomStrength.value = t.bloom;
    this.contrast.value = t.contrast;
    this.saturation.value = t.saturation;
    this.aperture.value = t.aperture;
    const s = this.stage.canvas.closest(".demo");
    if (s != null) {
      s.style.setProperty("--fil-haze", t.hazeLit);
    }
    if (s != null) {
      s.style.setProperty("--fil-deep", t.hazeDeep);
    }
    if (s != null) {
      s.style.setProperty("--fil-page", t.page[0]);
    }
    if (s != null) {
      s.style.setProperty("--fil-page-edge", t.page[1]);
    }
  }
  swingLight() {
    const [t, s, e] = this.shown.lightFrom;
    const i = this.clock;
    const n = i * 0.035 + Math.sin(i * 0.043) * 0.9;
    const a = Math.cos(n);
    const h = Math.sin(n);
    this.view.lightFrom.value
      .set(t * a - e * h, s + Math.sin(i * 0.031 + 1) * 0.3, t * h + e * a)
      .normalize();
  }
  follow(t) {
    var c;
    const { camera: s, renderer: e } = this.stage;
    const i = e.getDrawingBufferSize(this.size);
    const n = this.detail / e.getPixelRatio();
    if (this.marched && this.marched.getResolutionScale() !== n) {
      this.marched.setResolutionScale(n);
      if ((c = this.steady) != null) {
        c.picture.setResolutionScale(n);
      }
    }
    const a = Math.max(1, Math.floor(i.x * n));
    const h = Math.max(1, Math.floor(i.y * n));
    this.view.follow(s, a, h);
    const r = this.pilot.options.clearance;
    this.view.reach.value = r * 1.4;
    this.view.lanternReach.value = r * 2.5;
    this.view.lanternSize.value = r * 0.3;
    this.lens.follow(s, i.y);
    const d = this.distanceAhead();
    this.focus = x.damp(this.focus, d, 2.5, t);
    this.lens.focus.value = this.focus;
    this.lens.aperture.value = this.focus * this.aperture.value;
  }
  distanceAhead() {
    const t = this.stage.camera;
    const s = [];
    for (const [e, i] of be) {
      this.aim.set(e, i, 0.5).unproject(t).sub(t.position);
      s.push(this.trace(t.position, this.aim.normalize()));
    }
    s.sort((e, i) => e - i);
    return s[2];
  }
  trace(t, s) {
    let e = 0;
    for (let i = 0; i < 90; i++) {
      const n = this.field.distance(
        t.x + s.x * e,
        t.y + s.y * e,
        t.z + s.z * e,
      );
      if (n < e * 0.002 || ((e += n), e > 3)) {
        break;
      }
    }
    return x.clamp(e, this.pilot.options.clearance, 3);
  }
  get steadiness() {
    return this.steady.keep;
  }
  screenshot() {
    const t = this.stage.onFrame(() => {
      t();
      queueMicrotask(() => {
        const s = document.createElement("a");
        s.download = `fractal-voids-${this.look}.png`;
        s.href = this.stage.canvas.toDataURL("image/png");
        s.click();
      });
    });
  }
  compose() {
    const t = this.detail / this.stage.renderer.getPixelRatio();
    const s = os(this.view.march(), null, null, {
      resolutionScale: t,
      type: bt,
    });
    this.marched = s;
    this.steady = new ne(this.view, s, t);
    const e = this.steady.picture;
    const i = this.lens.throughDistances(e);
    const n = Os(G(e.rgb, 1), 1, 0.55, 1.1);
    const a = E(1, 0.55, Z(0.35, 1.05, ss(Ts.sub(0.5)).mul(1.4)));
    const h = U(i.rgb.add(n.rgb.mul(this.bloomStrength)).mul(a), 0);
    const r = 0.18;
    const d = at(h.div(r), V(this.contrast)).mul(r);
    const c = H(d, V(0.2126, 0.7152, 0.0722));
    const v = U(E(V(c), d, this.saturation), 0);
    this.stage.setShown(G(v, 1));
  }
  dispose() {
    var t;
    for (const s of this.stops) {
      s();
    }
    this.stage.setShown(null);
    if ((t = this.steady) != null) {
      t.dispose();
    }
  }
}
const ke = "fractal-voids";
const Le = new Set(["look", "seed"]);
function Fe() {
  const l = new URLSearchParams(Ns());
  const t = l.get("look");
  const s = Number(l.get("seed"));
  const e = Ps(l, Le);
  return {
    look: t && MATERIAL_KEYS.includes(t) ? t : undefined,
    seed: Number.isInteger(s) && s > 0 ? s : undefined,
    settings: e,
  };
}
function Ae(l, t, s) {
  const e = [
    ["look", l],
    ["seed", String(t)],
  ];
  for (const [i, n] of Object.entries(s)) {
    e.push([i, typeof n == "number" ? _s(n, 4) : String(n)]);
  }
  Ds(ke, Is(e));
}
const Ee = [
  {
    keys: ["drag"],
    does: "Look, and steer",
  },
  {
    keys: ["scroll"],
    does: "Faster, slower",
  },
  {
    keys: ["Space"],
    does: "Pause",
  },
];
const Ve = MATERIAL_KEYS.map((l) => MATERIAL_PALETTES[l].title);
function Re() {
  const l = D.useRef(null);
  const t = D.useRef(null);
  const [s, e] = D.useState(false);
  const [i, n] = D.useState(false);
  const a = D.useMemo(Fe, []);
  const h = D.useMemo(
    () => a.seed ?? 1 + Math.floor(Math.random() * 9999),
    [a],
  );
  const [r, d] = D.useState(a.look ?? Lt);
  const [c, v] = D.useState(null);
  const g = D.useCallback(() => {
    var w;
    const m = l.current;
    if (m) {
      Ae(
        m.look,
        h,
        ((w = t.current) == null ? undefined : w.carry()) ?? a.settings,
      );
    }
  }, [h, a]);
  const { mount: p, error: f } = Ws(
    {
      bloom: null,
      fov: At,
      maxPixelRatio: Se,
    },
    (m) => {
      const w = new ze(
        m,
        {
          onReady: () => e(true),
          onFacts: v,
        },
        {
          look: a.look,
          seed: h,
        },
      );
      l.current = w;
      g();
      let z = false;
      Cs(
        async () => {
          const { voidsPanel: M } = await import("./panel-BN19C9a2.js");
          return {
            voidsPanel: M,
          };
        },
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
      ).then(({ voidsPanel: M }) => {
        if (!z) {
          t.current = M(w, a.settings, g);
          g();
        }
      });
      return () => {
        var M;
        z = true;
        if ((M = t.current) != null) {
          M.dispose();
        }
        t.current = null;
        w.dispose();
        l.current = null;
      };
    },
  );
  D.useEffect(() => {
    if (l.current) {
      l.current.paused = i;
    }
  }, [i, s]);
  D.useEffect(() => {
    var w;
    const m = l.current;
    if (!!m && m.look !== r) {
      m.setLook(r);
      if ((w = t.current) != null) {
        w.refresh();
      }
      g();
    }
  }, [r, s, g]);
  D.useEffect(() => {
    const m = (w) => {
      if (!(w.target instanceof HTMLInputElement)) {
        if (w.key === " ") {
          w.preventDefault();
          n((z) => !z);
        }
      }
    };
    addEventListener("keydown", m);
    return () => removeEventListener("keydown", m);
  }, []);
  return K.jsx(Hs, {
    slug: "fractal-voids",
    stage: p,
    error: f,
    loading: s ? null : "Folding the space",
    controls: Ee,
    quiet: true,
    dockLabel: "Fractal Voids",
    dock: K.jsxs(K.Fragment, {
      children: [
        K.jsx(Us, {
          paused: i,
          onToggle: () => n((m) => !m),
        }),
        K.jsx(Ht, {}),
        K.jsx(js, {
          label: "Look",
          options: Ve,
          value: MATERIAL_KEYS.indexOf(r),
          onChange: (m) => d(MATERIAL_KEYS[m]),
        }),
        K.jsx(Ht, {}),
        K.jsx(qs, {
          items: [
            ["Form", (c == null ? undefined : c.form) ?? "…"],
            ["Pace", c ? `${c.speed.toFixed(1)}×` : "…"],
          ],
        }),
      ],
    }),
  });
}
const De = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      default: Re,
    },
    Symbol.toStringTag,
    {
      value: "Module",
    },
  ),
);
export { FORM_PRESETS as F, MATERIAL_PALETTES as L, De as i };
