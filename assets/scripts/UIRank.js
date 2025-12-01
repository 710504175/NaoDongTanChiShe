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
var l = n("RankItem");
var c = n("UIGame");
var d = cc._decorator;
var u = d.ccclass;
var h = d.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.uiGame = null;
    e.rankItems = [];
    return e;
  }
  s(e, t);
  e.prototype.update = function () {
    for (var t = this.uiGame._gameCtrl.snakeMgr._players, e = [], i = 0; i < t.length; i++) {
      var o = t[i]._score * t[i].getScoreRate_show();
      o = Math.floor(o);
      e.push({
        idx: i,
        score: o
      });
    }
    e.sort(function (t, e) {
      return e.score - t.score;
    });
    i = 0;
    for (; i < e.length && i < this.rankItems.length; i++) {
      var n = t[e[i].idx].getName();
      this.rankItems[i].setInfo(n, e[i].score);
    }
    for (var a = 0; a < e.length; a++) {
      if (e[a].idx == 0) {
        this.uiGame.playerRankNum = a + 1;
        this.rankItems[a].lbName.node.color = cc.Color.WHITE.fromHEX("#FFFF41");
        this.rankItems[a].lbLen.node.color = cc.Color.WHITE.fromHEX("#FFFF41");
        this.rankItems[a].lbLen.node.scale = 1.2;
      } else {
        this.rankItems[a].lbName.node.color = cc.Color.WHITE;
        this.rankItems[a].lbLen.node.color = cc.Color.WHITE;
        this.rankItems[a].lbLen.node.scale = 1;
      }
      t[a].showFirstPlace(false);
      t[a].lbName.node.color = cc.Color.WHITE;
    }
    t[e[0].idx].showFirstPlace(true);
    if (e[0].idx == 0) {
      t[e[0].idx].lbName.node.color = cc.Color.WHITE.fromHEX("#FFFF41");
    }
  };
  r([h(c.default)], e.prototype, "uiGame", undefined);
  r([h([l.default])], e.prototype, "rankItems", undefined);
  return r([u], e);
}(cc.Component);
a.default = f;