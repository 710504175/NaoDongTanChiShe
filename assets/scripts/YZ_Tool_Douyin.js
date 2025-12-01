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
var d = require("./YouWanAnalytics");
var u = require("./YwLogUtils");
var h = cc._decorator;
var f = h.ccclass;
h.property;
var _ = "";
var p = function () {
  function t() {
    this._recorder = null;
    this._videoPath = null;
    this._shareCallback = null;
    this.recorderStarTime = 0;
    this.isAutoShare = true;
    this.isClickEnd = false;
    this.isNewsArticleLite = false;
    this.tt = window.tt;
    this._uid = "0";
    this._service_uid = "0";
    this._loginTime = 0;
    this._loginInterval = 30;
    this._reportLoginTime = 0;
    this._reportLoginInterval = 30;
    this.isReport = false;
    this._jumpIds = "";
    this._sysInfo = null;
    this.is_auto_share_video = false;
    this.recored_share_count = 0;
    this.appLaunchOptions = [];
  }
  t.prototype.gameVersion = function () {
    return r.utils.config.douyinconfig.version;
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
          u.default.showLog("登录请求间隔小于：" + this._loginInterval + "秒");
          return [2];
        } else {
          this._loginTime = t;
          u.default.showLog("douying暂时不获取uid，uid全部为0");
          this._uid = "0";
          return [2];
        }
      });
    });
  };
  t.prototype.login = function () {
    var t = this;
    u.default.showLog("douying login");
    tt.login({
      withRealNameAuthenticationInfo: true,
      success: function () {
        u.default.showLog("登录成功");
        tt.getUserInfo({
          withRealNameAuthenticationInfo: true,
          success: function (e) {
            u.default.showLog("getUserInfo 调用成功", e.userInfo);
            if (e.userInfo) {
              if (e.userInfo.realNameAuthenticationStatus && e.userInfo.realNameAuthenticationStatus == "uncertified") {
                u.default.showLog("getUserInfo 用户未进行实名制！");
                t.realNameAuth();
              } else if (e.userInfo.realNameAuthenticationStatus && e.userInfo.realNameAuthenticationStatus == "certified") {
                u.default.showLog("getUserInfo 用户已实名制！");
                cc.game.emit(l.default.ST_LOGIN_SUCCESS);
              } else {
                cc.game.emit(l.default.ST_LOGIN_FAIL);
              }
            }
          },
          fail: function (t) {
            u.default.showLog("getUserInfo 调用失败", t.errMsg);
          }
        });
      },
      fail: function () {
        cc.game.emit(l.default.ST_LOGIN_FAIL);
        t.showToast("登录失败！");
      }
    });
  };
  t.prototype.realNameAuth = function () {
    var t = this;
    u.default.showLog("douying realNameAuth");
    tt.authenticateRealName({
      success: function () {
        u.default.showLog("用户实名认证成功");
        cc.game.emit(l.default.ST_LOGIN_SUCCESS);
      },
      fail: function (e) {
        t.showToast("实名制认证失败，请稍后重试！");
        cc.game.emit(l.default.ST_LOGIN_FAIL);
        u.default.showLog("用户实名认证失败", e.errMsg);
      }
    });
  };
  t.prototype.reportLogin = function () {
    var t = this;
    if (!this.isReport) {
      this.isReport = true;
      var e = this;
      var i = new Date().getTime();
      var o = (i - e._reportLoginTime) / 1000;
      if (o > 0 && o < 30) {
        u.default.showLog("上报登录获取UID小于：" + e._reportLoginInterval + "秒");
      } else {
        e._reportLoginTime = i;
        r.utils.commomHttpRequest("https://apps.youlesp.com/gss?m=login&device_data=0", function (i, o) {
          if (i) {
            if (o) {
              var n = JSON.parse(o);
              u.default.showLog("data=" + o);
              u.default.showLog("result=" + n);
              u.default.showLog("result.uid=" + n.uid);
              if (n.uid) {
                e._service_uid = "" + n.uid;
                u.default.showLog("服务器请求登录成功! _service_uid=" + e._service_uid);
                c.default.setItem(l.default.ST_SERVICE_UID, e._service_uid);
              }
            }
          } else {
            u.default.showLog("获取数据失败1");
          }
          t.isReport = false;
        });
      }
    }
  };
  t.prototype.init = function (t) {
    var e = this;
    if (s.default.IsDouyin) {
      if (t) {
        var i = JSON.parse(t);
        if (i && i.toutiao) {
          u.default.showLog("本地配置数据:" + JSON.stringify(i.toutiao));
          _ = JSON.stringify(i.toutiao);
        }
      }
      this._sysInfo = this.tt.getSystemInfoSync();
      u.default.showLog("抖音平台信息：" + JSON.stringify(this._sysInfo));
      if (this._sysInfo && this._sysInfo.appName && this._sysInfo.appName == "news_article_lite") {
        this.isNewsArticleLite = true;
      }
      d.default.login(function (t, e) {
        if (t) {
          u.default.showLog("头条服务器配置数据获取成功:" + JSON.stringify(r.utils.ServerConfig));
        } else {
          u.default.showLog("头条服务器配置数据获取失败, 使用本地配置! erroMsg=" + e);
        }
        if (r.utils.configIsNotNull()) {
          if (r.utils.checkConfigHasKey("shares")) {
            if (r.utils.getConfigByKey("shares").sy_title) {
              r.utils.config.otherconfig.shareTitle = r.utils.getConfigByKey("shares").sy_title;
            }
            if (r.utils.getConfigByKey("shares").sy_img) {
              r.utils.config.otherconfig.shareImgUrl = r.utils.getConfigByKey("shares").sy_img;
            }
          }
          if (r.utils.checkConfigHasKey("is_local_pos_id") && r.utils.getConfigBoolValue("is_local_pos_id")) {
            u.default.showLog("使用本地配置的广告ID");
          } else {
            u.default.showLog("使用服务器下发的广告ID");
            r.utils.config.douyinconfig.videoId = r.utils.getConfigStringValue("reward_video_pos_id", r.utils.config.douyinconfig.videoId);
            r.utils.config.douyinconfig.bannerId = r.utils.getConfigStringValue("banner_pos_id", r.utils.config.douyinconfig.bannerId);
            r.utils.config.douyinconfig.insertId = r.utils.getConfigStringValue("interstitial_pos_id", r.utils.config.douyinconfig.insertId);
          }
        } else {
          r.utils.ServerConfig = JSON.parse(_);
        }
        r.utils.emitServerInitEvent();
      });
      var o = this;
      this._recorder = this.tt.getGameRecorderManager();
      if (this._recorder) {
        this._recorder.onStart(function () {
          o._videoPath = "";
          e.isClickEnd = false;
          e.is_auto_share_video = false;
          r.utils.isRecording = true;
          console.log("录屏开始>>>");
          u.default.showLog("录屏开始");
          e.recorderStarTime = new Date().getTime();
          cc.game.emit("YZ_CommonMessage", {
            type: "YZ_RecordStart"
          });
        });
        this._recorder.onStop(function (t) {
          u.default.showLog("录屏结束 :" + t.videoPath);
          r.utils.isRecording = false;
          cc.game.emit("YZ_CommonMessage", {
            type: "YZ_RecordEnd"
          });
          var i = (new Date().getTime() - e.recorderStarTime) / 1000;
          if (i > 3) {
            o._videoPath = t.videoPath;
            u.default.showLog("录屏时间大于3秒", i);
            if (e.isAutoShare) {
              if (e.isClickEnd) {
                e.shareVideo();
                e._shareCallback = null;
                e.is_auto_share_video = true;
              } else if (r.utils.checkResultShow(1)) {
                u.default.showLog("满足自动分享条件，弹出分享窗口！");
                if (r.utils.rewardCloseFunc == null) {
                  r.utils.rewardValue = 0;
                  r.utils.showShareRecordPanel();
                }
              }
            } else {
              e.isAutoShare = true;
            }
          } else {
            if (e.isClickEnd) {
              e.tt.showToast({
                title: "录屏时间小于3秒!",
                icon: "fail",
                duration: 2000,
                success: function (t) {
                  console.log("" + t);
                },
                fail: function () {
                  console.log("showToast调用失败");
                }
              });
            }
            o._videoPath = "";
            u.default.showLog("录屏时间小于3秒，录录屏地址置空！");
          }
        });
      }
      this.tt.showShareMenu({
        withShareTicket: false
      });
      this.tt.onShareAppMessage(function () {
        return o._getShareInfo();
      });
      r.utils.registerServerInitEvent(function () {
        if (r.utils.checkConfigHasKey("add_favorite")) {
          setTimeout(function () {
            u.default.showLog("延迟调用添加搜藏!!");
            e.showFavoriteGuide();
          }, 1000 * r.utils.getConfigFloatValue("add_favorite"));
        }
      }, this);
    }
  };
  t.prototype.showFavoriteGuide = function () {
    if (this.tt.showFavoriteGuide) {
      this.tt.showFavoriteGuide({
        type: "bar",
        content: "一键添加到我的小程序",
        position: r.utils.getConfigStringValue("favorite_type", "bottom"),
        success: function () {
          u.default.showLog("引导组件展示成功");
        },
        fail: function (t) {
          u.default.showLog("引导组件展示失败:ero=" + JSON.stringify(t));
        }
      });
    } else {
      u.default.showLog("当前头条版本不支持添加收藏！");
    }
  };
  t.prototype.loadJumpIds = function () {
    var t = this;
    return new Promise(function (e, i) {
      cc.loader.load("game.json", function (o, n) {
        if (!o) {
          n.ttNavigateToMiniGameAppIdList.forEach(function (e) {
            t._jumpIds += e + ",";
          });
          t._jumpIds.substring(0, t._jumpIds.lastIndexOf(","));
          e();
        }
        i(o);
      });
    });
  };
  t.prototype.recordStart = function () {
    if (s.default.IsDouyin && this._recorder) {
      this._recorder.start({
        duration: r.utils.getConfigIntValue("record_duration", 120)
      });
    }
  };
  t.prototype.recordEnd = function () {
    if (s.default.IsDouyin) {
      this._recorder.stop();
    }
  };
  t.prototype.share = function (t) {
    if (s.default.IsDouyin) {
      this._shareCallback = t;
      if (this._videoPath && !r.utils.isRecording) {
        this.shareVideo();
      } else {
        this.shareImage();
      }
    }
  };
  t.prototype.shareVideo = function () {
    if (s.default.IsDouyin && this._videoPath) {
      var t = this;
      this.tt.shareAppMessage({
        channel: "video",
        extra: {
          videoPath: t._videoPath
        },
        success: function () {
          cc.log("视频分享成功!");
          if (t._shareCallback) {
            t._shareCallback(true);
          }
        },
        fail: function (e) {
          cc.log("视频分享失败!", JSON.stringify(e));
          t._videoPath = "";
          var i = "分享失败!";
          if (e && e.errMsg) {
            if (-1 != (i = e.errMsg).indexOf("fail")) {
              console.log(t._sysInfo);
              i = t._sysInfo.appName == "XiGua" ? "分享失败!" : "分享失败，录屏时间太短！";
            } else {
              i = "分享失败!";
            }
          }
          if (t._shareCallback) {
            t._shareCallback(false, i);
          }
          if (t.is_auto_share_video) {
            t.is_auto_share_video = false;
            t.tt.showToast({
              title: i,
              icon: "fail",
              duration: 2000,
              success: function (t) {
                console.log("" + t);
              },
              fail: function () {
                console.log("showToast调用失败");
              }
            });
          }
        }
      });
    }
  };
  t.prototype.shareImage = function () {
    if (s.default.IsDouyin) {
      var t = r.utils.getShareInfo();
      u.default.showLog("分享图片：title:" + t.title + "; imageUrl:" + t.imageUrl);
      if (t) {
        var e = this;
        this.tt.shareAppMessage({
          title: t.title,
          imageUrl: t.imageUrl,
          success: function () {
            u.default.showLog("图片分享成功!");
            if (e._shareCallback) {
              e._shareCallback(true);
            }
          },
          fail: function (t) {
            u.default.showLog("图片分享失败!" + JSON.stringify(t));
            if (e._shareCallback) {
              e._shareCallback(false);
            }
          }
        });
      }
    }
  };
  t.prototype.showMoreGamesButton = function (t) {
    if (s.default.IsDouyin) {
      var e = 0;
      var i = 0;
      var o = 0;
      var n = 0;
      if (cc.view.getDesignResolutionSize().width < 1080) {
        o = 188 / 1080 * this._sysInfo.screenWidth;
        n = 223 / 1080 * this._sysInfo.screenWidth;
      } else {
        o = 188 / cc.view.getDesignResolutionSize().width * this._sysInfo.screenWidth;
        n = 223 / cc.view.getDesignResolutionSize().width * this._sysInfo.screenWidth;
      }
      if (t) {
        if (t.left) {
          e = t.left / cc.view.getDesignResolutionSize().width * this._sysInfo.screenWidth;
        } else if (t.right) {
          e = this._sysInfo.screenWidth - t.right / cc.view.getDesignResolutionSize().width * this._sysInfo.screenWidth - o;
        }
        if (t.top) {
          i = t.top / cc.view.getDesignResolutionSize().height * this._sysInfo.screenHeight;
        } else if (t.bottom) {
          i = this._sysInfo.screenHeight - t.bottom / cc.view.getDesignResolutionSize().height * this._sysInfo.screenHeight - n;
        }
      }
      u.default.showLog("更多游戏按钮参数：left:" + e + "; top:" + i + "; width:" + o + "; height:" + n);
      return this.tt.createMoreGamesButton({
        type: "image",
        image: "img/more_game.png",
        style: {
          left: e,
          top: i,
          width: o,
          height: n,
          lineHeight: 40,
          backgroundColor: "#ff0000",
          textColor: "#ffffff",
          textAlign: "center",
          fontSize: 16,
          borderRadius: 4,
          borderWidth: 0,
          borderColor: "#ff0000"
        },
        appLaunchOptions: [],
        onNavigateToMiniGame: function (t) {
          u.default.showLog("跳转其他小游戏" + t);
          if (t) {
            t.errCode;
          }
        }
      });
    }
  };
  t.prototype._getShareInfo = function () {
    if (s.default.IsDouyin) {
      var t = r.utils.getShareInfo();
      if (t) {
        return {
          title: t.title,
          imageUrl: t.imageUrl,
          success: function () {
            u.default.showLog("分享成功!");
          },
          fail: function () {
            u.default.showLog("分享失败!");
          }
        };
      }
    }
    return {};
  };
  t.prototype.isOverMiniVersion = function (t) {
    return !(!s.default.IsDouyin || !this._sysInfo || t == null) && this._compareVersion(this._sysInfo.SDKVersion, t);
  };
  t.prototype._compareVersion = function (t, e) {
    return parseInt(t.split(".").join("")) >= parseInt(e.split(".").join(""));
  };
  t.prototype.isShowMoreGamesModal = function () {
    return !(!s.default.IsAndroid || !this.tt.showMoreGamesModal) || (u.default.showLog("当前版本不支持显示抖音更多游戏弹窗！"), false);
  };
  t.prototype.showMoreGamesModal = function () {
    if (s.default.IsAndroid) {
      this.tt.showMoreGamesModal({
        appLaunchOptions: [],
        success: function (t) {
          console.log("success", t.errMsg);
        },
        fail: function (t) {
          console.log("fail", t.errMsg);
        }
      });
    } else {
      r.utils.showMsg("当前平台暂时不支持跳转");
    }
  };
  t.prototype.getRecommondGameList = function () {
    return r.utils.getConfigByKey("jump_list");
  };
  t.prototype.postLevel = function () {};
  t.prototype.sendEvent = function () {};
  t.prototype.showToast = function (t) {
    if (s.default.IsDouyin) {
      tt.showToast({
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
  t.prototype.GameExit = function () {
    tt.exitMiniProgram({
      success: function (t) {
        console.log("调用成功", t.data);
      },
      fail: function (t) {
        console.log("调用失败", t.errMsg);
      }
    });
  };
  t.prototype.canCreateShortcut = function () {
    return !!tt.addShortcut;
  };
  t.prototype.createShortcut = function (t) {
    var e = t;
    if (s.default.IsDouyin && this.canCreateShortcut()) {
      tt.addShortcut({
        success: function () {
          u.default.showLog("桌面图标创建成功！");
          if (e) {
            e(true);
          }
        },
        fail: function (t) {
          u.default.showLog("qq创建桌面失败err" + t);
          if (e) {
            e(false);
          }
        },
        complete: function () {}
      });
    } else {
      u.default.showLog("当前平台版本不支持创建桌面");
      if (e) {
        e(false);
      }
    }
  };
  t.prototype.getDeviceInfo = function (t) {
    var e = this;
    return new Promise(function (i) {
      var o = e._sysInfo;
      if (o == null) {
        o = e.tt.getSystemInfoSync();
        e._sysInfo = o;
      }
      t.device_model = o.model;
      t.device_manufactory = o.brand;
      t.screen_height = o.screenHeight;
      t.screen_width = o.screenWidth;
      t.os = o.platform;
      if (o.system.indexOf(" ") > -1) {
        t.os_version_release = o.system.substr(o.system.indexOf(" ") + 1);
      } else {
        t.os_version_release = o.system;
      }
      t.kyx_app_id = r.utils.config.douyinconfig.appID;
      i(t);
    });
  };
  return o([f], t);
}();
exports.default = p;