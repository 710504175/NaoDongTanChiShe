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
var s;
var r = cc._decorator;
var l = r.ccclass;
var c = r.property;
var d = r.disallowMultiple;
var u = r.menu;
var h = r.executionOrder;
(function (t) {
  t[t.NONE = 0] = "NONE";
  t[t.TOGGLE = 1] = "TOGGLE";
  t[t.SWITCH = 2] = "SWITCH";
})(s || (s = {}));
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.icon = null;
    e.title = null;
    e.selectedMode = s.NONE;
    e.selectedFlag = null;
    e.selectedSpriteFrame = null;
    e._unselectedSpriteFrame = null;
    e.adaptiveSize = false;
    e._selected = false;
    e._eventReg = false;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "selected", {
    get: function () {
      return this._selected;
    },
    set: function (t) {
      this._selected = t;
      if (this.selectedFlag) {
        switch (this.selectedMode) {
          case s.TOGGLE:
            this.selectedFlag.active = t;
            break;
          case s.SWITCH:
            var e = this.selectedFlag.getComponent(cc.Sprite);
            if (e) {
              e.spriteFrame = t ? this.selectedSpriteFrame : this._unselectedSpriteFrame;
            }
        }
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "btnCom", {
    get: function () {
      if (!this._btnCom) {
        this._btnCom = this.node.getComponent(cc.Button);
      }
      return this._btnCom;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.onLoad = function () {
    if (this.selectedMode == s.SWITCH) {
      var t = this.selectedFlag.getComponent(cc.Sprite);
      this._unselectedSpriteFrame = t.spriteFrame;
    }
  };
  e.prototype.onDestroy = function () {
    this.node.off(cc.Node.EventType.SIZE_CHANGED, this._onSizeChange, this);
  };
  e.prototype._registerEvent = function () {
    if (!this._eventReg) {
      if (this.btnCom && this.list.selectedMode > 0) {
        this.btnCom.clickEvents.unshift(this.createEvt(this, "onClickThis"));
      }
      if (this.adaptiveSize) {
        this.node.on(cc.Node.EventType.SIZE_CHANGED, this._onSizeChange, this);
      }
      this._eventReg = true;
    }
  };
  e.prototype._onSizeChange = function () {
    this.list._onItemAdaptive(this.node);
  };
  e.prototype.createEvt = function (t, e, i) {
    if (i === undefined) {
      i = null;
    }
    if (t.isValid) {
      t.comName = t.comName || t.name.match(/\<(.*?)\>/g).pop().replace(/\<|>/g, "");
      var o = new cc.Component.EventHandler();
      o.target = i || t.node;
      o.component = t.comName;
      o.handler = e;
      return o;
    }
  };
  e.prototype.showAni = function (t, e, i) {
    var o;
    var n = this;
    switch (t) {
      case 0:
        o = [cc.scaleTo(0.2, 0.7), cc.moveBy(0.3, 0, 2 * this.node.height)];
        break;
      case 1:
        o = [cc.scaleTo(0.2, 0.7), cc.moveBy(0.3, 2 * this.node.width, 0)];
        break;
      case 2:
        o = [cc.scaleTo(0.2, 0.7), cc.moveBy(0.3, 0, -2 * this.node.height)];
        break;
      case 3:
        o = [cc.scaleTo(0.2, 0.7), cc.moveBy(0.3, -2 * this.node.width, 0)];
        break;
      default:
        o = [cc.scaleTo(0.3, 0.1)];
    }
    if (e || i) {
      o.push(cc.callFunc(function () {
        if (i) {
          n.list._delSingleItem(n.node);
          for (var t = n.list.displayData.length - 1; t >= 0; t--) {
            if (n.list.displayData[t].id == n.listId) {
              n.list.displayData.splice(t, 1);
              break;
            }
          }
        }
        e();
      }));
    }
    this.node.runAction(cc.sequence(o));
  };
  e.prototype.onClickThis = function () {
    this.list.selectedId = this.listId;
  };
  a([c({
    type: cc.Sprite,
    tooltip: ""
  })], e.prototype, "icon", undefined);
  a([c({
    type: cc.Node,
    tooltip: ""
  })], e.prototype, "title", undefined);
  a([c({
    type: cc.Enum(s),
    tooltip: ""
  })], e.prototype, "selectedMode", undefined);
  a([c({
    type: cc.Node,
    tooltip: "",
    visible: function () {
      return this.selectedMode > s.NONE;
    }
  })], e.prototype, "selectedFlag", undefined);
  a([c({
    type: cc.SpriteFrame,
    tooltip: "",
    visible: function () {
      return this.selectedMode == s.SWITCH;
    }
  })], e.prototype, "selectedSpriteFrame", undefined);
  a([c({
    tooltip: ""
  })], e.prototype, "adaptiveSize", undefined);
  return a([l, d(), u("自定义组件/List Item"), h(-5001)], e);
}(cc.Component);
exports.default = f;