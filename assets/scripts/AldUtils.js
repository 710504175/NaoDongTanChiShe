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
var n = require("./YZ_Constant");
var a = require("./Utils");
var s = require("./YwLogUtils");
var r = cc._decorator;
var l = r.ccclass;
r.property;
var c = function () {
  function t() {}
  t.StartGame = function (t, e) {
    var i = e ? e + ",第" + t + "关" : "第" + t + "关";
    s.default.showLog("关卡：" + i + "开始");
    if (a.utils.cur_tool && a.utils.cur_tool.postLevel) {
      a.utils.cur_tool.postLevel(t, n.LevelStatus.GameStart, i);
    }
  };
  t.GameWin = function (t, e, i) {
    if (e === undefined) {
      e = 0;
    }
    var o = i ? i + ",第" + t + "关" : "第" + t + "关";
    s.default.showLog("关卡：" + o + "胜利");
    if (a.utils.cur_tool && a.utils.cur_tool.postLevel) {
      a.utils.cur_tool.postLevel(t, n.LevelStatus.GameWin, o);
    }
  };
  t.GameFail = function (t, e) {
    var i = e ? e + ",第" + t + "关" : "第" + t + "关";
    s.default.showLog("关卡：" + i + "失败");
    if (a.utils.cur_tool && a.utils.cur_tool.postLevel) {
      a.utils.cur_tool.postLevel(t, n.LevelStatus.GameFail, i);
    }
  };
  t.GameSkip = function (t, e) {
    var i = e ? e + ",第" + t + "关" : "第" + t + "关";
    if (a.utils.cur_tool && a.utils.cur_tool.postLevel) {
      a.utils.cur_tool.postLevel(t, n.LevelStatus.GameSkip, i);
    }
  };
  t.UseTool = function () {};
  t.SendEvent = function (t) {
    s.default.showLog("事件上报:" + t);
    if (a.utils.cur_tool && a.utils.cur_tool.sendEvent) {
      a.utils.cur_tool.sendEvent(t);
    }
  };
  return o([l], t);
}();
exports.default = c;