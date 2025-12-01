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
var r = require("./PlatUtils");
var l = require("./YZ_Constant");
var c = require("./CompatibleTool");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.data = null;
    e.icon = null;
    e.labelName = null;
    e.labelShadow = null;
    e._dataDirty = false;
    e._redPoint = null;
    e._location = null;
    e.mask = null;
    e._subNameLength = 4;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this.mask = this.node.getChildByName("Mask");
    this.icon = this.mask.getChildByName("Icon").getComponent(cc.Sprite);
    this.labelName = this.node.getChildByName("Label").getComponent(cc.Label);
    this.labelShadow = this.node.getChildByName("LabelShadow").getComponent(cc.Label);
    if (!(!this._location || this._location != l.SubLocation.isYzBanner && this._location != l.SubLocation.isScrollbar && this._location != l.SubLocation.isMoreGame && this._location != l.SubLocation.isBoxInsertAd && this._location != l.SubLocation.isBeforGameOverAd)) {
      this._redPoint = this.mask.getChildByName("redpoint");
      if (this.data && this.data.red && this.data.red != "0") {
        if (this.data.red == "1") {
          this._redPoint.getComponent("YZ_ActionScale").isRunAction = false;
        }
      } else if (this._redPoint) {
        this._redPoint.destroy();
      }
    }
  };
  e.prototype.init = function (t, e) {
    this.data = t;
    this._dataDirty = true;
    this._location = e;
    if ([l.SubLocation.isBoxInsertAd, l.SubLocation.isBeforGameOverAd, l.SubLocation.isVerticalPanel].indexOf(this._location) > -1) {
      this._subNameLength = 6;
    } else if (this._location == l.SubLocation.isMoreGame) {
      this._subNameLength = 8;
    }
  };
  e.prototype.update = function () {
    if (this._dataDirty) {
      this._dataDirty = false;
      this.updateItem();
    }
  };
  e.prototype.onEnable = function () {
    var t = this;
    if (this.data) {
      this.node.on(cc.Node.EventType.TOUCH_END, function () {
        if (r.default.IsDouyin) {
          s.utils.Tool_Douyin.showMoreGamesModal();
        } else {
          t._postClickData(t.data.appid);
          if (t.data.is_jump && t.data.is_jump == 1 && t.data.appid) {
            d.default.showLog("直接跳转!", t.data.appid);
            s.utils.navigateToMiniGame(t.data, function (e) {
              if (e && t.data && t.data.appid) {
                t._postData(t.data.appid);
              }
            });
          } else if (t.data.is_jump && t.data.is_jump == 0 && t.data.qr_code) {
            if (r.default.IsWechat) {
              d.default.showLog("二维码跳转!", t.data.qr_code);
              s.utils.wechatTool.previewImage(t.data.qr_code);
              if (t.data && t.data.appid) {
                t._postData(t.data.appid);
              }
            } else {
              d.default.showLog("不支持二维码跳转!");
            }
          } else {
            d.default.showLog("没有is_jump直接跳转!", t.data.appid);
            if (t.data.appid) {
              s.utils.navigateToMiniGame(t.data, function (e) {
                if (e && t.data.appid) {
                  t._postData(t.data.appid);
                }
              });
            }
          }
        }
      }, this);
    }
  };
  e.prototype.onDisable = function () {
    this.node.targetOff(this);
  };
  e.prototype.updateItem = function () {
    var t = this;
    if (this.data) {
      if (this.data.name) {
        var e = this.data.name;
        if (this.data.name.length > this._subNameLength) {
          e = e.slice(0, this._subNameLength);
          e += "...";
        }
        this.labelName.string = e;
        this.labelShadow.string = e;
      }
      if (this.data.icon) {
        c.default.LoadRes(this.data.icon, function (e, i) {
          if (!e && cc.isValid(t) && t.icon && t.icon.spriteFrame) {
            t.icon.spriteFrame = new cc.SpriteFrame(i);
          }
        });
      }
    } else {
      this.mask.active = false;
    }
  };
  e.prototype._postData = function (t) {
    s.utils.postDataByLocation(t, this._location, 1);
  };
  e.prototype._postClickData = function (t) {
    s.utils.postDataByLocation(t, this._location, 0);
  };
  return a([h], e);
}(cc.Component);
exports.default = f;