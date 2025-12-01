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
    e._icon = null;
    e._hW_icon = null;
    e._sourceLable = null;
    e._titleLabel = null;
    e._desLabel = null;
    e._btnLabel = null;
    e._widget = null;
    e._closeBtn = null;
    e._nativeAd = null;
    e._data = null;
    e._dataDirty = false;
    e._panel_widget = null;
    e._closeBtn_widget = null;
    e._mask_widget = null;
    e._st_Panel = null;
    e._st_Icon = null;
    e._st_TitleLabel = null;
    e._st_DesLabel = null;
    e._st_BtnLabel = null;
    e._st_Widget = null;
    e._st_Img = null;
    e._st_CloseBtn = null;
    e._st_BtnDown = null;
    e._st_adMask = null;
    e._st_down_btn_default_img = null;
    e.nativeBannerInfo = null;
    e._st_TitleLabel_Widget = null;
    e._st_DesLabel_Widget = null;
    e._st_Img_Widget = null;
    e._st_CloseBtn_Widget = null;
    e._st_BtnDown_Widget = null;
    e._st_adMask_Widget = null;
    e._st_Icon_widget = null;
    e._bg_mask = null;
    e._alignType = "";
    e._xmMask = null;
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
    this._hW_icon = this._panel.getChildByName("HuaweiIcon").getComponent(cc.Sprite);
    this._titleLabel = this._panel.getChildByName("TitleLabel").getComponent(cc.Label);
    this._desLabel = this._panel.getChildByName("DesLabel").getComponent(cc.Label);
    this._sourceLable = this._panel.getChildByName("source").getComponent(cc.Label);
    var t = this._panel.getChildByName("Btn_Download");
    this._btnLabel = t.getComponentInChildren(cc.Label);
    this._widget = this.getComponent(cc.Widget);
    this._panel_widget = this._panel.getComponent(cc.Widget);
    this._closeBtn = this._panel.getChildByName("Btn_Close");
    this._closeBtn_widget = this._closeBtn.getComponent(cc.Widget);
    this._mask_widget = this._panel.getChildByName("Mask").getComponent(cc.Widget);
    this._widget.left = 0;
    this._widget.right = 0;
    this._widget.bottom = 0;
    this._st_Panel = this.node.getChildByName("Panel_Statement");
    this._st_Widget = this._st_Panel.getComponent(cc.Widget);
    this._bg_mask = this.node.getChildByName("bgMask");
    this._st_Icon = this._st_Panel.getChildByName("IconMask").getChildByName("Icon").getComponent(cc.Sprite);
    this._st_TitleLabel = this._st_Panel.getChildByName("TitleLabel").getComponent(cc.Label);
    this._st_DesLabel = this._st_Panel.getChildByName("DesLabel").getComponent(cc.Label);
    this._st_BtnDown = this._st_Panel.getChildByName("Btn_Download");
    this._st_Img = this._st_Panel.getChildByName("adImage").getComponent(cc.Sprite);
    this._st_CloseBtn = this._st_Panel.getChildByName("Btn_Close");
    this._st_adMask = this._st_Panel.getChildByName("Mask");
    this._st_down_btn_default_img = this._st_BtnDown.getComponent(cc.Sprite).spriteFrame;
    this._st_TitleLabel_Widget = this._st_TitleLabel.getComponent(cc.Widget);
    this._st_DesLabel_Widget = this._st_DesLabel.getComponent(cc.Widget);
    this._st_Img_Widget = this._st_Img.getComponent(cc.Widget);
    this._st_CloseBtn_Widget = this._st_CloseBtn.getComponent(cc.Widget);
    this._st_BtnDown_Widget = this._st_BtnDown.getComponent(cc.Widget);
    this._st_adMask_Widget = this._st_adMask.getComponent(cc.Widget);
    this._st_Icon_widget = this._st_Panel.getChildByName("IconMask").getComponent(cc.Widget);
    if (s.default.IsXiaoMi) {
      this._panel.getChildByName("Xm_Mark").active = true;
      this._mask_widget.node.active = false;
    }
    var e = 1;
    if (cc.winSize.height < cc.winSize.width) {
      this._widget.left = 0.25 * cc.winSize.width;
      this._widget.right = 0.25 * cc.winSize.width;
      this._titleLabel.node.width = 400;
      e = cc.winSize.width / 1920;
    } else {
      e = cc.winSize.width / 1080;
    }
    this.node.scale = e;
  };
  e.prototype.onShow = function () {
    cc.game.emit("HuaWeiOnShow");
  };
  e.prototype.onEnable = function () {
    var t = this;
    this._st_Panel.targetOff(this);
    this._panel.targetOff(this);
    cc.game.targetOff(this);
    if (s.default.IsHuaWei) {
      console.log("注册监听事件 >>>>>.");
      cc.game.on(cc.game.EVENT_SHOW, function () {
        console.log("HuaWeiOnShow >>>>>>");
        t._reportAdShow();
      }, this);
    }
    if (s.default.IsOPPO || s.default.IsVIVO || s.default.IsHuaWei || s.default.IsXiaoMi) {
      this._st_Panel.on(cc.Node.EventType.TOUCH_START, function () {
        t._reportAdClick();
      }, this);
      this._panel.on(cc.Node.EventType.TOUCH_START, function () {
        t._reportAdClick();
      }, this);
      cc.game.on(l.default.YZ_NativeAdClick, function () {
        t._reportAdClick();
      }, this);
    }
  };
  e.prototype.onDisable = function () {
    if (s.default.IsOPPO || s.default.IsVIVO || s.default.IsHuaWei || s.default.IsXiaoMi) {
      this._st_Panel.targetOff(this);
      this._panel.targetOff(this);
    }
    cc.game.targetOff(this);
  };
  e.prototype.init = function (t, e, i) {
    this._nativeAd = t;
    this._data = e;
    this._dataDirty = true;
    this.nativeBannerInfo = i;
    if (this.nativeBannerInfo.show_st_banner) {
      if (this.nativeBannerInfo.st_banner_style > -1) {
        if (this._data.imgUrlList && this._data.imgUrlList.length > 0) {
          this._panel.active = false;
          this._st_Panel.active = true;
        } else {
          this._panel.active = false;
          this._st_Panel.active = false;
        }
      } else {
        this._panel.active = false;
        this._st_Panel.active = true;
      }
    } else {
      this._panel.active = true;
      this._st_Panel.active = false;
    }
  };
  e.prototype.update = function () {
    if (this._data && this._dataDirty) {
      this._dataDirty = false;
      this._updateContent();
    }
    if (!this._data) {
      this._st_Panel.active = false;
      this._panel.active = false;
    }
  };
  e.prototype._updateContent = function () {
    var t = this;
    if (this._data) {
      this._reportAdShow();
      if (s.default.IsHuaWei) {
        this._data.icon = "";
      }
      r.utils.nativeBannerShowCount++;
      if (this.nativeBannerInfo.show_st_banner && this.nativeBannerInfo.st_banner_style > -1) {
        if (this.nativeBannerInfo.st_banner_style == 1 || this.nativeBannerInfo.st_banner_style == 2) {
          if (this.nativeBannerInfo.st_banner_width > -1) {
            this._st_Panel.width = this.nativeBannerInfo.st_banner_width;
          } else {
            this._st_Panel.width = 821.4;
          }
          if (this.nativeBannerInfo.st_banner_height > -1) {
            this._st_Panel.height = this.nativeBannerInfo.st_banner_height;
          } else {
            this._st_Panel.height = 589;
          }
          this._st_Widget.updateAlignment();
          this._st_adMask_Widget.updateAlignment();
          this._st_CloseBtn_Widget.updateAlignment();
          this._st_BtnDown_Widget.updateAlignment();
          this._st_Icon_widget.updateAlignment();
        } else {
          this._st_Panel.width = 821.4;
          this._st_Panel.height = 589;
          this._st_Widget.updateAlignment();
          this._st_adMask_Widget.updateAlignment();
          this._st_CloseBtn_Widget.updateAlignment();
          this._st_BtnDown_Widget.updateAlignment();
          this._st_Icon_widget.updateAlignment();
        }
        if (this.nativeBannerInfo.st_banner_style == 0 || this.nativeBannerInfo.st_banner_style == 1) {
          h.default.showLog("//单图片样式，拉伸图片，并且隐藏标题和描述");
          this._st_Img_Widget.top = 0;
          this._st_Img_Widget.bottom = 0;
          this._st_Img_Widget.isAlignTop = true;
          this._st_Img_Widget.isAlignBottom = true;
          this._st_Img_Widget.updateAlignment();
          this._st_DesLabel.node.active = false;
          this._st_TitleLabel.node.active = false;
          this._st_Icon_widget.updateAlignment();
        } else if (this.nativeBannerInfo.st_banner_style == 2) {
          h.default.showLog("默认样式自定义宽高:展示标题和描述");
          this._st_DesLabel.node.active = true;
          this._st_TitleLabel.node.active = true;
          this._st_DesLabel_Widget.updateAlignment();
          this._st_TitleLabel_Widget.updateAlignment();
          this._st_Img_Widget.isAlignTop = true;
          this._st_Img_Widget.isAlignBottom = true;
          this._st_Img_Widget.top = this._st_TitleLabel.node.height + this._st_TitleLabel_Widget.top;
          this._st_Img_Widget.bottom = this._st_DesLabel_Widget.node.height + this._st_DesLabel_Widget.bottom;
          this._st_Img_Widget.updateAlignment();
          this._st_Icon_widget.updateAlignment();
        } else {
          this._st_Img_Widget.isAlignTop = true;
          this._st_Img_Widget.isAlignBottom = true;
          this._st_Img_Widget.updateAlignment();
          this._st_DesLabel.node.active = true;
          this._st_TitleLabel.node.active = true;
          this._st_Icon_widget.updateAlignment();
        }
      } else if (this.nativeBannerInfo.show_st_banner) {
        h.default.showLog("结算banner使用默认样式！");
        this._st_Panel.width = 821.4;
        this._st_Panel.height = 589;
        this._st_Img_Widget.isAlignTop = false;
        this._st_Img_Widget.isAlignBottom = false;
        this._st_Img_Widget.updateAlignment();
        this._st_DesLabel.node.active = true;
        this._st_TitleLabel.node.active = true;
        this._st_Widget.updateAlignment();
        this._st_adMask_Widget.updateAlignment();
        this._st_CloseBtn_Widget.updateAlignment();
        this._st_BtnDown_Widget.updateAlignment();
        this._st_Icon_widget.updateAlignment();
      }
      this._st_CloseBtn.scale = this.nativeBannerInfo.st_banner_scale < 1 ? this._st_CloseBtn.scale * this.nativeBannerInfo.st_banner_scale : 1;
      this._st_adMask.scale = this.nativeBannerInfo.st_banner_scale < 1 ? this._st_adMask.scale * this.nativeBannerInfo.st_banner_scale : 1;
      this._st_CloseBtn.active = this.nativeBannerInfo.st_banner_close_but_show;
      this._st_CloseBtn.opacity = this.nativeBannerInfo.st_banner_close_but_alpha;
      if (this.ServerConfig.first_native_banner_delayed_count_close) {
        if (r.utils.nativeBannerShowCount > 3 && this.ServerConfig.first_native_banner_delayed_count_close) {
          r.utils.nativeBannerResizeCloseBtnShowCount++;
          if (r.utils.nativeBannerResizeCloseBtnShowCount % this.ServerConfig.native_banner_delayed_count_close == 0) {
            h.default.showLog("原生banner关闭按钮设置服务器配置大小" + this.ServerConfig.intersititia_close_but_size);
            if (this.nativeBannerInfo.st_banner_close_but_range) {
              this._st_CloseBtn.setContentSize(cc.size(this.nativeBannerInfo.st_banner_close_but_range, this.nativeBannerInfo.st_banner_close_but_range));
              this._st_CloseBtn.getChildByName("Background").setContentSize(cc.size(this.nativeBannerInfo.st_banner_close_but_size, this.nativeBannerInfo.st_banner_close_but_size));
            }
          }
        }
      } else if (this.nativeBannerInfo.st_banner_close_but_range) {
        this._st_CloseBtn.setContentSize(cc.size(this.nativeBannerInfo.st_banner_close_but_range, this.nativeBannerInfo.st_banner_close_but_range));
        this._st_CloseBtn.getChildByName("Background").setContentSize(cc.size(this.nativeBannerInfo.st_banner_close_but_size, this.nativeBannerInfo.st_banner_close_but_size));
      }
      if (this.nativeBannerInfo.st_banner_down_but_show) {
        this._st_BtnDown.active = true;
        if (this.nativeBannerInfo.st_banner_down_btn_image) {
          h.default.showLog("this.nativeBannerInfo.st_banner_down_btn_image", this.nativeBannerInfo.st_banner_down_btn_image);
          c.default.LoadRes(this.nativeBannerInfo.st_banner_down_btn_image, function (e, i) {
            if (!e && cc.isValid(t) && t._st_BtnDown) {
              t._st_BtnDown.getComponent(cc.Sprite).spriteFrame = new cc.SpriteFrame(i);
              if (t.nativeBannerInfo.st_banner_down_but_margin_top) {
                t._st_BtnDown_Widget.top = -(t._st_BtnDown.getContentSize().height + t.nativeBannerInfo.st_banner_down_but_margin_top);
                t._st_BtnDown_Widget.updateAlignment();
              } else {
                t._st_BtnDown_Widget.top = -t._st_BtnDown.getContentSize().height;
                t._st_BtnDown_Widget.updateAlignment();
              }
            }
          });
        } else {
          this._st_BtnDown.getComponent(cc.Sprite).spriteFrame = this._st_down_btn_default_img;
          if (this.nativeBannerInfo.st_banner_down_but_margin_top) {
            this._st_BtnDown_Widget.top -= this.nativeBannerInfo.st_banner_down_but_margin_top;
            this._st_BtnDown_Widget.updateAlignment();
          }
        }
        if (this.nativeBannerInfo.st_banner_down_but_show == 2) {
          this._st_BtnDown.runAction(cc.sequence(cc.scaleTo(0.3, 1.2), cc.scaleTo(0.3, 1)).repeatForever());
        } else {
          this._st_BtnDown.stopAllActions();
        }
        this._st_BtnDown.scale = this.node.scale;
      } else {
        this._st_BtnDown.active = false;
        this._st_BtnDown.stopAllActions();
      }
      this._closeBtn.active = this.nativeBannerInfo.banner_close_but_show;
      this._closeBtn.opacity = this.nativeBannerInfo.banner_close_but_alpha;
      if (this.ServerConfig.first_native_banner_delayed_count_close) {
        if (r.utils.nativeBannerShowCount > 3 && this.ServerConfig.first_native_banner_delayed_count_close && r.utils.nativeBannerResizeCloseBtnShowCount % this.ServerConfig.native_banner_delayed_count_close == 0) {
          h.default.showLog("原生banner关闭按钮设置服务器配置大小" + this.ServerConfig.intersititia_close_but_size);
          this._closeBtn.setContentSize(cc.size(this.nativeBannerInfo.banner_close_but_range, this.nativeBannerInfo.banner_close_but_range));
          this._closeBtn.getChildByName("Background").setContentSize(cc.size(this.nativeBannerInfo.banner_close_but_size, this.nativeBannerInfo.banner_close_but_size));
        }
      } else {
        this._closeBtn.setContentSize(cc.size(this.nativeBannerInfo.banner_close_but_range, this.nativeBannerInfo.banner_close_but_range));
        this._closeBtn.getChildByName("Background").setContentSize(cc.size(this.nativeBannerInfo.banner_close_but_size, this.nativeBannerInfo.banner_close_but_size));
      }
      if (this.nativeBannerInfo.show_st_banner) {
        this._st_Panel.scale = this.nativeBannerInfo.st_banner_scale ? this.nativeBannerInfo.st_banner_scale : 1;
        this._st_Widget.bottom = this.nativeBannerInfo.st_banner_bottom ? this.nativeBannerInfo.st_banner_bottom : 0;
        this._st_Widget.updateAlignment();
      } else {
        this._panel_widget.isAlignTop = false;
        this._panel_widget.bottom = 0;
        this._panel.setContentSize(cc.size(this.node.getContentSize().width, this.nativeBannerInfo.banner_show_height < 160 ? 160 : this.nativeBannerInfo.banner_show_height));
        this._panel_widget.updateAlignment();
        this._closeBtn_widget.updateAlignment();
        this._mask_widget.updateAlignment();
      }
      if (this.nativeBannerInfo._alignType === "top") {
        if (this.nativeBannerInfo.show_st_banner) {
          this.node.height = this._st_Panel.height;
          this.node.width = this._st_Panel.width;
          this._st_CloseBtn_Widget.updateAlignment();
          this._st_adMask_Widget.updateAlignment();
        } else {
          this.node.height = this.nativeBannerInfo.banner_show_height < 160 ? 160 : this.nativeBannerInfo.banner_show_height;
          this._panel_widget.updateAlignment();
          this._closeBtn_widget.updateAlignment();
          this._mask_widget.updateAlignment();
        }
        this._widget.isAlignTop = true;
        this._widget.isAlignBottom = false;
        this._widget.updateAlignment();
      }
      if (this.nativeBannerInfo.show_st_banner) {
        h.default.showLog("服务器配置显示为结算banner >>>>>");
        if (this.nativeBannerInfo.st_banner_bg_mask_opacity > 0) {
          this._bg_mask.opacity = this.nativeBannerInfo.st_banner_bg_mask_opacity;
          this._bg_mask.setContentSize(cc.size(this.node.getContentSize().width, this._st_Panel.height));
          this._st_adMask.active = false;
        } else {
          this._bg_mask.active = false;
        }
        this._st_TitleLabel.string = this._data.title ? this._data.title : "";
        this._st_DesLabel.string = this._data.desc ? this._data.desc : "";
        if (this._data.imgUrlList && this._data.imgUrlList.length > 0) {
          this._st_Icon.node.active = false;
          this._st_Img.node.active = true;
          c.default.LoadRes(this._data.imgUrlList[0], function (e, i) {
            if (!e && cc.isValid(t) && t._st_Img) {
              t._st_Img.spriteFrame = new cc.SpriteFrame(i);
            }
          });
        } else if (s.default.IsOPPO && this._data.iconUrlList && this._data.iconUrlList.length > 0) {
          this._st_Icon.node.active = true;
          this._st_Img.node.active = false;
          if (this.nativeBannerInfo.st_banner_style == 0 || this.nativeBannerInfo.st_banner_style == 1) {
            h.default.showLog("单图片样式-没有大图，显示默认原生样式banner");
            this._titleLabel.string = this._data.title;
            this._desLabel.string = this._data.desc;
            this._btnLabel.string = this._data.clickBtnTxt ? this._data.clickBtnTxt : "查看详情";
            var e = s.default.IsOPPO ? this._data.iconUrlList[0] : this._data.icon;
            c.default.LoadRes(e, function (e, i) {
              if (!e && cc.isValid(t) && t._icon) {
                t._icon.spriteFrame = new cc.SpriteFrame(i);
              }
            });
            this._st_Panel.active = false;
            this._panel.active = true;
          } else {
            c.default.LoadRes(this._data.iconUrlList[0], function (e, i) {
              if (!e && cc.isValid(t) && t._st_Icon) {
                t._st_Icon.spriteFrame = new cc.SpriteFrame(i);
              }
            });
          }
        } else if ((s.default.IsVIVO || s.default.IsHuaWei) && this._data.icon) {
          this._st_Icon.node.active = true;
          this._st_Img.node.active = false;
          c.default.LoadRes(this._data.icon, function (e, i) {
            if (!e && cc.isValid(t) && t._st_Icon) {
              t._st_Icon.spriteFrame = new cc.SpriteFrame(i);
            }
          });
        }
      } else {
        this._titleLabel.string = this._data.title ? this._data.title : "";
        this._desLabel.string = this._data.desc ? this._data.desc : "";
        this._btnLabel.string = this._data.clickBtnTxt ? this._data.clickBtnTxt : "查看详情";
        if (s.default.IsHuaWei) {
          this._sourceLable.string = this._data.source ? this._data.source : "";
          this._panel.getChildByName("Hw_Mark").active = true;
          this._mask_widget.node.active = false;
        }
        e = "";
        if (e = s.default.IsOPPO ? this._data.iconUrlList[0] : this._data.icon) {
          c.default.LoadRes(e, function (e, i) {
            if (!e && cc.isValid(t) && t._icon) {
              t._icon.spriteFrame = new cc.SpriteFrame(i);
            }
          });
        } else if (this._data.imgUrlList && this._data.imgUrlList.length > 0) {
          c.default.LoadRes(this._data.imgUrlList[0], function (e, i) {
            if (!e && cc.isValid(t) && t._icon) {
              if (s.default.IsHuaWei) {
                t._icon.node.active = false;
                t._hW_icon.node.active = true;
                t._hW_icon.spriteFrame = new cc.SpriteFrame(i);
              } else {
                t._icon.spriteFrame = new cc.SpriteFrame(i);
              }
            }
          });
        }
      }
      if (s.default.IsHuaWei) {
        this._closeBtn.setContentSize(cc.size(this.nativeBannerInfo.banner_close_but_range, this.nativeBannerInfo.banner_close_but_range));
        this._closeBtn.getChildByName("Background").setContentSize(cc.size(this.nativeBannerInfo.banner_close_but_size, this.nativeBannerInfo.banner_close_but_size));
      }
      if (this.nativeBannerInfo.st_banner_down_but_margin_top != 0) {
        this._st_BtnDown_Widget.top = this.nativeBannerInfo.st_banner_down_but_margin_top;
        this._st_BtnDown_Widget.updateAlignment();
      }
      if (this.nativeBannerInfo.st_banner_down_but_show > 0) {
        this._st_BtnDown.active = true;
        if (this.nativeBannerInfo.st_banner_down_but_show === 2) {
          this._st_BtnDown.runAction(cc.sequence(cc.scaleTo(0.3, 1.3), cc.scaleTo(0.3, 1)).repeatForever());
        } else {
          this._st_BtnDown.stopAllActions();
        }
      } else {
        this._st_BtnDown.active = false;
        this._st_BtnDown.stopAllActions();
      }
    }
  };
  e.prototype.onBtnClickHandler = function (t) {
    switch (t.target.name) {
      case "Btn_Close":
        this.node.active = false;
        if (s.default.IsOPPO) {
          r.utils.oppoTool.countBannerCloseCount();
        }
        r.utils._bannerCloseTime = new Date().getTime();
        break;
      case "Btn_Download":
      case "bgMask":
        this._reportAdClick();
    }
  };
  e.prototype._reportAdShow = function () {
    if (this._data && this._nativeAd) {
      if (!this._data.isReportShow || s.default.IsHuaWei) {
        u.default.EventAdWithObj(d.YwAdType.NATIVE_BANNER, d.YwAdStatus.SHOW_SUCCESS, new d.AdEventParameter(this._data.adId));
        this._data.isReportShow = true;
        h.default.showLog("上报原生广告条展示！adId:" + this._data.adId);
        this._nativeAd.reportAdShow({
          adId: this._data.adId
        });
        r.utils.SendEvent("上报原生Banner广告展示,位置:" + this.nativeBannerInfo.location);
      } else {
        h.default.showLog("当前广告已经过上报展示！adId:" + this._data.adId, "，当前不做上报");
      }
    }
  };
  e.prototype._reportAdClick = function () {
    if (this._data) {
      h.default.showLog("上报原生广告条点击! adId:" + this._data.adId);
      if (this._nativeAd) {
        if (!(this._data.isReportClick && !s.default.IsHuaWei)) {
          u.default.EventAdWithObj(d.YwAdType.NATIVE_BANNER, d.YwAdStatus.CLICK, new d.AdEventParameter(this._data.adId));
          this._data.isReportClick = true;
          this._nativeAd.reportAdClick({
            adId: this._data.adId,
            isAutoDownload: true
          });
          if (s.default.IsHuaWei) {
            this.downLoadAd();
          }
        }
        this._data = null;
        if (this.nativeBannerInfo.banner_click_refresh && !s.default.IsHuaWei) {
          h.default.showLog("点击之后-先隐藏广告-再刷新广告条！");
          r.utils.adManager.HideBanner(this.nativeBannerInfo.location);
          r.utils.adManager.ShowBanner(this.nativeBannerInfo.location, {
            isRefresh: true
          });
        } else {
          cc.game.targetOff(this);
          this.node.active = false;
        }
      }
    }
  };
  e.prototype.downLoadAd = function () {};
  return a([_], e);
}(cc.Component);
exports.default = p;