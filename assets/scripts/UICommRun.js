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
var c = n("GameRun");
var d = n("UIMgr");
var u = n("UIRound");
var h = cc._decorator;
var f = h.ccclass;
h.property;
var _ = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._mineTimer = 0;
    return e;
  }
  s(e, t);
  e.prototype.start = function () {
    this.addOnShow();
  };
  e.prototype.update = function (t) {
    l.default.updateAll(t);
    c.default.update_bannerRefresh(t);
    if (d.default.instance.ndRound.active) {
      this._mineTimer = 0;
    } else {
      var e = l.DBase.getMineTime();
      if (e < this._mineTimer) {
        var i = u.default.RWD_CAR_TIMES * l.DBase.getMineCarCnt();
        if (!l.DBase.isMineBuffTimeOver(2)) {
          i *= 2;
        }
        l.DBase.addMineRwd(i, false);
      }
      this._mineTimer = e;
    }
  };
  e.prototype.addOnShow = function () {};
  e.prototype.doShowCustomAd = function () {
    return new Promise(function (t) {
      t(0);
    });
  };
  e.prototype.doShowMistake = function () {
    return new Promise(function (t) {
      t(0);
    });
  };
  return r([f], e);
}(cc.Component);
a.default = _;