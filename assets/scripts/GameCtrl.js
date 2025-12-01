var o;
var n = require("./Utils");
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
var _ = a("UIGame");
var p = a("UIMgr");
var g = a("BgMgr");
var v = a("FoodMgr");
var y = a("HoleMgr");
var m = a("InsectMgr");
var w = a("SnakeMgr");
var S = a("ArrowMgr");
var I = a("UIMenu");
var b = cc._decorator;
var A = b.ccclass;
var C = b.property;
var L = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndUIGame = null;
    e.ndGameRoot = null;
    e.ndBgMgr = null;
    e.ndFoodMgr = null;
    e.ndHoleMgr = null;
    e.ndSnakeMgr = null;
    e.ndInsectMgr = null;
    e.ndEffectMgr = null;
    e.ndAnimMgr = null;
    e.ndArrowMgr = null;
    e.ndAddPlayer = null;
    e._uiGame = null;
    e.bgMgr = null;
    e.foodMgr = null;
    e.holeMgr = null;
    e.snakeMgr = null;
    e.insectMgr = null;
    e.arrowMgr = null;
    e._camSize = null;
    e._camShowSize = null;
    e._camCenter = null;
    e._camOffset = null;
    e._worldSize = null;
    e._bannerStep = 0;
    e._bannerTimer = 0;
    e.spMenu = null;
    return e;
  }
  r(e, t);
  e.prototype.onLoad = function () {
    this._uiGame = this.ndUIGame.getComponent(_.default);
    this.bgMgr = this.ndBgMgr.getComponent(g.default);
    this.foodMgr = this.ndFoodMgr.getComponent(v.default);
    this.holeMgr = this.ndHoleMgr.getComponent(y.default);
    this.snakeMgr = this.ndSnakeMgr.getComponent(w.default);
    this.insectMgr = this.ndInsectMgr.getComponent(m.default);
    this.arrowMgr = this.ndArrowMgr.getComponent(S.default);
  };
  e.prototype.onEnable = function () {
    this._camSize = cc.v2(cc.winSize.width, cc.winSize.height);
    var t = this._camSize.mul(1.125);
    this._camShowSize = cc.v2(Math.floor(t.x), Math.floor(t.y));
    this._camOffset = null;
    var e = 6;
    if (h.default.isMode(c.aw.Mode.Snake_Hole)) {
      e = f.default.getRange(h.default._lv, 2, 6);
    }
    var i = cc.v2(1024 * e, 1024 * e);
    var o = 7;
    this.initWorld(i);
    this.bgMgr.initBg(this, 0);
    this.foodMgr.initFoods(this, 48);
    if (h.default.isMode(c.aw.Mode.Snake_Hole)) {
      this.holeMgr.node.active = true;
      this.holeMgr.initMgr(this);
      o = this.holeMgr._lvDat[d.DRes.HoleLvsData.EnemyCnt];
      this.insectMgr.node.active = false;
      this.insectMgr.freeMgr();
    } else {
      this.insectMgr.node.active = true;
      this.insectMgr.initMgr(this);
      this.holeMgr.node.active = false;
      this.holeMgr.freeMgr();
    }
    this.snakeMgr.initMgr(this, o + 1);
    this.ndEffectMgr.removeAllChildren();
    this.ndAnimMgr.removeAllChildren();
    this.arrowMgr.freeMgr();
    if (h.default.isMode(c.aw.Mode.Snake_Hole)) {
      this.arrowMgr.node.active = true;
      this.arrowMgr.initMgr(this, this.holeMgr);
    } else {
      this.arrowMgr.node.active = false;
    }
    if (h.default.isMode(c.aw.Mode.Snake_Hole)) {
      this.snakeMgr.getHero().setSnakeLenMax(this.holeMgr._lvDat[d.DRes.HoleLvsData.LenMax]);
    }
    this._bannerStep = 0;
    this._bannerTimer = 2;
    if (h.default.isMode(c.aw.Mode.Snake_Endless)) {
      this.ndAddPlayer.active = true;
      h.default._isPause = true;
    } else {
      this.ndAddPlayer.active = false;
      h.default._isPause = false;
      this.ndUIGame.active = true;
    }
  };
  e.prototype.update = function (t) {
    if (!h.default._isPause && this.checkRunState()) {
      var e = this.snakeMgr.getHero();
      this.bgMgr.updateBg(this._camCenter);
      this.foodMgr.updateFoods(t);
      if (this.holeMgr.node.active) {
        this.holeMgr.updateMgr(t);
      }
      if (this.insectMgr.node.active) {
        this.insectMgr.updateMgr(t);
      }
      this.snakeMgr.updateMgr(t);
      if (this.arrowMgr.node.active) {
        this.arrowMgr.updateMgr(t);
      }
      var i = e.getPos_neck();
      this.setWorldPos(i);
      if (this._camOffset) {
        var o = this._camOffset.mag();
        this._camOffset = o < 5 ? null : this._camOffset.mul(1 - 5 / o);
      }
    }
  };
  e.prototype.initWorld = function (t) {
    this._worldSize = t;
    this.setWorldPos(this._worldSize.div(2));
  };
  e.prototype.setWorldPos = function (t) {
    this._camCenter = t;
    var e = t;
    if (this._camOffset) {
      e = e.sub(this._camOffset);
    }
    e = e.sub(this._camSize.div(2));
    this.ndGameRoot.setPosition(e.neg());
  };
  e.prototype.getCamPos = function () {
    return this.node.getPosition().neg();
  };
  e.prototype.setCamOffset = function (t) {
    this._camOffset = t;
  };
  e.prototype.checkRunState = function () {
    var t = this.snakeMgr.getHero();
    var e = null;
    switch (h.default._runState) {
      case c.aw.RunState.None:
        return true;
      case c.aw.RunState.Revive1:
        h.default.setRunState(c.aw.RunState.Revive2);
        if (!h.default.isMode(c.aw.Mode.Snake_Hole)) {
          var i = Math.floor(t._rwdVal);
          var o = 50 * (Math.floor(i / 50) + 1);
          e = {
            len: 10 * (o - i),
            rwd: o
          };
        }
        h.default.playVibrate();
        this.snakeMgr.showDeath(t, function () {
          p.default.instance.popRevive.setOpen(function (t, e) {
            if (t == 1) {
              if (e == 0) {
                h.default.setRunState(c.aw.RunState.Over1);
              } else if (e == 1) {
                h.default.setRunState(c.aw.RunState.Revive3);
              }
            }
          }, e);
        });
        break;
      case c.aw.RunState.Revive2:
        break;
      case c.aw.RunState.Revive3:
        h.default.setRunState(c.aw.RunState.None);
        this.snakeMgr.getHero().doRevive();
        break;
      case c.aw.RunState.Pass1:
        h.default.setRunState(c.aw.RunState.Pass2);
        this.doShowOver(true);
        break;
      case c.aw.RunState.Pass2:
      case c.aw.RunState.Pass3:
        break;
      case c.aw.RunState.Over1:
        h.default.setRunState(c.aw.RunState.Over2);
        this.doShowOver(false);
        break;
      case c.aw.RunState.Over2:
      case c.aw.RunState.Over3:
      case c.aw.RunState.Continue:
      case c.aw.RunState.Replay:
        break;
      case c.aw.RunState.Back:
      case c.aw.RunState.Menu:
        this.doBack();
        break;
      case c.aw.RunState.Next:
        t = f.default.randomRangeInt(0, c.default.Snake_BgCnt);
        var a = "";
        h.default._backFromGame = true;
        p.default.instance.ndGame.active = false;
        this.ndUIGame.active = false;
        switch (h.default._mode) {
          case 0:
            a = "Snake_Dragon";
            break;
          case 1:
            a = "Snake_Turtle";
            break;
          case 2:
            a = "Snake_Eagle";
            break;
          case 3:
            a = "Snake_Hole";
            break;
          default:
            a = "Snake_Endless";
        }
        console.log(a, "modename");
        if (a != "Snake_Hole") {
          h.default.setBgIdx(t);
          h.default.startGame(h.default._mode, 0);
          n.utils.StartGame("0", a);
          u.DBase.addPlayTime(true);
          p.default.instance.ndMenu.active = false;
        } else {
          console.log(h.default._lv, "l.default._lv");
          var s = h.default._lv;
          s++;
          h.default.startGame(c.aw.Mode.Snake_Hole, s);
          n.utils.StartGame(s + "", "Snake_Hole");
          p.default.instance.ndMapLv.active = false;
        }
        p.default.instance.ndGame.active = true;
    }
    return false;
  };
  e.prototype.doShowCustomAd = function () {
    return new Promise(function (t) {
      t(0);
    });
  };
  e.prototype.doShowMistake = function () {
    return new Promise(function (t) {
      t(0);
    });
  };
  e.prototype.doShowNavigate2_continue = function () {
    return new Promise(function (t) {
      t(0);
    });
  };
  e.prototype.doShowOver = function (t) {
    var e = this;
    return new Promise(function (i) {
      h.default._backFromGame = true;
      h.default._playGameTimes += 1;
      var o = e.snakeMgr.getHero();
      var a = {
        playTime: o._playTime
      };
      if (h.default.isMode(c.aw.Mode.Snake_Hole)) {
        if (!t) {
          return void i(h.default.setRunState(c.aw.RunState.Back), n.utils.GameFail(h.default._lv + "", "Snake_Hole"));
        }
        a.firstPass = u.DSnake.getHoleLvPassed() <= h.default._lv;
        u.DSnake.setHoleLvBestTime(h.default._lv, o._playTime);
      } else {
        a.kills = o._kills;
        a.len = Math.floor(o._score * o.getScoreRate_show());
        a.rwd = Math.floor(o._rwdVal);
        a.rwdRate = 1 + u.DSnake.getSkinPropVal(o._snake._skin, 1) / 100;
      }
      h.default.setOverInfo(a);
      if (h.default.isMode(c.aw.Mode.Snake_Hole)) {
        p.default.instance.popOver_hole.setOpen(function (t, e) {
          console.log(e, "e_hole");
          if (t == 1) {
            i(e == 1 ? h.default.setRunState(c.aw.RunState.Next) : h.default.setRunState(c.aw.RunState.Back));
          }
        });
      } else {
        p.default.instance.popOver.setOpen(function (t, e) {
          if (t == 1) {
            i(e == 1 ? h.default.setRunState(c.aw.RunState.Next) : h.default.setRunState(c.aw.RunState.Back));
          }
        });
      }
      u.DDaily.addProg(c.aw.Daily.PlayTimes, 1);
    });
  };
  e.prototype.doBack = function () {
    h.default._backFromGame = true;
    if (h.default.isMode(c.aw.Mode.Snake_Hole)) {
      p.default.instance.ndGame.active = false;
      p.default.instance.ndMapLv.active = true;
    } else {
      p.default.instance.ndGame.active = false;
      p.default.instance.ndMenu.active = true;
    }
  };
  l([C(cc.Node)], e.prototype, "ndUIGame", undefined);
  l([C(cc.Node)], e.prototype, "ndGameRoot", undefined);
  l([C(cc.Node)], e.prototype, "ndBgMgr", undefined);
  l([C(cc.Node)], e.prototype, "ndFoodMgr", undefined);
  l([C(cc.Node)], e.prototype, "ndHoleMgr", undefined);
  l([C(cc.Node)], e.prototype, "ndSnakeMgr", undefined);
  l([C(cc.Node)], e.prototype, "ndInsectMgr", undefined);
  l([C(cc.Node)], e.prototype, "ndEffectMgr", undefined);
  l([C(cc.Node)], e.prototype, "ndArrowMgr", undefined);
  l([C(cc.Node)], e.prototype, "ndAnimMgr", undefined);
  l([C(cc.Node)], e.prototype, "ndAddPlayer", undefined);
  l([C(I.default)], e.prototype, "spMenu", undefined);
  return l([A], e);
}(cc.Component);
s.default = L;