var o = this && this.__decorate || function (t, e, i, o) {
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
var n = cc._decorator;
var a = n.ccclass;
n.property;
var s = function () {
  function t() {}
  t.getItem = function (t, e) {
    return cc.sys.localStorage.getItem(t) || e || null;
  };
  t.setItem = function (t, e) {
    cc.sys.localStorage.setItem(t, e);
  };
  t.clearItems = function () {
    cc.sys.localStorage.clear();
  };
  return o([a], t);
}();
exports.default = s;