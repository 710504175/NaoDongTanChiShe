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
exports.QTT_REPORT_TYPE = undefined;
var s;
var r = require("./PlatUtils");
var l = require("./Utils");
var c = require("./YZ_Constant");
var d = require("./YZ_LocalStorage");
var u = require("./YwLogUtils");
var h = cc._decorator;
var f = h.ccclass;
h.property;
var _ = "";
var p = require("./md5.js");
var g = function () {
  function t() {
    this.platForm = "";
    this.qttGame = window.qttGame;
    this._serverConfig = null;
    this.ticket = "";
    this._ip = "192.168.0.1";
    this._sign = "";
    this.serverPath = "http://apps.youlesp.com/gss?";
    this._uid = "0";
    this._service_uid = "0";
    this._loginTime = 0;
    this._loginInterval = 30;
    this._reportLoginTime = 0;
    this._reportLoginInterval = 30;
    this.isReport = false;
    this.iframe = null;
    this.form = null;
    this._isReady = false;
    this._isLogin = false;
    this._isLoad = false;
    this._isStart = false;
  }
  Object.defineProperty(t.prototype, "ServerConfig", {
    get: function () {
      return this._serverConfig;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "uid", {
    get: function () {
      if (this._service_uid != "0") {
        return this._uid;
      } else {
        this._login();
        return "0";
      }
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
      var i;
      var o;
      var n;
      return a(this, function () {
        t = new Date().getTime();
        if ((e = (t - this._loginTime) / 1000) > 0 && e < 30) {
          u.default.showLog("登录请求间隔小于：" + this._loginInterval + "秒");
          return [2];
        } else {
          this._loginTime = t;
          i = this;
          u.default.showLog("qtt暂时不获取uid，uid全部为0");
          this._uid = "0";
          o = this.getUrl();
          console.log("qtt获取用户的地址为：" + o);
          (n = new XMLHttpRequest()).timeout = 6000;
          n.open("get", o);
          n.send();
          n.onreadystatechange = function () {
            u.default.showLog("请求状态改变, reaedyState=", n.readyState, "; status=", n.status);
            if (n.readyState == 4 && n.status == 200) {
              console.log("请求成功");
              console.log(n.responseText);
              var t = n.responseText;
              var e = JSON.parse(t);
              console.log(e);
              u.default.showLog("获取数据成功1");
              i._uid = e.data.open_id;
              i.postServerData(s.ready);
              d.default.setItem(c.default.ST_UID, i._uid);
              console.log(i._uid);
            }
            n.status;
          };
          n.ontimeout = function () {
            u.default.showLog("请求超时!");
          };
          n.onerror = function (t) {
            u.default.showLog("请求出错! err=", JSON.stringify(t));
          };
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
        u.default.showLog("上报登录获取UID小于：" + e._reportLoginInterval + "秒");
      } else {
        e._reportLoginTime = i;
        l.utils.commomHttpRequest("http://apps.youlesp.com/gss?m=login&device_data=0", function (i, o) {
          if (i) {
            if (o) {
              var n = JSON.parse(o);
              u.default.showLog("data=" + o);
              u.default.showLog("result=" + n);
              u.default.showLog("result.uid=" + n.uid);
              if (n.ip) {
                t._ip = n.ip;
              }
              if (n.uid) {
                e._service_uid = "" + n.uid;
                u.default.showLog("服务器请求登录成功! _service_uid=" + e._service_uid);
                d.default.setItem(c.default.ST_SERVICE_UID, e._service_uid);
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
    u.default.showLog("qtt 初始化>>", t);
    if (t) {
      var i = JSON.parse(t);
      if (i && i.qutoutiao) {
        _ = JSON.stringify(i.qutoutiao);
      }
    }
    cc.game.on(s.ready, function () {
      e.postServerData(s.login);
    }, this);
    cc.game.on(s.login, function () {
      e.postServerData(s.load);
    }, this);
    this._uid = d.default.getItem(c.default.ST_UID);
    this._uid = this._uid ? this._uid : "0";
    this.postServerData(s.ready);
    this._service_uid = d.default.getItem(c.default.ST_SERVICE_UID);
    this._service_uid = this._service_uid ? this._service_uid : "0";
    this.platForm = this.GetRequest("platform");
    this.ticket = this.GetRequest("ticket");
    if (this.ticket) {
      this.platForm;
    }
    this.loadServerData();
  };
  t.prototype.postGameOverData = function (t) {
    if (r.default.IsQTT) {
      this.qttGame.completeTask();
      this.qttGame.userInfo({
        role: "趣头条",
        region: "区域1",
        level: t,
        ce: "1000000",
        round: "1",
        revenue: "100000",
        extend_info: {
          age: "18"
        }
      });
    }
    var e = Math.floor(new Date().getTime() / 1000);
    var i = {
      app_id: l.utils.config.qttconfig.appID,
      open_id: this.uid,
      ip: this._ip,
      round: t,
      game_time: e
    };
    this.getSign(i);
    var o = new FormData();
    o.append("app_id", i.app_id);
    o.append("open_id", i.open_id);
    o.append("ip", i.ip);
    o.append("round", i.round);
    o.append("game_time", i.game_time);
    o.append("sign", this._sign);
    this.post(i);
  };
  t.prototype.post = function (t) {
    if (this.form) {
      this.form.innerHTML = "";
    } else {
      this.form = document.createElement("form");
    }
    if (!this.iframe) {
      this.iframe = document.createElement("iframe");
    }
    this.form.action = "https://newidea4-gamecenter-backend.1sapp.com/x/open/report/round";
    this.form.enctype = "application/x-www-form-urlencoded";
    this.form.method = "post";
    this.iframe.name = "form";
    this.iframe.id = "form";
    this.form.target = "form";
    for (var e in t) {
      var i = document.createElement("textarea");
      i.name = e;
      i.value = t[e];
      this.form.appendChild(i);
    }
    document.body.appendChild(this.iframe);
    this.iframe.appendChild(this.form);
    this.form.submit();
  };
  t.prototype.getUserInfo = function () {
    this.qttGame.getUserInfo(l.utils.config.qttconfig.appKey, l.utils.config.qttconfig.appID, this.ticket, this.platForm).then(function (t) {
      u.default.showLog("获取用户信息成功 #userInfo=", JSON.stringify(t));
    }).catch(function () {});
  };
  t.prototype.GetRequest = function (t) {
    var e = location.search;
    var i = new Object();
    if (-1 != e.indexOf("?")) {
      for (var o = e.substr(1).split("&"), n = 0; n < o.length; n++) {
        i[o[n].split("=")[0]] = unescape(o[n].split("=")[1]);
      }
    }
    return i[t];
  };
  t.prototype.loadServerData = function () {
    var t = this;
    if (!this.uid) {
      cc.error("用户ID为空>>>");
      this._uid = "0";
    }
    l.utils.commomHttpRequest("http://apps.youlesp.com/gss?m=g", function (e, i) {
      u.default.showLog("loadServerUserdate #ret=", e, " #data=", i);
      if (e) {
        if (i) {
          u.default.showLog("qtt服务器配置数据获取成功: data = ", i);
          var o = JSON.parse(i);
          if (o) {
            if (l.utils.DebugLoacalConfig) {
              cc.warn("开启了本地数据测试，使用本地配置!");
            } else {
              t._serverConfig = o;
            }
          } else {
            u.default.showLog("qtt服务器配置数据不是合法的JSON数据, 使用本地配置!");
          }
        } else {
          u.default.showLog("qtt服务器配置数据获取失败, 使用本地配置!");
        }
      }
      if (t._serverConfig) {
        if (t._serverConfig.is_local_pos_id) {
          u.default.showLog("使用本地配置的广告ID");
        } else {
          u.default.showLog("使用服务器下发的广告id");
          u.default.showLog("趣头条没有广告id");
        }
      } else {
        t._serverConfig = JSON.parse(_);
      }
      l.utils.emitServerInitEvent();
    });
  };
  t.prototype.postLevel = function (t, e, i) {
    if (r.default.IsQTT) {
      var o = "http://report.youlesp.com/gss?m=rlevel&level_id=" + t + "&level_name=" + encodeURIComponent(i) + "&status=" + e;
      l.utils.commomHttpRequest(o, function (t) {
        if (t) {
          u.default.showLog("关卡数据上报成功！");
        } else {
          u.default.showLog("关卡数据上报失败！");
        }
      }.bind(this));
      if (e == c.LevelStatus.GameStart) {
        this.postServerData(s.start);
      }
      if (e == c.LevelStatus.GameWin) {
        this.postGameOverData(Number(t));
      }
    }
  };
  t.prototype.getSign = function (t) {
    var e = this.sign(t);
    t.sign = e;
    this.checkSign(t);
    this._sign = e;
  };
  t.prototype.getUrl = function () {
    var t = this.getParams();
    var e = {
      app_id: l.utils.config.qttconfig.appID,
      platform: t.platform,
      ticket: t.ticket,
      time: Math.floor(new Date().getTime() / 1000)
    };
    var i = this.sign(e);
    e.sign = i;
    this._sign = i;
    return "https://newidea4-gamecenter-backend.1sapp.com/x/open/user/ticket?app_id=" + e.app_id + "&platform=" + t.platform + "&ticket=" + t.ticket + "&time=" + e.time + "&sign=" + e.sign;
  };
  t.prototype.getParams = function () {
    var t;
    var e;
    window.location.href.split("&").forEach(function (i) {
      if (-1 != i.indexOf("platform")) {
        t = i.split("=")[1];
      }
      if (-1 != i.indexOf("ticket")) {
        e = i.split("=")[1];
      }
    });
    return {
      platform: t,
      ticket: e
    };
  };
  t.prototype.sign = function (t) {
    delete t.sign;
    t.app_key = l.utils.config.qttconfig.appKey;
    var e = [];
    for (var i in t) {
      e.push(i);
    }
    e.sort();
    var o = "";
    e.forEach(function (e) {
      o += e;
      o += t[e];
    });
    console.log("原串：" + o);
    delete t.app_key;
    return p(o);
  };
  t.prototype.checkSign = function (t) {
    var e = t.sign;
    if (e) {
      if (e !== this.sign(t)) {
        console.log("sign error");
        return false;
      } else {
        console.log("ok");
        return true;
      }
    } else {
      console.log("sign error");
      return false;
    }
  };
  t.prototype.postServerData = function (t, e) {
    console.log("趣头条数据上报：" + t, this._uid);
    if (this.uid || this._uid == "0") {
      switch (t) {
        case s.ready:
          if (this._isReady) {
            return void console.log("已经上传过资源加载完毕事件");
          }
          break;
        case s.login:
          if (this._isLogin) {
            return void console.log("以及上传过资源加载完毕事件");
          }
          break;
        case s.load:
          if (this._isLoad) {
            return void console.log("以及上传过资源加载完毕事件");
          }
          break;
        case s.start:
          if (this._isStart) {
            return void console.log("以及上传过资源加载完毕事件");
          }
      }
      var i = l.utils.config.qttconfig.appID;
      var o = l.utils.config.qttconfig.gamename;
      var n = e || {};
      if (this.qttGame && this.qttGame.reportData) {
        switch (t) {
          case s.ready:
            this._isReady = true;
            break;
          case s.login:
            this._isLogin = true;
            break;
          case s.load:
            this._isLoad = true;
            break;
          case s.start:
            this._isStart = true;
        }
        this.qttGame.reportData({
          type: t,
          open_id: this.uid,
          app_id: i,
          game_name: o,
          extend_info: n
        });
        console.log("趣头条成功发送事件：" + t);
        cc.game.emit(t);
      } else {
        var a = this;
        console.log("趣头条发送：" + t + "失败");
        setTimeout(function () {
          a.postServerData(t, e);
        }, 100);
      }
    } else {
      cc.error("用户ID不存在 ,不上报数据>>>");
    }
  };
  t.prototype.sendEvent = function (t) {
    if (r.default.IsQTT) {
      var e = "http://report.youlesp.com/gss?m=revent&event=" + encodeURIComponent(t);
      l.utils.commomHttpRequest(e, function (t) {
        if (t) {
          u.default.showLog("上报自定义事件成功！");
        } else {
          u.default.showLog("上报自定义事件失败！");
        }
      }.bind(this));
    }
  };
  return o([f], t);
}();
exports.default = g;
(function (t) {
  t.ready = "ready";
  t.login = "login";
  t.load = "load";
  t.start = "start";
  t.newRole = "newRole";
  t.newUser = "newUser";
  t.upgrade = "upgrade";
  t.userInfo = "userInfo";
  t.abnormal = "abnormal";
})(s = exports.QTT_REPORT_TYPE || (exports.QTT_REPORT_TYPE = {}));