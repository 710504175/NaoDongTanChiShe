var o;
var n;
var a = (o = require("./PlatUtils")) && o.__esModule ? o : {
  default: o
};
var s = require("./Utils");
var r = require;
var l = exports;
n = function (t, e) {
  return (n = Object.setPrototypeOf || {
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
var c = function (t, e) {
  function i() {
    this.constructor = t;
  }
  n(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var d = function (t, e, i, o) {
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
Object.defineProperty(l, "__esModule", {
  value: true
});
var u = r("DConfig");
var h = r("DSave");
var f = r("GameRun");
var _ = r("MapLv");
var p = r("PopMapLv_hole");
var g = r("UIMgr");
var v = r("UIScene");
var y = cc._decorator;
var m = y.ccclass;
var w = y.property;
var S = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.pvLvs = null;
    e.ndPre = null;
    e.ndNxt = null;
    e.pfLv = null;
    e.popMapLv = null;
    e.ndMoney = null;
    e._lvs = [];
    e._selectLv = -1;
    return e;
  }
  var i;
  c(e, t);
  i = e;
  e.prototype.onLoad = function () {
    var t = this;
    this.pvLvs.removeAllPages();
    this._lvs = [];
    this._selectLv = -1;
    for (var e = 0, o = Math.ceil(i.Lv_Cnt / (i.Page_Row * i.Page_Col)), n = this.pvLvs.node.getContentSize(), a = -160 * (i.Page_Col - 1) / 2, s = 162 * (i.Page_Row - 1) / 2, r = 0; r < o; r++) {
      var l = new cc.Node();
      l.setContentSize(n);
      l.setAnchorPoint(cc.v2(0.5, 0.5));
      this.pvLvs.addPage(l);
      for (var c = 0; c < i.Page_Row; c++) {
        for (var d = 0; d < i.Page_Col; d++) {
          var u = cc.instantiate(this.pfLv);
          l.addChild(u);
          u.setPosition(cc.v2(a + 159 * d, s + -160 * c));
          var h = u.getComponent(_.default);
          h.setShow(e, function (e) {
            t.doClickLv(e);
          });
          this._lvs.push(h);
          if ((e += 1) >= i.Lv_Cnt) {
            break;
          }
        }
        if (e >= i.Lv_Cnt) {
          break;
        }
      }
      if (e >= i.Lv_Cnt) {
        break;
      }
    }
  };
  e.prototype.onEnable = function () {
    var t = this;
    f.default.playBGM("bg_game");
    var e = function () {
      t.showAction(function () {
        console.log("MapLv_show");
      });
    };
    this.refreshUI();
    if (f.default._backFromGame) {
      f.default._backFromGame = false;
      e();
    } else {
      e();
    }
  };
  e.prototype.refreshUI = function () {
    if (a.default.IsWechat || a.default.IsOPPO || a.default.IsVIVO) {
      var t = this.ndMoney.getComponent(cc.Widget);
      t.isAlignRight = true;
      t.right = 435;
      t.updateAlignment();
    }
  };
  e.prototype.onDisable = function () {};
  e.prototype.showAction = function (t) {
    var e = this;
    var o = h.DSnake.getHoleLvPassed();
    var n = i.Page_Row * i.Page_Col;
    var a = Math.floor(o / n);
    this.pvLvs.setCurrentPageIndex(a);
    for (var s = a * n, r = 0; r < this._lvs.length; r++) {
      var l = this._lvs[r];
      l.refreshShow();
      l.node.setScale(1);
      if (r >= s && r < s + n) {
        var c = r - s;
        l.node.setScale(0);
        if (r == s + n - 1) {
          cc.tween(l.node).delay(0.1 * c).to(0.2, {
            scale: 1.3
          }).to(0.1, {
            scale: 1.1
          }).call(function () {
            e.setTouchStop(false);
            if (t) {
              t();
            }
          }).start();
        } else {
          cc.tween(l.node).delay(0.1 * c).to(0.2, {
            scale: 1.3
          }).to(0.1, {
            scale: 1.1
          }).start();
        }
      }
    }
    this._selectLv = -1;
    this.setSelectLv(o);
    this.ndTouchStop.active = true;
    this.doEnter();
  };
  e.prototype.update = function () {
    var t = this.pvLvs.getCurrentPageIndex();
    var e = this.pvLvs.getPages().length;
    this.ndPre.active = t > 0;
    this.ndNxt.active = t < e - 1;
  };
  e.prototype.doClickLv = function (t) {
    var e = this;
    this.setSelectLv(t);
    if (this._selectLv >= 0) {
      cc.log("enter level", this._selectLv + 1);
      f.default.startGame(u.aw.Mode.Snake_Hole, this._selectLv);
      this.popMapLv.setOpen(function (t, i) {
        if (t == 1 && i == 0) {
          f.default.startGame(u.aw.Mode.Snake_Hole, e._selectLv);
          s.utils.StartGame(e._selectLv + "", "Snake_Hole");
          e.doExit(function () {
            e.node.active = false;
            g.default.instance.ndGame.active = true;
          });
        }
      });
    }
  };
  e.prototype.setSelectLv = function (t) {
    if (t != this._selectLv) {
      if (this._selectLv >= 0) {
        this._lvs[this._selectLv].setSelected(false);
      }
      this._selectLv = t;
      if (this._selectLv >= 0) {
        this._lvs[this._selectLv].setSelected(true);
      }
    }
  };
  e.prototype.onClick_back = function () {
    var t = this;
    this.doExit(function () {
      t.node.active = false;
      g.default.instance.ndMenu.active = true;
    });
    f.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_pre = function () {
    if (!this.pvLvs.isScrolling()) {
      var t = this.pvLvs.getCurrentPageIndex() - 1;
      if (t >= 0) {
        this.pvLvs.scrollToPage(t, 0.3);
      }
      f.default.playEFM("ef_ui_button");
    }
  };
  e.prototype.onClick_nxt = function () {
    if (!this.pvLvs.isScrolling()) {
      var t = this.pvLvs.getCurrentPageIndex() + 1;
      if (t < this.pvLvs.getPages().length) {
        this.pvLvs.scrollToPage(t, 0.3);
      }
      f.default.playEFM("ef_ui_button");
    }
  };
  e.Lv_Cnt = 100;
  e.Page_Row = 3;
  e.Page_Col = 6;
  d([w(cc.PageView)], e.prototype, "pvLvs", undefined);
  d([w(cc.Node)], e.prototype, "ndPre", undefined);
  d([w(cc.Node)], e.prototype, "ndNxt", undefined);
  d([w(cc.Node)], e.prototype, "ndMoney", undefined);
  d([w(cc.Prefab)], e.prototype, "pfLv", undefined);
  d([w(p.default)], e.prototype, "popMapLv", undefined);
  return i = d([m], e);
}(v.default);
l.default = S;