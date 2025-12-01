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
var n = require("./Utils");
var a = cc._decorator;
var s = a.ccclass;
a.property;
var r = function () {
  function t() {}
  var e;
  e = t;
  Object.defineProperty(t, "IsNativeAndroid", {
    get: function () {
      return cc.sys.os == cc.sys.OS_ANDROID && false;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsNativeIOS", {
    get: function () {
      return cc.sys.os == cc.sys.OS_IOS && false;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "isBrowser", {
    get: function () {
      return cc.sys.isBrowser;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "ISUC", {
    get: function () {
      return window.uc;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "ISCocos", {
    get: function () {
      return window.loadRuntime && !this.IsOPPO && !this.IsVIVO && !window.kwaigame && !this.IsWiFi && !this.IsHuaWei;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsAndroid", {
    get: function () {
      return cc.sys.os == cc.sys.OS_ANDROID;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsIOS", {
    get: function () {
      return cc.sys.os == cc.sys.OS_IOS;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsWechat", {
    get: function () {
      return cc.sys.platform == cc.sys.WECHAT_GAME && !this.IsDouyin && !this.IsQQ && !this.IsKwai;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsOPPO", {
    get: function () {
      return cc.sys.platform == cc.sys.OPPO_GAME;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsBaidu", {
    get: function () {
      cc.sys.FB_PLAYABLE_ADS;
      return cc.sys.platform == cc.sys.BAIDU_GAME;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsVIVO", {
    get: function () {
      return cc.sys.platform == cc.sys.VIVO_GAME;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsDouyin", {
    get: function () {
      return window.tt;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsQQ", {
    get: function () {
      return window.qq;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsQTT", {
    get: function () {
      return window.qttGame;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsXiaoMi", {
    get: function () {
      return !(e.IsOPPO || e.IsVIVO || e.IsHuaWei || !window.qg);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "Is4399", {
    get: function () {
      return window.h5api;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsBili", {
    get: function () {
      return window.bl;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsKwai", {
    get: function () {
      return typeof KSGameGlobal != "undefined";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsWiFi", {
    get: function () {
      return window.wuji;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsHago", {
    get: function () {
      return window.hg;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsHuaWei", {
    get: function () {
      return window.hbs;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsTest", {
    get: function () {
      return n.utils.isTestModel;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsFaceBook", {
    get: function () {
      return window.FB !== undefined || window.minigame_sdk !== undefined || window.MiniGameSDK !== undefined;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "androidChannel", {
    get: function () {
      if (n.utils.config && n.utils.config.nativeAndroidConfig) {
        return n.utils.config.nativeAndroidConfig.channel;
      } else {
        return "";
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsAndroidChuanYin", {
    get: function () {
      return this.androidChannel == "chuanyin";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsAndroidOppo", {
    get: function () {
      return this.androidChannel == "oppo";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsAndroidVivo", {
    get: function () {
      return this.androidChannel == "vivo";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsAndroidDouYin", {
    get: function () {
      return this.androidChannel == "douyin";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsAndroidHuaWei", {
    get: function () {
      return this.androidChannel.indexOf("huawei") > -1;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsGoogleWeb", {
    get: function () {
      return !!window.googleApi;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsAlipay", {
    get: function () {
      return !!window.my;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsChuanYinWeb", {
    get: function () {
      return !!window.h5sdk;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t, "IsGameBridgeWeb", {
    get: function () {
      return !!window.GameBridgeSDK;
    },
    enumerable: false,
    configurable: true
  });
  return e = o([s], t);
}();
exports.default = r;