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
var c = n("DSave");
var d = n("GameRun");
var u = cc._decorator;
var h = u.ccclass;
u.property;
var f = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._pid = 0;
    e._tid = 0;
    e._playTime = 0;
    e._timers = null;
    e._state = 0;
    e._stateTimer = null;
    e._score = 0;
    e._scoreMax = 0;
    e._scoreTotal = 0;
    e._kills = 0;
    e._rwdVal = 0;
    e._buffInfo = [];
    e.lastSore = 0;
    return e;
  }
  s(e, t);
  e.prototype.initPlayer = function (t, e, i) {
    this._pid = t;
    this._tid = e;
    this._playTime = 0;
    this._timers = [];
    for (var o = 0; o < i; o++) {
      this._timers.push([0, 0]);
    }
    this._state = 0;
    this._stateTimer = [0, 0];
    this._score = 0;
    this._scoreMax = 0;
    this._scoreTotal = 0;
    this._kills = 0;
    this._rwdVal = 0;
    this._buffInfo = [];
  };
  e.prototype.isPid_hero = function () {
    return this._pid == l.default.Pid_Hero;
  };
  e.prototype.isSameTeam = function (t) {
    return this._tid == t._tid;
  };
  e.prototype.clearTimers = function () {
    for (var t = 0; t < this._timers.length; t++) {
      this._timers[t][0] = 0;
      this._timers[t][1] = 0;
    }
  };
  e.prototype.resetTimer = function (t, e) {
    if (e === undefined) {
      e = null;
    }
    this._timers[t][0] = 0;
    if (e != null) {
      this._timers[t][1] = e;
    }
  };
  e.prototype.isTimeOver = function (t) {
    return this._timers[t][0] >= this._timers[t][1];
  };
  e.prototype.getCurTime = function (t) {
    return this._timers[t][0];
  };
  e.prototype.getTimeRate = function (t) {
    if (this._timers[t][1] > 0) {
      return this._timers[t][0] / this._timers[t][1];
    } else {
      return 1;
    }
  };
  e.prototype.setState = function (t, e) {
    this._state = t;
    this._stateTimer[0] = 0;
    this._stateTimer[1] = e;
  };
  e.prototype.isState = function (t) {
    return this._state == t;
  };
  e.prototype.isStateTimerOver = function () {
    return this._stateTimer[0] > this._stateTimer[1];
  };
  e.prototype.setScore = function (t) {
    this._score = t > 0 ? t : 0;
    if (this._score > this._scoreMax) {
      this._scoreMax = this._score;
    }
  };
  e.prototype.addScore = function (t) {
    this.setScore(this._score + t);
    if (t > 0) {
      this._scoreTotal += t;
      var e = 0.1 * this.getScoreRate_show();
      if (this.getBuff(l.aw.Item.Income_x2) >= 0) {
        e *= 2;
      }
      this._rwdVal += t * e;
    }
  };
  e.prototype.getScoreRate_food = function () {
    return 1;
  };
  e.prototype.getScoreRate_show = function () {
    return 0.005;
  };
  e.prototype.setKills = function (t) {
    this._kills = t > 0 ? t : 0;
  };
  e.prototype.addKills = function (t) {
    if (t === undefined) {
      t = 1;
    }
    this.setKills(this._kills + t);
    var e = 10;
    if (this.getBuff(l.aw.Item.Income_x2) >= 0) {
      e *= 2;
    }
    this._rwdVal += t * e;
  };
  e.prototype.getPos_head = function () {
    return cc.v2(0, 0);
  };
  e.prototype.getPos_neck = function () {
    return cc.v2(0, 0);
  };
  e.prototype.getMiniMapPointIndex = function () {
    return 0;
  };
  e.prototype.isLife = function () {
    return true;
  };
  e.prototype.canBeLured = function () {
    return false;
  };
  e.prototype.clearLured = function () {};
  e.prototype.setBeLured = function () {};
  e.prototype.updatePlayer = function (t) {
    this._playTime += t;
    for (var e = 0; e < this._timers.length; e++) {
      this._timers[e][0] += t;
    }
    this._stateTimer[0] += t;
    this.updateBuff(t);
  };
  e.prototype.addBuff = function (t, e) {
    var i = e;
    if (i <= 0) {
      i = d.default.getItemTime(t, this.isPid_hero());
    }
    if (t == l.aw.Item.AvoidDeath) {
      i = 1;
      if (this.isPid_hero()) {
        c.DBase.addItem(l.aw.Item.AvoidDeath, 1);
        i = c.DBase.getItem(l.aw.Item.AvoidDeath);
      } else {
        var o = this.getBuff(l.aw.Item.AvoidDeath);
        if (o >= 0) {
          i = this._buffInfo[o].timer + 1;
        }
      }
    }
    for (var n = 0; n < this._buffInfo.length; n++) {
      if (this._buffInfo[n].idx == t) {
        return void (this._buffInfo[n].timer = i);
      }
    }
    this._buffInfo.push({
      idx: t,
      timer: i
    });
  };
  e.prototype.getBuff = function (t) {
    for (var e = 0; e < this._buffInfo.length; e++) {
      var i = this._buffInfo[e];
      if (i.idx == t && i.timer > 0) {
        return e;
      }
    }
    return -1;
  };
  e.prototype.updateBuff = function (t) {
    for (var e = 0, i = this._buffInfo.length, o = 0; o < i; o++) {
      if (this._buffInfo[o].idx != l.aw.Item.AvoidDeath) {
        this._buffInfo[o].timer -= t;
      }
      if (this._buffInfo[o].timer <= 0) {
        this._buffInfo[o] = null;
        ++e;
      } else if (e > 0) {
        this._buffInfo[o - e] = this._buffInfo[o];
        this._buffInfo[o] = null;
      }
    }
    if (e > 0) {
      this._buffInfo.splice(i - e, e);
    }
  };
  e.prototype.clearAllBuff = function () {
    this._buffInfo = [];
  };
  e.prototype.useBuffAvoidDeath = function () {
    var t = this.getBuff(l.aw.Item.AvoidDeath);
    return t >= 0 && (this.isPid_hero() ? (c.DBase.addItem(l.aw.Item.AvoidDeath, -1), this._buffInfo[t].timer = c.DBase.getItem(l.aw.Item.AvoidDeath)) : this._buffInfo[t].timer -= 1, this._buffInfo[t].timer <= 0 && this._buffInfo.splice(t, 1), true);
  };
  return r([h], e);
}(cc.Component);
a.default = f;