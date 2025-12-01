Object.defineProperty(exports, "__esModule", {
  value: true
});
var o = require("./Utils");
var n = function () {
  function t() {
    this._serverConfig = null;
  }
  Object.defineProperty(t.prototype, "ServerConfig", {
    get: function () {
      return this._serverConfig;
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.init = function () {
    this._loadConfig();
  };
  t.prototype._loadConfig = function () {
    o.utils.emitServerInitEvent();
  };
  t.prototype.sendEvent = function () {};
  t.prototype.postLevel = function () {};
  return t;
}();
exports.default = n;