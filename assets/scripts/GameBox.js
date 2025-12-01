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
var r = require("./YwLogUtils");
var l = cc._decorator;
var c = l.ccclass;
var d = l.property;
var u = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.slidePageView = null;
    e.listContent = null;
    e.topSlideNode = null;
    e.recommentNode = null;
    e.recommentBanner = null;
    e._boxInfo = null;
    e._dataDirty = false;
    e._slideList = null;
    e._appIdList = [];
    e.newPage = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this.initListener();
  };
  e.prototype.onEnable = function () {
    var t = this;
    this.postData();
    s.utils.registerServerInitEvent(function () {
      t._setNodeVisible();
    }, this);
  };
  e.prototype.onDisable = function () {
    s.utils.unregisterServerInitEvent(this);
  };
  e.prototype._setNodeVisible = function () {
    this.initData();
    if (this._boxInfo) {
      this.initUi();
    } else {
      this.node.destroy();
    }
  };
  e.prototype.initUi = function () {
    this.slidePageView.removeAllPages();
    this.listContent.removeAllChildren();
    r.default.showLog("gamebox initUi");
    if (this._boxInfo) {
      for (var t = this._boxInfo.banners, e = this._boxInfo.infos, i = 0; i < t.length; i++) {
        var o = cc.instantiate(this.topSlideNode);
        var n = o.getComponent("GameBoxSlideItem");
        o.active = true;
        n.initData(t[i]);
        this.slidePageView.addPage(o);
      }
      for (i = 0; i < e.length; i++) {
        var a = cc.instantiate(this.recommentNode);
        var s = a.getComponent("GameBoxListItem");
        var l = e[i];
        s.init(l);
        this.listContent.addChild(a);
        if (l.banner) {
          var c = cc.instantiate(this.recommentBanner);
          n = c.getComponent("GameBoxSlideItem");
          c.active = true;
          n.initData(l.banner);
          this.listContent.addChild(c);
        }
      }
      this.startAutoChange();
    }
  };
  e.prototype.startAutoChange = function () {
    var t = this;
    this.schedule(function () {
      var e = t.slidePageView.getPages().length;
      var i = t.slidePageView.getCurrentPageIndex();
      i = i < e && i + 1 !== e ? i + 1 : 0;
      t.slidePageView.scrollToPage(i, 2);
    }, 3);
  };
  e.prototype.initListener = function () {};
  e.prototype.initData = function () {
    r.default.showLog("gamebox initData");
    this._boxInfo = s.utils._wechatTool.gameBoxServerConfig;
    if (this._boxInfo) {
      r.default.showLog("Gamebox 游戏盒子数据:", JSON.stringify(this._boxInfo));
    } else {
      r.default.showLog("Gamebox 游戏盒子数据获取失败!", this._boxInfo);
    }
  };
  e.prototype.postData = function () {
    var t = "https://apps.youlesp.com/gbs?m=rclickV2&app_id=100000000001&game_id=" + s.utils.config.wechatconfig.appID;
    r.default.showLog("上报数据, url=", t);
    s.utils.commomHttpRequest(t, function (t) {
      if (t) {
        r.default.showLog("数据上报成功！");
      } else {
        r.default.showLog("数据上报失败！");
      }
    });
  };
  e.prototype.update = function () {
    if (this._dataDirty) {
      this._dataDirty = false;
      this.node.active = true;
    }
  };
  a([d({
    type: cc.PageView,
    tooltip: "顶部滚动视图"
  })], e.prototype, "slidePageView", undefined);
  a([d({
    type: cc.Node,
    tooltip: "推荐列表"
  })], e.prototype, "listContent", undefined);
  a([d({
    type: cc.Node,
    tooltip: "顶部的幻灯片节点"
  })], e.prototype, "topSlideNode", undefined);
  a([d({
    type: cc.Node,
    tooltip: "推荐列表节点"
  })], e.prototype, "recommentNode", undefined);
  a([d({
    type: cc.Node,
    tooltip: "推荐列表Banner节点"
  })], e.prototype, "recommentBanner", undefined);
  return a([c], e);
}(cc.Component);
exports.default = u;