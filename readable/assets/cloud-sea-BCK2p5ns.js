/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: cloud-sea-BCK2p5ns.js
 * Original SHA-256: 4e4bd92668b73c414ce505dbf8af8e4c109a9c18fd41585ff668c33151f2bf8b
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/cloud-sea-BCK2p5ns.js.
 */
var ns = Object.defineProperty;
var us = (x, s, a) =>
  s in x
    ? ns(x, s, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: a,
      })
    : (x[s] = a);
var n = (x, s, a) => us(x, typeof s != "symbol" ? s + "" : s, a);
import {
  u as r,
  a6 as y,
  t as ds,
  $ as ls,
  Q,
  H as $,
  A as V,
  c as j,
  d as G,
  W as J,
  m as w,
  p as C,
  as as g,
  y as l,
  n as X,
  x as p,
  g as R,
  i as t,
  e as W,
  a7 as O,
  a3 as rs,
  v as c,
  I as M,
  U as cs,
  q as _,
  K as hs,
  dq as ms,
  L as ps,
  M as bs,
  N as vs,
  P as fs,
  aH as ys,
  ak as ws,
  a0 as gs,
  F as ks,
  at as Ts,
} from "./codevember-DZnWM2p0.js";
import { f as zs, l as As } from "./cloud-noise-7u1VXvl-.js";
const Cs = 9;
const xs = 23.5;
const Ls = 150;
const Es = 330;
const Is = 34;
const Ns = 2.3;
const Ss = 2.2;
const Y = 0.28;
const Fs = 0.7;
class Ws {
  constructor(s = {}) {
    n(this, "sky");
    n(this, "clouds");
    n(this, "base");
    n(this, "top");
    n(this, "cover", r(0.5));
    n(this, "density", r(1.5));
    n(this, "sun", r(new y(0.9, 0.2, 0.3).normalize()));
    n(this, "sunColour", r(new y(1.6, 1.3, 1.1)));
    n(this, "zenith", r(new y(0.16, 0.34, 0.7)));
    n(this, "horizon", r(new y(0.62, 0.75, 0.9)));
    n(this, "under", r(new y(0.2, 0.3, 0.45)));
    n(this, "skyLight", r(new y(0.5, 0.58, 0.72)));
    n(this, "bounce", r(new y(0.3, 0.32, 0.4)));
    n(this, "glare", r(1));
    n(this, "stars", r(0));
    n(this, "drift", r(new y()));
    n(this, "age", r(0));
    n(this, "frame", r(0));
    n(this, "noise", zs());
    n(this, "noiseNode", ds(this.noise));
    n(this, "options");
    n(this, "disposed", false);
    n(this, "onReady", () => {});
    this.options = {
      base: 0,
      top: 15,
      steps: 64,
      reach: 170,
      sunSteps: 4,
      detail: true,
      deck: 0.84,
      scale: 1,
      ...s,
    };
    this.base = this.options.base;
    this.top = this.options.top;
    As((u) => {
      if (this.disposed) {
        u.dispose();
        return;
      }
      this.noise.dispose();
      this.noise = u;
      this.noiseNode.value = u;
      this.onReady();
    });
    const a = new ls(1, 3);
    const e = new Q({
      side: $,
      depthTest: false,
      depthWrite: false,
    });
    e.colorNode = this.skyAt(V(j.sub(G)), true);
    this.sky = new J(a, e);
    this.sky.renderOrder = -10;
    this.sky.frustumCulled = false;
    const o = new Q({
      side: $,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const i = this.march();
    o.colorNode = i.xyz;
    o.opacityNode = i.w;
    this.clouds = new J(a, o);
    this.clouds.renderOrder = 10;
    this.clouds.frustumCulled = false;
  }
  setLight(s) {
    this.sun.value.copy(s.sun).normalize();
    this.sunColour.value.setFromColor(s.sunColour);
    this.zenith.value.setFromColor(s.zenith);
    this.horizon.value.setFromColor(s.horizon);
    this.under.value.setFromColor(s.under);
    this.skyLight.value.setFromColor(s.skyLight);
    this.bounce.value.setFromColor(s.bounce);
  }
  update(s, a, e) {
    this.age.value += s;
    this.frame.value = (this.frame.value + 1) % 1024;
    this.drift.value.x += s * 0.35;
    this.drift.value.z += s * 0.12;
    for (const o of [this.sky, this.clouds]) {
      o.position.copy(a);
      o.scale.setScalar(e * 0.5);
    }
  }
  skyAt(s, a) {
    const e = s.y;
    const o = w(this.horizon, this.zenith, C(g(e, 0, 1), 0.55));
    const i = w(this.horizon, this.under, l(0, -0.35, e));
    const u = X(e.greaterThan(0), o, i);
    const h = p(R(s, this.sun), 0);
    const k = t(1).sub(l(0, 0.5, this.sun.y));
    const b = W(e.mul(e).mul(-14).mul(k));
    const T = C(h, 6).mul(0.3).mul(b).add(C(h, 64).mul(0.26)).mul(this.glare);
    const S = u.add(this.sunColour.mul(T));
    if (!a) {
      return S;
    }
    const m = s.mul(170);
    const v = m.floor();
    const L = O(rs(R(v, c(12.9898, 78.233, 37.719))).mul(43758.5453));
    const I = t(1)
      .sub(l(0.08, 0.3, m.sub(v).sub(0.5).length()))
      .mul(l(0.93, 1, L))
      .mul(l(0, 0.25, e))
      .mul(this.stars)
      .mul(1.6);
    return S.add(this.sunColour.mul(C(h, 3000).mul(30)).mul(this.glare)).add(
      c(0.85, 0.9, 1).mul(I),
    );
  }
  read(s) {
    return this.noiseNode.sample(s).level(t(0));
  }
  cloudAt(s, a) {
    const e = t(0).toVar();
    const o = s.y.sub(this.base).div(this.top - this.base);
    M(o.greaterThan(0).and(o.lessThan(1)), () => {
      const i = s.div(this.options.scale).add(this.drift);
      const u = this.age;
      const { wide: h, far: k, field: b, edge: T } = this.weather(i);
      const m = l(T, T.add(0.1), b).mul(0.86);
      const v = t(this.options.deck);
      const L = this.read(c(i.x, u.mul(0.15).add(11), i.z).div(Is))
        .g.sub(0.5)
        .mul(2);
      const E = g(
        l(T, T.add(0.2), b).mul(0.82).add(0.24).add(L.mul(0.22)),
        0.12,
        1,
      );
      const I = l(0, 0.07, o).mul(t(1).sub(l(E.mul(0.5), E, o)));
      const f = k.mul(0.1).add(0.13);
      const z = l(0, 0.035, o).mul(t(1).sub(l(f.mul(0.45), f, o)));
      M(I.greaterThan(t(1).sub(m)).or(z.greaterThan(t(1).sub(v))), () => {
        const F = i.add(c(h, k.sub(0.5), h.negate()).mul(Ss));
        const H = c(u.mul(0.004), u.mul(0.0025), 0);
        const q = this.read(F.div(Cs).add(H))
          .r.mul(0.55)
          .add(this.read(F.div(xs).add(H.zxy).add(0.37)).r.mul(0.45));
        const D = g(q.sub(Y).div(Fs - Y), 0, 1);
        const B = (A, d) => g(D.mul(A).sub(t(1).sub(d)).div(p(d, 0.001)), 0, 1);
        e.assign(p(B(I, m), B(z, v)));
        if (a) {
          M(e.greaterThan(0).and(a.greaterThan(0.02)), () => {
            const A = this.read(i.div(Ns).sub(H.mul(9)));
            const d = A.g.mul(0.6).add(A.b.mul(0.4));
            const N = w(d, t(1).sub(d), g(o.mul(3), 0, 1))
              .mul(0.4)
              .mul(a);
            e.assign(g(e.sub(N).div(t(1).sub(N)), 0, 1));
          });
        }
      });
    });
    return e;
  }
  weather(s) {
    const a = this.age;
    const e = this.read(c(s.x, a.mul(0.5), s.z).div(Es))
      .r.sub(0.5)
      .mul(2.2);
    const o = this.read(c(s.z, a.mul(0.3).add(37), s.x).div(Ls)).r;
    const i = e.mul(0.5).add(0.5).mul(0.66).add(o.mul(0.34));
    const u = t(0.6).sub(this.cover.mul(0.2));
    return {
      wide: e,
      far: o,
      field: i,
      edge: u,
    };
  }
  shadowAt(s) {
    const a = this.base + (this.top - this.base) * 0.35;
    const e = t(a).sub(s.y).div(p(this.sun.y, 0.12));
    const o = s.add(this.sun.mul(e));
    const { field: i, edge: u } = this.weather(
      o.div(this.options.scale).add(this.drift),
    );
    return t(1).sub(l(u.sub(0.02), u.add(0.16), i).mul(0.62));
  }
  hazeAt(s) {
    return this.skyAt(V(c(s.x, 0.03, s.z)), false);
  }
  towardsSun(s) {
    const a = [0.45, 1.4, 3.6, 8.5]
      .slice(0, this.options.sunSteps)
      .map((u) => u * this.options.scale);
    let e = t(0);
    let o = 0;
    for (const u of a) {
      e = e.add(this.cloudAt(s.add(this.sun.mul(u)), null).mul(u - o));
      o = u;
    }
    const i = e.mul(this.density).mul(0.55 / this.options.scale);
    return W(i.negate())
      .add(W(i.mul(-0.22)).mul(0.4))
      .div(1.4);
  }
  march() {
    const { steps: s, reach: a, detail: e } = this.options;
    return cs(() => {
      const o = G;
      const i = V(j.sub(G));
      const u = X(i.y.abs().lessThan(0.0001), t(0.0001), i.y);
      const h = t(this.base).sub(o.y).div(u);
      const k = t(this.top).sub(o.y).div(u);
      const b = p(_(h, k), 0);
      const S = hs(ms(ps).x, bs, vs).div(V(fs).z);
      const m = _(_(p(h, k), t(a)), S);
      const v = Math.pow(a / 0.9, 1 / s) - 1;
      const L =
        this.options.grow === undefined
          ? t(v)
          : g(C(m.div(p(b, 0.9)), 1 / s).sub(1), this.options.grow, v);
      const E = 0.28;
      const I = O(t(52.9829189).mul(O(R(ys.xy, ws(0.06711056, 0.00583715)))))
        .add(this.frame.mul(0.61803399))
        .fract();
      const f = b.add(b.mul(L).add(E).mul(I)).toVar();
      const z = t(1).toVar();
      const F = c(0).toVar();
      const H = R(i, this.sun);
      const q = (d) =>
        t(1 - d * d).div(C(p(t(1 + d * d).sub(H.mul(d * 2)), 0.0001), 1.5));
      const D = _(w(q(0.62), q(-0.25), 0.3), 2.6);
      const B = this.skyAt(V(c(i.x, 0.03, i.z)), false);
      gs(s, () => {
        M(f.greaterThanEqual(m).or(z.lessThan(0.015)), () => {
          Ts();
        });
        const d = _(f.mul(L).add(E), m.sub(f));
        const P = f.add(d.mul(0.5));
        const N = o.add(i.mul(P));
        const ss = e ? t(1).sub(l(6, 45, P)) : null;
        const Z = this.cloudAt(N, ss).mul(l(-1.5, 5, P).mul(0.75).add(0.25));
        M(Z.greaterThan(0.003), () => {
          const ts = this.towardsSun(N);
          const U = g(N.y.sub(this.base).div(this.top - this.base), 0, 1);
          const es = C(ts, 1.25);
          const os = this.sunColour.mul(w(D.min(1).mul(0.06), D, es)).mul(0.62);
          const as = w(this.bounce, this.skyLight, l(0.05, 0.6, U)).mul(
            w(0.5, 0.95, U),
          );
          const is = w(B, os.add(as), W(P.div(-a * 0.55)));
          const K = t(1).sub(
            W(
              Z.mul(this.density)
                .mul(d)
                .mul(-1 / this.options.scale),
            ),
          );
          F.addAssign(is.mul(K).mul(z));
          z.mulAssign(t(1).sub(K));
        });
        f.addAssign(d);
      });
      const A = t(1).sub(z);
      return ks(F.div(p(A, 0.0001)), A);
    })();
  }
  dispose() {
    this.disposed = true;
    this.sky.geometry.dispose();
    this.sky.material.dispose();
    this.clouds.material.dispose();
    this.noise.dispose();
  }
}
export { Ws as C };
