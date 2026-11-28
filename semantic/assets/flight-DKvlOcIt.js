/*
 * Codevember 2026 · Cloud flight · semantic naming layer
 * Original production module: flight-DKvlOcIt.js
 * Original SHA-256: 19915375c7d59fa5f962d2abf610d2cc3bff8f30857f9c0dd7c13d01c5ac1b23
 * This is NOT a reconstruction. It is the published build, deobfuscated,
 * formatted and given 7 top-level aliases.
 * Local compiler names remain. No business logic, numeric data, strings,
 * asset URLs, statement order or rendering code was changed.
 * Byte-for-byte original: originals/flight-DKvlOcIt.js.
 */
var G = Object.defineProperty;
var V = (h, t, s) =>
  t in h
    ? G(h, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: s,
      })
    : (h[t] = s);
var defineField = (h, t, s) => V(h, typeof t != "symbol" ? t + "" : t, s);
import {
  a6 as m,
  C as I,
  cr as $,
  cs as H,
  bf as U,
  ae as W,
  W as j,
  b6 as X,
  u as q,
  Q as K,
  v as Y,
  aU as d,
  aJ as Z,
  be as J,
  r as y,
  aV as Q,
  j as f,
  aW as tt,
  b$ as st,
  bZ as A,
  dn as et,
  aX as it,
  dp as nt,
} from "./codevember-DZnWM2p0.js";
import { i as ot } from "./device-BjAlnH9D.js";
import { C as at } from "./cloud-sea-BCK2p5ns.js";
import "./cloud-noise-7u1VXvl-.js";
const T = ot();
const ht = 1;
const O = 0;
const rt = 15;
const E = 2.4;
const z = 14.2;
const P = 8.5;
const F = 2.3;
const D = 58;
const ct = 6;
const B = 3;
const lt = 4.5;
const ut = 0.03;
const pt = 0.35;
const dt = 0.5;
const C = 110;
const scaledColor = (h, t = 1) => new I(h).multiplyScalar(t);
const sphericalDirection = (h, t) =>
  new m(Math.cos(h) * Math.sin(t), Math.sin(h), Math.cos(h) * Math.cos(t));
const TIME_PRESETS = [
  {
    name: "Day",
    light: {
      sun: sphericalDirection(0.85, -0.7),
      sunColour: scaledColor("#fff1dc", 2.5),
      zenith: scaledColor("#2a67cc"),
      horizon: scaledColor("#a9cdf0"),
      under: scaledColor("#5c85b8"),
      skyLight: scaledColor("#a3bfe8", 1.05),
      bounce: scaledColor("#93a5c4", 0.75),
    },
  },
  {
    name: "Dusk",
    light: {
      sun: sphericalDirection(0.1, -0.5),
      sunColour: scaledColor("#ff7436", 3.6),
      zenith: scaledColor("#27286b"),
      horizon: scaledColor("#e88a58"),
      under: scaledColor("#4b3b6a"),
      skyLight: scaledColor("#a088c0", 0.8),
      bounce: scaledColor("#a8627c", 0.5),
    },
  },
  {
    name: "Night",
    stars: 1,
    light: {
      sun: sphericalDirection(0.62, 2.3),
      sunColour: scaledColor("#b9c8ff", 1.25),
      zenith: scaledColor("#060a22"),
      horizon: scaledColor("#1d2a55"),
      under: scaledColor("#0a1030"),
      skyLight: scaledColor("#3a4a8c", 0.5),
      bounce: scaledColor("#1c2550", 0.4),
    },
  },
  {
    name: "Dawn",
    light: {
      sun: sphericalDirection(0.17, 0.55),
      sunColour: scaledColor("#ff9a78", 3.4),
      zenith: scaledColor("#2c4aa8"),
      horizon: scaledColor("#f4b79c"),
      under: scaledColor("#5a5788"),
      skyLight: scaledColor("#7f8fdc", 0.8),
      bounce: scaledColor("#a888b4", 0.5),
    },
  },
];
const TIME_INDEX = (() => {
  const h =
    typeof location === "undefined"
      ? NaN
      : Number(new URLSearchParams(location.search).get("time") ?? NaN);
  if (h >= 0 && h < 4) {
    return Math.floor(h);
  } else {
    return 0;
  }
})();
const ft = 4.5;
function gt() {
  const h = [0, 0, 0.62];
  const t = [0, 0.02, -0.5];
  const s = [0, -0.2, -0.46];
  const i = [0.46, 0.08, -0.5];
  const n = [-0.46, 0.08, -0.5];
  const e = [0.05, -0.03, -0.5];
  const o = [-0.05, -0.03, -0.5];
  const c = [h, e, i, h, n, o, h, t, e, h, o, t, h, s, e, h, o, s].flat();
  const l = new Z();
  l.setAttribute("position", new J(new Float32Array(c), 3));
  l.computeVertexNormals();
  return l;
}
class mt {
  constructor(t, s) {
    defineField(this, "paused", false);
    defineField(this, "stage");
    defineField(this, "cb");
    defineField(this, "sea");
    defineField(this, "plane");
    defineField(this, "sunLight");
    defineField(this, "skyLight");
    defineField(this, "rings", []);
    defineField(this, "ringGeometry");
    defineField(this, "owned", []);
    defineField(this, "removers", []);
    defineField(this, "stop");
    defineField(this, "at", new m(0, 7.2, 0));
    defineField(this, "before", new m(0, 7.2, 0));
    defineField(this, "yaw", 0.15);
    defineField(this, "pitch", 0);
    defineField(this, "roll", 0);
    defineField(this, "turn", 0);
    defineField(this, "speed", P);
    defineField(this, "steer", {
      x: 0,
      y: 0,
    });
    defineField(this, "keys", new Set());
    defineField(this, "pointerOn", false);
    defineField(this, "clock", 0);
    defineField(this, "count", 0);
    defineField(this, "lay", {
      at: new m(),
      heading: 0,
    });
    defineField(this, "seed", 12);
    defineField(this, "light");
    defineField(this, "from");
    defineField(this, "to");
    defineField(this, "turning", 1);
    defineField(this, "time", TIME_INDEX);
    defineField(this, "starsFrom", 0);
    defineField(this, "boost", 0);
    defineField(this, "missedAt", -10);
    defineField(this, "factsIn", 0);
    defineField(this, "eye", new m());
    defineField(this, "fore", new m());
    defineField(this, "tmp", new m());
    defineField(this, "tmp2", new m());
    this.stage = t;
    this.cb = s;
    const { scene: i, camera: n, canvas: e } = t;
    i.background = new I("#000000");
    n.near = 0.08;
    n.far = 1200;
    n.updateProjectionMatrix();
    this.sea = new at({
      base: O,
      top: rt,
      steps: T ? 36 : 52,
      reach: T ? 120 : 160,
      sunSteps: T ? 3 : 4,
      detail: !T,
    });
    this.sea.onReady = () => s.onReady();
    i.add(this.sea.sky, this.sea.clouds);
    const o = (r) => ({
      sun: r.sun.clone(),
      sunColour: r.sunColour.clone(),
      zenith: r.zenith.clone(),
      horizon: r.horizon.clone(),
      under: r.under.clone(),
      skyLight: r.skyLight.clone(),
      bounce: r.bounce.clone(),
    });
    this.light = o(TIME_PRESETS[TIME_INDEX].light);
    this.from = o(this.light);
    this.to = TIME_PRESETS[TIME_INDEX].light;
    this.sunLight = new $("#ffffff", 1);
    this.skyLight = new H("#ffffff", "#ffffff", 1);
    i.add(this.sunLight, this.sunLight.target, this.skyLight);
    const c = new U({
      color: new I("#fffaf2"),
      roughness: 0.85,
      metalness: 0,
      side: W,
      flatShading: true,
    });
    const l = gt();
    this.owned.push(l, c);
    this.plane = new j(l, c);
    this.plane.scale.setScalar(0.95);
    this.plane.rotation.order = "YXZ";
    i.add(this.plane);
    this.ringGeometry = new X(F, 0.065, 10, 96);
    this.owned.push(this.ringGeometry);
    this.lay.at.copy(this.at);
    this.lay.heading = this.yaw;
    for (let r = 0; r < ct; r++) {
      this.rings.push(this.ring());
    }
    this.rings.forEach((r, p) => this.string(r, p === 0 ? 26 : undefined));
    this.sea.stars.value = TIME_PRESETS[TIME_INDEX].stars ?? 0;
    this.applyLight();
    this.place(1);
    this.listen(e);
    this.stop = t.onFrame((r) => this.frame(r));
  }
  random() {
    this.seed = (this.seed * 1664525 + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }
  ring() {
    const t = q(1);
    const s = new K({
      transparent: true,
    });
    s.colorNode = Y(1, 0.78, 0.42).mul(t.mul(2.4).add(1.4));
    s.opacityNode = t.min(1);
    this.owned.push(s);
    const i = new j(this.ringGeometry, s);
    this.stage.scene.add(i);
    return {
      mesh: i,
      at: new m(),
      way: new m(),
      taken: -1,
      glow: t,
    };
  }
  string(t, s) {
    const i = this.lay;
    i.heading += (this.random() - 0.5) * 0.6;
    const n = s ?? (42 + this.random() * 16) * (1 + this.boost / 20);
    const e = d.clamp(i.at.y + (this.random() - 0.5) * 3.4, E + 1.4, z - 2.5);
    const o = this.tmp
      .set(Math.sin(i.heading), 0, Math.cos(i.heading))
      .multiplyScalar(n)
      .add(i.at);
    o.y = e;
    t.way.copy(o).sub(i.at).normalize();
    t.at.copy(o);
    i.at.copy(o);
    t.taken = -1;
    t.glow.value = 1;
    t.mesh.position.copy(t.at);
    t.mesh.scale.setScalar(1);
    t.mesh.lookAt(this.tmp2.copy(t.at).add(t.way));
  }
  restring() {
    this.lay.at.copy(this.at);
    this.lay.heading = this.yaw;
    this.rings.forEach((t, s) => this.string(t, s === 0 ? 30 : undefined));
  }
  setTime(t) {
    this.from = {
      sun: this.light.sun.clone(),
      sunColour: this.light.sunColour.clone(),
      zenith: this.light.zenith.clone(),
      horizon: this.light.horizon.clone(),
      under: this.light.under.clone(),
      skyLight: this.light.skyLight.clone(),
      bounce: this.light.bounce.clone(),
    };
    this.to = TIME_PRESETS[t].light;
    this.starsFrom = this.sea.stars.value;
    this.time = t;
    this.turning = 0;
    this.cb.onTime(t);
  }
  applyLight() {
    const t = this.light;
    this.sea.setLight(t);
    this.sunLight.color.copy(t.sunColour);
    this.sunLight.intensity = 1.5;
    this.skyLight.color.copy(t.skyLight);
    this.skyLight.groundColor.copy(t.bounce);
    this.skyLight.intensity = 2.4;
  }
  moveLight(t) {
    if (this.turning >= 1) {
      return;
    }
    this.turning = Math.min(1, this.turning + t / ft);
    const s = d.smootherstep(this.turning, 0, 1);
    const i = this.light;
    const n = d.smoothstep(this.from.sun.angleTo(this.to.sun), 0.5, 1.1);
    this.sea.glare.value = 1 - n * Math.sin(Math.PI * s) ** 0.6;
    this.sea.stars.value = d.lerp(
      this.starsFrom,
      TIME_PRESETS[this.time].stars ?? 0,
      s,
    );
    i.sun.copy(this.from.sun).lerp(this.to.sun, s).normalize();
    for (const e of [
      "sunColour",
      "zenith",
      "horizon",
      "under",
      "skyLight",
      "bounce",
    ]) {
      i[e].copy(this.from[e]).lerp(this.to[e], s);
    }
    this.applyLight();
  }
  listen(t) {
    const s = (e, o, c) => {
      e.addEventListener(o, c);
      this.removers.push(() => e.removeEventListener(o, c));
    };
    const i = (e) => {
      const o = t.getBoundingClientRect();
      const c = o.left + o.width / 2;
      const l = o.top + o.height * 0.42;
      const r = Math.min(o.width, o.height) * 0.42;
      const p = (g) => Math.sign(g) * d.smoothstep(Math.abs(g), 0.05, 1);
      this.steer.x = p(d.clamp((e.clientX - c) / r, -1, 1));
      this.steer.y = p(d.clamp((e.clientY - l) / r, -1, 1));
      this.pointerOn = true;
    };
    s(t, "pointerdown", (e) => {
      t.setPointerCapture(e.pointerId);
      i(e);
    });
    s(t, "pointermove", (e) => {
      if (e.pointerType === "mouse" || e.buttons !== 0) {
        i(e);
      }
    });
    const n = (e) => {
      if (e.pointerType !== "mouse" || e.type !== "pointerup") {
        this.pointerOn = false;
      }
    };
    s(t, "pointerup", n);
    s(t, "pointercancel", n);
    s(t, "pointerleave", n);
    s(window, "keydown", (e) => {
      if (e.target instanceof HTMLInputElement) {
        return;
      }
      const o = e.key.toLowerCase();
      if (/^(arrow(left|right|up|down)|[wasd])$/.test(o)) {
        e.preventDefault();
        this.keys.add(o);
      }
    });
    s(window, "keyup", (e) => this.keys.delete(e.key.toLowerCase()));
    s(window, "blur", () => this.keys.clear());
  }
  asked() {
    const t = (...e) => e.some((o) => this.keys.has(o));
    let s = 0;
    let i = 0;
    if (t("arrowleft", "a")) {
      s -= 1;
    }
    if (t("arrowright", "d")) {
      s += 1;
    }
    if (t("arrowup", "w")) {
      i += 1;
    }
    if (t("arrowdown", "s")) {
      i -= 1;
    }
    const n =
      s || i
        ? {
            x: s,
            y: i * 0.8,
          }
        : this.pointerOn
          ? {
              x: this.steer.x,
              y: -this.steer.y,
            }
          : null;
    if (n) {
      const e = this.next();
      if (!e) {
        return n;
      }
      const o = this.tmp.copy(e.at).sub(this.at);
      const c = o.length();
      const l = 1 + this.boost / 14;
      const r = o.dot(this.fore) / (c || 1);
      const p =
        dt * (1 - d.smoothstep(c / l, 10, 34)) * d.smoothstep(r, 0.55, 0.9);
      if (p <= 0) {
        return n;
      }
      const g = this.towardsRing(1);
      return {
        x: d.lerp(n.x, g.x, p),
        y: d.lerp(n.y, g.y, p),
      };
    }
    return this.towardsRing(0.55 + Math.min(0.45, this.boost / 40));
  }
  towardsRing(t) {
    const s = this.next();
    if (!s) {
      return {
        x: 0,
        y: 0,
      };
    }
    const i = this.tmp.copy(s.at).sub(this.at);
    const n = Math.hypot(i.x, i.z) || 1;
    let e = Math.atan2(i.x, i.z) - this.yaw;
    e = Math.atan2(Math.sin(e), Math.cos(e));
    const o = Math.atan2(i.y, n) - this.pitch;
    return {
      x: d.clamp(-e * 1.6, -t, t),
      y: d.clamp(o * 2.2, -t, t),
    };
  }
  next() {
    let t = null;
    let s = Infinity;
    for (const i of this.rings) {
      if (i.taken >= 0 || this.tmp2.copy(this.at).sub(i.at).dot(i.way) > 2) {
        continue;
      }
      const e = i.at.distanceToSquared(this.at);
      if (e < s) {
        s = e;
        t = i;
      }
    }
    return t;
  }
  fly(t) {
    const s = this.asked();
    const i = 1 - Math.exp(-t * 3.2);
    const n = 1 + this.boost / 26;
    this.turn += (-s.x * 0.95 * n - this.turn) * i;
    let e = s.y * 0.5;
    if (this.at.y > z - 1.5) {
      e = Math.min(e, (z - this.at.y) * 0.35);
    }
    if (this.at.y < E + 1.5) {
      e = Math.max(e, (E - this.at.y) * 0.35 + 0.02);
    }
    this.pitch += (e - this.pitch) * (1 - Math.exp(-t * 2.4));
    this.yaw += this.turn * t;
    const o = d.clamp(-this.turn * 0.95, -1.15, 1.15);
    this.roll += (o - this.roll) * (1 - Math.exp(-t * 4));
    const c = P - Math.sin(this.pitch) * 7;
    this.speed += (c - this.speed) * (1 - Math.exp(-t * 1.2));
    this.before.copy(this.at);
    this.fore.set(
      Math.sin(this.yaw) * Math.cos(this.pitch),
      Math.sin(this.pitch),
      Math.cos(this.yaw) * Math.cos(this.pitch),
    );
    this.boost *= Math.exp(-t * ut);
    this.at.addScaledVector(this.fore, (this.speed + this.boost) * t);
  }
  place(t) {
    const s = this.stage.camera;
    this.fore.set(
      Math.sin(this.yaw) * Math.cos(this.pitch),
      Math.sin(this.pitch),
      Math.cos(this.yaw) * Math.cos(this.pitch),
    );
    const i = Math.sin(this.clock * 2.3) * 0.02;
    this.plane.position.copy(this.at);
    this.plane.position.y += Math.sin(this.clock * 1.3) * 0.05;
    this.plane.rotation.set(-this.pitch + i, this.yaw, -this.roll);
    const n = this.tmp.set(
      Math.sin(this.yaw) * Math.cos(this.pitch * 0.5),
      Math.sin(this.pitch * 0.5),
      Math.cos(this.yaw) * Math.cos(this.pitch * 0.5),
    );
    const e = this.tmp2
      .copy(this.at)
      .addScaledVector(n, -3.3 - Math.min(this.boost, 16) * 0.05)
      .add(new m(0, 0.95, 0));
    this.eye.lerp(e, t);
    s.position.copy(this.eye);
    const o = D + Math.min(this.boost, 22) * 0.75;
    if (Math.abs(s.fov - o) > 0.01) {
      s.fov = o;
      s.updateProjectionMatrix();
    }
    s.up.set(0, 1, 0).applyAxisAngle(this.fore, -this.roll * 0.3);
    s.lookAt(this.tmp.copy(this.at).addScaledVector(this.fore, 5));
  }
  thread(t) {
    let s = true;
    for (const n of this.rings) {
      if (n.taken >= 0) {
        n.taken += t;
        const c = Math.min(1, n.taken / 0.7);
        n.mesh.scale.setScalar(1 + c * 1.6);
        n.glow.value = (1 - c) * 3;
        if (c >= 1) {
          this.string(n);
        }
        continue;
      }
      const e = this.tmp.copy(this.before).sub(n.at).dot(n.way);
      const o = this.tmp2.copy(this.at).sub(n.at).dot(n.way);
      if (e < 0 && o >= 0) {
        const c = e / (e - o);
        const l = this.tmp.copy(this.before).lerp(this.at, c).sub(n.at);
        if (l.length() < F * 1.2) {
          n.taken = 0;
          this.count++;
          this.boost += lt;
          this.cb.onRing(this.count);
          if (this.count % B === 0) {
            this.setTime((this.time + 1) % TIME_PRESETS.length);
          }
          continue;
        }
        if (l.length() < 16) {
          this.missed();
          this.string(n);
          continue;
        }
      }
      if (o > 30) {
        this.missed();
        this.string(n);
      }
      if (n.at.distanceTo(this.at) < (1 + this.boost / 20) * 190 * 2) {
        s = false;
      }
    }
    if (s) {
      this.restring();
    }
    const i = this.next();
    for (const n of this.rings) {
      if (n.taken >= 0) {
        continue;
      }
      const e = n === i ? 1 + Math.sin(this.clock * 4) * 0.35 : 0.55;
      n.glow.value += (e - n.glow.value) * Math.min(1, t * 6);
    }
    return i;
  }
  missed() {
    if (!(this.clock - this.missedAt < 2)) {
      this.missedAt = this.clock;
      this.boost *= pt;
      if (this.count !== 0) {
        this.count = 0;
        this.cb.onRing(0);
      }
    }
  }
  mark(t) {
    if (!t) {
      return;
    }
    const s = this.stage.camera;
    const i = this.stage.canvas;
    const n = i.clientWidth;
    const e = i.clientHeight;
    const o = this.tmp.copy(t.at).applyMatrix4(s.matrixWorldInverse);
    const c = o.z > 0;
    o.applyMatrix4(s.projectionMatrix);
    let l = o.x;
    let r = o.y;
    if (c) {
      l = -l;
      r = -r;
    }
    const p = 0.86;
    const g = c || Math.abs(l) > p || Math.abs(r) > p;
    if (g) {
      const S = p / Math.max(Math.abs(l), Math.abs(r), 0.001);
      const v = c ? Math.max(S, 1000) : S;
      l = d.clamp(l * v, -p, p);
      r = d.clamp(r * v, -p, p);
    }
    this.cb.onMarker({
      x: (l * 0.5 + 0.5) * n,
      y: (-r * 0.5 + 0.5) * e,
      off: g,
      angle: Math.atan2(-r, l),
      distance: t.at.distanceTo(this.at) * C,
    });
  }
  frame(t) {
    const s = this.paused ? 0 : t;
    this.clock += s;
    this.moveLight(t);
    if (s > 0) {
      this.fly(s);
    }
    this.place(s > 0 ? 1 - Math.exp(-s * 5) : 0);
    const i = this.thread(s);
    this.stage.camera.updateMatrixWorld();
    this.mark(i);
    this.sunLight.position.copy(this.at).addScaledVector(this.light.sun, 50);
    this.sunLight.target.position.copy(this.at);
    this.sea.update(s, this.stage.camera.position, this.stage.camera.far);
    this.factsIn -= t;
    if (this.factsIn <= 0) {
      this.factsIn = 0.2;
      this.cb.onFacts({
        height: (this.at.y - O) * C,
        speed: (this.speed + this.boost) * C * 3.6 * 0.02,
        rings: this.count,
      });
    }
  }
  dispose() {
    this.stop();
    for (const t of this.removers) {
      t();
    }
    this.sea.dispose();
    for (const t of this.owned) {
      t.dispose();
    }
  }
}
const formatDistance = (h, t) =>
  (Math.round(h / t) * t).toLocaleString("en-GB");
const yt = [
  {
    keys: ["move"],
    touch: ["swipe"],
    does: "Steer",
  },
  {
    keys: [],
    art: f.jsx("svg", {
      className: "glyph glyph--ring",
      viewBox: "0 0 28 28",
      children: f.jsx("circle", {
        cx: "14",
        cy: "14",
        r: "10",
      }),
    }),
    does: "Thread a ring for a boost",
  },
  {
    keys: ["Space"],
    does: "Pause",
  },
];
const wt = TIME_PRESETS.map((h) => h.name);
function CloudFlightApp() {
  const h = y.useRef(null);
  const t = y.useRef(null);
  const [s, i] = y.useState(false);
  const [n, e] = y.useState(null);
  const [o, c] = y.useState(0);
  const [l, r] = y.useState(TIME_INDEX);
  const [p, g] = y.useState(false);
  const { mount: S, error: v } = Q(
    {
      bloom: {
        strength: 0.3,
        radius: 0.6,
        threshold: 1.5,
      },
      fov: D,
      far: 1200,
      maxPixelRatio: ht,
    },
    (b) => {
      const k = new mt(b, {
        onReady: () => i(true),
        onFacts: e,
        onRing: c,
        onTime: r,
        onMarker: (w) => {
          const x = t.current;
          if (!x) {
            return;
          }
          x.style.transform = `translate(${w.x}px, ${w.y}px)`;
          x.classList.toggle("is-off", w.off);
          x.style.setProperty("--turn", `${w.angle}rad`);
          const N = x.lastElementChild;
          if (N) {
            N.textContent = `${formatDistance(w.distance, 10)} m`;
          }
        },
      });
      h.current = k;
      return () => {
        k.dispose();
        h.current = null;
      };
    },
  );
  y.useEffect(() => {
    if (h.current) {
      h.current.paused = p;
    }
  }, [p, s]);
  y.useEffect(() => {
    const b = (k) => {
      if (!(k.target instanceof HTMLInputElement)) {
        if (k.key === " ") {
          k.preventDefault();
          g((w) => !w);
        }
      }
    };
    addEventListener("keydown", b);
    return () => removeEventListener("keydown", b);
  }, []);
  return f.jsx(tt, {
    slug: "flight",
    stage: S,
    error: v,
    loading: s ? null : "Raising the clouds",
    hud: f.jsx(nt, {
      n: o,
      unit: ["ring", "rings"],
      run: B,
    }),
    controls: yt,
    coachFoot: "Three rings in a row and the day moves on",
    quiet: true,
    dockLabel: "Cloud flight",
    dock: f.jsxs(f.Fragment, {
      children: [
        f.jsx(st, {
          items: [
            ["Height", n ? `${formatDistance(n.height, 10)} m` : "…"],
            ["Speed", n ? `${Math.round(n.speed)} km/h` : "…"],
          ],
        }),
        f.jsx(A, {}),
        f.jsx(et, {
          label: "Time of day",
          steps: wt,
          at: l,
        }),
        f.jsx(A, {}),
        f.jsx(it, {
          paused: p,
          onToggle: () => g((b) => !b),
        }),
      ],
    }),
    children: f.jsxs("div", {
      className: "flight__marker",
      ref: t,
      "aria-hidden": "true",
      children: [
        f.jsxs("svg", {
          viewBox: "0 0 28 28",
          children: [
            f.jsx("circle", {
              cx: "14",
              cy: "14",
              r: "9",
              className: "flight__ring",
            }),
            f.jsx("path", {
              d: "M22 14l-5-4v8z",
              className: "flight__arrow",
            }),
          ],
        }),
        f.jsx("span", {}),
      ],
    }),
  });
}
export { CloudFlightApp as default };
