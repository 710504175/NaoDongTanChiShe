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
var r = require("./YZ_Constant");
var l = require("./YZ_LocalStorage");
var c = cc._decorator;
var d = c.ccclass;
c.property;
var u = function (t) {
  function e() {
    return t !== null && t.apply(this, arguments) || this;
  }
  n(e, t);
  e.prototype.onRemoveAd = function () {
    var t = this;
    s.utils.SendEvent("点击了去除广告挂件");
    s.utils.showNotifyPanel({
      type: r.NotifyType.SendPay,
      closeCallBack: function () {
        if (l.default.getItem(r.default.ST_REMOVE_AD, "false") == "true") {
          t.node.stopAllActions();
          t.node.destroy();
        }
      },
      group: this.node.group
    });
  };
  return a([d], e);
}(cc.Component);
exports.default = u;