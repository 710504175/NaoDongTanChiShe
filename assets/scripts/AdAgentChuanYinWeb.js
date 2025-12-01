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
Object.defineProperty(exports, "__esModule", {
  value: true
});
var a = require("./AdAgent");
var s = require("./YwLogUtils");
var r = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._bannerAd = null;
    e._videoIsPlay = false;
    e._videoCallback = null;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "ChuanYinWebSdk", {
    get: function () {
      return window.h5sdk;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.Init = function () {
    s.default.showLog("[init chuanYinWebAd AdAgent]");
  };
  Object.defineProperty(e.prototype, "bannerAd", {
    get: function () {
      if (!this._bannerAd) {
        var t = document.getElementsByClassName("adsbygoogle");
        s.default.showLog("[YouzhiAd ShowBanner getElementsByClassName] :" + t);
        if (t) {
          this._bannerAd = t[0];
        }
      }
      return this._bannerAd;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.ShowBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    s.default.showLog("[YouzhiAd ShowBanner] :" + t);
    if (this.bannerAd) {
      this.bannerAd.style.display = "block";
    }
  };
  e.prototype.ShowInterstitial = function () {
    s.default.showLog("[YouzhiAd ShowInterstitial]");
    this.ChuanYinWebSdk.adBreak({
      type: "start",
      name: "interstitial_ad",
      beforeAd: function () {
        s.default.showLog("[YouzhiAd ShowInterstitial beforeAd]");
      },
      afterAd: function () {
        s.default.showLog("[YouzhiAd ShowInterstitial afterAd]");
      },
      adBreakDone: function (t) {
        s.default.showLog("[YouzhiAd ShowInterstitial adBreakDone :" + JSON.stringify(t));
      }
    });
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    s.default.showLog("[YouzhiAd HideBanner]");
    if (this.bannerAd) {
      this.bannerAd.style.display = "none";
    }
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    this._videoCallback = t;
    this.ChuanYinWebSdk.adBreak({
      type: "reward",
      name: "reward_ad",
      beforeAd: function () {
        s.default.showLog("beforeAd");
      },
      afterAd: function () {
        s.default.showLog("afterAd");
      },
      adDismissed: function () {
        s.default.showLog("adDismissed");
      },
      adViewed: function () {
        s.default.showLog("adViewed");
        if (e._videoCallback) {
          e._videoCallback(true, "");
          e._videoCallback = null;
        }
      },
      beforeReward: function (t) {
        s.default.showLog("beforeReward");
        t();
      },
      adBreakDone: function (t) {
        s.default.showLog("激励视频调用完成 adBreakDone:" + JSON.stringify(t));
        if (t.breakStatus !== "dismissed") {
          if (t.breakStatus === "viewed") {
            e.ChuanYinWebSdk.hide();
          } else if (e._videoCallback) {
            e._videoCallback(false, "Ad playback failed!");
            e._videoCallback = null;
          }
        } else if (e._videoCallback) {
          e._videoCallback(false, "Ad playback not finish!");
          e._videoCallback = null;
        }
      }
    });
  };
  return e;
}(a.default);
exports.default = r;