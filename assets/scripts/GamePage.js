var o;
var n = this && this.__extends || (o = function (t, e) {
  return (o = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function (t, e) {
    t.__proto__ = e;
  } || function (t, e) {
    for (var i in e) {
      if (Object.prototype.hasOwnProperty.call(e, i)) {
        t[i] = e[i];
      }
    }
  })(t, e);
}, function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
});
var a = this && this.__decorate || function (t, e, i, o) {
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
var s = require("./YZ_Constant");
var r = cc._decorator;
var l = r.ccclass;
r.property;
var c = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._gameList = null;
    e._gameItemNodes = [];
    e._isContentFilled = false;
    e._dataDirty = false;
    return e;
  }
  n(e, t);
  e.prototype.init = function (t) {
    this._gameList = t;
    this._dataDirty = true;
  };
  e.prototype.onLoad = function () {
    this._gameItemNodes = this.node.children;
    for (var t = 0; t < this._gameItemNodes.length; t++) {
      this._gameItemNodes[t].active = false;
    }
  };
  e.prototype.update = function () {
    if (this._dataDirty) {
      this._dataDirty = false;
      this._updateContent();
    }
  };
  e.prototype._updateContent = function () {
    if (this._gameList && this._gameList.length > 0 && this._gameList.length <= 5) {
      this._isContentFilled = true;
      for (var t = null, e = 0; e < this._gameList.length; e++) {
        t = this._gameList[e];
        var i = this._gameItemNodes[e];
        i.getComponent("GameItem").init(t, s.SubLocation.isScrollbar);
        i.active = true;
      }
    }
  };
  return a([l], e);
}(cc.Component);
exports.default = c;