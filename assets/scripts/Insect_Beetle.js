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
var d = n("Insect");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._flySpaceTime = 0;
    return e;
  }
  s(e, t);
  e.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
    var e = c.default.randomRange(3, 6);
    this._index = c.default.randomRangeInt(0, 6);
    this.setState(d.InsectState.Fly, e);
  };
  e.prototype.update2 = function (t, e) {
    this.updateAngle(t);
    this._timer -= t;
    if (this._state == d.InsectState.Run) {
      this.updateMove(e);
      this._flySpaceTime -= t;
      if (this._flySpaceTime <= 0) {
        var i = c.default.randomRange(3, 6);
        this.setState(d.InsectState.Run_Fly, i);
      }
    } else if (this._state == d.InsectState.Fly) {
      this.updateMove(e);
      if (this._timer <= 0) {
        i = c.default.randomRange(5, 10);
        this.setState(d.InsectState.Fly_Run, i);
      }
    } else if (this._state == d.InsectState.Repel) {
      this.updateRepel(e);
      if (this._timer <= 0) {
        this.setState(d.InsectState.Run, 0);
      }
    }
  };
  e.prototype.setState = function (e, i) {
    var o = this;
    t.prototype.setState.call(this, e, i);
    var n = "" + (this._index + 1);
    switch (e) {
      case d.InsectState.Run:
        this.armShow2.setAnimation(0, "daiji" + n, true);
        break;
      case d.InsectState.Run_Fly:
        o.setState(d.InsectState.Fly, i);
        l.default.playEFM("ef_jiachong_fly");
        break;
      case d.InsectState.Fly:
        this.armShow2.setAnimation(0, "run" + n, true);
        this.setMV(6);
        break;
      case d.InsectState.Fly_Run:
        o.setState(d.InsectState.Run, 0);
        o._flySpaceTime = c.default.randomRange(5, 10);
        this.setMV(2);
        break;
      case d.InsectState.Repel:
        break;
      case d.InsectState.Die:
        this.armShow2.setAnimation(0, "die" + n, false);
        this.armShow2.setCompleteListener(function () {
          o.setState(d.InsectState.Over, 0);
        });
        l.default.playEFM("ef_jiachong_die");
        break;
      case d.InsectState.Over:
    }
  };
  e.prototype.getRadius = function () {
    return 30 * this.node.scaleX;
  };
  e.prototype.getLootType = function () {
    return 0;
  };
  return r([h], e);
}(d.default);
a.default = f;