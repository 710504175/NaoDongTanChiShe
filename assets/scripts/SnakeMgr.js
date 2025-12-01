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
var d = n("DSave");
var u = n("GameRun");
var h = n("Tools");
var f = n("PlayerSnake");
var _ = n("UIMgr");
var p = l.aw.SnakeSkin;
var g = l.aw.SnakeTimer;
var v = cc._decorator;
var y = v.ccclass;
v.property;
var m = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.gameCtrl = null;
    e._players = [];
    e._checkSnakeColSpace = 0;
    return e;
  }
  s(e, t);
  e.prototype.initMgr = function (t, e) {
    if (e === undefined) {
      e = 10;
    }
    this.gameCtrl = t;
    this._players = [];
    this.node.removeAllChildren();
    for (var i = 0; i < e; i++) {
      var o = cc.instantiate(_.default.instance.ndBaseSnake);
      this.node.addChild(o);
      var n = o.getComponent(f.default);
      this._players.push(n);
    }
    this._players.reverse();
    var a = d.DSnake.getSkinIdx();
    if (u.default._trialSkin >= 0) {
      a = u.default._trialSkin;
    }
    var s = [];
    for (i = 0; i < p.Nor_Cnt; i++) {
      var r = c.DRes.getJson_snakeSkin(i, c.DRes.SnakeSkinsData.Useable);
      if (i != a && r == 1) {
        s.push(i);
      }
    }
    var g = c.DRes.getJson_nameSnakeCnt();
    var v = [];
    for (i = 0; i < g; i++) {
      v.push(i);
    }
    for (i = 0; i < e; i++) {
      var y = i == l.default.Pid_Hero;
      var m = i == l.default.Pid_Boss;
      var w = i;
      var S = a;
      var I = 0;
      var b = this.getBornPos(y);
      if (y) {
        var A = d.DSnake.getSkinPropVal(S, 0);
        I = this._players[i]._snake.getScore_len(A - this._players[i]._snake._lenMin);
      } else if (u.default.isMode(l.aw.Mode.Snake_Hole)) {
        w = 100;
        I = 100 * (10 + h.default.randomRangeInt(0, 20));
        S = l.aw.SnakeSkin.Enemy;
      } else if (m && !u.default.isMode(l.aw.Mode.Snake_Endless)) {
        I = 100 * (300 + h.default.randomRangeInt(0, 50));
        if (u.default.isMode(l.aw.Mode.Snake_Dragon)) {
          S = l.aw.SnakeSkin.Dragon;
        } else if (u.default.isMode(l.aw.Mode.Snake_Eagle)) {
          S = l.aw.SnakeSkin.Eagle;
        } else if (u.default.isMode(l.aw.Mode.Snake_Turtle)) {
          S = l.aw.SnakeSkin.Turtle;
        }
      } else {
        var C = h.default.randomRangeInt(0, s.length);
        S = s[C];
        s[C] = s[s.length - 1];
        s.pop();
      }
      this._players[i].init(i, w, S, I, b);
      var L = h.default.randomRangeInt(0, v.length);
      this._players[i].setNameIdx(v[L]);
      v.splice(L, 1);
    }
  };
  e.prototype.freeMgr = function () {
    this._players = [];
    this.node.removeAllChildren();
  };
  e.prototype.getHero = function () {
    return this._players[l.default.Pid_Hero];
  };
  e.prototype.updateMgr = function (t) {
    for (var e = this.getHero(), i = this.gameCtrl._worldSize, o = this._players.length, n = this.getHero().getPos_head(), a = 0, s = 0; s < o; s++) {
      var r = this._players[s];
      var c = s < 4 ? 768 : 1536;
      if ((a = r.updateSnakePlayer(t, i, n, c)) == 0) {
        var d = r.getRadius_eatFood();
        var h = r.getRadius_magnetFood();
        var f = this.gameCtrl.foodMgr.checkEatFoods(r, d, h);
        if (f > 0) {
          r.addScore(f * r.getScoreRate_food());
          r.resetTimer(g.Score_AI, 2);
          if (r.isPid_hero()) {
            u.default.playEFM("ef_snake_eat");
          }
        }
        do {
          if (r.isPid_hero()) {
            break;
          }
          if (!r._snake.isSkin_Eagle() && !r._snake.isSkin_Turtle()) {
            break;
          }
          if (!r.isTimeOver(g.Skill_CD)) {
            break;
          }
          this.useSkill(r);
        } while (0);
      } else if (a == 100) {
        this.showDeath(r);
        var _ = r.doDie();
        this.gameCtrl.foodMgr.createEss(_);
      } else if (a == 201 && !r.isPid_hero()) {
        var p = this.getBornPos(false);
        r.doRevive_AI(p, 0);
      }
    }
    this._checkSnakeColSpace -= 1;
    if (this._checkSnakeColSpace < 0) {
      for (var v = 0; v < o; v++) {
        var y = this._players[v];
        if (y.isLife()) {
          for (var m = 0; m < o; m++) {
            var w = this._players[m];
            if (v != m && w.isLife() && !y.isSameTeam(w)) {
              if (y.canAttack() && y.isInvaded(w, 0)) {
                if (!((a = y.checkCollision_snake(w)) != 1 && a != 3 || !w.canBeKilled())) {
                  w.setState(l.aw.SnakeState.Dead, 0);
                  y.addKills(1);
                  this.showDeath(w);
                  _ = w.doDie();
                  this.gameCtrl.foodMgr.createEss(_);
                  this.addKillShow(y, w);
                }
                if (!(a != 2 && a != 3 || !y.canBeKilled())) {
                  y.setState(l.aw.SnakeState.Dead, 0);
                  w.addKills(1);
                  this.showDeath(y);
                  _ = y.doDie();
                  this.gameCtrl.foodMgr.createEss(_);
                  this.addKillShow(w, y);
                }
              }
              if (y._skillAttacks.length > 0 && w.isLife()) {
                var S = 0;
                for (s = 0; s < y._skillAttacks.length; s++) {
                  var I = y._skillAttacks[s];
                  var b = I.getPosition();
                  c = 50 * I.scaleX;
                  var A = b.sub(w.getPos_head());
                  var C = c + w._snake.getRadius_head();
                  if (A.magSqr() < C * C) {
                    S = 1;
                    break;
                  }
                }
                if (S == 1 && w.canBeKilled()) {
                  w.setState(l.aw.SnakeState.Dead, 0);
                  y.addKills(1);
                  this.showDeath(w);
                  _ = w.doDie();
                  this.gameCtrl.foodMgr.createEss(_);
                  this.addKillShow(y, w);
                }
              }
              if (!w.isPid_hero() && w.isLife() && y.isInvaded(w, 100)) {
                w.checkWarning_snake_AI(y, 60);
              }
            }
          }
        }
      }
    }
    if (u.default.isMode(l.aw.Mode.Snake_Hole)) {
      this.gameCtrl.holeMgr.checkAttacked(this.getHero());
    }
    if (e._snake._blust.length > 0) {
      var L;
      var T;
      L = e._snake._bodys[0].position;
      for (var B = 0; B < e._snake._blust.length; B++) {
        if (e._snake._bodys[e._snake._bodys.length - 2].position.sub(e._snake._bodys[e._snake._bodys.length - 1].position).normalize().x <= 0 && e._snake._bodys[e._snake._bodys.length - 2].position.sub(e._snake._bodys[e._snake._bodys.length - 1].position).normalize().y <= 0) {
          if (e._snake._blust[e._snake._blust.length - 1].position.x > e._snake._bodys[e._snake._bodys.length - 1].position.x && e._snake._blust[e._snake._blust.length - 1].position.y > e._snake._bodys[e._snake._bodys.length - 1].position.y) {
            T = e._snake._blust.pop();
            e._snake._blust.unshift(T);
            e._snake._blust[0].position = L;
            e._snake._blust[0].angle = e._snake._bodys[0].angle;
          }
        } else if (e._snake._bodys[e._snake._bodys.length - 2].position.sub(e._snake._bodys[e._snake._bodys.length - 1].position).normalize().x < 0 && e._snake._bodys[e._snake._bodys.length - 2].position.sub(e._snake._bodys[e._snake._bodys.length - 1].position).normalize().y > 0) {
          if (e._snake._blust[e._snake._blust.length - 1].position.x > e._snake._bodys[e._snake._bodys.length - 1].position.x && e._snake._blust[e._snake._blust.length - 1].position.y < e._snake._bodys[e._snake._bodys.length - 1].position.y) {
            T = e._snake._blust.pop();
            e._snake._blust.unshift(T);
            e._snake._blust[0].position = L;
            e._snake._blust[0].angle = e._snake._bodys[0].angle;
          }
        } else if (e._snake._bodys[e._snake._bodys.length - 2].position.sub(e._snake._bodys[e._snake._bodys.length - 1].position).normalize().x >= 0 && e._snake._bodys[e._snake._bodys.length - 2].position.sub(e._snake._bodys[e._snake._bodys.length - 1].position).normalize().y >= 0) {
          if (e._snake._blust[e._snake._blust.length - 1].position.x < e._snake._bodys[e._snake._bodys.length - 1].position.x && e._snake._blust[e._snake._blust.length - 1].position.y < e._snake._bodys[e._snake._bodys.length - 1].position.y) {
            T = e._snake._blust.pop();
            e._snake._blust.unshift(T);
            e._snake._blust[0].position = L;
            e._snake._blust[0].angle = e._snake._bodys[0].angle;
          }
        } else if (e._snake._bodys[e._snake._bodys.length - 2].position.sub(e._snake._bodys[e._snake._bodys.length - 1].position).normalize().x > 0 && e._snake._bodys[e._snake._bodys.length - 2].position.sub(e._snake._bodys[e._snake._bodys.length - 1].position).normalize().y < 0 && e._snake._blust[e._snake._blust.length - 1].position.x < e._snake._bodys[e._snake._bodys.length - 1].position.x && e._snake._blust[e._snake._blust.length - 1].position.y > e._snake._bodys[e._snake._bodys.length - 1].position.y) {
          T = e._snake._blust.pop();
          e._snake._blust.unshift(T);
          e._snake._blust[0].position = L;
          e._snake._blust[0].angle = e._snake._bodys[0].angle;
        }
      }
    }
  };
  e.prototype.getBornPos = function (t) {
    var e = this.gameCtrl._worldSize;
    var i = this.gameCtrl._camCenter;
    if (t) {
      i.x += h.default.randomRange(-512, 512);
      i.y += h.default.randomRange(-512, 512);
    } else {
      i.x = h.default.randomRange(256, e.x - 256);
      i.y = h.default.randomRange(256, e.y - 256);
    }
    return i;
  };
  e.prototype.showBlust = function () {
    var t;
    var e = this.getHero();
    var i = e._snake.getPos_head();
    var o = e._snake.getAngle();
    var n = (o + 20) * Math.PI / 180;
    var a = cc.v2(20, 0).rotate(n).add(i);
    u.default.playEFM("ef_snake_speed");
    t = cc.instantiate(_.default.instance.ndBlustEffect);
    this.gameCtrl.ndAnimMgr.addChild(t);
    t.setPosition(a);
    t.angle = o - 90;
    t.scale = e._snake.getScale() - 0.3 + 0.65;
    t.getComponent(sp.Skeleton).setCompleteListener(function () {
      t.removeFromParent();
    });
  };
  e.prototype.showChangePoint = function (t, e) {
    var i;
    var o = this.getHero();
    var n = cc.v2(0, 0);
    if (t != 0) {
      i = _.default.instance.getShowPoint();
      o.PointNode.addChild(i);
      i.setPosition(n);
      if (t > 0) {
        i.getComponent(cc.Label).string = "+" + t;
        i.color = cc.Color.WHITE.fromHEX("#6eff41");
      } else {
        i.getComponent(cc.Label).string = "-" + Math.abs(t);
        i.color = cc.Color.WHITE.fromHEX("#ff4141");
      }
      i.scale = 0;
      cc.tween(i).by(0.5, {
        x: e.x,
        y: e.y,
        scale: 0.8
      }, {
        easing: cc.easing.quintOut
      }).to(0.1, {
        opacity: 0
      }).call(function () {
        _.default.instance.StoreShowPoint(i);
      }).start();
    }
  };
  e.prototype.showDeath = function (t, e) {
    var i;
    var o = t._snake.getPos_head();
    var n = t._snake.getAngle();
    var a = (n + 20) * Math.PI / 180;
    var s = cc.v2(20, 0).rotate(a).add(o);
    i = _.default.instance.getDeathEffect();
    this.gameCtrl.ndAnimMgr.addChild(i);
    i.setPosition(s);
    i.angle = n - 90;
    i.scale = t._snake.getScale() - 0.3 + 0.65;
    i.getComponent(sp.Skeleton).setAnimation(0, "die", false);
    i.getComponent(sp.Skeleton).setCompleteListener(function () {
      _.default.instance.StoreDeathEffect(i);
      if (e) {
        e();
      }
    });
  };
  e.prototype.updateBlustEffect = function () {
    for (var t = this.getHero(), e = 0; e < t._snake._blust.length; e++) {
      var i;
      if (e == 0) {
        i = t._snake._bodys[0].position;
        t._snake._blust[0].setPosition(i);
        t._snake._blust[0].angle = t._snake._bodys[0].angle;
      } else {
        i = t._snake._bodys[4 * e] && t._snake._bodys[4 * e].position;
        t._snake._blust[e].setPosition(i);
        t._snake._blust[e].angle = t._snake._bodys[4 * e].angle;
      }
      t._snake._blust[e].opacity = 255;
    }
  };
  e.prototype.hideBlust = function () {
    for (var t = this.getHero(), e = 0; e < t._snake._blust.length; e++) {
      t._snake._blust[e].opacity = 0;
    }
  };
  e.prototype.useSkill = function (t) {
    var e = this;
    var i = 5;
    if (!t.isPid_hero()) {
      i = h.default.randomRange(3, 5);
    }
    t.resetTimer(g.Skill_CD, i);
    if (t._snake.isSkin_Turtle()) {
      t.ndSkill.active = true;
      t.armSkill.playAnimation("cxxiang", 1);
      t.armSkill.on(dragonBones.EventObject.COMPLETE, function () {
        if (t.armSkill.animationName == "cxxiang") {
          t.armSkill.playAnimation("ani01", 1);
          e.doSkillAttack(t);
        } else if (t.armSkill.animationName == "ani01") {
          t.ndSkill.active = false;
          t.armSkill.off(dragonBones.EventObject.COMPLETE);
        }
      });
      u.default.playEFM("ef_snake_skill2");
    } else if (t._snake.isSkin_Eagle()) {
      for (var o = t.getPos_head(), n = t._snake.getAngle(), a = function (e) {
          var i = cc.instantiate(_.default.instance.ndBaseSkill_eagle);
          i.getComponentInChildren(dragonBones.ArmatureDisplay);
          s.gameCtrl.ndEffectMgr.addChild(i);
          t._skillAttacks.push(i);
          var a = (n + 20 * (e - 1)) * Math.PI / 180;
          var r = cc.v2(20, 0).rotate(a).add(o);
          var l = cc.v2(600, 0).rotate(a).add(o);
          i.setPosition(r);
          i.setScale(0.25);
          cc.tween(i).to(0.5, {
            x: l.x,
            y: l.y,
            scaleX: 1,
            scaleY: 1
          }).delay(0.2).to(0.2, {
            opacity: 0
          }).call(function () {
            var e = t._skillAttacks.indexOf(i);
            if (e >= 0) {
              t._skillAttacks.splice(e, 1);
            }
            i.removeFromParent();
          }).start();
        }, s = this, r = 0; r < 3; r++) {
        a(r);
      }
      u.default.playEFM("ef_snake_skill1");
    }
  };
  e.prototype.doSkillAttack = function (t) {
    if (t.isLife() && t._snake.isSkin_Turtle()) {
      var e = t.ndSkill.getPosition();
      var i = 150 * t.ndSkill.scaleX;
      if (!t.isPid_hero()) {
        i *= 1.25;
      }
      for (var o = 0; o < this._players.length; o++) {
        var n = this._players[o];
        if (n._pid != t._pid && n.canBeKilled()) {
          var a = n.getPos_head().sub(e);
          var s = n._snake.getRadius_head() + i;
          if (a.magSqr() < s * s) {
            n.setState(l.aw.SnakeState.Dead, 0);
            t.addKills(1);
            this.showDeath(n);
            var r = n.doDie();
            this.gameCtrl.foodMgr.createEss(r);
            this.addKillShow(t, n);
          }
        }
      }
    }
  };
  e.prototype.addKillShow = function (t, e) {
    if (!u.default.isMode(l.aw.Mode.Snake_Hole)) {
      var i = t.getName();
      var o = t._snake._skin;
      var n = e.getName();
      var a = e._snake._skin;
      this.gameCtrl._uiGame.addKillShow(i, o, n, a);
      u.default.playEFM("ef_snake_kill");
      if (t._kills > 5) {
        u.default.playEFM("ef_snake_overKill");
      }
      for (var s = t._kills, r = [1, 2, 3, 4, 5], c = 0; c < r.length; c++) {
        if (s == r[c]) {
          u.default.playEFM("ef_snake_kill" + s);
        }
      }
    }
  };
  return r([y], e);
}(cc.Component);
a.default = m;