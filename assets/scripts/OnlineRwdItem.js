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
var l = n("GameRun");
var c = cc._decorator;
var d = c.ccclass;
var u = c.property;
var h = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndUnlock = null;
    e.ndLocked = null;
    e.btnGet = null;
    e.ndGot = null;
    e.ndCanGet = null;
    e._index = 0;
    e._clickCB = null;
    e._state = 0;
    return e;
  }
  s(e, t);
  e.prototype.setInfo = function (t, e) {
    this._index = t;
    this._clickCB = e;
  };
  e.prototype.setState = function (t) {
    var e = this.btnGet.node.getChildByName("btn_get").getComponent(cc.Sprite);
    this._state = t;
    this.ndUnlock.active = t == 1 || t == 2;
    this.ndLocked.active = t == 0;
    this.ndCanGet.active = t == 1;
    this.btnGet.node.active = t == 0 || t == 1;
    this.btnGet.interactable = t == 1;
    e.setMaterial(0, t == 1 ? cc.Material.getBuiltinMaterial("2d-sprite") : cc.Material.getBuiltinMaterial("2d-gray-sprite"));
    this.ndGot.active = t == 2;
  };
  e.prototype.isState = function () {
    return this._state;
  };
  e.prototype.onClick_get = function () {
    if (this._clickCB) {
      this._clickCB(this._index);
    }
    l.default.playEFM("ef_ui_claim");
  };
  r([u(cc.Node)], e.prototype, "ndUnlock", undefined);
  r([u(cc.Node)], e.prototype, "ndLocked", undefined);
  r([u(cc.Button)], e.prototype, "btnGet", undefined);
  r([u(cc.Node)], e.prototype, "ndGot", undefined);
  r([u(cc.Node)], e.prototype, "ndCanGet", undefined);
  return r([d], e);
}(cc.Component);
a.default = h;