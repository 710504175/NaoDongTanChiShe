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
    return t !== null && t.apply(this, arguments) || this;
  }
  s(e, t);
  e.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
    this.setState(d.InsectState.Run, 0);
    this._index = 1;
  };
  e.prototype.update2 = function (t, e) {
    this.updateAngle(t);
    this._timer -= t;
    if (this._state == d.InsectState.Run) {
      this.updateMove(e);
    } else if (this._state == d.InsectState.Repel) {
      this.updateRepel(e);
      if (this._timer <= 0) {
        this.setState(d.InsectState.Run, 0);
      }
    }
  };
  e.prototype.updateAngle = function (t) {
    this.node.angle = c.default.adjustAngle(this.node.angle + this._mAA, false);
    this._mAAT -= t;
    if (this._mAAT <= 0) {
      this._mAAT = c.default.randomRange(2, 4);
      this._mAA = c.default.randomRange(-1, 1);
    }
  };
  e.prototype.setState = function (e, i) {
    var o = this;
    t.prototype.setState.call(this, e, i);
    switch (this._state) {
      case d.InsectState.Run:
        this.armShow2.setAnimation(0, "run", true);
        this.setMV(1.5);
        break;
      case d.InsectState.Repel:
        break;
      case d.InsectState.Die:
        this.armShow2.setAnimation(0, "die", true);
        this.armShow2.setCompleteListener(function () {
          o.setState(d.InsectState.Over, 0);
        });
        l.default.playEFM("ef_zhizhu_die");
    }
  };
  e.prototype.getRadius = function () {
    return 50 * this.node.scaleX;
  };
  e.prototype.getLootType = function () {
    return 1;
  };
  return r([h], e);
}(d.default);
a.default = f;