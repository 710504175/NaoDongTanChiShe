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
var l = require("./YwLogUtils");
var c = cc._decorator;
var d = c.ccclass;
c.property;
var u = "";
var h = function () {
  function t() {
    this.alipay = window.my;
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
    if (n.default.IsAlipay) {
      try {
        this._sysInfo = this.alipay.getSystemInfoSync();
        l.default.showLog("支付宝小游戏平台信息: " + JSON.stringify(this.SysInfo));
      } catch (i) {}
      if (t) {
        var e = JSON.parse(t);
        if (e && e.alipay) {
          u = JSON.stringify(e.alipay);
        }
      }
      s.default.login(function (t, e) {
        if (t) {
          l.default.showLog("支付宝服务器配置数据获取成功:" + JSON.stringify(a.utils.ServerConfig));
        } else {
          l.default.showLog("支付宝服务器配置数据获取失败, 使用本地配置! erroMsg=" + e);
        }
        if (a.utils.configIsNotNull()) {
          if (a.utils.checkConfigHasKey("is_local_pos_id") && a.utils.getConfigBoolValue("is_local_pos_id")) {
            l.default.showLog("使用本地配置的广告ID");
          } else {
            l.default.showLog("使用服务器下发的广告ID");
            a.utils.config.alipayConfig.videoId = a.utils.getConfigStringValue("reward_video_pos_id", a.utils.config.alipayConfig.videoId);
            a.utils.config.alipayConfig.insertId = a.utils.getConfigStringValue("interstitial_pos_id", a.utils.config.alipayConfig.insertId);
          }
        } else {
          a.utils.ServerConfig = JSON.parse(u);
        }
        a.utils.emitServerInitEvent();
      });
      this.alipay.onHide(function () {
        l.default.showLog("wechat onHide");
        a.utils.emitCommonEvent(r.default.EC_OnHide);
      });
    }
  };
  t.prototype._checkForUpdate = function () {
    var t = this;
    if (n.default.IsAlipay) {
      if (new Date().getTime() - this._lastUpdateTime < 5000) {
        return void cc.log("检查更新太频繁!");
      }
      this._lastUpdateTime = new Date().getTime();
      if (this.isOverMinVersion("1.9.90")) {
        cc.log("检查更新......");
        var e = this.alipay.getUpdateManager();
        e.onCheckForUpdate(function (t) {
          if (t.hasUpdate) {
            cc.log("有新版本需要更新!");
          } else {
            cc.log("没有新版本！");
          }
        });
        e.onUpdateReady(function () {
          t.alipay.showModal({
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
  t.prototype.navigateToMiniProgram = function () {};
  t.prototype.getSystemInfo = function () {
    if (n.default.IsAlipay) {
      return this.alipay.getSystemInfoSync();
    }
  };
  t.prototype.previewImage = function (t) {
    if (n.default.IsAlipay) {
      this.alipay.previewImage({
        urls: [t]
      });
    }
  };
  t.prototype.share = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (n.default.IsAlipay) {
      this._shareCallback = t;
      this._isShare = true;
      this.alipay.shareAppMessage(this._getShareInfo());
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
    if (n.default.IsAlipay) {
      return {
        title: a.utils.config.otherconfig.shareTitle,
        imageUrl: a.utils.config.otherconfig.shareImgUrl
      };
    } else {
      return {};
    }
  };
  t.prototype.isOverMinVersion = function (t) {
    var e = this.alipay.getSystemInfoSync().SDKVersion;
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
    if (n.default.IsAlipay) {
      this.alipay.showToast({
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
        o = e.alipay.getSystemInfoSync();
      }
      t.device_model = o.model;
      t.screen_height = o.screenHeight;
      t.screen_width = o.screenWidth;
      t.language = o.language;
      t.os = o.platform;
      if (o.system.indexOf(" ") > -1) {
        t.os_version_release = o.version.substr(o.version.indexOf(" ") + 1);
      } else {
        t.os_version_release = o.version;
      }
      t.kyx_app_id = a.utils.config.alipayConfig.appID;
      i(t);
    });
  };
  return o([d], t);
}();
exports.default = h;