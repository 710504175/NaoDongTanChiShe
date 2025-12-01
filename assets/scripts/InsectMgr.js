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
var c = n("Insect");
var d = n("UIMgr");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.gameCtrl = null;
    e._beetles = [];
    e._spiders = [];
    e._addBeetleTimer = 0;
    e._addSpiderTimer = 0;
    return e;
  }
  s(e, t);
  e.prototype.initMgr = function (t) {
    this.gameCtrl = t;
    this.freeMgr();
    for (var e = this.gameCtrl._worldSize, i = 0; i < 3; i++) {
      var o = l.default.randomRange(0, e.x);
      var n = l.default.randomRange(0, e.y);
      this.addBeetle(cc.v2(o, n));
    }
    for (i = 0; i < 1; i++) {
      o = l.default.randomRange(0, e.x);
      n = l.default.randomRange(0, e.y);
      this.addSpider(cc.v2(o, n));
    }
    this._addBeetleTimer = 0;
    this._addSpiderTimer = 0;
  };
  e.prototype.freeMgr = function () {
    this.node.removeAllChildren();
    this._beetles = [];
    this._spiders = [];
  };
  e.prototype.updateMgr = function (t) {
    var e = this.gameCtrl._worldSize;
    var i = this.gameCtrl._camShowSize.mul(2);
    var o = this.gameCtrl._camCenter.sub(i.div(2));
    var n = o.add(i);
    var a = cc.Rect.fromMinMax(o, n);
    this.updateInsect(t, this._beetles, e, a);
    this.updateInsect(t, this._spiders, e, a);
    if (this._beetles.length < 20) {
      this._addBeetleTimer += t;
      if (this._addBeetleTimer >= 5) {
        this._addBeetleTimer = 0;
        var s = l.default.randomRange(0, e.x);
        var r = l.default.randomRange(0, e.y);
        this.addBeetle(cc.v2(s, r));
      }
    } else {
      this._addBeetleTimer = 0;
    }
    if (this._spiders.length < 3) {
      this._addSpiderTimer += t;
      if (this._addSpiderTimer >= 20) {
        this._addSpiderTimer = 0;
        s = l.default.randomRange(0, e.x);
        r = l.default.randomRange(0, e.y);
        this.addSpider(cc.v2(s, r));
      }
    } else {
      this._addSpiderTimer = 0;
    }
  };
  e.prototype.updateInsect = function (t, e, i, o) {
    for (var n = e.length, a = 0, s = 0; s < n; s++) {
      var r = e[s];
      r.update2(t, i);
      if (r.isOver()) {
        r.node.removeFromParent();
        e[s] = null;
        ++a;
      } else {
        do {
          if (!r.isLife()) {
            break;
          }
          var l = r.node.getPosition();
          if (o.contains(l)) {
            break;
          }
          var c = l.x + Math.ceil((o.xMin - l.x) / o.width) * o.width;
          var d = l.y + Math.ceil((o.yMin - l.y) / o.height) * o.height;
          if (c < 50) {
            c = c % o.width + o.width;
          }
          if (c > i.x - 50 && (c = c % o.width + Math.floor(i.x / o.width) * o.width) > i.x) {
            c -= o.width;
          }
          if (d < 50) {
            d = d % o.height + o.height;
          }
          if (d > i.y - 50 && (d = d % o.height + Math.floor(i.y / o.height) * o.height) > i.y) {
            d -= o.height;
          }
          r.node.setPosition(cc.v2(c, d));
        } while (0);
        if (a > 0) {
          e[s - a] = e[s];
          e[s] = null;
        }
      }
    }
    if (a > 0) {
      e.splice(n - a, a);
    }
    s = 0;
    for (; s < e.length; s++) {
      if (e[s].isLife() && e[s].canBeAttacked()) {
        this.checkColSnakes(e[s]);
      }
    }
  };
  e.prototype.addBeetle = function (t) {
    var e = cc.instantiate(d.default.instance.ndBaseInsect_beetle);
    this.node.addChild(e);
    var i = e.getComponent(c.default);
    this._beetles.push(i);
    i.setHp(1);
    e.setPosition(t);
  };
  e.prototype.addSpider = function (t) {
    var e = cc.instantiate(d.default.instance.ndBaseInsect_spider);
    this.node.addChild(e);
    var i = e.getComponent(c.default);
    this._spiders.push(i);
    i.setHp(6);
    e.setPosition(t);
  };
  e.prototype.checkColSnakes = function (t) {
    for (var e = this.gameCtrl.snakeMgr._players, i = 0; i < e.length; i++) {
      if (e[i].isLife() && e[i].canAttack()) {
        var o = e[i]._snake.checkAttackInsect(t);
        if (o && o.flag == 1) {
          t.doHurt();
          if (t.isLife()) {
            t._repelA = o.repelA;
            t.setState(c.InsectState.Repel, 0.2);
          } else if (t.getLootType() == 0) {
            this.gameCtrl.foodMgr.createLoot_ess(t.node.getPosition());
          } else if (t.getLootType() == 1) {
            this.gameCtrl.foodMgr.createLoot_item(t.node.getPosition());
          }
        }
      }
    }
  };
  return r([h], e);
}(cc.Component);
a.default = f;