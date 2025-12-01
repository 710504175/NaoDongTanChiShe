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
var s = require("./CompatibleTool");
var r = require("./PlatUtils");
var l = require("./Utils");
var c = require("./YZ_Constant");
var d = require("./YZ_LocalStorage");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._userPrivacyInfo = null;
    e._checkExit = null;
    e._mainPanel = null;
    e._userPrivacyDesc = null;
    e.showDesc = false;
    e.ratio = 1;
    e.imgCount = 7;
    e.scale = 1.5;
    e.imgPath = "http://xcx.youletd.com/file/privacy/kyx/privacyImg/";
    e.userAgreementDescPanel = null;
    e.companyInfoNode = null;
    e.subject = "深圳市优智信息技术有限公司";
    e.is_btn_jump_desc = false;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    if (r.default.IsWechat || r.default.IsQQ || r.default.IsDouyin || r.default.IsBaidu) {
      this.imgPath = "https://xcx.youletd.com/file/privacy/kyx/privacyImg/";
    }
    this._userPrivacyInfo = cc.find("PrivacyDesc", this.node);
    this._checkExit = cc.find("CheckPanel", this.node);
    this._mainPanel = cc.find("Panel", this.node);
    this.userAgreementDescPanel = cc.find("UserAgreementDesc", this.node);
    if (this.showDesc && !r.default.IsQQ) {
      this._mainPanel.active = false;
      this._checkExit.active = false;
      this.userAgreementDescPanel.active = false;
      this._userPrivacyInfo.getComponent(cc.ScrollView).content.getChildByName("choiseNode").active = false;
      this.showDescPanel();
    }
    if (cc.winSize.height < cc.winSize.width) {
      this.ratio = cc.winSize.width / 1920 * 0.75;
      this.imgCount = 5;
      this.imgPath += "h_";
      this.scale = 1.4;
    } else {
      this.ratio = cc.winSize.width / 1080;
      this.imgPath += "p_";
    }
    this._mainPanel.scale = this.ratio;
    this._checkExit.scale = this.ratio;
    this._userPrivacyInfo.getComponent(cc.ScrollView).content.getChildByName("choiseNode").scale = this.ratio;
    this._userPrivacyInfo.getChildByName("view").getChildByName("closeImg").scale = this.ratio;
    this._userPrivacyInfo.getChildByName("view").getChildByName("LaodingLabel").scale = this.ratio;
    this.companyInfoNode = this._userPrivacyInfo.getComponent(cc.ScrollView).content.getChildByName("ContactInfo");
    this.subject = "深圳市优智信息技术有限公司";
    var t = "联系邮箱：youzhixx@163.com";
    if (l.utils.ServerConfig.company) {
      this.subject = l.utils.ServerConfig.company.subject;
      t = l.utils.ServerConfig.company.contact;
    }
    this.companyInfoNode.getChildByName("subject").getComponent(cc.Label).string = this.subject;
    this.companyInfoNode.getChildByName("contact").getComponent(cc.Label).string = t;
    if (r.default.IsQQ || r.default.IsTest) {
      cc.find("userAgeBtn", this._mainPanel).active = true;
    }
  };
  e.prototype.onOKClickListener = function () {
    d.default.setItem(c.default.YZ_GAME_YSXY, "isOK");
    this.node.destroy();
    l.utils.emitPrivacyCloseEvent();
  };
  e.prototype.onCloseClickListener = function () {
    if (r.default.IsHuaWei) {
      l.utils.GameExit();
    } else if (this._checkExit.active && (r.default.IsQQ || r.default.IsOPPO || r.default.IsXiaoMi)) {
      l.utils.GameExit();
    } else {
      this._checkExit.active = !this._checkExit.active;
      this._mainPanel.active = !this._mainPanel.active;
    }
  };
  e.prototype.showUserAgreementDescPanel = function () {
    var t = this;
    this.userAgreementDescPanel.active = true;
    this._checkExit.active = false;
    this._mainPanel.active = false;
    for (var e = cc.find("view/content", this.userAgreementDescPanel), i = function (i) {
        o.scheduleOnce(function () {
          var o = cc.find("content_txt_" + (i + 1), e).getComponent(cc.Label);
          if (i == 0) {
            o.string = o.string.replace("subject", t.subject);
          }
          o.node.active = true;
        }, 2 * i);
        if (i == 2) {
          cc.find("view/LaodingLabel", o.userAgreementDescPanel).active = false;
        }
      }, o = this, n = 0; n < 3; n++) {
      i(n);
    }
  };
  e.prototype.onUserAgreementDescShowBtnClick = function () {
    this.showUserAgreementDescPanel();
  };
  e.prototype.onUserAgreementDescHideBtnClick = function () {
    this.userAgreementDescPanel.active = false;
    this._checkExit.active = false;
    this._mainPanel.active = true;
  };
  e.prototype.onClosePrivacyDesc = function () {
    if (this.showDesc) {
      this.node.destroy();
    } else {
      this._userPrivacyInfo.active = false;
      for (var t = this._userPrivacyInfo.getComponent(cc.ScrollView).content.children, e = 0; e < t.length; e++) {
        t[e].active = false;
      }
    }
  };
  e.prototype.onJumpDescBtnClickListner = function () {
    this.is_btn_jump_desc = true;
    this.showDescPanel();
  };
  e.prototype.showDescPanel = function () {
    var t = this;
    this._userPrivacyInfo.active = true;
    this._userPrivacyInfo.getChildByName("view").getChildByName("LaodingLabel").active = true;
    this.scheduleOnce(function () {
      new cc.Node().addComponent(cc.Sprite);
      for (var e = function (e) {
          var i = new cc.Node();
          i.addComponent(cc.Sprite);
          t._userPrivacyInfo.getComponent(cc.ScrollView).content.addChild(i);
          s.default.LoadRes(t.imgPath + e + ".png", function (o, n) {
            if (!o && cc.isValid(t)) {
              i.getComponent(cc.Sprite).spriteFrame = new cc.SpriteFrame(n);
              i.height *= t.scale * t.ratio;
              i.width *= t.scale * t.ratio;
              if (e >= 1) {
                t._userPrivacyInfo.getChildByName("view").getChildByName("LaodingLabel").active = false;
              }
              if (e >= t.imgCount) {
                t.companyInfoNode.zIndex = t.imgCount;
                t.companyInfoNode.active = true;
                if (t.is_btn_jump_desc) {
                  t._userPrivacyInfo.getComponent(cc.ScrollView).content.getChildByName("choiseNode").zIndex = t.imgCount + 1;
                  t._userPrivacyInfo.getComponent(cc.ScrollView).content.getChildByName("choiseNode").active = true;
                }
              }
            } else {
              l.utils.showMsg("隐私协议加载失败，请关闭窗口重新打开");
            }
          });
        }, i = 1; i <= t.imgCount; i++) {
        e(i);
      }
    }, 0.5);
  };
  return a([h], e);
}(cc.Component);
exports.default = f;