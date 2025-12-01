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
var r = require("./YwLogUtils");
var l = cc._decorator;
var c = l.ccclass;
var d = l.property;
var u = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.exitBtn = null;
    e.closeCallFunc = null;
    e.closeCount = 1;
    e.closeBtnClickCount = 0;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    s.utils.adManager.showCustomAd({
      location: 100
    });
    s.utils.adManager.showCustomAd({
      location: 101
    });
    var t;
    t = cc.winSize.height < cc.winSize.width ? cc.winSize.width / 1920 * 0.75 : cc.winSize.width / 1080;
    if (s.utils.getConfigByKey("custom_panel_close_count")) {
      this.closeCount = s.utils.getConfigByKey("custom_panel_close_count");
    }
    cc.find("Panel", this.node).scale = t;
    this.exitBtn.runAction(cc.fadeIn(3));
  };
  e.prototype.onExitBtnClickListener = function () {
    r.default.showLog("退出游戏模版弹窗！");
    this.closeBtnClickCount++;
    if (this.closeCount == this.closeBtnClickCount) {
      cc.director.emit("CloseCustomADPanel");
      this.node.destroy();
      s.utils.adManager.hideCustomAd({
        location: 100
      });
      s.utils.adManager.hideCustomAd({
        location: 101
      });
      if (this.closeCallFunc) {
        this.closeCallFunc();
      }
    }
  };
  a([d({
    type: cc.Node
  })], e.prototype, "exitBtn", undefined);
  return a([c], e);
}(cc.Component);
exports.default = u;