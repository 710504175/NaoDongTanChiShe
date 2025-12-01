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
var r = require("./PlatUtils");
var l = require("./YZ_Constant");
var c = cc._decorator;
var d = c.ccclass;
c.property;
var u = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._listView = null;
    e._isInit = false;
    e.closeBtn = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    this._listView = this.getComponentInChildren("YZ_ListView");
    this._listView.node.active = false;
    this.closeBtn = cc.find("bg/close", this.node);
  };
  e.prototype.onEnable = function () {
    var t = this;
    s.utils.registerServerInitEvent(function () {
      t._initWidget();
      t.closeBtn.on(cc.Node.EventType.TOUCH_START, function () {
        t.node.destroy();
      });
    }, this);
  };
  e.prototype.onDisable = function () {
    s.utils.unregisterServerInitEvent(this);
    this.closeBtn.targetOff(this);
  };
  e.prototype._initWidget = function () {
    if (!this._isInit) {
      if (s.utils.isShowRecommondGamesBanner()) {
        var t = s.utils.getRecommondGameList();
        if (t) {
          if (t.length > 0) {
            if (t.length >= 6) {
              this._isInit = true;
              this._listView.init(t);
              this._listView.node.active = true;
              s.utils.postRecommentShowData(l.SubLocation.isYzBanner);
              if (r.default.IsOPPO) {
                s.utils.oppoTool.countYzBannerShowCount();
                s.utils.adManager.hideKyxBanner();
              }
            } else {
              cc.warn("交叉推广数据长度小于6");
            }
          } else {
            cc.warn("交叉推广数据长度为0");
          }
        } else {
          cc.warn("交叉推广数据为null!");
        }
      } else {
        this.node.destroy();
      }
    }
  };
  return a([d], e);
}(cc.Component);
exports.default = u;