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
    e._4399 = window.h5api;
    e._canPlayAd = true;
    e._remain = 0;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    this.checkPlayAd();
  };
  e.prototype.checkPlayAd = function () {
    this._canPlayAd = true;
  };
  e.prototype.ShowBanner = function () {
    l.default.showLog("4399平台暂无banner广告");
  };
  e.prototype.ShowInterstitial = function () {
    l.default.showLog("4399平台暂时无插屏广告");
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    if (r.default.Is4399) {
      this._videoCallback = t;
      if (this._canPlayAd) {
        this._4399.playAd(function (t) {
          l.default.showLog("代码:" + t.code + ",消息:" + t.message);
          if (t.code === 10000) {
            l.default.showLog("视频开始播放");
          } else if (t.code === 10001) {
            l.default.showLog("视频播放结束");
            if (e._videoCallback) {
              e._videoCallback(true, "");
              e._videoCallback = null;
            }
            e.checkPlayAd();
          } else {
            if (e._videoCallback) {
              e._videoCallback(false, "激励视频异常!");
              e._videoCallback = null;
            }
            e.checkPlayAd();
            l.default.showLog("视频广告异常");
          }
        });
      } else {
        l.default.showLog("4399获取到不能播放广告! #this._canPlayAd=", this._canPlayAd, "剩余次数", this._remain);
        if (this._videoCallback) {
          this._videoCallback(false, "今日次数用完，明天再来!");
          this._videoCallback = null;
        }
        this.checkPlayAd();
      }
    }
  };
  return a([d], e);
}(s.default);
exports.default = u;