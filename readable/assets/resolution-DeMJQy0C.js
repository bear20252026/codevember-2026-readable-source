/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: resolution-DeMJQy0C.js
 * Original SHA-256: 62eec13c6f3683e47528722585bb9649722cd6f811254639deb02d1394cdba63
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/resolution-DeMJQy0C.js.
 */
var f = Object.defineProperty;
var m = (a, t, s) =>
  t in a
    ? f(a, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: s,
      })
    : (a[t] = s);
var i = (a, t, s) => m(a, typeof t != "symbol" ? t + "" : t, s);
class p {
  constructor(t, s = {}) {
    i(this, "scale", 1);
    i(this, "slowFrames", 0);
    i(this, "recent", []);
    i(this, "failed", null);
    i(this, "stepped", null);
    this.values = t;
    this.options = s;
  }
  pixelRatio() {
    const t = Math.min(window.devicePixelRatio, this.values.pixelRatio);
    const s = this.values.adaptiveResolution ? this.scale : 1;
    const e = Math.min(t, this.values.minPixelRatio);
    return Math.max(e, Math.round(t * s * 8) / 8);
  }
  frame(t, s = performance.now()) {
    if (!this.values.adaptiveResolution) {
      return;
    }
    const { recent: e } = this;
    e.push(t);
    if (e.length > 90) {
      e.shift();
    }
    this.slowFrames = t > 22 ? this.slowFrames + 1 : 0;
    const o = e.length >= 90;
    let n = 0;
    let r = 0;
    if (o) {
      for (const l of e) {
        n += l;
        if (l > 20) {
          r++;
        }
      }
    }
    if (
      (this.slowFrames > 20 || (!!this.options.byMean && o && n / 90 > 22)) &&
      this.scale > this.leastScale()
    ) {
      const { stepped: l, failed: c } = this;
      this.stepped = null;
      if (l && s - l.at < 3000) {
        const d =
          c && c.scale === this.scale ? Math.min(c.wait * 2, 60000) : 4000;
        this.failed = {
          scale: this.scale,
          until: s + d,
          wait: d,
        };
        this.set(l.from);
        return;
      }
      this.set(Math.max(this.leastScale(), this.scale - 0.15));
      return;
    }
    if (this.scale >= 1 || !o || n / 90 >= 17.5 || r > 4) {
      return;
    }
    const u = Math.min(1, this.scale + 0.1);
    const { failed: h } = this;
    if (!h || !(u >= h.scale) || !(s < h.until)) {
      this.stepped = {
        from: this.scale,
        at: s,
      };
      this.set(u);
    }
  }
  leastScale() {
    const t = Math.min(window.devicePixelRatio, this.values.pixelRatio);
    return Math.min(1, this.values.minPixelRatio / t);
  }
  set(t) {
    this.scale = t;
    this.slowFrames = 0;
    this.recent.length = 0;
  }
}
const R = 250;
class v {
  constructor(t, s, e = {}) {
    i(this, "full", false);
    i(this, "adaptive");
    i(this, "last", 0);
    this.renderer = t;
    this.settings = s;
    this.adaptive = new p(s, e);
  }
  frame(t = performance.now()) {
    const s = t - this.last;
    if (this.last > 0 && s < R && !document.hidden) {
      this.adaptive.frame(s, t);
    }
    this.last = t;
    const e = this.full
      ? Math.min(window.devicePixelRatio, this.settings.pixelRatio)
      : this.adaptive.pixelRatio();
    if (Math.abs(e - this.renderer.getPixelRatio()) > 0.001) {
      this.renderer.setPixelRatio(e);
    }
  }
}
export { v as P };
