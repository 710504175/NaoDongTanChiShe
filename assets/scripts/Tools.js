var o = exports;
Object.defineProperty(o, "__esModule", {
  value: true
});
var n = function () {
  function t() {}
  t.adjustAngle = function (t, e) {
    if (e === undefined) {
      e = true;
    }
    var i = e ? 2 * Math.PI : 360;
    var o = t % i;
    if (o < 0) {
      return o + i;
    } else {
      return o;
    }
  };
  t.angleToPI = function (t) {
    return t * Math.PI / 180;
  };
  t.PIToAngle = function (t) {
    return 180 * t / Math.PI;
  };
  t.getRange = function (t, e, i) {
    if (t > i) {
      t = i;
    }
    if (t < e) {
      t = e;
    }
    return t;
  };
  t.changeRect = function (t, e) {
    var i = t.x - e;
    var o = t.y - e;
    var n = t.width + 2 * e;
    var a = t.height + 2 * e;
    return new cc.Rect(i, o, n, a);
  };
  t.randomRange = function (t, e) {
    var i = e - t;
    if (i <= 0) {
      return t;
    } else {
      return t + Math.random() * i % i;
    }
  };
  t.randomRangeInt = function (t, e) {
    var i = this.randomRange(t, e);
    return Math.floor(i);
  };
  t.rltPos_node = function (t, e) {
    var i = e.convertToWorldSpaceAR(cc.v2(0, 0));
    return t.convertToNodeSpaceAR(i);
  };
  t.rltPos_wp = function (t, e) {
    return t.convertToNodeSpaceAR(e);
  };
  t.timeFormat = function (t, e) {
    var i = e;
    t.toUpperCase();
    var o = t.indexOf("H");
    var n = t.indexOf("HH");
    if (o >= 0 || n >= 0) {
      var a = Math.floor(i / 3600);
      i -= 3600 * a;
      t = n >= 0 ? t.replace("HH", (a > 9 ? "" : "0") + a) : t.replace("H", "" + a);
    }
    o = t.indexOf("M");
    n = t.indexOf("MM");
    if (o >= 0 || n >= 0) {
      var s = Math.floor(i / 60);
      i -= 60 * s;
      t = n >= 0 ? t.replace("MM", (s > 9 ? "" : "0") + s) : t.replace("M", "" + s);
    }
    o = t.indexOf("S");
    n = t.indexOf("SS");
    if (o >= 0 || n >= 0) {
      var r = Math.floor(i);
      t = n >= 0 ? t.replace("SS", (r > 9 ? "" : "0") + r) : t.replace("S", "" + r);
    }
    return t;
  };
  t.getDate = function () {
    var t = new Date();
    var e = 10000 * t.getFullYear();
    return (e += 100 * (t.getMonth() + 1)) + t.getDate();
  };
  t.getTime = function () {
    var t = new Date();
    var e = 10000 * t.getHours();
    return (e += 100 * t.getMinutes()) + t.getSeconds();
  };
  t.ajax = function (t) {
    var e = new XMLHttpRequest();
    e.timeout = t.timeout || 5000;
    if (t.type == "get") {
      var i = "";
      for (var o in t.data) {
        i += "&" + o + "=" + t.data[o];
      }
      i = i.slice(1);
      var n = t.url + "?" + i;
      e.open("get", n);
      e.send();
    } else if (t.type == "post") {
      e.open("post", t.url);
      e.setRequestHeader("content-type", "application/x-www-form-urlencoded");
      e.send(JSON.stringify(t.data));
    }
    e.onreadystatechange = function () {
      if (e.readyState == 4 && e.status == 200) {
        console.log("ajax：请求成功");
        if (t.success) {
          t.success(e.responseText);
        }
      } else if (e.status != 200) {
        console.log("ajax：请求失败");
        if (t.error) {
          t.error(e.status);
        }
      }
    };
  };
  t.compareVersion = function (t, e) {
    for (var i = t.split("."), o = e.split("."), n = 0; n < i.length; n++) {
      if (n >= o.length) {
        return 1;
      }
      var a = parseInt(i[n]);
      var s = parseInt(o[n]);
      if (a > s) {
        return 1;
      }
      if (s < a) {
        return -1;
      }
    }
    if (i.length == o.length) {
      return 0;
    } else {
      return -1;
    }
  };
  t.M_2PI = 2 * Math.PI;
  t.M_PI2 = Math.PI / 2;
  t.M_PI0 = 0;
  t.M_PI90 = Math.PI / 2;
  t.M_PI180 = Math.PI;
  t.M_PI270 = 3 * Math.PI / 2;
  t.M_PI360 = 2 * Math.PI;
  return t;
}();
o.default = n;