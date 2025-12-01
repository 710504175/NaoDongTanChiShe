var o;
var n;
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
a.PopState = undefined;
(function (t) {
  t[t.Closed = 0] = "Closed";
  t[t.Opening = 1] = "Opening";
  t[t.Opened = 2] = "Opened";
  t[t.Closing = 3] = "Closing";
})(n = a.PopState || (a.PopState = {}));
var l = cc._decorator;
var c = l.ccclass;
var d = l.property;
var u = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndBlackBg = null;
    e.ndMain = null;
    e.ndTouchStop = null;
    e._popState = n.Closed;
    e._closeCB = null;
    return e;
  }
  s(e, t);
  e.prototype.reset = function (t) {
    if (t === undefined) {
      t = null;
    }
  };
  e.prototype.setOpen = function (t, e) {
    var i = this;
    if (e === undefined) {
      e = null;
    }
    if (this.isClosed()) {
      this.node.active = true;
      this._closeCB = t;
      this.ndMain.setScale(1);
      var o = this.ndMain.getComponent(cc.Animation);
      if (o) {
        this._popState = n.Opening;
        this.ndBlackBg.opacity = 0;
        cc.tween(this.ndBlackBg).to(0.5, {
          opacity: 150
        }).start();
        o.play();
        o.once(cc.Animation.EventType.FINISHED, function () {
          i._popState = n.Opened;
        });
      } else {
        this._popState = n.Opened;
        this.ndBlackBg.opacity = 150;
      }
      this.reset(e);
    }
  };
  e.prototype.setClose = function (t) {
    var e = this;
    if (this.isOpened()) {
      var i = this._closeCB;
      this._closeCB = null;
      this._popState = n.Closing;
      if (i) {
        i(0, t);
      }
      cc.tween(this.ndBlackBg).to(0.2, {
        opacity: 0
      }).start();
      cc.tween(this.ndMain).to(0.2, {
        scale: 0
      }).call(function () {
        e._popState = n.Closed;
        e.node.active = false;
        if (i) {
          i(1, t);
        }
      }).start();
    }
  };
  e.prototype.isOpened = function () {
    return this._popState == n.Opened;
  };
  e.prototype.isClosed = function () {
    return this._popState == n.Closed;
  };
  e.prototype.setTouchStop = function (t) {
    if (this.ndTouchStop) {
      this.ndTouchStop.active = t;
    }
  };
  r([d(cc.Node)], e.prototype, "ndBlackBg", undefined);
  r([d(cc.Node)], e.prototype, "ndMain", undefined);
  r([d(cc.Node)], e.prototype, "ndTouchStop", undefined);
  return r([c], e);
}(cc.Component);
a.default = u;