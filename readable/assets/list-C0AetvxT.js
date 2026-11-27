/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: list-C0AetvxT.js
 * Original SHA-256: 8beab4b0b600d50da8f3f44b1d6ea9689e26f19ce8eaff0dd54b56d324257144
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/list-C0AetvxT.js.
 */
var f = Object.defineProperty;
var b = (r, s, t) =>
  s in r
    ? f(r, s, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: t,
      })
    : (r[s] = t);
var l = (r, s, t) => b(r, typeof s != "symbol" ? s + "" : s, t);
import { s as g, r as d, p, a as v } from "./values-BVj0PxuC.js";
class k {
  constructor(s) {
    l(this, "settings", new Map());
    l(this, "defaults");
    this.defaults = s;
  }
  section(s, t) {
    const a = {
      bind: (n, i, e = {}) => {
        const u = e.label ?? i;
        const o = v(t, u, e.id);
        const c = n[i];
        if (this.settings.has(o)) {
          console.warn(`Settings: two called ${o} (the last kept)`);
        }
        this.settings.set(o, {
          key: o,
          base:
            e.base ??
            (() => {
              var h;
              return (
                ((h = this.defaults) == null ? undefined : h.call(this, o)) ?? c
              );
            }),
          get: () => n[i],
          set: (h) => {
            n[i] = h;
          },
          change: e.change,
        });
        return a;
      },
      uniform: (n, i, e, u = {}) =>
        a.bind(n, "value", {
          ...u,
          label: i,
          range: e,
        }),
    };
    return a;
  }
  base(s) {
    var t;
    if ((t = this.settings.get(s)) == null) {
      return undefined;
    } else {
      return t.base();
    }
  }
  keys() {
    return [...this.settings.keys()];
  }
  bases() {
    return new Map([...this.settings.values()].map((s) => [s.key, s.base()]));
  }
  changes(s = false) {
    const t = [];
    for (const a of this.settings.values()) {
      const n = a.get();
      if (!g(n, a.base())) {
        t.push([a.key, s ? n : d(n)]);
      }
    }
    return t;
  }
  apply(s, t = new Set()) {
    return this.put(s, t, false);
  }
  restore(s, t = new Set()) {
    return this.put(s, t, true);
  }
  put(s, t, a) {
    var i;
    const n = [];
    for (const e of this.settings.values()) {
      if (t.has(e.key)) {
        continue;
      }
      const u = s.get(e.key);
      const o = e.get();
      const c =
        (u === undefined ? undefined : p(u, o)) ?? (a ? e.base() : undefined);
      if (c !== undefined && !g(c, o)) {
        e.set(c);
        if ((i = e.change) != null) {
          i.call(e);
        }
        n.push(e.key);
      }
    }
    return n;
  }
}
export { k as S };
