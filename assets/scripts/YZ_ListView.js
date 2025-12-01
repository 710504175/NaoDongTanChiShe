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
var s = require("./YZ_Constant");
var r = require("./CompatibleTool");
var l = cc._decorator;
var c = l.ccclass;
l.property;
var d = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e._scrollView = null;
    e._content = null;
    e._itemObj = null;
    e._visibleCount = 5;
    e._totalCount = 0;
    e._itemSize = cc.size(0, 0);
    e._spaceX = 0;
    e._bannerSize = cc.size(0, 0);
    e._itemArray = [];
    e._curOffsetX = 0;
    e._minOffsetX = 0;
    e._maxOffsetX = 0;
    e._startIndex = 0;
    e._scrollDir = 0;
    e._recommendData = null;
    e._dataDirty = false;
    e._isInit = false;
    e._isScorllBar = false;
    e._location = null;
    e._itemPosX = 0;
    e._itemtmp = null;
    e._itemToCenterLength = 0;
    e._percent = 1;
    e._canAutoScroll = true;
    e._autoScrollInterval = 2.5;
    e._timeTmp = 0;
    return e;
  }
  n(e, t);
  e.prototype.onLoad = function () {
    this._scrollView = this.getComponent(cc.ScrollView);
    this._content = this._scrollView.content;
    this._itemObj = cc.find("GamePage", this._content);
    this._itemSize = this._itemObj.getContentSize();
    this._startIndex = 0;
    this._bannerSize = this.node.getContentSize();
  };
  e.prototype.onEnable = function () {
    this._scrollView.node.on("scrolling", this.OnScroll, this);
    this._scrollView.node.on("scroll-ended", this.onScrollEnded, this);
  };
  e.prototype.onDisable = function () {
    this._scrollView.node.targetOff(this);
  };
  e.prototype.update = function (t) {
    if (this._isInit) {
      if (this._scrollView && this._scrollView.isScrolling) {
        for (var e = 0; e < this._itemArray.length; e++) {
          this._itemtmp = this._itemArray[e];
          this._itemToCenterLength = Math.abs(this._itemtmp.x + this._content.x - 0.5 * this._bannerSize.width);
          if (this._itemSize.width - this._itemToCenterLength > 0) {
            this._percent = (this._itemSize.width - this._itemToCenterLength) / this._itemSize.width;
          } else if (!this._isScorllBar) {
            this._itemtmp.scale = 1;
          }
        }
      }
      this.autoScroll(t);
    }
    if (this._dataDirty) {
      this._dataDirty = false;
      this._updateContent();
    }
  };
  e.prototype.init = function (t, e) {
    if (e === undefined) {
      e = false;
    }
    if (t) {
      this._recommendData = t;
      this._totalCount = t.length;
      this._dataDirty = true;
      this._isScorllBar = e;
      if (this._isScorllBar) {
        this._location = s.SubLocation.isScrollbar;
        this._autoScrollInterval = 0.3;
      } else {
        this._location = s.SubLocation.isYzBanner;
      }
    }
  };
  e.prototype._updateContent = function () {
    var t = this._recommendData.length;
    this._content.setContentSize(cc.size(this._itemSize.width * t, this._itemSize.height));
    this.InitObjs();
  };
  e.prototype.InitObjs = function () {
    for (var t = null, e = 0; e < this._totalCount; e++) {
      (t = cc.instantiate(this._itemObj)).x = 0.5 * this._spaceX + 0.5 * this._itemSize.width + this._itemSize.width * e + this._spaceX * e;
      t.y = 0;
      t.getComponentInChildren("GameItem").init(this._recommendData[e], this._location);
      this._content.addChild(t);
      this._itemArray.push(t);
    }
    var i = this._totalCount - this._visibleCount;
    this._maxOffsetX = (this._spaceX + this._itemSize.width) * i * -1;
    this._itemObj.destroy();
    this._isInit = true;
  };
  e.prototype.OnScroll = function () {
    this._content.stopAllActions();
    this._canAutoScroll = false;
    if (this._scrollView.getScrollOffset().x < this._curOffsetX) {
      this._scrollDir = -1;
    } else {
      this._scrollDir = 1;
    }
    this._curOffsetX = this._scrollView.getScrollOffset().x;
    if (this._scrollView.getScrollOffset().x == 0) {
      this._arriveLeft();
    } else if (this._scrollView.getScrollOffset().x == this._maxOffsetX) {
      this._arriveRight();
    }
  };
  e.prototype.onScrollEnded = function () {
    var t;
    t = Math.abs(this._curOffsetX) % (this._itemSize.width + this._spaceX) > 0.5 * (this._itemSize.width + this._spaceX) ? Math.ceil(Math.abs(this._curOffsetX) / (this._itemSize.width + this._spaceX)) : Math.floor(Math.abs(this._curOffsetX) / (this._itemSize.width + this._spaceX));
    var e = (this._itemSize.width + this._spaceX) * t * -1;
    this._curOffsetX = e;
    this.scroll(e, 0.3);
  };
  e.prototype._arriveLeft = function () {
    this._scrollView.setContentPosition(r.default.position(this._maxOffsetX, 0));
    this._curOffsetX = this._maxOffsetX;
    this._startIndex = (this._visibleCount + this._startIndex) % this._totalCount;
    this.refreshItem();
  };
  e.prototype._arriveRight = function () {
    this._scrollView.setContentPosition(r.default.position(0, 0));
    this._curOffsetX = 0;
    this._startIndex = (this._startIndex + this._totalCount - this._visibleCount) % this._totalCount;
    this.refreshItem();
  };
  e.prototype.refreshItem = function () {
    for (var t = 0, e = 0; e < this._totalCount; e++) {
      t = (this._totalCount - this._startIndex + e) % this._totalCount;
      this._itemArray[e].x = 0.5 * this._spaceX + 0.5 * this._itemSize.width + this._spaceX * t + this._itemSize.width * t;
    }
  };
  e.prototype.autoScroll = function (t) {
    if (this._canAutoScroll) {
      this._timeTmp += t;
      if (this._timeTmp >= this._autoScrollInterval) {
        this._timeTmp = 0;
        var e = this._curOffsetX - this._itemSize.width - this._spaceX;
        this._curOffsetX = e;
        this._scrollDir = -1;
        if (this._isScorllBar) {
          this.scroll(e, 0);
        } else {
          this.scroll(e, 0.5);
        }
      }
    } else {
      this._timeTmp = 0;
    }
  };
  e.prototype.scroll = function (t, e) {
    var i = this;
    this._content.runAction(cc.sequence(cc.moveTo(e, r.default.position(t, 0)), cc.callFunc(function () {
      i._canAutoScroll = true;
      if (i._scrollDir == 1 && i._curOffsetX == 0) {
        i._arriveLeft();
      } else if (-1 == i._scrollDir && i._curOffsetX == i._maxOffsetX) {
        i._arriveRight();
      }
    })));
  };
  return a([c], e);
}(cc.Component);
exports.default = d;