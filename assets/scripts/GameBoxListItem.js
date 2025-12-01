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
var s = require("./YwLogUtils");
var r = cc._decorator;
var l = r.ccclass;
r.property;
var c = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.data = null;
    e.titleLabel = null;
    e._dataDirty = false;
    e._gameList = null;
    e._gameItems = [];
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this.titleLabel = this.node.getChildByName("titleLabel").getComponent(cc.RichText);
    this._gameList = this.node.getChildByName("listLay");
    for (var t = 0; t < this._gameList.childrenCount; t++) {
      this._gameItems.push(this._gameList.children[t].getComponent("GameBoxListGameItem"));
      this._gameList.children[t].active = false;
    }
  };
  e.prototype.init = function (t) {
    this.data = t;
    this._dataDirty = true;
  };
  e.prototype.update = function () {
    if (this._dataDirty) {
      this._dataDirty = false;
      this.updateItem();
    }
  };
  e.prototype.updateItem = function () {
    if (this.data && (s.default.showLog("boxList: ", this.data), this.data.title && (this.titleLabel.string = "<b>" + this.data.title + "</b>"), this.data.infos && this.data.infos.length > 0)) {
      for (var t = 0; t < this.data.infos.length; t++) {
        if (this._gameItems[t]) {
          this._gameItems[t].init(this.data.infos[t]);
          this._gameItems[t].node.active = true;
        }
      }
    }
  };
  return a([l], e);
}(cc.Component);
exports.default = c;