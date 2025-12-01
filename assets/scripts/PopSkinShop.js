var o;
var n = require;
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
var l = n("DConfig");
var c = n("DRes");
var d = n("DSave");
var u = n("GameRun");
var h = n("Tools");
var f = n("SkinItem");
var _ = n("UIPop");
n("UIMenu");
var p = cc._decorator;
var g = p.ccclass;
var v = p.property;
var y = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.svSkins = null;
    e.pfSkinItem = null;
    e._skinList = [];
    e._skinShowList = [];
    e._selectIdx = 0;
    return e;
  }
  s(e, t);
  e.prototype.onLoad = function () {
    var t = this;
    this.svSkins.content.removeAllChildren();
    this._skinList = [];
    for (var e = l.aw.SnakeSkin.COUNT - 1, i = 0; i < e; i++) {
      var o = c.DRes.getJson_snakeSkin(i, c.DRes.SnakeSkinsData.Order);
      var n = cc.instantiate(this.pfSkinItem);
      this.svSkins.content.addChild(n);
      var a = n.getComponent(f.default);
      a.setInfo(i, function (e, i) {
        if (i == 0) {
          t.setSelect(e);
        } else {
          t.refreshShow();
        }
      });
      this._skinList.push({
        skinIdx: i,
        order: o,
        skinItem: a
      });
    }
    this._skinList = this._skinList.sort(function (t, e) {
      return t.order - e.order;
    });
  };
  e.prototype.onEnable = function () {
    var t = this;
    this.setTouchStop(true);
    this._skinShowList = [];
    for (var e = d.DSnake.getSkinIdx(), i = 0, o = 0; o < this._skinList.length; o++) {
      var n = this._skinList[o].skinIdx;
      var a = c.DRes.getJson_snakeSkin(n, c.DRes.SnakeSkinsData.Useable) == 1 || d.DSnake.isSkinGet(n);
      this._skinList[o].skinItem.node.active = a;
      if (a) {
        if (e == n) {
          i = this._skinShowList.length;
        }
        this._skinShowList.push(this._skinList[o]);
      }
    }
    var s = this.svSkins.content.getContentSize();
    var r = 280 * this._skinShowList.length + 200;
    r = r > s.width ? r : s.width;
    this.svSkins.content.setContentSize(r, s.height);
    o = 0;
    for (; o < this._skinShowList.length; o++) {
      var l = Math.abs(o - i);
      var u = this._skinShowList[o].skinItem.node;
      u.setPosition(240 + 280 * o, 0);
      if (l < 6) {
        u.setScale(0);
        if (l == 0) {
          cc.tween(u).to(0.2, {
            scale: 1
          }).delay(1).call(function () {
            t.setTouchStop(false);
          }).start();
        } else {
          cc.tween(u).delay(0.2 * l).to(0.3, {
            scale: 1
          }).start();
        }
      } else {
        u.setScale(1);
      }
    }
    this.refreshShow();
    this._selectIdx = -1;
    this.setSelect(e);
    setTimeout(function () {
      t.focusSkin(i);
    }, 0.1);
  };
  e.prototype.update = function () {};
  e.prototype.refreshShow = function () {
    for (var t = 0; t < this._skinShowList.length; t++) {
      this._skinShowList[t].skinItem.refreshShow();
    }
  };
  e.prototype.setSelect = function (t) {
    var e = this.getSkinListIdx(t);
    if (this._selectIdx != e) {
      if (this._selectIdx >= 0) {
        this._skinShowList[this._selectIdx].skinItem.setSelected(false);
      }
      this._selectIdx = e;
      if (this._selectIdx >= 0) {
        this._skinShowList[this._selectIdx].skinItem.setSelected(true);
      }
    }
  };
  e.prototype.focusSkin = function (t, e) {
    if (e === undefined) {
      e = 0;
    }
    var i = this.svSkins.node.getContentSize();
    var o = this.svSkins.content.getContentSize();
    var n = this._skinShowList[t].skinItem.node.getPosition();
    var a = o.width - i.width;
    var s = i.width / 2 - n.x;
    s = h.default.getRange(s, -a, 0);
    if (e > 0) {
      cc.tween(this.svSkins.content).to(e, {
        x: s
      }).start();
    } else {
      this.svSkins.content.setPosition(s, 0);
    }
  };
  e.prototype.getSkinListIdx = function (t) {
    for (var e = 0; e < this._skinShowList.length; e++) {
      if (this._skinShowList[e].skinIdx == t) {
        return e;
      }
    }
    return 0;
  };
  e.prototype.onClick_close = function () {
    this.setClose(0);
    u.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_startGame = function () {
    this.setClose(1);
    u.default.playEFM("ef_ui_button");
  };
  r([v(cc.ScrollView)], e.prototype, "svSkins", undefined);
  r([v(cc.Prefab)], e.prototype, "pfSkinItem", undefined);
  return r([g], e);
}(_.default);
a.default = y;