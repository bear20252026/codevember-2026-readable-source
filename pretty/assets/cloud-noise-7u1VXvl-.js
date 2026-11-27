/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: cloud-noise-7u1VXvl-.js
 * Original SHA-256: ee4189cf673303d43a4f156bf8fe150f03922650d12bdfdb34e2caf98d50339a
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/cloud-noise-7u1VXvl-.js.
 */
import {
  dY as p,
  dZ as o,
  bX as d,
  co as l,
  ax as m,
  bY as s,
  aC as n,
} from "./codevember-DZnWM2p0.js";

function i(t, a) {
  const e = new d(t, a, a, a);
  return (
    (e.format = l),
    (e.type = m),
    (e.wrapS = s),
    (e.wrapT = s),
    (e.wrapR = s),
    (e.minFilter = n),
    (e.magFilter = n),
    (e.generateMipmaps = !1),
    (e.needsUpdate = !0),
    e
  );
}
const c = () => i(new Uint8Array([128, 128, 128, 128]), 1);

function w(t) {
  const a = new Worker(
      new URL("./cloud-noise.worker-DAQDeen8.js", import.meta.url),
      {
        type: "module",
      },
    ),
    e = (r) => {
      (t(i(r, o)), a.terminate());
    };
  ((a.onmessage = (r) => e(r.data)),
    (a.onerror = () => e(p(o).data)),
    a.postMessage(o));
}
export { c as f, w as l };
