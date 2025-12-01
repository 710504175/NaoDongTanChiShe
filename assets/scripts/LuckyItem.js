var o;
var n = require("./Utils");
var a = require;
var s = exports;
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
var r = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var l = function (t, e, i, o) {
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
Object.defineProperty(s, "__esModule", {
  value: true
});
var c = a("GameRun");
var d = a("Tools");
var u = a("UIMgr");
var h = a("DSave");
var f = a("DConfig");
var _ = cc._decorator;
var p = _.ccclass;
var g = _.property;
var v = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.ndIconArea = null;
    e.ndIcons = [];
    e.ndInfo = null;
    e.lbName = null;
    e.lbDeco = null;
    e.ndBtnFree = null;
    e.ndBtnAd = null;
    e._index = 0;
    e._count = 0;
    e._clickCB = null;
    e._state = 0;
    e._iconY = 0;
    e._iconY_dst = 0;
    e._iconVy = 0;
    return e;
  }
  var i;
  r(e, t);
  i = e;
  e.prototype.onLoad = function () {
    for (var t = 0; t < this.ndIcons.length; t++) {
      this.ndIcons[t].setPosition(0, 160 * -t);
    }
  };
  e.prototype.update = function () {
    if (this._state == 1) {
      if (this._iconY < this._iconY_dst - 150) {
        this._iconVy += 3;
        this._iconVy = d.default.getRange(this._iconVy, 0, 30);
      } else if (this._iconY < this._iconY_dst) {
        this._iconVy -= 3;
        this._iconVy = d.default.getRange(this._iconVy, 3, 30);
      }
      var t = this._iconY + this._iconVy;
      if (t >= this._iconY_dst) {
        t = this._iconY_dst;
        this._iconVy = 0;
        this._state = 2;
      }
      this.setIconY(t);
    }
  };
  e.prototype.setClickCB = function (t) {
    this._clickCB = t;
  };
  e.prototype.setInit = function (t, e) {
    this._index = t;
    this._count = e;
    this.setIconY(this._index * i.Icon_DH);
    this._state = 0;
    this.setShowInfo(false);
  };
  e.prototype.doStart = function (t, e) {
    var o = this.ndIcons.length * i.Icon_DH;
    var n = this._iconY % o;
    n = n < 0 ? n + o : n;
    this.setIconY(n);
    this._index = t;
    this._iconY_dst = this._index * i.Icon_DH;
    this._iconY_dst += e * o;
    this._state = 1;
    this._iconVy = 0;
    this.setShowInfo(false);
  };
  e.prototype.setIconY = function (t) {
    this._iconY = t;
    for (var e = this.ndIcons.length, o = e * i.Icon_DH, n = (e - 1) * i.Icon_DH / 2, a = 0; a < e; a++) {
      var s = this._iconY - a * i.Icon_DH;
      if ((s %= o) > n) {
        s -= o;
      } else if (s < -n) {
        s += o;
      }
      this.ndIcons[a].setPosition(0, s);
    }
  };
  e.prototype.setShowInfo = function (t) {
    this.ndInfo.active = t;
    if (t) {
      var e = [["无敌护盾", "获得无敌效果", "获得无敌效果(持续时间x3)"], ["成长药水", "蛇蛇成长加倍", "蛇蛇成长加倍(持续时间x3)"], ["虹吸磁铁", "扩大吸食范围", "扩大吸食范围(持续时间x3)"], ["金币翻倍", "获得收益翻倍", "获得收益翻倍(持续时间x3)"], ["加速鞋子", "加速效果提升", "加速效果提升(持续时间x3)"], ["保命头盔", "抵御1次死亡", "抵御3次死亡"]];
      this.lbName.string = e[this._index][0];
      if (this._count > 1) {
        this.lbDeco.string = e[this._index][2];
      } else {
        this.lbDeco.string = e[this._index][1];
      }
      this.ndBtnAd.active = true;
      this.ndBtnFree.active = false;
    }
    for (var i = 0; i < this.ndIcons.length; i++) {
      this.ndIcons[i].active = i == this._index || !t;
    }
  };
  e.prototype.isRunOver = function () {
    return this._state == 2;
  };
  e.prototype.getIconCnt = function () {
    return this.ndIcons.length;
  };
  e.prototype.onClick_free = function () {
    if (this._clickCB) {
      this._clickCB(this._index, this._count);
    }
    c.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_ad = function () {
    var t = this;
    if (u.default.instance.isDebug) {
      if (t._clickCB) {
        t._clickCB(t._index, t._count);
      }
      c.default.playEFM("ef_ui_button");
      return void h.DDaily.addProg(f.aw.Daily.WatchAds, 1);
    }
    n.utils.adManager.ShowVideo(function (e) {
      if (e) {
        if (t._clickCB) {
          t._clickCB(t._index, t._count);
        }
        c.defsult.resumeBGM();
        h.DDaily.addProg(f.aw.Daily.WatchAds, 1);
      } else {
        c.default.resumeBGM();
        if (u.default.instance.tipsNode.active == 0) {
          u.default.instance.tipsNode.active = true;
          u.default.instance.tipsNode.getChildByName("info").getComponent(cc.Label).string = "暂无视频";
          setTimeout(function () {
            u.default.instance.tipsNode.active = false;
          }, 1500);
        }
      }
    });
    c.default.playEFM("ef_ui_button");
  };
  e.Icon_DH = 160;
  l([g(cc.Node)], e.prototype, "ndIconArea", undefined);
  l([g([cc.Node])], e.prototype, "ndIcons", undefined);
  l([g(cc.Node)], e.prototype, "ndInfo", undefined);
  l([g(cc.Label)], e.prototype, "lbName", undefined);
  l([g(cc.Label)], e.prototype, "lbDeco", undefined);
  l([g(cc.Node)], e.prototype, "ndBtnFree", undefined);
  l([g(cc.Node)], e.prototype, "ndBtnAd", undefined);
  return i = l([p], e);
}(cc.Component);
s.default = v;