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
var c = require("./CompatibleTool");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._nativeAdTiltle = null;
    e._nativeAdIcon = null;
    e._nativeAdDesc = null;
    e._nativeAdImg = null;
    e._closeBtn = null;
    e._downBtn = null;
    e._noImageView = null;
    e._nativeAd = null;
    e.isShow = false;
    e.showType = 1;
    e.params = null;
    e.content = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    var t = this;
    this.content = this.node.children[0];
    this._noImageView = this.content.getChildByName("NoImageView");
    this._nativeAdTiltle = this._noImageView.getChildByName("title").getComponent(cc.Label);
    this._nativeAdIcon = this._noImageView.getChildByName("icon").getComponent(cc.Sprite);
    this._nativeAdDesc = this._noImageView.getChildByName("desc").getComponent(cc.Label);
    this._nativeAdImg = this.content.getChildByName("image").getComponent(cc.Sprite);
    this._closeBtn = this.content.getChildByName("closeBtn");
    if (this.params) {
      if (this.params.parent) {
        this.node.width = this.node.parent.width;
        this.node.height = this.node.parent.height;
      }
    } else if (r.utils.ServerConfig.st_native_ad_height) {
      this.node.height = r.utils.ServerConfig.st_native_ad_height;
    }
    this.content.active = false;
    cc.game.on(l.default.YZ_NativeAdClick, function () {
      t.reportAdClick();
    }, this);
  };
  e.prototype.onDisable = function () {
    cc.game.targetOff(this);
    this.node.destroy();
  };
  e.prototype.update = function () {
    if (this._nativeAd && !this.isShow) {
      this.isShow = true;
      this.showNativeAd();
    }
  };
  e.prototype.init = function (t) {
    d.default.showLog("初始化单个原生广告>>>");
    this._nativeAd = t;
  };
  e.prototype.showNativeAd = function () {
    var t = this;
    if (r.utils.getConfigBoolValue("st_native_ad_is_hide_banner")) {
      d.default.showLog("服务器配置显示结算原生广告后隐藏banner >>>");
      r.utils.adManager.HideBanner(l.BannerLocation.Game);
    }
    if (r.utils.getConfigBoolValue("st_native_ad_show_rec_banner")) {
      r.utils.showRecBanner();
    }
    var e = this._nativeAd.data;
    var i = e.title;
    var o = e.desc;
    if (i.length > 6) {
      i = i.slice(0, 6);
      i += "...";
    }
    if (o.length > 18) {
      o = o.slice(0, 17);
      o += "...";
    }
    this._nativeAdTiltle.string = i;
    this._nativeAdDesc.string = o;
    if (e.imgUrlList && e.imgUrlList.length > 0) {
      this._noImageView.active = false;
      this._nativeAdImg.node.active = true;
      c.default.LoadRes(e.imgUrlList[0], function (e, i) {
        if (!e && cc.isValid(t) && t._nativeAdImg) {
          t._nativeAdImg.spriteFrame = new cc.SpriteFrame(i);
          t._nativeAdImg.node.active = true;
          t.content.active = true;
        }
      });
    } else if (s.default.IsOPPO && e.iconUrlList && e.iconUrlList.length > 0) {
      this._nativeAdImg.node.active = false;
      this._noImageView.active = true;
      c.default.LoadRes(e.iconUrlList[0], function (e, i) {
        if (!e && cc.isValid(t) && t._nativeAdIcon) {
          t._nativeAdIcon.spriteFrame = new cc.SpriteFrame(i);
          t.content.active = true;
        }
      });
    } else if (s.default.IsVIVO && e.icon) {
      this._nativeAdImg.node.active = false;
      this._noImageView.active = true;
      c.default.LoadRes(e.icon, function (e, i) {
        if (!e && cc.isValid(t) && t._nativeAdIcon) {
          t._nativeAdIcon.spriteFrame = new cc.SpriteFrame(i);
          t.content.active = true;
        }
      });
    }
    this.node.active = true;
    this.reportAdShow();
    if (this.params && this.params.callBack) {
      this.params.callBack();
    }
  };
  e.prototype.onBtnClickHandler = function (t) {
    switch (t.target.name) {
      case "closeBtn":
        this.node.active = false;
        break;
      case "Btn_Download":
        this.reportAdClick();
    }
  };
  e.prototype.reportAdShow = function () {
    d.default.showLog("reportAdShow");
    if (this._nativeAd) {
      this._nativeAd.reportAdShow();
    }
  };
  e.prototype.reportAdClick = function () {
    if (this._nativeAd) {
      this._nativeAd.reportAdClick();
    } else {
      d.default.showLog("广告加载失败！");
    }
  };
  return a([h], e);
}(cc.Component);
exports.default = f;