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
exports.NativeIosCallBack = undefined;
var s = require("./AdAgent");
var r = require("./YZ_Constant");
var l = require("./PlatUtils");
var c = require("./Utils");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._className = "JNIHelper";
    e._videoCallback = null;
    e._showBannerTimerId = 0;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "ServerConfig", {
    get: function () {
      return c.utils.Tool_IOS.ServerConfig;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsNativeIOS) {
      cc.game.on("JNIMessage", function (e) {
        if (e.type == "VideoCallback" && t._videoCallback) {
          if (e.ret) {
            t._videoCallback(e.ret);
          } else {
            t._videoCallback(e.ret, e.message ? e.message : "视频播放失败！");
          }
        }
      });
    }
  };
  e.prototype.ShowBanner = function (t, e) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    if (l.default.IsNativeIOS) {
      d.default.showLog("AdAgentNative ShowBanner");
      jsb.reflection.callStaticMethod(this._className, "showBanner:", r.BannerLocationToString(t));
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    clearInterval(this._showBannerTimerId);
    jsb.reflection.callStaticMethod(this._className, "hideBanner:", r.BannerLocationToString(t));
  };
  e.prototype.ShowInterstitial = function () {
    var t = this;
    if (l.default.IsNativeIOS) {
      try {
        var e = 1;
        if (this.ServerConfig && this.ServerConfig.interstitial_delay_show_time) {
          e = this.ServerConfig.interstitial_delay_show_time;
        }
        d.default.showLog("AdAgentNative ShowInterstitial 延迟", e, "秒调用！");
        c.utils.delayCall(function () {
          jsb.reflection.callStaticMethod(t._className, "showInterstitial");
        }, e);
      } catch (i) {
        d.default.showLog(i);
      }
    }
  };
  e.prototype.ShowVideo = function (t) {
    if (l.default.IsNativeIOS) {
      d.default.showLog("AdAgentNative ShowVideo");
      this._videoCallback = t;
      try {
        jsb.reflection.callStaticMethod(this._className, "showVideo");
      } catch (e) {
        d.default.showLog(e);
        if (t) {
          t(false);
        }
      }
    }
  };
  e.prototype.showFullScreenVideo = function (t) {
    if (l.default.IsNativeIOS) {
      d.default.showLog("AdAgentNative ShowVideo");
      this._videoCallback = t;
      try {
        jsb.reflection.callStaticMethod(this._className, "showFullScreenVideo");
      } catch (e) {
        d.default.showLog(e);
        if (t) {
          t(false);
        }
      }
    }
  };
  return a([h], e);
}(s.default);
exports.default = f;
var _ = function () {
  function t() {}
  t.videoCallBack = function (t, e) {
    d.default.showLog("视频广告回调函数 ------>#result=" + t + " #msg=" + e ? e : "");
    if (t == "1") {
      cc.game.emit("JNIMessage", {
        type: "VideoCallback",
        ret: true
      });
    } else {
      cc.game.emit("JNIMessage", {
        type: "VideoCallback",
        ret: false,
        message: e
      });
    }
  };
  return t;
}();
exports.NativeIosCallBack = _;
window.NativeIosCallBack = _;