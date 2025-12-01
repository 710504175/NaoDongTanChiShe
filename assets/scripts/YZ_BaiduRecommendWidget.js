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
var s = require("./PlatUtils");
var r = require("./Utils");
var l = require("./CompatibleTool");
var c = require("./YwLogUtils");
var d = cc._decorator;
var u = d.ccclass;
d.property;
var h = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._widget = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this._widget = this.getComponent(cc.Widget);
  };
  e.prototype.onEnable = function () {
    this.getComponent(cc.Sprite).enabled = false;
    if (s.default.IsBaidu && s.default.IsBaidu && r.utils.Tool_Baidu && r.utils.Tool_Baidu.canShowRecommendButton()) {
      if (s.default.IsBaidu && r.utils.Tool_Baidu && r.utils.Tool_Baidu.canShowRecommendButton()) {
        if (this._widget) {
          r.utils.Tool_Baidu.showRecommendationButton(l.default.position(this._widget.left, this._widget.top));
        } else {
          c.default.showLog("baidu recommend button widget component is null");
        }
      }
    } else {
      c.default.showLog("不支持交叉推广组件!");
      this.node.destroy();
    }
  };
  e.prototype.onDisable = function () {
    if (s.default.IsBaidu && r.utils.Tool_Baidu) {
      r.utils.Tool_Baidu.canShowRecommendButton();
    }
  };
  return a([u], e);
}(cc.Component);
exports.default = h;