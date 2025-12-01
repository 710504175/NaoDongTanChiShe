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
var l = require("./AldUtils");
var c = require("./PlatUtils");
var d = require("./YZ_LocalStorage");
var u = cc._decorator;
var h = u.ccclass;
var f = u.property;
var _ = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.checked = null;
    e.doubleBtn = null;
    e.tripleVideoBtn = null;
    e.tripleBtn = null;
    e.goldLabel = null;
    e.tirpNode = null;
    e.light = null;
    e.panel = null;
    e.closeBtn = null;
    e.rewardCallFunc = null;
    e.rewardValue = 0;
    e._boxGetRewardCount = 0;
    e._multiple = 1;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "boxGetRewardCount", {
    get: function () {
      return this._boxGetRewardCount;
    },
    set: function (t) {
      this._boxGetRewardCount = t;
      d.default.setItem(r.default.ST_GET_BOX_REWARD_COUNT, t + "");
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.onLoad = function () {
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    this.rewardCallFunc = s.utils.rewardCallFunc;
    this.rewardValue = s.utils.rewardValue;
    if (cc.winSize.height < cc.winSize.width) {
      s.utils.adManager.HideBanner(r.BannerLocation.Game);
    } else {
      s.utils.adManager.ShowBanner(r.BannerLocation.Game);
    }
    this.panel.scale = 0;
    this._boxGetRewardCount = d.default.getItem(r.default.ST_GET_BOX_REWARD_COUNT) || 0;
    l.default.SendEvent("奖励宝箱显示成功！");
    this.goldLabel.string = "/" + this.rewardValue.toString();
  };
  e.prototype.onEnable = function () {
    var t = this;
    s.utils.showSkipBtn(this.closeBtn, true);
    var e;
    e = cc.winSize.height < cc.winSize.width ? cc.winSize.width / 1920 * 0.6 : cc.winSize.width / 1080;
    if (c.default.IsTest) {
      s.utils.ServerConfig.reward_box_change_count = 5;
    }
    this.panel.runAction(cc.sequence(cc.scaleTo(0.3, e).easing(cc.easeBackOut()), cc.callFunc(function () {
      var e = s.utils.ServerConfig.reward_box_change_count ? parseInt(s.utils.ServerConfig.reward_box_change_count) : 0;
      if (s.utils.ServerConfig.reward_box_change_count != null && t.boxGetRewardCount >= e) {
        t.tripleVideoBtn.active = true;
        t.tripleBtn.active = false;
        s.utils.showScaleAction(t.tripleVideoBtn, t.doubleBtn, true, true);
      } else {
        t.tripleVideoBtn.active = false;
        s.utils.showScaleAction(t.tripleBtn, null, false, true);
      }
      t.light.runAction(cc.rotateBy(3, 360).repeatForever());
    })));
  };
  e.prototype.onDestroy = function () {
    s.utils.adManager.HideBanner(r.BannerLocation.Game);
    if (s.utils.rewardBoxPanelCloseFunc) {
      s.utils.rewardBoxPanelCloseFunc();
      s.utils.rewardBoxPanelCloseFunc = null;
    } else {
      if (s.utils.rewardCloseFunc) {
        s.utils.rewardCloseFunc();
      }
      s.utils.rewardCloseFunc = null;
    }
  };
  e.prototype.onClose = function () {
    var t = this;
    this.panel.runAction(cc.sequence(cc.scaleTo(0.3, 0).easing(cc.easeBackIn()), cc.callFunc(function () {
      t.node.destroy();
    })));
  };
  e.prototype.onPlayVideo = function () {
    var t = this;
    s.utils.adManager.ShowVideo(function (e, i) {
      if (e) {
        s.utils.showMsg("获得" + t._multiple + "倍奖励! +" + t.rewardValue * t._multiple);
        t.rewardValue = t.rewardValue * t._multiple;
        t.boxGetRewardCount++;
        var o = new r.YZ_Reward();
        o.rewardValue = t.rewardValue;
        if (t.rewardCallFunc) {
          t.rewardCallFunc(o);
        }
        t.onClose();
        l.default.SendEvent("宝箱获取奖励成功！");
      } else {
        s.utils.showMsg(i || "视频广告播放失败！");
        l.default.SendEvent("宝箱视频播放失败！");
      }
    });
  };
  e.prototype.onGetGold = function (t, e) {
    this._multiple = parseInt(e);
    switch (t.target.name) {
      case "BtnTripleVideo":
        l.default.SendEvent("点击宝箱视频获取按钮！");
        this.onPlayVideo();
        break;
      case "BtnDouble":
      case "BtnTriple":
        l.default.SendEvent("点击宝箱普通获取按钮！");
        s.utils.showMsg("获得" + this._multiple + "倍奖励! +" + this.rewardValue * this._multiple);
        this.boxGetRewardCount++;
        if (this.rewardCallFunc) {
          var i = new r.YZ_Reward();
          i.rewardValue = this.rewardValue * this._multiple;
          this.rewardCallFunc(i);
        }
        this.onClose();
    }
  };
  a([f(cc.Node)], e.prototype, "checked", undefined);
  a([f(cc.Node)], e.prototype, "doubleBtn", undefined);
  a([f(cc.Node)], e.prototype, "tripleVideoBtn", undefined);
  a([f(cc.Node)], e.prototype, "tripleBtn", undefined);
  a([f(cc.Label)], e.prototype, "goldLabel", undefined);
  a([f(cc.Node)], e.prototype, "tirpNode", undefined);
  a([f(cc.Node)], e.prototype, "light", undefined);
  a([f(cc.Node)], e.prototype, "panel", undefined);
  a([f(cc.Node)], e.prototype, "closeBtn", undefined);
  return a([h], e);
}(cc.Component);
exports.default = _;