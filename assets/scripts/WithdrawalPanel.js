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
var l = cc._decorator;
var c = l.ccclass;
l.property;
var d = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._closeBtn = null;
    e._withdrawalBtn = null;
    e._moneyItemNodes = null;
    e._panel = null;
    e._balanceLbl = null;
    e._redBagInfo = null;
    e._location = r.SubLocation.isMoreGame;
    e._selectedMoneyItemIndex = -1;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    this._panel = this.node.getChildByName("Panel");
    this._moneyItemNodes = this._panel.getChildByName("WithdrawalPriceNodes").children;
    this._balanceLbl = this._panel.getChildByName("balanceLabel").getComponent(cc.Label);
    this._redBagInfo = s.utils.yzRedBagInfo;
    var t;
    t = cc.winSize.height < cc.winSize.width ? cc.winSize.width / 1920 * 0.5 : cc.winSize.width / 1080;
    this._panel.scale = t;
    this._initWidget();
  };
  e.prototype._initWidget = function () {
    var t = this;
    if (this._redBagInfo.balance > 0) {
      this._balanceLbl.string = this._redBagInfo.balance + "元";
    }
    for (var e = function (e) {
        var o = s.utils.yzRedBagInfo.withdrawaMoneys[e];
        if (o) {
          i._moneyItemNodes[e].getChildByName("PriceLbl").getComponent(cc.Label).string = o + "元";
          i._moneyItemNodes[e].on(cc.Node.EventType.TOUCH_START, function () {
            t.selectedMoneyNode(e);
          }, i);
        }
      }, i = this, o = 0; o < 4; o++) {
      e(o);
    }
  };
  e.prototype.selectedMoneyNode = function (t) {
    var e = this;
    if (this._redBagInfo.balance >= s.utils.yzRedBagInfo.withdrawaMoneys[t]) {
      this._selectedMoneyItemIndex = t;
      this._moneyItemNodes.forEach(function (i, o) {
        if (t != o) {
          e._moneyItemNodes[o].getChildByName("selectedBg").active = false;
        }
      });
      this._moneyItemNodes[t].getChildByName("selectedBg").active = true;
    } else {
      s.utils.showMsg("当前余额不足！");
    }
  };
  e.prototype.withDrawalMoney = function () {
    console.log("money");
    if (!(this._selectedMoneyItemIndex > -1)) {
      s.utils.showMsg("请选择要提现的金额！");
    }
  };
  e.prototype._updatePanel = function () {
    s.utils.postRecommentShowData(this._location);
    this._initWidget();
  };
  e.prototype.init = function () {};
  e.prototype.show = function () {
    this.node.active = true;
  };
  e.prototype.hide = function () {
    this.node.active = false;
  };
  e.prototype.onCloseBtnHandler = function () {
    this.hide();
  };
  return a([c], e);
}(cc.Component);
exports.default = d;