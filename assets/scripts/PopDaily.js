var o;
var n = require("./Utils");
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
var d = a("DSave");
var u = a("GameRun");
var h = a("DailyItem");
var f = a("UIPop");
var _ = cc._decorator;
var p = _.ccclass;
var g = _.property;
var v = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.svDailys = null;
    e.pfDailyItem = null;
    e._dailyList = [];
    return e;
  }
  r(e, t);
  e.prototype.onLoad = function () {
    var t = this;
    this.svDailys.content.removeAllChildren();
    this._dailyList = [];
    for (var e = c.aw.Daily.COUNT, i = 0; i < e; i++) {
      this._dailyList.push({
        dailyIdx: i,
        order: 0,
        dailyItem: null
      });
      var o = cc.instantiate(this.pfDailyItem);
      this.svDailys.content.addChild(o);
      var n = o.getComponent(h.default);
      n.setInfo(i, function (e) {
        t.doClickItemGet(e);
      });
      this._dailyList[i].dailyItem = n;
    }
  };
  e.prototype.onEnable = function () {
    for (var t = this, e = 0; e < this._dailyList.length; e++) {
      var i = d.DDaily.isProgFinish(this._dailyList[e].dailyIdx);
      var o = d.DDaily.isFinished(this._dailyList[e].dailyIdx);
      this._dailyList[e].order = i ? 0 : o ? 2 : 1;
    }
    this._dailyList = this._dailyList.sort(function (t, e) {
      return t.order - e.order;
    });
    var a = this._dailyList[0].dailyItem;
    var s = this._dailyList.length;
    var r = a.node.getContentSize().height;
    var l = 10 + r / 2;
    var c = r * s + 20;
    var u = this.svDailys.content.getContentSize();
    c = c > u.height ? c : u.height;
    this.svDailys.content.setContentSize(u.width, c);
    this.setTouchStop(true);
    e = 0;
    for (; e < this._dailyList.length; e++) {
      var h = this._dailyList[e].dailyItem.node;
      h.setPosition(0, -l - e * r - 20);
      if (e == 0) {
        h.setScale(0);
        h.opacity = 0;
        cc.tween(h).delay(0.2 + 0.1 * e).to(0.2, {
          scale: 1.2,
          opacity: 255
        }).to(0.1, {
          scale: 1
        }).delay(0.5).call(function () {
          t.setTouchStop(false);
        }).start();
      } else if (e < 5) {
        h.setScale(0);
        h.opacity = 0;
        cc.tween(h).delay(0.2 + 0.1 * e).to(0.2, {
          scale: 1.2,
          opacity: 255
        }).to(0.1, {
          scale: 1
        }).start();
      } else {
        h.setScale(1);
      }
    }
    this.refreshShow();
    if (n.utils.getConfigByKey("task_interstitial") == "true") {
      n.utils.adManager.ShowInterstitial();
    }
  };
  e.prototype.refreshShow = function () {
    for (var t = 0; t < this._dailyList.length; t++) {
      this._dailyList[t].dailyItem.refreshShow();
    }
  };
  e.prototype.doClickItemGet = function () {};
  e.prototype.onClick_close = function () {
    this.setClose(0);
    u.default.playEFM("ef_ui_button");
  };
  l([g(cc.ScrollView)], e.prototype, "svDailys", undefined);
  l([g(cc.Prefab)], e.prototype, "pfDailyItem", undefined);
  return l([p], e);
}(f.default);
s.default = v;