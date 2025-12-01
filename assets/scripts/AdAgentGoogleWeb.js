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
var a = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.googleAd = null;
    e._videoIsPlay = false;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    console.log("[init googleWebAd]");
    this.googleAd = window.googleApi;
  };
  e.prototype.ShowBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    console.log("[YouzhiAd ShowBanner] :" + t);
    if (this.googleAd) {
      this.googleAd.showBanner();
    }
  };
  e.prototype.ShowInterstitial = function () {
    console.log("[YouzhiAd ShowInterstitial]");
    if (this.googleAd) {
      this.googleAd.ShowInterstitial();
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    console.log("[YouzhiAd HideBanner]");
    if (this.googleAd) {
      this.googleAd.hideBanner();
    }
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    console.log("[YouzhiAd ShowVideo]");
    if (this._videoIsPlay) {
      console.warn("[YouzhiAd Video Ad is Loading]");
    } else {
      this._videoIsPlay = true;
      if (this.googleAd) {
        this.googleAd.showVideo(function () {
          e._videoIsPlay = false;
          t(true, "视频播放成功!");
        }, function (i) {
          e._videoIsPlay = false;
          t(false, i || "视频播放失败!");
        });
      }
    }
  };
  return e;
}(require("./AdAgent").default);
exports.default = a;