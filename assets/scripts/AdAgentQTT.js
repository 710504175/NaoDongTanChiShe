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
    e._bannerAd = null;
    e._videoAd = null;
    e._isInsertAdShow = false;
    e._isInsertAdLoaded = false;
    e._videoCallback = null;
    e._isVideoLoaded = false;
    e._isVideoShow = false;
    e.qttGame = window.qttGame;
    e.options = null;
    e._insertLastShowTime = 0;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "ServerConfig", {
    get: function () {
      if (c.utils._tool_QTT && c.utils._tool_QTT.ServerConfig) {
        return c.utils._tool_QTT.ServerConfig;
      } else {
        return {};
      }
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.Init = function () {
    if (l.default.IsQTT) {
      if (!c.utils.config.qttconfig.showAd) {
        cc.warn("广告开关关闭状态，所有广告不显示！要显示广告，请打开 CommonUtils 组件上VIVIO 配置下的广告开关！");
      }
    }
  };
  e.prototype.createOption = function () {
    var t = this;
    var e = {};
    e.gametype = Math.floor(3 * Math.random() + 1);
    e.rewardtype = 1;
    e.data = {};
    e.data.title = "获得奖励";
    e.data.url = "//newidea4-gamecenter-frontend.1sapp.com/game/prod/fkxxl_img/1.png";
    e.callback = function (e) {
      d.default.showLog("播放互动广告>> #res=", e);
      if (e == 1) {
        if (t._videoCallback) {
          t._videoCallback(true, "");
          t._videoCallback = null;
        }
      } else if (t._videoCallback) {
        t._videoCallback(false, "广告加载失败,请稍后再试!");
        t._videoCallback = null;
      }
    };
    return e;
  };
  e.prototype.ShowBanner = function () {
    if (l.default.IsQTT) {
      if (!c.utils.config.qttconfig.showAd) {
        return;
      }
      var t = {};
      t.index = location;
      if (cc.winSize.height < cc.winSize.width) {
        t.x = 1;
        t.y = 1;
        t.w = cc.winSize.width;
        t.stage_width = cc.winSize.width;
        t.stage_height = cc.winSize.height;
      }
      this.qttGame.showBanner(t);
    }
  };
  e.prototype.HideBanner = function () {
    if (l.default.IsQTT) {
      if (!c.utils.config.qttconfig.showAd) {
        return;
      }
      this.qttGame.hideBanner();
    }
  };
  e.prototype.ShowInterstitial = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
  };
  e.prototype.showInteractiveAd = function () {
    if (l.default.IsQTT) {
      if (!this.checkInsertAdShow()) {
        return;
      }
      d.default.showLog("互动直弹时间间隔开始");
      this._insertLastShowTime = new Date().getTime();
      this.qttGame.showHDReward({
        rewardtype: 1
      });
    }
  };
  e.prototype.checkInsertAdShow = function () {
    var t = this.ServerConfig.intersititial_interval_time ? this.ServerConfig.intersititial_interval_time : 30;
    var e = (new Date().getTime() - this._insertLastShowTime) / 1000;
    d.default.showLog("qtt服务器插屏间隔显示时间为：" + t + "秒！");
    d.default.showLog("qtt插屏当前广告间隔时间：" + e + "秒！");
    return !(t > 0 && e < t && (d.default.showLog("qtt插屏广告显示的间隔少于" + t + "秒。插屏不显示"), 1));
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    if (l.default.IsQTT) {
      this._videoCallback = t;
      if (!c.utils.config.qttconfig.showAd) {
        return void (this._videoCallback && (this._videoCallback(false, "暂无视频广告!"), this._videoCallback = null));
      }
      this._isVideoShow = true;
      var i = this.createOption();
      this.qttGame.showVideo(function (t) {
        d.default.showLog("播放视频广告>> #res=", t);
        if (t == 1) {
          if (e._videoCallback) {
            e._videoCallback(true, "");
            e._videoCallback = null;
          }
        } else if (e._videoCallback) {
          if (t == 0) {
            e._videoCallback(false, "广告加载失败,请稍后再试!");
          } else if (t == 2) {
            e._videoCallback(false, "视频播放完毕才能够获取奖励!");
          }
          e._videoCallback = null;
        }
      }, i);
    }
  };
  return a([h], e);
}(s.default);
exports.default = f;