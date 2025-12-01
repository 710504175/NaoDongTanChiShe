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
var r = require("./YZ_Constant");
var l = require("./AldUtils");
var c = require("./PlatUtils");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
var f = u.property;
var _ = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.showVideoBtn = null;
    e.clickBtn = null;
    e.btnLabel = null;
    e.panel = null;
    e.videoIcon = null;
    e.progressBar = null;
    e.boxNode = null;
    e.rewardCallFunc = null;
    e.rewardValue = 0;
    e._luck_box_ad_type = "1";
    e._delay_show_btn_time = 0;
    e._luck_box_progressbar_back_time = 1000;
    e._showAdProgress = 0.8;
    e._openSlowDown = false;
    e._timetaskId = 0;
    e._cancelSlowDown = false;
    e._slowDownSpeed = 0.2;
    e._progresss = 0;
    e._totalProgress = 5;
    e._isShowAd = false;
    e._videoIsPlay = false;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    var t = this;
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    this.rewardCallFunc = s.utils.rewardCallFunc;
    this.rewardValue = s.utils.rewardValue;
    this.panel.scale = 0;
    s.utils.SendEvent("幸运宝箱-显示成功！");
    this.clickBtn.on(cc.Node.EventType.TOUCH_CANCEL, this.clickBtnTouchCancel.bind(this));
    this.clickBtn.on(cc.Node.EventType.TOUCH_END, this.clickBtnTouchCancel.bind(this));
    this.progressBar.progress = 0;
    this.btnLabel.node.opacity = 0;
    this.btnLabel.node.active = false;
    s.utils.luckBoxShowCount++;
    var e = s.utils.ServerConfig.luck_box_ad_type ? s.utils.ServerConfig.luck_box_ad_type.split(",") : this._luck_box_ad_type;
    var i = s.utils.ServerConfig.luck_box_close_btn_show_delay ? s.utils.ServerConfig.luck_box_close_btn_show_delay.split(",") : this._delay_show_btn_time;
    var o = s.utils.ServerConfig.luck_box_progressbar_back_time ? s.utils.ServerConfig.luck_box_progressbar_back_time.split(",") : this._luck_box_progressbar_back_time;
    if (s.utils.luckBoxShowCount > e.length - 1) {
      s.utils.luckBoxShowCount = 0;
    }
    d.default.showLog("幸运宝箱显示次数：" + s.utils.luckBoxShowCount);
    this._luck_box_ad_type = e[s.utils.luckBoxShowCount];
    this._delay_show_btn_time = i[s.utils.luckBoxShowCount];
    this._luck_box_progressbar_back_time = o[s.utils.luckBoxShowCount];
    if (s.utils.ServerConfig.luck_box_show_ad_progress_percent) {
      var n = s.utils.ServerConfig.luck_box_show_ad_progress_percent.split(",");
      this._showAdProgress = n[s.utils.luckBoxShowCount];
    } else {
      switch (this._luck_box_ad_type) {
        case "1":
        case "5":
          this._showAdProgress = 0.45;
          break;
        case "2":
          this._showAdProgress = 0.3;
          break;
        case "3":
        case "4":
          this._showAdProgress = 0.85;
          break;
        default:
          this._showAdProgress = 0.45;
      }
    }
    d.default.showLog("幸运宝箱显示类型：" + this._luck_box_ad_type + " #showBtnTime=" + this._delay_show_btn_time + " #progressbarBackTime=" + this._luck_box_progressbar_back_time);
    if (this._luck_box_ad_type != "4") {
      this.scheduleOnce(function () {
        if (t.btnLabel.node && cc.isValid(t.btnLabel.node)) {
          t.btnLabel.node.active = true;
          t.btnLabel.node.runAction(cc.fadeIn(0.3));
        }
      }, this._delay_show_btn_time);
    }
    if (s.utils.getConfigBoolValue("luck_box_video_icon_is_show")) {
      this.videoIcon.active = true;
    } else {
      this.videoIcon.active = false;
    }
    if (this._luck_box_ad_type == "1") {
      s.utils.adManager.HideBanner(r.BannerLocation.Game);
      if (c.default.IsIOS && c.default.IsQQ) {
        this.scheduleOnce(function () {
          if (t.clickBtn && cc.isValid(t.clickBtn)) {
            t.clickBtn.setPosition(t.clickBtn.x, t.progressBar.node.position.y - 200);
          }
        }, 10);
      }
    } else {
      this.clickBtn.getComponent(cc.Widget).isAlignBottom = false;
      this.clickBtn.getComponent(cc.Widget).updateAlignment();
      this.clickBtn.setPosition(this.clickBtn.x, this.progressBar.node.position.y - 200);
    }
  };
  e.prototype.clickBtnTouchCancel = function () {
    var t = this;
    clearTimeout(this._timetaskId);
    this._timetaskId = setTimeout(function () {
      t._openSlowDown = true;
    }, 1000 * this._luck_box_progressbar_back_time);
  };
  e.prototype.update = function (t) {
    if (this.progressBar.progress > 0 && this.progressBar.progress < 1 && this._openSlowDown && !this._cancelSlowDown) {
      this.progressBar.progress -= t * this._slowDownSpeed;
      if (this.progressBar.progress <= 0) {
        this.progressBar.progress = 0;
      }
    }
  };
  e.prototype.onEnable = function () {
    var t;
    t = cc.winSize.height < cc.winSize.width ? cc.winSize.width / 1920 * 0.6 : cc.winSize.width / 1080;
    this.panel.scale = t;
  };
  e.prototype.onDestroy = function () {
    s.utils.adManager.HideBanner(r.BannerLocation.Game);
    s.utils.hideRecommendGamesBanner();
    if (s.utils.rewardLuckBoxPanelCloseFunc) {
      s.utils.rewardLuckBoxPanelCloseFunc();
      s.utils.rewardBoxPanelCloseFunc = null;
    } else {
      if (s.utils.rewardCloseFunc) {
        s.utils.rewardCloseFunc();
      }
      s.utils.rewardCloseFunc = null;
    }
  };
  e.prototype.onClose = function () {
    var t = this;
    this.panel.runAction(cc.sequence(cc.scaleTo(0.3, 0).easing(cc.easeBackIn()), cc.callFunc(function () {
      t.node.destroy();
    })));
  };
  e.prototype.onBtnClick = function () {
    var t = this;
    this._openSlowDown = false;
    if (this.progressBar.progress < 1) {
      this.progressBar.progress += 0.1;
      if (this.progressBar.progress >= 1) {
        this.progressBar.progress = 1;
        this.openLuckBox();
      }
    }
    if (this.videoIcon.active && !this._videoIsPlay) {
      this._videoIsPlay = true;
      s.utils.adManager.ShowVideo(function (e, i) {
        var o;
        if (c.default.IsDouyin) {
          if (e) {
            s.utils.showMsg("获得奖励! +" + t.rewardValue);
            (o = new r.YZ_Reward()).rewardValue = t.rewardValue;
            if (t.rewardCallFunc) {
              t.rewardCallFunc(o);
            }
            t.onClose();
          } else {
            t._videoIsPlay = false;
            s.utils.showMsg(i || "视频加载失败！");
          }
        } else {
          s.utils.showMsg("获得奖励! +" + t.rewardValue);
          (o = new r.YZ_Reward()).rewardValue = t.rewardValue;
          if (t.rewardCallFunc) {
            t.rewardCallFunc(o);
          }
          t.onClose();
        }
      });
    }
    if (this.progressBar.progress >= this._showAdProgress && !this._isShowAd) {
      this._isShowAd = true;
      switch (this._luck_box_ad_type) {
        case "1":
          d.default.showLog("服务器配置幸运宝箱展示-banner广告！");
          s.utils.adManager.ShowBanner(r.BannerLocation.Game);
          setTimeout(function () {
            if (t.clickBtn && cc.isValid(t.clickBtn)) {
              t.clickBtn.setPosition(t.clickBtn.x, t.progressBar.node.position.y - 200);
            }
          }, 900);
          break;
        case "2":
          d.default.showLog("服务器配置幸运宝箱展示-插屏广告！");
          s.utils.adManager.ShowInterstitial();
          break;
        case "3":
          d.default.showLog("服务器配置幸运宝箱展示-盒子广告！");
          s.utils.adManager.ShowAppBox();
          break;
        case "4":
          d.default.showLog("服务器配置幸运宝箱展示-视频广告！");
          this.videoIcon.active = true;
          this._cancelSlowDown = true;
          this.scheduleOnce(function () {
            if (t.btnLabel.node && cc.isValid(t.btnLabel.node)) {
              t.btnLabel.node.active = true;
              t.btnLabel.node.runAction(cc.fadeIn(0.3));
            }
          }, this._delay_show_btn_time);
          break;
        case "5":
          d.default.showLog("服务器配置幸运宝箱展示-互推banner广告！");
          s.utils.showRecommendGamesBanner();
          break;
        default:
          d.default.showLog("服务器配置幸运宝箱展示banner广告！");
          s.utils.adManager.ShowBanner(r.BannerLocation.Game);
          setTimeout(function () {
            if (t.clickBtn && cc.isValid(t.clickBtn)) {
              t.clickBtn.setPosition(t.clickBtn.x, t.progressBar.node.position.y - 200);
            }
          }, 500);
      }
    }
  };
  e.prototype.openLuckBox = function () {
    if (s.utils.getConfigBoolValue("luck_box_play_video")) {
      this.onPlayVideo();
      this.onClose();
    } else {
      s.utils.showMsg("获得奖励! +" + this.rewardValue);
      var t = new r.YZ_Reward();
      t.rewardValue = this.rewardValue;
      if (this.rewardCallFunc) {
        this.rewardCallFunc(t);
      }
      this.onClose();
    }
  };
  e.prototype.onHideBtn = function () {
    this.onClose();
  };
  e.prototype.onPlayVideo = function () {
    var t = this;
    s.utils.adManager.ShowVideo(function (e) {
      if (e) {
        s.utils.showMsg("获得奖励! +" + t.rewardValue);
        t.rewardValue = t.rewardValue;
        l.default.SendEvent("幸运宝箱-获取奖励成功！");
      } else {
        s.utils.showMsg("获得奖励! +" + t.rewardValue);
        l.default.SendEvent("幸运宝箱-视频播放失败！");
      }
      var i = new r.YZ_Reward();
      i.rewardValue = t.rewardValue;
      if (t.rewardCallFunc) {
        t.rewardCallFunc(i);
      }
      t.onClose();
    });
  };
  a([f(cc.Node)], e.prototype, "showVideoBtn", undefined);
  a([f(cc.Node)], e.prototype, "clickBtn", undefined);
  a([f(cc.Label)], e.prototype, "btnLabel", undefined);
  a([f(cc.Node)], e.prototype, "panel", undefined);
  a([f(cc.Node)], e.prototype, "videoIcon", undefined);
  a([f(cc.ProgressBar)], e.prototype, "progressBar", undefined);
  a([f(cc.Node)], e.prototype, "boxNode", undefined);
  return a([h], e);
}(cc.Component);
exports.default = _;