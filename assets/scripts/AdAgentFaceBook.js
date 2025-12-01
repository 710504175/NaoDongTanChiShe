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
var u = require("./MiniGameSdk");
var h = cc._decorator;
var f = h.ccclass;
h.property;
var _ = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._sysData = null;
    e._curBannerAd = null;
    e._videoAd = null;
    e._insertAd = null;
    e._oldAd = null;
    e._appBox = null;
    e._videoCallback = null;
    e._isVideoLoaded = false;
    e._isVideoShow = false;
    e.qq = window.qq;
    e._bannerShow = false;
    e._bannerSizePercent = 0.5;
    e._bannerBottom = 0;
    e._oldBannerLocation = r.BannerLocation.None;
    e._curBannerHeight = 240;
    e._moveBtn = null;
    e._cur_level = null;
    e._showBannerTimerId = 0;
    e._isShow = false;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsFaceBook) {
      c.utils.registerServerInitEvent(function () {
        t._initAd();
      }, this);
    }
  };
  Object.defineProperty(e.prototype, "ServerConfig", {
    get: function () {
      return c.utils.Tool_Facebook.ServerConfig;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype._initAd = function () {
    d.default.showLog("facebook init ad>>>>>>>>");
  };
  e.prototype._createBanner = function (t, e) {
    if (e === undefined) {
      e = null;
    }
    if (l.default.IsFaceBook) {
      u.MiniGameSDK.showBanner();
    }
  };
  e.prototype._showBannerTimer = function (t, e) {
    var i = t;
    var o = e;
    this._createBanner(i, o);
  };
  e.prototype.ShowBanner = function (t, e) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    if (l.default.IsFaceBook) {
      if (c.utils.ServerConfig) {
        var i = t;
        var o = e;
        this._moveBtn = e ? e.moveBtn : null;
        this._cur_level = e ? e.cur_level : null;
        this._showBannerTimer(i, o);
      } else {
        d.default.showLog("服务器配置数据未初始化!");
      }
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (l.default.IsFaceBook) {
      d.default.showLog("隐藏广告条");
      this._bannerShow = false;
      clearInterval(this._showBannerTimerId);
      u.MiniGameSDK.hideBanner();
    }
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    if (l.default.IsFaceBook) {
      this._videoCallback = t;
      u.MiniGameSDK.showRewardedVideo(function (t) {
        if (t) {
          d.default.showLog("播放激励视频广告: 成功");
          if (e._videoCallback) {
            e._videoCallback(true, "");
            e._videoCallback = null;
          }
        } else {
          d.default.showLog("视频播放失败");
          if (e._videoCallback) {
            e._videoCallback(false, "Ad playback failed!");
            e._videoCallback = null;
          }
        }
      });
    }
  };
  e.prototype.ShowInterstitial = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsFaceBook) {
      this._createInsterstitial();
    }
  };
  e.prototype._createInsterstitial = function () {
    u.MiniGameSDK.showInterstitial(function (t) {
      d.default.showLog("show minigame interstitial ad isSuccess: ", t ? "true" : "false");
    });
  };
  return a([f], e);
}(s.default);
exports.default = _;