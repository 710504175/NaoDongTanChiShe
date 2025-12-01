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
var c = require("./YwLogUtils");
var d = cc._decorator;
var u = d.ccclass;
d.property;
var h = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._panel = null;
    e._sourceLable = null;
    e._titleLabel = null;
    e._desLabel = null;
    e._icon = null;
    e._btnLabel = null;
    e._img = null;
    e._timeLabel = null;
    e._nativeAd = null;
    e._data = null;
    e._dataDirty = false;
    e._btnDownLoad = null;
    e.ratio = 1;
    e.canSkip = true;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "ServerConfig", {
    get: function () {
      return l.utils.ServerConfig;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.onLoad = function () {
    if (l.utils.otherConfig && l.utils.otherConfig.group) {
      this.node.group = l.utils.otherConfig.group;
    }
    if (cc.winSize.height < cc.winSize.width) {
      this.ratio = cc.winSize.width / 1920 * 0.75;
      this._panel = this.node.getChildByName("LandscapePanel");
    } else {
      this.ratio = cc.winSize.width / 1080;
      this._panel = this.node.getChildByName("PortraitPanel");
    }
    this._panel.active = true;
    var t = l.utils.getConfigBoolValue("native_splash_can_skip");
    this.canSkip = t;
    this._panel.scale = this.ratio;
    this._icon = this._panel.getChildByName("Icon").getComponent(cc.Sprite);
    this._img = this._panel.getChildByName("Img").getComponent(cc.Sprite);
    this._titleLabel = this._panel.getChildByName("TitleLabel").getComponent(cc.Label);
    this._desLabel = this._panel.getChildByName("DesLabel").getComponent(cc.Label);
    this._sourceLable = this._img.node.getChildByName("source").getComponent(cc.Label);
    this._btnDownLoad = this._panel.getChildByName("Btn_Download");
    this._btnLabel = this._btnDownLoad.getComponentInChildren(cc.Label);
    this._timeLabel = this._panel.getChildByName("time").children[0].getComponent(cc.Label);
    if (r.default.IsHuaWei) {
      qg.onShow(this._reportAdShow.bind(this));
    }
    if (l.utils.getConfigBoolValue("native_splash_full_cilck")) {
      this._btnDownLoad.active = true;
    }
  };
  e.prototype.onDestroy = function () {
    if (r.default.IsHuaWei) {
      qg.offShow(this._reportAdShow);
      this._nativeAd.destroy();
      cc.director.emit("SplashViewOff");
    } else {
      this._nativeAd.destroy();
      cc.director.emit("SplashViewOff");
    }
  };
  e.prototype.init = function (t, e) {
    this._nativeAd = t;
    this._data = e;
    this._dataDirty = true;
  };
  e.prototype.update = function () {
    if (r.default.IsHuaWei) {
      if (this._data && this._dataDirty) {
        this._panel.active = true;
        this._dataDirty = false;
        this._updateContent();
      }
      if (!this._data) {
        this._panel.active = false;
      }
    }
  };
  e.prototype._initTemplateSplashView = function (t) {
    var e = this;
    this._panel.active = true;
    this._nativeAd = t;
    this._icon.node.active = false;
    this._img.node.active = false;
    this._titleLabel.node.active = false;
    this._desLabel.node.active = false;
    this._sourceLable.node.active = false;
    this._btnDownLoad.active = false;
    this._panel.getChildByName("Btn_Install").active = false;
    var i = 5;
    var o = setInterval(function () {
      if (--i == 0) {
        e._timeLabel.string = "跳过";
      } else if (-1 == i) {
        clearInterval(o);
        e.node.destroy();
      } else {
        e._timeLabel.string = "点击跳过" + i + "s";
      }
    }, 1000);
  };
  e.prototype._updateContent = function () {
    var t = this;
    if (this._data) {
      this._reportAdShow();
      if (r.default.IsHuaWei) {
        this._data.icon = "";
      }
      c.default.showLog("data:", JSON.stringify(this._data));
      this._titleLabel.string = this._data.title ? this._data.title : "";
      this._desLabel.string = this._data.desc ? this._data.desc : "";
      this._panel.getChildByName("Btn_Install").getComponentInChildren(cc.Label).string = this._data.clickBtnTxt ? this._data.clickBtnTxt : "查看详情";
      if (this._data.imgUrlList && this._data.imgUrlList.length > 0) {
        this._titleLabel.node.active = true;
        this._icon.node.active = false;
        this._img.node.active = true;
        this._desLabel.node.active = true;
        var e = 5;
        var i = setInterval(function () {
          if (--e == 0) {
            t._timeLabel.string = "跳过";
          } else if (-1 == e) {
            clearInterval(i);
            t.node.destroy();
          } else {
            t._timeLabel.string = "点击跳过" + e + "s";
          }
        }, 1000);
        c.default.showLog("有图片，优先显示图片");
        s.default.LoadRes(this._data.imgUrlList[0], function (e, i) {
          c.default.showLog("加载图片信息 ...." + e);
          if (!e && cc.isValid(t) && t._img) {
            t._img.spriteFrame = new cc.SpriteFrame(i);
          }
        });
      } else if (r.default.IsHuaWei && this._data.icon) {
        c.default.showLog("没有图片，显示icon");
        this._titleLabel.node.active = true;
        this._icon.node.active = true;
        this._img.node.active = false;
        this._desLabel.node.active = true;
        s.default.LoadRes(this._data.icon, function (e, i) {
          if (!e && cc.isValid(t) && t._icon) {
            t._icon.spriteFrame = new cc.SpriteFrame(i);
          }
        });
      } else {
        c.default.showLog("什么都没有!!!");
      }
      if (r.default.IsHuaWei) {
        this._sourceLable.string = this._data.source ? this._data.source : "";
      }
    }
  };
  e.prototype.onBtnClickHandler = function (t) {
    switch (t.target.name) {
      case "time":
        if (this.canSkip) {
          this.node.destroy();
        } else if (this._timeLabel.string == "跳过") {
          this.node.destroy();
        }
        break;
      case "Btn_Close":
        this.node.destroy();
        break;
      case "Img":
      case "Icon":
      case "Btn_Install":
      case "Btn_Download":
        this._reportAdClick();
    }
  };
  e.prototype._reportAdShow = function () {
    if (this._data && this._nativeAd && this._panel.active) {
      c.default.showLog("上报原生插屏广告展示! adId:" + this._data.adId + " #active=" + this.node.active);
      this._nativeAd.reportAdShow({
        adId: this._data.adId
      });
    }
  };
  e.prototype._reportAdClick = function () {
    if (this._data) {
      c.default.showLog("上报原生开屏广告点击! adId:" + this._data.adId);
      if (this._nativeAd) {
        this._nativeAd.reportAdClick({
          adId: this._data.adId
        });
        this._panel.active = false;
        if (r.default.IsOPPO) {
          l.utils.oppoTool.countNativeInserClick();
        } else if (r.default.IsVIVO) {
          l.utils.Tool_Vivo.countNativeInserClick();
        }
        if (r.default.IsHuaWei) {
          this.node.destroy();
          this.downLoadAd();
        }
      }
    }
  };
  e.prototype.downLoadAd = function () {};
  return a([u], e);
}(cc.Component);
exports.default = h;