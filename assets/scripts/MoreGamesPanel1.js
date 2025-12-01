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
var s = require("./GameItem");
var r = require("./YZ_Constant");
var l = require("./Utils");
var c = require("./List");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
u.property;
cc.size(225, 1000);
cc.size(506, 1000);
cc.size(111, 54);
cc.size(275, 54);
cc.size(376, 104);
cc.size(545, 104);
cc.size(251, 89);
cc.size(425, 89);
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._panel = null;
    e._gameList = null;
    e._originScale = 1;
    e._gameItems = [];
    e._jumpList = null;
    e._dataDirty = false;
    e._closeBtnRight = null;
    e._closeBtnLine = null;
    e._title = null;
    e._titleBg = null;
    e._star = null;
    e.gameItemNode = null;
    e.listView = null;
    e.autoScorll = false;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    if (l.utils.otherConfig && l.utils.otherConfig.group) {
      this.node.group = l.utils.otherConfig.group;
    }
    this._panel = this.node.getChildByName("Panel");
    this.listView = this._panel.getChildByName("GameList").getComponent(c.default);
    this._closeBtnRight = this._panel.getChildByName("Btn_Close");
    this._closeBtnRight.active = true;
    this._closeBtnLine = this._panel.getChildByName("Btn_CloseSide");
    this._closeBtnLine.active = false;
    this._titleBg = cc.find("Title/TitleBg", this._panel);
    this._title = cc.find("Title/Txt", this._panel);
    this._star = cc.find("Title/Star", this._panel);
    this.node.active = false;
    var t;
    t = cc.winSize.height < cc.winSize.width ? cc.winSize.width / 1920 * 0.5 : cc.winSize.width / 1080;
    this._panel.scale = t;
    this._originScale = this._panel.scale;
  };
  e.prototype.update = function (t) {
    if (this.autoScorll && !this.listView.scrollView.isScrolling()) {
      this.listView.content.y += 100 * t;
      this.listView._onScrolling();
    }
  };
  e.prototype.onListRender = function (t, e) {
    t.getComponent(s.default).init(this._jumpList[e], r.SubLocation.isMoreGame);
  };
  e.prototype._initWidget = function () {
    var t = this;
    if (this._jumpList.length > 5) {
      if (l.utils.getConfigBoolValue("more_game_pannel_auto_scroll")) {
        this.scheduleOnce(function () {
          t.autoScorll = true;
        }, 1);
      } else {
        d.default.showLog("服务器不开启自动滚动！");
      }
    }
    l.utils.postRecommentShowData(r.SubLocation.isMoreGame);
  };
  e.prototype.init = function (t) {
    this._jumpList = t;
    this._dataDirty = true;
    if (this._jumpList && this._jumpList.length > 0) {
      this._initWidget();
      this.listView.numItems = this._jumpList.length;
    } else {
      cc.warn("交叉推广数据为null, 6元素交叉推广组件不显示!");
      this.node.destroy();
    }
  };
  e.prototype.show = function () {
    this.node.active = true;
    this._panel.y = 0;
    this._panel.runAction(cc.moveBy(0.3, cc.v2(this._panel.getContentSize().width, 0)).easing(cc.easeQuadraticActionOut()));
  };
  e.prototype.hide = function () {
    var t = this;
    this._panel.runAction(cc.sequence(cc.moveBy(0.3, cc.v2(-this._panel.getContentSize().width, 0)).easing(cc.easeQuadraticActionOut()), cc.callFunc(function () {
      t.node.active = false;
    })));
  };
  e.prototype.onCloseBtnHandler = function () {
    this.hide();
  };
  return a([h], e);
}(cc.Component);
exports.default = f;