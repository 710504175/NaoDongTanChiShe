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
var h = a("SkinProp");
var f = a("UIPop");
var _ = cc._decorator;
var p = _.ccclass;
var g = _.property;
var v = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.aniSkin = null;
    e.lbSkinName = null;
    e.skinProps = [];
    e._skinIdx = 0;
    return e;
  }
  r(e, t);
  e.prototype.onEnable = function () {
    this._skinIdx = d.DSnake.getSkinIdx();
    this.aniSkin.playAnimation("skin_ui_" + this._skinIdx, 0);
    if (this._skinIdx >= 0 && this._skinIdx <= 4) {
      this.aniSkin.node.y = -110;
    } else {
      this.aniSkin.node.y = -160;
    }
    if (n.languageSelect.curLanguage == "tcssddj_en") {
      this.lbSkinName.string = c.DRes.getJson_snakeSkin(this._skinIdx, c.DRes.SnakeSkinsData.Name_en);
    } else {
      this.lbSkinName.string = c.DRes.getJson_snakeSkin(this._skinIdx, c.DRes.SnakeSkinsData.Name);
    }
    console.log(d.DSnake.getSkinIdx(), "r.DSnake.getSkinIdx()");
    for (var t = 0; t < this.skinProps.length; t++) {
      this.skinProps[t].setInfo(this._skinIdx, t);
    }
    this.setOpen(null);
  };
  e.prototype.onClick_close = function () {
    this.setClose(0);
    u.default.playEFM("ef_ui_button");
  };
  l([g(dragonBones.ArmatureDisplay)], e.prototype, "aniSkin", undefined);
  l([g(cc.Label)], e.prototype, "lbSkinName", undefined);
  l([g([h.default])], e.prototype, "skinProps", undefined);
  return l([p], e);
}(f.default);
s.default = v;