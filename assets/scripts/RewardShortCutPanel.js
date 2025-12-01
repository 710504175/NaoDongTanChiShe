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
    e.bg = null;
    e.btnOk = null;
    e.btnCancel = null;
    e.glodNode = null;
    e.glodLabel = null;
    e.rewardCallFunc = null;
    e.rewardValue = 0;
    e._showBanner = false;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    s.utils.SendEvent("结算前广告-创建快捷桌面-展示成功！");
    var t = false;
    if (l.default.IsOPPO) {
      t = s.utils.oppoTool._shortcutCreated;
    } else if (l.default.IsVIVO) {
      t = s.utils.Tool_Vivo._shortcutCreated;
    }
    if (t) {
      c.default.showLog("已经存在桌面快捷方式，当前窗口直接销毁！");
      s.utils.SendEvent("结算前广告-创建快捷桌面-已经存在桌面快捷方式！");
      return void this.node.destroy();
    } else if (s.utils.ServerConfig.auto_desktop != null && s.utils.ServerConfig.auto_desktop === 0) {
      c.default.showLog("服务器配置直接创建桌面，不显示弹窗，当前窗口直接销毁！");
      s.utils.SendEvent("结算前广告-创建快捷桌面-服务器配置直接创建桌面，不显示弹窗！");
      if (s.utils.cur_tool && s.utils.cur_tool.createShortcut) {
        s.utils.cur_tool.createShortcut(function () {
          s.utils.SendEvent("结算前广告-直接创建快捷桌面-创建成功！");
        });
      }
      return void this.node.destroy();
    } else {
      this.rewardValue = s.utils.rewardValue;
      this.rewardCallFunc = s.utils.rewardCallFunc;
      this.initUi();
      this.initListener();
      return void (cc.winSize.height < cc.winSize.width ? s.utils.adManager.HideBanner(r.BannerLocation.Game) : (this._showBanner = true, s.utils.adManager.ShowBanner(r.BannerLocation.Game)));
    }
  };
  e.prototype.initUi = function () {
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    this.bg = this.node.getChildByName("Panel").children[0];
    this.btnCancel = this.bg.getChildByName("btnClose");
    this.btnOk = this.bg.getChildByName("btnOk");
    this.glodNode = this.bg.getChildByName("rewardLabel");
    this.glodLabel = this.glodNode.getComponent(cc.Label);
    this.glodLabel.string = "奖励+" + this.rewardValue;
    if (this.rewardValue == 0) {
      this.glodNode.active = false;
    }
    s.utils.showSkipBtn(this.btnCancel);
  };
  e.prototype.onDestroy = function () {
    if (this._showBanner) {
      s.utils.adManager.HideBanner(r.BannerLocation.Game);
    }
    if (s.utils.rewardShortCutPanelCloseFunc) {
      s.utils.rewardShortCutPanelCloseFunc();
      s.utils.rewardShortCutPanelCloseFunc = null;
    } else {
      if (s.utils.rewardCloseFunc) {
        s.utils.rewardCloseFunc();
      }
      s.utils.rewardCloseFunc = null;
    }
    if (s.utils.cur_tool && s.utils.cur_tool.checkHasShortCut) {
      s.utils.cur_tool.checkHasShortCut();
    }
  };
  e.prototype.onClose = function () {
    var t = this;
    this.bg.runAction(cc.sequence(cc.scaleTo(0.3, 0).easing(cc.easeBackIn()), cc.callFunc(function () {
      t.node.destroy();
    })));
  };
  e.prototype.onEnable = function () {
    var t = this;
    this.bg.scale = 0;
    var e;
    e = cc.winSize.height < cc.winSize.width ? cc.winSize.width / 1920 * 0.6 : cc.winSize.width / 1080;
    this.bg.runAction(cc.sequence(cc.scaleTo(0.3, e).easing(cc.easeBackOut()), cc.callFunc(function () {
      t.btnOk.runAction(cc.sequence(cc.scaleTo(0.5, 1.15), cc.scaleTo(0.5, 1)).repeatForever());
    })));
  };
  e.prototype.onCreateShortCut = function () {
    var t = this;
    if (l.default.IsOPPO) {
      s.utils.oppoTool.createShortcut(function (e) {
        s.utils.SendEvent("结算前广告-创建快捷桌面-创建成功！");
        t.rewardFunc(e);
      });
    } else if (l.default.IsVIVO) {
      s.utils.Tool_Vivo.createShortcut(function (e) {
        s.utils.SendEvent("结算前广告-创建快捷桌面-创建成功！");
        t.rewardFunc(e);
      });
    }
  };
  e.prototype.initListener = function () {};
  e.prototype.rewardFunc = function (t) {
    if (t) {
      var e = new r.YZ_Reward();
      e.rewardValue = this.rewardValue;
      s.utils.showMsg("添加成功！奖励：+" + this.rewardValue);
      if (this.rewardCallFunc) {
        this.rewardCallFunc(e);
      }
      this.onClose();
    } else {
      s.utils.showMsg("添加失败！");
      this.onClose();
    }
  };
  e.prototype.initData = function () {};
  return a([u], e);
}(cc.Component);
exports.default = h;