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
var r = cc._decorator;
var l = r.ccclass;
r.property;
var c = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.progressLbl = null;
    e.progressBar = null;
    e.tripNode = null;
    e.tripProgressLbl = null;
    e._location = "default";
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this.progressLbl = this.node.getComponentInChildren(cc.Label);
    this.progressBar = this.node.getComponentInChildren(cc.ProgressBar);
    this.tripNode = cc.find("Mask/tripNode", this.node);
    this.tripNode.opacity = 0;
    this.tripProgressLbl = this.tripNode.getComponentInChildren(cc.Label);
  };
  e.prototype.init = function (t) {
    var e = this;
    if (t && t.location) {
      this._location = t.location;
    }
    cc.log("wid s==========" + s.utils.yzRedBagInfo.totalProgress + " pro =" + s.utils.yzRedBagInfo.progress);
    this.progressBar.progress = s.utils.yzRedBagInfo.progress / s.utils.yzRedBagInfo.totalProgress;
    this.progressLbl.string = s.utils.yzRedBagInfo.progress + "/" + s.utils.yzRedBagInfo.totalProgress;
    this.tripProgressLbl.string = "通过" + s.utils.yzRedBagInfo.totalProgress + "关即可领取红包";
    if (s.utils.yzRedBagInfo.progress >= s.utils.yzRedBagInfo.totalProgress) {
      cc.find("Mask/Icon/pro_cghb", this.node).active = false;
      cc.find("Mask/Icon/pro_full", this.node).active = true;
      cc.find("Mask/Icon/pro_full", this.node).stopAllActions();
      cc.find("Mask/Icon/pro_full", this.node).runAction(cc.repeatForever(cc.sequence(cc.scaleTo(0.5, 1.2), cc.scaleTo(0.5, 1))));
    } else {
      cc.find("Mask/Icon/pro_cghb", this.node).active = true;
      cc.find("Mask/Icon/pro_full", this.node).active = false;
      cc.find("Mask/Icon/pro_full", this.node).stopAllActions();
    }
    setTimeout(function () {
      if (e.tripNode && cc.isValid(e.tripNode)) {
        e.tripNode.runAction(cc.sequence(cc.fadeIn(0.3), cc.callFunc(function () {
          if (e.tripNode && cc.isValid(e.tripNode)) {
            e.tripNode.runAction(cc.sequence(cc.delayTime(5), cc.fadeOut(0.3)));
          }
        })));
      }
    }, 3000);
  };
  e.prototype.onEnable = function () {
    var t = this;
    this.init();
    s.utils.SendEvent("红包进度挂件-" + this._location + "-展示成功");
    cc.game.on("YZ_RED_BAG_PROGRESS_CHANGE", function () {
      t.init();
    }, this);
  };
  e.prototype.showOpenRedBagPanel = function () {
    s.utils.SendEvent("红包进度挂件-" + this._location + "-点击上报");
    if (s.utils.yzRedBagInfo.progress >= s.utils.yzRedBagInfo.totalProgress) {
      s.utils.showOpenRedBagPanel({
        showType: 2
      });
    } else {
      s.utils.showMsg("再挑战" + (s.utils.yzRedBagInfo.totalProgress - s.utils.yzRedBagInfo.progress) + "关即可领取现金红包");
    }
  };
  e.prototype.onDisable = function () {
    this.unscheduleAllCallbacks();
    this.node.targetOff(this);
    cc.game.targetOff(this);
  };
  return a([l], e);
}(cc.Component);
exports.default = c;