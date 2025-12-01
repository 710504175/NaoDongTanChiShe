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
var d = a("GameRun");
var u = cc._decorator;
var h = u.ccclass;
var f = u.property;
var _ = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.spName = null;
    e.armShow = null;
    e._onClickCB = null;
    e._skinIdx = -1;
    return e;
  }
  r(e, t);
  e.prototype.init = function (t) {
    this._onClickCB = t;
  };
  e.prototype.setSkinIdx = function (t) {
    this._skinIdx = t;
    console.log(this._skinIdx, "index");
    switch (this._skinIdx) {
      case 21:
        this.armShow.node.x = 0;
        this.armShow.node.y = -120;
        this.armShow.node.angle = 0;
        break;
      case 24:
      case 25:
        this.armShow.node.x = 0;
        this.armShow.node.y = -180;
        this.armShow.node.angle = 0;
        break;
      case 22:
        this.armShow.node.x = -125;
        this.armShow.node.y = 0;
        this.armShow.node.angle = -90;
        break;
      default:
        this.armShow.node.x = -70;
        this.armShow.node.y = 0;
        this.armShow.node.angle = -90;
    }
    var e = n.languageSelect.curLanguage;
    this.spName.spriteFrame = c.DRes.getImage_snakeSkinName(this._skinIdx, 2, e);
    this.armShow.playAnimation("skin_ui_" + t, 0);
  };
  e.prototype.onClick = function () {
    if (this._onClickCB) {
      this._onClickCB(this._skinIdx);
    }
    d.default.playEFM("ef_ui_button");
  };
  l([f(cc.Sprite)], e.prototype, "spName", undefined);
  l([f(dragonBones.ArmatureDisplay)], e.prototype, "armShow", undefined);
  return l([h], e);
}(cc.Component);
s.default = _;