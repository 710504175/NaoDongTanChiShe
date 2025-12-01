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
var s = cc._decorator;
var r = s.ccclass;
var l = s.property;
var c = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.runTime = 0.3;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    if (cc.winSize.height < cc.winSize.width) {
      this.node.scale = cc.view.getDesignResolutionSize().width / 1920 * 0.5;
    } else {
      this.node.scale = cc.view.getDesignResolutionSize().width / 1080 * 0.5;
    }
  };
  e.prototype.onEnable = function () {
    this.node.runAction(cc.sequence(cc.moveBy(this.runTime, cc.v2(-50, 50)), cc.moveBy(this.runTime, cc.v2(50, -50))).repeatForever());
  };
  e.prototype.onDisable = function () {
    this.node.stopAllActions();
  };
  a([l({
    type: cc.Float
  })], e.prototype, "runTime", undefined);
  return a([r], e);
}(cc.Component);
exports.default = c;