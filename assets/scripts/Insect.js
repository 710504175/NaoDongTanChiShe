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
a.InsectState = undefined;
var l;
var c = n("Tools");
(function (t) {
  t[t.Run = 0] = "Run";
  t[t.Run_Fly = 1] = "Run_Fly";
  t[t.Fly = 2] = "Fly";
  t[t.Fly_Run = 3] = "Fly_Run";
  t[t.Repel = 4] = "Repel";
  t[t.Die = 5] = "Die";
  t[t.Over = 6] = "Over";
})(l = a.InsectState || (a.InsectState = {}));
var d = cc._decorator;
var u = d.ccclass;
var h = d.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.armShow = null;
    e.armShow2 = null;
    e._index = 0;
    e._hp = 0;
    e._mAA = 0;
    e._mAAT = 0;
    e._repelA = 0;
    e._state = 0;
    e._timer = 0;
    e._mV = 2;
    return e;
  }
  s(e, t);
  e.prototype.onLoad = function () {
    this._hp = 1;
  };
  e.prototype.setIndex = function (t) {
    this._index = t;
  };
  e.prototype.setState = function (t, e) {
    this._state = t;
    this._timer = e;
  };
  e.prototype.update2 = function () {};
  e.prototype.updateAngle = function (t) {
    this.node.angle = c.default.adjustAngle(this.node.angle + this._mAA, false);
    this._mAAT -= t;
    if (this._mAAT <= 0) {
      this._mAAT = c.default.randomRange(2, 5);
      this._mAA = c.default.randomRange(-2, 2);
    }
  };
  e.prototype.updateMove = function (t) {
    var e = c.default.adjustAngle(this.node.angle, false);
    var i = e * Math.PI / 180;
    var o = cc.v2(this._mV, 0).rotate(i);
    var n = this.node.getPosition().add(o);
    var a = e;
    var s = this.getRadius();
    if (n.x < s) {
      n.x = 2 * s - n.x;
      if (a > 90 && a < 270) {
        a = c.default.adjustAngle(180 - a, false);
      }
    } else if (n.x > t.x - s) {
      n.x = 2 * (t.x - s) - n.x;
      if (a < 90 || a > 270) {
        a = c.default.adjustAngle(180 - a, false);
      }
    }
    if (n.y < s) {
      n.y = 2 * s - n.y;
      if (a > 180 && a < 360) {
        a = 360 - a;
      }
    } else if (n.y > t.y - s) {
      n.y = 2 * (t.y - s) - n.y;
      if (a > 0 && a < 180) {
        a = 360 - a;
      }
    }
    this.node.angle = a;
    this.node.setPosition(n);
  };
  e.prototype.updateRepel = function (t) {
    var e = cc.v2(10, 0).rotate(this._repelA);
    var i = this.node.getPosition().add(e);
    var o = this.getRadius();
    if (i.x < o) {
      i.x = o;
    } else if (i.x > t.x - o) {
      i.x = t.x - o;
    }
    if (i.y < o) {
      i.y = o;
    } else if (i.y > t.y - o) {
      i.y = t.y - o;
    }
    this.node.setPosition(i);
  };
  e.prototype.getRadius = function () {
    return 30 * this.node.scaleX;
  };
  e.prototype.isLife = function () {
    return this._state != l.Die && this._state != l.Over;
  };
  e.prototype.isOver = function () {
    return this._state == l.Over;
  };
  e.prototype.getLootType = function () {
    return 0;
  };
  e.prototype.canBeAttacked = function () {
    return this._state == l.Run;
  };
  e.prototype.doHurt = function () {
    this._hp -= 1;
    if (this._hp <= 0) {
      this.armShow2.node.color = cc.Color.WHITE;
      this.setState(l.Die, 0);
    } else {
      cc.tween(this.armShow2.node).to(0.1, {
        color: cc.Color.RED
      }).to(0.1, {
        color: cc.Color.WHITE
      }).start();
    }
  };
  e.prototype.setHp = function (t) {
    this._hp = t > 0 ? t : 0;
  };
  e.prototype.setMV = function (t) {
    this._mV = t;
  };
  r([h(dragonBones.ArmatureDisplay)], e.prototype, "armShow", undefined);
  r([h(sp.Skeleton)], e.prototype, "armShow2", undefined);
  return r([u], e);
}(cc.Component);
a.default = f;