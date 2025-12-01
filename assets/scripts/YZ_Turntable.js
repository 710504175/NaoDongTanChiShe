var o;
var n = this && this.__extends || (o = function (t, e) {
  return (o = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function (t, e) {
    t.__proto__ = e;
  } || function (t, e) {
    for (var i in e) {
      if (Object.prototype.hasOwnProperty.call(e, i)) {
        t[i] = e[i];
      }
    }
  })(t, e);
}, function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
});
var a = this && this.__decorate || function (t, e, i, o) {
  var n;
  var a = arguments.length;
  var s = a < 3 ? e : o === null ? o = Object.getOwnPropertyDescriptor(e, i) : o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") {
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
Object.defineProperty(exports, "__esModule", {
  value: true
});
var s = require("./Utils");
var r = require("./YZ_Constant");
var l = require("./CompatibleTool");
var c = require("./YZ_LocalStorage");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
var f = u.property;
var _ = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.spinBtn = null;
    e.wheelSp = null;
    e.greaSprite = null;
    e.firstSpriteFrame = null;
    e.secondSpriteFrame = null;
    e.lastSpriteFrame = null;
    e.effectAudio = null;
    e.panel = null;
    e.videoIcon = null;
    e.spriteDouble = null;
    e.spritePass = null;
    e.tirpNode = null;
    e.checked = null;
    e.closeBtn = null;
    e.videoBtn = null;
    e.resultMsg = null;
    e.turnCountLbl = null;
    e.luckBox = null;
    e.countBar = null;
    e.normalBtn = null;
    e.normalCloseBtn = null;
    e.topCloseBtn = null;
    e.maxSpeed = 12;
    e.duration = 3;
    e.acc = 0.1;
    e.targetID = 0;
    e.springback = false;
    e.wheelState = 0;
    e.curSpeed = 0;
    e.spinTime = 0;
    e.gearNum = 8;
    e.defaultAngle = 0.5;
    e.gearAngle = 360 / e.gearNum;
    e.finalAngle = 0;
    e.effectFlag = 0;
    e.audioID = 0;
    e.decAngle = 0;
    e._turntableCount = 0;
    e._turntablePlayCount = 0;
    e.luckBoxCount = 4;
    e._updateProgress = false;
    e._progress = 0;
    e.defaultProgress = 1e-8;
    e.rewardCallFunc = null;
    e.gearInfo = [200, 100, 300, 400, 800, 500, 1000, 4000];
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "turntableCount", {
    get: function () {
      return this._turntableCount;
    },
    set: function (t) {
      this._turntableCount = t;
      c.default.setItem("turntable_times", new Date().toDateString());
      c.default.setItem("turntable_counts", this._turntableCount);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "turntablePlayCount", {
    get: function () {
      return this._turntablePlayCount;
    },
    set: function (t) {
      var e = this;
      if (this.luckBoxCount - t == 0) {
        this.luckBox.node.active = true;
        t = 0;
        this.countBar.progress = this.defaultProgress;
        this.luckBox.setAnimation(1, "dakai", false);
        this.scheduleOnce(function () {
          s.utils.SendEvent("转盘抽奖获取累计4次大奖！");
          e.showMsg(e.gearInfo[7]);
          if (e.rewardCallFunc) {
            var t = new r.YZ_Reward();
            t.rewardValue = e.gearInfo[7];
            e.rewardCallFunc(t);
          }
        }, 0.6);
        this.scheduleOnce(function () {
          e.luckBox.setAnimation(1, "kd", false);
        }, 2);
        this.scheduleOnce(function () {
          e.luckBox.node.runAction(cc.sequence(cc.scaleTo(0.2, 0.8), cc.callFunc(function () {
            e.luckBox.node.active = false;
            e.luckBox.node.scale = 2;
          })));
        }, 4);
      }
      this._turntablePlayCount = t;
      c.default.setItem("turntablePlayCount", this._turntablePlayCount);
      this._progress = t / this.luckBoxCount;
      this.turnCountLbl.string = this.luckBoxCount - t + "";
      this.turnCountLbl.node.runAction(cc.sequence(cc.scaleTo(0.3, 1.8), cc.scaleTo(0.3, 1)));
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.init = function (t, e, i, o) {
    var n = this;
    this.rewardCallFunc = e;
    if (i.length > 0) {
      this.gearInfo = i;
    }
    if (o) {
      d.default.showLog("配置为服务器的奖励图片：", o);
      l.default.LoadRes(o, function (t, e) {
        if (!t && cc.isValid(n) && n.greaSprite) {
          n.greaSprite.spriteFrame = new cc.SpriteFrame(e);
        }
      });
    }
  };
  e.prototype.onLoad = function () {
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    this.wheelSp.node.rotation = this.defaultAngle;
    s.utils.SendEvent("转盘抽奖-显示成功！");
    this.initCount();
    if (this.turntableCount <= 0) {
      this.normalBtn.active = false;
      this.videoBtn.active = true;
      this.normalCloseBtn.active = true;
      s.utils.showScaleAction(this.videoBtn, null, false, false);
    } else {
      this.normalCloseBtn.active = false;
      s.utils.showScaleAction(this.normalBtn, null, false, false);
    }
    s.utils.showSkipBtn(this.closeBtn, true);
    this.rewardCallFunc = s.utils.rewardCallFunc;
    if (cc.winSize.height < cc.winSize.width) {
      s.utils.adManager.HideBanner(r.BannerLocation.Game);
    } else {
      s.utils.adManager.ShowBanner(r.BannerLocation.Game);
    }
  };
  e.prototype.startTurnTable = function () {
    var t = this;
    if (this.wheelState === 0) {
      if (this.turntableCount <= 0) {
        if (this.checked.active || this.spinBtn.active) {
          return void s.utils.adManager.ShowVideo(function (e) {
            if (e) {
              t.turntableCount = 1;
              t.startTurnTable();
              s.utils.SendEvent("转盘抽奖获取奖励-成功！");
            } else {
              s.utils.showMsg("观看完整视频可以获取一次抽奖机会！");
              s.utils.SendEvent("转盘抽奖视频播放-失败！");
              t.onClose();
            }
          });
        } else {
          return void this.onClose();
        }
      }
      this.turntableCount = 0;
      this.targetID = this.getTargetId();
      this.decAngle = 720;
      this.wheelState = 1;
      this.curSpeed = 0;
      this.spinTime = 0;
    }
  };
  e.prototype.onCheck = function () {
    this.checked.active = !this.checked.active;
    this.spritePass.active = !this.checked.active;
    this.spriteDouble.active = this.checked.active;
    this.videoIcon.active = this.checked.active;
  };
  e.prototype.onClose = function () {
    var t = this;
    this.panel.runAction(cc.sequence(cc.scaleTo(0.3, 0).easing(cc.easeBackIn()), cc.callFunc(function () {
      t.node.destroy();
    })));
  };
  e.prototype.onEnable = function () {
    this.panel.scale = 0;
    var t;
    t = cc.winSize.height < cc.winSize.width ? 0.6 : cc.winSize.width / 1080;
    this.panel.runAction(cc.scaleTo(0.3, t).easing(cc.easeBackOut()));
  };
  e.prototype.onDestroy = function () {
    if (s.utils.turnTablePanelCloseFunc) {
      s.utils.turnTablePanelCloseFunc();
      s.utils.turnTablePanelCloseFunc = null;
    } else {
      if (s.utils.rewardCloseFunc) {
        s.utils.rewardCloseFunc();
      }
      s.utils.rewardCloseFunc = null;
    }
    s.utils.adManager.HideBanner(r.BannerLocation.Game);
  };
  e.prototype.checkBtnSpriteFrame = function () {
    if (this.turntableCount <= 0) {
      this.normalBtn.active = false;
      this.videoBtn.active = true;
      this.normalCloseBtn.active = true;
      s.utils.showScaleAction(this.videoBtn, null, false, false);
    } else {
      this.normalCloseBtn.active = false;
    }
  };
  e.prototype.initCount = function () {
    var t = c.default.getItem("turntable_counts");
    if (c.default.getItem("turntable_times") != new Date().toDateString()) {
      this.turntableCount = 1;
    } else {
      this._turntableCount = t;
    }
    this.countBar.progress = this.defaultProgress;
    this.turntablePlayCount = c.default.getItem("turntablePlayCount") ? c.default.getItem("turntablePlayCount") : 0;
    this.countBar.progress = this.turntablePlayCount / this.luckBoxCount;
    d.default.showLog("当前剩余抽奖次数：", this.turntableCount);
  };
  e.prototype.test = function () {
    if (this.wheelState === 0) {
      this.targetID = this.getTargetId();
      cc.log("结果：", this.targetID);
      this.decAngle = 720;
      this.wheelState = 1;
      this.curSpeed = 0;
      this.spinTime = 0;
    }
  };
  e.prototype.getTargetId = function () {
    var t = Math.random();
    Math.random();
    var e = 0;
    if (t < 0.01) {
      e = 1;
    } else if (t < 0.04) {
      e = 0.9;
    } else if (t < 0.1) {
      e = 0.5;
    } else if (t < 0.2) {
      e = 0.7;
    } else if (t < 1) {
      e = 0.1 * Math.floor(4 * Math.random());
    }
    return Math.floor(8 * e);
  };
  e.prototype.showMsg = function (t) {
    var e = cc.instantiate(this.resultMsg);
    cc.find("kuang/goldLbl", e).getComponent(cc.Label).string = "" + t;
    e.active = true;
    e.scale = 0.3;
    this.node.addChild(e);
    e.runAction(cc.scaleTo(0.3, this.panel.scale).easing(cc.easeBackOut()));
    this.scheduleOnce(function () {
      e.destroy();
      e.removeFromParent();
    }, 1.2);
  };
  e.prototype.showRes = function () {
    var t = this;
    this.showMsg(this.gearInfo[this.targetID]);
    this.scheduleOnce(function () {
      t.turntablePlayCount++;
    }, 1);
    if (this.rewardCallFunc) {
      var e = new r.YZ_Reward();
      e.rewardValue = this.gearInfo[this.targetID];
      this.rewardCallFunc(e);
    }
    this.checkBtnSpriteFrame();
  };
  e.prototype.update = function (t) {
    if (this.countBar.progress < this._progress) {
      this.countBar.progress += t;
    }
    if (this.wheelState !== 0) {
      this.effectFlag += this.curSpeed;
      if (this.effectFlag >= this.gearAngle) {
        this.audioID = cc.audioEngine.playEffect(this.effectAudio, false);
        this.effectFlag = 0;
      }
      if (this.wheelState == 1) {
        this.spinTime += t;
        this.wheelSp.node.rotation = this.wheelSp.node.rotation + this.curSpeed;
        if (this.curSpeed <= this.maxSpeed) {
          this.curSpeed += this.acc;
        } else {
          if (this.spinTime < this.duration) {
            return;
          }
          this.finalAngle = 360 - this.targetID * this.gearAngle + this.defaultAngle;
          this.maxSpeed = this.curSpeed;
          if (this.springback) {
            this.finalAngle += this.gearAngle;
          }
          this.wheelSp.node.rotation = this.finalAngle;
          this.wheelState = 2;
        }
      } else if (this.wheelState == 2) {
        var e = this.wheelSp.node.rotation;
        var i = e - this.finalAngle;
        this.curSpeed = this.maxSpeed * ((this.decAngle - i) / this.decAngle) + 0.2;
        this.wheelSp.node.rotation = e + this.curSpeed;
        if (this.decAngle - i <= 0) {
          this.wheelState = 0;
          this.wheelSp.node.rotation = this.finalAngle;
          if (this.springback) {
            var o = cc.rotateBy(0.6, -this.gearAngle);
            var n = cc.sequence(cc.delayTime(0.2), o, cc.callFunc(this.showRes, this));
            this.wheelSp.node.runAction(n);
          } else {
            this.showRes();
          }
        }
      }
    }
  };
  a([f(cc.Node)], e.prototype, "spinBtn", undefined);
  a([f(cc.Sprite)], e.prototype, "wheelSp", undefined);
  a([f(cc.Sprite)], e.prototype, "greaSprite", undefined);
  a([f(cc.SpriteFrame)], e.prototype, "firstSpriteFrame", undefined);
  a([f(cc.SpriteFrame)], e.prototype, "secondSpriteFrame", undefined);
  a([f(cc.SpriteFrame)], e.prototype, "lastSpriteFrame", undefined);
  a([f({
    type: cc.AudioClip
  })], e.prototype, "effectAudio", undefined);
  a([f(cc.Node)], e.prototype, "panel", undefined);
  a([f(cc.Node)], e.prototype, "videoIcon", undefined);
  a([f(cc.Node)], e.prototype, "spriteDouble", undefined);
  a([f(cc.Node)], e.prototype, "spritePass", undefined);
  a([f(cc.Node)], e.prototype, "tirpNode", undefined);
  a([f(cc.Node)], e.prototype, "checked", undefined);
  a([f(cc.Node)], e.prototype, "closeBtn", undefined);
  a([f(cc.Node)], e.prototype, "videoBtn", undefined);
  a([f(cc.Node)], e.prototype, "resultMsg", undefined);
  a([f(cc.Label)], e.prototype, "turnCountLbl", undefined);
  a([f(sp.Skeleton)], e.prototype, "luckBox", undefined);
  a([f(cc.ProgressBar)], e.prototype, "countBar", undefined);
  a([f(cc.Node)], e.prototype, "normalBtn", undefined);
  a([f(cc.Node)], e.prototype, "normalCloseBtn", undefined);
  a([f(cc.Node)], e.prototype, "topCloseBtn", undefined);
  return a([h], e);
}(cc.Component);
exports.default = _;