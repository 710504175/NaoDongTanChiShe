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
    e.ratio = 1;
    e.okBtn = null;
    e.successFunc = null;
    e.failFunc = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    var t = cc.find("Panel", this.node);
    this.okBtn = cc.find("OKBtn", t);
    if (cc.winSize.height < cc.winSize.width) {
      this.ratio = cc.winSize.width / 1920 * 0.75;
    } else {
      this.ratio = cc.winSize.width / 1080;
    }
    cc.find("Panel", this.node).scale = this.ratio;
  };
  e.prototype.onDestroy = function () {
    cc.game.targetOff(this);
  };
  e.prototype.onOKClickListener = function () {
    var t = this;
    this.okBtn.getComponent(cc.Button).interactable = false;
    cc.game.targetOff(this);
    cc.game.on(r.default.ST_LOGIN_SUCCESS, function () {
      l.default.showLog("登录成功！");
      if (t.successFunc) {
        t.successFunc();
      }
      t.node.destroy();
    }, this);
    cc.game.on(r.default.ST_LOGIN_FAIL, function () {
      if (t.failFunc) {
        t.failFunc();
      }
      t.okBtn.getComponent(cc.Button).interactable = true;
    }, this);
    s.utils.login(null, null);
  };
  e.prototype.onCloseClickListener = function () {
    s.utils.GameExit();
  };
  return a([d], e);
}(cc.Component);
exports.default = u;