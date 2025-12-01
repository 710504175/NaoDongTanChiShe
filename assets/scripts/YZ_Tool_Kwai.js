var o = this && this.__decorate || function (t, e, i, o) {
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
var n = require("./PlatUtils");
var a = require("./Utils");
var s = require("./YouWanAnalytics");
var r = require("./YwLogUtils");
var l = cc._decorator;
var c = l.ccclass;
l.property;
var d = "";
var u = function () {
  function t() {
    this._recorder = null;
    this._videoPath = null;
    this._shareCallback = null;
    this.recorderStarTime = 0;
    this.isAutoShare = true;
    this.isClickEnd = false;
    this._serverConfig = null;
    this._sysInfo = {};
    this._uid = "0";
    this._service_uid = "0";
    this._loginTime = 0;
    this._loginInterval = 30;
    this._reportLoginTime = 0;
    this._reportLoginInterval = 30;
    this.isReport = false;
    this.kwaigame = window.ks;
    this._canShowRecord = false;
  }
  Object.defineProperty(t.prototype, "ServerConfig", {
    get: function () {
      return this._serverConfig;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "SysInfo", {
    get: function () {
      return this._sysInfo;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.gameVersion = function () {
    return a.utils.config.kwaiConfig.version;
  };
  Object.defineProperty(t.prototype, "uid", {
    get: function () {
      return "0";
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.init = function (t) {
    if (n.default.IsKwai) {
      if (t) {
        var e = JSON.parse(t);
        if (e && e.kwai) {
          r.default.showLog("本地配置数据:" + JSON.stringify(e.kwai));
          d = JSON.stringify(e.kwai);
        }
      }
      s.default.login(function (t, e) {
        if (t) {
          r.default.showLog("快手服务器配置数据获取成功:" + JSON.stringify(a.utils.ServerConfig));
        } else {
          r.default.showLog("快手服务器配置数据获取失败, 使用本地配置! erroMsg=" + e);
        }
        if (a.utils.configIsNotNull()) {
          if (a.utils.checkConfigHasKey("shares")) {
            if (a.utils.getConfigByKey("shares").sy_title) {
              a.utils.config.otherconfig.shareTitle = a.utils.getConfigByKey("shares").sy_title;
            }
            if (a.utils.getConfigByKey("shares").sy_img) {
              a.utils.config.otherconfig.shareImgUrl = a.utils.getConfigByKey("shares").sy_img;
            }
          }
          if (a.utils.checkConfigHasKey("is_local_pos_id") && a.utils.getConfigBoolValue("is_local_pos_id")) {
            r.default.showLog("使用本地配置的广告ID");
          } else {
            r.default.showLog("使用服务器下发的广告ID");
            a.utils.config.kwaiConfig.videoId = a.utils.getConfigStringValue("reward_video_pos_id", a.utils.config.wechatconfig.videoId);
            a.utils.config.kwaiConfig.insertId = a.utils.getConfigStringValue("interstitial_pos_id", a.utils.config.kwaiConfig.insertId);
          }
        } else {
          a.utils.ServerConfig = JSON.parse(d);
        }
        a.utils.emitServerInitEvent();
      });
      this.initRecord();
    }
  };
  t.prototype.readyGo = function () {
    this.kwaigame.readyGo();
  };
  t.prototype.initRecord = function () {
    var t = this;
    if (this.checkCanShowRecored()) {
      this._recorder = this.kwaigame.createMediaRecorder();
      if (this._recorder) {
        this._recorder.init({
          callback: function (e) {
            if (e) {
              r.default.showLog("录屏初始化失败: " + JSON.stringify(e));
              return void (t._recorder = null);
            }
            r.default.showLog("录屏初始化成功");
          }
        });
        this._recorder.onError({
          listener: function (t) {
            a.utils.isRecording = false;
            cc.game.emit("YZ_CommonMessage", {
              type: "YZ_RecordEnd"
            });
            r.default.showLog("录屏终止: " + JSON.stringify(t));
          }
        });
      }
    } else {
      r.default.showLog("当前平台不支持录屏组件！");
    }
  };
  t.prototype.share = function (t) {
    if (n.default.IsKwai) {
      this._shareCallback = t;
      if (this.recorderStarTime > 0) {
        this.shareVideo();
      } else {
        this.shareImage();
      }
    }
  };
  t.prototype.checkCanShowRecored = function () {
    return false;
  };
  t.prototype.shareVideo = function () {
    var t = this;
    if (this._recorder) {
      if (!this._canShowRecord) {
        return void (this._shareCallback && this._shareCallback(false, "录屏时间不足!"));
      }
      this._recorder.publishVideo({
        callback: function (e) {
          if (e) {
            r.default.showLog("分享录屏失败: " + JSON.stringify(e));
            return void (t._shareCallback && t._shareCallback(false, "分享录屏失败!"));
          }
          t._canShowRecord = false;
          r.default.showLog("分享录屏成功");
          if (t._shareCallback) {
            t._shareCallback(true, "分享录屏成功!");
          }
        }
      });
    } else {
      if (this.checkCanShowRecored()) {
        r.default.showLog("当前平台不支持录屏组件！");
      } else {
        r.default.showLog("录屏初始化失败！");
      }
      if (this._shareCallback) {
        this._shareCallback(false, "分享录屏失败!");
      }
    }
  };
  t.prototype.recordStart = function () {
    var t = this;
    if (this._recorder) {
      this._recorder.start({
        callback: function (e) {
          if (e) {
            a.utils.isRecording = false;
            return void r.default.showLog("开始录屏失败: " + JSON.stringify(e));
          }
          t._canShowRecord = false;
          a.utils.isRecording = true;
          t.recorderStarTime = new Date().getTime();
          cc.game.emit("YZ_CommonMessage", {
            type: "YZ_RecordStart"
          });
          r.default.showLog("开始录屏成功");
        }
      });
    }
  };
  t.prototype.recordEnd = function () {
    var t = this;
    if (this._recorder) {
      this._recorder.stop({
        callback: function (e) {
          a.utils.isRecording = false;
          cc.game.emit("YZ_CommonMessage", {
            type: "YZ_RecordEnd"
          });
          t._canShowRecord = false;
          if (e) {
            r.default.showLog("停止录屏失败: " + JSON.stringify(e));
          } else {
            r.default.showLog("停止录屏成功");
            var i = (new Date().getTime() - t.recorderStarTime) / 1000;
            if (i > 3) {
              t._canShowRecord = true;
              r.default.showLog("录屏时间大于3秒", i, " isClickEnd=", t.isClickEnd);
              if (t.isAutoShare) {
                if (t.isClickEnd) {
                  t.shareVideo();
                  t._shareCallback = null;
                } else if (a.utils.checkResultShow(1)) {
                  r.default.showLog("满足自动分享条件，弹出分享窗口！");
                  if (a.utils.rewardCloseFunc == null) {
                    a.utils.rewardValue = 0;
                    a.utils.showShareRecordPanel();
                  }
                } else if (i > 100 && a.utils.rewardCloseFunc == null) {
                  a.utils.rewardValue = 0;
                  a.utils.showShareRecordPanel();
                }
              } else {
                t.isAutoShare = true;
              }
            } else {
              t.isClickEnd;
              r.default.showLog("录屏时间小于3秒，录录屏地址置空！");
            }
          }
        }
      });
    }
  };
  t.prototype.shareImage = function () {
    this.kwaigame.shareToMsg(this._getShareInfo());
  };
  t.prototype._getShareInfo = function () {
    var t = this;
    var e = {};
    e.title = a.utils.config.otherconfig.shareTitle;
    e.desc = a.utils.config.otherconfig.shareDesc ? a.utils.config.otherconfig.shareDesc : a.utils.config.otherconfig.shareTitle;
    e.iconUrl = a.utils.config.otherconfig.shareIcon ? a.utils.config.otherconfig.shareIcon : a.utils.config.otherconfig.shareImgUrl;
    e.imageUrl = a.utils.config.otherconfig.shareImgUrl;
    e.extension = {
      isShare: "share"
    };
    e.response = function (e) {
      r.default.showLog("分享完成: " + JSON.stringify(e));
      if (t._shareCallback) {
        t._shareCallback(true, "分享成功!");
      }
    };
    return e;
  };
  t.prototype.postLevel = function () {};
  t.prototype.sendEvent = function () {};
  t.prototype._compareVersion = function (t, e) {
    return parseInt(t.split(".").join("")) >= parseInt(e.split(".").join(""));
  };
  t.prototype.getDeviceInfo = function (t) {
    return new Promise(function (e) {
      var i = ks.getSystemInfoSync();
      r.default.showLog("getDeviceInfo :");
      t.device_model = i.model;
      t.device_manufactory = i.brand;
      t.screen_height = i.screenHeight;
      t.screen_width = i.screenWidth;
      t.language = i.language;
      t.os = i.platform;
      t.os_version_release = i.system;
      t.host = i.host;
      t.kyx_app_id = a.utils.config.kwaiConfig.appID;
      e(t);
    });
  };
  return o([c], t);
}();
exports.default = u;