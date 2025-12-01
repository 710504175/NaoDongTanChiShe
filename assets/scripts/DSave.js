var o = require;
var n = exports;
Object.defineProperty(n, "__esModule", {
  value: true
});
n.DDaily = n.DSnake = n.DBase = undefined;
var a = o("DConfig");
var s = o("DRes");
var r = o("Tools");
var l = "snake_tcsdrddj_";
var c = function () {
  function t() {}
  t.initAll = function () {
    d.init();
    u.init();
    h.init();
  };
  t.loadAll = function () {
    d.load();
    u.load();
    h.load();
  };
  t.saveAll = function () {
    d.save();
    u.save();
    h.save();
  };
  t.updateAll = function (t) {
    d.update(t);
  };
  return t;
}();
n.default = c;
var d = function () {
  function t() {}
  t.init = function () {
    this.autoSaveTimer = 0;
    var t = this.data;
    t.moneys = [];
    for (var e = 0; e < a.aw.Money.COUNT; e++) {
      t.moneys.push(0);
    }
    t.moneys[a.aw.Money.Golds] = 500;
    t.moneys[a.aw.Money.Diamonds] = 0;
    t.onlineTime = 0;
    e = 0;
    for (; e < 5; e++) {
      t.onlineRwd.push(0);
    }
    t.signTimes = 0;
    t.signDate = 0;
    t.usedRedeemCodes = [];
    e = 0;
    for (; e < a.aw.Item.COUNT; e++) {
      t.items.push(0);
    }
    t.jackpot_times = 0;
    t.jackpot_skinTimes = 0;
    t.jackpot_freeTimer = this.Full_Free_Time_Jackpot;
    t.addShortcut = 0;
    t.teachSteps = [0, 0, 0];
    t.mineRwd = 0;
    t.mineRwdTime = 0;
    t.mineCarCnt = 2;
    t.mineBuffTime = [0, 0, 0];
    t.mineBuffTimes_gold = [0, 0, 0];
    t.privacy = 0;
    t.music = 1;
    t.effect = 1;
    t.vibrate = 1;
    t.bestRank = 0;
    t.bestLength = 0;
    t.bestKill = 0;
    t.bestIncome = 0;
    t.isFirst = 1;
    t.autoCollect = 1;
    t.playerName = "";
  };
  t.save = function () {
    var t = JSON.stringify(this.data);
    cc.sys.localStorage.setItem(this.fn, t);
    this.autoSaveTimer = 0;
  };
  t.load = function () {
    this.init();
    var t = cc.sys.localStorage.getItem(this.fn);
    if (t && t != "") {
      for (var e = JSON.parse(t), i = this.data, o = 0; o < i.moneys.length; o++) {
        if (o < e.moneys.length) {
          i.moneys[o] = e.moneys[o];
        }
      }
      i.onlineTime = e.onlineTime;
      o = 0;
      for (; o < i.onlineRwd.length; o++) {
        if (o < e.onlineRwd.length) {
          i.onlineRwd[o] = e.onlineRwd[o];
        }
      }
      i.signTimes = e.signTimes;
      i.signDate = e.signDate;
      if (e.vers >= 1) {
        i.usedRedeemCodes = e.usedRedeemCodes;
      }
      if (e.vers >= 2) {
        for (o = 0; o < i.items.length; o++) {
          if (o < e.items.length) {
            i.items[o] = e.items[o];
          }
        }
        i.jackpot_times = e.jackpot_times;
        i.jackpot_skinTimes = e.jackpot_skinTimes;
        i.jackpot_freeTimer = e.jackpot_freeTimer;
      }
      if (e.vers >= 3) {
        i.addShortcut = e.addShortcut;
      }
      if (e.vers >= 4) {
        for (o = 0; o < i.teachSteps.length; o++) {
          if (o < e.teachSteps.length) {
            i.teachSteps[o] = e.teachSteps[o];
          }
        }
        i.mineRwd = e.mineRwd;
        i.mineRwdTime = e.mineRwdTime;
        i.mineCarCnt = e.mineCarCnt;
        o = 0;
        for (; o < i.mineBuffTime.length; o++) {
          if (o < e.mineBuffTime.length) {
            i.mineBuffTime[o] = e.mineBuffTime[o];
          }
        }
        for (o = 0; o < i.mineBuffTimes_gold.length; o++) {
          if (o < e.mineBuffTimes_gold.length) {
            i.mineBuffTimes_gold[o] = e.mineBuffTimes_gold[o];
          }
        }
      }
      if (e.vers >= 5) {
        i.privacy = e.privacy;
      }
      i.music = e.music;
      i.effect = e.effect;
      i.vibrate = e.vibrate;
      i.isFirst = e.isFirst;
      i.bestRank = e.bestRank;
      i.bestLength = e.bestLength;
      i.bestKill = e.bestKill;
      i.bestIncome = e.bestIncome;
      i.autoCollect = e.autoCollect;
      i.playerName = e.playerName;
    }
  };
  t.update = function (t) {
    var e = false;
    var i = this.data;
    var o = this.getOnlineTimeMax();
    if (i.onlineTime < o) {
      i.onlineTime += t;
      e = true;
    }
    if (this.data.jackpot_freeTimer > 0) {
      this.data.jackpot_freeTimer -= t;
      if (this.data.jackpot_freeTimer < 0) {
        this.data.jackpot_freeTimer = 0;
      }
      e = true;
    }
    for (var n = 0; n < this.data.mineBuffTime.length; n++) {
      this.data.mineBuffTime[n] -= t;
      if (this.data.mineBuffTime[n] < 0) {
        this.data.mineBuffTime[n] = 0;
      }
    }
    this.data.mineRwdTime += t;
    if (!this.isMineBuffTimeOver(0)) {
      this.data.mineRwdTime += t;
    }
    var a = this.getMineTimeRound();
    if (this.data.mineRwdTime > a) {
      this.data.mineRwdTime = this.data.mineRwdTime % a;
      this.save();
    }
    if (e) {
      this.autoSaveTimer += t;
      if (this.autoSaveTimer >= 10) {
        this.save;
      }
    }
  };
  t.addMoney = function (t, e, i) {
    if (i === undefined) {
      i = true;
    }
    var o = this.data;
    var n = o.moneys[t] + e;
    return !(n < 0 || (o.moneys[t] = n, i && this.save(), e > 0 && (t == a.aw.Money.Golds ? h.addProg(a.aw.Daily.GetGolds, e) : t == a.aw.Money.Diamonds && h.addProg(a.aw.Daily.GetDiamonds, e)), 0));
  };
  t.getMoney = function (t) {
    return this.data.moneys[t];
  };
  t.isMoneyless = function (t, e) {
    return this.data.moneys[t] + e < 0;
  };
  t.addItem = function (t, e, i) {
    if (i === undefined) {
      i = true;
    }
    var o = this.data;
    var n = o.items[t] + e;
    return !(n < 0 || (o.items[t] = n, i && this.save(), 0));
  };
  t.getItem = function (t) {
    return this.data.items[t];
  };
  t.isItemless = function (t, e) {
    return this.data.items[t] + e < 0;
  };
  t.getOnlineTime = function () {
    return this.data.onlineTime;
  };
  t.getOnlineTimeMax = function () {
    return 3600;
  };
  t.doGetOnlineRwd = function (t, e) {
    if (e === undefined) {
      e = true;
    }
    this.data.onlineRwd[t] = 1;
    if (e) {
      this.save();
    }
  };
  t.isGotOnlineRwd = function (t) {
    return this.data.onlineRwd[t] > 0;
  };
  t.doSign = function (t) {
    if (t === undefined) {
      t = true;
    }
    this.data.signTimes += 1;
    this.data.signDate = r.default.getDate();
    if (t) {
      this.save();
    }
  };
  t.getSignTimes = function () {
    return this.data.signTimes;
  };
  t.getLastSignDate = function () {
    return this.data.signDate;
  };
  t.doUseRedeemCode = function (t) {
    for (var e = ["965668"], i = 0; i < e.length; i++) {
      if (e[i] == t) {
        for (var o = 0; o < this.data.usedRedeemCodes.length; o++) {
          if (this.data.usedRedeemCodes[o] == t) {
            return 1;
          }
        }
        this.data.usedRedeemCodes.push(t);
        this.addMoney(a.aw.Money.Golds, 5000);
        this.addMoney(a.aw.Money.Diamonds, 300);
        return 0;
      }
    }
    return 2;
  };
  t.addJackpotTimes = function (t) {
    if (t === undefined) {
      t = true;
    }
    this.data.jackpot_times += 1;
    this.data.jackpot_skinTimes += 1;
    if (t) {
      this.save();
    }
  };
  t.getJackpotTimes = function () {
    return this.data.jackpot_times;
  };
  t.addPlayTime = function (t) {
    if (t === undefined) {
      t = true;
    }
    this.data.playTime += 1;
    if (t) {
      this.save();
    }
  };
  t.getPlayTime = function () {
    return this.data.playTime;
  };
  t.resetJackpotSkinTimes = function (t) {
    if (t === undefined) {
      t = true;
    }
    this.data.jackpot_skinTimes = 0;
    if (t) {
      this.save();
    }
  };
  t.getJackpotSkinTimes = function () {
    return this.data.jackpot_skinTimes;
  };
  t.resetJackpotFreeTimer = function (t) {
    if (t === undefined) {
      t = true;
    }
    this.data.jackpot_freeTimer = this.Full_Free_Time_Jackpot;
    if (t) {
      this.save();
    }
  };
  t.getJackpotFreeTimer = function () {
    return this.data.jackpot_freeTimer;
  };
  t.setAddShortCut = function (t) {
    if (t === undefined) {
      t = true;
    }
    this.data.addShortcut = 1;
    if (t) {
      this.save();
    }
  };
  t.isAddShortCut = function () {
    return this.data.addShortcut > 0;
  };
  t.setTeachStep = function (t, e, i) {
    if (i === undefined) {
      i = true;
    }
    this.data.teachSteps[t] = e;
    if (i) {
      this.save();
    }
  };
  t.getTeachStep = function (t) {
    return this.data.teachSteps[t];
  };
  t.addMineRwd = function (t, e) {
    if (e === undefined) {
      e = true;
    }
    this.data.mineRwd += t;
    var i = this.getMineRwdFull();
    if (this.data.mineRwd > i) {
      this.data.mineRwd = i;
    }
    if (this.data.mineRwd < 0) {
      this.data.mineRwd = 0;
    }
  };
  t.getMineRwd = function () {
    return this.data.mineRwd;
  };
  t.getMineRwdFull = function () {
    return 2000;
  };
  t.isMineRwdFull = function () {
    return this.getMineRwd() >= this.getMineRwdFull();
  };
  t.getMineTime = function () {
    return this.data.mineRwdTime;
  };
  t.getMineTimeRound = function () {
    return 10;
  };
  t.addMineCarCnt = function (t) {
    if (t === undefined) {
      t = true;
    }
    this.data.mineCarCnt += 1;
    var e = this.getMineCarCntFull();
    if (this.data.mineCarCnt > e) {
      this.data.mineCarCnt = e;
    }
    if (t) {
      this.save();
    }
  };
  t.getMineCarCnt = function () {
    return this.data.mineCarCnt;
  };
  t.getMineCarCntFull = function () {
    return 25;
  };
  t.isMineCarCntFull = function () {
    return this.getMineCarCnt() >= this.getMineCarCntFull();
  };
  t.addMineBuffTime = function (t, e) {
    if (e === undefined) {
      e = true;
    }
    this.data.mineBuffTime[t] += 300;
    if (e) {
      this.save();
    }
  };
  t.getMineBuffTime = function (t) {
    return this.data.mineBuffTime[t];
  };
  t.isMineBuffTimeOver = function (t) {
    return this.data.mineBuffTime[t] <= 0;
  };
  t.addMineBuffTimes_gold = function (t, e) {
    if (e === undefined) {
      e = true;
    }
    this.data.mineBuffTimes_gold[t] += 1;
    if (e) {
      this.save();
    }
  };
  t.getMineBuffTimes_gold = function (t) {
    return this.data.mineBuffTimes_gold[t];
  };
  t.getMineBuffTimesPrice_gold = function (t) {
    if (t == 0 || t == 2) {
      return 600;
    } else {
      return 700 + 200 * this.data.mineBuffTimes_gold[t];
    }
  };
  t.setPrivacyAgree = function (t) {
    if (this.data.privacy == 0) {
      this.data.privacy = 1;
      if (t) {
        this.save();
      }
    }
  };
  t.isPrivacyAgree = function () {
    return this.data.privacy != 0;
  };
  t.setMusicPlay = function (t) {
    if (this.data.music == 0) {
      this.data.music = 1;
      if (t) {
        this.save();
      }
    }
    this.data.music = t;
    this.save();
  };
  t.isMusicPlay = function () {
    return this.data.music != 0;
  };
  t.setEffectPlay = function (t) {
    if (this.data.effect == 0) {
      this.data.effect = 1;
      if (t) {
        this.save();
      }
    }
    this.data.effect = t;
    this.save();
  };
  t.isEffectPlay = function () {
    return this.data.effect != 0;
  };
  t.setFirstPlay = function (t) {
    if (this.data.isFirst == 0) {
      this.data.isFirst = 1;
      if (t) {
        this.save();
      }
    }
    this.data.isFirst = t;
    this.save();
  };
  t.isFirstPlay = function () {
    return this.data.isFirst != 0;
  };
  t.setBestRank = function (t) {
    if (this.data.bestRank == 0) {
      this.data.bestRank = 0;
      if (t) {
        this.save();
      }
    }
    this.data.bestRank = t;
    this.save();
  };
  t.setBestLength = function (t) {
    if (this.data.bestLength == 0) {
      this.data.bestLength = 0;
      if (t) {
        this.save();
      }
    }
    this.data.bestLength = t;
    this.save();
  };
  t.setBestKill = function (t) {
    if (this.data.bestKill == 0) {
      this.data.bestKill = 0;
      if (t) {
        this.save();
      }
    }
    this.data.bestKill = t;
    this.save();
  };
  t.setBestIncome = function (t) {
    if (this.data.bestIncome == 0) {
      this.data.bestIncome = 0;
      if (t) {
        this.save();
      }
    }
    this.data.bestIncome = t;
    this.save();
  };
  t.getBestRank = function () {
    return this.data.bestRank;
  };
  t.getBestLength = function () {
    return this.data.bestLength;
  };
  t.getBestKill = function () {
    return this.data.bestKill;
  };
  t.getBestIncome = function () {
    return this.data.bestIncome;
  };
  t.setVibrate = function (t) {
    if (this.data.vibrate == 0) {
      this.data.vibrate = 1;
      if (t) {
        this.save();
      }
    }
    this.data.vibrate = t;
    this.save();
  };
  t.isVibrate = function () {
    return this.data.vibrate != 0;
  };
  t.setAutoCollect = function (t) {
    if (this.data.autoCollect == 0) {
      this.data.autoCollect = 1;
      if (t) {
        this.save();
      }
    }
    this.data.autoCollect = t;
    this.save();
  };
  t.isAutoCollect = function () {
    return this.data.autoCollect != 0;
  };
  t.setPlayerName = function (t) {
    if (this.data.playerName == "") {
      this.data.playerName = 1;
      if (t) {
        this.save();
      }
    }
    this.data.playerName = t;
    this.save();
  };
  t.getPlayerName = function () {
    return this.data.playerName;
  };
  t.fn = l + "base";
  t.Full_Free_Time_Jackpot = 360;
  t.autoSaveTimer = 0;
  t.data = {
    vers: 5,
    moneys: [],
    onlineTime: 0,
    onlineRwd: [],
    signTimes: 0,
    signDate: 0,
    usedRedeemCodes: [],
    items: [],
    jackpot_times: 0,
    jackpot_skinTimes: 0,
    jackpot_freeTimer: 0,
    addShortcut: 0,
    teachSteps: [0, 0, 0],
    mineRwd: 0,
    mineRwdTime: 0,
    mineCarCnt: 0,
    mineBuffTime: [0, 0, 0],
    mineBuffTimes_gold: [0, 0, 0],
    privacy: 0,
    playTime: 0,
    music: 1,
    effect: 1,
    vibrate: 1,
    bestRank: 0,
    bestLength: 0,
    bestKill: 0,
    bestIncome: 0,
    isFirst: 1,
    autoCollect: 1,
    playerName: 0
  };
  return t;
}();
n.DBase = d;
var u = function () {
  function t() {}
  t.init = function () {
    var t = this.data;
    t.skins = [];
    for (var e = 0; e < a.aw.SnakeSkin.COUNT; e++) {
      t.skins.push({
        state: 0,
        propLv: [0, 0, 0]
      });
    }
    t.skins[0].state = 100;
    t.skinIdx = 0;
    t.holeLvBestTime = [];
  };
  t.save = function () {
    var t = JSON.stringify(this.data);
    cc.sys.localStorage.setItem(this.fn, t);
  };
  t.load = function () {
    this.init();
    var t = cc.sys.localStorage.getItem(this.fn);
    if (t && t != "") {
      for (var e = JSON.parse(t), i = this.data, o = 0; o < i.skins.length; o++) {
        if (o < e.skins.length) {
          i.skins[o] = e.skins[o];
        }
      }
      i.skinIdx = e.skinIdx;
      i.holeLvBestTime = e.holeLvBestTime;
    }
  };
  t.setSkinGet = function (t, e) {
    if (e === undefined) {
      e = true;
    }
    var i = this.data;
    return i.skins[t].state == 0 && (i.skins[t].state = 1, e && this.save(), true);
  };
  t.isSkinGet = function (t) {
    return this.data.skins[t].state > 0;
  };
  t.isSkinGet_new = function (t) {
    return this.data.skins[t].state == 1;
  };
  t.hasSkinGet_new = function () {
    for (var t = 0; t < this.data.skins.length; t++) {
      if (this.isSkinGet_new(t)) {
        return true;
      }
    }
    return false;
  };
  t.clearSkinGet_new = function (t) {
    if (t === undefined) {
      t = -1;
    }
    if (t < 0) {
      for (var e = 0; e < this.data.skins.length; e++) {
        this.clearSkinGet_new(e);
      }
    } else if (this.isSkinGet_new(t)) {
      this.data.skins[t].state = 100;
    }
  };
  t.doSkinPropUpgrade = function (t, e, i) {
    if (i === undefined) {
      i = true;
    }
    var o = this.getSkinPropLvMax(t, e);
    var n = this.getSkinPropLv(t, e);
    return n < o && (this.data.skins[t].propLv[e] = n + 1, i && this.save(), true);
  };
  t.getSkinPropLv = function (t, e) {
    return this.data.skins[t].propLv[e];
  };
  t.getSkinPropLvMax = function () {
    return 30;
  };
  t.getSkinPropVal = function (t, e, i) {
    if (i === undefined) {
      i = -1;
    }
    var o = this.getSkinPropLvMax(t, e);
    if (i < 0) {
      i = this.getSkinPropLv(t, e);
    }
    if (i > o) {
      i = o;
    }
    if (e == 0) {
      return 1 * i;
    } else if (e == 1) {
      return 20 * i;
    } else if (e == 2) {
      return 2 * i;
    } else {
      return 0;
    }
  };
  t.isSkinPropLvMax = function (t, e) {
    var i = this.getSkinPropLvMax(t, e);
    return this.getSkinPropLv(t, e) >= i;
  };
  t.setSkinIdx = function (t, e) {
    if (e === undefined) {
      e = true;
    }
    this.data.skinIdx = t;
    if (e) {
      this.save();
    }
  };
  t.getSkinIdx = function () {
    return this.data.skinIdx;
  };
  t.setHoleLvBestTime = function (t, e, i) {
    if (i === undefined) {
      i = true;
    }
    var o = this.data.holeLvBestTime.length;
    if (t < o) {
      if (e < this.data.holeLvBestTime[t]) {
        this.data.holeLvBestTime[t] = e;
      }
      return 1;
    } else if (t != o) {
      return -1;
    } else {
      this.data.holeLvBestTime.push(e);
      if (i) {
        this.save();
      }
      return 0;
    }
  };
  t.getHoleLvBestTime = function (t) {
    if (t < this.data.holeLvBestTime.length) {
      return this.data.holeLvBestTime[t];
    } else {
      return -1;
    }
  };
  t.getHoleLvPassed = function () {
    return this.data.holeLvBestTime.length;
  };
  t.fn = l + "snake";
  t.data = {
    vers: 0,
    skins: [],
    skinIdx: 0,
    holeLvBestTime: []
  };
  return t;
}();
n.DSnake = u;
var h = function () {
  function t() {}
  t.init = function () {
    for (var t = this.data, e = 0; e < a.aw.Daily.COUNT; e++) {
      t.prog.push(0);
    }
  };
  t.save = function () {
    var t = JSON.stringify(this.data);
    cc.sys.localStorage.setItem(this.fn, t);
  };
  t.load = function () {
    this.init();
    var t = cc.sys.localStorage.getItem(this.fn);
    if (t && t != "") {
      var e = JSON.parse(cc.sys.localStorage.getItem(this.fn));
      if (e.lastDate == r.default.getDate()) {
        for (var i = this.data, o = 0; o < i.prog.length; o++) {
          if (o < i.prog.length) {
            i.prog[o] = e.prog[o];
          }
        }
      }
    }
  };
  t.addProg = function (t, e, i) {
    if (i === undefined) {
      i = true;
    }
    if (!this.isFinished(t)) {
      this.data.prog[t] += e;
      this.data.lastDate = r.default.getDate();
      if (i) {
        this.save();
      }
    }
  };
  t.getProg = function (t) {
    return this.data.prog[t];
  };
  t.getProgRate = function (t) {
    var e = s.DRes.getJson_daily(t);
    return this.data.prog[t] / e[s.DRes.DailysData.Target];
  };
  t.isProgFinish = function (t) {
    var e = s.DRes.getJson_daily(t);
    return this.data.prog[t] >= e[s.DRes.DailysData.Target];
  };
  t.hasProgFinish = function () {
    for (var t, e = 0; e < this.data.prog.length; e++) {
      t = s.DRes.getJson_daily(e);
      if (this.data.prog[e] >= t[s.DRes.DailysData.Target]) {
        return true;
      }
    }
    return false;
  };
  t.setFinished = function (t, e) {
    if (e === undefined) {
      e = true;
    }
    this.data.prog[t] = -1;
    this.data.lastDate = r.default.getDate();
    if (e) {
      this.save();
    }
  };
  t.isFinished = function (t) {
    return this.data.prog[t] < 0;
  };
  t.getIndex_notFinished = function () {
    for (var t = 0; t < a.aw.Daily.COUNT; t++) {
      if (!this.isFinished(t)) {
        return t;
      }
    }
    return -1;
  };
  t.getAllProg = function () {
    return this.data.prog;
  };
  t.fn = l + "daily";
  t.data = {
    vers: 0,
    prog: [],
    lastDate: 0
  };
  return t;
}();
n.DDaily = h;