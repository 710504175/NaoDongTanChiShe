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
exports.utils = undefined;
var s = require("./AdManager");
var r = require("./CommonConfig");
var l = require("./Yz_Tool_Wechat");
var c = require("./PlatUtils");
var d = require("./YZ_Tool_Oppo");
var u = require("./YZ_Tool_Baidu");
var h = require("./YZ_Tool_Native");
var f = require("./YZ_Tool_Vivo");
var _ = require("./YZ_Tool_Douyin");
var p = require("./YZ_Constant");
var g = require("./YZ_Tool_QQ");
var v = require("./YZ_Tool_QTT");
var y = require("./YZ_Tool_Xiaomi");
var m = require("./AldUtils");
var w = require("./YZ_Tool_UC");
var S = require("./YZ_Tool_Cocosplay");
var I = require("./YZ_Tool_4399");
var b = require("./YZ_Tool_IOS");
var A = require("./YZ_Tool_Bili");
var C = require("./YZ_Tool_Kwai");
var L = require("./YZ_Tool_Broswer");
var T = require("./YZ_Tool_Wifi");
var B = require("./YZ_Tool_Hago");
var P = require("./RedBagProgressWidget");
var O = require("./CompatibleTool");
var R = require("./YZ_Tool_HuaWei");
var N = require("./OpenRedBagPanel");
var k = require("./YZ_Tool_FaceBook");
var E = require("./YzRealNameAuthPanel");
var D = require("./YzUserPrivacyPanel");
var M = require("./YZ_LocalStorage");
var j = require("./YZ_Tool_GoogleWeb");
var Y = require("./YzDialogNotify");
var x = require("./YouWanAnalytics");
var U = require("./YwLogUtils");
var G = require("./Yz_Tool_Alipay");
var V = require("./Yz_Tool_ChuanYinWeb");
var F = require("./Yz_Tool_GameBridge");
var W = require("./CryptoJS");
var H = cc._decorator;
var z = H.ccclass;
var Z = H.property;
exports.utils = null;
var K = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.DebugLoacalConfig = false;
    e.showLogView = false;
    e.isTestModel = false;
    e.config = null;
    e.yzRedBagInfo = null;
    e.adManager = null;
    e.currentLevel = 0;
    e.isRecording = false;
    e.rewardCallFunc = null;
    e.rewardCloseFunc = null;
    e.rewardValue = 0;
    e.luckBoxShowCount = -1;
    e.nativeInsertShowCount = 0;
    e.nativeInsertResizeCloseBtnShowCount = 0;
    e.nativeBannerShowCount = 0;
    e.nativeBannerResizeCloseBtnShowCount = 0;
    e.turnTablePanelCloseFunc = null;
    e.shareRecordPanelCloseFunc = null;
    e.rewardBoxPanelCloseFunc = null;
    e.rewardShortCutPanelCloseFunc = null;
    e.rewardRecGamePanelCloseFunc = null;
    e.rewardLuckBoxPanelCloseFunc = null;
    e._bannerCloseTime = 0;
    e._other_config = null;
    e._wechatTool = null;
    e._oppoTool = null;
    e._tool_Kwai = null;
    e._tool_Wifi = null;
    e._tool_Hago = null;
    e._tool_Baidu = null;
    e._tool_Native = null;
    e._tool_Vivo = null;
    e._tool_Douyin = null;
    e._tool_QQ = null;
    e._tool_XiaoMi = null;
    e._tool_QTT = null;
    e._tool_UC = null;
    e._tool_Cocosplay = null;
    e._tool_4399 = null;
    e._tool_Ios = null;
    e._tool_bili = null;
    e._tool_Broswer = null;
    e._tool_GameBridge = null;
    e._tool_Huawei = null;
    e._tool_Facebook = null;
    e._tool_GoogleWeb = null;
    e._tool_Alipay = null;
    e._tool_ChuanYinWeb = null;
    e._isConfigInit = false;
    e._isServerInit = false;
    e._gameEntryTime = 0;
    e._isServerLoadSuccess = false;
    e._recommendGamesBanner = null;
    e._recommendGamesList = null;
    e._tryGamesWidget = null;
    e._moreGamesSidePanel = null;
    e._moreGamesSidePanelBaidu = null;
    e._recordWidget = null;
    e._shortcutWidget = null;
    e._nativeTryGameNode = null;
    e.tryGameDate = [];
    e.nativeNeedChange = true;
    e._serverConfig = {};
    e._cur_tool = null;
    e.serverShowLog = false;
    e.showLogToConsole = false;
    e.overPageShowTime = 0;
    e.overPageInsertAdIsTouch = false;
    e.recored_share_count = 0;
    e.shareRecordPanel = null;
    e._withdrawalWidget = null;
    e._redBagProgressWidget = null;
    e._withdrawalPanel = null;
    e._openRedBagPanel = null;
    e._rewardRedBagPanel = null;
    e._rewardRedBagPanelShowCount = 0;
    e._privacyWidget = null;
    e._removeAdWidget = null;
    e._privacyPanel = null;
    e.minScale = 1;
    e.maxScale = 1.3;
    e.runTime = 0.3;
    e._lastReportAdTime = 0;
    e._curVivoGamePortalLocation = "";
    e._curGameDrawerAdLocation = "";
    e._isRealNameAuth = false;
    e._yzRealNameAuthPanel = null;
    e._yzLoginPanel = null;
    e._notifyDialog = null;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "utilsVersion", {
    get: function () {
      return "1.7.9";
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "wechatTool", {
    get: function () {
      if (!this._wechatTool) {
        U.default.showLog("wechat tool is null");
      }
      return this._wechatTool;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "oppoTool", {
    get: function () {
      if (!this._oppoTool) {
        U.default.showLog("oppo tool is null");
      }
      return this._oppoTool;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "kwaiTool", {
    get: function () {
      if (!this._tool_Kwai) {
        U.default.showLog("Kwai tool is null");
      }
      return this._tool_Kwai;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "wifiTool", {
    get: function () {
      if (!this._tool_Wifi) {
        U.default.showLog("Wifi tool is null");
      }
      return this._tool_Wifi;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "hagoTool", {
    get: function () {
      if (!this._tool_Hago) {
        U.default.showLog("Hago tool is null");
      }
      return this._tool_Hago;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_Baidu", {
    get: function () {
      if (!this._tool_Baidu) {
        U.default.showLog("tool baidu is null");
      }
      return this._tool_Baidu;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_Native", {
    get: function () {
      if (!this._tool_Native) {
        U.default.showLog("tool native is null");
      }
      return this._tool_Native;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_Vivo", {
    get: function () {
      if (!this._tool_Vivo) {
        U.default.showLog("tool vivo is null");
      }
      return this._tool_Vivo;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_Douyin", {
    get: function () {
      if (!this._tool_Douyin) {
        U.default.showLog("tool douyin is null");
      }
      return this._tool_Douyin;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_QQ", {
    get: function () {
      if (!this._tool_QQ) {
        U.default.showLog("tool qq is null");
      }
      return this._tool_QQ;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_XiaoMi", {
    get: function () {
      if (!this._tool_XiaoMi) {
        U.default.showLog("tool xiaomi is null");
      }
      return this._tool_XiaoMi;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_QTT", {
    get: function () {
      if (!this._tool_QTT) {
        U.default.showLog("tool qtt is null");
      }
      return this._tool_QTT;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_UC", {
    get: function () {
      if (!this._tool_UC) {
        U.default.showLog("tool uc is null");
      }
      return this._tool_UC;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_Cocosplay", {
    get: function () {
      if (!this._tool_Cocosplay) {
        U.default.showLog("tool cocos is null");
      }
      return this._tool_Cocosplay;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_4399", {
    get: function () {
      if (!this._tool_4399) {
        U.default.showLog("tool 4399 is null");
      }
      return this._tool_4399;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_IOS", {
    get: function () {
      if (!this._tool_Ios) {
        U.default.showLog("tool ios is null");
      }
      return this._tool_Ios;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_Bili", {
    get: function () {
      if (!this._tool_Ios) {
        U.default.showLog("tool ios is null");
      }
      return this._tool_bili;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_Broswer", {
    get: function () {
      this._tool_Broswer;
      return this._tool_Broswer;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_GameBridge", {
    get: function () {
      if (!this._tool_GameBridge) {
        cc.log("_tool_GameBridge is null");
      }
      return this._tool_GameBridge;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_Huawei", {
    get: function () {
      if (!this._tool_Huawei) {
        U.default.showLog("huawei tool is null");
      }
      return this._tool_Huawei;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_Facebook", {
    get: function () {
      if (!this._tool_Facebook) {
        U.default.showLog("facebook tool is null");
      }
      return this._tool_Facebook;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_GoogleWeb", {
    get: function () {
      if (!this._tool_GoogleWeb) {
        U.default.showLog("googleWeb tool is null");
      }
      return this._tool_GoogleWeb;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_Alipay", {
    get: function () {
      if (!this._tool_Alipay) {
        U.default.showLog("alipay tool is null");
      }
      return this._tool_Alipay;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "Tool_ChuanYinWeb", {
    get: function () {
      if (!this._tool_ChuanYinWeb) {
        U.default.showLog("chuanyinweb tool is null");
      }
      return this._tool_ChuanYinWeb;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype._initConfig = function () {
    var t = this;
    if (this._isConfigInit) {
      U.default.showLog("warn:配置数据已经初始化，请勿重复初始化!");
    } else if (this.config.otherconfig.localConfig) {
      var e = JSON.stringify(this.config.otherconfig.localConfig.json);
      U.default.showLog("本地数据：" + e);
      if (e) {
        if (c.default.IsNativeAndroid) {
          this.initTools(e);
          this._isConfigInit = this._initLoacalConfig(e);
          if (this._isConfigInit) {
            exports.utils.Tool_Native.init();
          }
        } else {
          this._isConfigInit = this._initLoacalConfig(e);
          this.initTools(e);
        }
        this._other_config = this.config.otherconfig.localConfig.json.other;
        this.adManager = new s.default();
        this.adManager.Init();
        if (this._oppoTool) {
          this._oppoTool.hideDefaultLoadingPage();
        }
        if (c.default.IsKwai) {
          kwaigame.readyGo();
        }
        exports.utils.yzRedBagInfo = new r.YzRedBagInfo();
        exports.utils.registerServerInitEvent(function () {
          if (exports.utils.ServerConfig) {
            t.serverShowLog = t.getConfigBoolValue("is_show_log_view");
            t.showLogToConsole = t.getConfigBoolValue("show_log_to_console");
            if (t.getConfigByKey("red_bag_total_progress")) {
              exports.utils.yzRedBagInfo.totalProgress = t.getConfigByKey("red_bag_total_progress");
            }
            if (t.getConfigByKey("red_bag_progress_infos")) {
              exports.utils.yzRedBagInfo.progressInfos = t.getConfigByKey("red_bag_progress_infos");
            }
            if (t.getConfigByKey("red_bag_moneys")) {
              exports.utils.yzRedBagInfo.withdrawaMoneys = t.getConfigByKey("red_bag_moneys");
            }
          }
          if (c.default.IsHago && hg.gameLoadResult) {
            hg.gameLoadResult({
              code: 0
            });
          }
        }, this);
      } else {
        U.default.showLog("warn:本地配置文件不是合法的json文件！");
      }
    } else {
      U.default.showLog("warn:本地配置文件未找到，请检查 CommonUtils 组件上是否存在！");
    }
  };
  e.prototype._initLoacalConfig = function (t) {
    return !!this.config && this.config.init(t);
  };
  e.prototype.onLoad = function () {
    cc.game.addPersistRootNode(this.node);
    exports.utils = this;
    U.default.showLog("广告组件版本:" + this.utilsVersion);
    this.DebugLoacalConfig = false;
    this._gameEntryTime = new Date().getTime();
    this._initConfig();
  };
  e.prototype.update = function (t) {
    if (this._isConfigInit && this.adManager) {
      this.adManager.OnUpdate(t);
    }
  };
  e.prototype.initTools = function (t) {
    if (this._isConfigInit || c.default.IsNativeAndroid) {
      if (c.default.IsNativeAndroid) {
        this._tool_Native = new h.default();
      } else if (c.default.IsWechat) {
        this._wechatTool = new l.default();
        this._wechatTool.init(t);
      } else if (c.default.IsOPPO) {
        this._oppoTool = new d.default();
        this._oppoTool.init(t);
      } else if (c.default.IsBaidu) {
        this._tool_Baidu = new u.default();
        this._tool_Baidu.init(t);
      } else if (c.default.IsVIVO) {
        this._tool_Vivo = new f.default();
        this._tool_Vivo.init(t);
      } else if (c.default.IsDouyin) {
        this._tool_Douyin = new _.default();
        this._tool_Douyin.init(t);
      } else if (c.default.IsQQ) {
        this._tool_QQ = new g.default();
        this._tool_QQ.init(t);
      } else if (c.default.IsQTT) {
        this._tool_QTT = new v.default();
        this._tool_QTT.init(t);
      } else if (c.default.IsXiaoMi) {
        this._tool_XiaoMi = new y.default();
        this._tool_XiaoMi.init(t);
      } else if (c.default.ISUC) {
        this._tool_UC = new w.default();
        this._tool_UC.init(t);
      } else if (c.default.ISCocos) {
        this._tool_Cocosplay = new S.default();
        this._tool_Cocosplay.init(t);
      } else if (c.default.Is4399) {
        this._tool_4399 = new I.default();
        this._tool_4399.init(t);
      } else if (c.default.IsNativeIOS) {
        this._tool_Ios = new b.default();
        this._tool_Ios.init(t);
      } else if (c.default.IsBili) {
        this._tool_bili = new A.default();
        this._tool_bili.init(t);
      } else if (c.default.IsKwai) {
        this._tool_Kwai = new C.default();
        this._tool_Kwai.init(t);
      } else if (c.default.IsWiFi) {
        this._tool_Wifi = new T.default();
        this._tool_Wifi.init(t);
      } else if (c.default.IsHago) {
        this._tool_Hago = new B.default();
        this._tool_Hago.init(t);
      } else if (c.default.IsHuaWei) {
        this._tool_Huawei = new R.default();
        this._tool_Huawei.init(t);
      } else if (c.default.IsFaceBook) {
        this._tool_Facebook = new k.default();
        this._tool_Facebook.init(t);
      } else if (c.default.IsGoogleWeb) {
        this._tool_GoogleWeb = new j.default();
        this._tool_GoogleWeb.init(t);
      } else if (c.default.IsAlipay) {
        this._tool_Alipay = new G.default();
        this._tool_Alipay.init(t);
      } else if (c.default.IsChuanYinWeb) {
        this._tool_ChuanYinWeb = new V.default();
        this._tool_ChuanYinWeb.init(t);
      } else if (c.default.IsGameBridgeWeb) {
        this._tool_GameBridge = new F.default();
        this._tool_GameBridge.init(t);
      } else if (c.default.IsTest) {
        this._tool_Broswer = new L.default();
        this._tool_Broswer.init(t);
      }
    } else {
      U.default.showLog("initTools warn:本地数据未初始化!");
    }
  };
  e.prototype.delayCall = function (t, e) {
    this.scheduleOnce(function () {
      if (t) {
        t();
      }
    }, e);
  };
  e.prototype.share = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (this._isConfigInit) {
      if (this.cur_tool && this.cur_tool.share) {
        this.cur_tool.share(t);
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
    }
  };
  e.prototype.gameExitOff = function () {
    if (this._isConfigInit) {
      if (c.default.IsNativeAndroid) {
        cc.systemEvent.targetOff(this);
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
    }
  };
  e.prototype.recordStart = function () {
    if (this._isConfigInit) {
      if (this.cur_tool && this.cur_tool.recordStart) {
        this.cur_tool.recordStart();
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
    }
  };
  e.prototype.recordEnd = function () {
    if (this._isConfigInit) {
      if (this.cur_tool && this.cur_tool.recordEnd) {
        this.cur_tool.recordEnd();
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
    }
  };
  e.prototype.getShareInfo = function () {
    if (this._isConfigInit) {
      if (this.config.otherconfig.shareTitle && this.config.otherconfig.shareImgUrl) {
        return {
          title: this.config.otherconfig.shareTitle,
          imageUrl: this.config.otherconfig.shareImgUrl
        };
      } else {
        U.default.showLog("分享配置出错！");
        return null;
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
      return null;
    }
  };
  e.prototype.getInnerRecommendData = function () {
    if (this._isConfigInit) {
      if (exports.utils.getConfigByKey("jump_list").length > 0) {
        return {
          jump_refresh_time: exports.utils.getConfigIntValue("icon_jump"),
          jump_list: exports.utils.getConfigByKey("jump_list")
        };
      } else {
        return null;
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
      return null;
    }
  };
  e.prototype.navigateToMiniGame = function (t, e) {
    if (e === undefined) {
      e = null;
    }
    if (this._isConfigInit) {
      if (c.default.IsWechat) {
        if (t) {
          if (t.is_jump && t.is_jump == 1 && t.appid) {
            return void this.wechatTool.navigateToMiniProgram(t.appid, e, t.path);
          }
          if (t.is_jump && t.is_jump == 0 && t.qr_code) {
            this.wechatTool.previewImage(t.qr_code);
            return void (e && e(true));
          }
        }
      } else if (c.default.IsOPPO) {
        if (t && t.appid) {
          this.oppoTool.navigateToMiniGame(t.appid, e);
        } else {
          U.default.showLog("data 或者 appid 为null!");
          if (e) {
            e(false);
          }
        }
      } else if (c.default.IsBaidu) {
        if (t && t.appid) {
          exports.utils.Tool_Baidu.navigateToMiniGame(t.appid, e);
        } else {
          U.default.showLog("data 或者 appid 为null!");
          if (e) {
            e(false);
          }
        }
      } else if (c.default.IsNativeAndroid) {
        if (t) {
          exports.utils.Tool_Native.navigateToGame(JSON.stringify(t), e);
        } else {
          U.default.showLog("data 或者 appid 为null!");
          if (e) {
            e(false);
          }
        }
      } else if (c.default.IsNativeIOS) {
        if (t && t.appid) {
          this.Tool_IOS.navigateToGame(t.appid, e);
        } else {
          U.default.showLog("data 或者 appid 为null!");
          if (e) {
            e(false);
          }
        }
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
    }
  };
  e.prototype.isSupportnavigateToMiniGame = function () {
    if (this._isConfigInit) {
      return !!(c.default.IsWechat || c.default.IsNativeAndroid || c.default.IsNativeIOS || c.default.IsBaidu) || (c.default.IsOPPO ? this.oppoTool.isOverMiniVersion("1044") : c.default.IsDouyin ? this.Tool_Douyin.isShowMoreGamesModal() && this.Tool_Douyin._sysInfo.appName != "live_stream" : !!c.default.IsQQ && this._tool_QQ.isOverMinVersion("1.7.1"));
    } else {
      U.default.showLog("warn:本地数据未初始化!");
      return false;
    }
  };
  e.prototype.showMsg = function (t) {
    if (exports.utils.Tool_Broswer) {
      console.log(t);
    } else if (this.cur_tool && this.cur_tool.showToast) {
      this.cur_tool.showToast(t);
    }
  };
  e.prototype.hasShortcutInstalled = function () {
    if (this._isConfigInit) {
      if (c.default.IsVIVO && this.Tool_Vivo) {
        return this.Tool_Vivo.ShortcutCreated;
      } else {
        return !(!c.default.IsOPPO || !this.oppoTool) && this.oppoTool.ShortcutCreated;
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
      return true;
    }
  };
  e.prototype.canCreateShortcut = function () {
    if (this._isConfigInit) {
      return !(!this.cur_tool || !this.cur_tool.canCreateShortcut) && this.cur_tool.canCreateShortcut();
    } else {
      U.default.showLog("warn:本地数据未初始化!");
      return false;
    }
  };
  e.prototype.createShortcut = function (t) {
    if (this._isConfigInit) {
      if (this.cur_tool && this.cur_tool.createShortcut) {
        this.cur_tool.createShortcut(t);
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
    }
  };
  e.prototype.commomHttpRequest = function (t, e) {
    var i = this;
    if (this._isConfigInit) {
      var o = e;
      var n = new XMLHttpRequest();
      n.timeout = 6000;
      var a = this._buildServerUrl(t) + "&time_stamp=" + new Date().getTime() + "&reqv=" + p.default.SERVER_VERSION;
      U.default.showLog("服务器地址:" + a);
      n.open("GET", a);
      n.send();
      n.onreadystatechange = function () {
        U.default.showLog("请求状态改变, reaedyState=", n.readyState, "; status=", n.status);
        if (n.readyState == 4) {
          if (n.status == 200) {
            if (o) {
              if (a.indexOf("m=g") > -1 || a.indexOf("m=rlevelv3") > -1) {
                o(true, i.aesDecrypt(n.responseText));
              } else {
                o(true, n.responseText);
              }
            }
          } else if (o) {
            o(false, "");
          }
        }
      };
      n.ontimeout = function () {
        U.default.showLog("请求超时!");
        if (o) {
          o(false, "");
        }
      };
      n.onerror = function (t) {
        U.default.showLog("请求出错! err=", JSON.stringify(t));
        if (o) {
          o(false, "");
        }
      };
    } else {
      U.default.showLog("warn:本地数据未初始化!");
    }
  };
  e.prototype.aesEncrypt = function (t) {
    var e = W.enc.Utf8.parse("youzhixx12345678");
    var i = W.enc.Utf8.parse(t);
    return W.AES.encrypt(i, e, {
      mode: W.mode.ECB,
      padding: W.pad.Pkcs7
    }).toString();
  };
  e.prototype.aesDecrypt = function (t) {
    var e = W.enc.Utf8.parse("youzhixx12345678");
    var i = W.AES.decrypt(t, e, {
      mode: W.mode.ECB,
      padding: W.pad.Pkcs7
    });
    return W.enc.Utf8.stringify(i).toString();
  };
  e.prototype._buildServerUrl = function (t) {
    if (c.default.IsXiaoMi) {
      t = t + "&kyx=true&app_id=" + exports.utils.config.xiaomiConfig.appID + "&channel=xiaomi&device_uid=" + exports.utils._tool_XiaoMi.uid + "&uid=" + exports.utils._tool_XiaoMi.serviceId;
    } else if (c.default.IsQTT) {
      t = t + "&kyx=true&app_id=" + exports.utils.config.qttconfig.appID + "&channel=qutoutiao&device_uid=" + exports.utils._tool_QTT.uid + "&uid=" + exports.utils._tool_QTT.serviceId;
    } else if (c.default.IsDouyin) {
      t = t + "&kyx=true&app_id=" + exports.utils.config.douyinconfig.appID + "&channel=toutiao&device_uid=" + exports.utils.Tool_Douyin.uid + "&uid=" + exports.utils.Tool_Douyin.serviceId + "&game_version=" + exports.utils.config.douyinconfig.version;
    } else if (c.default.IsQQ) {
      t = t + "&kyx=true&app_id=" + exports.utils.config.qqconfig.appID + "&channel=qq&device_uid=" + exports.utils._tool_QQ.uid + "&uid=" + exports.utils._tool_QQ.serviceId + "&game_version=" + exports.utils.config.qqconfig.version;
    } else if (c.default.IsBaidu) {
      t = t + "&kyx=true&app_id=" + exports.utils.config.baiduconfig.appID + "&channel=baidu&device_uid=" + exports.utils._tool_Baidu.uid + "&uid=" + exports.utils._tool_Baidu.serviceId + "&game_version=" + exports.utils.config.baiduconfig.version;
    } else if (c.default.ISUC) {
      t = t + "&kyx=true&app_id=" + exports.utils.config.ucConfig.appID + "&channel=uc&device_uid=" + exports.utils._tool_UC.uid + "&uid=" + exports.utils._tool_UC.serviceId + "&game_version=" + exports.utils.config.ucConfig.version;
    } else if (c.default.ISCocos) {
      t = t + "&kyx=true&app_id=" + exports.utils.config.cocosConfig.appID + "&channel=cocos&device_uid=" + exports.utils._tool_Cocosplay.uid + "&uid=" + exports.utils._tool_Cocosplay.serviceId;
    } else if (c.default.IsNativeAndroid) {
      t = t + "&kyx=false&app_id=" + exports.utils.config.nativeAndroidConfig.appID + "&channel=" + exports.utils.config.nativeAndroidConfig.channel + "&device_uid=" + exports.utils.Tool_Native.uid + "&uid=" + exports.utils.Tool_Native.serviceId + "&game_type=2&game_version=" + exports.utils.config.nativeAndroidConfig.version;
    } else if (!c.default.IsKwai) {
      if (c.default.IsNativeIOS) {
        t = t + "&kyx=false&app_id=" + exports.utils.config.nativeIoSConfig.appID + "&channel=ios&device_uid=" + exports.utils.Tool_IOS.uid + "&uid=" + exports.utils.Tool_IOS.serviceId + "&game_type=2&game_version=" + exports.utils.config.nativeIoSConfig.version;
      } else if (c.default.IsWiFi) {
        t = t + "&kyx=true&app_id=" + exports.utils.config.wifiConfig.appID + "&channel=wifi&device_uid=" + exports.utils._tool_Wifi.uid + "&uid=" + exports.utils._tool_Wifi.serviceId + "&game_version=" + exports.utils.config.wifiConfig.version;
      } else if (c.default.IsHago) {
        t = t + "&kyx=true&app_id=" + exports.utils.config.hagoConfig.appID + "&channel=hago&device_uid=" + exports.utils._tool_Hago.uid + "&uid=" + exports.utils._tool_Hago.serviceId + "&game_version=" + exports.utils.config.hagoConfig.version;
      } else if (c.default.IsFaceBook) {
        t = t + "&kyx=true&app_id=" + exports.utils.config.faceBookConfig.appID + "&channel=facebookxyx&device_uid=" + exports.utils.Tool_Facebook.uid + "&uid=" + exports.utils.Tool_Facebook.serviceId + "&game_version=" + exports.utils.config.faceBookConfig.version;
      }
    }
    return t;
  };
  e.prototype.postData = function (t) {
    if (this._isConfigInit) {
      if (this.cur_tool && this.cur_tool.postData) {
        this.cur_tool.postData(t);
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
    }
  };
  e.prototype.registerServerInitEvent = function (t, e) {
    if (this._isConfigInit) {
      if (this._isServerInit) {
        if (t) {
          t();
        }
      } else {
        cc.game.on(p.default.EC_ServerInit, t, e);
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
    }
  };
  e.prototype.registerServerDataLoadSuccessEvent = function (t, e) {
    if (this._isServerLoadSuccess) {
      if (t) {
        t();
      }
    } else {
      cc.game.on(p.default.EC_ServerDataLoadSuccess, t, e);
    }
  };
  e.prototype.registerPrivacyCloseEvent = function (t, e) {
    if (M.default.getItem(p.default.YZ_GAME_YSXY)) {
      if (t) {
        t();
      }
    } else {
      cc.game.on(p.default.YZ_PrivacyClose, t, e);
    }
  };
  e.prototype.postDataByLocation = function (t, e, i) {
    if (i === undefined) {
      i = 0;
    }
    if (this._isConfigInit) {
      if (c.default.IsBaidu) {
        if (this.Tool_Baidu) {
          this.Tool_Baidu.postData(t);
        }
      } else if (this.cur_tool && this.cur_tool.postDataByLocation) {
        this.cur_tool.postDataByLocation(t, e, i);
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
    }
  };
  e.prototype.postRecommentShowData = function (t) {
    if (this._isConfigInit) {
      if (this.cur_tool && this.cur_tool.postRecommentShowData) {
        this.cur_tool.postRecommentShowData(t);
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
    }
  };
  e.prototype.unregisterServerInitEvent = function (t) {
    cc.game.targetOff(t);
  };
  e.prototype.emitServerInitEvent = function () {
    var t = this;
    U.default.showLog("emitServerInitEvent");
    if (this.isShowPrivacyPanel()) {
      this._isServerLoadSuccess = true;
      cc.game.emit(p.default.EC_ServerDataLoadSuccess);
      return void exports.utils.registerPrivacyCloseEvent(function () {
        t._isServerInit = true;
        cc.game.emit(p.default.EC_ServerInit);
        cc.game.targetOff(p.default.EC_ServerDataLoadSuccess);
        cc.game.targetOff(p.default.YZ_PrivacyClose);
      }, this);
    }
    this._isServerInit = true;
    cc.game.emit(p.default.EC_ServerInit);
  };
  e.prototype.registerRealNameAuthCloseEvent = function (t, e) {
    if (this._isServerLoadSuccess) {
      if (t) {
        t();
      }
    } else {
      cc.game.on(p.default.EC_RealNameAuthPanelClose, t, e);
    }
  };
  e.prototype.emitRealNameAuthCloseEvent = function () {
    cc.game.emit(p.default.EC_RealNameAuthPanelClose);
  };
  e.prototype.emitPrivacyCloseEvent = function () {
    this._isServerInit = true;
    cc.game.emit(p.default.YZ_PrivacyClose);
  };
  e.prototype.getRecommondGameList = function () {
    if (this._isConfigInit) {
      if (c.default.IsWechat) {
        return this.wechatTool.getRecommondGameList();
      } else if (c.default.IsOPPO) {
        return this.oppoTool.getRecommondGameList();
      } else if (c.default.IsBaidu) {
        return this.Tool_Baidu.getRecommondGameList();
      } else if (c.default.IsNativeAndroid) {
        return this.Tool_Native.getRecommondGameList();
      } else if (c.default.IsDouyin) {
        return this.Tool_Douyin.getRecommondGameList();
      } else if (this.Tool_Broswer) {
        return this.Tool_Broswer.getRecommondGameList();
      } else if (c.default.IsNativeIOS) {
        return this.Tool_IOS.getRecommondGameList();
      } else {
        return null;
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
      return null;
    }
  };
  e.prototype.isShowRecommondGamesBanner = function () {
    if (!this._isConfigInit) {
      U.default.showLog("本地数据未初始化!");
      return false;
    }
    if (this.Tool_Broswer) {
      return true;
    }
    if (exports.utils.isSupportnavigateToMiniGame()) {
      if (exports.utils.getConfigBoolValue("is_bottom_banner_list")) {
        return true;
      }
      U.default.showLog("is_bottom_banner_list 参数为false，底部更多游戏横幅组件不显示！");
    } else {
      U.default.showLog("当前平台不支持游戏内跳转，底部更多游戏横幅组件不显示！");
    }
    return false;
  };
  e.prototype.showRecommendGamesBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return false;
    }
    if (this.isShowRecommondGamesBanner()) {
      U.default.showLog("显示自定义banner!");
      if (this.config.otherconfig.recommendGamesBanner) {
        var e = cc.instantiate(this.config.otherconfig.recommendGamesBanner);
        if (e) {
          if (this._recommendGamesBanner && cc.isValid(this._recommendGamesBanner)) {
            this._recommendGamesBanner.destroy();
          }
          this._recommendGamesBanner = e;
          this._recommendGamesBanner.zIndex = 9999;
          if (t) {
            if (t.group) {
              e.group = t.group;
            }
            if (t.scale) {
              e.scale = t.scale;
            }
          }
          cc.director.getScene().addChild(e, 1000);
          return true;
        }
      } else {
        U.default.showLog("warn:未找到预制体 RecommendGamesBanner, 请查看CommonUtils组件上是否赋值!");
      }
    }
    return false;
  };
  e.prototype.hideRecommendGamesBanner = function () {
    var t = cc.find("RecommendGamesBanner");
    if (t) {
      t.active = false;
    }
  };
  e.prototype.isShowRecommondGamesList = function () {
    if (this._isConfigInit) {
      return !(!this.Tool_Broswer && (exports.utils.isSupportnavigateToMiniGame() ? !(this.getConfigBoolValue("is_banner_list") && this.getConfigByKey("jump_list").length > 6) && (U.default.showLog("请确认字段：is_banner_list、jump_list 是否达到显示自定义banner的要求!"), 1) : (U.default.showLog("当前平台不支持游戏内跳转，更多游戏列表组件不显示！"), 1)));
    } else {
      U.default.showLog("warn:组件配置未初始化!");
      return false;
    }
  };
  e.prototype.showRecommendGamesList = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (this.config.otherconfig.recommendGamesBar) {
      var e = cc.instantiate(this.config.otherconfig.recommendGamesBar);
      if (e) {
        if (this._recommendGamesList && cc.isValid(this._recommendGamesList)) {
          this._recommendGamesList.destroy();
        }
        this._recommendGamesList = e;
        this._recommendGamesList.zIndex = 9999;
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
          }
        }
        i.updateAlignment();
        return e;
      }
    } else {
      U.default.showLog("warn:未找到预制体 RecommendGamesBar, 请查看CommonUtils组件上是否赋值 !");
    }
    return null;
  };
  e.prototype.hideRecommendGamesList = function () {
    if (this._recommendGamesList && cc.isValid(this._recommendGamesList)) {
      this._recommendGamesList.destroy();
    }
  };
  e.prototype.isShowTryGamesWidget = function () {
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return false;
    }
    if (this.Tool_Broswer) {
      return true;
    }
    if (c.default.IsWechat) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigIntValue("icon_jump") > 0) {
          return true;
        }
        U.default.showLog("icon_jump参数为false，更多游戏挂件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，试玩游戏挂件不显示！");
      }
    } else if (c.default.IsOPPO) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigIntValue("icon_jump") > 0) {
          return true;
        }
        U.default.showLog("icon_jump参数为false，更多游戏挂件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，试玩游戏挂件不显示！");
      }
    } else if (c.default.IsBaidu) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigIntValue("icon_jump") > 0) {
          return true;
        }
        U.default.showLog("icon_jump参数为false，更多游戏挂件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，试玩游戏挂件不显示！");
      }
    } else if (c.default.IsNativeAndroid) {
      if (this.getConfigIntValue("icon_jump") > 0) {
        return true;
      }
      U.default.showLog("icon_jump参数为false，更多游戏挂件不显示！");
    } else if (c.default.IsDouyin) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (exports.utils.Tool_Douyin && exports.utils.Tool_Douyin.isShowMoreGamesModal() && this.getConfigIntValue("icon_jump") > 0) {
          return true;
        }
        U.default.showLog("icon_jump参数为false，更多游戏挂件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，试玩游戏挂件不显示！");
      }
    } else if (c.default.IsQQ) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigIntValue("icon_jump") > 0) {
          return true;
        }
        U.default.showLog("icon_jump参数为false，更多游戏挂件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，试玩游戏挂件不显示！");
      }
    } else if (c.default.IsNativeIOS) {
      if (this.getConfigIntValue("icon_jump") > 0) {
        return true;
      }
      U.default.showLog("icon_jump参数为false，更多游戏挂件不显示！");
    }
    return false;
  };
  e.prototype.showTryGamesWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (exports.utils.isShowTryGamesWidget()) {
      if (t.location && this.getConfigByKey("try_game_widget_locations").indexOf(t.location) < 0) {
        U.default.showLog("当前位置服务器未配置显示试玩挂件！");
        if (this._tryGamesWidget && cc.isValid(this._tryGamesWidget)) {
          this._tryGamesWidget.destroy();
        }
        return null;
      }
      if (this.config.otherconfig.tryGamesWidget) {
        var e = cc.instantiate(this.config.otherconfig.tryGamesWidget);
        if (e) {
          if (this._tryGamesWidget && cc.isValid(this._tryGamesWidget)) {
            this._tryGamesWidget.destroy();
          }
          this._tryGamesWidget = e;
          this._tryGamesWidget.zIndex = 9999;
          var o = e.getComponent(cc.Widget);
          if (t) {
            if (t.group) {
              e.group = t.group;
            }
            if (t.scale != null) {
              e.scale = t.scale;
            }
            if (t.top != null) {
              o.isAlignTop = true;
              o.isAlignBottom = false;
              o.top = t.top;
            } else if (t.bottom != null) {
              o.isAlignTop = false;
              o.isAlignBottom = true;
              o.bottom = t.bottom;
            }
            if (t.left != null) {
              o.isAlignLeft = true;
              o.isAlignRight = false;
              o.left = t.left;
            } else if (t.right != null) {
              o.isAlignLeft = false;
              o.isAlignRight = true;
              o.right = t.right;
            }
            if (t.parent != null) {
              e.parent = t.parent;
            }
          }
          o.updateAlignment();
          return e;
        }
      } else {
        U.default.showLog("warn:未找到预制体 TryGamesWidget, 请查看CommonUtils组件上是否赋值 !");
      }
    } else {
      U.default.showLog("warn:不支持跳转组件");
    }
    return null;
  };
  e.prototype.hideTryGamesWidget = function () {
    if (this._tryGamesWidget && cc.isValid(this._tryGamesWidget)) {
      this._tryGamesWidget.destroy();
    }
  };
  e.prototype.isShowMoreGamesWidget = function () {
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return false;
    }
    if (this.Tool_Broswer) {
      return true;
    }
    if (c.default.IsWechat) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigBoolValue("is_more_game")) {
          return true;
        }
        U.default.showLog("warn:配置中没有is_more_game参数，更多游戏侧边栏组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，更多游戏侧边栏组件不显示！");
      }
    } else if (c.default.IsOPPO) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigBoolValue("is_more_game")) {
          return !(this.getConfigBoolValue("show_oppo_rec") && !exports.utils.oppoTool.canShowRecommend() && (U.default.showLog("warn:当前平台不支持官方互推，更多游戏侧边栏组件不显示！"), 1));
        }
        U.default.showLog("warn:配置中没有is_more_game参数，更多游戏侧边栏组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，更多游戏侧边栏组件不显示！");
      }
    } else if (c.default.IsDouyin) {
      if (c.default.IsAndroid && exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigBoolValue("is_more_game")) {
          return true;
        }
        U.default.showLog("warn:配置中没有is_more_game参数，更多游戏侧边栏组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，更多游戏侧边栏组件不显示！");
      }
    } else if (c.default.IsBaidu) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigBoolValue("is_more_game")) {
          return true;
        }
        U.default.showLog("warn:配置中没有is_more_game参数，更多游戏侧边栏组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，更多游戏侧边栏组件不显示！");
      }
    } else if (c.default.IsQQ) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigBoolValue("is_more_game")) {
          return true;
        }
        U.default.showLog("warn:配置中没有is_more_game参数，更多游戏侧边栏组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，更多游戏侧边栏组件不显示！");
      }
    } else {
      if (c.default.Is4399) {
        return true;
      }
      if (c.default.IsNativeAndroid) {
        if (this.getConfigBoolValue("is_more_game")) {
          return true;
        }
        U.default.showLog("warn:配置中没有is_more_game参数，更多游戏侧边栏组件不显示！");
      } else if (c.default.IsNativeIOS) {
        if (this.getConfigBoolValue("is_more_game")) {
          return true;
        }
        U.default.showLog("warn:配置中没有is_more_game参数，更多游戏侧边栏组件不显示！");
      } else if (c.default.IsVIVO) {
        if (this.getConfigBoolValue("is_more_game")) {
          return true;
        }
        U.default.showLog("warn:配置中没有is_more_game参数，更多游戏侧边栏组件不显示！");
      }
    }
    return false;
  };
  e.prototype.showMoreGamesWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (t.location && this.getConfigByKey("more_game_widget_locations").indexOf(t.location) < 0) {
      U.default.showLog("当前位置服务器未配置显示更多游戏挂件！");
      if (this._moreGamesSidePanel && cc.isValid(this._moreGamesSidePanel)) {
        this._moreGamesSidePanel.destroy();
      }
      return null;
    }
    if (c.default.IsDouyin) {
      if (exports.utils.Tool_Douyin) {
        if (!exports.utils.isShowMoreGamesWidget()) {
          U.default.showLog("当前平台版本不支持交叉推广, 更多游戏按钮不显示!");
          return null;
        }
        if (!exports.utils.Tool_Douyin.isShowMoreGamesModal()) {
          var e = exports.utils.Tool_Douyin.showMoreGamesButton(t);
          if (e) {
            if (this._moreGamesSidePanel) {
              this._moreGamesSidePanel.destroy();
            }
            this._moreGamesSidePanel = e;
            if (t) {
              if (t.group) {
                e.group = t.group;
              }
              if (t.parent != null) {
                e.parent = t.parent;
              }
            }
            return this._moreGamesSidePanel;
          } else {
            return null;
          }
        }
        var o;
        if (this.config.otherconfig.moreGamesWidget) {
          if (o = cc.instantiate(this.config.otherconfig.moreGamesWidget)) {
            if (this._moreGamesSidePanel && cc.isValid(this._moreGamesSidePanel)) {
              this._moreGamesSidePanel.destroy();
            }
            this._moreGamesSidePanel = o;
            this._moreGamesSidePanel.zIndex = 9999;
            var n = o.getComponent(cc.Widget);
            if (t) {
              if (t.group) {
                o.group = t.group;
              }
              if (t.scale != null) {
                o.scale = t.scale;
              }
              if (t.top != null) {
                n.isAlignTop = true;
                n.isAlignBottom = false;
                n.top = t.top;
              } else if (t.bottom != null) {
                n.isAlignTop = false;
                n.isAlignBottom = true;
                n.bottom = t.bottom;
              }
              if (t.left != null) {
                n.isAlignLeft = true;
                n.isAlignRight = false;
                n.left = t.left;
              } else if (t.right != null) {
                n.isAlignLeft = false;
                n.isAlignRight = true;
                n.right = t.right;
              }
              if (t.parent != null) {
                o.parent = t.parent;
              }
            }
            n.updateAlignment();
            return o;
          }
        } else {
          U.default.showLog("warn:未找到预制体 MoreGamesWidget, 请查看CommonUtils组件上是否赋值！");
        }
      }
    } else if (exports.utils.isShowMoreGamesWidget()) {
      if (this.config.otherconfig.moreGamesWidget) {
        if (o = cc.instantiate(this.config.otherconfig.moreGamesWidget)) {
          if (this._moreGamesSidePanel && cc.isValid(this._moreGamesSidePanel)) {
            this._moreGamesSidePanel.destroy();
          }
          this._moreGamesSidePanel = o;
          this._moreGamesSidePanel.zIndex = 9999;
          n = o.getComponent(cc.Widget);
          if (t) {
            if (t.group) {
              o.group = t.group;
            }
            if (t.scale != null) {
              o.scale = t.scale;
            }
            if (t.top != null) {
              n.isAlignTop = true;
              n.isAlignBottom = false;
              n.top = t.top;
            } else if (t.bottom != null) {
              n.isAlignTop = false;
              n.isAlignBottom = true;
              n.bottom = t.bottom;
            }
            if (t.left != null) {
              n.isAlignLeft = true;
              n.isAlignRight = false;
              n.left = t.left;
            } else if (t.right != null) {
              n.isAlignLeft = false;
              n.isAlignRight = true;
              n.right = t.right;
            }
            if (t.parent != null) {
              o.parent = t.parent;
            }
          }
          n.updateAlignment();
          return o;
        }
      } else {
        U.default.showLog("warn:未找到预制体 MoreGamesWidget, 请查看CommonUtils组件上是否赋值！");
      }
    } else {
      U.default.showLog("warn:不可显示更多游戏侧边栏");
    }
    return null;
  };
  e.prototype.hideMoreGamesWidget = function (t) {
    if (c.default.IsDouyin) {
      if (t && cc.isValid(t)) {
        t.destroy();
      }
      if (this._moreGamesSidePanel) {
        this._moreGamesSidePanel.destroy();
      }
    } else {
      if (t && cc.isValid(t)) {
        t.destroy();
      }
      if (this._moreGamesSidePanel && cc.isValid(this._moreGamesSidePanel)) {
        this._moreGamesSidePanel.destroy();
      }
    }
    if (c.default.IsVIVO && this.Tool_Vivo) {
      this.Tool_Vivo.hideGamePortal();
    }
  };
  e.prototype.showBaiduMoreGamesBtn = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    var e = false;
    if (c.default.IsBaidu) {
      if (exports.utils.Tool_Baidu && exports.utils.Tool_Baidu.canShowRecommendButton()) {
        e = true;
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，百度更多游戏侧边栏组件不显示！");
      }
    }
    if (c.default.IsBaidu && exports.utils.Tool_Baidu) {
      if (e) {
        var o = exports.utils.Tool_Baidu.showRecommendationButton(t);
        if (o) {
          if (this._moreGamesSidePanelBaidu) {
            this._moreGamesSidePanelBaidu.destroy();
          }
          this._moreGamesSidePanelBaidu = o;
          return this._moreGamesSidePanelBaidu;
        } else {
          return null;
        }
      }
      U.default.showLog("当前平台版本不支持交叉推广, 百度更多游戏按钮不显示!");
      return null;
    }
  };
  e.prototype.hideBaiduMoreGamesBtn = function (t) {
    if (c.default.IsBaidu && t && t != null) {
      t.destroy();
    }
  };
  e.prototype.isShowRecordWidget = function () {
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return false;
    }
    if (this.Tool_Broswer) {
      return true;
    }
    if (c.default.IsDouyin) {
      if (this.getConfigBoolValue("show_record")) {
        return true;
      }
      U.default.showLog("服务器配置不显示录屏按钮！");
    } else if (c.default.IsKwai) {
      if (exports.utils.kwaiTool && exports.utils.kwaiTool.checkCanShowRecored() && this.getConfigBoolValue("show_record")) {
        return true;
      }
      U.default.showLog("服务器配置不显示录屏按钮！");
    }
    return false;
  };
  e.prototype.hideRecordWidget = function () {
    if (this._recordWidget && cc.isValid(this._recordWidget)) {
      this._recordWidget.destroy();
    }
  };
  e.prototype.showRecordWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (!this.isShowRecordWidget()) {
      return null;
    }
    if (this.config.otherconfig.recordWidget) {
      var e = cc.instantiate(this.config.otherconfig.recordWidget);
      if (e) {
        if (this._recordWidget && cc.isValid(this._recordWidget)) {
          this._recordWidget.destroy();
        }
        this._recordWidget = e;
        this._recordWidget.zIndex = 9999;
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
          }
        }
        i.updateAlignment();
        return e;
      }
    } else {
      U.default.showLog("warn:未找到预制体 RecordWidget, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  e.prototype.isShowCreateShortcutWidget = function () {
    if (!this._isConfigInit) {
      U.default.showLog("warn:本地数据未初始化!");
      return false;
    }
    if (this.Tool_Broswer) {
      return true;
    }
    if (this.canCreateShortcut()) {
      if (this.getConfigBoolValue("is_desktop")) {
        return true;
      }
      U.default.showLog("配置数据中没有 is_desktop 字段， 创建快捷方式按钮不显示!");
    } else {
      U.default.showLog("当前平台版本不支持创建桌面快捷方式, 创建快捷方式按钮不显示！");
    }
    return false;
  };
  e.prototype.showCreateShortcutWidget = function (t, e) {
    if (t === undefined) {
      t = null;
    }
    if (e === undefined) {
      e = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (exports.utils.isShowCreateShortcutWidget()) {
      if (this.config.otherconfig.shortcutWidget) {
        var o = cc.instantiate(this.config.otherconfig.shortcutWidget);
        if (o) {
          if (this._shortcutWidget && cc.isValid(this._shortcutWidget)) {
            this._shortcutWidget.destroy();
          }
          this._shortcutWidget = o;
          this._shortcutWidget.zIndex = 9999;
          var n = o.getComponent(cc.Widget);
          var a = o.getComponent("YZ_ShortcutWidget");
          if (a) {
            a.Callback = t;
          }
          if (e) {
            if (e.group) {
              o.group = e.group;
            }
            if (e.scale != null) {
              o.scale = e.scale;
            }
            if (e.top != null) {
              n.isAlignTop = true;
              n.isAlignBottom = false;
              n.top = e.top;
            } else if (e.bottom != null) {
              n.isAlignTop = false;
              n.isAlignBottom = true;
              n.bottom = e.bottom;
            }
            if (e.left != null) {
              n.isAlignLeft = true;
              n.isAlignRight = false;
              n.left = e.left;
            } else if (e.right != null) {
              n.isAlignLeft = false;
              n.isAlignRight = true;
              n.right = e.right;
            }
            if (e.parent != null) {
              o.parent = e.parent;
            } else {
              cc.director.getScene().addChild(o, 1000);
            }
          }
          n.updateAlignment();
          return o;
        }
      } else {
        U.default.showLog("warn:未找到预制体 ShortcutWidge, 请查看CommonUtils组件上是否赋值！");
      }
    } else {
      U.default.showLog("warn:不显示创建桌面图标");
    }
    return null;
  };
  e.prototype.hideCreateShortcutWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (this._shortcutWidget && cc.isValid(this._shortcutWidget)) {
      this._shortcutWidget.destroy();
    }
  };
  e.prototype.registerEvent = function (t, e, i) {
    if (t) {
      if (e) {
        if (i) {
          cc.game.on(t, e, i);
        } else {
          U.default.showLog("warn:[Utils.registerEvent] param target is null!");
        }
      } else {
        U.default.showLog("warn:[Utils.registerEvent] param callback is null!");
      }
    } else {
      U.default.showLog("warn:[Utils.registerEvent] param eventName is null!");
    }
  };
  e.prototype.unregisterEvent = function (t) {
    cc.game.off(t);
  };
  e.prototype.emitCommonEvent = function (t) {
    cc.game.emit(t);
  };
  e.prototype.isShowNativeTryGamesWidget = function () {
    if (this._isConfigInit) {
      return !!this.Tool_Broswer || this.getConfigIntValue("native_icon_refresh_time") > 0 || (U.default.showLog("warn:配置中没有native_icon_refresh_time参数，原生试玩游戏挂件不显示！"), false);
    } else {
      U.default.showLog("warn:组件配置未初始化!");
      return false;
    }
  };
  e.prototype.canShowCrossWidget6 = function () {
    if (!this._isConfigInit) {
      U.default.showLog("组件配置未初始化!");
      return false;
    }
    if (this.Tool_Broswer) {
      return true;
    }
    if (c.default.IsWechat || c.default.IsOPPO || c.default.IsBaidu || c.default.IsNativeAndroid || c.default.IsNativeIOS) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigBoolValue("is_cross_game")) {
          return true;
        }
        U.default.showLog("warn:配置中没有is_cross_game参数，6元素交叉推广组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，6元素交叉推广组件不显示！");
      }
    } else if (c.default.IsDouyin) {
      if (exports.utils.isSupportnavigateToMiniGame() && exports.utils.Tool_Douyin.isShowMoreGamesModal()) {
        if (this.getConfigBoolValue("is_cross_game")) {
          return true;
        }
        U.default.showLog("warn:is_cross_game参数为false，6元素交叉推广组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，6元素交叉推广组件不显示！");
      }
    }
    return false;
  };
  e.prototype.showCrossWidget6 = function () {
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (this.canShowCrossWidget6()) {
      if (this.config.otherconfig.crossWidget6) {
        return cc.instantiate(this.config.otherconfig.crossWidget6);
      }
      U.default.showLog("warn:未找到预制体 CrossWidget6, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  e.prototype.showFavoriteGuide = function (t) {
    if (c.default.IsBaidu) {
      if (exports.utils._tool_Baidu.canShowFavoriteGuide()) {
        swan.showFavoriteGuide({
          type: t ? t.type : "tip",
          content: "一键添加到我的小程序",
          success: function (t) {
            U.default.showLog("添加成功：", t);
          },
          fail: function (t) {
            U.default.showLog("添加失败：", t);
          }
        });
        U.default.showLog("显示我的小程序引导成功！");
      } else {
        U.default.showLog("当前平台不支持显示添加我的小程序引导");
      }
    }
  };
  e.prototype.checkAutoSign = function () {
    return this.getConfigBoolValue("auto_sign");
  };
  Object.defineProperty(e.prototype, "ServerConfig", {
    get: function () {
      return this._serverConfig;
    },
    set: function (t) {
      this._serverConfig = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "cur_tool", {
    get: function () {
      if (this._cur_tool) {
        return this._cur_tool;
      } else {
        if (c.default.IsWechat) {
          this._cur_tool = exports.utils.wechatTool;
        } else if (c.default.IsOPPO) {
          this._cur_tool = exports.utils.oppoTool;
        } else if (c.default.IsVIVO) {
          this._cur_tool = exports.utils.Tool_Vivo;
        } else if (c.default.IsQQ) {
          this._cur_tool = exports.utils.Tool_QQ;
        } else if (c.default.IsDouyin) {
          this._cur_tool = exports.utils.Tool_Douyin;
        } else if (c.default.IsBaidu) {
          this._cur_tool = exports.utils.Tool_Baidu;
        } else if (c.default.IsQTT) {
          this._cur_tool = exports.utils.Tool_QTT;
        } else if (c.default.IsXiaoMi) {
          this._cur_tool = exports.utils.Tool_XiaoMi;
        } else if (c.default.ISUC) {
          this._cur_tool = exports.utils.Tool_UC;
        } else if (c.default.ISCocos) {
          this._cur_tool = exports.utils.Tool_Cocosplay;
        } else if (c.default.IsNativeAndroid) {
          this._cur_tool = exports.utils.Tool_Native;
        } else if (c.default.Is4399) {
          this._cur_tool = exports.utils.Tool_4399;
        } else if (c.default.IsKwai) {
          this._cur_tool = exports.utils._tool_Kwai;
        } else if (c.default.IsNativeIOS) {
          this._cur_tool = exports.utils.Tool_IOS;
        } else if (c.default.IsWiFi) {
          this._cur_tool = exports.utils._tool_Wifi;
        } else if (c.default.IsHago) {
          this._cur_tool = exports.utils._tool_Hago;
        } else if (c.default.IsHuaWei) {
          this._cur_tool = exports.utils.Tool_Huawei;
        } else if (c.default.IsFaceBook) {
          this._cur_tool = exports.utils.Tool_Facebook;
        } else if (c.default.IsGoogleWeb) {
          this._cur_tool = exports.utils.Tool_Facebook;
        } else if (c.default.IsAlipay) {
          this._cur_tool = exports.utils.Tool_Alipay;
        } else if (c.default.IsChuanYinWeb) {
          this._cur_tool = exports.utils.Tool_ChuanYinWeb;
        } else if (c.default.IsGameBridgeWeb) {
          this._cur_tool = exports.utils.Tool_GameBridge;
        } else {
          this._cur_tool = exports.utils._tool_Broswer;
        }
        return this._cur_tool;
      }
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.showLog = function (t) {
    if (t === undefined) {
      t = "";
    }
    for (var e = [], i = 1; i < arguments.length; i++) {
      e[i - 1] = arguments[i];
    }
    U.default.showLog(t, e);
  };
  e.prototype.getTimeLocaleString = function () {
    var t = new Date();
    var e = t.getFullYear();
    var i = t.getMonth() + 1;
    var o = t.getDate();
    var n = t.getHours();
    var a = t.getMinutes();
    var s = t.getSeconds();
    return e + "年" + i + "月" + o + "日\t" + n + ":" + a + ":" + (s < 10 ? "0" + s : s);
  };
  e.prototype.vibrate = function (t) {
    if (t === undefined) {
      t = p.VibrateType.Short;
    }
    if (c.default.IsWechat) {
      if (t == p.VibrateType.Short) {
        wx.vibrateShort({
          success: function () {},
          fail: function () {}
        });
      } else {
        wx.vibrateLong({
          success: function () {},
          fail: function () {}
        });
      }
    } else if (c.default.IsOPPO) {
      if (t == p.VibrateType.Short) {
        qg.vibrateShort({
          success: function () {},
          fail: function () {}
        });
      } else {
        qg.vibrateLong({
          success: function () {},
          fail: function () {}
        });
      }
    } else if (c.default.IsVIVO) {
      if (t == p.VibrateType.Short) {
        qg.vibrateShort();
      } else {
        qg.vibrateLong();
      }
    } else if (c.default.IsQQ) {
      if (t == p.VibrateType.Short) {
        qq.vibrateShort({
          success: function () {},
          fail: function () {}
        });
      } else {
        qq.vibrateLong({
          success: function () {},
          fail: function () {}
        });
      }
    } else if (c.default.IsDouyin) {
      if (t == p.VibrateType.Short) {
        tt.vibrateShort({
          success: function () {},
          fail: function () {}
        });
      } else {
        tt.vibrateLong({
          success: function () {},
          fail: function () {}
        });
      }
    } else if (c.default.IsBaidu) {
      if (t == p.VibrateType.Short) {
        swan.vibrateShort({
          success: function () {},
          fail: function () {}
        });
      } else {
        swan.vibrateLong({
          success: function () {},
          fail: function () {}
        });
      }
    } else if (c.default.IsWiFi) {
      if (t == p.VibrateType.Short) {
        wuji.vibrateShort({
          success: function () {},
          fail: function () {}
        });
      } else {
        wuji.vibrateLong({
          success: function () {},
          fail: function () {}
        });
      }
    } else if (c.default.IsAlipay) {
      if (t == p.VibrateType.Short) {
        my.vibrateShort({
          success: function () {}
        });
      } else {
        my.vibrateLong({
          success: function () {}
        });
      }
    } else if (c.default.IsNativeAndroid) {
      if (t == p.VibrateType.Short) {
        jsb.reflection.callStaticMethod(exports.utils.Tool_Native.jniClassName, "vibrateShort", "()V");
      } else {
        jsb.reflection.callStaticMethod(exports.utils.Tool_Native.jniClassName, "vibrateLong", "()V");
      }
    }
  };
  e.prototype.StartGame = function (t, e) {
    this.currentLevel = parseInt(t);
    x.default.EventLevel(t, p.LevelStatus.GameStart, e);
    if (c.default.IsDouyin || c.default.IsKwai) {
      this.AutoStartRecord(t);
    }
  };
  e.prototype.GameWin = function (t, e, o) {
    if (o === undefined) {
      o = true;
    }
    x.default.EventLevel(t, p.LevelStatus.GameWin, e);
    if (c.default.IsKwai) {
      exports.utils.kwaiTool.isClickEnd = false;
    }
    this.recordEnd();
    return this.AutoShowStatement(t, true, o);
  };
  e.prototype.GameFail = function (t, e, i) {
    if (i === undefined) {
      i = true;
    }
    x.default.EventLevel(t, p.LevelStatus.GameFail, e);
    this.recordEnd();
    return this.AutoShowStatement(t, false, i);
  };
  e.prototype.GameSkip = function (t) {
    x.default.EventLevel(t, p.LevelStatus.GameSkip);
  };
  e.prototype.SendEvent = function (t) {
    x.default.EventWithName(t);
  };
  e.prototype.umaEvent = function () {
    U.default.showLog("--------友盟事件上报已废弃！--------");
  };
  e.prototype.reportOverPageTouchEvent = function (t) {
    var e = this;
    U.default.showLog("reportOverPageTouchEvent >>>>>>>");
    this.overPageInsertAdIsTouch = false;
    this.overPageShowTime = new Date().getTime();
    var o = new cc.Node();
    o.width = 2 * t.width;
    o.height = 2 * t.height;
    o.on(cc.Node.EventType.TOUCH_START, function () {
      var t = (new Date().getTime() - e.overPageShowTime) / 1000;
      var n = {};
      n.data = t;
      exports.utils.SendEventNew("结算页面点击时间", "overPageTouch", JSON.stringify(n));
      o.destroy();
      o.removeFromParent();
    }, t);
    o._touchListener.swallowTouches = false;
    t.addChild(o, cc.macro.MAX_ZINDEX);
  };
  e.prototype.SendEventNew = function (t, e, o, n) {
    if (e === undefined) {
      e = "default";
    }
    if (n === undefined) {
      n = true;
    }
    U.default.showLog("自定义事件上报:" + t + "，" + e + "," + o);
    if (exports.utils.cur_tool && exports.utils.cur_tool.SendEventNew) {
      exports.utils.cur_tool.SendEventNew(t, e, o, n);
    }
  };
  e.UseTool = function (t, e, i) {
    m.default.UseTool(t, e, i);
  };
  e.prototype.checkResultShow = function (t) {
    var e = exports.utils.currentLevel;
    var o = exports.utils.isSuccess;
    var n = exports.utils.ServerConfig;
    if (!n) {
      U.default.showLog("warn:服务器配置不存在,只显示结算广告");
      return t == 3;
    }
    if (c.default.IsDouyin && exports.utils.checkConfigHasKey("auto_record_share_count")) {
      var a = exports.utils.getConfigIntValue("auto_record_share_count");
      if (a != 0 && exports.utils.recored_share_count >= a) {
        U.default.showLog("服务器配置分享次数：" + a + " ,已到上限");
      } else {
        var s = exports.utils.getConfigStringValue("auto_record_interval");
        var r = false;
        if (e > 0 && s && (-1 == s.indexOf(",") ? e % Number(s) == 0 && (r = true) : (U.default.showLog("指定关卡" + n.auto_record_interval + "分享录屏，当前关卡为：" + e), s.split(",").forEach(function (t) {
          if (e == Number(t)) {
            r = true;
          }
        })), r)) {
          if (n.auto_record_share_type == "all") {
            return t == 1;
          }
          if (n.auto_record_share_type == "success" && exports.utils.isSuccess == 1) {
            return t == 1;
          }
          if (n.auto_record_share_type == "fail" && exports.utils.isSuccess == 0) {
            return t == 1;
          }
        }
      }
    }
    U.default.showLog("不能自动分享录屏 分享录屏间隔为：" + n.auto_record_interval + "  分享类型为：" + n.auto_record_share_type);
    if (n.auto_video_interval && n.auto_video_interval != 0) {
      var l = n.auto_video_interval;
      var d = n.auto_video_show_type;
      if (e % l == 0) {
        if (d == "all") {
          return t == 2;
        }
        if (d == "success" && o == 1) {
          return t == 2;
        }
        if (d == "fail" && o == 0) {
          return t == 2;
        }
      }
    }
    U.default.showLog("不能自动弹视频弹视频间隔为：" + n.auto_video_interval + " 弹视频类型为：" + n.auto_video_show_type);
    if (n.auto_rec_insert_interval && n.auto_rec_insert_interval != 0 && (l = n.auto_rec_insert_interval, d = n.auto_rec_insert_type, e % l == 0)) {
      if (d == "all") {
        return t == 4;
      }
      if (d == "success" && o == 1) {
        return t == 4;
      }
      if (d == "fail" && o == 0) {
        return t == 4;
      }
    }
    U.default.showLog("不能自动弹互推插屏间隔为：" + n.auto_rec_insert_interval + " 弹视频类型为：" + n.auto_rec_insert_type);
    return t == 3;
  };
  e.prototype.AutoShowStatement = function (t, e, o) {
    exports.utils.isSuccess = e;
    var n = {
      type: -1,
      node: null
    };
    if (!o) {
      U.default.showLog("isShowAd为false，只上报不显示广告");
      return n;
    }
    var a = false;
    if (this.checkResultShow(2)) {
      if (!this.getConfigBoolValue("result_auto_show_video")) {
        return;
      }
      if (c.default.IsDouyin || c.default.IsQQ || c.default.IsWiFi || c.default.IsBaidu || c.default.IsKwai || c.default.IsHago || c.default.IsNativeAndroid || c.default.IsOPPO) {
        U.default.showLog("自动播放视频！");
        exports.utils.adManager.ShowVideo(function () {});
        a = true;
      } else if (c.default.IsNativeAndroid || c.default.IsNativeIOS) {
        if (this.getConfigByKey("auto_video_type") == "reward_video") {
          exports.utils.adManager.ShowVideo(function () {});
        } else {
          exports.utils.adManager.showFullScreenVideo();
        }
        a = true;
      } else if (c.default.IsVIVO) {
        U.default.showLog("服务器配置当前显示强弹视频，但当前平台不支持。需修改服务器配置");
        exports.utils.adManager.showStatementAds();
      } else {
        a = true;
        exports.utils.adManager.ShowVideo(function () {});
      }
      if (a && (c.default.IsDouyin || c.default.IsQQ || c.default.IsNativeAndroid || c.default.IsNativeIOS || c.default.IsOPPO)) {
        U.default.showLog("当前强弹了视频，不显示插屏！");
      } else {
        n = exports.utils.adManager.showStatementAds();
      }
    }
    if (this.checkResultShow(3)) {
      n = exports.utils.adManager.showStatementAds();
    }
    if (c.default.IsDouyin || c.default.IsNativeIOS || c.default.IsBaidu || c.default.IsNativeAndroid) {
      n.type = 1;
      n.node = exports.utils.showCrossWidget6();
    }
    return n;
  };
  e.prototype.addRedBagCount = function (t) {
    this.yzRedBagInfo.freeRedBagCount++;
    if (t) {
      this.rewardCloseFunc = t;
    }
    this.showOpenRedBagPanel({
      showType: 3
    });
    U.default.showLog("获得一个现金红包");
  };
  e.prototype.AutoStartRecord = function () {
    if (this.getConfigByKey("auto_record_interval") > 0) {
      exports.utils.recordStart();
    } else {
      U.default.showLog("warn:服务器配置不存在auto_record_interva");
    }
  };
  e.prototype.showShareRecordPanel = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (this.config.otherconfig.shareRecordPanel) {
      var e = cc.instantiate(this.config.otherconfig.shareRecordPanel);
      if (e) {
        if (this.shareRecordPanel && cc.isValid(this.shareRecordPanel)) {
          this.shareRecordPanel.destroy();
        }
        this.shareRecordPanel = e;
        this.shareRecordPanel.zIndex = 9999;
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
            cc.director.getScene().addChild(this.shareRecordPanel, 1000);
          }
        } else {
          cc.director.getScene().addChild(this.shareRecordPanel, 1000);
        }
        i.updateAlignment();
        return e;
      }
    } else {
      U.default.showLog("未找到预制体 ShareRecordPanel, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  Object.defineProperty(e.prototype, "otherConfig", {
    get: function () {
      if (!this._other_config) {
        this._other_config = this.config.otherconfig.localConfig.json.other;
      }
      return this._other_config;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.isShowTrySkin = function (t) {
    var e = 5;
    if (exports.utils.ServerConfig && this.getConfigByKey("try_skin_level_count")) {
      e = this.getConfigByKey("try_skin_level_count");
    }
    return t % e == 0 && (this.checkConfigHasKey("try_skin_show_ad_interval") && t % this.getConfigIntValue("try_skin_show_ad_interval") == 0 && (U.default.showLog("服务器配置间隔" + this.getConfigIntValue("try_skin_show_ad_interval") + "关试用皮肤展示插屏！"), exports.utils.adManager.ShowInterstitial()), true);
  };
  e.prototype.showSkipBtn = function (t, e, i) {
    if (e === undefined) {
      e = false;
    }
    if (i === undefined) {
      i = p.BannerLocation.None;
    }
    if (t) {
      var o = c.default.IsNativeAndroid ? 3 : 0;
      if (this.getConfigByKey("skip_btn_show_delay")) {
        o = this.getConfigByKey("skip_btn_show_delay");
      }
      if (e && this.getConfigByKey("special_skip_btn_show_delay")) {
        o = this.getConfigByKey("special_skip_btn_show_delay");
      }
      if (c.default.IsTest) {
        this.ServerConfig.over_page_skip_btn_show_delay = 3;
      }
      if (i == p.BannerLocation.Over && this.getConfigByKey("over_page_skip_btn_show_delay")) {
        o = this.getConfigByKey("over_page_skip_btn_show_delay");
      }
      if (o > 0) {
        t.opacity = 0;
        t.active = false;
        this.scheduleOnce(function () {
          if (t && cc.isValid(t)) {
            t.active = true;
            t.runAction(cc.fadeIn(0.3));
          }
        }, o);
      } else if (!t.active) {
        t.active = true;
      }
    }
  };
  e.prototype.delayShowNode = function (t) {
    if (t) {
      t.opacity = 0;
      t.active = true;
      var e = 0;
      if (this.getConfigByKey("next_btn_show_delay")) {
        e = this.getConfigByKey("next_btn_show_delay");
      }
      this.scheduleOnce(function () {
        if (t && cc.isValid(t)) {
          t.runAction(cc.fadeIn(0.3));
        }
      }, e);
    }
  };
  e.prototype.isBoxAutoSelectToggle = function () {
    var t = 0;
    var e = exports.utils.currentLevel;
    if (this.getConfigByKey("box_auto_select_level")) {
      t = Number(this.getConfigByKey("box_auto_select_level"));
    } else {
      U.default.showLog("服务器配置不存在，不自动勾选");
    }
    return t != 0 && e % t == 0;
  };
  e.prototype.isResultAutoSelectToggle = function () {
    var t = 0;
    var e = exports.utils.currentLevel;
    if (this.getConfigByKey("result_auto_select_level")) {
      t = Number(this.getConfigByKey("result_auto_select_level"));
    } else {
      U.default.showLog("服务器配置不存在，不自动勾选");
    }
    return t != 0 && e % t == 0;
  };
  e.prototype.isTrySkinAutoSelectToggle = function () {
    var t = 0;
    var e = exports.utils.currentLevel;
    if (this.getConfigByKey("skin_auto_select_level")) {
      t = Number(this.getConfigByKey("skin_auto_select_level"));
    } else {
      U.default.showLog("服务器配置不存在，不自动勾选");
    }
    return t != 0 && e % t == 0;
  };
  Object.defineProperty(e.prototype, "gameVersion", {
    get: function () {
      if (this.cur_tool && this.cur_tool.gameVersion) {
        return this.cur_tool.gameVersion();
      } else {
        return "-1";
      }
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.controView = function (t) {
    var e;
    var o;
    var n = {
      isSelect: true,
      msg: "观看视频获得奖励",
      btnType: true,
      is_open: false
    };
    if (!exports.utils.ServerConfig) {
      U.default.showLog("服务器配置不存在");
      return n;
    }
    if (!this.getConfigBoolValue("open_check_btn")) {
      U.default.showLog("服务器配置不开启勾选！");
      return n;
    }
    n.is_open = true;
    switch (t) {
      case p.ViewLocation.sign:
        o = this.getConfigByKey("sign_auto_select_level") ? this.getConfigByKey("sign_auto_select_level") : 0;
        e = !this.getConfigBoolValue("ad_tip_sign_random") || Math.random() >= 0.5;
        n.msg = e ? "查看视频获得双倍奖励" : "不需要视频奖励";
        break;
      case p.ViewLocation.trySkin:
        o = this.getConfigByKey("tryskin_auto_select_level") ? this.getConfigByKey("tryskin_auto_select_level") : 0;
        e = !this.getConfigBoolValue("ad_tip_tryskin_random") || Math.random() >= 0.5;
        n.msg = e ? "查看视频试用皮肤" : "不需要视频试用皮肤";
        break;
      case p.ViewLocation.box:
        o = this.getConfigByKey("box_auto_select_level") ? this.getConfigByKey("box_auto_select_level") : 0;
        e = !this.getConfigBoolValue("ad_tip_box_random") || Math.random() >= 0.5;
        n.msg = e ? "查看视频获得五倍奖励" : "不需要视频奖励";
        break;
      case p.ViewLocation.successBox:
        o = this.getConfigByKey("success_box_auto_select_level") ? this.getConfigByKey("success_box_auto_select_level") : 0;
        break;
      case p.ViewLocation.failBox:
        o = this.getConfigByKey("fail_box_auto_select_level") ? this.getConfigByKey("fail_box_auto_select_level") : 0;
        break;
      case p.ViewLocation.winPanel:
        o = this.getConfigByKey("win_panel_auto_select_level") ? this.getConfigByKey("win_panel_auto_select_level") : 0;
        break;
      case p.ViewLocation.turntable:
        o = this.getConfigByKey("turntable_auto_select_level") ? this.getConfigByKey("turntable_auto_select_level") : 0;
    }
    if (o == 0) {
      n.isSelect = false;
    } else if (o == 1) {
      n.isSelect = true;
    } else if (o == 2) {
      n.isSelect = Math.random() >= 0.5;
    }
    n.btnType = e == n.isSelect;
    return n;
  };
  e.prototype.canShowNextVideo = function (t) {
    if (exports.utils.ServerConfig && this.getConfigByKey("next_auto_video_interval")) {
      var e = Number(this.getConfigByKey("next_auto_video_interval"));
      if (e && e != 0) {
        if (t % e == 0) {
          if (c.default.IsDouyin) {
            if (this.getConfigByKey("version") != exports.utils.config.douyinconfig.version) {
              return true;
            }
          } else if (c.default.IsBaidu) {
            if (this.getConfigByKey("version") != exports.utils.config.baiduconfig.version) {
              return true;
            }
          } else {
            if (!c.default.ISUC) {
              return true;
            }
            if (this.getConfigByKey("version") != exports.utils.config.ucConfig.version) {
              return true;
            }
          }
        } else if (c.default.Is4399 && (e = 3) != 0 && t % e == 0) {
          return this.true;
        }
      }
    }
    return false;
  };
  e.prototype.canShowRedBag = function () {
    if (this._isConfigInit) {
      return !!this.Tool_Broswer || !(!this.yzRedBagInfo || !this.getConfigBoolValue("show_red_bag")) || (U.default.showLog("服务器配置不显示红包组件！"), false);
    } else {
      U.default.showLog("warn:组件配置未初始化!");
      return false;
    }
  };
  e.prototype.hideWithdrawalWidget = function () {
    if (this._withdrawalWidget && cc.isValid(this._withdrawalWidget)) {
      this._withdrawalWidget.destroy();
    }
  };
  e.prototype.showWithdrawalWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (!this.canShowRedBag()) {
      return null;
    }
    if (this.config.otherconfig.withdrawalWidget) {
      var e = cc.instantiate(this.config.otherconfig.withdrawalWidget);
      if (e) {
        if (this._withdrawalWidget && cc.isValid(this._withdrawalWidget)) {
          this._withdrawalWidget.destroy();
        }
        this._withdrawalWidget = e;
        this._withdrawalWidget.zIndex = 9999;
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
          }
        }
        i.updateAlignment();
        return e;
      }
    } else {
      U.default.showLog("warn:未找到预制体 WithdrawalWidget, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  e.prototype.hideRedBagProgressWidget = function () {
    if (this._redBagProgressWidget && cc.isValid(this._redBagProgressWidget)) {
      this._redBagProgressWidget.destroy();
    }
  };
  e.prototype.showRedBagProgressWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (!this.canShowRedBag()) {
      return null;
    }
    if (this.config.otherconfig.redBagProgressWidget) {
      var e = cc.instantiate(this.config.otherconfig.redBagProgressWidget);
      if (e) {
        if (this._redBagProgressWidget && cc.isValid(this._redBagProgressWidget)) {
          this._redBagProgressWidget.destroy();
        }
        this._redBagProgressWidget = e;
        this._redBagProgressWidget.zIndex = 9999;
        var i = e.getComponent(cc.Widget);
        if (t) {
          if (t.location) {
            e.getComponent(P.default).init(t);
          }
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
          }
        }
        i.updateAlignment();
        return e;
      }
    } else {
      U.default.showLog("warn:未找到预制体 RedBagProgressWidget, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  e.prototype.showWithdrawalPanel = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (!this.canShowRedBag()) {
      return null;
    }
    if (this.config.otherconfig.withdrawalPanel) {
      var e = cc.instantiate(this.config.otherconfig.withdrawalPanel);
      if (e) {
        if (this._withdrawalPanel && cc.isValid(this._withdrawalPanel)) {
          this._withdrawalPanel.destroy();
        }
        this._withdrawalPanel = e;
        cc.director.getScene().addChild(this._withdrawalPanel, 9999);
      } else {
        U.default.showLog("warn:未找到预制体 WithdrawalPanel, 请查看CommonUtils组件上是否赋值！");
      }
      return null;
    }
  };
  e.prototype.showOpenRedBagPanel = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (t && t.closeCallFunc) {
      this.rewardCloseFunc = t.closeCallFunc;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      if (this.rewardCloseFunc) {
        this.rewardCloseFunc();
      }
      return null;
    }
    if (!this.canShowRedBag()) {
      if (this.rewardCloseFunc) {
        this.rewardCloseFunc();
      }
      return null;
    }
    if (t && t.location && t.location === p.BannerLocation.Home) {
      if (this.yzRedBagInfo.progress < this.yzRedBagInfo.totalProgress && !this.yzRedBagInfo.isFreeRedBag) {
        U.default.showLog("当前红包进度不满足条件且没有免费红包领取，首页不显示拆红包窗口");
        if (this.rewardCloseFunc) {
          this.rewardCloseFunc();
        }
        return null;
      }
      if (!this.yzRedBagInfo.isFreeRedBag) {
        t.showType = 2;
      }
    }
    if (this.config.otherconfig.openRedBagPanel) {
      var e = cc.instantiate(this.config.otherconfig.openRedBagPanel);
      if (e) {
        if (this._openRedBagPanel && cc.isValid(this._openRedBagPanel)) {
          this._openRedBagPanel.destroy();
        }
        this._openRedBagPanel = e;
        if (t && t.showType) {
          this._openRedBagPanel.getComponent(N.default).initData(t.showType);
        }
        cc.director.getScene().addChild(e, 9999);
      } else {
        U.default.showLog("warn:未找到预制体 OpenRedBagPanel, 请查看CommonUtils组件上是否赋值！");
      }
      return null;
    }
  };
  e.prototype.showRewardRedBagPanel = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (!this.canShowRedBag()) {
      return null;
    }
    this._rewardRedBagPanelShowCount++;
    if (this._rewardRedBagPanelShowCount % 3 == 0) {
      if (this.config.otherconfig.rewardRedBagPanel) {
        var e = cc.instantiate(this.config.otherconfig.rewardRedBagPanel);
        if (e) {
          if (this._rewardRedBagPanel && cc.isValid(this._rewardRedBagPanel)) {
            this._rewardRedBagPanel.destroy();
          }
          this._rewardRedBagPanel = e;
          cc.director.getScene().addChild(this._rewardRedBagPanel, 9999);
        } else {
          U.default.showLog("warn:未找到预制体 OpenRedBagPanel, 请查看CommonUtils组件上是否赋值！");
        }
        return null;
      }
    } else {
      U.default.showLog("获得红包弹窗未达到服务器配置的间隔限制！");
    }
  };
  e.prototype.isVerticalRecommentPanel = function () {
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return false;
    }
    if (this.Tool_Broswer) {
      return true;
    }
    if (c.default.IsWechat) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigBoolValue("is_vertical_game")) {
          return true;
        }
        U.default.showLog("warn:is_vertical_game参数为false，更多游戏侧边栏组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，更多游戏侧边栏组件不显示！");
      }
    } else if (c.default.IsOPPO) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigBoolValue("is_vertical_game")) {
          return true;
        }
        U.default.showLog("warn:is_vertical_game参数为false，更多游戏侧边栏组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，更多游戏侧边栏组件不显示！");
      }
    } else if (c.default.IsDouyin) {
      if (c.default.IsAndroid && exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigBoolValue("is_vertical_game")) {
          return true;
        }
        U.default.showLog("warn:is_vertical_game参数为false，更多游戏侧边栏组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，更多游戏侧边栏组件不显示！");
      }
    } else if (c.default.IsBaidu) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigBoolValue("is_vertical_game")) {
          return true;
        }
        U.default.showLog("warn:is_vertical_game参数为false，更多游戏侧边栏组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，更多游戏侧边栏组件不显示！");
      }
    } else if (c.default.IsQQ) {
      if (exports.utils.isSupportnavigateToMiniGame()) {
        if (this.getConfigBoolValue("is_vertical_game")) {
          return true;
        }
        U.default.showLog("warn:is_vertical_game参数为false，更多游戏侧边栏组件不显示！");
      } else {
        U.default.showLog("warn:当前平台不支持游戏内跳转，更多游戏侧边栏组件不显示！");
      }
    } else {
      if (c.default.Is4399) {
        return true;
      }
      if (c.default.IsNativeAndroid) {
        if (this.getConfigBoolValue("is_vertical_game")) {
          return true;
        }
        U.default.showLog("warn:is_vertical_game参数为false，更多游戏侧边栏组件不显示！");
      } else if (c.default.IsNativeIOS) {
        if (this.getConfigBoolValue("is_vertical_game")) {
          return true;
        }
        U.default.showLog("warn:is_vertical_game参数为false，更多游戏侧边栏组件不显示！");
      }
    }
    return false;
  };
  e.prototype.showVerticalRecommentPanel = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:组件配置未初始化!");
      return null;
    }
    if (!this.isVerticalRecommentPanel()) {
      return null;
    }
    if (this.config.otherconfig.verticalRecommentPanel) {
      var e = cc.instantiate(this.config.otherconfig.verticalRecommentPanel);
      if (e) {
        e.zIndex = 9999;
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
          }
          if (t.position != null) {
            e.setPosition(O.default.position(t.position.x, t.position.y));
          }
        }
        i.updateAlignment();
        return e;
      }
    } else {
      U.default.showLog("warn:未找到预制体 verticalRecommentPanel, 请查看CommonUtils组件上是否赋值！");
    }
    return null;
  };
  e.prototype.isShowPrivacyWidget = function () {
    return !!this.Tool_Broswer || !!this.getConfigBoolValue("is_privacy") || (U.default.showLog("warn:配置中没有is_privacy参数，更用户协议挂件组件不显示！"), false);
  };
  e.prototype.showPrivacyWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (exports.utils.isShowPrivacyWidget()) {
      if (this.config.otherconfig.privacyWidget) {
        if (this._privacyWidget && cc.isValid(this._privacyWidget)) {
          this._privacyWidget.destroy();
        }
        var e = cc.instantiate(this.config.otherconfig.privacyWidget);
        this._privacyWidget = e;
        this._privacyWidget.zIndex = 9999;
        var o = e.getComponent(cc.Widget);
        if (t) {
          if (t.color) {
            e.children[0].color = t.color;
          }
          if (t.group) {
            e.group = t.group;
          }
          if (t.scale != null) {
            e.scale = t.scale;
          }
          if (t.top != null) {
            o.isAlignTop = true;
            o.isAlignBottom = false;
            o.top = t.top;
          } else if (t.bottom != null) {
            o.isAlignTop = false;
            o.isAlignBottom = true;
            o.bottom = t.bottom;
          }
          if (t.left != null) {
            o.isAlignLeft = true;
            o.isAlignRight = false;
            o.left = t.left;
          } else if (t.right != null) {
            o.isAlignLeft = false;
            o.isAlignRight = true;
            o.right = t.right;
          }
          if (t.parent != null) {
            e.parent = t.parent;
          }
        }
        o.updateAlignment();
        e.on(cc.Node.EventType.TOUCH_END, function () {
          if (c.default.IsNativeAndroid) {
            if (exports.utils.Tool_Native) {
              exports.utils.Tool_Native.showPrivacyAgreement();
            }
          } else {
            exports.utils.showPrivacyPanel({
              is_widget_click: true,
              group: e.group
            });
          }
        }, this);
        return e;
      }
      U.default.showLog("warn:隐私政策挂件预制体不存在！");
    } else {
      U.default.showLog("warn:不可显示更多游戏侧边栏");
    }
    return null;
  };
  e.prototype.hidePrivacyWidget = function () {
    if (this._privacyWidget && cc.isValid(this._privacyWidget)) {
      this._privacyWidget.destroy();
    }
  };
  e.prototype.isShowRemoveAdWidget = function () {
    var t = M.default.getItem(p.default.ST_REMOVE_AD, "");
    U.default.showLog("canShowAd:" + t + " #isRemoveAd=" + this.getConfigByKey("is_remove_ad"));
    if (this.Tool_Broswer) {
      return !t;
    } else {
      return !(!this.getConfigBoolValue("is_remove_ad") || t) || (U.default.showLog("warn:配置中没有is_remove_ad参数，移除广告组件不显示！"), false);
    }
  };
  e.prototype.showRemoveAdWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (exports.utils.isShowRemoveAdWidget()) {
      if (this.config.otherconfig.removeAdWidget) {
        if (this._removeAdWidget && cc.isValid(this._removeAdWidget)) {
          this._removeAdWidget.destroy();
        }
        var e = cc.instantiate(this.config.otherconfig.removeAdWidget);
        this._removeAdWidget = e;
        this._removeAdWidget.zIndex = 9999;
        var o = e.getComponent(cc.Widget);
        if (t) {
          if (t.color) {
            e.children[0].color = t.color;
          }
          if (t.group) {
            e.group = t.group;
          }
          if (t.scale != null) {
            e.scale = t.scale;
          }
          if (t.top != null) {
            o.isAlignTop = true;
            o.isAlignBottom = false;
            o.top = t.top;
          } else if (t.bottom != null) {
            o.isAlignTop = false;
            o.isAlignBottom = true;
            o.bottom = t.bottom;
          }
          if (t.left != null) {
            o.isAlignLeft = true;
            o.isAlignRight = false;
            o.left = t.left;
          } else if (t.right != null) {
            o.isAlignLeft = false;
            o.isAlignRight = true;
            o.right = t.right;
          }
          if (t.parent != null) {
            e.parent = t.parent;
          }
        }
        o.updateAlignment();
        return e;
      }
      U.default.showLog("warn:去除广告挂件预制体不存在！");
    } else {
      U.default.showLog("warn:不可显示去除广告挂件");
    }
    return null;
  };
  e.prototype.hideRemoveAdWidget = function () {
    if (this._privacyWidget && cc.isValid(this._privacyWidget)) {
      this._privacyWidget.destroy();
    }
  };
  e.prototype.isShowPrivacyPanel = function () {
    return !(!c.default.IsHuaWei && !c.default.IsXiaoMi && !this.getConfigBoolValue("is_privacy_panel") && (U.default.showLog("warn:is_privacy_panel参数为false，用户隐私政策弹窗组件不显示！"), 1));
  };
  e.prototype.showPrivacyPanel = function (t) {
    var e = this;
    if (t === undefined) {
      t = null;
    }
    U.default.showLog("showPrivacyPanel>>>");
    var o = function (i) {
      if (e.config.otherconfig.privacyPanel) {
        if (e._privacyPanel && cc.isValid(e._privacyPanel)) {
          e._privacyPanel.destroy();
        }
        var o = cc.instantiate(e.config.otherconfig.privacyPanel);
        o.getComponent(D.default).showDesc = i;
        e._privacyPanel = o;
        e._privacyPanel.zIndex = 9999;
        var n = o.getComponent(cc.Widget);
        var a = "深圳市优智信息技术有限公司";
        if (t && t.subject) {
          a = t.subject;
        }
        var s = cc.find("Panel/subject", o).getComponent(cc.Label).string;
        s = s.replace("subject", a);
        cc.find("Panel/subject", o).getComponent(cc.Label).string = s;
        if (t) {
          if (t.group) {
            o.group = t.group;
          }
          if (t.scale != null) {
            o.scale = t.scale;
          }
          if (t.top != null) {
            n.isAlignTop = true;
            n.isAlignBottom = false;
            n.top = t.top;
          } else if (t.bottom != null) {
            n.isAlignTop = false;
            n.isAlignBottom = true;
            n.bottom = t.bottom;
          }
          if (t.left != null) {
            n.isAlignLeft = true;
            n.isAlignRight = false;
            n.left = t.left;
          } else if (t.right != null) {
            n.isAlignLeft = false;
            n.isAlignRight = true;
            n.right = t.right;
          }
          if (t.parent != null) {
            o.parent = t.parent;
          } else {
            cc.find("Canvas").addChild(o, cc.macro.MAX_ZINDEX);
          }
        } else {
          cc.find("Canvas").addChild(o, cc.macro.MAX_ZINDEX);
        }
        n.updateAlignment();
      } else {
        U.default.showLog("warn:隐私政策弹窗预制体不存在！");
      }
    };
    if (t && t.is_widget_click) {
      o(true);
    } else {
      if (M.default.getItem(p.default.YZ_GAME_YSXY)) {
        exports.utils.emitPrivacyCloseEvent();
        return void U.default.showLog("已经同意过隐私协议，不显示隐私协议弹窗！");
      }
      exports.utils.registerServerDataLoadSuccessEvent(function () {
        o();
      }, this);
    }
  };
  e.prototype.showScaleAction = function (t, e, i, o, n) {
    if (e === undefined) {
      e = null;
    }
    if (i === undefined) {
      i = true;
    }
    if (o === undefined) {
      o = true;
    }
    if (n === undefined) {
      n = p.BannerLocation.None;
    }
    if (i) {
      if (!cc.isValid(e) || !cc.isValid(t)) {
        return;
      }
    } else if (!cc.isValid(t)) {
      return;
    }
    var a = t;
    if (this.getConfigBoolValue("change_btn_position") && i == 1) {
      var s = true;
      if (n == p.BannerLocation.Over) {
        if (!this.getConfigBoolValue("over_page_change_btn")) {
          s = false;
          U.default.showLog("结算页面按钮配置不切换位置！");
        }
      }
      if (s) {
        var r = Math.floor(2 * Math.random() + 1);
        var l = t.position;
        var c = e.position;
        if (r % 2 == 0) {
          e.position = l;
          t.position = c;
        } else {
          a = t;
          e.position = c;
          t.position = l;
        }
        a = e.position.y > t.position.y ? e : t;
      }
    }
    if (this.getConfigBoolValue("btn_show_scale")) {
      if (n == p.BannerLocation.Over && !this.getConfigBoolValue("over_page_scale_btn")) {
        return void U.default.showLog("结算页面按钮配置不缩放按钮！");
      }
      if (t) {
        t.stopAllActions();
        t.scale = 1;
      }
      if (e) {
        e.stopAllActions();
        e.scale = 1;
      }
      var d;
      var u = cc.sequence(cc.scaleTo(this.runTime, this.maxScale), cc.scaleTo(this.runTime, this.minScale));
      a.runAction(u.repeatForever());
      if (o) {
        if (t && (d = t.parent.getChildByName("hand"))) {
          d.destroy();
          d.removeFromParent();
        }
        if (e && (d = e.parent.getChildByName("hand"))) {
          d.destroy();
          d.removeFromParent();
        }
        if (this.config.otherconfig.handPrefab) {
          var h = cc.instantiate(this.config.otherconfig.handPrefab);
          h.x = a.x + a.width / 2;
          h.y = a.y - 135;
          a.parent.addChild(h, cc.macro.MAX_ZINDEX + 1, "hand");
        }
      }
    }
  };
  e.prototype.reportNativeAdClick = function () {
    if ((new Date().getTime() - this._lastReportAdTime) / 1000 > 3) {
      this._lastReportAdTime = new Date().getTime();
      cc.game.emit(p.default.YZ_NativeAdClick);
      this.showLog("上报原生广告点击！");
    } else {
      this.showLog("上报原生广告点击间隔时间小于3秒！");
    }
  };
  e.prototype.canShowOverPageAdBtn = function () {
    return this.getConfigBoolValue("show_over_page_ad_btn");
  };
  e.prototype.showRecBanner = function () {
    if (exports.utils.adManager.checkShowAdTime()) {
      if (this.cur_tool && this.cur_tool.showRecBanner) {
        this.cur_tool.showRecBanner();
      }
    } else {
      U.default.showLog("显示广告条时间未达限制！");
    }
  };
  e.prototype.showGamePortal = function () {
    if (exports.utils.adManager.checkShowAdTime()) {
      if (this.cur_tool && this.cur_tool.showGamePortal) {
        this.cur_tool.showGamePortal();
      }
    } else {
      U.default.showLog("显示广告条时间未达限制！");
    }
  };
  e.prototype.showVivoGamePortalWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (this._isConfigInit) {
      if (c.default.IsVIVO) {
        if (exports.utils.adManager.checkShowAdTime()) {
          if (this.getConfigBoolValue("vivo_game_protal")) {
            if (t && t.location && this.getConfigByKey("vivo_game_protal_locations").indexOf(t.location) < 0) {
              U.default.showLog("当前位置服务器未配置显示VIVO九宫格挂件！");
              return void (this.Tool_Vivo && this.Tool_Vivo.hideGamePortal());
            }
            if (this.Tool_Vivo) {
              this.Tool_Vivo.showGamePortal(t.top);
            }
          } else {
            U.default.showLog("服务器未配置显示VIVO九宫格挂件！");
          }
        } else {
          U.default.showLog("显示广告条时间未达限制！");
        }
      }
    } else {
      U.default.showLog("warn:组件配置未初始化!");
    }
  };
  e.prototype.hideVivoGamePortalWidget = function () {
    if (this.Tool_Vivo) {
      this.Tool_Vivo.hideGamePortal();
    }
  };
  e.prototype.showOppoGameDrawerAdWidget = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (this._isConfigInit) {
      if (c.default.IsOPPO) {
        if (exports.utils.adManager.checkShowAdTime()) {
          if (this.getConfigBoolValue("oppo_game_drawer")) {
            if (t && t.location && this.getConfigByKey("oppo_game_drawer_locations").indexOf(t.location) < 0) {
              U.default.showLog("当前位置服务器未配置显示OPPO互推抽屉盒子！");
              return void (this.oppoTool && this.oppoTool.hideGameDrawerAd());
            }
            if (this.oppoTool) {
              this.oppoTool.showGameDrawerAd(t);
            }
          } else {
            U.default.showLog("服务器未配置显示OPPO互推抽屉盒子！");
          }
        } else {
          U.default.showLog("显示广告条时间未达限制！");
        }
      }
    } else {
      U.default.showLog("warn:组件配置未初始化!");
    }
  };
  e.prototype.hideOppoGameDrawerAdWidget = function () {
    if (this.oppoTool) {
      this.oppoTool.hideGameDrawerAd();
    }
  };
  e.prototype.showOppoRecBanner = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (this._isConfigInit) {
      if (c.default.IsOPPO) {
        if (exports.utils.adManager.checkShowAdTime()) {
          if (this.getConfigBoolValue("oppo_rec_banner")) {
            if (t && t.location && this.getConfigByKey("oppo_rec_banner_locations").indexOf(t.location) < 0) {
              U.default.showLog("当前位置服务器未配置显示OPPO互推Banner！");
              return void (this.oppoTool && this.oppoTool.hideOppoRecBanner());
            }
            if (this.oppoTool) {
              this.oppoTool.showOppoNewRecBanner(t);
            }
          } else {
            U.default.showLog("服务器未配置显示OPPO互推Banner！");
          }
        } else {
          U.default.showLog("显示广告条时间未达限制！");
        }
      }
    } else {
      U.default.showLog("warn:组件配置未初始化!");
    }
  };
  e.prototype.hideOppoRecBanner = function () {
    if (this.oppoTool) {
      this.oppoTool.hideOppoRecBanner();
    }
  };
  e.prototype.realNameAuth = function (t, e, o) {
    U.default.showLog("进行实名制认证：#code=" + t + " #name=" + e);
    if (exports.utils.cur_tool && exports.utils.cur_tool.realNameAuth) {
      exports.utils.cur_tool.realNameAuth(t, e, o);
    }
  };
  e.prototype.GameExit = function () {
    if (this.cur_tool && this.cur_tool.GameExit) {
      this.cur_tool.GameExit();
    }
  };
  e.prototype.showYzRealNameAuthPanel = function (t) {
    if (t === undefined) {
      t = null;
    }
    U.default.showLog("显示实名制认证弹窗!");
    if (this._isConfigInit) {
      if (this.getRealNameAuthLocalData() && this.getRealNameAuthLocalData() == "1") {
        this._isRealNameAuth = true;
      }
      if (this._isRealNameAuth) {
        U.default.showLog("已经进行过实名制认证,不显示弹窗！");
        return void this.emitRealNameAuthCloseEvent();
      }
      var e = -1;
      if (c.default.IsNativeAndroid || c.default.IsNativeIOS) {
        e = 0;
      }
      if (this.getConfigByKey("show_real_name_auth")) {
        e = parseInt(this.getConfigByKey("show_real_name_auth"));
      }
      if (-1 == e) {
        U.default.showLog("服务器控制不显示实名制弹窗！");
        return void this.emitRealNameAuthCloseEvent();
      }
      if (!c.default.IsNativeAndroid) {
        if (this.config.otherconfig.yzRealNameAuthPanel) {
          if (this._yzRealNameAuthPanel && cc.isValid(this._yzRealNameAuthPanel)) {
            this._yzRealNameAuthPanel.destroy();
          }
          var o = cc.instantiate(this.config.otherconfig.yzRealNameAuthPanel);
          if (-2 == e) {
            o.getComponent(E.default)._isOffLine = true;
            e = 0;
          }
          this._yzRealNameAuthPanel = o;
          this._yzRealNameAuthPanel.zIndex = 9999;
          if (t) {
            if (t.group) {
              o.group = t.group;
            }
            if (t.scale != null) {
              o.scale = t.scale;
            }
            this.scheduleOnce(function () {
              if (t.parent != null) {
                o.parent = t.parent;
              } else {
                cc.find("Canvas").addChild(o);
              }
            }, 1000 * e);
          } else {
            this.scheduleOnce(function () {
              cc.find("Canvas").addChild(o);
            }, 1000 * e);
          }
          return o;
        }
        U.default.showLog("warn:实名制认证弹窗预制体不存在！");
        return null;
      }
      this.scheduleOnce(function () {
        exports.utils.Tool_Native.showRealNameAuthPanel(e + "");
      }, e);
    } else {
      U.default.showLog("warn:组件配置未初始化!");
    }
  };
  e.prototype.setRealNameAuthLocalData = function (t) {
    M.default.setItem("yz_game_real_name", "" + t);
  };
  e.prototype.getRealNameAuthLocalData = function () {
    var t = M.default.getItem("yz_game_real_name");
    if (!t) {
      t = 0;
    }
    return t;
  };
  e.prototype.getConfigByKey = function (t) {
    if (this._isConfigInit) {
      if (t && this.ServerConfig && t in this.ServerConfig) {
        return this.ServerConfig[t];
      } else {
        this.showLog("warn:字段：" + t + " 未配置！");
        return "";
      }
    } else {
      U.default.showLog("warn:本地数据未初始化!");
      return "";
    }
  };
  e.prototype.checkConfigHasKey = function (t) {
    if (this._isConfigInit) {
      return !!(t && this.ServerConfig && t in this.ServerConfig) || (this.showLog("warn:字段：" + t + " 未配置！"), false);
    } else {
      U.default.showLog("warn:本地数据未初始化!");
      return false;
    }
  };
  e.prototype.getConfigBoolValue = function (t, e) {
    if (e === undefined) {
      e = false;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:本地数据未初始化!");
      return e;
    }
    if (t && this.ServerConfig && t in this.ServerConfig) {
      var i = this.ServerConfig[t];
      return i == 1 || i == "true";
    }
    this.showLog("warn:字段：" + t + " 未配置！");
    return e;
  };
  e.prototype.getConfigIntValue = function (t, e) {
    if (e === undefined) {
      e = -1;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:本地数据未初始化!");
      return e;
    }
    if (t && this.ServerConfig && t in this.ServerConfig) {
      try {
        return parseInt(this.ServerConfig[t]);
      } catch (i) {}
      return e;
    }
    this.showLog("warn:字段：" + t + " 未配置！");
    return e;
  };
  e.prototype.getConfigFloatValue = function (t, e) {
    if (e === undefined) {
      e = -1;
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:本地数据未初始化!");
      return e;
    }
    if (t && this.ServerConfig && t in this.ServerConfig) {
      try {
        return parseFloat(this.ServerConfig[t]);
      } catch (i) {}
      return e;
    }
    this.showLog("warn:字段：" + t + " 未配置！");
    return e;
  };
  e.prototype.getConfigStringValue = function (t, e) {
    if (e === undefined) {
      e = "";
    }
    if (!this._isConfigInit) {
      U.default.showLog("warn:本地数据未初始化!");
      return e;
    }
    if (t && this.ServerConfig && t in this.ServerConfig) {
      try {
        return this.ServerConfig[t].toString();
      } catch (i) {}
      return e;
    }
    this.showLog("warn:字段：" + t + " 未配置！");
    return e;
  };
  e.prototype.login = function (t, e) {
    var i = this;
    this.showLog("=====login====");
    if (t) {
      c.default.IsDouyin;
      cc.game.targetOff(p.default.ST_LOGIN_SUCCESS);
      cc.game.on(p.default.ST_LOGIN_SUCCESS, t, this);
    }
    if (e) {
      var o = function () {
        e();
        i.showLoginPanel();
      };
      cc.game.targetOff(p.default.ST_LOGIN_FAIL);
      cc.game.on(p.default.ST_LOGIN_FAIL, o, this);
    } else {
      o = function () {
        i.showLoginPanel();
      };
      cc.game.targetOff(p.default.ST_LOGIN_FAIL);
      cc.game.on(p.default.ST_LOGIN_FAIL, o, this);
    }
    if (this.cur_tool && this.cur_tool.login) {
      this.cur_tool.login();
    } else {
      cc.game.targetOff(p.default.ST_LOGIN_SUCCESS);
      cc.game.targetOff(p.default.ST_LOGIN_FAIL);
      if (t) {
        t();
      }
    }
  };
  e.prototype.showLoginPanel = function () {
    if (this.config.otherconfig.yzLoginPanel) {
      var t = cc.instantiate(this.config.otherconfig.yzLoginPanel);
      if (t) {
        if (this._yzLoginPanel && cc.isValid(this._yzLoginPanel)) {
          this._yzLoginPanel.destroy();
        }
        this._yzLoginPanel = t;
        cc.find("Canvas").addChild(t, cc.macro.MAX_ZINDEX);
        return t;
      }
    } else {
      U.default.showLog("warn:未找到预制体 YzLoginPanel, 请查看CommonUtils组件上是否赋值！");
    }
  };
  e.prototype.generateUUID = function () {
    var t = new Date().getTime();
    if (window.performance && typeof window.performance.now == "function") {
      t += performance.now();
    }
    return "xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".replace(/[xy]/g, function (e) {
      var i = (t + 16 * Math.random()) % 16 | 0;
      t = Math.floor(t / 16);
      return (e == "x" ? i : 3 & i | 8).toString(16);
    });
  };
  e.prototype.showNotifyPanel = function (t) {
    if (t === undefined) {
      t = null;
    }
    U.default.showLog(JSON.stringify(t));
    if (this.config.otherconfig.notifyDialog) {
      if (this._notifyDialog && cc.isValid(this._notifyDialog)) {
        this._notifyDialog.destroy();
      }
      var e = cc.instantiate(this.config.otherconfig.notifyDialog);
      var i = e.getComponent(Y.default);
      this._notifyDialog = e;
      var o = e.getComponent(cc.Widget);
      i.init(t);
      if (t) {
        if (t.group) {
          e.group = t.group;
        }
        if (t.scale != null) {
          e.scale = t.scale;
        }
        if (t.parent != null) {
          e.parent = t.parent;
        } else {
          cc.find("Canvas").addChild(e, cc.macro.MAX_ZINDEX);
        }
      } else {
        cc.find("Canvas").addChild(e, cc.macro.MAX_ZINDEX);
      }
      o.updateAlignment();
    } else {
      U.default.showLog("warn:通知弹窗预制体不存在！");
    }
  };
  e.prototype.removeAdByPay = function () {
    U.default.showLog("sendPayToRemoveAd");
    if (exports.utils.cur_tool && exports.utils.cur_tool.removeAdByPay) {
      exports.utils.cur_tool.removeAdByPay();
    }
  };
  e.prototype.hideLoadSplash = function () {
    if (exports.utils.Tool_Native) {
      jsb.reflection.callStaticMethod(exports.utils.Tool_Native.jniClassName, "hideSplash", "()V");
    }
  };
  e.prototype.configIsNotNull = function () {
    return !!(this.ServerConfig && this.ServerConfig != "{}" && JSON.stringify(this.ServerConfig).length > 2);
  };
  e.prototype.jumpToHp = function () {
    if (exports.utils.cur_tool && exports.utils.cur_tool.jumpToHp) {
      exports.utils.cur_tool.jumpToHp();
    }
  };
  e.prototype.getTimeIntervalSecond = function (t, e) {
    var i = new Date().getTime();
    if (t) {
      if (e) {
        return (e - t) / 1000;
      } else {
        return (i - t) / 1000;
      }
    } else {
      return i / 1000;
    }
  };
  e.prototype.gameLoadingCompleted = function () {
    if (c.default.IsChuanYinWeb) {
      console.log("gameLoadingCompleted()");
      window.h5sdk.gameLoadingCompleted();
    }
  };
  e.prototype.getLocale = function () {
    if (this.cur_tool && this.cur_tool.getLocale) {
      return this.cur_tool && this.cur_tool.getLocale();
    } else {
      return cc.sys.languageCode;
    }
  };
  a([Z({
    displayName: "组件版本",
    readonly: true
  })], e.prototype, "utilsVersion", null);
  a([Z({
    displayName: "测试本地数据",
    tooltip: "勾选此选项则使用本地配置，否则会请求服务器配置!"
  })], e.prototype, "DebugLoacalConfig", undefined);
  a([Z({
    displayName: "显示日志框",
    tooltip: "勾选此选项则会显示日志框，用于调试!"
  })], e.prototype, "showLogView", undefined);
  a([Z({
    displayName: "是否测试模式",
    tooltip: "勾线此选项会使用浏览器测试模式，用户编辑器预览调试!"
  })], e.prototype, "isTestModel", undefined);
  a([Z({
    type: r.default,
    displayName: "配置信息"
  })], e.prototype, "config", undefined);
  return a([z], e);
}(cc.Component);
exports.default = K;