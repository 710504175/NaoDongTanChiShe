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
var c = n("DSave");
var d = n("GameRun");
var u = n("Tools");
var h = n("SignDay");
var f = n("UIMgr");
var _ = n("UIPop");
n("LanguageData");
var p = cc._decorator;
var g = p.ccclass;
var v = p.property;
var y = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.btnGet = null;
    e.tgRwdx2 = null;
    e.signDays = [];
    return e;
  }
  s(e, t);
  e.prototype.onEnable = function () {
    this.refreshShow();
  };
  e.prototype.refreshShow = function () {
    var t = c.DBase.getSignTimes();
    var e = c.DBase.getLastSignDate();
    var i = u.default.getDate();
    var o = this.signDays.length;
    var n = e >= i;
    var a = t % o;
    if (n && a == 0) {
      a = o;
    }
    for (var s = 0; s < o; s++) {
      var r = 0;
      if (s < a) {
        r = 2;
      } else if (!(s != a || n)) {
        r = 1;
      }
      this.signDays[s].setState(r);
    }
    this.btnGet.node.active = !n;
  };
  e.prototype.onClick_get = function () {
    var t = c.DBase.getSignTimes() % this.signDays.length;
    this.doSign(t, 1);
    d.default.playEFM("ef_ui_claim");
  };
  e.prototype.onClick_close = function () {
    this.setClose(0);
    d.default.playEFM("ef_ui_button");
  };
  e.prototype.doSign = function (t, e) {
    var i = this;
    if (e === undefined) {
      e = 1;
    }
    var o = [{
      t: l.aw.GetShow.Diamond,
      v: 20
    }, {
      t: l.aw.GetShow.Skin,
      v: 4
    }, {
      t: l.aw.GetShow.Gold,
      v: 2000
    }, {
      t: l.aw.GetShow.Gold,
      v: 5000
    }, {
      t: l.aw.GetShow.Diamond,
      v: 150
    }, {
      t: l.aw.GetShow.Gold,
      v: 15000
    }, {
      t: l.aw.GetShow.Skin,
      v: l.aw.SnakeSkin.Dragon
    }];
    var n = o[t].t;
    var a = o[t].v;
    if (!(n != l.aw.GetShow.Diamond && n != l.aw.GetShow.Gold)) {
      a = Math.round(a * e);
    }
    this.signDays[t].doSignAction(function () {
      if (n == l.aw.GetShow.Gold) {
        c.DBase.addMoney(l.aw.Money.Golds, a, false);
      } else if (n == l.aw.GetShow.Diamond) {
        c.DBase.addMoney(l.aw.Money.Diamonds, a, false);
      } else if (n == l.aw.GetShow.Skin) {
        c.DSnake.setSkinGet(a, true);
      }
      f.default.instance.popGetShow.setOpen(null, {
        type: n,
        value: a
      });
      c.DBase.doSign();
      i.refreshShow();
    });
  };
  r([v(cc.Button)], e.prototype, "btnGet", undefined);
  r([v(cc.Toggle)], e.prototype, "tgRwdx2", undefined);
  r([v(h.default)], e.prototype, "signDays", undefined);
  return r([g], e);
}(_.default);
a.default = y;