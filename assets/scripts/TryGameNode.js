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
var c = require("./CompatibleTool");
var d = require("./YwLogUtils");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._data = null;
    e._icon = null;
    e._nameLabel = null;
    e._gameJumpInterval = -1;
    e._jumpInfo = null;
    e._index = -1;
    e._jumping = false;
    e._isFirst = false;
    e._mask = null;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this._icon = cc.find("Mask/Icon", this.node).getComponent(cc.Sprite);
    this._mask = cc.find("Mask", this.node);
  };
  e.prototype.init = function (t) {
    this._data = t;
    if (this._data) {
      this._jumpInfo = this._data.jump_list;
      this._gameJumpInterval = this._data.jump_refresh_time;
      this._isFirst = true;
      this.node.active = false;
    } else {
      this.node.active = false;
    }
  };
  e.prototype.showNextItem = function () {
    this.unscheduleAllCallbacks();
    this.jump();
    this.schedule(this.jump, this._gameJumpInterval);
  };
  e.prototype.onEnable = function () {
    var t = this;
    this.jump();
    this.schedule(this.jump, this._gameJumpInterval);
    this.node.on(cc.Node.EventType.TOUCH_START, function () {
      if (t._jumpInfo[t._index] && t._jumpInfo[t._index].appid) {
        d.default.showLog("小游戏跳转! info=" + t._jumpInfo[t._index]);
        if (l.default.IsDouyin) {
          s.utils.Tool_Douyin.showMoreGamesModal();
        } else if (l.default.IsQQ) {
          s.utils.adManager.ShowAppBox(true);
        } else {
          var e = t._index;
          t._postClickData(t._jumpInfo[e].appid);
          s.utils.navigateToMiniGame(t._jumpInfo[e], function (i) {
            if (i && t._jumpInfo && t._jumpInfo[e] && t._jumpInfo[e].appid) {
              t._postData(t._jumpInfo[e].appid);
            }
          });
        }
        t.showNextItem();
      }
    }, this);
  };
  e.prototype.onDisable = function () {
    this.unscheduleAllCallbacks();
    this.node.targetOff(this);
  };
  e.prototype.jump = function () {
    var t = this;
    if (!this._jumping) {
      this._jumping = true;
      this._index = this._index + 1;
      if (this._index >= this._jumpInfo.length) {
        this._index = 0;
      }
      var e = this._icon.node.getContentSize();
      if (this._jumpInfo[this._index] && this._jumpInfo[this._index].icon) {
        var i = this._jumpInfo[this._index].icon;
        c.default.LoadRes(i, function (i, o) {
          if (!i && cc.isValid(t) && t._icon) {
            t._icon.spriteFrame = new cc.SpriteFrame(o);
            t._icon.node.setContentSize(e);
            if (t._isFirst) {
              d.default.showLog("当前试玩第一次加载！！！！！");
              t._mask.active = true;
              t._isFirst = false;
            }
          }
          t._jumping = false;
        });
      } else {
        this._jumping = false;
      }
    }
  };
  e.prototype._setName = function (t) {
    if (t) {
      if (t.length > 5) {
        this._nameLabel.string = t.slice(0, 5) + "...";
        this._nameLabel.node.scale = 0.7;
      } else {
        this._nameLabel.string = t;
      }
    } else {
      this._nameLabel.string = "";
    }
  };
  e.prototype._postData = function (t) {
    s.utils.postDataByLocation(t, r.SubLocation.isTryGame, 1);
  };
  e.prototype._postClickData = function (t) {
    s.utils.postDataByLocation(t, r.SubLocation.isTryGame, 0);
  };
  return a([h], e);
}(cc.Component);
exports.default = f;