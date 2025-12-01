Object.defineProperty(exports, "__esModule", {
  value: true
});
var o = require("./PlatUtils");
var n = require("./Utils");
var a = require("./YwLogUtils");
var s = "";
var r = function () {
  function t() {
    this._serverConfig = null;
    this._nativeInsertAdClickTimes = 0;
    this._img_url = "app/editor/static/img/logo-with-text.png";
    this._shortcutCreated = false;
  }
  Object.defineProperty(t.prototype, "ServerConfig", {
    get: function () {
      return this._serverConfig;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "NativeInsertAdClickTimes", {
    get: function () {
      return this._nativeInsertAdClickTimes;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "ShortcutCreated", {
    get: function () {
      return this._shortcutCreated;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "img_url", {
    get: function () {
      return window.location.href + this._img_url;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.getRecommondGameList = function () {
    return [{
      id: "30213731",
      name: "测试一",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试二",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试三",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试四",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试五",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试六",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试七",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试八",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试九",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试10",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试11",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试12",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试13",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }, {
      id: "30213731",
      name: "测试14",
      appid: "com.yzxx.hcrttt.kyx.nearme.gamecenter",
      logo: this.img_url,
      icon: this.img_url
    }];
  };
  t.prototype.init = function (t) {
    if (t) {
      var e = JSON.parse(t);
      if (e && e.oppo) {
        s = JSON.stringify(e.oppo);
      }
    }
    var i = this;
    var o = new XMLHttpRequest();
    o.open("GET", this.img_url);
    o.send();
    o.onreadystatechange = function () {
      if (o.readyState == 4 && o.status == 200) {
        console.log("测试图片路径正常");
        i._loadConfig();
      }
      if (o.readyState == 4 && o.status == 404) {
        console.log("测试图片路径不存在切换图片路径");
        i._img_url = "app/editor/static/preview-templates/splash.png";
        i._loadConfig();
      }
    };
    o.ontimeout = function () {
      console.log("测试图片加载超时切换图片路径");
      i._img_url = "app/editor/static/preview-templates/splash.png";
      i._loadConfig();
    };
    o.onerror = function (t) {
      console.log("测试图片路径异常：" + t + "切换图片路径");
      i._img_url = "app/editor/static/preview-templates/splash.png";
      i._loadConfig();
    };
  };
  t.prototype._loadConfig = function () {
    a.default.showLog("ST_DefaultServerConfig:" + s);
    a.default.showLogToConsole = true;
    a.default.showLogToLogView = true;
    this._serverConfig = JSON.parse(s);
    this._serverConfig.icon_jump = 5;
    this._serverConfig.jump_list = this.getRecommondGameList();
    n.utils.emitServerInitEvent();
  };
  t.prototype.sendEvent = function (t) {
    if (o.default.IsTest) {
      a.default.showLog("上报自定义事件 " + t);
    }
  };
  t.prototype.postLevel = function (t, e) {
    if (o.default.IsTest) {
      a.default.showLog("关卡" + t + "," + e);
    }
  };
  t.prototype.realNameAuth = function (t, e, i) {
    if (n.utils._isConfigInit) {
      var o = i;
      var s = new XMLHttpRequest();
      s.timeout = 6000;
      var r = {
        kyx: false,
        app_id: "6103b73b864a9558e6d65af8",
        channel: "m233",
        device_uid: 0,
        uid: "482501611",
        game_type: 2,
        device_data: "",
        game_version: "1.0.0",
        reqv: "",
        app_list: ""
      };
      r.id_card = t;
      r.real_name = e;
      var l = JSON.stringify(r);
      var c = "https://apps.youlesp.com/gss?m=realNameAuth&time_stamp=" + new Date().getTime() + "&json_data=" + n.utils.aesEncrypt(l);
      a.default.showLog("服务器地址:" + c);
      s.open("GET", c);
      s.send();
      s.onreadystatechange = function () {
        a.default.showLog("请求状态改变, reaedyState=", s.readyState, "; status=", s.status);
        if (s.readyState == 4) {
          if (s.status == 200) {
            if (o) {
              o(true, n.utils.aesDecrypt(s.responseText));
            }
          } else if (o) {
            o(false, "");
          }
        }
        s.status;
      };
      s.ontimeout = function () {
        a.default.showLog("请求超时!");
        if (o) {
          o(false, "");
        }
      };
      s.onerror = function () {
        if (o) {
          o(false, "");
        }
      };
    } else {
      a.default.showLog("warn:本地数据未初始化!");
    }
  };
  return t;
}();
exports.default = r;