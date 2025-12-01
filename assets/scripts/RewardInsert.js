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
    e._jumpList = null;
    e._items = [];
    e.isShow = false;
    e._panel = null;
    e._mask = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    cc.game.addPersistRootNode(this.node);
    this._mask = this.node.getChildByName("Mask");
    this._panel = this.node.getChildByName("Panel");
    for (var t = 0; t < 6; t++) {
      var e = this._panel.getChildByName("Item" + t).getComponent("QCrossWidgetItem");
      e._location = l.SubLocation.isReward;
      this._items.push(e);
    }
    var i;
    i = cc.winSize.height < cc.winSize.width ? cc.winSize.width / 1920 * 0.7 : cc.winSize.width / 1080;
    this._panel.scale = i;
  };
  e.prototype.start = function () {
    this._jumpList = s.utils.getRecommondGameList();
    if (this._jumpList && this._jumpList.length > 0) {
      this._initWidget();
    } else {
      cc.warn("交叉推广数据为null,激励插屏组件不显示!");
      if (s.utils.adManager.videoCallBack) {
        s.utils.adManager.videoCallBack(false, "激励组件加载失败！");
      }
      s.utils.adManager.videoCallBack = null;
      this.node.destroy();
    }
  };
  e.prototype._initWidget = function () {
    for (var t = 0, e = 0; e < this._jumpList.length; e++) {
      var i = this._jumpList[e];
      if (i && i.logo) {
        var o = t;
        if (o >= this._items.length) {
          return;
        }
        t++;
        this._items[o].init(i);
      }
    }
  };
  e.prototype.hide = function () {
    this._panel.active = false;
    this._mask.active = false;
  };
  e.prototype.onCloseBtnHandler = function () {
    this.hide();
    if (s.utils.adManager.videoCallBack) {
      s.utils.adManager.videoCallBack(false, "未点击试玩奖励！");
    }
    s.utils.adManager.videoCallBack = null;
  };
  e.prototype.update = function () {
    if (!this.isShow) {
      c.default.showLog("show insertReward>>>>>");
      r.default.SendEvent("显示激励插屏");
      this.isShow = true;
      this._panel.active = true;
      this._mask.active = true;
    }
  };
  return a([u], e);
}(cc.Component);
exports.default = h;