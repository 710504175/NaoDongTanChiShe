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
var r = require("./AldUtils");
var l = require("./YZ_Constant");
var c = require("./List");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._jumpList = null;
    e._items = [];
    e.listView = null;
    e._pageItem = null;
    e._pageRecItem = null;
    e._recListNode = null;
    e.nativeData = null;
    e._nativeAd = null;
    e.showNativeAd = true;
    e.yzItem = null;
    e._nativeIsShow = false;
    e.autoScorll = false;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this._recListNode = this.node.getChildByName("RecList");
    this.listView = this._recListNode.getChildByName("ScrollView").getComponent(c.default);
    this._nativeAd = this.node.getChildByName("nativeAd");
    r.default.SendEvent("显示结算\b推荐组件");
  };
  e.prototype.start = function () {
    if (this.showNativeAd) {
      this._recListNode.active = false;
      this.yzItem = this._nativeAd.getComponent("YZ_NativeItem");
      this.yzItem.showType = 1;
      s.utils.adManager.createNativeAd(null, this.yzItem);
      d.default.showLog("交叉推广调用原生广告《《《《《《《");
    } else {
      this._recListNode.active = true;
      this._jumpList = s.utils.getRecommondGameList();
      if (this._jumpList && this._jumpList.length > 0) {
        this._initWidget();
        this.listView.numItems = this._jumpList.length;
      } else {
        cc.warn("交叉推广数据为null, 6元素交叉推广组件不显示!");
        this.node.destroy();
      }
    }
  };
  e.prototype.hideLastNode = function () {
    for (var t = 5; t > 2; t--) {
      this._items[t].node.active = false;
    }
  };
  e.prototype.update = function (t) {
    if (this.yzItem && this.yzItem.content && this.yzItem.content.active && !this._nativeIsShow) {
      this._nativeIsShow = false;
      this._recListNode.active = false;
    }
    if (this.autoScorll && !this.listView.scrollView.isScrolling()) {
      this.listView.content.y += 150 * t;
      this.listView._onScrolling();
    }
  };
  e.prototype.onListRender = function (t, e) {
    var i = t.getComponent("QCrossWidgetItem");
    i._location = l.SubLocation.isStatement;
    i.getComponent("QCrossWidgetItem").init(this._jumpList[e]);
  };
  e.prototype._initWidget = function () {
    var t = this;
    if (s.utils.getConfigBoolValue("st_recomment_is_hide_banner")) {
      d.default.showLog("服务器配置显示结算互推后隐藏banner >>>");
      s.utils.adManager.HideBanner(l.BannerLocation.Game);
      s.utils.adManager.HideBanner(l.BannerLocation.Over);
    }
    this.scheduleOnce(function () {
      t.autoScorll = true;
    }, 1);
    s.utils.postRecommentShowData(l.SubLocation.isStatement);
  };
  return a([h], e);
}(cc.Component);
exports.default = f;