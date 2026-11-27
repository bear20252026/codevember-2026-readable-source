/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: surface-maker-Ckf5nmvY.js
 * Original SHA-256: 4f0978fda6dc225b100af024c2cbbe13c3a3c10433749af725c4b9d35bacc49b
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/surface-maker-Ckf5nmvY.js.
 */
function d(
  p = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 4) - 1)),
) {
  const s = [];
  const n = new Map();
  const o = [];
  let u = 0;
  const a = () => {
    while (o.length && s.length) {
      const t = o.pop();
      const e = s.shift();
      n.set(t, e);
      t.postMessage({
        id: e.id,
        spec: e.spec,
      });
    }
  };
  const c = [];
  for (let t = 0; t < p; t++) {
    const e = new Worker(
      new URL("./surface.worker-C7arWjku.js", import.meta.url),
      {
        type: "module",
      },
    );
    e.onmessage = (i) => {
      const r = n.get(e);
      n.delete(e);
      o.push(e);
      if (r && r.id === i.data.id) {
        r.resolve(i.data.data);
      }
      a();
    };
    c.push(e);
    o.push(e);
  }
  return {
    make(t) {
      return new Promise((e) => {
        s.push({
          id: u++,
          spec: t,
          resolve: e,
        });
        a();
      });
    },
    dispose() {
      for (const t of c) {
        t.terminate();
      }
      s.length = 0;
    },
  };
}
export { d as c };
