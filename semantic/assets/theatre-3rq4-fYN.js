/*
 * Codevember 2026 · Mœbius strip · semantic naming layer
 * Original production module: theatre-3rq4-fYN.js
 * Original SHA-256: 133715df95496c9c805c23b0a58c147d28f20e4c6fa82bc14b8b8950dc346c22
 * This is NOT a reconstruction. It is the published build, deobfuscated,
 * formatted and given 15 top-level aliases.
 * Local compiler names remain. No business logic, numeric data, strings,
 * asset URLs, statement order or rendering code was changed.
 * Byte-for-byte original: originals/theatre-3rq4-fYN.js.
 */
var Ue = Object.defineProperty;
var $e = (h, o, t) =>
  o in h
    ? Ue(h, o, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: t,
      })
    : (h[o] = t);
var defineField = (h, o, t) => $e(h, typeof o != "symbol" ? o + "" : o, t);
import {
  i as D,
  m as et,
  as as ot,
  v as it,
  x as X,
  o as Q,
  y as Et,
  a7 as Ct,
  l as bt,
  z as ct,
  bq as zt,
  a5 as Ye,
  I as jt,
  ak as nt,
  aE as Se,
  q as pt,
  n as dt,
  aG as Qe,
  aF as Wt,
  F as Jt,
  c1 as te,
  U as Fe,
  ab as Xe,
  u as G,
  a_ as Bt,
  a6 as st,
  aq as Mt,
  bR as It,
  aC as Pe,
  aD as Le,
  ax as Nt,
  c2 as Ze,
  bE as Qt,
  aZ as qe,
  aU as q,
  j as M,
  bc as Ot,
  bJ as Je,
  bZ as Ft,
  bb as Rt,
  bd as he,
  r as Z,
  aV as ts,
  aW as es,
  c3 as ss,
  c4 as ns,
  h as je,
} from "./codevember-DZnWM2p0.js";
import { i as Kt } from "./device-BjAlnH9D.js";
import { W as is, e as os } from "./scene-BFmPzd3Y.js";
import {
  g as rt,
  a as as,
  h as rs,
  I as hs,
  c as Ie,
  b as ls,
  S as cs,
  l as us,
  e as le,
  i as ds,
  f as ps,
  u as fs,
  C as ms,
  t as gs,
} from "./incal-hunjqHQb.js";
import { b as ce, a as yt } from "./tour-world-DBxwXE8r.js";
import { P as ws } from "./pick-CFzEyvS4.js";
import "./panel-CekO1Wok.js";
import "./values-BVj0PxuC.js";
import "./settle-CtqUkAcO.js";
import "./rng-CXptGRYr.js";
import "./sites-D4o6zQ1Z.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./three.module-DuJ7aB0h.js";
import "./cloud-volume-DnOXOMsP.js";
import "./cloud-noise-7u1VXvl-.js";
import "./data-url-C7upSYRT.js";
const ys = it(0.32, 0.6, 0.86);
const Ne = it(0.2, 0.43, 0.76);
const GATE_WIDTH = 0.1;
const GATE_HEIGHT = 1.15;
const GATE_DEPTH = 1.05;
const xs = 0.32;
const GATE_SKEW = -0.12;
const GATE_LIFT = 0.3;
const vs = [
  {
    horizon: 0.36,
    vanish: 0.62,
    planet: [0.24, 0.42],
  },
  {
    horizon: 0.44,
    vanish: 0.36,
    planet: [0.8, 0.4],
  },
  {
    horizon: 0.86,
    vanish: 0.5,
    tower: true,
  },
  {
    horizon: 0.14,
    vanish: 0.55,
  },
  {
    horizon: 0.5,
    vanish: 0.34,
    hull: true,
  },
  {
    horizon: 0.5,
    vanish: 0.64,
    planet: [0.3, 0.45],
  },
  {
    horizon: 0.42,
    vanish: 0.5,
    planet: [0.74, 0.5],
  },
];
const ue = 6;
function Pt(h) {
  const o = h + GATE_WIDTH;
  const t = o + GATE_HEIGHT;
  const e = 1 + GATE_WIDTH;
  const s = e + GATE_DEPTH;
  const i = h * GATE_SKEW;
  const n = h * GATE_LIFT;
  return [
    [-t, i, e, s],
    [i + GATE_WIDTH, t, e, s],
    [-t, -o, -1, 1],
    [o, t, -1, 1],
    [-t, n, -s, -e],
    [n + GATE_WIDTH, t, -s, -e],
  ];
}
function Re(h, o, t, e, s, i) {
  const n = vs[h];
  const a = zt(it(o.mul(2.2), t.mul(2.2), h * 1.7)).mul(0.012);
  const r = t.add(a).sub(s.mul(n.horizon));
  const l = o.sub(e.mul(n.vanish));
  const c = rt(Q(r).div(i), 1.5);
  const d = 8;
  const f = bt(nt(l, r));
  const x = l.atan(r);
  const u = rt(
    Q(Ct(x.mul(d / Math.PI)).sub(0.5))
      .mul(Math.PI / d)
      .mul(f)
      .div(i),
    1.15,
  )
    .mul(ct(0, r))
    .mul(Et(s.mul(0.05), s.mul(0.16), f));
  const m = X(r, 0.0001).div(s.mul(0.035));
  const b = Se(m);
  const v = Q(Ct(b.add(0.5)).sub(0.5));
  const y = rt(v.mul(r).mul(Math.LN2).div(i), 1.15).mul(ct(1, m));
  let T = X(c, X(u.mul(0.6), y.mul(0.5)));
  if (n.planet) {
    const [p, g] = n.planet;
    const z = pt(s.mul(n.horizon * 0.22), e.mul(0.07));
    const E = nt(o.sub(e.mul(p)), t.sub(s.mul(n.horizon * g)));
    const k = rt(Q(bt(E).sub(z)).div(i), 1);
    const L = bt(nt(E.x.mul(0.94).add(E.y.mul(0.3)), E.y.mul(3.2)));
    const S = rt(
      Q(L.sub(z.mul(1.7)))
        .mul(0.45)
        .div(i),
      0.9,
    ).mul(X(ct(z, bt(E)), ct(0, E.y)));
    T = X(T, X(k, S).mul(0.75));
  }
  if (n.tower) {
    const p = ot(t.div(s.mul(n.horizon)), 0, 1);
    const g = e.mul(et(0.11, 0.2, p));
    const z = Q(Q(o.sub(e.mul(0.5))).sub(g));
    const E = ct(s.mul(0.14), t).mul(ct(t, s.mul(n.horizon)));
    const k = rt(
      Q(
        bt(nt(o.sub(e.mul(0.5)).div(1.6), t.sub(s.mul(0.14)))).sub(e.mul(0.16)),
      ).div(i),
      1,
    ).mul(ct(t, s.mul(0.14)));
    T = X(T, X(rt(z.div(i), 1.15).mul(E), k).mul(0.75));
  }
  if (n.hull) {
    const p = nt(o.sub(e.mul(0.42)), t.sub(s.mul(n.horizon + 0.2)));
    const g = bt(nt(p.x, p.y.mul(5.5)));
    const z = rt(
      Q(g.sub(e.mul(0.24)))
        .mul(0.3)
        .div(i),
      1,
    ).mul(ct(p.y, 0));
    T = X(T, z.mul(0.75));
  }
  return T;
}
function Ve(h, o, t, e, s, i, n) {
  const a = Ct(
    t
      .div(s)
      .mul(0.7)
      .add(e.div(i).mul(0.3))
      .sub(n.time.mul(0.28))
      .add(o * 0.37),
  );
  const r = Et(0.22, 0, Q(a.sub(0.5)));
  return h.mul(D(1).add(n.drawing.mul(r.mul(1.3).sub(0.35))));
}
function De(h, o) {
  const t = zt(it(h.mul(0.9), 2.2))
    .mul(0.6)
    .add(zt(it(h.mul(3.7), 6.1)).mul(0.4));
  return et(o.paper, et(o.paper, o.sandShade, 0.35), t.mul(0.07).add(0.03));
}
function bs(h, o, t, e, s, i) {
  const n = o.mul(2);
  const a = D(2);
  const r = h.x.add(o);
  const l = D(1).sub(h.y);
  let c = Re(ue, r, l, n, a, t);
  if (i) {
    c = Ve(c, ue, r, l, n, a, i);
  }
  return et(De(h, e), Ne, ot(c.mul(0.72), 0, 1)).mul(D(1).add(s));
}
function Ms(h, o, t, e, s, i, n = null) {
  const a = it(e.paper).toVar();
  const r = o.add(GATE_WIDTH);
  const l = r.add(GATE_HEIGHT);
  const c = D(1 + GATE_WIDTH);
  const d = c.add(GATE_DEPTH);
  const f = D(xs);
  const x = X(
    Q(h.x).sub(l.add(f)).div(l.add(f)),
    Q(h.y).sub(d.add(f)).div(d.add(f)),
  );
  const u = De(h, e)
    .mul(D(1).sub(Et(-0.5, 0, x).mul(0.1)))
    .toVar();
  const m = Q(Q(h.x).sub(o.add(0.03)));
  const b = Q(Q(h.y).sub(1.03));
  const v = X(rt(m.div(t), 1.1), rt(b.div(t), 1.1));
  const y = h.y.atan(h.x);
  const T = rt(
    Q(Ct(y.mul(12 / Math.PI)).sub(0.5))
      .mul(Math.PI / 12)
      .mul(bt(h))
      .div(t),
    1,
  ).mul(ct(0.1, zt(it(bt(h).mul(2.3), Ye(y.mul(12 / Math.PI)), 1.3))));
  u.assign(et(u, ys, X(v.mul(0.5), T.mul(0.22)).mul(s)));
  a.assign(u);
  const p = (j, I, _, H) =>
    h.x
      .greaterThan(j)
      .and(h.x.lessThan(I))
      .and(h.y.greaterThan(_))
      .and(h.y.lessThan(H));
  const g = (j, I, _, H, V = D(0)) => {
    const O = pt(h.x.sub(j), I.sub(h.x));
    const Y = pt(h.y.sub(_), H.sub(h.y));
    return rt(pt(O, Y).div(t), D(0.034).mul(V.mul(0.7).add(1)).div(t));
  };
  const z = (j, I) => et(j, e.ink, I.mul(0.88));
  const E = (j, I, _, H, V, O, Y, N, C) => {
    const B = j.slots[_];
    const J = Y.sub(O).div(C.sub(N));
    const F = B.z.mul(j.size.x).div(X(B.w.mul(j.size.y), 0.000001));
    const tt = pt(J.div(X(F, 0.000001)), 1);
    const mt = pt(F.div(J), 1);
    const Tt = H.sub(0.5).mul(tt).add(0.5);
    const at = V.sub(0.5).mul(mt).add(0.5);
    const xt = B.w.mul(j.size.y).mul(mt).div(C.sub(N)).mul(t);
    const gt = ot(Se(X(xt, 0.0001)), 0, 6);
    const K = nt(Qe(gt).mul(0.5)).div(j.size);
    const W = nt(
      ot(B.x.add(Tt.mul(B.z)), B.x.add(K.x), B.x.add(B.z).sub(K.x)),
      ot(B.y.add(at.mul(B.w)), B.y.add(K.y), B.y.add(B.w).sub(K.y)),
    );
    const $ = Wt(I, W).level(gt);
    return Jt(te($.rgb), $.a);
  };
  const k = (j, I, _, H, V, O) =>
    E(
      j,
      j.album,
      I,
      h.x.sub(_).div(H.sub(_)),
      O.sub(h.y).div(O.sub(V)),
      _,
      H,
      V,
      O,
    ).rgb;
  const L = (j, I, _, H, V, O) => {
    const Y = j.lit[I];
    const N = H.sub(_).mul(0.5);
    const C = O.sub(V).mul(0.5);
    const B = h.x.sub(_).div(H.sub(_));
    const J = O.sub(h.y).div(O.sub(V));
    const F = j.depth.mul(Y);
    const tt = Y;
    const mt = (at) => {
      const xt = F.mul(at / (j.layers.length - 1)).add(1);
      const gt = D(1).div(xt).sub(1);
      const K = B.add(j.peek.x.mul(gt).div(N.mul(2)));
      const W = J.sub(j.peek.y.mul(gt).div(C.mul(2)));
      const $ = X(X(K.negate(), K.sub(1)), 0);
      const ht = at < j.layers.length - 1;
      const ut = ht
        ? dt(
            $.greaterThan(0),
            dt(K.lessThan(0.5), $.mul(0.7), D(1).sub($.mul(0.7))),
            K,
          )
        : ot(K, 0, 1);
      const wt = ot(ht ? W.sub($.mul(0.09)) : W, 0, 1);
      return E(j, j.layers[at], I, ut, wt, _, H, V, O);
    };
    const Tt = mt(j.layers.length - 1).rgb.toVar();
    for (let at = j.layers.length - 2; at >= 0; at--) {
      const xt = mt(at);
      const gt = ot(xt.a.sub(D(0.5).mul(D(1).sub(tt))).div(0.5), 0, 1);
      Tt.assign(et(Tt, xt.rgb, gt));
    }
    return Tt;
  };
  const S = o.mul(GATE_SKEW);
  const P = o.mul(GATE_LIFT);
  [
    [l.negate(), S, c, d],
    [S.add(GATE_WIDTH), l, c, d],
    [l.negate(), r.negate(), D(-1), D(1)],
    [r, l, D(-1), D(1)],
    [l.negate(), P, d.negate(), c.negate()],
    [P.add(GATE_WIDTH), l, d.negate(), c.negate()],
  ].forEach(([j, I, _, H], V) => {
    jt(p(j, I, _, H), () => {
      const O = I.sub(j);
      const Y = H.sub(_);
      const N = h.x.sub(j);
      const C = H.sub(h.y);
      let B = Re(V, N, C, O, Y, t);
      if (n) {
        B = Ve(B, V, N, C, O, Y, n);
      }
      const J = et(u, Ne, ot(B.mul(0.72), 0, 1)).toVar();
      if (n) {
        const F = n.shown[V].mul(ct(0.000001, n.slots[V].z));
        const tt = it(0).toVar();
        jt(n.layered[V].mul(n.lit[V]).greaterThan(0.002), () => {
          tt.assign(L(n, V, j, I, _, H));
        }).Else(() => {
          tt.assign(k(n, V, j, I, _, H));
        });
        const mt = et(tt, u, D(0.1).mul(D(1).sub(n.lit[V])));
        J.assign(et(J, mt, F));
      }
      a.assign(z(J, g(j, I, _, H, n ? n.lit[V] : D(0))));
    });
  });
  const R = X(Q(h.x).sub(l.add(f)), Q(h.y).sub(d.add(f)));
  jt(R.greaterThan(0), () => {
    const j = et(e.ink, e.mesaShade, 0.35);
    const I = zt(it(h.x.mul(0.6), h.y.mul(9), 1.1));
    a.assign(et(j, e.ink, ot(I.mul(0.12).add(Et(0.14, 0, R).mul(0.4)), 0, 1)));
  }).Else(() => {
    a.assign(a.mul(D(1).add(i)));
  });
  return a;
}
function ks() {
  return {
    eye: G(new st()),
    win: G(new Bt(0, 0, 1, 1)),
    aspect: G(1),
    screen: G(900),
    cutTan: G(Math.tan((Math.PI * 15) / 180)),
    cutAspect: G(1),
    front: G(1),
    back: G(2),
    rim: G(0),
    shade: G(0),
    light: G(new st(-0.35, 0.55, 1).normalize()),
    shadow: G(0.32),
    soft: G(4),
    mount: G(0.03),
    hatch: G(1),
    guides: G(1),
    grain: G(0.05),
    door: G(new Bt(0, 0, 0, 0)),
    doorShown: G(0),
    doorRule: G(0),
    blank: G(0),
  };
}
function zs(h, o, t, e = null, s = null) {
  return Fe(() => {
    const i = Xe();
    const n = i.x.mul(2).sub(1);
    const a = D(1).sub(i.y.mul(2));
    const r = o.win;
    const l = o.eye;
    const c = it(
      r.x.add(n.mul(r.z)),
      r.y.add(a.mul(r.w)),
      o.front.negate(),
    ).sub(l);
    const d = pt(c.z, D(-0.00001));
    const f = o.cutTan;
    const x = o.cutAspect;
    const u = (K) => K.mul(r.w).mul(2).div(o.screen);
    const m = (K) =>
      zt(it(K.mul(0.7), 3.3))
        .mul(0.5)
        .add(zt(it(K.mul(0.45), 9.1)).mul(0.5));
    const b = (K, W, $, ht) => {
      const ut = Q(Ct(K.div(W).add(ht)).sub(0.5)).mul(W);
      return Et($, $.mul(0.35), ut);
    };
    const v = o.front.negate().sub(l.z).div(d);
    const y = l.add(c.mul(v));
    const T = o.front.mul(f);
    const p = T.mul(x);
    const g = (K) => K.div(T).mul(450);
    const z = Q(y.x)
      .lessThanEqual(p)
      .and(Q(y.y).lessThanEqual(T))
      .and(v.greaterThan(0));
    const E = o.mount.mul(T);
    const k = Q(y.x)
      .lessThanEqual(p.add(E))
      .and(Q(y.y).lessThanEqual(T.add(E)))
      .and(v.greaterThan(0));
    const L = it(0).toVar();
    const S = D(0).toVar();
    const P = o.light;
    const A = (K) => G(K.place);
    const R = h.map(A);
    const j = (K, W) => {
      const ht = R[K].x.mul(f);
      const ut = ht.mul(x);
      return nt(
        W.x.div(ut.mul(2)).add(0.5).sub(R[K].y),
        D(0.5).sub(W.y.div(ht.mul(2))),
      );
    };
    const I = (K, W) => {
      if (h[K].kind !== "land") {
        return ot(W, 0, 1);
      }
      const $ = X(X(W.x.negate(), W.x.sub(1)), 0);
      return nt(
        dt(
          $.greaterThan(0),
          dt(W.x.lessThan(0.5), $.mul(0.7), D(1).sub($.mul(0.7))),
          W.x,
        ),
        ot(W.y.add($.mul(0.09)), 0, 1),
      );
    };
    const _ = (K, W) => {
      const $ = X(W.x.negate(), W.x.sub(1));
      return dt(
        $.greaterThan(0),
        ct($, 1).mul(D(1).sub(Et(0, 0.12, Q(R[K].y)))),
        D(1),
      );
    };
    const H = (K, W, $) => {
      const [ht, ut] = h[K].textures;
      const wt = Wt(ht, W).level($);
      if (!ut) {
        return wt;
      }
      const Ut = Wt(ut, W).level($);
      return et(wt, Ut, Et(0, 1, h[K].blend));
    };
    const V = (K) => ot(K.sub(D(0.5).mul(D(1).sub(o.rim))).div(0.5), 0, 1);
    h.forEach((K, W) => {
      const $ = R[W];
      const ht = $.x.negate().sub(l.z).div(d);
      const ut = l.add(c.mul(ht));
      const wt = j(W, ut);
      const Ut = ht.greaterThanEqual(v).and(z);
      const ne = H(W, I(W, wt), $.z);
      const ie = V(ne.a)
        .mul($.w)
        .mul(_(W, wt))
        .mul(dt(Ut, 1, 0));
      const $t = te(ne.rgb).toVar();
      if (W > 0) {
        const oe = R[W - 1];
        const We = $.x.sub(oe.x);
        const Be = ut.add(P.mul(We.div(X(P.z, 0.05))));
        const ae = j(W - 1, Be);
        const Ke = H(W - 1, I(W - 1, ae), o.soft);
        const re = V(Ke.a)
          .mul(oe.w)
          .mul(_(W - 1, ae))
          .mul(o.shade);
        const Yt = nt(wt.x.mul(x), wt.y).mul(900);
        const Ge = b(
          Yt.x.mul(0.47).add(Yt.y.mul(0.88)),
          D(5.5),
          D(0.9),
          zt(it(Yt.mul(0.02), 1.7)).mul(0.3),
        )
          .mul(ct(0.3, re))
          .mul(o.hatch)
          .mul(0.55);
        $t.assign(et($t.mul(D(1).sub(re.mul(o.shadow))), t.ink, Ge));
      }
      L.addAssign($t.mul(ie.mul(D(1).sub(S))));
      S.addAssign(ie.mul(D(1).sub(S)));
    });
    const O = et(t.horizon, t.sky, 0.5)
      .mul(D(1).add(m(g(nt(y.x, y.y))).mul(o.grain)))
      .toVar();
    jt(o.blank.greaterThan(0), () => {
      O.assign(
        et(
          O,
          bs(
            nt(y.x, y.y).div(T),
            x,
            u(v).div(T),
            t,
            m(i.mul(nt(o.aspect, 1)).mul(900)).mul(o.grain),
            e,
          ),
          o.blank,
        ),
      );
    });
    const Y = L.add(O.mul(D(1).sub(S)));
    const N = it(t.ink);
    const C = u(v);
    const B = it(t.paper).toVar();
    jt(z.not().and(k.not()), () => {
      B.assign(
        Ms(
          nt(y.x, y.y).div(T),
          x,
          C.div(T),
          t,
          o.guides.mul(dt(v.greaterThan(0), 1, 0)),
          m(i.mul(nt(o.aspect, 1)).mul(900)).mul(o.grain),
          e,
        ),
      );
    });
    const J = dt(z, Y, dt(k, N, B));
    if (!s) {
      return Jt(J, 1);
    }
    const F = o.door;
    const tt = n
      .greaterThan(F.x)
      .and(n.lessThan(F.z))
      .and(a.greaterThan(F.y))
      .and(a.lessThan(F.w))
      .and(o.doorShown.greaterThan(0));
    const mt = te(Wt(s, i).level(D(0)).rgb);
    const Tt = pt(
      pt(n.sub(F.x), F.z.sub(n)).mul(o.aspect),
      pt(a.sub(F.y), F.w.sub(a)),
    );
    const at = o.screen.mul(0.5);
    const xt = rt(Tt.mul(at), o.doorRule.mul(at)).mul(
      ot(o.doorRule.mul(at), 0, 1),
    );
    const gt = et(et(J, mt, o.doorShown), t.ink, xt.mul(0.88));
    return Jt(dt(tt, gt, J), 1);
  })();
}
function de(
  h,
  o,
  { cols: t = 64, rows: e = 36, from: s = 1, to: i = 20000 } = {},
) {
  const n = new Float32Array(t * e).fill(NaN);
  const { eye: a, ahead: r, right: l, up: c, tanHalf: d, aspect: f } = h;
  const x = o.size;
  for (let u = 0; u < e; u++) {
    const m = (1 - ((u + 0.5) / e) * 2) * d;
    for (let b = 0; b < t; b++) {
      const v = (((b + 0.5) / t) * 2 - 1) * d * f;
      const y = r[0] + l[0] * v + c[0] * m;
      const T = r[1] + l[1] * v + c[1] * m;
      const p = r[2] + l[2] * v + c[2] * m;
      let g = s;
      let z = true;
      let E = g;
      while (g < i) {
        const S = a[0] + y * g;
        const P = a[2] + p * g;
        const A = a[1] + T * g;
        if (A > o.highest && T >= 0) {
          break;
        }
        const R = S < 0 || P < 0 || S > x || P > x;
        if (
          R &&
          ((S < 0 && y <= 0) ||
            (S > x && y >= 0) ||
            (P < 0 && p <= 0) ||
            (P > x && p >= 0))
        ) {
          break;
        }
        if (!R && A < o.top(S, P)) {
          z = false;
          break;
        }
        E = g;
        g += Math.max(1.5, g * 0.012);
      }
      if (z) {
        continue;
      }
      let k = E;
      let L = g;
      for (let S = 0; S < 8; S++) {
        const P = (k + L) / 2;
        const A = a[0] + y * P;
        const R = a[2] + p * P;
        if (a[1] + T * P < o.top(A, R)) {
          L = P;
        } else {
          k = P;
        }
      }
      n[u * t + b] = (k + L) / 2;
    }
  }
  return n;
}
const Ts = {
  sheets: 5,
  least: 0.07,
  gap: 0.012,
};
function pe(h, o = {}, { from: t = 20, to: e = 6000 } = {}) {
  const s = {
    ...Ts,
    ...o,
  };
  const i = Math.max(0, Math.round(s.sheets) - 1);
  const n = [];
  for (let u = 0; u < h.length; u++) {
    const m = h[u];
    if (Number.isFinite(m) && m > 0) {
      n.push(Math.log(m));
    }
  }
  n.sort((u, m) => u - m);
  let a = Math.log(t);
  let r = Math.log(e);
  if (n.length >= 2 && n[n.length - 1] - n[0] > 0.05) {
    a = n[0];
    r = n[n.length - 1];
  }
  const l = r - a;
  const c = s.least * l;
  const d = [];
  const f = (u) =>
    u - a >= c && r - u >= c && d.every((m) => Math.abs(m - u) >= c);
  const x = [];
  for (let u = 1; u < n.length; u++) {
    const m = n[u] - n[u - 1];
    if (m >= s.gap * l) {
      x.push({
        at: (n[u] + n[u - 1]) / 2,
        wide: m,
      });
    }
  }
  x.sort((u, m) => m.wide - u.wide);
  for (const u of x) {
    if (d.length >= i) {
      break;
    }
    if (f(u.at)) {
      d.push(u.at);
    }
  }
  while (d.length < i) {
    const u = [a, ...[...d].sort((b, v) => b - v), r];
    let m = 0;
    for (let b = 1; b < u.length - 1; b++) {
      if (u[b + 1] - u[b] > u[m + 1] - u[m]) {
        m = b;
      }
    }
    d.push((u[m] + u[m + 1]) / 2);
  }
  return d.sort((u, m) => u - m).map((u) => Math.exp(u));
}
class Xt {
  constructor(o, t, e, s, i = 1) {
    defineField(this, "targets");
    defineField(this, "side", 0);
    defineField(this, "blend", G(0));
    defineField(this, "place", new Bt(2, 0, 0, 1));
    defineField(this, "view", -1);
    defineField(this, "dirty", true);
    this.kind = o;
    this.index = t;
    this.targets = Array.from(
      {
        length: i,
      },
      (n, a) => {
        const r = new It(e, s, {
          type: Nt,
          depthBuffer: false,
          generateMipmaps: true,
          minFilter: Le,
          magFilter: Pe,
        });
        r.texture.name = `paper-theatre ${o} ${t}${a ? ` (${a})` : ""}`;
        return r;
      },
    );
  }
  get target() {
    return this.targets[this.side];
  }
  get textures() {
    return this.targets.map((o) => o.texture);
  }
}
class Es {
  constructor(o, t, e, s = 2560) {
    defineField(this, "all");
    defineField(this, "land");
    defineField(this, "size", new Mt(1, 1));
    defineField(this, "buffer", new Mt());
    this.stage = o;
    this.print = t;
    this.widest = s;
    this.fit();
    const { x: i, y: n } = this.size;
    this.land = Array.from(
      {
        length: e,
      },
      (a, r) => new Xt("land", r, i, n),
    );
    this.all = [
      ...this.land,
      new Xt("peak", e, i, n),
      new Xt("sky", e + 1, i, n, 2),
    ];
  }
  fit() {
    const o = this.stage.renderer.getDrawingBufferSize(this.buffer);
    const t = Math.min(1, this.widest / Math.max(1, o.x));
    const e = Math.max(1, Math.round(o.x * t));
    const s = Math.max(1, Math.round(o.y * t));
    if (e === this.size.x && s === this.size.y) {
      return false;
    } else {
      this.size.set(e, s);
      return true;
    }
  }
  get stale() {
    const o = this.stage.renderer.getDrawingBufferSize(this.buffer);
    const t = Math.min(1, this.widest / Math.max(1, o.x));
    return (
      Math.round(o.x * t) !== this.size.x || Math.round(o.y * t) !== this.size.y
    );
  }
  resize() {
    this.fit();
    for (const o of this.all) {
      for (const t of o.targets) {
        t.setSize(this.size.x, this.size.y);
      }
      o.blend.value = o.side;
      o.dirty = true;
    }
  }
  cut(o, t, e = false) {
    if (o.targets.length > 1) {
      o.blend.value = o.side;
      if (e) {
        o.side = 1 - o.side;
      }
    }
    const s = this.stage.camera;
    const i = s.near;
    const n = this.print.sheet;
    if (o.kind === "land") {
      const a = o.index;
      if (a > 0) {
        s.near = t.cuts[a - 1];
      }
      n.kind.value = 1;
      n.to.value = a < t.cuts.length ? t.cuts[a] : 1000000000;
    } else {
      s.near = s.far * 0.96;
      n.kind.value = o.kind === "peak" ? 2 : 3;
      n.to.value = 1000000000;
    }
    s.updateProjectionMatrix();
    this.stage.capture(o.target);
    s.near = i;
    s.updateProjectionMatrix();
    n.kind.value = 0;
    o.view = t.id;
    o.dirty = false;
  }
  draft(o) {
    this.print.sheet.kind.value = 0;
    this.stage.capture(o.target);
    o.dirty = true;
  }
  fade(o, t) {
    const e = o / Math.max(0.001, t);
    for (const s of this.all) {
      const i = s.blend.value;
      if (i !== s.side) {
        s.blend.value =
          s.side > i ? Math.min(s.side, i + e) : Math.max(s.side, i - e);
      }
    }
  }
  dispose() {
    for (const o of this.all) {
      for (const t of o.targets) {
        t.dispose();
      }
    }
  }
}
const vt = 16;
const At = 3;
const fe = (h) => {
  const o = new It(1, 1, {
    type: Nt,
    depthBuffer: false,
    generateMipmaps: true,
    minFilter: Le,
    magFilter: Pe,
  });
  o.texture.name = h;
  return o;
};
class Ss {
  constructor() {
    defineField(this, "target", fe("paper-theatre album"));
    defineField(
      this,
      "layers",
      Array.from(
        {
          length: At,
        },
        (o, t) => fe(`paper-theatre album, layer ${t}`),
      ),
    );
    defineField(
      this,
      "slotValues",
      Array.from(
        {
          length: 6,
        },
        () => new Bt(0, 0, 0, 0),
      ),
    );
    defineField(
      this,
      "slots",
      this.slotValues.map((o) => G(o)),
    );
    defineField(this, "sizeValue", new Mt(1, 1));
    defineField(this, "size", G(this.sizeValue));
    defineField(
      this,
      "shownU",
      Array.from(
        {
          length: 6,
        },
        () => G(0),
      ),
    );
    defineField(this, "shown", this.shownU);
    defineField(this, "timeU", G(0));
    defineField(this, "drawingU", G(0));
    defineField(this, "time", this.timeU);
    defineField(this, "drawing", this.drawingU);
    defineField(
      this,
      "litU",
      Array.from(
        {
          length: 6,
        },
        () => G(0),
      ),
    );
    defineField(this, "lit", this.litU);
    defineField(
      this,
      "layeredU",
      Array.from(
        {
          length: 6,
        },
        () => G(0),
      ),
    );
    defineField(this, "layered", this.layeredU);
    defineField(this, "peekValue", new Mt());
    defineField(this, "peek", G(this.peekValue));
    defineField(this, "peekGoal", new Mt());
    defineField(this, "depth", G(0.6));
    defineField(this, "crops", []);
    defineField(this, "planned", {
      W: 0,
      H: 0,
      asp: 0,
    });
  }
  has(o) {
    return this.slotValues[o].z > 0;
  }
  fits(o, t, e) {
    const s = this.planned;
    if (s.H) {
      return (
        Math.abs(Math.log(e / s.asp)) < 0.12 &&
        Math.abs(Math.log(t / s.H)) < 0.25 &&
        o <= s.W * 1.3
      );
    } else {
      return false;
    }
  }
  plan(o, t, e, s) {
    this.planned = {
      W: t,
      H: e,
      asp: s,
    };
    const i = e / 2;
    const n = Pt(s).map(([g, z, E, k]) => ({
      w: Math.max(8, Math.min(t, Math.round((z - g) * i))),
      h: Math.max(8, Math.min(e, Math.round((k - E) * i))),
    }));
    const [a, r, l, c, d, f] = n;
    const x = Math.max(a.w + vt + r.w, d.w + vt + f.w);
    const m = Math.max(a.h, r.h) + vt;
    const b = x + vt;
    const v = [
      [0, 0],
      [a.w + vt, 0],
      [b, 0],
      [b + l.w + vt, 0],
      [0, m],
      [d.w + vt, m],
    ];
    this.crops = n.map((g, z) => ({
      ...g,
      x: v[z][0],
      y: v[z][1],
    }));
    const y = b + l.w + vt + c.w;
    const T = Math.max(m + Math.max(d.h, f.h), l.h, c.h);
    this.sizeValue.set(y, T);
    for (const g of this.slotValues) {
      g.set(0, 0, 0, 0);
    }
    for (const g of this.layeredU) {
      g.value = 0;
    }
    const p = o.getRenderTarget();
    for (const g of [this.target, ...this.layers]) {
      g.setSize(y, T);
      o.setRenderTarget(g);
      o.clear();
    }
    o.setRenderTarget(p);
  }
  crop(o) {
    return this.crops[o];
  }
  sizedFor(o, t) {
    return this.planned.W === o && this.planned.H === t;
  }
  put(o, t, e) {
    if (!this.copy(o, t, this.target.texture, e)) {
      return;
    }
    const s = this.crops[e];
    const [i, n] = [this.sizeValue.x, this.sizeValue.y];
    if (s) {
      this.slotValues[e].set(s.x / i, s.y / n, s.w / i, s.h / n);
    }
    this.layeredU[e].value = 0;
  }
  putLayer(o, t, e, s) {
    const i = this.layers[s];
    if (!!i && !!this.copy(o, t, i.texture, e)) {
      if (s === At - 1) {
        this.layeredU[e].value = 1;
      }
    }
  }
  copy(o, t, e, s) {
    const i = this.crops[s];
    if (!i) {
      return false;
    }
    const { W: n, H: a } = this.planned;
    const r = Math.floor((n - i.w) / 2);
    const l = Math.floor((a - i.h) / 2);
    o.copyTextureToTexture(
      t,
      e,
      new Ze(new Mt(r, l), new Mt(r + i.w, l + i.h)),
      new Mt(i.x, i.y),
    );
    return true;
  }
  tick(o, t, e, s) {
    const i = Math.min(o, 0.03333333333333333);
    const n = 1 - Math.exp(-i * 3.2);
    this.shownU.forEach((l, c) => {
      const d = this.has(c) && !t ? 1 : 0;
      l.value += (d - l.value) * n;
    });
    const a = 1 - Math.exp(-i * 12);
    this.litU.forEach((l, c) => {
      l.value += ((c === s ? 1 : 0) - l.value) * a;
    });
    const r = 1 - Math.exp(-i * 5);
    this.peekValue.x += (this.peekGoal.x - this.peekValue.x) * r;
    this.peekValue.y += (this.peekGoal.y - this.peekValue.y) * r;
    this.timeU.value += i;
    this.drawingU.value += ((e ? 1 : 0) - this.drawingU.value) * n;
  }
  get faded() {
    return this.shownU.every((o) => o.value < 0.02);
  }
  dispose() {
    this.target.dispose();
    for (const o of this.layers) {
      o.dispose();
    }
  }
}
const CHAPTER_IDS = [
  "star-gateway",
  null,
  null,
  "golden-cavern",
  null,
  "sun-spire",
];
const _t = Math.PI / 180;
function Ps(h) {
  let o = h >>> 0 || 1;
  return () => {
    o = (o + 1831565813) >>> 0;
    let t = o;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const sinCos = (h) => [Math.sin(h), Math.cos(h)];
const Ls = (h, o) => Math.abs(Math.atan2(Math.sin(h - o), Math.cos(h - o)));
class js {
  constructor(o, t = 0) {
    defineField(this, "n");
    defineField(this, "step");
    defineField(this, "wet");
    defineField(this, "trees");
    defineField(this, "toWater");
    this.land = o;
    this.keep = t;
    this.n = 96;
    this.step = o.size / (this.n - 1);
    const e = this.n * this.n;
    this.wet = new Uint8Array(e);
    this.trees = new Uint8Array(e);
    this.toWater = new Float32Array(e);
    for (let r = 0; r < this.n; r++) {
      for (let l = 0; l < this.n; l++) {
        const c = r * this.n + l;
        const d = l * this.step;
        const f = r * this.step;
        this.wet[c] = this.isWet(d, f) ? 1 : 0;
        this.trees[c] = o.canopy(d, f) > 1 ? 1 : 0;
        this.toWater[c] = this.wet[c] ? 0 : 1000000000;
      }
    }
    const s = this.n;
    const i = this.step;
    const n = i * Math.SQRT2;
    const a = this.toWater;
    for (let r = 0; r < s; r++) {
      for (let l = 0; l < s; l++) {
        const c = r * s + l;
        if (l > 0) {
          a[c] = Math.min(a[c], a[c - 1] + i);
        }
        if (r > 0) {
          a[c] = Math.min(a[c], a[c - s] + i);
        }
        if (l > 0 && r > 0) {
          a[c] = Math.min(a[c], a[c - s - 1] + n);
        }
        if (l < s - 1 && r > 0) {
          a[c] = Math.min(a[c], a[c - s + 1] + n);
        }
      }
    }
    for (let r = s - 1; r >= 0; r--) {
      for (let l = s - 1; l >= 0; l--) {
        const c = r * s + l;
        if (l < s - 1) {
          a[c] = Math.min(a[c], a[c + 1] + i);
        }
        if (r < s - 1) {
          a[c] = Math.min(a[c], a[c + s] + i);
        }
        if (l < s - 1 && r < s - 1) {
          a[c] = Math.min(a[c], a[c + s + 1] + n);
        }
        if (l > 0 && r < s - 1) {
          a[c] = Math.min(a[c], a[c + s - 1] + n);
        }
      }
    }
  }
  isWet(o, t) {
    return this.land.lake(o, t) || this.land.river(o, t) < 4;
  }
  wetNear(o, t) {
    const e = this.n;
    const s = Math.min(e - 1, Math.max(0, Math.round(o / this.step)));
    const i = Math.min(e - 1, Math.max(0, Math.round(t / this.step)));
    return this.wet[i * e + s] === 1;
  }
  *points() {
    for (let o = 0; o < this.n; o++) {
      for (let t = 0; t < this.n; t++) {
        yield [t * this.step, o * this.step, o * this.n + t];
      }
    }
  }
  inside(o, t, e) {
    const s = this.land.size;
    return o > e && t > e && o < s - e && t < s - e;
  }
  open(o, t) {
    return !this.isWet(o, t) && this.land.canopy(o, t) <= 1;
  }
  slope(o, t, e = 12) {
    const s = (i, n) => this.land.height(i, n);
    return Math.hypot(
      (s(o + e, t) - s(o - e, t)) / (e * 2),
      (s(o, t + e) - s(o, t - e)) / (e * 2),
    );
  }
  top(o, t, e) {
    let s = -Infinity;
    for (const [i, n] of [
      [0, 0],
      [e, 0],
      [-e, 0],
      [0, e],
      [0, -e],
    ]) {
      s = Math.max(
        s,
        this.land.height(o + i, t + n) + this.land.canopy(o + i, t + n),
      );
    }
    return s;
  }
}
const se = (h, o, t, e) => t.every(([s, i]) => Math.hypot(h - s, o - i) > e);
function Is(h, o) {
  const t = h.land;
  const e = t.size;
  const s = e / 2;
  const i = Math.max(Math.min(650, e * 0.12) + 150, h.keep);
  let n = {
    score: -Infinity,
    bearing: 0,
  };
  for (let m = 0; m < 16; m++) {
    const b = (m / 16) * Math.PI * 2 + o() * 0.1;
    const [v, y] = sinCos(b);
    const T = s - v * (e / 2 - i);
    const p = s - y * (e / 2 - i);
    const g = [];
    let z = 0;
    for (let S = 1; S <= 12; S++) {
      const P = 250 + (S / 12) * 1600;
      for (const A of [-0.3, 0, 0.3]) {
        const R = T + v * P - y * A * P;
        const j = p + y * P + v * A * P;
        g.push(t.height(R, j));
        if (h.isWet(R, j)) {
          z++;
        }
      }
    }
    const E = g.reduce((S, P) => S + P, 0) / g.length;
    const L =
      Math.sqrt(g.reduce((S, P) => S + (P - E) ** 2, 0) / g.length) +
      (z / g.length) * 300 +
      o() * 15;
    if (L > n.score) {
      n = {
        score: L,
        bearing: b,
      };
    }
  }
  const [a, r] = sinCos(n.bearing);
  const l = s - a * (e / 2 - i);
  const c = s - r * (e / 2 - i);
  const d = h.top(l, c, 220) + 130;
  const f = 1150;
  const x = l + a * f;
  const u = c + r * f;
  return {
    panel: 0,
    name: "From on high, by night",
    eye: [l, d, c],
    at: [x, t.height(x, u), u],
    fov: 21,
    palette: CHAPTER_IDS[0],
    roll: o(),
    stand: null,
  };
}
function me(h, o, t, e, { lift: s, fov: i, not: n }) {
  const a = h.land;
  const r = [];
  for (const [x, u, m] of h.points()) {
    const b = h.toWater[m];
    if (!h.wet[m] && !(b < 20) && !(b > 120) && !!h.inside(x, u, 300)) {
      r.push([x, u]);
    }
  }
  for (let x = r.length - 1; x > 0; x--) {
    const u = Math.floor(o() * (x + 1));
    [r[x], r[u]] = [r[u], r[x]];
  }
  let l = {
    score: -Infinity,
    x: 0,
    z: 0,
    y: 0,
    b: 0,
  };
  for (const [x, u] of r.slice(0, 180)) {
    if (!h.open(x, u)) {
      continue;
    }
    const m = a.height(x, u) + s;
    for (let b = 0; b < 24; b++) {
      const v = (b / 24) * Math.PI * 2;
      if (
        n &&
        Math.hypot(x - n.eye[0], u - n.eye[2]) < 900 &&
        Ls(v, n.bearing) < _t * 70
      ) {
        continue;
      }
      const [y, T] = sinCos(v);
      let p = 0;
      let g = false;
      let z = false;
      let E = false;
      let k = false;
      for (let S = 30; S <= 2400; S += 30) {
        const P = x + y * S;
        const A = u + T * S;
        if (!h.inside(P, A, 40)) {
          E = S < 1600;
          break;
        }
        const R = h.wetNear(P, A);
        if (R && S <= 1600) {
          p += 30;
        }
        if (R) {
          k = true;
        } else if (k && S > 350) {
          g = true;
        }
        const j = a.height(P, A) + a.canopy(P, A);
        if (S < 500 && j > m - 2 - S * 0.015) {
          z = true;
          break;
        }
      }
      if (z || E || p < 300) {
        continue;
      }
      const L = p + (g ? 500 : 0) + o() * 60;
      if (h.inside(x, u, h.keep) && L > l.score) {
        l = {
          score: L,
          x,
          z: u,
          y: m,
          b: v,
        };
      }
    }
  }
  if (l.score === -Infinity) {
    return null;
  }
  const [c, d] = sinCos(l.b);
  const f = 1200;
  return {
    panel: t,
    name: e,
    eye: [l.x, l.y, l.z],
    at: [l.x + c * f, l.y - f * Math.tan(_t * 2.2), l.z + d * f],
    fov: i,
    palette: CHAPTER_IDS[t],
    roll: o(),
    stand: null,
    bearing: l.b,
  };
}
function Gt(h, o, t, e, s) {
  const i = h.land;
  const n = i.size / 2;
  let a = {
    score: -Infinity,
    x: n,
    z: n,
  };
  for (const [x, u, m] of h.points()) {
    if (
      h.wet[m] ||
      !h.inside(x, u, 500) ||
      o() < 0.7 ||
      !h.inside(x, u, h.keep)
    ) {
      continue;
    }
    const b = i.height(x, u) + o() * 20;
    if (b > a.score) {
      a = {
        score: b,
        x,
        z: u,
      };
    }
  }
  const r = Math.atan2(n - a.x, n - a.z) + (o() - 0.5) * 0.8;
  const [l, c] = sinCos(r);
  const d = h.top(a.x, a.z, 40) + 25;
  const f = 1400;
  return {
    panel: t,
    name: e,
    eye: [a.x, d, a.z],
    at: [a.x + l * f, d - f * Math.tan(_t * 3), a.z + c * f],
    fov: s,
    palette: CHAPTER_IDS[t],
    roll: o(),
    stand: null,
  };
}
function Ns(h, o, t) {
  const e = h.land;
  const s = 110 + o() * 45;
  const i = s * 1.3;
  const n = [];
  for (const [r, l, c] of h.points()) {
    if (
      !h.wet[c] &&
      !h.trees[c] &&
      !(h.toWater[c] < 60) &&
      !!h.inside(r, l, 350) &&
      !!se(r, l, t, 300)
    ) {
      n.push([r, l]);
    }
  }
  for (let r = n.length - 1; r > 0; r--) {
    const l = Math.floor(o() * (r + 1));
    [n[r], n[l]] = [n[l], n[r]];
  }
  const a = o() * Math.PI * 2;
  for (const [r, l] of n) {
    if (!h.open(r, l) || h.slope(r, l, 20) > 0.12) {
      continue;
    }
    const c = e.height(r, l);
    for (let d = 0; d < 12; d++) {
      const f = a + (d / 12) * Math.PI * 2;
      const [x, u] = sinCos(f);
      const m = r - x * i;
      const b = l - u * i;
      if (!h.inside(m, b, Math.max(200, h.keep)) || !h.open(m, b)) {
        continue;
      }
      const v = e.height(m, b);
      if (Math.abs(v - c) > 12 || h.slope(m, b) > 0.2) {
        continue;
      }
      let y = false;
      for (let T = 0.2; T < 0.9 && !y; T += 0.1) {
        y =
          e.height(m + x * i * T, b + u * i * T) +
            e.canopy(m + x * i * T, b + u * i * T) >
          v + 4;
      }
      if (!y) {
        return {
          panel: 2,
          name: "Under the rock",
          eye: [m, v + 2.2, b],
          at: [r, c + s * 0.55, l],
          fov: 62,
          palette: CHAPTER_IDS[2],
          roll: o(),
          stand: {
            kind: "tower",
            at: [r, c - s * 0.02, l],
            yaw: o() * Math.PI * 2,
            scale: [s * 0.55, s, s * 0.55 * (0.8 + o() * 0.3)],
          },
        };
      }
    }
  }
  return Gt(h, o, 2, "Under the rock", 62);
}
function Os(h, o, t, e) {
  const s = h.land;
  const i = s.size / 2;
  const n = t
    .filter((I) => h.inside(I.x, I.z, 400))
    .sort((I, _) => _.homes - I.homes);
  const a = (() => {
    const _ = n.find((O) => se(O.x, O.z, e, 250)) ?? n[0];
    if (_) {
      return [_.x, _.z];
    }
    let H = [i, i];
    let V = 0;
    for (const [O, Y, N] of h.points()) {
      if (h.wet[N] && h.inside(O, Y, 500)) {
        let C = Infinity;
        for (let B = 0; B < 8; B++) {
          const [J, F] = sinCos((B / 8) * Math.PI * 2);
          for (let tt = 30; tt < 600; tt += 30) {
            if (!h.wetNear(O + J * tt, Y + F * tt)) {
              C = Math.min(C, tt);
              break;
            }
          }
        }
        if (C < Infinity && C > V) {
          V = C;
          H = [O, Y];
        }
      }
    }
    return H;
  })();
  const [r, l] = a;
  const c = s.height(r, l);
  const d = 480;
  let f = {
    h: -Infinity,
    x: r,
    z: l + d,
  };
  const x = o() * Math.PI * 2;
  for (let I = 0; I < 16; I++) {
    const [_, H] = sinCos(x + (I / 16) * Math.PI * 2);
    const V = r + _ * d;
    const O = l + H * d;
    if (!h.inside(V, O, 250)) {
      continue;
    }
    const Y = h.top(V, O, 60) + o() * 8;
    if (h.inside(V, O, h.keep) && Y > f.h) {
      f = {
        h: Y,
        x: V,
        z: O,
      };
    }
  }
  const u = s.size;
  const m = Math.min(h.keep, u / 2);
  f.x = Math.min(u - m, Math.max(m, f.x));
  f.z = Math.min(u - m, Math.max(m, f.z));
  const b = r - f.x;
  const v = l - f.z;
  const y = Math.hypot(b, v) || 1;
  const [T, p] = [b / y, v / y];
  const g = Math.max(h.top(f.x, f.z, 60) + 60, c + d * Math.tan(_t * 30));
  const z = 9;
  const E = 7;
  const k = 1.3;
  let L = 160;
  let S = f.x;
  let P = f.z;
  let A = s.height(S, P);
  for (let I = 0; I < 4; I++) {
    const _ = k * 0.54 * L - z;
    S = f.x - T * _;
    P = f.z - p * _;
    A = s.height(S, P);
    L = Math.min(260, Math.max(80, (g - E - A) / 0.96));
  }
  const R = A + L * 0.96 + E;
  const j = Math.atan2(R - c, d) - _t * 6;
  return {
    panel: 3,
    name: "Down on the town",
    eye: [f.x, R, f.z],
    at: [f.x + T * 1000, R - Math.tan(j) * 1000, f.z + p * 1000],
    fov: 58,
    near: 2.5,
    palette: CHAPTER_IDS[3],
    roll: o(),
    stand: {
      kind: "butte",
      at: [S, A - L * 0.04, P],
      yaw: o() * Math.PI * 2,
      scale: [k * L, L, k * L],
      rim: {
        edge: z,
        above: E,
        figure: true,
      },
    },
  };
}
function As(h, o, t) {
  const e = h.land;
  const s = [];
  for (const [n, a, r] of h.points()) {
    const l = h.toWater[r];
    if (
      !h.wet[r] &&
      !h.trees[r] &&
      !(l < 15) &&
      !(l > 90) &&
      !!h.inside(n, a, 350) &&
      !!se(n, a, t, 250)
    ) {
      s.push([n, a]);
    }
  }
  for (let n = s.length - 1; n > 0; n--) {
    const a = Math.floor(o() * (n + 1));
    [s[n], s[a]] = [s[a], s[n]];
  }
  const i = 115;
  for (const [n, a] of s) {
    let r = null;
    let l = Infinity;
    for (let p = 0; p < 24; p++) {
      const g = (p / 24) * Math.PI * 2;
      const [z, E] = sinCos(g);
      for (let k = 5; k <= 160; k += 5) {
        if (h.isWet(n + z * k, a + E * k)) {
          if (k < l) {
            l = k;
            r = g;
          }
          break;
        }
      }
    }
    if (r === null) {
      continue;
    }
    const [c, d] = sinCos(r);
    const f = l - 45;
    const x = n + c * f;
    const u = a + d * f;
    if (!h.open(x, u) || h.slope(x, u, 15) > 0.15) {
      continue;
    }
    const m = e.height(x, u);
    const b = x - c * i;
    const v = u - d * i;
    if (!h.inside(b, v, Math.max(200, h.keep)) || !h.open(b, v)) {
      continue;
    }
    const y = e.height(b, v);
    if (y < m - 4 || y > m + 14) {
      continue;
    }
    let T = false;
    for (let p = 0.15; p < 0.85 && !T; p += 0.1) {
      const g = b + c * i * p;
      const z = v + d * i * p;
      T = e.height(g, z) + e.canopy(g, z) > y + 3;
    }
    if (!T) {
      return {
        panel: 4,
        name: "At the water's edge",
        eye: [b, y + 5, v],
        at: [x, m + 4, u],
        fov: 15,
        palette: CHAPTER_IDS[4],
        roll: o(),
        stand: {
          kind: "wreck",
          at: [x, m - 2.5, u],
          yaw: r + Math.PI / 2 + (o() - 0.5) * 0.6,
          scale: [1, 1, 1],
        },
      };
    }
  }
  return Gt(h, o, 4, "At the water's edge", 15);
}
function Cs(h, o, t, e, s = 0) {
  const i = new js(h, Math.min(s, h.size * 0.3));
  const n = Ps(o * 2654435761 + 97);
  const a = Is(i, n);
  const r =
    me(i, n, 1, "Along the shore", {
      lift: 18,
      fov: 14,
      not: null,
    }) ?? Gt(i, n, 1, "Along the shore", 14);
  const l = Ns(i, n, t);
  const c = Os(i, n, e, t);
  const d = As(i, n, [...t, [r.eye[0], r.eye[2]]]);
  const f =
    me(i, n, 5, "Across the lake at dusk", {
      lift: 10,
      fov: 18,
      not:
        "bearing" in r
          ? {
              eye: r.eye,
              bearing: r.bearing,
            }
          : null,
    }) ?? Gt(i, n, 5, "Across the lake at dusk", 18);
  const x = (u) => ({
    panel: u.panel,
    name: u.name,
    eye: u.eye,
    at: u.at,
    fov: u.fov,
    near: u.near,
    palette: u.palette,
    roll: u.roll,
    stand: u.stand,
  });
  return [a, r, l, c, d, f].map(x);
}
function _s(h, o, t, e) {
  return [(t.x + h * t.z) / e, (t.y + o * t.w) / e];
}
function Rs(h, o) {
  const t = Pt(o);
  for (let e = 0; e < t.length; e++) {
    const [s, i, n, a] = t[e];
    if (h[0] > s && h[0] < i && h[1] > n && h[1] < a) {
      return e;
    }
  }
  return null;
}
function ge(h, o) {
  const [t, e, s, i] = Pt(o)[h];
  return [(t + e) / 2, (s + i) / 2];
}
function Vs(h, o, t) {
  const [e, s, i, n] = Pt(o)[h];
  const a = (s - e) / 2 / t;
  const r = (n - i) / 2;
  return [-a, -r, a, r];
}
function Ds(h, o, t, e, s, i) {
  if (h < s || o < s || h > i - s || o > i - s) {
    return 0;
  }
  let n = Infinity;
  if (t > 1e-9) {
    n = Math.min(n, (i - s - h) / t);
  } else if (t < -1e-9) {
    n = Math.min(n, (s - h) / t);
  }
  if (e > 1e-9) {
    n = Math.min(n, (i - s - o) / e);
  } else if (e < -1e-9) {
    n = Math.min(n, (s - o) / e);
  }
  return n;
}
const Vt = Math.PI / 180;
const Hs = 3;
class Ws {
  constructor() {
    defineField(this, "yaw", 0);
    defineField(this, "pitch", 0);
    defineField(this, "live", false);
    defineField(this, "asked", false);
    defineField(this, "now", new Qt());
    defineField(this, "ref", new Qt());
    defineField(this, "rel", new Qt());
    defineField(this, "e", new qe());
    defineField(this, "v", new st());
    defineField(this, "heard", (o) => {
      if (o.beta !== null && o.gamma !== null) {
        this.e.set(o.beta * Vt, o.gamma * Vt, (o.alpha ?? 0) * Vt, "ZXY");
        this.now.setFromEuler(this.e);
        if (!this.live) {
          this.ref.copy(this.now);
        }
        this.live = true;
      }
    });
    window.addEventListener("deviceorientation", this.heard);
  }
  ask() {
    if (this.asked) {
      return;
    }
    this.asked = true;
    const o =
      typeof DeviceOrientationEvent === "undefined"
        ? null
        : DeviceOrientationEvent;
    if (o != null && o.requestPermission) {
      o.requestPermission().catch(() => {});
    }
  }
  update(o) {
    if (!this.live) {
      return;
    }
    this.ref.slerp(this.now, 1 - Math.exp(-o / Hs));
    this.rel.copy(this.now).invert().multiply(this.ref);
    const t = this.v.set(0, 0, 1).applyQuaternion(this.rel);
    const e = this.turned() * Vt;
    const s = Math.cos(e);
    const i = Math.sin(e);
    const n = t.x * s + t.y * i;
    const a = -t.x * i + t.y * s;
    const r = Math.max(0.2, t.z);
    this.yaw = q.clamp(Math.atan2(n, r), -1, 1);
    this.pitch = q.clamp(Math.atan2(a, r), -1, 1);
  }
  turned() {
    const o = screen.orientation;
    if (o && typeof o.angle == "number") {
      return o.angle;
    }
    const t = window.orientation;
    if (typeof t == "number") {
      return t;
    } else {
      return 0;
    }
  }
  dispose() {
    window.removeEventListener("deviceorientation", this.heard);
  }
}
const DEGREES = Math.PI / 180;
const Bs =
  typeof matchMedia == "function" && matchMedia("(hover: hover)").matches;
const Zt = 5;
const St = 1;
function Ks() {
  return {
    spread: 1,
    depth: 1,
    frame: Kt() ? 1 : 0.8,
    underPointer: Bs,
    drift: 9,
    driftOver: 3.5,
    driftEvery: 18,
    over: 2,
    rest: 6,
    peer: 22,
    peerOver: 14,
    peerUnder: 8,
    tilt: 1.2,
    focus: 0.2,
    focusMost: 0.9,
    pitch: 7,
    props: true,
    shots: !Kt(),
    panelsDepth: 0.6,
    panelsPeek: 0.5,
  };
}
const we = 24;
const smootherstep = (h) => {
  const o = q.clamp(h, 0, 1);
  return o * o * o * (o * (o * 6 - 15) + 10);
};
const Gs = 1.1;
const He = 1.6;
const Us = He + 1.4;
const $s = 1.9;
const qt = 0.32;
const ye = 0.75;
const Ys = 1.2;
const Qs = 1.4;
const xe = 0.25;
const ve = 0.7;
const Fs = 1.6;
const Xs = 0.057800000000000004;
const Zs = 250;
const qs = 600;
const Dt = 2.9;
const be = 0.75;
const Me = 0.9;
const ke = 1.2;
const ze = 0.09;
const Js = 1.5;
const tn = 1.1;
const en = 1;
const sn = 1.2;
class nn extends is {
  constructor(t, e, s, i = null) {
    super(t, e, s, null);
    defineField(this, "theatre", Ks());
    defineField(this, "guide", new rs(this));
    defineField(this, "box", ks());
    defineField(this, "sheets");
    defineField(this, "props");
    defineField(this, "shots", []);
    defineField(this, "album", new Ss());
    defineField(this, "shooting", null);
    defineField(this, "reshoot", null);
    defineField(this, "pageOut", false);
    defineField(this, "blank", 0);
    defineField(this, "making", "Forming the land");
    defineField(this, "startAt", 0);
    defineField(this, "rehold", 0);
    defineField(this, "views", []);
    defineField(this, "built", null);
    defineField(this, "at", 0);
    defineField(this, "ready", false);
    defineField(this, "caption", null);
    defineField(this, "within", null);
    defineField(this, "slug", "moebius-strip");
    defineField(this, "shotName", "moebius-strip");
    defineField(this, "asked");
    defineField(this, "nextId", 1);
    defineField(this, "opening", 0);
    defineField(this, "holdFor", 0);
    defineField(this, "spreadNow", 0);
    defineField(this, "change", null);
    defineField(this, "roamed", null);
    defineField(this, "closeK", 0);
    defineField(this, "eyeShown", {
      yaw: 0,
      pitch: 0,
      lean: 0,
      breath: 0,
    });
    defineField(this, "eyeHeld", null);
    defineField(this, "focusNow", null);
    defineField(this, "outT", null);
    defineField(this, "move", null);
    defineField(this, "cutQueued", false);
    defineField(this, "calm", 0);
    defineField(this, "autoK", 1);
    defineField(this, "driftT", 0);
    defineField(this, "tilt", new Ws());
    defineField(this, "panel", 1);
    defineField(this, "onPanel", false);
    defineField(this, "overPanel", false);
    defineField(this, "alive", 1);
    defineField(this, "press", null);
    defineField(this, "push", null);
    defineField(this, "handOver", null);
    defineField(this, "hovered", null);
    defineField(
      this,
      "door",
      new It(1, 1, {
        type: Nt,
        depthBuffer: false,
        generateMipmaps: false,
      }),
    );
    defineField(this, "waitFrames", 0);
    defineField(this, "resizeIn", 0);
    defineField(this, "peering", {
      yaw: 0,
      pitch: 0,
      lean: 0,
    });
    defineField(this, "peerGoal", {
      yaw: 0,
      pitch: 0,
      lean: 0,
    });
    defineField(this, "drag", null);
    defineField(this, "idle", Infinity);
    defineField(this, "highest", 0);
    defineField(this, "v", new st());
    defineField(this, "lastTile", null);
    this.theatreEvents = e;
    this.asked = i;
    this.tour.settings.vary = 0;
    this.cameraSettings.inlandStops = true;
    this.cameraSettings.inland = 0;
    this.props = new as(t.scene);
    this.sheets = new Es(t, this.print, Zt, Kt() ? 1536 : 2560);
    const n = (r) => this.print.tintOf(r);
    t.setShown(
      zs(
        this.sheets.all,
        this.box,
        {
          paper: n("paper"),
          ink: n("ink"),
          sky: n("sky"),
          skyTop: n("skyTop"),
          horizon: n("horizon"),
          sand: n("sand"),
          sandShade: n("sandShade"),
          mesa: n("mesa"),
          mesaShade: n("mesaShade"),
          moon: n("moon"),
          moonShade: n("moonShade"),
          glow: n("glow"),
          water: n("water"),
          waterDeep: n("waterDeep"),
          building: n("building"),
          window: n("window"),
        },
        this.theatre.shots
          ? {
              album: this.album.target.texture,
              slots: this.album.slots,
              shown: this.album.shown,
              size: this.album.size,
              time: this.album.time,
              drawing: this.album.drawing,
              lit: this.album.lit,
              layers: this.album.layers.map((r) => r.texture),
              layered: this.album.layered,
              peek: this.album.peek,
              depth: this.album.depth,
            }
          : null,
        this.theatre.shots ? this.door.texture : null,
      ),
    );
    const a = this.print.onTinted;
    this.print.onTinted = () => {
      a();
      this.recutAll("following");
    };
    this.hand();
  }
  makePrint() {
    return new hs(this);
  }
  listen() {}
  begin() {
    const t = this.tour;
    t.stop();
    const e = t.places();
    this.views = [];
    const s = this.cutLand();
    for (const c of e) {
      if (c.kind === "hill") {
        continue;
      }
      const d = t.groundView(c, {
        pitch: this.theatre.pitch * DEGREES,
        clear: (f) => this.clearAhead(f, s),
      });
      if (d) {
        this.views.push({
          sight: c,
          pose: d,
          plan: null,
        });
      }
    }
    const i = this.board;
    if (i) {
      let c = 0;
      const d = 96;
      for (let f = 0; f <= d; f++) {
        for (let x = 0; x <= d; x++) {
          c = Math.max(c, s.top((x / d) * i.size, (f / d) * i.size));
        }
      }
      this.highest = c + 5;
    }
    const n = this.asked;
    this.asked = null;
    const a =
      n !== null && this.views.length
        ? ((n % this.views.length) + this.views.length) % this.views.length
        : 0;
    if (!this.views.length) {
      this.events.onError("Nothing settled to look at: settle anew.");
      return;
    }
    this.findPageShots();
    const r = this.shots.map((c) => c.panel);
    const l = this.change;
    if (this.ready) {
      if (l != null && l.settling) {
        l.to = a;
        l.settling = false;
        if (!this.shoot(r, true, "change")) {
          this.doing("Finding the view");
        }
      } else {
        this.next(a);
      }
    } else {
      this.startAt = a;
      if (!this.shoot(r, true, "first")) {
        this.firstView(a);
      }
    }
  }
  findPageShots() {
    this.shots = [];
    const t = this.board;
    if (!t || !this.theatre.shots) {
      return;
    }
    const e = ce(this)
      .groups.filter(
        (s) => s.kind === "town" || s.kind === "village" || s.kind === "hamlet",
      )
      .map((s) => ({
        x: s.x,
        z: s.z,
        homes: s.homes,
      }));
    this.shots = Cs(
      yt(t),
      this.seed,
      this.views.map((s) => [s.sight.x, s.sight.z]),
      e,
      this.cameraSettings.inland + Zs,
    );
  }
  shoot(t, e, s = null, i = false) {
    if (!t.length || !this.shots.length || this.shooting) {
      return false;
    }
    const { x: n, y: a } = this.sheets.size;
    const r = this.stage.camera.aspect;
    if (!e) {
      if (i || !this.album.fits(n, a, r)) {
        this.album.plan(this.stage.renderer, n, a, r);
        t = this.shots.map((l) => l.panel);
        this.pageOut = false;
      }
    }
    this.shooting = {
      draft: e,
      queue: t,
      k: 0,
      stood: false,
      frames: 0,
      layer: -1,
      cut: 0,
      then: s,
      scratch: new It(n, a, {
        type: Nt,
        depthBuffer: false,
        generateMipmaps: false,
      }),
      fov: this.stage.camera.fov,
      near: this.stage.camera.near,
    };
    return true;
  }
  shootNext() {
    const t = this.shooting;
    if (!t || !this.settled) {
      return;
    }
    const e = t.queue[t.k];
    const s = this.shots.find((i) => i.panel === e);
    if (!s) {
      if (++t.k >= t.queue.length) {
        this.shot();
      }
      return;
    }
    if (!t.stood) {
      if (t.draft) {
        this.doing(`Pencilling the page · ${t.k + 1} of ${t.queue.length}`);
      }
      this.standShot(s);
      t.stood = true;
      t.frames = t.draft ? 0 : we;
      t.layer = -1;
      return;
    }
    if (!(t.frames-- > 0)) {
      if (t.layer < 0) {
        this.print.sheet.kind.value = 0;
        if (t.draft) {
          this.stage.capture(t.scratch);
        } else {
          this.print.inPalette(s.palette, () => this.stage.capture(t.scratch));
          this.album.put(this.stage.renderer, t.scratch.texture, e);
          t.layer = 0;
          t.cut = this.panelCut(s.stand);
          return;
        }
      } else {
        const i = t.layer;
        this.print.inPalette(s.palette, () =>
          this.cutLayer(t.scratch, i, t.cut),
        );
        this.album.putLayer(this.stage.renderer, t.scratch.texture, e, i);
        if (++t.layer < At) {
          return;
        }
      }
      t.stood = false;
      if (++t.k >= t.queue.length) {
        this.shot();
      }
    }
  }
  standShot(t, e = false) {
    var y;
    var T;
    var p;
    const s = this.stage.camera;
    const i = this.sheets.size.y;
    this.held = false;
    const n = Math.tan((t.fov * DEGREES) / 2);
    const [, , a, r] = Pt(
      ((T = (y = this.current) == null ? undefined : y.plan) == null
        ? undefined
        : T.aspect) ?? s.aspect,
    )[t.panel];
    const l = e ? ((r - a) * i) / 2 : this.cropHigh(t.panel);
    s.fov = (Math.atan((n * i) / l) * 2) / DEGREES;
    s.near = Math.min(
      t.near ?? Infinity,
      ((p = this.shooting) == null ? undefined : p.near) ?? s.near,
    );
    const c = new st(...t.eye);
    const d = new st(...t.at);
    const f = t.stand;
    let x = null;
    let u = 0;
    if (f != null && f.rim) {
      this.props.stand(
        f.kind,
        f.at,
        f.yaw,
        f.scale,
        this.board ? yt(this.board) : null,
      );
      const g = d.clone().sub(c).setY(0).normalize();
      const z = f.at[1] + f.scale[1];
      const E = this.props.rimOf(z - f.scale[1] * 0.04, [g.x, g.z]);
      if (E) {
        const k = E.clone()
          .addScaledVector(g, -f.rim.edge)
          .setY(z + f.rim.above)
          .sub(c);
        c.add(k);
        d.add(k);
        if (f.rim.figure) {
          const L = E.clone()
            .addScaledVector(g, -1.2)
            .add(new st(-g.z, 0, g.x).multiplyScalar(1.5))
            .setY(z - 0.1);
          u = Math.atan2(d.x - c.x, d.z - c.z) + 0.25;
          x = this.props.standOnTop(L, u, Dt);
          if (x) {
            const S = x.clone().sub(L).setY(0);
            c.add(S);
            d.add(S);
          }
        }
      }
    }
    s.position.copy(c);
    s.up.set(0, 1, 0);
    s.lookAt(d);
    s.updateProjectionMatrix();
    s.updateMatrixWorld();
    const m = s.matrixWorld.elements;
    const b = new st(-m[8], -m[9], -m[10]);
    this.print.compose(Math.atan2(b.x, b.z), t.roll);
    this.props.group.visible = true;
    const v = this.board;
    if (v && this.theatre.props) {
      this.props.place(
        {
          eye: s.position.clone(),
          ahead: b,
          right: new st(m[0], m[1], m[2]),
          up: new st(m[4], m[5], m[6]),
          tanHalf: Math.tan((s.fov * DEGREES) / 2),
          aspect: s.aspect,
          subject: s.position.distanceTo(d),
        },
        yt(v),
        this.seed * 101 + 1000 + t.panel,
        this.builtOn(),
      );
    } else {
      this.props.hide();
    }
    if (f) {
      this.props.stand(f.kind, f.at, f.yaw, f.scale, v ? yt(v) : null);
    }
    if (x) {
      this.props.stand("traveller", [x.x, x.y, x.z], u, [Dt, Dt, Dt]);
    }
  }
  panelCut(t) {
    var r;
    const e = this.stage.camera;
    e.updateMatrixWorld();
    const s = e.matrixWorld.elements;
    const i = [e.position.x, e.position.y, e.position.z];
    const n = [-s[8], -s[9], -s[10]];
    if (t) {
      const l = this.props.standBox(t.kind);
      if ((r = t.rim) != null && r.figure) {
        l.union(this.props.standBox("traveller"));
      }
      let c = 0;
      for (const d of [l.min.x, l.max.x]) {
        for (const f of [l.min.y, l.max.y]) {
          for (const x of [l.min.z, l.max.z]) {
            c = Math.max(
              c,
              (d - i[0]) * n[0] + (f - i[1]) * n[1] + (x - i[2]) * n[2],
            );
          }
        }
      }
      if (c > e.near) {
        return c + 10;
      }
    }
    const a = de(
      {
        eye: i,
        right: [s[0], s[1], s[2]],
        up: [s[4], s[5], s[6]],
        ahead: n,
        tanHalf: Math.tan((e.fov * DEGREES) / 2),
        aspect: e.aspect,
      },
      this.cutLand(),
      {
        from: Math.max(e.near, 1),
      },
    );
    return Math.max(
      e.near + 1,
      pe(a, {
        sheets: 2,
      })[0] ?? 250,
    );
  }
  cutLayer(t, e, s) {
    const i = this.stage.camera;
    const n = i.near;
    const a = this.print.sheet;
    if (e < At - 1) {
      if (e > 0) {
        i.near = Math.max(n, s);
      }
      a.kind.value = 1;
      a.to.value = e === 0 ? s : 1000000000;
    } else {
      i.near = i.far * 0.96;
      a.kind.value = 4;
      a.to.value = 1000000000;
    }
    i.updateProjectionMatrix();
    this.stage.capture(t);
    i.near = n;
    i.updateProjectionMatrix();
    a.kind.value = 0;
  }
  cropHigh(t) {
    const { x: e, y: s } = this.sheets.size;
    const i = this.album.crop(t);
    if (i && this.album.fits(e, s, this.stage.camera.aspect)) {
      return i.h;
    }
    const [, , n, a] = Pt(this.stage.camera.aspect)[t];
    return Math.max(8, Math.min(s, Math.round(((a - n) * s) / 2)));
  }
  shot() {
    const t = this.shooting;
    if (!t) {
      return;
    }
    this.shooting = null;
    t.scratch.dispose();
    const e = this.stage.camera;
    e.fov = t.fov;
    e.near = t.near;
    e.updateProjectionMatrix();
    if (t.draft) {
      this.reshoot = {
        in: 0,
        panels: new Set(this.shots.map((s) => s.panel)),
        fresh: true,
      };
      if (t.then === "first") {
        this.firstView(this.startAt);
      }
    } else {
      this.putBack();
    }
    this.events.onChange();
  }
  putBack() {
    const t = this.views[this.at];
    if (t) {
      this.standView(t, this.at);
    }
    if (this.roamed) {
      this.standView(this.roamed, null);
    }
    this.rehold = 30;
  }
  stopShooting() {
    const t = this.shooting;
    if (!t || t.draft) {
      return;
    }
    this.shooting = null;
    t.scratch.dispose();
    const e = this.stage.camera;
    e.fov = t.fov;
    e.near = t.near;
    e.updateProjectionMatrix();
    this.putBack();
    const s = t.queue.slice(t.k);
    const i = this.reshoot;
    this.reshoot = {
      in: 1.5,
      panels: new Set([...((i == null ? undefined : i.panels) ?? []), ...s]),
      fresh: (i == null ? undefined : i.fresh) ?? false,
    };
  }
  reshootPage() {
    if (this.ready) {
      this.stopShooting();
      this.findPageShots();
      this.reshoot = {
        in: 0,
        panels: new Set(this.shots.map((t) => t.panel)),
        fresh: true,
      };
      return true;
    } else {
      return false;
    }
  }
  get current() {
    return this.roamed ?? this.views[this.at] ?? null;
  }
  firstView(t) {
    this.doing("Finding the view");
    this.at = t;
    this.roamed = null;
    this.standAt(t);
    for (const e of this.sheets.all) {
      e.dirty = true;
    }
    this.waitFrames = 40;
    this.change = null;
    this.opening = 0;
    this.spreadNow = 0;
  }
  next(t = this.at + 1) {
    var s;
    if (
      !this.ready ||
      !this.views.length ||
      this.change ||
      this.within ||
      ((s = this.shooting) != null && s.draft)
    ) {
      return;
    }
    this.stopShooting();
    const e = this.views.length;
    this.changeTo(((t % e) + e) % e, false);
  }
  changeTo(t, e) {
    this.say(null);
    if (e) {
      this.pageOut = true;
      this.reshoot = null;
      this.doing("Clearing the panel");
    }
    this.doorway(false);
    const s = new Map();
    [this.sheets.all[Zt], ...[...this.sheets.land].reverse()].forEach((n, a) =>
      s.set(n, {
        delay: a * ze,
        side: a % 2 ? 1 : -1,
      }),
    );
    this.change = {
      phase: "out",
      t: 0,
      flats: s,
      to: t,
      settling: e,
      anew: e,
      gone: null,
      stood: false,
      drafts: 0,
    };
    this.events.onChange();
  }
  standAt(t) {
    const e = this.views[t];
    if (e) {
      this.standView(e, t);
    }
  }
  standView(t, e) {
    const s = this.camera;
    if (!s) {
      return;
    }
    this.held = false;
    s.snap(t.pose);
    const i = this.stage.camera;
    i.updateMatrixWorld();
    const n = i.matrixWorld.elements;
    const a = de(
      {
        eye: [i.position.x, i.position.y, i.position.z],
        right: [n[0], n[1], n[2]],
        up: [n[4], n[5], n[6]],
        ahead: [-n[8], -n[9], -n[10]],
        tanHalf: Math.tan((i.fov * DEGREES) / 2),
        aspect: i.aspect,
      },
      this.cutLand(),
      {
        from: Math.max(i.near, 1),
      },
    );
    t.plan = {
      id: this.nextId++,
      cuts: pe(a, {
        sheets: Zt,
      }),
      aspect: i.aspect,
      tanHalf: Math.tan((i.fov * DEGREES) / 2),
    };
    if (e === null) {
      return;
    }
    const r = new st(-n[8], -n[9], -n[10]);
    const l =
      (Math.sin((this.seed * 31 + e * 17 + 1) * 12.9898) * 43758.5453) % 1;
    this.print.compose(Math.atan2(r.x, r.z), Math.abs(l));
    this.props.group.visible = this.theatre.props;
    const c = this.board;
    if (c && this.theatre.props) {
      this.props.place(
        {
          eye: i.position.clone(),
          ahead: r,
          right: new st(n[0], n[1], n[2]),
          up: new st(n[4], n[5], n[6]),
          tanHalf: Math.tan((i.fov * DEGREES) / 2),
          aspect: i.aspect,
          subject: t.pose.distance,
        },
        yt(c),
        this.seed * 101 + e,
        this.builtOn(),
      );
    }
  }
  builtOn() {
    var t;
    if (((t = this.built) == null ? undefined : t.views) !== this.views) {
      this.built = {
        views: this.views,
        at: ce(this).groups.map((e) => ({
          x: e.x,
          z: e.z,
          r: e.reach * 0.8,
        })),
      };
    }
    return this.built.at;
  }
  cutLand() {
    const t = this.board;
    if (!t) {
      return {
        size: 1,
        top: () => 0,
        highest: 0,
      };
    }
    const e = yt(t);
    return {
      size: t.size,
      top: (s, i) => e.height(s, i) + e.canopy(s, i) * 0.5,
      highest: this.highest || 100000,
    };
  }
  clearAhead(t, e) {
    const s = this.camera;
    if (!s) {
      return true;
    }
    const i = s.eye(t, this.v);
    i.y = Math.max(i.y, s.floorAt(i.x, i.z));
    const n = t.x - i.x;
    const a = t.z - i.z;
    const r = Math.hypot(n, a);
    if (r < 1) {
      return true;
    }
    const l = n / r;
    const c = a / r;
    const d = this.stage.camera;
    const f = Math.tan((d.fov * DEGREES) / 2) * Math.max(d.aspect, 0.5);
    const x = 14;
    for (const u of [-1, -0.5, 0, 0.5, 1]) {
      const m = l - c * u * f;
      const b = c + l * u * f;
      for (let v = 1; v <= x; v++) {
        const y = (v / x) * 0.8;
        const T = r * y;
        const p = e.top(i.x + m * T, i.z + b * T);
        if (
          p - i.y > Math.max(18, T * 0.05) ||
          (u === 0 && p > i.y + (t.y - i.y) * y + 8)
        ) {
          return false;
        }
      }
    }
    return true;
  }
  recutAll(t = "all") {
    if (this.ready && this.shots.length) {
      const e = this.reshoot;
      this.reshoot = {
        in: 0.6,
        panels: new Set([
          ...((e == null ? undefined : e.panels) ?? []),
          ...this.shots
            .filter((s) => t === "all" || s.palette === null)
            .map((s) => s.panel),
        ]),
        fresh: (e == null ? undefined : e.fresh) ?? false,
      };
    }
    if (!!this.ready && !this.change && !!this.settled) {
      for (const e of this.sheets.all) {
        e.dirty = true;
      }
    }
  }
  reshootWhenStill(t) {
    const e = this.reshoot;
    if (e) {
      e.in -= t;
      if (
        !(e.in > 0) &&
        !!this.ready &&
        !this.change &&
        !this.within &&
        !this.shooting &&
        !(this.opening < 1) &&
        !this.sheets.all.some((s) => s.dirty)
      ) {
        this.reshoot = null;
        this.shoot([...e.panels].sort(), false, null, e.fresh);
      }
    }
  }
  say(t) {
    this.caption = t;
    this.theatreEvents.onCaption(t);
  }
  captionOf(t) {
    return {
      from: 0,
      to: 1000000000,
      title: t.sight.title,
      note: t.sight.note,
    };
  }
  steer(t) {
    this.idle += t;
    const e = this.theatre;
    this.guide.update(t);
    this.stepping(t);
    this.tilt.update(t);
    const s = this.guide.eye;
    const i =
      !s && this.idle > e.rest && !this.drag && !this.press && !this.within;
    const n = this.peerGoal;
    if (s) {
      n.yaw = s.yaw;
      n.pitch = s.pitch;
      n.lean = s.lean;
    } else if (i) {
      n.yaw = 0;
      n.pitch = 0;
      n.lean = 0;
    }
    const a = this.peering;
    const r = 1 - Math.exp(-t * (s ? 2.2 : i ? 0.9 : 6));
    a.yaw += (n.yaw - a.yaw) * r;
    a.pitch += (n.pitch - a.pitch) * r;
    a.lean += (n.lean - a.lean) * r;
    this.autoK +=
      ((i ? 1 : 0) - this.autoK) * (1 - Math.exp(-t * (i ? 0.7 : s ? 1.2 : 5)));
    if (this.ready && this.opening < 1) {
      if (this.holdFor > 0) {
        this.holdFor -= t;
      } else {
        this.opening = Math.min(1, this.opening + t / 2.6);
      }
      if (this.opening >= 1 && this.current) {
        this.events.onChange();
      }
    }
    const l = smootherstep(this.opening);
    const c = !e.underPointer || s || this.overPanel || this.tilt.live ? 1 : 0;
    this.alive += (c - this.alive) * (1 - Math.exp(-t * 3));
    const d = this.within;
    const x =
      !!d && !d.visit && d.phase !== "opening" ? 0 : e.spread * l * this.alive;
    this.spreadNow +=
      (x - this.spreadNow) *
      (this.opening < 1 ? 1 : 1 - Math.exp(-t * (d && !d.visit ? 4 : 2.4)));
    if (this.change) {
      this.flats(t);
    }
    this.sheets.fade(Math.min(t, 1 / 30), Js);
    const u = this.change;
    const m = u != null && u.anew && u.phase !== "in" ? 1 : 0;
    const b = Math.min(t, 1 / 30);
    this.blank =
      m > this.blank
        ? Math.min(1, this.blank + b / en)
        : Math.max(0, this.blank - b / sn);
    this.box.blank.value = smootherstep(this.blank);
    const v = !!this.change || this.sheets.all.some((T) => T.dirty);
    const y = Math.min(t, 1 / 30);
    this.calm +=
      ((v ? 0 : 1) - this.calm) * (1 - Math.exp(-y * (v ? 2.4 : 1.2)));
    if (this.opening > 0) {
      this.driftT += y * this.calm;
    }
    this.placeBox(l, y);
  }
  drawn(t = 1 / 60) {
    var s;
    super.drawn();
    this.shootNext();
    this.reshootWhenStill(t);
    const e =
      this.theatre.shots && this.shots.some((i) => !this.album.has(i.panel));
    this.album.depth.value = this.theatre.panelsDepth;
    this.album.tick(
      t,
      this.pageOut,
      this.pageOut || e,
      this.within
        ? (((s = this.within.visit) == null ? undefined : s.panel) ?? null)
        : this.hovered,
    );
    if (
      this.rehold > 0 &&
      --this.rehold === 0 &&
      !this.within &&
      !this.change &&
      !this.shooting
    ) {
      this.held = true;
    }
    if (this.sheets.stale) {
      this.resizeIn = 0.35;
      this.sheets.fit();
    } else if (
      this.resizeIn > 0 &&
      ((this.resizeIn -= 1 / 60),
      this.resizeIn <= 0 && this.ready && !this.change)
    ) {
      this.stopShooting();
      this.sheets.resize();
      if (!this.within) {
        const a = this.current;
        if (a) {
          this.standView(a, null);
        }
      }
      const { x: i, y: n } = this.sheets.size;
      if (
        this.shots.length &&
        !this.album.fits(i, n, this.stage.camera.aspect)
      ) {
        this.reshoot = {
          in: 0.8,
          panels: new Set(this.shots.map((a) => a.panel)),
          fresh: false,
        };
      }
    }
    this.cutNext();
  }
  cutNext() {
    const t = this.current;
    const e = t == null ? undefined : t.plan;
    const s = this.change;
    if (!e || !this.settled || this.shooting || (s && s.phase !== "cut")) {
      return;
    }
    const i = this.within;
    if (i && (i.visit || i.phase !== "cutting")) {
      return;
    }
    if (this.waitFrames > 0) {
      this.waitFrames--;
      return;
    }
    const n = this.sheets.all.find((a) => a.dirty);
    if (n && i) {
      if (!this.cutQueued) {
        this.cutQueued = true;
        queueMicrotask(() => {
          var a;
          this.cutQueued = false;
          if (
            ((a = this.within) == null ? undefined : a.phase) === "cutting" &&
            n.dirty
          ) {
            this.sheets.cut(n, e);
          }
        });
      }
      return;
    }
    if (n) {
      if ((s != null && s.anew) || !this.ready) {
        const a = this.sheets.all;
        const r = a.filter((l) => l.dirty).length;
        this.doing(`Cutting the sheets · ${a.length - r + 1} of ${a.length}`);
      }
      this.sheets.cut(n, e, !!s && !s.anew);
    }
    if (!this.sheets.all.some((a) => a.dirty)) {
      if (s) {
        s.phase = "in";
        s.t = 0;
        if (s.anew) {
          this.doing(null);
        }
        return;
      }
      if (i) {
        this.held = true;
        this.stage.shownOn = true;
        i.phase = "opening";
        this.outT = 0;
        this.say(t ? this.captionOf(t) : null);
        this.events.onChange();
        return;
      }
      this.held = true;
      if (!this.ready) {
        this.doing(null);
        this.ready = true;
        this.holdFor = 1;
        this.say(t ? this.captionOf(t) : null);
        this.theatreEvents.onReady();
        this.events.onChange();
      }
    }
  }
  flats(t) {
    var i;
    const e = this.change;
    if (!e) {
      return;
    }
    e.t += Math.min(t, 1 / 30);
    const s = ze * (e.flats.size - 1);
    if (e.phase === "out") {
      for (const [n, a] of e.flats) {
        const r = smootherstep((e.t - a.delay) / be);
        n.place.y = a.side * ke * r * r;
      }
      if (e.t >= s + be) {
        e.phase = "wait";
        e.t = 0;
        if ((i = e.gone) != null) {
          i.call(e);
        }
        e.gone = null;
      }
    } else if (e.phase === "wait") {
      if (e.settling) {
        if (this.board && this.camera && ++e.drafts % 4 === 0) {
          this.sheets.draft(this.sheets.land[0]);
        }
        return;
      }
      if (this.shooting || e.t < 0.15) {
        return;
      }
      if (!e.stood) {
        if (e.anew) {
          this.doing("Finding the view");
        }
        this.at = e.to;
        this.roamed = null;
        this.standAt(e.to);
        e.stood = true;
        return;
      }
      this.sheets.draft(this.sheets.land[0]);
      for (const n of this.sheets.all) {
        n.dirty = true;
      }
      this.waitFrames = 8;
      e.phase = "cut";
      e.t = 0;
    } else if (e.phase === "in") {
      if (!this.caption && this.current) {
        this.say(this.captionOf(this.current));
      }
      for (const [n, a] of e.flats) {
        const r = smootherstep((e.t - a.delay) / Me);
        const l = 1 - (1 - r) * (1 - r);
        n.place.y = -a.side * ke * (1 - l);
      }
      if (e.t >= s + Me) {
        for (const n of e.flats.keys()) {
          n.place.y = 0;
        }
        this.change = null;
        this.held = true;
        this.events.onChange();
      }
    }
  }
  placeBox(t, e) {
    var H;
    var V;
    const s = this.theatre;
    const i = this.box;
    const n = St + s.depth;
    i.front.value = St;
    i.back.value = n;
    const a = this.sheets.all;
    const r = a.length;
    const l = this.spreadNow;
    const c = this.focusSheet();
    this.focusNow =
      this.focusNow === null
        ? c
        : this.focusNow + (c - this.focusNow) * (1 - Math.exp(-e * 2));
    const d = this.focusNow;
    a.forEach((O, Y) => {
      const N = O.place;
      N.x = n - s.depth * l * (1 - Y / (r - 1));
      const C = Math.abs(Y - d);
      N.z = Math.min(s.focusMost, C * s.focus) * l;
      N.w = O.kind === "sky" ? 1 - i.blank.value : 1;
    });
    i.rim.value = q.smoothstep(l, 0.04, 0.4);
    i.shade.value = q.smoothstep(l, 0.02, 0.5);
    const f = (H = this.current) == null ? undefined : H.plan;
    const x = this.stage.camera;
    if (f) {
      i.cutAspect.value = f.aspect;
    }
    i.cutTan.value = f ? f.tanHalf : Math.tan((x.fov * DEGREES) / 2);
    i.aspect.value = x.aspect;
    i.screen.value = Math.max(1, this.stage.canvas.clientHeight);
    const u = t * (1 - smootherstep(this.closeK));
    const m = (Math.PI * 2) / Math.max(1, s.driftEvery);
    const b = this.driftT;
    const v = this.autoK * (this.tilt.live ? 0.5 : 1);
    const y = this.peering;
    const T = this.tilt;
    const p = s.tilt;
    const g = q.clamp(
      s.drift * DEGREES * Math.sin(m * b) * v + y.yaw + T.yaw * p,
      -s.peer * DEGREES,
      s.peer * DEGREES,
    );
    const z = q.clamp(
      (s.over + s.driftOver * Math.sin(m * 2 * b + 0.6) * v) * DEGREES +
        y.pitch +
        T.pitch * p,
      -s.peerUnder * DEGREES,
      s.peerOver * DEGREES,
    );
    const E = Math.sin(m * 0.5 * b + 1.3) * 0.06 * v;
    const k = this.eyeThrough(
      {
        yaw: g,
        pitch: z,
        lean: y.lean + this.outLean(e),
        breath: E,
      },
      e,
    );
    const L = q.lerp(1, s.frame, u) * Math.exp(k.lean * u);
    const S = this.alive;
    const P = St * Math.exp((k.lean + k.breath * S) * -0.5 * u);
    const A = St * i.cutTan.value;
    const R = (V = this.within) == null ? undefined : V.visit;
    let j = 0;
    let I = 0;
    if (R && f) {
      const O = smootherstep(this.closeK);
      const [Y, N] = ge(R.panel, f.aspect);
      j = Y * A * O;
      I = N * A * O;
    }
    i.eye.value.set(
      j + P * Math.tan(k.yaw * u * S),
      I + P * Math.tan(k.pitch * u * S),
      P - St,
    );
    const _ = A / L;
    i.win.value.set(j, I, _ * x.aspect, _);
    if (Math.abs(L - this.panel) > 0.002) {
      this.panel = L;
      document.documentElement.style.setProperty("--ic-panel", L.toFixed(3));
    }
  }
  outLean(t) {
    if (this.outT === null) {
      return 0;
    }
    this.outT += t;
    const e = this.outT / Us;
    if (e >= 1) {
      this.outT = null;
      return 0;
    } else {
      return e * -3.2 * e * (1 - e) * (1 - e);
    }
  }
  eyeThrough(t, e) {
    const s = this.change;
    let i = t;
    if (s && (s.phase === "wait" || s.phase === "cut")) {
      this.eyeHeld ??= {
        ...this.eyeShown,
        go: 0,
      };
      this.eyeHeld.go = 0;
      i = this.eyeHeld;
    } else if (this.eyeHeld) {
      const a = this.eyeHeld;
      a.go = Math.min(1, a.go + e / tn);
      const r = smootherstep(a.go);
      i = {
        yaw: q.lerp(a.yaw, t.yaw, r),
        pitch: q.lerp(a.pitch, t.pitch, r),
        lean: q.lerp(a.lean, t.lean, r),
        breath: q.lerp(a.breath, t.breath, r),
      };
      if (a.go >= 1) {
        this.eyeHeld = null;
      }
    }
    const n = this.eyeShown;
    n.yaw = i.yaw;
    n.pitch = i.pitch;
    n.lean = i.lean;
    n.breath = i.breath;
    return n;
  }
  focusSheet() {
    var n;
    const t = this.current;
    const e = (n = t == null ? undefined : t.plan) == null ? undefined : n.cuts;
    if (!t || !e) {
      return 1;
    }
    const s = t.pose.distance;
    let i = 0;
    while (i < e.length && s > e[i]) {
      i++;
    }
    return i;
  }
  address() {
    return [
      ["seed", String(this.seed)],
      ["view", String(this.at)],
    ];
  }
  get changing() {
    return !!this.change;
  }
  get canChange() {
    var t;
    return (
      this.ready &&
      this.views.length > 0 &&
      !this.change &&
      !this.within &&
      ((t = this.shooting) == null || !t.draft)
    );
  }
  get inLand() {
    var t;
    return (
      ((t = this.within) == null ? undefined : t.phase) === "in" &&
      !this.push &&
      !this.handOver
    );
  }
  get moving() {
    return !!this.move;
  }
  panAbout(t, e, s, i) {
    var p;
    const n = this.camera;
    const a = this.board;
    if (
      !n ||
      !a ||
      ((p = this.within) == null ? undefined : p.phase) !== "in"
    ) {
      return false;
    }
    this.push = null;
    n.catch();
    const r = {
      ...n.pose,
    };
    const l = n.eye(r, new st());
    const c = r.distance;
    const d = {
      over: Math.max(1, t),
      eye: l,
      ahead: new st(-Math.sin(r.yaw), 0, -Math.cos(r.yaw)),
      yaw: r.yaw,
      pitch: r.pitch,
      distance: c,
      glide: c * s,
      rise: Math.min(60, c * i),
      turn: e,
      dip: 0,
    };
    const f = yt(a);
    const x = a.size;
    const u = this.cameraSettings.inland;
    const m = () => {
      for (let z = 1; z <= 12; z++) {
        const E = this.panPose(d, z / 12);
        const k = n.eye(E, this.v);
        if (k.x < u || k.x > x - u || k.z < u || k.z > x - u) {
          return false;
        }
        const L = Math.max(k.y, n.floorAt(k.x, k.z));
        for (const S of [0, 25]) {
          const P = k.x - Math.sin(E.yaw) * S;
          const A = k.z - Math.cos(E.yaw) * S;
          if (L < f.height(P, A) + f.canopy(P, A) + 10) {
            return false;
          }
        }
      }
      return true;
    };
    for (let g = 0; g < 5 && !m(); g++) {
      d.glide *= 0.6;
    }
    if (!m()) {
      d.glide = 0;
    }
    const b = this.cutLand();
    const v = [e, -e, e / 2, -e / 2].map((g) => {
      d.turn = g;
      const z = this.panPose(d, 1);
      return {
        t: g,
        shut: this.clearAhead(z, b) ? this.shutIn(z, b) : Infinity,
      };
    });
    const y = (g, z) => (g.shut <= z.shut + DEGREES * 1.5 ? g : z);
    let T = y(v[0], v[1]);
    if (!Number.isFinite(T.shut)) {
      T = y(v[2], v[3]);
    }
    d.turn = Number.isFinite(T.shut) ? T.t : 0;
    this.move = {
      t: 0,
      over: d.over,
      pose: (g) => this.panPose(d, g),
    };
    return true;
  }
  orbitAbout(t, e, s, i) {
    var z;
    const n = this.camera;
    const a = this.board;
    if (
      !n ||
      !a ||
      ((z = this.within) == null ? undefined : z.phase) !== "in"
    ) {
      return false;
    }
    this.push = null;
    n.catch();
    const r = {
      ...n.pose,
    };
    const l = yt(a);
    const c = this.cutLand();
    const d = a.size;
    const f = this.cameraSettings.inland;
    const x = (n.settings.pitchMost - 4) * DEGREES;
    const u = new st();
    const m = (E) => Math.max(0, n.floorAt(E.x, E.z) - E.y);
    const b = m(n.eye(r, u));
    const v = (E) => {
      if (r.pitch + E.climb > x) {
        return false;
      }
      const k = 18;
      for (let L = 1; L <= k; L++) {
        const S = this.orbitPose(E, L / k);
        n.eye(S, u);
        if (u.x < f || u.x > d - f || u.z < f || u.z > d - f) {
          return false;
        }
        const P = m(u);
        if (P > b + 3) {
          return false;
        }
        const A = u.y + P;
        if (A < l.height(u.x, u.z) + l.canopy(u.x, u.z) + 10) {
          return false;
        }
        for (let R = 1; R <= 8; R++) {
          const j = R / 10;
          const I = u.x + (S.x - u.x) * j;
          const _ = u.z + (S.z - u.z) * j;
          const H = A + (S.y + P - A) * j;
          if (c.top(I, _) > H + 3) {
            return false;
          }
        }
      }
      return this.clearAhead(this.orbitPose(E, 1), c);
    };
    const y = (E) => (v(E) ? this.shutIn(this.orbitPose(E, 1), c) : Infinity);
    const T = (E, k) => (E.shut <= k.shut + DEGREES * 1.5 ? E : k);
    let p = null;
    for (const [E, k] of [
      [1, 0],
      [1, DEGREES * 6],
      [0.5, 0],
      [0.5, DEGREES * 6],
    ]) {
      const [L, S] = [e, -e].map((A) => {
        const R = {
          from: r,
          turn: A * E,
          climb: i + k,
          closer: s,
        };
        return {
          o: R,
          shut: y(R),
        };
      });
      const P = T(L, S);
      if (Number.isFinite(P.shut)) {
        p = P;
        break;
      }
    }
    const g = (p == null ? undefined : p.o) ?? {
      from: r,
      turn: 0,
      climb: i,
      closer: 0,
    };
    this.move = {
      t: 0,
      over: Math.max(1, t),
      pose: (E) => this.orbitPose(g, E),
    };
    return true;
  }
  orbitPose(t, e) {
    const s = smootherstep(e);
    return {
      ...t.from,
      yaw: t.from.yaw + t.turn * s,
      pitch: t.from.pitch + t.climb * s,
      distance: t.from.distance * (1 - t.closer * s),
    };
  }
  shutIn(t, e) {
    const s = this.camera;
    const i = this.board;
    if (!s || !i) {
      return 0;
    }
    const n = s.eye(t, this.v);
    const a = n.x;
    const r = n.z;
    const l = Math.max(n.y, s.floorAt(a, r));
    const c = -Math.sin(t.yaw);
    const d = -Math.cos(t.yaw);
    const f = this.stage.camera;
    const x = Math.tan((f.fov * DEGREES) / 2) * Math.max(f.aspect, 0.5);
    const u = i.size;
    const m = [-1, -0.5, 0, 0.5, 1];
    let b = 0;
    for (const v of m) {
      const y = c - d * v * x;
      const T = d + c * v * x;
      const p = Math.hypot(y, T);
      let g = -Math.PI / 2;
      let z = Infinity;
      for (let E = 1; E <= 40; E++) {
        const k = E * 60;
        const L = a + (y / p) * k;
        const S = r + (T / p) * k;
        if (L < 0 || L > u || S < 0 || S > u) {
          z = k;
          break;
        }
        g = Math.max(g, Math.atan2(e.top(L, S) - l, k));
      }
      b += g + (z < 1500 ? ((1500 - z) / 1500) * 0.2 : 0);
    }
    return b / m.length;
  }
  stopMove() {
    this.move = null;
  }
  panPose(t, e) {
    const s = smootherstep(e);
    const i = 0.5 - Math.cos(Math.PI * e) * 0.5;
    const n = smootherstep((e - 0.25) / 0.75);
    const a = t.yaw + t.turn * s;
    const r = t.pitch + t.dip * n;
    const l = t.eye.x + t.ahead.x * t.glide * i;
    const c = t.eye.y + t.rise * n;
    const d = t.eye.z + t.ahead.z * t.glide * i;
    const f = Math.cos(r);
    const x = Math.sin(a) * f;
    const u = Math.sin(r);
    const m = Math.cos(a) * f;
    const b = this.board;
    let v = Infinity;
    if (b) {
      const T = b.size;
      const p = this.cameraSettings.inland;
      const g = -Math.sin(a);
      const z = -Math.cos(a);
      if (g > 0.000001) {
        v = Math.min(v, (T - p - l) / g);
      }
      if (g < -0.000001) {
        v = Math.min(v, (p - l) / g);
      }
      if (z > 0.000001) {
        v = Math.min(v, (T - p - d) / z);
      }
      if (z < -0.000001) {
        v = Math.min(v, (p - d) / z);
      }
    }
    const y = q.clamp(
      (Math.max(0, v) * 0.95) / Math.max(f, 0.2),
      30,
      t.distance,
    );
    return {
      x: l - x * y,
      y: c - u * y,
      z: d - m * y,
      distance: y,
      yaw: a,
      pitch: r,
    };
  }
  step() {
    if (this.within) {
      if (this.within.phase === "in") {
        this.stepOut();
      }
    } else {
      this.stepIn();
    }
  }
  get canStep() {
    var t;
    var e;
    return (
      this.ready &&
      !this.change &&
      !this.within &&
      this.opening >= 1 &&
      ((t = this.shooting) == null || !t.draft) &&
      (e = this.current) != null &&
      !!e.plan &&
      !this.sheets.all.some((s) => s.dirty)
    );
  }
  stepIn() {
    if (this.canStep) {
      this.stopShooting();
      this.within = {
        phase: "closing",
        visit: null,
      };
      this.outT = null;
      this.drag = null;
      this.press = null;
      this.doorway(false);
      this.events.onChange();
    }
  }
  stepOut() {
    var a;
    const t = this.camera;
    const e = this.within;
    if (!e || e.phase !== "in" || !t) {
      return;
    }
    if (e.visit) {
      this.comeOut(e, e.visit);
      return;
    }
    this.held = true;
    t.catch();
    const s = {
      ...t.pose,
    };
    let i = ((a = this.views[this.at]) == null ? undefined : a.sight) ?? null;
    let n = Infinity;
    for (const r of this.views) {
      const l = Math.hypot(r.sight.x - s.x, r.sight.z - s.z);
      if (l < n) {
        n = l;
        i = r.sight;
      }
    }
    if (i) {
      this.push = null;
      this.move = null;
      this.roamed = {
        sight: i,
        pose: s,
        plan: null,
      };
      this.standView(this.roamed, null);
      this.held = true;
      for (const r of this.sheets.all) {
        r.dirty = true;
      }
      this.waitFrames = 2;
      e.phase = "cutting";
      this.events.onChange();
    }
  }
  roomAhead(t) {
    const e = this.camera;
    const s = this.board;
    if (!e || !s) {
      return 0;
    }
    const i = yt(s);
    const n = this.v;
    const a = 16;
    for (let r = 1; r <= a; r++) {
      const l = (qt * r) / a;
      const c = t.distance * (1 - l);
      for (const d of [0, 25]) {
        e.eye(
          {
            ...t,
            distance: Math.max(1, c - d),
          },
          n,
        );
        const f = i.height(n.x, n.z) + i.canopy(n.x, n.z);
        if (n.y < f + 10) {
          return (qt * (r - 1)) / a;
        }
      }
    }
    return qt;
  }
  stepping(t) {
    var s;
    const e = this.within;
    if (e) {
      if (e.visit && e.phase !== "in") {
        this.visiting(e, e.visit, t);
        return;
      }
      if (e.phase === "closing") {
        this.closeK = Math.min(1, this.closeK + t / Gs);
        if (this.closeK >= 1 && this.spreadNow < 0.002) {
          const i = this.current;
          if (i) {
            if ((s = this.camera) != null) {
              s.snap(i.pose);
            }
            this.push = {
              t: 0,
              from: {
                ...i.pose,
              },
              room: this.roomAhead(i.pose),
            };
          }
          this.say(null);
          this.held = false;
          this.stage.shownOn = false;
          e.phase = "in";
          this.events.onChange();
        }
      } else if (e.phase === "in") {
        this.props.tick(Math.min(t, 1 / 30));
        const i = this.push;
        if (this.handOver) {
          this.handing(t);
        } else if (i && this.camera) {
          i.t += Math.min(t, 0.1);
          const n = Math.min(1, i.t / $s);
          const a = 1 - Math.pow(1 - n, 3);
          this.camera.snap({
            ...i.from,
            distance: i.from.distance * (1 - i.room * a),
          });
          if (n >= 1) {
            this.push = null;
          }
        } else if (this.move && this.camera) {
          const n = this.move;
          n.t += Math.min(t, 0.1);
          const a = Math.min(1, n.t / n.over);
          this.camera.snap(n.pose(a));
          if (a >= 1) {
            this.move = null;
          }
        } else {
          this.controls.update(t);
        }
        if (e.visit) {
          this.keepNear(e.visit);
        }
      } else if (e.phase === "opening") {
        this.closeK = Math.max(0, this.closeK - t / He);
        if (this.closeK <= 0) {
          this.within = null;
          this.events.onChange();
        }
      }
    }
  }
  async resettle(t) {
    var e;
    if (!this.ready) {
      return super.resettle(t);
    }
    if (
      !this.change &&
      !this.within &&
      ((e = this.shooting) == null || !e.draft)
    ) {
      this.stopShooting();
      this.changeTo(0, true);
      await new Promise((s) => {
        if (this.change) {
          this.change.gone = s;
        } else {
          s();
        }
      });
      this.held = false;
      this.doing("Forming the land");
      await super.resettle(t);
    }
  }
  busy(t) {
    super.busy(t ?? this.making);
  }
  doing(t) {
    this.making = t;
    super.busy(t);
  }
  canEnter(t) {
    return (
      this.theatre.shots &&
      this.canStep &&
      this.album.has(t) &&
      this.shots.some((e) => e.panel === t)
    );
  }
  get tileHovered() {
    var e;
    const t = this.hovered;
    if (t === null) {
      return null;
    } else {
      return (
        ((e = this.shots.find((s) => s.panel === t)) == null
          ? undefined
          : e.name) ?? null
      );
    }
  }
  get visitName() {
    var t;
    var e;
    return (
      ((e = (t = this.within) == null ? undefined : t.visit) == null
        ? undefined
        : e.shot.name) ?? null
    );
  }
  get shownPalette() {
    var t;
    var e;
    return (
      ((e = (t = this.within) == null ? undefined : t.visit) == null
        ? undefined
        : e.shot.palette) ?? this.print.style.palette
    );
  }
  get canPalette() {
    var t;
    return (t = this.within) == null || !t.visit || this.within.phase === "in";
  }
  choosePalette(t) {
    var s;
    var i;
    const e = (s = this.within) == null ? undefined : s.visit;
    if (!e) {
      this.print.usePalette(t);
      return;
    }
    if (((i = this.within) == null ? undefined : i.phase) === "in" && !!Ie[t]) {
      e.shot.palette = t;
      e.repainted = true;
      this.print.hold(t);
      this.events.onChange();
    }
  }
  enterTile() {
    var i;
    const t = this.shots.map((n) => n.panel).filter((n) => this.canEnter(n));
    const e = t.filter((n) => n !== this.lastTile);
    const s = e.length ? e : t;
    if (s.length) {
      this.enter(s[Math.floor(Math.random() * s.length)]);
      return (i = this.within) != null && !!i.visit;
    } else {
      return false;
    }
  }
  enter(t) {
    const e = this.camera;
    const s = this.shots.find((n) => n.panel === t);
    if (!this.canEnter(t) || !s || !e) {
      return;
    }
    this.stopShooting();
    this.lastTile = t;
    const i = this.stage.camera;
    this.within = {
      phase: "closing",
      visit: {
        panel: t,
        shot: s,
        frames: we,
        drawn: false,
        shown: 0,
        spill: 0,
        fov: i.fov,
        near: i.near,
        pitchLeast: e.settings.pitchLeast,
        shotNear: i.near,
        moved: false,
        repainted: false,
      },
    };
    this.outT = null;
    this.drag = null;
    this.press = null;
    this.doorway(false);
    this.hover(null);
    this.say(null);
    this.standShot(s, true);
    if (this.within.visit) {
      this.within.visit.shotNear = i.near;
    }
    this.events.onChange();
  }
  visiting(t, e, s) {
    const i = Math.min(s, 0.05);
    if (t.phase === "closing") {
      this.closeK = Math.min(1, this.closeK + i / Ys);
      if (!e.drawn && this.settled && e.frames-- <= 0) {
        this.drawDoor(e.shot.palette);
        e.drawn = true;
      }
      if (e.drawn && this.closeK >= 1) {
        if (e.shown < 1) {
          e.shown = Math.min(1, e.shown + i / xe);
        } else {
          e.spill = Math.min(1, e.spill + i / ve);
        }
      }
      this.placeDoor(e);
      if (e.spill >= 1) {
        this.wentIn(t, e);
      }
    } else if (t.phase === "opening") {
      if (e.spill > 0) {
        e.spill = Math.max(0, e.spill - i / ve);
      } else if (e.shown > 0) {
        e.shown = Math.max(0, e.shown - i / xe);
      } else {
        this.closeK = Math.max(0, this.closeK - i / Qs);
      }
      this.placeDoor(e);
      if (e.shown <= 0 && this.closeK <= 0) {
        this.within = null;
        this.box.doorShown.value = 0;
        this.box.doorRule.value = 0;
        this.events.onChange();
      }
    }
  }
  drawDoor(t) {
    const { x: e, y: s } = this.sheets.size;
    if (this.door.width !== e || this.door.height !== s) {
      this.door.setSize(e, s);
    }
    this.print.sheet.kind.value = 0;
    this.print.inPalette(t, () => this.stage.capture(this.door));
  }
  placeDoor(t) {
    var d;
    var f;
    const e = this.box;
    const s =
      ((f = (d = this.current) == null ? undefined : d.plan) == null
        ? undefined
        : f.aspect) ?? this.stage.camera.aspect;
    const [i, n, a, r] = Vs(t.panel, s, e.aspect.value);
    const l = smootherstep(t.spill);
    e.door.value.set(
      q.lerp(i, -1, l),
      q.lerp(n, -1, l),
      q.lerp(a, 1, l),
      q.lerp(r, 1, l),
    );
    e.doorShown.value = t.shown;
    e.doorRule.value = Xs * (1 - l) * t.shown;
  }
  wentIn(t, e) {
    const s = this.camera;
    if (!s) {
      return;
    }
    const i = this.stage.camera;
    i.updateMatrixWorld();
    const n = i.position.clone();
    const a = i.quaternion.clone();
    const r = i.near;
    const l = i.matrixWorld.elements;
    const c = new st(-l[8], -l[9], -l[10]).normalize();
    const d = e.shot;
    const f = Math.hypot(
      d.at[0] - d.eye[0],
      d.at[1] - d.eye[1],
      d.at[2] - d.eye[2],
    );
    const x = Ds(n.x, n.z, c.x, c.z, s.settings.inland, s.board.size);
    const u = Math.max(1, Math.min(f, qs, x * 0.9));
    const m = n.clone().addScaledVector(c, u);
    s.settings.pitchLeast = -40;
    s.snap({
      x: m.x,
      y: m.y,
      z: m.z,
      distance: u,
      yaw: Math.atan2(-c.x, -c.z),
      pitch: Math.asin(q.clamp(-c.y, -1, 1)),
    });
    this.handOver = {
      t: 0,
      from: n,
      fromTurn: a,
      to: i.position.clone(),
      toTurn: i.quaternion.clone(),
    };
    i.position.copy(n);
    i.quaternion.copy(a);
    i.near = r;
    i.updateProjectionMatrix();
    i.updateMatrixWorld();
    this.print.hold(d.palette);
    this.held = false;
    this.stage.shownOn = false;
    t.phase = "in";
    this.say({
      from: 0,
      to: 1000000000,
      title: d.name,
      note: "",
    });
    this.events.onChange();
  }
  handing(t) {
    const e = this.handOver;
    if (!e) {
      return;
    }
    e.t += Math.min(t, 0.1);
    const s = Math.min(1, e.t / Fs);
    const i = smootherstep(s);
    const n = this.stage.camera;
    n.position.lerpVectors(e.from, e.to, i);
    n.quaternion.slerpQuaternions(e.fromTurn, e.toTurn, i);
    n.updateMatrixWorld();
    if (s >= 1) {
      this.handedOver();
    }
  }
  handedOver() {
    var e;
    var s;
    if (!this.handOver) {
      return;
    }
    this.handOver = null;
    if ((e = this.camera) != null) {
      e.place();
    }
    const t = (s = this.within) == null ? undefined : s.visit;
    if (t) {
      this.keepNear(t);
    }
  }
  keepNear(t) {
    const e = this.stage.camera;
    if (!(e.near <= t.shotNear)) {
      e.near = t.shotNear;
      e.updateProjectionMatrix();
    }
  }
  handMoved() {
    var e;
    var s;
    const t = (e = this.within) == null ? undefined : e.visit;
    if (t && ((s = this.within) == null ? undefined : s.phase) === "in") {
      t.moved = true;
    }
  }
  comeOut(t, e) {
    const s = this.camera;
    if (s) {
      this.handedOver();
      this.held = true;
      s.catch();
      this.push = null;
      this.move = null;
      t.phase = "cutting";
      this.events.onChange();
      queueMicrotask(() => {
        if (this.within !== t) {
          return;
        }
        this.drawDoor(null);
        const { x: i, y: n } = this.sheets.size;
        if ((e.moved || e.repainted) && this.album.sizedFor(i, n)) {
          const l = new It(i, n, {
            type: Nt,
            depthBuffer: false,
            generateMipmaps: false,
          });
          if (e.moved) {
            this.album.put(this.stage.renderer, this.door.texture, e.panel);
          } else {
            const d = this.stage.camera;
            this.standShot(e.shot, true);
            d.near = e.shotNear;
            d.updateProjectionMatrix();
            this.print.sheet.kind.value = 0;
            this.stage.capture(l);
            this.album.put(this.stage.renderer, l.texture, e.panel);
          }
          const c = this.panelCut(e.shot.stand);
          for (let d = 0; d < At; d++) {
            this.cutLayer(l, d, c);
            this.album.putLayer(this.stage.renderer, l.texture, e.panel, d);
          }
          l.dispose();
        }
        this.print.hold(null);
        s.settings.pitchLeast = e.pitchLeast;
        const a = this.stage.camera;
        a.fov = e.fov;
        a.near = e.near;
        a.updateProjectionMatrix();
        this.putBack();
        if (this.sheets.all.some((l) => l.dirty)) {
          this.waitFrames = 30;
        }
        this.stage.shownOn = true;
        t.phase = "opening";
        const r = this.current;
        this.say(r ? this.captionOf(r) : null);
        this.events.onChange();
      });
    }
  }
  tileUnder(t, e) {
    var s;
    return ((s = this.tileHit(t, e)) == null ? undefined : s.k) ?? null;
  }
  tileHit(t, e) {
    var r;
    const s = (r = this.current) == null ? undefined : r.plan;
    if (!this.theatre.shots || !s) {
      return null;
    }
    const i = this.box.win.value;
    const n = _s(t, e, i, St * this.box.cutTan.value);
    const a = Rs(n, s.aspect);
    if (a !== null && this.canEnter(a)) {
      return {
        k: a,
        q: n,
        asp: s.aspect,
      };
    } else {
      return null;
    }
  }
  hover(t) {
    if (t === null) {
      this.album.peekGoal.set(0, 0);
    }
    if (t !== this.hovered) {
      this.hovered = t;
      document.documentElement.classList.toggle("ic-tile-door", t !== null);
      this.events.onChange();
    }
  }
  doorway(t) {
    if (t !== this.onPanel) {
      this.onPanel = t;
      document.documentElement.classList.toggle("ic-doorway", t);
    }
  }
  pointAt(t) {
    var l;
    const e = this.stage.canvas.getBoundingClientRect();
    const s = ((t.clientX - e.left) / Math.max(1, e.width)) * 2 - 1;
    const i = 1 - ((t.clientY - e.top) / Math.max(1, e.height)) * 2;
    const n = (l = this.current) == null ? undefined : l.plan;
    const a =
      (this.panel * ((n == null ? undefined : n.aspect) ?? 1)) /
      Math.max(0.1, e.width / Math.max(1, e.height));
    const r = Math.abs(s) <= a && Math.abs(i) <= this.panel;
    return {
      u: s,
      v: i,
      on: r,
    };
  }
  hand() {
    const t = this.stage.canvas;
    const e = this.theatre;
    const s = this.peerGoal;
    const i = () => {
      var p;
      return ((p = this.within) == null ? undefined : p.phase) === "in";
    };
    let n = null;
    const a = () => {
      this.idle = 0;
    };
    const r = (p) => q.clamp(p, -e.peer * DEGREES, e.peer * DEGREES);
    const l = (p) => q.clamp(p, -e.peerUnder * DEGREES, e.peerOver * DEGREES);
    const c = (p) => {
      if (!this.within || !!i()) {
        try {
          t.setPointerCapture(p.pointerId);
        } catch {}
        if (i()) {
          this.push = null;
          this.handedOver();
          this.handMoved();
          this.controls.press(p);
          return;
        }
        if (p.pointerType !== "mouse") {
          this.tilt.ask();
        }
        a();
        this.press = {
          x: p.clientX,
          y: p.clientY,
          id: p.pointerId,
          at: performance.now(),
          moved: false,
        };
        if (p.pointerType !== "mouse") {
          this.drag = {
            x: p.clientX,
            y: p.clientY,
            id: p.pointerId,
          };
        }
      }
    };
    const d = (p) => {
      if (i()) {
        this.controls.move(p);
        return;
      }
      if (this.within) {
        return;
      }
      const g = this.press;
      if (
        (g == null ? undefined : g.id) === p.pointerId &&
        Math.hypot(p.clientX - g.x, p.clientY - g.y) > 6
      ) {
        g.moved = true;
      }
      if (p.pointerType === "mouse") {
        const k = this.pointAt(p);
        this.overPanel = k.on;
        this.doorway(k.on && this.canStep);
        const L = k.on ? null : this.tileHit(k.u, k.v);
        const S = (L == null ? undefined : L.k) ?? null;
        this.hover(S);
        if (L) {
          const [P, A] = ge(L.k, L.asp);
          this.album.peekGoal.set(
            (L.q[0] - P) * e.panelsPeek,
            (L.q[1] - A) * e.panelsPeek,
          );
        }
        if (S !== null) {
          const P = t.getBoundingClientRect();
          const A = document.documentElement.style;
          A.setProperty("--ic-at-x", `${Math.round(p.clientX - P.left)}px`);
          A.setProperty("--ic-at-y", `${Math.round(p.clientY - P.top)}px`);
          A.setProperty("--ic-at-dx", k.u > 0 ? "calc(-100% - 18px)" : "18px");
          A.setProperty("--ic-at-dy", k.v < 0 ? "calc(-100% - 14px)" : "22px");
        }
        if (this.opening < 1) {
          return;
        }
        a();
        s.yaw = r(k.u * e.peer * DEGREES * ye);
        s.pitch = l(e.over * DEGREES + k.v * e.peerOver * DEGREES * ye);
        return;
      }
      const z = this.drag;
      if (!z || z.id !== p.pointerId) {
        return;
      }
      a();
      const E = Math.max(1, t.clientHeight);
      s.yaw = r(s.yaw - ((p.clientX - z.x) / E) * 1.3);
      s.pitch = l(s.pitch + ((p.clientY - z.y) / E) * 1);
      z.x = p.clientX;
      z.y = p.clientY;
    };
    const f = (p) => {
      var z;
      if (i()) {
        this.controls.release(p);
      }
      const g = this.press;
      if (
        (g == null ? undefined : g.id) === p.pointerId &&
        ((this.press = null),
        p.pointerType === "mouse" &&
          p.button === 0 &&
          !g.moved &&
          performance.now() - g.at < 500 &&
          n !== p.pointerId)
      ) {
        const E = this.pointAt(p);
        const k = E.on ? null : this.tileUnder(E.u, E.v);
        if (E.on) {
          this.stepIn();
        } else if (k !== null) {
          this.enter(k);
        }
      }
      if (n === p.pointerId) {
        n = null;
      }
      if (((z = this.drag) == null ? undefined : z.id) === p.pointerId) {
        this.drag = null;
      }
    };
    const x = (p) => {
      if (i()) {
        this.controls.leave();
      }
      const g = p.relatedTarget;
      if (!(g instanceof Element) || !g.closest(".ic-step")) {
        this.overPanel = false;
      }
      this.doorway(false);
      this.hover(null);
      if (p.pointerType === "mouse" && !this.within) {
        s.yaw = 0;
        s.pitch = 0;
      }
    };
    const u = (p) => {
      p.preventDefault();
      if (this.within) {
        this.push = null;
        if (i()) {
          this.handedOver();
          this.handMoved();
        }
        return;
      }
      a();
      s.lean = q.clamp(s.lean - p.deltaY * 0.0016, -0.6, 0.7);
    };
    const m = () => {
      if (!this.within) {
        this.stepIn();
      }
    };
    const b = (p) => {
      if (p.target instanceof HTMLInputElement) {
        return;
      }
      if (this.within) {
        if (p.code.startsWith("Arrow")) {
          this.handMoved();
        }
        return;
      }
      const g = DEGREES * 4;
      let z = true;
      if (p.code === "ArrowLeft") {
        s.yaw = r(s.yaw - g);
      } else if (p.code === "ArrowRight") {
        s.yaw = r(s.yaw + g);
      } else if (p.code === "ArrowUp") {
        s.pitch = l(s.pitch + g);
      } else if (p.code === "ArrowDown") {
        s.pitch = l(s.pitch - g);
      } else if (p.code === "Equal" || p.code === "NumpadAdd") {
        s.lean = Math.min(0.7, s.lean + 0.12);
      } else if (p.code === "Minus" || p.code === "NumpadSubtract") {
        s.lean = Math.max(-0.6, s.lean - 0.12);
      } else {
        z = false;
      }
      if (z) {
        a();
        p.preventDefault();
      }
    };
    const v = (p) => p.preventDefault();
    const y = (p) => {
      const g = p.target;
      if (
        g instanceof Element &&
        g.closest(".panel, .panel-gear, [data-tour]")
      ) {
        this.guide.quiet = 0;
        return;
      }
      if (
        !(p instanceof KeyboardEvent) ||
        (p.code !== "KeyT" &&
          !p.metaKey &&
          !p.ctrlKey &&
          !p.altKey &&
          !["Shift", "Meta", "Control", "Alt"].includes(p.key))
      ) {
        if (this.guide.on && p instanceof PointerEvent) {
          n = p.pointerId;
        }
        this.guide.touched();
      }
    };
    const T = (p) => {
      if (p.movementX || p.movementY) {
        this.guide.quiet = 0;
      }
    };
    window.addEventListener("pointerdown", y, true);
    window.addEventListener("wheel", y, {
      capture: true,
      passive: true,
    });
    window.addEventListener("keydown", y, true);
    window.addEventListener("pointermove", T, {
      passive: true,
    });
    t.addEventListener("pointerdown", c);
    t.addEventListener("pointermove", d);
    t.addEventListener("pointerup", f);
    t.addEventListener("pointercancel", f);
    t.addEventListener("pointerleave", x);
    t.addEventListener("wheel", u, {
      passive: false,
    });
    t.addEventListener("dblclick", m);
    t.addEventListener("contextmenu", v);
    window.addEventListener("keydown", b);
    this.stops.push(() => {
      t.removeEventListener("pointerdown", c);
      t.removeEventListener("pointermove", d);
      t.removeEventListener("pointerup", f);
      t.removeEventListener("pointercancel", f);
      t.removeEventListener("pointerleave", x);
      t.removeEventListener("wheel", u);
      t.removeEventListener("dblclick", m);
      t.removeEventListener("contextmenu", v);
      window.removeEventListener("keydown", b);
      window.removeEventListener("pointerdown", y, true);
      window.removeEventListener("wheel", y, true);
      window.removeEventListener("keydown", y, true);
      window.removeEventListener("pointermove", T);
    });
  }
  dispose() {
    var t;
    this.tilt.dispose();
    this.doorway(false);
    document.documentElement.classList.remove("ic-tile-door");
    document.documentElement.style.removeProperty("--ic-at-x");
    document.documentElement.style.removeProperty("--ic-at-y");
    document.documentElement.style.removeProperty("--ic-at-dx");
    document.documentElement.style.removeProperty("--ic-at-dy");
    this.door.dispose();
    document.documentElement.style.removeProperty("--ic-panel");
    this.stage.shownOn = true;
    this.stage.setShown(null);
    super.dispose();
    this.sheets.dispose();
    if ((t = this.shooting) != null) {
      t.scratch.dispose();
    }
    this.shooting = null;
    this.album.dispose();
    this.props.dispose();
  }
}
const on = [
  {
    keys: ["move"],
    touch: ["tilt", "or", "swipe"],
    does: "Peer into the box",
  },
  {
    keys: ["click"],
    touch: ["tap", "tap"],
    does: "Step into a panel",
  },
  {
    keys: ["scroll"],
    touch: [],
    does: "Lean in, draw back",
  },
  {
    keys: ["Space"],
    touch: [],
    does: "Next view",
  },
  {
    keys: ["E"],
    touch: [],
    does: "Step in, step out",
  },
  {
    keys: ["Esc"],
    touch: [],
    does: "Back out to the page",
  },
  {
    keys: ["T"],
    touch: [],
    does: "Play the tour, stop it",
  },
];
const an =
  "Left alone a while it tours: into the panel, a look across the land, out, the next view. Any touch takes over";
const rn = M.jsxs(M.Fragment, {
  children: [
    M.jsx("h3", {
      children: "What’s on the screen",
    }),
    M.jsxs("div", {
      className: "coach__cols",
      children: [
        M.jsxs("section", {
          children: [
            M.jsx("h4", {
              children: "The theatre",
            }),
            M.jsx("p", {
              children:
                "A view of one place, drawn as a panel of Mœbius’s Incal, then drawn back from: it’s a stack of cut-out sheets standing one behind the other in a box, as a tatebanko is, the near ground, the hills by distance, the buttes and the spire, the sky with its ringed planet.",
            }),
          ],
        }),
        M.jsxs("section", {
          children: [
            M.jsx("h4", {
              children: "Peering in",
            }),
            M.jsxs("p", {
              children: [
                "The panel stays put and your eye moves: move the pointer (on a phone, turn it in your hand, or drag) and the near sheets slide across the far ones, each sheet’s land running on past its edge. Scroll leans in or draws back, till the whole page the panel’s on is seen, its other panels shots of the same land (three in palettes of their own); the arrows peer too, ",
                M.jsx("kbd", {
                  children: "+",
                }),
                " ",
                M.jsx("kbd", {
                  children: "−",
                }),
                " lean. Left a few seconds it drifts of itself again.",
              ],
            }),
          ],
        }),
        M.jsxs("section", {
          children: [
            M.jsx("h4", {
              children: "Stepping in",
            }),
            M.jsxs("p", {
              children: [
                "Click the panel (a double tap, the tag under it, or ",
                M.jsx("kbd", {
                  children: "E",
                }),
                ") and the sheets fold back into the print and you step on into the land, live, by hand: drag to move, right-drag to turn and tilt, scroll to come in. Step out cuts the sheets from wherever you’ve got to and stands them in the box again.",
              ],
            }),
            M.jsxs("p", {
              children: [
                "On a computer the page’s other panels can be gone into too: click one and the page glides to it, its picture opens out past its rule, and you’re in that place, in its own colours. Step out (",
                M.jsx("kbd", {
                  children: "E",
                }),
                " or ",
                M.jsx("kbd", {
                  children: "Esc",
                }),
                ") and it folds back into its place on the page, showing where you left it.",
              ],
            }),
          ],
        }),
        M.jsxs("section", {
          children: [
            M.jsx("h4", {
              children: "The views",
            }),
            M.jsxs("p", {
              children: [
                "Next view ",
                M.jsx("kbd", {
                  children: "Space",
                }),
                ": the sheets slide out to the sides as stage flats do, the next place’s slide in, named in the caption box. New land settles the land from another seed; Palette chooses another of seven, after panels of the Incal (inside one of the page’s other panels, for that panel alone).",
              ],
            }),
          ],
        }),
        M.jsxs("section", {
          children: [
            M.jsx("h4", {
              children: "The tour",
            }),
            M.jsxs("p", {
              children: [
                "Left alone a while, or with Tour ",
                M.jsx("kbd", {
                  children: "T",
                }),
                ", it goes round of itself: the next view, a look across the box, in through the panel, round the place as the camera climbs and comes nearer (or, in the settings, a pan across the land), out, and on. Any press, scroll or key takes over, wherever it is; Tour carries on from there, as does leaving it alone again.",
              ],
            }),
          ],
        }),
      ],
    }),
    M.jsx("h3", {
      children: "How it’s made",
    }),
    M.jsxs("div", {
      className: "coach__cols",
      children: [
        M.jsxs("section", {
          children: [
            M.jsx("h4", {
              children: "The land",
            }),
            M.jsx("p", {
              children:
                "The woodblock tour’s: A Patch of Earth’s land, settled by itself from a seed, each pixel coloured by what it is (sand, jungle, water, a wall), flat, the pen’s strokes following its form, the sand stippled, a clean line round everything. Flying craft, masts, domes and an old wreck are stood about each view, and the land’s own strangeness: towers of rock, crystals, a great beast’s bones, and a traveller looking out over it all.",
            }),
          ],
        }),
        M.jsxs("section", {
          children: [
            M.jsx("h4", {
              children: "Cutting the sheets",
            }),
            M.jsx("p", {
              children:
                "The view’s rays are marched over the land and the sheets cut where what’s seen jumps in distance, at the ridgelines. Each sheet is the whole print drawn again with the camera’s near plane pushed out to it, so what stood behind a tree is there, and filled below its land where it’s cut through a hill.",
            }),
          ],
        }),
        M.jsxs("section", {
          children: [
            M.jsx("h4", {
              children: "The box",
            }),
            M.jsx("p", {
              children:
                "Once cut, the land isn’t drawn at all: one pass stands the sheets in a box that is the view’s own frustum, so from where it was cut it’s the print exactly, each sheet shaded by the one in front and softer away from the one in focus.",
            }),
          ],
        }),
      ],
    }),
  ],
});
const hn = ls.map((h) => ({
  name: h,
  title: Ie[h].title,
  icon: M.jsx(cs, {
    name: h,
  }),
}));
const CHAPTER_ICON = M.jsx(Ot, {
  children: M.jsx("path", {
    d: "M4 17V4h9v13M9.5 10.5h7M14 8l2.5 2.5L14 13",
  }),
});
const ln =
  "M3.5 7.2c0-.9.7-1.6 1.6-1.6h1.8l1.2-1.8h3.8l1.2 1.8h1.8c.9 0 1.6.7 1.6 1.6v7.2c0 .9-.7 1.6-1.6 1.6H5.1c-.9 0-1.6-.7-1.6-1.6zM10 13.4a2.9 2.9 0 1 0 0-5.8 2.9 2.9 0 0 0 0 5.8z";
const cn = M.jsx(Ot, {
  children: M.jsx("path", {
    d: "M3.5 5h13v10h-13zM12 10H6.5M9 7.5 6.5 10 9 12.5",
  }),
});
function un({
  ready: h,
  touring: o,
  inside: t,
  within: e,
  canNew: s,
  palette: i,
  canPalette: n,
  onTour: a,
  onNext: r,
  onStep: l,
  onPalette: c,
  onNew: d,
  onShot: f,
}) {
  return M.jsxs(M.Fragment, {
    children: [
      M.jsx(Je, {
        "data-tour": "",
        playing: o,
        tip: o
          ? "Stop the tour (or touch anything) · T"
          : "Play the tour: in, a look round, out, the next view · T",
        disabled: !h,
        onClick: a,
      }),
      M.jsx(Ft, {}),
      M.jsx(Rt, {
        icon: M.jsx(Ot, {
          d: he.next,
        }),
        label: "Next view",
        tip: "The next place · Space",
        disabled: !h || e,
        onClick: r,
      }),
      M.jsx(Rt, {
        icon: t ? cn : CHAPTER_ICON,
        label: t ? "Step out" : "Step in",
        tip: t
          ? "Back to the box, cut from here · E"
          : "Into the panel, to go about the land · E",
        held: t,
        disabled: !h || (e && !t),
        onClick: l,
      }),
      M.jsx(Ft, {}),
      M.jsx(ws, {
        label: "Palette",
        items: hn,
        chosen: i,
        hotkey: "S",
        disabled: !n,
        onChoose: c,
      }),
      M.jsx(Rt, {
        icon: M.jsx(Ot, {
          d: he.turn,
        }),
        label: "New land",
        tip: "The same land, settled anew from another seed",
        disabled: !s,
        onClick: d,
      }),
      M.jsx(Ft, {}),
      M.jsx(Rt, {
        "data-tour": "",
        icon: M.jsx(Ot, {
          d: ln,
        }),
        label: "Save",
        tip: "Save a screenshot of it (PNG)",
        disabled: !h,
        onClick: f,
      }),
    ],
  });
}
const TITLE = "Mœbius strip";
const HAS_HOVER =
  typeof matchMedia == "function" && matchMedia("(hover: hover)").matches;
const dn = {
  on: 5000,
  over: 8000,
};
function readSeed() {
  const h = Number(new URLSearchParams(je()).get("seed"));
  if (Number.isFinite(h) && h > 0) {
    return Math.floor(h);
  } else {
    return 36;
  }
}
function pn() {
  const h = new URLSearchParams(je()).get("view");
  const o = h === null ? NaN : Number(h);
  if (Number.isFinite(o)) {
    return Math.floor(o);
  } else {
    return null;
  }
}
function MoebiusApp() {
  var Y;
  const h = Z.useRef(null);
  const o = Z.useRef(null);
  const [t, e] = Z.useState("Forming the land");
  const [s, i] = Z.useState(null);
  const [n, a] = Z.useState(null);
  const [r, l] = Z.useState(false);
  const [, c] = Z.useState(0);
  const d = Z.useCallback(() => c((N) => N + 1), []);
  const [f, x] = Z.useState(null);
  Z.useEffect(() => {
    if (!f) {
      return;
    }
    const N = setTimeout(() => x(null), dn[f]);
    return () => clearTimeout(N);
  }, [f]);
  Z.useLayoutEffect(() => {
    const N = document.documentElement;
    N.classList.add("ic-theme");
    us();
    le(ds(ps(readSeed())));
    return () => {
      N.classList.remove("ic-theme", "ic-ready");
      fs();
    };
  }, []);
  const u = Z.useRef(null);
  if (n) {
    u.current = n;
  }
  const m = n ?? u.current;
  const { mount: b, error: v } = ts(
    {
      fov: 30,
      bloom: {
        strength: 0,
        radius: 0,
        threshold: 1,
      },
      exposure: 1,
      maxPixelRatio: Kt() ? 1 : 1.25,
      background: "#f4ecd8",
    },
    (N) => {
      const C = new nn(
        N,
        {
          onBusy: e,
          onError: i,
          onChange: d,
          onCaption: a,
          onReady: () => l(true),
        },
        readSeed(),
        pn(),
      );
      h.current = C;
      const B = C.print.onTinted;
      const J = () => le(C.print.pigments);
      C.print.onTinted = () => {
        B();
        J();
      };
      J();
      const F = gs(C, () => {
        C.recutAll();
        d();
      });
      o.current = F;
      C.changes = () => os(F.carry());
      const tt = C.guide;
      tt.may = () =>
        !document.querySelector(".demo__coach .coach:not(.is-gone)");
      tt.onChange = () => {
        x(tt.on ? "on" : tt.stopped === "hand" ? "over" : null);
        F.refresh();
        d();
      };
      C.open();
      return () => {
        o.current = null;
        F.dispose();
        C.dispose();
        h.current = null;
        if (window.__theatre === C) {
          delete window.__theatre;
        }
      };
    },
  );
  const y = h.current;
  const T = Z.useCallback(() => {
    var N;
    if ((N = h.current) != null) {
      N.next();
    }
    d();
  }, [d]);
  const p = Z.useCallback(() => {
    var N;
    if ((N = h.current) != null) {
      N.step();
    }
    d();
  }, [d]);
  const g = Z.useCallback(() => {
    var N;
    if ((N = h.current) != null) {
      N.guide.toggle();
    }
    d();
  }, [d]);
  Z.useEffect(() => {
    const N = (C) => {
      var B;
      var J;
      if (
        !(C.target instanceof HTMLInputElement) &&
        !C.metaKey &&
        !C.ctrlKey &&
        !C.altKey
      ) {
        if (C.code === "Space") {
          C.preventDefault();
          T();
        } else if (
          C.code === "KeyE" ||
          (C.code === "Escape" &&
            ((J = (B = h.current) == null ? undefined : B.within) == null
              ? undefined
              : J.phase) === "in")
        ) {
          p();
        } else if (C.code === "KeyT" && !C.repeat) {
          g();
        }
      }
    };
    window.addEventListener("keydown", N);
    return () => window.removeEventListener("keydown", N);
  }, [T, p, g]);
  const z = (N) => {
    var C;
    var B;
    if ((C = h.current) != null) {
      C.choosePalette(N);
    }
    if ((B = o.current) != null) {
      B.refresh();
    }
    d();
  };
  const E = () => {
    const N = h.current;
    if (!!N && !!N.settled) {
      N.resettle(Math.floor(Math.random() * 1000000) + 1);
      d();
    }
  };
  Z.useEffect(() => {
    document.documentElement.classList.toggle("ic-ready", r);
  }, [r]);
  const k =
    ((Y = y == null ? undefined : y.within) == null ? undefined : Y.phase) ??
    null;
  const L = k === "in";
  const S = (y == null ? undefined : y.visitName) ?? null;
  const P = k ? null : ((y == null ? undefined : y.tileHovered) ?? null);
  const A = Z.useRef("");
  if (P) {
    A.current = P;
  }
  const R = y != null && !!y.guide.on;
  const j = y != null && !!y.canStep && !R;
  const I = f !== null;
  const [_, H] = Z.useState(false);
  Z.useEffect(() => {
    if (!L || R) {
      return;
    }
    H(true);
    const N = setTimeout(() => H(false), 7000);
    return () => {
      clearTimeout(N);
      H(false);
    };
  }, [L, R]);
  const V = Z.useRef("on");
  if (f) {
    V.current = f;
  }
  const O = V.current === "over";
  return M.jsxs(es, {
    slug: "moebius-strip",
    stage: b,
    error: v ?? s,
    loading: r ? t : (t ?? "Inking the panels"),
    loadingAt: "middle",
    controls: on,
    coachFoot: an,
    coachMore: rn,
    coachAt: "middle",
    quiet: true,
    split: true,
    dockLabel: "The theatre",
    dock: M.jsx(un, {
      ready: r,
      touring: R,
      inside: L,
      within: !!k,
      canNew: y != null && !!y.settled && !k,
      palette: (y == null ? undefined : y.shownPalette) ?? "",
      canPalette: (y == null ? undefined : y.canPalette) ?? true,
      onTour: g,
      onNext: T,
      onStep: p,
      onPalette: z,
      onNew: E,
      onShot: () => {
        var N;
        if ((N = h.current) == null) {
          return undefined;
        } else {
          return N.screenshot();
        }
      },
    }),
    children: [
      M.jsx(ms, {
        gone: r,
        series: TITLE,
        name: "A land after Mœbius",
      }),
      M.jsxs("div", {
        className: "ic-print",
        children: [
          M.jsxs("div", {
            className: `ic-caption${n ? " is-shown" : ""}`,
            role: "status",
            "aria-hidden": !n,
            children: [
              M.jsx("span", {
                className: "ic-caption__series",
                children: TITLE,
              }),
              M.jsx("span", {
                className: "ic-caption__title",
                children: m == null ? undefined : m.title,
              }),
              (m == null ? undefined : m.note) &&
                M.jsx("span", {
                  className: "ic-caption__note",
                  children: m.note,
                }),
            ],
          }),
          M.jsxs("button", {
            type: "button",
            "data-tour": "",
            className: `ic-step ic-tour${I ? " is-shown" : ""}${O ? "" : " is-words"}`,
            tabIndex: I && O ? 0 : -1,
            "aria-hidden": !I,
            onClick: O ? g : undefined,
            children: [
              O ? ss : ns,
              M.jsxs("span", {
                className: "ic-step__words",
                children: [
                  M.jsx("span", {
                    className: "ic-step__title",
                    children: O ? "Over to you" : "On tour",
                  }),
                  M.jsx("span", {
                    className: "ic-step__note",
                    children: O
                      ? HAS_HOVER
                        ? "Click here or T to carry on the tour"
                        : "Tap here to carry on the tour"
                      : HAS_HOVER
                        ? "Click, scroll or a key takes over"
                        : "A touch takes over",
                  }),
                ],
              }),
            ],
          }),
          M.jsxs("button", {
            type: "button",
            className: `ic-step${j && !I ? " is-shown" : ""}`,
            tabIndex: j && !I ? 0 : -1,
            "aria-hidden": !j || I,
            onClick: p,
            children: [
              CHAPTER_ICON,
              M.jsxs("span", {
                className: "ic-step__words",
                children: [
                  M.jsx("span", {
                    className: "ic-step__title",
                    children: "Step in",
                  }),
                  M.jsx("span", {
                    className: "ic-step__note",
                    children: HAS_HOVER
                      ? "Click the panel · E"
                      : "Or double-tap it",
                  }),
                ],
              }),
            ],
          }),
          M.jsxs("div", {
            className: `ic-enter${P ? " is-shown" : ""}`,
            "aria-hidden": "true",
            children: [
              CHAPTER_ICON,
              M.jsxs("span", {
                className: "ic-step__words",
                children: [
                  M.jsx("span", {
                    className: "ic-step__title",
                    children: "Enter",
                  }),
                  M.jsx("span", {
                    className: "ic-step__note",
                    children: A.current,
                  }),
                ],
              }),
            ],
          }),
          M.jsxs("div", {
            className: `ic-caption ic-inside${_ ? " is-shown" : ""}`,
            role: "status",
            "aria-hidden": !_,
            children: [
              M.jsx("span", {
                className: "ic-caption__series",
                children: S ? "Inside another panel" : "Inside the panel",
              }),
              M.jsx("span", {
                className: "ic-caption__note",
                children: S
                  ? "Drag to go about, right-drag to turn and tilt, scroll to come in. E, Esc or Step out takes you back to the page."
                  : HAS_HOVER
                    ? "Drag to go about, right-drag to turn and tilt, scroll to come in. E, or Step out, cuts the sheets from where you are."
                    : "Drag to go about, pinch to come in. Step out cuts the sheets from where you are.",
              }),
            ],
          }),
          r &&
            y &&
            y.views.length > 0 &&
            M.jsxs("div", {
              className: "ic-frame",
              "aria-hidden": "true",
              children: [
                "Frame ",
                String(y.at + 1).padStart(2, "0"),
                " /",
                " ",
                String(y.views.length).padStart(2, "0"),
              ],
            }),
        ],
      }),
    ],
  });
}
export { MoebiusApp as default };
