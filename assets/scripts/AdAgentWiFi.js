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
    e._curBannerAd = null;
    e._videoAd = null;
    e._insertAd = null;
    e._oldAd = null;
    e._appBox = null;
    e._videoCallback = null;
    e._isVideoLoaded = false;
    e._isVideoShow = false;
    e.wuji = window.wuji;
    e._bannerShow = true;
    e._showBannerTimerId = 0;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsWiFi) {
      c.utils.registerServerInitEvent(function () {
        t._sysData = c.utils.wifiTool.getSystemInfo();
      }, this);
    }
  };
  Object.defineProperty(e.prototype, "ServerConfig", {
    get: function () {
      return c.utils.wifiTool.ServerConfig;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype._initVideoAd = function () {
    var t = this;
    if (!this._videoAd) {
      d.default.showLog("初始化视频!");
      this._videoAd = this.wuji.createRewardedVideoAd({
        adUnitId: ""
      });
      this._videoAd.onLoad(function () {
        d.default.showLog("激励视频加载完成");
        t._videoAd.show().then(function () {
          return d.default.showLog("激励视频展示成功");
        }).catch(function (e) {
          d.default.showLog("激励视频展示失败", e);
          t._videoAd.load().then(function () {
            d.default.showLog("手动加载成功");
            return t._videoAd.show();
          });
        });
      });
      this._videoAd.onError(function (e) {
        d.default.showLog("激励视频错误", e);
        if (t._videoCallback) {
          t._videoCallback(false, "暂无视频广告!");
          t._videoCallback = null;
        }
      });
      this._videoAd.onClose(function (e) {
        t._isVideoShow = false;
        if (e.isEnded) {
          d.default.showLog("激励视频广告完成，发放奖励");
          if (t._videoCallback) {
            t._videoCallback(true, "");
            t._videoCallback = null;
          }
        } else {
          d.default.showLog("激励视频广告取消关闭，不发放奖励");
          if (t._videoCallback) {
            t._videoCallback(false, "观看完视频才能获得奖励!");
            t._videoCallback = null;
          }
        }
      });
    }
  };
  e.prototype._createBanner = function (t, e) {
    var i = this;
    if (e === undefined) {
      e = null;
    }
    if (l.default.IsWiFi) {
      var o = this._sysData;
      var n = o.windowWidth;
      var a = n - 20;
      var s = {
        adUnitId: "",
        style: {
          top: o.windowHeight,
          left: (n - a) / 2,
          width: a
        }
      };
      this._curBannerAd = this.wuji.createBannerAd(s);
      this._curBannerAd.onLoad(function () {
        i._curBannerAd.show().then(function () {
          return d.default.showLog("banner ad 展示成功");
        }).catch(function (t) {
          return d.default.showLog(t);
        });
      });
    }
  };
  e.prototype._showBannerTimer = function (t, e) {
    var i = t;
    var o = e;
    this._createBanner(i, o);
  };
  e.prototype.ShowInterstitial = function () {
    d.default.showLog("连尚小游戏没有插屏广告！");
  };
  e.prototype.ShowBanner = function (t, e) {
    var i = this;
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    if (l.default.IsWiFi) {
      if (this.ServerConfig) {
        var o = t;
        var n = e;
        var a = 30;
        if (this.ServerConfig.banner_refresh_time) {
          a = this.ServerConfig.banner_refresh_time;
        }
        d.default.showLog("显示Banner广告！location:" + o + "; args:" + JSON.stringify(n) + "; 间隔时间:" + this.ServerConfig.banner_refresh_time);
        var s = this._sysData;
        var c = s.windowWidth;
        var u = c - 20;
        var h = {
          adUnitId: "",
          adIntervals: a,
          style: {
            top: s.windowHeight,
            left: (c - u) / 2,
            width: u
          }
        };
        if (this._curBannerAd) {
          this._curBannerAd.offLoad();
          this._curBannerAd.destroy();
        }
        this._curBannerAd = this.wuji.createBannerAd(h);
        this._curBannerAd.onLoad(function () {
          i._curBannerAd.show().then(function () {
            return d.default.showLog("banner ad 展示成功");
          }).catch(function (t) {
            return d.default.showLog(t);
          });
        });
      } else {
        d.default.showLog("服务器配置数据未初始化!");
      }
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (l.default.IsWiFi) {
      d.default.showLog("隐藏广告条");
      this._bannerShow = false;
      clearInterval(this._showBannerTimerId);
      if (this._curBannerAd) {
        this._curBannerAd.hide();
      }
    }
  };
  e.prototype.ShowVideo = function (t) {
    if (l.default.IsWiFi) {
      this._videoCallback = t;
      this._isVideoShow = true;
      if (this._videoAd) {
        this._videoAd.load();
      } else {
        this._initVideoAd();
      }
    }
  };
  return a([h], e);
}(s.default);
exports.default = f;