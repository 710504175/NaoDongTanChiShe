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
    this.qg = window.qg;
    this._sysInfo = null;
    this._nativeInsertAdClickTimes = 0;
    this._shortcutCreated = false;
    this._uid = "0";
    this._service_uid = "0";
    this._loginTime = 0;
    this._loginInterval = 30;
    this._reportLoginTime = 0;
    this._reportLoginInterval = 30;
    this.isReport = false;
    this._source = "";
    this._rec_game_banner = null;
    this._rec_game_portal = null;
  }
  Object.defineProperty(t.prototype, "SysInfo", {
    get: function () {
      return this._sysInfo;
    },
    set: function (t) {
      this._sysInfo = t;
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
  Object.defineProperty(t.prototype, "ShortcutCreated", {
    get: function () {
      return this._shortcutCreated;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "uid", {
    get: function () {
      return "0";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "serviceId", {
    get: function () {
      if (this._service_uid != "0") {
        return this._service_uid;
      } else {
        return "0";
      }
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.init = function (t) {
    var e = this;
    if (n.default.IsVIVO) {
      qg.isStartupByShortcut({
        success: function (t) {
          if (t) {
            c.default.showLog("通过桌面图标启动应用");
            e._source = "shortCut";
          } else {
            c.default.showLog("不是通过桌面图标启动应用");
          }
        }
      });
      if (t) {
        var i = JSON.parse(t);
        if (i && i.vivo) {
          h = JSON.stringify(i.vivo);
        }
      }
      this._service_uid = l.default.getItem(r.default.ST_SERVICE_UID);
      this._service_uid = this._service_uid ? this._service_uid : "0";
      this.SysInfo = this.qg.getSystemInfoSync();
      if (this.SysInfo) {
        c.default.showLog("VIVO 小游戏平台信息: " + JSON.stringify(this.SysInfo));
      }
      s.default.login(function (t) {
        if (t) {
          c.default.showLog("VIVO服务器配置数据获取成功: data = " + JSON.stringify(a.utils.ServerConfig));
        } else {
          c.default.showLog("VIVO服务器配置数据获取失败, 使用本地配置!");
        }
        if (a.utils.configIsNotNull()) {
          if (a.utils.checkConfigHasKey("is_local_pos_id") && a.utils.getConfigBoolValue("is_local_pos_id")) {
            c.default.showLog("使用本地配置的广告ID");
          } else {
            c.default.showLog("使用服务器下发的广告id");
            a.utils.config.vivoconfig.bannerId = a.utils.getConfigStringValue("banner_pos_id", a.utils.config.vivoconfig.bannerId);
            a.utils.config.vivoconfig.insertId = a.utils.getConfigStringValue("interstitial_pos_id", a.utils.config.vivoconfig.insertId);
            a.utils.config.vivoconfig.videoId = a.utils.getConfigStringValue("reward_video_pos_id", a.utils.config.vivoconfig.videoId);
            if (a.utils.checkConfigHasKey("native_interstitial_configs")) {
              a.utils.config.vivoconfig.nativeInsertIds = a.utils.getConfigByKey("native_interstitial_configs");
            }
            if (a.utils.checkConfigHasKey("native_banner_pos_ids")) {
              a.utils.config.vivoconfig.nativeBannerIds = a.utils.getConfigByKey("native_banner_pos_ids");
            }
            if (a.utils.checkConfigHasKey("native_icon_configs")) {
              a.utils.config.vivoconfig.nativeTryGameIds = a.utils.getConfigByKey("native_icon_configs");
            }
            if (a.utils.checkConfigHasKey("rec_game_banner_pos_id")) {
              a.utils.config.vivoconfig.recGameBannerId = a.utils.getConfigStringValue("rec_game_banner_pos_id");
            }
            if (a.utils.checkConfigHasKey("rec_portal_pos_id")) {
              a.utils.config.vivoconfig.recPortalId = a.utils.getConfigStringValue("rec_portal_pos_id");
            }
            if (a.utils.checkConfigHasKey("native_single_configs")) {
              a.utils.config.vivoconfig.nativeSingleAdIds = a.utils.getConfigByKey("native_single_configs");
            }
            if (a.utils.checkConfigHasKey("interstitial_configs")) {
              a.utils.config.vivoconfig.intersitialAdConfigs = a.utils.getConfigByKey("interstitial_configs");
            }
          }
          if (a.utils.checkConfigHasKey("native_banner_configs")) {
            for (var e = a.utils.getConfigByKey("native_banner_configs"), i = 0; i < e.length; i++) {
              c.default.showLog("获取到原生广告配置:" + e[i].location, ">>>>", JSON.stringify(e[i]));
              a.utils.config.vivoconfig.setNativeBannerInfo(e[i].location, e[i]);
            }
          }
          if (a.utils.checkConfigHasKey("native_customad_configs")) {
            var o = a.utils.getConfigByKey("native_customad_configs");
            for (i = 0; i < o.length; i++) {
              c.default.showLog("获取到原生模版广告配置:" + o[i].location, ">>>>", JSON.stringify(o[i]));
              a.utils.config.vivoconfig.setCustomAdInfo(o[i].location, o[i]);
            }
          }
        } else {
          a.utils.ServerConfig = JSON.parse(h);
        }
        a.utils.emitServerInitEvent();
      });
      this._nativeInsertAdClickTimes = l.default.getItem("NativeInsertAdClickTimes");
      if (l.default.getItem("LastDateTime") != new Date().toDateString()) {
        this._nativeInsertAdClickTimes = 0;
        l.default.setItem("NativeInsertAdClickTimes", 0);
      }
      if (this.isOverMiniVersion("1041")) {
        a.utils.registerServerInitEvent(function () {
          e.checkHasShortCut(function (t) {
            if (!t && a.utils.getConfigFloatValue("luanch_create_desktop", 0) > 0) {
              a.utils.SendEvent("组件初始化成功，弹出自动创建桌面！");
              c.default.showLog("组件初始化成功，" + a.utils.getConfigFloatValue("luanch_create_desktop") + "秒后弹出自动创建桌面！");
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
        }, this);
      }
    }
  };
  t.prototype.isOverMiniVersion = function (t) {
    return !!(n.default.IsVIVO && this.SysInfo && this.SysInfo.platformVersionCode) && this.SysInfo.platformVersionCode >= t;
  };
  t.prototype.createShortcut = function (t) {
    var e = t;
    if (n.default.IsVIVO && this.canCreateShortcut()) {
      var i = this;
      i.qg.installShortcut({
        success: function () {
          c.default.showLog("桌面图标创建成功！");
          i._shortcutCreated = true;
          if (e) {
            e(true);
          }
        },
        fail: function (t) {
          i._shortcutCreated = true;
          cc.log("vivo创建失败err" + t);
          if (e) {
            e(false);
          }
        },
        complete: function () {}
      });
    } else {
      cc.log("不能创建");
      if (e) {
        e(false);
      }
    }
  };
  t.prototype.canCreateShortcut = function () {
    return !!n.default.IsVIVO && this.isOverMiniVersion("1041");
  };
  t.prototype.countNativeInserClick = function () {
    this._nativeInsertAdClickTimes++;
    l.default.setItem("NativeInsertAdClickTimes", this._nativeInsertAdClickTimes);
  };
  t.prototype.share = function (t) {
    if (this.isOverMiniVersion("1052")) {
      this.qg.share();
      if (t) {
        t(true);
      }
    } else if (t) {
      t(false, "当前平台不支持");
    }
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
  t.prototype.postLevel = function () {};
  t.prototype.sendEvent = function () {};
  t.prototype.showToast = function (t) {
    if (n.default.IsVIVO) {
      qg.showToast({
        message: t,
        duration: 2000
      });
    }
  };
  t.prototype.canShowRecommend = function () {
    return !(!this.qg.createBoxBannerAd || !this.qg.createBoxPortalAd);
  };
  t.prototype.showRecBanner = function (t) {
    var e = this;
    if (!this.canShowRecommend()) {
      c.default.showLog("当前版本不支持显示官方互推！");
      return false;
    }
    if (a.utils.config.vivoconfig.recGameBannerId) {
      if (this._rec_game_banner) {
        this._rec_game_banner.show().then(function () {
          c.default.showLog("互推banner展示成功！");
          if (t) {
            a.utils.SendEvent("互推Banner展示成功，位置：" + t);
          }
        }).catch(function (t) {
          c.default.showLog("互推banner展示失败:" + t.errCode + "," + t.errMsg);
        });
      } else {
        this._rec_game_banner = this.qg.createBoxBannerAd({
          adUnitId: a.utils.config.vivoconfig.recGameBannerId
        });
        this._rec_game_banner.onLoad(function () {
          c.default.showLog("互推banner加载成功!");
        });
        this._rec_game_banner.show().then(function () {
          c.default.showLog("互推banner展示成功！");
        }).catch(function (t) {
          c.default.showLog("互推banner展示失败:" + t.errCode + "," + t.errMsg);
        });
        this._rec_game_banner.onError(function (t) {
          c.default.showLog("互推banner加载异常!", t.errCode + "," + t.errMsg);
          e._rec_game_banner.destroy();
          e._rec_game_banner = null;
        });
      }
    } else {
      c.default.showLog("VIVO 互推banner ID未配置！");
    }
  };
  t.prototype.hideRecBanner = function () {
    var t = this;
    if (this._rec_game_banner) {
      this._rec_game_banner.hide().then(function () {
        c.default.showLog("VIVO 互推banner 隐藏成功！");
      }).catch(function (e) {
        c.default.showLog("VIVO 互推banner 隐藏失败:" + e.errCode + "," + e.errMsg);
        t._rec_game_banner.destroy();
        t._rec_game_banner = null;
      });
    }
  };
  t.prototype.showGamePortal = function (t) {
    var e = this;
    if (t === undefined) {
      t = 200;
    }
    if (!this.canShowRecommend()) {
      c.default.showLog("当前版本不支持显示官方互推！");
      return false;
    }
    if (a.utils.config.vivoconfig.recPortalId) {
      if (this._rec_game_portal) {
        this.hideGamePortal();
      }
      this._rec_game_portal = this.qg.createBoxPortalAd({
        posId: a.utils.config.vivoconfig.recPortalId,
        image: "",
        marginTop: t / cc.winSize.height * this.SysInfo.screenHeight
      });
      this._rec_game_portal.onError(function (t) {
        c.default.showLog("盒子九宫格广告加载失败", JSON.stringify(t));
      });
      this._rec_game_portal.onClose(function () {
        c.default.showLog("close _rec_game_portal");
        if (!e._rec_game_portal.isDestroyed) {
          e._rec_game_portal.show();
        }
      });
      this._rec_game_portal.show().then(function () {
        c.default.showLog("show success _rec_game_portal");
      });
    } else {
      c.default.showLog("VIVO 互推九宫格 ID未配置！");
    }
  };
  t.prototype.hideGamePortal = function () {
    if (this._rec_game_portal) {
      this._rec_game_portal.hide().then(function () {
        c.default.showLog("hideGamePortal success");
      }).catch(function (t) {
        c.default.showLog("hideGamePortal fail with:" + t.errCode + "," + t.errMsg);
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
      t.os = "Android";
      t.os_version_release = o.osVersionName;
      i(t);
    });
  };
  return o([u], t);
}();
exports.default = f;