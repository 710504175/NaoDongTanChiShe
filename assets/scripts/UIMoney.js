require("./Utils");
var o;
var n;
var a = (o = require("./YouWanAnalytics")) && o.__esModule ? o : {
  default: o
};
var s = require;
var r = exports;
n = function (t, e) {
  return (n = Object.setPrototypeOf || {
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
var l = function (t, e) {
  function i() {
    this.constructor = t;
  }
  n(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var c = function (t, e, i, o) {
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
Object.defineProperty(r, "__esModule", {
  value: true
});
var d = s("DConfig");
var u = s("DSave");
var h = s("GameRun");
var f = s("UIMgr");
var _ = cc._decorator;
var p = _.ccclass;
var g = _.property;
var v = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndGold = null;
    e.ndGoldIcon = null;
    e.lbGoldVal = null;
    e.ndDiamond = null;
    e.ndDiamondIcon = null;
    e.lbDiamondVal = null;
    return e;
  }
  l(e, t);
  e.prototype.onLoad = function () {};
  e.prototype.update = function () {
    this.lbGoldVal.string = "" + u.DBase.getMoney(d.aw.Money.Golds);
    this.lbDiamondVal.string = "" + u.DBase.getMoney(d.aw.Money.Diamonds);
  };
  e.prototype.onClick_gold = function () {
    a.default.EventWithName("点击按钮——获取金币");
    f.default.instance.popGift.setOpen(null, {
      index: d.aw.GiftIndex.Gold
    });
    h.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_diamond = function () {
    a.default.EventWithName("点击按钮——获取钻石");
    f.default.instance.popGift.setOpen(null, {
      index: d.aw.GiftIndex.Diamond
    });
    h.default.playEFM("ef_ui_button");
  };
  c([g(cc.Node)], e.prototype, "ndGold", undefined);
  c([g(cc.Node)], e.prototype, "ndGoldIcon", undefined);
  c([g(cc.Label)], e.prototype, "lbGoldVal", undefined);
  c([g(cc.Node)], e.prototype, "ndDiamond", undefined);
  c([g(cc.Node)], e.prototype, "ndDiamondIcon", undefined);
  c([g(cc.Label)], e.prototype, "lbDiamondVal", undefined);
  return c([p], e);
}(cc.Component);
r.default = v;