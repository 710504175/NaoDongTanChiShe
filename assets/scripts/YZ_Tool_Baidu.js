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
var n = this && this.__awaiter || function (t, e, i, o) {
  return new (i || (i = Promise))(function (n, a) {
    function s(t) {
      try {
        l(o.next(t));
      } catch (e) {
        a(e);
      }
    }
    function r(t) {
      try {
        l(o.throw(t));
      } catch (e) {
        a(e);
      }
    }
    function l(t) {
      var e;
      if (t.done) {
        n(t.value);
      } else {
        (e = t.value, e instanceof i ? e : new i(function (t) {
          t(e);
        })).then(s, r);
      }
    }
    l((o = o.apply(t, e || [])).next());
  });
};
var a = this && this.__generator || function (t, e) {
  var i;
  var o;
  var n;
  var a;
  var s = {
    label: 0,
    sent: function () {
      if (1 & n[0]) {
        throw n[1];
      }
      return n[1];
    },
    trys: [],
    ops: []
  };
  a = {
    next: r(0),
    throw: r(1),
    return: r(2)
  };
  if (typeof Symbol == "function") {
    a[Symbol.iterator] = function () {
      return this;
    };
  }
  return a;
  function r(t) {
    return function (e) {
      return l([t, e]);
    };
  }
  function l(a) {
    if (i) {
      throw new TypeError("Generator is already executing.");
    }
    for (; s;) {
      try {
        i = 1;
        if (o && (n = 2 & a[0] ? o.return : a[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, a[1])).done) {
          return n;
        }
        o = 0;
        if (n) {
          a = [2 & a[0], n.value];
        }
        switch (a[0]) {
          case 0:
          case 1:
            n = a;
            break;
          case 4:
            s.label++;
            return {
              value: a[1],
              done: false
            };
          case 5:
            s.label++;
            o = a[1];
            a = [0];
            continue;
          case 7:
            a = s.ops.pop();
            s.trys.pop();
            continue;
          default:
            if (!(n = (n = s.trys).length > 0 && n[n.length - 1]) && (a[0] === 6 || a[0] === 2)) {
              s = 0;
              continue;
            }
            if (a[0] === 3 && (!n || a[1] > n[0] && a[1] < n[3])) {
              s.label = a[1];
              break;
            }
            if (a[0] === 6 && s.label < n[1]) {
              s.label = n[1];
              n = a;
              break;
            }
            if (n && s.label < n[2]) {
              s.label = n[2];
              s.ops.push(a);
              break;
            }
            if (n[2]) {
              s.ops.pop();
            }
            s.trys.pop();
            continue;
        }
        a = e.call(t, s);
      } catch (r) {
        a = [6, r];
        o = 0;
      } finally {
        i = n = 0;
      }
    }
    if (5 & a[0]) {
      throw a[1];
    }
    return {
      value: a[0] ? a[1] : undefined,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
var s = require("./PlatUtils");
var r = require("./Utils");
var l = require("./YZ_Constant");
var c = require("./YZ_LocalStorage");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = "https://report.youletd.com/gss?";
var _ = "";
var p = function () {
  function t() {
    this._recorder = null;
    this._recommendationButton = null;
    this._videoPath = null;
    this._serverConfig = null;
    this._shareCallback = null;
    this.swan = window.swan;
    this._sysInfo = {};
    this._uid = "0";
    this._service_uid = "0";
    this._loginTime = 0;
    this._loginInterval = 30;
    this._reportLoginTime = 0;
    this._reportLoginInterval = 30;
    this.isReport = false;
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
    return r.utils.config.baiduconfig.version;
  };
  Object.defineProperty(t.prototype, "uid", {
    get: function () {
      return "0";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "serviceId", {
    get: function () {
      if (this._service_uid != "0") {
        return this._service_uid;
      } else {
        this.reportLogin();
        return "0";
      }
    },
    enumerable: false,
    configurable: true
  });
  t.prototype._login = function () {
    return n(this, undefined, undefined, function () {
      var t;
      var e;
      return a(this, function () {
        t = new Date().getTime();
        if ((e = (t - this._loginTime) / 1000) > 0 && e < 30) {
          d.default.showLog("登录请求间隔小于：" + this._loginInterval + "秒");
          return [2];
        } else {
          this._loginTime = t;
          d.default.showLog("baidu暂时不获取uid，uid全部为0");
          this._uid = "0";
          return [2];
        }
      });
    });
  };
  t.prototype.reportLogin = function () {
    var t = this;
    if (!this.isReport) {
      this.isReport = true;
      var e = this;
      var i = new Date().getTime();
      var o = (i - e._reportLoginTime) / 1000;
      console.log(i, i - e._reportLoginTime, o);
      if (o > 0 && o < 30) {
        d.default.showLog("上报登录获取UID小于：" + e._reportLoginInterval + "秒");
      } else {
        e._reportLoginTime = i;
        r.utils.commomHttpRequest("https://apps.youlesp.com/gss?m=login&device_data=0", function (i, o) {
          if (i) {
            if (o) {
              var n = JSON.parse(o);
              d.default.showLog("data=" + o);
              d.default.showLog("result=" + n);
              d.default.showLog("result.uid=" + n.uid);
              if (n.uid) {
                e._service_uid = "" + n.uid;
                console.log("self._service_uid:" + e._service_uid);
                d.default.showLog("服务器请求登录成功! _service_uid=" + e._service_uid);
                c.default.setItem(l.default.ST_SERVICE_UID, e._service_uid);
              }
            }
          } else {
            d.default.showLog("获取数据失败1");
          }
          t.isReport = false;
        });
      }
    }
  };
  t.prototype.init = function (t) {
    var e = this;
    if (s.default.IsBaidu) {
      if (t) {
        var i = JSON.parse(t);
        if (i && i.baidu) {
          _ = JSON.stringify(i.baidu);
        }
      }
      this._service_uid = c.default.getItem(l.default.ST_SERVICE_UID);
      this._service_uid = this._service_uid ? this._service_uid : "0";
      this._sysInfo = this.swan.getSystemInfoSync();
      if (this._sysInfo) {
        d.default.showLog("百度小游戏平台信息: ", JSON.stringify(this._sysInfo));
      } else {
        d.default.showLog("系统信息获取失败!");
      }
      this._loadConfig();
      if (this.canRecord()) {
        this._recorder = this.swan.getVideoRecorderManager();
        if (this._recorder) {
          this._recorder.onStart(function (t) {
            d.default.showLog("开始录屏回调: ", t);
            r.utils.isRecording = true;
            cc.game.emit("YZ_CommonMessage", {
              type: "YZ_RecordStart"
            });
          });
          this._recorder.onStop(function (t) {
            d.default.showLog("结束录屏回调: ", t.videoPath);
            r.utils.isRecording = false;
            e._videoPath = t.videoPath;
            cc.game.emit("YZ_CommonMessage", {
              type: "YZ_RecordEnd"
            });
          });
          this._recorder.onError(function (t) {
            r.utils.isRecording = false;
            if (t) {
              d.default.showLog("录屏出错 : ", t.errCode, t.errMsg);
              cc.game.emit("YZ_CommonMessage", {
                type: "YZ_RecordEnd"
              });
            }
          });
        }
      }
      this.swan.showShareMenu();
      this.swan.onShareAppMessage(function () {
        return e._getShareInfo();
      });
    }
  };
  t.prototype._loadConfig = function () {
    var t = this;
    if (s.default.IsBaidu) {
      r.utils.commomHttpRequest("https://apps.youlesp.com/gss?m=g", function (e, i) {
        if (e) {
          d.default.showLog("百度服务器配置数据获取成功: data = ", i);
          if (i) {
            var o = JSON.parse(i);
            if (o) {
              if (r.utils.DebugLoacalConfig) {
                cc.warn("开启了本地数据测试，使用本地配置!");
              } else {
                t._serverConfig = o;
              }
            } else {
              d.default.showLog("百度服务器配置数据不是合法的JSON数据, 使用本地配置!");
            }
          }
        } else {
          d.default.showLog("百度服务器配置数据获取失败, 使用本地配置!");
        }
        if (t._serverConfig) {
          if (t._serverConfig.is_local_pos_id) {
            d.default.showLog("使用本地配置的广告ID");
          } else {
            d.default.showLog("使用服务器下发的广告id");
            r.utils.config.baiduconfig.bannerId = t._serverConfig.banner_pos_id;
            r.utils.config.baiduconfig.videoId = t._serverConfig.reward_video_pos_id;
          }
        } else {
          t._serverConfig = JSON.parse(_);
        }
        r.utils.emitServerInitEvent();
      });
    }
  };
  t.prototype.showRecommendationButton = function (t) {
    var e = this;
    var i = t;
    if (s.default.IsBaidu && this.canShowRecommendButton()) {
      d.default.showLog("创建并显示");
      this._recommendationButton = this.swan.createRecommendationButton({
        type: "list",
        style: {
          left: -300,
          top: -300
        }
      });
      if (this._recommendationButton) {
        this._recommendationButton.onLoad(function () {
          e._recommendationButton.show();
          e._setRecommendBtnStyle(e._recommendationButton, i);
        });
        this._recommendationButton.onError(function (t) {
          if (t) {
            d.default.showLog("交叉推广按钮出错 : ", t.errCode, t.errMsg);
          }
        });
        this._recommendationButton.load();
      }
      return this._recommendationButton;
    } else {
      return null;
    }
  };
  t.prototype._setRecommendBtnStyle = function (t, e) {
    if (t) {
      var i = 0;
      var o = 0;
      if (e) {
        d.default.showLog("params:", e);
        if (e.left) {
          i = e.left / cc.view.getDesignResolutionSize().width * this._sysInfo.screenWidth;
        } else if (e.right) {
          i = this._sysInfo.screenWidth - e.right / cc.view.getDesignResolutionSize().width * this._sysInfo.screenWidth - t.style.width;
        }
        if (e.top) {
          o = e.top / cc.view.getDesignResolutionSize().height * this._sysInfo.screenHeight;
        } else if (e.bottom) {
          o = this._sysInfo.screenHeight - e.bottom / cc.view.getDesignResolutionSize().height * this._sysInfo.screenHeight - t.style.height;
        }
      }
      d.default.showLog("top:" + o + "; left:" + i);
      t.style.top = o;
      t.style.left = i;
    }
  };
  t.prototype.hideRecommendationButton = function () {
    if (s.default.IsBaidu && this.canShowRecommendButton() && this._recommendationButton) {
      this._recommendationButton.hide();
    }
  };
  t.prototype.recordStart = function () {
    if (s.default.IsBaidu && this.canRecord()) {
      d.default.showLog("开始录屏");
      if (this._recorder) {
        this._recorder.start({
          duration: 120
        });
      }
    }
  };
  t.prototype.recordEnd = function () {
    if (s.default.IsBaidu && this.canRecord()) {
      d.default.showLog("结束录屏");
      if (this._recorder) {
        this._recorder.stop();
      }
    }
  };
  t.prototype.shareVideo = function () {
    if (s.default.IsBaidu && this._videoPath) {
      var t = this;
      this.swan.shareVideo({
        videoPath: this._videoPath,
        success: function () {
          d.default.showLog("分享成功");
          t._videoPath = "";
          if (t._shareCallback) {
            t._shareCallback(true);
          }
        },
        fail: function () {
          t._videoPath = "";
          d.default.showLog("分享失败");
          if (t._shareCallback) {
            t._shareCallback(false, "分享失败!");
          }
        }
      });
    }
  };
  t.prototype.shareImage = function () {
    if (s.default.IsBaidu) {
      this.swan.shareAppMessage(this._getShareInfo());
    }
  };
  t.prototype.share = function (t) {
    if (s.default.IsBaidu) {
      this._shareCallback = t;
      if (this._videoPath) {
        this.shareVideo();
      } else {
        this.shareImage();
      }
    }
  };
  t.prototype._getShareInfo = function () {
    if (s.default.IsBaidu) {
      var t = r.utils.getShareInfo();
      var e = this;
      if (t) {
        return {
          title: t.title,
          imageUrl: t.imageUrl,
          success: function () {
            if (e._shareCallback) {
              e._shareCallback(true);
            }
            d.default.showLog("分享成功!");
          },
          fail: function () {
            if (e._shareCallback) {
              e._shareCallback(false, "分享失败!");
            }
            d.default.showLog("分享失败!");
          }
        };
      }
    }
    return {};
  };
  t.prototype.canRecord = function () {
    return !!s.default.IsBaidu && !!this._sysInfo && this._compareVersion(this._sysInfo.SDKVersion, "1.4.1") && s.default.IsAndroid;
  };
  t.prototype.canShowRecommendButton = function () {
    return !!s.default.IsBaidu && !!this._sysInfo && this._compareVersion(this._sysInfo.SDKVersion, "1.5.2") && s.default.IsAndroid;
  };
  t.prototype.canShowFavoriteGuide = function () {
    return !!s.default.IsBaidu && !!this._sysInfo && this._compareVersion(this._sysInfo.SDKVersion, "1.7.2");
  };
  t.prototype._compareVersion = function (t, e) {
    return parseInt(t.split(".").join("")) >= parseInt(e.split(".").join(""));
  };
  t.prototype.navigateToMiniGame = function (t, e) {
    if (s.default.IsBaidu) {
      var i = e;
      if (!t) {
        d.default.showLog("跳转ID为null");
        return void (i && i(false));
      }
      this.swan.navigateToMiniProgram({
        appKey: t,
        path: "",
        extraData: {},
        success: function () {
          d.default.showLog("跳转成功！");
          if (i) {
            i(true);
          }
        },
        fail: function () {
          d.default.showLog("跳转失败!");
          if (i) {
            i(false);
          }
        }
      });
    }
  };
  t.prototype.postData = function (t) {
    if (s.default.IsBaidu) {
      var e = r.utils.config.baiduconfig.appID;
      var i = f + " + m=jump + &app_id=" + e + "&uid=0&channel=baidu&jump_app_id=" + t;
      d.default.showLog("上报数据, url=", i);
      r.utils.commomHttpRequest(i, function (t) {
        if (t) {
          d.default.showLog("数据上报成功！");
        } else {
          d.default.showLog("数据上报失败！");
        }
      });
    }
  };
  t.prototype.getRecommondGameList = function () {
    if (s.default.IsBaidu && r.utils.Tool_Baidu && r.utils.Tool_Baidu.ServerConfig) {
      return r.utils.Tool_Baidu.ServerConfig.jump_list;
    } else {
      return null;
    }
  };
  t.prototype.postLevel = function (t, e, i) {
    if (s.default.IsBaidu) {
      var o = f + "m=rlevel&level_id=" + t + "&level_name=" + encodeURIComponent(i) + "&status=" + e;
      r.utils.commomHttpRequest(o, function (t) {
        if (t) {
          d.default.showLog("关卡数据上报成功！");
        } else {
          d.default.showLog("关卡数据上报失败！");
        }
      }.bind(this));
    }
  };
  t.prototype.sendEvent = function (t) {
    if (s.default.IsBaidu) {
      var e = f + "m=revent&event=" + encodeURIComponent(t);
      r.utils.commomHttpRequest(e, function (t) {
        if (t) {
          d.default.showLog("上报自定义事件成功！");
        } else {
          d.default.showLog("上报自定义事件失败！");
        }
      }.bind(this));
    }
  };
  t.prototype.showToast = function (t) {
    if (s.default.IsBaidu) {
      swan.showToast({
        title: t,
        icon: "none",
        duration: 2000,
        success: function (t) {
          console.log("" + t);
        },
        fail: function () {
          console.log("showToast调用失败");
        }
      });
    }
  };
  return o([h], t);
}();
exports.default = p;