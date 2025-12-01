var i = require("./polyglot.min");
var o = null;
function n(t) {
  return window.i18n.languages[t];
}
function a(t) {
  if (t) {
    if (o) {
      o.replace(t);
    } else {
      o = new i({
        phrases: t,
        allowMissing: true
      });
    }
  }
}
if (!window.i18n) {
  window.i18n = {
    languages: {},
    curLang: ""
  };
}
module.exports = {
  init: function (t) {
    if (t !== window.i18n.curLang) {
      var e = n(t) || {};
      window.i18n.curLang = t;
      a(e);
      this.inst = o;
    }
  },
  t: function (t, e) {
    if (o) {
      return o.t(t, e);
    }
  },
  inst: o,
  updateSceneRenderers: function () {
    for (var t = cc.director.getScene().children, e = [], i = 0; i < t.length; ++i) {
      var o = t[i].getComponentsInChildren("LocalizedLabel");
      Array.prototype.push.apply(e, o);
    }
    for (var n = 0; n < e.length; ++n) {
      var a = e[n];
      if (a.node.active) {
        a.updateLabel();
      }
    }
    for (var s = [], r = 0; r < t.length; ++r) {
      var l = t[r].getComponentsInChildren("LocalizedSprite");
      Array.prototype.push.apply(s, l);
    }
    for (var c = 0; c < s.length; ++c) {
      var d = s[c];
      if (d.node.active) {
        d.updateSprite(window.i18n.curLang);
      }
    }
  }
};