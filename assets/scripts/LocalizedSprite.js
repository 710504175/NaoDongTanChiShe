var i = require("./SpriteFrameSet");
cc.Class({
  extends: cc.Component,
  editor: {
    executeInEditMode: true,
    inspector: "packages://i18n/inspector/localized-sprite.js",
    menu: "i18n/LocalizedSprite"
  },
  properties: {
    spriteFrameSet: {
      default: [],
      type: i
    }
  },
  onLoad: function () {
    this.fetchRender();
  },
  fetchRender: function () {
    var t = this.getComponent(cc.Sprite);
    if (t) {
      this.sprite = t;
      return void this.updateSprite(window.i18n.curLang);
    }
  },
  getSpriteFrameByLang: function (t) {
    for (var e = 0; e < this.spriteFrameSet.length; ++e) {
      if (this.spriteFrameSet[e].language === t) {
        return this.spriteFrameSet[e].spriteFrame;
      }
    }
  },
  updateSprite: function (t) {
    if (this.sprite) {
      var e = this.getSpriteFrameByLang(t);
      if (!e && this.spriteFrameSet[0]) {
        e = this.spriteFrameSet[0].spriteFrame;
      }
      this.sprite.spriteFrame = e;
    } else {
      cc.error("Failed to update localized sprite, sprite component is invalid!");
    }
  }
});