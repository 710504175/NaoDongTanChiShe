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
exports.BannerLocationToEnum = exports.BannerLocationToString = exports.AttributedValue = exports.PayType = exports.NotifyType = exports.AttributedKey = exports.AttributedType = exports.AldEventType = exports.AldStageType = exports.ViewLocation = exports.BannerLocation = exports.VibrateType = exports.SubLocation = exports.LevelStatus = exports.YZ_Reward = exports.RewardType = exports.BeForGameOverAdId = undefined;
var n;
var a = cc._decorator;
var s = a.ccclass;
a.property;
(function (t) {
  t.None = "none";
  t.SharePanel = "share_panel";
  t.GoldBox = "gold_box";
  t.Turntable = "turntable";
  t.CreateShortCut = "create_short_cut";
  t.RecGame = "rec_game";
  t.LuckBox = "luck_box";
  t.SyncShow = "sync_show";
  t.CustomAd = "custom_ad";
})(exports.BeForGameOverAdId || (exports.BeForGameOverAdId = {}));
(function (t) {
  t.Gold = "gold";
  t.Skin = "Skin";
})(n = exports.RewardType || (exports.RewardType = {}));
var r;
var l = function () {
  function t() {
    this.rewardType = n.Gold;
    this.rewardValue = 0;
  }
  return o([s("YZ_Reward")], t);
}();
exports.YZ_Reward = l;
(function (t) {
  t.GameStart = "start";
  t.GameWin = "complete";
  t.GameFail = "fail";
  t.GameSkip = "skip";
})(exports.LevelStatus || (exports.LevelStatus = {}));
(function (t) {
  t.isReward = "isReward";
  t.isQCross = "isQCross";
  t.isMoreGame = "isMoreGame";
  t.isStatement = "isStatement";
  t.isTryGame = "isTryGame";
  t.isYzBanner = "isYzBanner";
  t.isScrollbar = "isScrollbar";
  t.isGameExitDialog = "isGameExitDialog";
  t.isBoxInsertAd = "isBoxInsertAd";
  t.isBeforGameOverAd = "isBeforGameOverAd";
  t.isVerticalPanel = "isVerticalPanel";
})(exports.SubLocation || (exports.SubLocation = {}));
(function (t) {
  t.Short = "short";
  t.Long = "long";
})(exports.VibrateType || (exports.VibrateType = {}));
(function (t) {
  t[t.None = 0] = "None";
  t[t.Home = 1] = "Home";
  t[t.Level = 2] = "Level";
  t[t.Skin = 3] = "Skin";
  t[t.Game = 4] = "Game";
  t[t.Pause = 5] = "Pause";
  t[t.Over = 6] = "Over";
})(r = exports.BannerLocation || (exports.BannerLocation = {}));
(function (t) {
  t[t.None = 0] = "None";
  t[t.sign = 1] = "sign";
  t[t.trySkin = 2] = "trySkin";
  t[t.box = 3] = "box";
  t[t.over = 4] = "over";
  t[t.failBox = 5] = "failBox";
  t[t.successBox = 6] = "successBox";
  t[t.winPanel = 7] = "winPanel";
  t[t.turntable = 8] = "turntable";
})(exports.ViewLocation || (exports.ViewLocation = {}));
(function (t) {
  t.Start = "StartGame";
  t.Running = "Running";
  t.GameWin = "GameWin";
  t.GameFail = "GameFail";
})(exports.AldStageType || (exports.AldStageType = {}));
(function (t) {
  t.TrailSkinClick = "皮肤试用点击";
  t.TrailSkinSuccess = "皮肤试用成功";
  t.TrailSkinFail = "皮肤试用失败";
  t.SkipLevelClick = "点击跳过关卡";
  t.SkipLevelSuccess = "跳过关卡成功";
  t.SkipLevelFail = "跳过关卡失败";
  t.GameOverDoubleGoldClick = "点击游戏结束双倍获取金币";
  t.GameOverDoubleGoldSuccess = "游戏结束双倍获取金币成功";
  t.GameOverDoubleGoldFail = "游戏结束双倍获取金币失败";
  t.SignDoubleGoldClick = "点击签到双倍领取";
  t.SignDoubleGoldSuccess = "签到双倍领取成功";
  t.SignDoubleGoldFail = "签到双倍领取失败";
  t.GameOverDoubleStarClick = "点击游戏结束晋级三星";
  t.GameOverDoubleStarSuccess = "游戏结束晋级三星成功";
  t.GameOverDoubleStarFail = "游戏结束晋级三星失败";
  t.GameVersion = "游戏版本";
  t.LoadSkinScene = "进入皮肤场景";
  t.PaySkin = "购买皮肤成功";
})(exports.AldEventType || (exports.AldEventType = {}));
(function (t) {
  t[t.Active = 0] = "Active";
  t[t.GameAddiction = 25] = "GameAddiction";
})(exports.AttributedType || (exports.AttributedType = {}));
(function (t) {
  t.Active = "active";
  t.GameAddiction = "game_addiction";
})(exports.AttributedKey || (exports.AttributedKey = {}));
(function (t) {
  t.Normal = "normal";
  t.SendPay = "send_pay";
  t.PaySuccess = "pay_success";
  t.PayFail = "pay_fail";
})(exports.NotifyType || (exports.NotifyType = {}));
(exports.PayType || (exports.PayType = {})).RemoveAd = "remove_ad";
(function (t) {
  t.Active = "active";
  t.UserClickInsertAdAction = "user_click_insert_ad_action";
  t.PlayLevelCountAction = "play_level_count_action";
  t.PassLevelCountAction = "pass_level_count_action";
  t.InsertAdFirstShowAction = "insert_ad_first_show_action";
  t.GameTimeAction = "game_time_action";
})(exports.AttributedValue || (exports.AttributedValue = {}));
exports.BannerLocationToString = function (t) {
  return ["none", "home", "level", "skin", "game", "pause", "over"][t];
};
exports.BannerLocationToEnum = function (t) {
  for (var e = ["none", "home", "level", "skin", "game", "pause", "over"], i = 0; i < e.length; i++) {
    if (e[i] == t) {
      return i;
    }
  }
  return r.None;
};
var c = function () {
  function t() {}
  t.SERVER_VERSION = "v1";
  t.ST_UID = "UID";
  t.ST_SERVICE_UID = "SERVICE_UID";
  t.ST_SOURCE = "SOURCE";
  t.ST_RED_BAG_PROGRESS = "YZ_RED_BAG_PROGRESS";
  t.ST_RED_BAG_TOTAL_PROGRESS = "YZ_RED_BAG_TOTAL_PROGRESS";
  t.ST_RED_BAG_BALANCE = "YZ_RED_BAG_BALANCE";
  t.ST_RED_BAG_TOTAL_MONEY = "YZ_RED_BAG_TOTAL_MONEY";
  t.ST_FREE_RED_BAG_TIME = "YZ_ST_FREE_RED_BAG_TIME";
  t.ST_LAST_OPEN_LEVEL = "YZ_ST_LAST_OPEN_LEVEL";
  t.ST_GET_BOX_REWARD_COUNT = "YZ_GET_BOX_REWARD_COUNT";
  t.ST_REMOVE_AD = "ST_REMOVE_AD";
  t.YZ_EventCommon = "YZ_EventCommon";
  t.YZ_PrivacyClose = "YZ_PrivacyClose";
  t.EC_ServerInit = "ServerInit";
  t.YZ_PAY_MESSAGE = "YZ_PAY_MESSAGE";
  t.YZ_PAY_SUCCESS = "YZ_PAY_SUCCESS";
  t.YZ_PAY_FAIL = "YZ_PAY_FAIL";
  t.YZ_AD_MESSAGE = "YZ_AD_MESSAGE";
  t.EC_RealNameAuthPanelClose = "RealNameAuthPanelClose";
  t.EC_ServerDataLoadSuccess = "ServerDataLoadSuccess";
  t.YZ_NativeAdClick = "YZ_NativeAdClick";
  t.EC_OnHide = "EventOnHide";
  t.EC_BannerHide = "EC_BannerHide";
  t.EC_BannerShow = "EC_BannerShow";
  t.EC_OnShow = "EventOnShow";
  t.YZ_GAME_YSXY = "YZ_GAME_YSXY";
  t.ST_IS_REPORT_USER_ACTIVE = "ST_IS_REPORT_USER_ACTIVE";
  t.ST_IS_REPORT_GAME_ADDICTION = "ST_IS_REPORT_GAME_ADDICTION";
  t.ST_LUANCH_TYPE = "ST_LUANCH_TYPE";
  t.ST_LUANCH_DATA = "ST_LUANCH_DATA";
  t.ST_LOGIN_SUCCESS = "ST_LOGIN_SUCCESS";
  t.ST_LOGIN_FAIL = "ST_LOGIN_FAIL";
  t.ST_DEVICE_ID = "ST_DEVICE_ID";
  t.ST_UUID = "ST_UUID";
  t.ST_YOUWAN_UID = "ST_YOUWAN_UID";
  t.ST_GET_DEVICE_ID = "ST_GET_DEVICE_ID";
  return o([s], t);
}();
exports.default = c;