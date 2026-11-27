/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: orbit-camera-BVCv3fTx.js
 * Original SHA-256: dffacc8c4a32297ba3b0405251759de5fa2caa633b21afcf13a6696d596bae43
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/orbit-camera-BVCv3fTx.js.
 */
var z = Object.defineProperty;
var P = (l, t, s) =>
  t in l
    ? z(l, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: s,
      })
    : (l[t] = s);
var o = (l, t, s) => P(l, typeof t != "symbol" ? t + "" : t, s);
import { a6 as r, aU as p, bE as I, aM as b } from "./codevember-DZnWM2p0.js";
const S = new r(0, 1, 0);
const x = (l) => (l < 0.5 ? l * 4 * l * l : 1 - Math.pow(l * -2 + 2, 3) / 2);
class Y {
  constructor(t, s, n, h = {}) {
    o(this, "camera");
    o(this, "focus");
    o(this, "goal");
    o(this, "now");
    o(this, "userTilt", 0);
    o(this, "flight", null);
    o(this, "onTap", () => {});
    o(this, "onInput", () => {});
    o(this, "idleSpin", 0.02);
    o(this, "idle", 0);
    o(this, "element");
    o(this, "pointers", new Map());
    o(this, "dragged", 0);
    o(this, "pinch", 0);
    o(this, "removers", []);
    o(this, "tmp", new r());
    o(this, "tmp2", new r());
    this.camera = t;
    this.element = s;
    this.focus = n;
    this.goal = {
      yaw: h.yaw ?? 0.6,
      pitch: h.pitch ?? 0.4,
      height: h.height ?? n.farthest * 0.5,
      tilt: 0,
    };
    this.now = {
      ...this.goal,
    };
    this.listen();
  }
  flyTo(t, s = {}, n = 2.2) {
    this.flight = {
      from: this.focus,
      fromPose: {
        ...this.now,
        tilt: this.tiltAt(this.focus, this.now),
      },
      t: 0,
      seconds: n,
    };
    this.focus = t;
    this.userTilt = 0;
    const h = this.camera.position.clone();
    const i = t.centre(new r());
    const e = h.sub(i).normalize();
    const c = Math.atan2(e.x, e.z);
    this.goal.yaw = s.yaw ?? c;
    this.goal.pitch = s.pitch ?? p.clamp(Math.asin(e.y), -0.3, 0.5);
    this.goal.height = s.height ?? t.farthest * 0.35;
    this.now = {
      ...this.goal,
    };
  }
  get flying() {
    return this.flight !== null;
  }
  get lowness() {
    const t = Math.max(this.focus.radius, 0.001);
    return this.now.height / t;
  }
  tiltAt(t, s) {
    if (t.radius <= 0) {
      return p.clamp(this.userTilt, 0, 1.2);
    }
    const n = s.height / t.radius;
    const h = (1 - p.smoothstep(n, 0.04, 1.4)) * 1.2;
    return p.clamp(h + this.userTilt, 0, 1.38);
  }
  place(t, s, n, h, i, e) {
    const c = t.centre(this.tmp2);
    const g = Math.cos(s.pitch);
    const u = new r(
      g * Math.sin(s.yaw),
      Math.sin(s.pitch),
      g * Math.cos(s.yaw),
    );
    const a = new r().crossVectors(S, u).normalize();
    const f = new r().crossVectors(u, a);
    i.copy(u).multiplyScalar(t.radius).add(c);
    const m = new I().setFromAxisAngle(a, n);
    const d = u.clone().applyQuaternion(m);
    h.copy(d).multiplyScalar(s.height).add(i);
    e.copy(f).applyQuaternion(m);
    return u;
  }
  update(t) {
    const s = 1 - Math.exp(-t * 16);
    this.idle += t;
    if (this.idle > 4 && this.pointers.size === 0) {
      this.goal.yaw += this.idleSpin * t * Math.min(1, (this.idle - 4) / 3);
    }
    const n = this.now;
    const h = this.goal;
    h.height = p.clamp(h.height, this.focus.nearest, this.focus.farthest);
    h.pitch = p.clamp(h.pitch, -1.45, 1.45);
    n.yaw += (h.yaw - n.yaw) * s;
    n.pitch += (h.pitch - n.pitch) * s;
    n.height = Math.exp(
      Math.log(n.height) + (Math.log(h.height) - Math.log(n.height)) * s,
    );
    const i = new r();
    const e = new r();
    const c = new r();
    this.place(this.focus, n, this.tiltAt(this.focus, n), i, e, c);
    if (this.flight) {
      const a = this.flight;
      a.t = Math.min(1, a.t + t / a.seconds);
      const f = x(a.t);
      const m = new r();
      const d = new r();
      const w = new r();
      this.place(a.from, a.fromPose, a.fromPose.tilt, m, d, w);
      const v = m.distanceTo(i);
      const T = Math.sin(Math.PI * f) * v * 0.18;
      const y = m.clone().lerp(i, f);
      y.y += T;
      const M = x(Math.min(1, a.t * 1.35));
      e.copy(d.lerp(e, M));
      c.copy(w.lerp(c, M)).normalize();
      i.copy(y);
      if (a.t >= 1) {
        this.flight = null;
      }
    }
    this.camera.position.copy(i);
    this.camera.up.copy(c);
    const g = new b().lookAt(i, e, c);
    this.camera.quaternion.setFromRotationMatrix(g);
    const u = Math.max(
      0.001,
      i.distanceTo(this.focus.centre(this.tmp)) - this.focus.radius,
    );
    this.camera.near = p.clamp(u * 0.2, 0.0005, 1);
    this.camera.updateProjectionMatrix();
  }
  turnPerPixel() {
    const t = this.focus.radius;
    const s = this.now.height;
    const n = p.degToRad(this.camera.fov);
    const h = s * 2 * Math.tan(n / 2);
    const i = this.element.clientHeight || 800;
    if (t > 0) {
      return Math.min(0.012, (h * 1.8) / i / (t + s * 0.3));
    } else {
      return 0.006;
    }
  }
  listen() {
    const t = this.element;
    const s = (i, e, c) => {
      t.addEventListener(i, e, c);
      this.removers.push(() => t.removeEventListener(i, e));
    };
    let n = false;
    s("contextmenu", (i) => i.preventDefault());
    s("pointerdown", (i) => {
      t.setPointerCapture(i.pointerId);
      this.pointers.set(i.pointerId, {
        x: i.clientX,
        y: i.clientY,
      });
      this.dragged = 0;
      n = i.button === 2 || i.shiftKey;
      if (this.pointers.size === 2) {
        this.pinch = this.pinchSpan();
      }
      this.idle = 0;
      this.onInput();
    });
    s("pointermove", (i) => {
      const e = this.pointers.get(i.pointerId);
      if (!e) {
        return;
      }
      const c = i.clientX - e.x;
      const g = i.clientY - e.y;
      e.x = i.clientX;
      e.y = i.clientY;
      this.dragged += Math.abs(c) + Math.abs(g);
      this.idle = 0;
      if (this.pointers.size === 2) {
        const a = this.pinchSpan();
        if (this.pinch > 0 && a > 0) {
          this.zoom(this.pinch / a);
        }
        this.pinch = a;
        this.userTilt = p.clamp(this.userTilt + (g / 2) * 0.004, -0.6, 1.1);
        return;
      }
      if (n) {
        this.userTilt = p.clamp(this.userTilt + g * 0.004, -0.6, 1.1);
        this.goal.yaw -= c * 0.004;
        return;
      }
      const u = this.turnPerPixel();
      this.goal.yaw -= c * u;
      this.goal.pitch += g * u;
    });
    const h = (i) => {
      if (
        this.pointers.has(i.pointerId) &&
        (this.pointers.delete(i.pointerId),
        this.pointers.size < 2 && (this.pinch = 0),
        this.dragged < 6 && this.pointers.size === 0)
      ) {
        const e = t.getBoundingClientRect();
        this.onTap(i.clientX - e.left, i.clientY - e.top);
      }
    };
    s("pointerup", h);
    s("pointercancel", h);
    s(
      "wheel",
      (i) => {
        i.preventDefault();
        this.idle = 0;
        this.onInput();
        const e = i.deltaMode === 1 ? 16 : 1;
        this.zoom(Math.exp(i.deltaY * e * 0.0015));
      },
      {
        passive: false,
      },
    );
  }
  pinchSpan() {
    const [t, s] = [...this.pointers.values()];
    if (t && s) {
      return Math.hypot(t.x - s.x, t.y - s.y);
    } else {
      return 0;
    }
  }
  zoom(t) {
    this.goal.height = p.clamp(
      this.goal.height * t,
      this.focus.nearest,
      this.focus.farthest,
    );
  }
  dispose() {
    for (const t of this.removers) {
      t();
    }
  }
}
export { Y as O };
