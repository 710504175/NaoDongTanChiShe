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
var n = require("./PlatUtils");
var a = require("./AdAgentNative");
var s = require("./AdAgentWechat");
var r = require("./AdAgentOPPO");
var l = require("./AdAgentVIVO");
var c = require("./AdAgentBaidu");
var d = require("./AdAgentDouyin");
var u = require("./YZ_Constant");
var h = require("./AdAgentQQ");
var f = require("./AdAgentQTT");
var _ = require("./Utils");
var p = require("./AdAgentXiaomi");
var g = require("./AdAgent4399");
var v = require("./AdAgentIOS");
var y = require("./AdAgentCocosplay");
var m = require("./AdAgentUC");
var w = require("./AdAgentBili");
var S = require("./AdAgentKwai");
var I = require("./AdAgentBroser");
var b = require("./BeforGameOverRecGamesPanel");
var A = require("./AdAgentWiFi");
var C = require("./AdAgentHago");
var L = require("./AdAgentHuaWei");
var T = require("./AdAgentFaceBook");
var B = require("./YzCustomAdPanel");
var P = require("./AdAgentGoogleWeb");
var O = require("./YZ_LocalStorage");
var R = require("./YwLogUtils");
var N = require("./EventAdInfo");
var k = require("./AdAgentAlipay");
var E = require("./AdAgentChuanYinWeb");
var D = require("./AdAgentGameBridge");
var M = cc._decorator;
var j = M.ccclass;
M.property;
var Y = function () {
  function t() {
    this._curAdAgent = null;
    this.videoCallBack = null;
    this.bannerShowCount = 0;
    this.interstitialShowCount = 0;
    this.rewardVideoShowCount = 0;
    this.bannerHeight = -1;
    this.requestInterstitialCount = 0;
    this.callInterstitialAdCount = 0;
    this.moveBtnBannerShowCount = 0;
    this.moveBtnBannerRequestCount = 0;
    this._lastShowGameOverAdType = u.BeForGameOverAdId.None;
    this.beforRewardTypes = [u.BeForGameOverAdId.SharePanel, u.BeForGameOverAdId.GoldBox, u.BeForGameOverAdId.Turntable, u.BeForGameOverAdId.CreateShortCut, u.BeForGameOverAdId.RecGame, u.BeForGameOverAdId.LuckBox];
    this.rewardBoxPanel = null;
    this.rewardRecGamePanel = null;
    this.rewardTurnTablePanel = null;
    this.rewardShortCutPanel = null;
    this._rewardLuckBoxPanel = null;
    this._insertLastShowTime = 0;
    this._customAdPanel = null;
    this._isShowNextLevelAd = false;
  }
  t.prototype.Init = function () {
    var t = this;
    if (n.default.IsNativeAndroid) {
      this._curAdAgent = new a.default();
      this._curAdAgent.Init();
    } else if (n.default.IsWechat) {
      this._curAdAgent = new s.default();
      this._curAdAgent.Init();
    } else if (n.default.IsOPPO) {
      this._curAdAgent = new r.default();
      this._curAdAgent.Init();
    } else if (n.default.IsVIVO) {
      this._curAdAgent = new l.default();
      this._curAdAgent.Init();
    } else if (n.default.IsBaidu) {
      this._curAdAgent = new c.default();
      this._curAdAgent.Init();
    } else if (n.default.IsDouyin) {
      this._curAdAgent = new d.default();
      this._curAdAgent.Init();
    } else if (n.default.IsQQ) {
      this._curAdAgent = new h.default();
      this._curAdAgent.Init();
    } else if (n.default.IsQTT) {
      this._curAdAgent = new f.default();
      this._curAdAgent.Init();
    } else if (n.default.IsXiaoMi) {
      this._curAdAgent = new p.default();
      this._curAdAgent.Init();
    } else if (n.default.ISUC) {
      this._curAdAgent = new m.default();
      this._curAdAgent.Init();
    } else if (n.default.ISCocos) {
      this._curAdAgent = new y.default();
      this._curAdAgent.Init();
    } else if (n.default.Is4399) {
      this._curAdAgent = new g.default();
      this._curAdAgent.Init();
    } else if (n.default.IsNativeIOS) {
      this._curAdAgent = new v.default();
      this._curAdAgent.Init();
    } else if (n.default.IsBili) {
      this._curAdAgent = new w.default();
      this._curAdAgent.Init();
    } else if (n.default.IsKwai) {
      this._curAdAgent = new S.default();
      this._curAdAgent.Init();
    } else if (n.default.IsWiFi) {
      this._curAdAgent = new A.default();
      this._curAdAgent.Init();
    } else if (n.default.IsHago) {
      this._curAdAgent = new C.default();
      this._curAdAgent.Init();
    } else if (n.default.IsHuaWei) {
      this._curAdAgent = new L.default();
      this._curAdAgent.Init();
    } else if (n.default.IsFaceBook) {
      this._curAdAgent = new T.default();
      this._curAdAgent.Init();
    } else if (n.default.IsAlipay) {
      this._curAdAgent = new k.default();
      this._curAdAgent.Init();
    } else if (n.default.IsChuanYinWeb) {
      this._curAdAgent = new E.default();
      this._curAdAgent.Init();
    } else if (n.default.IsTest) {
      this._curAdAgent = new I.default();
      this._curAdAgent.Init();
    } else if (n.default.IsGoogleWeb) {
      this._curAdAgent = new P.default();
      this._curAdAgent.Init();
    } else if (n.default.IsGameBridgeWeb) {
      this._curAdAgent = new D.default();
      this._curAdAgent.Init();
    }
    cc.game.on(u.default.YZ_AD_MESSAGE, function (e) {
      R.default.showLog("AdManager 接收到广告消息 #type=" + e.type + " #status=" + e.status + "#height:" + e.height);
      switch (e.type) {
        case N.YwAdType.BANNER:
          if (e.status == N.YwAdStatus.SHOW_SUCCESS) {
            t.bannerShowCount++;
            if (e.height) {
              t.bannerHeight = e.height;
            }
          }
          break;
        case N.YwAdType.INTERSTITIAL:
          if (e.status == N.YwAdStatus.SHOW_SUCCESS) {
            t.interstitialShowCount++;
          }
          break;
        case N.YwAdType.REWARD_VIDEO:
          if (e.status == N.YwAdStatus.SHOW_SUCCESS) {
            t.rewardVideoShowCount++;
          }
      }
    });
  };
  t.prototype.OnUpdate = function () {};
  t.prototype.showNativeTryGameWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (this.checkIsRemoveAd()) {
      R.default.showLog("已购买去除广告功能！");
    } else if (this.checkShowAdTime()) {
      if (this._curAdAgent) {
        if (!_.utils.isShowNativeTryGamesWidget() || n.default.IsHuaWei) {
          return void R.default.showLog("不能显示原生抖动试玩");
        }
        this._curAdAgent.showNativeTryGameWidget(t);
      }
    } else {
      R.default.showLog("显示原生抖动时间未达限制！");
    }
  };
  t.prototype.hideNativeTryGameWidget = function () {
    if (this._curAdAgent) {
      this._curAdAgent.hideNativeTryGameWidget();
    }
  };
  t.prototype.showNativeSplashView = function (t) {
    if (t === undefined) {
      t = null;
    }
    if ((n.default.IsHuaWei || n.default.IsOPPO) && this._curAdAgent) {
      this._curAdAgent.showNativeSplashView(t);
    } else if (t) {
      t();
    }
  };
  t.prototype.ShowBanner = function (t, e) {
    if (t === undefined) {
      t = u.BannerLocation.Home;
    }
    if (e === undefined) {
      e = null;
    }
    if (this.checkIsRemoveAd()) {
      R.default.showLog("已购买去除广告功能！");
    } else if (this.checkShowAdTime()) {
      if (this._curAdAgent) {
        this._curAdAgent.ShowBanner(t, e);
      }
    } else {
      R.default.showLog("显示广告条时间未达限制！");
    }
  };
  t.prototype.HideBanner = function (t) {
    if (this._curAdAgent) {
      this._curAdAgent.HideBanner(t);
    }
  };
  t.prototype.ShowInterstitial = function (t) {
    if (t === undefined) {
      t = u.BannerLocation.Home;
    }
    if (this.checkIsRemoveAd()) {
      R.default.showLog("已购买去除广告功能！");
    } else {
      this.callInterstitialAdCount++;
      var e = 0;
      if (_.utils.checkConfigHasKey("show_cp_call_count")) {
        e = _.utils.getConfigIntValue("show_cp_call_count");
      }
      if (this.callInterstitialAdCount <= e) {
        R.default.showLog("插屏调用次数未达到展示次数要求,当前不展示插屏,当前调用次数：" + this.callInterstitialAdCount + ",调用限制：" + e);
      } else if (this.checkShowAdTime()) {
        if (this.checkInsertAdTime()) {
          if (this.requestInterstitialCount > 0 && _.utils.checkConfigHasKey("cp_show_video_interval") && _.utils.getConfigIntValue("cp_show_video_interval") > 0) {
            var i = _.utils.getConfigIntValue("cp_show_video_interval");
            if (this.requestInterstitialCount % i == 0) {
              R.default.showLog("调用插屏间隔：" + i + "次展示激励视频广告！");
              this.ShowVideo(function () {});
              return void (this.requestInterstitialCount = 0);
            }
          }
          this.requestInterstitialCount++;
          if (this._curAdAgent) {
            this._curAdAgent.ShowInterstitial(t);
          }
        } else {
          R.default.showLog("显示插屏时间未达到间隔时间！");
        }
      } else {
        R.default.showLog("显示插屏时间未达限制！");
      }
    }
  };
  t.prototype.ShowVideo = function (t) {
    if (this._curAdAgent) {
      this.videoCallBack = t;
      this._curAdAgent.ShowVideo(t);
    } else if (t) {
      t(false, "视频加载失败！");
    }
  };
  t.prototype.showInteractiveAd = function () {
    if (this._curAdAgent) {
      this._curAdAgent.showInteractiveAd();
    }
  };
  t.prototype.ShowAppBox = function (t) {
    if (this._curAdAgent) {
      this._curAdAgent.ShowAppBox(t);
    }
  };
  t.prototype.HideAppBox = function () {
    if (this._curAdAgent) {
      this._curAdAgent.HideAppBox();
    }
  };
  t.prototype.showRewardInsert = function () {
    if (this._curAdAgent) {
      R.default.showLog("显示 RI");
      this._curAdAgent.showRewardInsert();
    }
  };
  t.prototype.hideRewardInsert = function () {
    if (this._curAdAgent) {
      this._curAdAgent.hideRewardInsert();
    }
  };
  t.prototype.ShowMoveBtnBanner = function (t, e) {
    var i = this;
    if (n.default.IsWechat) {
      var o = _.utils.getConfigIntValue("move_btn_banner_show_interval");
      var a = _.utils.getConfigFloatValue("move_btn_banner_delay_time");
      var s = _.utils.getConfigIntValue("move_btn_banner_start_count");
      var r = _.utils.getConfigIntValue("move_btn_banner_max_count");
      var l = this.bannerShowCount;
      R.default.showLog("展示移动按钮的Banner广告： #bannerShowCount:" + l + " #moveBtnBannerShowCount=" + this.moveBtnBannerShowCount + " #move_btn_banner_show_interval=" + o + " #move_btn_banner_max_count=" + r + " #move_btn_banner_delay_time=" + a + " #move_btn_banner_start_count=" + s);
      if (a > 0 && (s == 0 || l > s) && (this.moveBtnBannerRequestCount++, this.moveBtnBannerShowCount < r && (this.moveBtnBannerRequestCount - 1) % (o + 1) == 0)) {
        this.HideBanner(0);
        R.default.showLog("触发移动Banner的按钮策略！");
        setTimeout(function () {
          R.default.showLog("达到延迟出发展示Banner广告");
          i.ShowBanner(t, e);
        }, 1000 * a);
        return void cc.game.on(u.default.YZ_AD_MESSAGE, function (t) {
          R.default.showLog("ShowMoveBtnBanner 接收到广告消息 #type=" + t.type + " #status=" + t.status);
          switch (t.type) {
            case N.YwAdType.BANNER:
              if (t.status == N.YwAdStatus.SHOW_SUCCESS) {
                R.default.showLog("ShowMoveBtnBanner - bannerHeight:", i.bannerHeight, "btnClose.y", e.btn.y);
                if (i.bannerHeight > 0) {
                  if (e.btn) {
                    e.btn.y += i.bannerHeight;
                  }
                  R.default.showLog("btnClose.y", e.btn.y);
                  i.moveBtnBannerShowCount++;
                  cc.game.targetOff(e.btn);
                }
              }
          }
        }, e.btn);
      }
    }
    if (e.btn) {
      e.btn.y += 380;
    }
    this.ShowBanner(t, e);
  };
  t.prototype.ShowStatementRecomment = function () {
    if (this._curAdAgent) {
      if (n.default.IsOPPO || n.default.IsVIVO) {
        return this._curAdAgent.ShowStatementRecomment();
      }
      if (n.default.IsWechat) {
        return _.utils.showCrossWidget6();
      }
    }
    return null;
  };
  t.prototype.getNativeAdData = function (t) {
    if (this._curAdAgent) {
      R.default.showLog("adManager 获取原生广告");
      return this._curAdAgent.getNativeAdData(t);
    } else {
      return null;
    }
  };
  t.prototype.showStatementAds = function (t) {
    var e = {
      type: -1,
      node: null
    };
    if (this.checkShowAdTime()) {
      if (this._curAdAgent && (n.default.IsWechat || n.default.IsBaidu)) {
        return this._curAdAgent.showStatementAds(t);
      } else {
        if (n.default.IsQTT) {
          _.utils.adManager.showInteractiveAd();
        } else {
          _.utils.adManager.ShowInterstitial();
        }
        R.default.showLog("非oppo和微信平台正常显示结算广告");
        return e;
      }
    } else {
      R.default.showLog("显示结算页面广告时间未达限制！");
      return e;
    }
  };
  t.prototype.createNativeAd = function (t, e) {
    if (t === undefined) {
      t = null;
    }
    if (this._curAdAgent) {
      this._curAdAgent.createNativeAd(t, e);
    }
  };
  t.prototype.hideKyxBanner = function () {
    if (this._curAdAgent) {
      this._curAdAgent.hideKyxBanner();
    }
  };
  t.prototype.showBeforGameOverAd = function (t, e, i, o, a) {
    if (n.default.IsOPPO || n.default.IsVIVO || n.default.IsDouyin || n.default.IsBaidu || n.default.IsWechat || n.default.IsQQ || n.default.IsKwai || n.default.IsNativeAndroid || n.default.IsNativeIOS || _.utils._tool_Broswer || n.default.IsWiFi || n.default.IsHuaWei) {
      if (_.utils.ServerConfig && _.utils.ServerConfig.befor_ad_min_level && _.utils.ServerConfig.befor_ad_min_level >= t) {
        R.default.showLog(t + " >>服务器配置结算前广告在" + _.utils.ServerConfig.befor_ad_min_level + "关后才能显示！");
        return void (o && o());
      }
      R.default.showLog("显示结算前广告：  #Level= ", t, " #LevelStatys=", e, " #rewardValue = ", i);
      _.utils.currentLevel = t;
      _.utils.isSuccess = e == u.LevelStatus.GameWin;
      _.utils.rewardCallFunc = a;
      _.utils.rewardCloseFunc = o;
      _.utils.rewardValue = i;
      switch (_.utils.adManager.checkShowBeforGameOverAd(t, e == u.LevelStatus.GameWin)) {
        case u.BeForGameOverAdId.SharePanel:
          _.utils.recordEnd();
          _.utils.showShareRecordPanel();
          break;
        case u.BeForGameOverAdId.GoldBox:
          _.utils.adManager.showRewardBoxPanel();
          break;
        case u.BeForGameOverAdId.Turntable:
          _.utils.adManager.showrewardTurnTablePanel();
          break;
        case u.BeForGameOverAdId.CreateShortCut:
          _.utils.adManager.showRewardShortCutPanel();
          break;
        case u.BeForGameOverAdId.RecGame:
          _.utils.adManager.showRecGamePanel();
          break;
        case u.BeForGameOverAdId.LuckBox:
          if (t > (_.utils.ServerConfig.reward_luck_box_show_level ? _.utils.ServerConfig.reward_luck_box_show_level : 0)) {
            _.utils.adManager.showRewardLuckBoxPanel();
          } else {
            R.default.showLog("幸运宝箱间隔关卡未达到！");
            if (o) {
              o();
            }
            _.utils.rewardCloseFunc = null;
          }
          break;
        default:
          if (o) {
            o();
          }
          _.utils.rewardCloseFunc = null;
      }
    } else {
      if (o) {
        o();
      }
      _.utils.rewardCloseFunc = null;
    }
  };
  t.prototype.getRewardCloseAndShowCallFunc = function (t) {
    var e = null;
    switch (t) {
      case 1:
        e = _.utils.adManager.showShareRecordPanel;
        break;
      case 2:
        e = _.utils.adManager.showRewardBoxPanel;
        break;
      case 3:
        e = _.utils.adManager.showrewardTurnTablePanel;
        break;
      case 4:
        e = _.utils.adManager.showRewardShortCutPanel;
        break;
      case 5:
        e = _.utils.adManager.showRecGamePanel;
        break;
      case 6:
        e = _.utils.adManager.showRewardLuckBoxPanel;
    }
    return e;
  };
  t.prototype.checkShowBeforGameOverAd = function (t, e) {
    if (!this._curAdAgent || !_.utils.ServerConfig) {
      R.default.showLog("组件初始化失败！");
      return u.BeForGameOverAdId.None;
    }
    var i = _.utils.ServerConfig.befor_game_over_share_interval;
    var o = _.utils.ServerConfig.befor_game_over_reward_box_interval;
    var a = _.utils.ServerConfig.befor_game_over_turntable_interval;
    var s = _.utils.ServerConfig.auto_desktop_interval;
    var r = _.utils.ServerConfig.befor_game_over_rec_game_interval;
    var l = _.utils.ServerConfig.befor_game_over_luck_box_interval;
    var c = _.utils.ServerConfig.befor_game_over_share_type;
    var d = _.utils.ServerConfig.befor_game_over_reward_box_type;
    var h = _.utils.ServerConfig.befor_game_over_turntable_type;
    var f = _.utils.ServerConfig.befor_game_over_rec_game_type;
    var p = _.utils.ServerConfig.befor_game_over_luck_box_type;
    var g = _.utils.ServerConfig.auto_desktop_type;
    var v = _.utils.ServerConfig.befor_game_over_sync_list;
    var y = _.utils.ServerConfig.befor_game_over_sync_interval;
    var m = _.utils.ServerConfig.befor_game_over_sync_type;
    if (n.default.IsTest) {
      d = "all";
      o = 1;
    }
    var w = u.BeForGameOverAdId.None;
    var S = false;
    if (v) {
      R.default.showLog("进入同步显示弹窗判断：", v, "<<interval=", y, "<<<type", m);
      switch (m) {
        case "all":
          S = true;
          break;
        case "success":
          S = e;
          break;
        case "fail":
          S = !e;
      }
      if (S && y && t % y == 0) {
        for (var I = v.split(""), b = 0; b < I.length; b++) {
          if (b == 0) {
            w = this.beforRewardTypes[parseInt(I[b]) - 1];
          }
          var A;
          A = b == I.length - 1 ? _.utils.rewardCloseFunc : this.getRewardCloseAndShowCallFunc(parseInt(I[b + 1]));
          switch (I[b]) {
            case "1":
              _.utils.shareRecordPanelCloseFunc = A;
              break;
            case "2":
              _.utils.rewardBoxPanelCloseFunc = A;
              break;
            case "3":
              _.utils.turnTablePanelCloseFunc = A;
              break;
            case "4":
              _.utils.rewardShortCutPanelCloseFunc = A;
              break;
            case "5":
              _.utils.rewardRecGamePanelCloseFunc = A;
              break;
            case "6":
              _.utils.rewardLuckBoxPanelCloseFunc = A;
          }
        }
      }
    } else {
      var C = 0;
      if (c) {
        C++;
      }
      if (d) {
        C++;
      }
      if (h) {
        C++;
      }
      if (g) {
        C++;
      }
      if (p) {
        C++;
      }
      R.default.showLog("显示的类型" + C + "种，进行顺序切换判断,上一次显示的类型为：" + this._lastShowGameOverAdType);
      S = true;
      if (i && t % i == 0 && (R.default.showLog("进入显示分享奖励弹窗判断", c, "<<"), C > 1 && (S = this._lastShowGameOverAdType != u.BeForGameOverAdId.SharePanel), S)) {
        switch (c) {
          case "all":
            R.default.showLog("间隔" + i + "关，显示分享奖励弹窗！");
            w = u.BeForGameOverAdId.SharePanel;
            break;
          case "success":
            if (e) {
              w = u.BeForGameOverAdId.SharePanel;
              R.default.showLog("游戏胜利 >> 间隔" + i + "关，显示分享奖励弹窗！");
            }
            break;
          case "fail":
            if (!e) {
              w = u.BeForGameOverAdId.SharePanel;
              R.default.showLog("游戏失败 >> 间隔" + i + "关，显示分享奖励弹窗！");
            }
        }
      }
      if (w != u.BeForGameOverAdId.None) {
        R.default.showLog("结算前广告验证完成，显示结算前广告类型：", w);
        this._lastShowGameOverAdType = w;
        return w;
      }
      if (o && t % o == 0 && (R.default.showLog("进入显示宝箱判断", d, "<<"), C > 1 && (S = this._lastShowGameOverAdType != u.BeForGameOverAdId.GoldBox), S)) {
        switch (d) {
          case "all":
            w = u.BeForGameOverAdId.GoldBox;
            R.default.showLog("间隔" + o + "关，显示宝箱弹窗！");
            break;
          case "success":
            if (e) {
              w = u.BeForGameOverAdId.GoldBox;
              R.default.showLog("游戏胜利 >> 间隔" + o + "关，显示宝箱弹窗！");
            }
            break;
          case "fail":
            if (!e) {
              w = u.BeForGameOverAdId.GoldBox;
              R.default.showLog("游戏失败 >> 间隔" + o + "关，显示宝箱弹窗！");
            }
        }
      }
      if (w != u.BeForGameOverAdId.None) {
        R.default.showLog("结算前广告验证完成，显示结算前广告类型：", w);
        this._lastShowGameOverAdType = w;
        return w;
      }
      if (a && t % a == 0 && (R.default.showLog("进入显示抽奖弹窗判断", h, "<<"), C > 1 && (S = this._lastShowGameOverAdType != u.BeForGameOverAdId.Turntable), S)) {
        switch (h) {
          case "all":
            w = u.BeForGameOverAdId.Turntable;
            R.default.showLog("间隔" + a + "关，显示抽奖弹窗！");
            break;
          case "success":
            if (e) {
              w = u.BeForGameOverAdId.Turntable;
              R.default.showLog("游戏胜利 >> 间隔" + a + "关，显示抽奖弹窗！");
            }
            break;
          case "fail":
            if (!e) {
              w = u.BeForGameOverAdId.Turntable;
              R.default.showLog("游戏失败 >> 间隔" + a + "关，显示抽奖弹窗！");
            }
        }
      }
      if (w != u.BeForGameOverAdId.None) {
        R.default.showLog("结算前广告验证完成，显示结算前广告类型：", w);
        this._lastShowGameOverAdType = w;
        return w;
      }
      if (s && t % s == 0) {
        R.default.showLog("进入显示添加桌面弹窗判断", g, "<<");
        if (C > 1) {
          S = this._lastShowGameOverAdType != u.BeForGameOverAdId.CreateShortCut;
        }
        if (S) {
          switch (g) {
            case "all":
              w = u.BeForGameOverAdId.CreateShortCut;
              R.default.showLog("间隔" + s + "关，显示添加桌面弹窗！");
              break;
            case "success":
              if (e) {
                w = u.BeForGameOverAdId.CreateShortCut;
                R.default.showLog("游戏胜利 >> 间隔" + s + "关，显示添加桌面弹窗！");
              }
              break;
            case "fail":
              if (!e) {
                w = u.BeForGameOverAdId.CreateShortCut;
                R.default.showLog("游戏失败 >> 间隔" + s + "关，显示添加桌面弹窗！");
              }
          }
        }
      } else {
        R.default.showLog("结算前广告验证完成，不显示结算前广告！");
      }
      if (w != u.BeForGameOverAdId.None) {
        R.default.showLog("结算前广告验证完成，显示结算前广告类型：", w);
        this._lastShowGameOverAdType = w;
        return w;
      }
      if (r && t % r == 0) {
        R.default.showLog("进入显示游戏推荐弹窗判断", f, "<<");
        if (C > 1) {
          S = this._lastShowGameOverAdType != u.BeForGameOverAdId.RecGame;
        }
        if (S) {
          switch (f) {
            case "all":
              w = u.BeForGameOverAdId.RecGame;
              R.default.showLog("间隔" + r + "关，显示游戏推荐弹窗！");
              break;
            case "success":
              if (e) {
                w = u.BeForGameOverAdId.RecGame;
                R.default.showLog("游戏胜利 >> 间隔" + r + "关，显示游戏推荐弹窗！");
              }
              break;
            case "fail":
              if (!e) {
                w = u.BeForGameOverAdId.RecGame;
                R.default.showLog("游戏失败 >> 间隔" + r + "关，显示游戏推荐弹窗！");
              }
          }
        }
      } else {
        R.default.showLog("结算前广告验证完成，不显示更多游戏广告！");
      }
      if (w != u.BeForGameOverAdId.None) {
        R.default.showLog("结算前广告验证完成，显示结算前广告类型：", w);
        this._lastShowGameOverAdType = w;
        return w;
      }
      if (l && t % l == 0) {
        R.default.showLog("进入显示幸运宝箱弹窗判断", p, "<<");
        if (C > 1) {
          S = this._lastShowGameOverAdType != u.BeForGameOverAdId.LuckBox;
        }
        if (S) {
          switch (p) {
            case "all":
              w = u.BeForGameOverAdId.LuckBox;
              R.default.showLog("间隔" + l + "关，显示游戏推荐弹窗！");
              break;
            case "success":
              if (e) {
                w = u.BeForGameOverAdId.LuckBox;
                R.default.showLog("游戏胜利 >> 间隔" + l + "关，显示游戏推荐弹窗！");
              }
              break;
            case "fail":
              if (!e) {
                w = u.BeForGameOverAdId.LuckBox;
                R.default.showLog("游戏失败 >> 间隔" + l + "关，显示游戏推荐弹窗！");
              }
          }
        }
      } else {
        R.default.showLog("结算前广告验证完成，不显示幸运宝箱弹窗！");
      }
    }
    R.default.showLog("结算前广告验证完成，显示结算前广告类型：", w);
    this._lastShowGameOverAdType = w;
    return w;
  };
  t.prototype.showShareRecordPanel = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!_.utils._isConfigInit) {
      R.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (_.utils.config.otherconfig.shareRecordPanel) {
      var e = cc.instantiate(_.utils.config.otherconfig.shareRecordPanel);
      if (e) {
        if (_.utils.shareRecordPanel && cc.isValid(_.utils.shareRecordPanel)) {
          _.utils.shareRecordPanel.destroy();
        }
        _.utils.shareRecordPanel = e;
        _.utils.shareRecordPanel.zIndex = 9999;
        var i = e.getComponent(cc.Widget);
        if (t) {
          if (t.group) {
            e.group = t.group;
          }
          if (t.scale != null) {
            e.scale = t.scale;
          }
          if (t.top != null) {
            i.isAlignTop = true;
            i.isAlignBottom = false;
            i.top = t.top;
          } else if (t.bottom != null) {
            i.isAlignTop = false;
            i.isAlignBottom = true;
            i.bottom = t.bottom;
          }
          if (t.left != null) {
            i.isAlignLeft = true;
            i.isAlignRight = false;
            i.left = t.left;
          } else if (t.right != null) {
            i.isAlignLeft = false;
            i.isAlignRight = true;
            i.right = t.right;
          }
          if (t.parent != null) {
            e.parent = t.parent;
          } else {
            cc.director.getScene().addChild(_.utils.shareRecordPanel, 1000);
          }
        } else {
          cc.director.getScene().addChild(_.utils.shareRecordPanel, 1000);
        }
        i.updateAlignment();
        return e;
      }
    } else {
      R.default.showLog("未找到预制体 ShareRecordPanel, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  t.prototype.showRewardBoxPanel = function () {
    if (!_.utils._isConfigInit) {
      R.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (_.utils.config.otherconfig.rewardBoxPanel) {
      var t = cc.instantiate(_.utils.config.otherconfig.rewardBoxPanel);
      if (t) {
        if (this.rewardBoxPanel && cc.isValid(this.rewardBoxPanel)) {
          this.rewardBoxPanel.destroy();
        }
        this.rewardBoxPanel = t;
        this.rewardBoxPanel.zIndex = 9999;
        cc.director.getScene().addChild(t, 1000);
        return t;
      }
    } else {
      R.default.showLog("未找到预制体 rewardBoxPanel, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  t.prototype.showRecGamePanel = function () {
    if (!_.utils._isConfigInit) {
      R.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (_.utils.config.otherconfig.beforGameOverRecGamesPanel && _.utils.getRecommondGameList()) {
      var t = cc.instantiate(_.utils.config.otherconfig.beforGameOverRecGamesPanel);
      if (t) {
        if (this.rewardRecGamePanel && cc.isValid(this.rewardRecGamePanel)) {
          this.rewardRecGamePanel.destroy();
        }
        this.rewardRecGamePanel = t;
        this.rewardRecGamePanel.zIndex = 9999;
        cc.director.getScene().addChild(t, 1000);
        var e = this.rewardRecGamePanel.getComponent(b.default);
        e._location = u.SubLocation.isBeforGameOverAd;
        e.init(_.utils.getRecommondGameList());
        e.show();
        return t;
      }
    } else {
      R.default.showLog("未找到预制体 moreGamesPanel, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  t.prototype.showrewardTurnTablePanel = function () {
    if (!_.utils._isConfigInit) {
      R.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (_.utils.config.otherconfig.rewardTurnTablePanel) {
      var t = cc.instantiate(_.utils.config.otherconfig.rewardTurnTablePanel);
      if (t) {
        if (this.rewardTurnTablePanel && cc.isValid(this.rewardTurnTablePanel)) {
          this.rewardTurnTablePanel.destroy();
        }
        this.rewardTurnTablePanel = t;
        this.rewardTurnTablePanel.zIndex = 9999;
        cc.director.getScene().addChild(t, 1000);
        return t;
      }
    } else {
      R.default.showLog("未找到预制体 rewardTurnTablePanel, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  t.prototype.showRewardShortCutPanel = function () {
    if (!_.utils._isConfigInit) {
      R.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (_.utils.config.otherconfig.rewardShortCutPanel) {
      var t = cc.instantiate(_.utils.config.otherconfig.rewardShortCutPanel);
      if (t) {
        if (this.rewardShortCutPanel && cc.isValid(this.rewardShortCutPanel)) {
          this.rewardShortCutPanel.destroy();
        }
        this.rewardShortCutPanel = t;
        this.rewardShortCutPanel.zIndex = 9999;
        cc.director.getScene().addChild(t, 1000);
        return t;
      }
    } else {
      R.default.showLog("未找到预制体 rewardShortCutPanel, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  t.prototype.showRewardLuckBoxPanel = function () {
    if (!_.utils._isConfigInit) {
      R.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (_.utils.config.otherconfig.rewardLuckBoxPanel) {
      var t = cc.instantiate(_.utils.config.otherconfig.rewardLuckBoxPanel);
      if (t) {
        if (this._rewardLuckBoxPanel && cc.isValid(this._rewardLuckBoxPanel)) {
          this._rewardLuckBoxPanel.destroy();
        }
        this._rewardLuckBoxPanel = t;
        this._rewardLuckBoxPanel.zIndex = 9999;
        cc.director.getScene().addChild(t, 1000);
        return t;
      }
    } else {
      R.default.showLog("未找到预制体 RewardLuckBoxPanel, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  t.prototype.checkShowAdTime = function () {
    if (!_.utils._isConfigInit) {
      R.default.showLog("warn:组件配置未初始化!");
      return false;
    }
    var t = (new Date().getTime() - _.utils._gameEntryTime) / 1000;
    var e = 0;
    if (n.default.IsOPPO) {
      e = 90;
    }
    if (_.utils.checkConfigHasKey("first_show_ad_time")) {
      e = _.utils.getConfigIntValue("first_show_ad_time", 0);
    }
    R.default.showLog("验证当前广告显示时间：#showAdTime=", e, " #interval=", t);
    return t >= e;
  };
  t.prototype.checkIsRemoveAd = function () {
    return O.default.getItem(u.default.ST_REMOVE_AD, "false") == "true";
  };
  t.prototype.checkInsertAdTime = function () {
    if (_.utils.getConfigIntValue("interstitial_show_interval_time", -1) > 0) {
      var t = new Date().getTime();
      var e = (t - this._insertLastShowTime) / 1000;
      if (e < _.utils.getConfigIntValue("interstitial_show_interval_time", -1)) {
        R.default.showLog("验证当前插屏广告显示时间：#showAdTime=", _.utils.getConfigIntValue("interstitial_show_interval_time", -1), " #interval=", e);
        return false;
      }
      this._insertLastShowTime = t;
    }
    return true;
  };
  t.prototype.showBlockAd = function (t) {
    if (this._curAdAgent && n.default.IsQQ) {
      this._curAdAgent.showBlockAd(t);
    }
  };
  t.prototype.hideBlockAd = function () {
    if (this._curAdAgent && n.default.IsQQ) {
      this._curAdAgent.hideBlockAd();
    }
  };
  t.prototype.showFullScreenVideo = function (t) {
    if (this._curAdAgent) {
      this._curAdAgent.showFullScreenVideo(t);
    } else if (t) {
      t(false, "视频加载失败！");
    }
  };
  t.prototype.ShowSingleNativeAd = function (t) {
    if (this.checkShowAdTime()) {
      if (this._curAdAgent && this._curAdAgent.ShowSingleNativeAd) {
        this._curAdAgent.ShowSingleNativeAd(t);
      }
    } else {
      R.default.showLog("显示广告条时间未达限制！");
    }
  };
  t.prototype.HideSingleNativeAd = function (t) {
    if (this._curAdAgent && this._curAdAgent.HideSingleNativeAd) {
      this._curAdAgent.HideSingleNativeAd(t);
    }
  };
  t.prototype.showCustomAd = function (t) {
    if (this.checkShowAdTime()) {
      if (this._curAdAgent && this._curAdAgent.showCustomAd) {
        this._curAdAgent.showCustomAd(t);
      }
    } else {
      R.default.showLog("显示原生模版广告时间未达限制！");
    }
  };
  t.prototype.hideCustomAd = function (t) {
    if (this._curAdAgent && this._curAdAgent.hideCustomAd) {
      this._curAdAgent.hideCustomAd(t);
    }
  };
  t.prototype.showCustomAdPanel = function (t, e) {
    R.default.showLog("显示模版弹窗广告");
    if (!_.utils._isConfigInit) {
      R.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (!n.default.IsWechat) {
      if (e) {
        e();
      }
      return void R.default.showLog("服务器未配置模版弹窗广告");
    }
    if (!_.utils.config.wechatconfig.getCustomAdInfoInfo(100)) {
      if (e) {
        e();
      }
      return void R.default.showLog("服务器未配置模版弹窗广告");
    }
    var i = _.utils.getConfigByKey("custom_panel_show_ad_level");
    if (i && t % i != 0) {
      if (e) {
        e();
      }
      return void R.default.showLog("服务器配置间隔" + i + "关显示模版弹窗广告!");
    }
    if (_.utils.config.otherconfig.yzCustomAdPanel) {
      if (this._curAdAgent) {
        this._curAdAgent.createCustomADBanner();
      }
      var o = cc.instantiate(_.utils.config.otherconfig.yzCustomAdPanel);
      o.getComponent(B.default).closeCallFunc = e;
      if (o) {
        if (this._customAdPanel && cc.isValid(this._customAdPanel)) {
          this._customAdPanel.destroy();
        }
        this._customAdPanel = o;
        this._customAdPanel.zIndex = 9999;
        cc.director.getScene().addChild(o, 1000);
        return o;
      }
    } else {
      R.default.showLog("未找到预制体 CustomAdPanel, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  t.prototype.showNextLevelAd = function (t) {
    var e = this;
    if (this._isShowNextLevelAd) {
      R.default.showLog("下一关广告正在加载中···");
    } else {
      this._isShowNextLevelAd = true;
      var i = _.utils.getConfigStringValue("next_level_ad_type");
      var o = _.utils.getConfigIntValue("next_level_ad_interval");
      var n = _.utils.getConfigIntValue("next_level_ad_start");
      var a = _.utils.currentLevel;
      R.default.showLog("显示点击下一关后的广告: #curLevel=" + a + " #nextLevelAdType=" + i + " #nextLevelAdInterval=" + o + " #nextLevelStartLevel=" + n);
      if (i) {
        if (a > n && a % o == 0) {
          switch (i) {
            case "reward_video":
              R.default.showLog("next_level_ad：激励视频！");
              _.utils.adManager.ShowVideo(function () {
                e._isShowNextLevelAd = false;
                if (t) {
                  t();
                }
              });
              break;
            case "interstitial":
              R.default.showLog("next_level_ad：插屏！");
              this._isShowNextLevelAd = false;
              _.utils.adManager.ShowInterstitial();
          }
        } else {
          this._isShowNextLevelAd = false;
          if (t) {
            t();
          }
        }
      } else {
        this._isShowNextLevelAd = false;
        if (t) {
          t();
        }
      }
    }
  };
  return o([j], t);
}();
exports.default = Y;