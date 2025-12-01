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
var d = a("DSave");
var u = a("GameRun");
var h = a("UIMgr");
var f = a("LanguageData");
var _ = cc._decorator;
var p = _.ccclass;
var g = _.property;
var v = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.lbLv = null;
    e.lbLvProg = null;
    e.lbVal = null;
    e.brLvProg = null;
    e.lbPrice = null;
    e.ndBtnGold = null;
    e.ndBtnAd = null;
    e.ndBtnMax = null;
    e._skinIdx = 0;
    e._propIdx = 0;
    e._price = 0;
    return e;
  }
  r(e, t);
  e.prototype.setInfo = function (t, e) {
    this._skinIdx = t;
    this._propIdx = e;
    this.refreshShow();
  };
  e.prototype.refreshShow = function () {
    var t = this._skinIdx;
    var e = this._propIdx;
    var i = d.DSnake.getSkinPropLv(t, e);
    var o = d.DSnake.getSkinPropLvMax(t, e);
    var n = d.DSnake.getSkinPropVal(t, e);
    var a = 5;
    if (i > 1) {
      a = 5 * Math.floor((i - 1) / 5) + 5;
    }
    this.lbLv.string = i;
    this.lbLvProg.string = i + "_" + a;
    this._price = 100 + 50 * i;
    this.lbPrice.string = "" + this._price;
    var s = i % 5;
    if (i > 0 && s == 0) {
      s = 5;
    }
    this.brLvProg.progress = s / 5;
    if (this._propIdx == 0) {
      this.lbVal.string = "" + n;
    } else {
      this.lbVal.string = n + "%";
    }
    this.ndBtnMax.active = i >= o;
    this.ndBtnGold.active = i < o && i != a;
    this.ndBtnAd.active = i < o && i == a;
  };
  e.prototype.onClick_gold = function () {
    if (d.DBase.addMoney(c.aw.Money.Golds, -this._price)) {
      d.DSnake.doSkinPropUpgrade(this._skinIdx, this._propIdx);
      this.refreshShow();
      u.default.playEFM("ef_ui_claim");
    } else {
      h.default.instance.popGift.setOpen(null, {
        index: c.aw.GiftIndex.Gold
      });
    }
  };
  e.prototype.onClick_ad = function () {
    var t = this;
    if (h.default.instance.isDebug) {
      d.DSnake.doSkinPropUpgrade(t._skinIdx, t._propIdx);
      t.refreshShow();
      return void d.DDaily.addProg(c.aw.Daily.WatchAds, 1);
    }
    n.utils.adManager.ShowVideo(function (e) {
      if (e) {
        d.DSnake.doSkinPropUpgrade(t._skinIdx, t._propIdx);
        t.refreshShow();
        d.DDaily.addProg(c.aw.Daily.WatchAds, 1);
      } else if (h.default.instance.tipsNode.active == 0) {
        h.default.instance.tipsNode.active = true;
        h.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = f.t("tip.video");
        setTimeout(function () {
          h.default.instance.tipsNode.active = false;
        }, 1500);
      }
    });
    u.default.playEFM("ef_ui_claim");
  };
  l([g(cc.Label)], e.prototype, "lbLv", undefined);
  l([g(cc.Label)], e.prototype, "lbLvProg", undefined);
  l([g(cc.Label)], e.prototype, "lbVal", undefined);
  l([g(cc.ProgressBar)], e.prototype, "brLvProg", undefined);
  l([g(cc.Label)], e.prototype, "lbPrice", undefined);
  l([g(cc.Node)], e.prototype, "ndBtnGold", undefined);
  l([g(cc.Node)], e.prototype, "ndBtnAd", undefined);
  l([g(cc.Node)], e.prototype, "ndBtnMax", undefined);
  return l([p], e);
}(cc.Component);
s.default = v;