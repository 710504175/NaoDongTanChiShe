var i = 0;
var o = 8;
function n(t, e) {
  t[e >> 5] |= 128 << e % 32;
  t[14 + (e + 64 >>> 9 << 4)] = e;
  for (var i = 1732584193, o = -271733879, n = -1732584194, a = 271733878, u = 0; u < t.length; u += 16) {
    var h = i;
    var f = o;
    var _ = n;
    var p = a;
    i = s(i, o, n, a, t[u + 0], 7, -680876936);
    a = s(a, i, o, n, t[u + 1], 12, -389564586);
    n = s(n, a, i, o, t[u + 2], 17, 606105819);
    o = s(o, n, a, i, t[u + 3], 22, -1044525330);
    i = s(i, o, n, a, t[u + 4], 7, -176418897);
    a = s(a, i, o, n, t[u + 5], 12, 1200080426);
    n = s(n, a, i, o, t[u + 6], 17, -1473231341);
    o = s(o, n, a, i, t[u + 7], 22, -45705983);
    i = s(i, o, n, a, t[u + 8], 7, 1770035416);
    a = s(a, i, o, n, t[u + 9], 12, -1958414417);
    n = s(n, a, i, o, t[u + 10], 17, -42063);
    o = s(o, n, a, i, t[u + 11], 22, -1990404162);
    i = s(i, o, n, a, t[u + 12], 7, 1804603682);
    a = s(a, i, o, n, t[u + 13], 12, -40341101);
    n = s(n, a, i, o, t[u + 14], 17, -1502002290);
    i = r(i, o = s(o, n, a, i, t[u + 15], 22, 1236535329), n, a, t[u + 1], 5, -165796510);
    a = r(a, i, o, n, t[u + 6], 9, -1069501632);
    n = r(n, a, i, o, t[u + 11], 14, 643717713);
    o = r(o, n, a, i, t[u + 0], 20, -373897302);
    i = r(i, o, n, a, t[u + 5], 5, -701558691);
    a = r(a, i, o, n, t[u + 10], 9, 38016083);
    n = r(n, a, i, o, t[u + 15], 14, -660478335);
    o = r(o, n, a, i, t[u + 4], 20, -405537848);
    i = r(i, o, n, a, t[u + 9], 5, 568446438);
    a = r(a, i, o, n, t[u + 14], 9, -1019803690);
    n = r(n, a, i, o, t[u + 3], 14, -187363961);
    o = r(o, n, a, i, t[u + 8], 20, 1163531501);
    i = r(i, o, n, a, t[u + 13], 5, -1444681467);
    a = r(a, i, o, n, t[u + 2], 9, -51403784);
    n = r(n, a, i, o, t[u + 7], 14, 1735328473);
    i = l(i, o = r(o, n, a, i, t[u + 12], 20, -1926607734), n, a, t[u + 5], 4, -378558);
    a = l(a, i, o, n, t[u + 8], 11, -2022574463);
    n = l(n, a, i, o, t[u + 11], 16, 1839030562);
    o = l(o, n, a, i, t[u + 14], 23, -35309556);
    i = l(i, o, n, a, t[u + 1], 4, -1530992060);
    a = l(a, i, o, n, t[u + 4], 11, 1272893353);
    n = l(n, a, i, o, t[u + 7], 16, -155497632);
    o = l(o, n, a, i, t[u + 10], 23, -1094730640);
    i = l(i, o, n, a, t[u + 13], 4, 681279174);
    a = l(a, i, o, n, t[u + 0], 11, -358537222);
    n = l(n, a, i, o, t[u + 3], 16, -722521979);
    o = l(o, n, a, i, t[u + 6], 23, 76029189);
    i = l(i, o, n, a, t[u + 9], 4, -640364487);
    a = l(a, i, o, n, t[u + 12], 11, -421815835);
    n = l(n, a, i, o, t[u + 15], 16, 530742520);
    i = c(i, o = l(o, n, a, i, t[u + 2], 23, -995338651), n, a, t[u + 0], 6, -198630844);
    a = c(a, i, o, n, t[u + 7], 10, 1126891415);
    n = c(n, a, i, o, t[u + 14], 15, -1416354905);
    o = c(o, n, a, i, t[u + 5], 21, -57434055);
    i = c(i, o, n, a, t[u + 12], 6, 1700485571);
    a = c(a, i, o, n, t[u + 3], 10, -1894986606);
    n = c(n, a, i, o, t[u + 10], 15, -1051523);
    o = c(o, n, a, i, t[u + 1], 21, -2054922799);
    i = c(i, o, n, a, t[u + 8], 6, 1873313359);
    a = c(a, i, o, n, t[u + 15], 10, -30611744);
    n = c(n, a, i, o, t[u + 6], 15, -1560198380);
    o = c(o, n, a, i, t[u + 13], 21, 1309151649);
    i = c(i, o, n, a, t[u + 4], 6, -145523070);
    a = c(a, i, o, n, t[u + 11], 10, -1120210379);
    n = c(n, a, i, o, t[u + 2], 15, 718787259);
    o = c(o, n, a, i, t[u + 9], 21, -343485551);
    i = d(i, h);
    o = d(o, f);
    n = d(n, _);
    a = d(a, p);
  }
  return Array(i, o, n, a);
}
function a(t, e, i, o, n, a) {
  return d((s = d(d(e, t), d(o, a))) << (r = n) | s >>> 32 - r, i);
  var s;
  var r;
}
function s(t, e, i, o, n, s, r) {
  return a(e & i | ~e & o, t, e, n, s, r);
}
function r(t, e, i, o, n, s, r) {
  return a(e & o | i & ~o, t, e, n, s, r);
}
function l(t, e, i, o, n, s, r) {
  return a(e ^ i ^ o, t, e, n, s, r);
}
function c(t, e, i, o, n, s, r) {
  return a(i ^ (e | ~o), t, e, n, s, r);
}
function d(t, e) {
  var i = (65535 & t) + (65535 & e);
  return (t >> 16) + (e >> 16) + (i >> 16) << 16 | 65535 & i;
}
function u(t) {
  for (var e = Array(), i = (1 << o) - 1, n = 0; n < t.length * o; n += o) {
    e[n >> 5] |= (t.charCodeAt(n / o) & i) << n % 32;
  }
  return e;
}
function h(t) {
  for (var e = i ? "0123456789ABCDEF" : "0123456789abcdef", o = "", n = 0; n < 4 * t.length; n++) {
    o += e.charAt(t[n >> 2] >> n % 4 * 8 + 4 & 15) + e.charAt(t[n >> 2] >> n % 4 * 8 & 15);
  }
  return o;
}
module.exports = function (t) {
  return h(n(u(t), t.length * o));
};