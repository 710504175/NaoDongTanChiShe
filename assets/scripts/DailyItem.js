var o;
var n = require("./Language");
var a = require;
var s = exports;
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
var r = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var l = function (t, e, i, o) {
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
Object.defineProperty(s, "__esModule", {
  value: true
});
var c = a("DConfig");
var d = a("DRes");
var u = a("DSave");
var h = a("GameRun");
var f = a("UIMgr");
var _ = cc._decorator;
var p = _.ccclass;
var g = _.property;
var v = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.lbDeco = null;
    e.barProg = null;
    e.lbProgVal = null;
    e.lbRwdVal = null;
    e.btnGet = null;
    e.ndFinished = null;
    e._index = 0;
    e._clickCB = null;
    return e;
  }
  r(e, t);
  e.prototype.setInfo = function (t, e) {
    this._index = t;
    this._clickCB = e;
    var i = d.DRes.getJson_daily(this._index);
    var o = i[d.DRes.DailysData.Deco];
    var a = i[d.DRes.DailysData.Deco_en];
    var s = i[d.DRes.DailysData.Target];
    if (n.languageSelect.curLanguage == "tcssddj_en") {
      this.lbDeco.string = a.replace("XX", "" + s);
    } else {
      this.lbDeco.string = o.replace("XX", "" + s);
    }
    this.lbRwdVal.string = "x" + i[d.DRes.DailysData.RwdValue];
    this.refreshShow();
  };
  e.prototype.refreshShow = function () {
    var t = d.DRes.getJson_daily(this._index)[d.DRes.DailysData.Target];
    var e = u.DDaily.isProgFinish(this._index);
    var i = u.DDaily.isFinished(this._index);
    var o = u.DDaily.getProg(this._index);
    if (i || e) {
      o = t;
    }
    this.lbProgVal.string = o + "_" + t;
    this.barProg.progress = o / t;
    this.btnGet.node.active = !i;
    this.btnGet.interactable = e;
    this.btnGet.node.getChildByName("num").getComponent(cc.Sprite).setMaterial(0, e ? cc.Material.getBuiltinMaterial("2d-sprite") : cc.Material.getBuiltinMaterial("2d-gray-sprite"));
    this.ndFinished.active = i;
    if (e) {
      cc.game.emit("haveTaskComplete");
    }
  };
  e.prototype.onClick_get = function () {
    if (this._clickCB) {
      this._clickCB(this._index);
    }
    if (u.DDaily.isProgFinish(this._index)) {
      var t = d.DRes.getJson_daily(this._index);
      var e = t[d.DRes.DailysData.RwdType];
      var i = t[d.DRes.DailysData.RwdValue];
      if (e == 0) {
        u.DBase.addMoney(c.aw.Money.Golds, i);
        f.default.instance.popGetShow.setOpen(null, {
          type: c.aw.GetShow.Gold,
          value: i
        });
      } else if (e == 1) {
        u.DBase.addMoney(c.aw.Money.Diamonds, i);
        f.default.instance.popGetShow.setOpen(null, {
          type: c.aw.GetShow.Diamond,
          value: i
        });
      }
      u.DDaily.setFinished(this._index);
    }
    this.refreshShow();
    h.default.playEFM("ef_ui_claim");
  };
  l([g(cc.Label)], e.prototype, "lbDeco", undefined);
  l([g(cc.ProgressBar)], e.prototype, "barProg", undefined);
  l([g(cc.Label)], e.prototype, "lbProgVal", undefined);
  l([g(cc.Label)], e.prototype, "lbRwdVal", undefined);
  l([g(cc.Button)], e.prototype, "btnGet", undefined);
  l([g(cc.Node)], e.prototype, "ndFinished", undefined);
  return l([p], e);
}(cc.Component);
s.default = v;