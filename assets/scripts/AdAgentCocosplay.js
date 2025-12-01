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
var r = require("./Utils");
var l = require("./YwLogUtils");
var c = cc._decorator;
var d = c.ccclass;
c.property;
var u = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.banner = null;
    e.interstitialAd = {};
    e.videoAd = {};
    e.bannerLoaded = false;
    e.interstitialAdLoaded = false;
    e.videoAdLoaded = false;
    e._videoCallback = null;
    e._isVideoLoaded = false;
    e._videoAd = null;
    e._bannerAd = null;
    e.uc = window.uc;
    e._insertShowCount = 0;
    e._insertLastShowTime = 0;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    var t = this;
    r.utils.registerServerInitEvent(function () {
      t.initBanner();
      t.createInsertAd();
      t.createVideoAd();
    }, this);
  };
  e.prototype.initBanner = function () {
    var t = this;
    t.bannerLoaded = false;
    t.banner = AdSDK.createBannerAd("1", r.utils.config.cocosConfig.bannerId, 2);
    t.banner.onLoad(function () {
      t.bannerLoaded = true;
      console.log("banner 创建banner成功，可以调用展示");
    });
    t.banner.onError(function (e) {
      t.destroyBannerAd();
      console.log("banner 创建banner失败，错误码 = ", e.errorCode);
    });
    console.log("banner 游戏创建banner广告");
  };
  e.prototype.ShowBanner = function () {
    if (this.bannerLoaded) {
      this.banner.show().then(function () {
        console.log("banner 广告显示成功");
      }, function () {
        console.log("banner 广告显示失败");
      });
      console.log("banner 展示banner广告");
    } else {
      console.log("banner 未加载成功");
    }
  };
  e.prototype.HideBanner = function () {
    this.banner.hide();
    console.log("banner 隐藏banner广告");
  };
  e.prototype.destroyBannerAd = function () {
    this.bannerLoaded = false;
    this.banner.destroy();
    this.banner = null;
    console.log("banner 销毁banner广告");
  };
  Object.defineProperty(e.prototype, "ServerConfig", {
    get: function () {
      return r.utils._tool_Cocosplay.ServerConfig;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.checkInsertAdShow = function () {
    this.ServerConfig.intersititial_max_show_count;
    var t = this.ServerConfig.intersititial_interval_time;
    var e = (new Date().getTime() - this._insertLastShowTime) / 1000;
    l.default.showLog("cocos服务器插屏最大显示次数为：0,间隔显示时间为：" + t + "秒！");
    l.default.showLog("cocos插屏当前广告显示次数：" + this._insertShowCount + "次，间隔时间：" + e + "秒！");
    return !(t > 0 && e < t && (l.default.showLog("cocos插屏广告显示的间隔少于" + t + "秒。插屏不显示"), 1));
  };
  e.prototype.ShowInterstitial = function () {
    var t = this;
    if (t.checkInsertAdShow() && t.interstitialAdLoaded) {
      t.interstitialAd.show().then(function () {
        t._insertLastShowTime = new Date().getTime();
        t.destroyInterstitialAd();
        t.createInsertAd();
      }, function () {
        console.log("interstitialAd 广告显示失败");
      });
      console.log("interstitialAd 游戏展示插屏广告");
    }
  };
  e.prototype.createInsertAd = function () {
    var t = this;
    l.default.showLog("插屏id为：" + r.utils.config.cocosConfig.insertId);
    this.interstitialAd = AdSDK.createInterstitialAd("1", r.utils.config.cocosConfig.insertId, 2);
    this.interstitialAd.onLoad(function () {
      t.interstitialAdLoaded = true;
      console.log("interstitialAd 创建插屏成功，可以调用展示");
    });
    t.interstitialAd.onError(function (e) {
      console.log("interstitialAd 创建插屏失败，错误码 = ", e.errorCode);
      t.destroyInterstitialAd();
    });
  };
  e.prototype.hideInterstitialAd = function () {
    this.interstitialAd.hide();
    console.log("interstitialAd 游戏隐藏插屏广告");
  };
  e.prototype.destroyInterstitialAd = function () {
    this.interstitialAdLoaded = false;
    this.interstitialAd.destroy();
    console.log("interstitialAd 游戏销毁插屏广告");
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    e._videoCallback = t;
    if (e.videoAdLoaded) {
      e.videoAd.show().then(function () {
        if (e._videoCallback) {
          e._videoCallback(true, "视频播放成功");
          e._videoCallback = null;
        }
      }, function () {
        if (e._videoCallback) {
          e._videoCallback(false, "暂无视频广告");
          e._videoCallback = null;
        }
      });
    } else {
      if (e._videoCallback) {
        e._videoCallback(false, "暂无视频广告");
        e._videoCallback = null;
      }
      e.createVideoAd();
    }
  };
  e.prototype.createVideoAd = function () {
    var t = this;
    console.log("视频id为：" + r.utils.config.cocosConfig.videoId);
    t.videoAd = AdSDK.createRewardedVideoAd("1", r.utils.config.cocosConfig.videoId, 2);
    t.videoAd.onLoad(function () {
      t.videoAdLoaded = true;
      console.log("rewardedvideoAd 创建视频广告成功，可以调用展示");
    });
    t.videoAd.onError(function (e) {
      console.log("rewardedvideoAd 创建视频广告失败，错误码 = ", e.errorCode);
      t.destroyRewardedVideoAd();
      if (t._videoCallback) {
        t._videoCallback(false, "暂无视频广告");
        t._videoCallback = null;
      }
    });
    t.videoAd.onClose(function () {
      if (t._videoCallback) {
        t._videoCallback(false, "观看完视频才能获得奖励!");
        t._videoCallback = null;
      }
      t.destroyRewardedVideoAd();
      t.createVideoAd();
    });
  };
  e.prototype.destroyRewardedVideoAd = function () {
    this.videoAdLoaded = false;
    this.videoAd.destroy();
    console.log("rewardedvideoAd 游戏销毁视频广告");
  };
  return a([d], e);
}(s.default);
exports.default = u;