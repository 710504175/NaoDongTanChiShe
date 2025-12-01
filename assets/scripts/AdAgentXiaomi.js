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
var d = require("./CompatibleTool");
var u = require("./YwLogUtils");
var h = cc._decorator;
var f = h.ccclass;
h.property;
var _ = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._bannerAd = null;
    e._insertAd = null;
    e._videoAd = null;
    e._nativeBannerAd = [];
    e._nativeInsertAd = [];
    e._nativeSingleAd = [];
    e.nativeBannerAd = null;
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
    e._isBannerShow = false;
    e._isInsertAdShow = false;
    e._isInsertAdLoaded = false;
    e._isVideoLoaded = false;
    e._isVideoShow = false;
    e.lastLastShowVideoTime = 0;
    e.showNum = 0;
    e.showInsertNum = 0;
    e._showBannerCallBack = null;
    e._isNativeBannerShow = false;
    e._nativeIsClose = false;
    e._showBannerTimerId = 0;
    e._delayShowBannerId = 0;
    e.canShowNativeBanner = true;
    e._curLocation = r.BannerLocation.None;
    e._isTimeRefresh = false;
    e._startBannerTimerTask = 0;
    e._showBannerCount = 0;
    e._nativeBannerInfo = null;
    e._curNativeBannerInfo = {};
    e._nativeInsertAdShowCount = 0;
    e._insertLastShowTime = 0;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "ServerConfig", {
    get: function () {
      if (l.default.IsXiaoMi) {
        return c.utils.Tool_XiaoMi.ServerConfig;
      } else {
        return null;
      }
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsXiaoMi) {
      c.utils.registerServerInitEvent(function () {
        t._initVideoAd();
      }, this);
    }
  };
  e.prototype._initVideoAd = function () {
    var t = this;
    if (!this._videoAd) {
      if (!c.utils.config.xiaomiConfig.videoId) {
        u.default.showLog("视频ID配置不正确！");
        return void (this._videoCallback && (this._videoCallback(false, "暂无视频广告!"), this._videoCallback = null));
      }
      var e = c.utils.config.xiaomiConfig.videoId.trim();
      u.default.showLog("video广告ID:" + e);
      this._videoAd = qg.createRewardedVideoAd({
        adUnitId: e
      });
      if (this._videoAd) {
        this._videoAd.onLoad(function () {
          u.default.showLog("激励视频加载成功!");
          t._isVideoLoaded = true;
        });
        this._videoAd.onError(function (e) {
          u.default.showLog("激励视频异常!error: errorMsg: " + e.errMsg + ", erroCode: " + e.errCode);
          t._isVideoLoaded = false;
        });
        this._videoAd.onClose(function (e) {
          t._isVideoShow = false;
          if (e && e.isEnded) {
            u.default.showLog("正常播放结束，可以下发游戏奖励");
            if (t._videoCallback) {
              t._videoCallback(true, "");
              t._videoCallback = null;
            }
          } else {
            u.default.showLog("播放中途退出，不下发游戏奖励");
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
      t = null;
    }
    if (e === undefined) {
      e = null;
    }
    if (i === undefined) {
      i = false;
    }
    if (l.default.IsXiaoMi) {
      if (!this.ServerConfig) {
        return void u.default.showLog("未请求到配置文件！");
      }
      if (c.utils.getConfigBoolValue("isTest")) {
        this.showNum++;
        return void (this.showNum % 2 == 0 ? (u.default.showLog("测试模式>> 顺序展示原生Banner广告！"), this._createNativeBannerAd(this._showNativeBanner)) : (u.default.showLog("测试模式>> 顺序展示默认Banner广告！"), this._createMiniGameBannerAd(t)));
      }
      if (!this.checkBannerAdShow()) {
        return void this.HideBanner();
      }
      this._showBannerCount++;
      var n = this._curLocation;
      this._curLocation = t;
      this._isTimeRefresh = i;
      if (n != t) {
        this.HideBanner(t);
      }
      var a = (new Date().getTime() - this._startBannerTimerTask) / 1000;
      var s = this.ServerConfig.banner_refresh_time;
      if (e && e.isRefresh) {
        i = true;
      } else if (s && s > 0 && a > s) {
        i = true;
      }
      if (-1 == this.getNativeBannerInfo().is_show_banner) {
        u.default.showLog("当前位置配置为不展示banner!");
        return void this.HideBanner(t);
      }
      if (!i && c.utils.getConfigBoolValue("nbclr") && this._curNativeBannerInfo.nativeBannerAd) {
        u.default.showLog("服务器配置定时器刷新数据 ");
        u.default.showLog("原生banner延迟显示" + this.getNativeBannerInfo().delay_show_time + "秒");
        clearTimeout(this._showBannerTimerId);
        clearTimeout(this._delayShowBannerId);
        this._delayShowBannerId = setTimeout(function () {
          o._showNativeBanner(o._curNativeBannerInfo.nativeBannerAd, o._curNativeBannerInfo.data);
        }, 1000 * this.getNativeBannerInfo().delay_show_time);
        u.default.showLog("开启定时刷新 >>>>>>>>>" + (s - a));
        return void (this._showBannerTimerId = setTimeout(function () {
          u.default.showLog("定时" + s + "秒调用showbanner");
          o.ShowBanner(o._curLocation, {}, true);
        }, 1000 * (s - a)));
      }
      this.canShowNativeBanner = true;
      this._nativeIsClose = false;
      clearTimeout(this._showBannerTimerId);
      clearTimeout(this._delayShowBannerId);
      u.default.showLog("清理定时器");
      if (this.ServerConfig) {
        u.default.showLog("banner 优先展示 >>>>" + this.ServerConfig.banner_first_ad);
        if (s && s > 0) {
          u.default.showLog("开启定时刷新 >>>>>>>>>" + s);
          this._showBannerTimerId = setTimeout(function () {
            u.default.showLog("定时" + s + "秒调用showbanner");
            o.ShowBanner(o._curLocation, {}, true);
          }, 1000 * s);
        }
        var r = this.ServerConfig.banner_close_count ? this.ServerConfig.banner_close_count : 0;
        if (r > 0 && c.utils.Tool_XiaoMi.bannerAdCloseCounts >= r) {
          return void u.default.showLog("banner 关闭次数达到" + r + "次,banner今日不再显示！");
        }
        if (this.ServerConfig.banner_first_ad) {
          if (this.ServerConfig.banner_first_ad.indexOf("native") > -1) {
            u.default.showLog("优先展示原生Banner广告!" + i + " <<<<");
            if (this._isTimeRefresh) {
              this._createNativeBannerAd(this._showNativeBanner);
            } else {
              u.default.showLog("原生banner延迟显示" + this.getNativeBannerInfo().delay_show_time + "秒");
              this._delayShowBannerId = setTimeout(function () {
                o._createNativeBannerAd(o._showNativeBanner);
              }, 1000 * this.getNativeBannerInfo().delay_show_time);
            }
          } else {
            u.default.showLog("优先展示小游戏Banner广告!");
            this._createMiniGameBannerAd(t);
          }
        } else {
          u.default.showLog("配置数据中没有 banner_first_ad 字段， banner广告不显示!");
        }
      } else {
        u.default.showLog("服务器配置数据未初始化!");
      }
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsXiaoMi) {
      clearTimeout(this._showBannerTimerId);
      clearTimeout(this._delayShowBannerId);
      this._isBannerShow = false;
      this._nativeIsClose = true;
      if (this._bannerAd) {
        u.default.showLog("隐藏小游戏Banner");
        this._bannerAd.hide();
      }
      this.canShowNativeBanner = false;
      if (this._nativeBannerNode) {
        u.default.showLog("隐藏原生Banner");
        this._nativeBannerNode.active = false;
      }
    }
  };
  e.prototype.getNativeBannerInfo = function () {
    if (this._nativeBannerInfo && this._nativeBannerInfo.location == this._curLocation) {
      return this._nativeBannerInfo;
    } else {
      return c.utils.config.xiaomiConfig.getNativeBannerInfo(this._curLocation);
    }
  };
  e.prototype._createMiniGameBannerAd = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsXiaoMi) {
      this._isBannerShow = true;
      if (c.utils.config.xiaomiConfig && c.utils.config.xiaomiConfig.bannerId) {
        if (this._bannerAd) {
          this._bannerAd.destroy();
        }
        var i = 0.5 * (c.utils.Tool_XiaoMi.SysInfo.screenWidth - 385);
        if (cc.winSize.height < cc.winSize.width) {
          i = 0.5 * c.utils.Tool_XiaoMi.SysInfo.screenWidth;
        }
        var o = {
          left: i,
          top: c.utils.Tool_XiaoMi.SysInfo.screenHeight - 58,
          width: 385
        };
        if (this.getNativeBannerInfo()._alignType === "top") {
          o.top = 0;
        }
        this._bannerAd = qg.createBannerAd({
          adUnitId: c.utils.config.xiaomiConfig.bannerId,
          style: o
        });
        u.default.showLog("createBannerAd:" + this._bannerAd);
        u.default.showLog("注册小游戏banner回调!");
        this._bannerAd.onError(function (t) {
          u.default.showLog("xiaomi 小游戏Banner广告出错: " + t.code + t.msg);
          if (-1 != e.getNativeBannerInfo().st_banner_show_back_up) {
            if (e._isBannerShow) {
              e._isBannerShow = false;
              if (e.ServerConfig.banner_first_ad.indexOf("default") > -1) {
                e._curPosIdIndexNativeBanner = 0;
                e._createNativeBannerAd(e._showNativeBanner.bind(e));
              }
            }
          } else {
            u.default.showLog("服务器配置不显示备用广告");
          }
        });
        this._bannerAd.onResize(function (t) {
          u.default.showLog("xiaomi 小游戏Banner显示成功！");
          if (e._nativeBannerNode) {
            e._nativeBannerNode.active = false;
          }
          if (e._showBannerCallBack) {
            e._showBannerCallBack();
          }
          e._showBannerCallBack = null;
          e._bannerAd.style.left = 0.5 * (c.utils.Tool_XiaoMi.SysInfo.screenWidth - t.width);
          if (e.getNativeBannerInfo()._alignType == "top") {
            e._bannerAd.style.top = 0;
          } else {
            e._bannerAd.style.top = c.utils.Tool_XiaoMi.SysInfo.screenHeight - t.height;
          }
        });
        this._bannerAd.onClose(function () {
          c.utils._bannerCloseTime = new Date().getTime();
          if (e._isNativeBannerShow) {
            e._isNativeBannerShow = false;
            u.default.showLog("xiaomi 小游戏Banner 广告隐藏,来自原生的显示，不增加隐藏次数，当前隐藏次数>" + c.utils.Tool_XiaoMi.bannerAdCloseCounts);
          } else {
            c.utils.Tool_XiaoMi.countBannerCloseCount();
            u.default.showLog("xiaomi 小游戏Banner 广告隐藏,当前隐藏次数>" + c.utils.Tool_XiaoMi.bannerAdCloseCounts);
          }
        });
        if (this._bannerAd) {
          this._bannerAd.show();
          u.default.showLog("xiaomi 小游戏Banner show");
        } else {
          u.default.showLog("xiaomi 小游戏Banner广告创建失败!");
          if (this.ServerConfig.indexOf("default") > -1) {
            this._curPosIdIndexNativeBanner = 0;
            this._createNativeBannerAd(this._showNativeBanner.bind(this));
          }
        }
      } else {
        u.default.showLog("xiaomi 小游戏Banner广告配置信息错误!");
        if (-1 == this.getNativeBannerInfo().st_banner_show_back_up) {
          return void u.default.showLog("服务器配置不显示备用广告");
        }
        if (this.ServerConfig.banner_first_ad.indexOf("default") > -1) {
          this._curPosIdIndexNativeBanner = 0;
          this._createNativeBannerAd(this._showNativeBanner.bind(this));
        }
      }
    }
  };
  e.prototype._createNativeBannerAd = function (t) {
    var e = this;
    if (l.default.IsXiaoMi) {
      var i = t;
      u.default.showLog("curPosIdIndexNativeBanner:" + this._curPosIdIndexNativeBanner);
      var o = this._nativeBannerAd[this._curPosIdIndexNativeBanner];
      if (!o) {
        if (c.utils.config.xiaomiConfig.nativeBannerIds && c.utils.config.xiaomiConfig.nativeBannerIds[this._curPosIdIndexNativeBanner]) {
          u.default.showLog("创建原生广告Banner。 posId:" + c.utils.config.xiaomiConfig.nativeBannerIds[this._curPosIdIndexNativeBanner]);
          if (o = qg.createNativeAd({
            adUnitId: c.utils.config.xiaomiConfig.nativeBannerIds[this._curPosIdIndexNativeBanner]
          })) {
            this._nativeBannerAd.push(o);
            o.onLoad(function (t) {
              if (e._nativeIsClose) {
                u.default.showLog("隐藏了BANNER，不做任何处理！");
              } else {
                if (t && t.adList && t.adList.length > 0) {
                  e._startBannerTimerTask = new Date().getTime();
                  u.default.showLog("原生Banner广告资源拉取成功！");
                  u.default.showLog(JSON.stringify(t));
                  var n = (t = JSON.parse(JSON.stringify(t))).adList[0];
                  if (e._checkNativeDataValid(n) || e.getNativeBannerInfo().show_st_banner) {
                    return void (e.canShowNativeBanner ? (e._curPosIdIndexNativeBanner = 0, e._showNativeBanner(o, n), e._curNativeBannerInfo.nativeBannerAd = o, e._curNativeBannerInfo.data = n, e._bannerAd && (e._isNativeBannerShow = true, u.default.showLog("隐藏小游戏Banner"), e._bannerAd.hide())) : u.default.showLog("已经隐藏banner不可重复展示"));
                  }
                }
                u.default.showLog("原生Banner广告资源出错！");
                e._curPosIdIndexNativeBanner++;
                if (e._curPosIdIndexNativeBanner < c.utils.config.xiaomiConfig.nativeBannerIds.length) {
                  e._createNativeBannerAd(i);
                } else {
                  e._curPosIdIndexNativeBanner = 0;
                  u.default.showLog("原生广告条遍历完毕，无法展示！");
                  if (-1 == e.getNativeBannerInfo().st_banner_show_back_up) {
                    return void u.default.showLog(">>>>>服务器配置不显示备用广告！");
                  }
                  if (e.ServerConfig.banner_first_ad.indexOf("native") > -1) {
                    u.default.showLog("开始展示小游戏广告条！");
                    e._createMiniGameBannerAd();
                  }
                }
              }
            });
            o.onError(function (t) {
              if (e._nativeIsClose) {
                u.default.showLog("隐藏了BANNER，不做任何处理！");
              } else {
                u.default.showLog("原生Banner广告资源拉取失败！" + t.code + t.msg);
                e._curPosIdIndexNativeBanner++;
                if (e._curPosIdIndexNativeBanner < c.utils.config.xiaomiConfig.nativeBannerIds.length) {
                  e._createNativeBannerAd(i);
                } else {
                  e._curPosIdIndexNativeBanner = 0;
                  u.default.showLog("原生广告条遍历完毕，无法展示！");
                  if (-1 == e.getNativeBannerInfo().st_banner_show_back_up) {
                    return void u.default.showLog(">>>>>服务器配置不显示备用广告！");
                  }
                  if (e.ServerConfig.banner_first_ad.indexOf("native") > -1) {
                    u.default.showLog("开始展示小游戏广告条！");
                    e._createMiniGameBannerAd();
                  } else if (c.utils.isShowRecommondGamesBanner()) {
                    clearTimeout(e._showBannerTimerId);
                    c.utils.showRecommendGamesBanner();
                    return void u.default.showLog("小游戏、原生广告条都无法展示，展示自定义banner");
                  }
                }
              }
            });
          }
        }
      }
      if (o) {
        u.default.showLog("nativeBannerAd reLoad>>");
        o.load();
      } else {
        this._curPosIdIndexNativeBanner++;
        if (c.utils.config.xiaomiConfig.nativeBannerIds && this._curPosIdIndexNativeBanner < c.utils.config.xiaomiConfig.nativeBannerIds.length) {
          this._createNativeBannerAd(i);
        } else {
          this._curPosIdIndexNativeBanner = 0;
          u.default.showLog("原生广告条遍历完毕，无法展示！");
          if (-1 == this.getNativeBannerInfo().st_banner_show_back_up) {
            return void u.default.showLog(">>>>>服务器配置不显示备用广告！");
          }
          if (this.ServerConfig.banner_first_ad.indexOf("native") > -1) {
            u.default.showLog("开始展示小游戏广告条！");
            this._createMiniGameBannerAd();
          } else if (c.utils.isShowRecommondGamesBanner()) {
            clearTimeout(this._showBannerTimerId);
            c.utils.showRecommendGamesBanner();
            return void u.default.showLog("小游戏、原生广告条都无法展示，展示自定义banner");
          }
        }
      }
    }
  };
  e.prototype.ShowVideo = function (t) {
    if (l.default.IsXiaoMi) {
      this._videoCallback = t;
      if (this._videoAd) {
        this._videoAd.show();
      } else {
        if (this._videoCallback) {
          this._videoCallback(false, "暂无视频广告!");
          this._videoCallback = null;
        }
        this._initVideoAd();
      }
    }
  };
  e.prototype.ShowInterstitial = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsXiaoMi) {
      if (!this.checkInsertAdShow()) {
        return;
      }
      var e = 0;
      if (this.ServerConfig && this.ServerConfig.interstitial_delay_show_time) {
        e = this.ServerConfig.interstitial_delay_show_time;
      }
      u.default.showLog("插屏广告延时展示！ delayTime:" + e + "秒");
      if (c.utils.getConfigBoolValue("isTest")) {
        this.showInsertNum++;
        return void (this.showInsertNum % 2 == 0 ? (u.default.showLog("测试模式>> 顺序展示原生插屏广告！"), this.nativeInserAdDelayCall()) : this._createMiniGameInsertAd());
      }
      if (this.ServerConfig) {
        if (t && t == r.BannerLocation.Pause) {
          if (this.ServerConfig.interstitial_first_ad == "native") {
            u.default.showLog("暂停界面不延时展示！");
            u.default.showLog("优先展示原生插屏广告!");
            this.nativeInserAdDelayCall();
          } else {
            u.default.showLog("优先展示小游戏插屏广告!");
            this._createMiniGameInsertAd();
          }
        } else if (this.ServerConfig.interstitial_first_ad == "native") {
          u.default.showLog("优先展示原生插屏广告!");
          c.utils.delayCall(this.nativeInserAdDelayCall.bind(this), e);
        } else {
          u.default.showLog("优先展示小游戏插屏广告!");
          c.utils.delayCall(this._createMiniGameInsertAd.bind(this), e);
        }
      } else {
        u.default.showLog("服务器配置数据未初始化!");
      }
    }
  };
  e.prototype._createMiniGameInsertAd = function () {
    var t = this;
    this._isInsertShow = true;
    this._insertAd = qg.createInterstitialAd({
      adUnitId: c.utils.config.xiaomiConfig.insertId.trim()
    });
    if (this._insertAd) {
      this._insertAd.onLoad(function () {
        u.default.showLog("插屏广告加载成功");
        if (t._isInsertShow) {
          t._insertAd.show().then(function () {
            u.default.showLog("插屏广告展示成功!");
            t._insertLastShowTime = new Date().getTime();
          }).catch(function (t) {
            u.default.showLog("插屏广告展示失败!, err=" + JSON.stringify(t));
          });
        }
      });
      this._insertAd.onError(function (e) {
        u.default.showLog("插屏广告监听异常!, err=" + JSON.stringify(e));
        if (t._isInsertShow && t.ServerConfig.interstitial_first_ad == "default") {
          t._isInsertShow = false;
          u.default.showLog("开始显示原生插屏广告!");
          t._curPosIdIndexNativeInser = 0;
          c.utils.delayCall(t.nativeInserAdDelayCall.bind(t), t.ServerConfig.interstitial_delay_show_time || 0);
        }
      });
    } else {
      u.default.showLog("插屏广告未初始化!");
    }
  };
  e.prototype.nativeInserAdDelayCall = function () {
    u.default.showLog("原生插屏广告: 当前点击次数=" + c.utils.Tool_XiaoMi.NativeInsertAdClickTimes + "; 点击次数限制=" + this.ServerConfig.intersititia_click_count + "; 展示次数间隔=" + this.ServerConfig.intersititial_interval_time + "; 展示累计=" + this._nativeInsertAdShowCount);
    if (c.utils.Tool_XiaoMi.NativeInsertAdClickTimes >= (this.ServerConfig.intersititia_click_count || 0)) {
      if (this._nativeInsertAdShowCount >= (this.ServerConfig.intersititia_show_interval || 0)) {
        this._createNativeInsertAd(this._showNativeInsert);
      } else {
        this._nativeInsertAdShowCount++;
      }
    } else {
      this._createNativeInsertAd(this._showNativeInsert);
    }
  };
  e.prototype._createNativeInsertAd = function (t) {
    var e = this;
    if (l.default.IsXiaoMi) {
      var i = t;
      u.default.showLog("curPosIdIndexNativeInsert:" + this._curPosIdIndexNativeInser);
      if (c.utils.config.xiaomiConfig.nativeInsertIds && c.utils.config.xiaomiConfig.nativeInsertIds[this._curPosIdIndexNativeInser]) {
        u.default.showLog("创建原生插屏广告。 posId:" + c.utils.config.xiaomiConfig.nativeInsertIds[this._curPosIdIndexNativeInser]);
        var o = qg.createNativeAd({
          adUnitId: c.utils.config.xiaomiConfig.nativeInsertIds[this._curPosIdIndexNativeInser]
        });
        if (o) {
          o.onLoad(function (t) {
            if (t && t.adList && t.adList.length > 0) {
              u.default.showLog("原生插屏广告资源拉取成功！");
              u.default.showLog(JSON.stringify(t));
              var n = (t = JSON.parse(JSON.stringify(t))).adList[0];
              if (e._checkNativeInsertDataValid(n)) {
                e._curPosIdIndexNativeInser = 0;
                return void e._showNativeInsert(o, n);
              }
              u.default.showLog("原生插屏广告资源不合法！");
            }
            u.default.showLog("原生插屏广告资源出错！");
            e._curPosIdIndexNativeInser++;
            if (e._curPosIdIndexNativeInser < c.utils.config.xiaomiConfig.nativeInsertIds.length) {
              e._createNativeInsertAd(i);
            } else {
              e._curPosIdIndexNativeInser = 0;
              u.default.showLog("原生插屏广告遍历完毕，无法展示！");
              if (e.ServerConfig.interstitial_first_ad == "native") {
                u.default.showLog("开始展示小游戏插屏广告!");
                e._createMiniGameInsertAd();
              }
            }
          });
          o.onError(function (t) {
            u.default.showLog("原生插屏广告创建失败！" + JSON.stringify(t));
          });
          var n = o.load();
          if (n) {
            n.then(function (t) {
              console.log("res", JSON.stringify(t));
            }).catch(function (t) {
              u.default.showLog("原生插屏广告资源拉取失败！" + JSON.stringify(t));
              e._curPosIdIndexNativeInser++;
              if (e._curPosIdIndexNativeInser < c.utils.config.xiaomiConfig.nativeInsertIds.length) {
                e._createNativeInsertAd(i);
              } else {
                e._curPosIdIndexNativeInser = 0;
                u.default.showLog("原生插屏广告遍历完毕，无法展示！");
                if (e.ServerConfig.interstitial_first_ad == "native") {
                  u.default.showLog("开始展示小游戏插屏广告!");
                  e._createMiniGameInsertAd();
                }
              }
            });
          }
        } else {
          this._curPosIdIndexNativeInser++;
          if (c.utils.config.xiaomiConfig.nativeInsertIds && this._curPosIdIndexNativeInser < c.utils.config.xiaomiConfig.nativeInsertIds.length) {
            this._createNativeInsertAd(i);
          } else {
            this._curPosIdIndexNativeInser = 0;
            u.default.showLog("原生插屏广告遍历完毕，无法展示！");
            if (this.ServerConfig.interstitial_first_ad == "native") {
              u.default.showLog("开始展示小游戏插屏广告!");
              this._createMiniGameInsertAd();
            }
          }
        }
      }
    }
  };
  e.prototype._showNativeInsert = function (t, e) {
    if (l.default.IsXiaoMi && e) {
      u.default.showLog("显示原生插屏");
      if (!cc.isValid(this._nativeInsertNode) || !this._nativeInsertNode && c.utils.config.otherconfig.nativeInsert) {
        u.default.showLog("创建原生插屏广告位");
        this._nativeInsertNode = cc.instantiate(c.utils.config.otherconfig.nativeInsert);
        this._nativeInsertNode.position = d.default.position(cc.winSize.width / 2, cc.winSize.height / 2);
        cc.director.getScene().addChild(this._nativeInsertNode, 9999);
      }
      if (this._nativeInsertNode) {
        var i = this._nativeInsertNode.getComponent("YZ_NativeInsert");
        if (i) {
          this._nativeInsertAdShowCount = 0;
          this._insertLastShowTime = new Date().getTime();
          i.init(t, e);
        } else {
          u.default.showLog("NativeInsert组件不存在!");
        }
      } else {
        u.default.showLog("原生广告插屏位没有创建！");
      }
      if (c.utils.getConfigBoolValue("interstitial_show_hidden_banner")) {
        u.default.showLog("原生广告插屏展示后隐藏Banner！");
        this.HideBanner();
      }
    }
  };
  e.prototype._showNativeBanner = function (t, e) {
    if (l.default.IsXiaoMi && e) {
      if (cc.isValid(this._nativeBannerNode) && this._nativeBannerNode) {
        this._nativeBannerNode.destroy();
      }
      this._nativeBannerNode = cc.instantiate(c.utils.config.otherconfig.nativeBanner);
      this._nativeBannerNode.position = d.default.position(cc.winSize.width / 2, this._nativeBannerNode.height * this._nativeBannerNode.scaleY / 2);
      cc.director.getScene().addChild(this._nativeBannerNode, 1000);
      if (this._nativeBannerNode) {
        this._nativeBannerNode.active = true;
        var i = this._nativeBannerNode.getComponent("YZ_NativeBanner");
        if (i) {
          i.init(t, e, this.getNativeBannerInfo());
        } else {
          u.default.showLog("NativeBanner组件不存在!");
        }
        if (this._showBannerCallBack) {
          this._showBannerCallBack();
        }
        this._showBannerCallBack = null;
      } else {
        u.default.showLog("原生广告banner位没有创建！");
      }
    }
  };
  e.prototype.checkInsertAdShow = function () {
    var t = this.ServerConfig.intersititial_interval_time ? this.ServerConfig.intersititial_interval_time : 30;
    var e = (new Date().getTime() - this._insertLastShowTime) / 1000;
    u.default.showLog("xiaomi服务器插屏间隔显示时间为：" + t + "秒！");
    u.default.showLog("xiaomi插屏当前广告间隔时间：" + e + "秒！");
    return !(t > 0 && e < t && (u.default.showLog("xiaomi插屏广告显示的间隔少于" + t + "秒。插屏不显示"), 1));
  };
  e.prototype.checkBannerAdShow = function () {
    var t = this.ServerConfig.hide_banner_interval_show_time ? this.ServerConfig.hide_banner_interval_show_time : 0;
    var e = (new Date().getTime() - c.utils._bannerCloseTime) / 1000;
    u.default.showLog("xiaomi服务器Banner关闭后间隔显示时间为：" + t + "秒！");
    u.default.showLog("xiaomi-Banner关闭后当前广告间隔时间：" + e + "秒！");
    return !(t > 0 && e < t && (u.default.showLog("xiaomi-Banner关闭后显示的间隔少于" + t + "秒。Banner不显示"), 1));
  };
  e.prototype._checkNativeInsertDataValid = function (t) {
    return !!t && t.title && (t.iconUrlList && t.iconUrlList.length > 0 || t.imgUrlList && t.imgUrlList.length > 0);
  };
  e.prototype._checkNativeDataValid = function (t) {
    return !!t && t.imgUrlList && t.imgUrlList.length;
  };
  return a([f], e);
}(s.default);
exports.default = _;