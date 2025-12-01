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
var n = cc._decorator;
var a = n.ccclass;
n.property;
var s = function () {
  function t() {}
  t.prototype.Init = function () {};
  t.prototype.ShowBanner = function () {};
  t.prototype.HideBanner = function () {};
  t.prototype.ShowInterstitial = function () {};
  t.prototype.ShowVideo = function () {};
  t.prototype.showInteractiveAd = function () {};
  t.prototype.ShowAppBox = function () {};
  t.prototype.HideAppBox = function () {};
  t.prototype.showRewardInsert = function () {};
  t.prototype.hideRewardInsert = function () {};
  t.prototype.ShowCloseBtnBanner = function () {};
  t.prototype.ShowStatementRecomment = function () {};
  t.prototype.getNativeAdData = function () {};
  t.prototype.showStatementAds = function () {};
  t.prototype.createNativeAd = function (t) {
    if (t === undefined) {
      t = null;
    }
  };
  t.prototype.hideKyxBanner = function () {};
  t.prototype.showNativeTryGameWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
  };
  t.prototype.hideNativeTryGameWidget = function () {};
  t.prototype.showBlockAd = function () {};
  t.prototype.hideBlockAd = function () {};
  t.prototype.showFullScreenVideo = function () {};
  t.prototype.showNativeSplashView = function () {};
  t.prototype.ShowSingleNativeAd = function () {};
  t.prototype.HideSingleNativeAd = function () {};
  t.prototype.showCustomAd = function () {};
  t.prototype.hideCustomAd = function () {};
  t.prototype.createCustomADBanner = function () {};
  return o([a("AdAgent")], t);
}();
exports.default = s;