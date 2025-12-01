Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.loadJsAsync = undefined;
exports.loadJsAsync = function (t, e, i) {
  if (e === undefined) {
    e = false;
  }
  return new Promise(function (o, n) {
    var a = document.createElement("script");
    a.src = t;
    a.async = e;
    if (i) {
      for (var s in i) {
        a.setAttribute(s, i[s]);
      }
    }
    var r = function () {
      a.removeEventListener("load", r);
      o();
    };
    a.addEventListener("load", r);
    a.addEventListener("error", function (e) {
      console.error(e);
      n(new Error("Failed to load " + t));
    });
    (document.getElementsByTagName("head")[0] || document.documentElement).appendChild(a);
  });
};