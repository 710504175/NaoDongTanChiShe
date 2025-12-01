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
    e._bannerAd = null;
    e._videoAd = null;
    e._sysData = null;
    e._bannerAds = [];
    e._isBannerShow = false;
    e.tt = window.tt;
    e._bannerBottom = 0;
    e._lastShowInterstitialTime = 0;
    e.interstitialAd = null;
    e._videoCallback = null;
    e._isVideoLoaded = false;
    e._isVideoShow = false;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    if (l.default.IsDouyin) {
      this._sysData = c.utils.Tool_Douyin._sysInfo;
    }
  };
  e.prototype.ShowBanner = function (t, e) {
    var i = this;
    if (e === undefined) {
      e = null;
    }
    if (l.default.IsDouyin) {
      if (c.utils.isShowRecommondGamesBanner() && c.utils.Tool_Douyin.isShowMoreGamesModal()) {
        c.utils.showRecommendGamesBanner();
        return void d.default.showLog("服务器配置展示自定义banner");
      }
      if (c.utils.Tool_Douyin.isNewsArticleLite) {
        return void d.default.showLog("头条极速版不显示Banner广告");
      }
      if (this._isConfigValid()) {
        var o = e;
        var n = 1;
        if (o && o.width) {
          n = o.width < 0 ? 0.1 : o.width;
          n = o.width > 1 ? 1 : n;
        }
        if (o && o.bottom) {
          this._bannerBottom = o.bottom / this._sysData.pixelRatio;
          this._bannerBottom = this._bannerBottom < 0 ? 0 : this._bannerBottom;
          this._bannerBottom = this._bannerBottom > this._sysData.screenHeight ? this._sysData.screenHeight : this._bannerBottom;
        }
        var a = 0.5 * (this._sysData.screenWidth - 60);
        var s = this._sysData.screenHeight - (33.75 - this._bannerBottom);
        var r = c.utils.config.douyinconfig.bannerId;
        d.default.showLog("显示Banner广告: bannerId=" + r + " #targetBannerAdWidth=", 60);
        try {
          var u = this.tt.createBannerAd({
            adUnitId: r,
            style: {
              width: 60,
              left: a,
              top: s
            }
          });
          if (u) {
            var h = this;
            u.onLoad(function () {
              u.show().then(function () {
                d.default.showLog("广告显示成功");
                for (var t = 0; t < h._bannerAds.length; t++) {
                  if (h._bannerAds[t] != u && h._bannerAds[t] != null) {
                    h._bannerAds[t].destroy();
                  }
                }
                h._bannerAds.length = 0;
                h._bannerAds.push(u);
              }).catch(function (t) {
                d.default.showLog("广告组件出现问题  " + (t.errCode, t.errMsg));
              });
            });
            u.onError(function (t) {
              if (t) {
                d.default.showLog("Banner 广告出错: errCode:  " + t.errCode + " errMsg:" + t.errMsg);
              }
            });
            u.onResize(function (t) {
              u.style.top = i._sysData.screenHeight - t.height - i._bannerBottom;
              if (t.width > 0) {
                u.style.left = 0.5 * (i._sysData.screenWidth - t.width);
              } else {
                u.style.left = (i._sysData.screenWidth - 60) / 2;
              }
            });
            this._bannerAds.push(u);
          }
        } catch (f) {}
      } else {
        d.default.showLog("抖音小游戏配置文件出错!");
      }
    }
  };
  e.prototype.HideBanner = function () {
    if (l.default.IsDouyin) {
      for (var t = 0; t < this._bannerAds.length; t++) {
        if (this._bannerAds[t] != null) {
          this._bannerAds[t].destroy();
        }
      }
      this._bannerAds.length = 0;
    }
  };
  e.prototype.checkCanShowInterstitial = function () {
    return !!this.tt.createInterstitialAd;
  };
  e.prototype.ShowInterstitial = function () {
    if (l.default.IsDouyin) {
      if (this.checkCanShowInterstitial()) {
        var t = new Date().getTime();
        if ((t - this._lastShowInterstitialTime) / 1000 < 30) {
          return void d.default.showLog("距离插屏广告或者激励视频广告上次播放时间间隔不足30秒");
        }
        this._lastShowInterstitialTime = t;
        c.utils.delayCall(this._createMiniGameInsertAd.bind(this), c.utils.getConfigIntValue("interstitial_delay_show_time", 0));
      } else {
        d.default.showLog("当前客户端版本不支持插屏！");
      }
    }
  };
  e.prototype._createMiniGameInsertAd = function () {
    var t = this;
    try {
      if (!c.utils.config.douyinconfig.insertId) {
        return void d.default.showLog("插屏ID配置有误");
      }
      if (this.interstitialAd) {
        this.interstitialAd.destroy();
        this.interstitialAd = null;
      }
      this.interstitialAd = this.tt.createInterstitialAd({
        adUnitId: c.utils.config.douyinconfig.insertId
      });
      this.interstitialAd.load().then(function () {
        t.interstitialAd.show();
      }).catch(function (t) {
        d.default.showLog(t);
        d.default.showLog("err.errCode:" + t.errCode);
        switch (t.errCode) {
          case 2001:
            d.default.showLog("小程序启动一定时间内不允许展示插屏广告");
            break;
          case 2002:
            d.default.showLog("距离小程序插屏广告或者激励视频广告上次播放时间间隔不足，不允许展示插屏广告");
            break;
          case 2003:
            d.default.showLog("当前正在播放激励视频广告或者插屏广告，不允许再次展示插屏广告");
            break;
          case 2004:
            d.default.showLog("该项错误不是开发者的异常情况，或因小程序页面切换导致广告渲染失败");
            break;
          case 2005:
            d.default.showLog("插屏广告实例不允许跨页面调用");
            break;
          default:
            d.default.showLog("插屏广告展示失败");
        }
      });
    } catch (e) {
      d.default.showLog(e);
    }
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    if (l.default.IsDouyin) {
      this._videoCallback = t;
      this._isVideoShow = true;
      if (c.utils.configIsNotNull()) {
        var i = c.utils.config.douyinconfig.videoId.trim();
        d.default.showLog("video广告ID:" + i);
        if (!this._videoAd) {
          this._videoAd = tt.createRewardedVideoAd({
            adUnitId: i
          });
          if (this._videoAd) {
            d.default.showLog("初始化注册视频回调!");
            this._videoAd.onError(function (t) {
              d.default.showLog("激励视频出错: " + (t.code, t.msg));
              e._isVideoLoaded = false;
              if (e._videoCallback) {
                e._videoCallback(false, "暂无视频广告!");
                e._videoCallback = null;
              }
            });
            this._videoAd.onClose(function (t) {
              e._isVideoShow = false;
              e._isVideoLoaded = false;
              if (t.isEnded) {
                d.default.showLog("激励视频广告完成，发放奖励");
                if (e._videoCallback) {
                  e._videoCallback(true, "");
                  e._videoCallback = null;
                }
              } else {
                d.default.showLog("激励视频广告取消关闭，不发放奖励");
                if (e._videoCallback) {
                  e._videoCallback(false, "观看完视频才能获得奖励!");
                  e._videoCallback = null;
                }
              }
            });
          } else {
            d.default.showLog("videoAd 对象创建失败，播放失败!");
            if (this._videoCallback) {
              this._videoCallback(false, "暂无视频广告!");
              this._videoCallback = null;
            }
          }
        }
        this._videoAd.load().then(function () {
          d.default.showLog("激励视频加载成功");
          e._videoAd.show().then(function () {
            d.default.showLog("激励视频播放成功!");
            e._lastShowInterstitialTime = new Date().getTime();
          }).catch(function () {
            d.default.showLog("激励视频播放失败!");
            if (e._videoCallback) {
              e._videoCallback(false, "视频播放失败,请稍后再试!");
              e._videoCallback = null;
            }
          });
        }).catch(function () {
          d.default.showLog("再次播放视频资源加载失败!");
          if (e._videoCallback) {
            e._videoCallback(false, "视频播放失败,请稍后再试!");
            e._videoCallback = null;
          }
        });
      }
    } else {
      d.default.showLog("获取配置失败，视频无法播放!");
      if (this._videoCallback) {
        this._videoCallback(false, "暂无视频广告!");
        this._videoCallback = null;
      }
    }
  };
  e.prototype._initVideoAd = function () {
    var t = this;
    if (!this._videoAd) {
      if (c.utils.configIsNotNull()) {
        var e = c.utils.config.douyinconfig.videoId.trim();
        d.default.showLog("video广告ID:" + e);
        this._videoAd = tt.createRewardedVideoAd({
          adUnitId: e
        });
        if (this._videoAd) {
          d.default.showLog("初始化注册视频回调!");
          this._videoAd.onLoad(function () {
            d.default.showLog("激励视频加载成功", t._isVideoShow);
            t._isVideoLoaded = true;
            if (t._isVideoShow) {
              t._videoAd.show().then(function () {
                d.default.showLog("激励视频播放成功!");
              }).catch(function () {
                d.default.showLog("激励视频播放失败!");
                if (t._videoCallback) {
                  t._videoCallback(false, "视频播放失败,请稍后再试!");
                  t._videoCallback = null;
                }
              });
              t._isVideoShow = false;
            }
          });
          this._videoAd.onError(function (e) {
            d.default.showLog("激励视频出错: " + (e.code, e.msg), e);
            t._isVideoLoaded = false;
            if (t._videoCallback) {
              t._videoCallback(false, "暂无视频广告!");
              t._videoCallback = null;
            }
          });
          this._videoAd.onClose(function (e) {
            t._isVideoShow = false;
            t._isVideoLoaded = false;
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
            t._videoAd.load().then(function () {
              d.default.showLog("关闭视频后重新加载视频资源成功！");
              t._isVideoShow = false;
              t._isVideoLoaded = true;
            });
          });
        } else {
          d.default.showLog("暂无视频广告!");
          if (this._videoCallback) {
            this._videoCallback(false, "暂无视频广告!");
            this._videoCallback = null;
          }
        }
      } else {
        d.default.showLog("暂无视频广告!");
        if (this._videoCallback) {
          this._videoCallback(false, "暂无视频广告!");
          this._videoCallback = null;
        }
      }
    }
  };
  e.prototype._isConfigValid = function () {
    return !!l.default.IsDouyin && c.utils.config.douyinconfig && c.utils.config.douyinconfig.appID && c.utils.config.douyinconfig.bannerId && c.utils.config.douyinconfig.videoId;
  };
  e.prototype.ShowCloseBtnBanner = function (t, e) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    d.default.showLog("ShowCloseBtnBanner >>>>>>>>>.");
    var i = 0;
    var o = e.closeBtn;
    cc.winSize.height;
    o.opacity = 0;
    if (c.utils.configIsNotNull()) {
      if (c.utils.checkConfigHasKey("show_close_btn_delay")) {
        i = c.utils.getConfigIntValue("show_close_btn_delay");
      }
      setTimeout(function () {
        o.runAction(cc.fadeIn(0.3));
      }, 1000 * i);
    }
  };
  return a([h], e);
}(s.default);
exports.default = f;