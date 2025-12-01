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
exports.OtherConfig = exports.FaceBookConfig = exports.BiliConfig = exports.XiaoMiConfig = exports.CocosConfig = exports.UCConfig = exports.QTTConfig = exports.DouyinConfig = exports.NativeIosConfig = exports.HagoConfig = exports.KwaiConfig = exports.GameBridgeConfig = exports.ChuanYinWebConfig = exports.AlipayConfig = exports.WiFiConfig = exports.BaiduConfig = exports.NativeAndroidConfig = exports.HuaWeiConfig = exports.YzRedBagInfo = exports.VivoConfig = exports.OppoConfig = exports.QQConfig = exports.WechatConfig = exports.CustomAdInfo = exports.NativeBannerInfo = exports.BannerIdInfo = undefined;
var n = require("./YZ_Constant");
var a = require("./PlatUtils");
var s = require("./Utils");
var r = require("./YZ_LocalStorage");
var l = require("./YwLogUtils");
var c = cc._decorator;
var d = c.ccclass;
var u = c.property;
var h = function () {
  function t() {
    this.location = n.BannerLocation.None;
    this.bannerId = "";
  }
  o([u({
    type: cc.Enum(n.BannerLocation),
    displayName: "广告条位置"
  })], t.prototype, "location", undefined);
  o([u({
    displayName: "广告条ID"
  })], t.prototype, "bannerId", undefined);
  return o([d("BannerIdInfo")], t);
}();
exports.BannerIdInfo = h;
var f = function () {
  function t() {
    this.location = n.BannerLocation.None;
    this.show_st_banner = false;
    this.banner_close_but_size = 40;
    this.banner_close_but_alpha = 120;
    this.banner_show_height = 160;
    this.banner_close_but_range = 40;
    this.banner_close_but_show = true;
    this.st_banner_scale = 1;
    this.st_banner_down_btn_image = "";
    this.st_banner_down_but_show = 0;
    this.st_banner_down_but_margin_top = 0;
    this.st_banner_close_but_range = 55;
    this.st_banner_close_but_size = 55;
    this.st_banner_close_but_show = true;
    this.st_banner_bottom = 0;
    this.st_banner_close_but_alpha = 255;
    this.banner_click_refresh = true;
    this.auto_refresh = -1;
    this.st_banner_style = -1;
    this.st_banner_width = -1;
    this.st_banner_height = -1;
    this.st_banner_show_back_up = 1;
    this.is_show_banner = 1;
    this.is_show_rec = -1;
    this.delay_show_time = 0;
    this.banner_close_showAd_interval = 0;
    this.bg_mask_opacity = 0;
    this.st_banner_bg_mask_opacity = 0;
    this._alignType = "bottom";
  }
  t.prototype.init = function (t, e) {
    this.location = t;
    this.banner_close_but_alpha = e.banner_close_but_alpha ? e.banner_close_but_alpha : this.banner_close_but_alpha;
    this.banner_close_but_range = e.banner_close_but_range ? e.banner_close_but_range : this.banner_close_but_range;
    this.banner_close_but_size = e.banner_close_but_size ? e.banner_close_but_size : this.banner_close_but_size;
    this.banner_show_height = e.banner_show_height ? e.banner_show_height : this.banner_show_height;
    this.banner_close_but_show = e.banner_close_but_show ? e.banner_close_but_show : this.banner_close_but_show;
    this.bg_mask_opacity = e.bg_mask_opacity ? e.bg_mask_opacity : this.bg_mask_opacity;
    this.st_banner_close_but_range = e.st_banner_close_but_range ? e.st_banner_close_but_range : this.st_banner_close_but_range;
    this.st_banner_close_but_size = e.st_banner_close_but_size ? e.st_banner_close_but_size : this.st_banner_close_but_size;
    this.st_banner_down_btn_image = e.st_banner_down_btn_image ? e.st_banner_down_btn_image : this.st_banner_down_btn_image;
    this.st_banner_down_but_margin_top = e.st_banner_down_but_margin_top ? e.st_banner_down_but_margin_top : this.st_banner_down_but_margin_top;
    this.st_banner_down_but_show = e.st_banner_down_but_show ? e.st_banner_down_but_show : this.st_banner_down_but_show;
    this.st_banner_scale = e.st_banner_scale ? e.st_banner_scale : this.st_banner_scale;
    this.show_st_banner = e.show_st_banner ? e.show_st_banner : this.show_st_banner;
    this.st_banner_close_but_show = e.st_banner_close_but_show ? e.st_banner_close_but_show : this.st_banner_close_but_show;
    this.st_banner_bottom = e.st_banner_bottom ? e.st_banner_bottom : this.st_banner_bottom;
    this.st_banner_close_but_alpha = e.st_banner_close_but_alpha ? e.st_banner_close_but_alpha : this.st_banner_close_but_alpha;
    this.banner_click_refresh = e.banner_click_refresh ? e.banner_click_refresh : this.banner_click_refresh;
    this.auto_refresh = e.auto_refresh ? e.auto_refresh : this.auto_refresh;
    this.st_banner_style = e.st_banner_style ? e.st_banner_style : this.st_banner_style;
    this.st_banner_width = e.st_banner_width ? e.st_banner_width : this.st_banner_width;
    this.st_banner_height = e.st_banner_height ? e.st_banner_height : this.st_banner_height;
    this.st_banner_show_back_up = e.st_banner_show_back_up ? e.st_banner_show_back_up : this.st_banner_show_back_up;
    this.is_show_banner = e.is_show_banner ? e.is_show_banner : this.is_show_banner;
    this.is_show_rec = e.is_show_rec ? e.is_show_rec : this.is_show_rec;
    this.delay_show_time = e.delay_show_time ? e.delay_show_time : this.delay_show_time;
    this.st_banner_bg_mask_opacity = e.st_banner_bg_mask_opacity ? e.st_banner_bg_mask_opacity : this.st_banner_bg_mask_opacity;
    this._alignType = e.align_type ? e.align_type : this._alignType;
    this.banner_close_showAd_interval = e.banner_close_showAd_interval ? e.banner_close_showAd_interval : this.banner_close_showAd_interval;
  };
  t.prototype.toStrong = function () {
    return "location=" + this.location + "&is_show_banner=" + this.is_show_banner + "&banner_close_but_show=" + this.banner_close_but_show + "&banner_close_but_alpha=" + this.banner_close_but_alpha + "&banner_close_but_range=" + this.banner_close_but_range + "&banner_close_but_size=" + this.banner_close_but_size + "&banner_show_height=" + this.banner_show_height + "&st_banner_close_but_range=" + this.st_banner_close_but_range + "&st_banner_close_but_size=" + this.st_banner_close_but_size + "&st_banner_down_btn_image=" + this.st_banner_down_btn_image + "&st_banner_down_but_margin_top=" + this.st_banner_down_but_margin_top + "&st_banner_down_but_show=" + this.st_banner_down_but_show + "&st_banner_scale=" + this.st_banner_scale + "&show_st_banner=" + this.show_st_banner + "&st_banner_close_but_show=" + this.st_banner_close_but_show + "&st_banner_bottom=" + this.st_banner_bottom + "&st_banner_close_but_alpha=" + this.st_banner_close_but_alpha + "&banner_click_refresh=" + this.banner_click_refresh + "&auto_refresh=" + this.auto_refresh + "&st_banner_style=" + this.st_banner_style + "&st_banner_width=" + this.st_banner_width + "&st_banner_height=" + this.st_banner_height + "&st_banner_show_back_up=" + this.st_banner_show_back_up + "&is_show_rec=" + this.is_show_rec;
  };
  return o([d("NativeBannerInfo")], t);
}();
exports.NativeBannerInfo = f;
var _ = function () {
  function t() {
    this.location = n.BannerLocation.None;
    this.is_show_ad = true;
    this.top = -1;
    this.left = -1;
    this.right = -1;
    this.bottom = -1;
    this.id = "";
    this.refresh_time = -1;
    this.width = 0;
    this.height = 0;
    this.hide_banner = false;
    this.is_center = "false";
    this.change_location_refresh_ad = true;
    this.customAdObj = null;
  }
  t.prototype.init = function (t, e) {
    this.location = t;
    this.top = "top" in e ? e.top : -1;
    this.right = "right" in e ? e.right : -1;
    this.left = "left" in e ? e.left : -1;
    this.bottom = "bottom" in e ? e.bottom : -1;
    this.id = "id" in e ? e.id : "";
    this.refresh_time = "refresh_time" in e ? e.refresh_time : -1;
    this.is_show_ad = !("is_show_ad" in e) || e.is_show_ad;
    this.width = "width" in e ? e.width : 0;
    this.height = "height" in e ? e.height : 0;
    this.hide_banner = "hide_banner" in e && e.hide_banner;
    this.change_location_refresh_ad = "change_location_refresh_ad" in e && e.change_location_refresh_ad;
    this.is_center = "is_center" in e ? e.is_center : "all";
  };
  t.prototype.toStrong = function () {
    return "customAdInfo>>>>#location=" + this.location + "#top=" + this.top + "#left=" + this.left + "#right=" + this.right + "#bottom=" + this.bottom + "#refreshTime=" + this.refresh_time + "#id=" + this.id + "#width=" + this.width + "#height=" + this.height + "#is_center=" + this.is_center;
  };
  return o([d("CustomAdInfo")], t);
}();
exports.CustomAdInfo = _;
var p = function () {
  function t() {
    this.appID = "";
    this.videoId = "";
    this.jumpId = "";
    this.appBoxId = "";
    this.boxId = "";
    this.bannerBoxId = "";
    this.customAdInfos = [];
    this.isAttributed = false;
    this.version = "";
    this.nativeBannerId = "";
    this.nativeInsertIds = "";
    this.intersitialAdConfigs = [];
    this.bannerAdConfigs = [];
  }
  t.prototype.setCustomAdInfo = function (t, e) {
    var i = new _();
    i.init(t, e);
    this.customAdInfos.push(i);
  };
  t.prototype.getCustomAdInfoInfo = function (t) {
    l.default.showLog("根据位置获取原生模版配置>>location=", t);
    for (var e = 0; e < this.customAdInfos.length; e++) {
      if (this.customAdInfos[e].location == t) {
        l.default.showLog("根据位置获取原生模版配置>>info=", this.customAdInfos[e].toStrong());
        return this.customAdInfos[e];
      }
    }
    return null;
  };
  return o([d("WechatConfig")], t);
}();
exports.WechatConfig = p;
var g = function () {
  function t() {
    this.QQ = true;
    this.appID = "";
    this.bannerId = "";
    this.insertId = "";
    this.videoId = "";
    this.boxId = "";
    this.version = "";
    this.bannerBoxId = "";
  }
  return o([d("QQConfig")], t);
}();
exports.QQConfig = g;
var v = function () {
  function t() {
    this.appID = "";
    this.channel = "oppo";
    this.bannerId = "";
    this.insertId = "";
    this.videoId = "";
    this.nativeBannerIds = [];
    this.nativeTryGameIds = [];
    this.nativeInsertIds = [];
    this.nativeSingleAdIds = [];
    this.packageName = "";
    this.nativeBannerInfos = [];
    this.recGameBannerId = "";
    this.recPortalId = "";
    this.version = "";
    this.recGameDrawerId = "";
    this.intersitialAdConfigs = [];
    this.bannerAdConfigs = [];
    this.nativeSplashId = "";
  }
  t.prototype.getNativeBannerInfo = function (t) {
    l.default.showLog("根据位置获取原生banner配置>>location=", t);
    for (var e = 0; e < this.nativeBannerInfos.length; e++) {
      if (this.nativeBannerInfos[e].location == t) {
        l.default.showLog("根据位置获取原生banner配置>>info=", this.nativeBannerInfos[e].toStrong());
        return this.nativeBannerInfos[e];
      }
    }
    return new f();
  };
  t.prototype.setNativeBannerInfo = function (t, e) {
    var i = new f();
    i.init(t, e);
    this.nativeBannerInfos.push(i);
  };
  return o([d("OppoConfig")], t);
}();
exports.OppoConfig = v;
var y = function () {
  function t() {
    this.showAd = true;
    this.appID = "";
    this.bannerId = "";
    this.insertId = "";
    this.videoId = "";
    this.nativeTryGameIds = [];
    this.nativeBannerIds = [];
    this.nativeInsertIds = [];
    this.nativeBannerInfos = [];
    this.customAdInfos = [];
    this.nativeSingleAdIds = [];
    this.recGameBannerId = "";
    this.recPortalId = "";
    this.version = "";
    this.intersitialAdConfigs = [];
  }
  t.prototype.getNativeBannerInfo = function (t) {
    l.default.showLog("根据位置获取原生banner配置>>location=", t);
    for (var e = 0; e < this.nativeBannerInfos.length; e++) {
      if (this.nativeBannerInfos[e].location == t) {
        l.default.showLog("根据位置获取原生banner配置>>info=", this.nativeBannerInfos[e].toStrong());
        return this.nativeBannerInfos[e];
      }
    }
    return new f();
  };
  t.prototype.getCustomAdInfoInfo = function (t) {
    l.default.showLog("根据位置获取原生模版配置>>location=", t);
    for (var e = 0; e < this.customAdInfos.length; e++) {
      if (this.customAdInfos[e].location == t) {
        l.default.showLog("根据位置获取原生模版配置>>info=", this.customAdInfos[e].toStrong());
        return this.customAdInfos[e];
      }
    }
    return new _();
  };
  t.prototype.setNativeBannerInfo = function (t, e) {
    var i = new f();
    i.init(t, e);
    this.nativeBannerInfos.push(i);
  };
  t.prototype.setCustomAdInfo = function (t, e) {
    var i = new _();
    i.init(t, e);
    this.customAdInfos.push(i);
  };
  return o([d("VivoConfig")], t);
}();
exports.VivoConfig = y;
var m = function () {
  function t() {
    this._progress = 0;
    this._totalProgress = 5;
    this._balance = 0;
    this._totalMoeny = 0;
    this._lastOpenFreeRedBagTime = "";
    this._progressInfos = null;
    this._lastOpenLevel = "-1";
    this._freeRedBagCount = 0;
    this.withdrawaMoneys = [5, 20, 45, 50];
    if (a.default.IsTest) {
      this._progressInfos = [{
        level: 0,
        min_money: 0.1,
        max_money: 5,
        type: 1
      }, {
        level: 4,
        min_money: 0.1,
        max_money: 3,
        type: 3
      }, {
        level: 5,
        min_money: 0.001,
        max_money: 0.005,
        type: 2
      }];
    }
    this._progress = r.default.getItem(n.default.ST_RED_BAG_PROGRESS) ? r.default.getItem(n.default.ST_RED_BAG_PROGRESS) : 0;
    this._totalProgress = r.default.getItem(n.default.ST_RED_BAG_TOTAL_PROGRESS) ? r.default.getItem(n.default.ST_RED_BAG_TOTAL_PROGRESS) : 5;
    this._balance = r.default.getItem(n.default.ST_RED_BAG_BALANCE) ? parseFloat(r.default.getItem(n.default.ST_RED_BAG_BALANCE)) : 0;
    this._totalMoeny = r.default.getItem(n.default.ST_RED_BAG_TOTAL_MONEY) ? parseFloat(r.default.getItem(n.default.ST_RED_BAG_TOTAL_MONEY)) : 0;
    this._lastOpenFreeRedBagTime = r.default.getItem(n.default.ST_FREE_RED_BAG_TIME) ? r.default.getItem(n.default.ST_FREE_RED_BAG_TIME) : "";
    this._lastOpenLevel = r.default.getItem(n.default.ST_LAST_OPEN_LEVEL) ? r.default.getItem(n.default.ST_LAST_OPEN_LEVEL) : "-1";
  }
  Object.defineProperty(t.prototype, "freeRedBagCount", {
    get: function () {
      return this._freeRedBagCount;
    },
    set: function (t) {
      this._freeRedBagCount = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "lastOpenLevel", {
    get: function () {
      return this._lastOpenLevel;
    },
    set: function (t) {
      this._lastOpenLevel = t;
      r.default.setItem(n.default.ST_LAST_OPEN_LEVEL, t);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "progress", {
    get: function () {
      return this._progress;
    },
    set: function (t) {
      this._progress = t;
      if (this._progress > this._totalProgress) {
        this._progress = this._totalProgress;
      } else {
        s.utils._rewardRedBagPanelShowCount = -1;
      }
      r.default.setItem(n.default.ST_RED_BAG_PROGRESS, this._progress + "");
      cc.game.emit("YZ_RED_BAG_PROGRESS_CHANGE");
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "totalProgress", {
    get: function () {
      return this._totalProgress;
    },
    set: function (t) {
      this._totalProgress = t;
      r.default.setItem(n.default.ST_RED_BAG_TOTAL_PROGRESS, t + "");
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "totalMoney", {
    get: function () {
      return this._totalMoeny;
    },
    set: function (t) {
      this._totalMoeny = t;
      r.default.setItem(n.default.ST_RED_BAG_TOTAL_MONEY, t + "");
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "progressInfos", {
    get: function () {
      return this._progressInfos;
    },
    set: function (t) {
      this._progressInfos = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "curProgressInfo", {
    get: function () {
      if (this._progressInfos && this._progressInfos.length > 0) {
        if (parseInt(this.lastOpenLevel) > 0 && parseInt(this.lastOpenLevel) >= s.utils.currentLevel) {
          return this._progressInfos[this._progressInfos.length - 1];
        }
        for (var t = this.lastOpenLevel ? this._progressInfos[0] : this._progressInfos[1], e = 0; e < this._progressInfos.length; e++) {
          if (s.utils.currentLevel <= this._progressInfos[e].level) {
            t = this._progressInfos[e];
            break;
          }
        }
        console.log("curInfo " + JSON.stringify(t));
        return t;
      }
      return null;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "balance", {
    get: function () {
      return this._balance;
    },
    set: function (t) {
      this._balance = t;
      r.default.setItem(n.default.ST_RED_BAG_BALANCE, t + "");
      cc.game.emit("YZ_RED_BAG_BALANCE_CHANGE");
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "lastOpenFreeRedBagTime", {
    get: function () {
      return this._lastOpenFreeRedBagTime;
    },
    set: function (t) {
      this._lastOpenFreeRedBagTime = t;
      r.default.setItem(n.default.ST_FREE_RED_BAG_TIME, t + "");
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "isFreeRedBag", {
    get: function () {
      cc.log("是否有免费红包：" + new Date().toDateString() != this._lastOpenFreeRedBagTime);
      return new Date().toDateString() != this._lastOpenFreeRedBagTime;
    },
    enumerable: false,
    configurable: true
  });
  return o([d("YzRedBagInfo")], t);
}();
exports.YzRedBagInfo = m;
var w = function () {
  function t() {
    this.appID = "";
    this.bannerId = "";
    this.insertId = "";
    this.videoId = "";
    this.nativeSplashId = "";
    this.nativeTryGameIds = [];
    this.nativeBannerIds = [];
    this.nativeInsertIds = [];
    this.nativeBannerInfos = [];
    this.version = "";
  }
  t.prototype.getNativeBannerInfo = function (t) {
    l.default.showLog("根据位置获取原生banner配置>>location=", t);
    for (var e = 0; e < this.nativeBannerInfos.length; e++) {
      if (this.nativeBannerInfos[e].location == t) {
        l.default.showLog("根据位置获取原生banner配置>>info=", this.nativeBannerInfos[e].toStrong());
        return this.nativeBannerInfos[e];
      }
    }
    return new f();
  };
  t.prototype.setNativeBannerInfo = function (t, e) {
    var i = new f();
    i.init(t, e);
    this.nativeBannerInfos.push(i);
  };
  return o([d("HuaWeiConfig")], t);
}();
exports.HuaWeiConfig = w;
var S = function () {
  function t() {
    this.appID = "";
    this.channel = "";
    this.version = "";
  }
  return o([d("NativeAndroidConfig")], t);
}();
exports.NativeAndroidConfig = S;
var I = function () {
  function t() {
    this.appID = "";
    this.appSID = "";
    this.bannerId = "";
    this.videoId = "";
    this.version = "";
  }
  return o([d("BaiduConfig")], t);
}();
exports.BaiduConfig = I;
var b = function () {
  function t() {
    this.appID = "";
    this.bannerId = "";
    this.videoId = "";
    this.version = "";
  }
  return o([d("WiFiConfig")], t);
}();
exports.WiFiConfig = b;
var A = function () {
  function t() {
    this.appID = "";
    this.bannerId = "";
    this.videoId = "";
    this.insertId = "";
    this.version = "";
  }
  return o([d("AlipayConfig")], t);
}();
exports.AlipayConfig = A;
var C = function () {
  function t() {
    this.appKey = "";
    this.ga_id = "";
    this.client_id = "";
    this.test_ad_model = "off";
    this.version = "";
  }
  return o([d("ChuanYinWebConfig")], t);
}();
exports.ChuanYinWebConfig = C;
var L = function () {
  function t() {
    this.appKey = "";
    this.version = "";
  }
  return o([d("GameBridgeConfig")], t);
}();
exports.GameBridgeConfig = L;
var T = function () {
  function t() {
    this.appID = "";
    this.videoId = "";
    this.insertId = "";
    this.version = "";
  }
  return o([d("KwaiConfig")], t);
}();
exports.KwaiConfig = T;
var B = function () {
  function t() {
    this.appID = "";
    this.videoId = "";
    this.version = "";
  }
  return o([d("HagoConfig")], t);
}();
exports.HagoConfig = B;
var P = function () {
  function t() {
    this.appID = "";
    this.bannerId = "";
    this.insertId = "";
    this.videoId = "";
    this.version = "";
  }
  return o([d("NativeIosConfig")], t);
}();
exports.NativeIosConfig = P;
var O = function () {
  function t() {
    this.Douyin = true;
    this.appID = "";
    this.bannerId = "";
    this.insertId = "";
    this.videoId = "";
    this.version = "";
  }
  return o([d("DouyinConfig")], t);
}();
exports.DouyinConfig = O;
var R = function () {
  function t() {
    this.QuTouTiao = true;
    this.showAd = true;
    this.gamename = "";
    this.appID = "";
    this.appKey = "";
  }
  return o([d("QuTouTiaoConfig")], t);
}();
exports.QTTConfig = R;
var N = function () {
  function t() {
    this.appID = "";
    this.appKey = "";
    this.version = "";
  }
  return o([d("UCConfig")], t);
}();
exports.UCConfig = N;
var k = function () {
  function t() {
    this.appID = "";
    this.appKey = "";
    this.appSecret = "";
    this.bannerId = "";
    this.videoId = "";
    this.insertId = "";
  }
  return o([d("CocosConfig")], t);
}();
exports.CocosConfig = k;
var E = function () {
  function t() {
    this.appID = "";
    this.bannerId = "";
    this.videoId = "";
    this.insertId = "";
    this.nativeSplashId = "";
    this.nativeTryGameIds = [];
    this.nativeBannerIds = [];
    this.nativeInsertIds = [];
    this.nativeBannerInfos = [];
    this.version = "";
  }
  t.prototype.getNativeBannerInfo = function (t) {
    l.default.showLog("根据位置获取原生banner配置>>location=", t);
    for (var e = 0; e < this.nativeBannerInfos.length; e++) {
      if (this.nativeBannerInfos[e].location == t) {
        l.default.showLog("根据位置获取原生banner配置>>info=", this.nativeBannerInfos[e].toStrong());
        return this.nativeBannerInfos[e];
      }
    }
    return new f();
  };
  t.prototype.setNativeBannerInfo = function (t, e) {
    var i = new f();
    i.init(t, e);
    this.nativeBannerInfos.push(i);
  };
  return o([d("XiaoMiConfig")], t);
}();
exports.XiaoMiConfig = E;
var D = function () {
  function t() {
    this.appID = "";
    this.bannerId = "";
    this.videoId = "";
  }
  return o([d("BiliConfig")], t);
}();
exports.BiliConfig = D;
var M = function () {
  function t() {
    this.appID = "";
    this.bannerId = "";
    this.insertId = "";
    this.videoId = "";
    this.version = "";
  }
  return o([d("FaceBookConfig")], t);
}();
exports.FaceBookConfig = M;
var j = function () {
  function t() {
    this.shareTitle = "";
    this.shareImgUrl = "";
    this.shareIcon = "";
    this.shareDesc = "";
    this.localConfig = null;
    this.logoutView = null;
    this.nativeBanner = null;
    this.nativeInsert = null;
    this.nativeSplashView = null;
    this.recommendGamesBanner = null;
    this.recommendGamesBar = null;
    this.tryGamesWidget = null;
    this.moreGamesWidget = null;
    this.recordWidget = null;
    this.shortcutWidget = null;
    this.gameBox = null;
    this.crossWidget6 = null;
    this.rewardInsert = null;
    this.statementRecomment = null;
    this.singleNativeAd = null;
    this.shareRecordPanel = null;
    this.gameExitDialog = null;
    this.rewardBoxPanel = null;
    this.rewardTurnTablePanel = null;
    this.rewardShortCutPanel = null;
    this.nativeTryGameWidget = null;
    this.beforGameOverRecGamesPanel = null;
    this.withdrawalWidget = null;
    this.withdrawalPanel = null;
    this.redBagProgressWidget = null;
    this.openRedBagPanel = null;
    this.rewardRedBagPanel = null;
    this.rewardLuckBoxPanel = null;
    this.verticalRecommentPanel = null;
    this.privacyWidget = null;
    this.privacyPanel = null;
    this.handPrefab = null;
    this.yzRealNameAuthPanel = null;
    this.yzCustomAdPanel = null;
    this.yzLoginPanel = null;
    this.removeAdWidget = null;
    this.notifyDialog = null;
    this.yw_app_id = "";
  }
  o([u({
    type: cc.JsonAsset,
    displayName: "本地配置文件",
    tooltip: "将Common/Config/下面的配置文件拖放到此处"
  })], t.prototype, "localConfig", undefined);
  o([u({
    type: cc.Prefab,
    displayName: "日志输出组件",
    tooltip: "将Common/Prefabs/LogoutView拖放到此处"
  })], t.prototype, "logoutView", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "原生广告条组件，将Common/Prefabs/NativeBanner拖到此处",
    displayName: "原生广告条组件"
  })], t.prototype, "nativeBanner", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "原生插屏组件，将Common/Prefabs/NativeInsert拖到此处",
    displayName: "原生插屏组件"
  })], t.prototype, "nativeInsert", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "原生插屏组件，将Common/Prefabs/nativeSplashView拖到此处",
    displayName: "原生开屏组件"
  })], t.prototype, "nativeSplashView", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "底部推荐游戏广告Banner, 将Common/Prefabs/RecommendGamesBanner拖到此处"
  })], t.prototype, "recommendGamesBanner", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "推荐游戏横条，将Common/Prefabs/RecommendGamesBar拖到此处"
  })], t.prototype, "recommendGamesBar", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "推荐游戏圆形挂件，将Common/Prefabs/TryGamesWidget拖到此处"
  })], t.prototype, "tryGamesWidget", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "侧边更多游戏面板挂件，将Common/Prefabs/MoreGamesWidget拖到此处"
  })], t.prototype, "moreGamesWidget", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "录屏按钮组件，将Common/Prefabs/RecordWidget拖到此处"
  })], t.prototype, "recordWidget", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "快捷方式按钮，将Common/Prefabs/ShortcutWidget拖到此处 "
  })], t.prototype, "shortcutWidget", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "6元素交叉推广组件，将Common/Prefabs/CrossWidget6拖到此处"
  })], t.prototype, "crossWidget6", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "结算页面推广组件，将Common/Prefabs/StatementRecomment拖到此处"
  })], t.prototype, "statementRecomment", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "单个原生广告，将Common/Prefabs/SingleNativeAd拖到此处"
  })], t.prototype, "singleNativeAd", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "分享录屏弹窗，将Common/Prefabs/ShareRecordPanel拖到此处"
  })], t.prototype, "shareRecordPanel", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "五倍奖励宝箱弹窗，将Common/Prefabs/RewardBoxPanel拖到此处"
  })], t.prototype, "rewardBoxPanel", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "奖励转盘抽奖弹窗，将Common/Prefabs/RewardTurntablePanel拖到此处"
  })], t.prototype, "rewardTurnTablePanel", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "添加桌面激励弹窗，将Common/Prefabs/RewardShortCutPanel拖到此处"
  })], t.prototype, "rewardShortCutPanel", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "原生抖动试玩，将Common/Prefabs/NativeTryGameWidget拖到此处",
    displayName: "原生抖动组件"
  })], t.prototype, "nativeTryGameWidget", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "结算前互推面板，将Common/Prefabs/BeforGameOverRecGamesPanel拖到此处",
    displayName: "结算前互推面板"
  })], t.prototype, "beforGameOverRecGamesPanel", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "幸运宝箱弹窗，将Common/Prefabs/RewardLuckBoxPanel拖到此处",
    displayName: "幸运宝箱弹窗"
  })], t.prototype, "rewardLuckBoxPanel", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "竖状互推窗口，将Common/Prefabs/VerticalRecommentPanel拖到此处",
    displayName: "竖状互推窗口"
  })], t.prototype, "verticalRecommentPanel", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "隐私协议挂件，将Common/Prefabs/PrivacyWidget拖到此处",
    displayName: "隐私协议挂件"
  })], t.prototype, "privacyWidget", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "隐私协议弹窗，将Common/Prefabs/PrivacyPanel拖到此处",
    displayName: "隐私协议弹窗"
  })], t.prototype, "privacyPanel", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "指引的手势，将Common/Prefabs/HandPrefab拖到此处",
    displayName: "指引的手势"
  })], t.prototype, "handPrefab", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "实名制认证弹窗，将Common/Prefabs/YzRealNameAuthPanel拖到此处",
    displayName: "实名制认证弹窗"
  })], t.prototype, "yzRealNameAuthPanel", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "模版广告推荐弹窗，将Common/Prefabs/YzCustomAdPanel拖到此处",
    displayName: "模版广告推荐弹窗"
  })], t.prototype, "yzCustomAdPanel", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "登录弹窗，将Common/Prefabs/YzLoginPanel拖到此处",
    displayName: "登录弹窗"
  })], t.prototype, "yzLoginPanel", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "去除广告挂件，将Common/Prefabs/YzRemoveAdWidget拖到此处",
    displayName: "去除广告挂件"
  })], t.prototype, "removeAdWidget", undefined);
  o([u({
    type: cc.Prefab,
    tooltip: "通知弹窗，将Common/Prefabs/DialogNotify拖到此处",
    displayName: "通知弹窗"
  })], t.prototype, "notifyDialog", undefined);
  return o([d("OtherConfig")], t);
}();
exports.OtherConfig = j;
var Y = function () {
  function t() {
    this.wechatconfig = new p();
    this.oppoconfig = new v();
    this.vivoconfig = new y();
    this.nativeAndroidConfig = new S();
    this.baiduconfig = new I();
    this.douyinconfig = new O();
    this.wifiConfig = new b();
    this.qqconfig = new g();
    this.qttconfig = new R();
    this.xiaomiConfig = new E();
    this.ucConfig = new N();
    this.cocosConfig = new k();
    this.biliConfig = new D();
    this.kwaiConfig = new T();
    this.nativeIoSConfig = new P();
    this.hagoConfig = new B();
    this.huaweiConfig = new w();
    this.faceBookConfig = new M();
    this.alipayConfig = new A();
    this.chuanYinWebConfig = new C();
    this.gameBridgeWebConfig = new L();
    this.otherconfig = new j();
  }
  t.prototype.init = function (t) {
    this._init_other(t);
    if (a.default.IsWechat) {
      return this._init_wechat(t);
    } else if (a.default.IsOPPO) {
      return this._init_oppo(t);
    } else if (a.default.IsVIVO) {
      return this._init_vivo(t);
    } else if (a.default.IsDouyin) {
      return this._init_douyin(t);
    } else if (a.default.IsQQ) {
      return this._init_qq(t);
    } else if (a.default.IsBaidu) {
      return this._init_baidu(t);
    } else if (a.default.IsQTT) {
      return this._init_qtt(t);
    } else if (a.default.IsXiaoMi) {
      return this._init_xiaomi(t);
    } else if (a.default.ISUC) {
      return this._init_uc(t);
    } else if (a.default.ISCocos) {
      return this._init_cocos(t);
    } else if (a.default.IsNativeAndroid) {
      return this._init_native_android();
    } else if (a.default.IsNativeIOS) {
      return this._init_native_ios(t);
    } else if (a.default.IsBili) {
      return this._init_bili(t);
    } else if (a.default.IsKwai) {
      return this._init_kwai(t);
    } else if (a.default.IsWiFi) {
      return this._init_wifi(t);
    } else if (a.default.IsHago) {
      return this._init_hago(t);
    } else if (a.default.IsHuaWei) {
      return this._init_huawei(t);
    } else if (a.default.IsFaceBook) {
      return this._init_facebook(t);
    } else if (a.default.IsAlipay) {
      return this._init_alipay(t);
    } else if (a.default.IsChuanYinWeb) {
      return this._init_cyh5(t);
    } else {
      a.default.IsGameBridgeWeb;
      return true;
    }
  };
  t.prototype._init_other = function (t) {
    if (!t) {
      return false;
    }
    var e = JSON.parse(t);
    if (e && e.other) {
      if (e.other.yw_app_id) {
        this.otherconfig.yw_app_id = e.other.yw_app_id;
      } else {
        l.default.showLog("warn:本地配置数据不包含‘yw_app_id’字段！");
      }
    }
  };
  t.prototype._init_wechat = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.wechat) {
        if (e.wechat.app_id) {
          this.wechatconfig.appID = e.wechat.app_id;
          if (e.wechat.reward_video_pos_id) {
            this.wechatconfig.videoId = e.wechat.reward_video_pos_id;
            if (e.wechat.app_box_pos_id) {
              this.wechatconfig.appBoxId = e.wechat.app_box_pos_id;
            } else {
              l.default.showLog("本地配置数据不包含‘app_box_pos_id’字段！");
            }
            if (e.wechat.version) {
              this.wechatconfig.version = e.wechat.version;
            } else {
              l.default.showLog("本地配置数据不包含‘version’字段！");
            }
            if (e.wechat.is_attributed) {
              this.wechatconfig.isAttributed = e.wechat.is_attributed;
            }
            if (e.wechat.banner_configs) {
              this.wechatconfig.bannerAdConfigs = e.wechat.banner_configs;
              if (e.wechat.shares) {
                if (e.wechat.shares.sy_title) {
                  this.otherconfig.shareTitle = e.wechat.shares.sy_title;
                  if (e.wechat.shares.sy_img) {
                    this.otherconfig.shareImgUrl = e.wechat.shares.sy_img;
                    if (e.wechat.banner_box_pos_id) {
                      this.wechatconfig.bannerBoxId = e.wechat.banner_box_pos_id;
                    } else {
                      l.default.showLog("error本地配置中不包含 ‘banner_box_pos_id’ 字段");
                    }
                    if (e.wechat.interstitial_configs) {
                      this.wechatconfig.intersitialAdConfigs = e.wechat.interstitial_configs;
                      return true;
                    } else {
                      l.default.showLog("error本地配置中不包含 interstitial_configs 字段");
                      return false;
                    }
                  } else {
                    l.default.showLog("error本地配置数据不包含‘shares.shareImgUrl’字段！");
                    return false;
                  }
                } else {
                  l.default.showLog("error本地配置数据不包含‘shares.shareTitle’字段！");
                  return false;
                }
              } else {
                l.default.showLog("error本地配置数据不包含‘shares’字段！");
                return false;
              }
            } else {
              l.default.showLog("error本地配置数据不包含‘banner_configs’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘app_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘wechat’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_oppo = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.oppo) {
        if (e.oppo.app_id) {
          this.oppoconfig.appID = e.oppo.app_id;
          if (e.oppo.package_name) {
            this.oppoconfig.packageName = e.oppo.package_name;
            if (e.oppo.banner_pos_id) {
              this.oppoconfig.bannerId = e.oppo.banner_pos_id;
            }
            if (e.oppo.rec_game_drawer_pos_id) {
              this.oppoconfig.recGameDrawerId = e.oppo.rec_game_drawer_pos_id;
            } else {
              l.default.showLog("errorrec_game_drawer_pos_id");
            }
            if (e.oppo.reward_video_pos_id) {
              this.oppoconfig.videoId = e.oppo.reward_video_pos_id;
              if (e.oppo.native_banner_pos_id) {
                this.oppoconfig.nativeBannerIds = e.oppo.native_banner_pos_id;
              }
              if (e.oppo.native_icon_configs) {
                this.oppoconfig.nativeTryGameIds = e.oppo.native_icon_configs;
              } else {
                l.default.showLog("error本地配置数据不包含‘native_icon_configs’字段！");
              }
              if (e.oppo.interstitial_configs) {
                this.oppoconfig.intersitialAdConfigs = e.oppo.interstitial_configs;
                if (e.oppo.banner_configs) {
                  this.oppoconfig.bannerAdConfigs = e.oppo.banner_configs;
                  if (e.oppo.native_single_configs) {
                    this.oppoconfig.nativeSingleAdIds = e.oppo.native_single_configs;
                  } else {
                    l.default.showLog("error本地配置数据不包含‘native_single_configs’字段！");
                  }
                  if (e.oppo.rec_portal_pos_id) {
                    this.oppoconfig.recPortalId = e.oppo.rec_portal_pos_id;
                  } else {
                    l.default.showLog("error本地配置数据不包含‘rec_portal_pos_id’字段！");
                  }
                  if (e.oppo.rec_game_banner_pos_id) {
                    this.oppoconfig.recGameBannerId = e.oppo.rec_game_banner_pos_id;
                  } else {
                    l.default.showLog("error本地配置数据不包含‘rec_game_banner_pos_id’字段！");
                  }
                  if (e.oppo.native_splash_pos_id) {
                    this.oppoconfig.nativeSplashId = e.oppo.native_splash_pos_id;
                  } else {
                    l.default.showLog("error本地配置数据不包含‘native_splash_pos_id’字段！");
                  }
                  if (e.oppo.version) {
                    if (window.new_version) {
                      this.oppoconfig.version = window.new_version;
                      l.default.showLog("获取到注入的版本号：" + this.oppoconfig.version);
                    } else {
                      this.oppoconfig.version = e.oppo.version;
                    }
                    return true;
                  } else {
                    l.default.showLog("error本地配置数据不包含‘version’字段！");
                    return false;
                  }
                } else {
                  l.default.showLog("error本地配置数据不包含‘banner_configs’字段！");
                  return false;
                }
              } else {
                l.default.showLog("error本地配置数据不包含‘interstitial_configs’字段！");
                return false;
              }
            } else {
              l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘package_name’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘app_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘oppo’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_vivo = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.vivo) {
        if (e.vivo.app_id) {
          this.vivoconfig.appID = e.vivo.app_id;
          if (e.vivo.reward_video_pos_id) {
            this.vivoconfig.videoId = e.vivo.reward_video_pos_id;
            if (e.vivo.banner_pos_id) {
              this.vivoconfig.bannerId = e.vivo.banner_pos_id;
              if (e.vivo.native_banner_pos_id) {
                this.vivoconfig.nativeBannerIds = e.vivo.native_banner_pos_id;
                if (e.vivo.native_icon_configs) {
                  this.vivoconfig.nativeTryGameIds = e.vivo.native_icon_configs;
                } else {
                  l.default.showLog("error本地配置数据不包含‘native_icon_configs’字段！");
                }
                if (e.vivo.interstitial_configs) {
                  this.vivoconfig.intersitialAdConfigs = e.vivo.interstitial_configs;
                  if (e.vivo.rec_portal_pos_id) {
                    this.vivoconfig.recPortalId = e.vivo.rec_portal_pos_id;
                  } else {
                    l.default.showLog("warn本地配置数据不包含‘rec_portal_pos_id’字段！");
                  }
                  if (e.vivo.rec_game_banner_pos_id) {
                    this.vivoconfig.recGameBannerId = e.vivo.rec_game_banner_pos_id;
                  } else {
                    l.default.showLog("warn本地配置数据不包含‘rec_game_banner_pos_id’字段！");
                  }
                  if (e.vivo.native_single_configs) {
                    this.vivoconfig.nativeSingleAdIds = e.vivo.native_single_configs;
                  } else {
                    l.default.showLog("warn本地配置数据不包含‘native_single_configs’字段！");
                  }
                  if (e.vivo.version) {
                    this.vivoconfig.version = e.vivo.version;
                  } else {
                    l.default.showLog("warn:本地配置数据不包含‘version’字段！");
                  }
                  return true;
                } else {
                  l.default.showLog("error本地配置数据不包含‘interstitial_configs’字段！");
                  return false;
                }
              } else {
                l.default.showLog("error本地配置数据不包含‘native_banner_pos_id’字段！");
                return false;
              }
            } else {
              l.default.showLog("error本地配置数据不包含‘banner_pos_id’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘app_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘vivo’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_baidu = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.baidu) {
        if (e.baidu.app_id) {
          this.baiduconfig.appID = e.baidu.app_id;
          if (e.baidu.app_sid) {
            this.baiduconfig.appSID = e.baidu.app_sid;
          } else {
            l.default.showLog("error本地配置数据不包含‘app_sid’字段！");
          }
          if (e.baidu.reward_video_pos_id) {
            this.baiduconfig.videoId = e.baidu.reward_video_pos_id;
            if (e.baidu.banner_pos_id) {
              this.baiduconfig.bannerId = e.baidu.banner_pos_id;
              if (e.baidu.version) {
                this.baiduconfig.version = e.baidu.version;
                if (e.baidu.shares) {
                  if (e.baidu.shares.sy_title) {
                    this.otherconfig.shareTitle = e.baidu.shares.sy_title;
                    if (e.baidu.shares.sy_img) {
                      this.otherconfig.shareImgUrl = e.baidu.shares.sy_img;
                      return true;
                    } else {
                      l.default.showLog("error本地配置数据不包含‘shares.sy_img’字段！");
                      return false;
                    }
                  } else {
                    l.default.showLog("error本地配置数据不包含‘shares.sy_title’字段！");
                    return false;
                  }
                } else {
                  l.default.showLog("error本地配置数据不包含‘shares’字段！");
                  return false;
                }
              } else {
                l.default.showLog("error本地配置数据不包含‘version’字段！");
                return false;
              }
            } else {
              l.default.showLog("error本地配置数据不包含‘banner_pos_id’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘app_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘baidu’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_wifi = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.wifi) {
        if (e.wifi.app_id) {
          this.wifiConfig.appID = e.wifi.app_id;
          if (e.wifi.version) {
            this.wifiConfig.version = e.wifi.version;
            return true;
          } else {
            l.default.showLog("error本地配置数据不包含‘version’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘app_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘baidu’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_douyin = function (t) {
    if (!t) {
      return false;
    }
    var e = JSON.parse(t);
    if (!e) {
      l.default.showLog("warn:本地配置数据不是合法的json数据!");
      return false;
    }
    if (e.toutiao) {
      if (!e.toutiao.app_id) {
        l.default.showLog("error本地配置数据不包含‘app_id’字段！");
        return false;
      }
      this.douyinconfig.appID = e.toutiao.app_id;
      if (!e.toutiao.banner_pos_id) {
        l.default.showLog("error本地配置数据不包含‘banner_pos_id’字段！");
        return false;
      }
      this.douyinconfig.bannerId = e.toutiao.banner_pos_id;
      if (!e.toutiao.reward_video_pos_id) {
        l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
        return false;
      }
      this.douyinconfig.videoId = e.toutiao.reward_video_pos_id;
      if (!e.toutiao.interstitial_pos_id) {
        l.default.showLog("error本地配置数据不包含‘interstitial_pos_id’字段！");
        return false;
      }
      this.douyinconfig.insertId = e.toutiao.interstitial_pos_id;
      if (!e.toutiao.version) {
        l.default.showLog("error本地配置数据不包含‘version’字段！");
        return false;
      }
      this.douyinconfig.version = e.toutiao.version;
      if (!e.toutiao.shares) {
        l.default.showLog("error本地配置数据不包含‘shares’字段！");
        return false;
      }
      if (!e.toutiao.shares.sy_title) {
        l.default.showLog("error本地配置数据不包含‘shares.sy_title’字段！");
        return false;
      }
      this.otherconfig.shareTitle = e.toutiao.shares.sy_title;
      if (!e.toutiao.shares.sy_img) {
        l.default.showLog("error本地配置数据不包含‘shares.sy_img’字段！");
        return false;
      }
      this.otherconfig.shareImgUrl = e.toutiao.shares.sy_img;
    }
    return true;
  };
  t.prototype._init_qq = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.qq) {
        if (e.qq.app_id) {
          this.qqconfig.appID = e.qq.app_id;
          if (e.qq.reward_video_pos_id) {
            this.qqconfig.videoId = e.qq.reward_video_pos_id;
            if (e.qq.banner_pos_id) {
              this.qqconfig.bannerId = e.qq.banner_pos_id;
              if (e.qq.interstitial_pos_id) {
                this.qqconfig.insertId = e.qq.interstitial_pos_id;
                if (e.qq.box_pos_id) {
                  this.qqconfig.boxId = e.qq.box_pos_id;
                  if (e.qq.banner_box_pos_id) {
                    this.qqconfig.bannerBoxId = e.qq.banner_box_pos_id;
                    if (e.qq.shares) {
                      if (e.qq.shares.sy_title) {
                        this.otherconfig.shareTitle = e.qq.shares.sy_title;
                        if (e.qq.shares.sy_img) {
                          this.otherconfig.shareImgUrl = e.qq.shares.sy_img;
                          if (e.qq.version) {
                            this.qqconfig.version = e.qq.version;
                            return true;
                          } else {
                            s.utils.showMsg("error本地配置数据不包含‘version’字段！");
                            return false;
                          }
                        } else {
                          s.utils.showMsg("error本地配置数据不包含‘shares.shareImgUrl’字段！");
                          return false;
                        }
                      } else {
                        s.utils.showMsg("error本地配置数据不包含‘shares.shareTitle’字段！");
                        return false;
                      }
                    } else {
                      s.utils.showMsg("error本地配置数据不包含‘shares’字段！");
                      return false;
                    }
                  } else {
                    s.utils.showMsg("error本地配置数据不包含‘banner_box_pos_id’字段！");
                    return false;
                  }
                } else {
                  s.utils.showMsg("error本地配置数据不包含‘box_pos_id’字段！");
                  return false;
                }
              } else {
                s.utils.showMsg("error本地配置数据不包含‘interstitial_pos_id’字段！");
                return false;
              }
            } else {
              s.utils.showMsg("error本地配置数据不包含‘banner_pos_id’字段！");
              return false;
            }
          } else {
            s.utils.showMsg("error本地配置数据不包含‘reward_video_pos_id’字段！");
            return false;
          }
        } else {
          s.utils.showMsg("error本地配置数据不包含‘app_id’字段！");
          return false;
        }
      } else {
        s.utils.showMsg("error本地配置数据不包含‘qq’字段！");
        return false;
      }
    } else {
      s.utils.showMsg("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_qtt = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e && e.qutoutiao) {
      if (!e.qutoutiao.app_id) {
        l.default.showLog("error本地配置数据不包含‘app_id’字段！");
        return false;
      }
      this.qttconfig.appID = e.qutoutiao.app_id;
      l.default.showLog("this.qttconfig.appID:", this.qttconfig.appID);
      l.default.showLog("configObj.qutoutiao.app_id:", e.qutoutiao.app_id);
      if (!e.qutoutiao.app_key) {
        l.default.showLog("error本地配置数据不包含‘app_key’字段！");
        return false;
      }
      this.qttconfig.appKey = e.qutoutiao.app_key;
      if (!e.qutoutiao.game_name) {
        l.default.showLog("error本地配置数据不包含‘app_key’字段！");
        return false;
      }
      this.qttconfig.gamename = e.qutoutiao.game_name;
    }
    return true;
  };
  t.prototype._bannerLocationStringToEnum = function (t) {
    switch (t) {
      case "home":
        return n.BannerLocation.Home;
      case "game":
        return n.BannerLocation.Game;
      case "level":
        return n.BannerLocation.Level;
      case "skin":
        return n.BannerLocation.Skin;
      case "pause":
        return n.BannerLocation.Pause;
      case "over":
        return n.BannerLocation.Over;
      default:
        return n.BannerLocation.None;
    }
  };
  t.prototype._init_xiaomi = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.xiaomi) {
        if (e.xiaomi.app_id) {
          this.xiaomiConfig.appID = e.xiaomi.app_id;
          if (e.xiaomi.interstitial_pos_id) {
            this.xiaomiConfig.insertId = e.xiaomi.interstitial_pos_id;
            if (e.xiaomi.reward_video_pos_id) {
              this.xiaomiConfig.videoId = e.xiaomi.reward_video_pos_id;
              if (e.xiaomi.banner_pos_id) {
                this.xiaomiConfig.bannerId = e.xiaomi.banner_pos_id;
                if (e.xiaomi.native_banner_pos_id) {
                  this.xiaomiConfig.nativeBannerIds = e.xiaomi.native_banner_pos_id;
                  if (e.xiaomi.native_icon_configs) {
                    this.xiaomiConfig.nativeTryGameIds = e.xiaomi.native_icon_configs;
                  } else {
                    l.default.showLog("error本地配置数据不包含‘native_icon_configs’字段！");
                  }
                  if (e.xiaomi.native_interstitial_pos_id) {
                    this.xiaomiConfig.nativeInsertIds = e.xiaomi.native_interstitial_pos_id;
                    return true;
                  } else {
                    l.default.showLog("error本地配置数据不包含‘native_interstitial_pos_id’字段！");
                    return false;
                  }
                } else {
                  l.default.showLog("error本地配置数据不包含‘native_banner_pos_id’字段！");
                  return false;
                }
              } else {
                l.default.showLog("error本地配置数据不包含‘banner_pos_id’字段！");
                return false;
              }
            } else {
              l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘interstitial_pos_id’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘app_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘xiaomi’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_uc = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.uc) {
        if (e.uc.app_id) {
          this.ucConfig.appID = e.uc.app_id;
          if (e.uc.version) {
            this.ucConfig.version = e.uc.version;
            if (e.uc.shares) {
              if (e.uc.shares.sy_title) {
                this.otherconfig.shareTitle = e.uc.shares.sy_title;
                if (e.uc.shares.sy_img) {
                  this.otherconfig.shareImgUrl = e.uc.shares.sy_img;
                  return true;
                } else {
                  l.default.showLog("error本地配置数据不包含‘shares.shareImgUrl’字段！");
                  return false;
                }
              } else {
                l.default.showLog("error本地配置数据不包含‘shares.shareTitle’字段！");
                return false;
              }
            } else {
              l.default.showLog("error本地配置数据不包含‘shares’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘version’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘app_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘uc’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_cocos = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.cocos) {
        if (e.cocos.app_id) {
          this.cocosConfig.appID = e.cocos.app_id;
          if (e.cocos.reward_video_pos_id) {
            this.cocosConfig.videoId = e.cocos.reward_video_pos_id;
            if (e.cocos.banner_pos_id) {
              this.cocosConfig.bannerId = e.cocos.banner_pos_id;
              if (e.cocos.interstitial_pos_id) {
                this.cocosConfig.insertId = e.cocos.interstitial_pos_id;
                if (e.cocos.shares) {
                  if (e.cocos.shares.sy_title) {
                    this.otherconfig.shareTitle = e.cocos.shares.sy_title;
                    if (e.cocos.shares.sy_img) {
                      this.otherconfig.shareImgUrl = e.cocos.shares.sy_img;
                      return true;
                    } else {
                      l.default.showLog("error本地配置数据不包含‘shares.shareImgUrl’字段！");
                      return false;
                    }
                  } else {
                    l.default.showLog("error本地配置数据不包含‘shares.shareTitle’字段！");
                    return false;
                  }
                } else {
                  l.default.showLog("error本地配置数据不包含‘shares’字段！");
                  return false;
                }
              } else {
                l.default.showLog("error本地配置数据不包含‘interstitial_pos_id’字段！");
                return false;
              }
            } else {
              l.default.showLog("error本地配置数据不包含‘banner_pos_id’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘app_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘cocos’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_native_android = function () {
    if (!s.utils.Tool_Native) {
      return false;
    }
    var t = s.utils.Tool_Native.getNativeData();
    l.default.showLog("原生安卓平台本地配置数据:", t);
    if (!t) {
      l.default.showLog("error : 安卓本地配置数据配置错误！");
      return false;
    }
    var e = JSON.parse(t);
    if (e) {
      if (e.app_id) {
        this.nativeAndroidConfig.appID = e.app_id;
        if (e.version) {
          this.nativeAndroidConfig.version = e.version;
          if (e.channel) {
            this.nativeAndroidConfig.channel = e.channel;
            l.default.showLog("原生平台渠道号 channel=" + e.channel);
            return true;
          } else {
            l.default.showLog("error本地配置数据不包含‘app_id’字段！");
            return false;
          }
        } else {
          s.utils.showMsg("error本地配置数据不包含‘version’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘app_id’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_native_ios = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.ios.app_id) {
        this.nativeIoSConfig.appID = e.ios.app_id;
        if (e.ios.reward_video_pos_id) {
          this.nativeIoSConfig.videoId = e.ios.reward_video_pos_id;
          if (e.ios.version) {
            this.nativeIoSConfig.version = e.ios.version;
            if (e.ios.banner_pos_id) {
              this.nativeIoSConfig.bannerId = e.ios.banner_pos_id;
              if (e.ios.interstitial_pos_id) {
                this.nativeIoSConfig.insertId = e.ios.interstitial_pos_id;
                return true;
              } else {
                l.default.showLog("error本地配置数据不包含‘interstitial_pos_id’字段！");
                return false;
              }
            } else {
              l.default.showLog("error本地配置数据不包含‘banner_pos_id’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘version’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘app_id’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_bili = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.bili.shares.sy_title) {
        this.otherconfig.shareTitle = e.bili.shares.sy_title;
        if (e.bili.shares.sy_img) {
          this.otherconfig.shareImgUrl = e.bili.shares.sy_img;
          return true;
        } else {
          l.default.showLog("error本地配置数据不包含‘shares.sy_img’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘shares.sy_title’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_kwai = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.kwai.app_id) {
        this.kwaiConfig.appID = e.kwai.app_id;
        if (e.kwai.reward_video_pos_id) {
          this.kwaiConfig.videoId = e.kwai.reward_video_pos_id;
          if (e.kwai.interstitial_pos_id) {
            this.kwaiConfig.insertId = e.kwai.interstitial_pos_id;
          } else {
            l.default.showLog("error本地配置数据不包含‘interstitial_pos_id’字段！");
          }
          if (e.kwai.version) {
            this.kwaiConfig.version = e.kwai.version;
            if (e.kwai.shares) {
              if (e.kwai.shares.sy_title) {
                this.otherconfig.shareTitle = e.kwai.shares.sy_title;
                if (e.kwai.shares.sy_img) {
                  this.otherconfig.shareImgUrl = e.kwai.shares.sy_img;
                  if (e.kwai.shares.sy_icon) {
                    this.otherconfig.shareIcon = e.kwai.shares.sy_icon;
                    if (e.kwai.shares.sy_desc) {
                      this.otherconfig.shareDesc = e.kwai.shares.sy_desc;
                      return true;
                    } else {
                      l.default.showLog("error本地配置数据不包含‘shares.sy_desc’字段！");
                      return false;
                    }
                  } else {
                    l.default.showLog("error本地配置数据不包含‘shares.sy_icon");
                    return false;
                  }
                } else {
                  l.default.showLog("error本地配置数据不包含‘shares.sy_img’字段！");
                  return false;
                }
              } else {
                l.default.showLog("error本地配置数据不包含‘shares.sy_title’字段！");
                return false;
              }
            } else {
              l.default.showLog("error本地配置数据不包含‘shares’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘version’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘app_id’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_facebook = function () {
    l.default.showLog("success本地配置数据验证完成!");
    return true;
  };
  t.prototype._init_hago = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.hago.app_id) {
        this.hagoConfig.appID = e.hago.app_id;
        if (e.hago.reward_video_pos_id) {
          this.hagoConfig.videoId = e.hago.reward_video_pos_id;
          if (e.hago.version) {
            this.hagoConfig.version = e.hago.version;
            return true;
          } else {
            l.default.showLog("error本地配置数据不包含‘version’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘app_id’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_huawei = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.huawei.app_id) {
        this.huaweiConfig.appID = e.huawei.app_id;
        if (e.huawei.reward_video_pos_id) {
          this.huaweiConfig.videoId = e.huawei.reward_video_pos_id;
          if (e.huawei.banner_pos_id) {
            this.huaweiConfig.bannerId = e.huawei.banner_pos_id;
            if (e.huawei.native_banner_pos_id) {
              this.huaweiConfig.nativeBannerIds = e.huawei.native_banner_pos_id;
            } else {
              l.default.showLog("error本地配置数据不包含‘native_banner_pos_id’字段！");
            }
            if (e.huawei.native_interstitial_pos_id) {
              this.huaweiConfig.nativeInsertIds = e.huawei.native_interstitial_pos_id;
            } else {
              l.default.showLog("error本地配置数据不包含‘native_interstitial_pos_id’字段！");
            }
            if (e.huawei.native_icon_configs) {
              this.huaweiConfig.nativeTryGameIds = e.huawei.native_icon_configs;
            } else {
              l.default.showLog("error本地配置数据不包含‘native_icon_configs’字段！");
            }
            if (e.huawei.native_splash_id) {
              this.huaweiConfig.nativeSplashId = e.huawei.native_splash_id;
            } else {
              l.default.showLog("error本地配置数据不包含‘native_splash_id’字段！");
            }
            if (e.huawei.version) {
              this.huaweiConfig.version = e.huawei.version;
              return true;
            } else {
              l.default.showLog("error本地配置数据不包含‘version’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘banner_pos_id’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘app_id’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_alipay = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.alipay.app_id) {
        this.alipayConfig.appID = e.alipay.app_id;
        if (e.alipay.reward_video_pos_id) {
          this.alipayConfig.videoId = e.alipay.reward_video_pos_id;
          if (e.alipay.interstitial_pos_id) {
            this.alipayConfig.insertId = e.alipay.interstitial_pos_id;
            if (e.alipay.version) {
              this.alipayConfig.version = e.alipay.version;
              return true;
            } else {
              l.default.showLog("error本地配置数据不包含‘version’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘interstitial_pos_id’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘reward_video_pos_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘app_id’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_cyh5 = function (t) {
    if (!t) {
      return false;
    }
    l.default.showLog("本地配置数据:", t);
    var e = JSON.parse(t);
    if (e) {
      if (e.chuanyin_h5.app_key) {
        this.chuanYinWebConfig.appKey = e.chuanyin_h5.app_key;
        if (e.chuanyin_h5.ga_id) {
          this.chuanYinWebConfig.ga_id = e.chuanyin_h5.ga_id;
          if (e.chuanyin_h5.client_id) {
            this.chuanYinWebConfig.client_id = e.chuanyin_h5.client_id;
            if (e.chuanyin_h5.version) {
              this.chuanYinWebConfig.version = e.chuanyin_h5.version;
              if (e.chuanyin_h5.test_ad_model) {
                this.chuanYinWebConfig.test_ad_model = e.chuanyin_h5.test_ad_model;
                return true;
              } else {
                l.default.showLog("error本地配置数据不包含‘test_ad_model’字段！");
                return false;
              }
            } else {
              l.default.showLog("error本地配置数据不包含‘version’字段！");
              return false;
            }
          } else {
            l.default.showLog("error本地配置数据不包含‘client_id’字段！");
            return false;
          }
        } else {
          l.default.showLog("error本地配置数据不包含‘ga_id’字段！");
          return false;
        }
      } else {
        l.default.showLog("error本地配置数据不包含‘app_key’字段！");
        return false;
      }
    } else {
      l.default.showLog("error本地配置数据不是合法的json数据!");
      return false;
    }
  };
  t.prototype._init_gameBridgeWeb = function () {
    return true;
  };
  o([u({
    type: j,
    tooltip: "其他配置",
    displayName: "其他配置"
  })], t.prototype, "otherconfig", undefined);
  return o([d("CommonConfig")], t);
}();
exports.default = Y;