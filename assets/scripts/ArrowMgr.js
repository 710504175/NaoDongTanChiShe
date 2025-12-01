require("./Utils");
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
var l = n("UIMgr");
var c = n("BossArrow");
var d = cc._decorator;
var u = d.ccclass;
d.property;
var h = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.gameCtrl = null;
    e.holeMgr;
    e._arrows = [];
    return e;
  }
  s(e, t);
  e.prototype.initMgr = function (t, e) {
    this.gameCtrl = t;
    this.holeMgr = e;
    this._arrows = [];
    this.node.removeAllChildren();
    cc.game.on("addArrow", this.addBossArrow, this);
    for (var i = this.holeMgr._holes.length, o = 0; o < i; o++) {
      this.addBossArrow(this.holeMgr._holes[o]);
    }
  };
  e.prototype.freeMgr = function () {
    this._arrows = [];
    this.node.removeAllChildren();
  };
  e.prototype.updateMgr = function () {
    if (this._arrows.length < this.holeMgr._holes.length) {
      this.addBossArrow(this.holeMgr._holes[this.holeMgr._holes.length - 1], this.gameCtrl);
    }
    if (this._arrows.length > this.holeMgr._holes.length) {
      this._arrows.splice(this._arrows.length - 1, 1);
    }
  };
  e.prototype.addBossArrow = function (t) {
    var e = cc.instantiate(l.default.instance.pfBossArrow);
    this.node.addChild(e, 100);
    var i = e.getComponent(c.default);
    i.init(t, this.gameCtrl);
    this._arrows.push(i);
    return i;
  };
  return r([u], e);
}(cc.Component);
a.default = h;