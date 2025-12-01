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
var l = require("./YwLogUtils");
var c = cc._decorator;
var d = c.ccclass;
c.property;
var u = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._tryGameNode = null;
    e._btnClose = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this._tryGameNode = this.getComponentInChildren("NativeTryGameNode");
    this._tryGameNode.node.active = false;
    this._btnClose = this._tryGameNode.node.getChildByName("BtnClose");
  };
  e.prototype.init = function () {
    if (!this._tryGameNode) {
      this._tryGameNode = this.getComponentInChildren("NativeTryGameNode");
      this._btnClose = this._tryGameNode.node.getChildByName("BtnClose");
    }
    if (s.utils.isShowNativeTryGamesWidget()) {
      var t = true;
      if (s.utils.tryGameDate) {
        if (s.utils.tryGameDate.length <= 0) {
          cc.warn("res的长度不合法！");
          t = false;
        }
      } else {
        cc.warn("res不存在！");
        t = false;
      }
      l.default.showLog("原生抖动dataValid：" + t);
      if (t) {
        l.default.showLog("交叉推广数据:", JSON.stringify(s.utils.tryGameDate));
        this._tryGameNode.init({
          jump_refresh_time: s.utils.ServerConfig.native_icon_refresh_time,
          jump_list: s.utils.tryGameDate
        });
        this._tryGameNode.node.active = true;
        if (r.default.IsHuaWei) {
          l.default.showLog("华为平台，显示关闭按钮>>>>>");
          this._btnClose.active = true;
        }
      } else {
        this._tryGameNode.node.active = false;
      }
    } else {
      this._tryGameNode.node.active = false;
    }
  };
  e.prototype.close = function () {
    this._tryGameNode.node.opacity = 0;
  };
  return a([d], e);
}(cc.Component);
exports.default = u;