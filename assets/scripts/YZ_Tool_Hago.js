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
    this.hg = hg;
    this._sysInfo = null;
    this._serverConfig = null;
    this._uid = "0";
    this._service_uid = "0";
    this._loginTime = 0;
    this._loginInterval = 30;
    this._reportLoginTime = 0;
    this._reportLoginInterval = 30;
    this.isReport = false;
  }
  Object.defineProperty(t.prototype, "SysInfo", {
    get: function () {
      return this._sysInfo;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "ServerConfig", {
    get: function () {
      return this._serverConfig;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.gameVersion = function () {
    return r.utils.config.hagoConfig.version;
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
        if ((e = (t - this._loginTime) / 1000) > 0 && e < this._loginInterval) {
          d.default.showLog("登录请求间隔小于：" + this._loginInterval + "秒");
          return [2];
        } else {
          this._loginTime = t;
          d.default.showLog("vivo暂时不获取uid，uid全部为0");
          this._uid = "0";
          this.reportLogin();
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
      var o = (i - this._reportLoginTime) / 1000;
      if (o > 0 && o < this._reportLoginInterval) {
        d.default.showLog("上报登录获取UID小于：" + this._reportLoginInterval + "秒");
      } else {
        this._reportLoginTime = i;
        var n = "http://apps.youlesp.com/gss?m=login&device_data=" + encodeURIComponent(JSON.stringify(this._sysInfo));
        r.utils.commomHttpRequest(n, function (i, o) {
          if (i) {
            if (o) {
              var n = JSON.parse(o);
              d.default.showLog("data=" + o);
              d.default.showLog("result=" + n);
              d.default.showLog("result.uid=" + n.uid);
              if (n.uid) {
                e._service_uid = "" + n.uid;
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
    d.default.showLog("init hago");
    if (s.default.IsHago) {
      if (t) {
        var e = JSON.parse(t);
        if (e && e.hago) {
          f = JSON.stringify(e.hago);
        }
      }
      this._sysInfo = this.hg.getSystemInfoSync();
      if (this._sysInfo) {
        d.default.showLog("Hago 小游戏平台信息: " + JSON.stringify(this.SysInfo));
        if (this._sysInfo.language == "en-us") {
          i18n.init("en");
        } else if (this._sysInfo.language == "pt-br") {
          i18n.init("pt");
        } else {
          i18n.init(this._sysInfo.language);
        }
      }
      this._service_uid = c.default.getItem(l.default.ST_SERVICE_UID);
      this._service_uid = this._service_uid ? this._service_uid : "0";
      this._loadConfig();
    }
  };
  t.prototype._loadConfig = function () {
    var t = this;
    if (s.default.IsHago) {
      r.utils.commomHttpRequest("http://apps.youlesp.com/gss?m=g", function (e, i) {
        if (e) {
          d.default.showLog("Hago服务器配置数据获取成功: data = " + i);
          if (i) {
            var o = JSON.parse(i);
            if (o) {
              if (r.utils.DebugLoacalConfig) {
                d.default.showLog("开启了本地数据测试，使用本地配置!");
              } else {
                t._serverConfig = o;
              }
            } else {
              d.default.showLog("Hago服务器配置数据不是合法的JSON数据, 使用本地配置!");
            }
          }
        } else {
          d.default.showLog("Hago服务器配置数据获取失败, 使用本地配置!");
        }
        if (t._serverConfig) {
          if (t._serverConfig.is_local_pos_id) {
            d.default.showLog("使用本地配置的广告ID");
          } else {
            d.default.showLog("使用服务器下发的广告id");
            r.utils.config.hagoConfig.videoId = t._serverConfig.reward_video_pos_id;
          }
        } else {
          t._serverConfig = JSON.parse(f);
        }
        r.utils.emitServerInitEvent();
      });
    }
  };
  t.prototype.isOverMiniVersion = function (t) {
    return !!(s.default.IsHago && this._sysInfo && this._sysInfo.platformVersionCode) && this._sysInfo.platformVersionCode >= t;
  };
  t.prototype.postLevel = function (t, e, i) {
    if (s.default.IsHago) {
      var o = "http://report.youlesp.com/gss?m=rlevel&level_id=" + t + "&level_name=" + encodeURIComponent(i) + "&status=" + e;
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
    if (s.default.IsHago) {
      var e = "http://report.youlesp.com/gss?m=revent&event=" + encodeURIComponent(t);
      r.utils.commomHttpRequest(e, function (t) {
        if (t) {
          d.default.showLog("上报自定义事件成功！");
        } else {
          d.default.showLog("上报自定义事件失败！");
        }
      }.bind(this));
    }
  };
  return o([h], t);
}();
exports.default = _;