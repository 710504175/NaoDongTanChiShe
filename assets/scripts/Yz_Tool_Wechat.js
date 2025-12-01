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
    this.wechat = wx;
    this._gameBoxServerConfig = null;
    this._sysInfo = null;
    this._shareCallback = null;
    this._isShare = false;
    this._lastUpdateTime = 0;
    this._appIdList = [];
    this._jumpIds = "";
    this._luanchType = "";
    this.clue_token = "";
    this.wx_code = "";
    this._source_app_id = "";
    this._luanchData = "";
    this.passCount = 0;
    this.playCount = 0;
  }
  Object.defineProperty(t.prototype, "gameBoxServerConfig", {
    get: function () {
      return this._gameBoxServerConfig;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "SysInfo", {
    get: function () {
      return this._sysInfo;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.init = function (t) {
    var e = this;
    if (n.default.IsWechat) {
      try {
        this._sysInfo = this.wechat.getSystemInfoSync();
        c.default.showLog("微信小游戏平台信息: " + JSON.stringify(this.SysInfo));
      } catch (u) {}
      try {
        this._luanchData = l.default.getItem(r.default.ST_LUANCH_DATA);
        this._luanchType = l.default.getItem(r.default.ST_LUANCH_TYPE);
        var i = this.wechat.getLaunchOptionsSync();
        if (i) {
          c.default.showLog(">>获取到小程序启动参数：" + JSON.stringify(i));
        }
        if (this._luanchData && this._luanchType) {
          c.default.showLog("获取到本地缓存数据启动类型：" + this._luanchType);
          c.default.showLog("获取到本地缓存数据启动参数：" + this._luanchData);
        } else if (i) {
          if (i.scene) {
            c.default.showLog("获取到启动场景值：" + i.scene);
            this._luanchType = i.scene;
            l.default.setItem(r.default.ST_LUANCH_TYPE, this._luanchType);
          }
          if (i.query) {
            var o = JSON.stringify(i.query);
            this._luanchData = o;
            l.default.setItem(r.default.ST_LUANCH_DATA, this._luanchData);
            c.default.showLog("获取到小程序启动参数：" + o);
          }
          if (i.referrerInfo && JSON.stringify(i.referrerInfo) != "{}") {
            c.default.showLog("获取到小程序来源信息：" + JSON.stringify(i.referrerInfo));
            if (i.referrerInfo.appId) {
              c.default.showLog("获取到小程序启动来源的appId：" + i.referrerInfo.appId);
              this._source_app_id = i.referrerInfo.appId;
            }
          }
        }
      } catch (f) {
        c.default.showLog("获取到小程序启动参数异常");
      }
      if (t) {
        var d = JSON.parse(t);
        if (d && d.wechat) {
          h = JSON.stringify(d.wechat);
        }
      }
      s.default.login(function (t, e) {
        if (t) {
          c.default.showLog("微信服务器配置数据获取成功:" + JSON.stringify(a.utils.ServerConfig));
        } else {
          c.default.showLog("微信服务器配置数据获取失败, 使用本地配置! erroMsg=" + e);
        }
        if (a.utils.configIsNotNull()) {
          if (a.utils.checkConfigHasKey("shares")) {
            if (a.utils.getConfigByKey("shares").sy_title) {
              a.utils.config.otherconfig.shareTitle = a.utils.getConfigByKey("shares").sy_title;
            }
            if (a.utils.getConfigByKey("shares").sy_img) {
              a.utils.config.otherconfig.shareImgUrl = a.utils.getConfigByKey("shares").sy_img;
            }
          }
          if (a.utils.checkConfigHasKey("is_local_pos_id") && a.utils.getConfigBoolValue("is_local_pos_id")) {
            c.default.showLog("使用本地配置的广告ID");
          } else {
            c.default.showLog("使用服务器下发的广告ID");
            a.utils.config.wechatconfig.videoId = a.utils.getConfigStringValue("reward_video_pos_id", a.utils.config.wechatconfig.videoId);
            a.utils.config.wechatconfig.boxId = a.utils.getConfigStringValue("box_pos_id", a.utils.config.wechatconfig.boxId);
            if (a.utils.checkConfigHasKey("interstitial_configs")) {
              a.utils.config.wechatconfig.intersitialAdConfigs = a.utils.getConfigByKey("interstitial_configs");
            }
            if (a.utils.checkConfigHasKey("banner_configs")) {
              a.utils.config.wechatconfig.bannerAdConfigs = a.utils.getConfigByKey("banner_configs");
            }
            if (a.utils.checkConfigHasKey("native_customad_configs")) {
              for (var i = a.utils.getConfigByKey("native_customad_configs"), o = 0; o < i.length; o++) {
                c.default.showLog("获取到原生模版广告配置:" + i[o].location, ">>>>", JSON.stringify(i[o]));
                a.utils.config.wechatconfig.setCustomAdInfo(i[o].location, i[o]);
              }
            }
          }
        } else {
          a.utils.ServerConfig = JSON.parse(h);
        }
        a.utils.emitServerInitEvent();
      });
      this.wechat.showShareMenu();
      this.wechat.onShareAppMessage(this._getShareInfo.bind(this));
      this.wechat.onShow(function () {
        c.default.showLog("Wechat OnShow");
        if (e._isShare) {
          e._isShare = false;
          if (e._shareCallback) {
            e._shareCallback(true, "分享成功!");
          }
        }
        e._checkForUpdate();
        a.utils.emitCommonEvent(r.default.EC_OnShow);
      });
      this.wechat.onHide(function () {
        c.default.showLog("wechat onHide");
        a.utils.emitCommonEvent(r.default.EC_OnHide);
      });
      this._checkForUpdate();
    }
  };
  t.prototype._checkForUpdate = function () {
    var t = this;
    if (n.default.IsWechat) {
      if (new Date().getTime() - this._lastUpdateTime < 5000) {
        return void cc.log("检查更新太频繁!");
      }
      this._lastUpdateTime = new Date().getTime();
      if (this.isOverMinVersion("1.9.90")) {
        cc.log("检查更新......");
        var e = this.wechat.getUpdateManager();
        e.onCheckForUpdate(function (t) {
          if (t.hasUpdate) {
            cc.log("有新版本需要更新!");
          } else {
            cc.log("没有新版本！");
          }
        });
        e.onUpdateReady(function () {
          t.wechat.showModal({
            title: "更新提示",
            content: "新版本已经准备好，是否重启应用？",
            success: function (t) {
              if (t.confirm) {
                e.applyUpdate();
              }
            }
          });
        });
        e.onUpdateFailed(function () {
          cc.log("新版本下载失败！");
        });
      }
    }
  };
  t.prototype.navigateToMiniProgram = function (t, e, i) {
    if (n.default.IsWechat) {
      var o = e;
      this.wechat.navigateToMiniProgram({
        appId: t.indexOf(":") > -1 ? t.split(":")[0] : t,
        path: i || "",
        success: function () {
          if (o) {
            o(true);
          }
        },
        fail: function (e) {
          cc.log("跳转失败! id=" + t + "; res=" + JSON.stringify(e));
          if (o) {
            o(false);
          }
        }
      });
    }
  };
  t.prototype.getSystemInfo = function () {
    if (n.default.IsWechat) {
      return this.wechat.getSystemInfoSync();
    }
  };
  t.prototype.previewImage = function (t) {
    if (n.default.IsWechat) {
      this.wechat.previewImage({
        urls: [t]
      });
    }
  };
  t.prototype.share = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (n.default.IsWechat) {
      this._shareCallback = t;
      this._isShare = true;
      this.wechat.shareAppMessage(this._getShareInfo());
    }
  };
  t.prototype.postData = function () {};
  t.prototype.postDataByLocation = function (t, e, i) {
    if (i === undefined) {
      i = 0;
    }
  };
  t.prototype.postRecommentShowData = function () {};
  t.prototype._getShareInfo = function () {
    if (n.default.IsWechat) {
      return {
        title: a.utils.config.otherconfig.shareTitle,
        imageUrl: a.utils.config.otherconfig.shareImgUrl
      };
    } else {
      return {};
    }
  };
  t.prototype.isOverMinVersion = function (t) {
    var e = this.wechat.getSystemInfoSync().SDKVersion;
    return this._compareVersion(e, t) >= 0;
  };
  t.prototype._compareVersion = function (t, e) {
    t = t.split(".");
    e = e.split(".");
    for (var i = Math.max(t.length, e.length); t.length < i;) {
      t.push("0");
    }
    for (; e.length < i;) {
      e.push("0");
    }
    for (var o = 0; o < i; o++) {
      var n = parseInt(t[o]);
      var a = parseInt(e[o]);
      if (n > a) {
        return 1;
      }
      if (n < a) {
        return -1;
      }
    }
    return 0;
  };
  t.prototype.getRecommondGameList = function () {
    if (a.utils.checkConfigHasKey("jump_list")) {
      return a.utils.getConfigByKey("jump_list");
    } else {
      return null;
    }
  };
  t.prototype.checkAppId = function (t) {
    return a.utils.config.wechatconfig.jumpId.indexOf(t) > -1 || (cc.log("appId :", t, "不再配置列表中!"), false);
  };
  t.prototype.postLevel = function () {};
  t.prototype.sendEvent = function () {};
  t.prototype.showToast = function (t) {
    if (n.default.IsWechat) {
      this.wechat.showToast({
        title: t,
        icon: "none",
        duration: 2000,
        success: function (t) {
          console.log("" + t);
        },
        fail: function () {
          console.log("showToast调用失败");
        }
      });
    }
  };
  t.prototype.reportAttributedEvent = function () {};
  t.prototype.getDeviceInfo = function (t) {
    var e = this;
    return new Promise(function (i) {
      var o = e.SysInfo;
      if (o == null) {
        o = e.wechat.getSystemInfoSync();
      }
      t.device_model = o.model;
      t.device_manufactory = o.brand;
      t.screen_height = o.screenHeight;
      t.screen_width = o.screenWidth;
      t.language = o.language;
      t.os = o.platform;
      if (o.system.indexOf(" ") > -1) {
        t.os_version_release = o.system.substr(o.system.indexOf(" ") + 1);
      } else {
        t.os_version_release = o.system;
      }
      t.benchmarkLevel = o.benchmarkLevel;
      t.kyx_app_id = a.utils.config.wechatconfig.appID;
      if (-1 == t.uid) {
        e.wechat.login({
          success: function (e) {
            if (e.code) {
              c.default.showLog("微信登录成功！" + e.code);
              t.wx_code = e.code;
            } else {
              c.default.showLog("微信登录失败！" + e.errMsg);
            }
          },
          fail: function () {},
          complete: function () {
            i(t);
          }
        });
      } else {
        i(t);
      }
    });
  };
  return o([u], t);
}();
exports.default = f;