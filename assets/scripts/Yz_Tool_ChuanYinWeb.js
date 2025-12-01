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
var r = require("./YwLogUtils");
var l = cc._decorator;
var c = l.ccclass;
l.property;
var d = "";
var u = function () {
  function t() {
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
  Object.defineProperty(t.prototype, "ChuanYinWebSdk", {
    get: function () {
      return window.h5sdk;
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
    if (n.default.IsChuanYinWeb) {
      try {
        var i = {
          ga: {
            id: a.utils.config.chuanYinWebConfig.ga_id
          },
          adsense: {
            client: a.utils.config.chuanYinWebConfig.client_id,
            "data-ad-frequency-hint": "45s",
            "data-adbreak-test": a.utils.config.chuanYinWebConfig.test_ad_model,
            "data-ad-channel": "chuanyin_web",
            pauseCallback: function () {
              console.log("👩💻 my game paused");
              cc.game.pause();
            },
            resumeCallback: function () {
              r.default.showLog("👩💻 my game restart");
              cc.game.resume();
            },
            callback: function () {
              r.default.showLog("传音Web平台  Init callback");
              e.ChuanYinWebSdk.athenaSend("game_start", "my_flip_coin_game");
              e.ChuanYinWebSdk.adConfig({
                preloadAdBreaks: "on",
                onReady: function () {
                  e.ChuanYinWebSdk.adBreak({
                    type: "preroll",
                    name: "splash_ad",
                    adBreakDone: function (t) {
                      r.default.showLog("开屏广告调用完成 adBreakDone:" + JSON.stringify(t));
                    }
                  });
                }
              });
            }
          }
        };
        r.default.showLog("传音Web平台 Tool Init :" + JSON.stringify(i));
        this.ChuanYinWebSdk.init(a.utils.config.chuanYinWebConfig.appKey, "", "", "", "", i);
        if (t) {
          var o = JSON.parse(t);
          if (o && o.chuanyin_h5) {
            d = JSON.stringify(o.chuanyin_h5);
          }
        }
        s.default.login(function (t, e) {
          if (t) {
            r.default.showLog("传音Web服务器配置数据获取成功:" + JSON.stringify(a.utils.ServerConfig));
          } else {
            r.default.showLog("传音Web服务器配置数据获取失败, 使用本地配置! erroMsg=" + e);
          }
          if (a.utils.configIsNotNull()) {
            if (a.utils.checkConfigHasKey("is_local_pos_id") && a.utils.getConfigBoolValue("is_local_pos_id")) {
              r.default.showLog("使用本地配置的广告ID");
            } else {
              r.default.showLog("使用服务器下发的广告ID");
            }
          } else {
            a.utils.ServerConfig = JSON.parse(d);
          }
          a.utils.emitServerInitEvent();
        });
      } catch (l) {}
    }
  };
  t.prototype._checkForUpdate = function () {
    var t = this;
    if (n.default.IsChuanYinWeb) {
      if (new Date().getTime() - this._lastUpdateTime < 5000) {
        return void cc.log("检查更新太频繁!");
      }
      this._lastUpdateTime = new Date().getTime();
      if (this.isOverMinVersion("1.9.90")) {
        cc.log("检查更新......");
        var e = this.ChuanYinWebSdk.getUpdateManager();
        e.onCheckForUpdate(function (t) {
          if (t.hasUpdate) {
            cc.log("有新版本需要更新!");
          } else {
            cc.log("没有新版本！");
          }
        });
        e.onUpdateReady(function () {
          t.ChuanYinWebSdk.showModal({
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
    if (n.default.IsChuanYinWeb) {
      return this.ChuanYinWebSdk.getSystemInfoSync();
    }
  };
  t.prototype.previewImage = function (t) {
    if (n.default.IsChuanYinWeb) {
      this.ChuanYinWebSdk.previewImage({
        urls: [t]
      });
    }
  };
  t.prototype.share = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (n.default.IsChuanYinWeb) {
      this._shareCallback = t;
      this._isShare = true;
      this.ChuanYinWebSdk.shareAppMessage(this._getShareInfo());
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
    if (n.default.IsChuanYinWeb) {
      return {
        title: a.utils.config.otherconfig.shareTitle,
        imageUrl: a.utils.config.otherconfig.shareImgUrl
      };
    } else {
      return {};
    }
  };
  t.prototype.isOverMinVersion = function (t) {
    var e = this.ChuanYinWebSdk.getSystemInfoSync().SDKVersion;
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
  t.prototype.showToast = function () {
    n.default.IsChuanYinWeb;
  };
  t.prototype.reportAttributedEvent = function () {};
  t.prototype.getDeviceInfo = function (t) {
    return new Promise(function (e) {
      t.language = cc.sys.languageCode;
      t.os = cc.sys.os;
      t.kyx_app_id = a.utils.config.chuanYinWebConfig.appKey;
      e(t);
    });
  };
  return o([c], t);
}();
exports.default = u;