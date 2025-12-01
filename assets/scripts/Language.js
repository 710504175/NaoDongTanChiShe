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
exports.languageSelect = undefined;
var s = cc._decorator;
var r = s.ccclass;
s.property;
var l = require("./LanguageData");
exports.languageSelect = null;
var c = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.curLanguage = "";
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    cc.game.addPersistRootNode(this.node);
    exports.languageSelect = this;
    if (cc.sys.isNative) {
      cc.game.setFrameRate(58);
    }
  };
  e.prototype.start = function () {
    if (cc.sys.languageCode.toLowerCase().indexOf("zh") > -1) {
      this.curLanguage = "tcssddj_zh";
      console.log("当前语言:zh");
    } else {
      this.curLanguage = "tcssddj_en";
      console.log("当前语言:en");
    }
    l.init(this.curLanguage);
  };
  return a([r], e);
}(cc.Component);
exports.default = c;