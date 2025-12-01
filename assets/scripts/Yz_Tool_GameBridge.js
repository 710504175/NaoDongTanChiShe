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
var s = require("./YwLogUtils");
var r = cc._decorator;
var l = r.ccclass;
r.property;
var c = "";
var d = function () {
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
  Object.defineProperty(t.prototype, "gameBridge", {
    get: function () {
      return window.GameBridgeSDK;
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
    if (n.default.IsGameBridgeWeb) {
      try {
        this.gameBridge.init().then(function () {
          console.warn("[init GameBridge Finsh]");
          a.utils.emitServerInitEvent();
        });
        s.default.showLog("GameBridgeWeb平台 Tool Init :");
        if (t) {
          var e = JSON.parse(t);
          if (e && e.gamebridge_h5) {
            c = JSON.stringify(e.gamebridge_h5);
            a.utils.ServerConfig = JSON.parse(c);
          }
        }
      } catch (i) {}
    }
  };
  t.prototype.navigateToMiniProgram = function () {};
  t.prototype.getSystemInfo = function () {
    if (n.default.IsGameBridgeWeb) {
      return {};
    }
  };
  t.prototype.previewImage = function () {
    n.default.IsGameBridgeWeb;
  };
  t.prototype.share = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (n.default.IsGameBridgeWeb) {
      this._shareCallback = t;
      this._isShare = true;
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
    if (n.default.IsGameBridgeWeb) {
      return {
        title: a.utils.config.otherconfig.shareTitle,
        imageUrl: a.utils.config.otherconfig.shareImgUrl
      };
    } else {
      return {};
    }
  };
  t.prototype.isOverMinVersion = function () {
    return true;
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
    n.default.IsGameBridgeWeb;
  };
  t.prototype.reportAttributedEvent = function () {};
  t.prototype.getDeviceInfo = function (t) {
    return new Promise(function (e) {
      t.language = cc.sys.languageCode;
      t.os = cc.sys.os;
      t.kyx_app_id = a.utils.config.gameBridgeWebConfig.appKey;
      e(t);
    });
  };
  return o([l], t);
}();
exports.default = d;