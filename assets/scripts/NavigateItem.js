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
var l = n("DRes");
var c = n("GameRun");
var d = cc._decorator;
var u = d.ccclass;
var h = d.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.spIcon = null;
    e.lbName = null;
    e._index = 0;
    e._onClicked = null;
    return e;
  }
  s(e, t);
  e.prototype.setIndex = function (t, e) {
    if (e === undefined) {
      e = null;
    }
    this._index = t;
    this._onClicked = e;
    var i = c.default.getMoreGameData(this._index);
    if (i.local && i.local == 1) {
      this.spIcon.spriteFrame = l.DRes.getImage(i.game_icon);
    } else {
      this.spIcon.spriteFrame = i.sfIcon;
    }
    if (this.lbName) {
      this.lbName.string = i.game_name;
    }
  };
  e.prototype.getIndex = function () {
    return this._index;
  };
  e.prototype.onClick = function () {
    var t = c.default.getMoreGameData(this._index);
    if (t) {
      var e = t.appid;
      t.game_path;
      var i = t.game_name;
      console.log("------------ navigate to [name: 0, id: 1]", i, e);
      if (this._onClicked) {
        this._onClicked(this._index);
      }
    }
  };
  r([h(cc.Sprite)], e.prototype, "spIcon", undefined);
  r([h(cc.Label)], e.prototype, "lbName", undefined);
  return r([u], e);
}(cc.Component);
a.default = f;