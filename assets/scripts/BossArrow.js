var o;
var n = exports;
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
var a = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var s = function (t, e, i, o) {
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
Object.defineProperty(n, "__esModule", {
  value: true
});
var r = cc._decorator;
var l = r.ccclass;
r.property;
var c = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.target = null;
    e.startPos = null;
    e.isShow = true;
    e.gameCtrl = null;
    return e;
  }
  a(e, t);
  e.prototype.init = function (t, e) {
    if (t) {
      this.target = t;
      this.gameCtrl = e;
      this.moveAnim();
    }
  };
  e.prototype.moveAnim = function () {
    var t = this.node.getChildByName("icon");
    cc.tween(t).repeatForever(cc.tween(t).to(0.3, {
      y: t.y + 50
    }).to(0.3, {
      y: t.y
    }).to(0.3, {
      y: t.y + 50
    }).to(0.3, {
      y: t.y
    }).delay(2).start()).start();
  };
  e.prototype.updateInfo = function () {
    if (this.gameCtrl.snakeMgr.getHero()) {
      if (this.isShow == 1) {
        var t = this.target.node.getPosition();
        var e = this.getAngleByVec(this.gameCtrl.snakeMgr.getHero()._snake.getPos_head(), t);
        var i = this.getDistance(this.gameCtrl.snakeMgr.getHero()._snake.getPos_head(), t);
        this.node.angle = e;
        this.node.setPosition(this.gameCtrl.snakeMgr.getHero()._snake.getPos_head());
        this.node.opacity = i ? 1 : 255;
      }
      if (!this.target.isLife()) {
        this.removeArrow();
      }
    }
  };
  e.prototype.getAngleByVec = function (t, e) {
    var i = e.x - t.x;
    var o = e.y - t.y;
    return -(90 - cc.misc.radiansToDegrees(Math.atan2(o, i)));
  };
  e.prototype.getDistance = function (t, e) {
    var i = t.sub(e);
    return Math.abs(i.x) < 800 && Math.abs(i.y) < 400;
  };
  e.prototype.onDestroy = function () {};
  e.prototype.removeArrow = function () {
    this.node.destroy();
  };
  e.prototype.update = function (t) {
    this.updateInfo(t);
  };
  return s([l], e);
}(cc.Component);
n.default = c;