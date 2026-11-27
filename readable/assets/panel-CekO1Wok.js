/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: panel-CekO1Wok.js
 * Original SHA-256: dcbb9e7a106969c08feca55cf4719caa36efff194ad0373b9222ae0866b2bf40
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/panel-CekO1Wok.js.
 */
var Wi = Object.defineProperty;
var Yi = (n, t, e) =>
  t in n
    ? Wi(n, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: e,
      })
    : (n[t] = e);
var w = (n, t, e) => Yi(n, typeof t != "symbol" ? t + "" : t, e);
import {
  s as ps,
  r as ne,
  a as Ji,
} from "./values-BVj0PxuC.js"; /*! Tweakpane 4.0.3 (c) 2016 cocopon, licensed under the MIT license. */
function A(n) {
  return n == null;
}
function yn(n) {
  return n !== null && typeof n == "object";
}
function un(n) {
  return n !== null && typeof n == "object";
}
function Xi(n, t) {
  if (n.length !== t.length) {
    return false;
  }
  for (let e = 0; e < n.length; e++) {
    if (n[e] !== t[e]) {
      return false;
    }
  }
  return true;
}
function Ot(n, t) {
  return Array.from(new Set([...Object.keys(n), ...Object.keys(t)])).reduce(
    (s, i) => {
      const r = n[i];
      const o = t[i];
      if (un(r) && un(o)) {
        return Object.assign(Object.assign({}, s), {
          [i]: Ot(r, o),
        });
      } else {
        return Object.assign(Object.assign({}, s), {
          [i]: i in t ? o : r,
        });
      }
    },
    {},
  );
}
function xn(n) {
  if (yn(n)) {
    return "target" in n;
  } else {
    return false;
  }
}
const Qi = {
  alreadydisposed: () => "View has been already disposed",
  invalidparams: (n) => `Invalid parameters for '${n.name}'`,
  nomatchingcontroller: (n) => `No matching controller for '${n.key}'`,
  nomatchingview: (n) => `No matching view for '${JSON.stringify(n.params)}'`,
  notbindable: () => "Value is not bindable",
  notcompatible: (n) => `Not compatible with  plugin '${n.id}'`,
  propertynotfound: (n) => `Property '${n.name}' not found`,
  shouldneverhappen: () => "This error should never happen",
};
class B {
  static alreadyDisposed() {
    return new B({
      type: "alreadydisposed",
    });
  }
  static notBindable() {
    return new B({
      type: "notbindable",
    });
  }
  static notCompatible(t, e) {
    return new B({
      type: "notcompatible",
      context: {
        id: `${t}.${e}`,
      },
    });
  }
  static propertyNotFound(t) {
    return new B({
      type: "propertynotfound",
      context: {
        name: t,
      },
    });
  }
  static shouldNeverHappen() {
    return new B({
      type: "shouldneverhappen",
    });
  }
  constructor(t) {
    this.message = Qi[t.type](t.context) ?? "Unexpected error";
    this.name = this.constructor.name;
    this.stack = new Error(this.message).stack;
    this.type = t.type;
  }
  toString() {
    return this.message;
  }
}
class Ne {
  constructor(t, e) {
    this.obj_ = t;
    this.key = e;
  }
  static isBindable(t) {
    return t !== null && (typeof t == "object" || typeof t == "function");
  }
  read() {
    return this.obj_[this.key];
  }
  write(t) {
    this.obj_[this.key] = t;
  }
  writeProperty(t, e) {
    const s = this.read();
    if (!Ne.isBindable(s)) {
      throw B.notBindable();
    }
    if (!(t in s)) {
      throw B.propertyNotFound(t);
    }
    s[t] = e;
  }
}
class j {
  constructor() {
    this.observers_ = {};
  }
  on(t, e, s) {
    let r = this.observers_[t];
    r ||= this.observers_[t] = [];
    r.push({
      handler: e,
      key: (s == null ? undefined : s.key) ?? e,
    });
    return this;
  }
  off(t, e) {
    const s = this.observers_[t];
    if (s) {
      this.observers_[t] = s.filter((i) => i.key !== e);
    }
    return this;
  }
  emit(t, e) {
    const s = this.observers_[t];
    if (s) {
      s.forEach((i) => {
        i.handler(e);
      });
    }
  }
}
class Zi {
  constructor(t, e) {
    this.constraint_ = e == null ? undefined : e.constraint;
    this.equals_ = (e == null ? undefined : e.equals) ?? ((i, r) => i === r);
    this.emitter = new j();
    this.rawValue_ = t;
  }
  get constraint() {
    return this.constraint_;
  }
  get rawValue() {
    return this.rawValue_;
  }
  set rawValue(t) {
    this.setRawValue(t, {
      forceEmit: false,
      last: true,
    });
  }
  setRawValue(t, e) {
    const s = e ?? {
      forceEmit: false,
      last: true,
    };
    const i = this.constraint_ ? this.constraint_.constrain(t) : t;
    const r = this.rawValue_;
    if (!this.equals_(r, i) || !!s.forceEmit) {
      this.emitter.emit("beforechange", {
        sender: this,
      });
      this.rawValue_ = i;
      this.emitter.emit("change", {
        options: s,
        previousRawValue: r,
        rawValue: i,
        sender: this,
      });
    }
  }
}
class tr {
  constructor(t) {
    this.emitter = new j();
    this.value_ = t;
  }
  get rawValue() {
    return this.value_;
  }
  set rawValue(t) {
    this.setRawValue(t, {
      forceEmit: false,
      last: true,
    });
  }
  setRawValue(t, e) {
    const s = e ?? {
      forceEmit: false,
      last: true,
    };
    const i = this.value_;
    if (i !== t || !!s.forceEmit) {
      this.emitter.emit("beforechange", {
        sender: this,
      });
      this.value_ = t;
      this.emitter.emit("change", {
        options: s,
        previousRawValue: i,
        rawValue: this.value_,
        sender: this,
      });
    }
  }
}
class er {
  constructor(t) {
    this.emitter = new j();
    this.onValueBeforeChange_ = this.onValueBeforeChange_.bind(this);
    this.onValueChange_ = this.onValueChange_.bind(this);
    this.value_ = t;
    this.value_.emitter.on("beforechange", this.onValueBeforeChange_);
    this.value_.emitter.on("change", this.onValueChange_);
  }
  get rawValue() {
    return this.value_.rawValue;
  }
  onValueBeforeChange_(t) {
    this.emitter.emit(
      "beforechange",
      Object.assign(Object.assign({}, t), {
        sender: this,
      }),
    );
  }
  onValueChange_(t) {
    this.emitter.emit(
      "change",
      Object.assign(Object.assign({}, t), {
        sender: this,
      }),
    );
  }
}
function T(n, t) {
  const e = t == null ? undefined : t.constraint;
  const s = t == null ? undefined : t.equals;
  if (!e && !s) {
    return new tr(n);
  } else {
    return new Zi(n, t);
  }
}
function nr(n) {
  return [
    new er(n),
    (t, e) => {
      n.setRawValue(t, e);
    },
  ];
}
class y {
  constructor(t) {
    this.emitter = new j();
    this.valMap_ = t;
    for (const e in this.valMap_) {
      this.valMap_[e].emitter.on("change", () => {
        this.emitter.emit("change", {
          key: e,
          sender: this,
        });
      });
    }
  }
  static createCore(t) {
    return Object.keys(t).reduce(
      (s, i) =>
        Object.assign(s, {
          [i]: T(t[i]),
        }),
      {},
    );
  }
  static fromObject(t) {
    const e = this.createCore(t);
    return new y(e);
  }
  get(t) {
    return this.valMap_[t].rawValue;
  }
  set(t, e) {
    this.valMap_[t].rawValue = e;
  }
  value(t) {
    return this.valMap_[t];
  }
}
class ue {
  constructor(t) {
    this.values = y.fromObject({
      max: t.max,
      min: t.min,
    });
  }
  constrain(t) {
    const e = this.values.get("max");
    const s = this.values.get("min");
    return Math.min(Math.max(t, s), e);
  }
}
class sr {
  constructor(t) {
    this.values = y.fromObject({
      max: t.max,
      min: t.min,
    });
  }
  constrain(t) {
    const e = this.values.get("max");
    const s = this.values.get("min");
    let i = t;
    if (!A(s)) {
      i = Math.max(i, s);
    }
    if (!A(e)) {
      i = Math.min(i, e);
    }
    return i;
  }
}
class ir {
  constructor(t, e = 0) {
    this.step = t;
    this.origin = e;
  }
  constrain(t) {
    const e = this.origin % this.step;
    const s = Math.round((t - e) / this.step);
    return e + s * this.step;
  }
}
class rr {
  constructor(t) {
    this.text = t;
  }
  evaluate() {
    return Number(this.text);
  }
  toString() {
    return this.text;
  }
}
const or = {
  "**": (n, t) => Math.pow(n, t),
  "*": (n, t) => n * t,
  "/": (n, t) => n / t,
  "%": (n, t) => n % t,
  "+": (n, t) => n + t,
  "-": (n, t) => n - t,
  "<<": (n, t) => n << t,
  ">>": (n, t) => n >> t,
  ">>>": (n, t) => n >>> t,
  "&": (n, t) => n & t,
  "^": (n, t) => n ^ t,
  "|": (n, t) => n | t,
};
class ar {
  constructor(t, e, s) {
    this.left = e;
    this.operator = t;
    this.right = s;
  }
  evaluate() {
    const t = or[this.operator];
    if (!t) {
      throw new Error(`unexpected binary operator: '${this.operator}`);
    }
    return t(this.left.evaluate(), this.right.evaluate());
  }
  toString() {
    return [
      "b(",
      this.left.toString(),
      this.operator,
      this.right.toString(),
      ")",
    ].join(" ");
  }
}
const lr = {
  "+": (n) => n,
  "-": (n) => -n,
  "~": (n) => ~n,
};
class cr {
  constructor(t, e) {
    this.operator = t;
    this.expression = e;
  }
  evaluate() {
    const t = lr[this.operator];
    if (!t) {
      throw new Error(`unexpected unary operator: '${this.operator}`);
    }
    return t(this.expression.evaluate());
  }
  toString() {
    return ["u(", this.operator, this.expression.toString(), ")"].join(" ");
  }
}
function Cn(n) {
  return (t, e) => {
    for (let s = 0; s < n.length; s++) {
      const i = n[s](t, e);
      if (i !== "") {
        return i;
      }
    }
    return "";
  };
}
function ae(n, t) {
  const s = n.substr(t).match(/^\s+/);
  return (s && s[0]) ?? "";
}
function pr(n, t) {
  const e = n.substr(t, 1);
  if (e.match(/^[1-9]$/)) {
    return e;
  } else {
    return "";
  }
}
function le(n, t) {
  const s = n.substr(t).match(/^[0-9]+/);
  return (s && s[0]) ?? "";
}
function dr(n, t) {
  const e = le(n, t);
  if (e !== "") {
    return e;
  }
  const s = n.substr(t, 1);
  t += 1;
  if (s !== "-" && s !== "+") {
    return "";
  }
  const i = le(n, t);
  if (i === "") {
    return "";
  } else {
    return s + i;
  }
}
function kn(n, t) {
  const e = n.substr(t, 1);
  t += 1;
  if (e.toLowerCase() !== "e") {
    return "";
  }
  const s = dr(n, t);
  if (s === "") {
    return "";
  } else {
    return e + s;
  }
}
function Ns(n, t) {
  const e = n.substr(t, 1);
  if (e === "0") {
    return e;
  }
  const s = pr(n, t);
  t += s.length;
  if (s === "") {
    return "";
  } else {
    return s + le(n, t);
  }
}
function hr(n, t) {
  const e = Ns(n, t);
  t += e.length;
  if (e === "") {
    return "";
  }
  const s = n.substr(t, 1);
  t += s.length;
  if (s !== ".") {
    return "";
  }
  const i = le(n, t);
  t += i.length;
  return e + s + i + kn(n, t);
}
function ur(n, t) {
  const e = n.substr(t, 1);
  t += e.length;
  if (e !== ".") {
    return "";
  }
  const s = le(n, t);
  t += s.length;
  if (s === "") {
    return "";
  } else {
    return e + s + kn(n, t);
  }
}
function vr(n, t) {
  const e = Ns(n, t);
  t += e.length;
  if (e === "") {
    return "";
  } else {
    return e + kn(n, t);
  }
}
const mr = Cn([hr, ur, vr]);
function br(n, t) {
  const s = n.substr(t).match(/^[01]+/);
  return (s && s[0]) ?? "";
}
function fr(n, t) {
  const e = n.substr(t, 2);
  t += e.length;
  if (e.toLowerCase() !== "0b") {
    return "";
  }
  const s = br(n, t);
  if (s === "") {
    return "";
  } else {
    return e + s;
  }
}
function gr(n, t) {
  const s = n.substr(t).match(/^[0-7]+/);
  return (s && s[0]) ?? "";
}
function _r(n, t) {
  const e = n.substr(t, 2);
  t += e.length;
  if (e.toLowerCase() !== "0o") {
    return "";
  }
  const s = gr(n, t);
  if (s === "") {
    return "";
  } else {
    return e + s;
  }
}
function wr(n, t) {
  const s = n.substr(t).match(/^[0-9a-f]+/i);
  return (s && s[0]) ?? "";
}
function yr(n, t) {
  const e = n.substr(t, 2);
  t += e.length;
  if (e.toLowerCase() !== "0x") {
    return "";
  }
  const s = wr(n, t);
  if (s === "") {
    return "";
  } else {
    return e + s;
  }
}
const xr = Cn([fr, _r, yr]);
const Cr = Cn([xr, mr]);
function kr(n, t) {
  const e = Cr(n, t);
  t += e.length;
  if (e === "") {
    return null;
  } else {
    return {
      evaluable: new rr(e),
      cursor: t,
    };
  }
}
function Pr(n, t) {
  const e = n.substr(t, 1);
  t += e.length;
  if (e !== "(") {
    return null;
  }
  const s = Is(n, t);
  if (!s) {
    return null;
  }
  t = s.cursor;
  t += ae(n, t).length;
  const i = n.substr(t, 1);
  t += i.length;
  if (i !== ")") {
    return null;
  } else {
    return {
      evaluable: s.evaluable,
      cursor: t,
    };
  }
}
function Er(n, t) {
  return kr(n, t) ?? Pr(n, t);
}
function js(n, t) {
  const e = Er(n, t);
  if (e) {
    return e;
  }
  const s = n.substr(t, 1);
  t += s.length;
  if (s !== "+" && s !== "-" && s !== "~") {
    return null;
  }
  const i = js(n, t);
  if (i) {
    t = i.cursor;
    return {
      cursor: t,
      evaluable: new cr(s, i.evaluable),
    };
  } else {
    return null;
  }
}
function Vr(n, t, e) {
  e += ae(t, e).length;
  const s = n.filter((i) => t.startsWith(i, e))[0];
  if (s) {
    e += s.length;
    e += ae(t, e).length;
    return {
      cursor: e,
      operator: s,
    };
  } else {
    return null;
  }
}
function Sr(n, t) {
  return (e, s) => {
    const i = n(e, s);
    if (!i) {
      return null;
    }
    s = i.cursor;
    let r = i.evaluable;
    while (true) {
      const o = Vr(t, e, s);
      if (!o) {
        break;
      }
      s = o.cursor;
      const c = n(e, s);
      if (!c) {
        return null;
      }
      s = c.cursor;
      r = new ar(o.operator, r, c.evaluable);
    }
    if (r) {
      return {
        cursor: s,
        evaluable: r,
      };
    } else {
      return null;
    }
  };
}
const Lr = [
  ["**"],
  ["*", "/", "%"],
  ["+", "-"],
  ["<<", ">>>", ">>"],
  ["&"],
  ["^"],
  ["|"],
].reduce((n, t) => Sr(n, t), js);
function Is(n, t) {
  t += ae(n, t).length;
  return Lr(n, t);
}
function Mr(n) {
  const t = Is(n, 0);
  if (!t || t.cursor + ae(n, t.cursor).length !== n.length) {
    return null;
  } else {
    return t.evaluable;
  }
}
function vt(n) {
  const e = Mr(n);
  return (e == null ? undefined : e.evaluate()) ?? null;
}
function Fs(n) {
  if (typeof n == "number") {
    return n;
  }
  if (typeof n == "string") {
    const t = vt(n);
    if (!A(t)) {
      return t;
    }
  }
  return 0;
}
function Ar(n) {
  return String(n);
}
function X(n) {
  return (t) => t.toFixed(Math.max(Math.min(n, 20), 0));
}
function M(n, t, e, s, i) {
  const r = (n - t) / (e - t);
  return s + r * (i - s);
}
function ds(n) {
  return String(n.toFixed(10)).split(".")[1].replace(/0+$/, "").length;
}
function K(n, t, e) {
  return Math.min(Math.max(n, t), e);
}
function zs(n, t) {
  return ((n % t) + t) % t;
}
function Or(n, t) {
  if (A(n.step)) {
    return Math.max(ds(t), 2);
  } else {
    return ds(n.step);
  }
}
function Ks(n) {
  return n.step ?? 1;
}
function qs(n, t) {
  const s = Math.abs(n.step ?? t);
  if (s === 0) {
    return 0.1;
  } else {
    return Math.pow(10, Math.floor(Math.log10(s)) - 1);
  }
}
function Us(n, t) {
  if (A(n.step)) {
    return null;
  } else {
    return new ir(n.step, t);
  }
}
function Hs(n) {
  if (!A(n.max) && !A(n.min)) {
    return new ue({
      max: n.max,
      min: n.min,
    });
  } else if (!A(n.max) || !A(n.min)) {
    return new sr({
      max: n.max,
      min: n.min,
    });
  } else {
    return null;
  }
}
function Gs(n, t) {
  return {
    formatter: n.format ?? X(Or(n, t)),
    keyScale: n.keyScale ?? Ks(n),
    pointerScale: n.pointerScale ?? qs(n, t),
  };
}
function Ws(n) {
  return {
    format: n.optional.function,
    keyScale: n.optional.number,
    max: n.optional.number,
    min: n.optional.number,
    pointerScale: n.optional.number,
    step: n.optional.number,
  };
}
function Pn(n) {
  return {
    constraint: n.constraint,
    textProps: y.fromObject(Gs(n.params, n.initialValue)),
  };
}
class Bt {
  constructor(t) {
    this.controller = t;
  }
  get element() {
    return this.controller.view.element;
  }
  get disabled() {
    return this.controller.viewProps.get("disabled");
  }
  set disabled(t) {
    this.controller.viewProps.set("disabled", t);
  }
  get hidden() {
    return this.controller.viewProps.get("hidden");
  }
  set hidden(t) {
    this.controller.viewProps.set("hidden", t);
  }
  dispose() {
    this.controller.viewProps.set("disposed", true);
  }
  importState(t) {
    return this.controller.importState(t);
  }
  exportState() {
    return this.controller.exportState();
  }
}
class qe {
  constructor(t) {
    this.target = t;
  }
}
class ve extends qe {
  constructor(t, e, s) {
    super(t);
    this.value = e;
    this.last = s ?? true;
  }
}
class Tr extends qe {
  constructor(t, e) {
    super(t);
    this.expanded = e;
  }
}
class $r extends qe {
  constructor(t, e) {
    super(t);
    this.index = e;
  }
}
class Br extends qe {
  constructor(t, e) {
    super(t);
    this.native = e;
  }
}
class ce extends Bt {
  constructor(t) {
    super(t);
    this.onValueChange_ = this.onValueChange_.bind(this);
    this.emitter_ = new j();
    this.controller.value.emitter.on("change", this.onValueChange_);
  }
  get label() {
    return this.controller.labelController.props.get("label");
  }
  set label(t) {
    this.controller.labelController.props.set("label", t);
  }
  get key() {
    return this.controller.value.binding.target.key;
  }
  get tag() {
    return this.controller.tag;
  }
  set tag(t) {
    this.controller.tag = t;
  }
  on(t, e) {
    const s = e.bind(this);
    this.emitter_.on(
      t,
      (i) => {
        s(i);
      },
      {
        key: e,
      },
    );
    return this;
  }
  off(t, e) {
    this.emitter_.off(t, e);
    return this;
  }
  refresh() {
    this.controller.value.fetch();
  }
  onValueChange_(t) {
    const e = this.controller.value;
    this.emitter_.emit(
      "change",
      new ve(this, e.binding.target.read(), t.options.last),
    );
  }
}
class Dr {
  constructor(t, e) {
    this.onValueBeforeChange_ = this.onValueBeforeChange_.bind(this);
    this.onValueChange_ = this.onValueChange_.bind(this);
    this.binding = e;
    this.value_ = t;
    this.value_.emitter.on("beforechange", this.onValueBeforeChange_);
    this.value_.emitter.on("change", this.onValueChange_);
    this.emitter = new j();
  }
  get rawValue() {
    return this.value_.rawValue;
  }
  set rawValue(t) {
    this.value_.rawValue = t;
  }
  setRawValue(t, e) {
    this.value_.setRawValue(t, e);
  }
  fetch() {
    this.value_.rawValue = this.binding.read();
  }
  push() {
    this.binding.write(this.value_.rawValue);
  }
  onValueBeforeChange_(t) {
    this.emitter.emit(
      "beforechange",
      Object.assign(Object.assign({}, t), {
        sender: this,
      }),
    );
  }
  onValueChange_(t) {
    this.push();
    this.emitter.emit(
      "change",
      Object.assign(Object.assign({}, t), {
        sender: this,
      }),
    );
  }
}
function Rr(n) {
  if (!("binding" in n)) {
    return false;
  }
  const t = n.binding;
  return xn(t) && "read" in t && "write" in t;
}
function Nr(n, t) {
  const s = Object.keys(t).reduce((i, r) => {
    if (i === undefined) {
      return;
    }
    const o = t[r];
    const c = o(n[r]);
    if (c.succeeded) {
      return Object.assign(Object.assign({}, i), {
        [r]: c.value,
      });
    } else {
      return undefined;
    }
  }, {});
  return s;
}
function jr(n, t) {
  return n.reduce((e, s) => {
    if (e === undefined) {
      return;
    }
    const i = t(s);
    if (!!i.succeeded && i.value !== undefined) {
      return [...e, i.value];
    }
  }, []);
}
function Ir(n) {
  if (n === null) {
    return false;
  } else {
    return typeof n == "object";
  }
}
function pt(n) {
  return (t) => (e) => {
    if (!t && e === undefined) {
      return {
        succeeded: false,
        value: undefined,
      };
    }
    if (t && e === undefined) {
      return {
        succeeded: true,
        value: undefined,
      };
    }
    const s = n(e);
    if (s !== undefined) {
      return {
        succeeded: true,
        value: s,
      };
    } else {
      return {
        succeeded: false,
        value: undefined,
      };
    }
  };
}
function hs(n) {
  return {
    custom: (t) => pt(t)(n),
    boolean: pt((t) => (typeof t == "boolean" ? t : undefined))(n),
    number: pt((t) => (typeof t == "number" ? t : undefined))(n),
    string: pt((t) => (typeof t == "string" ? t : undefined))(n),
    function: pt((t) => (typeof t == "function" ? t : undefined))(n),
    constant: (t) => pt((e) => (e === t ? t : undefined))(n),
    raw: pt((t) => t)(n),
    object: (t) =>
      pt((e) => {
        if (Ir(e)) {
          return Nr(e, t);
        }
      })(n),
    array: (t) =>
      pt((e) => {
        if (Array.isArray(e)) {
          return jr(e, t);
        }
      })(n),
  };
}
const vn = {
  optional: hs(true),
  required: hs(false),
};
function $(n, t) {
  const e = t(vn);
  const s = vn.required.object(e)(n);
  if (s.succeeded) {
    return s.value;
  } else {
    return undefined;
  }
}
function Q(n, t, e, s) {
  if (t && !t(n)) {
    return false;
  }
  const i = $(n, e);
  if (i) {
    return s(i);
  } else {
    return false;
  }
}
function Z(n, t) {
  return Ot((n == null ? undefined : n()) ?? {}, t);
}
function At(n) {
  return "value" in n;
}
function Ys(n) {
  if (!yn(n) || !("binding" in n)) {
    return false;
  }
  const t = n.binding;
  return xn(t);
}
const rt = "http://www.w3.org/2000/svg";
function je(n) {
  n.offsetHeight;
}
function Fr(n, t) {
  const e = n.style.transition;
  n.style.transition = "none";
  t();
  n.style.transition = e;
}
function En(n) {
  return n.ontouchstart !== undefined;
}
function zr() {
  return globalThis;
}
function Kr() {
  return zr().document;
}
function qr(n) {
  const t = n.ownerDocument.defaultView;
  if (t && "document" in t) {
    return n.getContext("2d", {
      willReadFrequently: true,
    });
  } else {
    return null;
  }
}
const Ur = {
  check: '<path d="M2 8l4 4l8 -8"/>',
  dropdown: '<path d="M5 7h6l-3 3 z"/>',
  p2dpad:
    '<path d="M8 4v8"/><path d="M4 8h8"/><circle cx="12" cy="12" r="1.2"/>',
};
function Ue(n, t) {
  const e = n.createElementNS(rt, "svg");
  e.innerHTML = Ur[t];
  return e;
}
function Js(n, t, e) {
  n.insertBefore(t, n.children[e]);
}
function Vn(n) {
  if (n.parentElement) {
    n.parentElement.removeChild(n);
  }
}
function Xs(n) {
  while (n.children.length > 0) {
    n.removeChild(n.children[0]);
  }
}
function Hr(n) {
  while (n.childNodes.length > 0) {
    n.removeChild(n.childNodes[0]);
  }
}
function Qs(n) {
  if (n.relatedTarget) {
    return n.relatedTarget;
  } else if ("explicitOriginalTarget" in n) {
    return n.explicitOriginalTarget;
  } else {
    return null;
  }
}
function ut(n, t) {
  n.emitter.on("change", (e) => {
    t(e.rawValue);
  });
  t(n.rawValue);
}
function ot(n, t, e) {
  ut(n.value(t), e);
}
const Gr = "tp";
function E(n) {
  return (e, s) =>
    [Gr, "-", n, "v", e ? `_${e}` : "", s ? `-${s}` : ""].join("");
}
const se = E("lbl");
function Wr(n, t) {
  const e = n.createDocumentFragment();
  t.split(
    `
`,
  )
    .map((i) => n.createTextNode(i))
    .forEach((i, r) => {
      if (r > 0) {
        e.appendChild(n.createElement("br"));
      }
      e.appendChild(i);
    });
  return e;
}
class Zs {
  constructor(t, e) {
    this.element = t.createElement("div");
    this.element.classList.add(se());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("div");
    s.classList.add(se("l"));
    ot(e.props, "label", (r) => {
      if (A(r)) {
        this.element.classList.add(se(undefined, "nol"));
      } else {
        this.element.classList.remove(se(undefined, "nol"));
        Hr(s);
        s.appendChild(Wr(t, r));
      }
    });
    this.element.appendChild(s);
    this.labelElement = s;
    const i = t.createElement("div");
    i.classList.add(se("v"));
    this.element.appendChild(i);
    this.valueElement = i;
  }
}
class ti {
  constructor(t, e) {
    this.props = e.props;
    this.valueController = e.valueController;
    this.viewProps = e.valueController.viewProps;
    this.view = new Zs(t, {
      props: e.props,
      viewProps: this.viewProps,
    });
    this.view.valueElement.appendChild(this.valueController.view.element);
  }
  importProps(t) {
    return Q(
      t,
      null,
      (e) => ({
        label: e.optional.string,
      }),
      (e) => {
        this.props.set("label", e.label);
        return true;
      },
    );
  }
  exportProps() {
    return Z(null, {
      label: this.props.get("label"),
    });
  }
}
function Yr() {
  return ["veryfirst", "first", "last", "verylast"];
}
const us = E("");
const vs = {
  veryfirst: "vfst",
  first: "fst",
  last: "lst",
  verylast: "vlst",
};
class He {
  constructor(t) {
    this.parent_ = null;
    this.blade = t.blade;
    this.view = t.view;
    this.viewProps = t.viewProps;
    const e = this.view.element;
    this.blade.value("positions").emitter.on("change", () => {
      Yr().forEach((s) => {
        e.classList.remove(us(undefined, vs[s]));
      });
      this.blade.get("positions").forEach((s) => {
        e.classList.add(us(undefined, vs[s]));
      });
    });
    this.viewProps.handleDispose(() => {
      Vn(e);
    });
  }
  get parent() {
    return this.parent_;
  }
  set parent(t) {
    this.parent_ = t;
    this.viewProps.set("parent", this.parent_ ? this.parent_.viewProps : null);
  }
  importState(t) {
    return Q(
      t,
      null,
      (e) => ({
        disabled: e.required.boolean,
        hidden: e.required.boolean,
      }),
      (e) => {
        this.viewProps.importState(e);
        return true;
      },
    );
  }
  exportState() {
    return Z(null, Object.assign({}, this.viewProps.exportState()));
  }
}
class Tt extends He {
  constructor(t, e) {
    if (e.value !== e.valueController.value) {
      throw B.shouldNeverHappen();
    }
    const s = e.valueController.viewProps;
    const i = new ti(t, {
      blade: e.blade,
      props: e.props,
      valueController: e.valueController,
    });
    super(
      Object.assign(Object.assign({}, e), {
        view: new Zs(t, {
          props: e.props,
          viewProps: s,
        }),
        viewProps: s,
      }),
    );
    this.labelController = i;
    this.value = e.value;
    this.valueController = e.valueController;
    this.view.valueElement.appendChild(this.valueController.view.element);
  }
  importState(t) {
    return Q(
      t,
      (e) => {
        var s;
        var i;
        return (
          super.importState(e) &&
          this.labelController.importProps(e) &&
          (((i = (s = this.valueController).importProps) === null ||
          i === undefined
            ? undefined
            : i.call(s, t)) ??
            true)
        );
      },
      (e) => ({
        value: e.optional.raw,
      }),
      (e) => {
        if (e.value) {
          this.value.rawValue = e.value;
        }
        return true;
      },
    );
  }
  exportState() {
    var t;
    var e;
    return Z(
      () => super.exportState(),
      Object.assign(
        Object.assign(
          {
            value: this.value.rawValue,
          },
          this.labelController.exportProps(),
        ),
        ((e = (t = this.valueController).exportProps) === null ||
        e === undefined
          ? undefined
          : e.call(t)) ?? {},
      ),
    );
  }
}
function ms(n) {
  const t = Object.assign({}, n);
  delete t.value;
  return t;
}
class ei extends Tt {
  constructor(t, e) {
    super(t, e);
    this.tag = e.tag;
  }
  importState(t) {
    return Q(
      t,
      (e) => super.importState(ms(t)),
      (e) => ({
        tag: e.optional.string,
      }),
      (e) => {
        this.tag = e.tag;
        return true;
      },
    );
  }
  exportState() {
    return Z(() => ms(super.exportState()), {
      binding: {
        key: this.value.binding.target.key,
        value: this.value.binding.target.read(),
      },
      tag: this.tag,
    });
  }
}
function Jr(n) {
  return At(n) && Ys(n.value);
}
class Xr extends ei {
  importState(t) {
    return Q(
      t,
      (e) => super.importState(e),
      (e) => ({
        binding: e.required.object({
          value: e.required.raw,
        }),
      }),
      (e) => {
        this.value.binding.inject(e.binding.value);
        this.value.fetch();
        return true;
      },
    );
  }
}
function Qr(n) {
  return At(n) && Rr(n.value);
}
function ni(n, t) {
  while (n.length < t) {
    n.push(undefined);
  }
}
function Zr(n) {
  const t = [];
  ni(t, n);
  return t;
}
function to(n) {
  const t = n.indexOf(undefined);
  if (t < 0) {
    return n;
  } else {
    return n.slice(0, t);
  }
}
function eo(n, t) {
  const e = [...to(n), t];
  if (e.length > n.length) {
    e.splice(0, e.length - n.length);
  } else {
    ni(e, n.length);
  }
  return e;
}
class no {
  constructor(t) {
    this.emitter = new j();
    this.onTick_ = this.onTick_.bind(this);
    this.onValueBeforeChange_ = this.onValueBeforeChange_.bind(this);
    this.onValueChange_ = this.onValueChange_.bind(this);
    this.binding = t.binding;
    this.value_ = T(Zr(t.bufferSize));
    this.value_.emitter.on("beforechange", this.onValueBeforeChange_);
    this.value_.emitter.on("change", this.onValueChange_);
    this.ticker = t.ticker;
    this.ticker.emitter.on("tick", this.onTick_);
    this.fetch();
  }
  get rawValue() {
    return this.value_.rawValue;
  }
  set rawValue(t) {
    this.value_.rawValue = t;
  }
  setRawValue(t, e) {
    this.value_.setRawValue(t, e);
  }
  fetch() {
    this.value_.rawValue = eo(this.value_.rawValue, this.binding.read());
  }
  onTick_() {
    this.fetch();
  }
  onValueBeforeChange_(t) {
    this.emitter.emit(
      "beforechange",
      Object.assign(Object.assign({}, t), {
        sender: this,
      }),
    );
  }
  onValueChange_(t) {
    this.emitter.emit(
      "change",
      Object.assign(Object.assign({}, t), {
        sender: this,
      }),
    );
  }
}
function so(n) {
  if (!("binding" in n)) {
    return false;
  }
  const t = n.binding;
  return xn(t) && "read" in t && !("write" in t);
}
class io extends ei {
  exportState() {
    return Z(() => super.exportState(), {
      binding: {
        readonly: true,
      },
    });
  }
}
function ro(n) {
  return At(n) && so(n.value);
}
class oo extends Bt {
  get label() {
    return this.controller.labelController.props.get("label");
  }
  set label(t) {
    this.controller.labelController.props.set("label", t);
  }
  get title() {
    return this.controller.buttonController.props.get("title") ?? "";
  }
  set title(t) {
    this.controller.buttonController.props.set("title", t);
  }
  on(t, e) {
    const s = e.bind(this);
    this.controller.buttonController.emitter.on(t, (r) => {
      s(new Br(this, r.nativeEvent));
    });
    return this;
  }
  off(t, e) {
    this.controller.buttonController.emitter.off(t, e);
    return this;
  }
}
function ao(n, t, e) {
  if (e) {
    n.classList.add(t);
  } else {
    n.classList.remove(t);
  }
}
function Gt(n, t) {
  return (e) => {
    ao(n, t, e);
  };
}
function Sn(n, t) {
  ut(n, (e) => {
    t.textContent = e ?? "";
  });
}
const sn = E("btn");
class lo {
  constructor(t, e) {
    this.element = t.createElement("div");
    this.element.classList.add(sn());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("button");
    s.classList.add(sn("b"));
    e.viewProps.bindDisabled(s);
    this.element.appendChild(s);
    this.buttonElement = s;
    const i = t.createElement("div");
    i.classList.add(sn("t"));
    Sn(e.props.value("title"), i);
    this.buttonElement.appendChild(i);
  }
}
class co {
  constructor(t, e) {
    this.emitter = new j();
    this.onClick_ = this.onClick_.bind(this);
    this.props = e.props;
    this.viewProps = e.viewProps;
    this.view = new lo(t, {
      props: this.props,
      viewProps: this.viewProps,
    });
    this.view.buttonElement.addEventListener("click", this.onClick_);
  }
  importProps(t) {
    return Q(
      t,
      null,
      (e) => ({
        title: e.optional.string,
      }),
      (e) => {
        this.props.set("title", e.title);
        return true;
      },
    );
  }
  exportProps() {
    return Z(null, {
      title: this.props.get("title"),
    });
  }
  onClick_(t) {
    this.emitter.emit("click", {
      nativeEvent: t,
      sender: this,
    });
  }
}
class bs extends He {
  constructor(t, e) {
    const s = new co(t, {
      props: e.buttonProps,
      viewProps: e.viewProps,
    });
    const i = new ti(t, {
      blade: e.blade,
      props: e.labelProps,
      valueController: s,
    });
    super({
      blade: e.blade,
      view: i.view,
      viewProps: e.viewProps,
    });
    this.buttonController = s;
    this.labelController = i;
  }
  importState(t) {
    return Q(
      t,
      (e) =>
        super.importState(e) &&
        this.buttonController.importProps(e) &&
        this.labelController.importProps(e),
      () => ({}),
      () => true,
    );
  }
  exportState() {
    return Z(
      () => super.exportState(),
      Object.assign(
        Object.assign({}, this.buttonController.exportProps()),
        this.labelController.exportProps(),
      ),
    );
  }
}
class si {
  constructor(t) {
    const [e, s] = t.split("-");
    const i = e.split(".");
    this.major = parseInt(i[0], 10);
    this.minor = parseInt(i[1], 10);
    this.patch = parseInt(i[2], 10);
    this.prerelease = s ?? null;
  }
  toString() {
    const t = [this.major, this.minor, this.patch].join(".");
    if (this.prerelease !== null) {
      return [t, this.prerelease].join("-");
    } else {
      return t;
    }
  }
}
const Wt = new si("2.0.3");
function W(n) {
  return Object.assign(
    {
      core: Wt,
    },
    n,
  );
}
const po = W({
  id: "button",
  type: "blade",
  accept(n) {
    const t = $(n, (e) => ({
      title: e.required.string,
      view: e.required.constant("button"),
      label: e.optional.string,
    }));
    if (t) {
      return {
        params: t,
      };
    } else {
      return null;
    }
  },
  controller(n) {
    return new bs(n.document, {
      blade: n.blade,
      buttonProps: y.fromObject({
        title: n.params.title,
      }),
      labelProps: y.fromObject({
        label: n.params.label,
      }),
      viewProps: n.viewProps,
    });
  },
  api(n) {
    if (n.controller instanceof bs) {
      return new oo(n.controller);
    } else {
      return null;
    }
  },
});
function ho(n, t) {
  return n.addBlade(
    Object.assign(Object.assign({}, t), {
      view: "button",
    }),
  );
}
function uo(n, t) {
  return n.addBlade(
    Object.assign(Object.assign({}, t), {
      view: "folder",
    }),
  );
}
function vo(n, t) {
  return n.addBlade(
    Object.assign(Object.assign({}, t), {
      view: "tab",
    }),
  );
}
function mo(n) {
  if (yn(n)) {
    return "refresh" in n && typeof n.refresh == "function";
  } else {
    return false;
  }
}
function bo(n, t) {
  if (!Ne.isBindable(n)) {
    throw B.notBindable();
  }
  return new Ne(n, t);
}
class fo {
  constructor(t, e) {
    this.onRackValueChange_ = this.onRackValueChange_.bind(this);
    this.controller_ = t;
    this.emitter_ = new j();
    this.pool_ = e;
    this.controller_.rack.emitter.on("valuechange", this.onRackValueChange_);
  }
  get children() {
    return this.controller_.rack.children.map((t) => this.pool_.createApi(t));
  }
  addBinding(t, e, s) {
    const i = s ?? {};
    const r = this.controller_.element.ownerDocument;
    const o = this.pool_.createBinding(r, bo(t, e), i);
    const c = this.pool_.createBindingApi(o);
    return this.add(c, i.index);
  }
  addFolder(t) {
    return uo(this, t);
  }
  addButton(t) {
    return ho(this, t);
  }
  addTab(t) {
    return vo(this, t);
  }
  add(t, e) {
    const s = t.controller;
    this.controller_.rack.add(s, e);
    return t;
  }
  remove(t) {
    this.controller_.rack.remove(t.controller);
  }
  addBlade(t) {
    const e = this.controller_.element.ownerDocument;
    const s = this.pool_.createBlade(e, t);
    const i = this.pool_.createApi(s);
    return this.add(i, t.index);
  }
  on(t, e) {
    const s = e.bind(this);
    this.emitter_.on(
      t,
      (i) => {
        s(i);
      },
      {
        key: e,
      },
    );
    return this;
  }
  off(t, e) {
    this.emitter_.off(t, e);
    return this;
  }
  refresh() {
    this.children.forEach((t) => {
      if (mo(t)) {
        t.refresh();
      }
    });
  }
  onRackValueChange_(t) {
    const e = t.bladeController;
    const s = this.pool_.createApi(e);
    const i = Ys(e.value) ? e.value.binding : null;
    this.emitter_.emit(
      "change",
      new ve(s, i ? i.target.read() : e.value.rawValue, t.options.last),
    );
  }
}
class Ln extends Bt {
  constructor(t, e) {
    super(t);
    this.rackApi_ = new fo(t.rackController, e);
  }
  refresh() {
    this.rackApi_.refresh();
  }
}
class Mn extends He {
  constructor(t) {
    super({
      blade: t.blade,
      view: t.view,
      viewProps: t.rackController.viewProps,
    });
    this.rackController = t.rackController;
  }
  importState(t) {
    return Q(
      t,
      (e) => super.importState(e),
      (e) => ({
        children: e.required.array(e.required.raw),
      }),
      (e) =>
        this.rackController.rack.children.every((s, i) =>
          s.importState(e.children[i]),
        ),
    );
  }
  exportState() {
    return Z(() => super.exportState(), {
      children: this.rackController.rack.children.map((t) => t.exportState()),
    });
  }
}
function mn(n) {
  return "rackController" in n;
}
class go {
  constructor(t) {
    this.emitter = new j();
    this.items_ = [];
    this.cache_ = new Set();
    this.onSubListAdd_ = this.onSubListAdd_.bind(this);
    this.onSubListRemove_ = this.onSubListRemove_.bind(this);
    this.extract_ = t;
  }
  get items() {
    return this.items_;
  }
  allItems() {
    return Array.from(this.cache_);
  }
  find(t) {
    for (const e of this.allItems()) {
      if (t(e)) {
        return e;
      }
    }
    return null;
  }
  includes(t) {
    return this.cache_.has(t);
  }
  add(t, e) {
    if (this.includes(t)) {
      throw B.shouldNeverHappen();
    }
    const s = e !== undefined ? e : this.items_.length;
    this.items_.splice(s, 0, t);
    this.cache_.add(t);
    const i = this.extract_(t);
    if (i) {
      i.emitter.on("add", this.onSubListAdd_);
      i.emitter.on("remove", this.onSubListRemove_);
      i.allItems().forEach((r) => {
        this.cache_.add(r);
      });
    }
    this.emitter.emit("add", {
      index: s,
      item: t,
      root: this,
      target: this,
    });
  }
  remove(t) {
    const e = this.items_.indexOf(t);
    if (e < 0) {
      return;
    }
    this.items_.splice(e, 1);
    this.cache_.delete(t);
    const s = this.extract_(t);
    if (s) {
      s.allItems().forEach((i) => {
        this.cache_.delete(i);
      });
      s.emitter.off("add", this.onSubListAdd_);
      s.emitter.off("remove", this.onSubListRemove_);
    }
    this.emitter.emit("remove", {
      index: e,
      item: t,
      root: this,
      target: this,
    });
  }
  onSubListAdd_(t) {
    this.cache_.add(t.item);
    this.emitter.emit("add", {
      index: t.index,
      item: t.item,
      root: this,
      target: t.target,
    });
  }
  onSubListRemove_(t) {
    this.cache_.delete(t.item);
    this.emitter.emit("remove", {
      index: t.index,
      item: t.item,
      root: this,
      target: t.target,
    });
  }
}
function _o(n, t) {
  for (let e = 0; e < n.length; e++) {
    const s = n[e];
    if (At(s) && s.value === t) {
      return s;
    }
  }
  return null;
}
function wo(n) {
  if (mn(n)) {
    return n.rackController.rack.bcSet_;
  } else {
    return null;
  }
}
class yo {
  constructor(t) {
    var s;
    this.emitter = new j();
    this.onBladePositionsChange_ = this.onBladePositionsChange_.bind(this);
    this.onSetAdd_ = this.onSetAdd_.bind(this);
    this.onSetRemove_ = this.onSetRemove_.bind(this);
    this.onChildDispose_ = this.onChildDispose_.bind(this);
    this.onChildPositionsChange_ = this.onChildPositionsChange_.bind(this);
    this.onChildValueChange_ = this.onChildValueChange_.bind(this);
    this.onChildViewPropsChange_ = this.onChildViewPropsChange_.bind(this);
    this.onRackLayout_ = this.onRackLayout_.bind(this);
    this.onRackValueChange_ = this.onRackValueChange_.bind(this);
    this.blade_ = t.blade ?? null;
    if ((s = this.blade_) !== null && s !== undefined) {
      s.value("positions").emitter.on("change", this.onBladePositionsChange_);
    }
    this.viewProps = t.viewProps;
    this.bcSet_ = new go(wo);
    this.bcSet_.emitter.on("add", this.onSetAdd_);
    this.bcSet_.emitter.on("remove", this.onSetRemove_);
  }
  get children() {
    return this.bcSet_.items;
  }
  add(t, e) {
    var s;
    if ((s = t.parent) !== null && s !== undefined) {
      s.remove(t);
    }
    t.parent = this;
    this.bcSet_.add(t, e);
  }
  remove(t) {
    t.parent = null;
    this.bcSet_.remove(t);
  }
  find(t) {
    return this.bcSet_.allItems().filter(t);
  }
  onSetAdd_(t) {
    this.updatePositions_();
    const e = t.target === t.root;
    this.emitter.emit("add", {
      bladeController: t.item,
      index: t.index,
      root: e,
      sender: this,
    });
    if (!e) {
      return;
    }
    const s = t.item;
    s.viewProps.emitter.on("change", this.onChildViewPropsChange_);
    s.blade
      .value("positions")
      .emitter.on("change", this.onChildPositionsChange_);
    s.viewProps.handleDispose(this.onChildDispose_);
    if (At(s)) {
      s.value.emitter.on("change", this.onChildValueChange_);
    } else if (mn(s)) {
      const i = s.rackController.rack;
      if (i) {
        const r = i.emitter;
        r.on("layout", this.onRackLayout_);
        r.on("valuechange", this.onRackValueChange_);
      }
    }
  }
  onSetRemove_(t) {
    this.updatePositions_();
    const e = t.target === t.root;
    this.emitter.emit("remove", {
      bladeController: t.item,
      root: e,
      sender: this,
    });
    if (!e) {
      return;
    }
    const s = t.item;
    if (At(s)) {
      s.value.emitter.off("change", this.onChildValueChange_);
    } else if (mn(s)) {
      const i = s.rackController.rack;
      if (i) {
        const r = i.emitter;
        r.off("layout", this.onRackLayout_);
        r.off("valuechange", this.onRackValueChange_);
      }
    }
  }
  updatePositions_() {
    const t = this.bcSet_.items.filter((i) => !i.viewProps.get("hidden"));
    const e = t[0];
    const s = t[t.length - 1];
    this.bcSet_.items.forEach((i) => {
      const r = [];
      if (i === e) {
        r.push("first");
        if (
          !this.blade_ ||
          this.blade_.get("positions").includes("veryfirst")
        ) {
          r.push("veryfirst");
        }
      }
      if (i === s) {
        r.push("last");
        if (!this.blade_ || this.blade_.get("positions").includes("verylast")) {
          r.push("verylast");
        }
      }
      i.blade.set("positions", r);
    });
  }
  onChildPositionsChange_() {
    this.updatePositions_();
    this.emitter.emit("layout", {
      sender: this,
    });
  }
  onChildViewPropsChange_(t) {
    this.updatePositions_();
    this.emitter.emit("layout", {
      sender: this,
    });
  }
  onChildDispose_() {
    this.bcSet_.items
      .filter((e) => e.viewProps.get("disposed"))
      .forEach((e) => {
        this.bcSet_.remove(e);
      });
  }
  onChildValueChange_(t) {
    const e = _o(this.find(At), t.sender);
    if (!e) {
      throw B.alreadyDisposed();
    }
    this.emitter.emit("valuechange", {
      bladeController: e,
      options: t.options,
      sender: this,
    });
  }
  onRackLayout_(t) {
    this.updatePositions_();
    this.emitter.emit("layout", {
      sender: this,
    });
  }
  onRackValueChange_(t) {
    this.emitter.emit("valuechange", {
      bladeController: t.bladeController,
      options: t.options,
      sender: this,
    });
  }
  onBladePositionsChange_() {
    this.updatePositions_();
  }
}
class An {
  constructor(t) {
    this.onRackAdd_ = this.onRackAdd_.bind(this);
    this.onRackRemove_ = this.onRackRemove_.bind(this);
    this.element = t.element;
    this.viewProps = t.viewProps;
    const e = new yo({
      blade: t.root ? undefined : t.blade,
      viewProps: t.viewProps,
    });
    e.emitter.on("add", this.onRackAdd_);
    e.emitter.on("remove", this.onRackRemove_);
    this.rack = e;
    this.viewProps.handleDispose(() => {
      for (let s = this.rack.children.length - 1; s >= 0; s--) {
        this.rack.children[s].viewProps.set("disposed", true);
      }
    });
  }
  onRackAdd_(t) {
    if (t.root) {
      Js(this.element, t.bladeController.view.element, t.index);
    }
  }
  onRackRemove_(t) {
    if (t.root) {
      Vn(t.bladeController.view.element);
    }
  }
}
function Yt() {
  return new y({
    positions: T([], {
      equals: Xi,
    }),
  });
}
class me extends y {
  constructor(t) {
    super(t);
  }
  static create(t) {
    const e = {
      completed: true,
      expanded: t,
      expandedHeight: null,
      shouldFixHeight: false,
      temporaryExpanded: null,
    };
    const s = y.createCore(e);
    return new me(s);
  }
  get styleExpanded() {
    return this.get("temporaryExpanded") ?? this.get("expanded");
  }
  get styleHeight() {
    if (!this.styleExpanded) {
      return "0";
    }
    const t = this.get("expandedHeight");
    if (this.get("shouldFixHeight") && !A(t)) {
      return `${t}px`;
    } else {
      return "auto";
    }
  }
  bindExpandedClass(t, e) {
    const s = () => {
      if (this.styleExpanded) {
        t.classList.add(e);
      } else {
        t.classList.remove(e);
      }
    };
    ot(this, "expanded", s);
    ot(this, "temporaryExpanded", s);
  }
  cleanUpTransition() {
    this.set("shouldFixHeight", false);
    this.set("expandedHeight", null);
    this.set("completed", true);
  }
}
function xo(n, t) {
  let e = 0;
  Fr(t, () => {
    n.set("expandedHeight", null);
    n.set("temporaryExpanded", true);
    je(t);
    e = t.clientHeight;
    n.set("temporaryExpanded", null);
    je(t);
  });
  return e;
}
function fs(n, t) {
  t.style.height = n.styleHeight;
}
function On(n, t) {
  n.value("expanded").emitter.on("beforechange", () => {
    n.set("completed", false);
    if (A(n.get("expandedHeight"))) {
      const e = xo(n, t);
      if (e > 0) {
        n.set("expandedHeight", e);
      }
    }
    n.set("shouldFixHeight", true);
    je(t);
  });
  n.emitter.on("change", () => {
    fs(n, t);
  });
  fs(n, t);
  t.addEventListener("transitionend", (e) => {
    if (e.propertyName === "height") {
      n.cleanUpTransition();
    }
  });
}
class Ge extends Ln {
  constructor(t, e) {
    super(t, e);
    this.emitter_ = new j();
    this.controller.foldable.value("expanded").emitter.on("change", (s) => {
      this.emitter_.emit("fold", new Tr(this, s.sender.rawValue));
    });
    this.rackApi_.on("change", (s) => {
      this.emitter_.emit("change", s);
    });
  }
  get expanded() {
    return this.controller.foldable.get("expanded");
  }
  set expanded(t) {
    this.controller.foldable.set("expanded", t);
  }
  get title() {
    return this.controller.props.get("title");
  }
  set title(t) {
    this.controller.props.set("title", t);
  }
  get children() {
    return this.rackApi_.children;
  }
  addBinding(t, e, s) {
    return this.rackApi_.addBinding(t, e, s);
  }
  addFolder(t) {
    return this.rackApi_.addFolder(t);
  }
  addButton(t) {
    return this.rackApi_.addButton(t);
  }
  addTab(t) {
    return this.rackApi_.addTab(t);
  }
  add(t, e) {
    return this.rackApi_.add(t, e);
  }
  remove(t) {
    this.rackApi_.remove(t);
  }
  addBlade(t) {
    return this.rackApi_.addBlade(t);
  }
  on(t, e) {
    const s = e.bind(this);
    this.emitter_.on(
      t,
      (i) => {
        s(i);
      },
      {
        key: e,
      },
    );
    return this;
  }
  off(t, e) {
    this.emitter_.off(t, e);
    return this;
  }
}
const ii = E("cnt");
class Co {
  constructor(t, e) {
    this.className_ = E(e.viewName ?? "fld");
    this.element = t.createElement("div");
    this.element.classList.add(this.className_(), ii());
    e.viewProps.bindClassModifiers(this.element);
    this.foldable_ = e.foldable;
    this.foldable_.bindExpandedClass(
      this.element,
      this.className_(undefined, "expanded"),
    );
    ot(
      this.foldable_,
      "completed",
      Gt(this.element, this.className_(undefined, "cpl")),
    );
    const i = t.createElement("button");
    i.classList.add(this.className_("b"));
    ot(e.props, "title", (p) => {
      if (A(p)) {
        this.element.classList.add(this.className_(undefined, "not"));
      } else {
        this.element.classList.remove(this.className_(undefined, "not"));
      }
    });
    e.viewProps.bindDisabled(i);
    this.element.appendChild(i);
    this.buttonElement = i;
    const r = t.createElement("div");
    r.classList.add(this.className_("i"));
    this.element.appendChild(r);
    const o = t.createElement("div");
    o.classList.add(this.className_("t"));
    Sn(e.props.value("title"), o);
    this.buttonElement.appendChild(o);
    this.titleElement = o;
    const c = t.createElement("div");
    c.classList.add(this.className_("m"));
    this.buttonElement.appendChild(c);
    const d = t.createElement("div");
    d.classList.add(this.className_("c"));
    this.element.appendChild(d);
    this.containerElement = d;
  }
}
class bn extends Mn {
  constructor(t, e) {
    const i = me.create(e.expanded ?? true);
    const r = new Co(t, {
      foldable: i,
      props: e.props,
      viewName: e.root ? "rot" : undefined,
      viewProps: e.viewProps,
    });
    super(
      Object.assign(Object.assign({}, e), {
        rackController: new An({
          blade: e.blade,
          element: r.containerElement,
          root: e.root,
          viewProps: e.viewProps,
        }),
        view: r,
      }),
    );
    this.onTitleClick_ = this.onTitleClick_.bind(this);
    this.props = e.props;
    this.foldable = i;
    On(this.foldable, this.view.containerElement);
    this.rackController.rack.emitter.on("add", () => {
      this.foldable.cleanUpTransition();
    });
    this.rackController.rack.emitter.on("remove", () => {
      this.foldable.cleanUpTransition();
    });
    this.view.buttonElement.addEventListener("click", this.onTitleClick_);
  }
  get document() {
    return this.view.element.ownerDocument;
  }
  importState(t) {
    return Q(
      t,
      (e) => super.importState(e),
      (e) => ({
        expanded: e.required.boolean,
        title: e.optional.string,
      }),
      (e) => {
        this.foldable.set("expanded", e.expanded);
        this.props.set("title", e.title);
        return true;
      },
    );
  }
  exportState() {
    return Z(() => super.exportState(), {
      expanded: this.foldable.get("expanded"),
      title: this.props.get("title"),
    });
  }
  onTitleClick_() {
    this.foldable.set("expanded", !this.foldable.get("expanded"));
  }
}
const ko = W({
  id: "folder",
  type: "blade",
  accept(n) {
    const t = $(n, (e) => ({
      title: e.required.string,
      view: e.required.constant("folder"),
      expanded: e.optional.boolean,
    }));
    if (t) {
      return {
        params: t,
      };
    } else {
      return null;
    }
  },
  controller(n) {
    return new bn(n.document, {
      blade: n.blade,
      expanded: n.params.expanded,
      props: y.fromObject({
        title: n.params.title,
      }),
      viewProps: n.viewProps,
    });
  },
  api(n) {
    if (n.controller instanceof bn) {
      return new Ge(n.controller, n.pool);
    } else {
      return null;
    }
  },
});
const Po = E("");
function gs(n, t) {
  return Gt(n, Po(undefined, t));
}
class bt extends y {
  constructor(t) {
    var e;
    super(t);
    this.onDisabledChange_ = this.onDisabledChange_.bind(this);
    this.onParentChange_ = this.onParentChange_.bind(this);
    this.onParentGlobalDisabledChange_ =
      this.onParentGlobalDisabledChange_.bind(this);
    [this.globalDisabled_, this.setGlobalDisabled_] = nr(
      T(this.getGlobalDisabled_()),
    );
    this.value("disabled").emitter.on("change", this.onDisabledChange_);
    this.value("parent").emitter.on("change", this.onParentChange_);
    if ((e = this.get("parent")) !== null && e !== undefined) {
      e.globalDisabled.emitter.on("change", this.onParentGlobalDisabledChange_);
    }
  }
  static create(t) {
    const r = t ?? {};
    return new bt(
      y.createCore({
        disabled: r.disabled ?? false,
        disposed: false,
        hidden: r.hidden ?? false,
        parent: r.parent ?? null,
      }),
    );
  }
  get globalDisabled() {
    return this.globalDisabled_;
  }
  bindClassModifiers(t) {
    ut(this.globalDisabled_, gs(t, "disabled"));
    ot(this, "hidden", gs(t, "hidden"));
  }
  bindDisabled(t) {
    ut(this.globalDisabled_, (e) => {
      t.disabled = e;
    });
  }
  bindTabIndex(t) {
    ut(this.globalDisabled_, (e) => {
      t.tabIndex = e ? -1 : 0;
    });
  }
  handleDispose(t) {
    this.value("disposed").emitter.on("change", (e) => {
      if (e) {
        t();
      }
    });
  }
  importState(t) {
    this.set("disabled", t.disabled);
    this.set("hidden", t.hidden);
  }
  exportState() {
    return {
      disabled: this.get("disabled"),
      hidden: this.get("hidden"),
    };
  }
  getGlobalDisabled_() {
    const t = this.get("parent");
    return (t ? t.globalDisabled.rawValue : false) || this.get("disabled");
  }
  updateGlobalDisabled_() {
    this.setGlobalDisabled_(this.getGlobalDisabled_());
  }
  onDisabledChange_() {
    this.updateGlobalDisabled_();
  }
  onParentGlobalDisabledChange_() {
    this.updateGlobalDisabled_();
  }
  onParentChange_(t) {
    var e;
    const s = t.previousRawValue;
    if (s != null) {
      s.globalDisabled.emitter.off(
        "change",
        this.onParentGlobalDisabledChange_,
      );
    }
    if ((e = this.get("parent")) !== null && e !== undefined) {
      e.globalDisabled.emitter.on("change", this.onParentGlobalDisabledChange_);
    }
    this.updateGlobalDisabled_();
  }
}
const _s = E("tbp");
class Eo {
  constructor(t, e) {
    this.element = t.createElement("div");
    this.element.classList.add(_s());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("div");
    s.classList.add(_s("c"));
    this.element.appendChild(s);
    this.containerElement = s;
  }
}
const ie = E("tbi");
class Vo {
  constructor(t, e) {
    this.element = t.createElement("div");
    this.element.classList.add(ie());
    e.viewProps.bindClassModifiers(this.element);
    ot(e.props, "selected", (r) => {
      if (r) {
        this.element.classList.add(ie(undefined, "sel"));
      } else {
        this.element.classList.remove(ie(undefined, "sel"));
      }
    });
    const s = t.createElement("button");
    s.classList.add(ie("b"));
    e.viewProps.bindDisabled(s);
    this.element.appendChild(s);
    this.buttonElement = s;
    const i = t.createElement("div");
    i.classList.add(ie("t"));
    Sn(e.props.value("title"), i);
    this.buttonElement.appendChild(i);
    this.titleElement = i;
  }
}
class So {
  constructor(t, e) {
    this.emitter = new j();
    this.onClick_ = this.onClick_.bind(this);
    this.props = e.props;
    this.viewProps = e.viewProps;
    this.view = new Vo(t, {
      props: e.props,
      viewProps: e.viewProps,
    });
    this.view.buttonElement.addEventListener("click", this.onClick_);
  }
  onClick_() {
    this.emitter.emit("click", {
      sender: this,
    });
  }
}
class fn extends Mn {
  constructor(t, e) {
    const s = new Eo(t, {
      viewProps: e.viewProps,
    });
    super(
      Object.assign(Object.assign({}, e), {
        rackController: new An({
          blade: e.blade,
          element: s.containerElement,
          viewProps: e.viewProps,
        }),
        view: s,
      }),
    );
    this.onItemClick_ = this.onItemClick_.bind(this);
    this.ic_ = new So(t, {
      props: e.itemProps,
      viewProps: bt.create(),
    });
    this.ic_.emitter.on("click", this.onItemClick_);
    this.props = e.props;
    ot(this.props, "selected", (i) => {
      this.itemController.props.set("selected", i);
      this.viewProps.set("hidden", !i);
    });
  }
  get itemController() {
    return this.ic_;
  }
  importState(t) {
    return Q(
      t,
      (e) => super.importState(e),
      (e) => ({
        selected: e.required.boolean,
        title: e.required.string,
      }),
      (e) => {
        this.ic_.props.set("selected", e.selected);
        this.ic_.props.set("title", e.title);
        return true;
      },
    );
  }
  exportState() {
    return Z(() => super.exportState(), {
      selected: this.ic_.props.get("selected"),
      title: this.ic_.props.get("title"),
    });
  }
  onItemClick_() {
    this.props.set("selected", true);
  }
}
class Lo extends Ln {
  constructor(t, e) {
    super(t, e);
    this.emitter_ = new j();
    this.onSelect_ = this.onSelect_.bind(this);
    this.pool_ = e;
    this.rackApi_.on("change", (s) => {
      this.emitter_.emit("change", s);
    });
    this.controller.tab.selectedIndex.emitter.on("change", this.onSelect_);
  }
  get pages() {
    return this.rackApi_.children;
  }
  addPage(t) {
    const e = this.controller.view.element.ownerDocument;
    const s = new fn(e, {
      blade: Yt(),
      itemProps: y.fromObject({
        selected: false,
        title: t.title,
      }),
      props: y.fromObject({
        selected: false,
      }),
      viewProps: bt.create(),
    });
    const i = this.pool_.createApi(s);
    return this.rackApi_.add(i, t.index);
  }
  removePage(t) {
    this.rackApi_.remove(this.rackApi_.children[t]);
  }
  on(t, e) {
    const s = e.bind(this);
    this.emitter_.on(
      t,
      (i) => {
        s(i);
      },
      {
        key: e,
      },
    );
    return this;
  }
  off(t, e) {
    this.emitter_.off(t, e);
    return this;
  }
  onSelect_(t) {
    this.emitter_.emit("select", new $r(this, t.rawValue));
  }
}
class Mo extends Ln {
  get title() {
    return this.controller.itemController.props.get("title") ?? "";
  }
  set title(t) {
    this.controller.itemController.props.set("title", t);
  }
  get selected() {
    return this.controller.props.get("selected");
  }
  set selected(t) {
    this.controller.props.set("selected", t);
  }
  get children() {
    return this.rackApi_.children;
  }
  addButton(t) {
    return this.rackApi_.addButton(t);
  }
  addFolder(t) {
    return this.rackApi_.addFolder(t);
  }
  addTab(t) {
    return this.rackApi_.addTab(t);
  }
  add(t, e) {
    this.rackApi_.add(t, e);
  }
  remove(t) {
    this.rackApi_.remove(t);
  }
  addBinding(t, e, s) {
    return this.rackApi_.addBinding(t, e, s);
  }
  addBlade(t) {
    return this.rackApi_.addBlade(t);
  }
}
const ws = -1;
class Ao {
  constructor() {
    this.onItemSelectedChange_ = this.onItemSelectedChange_.bind(this);
    this.empty = T(true);
    this.selectedIndex = T(ws);
    this.items_ = [];
  }
  add(t, e) {
    const s = e ?? this.items_.length;
    this.items_.splice(s, 0, t);
    t.emitter.on("change", this.onItemSelectedChange_);
    this.keepSelection_();
  }
  remove(t) {
    const e = this.items_.indexOf(t);
    if (!(e < 0)) {
      this.items_.splice(e, 1);
      t.emitter.off("change", this.onItemSelectedChange_);
      this.keepSelection_();
    }
  }
  keepSelection_() {
    if (this.items_.length === 0) {
      this.selectedIndex.rawValue = ws;
      this.empty.rawValue = true;
      return;
    }
    const t = this.items_.findIndex((e) => e.rawValue);
    if (t < 0) {
      this.items_.forEach((e, s) => {
        e.rawValue = s === 0;
      });
      this.selectedIndex.rawValue = 0;
    } else {
      this.items_.forEach((e, s) => {
        e.rawValue = s === t;
      });
      this.selectedIndex.rawValue = t;
    }
    this.empty.rawValue = false;
  }
  onItemSelectedChange_(t) {
    if (t.rawValue) {
      const e = this.items_.findIndex((s) => s === t.sender);
      this.items_.forEach((s, i) => {
        s.rawValue = i === e;
      });
      this.selectedIndex.rawValue = e;
    } else {
      this.keepSelection_();
    }
  }
}
const re = E("tab");
class Oo {
  constructor(t, e) {
    this.element = t.createElement("div");
    this.element.classList.add(re(), ii());
    e.viewProps.bindClassModifiers(this.element);
    ut(e.empty, Gt(this.element, re(undefined, "nop")));
    const s = t.createElement("div");
    s.classList.add(re("t"));
    this.element.appendChild(s);
    this.itemsElement = s;
    const i = t.createElement("div");
    i.classList.add(re("i"));
    this.element.appendChild(i);
    const r = t.createElement("div");
    r.classList.add(re("c"));
    this.element.appendChild(r);
    this.contentsElement = r;
  }
}
class ys extends Mn {
  constructor(t, e) {
    const s = new Ao();
    const i = new Oo(t, {
      empty: s.empty,
      viewProps: e.viewProps,
    });
    super({
      blade: e.blade,
      rackController: new An({
        blade: e.blade,
        element: i.contentsElement,
        viewProps: e.viewProps,
      }),
      view: i,
    });
    this.onRackAdd_ = this.onRackAdd_.bind(this);
    this.onRackRemove_ = this.onRackRemove_.bind(this);
    const r = this.rackController.rack;
    r.emitter.on("add", this.onRackAdd_);
    r.emitter.on("remove", this.onRackRemove_);
    this.tab = s;
  }
  add(t, e) {
    this.rackController.rack.add(t, e);
  }
  remove(t) {
    this.rackController.rack.remove(this.rackController.rack.children[t]);
  }
  onRackAdd_(t) {
    if (!t.root) {
      return;
    }
    const e = t.bladeController;
    Js(this.view.itemsElement, e.itemController.view.element, t.index);
    e.itemController.viewProps.set("parent", this.viewProps);
    this.tab.add(e.props.value("selected"));
  }
  onRackRemove_(t) {
    if (!t.root) {
      return;
    }
    const e = t.bladeController;
    Vn(e.itemController.view.element);
    e.itemController.viewProps.set("parent", null);
    this.tab.remove(e.props.value("selected"));
  }
}
const ri = W({
  id: "tab",
  type: "blade",
  accept(n) {
    const t = $(n, (e) => ({
      pages: e.required.array(
        e.required.object({
          title: e.required.string,
        }),
      ),
      view: e.required.constant("tab"),
    }));
    if (!t || t.pages.length === 0) {
      return null;
    } else {
      return {
        params: t,
      };
    }
  },
  controller(n) {
    const t = new ys(n.document, {
      blade: n.blade,
      viewProps: n.viewProps,
    });
    n.params.pages.forEach((e) => {
      const s = new fn(n.document, {
        blade: Yt(),
        itemProps: y.fromObject({
          selected: false,
          title: e.title,
        }),
        props: y.fromObject({
          selected: false,
        }),
        viewProps: bt.create(),
      });
      t.add(s);
    });
    return t;
  },
  api(n) {
    if (n.controller instanceof ys) {
      return new Lo(n.controller, n.pool);
    } else if (n.controller instanceof fn) {
      return new Mo(n.controller, n.pool);
    } else {
      return null;
    }
  },
});
function To(n, t) {
  const e = n.accept(t.params);
  if (!e) {
    return null;
  }
  const s = $(t.params, (i) => ({
    disabled: i.optional.boolean,
    hidden: i.optional.boolean,
  }));
  return n.controller({
    blade: Yt(),
    document: t.document,
    params: Object.assign(Object.assign({}, e.params), {
      disabled: s == null ? undefined : s.disabled,
      hidden: s == null ? undefined : s.hidden,
    }),
    viewProps: bt.create({
      disabled: s == null ? undefined : s.disabled,
      hidden: s == null ? undefined : s.hidden,
    }),
  });
}
class Tn extends ce {
  get options() {
    return this.controller.valueController.props.get("options");
  }
  set options(t) {
    this.controller.valueController.props.set("options", t);
  }
}
class $o {
  constructor() {
    this.disabled = false;
    this.emitter = new j();
  }
  dispose() {}
  tick() {
    if (!this.disabled) {
      this.emitter.emit("tick", {
        sender: this,
      });
    }
  }
}
class Bo {
  constructor(t, e) {
    this.disabled_ = false;
    this.timerId_ = null;
    this.onTick_ = this.onTick_.bind(this);
    this.doc_ = t;
    this.emitter = new j();
    this.interval_ = e;
    this.setTimer_();
  }
  get disabled() {
    return this.disabled_;
  }
  set disabled(t) {
    this.disabled_ = t;
    if (this.disabled_) {
      this.clearTimer_();
    } else {
      this.setTimer_();
    }
  }
  dispose() {
    this.clearTimer_();
  }
  clearTimer_() {
    if (this.timerId_ === null) {
      return;
    }
    const t = this.doc_.defaultView;
    if (t) {
      t.clearInterval(this.timerId_);
    }
    this.timerId_ = null;
  }
  setTimer_() {
    this.clearTimer_();
    if (this.interval_ <= 0) {
      return;
    }
    const t = this.doc_.defaultView;
    if (t) {
      this.timerId_ = t.setInterval(this.onTick_, this.interval_);
    }
  }
  onTick_() {
    if (!this.disabled_) {
      this.emitter.emit("tick", {
        sender: this,
      });
    }
  }
}
class be {
  constructor(t) {
    this.constraints = t;
  }
  constrain(t) {
    return this.constraints.reduce((e, s) => s.constrain(e), t);
  }
}
function Ie(n, t) {
  if (n instanceof t) {
    return n;
  }
  if (n instanceof be) {
    const e = n.constraints.reduce(
      (s, i) => s || (i instanceof t ? i : null),
      null,
    );
    if (e) {
      return e;
    }
  }
  return null;
}
class fe {
  constructor(t) {
    this.values = y.fromObject({
      options: t,
    });
  }
  constrain(t) {
    const e = this.values.get("options");
    if (e.length === 0 || e.filter((i) => i.value === t).length > 0) {
      return t;
    } else {
      return e[0].value;
    }
  }
}
function ge(n) {
  const e = vn;
  if (Array.isArray(n)) {
    return $(
      {
        items: n,
      },
      (s) => ({
        items: s.required.array(
          s.required.object({
            text: s.required.string,
            value: s.required.raw,
          }),
        ),
      }),
    )?.items;
  }
  if (typeof n == "object") {
    return e.required.raw(n).value;
  }
}
function $n(n) {
  if (Array.isArray(n)) {
    return n;
  }
  const t = [];
  Object.keys(n).forEach((e) => {
    t.push({
      text: e,
      value: n[e],
    });
  });
  return t;
}
function Bn(n) {
  if (A(n)) {
    return null;
  } else {
    return new fe($n(n));
  }
}
const rn = E("lst");
class Do {
  constructor(t, e) {
    this.onValueChange_ = this.onValueChange_.bind(this);
    this.props_ = e.props;
    this.element = t.createElement("div");
    this.element.classList.add(rn());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("select");
    s.classList.add(rn("s"));
    e.viewProps.bindDisabled(s);
    this.element.appendChild(s);
    this.selectElement = s;
    const i = t.createElement("div");
    i.classList.add(rn("m"));
    i.appendChild(Ue(t, "dropdown"));
    this.element.appendChild(i);
    e.value.emitter.on("change", this.onValueChange_);
    this.value_ = e.value;
    ot(this.props_, "options", (r) => {
      Xs(this.selectElement);
      r.forEach((o) => {
        const c = t.createElement("option");
        c.textContent = o.text;
        this.selectElement.appendChild(c);
      });
      this.update_();
    });
  }
  update_() {
    const t = this.props_.get("options").map((e) => e.value);
    this.selectElement.selectedIndex = t.indexOf(this.value_.rawValue);
  }
  onValueChange_() {
    this.update_();
  }
}
class kt {
  constructor(t, e) {
    this.onSelectChange_ = this.onSelectChange_.bind(this);
    this.props = e.props;
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.view = new Do(t, {
      props: this.props,
      value: this.value,
      viewProps: this.viewProps,
    });
    this.view.selectElement.addEventListener("change", this.onSelectChange_);
  }
  onSelectChange_(t) {
    const e = t.currentTarget;
    this.value.rawValue = this.props.get("options")[e.selectedIndex].value;
  }
  importProps(t) {
    return Q(
      t,
      null,
      (e) => ({
        options: e.required.custom(ge),
      }),
      (e) => {
        this.props.set("options", $n(e.options));
        return true;
      },
    );
  }
  exportProps() {
    return Z(null, {
      options: this.props.get("options"),
    });
  }
}
const xs = E("pop");
class Ro {
  constructor(t, e) {
    this.element = t.createElement("div");
    this.element.classList.add(xs());
    e.viewProps.bindClassModifiers(this.element);
    ut(e.shows, Gt(this.element, xs(undefined, "v")));
  }
}
class oi {
  constructor(t, e) {
    this.shows = T(false);
    this.viewProps = e.viewProps;
    this.view = new Ro(t, {
      shows: this.shows,
      viewProps: this.viewProps,
    });
  }
}
const Cs = E("txt");
class No {
  constructor(t, e) {
    this.onChange_ = this.onChange_.bind(this);
    this.element = t.createElement("div");
    this.element.classList.add(Cs());
    e.viewProps.bindClassModifiers(this.element);
    this.props_ = e.props;
    this.props_.emitter.on("change", this.onChange_);
    const s = t.createElement("input");
    s.classList.add(Cs("i"));
    s.type = "text";
    e.viewProps.bindDisabled(s);
    this.element.appendChild(s);
    this.inputElement = s;
    e.value.emitter.on("change", this.onChange_);
    this.value_ = e.value;
    this.refresh();
  }
  refresh() {
    const t = this.props_.get("formatter");
    this.inputElement.value = t(this.value_.rawValue);
  }
  onChange_() {
    this.refresh();
  }
}
class pe {
  constructor(t, e) {
    this.onInputChange_ = this.onInputChange_.bind(this);
    this.parser_ = e.parser;
    this.props = e.props;
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.view = new No(t, {
      props: e.props,
      value: this.value,
      viewProps: this.viewProps,
    });
    this.view.inputElement.addEventListener("change", this.onInputChange_);
  }
  onInputChange_(t) {
    const s = t.currentTarget.value;
    const i = this.parser_(s);
    if (!A(i)) {
      this.value.rawValue = i;
    }
    this.view.refresh();
  }
}
function jo(n) {
  return String(n);
}
function ai(n) {
  if (n === "false") {
    return false;
  } else {
    return !!n;
  }
}
function ks(n) {
  return jo(n);
}
function Io(n) {
  return (t) => n.reduce((e, s) => (e !== null ? e : s(t)), null);
}
const Fo = X(0);
function Fe(n) {
  return Fo(n) + "%";
}
function li(n) {
  return String(n);
}
function gn(n) {
  return n;
}
function Jt({ primary: n, secondary: t, forward: e, backward: s }) {
  let i = false;
  function r(o) {
    if (!i) {
      i = true;
      o();
      i = false;
    }
  }
  n.emitter.on("change", (o) => {
    r(() => {
      t.setRawValue(e(n.rawValue, t.rawValue), o.options);
    });
  });
  t.emitter.on("change", (o) => {
    r(() => {
      n.setRawValue(s(n.rawValue, t.rawValue), o.options);
    });
    r(() => {
      t.setRawValue(e(n.rawValue, t.rawValue), o.options);
    });
  });
  r(() => {
    t.setRawValue(e(n.rawValue, t.rawValue), {
      forceEmit: false,
      last: true,
    });
  });
}
function J(n, t) {
  const e = n * (t.altKey ? 0.1 : 1) * (t.shiftKey ? 10 : 1);
  if (t.upKey) {
    return +e;
  } else if (t.downKey) {
    return -e;
  } else {
    return 0;
  }
}
function de(n) {
  return {
    altKey: n.altKey,
    downKey: n.key === "ArrowDown",
    shiftKey: n.shiftKey,
    upKey: n.key === "ArrowUp",
  };
}
function mt(n) {
  return {
    altKey: n.altKey,
    downKey: n.key === "ArrowLeft",
    shiftKey: n.shiftKey,
    upKey: n.key === "ArrowRight",
  };
}
function zo(n) {
  return n === "ArrowUp" || n === "ArrowDown";
}
function ci(n) {
  return zo(n) || n === "ArrowLeft" || n === "ArrowRight";
}
function on(n, t) {
  const i = t.ownerDocument.defaultView;
  const r = t.getBoundingClientRect();
  return {
    x: n.pageX - (((i && i.scrollX) ?? 0) + r.left),
    y: n.pageY - (((i && i.scrollY) ?? 0) + r.top),
  };
}
class Dt {
  constructor(t) {
    this.lastTouch_ = null;
    this.onDocumentMouseMove_ = this.onDocumentMouseMove_.bind(this);
    this.onDocumentMouseUp_ = this.onDocumentMouseUp_.bind(this);
    this.onMouseDown_ = this.onMouseDown_.bind(this);
    this.onTouchEnd_ = this.onTouchEnd_.bind(this);
    this.onTouchMove_ = this.onTouchMove_.bind(this);
    this.onTouchStart_ = this.onTouchStart_.bind(this);
    this.elem_ = t;
    this.emitter = new j();
    t.addEventListener("touchstart", this.onTouchStart_, {
      passive: false,
    });
    t.addEventListener("touchmove", this.onTouchMove_, {
      passive: true,
    });
    t.addEventListener("touchend", this.onTouchEnd_);
    t.addEventListener("mousedown", this.onMouseDown_);
  }
  computePosition_(t) {
    const e = this.elem_.getBoundingClientRect();
    return {
      bounds: {
        width: e.width,
        height: e.height,
      },
      point: t
        ? {
            x: t.x,
            y: t.y,
          }
        : null,
    };
  }
  onMouseDown_(t) {
    var e;
    t.preventDefault();
    if ((e = t.currentTarget) !== null && e !== undefined) {
      e.focus();
    }
    const s = this.elem_.ownerDocument;
    s.addEventListener("mousemove", this.onDocumentMouseMove_);
    s.addEventListener("mouseup", this.onDocumentMouseUp_);
    this.emitter.emit("down", {
      altKey: t.altKey,
      data: this.computePosition_(on(t, this.elem_)),
      sender: this,
      shiftKey: t.shiftKey,
    });
  }
  onDocumentMouseMove_(t) {
    this.emitter.emit("move", {
      altKey: t.altKey,
      data: this.computePosition_(on(t, this.elem_)),
      sender: this,
      shiftKey: t.shiftKey,
    });
  }
  onDocumentMouseUp_(t) {
    const e = this.elem_.ownerDocument;
    e.removeEventListener("mousemove", this.onDocumentMouseMove_);
    e.removeEventListener("mouseup", this.onDocumentMouseUp_);
    this.emitter.emit("up", {
      altKey: t.altKey,
      data: this.computePosition_(on(t, this.elem_)),
      sender: this,
      shiftKey: t.shiftKey,
    });
  }
  onTouchStart_(t) {
    t.preventDefault();
    const e = t.targetTouches.item(0);
    const s = this.elem_.getBoundingClientRect();
    this.emitter.emit("down", {
      altKey: t.altKey,
      data: this.computePosition_(
        e
          ? {
              x: e.clientX - s.left,
              y: e.clientY - s.top,
            }
          : undefined,
      ),
      sender: this,
      shiftKey: t.shiftKey,
    });
    this.lastTouch_ = e;
  }
  onTouchMove_(t) {
    const e = t.targetTouches.item(0);
    const s = this.elem_.getBoundingClientRect();
    this.emitter.emit("move", {
      altKey: t.altKey,
      data: this.computePosition_(
        e
          ? {
              x: e.clientX - s.left,
              y: e.clientY - s.top,
            }
          : undefined,
      ),
      sender: this,
      shiftKey: t.shiftKey,
    });
    this.lastTouch_ = e;
  }
  onTouchEnd_(t) {
    const s = t.targetTouches.item(0) ?? this.lastTouch_;
    const i = this.elem_.getBoundingClientRect();
    this.emitter.emit("up", {
      altKey: t.altKey,
      data: this.computePosition_(
        s
          ? {
              x: s.clientX - i.left,
              y: s.clientY - i.top,
            }
          : undefined,
      ),
      sender: this,
      shiftKey: t.shiftKey,
    });
  }
}
const nt = E("txt");
class Ko {
  constructor(t, e) {
    this.onChange_ = this.onChange_.bind(this);
    this.props_ = e.props;
    this.props_.emitter.on("change", this.onChange_);
    this.element = t.createElement("div");
    this.element.classList.add(nt(), nt(undefined, "num"));
    if (e.arrayPosition) {
      this.element.classList.add(nt(undefined, e.arrayPosition));
    }
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("input");
    s.classList.add(nt("i"));
    s.type = "text";
    e.viewProps.bindDisabled(s);
    this.element.appendChild(s);
    this.inputElement = s;
    this.onDraggingChange_ = this.onDraggingChange_.bind(this);
    this.dragging_ = e.dragging;
    this.dragging_.emitter.on("change", this.onDraggingChange_);
    this.element.classList.add(nt());
    this.inputElement.classList.add(nt("i"));
    const i = t.createElement("div");
    i.classList.add(nt("k"));
    this.element.appendChild(i);
    this.knobElement = i;
    const r = t.createElementNS(rt, "svg");
    r.classList.add(nt("g"));
    this.knobElement.appendChild(r);
    const o = t.createElementNS(rt, "path");
    o.classList.add(nt("gb"));
    r.appendChild(o);
    this.guideBodyElem_ = o;
    const c = t.createElementNS(rt, "path");
    c.classList.add(nt("gh"));
    r.appendChild(c);
    this.guideHeadElem_ = c;
    const d = t.createElement("div");
    d.classList.add(E("tt")());
    this.knobElement.appendChild(d);
    this.tooltipElem_ = d;
    e.value.emitter.on("change", this.onChange_);
    this.value = e.value;
    this.refresh();
  }
  onDraggingChange_(t) {
    if (t.rawValue === null) {
      this.element.classList.remove(nt(undefined, "drg"));
      return;
    }
    this.element.classList.add(nt(undefined, "drg"));
    const e = t.rawValue / this.props_.get("pointerScale");
    const s = e + (e > 0 ? -1 : e < 0 ? 1 : 0);
    const i = K(-s, -4, 4);
    this.guideHeadElem_.setAttributeNS(
      null,
      "d",
      [`M ${s + i},0 L${s},4 L${s + i},8`, `M ${e},-1 L${e},9`].join(" "),
    );
    this.guideBodyElem_.setAttributeNS(null, "d", `M 0,4 L${e},4`);
    const r = this.props_.get("formatter");
    this.tooltipElem_.textContent = r(this.value.rawValue);
    this.tooltipElem_.style.left = `${e}px`;
  }
  refresh() {
    const t = this.props_.get("formatter");
    this.inputElement.value = t(this.value.rawValue);
  }
  onChange_() {
    this.refresh();
  }
}
class _e {
  constructor(t, e) {
    this.originRawValue_ = 0;
    this.onInputChange_ = this.onInputChange_.bind(this);
    this.onInputKeyDown_ = this.onInputKeyDown_.bind(this);
    this.onInputKeyUp_ = this.onInputKeyUp_.bind(this);
    this.onPointerDown_ = this.onPointerDown_.bind(this);
    this.onPointerMove_ = this.onPointerMove_.bind(this);
    this.onPointerUp_ = this.onPointerUp_.bind(this);
    this.parser_ = e.parser;
    this.props = e.props;
    this.sliderProps_ = e.sliderProps ?? null;
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.dragging_ = T(null);
    this.view = new Ko(t, {
      arrayPosition: e.arrayPosition,
      dragging: this.dragging_,
      props: this.props,
      value: this.value,
      viewProps: this.viewProps,
    });
    this.view.inputElement.addEventListener("change", this.onInputChange_);
    this.view.inputElement.addEventListener("keydown", this.onInputKeyDown_);
    this.view.inputElement.addEventListener("keyup", this.onInputKeyUp_);
    const i = new Dt(this.view.knobElement);
    i.emitter.on("down", this.onPointerDown_);
    i.emitter.on("move", this.onPointerMove_);
    i.emitter.on("up", this.onPointerUp_);
  }
  constrainValue_(t) {
    var e;
    var s;
    const i =
      (e = this.sliderProps_) === null || e === undefined
        ? undefined
        : e.get("min");
    const r =
      (s = this.sliderProps_) === null || s === undefined
        ? undefined
        : s.get("max");
    let o = t;
    if (i !== undefined) {
      o = Math.max(o, i);
    }
    if (r !== undefined) {
      o = Math.min(o, r);
    }
    return o;
  }
  onInputChange_(t) {
    const s = t.currentTarget.value;
    const i = this.parser_(s);
    if (!A(i)) {
      this.value.rawValue = this.constrainValue_(i);
    }
    this.view.refresh();
  }
  onInputKeyDown_(t) {
    const e = J(this.props.get("keyScale"), de(t));
    if (e !== 0) {
      this.value.setRawValue(this.constrainValue_(this.value.rawValue + e), {
        forceEmit: false,
        last: false,
      });
    }
  }
  onInputKeyUp_(t) {
    if (J(this.props.get("keyScale"), de(t)) !== 0) {
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true,
      });
    }
  }
  onPointerDown_() {
    this.originRawValue_ = this.value.rawValue;
    this.dragging_.rawValue = 0;
  }
  computeDraggingValue_(t) {
    if (!t.point) {
      return null;
    }
    const e = t.point.x - t.bounds.width / 2;
    return this.constrainValue_(
      this.originRawValue_ + e * this.props.get("pointerScale"),
    );
  }
  onPointerMove_(t) {
    const e = this.computeDraggingValue_(t.data);
    if (e !== null) {
      this.value.setRawValue(e, {
        forceEmit: false,
        last: false,
      });
      this.dragging_.rawValue = this.value.rawValue - this.originRawValue_;
    }
  }
  onPointerUp_(t) {
    const e = this.computeDraggingValue_(t.data);
    if (e !== null) {
      this.value.setRawValue(e, {
        forceEmit: true,
        last: true,
      });
      this.dragging_.rawValue = null;
    }
  }
}
const an = E("sld");
class qo {
  constructor(t, e) {
    this.onChange_ = this.onChange_.bind(this);
    this.props_ = e.props;
    this.props_.emitter.on("change", this.onChange_);
    this.element = t.createElement("div");
    this.element.classList.add(an());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("div");
    s.classList.add(an("t"));
    e.viewProps.bindTabIndex(s);
    this.element.appendChild(s);
    this.trackElement = s;
    const i = t.createElement("div");
    i.classList.add(an("k"));
    this.trackElement.appendChild(i);
    this.knobElement = i;
    e.value.emitter.on("change", this.onChange_);
    this.value = e.value;
    this.update_();
  }
  update_() {
    const t = K(
      M(
        this.value.rawValue,
        this.props_.get("min"),
        this.props_.get("max"),
        0,
        100,
      ),
      0,
      100,
    );
    this.knobElement.style.width = `${t}%`;
  }
  onChange_() {
    this.update_();
  }
}
class Uo {
  constructor(t, e) {
    this.onKeyDown_ = this.onKeyDown_.bind(this);
    this.onKeyUp_ = this.onKeyUp_.bind(this);
    this.onPointerDownOrMove_ = this.onPointerDownOrMove_.bind(this);
    this.onPointerUp_ = this.onPointerUp_.bind(this);
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.props = e.props;
    this.view = new qo(t, {
      props: this.props,
      value: this.value,
      viewProps: this.viewProps,
    });
    this.ptHandler_ = new Dt(this.view.trackElement);
    this.ptHandler_.emitter.on("down", this.onPointerDownOrMove_);
    this.ptHandler_.emitter.on("move", this.onPointerDownOrMove_);
    this.ptHandler_.emitter.on("up", this.onPointerUp_);
    this.view.trackElement.addEventListener("keydown", this.onKeyDown_);
    this.view.trackElement.addEventListener("keyup", this.onKeyUp_);
  }
  handlePointerEvent_(t, e) {
    if (t.point) {
      this.value.setRawValue(
        M(
          K(t.point.x, 0, t.bounds.width),
          0,
          t.bounds.width,
          this.props.get("min"),
          this.props.get("max"),
        ),
        e,
      );
    }
  }
  onPointerDownOrMove_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: false,
      last: false,
    });
  }
  onPointerUp_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: true,
      last: true,
    });
  }
  onKeyDown_(t) {
    const e = J(this.props.get("keyScale"), mt(t));
    if (e !== 0) {
      this.value.setRawValue(this.value.rawValue + e, {
        forceEmit: false,
        last: false,
      });
    }
  }
  onKeyUp_(t) {
    if (J(this.props.get("keyScale"), mt(t)) !== 0) {
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true,
      });
    }
  }
}
const ln = E("sldtxt");
class Ho {
  constructor(t, e) {
    this.element = t.createElement("div");
    this.element.classList.add(ln());
    const s = t.createElement("div");
    s.classList.add(ln("s"));
    this.sliderView_ = e.sliderView;
    s.appendChild(this.sliderView_.element);
    this.element.appendChild(s);
    const i = t.createElement("div");
    i.classList.add(ln("t"));
    this.textView_ = e.textView;
    i.appendChild(this.textView_.element);
    this.element.appendChild(i);
  }
}
class ze {
  constructor(t, e) {
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.sliderC_ = new Uo(t, {
      props: e.sliderProps,
      value: e.value,
      viewProps: this.viewProps,
    });
    this.textC_ = new _e(t, {
      parser: e.parser,
      props: e.textProps,
      sliderProps: e.sliderProps,
      value: e.value,
      viewProps: e.viewProps,
    });
    this.view = new Ho(t, {
      sliderView: this.sliderC_.view,
      textView: this.textC_.view,
    });
  }
  get sliderController() {
    return this.sliderC_;
  }
  get textController() {
    return this.textC_;
  }
  importProps(t) {
    return Q(
      t,
      null,
      (e) => ({
        max: e.required.number,
        min: e.required.number,
      }),
      (e) => {
        const s = this.sliderC_.props;
        s.set("max", e.max);
        s.set("min", e.min);
        return true;
      },
    );
  }
  exportProps() {
    const t = this.sliderC_.props;
    return Z(null, {
      max: t.get("max"),
      min: t.get("min"),
    });
  }
}
function pi(n) {
  return {
    sliderProps: new y({
      keyScale: n.keyScale,
      max: n.max,
      min: n.min,
    }),
    textProps: new y({
      formatter: T(n.formatter),
      keyScale: n.keyScale,
      pointerScale: T(n.pointerScale),
    }),
  };
}
const Go = {
  containerUnitSize: "cnt-usz",
};
function di(n) {
  return `--${Go[n]}`;
}
function he(n) {
  return Ws(n);
}
function xt(n) {
  if (un(n)) {
    return $(n, he);
  }
}
function ht(n, t) {
  if (!n) {
    return;
  }
  const e = [];
  const s = Us(n, t);
  if (s) {
    e.push(s);
  }
  const i = Hs(n);
  if (i) {
    e.push(i);
  }
  return new be(e);
}
function Wo(n) {
  if (n) {
    return n.major === Wt.major;
  } else {
    return false;
  }
}
function hi(n) {
  if (n === "inline" || n === "popup") {
    return n;
  }
}
function we(n, t) {
  n.write(t);
}
const $e = E("ckb");
class Yo {
  constructor(t, e) {
    this.onValueChange_ = this.onValueChange_.bind(this);
    this.element = t.createElement("div");
    this.element.classList.add($e());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("label");
    s.classList.add($e("l"));
    this.element.appendChild(s);
    this.labelElement = s;
    const i = t.createElement("input");
    i.classList.add($e("i"));
    i.type = "checkbox";
    this.labelElement.appendChild(i);
    this.inputElement = i;
    e.viewProps.bindDisabled(this.inputElement);
    const r = t.createElement("div");
    r.classList.add($e("w"));
    this.labelElement.appendChild(r);
    const o = Ue(t, "check");
    r.appendChild(o);
    e.value.emitter.on("change", this.onValueChange_);
    this.value = e.value;
    this.update_();
  }
  update_() {
    this.inputElement.checked = this.value.rawValue;
  }
  onValueChange_() {
    this.update_();
  }
}
class Jo {
  constructor(t, e) {
    this.onInputChange_ = this.onInputChange_.bind(this);
    this.onLabelMouseDown_ = this.onLabelMouseDown_.bind(this);
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.view = new Yo(t, {
      value: this.value,
      viewProps: this.viewProps,
    });
    this.view.inputElement.addEventListener("change", this.onInputChange_);
    this.view.labelElement.addEventListener(
      "mousedown",
      this.onLabelMouseDown_,
    );
  }
  onInputChange_(t) {
    const e = t.currentTarget;
    this.value.rawValue = e.checked;
    t.preventDefault();
    t.stopPropagation();
  }
  onLabelMouseDown_(t) {
    t.preventDefault();
  }
}
function Xo(n) {
  const t = [];
  const e = Bn(n.options);
  if (e) {
    t.push(e);
  }
  return new be(t);
}
const Qo = W({
  id: "input-bool",
  type: "input",
  accept: (n, t) => {
    if (typeof n != "boolean") {
      return null;
    }
    const e = $(t, (s) => ({
      options: s.optional.custom(ge),
      readonly: s.optional.constant(false),
    }));
    if (e) {
      return {
        initialValue: n,
        params: e,
      };
    } else {
      return null;
    }
  },
  binding: {
    reader: (n) => ai,
    constraint: (n) => Xo(n.params),
    writer: (n) => we,
  },
  controller: (n) => {
    const t = n.document;
    const e = n.value;
    const s = n.constraint;
    const i = s && Ie(s, fe);
    if (i) {
      return new kt(t, {
        props: new y({
          options: i.values.value("options"),
        }),
        value: e,
        viewProps: n.viewProps,
      });
    } else {
      return new Jo(t, {
        value: e,
        viewProps: n.viewProps,
      });
    }
  },
  api(n) {
    if (typeof n.controller.value.rawValue != "boolean") {
      return null;
    } else if (n.controller.valueController instanceof kt) {
      return new Tn(n.controller);
    } else {
      return null;
    }
  },
});
const St = E("col");
class Zo {
  constructor(t, e) {
    this.element = t.createElement("div");
    this.element.classList.add(St());
    e.foldable.bindExpandedClass(this.element, St(undefined, "expanded"));
    ot(e.foldable, "completed", Gt(this.element, St(undefined, "cpl")));
    const s = t.createElement("div");
    s.classList.add(St("h"));
    this.element.appendChild(s);
    const i = t.createElement("div");
    i.classList.add(St("s"));
    s.appendChild(i);
    this.swatchElement = i;
    const r = t.createElement("div");
    r.classList.add(St("t"));
    s.appendChild(r);
    this.textElement = r;
    if (e.pickerLayout === "inline") {
      const o = t.createElement("div");
      o.classList.add(St("p"));
      this.element.appendChild(o);
      this.pickerElement = o;
    } else {
      this.pickerElement = null;
    }
  }
}
function ta(n, t, e) {
  const s = K(n / 255, 0, 1);
  const i = K(t / 255, 0, 1);
  const r = K(e / 255, 0, 1);
  const o = Math.max(s, i, r);
  const c = Math.min(s, i, r);
  const d = o - c;
  let p = 0;
  let u = 0;
  const m = (c + o) / 2;
  if (d !== 0) {
    u = d / (1 - Math.abs(o + c - 1));
    if (s === o) {
      p = (i - r) / d;
    } else if (i === o) {
      p = 2 + (r - s) / d;
    } else {
      p = 4 + (s - i) / d;
    }
    p = p / 6 + (p < 0 ? 1 : 0);
  }
  return [p * 360, u * 100, m * 100];
}
function ea(n, t, e) {
  const s = ((n % 360) + 360) % 360;
  const i = K(t / 100, 0, 1);
  const r = K(e / 100, 0, 1);
  const o = (1 - Math.abs(r * 2 - 1)) * i;
  const c = o * (1 - Math.abs(((s / 60) % 2) - 1));
  const d = r - o / 2;
  let p;
  let u;
  let m;
  if (s >= 0 && s < 60) {
    [p, u, m] = [o, c, 0];
  } else if (s >= 60 && s < 120) {
    [p, u, m] = [c, o, 0];
  } else if (s >= 120 && s < 180) {
    [p, u, m] = [0, o, c];
  } else if (s >= 180 && s < 240) {
    [p, u, m] = [0, c, o];
  } else if (s >= 240 && s < 300) {
    [p, u, m] = [c, 0, o];
  } else {
    [p, u, m] = [o, 0, c];
  }
  return [(p + d) * 255, (u + d) * 255, (m + d) * 255];
}
function na(n, t, e) {
  const s = K(n / 255, 0, 1);
  const i = K(t / 255, 0, 1);
  const r = K(e / 255, 0, 1);
  const o = Math.max(s, i, r);
  const c = Math.min(s, i, r);
  const d = o - c;
  let p;
  if (d === 0) {
    p = 0;
  } else if (o === s) {
    p = (((((i - r) / d) % 6) + 6) % 6) * 60;
  } else if (o === i) {
    p = ((r - s) / d + 2) * 60;
  } else {
    p = ((s - i) / d + 4) * 60;
  }
  const u = o === 0 ? 0 : d / o;
  const m = o;
  return [p, u * 100, m * 100];
}
function ui(n, t, e) {
  const s = zs(n, 360);
  const i = K(t / 100, 0, 1);
  const r = K(e / 100, 0, 1);
  const o = r * i;
  const c = o * (1 - Math.abs(((s / 60) % 2) - 1));
  const d = r - o;
  let p;
  let u;
  let m;
  if (s >= 0 && s < 60) {
    [p, u, m] = [o, c, 0];
  } else if (s >= 60 && s < 120) {
    [p, u, m] = [c, o, 0];
  } else if (s >= 120 && s < 180) {
    [p, u, m] = [0, o, c];
  } else if (s >= 180 && s < 240) {
    [p, u, m] = [0, c, o];
  } else if (s >= 240 && s < 300) {
    [p, u, m] = [c, 0, o];
  } else {
    [p, u, m] = [o, 0, c];
  }
  return [(p + d) * 255, (u + d) * 255, (m + d) * 255];
}
function sa(n, t, e) {
  const s = e + (t * (100 - Math.abs(e * 2 - 100))) / 200;
  return [
    n,
    s !== 0 ? (t * (100 - Math.abs(e * 2 - 100))) / s : 0,
    e + (t * (100 - Math.abs(e * 2 - 100))) / 200,
  ];
}
function ia(n, t, e) {
  const s = 100 - Math.abs((e * (200 - t)) / 100 - 100);
  return [n, s !== 0 ? (t * e) / s : 0, (e * (200 - t)) / 200];
}
function at(n) {
  return [n[0], n[1], n[2]];
}
function We(n, t) {
  return [n[0], n[1], n[2], t];
}
const ra = {
  hsl: {
    hsl: (n, t, e) => [n, t, e],
    hsv: sa,
    rgb: ea,
  },
  hsv: {
    hsl: ia,
    hsv: (n, t, e) => [n, t, e],
    rgb: ui,
  },
  rgb: {
    hsl: ta,
    hsv: na,
    rgb: (n, t, e) => [n, t, e],
  },
};
function Ht(n, t) {
  return [
    t === "float" ? 1 : n === "rgb" ? 255 : 360,
    t === "float" ? 1 : n === "rgb" ? 255 : 100,
    t === "float" ? 1 : n === "rgb" ? 255 : 100,
  ];
}
function oa(n, t) {
  if (n === t) {
    return t;
  } else {
    return zs(n, t);
  }
}
function vi(n, t, e) {
  const i = Ht(t, e);
  return [
    t === "rgb" ? K(n[0], 0, i[0]) : oa(n[0], i[0]),
    K(n[1], 0, i[1]),
    K(n[2], 0, i[2]),
    K(n[3] ?? 1, 0, 1),
  ];
}
function Ps(n, t, e, s) {
  const i = Ht(t, e);
  const r = Ht(t, s);
  return n.map((o, c) => (o / i[c]) * r[c]);
}
function mi(n, t, e) {
  const s = Ps(n, t.mode, t.type, "int");
  const i = ra[t.mode][e.mode](...s);
  return Ps(i, e.mode, "int", e.type);
}
class S {
  static black() {
    return new S([0, 0, 0], "rgb");
  }
  constructor(t, e) {
    this.type = "int";
    this.mode = e;
    this.comps_ = vi(t, e, this.type);
  }
  getComponents(t) {
    return We(
      mi(
        at(this.comps_),
        {
          mode: this.mode,
          type: this.type,
        },
        {
          mode: t ?? this.mode,
          type: this.type,
        },
      ),
      this.comps_[3],
    );
  }
  toRgbaObject() {
    const t = this.getComponents("rgb");
    return {
      r: t[0],
      g: t[1],
      b: t[2],
      a: t[3],
    };
  }
}
const _t = E("colp");
class aa {
  constructor(t, e) {
    this.alphaViews_ = null;
    this.element = t.createElement("div");
    this.element.classList.add(_t());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("div");
    s.classList.add(_t("hsv"));
    const i = t.createElement("div");
    i.classList.add(_t("sv"));
    this.svPaletteView_ = e.svPaletteView;
    i.appendChild(this.svPaletteView_.element);
    s.appendChild(i);
    const r = t.createElement("div");
    r.classList.add(_t("h"));
    this.hPaletteView_ = e.hPaletteView;
    r.appendChild(this.hPaletteView_.element);
    s.appendChild(r);
    this.element.appendChild(s);
    const o = t.createElement("div");
    o.classList.add(_t("rgb"));
    this.textsView_ = e.textsView;
    o.appendChild(this.textsView_.element);
    this.element.appendChild(o);
    if (e.alphaViews) {
      this.alphaViews_ = {
        palette: e.alphaViews.palette,
        text: e.alphaViews.text,
      };
      const c = t.createElement("div");
      c.classList.add(_t("a"));
      const d = t.createElement("div");
      d.classList.add(_t("ap"));
      d.appendChild(this.alphaViews_.palette.element);
      c.appendChild(d);
      const p = t.createElement("div");
      p.classList.add(_t("at"));
      p.appendChild(this.alphaViews_.text.element);
      c.appendChild(p);
      this.element.appendChild(c);
    }
  }
  get allFocusableElements() {
    const t = [
      this.svPaletteView_.element,
      this.hPaletteView_.element,
      this.textsView_.modeSelectElement,
      ...this.textsView_.inputViews.map((e) => e.inputElement),
    ];
    if (this.alphaViews_) {
      t.push(
        this.alphaViews_.palette.element,
        this.alphaViews_.text.inputElement,
      );
    }
    return t;
  }
}
function la(n) {
  if (n === "int") {
    return "int";
  } else if (n === "float") {
    return "float";
  } else {
    return undefined;
  }
}
function Dn(n) {
  return $(n, (t) => ({
    color: t.optional.object({
      alpha: t.optional.boolean,
      type: t.optional.custom(la),
    }),
    expanded: t.optional.boolean,
    picker: t.optional.custom(hi),
    readonly: t.optional.constant(false),
  }));
}
function $t(n) {
  if (n) {
    return 0.1;
  } else {
    return 1;
  }
}
function bi(n) {
  return n.color?.type;
}
class Rn {
  constructor(t, e) {
    this.type = "float";
    this.mode = e;
    this.comps_ = vi(t, e, this.type);
  }
  getComponents(t) {
    return We(
      mi(
        at(this.comps_),
        {
          mode: this.mode,
          type: this.type,
        },
        {
          mode: t ?? this.mode,
          type: this.type,
        },
      ),
      this.comps_[3],
    );
  }
  toRgbaObject() {
    const t = this.getComponents("rgb");
    return {
      r: t[0],
      g: t[1],
      b: t[2],
      a: t[3],
    };
  }
}
const ca = {
  int: (n, t) => new S(n, t),
  float: (n, t) => new Rn(n, t),
};
function Nn(n, t, e) {
  return ca[e](n, t);
}
function pa(n) {
  return n.type === "float";
}
function da(n) {
  return n.type === "int";
}
function ha(n) {
  const t = n.getComponents();
  const e = Ht(n.mode, "int");
  return new S(
    [
      Math.round(M(t[0], 0, 1, 0, e[0])),
      Math.round(M(t[1], 0, 1, 0, e[1])),
      Math.round(M(t[2], 0, 1, 0, e[2])),
      t[3],
    ],
    n.mode,
  );
}
function ua(n) {
  const t = n.getComponents();
  const e = Ht(n.mode, "int");
  return new Rn(
    [
      M(t[0], 0, e[0], 0, 1),
      M(t[1], 0, e[1], 0, 1),
      M(t[2], 0, e[2], 0, 1),
      t[3],
    ],
    n.mode,
  );
}
function G(n, t) {
  if (n.type === t) {
    return n;
  }
  if (da(n) && t === "float") {
    return ua(n);
  }
  if (pa(n) && t === "int") {
    return ha(n);
  }
  throw B.shouldNeverHappen();
}
function va(n, t) {
  return (
    n.alpha === t.alpha &&
    n.mode === t.mode &&
    n.notation === t.notation &&
    n.type === t.type
  );
}
function st(n, t) {
  const e = n.match(/^(.+)%$/);
  return Math.min(e ? parseFloat(e[1]) * 0.01 * t : parseFloat(n), t);
}
const ma = {
  deg: (n) => n,
  grad: (n) => (n * 360) / 400,
  rad: (n) => (n * 360) / (Math.PI * 2),
  turn: (n) => n * 360,
};
function fi(n) {
  const t = n.match(/^([0-9.]+?)(deg|grad|rad|turn)$/);
  if (!t) {
    return parseFloat(n);
  }
  const e = parseFloat(t[1]);
  const s = t[2];
  return ma[s](e);
}
function gi(n) {
  const t = n.match(
    /^rgb\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!t) {
    return null;
  }
  const e = [st(t[1], 255), st(t[2], 255), st(t[3], 255)];
  if (isNaN(e[0]) || isNaN(e[1]) || isNaN(e[2])) {
    return null;
  } else {
    return e;
  }
}
function ba(n) {
  const t = gi(n);
  if (t) {
    return new S(t, "rgb");
  } else {
    return null;
  }
}
function _i(n) {
  const t = n.match(
    /^rgba\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!t) {
    return null;
  }
  const e = [st(t[1], 255), st(t[2], 255), st(t[3], 255), st(t[4], 1)];
  if (isNaN(e[0]) || isNaN(e[1]) || isNaN(e[2]) || isNaN(e[3])) {
    return null;
  } else {
    return e;
  }
}
function fa(n) {
  const t = _i(n);
  if (t) {
    return new S(t, "rgb");
  } else {
    return null;
  }
}
function wi(n) {
  const t = n.match(
    /^hsl\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!t) {
    return null;
  }
  const e = [fi(t[1]), st(t[2], 100), st(t[3], 100)];
  if (isNaN(e[0]) || isNaN(e[1]) || isNaN(e[2])) {
    return null;
  } else {
    return e;
  }
}
function ga(n) {
  const t = wi(n);
  if (t) {
    return new S(t, "hsl");
  } else {
    return null;
  }
}
function yi(n) {
  const t = n.match(
    /^hsla\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!t) {
    return null;
  }
  const e = [fi(t[1]), st(t[2], 100), st(t[3], 100), st(t[4], 1)];
  if (isNaN(e[0]) || isNaN(e[1]) || isNaN(e[2]) || isNaN(e[3])) {
    return null;
  } else {
    return e;
  }
}
function _a(n) {
  const t = yi(n);
  if (t) {
    return new S(t, "hsl");
  } else {
    return null;
  }
}
function xi(n) {
  const t = n.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
  if (t) {
    return [
      parseInt(t[1] + t[1], 16),
      parseInt(t[2] + t[2], 16),
      parseInt(t[3] + t[3], 16),
    ];
  }
  const e = n.match(
    /^(?:#|0x)([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/,
  );
  if (e) {
    return [parseInt(e[1], 16), parseInt(e[2], 16), parseInt(e[3], 16)];
  } else {
    return null;
  }
}
function wa(n) {
  const t = xi(n);
  if (t) {
    return new S(t, "rgb");
  } else {
    return null;
  }
}
function Ci(n) {
  const t = n.match(/^#?([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
  if (t) {
    return [
      parseInt(t[1] + t[1], 16),
      parseInt(t[2] + t[2], 16),
      parseInt(t[3] + t[3], 16),
      M(parseInt(t[4] + t[4], 16), 0, 255, 0, 1),
    ];
  }
  const e = n.match(
    /^(?:#|0x)?([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/,
  );
  if (e) {
    return [
      parseInt(e[1], 16),
      parseInt(e[2], 16),
      parseInt(e[3], 16),
      M(parseInt(e[4], 16), 0, 255, 0, 1),
    ];
  } else {
    return null;
  }
}
function ya(n) {
  const t = Ci(n);
  if (t) {
    return new S(t, "rgb");
  } else {
    return null;
  }
}
function ki(n) {
  const t = n.match(
    /^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/,
  );
  if (!t) {
    return null;
  }
  const e = [parseFloat(t[1]), parseFloat(t[2]), parseFloat(t[3])];
  if (isNaN(e[0]) || isNaN(e[1]) || isNaN(e[2])) {
    return null;
  } else {
    return e;
  }
}
function xa(n) {
  return (t) => {
    const e = ki(t);
    if (e) {
      return Nn(e, "rgb", n);
    } else {
      return null;
    }
  };
}
function Pi(n) {
  const t = n.match(
    /^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*a\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/,
  );
  if (!t) {
    return null;
  }
  const e = [
    parseFloat(t[1]),
    parseFloat(t[2]),
    parseFloat(t[3]),
    parseFloat(t[4]),
  ];
  if (isNaN(e[0]) || isNaN(e[1]) || isNaN(e[2]) || isNaN(e[3])) {
    return null;
  } else {
    return e;
  }
}
function Ca(n) {
  return (t) => {
    const e = Pi(t);
    if (e) {
      return Nn(e, "rgb", n);
    } else {
      return null;
    }
  };
}
const ka = [
  {
    parser: xi,
    result: {
      alpha: false,
      mode: "rgb",
      notation: "hex",
    },
  },
  {
    parser: Ci,
    result: {
      alpha: true,
      mode: "rgb",
      notation: "hex",
    },
  },
  {
    parser: gi,
    result: {
      alpha: false,
      mode: "rgb",
      notation: "func",
    },
  },
  {
    parser: _i,
    result: {
      alpha: true,
      mode: "rgb",
      notation: "func",
    },
  },
  {
    parser: wi,
    result: {
      alpha: false,
      mode: "hsl",
      notation: "func",
    },
  },
  {
    parser: yi,
    result: {
      alpha: true,
      mode: "hsl",
      notation: "func",
    },
  },
  {
    parser: ki,
    result: {
      alpha: false,
      mode: "rgb",
      notation: "object",
    },
  },
  {
    parser: Pi,
    result: {
      alpha: true,
      mode: "rgb",
      notation: "object",
    },
  },
];
function Pa(n) {
  return ka.reduce(
    (t, { parser: e, result: s }) => t || (e(n) ? s : null),
    null,
  );
}
function Ea(n, t = "int") {
  const e = Pa(n);
  if (e) {
    if (e.notation === "hex" && t !== "float") {
      return Object.assign(Object.assign({}, e), {
        type: "int",
      });
    } else if (e.notation === "func") {
      return Object.assign(Object.assign({}, e), {
        type: t,
      });
    } else {
      return null;
    }
  } else {
    return null;
  }
}
function ye(n) {
  const t = [wa, ya, ba, fa, ga, _a];
  t.push(xa("int"), Ca("int"));
  const e = Io(t);
  return (s) => {
    const i = e(s);
    if (i) {
      return G(i, n);
    } else {
      return null;
    }
  };
}
function Va(n) {
  const t = ye("int");
  if (typeof n != "string") {
    return S.black();
  }
  const e = t(n);
  return e ?? S.black();
}
function Ei(n) {
  const t = K(Math.floor(n), 0, 255).toString(16);
  if (t.length === 1) {
    return `0${t}`;
  } else {
    return t;
  }
}
function jn(n, t = "#") {
  const e = at(n.getComponents("rgb")).map(Ei).join("");
  return `${t}${e}`;
}
function In(n, t = "#") {
  const e = n.getComponents("rgb");
  const s = [e[0], e[1], e[2], e[3] * 255].map(Ei).join("");
  return `${t}${s}`;
}
function Vi(n) {
  const t = X(0);
  const e = G(n, "int");
  return `rgb(${at(e.getComponents("rgb"))
    .map((i) => t(i))
    .join(", ")})`;
}
function Be(n) {
  const t = X(2);
  const e = X(0);
  return `rgba(${G(n, "int")
    .getComponents("rgb")
    .map((r, o) => (o === 3 ? t : e)(r))
    .join(", ")})`;
}
function Sa(n) {
  const t = [X(0), Fe, Fe];
  const e = G(n, "int");
  return `hsl(${at(e.getComponents("hsl"))
    .map((i, r) => t[r](i))
    .join(", ")})`;
}
function La(n) {
  const t = [X(0), Fe, Fe, X(2)];
  return `hsla(${G(n, "int")
    .getComponents("hsl")
    .map((i, r) => t[r](i))
    .join(", ")})`;
}
function Si(n, t) {
  const e = X(t === "float" ? 2 : 0);
  const s = ["r", "g", "b"];
  const i = G(n, t);
  return `{${at(i.getComponents("rgb"))
    .map((o, c) => `${s[c]}: ${e(o)}`)
    .join(", ")}}`;
}
function Ma(n) {
  return (t) => Si(t, n);
}
function Li(n, t) {
  const e = X(2);
  const s = X(t === "float" ? 2 : 0);
  const i = ["r", "g", "b", "a"];
  return `{${G(n, t)
    .getComponents("rgb")
    .map((c, d) => {
      const p = d === 3 ? e : s;
      return `${i[d]}: ${p(c)}`;
    })
    .join(", ")}}`;
}
function Aa(n) {
  return (t) => Li(t, n);
}
const Oa = [
  {
    format: {
      alpha: false,
      mode: "rgb",
      notation: "hex",
      type: "int",
    },
    stringifier: jn,
  },
  {
    format: {
      alpha: true,
      mode: "rgb",
      notation: "hex",
      type: "int",
    },
    stringifier: In,
  },
  {
    format: {
      alpha: false,
      mode: "rgb",
      notation: "func",
      type: "int",
    },
    stringifier: Vi,
  },
  {
    format: {
      alpha: true,
      mode: "rgb",
      notation: "func",
      type: "int",
    },
    stringifier: Be,
  },
  {
    format: {
      alpha: false,
      mode: "hsl",
      notation: "func",
      type: "int",
    },
    stringifier: Sa,
  },
  {
    format: {
      alpha: true,
      mode: "hsl",
      notation: "func",
      type: "int",
    },
    stringifier: La,
  },
  ...["int", "float"].reduce(
    (n, t) => [
      ...n,
      {
        format: {
          alpha: false,
          mode: "rgb",
          notation: "object",
          type: t,
        },
        stringifier: Ma(t),
      },
      {
        format: {
          alpha: true,
          mode: "rgb",
          notation: "object",
          type: t,
        },
        stringifier: Aa(t),
      },
    ],
    [],
  ),
];
function Mi(n) {
  return Oa.reduce(
    (t, e) => t || (va(e.format, n) ? e.stringifier : null),
    null,
  );
}
const oe = E("apl");
class Ta {
  constructor(t, e) {
    this.onValueChange_ = this.onValueChange_.bind(this);
    this.value = e.value;
    this.value.emitter.on("change", this.onValueChange_);
    this.element = t.createElement("div");
    this.element.classList.add(oe());
    e.viewProps.bindClassModifiers(this.element);
    e.viewProps.bindTabIndex(this.element);
    const s = t.createElement("div");
    s.classList.add(oe("b"));
    this.element.appendChild(s);
    const i = t.createElement("div");
    i.classList.add(oe("c"));
    s.appendChild(i);
    this.colorElem_ = i;
    const r = t.createElement("div");
    r.classList.add(oe("m"));
    this.element.appendChild(r);
    this.markerElem_ = r;
    const o = t.createElement("div");
    o.classList.add(oe("p"));
    this.markerElem_.appendChild(o);
    this.previewElem_ = o;
    this.update_();
  }
  update_() {
    const t = this.value.rawValue;
    const e = t.getComponents("rgb");
    const s = new S([e[0], e[1], e[2], 0], "rgb");
    const i = new S([e[0], e[1], e[2], 255], "rgb");
    const r = ["to right", Be(s), Be(i)];
    this.colorElem_.style.background = `linear-gradient(${r.join(",")})`;
    this.previewElem_.style.backgroundColor = Be(t);
    const o = M(e[3], 0, 1, 0, 100);
    this.markerElem_.style.left = `${o}%`;
  }
  onValueChange_() {
    this.update_();
  }
}
class $a {
  constructor(t, e) {
    this.onKeyDown_ = this.onKeyDown_.bind(this);
    this.onKeyUp_ = this.onKeyUp_.bind(this);
    this.onPointerDown_ = this.onPointerDown_.bind(this);
    this.onPointerMove_ = this.onPointerMove_.bind(this);
    this.onPointerUp_ = this.onPointerUp_.bind(this);
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.view = new Ta(t, {
      value: this.value,
      viewProps: this.viewProps,
    });
    this.ptHandler_ = new Dt(this.view.element);
    this.ptHandler_.emitter.on("down", this.onPointerDown_);
    this.ptHandler_.emitter.on("move", this.onPointerMove_);
    this.ptHandler_.emitter.on("up", this.onPointerUp_);
    this.view.element.addEventListener("keydown", this.onKeyDown_);
    this.view.element.addEventListener("keyup", this.onKeyUp_);
  }
  handlePointerEvent_(t, e) {
    if (!t.point) {
      return;
    }
    const s = t.point.x / t.bounds.width;
    const i = this.value.rawValue;
    const [r, o, c] = i.getComponents("hsv");
    this.value.setRawValue(new S([r, o, c, s], "hsv"), e);
  }
  onPointerDown_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: false,
      last: false,
    });
  }
  onPointerMove_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: false,
      last: false,
    });
  }
  onPointerUp_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: true,
      last: true,
    });
  }
  onKeyDown_(t) {
    const e = J($t(true), mt(t));
    if (e === 0) {
      return;
    }
    const s = this.value.rawValue;
    const [i, r, o, c] = s.getComponents("hsv");
    this.value.setRawValue(new S([i, r, o, c + e], "hsv"), {
      forceEmit: false,
      last: false,
    });
  }
  onKeyUp_(t) {
    if (J($t(true), mt(t)) !== 0) {
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true,
      });
    }
  }
}
const zt = E("coltxt");
function Ba(n) {
  const t = n.createElement("select");
  const e = [
    {
      text: "RGB",
      value: "rgb",
    },
    {
      text: "HSL",
      value: "hsl",
    },
    {
      text: "HSV",
      value: "hsv",
    },
    {
      text: "HEX",
      value: "hex",
    },
  ];
  t.appendChild(
    e.reduce((s, i) => {
      const r = n.createElement("option");
      r.textContent = i.text;
      r.value = i.value;
      s.appendChild(r);
      return s;
    }, n.createDocumentFragment()),
  );
  return t;
}
class Da {
  constructor(t, e) {
    this.element = t.createElement("div");
    this.element.classList.add(zt());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("div");
    s.classList.add(zt("m"));
    this.modeElem_ = Ba(t);
    this.modeElem_.classList.add(zt("ms"));
    s.appendChild(this.modeSelectElement);
    e.viewProps.bindDisabled(this.modeElem_);
    const i = t.createElement("div");
    i.classList.add(zt("mm"));
    i.appendChild(Ue(t, "dropdown"));
    s.appendChild(i);
    this.element.appendChild(s);
    const r = t.createElement("div");
    r.classList.add(zt("w"));
    this.element.appendChild(r);
    this.inputsElem_ = r;
    this.inputViews_ = e.inputViews;
    this.applyInputViews_();
    ut(e.mode, (o) => {
      this.modeElem_.value = o;
    });
  }
  get modeSelectElement() {
    return this.modeElem_;
  }
  get inputViews() {
    return this.inputViews_;
  }
  set inputViews(t) {
    this.inputViews_ = t;
    this.applyInputViews_();
  }
  applyInputViews_() {
    Xs(this.inputsElem_);
    const t = this.element.ownerDocument;
    this.inputViews_.forEach((e) => {
      const s = t.createElement("div");
      s.classList.add(zt("c"));
      s.appendChild(e.element);
      this.inputsElem_.appendChild(s);
    });
  }
}
function Ra(n) {
  return X(n === "float" ? 2 : 0);
}
function Na(n, t, e) {
  const s = Ht(n, t)[e];
  return new ue({
    min: 0,
    max: s,
  });
}
function ja(n, t, e) {
  return new _e(n, {
    arrayPosition: e === 0 ? "fst" : e === 2 ? "lst" : "mid",
    parser: t.parser,
    props: y.fromObject({
      formatter: Ra(t.colorType),
      keyScale: $t(false),
      pointerScale: t.colorType === "float" ? 0.01 : 1,
    }),
    value: T(0, {
      constraint: Na(t.colorMode, t.colorType, e),
    }),
    viewProps: t.viewProps,
  });
}
function Ia(n, t) {
  const e = {
    colorMode: t.colorMode,
    colorType: t.colorType,
    parser: vt,
    viewProps: t.viewProps,
  };
  return [0, 1, 2].map((s) => {
    const i = ja(n, e, s);
    Jt({
      primary: t.value,
      secondary: i.value,
      forward(r) {
        return G(r, t.colorType).getComponents(t.colorMode)[s];
      },
      backward(r, o) {
        const c = t.colorMode;
        const p = G(r, t.colorType).getComponents(c);
        p[s] = o;
        const u = Nn(We(at(p), p[3]), c, t.colorType);
        return G(u, "int");
      },
    });
    return i;
  });
}
function Fa(n, t) {
  const e = new pe(n, {
    parser: ye("int"),
    props: y.fromObject({
      formatter: jn,
    }),
    value: T(S.black()),
    viewProps: t.viewProps,
  });
  Jt({
    primary: t.value,
    secondary: e.value,
    forward: (s) => new S(at(s.getComponents()), s.mode),
    backward: (s, i) =>
      new S(We(at(i.getComponents(s.mode)), s.getComponents()[3]), s.mode),
  });
  return [e];
}
function za(n) {
  return n !== "hex";
}
class Ka {
  constructor(t, e) {
    this.onModeSelectChange_ = this.onModeSelectChange_.bind(this);
    this.colorType_ = e.colorType;
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.colorMode = T(this.value.rawValue.mode);
    this.ccs_ = this.createComponentControllers_(t);
    this.view = new Da(t, {
      mode: this.colorMode,
      inputViews: [this.ccs_[0].view, this.ccs_[1].view, this.ccs_[2].view],
      viewProps: this.viewProps,
    });
    this.view.modeSelectElement.addEventListener(
      "change",
      this.onModeSelectChange_,
    );
  }
  createComponentControllers_(t) {
    const e = this.colorMode.rawValue;
    if (za(e)) {
      return Ia(t, {
        colorMode: e,
        colorType: this.colorType_,
        value: this.value,
        viewProps: this.viewProps,
      });
    } else {
      return Fa(t, {
        value: this.value,
        viewProps: this.viewProps,
      });
    }
  }
  onModeSelectChange_(t) {
    const e = t.currentTarget;
    this.colorMode.rawValue = e.value;
    this.ccs_ = this.createComponentControllers_(
      this.view.element.ownerDocument,
    );
    this.view.inputViews = this.ccs_.map((s) => s.view);
  }
}
const cn = E("hpl");
class qa {
  constructor(t, e) {
    this.onValueChange_ = this.onValueChange_.bind(this);
    this.value = e.value;
    this.value.emitter.on("change", this.onValueChange_);
    this.element = t.createElement("div");
    this.element.classList.add(cn());
    e.viewProps.bindClassModifiers(this.element);
    e.viewProps.bindTabIndex(this.element);
    const s = t.createElement("div");
    s.classList.add(cn("c"));
    this.element.appendChild(s);
    const i = t.createElement("div");
    i.classList.add(cn("m"));
    this.element.appendChild(i);
    this.markerElem_ = i;
    this.update_();
  }
  update_() {
    const t = this.value.rawValue;
    const [e] = t.getComponents("hsv");
    this.markerElem_.style.backgroundColor = Vi(new S([e, 100, 100], "hsv"));
    const s = M(e, 0, 360, 0, 100);
    this.markerElem_.style.left = `${s}%`;
  }
  onValueChange_() {
    this.update_();
  }
}
class Ua {
  constructor(t, e) {
    this.onKeyDown_ = this.onKeyDown_.bind(this);
    this.onKeyUp_ = this.onKeyUp_.bind(this);
    this.onPointerDown_ = this.onPointerDown_.bind(this);
    this.onPointerMove_ = this.onPointerMove_.bind(this);
    this.onPointerUp_ = this.onPointerUp_.bind(this);
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.view = new qa(t, {
      value: this.value,
      viewProps: this.viewProps,
    });
    this.ptHandler_ = new Dt(this.view.element);
    this.ptHandler_.emitter.on("down", this.onPointerDown_);
    this.ptHandler_.emitter.on("move", this.onPointerMove_);
    this.ptHandler_.emitter.on("up", this.onPointerUp_);
    this.view.element.addEventListener("keydown", this.onKeyDown_);
    this.view.element.addEventListener("keyup", this.onKeyUp_);
  }
  handlePointerEvent_(t, e) {
    if (!t.point) {
      return;
    }
    const s = M(K(t.point.x, 0, t.bounds.width), 0, t.bounds.width, 0, 360);
    const i = this.value.rawValue;
    const [, r, o, c] = i.getComponents("hsv");
    this.value.setRawValue(new S([s, r, o, c], "hsv"), e);
  }
  onPointerDown_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: false,
      last: false,
    });
  }
  onPointerMove_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: false,
      last: false,
    });
  }
  onPointerUp_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: true,
      last: true,
    });
  }
  onKeyDown_(t) {
    const e = J($t(false), mt(t));
    if (e === 0) {
      return;
    }
    const s = this.value.rawValue;
    const [i, r, o, c] = s.getComponents("hsv");
    this.value.setRawValue(new S([i + e, r, o, c], "hsv"), {
      forceEmit: false,
      last: false,
    });
  }
  onKeyUp_(t) {
    if (J($t(false), mt(t)) !== 0) {
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true,
      });
    }
  }
}
const pn = E("svp");
const Es = 64;
class Ha {
  constructor(t, e) {
    this.onValueChange_ = this.onValueChange_.bind(this);
    this.value = e.value;
    this.value.emitter.on("change", this.onValueChange_);
    this.element = t.createElement("div");
    this.element.classList.add(pn());
    e.viewProps.bindClassModifiers(this.element);
    e.viewProps.bindTabIndex(this.element);
    const s = t.createElement("canvas");
    s.height = Es;
    s.width = Es;
    s.classList.add(pn("c"));
    this.element.appendChild(s);
    this.canvasElement = s;
    const i = t.createElement("div");
    i.classList.add(pn("m"));
    this.element.appendChild(i);
    this.markerElem_ = i;
    this.update_();
  }
  update_() {
    const t = qr(this.canvasElement);
    if (!t) {
      return;
    }
    const s = this.value.rawValue.getComponents("hsv");
    const i = this.canvasElement.width;
    const r = this.canvasElement.height;
    const o = t.getImageData(0, 0, i, r);
    const c = o.data;
    for (let u = 0; u < r; u++) {
      for (let m = 0; m < i; m++) {
        const x = M(m, 0, i, 0, 100);
        const D = M(u, 0, r, 100, 0);
        const O = ui(s[0], x, D);
        const L = (u * i + m) * 4;
        c[L] = O[0];
        c[L + 1] = O[1];
        c[L + 2] = O[2];
        c[L + 3] = 255;
      }
    }
    t.putImageData(o, 0, 0);
    const d = M(s[1], 0, 100, 0, 100);
    this.markerElem_.style.left = `${d}%`;
    const p = M(s[2], 0, 100, 100, 0);
    this.markerElem_.style.top = `${p}%`;
  }
  onValueChange_() {
    this.update_();
  }
}
class Ga {
  constructor(t, e) {
    this.onKeyDown_ = this.onKeyDown_.bind(this);
    this.onKeyUp_ = this.onKeyUp_.bind(this);
    this.onPointerDown_ = this.onPointerDown_.bind(this);
    this.onPointerMove_ = this.onPointerMove_.bind(this);
    this.onPointerUp_ = this.onPointerUp_.bind(this);
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.view = new Ha(t, {
      value: this.value,
      viewProps: this.viewProps,
    });
    this.ptHandler_ = new Dt(this.view.element);
    this.ptHandler_.emitter.on("down", this.onPointerDown_);
    this.ptHandler_.emitter.on("move", this.onPointerMove_);
    this.ptHandler_.emitter.on("up", this.onPointerUp_);
    this.view.element.addEventListener("keydown", this.onKeyDown_);
    this.view.element.addEventListener("keyup", this.onKeyUp_);
  }
  handlePointerEvent_(t, e) {
    if (!t.point) {
      return;
    }
    const s = M(t.point.x, 0, t.bounds.width, 0, 100);
    const i = M(t.point.y, 0, t.bounds.height, 100, 0);
    const [r, , , o] = this.value.rawValue.getComponents("hsv");
    this.value.setRawValue(new S([r, s, i, o], "hsv"), e);
  }
  onPointerDown_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: false,
      last: false,
    });
  }
  onPointerMove_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: false,
      last: false,
    });
  }
  onPointerUp_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: true,
      last: true,
    });
  }
  onKeyDown_(t) {
    if (ci(t.key)) {
      t.preventDefault();
    }
    const [e, s, i, r] = this.value.rawValue.getComponents("hsv");
    const o = $t(false);
    const c = J(o, mt(t));
    const d = J(o, de(t));
    if (c !== 0 || d !== 0) {
      this.value.setRawValue(new S([e, s + c, i + d, r], "hsv"), {
        forceEmit: false,
        last: false,
      });
    }
  }
  onKeyUp_(t) {
    const e = $t(false);
    const s = J(e, mt(t));
    const i = J(e, de(t));
    if (s !== 0 || i !== 0) {
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true,
      });
    }
  }
}
class Wa {
  constructor(t, e) {
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.hPaletteC_ = new Ua(t, {
      value: this.value,
      viewProps: this.viewProps,
    });
    this.svPaletteC_ = new Ga(t, {
      value: this.value,
      viewProps: this.viewProps,
    });
    this.alphaIcs_ = e.supportsAlpha
      ? {
          palette: new $a(t, {
            value: this.value,
            viewProps: this.viewProps,
          }),
          text: new _e(t, {
            parser: vt,
            props: y.fromObject({
              pointerScale: 0.01,
              keyScale: 0.1,
              formatter: X(2),
            }),
            value: T(0, {
              constraint: new ue({
                min: 0,
                max: 1,
              }),
            }),
            viewProps: this.viewProps,
          }),
        }
      : null;
    if (this.alphaIcs_) {
      Jt({
        primary: this.value,
        secondary: this.alphaIcs_.text.value,
        forward: (s) => s.getComponents()[3],
        backward: (s, i) => {
          const r = s.getComponents();
          r[3] = i;
          return new S(r, s.mode);
        },
      });
    }
    this.textsC_ = new Ka(t, {
      colorType: e.colorType,
      value: this.value,
      viewProps: this.viewProps,
    });
    this.view = new aa(t, {
      alphaViews: this.alphaIcs_
        ? {
            palette: this.alphaIcs_.palette.view,
            text: this.alphaIcs_.text.view,
          }
        : null,
      hPaletteView: this.hPaletteC_.view,
      supportsAlpha: e.supportsAlpha,
      svPaletteView: this.svPaletteC_.view,
      textsView: this.textsC_.view,
      viewProps: this.viewProps,
    });
  }
  get textsController() {
    return this.textsC_;
  }
}
const dn = E("colsw");
class Ya {
  constructor(t, e) {
    this.onValueChange_ = this.onValueChange_.bind(this);
    e.value.emitter.on("change", this.onValueChange_);
    this.value = e.value;
    this.element = t.createElement("div");
    this.element.classList.add(dn());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("div");
    s.classList.add(dn("sw"));
    this.element.appendChild(s);
    this.swatchElem_ = s;
    const i = t.createElement("button");
    i.classList.add(dn("b"));
    e.viewProps.bindDisabled(i);
    this.element.appendChild(i);
    this.buttonElement = i;
    this.update_();
  }
  update_() {
    const t = this.value.rawValue;
    this.swatchElem_.style.backgroundColor = In(t);
  }
  onValueChange_() {
    this.update_();
  }
}
class Ja {
  constructor(t, e) {
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.view = new Ya(t, {
      value: this.value,
      viewProps: this.viewProps,
    });
  }
}
class Fn {
  constructor(t, e) {
    this.onButtonBlur_ = this.onButtonBlur_.bind(this);
    this.onButtonClick_ = this.onButtonClick_.bind(this);
    this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this);
    this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this);
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.foldable_ = me.create(e.expanded);
    this.swatchC_ = new Ja(t, {
      value: this.value,
      viewProps: this.viewProps,
    });
    const s = this.swatchC_.view.buttonElement;
    s.addEventListener("blur", this.onButtonBlur_);
    s.addEventListener("click", this.onButtonClick_);
    this.textC_ = new pe(t, {
      parser: e.parser,
      props: y.fromObject({
        formatter: e.formatter,
      }),
      value: this.value,
      viewProps: this.viewProps,
    });
    this.view = new Zo(t, {
      foldable: this.foldable_,
      pickerLayout: e.pickerLayout,
    });
    this.view.swatchElement.appendChild(this.swatchC_.view.element);
    this.view.textElement.appendChild(this.textC_.view.element);
    this.popC_ =
      e.pickerLayout === "popup"
        ? new oi(t, {
            viewProps: this.viewProps,
          })
        : null;
    const i = new Wa(t, {
      colorType: e.colorType,
      supportsAlpha: e.supportsAlpha,
      value: this.value,
      viewProps: this.viewProps,
    });
    i.view.allFocusableElements.forEach((r) => {
      r.addEventListener("blur", this.onPopupChildBlur_);
      r.addEventListener("keydown", this.onPopupChildKeydown_);
    });
    this.pickerC_ = i;
    if (this.popC_) {
      this.view.element.appendChild(this.popC_.view.element);
      this.popC_.view.element.appendChild(i.view.element);
      Jt({
        primary: this.foldable_.value("expanded"),
        secondary: this.popC_.shows,
        forward: (r) => r,
        backward: (r, o) => o,
      });
    } else if (this.view.pickerElement) {
      this.view.pickerElement.appendChild(this.pickerC_.view.element);
      On(this.foldable_, this.view.pickerElement);
    }
  }
  get textController() {
    return this.textC_;
  }
  onButtonBlur_(t) {
    if (!this.popC_) {
      return;
    }
    const e = this.view.element;
    const s = t.relatedTarget;
    if (!s || !e.contains(s)) {
      this.popC_.shows.rawValue = false;
    }
  }
  onButtonClick_() {
    this.foldable_.set("expanded", !this.foldable_.get("expanded"));
    if (this.foldable_.get("expanded")) {
      this.pickerC_.view.allFocusableElements[0].focus();
    }
  }
  onPopupChildBlur_(t) {
    if (!this.popC_) {
      return;
    }
    const e = this.popC_.view.element;
    const s = Qs(t);
    if (
      (!s || !e.contains(s)) &&
      (!s || s !== this.swatchC_.view.buttonElement || !!En(e.ownerDocument))
    ) {
      this.popC_.shows.rawValue = false;
    }
  }
  onPopupChildKeydown_(t) {
    if (this.popC_) {
      if (t.key === "Escape") {
        this.popC_.shows.rawValue = false;
      }
    } else if (this.view.pickerElement && t.key === "Escape") {
      this.swatchC_.view.buttonElement.focus();
    }
  }
}
function Xa(n) {
  return at(n.getComponents("rgb")).reduce(
    (t, e) => (t << 8) | (Math.floor(e) & 255),
    0,
  );
}
function Qa(n) {
  return (
    n.getComponents("rgb").reduce((t, e, s) => {
      const i = Math.floor(s === 3 ? e * 255 : e) & 255;
      return (t << 8) | i;
    }, 0) >>> 0
  );
}
function Za(n) {
  return new S([(n >> 16) & 255, (n >> 8) & 255, n & 255], "rgb");
}
function tl(n) {
  return new S(
    [
      (n >> 24) & 255,
      (n >> 16) & 255,
      (n >> 8) & 255,
      M(n & 255, 0, 255, 0, 1),
    ],
    "rgb",
  );
}
function el(n) {
  if (typeof n != "number") {
    return S.black();
  } else {
    return Za(n);
  }
}
function nl(n) {
  if (typeof n != "number") {
    return S.black();
  } else {
    return tl(n);
  }
}
function De(n, t) {
  if (typeof n != "object" || A(n)) {
    return false;
  } else {
    return t in n && typeof n[t] == "number";
  }
}
function Ai(n) {
  return De(n, "r") && De(n, "g") && De(n, "b");
}
function Oi(n) {
  return Ai(n) && De(n, "a");
}
function Ti(n) {
  return Ai(n);
}
function zn(n, t) {
  if (n.mode !== t.mode || n.type !== t.type) {
    return false;
  }
  const e = n.getComponents();
  const s = t.getComponents();
  for (let i = 0; i < e.length; i++) {
    if (e[i] !== s[i]) {
      return false;
    }
  }
  return true;
}
function Vs(n) {
  if ("a" in n) {
    return [n.r, n.g, n.b, n.a];
  } else {
    return [n.r, n.g, n.b];
  }
}
function sl(n) {
  const t = Mi(n);
  if (t) {
    return (e, s) => {
      we(e, t(s));
    };
  } else {
    return null;
  }
}
function il(n) {
  const t = n ? Qa : Xa;
  return (e, s) => {
    we(e, t(s));
  };
}
function rl(n, t, e) {
  const i = G(t, e).toRgbaObject();
  n.writeProperty("r", i.r);
  n.writeProperty("g", i.g);
  n.writeProperty("b", i.b);
  n.writeProperty("a", i.a);
}
function ol(n, t, e) {
  const i = G(t, e).toRgbaObject();
  n.writeProperty("r", i.r);
  n.writeProperty("g", i.g);
  n.writeProperty("b", i.b);
}
function al(n, t) {
  return (e, s) => {
    if (n) {
      rl(e, s, t);
    } else {
      ol(e, s, t);
    }
  };
}
function ll(n) {
  var t;
  return (
    (t = n == null ? undefined : n.color) !== null &&
    t !== undefined &&
    !!t.alpha
  );
}
function cl(n) {
  if (n) {
    return (t) => In(t, "0x");
  } else {
    return (t) => jn(t, "0x");
  }
}
function pl(n) {
  return "color" in n || n.view === "color";
}
const dl = W({
  id: "input-color-number",
  type: "input",
  accept: (n, t) => {
    if (typeof n != "number" || !pl(t)) {
      return null;
    }
    const e = Dn(t);
    if (e) {
      return {
        initialValue: n,
        params: Object.assign(Object.assign({}, e), {
          supportsAlpha: ll(t),
        }),
      };
    } else {
      return null;
    }
  },
  binding: {
    reader: (n) => (n.params.supportsAlpha ? nl : el),
    equals: zn,
    writer: (n) => il(n.params.supportsAlpha),
  },
  controller: (n) => {
    return new Fn(n.document, {
      colorType: "int",
      expanded: n.params.expanded ?? false,
      formatter: cl(n.params.supportsAlpha),
      parser: ye("int"),
      pickerLayout: n.params.picker ?? "popup",
      supportsAlpha: n.params.supportsAlpha,
      value: n.value,
      viewProps: n.viewProps,
    });
  },
});
function hl(n, t) {
  if (!Ti(n)) {
    return G(S.black(), t);
  }
  if (t === "int") {
    const e = Vs(n);
    return new S(e, "rgb");
  }
  if (t === "float") {
    const e = Vs(n);
    return new Rn(e, "rgb");
  }
  return G(S.black(), "int");
}
function ul(n) {
  return Oi(n);
}
function vl(n) {
  return (t) => {
    const e = hl(t, n);
    return G(e, "int");
  };
}
function ml(n, t) {
  return (e) => (n ? Li(e, t) : Si(e, t));
}
const bl = W({
  id: "input-color-object",
  type: "input",
  accept: (n, t) => {
    if (!Ti(n)) {
      return null;
    }
    const s = Dn(t);
    if (s) {
      return {
        initialValue: n,
        params: Object.assign(Object.assign({}, s), {
          colorType: bi(t) ?? "int",
        }),
      };
    } else {
      return null;
    }
  },
  binding: {
    reader: (n) => vl(n.params.colorType),
    equals: zn,
    writer: (n) => al(ul(n.initialValue), n.params.colorType),
  },
  controller: (n) => {
    const s = Oi(n.initialValue);
    return new Fn(n.document, {
      colorType: n.params.colorType,
      expanded: n.params.expanded ?? false,
      formatter: ml(s, n.params.colorType),
      parser: ye("int"),
      pickerLayout: n.params.picker ?? "popup",
      supportsAlpha: s,
      value: n.value,
      viewProps: n.viewProps,
    });
  },
});
const fl = W({
  id: "input-color-string",
  type: "input",
  accept: (n, t) => {
    if (typeof n != "string" || t.view === "text") {
      return null;
    }
    const e = Ea(n, bi(t));
    if (!e) {
      return null;
    }
    const s = Mi(e);
    if (!s) {
      return null;
    }
    const i = Dn(t);
    if (i) {
      return {
        initialValue: n,
        params: Object.assign(Object.assign({}, i), {
          format: e,
          stringifier: s,
        }),
      };
    } else {
      return null;
    }
  },
  binding: {
    reader: () => Va,
    equals: zn,
    writer: (n) => {
      const t = sl(n.params.format);
      if (!t) {
        throw B.notBindable();
      }
      return t;
    },
  },
  controller: (n) => {
    return new Fn(n.document, {
      colorType: n.params.format.type,
      expanded: n.params.expanded ?? false,
      formatter: n.params.stringifier,
      parser: ye("int"),
      pickerLayout: n.params.picker ?? "popup",
      supportsAlpha: n.params.format.alpha,
      value: n.value,
      viewProps: n.viewProps,
    });
  },
});
class Kn {
  constructor(t) {
    this.components = t.components;
    this.asm_ = t.assembly;
  }
  constrain(t) {
    const e = this.asm_.toComponents(t).map((s, i) => {
      var r;
      return (
        ((r = this.components[i]) === null || r === undefined
          ? undefined
          : r.constrain(s)) ?? s
      );
    });
    return this.asm_.fromComponents(e);
  }
}
const Ss = E("pndtxt");
class gl {
  constructor(t, e) {
    this.textViews = e.textViews;
    this.element = t.createElement("div");
    this.element.classList.add(Ss());
    this.textViews.forEach((s) => {
      const i = t.createElement("div");
      i.classList.add(Ss("a"));
      i.appendChild(s.element);
      this.element.appendChild(i);
    });
  }
}
function _l(n, t, e) {
  return new _e(n, {
    arrayPosition: e === 0 ? "fst" : e === t.axes.length - 1 ? "lst" : "mid",
    parser: t.parser,
    props: t.axes[e].textProps,
    value: T(0, {
      constraint: t.axes[e].constraint,
    }),
    viewProps: t.viewProps,
  });
}
class qn {
  constructor(t, e) {
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.acs_ = e.axes.map((s, i) => _l(t, e, i));
    this.acs_.forEach((s, i) => {
      Jt({
        primary: this.value,
        secondary: s.value,
        forward: (r) => e.assembly.toComponents(r)[i],
        backward: (r, o) => {
          const c = e.assembly.toComponents(r);
          c[i] = o;
          return e.assembly.fromComponents(c);
        },
      });
    });
    this.view = new gl(t, {
      textViews: this.acs_.map((s) => s.view),
    });
  }
  get textControllers() {
    return this.acs_;
  }
}
class wl extends ce {
  get max() {
    return this.controller.valueController.sliderController.props.get("max");
  }
  set max(t) {
    this.controller.valueController.sliderController.props.set("max", t);
  }
  get min() {
    return this.controller.valueController.sliderController.props.get("min");
  }
  set min(t) {
    this.controller.valueController.sliderController.props.set("min", t);
  }
}
function yl(n, t) {
  const e = [];
  const s = Us(n, t);
  if (s) {
    e.push(s);
  }
  const i = Hs(n);
  if (i) {
    e.push(i);
  }
  const r = Bn(n.options);
  if (r) {
    e.push(r);
  }
  return new be(e);
}
const xl = W({
  id: "input-number",
  type: "input",
  accept: (n, t) => {
    if (typeof n != "number") {
      return null;
    }
    const e = $(t, (s) =>
      Object.assign(Object.assign({}, Ws(s)), {
        options: s.optional.custom(ge),
        readonly: s.optional.constant(false),
      }),
    );
    if (e) {
      return {
        initialValue: n,
        params: e,
      };
    } else {
      return null;
    }
  },
  binding: {
    reader: (n) => Fs,
    constraint: (n) => yl(n.params, n.initialValue),
    writer: (n) => we,
  },
  controller: (n) => {
    const t = n.value;
    const e = n.constraint;
    const s = e && Ie(e, fe);
    if (s) {
      return new kt(n.document, {
        props: new y({
          options: s.values.value("options"),
        }),
        value: t,
        viewProps: n.viewProps,
      });
    }
    const i = Gs(n.params, t.rawValue);
    const r = e && Ie(e, ue);
    if (r) {
      return new ze(
        n.document,
        Object.assign(
          Object.assign(
            {},
            pi(
              Object.assign(Object.assign({}, i), {
                keyScale: T(i.keyScale),
                max: r.values.value("max"),
                min: r.values.value("min"),
              }),
            ),
          ),
          {
            parser: vt,
            value: t,
            viewProps: n.viewProps,
          },
        ),
      );
    } else {
      return new _e(n.document, {
        parser: vt,
        props: y.fromObject(i),
        value: t,
        viewProps: n.viewProps,
      });
    }
  },
  api(n) {
    if (typeof n.controller.value.rawValue != "number") {
      return null;
    } else if (n.controller.valueController instanceof ze) {
      return new wl(n.controller);
    } else if (n.controller.valueController instanceof kt) {
      return new Tn(n.controller);
    } else {
      return null;
    }
  },
});
class Ct {
  constructor(t = 0, e = 0) {
    this.x = t;
    this.y = e;
  }
  getComponents() {
    return [this.x, this.y];
  }
  static isObject(t) {
    if (A(t)) {
      return false;
    }
    const e = t.x;
    const s = t.y;
    return typeof e == "number" && typeof s == "number";
  }
  static equals(t, e) {
    return t.x === e.x && t.y === e.y;
  }
  toObject() {
    return {
      x: this.x,
      y: this.y,
    };
  }
}
const $i = {
  toComponents: (n) => n.getComponents(),
  fromComponents: (n) => new Ct(...n),
};
const Kt = E("p2d");
class Cl {
  constructor(t, e) {
    this.element = t.createElement("div");
    this.element.classList.add(Kt());
    e.viewProps.bindClassModifiers(this.element);
    ut(e.expanded, Gt(this.element, Kt(undefined, "expanded")));
    const s = t.createElement("div");
    s.classList.add(Kt("h"));
    this.element.appendChild(s);
    const i = t.createElement("button");
    i.classList.add(Kt("b"));
    i.appendChild(Ue(t, "p2dpad"));
    e.viewProps.bindDisabled(i);
    s.appendChild(i);
    this.buttonElement = i;
    const r = t.createElement("div");
    r.classList.add(Kt("t"));
    s.appendChild(r);
    this.textElement = r;
    if (e.pickerLayout === "inline") {
      const o = t.createElement("div");
      o.classList.add(Kt("p"));
      this.element.appendChild(o);
      this.pickerElement = o;
    } else {
      this.pickerElement = null;
    }
  }
}
const wt = E("p2dp");
class kl {
  constructor(t, e) {
    this.onFoldableChange_ = this.onFoldableChange_.bind(this);
    this.onPropsChange_ = this.onPropsChange_.bind(this);
    this.onValueChange_ = this.onValueChange_.bind(this);
    this.props_ = e.props;
    this.props_.emitter.on("change", this.onPropsChange_);
    this.element = t.createElement("div");
    this.element.classList.add(wt());
    if (e.layout === "popup") {
      this.element.classList.add(wt(undefined, "p"));
    }
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("div");
    s.classList.add(wt("p"));
    e.viewProps.bindTabIndex(s);
    this.element.appendChild(s);
    this.padElement = s;
    const i = t.createElementNS(rt, "svg");
    i.classList.add(wt("g"));
    this.padElement.appendChild(i);
    this.svgElem_ = i;
    const r = t.createElementNS(rt, "line");
    r.classList.add(wt("ax"));
    r.setAttributeNS(null, "x1", "0");
    r.setAttributeNS(null, "y1", "50%");
    r.setAttributeNS(null, "x2", "100%");
    r.setAttributeNS(null, "y2", "50%");
    this.svgElem_.appendChild(r);
    const o = t.createElementNS(rt, "line");
    o.classList.add(wt("ax"));
    o.setAttributeNS(null, "x1", "50%");
    o.setAttributeNS(null, "y1", "0");
    o.setAttributeNS(null, "x2", "50%");
    o.setAttributeNS(null, "y2", "100%");
    this.svgElem_.appendChild(o);
    const c = t.createElementNS(rt, "line");
    c.classList.add(wt("l"));
    c.setAttributeNS(null, "x1", "50%");
    c.setAttributeNS(null, "y1", "50%");
    this.svgElem_.appendChild(c);
    this.lineElem_ = c;
    const d = t.createElement("div");
    d.classList.add(wt("m"));
    this.padElement.appendChild(d);
    this.markerElem_ = d;
    e.value.emitter.on("change", this.onValueChange_);
    this.value = e.value;
    this.update_();
  }
  get allFocusableElements() {
    return [this.padElement];
  }
  update_() {
    const [t, e] = this.value.rawValue.getComponents();
    const s = this.props_.get("max");
    const i = M(t, -s, +s, 0, 100);
    const r = M(e, -s, +s, 0, 100);
    const o = this.props_.get("invertsY") ? 100 - r : r;
    this.lineElem_.setAttributeNS(null, "x2", `${i}%`);
    this.lineElem_.setAttributeNS(null, "y2", `${o}%`);
    this.markerElem_.style.left = `${i}%`;
    this.markerElem_.style.top = `${o}%`;
  }
  onValueChange_() {
    this.update_();
  }
  onPropsChange_() {
    this.update_();
  }
  onFoldableChange_() {
    this.update_();
  }
}
function Ls(n, t, e) {
  return [J(t[0], mt(n)), J(t[1], de(n)) * (e ? 1 : -1)];
}
class Pl {
  constructor(t, e) {
    this.onPadKeyDown_ = this.onPadKeyDown_.bind(this);
    this.onPadKeyUp_ = this.onPadKeyUp_.bind(this);
    this.onPointerDown_ = this.onPointerDown_.bind(this);
    this.onPointerMove_ = this.onPointerMove_.bind(this);
    this.onPointerUp_ = this.onPointerUp_.bind(this);
    this.props = e.props;
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.view = new kl(t, {
      layout: e.layout,
      props: this.props,
      value: this.value,
      viewProps: this.viewProps,
    });
    this.ptHandler_ = new Dt(this.view.padElement);
    this.ptHandler_.emitter.on("down", this.onPointerDown_);
    this.ptHandler_.emitter.on("move", this.onPointerMove_);
    this.ptHandler_.emitter.on("up", this.onPointerUp_);
    this.view.padElement.addEventListener("keydown", this.onPadKeyDown_);
    this.view.padElement.addEventListener("keyup", this.onPadKeyUp_);
  }
  handlePointerEvent_(t, e) {
    if (!t.point) {
      return;
    }
    const s = this.props.get("max");
    const i = M(t.point.x, 0, t.bounds.width, -s, +s);
    const r = M(
      this.props.get("invertsY") ? t.bounds.height - t.point.y : t.point.y,
      0,
      t.bounds.height,
      -s,
      +s,
    );
    this.value.setRawValue(new Ct(i, r), e);
  }
  onPointerDown_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: false,
      last: false,
    });
  }
  onPointerMove_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: false,
      last: false,
    });
  }
  onPointerUp_(t) {
    this.handlePointerEvent_(t.data, {
      forceEmit: true,
      last: true,
    });
  }
  onPadKeyDown_(t) {
    if (ci(t.key)) {
      t.preventDefault();
    }
    const [e, s] = Ls(
      t,
      [this.props.get("xKeyScale"), this.props.get("yKeyScale")],
      this.props.get("invertsY"),
    );
    if (e !== 0 || s !== 0) {
      this.value.setRawValue(
        new Ct(this.value.rawValue.x + e, this.value.rawValue.y + s),
        {
          forceEmit: false,
          last: false,
        },
      );
    }
  }
  onPadKeyUp_(t) {
    const [e, s] = Ls(
      t,
      [this.props.get("xKeyScale"), this.props.get("yKeyScale")],
      this.props.get("invertsY"),
    );
    if (e !== 0 || s !== 0) {
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true,
      });
    }
  }
}
class El {
  constructor(t, e) {
    var s;
    var i;
    this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this);
    this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this);
    this.onPadButtonBlur_ = this.onPadButtonBlur_.bind(this);
    this.onPadButtonClick_ = this.onPadButtonClick_.bind(this);
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.foldable_ = me.create(e.expanded);
    this.popC_ =
      e.pickerLayout === "popup"
        ? new oi(t, {
            viewProps: this.viewProps,
          })
        : null;
    const r = new Pl(t, {
      layout: e.pickerLayout,
      props: new y({
        invertsY: T(e.invertsY),
        max: T(e.max),
        xKeyScale: e.axes[0].textProps.value("keyScale"),
        yKeyScale: e.axes[1].textProps.value("keyScale"),
      }),
      value: this.value,
      viewProps: this.viewProps,
    });
    r.view.allFocusableElements.forEach((o) => {
      o.addEventListener("blur", this.onPopupChildBlur_);
      o.addEventListener("keydown", this.onPopupChildKeydown_);
    });
    this.pickerC_ = r;
    this.textC_ = new qn(t, {
      assembly: $i,
      axes: e.axes,
      parser: e.parser,
      value: this.value,
      viewProps: this.viewProps,
    });
    this.view = new Cl(t, {
      expanded: this.foldable_.value("expanded"),
      pickerLayout: e.pickerLayout,
      viewProps: this.viewProps,
    });
    this.view.textElement.appendChild(this.textC_.view.element);
    if ((s = this.view.buttonElement) !== null && s !== undefined) {
      s.addEventListener("blur", this.onPadButtonBlur_);
    }
    if ((i = this.view.buttonElement) !== null && i !== undefined) {
      i.addEventListener("click", this.onPadButtonClick_);
    }
    if (this.popC_) {
      this.view.element.appendChild(this.popC_.view.element);
      this.popC_.view.element.appendChild(this.pickerC_.view.element);
      Jt({
        primary: this.foldable_.value("expanded"),
        secondary: this.popC_.shows,
        forward: (o) => o,
        backward: (o, c) => c,
      });
    } else if (this.view.pickerElement) {
      this.view.pickerElement.appendChild(this.pickerC_.view.element);
      On(this.foldable_, this.view.pickerElement);
    }
  }
  get textController() {
    return this.textC_;
  }
  onPadButtonBlur_(t) {
    if (!this.popC_) {
      return;
    }
    const e = this.view.element;
    const s = t.relatedTarget;
    if (!s || !e.contains(s)) {
      this.popC_.shows.rawValue = false;
    }
  }
  onPadButtonClick_() {
    this.foldable_.set("expanded", !this.foldable_.get("expanded"));
    if (this.foldable_.get("expanded")) {
      this.pickerC_.view.allFocusableElements[0].focus();
    }
  }
  onPopupChildBlur_(t) {
    if (!this.popC_) {
      return;
    }
    const e = this.popC_.view.element;
    const s = Qs(t);
    if (
      (!s || !e.contains(s)) &&
      (!s || s !== this.view.buttonElement || !!En(e.ownerDocument))
    ) {
      this.popC_.shows.rawValue = false;
    }
  }
  onPopupChildKeydown_(t) {
    if (this.popC_) {
      if (t.key === "Escape") {
        this.popC_.shows.rawValue = false;
      }
    } else if (this.view.pickerElement && t.key === "Escape") {
      this.view.buttonElement.focus();
    }
  }
}
function Vl(n) {
  if (Ct.isObject(n)) {
    return new Ct(n.x, n.y);
  } else {
    return new Ct();
  }
}
function Sl(n, t) {
  n.writeProperty("x", t.x);
  n.writeProperty("y", t.y);
}
function Ll(n, t) {
  return new Kn({
    assembly: $i,
    components: [
      ht(Object.assign(Object.assign({}, n), n.x), t.x),
      ht(Object.assign(Object.assign({}, n), n.y), t.y),
    ],
  });
}
function Ms(n, t) {
  if (!A(n.min) || !A(n.max)) {
    return Math.max(Math.abs(n.min ?? 0), Math.abs(n.max ?? 0));
  }
  const i = Ks(n);
  return Math.max(Math.abs(i) * 10, Math.abs(t) * 10);
}
function Ml(n, t) {
  const i = Ms(Ot(n, n.x ?? {}), t.x);
  const r = Ms(Ot(n, n.y ?? {}), t.y);
  return Math.max(i, r);
}
function Al(n) {
  if (!("y" in n)) {
    return false;
  }
  const t = n.y;
  if (t && "inverted" in t) {
    return !!t.inverted;
  } else {
    return false;
  }
}
const Ol = W({
  id: "input-point2d",
  type: "input",
  accept: (n, t) => {
    if (!Ct.isObject(n)) {
      return null;
    }
    const e = $(t, (s) =>
      Object.assign(Object.assign({}, he(s)), {
        expanded: s.optional.boolean,
        picker: s.optional.custom(hi),
        readonly: s.optional.constant(false),
        x: s.optional.custom(xt),
        y: s.optional.object(
          Object.assign(Object.assign({}, he(s)), {
            inverted: s.optional.boolean,
          }),
        ),
      }),
    );
    if (e) {
      return {
        initialValue: n,
        params: e,
      };
    } else {
      return null;
    }
  },
  binding: {
    reader: () => Vl,
    constraint: (n) => Ll(n.params, n.initialValue),
    equals: Ct.equals,
    writer: () => Sl,
  },
  controller: (n) => {
    const s = n.document;
    const i = n.value;
    const r = n.constraint;
    const o = [n.params.x, n.params.y];
    return new El(s, {
      axes: i.rawValue.getComponents().map((c, d) => {
        return Pn({
          constraint: r.components[d],
          initialValue: c,
          params: Ot(n.params, o[d] ?? {}),
        });
      }),
      expanded: n.params.expanded ?? false,
      invertsY: Al(n.params),
      max: Ml(n.params, i.rawValue),
      parser: vt,
      pickerLayout: n.params.picker ?? "popup",
      value: i,
      viewProps: n.viewProps,
    });
  },
});
class qt {
  constructor(t = 0, e = 0, s = 0) {
    this.x = t;
    this.y = e;
    this.z = s;
  }
  getComponents() {
    return [this.x, this.y, this.z];
  }
  static isObject(t) {
    if (A(t)) {
      return false;
    }
    const e = t.x;
    const s = t.y;
    const i = t.z;
    return typeof e == "number" && typeof s == "number" && typeof i == "number";
  }
  static equals(t, e) {
    return t.x === e.x && t.y === e.y && t.z === e.z;
  }
  toObject() {
    return {
      x: this.x,
      y: this.y,
      z: this.z,
    };
  }
}
const Bi = {
  toComponents: (n) => n.getComponents(),
  fromComponents: (n) => new qt(...n),
};
function Tl(n) {
  if (qt.isObject(n)) {
    return new qt(n.x, n.y, n.z);
  } else {
    return new qt();
  }
}
function $l(n, t) {
  n.writeProperty("x", t.x);
  n.writeProperty("y", t.y);
  n.writeProperty("z", t.z);
}
function Bl(n, t) {
  return new Kn({
    assembly: Bi,
    components: [
      ht(Object.assign(Object.assign({}, n), n.x), t.x),
      ht(Object.assign(Object.assign({}, n), n.y), t.y),
      ht(Object.assign(Object.assign({}, n), n.z), t.z),
    ],
  });
}
const Dl = W({
  id: "input-point3d",
  type: "input",
  accept: (n, t) => {
    if (!qt.isObject(n)) {
      return null;
    }
    const e = $(t, (s) =>
      Object.assign(Object.assign({}, he(s)), {
        readonly: s.optional.constant(false),
        x: s.optional.custom(xt),
        y: s.optional.custom(xt),
        z: s.optional.custom(xt),
      }),
    );
    if (e) {
      return {
        initialValue: n,
        params: e,
      };
    } else {
      return null;
    }
  },
  binding: {
    reader: (n) => Tl,
    constraint: (n) => Bl(n.params, n.initialValue),
    equals: qt.equals,
    writer: (n) => $l,
  },
  controller: (n) => {
    const t = n.value;
    const e = n.constraint;
    const s = [n.params.x, n.params.y, n.params.z];
    return new qn(n.document, {
      assembly: Bi,
      axes: t.rawValue.getComponents().map((i, r) => {
        return Pn({
          constraint: e.components[r],
          initialValue: i,
          params: Ot(n.params, s[r] ?? {}),
        });
      }),
      parser: vt,
      value: t,
      viewProps: n.viewProps,
    });
  },
});
class Ut {
  constructor(t = 0, e = 0, s = 0, i = 0) {
    this.x = t;
    this.y = e;
    this.z = s;
    this.w = i;
  }
  getComponents() {
    return [this.x, this.y, this.z, this.w];
  }
  static isObject(t) {
    if (A(t)) {
      return false;
    }
    const e = t.x;
    const s = t.y;
    const i = t.z;
    const r = t.w;
    return (
      typeof e == "number" &&
      typeof s == "number" &&
      typeof i == "number" &&
      typeof r == "number"
    );
  }
  static equals(t, e) {
    return t.x === e.x && t.y === e.y && t.z === e.z && t.w === e.w;
  }
  toObject() {
    return {
      x: this.x,
      y: this.y,
      z: this.z,
      w: this.w,
    };
  }
}
const Di = {
  toComponents: (n) => n.getComponents(),
  fromComponents: (n) => new Ut(...n),
};
function Rl(n) {
  if (Ut.isObject(n)) {
    return new Ut(n.x, n.y, n.z, n.w);
  } else {
    return new Ut();
  }
}
function Nl(n, t) {
  n.writeProperty("x", t.x);
  n.writeProperty("y", t.y);
  n.writeProperty("z", t.z);
  n.writeProperty("w", t.w);
}
function jl(n, t) {
  return new Kn({
    assembly: Di,
    components: [
      ht(Object.assign(Object.assign({}, n), n.x), t.x),
      ht(Object.assign(Object.assign({}, n), n.y), t.y),
      ht(Object.assign(Object.assign({}, n), n.z), t.z),
      ht(Object.assign(Object.assign({}, n), n.w), t.w),
    ],
  });
}
const Il = W({
  id: "input-point4d",
  type: "input",
  accept: (n, t) => {
    if (!Ut.isObject(n)) {
      return null;
    }
    const e = $(t, (s) =>
      Object.assign(Object.assign({}, he(s)), {
        readonly: s.optional.constant(false),
        w: s.optional.custom(xt),
        x: s.optional.custom(xt),
        y: s.optional.custom(xt),
        z: s.optional.custom(xt),
      }),
    );
    if (e) {
      return {
        initialValue: n,
        params: e,
      };
    } else {
      return null;
    }
  },
  binding: {
    reader: (n) => Rl,
    constraint: (n) => jl(n.params, n.initialValue),
    equals: Ut.equals,
    writer: (n) => Nl,
  },
  controller: (n) => {
    const t = n.value;
    const e = n.constraint;
    const s = [n.params.x, n.params.y, n.params.z, n.params.w];
    return new qn(n.document, {
      assembly: Di,
      axes: t.rawValue.getComponents().map((i, r) => {
        return Pn({
          constraint: e.components[r],
          initialValue: i,
          params: Ot(n.params, s[r] ?? {}),
        });
      }),
      parser: vt,
      value: t,
      viewProps: n.viewProps,
    });
  },
});
function Fl(n) {
  const t = [];
  const e = Bn(n.options);
  if (e) {
    t.push(e);
  }
  return new be(t);
}
const zl = W({
  id: "input-string",
  type: "input",
  accept: (n, t) => {
    if (typeof n != "string") {
      return null;
    }
    const e = $(t, (s) => ({
      readonly: s.optional.constant(false),
      options: s.optional.custom(ge),
    }));
    if (e) {
      return {
        initialValue: n,
        params: e,
      };
    } else {
      return null;
    }
  },
  binding: {
    reader: (n) => li,
    constraint: (n) => Fl(n.params),
    writer: (n) => we,
  },
  controller: (n) => {
    const t = n.document;
    const e = n.value;
    const s = n.constraint;
    const i = s && Ie(s, fe);
    if (i) {
      return new kt(t, {
        props: new y({
          options: i.values.value("options"),
        }),
        value: e,
        viewProps: n.viewProps,
      });
    } else {
      return new pe(t, {
        parser: (r) => r,
        props: y.fromObject({
          formatter: gn,
        }),
        value: e,
        viewProps: n.viewProps,
      });
    }
  },
  api(n) {
    if (typeof n.controller.value.rawValue != "string") {
      return null;
    } else if (n.controller.valueController instanceof kt) {
      return new Tn(n.controller);
    } else {
      return null;
    }
  },
});
const xe = {
  monitor: {
    defaultInterval: 200,
    defaultRows: 3,
  },
};
const As = E("mll");
class Kl {
  constructor(t, e) {
    this.onValueUpdate_ = this.onValueUpdate_.bind(this);
    this.formatter_ = e.formatter;
    this.element = t.createElement("div");
    this.element.classList.add(As());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("textarea");
    s.classList.add(As("i"));
    s.style.height = `calc(var(${di("containerUnitSize")}) * ${e.rows})`;
    s.readOnly = true;
    e.viewProps.bindDisabled(s);
    this.element.appendChild(s);
    this.textareaElem_ = s;
    e.value.emitter.on("change", this.onValueUpdate_);
    this.value = e.value;
    this.update_();
  }
  update_() {
    const t = this.textareaElem_;
    const e = t.scrollTop === t.scrollHeight - t.clientHeight;
    const s = [];
    this.value.rawValue.forEach((i) => {
      if (i !== undefined) {
        s.push(this.formatter_(i));
      }
    });
    t.textContent = s.join(`
`);
    if (e) {
      t.scrollTop = t.scrollHeight;
    }
  }
  onValueUpdate_() {
    this.update_();
  }
}
class Un {
  constructor(t, e) {
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.view = new Kl(t, {
      formatter: e.formatter,
      rows: e.rows,
      value: this.value,
      viewProps: this.viewProps,
    });
  }
}
const Os = E("sgl");
class ql {
  constructor(t, e) {
    this.onValueUpdate_ = this.onValueUpdate_.bind(this);
    this.formatter_ = e.formatter;
    this.element = t.createElement("div");
    this.element.classList.add(Os());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("input");
    s.classList.add(Os("i"));
    s.readOnly = true;
    s.type = "text";
    e.viewProps.bindDisabled(s);
    this.element.appendChild(s);
    this.inputElement = s;
    e.value.emitter.on("change", this.onValueUpdate_);
    this.value = e.value;
    this.update_();
  }
  update_() {
    const t = this.value.rawValue;
    const e = t[t.length - 1];
    this.inputElement.value = e !== undefined ? this.formatter_(e) : "";
  }
  onValueUpdate_() {
    this.update_();
  }
}
class Hn {
  constructor(t, e) {
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.view = new ql(t, {
      formatter: e.formatter,
      value: this.value,
      viewProps: this.viewProps,
    });
  }
}
const Ul = W({
  id: "monitor-bool",
  type: "monitor",
  accept: (n, t) => {
    if (typeof n != "boolean") {
      return null;
    }
    const e = $(t, (s) => ({
      readonly: s.required.constant(true),
      rows: s.optional.number,
    }));
    if (e) {
      return {
        initialValue: n,
        params: e,
      };
    } else {
      return null;
    }
  },
  binding: {
    reader: (n) => ai,
  },
  controller: (n) => {
    if (n.value.rawValue.length === 1) {
      return new Hn(n.document, {
        formatter: ks,
        value: n.value,
        viewProps: n.viewProps,
      });
    } else {
      return new Un(n.document, {
        formatter: ks,
        rows: n.params.rows ?? xe.monitor.defaultRows,
        value: n.value,
        viewProps: n.viewProps,
      });
    }
  },
});
class Hl extends ce {
  get max() {
    return this.controller.valueController.props.get("max");
  }
  set max(t) {
    this.controller.valueController.props.set("max", t);
  }
  get min() {
    return this.controller.valueController.props.get("min");
  }
  set min(t) {
    this.controller.valueController.props.set("min", t);
  }
}
const yt = E("grl");
class Gl {
  constructor(t, e) {
    this.onCursorChange_ = this.onCursorChange_.bind(this);
    this.onValueUpdate_ = this.onValueUpdate_.bind(this);
    this.element = t.createElement("div");
    this.element.classList.add(yt());
    e.viewProps.bindClassModifiers(this.element);
    this.formatter_ = e.formatter;
    this.props_ = e.props;
    this.cursor_ = e.cursor;
    this.cursor_.emitter.on("change", this.onCursorChange_);
    const s = t.createElementNS(rt, "svg");
    s.classList.add(yt("g"));
    s.style.height = `calc(var(${di("containerUnitSize")}) * ${e.rows})`;
    this.element.appendChild(s);
    this.svgElem_ = s;
    const i = t.createElementNS(rt, "polyline");
    this.svgElem_.appendChild(i);
    this.lineElem_ = i;
    const r = t.createElement("div");
    r.classList.add(yt("t"), E("tt")());
    this.element.appendChild(r);
    this.tooltipElem_ = r;
    e.value.emitter.on("change", this.onValueUpdate_);
    this.value = e.value;
    this.update_();
  }
  get graphElement() {
    return this.svgElem_;
  }
  update_() {
    const { clientWidth: t, clientHeight: e } = this.element;
    const s = this.value.rawValue.length - 1;
    const i = this.props_.get("min");
    const r = this.props_.get("max");
    const o = [];
    this.value.rawValue.forEach((m, x) => {
      if (m === undefined) {
        return;
      }
      const D = M(x, 0, s, 0, t);
      const O = M(m, i, r, e, 0);
      o.push([D, O].join(","));
    });
    this.lineElem_.setAttributeNS(null, "points", o.join(" "));
    const c = this.tooltipElem_;
    const d = this.value.rawValue[this.cursor_.rawValue];
    if (d === undefined) {
      c.classList.remove(yt("t", "a"));
      return;
    }
    const p = M(this.cursor_.rawValue, 0, s, 0, t);
    const u = M(d, i, r, e, 0);
    c.style.left = `${p}px`;
    c.style.top = `${u}px`;
    c.textContent = `${this.formatter_(d)}`;
    if (!c.classList.contains(yt("t", "a"))) {
      c.classList.add(yt("t", "a"), yt("t", "in"));
      je(c);
      c.classList.remove(yt("t", "in"));
    }
  }
  onValueUpdate_() {
    this.update_();
  }
  onCursorChange_() {
    this.update_();
  }
}
class Ri {
  constructor(t, e) {
    this.onGraphMouseMove_ = this.onGraphMouseMove_.bind(this);
    this.onGraphMouseLeave_ = this.onGraphMouseLeave_.bind(this);
    this.onGraphPointerDown_ = this.onGraphPointerDown_.bind(this);
    this.onGraphPointerMove_ = this.onGraphPointerMove_.bind(this);
    this.onGraphPointerUp_ = this.onGraphPointerUp_.bind(this);
    this.props = e.props;
    this.value = e.value;
    this.viewProps = e.viewProps;
    this.cursor_ = T(-1);
    this.view = new Gl(t, {
      cursor: this.cursor_,
      formatter: e.formatter,
      rows: e.rows,
      props: this.props,
      value: this.value,
      viewProps: this.viewProps,
    });
    if (!En(t)) {
      this.view.element.addEventListener("mousemove", this.onGraphMouseMove_);
      this.view.element.addEventListener("mouseleave", this.onGraphMouseLeave_);
    } else {
      const s = new Dt(this.view.element);
      s.emitter.on("down", this.onGraphPointerDown_);
      s.emitter.on("move", this.onGraphPointerMove_);
      s.emitter.on("up", this.onGraphPointerUp_);
    }
  }
  importProps(t) {
    return Q(
      t,
      null,
      (e) => ({
        max: e.required.number,
        min: e.required.number,
      }),
      (e) => {
        this.props.set("max", e.max);
        this.props.set("min", e.min);
        return true;
      },
    );
  }
  exportProps() {
    return Z(null, {
      max: this.props.get("max"),
      min: this.props.get("min"),
    });
  }
  onGraphMouseLeave_() {
    this.cursor_.rawValue = -1;
  }
  onGraphMouseMove_(t) {
    const { clientWidth: e } = this.view.element;
    this.cursor_.rawValue = Math.floor(
      M(t.offsetX, 0, e, 0, this.value.rawValue.length),
    );
  }
  onGraphPointerDown_(t) {
    this.onGraphPointerMove_(t);
  }
  onGraphPointerMove_(t) {
    if (!t.data.point) {
      this.cursor_.rawValue = -1;
      return;
    }
    this.cursor_.rawValue = Math.floor(
      M(t.data.point.x, 0, t.data.bounds.width, 0, this.value.rawValue.length),
    );
  }
  onGraphPointerUp_() {
    this.cursor_.rawValue = -1;
  }
}
function _n(n) {
  if (A(n.format)) {
    return X(2);
  } else {
    return n.format;
  }
}
function Wl(n) {
  if (n.value.rawValue.length === 1) {
    return new Hn(n.document, {
      formatter: _n(n.params),
      value: n.value,
      viewProps: n.viewProps,
    });
  } else {
    return new Un(n.document, {
      formatter: _n(n.params),
      rows: n.params.rows ?? xe.monitor.defaultRows,
      value: n.value,
      viewProps: n.viewProps,
    });
  }
}
function Yl(n) {
  return new Ri(n.document, {
    formatter: _n(n.params),
    rows: n.params.rows ?? xe.monitor.defaultRows,
    props: y.fromObject({
      max: n.params.max ?? 100,
      min: n.params.min ?? 0,
    }),
    value: n.value,
    viewProps: n.viewProps,
  });
}
function Ts(n) {
  return n.view === "graph";
}
const Jl = W({
  id: "monitor-number",
  type: "monitor",
  accept: (n, t) => {
    if (typeof n != "number") {
      return null;
    }
    const e = $(t, (s) => ({
      format: s.optional.function,
      max: s.optional.number,
      min: s.optional.number,
      readonly: s.required.constant(true),
      rows: s.optional.number,
      view: s.optional.string,
    }));
    if (e) {
      return {
        initialValue: n,
        params: e,
      };
    } else {
      return null;
    }
  },
  binding: {
    defaultBufferSize: (n) => (Ts(n) ? 64 : 1),
    reader: (n) => Fs,
  },
  controller: (n) => (Ts(n.params) ? Yl(n) : Wl(n)),
  api: (n) =>
    n.controller.valueController instanceof Ri ? new Hl(n.controller) : null,
});
const Xl = W({
  id: "monitor-string",
  type: "monitor",
  accept: (n, t) => {
    if (typeof n != "string") {
      return null;
    }
    const e = $(t, (s) => ({
      multiline: s.optional.boolean,
      readonly: s.required.constant(true),
      rows: s.optional.number,
    }));
    if (e) {
      return {
        initialValue: n,
        params: e,
      };
    } else {
      return null;
    }
  },
  binding: {
    reader: (n) => li,
  },
  controller: (n) => {
    const e = n.value;
    if (e.rawValue.length > 1 || n.params.multiline) {
      return new Un(n.document, {
        formatter: gn,
        rows: n.params.rows ?? xe.monitor.defaultRows,
        value: e,
        viewProps: n.viewProps,
      });
    } else {
      return new Hn(n.document, {
        formatter: gn,
        value: e,
        viewProps: n.viewProps,
      });
    }
  },
});
class Ql {
  constructor() {
    this.map_ = new Map();
  }
  get(t) {
    return this.map_.get(t) ?? null;
  }
  has(t) {
    return this.map_.has(t);
  }
  add(t, e) {
    this.map_.set(t, e);
    t.viewProps.handleDispose(() => {
      this.map_.delete(t);
    });
    return e;
  }
}
class Zl {
  constructor(t) {
    this.target = t.target;
    this.reader_ = t.reader;
    this.writer_ = t.writer;
  }
  read() {
    return this.reader_(this.target.read());
  }
  write(t) {
    this.writer_(this.target, t);
  }
  inject(t) {
    this.write(this.reader_(t));
  }
}
function tc(n, t) {
  const s = n.accept(t.target.read(), t.params);
  if (A(s)) {
    return null;
  }
  const i = {
    target: t.target,
    initialValue: s.initialValue,
    params: s.params,
  };
  const r = $(t.params, (m) => ({
    disabled: m.optional.boolean,
    hidden: m.optional.boolean,
    label: m.optional.string,
    tag: m.optional.string,
  }));
  const o = n.binding.reader(i);
  const c = n.binding.constraint ? n.binding.constraint(i) : undefined;
  const d = new Zl({
    reader: o,
    target: t.target,
    writer: n.binding.writer(i),
  });
  const p = new Dr(
    T(o(s.initialValue), {
      constraint: c,
      equals: n.binding.equals,
    }),
    d,
  );
  const u = n.controller({
    constraint: c,
    document: t.document,
    initialValue: s.initialValue,
    params: s.params,
    value: p,
    viewProps: bt.create({
      disabled: r == null ? undefined : r.disabled,
      hidden: r == null ? undefined : r.hidden,
    }),
  });
  return new Xr(t.document, {
    blade: Yt(),
    props: y.fromObject({
      label:
        "label" in t.params
          ? ((r == null ? undefined : r.label) ?? null)
          : t.target.key,
    }),
    tag: r == null ? undefined : r.tag,
    value: p,
    valueController: u,
  });
}
class ec {
  constructor(t) {
    this.target = t.target;
    this.reader_ = t.reader;
  }
  read() {
    return this.reader_(this.target.read());
  }
}
function nc(n, t) {
  if (t === 0) {
    return new $o();
  } else {
    return new Bo(n, t ?? xe.monitor.defaultInterval);
  }
}
function sc(n, t) {
  const r = n.accept(t.target.read(), t.params);
  if (A(r)) {
    return null;
  }
  const o = {
    target: t.target,
    initialValue: r.initialValue,
    params: r.params,
  };
  const c = $(t.params, (x) => ({
    bufferSize: x.optional.number,
    disabled: x.optional.boolean,
    hidden: x.optional.boolean,
    interval: x.optional.number,
    label: x.optional.string,
  }));
  const d = n.binding.reader(o);
  const p =
    (c == null ? undefined : c.bufferSize) ??
    (n.binding.defaultBufferSize && n.binding.defaultBufferSize(r.params)) ??
    1;
  const u = new no({
    binding: new ec({
      reader: d,
      target: t.target,
    }),
    bufferSize: p,
    ticker: nc(t.document, c == null ? undefined : c.interval),
  });
  const m = n.controller({
    document: t.document,
    params: r.params,
    value: u,
    viewProps: bt.create({
      disabled: c == null ? undefined : c.disabled,
      hidden: c == null ? undefined : c.hidden,
    }),
  });
  m.viewProps.bindDisabled(u.ticker);
  m.viewProps.handleDispose(() => {
    u.ticker.dispose();
  });
  return new io(t.document, {
    blade: Yt(),
    props: y.fromObject({
      label:
        "label" in t.params
          ? ((c == null ? undefined : c.label) ?? null)
          : t.target.key,
    }),
    value: u,
    valueController: m,
  });
}
class ic {
  constructor(t) {
    this.pluginsMap_ = {
      blades: [],
      inputs: [],
      monitors: [],
    };
    this.apiCache_ = t;
  }
  getAll() {
    return [
      ...this.pluginsMap_.blades,
      ...this.pluginsMap_.inputs,
      ...this.pluginsMap_.monitors,
    ];
  }
  register(t, e) {
    if (!Wo(e.core)) {
      throw B.notCompatible(t, e.id);
    }
    if (e.type === "blade") {
      this.pluginsMap_.blades.unshift(e);
    } else if (e.type === "input") {
      this.pluginsMap_.inputs.unshift(e);
    } else if (e.type === "monitor") {
      this.pluginsMap_.monitors.unshift(e);
    }
  }
  createInput_(t, e, s) {
    return this.pluginsMap_.inputs.reduce(
      (i, r) =>
        i ??
        tc(r, {
          document: t,
          target: e,
          params: s,
        }),
      null,
    );
  }
  createMonitor_(t, e, s) {
    return this.pluginsMap_.monitors.reduce(
      (i, r) =>
        i ??
        sc(r, {
          document: t,
          params: s,
          target: e,
        }),
      null,
    );
  }
  createBinding(t, e, s) {
    const i = e.read();
    if (A(i)) {
      throw new B({
        context: {
          key: e.key,
        },
        type: "nomatchingcontroller",
      });
    }
    const r = this.createInput_(t, e, s);
    if (r) {
      return r;
    }
    const o = this.createMonitor_(t, e, s);
    if (o) {
      return o;
    }
    throw new B({
      context: {
        key: e.key,
      },
      type: "nomatchingcontroller",
    });
  }
  createBlade(t, e) {
    const s = this.pluginsMap_.blades.reduce(
      (i, r) =>
        i ??
        To(r, {
          document: t,
          params: e,
        }),
      null,
    );
    if (!s) {
      throw new B({
        type: "nomatchingview",
        context: {
          params: e,
        },
      });
    }
    return s;
  }
  createInputBindingApi_(t) {
    const e = this.pluginsMap_.inputs.reduce((s, i) => {
      var r;
      return (
        s ||
        (((r = i.api) === null || r === undefined
          ? undefined
          : r.call(i, {
              controller: t,
            })) ??
          null)
      );
    }, null);
    return this.apiCache_.add(t, e ?? new ce(t));
  }
  createMonitorBindingApi_(t) {
    const e = this.pluginsMap_.monitors.reduce((s, i) => {
      var r;
      return (
        s ||
        (((r = i.api) === null || r === undefined
          ? undefined
          : r.call(i, {
              controller: t,
            })) ??
          null)
      );
    }, null);
    return this.apiCache_.add(t, e ?? new ce(t));
  }
  createBindingApi(t) {
    if (this.apiCache_.has(t)) {
      return this.apiCache_.get(t);
    }
    if (Qr(t)) {
      return this.createInputBindingApi_(t);
    }
    if (ro(t)) {
      return this.createMonitorBindingApi_(t);
    }
    throw B.shouldNeverHappen();
  }
  createApi(t) {
    if (this.apiCache_.has(t)) {
      return this.apiCache_.get(t);
    }
    if (Jr(t)) {
      return this.createBindingApi(t);
    }
    const e = this.pluginsMap_.blades.reduce(
      (s, i) =>
        s ??
        i.api({
          controller: t,
          pool: this,
        }),
      null,
    );
    if (!e) {
      throw B.shouldNeverHappen();
    }
    return this.apiCache_.add(t, e);
  }
}
const rc = new Ql();
function oc() {
  const n = new ic(rc);
  [Ol, Dl, Il, zl, xl, fl, bl, dl, Qo, Ul, Xl, Jl, po, ko, ri].forEach((t) => {
    n.register("core", t);
  });
  return n;
}
class ac extends Bt {
  constructor(t) {
    super(t);
    this.emitter_ = new j();
    this.controller.value.emitter.on("change", (e) => {
      this.emitter_.emit("change", new ve(this, e.rawValue));
    });
  }
  get label() {
    return this.controller.labelController.props.get("label");
  }
  set label(t) {
    this.controller.labelController.props.set("label", t);
  }
  get options() {
    return this.controller.valueController.props.get("options");
  }
  set options(t) {
    this.controller.valueController.props.set("options", t);
  }
  get value() {
    return this.controller.value.rawValue;
  }
  set value(t) {
    this.controller.value.rawValue = t;
  }
  on(t, e) {
    const s = e.bind(this);
    this.emitter_.on(
      t,
      (i) => {
        s(i);
      },
      {
        key: e,
      },
    );
    return this;
  }
  off(t, e) {
    this.emitter_.off(t, e);
    return this;
  }
}
class lc extends Bt {}
class cc extends Bt {
  constructor(t) {
    super(t);
    this.emitter_ = new j();
    this.controller.value.emitter.on("change", (e) => {
      this.emitter_.emit("change", new ve(this, e.rawValue));
    });
  }
  get label() {
    return this.controller.labelController.props.get("label");
  }
  set label(t) {
    this.controller.labelController.props.set("label", t);
  }
  get max() {
    return this.controller.valueController.sliderController.props.get("max");
  }
  set max(t) {
    this.controller.valueController.sliderController.props.set("max", t);
  }
  get min() {
    return this.controller.valueController.sliderController.props.get("min");
  }
  set min(t) {
    this.controller.valueController.sliderController.props.set("min", t);
  }
  get value() {
    return this.controller.value.rawValue;
  }
  set value(t) {
    this.controller.value.rawValue = t;
  }
  on(t, e) {
    const s = e.bind(this);
    this.emitter_.on(
      t,
      (i) => {
        s(i);
      },
      {
        key: e,
      },
    );
    return this;
  }
  off(t, e) {
    this.emitter_.off(t, e);
    return this;
  }
}
class pc extends Bt {
  constructor(t) {
    super(t);
    this.emitter_ = new j();
    this.controller.value.emitter.on("change", (e) => {
      this.emitter_.emit("change", new ve(this, e.rawValue));
    });
  }
  get label() {
    return this.controller.labelController.props.get("label");
  }
  set label(t) {
    this.controller.labelController.props.set("label", t);
  }
  get formatter() {
    return this.controller.valueController.props.get("formatter");
  }
  set formatter(t) {
    this.controller.valueController.props.set("formatter", t);
  }
  get value() {
    return this.controller.value.rawValue;
  }
  set value(t) {
    this.controller.value.rawValue = t;
  }
  on(t, e) {
    const s = e.bind(this);
    this.emitter_.on(
      t,
      (i) => {
        s(i);
      },
      {
        key: e,
      },
    );
    return this;
  }
  off(t, e) {
    this.emitter_.off(t, e);
    return this;
  }
}
const dc = (function () {
  return {
    id: "list",
    type: "blade",
    core: Wt,
    accept(n) {
      const t = $(n, (e) => ({
        options: e.required.custom(ge),
        value: e.required.raw,
        view: e.required.constant("list"),
        label: e.optional.string,
      }));
      if (t) {
        return {
          params: t,
        };
      } else {
        return null;
      }
    },
    controller(n) {
      const t = new fe($n(n.params.options));
      const e = T(n.params.value, {
        constraint: t,
      });
      const s = new kt(n.document, {
        props: new y({
          options: t.values.value("options"),
        }),
        value: e,
        viewProps: n.viewProps,
      });
      return new Tt(n.document, {
        blade: n.blade,
        props: y.fromObject({
          label: n.params.label,
        }),
        value: e,
        valueController: s,
      });
    },
    api(n) {
      if (
        !(n.controller instanceof Tt) ||
        !(n.controller.valueController instanceof kt)
      ) {
        return null;
      } else {
        return new ac(n.controller);
      }
    },
  };
})();
class hc extends Ge {
  constructor(t, e) {
    super(t, e);
  }
  get element() {
    return this.controller.view.element;
  }
}
class uc extends bn {
  constructor(t, e) {
    super(t, {
      expanded: e.expanded,
      blade: e.blade,
      props: e.props,
      root: true,
      viewProps: e.viewProps,
    });
  }
}
const $s = E("spr");
class vc {
  constructor(t, e) {
    this.element = t.createElement("div");
    this.element.classList.add($s());
    e.viewProps.bindClassModifiers(this.element);
    const s = t.createElement("hr");
    s.classList.add($s("r"));
    this.element.appendChild(s);
  }
}
class Bs extends He {
  constructor(t, e) {
    super(
      Object.assign(Object.assign({}, e), {
        view: new vc(t, {
          viewProps: e.viewProps,
        }),
      }),
    );
  }
}
const mc = {
  id: "separator",
  type: "blade",
  core: Wt,
  accept(n) {
    const t = $(n, (e) => ({
      view: e.required.constant("separator"),
    }));
    if (t) {
      return {
        params: t,
      };
    } else {
      return null;
    }
  },
  controller(n) {
    return new Bs(n.document, {
      blade: n.blade,
      viewProps: n.viewProps,
    });
  },
  api(n) {
    if (n.controller instanceof Bs) {
      return new lc(n.controller);
    } else {
      return null;
    }
  },
};
const bc = {
  id: "slider",
  type: "blade",
  core: Wt,
  accept(n) {
    const t = $(n, (e) => ({
      max: e.required.number,
      min: e.required.number,
      view: e.required.constant("slider"),
      format: e.optional.function,
      label: e.optional.string,
      value: e.optional.number,
    }));
    if (t) {
      return {
        params: t,
      };
    } else {
      return null;
    }
  },
  controller(n) {
    const s = n.params.value ?? 0;
    const i = new ue({
      max: n.params.max,
      min: n.params.min,
    });
    const r = T(s, {
      constraint: i,
    });
    const o = new ze(
      n.document,
      Object.assign(
        Object.assign(
          {},
          pi({
            formatter: n.params.format ?? Ar,
            keyScale: T(1),
            max: i.values.value("max"),
            min: i.values.value("min"),
            pointerScale: qs(n.params, s),
          }),
        ),
        {
          parser: vt,
          value: r,
          viewProps: n.viewProps,
        },
      ),
    );
    return new Tt(n.document, {
      blade: n.blade,
      props: y.fromObject({
        label: n.params.label,
      }),
      value: r,
      valueController: o,
    });
  },
  api(n) {
    if (
      !(n.controller instanceof Tt) ||
      !(n.controller.valueController instanceof ze)
    ) {
      return null;
    } else {
      return new cc(n.controller);
    }
  },
};
const fc = (function () {
  return {
    id: "text",
    type: "blade",
    core: Wt,
    accept(n) {
      const t = $(n, (e) => ({
        parse: e.required.function,
        value: e.required.raw,
        view: e.required.constant("text"),
        format: e.optional.function,
        label: e.optional.string,
      }));
      if (t) {
        return {
          params: t,
        };
      } else {
        return null;
      }
    },
    controller(n) {
      const e = T(n.params.value);
      const s = new pe(n.document, {
        parser: n.params.parse,
        props: y.fromObject({
          formatter: n.params.format ?? ((i) => String(i)),
        }),
        value: e,
        viewProps: n.viewProps,
      });
      return new Tt(n.document, {
        blade: n.blade,
        props: y.fromObject({
          label: n.params.label,
        }),
        value: e,
        valueController: s,
      });
    },
    api(n) {
      if (
        !(n.controller instanceof Tt) ||
        !(n.controller.valueController instanceof pe)
      ) {
        return null;
      } else {
        return new pc(n.controller);
      }
    },
  };
})();
function gc(n) {
  const t = n.createElement("div");
  t.classList.add(E("dfw")());
  if (n.body) {
    n.body.appendChild(t);
  }
  return t;
}
function _c(n, t, e) {
  if (n.querySelector(`style[data-tp-style=${t}]`)) {
    return;
  }
  const s = n.createElement("style");
  s.dataset.tpStyle = t;
  s.textContent = e;
  n.head.appendChild(s);
}
class wc extends hc {
  constructor(t) {
    const i = t ?? {};
    const r = i.document ?? Kr();
    const o = oc();
    const c = new uc(r, {
      expanded: i.expanded,
      blade: Yt(),
      props: y.fromObject({
        title: i.title,
      }),
      viewProps: bt.create(),
    });
    super(c, o);
    this.pool_ = o;
    this.containerElem_ = i.container ?? gc(r);
    this.containerElem_.appendChild(this.element);
    this.doc_ = r;
    this.usesDefaultWrapper_ = !i.container;
    this.setUpDefaultPlugins_();
  }
  get document() {
    if (!this.doc_) {
      throw B.alreadyDisposed();
    }
    return this.doc_;
  }
  dispose() {
    const t = this.containerElem_;
    if (!t) {
      throw B.alreadyDisposed();
    }
    if (this.usesDefaultWrapper_) {
      const e = t.parentElement;
      if (e) {
        e.removeChild(t);
      }
    }
    this.containerElem_ = null;
    this.doc_ = null;
    super.dispose();
  }
  registerPlugin(t) {
    if (t.css) {
      _c(this.document, `plugin-${t.id}`, t.css);
    }
    ("plugin" in t ? [t.plugin] : "plugins" in t ? t.plugins : []).forEach(
      (s) => {
        this.pool_.register(t.id, s);
      },
    );
  }
  setUpDefaultPlugins_() {
    this.registerPlugin({
      id: "default",
      css: '.tp-tbiv_b,.tp-coltxtv_ms,.tp-colswv_b,.tp-ckbv_i,.tp-sglv_i,.tp-mllv_i,.tp-grlv_g,.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw,.tp-rotv_b,.tp-fldv_b,.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{background-color:var(--btn-bg);border-radius:var(--bld-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--cnt-usz);line-height:var(--cnt-usz);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-p2dv_b:hover,.tp-btnv_b:hover,.tp-lstv_s:hover{background-color:var(--btn-bg-h)}.tp-p2dv_b:focus,.tp-btnv_b:focus,.tp-lstv_s:focus{background-color:var(--btn-bg-f)}.tp-p2dv_b:active,.tp-btnv_b:active,.tp-lstv_s:active{background-color:var(--btn-bg-a)}.tp-p2dv_b:disabled,.tp-btnv_b:disabled,.tp-lstv_s:disabled{opacity:.5}.tp-rotv_c>.tp-cntv.tp-v-lst,.tp-tbpv_c>.tp-cntv.tp-v-lst,.tp-fldv_c>.tp-cntv.tp-v-lst{margin-bottom:calc(-1*var(--cnt-vp))}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-tbpv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_c{border-bottom-left-radius:0}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-tbpv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_b{border-bottom-left-radius:0}.tp-rotv_c>*:not(.tp-v-fst),.tp-tbpv_c>*:not(.tp-v-fst),.tp-fldv_c>*:not(.tp-v-fst){margin-top:var(--cnt-usp)}.tp-rotv_c>.tp-sprv:not(.tp-v-fst),.tp-tbpv_c>.tp-sprv:not(.tp-v-fst),.tp-fldv_c>.tp-sprv:not(.tp-v-fst),.tp-rotv_c>.tp-cntv:not(.tp-v-fst),.tp-tbpv_c>.tp-cntv:not(.tp-v-fst),.tp-fldv_c>.tp-cntv:not(.tp-v-fst){margin-top:var(--cnt-vp)}.tp-rotv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-tbpv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-rotv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-tbpv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-cntv+*:not(.tp-v-hidden){margin-top:var(--cnt-vp)}.tp-rotv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-tbpv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-fldv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-rotv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-tbpv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-fldv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv{margin-top:0}.tp-tbpv_c>.tp-cntv,.tp-fldv_c>.tp-cntv{margin-left:4px}.tp-tbpv_c>.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-fldv>.tp-fldv_b{border-top-left-radius:var(--bld-br);border-bottom-left-radius:var(--bld-br)}.tp-tbpv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b{border-bottom-left-radius:0}.tp-tbpv_c .tp-fldv>.tp-fldv_c,.tp-fldv_c .tp-fldv>.tp-fldv_c{border-bottom-left-radius:var(--bld-br)}.tp-tbpv_c>.tp-cntv+.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-cntv+.tp-fldv>.tp-fldv_b{border-top-left-radius:0}.tp-tbpv_c>.tp-cntv+.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-cntv+.tp-tabv>.tp-tabv_t{border-top-left-radius:0}.tp-tbpv_c>.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-tabv>.tp-tabv_t{border-top-left-radius:var(--bld-br)}.tp-tbpv_c .tp-tabv>.tp-tabv_c,.tp-fldv_c .tp-tabv>.tp-tabv_c{border-bottom-left-radius:var(--bld-br)}.tp-rotv_b,.tp-fldv_b{background-color:var(--cnt-bg);color:var(--cnt-fg);cursor:pointer;display:block;height:calc(var(--cnt-usz) + 4px);line-height:calc(var(--cnt-usz) + 4px);overflow:hidden;padding-left:var(--cnt-hp);padding-right:calc(4px + var(--cnt-usz) + var(--cnt-hp));position:relative;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%;transition:border-radius .2s ease-in-out .2s}.tp-rotv_b:hover,.tp-fldv_b:hover{background-color:var(--cnt-bg-h)}.tp-rotv_b:focus,.tp-fldv_b:focus{background-color:var(--cnt-bg-f)}.tp-rotv_b:active,.tp-fldv_b:active{background-color:var(--cnt-bg-a)}.tp-rotv_b:disabled,.tp-fldv_b:disabled{opacity:.5}.tp-rotv_m,.tp-fldv_m{background:linear-gradient(to left, var(--cnt-fg), var(--cnt-fg) 2px, transparent 2px, transparent 4px, var(--cnt-fg) 4px);border-radius:2px;bottom:0;content:"";display:block;height:6px;right:calc(var(--cnt-hp) + (var(--cnt-usz) + 4px - 6px)/2 - 2px);margin:auto;opacity:.5;position:absolute;top:0;transform:rotate(90deg);transition:transform .2s ease-in-out;width:6px}.tp-rotv.tp-rotv-expanded .tp-rotv_m,.tp-fldv.tp-fldv-expanded>.tp-fldv_b>.tp-fldv_m{transform:none}.tp-rotv_c,.tp-fldv_c{box-sizing:border-box;height:0;opacity:0;overflow:hidden;padding-bottom:0;padding-top:0;position:relative;transition:height .2s ease-in-out,opacity .2s linear,padding .2s ease-in-out}.tp-rotv.tp-rotv-cpl:not(.tp-rotv-expanded) .tp-rotv_c,.tp-fldv.tp-fldv-cpl:not(.tp-fldv-expanded)>.tp-fldv_c{display:none}.tp-rotv.tp-rotv-expanded .tp-rotv_c,.tp-fldv.tp-fldv-expanded>.tp-fldv_c{opacity:1;padding-bottom:var(--cnt-vp);padding-top:var(--cnt-vp);transform:none;overflow:visible;transition:height .2s ease-in-out,opacity .2s linear .2s,padding .2s ease-in-out}.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw{background-color:var(--in-bg);border-radius:var(--bld-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--cnt-usz);line-height:var(--cnt-usz);min-width:0;width:100%}.tp-txtv_i:hover,.tp-p2dpv_p:hover,.tp-colswv_sw:hover{background-color:var(--in-bg-h)}.tp-txtv_i:focus,.tp-p2dpv_p:focus,.tp-colswv_sw:focus{background-color:var(--in-bg-f)}.tp-txtv_i:active,.tp-p2dpv_p:active,.tp-colswv_sw:active{background-color:var(--in-bg-a)}.tp-txtv_i:disabled,.tp-p2dpv_p:disabled,.tp-colswv_sw:disabled{opacity:.5}.tp-lstv,.tp-coltxtv_m{position:relative}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m,.tp-coltxtv_mm{bottom:0;margin:auto;pointer-events:none;position:absolute;right:2px;top:0}.tp-lstv_m svg,.tp-coltxtv_mm svg{bottom:0;height:16px;margin:auto;position:absolute;right:0;top:0;width:16px}.tp-lstv_m svg path,.tp-coltxtv_mm svg path{fill:currentColor}.tp-sglv_i,.tp-mllv_i,.tp-grlv_g{background-color:var(--mo-bg);border-radius:var(--bld-br);box-sizing:border-box;color:var(--mo-fg);height:var(--cnt-usz);scrollbar-color:currentColor rgba(0,0,0,0);scrollbar-width:thin;width:100%}.tp-sglv_i::-webkit-scrollbar,.tp-mllv_i::-webkit-scrollbar,.tp-grlv_g::-webkit-scrollbar{height:8px;width:8px}.tp-sglv_i::-webkit-scrollbar-corner,.tp-mllv_i::-webkit-scrollbar-corner,.tp-grlv_g::-webkit-scrollbar-corner{background-color:rgba(0,0,0,0)}.tp-sglv_i::-webkit-scrollbar-thumb,.tp-mllv_i::-webkit-scrollbar-thumb,.tp-grlv_g::-webkit-scrollbar-thumb{background-clip:padding-box;background-color:currentColor;border:rgba(0,0,0,0) solid 2px;border-radius:4px}.tp-pndtxtv,.tp-coltxtv_w{display:flex}.tp-pndtxtv_a,.tp-coltxtv_c{width:100%}.tp-pndtxtv_a+.tp-pndtxtv_a,.tp-coltxtv_c+.tp-pndtxtv_a,.tp-pndtxtv_a+.tp-coltxtv_c,.tp-coltxtv_c+.tp-coltxtv_c{margin-left:2px}.tp-rotv{--bs-bg: var(--tp-base-background-color, hsl(230, 7%, 17%));--bs-br: var(--tp-base-border-radius, 6px);--bs-ff: var(--tp-base-font-family, Roboto Mono, Source Code Pro, Menlo, Courier, monospace);--bs-sh: var(--tp-base-shadow-color, rgba(0, 0, 0, 0.2));--bld-br: var(--tp-blade-border-radius, 2px);--bld-hp: var(--tp-blade-horizontal-padding, 4px);--bld-vw: var(--tp-blade-value-width, 160px);--btn-bg: var(--tp-button-background-color, hsl(230, 7%, 70%));--btn-bg-a: var(--tp-button-background-color-active, #d6d7db);--btn-bg-f: var(--tp-button-background-color-focus, #c8cad0);--btn-bg-h: var(--tp-button-background-color-hover, #bbbcc4);--btn-fg: var(--tp-button-foreground-color, hsl(230, 7%, 17%));--cnt-bg: var(--tp-container-background-color, rgba(187, 188, 196, 0.1));--cnt-bg-a: var(--tp-container-background-color-active, rgba(187, 188, 196, 0.25));--cnt-bg-f: var(--tp-container-background-color-focus, rgba(187, 188, 196, 0.2));--cnt-bg-h: var(--tp-container-background-color-hover, rgba(187, 188, 196, 0.15));--cnt-fg: var(--tp-container-foreground-color, hsl(230, 7%, 75%));--cnt-hp: var(--tp-container-horizontal-padding, 4px);--cnt-vp: var(--tp-container-vertical-padding, 4px);--cnt-usp: var(--tp-container-unit-spacing, 4px);--cnt-usz: var(--tp-container-unit-size, 20px);--in-bg: var(--tp-input-background-color, rgba(187, 188, 196, 0.1));--in-bg-a: var(--tp-input-background-color-active, rgba(187, 188, 196, 0.25));--in-bg-f: var(--tp-input-background-color-focus, rgba(187, 188, 196, 0.2));--in-bg-h: var(--tp-input-background-color-hover, rgba(187, 188, 196, 0.15));--in-fg: var(--tp-input-foreground-color, hsl(230, 7%, 75%));--lbl-fg: var(--tp-label-foreground-color, rgba(187, 188, 196, 0.7));--mo-bg: var(--tp-monitor-background-color, rgba(0, 0, 0, 0.2));--mo-fg: var(--tp-monitor-foreground-color, rgba(187, 188, 196, 0.7));--grv-fg: var(--tp-groove-foreground-color, rgba(187, 188, 196, 0.1))}.tp-btnv_b{width:100%}.tp-btnv_t{text-align:center}.tp-ckbv_l{display:block;position:relative}.tp-ckbv_i{left:0;opacity:0;position:absolute;top:0}.tp-ckbv_w{background-color:var(--in-bg);border-radius:var(--bld-br);cursor:pointer;display:block;height:var(--cnt-usz);position:relative;width:var(--cnt-usz)}.tp-ckbv_w svg{bottom:0;display:block;height:16px;left:0;margin:auto;opacity:0;position:absolute;right:0;top:0;width:16px}.tp-ckbv_w svg path{fill:none;stroke:var(--in-fg);stroke-width:2}.tp-ckbv_i:hover+.tp-ckbv_w{background-color:var(--in-bg-h)}.tp-ckbv_i:focus+.tp-ckbv_w{background-color:var(--in-bg-f)}.tp-ckbv_i:active+.tp-ckbv_w{background-color:var(--in-bg-a)}.tp-ckbv_i:checked+.tp-ckbv_w svg{opacity:1}.tp-ckbv.tp-v-disabled .tp-ckbv_w{opacity:.5}.tp-colv{position:relative}.tp-colv_h{display:flex}.tp-colv_s{flex-grow:0;flex-shrink:0;width:var(--cnt-usz)}.tp-colv_t{flex:1;margin-left:4px}.tp-colv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-colv.tp-colv-expanded.tp-colv-cpl .tp-colv_p{overflow:visible}.tp-colv.tp-colv-expanded .tp-colv_p{margin-top:var(--cnt-usp);opacity:1}.tp-colv .tp-popv{left:calc(-1*var(--cnt-hp));right:calc(-1*var(--cnt-hp));top:var(--cnt-usz)}.tp-colpv_h,.tp-colpv_ap{margin-left:6px;margin-right:6px}.tp-colpv_h{margin-top:var(--cnt-usp)}.tp-colpv_rgb{display:flex;margin-top:var(--cnt-usp);width:100%}.tp-colpv_a{display:flex;margin-top:var(--cnt-vp);padding-top:calc(var(--cnt-vp) + 2px);position:relative}.tp-colpv_a::before{background-color:var(--grv-fg);content:"";height:2px;left:calc(-1*var(--cnt-hp));position:absolute;right:calc(-1*var(--cnt-hp));top:0}.tp-colpv.tp-v-disabled .tp-colpv_a::before{opacity:.5}.tp-colpv_ap{align-items:center;display:flex;flex:3}.tp-colpv_at{flex:1;margin-left:4px}.tp-svpv{border-radius:var(--bld-br);outline:none;overflow:hidden;position:relative}.tp-svpv.tp-v-disabled{opacity:.5}.tp-svpv_c{cursor:crosshair;display:block;height:calc(var(--cnt-usz)*4);width:100%}.tp-svpv_m{border-radius:100%;border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;filter:drop-shadow(0 0 1px rgba(0, 0, 0, 0.3));height:12px;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;width:12px}.tp-svpv:focus .tp-svpv_m{border-color:#fff}.tp-hplv{cursor:pointer;height:var(--cnt-usz);outline:none;position:relative}.tp-hplv.tp-v-disabled{opacity:.5}.tp-hplv_c{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAABCAYAAABubagXAAAAQ0lEQVQoU2P8z8Dwn0GCgQEDi2OK/RBgYHjBgIpfovFh8j8YBIgzFGQxuqEgPhaDOT5gOhPkdCxOZeBg+IDFZZiGAgCaSSMYtcRHLgAAAABJRU5ErkJggg==);background-position:left top;background-repeat:no-repeat;background-size:100% 100%;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;position:absolute;top:50%;width:100%}.tp-hplv_m{border-radius:var(--bld-br);border:rgba(255,255,255,.75) solid 2px;box-shadow:0 0 2px rgba(0,0,0,.1);box-sizing:border-box;height:12px;left:50%;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;top:50%;width:12px}.tp-hplv:focus .tp-hplv_m{border-color:#fff}.tp-aplv{cursor:pointer;height:var(--cnt-usz);outline:none;position:relative;width:100%}.tp-aplv.tp-v-disabled{opacity:.5}.tp-aplv_b{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:4px 4px;background-position:0 0,2px 2px;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;overflow:hidden;position:absolute;top:50%;width:100%}.tp-aplv_c{bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv_m{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:12px 12px;background-position:0 0,6px 6px;border-radius:var(--bld-br);box-shadow:0 0 2px rgba(0,0,0,.1);height:12px;left:50%;margin-left:-6px;margin-top:-6px;overflow:hidden;pointer-events:none;position:absolute;top:50%;width:12px}.tp-aplv_p{border-radius:var(--bld-br);border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv:focus .tp-aplv_p{border-color:#fff}.tp-colswv{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:10px 10px;background-position:0 0,5px 5px;border-radius:var(--bld-br);overflow:hidden}.tp-colswv.tp-v-disabled{opacity:.5}.tp-colswv_sw{border-radius:0}.tp-colswv_b{cursor:pointer;display:block;height:var(--cnt-usz);left:0;position:absolute;top:0;width:var(--cnt-usz)}.tp-colswv_b:focus::after{border:rgba(255,255,255,.75) solid 2px;border-radius:var(--bld-br);bottom:0;content:"";display:block;left:0;position:absolute;right:0;top:0}.tp-coltxtv{display:flex;width:100%}.tp-coltxtv_m{margin-right:4px}.tp-coltxtv_ms{border-radius:var(--bld-br);color:var(--lbl-fg);cursor:pointer;height:var(--cnt-usz);line-height:var(--cnt-usz);padding:0 18px 0 4px}.tp-coltxtv_ms:hover{background-color:var(--in-bg-h)}.tp-coltxtv_ms:focus{background-color:var(--in-bg-f)}.tp-coltxtv_ms:active{background-color:var(--in-bg-a)}.tp-coltxtv_mm{color:var(--lbl-fg)}.tp-coltxtv.tp-v-disabled .tp-coltxtv_mm{opacity:.5}.tp-coltxtv_w{flex:1}.tp-dfwv{position:absolute;top:8px;right:8px;width:256px}.tp-fldv{position:relative}.tp-fldv_t{padding-left:4px}.tp-fldv_b:disabled .tp-fldv_m{display:none}.tp-fldv_c{padding-left:4px}.tp-fldv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--cnt-usz) + 4px);width:max(var(--bs-br),4px)}.tp-fldv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-fldv_b:hover+.tp-fldv_i{color:var(--cnt-bg-h)}.tp-fldv_b:focus+.tp-fldv_i{color:var(--cnt-bg-f)}.tp-fldv_b:active+.tp-fldv_i{color:var(--cnt-bg-a)}.tp-fldv.tp-v-disabled>.tp-fldv_i{opacity:.5}.tp-grlv{position:relative}.tp-grlv_g{display:block;height:calc(var(--cnt-usz)*3)}.tp-grlv_g polyline{fill:none;stroke:var(--mo-fg);stroke-linejoin:round}.tp-grlv_t{margin-top:-4px;transition:left .05s,top .05s;visibility:hidden}.tp-grlv_t.tp-grlv_t-a{visibility:visible}.tp-grlv_t.tp-grlv_t-in{transition:none}.tp-grlv.tp-v-disabled .tp-grlv_g{opacity:.5}.tp-grlv .tp-ttv{background-color:var(--mo-fg)}.tp-grlv .tp-ttv::before{border-top-color:var(--mo-fg)}.tp-lblv{align-items:center;display:flex;line-height:1.3;padding-left:var(--cnt-hp);padding-right:var(--cnt-hp)}.tp-lblv.tp-lblv-nol{display:block}.tp-lblv_l{color:var(--lbl-fg);flex:1;-webkit-hyphens:auto;hyphens:auto;overflow:hidden;padding-left:4px;padding-right:16px}.tp-lblv.tp-v-disabled .tp-lblv_l{opacity:.5}.tp-lblv.tp-lblv-nol .tp-lblv_l{display:none}.tp-lblv_v{align-self:flex-start;flex-grow:0;flex-shrink:0;width:var(--bld-vw)}.tp-lblv.tp-lblv-nol .tp-lblv_v{width:100%}.tp-lstv_s{padding:0 20px 0 var(--bld-hp);width:100%}.tp-lstv_m{color:var(--btn-fg)}.tp-sglv_i{padding-left:var(--bld-hp);padding-right:var(--bld-hp)}.tp-sglv.tp-v-disabled .tp-sglv_i{opacity:.5}.tp-mllv_i{display:block;height:calc(var(--cnt-usz)*3);line-height:var(--cnt-usz);padding-left:var(--bld-hp);padding-right:var(--bld-hp);resize:none;white-space:pre}.tp-mllv.tp-v-disabled .tp-mllv_i{opacity:.5}.tp-p2dv{position:relative}.tp-p2dv_h{display:flex}.tp-p2dv_b{height:var(--cnt-usz);margin-right:4px;position:relative;width:var(--cnt-usz)}.tp-p2dv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-p2dv_b svg path{stroke:currentColor;stroke-width:2}.tp-p2dv_b svg circle{fill:currentColor}.tp-p2dv_t{flex:1}.tp-p2dv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-p2dv.tp-p2dv-expanded .tp-p2dv_p{margin-top:var(--cnt-usp);opacity:1}.tp-p2dv .tp-popv{left:calc(-1*var(--cnt-hp));right:calc(-1*var(--cnt-hp));top:var(--cnt-usz)}.tp-p2dpv{padding-left:calc(var(--cnt-usz) + 4px)}.tp-p2dpv_p{cursor:crosshair;height:0;overflow:hidden;padding-bottom:100%;position:relative}.tp-p2dpv.tp-v-disabled .tp-p2dpv_p{opacity:.5}.tp-p2dpv_g{display:block;height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}.tp-p2dpv_ax{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_l{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_m{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;position:absolute;width:4px}.tp-p2dpv_p:focus .tp-p2dpv_m{background-color:var(--in-fg);border-width:0}.tp-popv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);display:none;max-width:var(--bld-vw);padding:var(--cnt-vp) var(--cnt-hp);position:absolute;visibility:hidden;z-index:1000}.tp-popv.tp-popv-v{display:block;visibility:visible}.tp-sldv.tp-v-disabled{opacity:.5}.tp-sldv_t{box-sizing:border-box;cursor:pointer;height:var(--cnt-usz);margin:0 6px;outline:none;position:relative}.tp-sldv_t::before{background-color:var(--in-bg);border-radius:1px;bottom:0;content:"";display:block;height:2px;left:0;margin:auto;position:absolute;right:0;top:0}.tp-sldv_k{height:100%;left:0;position:absolute;top:0}.tp-sldv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";display:block;height:2px;left:0;margin-bottom:auto;margin-top:auto;position:absolute;right:0;top:0}.tp-sldv_k::after{background-color:var(--btn-bg);border-radius:var(--bld-br);bottom:0;content:"";display:block;height:12px;margin-bottom:auto;margin-top:auto;position:absolute;right:-6px;top:0;width:12px}.tp-sldv_t:hover .tp-sldv_k::after{background-color:var(--btn-bg-h)}.tp-sldv_t:focus .tp-sldv_k::after{background-color:var(--btn-bg-f)}.tp-sldv_t:active .tp-sldv_k::after{background-color:var(--btn-bg-a)}.tp-sldtxtv{display:flex}.tp-sldtxtv_s{flex:2}.tp-sldtxtv_t{flex:1;margin-left:4px}.tp-tabv{position:relative}.tp-tabv_t{align-items:flex-end;color:var(--cnt-bg);display:flex;overflow:hidden;position:relative}.tp-tabv_t:hover{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus){color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active){color:var(--cnt-bg-a)}.tp-tabv_t::before{background-color:currentColor;bottom:0;content:"";height:2px;left:0;pointer-events:none;position:absolute;right:0}.tp-tabv.tp-v-disabled .tp-tabv_t::before{opacity:.5}.tp-tabv.tp-tabv-nop .tp-tabv_t{height:calc(var(--cnt-usz) + 4px);position:relative}.tp-tabv.tp-tabv-nop .tp-tabv_t::before{background-color:var(--cnt-bg);bottom:0;content:"";height:2px;left:0;position:absolute;right:0}.tp-tabv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--cnt-usz) + 4px);width:max(var(--bs-br),4px)}.tp-tabv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-tabv_t:hover+.tp-tabv_i{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus)+.tp-tabv_i{color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active)+.tp-tabv_i{color:var(--cnt-bg-a)}.tp-tabv.tp-v-disabled>.tp-tabv_i{opacity:.5}.tp-tbiv{flex:1;min-width:0;position:relative}.tp-tbiv+.tp-tbiv{margin-left:2px}.tp-tbiv+.tp-tbiv.tp-v-disabled::before{opacity:.5}.tp-tbiv_b{display:block;padding-left:calc(var(--cnt-hp) + 4px);padding-right:calc(var(--cnt-hp) + 4px);position:relative;width:100%}.tp-tbiv_b:disabled{opacity:.5}.tp-tbiv_b::before{background-color:var(--cnt-bg);bottom:2px;content:"";left:0;pointer-events:none;position:absolute;right:0;top:0}.tp-tbiv_b:hover::before{background-color:var(--cnt-bg-h)}.tp-tbiv_b:focus::before{background-color:var(--cnt-bg-f)}.tp-tbiv_b:active::before{background-color:var(--cnt-bg-a)}.tp-tbiv_t{color:var(--cnt-fg);height:calc(var(--cnt-usz) + 4px);line-height:calc(var(--cnt-usz) + 4px);opacity:.5;overflow:hidden;position:relative;text-overflow:ellipsis}.tp-tbiv.tp-tbiv-sel .tp-tbiv_t{opacity:1}.tp-tbpv_c{padding-bottom:var(--cnt-vp);padding-left:4px;padding-top:var(--cnt-vp)}.tp-txtv{position:relative}.tp-txtv_i{padding-left:var(--bld-hp);padding-right:var(--bld-hp)}.tp-txtv.tp-txtv-fst .tp-txtv_i{border-bottom-right-radius:0;border-top-right-radius:0}.tp-txtv.tp-txtv-mid .tp-txtv_i{border-radius:0}.tp-txtv.tp-txtv-lst .tp-txtv_i{border-bottom-left-radius:0;border-top-left-radius:0}.tp-txtv.tp-txtv-num .tp-txtv_i{text-align:right}.tp-txtv.tp-txtv-drg .tp-txtv_i{opacity:.3}.tp-txtv_k{cursor:pointer;height:100%;left:calc(var(--bld-hp) - 5px);position:absolute;top:0;width:12px}.tp-txtv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";height:calc(var(--cnt-usz) - 4px);left:50%;margin-bottom:auto;margin-left:-1px;margin-top:auto;opacity:.1;position:absolute;top:0;transition:border-radius .1s,height .1s,transform .1s,width .1s;width:2px}.tp-txtv_k:hover::before,.tp-txtv.tp-txtv-drg .tp-txtv_k::before{opacity:1}.tp-txtv.tp-txtv-drg .tp-txtv_k::before{border-radius:50%;height:4px;transform:translateX(-1px);width:4px}.tp-txtv_g{bottom:0;display:block;height:8px;left:50%;margin:auto;overflow:visible;pointer-events:none;position:absolute;top:0;visibility:hidden;width:100%}.tp-txtv.tp-txtv-drg .tp-txtv_g{visibility:visible}.tp-txtv_gb{fill:none;stroke:var(--in-fg);stroke-dasharray:1}.tp-txtv_gh{fill:none;stroke:var(--in-fg)}.tp-txtv .tp-ttv{margin-left:6px;visibility:hidden}.tp-txtv.tp-txtv-drg .tp-ttv{visibility:visible}.tp-ttv{background-color:var(--in-fg);border-radius:var(--bld-br);color:var(--bs-bg);padding:2px 4px;pointer-events:none;position:absolute;transform:translate(-50%, -100%)}.tp-ttv::before{border-color:var(--in-fg) rgba(0,0,0,0) rgba(0,0,0,0) rgba(0,0,0,0);border-style:solid;border-width:2px;box-sizing:border-box;content:"";font-size:.9em;height:4px;left:50%;margin-left:-2px;position:absolute;top:100%;width:4px}.tp-rotv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);font-family:var(--bs-ff);font-size:11px;font-weight:500;line-height:1;text-align:left}.tp-rotv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br);border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br);padding-left:calc(4px + var(--cnt-usz) + var(--cnt-hp));text-align:center}.tp-rotv.tp-rotv-expanded .tp-rotv_b{border-bottom-left-radius:0;border-bottom-right-radius:0;transition-delay:0s;transition-duration:0s}.tp-rotv.tp-rotv-not>.tp-rotv_b{display:none}.tp-rotv_b:disabled .tp-rotv_m{display:none}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst.tp-fldv-expanded>.tp-fldv_b{transition-delay:0s;transition-duration:0s}.tp-rotv_c .tp-fldv.tp-v-vlst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-right-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst{margin-top:calc(-1*var(--cnt-vp))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst>.tp-fldv_b{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst{margin-top:calc(-1*var(--cnt-vp))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst>.tp-tabv_t{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv.tp-v-disabled,.tp-rotv .tp-v-disabled{pointer-events:none}.tp-rotv.tp-v-hidden,.tp-rotv .tp-v-hidden{display:none}.tp-sprv_r{background-color:var(--grv-fg);border-width:0;display:block;height:2px;margin:0;width:100%}.tp-sprv.tp-v-disabled .tp-sprv_r{opacity:.5}',
      plugins: [dc, mc, bc, ri, fc],
    });
  }
}
new si("4.0.3");
const yc = {
  search: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/>',
  expand: '<path d="M4.5 6 8 2.5 11.5 6M4.5 10 8 13.5 11.5 10"/>',
  collapse: '<path d="M4.5 2.5 8 6l3.5-3.5M4.5 13.5 8 10l3.5 3.5"/>',
  link: '<path d="M6.5 9.5a3 3 0 0 0 4.2 0l2-2a3 3 0 0 0-4.2-4.2l-.8.8"/><path d="M9.5 6.5a3 3 0 0 0-4.2 0l-2 2a3 3 0 0 0 4.2 4.2l.8-.8"/>',
  camera:
    '<path d="M2.5 5.5h2.2l1.2-1.8h4.2l1.2 1.8h2.2v7h-11z"/><circle cx="8" cy="9" r="2.2"/>',
  reset: '<path d="M3 8a5 5 0 1 0 1.6-3.7"/><path d="M3 2.5v2.5h2.5"/>',
  close: '<path d="m4 4 8 8M12 4l-8 8"/>',
  copy: '<rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2"/>',
  undo: '<path d="M5.5 4 2.5 7l3 3"/><path d="M3 7h6.5a3.5 3.5 0 0 1 0 7H8"/>',
  pin: '<path d="m8 2.2 1.8 3.7 4 .6-2.9 2.8.7 4L8 11.4l-3.6 1.9.7-4-2.9-2.8 4-.6z"/>',
  folded:
    '<rect x="2" y="3" width="12" height="4" rx="1.5"/><path d="M2.5 10.5h11M2.5 13h11" opacity=".35"/>',
  panel:
    '<rect x="2" y="2.5" width="12" height="11" rx="2"/><path d="M2 6h12M5 8.5h6M5 10.8h4"/>',
  wide: '<rect x="1.5" y="2.5" width="13" height="11" rx="2"/><path d="M1.5 6h13M5.5 6v7.5M8 8.5h4.5M8 10.8h3"/>',
  hide: '<path d="M2.5 8s2-3.5 5.5-3.5S13.5 8 13.5 8 11.5 11.5 8 11.5 2.5 8 2.5 8z"/><path d="m3 13 10-10"/>',
  filter: '<path d="M2.5 3.5h11l-4.2 5v4l-2.6 1.2V8.5z"/>',
  chevron: '<path d="M4 6.5 8 10.5 12 6.5"/>',
  keep: '<path d="M5.5 2.5h5M6.5 2.5v4L4 9.5h8L9.5 6.5v-4M8 9.5v4"/>',
  gear: '<circle cx="8" cy="8" r="2.1"/><path d="M8 1.8v1.6M8 12.6v1.6M1.8 8h1.6M12.6 8h1.6M3.6 3.6l1.15 1.15M11.25 11.25l1.15 1.15M3.6 12.4l1.15-1.15M11.25 4.75l1.15-1.15"/><circle cx="8" cy="8" r="4.6"/>',
  text: '<path d="M1.5 13 4.2 6.5 7 13M2.5 10.8H6"/><path d="M8 13 11.5 3 15 13M9.3 9.5h4.4"/>',
  back: '<path d="M10 3.5 5.5 8l4.5 4.5"/>',
  next: '<path d="M6 3.5 10.5 8 6 12.5"/>',
};
const N = (n) => `<svg viewBox="0 0 16 16" aria-hidden="true">${yc[n]}</svg>`;
function Ke(n, t) {
  try {
    return JSON.parse(localStorage.getItem(n) ?? "null") ?? t;
  } catch {
    return t;
  }
}
function Gn(n, t) {
  try {
    localStorage.setItem(n, JSON.stringify(t));
  } catch {}
}
function xc(n, t, e = (i) => i, s = false) {
  let i = false;
  const r = Ke(t, {});
  const o = [];
  const c = (p, u) => {
    for (const m of p.children) {
      if (!(m instanceof Ge) || !m.title) {
        continue;
      }
      const x = `${u}/${e(m.title)}`;
      o.push([x, m]);
      c(m, x);
    }
  };
  c(n, "");
  for (const [p, u] of o) {
    if (p in r) {
      u.expanded = r[p];
    }
  }
  const d = () => {
    if (!i) {
      Gn(t, Object.fromEntries(o.map(([p, u]) => [p, u.expanded])));
    }
  };
  for (const [, p] of o) {
    p.on("fold", d);
  }
  if (s && !Object.keys(r).length) {
    d();
  }
  return {
    pause: (p) => {
      i = p;
      if (!p) {
        d();
      }
    },
  };
}
const Ds = [
  {
    id: "panel",
    title: "The panel ( ~ )",
  },
  {
    id: "wide",
    title: "Wide, with sections, filters and descriptions ( ~ )",
  },
];
const Cc = "Fold to the toolbar ( F )";
const Rs = "Open the settings ( F )";
const kc = "(min-width: 1100px) and (hover: hover) and (pointer: fine)";
const Lt = [
  {
    name: "Normal",
    zoom: 1,
  },
  {
    name: "Large",
    zoom: 1.15,
  },
  {
    name: "Larger",
    zoom: 1.3,
  },
];
const hn = (n) =>
  n instanceof Element &&
  !!n.closest("input, select, textarea, [contenteditable]");
const Pc = new Set([
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "Enter",
  "Home",
  "End",
  "PageUp",
  "PageDown",
]);
class Ec {
  constructor(t) {
    w(this, "root");
    w(this, "mount");
    w(this, "body");
    w(this, "side");
    w(this, "search");
    w(this, "note");
    w(this, "chips");
    w(this, "tabList");
    w(this, "stored");
    w(this, "state");
    w(this, "tab");
    w(this, "textSize");
    w(this, "open");
    w(this, "all", false);
    w(this, "listeners", {
      state: [],
      tab: [],
    });
    w(this, "tabs", new Map());
    w(this, "views", new Map());
    w(this, "sheet");
    w(this, "foldButton");
    w(this, "heightEase", null);
    w(this, "inspector");
    w(this, "fps");
    w(this, "textButton");
    w(this, "noteTimer", 0);
    w(this, "filterNote", "");
    w(this, "wideQuery", matchMedia(kc));
    w(this, "gearButton");
    w(this, "gearOn");
    w(this, "keepButton");
    w(this, "disposers", []);
    w(this, "changedCount", 0);
    w(this, "watching", false);
    w(this, "fpsFrame", 0);
    var tt;
    this.options = t;
    const e = Ke(t.store, {});
    this.stored = e;
    this.tabList = t.tabs;
    const s = t.gear ?? "closed";
    this.gearOn = s !== "pin" || e.gear === true;
    this.open = e.open === "wide" && this.canWide() ? "wide" : "panel";
    const i = t.first ?? "open";
    const r =
      e.state === "folded" || e.state === "wide"
        ? e.state
        : e.state === "panel"
          ? "panel"
          : e.folded !== undefined
            ? e.folded
              ? "folded"
              : "panel"
            : null;
    const o = r ?? (i === "folded" ? "folded" : "panel");
    const c = s !== "pin" && (e.hidden ?? (r === null && i === "closed"));
    this.state =
      t.enabled === false || c
        ? "hidden"
        : o === "wide" && !this.canWide()
          ? "panel"
          : o;
    this.tab = t.tabs.some((f) => f.id === e.tab) ? e.tab : t.tabs[0].id;
    this.textSize = Number.isInteger(e.text) && Lt[e.text] ? e.text : 0;
    const d = document.createElement("aside");
    d.className = "panel";
    d.setAttribute("aria-label", `Settings of ${t.title}`);
    if (t.accent) {
      d.style.setProperty("--panel-accent", t.accent);
    }
    d.innerHTML = `
      <div class="panel__sheet">
        <div class="panel__bar">
          <label class="panel__search">
            ${N("search")}
            <input type="text" role="searchbox" placeholder="Search settings"
              aria-label="Search the settings of ${t.title}"
              spellcheck="false" autocomplete="off" enterkeyhint="go">
            <kbd aria-hidden="true">/</kbd>
            <button type="button" class="panel__clear" data-act="clear"
              title="Clear (Esc)" aria-label="Clear the search" hidden>${N("close")}</button>
          </label>
          ${
            t.screenshot
              ? `<button type="button" class="panel__icon" data-act="shot"
            title="Save a screenshot" aria-label="Save a screenshot">${N("camera")}</button>`
              : ""
          }
          <button type="button" class="panel__icon" data-act="link"
            title="Copy a link to this view" aria-label="Copy a link to this view">${N("link")}</button>
          <div class="panel__views" role="radiogroup" aria-label="Panel size"></div>
          <button type="button" class="panel__icon panel__fold" data-act="fold">${N("chevron")}<span class="panel__dot" hidden></span></button>
          <span class="panel__bar-end">
            ${
              s === "pin"
                ? `<button type="button" class="panel__icon panel__keep"
              aria-pressed="false">${N("keep")}</button>`
                : ""
            }
            <button type="button" class="panel__icon panel__close${s === "always" ? " panel__close--gear" : ""}" data-act="hide"
              title="Close the settings ( \` opens them again)"
              aria-label="Close the settings">${N(s === "always" ? "gear" : "close")}</button>
          </span>
        </div>
        <div class="panel__note" role="status" aria-live="polite"></div>
        <div class="panel__tab-row">
          <div class="panel__tabs" role="tablist" aria-label="Sections"></div>
          <div class="panel__chips"></div>
          <button type="button" class="panel__icon panel__fold-all" data-act="fold-all"
            title="Open every section shown" aria-label="Open every section shown">${N("expand")}</button>
        </div>
        <div class="panel__main">
          <nav class="panel__side" aria-label="Sections and filters"></nav>
          <div class="panel__body" role="tabpanel" tabindex="-1">
            <div class="panel__mount"></div>
          </div>
        </div>
        <footer class="panel__foot">
          <div class="panel__inspector" aria-live="off"></div>
          <div class="panel__actions">
            <button type="button" class="panel__action" data-act="export"
              title="Copy the settings changed from the defaults, as JSON">${N("copy")}<span>Copy changes</span></button>
            <button type="button" class="panel__action" data-act="reset"
              title="Put every setting back to its default">${N("reset")}<span>Reset all</span></button>
            <span class="panel__gap"></span>
            <button type="button" class="panel__action panel__text-size" data-act="text-size">${N("text")}</button>
            <span class="panel__fps" aria-hidden="true"
              title="Frames a second, and the time between them (what the browser paces, not the GPU's cost)"></span>
          </div>
        </footer>
      </div>
    `;
    const p = (f) => d.querySelector(f);
    this.root = d;
    this.sheet = p(".panel__sheet");
    this.foldButton = p(".panel__fold");
    this.foldButton.addEventListener("click", () => this.toggleFolded());
    this.keepButton = d.querySelector(".panel__keep");
    if ((tt = this.keepButton) != null) {
      tt.addEventListener("click", () => {
        this.gear = !this.gear;
        this.flash(
          this.gear
            ? "Pinned: closed, a gear at the top left opens it again"
            : "Unpinned: ` opens it again once closed",
        );
      });
    }
    this.mount = p(".panel__mount");
    this.body = p(".panel__body");
    this.side = p(".panel__side");
    this.search = p(".panel__search input");
    this.note = p(".panel__note");
    this.chips = p(".panel__chips");
    this.inspector = p(".panel__inspector");
    this.fps = p(".panel__fps");
    this.textButton = p(".panel__text-size");
    this.textButton.addEventListener("click", () => {
      this.setTextSize((this.textSize + 1) % Lt.length);
      this.flash(`Text size: ${Lt[this.textSize].name}`);
    });
    this.applyTextSize();
    const u = p(".panel__views");
    for (const { id: f, title: R } of Ds) {
      const V = document.createElement("button");
      V.type = "button";
      V.className = `panel__view panel__view--${f}`;
      V.setAttribute("role", "radio");
      V.title = R;
      V.setAttribute("aria-label", R.replace(/ \(.*\)$/, ""));
      V.innerHTML = N(f);
      V.addEventListener("click", () => this.setState(f));
      u.append(V);
      this.views.set(f, V);
    }
    u.addEventListener("keydown", (f) => {
      if (f.key !== "ArrowRight" && f.key !== "ArrowLeft") {
        return;
      }
      const R = Ds.filter(({ id: it }) => it !== "wide" || this.canWide());
      const V = R.findIndex(({ id: it }) => it === this.size);
      const lt = f.key === "ArrowRight" ? 1 : -1;
      const q = R[(V + lt + R.length) % R.length].id;
      f.preventDefault();
      this.setState(q);
      this.views.get(q).focus();
    });
    const m = p(".panel__tabs");
    const x = t.tabs;
    for (const [f, { id: R, title: V, hint: lt }] of x.entries()) {
      const q = document.createElement("button");
      q.type = "button";
      q.className = "panel__tab";
      q.id = `panel-tab-${t.store}-${R}`;
      q.setAttribute("role", "tab");
      q.title = `${lt ?? V}${f < 9 ? ` ( ${f + 1} )` : ""}`;
      q.innerHTML = `<span>${V}</span><span class="panel__tab-count"></span>`;
      q.addEventListener("click", () => this.setTab(R));
      m.append(q);
      this.tabs.set(R, q);
    }
    m.addEventListener("keydown", (f) => {
      const R = x.filter(({ id: it }) => !this.tabs.get(it).hidden);
      const V = R.findIndex((it) => it.id === this.tab);
      const lt =
        f.key === "ArrowRight"
          ? V + 1
          : f.key === "ArrowLeft"
            ? V - 1
            : f.key === "Home"
              ? 0
              : f.key === "End"
                ? R.length - 1
                : null;
      if (lt === null) {
        return;
      }
      f.preventDefault();
      const q = R[(lt + R.length) % R.length].id;
      this.setTab(q);
      this.tabs.get(q).focus();
    });
    d.addEventListener("keydown", (f) => {
      if (f.key === "Escape" && !hn(f.target)) {
        if (d.contains(document.activeElement)) {
          document.activeElement.blur();
          f.stopPropagation();
        }
      }
    });
    const D = (f) => {
      if (hn(f.target) || Pc.has(f.key)) {
        f.stopPropagation();
      }
    };
    d.addEventListener("keydown", D);
    d.addEventListener("keyup", D);
    this.search.addEventListener("input", () => {
      if (this.state === "folded" && this.search.value) {
        this.setState(this.open);
      }
    });
    this.listen(window, "keydown", (f) => this.onKey(f));
    const O = () => {
      if (this.state === "wide" && !this.canWide()) {
        this.setState("panel", false);
      }
      if (this.open === "wide" && !this.canWide()) {
        this.open = "panel";
      }
      this.apply(false);
    };
    this.wideQuery.addEventListener("change", O);
    this.disposers.push(() => this.wideQuery.removeEventListener("change", O));
    this.showInspected(null);
    d.hidden = true;
    document.body.append(d);
    const L = document.createElement("button");
    L.type = "button";
    L.className = "panel-gear";
    L.title = "Settings ( ` )";
    L.setAttribute("aria-label", "Open the settings");
    L.innerHTML = N("gear");
    L.hidden = true;
    if (t.accent) {
      L.style.setProperty("--panel-accent", t.accent);
    }
    L.addEventListener("click", () => this.bringBack());
    document.body.append(L);
    this.gearButton = L;
    this.listen(window, "resize", () => this.place());
    if (t.anchor) {
      const f = new ResizeObserver(() => this.claimRoom());
      f.observe(d);
      this.disposers.push(() => {
        f.disconnect();
        document.documentElement.style.removeProperty("--panel-room");
      });
    }
    this.place();
    this.apply(false);
  }
  listen(t, e, s) {
    t.addEventListener(e, s);
    this.disposers.push(() => t.removeEventListener(e, s));
  }
  get gear() {
    return this.gearOn;
  }
  set gear(t) {
    this.gearOn = t;
    this.save({
      gear: t,
    });
    this.showGear();
  }
  save(t) {
    Gn(this.options.store, {
      ...Ke(this.options.store, {}),
      ...t,
    });
  }
  showGear() {
    const t = this.keepButton;
    if (t) {
      t.setAttribute("aria-pressed", `${this.gearOn}`);
      t.title = this.gearOn
        ? "Pinned: closed, a gear at the top left opens it again (click to unpin)"
        : "Pin a gear to the top left, to open it again once it’s closed";
      t.setAttribute("aria-label", "Keep a gear to open the settings");
    }
    const e =
      this.gearOn &&
      this.state === "hidden" &&
      this.root.dataset.ready === "true";
    this.gearButton.hidden = !e;
    if (this.options.gear === "pin") {
      document.body.classList.toggle("with-gear", e);
    }
  }
  bringBack() {
    var t;
    var e;
    if (
      ((e = (t = this.options).bringBack) == null ? undefined : e.call(t)) !==
      false
    ) {
      this.setState(this.open);
    }
  }
  close() {
    var t;
    var e;
    this.setState("hidden");
    if ((e = (t = this.options).onClose) != null) {
      e.call(t);
    }
  }
  show() {
    this.root.dataset.ready = "true";
    this.root.hidden = this.state === "hidden";
    this.apply(false);
    this.place();
    requestAnimationFrame(() => this.place());
  }
  get size() {
    if (this.state === "panel" || this.state === "wide") {
      return this.state;
    } else {
      return this.open;
    }
  }
  canWide() {
    return this.options.wide !== false && this.wideQuery.matches;
  }
  on(t, e) {
    this.listeners[t].push(e);
  }
  setState(t, e = true) {
    if (t === "wide" && !this.canWide()) {
      t = "panel";
    }
    if (t === this.state) {
      return;
    }
    this.state = t;
    if (e && (t === "panel" || t === "wide")) {
      this.open = t;
    }
    if (e) {
      const i = this.options.gear !== "pin";
      if (t !== "hidden") {
        this.save({
          state: t,
          open: this.open,
          tab: this.tab,
          ...(i
            ? {
                hidden: false,
              }
            : {}),
        });
      } else if (i) {
        this.save({
          hidden: true,
        });
      }
    }
    const s = this.root.hidden ? 0 : this.sheetHeight();
    this.root.hidden = t === "hidden";
    this.apply(true);
    if (s && t !== "hidden") {
      this.easeHeight(s, t === "folded");
    }
    for (const i of this.listeners.state) {
      i(t);
    }
  }
  setTextSize(t) {
    if (t !== this.textSize && !!Lt[t]) {
      this.textSize = t;
      this.save({
        text: t,
      });
      this.applyTextSize();
    }
  }
  applyTextSize() {
    const { zoom: t, name: e } = Lt[this.textSize];
    const s = Lt[(this.textSize + 1) % Lt.length].name;
    this.root.dataset.text = e.toLowerCase();
    this.root.style.setProperty("--p-zoom", `${t}`);
    document.documentElement.style.setProperty("--panel-zoom", `${t}`);
    const i = `Text size: ${e} (click for ${s})`;
    this.textButton.title = i;
    this.textButton.setAttribute("aria-label", i);
  }
  toggleFolded() {
    this.setState(this.state === "folded" ? this.open : "folded");
  }
  showTab(t, e) {
    const s = this.tabs.get(t);
    if (s) {
      s.hidden = !e;
    }
    if (!e && this.tab === t) {
      const i = this.tabList.find(({ id: r }) => !this.tabs.get(r).hidden);
      if (i) {
        this.setTab(i.id, false);
      }
    }
  }
  setTab(t, e = true) {
    if (t !== this.tab) {
      this.tab = t;
      if (e && this.state !== "hidden") {
        this.save({
          state: this.state,
          open: this.open,
          tab: t,
        });
      }
      this.applyTab();
      this.body.scrollTop = 0;
      for (const s of this.listeners.tab) {
        s(t);
      }
    }
  }
  setAll(t) {
    if (t !== this.all) {
      this.all = t;
      this.applyTab();
    }
  }
  get showingAll() {
    return this.all;
  }
  setTabInfo(t, e) {
    const s = this.tabs.get(t);
    if (e.count !== undefined) {
      const i = s.querySelector(".panel__tab-count");
      const r = e.count === null ? "" : `${e.count}`;
      if (i.textContent !== r) {
        i.textContent = r;
      }
      s.classList.toggle("is-empty", e.count === 0);
    }
    if (e.changed !== undefined) {
      s.classList.toggle("has-changes", e.changed);
    }
  }
  setChanged(t) {
    this.changedCount = t;
    this.foldButton.querySelector(".panel__dot").hidden = t === 0;
    this.labelFold();
  }
  labelFold() {
    const t = this.state === "folded";
    const e = this.changedCount;
    const s = t ? (e ? `${Rs} · ${e} changed` : Rs) : Cc;
    this.foldButton.title = s;
    this.foldButton.setAttribute("aria-label", s.replace(/ \(.*\)/, ""));
    this.foldButton.setAttribute("aria-expanded", `${!t}`);
  }
  sheetHeight() {
    return parseFloat(getComputedStyle(this.sheet).height) || 0;
  }
  easeHeight(t, e) {
    var r;
    if ((r = this.heightEase) != null) {
      r.cancel();
    }
    this.heightEase = null;
    this.root.classList.remove("is-folding");
    const s = this.sheetHeight();
    if (
      Math.abs(s - t) < 2 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    if (e) {
      this.root.classList.add("is-folding");
    }
    const i = this.sheet.animate(
      [
        {
          height: `${t}px`,
        },
        {
          height: `${s}px`,
        },
      ],
      {
        duration: e ? 220 : 280,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
    );
    this.heightEase = i;
    i.onfinish = i.oncancel = () => {
      if (this.heightEase === i) {
        this.heightEase = null;
        this.root.classList.remove("is-folding");
      }
    };
  }
  setNote(t) {
    this.filterNote = t;
    if (!this.note.classList.contains("is-flash")) {
      this.note.replaceChildren(t);
    }
  }
  flash(t, e = 1800) {
    clearTimeout(this.noteTimer);
    this.note.textContent = t;
    this.note.classList.add("is-flash");
    this.noteTimer = window.setTimeout(() => {
      this.note.classList.remove("is-flash");
      this.note.replaceChildren(this.filterNote);
    }, e);
  }
  showInspected(t) {
    const e = this.inspector;
    if (!t) {
      if (e.dataset.key === "") {
        return;
      }
      e.dataset.key = "";
      e.classList.remove("is-setting");
      const m = Math.min(9, this.tabList.length);
      e.innerHTML = `
        <div class="panel__keys">
          <span><kbd>/</kbd> search</span>
          <span><kbd>F</kbd> fold</span>
          <span class="panel__key-wide"><kbd>~</kbd> wide</span>
          ${m > 1 ? `<span><kbd>1</kbd>–<kbd>${m}</kbd> tabs</span>` : ""}
          <span><kbd>⌥</kbd> click a heading: all in it</span>
          <span><kbd>☆</kbd> pin to the top</span>
        </div>`;
      return;
    }
    const s = `${t.code}|${t.now}|${t.changed}`;
    if (e.dataset.key === s) {
      return;
    }
    e.dataset.key = s;
    e.classList.add("is-setting");
    e.replaceChildren();
    const i = document.createElement("div");
    i.className = "panel__inspect-head";
    const r = document.createElement("b");
    r.textContent = t.title;
    const o = document.createElement("span");
    o.textContent = t.where;
    i.append(r, o);
    const c = document.createElement("p");
    c.className = "panel__inspect-doc";
    c.textContent = t.doc || "No description yet.";
    c.classList.toggle("is-none", !t.doc);
    const d = document.createElement("div");
    d.className = "panel__inspect-meta";
    const p = document.createElement("code");
    p.textContent = t.code;
    const u = document.createElement("span");
    u.textContent = t.changed
      ? `${t.now}, ${t.base} by default · double-click to reset`
      : `${t.base} by default`;
    u.classList.toggle("is-changed", t.changed);
    d.append(p, u);
    e.append(i, c, d);
  }
  openSearch() {
    if (this.state === "hidden") {
      this.setState(this.open);
    }
    this.search.focus();
    this.search.select();
  }
  onKey(t) {
    var s;
    if (
      t.metaKey ||
      t.ctrlKey ||
      t.altKey ||
      hn(t.target) ||
      this.root.dataset.ready !== "true"
    ) {
      return;
    }
    const e = this.state === "panel" || this.state === "wide";
    if (t.key === "`") {
      if (this.state === "hidden") {
        this.bringBack();
      } else {
        this.close();
      }
      t.preventDefault();
    } else if (t.key.toLowerCase() === "f") {
      if (this.state !== "hidden") {
        this.toggleFolded();
      } else if (this.options.gear === "pin") {
        this.setState(this.open);
      } else {
        return;
      }
      t.preventDefault();
    } else if (t.key === "~" && this.state !== "hidden") {
      if (!this.canWide()) {
        return;
      }
      this.setState(this.state === "wide" ? "panel" : "wide");
      t.preventDefault();
    } else if (t.key === "/" && this.state !== "hidden") {
      this.openSearch();
      t.preventDefault();
    } else if (e && /^[1-9]$/.test(t.key)) {
      const i = this.tabList[Number(t.key) - 1];
      if (!i) {
        return;
      }
      if ((s = this.tabs.get(i.id)) == null || !s.hidden) {
        this.setTab(i.id);
      }
      t.preventDefault();
    }
  }
  place() {
    var e;
    var s;
    const t = (s = (e = this.options).anchor) == null ? undefined : s.call(e);
    for (const i of [this.root, this.gearButton]) {
      i.classList.toggle("is-anchored", !!t);
      if (t) {
        i.style.top = `${t.top}px`;
        i.style.right = `${t.right}px`;
      }
    }
    if (t) {
      this.root.style.setProperty("--p-top", `${t.top}px`);
    }
    this.fitAbove();
    this.claimRoom();
  }
  claimRoom() {
    if (!this.options.anchor) {
      return;
    }
    const t = this.state === "hidden" ? this.gearButton : this.root;
    const e = t.hidden ? 0 : t.offsetWidth;
    const s =
      parseFloat(getComputedStyle(this.root).getPropertyValue("--p-gap")) || 10;
    document.documentElement.style.setProperty(
      "--panel-room",
      `${Math.ceil(e + s)}px`,
    );
  }
  fitAbove() {
    if (!this.options.avoid) {
      return;
    }
    const t = document.querySelector(this.options.avoid);
    if (t && !this.watching) {
      this.watching = true;
      const i = new ResizeObserver(() => this.fitAbove());
      i.observe(t);
      this.disposers.push(() => i.disconnect());
    }
    const e = t == null ? undefined : t.getBoundingClientRect().top;
    const s = e && e > 0 ? Math.max(32, window.innerHeight - e + 22) : 88;
    this.root.style.setProperty("--p-below", `${Math.round(s)}px`);
  }
  apply(t) {
    const { root: e, state: s } = this;
    this.fitAbove();
    e.dataset.state = s;
    e.dataset.size = this.size;
    this.showGear();
    this.search.placeholder =
      this.size === "wide" ? "Search settings" : "Search";
    e.classList.toggle("is-animated", t);
    e.classList.toggle("can-wide", this.canWide());
    for (const [i, r] of this.views) {
      r.setAttribute("aria-checked", `${i === this.size}`);
    }
    this.labelFold();
    document.body.classList.toggle("with-panel", s === "panel");
    document.body.classList.toggle("panel-shown", s !== "hidden");
    document.body.classList.toggle("with-panel-wide", s === "wide");
    this.applyTab();
    this.runFps(s === "panel" || s === "wide");
    this.claimRoom();
    if (t) {
      e.classList.remove("is-resized");
      e.offsetWidth;
      e.classList.add("is-resized");
    }
  }
  applyTab() {
    const t = this.all ? "all" : this.tab;
    if (this.body.dataset.tab !== t) {
      this.body.dataset.tab = t;
      this.body.classList.remove("is-switched");
      this.body.offsetWidth;
      this.body.classList.add("is-switched");
    }
    this.body.setAttribute(
      "aria-labelledby",
      this.all ? "" : `panel-tab-${this.options.store}-${this.tab}`,
    );
    this.root.classList.toggle("is-all", this.all);
    for (const e of this.mount.querySelectorAll(".tp-rotv_c > [data-tab]")) {
      e.classList.toggle("is-other-tab", e.dataset.tab !== this.tab);
    }
    for (const [e, s] of this.tabs) {
      const i = e === this.tab;
      s.setAttribute("aria-selected", `${i && !this.all}`);
      s.tabIndex = i ? 0 : -1;
    }
  }
  runFps(t) {
    cancelAnimationFrame(this.fpsFrame);
    this.fpsFrame = 0;
    if (!t) {
      return;
    }
    let e = performance.now();
    let s = e;
    let i = 0;
    let r = 0;
    const o = (c) => {
      i++;
      r = Math.max(r, c - s);
      s = c;
      if (c - e >= 500) {
        const d = (c - e) / i;
        const p = `${Math.round(1000 / d)} fps<span> · ${d.toFixed(1)} ms</span>`;
        if (this.fps.innerHTML !== p) {
          this.fps.innerHTML = p;
        }
        this.fps.classList.toggle("is-slow", d > 22 || r > 50);
        e = c;
        i = 0;
        r = 0;
      }
      this.fpsFrame = requestAnimationFrame(o);
    };
    this.fpsFrame = requestAnimationFrame(o);
  }
  dispose() {
    var t;
    this.runFps(false);
    clearTimeout(this.noteTimer);
    if ((t = this.heightEase) != null) {
      t.cancel();
    }
    for (const e of this.disposers) {
      e();
    }
    this.disposers = [];
    this.root.remove();
    this.gearButton.remove();
    for (const e of [
      "with-panel",
      "panel-shown",
      "with-panel-wide",
      "with-gear",
    ]) {
      document.body.classList.remove(e);
    }
  }
}
function dt(n, t, e = true) {
  if (n.expanded !== t) {
    n.expanded = t;
  }
  if (!e) {
    Re(n);
  }
}
function Re(n) {
  var t;
  if ((t = n.controller.foldable) != null) {
    t.cleanUpTransition();
  }
}
const Mt = (n) => n instanceof Ge;
function wn(n) {
  return n.children.filter(Mt).flatMap((t) => [t, ...wn(t)]);
}
const Vc = [
  ["all", "All"],
  ["number", "Sliders"],
  ["toggle", "Switches"],
  ["list", "Lists"],
  ["tool", "Tools"],
];
const Sc = (n) => {
  const t = n.element;
  if (t.querySelector(".tp-ckbv")) {
    return "toggle";
  } else if (t.querySelector(".tp-lstv")) {
    return "list";
  } else if (t.querySelector(".tp-sldv, .tp-txtv")) {
    return "number";
  } else {
    return "tool";
  }
};
class Lc {
  constructor(t, e) {
    this.panel = t;
    this.folder = e;
  }
  bind(t, e, s = {}) {
    var tt;
    const i = s.label ?? e;
    const r = Ji(this.folder.title ?? "", i, s.id);
    const o = t[e];
    const c = this.panel;
    const d = s.base ?? (() => c.defaultOf(r) ?? o);
    const p = () => t[e];
    const u = (f) => {
      t[e] = f;
    };
    const m = (tt = s.range) != null && !!tt.step && typeof o == "number";
    let x = m;
    const D = {
      get value() {
        const f = x ? d() : undefined;
        if (typeof f == "number") {
          return f;
        } else {
          return p();
        }
      },
      set value(f) {
        if (!c.holding) {
          u(f);
        }
      },
    };
    const O = {
      ...s.range,
      ...(s.choices
        ? {
            options: s.choices,
          }
        : {}),
      label: i,
    };
    const L = this.folder.addBinding(D, "value", O);
    x = false;
    if (m) {
      c.hold(() => L.refresh());
    }
    c.track({
      key: r,
      api: L,
      target: D,
      property: "value",
      params: O,
      get: p,
      set: u,
      base: d,
      doc: s.doc,
      choices: s.choices,
      change: s.change,
    });
    return this;
  }
  uniform(t, e, s, i = {}) {
    return this.bind(t, "value", {
      ...i,
      label: e,
      range: s,
    });
  }
  button(t, e) {
    this.folder
      .addButton({
        title: t,
      })
      .on("click", e);
    return this;
  }
  readout(t, e, s = 500) {
    const i = {
      get value() {
        return e();
      },
    };
    this.folder.addBinding(i, "value", {
      label: t,
      readonly: true,
      interval: s,
    });
    return this;
  }
}
class Mc {
  constructor(t) {
    w(this, "shell");
    w(this, "pane");
    w(this, "holding", false);
    w(this, "tracked", []);
    w(this, "tabOfSection", new Map());
    w(this, "disposers", []);
    w(this, "finished", false);
    w(this, "update", () => {});
    this.options = t;
    this.shell = new Ec({
      ...t,
      screenshot: !!t.screenshot,
    });
    const e = this.shell;
    this.pane = new wc({
      container: e.mount,
    });
    const s = () => e.state === "panel" || e.state === "wide";
    this.pane.hidden = !s();
    let i = 0;
    e.on("state", () => {
      clearTimeout(i);
      if (s()) {
        this.pane.hidden = false;
        this.refresh();
      } else {
        i = window.setTimeout(() => (this.pane.hidden = !s()), 240);
      }
    });
    this.disposers.push(() => clearTimeout(i));
  }
  get root() {
    return this.shell.root;
  }
  section(t, e, s = false) {
    const i = this.shell.stored.open;
    const r = this.pane.addFolder({
      title: e,
      expanded: Array.isArray(i) ? i.includes(e) : s,
    });
    this.tabOfSection.set(r, t);
    return new Lc(this, r);
  }
  track(t) {
    this.tracked.push(t);
    t.api.on("change", () => {
      var e;
      var s;
      var i;
      if ((e = t.change) != null) {
        e.call(t);
      }
      if ((i = (s = this.options).onChange) != null) {
        i.call(s);
      }
    });
  }
  defaultOf(t) {
    var e;
    var s;
    if ((s = (e = this.options).defaults) == null) {
      return undefined;
    } else {
      return s.call(e, t);
    }
  }
  refresh() {
    this.hold(() => this.pane.refresh());
    this.update();
  }
  hold(t) {
    this.holding = true;
    try {
      t();
    } finally {
      this.holding = false;
    }
  }
  tell(t) {
    this.shell.flash(t, 2600);
  }
  carry() {
    const t = {};
    for (const e of this.tracked) {
      if (!ps(e.get(), e.base())) {
        t[e.key] = ne(e.get());
      }
    }
    return t;
  }
  bases() {
    return new Map(this.tracked.map((t) => [t.key, t.base()]));
  }
  get scroll() {
    return this.shell.body.scrollTop;
  }
  set scroll(t) {
    this.shell.body.scrollTop = t;
  }
  applyValues(t) {
    var s;
    var i;
    let e = 0;
    for (const r of this.tracked) {
      if (r.key in t) {
        r.set(t[r.key]);
        e++;
      }
    }
    this.hold(() => this.pane.refresh());
    if (e) {
      if ((i = (s = this.options).applied) != null) {
        i.call(s);
      }
    }
    return e;
  }
  applyLink() {
    const t = location.hash.split("?")[1] ?? location.search.slice(1);
    const e = new URLSearchParams(t).get("s");
    if (e) {
      try {
        const s = this.applyValues(JSON.parse(atob(e)));
        if (s) {
          this.shell.flash(`${s} setting${s === 1 ? "" : "s"} from the link`);
        }
      } catch {
        this.shell.flash("The link’s settings couldn’t be read");
      }
    }
  }
  changesLink() {
    var c;
    var d;
    const t = this.carry();
    const e = new URL(location.href);
    const [s, i = ""] = e.hash.split("?");
    const r = new URLSearchParams(i);
    if (Object.keys(t).length) {
      r.set("s", btoa(JSON.stringify(t)).replace(/=+$/, ""));
    } else {
      r.delete("s");
    }
    for (const [p, u] of Object.entries(
      ((d = (c = this.options).linkParams) == null ? undefined : d.call(c)) ??
        {},
    )) {
      r.set(p, u);
    }
    const o = r.toString();
    e.hash = o ? `${s}?${o}` : s;
    return e.toString();
  }
  finish() {
    if (this.finished) {
      return;
    }
    this.finished = true;
    const { pane: t, shell: e, options: s } = this;
    const i = e.tabList;
    if (s.carried) {
      this.applyValues(s.carried);
    } else if (!s.link) {
      this.applyLink();
    }
    const r = s.linkKey ?? ((a) => `${a}=`);
    const o = s.sectionName ?? ((a) => a);
    const c = i[0];
    const d = t.addFolder({
      title: "Pinned",
    });
    const { tabOf: p, headings: u } = this.arrange(d);
    for (const { id: a } of i) {
      e.showTab(
        a,
        t.children.some((l) => Mt(l) && l !== d && p(l) === a),
      );
    }
    const m = xc(t, `${s.store}-folds`, o, Array.isArray(e.stored.open));
    const x = wn(t);
    const D = (a) =>
      x.filter((l) => l.element.contains(a)).map((l) => l.title ?? "");
    const O = (a) => t.children.find((l) => l.element.contains(a));
    const L = (a, l) => {
      var v;
      if (typeof l == "boolean") {
        if (l) {
          return "on";
        } else {
          return "off";
        }
      }
      const h = a.choices ?? a.params.options;
      return (
        (h &&
          !Array.isArray(h) &&
          ((v = Object.entries(h).find(([, g]) => g === l)) == null
            ? undefined
            : v[0])) ||
        `${ne(l)}`
      );
    };
    const tt = (a) => !ps(ne(a.get()), ne(a.base()));
    const f = new WeakMap();
    const R = `${s.store}-pins`;
    let V = Ke(R, []);
    if (!Array.isArray(V)) {
      V = [];
    }
    V = V.filter((a) => this.tracked.some((l) => l.key === a));
    const lt = (a) => {
      var h;
      var b;
      const l = a.base();
      a.set(l);
      this.hold(() => t.refresh());
      if ((h = s.applied) != null) {
        h.call(s);
      }
      if ((b = s.onChange) != null) {
        b.call(s);
      }
      Pt();
      return l;
    };
    const q = (a) => {
      const l = a.label;
      if (!l) {
        return;
      }
      f.set(a.api.element, a);
      const h = document.createElement("span");
      h.className = "panel-row-acts";
      const b = document.createElement("button");
      b.type = "button";
      b.className = "panel-pin";
      b.tabIndex = -1;
      b.innerHTML = N("pin");
      b.addEventListener("click", (g) => {
        g.stopPropagation();
        Ni(a.key);
      });
      const v = document.createElement("button");
      v.type = "button";
      v.className = "panel-reset";
      v.tabIndex = -1;
      v.innerHTML = N("undo");
      v.addEventListener("click", (g) => {
        g.stopPropagation();
        lt(a);
      });
      h.append(b, v);
      l.append(h);
      l.addEventListener("pointerenter", () => {
        v.title = `Back to ${L(a, a.base())}`;
        const g = V.includes(a.key);
        b.title = g ? "Unpin it" : `Pin it to the top of ${c.title}`;
      });
      l.addEventListener("dblclick", (g) => {
        if (g.target.closest(".panel-row-acts") || !tt(a)) {
          return;
        }
        const C = lt(a);
        e.flash(`${it(a)}: back to ${L(a, C)}`);
      });
    };
    const it = (a) => a.api.label ?? a.key;
    const Y = this.tracked.map((a) => ({
      ...a,
      where: D(a.api.element).join(" › "),
      changed: false,
      pinned: false,
      label: a.api.element.querySelector(".tp-lblv_l"),
    }));
    Y.forEach(q);
    let Wn = new Map();
    const Ye = (a) => a.doc || Wn.get(a.key) || "";
    const Yn = () => {
      var a;
      for (const l of Y) {
        const { min: h, max: b, step: v, options: g } = l.params;
        const C = [`${L(l, l.base())} by default`];
        if (h !== undefined && b !== undefined) {
          C.push(`${h} to ${b}${v ? `, by ${v}` : ""}`);
        } else if (g) {
          C.push(`${Object.keys(g).length} to choose`);
        }
        if (l.mobile !== undefined) {
          C.push(`${L(l, l.mobile)} on phones`);
        }
        if (
          (a = l.api.element.querySelector(":scope > .panel-row-info")) != null
        ) {
          a.remove();
        }
        const k = document.createElement("div");
        k.className = "panel-row-info";
        const I = document.createElement("p");
        const _ = Ye(l);
        I.textContent = _ || "No description yet.";
        I.classList.toggle("is-none", !_);
        const F = document.createElement("div");
        const U = document.createElement("code");
        U.textContent = r(l.key);
        F.append(U, ` · ${C.join(" · ")}`);
        k.append(I, F);
        l.api.element.append(k);
      }
    };
    let Rt = [];
    const Jn = () => {
      for (const a of Rt) {
        a.api.dispose();
      }
      Rt = [];
      for (const a of V) {
        const l = Y.find((k) => k.key === a);
        const { index: h, ...b } = l.params;
        const v = d.addBinding(l.target, l.property, b);
        const g = {
          ...l,
          api: v,
          params: b,
          changed: false,
          pinned: true,
          label: v.element.querySelector(".tp-lblv_l"),
        };
        v.on("change", () => {
          var k;
          var I;
          if ((k = l.change) != null) {
            k.call(l);
          }
          if ((I = s.onChange) != null) {
            I.call(s);
          }
        });
        const C = l.where.split(" › ").pop();
        if (g.label && C) {
          const k = document.createElement("span");
          k.className = "panel-pinned-from";
          k.textContent = C;
          g.label.prepend(k, " ");
        }
        q(g);
        Rt.push(g);
      }
      d.hidden = V.length === 0;
      for (const a of Y) {
        a.api.element.classList.toggle("is-pinned", V.includes(a.key));
      }
      for (const a of Rt) {
        a.api.element.classList.add("is-pinned");
      }
      Nt = -1;
      Pt();
    };
    const Ni = (a) => {
      V = V.includes(a) ? V.filter((l) => l !== a) : [...V, a];
      Gn(R, V);
      Jn();
      if (V.includes(a)) {
        dt(d, true);
        e.flash(`Pinned to the top of ${c.title}.`);
      }
    };
    const Je = new Map(
      x.map((a) => {
        const l = document.createElement("span");
        l.className = "panel-badge";
        const h = a.element.querySelector(":scope > .tp-fldv_b");
        if (h != null) {
          h.insertBefore(l, h.querySelector(".tp-fldv_m"));
        }
        return [a, l];
      }),
    );
    const Xn = new Map(
      x.map((a) => [a, Y.filter((l) => a.element.contains(l.api.element))]),
    );
    const Xt = t.children.filter(Mt);
    const Qn = (a) => {
      var h;
      var b;
      const l = new Map();
      for (const v of Xn.get(a)) {
        if (v.changed) {
          l.set(v.key, v);
        }
      }
      for (const v of l.values()) {
        v.set(v.base());
      }
      this.hold(() => t.refresh());
      if ((h = s.applied) != null) {
        h.call(s);
      }
      if ((b = s.onChange) != null) {
        b.call(s);
      }
      Pt();
      e.flash(
        `${a.title}: ${l.size} setting${l.size === 1 ? "" : "s"} back to the default.`,
      );
    };
    for (const a of Xt) {
      if (a === d) {
        continue;
      }
      const l = Je.get(a);
      const h = document.createElement("span");
      h.className = "panel-section-reset";
      h.setAttribute("role", "button");
      h.tabIndex = 0;
      h.title = `Put ${a.title}’s changes back to the defaults`;
      h.setAttribute("aria-label", h.title);
      h.innerHTML = N("reset");
      const b = (v) => {
        v.stopPropagation();
        v.preventDefault();
        Qn(a);
      };
      h.addEventListener("click", b);
      h.addEventListener("keydown", (v) => {
        if (v.key === "Enter" || v.key === " ") {
          b(v);
        }
      });
      l.after(h);
    }
    for (const a of x) {
      if (
        a.children.some((l) =>
          l.element.querySelector(":scope > .panel-stepper"),
        )
      ) {
        a.element.classList.add("is-steppers");
      }
    }
    let Nt = -1;
    const Pt = () => {
      const a = new Set();
      for (const l of [...Y, ...Rt]) {
        const h = tt(l);
        if (h !== l.changed) {
          l.changed = h;
          l.api.element.classList.toggle("is-changed", h);
        }
        if (h) {
          a.add(l.key);
        }
      }
      for (const [l, h] of Je) {
        const b = new Set(
          Xn.get(l)
            .filter((g) => g.changed)
            .map((g) => g.key),
        );
        const v = b.size ? `${b.size}` : "";
        if (h.textContent !== v) {
          h.textContent = v;
          h.title = `${b.size} changed from the defaults`;
        }
      }
      for (const { id: l } of i) {
        e.setTabInfo(l, {
          changed: Y.some((h) => h.changed && p(O(h.api.element)) === l),
        });
      }
      if (a.size !== Nt) {
        Nt = a.size;
        Zn.querySelector("span").textContent = `${Nt}`;
        Zn.classList.toggle("has-changes", Nt > 0);
        e.setChanged(Nt);
        if (P.changedOnly) {
          Ee();
        }
      }
      if (It) {
        ee(It);
      }
      en();
    };
    this.update = Pt;
    e.chips.innerHTML = `
      <button type="button" class="panel__chip" data-act="changed" aria-pressed="false"
        title="Show only the settings changed from the defaults, in every tab">Changed <span>0</span></button>
      <button type="button" class="panel__chip" data-act="linked" aria-pressed="false" hidden
        title="Show only the settings this link sets (?filter=true)">Link <span>0</span></button>`;
    const Zn = e.chips.querySelector('[data-act="changed"]');
    const Qt = e.chips.querySelector('[data-act="linked"]');
    const Ce = new Set(
      Y.map((a) => a.key).filter((a) => {
        var l;
        return ((l = s.linked) == null ? undefined : l.call(s, a)) ?? false;
      }),
    );
    const Xe = !!s.linkedOnly && Ce.size > 0;
    Qt.hidden = Ce.size === 0;
    Qt.querySelector("span").textContent = `${Ce.size}`;
    Qt.setAttribute("aria-pressed", `${Xe}`);
    const P = {
      query: "",
      changedOnly: false,
      linkedOnly: Xe,
      kind: "all",
      phone: false,
    };
    const ji = (a) => {
      Wn = a;
      Yn();
      if (P.query) {
        Ee();
      }
      if (It) {
        ee(It);
      }
    };
    if (s.docs) {
      s.docs().then(ji);
    }
    Yn();
    let jt = null;
    const ke = [t, ...x];
    const Pe = new Map();
    const Ii = (a) => {
      const l = document.createElement("span");
      const h = document.createElement("button");
      h.type = "button";
      h.className = "panel__note-clear";
      h.dataset.act = "clear-filters";
      h.textContent = "Clear";
      l.append(a, " ", h);
      return l;
    };
    const Et = (a, l) => a.element.classList.toggle("is-filtered", l);
    const Ee = () => {
      const a = P.query.toLowerCase().split(/\s+/).filter(Boolean);
      const l =
        a.length > 0 ||
        P.changedOnly ||
        P.linkedOnly ||
        P.kind !== "all" ||
        P.phone;
      if (l && !jt) {
        jt = new Map(ke.map((_) => [_, _.expanded]));
        m.pause(true);
      }
      const h = new Set(Y.filter((_) => _.changed).map((_) => _.api));
      const b = new Map(Y.map((_) => [_.api, _]));
      const v = new Map(i.map((_) => [_.id, 0]));
      Pe.clear();
      const g = (_, F, U, Ft) => {
        let ft = false;
        const et = [];
        for (const z of _.children) {
          if (Mt(z)) {
            if (z === d) {
              continue;
            }
            const gt =
              g(z, `${F} ${z.title ?? ""}`.toLowerCase(), U, Ft) && !z.hidden;
            Et(z, l && !gt);
            if (l && gt) {
              dt(z, true, false);
            }
            ft ||= gt;
            continue;
          }
          const rs = z.element;
          const ct = b.get(z);
          const os = z.label ?? z.title ?? rs.textContent ?? "";
          if (!os.trim()) {
            et.push(z);
            continue;
          }
          const as =
            `${F} ${os} ${(ct == null ? undefined : ct.key) ?? ""}`.toLowerCase();
          const Gi = ct ? Ye(ct).toLowerCase() : "";
          const ls = a.every((gt) => as.includes(gt));
          const cs =
            !ls &&
            a.length > 0 &&
            a.every((gt) => as.includes(gt) || Gi.includes(gt));
          const Te =
            !l ||
            ((ls || cs) &&
              (!P.changedOnly || h.has(z)) &&
              (!P.linkedOnly || (!!ct && Ce.has(ct.key))) &&
              (P.kind === "all" || Sc(z) === P.kind) &&
              (!P.phone || (!!ct && ct.mobile !== undefined)));
          Et(z, !Te);
          rs.classList.toggle("is-weak", l && Te && cs);
          if (l && Te && !z.hidden) {
            v.set(U, v.get(U) + 1);
            Pe.set(Ft, (Pe.get(Ft) ?? 0) + 1);
          }
          ft ||= Te && !z.hidden;
        }
        for (const z of et) {
          Et(z, l && !ft);
        }
        return ft;
      };
      let C = false;
      for (const _ of t.children) {
        if (u.has(_)) {
          continue;
        }
        if (_ === d) {
          Et(_, l);
          continue;
        }
        const F = p(_);
        if (!Mt(_)) {
          Et(_, false);
          continue;
        }
        const U = g(_, (_.title ?? "").toLowerCase(), F, _) && !_.hidden;
        Et(_, l && !U);
        if (l && U) {
          dt(_, true, false);
        }
        C ||= U;
      }
      for (const [_, F] of u) {
        Et(_, !l || v.get(F) === 0 || (H !== null && p(H) !== F));
      }
      for (const { id: _ } of i) {
        e.setTabInfo(_, {
          count: l ? v.get(_) : null,
        });
      }
      e.setAll(l);
      const k = [...v.values()].reduce((_, F) => _ + F, 0);
      const I = l
        ? C
          ? `${k} found${a.length && P.changedOnly ? " among the changed" : ""}`
          : a.length
            ? `Nothing matches “${P.query.trim()}”${P.changedOnly ? " among the changed settings" : ""}.`
            : P.changedOnly
              ? "Nothing’s changed from the defaults."
              : P.linkedOnly
                ? "None of the link’s settings are in the panel."
                : "Nothing’s left by the filters."
        : "";
      e.setNote(l ? Ii(I) : "");
      en();
      if (!l && jt) {
        for (const [_, F] of jt) {
          dt(_, F, false);
        }
        jt = null;
        m.pause(false);
      }
      Ze();
    };
    const { search: Vt } = e;
    const Fi = e.root.querySelector('[data-act="clear"]');
    const Zt = () => {
      if (H) {
        H = null;
        te();
      }
      Ee();
    };
    const Ve = (a) => {
      Vt.value = a;
      Fi.hidden = !a;
      P.query = a;
      Zt();
    };
    Vt.addEventListener("input", () => Ve(Vt.value));
    Vt.addEventListener("keydown", (a) => {
      if (a.key === "Escape") {
        if (Vt.value) {
          Ve("");
        } else {
          Vt.blur();
        }
        a.preventDefault();
        a.stopPropagation();
      } else if (a.key === "Enter" || a.key === "ArrowDown") {
        const l = [
          ...t.element.querySelectorAll(
            "input, select, .tp-btnv_b, .tp-sldv_t, .panel-part button",
          ),
        ].find((h) => h.offsetParent !== null && !h.closest(".is-filtered"));
        if (l != null) {
          l.focus();
        }
        a.preventDefault();
      }
    });
    const Qe = () => window.setTimeout(() => ke.forEach(Re), 400);
    const ts = () =>
      x.filter((a) => {
        const l = O(a.element);
        return (
          l !== undefined &&
          !l.hidden &&
          !a.element.closest(".is-filtered") &&
          (jt !== null || p(l) === e.tab)
        );
      });
    const Se = e.root.querySelector('[data-act="fold-all"]');
    const Ze = () => {
      const a = ts().every((h) => h.expanded);
      const l = a ? "Fold every section shown" : "Open every section shown";
      if (Se.title !== l) {
        Se.innerHTML = N(a ? "collapse" : "expand");
        Se.title = l;
        Se.setAttribute("aria-label", l);
      }
    };
    const zi = x
      .filter((a) => a.children.some(Mt))
      .map((a) => {
        const l = wn(a);
        const h = () => a.expanded && l.every((k) => k.expanded);
        const b = a.element.querySelector(":scope > .tp-fldv_b");
        const v = document.createElement("span");
        v.className = "panel-fold-all";
        v.setAttribute("role", "button");
        v.tabIndex = 0;
        const g = () => {
          const k = h();
          v.innerHTML = N(k ? "collapse" : "expand");
          v.title = k
            ? "Fold its subsections (or alt-click the heading)"
            : "Open it all (or alt-click the heading)";
          v.setAttribute("aria-label", v.title);
        };
        const C = (k) => {
          k.stopPropagation();
          k.preventDefault();
          const I = !h();
          dt(a, true);
          for (const _ of l) {
            dt(_, I);
          }
          Qe();
          g();
        };
        v.addEventListener("click", C);
        v.addEventListener("keydown", (k) => {
          if (k.key === "Enter" || k.key === " ") {
            C(k);
          }
        });
        b.insertBefore(v, b.querySelector(".tp-fldv_m"));
        b.addEventListener("click", (k) => {
          if (k.altKey) {
            for (const I of l) {
              dt(I, a.expanded);
            }
            Qe();
          }
        });
        return g;
      });
    const tn = () => {
      zi.forEach((a) => a());
      Ze();
    };
    for (const a of x) {
      a.on("fold", tn);
    }
    e.on("tab", Ze);
    let H = null;
    const te = () => {
      for (const a of Xt) {
        a.element.classList.toggle("is-scoped-out", H !== null && a !== H);
      }
      en();
    };
    const Ki = e.side;
    const es = new Map();
    const ns = new Map();
    {
      const a = document.createElement("div");
      a.className = "panel-side__sections";
      for (const { id: b, title: v } of i) {
        const g = document.createElement("div");
        g.className = "panel-side__group";
        const C = document.createElement("button");
        C.type = "button";
        C.className = "panel-side__tab";
        C.dataset.act = "side-tab";
        C.dataset.tab = b;
        C.textContent = v;
        C.title = `All of ${v}`;
        g.append(C);
        ns.set(b, C);
        let k = false;
        Xt.forEach((I, _) => {
          if (p(I) !== b) {
            return;
          }
          k ||= I !== d;
          const F = document.createElement("div");
          F.className = "panel-side__item";
          const U = document.createElement("button");
          U.type = "button";
          U.className = "panel-side__pick";
          U.dataset.act = "side-section";
          U.dataset.index = `${_}`;
          U.title = `Only ${I.title} (again: all of ${v})`;
          const Ft = document.createElement("span");
          Ft.textContent = o(I.title ?? "");
          const ft = document.createElement("span");
          ft.className = "panel-side__count";
          U.append(Ft, ft);
          const et = document.createElement("button");
          et.type = "button";
          et.className = "panel-side__reset";
          et.dataset.act = "side-reset";
          et.dataset.index = `${_}`;
          et.title = `Put ${I.title}’s changes back to the defaults`;
          et.setAttribute("aria-label", et.title);
          et.innerHTML = N("reset");
          F.append(U, et);
          g.append(F);
          es.set(I, {
            item: F,
            count: ft,
          });
        });
        g.hidden = !k;
        a.append(g);
      }
      const l = Y.some((b) => b.mobile !== undefined);
      const h = document.createElement("div");
      h.className = "panel-side__filters";
      h.innerHTML = `
        <div class="panel-side__label">${N("filter")}Show</div>
        <div class="panel-side__kinds" role="radiogroup" aria-label="Kind of setting">
          ${Vc.map(([b, v]) => `<button type="button" role="radio" data-act="kind" data-kind="${b}">${v}</button>`).join("")}
        </div>
        <button type="button" class="panel-side__toggle" data-act="changed" aria-pressed="false">
          <span class="panel-side__switch"></span>Changed from the defaults</button>
        ${
          l
            ? `<button type="button" class="panel-side__toggle" data-act="phone" aria-pressed="false"
          title="Settings whose default is different on phones and tablets">
          <span class="panel-side__switch"></span>Different on phones</button>`
            : ""
        }
        <p class="panel-side__hint">The search looks in names, link keys and
          descriptions. Pick a section to see it alone.</p>`;
      Ki.append(a, h);
    }
    function en() {
      var l;
      const a = e.showingAll;
      for (const [h, { item: b, count: v }] of es) {
        const g = ((l = Je.get(h)) == null ? undefined : l.textContent) ?? "";
        const C = Pe.get(h) ?? 0;
        const k = a ? `${C}` : g;
        if (v.textContent !== k) {
          v.textContent = k;
        }
        v.classList.toggle("is-changes", !a && !!g);
        b.classList.toggle("is-empty", a && C === 0);
        b.classList.toggle("has-changes", !!g);
        b.classList.toggle("is-current", h === H);
        b.hidden = h.hidden;
        b.querySelector(".panel-side__pick").setAttribute(
          "aria-current",
          `${h === H}`,
        );
      }
      for (const [h, b] of ns) {
        b.setAttribute("aria-current", `${!a && H === null && h === e.tab}`);
      }
      for (const h of e.root.querySelectorAll('[data-act="changed"]')) {
        h.setAttribute("aria-pressed", `${P.changedOnly}`);
      }
      for (const h of e.root.querySelectorAll('[data-act="phone"]')) {
        h.setAttribute("aria-pressed", `${P.phone}`);
      }
      for (const h of e.root.querySelectorAll('[data-act="kind"]')) {
        h.setAttribute("aria-checked", `${h.dataset.kind === P.kind}`);
      }
    }
    e.on("tab", (a) => {
      if (H && p(H) !== a) {
        H = null;
      }
      te();
    });
    let It = null;
    let Le = 0;
    const ee = (a) => {
      It = a;
      if (!a || e.state === "wide") {
        return e.showInspected(null);
      }
      e.showInspected({
        title: it(a),
        where: a.where,
        doc: Ye(a),
        code: r(a.key),
        now: L(a, a.get()),
        base: L(a, a.base()),
        changed: a.changed,
      });
    };
    const ss = (a) => {
      const l = a instanceof Element ? a.closest(".tp-lblv") : null;
      if (l) {
        return f.get(l) ?? null;
      } else {
        return null;
      }
    };
    e.body.addEventListener("pointerover", (a) => {
      clearTimeout(Le);
      const l = ss(a.target);
      if (l && l !== It) {
        ee(l);
      }
    });
    e.body.addEventListener("focusin", (a) => {
      const l = ss(a.target);
      if (l) {
        ee(l);
      }
    });
    e.body.addEventListener("pointerleave", () => {
      clearTimeout(Le);
      Le = window.setTimeout(() => {
        if (!e.body.contains(document.activeElement)) {
          ee(null);
        }
      }, 600);
    });
    this.disposers.push(() => clearTimeout(Le));
    let Me = 0;
    const Ae = e.root.querySelector('[data-act="reset"]');
    const nn = () => {
      clearTimeout(Me);
      Me = 0;
      Ae.classList.remove("is-armed");
      Ae.querySelector("span").textContent = "Reset all";
    };
    this.disposers.push(nn);
    const qi = () => {
      var a;
      var l;
      if (s.reset) {
        s.reset();
      } else {
        const h = new Map(Y.map((b) => [b.key, b]));
        for (const b of h.values()) {
          b.set(b.base());
        }
        this.hold(() => t.refresh());
        if ((a = s.applied) != null) {
          a.call(s);
        }
        if ((l = s.onChange) != null) {
          l.call(s);
        }
      }
      Pt();
    };
    const Ui = () => {
      if (s.exportChanges) {
        return s.exportChanges();
      }
      const a = {};
      for (const l of Y) {
        if (l.exported !== false && tt(l)) {
          a[l.key] = ne(l.get());
        }
      }
      return a;
    };
    const is = async (a, l, h) => {
      try {
        await navigator.clipboard.writeText(a);
        e.flash(l);
      } catch {
        console.log(a);
        e.flash(h);
      }
    };
    e.root.addEventListener("click", (a) => {
      var h;
      var b;
      const l = a.target.closest("[data-act]");
      switch (l == null ? undefined : l.dataset.act) {
        case "clear":
          a.preventDefault();
          Ve("");
          Vt.focus();
          break;
        case "fold-all": {
          const v = ts();
          const g = !v.every((C) => C.expanded);
          for (const C of v) {
            dt(C, g);
          }
          Qe();
          tn();
          break;
        }
        case "changed":
          P.changedOnly = !P.changedOnly;
          Zt();
          break;
        case "phone":
          P.phone = !P.phone;
          Zt();
          break;
        case "kind":
          P.kind = l.dataset.kind ?? "all";
          Zt();
          break;
        case "clear-filters":
          P.changedOnly = false;
          P.linkedOnly = false;
          P.kind = "all";
          P.phone = false;
          Qt.setAttribute("aria-pressed", "false");
          Ve("");
          break;
        case "side-tab":
          H = null;
          e.setTab(l.dataset.tab);
          te();
          break;
        case "side-section": {
          const v = Xt[Number(l.dataset.index)];
          H = H === v ? null : v;
          e.setTab(p(v));
          dt(v, true);
          te();
          e.body.scrollTop = 0;
          break;
        }
        case "side-reset":
          Qn(Xt[Number(l.dataset.index)]);
          break;
        case "linked": {
          P.linkedOnly = !P.linkedOnly;
          Qt.setAttribute("aria-pressed", `${P.linkedOnly}`);
          Zt();
          break;
        }
        case "export": {
          const v = Ui();
          const g = Object.keys(v).length;
          if (!g) {
            e.flash("Nothing’s changed from the defaults.");
            break;
          }
          const C = `${g} changed setting${g === 1 ? "" : "s"}`;
          is(
            `${JSON.stringify(v, null, 2)}
`,
            `Copied ${C} (JSON).`,
            `Couldn’t copy: the ${C} are in the console.`,
          );
          break;
        }
        case "link": {
          const v =
            ((h = s.link) == null ? undefined : h.call(s)) ??
            this.changesLink();
          is(v, "Link copied.", "Couldn’t copy: the link’s in the console.");
          break;
        }
        case "shot":
          if ((b = s.screenshot) != null) {
            b.call(s);
          }
          e.flash("Screenshot saved.");
          break;
        case "reset":
          if (!Me) {
            Ae.classList.add("is-armed");
            Ae.querySelector("span").textContent = "Click to confirm";
            Me = window.setTimeout(nn, 3000);
            break;
          }
          nn();
          qi();
          e.flash("Every setting is back to its default.");
          break;
        case "hide":
          e.close();
          break;
      }
    });
    let Oe = 0;
    t.on("change", (a) => {
      const l = f.get(a.target.element);
      if (l) {
        for (const h of [...Y, ...Rt]) {
          if (h.key === l.key && h !== l) {
            this.hold(() => h.api.refresh());
          }
        }
      }
      Oe ||= requestAnimationFrame(() => {
        Oe = 0;
        Pt();
      });
    });
    const Hi = window.setInterval(() => {
      if (e.state === "panel" || e.state === "wide") {
        Pt();
      }
    }, 500);
    this.disposers.push(() => {
      cancelAnimationFrame(Oe);
      clearInterval(Hi);
    });
    Jn();
    if (Xe) {
      Ee();
    }
    tn();
    e.show();
    ke.forEach(Re);
    e.on("state", (a) => {
      if (a === "panel" || a === "wide") {
        ke.forEach(Re);
      }
      if (a !== "wide" && H) {
        H = null;
        te();
      }
    });
  }
  arrange(t) {
    const { pane: e } = this;
    const s = this.shell.tabList;
    const i = e.children.filter(Mt);
    const r = (u) => {
      var m;
      return (
        this.tabOfSection.get(u) ??
        ((m = s.find(({ sections: x }) =>
          x == null
            ? undefined
            : x.some((D) => {
                var O;
                if ((O = u.title) == null) {
                  return undefined;
                } else {
                  return O.startsWith(D);
                }
              }),
        )) == null
          ? undefined
          : m.id) ??
        s[0].id
      );
    };
    const o = (u) => {
      var O;
      const m = r(u);
      const x = s.findIndex(({ id: L }) => L === m);
      if (u === t) {
        return x * 1000 - 1;
      }
      const D =
        ((O = s[x].sections) == null
          ? undefined
          : O.findIndex((L) => {
              var tt;
              if ((tt = u.title) == null) {
                return undefined;
              } else {
                return tt.startsWith(L);
              }
            })) ?? -1;
      return x * 1000 + (D < 0 ? 999 : D);
    };
    const c = [...i].sort((u, m) => o(u) - o(m));
    for (const u of c) {
      e.remove(u);
      e.add(u);
    }
    const d = new Map();
    for (const u of c) {
      const m = r(u);
      d.set(u, m);
      u.element.dataset.tab = m;
    }
    const p = new Map();
    for (const { id: u, title: m } of s) {
      const x = c.find((L) => d.get(L) === u);
      if (!x) {
        continue;
      }
      const D = e.addBlade({
        view: "separator",
        index: e.children.indexOf(x),
      });
      const O = document.createElement("div");
      O.className = "panel-group";
      O.textContent = m;
      D.element.replaceChildren(O);
      D.element.classList.add("panel-group-blade", "is-filtered");
      p.set(D, u);
    }
    return {
      tabOf: (u) => (u && (d.get(u) ?? p.get(u))) || s[0].id,
      headings: p,
    };
  }
  dispose() {
    for (const t of this.disposers) {
      t();
    }
    this.disposers = [];
    this.pane.dispose();
    this.shell.dispose();
  }
}
function Ac() {
  const n = document.querySelector(".demo__top");
  const t = n == null ? undefined : n.getBoundingClientRect();
  if (!t || !t.width) {
    return {
      top: 12,
      right: 12,
    };
  } else {
    return {
      top: t.top,
      right: window.innerWidth - t.right,
    };
  }
}
const $c = () => (window.innerWidth < 900 ? "closed" : "folded");
function Bc(n) {
  return new Mc({
    anchor: Ac,
    ...n,
  });
}
export { Bc as d, $c as f };
