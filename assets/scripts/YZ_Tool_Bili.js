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
var c = function () {
  function t() {
    this._sysInfo = {};
    this._serverConfig = null;
  }
  Object.defineProperty(t.prototype, "SysInfo", {
    get: function () {
      return this._sysInfo;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "ServerConfig", {
    get: function () {
      return this._serverConfig;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.init = function () {
    if (n.default.IsBili) {
      s.default.showLog("哔哩 平台初始化完成 >>");
      this.initSystemInfo();
      a.utils.emitServerInitEvent();
    }
  };
  t.prototype.share = function (t) {
    if (t === undefined) {
      t = null;
    }
    bl.shareAppMessage({
      title: a.utils.config.otherconfig.shareTitle,
      imageUrl: a.utils.config.otherconfig.shareImgUrl,
      success: function () {
        s.default.showLog("bili 分享成功！");
        if (t) {
          t(true);
        }
      },
      fail: function () {
        s.default.showLog("bili 分享失败！");
        if (t) {
          t(false, "分享失败！");
        }
      }
    });
  };
  t.prototype.initSystemInfo = function () {
    if (n.default.IsBili) {
      this._sysInfo = bl.getSystemInfoSync();
    }
  };
  return o([l], t);
}();
exports.default = c;