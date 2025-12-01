var o;
var n = this && this.__extends || (o = function (t, e) {
  return (o = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function (t, e) {
    t.__proto__ = e;
  } || function (t, e) {
    for (var i in e) {
      if (Object.prototype.hasOwnProperty.call(e, i)) {
        t[i] = e[i];
      }
    }
  })(t, e);
}, function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
});
Object.defineProperty(exports, "__esModule", {
  value: true
});
var a = require("./AdAgent");
var s = require("./YZ_NativeBanner");
var r = require("./YZ_NativeInsert");
var l = require("./YZ_Constant");
var c = require("./CommonConfig");
var d = require("./Utils");
var u = require("./YZ_NativeAdObject");
var h = require("./YwLogUtils");
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._nativeBannerInfo = null;
    e._curLocation = l.BannerLocation.None;
    e.signleNativeAd = null;
    e._curNativeItem = null;
    return e;
  }
  n(e, t);
  e.prototype.getNativeBannerInfo = function () {
    return new c.NativeBannerInfo();
  };
  e.prototype.ShowBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (this._curLocation != t) {
      this.HideBanner(t);
    }
    this._curLocation = t;
    if (-1 == this.getNativeBannerInfo().is_show_banner) {
      h.default.showLog("当前位置配置为不展示banner!");
      return void this.HideBanner(t);
    }
    if (!this._nativeBannerNode) {
      this._nativeBannerNode = cc.instantiate(d.utils.config.otherconfig.nativeBanner);
      cc.director.getScene().addChild(this._nativeBannerNode, 1000);
    }
    this._nativeBannerNode.active = true;
    var e = this._nativeBannerNode.getComponent(s.default);
    if (e) {
      var i = {
        title: "今日头条",
        desc: "看新闻用今日头条",
        imgUrlList: [d.utils.cur_tool.img_url],
        icon: d.utils.cur_tool.img_url
      };
      e.init(null, i, this.getNativeBannerInfo());
    }
  };
  e.prototype.ShowInterstitial = function () {
    if (!this._nativeInsertNode) {
      this._nativeInsertNode = cc.instantiate(d.utils.config.otherconfig.nativeInsert);
      cc.director.getScene().addChild(this._nativeInsertNode, 9999);
    }
    this._nativeInsertNode.active = true;
    var t = this._nativeInsertNode.getComponent(r.default);
    if (t) {
      var e = {
        title: "今日头条",
        desc: "看新闻用今日头条",
        imgUrlList: [d.utils.cur_tool.img_url],
        icon: d.utils.cur_tool.img_url
      };
      t.init(null, e);
    }
  };
  e.prototype.showStatementAds = function () {
    d.utils.adManager.ShowInterstitial();
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (this._nativeBannerNode) {
      this._nativeBannerNode.active = false;
    }
    d.utils.hideRecommendGamesBanner();
  };
  e.prototype.ShowVideo = function (t) {
    t(true, "视频播放成功!");
  };
  e.prototype.showBeforGameOverAd = function (t, e, i, o, n) {
    cc.log("显示结算前广告：  #Level= ", t, " #LevelStatys=", e, " #rewardValue = ", i);
    d.utils.currentLevel = t;
    d.utils.isSuccess = e == l.LevelStatus.GameWin;
    d.utils.rewardCallFunc = n;
    d.utils.rewardCloseFunc = o;
    d.utils.rewardValue = i;
    switch (d.utils.adManager.checkShowBeforGameOverAd(t, e == l.LevelStatus.GameWin)) {
      case l.BeForGameOverAdId.SharePanel:
        d.utils.recordEnd();
        d.utils.showShareRecordPanel();
        break;
      case l.BeForGameOverAdId.GoldBox:
        d.utils.adManager.showRewardBoxPanel();
        break;
      case l.BeForGameOverAdId.Turntable:
        d.utils.adManager.showrewardTurnTablePanel();
        break;
      default:
        if (o) {
          o();
        }
    }
  };
  e.prototype.ShowSingleNativeAd = function (t) {
    if (d.utils.config.otherconfig.singleNativeAd) {
      if (this.signleNativeAd && cc.isValid(this.signleNativeAd)) {
        this.signleNativeAd.destroy();
      }
      this.signleNativeAd = cc.instantiate(d.utils.config.otherconfig.singleNativeAd);
      var e = this.signleNativeAd.getComponent("YZ_NativeItem");
      e.showType = 2;
      e.params = t;
      this._curNativeItem = e;
      if (t && t.parent) {
        t.parent.addChild(this.signleNativeAd, cc.macro.MAX_ZINDEX);
      }
      var i = new u.default();
      var o = {
        imgUrlList: [d.utils.cur_tool.img_url],
        icon: d.utils.cur_tool.img_url,
        title: "爱奇艺视频",
        desc: "下载爱奇艺，即送VIP！"
      };
      i.data = o;
      e._nativeAd = i;
      this._curNativeItem.init(i);
      h.default.showLog("单个原生广告创建成功！");
      return this.signleNativeAd;
    }
    h.default.showLog("未找到预制体 singleNativeAd, 请查看CommonUtils组件上是否赋值！");
    return null;
  };
  return e;
}(a.default);
exports.default = f;