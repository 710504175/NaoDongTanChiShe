var o;
var n = require("./Utils");
var a = require;
var s = exports;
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
var r = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var l = function (t, e, i, o) {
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
Object.defineProperty(s, "__esModule", {
  value: true
});
var c = a("DConfig");
var d = a("GameRun");
var u = a("Tools");
var h = a("UIMgr");
var f = a("UIPop");
var _ = a("UIScene");
var p = a("DSave");
var g = cc._decorator;
var v = g.ccclass;
g.property;
var y = function (t) {
  function e() {
    return t !== null && t.apply(this, arguments) || this;
  }
  r(e, t);
  e.prototype.onEnable = function () {
    this.setTouchStop(false);
  };
  e.prototype.onClick_close = function () {
    this.setClose(0);
    this.setTouchStop(true);
    d.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_mode = function (t, e) {
    cc.log("more mode idx = ", e);
    var i = -1;
    var o = "";
    if (e == 0) {
      i = c.aw.Mode.Snake_Dragon;
      o = "Snake_Dragon";
    } else if (e == 1) {
      i = c.aw.Mode.Snake_Turtle;
      o = "Snake_Turtle";
    } else if (e == 2) {
      i = c.aw.Mode.Snake_Eagle;
      o = "Snake_Eagle";
    }
    if (i >= 0) {
      var a = u.default.randomRangeInt(0, c.default.Snake_BgCnt);
      d.default.setBgIdx(a);
      d.default.startGame(i, 0);
      n.utils.StartGame("0", o);
      p.DBase.addPlayTime(true);
      this.setClose(0);
      this.setTouchStop(true);
      h.default.instance.ndMenu.getComponent(_.default).doExit(function () {
        h.default.instance.ndMenu.active = false;
        h.default.instance.ndGame.active = true;
      });
      d.default.playEFM("ef_ui_button");
    }
  };
  e.prototype.doShowLucky = function () {
    return new Promise(function (t) {
      t(1);
    });
  };
  return l([v], e);
}(f.default);
s.default = y;