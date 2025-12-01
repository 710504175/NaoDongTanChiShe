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
exports.YwLogType = undefined;
var n = require("./PlatUtils");
var a = require("./Utils");
var s = cc._decorator;
var r = s.ccclass;
s.property;
(function (t) {
  t[t.INFO = 0] = "INFO";
  t[t.WARN = 1] = "WARN";
  t[t.ERRO = 2] = "ERRO";
  t[t.YOUWAN = 3] = "YOUWAN";
})(exports.YwLogType || (exports.YwLogType = {}));
var l = function () {
  function t() {}
  t.showLog = function (t) {
    for (var e = [], i = 1; i < arguments.length; i++) {
      e[i - 1] = arguments[i];
    }
    if (e && e.length > 0) {
      e.forEach(function (e) {
        t += " " + e;
      });
    }
    if (a.utils._isServerInit) {
      if (!this.showLogToConsole && !this.showLogToLogView) {
        return void (this.logArray.length = 0);
      }
      if (this.logArray.length > 0) {
        var o = this.logArray.slice(0);
        this.logArray.length = 0;
        for (var n = 0; n < o.length; n++) {
          this.printLogsToConsole(o[n]);
          this.printLogsToView(o[n]);
        }
        o.length = 0;
      }
      this.printLogsToConsole(t);
      this.printLogsToView(t);
    } else {
      this.logArray.push(t);
    }
  };
  t.printLogsToConsole = function (t) {
    this.showLogToConsole;
    if (n.default.isBrowser || n.default.IsWechat) {
      console.log("%c" + a.utils.getTimeLocaleString() + " --- [YwAdCommon] --- " + t, "color: #FF6400;");
    } else {
      console.log(a.utils.getTimeLocaleString() + " --- [YwAdCommon] --- " + t);
    }
  };
  t.printLogsToView = function (t) {
    if (t === undefined) {
      t = "";
    }
    if (this.showLogToLogView) {
      if (a.utils.config.otherconfig.logoutView) {
        if (cc.director.getScene()) {
          var e = cc.director.getScene().getChildByName("LogoutView");
          if (!e) {
            e = cc.instantiate(a.utils.config.otherconfig.logoutView);
            cc.director.getScene().addChild(e, 1000);
          }
          e.getComponent("LogOutView").addLog(a.utils.getTimeLocaleString() + " --- " + t);
        }
      } else {
        console.warn("未找到预制体 LogOutView, 请查看CommonUtils组件上是否赋值！");
      }
    }
  };
  t.showLogToConsole = false;
  t.showLogToLogView = false;
  t.logArray = new Array();
  return o([r], t);
}();
exports.default = l;