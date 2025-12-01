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
var c = n("Tools");
var d = n("NavigateItem");
var u = n("UIPop");
var h = cc._decorator;
var f = h.ccclass;
var _ = h.property;
var p = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.items_nvgt = [];
    return e;
  }
  s(e, t);
  e.prototype.onEnable = function () {
    for (var t = [], e = l.default.getMoreGameCnt(), i = this.items_nvgt.length; i >= e;) {
      for (var o = 0; o < e; o++) {
        t.push(o);
      }
      i -= e;
    }
    if (i > 0) {
      var n = [];
      for (o = 0; o < e; o++) {
        n.push(o);
      }
      for (o = 0; o < i; o++) {
        var a = c.default.randomRangeInt(0, n.length);
        t.push(n[a]);
        n.splice(a, 1);
      }
    }
    for (o = 0; o < this.items_nvgt.length; o++) {
      this.items_nvgt[o].setIndex(t[o], this.onItemClicked);
    }
    this.setTouchStop(false);
  };
  e.prototype.onDisable = function () {};
  e.prototype.onClick_close = function () {
    this.setTouchStop(true);
    this.setClose(0);
  };
  e.prototype.onItemClicked = function () {};
  r([_([d.default])], e.prototype, "items_nvgt", undefined);
  return r([f], e);
}(u.default);
a.default = p;