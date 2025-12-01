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
var r = require("./PlatUtils");
var l = cc._decorator;
var c = l.ccclass;
l.property;
var d = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._recommendNode = null;
    e._isInit = false;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this._recommendNode = this.getComponentInChildren("RecommendGamesNode");
    this._recommendNode.node.active = false;
  };
  e.prototype.onEnable = function () {
    var t = this;
    s.utils.registerServerInitEvent(function () {
      t._initWidget();
    }, this);
  };
  e.prototype.onDisable = function () {
    s.utils.unregisterServerInitEvent(this);
  };
  e.prototype._initWidget = function () {
    if (!this._isInit) {
      var t = true;
      if (s.utils.isShowRecommondGamesList()) {
        if (r.default.IsDouyin) {
          if (!s.utils.Tool_Douyin.isShowMoreGamesModal()) {
            this.node.destroy();
          }
        }
        var e = s.utils.getRecommondGameList();
        if (e) {
          if (e.length > 0) {
            this._isInit = true;
            this._recommendNode.init(e);
            this._recommendNode.node.active = true;
          } else {
            cc.warn("交叉推广数据长度为0");
            t = false;
          }
        } else {
          cc.warn("交叉推广数据为null!");
          t = false;
        }
      }
      if (!t) {
        this.node.destroy();
      }
    }
  };
  return a([c], e);
}(cc.Component);
exports.default = d;