var o;
var n = require("./Utils");
require("./YZ_Constant");
require("./Language");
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
var c = a("GameRun");
var d = a("DSave");
var u = a("UIPop");
var h = a("UIMgr");
var f = a("DConfig");
var _ = a("LanguageData");
var p = cc._decorator;
var g = p.ccclass;
var v = p.property;
var y = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.lbTimer = null;
    e.barTimer = null;
    e.rtTip = null;
    e.timeFull = 10;
    e._timer = 0;
    e._timerStop = false;
    e._efm_id = -1;
    e._rtTipBase = "";
    e.ndAnim = null;
    e.ndClose = null;
    e.ndRevive = null;
    e.ndTime = null;
    e.timeCount = 0;
    return e;
  }
  r(e, t);
  e.prototype.onLoad = function () {};
  e.prototype.onEnable = function () {
    this.ndClose.opacity = 0;
    this.ndRevive.opacity = 0;
    this.ndTime.opacity = 0;
    this.lbTimer.node.opacity = 0;
    this.lbTimer.string = "" + this.timeFull;
    this.ndAnim.play();
    this._timer = 0;
    this.timeCount = 0;
    this._timerStop = false;
    if (n.utils.getConfigByKey("revive_interstitial") == "true") {
      n.utils.adManager.ShowInterstitial();
    }
  };
  e.prototype.onDisable = function () {
    this.ndClose.opacity = 0;
    this.ndRevive.opacity = 0;
    this.ndTime.opacity = 0;
    this.lbTimer.node.opacity = 0;
    if (this._efm_id >= 0) {
      c.default.stopEFM(this._efm_id);
      this._efm_id = -1;
    }
  };
  e.prototype.reset = function () {};
  e.prototype.update = function (t) {
    if (this.isOpened() && !this._timerStop) {
      this._timer += t;
      if (this._timer >= 1) {
        this._timer = 0;
        this.timeCount++;
        this.lbTimer.string = "" + (this.timeFull - this.timeCount);
        this._efm_id = c.default.playEFM("ef_ui_contiune_timer");
      }
      if (this.timeCount >= this.timeFull) {
        this.setClose(0);
        if (this._efm_id >= 0) {
          c.default.stopEFM(this._efm_id);
          this._efm_id = -1;
        }
      }
    }
  };
  e.prototype.onClick_ok = function () {
    var t = this;
    this._timerStop = true;
    if (this._efm_id >= 0) {
      c.default.stopEFM(this._efm_id);
      this._efm_id = -1;
    }
    if (h.default.instance.isDebug) {
      t.setClose(1);
      d.DDaily.addProg(f.aw.Daily.WatchAds, 1);
      return void (t._timerStop = false);
    }
    n.utils.adManager.ShowVideo(function (e) {
      if (e) {
        t.setClose(1);
        d.DDaily.addProg(f.aw.Daily.WatchAds, 1);
      } else if (h.default.instance.tipsNode.active == 0) {
        h.default.instance.tipsNode.active = true;
        h.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = _.t("tip.video");
        setTimeout(function () {
          h.default.instance.tipsNode.active = false;
        }, 1500);
      }
      t._timerStop = false;
    });
    c.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_close = function () {
    this._timerStop = true;
    if (this._efm_id >= 0) {
      c.default.stopEFM(this._efm_id);
      this._efm_id = -1;
    }
    this.setClose(0);
    c.default.playEFM("ef_ui_button");
  };
  l([v(cc.Label)], e.prototype, "lbTimer", undefined);
  l([v(cc.ProgressBar)], e.prototype, "barTimer", undefined);
  l([v(cc.RichText)], e.prototype, "rtTip", undefined);
  l([v(cc.Animation)], e.prototype, "ndAnim", undefined);
  l([v(cc.Node)], e.prototype, "ndClose", undefined);
  l([v(cc.Node)], e.prototype, "ndRevive", undefined);
  l([v(cc.Node)], e.prototype, "ndTime", undefined);
  l([v], e.prototype, "timeFull", undefined);
  return l([g], e);
}(u.default);
s.default = y;