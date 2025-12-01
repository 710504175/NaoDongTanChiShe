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
var c = n("GameRun");
var d = n("Tools");
var u = cc._decorator;
var h = u.ccclass;
var f = u.property;
var _ = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndLife = null;
    e.armCore2 = null;
    e.lbHp = null;
    e.lbSplitTime = null;
    e.ndDie = null;
    e.armDie = null;
    e._main = false;
    e._hp = 0;
    e._MaxHp = 0;
    e._coreIdx = 0;
    e._splitTimer = 0;
    e._moveTimer = 0;
    e._splitTimeMax = 0;
    e._state = 0;
    e._mv = null;
    e.originPos = null;
    return e;
  }
  s(e, t);
  e.prototype.init = function (t, e, i) {
    var o = this;
    this._main = t;
    this.node.setScale(t ? 1 : 0.4);
    this._hp = e > 0 ? e : 0;
    this._MaxHp = this._hp;
    this._coreIdx = Math.floor(this._hp / 10);
    this.armCore2.setAnimation(0, "daiji", true);
    if (this._main) {
      r = d.default.randomRangeInt(1, 6);
    }
    this.lbHp.string = "" + this._hp;
    this._splitTimeMax = i;
    this._splitTimer = 0;
    this.lbSplitTime.node.active = this._splitTimeMax > 0;
    this.ndLife.active = true;
    this.ndDie.active = false;
    this.armCore2.setCompleteListener(function () {
      if (o.isState(l.aw.HoleState.Hurt)) {
        o.setState(l.aw.HoleState.Stand);
      }
    });
    this.armDie.once(dragonBones.EventObject.COMPLETE, function () {
      if (o.isState(l.aw.HoleState.Die)) {
        o.setState(l.aw.HoleState.Over);
      }
    });
    this.setState(l.aw.HoleState.Stand);
    this.originPos = this.node.getPosition();
  };
  e.prototype.isMain = function () {
    return this._main;
  };
  e.prototype.getMiniMapPointIndex = function () {
    if (this.isMain()) {
      return l.aw.MiniMapPoint.Hole_Main;
    } else {
      return l.aw.MiniMapPoint.Hole;
    }
  };
  e.prototype.isSplitReady = function () {
    return this._splitTimeMax > 0 && this._splitTimer >= this._splitTimeMax;
  };
  e.prototype.resetSplit = function () {
    this._splitTimer = 0;
  };
  e.prototype.getSplitHp = function () {
    var t = Math.floor(0.15 * this._hp) + 1;
    var e = Math.floor(0.25 * this._hp) + 1;
    return d.default.randomRangeInt(t, e);
  };
  e.prototype.getRudius = function () {
    return 120 * this.node.scaleX;
  };
  e.prototype.getRudius2 = function () {
    return {
      x: 100 * this.node.scaleX,
      y: 140 * this.node.scaleY
    };
  };
  e.prototype.setMove = function (t) {
    this._mv = t;
    this.setState(l.aw.HoleState.Move);
  };
  e.prototype.addMove = function (t) {
    this._mv = this._mv.add(t);
    this.setState(l.aw.HoleState.Move);
  };
  e.prototype.updateMove = function (t) {
    if (this._mv.lengthSqr() < 4) {
      this._state = l.aw.HoleState.Stand;
      this.originPos = this.node.getPosition();
    } else {
      var e = this.node.getPosition().add(this._mv);
      this._mv = this._mv.mul(0.95);
      var i = this.getRudius();
      if (e.x < i) {
        e.x = i + (i - e.x);
        this._mv.x = -this._mv.x;
      } else if (e.x > t.x - i) {
        e.x = t.x - i + (t.x - i - e.x);
        this._mv.x = -this._mv.x;
      }
      if (e.y < i) {
        e.y = i + (i - e.y);
        this._mv.y = -this._mv.y;
      } else if (e.y > t.y - i) {
        e.y = t.y - i + (t.y - i - e.y);
        this._mv.y = -this._mv.y;
      }
      this.node.setPosition(e);
    }
  };
  e.prototype.update2 = function (t, e) {
    this._moveTimer += t;
    if (this.isMove()) {
      this.updateMove(e);
    }
    if (this._splitTimeMax > 0) {
      this._splitTimer += t;
      var i = Math.floor(this._splitTimeMax - this._splitTimer);
      var o = Math.floor(i % 60);
      var n = Math.floor(i / 60);
      this.lbSplitTime.string = (n > 9 ? "" : "0") + n + ":" + (o > 9 ? "" : "0") + o;
    }
    if (!(this.isMove() || Math.floor(this._moveTimer) % 5 != 0)) {
      this.moveAround();
    }
  };
  e.prototype.moveAround = function () {
    var t = d.default.randomRange(this.originPos.x - 200, this.originPos.x + 200);
    var e = d.default.randomRange(this.originPos.y - 200, this.originPos.y + 200);
    cc.tween(this.node).to(5, {
      position: cc.v3(t, e)
    }).start();
  };
  e.prototype.setState = function (t) {
    this._state = t;
    var e = this._coreIdx + 1;
    var i = "";
    switch (this._state) {
      case l.aw.HoleState.Stand:
      case l.aw.HoleState.Move:
        i = "stand" + (e > 9 ? "" : "0") + e;
        this.armCore2.setAnimation(0, "daiji", true);
        break;
      case l.aw.HoleState.Hurt:
        i = "hurt" + (e > 9 ? "" : "0") + e;
        this.armCore2.setAnimation(0, "sj3", true);
        c.default.playEFM("ef_snake_virus_hit");
        break;
      case l.aw.HoleState.Die:
        this.ndLife.active = false;
        this.ndDie.active = true;
        i = "die" + ((e = d.default.randomRangeInt(0, 4)) > 9 ? "" : "0") + e;
        this.armDie.playAnimation(i, 1);
        if (this.isMain()) {
          c.default.playEFM("ef_snake_virus_die1");
        } else {
          c.default.playEFM("ef_snake_virus_die0");
        }
        break;
      case l.aw.HoleState.Over:
        this.ndLife.active = false;
        this.ndDie.active = false;
        break;
      default:
        return;
    }
  };
  e.prototype.isState = function (t) {
    return this._state == t;
  };
  e.prototype.isMove = function () {
    return this._state == l.aw.HoleState.Move;
  };
  e.prototype.isDie = function () {
    return this._state == l.aw.HoleState.Die;
  };
  e.prototype.isOver = function () {
    return this._state == l.aw.HoleState.Over;
  };
  e.prototype.isLife = function () {
    return !this.isDie() && !this.isOver();
  };
  e.prototype.getState = function () {
    return this._state;
  };
  e.prototype.canBeAttacked = function () {
    return this.isLife();
  };
  e.prototype.doAttacked = function () {
    if (this._hp > 1) {
      c.default.playEFM("ef_toilet_attack");
      this._hp -= 1;
      this.lbHp.string = "" + this._hp;
      var t = this._coreIdx;
      this._coreIdx = Math.floor(this._hp / 10);
      if (this._coreIdx < t) {
        this.setState(l.aw.HoleState.Hurt);
      }
    } else {
      this._hp = 0;
      this.setState(l.aw.HoleState.Die);
    }
  };
  r([f(cc.Node)], e.prototype, "ndLife", undefined);
  r([f(sp.Skeleton)], e.prototype, "armCore2", undefined);
  r([f(cc.Label)], e.prototype, "lbHp", undefined);
  r([f(cc.Label)], e.prototype, "lbSplitTime", undefined);
  r([f(cc.Node)], e.prototype, "ndDie", undefined);
  r([f(dragonBones.ArmatureDisplay)], e.prototype, "armDie", undefined);
  return r([h], e);
}(cc.Component);
a.default = _;