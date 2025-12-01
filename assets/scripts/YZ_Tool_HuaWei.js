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
var s = require("./YZ_Constant");
var r = require("./YZ_LocalStorage");
var l = require("./YouWanAnalytics");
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
    this._reportLoginTime = 0;
    this._reportLoginInterval = 30;
    this.isReport = false;
    this._source = "";
    this._luanchType = "";
    this._luanchData = "";
    this.isReportActive = false;
    this.yz_conversion_type = "";
    this.passCount = 0;
    this.playCount = 0;
    this._is_login = false;
    this._isShowLogin = false;
    this._loging = false;
    this.isRequestLogin = false;
  }
  Object.defineProperty(t.prototype, "SysInfo", {
    get: function () {
      return this._sysInfo;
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
  t.prototype.init = function (t) {
    var e = this;
    if (n.default.IsHuaWei) {
      if (t) {
        var i = JSON.parse(t);
        if (i && i.huawei) {
          h = JSON.stringify(i.huawei);
        }
      }
      this._sysInfo = this.qg.getSystemInfoSync();
      if (this._sysInfo) {
        c.default.showLog("huawei 小游戏平台信息: " + JSON.stringify(this.SysInfo));
      }
      var o = this.qg.getLaunchOptionsSync();
      this._luanchData = r.default.getItem(s.default.ST_LUANCH_DATA);
      this._luanchType = r.default.getItem(s.default.ST_LUANCH_TYPE);
      if (this._luanchData && this._luanchType) {
        c.default.showLog("获取到本地缓存数据启动类型：" + this._luanchType);
        c.default.showLog("获取到本地缓存数据启动参数：" + this._luanchData);
      } else if (o) {
        try {
          if (o.referrerInfo && JSON.stringify(o.referrerInfo) != "{}") {
            var d = o.referrerInfo;
            c.default.showLog("获取到小程序启动来源信息：" + JSON.stringify(d));
            this._luanchType = d.type;
            r.default.setItem(s.default.ST_LUANCH_TYPE, this._luanchType);
          }
          if (o.query && JSON.stringify(o.query) != "{}") {
            var u = JSON.parse(o.query);
            var f = JSON.stringify(u);
            this._luanchData = f;
            this.yz_conversion_type = u.yz_conversion_type;
            r.default.setItem(s.default.ST_LUANCH_DATA, this._luanchData);
            c.default.showLog("获取到小程序启动参数：" + f + " 回传类型：" + this.yz_conversion_type);
          }
        } catch (_) {
          c.default.showLog("获取到小程序启动参数异常");
        }
      }
      l.default.login(function (t) {
        if (t) {
          c.default.showLog("Huawei服务器配置数据获取成功: data = " + JSON.stringify(a.utils.ServerConfig));
        } else {
          c.default.showLog("Huawei服务器配置数据获取失败, 使用本地配置!");
        }
        if (a.utils.configIsNotNull()) {
          if (a.utils.checkConfigHasKey("is_local_pos_id") && a.utils.getConfigBoolValue("is_local_pos_id")) {
            c.default.showLog("使用本地配置的广告ID");
          } else {
            c.default.showLog("使用服务器下发的广告id");
            a.utils.config.huaweiConfig.bannerId = a.utils.getConfigStringValue("banner_pos_id", a.utils.config.huaweiConfig.bannerId);
            a.utils.config.huaweiConfig.insertId = a.utils.getConfigStringValue("interstitial_pos_id", a.utils.config.huaweiConfig.insertId);
            a.utils.config.huaweiConfig.videoId = a.utils.getConfigStringValue("reward_video_pos_id", a.utils.config.huaweiConfig.videoId);
            if (a.utils.checkConfigHasKey("native_interstitial_configs")) {
              a.utils.config.huaweiConfig.nativeInsertIds = a.utils.getConfigByKey("native_interstitial_configs");
            }
            if (a.utils.checkConfigHasKey("native_banner_pos_ids")) {
              a.utils.config.huaweiConfig.nativeBannerIds = a.utils.getConfigByKey("native_banner_pos_ids");
            }
            if (a.utils.checkConfigHasKey("native_icon_configs")) {
              a.utils.config.huaweiConfig.nativeTryGameIds = a.utils.getConfigByKey("native_icon_configs");
            }
            if (a.utils.checkConfigHasKey("native_splash_id")) {
              a.utils.config.huaweiConfig.nativeSplashId = a.utils.getConfigByKey("native_splash_id");
            }
          }
          if (a.utils.checkConfigHasKey("native_banner_configs")) {
            for (var i = a.utils.getConfigByKey("native_banner_configs"), o = 0; o < i.length; o++) {
              c.default.showLog("获取到原生广告配置:" + i[o].location, ">>>>", JSON.stringify(i[o]));
              a.utils.config.huaweiConfig.setNativeBannerInfo(i[o].location, i[o]);
            }
          }
          if (!a.utils.getConfigBoolValue("is_login")) {
            e._is_login = true;
          }
          e._isShowLogin = true;
          if (e.isRequestLogin) {
            e.login();
          }
        } else {
          a.utils.ServerConfig = JSON.parse(h);
        }
        cc.director.emit("IsDataInit");
        a.utils.emitServerInitEvent();
      });
      this._nativeInsertAdClickTimes = r.default.getItem("NativeInsertAdClickTimes");
      if (r.default.getItem("LastDateTime") != new Date().toDateString()) {
        this._nativeInsertAdClickTimes = 0;
        r.default.setItem("NativeInsertAdClickTimes", 0);
      }
    }
  };
  t.prototype.isOverMiniVersion = function (t) {
    return !!(n.default.IsHuaWei && this._sysInfo && this._sysInfo.platformVersionCode) && this._sysInfo.platformVersionCode >= t;
  };
  t.prototype.createShortcut = function (t) {
    var e = t;
    if (n.default.IsHuaWei && this.canCreateShortcut()) {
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
    return !!n.default.IsHuaWei && this.isOverMiniVersion("1041");
  };
  t.prototype.countNativeInserClick = function () {
    this._nativeInsertAdClickTimes++;
    r.default.setItem("NativeInsertAdClickTimes", this._nativeInsertAdClickTimes);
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
  t.prototype.sendEvent = function (t) {
    if (n.default.IsHuaWei) {
      var e = "http://report.youlesp.com/gss?m=revent&event=" + encodeURIComponent(t);
      a.utils.commomHttpRequest(e, function (t) {
        if (t) {
          c.default.showLog("上报自定义事件成功！");
        } else {
          c.default.showLog("上报自定义事件失败！");
        }
      }.bind(this));
    }
  };
  t.prototype.showToast = function (t) {
    if (n.default.IsHuaWei) {
      qg.showToast({
        message: t,
        duration: 2000
      });
    }
  };
  t.prototype.GameExit = function () {
    if (n.default.IsHuaWei) {
      c.default.showLog("GameExit");
      try {
        qg.exitApplication({
          success: function () {
            console.log("exitApplication success");
          },
          fail: function () {
            console.log("exitApplication fail");
          },
          complete: function () {
            console.log("exitApplication complete");
          }
        });
      } catch (t) {
        cc.log(t);
      }
    }
  };
  t.prototype.login = function () {
    var t = this;
    c.default.showLog("huawei login");
    this.isRequestLogin = true;
    if (this._isShowLogin && !this._loging) {
      this._loging = true;
      if (this._is_login) {
        this._loging = false;
        this.showToast("登录成功！");
        cc.game.emit(s.default.ST_LOGIN_SUCCESS);
        return void c.default.showLog("已经登录过不再重新登录！");
      }
      this.qg.gameLogin({
        forceLogin: 1,
        appid: a.utils.config.huaweiConfig.appID,
        success: function (e) {
          t._loging = false;
          t.showToast("登录成功！");
          cc.game.emit(s.default.ST_LOGIN_SUCCESS);
          c.default.showLog("Game login success:" + e);
          t._is_login = true;
        },
        fail: function (e, i) {
          t._loging = false;
          t.showToast("登录失败！");
          cc.game.emit(s.default.ST_LOGIN_FAIL);
          c.default.showLog("Game login fail:" + e + ", code:" + i);
        }
      });
      this.isRequestLogin = false;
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
      if (o.system.indexOf(" ") > -1) {
        t.os_version_release = o.system.substr(o.system.indexOf(" ") + 1);
      } else {
        t.os_version_release = o.system;
      }
      i(t);
    });
  };
  return o([u], t);
}();
exports.default = f;