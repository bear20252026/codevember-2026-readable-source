/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: cloud-volume-DnOXOMsP.js
 * Original SHA-256: d4dd99b29bc8b434e72321036325eed6aa6584e6bd6dc012d15aacc8fe01f8ee
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/cloud-volume-DnOXOMsP.js.
 */
var ht = Object.defineProperty;
var dt = (z, s, t) =>
  s in z
    ? ht(z, s, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: t,
      })
    : (z[s] = t);
var u = (z, s, t) => dt(z, typeof s != "symbol" ? s + "" : s, t);
import {
  u as l,
  a6 as F,
  Q as rt,
  H as mt,
  A as Ts,
  c as gt,
  d as ft,
  W as pt,
  $ as bt,
  B as X,
  e as C,
  i as a,
  n as J,
  v,
  U as ks,
  x as R,
  a0 as Xs,
  g as j,
  p as ms,
  m as E,
  y as I,
  cl as Us,
  as,
  q as _,
  bq as xs,
  a5 as yt,
  aa as ss,
  l as As,
  a7 as st,
  C as es,
  aM as xt,
  t as vt,
  I as ts,
  cW as is,
  ab as Gs,
  bA as U,
  aH as Is,
  bB as Mt,
  F as us,
  ak as Y,
  bz as Rs,
  at as zt,
  K as tt,
  aF as wt,
} from "./codevember-DZnWM2p0.js";
import { l as Tt, f as At } from "./cloud-noise-7u1VXvl-.js";
const It = [0.0464, 0.108, 0.265];
const Rt = 0.025;
const ns = 8;
const os = 1.2;
const B = 6360;
const Ys = 1.11;
const Zs = [0.0098, 0.028, 0.0013].map((z) => z / 0.108);
const $s = 60;
const W = It.map((z) => z / ns);
const vs = Rt / os;
const Ms = 16;
const zs = [0.62, 0.78, 1.25];
const Hs = 0.1;
const kt = 0.25;
const ws = (z, s, t) => {
  const n = (B + z) / t;
  const o = Math.sqrt(n * 1.5707963);
  const e = o * Math.exp(-z / t);
  if (s >= 0) {
    return (t * e) / ((o - 1) * s + 1);
  }
  const i = Math.sqrt(1 - s * s) * n;
  const c = Math.sqrt(i * 1.5707963);
  return t * (c * 2 * Math.exp(B / t - i) - e / (1 - (o - 1) * s));
};
class Nt {
  constructor(s = {}) {
    u(this, "sun", l(new F(0.5, 0.2, 0.3).normalize()));
    u(this, "altitude");
    u(this, "ozone");
    u(this, "rayleigh");
    u(this, "haze");
    u(this, "forward");
    u(this, "strength");
    u(this, "discSize");
    u(this, "discBright");
    u(this, "night", l(0));
    u(this, "cirrus", l(0.5));
    u(this, "cirrusDrift", l(0));
    u(this, "dome");
    this.altitude = l(s.altitude ?? 2.5);
    this.ozone = l(s.ozone ?? 1.6);
    this.rayleigh = l(s.rayleigh ?? 1);
    this.haze = l(s.haze ?? 1);
    this.forward = l(s.forward ?? 0.76);
    this.strength = l(s.sun ?? 10);
    this.discSize = l(((s.discSize ?? 0.9) * Math.PI) / 360);
    this.discBright = l(s.discBright ?? 25);
    const t = new rt({
      side: mt,
      depthWrite: false,
      depthTest: false,
    });
    t.colorNode = this.skyAt(Ts(gt.sub(ft)), true);
    this.dome = new pt(new bt(1, 4), t);
    this.dome.renderOrder = -100;
    this.dome.frustumCulled = false;
    this.dome.onBeforeRender = (n, o, e) => {
      this.dome.position.copy(e.position);
      this.dome.scale.setScalar(e.far * 0.9);
      this.dome.updateMatrixWorld();
    };
  }
  chapman(s, t, n) {
    const o = s.add(B).div(n);
    const e = X(o.mul(1.5707963));
    const i = e.mul(C(s.div(-n)));
    const c = i.mul(n).div(e.sub(1).mul(t).add(1));
    const p = X(a(1).sub(t.mul(t))).mul(o);
    const g = X(p.mul(1.5707963))
      .mul(2)
      .mul(C(a(B / n).sub(p)))
      .sub(i.div(a(1).sub(e.sub(1).mul(t))))
      .mul(n);
    return J(t.greaterThanEqual(0), c, g);
  }
  extinction(s, t) {
    const n = v(...Zs).mul(this.ozone.mul(W[1]).mul(this.rayleigh));
    return v(...W)
      .mul(this.rayleigh)
      .add(n)
      .mul(s)
      .add(t.mul(this.haze.mul(vs * Ys)));
  }
  sunThrough(s = this.sun.y) {
    return C(
      this.extinction(
        this.chapman(this.altitude, s, ns),
        this.chapman(this.altitude, s, os),
      ).negate(),
    );
  }
  scatter(s) {
    return ks(() => {
      const t = this.altitude.add(B);
      const n = s.y;
      const o = t.mul(n);
      const e = o
        .negate()
        .add(X(R(o.mul(o).sub(t.mul(t).sub((B + $s) ** 2)), 0)));
      const i = o.mul(o).sub(t.mul(t).sub(B * B));
      const c = o.negate().sub(X(R(i, 0)));
      const p = i.greaterThan(0).and(c.greaterThan(0));
      const g = J(p, c, e).div(Ms);
      const d = a(0).toVar();
      const M = a(0).toVar();
      const y = v(0).toVar();
      const T = v(0).toVar();
      Xs(Ms, ({ i: m }) => {
        const b = a(m).add(0.5).mul(g);
        const V = s.x.mul(b);
        const N = s.y.mul(b).add(t);
        const k = s.z.mul(b);
        const D = X(V.mul(V).add(N.mul(N)).add(k.mul(k)));
        const q = R(D.sub(B), 0);
        const L = V.mul(this.sun.x)
          .add(N.mul(this.sun.y))
          .add(k.mul(this.sun.z))
          .div(D);
        const O = C(q.div(-ns)).mul(g);
        const G = C(q.div(-os)).mul(g);
        d.addAssign(O.mul(0.5));
        M.addAssign(G.mul(0.5));
        const K = C(
          this.extinction(
            d.add(this.chapman(q, L, ns)),
            M.add(this.chapman(q, L, os)),
          ).negate(),
        ).mul(I(-0.08, 0.02, L));
        y.addAssign(K.mul(O));
        T.addAssign(K.mul(G));
        d.addAssign(O.mul(0.5));
        M.addAssign(G.mul(0.5));
      });
      const f = j(s, this.sun);
      const A = a(3 / (Math.PI * 16)).mul(f.mul(f).add(1));
      const w = this.forward;
      const r = w.mul(w);
      const x = a(3 / (Math.PI * 8))
        .mul(a(1).sub(r))
        .mul(f.mul(f).add(1))
        .div(r.add(2).mul(ms(R(r.add(1).sub(w.mul(f).mul(2)), 0.0001), 1.5)));
      return y
        .mul(v(...W).mul(this.rayleigh))
        .mul(A)
        .add(T.mul(this.haze.mul(vs)).mul(x))
        .mul(this.strength.mul(Math.PI));
    })();
  }
  skyAt(s, t) {
    const n = Ts(v(s.x, R(s.y, 0.012), s.z));
    const o = this.byNight(
      this.scatter(n).mul(E(1, 0.72, I(0, -0.7, s.y))),
      Hs,
    );
    if (!t) {
      return o;
    }
    const e = this.highCloud(s, o);
    const i = Us(as(j(s, this.sun), -1, 1));
    const c = this.discSize;
    const p = _(i.div(c), 1);
    const h = E(0.55, 1, X(a(1).sub(p.mul(p))));
    const g = a(1).sub(I(c.mul(0.92), c.mul(1.08), i));
    const d = R(i.sub(c), 0).div(c);
    const M = C(d.mul(-0.9))
      .mul(0.3)
      .add(C(d.mul(-0.18)).mul(0.04))
      .mul(E(1, 0.25, this.night));
    const y = E(
      1,
      xs(s.sub(this.sun).div(c).mul(1.3).add(7.1)).mul(0.3).add(0.82),
      this.night,
    );
    const T = this.byNight(this.sunThrough(), 1).mul(this.strength).mul(y);
    return e.colour.add(
      T.mul(g.mul(h).mul(this.discBright).add(M)).mul(
        a(1).sub(e.cover.mul(0.85)),
      ),
    );
  }
  byNight(s, t) {
    const n = j(s, v(0.2126, 0.7152, 0.0722));
    return E(s, v(...zs).mul(n), this.night.mul(0.8)).mul(E(1, t, this.night));
  }
  stars(s) {
    const t = s.mul(260);
    const n = yt(t);
    const o = j(n, v(12.9898, 78.233, 37.719));
    const e = ss(o);
    const i = v(ss(o.add(1.3)), ss(o.add(2.7)), ss(o.add(4.1)))
      .sub(0.5)
      .mul(0.5);
    const c = As(st(t).sub(0.5).sub(i));
    const p = ms(ss(o.add(9.2)), 4)
      .mul(6)
      .add(0.4);
    const h = I(0.16, 0, c)
      .mul(I(0.972, 0.98, e))
      .mul(p);
    const g = E(v(0.7, 0.82, 1), v(1, 0.86, 0.7), ss(o.add(5.5)));
    const d = j(s, Ts(v(0.42, 0.62, -0.66)));
    const M = C(d.mul(d).mul(-14));
    const y = xs(s.mul(5)).mul(0.5).add(0.5);
    const T = I(-0.1, 0.35, xs(s.mul(11).add(3.3)));
    const f = M.mul(y.mul(y))
      .mul(T.mul(0.6).add(0.4))
      .mul(v(0.75, 0.8, 1));
    const A = I(-0.25, 0.3, s.y).mul(
      I(0.03, 0.35, Us(as(j(s, this.sun), -1, 1))),
    );
    return g
      .mul(h)
      .add(f.mul(0.35).add(M.mul(0.08)))
      .mul(this.strength.mul(kt))
      .mul(A)
      .mul(this.night);
  }
  highCloud(s, t) {
    const n = R(s.y, 0.03);
    const o = s.xz.div(n);
    const e = o.x.add(this.cirrusDrift);
    const i = o.y;
    const c = (k) => xs(k).mul(0.5);
    const p = v(e.div(2.4), i.div(0.9), 0.3);
    const h = I(-0.05, 0.35, c(p).add(c(p.mul(2.3).add(4.1)).mul(0.5)));
    const g = e.div(0.55);
    const d = i
      .div(0.05)
      .add(c(v(g.mul(0.5), i.div(0.05).mul(0.15), 3.7)).mul(1.6));
    const M = v(g, d, 0);
    const y = a(1).sub(c(M).mul(2).abs());
    const T = a(1).sub(
      c(M.mul(v(1.7, 2.6, 1)).add(9.3))
        .mul(2)
        .abs(),
    );
    const f = I(0.35, 0.05, s.y);
    const A = E(
      I(0.55, 0.97, y)
        .mul(0.75)
        .add(I(0.6, 0.97, T).mul(0.5)),
      0.25,
      f,
    );
    const w = I(0, 0.35, c(v(o.mul(0.08), 9)));
    const r = as(A.mul(1.4), 0, 1)
      .mul(h)
      .mul(R(this.cirrus, w.mul(0.9).mul(this.cirrus)))
      .mul(I(0.02, 0.12, s.y))
      .mul(0.8);
    const x = j(s, this.sun);
    const m = (k) =>
      a(1 - k * k).div(ms(R(a(1 + k * k).sub(x.mul(k * 2)), 0.0001), 1.5));
    const b = _(E(m(0.6), m(-0.2), 0.3), 3);
    const V = this.sunThrough()
      .mul(this.strength)
      .mul(b)
      .mul(0.05)
      .add(t.mul(1.2));
    return {
      colour: E(t, V, r.mul(a(1).sub(f.mul(0.6)))),
      cover: r,
    };
  }
  extinctionJs(s, t) {
    const n = this.rayleigh.value;
    const o = this.ozone.value * W[1] * n;
    const e = t * this.haze.value * vs * Ys;
    return [0, 1, 2].map((i) => (W[i] * n + Zs[i] * o) * s + e);
  }
  sunLight(s = new es()) {
    return this.byNightJs(this.lightAt(this.sun.value.y, s), 1);
  }
  lightAt(s, t = new es()) {
    const n = this.altitude.value;
    const o = this.extinctionJs(ws(n, s, ns), ws(n, s, os));
    const e = this.strength.value * Qs(-0.06, 0.04, s);
    return t.setRGB(
      Math.exp(-o[0]) * e,
      Math.exp(-o[1]) * e,
      Math.exp(-o[2]) * e,
    );
  }
  byNightJs(s, t) {
    const n = this.night.value;
    if (n <= 0) {
      return s;
    }
    const o = s.r * 0.2126 + s.g * 0.7152 + s.b * 0.0722;
    const e = 1 + (t - 1) * n;
    const i = n * 0.8;
    return s.setRGB(
      (s.r + (zs[0] * o - s.r) * i) * e,
      (s.g + (zs[1] * o - s.g) * i) * e,
      (s.b + (zs[2] * o - s.b) * i) * e,
    );
  }
  skyLight(s, t = new es()) {
    const n = this.altitude.value + B;
    const o = n * s.y;
    const e = -o + Math.sqrt(Math.max(o * o - (n * n - (B + $s) ** 2), 0));
    const i = o * o - (n * n - B * B);
    const c = -o - Math.sqrt(Math.max(i, 0));
    const h = (i > 0 && c > 0 ? c : e) / Ms;
    const g = this.sun.value;
    let d = 0;
    let M = 0;
    const y = [0, 0, 0];
    const T = [0, 0, 0];
    for (let N = 0; N < Ms; N++) {
      const k = (N + 0.5) * h;
      const D = s.x * k;
      const q = s.y * k + n;
      const L = s.z * k;
      const O = Math.hypot(D, q, L);
      const G = Math.max(O - B, 0);
      const K = (D * g.x + q * g.y + L * g.z) / O;
      const ls = Math.exp(-G / ns) * h;
      const cs = Math.exp(-G / os) * h;
      d += ls * 0.5;
      M += cs * 0.5;
      const Z = this.extinctionJs(d + ws(G, K, ns), M + ws(G, K, os));
      const Vs = Qs(-0.08, 0.02, K);
      for (let $ = 0; $ < 3; $++) {
        const gs = Math.exp(-Z[$]) * Vs;
        y[$] += gs * ls;
        T[$] += gs * cs;
      }
      d += ls * 0.5;
      M += cs * 0.5;
    }
    const f = s.dot(g);
    const A = (3 / (Math.PI * 16)) * (1 + f * f);
    const w = this.forward.value;
    const r = w * w;
    const x =
      ((3 / (Math.PI * 8)) * (1 - r) * (1 + f * f)) /
      ((2 + r) * Math.pow(Math.max(1 + r - w * 2 * f, 0.0001), 1.5));
    const m = this.strength.value * Math.PI;
    const b = this.haze.value * vs;
    const V = this.rayleigh.value;
    t.setRGB(
      (y[0] * W[0] * V * A + T[0] * b * x) * m,
      (y[1] * W[1] * V * A + T[1] * b * x) * m,
      (y[2] * W[2] * V * A + T[2] * b * x) * m,
    );
    return this.byNightJs(t, Hs);
  }
  ambient(s = new es(), t = new es()) {
    const n = new F();
    const o = new es();
    s.setRGB(0, 0, 0);
    t.setRGB(0, 0, 0);
    let e = 0;
    let i = 0;
    for (let c = 0; c < 8; c++) {
      const p = (c / 8) * Math.PI * 2;
      for (const h of [0.03, 0.2, 0.5, 0.9]) {
        n.set(
          Math.cos(p) * Math.cos(h * 1.57),
          Math.sin(h * 1.57),
          Math.sin(p) * Math.cos(h * 1.57),
        );
        this.skyLight(n, o);
        s.add(o);
        e++;
        if (h < 0.25) {
          t.add(o);
          i++;
        }
      }
    }
    s.multiplyScalar(1 / e);
    t.multiplyScalar(1 / i);
    return {
      up: s,
      round: t,
    };
  }
  dispose() {
    this.dome.geometry.dispose();
    this.dome.material.dispose();
  }
}
function Qs(z, s, t) {
  const n = Math.min(1, Math.max(0, (t - z) / (s - z)));
  return n * n * (3 - n * 2);
}
class Pt {
  constructor(s, t = {}) {
    u(this, "density", l(9));
    u(this, "sun", l(new F(0.5, 0.3, 0.2).normalize()));
    u(this, "sunColour", l(new F(8, 6, 4)));
    u(this, "skyUp", l(new F(0.6, 0.8, 1.2)));
    u(this, "skyRound", l(new F(0.8, 0.8, 0.9)));
    u(this, "horizon", l(new F(1, 0.9, 0.8)));
    u(this, "airReach", l(160));
    u(this, "haze", l(0.035));
    u(this, "hazeForward", l(0.72));
    u(this, "hazeLobe", l(0.3));
    u(this, "fog", l(0));
    u(this, "fogBase", l(-3));
    u(this, "fogTop", l(1.5));
    u(this, "shafts", l(1));
    u(this, "age", l(0));
    u(this, "presence", l(1));
    u(this, "floor", l(-12));
    u(this, "crown", l(1));
    u(this, "settle", l(0));
    u(this, "lastViewProjection", l(new xt()));
    u(this, "fill", l(0));
    u(this, "selfShade", l(1));
    u(this, "warp", l(0.7));
    u(this, "frame", l(0));
    u(this, "noise", At());
    u(this, "noiseNode", vt(this.noise));
    u(this, "options");
    u(this, "disposed", false);
    u(this, "onReady", () => {});
    u(this, "boundsMin", l(new F(-10, -10, -10)));
    u(this, "boundsMax", l(new F(10, 10, 10)));
    this.field = s;
    this.options = {
      steps: 110,
      reach: 220,
      nearStep: 0.22,
      hazeCentre: new F(),
      hazeRadius: 10,
      grow: 0.02,
      fill: false,
      ...t,
    };
    this.fill.value = this.options.fill ? 1 : 0;
    Tt((n) => {
      if (this.disposed) {
        n.dispose();
        return;
      }
      this.noise.dispose();
      this.noise = n;
      this.noiseNode.value = n;
      this.onReady();
    });
  }
  setBounds(s, t) {
    this.boundsMin.value.copy(s);
    this.boundsMax.value.copy(t);
  }
  update(s) {
    this.age.value += s;
    this.frame.value = (this.frame.value + 1) % 4096;
  }
  read(s) {
    return this.noiseNode.sample(s).level(a(0));
  }
  cloudAt(s, t) {
    const n = a(0).toVar();
    const o = this.field(s, this.age);
    const { size: e, at: i, skin: c, thickness: p } = o;
    const h = o.cover.mul(this.presence);
    ts(h.greaterThan(0.001), () => {
      const g = i.div(e);
      const d = this.read(g.mul(0.23).add(v(0.13, 0.71, 0.37)))
        .r.sub(0.5)
        .mul(this.warp);
      const M = g.add(v(d, d.mul(0.5), d.negate()));
      const y = this.read(M);
      const T = this.read(M.mul(0.41).add(0.37)).r;
      const f = a(1).sub(y.g.mul(0.7).add(y.b.mul(0.3)));
      const A = y.r.mul(0.2).add(f.mul(0.42)).add(T.mul(0.38));
      const w = as(A.sub(0.3).div(0.4), 0, 1);
      const r = c ? E(1, w, c) : w;
      n.assign(as(r.sub(a(1).sub(h)).div(R(h, 0.001)), 0, 1));
      if (t) {
        ts(n.greaterThan(0).and(t.greaterThan(0.02)), () => {
          const x = this.read(g.mul(2.6).sub(v(0, this.age.mul(0.02), 0)));
          const b = x.g
            .mul(0.6)
            .add(x.b.mul(0.4))
            .mul(0.4)
            .mul(t)
            .mul(c ?? 1);
          n.assign(as(n.sub(b).div(a(1).sub(b)), 0, 1));
        });
      }
    });
    if (p) {
      return n.mul(p);
    } else {
      return n;
    }
  }
  towardsSun(s, t) {
    let n = a(0);
    let o = 0;
    for (const e of [0.12, 0.35, 0.8, 1.7, 3.4]) {
      n = n.add(this.cloudAt(s.add(this.sun.mul(t.mul(e))), null).mul(e - o));
      o = e;
    }
    return n.mul(t).mul(this.density).mul(0.5).mul(this.selfShade);
  }
  march(s, t, n, o = null) {
    const {
      steps: e,
      reach: i,
      nearStep: c,
      grow: p,
      hazeRadius: h,
    } = this.options;
    const g = l(this.options.hazeCentre);
    const d = l(t.position);
    const M = l(t.matrixWorld);
    const y = l(t.projectionMatrixInverse);
    is("near", "float", t);
    is("far", "float", t);
    const T = (f) => {
      if (!n || !n.shadow.map) {
        return a(1);
      }
      const w = l(n.shadow.matrix).mul(us(f, 1));
      const r = w.xyz.div(w.w);
      const x = v(r.x, r.y.oneMinus(), r.z);
      const m = x.x
        .greaterThan(0)
        .and(x.x.lessThan(1))
        .and(x.y.greaterThan(0))
        .and(x.y.lessThan(1))
        .and(x.z.lessThan(1));
      const b = wt(n.shadow.map.depthTexture, x.xy).compare(x.z).r;
      return J(m, b, a(1));
    };
    return ks(() => {
      const f = Gs();
      const A = s.load(U(Is.xy)).r;
      const w = Mt(f, A, y);
      const x = M.mul(us(w, 1)).xyz.sub(d);
      const m = Ts(x);
      const b = A.greaterThanEqual(0.99999);
      const V = J(b, a(1000000000), As(x));
      const N = (S) => J(S.abs().lessThan(0.00001), a(0.00001), S);
      const k = v(1).div(v(N(m.x), N(m.y), N(m.z)));
      const D = this.boundsMin.sub(d).mul(k);
      const q = this.boundsMax.sub(d).mul(k);
      const L = _(D, q);
      const O = R(D, q);
      const G = R(R(L.x, L.y), R(L.z, 0));
      const K = _(_(O.x, O.y), O.z);
      const ls = d.sub(g);
      const cs = st(
        ss(Is.x.add(Is.y.mul(2048))).add(this.frame.mul(0.61803399)),
      );
      const Z = _(_(V, K), i);
      const Vs = R(G, c * 4);
      const $ = Math.max(4, e - 8);
      const gs = ms(R(Z.div(Vs), 1), 1 / $)
        .sub(1)
        .mul(this.fill);
      const Ds = (S) => R(a(c).mul(S.sub(G).mul(p).add(1)), S.mul(gs));
      const hs = G.add(Ds(G).mul(cs)).toVar();
      const H = a(1).toVar();
      const Ss = v(0).toVar();
      const Es = Z.toVar();
      const fs = j(m, this.sun);
      const ps = (S, Q) => {
        const P = typeof S == "number" ? a(S) : S;
        return a(1)
          .sub(P.mul(P))
          .div(ms(R(a(1).add(P.mul(P)).sub(Q.mul(P).mul(2)), 0.0001), 1.5))
          .div(Math.PI * 4);
      };
      const Ns = (S) =>
        _(E(ps(S * 0.6, fs), ps(S * -0.25, fs), 0.3), 2.6).mul(Math.PI * 4);
      const nt = [
        {
          reach: 1,
          phase: Ns(1),
          weight: 1,
        },
        {
          reach: 0.35,
          phase: Ns(0.5),
          weight: 0.6,
        },
        {
          reach: 0.12,
          phase: Ns(0.25),
          weight: 0.36,
        },
      ];
      const ot = E(ps(0.2, fs), ps(this.hazeForward, fs), this.hazeLobe).mul(
        Math.PI * 4,
      );
      Xs(e, () => {
        ts(hs.greaterThanEqual(Z).or(H.lessThan(0.01)), () => {
          zt();
        });
        const S = _(Ds(hs), Z.sub(hs));
        const Q = hs.add(S.mul(0.5));
        const P = d.add(m.mul(Q));
        const Ks = As(P.sub(g));
        const Ws = Ks.lessThan(h);
        const ut = a(1).sub(I(20, 45, Q));
        const Ps = this.cloudAt(P, ut).mul(I(0.5, 4, Q));
        const Bs = J(Ws, T(P), a(1));
        ts(Ps.greaterThan(0.002), () => {
          const { size: Cs } = this.field(P, this.age);
          const bs = this.towardsSun(P, Cs);
          let rs = a(0);
          for (const Ls of nt) {
            rs = rs.add(C(bs.mul(-Ls.reach)).mul(Ls.phase).mul(Ls.weight));
          }
          const _s = C(bs.negate()).mul(Bs);
          const ys = this.sunColour.mul(rs).mul(Bs).mul(0.65);
          const qs = Ps.mul(0.6).add(a(1).sub(_s).mul(0.4));
          const it = I(this.floor, this.crown, P.y);
          const lt = E(this.skyRound.mul(0.55), this.skyUp, it)
            .mul(E(1, 0.45, qs))
            .mul(1.15);
          const ct = E(
            this.horizon,
            ys.add(lt),
            C(Q.div(this.airReach).negate()),
          );
          const js = a(1).sub(C(Ps.mul(this.density).mul(S).negate()));
          Ss.addAssign(ct.mul(js).mul(H));
          H.mulAssign(a(1).sub(js));
          ts(H.lessThan(0.8).and(Es.greaterThanEqual(Z)), () => {
            Es.assign(Q);
          });
        });
        ts(Ws, () => {
          const Cs = a(1).sub(I(h * 0.55, h, Ks));
          const bs = I(this.fogBase, this.fogBase.add(0.8), P.y).mul(
            a(1).sub(I(this.fogTop.sub(1.2), this.fogTop, P.y)),
          );
          const rs = this.read(
            P.mul(0.09).add(v(this.age.mul(0.004), 0.3, this.age.mul(0.002))),
          ).r;
          const _s = this.fog.mul(bs).mul(I(0.35, 0.7, rs));
          const ys = this.haze.add(_s).mul(Cs).mul(S);
          const qs = this.sunColour
            .mul(ot)
            .mul(Bs)
            .mul(this.shafts)
            .add(this.skyRound.mul(0.5));
          Ss.addAssign(qs.mul(ys).mul(H));
          H.mulAssign(C(ys.negate()));
        });
        hs.addAssign(S);
      });
      const Os = us(Ss, H);
      if (!o) {
        return Os;
      }
      const at = _(Es, _(V, As(ls)));
      const Fs = this.lastViewProjection.mul(us(d.add(m.mul(at)), 1));
      const Js = Fs.xy.div(Fs.w);
      const ds = Y(Js.x.mul(0.5).add(0.5), Js.y.mul(-0.5).add(0.5));
      const et = ds.x
        .greaterThan(0)
        .and(ds.x.lessThan(1))
        .and(ds.y.greaterThan(0))
        .and(ds.y.lessThan(1));
      return E(Os, o.sample(ds), J(et, this.settle, a(0)));
    })();
  }
  dispose() {
    this.disposed = true;
    this.noise.dispose();
  }
}
function Bt(z, s) {
  return ks(() => {
    const t = U(z.size(Rs(0)));
    const n = U(Is.xy).mul(2);
    let o = a(1);
    for (const [e, i] of [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ]) {
      const c = U(_(Y(n.add(U(e, i))), Y(t.sub(1))));
      for (let p = 0; p < Math.max(1, s); p++) {
        o = _(o, z.load(c).level(Rs(p)).r);
      }
    }
    return us(o, 0, 0, 1);
  })();
}
function Ct(z, s, t, n, o, e = false) {
  const i = is("near", "float", t);
  const c = is("far", "float", t);
  return ks(() => {
    const p = Gs();
    const h = n;
    const g = (m) => tt(m, i, c).negate();
    const d = o;
    const M = U(h).sub(1);
    const y = p.mul(h).sub(0.5);
    const T = y.floor();
    const f = y.sub(T);
    const A = us(0).toVar();
    const w = a(0).toVar();
    const r = a(0).toVar();
    const x = (m, b, V) => {
      const N = T.add(Y(m, b));
      const k = N.add(0.5).div(h);
      const D = g(s.load(U(as(N, Y(0), Y(M)))).r);
      const q = a(1).div(a(0.02).add(d.sub(D).abs().div(R(d, 0.1))));
      const L = V.mul(q).add(0.00001);
      A.addAssign(z.sample(k).mul(L));
      w.addAssign(L);
      r.assign(R(r, q));
    };
    for (const [m, b] of [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ]) {
      x(m, b, (m ? f.x : f.x.oneMinus()).mul(b ? f.y : f.y.oneMinus()));
    }
    if (e) {
      ts(r.lessThan(8), () => {
        for (let m = -1; m <= 2; m++) {
          for (let b = -1; b <= 2; b++) {
            if (b >= 0 && b <= 1 && m >= 0 && m <= 1) {
              continue;
            }
            const V = Y(b, m).sub(f);
            x(b, m, a(0.6).div(a(1).add(V.dot(V))));
          }
        }
      });
    }
    return A.div(w);
  })();
}
function _t(z, s, t) {
  const n = is("near", "float", t);
  const o = is("far", "float", t);
  const e = (r) => tt(r, n, o).negate();
  const i = Math.max(1, s);
  const c = z.size(Rs(0));
  const p = U(Gs().mul(Y(c)));
  const h = [];
  for (let r = 0; r < i; r++) {
    h.push(z.load(p).level(Rs(r)).r.toVar());
  }
  let g = h[0];
  let d = h[0];
  for (const r of h.slice(1)) {
    g = _(g, r);
    d = R(d, r);
  }
  const M = e(g).toVar();
  const y = e(d).toVar();
  const T = M.add(y).mul(0.5);
  const f = y.greaterThan(M.mul(1.06));
  let A = a(0);
  let w = a(0);
  for (const r of h) {
    const x = r.greaterThanEqual(0.99999);
    A = A.add(J(f.and(e(r).greaterThan(T)).or(x), a(1), a(0)));
    w = w.add(J(x, a(1), a(0)));
  }
  return {
    near: M,
    far: y,
    farShare: A.div(i).toVar(),
    skyShare: w.div(i).toVar(),
  };
}
export {
  Nt as A,
  Pt as C,
  os as M,
  Zs as O,
  ns as R,
  Ys as a,
  It as b,
  Rt as c,
  _t as d,
  Bt as n,
  Ct as u,
};
