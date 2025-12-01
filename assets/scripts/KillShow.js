var o;
var n = require;
var a = exports;
o = function (t, e) {
  return (o = Object.setPrototypeOf || {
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
var s = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var r = function (t, e, i, o) {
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
Object.defineProperty(a, "__esModule", {
  value: true
});
var l = n("DRes");
var c = cc._decorator;
var d = c.ccclass;
var u = c.property;
var h = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.spHead1 = null;
    e.lbName1 = null;
    e.spHead2 = null;
    e.lbName2 = null;
    return e;
  }
  s(e, t);
  e.prototype.setShow = function (t, e, i, o) {
    var n = this;
    this.spHead1.spriteFrame = l.DRes.getImage_killHead(e);
    this.lbName1.string = t;
    this.spHead2.spriteFrame = l.DRes.getImage_killHead(o);
    this.lbName2.string = i;
    var a = this.getComponent(cc.Animation);
    a.play();
    a.once(cc.Animation.EventType.FINISHED, function () {
      n.node.removeFromParent();
    });
  };
  r([u(cc.Sprite)], e.prototype, "spHead1", undefined);
  r([u(cc.Label)], e.prototype, "lbName1", undefined);
  r([u(cc.Sprite)], e.prototype, "spHead2", undefined);
  r([u(cc.Label)], e.prototype, "lbName2", undefined);
  return r([d], e);
}(cc.Component);
a.default = h;