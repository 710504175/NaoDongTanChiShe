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
var c = require("./CompatibleTool");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.bg = null;
    e.btnOk = null;
    e.btnCancel = null;
    e.glodNode = null;
    e.glodLabel = null;
    e.sharePanel = null;
    e.RecPanel = null;
    e._panel = null;
    e._gameList = null;
    e._originScale = 1;
    e._gameItems = [];
    e._jumpList = null;
    e._dataDirty = false;
    e._star = null;
    e.gameItemNode = null;
    e.rewardCallFunc = null;
    e.rewardValue = 0;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    s.utils.SendEvent("结算前广告-分享弹窗-展示成功！");
    this.rewardValue = s.utils.rewardValue;
    this.rewardCallFunc = s.utils.rewardCallFunc;
    this.initUi();
    if (cc.winSize.height < cc.winSize.width) {
      s.utils.adManager.HideBanner(r.BannerLocation.Game);
    } else {
      s.utils.adManager.ShowBanner(r.BannerLocation.Game);
    }
    if (l.default.IsOPPO && s.utils.getConfigBoolValue("st_recomment_is_hide_banner")) {
      d.default.showLog("服务器配置显示互推后隐藏banner >>>");
      s.utils.adManager.HideBanner(r.BannerLocation.Game);
      s.utils.adManager.HideBanner(r.BannerLocation.Over);
    }
  };
  e.prototype.initUi = function () {
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    this.bg = this.node.getChildByName("Bg");
    this.sharePanel = this.bg.getChildByName("SharePanel");
    this.RecPanel = this.bg.getChildByName("RecPanel");
    if (l.default.IsOPPO) {
      this.sharePanel.active = false;
      this.RecPanel.active = true;
      this.btnCancel = this.RecPanel.getChildByName("btnCancel");
      this._gameList = this.RecPanel.getChildByName("PageView").getComponent(cc.PageView).content.getChildByName("Panel");
      this.gameItemNode = this._gameList.children[0];
      this._initRecPanel();
      s.utils.showSkipBtn(this.btnCancel);
    } else {
      this.sharePanel.active = true;
      this.RecPanel.active = false;
      this.btnCancel = this.sharePanel.getChildByName("btnCancel");
      this.btnOk = this.sharePanel.getChildByName("btnOk");
      this.glodNode = this.sharePanel.getChildByName("rewardNode");
      this.glodLabel = this.glodNode.getChildByName("goldLbl").getComponent(cc.Label);
      s.utils.showSkipBtn(this.btnCancel);
      this.glodLabel.string = "/" + this.rewardValue;
      if (this.rewardValue == 0) {
        this.glodNode.active = false;
      }
    }
  };
  e.prototype._initRecPanel = function () {
    this._gameList.removeAllChildren();
    this._jumpList = s.utils.getRecommondGameList();
    for (var t = 0; t < this._jumpList.length; t++) {
      var e = this._jumpList[t];
      if (e && e.logo) {
        var i = cc.instantiate(this.gameItemNode);
        var o = i.getComponent("QCrossWidgetItem");
        o._location = r.SubLocation.isMoreGame;
        o.init(e);
        this._gameList.addChild(i);
      }
    }
  };
  e.prototype.onDestroy = function () {
    s.utils.adManager.HideBanner(r.BannerLocation.Game);
    if (s.utils.shareRecordPanelCloseFunc) {
      s.utils.shareRecordPanelCloseFunc();
      s.utils.shareRecordPanelCloseFunc = null;
    } else {
      if (s.utils.rewardCloseFunc) {
        s.utils.rewardCloseFunc();
      }
      s.utils.rewardCloseFunc = null;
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
      if (t.glodNode && t.glodNode.active == 1) {
        t.glodNode.runAction(cc.sequence(cc.moveBy(0.3, c.default.position(0, 50)), cc.moveBy(0.3, c.default.position(0, -50))).repeatForever());
      }
    })));
  };
  e.prototype.onCancelClickListener = function () {
    if (l.default.IsDouyin && s.utils.getConfigBoolValue("cancel_btn_is_share")) {
      d.default.showLog("服务器配置取消按钮也会触发分享！");
      s.utils.share(this.rewardFunc.bind(this));
    } else {
      this.onClose();
    }
  };
  e.prototype.onOkBtnClickListener = function () {
    s.utils.share(this.rewardFunc.bind(this));
  };
  e.prototype.rewardFunc = function (t, e) {
    if (t) {
      s.utils.SendEvent("结算前广告-分享弹窗-分享成功！");
      var i = new r.YZ_Reward();
      i.rewardValue = this.rewardValue;
      s.utils.showMsg("分享成功！奖励：+" + this.rewardValue);
      if (this.rewardCallFunc) {
        this.rewardCallFunc(i);
      }
      this.onClose();
    } else {
      s.utils.SendEvent("结算前广告-分享弹窗-分享失败！");
      s.utils.showMsg(e || "分享失败！");
      this.onClose();
    }
  };
  e.prototype.initData = function () {};
  return a([h], e);
}(cc.Component);
exports.default = f;