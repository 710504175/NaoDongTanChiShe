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
var l = n("DConfig");
var c = n("DRes");
var d = n("Tools");
var u = l.aw.SnakeSkin;
var h = cc._decorator;
var f = h.ccclass;
var _ = h.property;
var p = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndHead = null;
    e.ndTail = null;
    e.ndBody = null;
    e.blustEffecf = null;
    e.armHead = null;
    e.armTail = null;
    e.spEffect = null;
    e._skin = 0;
    e._lenMin = 0;
    e._lenMax = 0;
    e._lenDst = 0;
    e._bodys = [];
    e._paths = [];
    e._blust = [];
    e._blustCount = 0;
    e._angle = 0;
    e._forceArea = new cc.Rect();
    return e;
  }
  s(e, t);
  e.prototype.setSkin = function (t) {
    this._skin = t;
    this.armHead.playAnimation("skin_" + this._skin, 0);
    this.ndTail.active = this.isSkin_hasTail();
  };
  e.prototype.isSkin_boss = function () {
    return this.isSkin_dragon() || this.isSkin_Eagle() || this.isSkin_Turtle();
  };
  e.prototype.isSkin_dragon = function () {
    return this._skin == u.Dragon || this._skin == u.Dragon2;
  };
  e.prototype.isSkin_Eagle = function () {
    return this._skin == u.Eagle || this._skin == u.Eagle2;
  };
  e.prototype.isSkin_Turtle = function () {
    return this._skin == u.Turtle || this._skin == u.Turtle2;
  };
  e.prototype.isSkin_noBody = function () {
    return this.isSkin_Eagle() || this.isSkin_Turtle();
  };
  e.prototype.isSkin_hasTail = function () {
    return c.DRes.getJson(c.DRes.snakeSkins)[this._skin][c.DRes.SnakeSkinsData.NoTail] == 1 || c.DRes.getJson(c.DRes.snakeSkins)[this._skin][c.DRes.SnakeSkinsData.NoTail].length > 0;
  };
  e.prototype.setLenLimit = function (t, e) {
    if (t === undefined) {
      t = 4;
    }
    if (e === undefined) {
      e = 500;
    }
    this._lenMin = t;
    this._lenMax = e;
  };
  e.prototype.setLenDst = function (t) {
    this._lenDst = d.default.getRange(t, this._lenMin, this._lenMax);
  };
  e.prototype.setLenDst_score = function (t) {
    this.setLenDst(this.getLenDst_Score(t));
  };
  e.prototype.setAngle = function (t) {
    this._angle = t;
    this.ndHead.angle = this._angle - 90;
  };
  e.prototype.getAngle = function () {
    return this._angle;
  };
  e.prototype.getScale = function (t) {
    if (t === undefined) {
      t = -1;
    }
    var e = 0.3;
    var i = t - this._lenMin;
    if (i < 0) {
      i = this._lenDst - this._lenMin;
    }
    e += Math.sqrt(i) / 35;
    e = Math.min(e, 1);
    if (this.isSkin_noBody()) {
      e = 0.5 + 1.5 * (e - 0.3) / 0.7;
    } else if (this.isSkin_boss()) {
      e *= 1.25;
    }
    return e;
  };
  e.prototype.getRadius_body = function (t) {
    if (t === undefined) {
      t = -1;
    }
    if (t <= 0) {
      t = this.getScale();
    }
    if (this.isSkin_noBody()) {
      return 100 * t;
    } else {
      return 50 * t;
    }
  };
  e.prototype.getRadius_head = function (t) {
    if (t === undefined) {
      t = -1;
    }
    if (t <= 0) {
      t = this.getScale();
    }
    if (this.isSkin_noBody()) {
      return 30 * t;
    } else {
      return 50 * t;
    }
  };
  e.prototype.getPos_neck = function () {
    var t = this.ndHead.getPosition();
    if (this._paths.length > 0) {
      t = this._paths[0].p;
    }
    return t.clone();
  };
  e.prototype.getPos_head = function () {
    var t = this.getPos_neck();
    var e = this.getHeight_head();
    if (e < 1) {
      return t;
    }
    var i = cc.v2(e, 0).rotate(this._angle * Math.PI / 180);
    return t.add(i);
  };
  e.prototype.getHeight_head = function () {
    return c.DRes.getJson(c.DRes.snakeSkins)[this._skin][c.DRes.SnakeSkinsData.HeadHeight] * this.getScale();
  };
  e.prototype.getScore_body = function (t) {
    var e = 800;
    e += t > 200 ? t * (30 + t) : t > 160 ? t * (30 + t / 2) : t > 130 ? t * (30 + t / 3) : t > 100 ? t * (30 + t / 4) : t > 50 ? t * (30 + t / 5) : t * (30 + t / 6);
    e = Math.min(e, 20000);
    return Math.floor(e);
  };
  e.prototype.getScore_len = function (t) {
    for (var e = 0, i = t - this._lenMin, o = 0; o < i; o++) {
      e += this.getScore_body(o);
    }
    return e;
  };
  e.prototype.getLenDst_Score = function (t) {
    for (var e = 0;;) {
      var i = this.getScore_body(e);
      if (i > t) {
        break;
      }
      t -= i;
      ++e;
    }
    var o = e + this._lenMin;
    if (o > this._lenMax) {
      o = this._lenMax;
    }
    return o;
  };
  e.prototype.isForceInvaded = function (t, e) {
    var i = t.getPos_head();
    var o = t.getRadius_head();
    var n = new cc.Rect(i.x - o, i.y - o, 2 * o, 2 * o);
    var a = this._forceArea.x - e;
    var s = this._forceArea.y - e;
    var r = this._forceArea.width + 2 * e;
    var l = this._forceArea.height + 2 * e;
    return new cc.Rect(a, s, r, l).intersects(n);
  };
  e.prototype.getForceArea = function () {
    return this._forceArea;
  };
  e.prototype.addBody = function () {
    var t = this._bodys.length;
    var e = new cc.Node("body");
    this.ndBody.addChild(e);
    this._bodys.push(e);
    e.setSiblingIndex(0);
    var i;
    var o = 0;
    var n = c.DRes.getJson(c.DRes.snakeSkins)[this._skin][c.DRes.SnakeSkinsData.BodyPieces];
    i = n.length;
    this.addEffect();
    if (i > 1) {
      o = Math.floor(t % i);
    }
    e.addComponent(cc.Sprite).spriteFrame = c.DRes.getImage_snakeSkin(this._skin, n[o]);
    return e;
  };
  e.prototype.addEffect = function () {
    var t = this._bodys.length;
    var e = new cc.Node("ndBlustEffect");
    var i = Math.floor(t / 4);
    if (this._blustCount != i) {
      this._blustCount = i;
    }
    if (this._blust.length >= this._blustCount) {
      this.removeEffect();
    } else {
      this.blustEffecf.addChild(e);
      this._blust.push(e);
      e.opacity = 0;
      e.addComponent(cc.Sprite).spriteFrame = this.spEffect;
    }
  };
  e.prototype.removeEffect = function () {
    for (var t = this._bodys.length, e = Math.floor(t / 4), i = 0; i < this._blust.length; i++) {
      if (i >= e) {
        this._blust.pop().removeFromParent();
      }
    }
  };
  e.prototype.delBody = function () {
    return this._bodys.length > this._lenMin && (this._bodys.pop().removeFromParent(), this.removeEffect(), true);
  };
  e.prototype.addPath = function (t, e) {
    this._paths.unshift({
      p: t.clone(),
      a: e
    });
  };
  e.prototype.delPath = function () {
    this._paths.pop();
  };
  e.prototype.initBodys = function (t, e) {
    if (e === undefined) {
      e = 0;
    }
    this.ndBody.removeAllChildren();
    this._bodys = [];
    this._paths = [];
    var i = this.getLenDst_Score(e);
    this.setLenDst(i);
    this.moveBodys(t, this._angle);
  };
  e.prototype.moveBodys = function (t, e) {
    var i = this.getScale();
    var o = this.getRadius_body(i);
    var n = 2 * o;
    var a = this._angle * Math.PI / 180;
    this.setAngle(e);
    this.ndHead.setScale(i);
    this.ndHead.setPosition(t);
    this.addPath(t, this._angle);
    for (var s = this.getBodyPathSpace(i), r = this._paths.length, l = (this._lenDst + 1) * s; r > l;) {
      this.delPath();
      --r;
    }
    var d = t;
    if (this.isSkin_Eagle()) {
      d = t.sub(cc.v2(20 * i, 0).rotate(a));
      this._forceArea = new cc.Rect(d.x - o, d.y - o, n, n);
    } else if (this.isSkin_Turtle()) {
      d = t.add(cc.v2(40 * i, 0).rotate(a));
      this._forceArea = new cc.Rect(d.x - o, d.y - o, n, n);
    } else {
      var u = this._bodys.length;
      for (u < this._lenDst && (this.addBody(), ++u); u > this._lenDst;) {
        this.delBody();
        --u;
      }
      d = this.getPos_head();
      this._forceArea = new cc.Rect(d.x - o, d.y - o, n, n);
      for (var h = 0; h < u; h++) {
        var f = this._paths[r - 1];
        var _ = (h + 1) * s - 1;
        var p = this._bodys[h];
        if (_ >= r - 1 + s) {
          p.active = false;
        } else if (_ >= r - 1 && this.ndTail.active) {
          p.active = false;
        } else {
          if (_ < r) {
            f = this._paths[_];
          }
          p.active = true;
          p.setPosition(f.p);
          p.angle = f.a - 90;
          p.setScale(i);
          var g = new cc.Rect(f.p.x - o, f.p.y - o, n, n);
          this._forceArea.union(this._forceArea, g);
        }
      }
    }
    if (this.ndTail.active) {
      var v = this._paths[r - 1];
      this.ndTail.setPosition(v.p);
      this.ndTail.angle = v.a - 90;
      this.ndTail.setScale(i);
      var y = c.DRes.getJson(c.DRes.snakeSkins)[this._skin][c.DRes.SnakeSkinsData.NoTail];
      if (y.length > 0) {
        for (var m = 0; m < this.ndTail.childrenCount; m++) {
          this.ndTail.children[m].active = false;
        }
        y = c.DRes.getJson(c.DRes.snakeSkins)[this._skin][c.DRes.SnakeSkinsData.NoTail][0];
        this.ndTail.getChildByName(y).active = true;
      }
    }
  };
  e.prototype.getBodyPathSpace = function (t) {
    if (t === undefined) {
      t = -1;
    }
    if (t <= 0) {
      t = this.getScale();
    }
    return Math.ceil(Math.max(8 * t, 4));
  };
  e.prototype.doDie = function () {
    var t = [];
    if (this.isSkin_noBody()) {
      var e = this.getPos_neck();
      var i = this.getRadius_body();
      var o = this._lenDst;
      o = d.default.getRange(o, 10, 50);
      for (var n = 0; n < o; n++) {
        var a = d.default.randomRange(0, 360);
        var s = d.default.randomRange(0, i);
        var r = cc.v2(s, 0).rotate(a * Math.PI / 180);
        t.push(r.add(e));
      }
    } else {
      var l = this._bodys.length;
      for (n = 0; n < l; n++) {
        r = this._bodys[n].getPosition();
        var c = d.default.randomRange(-15, 15);
        var u = d.default.randomRange(-15, 15);
        t.push(r.add(cc.v2(c, u)));
      }
    }
    return t;
  };
  e.prototype.checkCollision_border = function (t) {
    var e = this.getRadius_head();
    return this.checkWarning_border(t, e);
  };
  e.prototype.checkWarning_border = function (t, e) {
    var i = this.getPos_head();
    var o = 0;
    var n = 0;
    if (i.x < e) {
      o = 1;
    } else if (i.x > t.x - e) {
      o = 2;
    }
    if (i.y < e) {
      n = 1;
    } else if (i.y > t.y - e) {
      n = 2;
    }
    return {
      x: o,
      y: n
    };
  };
  e.prototype.checkCollision_snake = function (t) {
    var e = this.getRadius_head() + t.getRadius_head();
    var i = e * e;
    var o = t.getPos_head();
    var n = o.sub(this.getPos_head());
    if (n.magSqr() < i) {
      return 2;
    }
    if (this.isSkin_noBody()) {
      e = this.getRadius_body() + t.getRadius_head();
      if ((n = o.sub(this.getPos_neck())).magSqr() < e * e) {
        return 1;
      }
    } else {
      for (var a = this._bodys.length, s = 0; s < a; s++) {
        if (this._bodys[s].active && (n = o.sub(this._bodys[s].getPosition())).magSqr() < i) {
          return 1;
        }
      }
    }
    return 0;
  };
  e.prototype.checkWarning_snake = function (t, e) {
    var i = this.getPos_head();
    var o = e + this.getRadius_head() + t.getRadius_body();
    var n = o * o;
    var a = {
      f: 0,
      a: 0
    };
    if (t.isSkin_noBody()) {
      if ((u = (d = i.sub(t.getPos_neck())).magSqr()) < (o += 30 * t.getScale()) * o && u > 64) {
        a.f = 1;
        a.a = 180 * Math.atan2(d.y, d.x) / Math.PI;
      }
    } else {
      for (var s = false, r = cc.v2(1, 0).rotate(this._angle * Math.PI / 180), l = t._bodys.length, c = 0; c < l; c++) {
        var d;
        var u;
        if (t._bodys[c].active && !((u = (d = i.sub(t._bodys[c].getPosition())).magSqr()) > n || u < 64)) {
          var h = Math.sqrt(u);
          r = r.add(d.mul(1.2 * o / h));
          s = true;
        }
      }
      if (s) {
        a.f = 1;
        a.a = 180 * Math.atan2(r.y, r.x) / Math.PI;
      }
    }
    return a;
  };
  e.prototype.checkAttackHole = function (t) {
    var e = this.getPos_head().sub(t.node.getPosition());
    var i = t.getRudius2().x + this.getRadius_head();
    var o = t.getRudius2().y + this.getRadius_head();
    var n = this.getPos_head().y <= t.node.getPosition().y + t.getRudius2().y;
    var a = this.getPos_head().y >= t.node.getPosition().y - t.getRudius2().y;
    if (e.magSqr() < i * i || e.magSqr() < o * o && (!n || !a)) {
      if (this._lenDst - this._lenMin <= 0) {
        return {
          flag: 0,
          op: null,
          score: 0
        };
      }
      var s = this.getScore_len(this._lenDst - 1);
      var r = this.getPos_neck();
      var l = this.getBodyPathSpace();
      if (l >= this._paths.length) {
        l = this._paths.length - 1;
      }
      this._paths.splice(0, l);
      return {
        flag: 1,
        op: this.getPos_neck().sub(r),
        score: s
      };
    }
    return null;
  };
  e.prototype.checkAttackInsect = function (t) {
    var e = t.node.getPosition();
    var i = this.getRadius_head() + t.getRadius();
    var o = i * i;
    var n = {
      flag: 0,
      repelA: 0
    };
    var a = this.getPos_head();
    var s = e.sub(a);
    if (s.magSqr() < o) {
      n.flag = 1;
      n.repelA = Math.atan2(s.y, s.x);
    } else if (this.isSkin_noBody()) {
      if ((c = e.sub(this.getPos_neck())).magSqr() < o) {
        n.flag = 1;
        n.repelA = Math.atan2(c.y, c.x);
      }
    } else {
      for (var r = this._bodys.length, l = 0; l < r; l++) {
        var c;
        if (this._bodys[l].active && (c = e.sub(this._bodys[l].getPosition())).magSqr() < o) {
          n.flag = 1;
          n.repelA = Math.atan2(c.y, c.x);
          break;
        }
      }
    }
    return n;
  };
  r([_(cc.Node)], e.prototype, "ndHead", undefined);
  r([_(cc.Node)], e.prototype, "ndTail", undefined);
  r([_(cc.Node)], e.prototype, "ndBody", undefined);
  r([_(cc.Node)], e.prototype, "blustEffecf", undefined);
  r([_(dragonBones.ArmatureDisplay)], e.prototype, "armHead", undefined);
  r([_(dragonBones.ArmatureDisplay)], e.prototype, "armTail", undefined);
  r([_(cc.SpriteFrame)], e.prototype, "spEffect", undefined);
  return r([f], e);
}(cc.Component);
a.default = p;