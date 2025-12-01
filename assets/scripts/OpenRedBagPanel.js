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
var l = require("./PlatUtils");
var c = require("./YwLogUtils");
var d = cc._decorator;
var u = d.ccclass;
d.property;
var h = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._panel = null;
    e._moneyLbl = null;
    e._totalMoneyLbl = null;
    e._openPanel = null;
    e._rewardPanel = null;
    e._btnOpen = null;
    e._redBagInfo = null;
    e._btnClose = null;
    e._btnVideoOpen = null;
    e._title = null;
    e._btnDouble = null;
    e._proInfo = null;
    e._money = 0;
    e._canShowVideoOpen = false;
    e._show_type = 1;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    var t = this;
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    if (!l.default.IsNativeAndroid) {
      s.utils.adManager.HideBanner(r.BannerLocation.Home);
    }
    this._panel = this.node.getChildByName("Panel");
    this._openPanel = this._panel.getChildByName("onOpenPanel");
    this._openPanel.setScale(0.5);
    this._openPanel.runAction(cc.scaleTo(0.3, 1));
    this._rewardPanel = this._panel.getChildByName("rewardPanel");
    this._btnOpen = this._openPanel.getChildByName("btnOpen");
    this._btnClose = this._panel.getChildByName("btnClose");
    this._btnVideoOpen = this._btnOpen.getChildByName("btn_openVideo");
    this._title = this._openPanel.getChildByName("title");
    this._totalMoneyLbl = this._rewardPanel.getChildByName("totalMoneyLabel").getComponent(cc.Label);
    this._moneyLbl = this._rewardPanel.getChildByName("moneyLbl").getComponent(cc.Label);
    this._btnDouble = this._rewardPanel.getChildByName("btnDouble");
    setTimeout(function () {
      t._btnOpen.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(0.5, 1.2), cc.scaleTo(0.5, 1))));
    }, 500);
    this._redBagInfo = s.utils.yzRedBagInfo;
    this._proInfo = s.utils.yzRedBagInfo.curProgressInfo;
    var e;
    e = cc.winSize.height < cc.winSize.width ? cc.winSize.width / 1920 * 0.5 : cc.winSize.width / 1080;
    this._panel.scale = e;
    this.init();
  };
  e.prototype.openRedBag = function () {
    var t = this;
    if (!(this._redBagInfo.progress < this._redBagInfo.totalProgress && !this._redBagInfo.isFreeRedBag && this._redBagInfo.freeRedBagCount <= 0)) {
      this._btnClose.opacity = 0;
      this._btnClose.active = true;
      var e = s.utils.ServerConfig.red_bag_close_btn_show_delay ? s.utils.ServerConfig.red_bag_close_btn_show_delay : 0;
      setTimeout(function () {
        c.default.showLog("拆红包关闭按钮延迟显示 " + e + "秒显示！");
        t._btnClose.runAction(cc.fadeIn(0.3));
      }, 1000 * e);
      setTimeout(function () {
        t._btnDouble.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(0.5, 1.2), cc.scaleTo(0.5, 1))));
      }, 500);
      if (this._canShowVideoOpen) {
        s.utils.adManager.ShowVideo(function (e, i) {
          if (e) {
            s.utils.SendEvent("拆红包弹窗-视频拆红包成功！");
            t.scheduleOnce(function () {
              t.showRedBag();
            });
          } else {
            t._btnClose.runAction(cc.fadeIn(0.3));
            s.utils.SendEvent("拆红包弹窗-视频拆红包失败！");
            s.utils.showMsg(i || "视频加载失败！");
          }
        });
      } else {
        this.showRedBag();
      }
    }
  };
  e.prototype.showRedBag = function () {
    var t;
    var e = this;
    var i = this._proInfo;
    cc.log("proInfo ", JSON.stringify(i));
    t = parseFloat((Math.random() * (i.max_money - i.min_money) + i.min_money).toFixed(3));
    cc.log("红包金额：" + t);
    this._money = t;
    this._redBagInfo.balance = parseFloat((this._redBagInfo.balance + t).toFixed(3));
    if (this._redBagInfo.isFreeRedBag && this._show_type == 1) {
      this._redBagInfo.lastOpenFreeRedBagTime = new Date().toDateString();
    }
    if (this._show_type == 2) {
      this._redBagInfo.progress -= this._redBagInfo.totalProgress;
    }
    this._redBagInfo.totalMoney = parseFloat((this._redBagInfo.totalMoney + t).toFixed(3));
    this._moneyLbl.string = "¥" + t + "元";
    this._totalMoneyLbl.string = "累计获得现金" + this._redBagInfo.totalMoney + "元";
    this._rewardPanel.scaleX = 0;
    this._rewardPanel.active = true;
    this._openPanel.runAction(cc.sequence(cc.scaleTo(0.3, 0, 1), cc.callFunc(function () {
      e._openPanel.active = false;
      e._rewardPanel.runAction(cc.sequence(cc.scaleTo(0.3, 1), cc.callFunc(function () {})));
    })));
    if (s.utils.currentLevel > parseInt(this._redBagInfo.lastOpenLevel) && this._show_type == 2) {
      this._redBagInfo.lastOpenLevel = s.utils.currentLevel.toString();
    }
  };
  e.prototype.onBtnDoubleMoney = function (t) {
    var e = this;
    s.utils.SendEvent("拆红包弹窗-点击视频双倍领取");
    s.utils.adManager.ShowVideo(function (i, o) {
      if (i) {
        e._redBagInfo.balance = parseFloat((e._redBagInfo.balance + e._money).toFixed(3));
        e._redBagInfo.totalMoney = parseFloat((e._redBagInfo.totalMoney + e._money).toFixed(3));
        e._totalMoneyLbl.string = "累计获得现金" + e._redBagInfo.totalMoney + "元";
        s.utils.showMsg("领取双倍红包成功！");
        s.utils.SendEvent("拆红包弹窗-视频双倍领取成功");
        t.target.active = false;
      } else {
        s.utils.showMsg(o);
        s.utils.SendEvent("拆红包弹窗-视频双倍领取失败");
      }
    });
  };
  e.prototype.showWithDrawalPanel = function () {
    s.utils.SendEvent("拆红包弹窗-点击提现上报");
    s.utils.showWithdrawalPanel();
  };
  e.prototype.init = function () {
    var t = this;
    s.utils.SendEvent("拆红包弹窗-展示成功！" + this._show_type + " :" + this._redBagInfo.isFreeRedBag);
    this._title.children[0].active = this._show_type == 1 && this._redBagInfo.isFreeRedBag;
    this._title.children[1].active = this._show_type == 2;
    this._title.children[2].active = this._show_type == 3;
    if (this._proInfo.type == 2 && this._show_type == 2) {
      this._canShowVideoOpen = true;
      this._btnVideoOpen.active = true;
    } else {
      this._canShowVideoOpen = false;
      this._btnVideoOpen.active = false;
    }
    if (s.utils.ServerConfig.red_bag_open_view_close_btn_show_delay && s.utils.ServerConfig.red_bag_open_view_close_btn_show_delay > 0) {
      this._btnClose.opacity = 0;
      var e = s.utils.ServerConfig.red_bag_open_view_close_btn_show_delay ? s.utils.ServerConfig.red_bag_open_view_close_btn_show_delay : 0;
      setTimeout(function () {
        c.default.showLog("拆红包关闭按钮延迟显示 " + e + "秒显示！");
        t._btnClose.runAction(cc.fadeIn(0.3));
      }, 1000 * e);
    } else if (this._redBagInfo.progress < this._redBagInfo.totalProgress && !this._redBagInfo.isFreeRedBag && this._redBagInfo.freeRedBagCount <= 0) {
      this._btnOpen.children[0].active = true;
      this._btnOpen.children[1].getComponent(cc.Button).enableAutoGrayEffect = true;
      this._btnClose.opacity = 0;
      var i = s.utils.ServerConfig.red_bag_close_btn_show_delay ? s.utils.ServerConfig.red_bag_close_btn_show_delay : 0;
      setTimeout(function () {
        c.default.showLog("拆红包关闭按钮延迟显示 " + i + "秒显示！");
        t._btnClose.runAction(cc.fadeIn(0.3));
      }, 1000 * i);
    } else {
      this._btnClose.active = false;
    }
    this._totalMoneyLbl.string = "累计获得现金" + this._redBagInfo.totalMoney + "元";
  };
  e.prototype.initData = function (t) {
    this._show_type = t;
  };
  e.prototype.show = function () {
    this.node.active = true;
  };
  e.prototype.hide = function () {
    this.node.active = false;
    if (s.utils.rewardCloseFunc) {
      s.utils.rewardCloseFunc();
    }
    if (s.utils.rewardCloseFunc) {
      s.utils.rewardCloseFunc = null;
    }
  };
  e.prototype.onCloseBtnHandler = function () {
    this.hide();
  };
  return a([u], e);
}(cc.Component);
exports.default = h;