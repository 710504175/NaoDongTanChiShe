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
var l = n("UIPop");
var c = cc._decorator;
var d = c.ccclass;
var u = c.property;
var h = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndNextBtn = null;
    e._clickTimes = 2;
    e._showState_banner = 0;
    e._showTimer_banner = 0;
    return e;
  }
  s(e, t);
  e.prototype.onEnable = function () {
    this._showState_banner = 1;
    this._showTimer_banner = 0;
    this._clickTimes = 2;
    this.setTouchStop(false);
    if (this.ndNextBtn) {
      this.ndNextBtn.scale = 0;
      this.ndNextBtn.opacity = 0;
      cc.tween(this.ndNextBtn).delay(4).to(0.3, {
        scale: 0.8,
        opacity: 255
      }).start();
    }
  };
  e.prototype.onDisable = function () {};
  e.prototype.setOpen = function (e, i) {
    if (i === undefined) {
      i = null;
    }
    if (this.isClosed()) {
      t.prototype.setOpen.call(this, e, i);
    } else {
      this._showState_banner = 1;
      this._showTimer_banner = 0;
      this._clickTimes = 2;
    }
  };
  e.prototype.update = function (t) {
    if (this.isOpened()) {
      if (this._showState_banner == 1) {
        this._showTimer_banner += t;
        if (this._showTimer_banner > 1) {
          this._showState_banner = 2;
          this._showTimer_banner = 0;
        }
      } else if (this._showState_banner == 2) {
        this._showTimer_banner += t;
        if (this._showTimer_banner > 1) {
          this._showState_banner = 1;
          this._showTimer_banner = 0;
        }
      }
    }
  };
  e.prototype.onClick_ok = function () {
    this._clickTimes -= 1;
    if (this._clickTimes <= 0) {
      this.setClose(0);
    }
  };
  r([u(cc.Node)], e.prototype, "ndNextBtn", undefined);
  return r([d], e);
}(l.default);
a.default = h;