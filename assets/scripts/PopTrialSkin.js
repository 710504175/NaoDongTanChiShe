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
var h = a("Tools");
var f = a("TrialSkinItem");
var _ = a("UIPop");
var p = a("UIMgr");
var g = a("LanguageData");
var v = cc._decorator;
var y = v.ccclass;
var m = v.property;
var w = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.items = [];
    e._trialSkins = [];
    return e;
  }
  r(e, t);
  e.prototype.onLoad = function () {
    for (var t = this, e = 0; e < this.items.length; e++) {
      this.items[e].init(function (e) {
        t.doTrialSkin(e);
      });
    }
  };
  e.prototype.onEnable = function () {
    this.setTouchStop(false);
    if (this._trialSkins.length <= 0) {
      this.setClose(0);
    } else {
      for (var t = 0, e = 0; e < this.items.length; e++) {
        if (this._trialSkins.length > 0) {
          t += 1;
          this.items[e].node.active = true;
          var i = h.default.randomRangeInt(0, this._trialSkins.length);
          this.items[e].setSkinIdx(this._trialSkins[i]);
          this._trialSkins.splice(i, 1);
        } else {
          this.items[e].node.active = false;
        }
      }
      var o = [[0], [-200, 200], [-330, 0, 330]];
      for (e = 0; e < t; e++) {
        this.items[e].node.setPosition(o[t - 1][e], -10);
      }
    }
  };
  e.prototype.onClick_close = function () {
    this.setTouchStop(true);
    this.setClose(0);
  };
  e.prototype.initTrialSkins = function () {
    this._trialSkins = [];
    for (var t = 5; t < c.aw.SnakeSkin.Enemy; t++) {
      if (!d.DSnake.isSkinGet(t)) {
        this._trialSkins.push(t);
      }
    }
    return this._trialSkins.length > 0;
  };
  e.prototype.doTrialSkin = function (t) {
    var e = this;
    this.setTouchStop(true);
    if (p.default.instance.isDebug) {
      u.default._trialSkin = t;
      e.setClose(1);
      d.DDaily.addProg(c.aw.Daily.WatchAds, 1);
    } else {
      n.utils.adManager.ShowVideo(function (i) {
        if (i) {
          u.default._trialSkin = t;
          e.setClose(1);
          d.DDaily.addProg(c.aw.Daily.WatchAds, 1);
        } else {
          e.setTouchStop(false);
          if (p.default.instance.tipsNode.active == 0) {
            p.default.instance.tipsNode.active = true;
            p.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = g.t("tip.video");
            setTimeout(function () {
              p.default.instance.tipsNode.active = false;
            }, 1500);
          }
        }
      });
    }
  };
  l([m([f.default])], e.prototype, "items", undefined);
  return l([y], e);
}(_.default);
s.default = w;