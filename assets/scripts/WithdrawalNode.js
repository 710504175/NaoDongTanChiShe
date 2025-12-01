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
    e.balanceLbl = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this.balanceLbl = this.node.getComponentInChildren(cc.Label);
  };
  e.prototype.init = function () {
    if (s.utils.yzRedBagInfo.balance > 0) {
      this.balanceLbl.string = "¥" + s.utils.yzRedBagInfo.balance;
    } else {
      this.balanceLbl.string = "¥0.00";
    }
  };
  e.prototype.showWithdrawalPanel = function () {
    s.utils.SendEvent("红包提现框-点击提现按钮！");
    s.utils.showWithdrawalPanel();
  };
  e.prototype.onEnable = function () {
    var t = this;
    s.utils.SendEvent("红包提现框-展示成功！");
    this.init();
    cc.game.on("YZ_RED_BAG_BALANCE_CHANGE", function () {
      t.init();
    }, this);
  };
  e.prototype.onDisable = function () {
    this.unscheduleAllCallbacks();
    this.node.targetOff(this);
    cc.game.targetOff(this);
  };
  return a([l], e);
}(cc.Component);
exports.default = c;