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
    e.armShow = null;
    e._state = 0;
    e.ndOre = null;
    e.ndCar = null;
    return e;
  }
  a(e, t);
  e.prototype.onLoad = function () {
    this._state = 0;
    this.ndOre.opacity = 0;
  };
  e.prototype.setState = function (t) {
    var e = this;
    if (this._state != t) {
      var i = this._state;
      this._state = t;
      if (t == 0) {
        if (i == 1) {
          this.setState(2);
          return true;
        }
        this.ndOre.opacity = 0;
      } else if (t == 1) {
        this.ndOre.opacity = 255;
      } else if (t == 2) {
        this.armShow.once(dragonBones.EventObject.COMPLETE, function () {
          e.setState(0);
        });
      }
      return false;
    }
  };
  s([c(dragonBones.ArmatureDisplay)], e.prototype, "armShow", undefined);
  s([c(cc.Node)], e.prototype, "ndCar", undefined);
  s([c(cc.Node)], e.prototype, "ndOre", undefined);
  return s([l], e);
}(cc.Component);
n.default = d;