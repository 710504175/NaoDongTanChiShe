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
    e.ndTeachs = [];
    e._index = 0;
    e._step = 0;
    e._overCB = null;
    return e;
  }
  a(e, t);
  e.prototype.onDisable = function () {};
  e.prototype.setTeach = function (t, e) {
    var i = this;
    this._index = t;
    this._step = 0;
    this._overCB = e;
    this.node.active = true;
    for (var o = 0; o < this.ndTeachs.length; o++) {
      this.ndTeachs[o].active = o == this._index;
    }
    var n = this.ndTeachs[this._index].getComponent(cc.Animation);
    n.play().wrapMode = cc.WrapMode.Normal;
    n.once(cc.Animation.EventType.FINISHED, function () {
      i._step = 1;
    });
  };
  e.prototype.onClick_teach = function () {
    var t = this;
    if (this._step == 1) {
      this._step = 2;
      var e = this.ndTeachs[this._index].getComponent(cc.Animation);
      if (e) {
        e.play().wrapMode = cc.WrapMode.Reverse;
        e.once(cc.Animation.EventType.FINISHED, function () {
          t.node.active = false;
          if (t._overCB) {
            t._overCB();
            t._overCB = null;
          }
        });
      } else {
        this.node.active = false;
        if (this._overCB) {
          this._overCB();
          this._overCB = null;
        }
      }
    }
  };
  s([c([cc.Node])], e.prototype, "ndTeachs", undefined);
  return s([l], e);
}(cc.Component);
n.default = d;