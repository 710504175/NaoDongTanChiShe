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
var l = require("./AldUtils");
var c = require("./CompatibleTool");
var d = require("./YZ_Constant");
var u = require("./YwLogUtils");
var h = cc._decorator;
var f = h.ccclass;
var _ = h.property;
var p = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.prefab = null;
    e.prefab1 = null;
    e.btnMoreGames = null;
    e.moreGamesPanel = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    var t = this;
    this.btnMoreGames = this.node.getChildByName("Btn_MoreGames");
    this.btnMoreGames.active = false;
    var e;
    var i = this;
    var o = this.btnMoreGames.getChildByName("Background").getComponent(cc.Sprite);
    if (s.utils.ServerConfig) {
      e = s.utils.ServerConfig.more_game_icon;
    } else {
      cc.warn("没有服务器配置");
    }
    if (e && !this.bgTexture) {
      c.default.LoadRes(e, function (e, n) {
        if (!e && cc.isValid(t) && o.node) {
          var a = o.node.getContentSize();
          i.bgTexture = new cc.SpriteFrame(n);
          o.spriteFrame = i.bgTexture;
          o.node.setContentSize(a);
        }
      });
    }
  };
  e.prototype.onEnable = function () {
    var t = this;
    s.utils.registerServerInitEvent(function () {
      t._setBtnVisible();
    }, this);
  };
  e.prototype.onDisable = function () {
    s.utils.unregisterServerInitEvent(this);
  };
  e.prototype._setBtnVisible = function () {
    var t = true;
    if (s.utils.isShowMoreGamesWidget()) {
      if (r.default.IsQQ) {
        this.btnMoreGames.active = true;
      } else if (r.default.Is4399) {
        this.btnMoreGames.active = true;
      } else if (r.default.IsNativeAndroid && s.utils.Tool_Native && s.utils.config.nativeAndroidConfig.channel == "oppo") {
        this.btnMoreGames.active = true;
      } else if (s.utils.getConfigBoolValue("show_oppo_rec")) {
        this.btnMoreGames.active = true;
      } else {
        var e = s.utils.getRecommondGameList();
        if (e) {
          if (e.length > 0) {
            this.btnMoreGames.active = true;
          } else {
            cc.warn("\b\b交叉推广数据列表长度为0, 更多游戏按钮不显示!");
            t = false;
          }
        } else {
          cc.warn("\b\b交叉推广数据列表数据为null, 更多游戏按钮不显示!");
          t = false;
        }
      }
    } else {
      t = false;
    }
    if (!t) {
      this.node.destroy();
    }
  };
  e.prototype.onBtnClickedHandler = function () {
    if (r.default.IsQQ) {
      s.utils.adManager.ShowAppBox(true);
    } else if (r.default.Is4399) {
      s.utils.Tool_4399.showRecommend();
    } else if (r.default.IsNativeAndroid && s.utils.Tool_Native && s.utils.Tool_Native.moreGameShowType == 1) {
      s.utils.Tool_Native.showMoreGames();
      s.utils.postDataByLocation("123", d.SubLocation.isMoreGame, 0);
    } else if (r.default.IsDouyin) {
      s.utils.Tool_Douyin.showMoreGamesModal();
    } else {
      if (s.utils.getConfigBoolValue("show_oppo_rec")) {
        u.default.showLog("服务器配置显示官方互推！");
        return void s.utils.oppoTool.showOppoGamePortal();
      }
      var t = s.utils.getRecommondGameList();
      if (t && t.length > 0) {
        u.default.showLog("MoreGamePanel 交叉推广数据:", JSON.stringify(t));
        var e = undefined;
        if (s.utils.ServerConfig.more_game_skin == 2) {
          (e = cc.instantiate(this.prefab1)).zIndex = 999999;
          this.moreGamesPanel = e.getComponent("MoreGamesPanel1");
        } else {
          (e = cc.instantiate(this.prefab)).zIndex = 999999;
          this.moreGamesPanel = e.getComponent("MoreGamesPanel");
        }
        cc.director.getScene().addChild(e);
        this.moreGamesPanel._location = d.SubLocation.isMoreGame;
        this.moreGamesPanel.init(t);
        this.moreGamesPanel.show();
        l.default.SendEvent("点击更多游戏按钮");
      } else {
        u.default.showLog("获取交叉推广数据失败!");
      }
    }
  };
  a([_(cc.Prefab)], e.prototype, "prefab", undefined);
  a([_(cc.Prefab)], e.prototype, "prefab1", undefined);
  return a([f], e);
}(cc.Component);
exports.default = p;