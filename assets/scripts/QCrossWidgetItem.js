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
    e._sprite = null;
    e._dataDirty = false;
    e._isReward = false;
    e._location = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this._sprite = this.node.getComponent(cc.Sprite);
  };
  e.prototype.init = function (t) {
    this.data = t;
    this._dataDirty = true;
  };
  e.prototype.update = function () {
    if (this._dataDirty) {
      this._dataDirty = false;
      this.updateItem();
    }
  };
  e.prototype.onEnable = function () {
    this.node.on(cc.Node.EventType.TOUCH_END, this._onItemClickHandler, this);
  };
  e.prototype.onDisable = function () {
    this.node.targetOff(this);
  };
  e.prototype._onItemClickHandler = function () {
    var t = this;
    console.log("_onItemClickHandler");
    if (r.default.IsDouyin) {
      s.utils.Tool_Douyin.showMoreGamesModal();
    } else {
      if (this.data && this.data.appid) {
        this._postClickData(this.data.appid);
      }
      if (this._location != l.SubLocation.isReward) {
        if (this.data.is_jump && this.data.is_jump == 1 && this.data.appid) {
          d.default.showLog("直接跳转!", this.data.appid);
          s.utils.navigateToMiniGame(this.data, function (e) {
            if (e && t.data && t.data.appid) {
              t._postData(t.data.appid);
            }
          });
        } else if (this.data.is_jump && this.data.is_jump == 0 && this.data.qr_code) {
          if (r.default.IsWechat) {
            d.default.showLog("二维码跳转!", this.data.qr_code);
            s.utils.wechatTool.previewImage(this.data.qr_code);
          } else {
            d.default.showLog("不支持二维码跳转!");
          }
        } else {
          d.default.showLog("没有is_jump直接跳转!", this.data.appid);
          if (this.data.appid) {
            s.utils.navigateToMiniGame(this.data, function (e) {
              if (e && t.data.appid) {
                t._postData(t.data.appid);
              }
            });
          }
        }
      } else {
        s.utils.navigateToMiniGame(this.data, function (e) {
          if (e) {
            if (t.data && t.data.appid) {
              t._postData(t.data.appid);
            }
            d.default.showLog("激励插屏跳转成功！下发奖励！");
            if (s.utils.adManager.videoCallBack) {
              s.utils.adManager.videoCallBack(e);
            }
            s.utils.adManager.videoCallBack = null;
          } else {
            d.default.showLog("激励插屏跳转失败！");
            if (s.utils.adManager.videoCallBack) {
              s.utils.adManager.videoCallBack(false, "获取试玩奖励失败！");
            }
          }
          s.utils.adManager.videoCallBack = null;
          s.utils.adManager.hideRewardInsert();
        });
      }
    }
  };
  e.prototype.updateItem = function () {
    var t = this;
    if (this.data && this.data.logo) {
      var e = cc.loader.getRes(this.data.logo);
      if (e) {
        if (cc.isValid(this) && this._sprite) {
          var i = this.node.getContentSize();
          this._sprite.spriteFrame = new cc.SpriteFrame(e);
          this.node.setContentSize(i);
        }
      } else {
        c.default.LoadRes(this.data.logo, function (e, i) {
          if (!e && cc.isValid(t) && t._sprite) {
            var o = t.node.getContentSize();
            t._sprite.spriteFrame = new cc.SpriteFrame(i);
            t.node.setContentSize(o);
          }
        });
      }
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