var o;
var n;
var a = (o = require("./PlatUtils")) && o.__esModule ? o : {
  default: o
};
var s = require("./Utils");
var r = require("./YZ_Constant");
var l = require("./Language");
var c = require;
var d = exports;
n = function (t, e) {
  return (n = Object.setPrototypeOf || {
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
var u = function (t, e) {
  function i() {
    this.constructor = t;
  }
  n(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var h = function (t, e, i, o) {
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
Object.defineProperty(d, "__esModule", {
  value: true
});
var f = c("UIPop");
var _ = c("GameRun");
var p = c("Tools");
var g = c("DSave");
var v = c("DConfig");
var y = c("UIMoney");
var m = c("UIMgr");
var w = c("LanguageData");
var S = c("UIGame");
var I = cc._decorator;
var b = I.ccclass;
var A = I.property;
var C = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.uiGame = null;
    e.lbRwdVal = null;
    e.lbRwdRate = null;
    e.lbKills = null;
    e.lbLen = null;
    e.lbADTime = null;
    e.lbRankLable = null;
    e.lbKills_best = null;
    e.lbLen_best = null;
    e.lbRwdVal_best = null;
    e.ndShareBtn = null;
    e.ndShareRwd = null;
    e.ndEffect = null;
    e.ndADTimes = null;
    e.ndNeedle = null;
    e.pfGoldBoom = null;
    e.pfGold = null;
    e.pfDiamond = null;
    e.uiMoney = null;
    e.overAnim = null;
    e._rwdVal = 0;
    e._rwdRate = 1;
    e._step = 0;
    e._showRwdVal = 0;
    e._showRwdVal_dst = 0;
    e._collects = [];
    e.ad_times = 2;
    e.rankX = [-66, -22, 22, 66];
    e.ndCollect = null;
    e.spCollectTxt = null;
    e.CollectTxtArr = [];
    return e;
  }
  u(e, t);
  e.prototype.onEnable = function () {
    var t = this;
    this._rwdVal = Math.floor(_.default._overInfo.rwd);
    this._rwdRate = _.default._overInfo.rwdRate;
    this._step = 0;
    this._showRwdVal = this._rwdVal;
    this._showRwdVal_dst = this._rwdVal;
    this._collects = [];
    if (l.languageSelect.curLanguage == "tcssddj_en") {
      this.overAnim.setSkin("en");
    } else {
      this.overAnim.setSkin("cn");
    }
    this.overAnim.setAnimation(0, "chuchang2-1", false);
    this.overAnim.setCompleteListener(function () {
      t.overAnim.setAnimation(0, "daiji2-1", true);
    });
    this.updateBest();
    this.lbRwdVal.string = "" + this._showRwdVal;
    this.lbRankLable.string = "" + this.uiGame.playerRankNum;
    this.lbRwdRate.string = "x" + this._rwdRate.toFixed(1);
    this.lbKills.string = "" + _.default._overInfo.kills;
    this.lbLen.string = "" + _.default._overInfo.len;
    this.setTouchStop(false);
    _.default.stopBGM();
    _.default.playEFM("ef_ui_statistic");
    this.ndShareBtn.active = false;
    this.ndShareRwd.active = false;
    this.ndCollect.active = false;
    this.ndCollect.opacity = 0;
    this.showAd();
    this.refreshUI();
    var e = this.ndADTimes.width;
    var i = Math.floor(Math.random() * (0 - e) + e) - 0.5 * e;
    var o = (0.5 * e - i) / 500;
    this.ndNeedle.x = i;
    cc.tween(this.ndNeedle).to(o, {
      x: 0.5 * e
    }).repeat(999, cc.tween().to(1, {
      x: 0.5 * -e
    }).to(1, {
      x: 0.5 * e
    })).start();
    console.log(v.aw.Mode.Snake_Dragon, "d.aw.Mode.Snake_Dragon");
    if (_.default.isMode(v.aw.Mode.Snake_Dragon)) {
      s.utils.GameFail("0", "Snake_Dragon");
    }
    if (_.default.isMode(v.aw.Mode.Snake_Turtle)) {
      s.utils.GameFail("0", "Snake_Turtle");
    }
    if (_.default.isMode(v.aw.Mode.Snake_Eagle)) {
      s.utils.GameFail("0", "Snake_Eagle");
    }
    if (_.default.isMode(v.aw.Mode.Snake_Endless)) {
      s.utils.GameFail("0", "Snake_Endless");
    }
  };
  e.prototype.onDisable = function () {
    this.hideAD();
  };
  e.prototype.refreshUI = function () {
    if (a.default.IsWechat || a.default.IsOPPO || a.default.IsVIVO) {
      var t = this.uiMoney.node.getComponent(cc.Widget);
      t.isAlignRight = true;
      t.right = 228;
      t.updateAlignment();
    }
  };
  e.prototype.updateBest = function () {
    if (g.DBase.getBestLength() < _.default._overInfo.len) {
      g.DBase.setBestLength(_.default._overInfo.len);
    }
    if (g.DBase.getBestKill() < _.default._overInfo.kills) {
      g.DBase.setBestKill(_.default._overInfo.kills);
    }
    if (g.DBase.getBestIncome() < this._showRwdVal_dst) {
      g.DBase.setBestIncome(this._showRwdVal_dst);
    }
    this.lbLen_best.string = "" + g.DBase.getBestLength();
    this.lbKills_best.string = "" + g.DBase.getBestKill();
    this.lbRwdVal_best.string = "" + g.DBase.getBestIncome();
  };
  e.prototype.showAd = function () {
    s.utils.adManager.hideCustomAd({
      location: 3
    });
    s.utils.adManager.hideCustomAd({
      location: 4
    });
    s.utils.adManager.HideBanner(r.BannerLocation.Game);
    s.utils.adManager.showCustomAd({
      location: 5
    });
    s.utils.adManager.showCustomAd({
      location: 6
    });
    setTimeout(function () {
      s.utils.adManager.ShowBanner(r.BannerLocation.Over);
    }, 1000);
  };
  e.prototype.hideAD = function () {
    s.utils.adManager.hideCustomAd({
      location: 5
    });
    s.utils.adManager.hideCustomAd({
      location: 6
    });
    s.utils.adManager.HideBanner(r.BannerLocation.Over);
  };
  e.prototype.update = function (t) {
    var e;
    var i = this;
    if (this.isOpened()) {
      if (this._step == 0) {
        this._step = 1;
        i._step = 2;
      } else if (this._step == 2) {
        this._step = 3;
        this._showRwdVal_dst = Math.floor(this._rwdVal * this._rwdRate);
      } else if (this._step == 3) {
        if (this._showRwdVal < this._showRwdVal_dst) {
          var o = this._showRwdVal_dst - this._showRwdVal;
          var n = Math.floor(o / 20);
          n = p.default.getRange(n, 2, 20);
          this._showRwdVal += n;
          if (this._showRwdVal >= this._showRwdVal_dst) {
            this._showRwdVal = this._showRwdVal_dst;
            this._step = 4;
          }
          this.lbRwdVal.string = "" + this._showRwdVal;
        } else {
          this._showRwdVal = this._showRwdVal_dst;
          this._step = 4;
          this.lbRwdVal.string = "" + this._showRwdVal;
        }
      } else if (this._step == 4) {
        this._step = 5;
        this._step = 6;
      } else if (this._step == 7) {
        if (this._collects.length <= 0) {
          this._step = 9;
          this.setTouchStop(true);
          return void cc.tween(this.node).delay(0.5).call(function () {
            i.setClose(0);
          }).start();
        }
      } else if (this._step == 8) {
        if (this._collects.length <= 0) {
          this._step = 9;
          this.setTouchStop(true);
          return void cc.tween(this.node).delay(0.5).call(function () {
            i.setClose(1);
          }).start();
        }
      } else if (this._step == 9) {
        return;
      }
      for (var a = 0, s = this._collects.length, r = function (e) {
          var i = l._collects[e];
          if (!i) {
            a += 1;
          }
          i.wt -= t;
          if (i.wt > 0) {
            if (a > 0) {
              l._collects[e - a] = l._collects[e];
            }
            return "continue";
          }
          var o = cc.instantiate(i.prefab);
          l.ndEffect.addChild(o);
          o.setPosition(i.src);
          cc.tween(o).to(i.time, {
            x: i.dst.x,
            y: i.dst.y
          }).call(function () {
            g.DBase.addMoney(i.rwdType, i.rwdVal, true);
            o.removeFromParent();
          }).start();
          l._collects[e] = null;
          a += 1;
        }, l = this, c = 0; c < this._collects.length; c++) {
        r(c);
      }
      if (a > 0) {
        this._collects.splice(s - a, a);
      }
      e = (e = this.ndNeedle.x) < this.rankX[0] ? 2 : e < this.rankX[1] ? 3 : e < this.rankX[2] ? 5 : e < this.rankX[3] ? 2 : 3;
      if (this.ad_times != e) {
        this.ad_times = e;
        this.lbADTime.string = (this.ad_times * this._showRwdVal_dst).toString();
      }
    }
  };
  e.prototype.setCollectRwd = function (t) {
    var e = 5;
    if (t < e) {
      e = t;
    }
    for (var i = p.default.rltPos_node(this.ndEffect, this.lbRwdVal.node), o = p.default.rltPos_node(this.ndEffect, this.uiMoney.ndGoldIcon), n = i.sub(o).mag() / 1000, a = 0, s = 0; s < e; s++) {
      var r = Math.floor(t * (s + 1) / e);
      var l = {
        wt: 0.1 * s,
        prefab: this.pfGold,
        time: n,
        src: i,
        dst: o,
        rwdType: v.aw.Money.Golds,
        rwdVal: r - a
      };
      this._collects.push(l);
      a = r;
    }
    _.default.playEFM("ef_gold_move");
  };
  e.prototype.setCollectShareRwd = function (t) {
    var e = 5;
    if (t < e) {
      e = t;
    }
    for (var i = p.default.rltPos_node(this.ndEffect, this.ndShareRwd), o = p.default.rltPos_node(this.ndEffect, this.uiMoney.ndDiamondIcon), n = i.sub(o).mag() / 1000, a = 0, s = 0; s < e; s++) {
      var r = Math.floor(t * (s + 1) / e);
      var l = {
        wt: 0.1 * s,
        prefab: this.pfDiamond,
        time: n,
        src: i,
        dst: o,
        rwdType: v.aw.Money.Diamonds,
        rwdVal: r - a
      };
      this._collects.push(l);
      a = r;
    }
  };
  e.prototype.showCollectTime = function () {
    this.ndCollect.active = true;
    console.log(this.ad_times, "this.ad_times");
    this.spCollectTxt.spriteFrame = this.ad_times == 2 ? this.CollectTxtArr[0] : this.ad_times == 3 ? this.CollectTxtArr[1] : this.CollectTxtArr[2];
    cc.tween(this.ndCollect).to(0, {
      scale: 2,
      opacity: 0
    }).to(0.2, {
      scale: 0.8,
      opacity: 255
    }).to(0.2, {
      scale: 1,
      opacity: 255
    }).start();
  };
  e.prototype.onClick_free = function () {
    if (this._step == 6) {
      this.setCollectRwd(this._showRwdVal_dst);
      this._step = 8;
      _.default.playEFM("ef_ui_button");
    }
    this.ndNeedle.stopAllActions();
  };
  e.prototype.onClick_home = function () {
    if (this._step == 6) {
      this.setCollectRwd(this._showRwdVal_dst);
      this._step = 7;
      _.default.playEFM("ef_ui_button");
    }
    this.ndNeedle.stopAllActions();
  };
  e.prototype.onClick_ad = function () {
    var t = this;
    var e = this;
    this.ndNeedle.pauseAllActions();
    console.log("当前倍数：", this.ad_times);
    if (m.default.instance.isDebug) {
      this.showCollectTime();
      e.setCollectRwd(this.ad_times * e._showRwdVal_dst);
      e._step = 8;
      g.DDaily.addProg(v.aw.Daily.WatchAds, 1);
      this.ndNeedle.stopAllActions();
    } else if (this._step == 6) {
      s.utils.adManager.ShowVideo(function (i) {
        if (i) {
          t.showCollectTime();
          e.setCollectRwd(t.ad_times * e._showRwdVal_dst);
          e._step = 8;
          g.DDaily.addProg(v.aw.Daily.WatchAds, 1);
          t.ndNeedle.stopAllActions();
        } else {
          if (m.default.instance.tipsNode.active == 0) {
            m.default.instance.tipsNode.active = true;
            m.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = w.t("tip.video");
            setTimeout(function () {
              m.default.instance.tipsNode.active = false;
            }, 1500);
          }
          t.ndNeedle.resumeAllActions();
        }
      });
      _.default.playEFM("ef_ui_button");
    }
  };
  e.prototype.onClick_share = function () {
    var t = this;
    s.utils.share(function (e) {
      if (e) {
        t.setCollectShareRwd(200);
        t.ndShareBtn.active = false;
        t.ndShareRwd.active = false;
      } else if (m.default.instance.tipsNode.active == 0) {
        m.default.instance.tipsNode.active = true;
        m.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = w.t("tip.share");
        setTimeout(function () {
          m.default.instance.tipsNode.active = false;
        }, 1500);
      }
    });
    _.default.playEFM("ef_ui_button");
  };
  h([A(cc.Label)], e.prototype, "lbRwdVal", undefined);
  h([A(cc.Label)], e.prototype, "lbRwdRate", undefined);
  h([A(cc.Label)], e.prototype, "lbKills", undefined);
  h([A(cc.Label)], e.prototype, "lbLen", undefined);
  h([A(cc.Label)], e.prototype, "lbADTime", undefined);
  h([A(cc.Label)], e.prototype, "lbRankLable", undefined);
  h([A(cc.Label)], e.prototype, "lbKills_best", undefined);
  h([A(cc.Label)], e.prototype, "lbLen_best", undefined);
  h([A(cc.Label)], e.prototype, "lbRwdVal_best", undefined);
  h([A(cc.Node)], e.prototype, "ndShareBtn", undefined);
  h([A(cc.Node)], e.prototype, "ndShareRwd", undefined);
  h([A(cc.Node)], e.prototype, "ndEffect", undefined);
  h([A(cc.Node)], e.prototype, "ndADTimes", undefined);
  h([A(cc.Node)], e.prototype, "ndNeedle", undefined);
  h([A(cc.Node)], e.prototype, "ndCollect", undefined);
  h([A(cc.Sprite)], e.prototype, "spCollectTxt", undefined);
  h([A([cc.SpriteFrame])], e.prototype, "CollectTxtArr", undefined);
  h([A(sp.Skeleton)], e.prototype, "overAnim", undefined);
  h([A(cc.Prefab)], e.prototype, "pfGoldBoom", undefined);
  h([A(cc.Prefab)], e.prototype, "pfGold", undefined);
  h([A(cc.Prefab)], e.prototype, "pfDiamond", undefined);
  h([A(y.default)], e.prototype, "uiMoney", undefined);
  h([A(S.default)], e.prototype, "uiGame", undefined);
  return h([b], e);
}(f.default);
d.default = C;