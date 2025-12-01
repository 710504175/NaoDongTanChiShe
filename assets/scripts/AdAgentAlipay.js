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
var d = require("./YouWanAnalytics");
var u = require("./EventAdInfo");
var h = require("./YwLogUtils");
var f = cc._decorator;
var _ = f.ccclass;
f.property;
var p = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.alipay = window.my;
    e._curBannerAd = null;
    e._videoAd = null;
    e._videoCallback = null;
    e._insertAd = null;
    e._rewardInsertNode = null;
    e._sysInfo = null;
    e._bannerSizePercent = 0.1;
    e._bannerBottom = 0;
    e._oldBannerLocation = r.BannerLocation.None;
    e._showBannerTimerId = 0;
    e.interstitialAd = null;
    e.canShowInterstitialAd = false;
    e.isFirstShowInsertAd = true;
    e.canShowRewardVideoAd = false;
    e._customAdObjs = [];
    e._nativeCustomAdObjs = [];
    e.nativeBannerWidth = 325;
    e.nativeBannerHeight = 100;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "sysInfo", {
    get: function () {
      if (this._sysInfo) {
        return this._sysInfo;
      } else {
        this._sysInfo = c.utils.Tool_Alipay.getSystemInfo();
        return this._sysInfo;
      }
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsAlipay) {
      h.default.showLog("Alipay Init!");
      c.utils.registerServerInitEvent(function () {
        t._initVideoAd();
      }, this);
    }
  };
  e.prototype._initVideoAd = function () {
    if (l.default.IsAlipay) {
      if (!this.alipay.createRewardedAd) {
        return void h.default.showLog("当前版本不支持视频广告!");
      }
      if (!this._videoAd) {
        h.default.showLog("初始化视频!");
        if (!c.utils.config.alipayConfig.videoId) {
          return void h.default.showLog("视频ID配置错误!");
        }
        h.default.showLog("视频广告ID:", c.utils.config.alipayConfig.videoId.trim());
        this._videoAd = this.alipay.createRewardedAd({
          adUnitId: c.utils.config.alipayConfig.videoId
        });
        var t = this;
        if (this._videoAd) {
          h.default.showLog("初始化注册视频回调!");
          this._videoAd.onLoad(function () {
            h.default.showLog("激励视频加载成功");
            d.default.EventAdWithObj(u.YwAdType.REWARD_VIDEO, u.YwAdStatus.REQUEST_SUCCESS, new u.AdEventParameter(c.utils.config.wechatconfig.videoId));
          }.bind(this));
          this._videoAd.onError(function (t) {
            h.default.showLog("激励视频加载失败!", t.errCode, t.errMsg);
            d.default.EventAdWithObj(u.YwAdType.REWARD_VIDEO, u.YwAdStatus.REQUEST_FAIL, new u.AdEventParameter(c.utils.config.wechatconfig.videoId, t.code, t.msg));
          }.bind(this));
          this._videoAd.onClose(function (e) {
            if (e && e.isEnded || e === undefined) {
              h.default.showLog("激励视频广告完成，发放奖励");
              if (t._videoCallback) {
                t._videoCallback(true, "");
                t._videoCallback = null;
              }
              d.default.EventAdWithObj(u.YwAdType.REWARD_VIDEO, u.YwAdStatus.REWARD_SUCCESS, new u.AdEventParameter(c.utils.config.wechatconfig.videoId));
            } else {
              d.default.EventAdWithObj(u.YwAdType.REWARD_VIDEO, u.YwAdStatus.REWARD_FAIL, new u.AdEventParameter(c.utils.config.wechatconfig.videoId));
              h.default.showLog("激励视频广告取消关闭，不发放奖励");
              if (t._videoCallback) {
                t._videoCallback(false, "观看完视频才能获得奖励!");
                t._videoCallback = null;
              }
            }
            t._videoAd.load();
          }.bind(this));
        } else {
          h.default.showLog("激励视频初始化失败!");
        }
      }
    }
  };
  e.prototype.ShowBanner = function (t, e) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    h.default.showLog("隐藏Banner广告条");
    clearInterval(this._showBannerTimerId);
  };
  e.prototype.HideDefaultBanner = function () {
    h.default.showLog("隐藏默认Banner广告");
    for (var t = 0; t < c.utils.config.wechatconfig.bannerAdConfigs.length; t++) {
      var e = c.utils.config.wechatconfig.bannerAdConfigs[t];
      if (e.type == "default" && e.defaultBanner) {
        e.defaultBanner.hide();
      }
    }
  };
  e.prototype.HideNativeBanner = function () {
    h.default.showLog("隐藏原生Banner广告");
    for (var t = 0; t < c.utils.config.wechatconfig.bannerAdConfigs.length; t++) {
      var e = c.utils.config.wechatconfig.bannerAdConfigs[t];
      if (e.type == "native" && e.nativeBanner) {
        e.nativeBanner.hide();
      }
    }
  };
  e.prototype.ShowInterstitial = function (t) {
    var e = this;
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (l.default.IsAlipay) {
      d.default.EventAd(u.YwAdType.INTERSTITIAL, u.YwAdStatus.AD_ID_REQUEST);
      var i = 0;
      if (c.utils.checkConfigHasKey("interstitial_delay_show_time")) {
        i = c.utils.getConfigFloatValue("interstitial_delay_show_time");
      }
      h.default.showLog("插屏广告延时展示！ delayTime:" + i + "秒");
      setTimeout(function () {
        e._createMiniGameInterstitialAd();
      }, 1000 * i);
    }
  };
  e.prototype._createMiniGameInterstitialAd = function () {
    var t = this;
    this.canShowInterstitialAd = true;
    this.interstitialAd = my.createInterstitialAd({
      adUnitId: c.utils.config.alipayConfig.insertId
    });
    this.interstitialAd.onLoad(function () {
      h.default.showLog("支付宝插屏广告，广告加载成功。#can_show=" + t.canShowInterstitialAd);
      d.default.EventAd(u.YwAdType.INTERSTITIAL, u.YwAdStatus.REQUEST_SUCCESS);
      if (t.canShowInterstitialAd) {
        h.default.showLog("支付宝插屏广告，开始展示。");
        t.interstitialAd.show().catch(function (t) {
          h.default.showLog("支付宝插屏广告，展示异常：" + JSON.stringify(t));
          d.default.EventAd(u.YwAdType.INTERSTITIAL, u.YwAdStatus.SHOW_FAIL);
        });
      }
    });
    this.interstitialAd.onError(function (t) {
      h.default.showLog("支付宝插屏广告，产生异常：" + JSON.stringify(t));
      d.default.EventAd(u.YwAdType.INTERSTITIAL, u.YwAdStatus.REQUEST_FAIL);
    });
    this.interstitialAd.onClose(function () {
      h.default.showLog("支付宝插屏广告，广告关闭。");
      t.canShowInterstitialAd = false;
    });
  };
  e.prototype._createBoxInsertAd = function () {
    c.utils.rewardCallFunc = null;
    c.utils.rewardCloseFunc = null;
    if (c.utils.config && c.utils.config.otherconfig.beforGameOverRecGamesPanel && c.utils.getRecommondGameList()) {
      var t = cc.instantiate(c.utils.config.otherconfig.beforGameOverRecGamesPanel);
      t.zIndex = 999999;
      var e = t.getComponent("BeforGameOverRecGamesPanel");
      cc.director.getScene().addChild(t);
      e._location = r.SubLocation.isBoxInsertAd;
      e.init(c.utils.getRecommondGameList());
      e.show();
    } else {
      h.default.showLog("互推插屏展示失败！");
    }
  };
  e.prototype.canShowBoxInsertAd = function () {
    var t = c.utils.getRecommondGameList();
    return !!(t && t.length > 0);
  };
  e.prototype.ShowVideo = function (t) {
    if (l.default.IsAlipay) {
      this._videoCallback = t;
      d.default.EventAd(u.YwAdType.REWARD_VIDEO, u.YwAdStatus.AD_ID_REQUEST);
      if (this._videoAd) {
        this.canShowRewardVideoAd = true;
        this._videoAd.show().then(function () {
          d.default.EventAdWithObj(u.YwAdType.REWARD_VIDEO, u.YwAdStatus.SHOW_SUCCESS, new u.AdEventParameter(c.utils.config.wechatconfig.videoId));
          h.default.showLog("视频显示成功！");
          cc.game.emit(r.default.YZ_AD_MESSAGE, {
            type: u.YwAdType.REWARD_VIDEO,
            status: u.YwAdStatus.SHOW_SUCCESS
          });
        }.bind(this)).catch(function () {
          var t = this;
          d.default.EventAdWithObj(u.YwAdType.REWARD_VIDEO, u.YwAdStatus.SHOW_FAIL, new u.AdEventParameter(c.utils.config.wechatconfig.videoId));
          h.default.showLog("视频未加载！");
          d.default.EventAdWithObj(u.YwAdType.REWARD_VIDEO, u.YwAdStatus.REQUEST, new u.AdEventParameter(c.utils.config.wechatconfig.videoId));
          this._videoAd.load().then(function () {
            return t._videoAd.show();
          }).catch(function (e) {
            h.default.showLog("视频重新加载失败！" + JSON.stringify(e));
            if (t._videoCallback) {
              t._videoCallback(false, "暂无视频广告!");
            }
            t._videoCallback = null;
          });
        }.bind(this));
      } else {
        d.default.EventAdWithObj(u.YwAdType.REWARD_VIDEO, u.YwAdStatus.SHOW_FAIL, new u.AdEventParameter(c.utils.config.wechatconfig.videoId, -1, "未初始化"));
        h.default.showLog("视频未初始化!");
        if (this._videoCallback) {
          this._videoCallback(false, "暂无视频广告!");
        }
      }
    }
  };
  e.prototype.checkRewardInsertIsShow = function () {
    var t = c.utils.getRecommondGameList();
    if (c.utils.isSupportnavigateToMiniGame()) {
      if (c.utils.getConfigBoolValue("is_reward_intersititia") && t && t.length > 0) {
        h.default.showLog("激励插屏显示环境验证通过！");
        return true;
      } else {
        cc.warn("is_reward_intersititia 参数为false，激励插屏组件不显示！");
        return false;
      }
    } else {
      h.default.showLog("当前平台不支持小程序跳转！");
      return false;
    }
  };
  e.prototype.showRewardInsert = function () {};
  e.prototype.hideRewardInsert = function () {};
  e.prototype.ShowCloseBtnBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
  };
  e.prototype.canShowCrossWidget6 = function () {
    if (l.default.IsAlipay) {
      return !!c.utils.isSupportnavigateToMiniGame() || (cc.warn("当前平台不支持游戏内跳转，6元素交叉推广组件不显示！"), false);
    }
  };
  e.prototype.showCrossWidget6 = function () {
    return null;
  };
  e.prototype.showStatementAds = function () {
    this.ShowInterstitial();
    return {
      type: 0,
      node: null
    };
  };
  e.prototype.getBannerAdHeight = function () {
    if (this._curBannerAd) {
      var t = 2 * this._curBannerAd.style.realHeight;
      if (t == null || isNaN(t)) {
        return 0;
      } else {
        return t;
      }
    }
    return 0;
  };
  e.prototype.showNativeTryGameWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
  };
  e.prototype.showCustomAd = function (t) {
    if (t === undefined) {
      t = null;
    }
  };
  e.prototype.hideCustomAd = function () {};
  e.prototype.hideNativeTryGameWidget = function () {};
  e.prototype.ShowBannerByConfigs = function () {};
  e.prototype._createMiniGameBannerAdByConfigs = function () {};
  e.prototype._createNativeBannerAdByConfigs = function () {};
  e.prototype.ShowInterstitialByConfigs = function () {};
  e.prototype._createNativeInterstitialAdByConfigs = function (t) {
    var e = this;
    h.default.showLog("展示原生插屏广告! #index=" + t);
    var i = c.utils.config.wechatconfig.intersitialAdConfigs[t];
    if (i.nativeIntersititialAd) {
      if (i.nativeIntersititialAd.isShow()) {
        d.default.EventAd(u.YwAdType.INTERSTITIAL, u.YwAdStatus.AD_ID_REQUEST_SUCCESS);
        h.default.showLog("原生插屏正在显示，不重新创建！");
      } else {
        d.default.EventAdWithObj(u.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, u.YwAdStatus.REQUEST, new u.AdEventParameter(i.id));
        i.nativeIntersititialAd.show().then(function () {
          d.default.EventAdWithObj(u.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, u.YwAdStatus.SHOW_SUCCESS, new u.AdEventParameter(i.id));
          d.default.EventAd(u.YwAdType.INTERSTITIAL, u.YwAdStatus.AD_ID_REQUEST_SUCCESS);
          h.default.showLog("原生插屏广告显示成功！");
        }).catch(function () {
          h.default.showLog("原生插屏广告显示失败！");
          d.default.EventAdWithObj(u.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, u.YwAdStatus.SHOW_FAIL, new u.AdEventParameter(i.id));
          if (i.nativeIntersititialAd) {
            i.nativeIntersititialAd.destroy();
          }
          i.nativeIntersititialAd = null;
          e.ShowInterstitialByConfigs(t + 1);
        });
      }
    } else {
      d.default.EventAdWithObj(u.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, u.YwAdStatus.REQUEST, new u.AdEventParameter(i.id));
      var o = 420;
      if (cc.winSize.width > cc.winSize.height) {
        o = 300;
      }
      var n = (this.sysInfo.screenWidth - 345) / 2;
      var a = (this.sysInfo.screenHeight - o) / 2;
      var s = this.alipay.createCustomAd({
        adUnitId: i.id,
        adIntervals: 60,
        style: {
          left: n,
          top: a,
          width: 345
        }
      });
      h.default.showLog("native insert ad style left=" + n + ",top=" + a + ";  screenWidth=" + this.sysInfo.screenWidth + ", screenHeight=" + this.sysInfo.screenHeight);
      s.onError(function (o) {
        d.default.EventAdWithObj(u.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, u.YwAdStatus.REQUEST_FAIL, new u.AdEventParameter(i.id, o.errCode, o.errMsg));
        h.default.showLog("原生插屏广告异常！>>>>> #code=" + o.errCode + " #msg=" + o.errMsg);
        if (i.nativeIntersititialAd) {
          i.nativeIntersititialAd.destroy();
        }
        i.nativeIntersititialAd = null;
        e.ShowInterstitialByConfigs(t + 1);
      });
      s.onLoad(function () {
        h.default.showLog("原生插屏广告加载成功！");
        d.default.EventAdWithObj(u.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, u.YwAdStatus.REQUEST_SUCCESS, new u.AdEventParameter(i.id));
        s.show().then(function () {
          d.default.EventAdWithObj(u.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, u.YwAdStatus.SHOW_SUCCESS, new u.AdEventParameter(i.id));
          d.default.EventAd(u.YwAdType.INTERSTITIAL, u.YwAdStatus.AD_ID_REQUEST_SUCCESS);
          if (i.nativeIntersititialAd) {
            i.nativeIntersititialAd.destroy();
          }
          i.nativeIntersititialAd = s;
          h.default.showLog("原生插屏广告显示成功！");
        }).catch(function () {
          d.default.EventAdWithObj(u.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, u.YwAdStatus.SHOW_FAIL, new u.AdEventParameter(i.id));
          h.default.showLog("原生插屏广告显示失败！");
          if (i.nativeIntersititialAd) {
            i.nativeIntersititialAd.destroy();
          }
          i.nativeIntersititialAd = null;
          e.ShowInterstitialByConfigs(t + 1);
        });
      });
    }
  };
  e.prototype._createMiniGameInterstitialAdByConfigs = function (t) {
    var e = this;
    h.default.showLog("展示默认插屏广告!");
    if (!c.utils.wechatTool.isOverMinVersion("2.6.0")) {
      h.default.showLog("当前版本不支持插屏广告!");
      return void this.ShowInterstitialByConfigs(t + 1);
    }
    var i = c.utils.config.wechatconfig.intersitialAdConfigs[t];
    h.default.showLog("默认插屏广告ID:", i.id);
    if (!i.defaultInterstitialAd) {
      i.defaultInterstitialAd = wx.createInterstitialAd({
        adUnitId: i.id.trim()
      });
      if (i.defaultInterstitialAd) {
        i.defaultInterstitialAd.onLoad(function () {
          h.default.showLog("默认插屏广告拉取成功!");
          d.default.EventAdWithObj(u.YwAdType.INTERSTITIAL, u.YwAdStatus.REQUEST_SUCCESS, new u.AdEventParameter(i.id));
        });
        i.defaultInterstitialAd.onClose(function () {
          h.default.showLog("插屏广告被关闭!");
        });
      } else {
        d.default.EventAdWithObj(u.YwAdType.INTERSTITIAL, u.YwAdStatus.REQUEST_FAIL, new u.AdEventParameter(i.id, -1, "初始化失败"));
        h.default.showLog("插屏组件初始化失败!");
      }
    }
    if (i.defaultInterstitialAd) {
      i.defaultInterstitialAd.show().then(function () {
        d.default.EventAd(u.YwAdType.INTERSTITIAL, u.YwAdStatus.AD_ID_REQUEST_SUCCESS);
        d.default.EventAdWithObj(u.YwAdType.INTERSTITIAL, u.YwAdStatus.SHOW_SUCCESS, new u.AdEventParameter(i.id));
        h.default.showLog("插屏广告展示成功!");
      }).catch(function (o) {
        d.default.EventAdWithObj(u.YwAdType.INTERSTITIAL, u.YwAdStatus.SHOW_FAIL, new u.AdEventParameter(i.id, -1, JSON.stringify(o)));
        h.default.showLog("插屏广告展示失败!", JSON.stringify(o));
        e.ShowInterstitialByConfigs(t + 1);
      });
    } else {
      d.default.EventAdWithObj(u.YwAdType.INTERSTITIAL, u.YwAdStatus.SHOW_FAIL, new u.AdEventParameter(i.id, -1, "未初始化"));
      h.default.showLog("插屏广告未初始化");
      this.ShowInterstitialByConfigs(t + 1);
    }
  };
  return a([_], e);
}(s.default);
exports.default = p;