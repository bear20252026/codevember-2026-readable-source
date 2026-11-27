/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: device-BjAlnH9D.js
 * Original SHA-256: fe287dbb7f287d6bf630de5e3383098a740c1eb7a217ff11ac032d4f91d4d39a
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/device-BjAlnH9D.js.
 */
function n() {
  if (typeof location === "undefined" || typeof navigator === "undefined") {
    return false;
  }
  const e = new URLSearchParams(location.search).get("device");
  if (e === "mobile" || e === "desktop") {
    return e === "mobile";
  }
  const t = navigator.userAgent;
  return (
    /Android|iPhone|iPad|iPod/.test(t) ||
    (/Macintosh/.test(t) && navigator.maxTouchPoints > 1)
  );
}
export { n as i };
