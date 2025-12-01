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
    e.ndUnlock = null;
    e.ndGot = null;
    e.ndGot_mask = null;
    e.armShow = null;
    e._state = 0;
    return e;
  }
  a(e, t);
  e.prototype.setState = function (t) {
    this._state = t;
    if (this.ndUnlock) {
      this.ndUnlock.active = this._state == 1;
    }
    if (this.ndUnlock && this.ndUnlock.getChildByName("day7_bg")) {
      this.ndUnlock.getChildByName("day7_bg").active = this._state == 1;
    }
    if (this.ndUnlock && this.ndUnlock.getChildByName("day7_bg1")) {
      this.ndUnlock.getChildByName("day7_bg1").active = this._state != 1;
    }
    if (this.ndGot) {
      this.ndGot.active = this._state == 2;
    }
    if (this.ndGot_mask) {
      this.ndGot_mask.opacity = this._state == 2 ? 255 : 0;
    }
  };
  e.prototype.doSignAction = function (t) {
    if (this.ndGot) {
      var e = t;
      t = null;
      if (e) {
        e();
        e = null;
      }
      this.ndGot.active = true;
      this.ndGot.setScale(0);
      cc.tween(this.ndGot).to(0.2, {
        scale: 1
      }).start();
      cc.tween(this.ndGot_mask).to(0.2, {
        opacity: 255
      }).start();
    }
  };
  s([c(cc.Node)], e.prototype, "ndUnlock", undefined);
  s([c(cc.Node)], e.prototype, "ndGot", undefined);
  s([c(cc.Node)], e.prototype, "ndGot_mask", undefined);
  s([c(dragonBones.ArmatureDisplay)], e.prototype, "armShow", undefined);
  return s([l], e);
}(cc.Component);
n.default = d;