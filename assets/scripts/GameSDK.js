window.GameSDK = {
  callBacks: {},
  callNative: function (t, e) {
    e = e == null ? "" : JSON.stringify(e);
    loadRuntime().callCustomCommand({
      success: function (t) {
        console.log("success:", t);
      },
      fail: function (t) {
        console.log("fail:", t);
      }
    }, t, e);
  },
  nativeCallback: function (t, e) {
    var i = this.callBacks[t];
    if (i) {
      i(JSON.parse(e));
    }
  },
  registerCallback: function (t, e) {
    this.callBacks[t] = e;
  },
  setOnInitCB: function (t) {
    this.registerCallback("onInit", t);
  },
  setOnRoomInfoCB: function (t) {
    this.registerCallback("onRoomInfo", t);
  },
  setOnReadyCB: function (t) {
    this.registerCallback("onReady", t);
  },
  setOnStartCB: function (t) {
    this.registerCallback("onStart", t);
  },
  setOnMessageCB: function (t) {
    this.registerCallback("onMessage", t);
  },
  setOnFinishCB: function (t) {
    this.registerCallback("onFinish", t);
  },
  setOnAudioCB: function (t) {
    this.registerCallback("onAudio", t);
  },
  setOnResumeCB: function (t) {
    this.registerCallback("onResume", t);
  },
  setOnPauseCB: function (t) {
    this.registerCallback("onPause", t);
  },
  setOnPayCB: function (t) {
    this.registerCallback("onPay", t);
  },
  init: function (t) {
    var e = {
      gameId: t
    };
    this.callNative("init", e);
  },
  quit: function (t) {
    var e = {
      reason: t
    };
    this.callNative("quit", e);
  },
  getRoomInfo: function () {
    this.callNative("getRoomInfo");
  },
  finish: function (t) {
    var e = {
      result: t
    };
    this.callNative("finish", e);
  },
  setOrientation: function (t) {
    var e = {
      orientation: t
    };
    this.callNative("setOrientation", e);
  },
  setAudio: function (t, e) {
    var i = {
      enable: t,
      volume: e
    };
    this.callNative("setAudio", i);
  },
  setMic: function (t, e) {
    var i = {
      enable: t,
      volume: e
    };
    this.callNative("setMic", i);
  },
  setLoadProgress: function (t) {
    var e = {
      progress: t
    };
    this.callNative("setLoadProgress", e);
  },
  hideLoadProgress: function () {
    this.callNative("hideLoadProgress", {});
  },
  ready: function (t) {
    var e = {
      userData: t
    };
    this.callNative("ready", e);
  },
  broadcast: function (t, e) {
    if (e == null) {
      e = 0;
    }
    var i = {
      message: t,
      includeMe: e
    };
    this.callNative("broadcast", i);
  },
  gameOver: function (t) {
    var e = {
      result: t
    };
    this.callNative("gameOver", e);
  },
  pay: function (t, e, i, o, n, a) {
    var s = {
      orderId: t,
      goodsName: e,
      goodsDesc: i,
      orderAmount: o,
      extension: n,
      notifyURL: a
    };
    this.callNative("pay", s);
  }
};