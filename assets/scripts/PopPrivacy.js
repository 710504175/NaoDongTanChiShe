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
var l = n("UIPop");
var c = cc._decorator;
var d = c.ccclass;
c.property;
var u = function (t) {
  function e() {
    return t !== null && t.apply(this, arguments) || this;
  }
  s(e, t);
  e.prototype.onEnable = function () {
    this.setTouchStop(false);
  };
  e.prototype.onDisable = function () {};
  e.prototype.onClick_no = function () {
    this.setTouchStop(true);
    this.setClose(1);
  };
  e.prototype.onClick_yes = function () {
    this.setTouchStop(true);
    this.setClose(0);
  };
  e.prototype.onClick_close = function () {
    this.setTouchStop(true);
    this.setClose(0);
  };
  return r([d], e);
}(l.default);
a.default = u;