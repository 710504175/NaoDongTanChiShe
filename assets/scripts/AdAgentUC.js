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
var r = require("./PlatUtils");
var l = require("./YwLogUtils");
var c = cc._decorator;
var d = c.ccclass;
c.property;
var u = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._videoCallback = null;
    e._isVideoLoaded = false;
    e._videoAd = null;
    e._bannerAd = null;
    e.uc = window.uc;
    e._sysInfo = {};
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    l.default.showLog("UC 广告初始化");
    this.initVideo();
    if (!this._sysInfo && (this._sysInfo = this.uc.getSystemInfoSync(), typeof this._sysInfo == "string")) {
      try {
        this._sysInfo = JSON.parse(this._sysInfo);
      } catch (t) {}
    }
  };
  e.prototype.ShowBanner = function () {
    if (this._bannerAd) {
      this._bannerAd.destroy();
      this._bannerAd = null;
    }
    l.default.showLog("uc banner width>>", this._sysInfo.screenWidth, " #height>>", 194 * this._sysInfo.screenWidth / 345);
    this._bannerAd = this.uc.createBannerAd({
      style: {
        gravity: 7,
        bottom: 0,
        width: cc.winSize.height < cc.winSize.width ? 250 : this._sysInfo.screenWidth,
        height: this._sysInfo.screenWidth / 4
      }
    });
    if (this._bannerAd) {
      this._bannerAd.show();
      this._bannerAd.onError(function (t) {
        l.default.showLog("UC平台banner出错" + t);
      });
    }
  };
  e.prototype.ShowInterstitial = function () {
    l.default.showLog("展示插屏广告");
    var t = this.uc.createInterstitialAd();
    t.load().then().catch(function (t) {
      return l.default.showLog("插屏加载异常：" + t);
    });
    t.onLoad(function () {
      t.offLoad();
      t.show().then().catch(function (t) {
        return l.default.showLog("插屏展示异常：" + t);
      });
      l.default.showLog("UC插屏广告加载成功");
    });
    t.onError(function (t) {
      l.default.showLog(t);
    });
  };
  e.prototype.initVideo = function () {
    var t = this;
    this._videoAd = this.uc.createRewardVideoAd();
    this._videoAd.onLoad(function () {
      l.default.showLog("激励视频 广告加载成功");
    });
    this._videoAd.onError(function (e) {
      l.default.showLog("出错了：" + e);
      if (t._videoCallback) {
        t._videoCallback(false, "暂无视频广告");
        t._videoCallback = null;
      }
    });
    this._videoAd.onClose(function (e) {
      l.default.showLog("用户关闭视频" + e);
      if (e && e.isEnded) {
        if (t._videoCallback) {
          t._videoCallback(true, "");
          t._videoCallback = null;
        }
      } else if (t._videoCallback) {
        t._videoCallback(false, "视频播放完毕才能够获取奖励!");
        t._videoCallback = null;
      }
    });
  };
  e.prototype.ShowVideo = function (t) {
    if (r.default.ISUC) {
      this._videoCallback = t;
      if (this._videoAd) {
        this._videoAd.show();
      } else {
        this.initVideo();
      }
    }
  };
  return a([d], e);
}(s.default);
exports.default = u;