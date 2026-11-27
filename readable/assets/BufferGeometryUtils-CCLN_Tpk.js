/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: BufferGeometryUtils-CCLN_Tpk.js
 * Original SHA-256: bf42e5a11936233c07cdb12c908e65ed94ec1c6356d73a70e39e42eee24570e7
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/BufferGeometryUtils-CCLN_Tpk.js.
 */
import "./three.module-DuJ7aB0h.js";
import { aJ as z, be as U } from "./codevember-DZnWM2p0.js";
function S(t, c = false) {
  const u = t[0].index !== null;
  const s = new Set(Object.keys(t[0].attributes));
  const l = new Set(Object.keys(t[0].morphAttributes));
  const f = {};
  const n = {};
  const h = t[0].morphTargetsRelative;
  const i = new z();
  i.morphTargetsRelative = h;
  let a = 0;
  for (let e = 0; e < t.length; ++e) {
    const o = t[e];
    let m = 0;
    let d = 0;
    if (u !== (o.index !== null)) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
          e +
          ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
      );
      return null;
    }
    for (const r in o.attributes) {
      if (!s.has(r)) {
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            e +
            '. All geometries must have compatible attributes; make sure "' +
            r +
            '" attribute exists among all geometries, or in none of them.',
        );
        return null;
      }
      if (f[r] === undefined) {
        f[r] = [];
      }
      f[r].push(o.attributes[r]);
      m++;
    }
    if (m !== s.size) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
          e +
          ". Make sure all geometries have the same number of attributes.",
      );
      return null;
    }
    if (h !== o.morphTargetsRelative) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
          e +
          ". .morphTargetsRelative must be consistent throughout all geometries.",
      );
      return null;
    }
    for (const r in o.morphAttributes) {
      if (!l.has(r)) {
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            e +
            ".  .morphAttributes must be consistent throughout all geometries.",
        );
        return null;
      }
      if (o.morphAttributes[r].length !== t[0].morphAttributes[r].length) {
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            e +
            '. All geometries must have the same number of morph targets for the "' +
            r +
            '" morph attribute.',
        );
        return null;
      }
      if (n[r] === undefined) {
        n[r] = [];
      }
      n[r].push(o.morphAttributes[r]);
      d++;
    }
    if (d !== l.size) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
          e +
          ". Make sure all geometries have the same number of morph attributes.",
      );
      return null;
    }
    if (c) {
      let r;
      if (u) {
        r = o.index.count;
      } else if (o.attributes.position !== undefined) {
        r = o.attributes.position.count;
      } else {
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            e +
            ". The geometry must have either an index or a position attribute",
        );
        return null;
      }
      i.addGroup(a, r, e);
      a += r;
    }
  }
  if (u) {
    let e = 0;
    const o = [];
    for (let m = 0; m < t.length; ++m) {
      const d = t[m].index;
      for (let r = 0; r < d.count; ++r) {
        o.push(d.getX(r) + e);
      }
      e += t[m].attributes.position.count;
    }
    i.setIndex(o);
  }
  for (const e in f) {
    const o = G(f[e]);
    if (!o) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
          e +
          " attribute.",
      );
      return null;
    }
    i.setAttribute(e, o);
  }
  for (const e in n) {
    const o = n[e][0].length;
    if (o !== 0) {
      i.morphAttributes = i.morphAttributes || {};
      i.morphAttributes[e] = [];
      for (let m = 0; m < o; ++m) {
        const d = [];
        for (let p = 0; p < n[e].length; ++p) {
          d.push(n[e][p][m]);
        }
        const r = G(d);
        if (!r) {
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
              e +
              " morphAttribute.",
          );
          return null;
        }
        i.morphAttributes[e].push(r);
      }
    }
  }
  return i;
}
function G(t) {
  let c;
  let u;
  let s;
  let l = -1;
  let f = 0;
  for (let a = 0; a < t.length; ++a) {
    const e = t[a];
    if (c === undefined) {
      c = e.array.constructor;
    }
    if (c !== e.array.constructor) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
      );
      return null;
    }
    if (u === undefined) {
      u = e.itemSize;
    }
    if (u !== e.itemSize) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
      );
      return null;
    }
    if (s === undefined) {
      s = e.normalized;
    }
    if (s !== e.normalized) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
      );
      return null;
    }
    if (l === -1) {
      l = e.gpuType;
    }
    if (l !== e.gpuType) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
      );
      return null;
    }
    f += e.count * u;
  }
  const n = new c(f);
  const h = new U(n, u, s);
  let i = 0;
  for (let a = 0; a < t.length; ++a) {
    const e = t[a];
    if (e.isInterleavedBufferAttribute) {
      const o = i / u;
      for (let m = 0, d = e.count; m < d; m++) {
        for (let r = 0; r < u; r++) {
          const p = e.getComponent(m, r);
          h.setComponent(m + o, r, p);
        }
      }
    } else {
      n.set(e.array, i);
    }
    i += e.count * u;
  }
  if (l !== undefined) {
    h.gpuType = l;
  }
  return h;
}
function I(t, c = 0.0001) {
  c = Math.max(c, Number.EPSILON);
  const u = {};
  const s = t.getIndex();
  const l = t.getAttribute("position");
  const f = s ? s.count : l.count;
  let n = 0;
  const h = Object.keys(t.attributes);
  const i = [];
  const a = new Map();
  const e = [];
  const o = ["getX", "getY", "getZ", "getW"];
  const m = c * 0.5;
  const d = Math.log10(1 / c);
  const r = Math.pow(10, d);
  const p = m * r;
  for (let g = 0; g < f; g++) {
    const A = s ? s.getX(g) : g;
    let y = "";
    for (let T = 0, B = h.length; T < B; T++) {
      const R = h[T];
      const E = t.getAttribute(R);
      const v = E.itemSize;
      for (let x = 0; x < v; x++) {
        y += `${Math.trunc(E[o[x]](A) * r + p)},`;
      }
    }
    if (y in u) {
      e.push(u[y]);
    } else {
      i.push(A);
      u[y] = n;
      e.push(n);
      n++;
    }
  }
  const b = t.clone();
  for (const g in t.attributes) {
    b.setAttribute(g, w(t.attributes[g], i, a));
  }
  for (const g in t.morphAttributes) {
    b.morphAttributes[g] = t.morphAttributes[g].map((A) => w(A, i, a));
  }
  b.setIndex(e);
  return b;
}
function w(t, c, u = new Map()) {
  const s = t.isInterleavedBufferAttribute;
  const l = s ? t.data : t;
  const f = s ? l.stride : t.itemSize;
  let n = s ? u.get(l) : undefined;
  if (n === undefined) {
    const i = new l.array.constructor(c.length * f);
    for (let a = 0; a < c.length; a++) {
      for (let e = 0; e < f; e++) {
        i[a * f + e] = l.array[c[a] * f + e];
      }
    }
    n = s
      ? new l.constructor(i, f, l.meshPerAttribute)
      : new t.constructor(i, t.itemSize, t.normalized, t.meshPerAttribute);
    n.setUsage(l.usage);
    if (s) {
      u.set(l, n);
    }
  }
  const h = s ? new t.constructor(n, t.itemSize, t.offset, t.normalized) : n;
  h.name = t.name;
  if (!s) {
    h.gpuType = t.gpuType;
  }
  return h;
}
export { I as a, S as m };
