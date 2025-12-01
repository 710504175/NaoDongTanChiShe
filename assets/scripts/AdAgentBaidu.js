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
    e._baiduVersion = "";
    e._recorder = null;
    e._bannerAd = null;
    e._videoAd = null;
    e._videoCallback = null;
    e._isVideoShow = false;
    e._isVideoLoaded = false;
    e.swan = window.swan;
    e._bannerSizePercent = 0.1;
    e._bannerBottom = 0;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsBaidu) {
      this._sysData = this.swan.getSystemInfoSync();
      c.utils.registerServerInitEvent(function () {
        t._initVideoAd();
      }, this);
    }
  };
  e.prototype.ShowBanner = function (t, e) {
    var i = this;
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    if (l.default.IsBaidu) {
      if (c.utils.isShowRecommondGamesBanner() && c.utils.isSupportnavigateToMiniGame()) {
        c.utils.showRecommendGamesBanner();
        return void d.default.showLog("服务器配置展示自定义banner");
      }
      d.default.showLog("显示banner广告...");
      var o = e;
      if (o && o.width) {
        if (cc.winSize.height / cc.winSize.width < 1) {
          this._bannerSizePercent = o.width;
        } else {
          this._bannerSizePercent = o.width <= 0.8 ? 0.8 : o.width;
        }
        this._bannerSizePercent = o.width > 1 ? 1 : this._bannerSizePercent;
      }
      if (o && o.bottom) {
        this._bannerBottom = o.bottom / this._sysData.pixelRatio;
        this._bannerBottom = this._bannerBottom < 0 ? 0 : this._bannerBottom;
        this._bannerBottom = this._bannerBottom > this._sysData.screenHeight ? this._sysData.screenHeight : this._bannerBottom;
      }
      if (c.utils.config.baiduconfig && c.utils.config.baiduconfig.bannerId && c.utils.config.baiduconfig.appSID) {
        var n = (this._sysData.screenWidth - this._sysData.screenWidth * this._bannerSizePercent) / 2;
        var a = this._sysData.screenWidth * this._bannerSizePercent;
        var s = {
          adUnitId: c.utils.config.baiduconfig.bannerId,
          appSid: c.utils.config.baiduconfig.appSID,
          style: {
            top: 0,
            left: n,
            width: a
          }
        };
        var u = null;
        var h = this._bannerAd;
        var f = function () {
          if (u) {
            u.show().then(function () {
              i._bannerAd = u;
              if (h) {
                h.destroy();
                h.offLoad(f);
                h.offError(_);
              }
              d.default.showLog("Banner显示成功！");
            }).catch(function () {
              d.default.showLog("Banner显示出错!");
            });
          }
        };
        var _ = function (t) {
          if (t) {
            d.default.showLog("Banner 广告出错 : ", t.errCode, t.errMsg);
          }
        };
        if (u = this.swan.createBannerAd(s)) {
          u.onLoad(f);
          u.onError(_);
          u.onResize(function (t) {
            u.style.width = a;
            u.style.top = i._sysData.screenHeight - t.height - i._bannerBottom;
          });
          u.style.width = a + 1;
          if (l.default.IsIOS) {
            u.style.top = this._sysData.screenHeight;
          }
        }
      } else {
        cc.warn("百度广告配置文件出错!");
      }
    }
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
    if (l.default.IsBaidu && this._bannerAd) {
      this._bannerAd.hide();
    }
  };
  e.prototype.ShowInterstitial = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    console.warn("百度没有插屏");
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    if (l.default.IsBaidu) {
      if (this._videoCallback) {
        return;
      }
      this._videoCallback = t;
      this._isVideoShow = true;
      if (this._videoAd) {
        if (this._isVideoLoaded) {
          this._videoAd.show().then(function () {
            d.default.showLog("视频显示成功!");
            e._isVideoLoaded = false;
          }).catch(function () {});
        } else {
          this._videoAd.load().catch(function () {});
        }
      } else {
        this._initVideoAd();
      }
    }
  };
  e.prototype._initVideoAd = function () {
    var t = this;
    if (!this._videoAd) {
      if (!(c.utils.config.baiduconfig && c.utils.config.baiduconfig.appSID && c.utils.config.baiduconfig.videoId)) {
        d.default.showLog("视频ID配置不正确！");
        return void (this._videoCallback && (this._videoCallback(false, "暂无视频广告!"), this._videoCallback = null));
      }
      var e = {
        adUnitId: c.utils.config.baiduconfig.videoId,
        appSid: c.utils.config.baiduconfig.appSID
      };
      d.default.showLog("视频广告参数:", JSON.stringify(e));
      this._videoAd = this.swan.createRewardedVideoAd(e);
      if (this._videoAd) {
        this._videoAd.onLoad(function () {
          d.default.showLog("视频加载成功");
          t._isVideoLoaded = true;
          if (t._isVideoShow) {
            t._videoAd.show().then(function () {
              t._isVideoLoaded = false;
            }).catch(function () {
              d.default.showLog("视频播放失败！");
            });
          }
        });
        this._videoAd.onClose(function (e) {
          t._isVideoShow = false;
          if (e && e.isEnded) {
            d.default.showLog("正常播放结束，可以下发游戏奖励");
            if (t._videoCallback) {
              t._videoCallback(true, "");
              t._videoCallback = null;
            }
          } else {
            d.default.showLog("播放中途退出，不下发游戏奖励");
            if (t._videoCallback) {
              t._videoCallback(false, "观看完视频才能获得奖励!");
              t._videoCallback = null;
            }
          }
        });
        this._videoAd.onError(function (e) {
          d.default.showLog("激励视频异常!", e.errCode);
          t._isVideoLoaded = false;
          if (t._videoCallback) {
            t._videoCallback(false, "暂无视频广告!");
            t._videoCallback = null;
          }
        });
      }
    }
  };
  return a([h], e);
}(s.default);
exports.default = f;