var o;
var n;
var a = (o = require("./PlatUtils")) && o.__esModule ? o : {
  default: o
};
var s = require("./Utils");
var r = require;
var l = exports;
n = function (t, e) {
  return (n = Object.setPrototypeOf || {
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
var c = function (t, e) {
  function i() {
    this.constructor = t;
  }
  n(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var d = function (t, e, i, o) {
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
Object.defineProperty(l, "__esModule", {
  value: true
});
var u = r("DRes");
var h = r("DSave");
var f = r("GameRun");
r("SdkCtrl");
r("LanguageData");
var _ = cc._decorator;
var p = _.ccclass;
var g = _.property;
var v = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.bar_loading = null;
    e.loadProgMax = 10;
    e.loadProgShow = 0;
    e.loadProgCur = [];
    e.loadStep = 0;
    e.Ndjkzg = null;
    e.Ndjkzg_ov = null;
    e.NdAge = null;
    e.Ndlogo_ov = null;
    return e;
  }
  c(e, t);
  e.prototype.onEnable = function () {
    this.loadProgMax = 40;
    this.loadProgShow = 0;
    this.bar_loading.progress = 0;
    this.loadStep = 0;
    this.bar_loading.node.opacity = 255;
    f.default.getConfigFromServer();
    f.default.load_bundles();
    s.utils.showPrivacyPanel();
    s.utils.registerServerInitEvent(function () {
      console.log("组件初始化成功!!");
    });
    if (a.default.IsWechat) {
      this.Ndjkzg.active = true;
    }
    if (a.default.IsOPPO || a.default.IsVIVO) {
      this.Ndlogo_ov.active = true;
      this.NdAge.active = this.Ndjkzg_ov.active = true;
    }
  };
  e.prototype.loadResources = function () {
    var t = this;
    this.loadProgCur.push(0);
    u.DRes.load_json(function (e) {
      t.loadProgCur[0] = Math.floor(25 * e);
    }, function () {
      t.loadProgMax += 20;
    });
    this.loadProgCur.push(0);
    u.DRes.load_images(function (e) {
      t.loadProgCur[1] = Math.floor(25 * e);
    }, function () {
      t.loadProgMax += 20;
    });
    this.loadProgCur.push(0);
    u.DRes.load_atlas(function (e) {
      t.loadProgCur[2] = Math.floor(25 * e);
    }, function () {
      t.loadProgMax += 1;
    });
    this.loadProgCur.push(0);
    u.DRes.load_musics(function (e) {
      t.loadProgCur[3] = Math.floor(25 * e);
    }, function () {
      t.loadProgMax += 20;
    });
  };
  e.prototype.update = function () {
    var t = this;
    if (this.loadStep == 0) {
      if (f.default.isLoadOver_bundles()) {
        this.loadStep = 1;
      }
    } else if (this.loadStep == 1) {
      this.loadStep = 2;
      this.loadResources();
    } else if (!(this.loadStep == 2)) {
      if (this.loadStep == 100) {
        this.loadStep = 199;
        cc.tween(this.bar_loading.node).to(0.2, {
          opacity: 0
        }).call(function () {
          t.loadStep = 101;
        }).start();
      } else if (this.loadStep == 101) {
        this.loadStep = 199;
        h.DBase.setPrivacyAgree(true);
        this.loadStep = 103;
        cc.director.loadScene("Game");
      }
    }
    if (this.loadStep < 100) {
      this.loadProgShow += 3;
      for (var e = 10, i = 0; i < this.loadProgCur.length; i++) {
        e += this.loadProgCur[i];
      }
      if (e < this.loadProgMax) {
        e = this.loadProgMax;
      }
      if (this.loadProgShow >= 100) {
        this.loadProgShow = 100;
        if (this.loadStep == 2) {
          this.loadStep = 100;
          h.default.loadAll();
        }
      } else if (this.loadProgShow > this.loadProgMax) {
        this.loadProgShow = this.loadProgMax;
      }
      this.bar_loading.progress = this.loadProgShow / 100;
    }
  };
  e.prototype.onClick_start = function () {
    if (this.loadStep == 102) {
      this.loadStep = 103;
      cc.director.loadScene("Game");
    }
  };
  d([g(cc.ProgressBar)], e.prototype, "bar_loading", undefined);
  d([g(cc.Node)], e.prototype, "Ndjkzg", undefined);
  d([g(cc.Node)], e.prototype, "Ndjkzg_ov", undefined);
  d([g(cc.Node)], e.prototype, "NdAge", undefined);
  d([g(cc.Node)], e.prototype, "Ndlogo_ov", undefined);
  return d([p], e);
}(cc.Component);
l.default = v;