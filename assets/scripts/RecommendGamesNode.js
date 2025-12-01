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
var c = require("./YwLogUtils");
var d = cc._decorator;
var u = d.ccclass;
var h = d.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.prefab = null;
    e.prefab1 = null;
    e.moreGamesPanel = null;
    e._pageView = null;
    e._content = null;
    e._gamePageNode = null;
    e._dataDirty = false;
    e._isContentFilled = false;
    e._scrollInterval = 3;
    e._timeTmp = 0;
    e._gameList = null;
    e.moreGame = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    var t = this.node.getChildByName("PageView");
    this.moreGame = cc.find("bg/BtnMore", this.node);
    this._pageView = t.getComponent(cc.PageView);
    this._content = this._pageView.content;
    this._gamePageNode = this._content.getChildByName("GamePage");
    this._content.removeAllChildren();
  };
  e.prototype.init = function (t) {
    this._gameList = t;
    if (this._gameList && this._gameList.length > 0) {
      this._dataDirty = true;
    } else {
      this.node.active = false;
    }
  };
  e.prototype.onEnable = function () {
    var t = this;
    this.moreGame.on(cc.Node.EventType.TOUCH_START, function () {
      if (l.default.IsDouyin) {
        s.utils.Tool_Douyin.showMoreGamesModal();
      } else if (!l.default.IsOPPO || s.utils.getConfigBoolValue("recommend_bar_show_pannel")) {
        var e = undefined;
        if (s.utils.ServerConfig.more_game_skin == 2) {
          (e = cc.instantiate(t.prefab1)).zIndex = 999;
          t.moreGamesPanel = e.getComponent("MoreGamesPanel1");
        } else {
          (e = cc.instantiate(t.prefab)).zIndex = 999;
          t.moreGamesPanel = e.getComponent("MoreGamesPanel");
        }
        cc.director.getScene().addChild(e);
        t.moreGamesPanel._location = r.SubLocation.isScrollbar;
        t.moreGamesPanel.init(t._gameList);
        t.moreGamesPanel.show();
      } else {
        c.default.showLog("服务器未配置显示更多游戏面板！");
      }
    });
  };
  e.prototype.onDisable = function () {
    this.moreGame.targetOff(this);
  };
  e.prototype.update = function () {
    if (this._dataDirty) {
      this._dataDirty = false;
      this._updateContent();
    }
  };
  e.prototype._updateContent = function () {
    if (this._gameList) {
      s.utils.postRecommentShowData(r.SubLocation.isScrollbar);
      for (var t = Math.floor(this._gameList.length / 4), e = 0, i = 0; i < t; i++) {
        for (var o = [], n = 0; n < 4; n++) {
          o.push(this._gameList[e]);
          e++;
        }
        var a = cc.instantiate(this._gamePageNode);
        a.getComponent("GamePage").init(o);
        this._pageView.addPage(a);
      }
      this._gamePageNode.destroy();
      this._isContentFilled = true;
      this.autoRefrshPageView();
    }
  };
  e.prototype.autoRefrshPageView = function () {
    var t = this;
    this.unscheduleAllCallbacks();
    this.schedule(function () {
      var e = t._pageView.getPages().length;
      var i = t._pageView.getCurrentPageIndex();
      if ((i = i < e && i + 1 !== e ? i + 1 : 0) == 0) {
        t._pageView.scrollToPage(i, 0);
      } else {
        t._pageView.scrollToPage(i, 2.5);
      }
    }, 3.5);
  };
  a([h(cc.Prefab)], e.prototype, "prefab", undefined);
  a([h(cc.Prefab)], e.prototype, "prefab1", undefined);
  return a([u], e);
}(cc.Component);
exports.default = f;