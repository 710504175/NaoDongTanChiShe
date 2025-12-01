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
var l = require("./CompatibleTool");
var c = require("./YZ_Constant");
var d = require("./EventAdInfo");
var u = require("./YouWanAnalytics");
var h = require("./YwLogUtils");
var f = cc._decorator;
var _ = f.ccclass;
f.property;
var p = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._panel = null;
    e._sourceLable = null;
    e._titleLabel = null;
    e._desLabel = null;
    e._icon = null;
    e._mask = null;
    e._btnLabel = null;
    e._closeBtn = null;
    e._img = null;
    e._hideInstallBtn = null;
    e._nativeAd = null;
    e._data = null;
    e._dataDirty = false;
    e._btnDownLoad = null;
    e._defaultCloseSize = 60;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "ServerConfig", {
    get: function () {
      return r.utils.ServerConfig;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.onLoad = function () {
    if (r.utils.otherConfig && r.utils.otherConfig.group) {
      this.node.group = r.utils.otherConfig.group;
    }
    cc.game.addPersistRootNode(this.node);
    this._panel = this.node.getChildByName("Panel");
    this._icon = this._panel.getChildByName("Icon").getComponent(cc.Sprite);
    this._img = this._panel.getChildByName("Img").getComponent(cc.Sprite);
    this._titleLabel = this._panel.getChildByName("TitleLabel").getComponent(cc.Label);
    this._desLabel = this._panel.getChildByName("DesLabel").getComponent(cc.Label);
    this._mask = this.node.getChildByName("Mask");
    this._sourceLable = this._panel.getChildByName("Img").getChildByName("source").getComponent(cc.Label);
    this._btnDownLoad = this._panel.getChildByName("Btn_Download");
    this._btnLabel = this._btnDownLoad.getComponentInChildren(cc.Label);
    this._hideInstallBtn = this._panel.getChildByName("Btn_HideInstall");
    this._closeBtn = this._hideInstallBtn.getChildByName("Btn_Close");
    var t = this;
    var e = this._panel.getChildByName("bg").getComponent(cc.Sprite);
    var i = r.utils.ServerConfig.native_intersititial_bg_img;
    if (i && !this.bgTexture) {
      l.default.LoadRes(i, function (i, o) {
        if (!i && cc.isValid(t) && t._panel) {
          var n = t._panel.getChildByName("bg").getContentSize();
          t.bgTexture = new cc.SpriteFrame(o);
          e.spriteFrame = t.bgTexture;
          t._panel.getChildByName("bg").setContentSize(n);
        }
      });
    }
    var o = this._panel.getChildByName("Btn_Install").getChildByName("Background").getComponent(cc.Sprite);
    var n = r.utils.ServerConfig.native_intersititial_btn_img;
    if (n && !this.btnTexture) {
      l.default.LoadRes(n, function (e, i) {
        if (!e && cc.isValid(t) && t._panel) {
          var n = t._panel.getChildByName("Btn_Install").getContentSize();
          t.btnTexture = new cc.SpriteFrame(i);
          o.spriteFrame = t.btnTexture;
          t._panel.getChildByName("Btn_Install").setContentSize(n);
        }
      });
    }
    var a = 1;
    if (cc.winSize.height < cc.winSize.width) {
      a = cc.winSize.width / 1920 * 0.7;
      this._panel.scale = a;
    } else {
      this._panel.getComponent(cc.Widget).isAlignBottom = true;
      this._panel.getComponent(cc.Widget).bottom = 378;
      this._panel.getComponent(cc.Widget).updateAlignment();
      a = cc.winSize.width / 1080;
      this._panel.scale = a;
    }
    if (s.default.IsXiaoMi) {
      this._panel.getChildByName("Xm_Mask").active = true;
    }
  };
  e.prototype.onEnable = function () {
    var t = this;
    if (s.default.IsHuaWei) {
      h.default.showLog("注册原生插屏监听事件 >>>>>.");
      cc.game.targetOff(this);
      cc.game.on(cc.game.EVENT_SHOW, function () {
        console.log("HuaWeiOnShow >>>>>>");
        t._reportAdShow();
      }, this);
    }
    if (s.default.IsOPPO || s.default.IsVIVO || s.default.IsHuaWei || s.default.IsXiaoMi) {
      this._panel.on(cc.Node.EventType.TOUCH_START, function () {
        t._reportAdClick();
      }, this);
      cc.game.on(c.default.YZ_NativeAdClick, function () {
        t._reportAdClick();
      }, this);
    }
  };
  e.prototype.onDestroy = function () {
    if (s.default.IsHuaWei) {
      cc.game.targetOff(this);
      r.utils.adManager.ShowBanner();
    }
  };
  e.prototype.init = function (t, e) {
    this._nativeAd = t;
    this._data = e;
    this._dataDirty = true;
  };
  e.prototype.update = function () {
    if (this._data && this._dataDirty) {
      this._panel.active = true;
      this._mask.active = true;
      this._dataDirty = false;
      this._updateContent();
    }
    if (!this._data) {
      this._panel.active = false;
      this._mask.active = false;
    }
  };
  e.prototype._updateContent = function () {
    var t = this;
    if (this._data) {
      this._reportAdShow();
      r.utils.nativeInsertShowCount++;
      if (this.ServerConfig.first_interstitial_delayed_level_close) {
        if (r.utils.nativeInsertShowCount > 3 && this.ServerConfig.interstitial_delayed_level_close) {
          r.utils.nativeInsertResizeCloseBtnShowCount++;
          if (r.utils.nativeInsertResizeCloseBtnShowCount % this.ServerConfig.interstitial_delayed_level_close == 0) {
            h.default.showLog("原生插屏关闭按钮设置服务器配置大小" + this.ServerConfig.intersititia_close_but_size);
            var e = this.ServerConfig.intersititia_close_but_size ? this.ServerConfig.intersititia_close_but_size : this._defaultCloseSize;
            this._hideInstallBtn.setContentSize(cc.size(e, e));
          }
        } else {
          h.default.showLog("原生插屏关闭按钮,不满足服务器条件，设置为默认大小！");
          this._hideInstallBtn.setContentSize(cc.size(this._defaultCloseSize, this._defaultCloseSize));
        }
      } else {
        e = this.ServerConfig.intersititia_close_but_size ? this.ServerConfig.intersititia_close_but_size : this._defaultCloseSize;
        this._hideInstallBtn.setContentSize(cc.size(e, e));
      }
      this._closeBtn.getChildByName("Background").opacity = 0;
      this._hideInstallBtn.opacity = this.ServerConfig.intersititia_close_but_alpha ? this.ServerConfig.intersititia_close_but_alpha : 255;
      var i = this.ServerConfig.intersititia_close_but_range ? this.ServerConfig.intersititia_close_but_range : this._defaultCloseSize;
      this._closeBtn.setContentSize(cc.size(i, i));
      this._titleLabel.string = this._data.title ? this._data.title : "";
      this._desLabel.string = this._data.desc ? this._data.desc : "";
      this._btnLabel.string = this._data.clickBtnTxt ? this._data.clickBtnTxt : "查看详情";
      if (this._data.imgUrlList && this._data.imgUrlList.length > 0) {
        this._titleLabel.node.active = true;
        this._icon.node.active = false;
        this._img.node.active = true;
        this._desLabel.node.active = true;
        l.default.LoadRes(this._data.imgUrlList[0], function (e, i) {
          h.default.showLog("加载图片信息 ...." + e);
          if (!e && cc.isValid(t) && t._img) {
            t._img.spriteFrame = new cc.SpriteFrame(i);
          }
        });
      } else if (s.default.IsOPPO && this._data.iconUrlList && this._data.iconUrlList.length > 0) {
        this._titleLabel.node.active = true;
        this._icon.node.active = true;
        this._img.node.active = false;
        this._desLabel.node.active = true;
        l.default.LoadRes(this._data.iconUrlList[0], function (e, i) {
          if (!e && cc.isValid(t) && t._icon) {
            t._icon.spriteFrame = new cc.SpriteFrame(i);
          }
        });
      } else if ((s.default.IsVIVO || s.default.IsHuaWei) && this._data.icon) {
        this._titleLabel.node.active = true;
        this._icon.node.active = true;
        this._img.node.active = false;
        this._desLabel.node.active = true;
        l.default.LoadRes(this._data.icon, function (e, i) {
          if (!e && cc.isValid(t) && t._icon) {
            t._icon.spriteFrame = new cc.SpriteFrame(i);
          }
        });
      }
      this._hideInstallBtn.active = false;
      this._closeBtn.active = false;
      this.scheduleOnce(function () {
        t._closeBtn.active = true;
        t._hideInstallBtn.active = true;
      }, this.ServerConfig.intersititia_close_delay_time || 0);
      if (s.default.IsHuaWei) {
        this._sourceLable.string = this._data.source ? this._data.source : "";
      }
    }
  };
  e.prototype.onBtnClickHandler = function (t) {
    r.utils.showLog("event.target.name:", t.target.name);
    switch (t.target.name) {
      case "Btn_Close":
        this._panel.active = false;
        this._mask.active = false;
        break;
      case "Btn_HideInstall":
      case "Img":
      case "Btn_Install":
        this._reportAdClick();
        break;
      case "Btn_Download":
        if (r.utils.ServerConfig.native_intersititial_click_range && r.utils.ServerConfig.native_intersititial_click_range == 2) {
          return void h.default.showLog("服务器native_intersititial_click_range配置为2，只能点击安装按钮算安装");
        }
        this._reportAdClick();
    }
  };
  e.prototype._reportAdShow = function () {
    if (this._data && this._nativeAd && this._panel.active) {
      u.default.EventAdWithObj(d.YwAdType.NATIVE_INTERSTITIAL, d.YwAdStatus.SHOW_SUCCESS, new d.AdEventParameter(this._data.adId));
      h.default.showLog("上报原生插屏广告展示! adId:" + this._data.adId + " #active=" + this.node.active);
      this._nativeAd.reportAdShow({
        adId: this._data.adId
      });
    }
  };
  e.prototype._reportAdClick = function () {
    if (this._data) {
      h.default.showLog("上报原生插屏广告点击! adId:" + this._data.adId);
      if (this._nativeAd) {
        u.default.EventAdWithObj(d.YwAdType.NATIVE_INTERSTITIAL, d.YwAdStatus.CLICK, new d.AdEventParameter(this._data.adId));
        this._nativeAd.reportAdClick({
          adId: this._data.adId
        });
        if (r.utils.getConfigBoolValue("interstitial_click_close")) {
          this._panel.active = false;
          this._mask.active = false;
        }
        this._closeBtn.active = true;
        this._hideInstallBtn.active = true;
        this._closeBtn.setContentSize(cc.size(this.ServerConfig.intersititia_close_but_range, this.ServerConfig.intersititia_close_but_range));
        if (s.default.IsOPPO) {
          r.utils.oppoTool.countNativeInserClick();
        } else if (s.default.IsVIVO) {
          r.utils.Tool_Vivo.countNativeInserClick();
        }
        if (s.default.IsHuaWei) {
          this.node.destroy();
          this.downLoadAd();
        }
      }
    }
  };
  e.prototype.downLoadAd = function () {};
  return a([_], e);
}(cc.Component);
exports.default = p;