require("./Utils");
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
var d = n("GameRun");
var u = n("Tools");
var h = n("Hole");
var f = n("UIMgr");
n("DSave");
var _ = cc._decorator;
var p = _.ccclass;
_.property;
var g = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.gameCtrl = null;
    e._lvDat = [];
    e._holes = [];
    return e;
  }
  s(e, t);
  e.prototype.initMgr = function (t) {
    this.gameCtrl = t;
    this._holes = [];
    this.node.removeAllChildren();
    var e = c.DRes.getJson(c.DRes.HoleLvs);
    var i = d.default.getLv();
    var o = i < e.length ? i : e.length - 1;
    this._lvDat = e[o];
    var n = this._lvDat[c.DRes.HoleLvsData.Cnt];
    var a = this._lvDat[c.DRes.HoleLvsData.HpTotal];
    var s = this._lvDat[c.DRes.HoleLvsData.SplitTime];
    if (i >= e.length) {
      a += 25 * (i - e.length + 1);
    }
    for (var r = this.gameCtrl._worldSize.div(2), l = u.default.randomRange(0, 360) * Math.PI / 180, h = n, f = 0; f < h; f++) {
      var _ = a;
      if (n > 1) {
        var p = a / n;
        _ = Math.floor(p / 2 + u.default.randomRange(0, p));
      }
      a -= _;
      n -= 1;
      var g = r.clone();
      if (h > 1) {
        var v = Math.PI * f / h;
        g = cc.v2(800, 0).rotate(l + v).add(r);
      } else {
        g = cc.v2(u.default.randomRange(300, 1700), u.default.randomRange(300, 1700));
      }
      var y = this.addHole();
      y.node.setPosition(g);
      y.init(true, _, s);
      cc.game.emit("addArrow", y);
    }
  };
  e.prototype.freeMgr = function () {
    this._holes = [];
    this.node.removeAllChildren();
  };
  e.prototype.updateMgr = function (t) {
    for (var e = this.gameCtrl._worldSize, i = this._holes.length, o = 0, n = 0; n < i; n++) {
      var a = this._holes[n];
      if (a) {
        a.update2(t, e);
        if (a.isOver()) {
          a.node.removeFromParent();
          this._holes[n] = null;
          o += 1;
        } else {
          if (o > 0) {
            this._holes[n - o] = a;
          }
          if (a.isSplitReady()) {
            a.resetSplit();
            this.doSplit(a);
          }
        }
      } else {
        o += 1;
      }
    }
    if (o > 0) {
      this._holes.splice(i - o, o);
    }
    if (this._holes.length <= 0) {
      d.default.setRunState(l.aw.RunState.Pass1);
    } else {
      i = this._holes.length;
      n = 0;
      i = this._holes.length;
      n = 0;
      for (; n < i; n++) {
        for (var s = n + 1; s < i; s++) {
          var r = this._holes[n];
          var c = this._holes[s];
          if (!r.isMain() || !c.isMain()) {
            var h = r.getRudius() + c.getRudius();
            var f = r.node.getPosition().sub(c.node.getPosition());
            var _ = f.mag();
            if (!(_ >= h)) {
              var p = null;
              if (_ < 0.1) {
                var g = u.default.randomRange(0, 360) * Math.PI / 180;
                p = cc.v2(1, 0).rotate(g);
              } else {
                p = f.normalize();
              }
              var v = p.mul((h + 4) / 2);
              if (r.isMain()) {
                var y = c._mv.mag();
                c.addMove(p.neg().mul(y));
                c.node.setPosition(c.node.getPosition().sub(v));
              } else if (c.isMain()) {
                y = r._mv.mag();
                r.addMove(p.mul(y));
                r.node.setPosition(r.node.getPosition().add(v));
              } else {
                y = 0.8 * (r._mv.mag() + c._mv.mag());
                r.addMove(p.mul(y));
                c.addMove(p.neg().mul(y));
                r.node.setPosition(r.node.getPosition().add(v));
                c.node.setPosition(c.node.getPosition().sub(v));
              }
            }
          }
        }
      }
    }
  };
  e.prototype.addHole = function () {
    var t = cc.instantiate(f.default.instance.ndBaseHole);
    this.node.addChild(t, 100);
    var e = t.getComponent(h.default);
    this._holes.push(e);
    return e;
  };
  e.prototype.doSplit = function (t) {
    for (var e = this._lvDat[c.DRes.HoleLvsData.SplitCnt], i = 0; i < e; i++) {
      var o = t.getSplitHp();
      var n = this.addHole();
      n.init(false, o, 0);
      cc.game.emit("addArrow", n);
      var a = u.default.randomRange(0, 360) * Math.PI / 180;
      var s = u.default.randomRange(15, 25);
      var r = cc.v2(s).rotate(a);
      n.setMove(r);
      var l = t.getRudius() + n.getRudius();
      var h = r.normalize().mul((l + 4) / 2);
      n.node.setPosition(t.node.getPosition().add(h));
    }
    d.default.playEFM("ef_snake_virus_spilt");
  };
  e.prototype.checkAttacked = function (t) {
    if (t.isPid_hero()) {
      for (var e = 0; e < this._holes.length; e++) {
        var i = this._holes[e];
        if (i && i.canBeAttacked()) {
          var o = t.checkAttackHole(i);
          if (o) {
            i.doAttacked();
            d.default.playVibrate();
            if (o.flag == 0) {
              t.doDie();
            } else {
              t.setScore(o.score);
              if (this.gameCtrl._camOffset) {
                this.gameCtrl._camOffset = this.gameCtrl._camOffset.add(o.op);
              } else {
                this.gameCtrl._camOffset = o.op;
              }
            }
          }
        }
      }
    }
  };
  return r([p], e);
}(cc.Component);
a.default = g;