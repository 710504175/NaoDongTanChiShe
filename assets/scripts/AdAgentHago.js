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
var a = this && this.__decorate || function (t, e, i, o) {
  var n;
  var a = arguments.length;
  var s = a < 3 ? e : o === null ? o = Object.getOwnPropertyDescriptor(e, i) : o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") {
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
Object.defineProperty(exports, "__esModule", {
  value: true
});
var s = require("./AdAgent");
var r = require("./YZ_Constant");
var l = require("./PlatUtils");
var c = require("./Utils");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._sysData = null;
    e._bannerAd = null;
    e._videoAd = null;
    e._videoCallback = null;
    e._isVideoShow = false;
    e._isVideoLoaded = false;
    e.hg = window.hg;
    e.canShowVideo = false;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    if (l.default.IsHago) {
      this.initVideoAd();
      d.default.showLog("hago 平台广告初始化成功！");
    }
  };
  e.prototype.ShowBanner = function (t, e) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    d.default.showLog("Hago平台没有banner广告！");
  };
  e.prototype.showStatementAds = function () {
    var t;
    var e = {
      type: 0,
      node: null
    };
    d.default.showLog("结算广告 >> 显示插屏广告+6个互推");
    this.ShowInterstitial();
    t = c.utils.showCrossWidget6();
    e.type = 1;
    e.node = t;
    return e;
  };
  e.prototype.initVideoAd = function () {
    var t = this;
    this._videoAd = this.hg.createRewardedVideoAd({
      adUnitId: parseInt(c.utils.config.hagoConfig.videoId)
    });
    this._videoAd.onClose = function (e) {
      if (e.isEnded) {
        t._videoCallback(true);
        t._videoCallback = null;
      } else if (t._videoCallback) {
        t._videoCallback(false, i18n.t("ad.video_not_played_complete"));
        t._videoCallback = null;
      }
    };
    this._videoAd.onError = function () {
      if (t._videoCallback) {
        t._videoCallback(false, i18n.t("ad.video_load_fail"));
        t._videoCallback = null;
      }
    };
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
  };
  e.prototype.ShowInterstitial = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    console.warn("Hago没有插屏");
  };
  e.prototype.ShowVideo = function (t) {
    if (l.default.IsHago) {
      if (this._videoCallback) {
        return;
      }
      this._videoCallback = t;
      if (!this._videoAd) {
        this.initVideoAd();
      }
      this._videoAd.show().then(function () {
        d.default.showLog("video show success");
      });
    }
  };
  return a([h], e);
}(s.default);
exports.default = f;