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
var f = a("UIPop");
var _ = a("LanguageData");
var p = cc._decorator;
var g = p.ccclass;
var v = p.property;
var y = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.armBox = null;
    e.ndTitles = [];
    e.ndIcons = [];
    e.lbVal = null;
    e.pfNoAdTip = null;
    e._index = 0;
    e._ndTip = null;
    return e;
  }
  r(e, t);
  e.prototype.onLoad = function () {
    this._ndTip = new cc.Node();
    this._ndTip.setPosition(0, 0);
    this.node.addChild(this._ndTip);
  };
  e.prototype.onEnable = function () {
    if (n.utils.getConfigByKey("gift_interstitial") == "true") {
      n.utils.adManager.ShowInterstitial();
    }
  };
  e.prototype.onDisable = function () {};
  e.prototype.reset = function (t) {
    if (t === undefined) {
      t = null;
    }
    this._index = t.index;
    for (var e = 0; e < c.aw.GiftIndex.COUNT; e++) {
      this.ndTitles[e].active = this._index == e;
      this.ndIcons[e].active = this._index == e;
    }
    h.default.instance.isDebug;
    this.lbVal.string = "x" + [200, 1500][this._index];
    this._ndTip.removeAllChildren();
    this.setTouchStop(false);
    u.default.playEFM("ef_ui_reward");
  };
  e.prototype.onClick_close = function () {
    this._ndTip.removeAllChildren();
    this.setClose(0);
    this.setTouchStop(true);
    u.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_get = function () {
    var t = this;
    h.default.instance.isDebug;
    n.utils.adManager.ShowVideo(function (e) {
      if (e) {
        var i = [[200, c.aw.Money.Diamonds, c.aw.GetShow.Diamond], [1500, c.aw.Money.Golds, c.aw.GetShow.Gold]];
        d.DBase.addMoney(i[t._index][1], i[t._index][0]);
        t.setClose(0);
        h.default.instance.popGetShow.setOpen(null, {
          type: i[t._index][2],
          value: i[t._index][0]
        });
        d.DDaily.addProg(c.aw.Daily.WatchAds, 1);
      } else if (h.default.instance.tipsNode.active == 0) {
        h.default.instance.tipsNode.active = true;
        h.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = _.t("tip.video");
        setTimeout(function () {
          h.default.instance.tipsNode.active = false;
        }, 1500);
      }
    });
    u.default.playEFM("ef_ui_claim");
  };
  l([v(dragonBones.ArmatureDisplay)], e.prototype, "armBox", undefined);
  l([v([cc.Node])], e.prototype, "ndTitles", undefined);
  l([v([cc.Node])], e.prototype, "ndIcons", undefined);
  l([v(cc.Label)], e.prototype, "lbVal", undefined);
  l([v(cc.Prefab)], e.prototype, "pfNoAdTip", undefined);
  return l([g], e);
}(f.default);
s.default = y;