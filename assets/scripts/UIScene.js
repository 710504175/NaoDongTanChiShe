var o;
var n = exports;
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
var a = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var s = function (t, e, i, o) {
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
Object.defineProperty(n, "__esModule", {
  value: true
});
var r = cc._decorator;
var l = r.ccclass;
var c = r.property;
var d = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.aniMain = null;
    e.ndTouchStop = null;
    return e;
  }
  a(e, t);
  e.prototype.doEnter = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    if (this.aniMain) {
      this.aniMain.node.opacity = 0;
      this.aniMain.play().wrapMode = cc.WrapMode.Default;
      this.aniMain.on(cc.Animation.EventType.FINISHED, function () {
        if (t) {
          t();
        }
        e.aniMain.off(cc.Animation.EventType.FINISHED);
      });
    } else if (t) {
      t();
    }
  };
  e.prototype.doExit = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    if (this.aniMain) {
      this.aniMain.play().wrapMode = cc.WrapMode.Reverse;
      this.aniMain.on(cc.Animation.EventType.FINISHED, function () {
        if (t) {
          t();
        }
        e.aniMain.off(cc.Animation.EventType.FINISHED);
      });
    } else if (t) {
      t();
    }
  };
  e.prototype.setTouchStop = function (t) {
    if (this.ndTouchStop) {
      this.ndTouchStop.active = t;
    }
  };
  s([c(cc.Animation)], e.prototype, "aniMain", undefined);
  s([c(cc.Node)], e.prototype, "ndTouchStop", undefined);
  return s([l], e);
}(cc.Component);
n.default = d;