var o = require("./Utils");
var n = require;
var a = exports;
Object.defineProperty(a, "__esModule", {
  value: true
});
var s = n("DConfig");
var r = n("DRes");
var l = n("DSave");
var c = function () {
  function t() {}
  t.startGame = function (t, e) {
    if (l.DBase.isFirstPlay() == 1) {
      l.DBase.setFirstPlay(0);
    }
    if (e === undefined) {
      e = 0;
    }
    this._mode = t;
    this._lv = e;
    this.reset();
  };
  t.isMode = function (t) {
    return this._mode == t;
  };
  t.getLv = function () {
    return this._lv;
  };
  t.setBgIdx = function (t) {
    this._bgIdx = t;
  };
  t.getBgIdx = function () {
    return this._bgIdx;
  };
  t.reset = function () {
    this._runState = s.aw.RunState.None;
    this._useItemIdx = -1;
    this._useItemCnt = 1;
    this._trialSkin = -1;
    this._isPause = false;
    this._overInfo = null;
  };
  t.setRunState = function (t) {
    this._runState = t;
  };
  t.setUseItem = function (t, e) {
    this._useItemIdx = t;
    this._useItemCnt = e;
  };
  t.getItemTime = function (t, e) {
    var i = [6, 6, 6, 10, 15, 1];
    if (this._useItemIdx == t && e) {
      return i[t] * this._useItemCnt;
    } else {
      return i[t];
    }
  };
  t.getItemTime_CD = function (t) {
    return [15, 15, 15, 15, 15, 15][t];
  };
  t.setOverInfo = function (t) {
    this._overInfo = t;
  };
  t.playBGM = function (t, e) {
    if (l.DBase.isMusicPlay() == 0) {
      return this.stopBGM();
    }
    if (e === undefined) {
      e = true;
    }
    if (this._curBGM != t) {
      this._curBGM = t;
      var i = r.DRes.getMusic(t);
      return cc.audioEngine.playMusic(i, e);
    }
    return -1;
  };
  t.stopBGM = function () {
    this._curBGM = "";
    cc.audioEngine.stopMusic();
  };
  t.pauseBGM = function () {
    cc.audioEngine.pauseMusic();
  };
  t.resumeBGM = function () {
    cc.audioEngine.resumeMusic();
  };
  t.playEFM = function (t, e) {
    if (l.DBase.isEffectPlay() == 0) {
      return this.stopEFM_all();
    }
    if (e === undefined) {
      e = false;
    }
    var i = r.DRes.getMusic(t);
    if (i) {
      return cc.audioEngine.playEffect(i, e);
    } else {
      return -1;
    }
  };
  t.stopEFM = function (t) {
    cc.audioEngine.stopEffect(t);
  };
  t.stopEFM_all = function () {
    cc.audioEngine.stopAllEffects();
  };
  t.playVibrate = function () {
    if (l.DBase.isVibrate() != 0) {
      o.utils.vibrate();
      return console.log("vibrate!!!!!");
    }
  };
  t.load_bundles = function () {
    var t = this;
    if (this._bundlesLoadFlag == 0) {
      this._bundlesLoadFlag = 1;
      this._bundlesLoadProg = 0;
      var e = ["res1", "res2", "round_ui"];
      if (e.length <= 0) {
        this._bundlesLoadFlag = 2;
        return void (this._bundlesLoadProg = 1);
      }
      for (var i = 0, o = [], n = function () {
          for (var i = 0, n = 0; n < o.length; n++) {
            i += o[n];
          }
          t._bundlesLoadProg = i / e.length;
        }, a = function (a) {
          o.push(0);
          cc.assetManager.loadBundle(e[a], function (s, r) {
            if (s) {
              console.log("loadBundle " + e[a] + "----err:" + s);
            }
            r.loadDir("./", function (t, e) {
              o[a] = e > 0 ? t / e : 1;
              n();
            }, function (o) {
              if (o) {
                console.log("loadBundle " + e[a] + "----loadDir err:" + o);
              }
              if ((i += 1) >= e.length) {
                t._bundlesLoadFlag = 2;
                t._bundlesLoadProg = 1;
              }
            });
          });
        }, s = 0; s < e.length; s++) {
        a(s);
      }
    }
  };
  t.isLoadOver_bundles = function () {
    return this._bundlesLoadFlag == 2;
  };
  t.getLoadProg_bundles = function () {
    return this._bundlesLoadProg;
  };
  t.getConfigFromServer = function () {
    this.setConfig(null);
  };
  t.setConfig = function () {
    this._mistakeFlag = 1;
    this._mistakeScenes = [];
    this._moreGameFlag = 3;
    this._moreGameCtrls = [false, false, false, false];
    this._moreGameStopScenes = ["-1"];
    this._moreGameList = [];
    this._mistakeFlag2 = 3;
    this._mistakeScenes2 = [];
    this._mistakeTimes = [];
    a = 0;
    for (; a < 15; a++) {
      var e = {
        id: 0,
        appid: "1000000" + a,
        game_name: "game" + a,
        game_icon: "icon" + a,
        game_path: "",
        local: 0,
        sfIcon: null
      };
      this._moreGameList.push(e);
    }
    var i = t._moreGameList.length;
    var o = function (e) {
      var i = t._moreGameList[e];
      if (i.local && i.local == 1) {
        return "continue";
      }
    };
    for (a = 0; a < i; a++) {
      o(a);
    }
  };
  t.isMoreGameCtrl = function (t) {
    return t < this._moreGameCtrls.length && this._moreGameCtrls[t];
  };
  t.getMoreGameCnt = function () {
    if (t._moreGameList) {
      return t._moreGameList.length;
    } else {
      return 0;
    }
  };
  t.getMoreGameData = function (e) {
    if (!t._moreGameList || e < 0 || e > t._moreGameList.length) {
      return null;
    } else {
      return t._moreGameList[e];
    }
  };
  t.getMistakeTimes = function (t) {
    if (this._mistakeTimes && this._mistakeTimes.length > t) {
      return parseInt("" + this._mistakeTimes[t]);
    } else {
      return 0;
    }
  };
  t.setRefreshTimes_bannerRefresh = function () {};
  t.init_bannerRefresh = function () {};
  t.update_bannerRefresh = function () {};
  t._mode = s.aw.Mode.Snake_Endless;
  t._lv = 0;
  t._bgIdx = 0;
  t._runState = 0;
  t._useItemIdx = -1;
  t._useItemCnt = 0;
  t._trialSkin = -1;
  t._isPause = false;
  t._overInfo = null;
  t._backFromGame = false;
  t._playGameTimes = 0;
  t._curBGM = "";
  t._bundlesLoadFlag = 0;
  t._bundlesLoadProg = 0;
  t._mistakeFlag = 1;
  t._mistakeScenes = [];
  t._moreGameFlag = 3;
  t._moreGameCtrls = [true, true, true, true];
  t._moreGameStopScenes = [];
  t._moreGameList = [];
  t._mistakeFlag2 = 1;
  t._mistakeScenes2 = null;
  t._mistakeTimes = null;
  t._b_refreshTimes = 0;
  return t;
}();
a.default = c;