/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: settle-CtqUkAcO.js
 * Original SHA-256: c0f005a2ef4540fe15e597a075e2aa0967c9b45db893ca82001d1b2933a5f8d7
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/settle-CtqUkAcO.js.
 */
import { M as N, x as G, N as $, a5 as B } from "./tour-world-DBxwXE8r.js";
import { R as D } from "./rng-CXptGRYr.js";
const H = {
  towns: [1, 2],
  villages: [2, 4],
  hamlets: [2, 4],
  homesteads: [4, 8],
  fields: [1, 3],
};
const _ = 90;
const J = 420;
const P = () => new Promise((t) => requestAnimationFrame(() => t()));
function K(t, E, l) {
  const { board: h, towns: p, judge: x } = t;
  if (!h || !p || !x) {
    return [];
  }
  const z = h.size;
  const g = [];
  const d = (o, n) => o > 0 && n > 0 && o < z && n < z && p.freeAt(o, n);
  const R = [];
  for (let o = 0; o < 12; o++) {
    const n = (o / 12) * Math.PI * 2;
    R.push([Math.cos(n), Math.sin(n)]);
  }
  for (let o = l; o <= z - l; o += _) {
    for (let n = l; n <= z - l; n += _) {
      if (!d(n, o)) {
        continue;
      }
      const T = h.height(n, o);
      let M = 0;
      let S = 0;
      for (const [j, y] of R) {
        if (d(n + j * 70, o + y * 70)) {
          M += 0.5;
        }
        if (d(n + j * 150, o + y * 150)) {
          M += 0.5;
        }
        S = Math.max(S, Math.abs(h.height(n + j * 150, o + y * 150) - T));
      }
      const k = h.cellAt(n, o);
      const b = x.judgeCell(k.face, k.i, k.j);
      g.push({
        x: n,
        z: o,
        room: M / R.length,
        flat: Math.max(0, 1 - S / 40),
        river: h.riverEdge(n, o) * B,
        stead: b ? b.quality : 0,
        jitter: E.next(),
      });
    }
  }
  return g;
}
function O(t, E) {
  const l = t.river < 60 ? 0.2 : t.river < 450 ? 1 : t.river < 900 ? 0.5 : 0.2;
  return t.room * 2 + t.flat * 1.5 + l * 0.8 + (t.jitter - 0.5) * E * 2;
}
async function V(t, E, l = H, h = () => {}, p = J) {
  var j;
  var y;
  var q;
  var C;
  var L;
  const { board: x, steads: z } = t;
  if (!x || !z) {
    return;
  }
  const g = new D(N(E, 6190878));
  const d = ([s, a]) => g.int(s, a);
  h("Surveying the land");
  const R = K(t, g, p);
  const o = x.land.planet.spec.seed;
  const n = [];
  const T = (s, a, e, f) =>
    n.every(
      (i) =>
        Math.hypot(i.x - s, i.z - a) >
        (i.kind === f ? Math.max(i.keep, e) : Math.max(i.size, e)),
    );
  const M = (s, a, e, f) => {
    let i = null;
    let u = e;
    for (const r of R) {
      const c = s(r);
      if (c > u && T(r.x, r.z, a, f)) {
        u = c;
        i = r;
      }
    }
    return i;
  };
  const S = () => t.engine();
  const k = [];
  for (const [s, a, e, f, i] of [
    ["town", d(l.towns), 1700, 700, 2.6],
    ["village", d(l.villages), 950, 500, 2.2],
  ]) {
    let u = 0;
    for (let r = 0; u < a && r < a * 4; r++) {
      const c = M((I) => O(I, 0.6), e, i, s);
      if (!c) {
        break;
      }
      const m = S();
      if (!m) {
        return;
      }
      h(`Founding a ${s}`);
      const A = G(m, s, c.x, c.z, true);
      n.push({
        x: c.x,
        z: c.z,
        kind: s,
        keep: e,
        size: f,
      });
      if (A.why) {
        continue;
      }
      u++;
      const v = s === "town" ? t.settings.townReach : t.settings.villageReach;
      k.push({
        x: c.x,
        z: c.z,
        reach: v,
      });
      await P();
    }
  }
  for (const s of k) {
    const a = d(l.fields);
    const e = g.next() * Math.PI * 2;
    for (let f = 0; f < a; f++) {
      const i = e + (f / a) * Math.PI * 2 + g.range(-0.4, 0.4);
      const u = s.reach + g.range(140, 320);
      const r = s.x + Math.cos(i) * u;
      const c = s.z + Math.sin(i) * u;
      if (r < p / 2 || c < p / 2 || r > x.size - p / 2 || c > x.size - p / 2) {
        continue;
      }
      h("Laying out the fields");
      const m = t.farmland(r, c);
      if (!m.plots.length) {
        continue;
      }
      const A = (j = m.from) == null ? undefined : j.set;
      let v = A === undefined ? undefined : t.placed.get(A);
      const I = !v;
      v ??= t.group(
        "fields",
        ((y = m.hut) == null ? undefined : y.x) ?? r,
        ((q = m.hut) == null ? undefined : q.z) ?? c,
      );
      const w = N(o, Math.round(r), Math.round(c), 11);
      for (const F of $(m, w, v.id)) {
        v.steads.push(z.add(F).id);
      }
      if (I) {
        t.joinNearest(v);
      }
      await P();
    }
  }
  const b = (s) => s.stead * 2 + s.flat * 0.4 + (s.jitter - 0.5) * 0.8;
  for (let s = d(l.hamlets), a = 0; s > 0 && a < 12; a++) {
    const e = M(b, 380, 0.6, "hamlet");
    if (!e) {
      break;
    }
    n.push({
      x: e.x,
      z: e.z,
      kind: "hamlet",
      keep: 700,
      size: 380,
    });
    h("Gathering a hamlet");
    if (t.hamlet(e.x, e.z) === null) {
      s--;
      await P();
    }
  }
  for (let s = d(l.homesteads), a = 0; s > 0 && a < 16; a++) {
    const e = M(b, 260, 0.4, "homestead");
    if (!e) {
      break;
    }
    n.push({
      x: e.x,
      z: e.z,
      kind: "homestead",
      keep: 480,
      size: 260,
    });
    const f = x.cellAt(e.x, e.z);
    const i = (C = t.judge) == null ? undefined : C.judgeCell(f.face, f.i, f.j);
    if (!i) {
      continue;
    }
    h("Raising a homestead");
    const u = t.group("homestead", e.x, e.z);
    const r = z.add({
      x: e.x,
      z: e.z,
      seed: N(o, Math.round(e.x), Math.round(e.z)) & 2147483647,
      place: i.place,
      set: u.id,
    });
    u.steads.push(r.id);
    t.joinNearest(u);
    s--;
    await P();
  }
  if ((L = t.towns) != null) {
    L.layout();
  }
  h("Settled");
}
export { V as s };
