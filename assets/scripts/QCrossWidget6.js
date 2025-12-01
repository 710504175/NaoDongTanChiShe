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
var r = require("./AldUtils");
var l = require("./YZ_Constant");
var c = require("./YwLogUtils");
var d = cc._decorator;
var u = d.ccclass;
d.property;
var h = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._pageView = null;
    e._pageItem = null;
    e._pageRecItem = null;
    e._jumpList = null;
    e._items = [];
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this._pageView = this.node.getChildByName("PageView").getComponent(cc.PageView);
    this._pageItem = this._pageView.content.getChildByName("Panel");
    this._pageRecItem = this._pageItem.children[0];
    this._pageView.content.removeAllChildren();
    r.default.SendEvent("显示6元素交叉推广组件");
  };
  e.prototype.start = function () {
    this._jumpList = s.utils.getRecommondGameList();
    if (this._jumpList && this._jumpList.length > 0) {
      this._initWidget();
    } else {
      cc.warn("交叉推广数据为null, 6元素交叉推广组件不显示!");
      this.node.destroy();
    }
  };
  e.prototype._initWidget = function () {
    var t = Math.ceil(this._jumpList.length / 6);
    c.default.showLog("qcrosswidget >>> totalPage = " + t);
    for (var e = 0, i = 0; i < t; i++) {
      var o = cc.instantiate(this._pageItem);
      o.removeAllChildren();
      this._pageView.addPage(o);
      for (var n = 0; n < 6 && this._jumpList[e]; n++) {
        var a = cc.instantiate(this._pageRecItem);
        o.addChild(a);
        a.getComponent("QCrossWidgetItem")._location = l.SubLocation.isQCross;
        var s = this._jumpList[e];
        a.getComponent("QCrossWidgetItem").init(s);
        e++;
      }
    }
    this.autoRefrshPageView();
  };
  e.prototype.autoRefrshPageView = function () {
    var t = this;
    this.unscheduleAllCallbacks();
    var e = 3;
    if (s.utils.ServerConfig && s.utils.ServerConfig.statement_auto_refresh) {
      e = s.utils.ServerConfig.statement_auto_refresh;
    }
    c.default.showLog("结算交叉推广组件" + e + "秒自动刷新");
    this.schedule(function () {
      var e = t._pageView.getPages().length;
      var i = t._pageView.getCurrentPageIndex();
      if ((i = i < e && i + 1 !== e ? i + 1 : 0) == 0) {
        t._pageView.scrollToPage(i, 0);
      } else {
        t._pageView.scrollToPage(i, 2);
      }
    }, e);
  };
  return a([u], e);
}(cc.Component);
exports.default = h;