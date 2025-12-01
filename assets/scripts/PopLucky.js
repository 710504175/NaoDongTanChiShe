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
var c = n("DSave");
var d = n("GameRun");
var u = n("Tools");
var h = n("LuckyItem");
var f = n("UIMgr");
var _ = n("UIPop");
var p = cc._decorator;
var g = p.ccclass;
var v = p.property;
var y = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.armTitle = null;
    e.ndLucky = null;
    e.luckyItems = [];
    e.ndLuckyBig = null;
    e.luckyItem_big = null;
    e._luckyPos = [];
    e._state = 0;
    return e;
  }
  s(e, t);
  e.prototype.onLoad = function () {
    for (var t = this, e = 0; e < this.luckyItems.length; e++) {
      var i = this.luckyItems[e].node.getPosition();
      this._luckyPos.push(i);
      this.luckyItems[e].setClickCB(function (e, i) {
        if (e == l.aw.Item.AvoidDeath) {
          c.DBase.addItem(e, i);
        } else {
          d.default.setUseItem(e, i);
        }
        t.setClose(0);
      });
    }
    this.luckyItem_big.setClickCB(function (e, i) {
      if (e == l.aw.Item.AvoidDeath) {
        c.DBase.addItem(e, i);
      } else {
        d.default.setUseItem(e, i);
      }
      t.setClose(0);
    });
  };
  e.prototype.onEnable = function () {
    this.refreshShow();
    for (var t = 0; t < this.luckyItems.length; t++) {
      this.luckyItems[t].setShowInfo(true);
    }
    this._state = 0;
    this.setTouchStop(false);
  };
  e.prototype.refreshShow = function () {
    this.armTitle.playAnimation("ani01", 1);
    this.ndLucky.active = true;
    this.ndLuckyBig.active = false;
    for (var t = [], e = this.luckyItems[0].getIconCnt(), i = 0; i < e; i++) {
      t.push(i);
    }
    for (i = 0; i < this.luckyItems.length; i++) {
      this.luckyItems[i].node.setPosition(this._luckyPos[i]);
      this.luckyItems[i].node.setScale(1);
      var o = u.default.randomRangeInt(0, t.length);
      this.luckyItems[i].setInit(t[o], 1);
      t.splice(o, 1);
    }
  };
  e.prototype.update = function () {
    var t = this;
    if (this._state == 1) {
      for (var e = true, i = true, o = this.luckyItems.length, n = 0; n < o; n++) {
        if (!this.luckyItems[n].isRunOver()) {
          e = false;
          break;
        }
        if (n > 0 && this.luckyItems[n]._index != this.luckyItems[n - 1]._index) {
          i = false;
        }
      }
      if (e) {
        this._state = i ? 30 : 20;
      }
    } else if (this._state == 20) {
      this._state = 21;
      this.armTitle.node.active = true;
      this.armTitle.playAnimation("ani01", 1);
      o = this.luckyItems.length;
      n = 0;
      for (; n < o; n++) {
        this.luckyItems[n].setShowInfo(true);
      }
      this._state = 0;
      this.setTouchStop(false);
    } else if (this._state == 30) {
      this._state = 31;
      this.armTitle.node.active = true;
      this.armTitle.playAnimation("ani02", 1);
      o = this.luckyItems.length;
      var a = this.luckyItems[0].node.getPosition();
      var s = this.luckyItems[o - 1].node.getPosition();
      var r = a.add(s).div(2);
      var l = function (e) {
        var i = c.luckyItems[e];
        i.node.getPosition();
        if (e == 0) {
          cc.tween(i.node).to(0.3, {
            scale: 1.5,
            x: r.x,
            y: r.y + 100
          }).call(function () {
            cc.log("show effect ");
          }).delay(0.5).call(function () {
            t.ndLucky.active = false;
            t.ndLuckyBig.active = true;
            for (var e = 0; e < t.luckyItems.length; e++) {
              t.luckyItems[e].node.setPosition(t._luckyPos[e]);
              t.luckyItems[e].node.setScale(1);
            }
            t.luckyItem_big.setInit(i._index, 3);
            t.luckyItem_big.node.setPosition(r.x, r.y + 100);
            t.luckyItem_big.node.setScale(1.5);
            cc.tween(t.luckyItem_big.node).to(0.2, {
              scale: 1,
              y: r.y
            }).call(function () {
              t.luckyItem_big.setShowInfo(true);
              t._state = 0;
              t.setTouchStop(false);
            }).start();
          }).start();
        } else {
          cc.tween(i.node).to(0.3, {
            scale: 1.5,
            x: r.x,
            y: r.y + 100
          }).delay(0.5).start();
        }
      };
      var c = this;
      for (n = 0; n < o; n++) {
        l(n);
      }
      d.default.playEFM("ef_ui_upgrade");
    }
  };
  e.prototype.onClick_close = function () {
    this.setClose(0);
    d.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_start = function () {
    if (this._state == 0) {
      if (c.DBase.addMoney(l.aw.Money.Diamonds, -20)) {
        this._state = 1;
        this.setTouchStop(true);
        this.refreshShow();
        var t = this.luckyItems[0].getIconCnt();
        var e = -1;
        if (u.default.randomRangeInt(0, 5) == 2) {
          e = u.default.randomRangeInt(0, t);
        }
        for (var i = this.luckyItems.length, o = 0; o < i; o++) {
          var n = e;
          if (n < 0) {
            n = u.default.randomRangeInt(0, t);
          }
          this.luckyItems[o].doStart(n, 5 + 2 * o);
        }
        d.default.playEFM("ef_ui_switch");
      } else {
        cc.log("diamond is not enough");
        f.default.instance.popGift.setOpen(null, {
          index: l.aw.GiftIndex.Diamond
        });
      }
    }
  };
  r([v(dragonBones.ArmatureDisplay)], e.prototype, "armTitle", undefined);
  r([v(cc.Node)], e.prototype, "ndLucky", undefined);
  r([v([h.default])], e.prototype, "luckyItems", undefined);
  r([v(cc.Node)], e.prototype, "ndLuckyBig", undefined);
  r([v(h.default)], e.prototype, "luckyItem_big", undefined);
  return r([g], e);
}(_.default);
a.default = y;