var o;
var n = require("./Language");
var a = require;
var s = exports;
o = function (t, e) {
  return (o = Object.setPrototypeOf || {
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
var r = function (t, e) {
  function i() {
    this.constructor = t;
  }
  o(t, e);
  t.prototype = e === null ? Object.create(e) : (i.prototype = e.prototype, new i());
};
var l = function (t, e, i, o) {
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
Object.defineProperty(s, "__esModule", {
  value: true
});
var c = a("DConfig");
var d = a("DRes");
var u = a("DSave");
var h = a("GameRun");
var f = a("UIMgr");
var _ = cc._decorator;
var p = _.ccclass;
var g = _.property;
var v = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.btnMain = null;
    e.btnUse = null;
    e.ndBg_nor = null;
    e.ndBg_dragon = null;
    e.ndBg_Eagle = null;
    e.ndBg_Turtle = null;
    e.btn_Bg = [];
    e.ndSelected = null;
    e.lbName = null;
    e.spName = null;
    e.armShow = null;
    e.ndIconGold = null;
    e.ndIconDiamond = null;
    e.ndIconSign1 = null;
    e.ndIconSign2 = null;
    e.ndIconGot = null;
    e.ndIconUsed = null;
    e.lbPrice = null;
    e.ndBuy = null;
    e._skinIdx = 0;
    e._clickCB = null;
    return e;
  }
  r(e, t);
  e.prototype.setInfo = function (t, e) {
    this._skinIdx = t;
    this._clickCB = e;
    var i = 0;
    i = t == c.aw.SnakeSkin.Dragon || t == c.aw.SnakeSkin.Dragon2 ? 1 : i;
    i = t == c.aw.SnakeSkin.Eagle || t == c.aw.SnakeSkin.Eagle2 ? 2 : i;
    i = t == c.aw.SnakeSkin.Turtle || t == c.aw.SnakeSkin.Turtle2 ? 3 : i;
    this.ndBg_nor.active = i == 0;
    this.ndBg_dragon.active = i == 1;
    this.ndBg_Eagle.active = i == 2;
    this.ndBg_Turtle.active = i == 3;
    this.btnUse.node.getComponent(cc.Sprite).spriteFrame = this.btn_Bg[i];
    var o = n.languageSelect.curLanguage;
    this.spName.spriteFrame = d.DRes.getImage_snakeSkinName(this._skinIdx, 2, o);
    this.refreshShow();
    this.setSelected(false);
  };
  e.prototype.refreshShow = function () {
    var t = u.DSnake.isSkinGet(this._skinIdx);
    var e = u.DSnake.getSkinIdx() == this._skinIdx;
    if (t) {
      this.ndIconGold.active = false;
      this.ndIconDiamond.active = false;
      this.lbPrice.node.active = false;
      this.ndIconSign1.active = false;
      this.ndIconSign2.active = false;
      this.ndIconGot.active = !e;
      this.ndIconUsed.active = e;
      this.ndBuy.active = false;
    } else {
      this.ndIconGot.active = false;
      this.ndIconUsed.active = false;
      this.ndBuy.active = true;
      var i = d.DRes.getJson_snakeSkin(this._skinIdx, d.DRes.SnakeSkinsData.PriceType);
      var o = d.DRes.getJson_snakeSkin(this._skinIdx, d.DRes.SnakeSkinsData.PriceValue);
      this.ndIconGold.active = i == 0;
      this.ndIconDiamond.active = i == 1;
      this.ndIconSign1.active = i == 2;
      this.ndIconSign2.active = i == 3;
      this.lbPrice.node.active = i == 0 || i == 1;
      this.lbPrice.string = "" + o;
    }
  };
  e.prototype.setSelected = function (t) {
    this.ndSelected.active = t;
    var e = "skin_ui_" + this._skinIdx;
    if (t) {
      this.armShow.playAnimation(e, 0);
      this.btnMain.node.setScale(1.1);
    } else {
      this.armShow.playAnimation(e + "a", 0);
      this.btnMain.node.setScale(1);
    }
    this.btnUse.interactable = t;
  };
  e.prototype.onClick_skin = function () {
    if (this._clickCB) {
      this._clickCB(this._skinIdx, 0);
    }
    h.default.playEFM("ef_ui_button");
  };
  e.prototype.onClick_use = function () {
    var t = this;
    if (this.ndIconGold.active) {
      var e = d.DRes.getJson_snakeSkin(this._skinIdx, d.DRes.SnakeSkinsData.PriceValue);
      if (u.DBase.addMoney(c.aw.Money.Golds, -e)) {
        u.DSnake.setSkinGet(this._skinIdx, false);
        u.DSnake.setSkinIdx(this._skinIdx, true);
        if (this._clickCB) {
          this._clickCB(this._skinIdx, 1);
        }
        f.default.instance.popGetShow.setOpen(null, {
          type: c.aw.GetShow.Skin,
          value: this._skinIdx
        });
        h.default.playEFM("ef_ui_buy");
      } else {
        cc.log("gold is not enough");
        f.default.instance.popGift.setOpen(null, {
          index: c.aw.GiftIndex.Gold
        });
      }
    } else if (this.ndIconDiamond.active) {
      e = d.DRes.getJson_snakeSkin(this._skinIdx, d.DRes.SnakeSkinsData.PriceValue);
      if (u.DBase.addMoney(c.aw.Money.Diamonds, -e)) {
        u.DSnake.setSkinGet(this._skinIdx, false);
        u.DSnake.setSkinIdx(this._skinIdx, true);
        if (this._clickCB) {
          this._clickCB(this._skinIdx, 1);
        }
        f.default.instance.popGetShow.setOpen(null, {
          type: c.aw.GetShow.Skin,
          value: this._skinIdx
        });
        h.default.playEFM("ef_ui_buy");
      } else {
        cc.log("diamond is not enough");
        f.default.instance.popGift.setOpen(null, {
          index: c.aw.GiftIndex.Diamond
        });
      }
    } else if (this.ndIconGot.active) {
      u.DSnake.setSkinIdx(this._skinIdx);
      if (this._clickCB) {
        this._clickCB(this._skinIdx, 1);
      }
      h.default.playEFM("ef_ui_button");
    } else if (this.ndIconSign1.active || this.ndIconSign2.active) {
      f.default.instance.popSign.setOpen(function (e) {
        if (e == 1) {
          t.refreshShow();
        }
      });
    }
  };
  l([g(cc.Button)], e.prototype, "btnMain", undefined);
  l([g(cc.Button)], e.prototype, "btnUse", undefined);
  l([g(cc.Node)], e.prototype, "ndBg_nor", undefined);
  l([g(cc.Node)], e.prototype, "ndBg_dragon", undefined);
  l([g(cc.Node)], e.prototype, "ndBg_Eagle", undefined);
  l([g(cc.Node)], e.prototype, "ndBg_Turtle", undefined);
  l([g([cc.SpriteFrame])], e.prototype, "btn_Bg", undefined);
  l([g(cc.Node)], e.prototype, "ndSelected", undefined);
  l([g(cc.Label)], e.prototype, "lbName", undefined);
  l([g(cc.Sprite)], e.prototype, "spName", undefined);
  l([g(dragonBones.ArmatureDisplay)], e.prototype, "armShow", undefined);
  l([g(cc.Node)], e.prototype, "ndIconGold", undefined);
  l([g(cc.Node)], e.prototype, "ndIconDiamond", undefined);
  l([g(cc.Node)], e.prototype, "ndIconSign1", undefined);
  l([g(cc.Node)], e.prototype, "ndIconSign2", undefined);
  l([g(cc.Node)], e.prototype, "ndIconGot", undefined);
  l([g(cc.Node)], e.prototype, "ndIconUsed", undefined);
  l([g(cc.Node)], e.prototype, "ndBuy", undefined);
  l([g(cc.Label)], e.prototype, "lbPrice", undefined);
  return l([p], e);
}(cc.Component);
s.default = v;