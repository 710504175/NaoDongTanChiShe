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
var c = n("NavigateIcon");
var d = cc._decorator;
var u = d.ccclass;
var h = d.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.icons = [];
    e._timer = 0;
    e._eventName = "";
    return e;
  }
  s(e, t);
  e.prototype.onLoad = function () {
    for (var t = l.default.getMoreGameCnt(), e = 0; e < this.icons.length; e++) {
      var i = e % t;
      this.icons[e].setIndex(i, false);
    }
  };
  e.prototype.onEnable = function () {
    this._timer = 0;
  };
  e.prototype.setShow = function (t, e) {
    if (e === undefined) {
      e = "";
    }
    return false;
  };
  e.prototype.update = function (t) {
    this._timer += t;
    if (this._timer > 5) {
      this._timer = 0;
      for (var e = l.default.getMoreGameCnt(), i = 0; i < this.icons.length; i++) {
        var o = (this.icons[i]._index + this.icons.length) % e;
        this.icons[i].setIndex(o, true);
      }
    }
  };
  e.prototype.sendEvent = function () {
    this._eventName;
  };
  r([h([c.default])], e.prototype, "icons", undefined);
  return r([u], e);
}(cc.Component);
a.default = f;