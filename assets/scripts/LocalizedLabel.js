var i = require("./LanguageData");
cc.Class({
  extends: cc.Component,
  editor: {
    executeInEditMode: true,
    menu: "i18n/LocalizedLabel"
  },
  properties: {
    dataID: {
      get: function () {
        return this._dataID;
      },
      set: function (t) {
        if (this._dataID !== t) {
          this._dataID = t;
          this.updateLabel();
        }
      }
    },
    _dataID: ""
  },
  onLoad: function () {
    if (!i.inst) {
      i.init();
    }
    this.fetchRender();
  },
  fetchRender: function () {
    var t = this.getComponent(cc.Label);
    if (t) {
      this.label = t;
      return void this.updateLabel();
    }
  },
  updateLabel: function () {
    if (this.label) {
      if (i.t(this.dataID)) {
        this.label.string = i.t(this.dataID);
      }
    } else {
      cc.error("Failed to update localized label, label component is invalid!");
    }
  }
});