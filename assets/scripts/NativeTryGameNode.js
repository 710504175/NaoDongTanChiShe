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
var l = require("./NativeTryGamesWidget");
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
    d.default.showLog("原生抖动Node");
    if (this._data) {
      this._jumpInfo = this._data.jump_list;
      this._gameJumpInterval = this._data.jump_refresh_time;
      this._isFirst = true;
      this.node.active = true;
      if (r.default.IsHuaWei) {
        this.node.getChildByName("source").getComponent(cc.Label).string = this._jumpInfo[this._index].date[0].source ? this._jumpInfo[this._index].date[0].source : "";
      }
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
      if (t.node.opacity != 0) {
        var e = t._jumpInfo[t._index].tryGameAd;
        var i = t._jumpInfo[t._index].date[0].adId;
        if (e) {
          e.reportAdClick({
            adId: i
          });
          d.default.showLog("抖动试玩上报tryGameAd:" + JSON.stringify(e) + "adid:" + i);
        }
        s.utils.nativeNeedChange = true;
        s.utils.tryGameDate.splice(t._index, 1);
        if (s.utils._nativeTryGameNode) {
          s.utils._nativeTryGameNode.getComponent(l.default).init();
        }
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
      if (this._jumpInfo[this._index]) {
        var i = r.default.IsOPPO ? this._jumpInfo[this._index].date[0].iconUrlList[0] : this._jumpInfo[this._index].date[0].icon;
        if (!(i && !r.default.IsHuaWei)) {
          i = this._jumpInfo[this._index].date[0].imgUrlList[0];
        }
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
        var o = this._jumpInfo[this._index].tryGameAd;
        var n = this._jumpInfo[this._index].date[0].adId;
        if (o && !o.isReportShow) {
          o.reportAdShow({
            adId: n
          });
          o.isReportShow = true;
        }
      } else {
        this._jumping = false;
      }
      if (this.node.opacity == 0) {
        this.node.opacity = 255;
      }
    }
  };
  return a([h], e);
}(cc.Component);
exports.default = f;