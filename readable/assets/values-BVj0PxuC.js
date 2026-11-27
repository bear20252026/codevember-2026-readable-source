/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: values-BVj0PxuC.js
 * Original SHA-256: a1a7958b4f60f544795e631e73b0453dddff609a9beb67bda2472676ed4df191
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/values-BVj0PxuC.js.
 */
const n = (e) =>
  e
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
const f = (e, o, r) => r ?? `${n(e)}.${n(o)}`;
const s = (e, o) =>
  typeof e == "number" && typeof o == "number"
    ? Math.abs(e - o) < 1e-9
    : e === o;
const t = (e) => (typeof e == "number" ? Math.round(e * 10000) / 10000 : e);
const i = (e) => (typeof e == "boolean" ? (e ? "on" : "off") : String(t(e)));
function u(e, o) {
  if (typeof o == "number") {
    if (typeof e == "number") {
      if (Number.isFinite(e)) {
        return e;
      } else {
        return undefined;
      }
    }
    if (typeof e != "string" || e.trim() === "") {
      return;
    }
    const r = Number(e);
    if (Number.isFinite(r)) {
      return r;
    } else {
      return undefined;
    }
  }
  if (typeof o == "boolean") {
    if (typeof e == "boolean") {
      return e;
    }
    const r = String(e).trim().toLowerCase();
    if (r === "on" || r === "true" || r === "1") {
      return true;
    } else if (r === "off" || r === "false" || r === "0") {
      return false;
    } else {
      return undefined;
    }
  }
  return String(e);
}
export { f as a, i as f, u as p, t as r, s };
