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
a("Tools");
var h = a("OnlineRwdItem");
var f = a("UIMgr");
var _ = a("UIPop");
var p = cc._decorator;
var g = p.ccclass;
var v = p.property;
var y = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.lbTime = null;
    e.ndTimeOverStr = null;
    e.brTime = null;
    e.rwds = [];
    e.datas = [];
    e.dataBg = [];
    e._refresh_pt = 0;
    return e;
  }
  r(e, t);
  e.prototype.onLoad = function () {
    for (var t = this, e = 0; e < this.rwds.length; e++) {
      this.rwds[e].setInfo(e, function (e) {
        t.doGetRwd(e);
      });
    }
  };
  e.prototype.onEnable = function () {
    this.refreshShow();
    this.rwds.length;
    this.setTouchStop(false);
    if (n.utils.getConfigByKey("reward_interstitial") == "true") {
      n.utils.adManager.ShowInterstitial();
    }
  };
  e.prototype.refreshShow = function () {
    for (var t = d.DBase.getOnlineTime(), e = [0.1, 0.3, 0.5, 0.7, 0.9], i = 0, o = t, n = -1, a = 0; a < this.rwds.length; a++) {
      if (t >= (l = this.getRwdUnlockTime(a))) {
        n = a;
        o = t - l;
      }
      var s = 0;
      if (d.DBase.isGotOnlineRwd(a)) {
        s = 2;
      } else if (t >= l) {
        s = 1;
      }
      this.rwds[a].setState(s);
    }
    for (var r = 0; r < this.datas.length; r++) {
      this.datas[r].getChildByName("gotSign").opacity = d.DBase.isGotOnlineRwd(r) ? 255 : 0;
      if (r < this.datas.length - 1) {
        this.datas[r].getChildByName("online07").opacity = d.DBase.isGotOnlineRwd(r) ? 0 : 255;
        if (d.DBase.getOnlineTime() > this.getRwdUnlockTime(r)) {
          this.datas[r].getComponent(cc.Sprite).spriteFrame = this.dataBg[0];
        } else {
          this.datas[r].getComponent(cc.Sprite).spriteFrame = this.dataBg[1];
        }
      }
    }
    if (n < 0) {
      var l = this.getRwdUnlockTime(0);
      i = e[0] * o / l;
    } else if (n >= this.rwds.length - 1) {
      i = 1;
    } else {
      var c = e[n + 1] - e[n];
      var u = this.getRwdUnlockTime(n + 1) - this.getRwdUnlockTime(n);
      i = e[n] + c * o / u;
    }
    this.brTime.progress = i;
    this._refresh_pt = Math.floor(t);
  };
  e.prototype.update = function () {
    var t = d.DBase.getOnlineTime();
    if (Math.floor(t) > this._refresh_pt) {
      this.refreshShow();
    }
  };
  e.prototype.doGetRwd = function (t) {
    d.DBase.addMoney(c.aw.Money.Diamonds, [30, 50, 70, 250, 350][t], false);
    d.DBase.doGetOnlineRwd(t);
    var e = [{
      t: c.aw.Money.Diamonds,
      v: 30
    }, {
      t: c.aw.Money.Diamonds,
      v: 50
    }, {
      t: c.aw.Money.Diamonds,
      v: 70
    }, {
      t: c.aw.Money.Diamonds,
      v: 250
    }, {
      t: c.aw.Money.Diamonds,
      v: 350
    }];
    var i = e[t].t;
    var o = e[t].v;
    if (t == this.rwds.length - 1) {
      this.setTouchStop(true);
      if (i == c.aw.Money.Diamonds) {
        f.default.instance.popGetShow.setOpen(null, {
          type: c.aw.GetShow.Diamond,
          value: o
        });
      } else if (i == c.aw.Money.Golds) {
        f.default.instance.popGetShow.setOpen(null, {
          type: c.aw.GetShow.Gold,
          value: o
        });
      }
      d.DBase.addMoney(i, o, false);
      d.DBase.doGetOnlineRwd(t);
      this.refreshShow();
      this.setTouchStop(false);
    } else {
      if (i == c.aw.Money.Diamonds) {
        f.default.instance.popGetShow.setOpen(null, {
          type: c.aw.GetShow.Diamond,
          value: o
        });
      } else if (i == c.aw.Money.Golds) {
        f.default.instance.popGetShow.setOpen(null, {
          type: c.aw.GetShow.Gold,
          value: o
        });
      }
      d.DBase.addMoney(i, o, false);
      d.DBase.doGetOnlineRwd(t);
      this.refreshShow();
    }
  };
  e.prototype.getRwdUnlockTime = function (t) {
    return 60 * [1, 5, 10, 30, 60][t];
  };
  e.prototype.onclick_close = function () {
    this.setClose(0);
    u.default.playEFM("ef_ui_button");
  };
  l([v(cc.Label)], e.prototype, "lbTime", undefined);
  l([v(cc.Node)], e.prototype, "ndTimeOverStr", undefined);
  l([v(cc.ProgressBar)], e.prototype, "brTime", undefined);
  l([v([h.default])], e.prototype, "rwds", undefined);
  l([v([cc.Node])], e.prototype, "datas", undefined);
  l([v([cc.SpriteFrame])], e.prototype, "dataBg", undefined);
  return l([g], e);
}(_.default);
s.default = y;