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
var s = require("./PlatUtils");
var r = require("./Utils");
var l = require("./YZ_Constant");
var c = require("./YZ_LocalStorage");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.title = null;
    e.content = null;
    e.btnClose = null;
    e.btnCancel = null;
    e.btnConfirm = null;
    e.panel = null;
    e.loadingPanel = null;
    e.cancelCallBack = null;
    e.confirmCallBack = null;
    e.closeCallBack = null;
    e.ratio = 0;
    e.titleTxt = "Notify";
    e.cancelTxt = "ClickCancel";
    e.confirmTxt = "ClickSure";
    e.contentTxt = "notify";
    e.notifyType = l.NotifyType.Normal;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    if (cc.winSize.height < cc.winSize.width) {
      this.ratio = cc.winSize.width / 1920 * 0.75;
    } else {
      this.ratio = cc.winSize.width / 1080;
    }
    this.panel = cc.find("Dialog", this.node);
    this.loadingPanel = cc.find("loadingPanel", this.node);
    this.panel.scale = this.ratio - 0.2;
    this.title = cc.find("banner/LabelTitle", this.panel).getComponent(cc.Label);
    this.content = cc.find("BgContent/LabelContent", this.panel).getComponent(cc.Label);
    this.btnCancel = cc.find("ButtonLayout/BtnCancel", this.panel);
    this.btnConfirm = cc.find("ButtonLayout/BtnConfirm", this.panel);
    this.btnClose = cc.find("BtnClose", this.panel);
    if (this.notifyType == l.NotifyType.Normal || this.notifyType == l.NotifyType.PaySuccess) {
      this.btnCancel.active = false;
    } else {
      this.btnCancel.children[0].getComponent(cc.Label).string = this.cancelTxt;
    }
    if (this.notifyType == l.NotifyType.SendPay) {
      this.content.string = this.contentTxt;
      if (s.default.IsNativeAndroid && cc.sys.languageCode.toLowerCase().indexOf("zh") > -1) {
        this.contentTxt = "你确定要花费 $" + (r.utils.getConfigByKey("remove_ad_price") || 1) + " 购买去广告功能吗？";
        this.cancelTxt = "恢复";
        this.confirmTxt = "购买";
        this.titleTxt = "通知";
      } else {
        this.contentTxt = "Are you sure you want to spend $" + (r.utils.getConfigByKey("remove_ad_price") || 1) + " to purchase the function of remove advertising?";
      }
    }
    this.title.string = this.titleTxt;
    this.content.string = this.contentTxt;
    this.btnCancel.children[0].getComponent(cc.Label).string = this.cancelTxt;
    this.btnConfirm.children[0].getComponent(cc.Label).string = this.confirmTxt;
    r.utils.SendEvent("支付去除广告弹窗展示");
  };
  e.prototype.init = function (t) {
    if (t) {
      if ("cancelCallBack" in t) {
        this.cancelCallBack = t.cancelCallBack;
      }
      if ("confirmCallBack" in t) {
        this.confirmCallBack = t.confirmCallBack;
      }
      if ("closeCallBack" in t) {
        this.closeCallBack = t.closeCallBack;
      }
      if ("title" in t) {
        this.titleTxt = t.title;
      }
      if ("content" in t) {
        this.contentTxt = t.content;
      }
      if ("confrimTxt" in t) {
        this.confirmTxt = t.confrimTxt;
      }
      if ("cancelTxt" in t) {
        this.cancelTxt = t.cancelTxt;
      }
      if ("type" in t) {
        this.notifyType = t.type;
      }
    }
  };
  e.prototype.onBtnClickListener = function (t) {
    d.default.showLog("NotifyDialog onBtnClickListener:type=" + this.notifyType + " #btnName=" + t.target.name);
    switch (t.target.name) {
      case "BtnCancel":
        r.utils.SendEvent("支付去除广告弹窗-点击了取消按钮");
        if (this.cancelCallBack) {
          this.cancelCallBack();
        }
        this.closePanel();
        break;
      case "BtnConfirm":
        r.utils.SendEvent("支付去除广告弹窗-点击了支付按钮");
        if (this.notifyType == l.NotifyType.SendPay) {
          this.showLoadingPanel();
        } else if (this.confirmCallBack) {
          this.confirmCallBack();
        }
        break;
      case "BtnClose":
        r.utils.SendEvent("支付去除广告弹窗-点击了关闭按钮");
        this.closePanel();
    }
  };
  e.prototype.showLoadingPanel = function () {
    var t = this;
    cc.director.targetOff(this);
    cc.director.on(l.default.YZ_PAY_MESSAGE, function (e) {
      var i = e.type;
      d.default.showLog("YZ_PAY_MESSAGE  #EventMsg=", i);
      switch (i) {
        case l.default.YZ_PAY_SUCCESS:
          r.utils.SendEvent("支付去除广告弹窗-支付成功");
          d.default.showLog("支付成功：", e.msg);
          t.scheduleOnce(function () {
            if (s.default.IsNativeAndroid && cc.sys.languageCode.toLowerCase().indexOf("zh") > -1) {
              t.content.string = "您已成功购买“去广告”！";
              t.btnConfirm.children[0].getComponent(cc.Label).string = "确定";
            } else {
              t.content.string = "You have successfully purchased \"Remove to Advertising\" ！";
              t.btnConfirm.children[0].getComponent(cc.Label).string = "ok";
            }
            t.btnCancel.active = false;
            t.notifyType = l.NotifyType.Normal;
            t.confirmCallBack = t.closePanel;
            c.default.setItem(l.default.ST_REMOVE_AD, "true");
            r.utils.adManager.HideBanner(0);
            t.showContentPanel();
          }, 1);
          break;
        case l.default.YZ_PAY_FAIL:
          t.content.string = e.msg;
          d.default.showLog("支付失败：", e.msg);
          r.utils.SendEvent("支付去除广告弹窗-支付失败-" + e.msg);
          if (s.default.IsNativeAndroid && cc.sys.languageCode.toLowerCase().indexOf("zh") > -1) {
            t.btnConfirm.children[0].getComponent(cc.Label).string = "重试";
          } else {
            t.btnConfirm.children[0].getComponent(cc.Label).string = "retry";
          }
          t.scheduleOnce(function () {
            t.showContentPanel();
          }, 1);
      }
    }, this);
    this.panel.runAction(cc.sequence(cc.scaleTo(0.2, this.ratio + 0.2), cc.scaleTo(0.2, 0.2), cc.callFunc(function () {
      t.panel.active = false;
      t.loadingPanel.active = true;
      t.loadingPanel.runAction(cc.rotateBy(1, 360).repeatForever());
      r.utils.removeAdByPay();
    })));
    if (s.default.IsTest) {
      this.scheduleOnce(function () {
        cc.director.emit(l.default.YZ_PAY_MESSAGE, {
          type: l.default.YZ_PAY_SUCCESS,
          msg: ""
        });
      }, 10);
    }
  };
  e.prototype.showContentPanel = function () {
    d.default.showLog("显示通知内容面板！");
    this.hideLoadingPanel();
    this.panel.active = true;
    this.panel.runAction(cc.sequence(cc.scaleTo(0.2, this.ratio + 0.2), cc.scaleTo(0.2, this.ratio)));
  };
  e.prototype.closePanel = function () {
    var t = this;
    d.default.showLog("关闭通知弹窗！");
    this.panel.runAction(cc.sequence(cc.scaleTo(0.2, this.ratio + 0.2), cc.scaleTo(0.2, 0.2), cc.callFunc(function () {
      t.node.destroy();
      if (t.closeCallBack) {
        t.closeCallBack();
      }
    })));
  };
  e.prototype.hideLoadingPanel = function () {
    d.default.showLog("隐藏loading面板");
    this.loadingPanel.active = false;
    this.loadingPanel.stopAllActions();
  };
  e.prototype.onEnable = function () {
    this.showContentPanel();
  };
  return a([h], e);
}(cc.Component);
exports.default = f;