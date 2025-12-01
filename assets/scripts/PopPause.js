var o;
var n = require("./Utils");
var a = require("./YZ_Constant");
var s = require;
var r = exports;
o = function (t, e) {
  return (o = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function (t, e) {
    t.__proto__ = e;
  } || function (t, e) {
    for (var i in e) {
      if (e.hasOwnProperty(i)) {
        t[i] = e[i];
      }
    }
  })(t, e);
};
var l = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var c = function (t, e, i, o) {
  var n;
  var a = arguments.length;
  var s = a < 3 ? e : o === null ? o = Object.getOwnPropertyDescriptor(e, i) : o;
  if ((typeof Reflect == "undefined" ? "undefined" : typeof Reflect) == "object" && typeof Reflect.decorate == "function") {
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
Object.defineProperty(r, "__esModule", {
  value: true
});
var d = s("GameRun");
s("Tools");
var u = s("UIPop");
var h = cc._decorator;
var f = h.ccclass;
h.property;
var _ = function (t) {
  function e() {
    return t !== null && t.apply(this, arguments) || this;
  }
  l(e, t);
  e.prototype.onEnable = function () {
    this.setTouchStop(false);
    if (n.utils.getConfigByKey("pause_interstitial") == "true") {
      n.utils.adManager.ShowInterstitial();
    }
    n.utils.adManager.HideBanner(a.BannerLocation.Game);
    n.utils.adManager.ShowBanner(a.BannerLocation.Pause);
  };
  e.prototype.onDisable = function () {
    n.utils.adManager.HideBanner(a.BannerLocation.Pause);
    setTimeout(function () {
      n.utils.adManager.ShowBanner(a.BannerLocation.Game);
    }, 1000);
  };
  e.prototype.onClick_back = function () {
    this.setTouchStop(true);
    this.setClose(1);
    d.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_continue = function () {
    this.setTouchStop(true);
    this.setClose(0);
    d.default.playEFM("ef_ui_button");
  };
  return c([f], e);
}(u.default);
r.default = _;