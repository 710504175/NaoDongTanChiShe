var o;
var n = require;
var a = exports;
o = function (t, e) {
  return (o = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function (t, e) {
    t.__proto__ = e;
  } || function (t, e) {
    for (var i in e) {
      if (e.hasOwnProperty(i)) {
        t[i] = e[i];
      }
    }
  })(t, e);
};
var s = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var r = function (t, e, i, o) {
  var n;
  var a = arguments.length;
  var s = a < 3 ? e : o === null ? o = Object.getOwnPropertyDescriptor(e, i) : o;
  if ((typeof Reflect == "undefined" ? "undefined" : typeof Reflect) == "object" && typeof Reflect.decorate == "function") {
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
Object.defineProperty(a, "__esModule", {
  value: true
});
var l = n("DConfig");
var c = n("DSave");
var d = n("GameRun");
var u = n("UIMgr");
var h = n("UIPop");
var f = cc._decorator;
var _ = f.ccclass;
var p = f.property;
var g = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ebCode = null;
    e.ndTip_error = null;
    e.ndTip_used = null;
    e.btnOk = null;
    e._codeFlag = 0;
    return e;
  }
  s(e, t);
  e.prototype.onEnable = function () {
    this.ebCode.string = "";
    this.ndTip_used.active = false;
    this.ndTip_error.active = false;
    this.btnOk.interactable = false;
    this._codeFlag = 0;
    this.setTouchStop(false);
  };
  e.prototype.onCodeChanged = function () {
    if (this._codeFlag != 0) {
      this._codeFlag = 0;
      this.ndTip_used.active = false;
      this.ndTip_error.active = false;
    }
    this.btnOk.interactable = this.ebCode.string != "";
  };
  e.prototype.onClick_close = function () {
    this.setClose(0);
    this.setTouchStop(true);
    d.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_ok = function () {
    cc.log(this.ebCode.string);
    var t = c.DBase.doUseRedeemCode(this.ebCode.string);
    if (t == 0) {
      this.ndTip_used.active = false;
      this.ndTip_error.active = false;
      u.default.instance.popGetShow.setOpen(function (t) {
        if (t == 1) {
          u.default.instance.popGetShow.setOpen(null, {
            type: l.aw.GetShow.Diamond,
            value: 300
          });
        }
      }, {
        type: l.aw.GetShow.Gold,
        value: 5000
      });
      this.setClose(0);
      this.setTouchStop(true);
    } else if (t == 1) {
      this.ndTip_used.active = true;
      this._codeFlag = 1;
    } else if (t == 2) {
      this.ndTip_error.active = true;
      this._codeFlag = 2;
    }
    d.default.playEFM("ef_ui_button");
  };
  r([p(cc.EditBox)], e.prototype, "ebCode", undefined);
  r([p(cc.Node)], e.prototype, "ndTip_error", undefined);
  r([p(cc.Node)], e.prototype, "ndTip_used", undefined);
  r([p(cc.Button)], e.prototype, "btnOk", undefined);
  return r([_], e);
}(h.default);
a.default = g;