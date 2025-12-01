var o;
var n;
var a = (o = require("./PlatUtils")) && o.__esModule ? o : {
  default: o
};
var s = require("./Utils");
var r = require("./YZ_Constant");
var l = require("./Language");
var c = require;
var d = exports;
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
var u = function (t, e) {
  function i() {
    this.constructor = t;
  }
  n(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var h = function (t, e, i, o) {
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
Object.defineProperty(d, "__esModule", {
  value: true
});
var f = c("DConfig");
var _ = c("GameRun");
var p = c("Tools");
var g = c("GameCtrl");
var v = c("BuffItem");
var y = c("KillShow");
c("NavigateIcon");
var m = c("UIMgr");
var w = c("UIMiniMap");
var S = c("DRes");
var I = cc._decorator;
var b = I.ccclass;
var A = I.property;
var C = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndGameCtrl = null;
    e.ndRank = null;
    e.ndMiniMap = null;
    e.ndEffect = null;
    e.ndMovePanel = null;
    e.ndMovePoint = null;
    e.ndMovePointShadow = null;
    e.ndBlust = null;
    e.ndWarn = null;
    e.btnSkill = null;
    e.skillIcon = null;
    e.barSkill = null;
    e.btnItem = null;
    e.barItem = null;
    e.spItemIcon = null;
    e.lbScore = null;
    e.lbKills = null;
    e.lbRwds = null;
    e.lbTime = null;
    e.buffItems = [];
    e._gameCtrl = null;
    e._move_sp = null;
    e._blust_sp = null;
    e._move_mr = 100;
    e._touch_sp = null;
    e._touch_cp = null;
    e.ndPause = null;
    e._touch_id = 0;
    e._blust_mr = 100;
    e._touchBlust = false;
    e._touchBlust_id = 0;
    e._blustEFM_id = -1;
    e._itemTimer_CD = 0;
    e.playerRankNum = 0;
    e.blustTime = 0;
    e._time = 0;
    e.lastScore = 0;
    e.showPointCount = 0;
    e.tempScoreAdd = 0;
    e.tempScoreSub = 0;
    e.tempScore = [0, 0];
    e.canShow = true;
    e.pos = [{
      x: 0,
      y: 65
    }, {
      x: 45,
      y: 45
    }, {
      x: 65,
      y: 0
    }, {
      x: 45,
      y: -45
    }, {
      x: 0,
      y: -65
    }, {
      x: -45,
      y: -45
    }, {
      x: -65,
      y: 0
    }, {
      x: -45,
      y: 45
    }];
    return e;
  }
  u(e, t);
  e.prototype.onLoad = function () {
    this._gameCtrl = this.ndGameCtrl.getComponent(g.default);
    this.ndMiniMap.getComponent(w.default).initMiniMap(this._gameCtrl);
    this._move_sp = this.ndMovePanel.getPosition();
    this._blust_sp = this.ndBlust.getPosition();
    this._move_mr = (this.ndMovePanel.getContentSize().width - this.ndMovePoint.getContentSize().width) / 2;
    this._touch_sp = null;
    this._touch_cp = null;
    this._touch_id = -1;
    this._blust_mr = this.ndBlust.getContentSize().width / 2;
    this._touchBlust = false;
    this._touchBlust_id = -1;
  };
  e.prototype.sendEvent = function () {};
  e.prototype.onEnable = function () {
    this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchBegan, this);
    this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMoved, this);
    this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnded, this);
    this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnded, this);
    cc.game.on("BossShow", this.showWarn, this);
    this._touch_sp = null;
    this._touch_cp = null;
    this._touch_id = -1;
    this._touchBlust = false;
    this._touchBlust_id = -1;
    var t = _.default.isMode(f.aw.Mode.Snake_Hole);
    this.ndMiniMap.active = t;
    this.ndRank.active = !t;
    this.ndEffect.removeAllChildren();
    this.lbScore.node.parent.active = !t;
    this.lbKills.node.parent.active = !t;
    this.lbRwds.node.parent.active = !t;
    this.lbTime.node.parent.active = t;
    if (l.languageSelect.language == "tcssddj_en") {
      this.lbScore.node.x = 50;
      this.lbRwds.node.x = 60;
    } else {
      this.lbScore.node.x = 30;
      this.lbRwds.node.x = 30;
    }
    for (var e = 0; e < this.buffItems.length; e++) {
      this.buffItems[e].node.active = false;
    }
    this.btnItem.node.active = _.default._useItemIdx >= 0;
    if (this.btnItem.node.active) {
      this.spItemIcon.spriteFrame = m.default.instance.sfItemIcons[_.default._useItemIdx];
    }
    _.default.playBGM("bg_game");
    if (_.default.isMode(f.aw.Mode.Snake_Endless) || _.default.isMode(f.aw.Mode.Snake_Hole)) {
      this.ndWarn.active = false;
    } else {
      console.log("in");
      this.showWarn();
    }
    this.refreshUI();
    this.showAD();
  };
  e.prototype.refreshUI = function () {
    if (a.default.IsWechat || a.default.IsOPPO || a.default.IsVIVO) {
      var t = this.ndPause.getComponent(cc.Widget);
      t.isAlignRight = true;
      t.right = 230;
      t.updateAlignment();
    }
  };
  e.prototype.showWarn = function () {
    var t = this;
    this.ndWarn.active = true;
    cc.tween(this.ndWarn).repeat(5, cc.tween(this.ndWarn).to(0.3, {
      opacity: 0
    }).to(0.3, {
      opacity: 255
    }).call(function () {
      _.default.playEFM("ef_warn");
    }).start()).call(function () {
      t.ndWarn.active = false;
    }).start();
  };
  e.prototype.onDisable = function () {
    this.hideAD();
    this.node.off(cc.Node.EventType.TOUCH_START, this.onTouchBegan, this);
    this.node.off(cc.Node.EventType.TOUCH_MOVE, this.onTouchMoved, this);
    this.node.off(cc.Node.EventType.TOUCH_END, this.onTouchEnded, this);
    this.node.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnded, this);
  };
  e.prototype.showAD = function () {
    s.utils.adManager.ShowBanner(r.BannerLocation.Game);
    s.utils.adManager.showCustomAd({
      location: 3
    });
    s.utils.adManager.showCustomAd({
      location: 4
    });
  };
  e.prototype.hideAD = function () {
    s.utils.adManager.HideBanner(r.BannerLocation.Game);
    s.utils.adManager.hideCustomAd({
      location: 3
    });
    s.utils.adManager.hideCustomAd({
      location: 4
    });
  };
  e.prototype.start = function () {};
  e.prototype.updateBossArrow = function () {};
  e.prototype.update = function (t) {
    this._time += t;
    var e = this._gameCtrl.snakeMgr.getHero();
    if (e) {
      if (this._touch_cp && this._touch_sp) {
        var i = this._touch_cp.sub(this._touch_sp);
        if (i.lengthSqr() > 100) {
          var o = Math.atan2(i.y, i.x);
          e.setAngleDst(180 * o / Math.PI, true);
        }
      }
      this.lastScore = Math.floor(e.lastSore * e.getScoreRate_show());
      var n = Math.floor(e._score * e.getScoreRate_show());
      if (!(n - this.lastScore == 0 || _.default.isMode(f.aw.Mode.Snake_Hole))) {
        if (n - this.lastScore > 0) {
          this.tempScore[0] += n - this.lastScore;
        } else {
          this.tempScore[1] += n - this.lastScore;
        }
        e.lastSore = e._score;
      }
      if (this.canShow == 1) {
        this.canShow = false;
        for (var a = 0; a < this.tempScore.length; a++) {
          if (this.tempScore[a] != 0) {
            this._gameCtrl.snakeMgr.showChangePoint(this.tempScore[a], this.pos[this.showPointCount]);
            this.tempScore[a] = 0;
            this.showPointCount++;
            if (this.showPointCount >= 8) {
              this.showPointCount = 0;
            }
          }
        }
      }
      if (this._time >= 0.5) {
        this._time = 0;
        this.canShow = true;
      }
      this.lbScore.string = "" + n;
      this.lbKills.string = "" + e._kills;
      this.lbRwds.string = "" + Math.floor(e._rwdVal);
      this.lbTime.string = p.default.timeFormat("MM:SS", e._playTime);
      if (this._touchBlust) {
        e.doBlust();
        if (this.blustTime == 0) {
          this._gameCtrl.snakeMgr.showBlust();
        }
        this.blustTime += t;
        if (this.blustTime >= 0.5) {
          this.blustTime = 0;
        }
      } else {
        this._gameCtrl.snakeMgr.hideBlust();
        this.blustTime = 0;
        if (this._blustEFM_id >= 0) {
          _.default.stopEFM(this._blustEFM_id);
          this._blustEFM_id = -1;
        }
      }
    }
    for (var s = 0; s < this.buffItems.length; s++) {
      this.buffItems[s].node.active = false;
    }
    var r = e._buffInfo;
    var l = r.length;
    var c = 0 - 70 * (l - 1);
    for (s = 0; s < l; s++) {
      var d = r[s].idx;
      this.buffItems[d].node.active = true;
      this.buffItems[d].node.setPosition(c + 70 * s, 0);
      var u = _.default.getItemTime(d, true);
      this.buffItems[d].setInfo(r[s].timer, u);
    }
    if (this.btnItem.node.active) {
      var h = e.getBuff(_.default._useItemIdx) >= 0;
      var g = _.default.getItemTime_CD(_.default._useItemIdx);
      if (h) {
        this._itemTimer_CD = g;
        this.barItem.progress = 1;
        this.btnItem.interactable = false;
      } else {
        this._itemTimer_CD -= t;
        var v = this._itemTimer_CD / g;
        this.barItem.progress = p.default.getRange(v, 0, 1);
        this.btnItem.interactable = v <= 0;
      }
    }
    this.btnSkill.node.active = e._snake.isSkin_noBody();
    if (this.btnSkill.node.active) {
      v = e.getTimeRate(f.aw.SnakeTimer.Skill_CD);
      this.barSkill.node.active = v < 1;
      this.barSkill.progress = p.default.getRange(1 - v, 0, 1);
      this.btnSkill.interactable = v >= 1 && this.btnSkill.node.opacity == 255;
    }
    if (e._snake.isSkin_Eagle()) {
      this.skillIcon.spriteFrame = S.DRes.getImage_snakeSkillIcon(0);
    } else if (e._snake.isSkin_Turtle()) {
      this.skillIcon.spriteFrame = S.DRes.getImage_snakeSkillIcon(1);
    }
    this.ndMovePointShadow.position = this.ndMovePoint.position;
  };
  e.prototype.onTouchBegan = function (t) {
    var e = t.currentTouch;
    var i = t.getLocation();
    var o = this.node.convertToNodeSpaceAR(i);
    if (this._touch_id < 0 && (this._touch_sp = null, this._touch_cp = null, i.x < cc.winSize.width / 2)) {
      this._move_sp = this.ndMovePanel.getPosition();
      this.ndMovePanel.setPosition(o.clone());
      this._touch_sp = cc.v2(0, 0);
      this._touch_id = e.getID();
      return void this.ndMovePoint.setPosition(cc.v2(0, 0));
    }
    this._gameCtrl.snakeMgr.updateBlustEffect();
    if (this._touchBlust_id < 0) {
      this._touchBlust = false;
    }
    if (i.x > cc.winSize.width / 2) {
      this._blust_sp = this.ndBlust.getPosition();
      this.ndBlust.setPosition(o.clone());
      if (this.btnSkill.node.getBoundingBox().contains(o)) {
        this.btnSkill.node.opacity = 0;
      }
    }
    if ((o = this.ndBlust.convertToNodeSpaceAR(i)).lengthSqr() < this._blust_mr * this._blust_mr) {
      this._touchBlust = true;
      this._touchBlust_id = e.getID();
    }
  };
  e.prototype.onTouchMoved = function (t) {
    var e = t.currentTouch;
    var i = t.getLocation();
    var o = this.node.convertToNodeSpaceAR(i);
    if (this._touch_sp && e.getID() == this._touch_id) {
      i = this.ndMovePanel.convertToNodeSpaceAR(i);
      this._touch_cp = i.clone();
      if (i.lengthSqr() > this._move_mr * this._move_mr) {
        i = i.normalize().mul(this._move_mr);
      }
      return void this.ndMovePoint.setPosition(i);
    }
    if (i.x > cc.winSize.width / 2) {
      this.ndBlust.setPosition(o.clone());
    }
    if (cc.Vec2.distance(this.btnSkill.node.position, this.ndBlust.position) < this.btnSkill.node.width / 2 + this.ndBlust.width / 2) {
      this.btnSkill.node.opacity = 0;
      this.btnSkill.interactable = false;
    } else {
      this.btnSkill.node.opacity = 255;
      this.btnSkill.interactable = true;
    }
  };
  e.prototype.onTouchEnded = function (t) {
    var e = t.currentTouch;
    t.getLocation();
    if (this._touch_sp && e.getID() == this._touch_id) {
      this._touch_sp = null;
      this._touch_cp = null;
      this._touch_id = -1;
      this.ndMovePanel.setPosition(this._move_sp);
      this.ndMovePoint.setPosition(cc.v2(0, 0));
    }
    if (this._touchBlust && e.getID() == this._touchBlust_id) {
      this.ndBlust.setPosition(this._blust_sp);
      this.btnSkill.node.opacity = 255;
      this._touchBlust_id = -1;
      this._touchBlust = false;
    }
  };
  e.prototype.onClick_blust = function () {
    var t = this._gameCtrl.snakeMgr.getHero();
    this._gameCtrl.snakeMgr.showBlust();
    if (t) {
      t.doBlust();
      this._blustEFM_id = _.default.playEFM("ef_snake_speed", true);
    }
  };
  e.prototype.onClick_skill = function () {
    var t = this._gameCtrl.snakeMgr.getHero();
    this._gameCtrl.snakeMgr.useSkill(t);
  };
  e.prototype.onClick_item = function () {
    if (_.default._useItemIdx >= 0) {
      var t = this._gameCtrl.snakeMgr.getHero();
      if (t.isLife()) {
        t.addBuff(_.default._useItemIdx, -1);
        _.default.playEFM("ef_ui_button");
      }
    }
  };
  e.prototype.onClick_pause = function () {
    var t = this;
    _.default._isPause = true;
    m.default.instance.popPause.setOpen(function (e, i) {
      if (e == 1) {
        if (i == 1) {
          t._gameCtrl.doBack();
        } else {
          _.default._isPause = false;
        }
      }
    });
    _.default.playEFM("ef_ui_button");
  };
  e.prototype.addKillShow = function (t, e, i, o) {
    var n = cc.instantiate(m.default.instance.ndBaseKillShow);
    this.ndEffect.addChild(n);
    n.setPosition(0, 200);
    n.getComponent(y.default).setShow(t, e, i, o);
  };
  h([A(cc.Node)], e.prototype, "ndGameCtrl", undefined);
  h([A(cc.Node)], e.prototype, "ndRank", undefined);
  h([A(cc.Node)], e.prototype, "ndMiniMap", undefined);
  h([A(cc.Node)], e.prototype, "ndEffect", undefined);
  h([A(cc.Node)], e.prototype, "ndMovePanel", undefined);
  h([A(cc.Node)], e.prototype, "ndMovePoint", undefined);
  h([A(cc.Node)], e.prototype, "ndMovePointShadow", undefined);
  h([A(cc.Node)], e.prototype, "ndBlust", undefined);
  h([A(cc.Node)], e.prototype, "ndWarn", undefined);
  h([A(cc.Node)], e.prototype, "ndPause", undefined);
  h([A(cc.Button)], e.prototype, "btnSkill", undefined);
  h([A(cc.Sprite)], e.prototype, "skillIcon", undefined);
  h([A(cc.ProgressBar)], e.prototype, "barSkill", undefined);
  h([A(cc.Button)], e.prototype, "btnItem", undefined);
  h([A(cc.ProgressBar)], e.prototype, "barItem", undefined);
  h([A(cc.Sprite)], e.prototype, "spItemIcon", undefined);
  h([A(cc.Label)], e.prototype, "lbScore", undefined);
  h([A(cc.Label)], e.prototype, "lbKills", undefined);
  h([A(cc.Label)], e.prototype, "lbRwds", undefined);
  h([A(cc.Label)], e.prototype, "lbTime", undefined);
  h([A([v.default])], e.prototype, "buffItems", undefined);
  return h([b], e);
}(cc.Component);
d.default = C;