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
var l = require("./YwLogUtils");
var c = cc._decorator;
var d = c.ccclass;
c.property;
var u = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._jumpList = null;
    e._items = [];
    e._pageView = null;
    e._pageItem = null;
    e._pageRecItem = null;
    e._btnCanel = null;
    e._btnOk = null;
    e._panel = null;
    e.nativeData = null;
    e._nativeIsShow = false;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this._panel = this.node.getChildByName("Panel");
    this._pageView = this._panel.getChildByName("PageView").getComponent(cc.PageView);
    this._pageItem = this._pageView.content.getChildByName("Panel");
    this._pageRecItem = this._pageItem.children[0];
    this._pageView.content.removeAllChildren();
    this._btnCanel = this._panel.getChildByName("btnCancel");
    this._btnOk = this._panel.getChildByName("btnOk");
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    var t;
    t = cc.winSize.height < cc.winSize.width ? cc.winSize.width / 1920 * 0.7 : cc.winSize.width / 1080;
    this._panel.scale = t;
  };
  e.prototype.start = function () {
    this._jumpList = s.utils.getRecommondGameList();
    if (this._jumpList && this._jumpList.length > 0) {
      this._initWidget();
    }
  };
  e.prototype.hideLastNode = function () {
    for (var t = 5; t > 2; t--) {
      this._items[t].node.active = false;
    }
  };
  e.prototype.onBtnCanelHandler = function () {
    l.default.showLog("点击取消按钮！");
    this.node.destroy();
  };
  e.prototype.onBtnOkHandler = function () {
    l.default.showLog("点击确定按钮！");
    s.utils.Tool_Native.GameExit();
  };
  e.prototype._initWidget = function () {
    s.utils.postRecommentShowData(r.SubLocation.isGameExitDialog);
    var t = Math.floor(this._jumpList.length / 6);
    l.default.showLog("qcrosswidget >>> totalPage = " + t);
    for (var e = 0, i = 0; i < t; i++) {
      var o = cc.instantiate(this._pageItem);
      o.removeAllChildren();
      this._pageView.addPage(o);
      for (var n = 0; n < 6 && this._jumpList[e]; n++) {
        var a = cc.instantiate(this._pageRecItem);
        o.addChild(a);
        a.getComponent("QCrossWidgetItem")._location = r.SubLocation.isStatement;
        var c = this._jumpList[e];
        a.getComponent("QCrossWidgetItem").init(c);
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
    l.default.showLog("退出弹窗组件" + e + "秒自动刷新");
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
  return a([d], e);
}(cc.Component);
exports.default = u;