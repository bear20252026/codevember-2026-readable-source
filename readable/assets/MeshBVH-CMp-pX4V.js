/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: MeshBVH-CMp-pX4V.js
 * Original SHA-256: 0db2e2968e0ba72536f522f45e41fa82da57511869d3fb238e3798466d5cf6fa
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/MeshBVH-CMp-pX4V.js.
 */
import "./three.module-DuJ7aB0h.js";
import {
  bg as G,
  aM as ct,
  be as jn,
  a6 as I,
  cA as nt,
  ba as Gn,
  aq as lt,
  ed as Bt,
  H as fe,
  ae as ue,
  ee as te,
  cE as pe,
  af as Ln,
} from "./codevember-DZnWM2p0.js";
const ne = 0;
const ye = 1;
const de = 2;
const mi = 0;
const hi = 1;
const Un = 2;
const xi = 3;
const sn = 1.25;
const Rn = 1;
const k = 32;
const F = k / 4;
const ee = 65535;
const Kt = Math.pow(2, -24);
const _n = Symbol("SKIP_GENERATION");
const ie = {
  strategy: ne,
  maxDepth: 40,
  targetLeafSize: 10,
  useSharedArrayBuffer: false,
  setBoundingBox: true,
  onProgress: null,
  indirect: false,
  verbose: true,
  range: null,
  [_n]: false,
};
function C(s, t, n) {
  n.min.x = t[s];
  n.min.y = t[s + 1];
  n.min.z = t[s + 2];
  n.max.x = t[s + 3];
  n.max.y = t[s + 4];
  n.max.z = t[s + 5];
  return n;
}
function hn(s) {
  let t = -1;
  let n = -Infinity;
  for (let e = 0; e < 3; e++) {
    const i = s[e + 3] - s[e];
    if (i > n) {
      n = i;
      t = e;
    }
  }
  return t;
}
function Cn(s, t, n) {
  for (let e = 0; e < 3; e++) {
    const i = t[s + e * 2];
    const o = t[s + e * 2 + 1];
    const r = i - o;
    const l = i + o;
    if (r < n[e]) {
      n[e] = r;
    }
    if (l > n[e + 3]) {
      n[e + 3] = l;
    }
  }
}
function rn(s) {
  const t = s[3] - s[0];
  const n = s[4] - s[1];
  const e = s[5] - s[2];
  return (t * n + n * e + e * t) * 2;
}
function V(s, t) {
  return t[s + 15] === ee;
}
function q(s, t) {
  return t[s + 6];
}
function $(s, t) {
  return t[s + 14];
}
function N(s) {
  return s + F;
}
function H(s, t) {
  const n = t[s + 6];
  return s + n * F;
}
function bn(s, t) {
  return t[s + 7];
}
function on(s, t, n, e, i) {
  let o = Infinity;
  let r = Infinity;
  let l = Infinity;
  let c = -Infinity;
  let y = -Infinity;
  let u = -Infinity;
  let f = Infinity;
  let a = Infinity;
  let p = Infinity;
  let w = -Infinity;
  let g = -Infinity;
  let A = -Infinity;
  const P = s.offset || 0;
  for (let d = (t - P) * 6, h = (t + n - P) * 6; d < h; d += 6) {
    const m = s[d + 0];
    const x = s[d + 1];
    const b = m - x;
    const S = m + x;
    if (b < o) {
      o = b;
    }
    if (S > c) {
      c = S;
    }
    if (m < f) {
      f = m;
    }
    if (m > w) {
      w = m;
    }
    const _ = s[d + 2];
    const M = s[d + 3];
    const B = _ - M;
    const v = _ + M;
    if (B < r) {
      r = B;
    }
    if (v > y) {
      y = v;
    }
    if (_ < a) {
      a = _;
    }
    if (_ > g) {
      g = _;
    }
    const T = s[d + 4];
    const z = s[d + 5];
    const E = T - z;
    const L = T + z;
    if (E < l) {
      l = E;
    }
    if (L > u) {
      u = L;
    }
    if (T < p) {
      p = T;
    }
    if (T > A) {
      A = T;
    }
  }
  e[0] = o;
  e[1] = r;
  e[2] = l;
  e[3] = c;
  e[4] = y;
  e[5] = u;
  i[0] = f;
  i[1] = a;
  i[2] = p;
  i[3] = w;
  i[4] = g;
  i[5] = A;
}
const j = 8;
const Mn = 8;
const cn = new Int32Array(j);
const J = new Float32Array(j * 6);
const yt = new Float32Array(j * 6);
const W = new Float32Array(6);
const Rt = new Float32Array(6);
const st = new Int32Array(Mn);
const Vn = new Float32Array(Mn * 6);
function me(s, t, n, e) {
  for (let i = 0; i < 3; i++) {
    const o = t[s + i * 2];
    const r = t[s + i * 2 + 1];
    const l = o - r;
    const c = o + r;
    if (l < n[e + i]) {
      n[e + i] = l;
    }
    if (c > n[e + i + 3]) {
      n[e + i + 3] = c;
    }
  }
}
function Fn(s, t) {
  const n = s[t + 3] - s[t];
  const e = s[t + 4] - s[t + 1];
  const i = s[t + 5] - s[t + 2];
  return (n * e + e * i + i * n) * 2;
}
function he(s, t, n, e, i, o) {
  let r = -1;
  let l = 0;
  if (o === ne) {
    r = hn(t);
    if (r !== -1) {
      l = (t[r] + t[r + 3]) / 2;
    }
  } else if (o === ye) {
    r = hn(s);
    if (r !== -1) {
      l = xe(n, e, i, r);
    }
  } else if (o === de) {
    const c = rn(s);
    let y = sn * i;
    const u = n.offset || 0;
    const f = (e - u) * 6;
    const a = (e + i - u) * 6;
    for (let p = 0; p < 3; p++) {
      const w = t[p];
      const P = (t[p + 3] - w) / j;
      if (i < Mn) {
        for (let d = 0; d < i; d++) {
          const h = f + d * 6;
          const m = n[h + p * 2];
          let x = d;
          while (x > 0 && n[st[x - 1] + p * 2] > m) {
            st[x] = st[x - 1];
            x--;
          }
          st[x] = h;
        }
        for (let d = 0; d < 3; d++) {
          W[d] = Infinity;
          W[d + 3] = -Infinity;
          Rt[d] = Infinity;
          Rt[d + 3] = -Infinity;
        }
        for (let d = i - 1; d >= 0; d--) {
          Cn(st[d], n, Rt);
          Vn.set(Rt, d * 6);
        }
        for (let d = 0; d < i - 1; d++) {
          Cn(st[d], n, W);
          const h = n[st[d + 1] + p * 2];
          if (n[st[d] + p * 2] === h) {
            continue;
          }
          const m = d + 1;
          const x = i - m;
          const b = rn(W) / c;
          const S = Fn(Vn, m * 6) / c;
          const _ = Rn + sn * (b * m + S * x);
          if (_ < y) {
            r = p;
            y = _;
            l = h;
          }
        }
      } else {
        for (let m = 0; m < j; m++) {
          cn[m] = 0;
          for (let x = 0; x < 3; x++) {
            J[m * 6 + x] = Infinity;
            J[m * 6 + x + 3] = -Infinity;
          }
        }
        for (let m = f; m < a; m += 6) {
          let S = ~~((n[m + p * 2] - w) / P);
          if (S >= j) {
            S = j - 1;
          }
          cn[S]++;
          me(m, n, J, S * 6);
        }
        const d = (j - 1) * 6;
        for (let m = 0; m < 6; m++) {
          yt[d + m] = J[d + m];
        }
        for (let m = j - 2; m >= 0; m--) {
          const x = m * 6;
          const b = x + 6;
          for (let S = 0; S < 3; S++) {
            yt[x + S] = Math.min(J[x + S], yt[b + S]);
            yt[x + S + 3] = Math.max(J[x + S + 3], yt[b + S + 3]);
          }
        }
        let h = 0;
        for (let m = 0; m < j - 1; m++) {
          const x = m * 6;
          const b = cn[m];
          if (b !== 0) {
            for (let v = 0; v < 3; v++) {
              if (h === 0) {
                W[v] = J[x + v];
                W[v + 3] = J[x + v + 3];
              } else {
                W[v] = Math.min(W[v], J[x + v]);
                W[v + 3] = Math.max(W[v + 3], J[x + v + 3]);
              }
            }
          }
          h += b;
          let S = 0;
          let _ = 0;
          if (h !== 0) {
            S = rn(W) / c;
          }
          const M = i - h;
          if (M !== 0) {
            _ = Fn(yt, x + 6) / c;
          }
          const B = Rn + sn * (S * h + _ * M);
          if (B < y) {
            r = p;
            y = B;
            l = w + P + m * P;
          }
        }
      }
    }
  } else {
    console.warn(`BVH: Invalid build strategy value ${o} used.`);
  }
  return {
    axis: r,
    pos: l,
  };
}
function xe(s, t, n, e) {
  let i = 0;
  const o = s.offset;
  for (let r = t, l = t + n; r < l; r++) {
    i += s[(r - o) * 6 + e * 2];
  }
  return i / n;
}
function we(s, t, n, e, i, o) {
  let r = e;
  let l = e + i - 1;
  const c = o.pos;
  const y = o.axis * 2;
  const u = n.offset || 0;
  while (true) {
    while (r <= l && n[(r - u) * 6 + y] < c) {
      r++;
    }
    while (r <= l && n[(l - u) * 6 + y] >= c) {
      l--;
    }
    if (r < l) {
      for (let f = 0; f < t; f++) {
        let a = s[r * t + f];
        s[r * t + f] = s[l * t + f];
        s[l * t + f] = a;
      }
      for (let f = 0; f < 6; f++) {
        const a = r - u;
        const p = l - u;
        const w = n[a * 6 + f];
        n[a * 6 + f] = n[p * 6 + f];
        n[p * 6 + f] = w;
      }
      r++;
      l--;
    } else {
      return r;
    }
  }
}
const Ae = Math.pow(2, 32);
const dt = new Float32Array(6);
const Ct = new Float32Array(6);
function ge(s, t, n, e, i, o) {
  const {
    maxDepth: r,
    verbose: l,
    targetLeafSize: c,
    _strictLeafSize: y = Infinity,
    strategy: u,
    onProgress: f,
    useSharedArrayBuffer: a = false,
  } = i;
  const p = s.primitiveBuffer;
  const w = s.primitiveBufferStride;
  const g = a ? SharedArrayBuffer : ArrayBuffer;
  const A = new g(k * Math.max(1, Math.ceil(e) * 2 - 1));
  const P = new Float32Array(A);
  const d = new Uint32Array(A);
  const h = new Uint16Array(A);
  let m = 0;
  let x = false;
  on(t, n, e, dt, Ct);
  _(n, e, 0);
  return A.slice(0, m * k);
  function b(M) {
    if (f) {
      f((M - o.offset) / o.count);
    }
  }
  function S(M, B, v) {
    const T = M * 2;
    d[M + 6] = B;
    h[T + 14] = v;
    h[T + 15] = ee;
    b(B + v);
  }
  function _(M, B, v) {
    const T = m++;
    const z = T * F;
    P.set(dt, z);
    if (!x && v >= r) {
      x = true;
      if (l) {
        console.warn(
          `BVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`,
        );
      }
    }
    const E = B > y;
    if ((B <= c && !E) || v >= r) {
      S(z, M, B);
      return;
    }
    const L = he(dt, Ct, t, M, B, u);
    let R = L.axis === -1 ? -1 : we(p, w, t, M, B, L);
    if (L.axis === -1 || R === M || R === M + B) {
      if (!E) {
        S(z, M, B);
        return;
      }
      L.axis = Math.max(0, hn(dt));
      R = M + Math.max(1, Math.floor(B / 2));
    }
    d[z + 7] = L.axis;
    const it = R - M;
    on(t, M, it, dt, Ct);
    _(M, it, v + 1);
    const _t = m - T;
    if (_t > Ae) {
      throw new Error(
        "MeshBVH: Cannot store relative child node offset greater than 32 bits.",
      );
    }
    d[z + 6] = _t;
    const bt = B - it;
    on(t, R, bt, dt, Ct);
    _(R, bt, v + 1);
  }
}
function Pe(s, t) {
  const n = s.getRootRanges(t.range);
  const e = n[0];
  const i = n[n.length - 1];
  const o = {
    offset: e.offset,
    count: i.offset + i.count - e.offset,
  };
  const r = new Float32Array(o.count * 6);
  r.offset = o.offset;
  s.computePrimitiveBounds(o.offset, o.count, r);
  s._roots = n.map((l) => ge(s, r, l.offset, l.count, t, o));
}
class vn {
  constructor(t) {
    this._getNewPrimitive = t;
    this._primitives = [];
  }
  getPrimitive() {
    const t = this._primitives;
    if (t.length === 0) {
      return this._getNewPrimitive();
    } else {
      return t.pop();
    }
  }
  releasePrimitive(t) {
    this._primitives.push(t);
  }
}
class Te {
  constructor() {
    this.float32Array = null;
    this.uint16Array = null;
    this.uint32Array = null;
    const t = [];
    let n = null;
    this.setBuffer = (e) => {
      if (n) {
        t.push(n);
      }
      n = e;
      this.float32Array = new Float32Array(e);
      this.uint16Array = new Uint16Array(e);
      this.uint32Array = new Uint32Array(e);
    };
    this.clearBuffer = () => {
      n = null;
      this.float32Array = null;
      this.uint16Array = null;
      this.uint32Array = null;
      if (t.length !== 0) {
        this.setBuffer(t.pop());
      }
    };
  }
}
const U = new Te();
let ot;
let St;
const mt = [];
const Vt = new vn(() => new G());
function Be(s, t, n, e, i, o) {
  ot = Vt.getPrimitive();
  St = Vt.getPrimitive();
  mt.push(ot, St);
  U.setBuffer(s._roots[t]);
  const r = xn(0, s.geometry, n, e, i, o);
  U.clearBuffer();
  Vt.releasePrimitive(ot);
  Vt.releasePrimitive(St);
  mt.pop();
  mt.pop();
  const l = mt.length;
  if (l > 0) {
    St = mt[l - 1];
    ot = mt[l - 2];
  }
  return r;
}
function xn(s, t, n, e, i = null, o = 0, r = 0) {
  const { float32Array: l, uint16Array: c, uint32Array: y } = U;
  let u = s * 2;
  if (V(u, c)) {
    const a = q(s, y);
    const p = $(u, c);
    C(s, l, ot);
    return e(a, p, false, r, o + s / F, ot);
  } else {
    let B = function (T) {
      const { uint16Array: z, uint32Array: E } = U;
      let L = T * 2;
      while (!V(L, z)) {
        T = N(T);
        L = T * 2;
      }
      return q(T, E);
    };
    let v = function (T) {
      const { uint16Array: z, uint32Array: E } = U;
      let L = T * 2;
      while (!V(L, z)) {
        T = H(T, E);
        L = T * 2;
      }
      return q(T, E) + $(L, z);
    };
    const a = N(s);
    const p = H(s, y);
    let w = a;
    let g = p;
    let A;
    let P;
    let d;
    let h;
    if (
      i &&
      ((d = ot),
      (h = St),
      C(w, l, d),
      C(g, l, h),
      (A = i(d)),
      (P = i(h)),
      P < A)
    ) {
      w = p;
      g = a;
      const T = A;
      A = P;
      P = T;
      d = h;
    }
    if (!d) {
      d = ot;
      C(w, l, d);
    }
    const m = V(w * 2, c);
    const x = n(d, m, A, r + 1, o + w / F);
    let b;
    if (x === Un) {
      const T = B(w);
      const E = v(w) - T;
      b = e(T, E, true, r + 1, o + w / F, d);
    } else {
      b = x && xn(w, t, n, e, i, o, r + 1);
    }
    if (b) {
      return true;
    }
    h = St;
    C(g, l, h);
    const S = V(g * 2, c);
    const _ = n(h, S, P, r + 1, o + g / F);
    let M;
    if (_ === Un) {
      const T = B(g);
      const E = v(g) - T;
      M = e(T, E, true, r + 1, o + g / F, h);
    } else {
      M = _ && xn(g, t, n, e, i, o, r + 1);
    }
    return !!M;
  }
}
const Ut = new U.constructor();
const Qt = new U.constructor();
const rt = new vn(() => new G());
const ht = new G();
const xt = new G();
const ln = new G();
const an = new G();
let fn = false;
function Se(s, t, n, e) {
  if (fn) {
    throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");
  }
  fn = true;
  const i = s._roots;
  const o = t._roots;
  let r;
  let l = 0;
  let c = 0;
  const y = new ct().copy(n).invert();
  for (let u = 0, f = i.length; u < f; u++) {
    Ut.setBuffer(i[u]);
    c = 0;
    const a = rt.getPrimitive();
    C(0, Ut.float32Array, a);
    a.applyMatrix4(y);
    for (
      let p = 0, w = o.length;
      p < w &&
      (Qt.setBuffer(o[p]),
      (r = K(0, 0, n, y, e, l, c, 0, 0, a)),
      Qt.clearBuffer(),
      (c += o[p].byteLength / k),
      !r);
      p++
    );
    rt.releasePrimitive(a);
    Ut.clearBuffer();
    l += i[u].byteLength / k;
    if (r) {
      break;
    }
  }
  fn = false;
  return r;
}
function K(s, t, n, e, i, o = 0, r = 0, l = 0, c = 0, y = null, u = false) {
  let f;
  let a;
  if (u) {
    f = Qt;
    a = Ut;
  } else {
    f = Ut;
    a = Qt;
  }
  const p = f.float32Array;
  const w = f.uint32Array;
  const g = f.uint16Array;
  const A = a.float32Array;
  const P = a.uint32Array;
  const d = a.uint16Array;
  const h = s * 2;
  const m = t * 2;
  const x = V(h, g);
  const b = V(m, d);
  let S = false;
  if (b && x) {
    if (u) {
      S = i(
        q(t, P),
        $(t * 2, d),
        q(s, w),
        $(s * 2, g),
        c,
        r + t / F,
        l,
        o + s / F,
      );
    } else {
      S = i(
        q(s, w),
        $(s * 2, g),
        q(t, P),
        $(t * 2, d),
        l,
        o + s / F,
        c,
        r + t / F,
      );
    }
  } else if (b) {
    const _ = rt.getPrimitive();
    C(t, A, _);
    _.applyMatrix4(n);
    const M = N(s);
    const B = H(s, w);
    C(M, p, ht);
    C(B, p, xt);
    const v = _.intersectsBox(ht);
    const T = _.intersectsBox(xt);
    S =
      (v && K(t, M, e, n, i, r, o, c, l + 1, _, !u)) ||
      (T && K(t, B, e, n, i, r, o, c, l + 1, _, !u));
    rt.releasePrimitive(_);
  } else {
    const _ = N(t);
    const M = H(t, P);
    C(_, A, ln);
    C(M, A, an);
    const B = y.intersectsBox(ln);
    const v = y.intersectsBox(an);
    if (B && v) {
      S =
        K(s, _, n, e, i, o, r, l, c + 1, y, u) ||
        K(s, M, n, e, i, o, r, l, c + 1, y, u);
    } else if (B) {
      if (x) {
        S = K(s, _, n, e, i, o, r, l, c + 1, y, u);
      } else {
        const T = rt.getPrimitive();
        T.copy(ln).applyMatrix4(n);
        const z = N(s);
        const E = H(s, w);
        C(z, p, ht);
        C(E, p, xt);
        const L = T.intersectsBox(ht);
        const R = T.intersectsBox(xt);
        S =
          (L && K(_, z, e, n, i, r, o, c, l + 1, T, !u)) ||
          (R && K(_, E, e, n, i, r, o, c, l + 1, T, !u));
        rt.releasePrimitive(T);
      }
    } else if (v) {
      if (x) {
        S = K(s, M, n, e, i, o, r, l, c + 1, y, u);
      } else {
        const T = rt.getPrimitive();
        T.copy(an).applyMatrix4(n);
        const z = N(s);
        const E = H(s, w);
        C(z, p, ht);
        C(E, p, xt);
        const L = T.intersectsBox(ht);
        const R = T.intersectsBox(xt);
        S =
          (L && K(M, z, e, n, i, r, o, c, l + 1, T, !u)) ||
          (R && K(M, E, e, n, i, r, o, c, l + 1, T, !u));
        rt.releasePrimitive(T);
      }
    }
  }
  return S;
}
const un = new (class {
  constructor() {
    let s = null;
    let t = null;
    let n = null;
    let e = false;
    this.root = null;
    this.buffer = null;
    this.uint32Array = null;
    this.uint16Array = null;
    this.setBVH = (o, r) => {
      if (e) {
        throw new Error(
          "BVHTraversalHelper: cannot call setBVH during an active traversal.",
        );
      }
      this.root = r;
      this.buffer = s = o._roots[r];
      this.uint16Array = n = new Uint16Array(s);
      this.uint32Array = t = new Uint32Array(s);
    };
    this.reset = () => {
      this.root = null;
      this.buffer = s = null;
      this.uint16Array = n = null;
      this.uint32Array = t = null;
    };
    this.getRangeStart = (o) => {
      let r = o * 2;
      while (!V(r, n)) {
        o = N(o);
        r = o * 2;
      }
      return q(o, t);
    };
    this.getRangeEnd = (o) => {
      let r = o * 2;
      while (!V(r, n)) {
        o = H(o, t);
        r = o * 2;
      }
      return q(o, t) + $(r, n);
    };
    const i = (o, r, l) => {
      const c = r * 2;
      const y = V(c, n);
      if (!o(l, y, r) && !y) {
        const f = N(r);
        const a = H(r, t);
        i(o, f, l + 1);
        i(o, a, l + 1);
      }
    };
    this.traverseBuffer = (o) => {
      if (e) {
        throw new Error(
          "BVHTraversalHelper: cannot start a traversal during an active traversal.",
        );
      }
      e = true;
      try {
        i(o, 0, 0);
      } finally {
        e = false;
      }
    };
    this.traverse = (o) => {
      this.traverseBuffer((r, l, c) => {
        if (l) {
          const y = c * 2;
          const u = t[c + 6];
          const f = n[y + 14];
          return o(r, l, new Float32Array(s, c * 4, 6), u, f);
        } else {
          const y = bn(c, t);
          return o(r, l, new Float32Array(s, c * 4, 6), y);
        }
      });
    };
  }
})();
const Dn = new G();
const wt = new Float32Array(6);
class _e {
  constructor() {
    this._roots = null;
    this.primitiveBuffer = null;
    this.primitiveBufferStride = null;
  }
  init(t) {
    t = {
      ...ie,
      ...t,
    };
    if ("maxLeafSize" in t) {
      console.warn(
        'BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.',
      );
      t = {
        ...t,
        targetLeafSize: t.maxLeafSize,
      };
    }
    Pe(this, t);
  }
  getRootRanges() {
    throw new Error("BVH: getRootRanges() not implemented");
  }
  writePrimitiveBounds() {
    throw new Error("BVH: writePrimitiveBounds() not implemented");
  }
  writePrimitiveRangeBounds(t, n, e, i) {
    let o = Infinity;
    let r = Infinity;
    let l = Infinity;
    let c = -Infinity;
    let y = -Infinity;
    let u = -Infinity;
    for (let f = t, a = t + n; f < a; f++) {
      this.writePrimitiveBounds(f, wt, 0);
      const [p, w, g, A, P, d] = wt;
      if (p < o) {
        o = p;
      }
      if (A > c) {
        c = A;
      }
      if (w < r) {
        r = w;
      }
      if (P > y) {
        y = P;
      }
      if (g < l) {
        l = g;
      }
      if (d > u) {
        u = d;
      }
    }
    e[i + 0] = o;
    e[i + 1] = r;
    e[i + 2] = l;
    e[i + 3] = c;
    e[i + 4] = y;
    e[i + 5] = u;
    return e;
  }
  computePrimitiveBounds(t, n, e) {
    const i = e.offset || 0;
    for (let o = t, r = t + n; o < r; o++) {
      this.writePrimitiveBounds(o, wt, 0);
      const [l, c, y, u, f, a] = wt;
      const p = (l + u) / 2;
      const w = (c + f) / 2;
      const g = (y + a) / 2;
      const A = (u - l) / 2;
      const P = (f - c) / 2;
      const d = (a - y) / 2;
      const h = (o - i) * 6;
      e[h + 0] = p;
      e[h + 1] = A + (Math.abs(p) + A) * Kt;
      e[h + 2] = w;
      e[h + 3] = P + (Math.abs(w) + P) * Kt;
      e[h + 4] = g;
      e[h + 5] = d + (Math.abs(g) + d) * Kt;
    }
    return e;
  }
  shiftPrimitiveOffsets(t) {
    const n = this._indirectBuffer;
    if (n) {
      for (let e = 0, i = n.length; e < i; e++) {
        n[e] += t;
      }
    } else {
      const e = this._roots;
      for (let i = 0; i < e.length; i++) {
        const o = e[i];
        const r = new Uint32Array(o);
        const l = new Uint16Array(o);
        const c = o.byteLength / k;
        for (let y = 0; y < c; y++) {
          const u = F * y;
          const f = u * 2;
          if (V(f, l)) {
            r[u + 6] += t;
          }
        }
      }
    }
  }
  traverse(t, n = 0) {
    un.setBVH(this, n);
    un.traverse(t);
    un.reset();
  }
  refit() {
    const t = this._roots;
    for (let n = 0, e = t.length; n < e; n++) {
      const i = t[n];
      const o = new Uint32Array(i);
      const r = new Uint16Array(i);
      const l = new Float32Array(i);
      const c = i.byteLength / k;
      for (let y = c - 1; y >= 0; y--) {
        const u = y * F;
        const f = u * 2;
        if (V(f, r)) {
          const p = q(u, o);
          const w = $(f, r);
          this.writePrimitiveRangeBounds(p, w, wt, 0);
          l.set(wt, u);
        } else {
          const p = N(u);
          const w = H(u, o);
          for (let g = 0; g < 3; g++) {
            const A = l[p + g];
            const P = l[p + g + 3];
            const d = l[w + g];
            const h = l[w + g + 3];
            l[u + g] = A < d ? A : d;
            l[u + g + 3] = P > h ? P : h;
          }
        }
      }
    }
  }
  getBoundingBox(t) {
    t.makeEmpty();
    this._roots.forEach((e) => {
      C(0, new Float32Array(e), Dn);
      t.union(Dn);
    });
    return t;
  }
  shapecast(t) {
    let {
      boundsTraverseOrder: n,
      intersectsBounds: e,
      intersectsRange: i,
      intersectsPrimitive: o,
      scratchPrimitive: r,
      iterate: l,
    } = t;
    if (i && o) {
      const f = i;
      i = (a, p, w, g, A) =>
        f(a, p, w, g, A) ? true : l(a, p, this, o, w, g, r);
    } else if (!i) {
      if (o) {
        i = (f, a, p, w) => l(f, a, this, o, p, w, r);
      } else {
        i = (f, a, p) => p;
      }
    }
    let c = false;
    let y = 0;
    const u = this._roots;
    for (let f = 0, a = u.length; f < a; f++) {
      const p = u[f];
      c = Be(this, f, e, i, n, y);
      if (c) {
        break;
      }
      y += p.byteLength / k;
    }
    return c;
  }
  bvhcast(t, n, e) {
    let { intersectsRanges: i } = e;
    return Se(this, t, n, i);
  }
}
function be() {
  return typeof SharedArrayBuffer !== "undefined";
}
function zn(s) {
  if (s.index) {
    return s.index.count;
  } else {
    return s.attributes.position.count;
  }
}
function Jt(s) {
  return zn(s) / 3;
}
function Me(s, t = ArrayBuffer) {
  if (s > 65535) {
    return new Uint32Array(new t(s * 4));
  } else {
    return new Uint16Array(new t(s * 2));
  }
}
function ve(s, t) {
  if (!s.index) {
    const n = s.attributes.position.count;
    const e = t.useSharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer;
    const i = Me(n, e);
    s.setIndex(new jn(i, 1));
    for (let o = 0; o < n; o++) {
      i[o] = o;
    }
  }
}
function ze(s, t, n) {
  const e = zn(s) / n;
  const i = t || s.drawRange;
  const o = i.start / n;
  const r = (i.start + i.count) / n;
  const l = Math.max(0, o);
  const c = Math.min(e, r) - l;
  return {
    offset: Math.floor(l),
    count: Math.floor(c),
  };
}
function Ee(s, t) {
  return s.groups.map((n) => ({
    offset: n.start / t,
    count: n.count / t,
  }));
}
function Nn(s, t, n) {
  const e = ze(s, t, n);
  const i = Ee(s, n);
  if (!i.length) {
    return [e];
  }
  const o = [];
  const r = e.offset;
  const l = e.offset + e.count;
  const c = zn(s) / n;
  const y = [];
  for (const a of i) {
    const { offset: p, count: w } = a;
    const g = p;
    const A = isFinite(w) ? w : c - p;
    const P = p + A;
    if (g < l && P > r) {
      y.push({
        pos: Math.max(r, g),
        isStart: true,
      });
      y.push({
        pos: Math.min(l, P),
        isStart: false,
      });
    }
  }
  y.sort((a, p) =>
    a.pos !== p.pos ? a.pos - p.pos : a.type === "end" ? -1 : 1,
  );
  let u = 0;
  let f = null;
  for (const a of y) {
    const p = a.pos;
    if (u !== 0 && p !== f) {
      o.push({
        offset: f,
        count: p - f,
      });
    }
    u += a.isStart ? 1 : -1;
    f = p;
  }
  return o;
}
function Ie(s, t) {
  const n = s[s.length - 1];
  const e = n.offset + n.count > 65536;
  const i = s.reduce((y, u) => y + u.count, 0);
  const o = e ? 4 : 2;
  const r = t ? new SharedArrayBuffer(i * o) : new ArrayBuffer(i * o);
  const l = e ? new Uint32Array(r) : new Uint16Array(r);
  let c = 0;
  for (let y = 0; y < s.length; y++) {
    const { offset: u, count: f } = s[y];
    for (let a = 0; a < f; a++) {
      l[c + a] = u + a;
    }
    c += f;
  }
  return l;
}
class Le extends _e {
  get indirect() {
    return !!this._indirectBuffer;
  }
  get primitiveStride() {
    return null;
  }
  get primitiveBufferStride() {
    if (this.indirect) {
      return 1;
    } else {
      return this.primitiveStride;
    }
  }
  set primitiveBufferStride(t) {}
  get primitiveBuffer() {
    if (this.indirect) {
      return this._indirectBuffer;
    } else {
      return this.geometry.index.array;
    }
  }
  set primitiveBuffer(t) {}
  constructor(t, n = {}) {
    if (t.isBufferGeometry) {
      if (t.index && t.index.isInterleavedBufferAttribute) {
        throw new Error(
          "BVH: InterleavedBufferAttribute is not supported for the index attribute.",
        );
      }
    } else {
      throw new Error("BVH: Only BufferGeometries are supported.");
    }
    if (n.useSharedArrayBuffer && !be()) {
      throw new Error("BVH: SharedArrayBuffer is not available.");
    }
    super();
    this.geometry = t;
    this.resolvePrimitiveIndex = n.indirect
      ? (e) => this._indirectBuffer[e]
      : (e) => e;
    this.primitiveBuffer = null;
    this.primitiveBufferStride = null;
    this._indirectBuffer = null;
    n = {
      ...ie,
      ...n,
    };
    if (!n[_n]) {
      this.init(n);
    }
  }
  init(t) {
    const { geometry: n, primitiveStride: e } = this;
    if (t.indirect) {
      const i = Nn(n, t.range, e);
      const o = Ie(i, t.useSharedArrayBuffer);
      this._indirectBuffer = o;
    } else {
      ve(n, t);
    }
    super.init(t);
    if (!n.boundingBox && t.setBoundingBox) {
      n.boundingBox = this.getBoundingBox(new G());
    }
  }
  getRootRanges(t) {
    if (this.indirect) {
      return [
        {
          offset: 0,
          count: this._indirectBuffer.length,
        },
      ];
    } else {
      return Nn(this.geometry, t, this.primitiveStride);
    }
  }
  raycastObject3D() {
    throw new Error("BVH: raycastObject3D() not implemented");
  }
}
class et {
  constructor() {
    this.min = Infinity;
    this.max = -Infinity;
  }
  setFromPointsField(t, n) {
    let e = Infinity;
    let i = -Infinity;
    for (let o = 0, r = t.length; o < r; o++) {
      const c = t[o][n];
      e = c < e ? c : e;
      i = c > i ? c : i;
    }
    this.min = e;
    this.max = i;
  }
  setFromPoints(t, n) {
    let e = Infinity;
    let i = -Infinity;
    for (let o = 0, r = n.length; o < r; o++) {
      const l = n[o];
      const c = t.dot(l);
      e = c < e ? c : e;
      i = c > i ? c : i;
    }
    this.min = e;
    this.max = i;
  }
  isSeparated(t) {
    return this.min > t.max || t.min > this.max;
  }
}
et.prototype.setFromBox = (function () {
  const s = new I();
  return function (n, e) {
    const i = e.min;
    const o = e.max;
    let r = Infinity;
    let l = -Infinity;
    for (let c = 0; c <= 1; c++) {
      for (let y = 0; y <= 1; y++) {
        for (let u = 0; u <= 1; u++) {
          s.x = i.x * c + o.x * (1 - c);
          s.y = i.y * y + o.y * (1 - y);
          s.z = i.z * u + o.z * (1 - u);
          const f = n.dot(s);
          r = Math.min(f, r);
          l = Math.max(f, l);
        }
      }
    }
    this.min = r;
    this.max = l;
  };
})();
const Ue = (function () {
  const s = new I();
  const t = new I();
  const n = new I();
  return function (i, o, r) {
    const l = i.start;
    const c = s;
    const y = o.start;
    const u = t;
    n.subVectors(l, y);
    s.subVectors(i.end, i.start);
    t.subVectors(o.end, o.start);
    const f = n.dot(u);
    const a = u.dot(c);
    const p = u.dot(u);
    const w = n.dot(c);
    const A = c.dot(c) * p - a * a;
    let P;
    let d;
    if (A !== 0) {
      P = (f * a - w * p) / A;
    } else {
      P = 0;
    }
    d = (f + P * a) / p;
    r.x = P;
    r.y = d;
  };
})();
const En = (function () {
  const s = new lt();
  const t = new I();
  const n = new I();
  return function (i, o, r, l) {
    Ue(i, o, s);
    let c = s.x;
    let y = s.y;
    if (c >= 0 && c <= 1 && y >= 0 && y <= 1) {
      i.at(c, r);
      o.at(y, l);
      return;
    } else if (c >= 0 && c <= 1) {
      if (y < 0) {
        o.at(0, l);
      } else {
        o.at(1, l);
      }
      i.closestPointToPoint(l, true, r);
      return;
    } else if (y >= 0 && y <= 1) {
      if (c < 0) {
        i.at(0, r);
      } else {
        i.at(1, r);
      }
      o.closestPointToPoint(r, true, l);
      return;
    } else {
      let u;
      if (c < 0) {
        u = i.start;
      } else {
        u = i.end;
      }
      let f;
      if (y < 0) {
        f = o.start;
      } else {
        f = o.end;
      }
      const a = t;
      const p = n;
      i.closestPointToPoint(f, true, t);
      o.closestPointToPoint(u, true, n);
      if (a.distanceToSquared(f) <= p.distanceToSquared(u)) {
        r.copy(a);
        l.copy(f);
        return;
      } else {
        r.copy(u);
        l.copy(p);
        return;
      }
    }
  };
})();
const Re = (function () {
  const s = new I();
  const t = new I();
  const n = new Gn();
  const e = new nt();
  return function (o, r) {
    const { radius: l, center: c } = o;
    const { a: y, b: u, c: f } = r;
    e.start = y;
    e.end = u;
    if (
      e.closestPointToPoint(c, true, s).distanceTo(c) <= l ||
      ((e.start = y),
      (e.end = f),
      e.closestPointToPoint(c, true, s).distanceTo(c) <= l) ||
      ((e.start = u),
      (e.end = f),
      e.closestPointToPoint(c, true, s).distanceTo(c) <= l)
    ) {
      return true;
    }
    const g = r.getPlane(n);
    if (Math.abs(g.distanceToPoint(c)) <= l) {
      const P = g.projectPoint(c, t);
      if (r.containsPoint(P)) {
        return true;
      }
    }
    return false;
  };
})();
const Ce = ["x", "y", "z"];
const tt = 1e-15;
const Hn = tt * tt;
function O(s) {
  return Math.abs(s) < tt;
}
class Q extends Bt {
  constructor(...t) {
    super(...t);
    this.isExtendedTriangle = true;
    this.satAxes = new Array(4).fill().map(() => new I());
    this.satBounds = new Array(4).fill().map(() => new et());
    this.points = [this.a, this.b, this.c];
    this.plane = new Gn();
    this.isDegenerateIntoSegment = false;
    this.isDegenerateIntoPoint = false;
    this.degenerateSegment = new nt();
    this.needsUpdate = true;
  }
  intersectsSphere(t) {
    return Re(t, this);
  }
  update() {
    const t = this.a;
    const n = this.b;
    const e = this.c;
    const i = this.points;
    const o = this.satAxes;
    const r = this.satBounds;
    const l = o[0];
    const c = r[0];
    this.getNormal(l);
    c.setFromPoints(l, i);
    const y = o[1];
    const u = r[1];
    y.subVectors(t, n);
    u.setFromPoints(y, i);
    const f = o[2];
    const a = r[2];
    f.subVectors(n, e);
    a.setFromPoints(f, i);
    const p = o[3];
    const w = r[3];
    p.subVectors(e, t);
    w.setFromPoints(p, i);
    const g = y.length();
    const A = f.length();
    const P = p.length();
    this.isDegenerateIntoPoint = false;
    this.isDegenerateIntoSegment = false;
    if (g < tt) {
      if (A < tt || P < tt) {
        this.isDegenerateIntoPoint = true;
      } else {
        this.isDegenerateIntoSegment = true;
        this.degenerateSegment.start.copy(t);
        this.degenerateSegment.end.copy(e);
      }
    } else if (A < tt) {
      if (P < tt) {
        this.isDegenerateIntoPoint = true;
      } else {
        this.isDegenerateIntoSegment = true;
        this.degenerateSegment.start.copy(n);
        this.degenerateSegment.end.copy(t);
      }
    } else if (P < tt) {
      this.isDegenerateIntoSegment = true;
      this.degenerateSegment.start.copy(e);
      this.degenerateSegment.end.copy(n);
    }
    this.plane.setFromNormalAndCoplanarPoint(l, t);
    this.needsUpdate = false;
  }
}
Q.prototype.closestPointToSegment = (function () {
  const s = new I();
  const t = new I();
  const n = new nt();
  return function (i, o = null, r = null) {
    if (this.needsUpdate) {
      this.update();
    }
    const { start: l, end: c } = i;
    const y = this.points;
    let u;
    let f = Infinity;
    const a = this.plane.distanceToPoint(l);
    const p = this.plane.distanceToPoint(c);
    if (
      a * p < 0 &&
      this.plane.intersectLine(i, s) !== null &&
      this.containsPoint(s)
    ) {
      if (o) {
        o.copy(s);
      }
      if (r) {
        r.copy(s);
      }
      return 0;
    }
    for (let w = 0; w < 3; w++) {
      const g = (w + 1) % 3;
      n.start.copy(y[w]);
      n.end.copy(y[g]);
      En(n, i, s, t);
      u = s.distanceToSquared(t);
      if (u < f) {
        f = u;
        if (o) {
          o.copy(s);
        }
        if (r) {
          r.copy(t);
        }
      }
    }
    this.closestPointToPoint(l, s);
    u = l.distanceToSquared(s);
    if (u < f) {
      f = u;
      if (o) {
        o.copy(s);
      }
      if (r) {
        r.copy(l);
      }
    }
    this.closestPointToPoint(c, s);
    u = c.distanceToSquared(s);
    if (u < f) {
      f = u;
      if (o) {
        o.copy(s);
      }
      if (r) {
        r.copy(c);
      }
    }
    return Math.sqrt(f);
  };
})();
Q.prototype.intersectsTriangle = (function () {
  const s = new Q();
  const t = new et();
  const n = new et();
  const e = new I();
  const i = new I();
  const o = new I();
  const r = new I();
  const l = new nt();
  const c = new nt();
  const y = new I();
  const u = new lt();
  const f = new lt();
  function a(h, m, x, b) {
    const S = e;
    if (!h.isDegenerateIntoPoint && !h.isDegenerateIntoSegment) {
      S.copy(h.plane.normal);
    } else {
      S.copy(m.plane.normal);
    }
    const _ = h.satBounds;
    const M = h.satAxes;
    for (let T = 1; T < 4; T++) {
      const z = _[T];
      const E = M[T];
      t.setFromPoints(E, m.points);
      if (
        z.isSeparated(t) ||
        (r.copy(S).cross(E),
        t.setFromPoints(r, h.points),
        n.setFromPoints(r, m.points),
        t.isSeparated(n))
      ) {
        return false;
      }
    }
    const B = m.satBounds;
    const v = m.satAxes;
    for (let T = 1; T < 4; T++) {
      const z = B[T];
      const E = v[T];
      t.setFromPoints(E, h.points);
      if (
        z.isSeparated(t) ||
        (r.crossVectors(S, E),
        t.setFromPoints(r, h.points),
        n.setFromPoints(r, m.points),
        t.isSeparated(n))
      ) {
        return false;
      }
    }
    if (x) {
      if (!b) {
        console.warn(
          "ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.",
        );
      }
      x.start.set(0, 0, 0);
      x.end.set(0, 0, 0);
    }
    return true;
  }
  function p(h, m, x, b, S, _, M, B, v, T, z) {
    let E = M / (M - B);
    T.x = b + (S - b) * E;
    z.start.subVectors(m, h).multiplyScalar(E).add(h);
    E = M / (M - v);
    T.y = b + (_ - b) * E;
    z.end.subVectors(x, h).multiplyScalar(E).add(h);
  }
  function w(h, m, x, b, S, _, M, B, v, T, z) {
    if (S > 0) {
      p(h.c, h.a, h.b, b, m, x, v, M, B, T, z);
    } else if (_ > 0) {
      p(h.b, h.a, h.c, x, m, b, B, M, v, T, z);
    } else if (B * v > 0 || M != 0) {
      p(h.a, h.b, h.c, m, x, b, M, B, v, T, z);
    } else if (B != 0) {
      p(h.b, h.a, h.c, x, m, b, B, M, v, T, z);
    } else if (v != 0) {
      p(h.c, h.a, h.b, b, m, x, v, M, B, T, z);
    } else {
      return true;
    }
    return false;
  }
  function g(h, m, x, b) {
    const S = m.degenerateSegment;
    const _ = h.plane.distanceToPoint(S.start);
    const M = h.plane.distanceToPoint(S.end);
    if (O(_)) {
      if (O(M)) {
        return a(h, m, x, b);
      } else {
        if (x) {
          x.start.copy(S.start);
          x.end.copy(S.start);
        }
        return h.containsPoint(S.start);
      }
    } else if (O(M)) {
      if (x) {
        x.start.copy(S.end);
        x.end.copy(S.end);
      }
      return h.containsPoint(S.end);
    } else if (h.plane.intersectLine(S, e) != null) {
      if (x) {
        x.start.copy(e);
        x.end.copy(e);
      }
      return h.containsPoint(e);
    } else {
      return false;
    }
  }
  function A(h, m, x) {
    const b = m.a;
    if (O(h.plane.distanceToPoint(b)) && h.containsPoint(b)) {
      if (x) {
        x.start.copy(b);
        x.end.copy(b);
      }
      return true;
    } else {
      return false;
    }
  }
  function P(h, m, x) {
    const b = h.degenerateSegment;
    const S = m.a;
    b.closestPointToPoint(S, true, e);
    if (S.distanceToSquared(e) < Hn) {
      if (x) {
        x.start.copy(S);
        x.end.copy(S);
      }
      return true;
    } else {
      return false;
    }
  }
  function d(h, m, x, b) {
    if (h.isDegenerateIntoSegment) {
      if (m.isDegenerateIntoSegment) {
        const S = h.degenerateSegment;
        const _ = m.degenerateSegment;
        const M = i;
        const B = o;
        S.delta(M);
        _.delta(B);
        const v = e.subVectors(_.start, S.start);
        const T = M.x * B.y - M.y * B.x;
        if (O(T)) {
          return false;
        }
        const z = (v.x * B.y - v.y * B.x) / T;
        const E = -(M.x * v.y - M.y * v.x) / T;
        if (z < 0 || z > 1 || E < 0 || E > 1) {
          return false;
        }
        const L = S.start.z + M.z * z;
        const R = _.start.z + B.z * E;
        if (O(L - R)) {
          if (x) {
            x.start.copy(S.start).addScaledVector(M, z);
            x.end.copy(S.start).addScaledVector(M, z);
          }
          return true;
        } else {
          return false;
        }
      } else if (m.isDegenerateIntoPoint) {
        return P(h, m, x);
      } else {
        return g(m, h, x, b);
      }
    } else {
      if (h.isDegenerateIntoPoint) {
        if (m.isDegenerateIntoPoint) {
          if (m.a.distanceToSquared(h.a) < Hn) {
            if (x) {
              x.start.copy(h.a);
              x.end.copy(h.a);
            }
            return true;
          } else {
            return false;
          }
        } else if (m.isDegenerateIntoSegment) {
          return P(m, h, x);
        } else {
          return A(m, h, x);
        }
      }
      if (m.isDegenerateIntoPoint) {
        return A(h, m, x);
      }
      if (m.isDegenerateIntoSegment) {
        return g(h, m, x, b);
      }
    }
  }
  return function (m, x = null, b = false) {
    if (this.needsUpdate) {
      this.update();
    }
    if (m.isExtendedTriangle) {
      if (m.needsUpdate) {
        m.update();
      }
    } else {
      s.copy(m);
      s.update();
      m = s;
    }
    const S = d(this, m, x, b);
    if (S !== undefined) {
      return S;
    }
    const _ = this.plane;
    const M = m.plane;
    let B = M.distanceToPoint(this.a);
    let v = M.distanceToPoint(this.b);
    let T = M.distanceToPoint(this.c);
    if (O(B)) {
      B = 0;
    }
    if (O(v)) {
      v = 0;
    }
    if (O(T)) {
      T = 0;
    }
    const z = B * v;
    const E = B * T;
    if (z > 0 && E > 0) {
      return false;
    }
    let L = _.distanceToPoint(m.a);
    let R = _.distanceToPoint(m.b);
    let it = _.distanceToPoint(m.c);
    if (O(L)) {
      L = 0;
    }
    if (O(R)) {
      R = 0;
    }
    if (O(it)) {
      it = 0;
    }
    const _t = L * R;
    const bt = L * it;
    if (_t > 0 && bt > 0) {
      return false;
    }
    i.copy(_.normal);
    o.copy(M.normal);
    const Gt = i.cross(o);
    let tn = 0;
    let nn = Math.abs(Gt.x);
    const In = Math.abs(Gt.y);
    if (In > nn) {
      nn = In;
      tn = 1;
    }
    if (Math.abs(Gt.z) > nn) {
      tn = 2;
    }
    const pt = Ce[tn];
    const se = this.a[pt];
    const re = this.b[pt];
    const oe = this.c[pt];
    const ce = m.a[pt];
    const le = m.b[pt];
    const ae = m.c[pt];
    if (w(this, se, re, oe, z, E, B, v, T, u, l)) {
      return a(this, m, x, b);
    }
    if (w(m, ce, le, ae, _t, bt, L, R, it, f, c)) {
      return a(this, m, x, b);
    }
    if (u.y < u.x) {
      const en = u.y;
      u.y = u.x;
      u.x = en;
      y.copy(l.start);
      l.start.copy(l.end);
      l.end.copy(y);
    }
    if (f.y < f.x) {
      const en = f.y;
      f.y = f.x;
      f.x = en;
      y.copy(c.start);
      c.start.copy(c.end);
      c.end.copy(y);
    }
    if (u.y < f.x || f.y < u.x) {
      return false;
    } else {
      if (x) {
        if (f.x > u.x) {
          x.start.copy(c.start);
        } else {
          x.start.copy(l.start);
        }
        if (f.y < u.y) {
          x.end.copy(c.end);
        } else {
          x.end.copy(l.end);
        }
      }
      return true;
    }
  };
})();
Q.prototype.distanceToPoint = (function () {
  const s = new I();
  return function (n) {
    this.closestPointToPoint(n, s);
    return n.distanceTo(s);
  };
})();
Q.prototype.distanceToTriangle = (function () {
  const s = new I();
  const t = new I();
  const n = ["a", "b", "c"];
  const e = new nt();
  const i = new nt();
  return function (r, l = null, c = null) {
    const y = l || c ? e : null;
    if (this.intersectsTriangle(r, y, true)) {
      if (l || c) {
        if (l) {
          y.getCenter(l);
        }
        if (c) {
          y.getCenter(c);
        }
      }
      return 0;
    }
    let u = Infinity;
    for (let f = 0; f < 3; f++) {
      let a;
      const p = n[f];
      const w = r[p];
      this.closestPointToPoint(w, s);
      a = w.distanceToSquared(s);
      if (a < u) {
        u = a;
        if (l) {
          l.copy(s);
        }
        if (c) {
          c.copy(w);
        }
      }
      const g = this[p];
      r.closestPointToPoint(g, s);
      a = g.distanceToSquared(s);
      if (a < u) {
        u = a;
        if (l) {
          l.copy(g);
        }
        if (c) {
          c.copy(s);
        }
      }
    }
    for (let f = 0; f < 3; f++) {
      const a = n[f];
      const p = n[(f + 1) % 3];
      e.set(this[a], this[p]);
      for (let w = 0; w < 3; w++) {
        const g = n[w];
        const A = n[(w + 1) % 3];
        i.set(r[g], r[A]);
        En(e, i, s, t);
        const P = s.distanceToSquared(t);
        if (P < u) {
          u = P;
          if (l) {
            l.copy(s);
          }
          if (c) {
            c.copy(t);
          }
        }
      }
    }
    return Math.sqrt(u);
  };
})();
class X {
  constructor(t, n, e) {
    this.isOrientedBox = true;
    this.min = new I();
    this.max = new I();
    this.matrix = new ct();
    this.invMatrix = new ct();
    this.points = new Array(8).fill().map(() => new I());
    this.satAxes = new Array(3).fill().map(() => new I());
    this.satBounds = new Array(3).fill().map(() => new et());
    this.alignedSatBounds = new Array(3).fill().map(() => new et());
    this.needsUpdate = false;
    if (t) {
      this.min.copy(t);
    }
    if (n) {
      this.max.copy(n);
    }
    if (e) {
      this.matrix.copy(e);
    }
  }
  set(t, n, e) {
    this.min.copy(t);
    this.max.copy(n);
    this.matrix.copy(e);
    this.needsUpdate = true;
  }
  copy(t) {
    this.min.copy(t.min);
    this.max.copy(t.max);
    this.matrix.copy(t.matrix);
    this.needsUpdate = true;
  }
}
X.prototype.update = (function () {
  return function () {
    const t = this.matrix;
    const n = this.min;
    const e = this.max;
    const i = this.points;
    for (let y = 0; y <= 1; y++) {
      for (let u = 0; u <= 1; u++) {
        for (let f = 0; f <= 1; f++) {
          const a = (y * 1) | (u * 2) | (f * 4);
          const p = i[a];
          p.x = y ? e.x : n.x;
          p.y = u ? e.y : n.y;
          p.z = f ? e.z : n.z;
          p.applyMatrix4(t);
        }
      }
    }
    const o = this.satBounds;
    const r = this.satAxes;
    const l = i[0];
    for (let y = 0; y < 3; y++) {
      const u = r[y];
      const f = o[y];
      const a = 1 << y;
      const p = i[a];
      u.subVectors(l, p);
      f.setFromPoints(u, i);
    }
    const c = this.alignedSatBounds;
    c[0].setFromPointsField(i, "x");
    c[1].setFromPointsField(i, "y");
    c[2].setFromPointsField(i, "z");
    this.invMatrix.copy(this.matrix).invert();
    this.needsUpdate = false;
  };
})();
X.prototype.intersectsBox = (function () {
  const s = new et();
  return function (n) {
    if (this.needsUpdate) {
      this.update();
    }
    const e = n.min;
    const i = n.max;
    const o = this.satBounds;
    const r = this.satAxes;
    const l = this.alignedSatBounds;
    s.min = e.x;
    s.max = i.x;
    if (
      l[0].isSeparated(s) ||
      ((s.min = e.y), (s.max = i.y), l[1].isSeparated(s)) ||
      ((s.min = e.z), (s.max = i.z), l[2].isSeparated(s))
    ) {
      return false;
    }
    for (let c = 0; c < 3; c++) {
      const y = r[c];
      const u = o[c];
      s.setFromBox(y, n);
      if (u.isSeparated(s)) {
        return false;
      }
    }
    return true;
  };
})();
X.prototype.intersectsTriangle = (function () {
  const s = new Q();
  const t = new Array(3);
  const n = new et();
  const e = new et();
  const i = new I();
  return function (r) {
    if (this.needsUpdate) {
      this.update();
    }
    if (r.isExtendedTriangle) {
      if (r.needsUpdate) {
        r.update();
      }
    } else {
      s.copy(r);
      s.update();
      r = s;
    }
    const l = this.satBounds;
    const c = this.satAxes;
    t[0] = r.a;
    t[1] = r.b;
    t[2] = r.c;
    for (let a = 0; a < 3; a++) {
      const p = l[a];
      const w = c[a];
      n.setFromPoints(w, t);
      if (p.isSeparated(n)) {
        return false;
      }
    }
    const y = r.satBounds;
    const u = r.satAxes;
    const f = this.points;
    for (let a = 0; a < 3; a++) {
      const p = y[a];
      const w = u[a];
      n.setFromPoints(w, f);
      if (p.isSeparated(n)) {
        return false;
      }
    }
    for (let a = 0; a < 3; a++) {
      const p = c[a];
      for (let w = 0; w < 4; w++) {
        const g = u[w];
        i.crossVectors(p, g);
        n.setFromPoints(i, t);
        e.setFromPoints(i, f);
        if (n.isSeparated(e)) {
          return false;
        }
      }
    }
    return true;
  };
})();
X.prototype.closestPointToPoint = (function () {
  return function (t, n) {
    if (this.needsUpdate) {
      this.update();
    }
    n.copy(t)
      .applyMatrix4(this.invMatrix)
      .clamp(this.min, this.max)
      .applyMatrix4(this.matrix);
    return n;
  };
})();
X.prototype.distanceToPoint = (function () {
  const s = new I();
  return function (n) {
    this.closestPointToPoint(n, s);
    return n.distanceTo(s);
  };
})();
X.prototype.distanceToBox = (function () {
  const s = ["x", "y", "z"];
  const t = new Array(12).fill().map(() => new nt());
  const n = new Array(12).fill().map(() => new nt());
  const e = new I();
  const i = new I();
  return function (r, l = 0, c = null, y = null) {
    if (this.needsUpdate) {
      this.update();
    }
    if (this.intersectsBox(r)) {
      if (c || y) {
        r.getCenter(i);
        this.closestPointToPoint(i, e);
        r.closestPointToPoint(e, i);
        if (c) {
          c.copy(e);
        }
        if (y) {
          y.copy(i);
        }
      }
      return 0;
    }
    const u = l * l;
    const f = r.min;
    const a = r.max;
    const p = this.points;
    let w = Infinity;
    for (let A = 0; A < 8; A++) {
      const P = p[A];
      i.copy(P).clamp(f, a);
      const d = P.distanceToSquared(i);
      if (d < w && ((w = d), c && c.copy(P), y && y.copy(i), d < u)) {
        return Math.sqrt(d);
      }
    }
    let g = 0;
    for (let A = 0; A < 3; A++) {
      for (let P = 0; P <= 1; P++) {
        for (let d = 0; d <= 1; d++) {
          const h = (A + 1) % 3;
          const m = (A + 2) % 3;
          const x = (P << h) | (d << m);
          const b = (1 << A) | (P << h) | (d << m);
          const S = p[x];
          const _ = p[b];
          t[g].set(S, _);
          const B = s[A];
          const v = s[h];
          const T = s[m];
          const z = n[g];
          const E = z.start;
          const L = z.end;
          E[B] = f[B];
          E[v] = P ? f[v] : a[v];
          E[T] = d ? f[T] : a[T];
          L[B] = a[B];
          L[v] = P ? f[v] : a[v];
          L[T] = d ? f[T] : a[T];
          g++;
        }
      }
    }
    for (let A = 0; A <= 1; A++) {
      for (let P = 0; P <= 1; P++) {
        for (let d = 0; d <= 1; d++) {
          i.x = A ? a.x : f.x;
          i.y = P ? a.y : f.y;
          i.z = d ? a.z : f.z;
          this.closestPointToPoint(i, e);
          const h = i.distanceToSquared(e);
          if (h < w && ((w = h), c && c.copy(e), y && y.copy(i), h < u)) {
            return Math.sqrt(h);
          }
        }
      }
    }
    for (let A = 0; A < 12; A++) {
      const P = t[A];
      for (let d = 0; d < 12; d++) {
        const h = n[d];
        En(P, h, e, i);
        const m = e.distanceToSquared(i);
        if (m < w && ((w = m), c && c.copy(e), y && y.copy(i), m < u)) {
          return Math.sqrt(m);
        }
      }
    }
    return Math.sqrt(w);
  };
})();
class Ve extends vn {
  constructor() {
    super(() => new Q());
  }
}
const Z = new Ve();
const Mt = new I();
const pn = new I();
function Fe(s, t, n = {}, e = 0, i = Infinity) {
  const o = e * e;
  const r = i * i;
  let l = Infinity;
  let c = null;
  s.shapecast({
    boundsTraverseOrder: (u) => {
      Mt.copy(t).clamp(u.min, u.max);
      return Mt.distanceToSquared(t);
    },
    intersectsBounds: (u, f, a) => a < l && a < r,
    intersectsTriangle: (u, f) => {
      u.closestPointToPoint(t, Mt);
      const a = t.distanceToSquared(Mt);
      if (a < l) {
        pn.copy(Mt);
        l = a;
        c = f;
      }
      return a < o;
    },
  });
  if (l === Infinity) {
    return null;
  }
  const y = Math.sqrt(l);
  if (n.point) {
    n.point.copy(pn);
  } else {
    n.point = pn.clone();
  }
  n.distance = y;
  n.faceIndex = c;
  return n;
}
const Ft = parseInt(te) >= 169;
const De = parseInt(te) <= 161;
const at = new I();
const ft = new I();
const ut = new I();
const Dt = new lt();
const Nt = new lt();
const Ht = new lt();
const qn = new I();
const $n = new I();
const Xn = new I();
const vt = new I();
function Ne(s, t, n, e, i, o, r, l) {
  let c;
  if (o === fe) {
    c = s.intersectTriangle(e, n, t, true, i);
  } else {
    c = s.intersectTriangle(t, n, e, o !== ue, i);
  }
  if (c === null) {
    return null;
  }
  const y = s.origin.distanceTo(i);
  if (y < r || y > l) {
    return null;
  } else {
    return {
      distance: y,
      point: i.clone(),
    };
  }
}
function kn(s, t, n, e, i, o, r, l, c, y, u) {
  at.fromBufferAttribute(t, o);
  ft.fromBufferAttribute(t, r);
  ut.fromBufferAttribute(t, l);
  const f = Ne(s, at, ft, ut, vt, c, y, u);
  if (f) {
    if (e) {
      Dt.fromBufferAttribute(e, o);
      Nt.fromBufferAttribute(e, r);
      Ht.fromBufferAttribute(e, l);
      f.uv = new lt();
      const p = Bt.getInterpolation(vt, at, ft, ut, Dt, Nt, Ht, f.uv);
      if (!Ft) {
        f.uv = p;
      }
    }
    if (i) {
      Dt.fromBufferAttribute(i, o);
      Nt.fromBufferAttribute(i, r);
      Ht.fromBufferAttribute(i, l);
      f.uv1 = new lt();
      const p = Bt.getInterpolation(vt, at, ft, ut, Dt, Nt, Ht, f.uv1);
      if (!Ft) {
        f.uv1 = p;
      }
      if (De) {
        f.uv2 = f.uv1;
      }
    }
    if (n) {
      qn.fromBufferAttribute(n, o);
      $n.fromBufferAttribute(n, r);
      Xn.fromBufferAttribute(n, l);
      f.normal = new I();
      const p = Bt.getInterpolation(vt, at, ft, ut, qn, $n, Xn, f.normal);
      if (f.normal.dot(s.direction) > 0) {
        f.normal.multiplyScalar(-1);
      }
      if (!Ft) {
        f.normal = p;
      }
    }
    const a = {
      a: o,
      b: r,
      c: l,
      normal: new I(),
      materialIndex: 0,
    };
    Bt.getNormal(at, ft, ut, a.normal);
    f.face = a;
    f.faceIndex = o;
    if (Ft) {
      const p = new I();
      Bt.getBarycoord(vt, at, ft, ut, p);
      f.barycoord = p;
    }
  }
  return f;
}
function On(s) {
  if (s && s.isMaterial) {
    return s.side;
  } else {
    return s;
  }
}
function jt(s, t, n, e, i, o, r) {
  const l = e * 3;
  let c = l + 0;
  let y = l + 1;
  let u = l + 2;
  const { index: f, groups: a } = s;
  if (s.index) {
    c = f.getX(c);
    y = f.getX(y);
    u = f.getX(u);
  }
  const { position: p, normal: w, uv: g, uv1: A } = s.attributes;
  if (Array.isArray(t)) {
    const P = e * 3;
    for (let d = 0, h = a.length; d < h; d++) {
      const { start: m, count: x, materialIndex: b } = a[d];
      if (P >= m && P < m + x) {
        const S = On(t[b]);
        const _ = kn(n, p, w, g, A, c, y, u, S, o, r);
        if (_) {
          _.faceIndex = e;
          _.face.materialIndex = b;
          if (i) {
            i.push(_);
          } else {
            return _;
          }
        }
      }
    }
  } else {
    const P = On(t);
    const d = kn(n, p, w, g, A, c, y, u, P, o, r);
    if (d) {
      d.faceIndex = e;
      d.face.materialIndex = 0;
      if (i) {
        i.push(d);
      } else {
        return d;
      }
    }
  }
  return null;
}
function D(s, t, n, e) {
  const i = s.a;
  const o = s.b;
  const r = s.c;
  let l = t;
  let c = t + 1;
  let y = t + 2;
  if (n) {
    l = n.getX(l);
    c = n.getX(c);
    y = n.getX(y);
  }
  i.x = e.getX(l);
  i.y = e.getY(l);
  i.z = e.getZ(l);
  o.x = e.getX(c);
  o.y = e.getY(c);
  o.z = e.getZ(c);
  r.x = e.getX(y);
  r.y = e.getY(y);
  r.z = e.getZ(y);
}
function He(s, t, n, e, i, o, r, l) {
  const { geometry: c, _indirectBuffer: y } = s;
  for (let u = e, f = e + i; u < f; u++) {
    jt(c, t, n, u, o, r, l);
  }
}
function qe(s, t, n, e, i, o, r) {
  const { geometry: l, _indirectBuffer: c } = s;
  let y = Infinity;
  let u = null;
  for (let f = e, a = e + i; f < a; f++) {
    let p;
    p = jt(l, t, n, f, null, o, r);
    if (p && p.distance < y) {
      u = p;
      y = p.distance;
    }
  }
  return u;
}
function $e(s, t, n, e, i, o, r) {
  const { geometry: l } = n;
  const { index: c } = l;
  const y = l.attributes.position;
  for (let u = s, f = t + s; u < f; u++) {
    let a;
    a = u;
    D(r, a * 3, c, y);
    r.needsUpdate = true;
    if (e(r, a, i, o)) {
      return true;
    }
  }
  return false;
}
function Xe(s, t = null) {
  if (t && Array.isArray(t)) {
    t = new Set(t);
  }
  const n = s.geometry;
  const e = n.index ? n.index.array : null;
  const i = n.attributes.position;
  let o;
  let r;
  let l;
  let c;
  let y = 0;
  const u = s._roots;
  for (let a = 0, p = u.length; a < p; a++) {
    o = u[a];
    r = new Uint32Array(o);
    l = new Uint16Array(o);
    c = new Float32Array(o);
    f(0, y);
    y += o.byteLength;
  }
  function f(a, p, w = false) {
    const g = a * 2;
    if (V(g, l)) {
      const A = q(a, r);
      const P = $(g, l);
      let d = Infinity;
      let h = Infinity;
      let m = Infinity;
      let x = -Infinity;
      let b = -Infinity;
      let S = -Infinity;
      for (let _ = A * 3, M = (A + P) * 3; _ < M; _++) {
        let B = e[_];
        const v = i.getX(B);
        const T = i.getY(B);
        const z = i.getZ(B);
        if (v < d) {
          d = v;
        }
        if (v > x) {
          x = v;
        }
        if (T < h) {
          h = T;
        }
        if (T > b) {
          b = T;
        }
        if (z < m) {
          m = z;
        }
        if (z > S) {
          S = z;
        }
      }
      if (
        c[a + 0] !== d ||
        c[a + 1] !== h ||
        c[a + 2] !== m ||
        c[a + 3] !== x ||
        c[a + 4] !== b ||
        c[a + 5] !== S
      ) {
        c[a + 0] = d;
        c[a + 1] = h;
        c[a + 2] = m;
        c[a + 3] = x;
        c[a + 4] = b;
        c[a + 5] = S;
        return true;
      } else {
        return false;
      }
    } else {
      const A = N(a);
      const P = H(a, r);
      let d = w;
      let h = false;
      let m = false;
      if (t) {
        if (!d) {
          const B = A / F + p / k;
          const v = P / F + p / k;
          h = t.has(B);
          m = t.has(v);
          d = !h && !m;
        }
      } else {
        h = true;
        m = true;
      }
      const x = d || h;
      const b = d || m;
      let S = false;
      if (x) {
        S = f(A, p, d);
      }
      let _ = false;
      if (b) {
        _ = f(P, p, d);
      }
      const M = S || _;
      if (M) {
        for (let B = 0; B < 3; B++) {
          const v = A + B;
          const T = P + B;
          const z = c[v];
          const E = c[v + 3];
          const L = c[T];
          const R = c[T + 3];
          c[a + B] = z < L ? z : L;
          c[a + B + 3] = E > R ? E : R;
        }
      }
      return M;
    }
  }
}
function Y(s, t, n, e, i) {
  let o;
  let r;
  let l;
  let c;
  let y;
  let u;
  const f = 1 / n.direction.x;
  const a = 1 / n.direction.y;
  const p = 1 / n.direction.z;
  const w = n.origin.x;
  const g = n.origin.y;
  const A = n.origin.z;
  let P = t[s];
  let d = t[s + 3];
  let h = t[s + 1];
  let m = t[s + 3 + 1];
  let x = t[s + 2];
  let b = t[s + 3 + 2];
  if (f >= 0) {
    o = (P - w) * f;
    r = (d - w) * f;
  } else {
    o = (d - w) * f;
    r = (P - w) * f;
  }
  if (a >= 0) {
    l = (h - g) * a;
    c = (m - g) * a;
  } else {
    l = (m - g) * a;
    c = (h - g) * a;
  }
  if (
    o > c ||
    l > r ||
    ((l > o || isNaN(o)) && (o = l),
    (c < r || isNaN(r)) && (r = c),
    p >= 0
      ? ((y = (x - A) * p), (u = (b - A) * p))
      : ((y = (b - A) * p), (u = (x - A) * p)),
    o > u || y > r)
  ) {
    return false;
  } else {
    if (y > o || o !== o) {
      o = y;
    }
    if (u < r || r !== r) {
      r = u;
    }
    return o <= i && r >= e;
  }
}
function ke(s, t, n, e, i, o, r, l) {
  const { geometry: c, _indirectBuffer: y } = s;
  for (let u = e, f = e + i; u < f; u++) {
    let a = y ? y[u] : u;
    jt(c, t, n, a, o, r, l);
  }
}
function Oe(s, t, n, e, i, o, r) {
  const { geometry: l, _indirectBuffer: c } = s;
  let y = Infinity;
  let u = null;
  for (let f = e, a = e + i; f < a; f++) {
    let p;
    p = jt(l, t, n, c ? c[f] : f, null, o, r);
    if (p && p.distance < y) {
      u = p;
      y = p.distance;
    }
  }
  return u;
}
function Ze(s, t, n, e, i, o, r) {
  const { geometry: l } = n;
  const { index: c } = l;
  const y = l.attributes.position;
  for (let u = s, f = t + s; u < f; u++) {
    let a;
    a = n.resolveTriangleIndex(u);
    D(r, a * 3, c, y);
    r.needsUpdate = true;
    if (e(r, a, i, o)) {
      return true;
    }
  }
  return false;
}
function Ye(s, t, n, e, i, o, r) {
  U.setBuffer(s._roots[t]);
  if (Y(0, U.float32Array, e, o, r)) {
    wn(0, s, n, e, i, o, r);
  }
  U.clearBuffer();
}
function wn(s, t, n, e, i, o, r) {
  const { float32Array: l, uint16Array: c, uint32Array: y } = U;
  const u = s * 2;
  if (V(u, c)) {
    const a = q(s, y);
    const p = $(u, c);
    He(t, n, e, a, p, i, o, r);
  } else {
    const a = N(s);
    if (Y(a, l, e, o, r)) {
      wn(a, t, n, e, i, o, r);
    }
    const p = H(s, y);
    if (Y(p, l, e, o, r)) {
      wn(p, t, n, e, i, o, r);
    }
  }
}
const We = ["x", "y", "z"];
function Ke(s, t, n, e, i, o) {
  U.setBuffer(s._roots[t]);
  let r = null;
  if (Y(0, U.float32Array, e, i, o)) {
    r = An(0, s, n, e, i, o);
  }
  U.clearBuffer();
  return r;
}
function An(s, t, n, e, i, o) {
  const { float32Array: r, uint16Array: l, uint32Array: c } = U;
  let y = s * 2;
  if (V(y, l)) {
    const f = q(s, c);
    const a = $(y, l);
    return qe(t, n, e, f, a, i, o);
  } else {
    const f = bn(s, c);
    const a = We[f];
    const w = e.direction[a] >= 0;
    let g;
    let A;
    if (w) {
      g = N(s);
      A = H(s, c);
    } else {
      g = H(s, c);
      A = N(s);
    }
    const d = Y(g, r, e, i, o) ? An(g, t, n, e, i, o) : null;
    if (d) {
      const x = d.point[a];
      if (w ? x <= r[A + f] : x >= r[A + f + 3]) {
        return d;
      }
    }
    const m = Y(A, r, e, i, o) ? An(A, t, n, e, i, o) : null;
    if (d && m) {
      if (d.distance <= m.distance) {
        return d;
      } else {
        return m;
      }
    } else {
      return d || m || null;
    }
  }
}
const qt = new G();
const At = new Q();
const gt = new Q();
const zt = new ct();
const Zn = new X();
const $t = new X();
function Qe(s, t, n, e) {
  U.setBuffer(s._roots[t]);
  const i = gn(0, s, n, e);
  U.clearBuffer();
  return i;
}
function gn(s, t, n, e, i = null) {
  const { float32Array: o, uint16Array: r, uint32Array: l } = U;
  let c = s * 2;
  if (i === null) {
    if (!n.boundingBox) {
      n.computeBoundingBox();
    }
    Zn.set(n.boundingBox.min, n.boundingBox.max, e);
    i = Zn;
  }
  if (V(c, r)) {
    const u = t.geometry;
    const f = u.index;
    const a = u.attributes.position;
    const p = n.index;
    const w = n.attributes.position;
    const g = q(s, l);
    const A = $(c, r);
    zt.copy(e).invert();
    if (n.boundsTree) {
      C(s, o, $t);
      $t.matrix.copy(zt);
      $t.needsUpdate = true;
      return n.boundsTree.shapecast({
        intersectsBounds: (d) => $t.intersectsBox(d),
        intersectsTriangle: (d) => {
          d.a.applyMatrix4(e);
          d.b.applyMatrix4(e);
          d.c.applyMatrix4(e);
          d.needsUpdate = true;
          for (let h = g * 3, m = (A + g) * 3; h < m; h += 3) {
            D(gt, h, f, a);
            gt.needsUpdate = true;
            if (d.intersectsTriangle(gt)) {
              return true;
            }
          }
          return false;
        },
      });
    }
    {
      const P = Jt(n);
      for (let d = g * 3, h = (A + g) * 3; d < h; d += 3) {
        D(At, d, f, a);
        At.a.applyMatrix4(zt);
        At.b.applyMatrix4(zt);
        At.c.applyMatrix4(zt);
        At.needsUpdate = true;
        for (let m = 0, x = P * 3; m < x; m += 3) {
          D(gt, m, p, w);
          gt.needsUpdate = true;
          if (At.intersectsTriangle(gt)) {
            return true;
          }
        }
      }
    }
  } else {
    const u = N(s);
    const f = H(s, l);
    C(u, o, qt);
    return (
      (!!i.intersectsBox(qt) && !!gn(u, t, n, e, i)) ||
      !!(C(f, o, qt), i.intersectsBox(qt) && gn(f, t, n, e, i))
    );
  }
}
const Xt = new ct();
const yn = new X();
const Et = new X();
const Je = new I();
const je = new I();
const Ge = new I();
const ti = new I();
function ni(s, t, n, e = {}, i = {}, o = 0, r = Infinity) {
  if (!t.boundingBox) {
    t.computeBoundingBox();
  }
  yn.set(t.boundingBox.min, t.boundingBox.max, n);
  yn.needsUpdate = true;
  const l = s.geometry;
  const c = l.attributes.position;
  const y = l.index;
  const u = t.attributes.position;
  const f = t.index;
  const a = Z.getPrimitive();
  const p = Z.getPrimitive();
  let w = Je;
  let g = je;
  let A = null;
  let P = null;
  if (i) {
    A = Ge;
    P = ti;
  }
  let d = Infinity;
  let h = null;
  let m = null;
  Xt.copy(n).invert();
  Et.matrix.copy(Xt);
  s.shapecast({
    boundsTraverseOrder: (x) => yn.distanceToBox(x),
    intersectsBounds: (x, b, S) =>
      S < d && S < r
        ? (b &&
            (Et.min.copy(x.min), Et.max.copy(x.max), (Et.needsUpdate = true)),
          true)
        : false,
    intersectsRange: (x, b) => {
      if (t.boundsTree) {
        return t.boundsTree.shapecast({
          boundsTraverseOrder: (_) => Et.distanceToBox(_),
          intersectsBounds: (_, M, B) => B < d && B < r,
          intersectsRange: (_, M) => {
            for (let B = _, v = _ + M; B < v; B++) {
              D(p, B * 3, f, u);
              p.a.applyMatrix4(n);
              p.b.applyMatrix4(n);
              p.c.applyMatrix4(n);
              p.needsUpdate = true;
              for (let T = x, z = x + b; T < z; T++) {
                D(a, T * 3, y, c);
                a.needsUpdate = true;
                const E = a.distanceToTriangle(p, w, A);
                if (E < d) {
                  g.copy(w);
                  if (P) {
                    P.copy(A);
                  }
                  d = E;
                  h = T;
                  m = B;
                }
                if (E < o) {
                  return true;
                }
              }
            }
          },
        });
      }
      {
        const S = Jt(t);
        for (let _ = 0, M = S; _ < M; _++) {
          D(p, _ * 3, f, u);
          p.a.applyMatrix4(n);
          p.b.applyMatrix4(n);
          p.c.applyMatrix4(n);
          p.needsUpdate = true;
          for (let B = x, v = x + b; B < v; B++) {
            D(a, B * 3, y, c);
            a.needsUpdate = true;
            const T = a.distanceToTriangle(p, w, A);
            if (T < d) {
              g.copy(w);
              if (P) {
                P.copy(A);
              }
              d = T;
              h = B;
              m = _;
            }
            if (T < o) {
              return true;
            }
          }
        }
      }
    },
  });
  Z.releasePrimitive(a);
  Z.releasePrimitive(p);
  if (d === Infinity) {
    return null;
  } else {
    if (e.point) {
      e.point.copy(g);
    } else {
      e.point = g.clone();
    }
    e.distance = d;
    e.faceIndex = h;
    if (i) {
      if (i.point) {
        i.point.copy(P);
      } else {
        i.point = P.clone();
      }
      i.point.applyMatrix4(Xt);
      g.applyMatrix4(Xt);
      i.distance = g.sub(i.point).length();
      i.faceIndex = m;
    }
    return e;
  }
}
function ei(s, t = null) {
  if (t && Array.isArray(t)) {
    t = new Set(t);
  }
  const n = s.geometry;
  const e = n.index ? n.index.array : null;
  const i = n.attributes.position;
  let o;
  let r;
  let l;
  let c;
  let y = 0;
  const u = s._roots;
  for (let a = 0, p = u.length; a < p; a++) {
    o = u[a];
    r = new Uint32Array(o);
    l = new Uint16Array(o);
    c = new Float32Array(o);
    f(0, y);
    y += o.byteLength;
  }
  function f(a, p, w = false) {
    const g = a * 2;
    if (V(g, l)) {
      const A = q(a, r);
      const P = $(g, l);
      let d = Infinity;
      let h = Infinity;
      let m = Infinity;
      let x = -Infinity;
      let b = -Infinity;
      let S = -Infinity;
      for (let _ = A, M = A + P; _ < M; _++) {
        const B = s.resolveTriangleIndex(_) * 3;
        for (let v = 0; v < 3; v++) {
          let T = B + v;
          T = e ? e[T] : T;
          const z = i.getX(T);
          const E = i.getY(T);
          const L = i.getZ(T);
          if (z < d) {
            d = z;
          }
          if (z > x) {
            x = z;
          }
          if (E < h) {
            h = E;
          }
          if (E > b) {
            b = E;
          }
          if (L < m) {
            m = L;
          }
          if (L > S) {
            S = L;
          }
        }
      }
      if (
        c[a + 0] !== d ||
        c[a + 1] !== h ||
        c[a + 2] !== m ||
        c[a + 3] !== x ||
        c[a + 4] !== b ||
        c[a + 5] !== S
      ) {
        c[a + 0] = d;
        c[a + 1] = h;
        c[a + 2] = m;
        c[a + 3] = x;
        c[a + 4] = b;
        c[a + 5] = S;
        return true;
      } else {
        return false;
      }
    } else {
      const A = N(a);
      const P = H(a, r);
      let d = w;
      let h = false;
      let m = false;
      if (t) {
        if (!d) {
          const B = A / F + p / k;
          const v = P / F + p / k;
          h = t.has(B);
          m = t.has(v);
          d = !h && !m;
        }
      } else {
        h = true;
        m = true;
      }
      const x = d || h;
      const b = d || m;
      let S = false;
      if (x) {
        S = f(A, p, d);
      }
      let _ = false;
      if (b) {
        _ = f(P, p, d);
      }
      const M = S || _;
      if (M) {
        for (let B = 0; B < 3; B++) {
          const v = A + B;
          const T = P + B;
          const z = c[v];
          const E = c[v + 3];
          const L = c[T];
          const R = c[T + 3];
          c[a + B] = z < L ? z : L;
          c[a + B + 3] = E > R ? E : R;
        }
      }
      return M;
    }
  }
}
function ii(s, t, n, e, i, o, r) {
  U.setBuffer(s._roots[t]);
  if (Y(0, U.float32Array, e, o, r)) {
    Pn(0, s, n, e, i, o, r);
  }
  U.clearBuffer();
}
function Pn(s, t, n, e, i, o, r) {
  const { float32Array: l, uint16Array: c, uint32Array: y } = U;
  const u = s * 2;
  if (V(u, c)) {
    const a = q(s, y);
    const p = $(u, c);
    ke(t, n, e, a, p, i, o, r);
  } else {
    const a = N(s);
    if (Y(a, l, e, o, r)) {
      Pn(a, t, n, e, i, o, r);
    }
    const p = H(s, y);
    if (Y(p, l, e, o, r)) {
      Pn(p, t, n, e, i, o, r);
    }
  }
}
const si = ["x", "y", "z"];
function ri(s, t, n, e, i, o) {
  U.setBuffer(s._roots[t]);
  let r = null;
  if (Y(0, U.float32Array, e, i, o)) {
    r = Tn(0, s, n, e, i, o);
  }
  U.clearBuffer();
  return r;
}
function Tn(s, t, n, e, i, o) {
  const { float32Array: r, uint16Array: l, uint32Array: c } = U;
  let y = s * 2;
  if (V(y, l)) {
    const f = q(s, c);
    const a = $(y, l);
    return Oe(t, n, e, f, a, i, o);
  } else {
    const f = bn(s, c);
    const a = si[f];
    const w = e.direction[a] >= 0;
    let g;
    let A;
    if (w) {
      g = N(s);
      A = H(s, c);
    } else {
      g = H(s, c);
      A = N(s);
    }
    const d = Y(g, r, e, i, o) ? Tn(g, t, n, e, i, o) : null;
    if (d) {
      const x = d.point[a];
      if (w ? x <= r[A + f] : x >= r[A + f + 3]) {
        return d;
      }
    }
    const m = Y(A, r, e, i, o) ? Tn(A, t, n, e, i, o) : null;
    if (d && m) {
      if (d.distance <= m.distance) {
        return d;
      } else {
        return m;
      }
    } else {
      return d || m || null;
    }
  }
}
const kt = new G();
const Pt = new Q();
const Tt = new Q();
const It = new ct();
const Yn = new X();
const Ot = new X();
function oi(s, t, n, e) {
  U.setBuffer(s._roots[t]);
  const i = Bn(0, s, n, e);
  U.clearBuffer();
  return i;
}
function Bn(s, t, n, e, i = null) {
  const { float32Array: o, uint16Array: r, uint32Array: l } = U;
  let c = s * 2;
  if (i === null) {
    if (!n.boundingBox) {
      n.computeBoundingBox();
    }
    Yn.set(n.boundingBox.min, n.boundingBox.max, e);
    i = Yn;
  }
  if (V(c, r)) {
    const u = t.geometry;
    const f = u.index;
    const a = u.attributes.position;
    const p = n.index;
    const w = n.attributes.position;
    const g = q(s, l);
    const A = $(c, r);
    It.copy(e).invert();
    if (n.boundsTree) {
      C(s, o, Ot);
      Ot.matrix.copy(It);
      Ot.needsUpdate = true;
      return n.boundsTree.shapecast({
        intersectsBounds: (d) => Ot.intersectsBox(d),
        intersectsTriangle: (d) => {
          d.a.applyMatrix4(e);
          d.b.applyMatrix4(e);
          d.c.applyMatrix4(e);
          d.needsUpdate = true;
          for (let h = g, m = A + g; h < m; h++) {
            D(Tt, t.resolveTriangleIndex(h) * 3, f, a);
            Tt.needsUpdate = true;
            if (d.intersectsTriangle(Tt)) {
              return true;
            }
          }
          return false;
        },
      });
    }
    {
      const P = Jt(n);
      for (let d = g, h = A + g; d < h; d++) {
        const m = t.resolveTriangleIndex(d);
        D(Pt, m * 3, f, a);
        Pt.a.applyMatrix4(It);
        Pt.b.applyMatrix4(It);
        Pt.c.applyMatrix4(It);
        Pt.needsUpdate = true;
        for (let x = 0, b = P * 3; x < b; x += 3) {
          D(Tt, x, p, w);
          Tt.needsUpdate = true;
          if (Pt.intersectsTriangle(Tt)) {
            return true;
          }
        }
      }
    }
  } else {
    const u = N(s);
    const f = H(s, l);
    C(u, o, kt);
    return (
      (!!i.intersectsBox(kt) && !!Bn(u, t, n, e, i)) ||
      !!(C(f, o, kt), i.intersectsBox(kt) && Bn(f, t, n, e, i))
    );
  }
}
const Zt = new ct();
const dn = new X();
const Lt = new X();
const ci = new I();
const li = new I();
const ai = new I();
const fi = new I();
function ui(s, t, n, e = {}, i = {}, o = 0, r = Infinity) {
  if (!t.boundingBox) {
    t.computeBoundingBox();
  }
  dn.set(t.boundingBox.min, t.boundingBox.max, n);
  dn.needsUpdate = true;
  const l = s.geometry;
  const c = l.attributes.position;
  const y = l.index;
  const u = t.attributes.position;
  const f = t.index;
  const a = Z.getPrimitive();
  const p = Z.getPrimitive();
  let w = ci;
  let g = li;
  let A = null;
  let P = null;
  if (i) {
    A = ai;
    P = fi;
  }
  let d = Infinity;
  let h = null;
  let m = null;
  Zt.copy(n).invert();
  Lt.matrix.copy(Zt);
  s.shapecast({
    boundsTraverseOrder: (x) => dn.distanceToBox(x),
    intersectsBounds: (x, b, S) =>
      S < d && S < r
        ? (b &&
            (Lt.min.copy(x.min), Lt.max.copy(x.max), (Lt.needsUpdate = true)),
          true)
        : false,
    intersectsRange: (x, b) => {
      if (t.boundsTree) {
        const S = t.boundsTree;
        return S.shapecast({
          boundsTraverseOrder: (_) => Lt.distanceToBox(_),
          intersectsBounds: (_, M, B) => B < d && B < r,
          intersectsRange: (_, M) => {
            for (let B = _, v = _ + M; B < v; B++) {
              const T = S.resolveTriangleIndex(B);
              D(p, T * 3, f, u);
              p.a.applyMatrix4(n);
              p.b.applyMatrix4(n);
              p.c.applyMatrix4(n);
              p.needsUpdate = true;
              for (let z = x, E = x + b; z < E; z++) {
                const L = s.resolveTriangleIndex(z);
                D(a, L * 3, y, c);
                a.needsUpdate = true;
                const R = a.distanceToTriangle(p, w, A);
                if (R < d) {
                  g.copy(w);
                  if (P) {
                    P.copy(A);
                  }
                  d = R;
                  h = z;
                  m = B;
                }
                if (R < o) {
                  return true;
                }
              }
            }
          },
        });
      } else {
        const S = Jt(t);
        for (let _ = 0, M = S; _ < M; _++) {
          D(p, _ * 3, f, u);
          p.a.applyMatrix4(n);
          p.b.applyMatrix4(n);
          p.c.applyMatrix4(n);
          p.needsUpdate = true;
          for (let B = x, v = x + b; B < v; B++) {
            const T = s.resolveTriangleIndex(B);
            D(a, T * 3, y, c);
            a.needsUpdate = true;
            const z = a.distanceToTriangle(p, w, A);
            if (z < d) {
              g.copy(w);
              if (P) {
                P.copy(A);
              }
              d = z;
              h = B;
              m = _;
            }
            if (z < o) {
              return true;
            }
          }
        }
      }
    },
  });
  Z.releasePrimitive(a);
  Z.releasePrimitive(p);
  if (d === Infinity) {
    return null;
  } else {
    if (e.point) {
      e.point.copy(g);
    } else {
      e.point = g.clone();
    }
    e.distance = d;
    e.faceIndex = h;
    if (i) {
      if (i.point) {
        i.point.copy(P);
      } else {
        i.point = P.clone();
      }
      i.point.applyMatrix4(Zt);
      g.applyMatrix4(Zt);
      i.distance = g.sub(i.point).length();
      i.faceIndex = m;
    }
    return e;
  }
}
function Wn(s, t, n) {
  if (s === null) {
    return null;
  } else {
    s.point.applyMatrix4(t.matrixWorld);
    s.distance = s.point.distanceTo(n.ray.origin);
    s.object = t;
    return s;
  }
}
const Yt = new X();
const Wt = new pe();
const Kn = new I();
const Qn = new ct();
const Jn = new I();
const mn = ["getX", "getY", "getZ"];
class Sn extends Le {
  static serialize(t, n = {}) {
    n = {
      cloneBuffers: true,
      ...n,
    };
    const e = t.geometry;
    const i = t._roots;
    const o = t._indirectBuffer;
    const r = e.getIndex();
    const l = {
      version: 1,
      roots: null,
      index: null,
      indirectBuffer: null,
    };
    if (n.cloneBuffers) {
      l.roots = i.map((c) => c.slice());
      l.index = r ? r.array.slice() : null;
      l.indirectBuffer = o ? o.slice() : null;
    } else {
      l.roots = i;
      l.index = r ? r.array : null;
      l.indirectBuffer = o;
    }
    return l;
  }
  static deserialize(t, n, e = {}) {
    e = {
      setIndex: true,
      indirect: !!t.indirectBuffer,
      ...e,
    };
    const { index: i, roots: o, indirectBuffer: r } = t;
    if (!t.version) {
      console.warn(
        "MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.",
      );
      c(o);
    }
    const l = new Sn(n, {
      ...e,
      [_n]: true,
    });
    l._roots = o;
    l._indirectBuffer = r || null;
    if (e.setIndex) {
      const y = n.getIndex();
      if (y === null) {
        const u = new jn(t.index, 1, false);
        n.setIndex(u);
      } else if (y.array !== i) {
        y.array.set(i);
        y.needsUpdate = true;
      }
    }
    return l;
    function c(y) {
      for (let u = 0; u < y.length; u++) {
        const f = y[u];
        const a = new Uint32Array(f);
        const p = new Uint16Array(f);
        for (let w = 0, g = f.byteLength / k; w < g; w++) {
          const A = F * w;
          const P = A * 2;
          if (!V(P, p)) {
            a[A + 6] = a[A + 6] / F - w;
          }
        }
      }
    }
  }
  get primitiveStride() {
    return 3;
  }
  get resolveTriangleIndex() {
    return this.resolvePrimitiveIndex;
  }
  constructor(t, n = {}) {
    if (n.maxLeafTris) {
      console.warn(
        'MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.',
      );
      n = {
        ...n,
        targetLeafSize: n.maxLeafTris,
      };
    }
    super(t, n);
  }
  shiftTriangleOffsets(t) {
    return super.shiftPrimitiveOffsets(t);
  }
  writePrimitiveBounds(t, n, e) {
    const i = this.geometry;
    const o = this._indirectBuffer;
    const r = i.attributes.position;
    const l = i.index ? i.index.array : null;
    const y = (o ? o[t] : t) * 3;
    let u = y + 0;
    let f = y + 1;
    let a = y + 2;
    if (l) {
      u = l[u];
      f = l[f];
      a = l[a];
    }
    for (let p = 0; p < 3; p++) {
      const w = r[mn[p]](u);
      const g = r[mn[p]](f);
      const A = r[mn[p]](a);
      let P = w;
      if (g < P) {
        P = g;
      }
      if (A < P) {
        P = A;
      }
      let d = w;
      if (g > d) {
        d = g;
      }
      if (A > d) {
        d = A;
      }
      n[e + p] = P;
      n[e + p + 3] = d;
    }
    return n;
  }
  computePrimitiveBounds(t, n, e) {
    const i = this.geometry;
    const o = this._indirectBuffer;
    const r = i.attributes.position;
    const l = i.index ? i.index.array : null;
    const c = r.normalized;
    if (t < 0 || n + t - e.offset > e.length / 6) {
      throw new Error("MeshBVH: compute triangle bounds range is invalid.");
    }
    const y = r.array;
    const u = r.offset || 0;
    let f = 3;
    if (r.isInterleavedBufferAttribute) {
      f = r.data.stride;
    }
    const a = ["getX", "getY", "getZ"];
    const p = e.offset;
    for (let w = t, g = t + n; w < g; w++) {
      const P = (o ? o[w] : w) * 3;
      const d = (w - p) * 6;
      let h = P + 0;
      let m = P + 1;
      let x = P + 2;
      if (l) {
        h = l[h];
        m = l[m];
        x = l[x];
      }
      if (!c) {
        h = h * f + u;
        m = m * f + u;
        x = x * f + u;
      }
      for (let b = 0; b < 3; b++) {
        let S;
        let _;
        let M;
        if (c) {
          S = r[a[b]](h);
          _ = r[a[b]](m);
          M = r[a[b]](x);
        } else {
          S = y[h + b];
          _ = y[m + b];
          M = y[x + b];
        }
        let B = S;
        if (_ < B) {
          B = _;
        }
        if (M < B) {
          B = M;
        }
        let v = S;
        if (_ > v) {
          v = _;
        }
        if (M > v) {
          v = M;
        }
        const T = (v - B) / 2;
        const z = b * 2;
        e[d + z + 0] = B + T;
        e[d + z + 1] = T + (Math.abs(B) + T) * Kt;
      }
    }
    return e;
  }
  raycastObject3D(t, n, e = []) {
    const { material: i } = t;
    if (i === undefined) {
      return;
    }
    Qn.copy(t.matrixWorld).invert();
    Wt.copy(n.ray).applyMatrix4(Qn);
    Jn.setFromMatrixScale(t.matrixWorld);
    Kn.copy(Wt.direction).multiply(Jn);
    const o = Kn.length();
    const r = n.near / o;
    const l = n.far / o;
    if (n.firstHitOnly === true) {
      let c = this.raycastFirst(Wt, i, r, l);
      c = Wn(c, t, n);
      if (c) {
        e.push(c);
      }
    } else {
      const c = this.raycast(Wt, i, r, l);
      for (let y = 0, u = c.length; y < u; y++) {
        const f = Wn(c[y], t, n);
        if (f) {
          e.push(f);
        }
      }
    }
    return e;
  }
  refit(t = null) {
    return (this.indirect ? ei : Xe)(this, t);
  }
  raycast(t, n = Ln, e = 0, i = Infinity) {
    const o = this._roots;
    const r = [];
    const l = this.indirect ? ii : Ye;
    for (let c = 0, y = o.length; c < y; c++) {
      l(this, c, n, t, r, e, i);
    }
    return r;
  }
  raycastFirst(t, n = Ln, e = 0, i = Infinity) {
    const o = this._roots;
    let r = null;
    const l = this.indirect ? ri : Ke;
    for (let c = 0, y = o.length; c < y; c++) {
      const u = l(this, c, n, t, e, i);
      if (u != null && (r == null || u.distance < r.distance)) {
        r = u;
      }
    }
    return r;
  }
  intersectsGeometry(t, n) {
    let e = false;
    const i = this._roots;
    const o = this.indirect ? oi : Qe;
    for (let r = 0, l = i.length; r < l && ((e = o(this, r, t, n)), !e); r++);
    return e;
  }
  shapecast(t) {
    const n = Z.getPrimitive();
    const e = super.shapecast({
      ...t,
      intersectsPrimitive: t.intersectsTriangle,
      scratchPrimitive: n,
      iterate: this.indirect ? Ze : $e,
    });
    Z.releasePrimitive(n);
    return e;
  }
  bvhcast(t, n, e) {
    let { intersectsRanges: i, intersectsTriangles: o } = e;
    const r = Z.getPrimitive();
    const l = this.geometry.index;
    const c = this.geometry.attributes.position;
    const y = this.indirect
      ? (w) => {
          const g = this.resolveTriangleIndex(w);
          D(r, g * 3, l, c);
        }
      : (w) => {
          D(r, w * 3, l, c);
        };
    const u = Z.getPrimitive();
    const f = t.geometry.index;
    const a = t.geometry.attributes.position;
    const p = t.indirect
      ? (w) => {
          const g = t.resolveTriangleIndex(w);
          D(u, g * 3, f, a);
        }
      : (w) => {
          D(u, w * 3, f, a);
        };
    if (o) {
      if (!(t instanceof Sn)) {
        throw new Error(
          'MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.',
        );
      }
      const w = (g, A, P, d, h, m, x, b) => {
        for (let S = P, _ = P + d; S < _; S++) {
          p(S);
          u.a.applyMatrix4(n);
          u.b.applyMatrix4(n);
          u.c.applyMatrix4(n);
          u.needsUpdate = true;
          for (let M = g, B = g + A; M < B; M++) {
            y(M);
            r.needsUpdate = true;
            if (o(r, u, M, S, h, m, x, b)) {
              return true;
            }
          }
        }
        return false;
      };
      if (i) {
        const g = i;
        i = function (A, P, d, h, m, x, b, S) {
          if (g(A, P, d, h, m, x, b, S)) {
            return true;
          } else {
            return w(A, P, d, h, m, x, b, S);
          }
        };
      } else {
        i = w;
      }
    }
    return super.bvhcast(t, n, {
      intersectsRanges: i,
    });
  }
  intersectsBox(t, n) {
    Yt.set(t.min, t.max, n);
    Yt.needsUpdate = true;
    return this.shapecast({
      intersectsBounds: (e) => Yt.intersectsBox(e),
      intersectsTriangle: (e) => Yt.intersectsTriangle(e),
    });
  }
  intersectsSphere(t) {
    return this.shapecast({
      intersectsBounds: (n) => t.intersectsBox(n),
      intersectsTriangle: (n) => n.intersectsSphere(t),
    });
  }
  closestPointToGeometry(t, n, e = {}, i = {}, o = 0, r = Infinity) {
    return (this.indirect ? ui : ni)(this, t, n, e, i, o, r);
  }
  closestPointToPoint(t, n = {}, e = 0, i = Infinity) {
    return Fe(this, t, n, e, i);
  }
}
export {
  k as B,
  Q as E,
  Le as G,
  hi as I,
  N as L,
  Sn as M,
  mi as N,
  H as R,
  _n as S,
  F as U,
  V as a,
  ee as b,
  xi as c,
  _e as d,
  C as e,
  un as f,
  de as g,
};
