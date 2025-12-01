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
    e.kwaigame = window.ks;
    e.canShowVideo = false;
    e._interstitialAd = null;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsKwai) {
      c.utils.registerServerInitEvent(function () {
        t._initVideoAd();
      }, this);
    }
  };
  e.prototype.ShowBanner = function (t, e) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    d.default.showLog("快手平台没有banner广告！");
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
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
  };
  e.prototype.ShowInterstitial = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    d.default.showLog("显示快手插屏 #id=" + c.utils.config.kwaiConfig.insertId);
    if (c.utils.config.kwaiConfig.insertId) {
      if (!this._interstitialAd) {
        this._interstitialAd = this.kwaigame.createInterstitialAd({
          adUnitId: c.utils.config.kwaiConfig.insertId
        });
        this._interstitialAd.onError(function (t) {
          d.default.showLog("插屏广告显示异常：" + JSON.stringify(t));
        });
        this._interstitialAd.onClose(function () {
          d.default.showLog("用户点击了【关闭广告】按钮");
        });
      }
      if (this._interstitialAd) {
        this._interstitialAd.show().then(function () {
          return d.default.showLog("插屏 广告显示成功！");
        }).catch(function (t) {
          d.default.showLog("插屏 广告显示失败 >>" + JSON.stringify(t));
        });
      }
    } else {
      d.default.showLog("未配置插屏广告ID");
    }
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    d.default.showLog("调用激励视频");
    if (l.default.IsKwai) {
      if (this._videoCallback) {
        return;
      }
      this._videoCallback = t;
      this._isVideoShow = true;
      if (this._videoAd) {
        this._videoAd.show({
          success: function () {
            d.default.showLog("激励视频播放成功");
          },
          fail: function (t) {
            d.default.showLog("激励视频播放失败: " + JSON.stringify(t));
            if (e._videoCallback) {
              e._videoCallback(false, "Reward video ad load fail !");
              e._videoCallback = null;
            }
          }
        });
      } else {
        this._initVideoAd();
        if (this._videoCallback) {
          this._videoCallback(false, "Reward video ad load fail !");
          this._videoCallback = null;
        }
      }
    }
  };
  e.prototype._initVideoAd = function () {
    var t = this;
    if (!this._videoAd) {
      var e = {};
      e.adUnitId = c.utils.config.kwaiConfig.videoId;
      this._videoAd = this.kwaigame.createRewardedVideoAd(e);
      d.default.showLog("激励广告初始化： #id=" + c.utils.config.kwaiConfig.videoId);
      if (this._videoAd) {
        this._videoAd.onClose(function (e) {
          d.default.showLog("激励视频关闭回调: " + JSON.stringify(e));
          if (e && e.isEnded || e === undefined) {
            t._videoCallback(true, "");
            t._videoCallback = null;
          } else if (t._videoCallback) {
            t._videoCallback(false, "Reward video ad not play finish!");
            t._videoCallback = null;
          }
        });
      } else {
        d.default.showLog("激励广告组件获取失败");
      }
    }
  };
  return a([h], e);
}(s.default);
exports.default = f;