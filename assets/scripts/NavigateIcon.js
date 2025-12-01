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
    e._timer = 0;
    return e;
  }
  s(e, t);
  e.prototype.update = function (t) {
    this._timer += t;
    if (this._timer > 2) {
      this._timer = -3;
      cc.tween(this.node).to(0.1, {
        angle: 10
      }).to(0.2, {
        angle: -10
      }).to(0.2, {
        angle: 10
      }).to(0.2, {
        angle: -10
      }).to(0.2, {
        angle: 10
      }).to(0.1, {
        angle: 0
      }).start();
    }
  };
  e.prototype.setIndex = function (t, e, i) {
    var o = this;
    if (e === undefined) {
      e = true;
    }
    if (i === undefined) {
      i = null;
    }
    this._index = t;
    this._onClicked = i;
    var n;
    var a = c.default.getMoreGameData(this._index);
    n = a.local && a.local == 1 ? l.DRes.getImage(a.game_icon) : a.sfIcon;
    if (e) {
      cc.tween(this.node).to(0.2, {
        scale: 0
      }).call(function () {
        o.spIcon.spriteFrame = n;
        if (o.lbName) {
          o.lbName.string = a.game_name;
        }
      }).to(0.2, {
        scale: 1
      }).start();
    } else {
      this.spIcon.spriteFrame = n;
      this.node.setScale(1);
    }
    this._timer = 0;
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