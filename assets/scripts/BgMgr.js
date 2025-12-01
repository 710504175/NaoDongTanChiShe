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
var l = n("Tools");
var c = cc._decorator;
var d = c.ccclass;
var u = c.property;
var h = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.spBg = null;
    e.ndBorder_l = null;
    e.ndBorder_r = null;
    e.ndBorder_b = null;
    e.ndBorder_t = null;
    e.sfBgs = [];
    e.gameCtrl = null;
    e._imgW = 0;
    e._imgH = 0;
    return e;
  }
  s(e, t);
  e.prototype.initBg = function (t, e) {
    this.gameCtrl = t;
    var i = this.sfBgs[e];
    var o = this.gameCtrl._camSize;
    this._imgW = i.getRect().width;
    this._imgH = i.getRect().height;
    o = o.add(cc.v2(this._imgW, this._imgH));
    var n = (Math.ceil(o.x / this._imgW) + 2) * this._imgW;
    var a = (Math.ceil(o.y / this._imgH) + 2) * this._imgH;
    this.spBg.spriteFrame = i;
    this.spBg.node.setContentSize(n, a);
    this.spBg.node.setPosition(0, 0);
    this.spBg.node.setAnchorPoint(0, 0);
    this.ndBorder_l.setContentSize(20, o.y);
    this.ndBorder_r.setContentSize(20, o.y);
    this.ndBorder_b.setContentSize(o.x, 20);
    this.ndBorder_t.setContentSize(o.x, 20);
  };
  e.prototype.updateBg = function (t) {
    var e = this.gameCtrl._camSize;
    e = e.add(cc.v2(this._imgW, this._imgH));
    var i = t.sub(e.div(2));
    var o = Math.floor(i.x / this._imgW) * this._imgW;
    var n = Math.floor(i.y / this._imgH) * this._imgH;
    this.spBg.node.setPosition(o, n);
    var a = this.gameCtrl._worldSize;
    var s = this.ndBorder_l.height / 2 - 6;
    var r = l.default.getRange(t.y, s, a.y - s);
    this.ndBorder_l.setPosition(-3, r);
    this.ndBorder_r.setPosition(a.x + 3, r);
    var c = this.ndBorder_b.width / 2 - 6;
    var d = l.default.getRange(t.x, c, a.x - c);
    this.ndBorder_b.setPosition(d, -3);
    this.ndBorder_t.setPosition(d, a.y + 3);
  };
  r([u(cc.Sprite)], e.prototype, "spBg", undefined);
  r([u(cc.Node)], e.prototype, "ndBorder_l", undefined);
  r([u(cc.Node)], e.prototype, "ndBorder_r", undefined);
  r([u(cc.Node)], e.prototype, "ndBorder_b", undefined);
  r([u(cc.Node)], e.prototype, "ndBorder_t", undefined);
  r([u([cc.SpriteFrame])], e.prototype, "sfBgs", undefined);
  return r([d], e);
}(cc.Component);
a.default = h;