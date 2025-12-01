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
var d = n("Tools");
var u = n("Food");
var h = n("UIMgr");
var f = l.aw.FoodType;
var _ = l.aw.FoodState;
var p = cc._decorator;
var g = p.ccclass;
p.property;
var v = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.gameCtrl = null;
    e._foodCnt = 128;
    e._foods = [];
    return e;
  }
  s(e, t);
  e.prototype.initFoods = function (t, e) {
    if (e === undefined) {
      e = 128;
    }
    this.gameCtrl = t;
    var i = this.gameCtrl._worldSize;
    this._foodCnt = e;
    for (var o = this._foods.length; o < e;) {
      var n = cc.instantiate(h.default.instance.ndBaseFood);
      this.node.addChild(n);
      var a = n.getComponent(u.default);
      this._foods.push(a);
      ++o;
    }
    for (; o > e;) {
      (a = this._foods.pop()).node.removeFromParent();
      --o;
    }
    for (var s = 0; s < this._foodCnt; s++) {
      var r = d.default.randomRange(0, i.x);
      var l = d.default.randomRange(0, i.y);
      this._foods[s].setBorn(f.Nor, cc.v2(r, l));
    }
  };
  e.prototype.freeFoods = function () {
    this._foods = [];
    this.node.removeAllChildren();
  };
  e.prototype.updateFoods = function (t) {
    for (var e = this.gameCtrl._worldSize, i = this.gameCtrl._camShowSize, o = this.gameCtrl._camCenter.sub(i.div(2)), n = o.add(i), a = cc.Rect.fromMinMax(o, n), s = this._foods.length, r = 0, l = 0; l < s; l++) {
      var c = this._foods[l];
      c.updateState(t, e);
      if (c.isDead() && c.isType_ess()) {
        this.creatEatEffect(c);
        c.node.removeFromParent();
        this._foods[l] = null;
        ++r;
      } else {
        do {
          if (!c.isLife()) {
            break;
          }
          var d = c.node.getPosition();
          if (a.contains(d)) {
            break;
          }
          if (c.isType_ess()) {
            if (c.isLifeOver()) {
              this.creatEatEffect(c);
              c.setDead();
            }
            break;
          }
          var u = d.x + Math.ceil((a.xMin - d.x) / a.width) * a.width;
          var h = d.y + Math.ceil((a.yMin - d.y) / a.height) * a.height;
          if (u < 50) {
            u = u % a.width + a.width;
          }
          if (u > e.x - 50 && (u = u % a.width + Math.floor(e.x / a.width) * a.width) > e.x) {
            u -= a.width;
          }
          if (h < 50) {
            h = h % a.height + a.height;
          }
          if (h > e.y - 50 && (h = h % a.height + Math.floor(e.y / a.height) * a.height) > e.y) {
            h -= a.height;
          }
          c.node.setPosition(cc.v2(u, h));
        } while (0);
        if (r > 0) {
          this._foods[l - r] = this._foods[l];
          this._foods[l] = null;
        }
      }
    }
    if (r > 0) {
      this._foods.splice(s - r, r);
    }
  };
  e.prototype.checkEatFoods = function (t, e, i) {
    if (i === undefined) {
      i = 0;
    }
    for (var o = t.getPos_head(), n = this._foods.length, a = 300, s = null, r = 0, d = 0; d < n; d++) {
      var u = this._foods[d];
      if (u && !u.isDead()) {
        if (u.isState(_.Move) && u._moveInfo.target == t) {
          if ((f = u.node.getPosition().sub(o).mag()) < e) {
            if (u.isType_nor() || u.isType_ess()) {
              r += u._value;
            } else if (u.isType_item()) {
              var h = u._type - l.aw.FoodType.Invi;
              t.addBuff(h, -1);
            }
            this.creatEatEffect(u);
            u.setDead();
          }
        } else if (u.isState(_.Idle)) {
          var f;
          if ((f = u.node.getPosition().sub(o).mag()) < e) {
            if (u.isType_ess()) {
              t.clearLured();
            }
            if (u.isType_nor() || u.isType_ess()) {
              r += u._value;
            } else if (u.isType_item()) {
              h = u._type - l.aw.FoodType.Invi;
              t.addBuff(h, -1);
              if (t.isPid_hero()) {
                c.default.playEFM("ef_snake_growth");
              }
            }
            this.creatEatEffect(u);
            u.setDead();
          } else if (i > 0 && f < i) {
            if (u.isType_nor() || u.isType_ess()) {
              u.setMove({
                v: 0,
                a: 2400,
                target: t
              });
            }
          } else if (u.hasLure() && f < a) {
            s = u;
            a = f;
          }
        }
      }
    }
    if (s && t.canBeLured()) {
      t.setBeLured(s.node.getPosition());
    }
    return r;
  };
  e.prototype.createEss = function (t) {
    if (!t || t.length < 1) {
      return false;
    }
    for (var e = 0; e < t.length; e++) {
      var i = cc.instantiate(h.default.instance.ndBaseFood);
      this.node.addChild(i);
      var o = i.getComponent(u.default);
      this._foods.push(o);
      o.setBorn(f.Ess, t[e]);
    }
    return true;
  };
  e.prototype.createLoot_ess = function (t) {
    for (var e = 0; e < 4; e++) {
      var i = cc.instantiate(h.default.instance.ndBaseFood);
      this.node.addChild(i);
      var o = i.getComponent(u.default);
      this._foods.push(o);
      var n = d.default.randomRangeInt(500, 900);
      var a = d.default.randomRange(-30, 30);
      var s = d.default.randomRange(-30, 30);
      o.setLoot(f.Ess, t.add(cc.v2(a, s)));
      o.setValue(n);
    }
  };
  e.prototype.createLoot_item = function (t) {
    var e = cc.instantiate(h.default.instance.ndBaseFood);
    this.node.addChild(e);
    var i = e.getComponent(u.default);
    this._foods.push(i);
    var o = [f.Invi, f.Grow, f.Magnet, f.Income_x2, f.Speed, f.AvoidDeath];
    var n = d.default.randomRangeInt(0, o.length);
    i.setLoot(o[n], t);
  };
  e.prototype.creatEatEffect = function (t) {
    var e;
    var i = h.default.instance.getEffect();
    this.gameCtrl.ndAnimMgr.addChild(i);
    if (t._type != f.Nor && t._type != f.Ess) {
      e = 7;
    } else {
      switch (t._iconType) {
        case 0:
        case 6:
          e = 2;
          break;
        case 1:
        case 2:
          e = 3;
          break;
        case 3:
          e = 5;
          break;
        case 4:
          e = 6;
          break;
        case 5:
          e = 1;
          break;
        case 7:
          e = 7;
          break;
        case 8:
          e = 4;
      }
    }
    i.getComponent(sp.Skeleton).setAnimation(0, "animation" + e, false);
    i.position = t.node.getPosition();
    i.getComponent(sp.Skeleton).setCompleteListener(function () {
      h.default.instance.StoreEffect(i);
    });
  };
  return r([g], e);
}(cc.Component);
a.default = v;