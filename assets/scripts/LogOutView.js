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
    e.scrollView = null;
    e.content = null;
    e.logLabel = null;
    e.logArray = [];
    e.clearBtn = null;
    e.showLogViewBtn = null;
    e.hideLogViewBtn = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    var t;
    t = cc.winSize.height < cc.winSize.width ? cc.winSize.width / 1920 * 0.7 : cc.winSize.width / 1080;
    this.node.scale = t;
  };
  e.prototype.start = function () {
    var t = this;
    this.initUi();
    this.initListener();
    this.initData();
    this.schedule(function () {
      t.showLog();
    }, 0);
  };
  e.prototype.initUi = function () {
    this.scrollView = this.node.getChildByName("ScrollView").getComponent(cc.ScrollView);
    this.showLogViewBtn = this.node.getChildByName("BtnShowLogView");
    this.hideLogViewBtn = this.node.getChildByName("BtnHideLogView");
    this.clearBtn = this.node.getChildByName("BtnClearLog");
    this.content = this.scrollView.content;
    this.logLabel = this.content.children[0];
    this.content.removeAllChildren();
  };
  e.prototype.addLog = function (t) {
    this.logArray.push(t);
  };
  e.prototype.showLog = function () {
    var t = this;
    if (this.logArray.length > 0) {
      var e = this.logArray.splice(0);
      this.logArray = [];
      e.forEach(function (e) {
        var i = cc.instantiate(t.logLabel);
        i.getComponent(cc.Label).string = "" + e;
        t.content.addChild(i);
      });
    }
  };
  e.prototype.initListener = function () {};
  e.prototype.initData = function () {};
  e.prototype.onShowLogView = function () {
    this.scrollView.node.active = true;
    this.clearBtn.active = true;
    this.showLogViewBtn.active = false;
    this.hideLogViewBtn.active = true;
  };
  e.prototype.onHideLogView = function () {
    this.scrollView.node.active = false;
    this.clearBtn.active = false;
    this.showLogViewBtn.active = true;
    this.hideLogViewBtn.active = false;
  };
  e.prototype.clearLogView = function () {
    this.content.removeAllChildren();
  };
  return a([l], e);
}(cc.Component);
exports.default = c;