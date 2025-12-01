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
var n = require("./PlatUtils");
var a = require("./Utils");
var s = require("./YwLogUtils");
var r = cc._decorator;
var l = r.ccclass;
r.property;
var c = function () {
  function t() {
    this._nativeObj = null;
    this._nativeAdData = null;
    this.is_reportClick = false;
    this.is_reportShow = false;
  }
  Object.defineProperty(t.prototype, "data", {
    get: function () {
      return this._nativeAdData;
    },
    set: function (t) {
      this._nativeAdData = t;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.reportAdShow = function () {
    if (this._nativeAdData && !this.is_reportShow) {
      this.is_reportShow = true;
      s.default.showLog("上报原生广告展示! adId:", this._nativeAdData.adId);
      if (this._nativeObj) {
        this._nativeObj.reportAdShow({
          adId: this._nativeAdData.adId
        });
      }
    }
  };
  t.prototype.reportAdClick = function (t) {
    if (t === undefined) {
      t = 2;
    }
    this.is_reportClick = true;
    if (this._nativeAdData) {
      s.default.showLog("上报原生广告点击! adId:", this._nativeAdData.adId);
      if (this._nativeObj) {
        this._nativeObj.reportAdClick({
          adId: this._nativeAdData.adId
        });
        if (t == 2) {
          if (n.default.IsOPPO) {
            a.utils.oppoTool.countNativeInserClick();
          } else if (n.default.IsVIVO) {
            a.utils.Tool_Vivo.countNativeInserClick();
          }
        }
      }
    }
  };
  return o([l], t);
}();
exports.default = c;