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
var l = require("./YwLogUtils");
var c = cc._decorator;
var d = c.ccclass;
c.property;
var u = "";
var h = function () {
  function t() {
    this.className = "";
    this._serverConfig = null;
    this._uid = "0";
    this._service_uid = "0";
    this.moreGameShowType = 0;
    this.showGameExitDialogType = 0;
    this.appList = "";
    this._reportLoginTime = 0;
    this._reportLoginInterval = 30;
    this.isReport = false;
    this._gameExitDialogNode = null;
    this.deviceInfo = "";
    this._reloadTimes = 6;
    this._curloadTimes = 0;
  }
  Object.defineProperty(t.prototype, "ServerConfig", {
    get: function () {
      return this._serverConfig;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.gameVersion = function () {
    return a.utils.config.nativeAndroidConfig.version;
  };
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
        this.reportLogin();
        return "0";
      }
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.reportLogin = function () {
    var t = this;
    if (!this.isReport) {
      this.isReport = true;
      var e = this;
      var i = new Date().getTime();
      var o = (i - this._reportLoginTime) / 1000;
      if (o > 0 && o < this._reportLoginInterval) {
        l.default.showLog("上报登录获取UID小于：" + this._reportLoginInterval + "秒");
      } else {
        this._reportLoginTime = i;
        var n = "http://apps.youlesp.com/gss?m=loginv2&device_data=" + encodeURIComponent(this.deviceInfo);
        a.utils.commomHttpRequest(n, function (i, o) {
          if (i) {
            if (o) {
              var n = JSON.parse(o);
              l.default.showLog(n);
              if (n.uid) {
                e._service_uid = "" + n.uid;
                l.default.showLog("服务器请求登录成功! _service_uid=" + e._service_uid);
                r.default.setItem(s.default.ST_SERVICE_UID, e._service_uid);
              }
              if (n.config) {
                t._serverConfig = a.utils.aesDecrypt(n.config);
                t.setLocalConfig(JSON.stringify(t._serverConfig));
              }
            }
          } else {
            l.default.showLog("获取数据失败1");
          }
          t.isReport = false;
        });
      }
    }
  };
  t.prototype.init = function () {
    var t = this;
    if (n.default.IsNativeAndroid) {
      if (!(u = this.getNativeData())) {
        return void l.default.showLog("没有获取到本地数据，组件初始化失败！");
      }
      var e = JSON.parse(u);
      a.utils.ServerConfig = e;
      this.deviceInfo = e.device_info;
      this.moreGameShowType = e.more_game_type;
      this.showGameExitDialogType = e.show_game_exit_dialog;
      this.appList = e.app_list;
      this._serverConfig = e;
      a.utils.emitServerInitEvent();
      if (n.default.IsNativeAndroid) {
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, function (e) {
          if (!(e.keyCode != cc.macro.KEY.escape && e.keyCode != cc.macro.KEY.back)) {
            if (n.default.IsNativeAndroid) {
              if (t.showGameExitDialogType == 1) {
                t.showGameExitDialog();
              } else {
                t.GameExit();
              }
            }
          }
        }, this);
      }
    }
  };
  t.prototype.showGameExitDialog = function () {
    if (!a.utils._isConfigInit) {
      l.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (this._gameExitDialogNode && cc.isValid(this._gameExitDialogNode)) {
      l.default.showLog("退出窗口还在。");
    } else if (a.utils.config.otherconfig.gameExitDialog) {
      var t = cc.instantiate(a.utils.config.otherconfig.gameExitDialog);
      if (t) {
        if (this._gameExitDialogNode && cc.isValid(this._gameExitDialogNode)) {
          this._gameExitDialogNode.destroy();
        }
        this._gameExitDialogNode = t;
        this._gameExitDialogNode.group = "default";
        cc.director.getScene().addChild(this._gameExitDialogNode, 9999);
      }
    } else {
      l.default.showLog("warn:未找到预制体 GameExitDialog, 请查看CommonUtils组件上是否赋值 !");
    }
  };
  t.prototype.GameExit = function () {
    if (n.default.IsNativeAndroid) {
      cc.log("AdAgentNative GameExit");
      try {
        jsb.reflection.callStaticMethod(this.jniClassName, "gameExit", "()V");
      } catch (t) {
        cc.log(t);
      }
    }
  };
  t.prototype.getMoreGameShowType = function () {
    try {
      this.moreGameShowType = jsb.reflection.callStaticMethod(this.jniClassName, "getMoreGameShowType", "()I");
    } catch (t) {
      l.default.showLog(t);
    }
  };
  t.prototype.getDeviceInfo = function () {
    try {
      this.deviceInfo = jsb.reflection.callStaticMethod(this.jniClassName, "getDeviceInfo", "()Ljava/lang/String;");
      l.default.showLog("获取原生平台手机设备信息：" + this.deviceInfo);
    } catch (t) {
      l.default.showLog(t);
    }
  };
  t.prototype.showMoreGames = function () {
    if (n.default.IsNativeAndroid) {
      l.default.showLog("AdAgentNative showMoreGame");
      try {
        jsb.reflection.callStaticMethod(this.jniClassName, "showNativeMoreGame", "()V");
      } catch (t) {
        cc.log(t);
      }
    }
  };
  t.prototype.commomHttpRequest = function (t, e) {
    if (a.utils._isConfigInit) {
      var i = e;
      var o = new XMLHttpRequest();
      o.timeout = 6000;
      var n = t + "&kyx=false&app_id=" + a.utils.config.nativeAndroidConfig.appID + "&channel=" + a.utils.config.nativeAndroidConfig.channel + "&device_uid=" + a.utils.Tool_Native.uid + "&uid=" + a.utils.Tool_Native.serviceId + "&game_type=2&time_stamp=" + new Date().getTime() + "&game_version=" + a.utils.config.nativeAndroidConfig.version + "&reqv=" + s.default.SERVER_VERSION;
      l.default.showLog("服务器地址:" + n);
      o.open("POST", n);
      o.send("app_list=" + this.appList);
      o.onreadystatechange = function () {
        l.default.showLog("请求状态改变, reaedyState=", o.readyState, "; status=", o.status);
        if (o.readyState == 4) {
          if (o.status == 200) {
            if (i) {
              i(true, a.utils.aesDecrypt(o.responseText));
            }
          } else if (i) {
            i(false, "");
          }
        }
        o.status;
      };
      o.ontimeout = function () {
        l.default.showLog("请求超时!");
        if (i) {
          i(false, "");
        }
      };
      o.onerror = function () {
        if (i) {
          i(false, "");
        }
      };
    } else {
      l.default.showLog("warn:本地数据未初始化!");
    }
  };
  t.prototype.setLocalConfig = function () {};
  t.prototype.getNativeData = function () {
    var t = "";
    try {
      t = jsb.reflection.callStaticMethod(this.jniClassName, "getLocalConfig", "()Ljava/lang/String;");
      l.default.showLog("获取原生客户端数据数据 : " + t);
    } catch (e) {
      l.default.showLog(e);
    }
    return t;
  };
  t.prototype.navigateToGame = function (t) {
    if (n.default.IsNativeAndroid) {
      try {
        jsb.reflection.callStaticMethod(this.jniClassName, "navigateToGame", "(Ljava/lang/String;)V", t);
      } catch (e) {
        l.default.showLog(e);
      }
    }
  };
  Object.defineProperty(t.prototype, "jniClassName", {
    get: function () {
      if (this.className) {
        return this.className;
      }
      try {
        this.className = jsb.reflection.callStaticMethod("aa.b.c.a", "a", "()Ljava/lang/String;");
      } catch (t) {}
      return this.className;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.getRecommondGameList = function () {
    if (n.default.IsNativeAndroid && a.utils.Tool_Native && a.utils.Tool_Native.ServerConfig) {
      return a.utils.Tool_Native.ServerConfig.jump_list;
    } else {
      return null;
    }
  };
  t.prototype.postLevel = function () {};
  t.prototype.postRecommentShowData = function () {};
  t.prototype.postDataByLocation = function (t, e, i) {
    if (i === undefined) {
      i = 0;
    }
  };
  t.prototype.sendEvent = function () {};
  t.prototype.sendEventNew = function (t, e, i, o) {
    if (e === undefined) {
      e = "default";
    }
    if (o === undefined) {
      o = true;
    }
  };
  t.prototype.sendEventV3 = function (t, e) {
    if (e === undefined) {
      e = "default";
    }
  };
  t.prototype.showToast = function (t) {
    if (n.default.IsNativeAndroid) {
      try {
        jsb.reflection.callStaticMethod(this.jniClassName, "showToast", "(Ljava/lang/String;)V", t);
      } catch (e) {
        l.default.showLog(e);
      }
    }
  };
  t.prototype.showPrivacyAgreement = function () {
    try {
      jsb.reflection.callStaticMethod(this.jniClassName, "showPrivacyAgreement", "()V");
    } catch (t) {
      l.default.showLog(t);
    }
  };
  t.prototype.showRealNameAuthPanel = function (t) {
    try {
      jsb.reflection.callStaticMethod(this.jniClassName, "showRealNameAuthPanel", "(Ljava/lang/String;)V", t);
    } catch (e) {
      l.default.showLog(e);
    }
  };
  t.prototype.realNameAuthResult = function (t) {
    try {
      jsb.reflection.callStaticMethod(this.jniClassName, "realNameAuthResult", "(Ljava/lang/String;)V", t);
    } catch (e) {
      l.default.showLog(e);
    }
  };
  t.prototype.realNameAuth = function (t, e, i) {
    if (a.utils._isConfigInit) {
      var o = i;
      var n = new XMLHttpRequest();
      n.timeout = 15000;
      var r = "https://apps.youlesp.com/gss?m=realNameAuth&time_stamp=" + new Date().getTime();
      var c = {
        kyx: false
      };
      c.app_id = a.utils.config.nativeAndroidConfig.appID;
      c.channel = a.utils.config.nativeAndroidConfig.channel;
      c.device_uid = a.utils.Tool_Native.uid;
      c.uid = a.utils.Tool_Native.serviceId;
      c.game_type = 2;
      c.device_data = this.deviceInfo;
      c.game_version = a.utils.config.nativeAndroidConfig.version;
      c.reqv = s.default.SERVER_VERSION;
      c.app_list = this.appList;
      c.id_card = t;
      c.real_name = e;
      l.default.showLog("服务器地址:" + r);
      l.default.showLog("请求参数:" + JSON.stringify(c));
      var d = JSON.stringify(c);
      n.open("POST", r);
      n.send("json_data=" + a.utils.aesEncrypt(d));
      l.default.showLog("json_data=:" + a.utils.aesEncrypt(d));
      n.onreadystatechange = function () {
        l.default.showLog("请求状态改变, reaedyState=", n.readyState, "; status=", n.status);
        if (n.readyState == 4) {
          if (n.status == 200) {
            if (o) {
              o(true, a.utils.aesDecrypt(n.responseText));
            }
          } else if (o) {
            o(false, "");
          }
        }
        n.status;
      };
      n.ontimeout = function () {
        l.default.showLog("请求超时!");
        if (o) {
          o(false, "");
        }
      };
      n.onerror = function () {
        if (o) {
          o(false, "");
        }
      };
    } else {
      l.default.showLog("warn:本地数据未初始化!");
    }
  };
  t.prototype.removeAdByPay = function () {
    try {
      var t = {
        pay_type: "remove_ad"
      };
      t.price = a.utils.getConfigByKey("remove_ad_price") || 1;
      t.pid = a.utils.getConfigByKey("remove_ad_pid") || -1;
      jsb.reflection.callStaticMethod(this.jniClassName, "purchaseIntentReq", "(Ljava/lang/String;)V", JSON.stringify(t));
    } catch (e) {
      l.default.showLog(e);
    }
  };
  t.prototype.jumpToHp = function () {
    if (n.default.IsNativeAndroid) {
      l.default.showLog("AdAgentNative jumpToHp");
      try {
        jsb.reflection.callStaticMethod(this.jniClassName, "jumpToHp", "()V");
      } catch (t) {
        cc.log(t);
      }
    }
  };
  return o([d], t);
}();
exports.default = h;