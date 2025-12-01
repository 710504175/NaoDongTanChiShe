var o = this && this.__awaiter || function (t, e, i, o) {
  return new (i || (i = Promise))(function (n, a) {
    function s(t) {
      try {
        l(o.next(t));
      } catch (e) {
        a(e);
      }
    }
    function r(t) {
      try {
        l(o.throw(t));
      } catch (e) {
        a(e);
      }
    }
    function l(t) {
      var e;
      if (t.done) {
        n(t.value);
      } else {
        (e = t.value, e instanceof i ? e : new i(function (t) {
          t(e);
        })).then(s, r);
      }
    }
    l((o = o.apply(t, e || [])).next());
  });
};
var n = this && this.__generator || function (t, e) {
  var i;
  var o;
  var n;
  var a;
  var s = {
    label: 0,
    sent: function () {
      if (1 & n[0]) {
        throw n[1];
      }
      return n[1];
    },
    trys: [],
    ops: []
  };
  a = {
    next: r(0),
    throw: r(1),
    return: r(2)
  };
  if (typeof Symbol == "function") {
    a[Symbol.iterator] = function () {
      return this;
    };
  }
  return a;
  function r(t) {
    return function (e) {
      return l([t, e]);
    };
  }
  function l(a) {
    if (i) {
      throw new TypeError("Generator is already executing.");
    }
    for (; s;) {
      try {
        i = 1;
        if (o && (n = 2 & a[0] ? o.return : a[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, a[1])).done) {
          return n;
        }
        o = 0;
        if (n) {
          a = [2 & a[0], n.value];
        }
        switch (a[0]) {
          case 0:
          case 1:
            n = a;
            break;
          case 4:
            s.label++;
            return {
              value: a[1],
              done: false
            };
          case 5:
            s.label++;
            o = a[1];
            a = [0];
            continue;
          case 7:
            a = s.ops.pop();
            s.trys.pop();
            continue;
          default:
            if (!(n = (n = s.trys).length > 0 && n[n.length - 1]) && (a[0] === 6 || a[0] === 2)) {
              s = 0;
              continue;
            }
            if (a[0] === 3 && (!n || a[1] > n[0] && a[1] < n[3])) {
              s.label = a[1];
              break;
            }
            if (a[0] === 6 && s.label < n[1]) {
              s.label = n[1];
              n = a;
              break;
            }
            if (n && s.label < n[2]) {
              s.label = n[2];
              s.ops.push(a);
              break;
            }
            if (n[2]) {
              s.ops.pop();
            }
            s.trys.pop();
            continue;
        }
        a = e.call(t, s);
      } catch (r) {
        a = [6, r];
        o = 0;
      } finally {
        i = n = 0;
      }
    }
    if (5 & a[0]) {
      throw a[1];
    }
    return {
      value: a[0] ? a[1] : undefined,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MiniGameSDK = undefined;
var a = require("./WYUtils");
var s = function () {
  function t() {}
  t.init = function (t) {
    return o(this, undefined, undefined, function () {
      var e;
      return n(this, function (i) {
        switch (i.label) {
          case 0:
            return [3, 7];
          case 1:
            i.trys.push([1, 5,, 6]);
            return [4, a.loadJsAsync("https://sdk.minigame.vip/js/1.1.1/minigame.js")];
          case 2:
            i.sent();
            return [4, minigame.initializeAsync()];
          case 3:
            i.sent();
            return [4, minigame.startGameAsync()];
          case 4:
            i.sent();
            this.isInited = true;
            if (t) {
              t();
            }
            return [3, 6];
          case 5:
            e = i.sent();
            console.error("minigame init error: ", e.message);
            return [3, 6];
          case 6:
            return [2];
          case 7:
            if (typeof minigame == "undefined" || typeof MiniGameAds == "undefined") {
              console.error("minigame sdk not found");
              return [2];
            } else {
              this.isInited = true;
              if (t) {
                t();
              }
              return [2];
            }
        }
      });
    });
  };
  t.showRewardedVideo = function (t) {
    var e = this;
    if (!this.isInited) {
      if (t) {
        t(false);
      }
      return void console.log("===> minigame not inited");
    }
    if (this.pauseSound) {
      this.pauseSound();
    }
    MiniGameAds.showRewardedVideo().then(function () {
      if (e.resumeSound) {
        e.resumeSound();
      }
      if (t) {
        t(true);
      }
    }).catch(function (i) {
      if (e.resumeSound) {
        e.resumeSound();
      }
      if (t) {
        t(false);
      }
      console.error("minigame showRewardedVideo error: ", i.message);
    });
  };
  t.showInterstitial = function (t) {
    var e = this;
    if (!this.isInited) {
      if (t) {
        t(false);
      }
      return void console.log("===> minigame not inited");
    }
    if (this.pauseSound) {
      this.pauseSound();
    }
    MiniGameAds.showInterstitial().then(function () {
      if (e.resumeSound) {
        e.resumeSound();
      }
      if (t) {
        t(true);
      }
    }).catch(function (i) {
      if (e.resumeSound) {
        e.resumeSound();
      }
      if (t) {
        t(false);
      }
      console.error("minigame showRewardedVideo error: ", i.message);
    });
  };
  t.showBanner = function () {
    if (this.isInited) {
      MiniGameAds.showBanner().then(function () {
        console.info("minigame showBanner success");
      }).catch(function (t) {
        console.error("minigame showBanner error: ", t.message);
      });
    } else {
      console.log("===> minigame not inited");
    }
  };
  t.hideBanner = function () {
    if (this.isInited) {
      MiniGameAds.hideBanner().then(function () {
        console.info("minigame hideBanner success");
      }).catch(function (t) {
        console.error("minigame hideBanner error: ", t.message);
      });
    } else {
      console.log("===> minigame not inited");
    }
  };
  t.getLocale = function () {
    if (this.isInited) {
      return minigame.getLocale();
    } else {
      console.log("===> minigame not inited");
      return "zh-CN";
    }
  };
  t.onGameEvent = function (t, e) {
    if (this.isInited) {
      MiniGameAnalytics.onGameEvent(t, e);
    } else {
      console.log("===> minigame not inited");
    }
  };
  t.onPaymentReady = function (t) {
    if (this.isInited) {
      var e = this;
      minigame.payments.onReady(function () {
        e.isPaymentReady = true;
        minigame.payments.getPurchasesAsync().then(function (e) {
          console.log(e);
          e.forEach(function (e) {
            minigame.payments.consumePurchaseAsync(e.purchaseToken).then(function () {
              console.log("consume purchase " + e.productID + " success");
              if (t) {
                t(e.productID, true);
              }
            }).catch(function (i) {
              if (t) {
                t(e.productID, false);
              }
              console.error("consume purchase " + e.productID + " failed: " + i.message);
            });
          });
        }).catch(function (t) {
          console.error("get purchases failed: " + t.message);
        });
      });
    } else {
      console.log("===> minigame not inited");
    }
  };
  t.addProduct = function (t) {
    minigame.payments.addProduct(t);
  };
  t.onPurchase = function (t, e) {
    if (this.isInited && this.isPaymentReady) {
      minigame.payments.purchaseAsync(t).then(function (t) {
        console.log("purchase " + t.productID + " success");
        minigame.payments.consumePurchaseAsync(t.purchaseToken).then(function () {
          console.log("consume purchase " + t.productID + " success");
          if (e) {
            e(t.productID, true);
          }
        }).catch(function (i) {
          console.error("consume purchase " + t.productID + " failed: " + i.message);
          if (e) {
            e(t.productID, false);
          }
        });
      }).catch(function (i) {
        console.error("purchase " + t.productID + " failed: " + i.message);
        if (e) {
          e(t.productID, false);
        }
      });
    } else {
      console.log("===> minigame not inited or payment is not ready!");
    }
  };
  t.onShare = function (t, e) {
    if (this.isInited) {
      minigame.shareAsync(t).then(function () {
        if (e) {
          e(true);
        }
      }).catch(function () {
        if (e) {
          e(false);
        }
      });
    } else {
      console.log("===> minigame not inited");
    }
  };
  t.createShortcut = function (t) {
    if (this.isInited) {
      minigame.canCreateShortcutAsync().then(function (e) {
        if (e) {
          minigame.createShortcutAsync().then(function () {
            console.info("call createShortcutAsync done");
            t(true);
          }).catch(function (e) {
            console.info("call createShortcutAsync fail: ", e);
            t(false);
          });
        }
      }).catch(function (e) {
        console.info("canCreateShortcut fail: ", e);
        t(false);
      });
    } else {
      console.log("===> minigame not inited");
    }
  };
  t.isInited = false;
  t.isPaymentReady = false;
  return t;
}();
exports.MiniGameSDK = s;