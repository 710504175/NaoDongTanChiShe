var o;
var n = require("./Utils");
var a = require("./Language");
var s = require;
var r = exports;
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
var l = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var c = function (t, e, i, o) {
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
Object.defineProperty(r, "__esModule", {
  value: true
});
var d = s("DConfig");
var u = s("DRes");
var h = s("DSave");
var f = s("GameRun");
var _ = s("Tools");
var p = s("UIMgr");
var g = s("UIPop");
var v = s("LanguageData");
var y = cc._decorator;
var m = y.ccclass;
var w = y.property;
var S = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndItems = [];
    e.ndFocusShows = [];
    e.armSkin = null;
    e.armSkin_head = null;
    e.ndBtnAd = null;
    e.ndTimes = null;
    e.spSkinName = null;
    e.spSkinName2 = null;
    e.lbTimes = null;
    e.brTimes = null;
    e.ndFreeTime = null;
    e.lbFreeTime = null;
    e._skinIdx = 0;
    e._state = 0;
    e._itemIdx_cur = 0;
    e._itemIdx_dst = 0;
    e._itemIdx_timeSpace = 0;
    e._itemIdx_timer = 0;
    return e;
  }
  l(e, t);
  e.prototype.onEnable = function () {
    this.setItemIdxCur(0);
    this._itemIdx_dst = this._itemIdx_cur;
    this._state = 0;
    this.refreshShow();
    this.setTouchStop(false);
    if (n.utils.getConfigByKey("jackpot_interstitial") == "true") {
      n.utils.adManager.ShowInterstitial();
    }
  };
  e.prototype.refreshShow = function () {
    this._skinIdx = -1;
    for (var t = 5; t < d.aw.SnakeSkin.Nor_Cnt; t++) {
      if (!h.DSnake.isSkinGet(t)) {
        this._skinIdx = t;
        break;
      }
    }
    if (this._skinIdx >= 0) {
      var e;
      var i = this.ndItems.length - 1;
      this.ndItems[i].active = true;
      this.ndTimes.active = true;
      var o = "skin_ui_" + this._skinIdx;
      var n = "skin_" + this._skinIdx;
      this.armSkin.playAnimation(o, 0);
      this.armSkin_head.playAnimation(n, 0);
      e = a.languageSelect.curLanguage;
      this.spSkinName.spriteFrame = u.DRes.getImage_snakeSkinName(this._skinIdx, 3, e);
      this.spSkinName2.spriteFrame = u.DRes.getImage_snakeSkinName(this._skinIdx, 1, e);
      this.lbTimes.string = "" + h.DBase.getJackpotSkinTimes();
      this.brTimes.progress = h.DBase.getJackpotSkinTimes() / 10;
    } else {
      this.armSkin.node.active = false;
      this.armSkin_head.node.active = false;
      this.spSkinName2.node.active = false;
      i = this.ndItems.length - 1;
      this.ndItems[i].active = false;
      this.ndTimes.active = false;
    }
  };
  e.prototype.setItemIdxCur = function (t) {
    this._itemIdx_cur = t;
    var e = this.ndFocusShows.length;
    if (this._skinIdx < 0) {
      e -= 1;
    }
    for (var i = this._itemIdx_cur % e, o = 0; o < this.ndFocusShows.length; o++) {
      this.ndFocusShows[o].active = i == o;
    }
    f.default.playEFM("ef_ui_jackpot");
  };
  e.prototype.update = function (t) {
    var e = this;
    var i = h.DBase.getJackpotFreeTimer();
    if (i > 0) {
      if (!this.lbFreeTime.node.active) {
        this.lbFreeTime.node.active = true;
      }
      this.lbFreeTime.string = _.default.timeFormat("MM_SS", i);
    } else {
      if (this.lbFreeTime.node.active) {
        this.lbFreeTime.node.active = false;
      }
      this.lbFreeTime.string = "";
    }
    if (this._state == 1) {
      var o = this._itemIdx_dst - this._itemIdx_cur;
      if (o > 0) {
        this._itemIdx_timer += t;
        if (this._itemIdx_timer >= this._itemIdx_timeSpace) {
          this.setItemIdxCur(this._itemIdx_cur + 1);
          this._itemIdx_timer = 0;
          this._itemIdx_timeSpace -= 0.05;
          if (o < 10) {
            this._itemIdx_timeSpace = 0.1 + 0.05 * (10 - o);
          }
          if (this._itemIdx_timeSpace < 0.1) {
            this._itemIdx_timeSpace = 0.1;
          }
        }
      } else {
        this._state = 0;
        this.setTouchStop(false);
        var n = this.ndItems.length;
        var a = this._itemIdx_cur % n;
        var s = [[d.aw.GetShow.Diamond, 100], [d.aw.GetShow.Gold, 2000], [d.aw.GetShow.AvoidDeath, 1], [d.aw.GetShow.Gold, 300], [d.aw.GetShow.Diamond, 200], [d.aw.GetShow.Gold, 1000], [d.aw.GetShow.Diamond, 500], [d.aw.GetShow.Skin, this._skinIdx]];
        if (s[a][0] == d.aw.GetShow.Gold) {
          h.DBase.addMoney(d.aw.Money.Golds, s[a][1]);
        } else if (s[a][0] == d.aw.GetShow.Diamond) {
          h.DBase.addMoney(d.aw.Money.Diamonds, s[a][1]);
        } else if (s[a][0] == d.aw.GetShow.AvoidDeath) {
          h.DBase.addItem(d.aw.Item.AvoidDeath, s[a][1]);
        } else if (s[a][0] == d.aw.GetShow.Skin) {
          h.DSnake.setSkinGet(this._skinIdx);
        }
        p.default.instance.popGetShow.setOpen(function (t) {
          if (t == 1) {
            e.refreshShow();
          }
        }, {
          type: s[a][0],
          value: s[a][1]
        });
      }
    }
  };
  e.prototype.onClick_close = function () {
    this.setTouchStop(true);
    this.setClose(0);
    f.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_free = function () {
    if (this.lbFreeTime.node.active) {
      if (p.default.instance.tipsNode.active == 0) {
        p.default.instance.tipsNode.active = true;
        p.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = v.t("wish.no");
        setTimeout(function () {
          p.default.instance.tipsNode.active = false;
        }, 1500);
      }
    } else {
      this.setTouchStop(true);
      this.doStart(true);
    }
  };
  e.prototype.onClick_ok = function () {
    var t = this;
    if (p.default.instance.isDebug) {
      t.setTouchStop(true);
      t.doStart(false);
      h.DDaily.addProg(d.aw.Daily.WatchAds, 1);
    } else {
      n.utils.adManager.ShowVideo(function (e) {
        if (e) {
          t.setTouchStop(true);
          t.doStart(false);
          h.DDaily.addProg(d.aw.Daily.WatchAds, 1);
        } else if (p.default.instance.tipsNode.active == 0) {
          p.default.instance.tipsNode.active = true;
          p.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = v.t("tip.video");
          setTimeout(function () {
            p.default.instance.tipsNode.active = false;
          }, 1500);
        }
      });
    }
    f.default.playEFM("ef_ui_button");
  };
  e.prototype.doStart = function (t) {
    var e = this.ndFocusShows.length;
    if (this._skinIdx < 0) {
      e -= 1;
    }
    var i = e - 1;
    var o = i;
    if (this._skinIdx < 0 || h.DBase.getJackpotSkinTimes() < 9) {
      o = 0;
      for (var n = [220, 123, 143, 51, 168, 214, 51, 30], a = _.default.randomRangeInt(0, 1000), s = 0; s < n.length && !(a < n[s]); s++) {
        a -= n[s];
        o += 1;
      }
      if (this._skinIdx < 0 && o == i) {
        o = 0;
      }
    }
    this.setItemIdxCur(this._itemIdx_cur % e);
    this._itemIdx_dst = 5 * e + o;
    this._itemIdx_timeSpace = 0.3;
    this._itemIdx_timer = 0;
    this._state = 1;
    if (t) {
      h.DBase.resetJackpotFreeTimer(false);
    }
    if (o == i) {
      h.DBase.addJackpotTimes(false);
      h.DBase.resetJackpotSkinTimes(true);
    } else {
      h.DBase.addJackpotTimes(true);
    }
  };
  c([w([cc.Node])], e.prototype, "ndItems", undefined);
  c([w([cc.Node])], e.prototype, "ndFocusShows", undefined);
  c([w(dragonBones.ArmatureDisplay)], e.prototype, "armSkin", undefined);
  c([w(dragonBones.ArmatureDisplay)], e.prototype, "armSkin_head", undefined);
  c([w(cc.Node)], e.prototype, "ndBtnAd", undefined);
  c([w(cc.Node)], e.prototype, "ndTimes", undefined);
  c([w(cc.Label)], e.prototype, "lbTimes", undefined);
  c([w(cc.ProgressBar)], e.prototype, "brTimes", undefined);
  c([w(cc.Node)], e.prototype, "ndFreeTime", undefined);
  c([w(cc.Label)], e.prototype, "lbFreeTime", undefined);
  c([w(cc.Sprite)], e.prototype, "spSkinName", undefined);
  c([w(cc.Sprite)], e.prototype, "spSkinName2", undefined);
  return c([m], e);
}(g.default);
r.default = S;