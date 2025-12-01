var o;
var n = exports;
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
var a = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var s = function (t, e, i, o) {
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
Object.defineProperty(n, "__esModule", {
  value: true
});
var r = cc._decorator;
var l = r.ccclass;
var c = r.property;
var d = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndShows = [];
    return e;
  }
  a(e, t);
  e.prototype.setShow = function (t) {
    for (var e = 0; e < this.ndShows.length; e++) {
      this.ndShows[e].active = t == e;
    }
  };
  s([c([cc.Node])], e.prototype, "ndShows", undefined);
  return s([l], e);
}(cc.Component);
n.default = d;