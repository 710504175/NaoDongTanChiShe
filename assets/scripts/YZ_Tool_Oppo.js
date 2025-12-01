var o = this && this.__decorate || function (t, e, i, o) {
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
var n = require("./PlatUtils");
var a = require("./Utils");
var s = require("./YouWanAnalytics");
var r = require("./YZ_Constant");
var l = require("./YZ_LocalStorage");
var c = require("./YwLogUtils");
var d = cc._decorator;
var u = d.ccclass;
d.property;
var h = "";
var f = function () {
  function t() {
    this.qg = qg;
    this._sysInfo = null;
    this._source = "";
    this._serverConfig = null;
    this._nativeInsertAdClickTimes = 0;
    this._insertAdShowCounts = 0;
    this._bannerAdCloseCounts = 0;
    this._yzBannerShowCounts = 0;
    this._shortcutCreated = false;
    this._reloadTimes = 6;
    this._curloadTimes = 0;
    this._rec_is_banner = false;
    this._rec_game_banner = null;
    this._rec_game_portal = null;
    this._gameDrawerAd = null;
    this.isReportDevice = false;
  }
  Object.defineProperty(t.prototype, "SysInfo", {
    get: function () {
      return this._sysInfo;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.gameVersion = function () {
    return a.utils.config.oppoconfig.version;
  };
  Object.defineProperty(t.prototype, "ServerConfig", {
    get: function () {
      return this._serverConfig;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "NativeInsertAdClickTimes", {
    get: function () {
      return this._nativeInsertAdClickTimes;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "insertAdShowCounts", {
    get: function () {
      return this._insertAdShowCounts;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "bannerAdCloseCounts", {
    get: function () {
      return this._bannerAdCloseCounts;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "yzBannerShowCounts", {
    get: function () {
      return this._yzBannerShowCounts;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "ShortcutCreated", {
    get: function () {
      return this._shortcutCreated;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.init = function (t) {
    var e = this;
    if (n.default.IsOPPO) {
      this._sysInfo = qg.getSystemInfoSync();
      if (this.SysInfo) {
        c.default.showLog("OPPO 小游戏平台信息: " + JSON.stringify(this.SysInfo));
      }
      if (t) {
        var i = JSON.parse(t);
        if (i && i.oppo) {
          h = JSON.stringify(i.oppo);
        }
      }
      s.default.login(function (t) {
        if (t) {
          c.default.showLog("OPPO服务器配置数据获取成功: data = " + JSON.stringify(a.utils.ServerConfig));
        } else {
          c.default.showLog("OPPO服务器配置数据获取失败, 使用本地配置!");
        }
        if (a.utils.configIsNotNull()) {
          if (a.utils.checkConfigHasKey("is_local_pos_id") && a.utils.getConfigBoolValue("is_local_pos_id")) {
            c.default.showLog("使用本地配置的广告ID");
          } else {
            c.default.showLog("使用服务器下发的广告id");
            if (a.utils.checkConfigHasKey("reward_video_pos_id")) {
              a.utils.config.oppoconfig.videoId = a.utils.getConfigStringValue("reward_video_pos_id");
            }
            if (a.utils.checkConfigHasKey("native_icon_configs")) {
              a.utils.config.oppoconfig.nativeTryGameIds = a.utils.getConfigByKey("native_icon_configs");
            }
            if (a.utils.checkConfigHasKey("rec_game_banner_pos_id")) {
              a.utils.config.oppoconfig.recGameBannerId = a.utils.getConfigStringValue("rec_game_banner_pos_id");
            }
            if (a.utils.checkConfigHasKey("rec_portal_pos_id")) {
              a.utils.config.oppoconfig.recPortalId = a.utils.getConfigStringValue("rec_portal_pos_id");
            }
            if (a.utils.checkConfigHasKey("rec_game_drawer_pos_id")) {
              a.utils.config.oppoconfig.recGameDrawerId = a.utils.getConfigStringValue("rec_game_drawer_pos_id");
            }
            if (a.utils.checkConfigHasKey("native_single_configs")) {
              a.utils.config.oppoconfig.nativeSingleAdIds = a.utils.getConfigByKey("native_single_configs");
            }
            if (a.utils.checkConfigHasKey("interstitial_configs")) {
              a.utils.config.oppoconfig.intersitialAdConfigs = a.utils.getConfigByKey("interstitial_configs");
            }
            if (a.utils.checkConfigHasKey("banner_configs")) {
              a.utils.config.oppoconfig.bannerAdConfigs = a.utils.getConfigByKey("banner_configs");
            }
            if (a.utils.checkConfigHasKey("native_splash_pos_id")) {
              a.utils.config.oppoconfig.nativeSplashId = a.utils.getConfigByKey("native_splash_pos_id");
            }
          }
          if (a.utils.checkConfigHasKey("native_banner_configs")) {
            for (var i = a.utils.getConfigByKey("native_banner_configs"), o = 0; o < i.length; o++) {
              c.default.showLog("获取到原生广告配置:" + i[o].location, ">>>>", JSON.stringify(i[o]));
              a.utils.config.oppoconfig.setNativeBannerInfo(i[o].location, i[o]);
            }
          }
          if (e.isOverMiniVersion("1044")) {
            e.checkHasShortCut(function (t) {
              if (!t && a.utils.getConfigFloatValue("luanch_create_desktop", 0) > 0) {
                c.default.showLog("组件初始化成功，" + a.utils.getConfigFloatValue("luanch_create_desktop") + "秒后弹出自动创建桌面！");
                a.utils.SendEvent("组件初始化成功，弹出自动创建桌面！");
                setTimeout(function () {
                  e.createShortcut(function (t) {
                    if (t) {
                      c.default.showLog("自动创建桌面成功！");
                    } else {
                      c.default.showLog("自动创建桌面失败！");
                    }
                  });
                }, 1000 * a.utils.getConfigFloatValue("luanch_create_desktop"));
              }
            });
          }
        } else {
          a.utils.ServerConfig = JSON.parse(h);
        }
        cc.director.emit("IsDataInit");
        a.utils.emitServerInitEvent();
      });
      var o = a.utils.config.oppoconfig.appID + "_";
      this._nativeInsertAdClickTimes = l.default.getItem(o + "NativeInsertAdClickTimes");
      this._insertAdShowCounts = l.default.getItem(o + "NativeInsertAdShowCount");
      this._bannerAdCloseCounts = l.default.getItem(o + "ST_BannerAdCloseCounts");
      this._yzBannerShowCounts = l.default.getItem(o + "YZBannerShowCounts");
      var d = l.default.getItem(o + "LastDateTime");
      var u = new Date();
      if (d != u.toDateString()) {
        this._nativeInsertAdClickTimes = 0;
        this._insertAdShowCounts = 0;
        this._bannerAdCloseCounts = 0;
        this._yzBannerShowCounts = 0;
        l.default.setItem(o + "YZBannerShowCounts", 0);
        l.default.setItem(o + "NativeInsertAdClickTimes", 0);
        l.default.setItem(o + "NativeInsertAdShowCount", 0);
        l.default.setItem(o + "LastDateTime", u.toDateString());
        l.default.setItem(r.default.ST_GET_DEVICE_ID, "0");
      }
    }
  };
  t.prototype.isOverMiniVersion = function (t) {
    return !(!n.default.IsOPPO || !this._sysInfo) && (c.default.showLog("curPlatVersion = " + this._sysInfo.platformVersion + "miniVersion = " + t + (this._sysInfo.platformVersion >= t)), this._sysInfo.platformVersion >= t);
  };
  t.prototype.checkHasShortCut = function (t) {
    var e = this;
    this.qg.hasShortcutInstalled({
      success: function (i) {
        c.default.showLog("检测桌面快捷方式是否已经创建过: result=", i);
        if (i == 0) {
          e._shortcutCreated = false;
          if (t) {
            t(false);
          }
        } else {
          e._shortcutCreated = true;
          if (t) {
            t(true);
          }
        }
      },
      fail: function () {
        c.default.showLog("检测失败！");
      },
      complete: function () {
        c.default.showLog("检测完成！");
      }
    });
  };
  t.prototype.hideDefaultLoadingPage = function () {
    if (n.default.IsOPPO) {
      qg.loadingComplete({
        complete: function () {}
      });
    }
  };
  t.prototype.countNativeInserClick = function () {
    this._nativeInsertAdClickTimes++;
    l.default.setItem(a.utils.config.oppoconfig.appID + "_NativeInsertAdClickTimes", this._nativeInsertAdClickTimes);
  };
  t.prototype.countInserShowCount = function () {
    this._insertAdShowCounts++;
    l.default.setItem(a.utils.config.oppoconfig.appID + "_NativeInsertAdShowCount", this._insertAdShowCounts);
  };
  t.prototype.countBannerCloseCount = function () {
    this._bannerAdCloseCounts++;
    l.default.setItem(a.utils.config.oppoconfig.appID + "_ST_BannerAdCloseCounts", this._bannerAdCloseCounts);
  };
  t.prototype.countYzBannerShowCount = function () {
    this._yzBannerShowCounts++;
    l.default.setItem(a.utils.config.oppoconfig.appID + "_YZBannerShowCounts", this._yzBannerShowCounts);
  };
  t.prototype.navigateToMiniGame = function (t, e) {
    if (n.default.IsOPPO) {
      var i = e;
      qg.navigateToMiniGame({
        pkgName: t,
        success: function () {
          c.default.showLog("跳转成功！");
          if (i) {
            i(true);
          }
        },
        fail: function () {
          c.default.showLog("跳转失败！");
          if (i) {
            i(false);
          }
        }
      });
    }
  };
  t.prototype.canCreateShortcut = function () {
    return !!n.default.IsOPPO && this.isOverMiniVersion("1040");
  };
  t.prototype.createShortcut = function (t) {
    if (n.default.IsOPPO) {
      var e = t;
      var i = this;
      qg.installShortcut({
        success: function () {
          c.default.showLog("桌面图标创建成功！");
          i._shortcutCreated = true;
          if (e) {
            e(true);
          }
        },
        fail: function () {
          c.default.showLog("createShortcut >>>fail");
          if (e) {
            e(false);
          }
        },
        complete: function () {
          c.default.showLog("createShortcut >>>complete");
        }
      });
    }
  };
  t.prototype.postData = function () {};
  t.prototype.postGameSourece = function () {};
  t.prototype.getRecommondGameList = function () {
    if (a.utils.checkConfigHasKey("jump_list")) {
      return a.utils.getConfigByKey("jump_list");
    } else {
      return null;
    }
  };
  t.prototype.showMsg = function (t) {
    if (n.default.IsOPPO) {
      qg.showToast({
        title: "" + t,
        icon: "none",
        duration: 2000
      });
    }
  };
  t.prototype.showToast = function (t) {
    if (n.default.IsOPPO) {
      qg.showToast({
        title: t,
        icon: "none",
        duration: 2000
      });
    }
  };
  t.prototype.postDataByLocation = function (t, e, i) {
    if (i === undefined) {
      i = 0;
    }
  };
  t.prototype.postRecommentShowData = function () {};
  t.prototype.postLevel = function () {};
  t.prototype.canShowRecommend = function () {
    return !!this.isOverMiniVersion("1076");
  };
  t.prototype.canShowNewRecommend = function () {
    return !!this.isOverMiniVersion("1090");
  };
  t.prototype.showOppoRecBanner = function (t) {
    var e = this;
    if (!this.canShowRecommend()) {
      c.default.showLog("当前版本不支持显示官方互推！");
      return false;
    }
    if (a.utils.config.oppoconfig.recGameBannerId) {
      this._rec_is_banner = true;
      if (this._rec_game_banner) {
        this.hideOppoRecBanner();
      }
      this._rec_game_banner = this.qg.createGameBannerAd({
        adUnitId: a.utils.config.oppoconfig.recGameBannerId
      });
      this._rec_game_banner.onLoad(function () {
        c.default.showLog("互推banner加载成功!");
      });
      this._rec_game_banner.onError(function (t) {
        c.default.showLog("互推banner加载异常!", t.errCode + "," + t.errMsg);
        e._rec_game_banner.destroy();
        e._rec_game_banner = null;
      });
      this._rec_game_banner.show().then(function () {
        e.showRecHideNativeAd();
        c.default.showLog("互推banner展示成功！");
        if (t) {
          a.utils.SendEvent("互推Banner展示成功，位置：" + t);
        }
      }).catch(function (t) {
        c.default.showLog("互推banner展示失败:" + t.errCode + "," + t.errMsg);
      });
    } else {
      c.default.showLog("OPPO 互推banner ID未配置！");
    }
  };
  t.prototype.showRecHideNativeAd = function () {
    if (a.utils.getConfigBoolValue("show_rec_hide_native_ad")) {
      a.utils.adManager.HideBanner(0);
      a.utils.adManager.HideSingleNativeAd();
      a.utils.adManager.hideNativeTryGameWidget();
      c.default.showLog("互推展示成功之后隐藏原生广告");
    } else {
      c.default.showLog("互推展示成功之后不执行隐藏原生广告");
    }
  };
  t.prototype.showOppoNewRecBanner = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    if (!this.canShowNewRecommend()) {
      c.default.showLog("当前版本不支持显示官方新互推Banner！");
      return false;
    }
    if (a.utils.config.oppoconfig.recGameBannerId) {
      this._rec_is_banner = false;
      if (this._rec_game_banner) {
        this.hideOppoRecBanner();
      }
      var i = {};
      if (t) {
        if (t.orientation === "vertical") {
          if (t.left != null) {
            i.left = t.left / cc.winSize.width * this.SysInfo.screenWidth;
          } else if (t.right != null) {
            i.left = this.SysInfo.screenWidth - 155 - t.right / cc.winSize.width * this.SysInfo.screenWidth;
          }
          if (t.bottom != null) {
            i.top = this.SysInfo.screenHeight - 720 - t.bottom / cc.winSize.height * this.SysInfo.screenHeight;
          } else {
            i.top = t.top / cc.winSize.height * this.SysInfo.screenHeight;
          }
        } else {
          if (t.left != null) {
            i.left = t.left / cc.winSize.width * this.SysInfo.screenWidth;
          } else if (t.right != null) {
            i.left = this.SysInfo.screenWidth - 720 - t.right / cc.winSize.width * this.SysInfo.screenWidth;
          }
          if (t.bottom != null) {
            i.top = this.SysInfo.screenHeight - 200 - t.bottom / cc.winSize.height * this.SysInfo.screenHeight;
          } else {
            i.top = t.top / cc.winSize.height * this.SysInfo.screenHeight;
          }
        }
      }
      i.orientation = t.orientation ? t.orientation : "horizontal";
      c.default.showLog("rec banner style>>>>>", JSON.stringify(i));
      this._rec_game_banner = this.qg.createGameBannerAd({
        adUnitId: a.utils.config.oppoconfig.recGameBannerId,
        style: i
      });
      this._rec_game_banner.onLoad(function () {
        c.default.showLog("互推banner加载成功!");
      });
      this._rec_game_banner.onError(function (t) {
        c.default.showLog("互推banner加载异常!", t.errCode + "," + t.errMsg);
        e._rec_game_banner.destroy();
        e._rec_game_banner = null;
      });
      this._rec_game_banner.show().then(function () {
        e.showRecHideNativeAd();
        c.default.showLog("互推banner展示成功！");
        if (location) {
          a.utils.SendEvent("互推Banner展示成功，位置：" + location);
        }
      }).catch(function (t) {
        c.default.showLog("互推banner展示失败:" + t.errCode + "," + t.errMsg);
      });
    } else {
      c.default.showLog("OPPO 互推banner ID未配置！");
    }
  };
  t.prototype.hideOppoRecBanner = function (t) {
    var e = this;
    if (this._rec_game_banner) {
      this._rec_game_banner.destroy().then(function () {
        if (t) {
          t();
        }
        c.default.showLog("OPPO 互推banner 隐藏成功！");
      }).catch(function (t) {
        c.default.showLog("OPPO 互推banner 隐藏失败:" + t.errCode + "," + t.errMsg);
        e._rec_game_banner.hide();
      });
      this._rec_game_banner = null;
    }
  };
  t.prototype.showOppoGamePortal = function () {
    var t = this;
    if (!this.canShowRecommend()) {
      c.default.showLog("当前版本不支持显示官方互推！");
      return false;
    }
    if (a.utils.adManager.checkShowAdTime()) {
      if (a.utils.config.oppoconfig.recPortalId) {
        if (this._rec_game_portal) {
          this._rec_game_portal.load().then(function () {
            t.showRecHideNativeAd();
            c.default.showLog("九宫格互推加载成功！");
          }).catch(function (e) {
            t._rec_game_portal.destroy();
            t._rec_game_portal = null;
            c.default.showLog("九宫格互推加载失败:" + e.errCode + "," + e.errMsg);
          });
        } else {
          this._rec_game_portal = this.qg.createGamePortalAd({
            adUnitId: a.utils.config.oppoconfig.recPortalId
          });
          this._rec_game_portal.load().then(function () {
            t.showRecHideNativeAd();
            c.default.showLog("九宫格互推加载成功！");
          }).catch(function (e) {
            t._rec_game_portal.destroy();
            t._rec_game_portal = null;
            c.default.showLog("九宫格互推加载失败:" + e.errCode + "," + e.errMsg);
          });
          this._rec_game_portal.onLoad(function () {
            c.default.showLog("互推盒子九宫格广告加载成功");
            t._rec_game_portal.show().then(function () {
              c.default.showLog("互推盒子九宫格广告-显示成功！");
            }).catch(function (e) {
              t._rec_game_portal.destroy();
              t._rec_game_portal = null;
              c.default.showLog("互推盒子九宫格广告-显示失败:" + e.errCode + "," + e.errMsg);
            });
          });
          this._rec_game_portal.onClose(function () {
            c.default.showLog("互推盒子九宫格广告关闭");
          });
        }
      } else {
        c.default.showLog("OPPO 互推九宫格 ID未配置！");
      }
    } else {
      c.default.showLog("显示广告条时间未达限制！");
    }
  };
  t.prototype.sendEvent = function () {};
  t.prototype.showGameDrawerAd = function (t) {
    var e = this;
    if (a.utils.config.oppoconfig.recGameDrawerId) {
      if (this.canShowNewRecommend()) {
        if (this._gameDrawerAd) {
          this.hideGameDrawerAd();
        }
        var i = {};
        if (t.bottom != null) {
          i.top = this.SysInfo.screenHeight - 490 - t.bottom / cc.winSize.height * this.SysInfo.screenHeight;
        } else {
          i.top = t.top / cc.winSize.height * this.SysInfo.screenHeight;
        }
        c.default.showLog(" rec game drawer style >>>" + JSON.stringify(i));
        this._gameDrawerAd = this.qg.createGameDrawerAd({
          adUnitId: a.utils.config.oppoconfig.recGameDrawerId,
          style: i
        });
        this._gameDrawerAd.onShow(function () {
          c.default.showLog("showGameDrawerAd success");
          this.showRecHideNativeAd();
        });
        this._gameDrawerAd.show().then(function () {
          c.default.showLog("showGameDrawerAd success");
          e.showRecHideNativeAd();
        }).catch(function (t) {
          c.default.showLog("showGameDrawerAd fail with:" + t.errCode + "," + t.errMsg);
        });
      } else {
        c.default.showLog("快应用平台版本号低于1090，暂不支持互推盒子相关 API");
      }
    } else {
      c.default.showLog("服务器没有配置互推抽屉样式的ID，请反馈给运营！");
    }
  };
  t.prototype.hideGameDrawerAd = function (t) {
    if (this._gameDrawerAd) {
      this._gameDrawerAd.destroy().then(function () {
        if (t) {
          t();
        }
        c.default.showLog("hideGameDrawerAd success");
      }).catch(function (t) {
        c.default.showLog("hideGameDrawerAd fail with:" + t.errCode + "," + t.errMsg);
        this._gameDrawerAd.hide();
      });
      this._gameDrawerAd = null;
    }
  };
  t.prototype.GameExit = function () {
    if (n.default.IsOPPO) {
      c.default.showLog("tool oppo GameExit");
      try {
        qg.exitApplication({
          success: function () {
            console.log("退出成功！");
          },
          fail: function () {
            console.log("退出失败！");
          },
          complete: function () {
            console.log("退出执行完成！");
          }
        });
      } catch (t) {
        cc.log("GameExit erro:", JSON.stringify(t));
      }
    }
  };
  t.prototype.reportDevice = function () {
    var t = this;
    if (!this.isReportDevice) {
      this.isReportDevice = true;
      s.default.login(function () {
        t.isReportDevice = false;
      });
    }
  };
  t.prototype.getDeviceInfo = function (t) {
    var e = this;
    return new Promise(function (i) {
      var o = e.SysInfo;
      if (o == null) {
        o = qg.getSystemInfoSync();
      }
      t.kernel_version = o.platformVersionCode;
      t.device_model = o.model;
      t.device_manufactory = o.brand;
      t.screen_height = o.screenHeight;
      t.screen_width = o.screenWidth;
      t.language = o.language;
      t.channel = "oppo";
      t.os = "Android";
      if (o.system.indexOf(" ") > -1) {
        t.os_version_release = o.system.substr(o.system.indexOf(" ") + 1);
      } else {
        t.os_version_release = o.system;
      }
      var n = new Array();
      if (-1 == t.uid) {
        var a = new Promise(function (e) {
          qg.login({
            success: function (e) {
              if (e.data.uid) {
                t.open_id = "" + e.data.uid;
                c.default.showLog("OPPO 登录成功! open_id=" + t.open_id);
              }
            },
            fail: function () {
              c.default.showLog("登录失败!");
            },
            complete: function () {
              e(t);
            }
          });
        });
        n.push(a);
        var s = new Promise(function (e) {
          if (qg.getDeviceId) {
            qg.getDeviceId({
              success: function (i) {
                c.default.showLog("getDeviceId success: deviceId=" + i.deviceId);
                t._device_id = i.deviceId;
                e(t);
              },
              fail: function (i, o) {
                c.default.showLog("getDeviceId fail, code = " + o);
                e(t);
              }
            });
          } else {
            e(t);
          }
        });
        n.push(s);
        Promise.all(n).then(function () {
          c.default.showLog("OPPO获取设备信息、Manifest信息完成！");
          i(t);
        }).catch(function () {
          i(t);
        });
      } else {
        i(t);
      }
    });
  };
  return o([u], t);
}();
exports.default = f;