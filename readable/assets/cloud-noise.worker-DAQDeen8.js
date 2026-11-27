/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: cloud-noise.worker-DAQDeen8.js
 * Original SHA-256: af3882680e8bf6c8fb1dd1c729deb14e5ee6615e19f4311a0e0f65d38f3106f3
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/cloud-noise.worker-DAQDeen8.js.
 */
(function () {
  "use strict";

  function W(t = 64) {
    const o = new Uint8Array(t * t * t * 4);
    const M = O(t, 4, 2, 1.8);
    const h = v(t, 4);
    const c = v(t, 8);
    const r = v(t, 16);
    let s = 0;
    for (let n = 0; n < t * t * t; n++) {
      o[n * 4] = U(M[n]);
      s += M[n];
      o[n * 4 + 1] = U(h[n]);
      o[n * 4 + 2] = U(c[n]);
      o[n * 4 + 3] = U(r[n]);
    }
    return {
      data: o,
      mean: s / (t * t * t),
    };
  }
  const U = (t) => Math.round(Math.min(1, Math.max(0, t)) * 255);
  function L(t, o, M, h) {
    let c = (t * 374761393 + o * 668265263 + M * 2147483647 + h) | 0;
    c = Math.imul(c ^ (c >>> 13), 1274126177);
    return (c ^ (c >>> 16)) >>> 0;
  }
  function O(t, o, M, h = 0) {
    const c = new Float32Array(t * t * t);
    const r = h > 0 ? [O(t, 2, M), O(t, 2, M), O(t, 2, M)] : null;
    const s = (a) => a * a * a * (a * (a * 6 - 15) + 10);
    const n = (a, u, l) => a + (u - a) * l;
    const Z = [
      [1, 1, 0],
      [-1, 1, 0],
      [1, -1, 0],
      [-1, -1, 0],
      [1, 0, 1],
      [-1, 0, 1],
      [1, 0, -1],
      [-1, 0, -1],
      [0, 1, 1],
      [0, -1, 1],
      [0, 1, -1],
      [0, -1, -1],
    ];
    const B = (O.calls = (O.calls ?? 0) + 1) * 7919;
    const x = (a, u, l, f, d, b, S, p) => {
      const I =
        Z[
          L(((a % f) + f) % f, ((u % f) + f) % f, ((l % f) + f) % f, d + B) % 12
        ];
      return I[0] * b + I[1] * S + I[2] * p;
    };
    let _ = 1;
    let k = 0;
    let y = M;
    for (let a = 0; a < o; a++) {
      const u = (a + 1) * 1013;
      for (let l = 0; l < t; l++) {
        for (let f = 0; f < t; f++) {
          for (let d = 0; d < t; d++) {
            const b = (l * t + f) * t + d;
            const S = r ? (r[0][b] - 0.5) * h : 0;
            const p = r ? (r[1][b] - 0.5) * h : 0;
            const I = r ? (r[2][b] - 0.5) * h : 0;
            const D = (d / t + S) * y;
            const F = (f / t + p) * y;
            const N = (l / t + I) * y;
            const w = Math.floor(D);
            const m = Math.floor(F);
            const g = Math.floor(N);
            const A = D - w;
            const C = F - m;
            const E = N - g;
            const q = s(A);
            const P = s(C);
            const j = s(E);
            const H = x(w, m, g, y, u, A, C, E);
            const J = x(w + 1, m, g, y, u, A - 1, C, E);
            const K = x(w, m + 1, g, y, u, A, C - 1, E);
            const Q = x(w + 1, m + 1, g, y, u, A - 1, C - 1, E);
            const R = x(w, m, g + 1, y, u, A, C, E - 1);
            const T = x(w + 1, m, g + 1, y, u, A - 1, C, E - 1);
            const V = x(w, m + 1, g + 1, y, u, A, C - 1, E - 1);
            const X = x(w + 1, m + 1, g + 1, y, u, A - 1, C - 1, E - 1);
            const Y = n(
              n(n(H, J, q), n(K, Q, q), P),
              n(n(R, T, q), n(V, X, q), P),
              j,
            );
            c[b] += Y * _;
          }
        }
      }
      k += _;
      _ *= 0.5;
      y *= 2;
    }
    for (let a = 0; a < c.length; a++) {
      c[a] = Math.min(1, Math.max(0, 0.5 + (c[a] / k) * 0.75));
    }
    return c;
  }
  O.calls = 0;
  function v(t, o) {
    const M = new Float32Array(t * t * t);
    const h = new Float32Array(o * o * o * 3);
    for (let c = 0; c < o; c++) {
      for (let r = 0; r < o; r++) {
        for (let s = 0; s < o; s++) {
          const n = ((c * o + r) * o + s) * 3;
          h[n] = s + L(s, r, c, o * 7) / 4294967296;
          h[n + 1] = r + L(s, r, c, o * 11) / 4294967296;
          h[n + 2] = c + L(s, r, c, o * 13) / 4294967296;
        }
      }
    }
    for (let c = 0; c < t; c++) {
      const r = (c / t) * o;
      const s = Math.floor(r);
      for (let n = 0; n < t; n++) {
        const Z = (n / t) * o;
        const B = Math.floor(Z);
        for (let x = 0; x < t; x++) {
          const _ = (x / t) * o;
          const k = Math.floor(_);
          let y = 1000000000;
          for (let a = -1; a <= 1; a++) {
            const u = s + a;
            const l = ((u % o) + o) % o;
            for (let f = -1; f <= 1; f++) {
              const d = B + f;
              const b = ((d % o) + o) % o;
              for (let S = -1; S <= 1; S++) {
                const p = k + S;
                const I = ((p % o) + o) % o;
                const D = ((l * o + b) * o + I) * 3;
                const F = h[D] - I + p - _;
                const N = h[D + 1] - b + d - Z;
                const w = h[D + 2] - l + u - r;
                const m = F * F + N * N + w * w;
                if (m < y) {
                  y = m;
                }
              }
            }
          }
          M[(c * t + n) * t + x] = Math.max(0, 1 - Math.sqrt(y));
        }
      }
    }
    return M;
  }
  const G = self;
  G.onmessage = (t) => {
    const { data: o } = W(t.data);
    G.postMessage(o, [o.buffer]);
  };
})();
