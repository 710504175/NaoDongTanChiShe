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
var s = require("./AdAgent");
var r = require("./YZ_Constant");
var l = require("./PlatUtils");
var c = require("./Utils");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._sysData = null;
    e._curBannerAd = null;
    e._videoAd = null;
    e._insertAd = null;
    e._oldAd = null;
    e._appBox = null;
    e._videoCallback = null;
    e._isVideoLoaded = false;
    e._isVideoShow = false;
    e.qq = window.qq;
    e._bannerShow = false;
    e._bannerSizePercent = 0.5;
    e._bannerBottom = 0;
    e._oldBannerLocation = r.BannerLocation.None;
    e._curBannerHeight = 240;
    e._moveBtn = null;
    e._cur_level = null;
    e._showBannerTimerId = 0;
    e._isShow = false;
    e._blockAd = null;
    return e;
  }
  n(e, t);
  e.prototype.Init = function () {
    var t = this;
    if (l.default.IsQQ) {
      c.utils.registerServerInitEvent(function () {
        t._sysData = c.utils.Tool_QQ.getSystemInfo();
        t._initVideoAd();
      }, this);
    }
  };
  Object.defineProperty(e.prototype, "ServerConfig", {
    get: function () {
      return c.utils.Tool_QQ.ServerConfig;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype._initVideoAd = function () {
    var t = this;
    if (!this._videoAd) {
      d.default.showLog("初始化视频!");
      if (!c.utils.config.qqconfig.videoId) {
        d.default.showLog("视频ID配置错误!");
        return void (this._videoCallback && (this._videoCallback(false, "暂无视频广告!"), this._videoCallback = null));
      }
      d.default.showLog("视频广告ID:", c.utils.config.qqconfig.videoId.trim());
      this._videoAd = this.qq.createRewardedVideoAd({
        adUnitId: c.utils.config.qqconfig.videoId
      });
      if (this._videoAd) {
        d.default.showLog("初始化注册视频回调!");
        this._videoAd.onLoad(function () {
          d.default.showLog("激励视频加载成功");
          t._isVideoLoaded = true;
          if (t._isVideoShow) {
            t._videoAd.show().then(function () {}).catch(function () {
              d.default.showLog("视频播放失败！");
              if (t._videoCallback) {
                t._videoCallback("暂无视频广告!");
                t._videoCallback = null;
              }
            });
          }
        });
        this._videoAd.onError(function (e) {
          d.default.showLog("激励视频加载失败!", e.code, e.msg);
          t._isVideoLoaded = false;
          if (t._videoCallback) {
            t._videoCallback(false, "暂无视频广告!");
            t._videoCallback = null;
          }
        });
        this._videoAd.onClose(function (e) {
          t._isVideoShow = false;
          if (e && e.isEnded || e === undefined) {
            d.default.showLog("激励视频广告完成，发放奖励");
            if (t._videoCallback) {
              t._videoCallback(true, "");
              t._videoCallback = null;
            }
          } else {
            d.default.showLog("激励视频广告取消关闭，不发放奖励");
            if (t._videoCallback) {
              t._videoCallback(false, "观看完视频才能获得奖励!");
              t._videoCallback = null;
            }
          }
        });
      } else {
        d.default.showLog("激励视频初始化失败!");
        if (this._videoCallback) {
          this._videoCallback(false, "暂无视频广告!");
          this._videoCallback = null;
        }
      }
    }
  };
  e.prototype._createBanner = function (t, e) {
    var i = this;
    if (e === undefined) {
      e = null;
    }
    if (l.default.IsQQ) {
      if (!c.utils.config.qqconfig.bannerId) {
        return void d.default.showLog("banner广告ID不存在");
      }
      var o = e;
      this._bannerShow = false;
      if (o && o.width) {
        this._bannerSizePercent = o.width < 0 ? 0 : o.width;
        this._bannerSizePercent = o.width > 1 ? 1 : this._bannerSizePercent;
      }
      if (o && o.bottom) {
        this._bannerBottom = o.bottom / this._sysData.pixelRatio;
        this._bannerBottom = this._bannerBottom < 0 ? 0 : this._bannerBottom;
        this._bannerBottom = this._bannerBottom > this._sysData.screenHeight ? this._sysData.screenHeight : this._bannerBottom;
      }
      var n = (this._sysData.screenWidth - 300) / 2;
      var a = this._sysData.screenHeight - 72 - this._bannerBottom;
      var s = {
        adUnitId: c.utils.config.qqconfig.bannerId,
        style: {
          left: n,
          width: 300,
          top: a,
          height: 72
        }
      };
      var r = null;
      var u = this._curBannerAd;
      r = this.qq.createBannerAd(s);
      d.default.showLog("bannerAd ", r);
      if (r) {
        r.onError(function (t) {
          d.default.showLog("广告条加载失败! ", JSON.stringify(t));
          i._bannerShow = false;
        });
        r.onLoad(function () {
          if (!i._bannerShow) {
            i._bannerShow = true;
            try {
              r.show().then(function () {
                d.default.showLog("Banner广告显示成功!");
                if (i.ServerConfig.banner_move_btn_interval && i._cur_level && i._cur_level % i.ServerConfig.banner_move_btn_interval == 0) {
                  i.moveBtnToBannerTop();
                }
                if (u) {
                  u.destroy();
                }
                i._curBannerAd = r;
              }).catch(function (t) {
                d.default.showLog("Banner广告出错", JSON.stringify(t));
                i._bannerShow = false;
              });
            } catch (t) {
              if (i.ServerConfig.banner_move_btn_interval && i._cur_level && i._cur_level % i.ServerConfig.banner_move_btn_interval == 0) {
                i.moveBtnToBannerTop();
              }
              d.default.showLog("Banner ad Show erro", t);
            }
          }
        });
        r.onResize(function (t) {
          if (t) {
            i._curBannerHeight = t.height * i._sysData.pixelRatio;
          }
        });
      }
    }
  };
  e.prototype._showBannerTimer = function (t, e) {
    var i = this;
    var o = t;
    var n = e;
    d.default.showLog("显示Banner广告xxx！location:" + o + "; 间隔时间:" + c.utils.Tool_QQ.ServerConfig.banner_refresh_time + ":优先级：" + this.ServerConfig.banner_first_ad);
    var a = this.ServerConfig.banner_delay_time ? this.ServerConfig.banner_delay_time : 0;
    d.default.showLog("延迟" + a + "秒显示banner");
    if (!(this.ServerConfig.banner_move_btn_interval && this._cur_level && this._cur_level % this.ServerConfig.banner_move_btn_interval == 0)) {
      d.default.showLog("当前关卡不做延迟移动！");
      this.moveBtnToBannerTop();
    }
    this._showBannerTimerId = setTimeout(function () {
      i._createBanner(o, n);
    }, 1000 * a);
  };
  e.prototype.ShowBanner = function (t, e) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    if (l.default.IsQQ) {
      if (c.utils.Tool_QQ.ServerConfig) {
        var i = t;
        var o = e;
        this._moveBtn = e ? e.moveBtn : null;
        this._cur_level = e ? e.cur_level : null;
        this._showBannerTimer(i, o);
      } else {
        d.default.showLog("服务器配置数据未初始化!");
      }
    }
  };
  e.prototype.HideBanner = function (t) {
    if (t === undefined) {
      t = r.BannerLocation.Home;
    }
    if (l.default.IsQQ) {
      d.default.showLog("隐藏广告条");
      this._bannerShow = false;
      clearInterval(this._showBannerTimerId);
      if (this._curBannerAd) {
        this._curBannerAd.hide();
      }
    }
  };
  e.prototype.ShowVideo = function (t) {
    var e = this;
    if (l.default.IsQQ) {
      this._videoCallback = t;
      this._isVideoShow = true;
      if (this._videoAd) {
        this._videoAd.show().then(function () {
          d.default.showLog("视频显示成功！");
        }).catch(function () {
          d.default.showLog("视频未加载！");
          e._videoAd.load();
        });
      } else {
        this._initVideoAd();
      }
    }
  };
  e.prototype.ShowInterstitial = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (l.default.IsQQ) {
      if (!c.utils.Tool_QQ.isOverMinVersion("1.12.0")) {
        return void d.default.showLog("当前版本" + c.utils.Tool_QQ._sysInfo.SDKVersion + "不支持插屏广告和盒子广告!");
      }
      if (this.ServerConfig) {
        if (this.ServerConfig.interstitial_first_ad) {
          d.default.showLog("服务器插屏优先级>>>" + this.ServerConfig.interstitial_first_ad);
          switch (this.ServerConfig.interstitial_first_ad) {
            case "default":
              c.utils.delayCall(this._createInsterstitial.bind(this), this.ServerConfig.interstitial_delay_show_time || 0);
              break;
            case "box":
              if (!c.utils.Tool_QQ.isOverMinVersion("1.7.1")) {
                d.default.showLog("当前版本" + c.utils.Tool_QQ._sysInfo.SDKVersion + "不支持盒子广告,显示插屏");
                return void c.utils.delayCall(this._createInsterstitial.bind(this), this.ServerConfig.interstitial_delay_show_time || 0);
              }
              c.utils.delayCall(this.ShowAppBox.bind(this), this.ServerConfig.interstitial_delay_show_time || 0);
              break;
            case "onlydefault":
              c.utils.delayCall(this._createInsterstitial.bind(this), this.ServerConfig.interstitial_delay_show_time || 0);
          }
        } else {
          d.default.showLog("服务器未配置优先级，显示默认插屏");
          c.utils.delayCall(this._createInsterstitial.bind(this), this.ServerConfig.interstitial_delay_show_time || 0);
        }
      }
    }
  };
  e.prototype._createInsterstitial = function () {
    var t = this;
    d.default.showLog("_createInsterstitial >>> 222");
    if (!this._insertAd) {
      this._insertAd = this.qq.createInterstitialAd({
        adUnitId: c.utils.config.qqconfig.insertId
      });
      this._insertAd.onError(function (e) {
        switch (e.errCode) {
          case 2001:
            d.default.showLog("小程序启动一定时间内不允许展示插屏广告");
            break;
          case 2002:
            d.default.showLog("距离小程序插屏广告或者激励视频广告上次播放时间间隔不足，不允许展示插屏广告");
            break;
          case 2003:
            d.default.showLog("当前正在播放激励视频广告或者插屏广告，不允许再次展示插屏广告");
            break;
          case 2004:
            d.default.showLog("该项错误不是开发者的异常情况，或因小程序页面切换导致广告渲染失败");
            break;
          case 2005:
            d.default.showLog("插屏广告实例不允许跨页面调用");
            break;
          default:
            d.default.showLog("插屏加载失败! ", JSON.stringify(e));
        }
        if (t.ServerConfig.interstitial_first_ad && t.ServerConfig.interstitial_first_ad == "default") {
          d.default.showLog("优先显示的是插屏广告，备用显示盒子广告！");
          var i = t.ServerConfig.insert_show_appBox_level ? t.ServerConfig.insert_show_appBox_level : 0;
          if (c.utils.currentLevel > i) {
            t.ShowAppBox();
          } else {
            d.default.showLog("备用显示盒子广告未达到关卡限制要求");
          }
        }
      });
      this._insertAd.onClose(function () {
        d.default.showLog("插屏广告关闭成功！");
      });
    }
    if (this._insertAd) {
      this._insertAd.load().then(function () {
        d.default.showLog("插屏加载成功! ");
        t._insertAd.show().then(function () {
          d.default.showLog("插屏广告显示成功!");
        }).catch(function (t) {
          d.default.showLog("插屏广告出错", JSON.stringify(t));
        });
      }).catch(function () {
        d.default.showLog("插屏加载失败! ");
      });
      if (!this._isShow) {
        this._insertAd.show().then(function () {
          d.default.showLog("插屏广告显示成功!");
        }).catch(function (t) {
          d.default.showLog("插屏广告出错", JSON.stringify(t));
        });
        this._isShow = true;
      }
    }
  };
  e.prototype.ShowAppBox = function (t) {
    var e = this;
    if (l.default.IsQQ) {
      if (!c.utils.Tool_QQ.isOverMinVersion("1.7.1")) {
        return void d.default.showLog("当前版本" + c.utils.Tool_QQ._sysInfo.SDKVersion + "不支持游戏盒子!");
      }
      d.default.showLog(">>>>>ShowAppBox");
      if (this._appBox) {
        this._appBox.destroy().then(function () {
          d.default.showLog("游戏盒子id为:", c.utils.config.qqconfig.boxId);
          e._appBox = e.qq.createAppBox({
            adUnitId: c.utils.config.qqconfig.boxId
          });
          e._appBox.load().then(function () {
            d.default.showLog("游戏盒子加载成功！");
            e._appBox.show().then(function () {
              d.default.showLog("游戏盒子显示成功！");
            }).catch(function (t) {
              d.default.showLog("游戏盒子未加载！#err=", JSON.stringify(t));
            });
          }).catch(function (i) {
            d.default.showLog("游戏盒子加载失败！ #err=", JSON.stringify(i));
            if (!t && e.ServerConfig.interstitial_first_ad && e.ServerConfig.interstitial_first_ad == "box") {
              d.default.showLog("优先显示的是盒子广告，备用显示插屏");
              e._createInsterstitial();
            }
          });
        }).catch(function (t) {
          d.default.showLog("游戏盒子销毁失败！ #err=", JSON.stringify(t));
        });
      } else {
        d.default.showLog("游戏盒子id为:", c.utils.config.qqconfig.boxId);
        this._appBox = this.qq.createAppBox({
          adUnitId: c.utils.config.qqconfig.boxId
        });
        this._appBox.load().then(function () {
          d.default.showLog("游戏盒子加载成功！");
          e._appBox.show().then(function () {
            d.default.showLog("游戏盒子显示成功！");
          }).catch(function (t) {
            d.default.showLog("游戏盒子未加载！#err=", JSON.stringify(t));
          });
        }).catch(function (i) {
          d.default.showLog("游戏盒子加载失败！ #err=", JSON.stringify(i));
          if (!t && e.ServerConfig.interstitial_first_ad && e.ServerConfig.interstitial_first_ad == "box") {
            d.default.showLog("优先显示的是盒子广告，备用显示插屏");
            e._createInsterstitial();
          }
        });
      }
    }
  };
  e.prototype.HideAppbox = function () {
    if (l.default.IsQQ && this._appBox) {
      this._appBox.destroy().then(function () {
        d.default.showLog("游戏盒子销毁成功！");
      }).catch(function () {
        cc.warn("游戏盒子销毁失败!");
      });
    }
  };
  e.prototype.showBlockAd = function (t) {
    var e = this;
    if (this.ServerConfig) {
      if (c.utils.config.qqconfig.bannerBoxId) {
        if (c.utils.getConfigBoolValue("is_banner_box")) {
          if (this._blockAd) {
            this._blockAd.offLoad();
            this._blockAd.offResize();
            this._blockAd.offError();
            this._blockAd.destroy();
          }
          if (l.default.IsIOS && this._sysData.screenHeight < 736) {
            var i;
            var o = 16;
            var n = 65;
            i = t.top ? t.top / cc.winSize.height * this._sysData.screenHeight : this._sysData.screenHeight - 65.5 - t.bottom / cc.winSize.height * this._sysData.screenHeight;
            this._blockAd = this.qq.createBlockAd({
              adUnitId: c.utils.config.qqconfig.bannerBoxId,
              style: {
                left: o,
                top: i
              },
              size: t.showNum ? t.showNum : 5,
              orientation: "landscape"
            });
            this._blockAd.onResize(function (i) {
              e._blockAd.offResize();
              d.default.showLog("this._sysData", JSON.stringify(e._sysData));
              d.default.showLog("onresize >>", JSON.stringify(i));
              e._blockAd.show().then(function () {
                d.default.showLog("显示成功！");
              }).catch(function (t) {
                d.default.showLog("显示异常", JSON.stringify(t));
              });
              n = t.showNum == 1 ? 0 : i.width;
              o = t.left ? t.left / cc.winSize.width * e._sysData.screenWidth : t.right ? e._sysData.screenWidth - i.width - t.right / cc.winSize.width * e._sysData.screenWidth : (e._sysData.screenWidth - n) / 2;
              e._blockAd.style.left = o;
              d.default.showLog("onresize end>>", e._blockAd.style.top, "<<", e._blockAd.style.left, "<<");
            });
          } else {
            this._blockAd = this.qq.createBlockAd({
              adUnitId: c.utils.config.qqconfig.bannerBoxId,
              style: {
                left: 16,
                top: 16
              },
              size: t.showNum ? t.showNum : 5,
              orientation: "landscape"
            });
            this._blockAd.onResize(function (i) {
              e._blockAd.offResize();
              d.default.showLog("this._sysData", JSON.stringify(e._sysData));
              d.default.showLog("onresize >>", JSON.stringify(i));
              if (t) {
                d.default.showLog("parme:" + JSON.stringify(t));
                if (t.top) {
                  d.default.showLog("积木广告TOP位置：", t.top);
                  e._blockAd.style.top = t.top / cc.winSize.height * e._sysData.screenHeight;
                } else if (t.bottom) {
                  e._blockAd.style.top = e._sysData.screenHeight - i.height - t.bottom / cc.winSize.height * e._sysData.screenHeight;
                }
                if (t.left) {
                  e._blockAd.style.left = t.left / cc.winSize.width * e._sysData.screenWidth;
                } else if (t.right) {
                  e._blockAd.style.left = e._sysData.screenWidth - i.width - t.right / cc.winSize.width * e._sysData.screenWidth;
                } else {
                  e._blockAd.style.left = (e._sysData.screenWidth - i.width) / 2;
                }
              } else {
                e._blockAd.style.top = e._sysData.screenHeight - i.height;
                e._blockAd.style.left = (e._sysData.screenWidth - i.width) / 2;
              }
              e._blockAd.show().then(function () {
                d.default.showLog("显示成功！");
              }).catch(function (t) {
                d.default.showLog("显示异常", JSON.stringify(t));
              });
              d.default.showLog("onresize end>>", e._blockAd.style.top, "<<", e._blockAd.style.left, "<<");
            });
          }
          this._blockAd.onLoad(function () {
            d.default.showLog("积木广告加载成功！");
          });
          this._blockAd.onError(function (t) {
            d.default.showLog("积木广告加载失败！", t.errMsg, ">>", t.errCode);
          });
        } else {
          d.default.showLog("服务器配置积木广告不展示！");
        }
      } else {
        d.default.showLog("积木广告ID不存在");
      }
    } else {
      d.default.showLog("组件未初始化！");
    }
  };
  e.prototype.hideBlockAd = function () {
    d.default.showLog("隐藏积木广告");
    if (this._blockAd) {
      this._blockAd.hide();
    }
  };
  e.prototype.moveBtnToBannerTop = function () {
    var t = this;
    d.default.showLog("moveBtnToBannerTop >>>>>>>>>.");
    if (this.ServerConfig && this._moveBtn && cc.isValid(this._moveBtn)) {
      var e = 0;
      var i = this._moveBtn;
      if (this.ServerConfig.banner_move_btn_interval && this._cur_level && this._cur_level % this.ServerConfig.banner_move_btn_interval == 0 && this.ServerConfig.banner_move_btn_time) {
        e = this.ServerConfig.banner_move_btn_time;
      }
      d.default.showLog(e == 0 ? "按钮直接显示在banner上面" : "按钮居底部且" + e + "秒后移动");
      setTimeout(function () {
        if (i && cc.isValid(i)) {
          if (t._sysData.screenHeight < 600) {
            i.getComponent(cc.Widget).bottom = 250;
          } else {
            i.getComponent(cc.Widget).bottom = 220;
          }
          i.getComponent(cc.Widget).updateAlignment();
        }
      }, 1000 * e);
    }
  };
  return a([h], e);
}(s.default);
exports.default = f;