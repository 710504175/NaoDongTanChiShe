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
var r = require("./CompatibleTool");
var l = require("./YwLogUtils");
var c = cc._decorator;
var d = c.ccclass;
c.property;
var u = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._panel = null;
    e._handImg = null;
    e._callback = null;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "Callback", {
    set: function (t) {
      this._callback = t;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.onLoad = function () {
    this._panel = this.node.getChildByName("Panel");
    this._panel.active = false;
    this._handImg = cc.find("Panel/handImg", this.node);
    this._handImg.runAction(cc.repeatForever(cc.sequence(cc.moveBy(0.5, r.default.position(0, -50)), cc.moveBy(0.5, r.default.position(0, 50)))));
  };
  e.prototype.onEnable = function () {
    var t = this;
    s.utils.registerServerInitEvent(function () {
      if (s.utils.isShowCreateShortcutWidget()) {
        t._panel.active = true;
      } else {
        t.node.destroy();
      }
    }, this);
  };
  e.prototype.onDisable = function () {
    s.utils.unregisterServerInitEvent(this);
  };
  e.prototype.onBtnClickHandler = function (t) {
    var e = this;
    switch (t.target.name) {
      case "Btn_Shortcut":
        if (s.utils.canCreateShortcut()) {
          s.utils.createShortcut(function (t) {
            if (t) {
              l.default.showLog("快捷方式创建成功！");
              if (e._callback) {
                e._callback(true);
              }
            } else {
              l.default.showLog("快捷方式创建失败！");
              if (e._callback) {
                e._callback(false);
              }
            }
          });
        }
    }
  };
  return a([d], e);
}(cc.Component);
exports.default = u;