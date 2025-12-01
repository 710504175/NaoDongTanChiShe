var o;
var n = require("./Utils");
var a = require("./YZ_Constant");
var s = require("./Language");
var r = require;
var c = exports;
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
var d = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var u = function (t, e, i, o) {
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
Object.defineProperty(c, "__esModule", {
  value: true
});
var h = r("DConfig");
var f = r("DSave");
var _ = r("GameRun");
var p = r("Tools");
var g = r("MineCarBody");
var v = r("MineCarHead");
var y = r("UIMgr");
var m = r("UIScene");
var w = r("UITeachs");
var S = r("LanguageData");
var I = cc._decorator;
var b = I.ccclass;
var A = I.property;
var C = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndMain = null;
    e.lbGold = null;
    e.lbRwdPM = null;
    e.lbRwdCur = null;
    e.ndRwdBox = null;
    e.ndSpdx2 = null;
    e.lbSpdx2_time = null;
    e.armSpdx2_icon = null;
    e.ndSpdx2_prices = [];
    e.lbSpdx2_priceGold = null;
    e.ndAddCnt = null;
    e.lbAddCnt_val = null;
    e.lbAddCnt_valNxt = null;
    e.ndAddCnt_deco = null;
    e.ndAddCnt_prices = [];
    e.lbAddCnt_priceGold = null;
    e.ndRwdx2 = null;
    e.lbRwdx2_time = null;
    e.armRwdx2_icon = null;
    e.ndRwdx2_prices = [];
    e.lbRwdx2_priceGold = null;
    e.ndMine = null;
    e.ndMineCarBodyBase = null;
    e.ndMineCarHeadBase = null;
    e.ndMineSrc = null;
    e.ndMineDst = null;
    e.ndEffect = null;
    e.ndFlySrc_gold = null;
    e.ndFlyDst_gold = null;
    e.pfGold = null;
    e._carHead = null;
    e._carBodys = null;
    e._rwdShowVal = 0;
    e._buffFlag0 = 0;
    e._buffFlag2 = 0;
    e._collectStep = 0;
    e._collects = [];
    e._teachTimer = 0;
    e._teachWait = 0;
    e._teachFlag = 0;
    e._closing = false;
    e._showPage = false;
    e.autocollect = true;
    e.titleText = null;
    return e;
  }
  var i;
  d(e, t);
  i = e;
  e.prototype.onLoad = function () {
    this.initMineCar();
  };
  e.prototype.start = function () {};
  e.prototype.onEnable = function () {
    for (var t = f.DBase.getMineCarCnt() - this._carBodys.length, e = 0; e < t; e++) {
      this.addMineCar();
    }
    this._rwdShowVal = -1;
    this._buffFlag0 = -1;
    this._buffFlag2 = -1;
    this.setTouchStop(false);
    this._teachTimer = 0;
    this._teachWait = 0;
    this._teachFlag = 0;
    this.ndFlySrc_gold.opacity = 0;
    this._closing = false;
    this.doEnter();
    this.refreshUI();
    this._showPage = true;
    this.showAd();
  };
  e.prototype.refreshUI = function () {
    if (s.languageSelect.curLanguage == "tcssddj_zh") {
      this.titleText.x = 155;
    } else {
      this.titleText.x = 178;
    }
  };
  e.prototype.showAd = function () {
    n.utils.adManager.ShowBanner(a.BannerLocation.Game);
  };
  e.prototype.hideAd = function () {
    n.utils.adManager.HideBanner(a.BannerLocation.Game);
  };
  e.prototype.update = function (t) {
    this.lbGold.string = "" + f.DBase.getMoney(h.aw.Money.Golds);
    var e = f.DBase.getMineRwdFull();
    var o = f.DBase.getMineRwd();
    if (o != this._rwdShowVal) {
      this._rwdShowVal = o;
      this.lbRwdCur.string = this._rwdShowVal + "_" + e;
    }
    if (this._showPage == 1 && this.autocollect == 1 && this.ndFlySrc_gold.opacity == 255 && this._rwdShowVal >= 100) {
      this.onClick_collect();
    }
    var n = i.RWD_CAR_TIMES * f.DBase.getMineCarCnt();
    n = 60 * n / f.DBase.getMineTimeRound();
    if (!f.DBase.isMineBuffTimeOver(0)) {
      n *= 2;
    }
    if (!f.DBase.isMineBuffTimeOver(2)) {
      n *= 2;
    }
    this.lbRwdPM.string = "" + Math.round(n);
    this.updateTeach(t);
    this.refreshShow_spdx2();
    this.refreshShow_addCnt();
    this.refreshShow_rwdx2();
    this.updateMineCar();
    this.updateCollect(t);
  };
  e.prototype.updateTeach = function (t) {
    var e = this;
    if (this._teachTimer < 1) {
      this._teachTimer += t;
    } else if (this._teachFlag == 0 && !this._closing) {
      var i = f.DBase.getTeachStep(2);
      var o = y.default.instance.ndTeachs.getComponent(w.default);
      if (i == 0) {
        this._teachFlag = 1;
        e._teachWait = 0;
        e._teachFlag = 0;
        return f.DBase.setTeachStep(2, 1, false);
      }
      if (i == 1) {
        this._teachWait += t;
        return void (this._teachWait > 2 && (this._teachWait = 0, this._teachFlag = 1, this.setTouchStop(true), this.ndAddCnt.setScale(0), cc.tween(this.ndAddCnt).to(0.2, {
          scale: 1
        }).call(function () {
          e._teachFlag = 0;
          e.setTouchStop(false);
          f.DBase.setTeachStep(2, 2, false);
        }).start()));
      }
      if (i == 2) {
        this._teachFlag = 1;
        return void o.setTeach(5, function () {
          e._teachWait = 0;
          e._teachFlag = 0;
          e.onClick_addCnt();
          f.DBase.setTeachStep(2, 3, true);
        });
      }
      if (i == 3) {
        this._teachWait += t;
        return void (this._teachWait > 2 && (this._teachWait = 0, this._teachFlag = 1, this.setTouchStop(true), this.ndSpdx2.setScale(0), cc.tween(this.ndSpdx2).to(0.2, {
          scale: 1
        }).call(function () {
          e._teachFlag = 0;
          e.setTouchStop(false);
          f.DBase.setTeachStep(2, 4, false);
        }).start()));
      }
      if (i == 4) {
        this._teachFlag = 1;
        return void o.setTeach(6, function () {
          e._teachWait = 0;
          e._teachFlag = 0;
          e.onClick_spdx2();
          f.DBase.setTeachStep(2, 5, true);
        });
      }
      if (i == 5) {
        this._teachWait += t;
        return void (this._teachWait > 2 && (this._teachWait = 0, this._teachFlag = 1, this.setTouchStop(true), this.ndRwdx2.setScale(0), cc.tween(this.ndRwdx2).to(0.2, {
          scale: 1
        }).call(function () {
          e._teachFlag = 0;
          e.setTouchStop(false);
          f.DBase.setTeachStep(2, 6, false);
        }).start()));
      }
      if (i == 6) {
        this._teachFlag = 1;
        return void o.setTeach(7, function () {
          e._teachWait = 0;
          e._teachFlag = 0;
          e.onClick_rwdx2();
          f.DBase.setTeachStep(2, 7, true);
        });
      }
      if (i == 7) {
        this._teachWait += t;
        return void (this._teachWait > 2 && (this._teachWait = 0, this._teachFlag = 0, f.DBase.setTeachStep(2, 8, false)));
      }
      if (i == 8) {
        this._teachFlag = 1;
        e._teachWait = 0;
        e._teachFlag = 0;
        return f.DBase.setTeachStep(2, 9, true);
      }
    }
  };
  e.prototype.refreshAutoCollect = function () {
    l.default.playEFM("ef_ui_button");
    if (f.DBase.isAutoCollect()) {
      f.DBase.setAutoCollect(0);
    } else {
      f.DBase.setAutoCollect(1);
    }
  };
  e.prototype.refreshShow_spdx2 = function () {
    var t = f.DBase.getTeachStep(2);
    if (t < 4) {
      this.ndSpdx2.active = false;
    } else {
      this.ndSpdx2.active = true;
      var e = f.DBase.getMineBuffTimesPrice_gold(0);
      var i = 1;
      if (t == 4) {
        i = 2;
      }
      for (var o = 0; o < this.ndSpdx2_prices.length; o++) {
        if (this.ndSpdx2_prices[o]) {
          this.ndSpdx2_prices[o].active = i == o;
        }
      }
      this.lbSpdx2_priceGold.string = "" + e;
      var n = f.DBase.getMineBuffTime(0);
      if (n > 0) {
        this.lbSpdx2_time.string = p.default.timeFormat("MM_SS", n);
        if (this._buffFlag0 != 1) {
          this._buffFlag0 = 1;
          this.lbSpdx2_time.node.active = true;
        }
      } else if (this._buffFlag0 != 2) {
        this._buffFlag0 = 2;
        this.lbSpdx2_time.node.active = false;
      }
    }
  };
  e.prototype.refreshShow_addCnt = function () {
    var t = f.DBase.getTeachStep(2);
    if (t < 2) {
      this.ndAddCnt.active = false;
    } else {
      this.ndAddCnt.active = true;
      var e = f.DBase.getMineCarCnt();
      var i = f.DBase.isMineCarCntFull();
      var o = f.DBase.getMineBuffTimesPrice_gold(1);
      var n = 1;
      if (i) {
        n = 3;
      } else if (t == 2) {
        n = 2;
      }
      for (var a = 0; a < this.ndAddCnt_prices.length; a++) {
        if (this.ndAddCnt_prices[a]) {
          this.ndAddCnt_prices[a].active = n == a;
        }
      }
      this.lbAddCnt_priceGold.string = "" + o;
      this.lbAddCnt_val.string = "" + e;
      this.ndAddCnt_deco.active = !i;
      if (!i) {
        this.lbAddCnt_valNxt.string = "" + (e + 1);
      }
    }
  };
  e.prototype.refreshShow_rwdx2 = function () {
    var t = f.DBase.getTeachStep(2);
    if (t < 6) {
      this.ndRwdx2.active = false;
    } else {
      this.ndRwdx2.active = true;
      var e = f.DBase.getMineBuffTimesPrice_gold(2);
      var i = 1;
      if (t == 6) {
        i = 2;
      }
      for (var o = 0; o < this.ndRwdx2_prices.length; o++) {
        if (this.ndRwdx2_prices[o]) {
          this.ndRwdx2_prices[o].active = i == o;
        }
      }
      this.lbRwdx2_priceGold.string = "" + e;
      var n = f.DBase.getMineBuffTime(2);
      if (n > 0) {
        this.lbRwdx2_time.string = p.default.timeFormat("MM_SS", n);
        if (this._buffFlag2 != 1) {
          this._buffFlag2 = 1;
          this.lbRwdx2_time.node.active = true;
        }
      } else if (this._buffFlag2 != 2) {
        this._buffFlag2 = 2;
        this.lbRwdx2_time.node.active = false;
      }
    }
  };
  e.prototype.initMineCar = function () {
    this.ndMine.removeAllChildren();
    this._carBodys = [];
    var t = cc.instantiate(this.ndMineCarHeadBase);
    this.ndMine.addChild(t);
    this._carHead = t.getComponent(v.default);
    for (var e = f.DBase.getMineCarCnt(), i = 0; i < e; i++) {
      this.addMineCar();
    }
  };
  e.prototype.addMineCar = function () {
    var t = cc.instantiate(this.ndMineCarBodyBase);
    this.ndMine.addChild(t);
    t.setSiblingIndex(0);
    var e = t.getComponent(g.default);
    this._carBodys.push(e);
  };
  e.prototype.updateMineCar = function () {
    var t = f.DBase.getMineTime();
    var e = this.getPathInfo(t, 0);
    this._carHead.node.setPosition(e.p);
    this._carHead.node.angle = e.a;
    for (var i = 0; i < this._carBodys.length; i++) {
      e = this.getPathInfo(t, i + 1);
      this._carBodys[i].node.setPosition(e.p);
      this._carBodys[i].node.angle = e.a;
      if (e.f == 0) {
        if (this._carBodys[i].setState(0)) {
          var o = f.DBase.isMineBuffTimeOver(2) ? 1 : 2;
          f.DBase.addMineRwd(o, false);
          if (this.ndFlySrc_gold.opacity == 255) {
            _.default.playEFM("ef_round_gold");
          }
        }
      } else {
        this._carBodys[i].setState(1);
      }
    }
  };
  e.prototype.setCollect = function (t) {
    var e = f.DBase.getMineRwd();
    if (this._collectStep == 0 && e > 0) {
      this.setTouchStop(true);
      this._collectStep = 1;
      var i;
      var o = p.default.rltPos_node(this.ndEffect, this.ndFlySrc_gold);
      var n = p.default.rltPos_node(this.ndEffect, this.ndFlyDst_gold);
      var a = o.sub(n).mag() / 1000;
      i = e <= 10 ? 1 : e <= 100 ? Math.ceil(e / 10) : 10;
      for (var s = 0, r = function (r) {
          var c = Math.floor(e * (r + 1) / i);
          var d = c - s;
          s = c;
          var u = {
            wt: 0.1 * r,
            prefab: l.pfGold,
            time: a,
            src: o,
            dst: n,
            startCB: function () {
              f.DBase.addMineRwd(-d, false);
              _.default.playEFM("ef_gold_move");
            },
            overCB: function () {
              f.DBase.addMoney(h.aw.Money.Golds, Math.floor(d * t), true);
            }
          };
          l._collects.push(u);
        }, l = this, c = 0; c < i; c++) {
        r(c);
      }
    }
  };
  e.prototype.updateCollect = function (t) {
    if (this._collectStep == 1) {
      if (this._collects.length <= 0) {
        this._collectStep = 2;
      }
    } else if (this._collectStep == 2 && this.ndEffect.childrenCount <= 0) {
      this._collectStep = 0;
      this.setTouchStop(false);
    }
    for (var e = 0, i = this._collects.length, o = function (i) {
        var o = n._collects[i];
        if (!o) {
          e += 1;
        }
        o.wt -= t;
        if (o.wt > 0) {
          if (e > 0) {
            n._collects[i - e] = n._collects[i];
          }
          return "continue";
        }
        var a = cc.instantiate(o.prefab);
        n.ndEffect.addChild(a);
        a.setPosition(o.src);
        if (o.startCB) {
          o.startCB();
        }
        cc.tween(a).to(o.time, {
          x: o.dst.x,
          y: o.dst.y
        }).call(function () {
          if (o.overCB) {
            o.overCB();
          }
          a.removeFromParent();
        }).start();
        n._collects[i] = null;
        e += 1;
      }, n = this, a = 0; a < this._collects.length; a++) {
      o(a);
    }
    if (e > 0) {
      this._collects.splice(i - e, e);
    }
  };
  e.prototype.onClick_close = function () {
    var t = this;
    this._closing = true;
    this.doExit(function () {
      t.node.active = false;
      y.default.instance.ndMenu.active = true;
    });
    _.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_modeNormal = function () {};
  e.prototype.onClick_modeDragon = function () {};
  e.prototype.onClick_adGold = function () {
    y.default.instance.popGift.setOpen(null, {
      index: h.aw.GiftIndex.Gold
    });
  };
  e.prototype.onClick_spdx2 = function () {
    if (this.ndSpdx2_prices[0].active) {
      n.utils.adManager.ShowVideo(function (t) {
        if (t) {
          f.DBase.addMineBuffTime(0, true);
          f.DDaily.addProg(h.aw.Daily.WatchAds, 1);
        } else if (y.default.instance.tipsNode.active == 0) {
          y.default.instance.tipsNode.active = true;
          y.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = S.t("tip.video");
          setTimeout(function () {
            y.default.instance.tipsNode.active = false;
          }, 1500);
        }
      });
    } else if (this.ndSpdx2_prices[1].active) {
      var t = f.DBase.getMineBuffTimesPrice_gold(0);
      if (f.DBase.addMoney(h.aw.Money.Golds, -t)) {
        f.DBase.addMineBuffTimes_gold(0, false);
        f.DBase.addMineBuffTime(0, true);
      } else {
        y.default.instance.popGift.setOpen(null, {
          index: h.aw.GiftIndex.Gold
        });
      }
    } else if (this.ndSpdx2_prices[2].active) {
      f.DBase.addMineBuffTime(0, true);
    }
    _.default.playEFM("ef_round_skill");
  };
  e.prototype.onClick_addCnt = function () {
    var t = this;
    if (this.ndAddCnt_prices[0].active) {
      n.utils.adManager.ShowVideo(function (e) {
        if (e) {
          f.DBase.addMineCarCnt(true);
          t.addMineCar();
          f.DDaily.addProg(h.aw.Daily.WatchAds, 1);
        } else if (y.default.instance.tipsNode.active == 0) {
          y.default.instance.tipsNode.active = true;
          y.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = S.t("tip.video");
          setTimeout(function () {
            y.default.instance.tipsNode.active = false;
          }, 1500);
        }
      });
    } else if (this.ndAddCnt_prices[1].active) {
      var e = f.DBase.getMineBuffTimesPrice_gold(1);
      if (f.DBase.addMoney(h.aw.Money.Golds, -e)) {
        f.DBase.addMineBuffTimes_gold(1, false);
        f.DBase.addMineCarCnt(true);
        this.addMineCar();
      } else {
        y.default.instance.popGift.setOpen(null, {
          index: h.aw.GiftIndex.Gold
        });
      }
    } else if (this.ndAddCnt_prices[2].active) {
      f.DBase.addMineCarCnt(true);
      this.addMineCar();
    }
    _.default.playEFM("ef_round_skill");
  };
  e.prototype.onClick_rwdx2 = function () {
    if (this.ndRwdx2_prices[0].active) {
      n.utils.adManager.ShowVideo(function (t) {
        if (t) {
          f.DBase.addMineBuffTime(2, true);
          f.DDaily.addProg(h.aw.Daily.WatchAds, 1);
        } else if (y.default.instance.tipsNode.active == 0) {
          y.default.instance.tipsNode.active = true;
          y.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = S.t("tip.video");
          setTimeout(function () {
            y.default.instance.tipsNode.active = false;
          }, 1500);
        }
      });
    } else if (this.ndRwdx2_prices[1].active) {
      var t = f.DBase.getMineBuffTimesPrice_gold(2);
      if (f.DBase.addMoney(h.aw.Money.Golds, -t)) {
        f.DBase.addMineBuffTimes_gold(2, false);
        f.DBase.addMineBuffTime(2, true);
      } else {
        y.default.instance.popGift.setOpen(null, {
          index: h.aw.GiftIndex.Gold
        });
      }
    } else if (this.ndRwdx2_prices[2].active) {
      f.DBase.addMineBuffTime(2, true);
    }
    _.default.playEFM("ef_round_skill");
  };
  e.prototype.onClick_collect = function () {
    this.setCollect(1);
  };
  e.prototype.onClick_collectx2 = function () {
    var t = this;
    if (y.default.instance.isDebug) {
      t.setCollect(2);
      f.DDaily.addProg(h.aw.Daily.WatchAds, 1);
    } else {
      n.utils.adManager.ShowVideo(function (e) {
        if (e) {
          t.setCollect(2);
          f.DDaily.addProg(h.aw.Daily.WatchAds, 1);
        } else if (y.default.instance.tipsNode.active == 0) {
          y.default.instance.tipsNode.active = true;
          y.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = S.t("tip.video");
          setTimeout(function () {
            y.default.instance.tipsNode.active = false;
          }, 1500);
        }
      });
    }
    _.default.playEFM("ef_round_skill");
  };
  e.prototype.getPathInfo = function (t, e) {
    var i = {
      p: cc.v2(0, 0),
      a: 0,
      f: 0
    };
    var o = 203;
    var n = f.DBase.getMineTimeRound();
    var a = Math.PI * o;
    var s = 2 * a + 1400;
    var r = s * (t % n) / n;
    if ((r = (r -= 100 * e) < 0 ? r + s : r) < 700) {
      i.p = cc.v2(-350 + r, 203);
      i.a = 0;
      i.f = 0;
    } else if (r < 700 + a) {
      var l = (r - 700) * Math.PI / a;
      i.p = cc.v2(350 + o * Math.sin(l), o * Math.cos(l));
      i.a = 360 - 180 * l / Math.PI;
      i.f = 0;
      if (r > 700 + a / 2) {
        i.f = 1;
      }
    } else if (r < 1400 + a) {
      i.p = cc.v2(350 - (r - a - 700), -203);
      i.a = 180;
      i.f = 1;
    } else {
      l = (r - 1400 - a) * Math.PI / a;
      i.p = cc.v2(-350 - o * Math.sin(l), -o * Math.cos(l));
      i.a = 180 - 180 * l / Math.PI;
      i.f = r - 1400 - a < a / 2 ? 1 : 0;
    }
    return i;
  };
  e.RWD_CAR_TIMES = 1;
  u([A(cc.Node)], e.prototype, "ndMain", undefined);
  u([A(cc.Label)], e.prototype, "lbGold", undefined);
  u([A(cc.Label)], e.prototype, "lbRwdPM", undefined);
  u([A(cc.Label)], e.prototype, "lbRwdCur", undefined);
  u([A(cc.Node)], e.prototype, "ndRwdBox", undefined);
  u([A(cc.Node)], e.prototype, "ndSpdx2", undefined);
  u([A(cc.Label)], e.prototype, "lbSpdx2_time", undefined);
  u([A(dragonBones.ArmatureDisplay)], e.prototype, "armSpdx2_icon", undefined);
  u([A([cc.Node])], e.prototype, "ndSpdx2_prices", undefined);
  u([A(cc.Label)], e.prototype, "lbSpdx2_priceGold", undefined);
  u([A(cc.Node)], e.prototype, "ndAddCnt", undefined);
  u([A(cc.Label)], e.prototype, "lbAddCnt_val", undefined);
  u([A(cc.Label)], e.prototype, "lbAddCnt_valNxt", undefined);
  u([A(cc.Node)], e.prototype, "ndAddCnt_deco", undefined);
  u([A([cc.Node])], e.prototype, "ndAddCnt_prices", undefined);
  u([A(cc.Label)], e.prototype, "lbAddCnt_priceGold", undefined);
  u([A(cc.Node)], e.prototype, "ndRwdx2", undefined);
  u([A(cc.Label)], e.prototype, "lbRwdx2_time", undefined);
  u([A(dragonBones.ArmatureDisplay)], e.prototype, "armRwdx2_icon", undefined);
  u([A([cc.Node])], e.prototype, "ndRwdx2_prices", undefined);
  u([A(cc.Label)], e.prototype, "lbRwdx2_priceGold", undefined);
  u([A(cc.Node)], e.prototype, "ndMine", undefined);
  u([A(cc.Node)], e.prototype, "ndMineCarBodyBase", undefined);
  u([A(cc.Node)], e.prototype, "ndMineCarHeadBase", undefined);
  u([A(cc.Node)], e.prototype, "ndMineSrc", undefined);
  u([A(cc.Node)], e.prototype, "ndMineDst", undefined);
  u([A(cc.Node)], e.prototype, "ndEffect", undefined);
  u([A(cc.Node)], e.prototype, "ndFlySrc_gold", undefined);
  u([A(cc.Node)], e.prototype, "ndFlyDst_gold", undefined);
  u([A(cc.Node)], e.prototype, "titleText", undefined);
  u([A(cc.Prefab)], e.prototype, "pfGold", undefined);
  return i = u([b], e);
}(m.default);
c.default = C;