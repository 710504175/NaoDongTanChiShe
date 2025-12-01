var o = l(require("./PlatUtils"));
var n = require("./Utils");
var a = require("./YZ_Constant");
var s = l(require("./YouWanAnalytics"));
var r = require("./Language");
function l(t) {
  if (t && t.__esModule) {
    return t;
  } else {
    return {
      default: t
    };
  }
}
var c;
var d = require;
var u = exports;
c = function (t, e) {
  return (c = Object.setPrototypeOf || {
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
var h = function (t, e) {
  function i() {
    this.constructor = t;
  }
  c(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var f = function (t, e, i, o) {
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
Object.defineProperty(u, "__esModule", {
  value: true
});
var _ = d("DConfig");
d("DRes");
var p = d("DSave");
var g = d("GameRun");
var v = d("Tools");
var y = d("PopSkinUpgrade");
var m = d("UIMgr");
var w = d("UIMoney");
var S = d("UIScene");
var I = cc._decorator;
var b = I.ccclass;
var A = I.property;
var C = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.armSkin = null;
    e.uiMiney = null;
    e.ndTaskRedDot = null;
    e.ndLevelUpRedDot = null;
    e.ndFirstHand = null;
    e.PopSkinUpgrade = null;
    e.Ndtitle = null;
    e.NdMoney = null;
    e._skinIdx = 0;
    e._step = 0;
    e.isStartGame = false;
    e.taskCompeltCount = 0;
    e.UIAnims = [];
    return e;
  }
  var i;
  h(e, t);
  i = e;
  e.prototype.onLoad = function () {};
  e.prototype.onEnable = function () {
    var t = this;
    this._skinIdx = p.DSnake.getSkinIdx();
    this.armSkin.playAnimation("skin_ui_" + this._skinIdx, 0);
    ++i.EnterTimes;
    this.setTouchStop(false);
    g.default.playBGM("bg_game");
    this.doEnter();
    n.utils.registerServerInitEvent(function () {
      t.showAd();
    });
    this.refreshUI();
    this._step = 0;
    this.isStartGame = false;
  };
  e.prototype.showAd = function () {
    n.utils.showPrivacyWidget({
      parent: this.node,
      top: 120,
      left: 220,
      scale: 0.8,
      color: cc.Color.BLACK
    });
    n.utils.showMoreGamesWidget({
      parent: this.node,
      bottom: 220,
      left: 200,
      scale: 0.6
    });
    n.utils.adManager.ShowBanner(a.BannerLocation.Home);
    n.utils.adManager.showCustomAd({
      location: 1
    });
    n.utils.adManager.showCustomAd({
      location: 2
    });
  };
  e.prototype.hideAd = function () {
    n.utils.adManager.HideBanner(a.BannerLocation.Home);
    n.utils.adManager.hideCustomAd({
      location: 1
    });
    n.utils.adManager.hideCustomAd({
      location: 2
    });
  };
  e.prototype.onDisable = function () {
    this.hideAd();
  };
  e.prototype.refreshUI = function () {
    var t;
    t = r.languageSelect.curLanguage == "tcssddj_zh" ? "ch" : "en";
    for (var e = 0; e < this.UIAnims.length; e++) {
      this.UIAnims[e].setSkin(t);
    }
    if (o.default.IsWechat || o.default.IsOPPO || o.default.IsVIVO) {
      var i = this.NdMoney.getComponent(cc.Widget);
      i.isAlignRight = true;
      i.right = 435;
      i.updateAlignment();
    }
  };
  e.prototype.update = function () {
    var t = p.DDaily.getAllProg();
    if (this._step == 0) {
      this._step = 1;
      console.log(p.DBase.isFirstPlay());
      this.ndFirstHand.active = p.DBase.isFirstPlay() == 1;
      this._step = 10;
    } else if (this._step == 10) {
      this._step = 20;
      do {
        if (!g.default._backFromGame) {
          break;
        }
        g.default._backFromGame = false;
        if (Math.floor(g.default._playGameTimes % 2) != 0) {
          break;
        }
        this._step = 11;
        console.log("返回弹出");
      } while (0);
    } else if (this._step == 20) {
      this._step = -1;
      var e = new Date().getTime();
      if (i.EnterTimes <= 1) {
        i.GuessYouLikeTime = e;
      } else if (e - i.GuessYouLikeTime > 120000) {
        i.GuessYouLikeTime = e;
      }
    }
    var o = p.DSnake.getSkinIdx();
    if (o != this._skinIdx) {
      this._skinIdx = o;
      this.armSkin.playAnimation("skin_ui_" + this._skinIdx, 0);
    }
    for (var n = 0; n < t.length; n++) {
      this.ndTaskRedDot.active = p.DDaily.hasProgFinish();
    }
    for (var a = 0; a < this.PopSkinUpgrade.skinProps.length; a++) {
      var s = p.DSnake.getSkinPropLv(o, a);
      var r = 100 + 50 * s;
      this.ndLevelUpRedDot.active = p.DBase.getMoney(_.aw.Money.Golds) > r || s == 5;
    }
  };
  e.prototype.onClick_daily = function () {
    s.default.EventWithName("点击按钮——每日任务");
    m.default.instance.popDaily.setOpen(null);
    g.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_setting = function () {
    m.default.instance.popSetting.setOpen(null);
    g.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_sign = function () {
    s.default.EventWithName("点击按钮——签到");
    m.default.instance.popSign.setOpen(null);
    g.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_skinShop = function () {
    var t = this;
    s.default.EventWithName("点击按钮——进入商店");
    m.default.instance.popSkinShop.setOpen(function (e, i) {
      console.log(e, "e????");
      if (e == 1) {
        if (i == 1) {
          t.onClick_startGame();
        }
        s.default.EventWithName("点击按钮，无尽模式——商店按钮");
      }
    });
    g.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_skinUpgrade = function () {
    s.default.EventWithName("点击按钮——皮肤升级");
    m.default.instance.popSkinUpgrade.setOpen(null);
    g.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_onlineRwd = function () {
    s.default.EventWithName("点击按钮——在线奖励");
    m.default.instance.popOnlineRwd.setOpen(null);
    g.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_jackpot = function () {
    s.default.EventWithName("点击按钮——抽奖");
    m.default.instance.popJackpot.setOpen(function () {});
    g.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_modeEndless = function () {
    var t = this;
    var e = v.default.randomRangeInt(0, _.default.Snake_BgCnt);
    s.default.EventWithName("点击按钮——无尽模式");
    if (t.isStartGame != 1) {
      t.isStartGame = true;
      g.default.setBgIdx(e);
      g.default.startGame(_.aw.Mode.Snake_Endless, 0);
      n.utils.StartGame("0", "Snake_Endless");
      this.setTouchStop(true);
      t.doShowTrialSkin().then(function () {
        p.DBase.addPlayTime(true);
        t.doEnterGame();
      });
      g.default.playEFM("ef_ui_button");
    }
  };
  e.prototype.onClick_modeHole = function () {
    var t = this;
    var e = v.default.randomRangeInt(0, _.default.Snake_BgCnt);
    if (t.isStartGame != 1) {
      s.default.EventWithName("点击按钮——马桶人模式");
      t.isStartGame = true;
      g.default.setBgIdx(e);
      g.default.startGame(_.aw.Mode.Snake_Hole, 0);
      this.setTouchStop(true);
      this.doExit(function () {
        t.node.active = false;
        m.default.instance.ndMapLv.active = true;
      });
      g.default.playEFM("ef_ui_button");
    }
  };
  e.prototype.onClick_moreMode = function () {
    var t = this;
    var e = -1;
    var i = "";
    var o = v.default.randomRangeInt(0, 3);
    if (t.isStartGame != 1 && (t.isStartGame = true, s.default.EventWithName("点击按钮——怪物攻击模式"), cc.log("more mode idx = ", o), o == 0 ? (e = _.aw.Mode.Snake_Dragon, i = "Snake_Dragon") : o == 1 ? (e = _.aw.Mode.Snake_Turtle, i = "Snake_Turtle") : o == 2 && (e = _.aw.Mode.Snake_Eagle, i = "Snake_Eagle"), e >= 0)) {
      var a = v.default.randomRangeInt(0, _.default.Snake_BgCnt);
      g.default.setBgIdx(a);
      g.default.startGame(e, 0);
      n.utils.StartGame("0", i);
      p.DBase.addPlayTime(true);
      t.setTouchStop(true);
      t.doEnterGame();
      g.default.playEFM("ef_ui_button");
    }
  };
  e.prototype.onClick_round = function () {
    var t = this;
    this.doExit(function () {
      s.default.EventWithName("点击按钮——矿山模式");
      t.node.active = false;
      m.default.instance.ndRound.active = true;
    });
    g.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_navigate = function () {};
  e.prototype.onClick_startGame = function () {
    var t = this;
    var e = v.default.randomRangeInt(0, _.default.Snake_BgCnt);
    if (t.isStartGame != 1) {
      t.isStartGame = true;
      g.default.setBgIdx(e);
      g.default.startGame(_.aw.Mode.Snake_Endless, 0);
      n.utils.StartGame("0", "Snake_Endless");
      this.setTouchStop(true);
      p.DBase.addPlayTime(true);
      t.doEnterGame();
    }
  };
  e.prototype.doShowCustomAd = function (t) {
    if (t === undefined) {
      t = false;
    }
    return new Promise(function (t) {
      t(0);
    });
  };
  e.prototype.doShowMistake = function () {
    return new Promise(function (t) {
      t(0);
    });
  };
  e.prototype.doShowLucky = function () {
    return new Promise(function (t) {
      console.log(t, "t");
      t(1);
    });
  };
  e.prototype.doShowTrialSkin = function () {
    return new Promise(function (t) {
      var e = m.default.instance.popTrialSkin;
      console.log(p.DBase.getPlayTime(), "c.DBase.getPlayTime()");
      if (e.initTrialSkins() && p.DBase.getPlayTime() != 0 && n.utils.getConfigIntValue("canShow_Trial_Skin_Times") >= 0 && p.DBase.getPlayTime() >= n.utils.getConfigIntValue("canShow_Trial_Skin_Times")) {
        e.setOpen(function (e) {
          if (e == 1) {
            t(0);
          }
        });
      } else {
        t(1);
      }
    });
  };
  e.prototype.doEnterGame = function () {
    var t = this;
    if (this.aniMain.getAnimationState(this.aniMain.defaultClip.name).isPlaying == 1) {
      t.isStartGame = false;
    } else {
      this.doExit(function () {
        t.isStartGame = false;
        t.node.active = false;
        m.default.instance.ndGame.active = true;
      });
    }
    console.log(this.isStartGame, "isStartGame2");
  };
  e.EnterTimes = 0;
  e.GuessYouLikeTime = 0;
  f([A(dragonBones.ArmatureDisplay)], e.prototype, "armSkin", undefined);
  f([A(w.default)], e.prototype, "uiMiney", undefined);
  f([A(y.default)], e.prototype, "PopSkinUpgrade", undefined);
  f([A(cc.Node)], e.prototype, "ndTaskRedDot", undefined);
  f([A(cc.Node)], e.prototype, "ndLevelUpRedDot", undefined);
  f([A(cc.Node)], e.prototype, "ndFirstHand", undefined);
  f([A(cc.Node)], e.prototype, "Ndtitle", undefined);
  f([A(cc.Node)], e.prototype, "NdMoney", undefined);
  f([A(sp.Skeleton)], e.prototype, "UIAnims", undefined);
  return i = f([b], e);
}(S.default);
u.default = C;