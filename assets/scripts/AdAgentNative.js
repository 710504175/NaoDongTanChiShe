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
exports.NativeCallBack = undefined;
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
    e._videoCallback = null;
    e._showBannerTimerId = 0;
    e._showNativeIconTimerId = 0;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "_className", {
    get: function () {
      return c.utils.Tool_Native.jniClassName;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "ServerConfig", {
    get: function () {
      return c.utils.Tool_Native.ServerConfig;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsNativeAndroid) {
      cc.game.on("JNIMessage", function (e) {
        if (e.type == "VideoCallback" && t._videoCallback) {
          if (e.ret == 1) {
            if (t._videoCallback) {
              t._videoCallback(true);
            }
          } else if (t._videoCallback) {
            t._videoCallback(false, e.msg);
          }
          t._videoCallback = null;
        }
      });
    }
  };
  e.prototype.ShowBanner = function (t, e, i) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    if (i === undefined) {
      i = false;
    }
    if (l.default.IsNativeAndroid) {
      d.default.showLog("AdAgentNative ShowBanner");
      var o = c.utils.getConfigFloatValue("banner_refresh_time", 60);
      var n = {};
      n.location = t;
      n.isTimeRefresh = !!i;
      try {
        d.default.showLog("调用banner Json >>>" + JSON.stringify(n));
        jsb.reflection.callStaticMethod(this._className, "showBanner", "(Ljava/lang/String;)V", JSON.stringify(n));
      } catch (a) {
        d.default.showLog(a);
      }
      clearInterval(this._showBannerTimerId);
      this._showBannerTimerId = setInterval(function () {
        d.default.showLog("定时刷新显示Banner广告！location:" + t + "; args:" + JSON.stringify(e) + "; 间隔时间:" + o);
        this.ShowBanner(t, e, true);
      }.bind(this), 1000 * o);
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    d.default.showLog("AdAgentNative HideBanner");
    clearInterval(this._showBannerTimerId);
    jsb.reflection.callStaticMethod(this._className, "hideBanner", "(Ljava/lang/String;)V", t);
  };
  e.prototype.ShowInterstitial = function () {
    var t = this;
    if (l.default.IsNativeAndroid) {
      try {
        var e = c.utils.getConfigFloatValue("interstitial_delay_show_time", 0.5);
        d.default.showLog("AdAgentNative ShowInterstitial 延迟", e, "秒调用！");
        c.utils.delayCall(function () {
          jsb.reflection.callStaticMethod(t._className, "showInterstitial", "()V");
        }, e);
      } catch (i) {
        d.default.showLog(i);
      }
    }
  };
  e.prototype.showNativeTryGameWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsNativeAndroid) {
      d.default.showLog("AdAgentNative showNativeTryGameWidget");
      try {
        var e = c.utils.getConfigFloatValue("native_icon_refresh_time", 15);
        if (e < 3) {
          e = 15;
        }
        var i = {};
        if ("left" in t) {
          i.left = t.left;
        }
        if ("right" in t) {
          i.right = t.right;
        }
        if ("top" in t) {
          i.top = t.top;
        }
        if ("bottom" in t) {
          i.bottom = t.bottom;
        }
        if ("location" in t) {
          i.location = t.location;
        }
        i.winSizeWidth = cc.winSize.width;
        i.winSizeHeight = cc.winSize.height;
        jsb.reflection.callStaticMethod(c.utils.Tool_Native.jniClassName, "showNativeIcon", "(Ljava/lang/String;)V", JSON.stringify(i));
        clearInterval(this._showNativeIconTimerId);
        this._showNativeIconTimerId = setInterval(function () {
          d.default.showLog("定时刷新显示原生悬浮ICON广告！ args:" + t + "; 间隔时间:" + e);
          this.showNativeTryGameWidget(t);
        }.bind(this), 1000 * e);
      } catch (o) {
        d.default.showLog(o);
      }
    }
  };
  e.prototype.ShowVideo = function (t) {
    if (l.default.IsNativeAndroid) {
      d.default.showLog("AdAgentNative ShowVideo");
      this._videoCallback = t;
      try {
        jsb.reflection.callStaticMethod(this._className, "showVideo", "()V");
      } catch (e) {
        d.default.showLog(e);
        if (t) {
          t(false);
        }
      }
    }
  };
  e.prototype.showFullScreenVideo = function (t) {
    if (l.default.IsNativeAndroid) {
      d.default.showLog("AdAgentNative showFullScreenVideo");
      this._videoCallback = t;
      try {
        jsb.reflection.callStaticMethod(this._className, "showFullScreenVideo", "()V");
      } catch (e) {
        d.default.showLog(e);
        if (t) {
          t(false);
        }
      }
    }
  };
  e.prototype.hideNativeTryGameWidget = function () {
    if (l.default.IsNativeAndroid) {
      clearInterval(this._showNativeIconTimerId);
      return void jsb.reflection.callStaticMethod(this._className, "hideFloatIcon", "()V");
    }
  };
  return a([h], e);
}(s.default);
exports.default = f;
var _ = function () {
  function t() {}
  t.videoCallBack = function (t, e) {
    console.log("视频广告回调函数 ------>result=", t, " msg=", e);
    if (t == 1) {
      cc.game.emit("JNIMessage", {
        type: "VideoCallback",
        ret: true
      });
    } else {
      cc.game.emit("JNIMessage", {
        type: "VideoCallback",
        ret: false,
        msg: e || "暂无视频！"
      });
    }
  };
  t.sendEvent = function () {};
  t.sendEventNew = function () {};
  t.reportInsertClick = function () {};
  t.realNameAuth = function (t, e) {
    d.default.showLog("realNameAuth>>>> #idCard=" + t + " #realName=" + e);
    c.utils.Tool_Native.realNameAuth(t, e, function (t, e) {
      d.default.showLog("realNameAuth>>>>  #res=" + t + " #result=" + e);
      if (t) {
        if (e) {
          var i = JSON.parse(e);
          switch (i.code) {
            case 1:
              c.utils.showMsg(i.msg);
              c.utils.Tool_Native.realNameAuthResult(e);
              break;
            case 0:
              if (i.nonage == "0") {
                c.utils.setRealNameAuthLocalData("2");
              } else {
                c.utils.setRealNameAuthLocalData("1");
              }
              c.utils._isRealNameAuth = true;
              if (i.msg) {
                c.utils.showMsg(i.msg);
              }
              c.utils.Tool_Native.realNameAuthResult(e);
              c.utils.scheduleOnce(function () {
                c.utils.emitRealNameAuthCloseEvent();
              }, 0.5);
              break;
            case 2:
              c.utils.setRealNameAuthLocalData("2");
              c.utils.Tool_Native.realNameAuthResult(e);
          }
        } else {
          c.utils.Tool_Native.realNameAuthResult(JSON.stringify({
            code: "-1",
            msg: "请求失败，请重新提交验证！"
          }));
          c.utils.showMsg("请求失败，请重新提交验证！");
        }
      } else {
        c.utils.showMsg("请求失败，请重新提交验证！");
        c.utils.Tool_Native.realNameAuthResult(JSON.stringify({
          code: "-1",
          msg: "请求失败，请重新提交验证！"
        }));
      }
    });
  };
  t.purchaseCallBack = function (t, e) {
    console.log("支付回调函数 ------>result=", t, " msg=", e);
    if (t == 1) {
      cc.director.emit(r.default.YZ_PAY_MESSAGE, {
        type: r.default.YZ_PAY_SUCCESS,
        msg: e || "Pay successful！"
      });
    } else {
      cc.director.emit(r.default.YZ_PAY_MESSAGE, {
        type: r.default.YZ_PAY_FAIL,
        msg: e || "Pay failed！"
      });
    }
  };
  return t;
}();
exports.NativeCallBack = _;
cc.NativeCallBack = _;