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
var l = require("./EventAdInfo");
var c = require("./YwLogUtils");
var d = cc._decorator;
var u = d.ccclass;
d.property;
var h = function () {
  function t() {}
  Object.defineProperty(t, "MAIN_URL", {
    get: function () {
      if (n.default.IsWechat || n.default.IsDouyin || n.default.IsQQ || n.default.IsChuanYinWeb || n.default.IsKwai || n.default.IsAlipay) {
        return "https://apps.youlesp.com/";
      } else {
        return "http://apps.youlesp.com/";
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "LOGIN_URL", {
    get: function () {
      return this.MAIN_URL + "as/login/v2";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "EVENT_AD_URL", {
    get: function () {
      return this.MAIN_URL + "ae/ad";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "EVENT_URL", {
    get: function () {
      return this.MAIN_URL + "ae/event";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "EVENT_LEVEL_URL", {
    get: function () {
      return this.MAIN_URL + "ae/glevel";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "_yw_uid", {
    get: function () {
      return parseInt(r.default.getItem(s.default.ST_YOUWAN_UID, "-1"));
    },
    enumerable: false,
    configurable: true
  });
  t.login = function (t) {
    var e = this;
    this.showLog("调用登录接口");
    if (this.checkSwitch()) {
      var i = {};
      this.getStaticParame(i);
      this.getDeviceInfo(i).then(function () {
        e.connect(e.LOGIN_URL, i, function (i, o) {
          if (i && o.data) {
            e.showLog("登录成功! >>result:" + JSON.stringify(o));
            e.showLog(" #uid=" + o.data.uid);
            r.default.setItem(s.default.ST_YOUWAN_UID, o.data.uid);
            if (o.app_data) {
              a.utils.ServerConfig = JSON.parse(a.utils.aesDecrypt(o.app_data));
              c.default.showLogToLogView = a.utils.getConfigBoolValue("is_show_log_view", false);
              c.default.showLogToConsole = a.utils.getConfigBoolValue("show_log_to_console", false);
            }
            e.startEventAdTask();
          } else {
            e.showLog("登录失败!");
          }
          if (t) {
            t(i, o);
          }
        });
      }).catch(function () {
        if (t) {
          t(false, "登录失败，获取设备信息异常！");
        }
      });
    }
  };
  t.startEventAdTask = function () {
    var t = this;
    setInterval(function () {
      t.processEventAdQueue();
    }, 10000);
  };
  t.processEventAdQueue = function () {
    var t = this;
    if (!this.isProcessQueue && this.eventAdList.length > 0) {
      this.showLog("处理广告事件队列：#length=" + this.eventAdList.length + " #isProcessQueue=" + this.isProcessQueue);
      this.isProcessQueue = true;
      var e = this.eventAdList.length;
      var i = {
        ad_data: []
      };
      this.getStaticParame(i);
      for (var o = 0; o < this.eventAdList.length; o++) {
        i.ad_data[o] = this.eventAdList[o].toJsonData();
      }
      this.connect(this.EVENT_AD_URL, i, function (i) {
        if (i) {
          t.eventAdList.splice(0, e);
          t.showLog("上报广告事件队列成功!");
        } else {
          t.showLog("上报广告事件队列失败！");
        }
        t.isProcessQueue = false;
      });
    }
  };
  t.EventAd = function (t, e) {
    if (this.checkSwitch()) {
      var i = new l.EventAdInfo(t, e);
      this.eventAdList.push(i);
    }
  };
  t.EventAdWithObj = function (t, e, i) {
    if (this.checkSwitch()) {
      var o = new l.EventAdInfo(t, e, i);
      this.eventAdList.push(o);
    }
  };
  t.getStaticParame = function (t) {
    t.app_id = a.utils.config.otherconfig.yw_app_id;
    t.sdk_version = a.utils.utilsVersion;
    t.app_type = 3;
    t.country = "CN";
    t.uuid = r.default.getItem(s.default.ST_UUID, "") || a.utils.generateUUID();
    t.uid = r.default.getItem(s.default.ST_YOUWAN_UID, -1);
    t.is_aes = true;
    if (n.default.IsWechat) {
      t.channel = "wechat";
      t.app_version = a.utils.config.wechatconfig.version;
    } else if (n.default.IsVIVO) {
      t.channel = "vivo";
      t.app_version = a.utils.config.vivoconfig.version;
    } else if (n.default.IsOPPO) {
      t.channel = "oppo";
      t.app_version = a.utils.config.oppoconfig.version;
    } else if (n.default.IsKwai) {
      t.channel = "kuaishou";
      t.app_version = a.utils.config.kwaiConfig.version;
    } else if (n.default.IsDouyin) {
      t.channel = "toutiao";
      t.app_version = a.utils.config.douyinconfig.version;
    } else if (n.default.IsXiaoMi) {
      t.channel = "xiaomi";
      t.app_version = a.utils.config.douyinconfig.version;
    } else if (n.default.IsHuaWei) {
      t.channel = "huawei";
      t.app_version = a.utils.config.douyinconfig.version;
    } else if (n.default.IsQQ) {
      t.channel = "qq";
      t.app_version = a.utils.config.qqconfig.version;
    } else if (n.default.IsAlipay) {
      t.channel = "alipay";
      t.app_version = a.utils.config.alipayConfig.version;
    } else if (n.default.IsChuanYinWeb) {
      t.channel = "chuanyin";
      t.app_version = a.utils.config.chuanYinWebConfig.version;
    }
  };
  t.getDeviceInfo = function (t) {
    return new Promise(function (e, i) {
      if (a.utils.cur_tool && a.utils.cur_tool.getDeviceInfo) {
        a.utils.cur_tool.getDeviceInfo(t).then(function () {
          c.default.showLog("获取设备信息结束");
          e(t);
        });
      } else {
        i("获取设备信息失败！");
      }
    });
  };
  t.EventWithName = function (t) {
    var e = this;
    this.showLog("上报自定义事件:" + t);
    if (this.checkSwitch()) {
      if (n.default.IsNativeAndroid && a.utils.Tool_Native) {
        jsb.reflection.callStaticMethod(a.utils.Tool_Native.jniClassName, "eventWithName", "(Ljava/lang/String;)V", t);
      } else {
        var i = {};
        i.event_key = t;
        i.event_type = 2;
        i.event_value_type = 0;
        this.getStaticParame(i);
        this.connect(this.EVENT_URL, i, function (i) {
          if (i) {
            e.showLog("上报自定义事件成功:" + t);
          } else {
            e.showLog("上报自定义事件失败:" + t);
          }
        });
      }
    }
  };
  t.EventWithNameAndStringValue = function (t, e) {
    var i = this;
    this.showLog("上报带字符串参数自定义事件:#name=" + t + " #value=" + e);
    if (this.checkSwitch()) {
      if (n.default.IsNativeAndroid && a.utils.Tool_Native) {
        jsb.reflection.callStaticMethod(a.utils.Tool_Native.jniClassName, "eventWithNameAndStringValue", "(Ljava/lang/String;Ljava/lang/String;)V", t, e);
      } else {
        var o = {};
        o.event_key = t;
        o.event_value = e;
        o.event_type = 2;
        o.event_value_type = 2;
        this.getStaticParame(o);
        this.connect(this.EVENT_URL, o, function (e) {
          if (e) {
            i.showLog("上报自定义事件成功:" + t);
          } else {
            i.showLog("上报自定义事件失败:" + t);
          }
        });
      }
    }
  };
  t.EventWithNameAndIntValue = function (t, e) {
    var i = this;
    this.showLog("上报带数字参数自定义事件:#name=" + t + " #value=" + e);
    if (this.checkSwitch()) {
      if (n.default.IsNativeAndroid && a.utils.Tool_Native) {
        jsb.reflection.callStaticMethod(a.utils.Tool_Native.jniClassName, "eventWithNameAndIntValue", "(Ljava/lang/String;I)V", t, e);
      } else {
        var o = {};
        o.event_key = t;
        o.event_value = e;
        o.event_type = 2;
        o.event_value_type = 1;
        this.getStaticParame(o);
        this.connect(this.EVENT_URL, o, function (e) {
          if (e) {
            i.showLog("上报自定义事件成功:" + t);
          } else {
            i.showLog("上报自定义事件失败:" + t);
          }
        });
      }
    }
  };
  t.EventWithNameAndJsonValue = function (t, e) {
    var i = this;
    this.showLog("上报带JSON对象参数自定义事件:#name=" + t + " #value=" + JSON.stringify(e));
    if (this.checkSwitch()) {
      if (n.default.IsNativeAndroid && a.utils.Tool_Native) {
        jsb.reflection.callStaticMethod(a.utils.Tool_Native.jniClassName, "eventWithNameAndJsonValue", "(Ljava/lang/String;;Ljava/lang/String;)V", t, JSON.stringify(e));
      } else {
        var o = {};
        o.event_key = t;
        o.event_value = JSON.stringify(e);
        o.event_value_type = 3;
        o.event_type = 2;
        this.getStaticParame(o);
        this.connect(this.EVENT_URL, o, function (e) {
          if (e) {
            i.showLog("上报自定义事件成功:" + t);
          } else {
            i.showLog("上报自定义事件失败:" + t);
          }
        });
      }
    }
  };
  t.EventLevel = function (t, e, i) {
    var o = this;
    this.showLog("上报关卡事件:#levelID=" + t + " #LevelStatus=" + e + " #model=" + i);
    if (this.checkSwitch()) {
      try {
        if (n.default.IsNativeAndroid && a.utils.Tool_Native) {
          if (i) {
            jsb.reflection.callStaticMethod(a.utils.Tool_Native.jniClassName, "eventLevel", "(ILjava/lang/String;Ljava/lang/String;)V", parseInt(t), e, i);
          } else {
            jsb.reflection.callStaticMethod(a.utils.Tool_Native.jniClassName, "eventLevel", "(ILjava/lang/String;)V", parseInt(t), e);
          }
        } else {
          var s = new l.EventLevelInfo(t, e, i);
          var r = s.toJsonData();
          this.getStaticParame(r);
          this.connect(this.EVENT_LEVEL_URL, r, function (t) {
            if (t) {
              o.showLog("上报关卡事件成功:" + JSON.stringify(s.toJsonData()));
            } else {
              o.showLog("上报关卡事件失败:" + JSON.stringify(s.toJsonData()));
            }
          });
        }
      } catch (c) {
        this.showLog("上报关卡事件异常 erro=" + c);
      }
    }
  };
  t.checkSwitch = function () {
    if (n.default.IsNativeAndroid || a.utils.config.otherconfig.yw_app_id) {
      return !n.default.IsChuanYinWeb && !n.default.IsGameBridgeWeb;
    } else {
      this.showLog("yw_app_id 未配置，不进行上报！");
      return false;
    }
  };
  t.connect = function (t, e, i) {
    var o = this;
    var a = new XMLHttpRequest();
    a.timeout = 6000;
    a.open("POST", t + "?&time_stamp=" + new Date().getTime());
    a.send("data=" + JSON.stringify(e));
    this.showLog("connect：#url=" + t);
    this.showLog("connect： #parame==" + JSON.stringify(e));
    a.onreadystatechange = function () {
      if (a.readyState == 4) {
        if (a.status == 200) {
          o.showLog("请求状态改变, reaedyState=" + a.readyState + "; status=" + a.status + " ; responseText=" + n.default.IsAlipay ? JSON.stringify(a.responseText) : a.responseText);
          if (a.responseText) {
            try {
              var t = n.default.IsAlipay ? a.responseText : JSON.parse(a.responseText);
              if (t.code == 0) {
                if (i) {
                  i(true, t || "");
                }
              } else if (i) {
                i(false);
              }
            } catch (s) {
              o.showLog("connect erro：#msg=" + s);
            }
          }
        } else {
          o.showLog("connect erro： #parame==" + JSON.stringify(e));
          if (i) {
            i(false);
          }
        }
      }
    };
    a.ontimeout = function () {
      o.showLog("connect timeout!");
      if (i) {
        i(false);
      }
    };
    a.onerror = function () {
      o.showLog("connect onerror!");
      if (i) {
        i(false);
      }
    };
  };
  t.showLog = function (t) {
    for (var e = [], i = 1; i < arguments.length; i++) {
      e[i - 1] = arguments[i];
    }
    c.default.showLog("[YwAnalytics] --- " + t, e);
  };
  t.eventAdList = new Array();
  t.isProcessQueue = false;
  return o([u], t);
}();
exports.default = h;