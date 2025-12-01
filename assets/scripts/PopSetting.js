require("./Utils");
var o;
var n = require;
var a = exports;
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
var s = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var r = function (t, e, i, o) {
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
Object.defineProperty(a, "__esModule", {
  value: true
});
var l = n("DSave");
var c = n("UIPop");
var d = n("GameRun");
n("UIMgr");
n("LanguageData");
var u = cc._decorator;
var h = u.ccclass;
var f = u.property;
var _ = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.items = [];
    e.musicOn = null;
    e.musicOff = null;
    e.effectOn = null;
    e.effectOff = null;
    e.vibrateOn = null;
    e.vibrateOff = null;
    e.btnMusic = null;
    e.btnEffect = null;
    e.btnVibrate = null;
    return e;
  }
  s(e, t);
  e.prototype.onLoad = function () {};
  e.prototype.onEnable = function () {
    this.setTouchStop(false);
    this.init();
  };
  e.prototype.init = function () {
    this.musicOff.active = !(this.musicOn.active = l.DBase.isMusicPlay());
    this.effectOff.active = !(this.effectOn.active = l.DBase.isEffectPlay());
    this.vibrateOff.active = !(this.vibrateOn.active = l.DBase.isVibrate());
    if (l.DBase.isMusicPlay()) {
      this.btnMusic.x = 55;
    } else {
      this.btnMusic.x = -55;
    }
    if (l.DBase.isEffectPlay()) {
      this.btnEffect.x = 55;
    } else {
      this.btnEffect.x = -55;
    }
    if (l.DBase.isVibrate()) {
      this.btnVibrate.x = 55;
    } else {
      this.btnVibrate.x = -55;
    }
  };
  e.prototype.onClick_close = function () {
    d.default.playEFM("ef_ui_button");
    this.setTouchStop(true);
    this.setClose(0);
  };
  e.prototype.onClick_music = function () {
    d.default.playEFM("ef_ui_button");
    if (l.DBase.isMusicPlay()) {
      l.DBase.setMusicPlay(0);
      d.default.stopBGM();
    } else {
      l.DBase.setMusicPlay(1);
      d.default.playBGM("bg_game");
    }
    this.init();
  };
  e.prototype.onClick_effect = function () {
    d.default.playEFM("ef_ui_button");
    if (l.DBase.isEffectPlay()) {
      l.DBase.setEffectPlay(0);
    } else {
      l.DBase.setEffectPlay(1);
    }
    this.init();
  };
  e.prototype.onClick_vibeate = function () {
    d.default.playEFM("ef_ui_button");
    if (l.DBase.isVibrate()) {
      l.DBase.setVibrate(0);
    } else {
      l.DBase.setVibrate(1);
    }
    this.init();
  };
  r([f(cc.Node)], e.prototype, "musicOn", undefined);
  r([f(cc.Node)], e.prototype, "musicOff", undefined);
  r([f(cc.Node)], e.prototype, "effectOn", undefined);
  r([f(cc.Node)], e.prototype, "effectOff", undefined);
  r([f(cc.Node)], e.prototype, "vibrateOn", undefined);
  r([f(cc.Node)], e.prototype, "vibrateOff", undefined);
  r([f(cc.Node)], e.prototype, "btnMusic", undefined);
  r([f(cc.Node)], e.prototype, "btnEffect", undefined);
  r([f(cc.Node)], e.prototype, "btnVibrate", undefined);
  return r([h], e);
}(c.default);
a.default = _;