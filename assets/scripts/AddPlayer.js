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
var l = n("DSave");
var c = n("GameRun");
l = n("Tools");
n("UIMgr");
var d = n("GameCtrl");
var u = n("GameRun");
var h = n("DRes");
var f = cc._decorator;
var _ = f.ccclass;
var p = f.property;
var g = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.playerList = null;
    e.ndGameCtrl = null;
    e._gameCtrl = null;
    e.isShow = [1, 0, 0, 0, 0, 0, 0, 0];
    e.isPlayerShow = [1, 0, 0, 0, 0, 0, 0, 0];
    e.count = 0;
    e.readyCount = 0;
    e._itemIdx_cur = 0;
    e.ndFocusShows = [];
    e.showNodes = [];
    return e;
  }
  s(e, t);
  e.prototype.onLoad = function () {
    this._gameCtrl = this.ndGameCtrl.getComponent(d.default);
  };
  e.prototype.onEnable = function () {
    var t = this;
    this.showNodes = [];
    for (var e = 0; e < this.ndFocusShows.length; e++) {
      this.showNodes[e] = this.ndFocusShows[e];
    }
    for (var i = function (e) {
        var i = l.default.randomRange(1, 3);
        t.playerList.children[e].getChildByName("icon").getComponent(cc.Sprite).spriteFrame = "";
        t.playerList.children[e].getChildByName("name").getComponent(cc.Label).string = "...";
        t.playerList.children[e].getChildByName("bg").opacity = 0;
        t.scheduleOnce(function () {
          t.isShow[e] = 1;
        }, i);
      }, o = 0; o < this.playerList.childrenCount; o++) {
      i(o);
    }
    this.schedule(function () {
      c.default.playEFM("ef_player_rolling");
    }, 0.3, 7);
    this.playerList.children[0].getChildByName("icon").getComponent(cc.Sprite).spriteFrame = h.DRes.getImage_MatchingHead(this._gameCtrl.snakeMgr._players[0]._snake._skin);
    this.playerList.children[0].getChildByName("name").getComponent(cc.Label).string = "Player";
    this.playerList.children[0].getChildByName("bg").opacity = 255;
  };
  e.prototype.showSeltct = function (t) {
    cc.tween(t).delay(0.01).to(0.3, {
      opacity: 255
    }).start();
  };
  e.prototype.hideSeltct = function (t) {
    cc.tween(t).delay(0.01).to(0.3, {
      opacity: 0
    }).start();
  };
  e.prototype.setItemIdxCur = function (t) {
    this._itemIdx_cur = t;
    for (var e = [], i = 0; i < this.showNodes.length; i++) {
      if (this.showNodes[i] != null) {
        e.push({
          node: this.showNodes[i],
          index: i
        });
      }
    }
    for (var o = e.length, n = this._itemIdx_cur % o, a = 0; a < e.length; a++) {
      var s = e[a].node;
      var r = e[a].index;
      var l = s.getChildByName("rollMarker");
      if (n == a && this.isPlayerShow[r + 1] != 1) {
        this.showSeltct(l);
      } else {
        this.hideSeltct(l);
      }
      if (this.isShow[r + 1] == 1 && n == a && this.isPlayerShow[r + 1] != 1) {
        s.getChildByName("bg").opacity = 255;
        s.getChildByName("icon").getComponent(cc.Sprite).spriteFrame = h.DRes.getImage_MatchingHead(this._gameCtrl.snakeMgr._players[r + 1]._snake._skin);
        s.getChildByName("name").getComponent(cc.Label).string = this._gameCtrl.snakeMgr._players[r + 1].lbName.string;
        this.isPlayerShow[r + 1] = 1;
        c.default.playEFM("ef_matching");
        return void (this.showNodes[r] = null);
      }
      s.getChildByName("bg").opacity = 0;
      s.getChildByName("icon").getComponent(cc.Sprite).spriteFrame = "";
      s.getChildByName("name").getComponent(cc.Label).string = "...";
    }
  };
  e.prototype.refreshShow = function () {
    var t = this;
    this.playerList.children[this.count].getChildByName("icon").getComponent(cc.Sprite).spriteFrame = h.DRes.getImage_MatchingHead(this._gameCtrl.snakeMgr._players[this.count]._snake._skin);
    this.playerList.children[this.count].getChildByName("name").getComponent(cc.Label).string = this._gameCtrl.snakeMgr._players[this.count].lbName.string;
    this.count++;
    c.default.playEFM("ef_matching");
    console.log(this.count, "count");
    if (this.count == this.playerList.childrenCount) {
      this.unschedule(this.refreshShow);
      setTimeout(function () {
        t.node.active = false;
        u.default._isPause = false;
        t._gameCtrl.ndUIGame.active = true;
      }, 1000);
    }
  };
  e.prototype.update = function (t) {
    var e = this;
    this.count += 3 * t;
    var i = 0;
    if (Math.floor(this.count) >= this.showNodes.length) {
      this.count = 0;
    }
    this.setItemIdxCur(Math.floor(this.count));
    for (var o = 0; o < this.isPlayerShow.length; o++) {
      if (this.isPlayerShow[o] == 1) {
        i++;
      }
    }
    if (i == this.playerList.childrenCount) {
      this.unscheduleAllCallbacks();
      setTimeout(function () {
        e.node.active = false;
        u.default._isPause = false;
        e._gameCtrl.ndUIGame.active = true;
      }, 1000);
    }
  };
  e.prototype.onDisable = function () {
    this.count = 0;
    this.readyCount = 0;
    this.isShow = [1, 0, 0, 0, 0, 0, 0, 0];
    this.isPlayerShow = [1, 0, 0, 0, 0, 0, 0, 0];
    this.showNodes = [];
    for (var t = 0; t < this.ndFocusShows.length; t++) {
      this.ndFocusShows[t].getChildByName("rollMarker").opacity = 0;
    }
  };
  r([p(cc.Node)], e.prototype, "playerList", undefined);
  r([p(cc.Node)], e.prototype, "ndGameCtrl", undefined);
  r([p([cc.Node])], e.prototype, "ndFocusShows", undefined);
  return r([_], e);
}(cc.Component);
a.default = g;