var o;
var n = require("./Language");
var a = require;
var s = exports;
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
var r = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var l = function (t, e, i, o) {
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
Object.defineProperty(s, "__esModule", {
  value: true
});
var c = a("DConfig");
var d = a("DRes");
var u = a("DSave");
var h = a("GameRun");
var f = a("Tools");
var _ = a("Player");
var p = a("Snake");
var g = c.aw.SnakeTimer;
var v = c.aw.SnakeState;
var y = cc._decorator;
var m = y.ccclass;
var w = y.property;
var S = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndGrow = null;
    e.ndMagnet = null;
    e.ndInvi = null;
    e.ndSkill = null;
    e.ndFirstIcon = null;
    e.armSkill = null;
    e.lbName = null;
    e.lbCount = null;
    e._snake = null;
    e.PointNode = null;
    e._nameidx = 0;
    e._angleDst = 0;
    e._skillAttacks = [];
    return e;
  }
  r(e, t);
  e.prototype.onLoad = function () {
    this._snake = this.getComponent(p.default);
  };
  e.prototype.init = function (t, e, i, o, n) {
    this.initPlayer(t, e, g.COUNT);
    this._snake.setSkin(i);
    this._snake.setLenLimit(4, 500);
    this.doBorn(n, o);
    var a = this._snake.getScore_len(this._snake._lenDst);
    this.setScore(a);
    this._skillAttacks = [];
  };
  e.prototype.setSnakeLenMax = function (t) {
    var e = this._snake._lenMin;
    var i = e + t;
    this._snake.setLenLimit(e, i);
    if (this._snake._lenDst > i) {
      var o = this._snake.getScore_len(i);
      this.setScore(o);
    }
  };
  e.prototype.setNameIdx = function (t) {
    this._nameidx = t;
    if (n.languageSelect.curLanguage == "tcssddj_en") {
      this.lbName.string = d.DRes.getJson_nameSnake_en(t);
    } else {
      this.lbName.string = d.DRes.getJson_nameSnake(t);
    }
    if (this.isPid_hero()) {
      this.lbName.string = "Player";
    }
  };
  e.prototype.getName = function () {
    return this.lbName.string;
  };
  e.prototype.setAngleDst = function (t, e) {
    if (e === undefined) {
      e = true;
    }
    this._angleDst = f.default.adjustAngle(t, false);
    if (!e) {
      this._snake.setAngle(this._angleDst);
    }
  };
  e.prototype.updateAngle = function () {
    var t = this._angleDst - this._snake._angle;
    var e = t > 0 ? t : -t;
    var i = e > 180 ? 360 - e : e;
    if (i <= 1) {
      return this._snake._angle;
    }
    var o = this._angleDst;
    if (i > 10) {
      o = e < 180 && t > 0 || e > 180 && t < 0 ? f.default.adjustAngle(this._snake._angle + 10, false) : f.default.adjustAngle(this._snake._angle - 10, false);
    }
    return o;
  };
  e.prototype.updateSnakePlayer = function (t, e, i, o) {
    this.updatePlayer(t);
    this.updateEffect();
    switch (this._state) {
      case v.Move:
        break;
      case v.Dead:
        return 100;
      case v.Over:
        if (this.isStateTimerOver()) {
          return 201;
        } else {
          return 200;
        }
    }
    var n = this.updateAngle();
    var a = 5;
    if (this._snake.isSkin_dragon()) {
      a = 7;
    }
    if (this.isPid_hero()) {
      a *= 1 + u.DSnake.getSkinPropVal(this._snake._skin, 2) / 100;
    }
    var s = cc.v2(a, 0).rotate(n * Math.PI / 180);
    var r = this.getPos_neck().add(s);
    r.x = f.default.getRange(r.x, 0, e.x);
    r.y = f.default.getRange(r.y, 0, e.y);
    this._snake.moveBodys(r, n);
    if (!this.isTimeOver(g.Blust)) {
      (r = r.add(s)).x = f.default.getRange(r.x, 0, e.x);
      r.y = f.default.getRange(r.y, 0, e.y);
      this._snake.moveBodys(r, n);
      if (this.getBuff(c.aw.Item.Speed) >= 0) {
        (r = r.add(s)).x = f.default.getRange(r.x, 0, e.x);
        r.y = f.default.getRange(r.y, 0, e.y);
        this._snake.moveBodys(r, n);
      }
    }
    this._snake.setLenDst_score(this._score);
    if (this.getBuff(c.aw.Item.Invi) < 0 && !this.checkCollision_border(e)) {
      this.setState(v.Dead, 0);
      return 100;
    }
    if (!this.isPid_hero() && (this.checkChangeAngle_AI(i, o), this.checkWarning_border_AI(e, 200), this.isTimeOver(g.Score_AI))) {
      this.resetTimer(g.Score_AI, 2);
      var l = f.default.randomRangeInt(200, 300);
      this.addScore(l * this.getScoreRate_food());
    }
    return 0;
  };
  e.prototype.updateEffect = function () {
    this.ndInvi.active = this.getBuff(c.aw.Item.Invi) >= 0;
    this.ndGrow.active = this.getBuff(c.aw.Item.Grow) >= 0;
    this.ndMagnet.active = this.getBuff(c.aw.Item.Magnet) >= 0;
    var t = this.getPos_head();
    var e = this._snake.getScale();
    var i = this._snake._angle;
    if (this.ndGrow.active) {
      this.ndGrow.setPosition(t);
      this.ndGrow.setScale(e);
      this.ndGrow.angle = i - 90;
    }
    if (this.ndMagnet.active) {
      this.ndMagnet.setPosition(t);
      this.ndMagnet.setScale(e);
      this.ndMagnet.angle = i - 90;
    }
    if (this.ndInvi.active) {
      var o = this._snake._forceArea;
      var n = cc.v2(o.size.width, o.size.height).mag() + 10;
      this.ndInvi.setPosition(o.center);
      this.ndInvi.setScale(n / 168);
    }
    if (this.ndSkill && this.ndSkill.active) {
      this.ndSkill.setPosition(this._snake.getPos_neck());
      this.ndSkill.setScale(1.75 * e);
    }
    var a = cc.v2(0, 150).mul(e);
    var s = cc.v2(0, 0).mul(e);
    this.lbName.node.setPosition(t.add(a));
    this.PointNode.setPosition(t.add(s));
    if (h.default.isMode(c.aw.Mode.Snake_Hole)) {
      this.lbCount.node.active = true;
      this.lbCount.node.setPosition(t.add(a));
      this.lbName.node.active = false;
      var r = this._snake._lenDst - this._snake._lenMin;
      var l = r / (this._snake._lenMax - this._snake._lenMin);
      this.lbCount.string = "" + r;
      var d;
      d = l <= 0 ? new cc.Color(255, 255, 65, 255) : l < 0.25 ? new cc.Color(255, 65, 65, 255) : l < 0.5 ? new cc.Color(65, 255, 65, 255) : l < 0.75 ? new cc.Color(65, 255, 255, 255) : l < 1 ? new cc.Color(65, 65, 255, 255) : new cc.Color(255, 65, 255, 255);
      this.lbCount.node.color = d;
    } else {
      this.lbCount.node.active = false;
    }
  };
  e.prototype.doBorn = function (t, e) {
    if (e === undefined) {
      e = 0;
    }
    this.node.active = true;
    this.setState(v.Move, 0);
    this.clearTimers();
    this._snake.initBodys(t, e);
    this.setAngleDst(f.default.randomRange(0, 360), false);
    var i = f.default.randomRange(10, 50);
    this.resetTimer(g.Born, 3);
    this.resetTimer(g.Skill_CD, 1);
    this.resetTimer(g.Blust_CD, i);
    this.clearAllBuff();
    if (this.isPid_hero()) {
      var o = u.DBase.getItem(c.aw.Item.AvoidDeath);
      if (o > 0) {
        this.addBuff(c.aw.Item.AvoidDeath, o);
      }
    }
    this.addBuff(c.aw.Item.Invi, 3);
    this.ndGrow.active = false;
    this.ndMagnet.active = false;
    this.ndInvi.active = false;
    this.ndSkill.active = false;
    this.ndFirstIcon.active = false;
  };
  e.prototype.doRevive = function () {
    this.setState(v.Move, 0);
    this.clearTimers();
    this.resetTimer(g.Born, 3);
    this.resetTimer(g.Skill_CD, 1);
    for (var t = 0, e = this._buffInfo.length, i = 0; i < e; i++) {
      if (this._buffInfo[i].idx != c.aw.Item.AvoidDeath) {
        this._buffInfo[i] = null;
        ++t;
      } else if (t > 0) {
        this._buffInfo[i - t] = this._buffInfo[i];
        this._buffInfo[i] = null;
      }
    }
    if (t > 0) {
      this._buffInfo.splice(e - t, t);
    }
    this.addBuff(c.aw.Item.Invi, 3);
  };
  e.prototype.doRevive_AI = function (t, e) {
    var i = 0;
    if (this._snake.isSkin_boss()) {
      var o = f.default.randomRange(0, 10000);
      var n = this._score * f.default.randomRange(0.2, 0.5);
      var a = e * f.default.randomRange(0.2, 0.6);
      i = a > (i = o > n ? o : n) ? a : i;
      cc.game.emit("BossShow");
    } else {
      i = e * f.default.randomRange(0.1, 0.4);
    }
    i = Math.ceil(i);
    this._snake.initBodys(t, i);
    this.doBorn(t, i);
  };
  e.prototype.doDie = function () {
    h.default.playEFM("ef_snake_death");
    if (!this.isPid_hero()) {
      this.node.active = false;
      var t = f.default.randomRange(3, 7);
      this.setState(v.Over, t);
      return this._snake.doDie();
    }
    if (this.useBuffAvoidDeath()) {
      this.doRevive();
    } else {
      h.default.setRunState(c.aw.RunState.Revive1);
    }
    return null;
  };
  e.prototype.doBlust = function () {
    this._snake.getScore_body(this._snake._lenDst);
    this._snake.getForceArea();
    if (this._score > 510) {
      this._score -= 10;
      this.resetTimer(g.Blust, 0.5);
    }
  };
  e.prototype.checkCollision_border = function (t) {
    var e = this._snake.checkCollision_border(t);
    return e.x == 0 && e.y == 0;
  };
  e.prototype.checkWarning_border_AI = function (t, e) {
    if (!this.isTimeOver(g.Border_warning)) {
      return false;
    }
    var i = [0, 0];
    var o = this._snake.checkWarning_border(t, e);
    if (o.x < 0) {
      i = o.y < 0 ? [0, 90] : o.y > 0 ? [270, 360] : [270, 450];
    } else if (o.x > 0) {
      i = o.y < 0 ? [90, 180] : o.y > 0 ? [180, 270] : [90, 270];
    } else if (o.y < 0) {
      i = [0, 180];
    } else {
      if (!(o.y > 0)) {
        return false;
      }
      i = [180, 360];
    }
    var n = this._angleDst - i[0];
    if (n < 0) {
      n += 360;
    }
    if (n < i[1] - i[0]) {
      return false;
    }
    var a = f.default.randomRange(i[0], i[1]);
    this.setAngleDst(a, true);
    this.resetTimer(g.Angle_change, 1);
    var s = f.default.randomRange(0.5, 1);
    this.resetTimer(g.Border_warning, s);
    return true;
  };
  e.prototype.checkCollision_snake = function (t) {
    var e = this._snake.checkCollision_snake(t._snake);
    if (e == 2) {
      if (this.getBuff(c.aw.Item.Invi) >= 0 || this._snake._lenDst > t._snake._lenDst) {
        return 1;
      } else if (t.getBuff(c.aw.Item.Invi) >= 0 || this._snake._lenDst < t._snake._lenDst) {
        return 2;
      } else {
        return 3;
      }
    } else {
      return e;
    }
  };
  e.prototype.checkWarning_snake_AI = function (t, e) {
    if (!this.isTimeOver(g.Angle_warning) && this.getCurTime(g.Angle_warning) > 0) {
      return false;
    }
    var i = 0.5;
    if (t._snake.isSkin_dragon()) {
      e += 100;
      i = 0.2;
    } else if (t._snake.isSkin_Eagle() || t._snake.isSkin_Turtle()) {
      e += 50;
      i = 0.2;
    }
    var o = this._snake.checkWarning_snake(t._snake, e);
    return o.f != 0 && (this.setAngleDst(o.a, true), this.resetTimer(g.Angle_warning, i), this.resetTimer(g.Angle_change, 1), true);
  };
  e.prototype.checkChangeAngle_AI = function (t, e) {
    if (!this.isTimeOver(g.Angle_change)) {
      return false;
    }
    var i = t.sub(this._snake.getPos_head());
    var o = f.default.randomRange(0, 360);
    if (i.magSqr() > e * e) {
      o = 180 * Math.atan2(i.y, i.x) / Math.PI;
      o += f.default.randomRange(-40, 40);
    }
    this.setAngleDst(o, true);
    var n = f.default.randomRange(1, 2.5);
    this.resetTimer(g.Angle_change, n);
    return true;
  };
  e.prototype.checkAttackHole = function (t) {
    if (this.getBuff(c.aw.Item.Invi) >= 0) {
      return null;
    } else {
      return this._snake.checkAttackHole(t);
    }
  };
  e.prototype.getPos_head = function () {
    return this._snake.getPos_head();
  };
  e.prototype.getPos_neck = function () {
    return this._snake.getPos_neck();
  };
  e.prototype.getScoreRate_food = function () {
    var t = 1.5;
    if (this.getBuff(c.aw.Item.Grow) >= 0) {
      t *= 2;
    }
    return Math.ceil(t);
  };
  e.prototype.getScoreRate_show = function () {
    return 0.005;
  };
  e.prototype.isLife = function () {
    return this.isState(v.Move);
  };
  e.prototype.getMiniMapPointIndex = function () {
    if (this.isPid_hero()) {
      return c.aw.MiniMapPoint.Hero;
    } else {
      return c.aw.MiniMapPoint.Normal;
    }
  };
  e.prototype.getRadius_eatFood = function () {
    return this._snake.getRadius_head() + 30;
  };
  e.prototype.getRadius_magnetFood = function (t) {
    if (t === undefined) {
      t = 1;
    }
    if (this.getBuff(c.aw.Item.Magnet) >= 0) {
      return 4 * this._snake.getRadius_head() + 200 * t;
    } else {
      return 0;
    }
  };
  e.prototype.canBeLured = function () {
    return !this.isPid_hero() && this.isLife() && this.isTimeOver(g.Lure);
  };
  e.prototype.clearLured = function () {
    this.resetTimer(g.Lure, 0);
  };
  e.prototype.setBeLured = function (t) {
    var e = t.sub(this.getPos_head());
    var i = Math.atan2(e.y, e.x);
    this.setAngleDst(180 * i / Math.PI, true);
    this.resetTimer(g.Lure, 1);
    this.resetTimer(g.Angle_change, 1);
  };
  e.prototype.canAttack = function () {
    return this.isLife() && this.isTimeOver(g.Born);
  };
  e.prototype.canBeKilled = function () {
    return this.isLife() && this.getBuff(c.aw.Item.Invi) < 0;
  };
  e.prototype.isInvaded = function (t, e) {
    return this._snake.isForceInvaded(t._snake, e);
  };
  e.prototype.showFirstPlace = function (t) {
    this.ndFirstIcon.active = t;
  };
  l([w(cc.Node)], e.prototype, "ndGrow", undefined);
  l([w(cc.Node)], e.prototype, "ndMagnet", undefined);
  l([w(cc.Node)], e.prototype, "ndInvi", undefined);
  l([w(cc.Node)], e.prototype, "ndSkill", undefined);
  l([w(cc.Node)], e.prototype, "ndFirstIcon", undefined);
  l([w(cc.Node)], e.prototype, "PointNode", undefined);
  l([w(dragonBones.ArmatureDisplay)], e.prototype, "armSkill", undefined);
  l([w(cc.Label)], e.prototype, "lbName", undefined);
  l([w(cc.Label)], e.prototype, "lbCount", undefined);
  return l([m], e);
}(_.default);
s.default = S;