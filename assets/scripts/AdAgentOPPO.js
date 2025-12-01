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
var d = require("./YZ_NativeAdObject");
var u = require("./NativeTryGamesWidget");
var h = require("./CompatibleTool");
var f = require("./YouWanAnalytics");
var _ = require("./EventAdInfo");
var p = require("./YwLogUtils");
var g = cc._decorator;
var v = g.ccclass;
g.property;
var y = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._bannerAd = null;
    e._insertAd = null;
    e._videoAd = null;
    e._nativeBannerAd = [];
    e._nativeInsertAd = [];
    e._nativeSingleAd = [];
    e._nativeAd = null;
    e._isBannerShow = false;
    e._isInsertShow = false;
    e._curPosIdIndexNativeBanner = 0;
    e._curPosIdIndexNativeInser = 0;
    e._curPosIdIndexSingleNative = 0;
    e._nativeData = null;
    e._nativeInsertData = null;
    e._nativeBannerNode = null;
    e._nativeInsertNode = null;
    e._videoCallback = null;
    e._videoLoaded = null;
    e._miniBannerHeight = 0;
    e._showBannerCallBack = null;
    e._nativeAdObject = null;
    e._insertShowCount = 0;
    e._insertLastShowTime = 0;
    e._curNativeItem = null;
    e._isNativeBannerShow = false;
    e.lastLastShowVideoTime = 0;
    e._bannerHideCount = 0;
    e.canShowNativeBanner = true;
    e._nativeBannerInfo = null;
    e.show_ad_by_config = true;
    e._nativeIsClose = false;
    e._showBannerTimerId = 0;
    e._delayShowBannerId = 0;
    e._curLocation = r.BannerLocation.None;
    e._isTimeRefresh = false;
    e._startBannerTimerTask = 0;
    e._showBannerCount = 0;
    e.tryGameAdArr = [];
    e._nativeInsertAdShowCount = 0;
    e.miniInserAdIsCreate = false;
    e._curNativeBannerInfo = {};
    e._singleAdCreateTime = 0;
    e._rewardInsertNode = null;
    e.signleNativeAd = null;
    e._nativeTryGameNode = null;
    e.nativeTemplateBannerAd = null;
    e._rec_game_portal = null;
    e.intersititial_videoAd = null;
    e._isDataInit = false;
    e._nativeSplashNode = null;
    return e;
  }
  n(e, t);
  e.prototype.getNativeBannerInfo = function () {
    if (this._nativeBannerInfo && this._nativeBannerInfo.location == this._curLocation) {
      return this._nativeBannerInfo;
    } else {
      return c.utils.config.oppoconfig.getNativeBannerInfo(this._curLocation);
    }
  };
  e.prototype.Init = function () {
    var t = this;
    cc.director.on("IsDataInit", function () {
      t._isDataInit = true;
      cc.director.off("IsDataInit");
    }, this);
    if (l.default.IsOPPO) {
      c.utils.registerServerInitEvent(function () {
        p.default.showLog("OPPO 广告代理组件初始化!");
        p.default.showLog("OPPO 小游戏广告组件初始化成功!");
        t._initVideoAd();
      }, this);
    }
  };
  e.prototype.ShowBanner = function (t, e, i) {
    var o = this;
    if (t === undefined) {
      t = null;
    }
    if (e === undefined) {
      e = null;
    }
    if (i === undefined) {
      i = false;
    }
    if (l.default.IsOPPO) {
      if (!c.utils.configIsNotNull()) {
        return void p.default.showLog("未请求到配置文件！");
      }
      this._showBannerCount++;
      var n = this._curLocation;
      this._curLocation = t;
      this._isTimeRefresh = i;
      if (n != t) {
        this.HideBanner(t);
      }
      var a = (new Date().getTime() - this._startBannerTimerTask) / 1000;
      var s = c.utils.getConfigFloatValue("banner_refresh_time", 18);
      if (e && e.isRefresh) {
        i = true;
      } else if (s && s > 0 && a > s) {
        i = true;
      }
      f.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST);
      if (-1 == this.getNativeBannerInfo().is_show_banner) {
        p.default.showLog("当前位置配置为不展示banner!");
        return void this.HideBanner(t);
      }
      if (this.getNativeBannerInfo().is_show_rec > -1) {
        this.HideBanner(t);
        p.default.showLog("当前位置显示互推banner");
        if (c.utils.oppoTool.canShowRecommend()) {
          return void c.utils.oppoTool.showOppoRecBanner();
        }
        p.default.showLog("当前平台不支持互推banner");
      } else if (!i && !this.show_ad_by_config && c.utils.getConfigBoolValue("nbclr") && this._curNativeBannerInfo.nativeBannerAd) {
        p.default.showLog("服务器配置定时器刷新数据 ");
        p.default.showLog("原生banner延迟显示" + this.getNativeBannerInfo().delay_show_time + "秒");
        clearTimeout(this._showBannerTimerId);
        clearTimeout(this._delayShowBannerId);
        this._delayShowBannerId = setTimeout(function () {
          o._showNativeBanner(o._curNativeBannerInfo.nativeBannerAd, o._curNativeBannerInfo.data);
        }, 1000 * this.getNativeBannerInfo().delay_show_time);
        p.default.showLog("开启定时刷新 >>>>>>>>>" + (s - a));
        return void (this._showBannerTimerId = setTimeout(function () {
          p.default.showLog("定时" + s + "秒调用showbanner");
          o.ShowBanner(o._curLocation, {}, true);
        }, 1000 * (s - a)));
      }
      this.canShowNativeBanner = true;
      this._nativeIsClose = false;
      clearTimeout(this._showBannerTimerId);
      clearTimeout(this._delayShowBannerId);
      p.default.showLog("清理定时器");
      if (c.utils.configIsNotNull()) {
        if (s && s > 0) {
          p.default.showLog("开启定时刷新 >>>>>>>>>" + s);
          this._showBannerTimerId = setTimeout(function () {
            p.default.showLog("定时" + s + "秒调用showbanner");
            o.ShowBanner(o._curLocation, {}, true);
          }, 1000 * s);
        }
        if (this.show_ad_by_config) {
          return void this.ShowBannerByConfigs(0);
        }
      } else {
        p.default.showLog("服务器配置数据未初始化!");
      }
    }
  };
  e.prototype.hideMiniGameBanner = function () {
    if (this._bannerAd) {
      if (c.utils.oppoTool.isOverMiniVersion("1050")) {
        p.default.showLog("销毁小游戏Banner");
        this._bannerAd.destroy();
        this._bannerAd = null;
      } else {
        p.default.showLog("当前小游戏平台小于1051，只能隐藏小游戏Banner");
        this._bannerAd.hide();
      }
    }
  };
  e.prototype.hideNativeBanner = function () {
    if (this._nativeBannerNode) {
      p.default.showLog("隐藏原生Banner");
      this._nativeBannerNode.active = false;
    }
  };
  e.prototype.hideBanner = function (t) {
    switch (t) {
      case "default":
        this.hideNativeBanner();
        c.utils.hideRecommendGamesBanner();
        this.hideNativeTemplateBannerAd();
        if (c.utils.oppoTool && c.utils.oppoTool._rec_is_banner) {
          c.utils.oppoTool.hideOppoRecBanner();
        }
        break;
      case "native":
        this.hideMiniGameBanner();
        c.utils.hideRecommendGamesBanner();
        this.hideNativeTemplateBannerAd();
        if (c.utils.oppoTool && c.utils.oppoTool._rec_is_banner) {
          c.utils.oppoTool.hideOppoRecBanner();
        }
        break;
      case "template":
        this.hideMiniGameBanner();
        this.hideNativeBanner();
        c.utils.hideRecommendGamesBanner();
        if (c.utils.oppoTool && c.utils.oppoTool._rec_is_banner) {
          c.utils.oppoTool.hideOppoRecBanner();
        }
        break;
      case "rec":
        this.hideMiniGameBanner();
        this.hideNativeBanner();
        c.utils.hideRecommendGamesBanner();
        this.hideNativeTemplateBannerAd();
        break;
      default:
        this.hideMiniGameBanner();
        this.hideNativeBanner();
        c.utils.hideRecommendGamesBanner();
        this.hideNativeTemplateBannerAd();
        if (c.utils.oppoTool && c.utils.oppoTool._rec_is_banner) {
          c.utils.oppoTool.hideOppoRecBanner();
        }
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsOPPO) {
      clearTimeout(this._showBannerTimerId);
      clearTimeout(this._delayShowBannerId);
      this._isBannerShow = false;
      this._nativeIsClose = true;
      this.canShowNativeBanner = false;
      this.hideBanner("");
    }
  };
  e.prototype.hideKyxBanner = function () {
    this.hideBanner("rec");
  };
  e.prototype.showNativeTryGameWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsOPPO) {
      p.default.showLog("显示原生抖动试玩 nativeNeedChange=", c.utils.nativeNeedChange, "  utils.tryGameDate", c.utils.tryGameDate, "utils.config.oppoconfig.nativeTryGameIds", c.utils.config.oppoconfig.nativeTryGameIds);
      if ((c.utils.nativeNeedChange || !c.utils.tryGameDate) && c.utils.config.oppoconfig.nativeTryGameIds) {
        var e = c.utils.config.oppoconfig.nativeTryGameIds.length;
        p.default.showLog("len:" + e);
        for (var i = function (t) {
            if (o.tryGameAdArr[t]) {
              o.tryGameAdArr[t].load();
            } else {
              var e = c.utils.config.oppoconfig.nativeTryGameIds[t];
              p.default.showLog("创建原生抖动试玩广告， posId:" + e);
              var i = qg.createNativeAd({
                posId: e
              });
              if (i) {
                i.onLoad(function (t) {
                  c.utils.nativeNeedChange = false;
                  if (t && t.adList && t.adList.length > 0) {
                    var e = (t = JSON.parse(JSON.stringify(t))).adList[0].adId;
                    p.default.showLog("adId:" + e);
                    var o = true;
                    c.utils.tryGameDate.forEach(function (t) {
                      if (e == t.date[0].adId) {
                        o = false;
                      }
                    });
                    if (o) {
                      c.utils.tryGameDate.push({
                        tryGameAd: i,
                        date: t.adList
                      });
                      if (c.utils._nativeTryGameNode) {
                        c.utils._nativeTryGameNode.getComponent(u.default).init();
                      }
                    }
                    p.default.showLog("原生抖动试完广告资源拉取成功，是否可以添加广告" + o);
                    p.default.showLog(JSON.stringify(t));
                  }
                });
                i.onError(function (t) {
                  p.default.showLog("原生抖动广告资源拉取失败！" + t.code + t.msg);
                  c.utils.nativeNeedChange = true;
                });
                i.load();
                o.tryGameAdArr[t] = i;
              }
            }
          }, o = this, n = 0; n < e; n++) {
          i(n);
        }
      }
      this.createNativeTryGameWidget(t);
    }
  };
  e.prototype.ShowInterstitialByConfigs = function (t) {
    p.default.showLog("ShowInterstitialByConfigs  index=" + t + " #configsLength=" + c.utils.config.oppoconfig.intersitialAdConfigs.length);
    if (t < c.utils.config.oppoconfig.intersitialAdConfigs.length) {
      var e = c.utils.config.oppoconfig.intersitialAdConfigs[t];
      p.default.showLog("ShowInterstitialByConfigs adInfo:" + JSON.stringify(e));
      switch (e.type) {
        case "default":
          this._createMiniGameInsertAdByConfig(t);
          break;
        case "native":
          this._createNativeInsertAdByConfig(t);
          break;
        case "template":
          this._createNativeTemplateIntersitialAd(t);
          break;
        case "game_portal":
          this.showOppoGamePortal(t);
          break;
        case "reward_video":
          this.showRewardVideo(t);
      }
    } else {
      f.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_FAIL);
      p.default.showLog("插屏展示失败，所有广告类型都未请求到广告！");
    }
  };
  e.prototype.ShowBannerByConfigs = function (t) {
    p.default.showLog("ShowBannerByConfigs  index=" + t + " #configsLength=" + c.utils.config.oppoconfig.bannerAdConfigs.length);
    if (t < c.utils.config.oppoconfig.bannerAdConfigs.length) {
      var e = c.utils.config.oppoconfig.bannerAdConfigs[t];
      p.default.showLog("ShowBannerByConfigs adInfo:" + JSON.stringify(e));
      switch (e.type) {
        case "default":
          this._createMiniGameBannerAdByConfigs(t);
          break;
        case "native":
          this._createNativeBannerAdByConfigs(t);
          break;
        case "template":
          this._createNativeTemplateBannerAd(t);
      }
    } else {
      f.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
      p.default.showLog("Banner展示失败，所有广告类型都未请求到广告！");
    }
  };
  e.prototype.ShowInterstitial = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsOPPO) {
      if (c.utils.configIsNotNull()) {
        if (!this.checkInsertAdShow()) {
          return;
        }
        f.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST);
        if (this.show_ad_by_config) {
          return void c.utils.delayCall(function () {
            e.ShowInterstitialByConfigs(0);
          }, c.utils.getConfigFloatValue("interstitial_delay_show_time", 0));
        }
      } else {
        f.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_FAIL);
        p.default.showLog("服务器配置数据未初始化!");
      }
    }
  };
  e.prototype.ShowVideo = function (t) {
    if (l.default.IsOPPO) {
      this._videoCallback = t;
      if ((new Date().getTime() - this.lastLastShowVideoTime) / 1000 < 4) {
        p.default.showLog("视频广告请求间隔小于4秒,直接返回false");
        return void (this._videoCallback && (this._videoCallback(false, "暂无视频广告!"), this._videoCallback = null));
      }
      if (c.utils.configIsNotNull() && c.utils.oppoTool.isOverMiniVersion("1040") && (this._videoAd || this._initVideoAd(), this._videoAd && this._videoLoaded)) {
        this._videoAd.show();
        return void f.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.SHOW_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.videoId));
      }
      p.default.showLog("暂无视频广告!");
      if (this._videoCallback) {
        this._videoAd.load();
        f.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.oppoconfig.videoId));
        this._videoCallback(false, "暂无视频广告!");
        this._videoCallback = null;
      }
    }
  };
  e.prototype._initVideoAd = function () {
    var t = this;
    if (!this._videoAd) {
      if (c.utils.config.oppoconfig.videoId) {
        this._videoAd = qg.createRewardedVideoAd({
          posId: c.utils.config.oppoconfig.videoId
        });
        var e = this;
        if (this._videoAd) {
          p.default.showLog("初始化注册视频回调!");
          this._videoAd.load();
          f.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.oppoconfig.videoId));
          this._videoAd.onLoad(function () {
            f.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.videoId));
            p.default.showLog("激励视频加载成功");
            e._videoLoaded = true;
          });
          this._videoAd.onError(function (t) {
            f.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.videoId, t.code, t.msg));
            p.default.showLog("激励视频出错: " + t.code + t.msg);
            e._videoLoaded = false;
            if (e._videoCallback) {
              e._videoCallback(false, "暂无视频广告!");
              e._videoCallback = null;
            }
          });
          this._videoAd.onClose(function (i) {
            setTimeout(function () {
              e._videoAd.load();
              f.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.oppoconfig.videoId));
              p.default.showLog("延迟3秒重新加载视频广告");
            }, 3000);
            if (i.isEnded) {
              t.lastLastShowVideoTime = new Date().getTime();
              p.default.showLog("激励视频广告完成，发放奖励");
              if (e._videoCallback) {
                e._videoCallback(true, "");
                e._videoCallback = null;
              }
              f.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REWARD_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.videoId));
            } else {
              p.default.showLog("激励视频广告取消关闭，不发放奖励");
              f.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REWARD_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.videoId));
              if (e._videoCallback) {
                e._videoCallback(false, "观看完视频才能获得奖励!");
                e._videoCallback = null;
              }
            }
          });
        }
      } else {
        p.default.showLog("视频广告Id配置错误!");
      }
    }
  };
  e.prototype.checkInsertAdShow = function () {
    var t = c.utils.getConfigIntValue("intersititial_max_show_count", 0);
    var e = c.utils.getConfigIntValue("interstitial_interval_time", 0);
    var i = (new Date().getTime() - this._insertLastShowTime) / 1000;
    p.default.showLog("OPPO服务器插屏最大显示次数为：" + t + ",间隔显示时间为：" + e + "秒！");
    p.default.showLog("OPPO插屏当前广告显示次数：" + c.utils.oppoTool.insertAdShowCounts + "次，间隔时间：" + i + "秒！");
    if (t > 0 && c.utils.oppoTool.insertAdShowCounts >= t) {
      p.default.showLog("OPPO插屏广告显示的次数达到" + t + "次。插屏不显示");
      return false;
    } else {
      return !(e > 0 && i < e && (p.default.showLog("OPPO插屏广告显示的间隔少于" + e + "秒。插屏不显示"), 1));
    }
  };
  e.prototype._createMiniGameInsertAdByConfig = function (t) {
    var e = this;
    if (l.default.IsOPPO) {
      this._isInsertShow = true;
      p.default.showLog("_createMiniGameInsertAdByIndex: index=" + t);
      if (c.utils.config.oppoconfig && t < c.utils.config.oppoconfig.intersitialAdConfigs.length) {
        var i = qg.createInsertAd({
          adUnitId: c.utils.config.oppoconfig.intersitialAdConfigs[t].id
        });
        if (i) {
          p.default.showLog("注册小游戏插屏广告回调！");
          var o = function () {
            i.offShow();
            i.offError();
            i.offLoad();
          };
          i.onError(function (n) {
            f.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id, n.code, n.msg));
            p.default.showLog("OPPO 小游戏插屏广告出错:" + n.code + n.msg);
            if (e._isInsertShow) {
              e.ShowInterstitialByConfigs(t + 1);
            }
            i.offError();
            o();
          }.bind(this));
          i.onLoad(function () {
            p.default.showLog("OPPO 小程序插屏广告加载成功!");
            f.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
            if (e._isInsertShow) {
              e._isInsertShow = false;
              i.show();
              e._isInsertShow = false;
              c.utils.oppoTool.countInserShowCount();
              e._insertLastShowTime = new Date().getTime();
              if (c.utils.getConfigBoolValue("interstitial_show_hidden_banner")) {
                e.HideBanner();
              }
            }
          }.bind(this));
          i.onShow(function () {
            p.default.showLog("OPPO 小游戏插屏广告显示成功！  ");
            f.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_SUCCESS);
            f.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.SHOW_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
            o();
          }.bind(this));
          if (this.miniInserAdIsCreate) {
            i.load();
            f.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
          } else {
            this.miniInserAdIsCreate = true;
            f.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
          }
        }
        if (!i) {
          f.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
          p.default.showLog("OPPO小游戏插屏广告创建失败！");
          this.ShowInterstitialByConfigs(t + 1);
        }
      } else {
        p.default.showLog("OPPO 小游戏插屏广告配置信息错误!");
      }
    }
  };
  e.prototype._createMiniGameBannerAdByConfigs = function (t) {
    var e = this;
    p.default.showLog("_createMiniGameBannerAdByConfigs: #index=" + t);
    if (l.default.IsOPPO) {
      this._isBannerShow = true;
      f.default.EventAdWithObj(_.YwAdType.BANNER, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id));
      if (c.utils.config.oppoconfig && t < c.utils.config.oppoconfig.bannerAdConfigs.length) {
        var i = {
          top: 0
        };
        if (this.getNativeBannerInfo()._alignType === "top") {
          i.top = 0;
        } else {
          i = null;
        }
        this._bannerAd = qg.createBannerAd({
          posId: c.utils.config.oppoconfig.bannerAdConfigs[t].id,
          style: i
        });
        if (this._bannerAd) {
          p.default.showLog("注册小游戏banner回调!");
          this._bannerAd.onError(function (i) {
            e._bannerAd.offError();
            f.default.EventAdWithObj(_.YwAdType.BANNER, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id));
            p.default.showLog("OPPO 小游戏 Configs Banner广告出错: " + i.code + i.msg);
            if (-1 == e.getNativeBannerInfo().st_banner_show_back_up) {
              p.default.showLog("服务器配置不显示备用广告");
              return void f.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
            }
            if (e._isBannerShow) {
              e._isBannerShow = false;
              e.ShowBannerByConfigs(t + 1);
            }
          });
          this._bannerAd.onHide(function () {
            e._bannerAd.offHide();
            if (e._isNativeBannerShow) {
              e._isNativeBannerShow = false;
              p.default.showLog("OPPO 小游戏Banner 广告隐藏,来自原生的显示，不增加隐藏次数，当前隐藏次数>" + c.utils.oppoTool.bannerAdCloseCounts);
            } else {
              c.utils.oppoTool.countBannerCloseCount();
              p.default.showLog("OPPO 小游戏Banner 广告隐藏,当前隐藏次数>" + c.utils.oppoTool.bannerAdCloseCounts);
            }
          });
          if (this.getNativeBannerInfo()._alignType !== "top") {
            this._bannerAd.style.top = c.utils.oppoTool.SysInfo.screenHeight;
          }
          this._bannerAd.show().then(function () {
            e._bannerAd.offShow();
            p.default.showLog("OPPO 小游戏Banner显示成功！");
            f.default.EventAdWithObj(_.YwAdType.BANNER, _.YwAdStatus.SHOW_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id));
            f.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_SUCCESS);
            e.hideBanner("default");
            if (e._showBannerCallBack) {
              e._showBannerCallBack();
            }
            e._showBannerCallBack = null;
          });
        } else {
          this.ShowBannerByConfigs(t + 1);
          f.default.EventAdWithObj(_.YwAdType.BANNER, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id));
          f.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
        }
      } else {
        p.default.showLog("OPPO 小游戏Banner广告配置信息错误!");
        if (-1 == this.getNativeBannerInfo().st_banner_show_back_up) {
          f.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
          return void p.default.showLog("服务器配置不显示备用广告");
        }
        this.ShowBannerByConfigs(t + 1);
      }
    }
  };
  e.prototype._createNativeBannerAdByConfigs = function (t) {
    var e = this;
    if (l.default.IsOPPO && (f.default.EventAdWithObj(_.YwAdType.NATIVE_BANNER, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id)), p.default.showLog("_createNativeBannerAdByConfigs: #index=" + t), c.utils.config.oppoconfig && t < c.utils.config.oppoconfig.bannerAdConfigs.length)) {
      var i = c.utils.config.oppoconfig.bannerAdConfigs[t].nativeBannerAd;
      if (!i) {
        p.default.showLog("创建原生广告Banner。 posId:" + c.utils.config.oppoconfig.bannerAdConfigs[t].id);
        if (i = qg.createNativeAd({
          posId: c.utils.config.oppoconfig.bannerAdConfigs[t].id
        })) {
          c.utils.config.oppoconfig.bannerAdConfigs[t].nativeBannerAd = i;
          i.onLoad(function (o) {
            f.default.EventAdWithObj(_.YwAdType.NATIVE_BANNER, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id));
            if (e._nativeIsClose) {
              p.default.showLog("隐藏了BANNER，不做任何处理！");
            } else {
              if (o && o.adList && o.adList.length > 0) {
                e._startBannerTimerTask = new Date().getTime();
                p.default.showLog("原生Banner广告资源拉取成功！");
                p.default.showLog(JSON.stringify(o));
                var n = (o = JSON.parse(JSON.stringify(o))).adList[0];
                if (e._checkNativeDataValid(n) || e.getNativeBannerInfo().show_st_banner) {
                  return void (e.canShowNativeBanner ? (e._curPosIdIndexNativeBanner = 0, e._showNativeBanner(i, n), e._curNativeBannerInfo.nativeBannerAd = i, e._curNativeBannerInfo.data = n, e.hideBanner("native"), f.default.EventAdWithObj(_.YwAdType.NATIVE_BANNER, _.YwAdStatus.SHOW_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id)), f.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_SUCCESS)) : p.default.showLog("已经隐藏banner不可重复展示"));
                }
              }
              p.default.showLog("原生Banner广告资源出错！");
              if (-1 == e.getNativeBannerInfo().st_banner_show_back_up) {
                p.default.showLog(">>>>>服务器配置不显示备用广告！");
                f.default.EventAdWithObj(_.YwAdType.NATIVE_BANNER, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id));
                return void f.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
              }
              e.ShowBannerByConfigs(t + 1);
            }
          });
          i.onError(function (i) {
            f.default.EventAdWithObj(_.YwAdType.NATIVE_BANNER, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id));
            if (e._nativeIsClose) {
              p.default.showLog("隐藏了BANNER，不做任何处理！");
            } else {
              p.default.showLog("原生Banner广告资源拉取失败！" + i.code + i.msg);
              if (-1 == e.getNativeBannerInfo().st_banner_show_back_up) {
                p.default.showLog(">>>>>服务器配置不显示备用广告！");
                return void f.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
              }
              e.ShowBannerByConfigs(t + 1);
            }
          });
        }
      }
      if (i) {
        p.default.showLog("nativeBannerAd reLoad>>");
        i.load();
      } else {
        if (-1 == this.getNativeBannerInfo().st_banner_show_back_up) {
          p.default.showLog(">>>>>服务器配置不显示备用广告！");
          return void f.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
        }
        this.ShowBannerByConfigs(t + 1);
      }
    }
  };
  e.prototype._createNativeInsertAdByConfig = function (t) {
    var e = this;
    if (l.default.IsOPPO && (p.default.showLog("_createNativeInsertAdByConfig: #index=" + t), c.utils.config.oppoconfig && t < c.utils.config.oppoconfig.intersitialAdConfigs.length)) {
      var i = c.utils.config.oppoconfig.intersitialAdConfigs[t].nativeInsertAd;
      f.default.EventAdWithObj(_.YwAdType.NATIVE_INTERSTITIAL, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
      if (!i) {
        if (c.utils.config.oppoconfig.intersitialAdConfigs[t].id) {
          p.default.showLog("创建原生插屏广告。 posId:" + c.utils.config.oppoconfig.intersitialAdConfigs[t].id);
          if (i = qg.createNativeAd({
            posId: c.utils.config.oppoconfig.intersitialAdConfigs[t].id
          })) {
            c.utils.config.oppoconfig.intersitialAdConfigs[t].nativeInsertAd = i;
            i.onLoad(function (o) {
              f.default.EventAdWithObj(_.YwAdType.NATIVE_INTERSTITIAL, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
              if (o && o.adList && o.adList.length > 0) {
                p.default.showLog("原生插屏广告资源拉取成功！");
                p.default.showLog(JSON.stringify(o));
                var n = (o = JSON.parse(JSON.stringify(o))).adList[0];
                if (e._checkNativeInsertDataValid(n)) {
                  f.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_SUCCESS);
                  f.default.EventAdWithObj(_.YwAdType.NATIVE_INTERSTITIAL, _.YwAdStatus.SHOW_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
                  return void e._showNativeInsert(i, n);
                }
                p.default.showLog("原生插屏广告资源不合法！");
                f.default.EventAdWithObj(_.YwAdType.NATIVE_INTERSTITIAL, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
              }
              p.default.showLog("原生插屏广告资源出错！");
              e.ShowInterstitialByConfigs(t + 1);
            });
            i.onError(function (i) {
              p.default.showLog("原生插屏广告资源拉取失败！" + i.code + i.msg);
              f.default.EventAdWithObj(_.YwAdType.NATIVE_INTERSTITIAL, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id, i.code, i.msg));
              e.ShowInterstitialByConfigs(t + 1);
            });
          }
        }
      }
      if (i) {
        i.load();
      } else {
        f.default.EventAdWithObj(_.YwAdType.NATIVE_INTERSTITIAL, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
        p.default.showLog("创建原生插屏失败：#index=" + t);
        this.ShowInterstitialByConfigs(t + 1);
      }
    }
  };
  e.prototype.getNativeAdData = function () {
    if (!this._nativeAdObject) {
      this._nativeAdObject = new d.default();
    }
    this._nativeAdObject._nativeObj = this._nativeAd;
    if (this._nativeAdObject.data && this._nativeAdObject.data.adId != this._nativeData.adId) {
      this._nativeAdObject.is_reportClick = false;
      this._nativeAdObject.is_reportShow = false;
    }
    this._nativeAdObject.data = this._nativeData;
    if (this._nativeData && this._nativeAd) {
      p.default.showLog("获取原生数据 >>>", this._nativeData, "...", this._nativeAdObject);
      return this._nativeAdObject;
    } else {
      return null;
    }
  };
  e.prototype.createNativeAd = function (t, e) {
    var i = this;
    if (t === undefined) {
      t = null;
    }
    p.default.showLog("_createNativeAd >>>>>");
    if (l.default.IsOPPO) {
      if (e) {
        this._curNativeItem = e;
      }
      var o = c.utils.getConfigIntValue("st_native_ad_refresh_time", 0);
      if (this._nativeAdObject && this._nativeAdObject.data && !this._nativeAdObject.is_reportClick && (new Date().getTime() - this._singleAdCreateTime) / 1000 < o) {
        p.default.showLog("当前原生广告的展示时间" + (new Date().getTime() - this._singleAdCreateTime) / 1000 + "秒，未达刷新时间" + o + "秒限制，直接使用上一次数据！");
        return void this._showNativeAd();
      }
      p.default.showLog("_curPosIdIndexSingleNative:" + this._curPosIdIndexSingleNative + "  #this._nativeSingleAd.length" + this._nativeSingleAd.length);
      var n = this._nativeSingleAd[this._curPosIdIndexSingleNative];
      if (!n) {
        if (c.utils.config.oppoconfig.nativeSingleAdIds && c.utils.config.oppoconfig.nativeSingleAdIds[this._curPosIdIndexSingleNative]) {
          p.default.showLog("创建原生广告。 posId:" + c.utils.config.oppoconfig.nativeSingleAdIds[this._curPosIdIndexSingleNative]);
          if (n = qg.createNativeAd({
            posId: c.utils.config.oppoconfig.nativeSingleAdIds[this._curPosIdIndexSingleNative]
          })) {
            this._nativeSingleAd.push(n);
            n.onLoad(function (t) {
              if (t && t.adList && t.adList.length > 0) {
                p.default.showLog("原生广告资源拉取成功！");
                p.default.showLog(JSON.stringify(t));
                var e = (t = JSON.parse(JSON.stringify(t))).adList[0];
                if (i._checkNativeDataValid(e)) {
                  i._singleAdCreateTime = new Date().getTime();
                  i._curPosIdIndexSingleNative = 0;
                  i._nativeData = e;
                  i._nativeAd = n;
                  return void i._showNativeAd();
                }
                p.default.showLog("原生广告资源不合法！");
              }
              p.default.showLog("原生广告资源出错！");
              i._curPosIdIndexSingleNative++;
              if (i._curPosIdIndexSingleNative < c.utils.config.oppoconfig.nativeSingleAdIds.length) {
                i.createNativeAd();
              } else {
                i._curPosIdIndexSingleNative = 0;
                p.default.showLog("单个原生广告ID遍历完毕，无法展示！");
              }
            });
            n.onError(function (t) {
              p.default.showLog("原生单个广告资源拉取失败！" + t.code + t.msg);
              i._curPosIdIndexSingleNative++;
              if (i._curPosIdIndexSingleNative < c.utils.config.oppoconfig.nativeSingleAdIds.length) {
                i.createNativeAd();
              } else {
                i._curPosIdIndexSingleNative = 0;
                p.default.showLog("单个原生广告ID遍历完毕，无法展示！");
              }
            });
          }
        }
      }
      if (n) {
        p.default.showLog("nativeSingleAd reload");
        n.load();
      } else {
        this._curPosIdIndexSingleNative++;
        if (c.utils.config.oppoconfig.nativeSingleAdIds && this._curPosIdIndexSingleNative < c.utils.config.oppoconfig.nativeSingleAdIds.length) {
          this.createNativeAd();
        } else {
          this._curPosIdIndexSingleNative = 0;
          p.default.showLog("单个原生广告ID 遍历完毕，无法展示！");
        }
      }
    }
  };
  e.prototype._showNativeBanner = function (t, e) {
    if (l.default.IsOPPO && e) {
      if (cc.isValid(this._nativeBannerNode) && this._nativeBannerNode) {
        this._nativeBannerNode.destroy();
      }
      this._nativeBannerNode = cc.instantiate(c.utils.config.otherconfig.nativeBanner);
      this._nativeBannerNode.position = h.default.position(cc.winSize.width / 2, this._nativeBannerNode.height * this._nativeBannerNode.scaleY / 2);
      cc.director.getScene().addChild(this._nativeBannerNode, 1000);
      if (this._nativeBannerNode) {
        this._nativeBannerNode.active = true;
        var i = this._nativeBannerNode.getComponent("YZ_NativeBanner");
        if (i) {
          i.init(t, e, this.getNativeBannerInfo());
        } else {
          p.default.showLog("NativeBanner组件不存在!");
        }
        if (this._showBannerCallBack) {
          this._showBannerCallBack();
        }
        this._showBannerCallBack = null;
      } else {
        p.default.showLog("原生广告banner位没有创建！");
      }
    }
  };
  e.prototype._showNativeInsert = function (t, e) {
    if (l.default.IsOPPO && e) {
      if (!cc.isValid(this._nativeInsertNode) || !this._nativeInsertNode && c.utils.config.otherconfig.nativeInsert) {
        p.default.showLog("创建原生插屏广告位");
        this._nativeInsertNode = cc.instantiate(c.utils.config.otherconfig.nativeInsert);
        this._nativeInsertNode.position = h.default.position(cc.winSize.width / 2, cc.winSize.height / 2);
        cc.director.getScene().addChild(this._nativeInsertNode, 999999);
      }
      if (this._nativeInsertNode) {
        var i = this._nativeInsertNode.getComponent("YZ_NativeInsert");
        if (i) {
          this._nativeInsertAdShowCount = 0;
          i.init(t, e);
          this._insertLastShowTime = new Date().getTime();
          c.utils.oppoTool.countInserShowCount();
          p.default.showLog("原生插屏显示成功，当前显示次数=" + c.utils.oppoTool.insertAdShowCounts);
          if (c.utils.getConfigBoolValue("interstitial_show_hidden_banner")) {
            this.HideBanner();
          }
        } else {
          p.default.showLog("NativeInsert组件不存在!");
        }
      } else {
        p.default.showLog("原生广告插屏位没有创建！");
      }
    }
  };
  e.prototype.HideSingleNativeAd = function () {
    if (this.signleNativeAd && cc.isValid(this.signleNativeAd)) {
      this.signleNativeAd.destroy();
    }
  };
  e.prototype.ShowCloseBtnBanner = function (t, e) {
    var i = this;
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    p.default.showLog("ShowCloseBtnBanner >>>>>>>>>.");
    var o = 0;
    var n = 0;
    var a = e.closeBtn;
    var s = cc.winSize.height;
    a.opacity = 0;
    if (c.utils.configIsNotNull()) {
      if (c.utils.checkConfigHasKey("is_move_btn")) {
        o = c.utils.getConfigIntValue("is_move_btn");
      }
      if (c.utils.checkConfigHasKey("close_btn_fade_in_time")) {
        n = c.utils.getConfigIntValue("close_btn_fade_in_time");
      }
      p.default.showLog(o == 0 ? "显示banner,且按钮在上面" : "显示Banner,按钮居底部且" + o + "毫秒后移动");
      setTimeout(function () {
        p.default.showLog("延迟调用关闭按钮的Banner >>>>");
        i.ShowBanner(t, e);
        p.default.showLog("utils - adY:240");
        if (a) {
          a.y = -(s / 2 - 240) + a.height;
          p.default.showLog("btnClose.y" + a.y);
        }
      }, o);
      setTimeout(function () {
        a.runAction(cc.fadeIn(0.3));
      }, 1000 * n);
    }
  };
  e.prototype._checkNativeInsertDataValid = function (t) {
    return !!t && t.title && (t.iconUrlList && t.iconUrlList.length > 0 || t.imgUrlList && t.imgUrlList.length > 0);
  };
  e.prototype._checkNativeDataValid = function (t) {
    return !!t && t.imgUrlList && t.imgUrlList.length;
  };
  e.prototype.checkRewardInsertIsShow = function () {
    var t = c.utils.getRecommondGameList();
    if (c.utils.isSupportnavigateToMiniGame()) {
      if (c.utils.getConfigBoolValue("is_reward_intersititia") && t && t.length > 0) {
        p.default.showLog("激励插屏显示环境验证通过！");
        return true;
      } else {
        p.default.showLog("配置中没有is_reward_intersititia参数，激励插屏组件组件不显示！");
        return false;
      }
    } else {
      p.default.showLog("当前平台不支持小程序跳转！");
      return false;
    }
  };
  e.prototype.showRewardInsert = function () {
    p.default.showLog("show reward");
    if (!this.checkRewardInsertIsShow()) {
      if (this._videoCallback) {
        this._videoCallback(false, "暂无视频广告！");
      }
      return void (c.utils.adManager.videoCallBack = null);
    }
    if (!(cc.isValid(this._rewardInsertNode) && this._rewardInsertNode || !c.utils.config.otherconfig.rewardInsert)) {
      p.default.showLog("创建激励插屏广告");
      this._rewardInsertNode = cc.instantiate(c.utils.config.otherconfig.rewardInsert);
      this._rewardInsertNode.position = h.default.position(cc.winSize.width / 2, cc.winSize.height / 2);
      cc.director.getScene().addChild(this._rewardInsertNode, 9999);
    }
    if (this._rewardInsertNode) {
      var t = this._rewardInsertNode.getComponent("RewardInsert");
      if (t) {
        t.isShow = false;
        p.default.showLog("显示激励插屏组件！");
      } else {
        p.default.showLog("RewardInsert组件不存在!");
      }
    } else {
      p.default.showLog("激励插屏没有创建！");
    }
  };
  e.prototype.hideRewardInsert = function () {
    if (this._rewardInsertNode) {
      var t = this._rewardInsertNode.getComponent("RewardInsert");
      if (t) {
        t.hide();
        p.default.showLog("隐藏激励插屏组件！");
      } else {
        p.default.showLog("RewardInsert组件不存在!");
      }
    } else {
      p.default.showLog("激励插屏没有创建！");
    }
  };
  e.prototype.checkIsShowStatementAd = function () {
    return false;
  };
  e.prototype.ShowStatementRecomment = function (t) {
    if (t === undefined) {
      t = true;
    }
    if (this.checkIsShowStatementAd()) {
      if (t) {
        if (c.utils.config.otherconfig.statementRecomment) {
          (e = cc.instantiate(c.utils.config.otherconfig.statementRecomment)).getComponent("YZ_StatementRecommentAd").showNativeAd = t;
          p.default.showLog("显示结算互推和原生广告");
          return e;
        } else {
          p.default.showLog("未找到预制体 StatementRecomment, 请查看CommonUtils组件上是否赋值！");
          return null;
        }
      }
      if (c.utils.config.otherconfig.crossWidget6) {
        var e = cc.instantiate(c.utils.config.otherconfig.crossWidget6);
        p.default.showLog("只显示结算互推广告");
        return e;
      }
      p.default.showLog("未找到预制体 crossWidget6, 请查看CommonUtils组件上是否赋值！");
      return null;
    }
    return null;
  };
  e.prototype._showNativeAd = function () {
    if (this._curNativeItem && cc.isValid(this._curNativeItem.node)) {
      this._curNativeItem.init(this.getNativeAdData());
    }
  };
  e.prototype.ShowSingleNativeAd = function (t) {
    if (c.utils.config.otherconfig.singleNativeAd) {
      if (this.signleNativeAd && cc.isValid(this.signleNativeAd)) {
        this.signleNativeAd.destroy();
      }
      this.signleNativeAd = cc.instantiate(c.utils.config.otherconfig.singleNativeAd);
      var e = this.signleNativeAd.getComponent("YZ_NativeItem");
      e.showType = 2;
      e.params = t;
      this._curNativeItem = e;
      if (t && t.parent) {
        t.parent.addChild(this.signleNativeAd, cc.macro.MAX_ZINDEX);
      }
      this.createNativeAd();
      p.default.showLog("单个原生广告创建成功！");
      return this.signleNativeAd;
    }
    p.default.showLog("未找到预制体 singleNativeAd, 请查看CommonUtils组件上是否赋值！");
    return null;
  };
  e.prototype.showStatementAds = function () {
    var t = {
      type: 0,
      node: null
    };
    if (c.utils.checkConfigHasKey("statement_type")) {
      if (c.utils.getConfigIntValue("statement_type") === 4) {
        t.type = 2;
        t.node = this.ShowSingleNativeAd();
        p.default.showLog("结算广告 >> 单个原生广告>>" + t.node.name);
      } else {
        this.ShowInterstitial();
      }
      return t;
    } else {
      p.default.showLog("没有配置结算广告！");
      return t;
    }
  };
  e.prototype.createNativeTryGameWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (this._nativeTryGameNode && cc.isValid(this._nativeTryGameNode)) {
      this._nativeTryGameNode.destroy();
    }
    var e = cc.instantiate(c.utils.config.otherconfig.nativeTryGameWidget);
    if (e) {
      this._nativeTryGameNode = e;
      this._nativeTryGameNode.zIndex = 9999;
    }
    var i = (e = this._nativeTryGameNode).getComponent(cc.Widget);
    if (t) {
      if (t.group) {
        e.group = t.group;
      }
      if (t.scale != null) {
        e.scale = t.scale;
      }
      if (t.top != null) {
        i.isAlignTop = true;
        i.isAlignBottom = false;
        i.top = t.top;
      } else if (t.bottom != null) {
        i.isAlignTop = false;
        i.isAlignBottom = true;
        i.bottom = t.bottom;
      }
      if (t.left != null) {
        i.isAlignLeft = true;
        i.isAlignRight = false;
        i.left = t.left;
      } else if (t.right != null) {
        i.isAlignLeft = false;
        i.isAlignRight = true;
        i.right = t.right;
      }
      if (t.parent != null) {
        e.parent = t.parent;
      }
    }
    i.updateAlignment();
    e.active = true;
    if (this._nativeTryGameNode) {
      this._nativeTryGameNode.getComponent(u.default).init();
    }
  };
  e.prototype.hideNativeTryGameWidget = function () {
    if (this._nativeTryGameNode && cc.isValid(this._nativeTryGameNode)) {
      this._nativeTryGameNode.destroy();
    }
  };
  e.prototype.canShowNativeTemplateAd = function () {
    return qg.createCustomAd;
  };
  e.prototype.getNativeTemplateAdStyle = function (t) {
    var e = {};
    var i = c.utils.oppoTool.SysInfo;
    switch (t) {
      case 1:
        e.width = "";
        e.top = "";
        e.left = "";
        break;
      case 2:
        e.width = "";
        e.top = (i.screenHeight - 400) / 2;
        e.left = "";
        break;
      case 3:
        e.width = "";
        if (cc.winSize.width > cc.winSize.height) {
          e.top = (i.screenHeight - 100) / 2;
        } else {
          e.top = (i.screenHeight - 300) / 2;
        }
        e.left = "";
    }
    return e;
  };
  e.prototype._createNativeTemplateBannerAd = function (t) {
    var e = this;
    p.default.showLog("_createNativeTemplateBannerAd : #index=" + t);
    f.default.EventAdWithObj(_.YwAdType.NATIVE_TEMPLATE_BANNER, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id));
    if (!this.canShowNativeTemplateAd()) {
      p.default.showLog("当前快应用版本不支持原生模版广告！");
      if (-1 == this.getNativeBannerInfo().st_banner_show_back_up) {
        f.default.EventAd(_.YwAdType.NATIVE_TEMPLATE_BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
        return void p.default.showLog(">>>>>服务器配置不显示备用广告！");
      } else {
        return void this.ShowBannerByConfigs(t + 1);
      }
    }
    if (t < c.utils.config.oppoconfig.bannerAdConfigs.length) {
      this.nativeTemplateBannerAd = qg.createCustomAd({
        adUnitId: c.utils.config.oppoconfig.bannerAdConfigs[t].id,
        style: this.getNativeTemplateAdStyle(1)
      });
      this.nativeTemplateBannerAd.onLoad(function () {
        e.nativeTemplateBannerAd.offLoad();
        p.default.showLog("NativeTemplateBannerAd 广告加载成功");
        f.default.EventAdWithObj(_.YwAdType.NATIVE_TEMPLATE_BANNER, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id));
      });
      this.nativeTemplateBannerAd.onError(function (i) {
        e.nativeTemplateBannerAd.offError();
        f.default.EventAdWithObj(_.YwAdType.NATIVE_TEMPLATE_BANNER, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id));
        p.default.showLog("NativeTemplateBannerAd 广告异常：#erro=" + JSON.stringify(i));
        if (e._nativeIsClose) {
          p.default.showLog("隐藏了BANNER，不做任何处理！");
          return void f.default.EventAd(_.YwAdType.NATIVE_TEMPLATE_BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
        } else if (-1 == e.getNativeBannerInfo().st_banner_show_back_up) {
          f.default.EventAd(_.YwAdType.NATIVE_TEMPLATE_BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
          return void p.default.showLog(">>>>>服务器配置不显示备用广告！");
        } else {
          return void e.ShowBannerByConfigs(t + 1);
        }
      });
      this.nativeTemplateBannerAd.show().then(function () {
        f.default.EventAdWithObj(_.YwAdType.NATIVE_TEMPLATE_BANNER, _.YwAdStatus.SHOW_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.bannerAdConfigs[t].id));
        f.default.EventAd(_.YwAdType.NATIVE_TEMPLATE_BANNER, _.YwAdStatus.AD_ID_REQUEST_SUCCESS);
        e.nativeTemplateBannerAd.offShow();
        p.default.showLog("NativeTemplateBannerAd show success");
        e.hideBanner("template");
      }).catch(function (t) {
        p.default.showLog("NativeTemplateBannerAd show fail with:" + t.errCode + "," + t.errMsg);
      });
    }
  };
  e.prototype.hideNativeTemplateBannerAd = function () {
    p.default.showLog("hideNativeTemplateBannerAd ");
    if (this.nativeTemplateBannerAd) {
      this.nativeTemplateBannerAd.destroy();
    }
    this.nativeTemplateBannerAd = null;
  };
  e.prototype._createNativeTemplateIntersitialAd = function (t) {
    var e = this;
    p.default.showLog("_createNativeTemplateIntersitialAd : #index=" + t);
    if (!this.canShowNativeTemplateAd()) {
      p.default.showLog("当前快应用版本不支持原生模版广告！");
      return void this.ShowInterstitialByConfigs(t + 1);
    }
    if (t < c.utils.config.oppoconfig.intersitialAdConfigs.length) {
      p.default.showLog("nativetemplate style=" + this.getNativeTemplateAdStyle(2));
      var i = qg.createCustomAd({
        adUnitId: c.utils.config.oppoconfig.intersitialAdConfigs[t].id,
        style: this.getNativeTemplateAdStyle(2)
      });
      i.onLoad(function () {
        f.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
        p.default.showLog("NativeTemplateIntersitialAd 广告加载成功");
      });
      i.onError(function (i) {
        p.default.showLog("NativeTemplateIntersitialAd 广告异常：" + JSON.stringify(i));
        e.ShowInterstitialByConfigs(t + 1);
      });
      i.show().then(function () {
        p.default.showLog("NativeTemplateIntersitialAd show success");
        e._insertLastShowTime = new Date().getTime();
        if (c.utils.getConfigBoolValue("interstitial_show_hidden_banner")) {
          e.HideBanner();
        }
        f.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_SUCCESS);
        f.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.SHOW_SUCCESS, new _.AdEventParameter(c.utils.config.oppoconfig.intersitialAdConfigs[t].id));
      }).catch(function (t) {
        p.default.showLog("NativeTemplateIntersitialAd show fail with:" + t.errCode + "," + t.errMsg);
      });
    }
  };
  e.prototype.showOppoGamePortal = function (t) {
    var e = this;
    if (!c.utils.oppoTool.canShowRecommend()) {
      p.default.showLog("当前版本不支持显示官方互推！");
      return void this.ShowInterstitialByConfigs(t + 1);
    }
    if (t < c.utils.config.oppoconfig.intersitialAdConfigs.length) {
      if (this._rec_game_portal) {
        this._rec_game_portal.load().then(function () {
          c.utils.oppoTool.showRecHideNativeAd();
          p.default.showLog("九宫格互推加载成功！");
        }).catch(function (i) {
          e._rec_game_portal.destroy();
          e._rec_game_portal = null;
          e.ShowInterstitialByConfigs(t + 1);
          p.default.showLog("九宫格互推加载失败:" + i.errCode + "," + i.errMsg);
        });
      } else {
        this._rec_game_portal = qg.createGamePortalAd({
          adUnitId: c.utils.config.oppoconfig.intersitialAdConfigs[t].id
        });
        this._rec_game_portal.load().then(function () {
          c.utils.oppoTool.showRecHideNativeAd();
          p.default.showLog("九宫格互推加载成功！");
        }).catch(function (i) {
          e._rec_game_portal.destroy();
          e._rec_game_portal = null;
          e.ShowInterstitialByConfigs(t + 1);
          p.default.showLog("九宫格互推加载失败:" + i.errCode + "," + i.errMsg);
        });
        this._rec_game_portal.onLoad(function () {
          p.default.showLog("互推盒子九宫格广告加载成功");
          e._rec_game_portal.show().then(function () {
            p.default.showLog("互推盒子九宫格广告-显示成功！");
          }).catch(function (i) {
            e._rec_game_portal.destroy();
            e._rec_game_portal = null;
            e.ShowInterstitialByConfigs(t + 1);
            p.default.showLog("互推盒子九宫格广告-显示失败:" + i.errCode + "," + i.errMsg);
          });
        });
        this._rec_game_portal.onClose(function () {
          p.default.showLog("互推盒子九宫格广告关闭");
        });
      }
    }
  };
  e.prototype.showRewardVideo = function (t) {
    var e = this;
    p.default.showLog("调用插屏-激励视频!");
    if (t < c.utils.config.oppoconfig.intersitialAdConfigs.length) {
      if (c.utils.config.oppoconfig.intersitialAdConfigs[t].reward) {
        c.utils.config.oppoconfig.intersitialAdConfigs[t].reward.load();
      } else {
        var i = qg.createRewardedVideoAd({
          posId: c.utils.config.oppoconfig.intersitialAdConfigs[t].id
        });
        i.load();
        i.onLoad(function () {
          p.default.showLog("插屏-激励视频广告加载成功！");
          i.show();
        });
        i.onError(function (i) {
          p.default.showLog("插屏-激励视频出错: " + i.code + i.msg);
          e.ShowInterstitialByConfigs(t + 1);
        });
        i.onClose(function () {
          p.default.showLog("插屏-激励视频广告关闭");
        });
        c.utils.config.oppoconfig.intersitialAdConfigs[t].reward = i;
      }
    }
  };
  e.prototype.GameExit = function () {};
  e.prototype.Share = function () {};
  e.prototype._canShowNativeSplashView = function (t) {
    var e = this;
    if (!this._isDataInit) {
      p.default.showLog("广告数据未初始化完成，设置回调>>>>>");
      cc.director.off("IsDataInit");
      var i = t;
      cc.director.on("IsDataInit", function () {
        p.default.showLog("回调成功,展示开屏广告>>>>>");
        e._isDataInit = true;
        e.showNativeSplashView(i);
        cc.director.off("IsDataInit");
      }, this);
      return false;
    }
    return !!this.canShowNativeTemplateAd() || (p.default.showLog("当前快应用版本不支持原生模版广告！"), t && t(), false);
  };
  e.prototype.showNativeSplashView = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    if (this._canShowNativeSplashView(t) && l.default.IsOPPO) {
      if (c.utils.config.oppoconfig.nativeSplashId) {
        var i = c.utils.config.oppoconfig.nativeSplashId;
        p.default.showLog("创建原生模版开屏广告。 posId:" + i);
        p.default.showLog("NativeTemplateSplash style=" + this.getNativeTemplateAdStyle(3));
        var o = qg.createCustomAd({
          adUnitId: i,
          style: this.getNativeTemplateAdStyle(3)
        });
        o.onLoad(function () {
          f.default.EventAdWithObj(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(i));
          p.default.showLog("NativeTemplateSplash 广告加载成功");
        });
        o.onError(function (e) {
          p.default.showLog("NativeTemplateSplash 广告异常：" + JSON.stringify(e));
          if (t) {
            t();
          }
        });
        f.default.EventAdWithObj(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.REQUEST, new _.AdEventParameter(i));
        o.show().then(function () {
          e._creatNativeSplashView(o);
          p.default.showLog("NativeTemplateSplash show success");
          f.default.EventAdWithObj(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.SHOW_SUCCESS, new _.AdEventParameter(i));
          if (t) {
            cc.director.on("SplashViewOff", function () {
              t();
              cc.director.off("SplashViewOff");
            }, e);
          }
        }).catch(function (t) {
          p.default.showLog("NativeTemplateIntersitialAd show fail with:" + t.errCode + "," + t.errMsg);
        });
      } else {
        if (t) {
          t();
        }
        f.default.EventAdWithObj(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter("-1", -1, "原生开屏广告创建失败"));
        p.default.showLog("原生开屏广告ID配置有误！！");
      }
    }
  };
  e.prototype._creatNativeSplashView = function (t) {
    if (t) {
      if (!cc.isValid(this._nativeSplashNode) && c.utils.config.otherconfig.nativeSplashView) {
        p.default.showLog("创建原生插屏广告");
        this._nativeSplashNode = cc.instantiate(c.utils.config.otherconfig.nativeSplashView);
        this._nativeSplashNode.position = h.default.position(cc.winSize.width / 2, cc.winSize.height / 2);
        cc.director.getScene().addChild(this._nativeSplashNode, 999999);
      }
      if (this._nativeSplashNode) {
        var e = this._nativeSplashNode.getComponent("YZ_NativeSplashView");
        if (e) {
          e._initTemplateSplashView(t);
        } else {
          cc.director.emit("SplashViewOff");
          p.default.showLog("NativeSplashView组件不存在!");
        }
      } else {
        cc.director.emit("SplashViewOff");
        p.default.showLog("原生开屏广告没有创建成功！");
      }
    }
  };
  return a([v], e);
}(s.default);
exports.default = y;