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
var s = require("./Utils");
var r = cc._decorator;
var l = r.ccclass;
r.property;
var c = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._redBagProgressNode = null;
    e._isInit = false;
    e._data = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this._redBagProgressNode = this.getComponentInChildren("RedBagProgressNode");
    this._redBagProgressNode.node.active = false;
  };
  e.prototype.onEnable = function () {
    var t = this;
    s.utils.registerServerInitEvent(function () {
      t._initWidget();
    }, this);
  };
  e.prototype.init = function (t) {
    this._data = t;
  };
  e.prototype.onDisable = function () {
    s.utils.unregisterServerInitEvent(this);
  };
  e.prototype._initWidget = function () {
    this._redBagProgressNode._location = this._data ? this._data.location : "default";
    this._redBagProgressNode.node.active = true;
  };
  return a([l], e);
}(cc.Component);
exports.default = c;