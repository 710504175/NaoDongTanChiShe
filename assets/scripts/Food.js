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
var l = n("DConfig");
var c = n("DRes");
var d = n("Tools");
var u = l.aw.FoodType;
var h = l.aw.FoodState;
var f = cc._decorator;
var _ = f.ccclass;
var p = f.property;
var g = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.spIcon = null;
    e.armIcon = null;
    e._type = u.Nor;
    e._value = 0;
    e._timer = 0;
    e._state = 0;
    e._stateTime = 0;
    e._stateTimer = 0;
    e._moveInfo = null;
    e._iconType = 0;
    return e;
  }
  s(e, t);
  e.prototype.updateState = function (t, e) {
    this._timer += t;
    var i = this.node.getPosition();
    var o = 1;
    var n = this._stateTimer;
    this._stateTimer += t;
    switch (this._state) {
      case h.Born:
        if (this._moveInfo) {
          var a = this._moveInfo;
          var s = this._stateTimer >= a.time;
          var r = s ? a.time - n : t;
          var l = a.v + a.a * n;
          if ((g = a.v + a.a * (n + r)) <= 0) {
            r = ((g = 0) - a.v) / a.a;
            s = true;
          }
          var c = 0.5 * (l + g) * r;
          var f = i.add(cc.v2(c, c).rotate(a.angle));
          var _ = 180 * a.angle / Math.PI % 360;
          _ = _ < 0 ? _ + 360 : _;
          if (f.x < 15) {
            f.x = 30 - f.x;
            if (_ > 90 && _ < 270) {
              _ = (180 - _ + 360) % 360;
            }
          } else if (f.x > e.x - 15) {
            f.x = 2 * (e.x - 15) - f.x;
            if (_ < 90 || _ > 270) {
              _ = (180 - _ + 360) % 360;
            }
          }
          if (f.y < 15) {
            f.y = 30 - f.y;
            if (_ > 180) {
              _ = (360 - _) % 360;
            }
          } else if (f.y > e.y - 15) {
            f.y = 2 * (e.y - 15) - f.y;
            if (_ < 180) {
              _ = (360 - _) % 360;
            }
          }
          a.angle = _ * Math.PI / 180;
          this.node.setPosition(f);
          if (s) {
            this.setIdle();
          }
        }
        break;
      case h.Idle:
        o = 1 + 0.1 * Math.sin(this._timer * Math.PI * 4);
        break;
      case h.Move:
        if (this._moveInfo) {
          var p = (a = this._moveInfo).target;
          if (!p || !p.isLife()) {
            this._moveInfo = null;
            return void this.setState(h.Idle);
          }
          c = 0.5 * ((l = a.v + a.a * n) + (g = a.v + a.a * this._stateTimer)) * t;
          var g;
          var v = (f = p.getPos_head()).sub(i);
          var y = v.mag();
          if (c <= y && y > 1) {
            f = i.add(v.mul(c / y));
          }
          this.node.setPosition(f);
        }
        break;
      case h.Dead:
        if (this._stateTimer > this._stateTime && !this.isType_ess()) {
          var m = d.default.randomRange(0, e.x);
          var w = d.default.randomRange(0, e.y);
          this.setBorn(u.Nor, cc.v2(m, w));
        }
    }
    this.node.setScale(o);
  };
  e.prototype.setType = function (t) {
    this._type = t;
    this._value = 0;
    if (t == u.Nor || t == u.Ess) {
      this.spIcon.node.active = true;
      this.armIcon.node.active = false;
      var e;
      var i = d.default.randomRangeInt(0, 9);
      var o = d.default.randomRangeInt(0, 20);
      this._iconType = i;
      e = t == u.Ess || o == 10 ? d.default.randomRangeInt(300, 500) : d.default.randomRangeInt(150, 250);
      this.spIcon.spriteFrame = c.DRes.getImage_food(i);
      this.setValue(e);
    } else {
      this.spIcon.node.active = false;
      this.armIcon.node.active = true;
      var n = "pro" + (t - u.Ess);
      this.armIcon.playAnimation(n, 0);
    }
  };
  e.prototype.isType_nor = function () {
    return this._type == u.Nor;
  };
  e.prototype.isType_ess = function () {
    return this._type == u.Ess;
  };
  e.prototype.isType_item = function () {
    return this._type >= u.Invi && this._type <= u.AvoidDeath;
  };
  e.prototype.isType_money = function () {
    return this._type >= u.Diamond && this._type <= u.Gold;
  };
  e.prototype.setValue = function (t) {
    this._value = t;
    var e = 0.5;
    if (this._value > 150) {
      e += Math.sqrt(this._value - 150) / 40;
    }
    this.spIcon.node.setScale(e);
  };
  e.prototype.hasLure = function () {
    return this._value > 300;
  };
  e.prototype.setState = function (t, e) {
    if (e === undefined) {
      e = 0;
    }
    this._state = t;
    this._stateTime = e;
    this._stateTimer = 0;
  };
  e.prototype.isState = function (t) {
    return this._state == t;
  };
  e.prototype.isLife = function () {
    return this._state == h.Born || this._state == h.Idle;
  };
  e.prototype.isDead = function () {
    return this._state == h.Dead;
  };
  e.prototype.isLifeOver = function () {
    return this._state == h.Idle && this._timer > this._stateTime;
  };
  e.prototype.setBorn = function (t, e, i) {
    var o = this;
    if (i === undefined) {
      i = null;
    }
    this.setType(t);
    this.setState(h.Born);
    this.node.setPosition(e);
    this.node.active = true;
    this._timer = d.default.randomRange(0, 1);
    this._moveInfo = i;
    if (!this._moveInfo) {
      this.node.setScale(0);
      this.node.stopAllActions();
      cc.tween(this.node).to(0.3, {
        scale: 1
      }).call(function () {
        o.setIdle();
      }).start();
    }
  };
  e.prototype.setLoot = function (t, e, i) {
    var o = this;
    if (i === undefined) {
      i = null;
    }
    this.setType(t);
    this.setState(h.Born);
    this.node.setPosition(e);
    this.node.active = true;
    this._timer = d.default.randomRange(0, 1);
    this._moveInfo = i;
    if (!this._moveInfo) {
      this.node.setScale(0);
      this.node.stopAllActions();
      cc.tween(this.node).to(0.3, {
        scale: 1
      }).delay(0.7).call(function () {
        o.setIdle();
      }).start();
    }
  };
  e.prototype.setIdle = function () {
    var t = d.default.randomRange(10, 15);
    this.setState(h.Idle, t);
  };
  e.prototype.setDead = function () {
    var t = d.default.randomRange(5, 10);
    this.setState(h.Dead, t);
    this.setState(h.Dead, t);
    this.node.active = false;
    this._moveInfo = null;
  };
  e.prototype.setMove = function (t) {
    this.setState(h.Move, 0);
    this._moveInfo = t;
  };
  r([p(cc.Sprite)], e.prototype, "spIcon", undefined);
  r([p(dragonBones.ArmatureDisplay)], e.prototype, "armIcon", undefined);
  return r([_], e);
}(cc.Component);
a.default = g;