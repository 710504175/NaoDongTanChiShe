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
var d = n("UIPop");
var u = cc._decorator;
var h = u.ccclass;
var f = u.property;
var _ = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndPages = [];
    e.ndItemIcons1 = [];
    e.lbItemVal1 = null;
    e.lbItemVal2 = null;
    e.armItem3 = null;
    e.armItem3_2 = null;
    return e;
  }
  s(e, t);
  e.prototype.reset = function (t) {
    if (t === undefined) {
      t = null;
    }
    var e = t.type;
    var i = t.value;
    var o = 0;
    if (e == l.aw.GetShow.Diamond) {
      o = 0;
      for (var n = 0; n < this.ndItemIcons1.length; n++) {
        this.ndItemIcons1[n].active = n == 0;
      }
      this.lbItemVal1.string = "x" + i;
    } else if (e == l.aw.GetShow.Gold) {
      o = 0;
      n = 0;
      for (; n < this.ndItemIcons1.length; n++) {
        this.ndItemIcons1[n].active = n == 1;
      }
      this.lbItemVal1.string = "x" + i;
    } else if (e == l.aw.GetShow.AvoidDeath) {
      o = 1;
      this.lbItemVal2.string = "x" + i;
    } else if (e == l.aw.GetShow.Skin) {
      o = 2;
      this.armItem3.playAnimation("skin_ui_" + i, 0);
    } else {
      cc.log("error: get show type is not exist");
    }
    for (n = 0; n < this.ndPages.length; n++) {
      this.ndPages[n].active = n == o;
    }
    c.default.playEFM("ef_ui_reward");
  };
  e.prototype.onClicl_claim = function () {
    this.setClose(0);
  };
  r([f([cc.Node])], e.prototype, "ndPages", undefined);
  r([f([cc.Node])], e.prototype, "ndItemIcons1", undefined);
  r([f(cc.Label)], e.prototype, "lbItemVal1", undefined);
  r([f(cc.Label)], e.prototype, "lbItemVal2", undefined);
  r([f(dragonBones.ArmatureDisplay)], e.prototype, "armItem3", undefined);
  r([f(dragonBones.ArmatureDisplay)], e.prototype, "armItem3_2", undefined);
  return r([h], e);
}(d.default);
a.default = _;