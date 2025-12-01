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
var r = require("./YZ_Constant");
var l = require("./PlatUtils");
var c = require("./CompatibleTool");
var d = cc._decorator;
var u = d.ccclass;
d.property;
var h = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._recommendNode = null;
    e._isInit = false;
    e._gameList = [];
    e._data = null;
    e._curIndex = 0;
    return e;
  }
  var i;
  n(e, t);
  i = e;
  e.prototype.onLoad = function () {
    this._recommendNode = cc.find("Panel/RecommendGamesNode", this.node);
    this._recommendNode.active = false;
    for (var t = 0; t < this._recommendNode.childrenCount; t++) {
      var e = this._recommendNode.children[t].getComponent("GameItem");
      this._gameList.push(e);
    }
  };
  e.prototype.onEnable = function () {
    var t = this;
    s.utils.registerServerInitEvent(function () {
      t._initWidget();
    }, this);
  };
  e.prototype.onDisable = function () {
    s.utils.unregisterServerInitEvent(this);
  };
  e.prototype._initWidget = function () {
    if (!this._isInit) {
      var t = true;
      if (s.utils.isVerticalRecommentPanel()) {
        if (l.default.IsDouyin) {
          if (!s.utils.Tool_Douyin.isShowMoreGamesModal()) {
            this.node.destroy();
          }
        }
        this._data = s.utils.getRecommondGameList();
        if (this.node.parent.getComponentsInChildren(i).length > 1) {
          for (var e = [], o = this._data.length - 1; o >= 0; o--) {
            e.push(this._data[o]);
          }
          this._data = e;
        }
        if (this._data) {
          if (this._data.length > 0) {
            this._isInit = true;
            this._initData();
            this._recommendNode.active = true;
            this.schedule(this._initData, 3);
          } else {
            console.warn("交叉推广数据长度为0");
            t = false;
          }
        } else {
          console.warn("交叉推广数据为null!");
          t = false;
        }
      }
      if (!t) {
        this.node.destroy();
      }
    }
  };
  e.prototype._initData = function () {
    var t = this;
    this._gameList.forEach(function (e) {
      if (t._curIndex > t._data.length - 1) {
        t._curIndex = 0;
      }
      e.init(t._data[t._curIndex], r.SubLocation.isVerticalPanel);
      if (c.default.engineVersion >= 220) {
        cc.tween(e.node).repeat(5, cc.tween().to(0.03, {
          angle: 85
        }).to(0.03, {
          angle: 90
        }).to(0.03, {
          angle: 95
        }).to(0.03, {
          angle: 90
        })).start();
      } else {
        var i = cc.repeat(cc.sequence(cc.rotateTo(0.03, -85), cc.rotateTo(0.03, -90), cc.rotateTo(0.03, -95), cc.rotateTo(0.03, -90)), 5);
        e.node.runAction(i);
      }
      t._curIndex++;
    });
  };
  return i = a([u], e);
}(cc.Component);
exports.default = h;