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
exports.EventLevelInfo = exports.EventAdInfo = exports.AdEventParameter = exports.YwAdStatus = exports.YwAdType = undefined;
var n = require("./YZ_Constant");
var a = cc._decorator;
var s = a.ccclass;
a.property;
(function (t) {
  t[t.BANNER = 1] = "BANNER";
  t[t.INTERSTITIAL = 2] = "INTERSTITIAL";
  t[t.REWARD_VIDEO = 3] = "REWARD_VIDEO";
  t[t.SPLASH = 4] = "SPLASH";
  t[t.NATIVE_BANNER = 5] = "NATIVE_BANNER";
  t[t.NATIVE_INTERSTITIAL = 6] = "NATIVE_INTERSTITIAL";
  t[t.NATIVE_ICON = 7] = "NATIVE_ICON";
  t[t.INTERSTITIAL_VIDEO = 8] = "INTERSTITIAL_VIDEO";
  t[t.NATIVE = 9] = "NATIVE";
  t[t.NATIVE_TEMPLATE = 10] = "NATIVE_TEMPLATE";
  t[t.NATIVE_SPLASH = 11] = "NATIVE_SPLASH";
  t[t.NATIVE_TEMPLATE_SPLASH = 12] = "NATIVE_TEMPLATE_SPLASH";
  t[t.NATIVE_TEMPLATE_INTERSTITIAL = 13] = "NATIVE_TEMPLATE_INTERSTITIAL";
  t[t.NATIVE_TEMPLATE_BANNER = 14] = "NATIVE_TEMPLATE_BANNER";
})(exports.YwAdType || (exports.YwAdType = {}));
(function (t) {
  t[t.REQUEST = 0] = "REQUEST";
  t[t.REQUEST_SUCCESS = 1] = "REQUEST_SUCCESS";
  t[t.REQUEST_FAIL = 2] = "REQUEST_FAIL";
  t[t.SHOW_SUCCESS = 3] = "SHOW_SUCCESS";
  t[t.SHOW_FAIL = 4] = "SHOW_FAIL";
  t[t.CLICK = 5] = "CLICK";
  t[t.REWARD_SUCCESS = 6] = "REWARD_SUCCESS";
  t[t.REWARD_FAIL = 7] = "REWARD_FAIL";
  t[t.AD_ID_REQUEST = 10] = "AD_ID_REQUEST";
  t[t.AD_ID_REQUEST_SUCCESS = 11] = "AD_ID_REQUEST_SUCCESS";
  t[t.AD_ID_REQUEST_FAIL = 12] = "AD_ID_REQUEST_FAIL";
})(exports.YwAdStatus || (exports.YwAdStatus = {}));
var r = function () {
  function t(t, e, i, o) {
    this.adId = t;
    this.code = e;
    this.msg = i;
    this.tag = o;
  }
  t.prototype.toJsonData = function () {
    var t = {};
    t.adId = this.adId;
    if (this.code) {
      t.code = this.code;
    }
    if (this.msg) {
      t.msg = this.msg;
    }
    if (this.tag) {
      t.tag = this.tag;
    }
    return t;
  };
  return t;
}();
exports.AdEventParameter = r;
var l = function () {
  function t(t, e, i) {
    this.time = new Date().getTime();
    this.adType = t;
    this.adStatus = e;
    this.adEventParameter = i;
  }
  t.prototype.toJsonData = function () {
    try {
      var t = {};
      t.ad_type = this.adType;
      t.ad_status = this.adStatus;
      if (this.adEventParameter != null) {
        if (this.adEventParameter.adId) {
          t.ad_id = this.adEventParameter.adId;
        }
        t.ad_info = this.adEventParameter.toJsonData();
      }
      t.time = this.time;
      return t;
    } catch (e) {
      console.error("EventAdInfo toJsonData erro msg =" + e);
    }
    return {};
  };
  return o([s], t);
}();
exports.EventAdInfo = l;
var c = function () {
  function t(t, e, i) {
    this.time = new Date().getTime();
    this.levelID = t;
    this.levelStatus = e;
    this.model = i;
  }
  t.prototype.toJsonData = function () {
    try {
      var t = {};
      t.level_id = this.levelID;
      if (this.model) {
        t.module = this.model;
      }
      switch (this.levelStatus) {
        case n.LevelStatus.GameStart:
          t.status = 1;
          break;
        case n.LevelStatus.GameWin:
          t.status = 2;
          break;
        case n.LevelStatus.GameFail:
          t.status = 3;
          break;
        case n.LevelStatus.GameSkip:
          t.status = 4;
      }
      t.time = this.time;
      return t;
    } catch (e) {
      console.error("EventLevelInfo toJsonData erro msg =" + e);
    }
    return {};
  };
  return o([s], t);
}();
exports.EventLevelInfo = c;