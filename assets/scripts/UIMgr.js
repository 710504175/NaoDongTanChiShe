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
a("GameRun");
var c = a("UIPop");
var d = cc._decorator;
var u = d.ccclass;
var h = d.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndMenu = null;
    e.ndRound = null;
    e.ndMapLv = null;
    e.ndGame = null;
    e.ndTeachs = null;
    e.popRevive = null;
    e.popPause = null;
    e.ndMatching = null;
    e.popSkinShop = null;
    e.popSkinUpgrade = null;
    e.popOver = null;
    e.popOver_hole = null;
    e.popGetShow = null;
    e.popSign = null;
    e.popDaily = null;
    e.popOnlineRwd = null;
    e.popMoreMode = null;
    e.popGift = null;
    e.popTrialSkin = null;
    e.popJackpot = null;
    e.popSetting = null;
    e.tipsNode = null;
    e.sfItemIcons = [];
    e.ndBaseSnake = null;
    e.ndBaseFood = null;
    e.ndBaseHole = null;
    e.ndBaseMiniMapPoint = null;
    e.ndBaseInsect_beetle = null;
    e.ndBaseInsect_spider = null;
    e.ndBaseKillShow = null;
    e.ndBaseSkill_eagle = null;
    e.ndBlustEffect = null;
    e.pfFoodAnim = null;
    e.pfShowPoint = null;
    e.pfDeathEffect = null;
    e.pfBossArrow = null;
    e.isDebug = false;
    e._effectPool = new cc.NodePool();
    e._showPointPool = new cc.NodePool();
    e._DeathEffectPool = new cc.NodePool();
    return e;
  }
  var i;
  r(e, t);
  i = e;
  e.prototype.onLoad = function () {
    i.instance = this;
    this.initEffectPool();
    this.initShowPointPool();
    this.initDeathEffectPool();
    cc.systemEvent.on(cc.SystemEvent.EventType.KEY_UP, function (t) {
      cc.log("------systemEvent", t);
      if (t && t.keyCode == cc.macro.KEY.back) {
        cc.log("------systemEvent back");
        n.utils.GameExit();
      }
    }, this);
    cc.game.on(cc.game.EVENT_SHOW, function () {
      console.log("cc.game.on ----- cc.game.EVENT_SHOW");
    });
  };
  e.prototype.onDisable = function () {
    this.ClearEffect();
    this.ClearShowPoint();
    this.ClearDeathEffect();
    cc.systemEvent.off(cc.SystemEvent.EventType.KEY_UP);
  };
  e.prototype.initEffectPool = function () {
    var t = cc.instantiate(this.pfFoodAnim);
    this.StoreEffect(t);
  };
  e.prototype.getEffect = function () {
    if (this._effectPool.size > 0) {
      return this._effectPool.get();
    } else {
      return cc.instantiate(this.pfFoodAnim);
    }
  };
  e.prototype.StoreEffect = function (t) {
    this._effectPool.put(t);
  };
  e.prototype.ClearEffect = function () {
    this._effectPool.clear();
  };
  e.prototype.initShowPointPool = function () {
    var t = cc.instantiate(this.pfShowPoint);
    this.StoreShowPoint(t);
  };
  e.prototype.getShowPoint = function () {
    if (this._showPointPool.size > 0) {
      return this._showPointPool.get();
    } else {
      return cc.instantiate(this.pfShowPoint);
    }
  };
  e.prototype.StoreShowPoint = function (t) {
    this._showPointPool.put(t);
  };
  e.prototype.ClearShowPoint = function () {
    this._showPointPool.clear();
  };
  e.prototype.initDeathEffectPool = function () {
    var t = cc.instantiate(this.pfDeathEffect);
    this.StoreDeathEffect(t);
  };
  e.prototype.getDeathEffect = function () {
    if (this._DeathEffectPool.size > 0) {
      return this._DeathEffectPool.get();
    } else {
      return cc.instantiate(this.pfDeathEffect);
    }
  };
  e.prototype.StoreDeathEffect = function (t) {
    this._DeathEffectPool.put(t);
  };
  e.prototype.ClearDeathEffect = function () {
    this._DeathEffectPool.clear();
  };
  e.instance = null;
  l([h(cc.Node)], e.prototype, "ndMenu", undefined);
  l([h(cc.Node)], e.prototype, "ndRound", undefined);
  l([h(cc.Node)], e.prototype, "ndMapLv", undefined);
  l([h(cc.Node)], e.prototype, "ndGame", undefined);
  l([h(cc.Node)], e.prototype, "ndTeachs", undefined);
  l([h(cc.Node)], e.prototype, "ndMatching", undefined);
  l([h(cc.Node)], e.prototype, "tipsNode", undefined);
  l([h(c.default)], e.prototype, "popRevive", undefined);
  l([h(c.default)], e.prototype, "popPause", undefined);
  l([h(c.default)], e.prototype, "popSkinShop", undefined);
  l([h(c.default)], e.prototype, "popSkinUpgrade", undefined);
  l([h(c.default)], e.prototype, "popOver", undefined);
  l([h(c.default)], e.prototype, "popOver_hole", undefined);
  l([h(c.default)], e.prototype, "popGetShow", undefined);
  l([h(c.default)], e.prototype, "popSign", undefined);
  l([h(c.default)], e.prototype, "popDaily", undefined);
  l([h(c.default)], e.prototype, "popOnlineRwd", undefined);
  l([h(c.default)], e.prototype, "popMoreMode", undefined);
  l([h(c.default)], e.prototype, "popGift", undefined);
  l([h(c.default)], e.prototype, "popTrialSkin", undefined);
  l([h(c.default)], e.prototype, "popJackpot", undefined);
  l([h(c.default)], e.prototype, "popSetting", undefined);
  l([h([cc.SpriteFrame])], e.prototype, "sfItemIcons", undefined);
  l([h(cc.Node)], e.prototype, "ndBaseSnake", undefined);
  l([h(cc.Node)], e.prototype, "ndBaseFood", undefined);
  l([h(cc.Node)], e.prototype, "ndBaseHole", undefined);
  l([h(cc.Node)], e.prototype, "ndBaseMiniMapPoint", undefined);
  l([h(cc.Node)], e.prototype, "ndBaseInsect_beetle", undefined);
  l([h(cc.Node)], e.prototype, "ndBaseInsect_spider", undefined);
  l([h(cc.Node)], e.prototype, "ndBaseKillShow", undefined);
  l([h(cc.Node)], e.prototype, "ndBaseSkill_eagle", undefined);
  l([h(cc.Node)], e.prototype, "ndBlustEffect", undefined);
  l([h(cc.Prefab)], e.prototype, "pfFoodAnim", undefined);
  l([h(cc.Prefab)], e.prototype, "pfShowPoint", undefined);
  l([h(cc.Prefab)], e.prototype, "pfDeathEffect", undefined);
  l([h(cc.Prefab)], e.prototype, "pfBossArrow", undefined);
  return i = l([u], e);
}(cc.Component);
s.default = f;