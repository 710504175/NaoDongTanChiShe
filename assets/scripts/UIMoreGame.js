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
    e.ndIcons = [];
    e._index = 0;
    e._timer = 0;
    return e;
  }
  a(e, t);
  e.prototype.onEnable = function () {
    this._timer = 0;
    for (var t = 0; t < this.ndIcons.length; t++) {
      this.ndIcons[t].active = t == this._index;
      if (this.ndIcons[t].active) {
        this.ndIcons[t].setPosition(0, 0);
      }
    }
  };
  e.prototype.update = function (t) {
    var e = this;
    if (this._timer >= 0 && (this._timer += t, this._timer > 3)) {
      this._timer = -1;
      var i = Math.floor((this._index + 1) % this.ndIcons.length);
      var o = this.ndIcons[this._index];
      var n = this.ndIcons[i];
      this._index = i;
      cc.tween(o).to(0.5, {
        y: -130
      }).call(function () {
        o.active = false;
      }).start();
      n.active = true;
      n.setPosition(0, 130);
      cc.tween(n).to(0.5, {
        y: 0
      }).call(function () {
        e._timer = 0;
      }).start();
    }
  };
  e.prototype.onClick_more = function () {};
  s([c([cc.Node])], e.prototype, "ndIcons", undefined);
  return s([l], e);
}(cc.Component);
n.default = d;