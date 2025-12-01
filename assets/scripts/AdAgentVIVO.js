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
var d = require("./NativeTryGamesWidget");
var u = require("./CompatibleTool");
var h = require("./YZ_NativeAdObject");
var f = require("./EventAdInfo");
var _ = require("./YouWanAnalytics");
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
    e._isInsertAdShow = false;
    e._isInsertAdLoaded = false;
    e._isVideoLoaded = false;
    e._isVideoShow = false;
    e.lastLastShowVideoTime = 0;
    e.showNum = 0;
    e.showInsertNum = 0;
    e._curNativeItem = null;
    e._nativeAdObject = null;
    e._nativeAd = null;
    e._nativeBannerInfo = null;
    e._curLocation = r.BannerLocation.None;
    e._lastShowTime = 0;
    e._bannerTimeoutShow = 0;
    e._nativeIsClose = false;
    e._showBannerTimerId = 0;
    e._delayShowBannerId = 0;
    e._startBannerTimerTask = 0;
    e._tryIndex = 0;
    e._nativeInsertAdShowCount = 0;
    e._curNativeBannerInfo = {};
    e._nativeTryGameNode = null;
    e.signleNativeAd = null;
    e._singleAdCreateTime = 0;
    e._customAd = null;
    e._refreshCustomAdTimerTask = null;
    e._isHide = false;
    e._lastLocation = "";
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "SysInfo", {
    get: function () {
      return c.utils.Tool_Vivo.SysInfo;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.getNativeBannerInfo = function () {
    if (this._nativeBannerInfo && this._nativeBannerInfo.location == this._curLocation) {
      return this._nativeBannerInfo;
    } else {
      return c.utils.config.vivoconfig.getNativeBannerInfo(this._curLocation);
    }
  };
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsVIVO) {
      if (c.utils.Tool_Vivo.isOverMiniVersion("1084")) {
        qg.isSupportNativeAd = true;
      }
      c.utils.registerServerInitEvent(function () {
        if (c.utils.config.vivoconfig.showAd) {
          t._initVideoAd();
        } else {
          p.default.showLog("广告开关关闭状态，所有广告不显示！要显示广告，请打开 CommonUtils 组件上VIVIO 配置下的广告开关！");
        }
      }, this);
    }
  };
  e.prototype._initVideoAd = function () {
    var t = this;
    if (!this._videoAd) {
      if (!c.utils.Tool_Vivo.isOverMiniVersion("1041")) {
        p.default.showLog("当前版本不支持视频广告!");
        return void (this._videoCallback && (this._videoCallback(false, "暂无视频广告!"), this._videoCallback = null));
      }
      if (!c.utils.config.vivoconfig.videoId) {
        p.default.showLog("视频ID配置不正确！");
        return void (this._videoCallback && (this._videoCallback(false, "暂无视频广告!"), this._videoCallback = null));
      }
      var e = c.utils.config.vivoconfig.videoId.trim();
      p.default.showLog("video广告ID:" + e);
      this._videoAd = qg.createRewardedVideoAd({
        posId: e
      });
      if (this._videoAd) {
        this._videoAd.onLoad(function () {
          p.default.showLog("激励视频加载成功!");
          _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.REQUEST_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.videoId));
          t._isVideoLoaded = true;
          if (t._isVideoShow) {
            var e = t._videoAd.show();
            if (e) {
              e.then(function () {
                _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.SHOW_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.videoId));
                _.default.EventAd(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.AD_ID_REQUEST_SUCCESS);
                t._isVideoLoaded = false;
              }).catch(function () {
                _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.SHOW_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.videoId));
                if (t._videoCallback) {
                  t._videoCallback(false, "暂无视频广告!");
                  t._videoCallback = null;
                }
                p.default.showLog("视频播放失败！");
              });
            }
          }
        });
        this._videoAd.onError(function (e) {
          _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.videoId, e.errCode));
          p.default.showLog("激励视频异常!" + e.errCode);
          t._isVideoLoaded = false;
          if (t._videoCallback) {
            t._videoCallback(false, "暂无视频广告!");
            t._videoCallback = null;
          }
        });
        this._videoAd.onClose(function (e) {
          t._videoAd.load();
          _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.REQUEST, new f.AdEventParameter(c.utils.config.vivoconfig.videoId));
          t._isVideoShow = false;
          if (e && e.isEnded) {
            _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.REWARD_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.videoId));
            p.default.showLog("正常播放结束，可以下发游戏奖励");
            if (t._videoCallback) {
              t._videoCallback(true, "");
              t._videoCallback = null;
            }
          } else {
            _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.REWARD_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.videoId));
            p.default.showLog("播放中途退出，不下发游戏奖励");
            if (t._videoCallback) {
              t._videoCallback(false, "观看完视频才能获得奖励!");
              t._videoCallback = null;
            }
          }
        });
      }
    }
  };
  e.prototype.ShowBanner = function (t, e, i) {
    var o = this;
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    if (i === undefined) {
      i = false;
    }
    if (c.utils.configIsNotNull()) {
      var n = this._curLocation;
      this._curLocation = t;
      if (n != t) {
        this.HideBanner(t);
      }
      _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST);
      var a = (new Date().getTime() - this._startBannerTimerTask) / 1000;
      var s = c.utils.getConfigFloatValue("banner_refresh_time", 18);
      if (e && e.isRefresh) {
        i = true;
      } else if (s && s > 0 && a > s) {
        i = true;
      }
      if (-1 == this.getNativeBannerInfo().is_show_banner) {
        p.default.showLog("当前位置配置为不展示banner!");
        this.HideBanner(t);
        _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.SHOW_FAIL, new f.AdEventParameter("-1", -1, "当前位置配置为不展示banner"));
        return void _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
      }
      if (this.getNativeBannerInfo().is_show_rec > -1) {
        p.default.showLog("当前位置显示互推banner");
        if (c.utils.Tool_Vivo.canShowRecommend()) {
          this.HideBanner(t);
          return void c.utils.Tool_Vivo.showRecBanner();
        }
        _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.SHOW_FAIL, new f.AdEventParameter("-1", -1, "当前平台不支持互推banner"));
        _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
        p.default.showLog("当前平台不支持互推banner");
      } else if (!i && c.utils.getConfigBoolValue("nbclr") && this._curNativeBannerInfo.nativeBannerAd) {
        p.default.showLog("服务器配置定时器刷新数据 ");
        this._showNativeBanner(this._curNativeBannerInfo.nativeBannerAd, this._curNativeBannerInfo.data);
        p.default.showLog("开启定时刷新 >>>>>>>>>" + (s - a));
        clearTimeout(this._showBannerTimerId);
        clearTimeout(this._delayShowBannerId);
        return void (this._showBannerTimerId = setTimeout(function () {
          p.default.showLog("定时" + s + "秒调用showbanner");
          o.ShowOldBanner(o._curLocation, {});
        }, 1000 * (s - a)));
      }
      if (c.utils._tool_Vivo.isOverMiniVersion("1059")) {
        this.showNewBanner(t, e);
      } else {
        this.ShowOldBanner(t, e);
      }
    } else {
      p.default.showLog("未请求到配置文件！");
    }
  };
  e.prototype.showNewBanner = function (t, e) {
    var i = this;
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    var o = new Date().getTime();
    var n = c.utils.getConfigFloatValue("cap_show_banner_time", 15);
    if ((o - this._lastShowTime) / 1000 > n) {
      this._lastShowTime = o;
      this.ShowOldBanner(t, e);
    } else {
      this._lastShowTime = o;
      clearTimeout(this._bannerTimeoutShow);
      this._bannerTimeoutShow = setTimeout(function () {
        p.default.showLog("达到" + n + "间隔，显示banner");
        i.ShowOldBanner(i._curLocation, e);
      }, 1000 * n);
      p.default.showLog("1059以上展示banner必须间隔" + n + "秒");
    }
  };
  e.prototype.ShowOldBanner = function (t, e) {
    var i = this;
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    if (l.default.IsVIVO) {
      if (!c.utils.config.vivoconfig.showAd) {
        return;
      }
      clearTimeout(this._showBannerTimerId);
      clearTimeout(this._delayShowBannerId);
      this._nativeIsClose = false;
      if (c.utils.configIsNotNull()) {
        var o = c.utils.getConfigFloatValue("banner_refresh_time", 18);
        if (o && o > 0) {
          this._showBannerTimerId = setTimeout(function () {
            p.default.showLog("定时" + o + "秒调用showbanner");
            i.ShowBanner(t, {}, true);
          }, 1000 * o);
        }
        if (c.utils.getConfigBoolValue("isTest")) {
          this.showNum++;
          return void (this.showNum % 2 != 0 && qg.isSupportNativeAd ? (p.default.showLog("测试模式>> 顺序展示原生Banner广告！"), this._createNativeBannerAd(this._showNativeBanner)) : (p.default.showLog("测试模式>>" + (qg.isSupportNativeAd ? "" : "平台不支持原生广告>>顺序展示小游戏Banner广告！")), this._createMiniGameBannerAd(t)));
        }
        if (c.utils.checkConfigHasKey("banner_first_ad")) {
          if (c.utils.getConfigStringValue("banner_first_ad") == "native" && qg.isSupportNativeAd) {
            p.default.showLog("优先展示原生Banner广告!");
            if (c.utils.getConfigStringValue("interstitial_first_ad") == "native") {
              var n = c.utils.getConfigFloatValue("native_banner_delay_time", 1);
              p.default.showLog("因为插屏也是优先展示原生，所以banner延迟显示" + n + "秒");
              this._delayShowBannerId = setTimeout(function () {
                i._createNativeBannerAd(i._showNativeBanner);
              }, 1000 * n);
            } else {
              this._createNativeBannerAd(this._showNativeBanner);
            }
          } else {
            p.default.showLog("优先展示小游戏Banner广告，引擎" + (qg.isSupportNativeAd ? "支持" : "不支持") + "原生广告");
            this._createMiniGameBannerAd(t);
          }
        } else {
          p.default.showLog("配置数据中没有 banner_first_ad 字段， banner广告不显示!");
        }
      } else {
        p.default.showLog("服务器配置数据未初始化!");
      }
    }
  };
  e.prototype.HideBanner = function (t) {
    var e = this;
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (l.default.IsVIVO) {
      clearTimeout(this._showBannerTimerId);
      clearTimeout(this._delayShowBannerId);
      clearTimeout(this._bannerTimeoutShow);
      this._nativeIsClose = true;
      if (this._bannerAd) {
        var i = this._bannerAd.hide();
        if (i) {
          i.then(function () {
            console.log("banner广告隐藏成功");
          }).catch(function (t) {
            console.log("banner广告隐藏失败", JSON.stringify(t));
            var i = e._bannerAd.destroy();
            if (i) {
              i.then(function () {
                console.log("banner广告销毁成功");
              }).catch(function (t) {
                console.log("banner广告销毁失败", JSON.stringify(t));
              });
            }
          });
        }
      }
      if (this._nativeBannerNode) {
        p.default.showLog("隐藏原生Banner");
        this._nativeBannerNode.active = false;
      }
      if (c.utils.Tool_Vivo) {
        c.utils.Tool_Vivo.hideRecBanner();
      }
    }
  };
  e.prototype.showNativeTryGameWidget = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsVIVO) {
      p.default.showLog("创建原生抖动广告。 posId:" + c.utils.config.vivoconfig.nativeTryGameIds[0], "  utils.tryGameDate", c.utils.tryGameDate, "needchange", c.utils.nativeNeedChange);
      if (c.utils.nativeNeedChange || !c.utils.tryGameDate) {
        if (c.utils.config.vivoconfig.nativeTryGameIds) {
          var i = qg.createNativeAd({
            posId: c.utils.config.vivoconfig.nativeTryGameIds[0]
          });
          p.default.showLog("tryGameAd：" + i);
          if (i) {
            i.onLoad(function (t) {
              p.default.showLog("res", t);
              c.utils.nativeNeedChange = false;
              e.tryGameInfo = t.adList;
              if (t && t.adList && t.adList.length > 0) {
                p.default.showLog("原生抖动试完广告资源拉取成功！");
                p.default.showLog(JSON.stringify(t));
                var o = (t = JSON.parse(JSON.stringify(t))).adList[0].adId;
                p.default.showLog("adId:" + o);
                var n = true;
                c.utils.tryGameDate.forEach(function (t) {
                  if (o == t.date[0].adId) {
                    n = false;
                  }
                });
                if (n) {
                  c.utils.tryGameDate.push({
                    tryGameAd: i,
                    date: e.tryGameInfo
                  });
                  if (c.utils._nativeTryGameNode) {
                    c.utils._nativeTryGameNode.getComponent(d.default).init();
                  }
                }
              }
            });
            i.onError(function (t) {
              console.log("原生广告加载异常", JSON.stringify(t));
            });
            i.load();
          }
        } else {
          p.default.showLog("原生抖动id不存在");
        }
      }
      this.createNativeTryGameWidget(t);
    }
  };
  e.prototype.ShowInterstitial = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsVIVO) {
      if (!c.utils.config.vivoconfig.showAd) {
        return;
      }
      _.default.EventAd(f.YwAdType.INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST);
      return void this.ShowInterstitialByConfigs(0);
    }
  };
  e.prototype.nativeInserAdDelayCall = function () {
    p.default.showLog("原生插屏广告: 当前点击次数=" + c.utils.Tool_Vivo.NativeInsertAdClickTimes + "; 点击次数限制=" + c.utils.getConfigIntValue("intersititia_click_count", 0) + "; 展示次数间隔=" + c.utils.getConfigIntValue("intersititial_interval_time", 0) + "; 展示累计=" + this._nativeInsertAdShowCount);
    if (c.utils.Tool_Vivo.NativeInsertAdClickTimes >= c.utils.getConfigIntValue("intersititia_click_count", 0)) {
      if (this._nativeInsertAdShowCount >= c.utils.getConfigIntValue("interstitial_show_interval", 0)) {
        this._createNativeInsertAd(this._showNativeInsert);
      } else {
        this._nativeInsertAdShowCount++;
      }
    } else {
      this._createNativeInsertAd(this._showNativeInsert);
    }
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    if (l.default.IsVIVO) {
      _.default.EventAd(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.AD_ID_REQUEST);
      this._videoCallback = t;
      if (!c.utils.config.vivoconfig.showAd) {
        return void (this._videoCallback && (this._videoCallback(false, "暂无视频广告!"), this._videoCallback = null));
      }
      this._isVideoShow = true;
      if ((new Date().getTime() - this.lastLastShowVideoTime) / 1000 > c.utils.getConfigIntValue("reward_video_interval_time", 0)) {
        this.lastLastShowVideoTime = new Date().getTime();
        if (this._videoAd) {
          if (!this._isVideoLoaded) {
            _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.videoId, -1, "未加载成功"));
            _.default.EventAd(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.AD_ID_REQUEST_FAIL);
            this._isVideoShow = false;
            if (this._videoCallback) {
              this._videoCallback(false, "暂无视频广告!");
              this._videoCallback = null;
            }
            _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.REQUEST, new f.AdEventParameter(c.utils.config.vivoconfig.videoId));
            return void this._videoAd.load();
          }
          var i = this._videoAd.show();
          if (i) {
            i.then(function () {
              _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.SHOW_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.videoId));
              _.default.EventAd(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.AD_ID_REQUEST_SUCCESS);
              p.default.showLog("视频显示成功!");
              e._isVideoLoaded = false;
            }).catch(function (t) {
              _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.SHOW_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.videoId, -1, JSON.stringify(t)));
              p.default.showLog("激励视频广告显示失败" + JSON.stringify(t));
              if (e._videoCallback) {
                e._videoCallback(false, "暂无视频广告!");
                e._videoCallback = null;
              }
            });
          }
        } else {
          this._initVideoAd();
        }
      } else {
        _.default.EventAd(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.AD_ID_REQUEST_FAIL);
        _.default.EventAdWithObj(f.YwAdType.REWARD_VIDEO, f.YwAdStatus.SHOW_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.videoId, -1, "视频广告请求间隔小于60秒"));
        p.default.showLog("视频广告请求间隔小于60秒,直接返回false");
        if (this._videoCallback) {
          this._videoCallback(false, "暂无视频广告!");
          this._videoCallback = null;
        }
      }
    }
  };
  e.prototype._createMiniGameInsertAd = function () {
    var t = this;
    if (l.default.IsVIVO) {
      this._isInsertShow = true;
      if (c.utils.config.vivoconfig && c.utils.config.vivoconfig.insertId) {
        this._insertAd = qg.createInterstitialAd({
          posId: c.utils.config.vivoconfig.insertId
        });
        if (this._insertAd && (p.default.showLog("注册小游戏插屏广告回调！"), this._insertAd.onError(function (e) {
          p.default.showLog("vivo 小游戏插屏广告出错:" + e.errCode + e.errMsg);
          _.default.EventAdWithObj(f.YwAdType.INTERSTITIAL, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.insertId, e.errCode, e.errMsg));
          if (t._isInsertShow) {
            if (c.utils.getConfigStringValue("interstitial_first_ad") == "default") {
              t._isInsertShow = false;
              p.default.showLog("开始显示原生插屏广告!");
              t._curPosIdIndexNativeInser = 0;
              c.utils.delayCall(t.nativeInserAdDelayCall.bind(t), c.utils.getConfigFloatValue("interstitial_delay_show_time", 0));
            } else {
              _.default.EventAd(f.YwAdType.INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST_FAIL);
            }
          }
        }.bind(this)), this._isInsertShow)) {
          var e = this._insertAd.show();
          if (e) {
            e.then(function () {
              _.default.EventAdWithObj(f.YwAdType.INTERSTITIAL, f.YwAdStatus.SHOW_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.insertId));
              _.default.EventAd(f.YwAdType.INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST_SUCCESS);
              p.default.showLog("vivo 小游戏插屏广告显示成功！");
              t._isInsertShow = false;
            }).catch(function (t) {
              _.default.EventAdWithObj(f.YwAdType.INTERSTITIAL, f.YwAdStatus.SHOW_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.insertId, t.code));
              switch (t.code) {
                case 30003:
                  p.default.showLog("新用户7天内不能曝光插屏，请将手机时间调整为7天后，退出游戏重新进入");
                  break;
                case 30009:
                  p.default.showLog("10秒内调用广告次数超过1次，10秒后再调用");
                  break;
                case 30002:
                  p.default.showLog("加载广告失败，重新加载广告");
                  break;
                default:
                  p.default.showLog("插屏广告展示失败");
              }
            });
          }
        }
        if (!this._insertAd) {
          p.default.showLog("vivo 小游戏插屏广告创建失败！");
          _.default.EventAdWithObj(f.YwAdType.INTERSTITIAL, f.YwAdStatus.SHOW_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.insertId, -1, "vivo 小游戏插屏广告创建失败！"));
          if (c.utils.getConfigStringValue("interstitial_first_ad") == "default") {
            p.default.showLog("开始显示原生插屏广告!");
            this._curPosIdIndexNativeInser = 0;
            c.utils.delayCall(this.nativeInserAdDelayCall.bind(this), c.utils.getConfigFloatValue("interstitial_delay_show_time", 0));
          } else {
            _.default.EventAd(f.YwAdType.INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST_FAIL);
          }
        }
      } else {
        p.default.showLog("vivo 小游戏插屏广告配置信息错误!");
        _.default.EventAdWithObj(f.YwAdType.INTERSTITIAL, f.YwAdStatus.SHOW_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.insertId, -1, "vivo 小游戏插屏广告配置信息错误"));
        if (c.utils.getConfigStringValue("interstitial_first_ad") == "default") {
          p.default.showLog("开始显示原生插屏广告!");
          this._curPosIdIndexNativeInser = 0;
          c.utils.delayCall(this.nativeInserAdDelayCall.bind(this), c.utils.getConfigFloatValue("interstitial_delay_show_time", 0));
        } else {
          _.default.EventAd(f.YwAdType.INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST_FAIL);
        }
      }
    }
  };
  e.prototype._createMiniGameBannerAd = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsVIVO) {
      this._isBannerShow = true;
      if (c.utils.config.vivoconfig && c.utils.config.vivoconfig.bannerId) {
        var i = this._bannerAd;
        if (i) {
          var o = i.destroy();
          if (o) {
            o.then(function () {
              console.log("banner广告销毁成功");
            }).catch(function (t) {
              console.log("banner广告销毁失败", JSON.stringify(t));
            });
          }
        }
        this._bannerAd = qg.createBannerAd({
          posId: c.utils.config.vivoconfig.bannerId,
          style: {}
        });
        if (this._bannerAd) {
          p.default.showLog("注册小游戏banner回调!");
          this._bannerAd.onError(function (t) {
            p.default.showLog("VIVO 广告条加载失败! code : " + t.errCode + "; msg : " + t.errMsg);
            _.default.EventAdWithObj(f.YwAdType.BANNER, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.bannerId, t.errCode, t.errMsg));
            if (-1 == e.getNativeBannerInfo().st_banner_show_back_up) {
              p.default.showLog("服务器配置不显示备用广告");
              return void _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
            }
            if (e._isBannerShow) {
              e._isBannerShow = false;
              if (c.utils.getConfigStringValue("banner_first_ad") == "default") {
                e._curPosIdIndexNativeBanner = 0;
                e._createNativeBannerAd(e._showNativeBanner.bind(e));
              } else {
                _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
              }
            }
          }.bind(this));
        } else if (c.utils.getConfigStringValue("banner_first_ad") == "default") {
          this._curPosIdIndexNativeBanner = 0;
          this._createNativeBannerAd(this._showNativeBanner.bind(this));
        } else {
          _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
        }
        if (this._bannerAd) {
          var n = this._bannerAd.show();
          _.default.EventAdWithObj(f.YwAdType.BANNER, f.YwAdStatus.REQUEST, new f.AdEventParameter(c.utils.config.vivoconfig.bannerId));
          if (n) {
            n.then(function () {
              p.default.showLog("vivo小游戏banner广告展示成功");
              if (e._nativeBannerNode) {
                e._nativeBannerNode.active = false;
              }
              _.default.EventAdWithObj(f.YwAdType.BANNER, f.YwAdStatus.SHOW_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.bannerId));
              _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_SUCCESS);
            }).catch(function (t) {
              _.default.EventAdWithObj(f.YwAdType.BANNER, f.YwAdStatus.SHOW_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.bannerId, t.code));
              switch (t.code) {
                case 30003:
                  p.default.showLog("新用户7天内不能曝光Banner，请将手机时间调整为7天后，退出游戏重新进入");
                  break;
                case 30009:
                  p.default.showLog("10秒内调用广告次数超过1次，10秒后再调用");
                  break;
                case 30002:
                  p.default.showLog("加载广告失败，重新加载广告");
                  break;
                default:
                  p.default.showLog("banner广告展示失败");
              }
            });
          }
        } else {
          p.default.showLog("vivo 小游戏Banner广告创建失败!");
          _.default.EventAdWithObj(f.YwAdType.BANNER, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.bannerId, -1, "vivo 小游戏Banner广告创建失败!"));
          if (c.utils.getConfigStringValue("banner_first_ad") == "default") {
            this._curPosIdIndexNativeBanner = 0;
            this._createNativeBannerAd(this._showNativeBanner.bind(this));
          } else {
            _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
          }
        }
      } else {
        p.default.showLog("vivo 小游戏Banner广告配置信息错误!");
        _.default.EventAdWithObj(f.YwAdType.BANNER, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.bannerId, -1, "vivo 小游戏Banner广告配置信息错误!"));
        if (-1 == this.getNativeBannerInfo().st_banner_show_back_up) {
          p.default.showLog("服务器配置不显示备用广告");
          return void _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
        }
        if (c.utils.getConfigStringValue("banner_first_ad") == "default") {
          this._curPosIdIndexNativeBanner = 0;
          this._createNativeBannerAd(this._showNativeBanner.bind(this));
        } else {
          _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
        }
      }
    }
  };
  e.prototype._createNativeBannerAd = function (t) {
    var e = this;
    if (l.default.IsVIVO) {
      if (!qg.isSupportNativeAd) {
        return void p.default.showLog("当前引擎不支持原生Banner广告！");
      }
      var i = t;
      p.default.showLog("curPosIdIndexNativeBanner:" + this._curPosIdIndexNativeBanner);
      if (c.utils.config.vivoconfig.nativeBannerIds && c.utils.config.vivoconfig.nativeBannerIds[this._curPosIdIndexNativeBanner]) {
        p.default.showLog("创建原生广告Banner。 posId:" + c.utils.config.vivoconfig.nativeBannerIds[this._curPosIdIndexNativeBanner]);
        var o = qg.createNativeAd({
          posId: c.utils.config.vivoconfig.nativeBannerIds[this._curPosIdIndexNativeBanner]
        });
        if (o) {
          o.onLoad(function (t) {
            if (e._nativeIsClose) {
              p.default.showLog("隐藏了BANNER，不做任何处理！");
            } else {
              if (t && t.adList && t.adList.length > 0) {
                e._startBannerTimerTask = new Date().getTime();
                p.default.showLog("原生Banner广告资源拉取成功！");
                p.default.showLog(JSON.stringify(t));
                var n = (t = JSON.parse(JSON.stringify(t))).adList[0];
                if (e._checkNativeDataValid(n) || e.getNativeBannerInfo().show_st_banner) {
                  _.default.EventAdWithObj(f.YwAdType.NATIVE_BANNER, f.YwAdStatus.REQUEST_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.nativeBannerIds[e._curPosIdIndexNativeBanner]));
                  e._curPosIdIndexNativeBanner = 0;
                  e._showNativeBanner(o, n);
                  e._curNativeBannerInfo.nativeBannerAd = o;
                  e._curNativeBannerInfo.data = n;
                  if (e._bannerAd) {
                    var a = e._bannerAd.hide();
                    if (a) {
                      a.then(function () {
                        console.log("banner广告隐藏成功");
                      }).catch(function (t) {
                        console.log("banner广告隐藏失败", JSON.stringify(t));
                        var i = e._bannerAd.destroy();
                        if (i) {
                          i.then(function () {
                            console.log("banner广告销毁成功");
                          }).catch(function (t) {
                            console.log("banner广告销毁失败", JSON.stringify(t));
                          });
                        }
                      });
                    }
                  }
                  return;
                }
              }
              _.default.EventAdWithObj(f.YwAdType.NATIVE_BANNER, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.nativeBannerIds[e._curPosIdIndexNativeBanner], -1, "原生Banner广告资源出错"));
              p.default.showLog("原生Banner广告资源出错！");
              e._curPosIdIndexNativeBanner++;
              if (e._curPosIdIndexNativeBanner < c.utils.config.vivoconfig.nativeBannerIds.length) {
                e._createNativeBannerAd(i);
              } else {
                e._curPosIdIndexNativeBanner = 0;
                p.default.showLog("原生广告条遍历完毕，无法展示！");
                if (-1 == e.getNativeBannerInfo().st_banner_show_back_up) {
                  p.default.showLog(">>>>>服务器配置不显示备用广告！");
                  return void _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
                }
                if (c.utils.getConfigStringValue("banner_first_ad") == "native") {
                  p.default.showLog("开始展示小游戏广告条！");
                  e._createMiniGameBannerAd();
                } else {
                  _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
                }
              }
            }
          });
          _.default.EventAdWithObj(f.YwAdType.NATIVE_BANNER, f.YwAdStatus.REQUEST, new f.AdEventParameter(c.utils.config.vivoconfig.nativeBannerIds[this._curPosIdIndexNativeBanner]));
          var n = o.load();
          if (n) {
            n.then(function (t) {
              console.log("res", JSON.stringify(t));
            }).catch(function (t) {
              _.default.EventAdWithObj(f.YwAdType.NATIVE_BANNER, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.nativeBannerIds[e._curPosIdIndexNativeBanner], -1, JSON.stringify(t)));
              p.default.showLog("原生Banner广告资源拉取失败！" + JSON.stringify(t));
              if (e._nativeIsClose) {
                p.default.showLog("隐藏了BANNER，不做任何处理！");
              } else {
                e._curPosIdIndexNativeBanner++;
                if (e._curPosIdIndexNativeBanner < c.utils.config.vivoconfig.nativeBannerIds.length) {
                  e._createNativeBannerAd(i);
                } else {
                  e._curPosIdIndexNativeBanner = 0;
                  p.default.showLog("原生广告条遍历完毕，无法展示！");
                  if (-1 == e.getNativeBannerInfo().st_banner_show_back_up) {
                    p.default.showLog(">>>>>服务器配置不显示备用广告！");
                    return void _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
                  }
                  if (c.utils.getConfigStringValue("banner_first_ad") == "native") {
                    p.default.showLog("开始展示小游戏广告条！");
                    e._createMiniGameBannerAd();
                  } else {
                    _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
                  }
                }
              }
            });
          }
        } else {
          this._curPosIdIndexNativeBanner++;
          if (c.utils.config.vivoconfig.nativeBannerIds && this._curPosIdIndexNativeBanner < c.utils.config.vivoconfig.nativeBannerIds.length) {
            this._createNativeBannerAd(i);
          } else {
            this._curPosIdIndexNativeBanner = 0;
            p.default.showLog("原生广告条遍历完毕，无法展示！");
            if (-1 == this.getNativeBannerInfo().st_banner_show_back_up) {
              _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
              return void p.default.showLog(">>>>>服务器配置不显示备用广告！");
            }
            if (c.utils.getConfigStringValue("banner_first_ad") == "native") {
              p.default.showLog("开始展示小游戏广告条！");
              this._createMiniGameBannerAd();
            } else {
              _.default.EventAd(f.YwAdType.BANNER, f.YwAdStatus.AD_ID_REQUEST_FAIL);
            }
          }
        }
      }
    }
  };
  e.prototype._createNativeInsertAd = function (t) {
    var e = this;
    if (l.default.IsVIVO) {
      if (!qg.isSupportNativeAd) {
        return void p.default.showLog("当前引擎不支持原生插屏广告！");
      }
      var i = t;
      p.default.showLog("curPosIdIndexNativeInsert:" + this._curPosIdIndexNativeInser);
      if (c.utils.config.vivoconfig.nativeInsertIds && c.utils.config.vivoconfig.nativeInsertIds[this._curPosIdIndexNativeInser]) {
        p.default.showLog("创建原生插屏广告。 posId:" + c.utils.config.vivoconfig.nativeInsertIds[this._curPosIdIndexNativeInser]);
        var o = qg.createNativeAd({
          posId: c.utils.config.vivoconfig.nativeInsertIds[this._curPosIdIndexNativeInser]
        });
        if (o) {
          o.onLoad(function (t) {
            if (t && t.adList && t.adList.length > 0) {
              p.default.showLog("原生插屏广告资源拉取成功！");
              p.default.showLog(JSON.stringify(t));
              var n = (t = JSON.parse(JSON.stringify(t))).adList[0];
              if (e._checkNativeInsertDataValid(n)) {
                _.default.EventAdWithObj(f.YwAdType.NATIVE_INTERSTITIAL, f.YwAdStatus.REQUEST_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.nativeInsertIds[e._curPosIdIndexNativeInser]));
                e._curPosIdIndexNativeInser = 0;
                return void e._showNativeInsert(o, n);
              }
              _.default.EventAdWithObj(f.YwAdType.NATIVE_INTERSTITIAL, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.nativeInsertIds[e._curPosIdIndexNativeInser], -1, "原生插屏广告资源不合法！"));
              p.default.showLog("原生插屏广告资源不合法！");
            }
            p.default.showLog("原生插屏广告资源出错！");
            e._curPosIdIndexNativeInser++;
            if (e._curPosIdIndexNativeInser < c.utils.config.vivoconfig.nativeInsertIds.length) {
              e._createNativeInsertAd(i);
            } else {
              e._curPosIdIndexNativeInser = 0;
              p.default.showLog("原生插屏广告遍历完毕，无法展示！");
              if (c.utils.getConfigStringValue("interstitial_first_ad") == "native") {
                p.default.showLog("开始展示小游戏插屏广告!");
                e._createMiniGameInsertAd();
              } else {
                _.default.EventAd(f.YwAdType.INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST_FAIL);
              }
            }
          });
          o.onError(function (t) {
            p.default.showLog("原生插屏广告创建失败！" + JSON.stringify(t));
          });
          _.default.EventAdWithObj(f.YwAdType.NATIVE_INTERSTITIAL, f.YwAdStatus.REQUEST, new f.AdEventParameter(c.utils.config.vivoconfig.nativeInsertIds[this._curPosIdIndexNativeInser]));
          var n = o.load();
          if (n) {
            n.then(function (t) {
              console.log("res", JSON.stringify(t));
            }).catch(function (t) {
              p.default.showLog("原生插屏广告资源拉取失败！" + JSON.stringify(t));
              _.default.EventAdWithObj(f.YwAdType.NATIVE_INTERSTITIAL, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.nativeInsertIds[e._curPosIdIndexNativeInser], -1, JSON.stringify(t)));
              e._curPosIdIndexNativeInser++;
              if (e._curPosIdIndexNativeInser < c.utils.config.vivoconfig.nativeInsertIds.length) {
                e._createNativeInsertAd(i);
              } else {
                e._curPosIdIndexNativeInser = 0;
                p.default.showLog("原生插屏广告遍历完毕，无法展示！");
                if (c.utils.getConfigStringValue("interstitial_first_ad") == "native") {
                  p.default.showLog("开始展示小游戏插屏广告!");
                  e._createMiniGameInsertAd();
                } else {
                  _.default.EventAd(f.YwAdType.INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST_FAIL);
                }
              }
            });
          }
        } else {
          this._curPosIdIndexNativeInser++;
          if (c.utils.config.vivoconfig.nativeInsertIds && this._curPosIdIndexNativeInser < c.utils.config.vivoconfig.nativeInsertIds.length) {
            this._createNativeInsertAd(i);
          } else {
            this._curPosIdIndexNativeInser = 0;
            p.default.showLog("原生插屏广告遍历完毕，无法展示！");
            if (c.utils.getConfigStringValue("interstitial_first_ad") == "native") {
              p.default.showLog("开始展示小游戏插屏广告!");
              this._createMiniGameInsertAd();
            } else {
              _.default.EventAd(f.YwAdType.INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST_FAIL);
            }
          }
        }
      }
    }
  };
  e.prototype._showNativeBanner = function (t, e) {
    if (l.default.IsVIVO && e) {
      p.default.showLog("显示原生banner");
      if (cc.isValid(this._nativeBannerNode) && this._nativeBannerNode) {
        this._nativeBannerNode.destroy();
      }
      p.default.showLog("创建原生广告banner位");
      this._nativeBannerNode = cc.instantiate(c.utils.config.otherconfig.nativeBanner);
      this._nativeBannerNode.position = u.default.position(cc.winSize.width / 2, this._nativeBannerNode.height * this._nativeBannerNode.scaleY / 2);
      cc.director.getScene().addChild(this._nativeBannerNode, 1000);
      if (this._nativeBannerNode) {
        this._nativeBannerNode.active = true;
        var i = this._nativeBannerNode.getComponent("YZ_NativeBanner");
        if (i) {
          i.init(t, e, this.getNativeBannerInfo());
        } else {
          p.default.showLog("NativeBanner组件不存在!");
        }
      } else {
        p.default.showLog("原生广告banner位没有创建！");
      }
    }
  };
  e.prototype._showNativeInsert = function (t, e) {
    if (l.default.IsVIVO && e) {
      p.default.showLog("显示原生插屏");
      if (!cc.isValid(this._nativeInsertNode) || !this._nativeInsertNode && c.utils.config.otherconfig.nativeInsert) {
        p.default.showLog("创建原生插屏广告位");
        this._nativeInsertNode = cc.instantiate(c.utils.config.otherconfig.nativeInsert);
        this._nativeInsertNode.position = u.default.position(cc.winSize.width / 2, cc.winSize.height / 2);
        cc.director.getScene().addChild(this._nativeInsertNode, 9999);
      }
      if (this._nativeInsertNode) {
        var i = this._nativeInsertNode.getComponent("YZ_NativeInsert");
        if (i) {
          this._nativeInsertAdShowCount = 0;
          i.init(t, e);
        } else {
          p.default.showLog("NativeInsert组件不存在!");
        }
      } else {
        p.default.showLog("原生广告插屏位没有创建！");
      }
      if (c.utils.getConfigBoolValue("interstitial_show_hidden_banner")) {
        p.default.showLog("原生广告插屏展示后隐藏Banner！");
        this.HideBanner();
      }
    }
  };
  e.prototype.ShowCloseBtnBanner = function (t, e) {
    var i = this;
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    p.default.showLog("ShowCloseBtnBanner >>>>>>>>>.");
    var o = c.utils.getConfigFloatValue("is_move_btn", 0);
    var n = e.closeBtn;
    var a = cc.winSize.height;
    p.default.showLog(o == 0 ? "显示banner,且按钮在上面" : "显示Banner,按钮居底部且" + o + "毫秒后移动");
    setTimeout(function () {
      p.default.showLog("延迟调用关闭按钮的Banner >>>>");
      i.ShowBanner(t, e);
      p.default.showLog("utils - adY:240");
      if (n) {
        n.y = -(a / 2 - 240) + n.height;
        p.default.showLog("btnClose.y" + n.y);
      }
    }, o);
  };
  e.prototype._checkNativeDataValid = function (t) {
    return !!t && (t.icon || t.imgUrlList && t.imgUrlList.length > 0);
  };
  e.prototype._checkNativeInsertDataValid = function (t) {
    return !!t && (t.icon || t.imgUrlList && t.imgUrlList.length > 0);
  };
  e.prototype._checkNativeSignDataValid = function (t) {
    return !!t && t.imgUrlList && t.imgUrlList.length > 0;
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
      this._nativeTryGameNode.getComponent(d.default).init();
    }
  };
  e.prototype.hideNativeTryGameWidget = function () {
    if (this._nativeTryGameNode && cc.isValid(this._nativeTryGameNode)) {
      this._nativeTryGameNode.destroy();
    }
  };
  e.prototype.ShowSingleNativeAd = function (t) {
    _.default.EventAd(f.YwAdType.NATIVE, f.YwAdStatus.AD_ID_REQUEST);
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
  e.prototype.createNativeAd = function (t, e) {
    var i = this;
    if (t === undefined) {
      t = null;
    }
    p.default.showLog("_createNativeAd >>>>>");
    if (l.default.IsVIVO) {
      if (e) {
        this._curNativeItem = e;
      }
      var o = c.utils.getConfigFloatValue("st_native_ad_refresh_time", 0);
      if (this._nativeAdObject && this._nativeAdObject.data && !this._nativeAdObject.is_reportClick && (new Date().getTime() - this._singleAdCreateTime) / 1000 < o) {
        p.default.showLog("当前原生广告的展示时间" + (new Date().getTime() - this._singleAdCreateTime) / 1000 + "秒，未达刷新时间" + o + "秒限制，直接使用上一次数据！");
        return void this._showNativeAd();
      }
      p.default.showLog("_curPosIdIndexSingleNative:" + this._curPosIdIndexSingleNative + "  #this._nativeSingleAd.length" + this._nativeSingleAd.length);
      var n = this._nativeSingleAd[this._curPosIdIndexSingleNative];
      if (!n) {
        if (c.utils.config.vivoconfig.nativeSingleAdIds && c.utils.config.vivoconfig.nativeSingleAdIds[this._curPosIdIndexSingleNative]) {
          p.default.showLog("创建原生广告。 posId:" + c.utils.config.vivoconfig.nativeSingleAdIds[this._curPosIdIndexSingleNative]);
          if (n = qg.createNativeAd({
            posId: c.utils.config.vivoconfig.nativeSingleAdIds[this._curPosIdIndexSingleNative]
          })) {
            this._nativeSingleAd.push(n);
            n.onLoad(function (t) {
              if (t && t.adList && t.adList.length > 0) {
                p.default.showLog("原生广告资源拉取成功！");
                p.default.showLog(JSON.stringify(t));
                var e = (t = JSON.parse(JSON.stringify(t))).adList[0];
                if (i._checkNativeSignDataValid(e)) {
                  _.default.EventAd(f.YwAdType.NATIVE, f.YwAdStatus.AD_ID_REQUEST_SUCCESS);
                  _.default.EventAdWithObj(f.YwAdType.NATIVE, f.YwAdStatus.REQUEST_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.nativeSingleAdIds[i._curPosIdIndexSingleNative]));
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
              if (i._curPosIdIndexSingleNative < c.utils.config.vivoconfig.nativeSingleAdIds.length) {
                i.createNativeAd();
              } else {
                i._curPosIdIndexSingleNative = 0;
                p.default.showLog("单个原生广告ID遍历完毕，无法展示！");
              }
            });
            n.onError(function (t) {
              _.default.EventAdWithObj(f.YwAdType.NATIVE, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.nativeSingleAdIds[i._curPosIdIndexSingleNative], t.code, t.msg));
              p.default.showLog("原生单个广告资源拉取失败！" + t.code + t.msg);
              i._curPosIdIndexSingleNative++;
              if (i._curPosIdIndexSingleNative < c.utils.config.vivoconfig.nativeSingleAdIds.length) {
                i.createNativeAd();
              } else {
                i._curPosIdIndexSingleNative = 0;
                p.default.showLog("单个原生广告ID遍历完毕，无法展示！");
                _.default.EventAd(f.YwAdType.NATIVE, f.YwAdStatus.AD_ID_REQUEST_FAIL);
              }
            });
          }
        }
      }
      if (n) {
        p.default.showLog("nativeSingleAd reload");
        n.load();
        _.default.EventAdWithObj(f.YwAdType.NATIVE, f.YwAdStatus.REQUEST, new f.AdEventParameter(c.utils.config.vivoconfig.nativeSingleAdIds[this._curPosIdIndexSingleNative]));
      } else {
        this._curPosIdIndexSingleNative++;
        if (c.utils.config.vivoconfig.nativeSingleAdIds && this._curPosIdIndexSingleNative < c.utils.config.vivoconfig.nativeSingleAdIds.length) {
          this.createNativeAd();
        } else {
          this._curPosIdIndexSingleNative = 0;
          p.default.showLog("单个原生广告ID 遍历完毕，无法展示！");
          _.default.EventAd(f.YwAdType.NATIVE, f.YwAdStatus.AD_ID_REQUEST_FAIL);
        }
      }
    }
  };
  e.prototype._showNativeAd = function () {
    if (this._curNativeItem && cc.isValid(this._curNativeItem.node)) {
      this._curNativeItem.init(this.getNativeAdData());
      _.default.EventAdWithObj(f.YwAdType.NATIVE, f.YwAdStatus.SHOW_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.nativeSingleAdIds[this._curPosIdIndexSingleNative]));
    }
  };
  e.prototype.getNativeAdData = function () {
    if (!this._nativeAdObject) {
      this._nativeAdObject = new h.default();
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
  e.prototype.showCustomAd = function (t) {
    var e = this;
    if (c.utils.config.vivoconfig.customAdInfos.length <= 0) {
      p.default.showLog("服务器配置未配置模版广告！");
    } else if (qg.createCustomAd) {
      clearTimeout(this._refreshCustomAdTimerTask);
      var i = c.utils.config.vivoconfig.getCustomAdInfoInfo(t.location);
      p.default.showLog("当前位置 obj >>>", i.customAdObj);
      if (!i.is_show_ad) {
        return void p.default.showLog("当前位置服务器配置为不显示模版广告！");
      }
      if (this._lastLocation != t.location) {
        this.hideCustomAd();
      }
      _.default.EventAd(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.AD_ID_REQUEST);
      if (i.customAdObj != null) {
        this._customAd = i.customAdObj;
        if (i.customAdObj.isShow()) {
          p.default.showLog("当前位置的模版正在显示中，不执行加载！");
          _.default.EventAdWithObj(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.SHOW_SUCCESS, new f.AdEventParameter(i.id));
          _.default.EventAd(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.AD_ID_REQUEST_SUCCESS);
        } else {
          _.default.EventAdWithObj(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.REQUEST, new f.AdEventParameter(i.id));
          p.default.showLog("当前位置上次展示过原生模版，当前重新显示出来！");
          i.customAdObj.show().then(function () {
            if (i.hide_banner) {
              e.HideBanner();
            }
            _.default.EventAdWithObj(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.SHOW_SUCCESS, new f.AdEventParameter(i.id));
            _.default.EventAd(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.AD_ID_REQUEST_SUCCESS);
            p.default.showLog("重新展示成功！");
          }).catch(function (o) {
            _.default.EventAdWithObj(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.SHOW_FAIL, new f.AdEventParameter(i.id, -1, JSON.stringify(o)));
            _.default.EventAd(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.AD_ID_REQUEST_FAIL);
            i.customAdObj.destroy();
            i.customAdObj = null;
            p.default.showLog("重新展示原生模板广告失败", JSON.stringify(o));
            e.showCustomAd(t);
          });
        }
        return void (i.refresh_time > 0 && (this._refreshCustomAdTimerTask = setTimeout(function () {
          p.default.showLog("定时" + i.refresh_time + "秒刷新原生模版");
          e.showCustomAd(t);
        }, 1000 * i.refresh_time)));
      }
      this._lastLocation = t.location;
      this._isHide = false;
      var o = {};
      if (i.top > 0) {
        o.top = i.top / cc.winSize.height * this.SysInfo.screenHeight;
      } else if (i.bottom > 0) {
        o.top = this.SysInfo.screenHeight - i.height - i.bottom / cc.winSize.height * this.SysInfo.screenHeight;
      }
      if (i.left > 0) {
        o.left = i.left / cc.winSize.width * this.SysInfo.screenWidth;
      } else if (i.right > 0) {
        o.left = this.SysInfo.screenWidth - i.width - i.right / cc.winSize.width * this.SysInfo.screenWidth;
      }
      p.default.showLog("custom ad style>>" + JSON.stringify(o));
      var n = qg.createCustomAd({
        posId: i.id,
        style: o
      });
      _.default.EventAdWithObj(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.REQUEST, new f.AdEventParameter(i.id));
      n.onError(function (t) {
        try {
          _.default.EventAdWithObj(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(i.id, -1, JSON.stringify(t)));
          _.default.EventAd(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.AD_ID_REQUEST_FAIL);
          p.default.showLog("原生模板广告加载失败", JSON.stringify(t));
        } catch (e) {
          console.log("模版异常：#errMsg=" + e);
        }
      });
      n.onClose(function () {
        p.default.showLog("原生模板广告 onClose");
        n.destroy();
        n = null;
        i.customAdObj = null;
      });
      n.onLoad(function () {
        n.offLoad();
        p.default.showLog("原生模板广告加载成功！");
        e._customAd = n;
        if (i.customAdObj) {
          i.customAdObj.destroy();
        }
        i.customAdObj = n;
        if (e._isHide) {
          p.default.showLog("原生模板广告调用了隐藏，当前广告不显示！");
        } else {
          n.show().then(function () {
            if (i.hide_banner) {
              e.HideBanner();
            }
            _.default.EventAdWithObj(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.SHOW_SUCCESS, new f.AdEventParameter(i.id));
            _.default.EventAd(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.AD_ID_REQUEST_SUCCESS);
            p.default.showLog("原生模板广告展示完成！");
          }).catch(function (t) {
            _.default.EventAdWithObj(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.SHOW_FAIL, new f.AdEventParameter(i.id, -1, JSON.stringify(t)));
            _.default.EventAd(f.YwAdType.NATIVE_TEMPLATE, f.YwAdStatus.AD_ID_REQUEST_FAIL);
            p.default.showLog("原生模板广告展示失败", JSON.stringify(t));
          });
        }
      });
      if (i.refresh_time > 0) {
        this._refreshCustomAdTimerTask = setTimeout(function () {
          p.default.showLog("定时" + i.refresh_time + "秒刷新原生模版");
          e.showCustomAd(t);
        }, 1000 * i.refresh_time);
      }
    } else {
      p.default.showLog("当前平台不支持原生模版广告！");
    }
  };
  e.prototype.showCustomAdV2 = function (t) {
    var e = this;
    if (c.utils.config.vivoconfig.customAdInfos.length <= 0) {
      p.default.showLog("服务器配置未配置模版广告！");
    } else if (qg.createCustomAd) {
      clearTimeout(this._refreshCustomAdTimerTask);
      var i = c.utils.config.vivoconfig.getCustomAdInfoInfo(t.location);
      p.default.showLog("当前位置的广告对象 >>>", i.customAdObj);
      if (!i.is_show_ad) {
        return void p.default.showLog("当前位置服务器配置为不显示模版广告！");
      }
      var o = true;
      if (this._lastLocation != t.location) {
        this.hideCustomAd();
      } else if (i.customAdObj != null) {
        if (i.customAdObj.isShow()) {
          p.default.showLog("当前位置的模版正在显示中，不执行加载！");
        } else {
          p.default.showLog("当前位置上次展示过原生模版，当前重新显示出来！");
          o = false;
          i.customAdObj.show().then(function () {
            if (i.hide_banner) {
              e.HideBanner();
            }
            p.default.showLog("重新展示成功！");
          }).catch(function (t) {
            o = true;
            i.customAdObj.destroy();
            i.customAdObj = null;
            p.default.showLog("重新展示原生模板广告失败", JSON.stringify(t));
          });
        }
      }
      this._lastLocation = t.location;
      this._isHide = false;
      var n = {};
      if (i.top > 0) {
        n.top = i.top / cc.winSize.height * this.SysInfo.screenHeight;
      } else if (i.bottom > 0) {
        n.top = this.SysInfo.screenHeight - i.height - i.bottom / cc.winSize.height * this.SysInfo.screenHeight;
      }
      if (i.left > 0) {
        n.left = i.left / cc.winSize.width * this.SysInfo.screenWidth;
      } else if (i.right > 0) {
        n.left = this.SysInfo.screenWidth - i.width - i.right / cc.winSize.width * this.SysInfo.screenWidth;
      }
      p.default.showLog("custom ad style>>" + JSON.stringify(n));
      var a = qg.createCustomAd({
        posId: i.id,
        style: n
      });
      a.onError(function (t) {
        try {
          p.default.showLog("原生模板广告加载失败", JSON.stringify(t));
        } catch (e) {
          console.log("模版异常：#errMsg=" + e);
        }
      });
      a.onClose(function () {
        p.default.showLog("原生模板广告 onClose");
        a.destroy();
        a = null;
        i.customAdObj = null;
      });
      a.onLoad(function () {
        p.default.showLog("原生模板广告加载成功！");
        e._customAd = a;
        if (i.customAdObj) {
          i.customAdObj.destroy();
        }
        i.customAdObj = a;
        if (!e._isHide && o) {
          a.show().then(function () {
            if (i.hide_banner) {
              e.HideBanner();
            }
            p.default.showLog("原生模板广告展示完成！");
          }).catch(function (t) {
            p.default.showLog("原生模板广告展示失败", JSON.stringify(t));
          });
        } else {
          p.default.showLog("原生模板广告调用了隐藏或者当前不刷新广告，当前广告不显示！");
        }
      });
      if (i.refresh_time > 0) {
        this._refreshCustomAdTimerTask = setTimeout(function () {
          p.default.showLog("定时" + i.refresh_time + "秒刷新原生模版");
          e.showCustomAd(t);
        }, 1000 * i.refresh_time);
      }
    } else {
      p.default.showLog("当前平台不支持原生模版广告！");
    }
  };
  e.prototype.hideCustomAd = function () {
    this._isHide = true;
    clearTimeout(this._refreshCustomAdTimerTask);
    if (this._customAd) {
      this._customAd.hide();
    }
  };
  e.prototype.ShowInterstitialByConfigs = function (t) {
    p.default.showLog("ShowInterstitialByConfigs  index=" + t + " #configsLength=" + c.utils.config.vivoconfig.intersitialAdConfigs.length);
    if (t < c.utils.config.vivoconfig.intersitialAdConfigs.length) {
      var e = c.utils.config.vivoconfig.intersitialAdConfigs[t];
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
      }
    } else {
      _.default.EventAd(f.YwAdType.INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST_FAIL);
      p.default.showLog("插屏展示失败，所有广告类型都未请求到广告！");
    }
  };
  e.prototype._createMiniGameInsertAdByConfig = function (t) {
    var e = this;
    if (l.default.IsVIVO) {
      p.default.showLog("_createMiniGameInsertAdByIndex: index=" + t);
      if (c.utils.config.vivoconfig && t < c.utils.config.vivoconfig.intersitialAdConfigs.length) {
        var i = qg.createInterstitialAd({
          posId: c.utils.config.vivoconfig.intersitialAdConfigs[t].id
        });
        if (i) {
          p.default.showLog("注册默认插屏广告回调！");
          i.onError(function (e) {
            p.default.showLog("Vivo 默认插屏广告加载失败", e);
            _.default.EventAdWithObj(f.YwAdType.INTERSTITIAL, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id, e.code, e.msg));
          });
          _.default.EventAdWithObj(f.YwAdType.INTERSTITIAL, f.YwAdStatus.REQUEST, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id));
          i.show().then(function () {
            p.default.showLog("Vivo 默认插屏广告显示成功！  ");
            _.default.EventAd(f.YwAdType.INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST_SUCCESS);
            _.default.EventAdWithObj(f.YwAdType.INTERSTITIAL, f.YwAdStatus.SHOW_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id));
            if (c.utils.getConfigBoolValue("interstitial_show_hidden_banner")) {
              e.HideBanner();
            }
          }).catch(function (i) {
            p.default.showLog("Vivo 默认插屏广告展示失败", JSON.stringify(i));
            e.ShowInterstitialByConfigs(t + 1);
          });
        } else {
          _.default.EventAdWithObj(f.YwAdType.INTERSTITIAL, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id));
          p.default.showLog("Vivo 默认插屏广告创建失败！");
          this.ShowInterstitialByConfigs(t + 1);
        }
      } else {
        p.default.showLog("Vivo 插屏轮训超出长度!");
      }
    }
  };
  e.prototype._createNativeInsertAdByConfig = function (t) {
    var e = this;
    if (l.default.IsVIVO && (p.default.showLog("_createNativeInsertAdByConfig: #index=" + t), c.utils.config.vivoconfig && t < c.utils.config.vivoconfig.intersitialAdConfigs.length)) {
      var i = c.utils.config.vivoconfig.intersitialAdConfigs[t].nativeInsertAd;
      _.default.EventAdWithObj(f.YwAdType.NATIVE_INTERSTITIAL, f.YwAdStatus.REQUEST, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id));
      if (!i) {
        if (c.utils.config.vivoconfig.intersitialAdConfigs[t].id) {
          p.default.showLog("创建原生插屏广告。 posId:" + c.utils.config.vivoconfig.intersitialAdConfigs[t].id);
          if (i = qg.createNativeAd({
            posId: c.utils.config.vivoconfig.intersitialAdConfigs[t].id
          })) {
            c.utils.config.vivoconfig.intersitialAdConfigs[t].nativeInsertAd = i;
            i.onLoad(function (o) {
              _.default.EventAdWithObj(f.YwAdType.NATIVE_INTERSTITIAL, f.YwAdStatus.REQUEST_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id));
              if (o && o.adList && o.adList.length > 0) {
                p.default.showLog("原生插屏广告资源拉取成功！");
                p.default.showLog(JSON.stringify(o));
                var n = (o = JSON.parse(JSON.stringify(o))).adList[0];
                if (e._checkNativeInsertDataValid(n)) {
                  _.default.EventAd(f.YwAdType.INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST_SUCCESS);
                  _.default.EventAdWithObj(f.YwAdType.NATIVE_INTERSTITIAL, f.YwAdStatus.SHOW_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id));
                  return void e._showNativeInsert(i, n);
                }
                p.default.showLog("原生插屏广告资源不合法！");
                _.default.EventAdWithObj(f.YwAdType.NATIVE_INTERSTITIAL, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id));
              }
              p.default.showLog("原生插屏广告资源出错！");
              e.ShowInterstitialByConfigs(t + 1);
            });
            i.onError(function (t) {
              p.default.showLog("原生插屏广告异常！" + JSON.stringify(t));
            });
          }
        }
      }
      if (i) {
        i.load().then(function (t) {
          console.log("res", JSON.stringify(t));
        }).catch(function (i) {
          p.default.showLog("原生插屏广告资源拉取失败！" + i.code + i.msg);
          _.default.EventAdWithObj(f.YwAdType.NATIVE_INTERSTITIAL, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id, i.code, i.msg));
          e.ShowInterstitialByConfigs(t + 1);
        });
      } else {
        _.default.EventAdWithObj(f.YwAdType.NATIVE_INTERSTITIAL, f.YwAdStatus.REQUEST_FAIL, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id));
        p.default.showLog("创建原生插屏失败：#index=" + t);
        this.ShowInterstitialByConfigs(t + 1);
      }
    }
  };
  e.prototype._createNativeTemplateIntersitialAd = function (t) {
    var e = this;
    p.default.showLog("_createNativeTemplateIntersitialAd : #index=" + t);
    if (!this.canShowNativeTemplateAd()) {
      p.default.showLog("当前快应用版本不支持原生模版广告！");
      return void this.ShowInterstitialByConfigs(t + 1);
    }
    if (t < c.utils.config.vivoconfig.intersitialAdConfigs.length) {
      var i = {};
      var o = c.utils.config.vivoconfig.intersitialAdConfigs[t].width;
      var n = c.utils.config.vivoconfig.intersitialAdConfigs[t].height;
      i.top = (this.SysInfo.screenHeight - n) / 2;
      i.left = (this.SysInfo.screenWidth - o) / 2;
      p.default.showLog("#adWidth=" + o + " #adHeight=" + n + " custom ad style>>" + JSON.stringify(i));
      var a = qg.createCustomAd({
        adUnitId: c.utils.config.vivoconfig.intersitialAdConfigs[t].id,
        style: i
      });
      a.onLoad(function () {
        _.default.EventAdWithObj(f.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, f.YwAdStatus.REQUEST_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id));
        p.default.showLog("NativeTemplateIntersitialAd 广告加载成功");
        a.show().then(function () {
          p.default.showLog("NativeTemplateIntersitialAd show success");
          if (c.utils.getConfigBoolValue("interstitial_show_hidden_banner")) {
            e.HideBanner();
          }
          _.default.EventAd(f.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, f.YwAdStatus.AD_ID_REQUEST_SUCCESS);
          _.default.EventAdWithObj(f.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, f.YwAdStatus.SHOW_SUCCESS, new f.AdEventParameter(c.utils.config.vivoconfig.intersitialAdConfigs[t].id));
        }).catch(function (t) {
          p.default.showLog("NativeTemplateIntersitialAd show fail with:" + t.errCode + "," + t.errMsg);
        });
      });
      a.onError(function (i) {
        p.default.showLog("NativeTemplateIntersitialAd 广告异常：" + JSON.stringify(i));
        e.ShowInterstitialByConfigs(t + 1);
      });
    }
  };
  e.prototype.canShowNativeTemplateAd = function () {
    return qg.createCustomAd;
  };
  return a([v], e);
}(s.default);
exports.default = y;