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
    this.className = "JNIHelper";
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
  }
  Object.defineProperty(t.prototype, "ServerConfig", {
    get: function () {
      return this._serverConfig;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.gameVersion = function () {
    return a.utils.config.nativeIoSConfig.version;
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
        var n = "https://apps.youlesp.com/gss?m=login&device_data=" + encodeURIComponent(this.deviceInfo);
        a.utils.commomHttpRequest(n, function (i, o) {
          if (i) {
            if (o) {
              var n = JSON.parse(o);
              l.default.showLog("data=" + o);
              l.default.showLog("result=" + n);
              l.default.showLog("result.uid=" + n.uid);
              if (n.uid) {
                e._service_uid = "" + n.uid;
                l.default.showLog("服务器请求登录成功! _service_uid=" + e._service_uid);
                r.default.setItem(s.default.ST_SERVICE_UID, e._service_uid);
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
  t.prototype.init = function (t) {
    if (n.default.IsNativeIOS) {
      if (t) {
        var e = JSON.parse(t);
        if (e && e.ios) {
          l.default.showLog("本地配置数据:" + JSON.stringify(e.ios));
          u = JSON.stringify(e.ios);
        }
      }
      this._service_uid = r.default.getItem(s.default.ST_SERVICE_UID);
      this._service_uid = this._service_uid ? this._service_uid : "0";
      this._loadConfig();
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
    if (n.default.IsNativeIOS) {
      cc.log("AdAgentNative GameExit");
      try {
        jsb.reflection.callStaticMethod(this.className, "gameExit");
      } catch (t) {
        cc.log(t);
      }
    }
  };
  t.prototype.getMoreGameShowType = function () {
    try {
      this.moreGameShowType = jsb.reflection.callStaticMethod(this.className, "getMoreGameShowType", "()I");
    } catch (t) {
      l.default.showLog(t);
    }
  };
  t.prototype.getDeviceInfo = function () {
    try {
      this.deviceInfo = jsb.reflection.callStaticMethod(this.className, "getDeviceInfo", "()Ljava/lang/String;");
      l.default.showLog("获取原生平台手机设备信息：" + this.deviceInfo);
    } catch (t) {
      l.default.showLog(t);
    }
  };
  t.prototype.showMoreGames = function () {
    if (n.default.IsNativeIOS) {
      l.default.showLog("AdAgentNative showMoreGame");
      try {
        jsb.reflection.callStaticMethod(this.className, "showNativeMoreGame", "()V");
      } catch (t) {
        cc.log(t);
      }
    }
  };
  t.prototype._loadConfig = function () {
    var t = this;
    if (n.default.IsNativeIOS) {
      a.utils.commomHttpRequest("https://apps.youlesp.com/gss?m=g", function (e, i) {
        if (e) {
          l.default.showLog("原生IOS服务器配置数据获取成功: data = " + i);
          if (i) {
            var o = JSON.parse(i);
            if (o) {
              if (a.utils.DebugLoacalConfig) {
                l.default.showLog("开启了本地数据测试，使用本地配置!");
              } else {
                t._serverConfig = o;
              }
            } else {
              l.default.showLog("原生安卓服务器配置数据不是合法的JSON数据, 使用本地配置!");
            }
          }
        } else {
          l.default.showLog("原生安卓服务器配置数据获取失败, 使用本地配置!");
        }
        if (t._serverConfig) {
          if (t._serverConfig.is_local_pos_id) {
            t._serverConfig.reward_video_pos_id = a.utils.config.nativeIoSConfig.videoId;
            t._serverConfig.banner_pos_id = a.utils.config.nativeIoSConfig.bannerId;
            t._serverConfig.interstitial_pos_id = a.utils.config.nativeIoSConfig.insertId;
            l.default.showLog("使用本地配置的广告ID");
          } else {
            l.default.showLog("使用服务器下发的广告id");
            a.utils.config.nativeIoSConfig.bannerId = t._serverConfig.banner_pos_id;
            a.utils.config.nativeIoSConfig.insertId = t._serverConfig.interstitial_pos_id;
            a.utils.config.nativeIoSConfig.videoId = t._serverConfig.reward_video_pos_id;
          }
        } else {
          t._serverConfig = JSON.parse(u);
        }
        l.default.showLog("执行IOS >>> 初始化");
        jsb.reflection.callStaticMethod(t.className, "init:", JSON.stringify(t._serverConfig));
        a.utils.emitServerInitEvent();
      });
    }
  };
  t.prototype.commomHttpRequest = function (t, e) {
    if (a.utils._isConfigInit) {
      var i = e;
      var o = new XMLHttpRequest();
      o.timeout = 6000;
      var n = t + "&kyx=false&app_id=" + a.utils.config.nativeAndroidConfig.appID + "&channel=" + a.utils.config.nativeAndroidConfig.channel + "&device_uid=" + a.utils.Tool_Native.uid + "&uid=" + a.utils.Tool_Native.serviceId + "&game_type=2&time_stamp=" + new Date().getTime();
      l.default.showLog("服务器地址:" + n);
      o.open("POST", n);
      o.send("app_list=" + this.appList);
      o.onreadystatechange = function () {
        l.default.showLog("请求状态改变, reaedyState=", o.readyState, "; status=", o.status);
        if (o.readyState == 4 && o.status == 200 && i) {
          i(true, o.responseText);
        }
        if (o.status != 200 && i) {
          i(false, "");
        }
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
  t.prototype.setLocalConfig = function (t) {
    try {
      l.default.showLog("设置原生客户端数据数据" + t);
      jsb.reflection.callStaticMethod(this.className, "setLocalConfig", "(Ljava/lang/String;)V", t);
    } catch (e) {
      l.default.showLog(e);
    }
  };
  t.prototype.getNativeData = function () {
    var t = "";
    try {
      t = jsb.reflection.callStaticMethod(this.className, "getLocalConfig");
      l.default.showLog("获取原生客户端数据数据 : " + t);
    } catch (e) {
      l.default.showLog(e);
    }
    return t;
  };
  t.prototype.navigateToGame = function (t) {
    if (n.default.IsNativeIOS) {
      try {
        jsb.reflection.callStaticMethod(this.className, "navigateToGame:", t);
      } catch (e) {
        l.default.showLog(e);
      }
    }
  };
  t.prototype.getRecommondGameList = function () {
    if (n.default.IsNativeIOS && a.utils.Tool_IOS && a.utils.Tool_IOS.ServerConfig) {
      return a.utils.Tool_IOS.ServerConfig.jump_list;
    } else {
      return null;
    }
  };
  t.prototype.postLevel = function (t, e, i) {
    if (n.default.IsNativeIOS) {
      var o = "https://report.youletd.com/gss?m=rlevel&level_id=" + t + "&level_name=" + encodeURIComponent(i) + "&status=" + e;
      a.utils.commomHttpRequest(o, function (t) {
        if (t) {
          l.default.showLog("关卡数据上报成功！");
        } else {
          l.default.showLog("关卡数据上报失败！");
        }
      }.bind(this));
    }
  };
  t.prototype.sendEvent = function (t) {
    if (n.default.IsNativeIOS) {
      var e = "https://report.youletd.com/gss?m=revent&event=" + encodeURIComponent(t);
      a.utils.commomHttpRequest(e, function (t) {
        if (t) {
          l.default.showLog("上报自定义事件成功！");
        } else {
          l.default.showLog("上报自定义事件失败！");
        }
      }.bind(this));
    }
  };
  t.prototype.showToast = function (t) {
    if (n.default.IsNativeIOS) {
      console.log("showToast >>>>>");
      jsb.reflection.callStaticMethod(this.className, "showToast:", t);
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
      c.app_id = a.utils.config.nativeIoSConfig.appID;
      c.channel = "ios";
      c.device_uid = this.uid;
      c.uid = this.serviceId;
      c.game_type = 2;
      c.device_data = this.deviceInfo;
      c.game_version = a.utils.config.nativeIoSConfig.version;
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
  return o([d], t);
}();
exports.default = h;