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
var l = require("./CompatibleTool");
var c = require("./YwLogUtils");
var d = cc._decorator;
var u = d.ccclass;
d.property;
var h = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.data = null;
    e.itemSprite = null;
    e._dataDirty = false;
    e.lastPostTime = 0;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this.itemSprite = this.node.getComponent(cc.Sprite);
  };
  e.prototype.initUi = function () {};
  e.prototype.initListener = function () {};
  e.prototype.initData = function (t) {
    c.default.showLog("#slideData=", t);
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
    var t = this;
    this.node.on(cc.Node.EventType.TOUCH_END, function () {
      t._postData(t.data.app_id);
      if (t.data.app_id && s.utils.wechatTool.checkAppId(t.data.app_id)) {
        c.default.showLog("直接跳转!", t.data.app_id);
        wx.navigateToMiniProgram({
          appId: t.data.app_id,
          path: t.data.app_path ? t.data.app_path : "",
          success: function () {},
          fail: function (t) {
            c.default.showLog("跳转失败!  res=" + JSON.stringify(t));
          }
        });
      } else if (t.data.qr_code) {
        if (r.default.IsWechat) {
          c.default.showLog("二维码跳转!", t.data.qr_code);
          s.utils.wechatTool.previewImage(t.data.qr_code);
        } else {
          c.default.showLog("不支持二维码跳转!");
        }
      }
    }, this);
  };
  e.prototype.onDisable = function () {
    this.node.targetOff(this);
  };
  e.prototype.updateItem = function () {
    var t = this;
    if (this.data && this.data.banner) {
      l.default.LoadRes(this.data.banner, function (e, i) {
        c.default.showLog(e, "err");
        if (!e && cc.isValid(t) && t.itemSprite) {
          c.default.showLog(t.node.active, "node <<<");
          t.itemSprite.spriteFrame = new cc.SpriteFrame(i);
        }
      });
    }
  };
  e.prototype._postData = function (t) {
    var e = "https://apps.youlesp.com/gbs?m=rclickV2&app_id=" + t + "&game_id=" + s.utils.config.wechatconfig.appID;
    c.default.showLog("上报数据, url=", e);
    s.utils.commomHttpRequest(e, function (t) {
      if (t) {
        c.default.showLog("数据上报成功！");
      } else {
        c.default.showLog("数据上报失败！");
      }
    });
  };
  return a([u], e);
}(cc.Component);
exports.default = h;