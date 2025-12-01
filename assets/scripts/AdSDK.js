window.AdSDK = {
  bannerAds: {},
  interstitialAds: {},
  videoAds: {},
  init: function () {
    var t = this;
    GameSDK.registerCallback("ad_banner_onLoad", function (e) {
      var i = t.bannerAds[e.adId];
      if (i && i.onLoad) {
        i.onLoad(e);
      }
    });
    GameSDK.registerCallback("ad_banner_onError", function (e) {
      var i = t.bannerAds[e.adId];
      if (i && i.onError) {
        i.onError(e);
      }
    });
    GameSDK.registerCallback("ad_banner_onResize", function (e) {
      var i = t.bannerAds[e.adId];
      if (i && i.onResize) {
        i.onResize(e);
      }
    });
    GameSDK.registerCallback("ad_interstitial_onLoad", function (e) {
      var i = t.interstitialAds[e.adId];
      if (i && i.onLoad) {
        i.onLoad(e);
      }
    });
    GameSDK.registerCallback("ad_interstitial_onError", function (e) {
      var i = t.interstitialAds[e.adId];
      if (i && i.onError) {
        i.onError(e);
      }
    });
    GameSDK.registerCallback("ad_interstitial_onResize", function (e) {
      var i = t.interstitialAds[e.adId];
      if (i && i.onResize) {
        i.onResize(e);
      }
    });
    GameSDK.registerCallback("ad_rewardedVideo_onLoad", function (e) {
      var i = t.videoAds[e.adId];
      if (i && i.onLoad) {
        i.onLoad(e);
      }
    });
    GameSDK.registerCallback("ad_rewardedVideo_onError", function (e) {
      var i = t.videoAds[e.adId];
      if (i && i.onError) {
        i.onError(e);
      }
    });
    GameSDK.registerCallback("ad_rewardedVideo_onClose", function (e) {
      var i = t.videoAds[e.adId];
      if (i && i.onClose) {
        i.onClose(e);
      }
    });
    GameSDK.registerCallback("ad_onShow", function (e) {
      if (e.type == 1) {
        var i = t.bannerAds[e.adId];
        if (i && i.mHandler) {
          i.mHandler(e.success);
        }
      } else if (e.type == 2) {
        var o = t.interstitialAds[e.adId];
        if (o && o.mHandler) {
          o.mHandler(e.success);
        }
      } else if (e.type == 3) {
        var n = t.videoAds[e.adId];
        if (n && n.mHandler) {
          n.mHandler(e.success);
        }
      }
    });
  },
  createBannerAd: function (t, e, i) {
    var o = this;
    var n = {
      adId: t
    };
    var a = {
      adId: t,
      bannerAdId: e,
      position: i
    };
    GameSDK.callNative("ad_banner_create", a);
    n.show = function () {
      var e = {
        adId: t
      };
      GameSDK.callNative("ad_banner_show", e);
      return new Promise(function (e, i) {
        o.bannerAds[t].mHandler = function (t) {
          if (t == 0) {
            e();
          } else {
            i();
          }
        };
      });
    };
    n.hide = function () {
      var e = {
        adId: t
      };
      GameSDK.callNative("ad_banner_hide", e);
    };
    n.destroy = function () {
      var e = {
        adId: t
      };
      o.bannerAds[t] = null;
      GameSDK.callNative("ad_banner_destroy", e);
    };
    n.onLoad = function (t) {
      this.onLoad = t;
    };
    n.onError = function (t) {
      this.onError = t;
    };
    n.onResize = function (t) {
      this.onResize = t;
    };
    n.offLoad = function (t) {
      if (this.onLoad == t) {
        this.onLoad = null;
      }
    };
    n.offError = function (t) {
      if (this.onError == t) {
        this.onError = null;
      }
    };
    n.offResize = function (t) {
      if (this.onResize == t) {
        this.onResize = null;
      }
    };
    o.bannerAds[t] = n;
    return n;
  },
  createInterstitialAd: function (t, e, i) {
    var o = this;
    var n = {
      adId: t
    };
    var a = {
      adId: t,
      interstitialAdId: e,
      style: i
    };
    GameSDK.callNative("ad_interstitial_create", a);
    n.show = function () {
      var e = {
        adId: t
      };
      GameSDK.callNative("ad_interstitial_show", e);
      return new Promise(function (e, i) {
        o.interstitialAds[t].mHandler = function (t) {
          if (t == 0) {
            e();
          } else {
            i();
          }
        };
      });
    };
    n.hide = function () {
      var e = {
        adId: t
      };
      GameSDK.callNative("ad_interstitial_hide", e);
    };
    n.destroy = function () {
      var e = {
        adId: t
      };
      o.interstitialAds[t] = null;
      GameSDK.callNative("ad_interstitial_destroy", e);
    };
    n.onLoad = function (t) {
      this.onLoad = t;
    };
    n.onError = function (t) {
      this.onError = t;
    };
    n.onResize = function (t) {
      this.onResize = t;
    };
    n.offLoad = function (t) {
      if (this.onLoad == t) {
        this.onLoad = null;
      }
    };
    n.offError = function (t) {
      if (this.onError == t) {
        this.onError = null;
      }
    };
    n.offResize = function (t) {
      if (this.onResize == t) {
        this.onResize = null;
      }
    };
    o.interstitialAds[t] = n;
    return n;
  },
  createRewardedVideoAd: function (t, e, i) {
    var o = this;
    var n = {
      adId: t
    };
    var a = {
      adId: t,
      videoAdId: e,
      screenOrientation: i
    };
    GameSDK.callNative("ad_rewardedVideo_create", a);
    n.show = function () {
      var e = {
        adId: t
      };
      GameSDK.callNative("ad_rewardedVideo_show", e);
      return new Promise(function (e, i) {
        o.videoAds[t].mHandler = function (t) {
          if (t == 0) {
            e();
          } else {
            i();
          }
        };
      });
    };
    n.hide = function () {
      var e = {
        adId: t
      };
      GameSDK.callNative("ad_rewardedVideo_hide", e);
    };
    n.destroy = function () {
      var e = {
        adId: t
      };
      o.videoAds[t] = null;
      GameSDK.callNative("ad_rewardedVideo_destroy", e);
    };
    n.onLoad = function (t) {
      this.onLoad = t;
    };
    n.onError = function (t) {
      this.onError = t;
    };
    n.onClose = function (t) {
      this.onClose = t;
    };
    n.offLoad = function (t) {
      if (this.onLoad == t) {
        this.onLoad = null;
      }
    };
    n.offError = function (t) {
      if (this.onError == t) {
        this.onError = null;
      }
    };
    n.offClose = function (t) {
      if (this.onClose == t) {
        this.onClose = null;
      }
    };
    o.videoAds[t] = n;
    return n;
  }
};