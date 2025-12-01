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
var r = require("./YZ_Constant");
var l = require("./PlatUtils");
var c = cc._decorator;
var d = c.ccclass;
c.property;
cc.size(225, 1000);
cc.size(506, 1000);
cc.size(111, 54);
cc.size(275, 54);
cc.size(376, 104);
cc.size(545, 104);
cc.size(251, 89);
cc.size(425, 89);
var u = function (t) {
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
    e._star = null;
    e._items = [];
    e.gameItemNode = null;
    e._location = r.SubLocation.isMoreGame;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    if (s.utils.otherConfig && s.utils.otherConfig.group) {
      this.node.group = s.utils.otherConfig.group;
    }
    if (!l.default.IsNativeAndroid) {
      s.utils.adManager.HideBanner(r.BannerLocation.Home);
    }
    this._panel = this.node.getChildByName("Panel");
    this._gameList = this._panel.getChildByName("GameScrollView").getComponent(cc.ScrollView).content;
    this.gameItemNode = this._gameList.children[0];
    this._gameList.removeAllChildren();
    this.node.active = false;
    var t;
    t = cc.winSize.height < cc.winSize.width ? cc.winSize.width / 1920 * 0.5 : cc.winSize.width / 1080;
    this._panel.scale = t;
    this._originScale = this._panel.scale;
  };
  e.prototype._initWidget = function () {
    this._gameList.removeAllChildren();
    for (var t = 3 * Math.floor(this._jumpList.length / 3), e = 0; e < t; e++) {
      var i = this._jumpList[e];
      if (i && i.logo) {
        var o = cc.instantiate(this.gameItemNode);
        var n = o.getComponent("QCrossWidgetItem");
        n._location = this._location;
        n.init(i);
        this._gameList.addChild(o);
      }
    }
  };
  e.prototype.update = function () {
    if (this._dataDirty) {
      this._dataDirty = false;
      this._updatePanel();
    }
  };
  e.prototype._updatePanel = function () {
    s.utils.postRecommentShowData(this._location);
    this._initWidget();
  };
  e.prototype.init = function (t) {
    this._jumpList = t;
    this._dataDirty = true;
  };
  e.prototype.show = function () {
    this.node.active = true;
  };
  e.prototype.hide = function () {
    this.node.active = false;
  };
  e.prototype.onCloseBtnHandler = function () {
    this.hide();
  };
  return a([d], e);
}(cc.Component);
exports.default = u;