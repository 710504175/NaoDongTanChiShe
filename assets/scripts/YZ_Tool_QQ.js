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
var f = "";
var _ = function () {
  function t() {
    this._serverConfig = null;
    this._sysInfo = {};
    this._shortcutCreated = false;
    this._shareCallback = null;
    this._isShare = false;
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
  Object.defineProperty(t.prototype, "ShortcutCreated", {
    get: function () {
      return this._shortcutCreated;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.gameVersion = function () {
    return r.utils.config.qqconfig.version;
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
          d.default.showLog("qq暂时不获取uid，uid全部为0");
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
    if (s.default.IsQQ) {
      if (t) {
        var i = JSON.parse(t);
        if (i && i.qq) {
          f = JSON.stringify(i.qq);
        }
      }
      this._service_uid = c.default.getItem(l.default.ST_SERVICE_UID);
      this._service_uid = this._service_uid ? this._service_uid : "0";
      try {
        this._sysInfo = qq.getSystemInfoSync();
        d.default.showLog("QQ 小游戏平台信息: ", JSON.stringify(this.SysInfo));
      } catch (o) {
        d.default.showLog("QQ 小游戏平台数据获取失败!");
      }
      this._loadConfig();
      qq.showShareMenu();
      qq.onShareAppMessage(this._getShareInfo.bind(this));
      qq.onShow(function (t) {
        d.default.showLog("OnShow: ", t);
        if (e._isShare) {
          e._isShare = false;
          if (e._shareCallback) {
            e._shareCallback(true, "分享成功!");
          }
        }
      });
      r.utils.registerServerInitEvent(function () {
        if (e.canCreateShortcut() && r.utils.getConfigFloatValue("luanch_create_desktop", 0) > 0) {
          r.utils.SendEvent("组件初始化成功，弹出自动创建桌面！");
          d.default.showLog("组件初始化成功，" + r.utils.getConfigFloatValue("luanch_create_desktop") + "秒后弹出自动创建桌面！");
          setTimeout(function () {
            e.createShortcut(function (t) {
              if (t) {
                d.default.showLog("自动创建桌面成功！");
              } else {
                d.default.showLog("自动创建桌面失败！");
              }
            });
          }, 1000 * r.utils.getConfigFloatValue("luanch_create_desktop"));
        }
        if (r.utils.getConfigBoolValue("auto_add_favorites")) {
          d.default.showLog("自动添加到搜藏");
          e.addFavorites();
        }
        d.default.showLog("组件初始化完成,验证是否登陆！", r.utils.getConfigIntValue("add_recent_color_sign"));
        if (r.utils.checkConfigHasKey("add_recent_color_sign")) {
          if (r.utils.getConfigIntValue("add_recent_color_sign") == 1) {
            e.addColorSign();
          } else {
            qq.checkSession({
              success: function () {
                d.default.showLog("session_key 未过期，并且在本生命周期一直有效");
                e.addRecentColorSign();
              },
              fail: function () {
                qq.login({
                  success: function (t) {
                    if (t.code) {
                      d.default.showLog("登录成功！");
                      e.addRecentColorSign();
                    } else {
                      d.default.showLog("登录失败！" + t.errMsg);
                    }
                  }
                });
              }
            });
          }
        }
      }, this);
    }
  };
  t.prototype.addRecentColorSign = function () {
    d.default.showLog("调用添加彩签>>>>>>>");
    qq.addRecentColorSign({
      query: "a=1&b=2",
      success: function (t) {
        d.default.showLog("addRecentColorSign success: ", t);
      },
      fail: function (t) {
        d.default.showLog("addRecentColorSign fail: ", t);
      },
      complete: function (t) {
        d.default.showLog("addRecentColorSign complete: ", t);
      }
    });
  };
  t.prototype._loadConfig = function () {
    var t = this;
    if (s.default.IsQQ) {
      r.utils.commomHttpRequest("https://apps.youlesp.com/gss?m=g", function (e, i) {
        if (e) {
          d.default.showLog("QQ服务器配置数据获取成功: data = ", i);
          if (i) {
            var o = JSON.parse(i);
            if (o) {
              if (r.utils.DebugLoacalConfig) {
                cc.warn("开启了本地数据测试，使用本地配置!");
              } else {
                t._serverConfig = o;
              }
            } else {
              d.default.showLog("QQ服务器配置数据不是合法的JSON数据, 使用本地配置!");
            }
          }
        } else {
          d.default.showLog("QQ服务器配置数据获取失败, 使用本地配置!");
        }
        if (t._serverConfig) {
          if (t._serverConfig.shares) {
            if (t._serverConfig.shares.sy_title) {
              r.utils.config.otherconfig.shareTitle = t._serverConfig.shares.sy_title;
            }
            if (t._serverConfig.shares.sy_img) {
              r.utils.config.otherconfig.shareImgUrl = t._serverConfig.shares.sy_img;
            }
          }
          if (t._serverConfig.is_local_pos_id) {
            d.default.showLog("使用本地配置的广告ID");
          } else {
            d.default.showLog("使用服务器下发的广告id");
            r.utils.config.qqconfig.bannerId = t._serverConfig.banner_pos_id;
            r.utils.config.qqconfig.insertId = t._serverConfig.interstitial_pos_id;
            r.utils.config.qqconfig.videoId = t._serverConfig.reward_video_pos_id;
            r.utils.config.qqconfig.boxId = t._serverConfig.box_pos_id;
            r.utils.config.qqconfig.bannerBoxId = t._serverConfig.banner_box_pos_id;
          }
        } else {
          t._serverConfig = JSON.parse(f);
        }
        r.utils.emitServerInitEvent();
      });
    }
  };
  t.prototype.getSystemInfo = function () {
    if (s.default.IsQQ) {
      return this._sysInfo;
    }
  };
  t.prototype.share = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (s.default.IsQQ) {
      this._shareCallback = t;
      this._isShare = true;
      qq.shareAppMessage(this._getShareInfo());
    }
  };
  t.prototype.postData = function (t) {
    if (s.default.IsQQ) {
      var e = "https://apps.youlesp.com/gs?m=jump&app_id=" + r.utils.config.qqconfig.appID + "&uid=0&channel=qq&jump_app_id=" + t;
      d.default.showLog("上报数据, url=", e);
      r.utils.commomHttpRequest(e, function (t) {
        if (t) {
          d.default.showLog("数据上报成功！");
        } else {
          d.default.showLog("数据上报失败！");
        }
      });
    }
  };
  t.prototype._getShareInfo = function () {
    if (s.default.IsQQ) {
      return {
        title: r.utils.config.otherconfig.shareTitle,
        imageUrl: r.utils.config.otherconfig.shareImgUrl
      };
    } else {
      return {};
    }
  };
  t.prototype.isOverMinVersion = function (t) {
    var e = this._sysInfo.SDKVersion;
    return this._compareVersion(e, t) >= 0;
  };
  t.prototype._compareVersion = function (t, e) {
    if (!t || !e) {
      return -1;
    }
    t = t.split(".");
    e = e.split(".");
    for (var i = Math.max(t.length, e.length); t.length < i;) {
      t.push("0");
    }
    for (; e.length < i;) {
      e.push("0");
    }
    for (var o = 0; o < i; o++) {
      var n = parseInt(t[o]);
      var a = parseInt(e[o]);
      if (n > a) {
        return 1;
      }
      if (n < a) {
        return -1;
      }
    }
    return 0;
  };
  t.prototype.postLevel = function (t, e, i) {
    if (s.default.IsQQ) {
      if (e == l.LevelStatus.GameWin) {
        if (this.ServerConfig.rankey) {
          var o = this.ServerConfig.rankey ? this.ServerConfig.rankey : "ranklevel";
          var n = t;
          qq.setUserCloudStorage({
            KVDataList: [{
              key: o,
              value: n
            }],
            success: function () {
              d.default.showLog("关卡记录成功");
            },
            fail: function () {
              d.default.showLog("关卡记录失败");
            },
            complete: function () {
              d.default.showLog("关卡记录调用完成");
            }
          });
        }
        var a = this.ServerConfig.subscribe_interval;
        if (a) {
          try {
            if (parseInt(t) % a == 0) {
              qq.subscribeAppMsg({
                subscribe: true,
                success: function (t) {
                  d.default.showLog("----添加订阅消息----成功", t);
                },
                fail: function (t) {
                  d.default.showLog("----添加订阅消息----失败", t);
                }
              });
            }
          } catch (u) {
            d.default.showLog("----添加订阅消息----异常");
          }
        }
      }
      var c = "https://report.youletd.com/gss?m=rlevel&level_id=" + t + "&level_name=" + encodeURIComponent(i) + "&status=" + e;
      r.utils.commomHttpRequest(c, function (t) {
        if (t) {
          d.default.showLog("关卡数据上报成功！");
        } else {
          d.default.showLog("关卡数据上报失败！");
        }
      }.bind(this));
    }
  };
  t.prototype.sendEvent = function (t) {
    if (s.default.IsQQ) {
      var e = "https://report.youletd.com/gss?m=revent&event=" + encodeURIComponent(t);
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
    if (s.default.IsQQ) {
      qq.showToast({
        title: t,
        icon: "none",
        duration: 2000
      });
    }
  };
  t.prototype.canCreateShortcut = function () {
    console.log("canCreateShortcut ", this.isOverMinVersion("1.7.1"));
    return !(!s.default.IsQQ || !s.default.IsAndroid) && this.isOverMinVersion("1.7.1");
  };
  t.prototype.createShortcut = function (t) {
    var e = this;
    var i = t;
    if (s.default.IsQQ && this.canCreateShortcut()) {
      qq.saveAppToDesktop({
        success: function () {
          d.default.showLog("桌面图标创建成功！");
          e._shortcutCreated = true;
          if (i) {
            i(true);
          }
        },
        fail: function (t) {
          d.default.showLog("qq创建桌面失败err" + t);
          if (i) {
            i(false);
          }
        },
        complete: function () {}
      });
    } else {
      d.default.showLog("当前平台版本不支持创建桌面");
      if (i) {
        i(false);
      }
    }
  };
  t.prototype.addFavorites = function () {
    d.default.showLog("addFavorites >>>>");
    if (c.default.getItem("qq_favorites") != "1") {
      var t = "好游戏哦";
      var e = "";
      if (r.utils.config.otherconfig) {
        if (r.utils.config.otherconfig.shareTitle) {
          t = r.utils.config.otherconfig.shareTitle;
        }
        if (r.utils.config.otherconfig.shareImgUrl) {
          e = r.utils.config.otherconfig.shareImgUrl;
        }
      }
      qq.addToFavorites({
        title: t,
        imageUrl: e,
        query: "a=1&b=2",
        success: function (t) {
          d.default.showLog("addToFavorites success", t);
          c.default.setItem("qq_favorites", "1");
        },
        fail: function (t) {
          d.default.showLog("addToFavorites fail", t);
        },
        complete: function (t) {
          d.default.showLog("addToFavorites info", t);
        }
      });
    } else {
      d.default.showLog("had addToFavorites");
    }
  };
  t.prototype.addColorSign = function () {
    qq.addColorSign({
      success: function (t) {
        d.default.showLog("addColorSign success", t);
      },
      fail: function (t) {
        d.default.showLog("addColorSign fail", t);
      },
      complete: function (t) {
        d.default.showLog("addColorSign info", t);
      }
    });
  };
  t.prototype.GameExit = function () {
    if (s.default.IsQQ) {
      d.default.showLog("tool qq GameExit");
      try {
        qq.exitMiniProgram();
      } catch (t) {
        cc.log(t);
      }
    }
  };
  return o([h], t);
}();
exports.default = _;