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
var u = require("./YouWanAnalytics");
var h = require("./EventAdInfo");
var f = require("./YwLogUtils");
var _ = cc._decorator;
var p = _.ccclass;
_.property;
var g = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.wechat = wx;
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
    e.isFirstShowInsertAd = true;
    e._customAdObjs = [];
    e._nativeCustomAdObjs = [];
    e.nativeBannerWidth = 325;
    e.nativeBannerHeight = 90;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "sysInfo", {
    get: function () {
      if (this._sysInfo) {
        return this._sysInfo;
      } else {
        this._sysInfo = c.utils.wechatTool.getSystemInfo();
        return this._sysInfo;
      }
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsWechat) {
      c.utils.registerServerInitEvent(function () {
        t._initVideoAd();
        if (c.utils.checkConfigHasKey("game_time_report")) {
          c.utils.scheduleOnce(function () {
            c.utils.wechatTool.reportAttributedEvent(r.AttributedType.GameAddiction, r.AttributedKey.GameAddiction, r.AttributedValue.GameTimeAction);
          }, c.utils.getConfigFloatValue("game_time_report"));
        }
      }, this);
    }
  };
  e.prototype._initVideoAd = function () {
    if (l.default.IsWechat) {
      if (!c.utils.wechatTool.isOverMinVersion("2.0.4")) {
        return void f.default.showLog("当前版本不支持视频广告!");
      }
      if (!this._videoAd) {
        f.default.showLog("初始化视频!");
        if (!c.utils.config.wechatconfig.videoId) {
          return void f.default.showLog("视频ID配置错误!");
        }
        f.default.showLog("视频广告ID:", c.utils.config.wechatconfig.videoId.trim());
        this._videoAd = wx.createRewardedVideoAd({
          adUnitId: c.utils.config.wechatconfig.videoId
        });
        var t = this;
        if (this._videoAd) {
          f.default.showLog("初始化注册视频回调!");
          this._videoAd.onLoad(function () {
            f.default.showLog("激励视频加载成功");
            u.default.EventAdWithObj(h.YwAdType.REWARD_VIDEO, h.YwAdStatus.REQUEST_SUCCESS, new h.AdEventParameter(c.utils.config.wechatconfig.videoId));
          }.bind(this));
          this._videoAd.onError(function (t) {
            f.default.showLog("激励视频加载失败!", t.code, t.msg);
            u.default.EventAdWithObj(h.YwAdType.REWARD_VIDEO, h.YwAdStatus.REQUEST_FAIL, new h.AdEventParameter(c.utils.config.wechatconfig.videoId, t.code, t.msg));
          }.bind(this));
          this._videoAd.onClose(function (e) {
            if (e && e.isEnded || e === undefined) {
              f.default.showLog("激励视频广告完成，发放奖励");
              if (t._videoCallback) {
                t._videoCallback(true, "");
                t._videoCallback = null;
              }
              u.default.EventAdWithObj(h.YwAdType.REWARD_VIDEO, h.YwAdStatus.REWARD_SUCCESS, new h.AdEventParameter(c.utils.config.wechatconfig.videoId));
            } else {
              u.default.EventAdWithObj(h.YwAdType.REWARD_VIDEO, h.YwAdStatus.REWARD_FAIL, new h.AdEventParameter(c.utils.config.wechatconfig.videoId));
              f.default.showLog("激励视频广告取消关闭，不发放奖励");
              if (t._videoCallback) {
                t._videoCallback(false, "观看完视频才能获得奖励!");
                t._videoCallback = null;
              }
            }
          }.bind(this));
        } else {
          f.default.showLog("激励视频初始化失败!");
        }
      }
    }
  };
  e.prototype.createCustomADBanner = function (t, e) {
    if (t === undefined) {
      t = r.BannerLocation.Game;
    }
    if (e === undefined) {
      e = null;
    }
  };
  e.prototype.ShowBanner = function (t, e) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    if (l.default.IsWechat) {
      if (!c.utils.wechatTool.isOverMinVersion("2.0.4")) {
        return void f.default.showLog("当前版本不支持Banner广告!");
      }
      u.default.EventAd(h.YwAdType.BANNER, h.YwAdStatus.AD_ID_REQUEST);
      var i = t;
      this.ShowBannerByConfigs(0);
      var o = 18;
      if (c.utils.checkConfigHasKey("banner_refresh_time")) {
        o = c.utils.getConfigFloatValue("banner_refresh_time");
      }
      clearInterval(this._showBannerTimerId);
      this._showBannerTimerId = setInterval(function () {
        f.default.showLog("定时刷新Banner广告！location:" + i + " 间隔时间:" + o);
        this.ShowBannerByConfigs(0);
      }.bind(this), 1000 * o);
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    f.default.showLog("隐藏Banner广告条");
    clearInterval(this._showBannerTimerId);
    for (var e = 0; e < c.utils.config.wechatconfig.bannerAdConfigs.length; e++) {
      var i = c.utils.config.wechatconfig.bannerAdConfigs[e];
      i.isHide = true;
      switch (i.type) {
        case "default":
          if (i.defaultBanner) {
            i.defaultBanner.hide();
          }
          break;
        case "native":
          if (i.nativeBanner) {
            i.nativeBanner.hide();
          }
      }
    }
  };
  e.prototype.HideDefaultBanner = function () {
    f.default.showLog("隐藏默认Banner广告");
    for (var t = 0; t < c.utils.config.wechatconfig.bannerAdConfigs.length; t++) {
      var e = c.utils.config.wechatconfig.bannerAdConfigs[t];
      if (e.type == "default" && e.defaultBanner) {
        e.defaultBanner.hide();
      }
    }
  };
  e.prototype.HideNativeBanner = function () {
    f.default.showLog("隐藏原生Banner广告");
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
    if (l.default.IsWechat) {
      if (!c.utils.wechatTool.isOverMinVersion("2.6.0")) {
        return void f.default.showLog("当前版本不支持插屏广告!");
      }
      u.default.EventAd(h.YwAdType.INTERSTITIAL, h.YwAdStatus.AD_ID_REQUEST);
      var i = 0;
      if (c.utils.checkConfigHasKey("interstitial_delay_show_time")) {
        i = c.utils.getConfigFloatValue("interstitial_delay_show_time");
      }
      f.default.showLog("插屏广告延时展示！ delayTime:" + i + "秒");
      setTimeout(function () {
        e.ShowInterstitialByConfigs(0);
      }, 1000 * i);
    }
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
      f.default.showLog("互推插屏展示失败！");
    }
  };
  e.prototype.canShowBoxInsertAd = function () {
    var t = c.utils.getRecommondGameList();
    return !!(t && t.length > 0);
  };
  e.prototype.ShowVideo = function (t) {
    if (l.default.IsWechat) {
      this._videoCallback = t;
      u.default.EventAd(h.YwAdType.REWARD_VIDEO, h.YwAdStatus.AD_ID_REQUEST);
      if (this.checkRewardInsertIsShow() && c.utils.checkConfigHasKey("reward_first_ad") && c.utils.getConfigStringValue("reward_first_ad") != "video") {
        f.default.showLog("<<<服务器默认优先展示激励插屏>>>");
        return void this.showRewardInsert();
      }
      if (!c.utils.wechatTool.isOverMinVersion("2.0.4")) {
        f.default.showLog("当前版本不支持视频广告!");
        return void (this._videoCallback && this._videoCallback(false, "暂无视频广告!"));
      }
      if (this._videoAd) {
        this._videoAd.show().then(function () {
          u.default.EventAdWithObj(h.YwAdType.REWARD_VIDEO, h.YwAdStatus.SHOW_SUCCESS, new h.AdEventParameter(c.utils.config.wechatconfig.videoId));
          f.default.showLog("视频显示成功！");
          cc.game.emit(r.default.YZ_AD_MESSAGE, {
            type: h.YwAdType.REWARD_VIDEO,
            status: h.YwAdStatus.SHOW_SUCCESS
          });
        }.bind(this)).catch(function () {
          u.default.EventAdWithObj(h.YwAdType.REWARD_VIDEO, h.YwAdStatus.SHOW_FAIL, new h.AdEventParameter(c.utils.config.wechatconfig.videoId));
          f.default.showLog("视频未加载！");
          this._videoAd.load();
          u.default.EventAdWithObj(h.YwAdType.REWARD_VIDEO, h.YwAdStatus.REQUEST, new h.AdEventParameter(c.utils.config.wechatconfig.videoId));
          if (this._videoCallback) {
            this._videoCallback(false, "暂无视频广告!");
          }
        }.bind(this));
      } else {
        u.default.EventAdWithObj(h.YwAdType.REWARD_VIDEO, h.YwAdStatus.SHOW_FAIL, new h.AdEventParameter(c.utils.config.wechatconfig.videoId, -1, "未初始化"));
        f.default.showLog("视频未初始化!");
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
        f.default.showLog("激励插屏显示环境验证通过！");
        return true;
      } else {
        cc.warn("is_reward_intersititia 参数为false，激励插屏组件不显示！");
        return false;
      }
    } else {
      f.default.showLog("当前平台不支持小程序跳转！");
      return false;
    }
  };
  e.prototype.showRewardInsert = function () {
    f.default.showLog("show reward");
    if (!this.checkRewardInsertIsShow()) {
      if (c.utils.adManager.videoCallBack) {
        c.utils.adManager.videoCallBack(false, "暂无视频广告！");
      }
      return void (c.utils.adManager.videoCallBack = null);
    }
    if (!(cc.isValid(this._rewardInsertNode) && this._rewardInsertNode || !c.utils.config.otherconfig.rewardInsert)) {
      f.default.showLog("创建激励插屏广告");
      this._rewardInsertNode = cc.instantiate(c.utils.config.otherconfig.rewardInsert);
      this._rewardInsertNode.position = d.default.position(cc.winSize.width / 2, cc.winSize.height / 2);
      cc.director.getScene().addChild(this._rewardInsertNode, 9999);
    }
    if (this._rewardInsertNode) {
      var t = this._rewardInsertNode.getComponent("RewardInsert");
      if (t) {
        t.isShow = false;
        f.default.showLog("显示激励插屏组件！");
      } else {
        f.default.showLog("RewardInsert组件不存在!");
      }
    } else {
      f.default.showLog("激励插屏没有创建！");
    }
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
  e.prototype.ShowCloseBtnBanner = function (t, e) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (l.default.IsWechat) {
      if (c.utils.wechatTool && !c.utils.wechatTool.isOverMinVersion("2.0.4")) {
        return void f.default.showLog("当前版本不支持Banner广告!");
      }
      if (!c.utils.getConfigBoolValue("isMoveBtn")) {
        return void f.default.showLog("服务器没有开启移动按钮，不显示广告！");
      }
      if (c.utils.configIsNotNull()) {
        if (l.default.IsWechat) {
          var i = t;
          if (this._oldBannerLocation != i && this._curBannerAd) {
            this._curBannerAd.destroy();
            this._oldBannerLocation = i;
          }
          var o = wx.createBannerAd({
            style: {
              left: 0,
              width: 300,
              top: 0
            }
          });
          if (o) {
            o.onError(function (t) {
              f.default.showLog("广告条加载失败! ", JSON.stringify(t));
              if (o) {
                o.destroy();
              }
            });
            var n = this;
            o.onLoad(function () {
              o.show().then(function () {
                var t = n._curBannerAd;
                if (t) {
                  t.destroy();
                }
                n._curBannerAd = o;
                var i = e.closeBtn;
                if (i) {
                  var a = cc.winSize.height;
                  var s = n.getBannerAdHeight();
                  f.default.showLog("utils - adY:", s);
                  if (s > 0) {
                    i.y = -(a / 2 - s) + i.height;
                    f.default.showLog("btnClose.y", i.y);
                  }
                  f.default.showLog("关闭按钮---Banner广告显示成功!");
                }
              }).catch(function (t) {
                f.default.showLog("Banner广告出错", JSON.stringify(t));
                if (o) {
                  o.destroy();
                }
              });
            });
            o.onResize(function (t) {
              o.style.width = 0.6 * c.utils.wechatTool.getSystemInfo().screenWidth;
              o.style.left = 0.5 * (c.utils.wechatTool.getSystemInfo().screenWidth - t.width);
              o.style.top = c.utils.wechatTool.getSystemInfo().screenHeight - t.height;
            });
          } else {
            f.default.showLog("广告条创建失败!");
          }
        }
      } else {
        f.default.showLog("服务器配置数据未初始化!");
      }
    }
  };
  e.prototype.canShowCrossWidget6 = function () {
    if (l.default.IsWechat) {
      return !!c.utils.isSupportnavigateToMiniGame() || (cc.warn("当前平台不支持游戏内跳转，6元素交叉推广组件不显示！"), false);
    }
  };
  e.prototype.showCrossWidget6 = function () {
    if (this.canShowCrossWidget6()) {
      if (c.utils.config.otherconfig.crossWidget6) {
        return cc.instantiate(c.utils.config.otherconfig.crossWidget6);
      }
      f.default.showLog("未找到预制体 CrossWidget6, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  e.prototype.showStatementAds = function () {
    var t = {
      type: 0,
      node: null
    };
    var e = null;
    this.ShowInterstitial();
    if (c.utils.canShowCrossWidget6()) {
      f.default.showLog("服务器配置显示6个互推组件");
      e = this.showCrossWidget6();
      t.type = 1;
      t.node = e;
      return t;
    } else {
      return t;
    }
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
    if (c.utils.wechatTool.isOverMinVersion("2.11.1")) {
      if (c.utils.configIsNotNull()) {
        if (c.utils.config.wechatconfig.bannerBoxId) {
          var e;
          var i = 0;
          e = t.top ? t.top / cc.winSize.height * this.sysInfo.screenHeight : this.sysInfo.screenHeight - 112 - t.bottom / cc.winSize.height * this.sysInfo.screenHeight;
          if (t.left) {
            i = t.left / cc.winSize.width * this.sysInfo.screenWidth;
          } else if (t.right) {
            i = this.sysInfo.screenWidth - 70 - t.right / cc.winSize.width * this.sysInfo.screenWidth;
          }
          var o = wx.createCustomAd({
            adUnitId: c.utils.config.wechatconfig.bannerBoxId,
            adIntervals: 30,
            style: {
              left: i,
              top: e
            }
          });
          o.onError(function (e) {
            f.default.showLog("原生广告异常！>>>>> #code=" + e.errCode + " #msg=" + e.errMsg);
            if (t.onError) {
              f.default.showLog("执行微信原生广告异常回调！");
              t.onError();
            }
          });
          o.onLoad(function () {
            f.default.showLog("微信原生广告加载成功！");
            o.show().then(function () {
              if (t.onSuccess) {
                f.default.showLog("执行微信原生广告显示成功回调！");
                t.onSuccess();
              }
              f.default.showLog("微信原生广告显示成功！");
            }).catch(function () {
              f.default.showLog("微信原生广告显示失败！");
            });
          });
          this._customAdObjs.push(o);
        } else {
          f.default.showLog("原生广告ID不存在");
        }
      } else {
        f.default.showLog("组件未初始化！");
      }
    } else {
      f.default.showLog("当前版本不支持原生广告!");
    }
  };
  e.prototype.showCustomAd = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (c.utils.wechatTool.isOverMinVersion("2.11.1")) {
      u.default.EventAd(h.YwAdType.NATIVE_TEMPLATE, h.YwAdStatus.AD_ID_REQUEST);
      if (c.utils.configIsNotNull()) {
        if (c.utils.config.wechatconfig.customAdInfos.length < 1) {
          f.default.showLog("原生广告配置不存在");
        } else {
          var e = c.utils.config.wechatconfig.getCustomAdInfoInfo(t.location);
          if (e) {
            var i = 0;
            var o = 0;
            if (e.is_center == "false") {
              i = e.top > -1 ? e.top / cc.winSize.height * this.sysInfo.screenHeight : this.sysInfo.screenHeight - e.height - e.bottom / cc.winSize.height * this.sysInfo.screenHeight;
              o = e.left > -1 ? e.left / cc.winSize.width * this.sysInfo.screenWidth : this.sysInfo.screenWidth - e.width - e.right / cc.winSize.width * this.sysInfo.screenWidth;
            } else if (e.is_center == "updown") {
              c.utils.showLog("原生模版上下居中对齐！");
              o = e.left > -1 ? e.left / cc.winSize.width * this.sysInfo.screenWidth : this.sysInfo.screenWidth - e.width - e.right / cc.winSize.width * this.sysInfo.screenWidth;
              i = (this.sysInfo.screenHeight - e.height) / 2;
            } else if (e.is_center == "about") {
              c.utils.showLog("原生模版左右居中对齐！");
              o = (this.sysInfo.screenWidth - e.width) / 2;
              i = e.top > -1 ? e.top / cc.winSize.height * this.sysInfo.screenHeight : this.sysInfo.screenHeight - e.height - e.bottom / cc.winSize.height * this.sysInfo.screenHeight;
            } else {
              f.default.showLog("原生模版上下左右居中对齐！");
              o = (this.sysInfo.screenWidth - e.width) / 2;
              i = (this.sysInfo.screenHeight - e.height) / 2;
            }
            u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE, h.YwAdStatus.REQUEST, new h.AdEventParameter(e.id));
            var n = wx.createCustomAd({
              adUnitId: e.id,
              adIntervals: e.refresh_time,
              style: {
                left: o,
                top: i,
                width: e.width
              }
            });
            n.location = t.location;
            f.default.showLog("customAd style left=" + o + ",top=" + i + ";  screenWidth=" + this.sysInfo.screenWidth + ", screenHeight=" + this.sysInfo.screenHeight);
            n.onError(function (i) {
              u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE, h.YwAdStatus.REQUEST_FAIL, new h.AdEventParameter(e.id, i.errCode, i.errMsg));
              f.default.showLog("原生广告异常！>>>>> #code=" + i.errCode + " #msg=" + i.errMsg);
              if (t.onError) {
                f.default.showLog("执行微信原生广告异常回调！");
                t.onError();
              }
            });
            n.onLoad(function () {
              u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE, h.YwAdStatus.REQUEST_SUCCESS, new h.AdEventParameter(e.id));
              f.default.showLog("微信原生广告加载成功！");
              n.show().then(function () {
                u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE, h.YwAdStatus.SHOW_SUCCESS, new h.AdEventParameter(e.id));
                if (t.onSuccess) {
                  f.default.showLog("执行微信原生广告显示成功回调！");
                  t.onSuccess();
                }
                f.default.showLog("微信原生广告显示成功！");
              }).catch(function () {
                u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE, h.YwAdStatus.SHOW_FAIL, new h.AdEventParameter(e.id));
                f.default.showLog("微信原生广告显示失败！");
              });
            });
            this._customAdObjs.push(n);
          } else {
            f.default.showLog("当前位置未配置模版广告！");
          }
        }
      } else {
        f.default.showLog("组件未初始化！");
      }
    } else {
      f.default.showLog("当前版本不支持原生模版广告!");
    }
  };
  e.prototype.hideCustomAd = function (t) {
    for (var e = 0; e < this._customAdObjs.length; e++) {
      if (this._customAdObjs[e]) {
        if (t && "location" in t) {
          if (this._customAdObjs[e].location == t.location) {
            f.default.showLog("隐藏位置：" + t.location + "的原生模版广告");
            this._customAdObjs[e].destroy();
            this._customAdObjs.splice(e, 1);
          }
        } else {
          this._customAdObjs[e].destroy();
          this._customAdObjs.splice(e, 1);
        }
      }
    }
    if (!(t && "location" in t)) {
      f.default.showLog("隐藏所有位置的原生模版广告");
    }
  };
  e.prototype.hideNativeTryGameWidget = function () {
    for (var t = 0; t < this._customAdObjs.length; t++) {
      if (this._customAdObjs[t]) {
        this._customAdObjs[t].destroy();
      }
    }
    for (t = 0; t < this._customAdObjs.length; t++) {
      this._customAdObjs.splice(t, 1);
    }
  };
  e.prototype.ShowBannerByConfigs = function (t) {
    f.default.showLog("ShowBannerByConfigs  index=" + t + " #configsLength=" + c.utils.config.wechatconfig.bannerAdConfigs.length);
    if (t < c.utils.config.wechatconfig.bannerAdConfigs.length) {
      var e = c.utils.config.wechatconfig.bannerAdConfigs[t];
      f.default.showLog("ShowBannerByConfigs adInfo:" + JSON.stringify(e));
      switch (e.type) {
        case "default":
          this._createMiniGameBannerAdByConfigs(t);
          break;
        case "native":
          this._createNativeBannerAdByConfigs(t);
      }
    } else {
      u.default.EventAd(h.YwAdType.BANNER, h.YwAdStatus.AD_ID_REQUEST_FAIL);
      f.default.showLog("Banner展示失败，所有广告类型都未请求到广告！");
    }
  };
  e.prototype._createMiniGameBannerAdByConfigs = function (t) {
    var e = this;
    f.default.showLog("显示默认Banner广告： #index=" + t);
    var i = c.utils.config.wechatconfig.bannerAdConfigs[t];
    if (i.defaultBanner) {
      if (i.isHide == 1) {
        i.isHide = false;
        i.lastShowTime = new Date().getTime();
      }
      var o = i.lastShowTime ? c.utils.getTimeIntervalSecond(i.lastShowTime) : 0;
      f.default.showLog("原生Banner距离上次展示时间：" + o);
      if (o < c.utils.getConfigFloatValue("banner_refresh_time") - 2) {
        return void i.defaultBanner.show().then(function () {
          u.default.EventAdWithObj(h.YwAdType.BANNER, h.YwAdStatus.SHOW_SUCCESS, new h.AdEventParameter(i.id));
          f.default.showLog("默认Banner广告显示成功!");
          e.HideNativeBanner();
          cc.game.emit(r.default.YZ_AD_MESSAGE, {
            type: h.YwAdType.BANNER,
            status: h.YwAdStatus.SHOW_SUCCESS,
            height: i.height
          });
        }).catch(function (o) {
          u.default.EventAdWithObj(h.YwAdType.BANNER, h.YwAdStatus.SHOW_FAIL, new h.AdEventParameter(i.id));
          f.default.showLog("默认Banner广告出错", JSON.stringify(o));
          i.defaultBanner.destroy();
          i.defaultBanner = null;
          e.ShowBannerByConfigs(t);
        });
      }
      f.default.showLog("原生Banner距离上次展示时间：" + o + ",超过刷新时间，重新请求原生Banner广告");
      i.lastShowTime = null;
    }
    var n = {
      adUnitId: i.id,
      style: {
        left: 0,
        width: 300,
        top: 0
      }
    };
    u.default.EventAdWithObj(h.YwAdType.BANNER, h.YwAdStatus.REQUEST, new h.AdEventParameter(i.id));
    f.default.showLog("create default Banner: " + JSON.stringify(n));
    var a = this.wechat.createBannerAd(n);
    if (a) {
      a.onError(function (o) {
        f.default.showLog("默认Banner广告条加载失败! ", JSON.stringify(o));
        if (a) {
          a.destroy();
        }
        u.default.EventAdWithObj(h.YwAdType.BANNER, h.YwAdStatus.REQUEST_FAIL, new h.AdEventParameter(i.id, o.errCode, o.errMsg));
        e.ShowBannerByConfigs(t + 1);
      });
      var s = this;
      a.onLoad(function () {
        f.default.showLog("默认Banner广告加载成功!");
        u.default.EventAdWithObj(h.YwAdType.BANNER, h.YwAdStatus.REQUEST_SUCCESS, new h.AdEventParameter(i.id));
        a.show().then(function () {
          u.default.EventAdWithObj(h.YwAdType.BANNER, h.YwAdStatus.SHOW_SUCCESS, new h.AdEventParameter(i.id));
          if (i.defaultBanner) {
            i.defaultBanner.destroy();
          }
          i.defaultBanner = a;
          if (!i.lastShowTime) {
            i.lastShowTime = new Date().getTime();
          }
          f.default.showLog("默认Banner广告显示成功!");
          e.HideNativeBanner();
          cc.game.emit(r.default.YZ_AD_MESSAGE, {
            type: h.YwAdType.BANNER,
            status: h.YwAdStatus.SHOW_SUCCESS,
            height: i.height
          });
        }).catch(function (o) {
          u.default.EventAdWithObj(h.YwAdType.BANNER, h.YwAdStatus.SHOW_FAIL, new h.AdEventParameter(i.id));
          f.default.showLog("默认Banner广告出错", JSON.stringify(o));
          if (a) {
            a.destroy();
          }
          e.ShowBannerByConfigs(t + 1);
        });
      });
      a.onResize(function (t) {
        f.default.showLog("默认广告条 onResize " + JSON.stringify(t));
        i.height = 3 * a.style.realHeight;
        a.style.width = 300;
        a.style.left = 0.5 * (c.utils.wechatTool.getSystemInfo().screenWidth - t.width);
        if (s._bannerBottom == cc.winSize.height) {
          a.style.top = 0;
        } else {
          a.style.top = c.utils.wechatTool.getSystemInfo().screenHeight - t.height - s._bannerBottom;
        }
      });
    } else {
      f.default.showLog("默认广告条创建失败!");
      this.ShowBannerByConfigs(t + 1);
    }
  };
  e.prototype._createNativeBannerAdByConfigs = function (t) {
    var e = this;
    f.default.showLog("展示原生banner广告! #index=" + t);
    if (!c.utils.wechatTool.isOverMinVersion("2.11.1")) {
      f.default.showLog("当前版本不支持原生模版广告!");
      return void this.ShowBannerByConfigs(t + 1);
    }
    var i = c.utils.config.wechatconfig.bannerAdConfigs[t];
    var o = i.id;
    if (i.nativeBanner) {
      if (i.isHide == 1) {
        i.isHide = false;
        i.lastShowTime = new Date().getTime();
      }
      var n = i.lastShowTime ? c.utils.getTimeIntervalSecond(i.lastShowTime) : 0;
      f.default.showLog("原生Banner距离上次展示时间：" + n);
      if (n < c.utils.getConfigFloatValue("banner_refresh_time") - 2) {
        return void (i.nativeBanner.isShow() ? f.default.showLog("原生Banner正在显示，不重新创建！") : (u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_BANNER, h.YwAdStatus.REQUEST, new h.AdEventParameter(o)), i.nativeBanner.show().then(function () {
          f.default.showLog("原生Banner广告显示成功！");
          if (!i.lastShowTime) {
            i.lastShowTime = new Date().getTime();
          }
          u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_BANNER, h.YwAdStatus.SHOW_SUCCESS, new h.AdEventParameter(o));
          e.HideDefaultBanner();
          cc.game.emit(r.default.YZ_AD_MESSAGE, {
            type: h.YwAdType.BANNER,
            status: h.YwAdStatus.SHOW_SUCCESS,
            height: 3 * e.nativeBannerHeight
          });
        }).catch(function () {
          f.default.showLog("原生Banner广告显示失败！");
          u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_BANNER, h.YwAdStatus.SHOW_FAIL, new h.AdEventParameter(o));
          if (i.nativeBanner) {
            i.nativeBanner.destroy();
          }
          i.nativeBanner = null;
          e.ShowBannerByConfigs(t);
        })));
      }
      f.default.showLog("原生Banner距离上次展示时间：" + n + ",超过刷新时间，重新请求原生Banner广告");
      i.lastShowTime = null;
    }
    u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_BANNER, h.YwAdStatus.REQUEST, new h.AdEventParameter(o));
    var a = (this.sysInfo.screenWidth - this.nativeBannerWidth) / 2;
    var s = this.sysInfo.screenHeight - this.nativeBannerHeight;
    var l = this.wechat.createCustomAd({
      adUnitId: i.id,
      adIntervals: c.utils.getConfigFloatValue("banner_refresh_time", 30),
      style: {
        left: a,
        top: s,
        width: this.nativeBannerWidth
      }
    });
    f.default.showLog("create native_nanner ad style left=" + a + ",top=" + s + ";  screenWidth=" + this.sysInfo.screenWidth + ", screenHeight=" + this.sysInfo.screenHeight);
    l.onError(function (t) {
      u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_BANNER, h.YwAdStatus.REQUEST_FAIL, new h.AdEventParameter(o, t.errCode, t.errMsg));
      f.default.showLog("原生Banner广告异常！>>>>> #code=" + t.errCode + " #msg=" + t.errMsg);
      if (i.nativeBanner) {
        i.nativeBanner.destroy();
      }
      i.nativeBanner = null;
    });
    l.onLoad(function () {
      u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_BANNER, h.YwAdStatus.REQUEST_SUCCESS, new h.AdEventParameter(o));
      f.default.showLog("原生Banner广告加载成功！");
      l.show().then(function () {
        u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_BANNER, h.YwAdStatus.SHOW_SUCCESS, new h.AdEventParameter(o));
        if (i.nativeBanner) {
          i.nativeBanner.destroy();
        }
        i.nativeBanner = l;
        if (!i.lastShowTime) {
          i.lastShowTime = new Date().getTime();
        }
        cc.game.emit(r.default.YZ_AD_MESSAGE, {
          type: h.YwAdType.BANNER,
          status: h.YwAdStatus.SHOW_SUCCESS,
          height: 3 * e.nativeBannerHeight
        });
        f.default.showLog("原生Banner广告显示成功！");
        e.HideDefaultBanner();
      }).catch(function (n) {
        u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_BANNER, h.YwAdStatus.SHOW_FAIL, new h.AdEventParameter(o, n.errCode, n.errMsg));
        f.default.showLog("原生Banner广告显示失败！");
        if (i.nativeBanner) {
          i.nativeBanner.destroy();
        }
        i.nativeBanner = null;
        e.ShowBannerByConfigs(t + 1);
      });
    });
  };
  e.prototype.ShowInterstitialByConfigs = function (t) {
    f.default.showLog("ShowInterstitialByConfigs  index=" + t + " #configsLength=" + c.utils.config.wechatconfig.intersitialAdConfigs.length);
    if (t < c.utils.config.wechatconfig.intersitialAdConfigs.length) {
      var e = c.utils.config.wechatconfig.intersitialAdConfigs[t];
      f.default.showLog("ShowInterstitialByConfigs adInfo:" + JSON.stringify(e));
      switch (e.type) {
        case "default":
          this._createMiniGameInterstitialAdByConfigs(t);
          break;
        case "native":
          this._createNativeInterstitialAdByConfigs(t);
      }
    } else {
      u.default.EventAd(h.YwAdType.INTERSTITIAL, h.YwAdStatus.AD_ID_REQUEST_FAIL);
      f.default.showLog("插屏展示失败，所有广告类型都未请求到广告！");
    }
  };
  e.prototype._createNativeInterstitialAdByConfigs = function (t) {
    var e = this;
    f.default.showLog("展示原生插屏广告! #index=" + t);
    var i = c.utils.config.wechatconfig.intersitialAdConfigs[t];
    if (i.nativeIntersititialAd) {
      if (i.nativeIntersititialAd.isShow()) {
        u.default.EventAd(h.YwAdType.INTERSTITIAL, h.YwAdStatus.AD_ID_REQUEST_SUCCESS);
        f.default.showLog("原生插屏正在显示，不重新创建！");
      } else {
        u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, h.YwAdStatus.REQUEST, new h.AdEventParameter(i.id));
        i.nativeIntersititialAd.show().then(function () {
          u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, h.YwAdStatus.SHOW_SUCCESS, new h.AdEventParameter(i.id));
          u.default.EventAd(h.YwAdType.INTERSTITIAL, h.YwAdStatus.AD_ID_REQUEST_SUCCESS);
          f.default.showLog("原生插屏广告显示成功！");
        }).catch(function () {
          f.default.showLog("原生插屏广告显示失败！");
          u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, h.YwAdStatus.SHOW_FAIL, new h.AdEventParameter(i.id));
          if (i.nativeIntersititialAd) {
            i.nativeIntersititialAd.destroy();
          }
          i.nativeIntersititialAd = null;
          e.ShowInterstitialByConfigs(t + 1);
        });
      }
    } else {
      u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, h.YwAdStatus.REQUEST, new h.AdEventParameter(i.id));
      var o = 420;
      if (cc.winSize.width > cc.winSize.height) {
        o = 300;
      }
      var n = (this.sysInfo.screenWidth - 345) / 2;
      var a = (this.sysInfo.screenHeight - o) / 2;
      var s = this.wechat.createCustomAd({
        adUnitId: i.id,
        adIntervals: 60,
        style: {
          left: n,
          top: a,
          width: 345
        }
      });
      f.default.showLog("native insert ad style left=" + n + ",top=" + a + ";  screenWidth=" + this.sysInfo.screenWidth + ", screenHeight=" + this.sysInfo.screenHeight);
      s.onError(function (o) {
        u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, h.YwAdStatus.REQUEST_FAIL, new h.AdEventParameter(i.id, o.errCode, o.errMsg));
        f.default.showLog("原生插屏广告异常！>>>>> #code=" + o.errCode + " #msg=" + o.errMsg);
        if (i.nativeIntersititialAd) {
          i.nativeIntersititialAd.destroy();
        }
        i.nativeIntersititialAd = null;
        e.ShowInterstitialByConfigs(t + 1);
      });
      s.onLoad(function () {
        f.default.showLog("原生插屏广告加载成功！");
        u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, h.YwAdStatus.REQUEST_SUCCESS, new h.AdEventParameter(i.id));
        s.show().then(function () {
          u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, h.YwAdStatus.SHOW_SUCCESS, new h.AdEventParameter(i.id));
          u.default.EventAd(h.YwAdType.INTERSTITIAL, h.YwAdStatus.AD_ID_REQUEST_SUCCESS);
          if (i.nativeIntersititialAd) {
            i.nativeIntersititialAd.destroy();
          }
          i.nativeIntersititialAd = s;
          f.default.showLog("原生插屏广告显示成功！");
        }).catch(function () {
          u.default.EventAdWithObj(h.YwAdType.NATIVE_TEMPLATE_INTERSTITIAL, h.YwAdStatus.SHOW_FAIL, new h.AdEventParameter(i.id));
          f.default.showLog("原生插屏广告显示失败！");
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
    f.default.showLog("展示默认插屏广告!");
    if (!c.utils.wechatTool.isOverMinVersion("2.6.0")) {
      f.default.showLog("当前版本不支持插屏广告!");
      return void this.ShowInterstitialByConfigs(t + 1);
    }
    var i = c.utils.config.wechatconfig.intersitialAdConfigs[t];
    f.default.showLog("默认插屏广告ID:", i.id);
    if (!i.defaultInterstitialAd) {
      i.defaultInterstitialAd = wx.createInterstitialAd({
        adUnitId: i.id.trim()
      });
      if (i.defaultInterstitialAd) {
        i.defaultInterstitialAd.onLoad(function () {
          f.default.showLog("默认插屏广告拉取成功!");
          u.default.EventAdWithObj(h.YwAdType.INTERSTITIAL, h.YwAdStatus.REQUEST_SUCCESS, new h.AdEventParameter(i.id));
        });
        i.defaultInterstitialAd.onClose(function () {
          f.default.showLog("插屏广告被关闭!");
        });
      } else {
        u.default.EventAdWithObj(h.YwAdType.INTERSTITIAL, h.YwAdStatus.REQUEST_FAIL, new h.AdEventParameter(i.id, -1, "初始化失败"));
        f.default.showLog("插屏组件初始化失败!");
      }
    }
    if (i.defaultInterstitialAd) {
      i.defaultInterstitialAd.show().then(function () {
        u.default.EventAd(h.YwAdType.INTERSTITIAL, h.YwAdStatus.AD_ID_REQUEST_SUCCESS);
        u.default.EventAdWithObj(h.YwAdType.INTERSTITIAL, h.YwAdStatus.SHOW_SUCCESS, new h.AdEventParameter(i.id));
        f.default.showLog("插屏广告展示成功!");
      }).catch(function (o) {
        u.default.EventAdWithObj(h.YwAdType.INTERSTITIAL, h.YwAdStatus.SHOW_FAIL, new h.AdEventParameter(i.id, -1, JSON.stringify(o)));
        f.default.showLog("插屏广告展示失败!", JSON.stringify(o));
        e.ShowInterstitialByConfigs(t + 1);
      });
    } else {
      u.default.EventAdWithObj(h.YwAdType.INTERSTITIAL, h.YwAdStatus.SHOW_FAIL, new h.AdEventParameter(i.id, -1, "未初始化"));
      f.default.showLog("插屏广告未初始化");
      this.ShowInterstitialByConfigs(t + 1);
    }
  };
  return a([p], e);
}(s.default);
exports.default = g;