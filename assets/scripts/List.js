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
var s;
var r;
var l;
var c = cc._decorator;
var d = c.ccclass;
var u = c.property;
var h = c.disallowMultiple;
var f = c.menu;
var _ = c.executionOrder;
var p = c.requireComponent;
var g = require("./ListItem");
var v = require("./CompatibleTool");
(function (t) {
  t[t.NODE = 1] = "NODE";
  t[t.PREFAB = 2] = "PREFAB";
})(s || (s = {}));
(function (t) {
  t[t.NORMAL = 1] = "NORMAL";
  t[t.ADHERING = 2] = "ADHERING";
  t[t.PAGE = 3] = "PAGE";
})(r || (r = {}));
(function (t) {
  t[t.NONE = 0] = "NONE";
  t[t.SINGLE = 1] = "SINGLE";
  t[t.MULT = 2] = "MULT";
})(l || (l = {}));
var y = function (t) {
  function e() {
    var e = t !== null && t.apply(this, arguments) || this;
    e.templateType = s.NODE;
    e.tmpNode = null;
    e.tmpPrefab = null;
    e._slideMode = r.NORMAL;
    e.pageDistance = 0.3;
    e.pageChangeEvent = new cc.Component.EventHandler();
    e._virtual = true;
    e.cyclic = false;
    e.lackCenter = false;
    e.lackSlide = false;
    e._updateRate = 0;
    e.frameByFrameRenderNum = 0;
    e.renderEvent = new cc.Component.EventHandler();
    e.selectedMode = l.NONE;
    e.repeatEventSingle = false;
    e.selectedEvent = null;
    e._selectedId = -1;
    e._forceUpdate = false;
    e._updateDone = true;
    e._numItems = 0;
    e._inited = false;
    e._needUpdateWidget = false;
    e._aniDelRuning = false;
    e._doneAfterUpdate = false;
    e.adhering = false;
    e._adheringBarrier = false;
    e.curPageNum = 0;
    return e;
  }
  n(e, t);
  Object.defineProperty(e.prototype, "slideMode", {
    get: function () {
      return this._slideMode;
    },
    set: function (t) {
      this._slideMode = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "virtual", {
    get: function () {
      return this._virtual;
    },
    set: function (t) {
      if (t != null) {
        this._virtual = t;
      }
      if (this._numItems != 0) {
        this._onScrolling();
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "updateRate", {
    get: function () {
      return this._updateRate;
    },
    set: function (t) {
      if (t >= 0 && t <= 6) {
        this._updateRate = t;
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "selectedId", {
    get: function () {
      return this._selectedId;
    },
    set: function (t) {
      var e;
      var i = this;
      switch (i.selectedMode) {
        case l.SINGLE:
          if (!i.repeatEventSingle && t == i._selectedId) {
            return;
          }
          e = i.getItemByListId(t);
          var o = undefined;
          if (i._selectedId >= 0) {
            i._lastSelectedId = i._selectedId;
          } else {
            i._lastSelectedId = null;
          }
          i._selectedId = t;
          if (e) {
            (o = e.getComponent(g.default)).selected = true;
          }
          if (i._lastSelectedId >= 0 && i._lastSelectedId != i._selectedId) {
            var n = i.getItemByListId(i._lastSelectedId);
            if (n) {
              n.getComponent(g.default).selected = false;
            }
          }
          if (i.selectedEvent) {
            cc.Component.EventHandler.emitEvents([i.selectedEvent], e, t % this._actualNumItems, i._lastSelectedId == null ? null : i._lastSelectedId % this._actualNumItems);
          }
          break;
        case l.MULT:
          if (!(e = i.getItemByListId(t))) {
            return;
          }
          o = e.getComponent(g.default);
          if (i._selectedId >= 0) {
            i._lastSelectedId = i._selectedId;
          }
          i._selectedId = t;
          var a = !o.selected;
          o.selected = a;
          var s = i.multSelected.indexOf(t);
          if (a && s < 0) {
            i.multSelected.push(t);
          } else if (!a && s >= 0) {
            i.multSelected.splice(s, 1);
          }
          if (i.selectedEvent) {
            cc.Component.EventHandler.emitEvents([i.selectedEvent], e, t % this._actualNumItems, i._lastSelectedId == null ? null : i._lastSelectedId % this._actualNumItems, a);
          }
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "numItems", {
    get: function () {
      return this._actualNumItems;
    },
    set: function (t) {
      var e = this;
      if (e.checkInited(false)) {
        if (t == null || t < 0) {
          cc.error("numItems set the wrong::", t);
        } else {
          e._actualNumItems = e._numItems = t;
          e._forceUpdate = true;
          if (e._virtual) {
            e._resizeContent();
            if (e.cyclic) {
              e._numItems = e._cyclicNum * e._numItems;
            }
            e._onScrolling();
            if (!(e.frameByFrameRenderNum || e.slideMode != r.PAGE)) {
              e.curPageNum = e.nearestListId;
            }
          } else {
            e._resizeContent();
            if (e.cyclic) {
              e._numItems = e._cyclicNum * e._numItems;
            }
            var i = e.content.getComponent(cc.Layout);
            if (i) {
              i.enabled = true;
            }
            e._delRedundantItem();
            e.firstListId = 0;
            if (e.frameByFrameRenderNum > 0) {
              for (var o = e.frameByFrameRenderNum > e._numItems ? e._numItems : e.frameByFrameRenderNum, n = 0; n < o; n++) {
                e._createOrUpdateItem2(n);
              }
              if (e.frameByFrameRenderNum < e._numItems) {
                e._updateCounter = e.frameByFrameRenderNum;
                e._updateDone = false;
              }
            } else {
              for (n = 0; n < e._numItems; n++) {
                e._createOrUpdateItem2(n);
              }
              e.displayItemNum = e._numItems;
            }
          }
        }
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "scrollView", {
    get: function () {
      return this._scrollView;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.onLoad = function () {
    this._init();
  };
  e.prototype.onDestroy = function () {
    var t = this;
    if (t._itemTmp && t._itemTmp.isValid) {
      t._itemTmp.destroy();
    }
    if (t.tmpNode && t.tmpNode.isValid) {
      t.tmpNode.destroy();
    }
    for (; t._pool.size();) {
      t._pool.get().destroy();
    }
  };
  e.prototype.onEnable = function () {
    console.log(" >>>list enable");
    this._registerEvent();
    this._init();
  };
  e.prototype.onDisable = function () {
    console.log(" >>>list onDisable");
    this._unregisterEvent();
  };
  e.prototype._registerEvent = function () {
    var t = this;
    t.node.on(cc.Node.EventType.TOUCH_START, t._onTouchStart, t, true);
    t.node.on("touch-up", t._onTouchUp, t);
    t.node.on(cc.Node.EventType.TOUCH_CANCEL, t._onTouchCancelled, t, true);
    t.node.on("scroll-began", t._onScrollBegan, t, true);
    t.node.on("scroll-ended", t._onScrollEnded, t, true);
    t.node.on("scrolling", t._onScrolling, t, true);
    t.node.on(cc.Node.EventType.SIZE_CHANGED, t._onSizeChanged, t);
  };
  e.prototype._unregisterEvent = function () {
    var t = this;
    t.node.off(cc.Node.EventType.TOUCH_START, t._onTouchStart, t, true);
    t.node.off("touch-up", t._onTouchUp, t);
    t.node.off(cc.Node.EventType.TOUCH_CANCEL, t._onTouchCancelled, t, true);
    t.node.off("scroll-began", t._onScrollBegan, t, true);
    t.node.off("scroll-ended", t._onScrollEnded, t, true);
    t.node.off("scrolling", t._onScrolling, t, true);
    t.node.off(cc.Node.EventType.SIZE_CHANGED, t._onSizeChanged, t);
  };
  e.prototype._init = function () {
    var t = this;
    if (!t._inited) {
      t._scrollView = t.node.getComponent(cc.ScrollView);
      t.content = t._scrollView.content;
      if (t.content) {
        t._layout = t.content.getComponent(cc.Layout);
        t._align = t._layout.type;
        t._resizeMode = t._layout.resizeMode;
        t._startAxis = t._layout.startAxis;
        t._topGap = t._layout.paddingTop;
        t._rightGap = t._layout.paddingRight;
        t._bottomGap = t._layout.paddingBottom;
        t._leftGap = t._layout.paddingLeft;
        t._columnGap = t._layout.spacingX;
        t._lineGap = t._layout.spacingY;
        t._colLineNum;
        t._verticalDir = t._layout.verticalDirection;
        t._horizontalDir = t._layout.horizontalDirection;
        t.setTemplateItem(cc.instantiate(t.templateType == s.PREFAB ? t.tmpPrefab : t.tmpNode));
        if (!(t._slideMode != r.ADHERING && t._slideMode != r.PAGE)) {
          t._scrollView.inertia = false;
          t._scrollView._onMouseWheel = function () {};
        }
        if (!t.virtual) {
          t.lackCenter = false;
        }
        t._lastDisplayData = [];
        t.displayData = [];
        t._pool = new cc.NodePool();
        t._forceUpdate = false;
        t._updateCounter = 0;
        t._updateDone = true;
        t.curPageNum = 0;
        if (t.cyclic) {
          t._scrollView._processAutoScrolling = this._processAutoScrolling.bind(t);
          t._scrollView._startBounceBackIfNeeded = function () {
            return false;
          };
        }
        switch (t._align) {
          case cc.Layout.Type.HORIZONTAL:
            switch (t._horizontalDir) {
              case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                t._alignCalcType = 1;
                break;
              case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                t._alignCalcType = 2;
            }
            break;
          case cc.Layout.Type.VERTICAL:
            switch (t._verticalDir) {
              case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                t._alignCalcType = 3;
                break;
              case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                t._alignCalcType = 4;
            }
            break;
          case cc.Layout.Type.GRID:
            switch (t._startAxis) {
              case cc.Layout.AxisDirection.HORIZONTAL:
                switch (t._verticalDir) {
                  case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                    t._alignCalcType = 3;
                    break;
                  case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                    t._alignCalcType = 4;
                }
                break;
              case cc.Layout.AxisDirection.VERTICAL:
                switch (t._horizontalDir) {
                  case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                    t._alignCalcType = 1;
                    break;
                  case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                    t._alignCalcType = 2;
                }
            }
        }
        t.content.removeAllChildren();
        t._inited = true;
      } else {
        cc.error(t.node.name + "'s cc.ScrollView unset content!");
      }
    }
  };
  e.prototype._processAutoScrolling = function (t) {
    this._scrollView._autoScrollAccumulatedTime += 1 * t;
    var e = Math.min(1, this._scrollView._autoScrollAccumulatedTime / this._scrollView._autoScrollTotalTime);
    if (this._scrollView._autoScrollAttenuate) {
      var i = e - 1;
      e = i * i * i * i * i + 1;
    }
    var o = this._scrollView._autoScrollStartPosition.add(this._scrollView._autoScrollTargetDelta.mul(e));
    var n = this._scrollView.getScrollEndedEventTiming();
    var a = Math.abs(e - 1) <= n;
    if (Math.abs(e - 1) <= this._scrollView.getScrollEndedEventTiming() && !this._scrollView._isScrollEndedWithThresholdEventFired) {
      this._scrollView._dispatchEvent("scroll-ended-with-threshold");
      this._scrollView._isScrollEndedWithThresholdEventFired = true;
    }
    if (a) {
      this._scrollView._autoScrolling = false;
    }
    var s = o.sub(this._scrollView.getContentPosition());
    this._scrollView._moveContent(this._scrollView._clampDelta(s), a);
    this._scrollView._dispatchEvent("scrolling");
    if (!this._scrollView._autoScrolling) {
      this._scrollView._isBouncing = false;
      this._scrollView._scrolling = false;
      this._scrollView._dispatchEvent("scroll-ended");
    }
  };
  e.prototype.setTemplateItem = function (t) {
    if (t) {
      var e = this;
      e._itemTmp = t;
      if (e._resizeMode == cc.Layout.ResizeMode.CHILDREN) {
        e._itemSize = e._layout.cellSize;
      } else {
        e._itemSize = cc.size(t.width, t.height);
      }
      var i = t.getComponent(g.default);
      var o = false;
      if (!i) {
        o = true;
      }
      if (o) {
        e.selectedMode = l.NONE;
      }
      if ((i = t.getComponent(cc.Widget)) && i.enabled) {
        e._needUpdateWidget = true;
      }
      if (e.selectedMode == l.MULT) {
        e.multSelected = [];
      }
      switch (e._align) {
        case cc.Layout.Type.HORIZONTAL:
          e._colLineNum = 1;
          e._sizeType = false;
          break;
        case cc.Layout.Type.VERTICAL:
          e._colLineNum = 1;
          e._sizeType = true;
          break;
        case cc.Layout.Type.GRID:
          switch (e._startAxis) {
            case cc.Layout.AxisDirection.HORIZONTAL:
              var n = e.content.width - e._leftGap - e._rightGap;
              e._colLineNum = Math.floor((n + e._columnGap) / (e._itemSize.width + e._columnGap));
              e._sizeType = true;
              break;
            case cc.Layout.AxisDirection.VERTICAL:
              var a = e.content.height - e._topGap - e._bottomGap;
              e._colLineNum = Math.floor((a + e._lineGap) / (e._itemSize.height + e._lineGap));
              e._sizeType = false;
          }
      }
    }
  };
  e.prototype.checkInited = function (t) {
    if (t === undefined) {
      t = true;
    }
    return !!this._inited || (t && cc.error("List initialization not completed!"), false);
  };
  e.prototype._resizeContent = function () {
    var t;
    var e = this;
    switch (e._align) {
      case cc.Layout.Type.HORIZONTAL:
        if (e._customSize) {
          var i = e._getFixedSize(null);
          t = e._leftGap + i.val + e._itemSize.width * (e._numItems - i.count) + e._columnGap * (e._numItems - 1) + e._rightGap;
        } else {
          t = e._leftGap + e._itemSize.width * e._numItems + e._columnGap * (e._numItems - 1) + e._rightGap;
        }
        break;
      case cc.Layout.Type.VERTICAL:
        if (e._customSize) {
          i = e._getFixedSize(null);
          t = e._topGap + i.val + e._itemSize.height * (e._numItems - i.count) + e._lineGap * (e._numItems - 1) + e._bottomGap;
        } else {
          t = e._topGap + e._itemSize.height * e._numItems + e._lineGap * (e._numItems - 1) + e._bottomGap;
        }
        break;
      case cc.Layout.Type.GRID:
        if (e.lackCenter) {
          e.lackCenter = false;
        }
        switch (e._startAxis) {
          case cc.Layout.AxisDirection.HORIZONTAL:
            var o = Math.ceil(e._numItems / e._colLineNum);
            t = e._topGap + e._itemSize.height * o + e._lineGap * (o - 1) + e._bottomGap;
            break;
          case cc.Layout.AxisDirection.VERTICAL:
            var n = Math.ceil(e._numItems / e._colLineNum);
            t = e._leftGap + e._itemSize.width * n + e._columnGap * (n - 1) + e._rightGap;
        }
    }
    var a = e.content.getComponent(cc.Layout);
    if (a) {
      a.enabled = false;
    }
    e._allItemSize = t;
    e._allItemSizeNoEdge = e._allItemSize - (e._sizeType ? e._topGap + e._bottomGap : e._leftGap + e._rightGap);
    if (e.cyclic) {
      var s = e._sizeType ? e.node.height : e.node.width;
      e._cyclicPos1 = 0;
      s -= e._cyclicPos1;
      e._cyclicNum = Math.ceil(s / e._allItemSizeNoEdge) + 1;
      var r = e._sizeType ? e._lineGap : e._columnGap;
      e._cyclicPos2 = e._cyclicPos1 + e._allItemSizeNoEdge + r;
      e._cyclicAllItemSize = e._allItemSize + e._allItemSizeNoEdge * (e._cyclicNum - 1) + r * (e._cyclicNum - 1);
      e._cycilcAllItemSizeNoEdge = e._allItemSizeNoEdge * e._cyclicNum;
      e._cycilcAllItemSizeNoEdge += r * (e._cyclicNum - 1);
    }
    e._lack = !e.cyclic && e._allItemSize < (e._sizeType ? e.node.height : e.node.width);
    var l = e._lack && e.lackCenter || !e.lackSlide ? 0.1 : 0;
    var c = e._lack ? (e._sizeType ? e.node.height : e.node.width) - l : e.cyclic ? e._cyclicAllItemSize : e._allItemSize;
    if (c < 0) {
      c = 0;
    }
    if (e._sizeType) {
      e.content.height = c;
    } else {
      e.content.width = c;
    }
  };
  e.prototype._onScrolling = function (t) {
    if (t === undefined) {
      t = null;
    }
    if (this.frameCount == null) {
      this.frameCount = this._updateRate;
    }
    if (!this._forceUpdate && t && t.type != "scroll-ended" && this.frameCount > 0) {
      this.frameCount--;
    } else {
      this.frameCount = this._updateRate;
      if (!this._aniDelRuning) {
        if (this.cyclic) {
          var e = this.content.getPosition();
          e = this._sizeType ? e.y : e.x;
          var i = this._allItemSizeNoEdge + (this._sizeType ? this._lineGap : this._columnGap);
          var o = this._sizeType ? v.default.position(0, i) : v.default.position(i, 0);
          switch (this._alignCalcType) {
            case 1:
              if (e > -this._cyclicPos1) {
                this.content.x = -this._cyclicPos2;
                if (this._scrollView.isAutoScrolling()) {
                  this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.sub(o);
                }
              } else if (e < -this._cyclicPos2) {
                this.content.x = -this._cyclicPos1;
                if (this._scrollView.isAutoScrolling()) {
                  this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(o);
                }
              }
              break;
            case 2:
              if (e < this._cyclicPos1) {
                this.content.x = this._cyclicPos2;
                if (this._scrollView.isAutoScrolling()) {
                  this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(o);
                }
              } else if (e > this._cyclicPos2) {
                this.content.x = this._cyclicPos1;
                if (this._scrollView.isAutoScrolling()) {
                  this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.sub(o);
                }
              }
              break;
            case 3:
              if (e < this._cyclicPos1 + 700) {
                this.content.y = this._cyclicPos2 + 700;
                cc.log("xxxxxxx");
                if (this._scrollView.isAutoScrolling()) {
                  this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(o);
                }
              } else if (e > this._cyclicPos2 + 700) {
                cc.log("ddddddddddd");
                this.content.y = this._cyclicPos1 + 700;
              }
              break;
            case 4:
              if (e > -this._cyclicPos1) {
                this.content.y = -this._cyclicPos2;
                if (this._scrollView.isAutoScrolling()) {
                  this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.sub(o);
                }
              } else if (e < -this._cyclicPos2) {
                this.content.y = -this._cyclicPos1;
                if (this._scrollView.isAutoScrolling()) {
                  this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(o);
                }
              }
          }
        }
        var n;
        var a;
        var s;
        var r;
        this._calcViewPos();
        if (this._sizeType) {
          n = this.viewTop;
          s = this.viewBottom;
        } else {
          a = this.viewRight;
          r = this.viewLeft;
        }
        if (this._virtual) {
          this.displayData = [];
          var l = undefined;
          var c = 0;
          var d = this._numItems - 1;
          if (this._customSize) {
            for (var u = false; c <= d && !u; c++) {
              l = this._calcItemPos(c);
              switch (this._align) {
                case cc.Layout.Type.HORIZONTAL:
                  if (l.right >= r && l.left <= a) {
                    this.displayData.push(l);
                  } else if (c != 0 && this.displayData.length > 0) {
                    u = true;
                  }
                  break;
                case cc.Layout.Type.VERTICAL:
                  if (l.bottom <= n && l.top >= s) {
                    this.displayData.push(l);
                  } else if (c != 0 && this.displayData.length > 0) {
                    u = true;
                  }
                  break;
                case cc.Layout.Type.GRID:
                  switch (this._startAxis) {
                    case cc.Layout.AxisDirection.HORIZONTAL:
                      if (l.bottom <= n && l.top >= s) {
                        this.displayData.push(l);
                      } else if (c != 0 && this.displayData.length > 0) {
                        u = true;
                      }
                      break;
                    case cc.Layout.AxisDirection.VERTICAL:
                      if (l.right >= r && l.left <= a) {
                        this.displayData.push(l);
                      } else if (c != 0 && this.displayData.length > 0) {
                        u = true;
                      }
                  }
              }
            }
          } else {
            var h = this._itemSize.width + this._columnGap;
            var f = this._itemSize.height + this._lineGap;
            switch (this._alignCalcType) {
              case 1:
                c = (r + this._leftGap) / h;
                d = (a + this._rightGap) / h;
                break;
              case 2:
                c = (-a - this._rightGap) / h;
                d = (-r - this._leftGap) / h;
                break;
              case 3:
                c = (-n - this._topGap) / f;
                d = (-s - this._bottomGap) / f;
                break;
              case 4:
                c = (s + this._bottomGap) / f;
                d = (n + this._topGap) / f;
            }
            c = Math.floor(c) * this._colLineNum;
            d = Math.ceil(d) * this._colLineNum;
            if (c < 0) {
              c = 0;
            }
            if (--d >= this._numItems) {
              d = this._numItems - 1;
            }
            for (; c <= d; c++) {
              this.displayData.push(this._calcItemPos(c));
            }
          }
          this._delRedundantItem();
          if (this.displayData.length <= 0 || !this._numItems) {
            return void (this._lastDisplayData = []);
          }
          this.firstListId = this.displayData[0].id;
          this.displayItemNum = this.displayData.length;
          var _ = this._lastDisplayData.length;
          var p = this.displayItemNum != _;
          if (p) {
            if (this.frameByFrameRenderNum > 0) {
              this._lastDisplayData.sort(function (t, e) {
                return t - e;
              });
            }
            p = this.firstListId != this._lastDisplayData[0] || this.displayData[this.displayItemNum - 1].id != this._lastDisplayData[_ - 1];
          }
          if (this._forceUpdate || p) {
            if (this.frameByFrameRenderNum > 0) {
              if (this._numItems > 0) {
                if (this._updateDone) {
                  this._updateCounter = 0;
                } else {
                  this._doneAfterUpdate = true;
                }
                this._updateDone = false;
              } else {
                this._updateCounter = 0;
                this._updateDone = true;
              }
            } else {
              this._lastDisplayData = [];
              for (var g = 0; g < this.displayItemNum; g++) {
                this._createOrUpdateItem(this.displayData[g]);
              }
              this._forceUpdate = false;
            }
          }
          this._calcNearestItem();
        }
      }
    }
  };
  e.prototype._calcViewPos = function () {
    var t = this.content.getPosition();
    switch (this._alignCalcType) {
      case 1:
        this.elasticLeft = t.x > 0 ? t.x : 0;
        this.viewLeft = (t.x < 0 ? -t.x : 0) - this.elasticLeft;
        this.viewRight = this.viewLeft + this.node.width;
        this.elasticRight = this.viewRight > this.content.width ? Math.abs(this.viewRight - this.content.width) : 0;
        this.viewRight += this.elasticRight;
        break;
      case 2:
        this.elasticRight = t.x < 0 ? -t.x : 0;
        this.viewRight = (t.x > 0 ? -t.x : 0) + this.elasticRight;
        this.viewLeft = this.viewRight - this.node.width;
        this.elasticLeft = this.viewLeft < -this.content.width ? Math.abs(this.viewLeft + this.content.width) : 0;
        this.viewLeft -= this.elasticLeft;
        break;
      case 3:
        this.elasticTop = t.y < 0 ? Math.abs(t.y) : 0;
        this.viewTop = (t.y > 0 ? -t.y : 0) + this.elasticTop;
        this.viewBottom = this.viewTop - this.node.height;
        this.elasticBottom = this.viewBottom < -this.content.height ? Math.abs(this.viewBottom + this.content.height) : 0;
        this.viewBottom += this.elasticBottom;
        break;
      case 4:
        this.elasticBottom = t.y > 0 ? Math.abs(t.y) : 0;
        this.viewBottom = (t.y < 0 ? -t.y : 0) - this.elasticBottom;
        this.viewTop = this.viewBottom + this.node.height;
        this.elasticTop = this.viewTop > this.content.height ? Math.abs(this.viewTop - this.content.height) : 0;
        this.viewTop -= this.elasticTop;
    }
  };
  e.prototype._calcItemPos = function (t) {
    var e;
    var i;
    var o;
    var n;
    var a;
    var s;
    var r;
    var l;
    switch (this._align) {
      case cc.Layout.Type.HORIZONTAL:
        switch (this._horizontalDir) {
          case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
            if (this._customSize) {
              var c = this._getFixedSize(t);
              a = this._leftGap + (this._itemSize.width + this._columnGap) * (t - c.count) + (c.val + this._columnGap * c.count);
              e = (d = this._customSize[t]) > 0 ? d : this._itemSize.width;
            } else {
              a = this._leftGap + (this._itemSize.width + this._columnGap) * t;
              e = this._itemSize.width;
            }
            s = a + e;
            if (this.lackCenter) {
              a += u = this.content.width / 2 - this._allItemSizeNoEdge / 2;
              s += u;
            }
            return {
              id: t,
              left: a,
              right: s,
              x: a + this._itemTmp.anchorX * e,
              y: this._itemTmp.y
            };
          case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
            if (this._customSize) {
              c = this._getFixedSize(t);
              s = -this._rightGap - (this._itemSize.width + this._columnGap) * (t - c.count) - (c.val + this._columnGap * c.count);
              e = (d = this._customSize[t]) > 0 ? d : this._itemSize.width;
            } else {
              s = -this._rightGap - (this._itemSize.width + this._columnGap) * t;
              e = this._itemSize.width;
            }
            a = s - e;
            if (this.lackCenter) {
              a -= u = this.content.width / 2 - this._allItemSizeNoEdge / 2;
              s -= u;
            }
            return {
              id: t,
              right: s,
              left: a,
              x: a + this._itemTmp.anchorX * e,
              y: this._itemTmp.y
            };
        }
        break;
      case cc.Layout.Type.VERTICAL:
        switch (this._verticalDir) {
          case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
            if (this._customSize) {
              c = this._getFixedSize(t);
              o = -this._topGap - (this._itemSize.height + this._lineGap) * (t - c.count) - (c.val + this._lineGap * c.count);
              i = (d = this._customSize[t]) > 0 ? d : this._itemSize.height;
            } else {
              o = -this._topGap - (this._itemSize.height + this._lineGap) * t;
              i = this._itemSize.height;
            }
            n = o - i;
            if (this.lackCenter) {
              o -= u = this.content.height / 2 - this._allItemSizeNoEdge / 2;
              n -= u;
            }
            return {
              id: t,
              top: o,
              bottom: n,
              x: this._itemTmp.x,
              y: n + this._itemTmp.anchorY * i
            };
          case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
            var d;
            var u;
            if (this._customSize) {
              c = this._getFixedSize(t);
              n = this._bottomGap + (this._itemSize.height + this._lineGap) * (t - c.count) + (c.val + this._lineGap * c.count);
              i = (d = this._customSize[t]) > 0 ? d : this._itemSize.height;
            } else {
              n = this._bottomGap + (this._itemSize.height + this._lineGap) * t;
              i = this._itemSize.height;
            }
            o = n + i;
            if (this.lackCenter) {
              o += u = this.content.height / 2 - this._allItemSizeNoEdge / 2;
              n += u;
            }
            return {
              id: t,
              top: o,
              bottom: n,
              x: this._itemTmp.x,
              y: n + this._itemTmp.anchorY * i
            };
        }
      case cc.Layout.Type.GRID:
        var h = Math.floor(t / this._colLineNum);
        switch (this._startAxis) {
          case cc.Layout.AxisDirection.HORIZONTAL:
            switch (this._verticalDir) {
              case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                l = (n = (o = -this._topGap - (this._itemSize.height + this._lineGap) * h) - this._itemSize.height) + this._itemTmp.anchorY * this._itemSize.height;
                break;
              case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                o = (n = this._bottomGap + (this._itemSize.height + this._lineGap) * h) + this._itemSize.height;
                l = n + this._itemTmp.anchorY * this._itemSize.height;
            }
            r = this._leftGap + t % this._colLineNum * (this._itemSize.width + this._columnGap);
            switch (this._horizontalDir) {
              case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                r += this._itemTmp.anchorX * this._itemSize.width;
                r -= this.content.anchorX * this.content.width;
                break;
              case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                r += (1 - this._itemTmp.anchorX) * this._itemSize.width;
                r -= (1 - this.content.anchorX) * this.content.width;
                r *= -1;
            }
            return {
              id: t,
              top: o,
              bottom: n,
              x: r,
              y: l
            };
          case cc.Layout.AxisDirection.VERTICAL:
            switch (this._horizontalDir) {
              case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                s = (a = this._leftGap + (this._itemSize.width + this._columnGap) * h) + this._itemSize.width;
                r = a + this._itemTmp.anchorX * this._itemSize.width;
                r -= this.content.anchorX * this.content.width;
                break;
              case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                r = (a = (s = -this._rightGap - (this._itemSize.width + this._columnGap) * h) - this._itemSize.width) + this._itemTmp.anchorX * this._itemSize.width;
                r += (1 - this.content.anchorX) * this.content.width;
            }
            l = -this._topGap - t % this._colLineNum * (this._itemSize.height + this._lineGap);
            switch (this._verticalDir) {
              case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                l -= (1 - this._itemTmp.anchorY) * this._itemSize.height;
                l += (1 - this.content.anchorY) * this.content.height;
                break;
              case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                l -= this._itemTmp.anchorY * this._itemSize.height;
                l += this.content.anchorY * this.content.height;
                l *= -1;
            }
            return {
              id: t,
              left: a,
              right: s,
              x: r,
              y: l
            };
        }
    }
  };
  e.prototype._calcExistItemPos = function (t) {
    var e = this.getItemByListId(t);
    if (!e) {
      return null;
    }
    var i = {
      id: t,
      x: e.x,
      y: e.y
    };
    if (this._sizeType) {
      i.top = e.y + e.height * (1 - e.anchorY);
      i.bottom = e.y - e.height * e.anchorY;
    } else {
      i.left = e.x - e.width * e.anchorX;
      i.right = e.x + e.width * (1 - e.anchorX);
    }
    return i;
  };
  e.prototype.getItemPos = function (t) {
    if (this._virtual) {
      return this._calcItemPos(t);
    } else if (this.frameByFrameRenderNum) {
      return this._calcItemPos(t);
    } else {
      return this._calcExistItemPos(t);
    }
  };
  e.prototype._getFixedSize = function (t) {
    if (!this._customSize) {
      return null;
    }
    if (t == null) {
      t = this._numItems;
    }
    var e = 0;
    var i = 0;
    for (var o in this._customSize) {
      if (parseInt(o) < t) {
        e += this._customSize[o];
        i++;
      }
    }
    return {
      val: e,
      count: i
    };
  };
  e.prototype._onScrollBegan = function () {
    this._beganPos = this._sizeType ? this.viewTop : this.viewLeft;
  };
  e.prototype._onScrollEnded = function () {
    var t = this;
    if (t.scrollToListId != null) {
      var e = t.getItemByListId(t.scrollToListId);
      t.scrollToListId = null;
      if (e) {
        e.runAction(cc.sequence(cc.scaleTo(0.1, 1.06), cc.scaleTo(0.1, 1)));
      }
    }
    t._onScrolling();
    if (t._slideMode != r.ADHERING || t.adhering) {
      if (t._slideMode == r.PAGE) {
        if (t._beganPos != null) {
          this._pageAdhere();
        } else {
          t.adhere();
        }
      }
    } else {
      t.adhere();
    }
  };
  e.prototype._onTouchStart = function (t, e) {
    if (!this._scrollView._hasNestedViewGroup(t, e) && (t.eventPhase !== cc.Event.AT_TARGET || t.target !== this.node)) {
      for (var i = t.target; i._listId == null && i.parent;) {
        i = i.parent;
      }
      this._scrollItem = i._listId != null ? i : t.target;
    }
  };
  e.prototype._onTouchUp = function () {
    var t = this;
    t._scrollPos = null;
    if (t._slideMode == r.ADHERING) {
      if (this.adhering) {
        this._adheringBarrier = true;
      }
      t.adhere();
    } else if (t._slideMode == r.PAGE) {
      if (t._beganPos != null) {
        this._pageAdhere();
      } else {
        t.adhere();
      }
    }
    this._scrollItem = null;
  };
  e.prototype._onTouchCancelled = function (t, e) {
    var i = this;
    if (!(i._scrollView._hasNestedViewGroup(t, e) || t.simulate)) {
      i._scrollPos = null;
      if (i._slideMode == r.ADHERING) {
        if (i.adhering) {
          i._adheringBarrier = true;
        }
        i.adhere();
      } else if (i._slideMode == r.PAGE) {
        if (i._beganPos != null) {
          i._pageAdhere();
        } else {
          i.adhere();
        }
      }
      this._scrollItem = null;
    }
  };
  e.prototype._onSizeChanged = function () {
    if (this.checkInited(false)) {
      this._onScrolling();
    }
  };
  e.prototype._onItemAdaptive = function (t) {
    if (!this._sizeType && t.width != this._itemSize.width || this._sizeType && t.height != this._itemSize.height) {
      if (!this._customSize) {
        this._customSize = {};
      }
      var e = this._sizeType ? t.height : t.width;
      if (this._customSize[t._listId] != e) {
        this._customSize[t._listId] = e;
        this._resizeContent();
        this.updateAll();
        if (this._scrollToListId != null) {
          this._scrollPos = null;
          this.unschedule(this._scrollToSo);
          this.scrollTo(this._scrollToListId, Math.max(0, this._scrollToEndTime - new Date().getTime() / 1000));
        }
      }
    }
  };
  e.prototype._pageAdhere = function () {
    var t = this;
    if (t.cyclic || !(t.elasticTop > 0 || t.elasticRight > 0 || t.elasticBottom > 0 || t.elasticLeft > 0)) {
      var e = t._sizeType ? t.viewTop : t.viewLeft;
      var i = (t._sizeType ? t.node.height : t.node.width) * t.pageDistance;
      if (Math.abs(t._beganPos - e) > i) {
        switch (t._alignCalcType) {
          case 1:
          case 4:
            if (t._beganPos > e) {
              t.prePage(0.5);
            } else {
              t.nextPage(0.5);
            }
            break;
          case 2:
          case 3:
            if (t._beganPos < e) {
              t.prePage(0.5);
            } else {
              t.nextPage(0.5);
            }
        }
      } else if (t.elasticTop <= 0 && t.elasticRight <= 0 && t.elasticBottom <= 0 && t.elasticLeft <= 0) {
        t.adhere();
      }
      t._beganPos = null;
    }
  };
  e.prototype.adhere = function () {
    var t = this;
    if (t.checkInited() && !(t.elasticTop > 0 || t.elasticRight > 0 || t.elasticBottom > 0 || t.elasticLeft > 0)) {
      t.adhering = true;
      t._calcNearestItem();
      var e = (t._sizeType ? t._topGap : t._leftGap) / (t._sizeType ? t.node.height : t.node.width);
      t.scrollTo(t.nearestListId, 0.7, e);
    }
  };
  e.prototype.update = function () {
    if (!(this.frameByFrameRenderNum <= 0 || this._updateDone)) {
      if (this._virtual) {
        for (var t = this._updateCounter + this.frameByFrameRenderNum > this.displayItemNum ? this.displayItemNum : this._updateCounter + this.frameByFrameRenderNum, e = this._updateCounter; e < t; e++) {
          var i = this.displayData[e];
          if (i) {
            this._createOrUpdateItem(i);
          }
        }
        if (this._updateCounter >= this.displayItemNum - 1) {
          if (this._doneAfterUpdate) {
            this._updateCounter = 0;
            this._updateDone = false;
            this._doneAfterUpdate = false;
          } else {
            this._updateDone = true;
            this._delRedundantItem();
            this._forceUpdate = false;
            this._calcNearestItem();
            if (this.slideMode == r.PAGE) {
              this.curPageNum = this.nearestListId;
            }
          }
        } else {
          this._updateCounter += this.frameByFrameRenderNum;
        }
      } else if (this._updateCounter < this._numItems) {
        t = this._updateCounter + this.frameByFrameRenderNum > this._numItems ? this._numItems : this._updateCounter + this.frameByFrameRenderNum;
        e = this._updateCounter;
        for (; e < t; e++) {
          this._createOrUpdateItem2(e);
        }
        this._updateCounter += this.frameByFrameRenderNum;
      } else {
        this._updateDone = true;
        this._calcNearestItem();
        if (this.slideMode == r.PAGE) {
          this.curPageNum = this.nearestListId;
        }
      }
    }
  };
  e.prototype._createOrUpdateItem = function (t) {
    var e = this.getItemByListId(t.id);
    if (e) {
      if (this._forceUpdate && this.renderEvent) {
        e.setPosition(v.default.position(t.x, t.y));
        this._resetItemSize(e);
        if (this.renderEvent) {
          cc.Component.EventHandler.emitEvents([this.renderEvent], e, t.id % this._actualNumItems);
        }
      }
    } else {
      var i = this._pool.size() > 0;
      if ((e = i ? this._pool.get() : cc.instantiate(this._itemTmp))._listId != t.id) {
        e._listId = t.id;
        e.setContentSize(this._itemSize);
      }
      e.setPosition(v.default.position(t.x, t.y));
      this._resetItemSize(e);
      this.content.addChild(e);
      if (i && this._needUpdateWidget) {
        var o = e.getComponent(cc.Widget);
        if (o) {
          o.updateAlignment();
        }
      }
      e.setSiblingIndex(this.content.childrenCount - 1);
      var n = e.getComponent(g.default);
      e.listItem = n;
      if (n) {
        n.listId = t.id;
        n.list = this;
        n._registerEvent();
      }
      if (this.renderEvent) {
        cc.Component.EventHandler.emitEvents([this.renderEvent], e, t.id % this._actualNumItems);
      }
    }
    this._resetItemSize(e);
    this._updateListItem(e.listItem);
    if (this._lastDisplayData.indexOf(t.id) < 0) {
      this._lastDisplayData.push(t.id);
    }
  };
  e.prototype._createOrUpdateItem2 = function (t) {
    var e;
    var i = this.content.children[t];
    if (i) {
      if (this._forceUpdate && this.renderEvent) {
        i._listId = t;
        if (e) {
          e.listId = t;
        }
        if (this.renderEvent) {
          cc.Component.EventHandler.emitEvents([this.renderEvent], i, t % this._actualNumItems);
        }
      }
    } else {
      (i = cc.instantiate(this._itemTmp))._listId = t;
      this.content.addChild(i);
      e = i.getComponent(g.default);
      i.listItem = e;
      if (e) {
        e.listId = t;
        e.list = this;
        e._registerEvent();
      }
      if (this.renderEvent) {
        cc.Component.EventHandler.emitEvents([this.renderEvent], i, t % this._actualNumItems);
      }
    }
    this._updateListItem(e);
    if (this._lastDisplayData.indexOf(t) < 0) {
      this._lastDisplayData.push(t);
    }
  };
  e.prototype._updateListItem = function (t) {
    if (t && this.selectedMode > l.NONE) {
      var e = t.node;
      switch (this.selectedMode) {
        case l.SINGLE:
          t.selected = this.selectedId == e._listId;
          break;
        case l.MULT:
          t.selected = this.multSelected.indexOf(e._listId) >= 0;
      }
    }
  };
  e.prototype._resetItemSize = function () {};
  e.prototype._updateItemPos = function (t) {
    var e = isNaN(t) ? t : this.getItemByListId(t);
    var i = this.getItemPos(e._listId);
    e.setPosition(i.x, i.y);
  };
  e.prototype.setMultSelected = function (t, e) {
    var i = this;
    if (i.checkInited()) {
      if (!Array.isArray(t)) {
        t = [t];
      }
      if (e == null) {
        i.multSelected = t;
      } else {
        var o = undefined;
        var n = undefined;
        if (e) {
          for (var a = t.length - 1; a >= 0; a--) {
            o = t[a];
            if ((n = i.multSelected.indexOf(o)) < 0) {
              i.multSelected.push(o);
            }
          }
        } else {
          for (a = t.length - 1; a >= 0; a--) {
            o = t[a];
            if ((n = i.multSelected.indexOf(o)) >= 0) {
              i.multSelected.splice(n, 1);
            }
          }
        }
      }
      i._forceUpdate = true;
      i._onScrolling();
    }
  };
  e.prototype.updateItem = function (t) {
    if (this.checkInited()) {
      if (!Array.isArray(t)) {
        t = [t];
      }
      for (var e = 0, i = t.length; e < i; e++) {
        var o = t[e];
        var n = this.getItemByListId(o);
        if (n) {
          cc.Component.EventHandler.emitEvents([this.renderEvent], n, o % this._actualNumItems);
        }
      }
    }
  };
  e.prototype.updateAll = function () {
    if (this.checkInited()) {
      this.numItems = this.numItems;
    }
  };
  e.prototype.getItemByListId = function (t) {
    if (this.content) {
      for (var e = this.content.childrenCount - 1; e >= 0; e--) {
        var i = this.content.children[e];
        if (i._listId == t) {
          return i;
        }
      }
    }
  };
  e.prototype._getOutsideItem = function () {
    for (var t, e = [], i = this.content.childrenCount - 1; i >= 0; i--) {
      t = this.content.children[i];
      if (!this.displayData.find(function (e) {
        return e.id == t._listId;
      })) {
        e.push(t);
      }
    }
    return e;
  };
  e.prototype._delRedundantItem = function () {
    if (this._virtual) {
      for (var t = this._getOutsideItem(), e = t.length - 1; e >= 0; e--) {
        var i = t[e];
        if (!this._scrollItem || i._listId != this._scrollItem._listId) {
          this._pool.put(i);
          for (var o = this._lastDisplayData.length - 1; o >= 0; o--) {
            if (this._lastDisplayData[o] == i._listId) {
              this._lastDisplayData.splice(o, 1);
              break;
            }
          }
        }
      }
    } else {
      for (; this.content.childrenCount > this._numItems;) {
        this._delSingleItem(this.content.children[this.content.childrenCount - 1]);
      }
    }
  };
  e.prototype._delSingleItem = function (t) {
    cc.log("DEL::", t._listId, t);
    t.removeFromParent();
    if (t.destroy) {
      t.destroy();
    }
    t = null;
  };
  e.prototype.aniDelItem = function (t, e, i) {
    var o = this;
    if (!o.checkInited() || o.cyclic || !o._virtual) {
      return cc.error("This function is not allowed to be called!");
    }
    if (o._aniDelRuning) {
      return cc.warn("Please wait for the current deletion to finish!");
    }
    var n;
    var a = o.getItemByListId(t);
    if (a) {
      n = a.getComponent(g.default);
      o._aniDelRuning = true;
      var s = o.displayData[o.displayData.length - 1].id;
      var r = n.selected;
      n.showAni(i, function () {
        var i;
        var n;
        var c;
        if (s < o._numItems - 2) {
          i = s + 1;
        }
        if (i != null) {
          var d = o._calcItemPos(i);
          o.displayData.push(d);
          if (o._virtual) {
            o._createOrUpdateItem(d);
          } else {
            o._createOrUpdateItem2(i);
          }
        } else {
          o._numItems--;
        }
        if (o.selectedMode == l.SINGLE) {
          if (r) {
            o._selectedId = -1;
          } else if (o._selectedId - 1 >= 0) {
            o._selectedId--;
          }
        } else if (o.selectedMode == l.MULT && o.multSelected.length) {
          var u = o.multSelected.indexOf(t);
          if (u >= 0) {
            o.multSelected.splice(u, 1);
          }
          for (var h = o.multSelected.length - 1; h >= 0; h--) {
            if ((p = o.multSelected[h]) >= t) {
              o.multSelected[h]--;
            }
          }
        }
        if (o._customSize) {
          if (o._customSize[t]) {
            delete o._customSize[t];
          }
          var f = {};
          var _ = undefined;
          for (var p in o._customSize) {
            _ = o._customSize[p];
            var g = parseInt(p);
            f[g - (g >= t ? 1 : 0)] = _;
          }
          o._customSize = f;
        }
        for (h = i != null ? i : s; h >= t + 1; h--) {
          if (a = o.getItemByListId(h)) {
            var y = o._calcItemPos(h - 1);
            n = [cc.moveTo(0.2333, v.default.position(y.x, y.y))];
            if (h <= t + 1) {
              c = true;
              n.push(cc.callFunc(function () {
                o._aniDelRuning = false;
                e(t);
              }));
            }
            if (n.length > 1) {
              a.runAction(cc.sequence(n));
            } else {
              a.runAction(n[0]);
            }
          }
        }
        if (!c) {
          o._aniDelRuning = false;
          e(t);
        }
      }, true);
    } else {
      e(t);
    }
  };
  e.prototype.scrollTo = function (t, e, i, o) {
    if (e === undefined) {
      e = 0.5;
    }
    if (i === undefined) {
      i = null;
    }
    if (o === undefined) {
      o = false;
    }
    var n = this;
    if (n.checkInited(false)) {
      if (e == null) {
        e = 0.5;
      } else if (e < 0) {
        e = 0;
      }
      if (t < 0) {
        t = 0;
      } else if (t >= n._numItems) {
        t = n._numItems - 1;
      }
      if (!n._virtual && n._layout && n._layout.enabled) {
        n._layout.updateLayout();
      }
      var a;
      var s;
      var r = n.getItemPos(t);
      switch (n._alignCalcType) {
        case 1:
          a = r.left;
          a -= i != null ? n.node.width * i : n._leftGap;
          r = v.default.position(a, 0);
          break;
        case 2:
          a = r.right - n.node.width;
          a += i != null ? n.node.width * i : n._rightGap;
          r = v.default.position(a + n.content.width, 0);
          break;
        case 3:
          s = r.top;
          s += i != null ? n.node.height * i : n._topGap;
          r = v.default.position(0, -s);
          break;
        case 4:
          s = r.bottom + n.node.height;
          s -= i != null ? n.node.height * i : n._bottomGap;
          r = v.default.position(0, -s + n.content.height);
      }
      var l = n.content.getPosition();
      l = Math.abs(n._sizeType ? l.y : l.x);
      var c = n._sizeType ? r.y : r.x;
      if (Math.abs((n._scrollPos != null ? n._scrollPos : l) - c) > 0.5) {
        n._scrollView.scrollToOffset(r, e);
        n._scrollToListId = t;
        n._scrollToEndTime = new Date().getTime() / 1000 + e;
        n._scrollToSo = n.scheduleOnce(function () {
          if (!n._adheringBarrier) {
            n.adhering = n._adheringBarrier = false;
          }
          n._scrollPos = n._scrollToListId = n._scrollToEndTime = n._scrollToSo = null;
          if (o) {
            var e = n.getItemByListId(t);
            if (e) {
              e.runAction(cc.sequence(cc.scaleTo(0.1, 1.05), cc.scaleTo(0.1, 1)));
            }
          }
        }, e + 0.1);
        if (e <= 0) {
          n._onScrolling();
        }
      }
    }
  };
  e.prototype._calcNearestItem = function () {
    cc.log("_calcNearestItem");
    var t;
    var e;
    var i;
    var o;
    var n;
    var a;
    var s = this;
    s.nearestListId = null;
    if (s._virtual) {
      s._calcViewPos();
    }
    i = s.viewTop;
    o = s.viewRight;
    n = s.viewBottom;
    a = s.viewLeft;
    for (var r = false, l = 0; l < s.content.childrenCount && !r; l += s._colLineNum) {
      if (t = s._virtual ? s.displayData[l] : s._calcExistItemPos(l)) {
        e = s._sizeType ? (t.top + t.bottom) / 2 : e = (t.left + t.right) / 2;
        switch (s._alignCalcType) {
          case 1:
            if (t.right >= a) {
              s.nearestListId = t.id;
              if (a > e) {
                s.nearestListId += s._colLineNum;
              }
              r = true;
            }
            break;
          case 2:
            if (t.left <= o) {
              s.nearestListId = t.id;
              if (o < e) {
                s.nearestListId += s._colLineNum;
              }
              r = true;
            }
            break;
          case 3:
            if (t.bottom <= i) {
              s.nearestListId = t.id;
              if (i < e) {
                s.nearestListId += s._colLineNum;
              }
              r = true;
            }
            break;
          case 4:
            if (t.top >= n) {
              s.nearestListId = t.id;
              if (n > e) {
                s.nearestListId += s._colLineNum;
              }
              r = true;
            }
        }
      }
    }
    if ((t = s._virtual ? s.displayData[s.displayItemNum - 1] : s._calcExistItemPos(s._numItems - 1)) && t.id == s._numItems - 1) {
      e = s._sizeType ? (t.top + t.bottom) / 2 : e = (t.left + t.right) / 2;
      switch (s._alignCalcType) {
        case 1:
          if (o > e) {
            s.nearestListId = t.id;
          }
          break;
        case 2:
          if (a < e) {
            s.nearestListId = t.id;
          }
          break;
        case 3:
          if (n < e) {
            s.nearestListId = t.id;
          }
          break;
        case 4:
          if (i > e) {
            s.nearestListId = t.id;
          }
      }
    }
  };
  e.prototype.prePage = function (t) {
    if (t === undefined) {
      t = 0.5;
    }
    if (this.checkInited()) {
      this.skipPage(this.curPageNum - 1, t);
    }
  };
  e.prototype.nextPage = function (t) {
    if (t === undefined) {
      t = 0.5;
    }
    if (this.checkInited()) {
      this.skipPage(this.curPageNum + 1, t);
    }
  };
  e.prototype.skipPage = function (t, e) {
    var i = this;
    if (i.checkInited()) {
      if (i._slideMode != r.PAGE) {
        return cc.error("This function is not allowed to be called, Must SlideMode = PAGE!");
      } else {
        return void (t < 0 || t >= i._numItems || i.curPageNum != t && (i.curPageNum = t, i.pageChangeEvent && cc.Component.EventHandler.emitEvents([i.pageChangeEvent], t), i.scrollTo(t, e)));
      }
    }
  };
  e.prototype.calcCustomSize = function (t) {
    var e = this;
    if (e.checkInited()) {
      if (!e._itemTmp) {
        return cc.error("Unset template item!");
      }
      if (!e.renderEvent) {
        return cc.error("Unset Render-Event!");
      }
      e._customSize = {};
      var i = cc.instantiate(e._itemTmp);
      e.content.addChild(i);
      for (var o = 0; o < t; o++) {
        cc.Component.EventHandler.emitEvents([e.renderEvent], i, o);
        if (!(i.height == e._itemSize.height && i.width == e._itemSize.width)) {
          e._customSize[o] = e._sizeType ? i.height : i.width;
        }
      }
      if (!Object.keys(e._customSize).length) {
        e._customSize = null;
      }
      i.removeFromParent();
      if (i.destroy) {
        i.destroy();
      }
      return e._customSize;
    }
  };
  a([u({
    type: cc.Enum(s),
    tooltip: ""
  })], e.prototype, "templateType", undefined);
  a([u({
    type: cc.Node,
    tooltip: "",
    visible: function () {
      return this.templateType == s.NODE;
    }
  })], e.prototype, "tmpNode", undefined);
  a([u({
    type: cc.Prefab,
    tooltip: "",
    visible: function () {
      return this.templateType == s.PREFAB;
    }
  })], e.prototype, "tmpPrefab", undefined);
  a([u()], e.prototype, "_slideMode", undefined);
  a([u({
    type: cc.Enum(r),
    tooltip: ""
  })], e.prototype, "slideMode", null);
  a([u({
    type: cc.Float,
    range: [0, 1, 0.1],
    tooltip: "",
    slide: true,
    visible: function () {
      return this._slideMode == r.PAGE;
    }
  })], e.prototype, "pageDistance", undefined);
  a([u({
    type: cc.Component.EventHandler,
    tooltip: "",
    visible: function () {
      return this._slideMode == r.PAGE;
    }
  })], e.prototype, "pageChangeEvent", undefined);
  a([u()], e.prototype, "_virtual", undefined);
  a([u({
    type: cc.Boolean,
    tooltip: ""
  })], e.prototype, "virtual", null);
  a([u({
    tooltip: "",
    visible: function () {
      var t = this.slideMode == r.NORMAL;
      if (!t) {
        this.cyclic = false;
      }
      return t;
    }
  })], e.prototype, "cyclic", undefined);
  a([u({
    tooltip: "",
    visible: function () {
      return this.virtual;
    }
  })], e.prototype, "lackCenter", undefined);
  a([u({
    tooltip: "",
    visible: function () {
      var t = this.virtual && !this.lackCenter;
      if (!t) {
        this.lackSlide = false;
      }
      return t;
    }
  })], e.prototype, "lackSlide", undefined);
  a([u({
    type: cc.Integer
  })], e.prototype, "_updateRate", undefined);
  a([u({
    type: cc.Integer,
    range: [0, 6, 1],
    tooltip: "",
    slide: true
  })], e.prototype, "updateRate", null);
  a([u({
    type: cc.Integer,
    range: [0, 12, 1],
    tooltip: "",
    slide: true
  })], e.prototype, "frameByFrameRenderNum", undefined);
  a([u({
    type: cc.Component.EventHandler,
    tooltip: ""
  })], e.prototype, "renderEvent", undefined);
  a([u({
    type: cc.Enum(l),
    tooltip: ""
  })], e.prototype, "selectedMode", undefined);
  a([u({
    tooltip: "",
    visible: function () {
      return this.selectedMode == l.SINGLE;
    }
  })], e.prototype, "repeatEventSingle", undefined);
  a([u({
    type: cc.Component.EventHandler,
    tooltip: "",
    visible: function () {
      return this.selectedMode > l.NONE;
    }
  })], e.prototype, "selectedEvent", undefined);
  a([u({
    serializable: false
  })], e.prototype, "_numItems", undefined);
  return a([d, h(), f("自定义组件/List"), p(cc.ScrollView), _(-5000)], e);
}(cc.Component);
exports.default = y;