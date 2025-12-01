var o;
var n = require("./Language");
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
var c = a("DRes");
var d = a("DSave");
var u = a("GameRun");
var h = a("Tools");
var f = a("UIPop");
var _ = a("LanguageData");
var p = cc._decorator;
var g = p.ccclass;
var v = p.property;
var y = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.lbBesterName = null;
    e.lbBesterTime = null;
    e.lbMyBestTime = null;
    e.lbLv = null;
    e.lbRwdVal = null;
    e._lvStrBase = "";
    return e;
  }
  r(e, t);
  e.prototype.onLoad = function () {
    this._lvStrBase = this.lbLv.string;
  };
  e.prototype.onEnable = function () {
    var t = u.default.getLv();
    this.lbLv.string = t + 1;
    var e = c.DRes.getJson_HoleLv(t);
    var i = e[c.DRes.HoleLvsData.BestTime];
    var o = d.DSnake.getHoleLvBestTime(t);
    var a = e[c.DRes.HoleLvsData.Player];
    var s = c.DRes.getJson_nameSnake(a);
    var r = c.DRes.getJson_nameSnake_en(a);
    console.log(o, "n????");
    if (o > 0) {
      if (i < o) {
        if (n.languageSelect.curLanguage == "tcssddj_en") {
          this.lbBesterName.string = r;
        } else {
          this.lbBesterName.string = s;
        }
        this.lbBesterTime.string = h.default.timeFormat("HH:MM:SS", i);
        this.lbMyBestTime.string = h.default.timeFormat("HH:MM:SS", o);
      } else {
        this.lbBesterName.string = _.t("game.self");
        this.lbBesterTime.string = h.default.timeFormat("HH:MM:SS", o);
        this.lbMyBestTime.string = h.default.timeFormat("HH:MM:SS", o);
      }
    } else {
      if (n.languageSelect.curLanguage == "tcssddj_en") {
        this.lbBesterName.string = r;
      } else {
        this.lbBesterName.string = s;
      }
      this.lbBesterTime.string = h.default.timeFormat("HH:MM:SS", i);
      this.lbMyBestTime.string = "00:00:00";
    }
    if (d.DSnake.getHoleLvPassed() > t) {
      this.lbRwdVal.string = "x0";
    } else {
      this.lbRwdVal.string = "x" + e[c.DRes.HoleLvsData.RwdVal];
    }
  };
  e.prototype.onClick_close = function () {
    this.setClose(1);
    u.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_enter = function () {
    this.setClose(0);
    u.default.playEFM("ef_ui_button");
  };
  l([v(cc.Label)], e.prototype, "lbBesterName", undefined);
  l([v(cc.Label)], e.prototype, "lbBesterTime", undefined);
  l([v(cc.Label)], e.prototype, "lbMyBestTime", undefined);
  l([v(cc.Label)], e.prototype, "lbLv", undefined);
  l([v(cc.Label)], e.prototype, "lbRwdVal", undefined);
  return l([g], e);
}(f.default);
s.default = y;