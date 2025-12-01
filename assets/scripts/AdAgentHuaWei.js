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
var f = require("./YwLogUtils");
var _ = require("./EventAdInfo");
var p = require("./YouWanAnalytics");
var g = cc._decorator;
var v = g.ccclass;
g.property;
var y = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.huawei = window.qg;
    e._bannerAd = null;
    e._insertAd = null;
    e._videoAd = null;
    e._nativeBannerAd = [];
    e._nativeInsertAd = [];
    e._nativeSingleAd = [];
    e._nativeAd = null;
    e._isAdInit = false;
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
    e.bannerType = 1;
    e.banner_style_mod = [1, 2];
    e.intersititialType = 1;
    e.interstitial_style_mod = [1, 2, 3];
    e.bannerTimes = 0;
    e.intersititialTimes = 0;
    e._nativeIsClose = false;
    e._showBannerTimerId = 0;
    e._delayShowBannerId = 0;
    e._curLocation = r.BannerLocation.None;
    e._startBannerTimerTask = 0;
    e.tryGameAdArr = [];
    e._nativeTryGameNode = null;
    e._isDataInit = false;
    e._nativeSplashNode = null;
    e.insertTimeID = 0;
    e._nativeInsertAdShowCount = 0;
    e.miniInserAdIsCreate = false;
    e._isInsertLoad = false;
    e._canInsertShow = false;
    e._curNativeBannerInfo = {};
    e._rewardInsertNode = null;
    return e;
  }
  n(e, t);
  e.prototype.getNativeBannerInfo = function () {
    if (this._nativeBannerInfo && this._nativeBannerInfo.location == this._curLocation) {
      return this._nativeBannerInfo;
    } else {
      return c.utils.config.huaweiConfig.getNativeBannerInfo(this._curLocation);
    }
  };
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsHuaWei) {
      cc.director.on("IsDataInit", function () {
        t._isDataInit = true;
        cc.director.off("IsDataInit");
      }, this);
      c.utils.registerServerInitEvent(function () {
        f.default.showLog("HuaWei 广告代理组件初始化!");
        t._initVideoAd();
      }, this);
    }
  };
  e.prototype._initLocalDate = function () {};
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
    if (l.default.IsHuaWei) {
      if (!c.utils.configIsNotNull()) {
        return void f.default.showLog("未请求到配置文件！");
      }
      var n = this._curLocation;
      this._curLocation = t;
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
      if (-1 == this.getNativeBannerInfo().is_show_banner) {
        f.default.showLog("当前位置配置为不展示banner!");
        return void this.HideBanner(t);
      }
      if (!i && c.utils.getConfigBoolValue("nbclr") && this._curNativeBannerInfo.nativeBannerAd) {
        f.default.showLog("服务器配置定时器刷新数据 ");
        this._showNativeBanner(this._curNativeBannerInfo.nativeBannerAd, this._curNativeBannerInfo.data);
        f.default.showLog("开启定时刷新 >>>>>>>>>" + (s - a));
        clearTimeout(this._showBannerTimerId);
        clearTimeout(this._delayShowBannerId);
        return void (this._showBannerTimerId = setTimeout(function () {
          f.default.showLog("定时" + s + "秒调用showbanner");
          o.ShowBanner(o._curLocation, {}, true);
        }, 1000 * (s - a)));
      }
      this.canShowNativeBanner = true;
      this._nativeIsClose = false;
      clearTimeout(this._showBannerTimerId);
      clearTimeout(this._delayShowBannerId);
      f.default.showLog("清理定时器");
      f.default.showLog("banner 优先展示 >>>>" + c.utils.getConfigStringValue("banner_first_ad"));
      p.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST);
      if (s && s > 0) {
        f.default.showLog("开启定时刷新 >>>>>>>>>" + s);
        this._showBannerTimerId = setTimeout(function () {
          f.default.showLog("定时" + s + "秒调用showbanner");
          o.ShowBanner(o._curLocation, {}, true);
        }, 1000 * s);
      }
      if (c.utils.checkConfigHasKey("banner_style_level")) {
        if (c.utils.checkConfigHasKey("banner_style_mod")) {
          if (c.utils.getConfigByKey("banner_style_mod")[this.bannerType - 1] == 1) {
            f.default.showLog("banner_style_mod 为 1，展示原生banner");
            this._createNativeBannerAd(this._showNativeBanner);
          } else if (c.utils.getConfigByKey("banner_style_mod")[this.bannerType - 1] == 2) {
            f.default.showLog("banner_style_mod 为 2，展示默认banner");
            this._createMiniGameBannerAd(t);
          } else {
            f.default.showLog("banner_style_mod 配置出错！");
          }
        } else {
          f.default.showLog("服务器没有配置 banner_style_mod 字段！！");
          c.utils.ServerConfig.banner_style_level = 0;
          this.ShowBanner(t);
        }
        this.bannerTimes++;
        if (this.bannerTimes % c.utils.getConfigIntValue("banner_style_level") == 0) {
          this.bannerType++;
          this.bannerType = this.bannerType > 2 ? 1 : this.bannerType;
        }
      } else if (c.utils.checkConfigHasKey("banner_first_ad")) {
        if (c.utils.getConfigStringValue("banner_first_ad").indexOf("native") > -1) {
          f.default.showLog("优先展示原生Banner广告!");
          if (c.utils.getConfigStringValue("interstitial_first_ad") == "native") {
            var r = 0;
            if (c.utils.checkConfigHasKey("native_banner_delay_time")) {
              r = c.utils.getConfigFloatValue("native_banner_delay_time");
            }
            f.default.showLog("因为插屏也是优先展示原生，所以banner延迟显示" + r + "秒");
            this._delayShowBannerId = setTimeout(function () {
              o._createNativeBannerAd(o._showNativeBanner);
            }, 1000 * r);
          } else {
            this._createNativeBannerAd(this._showNativeBanner);
          }
        } else {
          f.default.showLog("优先展示小游戏Banner广告!");
          this._createMiniGameBannerAd(t);
        }
      } else {
        this._createNativeBannerAd(this._showNativeBanner);
      }
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsHuaWei) {
      clearTimeout(this._showBannerTimerId);
      clearTimeout(this._delayShowBannerId);
      if (this._bannerAd) {
        f.default.showLog("隐藏小游戏Banner");
        this._bannerAd.hide();
      }
      if (this._nativeBannerNode) {
        f.default.showLog("隐藏原生Banner");
        this._nativeBannerNode.active = false;
      }
    }
  };
  e.prototype.showNativeTryGameWidget = function () {
    var t = this;
    if (l.default.IsHuaWei) {
      f.default.showLog("显示原生icon nativeNeedChange=", c.utils.nativeNeedChange, "  utils.tryGameDate", c.utils.tryGameDate, "utils.config.huaweiConfig.nativeTryGameIds", c.utils.config.huaweiConfig.nativeTryGameIds);
      if ((c.utils.nativeNeedChange || !c.utils.tryGameDate) && c.utils.config.huaweiConfig.nativeTryGameIds) {
        var e = c.utils.config.huaweiConfig.nativeTryGameIds.length;
        f.default.showLog("len:" + e);
        for (var i = function (e) {
            if (o.tryGameAdArr[e]) {
              o.tryGameAdArr[e].load();
            } else {
              var i = c.utils.config.huaweiConfig.nativeTryGameIds[e];
              f.default.showLog("创建原生icon。 posId:" + i);
              var n = qg.createNativeAd({
                adUnitId: i,
                success: function () {
                  console.log("loadNativeAd loadNativeAd : success");
                },
                fail: function (t, e) {
                  console.log("loadNativeAd loadNativeAd fail: " + t + "," + e);
                },
                complete: function () {
                  console.log("loadNativeAd loadNativeAd : complete");
                }
              });
              if (n) {
                n.onLoad(function (e) {
                  c.utils.nativeNeedChange = false;
                  console.log("原生icon加载成功");
                  if (e && e.adList && e.adList.length > 0) {
                    var i = (e = JSON.parse(JSON.stringify(e))).adList[0].adId;
                    f.default.showLog("adId:" + i);
                    var o = true;
                    c.utils.tryGameDate.forEach(function (t) {
                      if (i == t.date[0].adId) {
                        o = false;
                      }
                    });
                    if (o) {
                      c.utils.tryGameDate.push({
                        tryGameAd: n,
                        date: e.adList
                      });
                      if (c.utils._nativeTryGameNode) {
                        c.utils._nativeTryGameNode.getComponent(u.default).init();
                      } else {
                        t.createNativeTryGameWidget();
                      }
                    }
                    f.default.showLog("原生icon广告资源拉取成功，是否可以添加广告" + o);
                    f.default.showLog(JSON.stringify(e));
                  }
                });
                n.onError(function (e) {
                  f.default.showLog("原生icon广告资源拉取失败！" + JSON.stringify(e));
                  c.utils.nativeNeedChange = true;
                  if (c.utils.checkConfigHasKey("interstitial_style_level") && c.utils.getConfigByKey("interstitial_style_mod")[t.intersititialType - 1] == 3) {
                    f.default.showLog("开始展示原生插屏！");
                    c.utils.delayCall(t.nativeInserAdDelayCall.bind(t), c.utils.getConfigFloatValue("interstitial_delay_show_time", 0));
                  }
                  n.destroy();
                });
                n.load();
                o.tryGameAdArr[e] = n;
              }
            }
          }, o = this, n = 0; n < e; n++) {
          i(n);
        }
      }
      this.createNativeTryGameWidget();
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
      i.updateAlignment();
    } else {
      e.parent = cc.director.getScene();
      if (c.utils.otherConfig && c.utils.otherConfig.group) {
        e.group = c.utils.otherConfig.group;
      }
      i.enabled = false;
      e.setPosition(cc.v2(cc.winSize.width / 2, cc.winSize.height / 2));
    }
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
  e.prototype._canShowNativeSplashView = function (t) {
    var e = this;
    if (!this._isDataInit) {
      f.default.showLog("广告数据未初始化完成，设置回调>>>>>");
      cc.director.off("IsDataInit");
      var i = t;
      cc.director.on("IsDataInit", function () {
        f.default.showLog("回调成功,展示开屏广告>>>>>");
        e._isDataInit = true;
        e.showNativeSplashView(i);
        cc.director.off("IsDataInit");
      }, this);
      return false;
    }
    return true;
  };
  e.prototype.showNativeSplashView = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    if (this._canShowNativeSplashView(t) && l.default.IsHuaWei) {
      f.default.showLog("显示开屏广告,广告ID ", c.utils.config.huaweiConfig.nativeSplashId);
      p.default.EventAd(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.AD_ID_REQUEST);
      if (c.utils.config.huaweiConfig.nativeSplashId) {
        var i = c.utils.config.huaweiConfig.nativeSplashId;
        f.default.showLog("创建原生开屏广告。 posId:" + i);
        var o = qg.createNativeAd({
          adUnitId: i,
          success: function () {
            console.log("loadNativeAd loadNativeAd : success");
          },
          fail: function (t, e) {
            console.log("loadNativeAd loadNativeAd fail: " + t + "," + e);
          },
          complete: function () {
            console.log("loadNativeAd loadNativeAd : complete");
          }
        });
        if (o) {
          o.onLoad(function (i) {
            p.default.EventAdWithObj(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeSplashId));
            if (i && i.adList && i.adList.length > 0) {
              var n = (i = JSON.parse(JSON.stringify(i))).adList[0].adId;
              f.default.showLog("adId:" + n);
              f.default.showLog("原生开屏广告资源拉取成功:" + JSON.stringify(i));
              var a = i.adList[0];
              e._creatNativeSplashView(o, a);
              if (t) {
                cc.director.on("SplashViewOff", function () {
                  t();
                  cc.director.off("SplashViewOff");
                }, e);
              }
            } else {
              p.default.EventAdWithObj(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.SHOW_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeSplashId, -1, "原生开屏数据异常！"));
            }
          });
          o.onError(function (e) {
            if (t) {
              t();
            }
            p.default.EventAdWithObj(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeSplashId, e.code, e.msg));
            f.default.showLog("原生开屏广告资源拉取失败！" + JSON.stringify(e));
            o.destroy();
          });
          p.default.EventAdWithObj(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeSplashId));
          o.load();
        } else {
          if (t) {
            t();
          }
          p.default.EventAdWithObj(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeSplashId, -1, "原生开屏广告创建失败"));
          f.default.showLog("原生开屏广告创建失败!");
        }
      } else {
        if (t) {
          t();
        }
        p.default.EventAd(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.AD_ID_REQUEST_FAIL);
        p.default.EventAdWithObj(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeSplashId, -1, "原生开屏广告创建失败"));
        f.default.showLog("原生开屏广告ID配置有误！！");
      }
    }
  };
  e.prototype._creatNativeSplashView = function (t, e) {
    if (l.default.IsHuaWei && e) {
      if (!cc.isValid(this._nativeSplashNode) && c.utils.config.otherconfig.nativeSplashView) {
        f.default.showLog("创建原生插屏广告位");
        this._nativeSplashNode = cc.instantiate(c.utils.config.otherconfig.nativeSplashView);
        this._nativeSplashNode.position = h.default.position(cc.winSize.width / 2, cc.winSize.height / 2);
        cc.director.getScene().addChild(this._nativeSplashNode, 999999);
      }
      if (this._nativeSplashNode) {
        var i = this._nativeSplashNode.getComponent("YZ_NativeSplashView");
        if (i) {
          i.init(t, e);
          p.default.EventAdWithObj(_.YwAdType.NATIVE_SPLASH, _.YwAdStatus.SHOW_SUCCESS, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeSplashId));
        } else {
          cc.director.emit("SplashViewOff");
          f.default.showLog("NativeSplashView组件不存在!");
        }
      } else {
        cc.director.emit("SplashViewOff");
        f.default.showLog("原生开屏广告没有创建成功！");
      }
    }
  };
  e.prototype.ShowInterstitial = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsHuaWei) {
      if (c.utils.configIsNotNull()) {
        p.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST);
        if (!this.checkInsertAdShow()) {
          p.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_FAIL);
          return void p.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.insertId, -1, "插屏未满足显示条件！"));
        }
        if (t && t == r.BannerLocation.Pause) {
          if (c.utils.getConfigStringValue("interstitial_first_ad") == "native") {
            f.default.showLog("暂停界面不延时展示！");
            f.default.showLog("优先展示原生插屏广告!");
            this.nativeInserAdDelayCall();
          } else {
            f.default.showLog("优先展示小游戏插屏广告!");
            this._createMiniGameInsertAd();
          }
        } else if (c.utils.checkConfigHasKey("interstitial_style_level")) {
          if (c.utils.checkConfigHasKey("interstitial_style_mod")) {
            if (c.utils.getConfigByKey("interstitial_style_mod")[this.intersititialType - 1] == 1) {
              f.default.showLog("interstitial_style_mod 为 1，展示原生插屏");
              c.utils.delayCall(this.nativeInserAdDelayCall.bind(this), c.utils.getConfigFloatValue("interstitial_delay_show_time", 0));
            } else if (c.utils.getConfigByKey("interstitial_style_mod")[this.intersititialType - 1] == 2) {
              f.default.showLog("interstitial_style_mod 为 2，展示默认插屏");
              this._createMiniGameInsertAd();
            } else if (c.utils.getConfigByKey("interstitial_style_mod")[this.intersititialType - 1] == 3) {
              f.default.showLog("interstitial_style_mod 为 2，展示原生icon");
              this.showNativeTryGameWidget();
            } else {
              f.default.showLog("banner_style_mod 配置出错！");
            }
          } else {
            f.default.showLog("服务器没有配置 banner_style_mod 字段！！");
            c.utils.ServerConfig.interstitial_style_level = 0;
            this.ShowInterstitial(t);
          }
          setTimeout(function () {
            e.intersititialTimes++;
            if (e.intersititialTimes % c.utils.getConfigIntValue("interstitial_style_level") == 0) {
              e.intersititialType++;
              e.intersititialType = e.intersititialType > 3 ? 1 : e.intersititialType;
            }
          }, 3000);
        } else if (c.utils.getConfigStringValue("interstitial_first_ad") == "native") {
          f.default.showLog("优先展示原生插屏广告!");
          c.utils.delayCall(this.nativeInserAdDelayCall.bind(this), c.utils.getConfigFloatValue("interstitial_delay_show_time", 0));
        } else {
          f.default.showLog("优先展示小游戏插屏广告!");
          this._createMiniGameInsertAd();
        }
      } else {
        f.default.showLog("服务器配置数据未初始化!");
      }
    }
  };
  e.prototype.nativeInserAdDelayCall = function () {
    this._createNativeInsertAd(this._showNativeInsert);
  };
  e.prototype.ShowVideo = function (t) {
    if (l.default.IsHuaWei) {
      this._videoCallback = t;
      p.default.EventAd(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.AD_ID_REQUEST);
      if ((new Date().getTime() - this.lastLastShowVideoTime) / 1000 < 4) {
        f.default.showLog("视频广告请求间隔小于4秒,直接返回false");
        return void (this._videoCallback && (this._videoCallback(false, "暂无视频广告!"), this._videoCallback = null));
      }
      if (c.utils.configIsNotNull()) {
        if (!this._videoAd) {
          this._initVideoAd();
        }
        if (this._videoAd && this._videoLoaded) {
          this._videoAd.show();
          p.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.SHOW_SUCCESS, new _.AdEventParameter(c.utils.config.huaweiConfig.videoId));
          return void p.default.EventAd(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.AD_ID_REQUEST_SUCCESS);
        }
        if (this._videoAd) {
          this._videoAd.load();
        }
        p.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.huaweiConfig.videoId));
        p.default.EventAd(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.AD_ID_REQUEST_FAIL);
      }
      f.default.showLog("暂无视频广告!");
      if (this._videoCallback) {
        this._videoCallback(false, "暂无视频广告!");
        this._videoCallback = null;
      }
    }
  };
  e.prototype._initVideoAd = function () {
    var t = this;
    if (!this._videoAd) {
      if (c.utils.config.huaweiConfig.videoId) {
        f.default.showLog("视频广告初始化：ID=" + c.utils.config.huaweiConfig.videoId);
        this._videoAd = this.huawei.createRewardedVideoAd({
          adUnitId: c.utils.config.huaweiConfig.videoId,
          success: function () {
            f.default.showLog("loadAndShowVideoAd createRewardedVideoAd: success");
          },
          fail: function (t, e) {
            f.default.showLog("loadAndShowVideoAd createRewardedVideoAd fail: " + t + "," + e);
          },
          complete: function () {
            f.default.showLog("loadAndShowVideoAd createRewardedVideoAd complete");
          }
        });
        var e = this;
        if (this._videoAd) {
          f.default.showLog("初始化注册视频回调!");
          this._videoAd.onLoad(function () {
            p.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.huaweiConfig.videoId));
            f.default.showLog("激励视频加载成功");
            e._videoLoaded = true;
          });
          this._videoAd.onError(function (t) {
            f.default.showLog("激励视频出错: " + t.code + t.msg);
            p.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.videoId, t.code, t.msg));
            e._videoLoaded = false;
            if (e._videoCallback) {
              e._videoCallback(false, "暂无视频广告!");
              e._videoCallback = null;
            }
          });
          this._videoAd.onClose(function (i) {
            setTimeout(function () {
              p.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.huaweiConfig.videoId));
              e._videoAd.load();
              f.default.showLog("延迟3秒重新加载视频广告");
            }, 3000);
            if (i.isEnded) {
              p.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REWARD_SUCCESS, new _.AdEventParameter(c.utils.config.huaweiConfig.videoId));
              t.lastLastShowVideoTime = new Date().getTime();
              f.default.showLog("激励视频广告完成，发放奖励");
              if (e._videoCallback) {
                e._videoCallback(true, "");
                e._videoCallback = null;
              }
            } else {
              p.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REWARD_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.videoId));
              f.default.showLog("激励视频广告取消关闭，不发放奖励");
              if (e._videoCallback) {
                e._videoCallback(false, "观看完视频才能获得奖励!");
                e._videoCallback = null;
              }
            }
          });
          p.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.huaweiConfig.videoId));
          this._videoAd.load();
        }
      } else {
        p.default.EventAdWithObj(_.YwAdType.REWARD_VIDEO, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.videoId, -1, "视频广告Id配置错误"));
        f.default.showLog("视频广告Id配置错误!");
      }
    }
  };
  e.prototype.checkInsertAdShow = function () {
    var t = c.utils.getConfigIntValue("intersititial_max_show_count");
    var e = c.utils.getConfigFloatValue("intersititial_interval_time");
    var i = (new Date().getTime() - this._insertLastShowTime) / 1000;
    f.default.showLog("Huawei服务器插屏最大显示次数为：" + t + ",间隔显示时间为：" + e + "秒！");
    return !(e > 0 && i < e && (f.default.showLog("Huawei插屏广告显示的间隔少于" + e + "秒。插屏不显示"), 1));
  };
  e.prototype._initInsertAd = function () {
    var t = this;
    if (!this._insertAd) {
      if (c.utils.config.huaweiConfig && c.utils.config.huaweiConfig.insertId) {
        this._insertAd = qg.createInterstitialAd({
          adUnitId: c.utils.config.huaweiConfig.insertId
        });
        f.default.showLog("小游戏插屏ID：", c.utils.config.huaweiConfig.insertId);
        if (this._insertAd) {
          f.default.showLog("注册小游戏插屏广告回调！");
          this._insertAd.onError(function (e) {
            p.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.insertId, e.errCode, e.errMsg));
            f.default.showLog("华为 小游戏插屏广告出错:" + JSON.stringify(e));
            if (t._canInsertShow) {
              if (c.utils.checkConfigHasKey("interstitial_style_level")) {
                if (c.utils.getConfigByKey("interstitial_style_mod")[t.intersititialType - 1] == 2) {
                  f.default.showLog("开始展示原生插屏！");
                  c.utils.delayCall(t.nativeInserAdDelayCall.bind(t), c.utils.getConfigFloatValue("interstitial_delay_show_time", 0));
                } else if (c.utils.getConfigByKey("interstitial_style_mod")[t.intersititialType - 1] == 1) {
                  f.default.showLog("开始展示原生icon！");
                  t.showNativeTryGameWidget();
                } else {
                  p.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_FAIL);
                }
              } else if (c.utils.getConfigStringValue("interstitial_first_ad") == "default") {
                t._isInsertShow = false;
                f.default.showLog("开始显示原生插屏广告!");
                t._curPosIdIndexNativeInser = 0;
                c.utils.delayCall(t.nativeInserAdDelayCall.bind(t), c.utils.getConfigFloatValue("interstitial_delay_show_time", 0));
              } else {
                p.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_FAIL);
                f.default.showLog("开始展示原生icon！");
                t.showNativeTryGameWidget();
              }
              t._canInsertShow = false;
            }
            t._insertAd.destroy();
            t._insertAd = null;
          }.bind(this));
          this._insertAd.onLoad(function () {
            p.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.huaweiConfig.insertId));
            f.default.showLog("Huawei 小程序插屏广告加载成功! #_canInsertShow=" + t._canInsertShow);
            t._isInsertLoad = true;
            if (t._canInsertShow) {
              t._insertLastShowTime = new Date().getTime();
              if (c.utils.getConfigBoolValue("interstitial_show_hidden_banner")) {
                f.default.showLog("Huawei 配置当前插屏显示成功后隐藏 banner!");
                t.HideBanner();
              }
              t._insertAd.show();
              p.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_SUCCESS);
              p.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.SHOW_SUCCESS, new _.AdEventParameter(c.utils.config.huaweiConfig.insertId));
            }
          }.bind(this));
          this._insertAd.onClose(function () {
            f.default.showLog("huawei 小程序插屏广告关闭");
            t._isInsertLoad = false;
            t._canInsertShow = false;
            t.ShowBanner();
          }.bind(this));
        }
        if (!this._insertAd) {
          f.default.showLog("Huawei小游戏插屏广告创建失败！");
          if (this._canInsertShow) {
            if (c.utils.checkConfigHasKey("interstitial_style_level")) {
              if (c.utils.getConfigByKey("interstitial_style_mod")[this.intersititialType - 1] == 2) {
                f.default.showLog("开始展示原生插屏！");
                c.utils.delayCall(this.nativeInserAdDelayCall.bind(this), c.utils.getConfigFloatValue("interstitial_delay_show_time", 0));
              } else if (c.utils.getConfigByKey("interstitial_style_mod")[this.intersititialType - 1] == 1) {
                f.default.showLog("开始展示原生icon！");
                this.showNativeTryGameWidget();
              }
            } else if (c.utils.getConfigStringValue("interstitial_first_ad") == "default") {
              this._isInsertShow = false;
              f.default.showLog("开始显示原生插屏广告!");
              this._curPosIdIndexNativeInser = 0;
              c.utils.delayCall(this.nativeInserAdDelayCall.bind(this), c.utils.getConfigFloatValue("interstitial_delay_show_time", 0));
            } else {
              f.default.showLog("开始展示原生icon！");
              this.showNativeTryGameWidget();
            }
            this._canInsertShow = false;
          }
        }
      } else {
        p.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_FAIL);
        f.default.showLog("Huawei 小游戏插屏广告配置信息错误!");
      }
    }
  };
  e.prototype._createMiniGameInsertAd = function () {
    if (l.default.IsHuaWei && (f.default.showLog("[展示小游戏插屏广告]"), c.utils.configIsNotNull() && (this._canInsertShow = true, this._insertAd || this._initInsertAd(), this._insertAd))) {
      p.default.EventAdWithObj(_.YwAdType.INTERSTITIAL, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.huaweiConfig.insertId));
      return void this._insertAd.load();
    }
  };
  e.prototype._createMiniGameBannerAd = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    this._isBannerShow = true;
    if (c.utils.config.huaweiConfig.bannerId) {
      if (!this._bannerAd) {
        var i = c.utils.Tool_Huawei.SysInfo.safeArea.height - 57;
        f.default.showLog("banner  =====#top=" + c.utils.Tool_Huawei.SysInfo.safeArea.height + " #top=" + i);
        this._bannerAd = this.huawei.createBannerAd({
          adUnitId: c.utils.config.huaweiConfig.bannerId,
          style: {
            top: i,
            left: 0,
            height: 57,
            width: 360
          }
        });
        f.default.showLog("注册小游戏banner回调!" + this._bannerAd + " id=" + c.utils.config.huaweiConfig.bannerId);
        if (this._bannerAd) {
          this._bannerAd.onError(function (t) {
            p.default.EventAdWithObj(_.YwAdType.BANNER, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.bannerId, t.errCode, t.errMsg));
            f.default.showLog("huawei小游戏Banner，显示异常：" + JSON.stringify(t));
            if (c.utils.checkConfigHasKey("banner_style_level")) {
              if (c.utils.getConfigByKey("banner_style_mod")[e.bannerType - 1] == 2) {
                f.default.showLog("开始展示原生banner");
                e._createNativeBannerAd(e._showNativeBanner);
              } else {
                p.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
              }
            }
          });
          this._bannerAd.onLoad(function () {
            f.default.showLog("huawei小游戏Banner，加载成功");
            p.default.EventAdWithObj(_.YwAdType.BANNER, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.huaweiConfig.bannerId));
            p.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_SUCCESS);
            if (e._nativeBannerNode) {
              e._nativeBannerNode.active = false;
            }
          });
        }
      }
      if (this._bannerAd) {
        this._bannerAd.show();
        p.default.EventAdWithObj(_.YwAdType.BANNER, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.huaweiConfig.bannerId));
      } else {
        f.default.showLog("huawei 小游戏Banner广告创建失败!");
        if (c.utils.checkConfigHasKey("banner_style_level") && c.utils.getConfigByKey("banner_style_mod")[this.bannerType - 1] == 2) {
          f.default.showLog("开始展示默认banner");
          this._createNativeBannerAd(this._showNativeBanner);
        } else {
          p.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
        }
      }
    } else {
      f.default.showLog("BannerID 未正确配置！");
    }
  };
  e.prototype._createNativeBannerAd = function (t) {
    var e = this;
    if (l.default.IsHuaWei) {
      var i = t;
      f.default.showLog("curPosIdIndexNativeBanner:" + this._curPosIdIndexNativeBanner + " #id=" + c.utils.config.huaweiConfig.nativeBannerIds[this._curPosIdIndexNativeBanner]);
      var o = this._nativeBannerAd[this._curPosIdIndexNativeBanner];
      if (!o) {
        if (c.utils.config.huaweiConfig.nativeBannerIds && c.utils.config.huaweiConfig.nativeBannerIds[this._curPosIdIndexNativeBanner]) {
          f.default.showLog("创建原生广告Banner。 posId:" + c.utils.config.huaweiConfig.nativeBannerIds[this._curPosIdIndexNativeBanner]);
          if (o = this.huawei.createNativeAd({
            adUnitId: c.utils.config.huaweiConfig.nativeBannerIds[this._curPosIdIndexNativeBanner],
            success: function () {
              console.log("loadNativeAd loadNativeAd : success");
            },
            fail: function (t, e) {
              console.log("loadNativeAd loadNativeAd fail: " + t + "," + e);
            },
            complete: function () {
              console.log("loadNativeAd loadNativeAd : complete");
            }
          })) {
            this._nativeBannerAd.push(o);
            o.onLoad(function (t) {
              p.default.EventAdWithObj(_.YwAdType.NATIVE_BANNER, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeBannerIds[e._curPosIdIndexNativeBanner]));
              if (e._nativeIsClose) {
                f.default.showLog("隐藏了BANNER，不做任何处理！");
              } else {
                if (t && t.adList && t.adList.length > 0) {
                  e._startBannerTimerTask = new Date().getTime();
                  f.default.showLog("原生Banner广告资源拉取成功！");
                  f.default.showLog(JSON.stringify(t));
                  var n = (t = JSON.parse(JSON.stringify(t))).adList[0];
                  if (e._checkNativeDataValid(n) || e.getNativeBannerInfo().show_st_banner) {
                    f.default.showLog("当前原生Banner数据：" + n);
                    return void (e.canShowNativeBanner ? (e._curPosIdIndexNativeBanner = 0, e._showNativeBanner(o, n), e._curNativeBannerInfo.nativeBannerAd = o, e._curNativeBannerInfo.data = n) : cc.warn("已经隐藏banner不可重复展示"));
                  }
                }
                p.default.EventAdWithObj(_.YwAdType.NATIVE_BANNER, _.YwAdStatus.SHOW_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeBannerIds[e._curPosIdIndexNativeBanner], -1, "原生Banner广告资源出错！"));
                f.default.showLog("原生Banner广告资源出错！");
                e._curPosIdIndexNativeBanner++;
                if (e._curPosIdIndexNativeBanner < c.utils.config.huaweiConfig.nativeBannerIds.length) {
                  e._createNativeBannerAd(i);
                } else {
                  e._curPosIdIndexNativeBanner = 0;
                  f.default.showLog("原生广告条遍历完毕，无法展示！");
                  if (-1 == e.getNativeBannerInfo().st_banner_show_back_up) {
                    f.default.showLog(">>>>>服务器配置不显示备用广告！");
                    return void p.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
                  }
                  if (c.utils.getConfigStringValue("banner_first_ad").indexOf("native") > -1) {
                    f.default.showLog("开始展示小游戏广告条！");
                    e._createMiniGameBannerAd();
                  } else {
                    if (c.utils.isShowRecommondGamesBanner()) {
                      clearTimeout(e._showBannerTimerId);
                      c.utils.showRecommendGamesBanner();
                      return void f.default.showLog("小游戏、原生广告条都无法展示，展示自定义banner");
                    }
                    p.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
                  }
                }
              }
            });
            o.onError(function (t) {
              p.default.EventAdWithObj(_.YwAdType.NATIVE_BANNER, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeBannerIds[e._curPosIdIndexNativeBanner], t.errCode, t.errMsg));
              if (e._nativeIsClose) {
                f.default.showLog("隐藏了BANNER，不做任何处理！");
              } else {
                f.default.showLog("原生Banner广告资源拉取失败！" + JSON.stringify(t));
                e._curPosIdIndexNativeBanner++;
                if (e._curPosIdIndexNativeBanner < c.utils.config.huaweiConfig.nativeBannerIds.length) {
                  e._createNativeBannerAd(i);
                } else {
                  e._curPosIdIndexNativeBanner = 0;
                  f.default.showLog("原生广告条遍历完毕，无法展示！");
                  if (-1 == e.getNativeBannerInfo().st_banner_show_back_up) {
                    f.default.showLog(">>>>>服务器配置不显示备用广告！");
                    return void p.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
                  }
                  if (c.utils.checkConfigHasKey("banner_style_level")) {
                    if (c.utils.getConfigByKey("banner_style_mod")[e.bannerType - 1] == 1) {
                      f.default.showLog("开始展示默认banner");
                      e._createMiniGameBannerAd();
                    } else {
                      p.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
                    }
                  } else if (c.utils.getConfigStringValue("banner_first_ad").indexOf("native") > -1) {
                    f.default.showLog("开始展示小游戏广告条！");
                    e._createMiniGameBannerAd();
                  } else {
                    if (c.utils.isShowRecommondGamesBanner()) {
                      clearTimeout(e._showBannerTimerId);
                      c.utils.showRecommendGamesBanner();
                      return void f.default.showLog("小游戏、原生广告条都无法展示，展示自定义banner");
                    }
                    p.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
                  }
                }
              }
            });
          }
        }
      }
      if (o) {
        f.default.showLog("nativeBannerAd reLoad>>");
        p.default.EventAdWithObj(_.YwAdType.NATIVE_BANNER, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeBannerIds[this._curPosIdIndexNativeBanner]));
        o.load();
      } else {
        this._curPosIdIndexNativeBanner++;
        if (c.utils.config.huaweiConfig.nativeBannerIds && this._curPosIdIndexNativeBanner < c.utils.config.huaweiConfig.nativeBannerIds.length) {
          this._createNativeBannerAd(i);
        } else {
          this._curPosIdIndexNativeBanner = 0;
          f.default.showLog("原生广告条遍历完毕，无法展示！");
          if (-1 == this.getNativeBannerInfo().st_banner_show_back_up) {
            f.default.showLog(">>>>>服务器配置不显示备用广告！");
            return void p.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
          }
          if (c.utils.checkConfigHasKey("banner_style_level")) {
            if (c.utils.getConfigByKey("banner_style_mod")[this.bannerType - 1] == 1) {
              f.default.showLog("开始展示默认banner");
              this._createMiniGameBannerAd();
            }
          } else if (c.utils.getConfigStringValue("banner_first_ad").indexOf("native") > -1) {
            f.default.showLog("开始展示小游戏广告条！");
            this._createMiniGameBannerAd();
          } else {
            if (c.utils.isShowRecommondGamesBanner()) {
              clearTimeout(this._showBannerTimerId);
              c.utils.showRecommendGamesBanner();
              return void f.default.showLog("小游戏、原生广告条都无法展示，展示自定义banner");
            }
            p.default.EventAd(_.YwAdType.BANNER, _.YwAdStatus.AD_ID_REQUEST_FAIL);
          }
        }
      }
    }
  };
  e.prototype._createNativeInsertAd = function (t) {
    var e = this;
    if (l.default.IsHuaWei) {
      var i = t;
      f.default.showLog("curPosIdIndexNativeInsert:" + this._curPosIdIndexNativeInser);
      var o = this._nativeInsertAd[this._curPosIdIndexNativeInser];
      if (!o) {
        if (c.utils.config.huaweiConfig.nativeInsertIds && c.utils.config.huaweiConfig.nativeInsertIds[this._curPosIdIndexNativeInser]) {
          f.default.showLog("创建原生插屏广告。 posId:" + c.utils.config.huaweiConfig.nativeInsertIds[this._curPosIdIndexNativeInser]);
          if (o = qg.createNativeAd({
            adUnitId: c.utils.config.huaweiConfig.nativeInsertIds[this._curPosIdIndexNativeInser]
          })) {
            this._nativeInsertAd.push(o);
            o.onLoad(function (t) {
              p.default.EventAdWithObj(_.YwAdType.NATIVE_INTERSTITIAL, _.YwAdStatus.REQUEST_SUCCESS, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeInsertIds[e._curPosIdIndexNativeInser]));
              if (t && t.adList && t.adList.length > 0) {
                f.default.showLog("原生插屏广告资源拉取成功！");
                f.default.showLog(JSON.stringify(t));
                var n = (t = JSON.parse(JSON.stringify(t))).adList[0];
                if (e._checkNativeInsertDataValid(n)) {
                  e._curPosIdIndexNativeInser = 0;
                  return void e._showNativeInsert(o, n);
                }
                f.default.showLog("原生插屏广告资源不合法！");
              }
              p.default.EventAdWithObj(_.YwAdType.NATIVE_INTERSTITIAL, _.YwAdStatus.SHOW_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeInsertIds[e._curPosIdIndexNativeInser], -1, "原生插屏广告资源出错！"));
              f.default.showLog("原生插屏广告资源出错！");
              e._curPosIdIndexNativeInser++;
              if (e._curPosIdIndexNativeInser < c.utils.config.huaweiConfig.nativeInsertIds.length) {
                e._createNativeInsertAd(i);
              } else {
                e._curPosIdIndexNativeInser = 0;
                f.default.showLog("原生插屏广告遍历完毕，无法展示！");
                if (c.utils.getConfigStringValue("interstitial_first_ad") == "native") {
                  f.default.showLog("开始展示小游戏插屏广告!");
                  e._createMiniGameInsertAd();
                } else {
                  p.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_FAIL);
                }
              }
            });
            o.onError(function (t) {
              f.default.showLog("原生插屏广告资源拉取失败！" + t.code + t.msg);
              p.default.EventAdWithObj(_.YwAdType.NATIVE_INTERSTITIAL, _.YwAdStatus.REQUEST_FAIL, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeInsertIds[e._curPosIdIndexNativeInser], t.code, t.msg));
              e._curPosIdIndexNativeInser++;
              if (e._curPosIdIndexNativeInser < c.utils.config.huaweiConfig.nativeInsertIds.length) {
                e._createNativeInsertAd(i);
              } else {
                e._curPosIdIndexNativeInser = 0;
                f.default.showLog("原生插屏广告遍历完毕，无法展示！");
                p.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_FAIL);
                if (c.utils.checkConfigHasKey("interstitial_style_level")) {
                  if (c.utils.getConfigByKey("interstitial_style_mod")[e.intersititialType - 1] != 2) {
                    f.default.showLog("开始展示默认插屏！");
                    e._createMiniGameInsertAd();
                  } else {
                    e.showNativeTryGameWidget();
                  }
                } else if (c.utils.getConfigStringValue("interstitial_first_ad") == "native") {
                  f.default.showLog("开始展示小游戏插屏广告!");
                  e._createMiniGameInsertAd();
                } else {
                  e.showNativeTryGameWidget();
                }
              }
            });
          }
        }
      }
      if (o) {
        p.default.EventAdWithObj(_.YwAdType.NATIVE_INTERSTITIAL, _.YwAdStatus.REQUEST, new _.AdEventParameter(c.utils.config.huaweiConfig.nativeInsertIds[this._curPosIdIndexNativeInser]));
        o.load();
      } else {
        this._curPosIdIndexNativeInser++;
        if (c.utils.config.huaweiConfig.nativeInsertIds && this._curPosIdIndexNativeInser < c.utils.config.huaweiConfig.nativeInsertIds.length) {
          this._createNativeInsertAd(i);
        } else {
          this._curPosIdIndexNativeInser = 0;
          f.default.showLog("原生插屏广告遍历完毕，无法展示！");
          if (c.utils.getConfigStringValue("interstitial_first_ad") == "native") {
            f.default.showLog("开始展示小游戏插屏广告!");
            this._createMiniGameInsertAd();
          } else {
            p.default.EventAd(_.YwAdType.INTERSTITIAL, _.YwAdStatus.AD_ID_REQUEST_FAIL);
          }
        }
      }
    }
  };
  e.prototype.getNativeAdData = function () {
    if (!this._nativeAdObject) {
      this._nativeAdObject = new d.default();
    }
    this._nativeAdObject._nativeObj = this._nativeAd;
    this._nativeAdObject.data = this._nativeData;
    if (this._nativeData && this._nativeAd) {
      this._nativeData = null;
      return this._nativeAdObject;
    } else {
      return null;
    }
  };
  e.prototype._showNativeBanner = function (t, e) {
    if (l.default.IsHuaWei && e) {
      f.default.showLog("显示原生banner");
      if (this._bannerAd) {
        this._bannerAd.hide();
      }
      if (!cc.isValid(this._nativeBannerNode) || !this._nativeBannerNode && c.utils.config.otherconfig.nativeBanner) {
        this._nativeBannerNode = cc.instantiate(c.utils.config.otherconfig.nativeBanner);
        this._nativeBannerNode.position = h.default.position(cc.winSize.width / 2, this._nativeBannerNode.height * this._nativeBannerNode.scaleY / 2);
        cc.director.getScene().addChild(this._nativeBannerNode, 1000);
      }
      if (this._nativeBannerNode) {
        this._nativeBannerNode.active = true;
        var i = this._nativeBannerNode.getComponent("YZ_NativeBanner");
        if (i) {
          i.init(t, e, this.getNativeBannerInfo());
        } else {
          f.default.showLog("NativeBanner组件不存在!");
        }
        if (this._showBannerCallBack) {
          this._showBannerCallBack();
        }
        this._showBannerCallBack = null;
      } else {
        f.default.showLog("原生广告banner位没有创建！");
      }
    }
  };
  e.prototype._showNativeInsert = function (t, e) {
    if (l.default.IsHuaWei && e) {
      if (!cc.isValid(this._nativeInsertNode) || !this._nativeInsertNode && c.utils.config.otherconfig.nativeInsert) {
        f.default.showLog("创建原生插屏广告位");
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
          if (c.utils.getConfigBoolValue("interstitial_show_hidden_banner")) {
            f.default.showLog("Huawei 配置当前插屏显示成功后 隐藏banner!");
            this.HideBanner();
          }
        } else {
          f.default.showLog("NativeInsert组件不存在!");
        }
      } else {
        f.default.showLog("原生广告插屏位没有创建！");
      }
    }
  };
  e.prototype.ShowCloseBtnBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    f.default.showLog("ShowCloseBtnBanner >>>>>>>>>.");
  };
  e.prototype._checkNativeInsertDataValid = function (t) {
    return !!t && t.title && (t.iconUrlList && t.iconUrlList.length > 0 || t.imgUrlList && t.imgUrlList.length > 0);
  };
  e.prototype._checkNativeDataValid = function (t) {
    f.default.showLog("checkNativeDataValid");
    return !!(t && (t.imgUrlList && t.imgUrlList.length > 0 || t.title && t.desc && t.clickBtnTxt && t.iconUrlList && t.iconUrlList.length > 0));
  };
  e.prototype.checkRewardInsertIsShow = function () {};
  e.prototype.showRewardInsert = function () {
    f.default.showLog("show reward");
  };
  e.prototype.hideRewardInsert = function () {
    if (this._rewardInsertNode) {
      var t = this._rewardInsertNode.getComponent("RewardInsert");
      if (t) {
        t.hide();
        f.default.showLog("隐藏激励插屏组件！");
      } else {
        f.default.showLog("RewardInsert组件不存在!");
      }
    } else {
      f.default.showLog("激励插屏没有创建！");
    }
  };
  e.prototype.checkIsShowStatementAd = function () {
    f.default.showLog("当前平台不支持游戏内跳转，6元素交叉推广组件不显示！");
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
          f.default.showLog("显示结算互推和原生广告");
          return e;
        } else {
          f.default.showLog("未找到预制体 StatementRecomment, 请查看CommonUtils组件上是否赋值！");
          return null;
        }
      }
      if (c.utils.config.otherconfig.crossWidget6) {
        var e = cc.instantiate(c.utils.config.otherconfig.crossWidget6);
        f.default.showLog("只显示结算互推广告");
        return e;
      }
      f.default.showLog("未找到预制体 crossWidget6, 请查看CommonUtils组件上是否赋值！");
      return null;
    }
    return null;
  };
  e.prototype._showNativeAd = function () {
    if (this._curNativeItem) {
      this._curNativeItem.init(this.getNativeAdData());
    }
  };
  e.prototype.ShowSingleNativeAd = function () {
    if (c.utils.config.otherconfig.singleNativeAd) {
      var t = cc.instantiate(c.utils.config.otherconfig.singleNativeAd);
      var e = t.getComponent("YZ_NativeItem");
      e.showType = 2;
      this._curNativeItem = e;
      this.createNativeAd();
      f.default.showLog("单个原生广告创建成功！");
      return t;
    }
    f.default.showLog("未找到预制体 singleNativeAd, 请查看CommonUtils组件上是否赋值！");
    return null;
  };
  e.prototype.showStatementAds = function () {};
  e.prototype.showFullScreenVideo = function () {};
  e.prototype.GameExit = function () {};
  e.prototype.Share = function () {};
  return a([v], e);
}(s.default);
exports.default = y;