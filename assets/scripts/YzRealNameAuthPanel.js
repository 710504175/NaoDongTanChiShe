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
var r = require("./YwLogUtils");
var l = cc._decorator;
var c = l.ccclass;
l.property;
var d = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.edit_real_name = null;
    e.edit_id_card = null;
    e.realNameAuthPanel = null;
    e.msgNode = null;
    e.exitPanel = null;
    e.toVerifyPanel = null;
    e.offLinePanel = null;
    e.edit_default_color = null;
    e._isOffLine = false;
    e.realNameAuthLandscapePanel = null;
    e.regName = /^[\u4e00-\u9fa5]{2,4}$/;
    e.regIdNo = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
    e._clickTime = 0;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    var t = 0;
    if (cc.winSize.height < cc.winSize.width) {
      this.realNameAuthPanel = cc.find("Panel/RealNameAuthLandscapePanel", this.node);
      t = cc.winSize.width / 1920 * 0.75;
    } else {
      this.realNameAuthPanel = cc.find("Panel/RealNameAuthPanel", this.node);
      t = cc.winSize.width / 1080;
    }
    this.exitPanel = cc.find("Panel/ExitPanel", this.node);
    this.toVerifyPanel = cc.find("Panel/ToVerifyPanel", this.node);
    this.offLinePanel = cc.find("Panel/OfflinePanel", this.node);
    this.edit_id_card = this.realNameAuthPanel.getChildByName("editIdCard").getComponent(cc.EditBox);
    this.edit_real_name = this.realNameAuthPanel.getChildByName("editRealName").getComponent(cc.EditBox);
    this.msgNode = cc.find("Panel/MsgNode", this.node);
    this.edit_default_color = this.edit_real_name.fontColor;
    if (this.edit_default_color == null) {
      this.edit_default_color = new cc.Color(0, 0, 0, 63);
    }
    cc.find("Panel", this.node).scale = t;
    if (this._isOffLine) {
      this.showOfferLine();
    } else {
      this.realNameAuthPanel.active = true;
    }
  };
  e.prototype.start = function () {};
  e.prototype.onDestroy = function () {
    s.utils.emitRealNameAuthCloseEvent();
  };
  e.prototype.onExitBtnClickListener = function () {
    r.default.showLog("退出游戏！");
    s.utils.GameExit();
  };
  e.prototype.onBackAuthBtnClickListener = function () {
    this.toVerifyPanel.active = false;
    this.exitPanel.active = false;
    this.realNameAuthPanel.active = true;
  };
  e.prototype.showExitPanel = function () {
    this.toVerifyPanel.active = false;
    this.realNameAuthPanel.active = false;
    this.offLinePanel.active = false;
    this.exitPanel.active = true;
  };
  e.prototype.showOfferLine = function () {
    this.toVerifyPanel.active = false;
    this.exitPanel.active = false;
    this.realNameAuthPanel.active = false;
    this.offLinePanel.active = true;
  };
  e.prototype.onPostBtnClickListener = function () {
    var t = this;
    var e = new Date().getTime();
    if ((e - this._clickTime) / 1000 < 2) {
      this.showMsg("请勿频繁提交！");
    } else {
      this._clickTime = e;
      if (!this.regName.test(this.edit_real_name.string)) {
        this.showMsg("真实姓名填写有误!");
        this.edit_real_name.fontColor = cc.Color.RED;
        this.edit_real_name.setFocus();
        return false;
      }
      this.edit_real_name.fontColor = this.edit_default_color;
      if (!this.regIdNo.test(this.edit_id_card.string)) {
        this.edit_id_card.fontColor = cc.Color.RED;
        this.showMsg("身份证号填写有误!");
        this.edit_id_card.setFocus();
        return false;
      }
      this.edit_id_card.fontColor = this.edit_default_color;
      s.utils.realNameAuth(this.edit_id_card.string, this.edit_real_name.string, function (e, i) {
        r.default.showLog("实名认证结束：#result=" + JSON.stringify(i));
        if (e) {
          if (i) {
            var o = JSON.parse(i);
            switch (o.code) {
              case 1:
                t.showMsg(o.msg);
                break;
              case 0:
                if (o.nonage == "0") {
                  s.utils.setRealNameAuthLocalData("2");
                } else {
                  s.utils.setRealNameAuthLocalData("1");
                }
                s.utils._isRealNameAuth = true;
                if (o.msg) {
                  t.showMsg(o.msg);
                }
                t.scheduleOnce(function () {
                  t.node.destroy();
                }, 0.5);
                break;
              case 2:
                s.utils.setRealNameAuthLocalData("2");
                t.showOfferLine();
            }
          } else {
            t.showMsg("请求失败，请重新提交验证！");
          }
        } else {
          t.showMsg("请求失败，请重新提交验证！");
        }
      });
    }
  };
  e.prototype.showMsg = function (t) {
    var e = cc.instantiate(this.msgNode);
    e.getChildByName("msgLabel").getComponent(cc.Label).string = "" + t;
    this.node.addChild(e, cc.macro.MAX_ZINDEX);
    e.active = true;
    e.runAction(cc.sequence(cc.delayTime(0.8), cc.moveBy(0.3, cc.v2(0, 80)), cc.callFunc(function () {
      e.destroy();
    })));
  };
  return a([c], e);
}(cc.Component);
exports.default = d;