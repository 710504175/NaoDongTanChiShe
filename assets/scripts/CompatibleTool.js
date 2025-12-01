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
var s = cc._decorator;
var r = s.ccclass;
s.property;
var l = function (t) {
  function e() {
    return t !== null && t.apply(this, arguments) || this;
  }
  n(e, t);
  Object.defineProperty(e, "engineVersion", {
    get: function () {
      if (this._engineVersion > 0) {
        return this._engineVersion;
      }
      var t = cc.ENGINE_VERSION;
      return parseInt(t.substr(t.indexOf(".") - 1, t.length).split(".").join(""));
    },
    enumerable: false,
    configurable: true
  });
  e.position = function (t, e) {
    if (this.engineVersion >= 240) {
      return cc.v3(t, e);
    } else {
      return cc.v2(t, e);
    }
  };
  e.LoadRes = function (t, e) {
    var i;
    if (this.engineVersion >= 240) {
      if ((i = t.substr(t.lastIndexOf("."))) != ".jpg" && i != ".png" && i != ".jpeg") {
        cc.assetManager.loadRemote(t, {
          ext: ".jpeg"
        }, e);
        cc.assetManager.loadRemote(t, {
          ext: ".jpg"
        }, e);
        cc.assetManager.loadRemote(t, {
          ext: ".png"
        }, e);
      } else {
        cc.assetManager.loadRemote(t, e);
      }
    } else if ((i = t.substr(t.lastIndexOf("."))) != ".jpg" && i != ".png" && i != ".jpeg") {
      cc.loader.load({
        url: t,
        type: "jpeg"
      }, e);
      cc.loader.load({
        url: t,
        type: "jpg"
      }, e);
      cc.loader.load({
        url: t,
        type: "png"
      }, e);
    } else {
      cc.loader.load(t, e);
    }
  };
  e._engineVersion = 0;
  return a([r], e);
}(cc.Component);
exports.default = l;