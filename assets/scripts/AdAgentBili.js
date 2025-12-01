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
    e._videoCallback = null;
    e._isVideoLoaded = false;
    e._videoAd = null;
    e._bannerAd = null;
    e.bl = window.bl;
    e._curBannerAd = null;
    e._bannerSizePercent = 0.1;
    e._bannerBottom = 0;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {};
  e.prototype.ShowBanner = function (t, e) {
    if (e === undefined) {
      e = null;
    }
    var i = e;
    if (i && i.width) {
      this._bannerSizePercent = i.width < 0 ? 0 : i.width;
      this._bannerSizePercent = i.width > 1 ? 1 : i.width;
    }
    if (i && i.bottom) {
      this._bannerBottom = i.bottom < 0 ? 0 : i.bottom;
      this._bannerBottom = i.bottom > cc.winSize.height ? cc.winSize.height : i.bottom;
    }
    console.log("显示Banner广告");
    var o = bl.createBannerAd({
      left: 0,
      width: 300,
      top: 0
    });
    if (o) {
      o.onError(function (t) {
        d.default.showLog("广告条加载失败! ", JSON.stringify(t));
        if (o) {
          o.destroy();
        }
      });
      var n = this;
      o.onLoad(function () {
        o.show().then(function () {
          if (n._curBannerAd) {
            n._curBannerAd.destroy();
          }
          n._curBannerAd = o;
          d.default.showLog("Banner广告显示成功!");
        }).catch(function (t) {
          d.default.showLog("Banner广告出错", JSON.stringify(t));
          if (o) {
            o.destroy();
          }
        });
      });
      o.onResize(function (t) {
        o.style.width = c.utils.Tool_Bili.SysInfo.screenWidth * n._bannerSizePercent;
        o.style.left = 0.5 * (c.utils.Tool_Bili.SysInfo.screenWidth - t.width);
        if (n._bannerBottom == cc.winSize.height) {
          o.style.top = 0;
        } else {
          o.style.top = c.utils.Tool_Bili.SysInfo.screenHeight - t.height - n._bannerBottom;
        }
      });
    } else {
      d.default.showLog("广告条创建失败!");
    }
  };
  e.prototype.ShowInterstitial = function () {
    d.default.showLog("哔哩平台暂时无插屏广告");
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (l.default.IsBili && this._bannerAd) {
      this._bannerAd.hide();
    }
  };
  e.prototype.ShowVideo = function (t) {
    if (l.default.IsBili) {
      this._videoCallback = t;
      var e = this;
      this.showRewardedVideoAd({
        onSuccess: function () {
          d.default.showLog("bili视频展示成功！");
        },
        onFail: function () {
          d.default.showLog("bili视频广告展示失败！");
          c.utils.Tool_Bili.share(function (t) {
            if (t) {
              if (e._videoCallback) {
                e._videoCallback(true, "");
              }
              e._videoCallback = null;
            } else {
              if (e._videoCallback) {
                e._videoCallback(false, "分享成功才可以获取奖励哦!");
              }
              e._videoCallback = null;
            }
          });
        },
        onClose: function (t) {
          if (t.isEnded) {
            d.default.showLog("bili视频广告观看完毕，发送奖励");
            if (e._videoCallback) {
              e._videoCallback(true, "");
            }
          } else {
            if (e._videoCallback) {
              e._videoCallback(false, "观看完视频才能获得奖励!");
            }
            e._videoCallback = null;
          }
        }
      });
    }
  };
  e.prototype.showRewardedVideoAd = function (t) {
    var e = t.onSuccess;
    var i = t.onFail;
    var o = t.onClose;
    var n = this.bl.createRewardedVideoAd();
    function a() {
      n.offLoad(a);
      n.show().catch(function (t) {
        if (typeof i == "function") {
          i(t);
        }
        return Promise.reject(t);
      }).then(function (t) {
        if (typeof e == "function") {
          e(t);
        }
      });
    }
    function s(t) {
      if (typeof i == "function") {
        i(t);
      }
      n.offLoad(a);
      n.offClose(r);
      n.offError(s);
      n.destroy();
    }
    function r(t) {
      if (typeof o == "function") {
        o(t);
      }
      n.offLoad(a);
      n.offClose(r);
      n.offError(s);
      n.destroy();
    }
    n.offLoad(a);
    n.onLoad(a);
    n.offError(s);
    n.onError(s);
    n.offClose(r);
    n.onClose(r);
    n.load();
    return n;
  };
  return a([h], e);
}(s.default);
exports.default = f;