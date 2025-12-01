var o;
var n = require;
var a = exports;
o = function (t, e) {
  return (o = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function (t, e) {
    t.__proto__ = e;
  } || function (t, e) {
    for (var i in e) {
      if (e.hasOwnProperty(i)) {
        t[i] = e[i];
      }
    }
  })(t, e);
};
var s = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var r = function (t, e, i, o) {
  var n;
  var a = arguments.length;
  var s = a < 3 ? e : o === null ? o = Object.getOwnPropertyDescriptor(e, i) : o;
  if ((typeof Reflect == "undefined" ? "undefined" : typeof Reflect) == "object" && typeof Reflect.decorate == "function") {
    s = Reflect.decorate(t, e, i, o);
  } else {
    for (var r = t.length - 1; r >= 0; r--) {
      if (n = t[r]) {
        s = (a < 3 ? n(s) : a > 3 ? n(e, i, s) : n(e, i)) || s;
      }
    }
  }
  if (a > 3 && s) {
    Object.defineProperty(e, i, s);
  }
  return s;
};
Object.defineProperty(a, "__esModule", {
  value: true
});
var l = n("DSave");
var c = n("GameRun");
var d = cc._decorator;
var u = d.ccclass;
var h = d.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.btnLv = null;
    e.ndLocked = null;
    e.ndNormal = null;
    e.ndSelected = null;
    e.lbLv = null;
    e._lvIdx = 0;
    e._clickCB = null;
    return e;
  }
  s(e, t);
  e.prototype.setShow = function (t, e) {
    this._lvIdx = t;
    this._clickCB = e;
    this.lbLv.string = "" + (this._lvIdx + 1);
    this.refreshShow();
  };
  e.prototype.refreshShow = function () {
    var t = l.DSnake.getHoleLvPassed();
    this.ndLocked.active = this._lvIdx > t;
    this.ndNormal.active = this._lvIdx <= t;
    this.ndSelected.active = false;
    this.btnLv.interactable = !this.isLocked();
  };
  e.prototype.isLocked = function () {
    return this.ndLocked.active;
  };
  e.prototype.isSelected = function () {
    return this.ndSelected.active;
  };
  e.prototype.setSelected = function (t) {
    this.ndSelected.active = t;
    this.ndNormal.active = !t;
  };
  e.prototype.onClick_lv = function () {
    if (this._clickCB) {
      this._clickCB(this._lvIdx);
    }
    c.default.playEFM("ef_ui_button");
  };
  r([h(cc.Button)], e.prototype, "btnLv", undefined);
  r([h(cc.Node)], e.prototype, "ndLocked", undefined);
  r([h(cc.Node)], e.prototype, "ndNormal", undefined);
  r([h(cc.Node)], e.prototype, "ndSelected", undefined);
  r([h(cc.Label)], e.prototype, "lbLv", undefined);
  return r([u], e);
}(cc.Component);
a.default = f;