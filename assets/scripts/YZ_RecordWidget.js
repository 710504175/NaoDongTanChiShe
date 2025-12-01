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
l.property;
var d = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._panel = null;
    e._normalBtn = null;
    e._actionBtn = null;
    e._isRecording = false;
    e._originScale = 1;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this._panel = this.node.getChildByName("Panel");
    this._panel.active = false;
    var t = this._panel.getChildByName("Background");
    this._normalBtn = t.getChildByName("normalBtn");
    this._actionBtn = t.getChildByName("actionBtn");
    this._originScale = this._actionBtn.scale;
  };
  e.prototype._onGameMessage = function (t) {
    switch (t.type) {
      case "YZ_RecordStart":
      case "YZ_RecordEnd":
        this._updateState();
    }
  };
  e.prototype.onEnable = function () {
    var t = this;
    cc.game.on("YZ_CommonMessage", this._onGameMessage, this);
    s.utils.registerServerInitEvent(function () {
      t._panel.on(cc.Node.EventType.TOUCH_END, function (t) {
        t.stopPropagation();
        if (s.utils.isRecording) {
          s.utils.isSuccess = undefined;
          if (s.utils.cur_tool && s.utils.cur_tool.isClickEnd != null) {
            s.utils.cur_tool.isClickEnd = true;
          }
          s.utils.recordEnd();
        } else {
          s.utils.recordStart();
        }
      }, t);
      t._updateState();
      if (s.utils.isShowRecordWidget()) {
        t._panel.active = true;
      } else {
        r.default.showLog("不支持录屏!");
        t.node.destroy();
      }
    }, this);
    if (s.utils.cur_tool && s.utils.cur_tool.isAutoShare != null) {
      s.utils.cur_tool.isAutoShare = true;
    }
  };
  e.prototype.onDisable = function () {
    cc.game.targetOff(this);
  };
  e.prototype._updateState = function () {
    if (s.utils.isRecording) {
      this._normalBtn.active = false;
      this._actionBtn.active = true;
      this._actionBtn.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(0.3, 0.8 * this._originScale), cc.scaleTo(0.3, this._originScale))));
    } else {
      this._normalBtn.active = true;
      this._actionBtn.stopAllActions();
      this._actionBtn.active = false;
    }
  };
  return a([c], e);
}(cc.Component);
exports.default = d;