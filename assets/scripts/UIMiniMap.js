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
var c = n("GameRun");
var d = n("MiniMapPoint");
var u = n("UIMgr");
var h = cc._decorator;
var f = h.ccclass;
var _ = h.property;
var p = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndMapArea = null;
    e._gameCtrl = null;
    e._playerPoints = null;
    e._holePoints = null;
    return e;
  }
  s(e, t);
  e.prototype.initMiniMap = function (t) {
    this._gameCtrl = t;
    this.ndMapArea.removeAllChildren();
    this._playerPoints = [];
    this._holePoints = [];
  };
  e.prototype.update = function () {
    if (this._gameCtrl) {
      for (var t = this.ndMapArea.getContentSize(), e = this.ndMapArea.getAnchorPoint(), i = cc.v2(t.width / this._gameCtrl._worldSize.x, t.height / this._gameCtrl._worldSize.y), o = cc.v2(t.width * e.x, t.height * e.y), n = this._gameCtrl.snakeMgr._players, a = 0; a < n.length; a++) {
        var s = n[a];
        var r = null;
        if (a < this._playerPoints.length) {
          r = this._playerPoints[a];
        } else {
          var h = cc.instantiate(u.default.instance.ndBaseMiniMapPoint);
          this.ndMapArea.addChild(h, 1000 - a);
          r = h.getComponent(d.default);
          this._playerPoints.push(r);
        }
        r.node.active = s.isLife();
        if (r.node.active) {
          r.setShow(s.getMiniMapPointIndex());
          _ = (_ = s.getPos_head()).multiply(i).sub(o);
          r.node.setPosition(_);
        }
      }
      if (c.default.isMode(l.aw.Mode.Snake_Hole)) {
        var f = this._gameCtrl.holeMgr._holes;
        for (a = 0; a < f.length; a++) {
          var _;
          var p = f[a];
          r = null;
          if (a < this._holePoints.length) {
            r = this._holePoints[a];
          } else {
            h = cc.instantiate(u.default.instance.ndBaseMiniMapPoint);
            this.ndMapArea.addChild(h, 500 - a);
            r = h.getComponent(d.default);
            this._holePoints.push(r);
          }
          r.setShow(p.getMiniMapPointIndex());
          _ = (_ = p.node.getPosition()).multiply(i).sub(o);
          r.node.setPosition(_);
        }
        var g = this._holePoints.length - f.length;
        if (g > 0) {
          for (a = 0; a < g; a++) {
            var v = f.length + a;
            this._holePoints[v].node.removeFromParent();
          }
          this._holePoints.splice(f.length, g);
        }
      }
    }
  };
  r([_(cc.Node)], e.prototype, "ndMapArea", undefined);
  return r([f], e);
}(cc.Component);
a.default = p;