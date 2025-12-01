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
    e.gameBridge = null;
    e._bannerAd = null;
    e._videoIsPlay = false;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    console.log("[init GameBridge]");
    this.gameBridge = window.GameBridgeSDK;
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
    console.log("[YouzhiAd ShowBanner] :" + t);
    if (this.bannerAd) {
      this.gameBridge.displayAd(this._bannerAd, "300x50");
    }
  };
  e.prototype.ShowInterstitial = function () {
    console.log("[YouzhiAd ShowInterstitial]");
    if (this.gameBridge) {
      this.gameBridge.commercialBreak(function () {}).then(function (t) {
        console.log("[YouzhiAd ShowInterstitial]  #Status=" + t);
      });
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    console.log("[YouzhiAd HideBanner]");
    if (this.bannerAd) {
      this.gameBridge.destroyAd(this.bannerAd);
    }
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    console.log("[YouzhiAd ShowVideo]");
    if (this._videoIsPlay) {
      console.warn("[YouzhiAd Video Ad is Loading]");
    } else {
      this._videoIsPlay = true;
      if (this.gameBridge) {
        this.gameBridge.rewardedBreak().then(function (i) {
          console.log("[YouzhiAd ShowVideo]  #status=" + i);
          if (i) {
            e._videoIsPlay = false;
            t(true, "Ad playback Successed!");
          } else {
            "Ad playback failed!";
            e._videoIsPlay = false;
            t(false, "Ad playback failed!");
          }
        });
      }
    }
  };
  return e;
}(a.default);
exports.default = r;