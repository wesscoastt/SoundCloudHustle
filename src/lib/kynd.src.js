function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toConsumableArray(a) { return _arrayWithoutHoles(a) || _iterableToArray(a) || _unsupportedIterableToArray(a) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayWithoutHoles(a) { if (Array.isArray(a)) return _arrayLikeToArray(a); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(r, t) { for (var o = 0; o < t.length; o++) { var i = t[o]; i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, _toPropertyKey(i.key), i); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(e, t) { var _n9 = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n9) { if (Array.isArray(e) || (_n9 = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n9 && (e = _n9); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, u, i = !0; return { s: function s() { _n9 = _n9.call(e); }, n: function n() { i = !0; var r = _n9.next(); return r.done ? { done: !0 } : { value: r.value, done: i = !1 }; }, e: function e(r) { a = !0, u = r; }, f: function f() { try { i || null == _n9.return || _n9.return(); } finally { if (a) throw u; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var KYND = function () {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = function __defNormalProp(obj, key, value) {
    return key in obj ? __defProp(obj, key, {
      enumerable: true,
      configurable: true,
      writable: true,
      value: value
    }) : obj[key] = value;
  };
  var __spreadValues = function __spreadValues(a, b) {
    for (var prop in b || (b = {})) if (__hasOwnProp.call(b, prop)) __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols) {
      var _iterator = _createForOfIteratorHelper(__getOwnPropSymbols(b)),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var prop = _step.value;
          if (__propIsEnum.call(b, prop)) __defNormalProp(a, prop, b[prop]);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    return a;
  };
  var __spreadProps = function __spreadProps(a, b) {
    return __defProps(a, __getOwnPropDescs(b));
  };
  var __commonJS = function __commonJS(cb, mod) {
    return function __require() {
      try {
        return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = {
          exports: {}
        }).exports, mod), mod.exports;
      } catch (e) {
        throw mod = 0, e;
      }
    };
  };
  var __export = function __export(target, all) {
    for (var name in all) __defProp(target, name, {
      get: all[name],
      enumerable: true
    });
  };
  var __copyProps = function __copyProps(to, from, except, desc) {
    if (from && _typeof(from) === "object" || typeof from === "function") {
      var _iterator2 = _createForOfIteratorHelper(__getOwnPropNames(from)),
        _step2;
      try {
        var _loop = function _loop() {
          var key = _step2.value;
          if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
            get: function get() {
              return from[key];
            },
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
          });
        };
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          _loop();
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    }
    return to;
  };
  var __toESM = function __toESM(mod, isNodeMode, target) {
    return target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
      value: mod,
      enumerable: true
    }) : target, mod);
  };
  var __toCommonJS = function __toCommonJS(mod) {
    return __copyProps(__defProp({}, "__esModule", {
      value: true
    }), mod);
  };
  var __publicField = function __publicField(obj, key, value) {
    return __defNormalProp(obj, _typeof(key) !== "symbol" ? key + "" : key, value);
  };
  var require_three = __commonJS({
    "shim/three.js": function shim_threeJs(exports, module) {
      var T = window.THREE;
      if (!T.SRGBColorSpace) {
        T.SRGBColorSpace = "srgb";
        T.NoColorSpace = "";
        T.LinearSRGBColorSpace = "srgb-linear";
        Object.defineProperty(T.Texture.prototype, "colorSpace", {
          configurable: true,
          get: function get() {
            return this.encoding === T.sRGBEncoding ? "srgb" : "";
          },
          set: function set(v) {
            this.encoding = v === "srgb" ? T.sRGBEncoding : T.LinearEncoding;
          }
        });
      }
      if (!T.CapsuleGeometry) {
        T.CapsuleGeometry = function (radius, length, capSegments, radialSegments) {
          radius = radius === void 0 ? 1 : radius;
          length = length === void 0 ? 1 : length;
          capSegments = capSegments || 4;
          radialSegments = radialSegments || 8;
          var path = new T.Path();
          path.absarc(0, -length / 2, radius, Math.PI * 1.5, 0);
          path.absarc(0, length / 2, radius, 0, Math.PI * 0.5);
          var g3 = new T.LatheGeometry(path.getPoints(capSegments), radialSegments);
          g3.type = "CapsuleGeometry";
          g3.parameters = {
            radius: radius,
            length: length,
            capSegments: capSegments,
            radialSegments: radialSegments
          };
          return g3;
        };
      }
      if (!T.__kyndCM) {
        CM2 = T.__kyndCM = {
          on: false,
          inStyle: false
        };
        setHex0 = T.Color.prototype.setHex, setStyle0 = T.Color.prototype.setStyle;
        T.Color.prototype.setHex = function (h) {
          setHex0.call(this, h);
          if (CM2.on && !CM2.inStyle) this.convertSRGBToLinear();
          return this;
        };
        T.Color.prototype.setStyle = function (st) {
          CM2.inStyle = true;
          try {
            setStyle0.call(this, st);
          } finally {
            CM2.inStyle = false;
          }
          if (CM2.on) this.convertSRGBToLinear();
          return this;
        };
        bind0 = T.SkinnedMesh.prototype.bind;
        T.SkinnedMesh.prototype.bind = function (sk, m) {
          var ms = Array.isArray(this.material) ? this.material : [this.material],
            i;
          for (i = 0; i < ms.length; i++) if (ms[i] && !ms[i].skinning) {
            ms[i].skinning = true;
            ms[i].needsUpdate = true;
          }
          return bind0.call(this, sk, m);
        };
      }
      var CM2;
      var setHex0;
      var setStyle0;
      var bind0;
      if (!("userData" in T.Texture.prototype) && !T.__texUD) {
        T.__texUD = true;
        Object.defineProperty(T.Texture.prototype, "userData", {
          configurable: true,
          get: function get() {
            var u = {};
            Object.defineProperty(this, "userData", {
              value: u,
              writable: true,
              configurable: true
            });
            return u;
          },
          set: function set(v) {
            Object.defineProperty(this, "userData", {
              value: v,
              writable: true,
              configurable: true
            });
          }
        });
      }
      module.exports = T;
    }
  });
  var index_exports = {};
  __export(index_exports, {
    KyndAvatar: function KyndAvatar() {
      return _KyndAvatar2;
    },
    PD_NAVY: function PD_NAVY() {
      return _PD_NAVY;
    },
    Rng: function Rng() {
      return _Rng;
    },
    appearance: function appearance() {
      return appearance_exports;
    },
    bakeBody: function bakeBody() {
      return _bakeBody;
    },
    bodyKeyFor: function bodyKeyFor() {
      return _bodyKeyFor;
    },
    hasBody: function hasBody() {
      return _hasBody;
    },
    inheritAppearance: function inheritAppearance() {
      return _inheritAppearance;
    },
    makeAvatar: function makeAvatar() {
      return _makeAvatar;
    },
    modernLook: function modernLook() {
      return _modernLook;
    },
    primeBody: function primeBody() {
      return _primeBody;
    },
    randomAppearance: function randomAppearance() {
      return _randomAppearance;
    },
    unpinBody: function unpinBody() {
      return _unpinBody;
    },
    warmup: function warmup() {
      return _warmup;
    },
    withKit: function withKit() {
      return _withKit;
    }
  });
  var THREE13 = __toESM(require_three());
  var THREE12 = __toESM(require_three());
  var THREE3 = __toESM(require_three());
  var THREE2 = __toESM(require_three());
  var THREE = __toESM(require_three());
  function hash2(x, y, seed) {
    var h = x * 374761393 + y * 668265263 + seed * 2147483647 | 0;
    h = Math.imul(h ^ h >>> 13, 1274126177);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  }
  function vnoise(x, y, p, seed) {
    var xi = Math.floor(x);
    var yi = Math.floor(y);
    var xf = x - xi;
    var yf = y - yi;
    var u = xf * xf * (3 - 2 * xf);
    var v = yf * yf * (3 - 2 * yf);
    var w = function w(a2) {
      return (a2 % p + p) % p;
    };
    var a = hash2(w(xi), w(yi), seed);
    var b = hash2(w(xi + 1), w(yi), seed);
    var c = hash2(w(xi), w(yi + 1), seed);
    var d = hash2(w(xi + 1), w(yi + 1), seed);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y, baseFreq, octaves) {
    var seed = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 1;
    var sum = 0;
    var amp = 0.5;
    var norm = 0;
    var f = baseFreq;
    for (var o = 0; o < octaves; o++) {
      sum += vnoise(x * f, y * f, f, seed + o * 17) * amp;
      norm += amp;
      amp *= 0.5;
      f *= 2;
    }
    return sum / norm;
  }
  function fromPixels(size, fn) {
    var srgb = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
    var canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    var ctx = canvas.getContext("2d", {
      willReadFrequently: true
    });
    var img = ctx.createImageData(size, size);
    for (var y = 0; y < size; y++) {
      for (var x = 0; x < size; x++) {
        var _fn = fn(x / size, y / size),
          _fn2 = _slicedToArray(_fn, 3),
          r = _fn2[0],
          g3 = _fn2[1],
          b = _fn2[2];
        var i = (y * size + x) * 4;
        img.data[i] = r;
        img.data[i + 1] = g3;
        img.data[i + 2] = b;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return finish(canvas, srgb);
  }
  function finish(canvas, srgb) {
    var tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.anisotropy = 8;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    return tex;
  }
  var grey = function grey(v) {
    var c = Math.max(0, Math.min(255, Math.round(v * 255)));
    return [c, c, c];
  };
  var cache = new Map();
  function cached(key, make) {
    var t = cache.get(key);
    if (!t) {
      t = make();
      cache.set(key, t);
    }
    return t;
  }
  function detailTexture(kind) {
    return cached("detail:".concat(kind), function () {
      switch (kind) {
        case "wood":
          return fromPixels(256, function (u, v) {
            var warp = fbm(u, v, 4, 3, 3) * 0.6;
            var grain = Math.sin((u * 34 + warp * 6) * Math.PI) * 0.5 + 0.5;
            var fine = fbm(u * 1, v, 64, 2, 5);
            var streak = fbm(u, v * 0.25, 16, 3, 9);
            return grey(0.36 + grain * 0.16 + fine * 0.14 + streak * 0.22);
          });
        case "plank":
          return fromPixels(256, function (u, v) {
            var boards = 4;
            var b = Math.floor(u * boards);
            var bu = u * boards - b;
            var seam = bu < 0.035 || bu > 0.965 ? 0.12 : 1;
            var offset = hash2(b, 0, 7);
            var joint = Math.abs((v + offset) % 1 - 0.5) < 6e-3 ? 0.3 : 1;
            var grain = Math.sin((bu * 18 + fbm(u, v, 4, 3, b + 1) * 5) * Math.PI) * 0.5 + 0.5;
            var tone = 0.8 + hash2(b, 1, 3) * 0.35;
            return grey((0.3 + grain * 0.12 + fbm(u, v, 32, 3, 11) * 0.2) * tone * seam * joint + 0.08);
          });
        case "plaster":
          return fromPixels(256, function (u, v) {
            var blotch = fbm(u, v, 3, 4, 21);
            var fine = fbm(u, v, 48, 2, 22);
            return grey(0.42 + blotch * 0.18 + fine * 0.08);
          });
        case "stone":
          return fromPixels(256, function (u, v) {
            var rows2 = 5;
            var r = Math.floor(v * rows2);
            var rv = v * rows2 - r;
            var off = r % 2 * 0.5 + hash2(r, 2, 4) * 0.2;
            var cols2 = 3;
            var cu = (u + off / cols2) * cols2 % 1;
            var c = Math.floor((u + off / cols2) * cols2);
            var edge = Math.min(rv, 1 - rv, cu * 1.6, (1 - cu) * 1.6);
            var mortar = edge < 0.06 ? 0.25 : 1;
            var face = 0.75 + hash2(c, r, 8) * 0.3;
            var pits = fbm(u, v, 24, 3, 31);
            var shade2 = edge < 0.14 ? 0.85 + edge : 1;
            return grey((0.28 + pits * 0.3) * face * mortar * shade2 + 0.1);
          });
        case "fieldstone":
          return fieldstone();
        case "fabric":
          return fromPixels(128, function (u, v) {
            var warp = Math.sin(u * 128 * Math.PI) * 0.5 + 0.5;
            var weft = Math.sin(v * 128 * Math.PI) * 0.5 + 0.5;
            var slub = fbm(u, v, 8, 3, 41);
            return grey(0.4 + warp * weft * 0.12 + slub * 0.2);
          });
        case "soil":
          return fromPixels(256, function (u, v) {
            return grey(0.3 + fbm(u, v, 8, 5, 51) * 0.35 + (hash2(Math.floor(u * 256), Math.floor(v * 256), 52) > 0.97 ? 0.15 : 0));
          });
        case "metal":
          return fromPixels(128, function (u, v) {
            return grey(0.4 + fbm(u, v, 6, 4, 61) * 0.2 + fbm(u, v, 64, 2, 62) * 0.1);
          });
        case "thatch":
          return fromPixels(256, function (u, v) {
            var strands = Math.sin((u * 90 + fbm(u, v, 6, 2, 71) * 12) * Math.PI) * 0.5 + 0.5;
            var bands = Math.sin(v * 12 * Math.PI) * 0.5 + 0.5;
            return grey(0.28 + strands * 0.22 + bands * 0.1 + fbm(u, v, 16, 3, 72) * 0.2);
          });
        case "straw":
          return fromPixels(128, function (u, v) {
            return grey(0.35 + (Math.sin((u * 60 + v * 8) * Math.PI) * 0.5 + 0.5) * 0.2 + fbm(u, v, 16, 3, 81) * 0.2);
          });
        case "skin":
          return fromPixels(128, function (u, v) {
            return grey(0.46 + fbm(u, v, 16, 3, 91) * 0.08);
          });
        case "hair":
          return fromPixels(128, function (u, v) {
            return grey(0.3 + (Math.sin((u * 70 + fbm(u, v, 4, 2, 95) * 6) * Math.PI) * 0.5 + 0.5) * 0.3 + fbm(u, v, 32, 2, 96) * 0.15);
          });
        case "leather":
          return fromPixels(128, function (u, v) {
            return grey(0.36 + fbm(u, v, 12, 4, 101) * 0.26);
          });
        case "ceramic":
          return fromPixels(128, function (u, v) {
            return grey(0.44 + fbm(u, v, 5, 3, 111) * 0.12);
          });
      }
    });
  }
  function fieldstone() {
    var N = 7;
    var pts = [];
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) pts.push([(i + 0.15 + hash2(i, j, 141) * 0.7) / N, (j + 0.15 + hash2(i, j, 142) * 0.7) / N]);
    return fromPixels(256, function (u, v) {
      var d1 = 9;
      var d2 = 9;
      var cell = 0;
      var ci = Math.floor(u * N);
      var cj = Math.floor(v * N);
      for (var dj = -2; dj <= 2; dj++) {
        for (var di = -2; di <= 2; di++) {
          var _i2 = ci + di;
          var _j2 = cj + dj;
          var wi = (_i2 % N + N) % N;
          var wj = (_j2 % N + N) % N;
          var p = pts[wj * N + wi];
          var px = p[0] + Math.floor(_i2 / N);
          var py = p[1] + Math.floor(_j2 / N);
          var d = Math.hypot((u - px) * 0.85, v - py);
          if (d < d1) {
            d2 = d1;
            d1 = d;
            cell = wj * N + wi;
          } else if (d < d2) d2 = d;
        }
      }
      var edge = (d2 - d1) * N;
      if (edge < 0.09) return grey(0.16 + fbm(u, v, 32, 2, 143) * 0.1);
      var dome = Math.min(1, (edge - 0.09) / 0.35);
      var tone = 0.42 + hash2(cell, 3, 144) * 0.2;
      return grey((tone + fbm(u, v, 24, 3, 145) * 0.18) * (0.72 + 0.28 * Math.sqrt(dome)));
    });
  }
  var DEFAULTS = {
    wood: {
      scale: 1.1,
      strength: 0.55,
      bump: 0.012
    },
    plank: {
      scale: 0.55,
      strength: 0.7,
      bump: 0.02
    },
    plaster: {
      scale: 0.45,
      strength: 0.4,
      bump: 0.01
    },
    plasterBrick: {
      scale: 0.11,
      strength: 0.9,
      bump: 0.02
    },
    stone: {
      scale: 0.7,
      strength: 0.75,
      bump: 0.035
    },
    fieldstone: {
      scale: 0.55,
      strength: 0.9,
      bump: 0.05
    },
    fabric: {
      scale: 7,
      strength: 0.35,
      bump: 4e-3
    },
    soil: {
      scale: 0.6,
      strength: 0.6,
      bump: 0.02
    },
    metal: {
      scale: 2,
      strength: 0.45,
      bump: 6e-3
    },
    thatch: {
      scale: 0.7,
      strength: 0.75,
      bump: 0.05
    },
    straw: {
      scale: 2.5,
      strength: 0.55,
      bump: 0.01
    },
    skin: {
      scale: 5,
      strength: 0.18,
      bump: 0
    },
    hair: {
      scale: 10,
      strength: 0.6,
      bump: 4e-3
    },
    leather: {
      scale: 4,
      strength: 0.45,
      bump: 5e-3
    },
    ceramic: {
      scale: 3,
      strength: 0.3,
      bump: 3e-3
    }
  };
  var plasterBrickTex = null;
  function plasterBrick() {
    if (plasterBrickTex) return plasterBrickTex;
    var size = 1024;
    var c = document.createElement("canvas");
    c.width = c.height = size;
    var ctx = c.getContext("2d", {
      willReadFrequently: true
    });
    var plaster = detailTexture("plaster").image;
    for (var y = 0; y < 2; y++) for (var x = 0; x < 2; x++) ctx.drawImage(plaster, x * size / 2, y * size / 2, size / 2, size / 2);
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = "rgb(255,255,247)";
    ctx.fillRect(0, 0, size, size);
    ctx.globalCompositeOperation = "source-over";
    var rnd = function rnd(x, y) {
      var s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      return s - Math.floor(s);
    };
    var patches = [[0.2, 0.68, 0.075], [0.71, 0.27, 0.06], [0.58, 0.8, 0.045], [0.33, 0.22, 0.035], [0.86, 0.58, 0.03], [0.1, 0.36, 0.018], [0.47, 0.5, 0.014], [0.79, 0.88, 0.02]];
    var blob2 = function blob2(cx, cy, rad, k) {
      var path = new Path2D();
      var ph = [rnd(cx, cy), rnd(cy, cx), rnd(cx + 1, cy), rnd(cx, cy + 1)].map(function (v) {
        return v * Math.PI * 2;
      });
      var squash = 1.2 + rnd(cx * 3, cy) * 0.5;
      for (var i = 0; i <= 120; i++) {
        var a = i / 120 * Math.PI * 2;
        var wob = 1 + Math.sin(a * 2 + ph[0]) * 0.17 + Math.sin(a * 3 + ph[1]) * 0.12 + Math.sin(a * 7 + ph[2]) * 0.06 + Math.sin(a * 13 + ph[3]) * 0.035;
        var r = rad * k * wob;
        var px = (cx + Math.cos(a) * r) * size,
          py = (cy + Math.sin(a) * r / squash) * size;
        if (i === 0) path.moveTo(px, py);else path.lineTo(px, py);
      }
      path.closePath();
      return path;
    };
    var ROWS = 128,
      COLS = 56;
    var rowH = size / ROWS,
      colW = size / COLS;
    for (var _i3 = 0, _patches = patches; _i3 < _patches.length; _i3++) {
      var _patches$_i = _slicedToArray(_patches[_i3], 3),
        cx = _patches$_i[0],
        cy = _patches$_i[1],
        rad = _patches$_i[2];
      var outer = blob2(cx, cy, rad, 1);
      ctx.save();
      ctx.clip(outer);
      ctx.fillStyle = "rgb(117,107,97)";
      ctx.fillRect(0, 0, size, size);
      var y0 = Math.floor((cy - rad) * ROWS) - 2,
        y1 = Math.ceil((cy + rad) * ROWS) + 2;
      for (var row = Math.max(0, y0); row < Math.min(ROWS, y1); row++) {
        var off = row % 2 * 0.5;
        for (var col2 = Math.floor((cx - rad * 1.5) * COLS) - 1; col2 < (cx + rad * 1.5) * COLS + 1; col2++) {
          var tone = 0.8 + rnd(col2, row) * 0.35;
          ctx.fillStyle = "rgb(".concat(Math.round(143 * tone), ",").concat(Math.round(97 * tone), ",").concat(Math.round(77 * tone), ")");
          ctx.fillRect((col2 - off + 0.07) * colW, (row + 0.16) * rowH, colW * 0.93, rowH * 0.84);
        }
      }
      var lip = new Path2D();
      lip.addPath(outer);
      lip.addPath(blob2(cx, cy, rad, 0.82));
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fill(lip, "evenodd");
      ctx.restore();
    }
    var t = new THREE2.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE2.RepeatWrapping;
    t.colorSpace = THREE2.NoColorSpace;
    t.anisotropy = 8;
    plasterBrickTex = t;
    return t;
  }
  function applyDetail(material, opts) {
    var _a, _b, _c, _d2;
    var d = DEFAULTS[opts.kind];
    var tex = opts.kind === "plasterBrick" ? plasterBrick() : detailTexture(opts.kind);
    var world = ((_a = opts.space) != null ? _a : "world") === "world";
    var uniforms = {
      tDetail: {
        value: tex
      },
      uDScale: {
        value: (_b = opts.scale) != null ? _b : d.scale
      },
      uDStrength: {
        value: (_c = opts.strength) != null ? _c : d.strength
      },
      uDBump: {
        value: (_d2 = opts.bump) != null ? _d2 : d.bump
      }
    };
    material.onBeforeCompile = function (shader) {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vDPos;\nvarying vec3 vDNrm;").replace("#include <begin_vertex>", "#include <begin_vertex>\n        vec4 dPos = vec4(transformed, 1.0);\n        vec3 dNrm = objectNormal;\n        ".concat(world ? "#ifdef USE_INSTANCING\n          dPos = instanceMatrix * dPos;\n          dNrm = mat3(instanceMatrix) * dNrm;\n        #endif\n        dPos = modelMatrix * dPos;\n        dNrm = mat3(modelMatrix) * dNrm;" : "", "\n        vDPos = dPos.xyz;\n        vDNrm = normalize(dNrm);"));
      shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\n        uniform sampler2D tDetail;\n        uniform float uDScale;\n        uniform float uDStrength;\n        uniform float uDBump;\n        varying vec3 vDPos;\n        varying vec3 vDNrm;\n        vec3 detailSample() {\n          vec3 w = pow(abs(normalize(vDNrm)), vec3(4.0));\n          w /= (w.x + w.y + w.z + 1e-5);\n          vec3 p = vDPos * uDScale;\n          return texture2D(tDetail, p.zy).rgb * w.x + texture2D(tDetail, p.xz).rgb * w.y + texture2D(tDetail, p.xy).rgb * w.z;\n        }\n        vec3 detailBump(vec3 pos, vec3 n, float h) {\n          vec3 sx = dFdx(pos);\n          vec3 sy = dFdy(pos);\n          vec3 r1 = cross(sy, n);\n          vec3 r2 = cross(n, sx);\n          float det = dot(sx, r1);\n          vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);\n          return normalize(abs(det) * n - grad);\n        }").replace("#include <color_fragment>", "#include <color_fragment>\n        vec3 dTex = detailSample();\n        float dLum = dot(dTex, vec3(0.333));\n        diffuseColor.rgb *= mix(vec3(1.0), dTex * 2.0, uDStrength);").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n        roughnessFactor = clamp(roughnessFactor + (0.5 - dLum) * uDStrength * 0.5, 0.05, 1.0);").replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n        if (uDBump > 0.0) normal = detailBump(-vViewPosition, normal, dLum * uDBump);");
    };
    material.customProgramCacheKey = function () {
      return "detail-".concat(world ? "w" : "o");
    };
    material.needsUpdate = true;
    return material;
  }
  var COLORS = {
    oak: "#8a5a34",
    lightOak: "#b07c4c",
    darkOak: "#4a2f1f",
    timber: "#3d2718",
    plaster: "#eadfc4",
    stone: "#a39a8d",
    darkStone: "#6f675d",
    iron: "#39373a",
    straw: "#d9bb6c",
    thatch: "#a8844a",
    linen: "#efe6d2",
    wool: "#6f4a8a",
    soil: "#5b3d27",
    leaf: "#5d8a3a",
    ember: "#ff8a2a",
    water: "#6f9fb0",
    ceramic: "#b6734a",
    cheese: "#e8c35a",
    bread: "#c58b45"
  };
  var materialCache = new Map();
  function mat(color) {
    var o = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var _a, _b, _c, _d2, _e, _f, _g, _h, _i, _j, _k;
    var key = "".concat(color, "|").concat((_a = o.rough) != null ? _a : 0.85, "|").concat((_b = o.metal) != null ? _b : 0, "|").concat((_c = o.emissive) != null ? _c : "", "|").concat((_d2 = o.emissiveIntensity) != null ? _d2 : 1, "|").concat((_e = o.transparent) != null ? _e : 1, "|").concat((_f = o.flat) != null ? _f : false, "|").concat(JSON.stringify((_g = o.detail) != null ? _g : ""));
    var m = materialCache.get(key);
    if (!m) {
      m = new THREE3.MeshStandardMaterial({
        color: color,
        roughness: (_h = o.rough) != null ? _h : 0.85,
        metalness: (_i = o.metal) != null ? _i : 0,
        flatShading: (_j = o.flat) != null ? _j : false
      });
      if (o.emissive) {
        m.emissive = new THREE3.Color(o.emissive);
        m.emissiveIntensity = (_k = o.emissiveIntensity) != null ? _k : 1;
      }
      if (o.transparent !== void 0 && o.transparent < 1) {
        m.transparent = true;
        m.opacity = o.transparent;
        m.depthWrite = false;
      }
      if (o.detail) applyDetail(m, typeof o.detail === "string" ? {
        kind: o.detail
      } : o.detail);
      materialCache.set(key, m);
    }
    return m;
  }
  var _Rng = function () {
    function _Rng() {
      var seed = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
      _classCallCheck(this, _Rng);
      __publicField(this, "state");
      this.state = seed >>> 0;
    }
    return _createClass(_Rng, [{
      key: "next",
      value: function next() {
        this.state = this.state + 1831565813 >>> 0;
        var t = this.state;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      }
    }, {
      key: "range",
      value: function range(min, max) {
        return min + (max - min) * this.next();
      }
    }, {
      key: "pick",
      value: function pick(items) {
        return items[Math.floor(this.next() * items.length)];
      }
    }, {
      key: "weighted",
      value: function weighted(weights) {
        var total = weights.reduce(function (a, b) {
          return a + b;
        }, 0);
        if (total <= 0) return 0;
        var r = this.next() * total;
        for (var i = 0; i < weights.length; i++) {
          r -= weights[i];
          if (r <= 0) return i;
        }
        return weights.length - 1;
      }
    }]);
  }();
  var appearance_exports = {};
  __export(appearance_exports, {
    BEARD_STYLES: function BEARD_STYLES() {
      return _BEARD_STYLES;
    },
    CLOTH_COLOURS: function CLOTH_COLOURS() {
      return _CLOTH_COLOURS;
    },
    DETAIL_FIELDS: function DETAIL_FIELDS() {
      return _DETAIL_FIELDS;
    },
    EYE_COLOURS: function EYE_COLOURS() {
      return _EYE_COLOURS;
    },
    FACE_FIELDS: function FACE_FIELDS() {
      return _FACE_FIELDS;
    },
    HAIR_COLOURS: function HAIR_COLOURS() {
      return _HAIR_COLOURS;
    },
    HAIR_STYLES: function HAIR_STYLES() {
      return _HAIR_STYLES;
    },
    HEADWEAR: function HEADWEAR() {
      return _HEADWEAR;
    },
    MODERN_OUTFITS: function MODERN_OUTFITS() {
      return _MODERN_OUTFITS;
    },
    OUTFITS: function OUTFITS() {
      return _OUTFITS;
    },
    SKIN_TONES: function SKIN_TONES() {
      return _SKIN_TONES;
    },
    defaultOutfit: function defaultOutfit() {
      return _defaultOutfit;
    },
    normalizeAppearance: function normalizeAppearance() {
      return _normalizeAppearance;
    },
    tierOfRank: function tierOfRank() {
      return _tierOfRank;
    }
  });
  var _HAIR_STYLES = [{
    id: "cropped",
    label: "Cropped"
  }, {
    id: "short",
    label: "Short"
  }, {
    id: "curly",
    label: "Curls"
  }, {
    id: "shoulder",
    label: "Shoulder-Length"
  }, {
    id: "long",
    label: "Long & Loose"
  }, {
    id: "wavy",
    label: "Long Waves"
  }, {
    id: "braid",
    label: "Single Braid"
  }, {
    id: "twin_braids",
    label: "Twin Braids"
  }, {
    id: "bun",
    label: "Pinned Bun"
  }, {
    id: "shaved",
    label: "Shaved"
  }, {
    id: "bob",
    label: "Chin-Length Bob"
  }, {
    id: "ponytail",
    label: "Low Ponytail"
  }, {
    id: "half_up",
    label: "Half-Up Waves"
  }, {
    id: "fade",
    label: "Skin Fade"
  }, {
    id: "buzz",
    label: "Buzz Cut"
  }, {
    id: "curly_top",
    label: "Curly Top Fade"
  }, {
    id: "undercut",
    label: "Slicked Undercut"
  }, {
    id: "afro",
    label: "Afro"
  }, {
    id: "locs",
    label: "Locs"
  }, {
    id: "box_braids",
    label: "Box Braids"
  }, {
    id: "cornrows",
    label: "Cornrows"
  }, {
    id: "twists",
    label: "Twists"
  }, {
    id: "pixie",
    label: "Pixie Cut"
  }, {
    id: "high_pony",
    label: "High Ponytail"
  }, {
    id: "man_bun",
    label: "Man Bun"
  }];
  var _BEARD_STYLES = [{
    id: "none",
    label: "Clean-Shaven"
  }, {
    id: "stubble",
    label: "Stubble"
  }, {
    id: "moustache",
    label: "Moustache"
  }, {
    id: "short",
    label: "Short Beard"
  }, {
    id: "full",
    label: "Full Beard"
  }, {
    id: "forked",
    label: "Forked Beard"
  }];
  var _OUTFITS = [{
    id: "smock",
    label: "Field Smock",
    for: "any",
    minTier: 0
  }, {
    id: "tunic",
    label: "Tunic & Hose",
    for: "any",
    minTier: 0
  }, {
    id: "apron_dress",
    label: "Kirtle & Apron",
    for: "any",
    minTier: 0
  }, {
    id: "kirtle",
    label: "Laced Kirtle",
    for: "any",
    minTier: 1
  }, {
    id: "doublet",
    label: "Buttoned Doublet",
    for: "any",
    minTier: 3
  }, {
    id: "cotehardie",
    label: "Cotehardie",
    for: "any",
    minTier: 3
  }, {
    id: "robe",
    label: "Long Robe",
    for: "any",
    minTier: 2
  }, {
    id: "surcoat",
    label: "Furred Surcoat",
    for: "any",
    minTier: 6
  }, {
    id: "gown",
    label: "Houppelande Gown",
    for: "any",
    minTier: 6
  }, {
    id: "riding_coat",
    label: "Tailored Riding Coat",
    for: "any",
    minTier: 3
  }, {
    id: "court_dress",
    label: "Pleated Court Dress",
    for: "any",
    minTier: 6
  }, {
    id: "tee_jeans",
    label: "T-Shirt & Jeans",
    for: "any",
    minTier: 0
  }, {
    id: "hoodie",
    label: "Hoodie & Jeans",
    for: "any",
    minTier: 0
  }, {
    id: "tee_shorts",
    label: "T-Shirt & Shorts",
    for: "any",
    minTier: 0
  }, {
    id: "top_skirt",
    label: "Top & Skirt",
    for: "any",
    minTier: 0
  }, {
    id: "work_shirt",
    label: "Work Shirt & Boots",
    for: "any",
    minTier: 0
  }, {
    id: "hivis",
    label: "Hi-Vis Workwear",
    for: "any",
    minTier: 0
  }, {
    id: "business",
    label: "Shirt & Slacks",
    for: "any",
    minTier: 0
  }, {
    id: "business_skirt",
    label: "Blouse & Pencil Skirt",
    for: "any",
    minTier: 0
  }, {
    id: "scrubs",
    label: "Medical Scrubs",
    for: "any",
    minTier: 0
  }, {
    id: "police",
    label: "Police Uniform",
    for: "any",
    minTier: 0
  }];
  var _MODERN_OUTFITS = ["tee_jeans", "hoodie", "tee_shorts", "top_skirt", "work_shirt", "hivis", "business", "business_skirt", "scrubs", "police"];
  var _HEADWEAR = [{
    id: "none",
    label: "Bare-Headed",
    minTier: 0
  }, {
    id: "coif",
    label: "Linen Coif",
    minTier: 0
  }, {
    id: "hood",
    label: "Hood & Liripipe",
    minTier: 0
  }, {
    id: "straw_hat",
    label: "Straw Hat",
    minTier: 0
  }, {
    id: "felt_cap",
    label: "Felt Cap",
    minTier: 1
  }, {
    id: "veil",
    label: "Veil",
    minTier: 1
  }, {
    id: "wimple",
    label: "Wimple",
    minTier: 2
  }, {
    id: "circlet",
    label: "Circlet",
    minTier: 6
  }, {
    id: "crown",
    label: "Crown",
    minTier: 8
  }, {
    id: "ball_cap",
    label: "Ball Cap",
    minTier: 0
  }];
  var _SKIN_TONES = ["#f4d2b8", "#f0c7a4", "#e8b996", "#e0a882", "#d9a07a", "#c98e68", "#c48a64", "#b07550", "#9a6a4a", "#8a5a3c", "#6e452c", "#5a3824"];
  var _HAIR_COLOURS = ["#1f1a17", "#2a1a14", "#4a2c1a", "#6b3a1e", "#8a6a3a", "#a8552b", "#c46a2e", "#d8b25a", "#e6cf8a", "#5a5048", "#8a7a6a", "#cfcac2"];
  var _EYE_COLOURS = ["#3a2a1e", "#5a3a1e", "#6b4a2a", "#4a6a8a", "#5a7a5a", "#7a8a9a", "#2a221c"];
  var _CLOTH_COLOURS = ["#e8e0cc", "#d9c9a0", "#b8a888", "#8a7a5a", "#6b4a2e", "#4a3a2a", "#3d3a36", "#2f2a26", "#8c3b3b", "#7a1f2a", "#a8452e", "#c46a2e", "#c9a44c", "#8a6a2a", "#5a6b3a", "#3f6e5a", "#2f5a5a", "#3f5f8c", "#1f3f6a", "#4a4f5a", "#6a3a7a", "#5a2a6a", "#7a4a3a", "#9a6a7a"];
  var _FACE_FIELDS = ["faceWidth", "faceLength", "cheekbones", "eyeSpacing", "eyeSize", "eyeShape", "mouthWidth", "lipFullness", "browShape"];
  var _DETAIL_FIELDS = ["jawAngle", "chin", "chinWidth", "upperLip", "mouthCorners", "mouthHeight", "noseWidth", "noseBridge", "noseTip", "cheekFullness"];
  function legacyFace(a) {
    var _a, _b;
    var key = "".concat(a.sex, "|").concat(a.skin, "|").concat(a.height, "|").concat(a.build, "|").concat((_a = a.jaw) != null ? _a : "", "|").concat((_b = a.nose) != null ? _b : "");
    var seed = 2166136261;
    var _iterator3 = _createForOfIteratorHelper(key),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var ch = _step3.value;
        seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619);
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    return Object.fromEntries(_FACE_FIELDS.map(function (field) {
      seed = Math.imul(seed ^ seed >>> 16, 2246822507);
      var value = a[field];
      return [field, Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0.25 + (seed >>> 0) / 4294967296 * 0.5];
    }));
  }
  function _defaultOutfit(sex) {
    var tier = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 2;
    if (tier >= 6) return sex === "male" ? "surcoat" : "gown";
    if (tier >= 3) return sex === "male" ? "doublet" : "cotehardie";
    if (tier <= 0) return sex === "male" ? "smock" : "apron_dress";
    return sex === "male" ? "tunic" : "kirtle";
  }
  function _normalizeAppearance(a) {
    var _a, _b, _c, _d2, _e, _f, _g, _h, _i, _j;
    return __spreadProps(__spreadValues(__spreadValues(__spreadValues({}, a), legacyFace(a)), Object.fromEntries(_DETAIL_FIELDS.map(function (f) {
      return [f, Number.isFinite(a[f]) ? Math.max(0, Math.min(1, a[f])) : 0.5];
    }))), {
      beardStyle: (_a = a.beardStyle) != null ? _a : a.beard ? "short" : "none",
      outfit: (_b = a.outfit) != null ? _b : _defaultOutfit(a.sex),
      headwear: (_c = a.headwear) != null ? _c : "none",
      accent: (_d2 = a.accent) != null ? _d2 : a.legs,
      cloak: (_e = a.cloak) != null ? _e : null,
      eyes: (_f = a.eyes) != null ? _f : "#3a2a1e",
      jaw: (_g = a.jaw) != null ? _g : a.sex === "male" ? 0.6 : 0.35,
      nose: (_h = a.nose) != null ? _h : 0.5,
      freckles: (_i = a.freckles) != null ? _i : false,
      scar: (_j = a.scar) != null ? _j : false
    });
  }
  function _tierOfRank(rank) {
    switch (rank) {
      case "royal":
        return 8;
      case "noble":
        return 7;
      case "gentry":
        return 6;
      default:
        return 2;
    }
  }
  function hexToRgb(hex) {
    var h = hex.replace("#", "");
    var n = parseInt(h.length === 3 ? h.split("").map(function (c) {
      return c + c;
    }).join("") : h, 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function rgbToHex(_ref) {
    var _ref2 = _slicedToArray(_ref, 3),
      r = _ref2[0],
      g3 = _ref2[1],
      b = _ref2[2];
    var c = function c(v) {
      return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
    };
    return "#".concat(c(r)).concat(c(g3)).concat(c(b));
  }
  function mixColor(a, b, t) {
    var x = hexToRgb(a);
    var y = hexToRgb(b);
    return rgbToHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]);
  }
  function greyed(hair, amount) {
    return mixColor(hair, "#cfcac2", amount);
  }
  var TUNICS = ["#3f6e5a", "#8c3b3b", "#3f5f8c", "#6b4a2e", "#5a6b3a", "#6a3a7a", "#8a6a2a", "#4a4f5a", "#7a4a3a", "#2f5a5a"];
  var TRIMS = ["#c9a44c", "#e6d3a3", "#3a2a1c", "#8a2a2a", "#d9b25a", "#e8e2c8"];
  var LEGS = ["#5b4636", "#6b5a48", "#3d3a36", "#4a3f33", "#5a4a3a", "#2f2a26"];
  var SKINS = ["#f0c7a4", "#e8b996", "#c98e68", "#b07550", "#8a5a3c", "#e0a882", "#9a6a4a", "#c48a64"];
  var HAIRS = ["#1f1a17", "#4a2c1a", "#a8552b", "#d8b25a", "#8a6a3a", "#2a1a14", "#5a5048", "#6b3a1e"];
  var MALE_HAIR = ["short", "cropped", "short", "curly", "shoulder", "cropped", "wavy", "short", "ponytail"];
  var FEMALE_HAIR = ["long", "braid", "wavy", "twin_braids", "bun", "long", "braid", "curly", "shoulder", "bob", "ponytail", "half_up"];
  function hairFor(sex, rng) {
    return sex === "male" ? rng.pick(MALE_HAIR) : rng.pick(FEMALE_HAIR);
  }
  function sideRng(rng, salt) {
    return new _Rng(Math.imul(rng.state ^ 2654435769, 2246822507) + salt * 668265263 >>> 0);
  }
  var PLAIN = ["#e8e0cc", "#d9c9a0", "#b8a888", "#8a7a5a", "#6b4a2e", "#4a3a2a", "#5a6b3a", "#3f5f8c", "#7a4a3a"];
  var RICH = ["#7a1f2a", "#1f3f6a", "#5a2a6a", "#2a5a3a", "#6a2436", "#2f5a5a", "#c9a44c"];
  function tierFromLook(a) {
    switch (a == null ? void 0 : a.outfit) {
      case "gown":
      case "surcoat":
        return 7;
      case "doublet":
      case "cotehardie":
        return 3;
      case "robe":
        return 2;
      default:
        return 1;
    }
  }
  function outfitFor(r, sex, tier) {
    if (tier >= 6) return sex === "male" ? r.pick(["surcoat", "surcoat", "doublet"]) : r.pick(["gown", "gown", "cotehardie"]);
    if (tier >= 3) return sex === "male" ? r.pick(["doublet", "tunic", "robe"]) : r.pick(["cotehardie", "kirtle"]);
    if (tier <= 0) return sex === "male" ? r.pick(["smock", "tunic"]) : r.pick(["apron_dress", "kirtle"]);
    return sex === "male" ? r.pick(["tunic", "tunic", "smock", "doublet"]) : r.pick(["kirtle", "apron_dress", "kirtle", "cotehardie"]);
  }
  function headwearFor(r, sex, tier, grown) {
    if (!grown) return r.next() < 0.15 ? sex === "male" ? "felt_cap" : "coif" : "none";
    var roll = r.next();
    if (tier >= 6) return roll < 0.35 ? sex === "male" ? "felt_cap" : "circlet" : roll < 0.5 && sex === "female" ? "veil" : "none";
    if (sex === "male") return roll < 0.14 ? "hood" : roll < 0.24 ? "felt_cap" : roll < 0.32 ? "straw_hat" : roll < 0.38 ? "coif" : "none";
    return roll < 0.16 ? "coif" : roll < 0.28 ? "veil" : roll < 0.34 ? "wimple" : roll < 0.4 ? "straw_hat" : "none";
  }
  var clamp01 = function clamp01(x) {
    return Math.max(0, Math.min(1, x));
  };
  function naturalFace(r) {
    var centered = function centered() {
      return (r.next() + r.next() + r.next()) / 3;
    };
    var outline = r.pick([[0.48, 0.53, 0.45], [0.68, 0.32, 0.35], [0.34, 0.72, 0.55], [0.61, 0.56, 0.67], [0.41, 0.43, 0.68]]);
    var width = outline[0] + (centered() - 0.5) * 0.22;
    var length = outline[1] + (centered() - 0.5) * 0.22;
    var feature = function feature() {
      return 0.18 + centered() * 0.64;
    };
    return {
      faceWidth: width,
      faceLength: length,
      cheekbones: outline[2] + (centered() - 0.5) * 0.3,
      eyeSpacing: clamp01(0.5 + (width - 0.5) * 0.42 + (centered() - 0.5) * 0.36),
      eyeSize: 0.28 + centered() * 0.38,
      eyeShape: 0.3 + centered() * 0.4,
      mouthWidth: clamp01(0.5 + (width - 0.5) * 0.46 + (centered() - 0.5) * 0.4),
      lipFullness: feature(),
      browShape: feature()
    };
  }
  function _inheritAppearance(rng, sex, a, b) {
    var _a;
    var p = a != null ? a : b;
    var q = b != null ? b : a;
    var skin = p && q ? mixColor(p.skin, q.skin, rng.range(0.25, 0.75)) : rng.pick(SKINS);
    var hair = p && q ? mixColor(rng.next() < 0.5 ? p.hair : q.hair, rng.next() < 0.5 ? p.hair : q.hair, rng.range(0, 0.4)) : rng.pick(HAIRS);
    var height = p && q ? (p.height + q.height) / 2 + rng.range(-0.04, 0.04) : rng.range(0.94, 1.06);
    var build = p && q ? (p.build + q.build) / 2 + rng.range(-0.15, 0.15) : rng.range(0.2, 0.8);
    var hairStyle = hairFor(sex, rng);
    var tunic = rng.pick(TUNICS);
    var trim = rng.pick(TRIMS);
    var legs = rng.pick(LEGS);
    var r = sideRng(rng, 1);
    var tier = Math.max(tierFromLook(a), tierFromLook(b));
    var eyes = p && q ? (_a = r.next() < 0.5 ? p.eyes : q.eyes) != null ? _a : r.pick(_EYE_COLOURS) : r.pick(_EYE_COLOURS);
    var parentJaw = p && q && p.jaw !== void 0 && q.jaw !== void 0 ? (p.jaw + q.jaw) / 2 : null;
    var parentNose = p && q && p.nose !== void 0 && q.nose !== void 0 ? (p.nose + q.nose) / 2 : null;
    var jaw = clamp01((parentJaw != null ? parentJaw : sex === "male" ? 0.6 : 0.35) + (sex === "male" ? 0.08 : -0.08) * (parentJaw === null ? 0 : 1) + r.range(-0.18, 0.18));
    var nose2 = clamp01((parentNose != null ? parentNose : 0.5) + r.range(-0.2, 0.2));
    var fair = hexToRgb(skin)[0] > 215;
    var freckles = (p == null ? void 0 : p.freckles) || (q == null ? void 0 : q.freckles) ? r.next() < 0.5 : r.next() < (fair ? 0.22 : 0.06);
    var outfit = outfitFor(r, sex, tier);
    var noble = tier >= 6;
    var faceRng = sideRng(rng, 41);
    var pa = p ? _normalizeAppearance(p) : null;
    var pb = q ? _normalizeAppearance(q) : null;
    var balanced = naturalFace(faceRng);
    var face = Object.fromEntries(_FACE_FIELDS.map(function (field) {
      return [field, pa && pb ? clamp01(pa[field] * 0.5 + pb[field] * 0.5 + faceRng.range(-0.15, 0.15)) : balanced[field]];
    }));
    var detailRng = sideRng(rng, 57);
    var detail = Object.fromEntries(_DETAIL_FIELDS.map(function (field) {
      var near = (detailRng.next() + detailRng.next() + detailRng.next()) / 3;
      return [field, Math.round((pa && pb ? clamp01(pa[field] * 0.5 + pb[field] * 0.5 + (near - 0.5) * 0.3) : clamp01(0.5 + (near - 0.5) * 1.2)) * 100) / 100];
    }));
    return __spreadProps(__spreadValues(__spreadValues({}, face), detail), {
      sex: sex,
      skin: skin,
      hair: hair,
      hairStyle: hairStyle,
      beard: false,
      tunic: tunic,
      trim: noble ? r.pick(["#d9b25a", "#e8e2c8", "#c9a44c"]) : trim,
      legs: legs,
      height: Math.max(0.9, Math.min(1.1, height)),
      build: Math.max(0.1, Math.min(1, build)),
      outfit: outfit,
      headwear: headwearFor(r, sex, tier, false),
      accent: noble ? r.pick(RICH) : r.pick(PLAIN),
      cloak: null,
      eyes: eyes,
      jaw: Math.round(jaw * 100) / 100,
      nose: Math.round(nose2 * 100) / 100,
      freckles: freckles,
      scar: false
    });
  }
  function _randomAppearance(rng, sex) {
    var tier = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 2;
    var look = _inheritAppearance(rng, sex, null, null);
    if (sex === "male") look.beard = rng.next() < 0.55;
    var r = sideRng(rng, 2);
    var beardStyle = "none";
    if (look.beard) beardStyle = r.pick(["short", "short", "full", "full", "forked", "moustache", "stubble"]);else if (sex === "male" && r.next() < 0.2) beardStyle = "stubble";
    var noble = tier >= 6;
    look.beardStyle = beardStyle;
    look.outfit = outfitFor(r, sex, tier);
    look.headwear = headwearFor(r, sex, tier, true);
    look.accent = noble ? r.pick(RICH) : r.pick(PLAIN);
    if (noble) look.trim = r.pick(["#d9b25a", "#e8e2c8", "#c9a44c"]);
    look.cloak = r.next() < (noble ? 0.5 : 0.18) ? r.pick(noble ? RICH : ["#3a2a1c", "#4a4f5a", "#2f2a26", "#5a4a3a", "#2f5a5a", "#6b4a2e"]) : null;
    look.scar = sex === "male" ? r.next() < 0.08 : r.next() < 0.02;
    if (noble && look.tunic && !RICH.includes(look.tunic)) look.tunic = r.pick(_CLOTH_COLOURS.slice(8));
    return look;
  }
  var THREE4 = __toESM(require_three());
  var KIND = {
    wool: 0,
    linen: 1,
    velvet: 2,
    leather: 3,
    fur: 4,
    straw: 5,
    embroidery: 6,
    charge: 7
  };
  var Bucket = function () {
    function Bucket() {
      _classCallCheck(this, Bucket);
      __publicField(this, "pos", []);
      __publicField(this, "nrm", []);
      __publicField(this, "col", []);
      __publicField(this, "col2", []);
      __publicField(this, "uv", []);
      __publicField(this, "kind", []);
      __publicField(this, "si", []);
      __publicField(this, "sw", []);
      __publicField(this, "idx", []);
    }
    return _createClass(Bucket, [{
      key: "vertexCount",
      get: function get() {
        return this.pos.length / 3;
      }
    }, {
      key: "triangleCount",
      get: function get() {
        return this.idx.length / 3;
      }
    }, {
      key: "toGeometry",
      value: function toGeometry(withExtras) {
        var withCol2 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
        var g3 = new THREE4.BufferGeometry();
        g3.setAttribute("position", new THREE4.Float32BufferAttribute(this.pos, 3));
        g3.setAttribute("normal", new THREE4.Float32BufferAttribute(this.nrm, 3));
        g3.setAttribute("color", new THREE4.Float32BufferAttribute(this.col, 3));
        g3.setAttribute("uv", new THREE4.Float32BufferAttribute(this.uv, 2));
        if (withExtras) g3.setAttribute("aKind", new THREE4.Float32BufferAttribute(this.kind, 1));
        if (withExtras || withCol2) g3.setAttribute("aCol2", new THREE4.Float32BufferAttribute(this.col2, 3));
        g3.setAttribute("skinIndex", new THREE4.Uint16BufferAttribute(this.si, 4));
        g3.setAttribute("skinWeight", new THREE4.Float32BufferAttribute(this.sw, 4));
        g3.setIndex(this.vertexCount > 65535 ? new THREE4.Uint32BufferAttribute(this.idx, 1) : new THREE4.Uint16BufferAttribute(this.idx, 1));
        return g3;
      }
    }]);
  }();
  var _wb = new Int32Array(16);
  var _ww = new Float64Array(16);
  function appendAuthoredMesh(b, positions, indices, transform, paint, weights) {
    var _a, _b;
    var base = b.vertexCount;
    var points = [];
    var p = new THREE4.Vector3();
    for (var i = 0; i < positions.length; i += 3) {
      transform(p.set(positions[i], positions[i + 1], positions[i + 2]));
      points.push(p.x, p.y, p.z);
      b.pos.push(p.x, p.y, p.z);
      var color = paint(p),
        secondary = (_a = color.c2) != null ? _a : color.c;
      b.col.push(color.c.r, color.c.g, color.c.b);
      b.col2.push(secondary.r, secondary.g, secondary.b);
      b.kind.push((_b = color.kind) != null ? _b : KIND.wool);
      b.uv.push(Math.atan2(p.x, p.z) / (Math.PI * 2) * 4, p.y * 4);
      pushWeights(b, weights(p));
    }
    var g3 = new THREE4.BufferGeometry();
    g3.setAttribute("position", new THREE4.Float32BufferAttribute(points, 3));
    g3.setIndex(_toConsumableArray(indices));
    g3.computeVertexNormals();
    var normal = g3.getAttribute("normal");
    for (var _i4 = 0; _i4 < normal.count; _i4++) b.nrm.push(normal.getX(_i4), normal.getY(_i4), normal.getZ(_i4));
    var _iterator4 = _createForOfIteratorHelper(indices),
      _step4;
    try {
      for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
        var _i5 = _step4.value;
        b.idx.push(base + _i5);
      }
    } catch (err) {
      _iterator4.e(err);
    } finally {
      _iterator4.f();
    }
    g3.dispose();
  }
  function pushWeights(b, w) {
    var n = 0;
    for (var i = 0; i < w.length; i += 2) {
      var wt = w[i + 1];
      if (!(wt > 1e-4)) continue;
      var k = 0;
      while (k < n && _wb[k] !== w[i]) k++;
      if (k < n) _ww[k] += wt;else if (n < 16) {
        _wb[n] = w[i];
        _ww[n] = wt;
        n++;
      }
    }
    var m = Math.min(4, n);
    for (var a = 0; a < m; a++) {
      var best = a;
      for (var c = a + 1; c < n; c++) if (_ww[c] > _ww[best]) best = c;
      if (best !== a) {
        var tb = _wb[a];
        _wb[a] = _wb[best];
        _wb[best] = tb;
        var tw = _ww[a];
        _ww[a] = _ww[best];
        _ww[best] = tw;
      }
    }
    var sum = 0;
    for (var _a3 = 0; _a3 < m; _a3++) sum += _ww[_a3];
    if (sum <= 0) sum = 1;
    for (var _k2 = 0; _k2 < 4; _k2++) {
      b.si.push(_k2 < m ? _wb[_k2] : 0);
      b.sw.push(_k2 < m ? _ww[_k2] / sum : _k2 === 0 ? 1 : 0);
    }
  }
  var EPS = 1e-4;
  function nudged(values) {
    return values.map(function (x, i) {
      if (i + 1 < values.length && values[i + 1] === x) return x - EPS;
      if (i > 0 && values[i - 1] === x) return x + EPS;
      return x;
    });
  }
  var _p = new THREE4.Vector3();
  function grid(b, s) {
    var _a, _b;
    var us = nudged(s.us);
    var vs = nudged(s.vs);
    var nu = us.length;
    var nv = vs.length;
    var base = b.vertexCount;
    var P = [];
    for (var j = 0; j < nv; j++) {
      for (var i = 0; i < nu; i++) {
        s.at(us[i], vs[j], _p);
        P.push(_p.x, _p.y, _p.z);
        var paint = s.paint(us[i], vs[j], _p);
        b.pos.push(_p.x, _p.y, _p.z);
        b.col.push(paint.c.r, paint.c.g, paint.c.b);
        var c2 = (_a = paint.c2) != null ? _a : paint.c;
        b.col2.push(c2.r, c2.g, c2.b);
        b.kind.push((_b = paint.kind) != null ? _b : 0);
        var uv = s.uv ? s.uv(us[i], vs[j], _p) : [0, 0];
        b.uv.push(uv[0], uv[1]);
        pushWeights(b, s.weights(_p, us[i], vs[j]));
      }
    }
    var cols2 = s.wrapU ? nu : nu - 1;
    var local = [];
    for (var _j3 = 0; _j3 < nv - 1; _j3++) {
      for (var _i6 = 0; _i6 < cols2; _i6++) {
        var i2 = (_i6 + 1) % nu;
        var a = _j3 * nu + _i6;
        var bb = _j3 * nu + i2;
        var c = (_j3 + 1) * nu + _i6;
        var d = (_j3 + 1) * nu + i2;
        if (s.flip) local.push(a, bb, c, bb, d, c);else local.push(a, c, bb, bb, c, d);
      }
    }
    var N = faceNormals(P, local);
    var weld = function weld(ia, ib) {
      var dx = P[ia * 3] - P[ib * 3];
      var dy = P[ia * 3 + 1] - P[ib * 3 + 1];
      var dz = P[ia * 3 + 2] - P[ib * 3 + 2];
      if (dx * dx + dy * dy + dz * dz > 1e-6) return;
      for (var k = 0; k < 3; k++) {
        var m = N[ia * 3 + k] + N[ib * 3 + k];
        N[ia * 3 + k] = m;
        N[ib * 3 + k] = m;
      }
    };
    for (var _i7 = 0; _i7 + 1 < nu; _i7++) if (s.us[_i7] === s.us[_i7 + 1]) for (var _j4 = 0; _j4 < nv; _j4++) weld(_j4 * nu + _i7, _j4 * nu + _i7 + 1);
    if (!s.wrapU) {
      for (var _j5 = 0; _j5 < nv; _j5++) weld(_j5 * nu, _j5 * nu + nu - 1);
    }
    var vk = s.vKey ? s.vs.map(s.vKey) : s.vs;
    for (var _j6 = 0; _j6 + 1 < nv; _j6++) if (vk[_j6] === vk[_j6 + 1]) for (var _i8 = 0; _i8 < nu; _i8++) weld(_j6 * nu + _i8, (_j6 + 1) * nu + _i8);
    for (var _j7 = 0; _j7 < nv; _j7++) {
      var pole = true;
      for (var _i9 = 1; _i9 < nu && pole; _i9++) {
        var dx = P[(_j7 * nu + _i9) * 3] - P[_j7 * nu * 3];
        var dy = P[(_j7 * nu + _i9) * 3 + 1] - P[_j7 * nu * 3 + 1];
        var dz = P[(_j7 * nu + _i9) * 3 + 2] - P[_j7 * nu * 3 + 2];
        if (dx * dx + dy * dy + dz * dz > 1e-9) pole = false;
      }
      if (!pole) continue;
      var x = 0;
      var y = 0;
      var z = 0;
      for (var _i0 = 0; _i0 < nu; _i0++) {
        x += N[(_j7 * nu + _i0) * 3];
        y += N[(_j7 * nu + _i0) * 3 + 1];
        z += N[(_j7 * nu + _i0) * 3 + 2];
      }
      for (var _i1 = 0; _i1 < nu; _i1++) {
        N[(_j7 * nu + _i1) * 3] = x;
        N[(_j7 * nu + _i1) * 3 + 1] = y;
        N[(_j7 * nu + _i1) * 3 + 2] = z;
      }
    }
    for (var k = 0; k < N.length; k += 3) {
      var l = Math.hypot(N[k], N[k + 1], N[k + 2]) || 1;
      b.nrm.push(N[k] / l, N[k + 1] / l, N[k + 2] / l);
    }
    for (var _i10 = 0, _local = local; _i10 < _local.length; _i10++) {
      var _k3 = _local[_i10];
      b.idx.push(base + _k3);
    }
  }
  function rowMesh(b, s) {
    var _a, _b;
    var base = b.vertexCount;
    var P = [];
    var start = [];
    var _iterator5 = _createForOfIteratorHelper(s.rows),
      _step5;
    try {
      for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
        var row = _step5.value;
        start.push(P.length / 3);
        var _iterator6 = _createForOfIteratorHelper(row.us),
          _step6;
        try {
          for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
            var u = _step6.value;
            s.at(u, row.v, _p);
            P.push(_p.x, _p.y, _p.z);
            var paint = s.paint(u, row.v, _p);
            b.pos.push(_p.x, _p.y, _p.z);
            b.col.push(paint.c.r, paint.c.g, paint.c.b);
            var c2 = (_a = paint.c2) != null ? _a : paint.c;
            b.col2.push(c2.r, c2.g, c2.b);
            b.kind.push((_b = paint.kind) != null ? _b : 0);
            var uv = s.uv ? s.uv(u, row.v, _p) : [0, 0];
            b.uv.push(uv[0], uv[1]);
            pushWeights(b, s.weights(_p, u, row.v));
          }
        } catch (err) {
          _iterator6.e(err);
        } finally {
          _iterator6.f();
        }
      }
    } catch (err) {
      _iterator5.e(err);
    } finally {
      _iterator5.f();
    }
    var local = [];
    for (var r = 0; r + 1 < s.rows.length; r++) {
      var A = s.rows[r].us;
      var B = s.rows[r + 1].us;
      var a0 = start[r];
      var b0 = start[r + 1];
      var i = 0;
      var j = 0;
      while (i < A.length - 1 || j < B.length - 1) {
        var advanceA = j >= B.length - 1 || i < A.length - 1 && A[i + 1] < B[j + 1];
        var tri = advanceA ? [a0 + i, b0 + j, a0 + i + 1] : [a0 + i, b0 + j, b0 + j + 1];
        if (!s.gap || !s.gap(r, (P[tri[0] * 3] + P[tri[1] * 3] + P[tri[2] * 3]) / 3)) local.push.apply(local, tri);
        if (advanceA) i++;else j++;
      }
    }
    var N = faceNormals(P, local);
    for (var _r = 0; _r < s.rows.length; _r++) {
      var ia = start[_r];
      var ib = start[_r] + s.rows[_r].us.length - 1;
      if (ib === ia) continue;
      var dx = P[ia * 3] - P[ib * 3];
      var dy = P[ia * 3 + 1] - P[ib * 3 + 1];
      var dz = P[ia * 3 + 2] - P[ib * 3 + 2];
      if (dx * dx + dy * dy + dz * dz > 1e-10) continue;
      for (var k = 0; k < 3; k++) {
        var m = N[ia * 3 + k] + N[ib * 3 + k];
        N[ia * 3 + k] = m;
        N[ib * 3 + k] = m;
      }
    }
    if (s.normal) {
      var n = new THREE4.Vector3();
      s.rows.forEach(function (row, r) {
        return row.us.forEach(function (u, i) {
          var k = (start[r] + i) * 3;
          if (!s.normal(u, row.v, n)) return;
          var flip = n.x * N[k] + n.y * N[k + 1] + n.z * N[k + 2] < 0 ? -1 : 1;
          N[k] = n.x * flip;
          N[k + 1] = n.y * flip;
          N[k + 2] = n.z * flip;
        });
      });
    }
    for (var _k4 = 0; _k4 < N.length; _k4 += 3) {
      var l = Math.hypot(N[_k4], N[_k4 + 1], N[_k4 + 2]) || 1;
      b.nrm.push(N[_k4] / l, N[_k4 + 1] / l, N[_k4 + 2] / l);
    }
    for (var _i11 = 0, _local2 = local; _i11 < _local2.length; _i11++) {
      var _k5 = _local2[_i11];
      b.idx.push(base + _k5);
    }
  }
  function faceNormals(P, idx) {
    var N = new Array(P.length).fill(0);
    for (var t = 0; t < idx.length; t += 3) {
      var a = idx[t] * 3;
      var b = idx[t + 1] * 3;
      var c = idx[t + 2] * 3;
      var e1x = P[b] - P[a];
      var e1y = P[b + 1] - P[a + 1];
      var e1z = P[b + 2] - P[a + 2];
      var e2x = P[c] - P[a];
      var e2y = P[c + 1] - P[a + 1];
      var e2z = P[c + 2] - P[a + 2];
      var nx = e1y * e2z - e1z * e2y;
      var ny = e1z * e2x - e1x * e2z;
      var nz = e1x * e2y - e1y * e2x;
      for (var _i12 = 0, _arr = [a, b, c]; _i12 < _arr.length; _i12++) {
        var v = _arr[_i12];
        N[v] += nx;
        N[v + 1] += ny;
        N[v + 2] += nz;
      }
    }
    return N;
  }
  function range(a, b, n) {
    var out = [];
    for (var i = 0; i <= n; i++) out.push(a + (b - a) * i / n);
    return out;
  }
  function around(n) {
    var start = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    var out = [];
    for (var i = 0; i < n; i++) out.push(start + Math.PI * 2 * i / n);
    return out;
  }
  function withSeams(samples, seams) {
    var out = samples.filter(function (x) {
      return !seams.some(function (s) {
        return Math.abs(s - x) < 1e-6;
      });
    });
    var _iterator7 = _createForOfIteratorHelper(seams),
      _step7;
    try {
      for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
        var s = _step7.value;
        out.push(s, s);
      }
    } catch (err) {
      _iterator7.e(err);
    } finally {
      _iterator7.f();
    }
    return out.sort(function (a, b) {
      return a - b;
    });
  }
  function smoothstep(a, b, x) {
    var t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  }
  function clamp012(x) {
    return Math.max(0, Math.min(1, x));
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  var Profile = function () {
    function Profile(keys) {
      _classCallCheck(this, Profile);
      __publicField(this, "ys");
      __publicField(this, "vs");
      __publicField(this, "ms");
      var k = _toConsumableArray(keys).sort(function (a, b) {
        return a[0] - b[0];
      });
      this.ys = k.map(function (p) {
        return p[0];
      });
      this.vs = k.map(function (p) {
        return p[1];
      });
      var n = k.length;
      var d = [];
      for (var i = 0; i < n - 1; i++) d.push((this.vs[i + 1] - this.vs[i]) / (this.ys[i + 1] - this.ys[i]));
      var m = new Array(n).fill(0);
      if (n > 1) {
        m[0] = d[0];
        m[n - 1] = d[n - 2];
        for (var _i13 = 1; _i13 < n - 1; _i13++) m[_i13] = d[_i13 - 1] * d[_i13] <= 0 ? 0 : (d[_i13 - 1] + d[_i13]) / 2;
        for (var _i14 = 0; _i14 < n - 1; _i14++) {
          if (d[_i14] === 0) {
            m[_i14] = 0;
            m[_i14 + 1] = 0;
            continue;
          }
          var a = m[_i14] / d[_i14];
          var b = m[_i14 + 1] / d[_i14];
          var s = a * a + b * b;
          if (s > 9) {
            var t = 3 / Math.sqrt(s);
            m[_i14] = t * a * d[_i14];
            m[_i14 + 1] = t * b * d[_i14];
          }
        }
      }
      this.ms = m;
    }
    return _createClass(Profile, [{
      key: "at",
      value: function at(y) {
        var ys = this.ys,
          vs = this.vs,
          ms = this.ms;
        var n = ys.length;
        if (y <= ys[0]) return vs[0];
        if (y >= ys[n - 1]) return vs[n - 1];
        var i = 0;
        while (i < n - 2 && y > ys[i + 1]) i++;
        var h = ys[i + 1] - ys[i];
        var t = (y - ys[i]) / h;
        var t2 = t * t;
        var t3 = t2 * t;
        return (2 * t3 - 3 * t2 + 1) * vs[i] + (t3 - 2 * t2 + t) * h * ms[i] + (-2 * t3 + 3 * t2) * vs[i + 1] + (t3 - t2) * h * ms[i + 1];
      }
    }]);
  }();
  function superR(theta, rx, rz, e) {
    var s = Math.sin(theta);
    var c = Math.cos(theta);
    var k = Math.pow(Math.pow(Math.abs(s), e) + Math.pow(Math.abs(c), e), -1 / e);
    return [s * k * rx, c * k * rz];
  }
  var Path = function () {
    function Path(points) {
      var samples = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 32;
      var up = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : new THREE4.Vector3(0, 0, 1);
      _classCallCheck(this, Path);
      __publicField(this, "pts", []);
      __publicField(this, "tan", []);
      __publicField(this, "nor", []);
      __publicField(this, "bin", []);
      __publicField(this, "n");
      var curve = new THREE4.CatmullRomCurve3(points, false, "centripetal");
      this.n = samples;
      for (var i = 0; i <= samples; i++) {
        var t = i / samples;
        this.pts.push(curve.getPoint(t));
        this.tan.push(curve.getTangent(t).normalize());
      }
      var nrm = up.clone().sub(this.tan[0].clone().multiplyScalar(up.dot(this.tan[0])));
      if (nrm.lengthSq() < 1e-6) nrm = new THREE4.Vector3(1, 0, 0).cross(this.tan[0]);
      nrm.normalize();
      for (var _i15 = 0; _i15 <= samples; _i15++) {
        if (_i15 > 0) {
          var axis = this.tan[_i15 - 1].clone().cross(this.tan[_i15]);
          var len = axis.length();
          if (len > 1e-6) {
            var ang = Math.asin(Math.min(1, len));
            nrm.applyAxisAngle(axis.normalize(), ang);
          }
          nrm.sub(this.tan[_i15].clone().multiplyScalar(nrm.dot(this.tan[_i15]))).normalize();
        }
        this.nor.push(nrm.clone());
        this.bin.push(this.tan[_i15].clone().cross(nrm).normalize());
      }
    }
    return _createClass(Path, [{
      key: "frame",
      value: function frame(t, a, b, out) {
        var f = Math.max(0, Math.min(1, t)) * this.n;
        var i = Math.min(this.n - 1, Math.floor(f));
        var k = f - i;
        var p0 = this.pts[i];
        var p1 = this.pts[i + 1];
        var n0 = this.nor[i];
        var n1 = this.nor[i + 1];
        var b0 = this.bin[i];
        var b1 = this.bin[i + 1];
        out.set(lerp(p0.x, p1.x, k) + lerp(n0.x, n1.x, k) * a + lerp(b0.x, b1.x, k) * b, lerp(p0.y, p1.y, k) + lerp(n0.y, n1.y, k) * a + lerp(b0.y, b1.y, k) * b, lerp(p0.z, p1.z, k) + lerp(n0.z, n1.z, k) * a + lerp(b0.z, b1.z, k) * b);
        return out;
      }
    }, {
      key: "point",
      value: function point(t) {
        var out = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : new THREE4.Vector3();
        return this.frame(t, 0, 0, out);
      }
    }]);
  }();
  function tube(b, path, o) {
    var _a, _b, _c;
    var seg = (_a = o.seg) != null ? _a : 10;
    var steps = (_b = o.steps) != null ? _b : 16;
    grid(b, {
      us: range(0, Math.PI * 2, seg).slice(0, seg),
      vs: withSeams(range(o.span ? o.span[0] : 0, o.span ? o.span[1] : 1, steps), (_c = o.seams) != null ? _c : []),
      wrapU: true,
      flip: true,
      at: function at(theta, t, out) {
        var _o$radius = o.radius(t, theta),
          _o$radius2 = _slicedToArray(_o$radius, 2),
          ra = _o$radius2[0],
          rb = _o$radius2[1];
        path.frame(t, Math.cos(theta) * ra, Math.sin(theta) * rb, out);
      },
      paint: function paint(theta, t, p) {
        return o.paint(t, theta, p);
      },
      weights: function weights(p, _theta, t) {
        return o.weights(p, t);
      },
      uv: o.uv ? function (theta, t) {
        return o.uv(t, theta);
      } : function (theta, t) {
        return [theta / (Math.PI * 2), t];
      }
    });
  }
  function capsuleR(t) {
    var capA = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0.12;
    var capB = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0.12;
    if (t < capA) return Math.sqrt(Math.max(0, 1 - Math.pow(1 - t / capA, 2)));
    if (t > 1 - capB) return Math.sqrt(Math.max(0, 1 - Math.pow((t - (1 - capB)) / capB, 2)));
    return 1;
  }
  function ellipsoid(b, c, r, _paint, _weights) {
    var seg = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 14;
    var rings = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 10;
    var rot = arguments.length > 7 ? arguments[7] : undefined;
    var q = rot ? new THREE4.Quaternion().setFromEuler(rot) : null;
    var n = new THREE4.Vector3();
    grid(b, {
      us: around(seg),
      vs: range(0, Math.PI, rings),
      wrapU: true,
      at: function at(u, v, out) {
        n.set(Math.sin(v) * Math.sin(u), Math.cos(v), Math.sin(v) * Math.cos(u));
        out.set(n.x * r[0], n.y * r[1], n.z * r[2]);
        if (q) out.applyQuaternion(q);
        out.add(c);
      },
      paint: function paint(u, v, p) {
        n.set(Math.sin(v) * Math.sin(u), Math.cos(v), Math.sin(v) * Math.cos(u));
        if (q) n.applyQuaternion(q);
        return _paint(p, n);
      },
      weights: function weights(p) {
        return _weights(p);
      }
    });
  }
  function col(hex) {
    return hex instanceof THREE4.Color ? hex.clone() : new THREE4.Color(hex);
  }
  function shade(c, k) {
    return c.clone().multiplyScalar(k);
  }
  function mixCol(a, b, t) {
    return a.clone().lerp(b, t);
  }
  var THREE8 = __toESM(require_three());
  var THREE7 = __toESM(require_three());
  var THREE6 = __toESM(require_three());
  var import_three2 = __toESM(require_three());
  var import_three = __toESM(require_three());
  var BufferGeometryUtils = function () {
    function BufferGeometryUtils() {
      _classCallCheck(this, BufferGeometryUtils);
    }
    return _createClass(BufferGeometryUtils, null, [{
      key: "computeTangents",
      value: function computeTangents(geometry) {
        geometry.computeTangents();
        console.warn("THREE.BufferGeometryUtils: .computeTangents() has been removed. Use BufferGeometry.computeTangents() instead.");
      }
    }, {
      key: "mergeBufferGeometries",
      value: function mergeBufferGeometries(geometries) {
        var useGroups = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
        var isIndexed = geometries[0].index !== null;
        var attributesUsed = new Set(Object.keys(geometries[0].attributes));
        var morphAttributesUsed = new Set(Object.keys(geometries[0].morphAttributes));
        var attributes = {};
        var morphAttributes = {};
        var morphTargetsRelative = geometries[0].morphTargetsRelative;
        var mergedGeometry = new import_three.BufferGeometry();
        var offset = 0;
        for (var i = 0; i < geometries.length; ++i) {
          var geometry = geometries[i];
          var attributesCount = 0;
          if (isIndexed !== (geometry.index !== null)) {
            console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + i + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");
            return null;
          }
          for (var name in geometry.attributes) {
            if (!attributesUsed.has(name)) {
              console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + i + '. All geometries must have compatible attributes; make sure "' + name + '" attribute exists among all geometries, or in none of them.');
              return null;
            }
            if (attributes[name] === void 0) attributes[name] = [];
            attributes[name].push(geometry.attributes[name]);
            attributesCount++;
          }
          if (attributesCount !== attributesUsed.size) {
            console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + i + ". Make sure all geometries have the same number of attributes.");
            return null;
          }
          if (morphTargetsRelative !== geometry.morphTargetsRelative) {
            console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + i + ". .morphTargetsRelative must be consistent throughout all geometries.");
            return null;
          }
          for (var _name in geometry.morphAttributes) {
            if (!morphAttributesUsed.has(_name)) {
              console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + i + ".  .morphAttributes must be consistent throughout all geometries.");
              return null;
            }
            if (morphAttributes[_name] === void 0) morphAttributes[_name] = [];
            morphAttributes[_name].push(geometry.morphAttributes[_name]);
          }
          mergedGeometry.userData.mergedUserData = mergedGeometry.userData.mergedUserData || [];
          mergedGeometry.userData.mergedUserData.push(geometry.userData);
          if (useGroups) {
            var count = void 0;
            if (isIndexed) {
              count = geometry.index.count;
            } else if (geometry.attributes.position !== void 0) {
              count = geometry.attributes.position.count;
            } else {
              console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + i + ". The geometry must have either an index or a position attribute");
              return null;
            }
            mergedGeometry.addGroup(offset, count, i);
            offset += count;
          }
        }
        if (isIndexed) {
          var indexOffset = 0;
          var mergedIndex = [];
          for (var _i16 = 0; _i16 < geometries.length; ++_i16) {
            var index = geometries[_i16].index;
            for (var j = 0; j < index.count; ++j) {
              mergedIndex.push(index.getX(j) + indexOffset);
            }
            indexOffset += geometries[_i16].attributes.position.count;
          }
          mergedGeometry.setIndex(mergedIndex);
        }
        for (var _name2 in attributes) {
          var mergedAttribute = this.mergeBufferAttributes(attributes[_name2]);
          if (!mergedAttribute) {
            console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the " + _name2 + " attribute.");
            return null;
          }
          mergedGeometry.setAttribute(_name2, mergedAttribute);
        }
        for (var _name3 in morphAttributes) {
          var numMorphTargets = morphAttributes[_name3][0].length;
          if (numMorphTargets === 0) break;
          mergedGeometry.morphAttributes = mergedGeometry.morphAttributes || {};
          mergedGeometry.morphAttributes[_name3] = [];
          for (var _i17 = 0; _i17 < numMorphTargets; ++_i17) {
            var morphAttributesToMerge = [];
            for (var _j8 = 0; _j8 < morphAttributes[_name3].length; ++_j8) {
              morphAttributesToMerge.push(morphAttributes[_name3][_j8][_i17]);
            }
            var mergedMorphAttribute = this.mergeBufferAttributes(morphAttributesToMerge);
            if (!mergedMorphAttribute) {
              console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the " + _name3 + " morphAttribute.");
              return null;
            }
            mergedGeometry.morphAttributes[_name3].push(mergedMorphAttribute);
          }
        }
        return mergedGeometry;
      }
    }, {
      key: "mergeBufferAttributes",
      value: function mergeBufferAttributes(attributes) {
        var TypedArray;
        var itemSize;
        var normalized;
        var arrayLength = 0;
        for (var i = 0; i < attributes.length; ++i) {
          var attribute = attributes[i];
          if (attribute.isInterleavedBufferAttribute) {
            console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported.");
            return null;
          }
          if (TypedArray === void 0) TypedArray = attribute.array.constructor;
          if (TypedArray !== attribute.array.constructor) {
            console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.");
            return null;
          }
          if (itemSize === void 0) itemSize = attribute.itemSize;
          if (itemSize !== attribute.itemSize) {
            console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.");
            return null;
          }
          if (normalized === void 0) normalized = attribute.normalized;
          if (normalized !== attribute.normalized) {
            console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.");
            return null;
          }
          arrayLength += attribute.array.length;
        }
        var array = new TypedArray(arrayLength);
        var offset = 0;
        for (var _i18 = 0; _i18 < attributes.length; ++_i18) {
          array.set(attributes[_i18].array, offset);
          offset += attributes[_i18].array.length;
        }
        return new import_three.BufferAttribute(array, itemSize, normalized);
      }
    }, {
      key: "interleaveAttributes",
      value: function interleaveAttributes(attributes) {
        var TypedArray;
        var arrayLength = 0;
        var stride = 0;
        for (var i = 0, l = attributes.length; i < l; ++i) {
          var attribute = attributes[i];
          if (TypedArray === void 0) TypedArray = attribute.array.constructor;
          if (TypedArray !== attribute.array.constructor) {
            console.error("AttributeBuffers of different types cannot be interleaved");
            return null;
          }
          arrayLength += attribute.array.length;
          stride += attribute.itemSize;
        }
        var interleavedBuffer = new import_three.InterleavedBuffer(new TypedArray(arrayLength), stride);
        var offset = 0;
        var res = [];
        var getters = ["getX", "getY", "getZ", "getW"];
        var setters = ["setX", "setY", "setZ", "setW"];
        for (var j = 0, _l2 = attributes.length; j < _l2; j++) {
          var _attribute = attributes[j];
          var itemSize = _attribute.itemSize;
          var count = _attribute.count;
          var iba = new import_three.InterleavedBufferAttribute(interleavedBuffer, itemSize, offset, _attribute.normalized);
          res.push(iba);
          offset += itemSize;
          for (var c = 0; c < count; c++) {
            for (var k = 0; k < itemSize; k++) {
              iba[setters[k]](c, _attribute[getters[k]](c));
            }
          }
        }
        return res;
      }
    }, {
      key: "estimateBytesUsed",
      value: function estimateBytesUsed(geometry) {
        var mem = 0;
        for (var name in geometry.attributes) {
          var attr = geometry.getAttribute(name);
          mem += attr.count * attr.itemSize * attr.array.BYTES_PER_ELEMENT;
        }
        var indices = geometry.getIndex();
        mem += indices ? indices.count * indices.itemSize * indices.array.BYTES_PER_ELEMENT : 0;
        return mem;
      }
    }, {
      key: "mergeVertices",
      value: function mergeVertices(geometry) {
        var tolerance = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1e-4;
        tolerance = Math.max(tolerance, Number.EPSILON);
        var hashToIndex = {};
        var indices = geometry.getIndex();
        var positions = geometry.getAttribute("position");
        var vertexCount = indices ? indices.count : positions.count;
        var nextIndex = 0;
        var attributeNames = Object.keys(geometry.attributes);
        var attrArrays = {};
        var morphAttrsArrays = {};
        var newIndices = [];
        var getters = ["getX", "getY", "getZ", "getW"];
        for (var i = 0, l = attributeNames.length; i < l; i++) {
          var name = attributeNames[i];
          attrArrays[name] = [];
          var morphAttr = geometry.morphAttributes[name];
          if (morphAttr) {
            morphAttrsArrays[name] = new Array(morphAttr.length).fill().map(function () {
              return [];
            });
          }
        }
        var decimalShift = Math.log10(1 / tolerance);
        var shiftMultiplier = Math.pow(10, decimalShift);
        for (var _i19 = 0; _i19 < vertexCount; _i19++) {
          var index = indices ? indices.getX(_i19) : _i19;
          var hash3 = "";
          for (var j = 0, _l3 = attributeNames.length; j < _l3; j++) {
            var _name4 = attributeNames[j];
            var attribute = geometry.getAttribute(_name4);
            var itemSize = attribute.itemSize;
            for (var k = 0; k < itemSize; k++) {
              hash3 += "".concat(~~(attribute[getters[k]](index) * shiftMultiplier), ",");
            }
          }
          if (hash3 in hashToIndex) {
            newIndices.push(hashToIndex[hash3]);
          } else {
            for (var _j9 = 0, _l4 = attributeNames.length; _j9 < _l4; _j9++) {
              var _name5 = attributeNames[_j9];
              var _attribute2 = geometry.getAttribute(_name5);
              var _morphAttr = geometry.morphAttributes[_name5];
              var _itemSize = _attribute2.itemSize;
              var newarray = attrArrays[_name5];
              var newMorphArrays = morphAttrsArrays[_name5];
              for (var _k6 = 0; _k6 < _itemSize; _k6++) {
                var getterFunc = getters[_k6];
                newarray.push(_attribute2[getterFunc](index));
                if (_morphAttr) {
                  for (var m = 0, ml = _morphAttr.length; m < ml; m++) {
                    newMorphArrays[m].push(_morphAttr[m][getterFunc](index));
                  }
                }
              }
            }
            hashToIndex[hash3] = nextIndex;
            newIndices.push(nextIndex);
            nextIndex++;
          }
        }
        var result = geometry.clone();
        for (var _i20 = 0, _l5 = attributeNames.length; _i20 < _l5; _i20++) {
          var _name6 = attributeNames[_i20];
          var oldAttribute = geometry.getAttribute(_name6);
          var buffer = new oldAttribute.array.constructor(attrArrays[_name6]);
          var _attribute3 = new import_three.BufferAttribute(buffer, oldAttribute.itemSize, oldAttribute.normalized);
          result.setAttribute(_name6, _attribute3);
          if (_name6 in morphAttrsArrays) {
            for (var _j0 = 0; _j0 < morphAttrsArrays[_name6].length; _j0++) {
              var oldMorphAttribute = geometry.morphAttributes[_name6][_j0];
              var buffer2 = new oldMorphAttribute.array.constructor(morphAttrsArrays[_name6][_j0]);
              var morphAttribute = new import_three.BufferAttribute(buffer2, oldMorphAttribute.itemSize, oldMorphAttribute.normalized);
              result.morphAttributes[_name6][_j0] = morphAttribute;
            }
          }
        }
        result.setIndex(newIndices);
        return result;
      }
    }, {
      key: "toTrianglesDrawMode",
      value: function toTrianglesDrawMode(geometry, drawMode) {
        if (drawMode === import_three.TrianglesDrawMode) {
          console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.");
          return geometry;
        }
        if (drawMode === import_three.TriangleFanDrawMode || drawMode === import_three.TriangleStripDrawMode) {
          var index = geometry.getIndex();
          if (index === null) {
            var indices = [];
            var position = geometry.getAttribute("position");
            if (position !== void 0) {
              for (var i = 0; i < position.count; i++) {
                indices.push(i);
              }
              geometry.setIndex(indices);
              index = geometry.getIndex();
            } else {
              console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.");
              return geometry;
            }
          }
          var numberOfTriangles = index.count - 2;
          var newIndices = [];
          if (drawMode === import_three.TriangleFanDrawMode) {
            for (var _i21 = 1; _i21 <= numberOfTriangles; _i21++) {
              newIndices.push(index.getX(0));
              newIndices.push(index.getX(_i21));
              newIndices.push(index.getX(_i21 + 1));
            }
          } else {
            for (var _i22 = 0; _i22 < numberOfTriangles; _i22++) {
              if (_i22 % 2 === 0) {
                newIndices.push(index.getX(_i22));
                newIndices.push(index.getX(_i22 + 1));
                newIndices.push(index.getX(_i22 + 2));
              } else {
                newIndices.push(index.getX(_i22 + 2));
                newIndices.push(index.getX(_i22 + 1));
                newIndices.push(index.getX(_i22));
              }
            }
          }
          if (newIndices.length / 3 !== numberOfTriangles) {
            console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
          }
          var newGeometry = geometry.clone();
          newGeometry.setIndex(newIndices);
          newGeometry.clearGroups();
          return newGeometry;
        } else {
          console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", drawMode);
          return geometry;
        }
      }
    }, {
      key: "computeMorphedAttributes",
      value: function computeMorphedAttributes(object) {
        if (object.geometry.isBufferGeometry !== true) {
          console.error("THREE.BufferGeometryUtils: Geometry is not of type BufferGeometry.");
          return null;
        }
        var _vA = new import_three.Vector3();
        var _vB = new import_three.Vector3();
        var _vC = new import_three.Vector3();
        var _tempA = new import_three.Vector3();
        var _tempB = new import_three.Vector3();
        var _tempC = new import_three.Vector3();
        var _morphA = new import_three.Vector3();
        var _morphB = new import_three.Vector3();
        var _morphC = new import_three.Vector3();
        function _calculateMorphedAttributeData(object2, material2, attribute, morphAttribute, morphTargetsRelative2, a2, b2, c2, modifiedAttributeArray) {
          _vA.fromBufferAttribute(attribute, a2);
          _vB.fromBufferAttribute(attribute, b2);
          _vC.fromBufferAttribute(attribute, c2);
          var morphInfluences = object2.morphTargetInfluences;
          if (material2.morphTargets && morphAttribute && morphInfluences) {
            _morphA.set(0, 0, 0);
            _morphB.set(0, 0, 0);
            _morphC.set(0, 0, 0);
            for (var i2 = 0, il2 = morphAttribute.length; i2 < il2; i2++) {
              var influence = morphInfluences[i2];
              var morph = morphAttribute[i2];
              if (influence === 0) continue;
              _tempA.fromBufferAttribute(morph, a2);
              _tempB.fromBufferAttribute(morph, b2);
              _tempC.fromBufferAttribute(morph, c2);
              if (morphTargetsRelative2) {
                _morphA.addScaledVector(_tempA, influence);
                _morphB.addScaledVector(_tempB, influence);
                _morphC.addScaledVector(_tempC, influence);
              } else {
                _morphA.addScaledVector(_tempA.sub(_vA), influence);
                _morphB.addScaledVector(_tempB.sub(_vB), influence);
                _morphC.addScaledVector(_tempC.sub(_vC), influence);
              }
            }
            _vA.add(_morphA);
            _vB.add(_morphB);
            _vC.add(_morphC);
          }
          if (object2.isSkinnedMesh) {
            object2.boneTransform(a2, _vA);
            object2.boneTransform(b2, _vB);
            object2.boneTransform(c2, _vC);
          }
          modifiedAttributeArray[a2 * 3 + 0] = _vA.x;
          modifiedAttributeArray[a2 * 3 + 1] = _vA.y;
          modifiedAttributeArray[a2 * 3 + 2] = _vA.z;
          modifiedAttributeArray[b2 * 3 + 0] = _vB.x;
          modifiedAttributeArray[b2 * 3 + 1] = _vB.y;
          modifiedAttributeArray[b2 * 3 + 2] = _vB.z;
          modifiedAttributeArray[c2 * 3 + 0] = _vC.x;
          modifiedAttributeArray[c2 * 3 + 1] = _vC.y;
          modifiedAttributeArray[c2 * 3 + 2] = _vC.z;
        }
        var geometry = object.geometry;
        var material = object.material;
        var a, b, c;
        var index = geometry.index;
        var positionAttribute = geometry.attributes.position;
        var morphPosition = geometry.morphAttributes.position;
        var morphTargetsRelative = geometry.morphTargetsRelative;
        var normalAttribute = geometry.attributes.normal;
        var morphNormal = geometry.morphAttributes.position;
        var groups = geometry.groups;
        var drawRange = geometry.drawRange;
        var i, j, il, jl;
        var group, groupMaterial;
        var start, end;
        var modifiedPosition = new Float32Array(positionAttribute.count * positionAttribute.itemSize);
        var modifiedNormal = new Float32Array(normalAttribute.count * normalAttribute.itemSize);
        if (index !== null) {
          if (Array.isArray(material)) {
            for (i = 0, il = groups.length; i < il; i++) {
              group = groups[i];
              groupMaterial = material[group.materialIndex];
              start = Math.max(group.start, drawRange.start);
              end = Math.min(group.start + group.count, drawRange.start + drawRange.count);
              for (j = start, jl = end; j < jl; j += 3) {
                a = index.getX(j);
                b = index.getX(j + 1);
                c = index.getX(j + 2);
                _calculateMorphedAttributeData(object, groupMaterial, positionAttribute, morphPosition, morphTargetsRelative, a, b, c, modifiedPosition);
                _calculateMorphedAttributeData(object, groupMaterial, normalAttribute, morphNormal, morphTargetsRelative, a, b, c, modifiedNormal);
              }
            }
          } else {
            start = Math.max(0, drawRange.start);
            end = Math.min(index.count, drawRange.start + drawRange.count);
            for (i = start, il = end; i < il; i += 3) {
              a = index.getX(i);
              b = index.getX(i + 1);
              c = index.getX(i + 2);
              _calculateMorphedAttributeData(object, material, positionAttribute, morphPosition, morphTargetsRelative, a, b, c, modifiedPosition);
              _calculateMorphedAttributeData(object, material, normalAttribute, morphNormal, morphTargetsRelative, a, b, c, modifiedNormal);
            }
          }
        } else if (positionAttribute !== void 0) {
          if (Array.isArray(material)) {
            for (i = 0, il = groups.length; i < il; i++) {
              group = groups[i];
              groupMaterial = material[group.materialIndex];
              start = Math.max(group.start, drawRange.start);
              end = Math.min(group.start + group.count, drawRange.start + drawRange.count);
              for (j = start, jl = end; j < jl; j += 3) {
                a = j;
                b = j + 1;
                c = j + 2;
                _calculateMorphedAttributeData(object, groupMaterial, positionAttribute, morphPosition, morphTargetsRelative, a, b, c, modifiedPosition);
                _calculateMorphedAttributeData(object, groupMaterial, normalAttribute, morphNormal, morphTargetsRelative, a, b, c, modifiedNormal);
              }
            }
          } else {
            start = Math.max(0, drawRange.start);
            end = Math.min(positionAttribute.count, drawRange.start + drawRange.count);
            for (i = start, il = end; i < il; i += 3) {
              a = i;
              b = i + 1;
              c = i + 2;
              _calculateMorphedAttributeData(object, material, positionAttribute, morphPosition, morphTargetsRelative, a, b, c, modifiedPosition);
              _calculateMorphedAttributeData(object, material, normalAttribute, morphNormal, morphTargetsRelative, a, b, c, modifiedNormal);
            }
          }
        }
        var morphedPositionAttribute = new import_three.Float32BufferAttribute(modifiedPosition, 3);
        var morphedNormalAttribute = new import_three.Float32BufferAttribute(modifiedNormal, 3);
        return {
          positionAttribute: positionAttribute,
          normalAttribute: normalAttribute,
          morphedPositionAttribute: morphedPositionAttribute,
          morphedNormalAttribute: morphedNormalAttribute
        };
      }
    }]);
  }();
  var _cb = new import_three2.Vector3();
  var _ab = new import_three2.Vector3();
  var SimplifyModifier = function () {
    function SimplifyModifier() {
      _classCallCheck(this, SimplifyModifier);
      if (BufferGeometryUtils === void 0) {
        throw "THREE.SimplifyModifier relies on BufferGeometryUtils";
      }
    }
    return _createClass(SimplifyModifier, [{
      key: "modify",
      value: function modify(geometry, count) {
        if (geometry.isGeometry === true) {
          console.error("THREE.SimplifyModifier no longer supports Geometry. Use BufferGeometry instead.");
          return;
        }
        geometry = geometry.clone();
        var attributes = geometry.attributes;
        for (var name in attributes) {
          if (name !== "position") geometry.deleteAttribute(name);
        }
        geometry = BufferGeometryUtils.mergeVertices(geometry);
        var vertices = [];
        var faces = [];
        var positionAttribute = geometry.getAttribute("position");
        for (var i = 0; i < positionAttribute.count; i++) {
          var v = new import_three2.Vector3().fromBufferAttribute(positionAttribute, i);
          var vertex = new Vertex(v, i);
          vertices.push(vertex);
        }
        var index = geometry.getIndex();
        if (index !== null) {
          for (var _i23 = 0; _i23 < index.count; _i23 += 3) {
            var a = index.getX(_i23);
            var b = index.getX(_i23 + 1);
            var c = index.getX(_i23 + 2);
            var triangle = new Triangle(vertices[a], vertices[b], vertices[c], a, b, c);
            faces.push(triangle);
          }
        } else {
          for (var _i24 = 0; _i24 < positionAttribute.count; _i24 += 3) {
            var _a4 = _i24;
            var _b2 = _i24 + 1;
            var _c2 = _i24 + 2;
            var _triangle = new Triangle(vertices[_a4], vertices[_b2], vertices[_c2], _a4, _b2, _c2);
            faces.push(_triangle);
          }
        }
        for (var _i25 = 0, il = vertices.length; _i25 < il; _i25++) {
          computeEdgeCostAtVertex(vertices[_i25]);
        }
        var nextVertex;
        var z = count;
        while (z--) {
          nextVertex = minimumCostEdge(vertices);
          if (!nextVertex) {
            (function(){})("THREE.SimplifyModifier: No next vertex");
            break;
          }
          collapse(vertices, faces, nextVertex, nextVertex.collapseNeighbor);
        }
        var simplifiedGeometry = new import_three2.BufferGeometry();
        var position = [];
        index = [];
        for (var _i26 = 0; _i26 < vertices.length; _i26++) {
          var _vertex = vertices[_i26].position;
          position.push(_vertex.x, _vertex.y, _vertex.z);
        }
        for (var _i27 = 0; _i27 < faces.length; _i27++) {
          var face = faces[_i27];
          var _a5 = vertices.indexOf(face.v1);
          var _b3 = vertices.indexOf(face.v2);
          var _c3 = vertices.indexOf(face.v3);
          index.push(_a5, _b3, _c3);
        }
        simplifiedGeometry.setAttribute("position", new import_three2.Float32BufferAttribute(position, 3));
        simplifiedGeometry.setIndex(index);
        return simplifiedGeometry;
      }
    }]);
  }();
  function pushIfUnique(array, object) {
    if (array.indexOf(object) === -1) array.push(object);
  }
  function removeFromArray(array, object) {
    var k = array.indexOf(object);
    if (k > -1) array.splice(k, 1);
  }
  function computeEdgeCollapseCost(u, v) {
    var edgelength = v.position.distanceTo(u.position);
    var curvature = 0;
    var sideFaces = [];
    for (var i = 0, il = u.faces.length; i < il; i++) {
      var face = u.faces[i];
      if (face.hasVertex(v)) {
        sideFaces.push(face);
      }
    }
    for (var _i28 = 0, _il = u.faces.length; _i28 < _il; _i28++) {
      var minCurvature = 1;
      var _face = u.faces[_i28];
      for (var j = 0; j < sideFaces.length; j++) {
        var sideFace = sideFaces[j];
        var dotProd = _face.normal.dot(sideFace.normal);
        minCurvature = Math.min(minCurvature, (1.001 - dotProd) / 2);
      }
      curvature = Math.max(curvature, minCurvature);
    }
    var borders = 0;
    if (sideFaces.length < 2) {
      curvature = 1;
    }
    var amt = edgelength * curvature + borders;
    return amt;
  }
  function computeEdgeCostAtVertex(v) {
    if (v.neighbors.length === 0) {
      v.collapseNeighbor = null;
      v.collapseCost = -0.01;
      return;
    }
    v.collapseCost = 1e5;
    v.collapseNeighbor = null;
    for (var i = 0; i < v.neighbors.length; i++) {
      var collapseCost = computeEdgeCollapseCost(v, v.neighbors[i]);
      if (!v.collapseNeighbor) {
        v.collapseNeighbor = v.neighbors[i];
        v.collapseCost = collapseCost;
        v.minCost = collapseCost;
        v.totalCost = 0;
        v.costCount = 0;
      }
      v.costCount++;
      v.totalCost += collapseCost;
      if (collapseCost < v.minCost) {
        v.collapseNeighbor = v.neighbors[i];
        v.minCost = collapseCost;
      }
    }
    v.collapseCost = v.totalCost / v.costCount;
  }
  function removeVertex(v, vertices) {
    console.assert(v.faces.length === 0);
    while (v.neighbors.length) {
      var n = v.neighbors.pop();
      removeFromArray(n.neighbors, v);
    }
    removeFromArray(vertices, v);
  }
  function removeFace(f, faces) {
    removeFromArray(faces, f);
    if (f.v1) removeFromArray(f.v1.faces, f);
    if (f.v2) removeFromArray(f.v2.faces, f);
    if (f.v3) removeFromArray(f.v3.faces, f);
    var vs = [f.v1, f.v2, f.v3];
    for (var i = 0; i < 3; i++) {
      var v1 = vs[i];
      var v2 = vs[(i + 1) % 3];
      if (!v1 || !v2) continue;
      v1.removeIfNonNeighbor(v2);
      v2.removeIfNonNeighbor(v1);
    }
  }
  function collapse(vertices, faces, u, v) {
    if (!v) {
      removeVertex(u, vertices);
      return;
    }
    var tmpVertices = [];
    for (var i = 0; i < u.neighbors.length; i++) {
      tmpVertices.push(u.neighbors[i]);
    }
    for (var _i29 = u.faces.length - 1; _i29 >= 0; _i29--) {
      if (u.faces[_i29].hasVertex(v)) {
        removeFace(u.faces[_i29], faces);
      }
    }
    for (var _i30 = u.faces.length - 1; _i30 >= 0; _i30--) {
      u.faces[_i30].replaceVertex(u, v);
    }
    removeVertex(u, vertices);
    for (var _i31 = 0; _i31 < tmpVertices.length; _i31++) {
      computeEdgeCostAtVertex(tmpVertices[_i31]);
    }
  }
  function minimumCostEdge(vertices) {
    var least = vertices[0];
    for (var i = 0; i < vertices.length; i++) {
      if (vertices[i].collapseCost < least.collapseCost) {
        least = vertices[i];
      }
    }
    return least;
  }
  var Triangle = function () {
    function Triangle(v1, v2, v32, a, b, c) {
      _classCallCheck(this, Triangle);
      this.a = a;
      this.b = b;
      this.c = c;
      this.v1 = v1;
      this.v2 = v2;
      this.v3 = v32;
      this.normal = new import_three2.Vector3();
      this.computeNormal();
      v1.faces.push(this);
      v1.addUniqueNeighbor(v2);
      v1.addUniqueNeighbor(v32);
      v2.faces.push(this);
      v2.addUniqueNeighbor(v1);
      v2.addUniqueNeighbor(v32);
      v32.faces.push(this);
      v32.addUniqueNeighbor(v1);
      v32.addUniqueNeighbor(v2);
    }
    return _createClass(Triangle, [{
      key: "computeNormal",
      value: function computeNormal() {
        var vA = this.v1.position;
        var vB = this.v2.position;
        var vC = this.v3.position;
        _cb.subVectors(vC, vB);
        _ab.subVectors(vA, vB);
        _cb.cross(_ab).normalize();
        this.normal.copy(_cb);
      }
    }, {
      key: "hasVertex",
      value: function hasVertex(v) {
        return v === this.v1 || v === this.v2 || v === this.v3;
      }
    }, {
      key: "replaceVertex",
      value: function replaceVertex(oldv, newv) {
        if (oldv === this.v1) this.v1 = newv;else if (oldv === this.v2) this.v2 = newv;else if (oldv === this.v3) this.v3 = newv;
        removeFromArray(oldv.faces, this);
        newv.faces.push(this);
        oldv.removeIfNonNeighbor(this.v1);
        this.v1.removeIfNonNeighbor(oldv);
        oldv.removeIfNonNeighbor(this.v2);
        this.v2.removeIfNonNeighbor(oldv);
        oldv.removeIfNonNeighbor(this.v3);
        this.v3.removeIfNonNeighbor(oldv);
        this.v1.addUniqueNeighbor(this.v2);
        this.v1.addUniqueNeighbor(this.v3);
        this.v2.addUniqueNeighbor(this.v1);
        this.v2.addUniqueNeighbor(this.v3);
        this.v3.addUniqueNeighbor(this.v1);
        this.v3.addUniqueNeighbor(this.v2);
        this.computeNormal();
      }
    }]);
  }();
  var Vertex = function () {
    function Vertex(v, id) {
      _classCallCheck(this, Vertex);
      this.position = v;
      this.id = id;
      this.faces = [];
      this.neighbors = [];
      this.collapseCost = 0;
      this.collapseNeighbor = null;
    }
    return _createClass(Vertex, [{
      key: "addUniqueNeighbor",
      value: function addUniqueNeighbor(vertex) {
        pushIfUnique(this.neighbors, vertex);
      }
    }, {
      key: "removeIfNonNeighbor",
      value: function removeIfNonNeighbor(n) {
        var neighbors = this.neighbors;
        var faces = this.faces;
        var offset = neighbors.indexOf(n);
        if (offset === -1) return;
        for (var i = 0; i < faces.length; i++) {
          if (faces[i].hasVertex(n)) return;
        }
        neighbors.splice(offset, 1);
      }
    }]);
  }();
  var THREE5 = __toESM(require_three());
  var ellipsoid2 = function ellipsoid2(a, r, bone, tags) {
    var k = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 0;
    var rot = arguments.length > 5 ? arguments[5] : undefined;
    var extra = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : {};
    return __spreadValues({
      kind: 0,
      a: a,
      r: r,
      bone: bone,
      tags: tags,
      k: k,
      rot: rot
    }, extra);
  };
  var capsule = function capsule(a, b, ra, rb, bone, tags) {
    var k = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 0;
    var flatten = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : 1;
    var extra = arguments.length > 8 && arguments[8] !== undefined ? arguments[8] : {};
    return __spreadValues({
      kind: 1,
      a: a,
      b: b,
      r: [ra, rb, flatten],
      bone: bone,
      tags: tags,
      k: k
    }, extra);
  };
  function prepare(m) {
    var _a;
    if (m.kind !== 0 || m.m) return;
    var _ref3 = (_a = m.rot) != null ? _a : [0, 0, 0],
      _ref4 = _slicedToArray(_ref3, 3),
      rx = _ref4[0],
      ry = _ref4[1],
      rz = _ref4[2];
    var e = new THREE5.Euler(rx, ry, rz, "YXZ");
    var mat2 = new THREE5.Matrix4().makeRotationFromEuler(e).invert();
    var el = mat2.elements;
    m.m = [el[0], el[4], el[8], el[1], el[5], el[9], el[2], el[6], el[10]];
  }
  function massDistance(m, x, y, z) {
    if (m.kind === 0) {
      var px = x - m.a[0],
        py = y - m.a[1],
        pz = z - m.a[2];
      if (m.m) {
        var q = m.m;
        var tx = q[0] * px + q[1] * py + q[2] * pz;
        var ty = q[3] * px + q[4] * py + q[5] * pz;
        var tz = q[6] * px + q[7] * py + q[8] * pz;
        px = tx;
        py = ty;
        pz = tz;
      }
      var ax = px / m.r[0],
        ay = py / m.r[1],
        az = pz / m.r[2];
      var k0 = Math.sqrt(ax * ax + ay * ay + az * az);
      var bx = ax / m.r[0],
        by = ay / m.r[1],
        bz = az / m.r[2];
      var k1 = Math.sqrt(bx * bx + by * by + bz * bz);
      return k1 < 1e-9 ? -Math.min(m.r[0], m.r[1], m.r[2]) : k0 * (k0 - 1) / k1;
    }
    if (m.kind === 2) {
      var dx = x - m.a[0],
        dy = y - m.a[1],
        dz = z - m.a[2];
      return Math.sqrt(dx * dx + dy * dy + dz * dz) - m.r[0];
    }
    var b = m.b;
    var fl = m.r[2];
    var cy = (m.a[1] + b[1]) / 2;
    var py0 = cy + (y - cy) / fl;
    var r1 = m.r[0],
      r2 = m.r[1];
    var bax = b[0] - m.a[0],
      bay = (b[1] - m.a[1]) / fl,
      baz = b[2] - m.a[2];
    var pax = x - m.a[0],
      pay = py0 - (cy + (m.a[1] - cy) / fl),
      paz = z - m.a[2];
    var l2 = bax * bax + bay * bay + baz * baz;
    var rr = r1 - r2;
    var a2 = l2 - rr * rr;
    var il2 = 1 / l2;
    var yv = pax * bax + pay * bay + paz * baz;
    var zv = yv - l2;
    var qx = pax * l2 - bax * yv,
      qy = pay * l2 - bay * yv,
      qz = paz * l2 - baz * yv;
    var x2 = qx * qx + qy * qy + qz * qz;
    var y2 = yv * yv * l2;
    var z2 = zv * zv * l2;
    var kk = Math.sign(rr) * rr * rr * x2;
    var d;
    if (Math.sign(zv) * a2 * z2 > kk) d = Math.sqrt(x2 + z2) * il2 - r2;else if (Math.sign(yv) * a2 * y2 < kk) d = Math.sqrt(x2 + y2) * il2 - r1;else d = (Math.sqrt(x2 * a2 * il2) + yv * rr) * il2 - r1;
    return d * (fl < 1 ? Math.max(fl, 0.5) : 1);
  }
  var smin = function smin(a, b, k) {
    if (k <= 0) return Math.min(a, b);
    var h = Math.max(k - Math.abs(a - b), 0) / k;
    return Math.min(a, b) - h * h * k * 0.25;
  };
  var smax = function smax(a, b, k) {
    return -smin(-a, -b, k);
  };
  function bounds(m) {
    if (m.kind === 1) {
      var b = m.b,
        r2 = Math.max(m.r[0], m.r[1]) / Math.min(1, m.r[2]);
      return [Math.min(m.a[0], b[0]) - r2, Math.min(m.a[1], b[1]) - r2, Math.min(m.a[2], b[2]) - r2, Math.max(m.a[0], b[0]) + r2, Math.max(m.a[1], b[1]) + r2, Math.max(m.a[2], b[2]) + r2];
    }
    var r = Math.max(m.r[0], m.r[1], m.r[2]);
    return [m.a[0] - r, m.a[1] - r, m.a[2] - r, m.a[0] + r, m.a[1] + r, m.a[2] + r];
  }
  function sculpt(masses2, voxel) {
    var tagCount = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
    var opts = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
    var _a, _b, _c, _d2, _e;
    masses2.forEach(prepare);
    var solids = masses2.filter(function (m) {
      return m.kind !== 2;
    });
    var x0 = Infinity,
      y0 = Infinity,
      z0 = Infinity,
      x1 = -Infinity,
      y1 = -Infinity,
      z1 = -Infinity;
    var _iterator8 = _createForOfIteratorHelper(solids),
      _step8;
    try {
      for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
        var _m = _step8.value;
        var _b7 = bounds(_m);
        x0 = Math.min(x0, _b7[0]);
        y0 = Math.min(y0, _b7[1]);
        z0 = Math.min(z0, _b7[2]);
        x1 = Math.max(x1, _b7[3]);
        y1 = Math.max(y1, _b7[4]);
        z1 = Math.max(z1, _b7[5]);
      }
    } catch (err) {
      _iterator8.e(err);
    } finally {
      _iterator8.f();
    }
    var pad = voxel * 3;
    x0 -= pad;
    y0 -= pad;
    z0 -= pad;
    x1 += pad;
    y1 += pad;
    z1 += pad;
    var nx = Math.ceil((x1 - x0) / voxel) + 1,
      ny = Math.ceil((y1 - y0) / voxel) + 1,
      nz = Math.ceil((z1 - z0) / voxel) + 1;
    var reach = voxel * 4;
    var boxes = masses2.map(function (m) {
      var b = m.kind === 2 ? [m.a[0] - m.r[0], m.a[1] - m.r[0], m.a[2] - m.r[0], m.a[0] + m.r[0], m.a[1] + m.r[0], m.a[2] + m.r[0]] : bounds(m);
      var pad2 = m.k + reach;
      return [b[0] - pad2, b[1] - pad2, b[2] - pad2, b[3] + pad2, b[4] + pad2, b[5] + pad2];
    });
    var near = function near(i, x, y, z) {
      var b = boxes[i];
      return x >= b[0] && x <= b[3] && y >= b[1] && y <= b[4] && z >= b[2] && z <= b[5];
    };
    var cs = voxel * 6;
    var cnx = Math.ceil((x1 - x0) / cs) + 1,
      cny = Math.ceil((y1 - y0) / cs) + 1,
      cnz = Math.ceil((z1 - z0) / cs) + 1;
    var bucket = function bucket(list, b) {
      for (var i = 0; i < cnx * cny * cnz; i++) list.push([]);
      b.forEach(function (box, mi) {
        var i0 = Math.max(0, Math.floor((box[0] - x0) / cs)),
          i1 = Math.min(cnx - 1, Math.floor((box[3] - x0) / cs));
        var j0 = Math.max(0, Math.floor((box[1] - y0) / cs)),
          j1 = Math.min(cny - 1, Math.floor((box[4] - y0) / cs));
        var k0 = Math.max(0, Math.floor((box[2] - z0) / cs)),
          k1 = Math.min(cnz - 1, Math.floor((box[5] - z0) / cs));
        for (var k = k0; k <= k1; k++) for (var j = j0; j <= j1; j++) for (var _i32 = i0; _i32 <= i1; _i32++) list[_i32 + cnx * (j + cny * k)].push(mi);
      });
    };
    var cellOf = function cellOf(x, y, z) {
      return clampI(Math.floor((x - x0) / cs), cnx) + cnx * (clampI(Math.floor((y - y0) / cs), cny) + cny * clampI(Math.floor((z - z0) / cs), cnz));
    };
    var fieldLists = [];
    bucket(fieldLists, boxes);
    var tight = masses2.map(function (m) {
      return m.kind === 2 ? [m.a[0] - m.r[0], m.a[1] - m.r[0], m.a[2] - m.r[0], m.a[0] + m.r[0], m.a[1] + m.r[0], m.a[2] + m.r[0]] : bounds(m);
    });
    var field = function field(x, y, z) {
      var d = 10;
      var _iterator9 = _createForOfIteratorHelper(fieldLists[cellOf(x, y, z)]),
        _step9;
      try {
        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
          var i = _step9.value;
          if (!near(i, x, y, z)) continue;
          var m = masses2[i];
          if (m.kind !== 2) {
            var t = tight[i];
            var dx = Math.max(t[0] - x, 0, x - t[3]),
              dy = Math.max(t[1] - y, 0, y - t[4]),
              dz = Math.max(t[2] - z, 0, z - t[5]);
            var lim = d + m.k;
            if (lim < 0 || dx * dx + dy * dy + dz * dz > lim * lim) continue;
          }
          var di = massDistance(m, x, y, z);
          d = m.kind === 2 ? smax(d, -di, m.k) : smin(d, di, m.k);
        }
      } catch (err) {
        _iterator9.e(err);
      } finally {
        _iterator9.f();
      }
      return d;
    };
    var grid2 = new Float32Array(nx * ny * nz).fill(10);
    var at = function at(i, j, k) {
      return i + nx * (j + ny * k);
    };
    var C = 3;
    var bx = Math.ceil((nx - 1) / C),
      by = Math.ceil((ny - 1) / C),
      bz = Math.ceil((nz - 1) / C);
    var coarse = new Float32Array((bx + 1) * (by + 1) * (bz + 1));
    var cAt = function cAt(i, j, k) {
      return i + (bx + 1) * (j + (by + 1) * k);
    };
    for (var k = 0; k <= bz; k++) for (var j = 0; j <= by; j++) for (var i = 0; i <= bx; i++) {
      coarse[cAt(i, j, k)] = field(x0 + Math.min(i * C, nx - 1) * voxel, y0 + Math.min(j * C, ny - 1) * voxel, z0 + Math.min(k * C, nz - 1) * voxel);
    }
    var thr = voxel * C * 1.07;
    for (var ck = 0; ck < bz; ck++) for (var cj = 0; cj < by; cj++) for (var ci = 0; ci < bx; ci++) {
      var lo = Infinity,
        hi = -Infinity;
      for (var c = 0; c < 8; c++) {
        var v2 = coarse[cAt(ci + (c & 1), cj + (c >> 1 & 1), ck + (c >> 2))];
        lo = Math.min(lo, v2);
        hi = Math.max(hi, v2);
      }
      var i0 = ci * C,
        i1 = ci === bx - 1 ? nx - 1 : i0 + C - 1,
        j0 = cj * C,
        j1 = cj === by - 1 ? ny - 1 : j0 + C - 1,
        k0 = ck * C,
        k1 = ck === bz - 1 ? nz - 1 : k0 + C - 1;
      var far = lo > thr ? lo : hi < -thr ? hi : 0;
      for (var _k7 = k0; _k7 <= k1; _k7++) for (var _j1 = j0; _j1 <= j1; _j1++) for (var _i33 = i0; _i33 <= i1; _i33++) {
        grid2[at(_i33, _j1, _k7)] = far !== 0 ? far : field(x0 + _i33 * voxel, y0 + _j1 * voxel, z0 + _k7 * voxel);
      }
    }
    var cellIndex = new Int32Array((nx - 1) * (ny - 1) * (nz - 1)).fill(-1);
    var cell = function cell(i, j, k) {
      return i + (nx - 1) * (j + (ny - 1) * k);
    };
    var pos = [];
    var corners = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    var edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    var v = new Float32Array(8);
    var skip = voxel * 1.9;
    for (var _k8 = 0; _k8 < nz - 1; _k8++) for (var _j10 = 0; _j10 < ny - 1; _j10++) for (var _i34 = 0; _i34 < nx - 1; _i34++) {
      var g0 = grid2[at(_i34, _j10, _k8)];
      if (g0 > skip || g0 < -skip) continue;
      var mask = 0;
      for (var _c4 = 0; _c4 < 8; _c4++) {
        v[_c4] = grid2[at(_i34 + corners[_c4][0], _j10 + corners[_c4][1], _k8 + corners[_c4][2])];
        if (v[_c4] < 0) mask |= 1 << _c4;
      }
      if (mask === 0 || mask === 255) continue;
      var sx = 0,
        sy = 0,
        sz = 0,
        count2 = 0;
      var _iterator0 = _createForOfIteratorHelper(edges),
        _step0;
      try {
        for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
          var _step0$value = _slicedToArray(_step0.value, 2),
            a = _step0$value[0],
            b = _step0$value[1];
          if (v[a] < 0 === v[b] < 0) continue;
          var t = v[a] / (v[a] - v[b]);
          sx += corners[a][0] + (corners[b][0] - corners[a][0]) * t;
          sy += corners[a][1] + (corners[b][1] - corners[a][1]) * t;
          sz += corners[a][2] + (corners[b][2] - corners[a][2]) * t;
          count2++;
        }
      } catch (err) {
        _iterator0.e(err);
      } finally {
        _iterator0.f();
      }
      cellIndex[cell(_i34, _j10, _k8)] = pos.length / 3;
      pos.push(x0 + (_i34 + sx / count2) * voxel, y0 + (_j10 + sy / count2) * voxel, z0 + (_k8 + sz / count2) * voxel);
    }
    var idx = [];
    var quad = function quad(a, b, c, d, flip) {
      if (a < 0 || b < 0 || c < 0 || d < 0) return;
      if (flip) idx.push(a, d, c, a, c, b);else idx.push(a, b, c, a, c, d);
    };
    for (var _k9 = 1; _k9 < nz - 1; _k9++) for (var _j11 = 1; _j11 < ny - 1; _j11++) for (var _i35 = 1; _i35 < nx - 1; _i35++) {
      var inside = grid2[at(_i35, _j11, _k9)] < 0;
      if (inside !== grid2[at(_i35 + 1, _j11, _k9)] < 0) quad(cellIndex[cell(_i35, _j11 - 1, _k9 - 1)], cellIndex[cell(_i35, _j11, _k9 - 1)], cellIndex[cell(_i35, _j11, _k9)], cellIndex[cell(_i35, _j11 - 1, _k9)], !inside);
      if (inside !== grid2[at(_i35, _j11 + 1, _k9)] < 0) quad(cellIndex[cell(_i35 - 1, _j11, _k9 - 1)], cellIndex[cell(_i35 - 1, _j11, _k9)], cellIndex[cell(_i35, _j11, _k9)], cellIndex[cell(_i35, _j11, _k9 - 1)], !inside);
      if (inside !== grid2[at(_i35, _j11, _k9 + 1)] < 0) quad(cellIndex[cell(_i35 - 1, _j11 - 1, _k9)], cellIndex[cell(_i35, _j11 - 1, _k9)], cellIndex[cell(_i35, _j11, _k9)], cellIndex[cell(_i35 - 1, _j11, _k9)], !inside);
    }
    var count = pos.length / 3;
    var positions = new Float32Array(pos);
    var neighbours = Array.from({
      length: count
    }, function () {
      return [];
    });
    for (var _t2 = 0; _t2 < idx.length; _t2 += 3) for (var e2 = 0; e2 < 3; e2++) {
      var _a6 = idx[_t2 + e2],
        _b4 = idx[_t2 + (e2 + 1) % 3];
      if (!neighbours[_a6].includes(_b4)) neighbours[_a6].push(_b4);
      if (!neighbours[_b4].includes(_a6)) neighbours[_b4].push(_a6);
    }
    var relax = function relax(factor) {
      var next = new Float32Array(positions);
      for (var _i36 = 0; _i36 < count; _i36++) {
        var nb = neighbours[_i36];
        if (!nb.length) continue;
        var ax = 0,
          ay = 0,
          az = 0;
        var _iterator1 = _createForOfIteratorHelper(nb),
          _step1;
        try {
          for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
            var n = _step1.value;
            ax += positions[n * 3];
            ay += positions[n * 3 + 1];
            az += positions[n * 3 + 2];
          }
        } catch (err) {
          _iterator1.e(err);
        } finally {
          _iterator1.f();
        }
        var l = nb.length;
        next[_i36 * 3] += (ax / l - positions[_i36 * 3]) * factor;
        next[_i36 * 3 + 1] += (ay / l - positions[_i36 * 3 + 1]) * factor;
        next[_i36 * 3 + 2] += (az / l - positions[_i36 * 3 + 2]) * factor;
      }
      positions.set(next);
    };
    var e = voxel * 0.25;
    var normals = new Float32Array(count * 3);
    var project = function project() {
      for (var _i37 = 0; _i37 < count; _i37++) {
        var x = positions[_i37 * 3],
          y = positions[_i37 * 3 + 1],
          z = positions[_i37 * 3 + 2];
        var d = field(x, y, z);
        var gx = (field(x + e, y, z) - d) / e;
        var gy = (field(x, y + e, z) - d) / e;
        var gz = (field(x, y, z + e) - d) / e;
        var g22 = gx * gx + gy * gy + gz * gz || 1,
          gl = Math.sqrt(g22);
        normals[_i37 * 3] = gx / gl;
        normals[_i37 * 3 + 1] = gy / gl;
        normals[_i37 * 3 + 2] = gz / gl;
        if (Math.abs(d) > voxel * 2) continue;
        positions[_i37 * 3] -= gx * d / g22;
        positions[_i37 * 3 + 1] -= gy * d / g22;
        positions[_i37 * 3 + 2] -= gz * d / g22;
      }
    };
    for (var it = 0; it < ((_a = opts.smooth) != null ? _a : 2); it++) {
      relax(0.5);
      relax(-0.53);
    }
    project();
    relax(0.35);
    relax(-0.36);
    project();
    for (var _it = 0; _it < ((_b = opts.normalSmooth) != null ? _b : 2); _it++) {
      var next = new Float32Array(normals);
      for (var _i38 = 0; _i38 < count; _i38++) {
        var nb = neighbours[_i38];
        var ax = normals[_i38 * 3],
          ay = normals[_i38 * 3 + 1],
          az = normals[_i38 * 3 + 2];
        var _iterator10 = _createForOfIteratorHelper(nb),
          _step10;
        try {
          for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
            var n = _step10.value;
            ax += normals[n * 3];
            ay += normals[n * 3 + 1];
            az += normals[n * 3 + 2];
          }
        } catch (err) {
          _iterator10.e(err);
        } finally {
          _iterator10.f();
        }
        var l = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
        next[_i38 * 3] = ax / l;
        next[_i38 * 3 + 1] = ay / l;
        next[_i38 * 3 + 2] = az / l;
      }
      normals.set(next);
    }
    var skinIndex = new Uint16Array(count * 4),
      skinWeight = new Float32Array(count * 4);
    var tagWeights = new Float32Array(count * Math.max(1, tagCount));
    var soft = (_c = opts.weightSoft) != null ? _c : voxel * 2.5;
    var boneW = new Float32Array(256);
    var used = [];
    var dist = new Float32Array(solids.length);
    var solidBoxes = solids.map(function (m) {
      var _a2;
      var b = bounds(m);
      var pad2 = ((_a2 = m.soft) != null ? _a2 : soft) * 6 + m.k;
      return [b[0] - pad2, b[1] - pad2, b[2] - pad2, b[3] + pad2, b[4] + pad2, b[5] + pad2];
    });
    var weightLists = [];
    bucket(weightLists, solidBoxes);
    for (var _i39 = 0; _i39 < count; _i39++) {
      var x = positions[_i39 * 3],
        y = positions[_i39 * 3 + 1],
        z = positions[_i39 * 3 + 2];
      var dmin = Infinity;
      dist.fill(Infinity);
      var _iterator11 = _createForOfIteratorHelper(weightLists[cellOf(x, y, z)]),
        _step11;
      try {
        for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
          var _s = _step11.value;
          var _b5 = solidBoxes[_s];
          if (x < _b5[0] || x > _b5[3] || y < _b5[1] || y > _b5[4] || z < _b5[2] || z > _b5[5]) {
            dist[_s] = Infinity;
            continue;
          }
          dist[_s] = massDistance(solids[_s], x, y, z);
          dmin = Math.min(dmin, dist[_s]);
        }
      } catch (err) {
        _iterator11.e(err);
      } finally {
        _iterator11.f();
      }
      used.length = 0;
      var tagTotal = 0;
      for (var s = 0; s < solids.length; s++) {
        if (dist[s] === Infinity) continue;
        var m = solids[s];
        var w = Math.exp(-(dist[s] - dmin) / ((_d2 = m.soft) != null ? _d2 : soft)) * ((_e = m.influence) != null ? _e : 1);
        if (w < 25e-4) continue;
        if (boneW[m.bone] === 0) used.push(m.bone);
        boneW[m.bone] += w;
        if (tagCount) {
          for (var _t3 = 0; _t3 < tagCount; _t3++) if (m.tags & 1 << _t3) tagWeights[_i39 * tagCount + _t3] += w;
          tagTotal += w;
        }
      }
      if (tagCount && tagTotal > 0) for (var _t4 = 0; _t4 < tagCount; _t4++) tagWeights[_i39 * tagCount + _t4] /= tagTotal;
      used.sort(function (a, b) {
        return boneW[b] - boneW[a];
      });
      var total = 0;
      for (var _n = 0; _n < Math.min(4, used.length); _n++) total += boneW[used[_n]];
      for (var _n2 = 0; _n2 < Math.min(4, used.length); _n2++) {
        skinIndex[_i39 * 4 + _n2] = used[_n2];
        skinWeight[_i39 * 4 + _n2] = boneW[used[_n2]] / total;
      }
      if (!used.length) skinWeight[_i39 * 4] = 1;
      var _iterator12 = _createForOfIteratorHelper(used),
        _step12;
      try {
        for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
          var u = _step12.value;
          boneW[u] = 0;
        }
      } catch (err) {
        _iterator12.e(err);
      } finally {
        _iterator12.f();
      }
    }
    if (opts.weightSmooth) diffuseWeights(neighbours, skinIndex, skinWeight, opts.weightSmooth);
    var indices = new Uint32Array(idx);
    for (var _t5 = 0; _t5 < indices.length; _t5 += 6) {
      var _a7 = indices[_t5],
        _b6 = indices[_t5 + 1],
        _c5 = indices[_t5 + 2],
        d = indices[_t5 + 5];
      var d1 = dist2(positions, _a7, _c5),
        d2 = dist2(positions, _b6, d);
      if (d2 < d1) {
        indices[_t5] = _a7;
        indices[_t5 + 1] = _b6;
        indices[_t5 + 2] = d;
        indices[_t5 + 3] = _b6;
        indices[_t5 + 4] = _c5;
        indices[_t5 + 5] = d;
      }
    }
    return {
      positions: positions,
      normals: normals,
      indices: indices,
      skinIndex: skinIndex,
      skinWeight: skinWeight,
      tagWeights: tagWeights,
      tagCount: tagCount
    };
  }
  function diffuseWeights(neighbours, skinIndex, skinWeight, iterations) {
    var count = neighbours.length;
    var maxBone = 0;
    for (var i = 0; i < count * 4; i++) maxBone = Math.max(maxBone, skinIndex[i]);
    var B = maxBone + 1;
    var dense = new Float32Array(count * B);
    for (var _i40 = 0; _i40 < count; _i40++) for (var n = 0; n < 4; n++) dense[_i40 * B + skinIndex[_i40 * 4 + n]] += skinWeight[_i40 * 4 + n];
    var next = new Float32Array(count * B);
    for (var it = 0; it < iterations; it++) {
      for (var _i41 = 0; _i41 < count; _i41++) {
        var nb = neighbours[_i41],
          o = _i41 * B;
        if (!nb.length) {
          for (var b = 0; b < B; b++) next[o + b] = dense[o + b];
          continue;
        }
        var inv = 0.5 / nb.length;
        for (var _b8 = 0; _b8 < B; _b8++) next[o + _b8] = dense[o + _b8] * 0.5;
        var _iterator13 = _createForOfIteratorHelper(nb),
          _step13;
        try {
          for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
            var _n3 = _step13.value;
            var q = _n3 * B;
            for (var _b9 = 0; _b9 < B; _b9++) next[o + _b9] += dense[q + _b9] * inv;
          }
        } catch (err) {
          _iterator13.e(err);
        } finally {
          _iterator13.f();
        }
      }
      var t = dense;
      dense = next;
      next = t;
    }
    for (var _i42 = 0; _i42 < count; _i42++) {
      var _o = _i42 * B;
      var top2 = [-1, -1, -1, -1];
      for (var _b0 = 0; _b0 < B; _b0++) {
        var w = dense[_o + _b0];
        if (w <= 0) continue;
        for (var _n4 = 0; _n4 < 4; _n4++) {
          if (top2[_n4] < 0 || w > dense[_o + top2[_n4]]) {
            top2.splice(_n4, 0, _b0);
            top2.length = 4;
            break;
          }
        }
      }
      var total = 0;
      for (var _i43 = 0, _top = top2; _i43 < _top.length; _i43++) {
        var _b1 = _top[_i43];
        if (_b1 >= 0) total += dense[_o + _b1];
      }
      for (var _n5 = 0; _n5 < 4; _n5++) {
        skinIndex[_i42 * 4 + _n5] = top2[_n5] >= 0 ? top2[_n5] : 0;
        skinWeight[_i42 * 4 + _n5] = top2[_n5] >= 0 && total > 0 ? dense[_o + top2[_n5]] / total : 0;
      }
      if (total <= 0) skinWeight[_i42 * 4] = 1;
    }
  }
  var clampI = function clampI(v, n) {
    return v < 0 ? 0 : v >= n ? n - 1 : v;
  };
  var dist2 = function dist2(p, a, b) {
    return Math.pow(p[a * 3] - p[b * 3], 2) + Math.pow(p[a * 3 + 1] - p[b * 3 + 1], 2) + Math.pow(p[a * 3 + 2] - p[b * 3 + 2], 2);
  };
  var FINGERS = [{
    k: "i",
    y: -0.078,
    z: 0.0305,
    len: 0.079,
    r: 82e-4,
    curl: [0.1, 0.2, 0.13]
  }, {
    k: "m",
    y: -0.081,
    z: 0.0105,
    len: 0.088,
    r: 85e-4,
    curl: [0.13, 0.25, 0.16]
  }, {
    k: "r",
    y: -0.079,
    z: -98e-4,
    len: 0.083,
    r: 79e-4,
    curl: [0.17, 0.3, 0.18]
  }, {
    k: "p",
    y: -0.074,
    z: -0.0292,
    len: 0.067,
    r: 68e-4,
    curl: [0.22, 0.34, 0.2]
  }];
  var FINGER_SEGS = [0.45, 0.31, 0.24];
  function fingerJoints(i, s) {
    var f = FINGERS[i];
    var p = new THREE6.Vector3(0, f.y, f.z);
    var out = [p.clone()];
    var a = 0;
    for (var j = 0; j < 3; j++) {
      a += f.curl[j];
      p = p.clone().add(new THREE6.Vector3(-s * Math.sin(a), -Math.cos(a), (f.z - 4e-3) * 1.1).multiplyScalar(f.len * FINGER_SEGS[j]));
      out.push(p);
    }
    return out;
  }
  function thumbJoints(s) {
    return [new THREE6.Vector3(-s * 4e-3, -8e-3, 0.017), new THREE6.Vector3(-s * 0.01, -0.052, 0.041), new THREE6.Vector3(-s * 0.014, -0.078, 0.047), new THREE6.Vector3(-s * 0.018, -0.103, 0.044)];
  }
  var HAND_BONES = {
    el: 0,
    wr: 1,
    finger: [2, 4, 6, 8],
    finger2: [3, 5, 7, 9],
    th: 10,
    th2: 11
  };
  var v3 = function v3(p) {
    return [p.x, p.y, p.z];
  };
  function masses() {
    var B = HAND_BONES;
    var out = [ellipsoid2([0, 0, 0], [0.0218, 0.075, 0.0288], B.wr, 0), ellipsoid2([0, -0.046, 1e-3], [0.0142, 0.05, 0.0418], B.wr, 0, 0.012), ellipsoid2([1e-3, -0.075, 1e-3], [0.0124, 0.015, 0.0442], B.wr, 0, 0.01), ellipsoid2([-5e-3, -0.031, 0.022], [98e-4, 0.024, 0.0128], B.wr, 0, 0.011), ellipsoid2([-52e-4, -0.05, -0.03], [95e-4, 0.03, 0.011], B.wr, 0, 0.01)];
    FINGERS.forEach(function (f, i) {
      var _fingerJoints = fingerJoints(i, 1),
        _fingerJoints2 = _slicedToArray(_fingerJoints, 4),
        k = _fingerJoints2[0],
        j1 = _fingerJoints2[1],
        j2 = _fingerJoints2[2],
        tip = _fingerJoints2[3];
      var start = k.clone().add(new THREE6.Vector3(0, 0.01, 0));
      var r = f.r;
      var end = tip.clone().addScaledVector(tip.clone().sub(j2).normalize(), -r * 0.66);
      out.push(capsule(v3(start), v3(j1), r * 1.02, r * 0.93, B.finger[i], 0, 55e-4));
      out.push(capsule(v3(j1), v3(j2), r * 0.93, r * 0.84, B.finger2[i], 0, 16e-4));
      out.push(capsule(v3(j2), v3(end), r * 0.82, r * 0.68, B.finger2[i], 0, 16e-4));
    });
    var _thumbJoints = thumbJoints(1),
      _thumbJoints2 = _slicedToArray(_thumbJoints, 4),
      t0 = _thumbJoints2[0],
      t1 = _thumbJoints2[1],
      t2 = _thumbJoints2[2],
      t3 = _thumbJoints2[3];
    var tEnd = t3.clone().addScaledVector(t3.clone().sub(t2).normalize(), -78e-4 * 0.6);
    out.push(capsule(v3(t0), v3(t1), 0.0112, 98e-4, B.th, 0, 9e-3));
    out.push(capsule(v3(t1), v3(t2), 98e-4, 9e-3, B.th2, 0, 2e-3));
    out.push(capsule(v3(t2), v3(tEnd), 89e-4, 78e-4, B.th2, 0, 2e-3));
    return out;
  }
  var cached2 = null;
  var HIDDEN_ABOVE = 0.042;
  var TARGET_VERTICES = 2300;
  function handSculpt() {
    var _a, _b;
    if (cached2) return cached2;
    var full = sculpt(masses(), 27e-4, 0, {
      smooth: 2,
      normalSmooth: 2,
      weightSoft: 4e-3,
      weightSmooth: 2
    });
    var P = full.positions;
    var keep = [];
    for (var t = 0; t < full.indices.length; t += 3) {
      var a = full.indices[t],
        b = full.indices[t + 1],
        c = full.indices[t + 2];
      if (P[a * 3 + 1] > HIDDEN_ABOVE && P[b * 3 + 1] > HIDDEN_ABOVE && P[c * 3 + 1] > HIDDEN_ABOVE) continue;
      keep.push(a, b, c);
    }
    var g3 = new THREE6.BufferGeometry();
    g3.setAttribute("position", new THREE6.BufferAttribute(full.positions, 3));
    g3.setAttribute("normal", new THREE6.BufferAttribute(full.normals, 3));
    g3.setIndex(keep);
    var used = new Set(keep).size;
    var lite = new SimplifyModifier().modify(g3, Math.max(0, used - TARGET_VERTICES));
    g3.dispose();
    if (!lite.getAttribute("normal")) lite.computeVertexNormals();
    var pos = lite.getAttribute("position").array;
    var nrm = lite.getAttribute("normal").array;
    var n = pos.length / 3;
    var cell = 6e-3;
    var key = function key(x, y, z) {
      return "".concat(Math.floor(x / cell), ",").concat(Math.floor(y / cell), ",").concat(Math.floor(z / cell));
    };
    var grid2 = new Map();
    for (var i = 0; i < P.length / 3; i++) {
      var k = key(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]);
      ((_a = grid2.get(k)) != null ? _a : grid2.set(k, []).get(k)).push(i);
    }
    var skinIndex = new Uint16Array(n * 4),
      skinWeight = new Float32Array(n * 4);
    var N = full.normals;
    for (var v = 0; v < n; v++) {
      var x = pos[v * 3],
        y = pos[v * 3 + 1],
        z = pos[v * 3 + 2];
      var best = -1,
        bestD = Infinity;
      var cx = Math.floor(x / cell),
        cy = Math.floor(y / cell),
        cz = Math.floor(z / cell);
      for (var dx = -1; dx <= 1; dx++) for (var dy = -1; dy <= 1; dy++) for (var dz = -1; dz <= 1; dz++) {
        var _iterator14 = _createForOfIteratorHelper((_b = grid2.get("".concat(cx + dx, ",").concat(cy + dy, ",").concat(cz + dz))) != null ? _b : []),
          _step14;
        try {
          for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
            var _i44 = _step14.value;
            if (N[_i44 * 3] * nrm[v * 3] + N[_i44 * 3 + 1] * nrm[v * 3 + 1] + N[_i44 * 3 + 2] * nrm[v * 3 + 2] < 0.2) continue;
            var d = Math.pow(P[_i44 * 3] - x, 2) + Math.pow(P[_i44 * 3 + 1] - y, 2) + Math.pow(P[_i44 * 3 + 2] - z, 2);
            if (d < bestD) {
              bestD = d;
              best = _i44;
            }
          }
        } catch (err) {
          _iterator14.e(err);
        } finally {
          _iterator14.f();
        }
      }
      if (best < 0) best = 0;
      for (var _k0 = 0; _k0 < 4; _k0++) {
        skinIndex[v * 4 + _k0] = full.skinIndex[best * 4 + _k0];
        skinWeight[v * 4 + _k0] = full.skinWeight[best * 4 + _k0];
      }
    }
    var index = lite.getIndex();
    cached2 = {
      positions: pos,
      normals: nrm,
      indices: index ? Uint32Array.from(index.array) : Uint32Array.from({
        length: n
      }, function (_, i) {
        return i;
      }),
      skinIndex: skinIndex,
      skinWeight: skinWeight,
      tagWeights: new Float32Array(0),
      tagCount: 0
    };
    lite.dispose();
    return cached2;
  }
  function headShape(look, stage) {
    var child = stage === "child" ? 1 : stage === "teen" ? 0.4 : 0;
    return {
      jaw: look.jaw * (1 - child * 0.5),
      nose: look.nose,
      female: look.sex === "female",
      child: child,
      width: look.faceWidth,
      length: look.faceLength,
      cheeks: look.cheekbones,
      age: stage === "elder" ? 1 : 0,
      lips: look.lipFullness,
      eyeShape: look.eyeShape,
      brow: look.browShape,
      jawAngle: look.jawAngle,
      chin: look.chin,
      chinWidth: look.chinWidth,
      noseWidth: look.noseWidth,
      noseBridge: look.noseBridge,
      noseTip: look.noseTip,
      cheekFullness: look.cheekFullness
    };
  }
  function faceLayout(look, s) {
    var child = s.child;
    var eyeR = 0.0121 + look.eyeSize * 48e-4 + child * 22e-4;
    var eyeY = 0.118 - child * 6e-3;
    var noseProj = 0.55 + look.nose * 0.9 - child * 0.12;
    var noseTipY = eyeY - (0.033 + look.nose * 0.011 - child * 6e-3) + (look.noseTip - 0.5) * 4e-3;
    var noseBaseY = noseTipY - (0.0105 + look.nose * 3e-3 - child * 2e-3) - (look.noseTip - 0.5) * 2e-3;
    var mouthY = Math.min(noseBaseY - 0.012, 0.062 - look.faceLength * 0.02 - child * 4e-3 - (look.mouthHeight - 0.5) * 8e-3);
    var fem = s.female ? 1 : 0;
    var up = lerp(0.65, 1.4, look.upperLip),
      lo = lerp(1.12, 0.92, look.upperLip);
    var lipUp = (34e-4 + look.lipFullness * 46e-4 + fem * 6e-4) * (1 - child * 0.15) * (1 - s.age * 0.25) * up;
    var lipLo = (5e-3 + look.lipFullness * 52e-4 + fem * 6e-4) * (1 - child * 0.15) * (1 - s.age * 0.2) * lo;
    return {
      eyeX: 0.0262 + look.eyeSpacing * 85e-4 + look.faceWidth * 5e-3 + child * 1e-3,
      eyeY: eyeY,
      eyeZ: 0,
      eyeR: eyeR,
      mouthY: mouthY,
      mouthZ: 0,
      mouthW: 0.015 + look.mouthWidth * 0.017 - child * 2e-3,
      noseTipY: noseTipY,
      noseBaseY: noseBaseY,
      alaX: (98e-4 + noseProj * 22e-4 + look.faceWidth * 14e-4) * (1 - child * 0.12) * lerp(0.8, 1.25, look.noseWidth),
      noseProj: noseProj,
      lipUp: lipUp,
      lipLo: lipLo,
      chinY: mouthY - lipLo - 0.016 - look.faceLength * 4e-3 - (look.chin - 0.5) * 4e-3,
      browY: eyeY + 0.03
    };
  }
  var MID = {
    eyeSize: 0.5,
    eyeSpacing: 0.5,
    faceWidth: 0.5,
    faceLength: 0.5,
    mouthWidth: 0.5,
    lipFullness: 0.5,
    nose: 0.5,
    upperLip: 0.5,
    mouthHeight: 0.5,
    noseWidth: 0.5,
    noseTip: 0.5,
    chin: 0.5
  };
  var MID_SHAPE = {
    jaw: 0.5,
    nose: 0.5,
    female: true,
    child: 0,
    width: 0.5,
    length: 0.5,
    cheeks: 0.5,
    age: 0,
    lips: 0.5,
    eyeShape: 0.5,
    brow: 0.5,
    jawAngle: 0.5,
    chin: 0.5,
    chinWidth: 0.5,
    noseWidth: 0.5,
    noseBridge: 0.5,
    noseTip: 0.5,
    cheekFullness: 0.5
  };
  var CANON = faceLayout(MID, MID_SHAPE);
  function g(dx, dy, sx, sy) {
    return Math.exp(-(Math.pow(dx / sx, 2) + Math.pow(dy / sy, 2)));
  }
  function smax2(a, b, k) {
    var h = clamp012(0.5 + 0.5 * (b - a) / k);
    return lerp(a, b, h) + k * h * (1 - h);
  }
  var Linear = function () {
    function Linear(xs, ys) {
      _classCallCheck(this, Linear);
      __publicField(this, "xs");
      __publicField(this, "ys");
      this.xs = xs;
      this.ys = ys;
    }
    return _createClass(Linear, [{
      key: "at",
      value: function at(x) {
        var xs = this.xs,
          ys = this.ys;
        if (x <= xs[0]) return ys[0] + (x - xs[0]);
        var n = xs.length;
        if (x >= xs[n - 1]) return ys[n - 1] + (x - xs[n - 1]);
        var i = 0;
        while (i < n - 2 && x > xs[i + 1]) i++;
        return lerp(ys[i], ys[i + 1], (x - xs[i]) / (xs[i + 1] - xs[i]));
      }
    }]);
  }();
  var EYE_IN = -1.06;
  var EYE_OUT = 1.1;
  function lidsFor(s, f) {
    var mid = (EYE_IN + EYE_OUT) / 2;
    var half = (EYE_OUT - EYE_IN) / 2;
    var tilt = -0.025 + s.eyeShape * 0.1;
    var openU = (0.41 + s.eyeShape * 0.1 + s.child * 0.05) * (1 - s.age * 0.14);
    var openL = 0.25 + s.child * 0.05 - s.eyeShape * 0.04;
    var shape = function shape(a, skew, pow) {
      var A = (a - mid) / half;
      if (Math.abs(A) >= 1) return 0;
      return Math.pow(1 - A * A, pow) * (1 + skew * A);
    };
    return {
      rho: f.eyeR + 13e-4 + s.age * 3e-4,
      up: function up(a) {
        return tilt * (a - mid) + openU * shape(a, -0.16, 0.62);
      },
      lo: function lo(a) {
        return tilt * (a - mid) - openL * shape(a, 0.22, 0.85);
      },
      crease: (58e-4 + s.eyeShape * 12e-4 - s.child * 12e-4) * (1 - s.age * 0.3)
    };
  }
  function eyeParam(ax, y, f, L) {
    var dx = ax - f.eyeX;
    var dy = y - f.eyeY;
    var R = L.rho;
    var r = Math.hypot(dx, dy);
    if (r >= R * 0.995) return null;
    var a = Math.asin(dx / R);
    var ca = Math.cos(a);
    var e = Math.asin(Math.max(-1, Math.min(1, dy / (R * ca))));
    var u = L.up(a);
    var l = L.lo(a);
    var dUp = R * (e - u);
    var dLo = R * (l - e);
    var dCorner = R * (a > 0 ? a - EYE_OUT : EYE_IN - a);
    var d = smax2(Math.max(dUp, dLo), dCorner, 12e-4);
    return {
      a: a,
      e: e,
      r: r,
      d: d,
      dUp: dUp,
      dLo: dLo,
      dCorner: dCorner
    };
  }
  function lidBlend(p, L) {
    var upper = p.e > (L.up(p.a) + L.lo(p.a)) / 2;
    var w = upper ? smoothstep(L.crease + 62e-4, L.crease + 4e-4, p.dUp) : smoothstep(94e-4, 34e-4, p.dLo);
    return w * smoothstep(48e-4, 4e-4, p.dCorner) * smoothstep(L.rho * 0.99, L.rho * 0.86, p.r);
  }
  function lidWeight(ax, y, f, L) {
    var p = eyeParam(ax, y, f, L);
    if (!p) return 0;
    var u = L.up(p.a);
    var l = L.lo(p.a);
    if (p.e <= (u + l) / 2) return 0;
    var need = clamp012((u - l + 0.07) / 0.98);
    return need * smoothstep(L.crease + 28e-4, L.crease - 12e-4, p.dUp) * smoothstep(32e-4, -6e-4, p.dCorner) * smoothstep(L.rho * 0.99, L.rho * 0.9, p.r);
  }
  function eyeZone(ax, y, z, s, f, L) {
    var p = eyeParam(ax, y, f, L);
    if (!p) return z;
    var w = lidBlend(p, L);
    var upper = smoothstep(-0.03, 0.03, p.e - (L.up(p.a) + L.lo(p.a)) / 2);
    var rho = L.rho + (upper - 0.5) * 5e-4;
    var dx = ax - f.eyeX;
    var dy = y - f.eyeY;
    var zl = f.eyeZ + Math.sqrt(Math.max(0, rho * rho - dx * dx - dy * dy));
    var tarsal = Math.max(0, Math.sin(Math.PI * clamp012(p.dUp / L.crease)));
    zl += upper * (35e-5 * tarsal - (55e-5 + s.age * 4e-4) * Math.exp(-Math.pow((p.dUp - L.crease) / 9e-4, 2)));
    zl += (1 - upper) * (1e-4 * Math.exp(-Math.pow((p.dLo - 16e-4) / 12e-4, 2)) - (25e-5 + s.age * 6e-4) * Math.exp(-Math.pow((p.dLo - 62e-4) / 18e-4, 2)));
    var out = lerp(z, zl, w);
    var duct = Math.exp(-Math.pow((p.a - (EYE_IN + 0.1)) / 0.1, 2));
    out -= 55e-4 * smoothstep(28e-5, -14e-4, p.d) * (1 - 0.82 * duct) * w;
    return out;
  }
  function nose(x, y, s, f) {
    var ax = Math.abs(x);
    var ns = f.noseProj;
    var yN = f.eyeY + 3e-3;
    var yT = f.noseTipY;
    var yS = f.noseBaseY;
    if (y > yN + 0.03 || y < yS - 0.01 || ax > 0.03) return 0;
    var hT = (94e-4 + ns * 64e-4) * (1 - s.child * 0.2);
    var wide = lerp(0.82, 1.25, s.noseWidth);
    var t = clamp012((yN - y) / (yN - yT));
    var hump = (14e-4 * Math.max(0, s.nose - 0.45) + 18e-4 * Math.max(0, s.noseBridge - 0.5)) * Math.exp(-Math.pow((t - 0.45) / 0.18, 2)) * (1 - s.child);
    var hD = lerp((28e-4 - s.child * 12e-4) * lerp(0.45, 1.6, s.noseBridge), hT * 0.92, Math.pow(t, 0.8)) + hump;
    var wD = lerp(44e-4, 62e-4, t) * (0.88 + 0.22 * ns) * lerp(0.9, 1.15, s.noseWidth);
    var above = y > yN ? Math.exp(-Math.pow((y - yN) / 85e-4, 2)) : 1;
    var below = y < yT + 3e-3 ? Math.exp(-Math.pow((yT + 3e-3 - y) / 45e-4, 2)) : 1;
    var dors = hD * Math.exp(-Math.pow(x / wD, 2)) * above * below;
    var wT = (58e-4 + 14e-4 * ns) * wide;
    var rT = Math.pow(x / wT, 2) + Math.pow((y - (yT + 4e-4)) / 84e-4, 2);
    var tip = hT * 0.94 * Math.exp(-Math.pow(rT, 1.45));
    var tip2 = hT * 0.8 * g(ax - 23e-4, y - (yT - 4e-4), wT * 0.72, 66e-4);
    var aY = lerp(yT, yS, 0.5);
    var aX = f.alaX * 0.88;
    var ala = hT * 0.36 * g(ax - aX, y - aY, 48e-4, 44e-4);
    var fill = hT * (0.7 + s.child * 0.12) * g(x, y - lerp(yT, yS, 0.45), f.alaX * 0.84, 64e-4);
    var n = Math.pow(Math.pow(dors, 3) + Math.pow(tip, 3) + Math.pow(tip2, 3) + Math.pow(ala, 3) + Math.pow(fill, 3), 1 / 3);
    var ex = (ax - aX) / 55e-4;
    var ey = (y - aY) / 5e-3;
    var rr = Math.hypot(ex, ey);
    n -= 8e-4 * Math.exp(-Math.pow((rr - 1.12) / 0.24, 2)) * smoothstep(-0.55, 0.35, ex * 0.75 + ey * 0.66);
    n += 14e-4 * g(x, y - (yS + 4e-3), 22e-4, 35e-4);
    n -= 16e-4 * (1 - s.child * 0.45) * g(ax - f.alaX * 0.5, y - (yT - 68e-4 - s.child * 16e-4), 22e-4, 13e-4);
    return n;
  }
  function upperBorder(u) {
    var au = Math.abs(u);
    if (au >= 1) return 0;
    var base = Math.pow(1 - Math.pow(au, 2.2), 0.55);
    return base * (1 - 0.17 * Math.exp(-Math.pow(au / 0.085, 2))) + 0.07 * Math.exp(-Math.pow((au - 0.22) / 0.075, 2)) * base;
  }
  function lowerBorder(u) {
    var au = Math.abs(u);
    if (au >= 1) return 0;
    return Math.pow(1 - au * au, 0.62) * (1 + 0.05 * Math.exp(-Math.pow(au / 0.3, 2)));
  }
  function lipRoll(t) {
    if (t <= 0 || t >= 1) return 0;
    return Math.pow(Math.sin(Math.PI * Math.pow(t, 0.85)), 1.35);
  }
  function lips(x, y, s, f) {
    var mW = f.mouthW;
    var dy = y - f.mouthY;
    if (Math.abs(x) > mW * 1.9 || dy > 0.03 || dy < -0.03) return 0;
    var u = x / mW;
    var au = Math.abs(u);
    var taper = Math.max(0, 1 - au * au);
    var dz = 0;
    dz += 26e-4 * g(x, dy + 8e-4, mW * 0.95, 0.011);
    var top2 = f.lipUp * upperBorder(u);
    var bot = f.lipLo * lowerBorder(u);
    var fullness = 0.75 + s.lips * 0.6;
    if (dy > 0 && top2 > 1e-5) dz += 24e-4 * fullness * Math.pow(taper, 0.55) * lipRoll(dy / top2) * (1 + 0.3 * Math.exp(-Math.pow(au / 0.25, 2)));
    if (dy < 0 && bot > 1e-5) dz += 3e-3 * fullness * Math.pow(taper, 0.45) * lipRoll(-dy / bot);
    dz += 28e-5 * Math.exp(-Math.pow((dy - top2) / 6e-4, 2)) * Math.pow(taper, 0.4);
    dz -= 34e-4 * smoothstep(1.06, 0.62, au) * Math.exp(-Math.pow(dy / 9e-4, 2));
    dz -= 11e-4 * g(au - 1.02, dy / mW, 0.09, 0.08);
    dz += 7e-4 * g(Math.abs(x) - (mW + 68e-4), dy + 1e-3, 4e-3, 65e-4);
    var yTop = f.mouthY + f.lipUp * 0.9;
    var span = Math.max(4e-3, f.noseBaseY - yTop);
    var tp = clamp012((y - yTop) / span);
    var win = smoothstep(yTop - 12e-4, yTop + 18e-4, y) * smoothstep(f.noseBaseY + 16e-4, f.noseBaseY - 22e-4, y);
    var colX = lerp(0.22 * mW, 27e-4, tp);
    dz += win * (8e-4 * Math.exp(-Math.pow((Math.abs(x) - colX) / 15e-4, 2)) - 5e-4 * Math.exp(-Math.pow(x / 17e-4, 2)));
    dz -= (16e-4 + s.age * 6e-4 + Math.max(0, s.chin - 0.5) * 1e-3) * g(x, y - (f.mouthY - f.lipLo - 36e-4), mW * 0.85, 28e-4);
    return dz;
  }
  function relief(x, y, s, f) {
    var ax = Math.abs(x);
    var grown = 1 - s.child;
    var dz = 0;
    dz += (18e-4 + (s.female ? 0 : 18e-4)) * grown * g(ax - f.eyeX * 0.92, y - (f.eyeY + 0.029), 0.024, 85e-4);
    dz += 14e-4 * g(x, y - (f.eyeY + 0.022), 0.013, 0.011);
    dz -= 48e-4 * g(ax - f.eyeX * 1.02, y - (f.eyeY + 1e-3), 0.021, 0.0155);
    dz += (12e-4 + s.cheeks * 78e-4) * g(ax - (0.045 + s.width * 0.014), y - (f.eyeY - 0.027), 0.019, 0.0145);
    dz += (24e-4 + s.child * 45e-4) * lerp(0.35, 2.1, s.cheekFullness) * g(ax - 0.037, y - (f.eyeY - 0.044), 0.017, 0.016);
    dz -= grown * (6e-4 + s.cheeks * 18e-4 + s.age * 1e-3) * lerp(1.8, 0.2, s.cheekFullness) * g(ax - 0.05, y - (f.mouthY + 8e-3), 0.013, 0.014);
    dz += 62e-4 * g(x, y - (f.mouthY + 5e-3), 0.032, 0.024);
    var chinK = lerp(0.35, 1.9, s.chin) * (1 - s.child * 0.35);
    var chinW = (0.0125 + s.jaw * 7e-3) * lerp(0.7, 1.45, s.chinWidth);
    dz += (42e-4 + s.jaw * 5e-3) * chinK * g(x, y - f.chinY, chinW, 0.0115);
    dz += 11e-4 * chinK * smoothstep(0.45, 1, s.chinWidth) * g(ax - chinW * 0.75, y - (f.chinY - 3e-3), chinW * 0.45, 8e-3);
    {
      var ax0 = f.alaX + 4e-3;
      var ay0 = f.noseBaseY + 4e-3;
      var ax1 = f.mouthW + 65e-4;
      var ay1 = f.mouthY - 7e-3;
      var vx = ax1 - ax0;
      var vy = ay1 - ay0;
      var t = clamp012(((ax - ax0) * vx + (y - ay0) * vy) / (vx * vx + vy * vy));
      var dist = Math.hypot(ax - (ax0 + vx * t), y - (ay0 + vy * t));
      var along = Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.05));
      dz -= (5e-4 + s.age * 14e-4) * grown * Math.exp(-Math.pow(dist / 22e-4, 2)) * along;
      var side = (ax - (ax0 + vx * t)) * 0.8 - (y - (ay0 + vy * t)) * 0.6;
      dz += (6e-4 + s.age * 6e-4) * grown * Math.exp(-Math.pow((dist - 4e-3) / 3e-3, 2)) * along * smoothstep(0, 2e-3, side);
    }
    dz += nose(x, y, s, f);
    dz += lips(x, y, s, f);
    return dz;
  }
  function faceSurface(x, y, zSkull, s, f, L) {
    if (zSkull <= 0) return zSkull;
    var z = zSkull + relief(x, y, s, f) * smoothstep(0, 0.035, zSkull);
    return eyeZone(Math.abs(x), y, z, s, f, L);
  }
  var FaceWarp = function () {
    function FaceWarp(f) {
      _classCallCheck(this, FaceWarp);
      __publicField(this, "yMap");
      __publicField(this, "kMap");
      var c = CANON;
      var keys = [[c.chinY - 0.03, f.chinY - 0.03], [c.chinY, f.chinY], [c.mouthY - c.lipLo - 36e-4, f.mouthY - f.lipLo - 36e-4], [c.mouthY - c.lipLo, f.mouthY - f.lipLo], [c.mouthY - 16e-4, f.mouthY - 7e-4], [c.mouthY + 16e-4, f.mouthY + 7e-4], [c.mouthY + c.lipUp, f.mouthY + f.lipUp], [c.noseBaseY, f.noseBaseY], [c.noseTipY, f.noseTipY], [c.eyeY - c.eyeR, f.eyeY - f.eyeR], [c.eyeY, f.eyeY], [c.eyeY + c.eyeR, f.eyeY + f.eyeR], [c.browY, f.browY], [0.215, 0.215]];
      this.yMap = new Linear(keys.map(function (k) {
        return k[0];
      }), keys.map(function (k) {
        return k[1];
      }));
      var eye = f.eyeX / c.eyeX;
      var mouth = f.mouthW / c.mouthW;
      var ala = f.alaX / c.alaX;
      var kk = [[c.chinY - 0.03, 1], [c.chinY, lerp(1, mouth, 0.4)], [c.mouthY - c.lipLo - 36e-4, mouth], [c.mouthY + c.lipUp + 2e-3, mouth], [c.noseBaseY, ala], [c.noseTipY, lerp(ala, eye, 0.3)], [c.eyeY - c.eyeR * 1.4, eye], [c.eyeY + c.eyeR * 1.3, eye], [c.browY + 0.01, lerp(eye, 1, 0.5)], [0.215, 1]];
      this.kMap = new Linear(kk.map(function (k) {
        return k[0];
      }), kk.map(function (k) {
        return Math.min(1.42, k[1]);
      }));
    }
    return _createClass(FaceWarp, [{
      key: "y",
      value: function y(yc) {
        return this.yMap.at(yc);
      }
    }, {
      key: "theta",
      value: function theta(tc, yc) {
        var k = this.kMap.at(Math.max(CANON.chinY - 0.03, Math.min(0.215, yc)));
        return tc * lerp(k, 1, smoothstep(0.75, 1.3, Math.abs(tc)));
      }
    }]);
  }();
  function faceU(tc) {
    var a = Math.abs(tc);
    var u = a <= 1 ? a * 0.32 : 0.32 + (a - 1) / (Math.PI - 1) * 0.18;
    return 0.5 + Math.sign(tc) * u;
  }
  function faceV(yc) {
    return (yc + 0.03) / 0.3;
  }
  function faceTheta(u) {
    var a = Math.abs(u - 0.5);
    var t = a <= 0.32 ? a / 0.32 : 1 + (a - 0.32) / 0.18 * (Math.PI - 1);
    return Math.sign(u - 0.5) * t;
  }
  function faceY(v) {
    return v * 0.3 - 0.03;
  }
  var FACE_ROW_LOW = CANON.chinY - 0.022;
  var FACE_ROW_HIGH = 0.215;
  var canonRows = null;
  function faceRows() {
    if (canonRows) return canonRows;
    var c = CANON;
    var band = function band(v, lo, hi, ramp) {
      return smoothstep(lo - ramp, lo, v) * smoothstep(hi + ramp, hi, v);
    };
    var rowStep = function rowStep(y2) {
      var st = 36e-4;
      var fine = function fine(step, lo, hi, ramp) {
        st = Math.min(st, lerp(st, step, band(y2, lo, hi, ramp)));
      };
      fine(22e-4, c.eyeY + 0.014, c.browY + 0.012, 6e-3);
      fine(105e-5, c.eyeY - 0.0125, c.eyeY + 0.0145, 4e-3);
      fine(13e-4, c.noseBaseY - 2e-3, c.noseTipY + 5e-3, 3e-3);
      fine(1e-3, c.mouthY - c.lipLo - 4e-3, c.mouthY + c.lipUp + 2e-3, 3e-3);
      fine(65e-5, c.mouthY - 22e-4, c.mouthY + 22e-4, 15e-4);
      fine(26e-4, c.chinY - 0.012, c.mouthY, 4e-3);
      return st;
    };
    var eyeTh = Math.atan2(c.eyeX, 0.09);
    var eyeHalf = Math.atan2(c.eyeR * 1.75, 0.09);
    var colStep = function colStep(t, y2) {
      var a = Math.abs(t);
      var st = a < 0.85 ? lerp(0.042, 0.075, smoothstep(0.5, 0.85, a)) : a < 1.6 ? 0.14 : 0.34;
      var fine = function fine(step, w) {
        st = Math.min(st, lerp(st, step, w));
      };
      fine(0.0118, band(y2, c.eyeY - 0.0125, c.eyeY + 0.016, 6e-3) * band(a, eyeTh - eyeHalf, eyeTh + eyeHalf, 0.06));
      fine(0.0105, band(y2, c.noseBaseY - 3e-3, c.noseTipY + 8e-3, 4e-3) * band(a, 0, Math.atan2(c.alaX + 8e-3, 0.11), 0.05));
      fine(0.016, band(y2, c.noseTipY + 6e-3, c.eyeY + 6e-3, 6e-3) * band(a, 0, 0.09, 0.04));
      fine(98e-4, band(y2, c.mouthY - c.lipLo - 5e-3, c.noseBaseY - 1e-3, 3e-3) * band(a, 0, Math.atan2(c.mouthW * 1.25, 0.1), 0.06));
      fine(0.026, band(y2, c.chinY - 0.015, c.browY + 0.015, 0.01) * band(a, 0, 0.62, 0.1));
      return st;
    };
    var rows2 = [];
    var OUTER = 0.75;
    var outer = [];
    for (var t = OUTER;;) {
      var st = lerp(lerp(0.03, 0.075, smoothstep(OUTER, 1.05, t)), 0.3, smoothstep(1.2, 2.4, t));
      if (t + st * 1.5 >= Math.PI) break;
      t += st;
      outer.push(t);
    }
    outer.push(Math.PI);
    var columns = function columns(y2) {
      var half = [0];
      var t = 0;
      for (;;) {
        var _st = colStep(t, y2);
        if (t + _st > OUTER - Math.max(0.022, _st * 0.6)) break;
        t += _st;
        half.push(t);
      }
      half.push.apply(half, [OUTER].concat(outer));
      return [].concat(_toConsumableArray(half.slice(1).reverse().map(function (v) {
        return -v;
      })), half);
    };
    var y = FACE_ROW_HIGH;
    while (y > FACE_ROW_LOW) {
      rows2.push({
        y: y,
        us: columns(y)
      });
      y -= rowStep(y);
    }
    rows2.push({
      y: FACE_ROW_LOW,
      us: columns(FACE_ROW_LOW)
    });
    canonRows = rows2;
    return rows2;
  }
  var BONES = ["body", "pelvis", "spine", "neck", "head", "jaw", "mouthL", "mouthR", "browL", "browR", "lids", "eyeL", "eyeR", "belly", "cloak", "shL", "elL", "shR", "elR", "hipL", "kneeL", "hipR", "kneeR", "skFL", "skKL", "skFR", "skKR", "skBL", "skBR", "hairBack", "hairL", "hairR", "lidsM", "lidsE", "wrL", "fiL", "fi2L", "fmL", "fm2L", "frL", "fr2L", "fpL", "fp2L", "thL", "th2L", "wrR", "fiR", "fi2R", "fmR", "fm2R", "frR", "fr2R", "fpR", "fp2R", "thR", "th2R", "anL", "anR", "elMidL", "elMidR", "kneeMidL", "kneeMidR"];
  var BI = Object.fromEntries(BONES.map(function (n, i) {
    return [n, i];
  }));
  var PELVIS_Y = 0.92;
  var SPINE_Y = 0.98;
  var NECK_Y = 1.51;
  var HEAD_Y = 1.568;
  var SH_Y = 1.44;
  var EL_Y = 1.16;
  var WRIST_Y = 0.915;
  var HIP_Y = 0.88;
  var KNEE_Y = 0.46;
  function measure(look, stage) {
    var w = 0.92 + look.build * 0.2;
    var female = look.sex === "female";
    var mature = stage === "child" ? 0 : stage === "teen" ? 0.6 : 1;
    return {
      w: w,
      female: female,
      shX: (female ? 0.186 : 0.2) * w,
      hipX: 0.085 * w,
      mature: mature
    };
  }
  var LEG = new Profile([[0.06, 0.036], [0.12, 0.04], [0.3, 0.056], [0.4, 0.053], [KNEE_Y, 0.052], [0.62, 0.064], [0.8, 0.074], [PELVIS_Y, 0.08], [PELVIS_Y + 0.05, 0.07]]);
  var ANKLE_Y = 0.072;
  function footWeights(p, side) {
    var a = smoothstep(0.112, 0.062, p.y);
    if (a <= 0) return legWeights(p, side);
    return side === 1 ? [BI.kneeL, 1 - a, BI.anL, a] : [BI.kneeR, 1 - a, BI.anR, a];
  }
  function handBones(m, s) {
    var sc = m.w;
    var L = s === 1 ? "L" : "R";
    var el = s === 1 ? "elL" : "elR";
    var wr = "wr".concat(L);
    var at = function at(v) {
      return [v.x * sc, v.y * sc, v.z * sc];
    };
    var out = _defineProperty({}, wr, {
      parent: el,
      pos: [0, WRIST_Y - EL_Y, 0]
    });
    FINGERS.forEach(function (f, i) {
      var _fingerJoints3 = fingerJoints(i, s),
        _fingerJoints4 = _slicedToArray(_fingerJoints3, 2),
        k = _fingerJoints4[0],
        j1 = _fingerJoints4[1];
      var base = "f".concat(f.k).concat(L);
      out[base] = {
        parent: wr,
        pos: at(k)
      };
      out["f".concat(f.k, "2").concat(L)] = {
        parent: base,
        pos: at(j1.clone().sub(k))
      };
    });
    var _thumbJoints3 = thumbJoints(s),
      _thumbJoints4 = _slicedToArray(_thumbJoints3, 2),
      t0 = _thumbJoints4[0],
      t1 = _thumbJoints4[1];
    out["th".concat(L)] = {
      parent: wr,
      pos: at(t0)
    };
    out["th2".concat(L)] = {
      parent: "th".concat(L),
      pos: at(t1.clone().sub(t0))
    };
    return out;
  }
  function boneLayout(m, face) {
    var h = function h(x, y, z) {
      return [x, y, z];
    };
    return __spreadValues(__spreadValues({
      body: {
        parent: null,
        pos: h(0, 0, 0)
      },
      pelvis: {
        parent: "body",
        pos: h(0, PELVIS_Y, 0)
      },
      spine: {
        parent: "pelvis",
        pos: h(0, SPINE_Y - PELVIS_Y, 0)
      },
      neck: {
        parent: "spine",
        pos: h(0, NECK_Y - SPINE_Y, 0)
      },
      head: {
        parent: "neck",
        pos: h(0, HEAD_Y - NECK_Y, 0)
      },
      jaw: {
        parent: "head",
        pos: h(0, 0.088, 0)
      },
      mouthL: {
        parent: "head",
        pos: h(face.mouthW, face.mouthY, face.mouthZ)
      },
      mouthR: {
        parent: "head",
        pos: h(-face.mouthW, face.mouthY, face.mouthZ)
      },
      browL: {
        parent: "head",
        pos: h(face.eyeX, face.eyeY + 0.034, face.eyeZ + 0.01)
      },
      browR: {
        parent: "head",
        pos: h(-face.eyeX, face.eyeY + 0.034, face.eyeZ + 0.01)
      },
      lids: {
        parent: "head",
        pos: h(0, face.eyeY, face.eyeZ)
      },
      lidsM: {
        parent: "head",
        pos: h(0, face.eyeY, face.eyeZ)
      },
      lidsE: {
        parent: "head",
        pos: h(0, face.eyeY, face.eyeZ)
      },
      eyeL: {
        parent: "head",
        pos: h(face.eyeX, face.eyeY, face.eyeZ)
      },
      eyeR: {
        parent: "head",
        pos: h(-face.eyeX, face.eyeY, face.eyeZ)
      },
      belly: {
        parent: "spine",
        pos: h(0, 0.09, 0.02)
      },
      cloak: {
        parent: "spine",
        pos: h(0, 0.5, -0.08)
      },
      hairBack: {
        parent: "spine",
        pos: h(0, 0.57, -0.16)
      },
      hairL: {
        parent: "spine",
        pos: h(0.12, 0.57, 0)
      },
      hairR: {
        parent: "spine",
        pos: h(-0.12, 0.57, 0)
      },
      shL: {
        parent: "spine",
        pos: h(m.shX, SH_Y - SPINE_Y, 0)
      },
      elL: {
        parent: "shL",
        pos: h(0, EL_Y - SH_Y, 0)
      },
      shR: {
        parent: "spine",
        pos: h(-m.shX, SH_Y - SPINE_Y, 0)
      },
      elR: {
        parent: "shR",
        pos: h(0, EL_Y - SH_Y, 0)
      },
      hipL: {
        parent: "pelvis",
        pos: h(m.hipX, HIP_Y - PELVIS_Y, 0)
      },
      kneeL: {
        parent: "hipL",
        pos: h(0, KNEE_Y - HIP_Y, 0)
      },
      hipR: {
        parent: "pelvis",
        pos: h(-m.hipX, HIP_Y - PELVIS_Y, 0)
      },
      kneeR: {
        parent: "hipR",
        pos: h(0, KNEE_Y - HIP_Y, 0)
      },
      elMidL: {
        parent: "shL",
        pos: h(0, EL_Y - SH_Y, 0)
      },
      elMidR: {
        parent: "shR",
        pos: h(0, EL_Y - SH_Y, 0)
      },
      kneeMidL: {
        parent: "hipL",
        pos: h(0, KNEE_Y - HIP_Y, 0)
      },
      kneeMidR: {
        parent: "hipR",
        pos: h(0, KNEE_Y - HIP_Y, 0)
      },
      skFL: {
        parent: "pelvis",
        pos: h(m.hipX, HIP_Y - PELVIS_Y, 0)
      },
      skKL: {
        parent: "skFL",
        pos: h(0, KNEE_Y - HIP_Y, 0)
      },
      skFR: {
        parent: "pelvis",
        pos: h(-m.hipX, HIP_Y - PELVIS_Y, 0)
      },
      skKR: {
        parent: "skFR",
        pos: h(0, KNEE_Y - HIP_Y, 0)
      },
      skBL: {
        parent: "pelvis",
        pos: h(m.hipX, HIP_Y - PELVIS_Y, 0)
      },
      skBR: {
        parent: "pelvis",
        pos: h(-m.hipX, HIP_Y - PELVIS_Y, 0)
      },
      anL: {
        parent: "kneeL",
        pos: h(0, ANKLE_Y - KNEE_Y, 0)
      },
      anR: {
        parent: "kneeR",
        pos: h(0, ANKLE_Y - KNEE_Y, 0)
      }
    }, handBones(m, 1)), handBones(m, -1));
  }
  function trunkWeights(p, m) {
    var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    var y = p.y;
    var out = [];
    var spine = smoothstep(0.95, 1.08, y);
    var neck = smoothstep(1.52, 1.6, y);
    var rest = 1;
    if (opts.belly !== false && m.female) {
      var bw = Math.exp(-Math.pow((y - 1.07) / 0.13, 2)) * smoothstep(-0.03, 0.09, p.z) * Math.exp(-Math.pow(p.x / 0.15, 2)) * 0.95;
      if (bw > 0.01) {
        out.push(BI.belly, bw);
        rest -= bw;
      }
    }
    if (opts.cloak) {
      var cw = opts.cloak;
      out.push(BI.cloak, cw * rest);
      rest *= 1 - cw;
    }
    if (opts.skirt && y < 0.9) {
      var g3 = smoothstep(0.9, 0.7, y);
      var r = Math.hypot(p.x, p.z) || 1;
      var f = smoothstep(-0.3, 0.35, p.z / r);
      var sL = smoothstep(-0.55, 0.55, p.x / r);
      var k = smoothstep(0.62, 0.42, y);
      out.push(BI.pelvis, rest * (1 - g3));
      var legs = rest * g3;
      out.push(BI.skFL, legs * f * sL * (1 - k), BI.skKL, legs * f * sL * k);
      out.push(BI.skFR, legs * f * (1 - sL) * (1 - k), BI.skKR, legs * f * (1 - sL) * k);
      out.push(BI.skBL, legs * (1 - f) * sL, BI.skBR, legs * (1 - f) * (1 - sL));
      return out;
    }
    out.push(BI.pelvis, rest * (1 - spine), BI.spine, rest * spine * (1 - neck), BI.neck, rest * spine * neck);
    return out;
  }
  function hinge(dy, band) {
    var up = smoothstep(0, band, dy);
    var down = smoothstep(0, band, -dy);
    return [up, 1 - up - down, down];
  }
  function armWeights(p, side) {
    var _hinge = hinge(p.y - EL_Y, 0.065),
      _hinge2 = _slicedToArray(_hinge, 3),
      u = _hinge2[0],
      mid = _hinge2[1],
      d = _hinge2[2];
    return side === 1 ? [BI.shL, u, BI.elMidL, mid, BI.elL, d] : [BI.shR, u, BI.elMidR, mid, BI.elR, d];
  }
  function legWeights(p, side) {
    var _hinge3 = hinge(p.y - KNEE_Y, 0.075),
      _hinge4 = _slicedToArray(_hinge3, 3),
      u = _hinge4[0],
      mid = _hinge4[1],
      d = _hinge4[2];
    var top2 = smoothstep(0.86, 0.95, p.y);
    return side === 1 ? [BI.pelvis, top2 * u, BI.hipL, u * (1 - top2), BI.kneeMidL, mid, BI.kneeL, d] : [BI.pelvis, top2 * u, BI.hipR, u * (1 - top2), BI.kneeMidR, mid, BI.kneeR, d];
  }
  function hp(x, y, z) {
    var out = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : new THREE7.Vector3();
    return out.set(x, y + HEAD_Y, z);
  }
  function palette(look) {
    var skin = col(look.skin);
    var hair = col(look.hair);
    var lum = hair.r * 0.3 + hair.g * 0.55 + hair.b * 0.15;
    return {
      skin: skin,
      skinDark: mixCol(skin, col("#7a3a30"), 0.25),
      lip: lipColor(skin, look.sex === "female"),
      hair: hair,
      hairDark: shade(hair, 0.55),
      hairLight: mixCol(hair, col("#fff3dc"), 0.22),
      brow: shade(hair, lum > 0.35 ? 0.62 : 0.85),
      lash: mixCol(shade(hair, 0.3), col("#140c08"), 0.7),
      iris: col(look.eyes),
      tunic: col(look.tunic),
      trim: col(look.trim),
      legs: col(look.legs),
      accent: col(look.accent),
      linen: col("#ece3cf"),
      leather: col("#5a3a24"),
      leatherDark: col("#35231a"),
      gold: col("#d9a93e")
    };
  }
  var _d = new THREE7.Vector3();
  var _s0 = new THREE7.Vector3();
  var _s1 = new THREE7.Vector3();
  var _s2 = new THREE7.Vector3();
  var _s3 = new THREE7.Vector3();
  function skull(theta, phi, s, out) {
    var sx = Math.sin(phi) * Math.sin(theta);
    var sy = Math.cos(phi);
    var sz = Math.sin(phi) * Math.cos(theta);
    var rx = 0.077 + s.width * 0.029 + s.child * 7e-3;
    var ryB = 0.112 - s.child * 6e-3;
    var ry = sy > 0 ? 0.13 : ryB * (0.8 + s.length * 0.44);
    var rz = sz > 0 ? 0.103 : 0.113;
    var e = 2 + 1.7 * smoothstep(0.3, 0.92, -sy) * smoothstep(0.05, 0.6, sz);
    var r = e === 2 ? 1 / Math.sqrt(Math.pow(sx / rx, 2) + Math.pow(sy / ry, 2) + Math.pow(sz / rz, 2)) : Math.pow(Math.pow(Math.abs(sx / rx), e) + Math.pow(Math.abs(sy / ry), e) + Math.pow(Math.abs(sz / rz), e), -1 / e);
    var x = sx * r;
    var y = sy * r;
    var z = sz * r;
    var low = Math.max(0, -y / ryB);
    var jawCorner = Math.exp(-Math.pow((low - 0.62) / 0.22, 2));
    var soft = 1 - Math.pow(low, 1.7) * (0.26 - s.jaw * 0.14 - s.child * 0.05);
    x *= soft * (1 + jawCorner * (s.jaw - 0.45) * 0.14);
    x *= 1 - smoothstep(0.45, 1, low) * Math.max(0, 0.6 - s.jaw) * 0.3 * smoothstep(-0.03, 0.05, z) * (1 - s.child * 0.5);
    x *= 1 - Math.exp(-Math.pow((y - 0.03) / 0.035, 2)) * 0.045 * (1 - s.child);
    x *= 1 + Math.exp(-Math.pow((y + 0.025) / 0.028, 2)) * (s.cheeks - 0.5) * 0.3;
    x *= mandible(y + 0.125, z, s);
    if (z > 0) {
      var side = Math.abs(sx);
      z *= 1 - side * side * 0.12;
      z *= 1 + Math.exp(-Math.pow((low - 0.9) / 0.12, 2)) * lerp(0.025, 0.08, s.chin) * (1 - side);
    } else {
      z *= 1 + Math.max(0, y / 0.13) * 0.04 - smoothstep(0.1, 0.85, low) * 0.34;
    }
    if (y < 0) y *= 1 - Math.max(0, -sz) * 0.25;
    return out.set(x, y + 0.125, z);
  }
  function mandible(yh, z, s) {
    var J = s.jaw;
    var soft = 1 - s.child * 0.65;
    var yB = lerp(0.039 - J * 4e-3, 0.026, smoothstep(0, 0.07, z));
    var along = smoothstep(-0.025, 2e-3, z) * (1 - smoothstep(0.07, 0.1, z));
    var A = s.jawAngle;
    var hold = clamp012((yB + 0.022 - yh) / 0.022) * smoothstep(yB - 5e-3, yB + 1e-3, yh);
    var under = smoothstep(yB + 1e-3, yB - lerp(0.016, 5e-3, A), yh);
    return 1 + along * soft * ((0.05 + J * 0.09) * lerp(0.55, 1.45, A) * hold - (0.05 + J * 0.03) * lerp(0.6, 1.35, A) * under);
  }
  var Head = function () {
    function Head(look, stage) {
      _classCallCheck(this, Head);
      __publicField(this, "s");
      __publicField(this, "f");
      __publicField(this, "lids");
      __publicField(this, "warp");
      __publicField(this, "table", []);
      __publicField(this, "lastTheta", 0);
      __publicField(this, "lastPhi", 1.6);
      this.s = headShape(look, stage);
      this.f = faceLayout(look, this.s);
      this.lids = lidsFor(this.s, this.f);
      this.warp = new FaceWarp(this.f);
      var p = new THREE7.Vector3();
      for (var i = 0; i <= 70; i++) {
        for (var j = 0; j <= 70; j++) {
          var th = -1.35 + 2.7 * i / 70;
          var ph = 0.4 + 2.5 * j / 70;
          skull(th, ph, this.s, p);
          this.table.push({
            x: p.x,
            y: p.y,
            z: p.z,
            theta: th,
            phi: ph
          });
        }
      }
      this.f.eyeZ = this.skullZ(this.f.eyeX, this.f.eyeY) - this.f.eyeR * 1.06 - 27e-4;
      this.f.mouthZ = this.frontZ(0, this.f.mouthY);
    }
    return _createClass(Head, [{
      key: "solve",
      value: function solve(x, y, theta, phi, iterations) {
        var p = _s0,
          du = _s1,
          dv = _s2;
        var h = 1e-4;
        for (var i = 0; i < iterations; i++) {
          skull(theta, phi, this.s, p);
          var ex = p.x - x,
            ey = p.y - y;
          if (ex * ex + ey * ey < 1e-14) {
            if (p.z <= 0) return NaN;
            this.lastTheta = theta;
            this.lastPhi = phi;
            return p.z;
          }
          skull(theta + h, phi, this.s, du).sub(p).divideScalar(h);
          skull(theta, phi + h, this.s, dv).sub(p).divideScalar(h);
          var det = du.x * dv.y - dv.x * du.y;
          if (Math.abs(det) < 1e-8) return NaN;
          theta = THREE7.MathUtils.clamp(theta - THREE7.MathUtils.clamp((ex * dv.y - ey * dv.x) / det, -0.1, 0.1), -1.5, 1.5);
          phi = THREE7.MathUtils.clamp(phi - THREE7.MathUtils.clamp((du.x * ey - du.y * ex) / det, -0.1, 0.1), 0.01, Math.PI - 0.01);
        }
        skull(theta, phi, this.s, p);
        if (Math.pow(p.x - x, 2) + Math.pow(p.y - y, 2) >= 1e-12 || p.z <= 0) return NaN;
        this.lastTheta = theta;
        this.lastPhi = phi;
        return p.z;
      }
    }, {
      key: "skullZ",
      value: function skullZ(x, y) {
        var warm = this.solve(x, y, this.lastTheta, this.lastPhi, 4);
        if (!Number.isNaN(warm)) return warm;
        var best = 1e9;
        var nearest = this.table[0];
        var _iterator15 = _createForOfIteratorHelper(this.table),
          _step15;
        try {
          for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
            var t = _step15.value;
            if (t.z <= 0) continue;
            var d = Math.pow(t.x - x, 2) + Math.pow(t.y - y, 2);
            if (d < best) {
              best = d;
              nearest = t;
            }
          }
        } catch (err) {
          _iterator15.e(err);
        } finally {
          _iterator15.f();
        }
        var z = this.solve(x, y, nearest.theta, nearest.phi, 6);
        return Number.isNaN(z) ? nearest.z : z;
      }
    }, {
      key: "frontZ",
      value: function frontZ(x, y) {
        return faceSurface(x, y, this.skullZ(x, y), this.s, this.f, this.lids);
      }
    }, {
      key: "point",
      value: function point(theta, phi, out) {
        skull(theta, phi, this.s, out);
        out.z = faceSurface(out.x, out.y, out.z, this.s, this.f, this.lids);
        return out;
      }
    }, {
      key: "shell",
      value: function shell(theta, phi, off, out) {
        skull(theta, phi, this.s, out);
        _d.set(out.x, out.y - 0.12, out.z).normalize();
        return out.addScaledVector(_d, off);
      }
    }, {
      key: "phiAt",
      value: function phiAt(theta, y, guess) {
        if (guess !== void 0) {
          var phi = guess;
          for (var i = 0; i < 6; i++) {
            var y0 = skull(theta, phi, this.s, _s3).y;
            var dy = (skull(theta, phi + 1e-4, this.s, _s3).y - y0) / 1e-4;
            if (!(dy < -1e-4)) break;
            var step = THREE7.MathUtils.clamp((y0 - y) / dy, -0.15, 0.15);
            phi -= step;
            if (Math.abs(step) < 1e-7) return phi;
          }
          if (phi > 0 && phi < Math.PI && Math.abs(skull(theta, phi, this.s, _s3).y - y) < 1e-6) return phi;
        }
        var lo = 0;
        var hi = Math.PI;
        var p = _s3;
        for (var _i45 = 0; _i45 < 24; _i45++) {
          var mid = (lo + hi) / 2;
          skull(theta, mid, this.s, p);
          if (p.y > y) lo = mid;else hi = mid;
        }
        return (lo + hi) / 2;
      }
    }]);
  }();
  var BODY_UV = [0.02, 0.5];
  function faceWeights(p, f, lids) {
    var x = p.x;
    var y = p.y - HEAD_Y;
    var z = p.z;
    var ax = Math.abs(x);
    var lat = smoothstep(f.mouthW * 0.8, f.mouthW * 1.7, ax);
    var hi = lerp(f.mouthY + 35e-5, f.mouthY - 4e-3, lat);
    var lo = lerp(f.mouthY - 35e-5, f.mouthY - 0.02, lat);
    var jaw = smoothstep(hi, lo, y) * smoothstep(-0.04, 0.03, z) * (1 - smoothstep(0.06, 0.085, ax));
    var cl = Math.exp(-(Math.pow((x - f.mouthW) / 0.012, 2) + Math.pow((y - f.mouthY) / 0.012, 2))) * 0.8 * smoothstep(0, 0.05, z);
    var cr = Math.exp(-(Math.pow((x + f.mouthW) / 0.012, 2) + Math.pow((y - f.mouthY) / 0.012, 2))) * 0.8 * smoothstep(0, 0.05, z);
    var n = lids && z > 0.03 ? lidWeight(ax, y, f, lids) : 0;
    var scale = 1 - cl - cr;
    if (n <= 0) return [BI.head, scale * (1 - jaw), BI.jaw, scale * jaw, BI.mouthL, cl, BI.mouthR, cr];
    var lv = 0;
    while (lv < 2 && n > LID_LEVELS[lv + 1]) lv++;
    var t = (n - LID_LEVELS[lv]) / (LID_LEVELS[lv + 1] - LID_LEVELS[lv]);
    var lidBones = [BI.head, BI.lidsE, BI.lidsM, BI.lids];
    var rest = lv === 0 ? scale * (1 - t) : 0;
    return [BI.head, rest * (1 - jaw), BI.jaw, rest * jaw, BI.mouthL, cl, BI.mouthR, cr, lidBones[lv], lv === 0 ? 0 : (1 - t) * scale, lidBones[lv + 1], t * scale];
  }
  var LID_LEVELS = [0, 0.2, 0.55, 1];
  function lipColor(skin, female) {
    var lum = skin.r * 0.3 + skin.g * 0.55 + skin.b * 0.15;
    var rose = col(female ? "#b45a58" : "#a4605a");
    var k = (female ? 0.5 : 0.36) * lerp(0.8, 1, smoothstep(0.04, 0.4, lum));
    return mixCol(shade(skin, lerp(0.8, 0.88, smoothstep(0.04, 0.4, lum))), rose, k);
  }
  function lookRandom(look, salt) {
    var h = 2166136261 ^ salt;
    var _iterator16 = _createForOfIteratorHelper("".concat(look.sex, "|").concat(look.skin, "|").concat(look.jaw, "|").concat(look.nose, "|").concat(look.browShape, "|").concat(look.eyeShape)),
      _step16;
    try {
      for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
        var ch = _step16.value;
        h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
      }
    } catch (err) {
      _iterator16.e(err);
    } finally {
      _iterator16.f();
    }
    var s = h >>> 0 || 1;
    return function () {
      s = Math.imul(s ^ s >>> 15, 2246822507) >>> 0;
      s = Math.imul(s ^ s >>> 13, 3266489909) >>> 0;
      s = (s ^ s >>> 16) >>> 0;
      return s / 4294967296;
    };
  }
  function buildHead(B, head, C, look, stage) {
    var _a;
    var f = head.f;
    var L = head.lids;
    var warp = head.warp;
    var female = head.s.female;
    var tmp = new THREE7.Vector3();
    var blush = ((female ? 0.55 : 0.32) + (stage === "child" ? 0.3 : 0)) * (0.35 + ((_a = look.cheekbones) != null ? _a : 0.5) * 1);
    var lipC = lipColor(C.skin, female);
    var flush = col("#ff8a80");
    var g22 = function g22(dx, dy, sx, sy) {
      return Math.exp(-(Math.pow(dx / sx, 2) + Math.pow(dy / sy, 2)));
    };
    var skinPaint = function skinPaint(p) {
      var x = p.x;
      var ax = Math.abs(x);
      var y = p.y - HEAD_Y;
      if (p.z <= 0) return {
        c: C.skin,
        c2: lipC
      };
      var k = 0;
      k += blush * 0.42 * g22(ax - 0.041, y - (f.eyeY - 0.04), 0.017, 0.015);
      k += blush * 0.22 * g22(ax - 0.044, y - (f.eyeY - 0.036), 0.03, 0.026);
      k += (0.16 + blush * 0.12) * g22(x, y - f.noseTipY, 0.012, 9e-3);
      k += 0.1 * g22(x, y - f.chinY, 0.016, 0.012);
      k += 0.06 * g22(x, y - (f.eyeY + 0.045), 0.04, 0.02);
      var c = C.skin.clone().multiply(new THREE7.Color(1, 1, 1).lerp(flush, Math.min(0.6, k) * 0.6));
      var grown = stage === "child" ? 0 : 1;
      var cool = (0.05 + head.s.age * 0.08) * grown * g22(ax - f.eyeX * 0.95, y - (f.eyeY - 0.017), 0.013, 6e-3);
      if (!female) cool += 0.09 * grown * smoothstep(f.mouthY + 0.012, f.mouthY - 4e-3, y) * smoothstep(0.075, 0.02, ax) * smoothstep(f.chinY - 0.03, f.chinY, y);
      c.lerp(mixCol(C.skinDark, col("#7b7a86"), 0.3), Math.min(0.3, cool));
      var e = eyeParam(ax, y, f, L);
      if (e) {
        var upper = e.e > (L.up(e.a) + L.lo(e.a)) / 2;
        if (upper) {
          c.lerp(C.skinDark, 0.1 * smoothstep(L.crease + 3e-3, 0, e.dUp));
          c.lerp(C.lash, 0.55 * smoothstep(11e-4, 15e-5, e.dUp) * smoothstep(-12e-4, -1e-4, e.dUp) * smoothstep(3e-3, 0, e.dCorner));
        }
        var inside = smoothstep(3e-4, -9e-4, e.d);
        var duct = Math.exp(-Math.pow((e.a - (EYE_IN + 0.1)) / 0.13, 2));
        c.lerp(mixCol(lipC, col("#e8a09a"), 0.4), Math.max(inside * 0.65, duct * smoothstep(12e-4, -4e-4, e.d) * 0.8));
      }
      return {
        c: c,
        c2: lipC
      };
    };
    var wF = function wF(th) {
      return smoothstep(1.35, 0.85, Math.abs(th));
    };
    var front = new Map();
    var phiOf = function phiOf(th, y) {
      var pf = front.get(y);
      if (pf === void 0) {
        pf = head.phiAt(0, y);
        front.set(y, pf);
      }
      var w = wF(th);
      return w > 0 ? lerp(pf, head.phiAt(th, y, pf), w) : pf;
    };
    var ring2 = function ring2(n) {
      return range(-Math.PI, Math.PI, n);
    };
    var nP = new THREE7.Vector3(),
      nA = new THREE7.Vector3(),
      nB = new THREE7.Vector3();
    var rows2 = [{
      us: [0],
      v: 0,
      kind: 0,
      yc: FACE_ROW_HIGH,
      frac: 0
    }];
    for (var _i46 = 0, _arr2 = [[0.3, 14], [0.55, 22], [0.78, 30]]; _i46 < _arr2.length; _i46++) {
      var _arr2$_i = _slicedToArray(_arr2[_i46], 2),
        frac = _arr2$_i[0],
        n = _arr2$_i[1];
      rows2.push({
        us: ring2(n),
        v: 0,
        kind: 0,
        yc: FACE_ROW_HIGH,
        frac: frac
      });
    }
    var _iterator17 = _createForOfIteratorHelper(faceRows()),
      _step17;
    try {
      for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
        var r = _step17.value;
        rows2.push({
          us: r.us,
          v: 0,
          kind: 1,
          yc: r.y,
          frac: 0
        });
      }
    } catch (err) {
      _iterator17.e(err);
    } finally {
      _iterator17.f();
    }
    for (var _i47 = 0, _arr3 = [[0.16, 60], [0.36, 40], [0.6, 26], [0.82, 14]]; _i47 < _arr3.length; _i47++) {
      var _arr3$_i = _slicedToArray(_arr3[_i47], 2),
        _frac = _arr3$_i[0],
        _n6 = _arr3$_i[1];
      rows2.push({
        us: ring2(_n6),
        v: 0,
        kind: 2,
        yc: FACE_ROW_LOW,
        frac: _frac
      });
    }
    rows2.push({
      us: [0],
      v: 0,
      kind: 2,
      yc: FACE_ROW_LOW,
      frac: 1
    });
    rows2.forEach(function (r, i) {
      return r.v = i;
    });
    var mouthRow = rows2.findIndex(function (r, i) {
      var _a2;
      return r.kind === 1 && ((_a2 = rows2[i + 1]) == null ? void 0 : _a2.kind) === 1 && r.yc > CANON.mouthY && rows2[i + 1].yc <= CANON.mouthY;
    });
    var mouthLine = warp.y(CANON.mouthY);
    var closing = function closing(x) {
      return smoothstep(f.mouthW * 1.45, f.mouthW * 1.05, Math.abs(x));
    };
    var rowY = function rowY(v, th) {
      var r = rows2[v];
      var y = warp.y(r.yc);
      if (v !== mouthRow && v !== mouthRow + 1) return y;
      head.point(th, phiOf(th, y), tmp);
      return lerp(y, mouthLine, closing(tmp.x));
    };
    var jawSide = new THREE7.Vector3();
    rowMesh(B.skin, {
      rows: rows2,
      at: function at(tc, v, out) {
        var r = rows2[v];
        var th = warp.theta(tc, r.yc);
        if (r.kind === 1) {
          var y = rowY(v, th);
          head.point(th, phiOf(th, y), tmp);
        } else {
          var end = phiOf(th, warp.y(r.yc));
          head.point(th, r.kind === 0 ? r.frac * end : lerp(end, Math.PI, r.frac), tmp);
        }
        hp(tmp.x, tmp.y, tmp.z, out);
      },
      paint: function paint(_u, _v, p) {
        return skinPaint(p);
      },
      weights: function weights(p, _u, v) {
        return v === mouthRow || v === mouthRow + 1 ? faceWeights(jawSide.copy(p).setY(p.y + (v === mouthRow ? 6e-4 : -6e-4) * closing(p.x)), f, L) : faceWeights(p, f, L);
      },
      gap: function gap(r, x) {
        return r === mouthRow && Math.abs(x) < f.mouthW * 1.02;
      },
      normal: function normal(tc, v, out) {
        var r = rows2[v];
        var th = warp.theta(tc, r.yc);
        var phi = r.kind === 1 ? phiOf(th, rowY(v, th)) : r.kind === 0 ? r.frac * phiOf(th, warp.y(r.yc)) : lerp(phiOf(th, warp.y(r.yc)), Math.PI, r.frac);
        if (phi < 0.02 || phi > Math.PI - 0.02) return false;
        var e = 2e-4;
        head.point(th, phi, nP);
        head.point(th + e, phi, nA).sub(nP);
        head.point(th, phi + e, nB).sub(nP);
        out.crossVectors(nA, nB);
        return out.lengthSq() > 1e-18;
      },
      uv: function uv(tc, v) {
        var r = rows2[v];
        var yc = r.kind === 1 ? r.yc : r.kind === 0 ? r.yc + (1 - r.frac) * 0.05 : r.yc - r.frac * 0.03;
        return [faceU(tc), faceV(yc)];
      }
    });
    buildMouth(B, head, lipC);
    grid(B.skin, {
      us: around(18),
      vs: range(1.43, HEAD_Y + 0.07, 8),
      wrapU: true,
      flip: true,
      at: function at(theta, y, out) {
        var r = neckRadius(head.s, y);
        return out.set(Math.sin(theta) * r, y, Math.cos(theta) * r * 1.02 + neckZ(y));
      },
      paint: function paint() {
        return {
          c: shade(C.skin, 0.97),
          c2: lipC
        };
      },
      weights: function weights(p) {
        var n = smoothstep(1.47, 1.53, p.y);
        var h = smoothstep(1.57, 1.63, p.y);
        return [BI.spine, 1 - n, BI.neck, n * (1 - h), BI.head, n * h];
      },
      uv: function uv() {
        return BODY_UV;
      }
    });
    buildEars(B, head, C, stage, lipC);
    var scleraTag = stage === "elder" ? 20 : 10;
    var IRIS = 0.53;
    var _loop2 = function _loop2() {
      var s = _arr4[_i48];
      var c = hp(s * f.eyeX, f.eyeY, f.eyeZ);
      var bone = s === 1 ? BI.eyeL : BI.eyeR;
      grid(B.eye, {
        us: around(36),
        vs: [0, 0.12, 0.24, 0.36, 0.46, 0.55, 0.62, 0.7, 0.8, 0.95, 1.12, 1.32, 1.6, 2, 2.5, Math.PI],
        wrapU: true,
        at: function at(u, a, out) {
          var bulge = a < IRIS ? 1 + 0.055 * Math.pow(Math.cos(a / IRIS * Math.PI * 0.5), 1.5) : 1;
          var r = f.eyeR * bulge;
          return out.set(c.x + Math.sin(a) * Math.cos(u) * r, c.y + Math.sin(a) * Math.sin(u) * r, c.z + Math.cos(a) * r);
        },
        paint: function paint() {
          return {
            c: C.iris
          };
        },
        weights: function weights() {
          return [bone, 1];
        },
        uv: function uv(u, a) {
          return [scleraTag + Math.sin(a) * Math.cos(u) * s, Math.sin(a) * Math.sin(u)];
        }
      });
    };
    for (var _i48 = 0, _arr4 = [-1, 1]; _i48 < _arr4.length; _i48++) {
      _loop2();
    }
    var rand = lookRandom(look, 11);
    var _loop3 = function _loop3() {
      var s = _arr5[_i49];
      var c = new THREE7.Vector3(s * f.eyeX, f.eyeY, f.eyeZ);
      var onLid = function onLid(a, e, r) {
        var out = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : new THREE7.Vector3();
        return out.set(c.x + s * Math.sin(a) * r, c.y + Math.cos(a) * Math.sin(e) * r, c.z + Math.cos(a) * Math.cos(e) * r);
      };
      var wAt = function wAt(p) {
        return faceWeights(hp(p.x, p.y, p.z, new THREE7.Vector3()), f, L);
      };
      var line2 = [];
      for (var i = 0; i <= 10; i++) {
        var a = lerp(EYE_IN + 0.06, EYE_OUT - 0.02, i / 10);
        line2.push(hp.apply(void 0, _toConsumableArray(onLid(a, L.up(a) + 0.012, L.rho - 5e-5).toArray())));
      }
      tube(B.hair, new Path(line2, 24), {
        radius: function radius(t) {
          var k = capsuleR(t, 0.08, 0.12) * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, t * 1.15)));
          return [(female ? 78e-5 : 66e-5) * k, (female ? 5e-4 : 42e-5) * k];
        },
        paint: function paint() {
          return {
            c: C.lash
          };
        },
        weights: function weights(p) {
          return faceWeights(p, f, L);
        },
        seg: 5,
        steps: 16
      });
      var strand = function strand(a, e, len, upDir, flare, w, color) {
        var ca = Math.cos(a),
          sa = Math.sin(a),
          ce = Math.cos(e),
          se = Math.sin(e);
        var n = new THREE7.Vector3(s * sa, ca * se, ca * ce);
        var up = new THREE7.Vector3(0, ce, -se).multiplyScalar(upDir);
        var lat = new THREE7.Vector3(s * ca, -sa * se, -sa * ce);
        var root = onLid(a, e, L.rho - 1e-4);
        var d0 = n.clone().multiplyScalar(0.85).addScaledVector(up, 0.18).addScaledVector(lat, flare).normalize();
        var d1 = n.clone().multiplyScalar(0.08).addScaledVector(up, 1).addScaledVector(lat, flare * 1.5).normalize();
        var p1 = root.clone().addScaledVector(d0, len * 0.45);
        var p2 = p1.clone().addScaledVector(d0.clone().add(d1).normalize(), len * 0.35);
        var p3 = p2.clone().addScaledVector(d1, len * 0.3);
        var W = wAt(root);
        tube(B.hair, new Path([root, p1, p2, p3].map(function (p) {
          return hp(p.x, p.y, p.z);
        }), 8), {
          radius: function radius(t) {
            return [w * (1 - t * 0.85), w * (1 - t * 0.85)];
          },
          paint: function paint() {
            return {
              c: color
            };
          },
          weights: function weights() {
            return W;
          },
          seg: 3,
          steps: 4
        });
      };
      var nUp = female ? 30 : 18;
      var clump = 0;
      for (var _i50 = 0; _i50 < nUp; _i50++) {
        if (_i50 % 3 === 0) clump = (rand() - 0.5) * 0.25;
        var t = (_i50 + 0.2 + rand() * 0.6) / nUp;
        var _a8 = lerp(EYE_IN + 0.17, EYE_OUT - 0.05, t);
        var len = (female ? 38e-4 : 25e-4) * (0.42 + 0.58 * Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.94))) * (0.78 + rand() * 0.4) * (1 - head.s.age * 0.25);
        strand(_a8, L.up(_a8) + 0.018, len, 1, (t - 0.42) * 0.75 + clump, (female ? 16e-5 : 13e-5) * (0.85 + rand() * 0.3), C.lash);
      }
      var rim = [];
      for (var _i51 = 0; _i51 <= 12; _i51++) {
        var _a9 = lerp(EYE_IN + 0.05, EYE_OUT - 0.02, _i51 / 12);
        rim.push(hp.apply(void 0, _toConsumableArray(onLid(_a9, L.lo(_a9) - 0.012, L.rho - 2e-4).toArray())));
      }
      var rimC = mixCol(mixCol(C.skin, lipC, 0.3), C.skinDark, 0.15);
      tube(B.skin, new Path(rim, 24), {
        radius: function radius(t) {
          var k = capsuleR(t, 0.1, 0.1) * (0.5 + 0.5 * Math.sin(Math.PI * t));
          return [48e-5 * k, 42e-5 * k];
        },
        paint: function paint() {
          return {
            c: rimC,
            c2: lipC
          };
        },
        weights: function weights() {
          return [BI.head, 1];
        },
        uv: function uv() {
          return BODY_UV;
        },
        seg: 6,
        steps: 18
      });
      var nLo = female ? 13 : 10;
      var loC = mixCol(C.lash, C.skin, 0.3);
      for (var _i52 = 0; _i52 < nLo; _i52++) {
        var _t6 = (_i52 + 0.2 + rand() * 0.6) / nLo;
        var _a0 = lerp(EYE_IN + 0.38, EYE_OUT - 0.1, _t6);
        strand(_a0, L.lo(_a0) - 0.04, 17e-4 * (0.6 + rand() * 0.6) * (0.6 + 0.4 * _t6), -1, (_t6 - 0.35) * 0.7, 1e-4, loC);
      }
    };
    for (var _i49 = 0, _arr5 = [-1, 1]; _i49 < _arr5.length; _i49++) {
      _loop3();
    }
    var _loop4 = function _loop4() {
      var s = _arr6[_i53];
      var rb = lookRandom(look, s === 1 ? 23 : 29);
      var lift = head.s.female ? 4e-3 : 0;
      var curve = function curve(t) {
        var out = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : new THREE7.Vector3();
        var x = lerp(f.eyeX - 0.022, f.eyeX + 0.029, t);
        var y = f.eyeY + 0.022 + look.browShape * 5e-3 + lift * Math.sin(t * Math.PI * 0.9) + Math.sin(t * Math.PI) * (1e-3 + look.browShape * 0.011) - t * 3e-3 + head.s.age * 15e-4 * t;
        return out.set(x, y, 0);
      };
      var th = (head.s.female ? 24e-4 : 34e-4) * (1.3 - look.browShape * 0.6) * (1 - head.s.child * 0.15);
      var half = function half(t) {
        return th * (1.15 - t * 0.6) * capsuleR(t, 0.14, 0.3);
      };
      var bone = s === 1 ? BI.browL : BI.browR;
      var surf = function surf(x, y, lift2) {
        return hp(s * x, y, head.frontZ(x, y) + lift2);
      };
      var tan = new THREE7.Vector3();
      var nrm2 = new THREE7.Vector3();
      var frame = function frame(t) {
        var a = curve(Math.max(0, t - 0.01));
        var b = curve(Math.min(1, t + 0.01));
        tan.subVectors(b, a).normalize();
        nrm2.set(-tan.y, tan.x, 0);
      };
      grid(B.hair, {
        us: range(0, 1, 18),
        vs: [-1, -0.5, 0, 0.5, 1],
        at: function at(t, v, out) {
          frame(t);
          var p = curve(t);
          var x = p.x + nrm2.x * v * half(t);
          var y = p.y + nrm2.y * v * half(t);
          return out.copy(surf(x, y, 4e-4 * (1 - v * v * 0.6)));
        },
        paint: function paint(t, v) {
          return {
            c: mixCol(C.brow, C.skin, 0.25 + Math.abs(v) * 0.25 + smoothstep(0.75, 1, t) * 0.2)
          };
        },
        weights: function weights() {
          return [bone, 1];
        },
        uv: function uv(t, v) {
          return [v * 0.15, t * 1.6];
        },
        flip: s === 1
      });
      var n = head.s.female ? 64 : 82;
      var _loop5 = function _loop5(i) {
        var t = Math.pow(rb(), 0.9);
        var v = (rb() * 2 - 1) * 0.95;
        frame(t);
        var p = curve(t);
        var hw = half(t);
        if (hw < 3e-4) return 1;
        var rx = p.x + nrm2.x * v * hw;
        var ry = p.y + nrm2.y * v * hw;
        var ang = lerp(1.25, 0.06, smoothstep(0.02, 0.32, t)) - v * 0.32 + (rb() - 0.5) * 0.3;
        var dirX = tan.x * Math.cos(ang) - tan.y * Math.sin(ang);
        var dirY = tan.x * Math.sin(ang) + tan.y * Math.cos(ang);
        var len = (34e-4 + rb() * 22e-4) * (t < 0.15 ? 0.75 : 1);
        var w = (head.s.female ? 28e-5 : 34e-5) * (0.8 + rb() * 0.4);
        var pts = [0, 0.5, 1].map(function (k) {
          return surf(rx + dirX * len * k, ry + dirY * len * k, 55e-5 + Math.sin(k * Math.PI) * 3e-4);
        });
        var path = new Path(pts, 6);
        var side = new THREE7.Vector3(-dirY * s, dirX, 0).normalize();
        grid(B.hair, {
          us: [-1, 1],
          vs: [0, 0.34, 0.67, 1],
          at: function at(u, k, out) {
            return path.point(k, out).addScaledVector(side, u * w * (1 - k * 0.8));
          },
          paint: function paint() {
            return {
              c: mixCol(C.brow, C.hairDark, 0.25 + rb() * 0.15)
            };
          },
          weights: function weights() {
            return [bone, 1];
          },
          uv: function uv(u, k) {
            return [u * 0.02 + i * 0.13, k * 0.3];
          },
          flip: s === -1
        });
      };
      for (var i = 0; i < n; i++) {
        if (_loop5(i)) continue;
      }
    };
    for (var _i53 = 0, _arr6 = [-1, 1]; _i53 < _arr6.length; _i53++) {
      _loop4();
    }
  }
  function earOutline(phi) {
    return 0.0225 - 65e-4 * Math.cos(phi) + 5e-4 * Math.sin(phi) - 7e-3 * Math.cos(2 * phi) - 2e-3 * Math.sin(2 * phi);
  }
  function arc(phi, a, b) {
    var soft = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0.3;
    var p = phi;
    while (p < a - soft * 2) p += Math.PI * 2;
    return smoothstep(a - soft, a + soft, p) * smoothstep(b + soft, b - soft, p);
  }
  function buildEars(B, head, C, stage, lipC) {
    var s0 = head.s;
    var size = (stage === "elder" ? 1.07 : 1) * (1 - s0.child * 0.06) * 0.94;
    var yC = (head.f.eyeY + head.f.noseBaseY) / 2 - 4e-3;
    var flush = C.skin.clone().multiply(col("#ffc4b4"));
    var relief2 = function relief2(phi, r) {
      var front = Math.exp(-Math.pow(Math.atan2(Math.sin(phi), Math.cos(phi)) / 0.75, 2));
      var h = (11e-4 + r * (16e-4 + 34e-4 * Math.max(0, -Math.cos(phi)))) * (1 - front * 0.6);
      h -= 42e-4 * (1 - smoothstep(0.16, 0.5, r)) * (1 - 0.35 * arc(phi, 0.6, 2.2));
      h += 24e-4 * Math.exp(-Math.pow((r - 0.6) / 0.1, 2)) * arc(phi, 1, 4.2);
      h += 15e-4 * Math.exp(-Math.pow((r - 0.56) / 0.09, 2)) * arc(phi, 0.45, 1.25, 0.25);
      h -= 9e-4 * Math.exp(-Math.pow((r - 0.79) / 0.065, 2)) * arc(phi, 0.75, 4.2);
      h += 19e-4 * Math.exp(-Math.pow((r - 0.95) / 0.06, 2)) * arc(phi, 0.3, 4.5);
      h += 15e-4 * Math.exp(-Math.pow((r - 0.36) / 0.1, 2)) * Math.exp(-Math.pow((phi - 0.55) / 0.28, 2));
      h += 3e-3 * Math.exp(-Math.pow((r - 0.82) / 0.16, 2) - Math.pow((Math.atan2(Math.sin(phi), Math.cos(phi)) - 0.05) / 0.34, 2));
      h += 2e-3 * Math.exp(-Math.pow((r - 0.62) / 0.1, 2) - Math.pow((phi - 4.05) / 0.25, 2));
      h += 12e-4 * arc(phi, 4.35, 5.35) * smoothstep(0.4, 0.85, r);
      return h;
    };
    var vs = [0, 0.1, 0.2, 0.3, 0.38, 0.45, 0.51, 0.56, 0.6, 0.64, 0.69, 0.74, 0.79, 0.84, 0.88, 0.92, 0.955, 0.985, 1, 1.06, 1.13, 1.24, 1.42, 1.66, 2];
    var _loop6 = function _loop6() {
      var s = _arr7[_i54];
      var th = s * (Math.PI / 2 + 0.1);
      var base = head.shell(th, head.phiAt(th, yC), 0, new THREE7.Vector3());
      var tilt = 0.26;
      var flare = -0.12;
      var up = new THREE7.Vector3(0, Math.cos(tilt), -Math.sin(tilt));
      var fwd0 = new THREE7.Vector3(0, Math.sin(tilt), Math.cos(tilt));
      var out0 = new THREE7.Vector3(s, 0, 0);
      var fwd = fwd0.clone().multiplyScalar(Math.cos(flare)).addScaledVector(out0, -Math.sin(flare));
      var out = out0.clone().multiplyScalar(Math.cos(flare)).addScaledVector(fwd0, Math.sin(flare));
      var centre = base.clone().addScaledVector(out0, 24e-4).addScaledVector(fwd0, 1e-3);
      var _at = function at(phi, r, h, o) {
        var R = earOutline(phi) * size;
        o.copy(centre).addScaledVector(fwd, Math.cos(phi) * R * r).addScaledVector(up, Math.sin(phi) * R * r).addScaledVector(out, h);
        return hp(o.x, o.y, o.z, o);
      };
      grid(B.skin, {
        us: around(44),
        vs: vs,
        wrapU: true,
        flip: s === 1,
        at: function at(phi, v, o) {
          var rimH = relief2(phi, 1);
          if (v <= 1) return _at(phi, v, relief2(phi, v), o);
          if (v <= 1.13) {
            var k2 = (v - 1) / 0.13;
            return _at(phi, 1 + Math.sin(k2 * Math.PI) * 0.035 - k2 * 0.02, rimH - (1 - Math.cos(k2 * Math.PI)) * 11e-4, o);
          }
          var k = (v - 1.13) / 0.87;
          var R = earOutline(phi) * size;
          var rootShift = 0.42 * smoothstep(0, 1, k);
          var p0 = _at(phi, lerp(0.98, 0.62, k), lerp(rimH - 22e-4, -85e-4, Math.pow(k, 0.7)), o);
          var shift = fwd.clone().multiplyScalar(R * rootShift * (1 - 0.5 * Math.cos(phi)));
          var sh = hp(centre.x + shift.x, centre.y + shift.y, centre.z + shift.z, new THREE7.Vector3()).sub(hp(centre.x, centre.y, centre.z, new THREE7.Vector3()));
          return p0.add(sh);
        },
        paint: function paint(phi, v) {
          var rim = smoothstep(0.86, 0.96, Math.min(v, 2.1 - v));
          var lobe = arc(phi, 4.3, 5.4) * smoothstep(0.5, 0.9, Math.min(v, 1));
          var deep = v < 1 ? 1 - 0.32 * (1 - smoothstep(0.1, 0.45, v)) : 1;
          return {
            c: shade(mixCol(C.skin, flush, Math.max(rim * 0.75, lobe * 0.6, 0.2)), deep),
            c2: lipC
          };
        },
        weights: function weights() {
          return [BI.head, 1];
        },
        uv: function uv() {
          return BODY_UV;
        }
      });
    };
    for (var _i54 = 0, _arr7 = [-1, 1]; _i54 < _arr7.length; _i54++) {
      _loop6();
    }
  }
  var _FrontProbe = function () {
    function _FrontProbe(buckets, maxY) {
      var _this = this;
      _classCallCheck(this, _FrontProbe);
      __publicField(this, "tris", []);
      __publicField(this, "cells", new Map());
      var _iterator18 = _createForOfIteratorHelper(buckets),
        _step18;
      try {
        var _loop7 = function _loop7() {
          var b = _step18.value;
          for (var t = 0; t < b.idx.length; t += 3) {
            var _this$tris;
            var v = [b.idx[t], b.idx[t + 1], b.idx[t + 2]].map(function (i) {
              return [b.pos[i * 3], b.pos[i * 3 + 1], b.pos[i * 3 + 2]];
            });
            if (v.some(function (p) {
              return p[1] > maxY;
            })) continue;
            var ti = _this.tris.length / 9;
            (_this$tris = _this.tris).push.apply(_this$tris, _toConsumableArray(v[0]).concat(_toConsumableArray(v[1]), _toConsumableArray(v[2])));
            var C = _FrontProbe.CELL;
            var x0 = Math.floor(Math.min(v[0][0], v[1][0], v[2][0]) / C),
              x1 = Math.floor(Math.max(v[0][0], v[1][0], v[2][0]) / C);
            var y0 = Math.floor(Math.min(v[0][1], v[1][1], v[2][1]) / C),
              y1 = Math.floor(Math.max(v[0][1], v[1][1], v[2][1]) / C);
            for (var x = x0; x <= x1; x++) for (var y = y0; y <= y1; y++) {
              var k = "".concat(x, ",").concat(y);
              var list = _this.cells.get(k);
              if (!list) _this.cells.set(k, list = []);
              list.push(ti);
            }
          }
        };
        for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
          _loop7();
        }
      } catch (err) {
        _iterator18.e(err);
      } finally {
        _iterator18.f();
      }
    }
    return _createClass(_FrontProbe, [{
      key: "z",
      value: function z(x, y) {
        var list = this.cells.get("".concat(Math.floor(x / _FrontProbe.CELL), ",").concat(Math.floor(y / _FrontProbe.CELL)));
        if (!list) return null;
        var best = null;
        var T = this.tris;
        var _iterator19 = _createForOfIteratorHelper(list),
          _step19;
        try {
          for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
            var ti = _step19.value;
            var o = ti * 9;
            var ax = T[o],
              ay = T[o + 1],
              bx = T[o + 3],
              by = T[o + 4],
              cx = T[o + 6],
              cy = T[o + 7];
            var d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
            if (Math.abs(d) < 1e-12) continue;
            var u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / d;
            var v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / d;
            if (u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6) continue;
            var _z = u * T[o + 2] + v * T[o + 5] + (1 - u - v) * T[o + 8];
            if (best === null || _z > best) best = _z;
          }
        } catch (err) {
          _iterator19.e(err);
        } finally {
          _iterator19.f();
        }
        return best;
      }
    }]);
  }();
  __publicField(_FrontProbe, "CELL", 0.02);
  var FrontProbe = _FrontProbe;
  function hairCrown(style) {
    switch (style) {
      case "shaved":
        return 2e-3;
      case "cropped":
        return 7e-3;
      case "curly":
        return 0.019;
      case "short":
        return 0.012;
      case "braid":
      case "twin_braids":
      case "bun":
        return 0.011;
      case "buzz":
        return 35e-4;
      case "cornrows":
        return 45e-4;
      case "fade":
        return 0.012;
      case "curly_top":
        return 0.017;
      case "undercut":
        return 0.019;
      case "afro":
        return 0.058;
      case "locs":
      case "box_braids":
        return 8e-3;
      case "twists":
        return 0.013;
      case "pixie":
        return 0.012;
      default:
        return 0.011;
    }
  }
  function buildHair(B, head, C, look, cover, m, under) {
    var style = look.hairStyle;
    var female = look.sex === "female";
    var crown = hairCrown(style);
    var tuck = cover === "hood" || cover === "veil";
    var pulled = style === "braid" || style === "twin_braids" || style === "bun" || style === "ponytail" || style === "half_up" || style === "high_pony" || style === "man_bun" || style === "cornrows" || style === "undercut";
    var faded = style === "fade" || style === "curly_top" || style === "undercut" || style === "pixie" || style === "buzz";
    var fadeMin = style === "pixie" ? 0.45 : style === "buzz" ? 1 : 0.1;
    var fadeK = function fadeK(theta, t) {
      return faded && style !== "buzz" ? smoothstep(0.4, 0.7, t) * smoothstep(0.55, 0.95, Math.abs(theta)) : 0;
    };
    var textured = style === "afro" || style === "locs" || style === "box_braids" || style === "cornrows" || style === "twists" || style === "buzz";
    var longish = style === "long" || style === "wavy" || style === "shoulder" || style === "curly" || style === "bob" || style === "half_up";
    var coveredCrown = cover !== "none" && cover !== "band";
    var hairline = function hairline(theta) {
      var a = Math.abs(theta);
      var front = (female ? 0.197 : 0.195) + (pulled ? 4e-3 : 0);
      var arch = female || pulled || longish;
      var y;
      if (a < 0.5) y = front - Math.pow(a / 0.5, 2) * (arch ? 0.018 : 0.01) + Math.sin(theta * 22) * 15e-4;else if (a < 1.2) y = lerp(front - (arch ? 0.018 : 0.01), pulled || female ? 0.14 : 0.115, smoothstep(0.5, 1.2, a));else if (a < 1.8) {
        var side = pulled || female ? 0.14 : 0.115;
        y = lerp(side, 0.148, smoothstep(1.25, 1.5, a)) - Math.exp(-Math.pow((a - 1.78) / 0.12, 2)) * 0.03;
      } else y = lerp(0.12, style === "shaved" || style === "cropped" || style === "buzz" || style === "fade" || style === "curly_top" || style === "pixie" ? 0.055 : pulled ? 0.018 : 0.04, smoothstep(1.8, pulled ? 3.1 : 2.7, a));
      if (longish && a > 0.9 && a < 2.3) y -= 0.065 * Math.sin((a - 0.9) / 1.4 * Math.PI);
      if (pulled && a > 1.2 && a < 2) y -= 0.02 * Math.sin((a - 1.2) / 0.8 * Math.PI);
      return y;
    };
    var part = style === "short" || style === "pixie" ? 0.42 : style === "fade" ? -0.5 : (longish || pulled) && style !== "cornrows" && style !== "undercut" ? 0 : null;
    var thick = function thick(theta, t) {
      var th = crown;
      var a = Math.abs(theta);
      var top2 = 1 - t;
      if (style === "curly" || style === "curly_top") th *= 1 + 0.18 * Math.sin(theta * 12 + t * 15) * Math.sin(t * 20) * smoothstep(0, 0.2, t);else if (style === "afro") th *= 1 + 0.07 * Math.sin(theta * 23 + t * 31) * Math.sin(t * 27 + theta * 5) + 0.04 * Math.sin(theta * 41 - t * 19);else if (style !== "shaved" && style !== "buzz") th *= 1 + 0.1 * Math.sin(theta * 16 + t * 3);
      if (faded) th *= lerp(1, fadeMin, fadeK(theta, t));
      if (style === "undercut") th *= 1 + 0.5 * (1 - smoothstep(0.35, 0.6, t));
      if (style === "afro") th *= (1.08 - 0.25 * smoothstep(0.55, 1, t)) * (1 + 0.12 * Math.sin(Math.min(1, t * 1.4) * Math.PI));
      if (style !== "shaved" && style !== "cropped" && style !== "buzz" && style !== "afro" && style !== "cornrows") th *= 1 + 0.45 * Math.sin(Math.min(1, t * 1.6) * Math.PI) * (0.6 + 0.4 * Math.cos(theta)) * (pulled ? 0.4 : 1);
      if (style === "short") th *= 1 + 0.5 * Math.exp(-Math.pow((theta - 0.1) / 0.45, 2)) * Math.sin(Math.min(1, t * 1.3) * Math.PI);
      if (longish && a > 0.9) th *= 1 + 0.5 * t;
      if (pulled) th *= a < 0.6 ? 1 : a < 1.9 ? 0.8 : 1 + 0.5 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.9);
      if (part !== null && style !== "shaved") {
        var d = Math.abs(theta - part);
        th *= 1 - 0.45 * Math.exp(-Math.pow(d / 0.07, 2)) * smoothstep(0.75, 0.2, t) * (top2 > 0 ? 1 : 1);
      }
      var edgeMin = style === "shaved" || style === "buzz" ? 1 : pulled ? 0.08 : style === "afro" ? 0.06 : lerp(0.25, 0.05, smoothstep(1.7, 2.5, a));
      var edge = style === "shaved" || style === "buzz" ? 1 : smoothstep(1, lerp(0.72, 0.55, smoothstep(1.7, 2.5, a) * (pulled ? 0 : 1)), t) * (1 - edgeMin) + edgeMin;
      var volume = lerp(crown, th * edge, smoothstep(0, 0.16, t));
      return coveredCrown ? Math.min(volume, 35e-4) : volume;
    };
    var thetas = [];
    for (var i = 0; i <= 40; i++) thetas.push(-Math.PI + Math.PI * 2 * i / 40);
    var phiEdge = new Map();
    for (var _i55 = 0, _thetas = thetas; _i55 < _thetas.length; _i55++) {
      var th = _thetas[_i55];
      phiEdge.set(th, head.phiAt(th, hairline(th)));
    }
    var pe = function pe(theta) {
      var _a;
      return (_a = phiEdge.get(theta)) != null ? _a : head.phiAt(theta, hairline(theta));
    };
    var hairCol = function hairCol(t, theta) {
      if (style === "shaved") return mixCol(C.hair, C.skin, 0.45);
      if (style === "buzz") return mixCol(C.hairDark, C.skin, 0.28 + smoothstep(0.85, 1.05, t) * 0.4);
      if (style === "cornrows") {
        var row = Math.abs(Math.sin(theta * 6.5));
        return mixCol(C.hairDark, C.skin, 0.12 + 0.45 * Math.exp(-Math.pow(row / 0.18, 2)) * smoothstep(0.05, 0.2, t));
      }
      if (style === "afro") {
        var n = 0.5 + 0.5 * Math.sin(theta * 37 + t * 53) * Math.sin(t * 29 - theta * 11);
        return mixCol(mixCol(C.hairDark, C.hair, 0.55 + n * 0.3), C.skin, smoothstep(0.92, 1.05, t) * 0.4);
      }
      var fk = fadeK(theta, t);
      if (fk > 0) {
        var top2 = mixCol(mixCol(C.hairDark, C.hair, 0.6 + Math.min(1, t * 1.3) * 0.35), C.hairLight, Math.exp(-Math.pow((t - 0.3) / 0.1, 2)) * 0.3);
        return mixCol(top2, mixCol(C.skin, C.hairDark, 0.22), smoothstep(0.15, 0.9, fk) * (style === "pixie" ? 0.25 : 0.88));
      }
      var band = Math.exp(-Math.pow((t - 0.36) / 0.11, 2)) * (0.55 + 0.45 * Math.cos(theta));
      var c = mixCol(C.hairDark, C.hair, 0.55 + Math.min(1, t * 1.3) * 0.45);
      c = mixCol(c, C.hairLight, band * 0.5);
      if (part !== null) c = mixCol(c, C.hairDark, Math.exp(-Math.pow((theta - part) / 0.05, 2)) * smoothstep(0.75, 0.2, t) * 0.7);
      if (falling(theta)) return c;
      c = mixCol(c, C.skin, smoothstep(0.86, 1, t) * 0.3);
      return t > 1 ? mixCol(c, mixCol(C.skin, C.hairDark, 0.18), smoothstep(1, FRINGE, t) * 0.85) : c;
    };
    var falling = function falling(theta) {
      return ["long", "wavy", "shoulder", "bob", "half_up"].includes(style) && !tuck && Math.abs(theta) > 0.94;
    };
    var FRINGE = 1.06;
    var reach = function reach(theta, t) {
      return t <= 1 || style === "shaved" || falling(theta) ? Math.min(t, 1) : 1 + (t - 1) * (0.6 + 0.22 * Math.sin(theta * 9 + 0.6) + 0.18 * Math.sin(theta * 5 + 2.1));
    };
    var tmp = new THREE7.Vector3();
    grid(B.hair, {
      us: thetas,
      vs: [0, 0.04, 0.1, 0.18, 0.27, 0.36, 0.46, 0.56, 0.66, 0.75, 0.83, 0.9, 0.95, 1, 1.025, FRINGE],
      at: function at(theta, t, out) {
        var tt = reach(theta, t);
        var phi = tt * pe(theta);
        var fringe = smoothstep(1, FRINGE, t);
        head.shell(theta, phi, t <= 1 ? thick(theta, t) + 12e-4 : lerp(thick(theta, 1) + 12e-4, 6e-4, fringe), tmp);
        return hp(tmp.x, tmp.y, tmp.z, out);
      },
      paint: function paint(theta, t) {
        return {
          c: hairCol(t, theta)
        };
      },
      weights: function weights() {
        return [BI.head, 1];
      },
      uv: function uv(theta, t) {
        return [theta * 2.2, t * 1.4];
      }
    });
    if (style !== "shaved" && !textured && !coveredCrown) {
      var rnd = function rnd(k) {
        var v = Math.sin(k * 127.1 + 311.7) * 43758.5453;
        return v - Math.floor(v);
      };
      var falling2 = ["long", "wavy", "shoulder", "bob", "half_up", "curly"].includes(style);
      var N = style === "cropped" ? 44 : 64;
      var p = new THREE7.Vector3();
      var _loop8 = function _loop8() {
        var row = _i56 % 2;
        var th0 = -Math.PI + (_i56 + rnd(_i56) * 0.6) / N * Math.PI * 2;
        var a = Math.abs(th0);
        if (faded && style !== "pixie" && a > 1.05) return 1;
        var nape = smoothstep(1.9, 2.6, a) * (pulled || faded ? 0 : 1);
        var tEnd = falling2 && a > 0.9 ? 0.8 : lerp(0.93, style === "cropped" ? 1 : 1.05 + rnd(_i56 + 9) * 0.05, nape);
        if (faded && style !== "pixie") tEnd = Math.min(tEnd, a < 0.6 ? 0.92 : 0.5);
        var t0 = row ? 0.14 + rnd(_i56 + 3) * 0.1 : 0.03 + rnd(_i56 + 5) * 0.05;
        var sweep = (style === "short" || style === "pixie" ? 0.35 : style === "undercut" ? 0.02 : 0.12) * (part !== null && th0 < part ? -1 : 1) * (0.6 + rnd(_i56 + 7) * 0.6);
        var pts = [];
        for (var k = 0; k <= 5; k++) {
          var t = lerp(t0, tEnd, k / 5);
          var _th2 = th0 + sweep * Math.sin(k / 5 * Math.PI * 0.5) * (1 - t * 0.4);
          var tt = Math.min(t, 1.06);
          var lift = t <= 1 ? thick(_th2, Math.min(t, 1)) * 0.92 + 12e-4 : 12e-4;
          head.shell(_th2, tt * pe(_th2), lift, p);
          pts.push(hp(p.x, p.y, p.z));
        }
        var tone = mixCol(mixCol(C.hairDark, C.hair, 0.45 + rnd(_i56 + 11) * 0.5), C.hairLight, rnd(_i56 + 13) > 0.75 ? 0.3 : 0);
        var w = (style === "cropped" ? 6e-3 : 9e-3) + rnd(_i56 + 17) * 5e-3;
        tube(B.hair, new Path(pts, 14), {
          radius: function radius(t) {
            return [18e-4 * capsuleR(t, 0.2, 0.6), w * (1 - t * 0.8) * capsuleR(t, 0.15, 0.6)];
          },
          paint: function paint(t) {
            return {
              c: mixCol(mixCol(tone, C.hairLight, Math.exp(-Math.pow((t - 0.35) / 0.15, 2)) * 0.18), hairCol(Math.min(1, lerp(t0, tEnd, t)), th0), smoothstep(0.6, 1, t) * (1 - nape) * 0.8)
            };
          },
          weights: function weights() {
            return [BI.head, 1];
          },
          seg: 5,
          steps: 9
        });
      };
      for (var _i56 = 0; _i56 < N; _i56++) {
        if (_loop8()) continue;
      }
    }
    var lockPaint = function lockPaint(t) {
      return {
        c: mixCol(mixCol(C.hairDark, C.hair, 0.75), C.hairLight, Math.max(0, 0.5 - Math.abs(t - 0.4)) * 0.7)
      };
    };
    var lock = function lock(th0, t0, th1, t1, th2, t2, width, depth) {
      var lift = arguments.length > 8 && arguments[8] !== undefined ? arguments[8] : 1;
      var a = head.shell(th0, pe(th0) * t0, thick(th0, t0) * lift + 1e-3, new THREE7.Vector3());
      var b = head.shell(th1, pe(th1) * t1, thick(th1, t1) * lift + depth * 0.5, new THREE7.Vector3());
      var c = head.shell(th2, pe(th2) * t2, depth * 0.3 + 1e-3, new THREE7.Vector3());
      var path = new Path([hp(a.x, a.y, a.z), hp(b.x, b.y, b.z), hp(c.x, c.y, c.z)], 12);
      tube(B.hair, path, {
        radius: function radius(t) {
          return [depth * capsuleR(t, 0.25, 0.7), width * (1 - t * 0.55) * capsuleR(t, 0.2, 0.5)];
        },
        paint: function paint(t) {
          return lockPaint(t);
        },
        weights: function weights() {
          return [BI.head, 1];
        },
        seg: 7,
        steps: 12
      });
    };
    if ((style === "short" || style === "pixie") && !coveredCrown) {
      for (var _i57 = 0; _i57 < 4; _i57++) {
        var _th3 = lerp(-0.5, 0.3, _i57 / 3);
        lock(_th3 + 0.35, 0.3, _th3 + 0.05, 0.78, _th3 - 0.25, 1.04, 0.022, crown * 0.7);
      }
    }
    if ((style === "shoulder" || style === "long" || style === "wavy" || style === "bob") && !coveredCrown) {
      for (var _i58 = 0, _arr8 = [-1, 1]; _i58 < _arr8.length; _i58++) {
        var s = _arr8[_i58];
        for (var _i59 = 0; _i59 < 3; _i59++) {
          lock(s * (0.1 + _i59 * 0.1), 0.22 + _i59 * 0.065, s * (0.62 + _i59 * 0.17), 0.77 + _i59 * 0.035, s * (0.94 + _i59 * 0.16), 1.1 + _i59 * 0.025, 0.012 + _i59 * 15e-4, crown * (0.44 + _i59 * 0.04));
        }
      }
    }
    if ((style === "curly" || style === "curly_top") && !coveredCrown) {
      for (var _i60 = 0; _i60 < 18; _i60++) {
        var _th4 = -Math.PI + (_i60 + 0.5) * Math.PI * 2 / 18;
        if (style === "curly_top" && Math.abs(_th4) > 1) continue;
        var pts = [];
        for (var j = 0; j <= 8; j++) {
          var t = 0.22 + j / 8 * (style === "curly_top" ? 0.3 : 0.7);
          var angle = _th4 + Math.sin(t * 12 + _i60 * 0.7) * 0.09;
          var _p3 = head.shell(angle, pe(angle) * t, thick(angle, t) + 1e-3, new THREE7.Vector3());
          pts.push(hp(_p3.x, _p3.y, _p3.z));
        }
        tube(B.hair, new Path(pts, 20), {
          radius: function radius(t) {
            return [35e-4 * capsuleR(t, 0.18, 0.22), 2e-3 * capsuleR(t, 0.18, 0.22)];
          },
          paint: function paint() {
            return {
              c: mixCol(C.hair, C.hairLight, 0.14)
            };
          },
          weights: function weights() {
            return [BI.head, 1];
          },
          seg: 5,
          steps: 12
        });
      }
    }
    var neckAt = function neckAt(p) {
      var y = p.y - HEAD_Y;
      var s = smoothstep(0, -0.13, y);
      var bone = p.z < -0.07 ? BI.hairBack : p.x > 0 ? BI.hairL : BI.hairR;
      return [BI.head, 1 - s, bone, s];
    };
    if ((style === "long" || style === "wavy" || style === "shoulder" || style === "bob" || style === "half_up") && !tuck) {
      var len = style === "bob" ? 5e-3 : style === "shoulder" ? -0.07 : female ? -0.36 : -0.3;
      var span = style === "shoulder" ? 2.1 : 2.2;
      var us = range(-span, span, 44);
      var clump = function clump(u) {
        return Math.pow(Math.sin(u * 7.5) * 0.5 + 0.5, 1.5);
      };
      var wave = style === "wavy" || style === "half_up" ? 1 : 0;
      var endY = function endY(u) {
        var side = smoothstep(1.95, 1.2, Math.abs(u));
        var base = style === "bob" ? 0.018 + side * 8e-3 : style === "shoulder" ? len : lerp(len, -0.06, side);
        return base - clump(u) * 0.016 - Math.sin(u * 4.3) * 0.01;
      };
      var topRadius = new Map();
      var _at2 = function at(u, t, inner, out) {
        var th = Math.PI - u;
        var top2 = 0.15;
        var y = lerp(top2, endY(u), t);
        var r0 = topRadius.get(u);
        if (r0 === void 0) {
          head.shell(th, head.phiAt(th, 0.125), 0, tmp);
          r0 = Math.hypot(tmp.x, tmp.z);
          topRadius.set(u, r0);
        }
        var above = Math.max(0, y - 0.125);
        var rTop = r0 - above * above * 6;
        var flare = Math.max(0, 0.06 - y) * (0.2 + 0.28 * Math.abs(Math.sin(th))) + (wave ? (7e-3 * Math.sin(y * 23 + u * 2) + 2e-3 * Math.sin(y * 41 - u)) * smoothstep(0.1, -0.05, y) : 0);
        var flip = style === "shoulder" ? smoothstep(0.7, 1, t) * (6e-3 + clump(u) * 4e-3) : 0;
        var vol = crown * 1.2 + 5e-3 * clump(u) + flare + flip;
        var r = rTop + (inner ? vol * 0.3 : vol) * (1 - smoothstep(0.82, 1, t) * 0.6);
        var join = smoothstep(0, 0.2, t);
        if (join < 1) {
          var phi = head.phiAt(th, y);
          var cap = thick(th, phi / pe(th));
          head.shell(th, phi, cap - (inner ? 3e-3 : 8e-4), tmp);
          r = lerp(Math.hypot(tmp.x, tmp.z), r, join);
        }
        var earMask = smoothstep(0.055, 0.083, y) * smoothstep(0.16, 0.135, y) * smoothstep(0.85, 0.98, Math.abs(Math.sin(th)));
        var earClearance = 0.073 + head.s.width * 0.029 + (inner ? 0.015 : 0.019);
        r = Math.max(r, lerp(r, earClearance, earMask));
        if (y < -0.025) {
          var shoulder = Math.exp(-Math.pow((y + 0.125) / 0.075, 2));
          var rx = (0.18 + shoulder * 0.065) * m.w;
          var rz = look.outfit === "surcoat" || look.outfit === "gown" ? 0.185 : 0.16;
          var envelope = 1 / Math.sqrt(Math.pow(Math.sin(th) / rx, 2) + Math.pow(Math.cos(th) / rz, 2)) + (inner ? 8e-3 : 0.014);
          r = Math.max(r, lerp(r, envelope, smoothstep(-0.025, -0.095, y)));
        }
        return out.set(Math.sin(th) * r, y + HEAD_Y, Math.cos(th) * r * (1 + 0.03 * join));
      };
      var loop = [].concat(_toConsumableArray(us.map(function (u) {
        return {
          u: u,
          inner: false
        };
      })), _toConsumableArray(_toConsumableArray(us).reverse().map(function (u) {
        return {
          u: u,
          inner: true
        };
      })));
      grid(B.hair, {
        us: loop.map(function (_l, i) {
          return i;
        }),
        vs: range(0, 1, 24),
        wrapU: true,
        flip: true,
        at: function at(i, t, out) {
          var l = loop[Math.round(i)];
          return _at2(l.u, t, l.inner, out);
        },
        paint: function paint(i, t) {
          var l = loop[Math.round(i)];
          if (l.inner) return {
            c: shade(C.hairDark, 0.8)
          };
          return {
            c: mixCol(C.hairDark, C.hair, lerp(0.98, 0.65 + clump(l.u) * 0.35, smoothstep(0, 0.4, t)))
          };
        },
        weights: function weights(p) {
          return neckAt(p);
        },
        uv: function uv(i, t) {
          return [loop[Math.round(i)].u * 3, t * 3];
        }
      });
    }
    var braid = function braid(pts, r0, lobes, _weights2) {
      var path = new Path(pts, 40);
      var endT = 0.93;
      var _loop9 = function _loop9() {
        var t0 = _i61 / lobes * endT;
        var t1 = Math.min(endT + 0.01, (_i61 + 1.4) / lobes * endT);
        var r = r0 * (1 - t0 / endT * 0.4);
        var side = _i61 % 2 ? 1 : -1;
        var lobePath = new Path([0, 0.33, 0.66, 1].map(function (q) {
          var t = t0 + (t1 - t0) * q;
          return path.frame(t, 0, side * r * 0.35 * Math.sin(q * Math.PI), new THREE7.Vector3());
        }), 8);
        tube(B.hair, lobePath, {
          radius: function radius(t) {
            var env = Math.sin(Math.max(0, Math.min(1, t)) * Math.PI);
            return [r * 0.72 * env, r * 0.95 * env];
          },
          paint: function paint(t) {
            return {
              c: mixCol(C.hairDark, C.hairLight, 0.3 + Math.sin(t * Math.PI) * 0.35)
            };
          },
          weights: _weights2,
          seg: 7,
          steps: 6,
          uv: function uv(t, th) {
            return [th + side, t * 2];
          }
        });
      };
      for (var _i61 = 0; _i61 < lobes; _i61++) {
        _loop9();
      }
      var tie = path.point(endT);
      ellipsoid(B.hair, tie, [r0 * 0.42, r0 * 0.32, r0 * 0.42], function () {
        return {
          c: shade(C.hairDark, 0.6)
        };
      }, function (p) {
        return _weights2(p, endT);
      }, 8, 5);
      var end = path.point(1);
      var dir = end.clone().sub(tie).normalize();
      var tuft = new Path([tie, tie.clone().addScaledVector(dir, 0.025), tie.clone().addScaledVector(dir, 0.05)], 8);
      tube(B.hair, tuft, {
        radius: function radius(t) {
          return [r0 * 0.55 * (1 - t) + 1e-3, r0 * 0.6 * Math.sin(Math.min(1, t * 2 + 0.3) * 2) * (1 - t) + 1e-3];
        },
        paint: function paint() {
          return {
            c: C.hair
          };
        },
        weights: function weights(p) {
          return _weights2(p, 1);
        },
        seg: 7,
        steps: 5
      });
    };
    if (style === "braid" && !tuck) {
      var _pts = [hp(0, 0.09, -0.1), hp(0.01, 0.02, -0.125), hp(0.015, -0.1, -0.14), hp(0.012, -0.24, -0.15), hp(0.01, -0.34, -0.15)];
      braid(_pts, 0.021, 10, function (p) {
        return neckAt(p);
      });
    }
    if (style === "twin_braids" && !tuck) {
      var _loop0 = function _loop0() {
        var s = _arr9[_i62];
        var sx = m.shX * 0.72;
        var r0 = 0.016;
        var pts = [hp(s * 0.075, 0.08, -0.05), hp(s * 0.09, 0.02, -0.03), hp(s * sx, -0.06, 0.03), hp(s * (sx + 0.01), -0.16, 0.08), hp(s * (sx + 5e-3), -0.27, 0.095)];
        if (under) {
          var fall = new Path(pts, 40);
          pts = range(0, 1, 24).map(function (t) {
            var _a;
            var p = fall.point(t).clone();
            if (p.y < HEAD_Y - 0.06) {
              var front = -Infinity;
              for (var _i63 = 0, _arr0 = [-r0, 0, r0]; _i63 < _arr0.length; _i63++) {
                var dx = _arr0[_i63];
                for (var _i64 = 0, _arr1 = [-1.5 * r0, -0.5 * r0, 0.5 * r0, 1.5 * r0]; _i64 < _arr1.length; _i64++) {
                  var dy = _arr1[_i64];
                  front = Math.max(front, (_a = under.z(p.x + dx, p.y + dy)) != null ? _a : -Infinity);
                }
              }
              if (front > -Infinity) p.z = Math.max(p.z, front + r0 * 1.05 + 4e-3);
            }
            return p;
          });
        }
        braid(pts, r0, 9, function (p) {
          var y = p.y - HEAD_Y;
          var k = smoothstep(0.02, -0.08, y);
          return [BI.head, 1 - k, BI.spine, k];
        });
      };
      for (var _i62 = 0, _arr9 = [-1, 1]; _i62 < _arr9.length; _i62++) {
        _loop0();
      }
    }
    if (style === "ponytail" && !tuck) {
      head.shell(Math.PI, head.phiAt(Math.PI, 0.105), 2e-3, tmp);
      var root = hp(tmp.x, tmp.y, tmp.z + 0.014);
      var tie = root.clone().add(new THREE7.Vector3(0, -0.023, -0.027));
      var path = new Path([root, tie, hp(8e-3, -0.08, -0.195), hp(0.014, -0.21, -0.22), hp(-8e-3, -0.33, -0.215)], 40);
      tube(B.hair, path, {
        radius: function radius(t) {
          var gather = 0.72 + 0.28 * Math.sin(Math.min(1, t * 3) * Math.PI / 2);
          var taper = Math.pow(1 - t, 0.65);
          return [(0.03 * taper + 2e-3) * gather, (0.033 * taper + 2e-3) * gather];
        },
        paint: function paint(t, th) {
          return {
            c: mixCol(C.hairDark, C.hair, 0.72 + Math.sin(th * 7 + t) * 0.16)
          };
        },
        weights: function weights(p) {
          return neckAt(p);
        },
        seg: 20,
        steps: 28,
        uv: function uv(t, th) {
          return [th * 2, t * 3];
        }
      });
      ellipsoid(B.hair, tie, [0.027, 8e-3, 0.028], function () {
        return {
          c: C.accent
        };
      }, function () {
        return [BI.head, 1];
      }, 16, 8);
    }
    if ((style === "bun" || style === "half_up") && !tuck && !coveredCrown) {
      var c = hp(0, 0.165, -0.115);
      ellipsoid(B.hair, c, [0.042, 0.036, 0.034], function (_p2, n) {
        return {
          c: mixCol(C.hairDark, C.hairLight, 0.3 + n.y * 0.3)
        };
      }, function () {
        return [BI.head, 1];
      }, 14, 9, new THREE7.Euler(0.5, 0, 0));
      var _pts2 = [];
      for (var _i65 = 0; _i65 <= 10; _i65++) {
        var a = _i65 / 10 * Math.PI * 2.2;
        _pts2.push(new THREE7.Vector3(c.x + Math.cos(a) * 0.036, c.y + Math.sin(a) * 0.028 + 4e-3, c.z - 0.012 - Math.sin(a) * 0.012));
      }
      tube(B.hair, new Path(_pts2, 30), {
        radius: function radius(t) {
          return [0.011 * capsuleR(t, 0.1, 0.1), 0.012 * capsuleR(t, 0.1, 0.1)];
        },
        paint: function paint() {
          return {
            c: C.hair
          };
        },
        weights: function weights() {
          return [BI.head, 1];
        },
        seg: 7,
        steps: 18
      });
    }
    buildModernHair({
      B: B,
      head: head,
      C: C,
      look: look,
      m: m,
      style: style,
      female: female,
      tuck: tuck,
      coveredCrown: coveredCrown,
      pe: pe,
      thick: thick,
      neckAt: neckAt,
      tmp: tmp
    });
  }
  function buildModernHair(x) {
    var B = x.B,
      head = x.head,
      C = x.C,
      look = x.look,
      m = x.m,
      style = x.style,
      female = x.female,
      tuck = x.tuck,
      coveredCrown = x.coveredCrown,
      pe = x.pe,
      thick = x.thick,
      neckAt = x.neckAt,
      tmp = x.tmp;
    var rnd = function rnd(k) {
      var v = Math.sin(k * 91.7 + 17.3) * 43758.5453;
      return v - Math.floor(v);
    };
    var headW2 = function headW2() {
      return [BI.head, 1];
    };
    var scalp = function scalp(th, t, lift) {
      head.shell(th, pe(th) * t, thick(th, Math.min(1, t)) + lift, tmp);
      return hp(tmp.x, tmp.y, tmp.z);
    };
    var skullR = function skullR(th, y) {
      head.shell(th, head.phiAt(th, y), 0, tmp);
      return Math.hypot(tmp.x, tmp.z);
    };
    var envelope = function envelope(th, y) {
      var shoulder = Math.exp(-Math.pow((y + 0.125) / 0.075, 2));
      var rx = (0.18 + shoulder * 0.065) * m.w;
      var rz = 0.17;
      return 1 / Math.sqrt(Math.pow(Math.sin(th) / rx, 2) + Math.pow(Math.cos(th) / rz, 2)) + 0.016;
    };
    if ((style === "locs" || style === "box_braids") && !tuck) {
      var braids = style === "box_braids";
      var N = braids ? 50 : 46;
      var len = braids ? female ? -0.36 : -0.22 : female ? -0.26 : -0.17;
      var _loop1 = function _loop1() {
        var th0 = -Math.PI + (i + rnd(i) * 0.7) / N * Math.PI * 2;
        var a = Math.abs(th0),
          sg = th0 < 0 ? -1 : 1;
        var t0 = 0.25 + rnd(i + 3) * 0.65;
        var root = scalp(th0, t0, -1e-3);
        var phi = a < 1.25 ? sg * (1.3 + (1.25 - a) * 0.35) : th0;
        var yTop = 0.125;
        var r1 = skullR(phi, yTop) + 0.022 + rnd(i + 5) * 8e-3;
        var pts = [root];
        var mid = new THREE7.Vector3(Math.sin(phi) * r1 * 0.96, Math.max(root.y - HEAD_Y, yTop) + 0.012, Math.cos(phi) * r1 * 0.96);
        pts.push(hp(mid.x, mid.y, mid.z).lerp(root, 0.45));
        var L = len - rnd(i + 7) * 0.05 + (a < 1.6 ? 0.04 : 0);
        for (var _i66 = 0, _arr10 = [yTop - 0.01, lerp(yTop, L, 0.35), lerp(yTop, L, 0.7), L]; _i66 < _arr10.length; _i66++) {
          var y = _arr10[_i66];
          var r = Math.max(skullR(phi, Math.min(yTop, Math.max(y, 0.02))) + 0.02, r1 * (y > 0 ? 1 : 0.96));
          if (y < -0.025) r = Math.max(r, lerp(r, envelope(phi, y), smoothstep(-0.025, -0.095, y)));
          var swing = Math.sin(i * 2.3) * 0.012 * smoothstep(yTop, L, y);
          pts.push(hp(Math.sin(phi + swing) * r, y, Math.cos(phi + swing) * r));
        }
        var r0 = braids ? 6e-3 : 98e-4 + rnd(i + 9) * 22e-4;
        var tone = mixCol(C.hairDark, C.hair, 0.4 + rnd(i + 11) * 0.4);
        tube(B.hair, new Path(pts, 18), {
          radius: function radius(t) {
            var k = (braids ? 1 - t * 0.25 : 1 - t * 0.1) * capsuleR(t, 0.02, 0.06);
            return [r0 * k, r0 * k];
          },
          paint: function paint(t, th) {
            return {
              c: braids ? shade(tone, 0.82 + 0.28 * Math.abs(Math.sin(t * 70 + th))) : mixCol(tone, C.hairLight, smoothstep(0.6, 1, t) * 0.25 + 0.08 * Math.sin(t * 40 + th * 2))
            };
          },
          weights: function weights(p) {
            return neckAt(p);
          },
          seg: 6,
          steps: 14
        });
      };
      for (var i = 0; i < N; i++) {
        _loop1();
      }
    }
    if (style === "cornrows") {
      var rows2 = 9;
      for (var _i67 = 0; _i67 < rows2; _i67++) {
        var th = lerp(-0.62, 0.62, _i67 / (rows2 - 1));
        var pts = [];
        for (var _i68 = 0, _arr11 = [0.97, 0.8, 0.6, 0.4, 0.22, 0.1]; _i68 < _arr11.length; _i68++) {
          var t = _arr11[_i68];
          pts.push(scalp(th, t, 2e-3));
        }
        var back = Math.PI - th;
        for (var _i69 = 0, _arr12 = [0.1, 0.25, 0.45, 0.65, 0.85, 1]; _i69 < _arr12.length; _i69++) {
          var _t7 = _arr12[_i69];
          pts.push(scalp(back, _t7, 2e-3));
        }
        tube(B.hair, new Path(pts, 40), {
          radius: function radius(t) {
            return [45e-4 * capsuleR(t, 0.02, 0.04), 62e-4 * capsuleR(t, 0.02, 0.04)];
          },
          paint: function paint(t, th2) {
            return {
              c: shade(mixCol(C.hairDark, C.hair, 0.5), 0.75 + 0.35 * Math.abs(Math.sin(t * 90 + th2)))
            };
          },
          weights: headW2,
          seg: 6,
          steps: 30
        });
      }
    }
    if (style === "twists" && !coveredCrown) {
      var _N = 120;
      for (var _i70 = 0; _i70 < _N; _i70++) {
        var _th5 = -Math.PI + _i70 * 0.618034 % 1 * Math.PI * 2;
        var _t8 = 0.06 + rnd(_i70 + 21) * 0.86;
        if (Math.abs(_th5) < 0.8 && _t8 > 0.82) continue;
        var a0 = scalp(_th5, _t8, -3e-3);
        head.shell(_th5, pe(_th5) * _t8, 0.05, tmp);
        var out = hp(tmp.x, tmp.y, tmp.z).sub(a0).normalize();
        var L = 0.022 + rnd(_i70 + 33) * 0.016;
        var droop = new THREE7.Vector3(0, -1, 0).multiplyScalar(0.012 + 0.01 * smoothstep(0.2, 0.8, _t8));
        var mid = a0.clone().addScaledVector(out, L * 0.55).addScaledVector(droop, 0.3);
        var end = a0.clone().addScaledVector(out, L * 0.8).add(droop);
        tube(B.hair, new Path([a0, mid, end], 8), {
          radius: function radius(u) {
            return [72e-4 * capsuleR(u, 0.02, 0.35), 72e-4 * capsuleR(u, 0.02, 0.35)];
          },
          paint: function paint(u, th2) {
            return {
              c: shade(mixCol(C.hairDark, C.hair, 0.5), 0.78 + 0.32 * Math.abs(Math.sin(u * 18 + th2 * 2)))
            };
          },
          weights: headW2,
          seg: 6,
          steps: 5
        });
      }
    }
    if (style === "afro" && !coveredCrown) {
      var _loop10 = function _loop10(_i71) {
        var th = -Math.PI + _i71 * 0.618034 % 1 * Math.PI * 2;
        var t = 0.04 + (_i71 * 0.381966 + rnd(_i71) * 0.3) % 1 * 0.9;
        var p0 = scalp(th, t, -4e-3);
        var p1 = scalp(th + 0.05, t + 0.03, 0);
        var p2 = scalp(th + 0.02, t + 0.06, -4e-3);
        tube(B.hair, new Path([p0, p1, p2], 6), {
          radius: function radius(u) {
            return [75e-4 * capsuleR(u, 0.2, 0.2), 75e-4 * capsuleR(u, 0.2, 0.2)];
          },
          paint: function paint(u) {
            return {
              c: shade(mixCol(C.hairDark, C.hair, 0.5 + rnd(_i71 + 5) * 0.3), 0.8 + 0.3 * Math.sin(u * Math.PI))
            };
          },
          weights: headW2,
          seg: 5,
          steps: 4
        });
      };
      for (var _i71 = 0; _i71 < 150; _i71++) {
        _loop10(_i71);
      }
    }
    if (style === "high_pony" && !tuck) {
      head.shell(Math.PI, head.phiAt(Math.PI, 0.19), 4e-3, tmp);
      var root = hp(tmp.x, tmp.y, tmp.z + 0.01);
      var tie = root.clone().add(new THREE7.Vector3(0, 4e-3, -0.024));
      var path = new Path([root, tie, hp(6e-3, 0.17, -0.2), hp(0.012, 0.04, -0.215), hp(-6e-3, female ? -0.12 : -0.05, -0.19)], 40);
      tube(B.hair, path, {
        radius: function radius(t) {
          var gather = 0.72 + 0.28 * Math.sin(Math.min(1, t * 3) * Math.PI / 2);
          var taper = Math.pow(1 - t, 0.65);
          return [(0.026 * taper + 2e-3) * gather, (0.03 * taper + 2e-3) * gather];
        },
        paint: function paint(t, th) {
          return {
            c: mixCol(C.hairDark, C.hair, 0.72 + Math.sin(th * 7 + t) * 0.16)
          };
        },
        weights: function weights(p) {
          return p.y - HEAD_Y > 0.12 ? [BI.head, 1] : neckAt(p);
        },
        seg: 18,
        steps: 26
      });
      ellipsoid(B.hair, tie, [0.024, 8e-3, 0.025], function () {
        return {
          c: C.accent
        };
      }, headW2, 14, 8, new THREE7.Euler(-0.6, 0, 0));
    }
    if (style === "man_bun" && !tuck && !coveredCrown) {
      head.shell(Math.PI, head.phiAt(Math.PI, 0.2), 0.012, tmp);
      var c = hp(tmp.x, tmp.y + 0.01, tmp.z - 0.018);
      ellipsoid(B.hair, c, [0.034, 0.031, 0.031], function (_p2, n) {
        return {
          c: mixCol(C.hairDark, C.hairLight, 0.25 + n.y * 0.3)
        };
      }, headW2, 14, 9, new THREE7.Euler(0.3, 0, 0));
      var _pts3 = [];
      for (var _i72 = 0; _i72 <= 10; _i72++) {
        var a = _i72 / 10 * Math.PI * 2.2;
        _pts3.push(new THREE7.Vector3(c.x + Math.cos(a) * 0.028, c.y + Math.sin(a) * 0.022 + 3e-3, c.z - 8e-3 - Math.sin(a) * 0.01));
      }
      tube(B.hair, new Path(_pts3, 30), {
        radius: function radius(t) {
          return [9e-3 * capsuleR(t, 0.1, 0.1), 0.01 * capsuleR(t, 0.1, 0.1)];
        },
        paint: function paint() {
          return {
            c: C.hair
          };
        },
        weights: headW2,
        seg: 7,
        steps: 18
      });
    }
    void look;
  }
  function buildMouth(B, head, lipC) {
    var f = head.f;
    if (head.s.child > 0.9) return;
    var W = f.mouthW;
    var zc = f.mouthZ - 16e-4;
    var arch = function arch(x) {
      return zc - Math.pow(x / (W * 1.15), 2) * 0.013;
    };
    var jawW = function jawW(y) {
      var k = smoothstep(f.mouthY + 2e-3, f.mouthY - 2e-3, y - HEAD_Y);
      return [BI.head, 1 - k, BI.jaw, k];
    };
    var dark = mixCol(lipC, col("#1a0b0a"), 0.82);
    ellipsoid(B.skin, hp(0, f.mouthY - 3e-3, zc - 0.015), [-W * 1.15, 0.013, 0.019], function (p) {
      return {
        c: mixCol(dark, lipC, smoothstep(zc - 0.01, zc, p.z) * 0.25),
        c2: dark
      };
    }, function (p) {
      return jawW(p.y);
    }, 14, 10);
    var tongue = mixCol(lipC, col("#b8505a"), 0.35);
    ellipsoid(B.skin, hp(0, f.mouthY - 62e-4, zc - 0.012), [W * 0.72, 35e-4, 0.011], function (_p2, n) {
      return {
        c: shade(tongue, 0.75 + n.y * 0.25),
        c2: tongue
      };
    }, function () {
      return [BI.jaw, 1];
    }, 12, 8);
    var ivory = col("#ece2cc");
    var gum = mixCol(lipC, col("#d0706a"), 0.4);
    var row = function row(top2, bottom, back, lower) {
      return grid(B.skin, {
        us: range(-1, 1, 40),
        vs: range(0, 1, 4),
        at: function at(u, t, out) {
          var x = u * W * 0.98;
          var scallop = Math.abs(Math.cos(u * Math.PI * 4)) * 35e-5 * (t === 1 ? 1 : 0);
          var y = lerp(top2, bottom, t) + (lower ? -scallop : scallop);
          return hp(x, y, arch(x) - back, out);
        },
        paint: function paint(u, t) {
          var gap = Math.exp(-Math.pow(Math.sin(u * Math.PI * 4) / 0.14, 2)) * 0.35;
          var c = shade(ivory, 1 - gap - smoothstep(0.35, 1, Math.abs(u)) * 0.45);
          c = mixCol(c, gum, smoothstep(0.82, 1, 1 - t));
          return {
            c: c,
            c2: c
          };
        },
        weights: function weights() {
          return lower ? [BI.jaw, 1] : [BI.head, 1];
        },
        uv: function uv() {
          return BODY_UV;
        }
      });
    };
    row(f.mouthY + 65e-4, f.mouthY - 24e-4, 0, false);
    row(f.mouthY - 62e-4, f.mouthY + 4e-4, 16e-4, true);
  }
  function neckRadius(s, y) {
    var t = (y - 1.43) / 0.23;
    return (s.female ? 0.047 : 0.056) * (1 - s.child * 0.1) * (1.1 - Math.sin(t * Math.PI) * 0.14 - smoothstep(0.45, 0.85, t) * 0.12);
  }
  var neckZ = function neckZ(y) {
    return -0.012 + (y - 1.43) / 0.23 * 4e-3;
  };
  function buildBeard(B, head, C, style) {
    if (style === "none" || style === "stubble") return;
    var f = head.f;
    var beardC = mixCol(C.hair, C.hairDark, 0.3);
    var tmp = new THREE7.Vector3();
    var full = style === "full" || style === "forked";
    var joined = style !== "moustache";
    var reach = f.mouthW + (full ? 9e-3 : 7e-3);
    var LOCKS = 6;
    var top2 = f.noseBaseY - 16e-4,
      bottom = f.mouthY + f.lipUp * 0.45;
    var mid = (top2 + bottom) / 2,
      half = Math.max(3e-3, (top2 - bottom) / 2);
    var _loop11 = function _loop11() {
      var s = _arr13[_i73];
      var _loop12 = function _loop12() {
        var q = k / (LOCKS - 1);
        var x0 = lerp(-15e-4, reach * 0.45, q),
          x1 = reach * lerp(0.5, 1, q);
        var y0 = mid - half * 0.1 + Math.sin(k * 2.1) * half * 0.12;
        var droop = (joined ? lerp(3e-3, 9e-3, q) : lerp(4e-3, 0.012, q)) + (y0 - bottom) * 0.35;
        var pts = [0, 0.4, 0.75, 1].map(function (t) {
          var x = s * lerp(x0, x1, t);
          var y = y0 - t * t * droop;
          return hp(x, y, head.frontZ(x, y) + 13e-4 + (1 - q) * 8e-4 - t * t * 12e-4);
        });
        var tone = mixCol(beardC, k % 2 ? C.hairDark : C.hairLight, 0.1 + 0.06 * Math.sin(k * 2.3 + s));
        tube(B.hair, new Path(pts, 12, new THREE7.Vector3(0, 0, 1)), {
          radius: function radius(t) {
            var r = capsuleR(t, lerp(0.04, 0.18, q), 0.12) * (1 - t * 0.5) * lerp(1, 0.8, q);
            return [26e-4 * r, half * (full ? 1.05 : 0.9) * r];
          },
          paint: function paint(t) {
            return {
              c: mixCol(tone, C.hairLight, 0.1 * t)
            };
          },
          weights: function weights(p) {
            return faceWeights(p, f);
          },
          seg: 7,
          steps: 9
        });
      };
      for (var k = 0; k < LOCKS; k++) {
        _loop12();
      }
    };
    for (var _i73 = 0, _arr13 = [-1, 1]; _i73 < _arr13.length; _i73++) {
      _loop11();
    }
    if (style === "moustache") return;
    var depth = style === "short" ? 75e-4 : 0.016;
    var hang = style === "short" ? 6e-3 : style === "forked" ? 0.05 : 0.038;
    var topY = function topY(theta) {
      var a = Math.abs(theta);
      var y;
      if (a < 0.28) y = f.mouthY - 85e-4 - (0.28 - a) * 0.012;else if (a < 0.55) y = lerp(f.mouthY - 85e-4, f.mouthY + 2e-3, smoothstep(0.28, 0.55, a));else if (a < 1.1) y = lerp(f.mouthY + 2e-3, 0.08, smoothstep(0.55, 1.1, a));else y = lerp(0.08, 0.13, smoothstep(1.1, 1.5, a));
      return y + (Math.sin(theta * 13 + 0.4) * 0.55 + Math.sin(theta * 23 + 1.3) * 0.45) * 2e-3 * smoothstep(0.42, 0.7, a);
    };
    grid(B.hair, {
      us: range(-1.62, 1.62, 48),
      vs: [0, 0.025, 0.06, 0.11, 0.17].concat(_toConsumableArray(range(0.25, 1, 9))),
      at: function at(theta, t, out) {
        var phiTop = head.phiAt(theta, topY(theta));
        var phi = lerp(phiTop, Math.PI * 0.93, t);
        head.point(theta, phi, tmp);
        var a = Math.abs(theta);
        var front = Math.cos(Math.min(a, Math.PI / 2));
        var th = depth * (0.04 + 0.96 * smoothstep(0, 0.4, t)) * (0.6 + 0.4 * front) * smoothstep(1.62, 1.35, a);
        var nrm = new THREE7.Vector3(tmp.x, (tmp.y - 0.1) * 0.6, tmp.z).normalize();
        tmp.addScaledVector(nrm, th + lerp(7e-4, 12e-4, smoothstep(0, 0.2, t)));
        var tufts = 1 + (full ? 0.14 : 0.3) * (Math.sin(theta * 19 + 0.7) * 0.6 + Math.sin(theta * 37) * 0.4) * smoothstep(0.75, 1, t);
        var drop = hang * Math.pow(smoothstep(0.3, 1, t), 1.3) * Math.pow(front, 2) * tufts;
        tmp.y -= drop;
        tmp.z += drop * 0.35;
        if (style === "forked") tmp.y -= drop * 0.45 * Math.abs(Math.sin(theta * 6)) * front;
        return hp(tmp.x, tmp.y, tmp.z, out);
      },
      paint: function paint(theta, t) {
        return {
          c: mixCol(mixCol(beardC, C.skin, smoothstep(0.17, 0, t) * 0.5), C.hairLight, Math.exp(-Math.pow((t - 0.45) / 0.2, 2)) * 0.25 * Math.cos(theta))
        };
      },
      weights: function weights(p) {
        return faceWeights(p, f);
      },
      uv: function uv(theta, t) {
        return [theta * 2, t];
      }
    });
  }
  var FOREARM = new Profile([[WRIST_Y, 0.027], [WRIST_Y + 0.08, 0.035], [EL_Y - 0.06, 0.042], [EL_Y, 0.042], [EL_Y + 0.06, 0.046]]);
  var forearmFlat = function forearmFlat(y) {
    return lerp(0.76, 0.92, smoothstep(WRIST_Y, WRIST_Y + 0.07, y));
  };
  var wristShare = function wristShare(y) {
    return smoothstep(WRIST_Y + 0.045, WRIST_Y - 0.014, y);
  };
  var superCos = function superCos(a, n) {
    return Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 2 / n);
  };
  var superSin = function superSin(a, n) {
    return Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), 2 / n);
  };
  function buildHands(B, m, C) {
    var skinC = C.skin;
    var knuckle = mixCol(skinC, col("#c07060"), 0.14);
    var palmC = mixCol(skinC, col("#d08a78"), 0.1);
    var nail = mixCol(skinC, col("#f4dcd2"), 0.36);
    var nailTip = mixCol(nail, col("#ffffff"), 0.14);
    var sc = m.w;
    var hand = handSculpt();
    var HB = HAND_BONES;
    var pos = hand.positions,
      nrm = hand.normals;
    var count = pos.length / 3;
    var tips = FINGERS.map(function (_, i) {
      return fingerJoints(i, 1);
    });
    var thumb = thumbJoints(1);
    var NAIL_FINGER = new THREE7.Vector3(1, 0, 0);
    var NAIL_THUMB = new THREE7.Vector3(0.45, 0, 0.9).normalize();
    var _loop13 = function _loop13() {
      var s = _arr14[_i74];
      var L = s === 1 ? "L" : "R";
      var x0 = s * m.shX;
      var W0 = WRIST_Y;
      var map = [];
      map[HB.el] = s === 1 ? BI.elL : BI.elR;
      map[HB.wr] = BI["wr".concat(L)];
      FINGERS.forEach(function (f, i) {
        map[HB.finger[i]] = BI["f".concat(f.k).concat(L)];
        map[HB.finger2[i]] = BI["f".concat(f.k, "2").concat(L)];
      });
      map[HB.th] = BI["th".concat(L)];
      map[HB.th2] = BI["th2".concat(L)];
      var b = B.skin;
      var base = b.vertexCount;
      var p = new THREE7.Vector3(),
        n = new THREE7.Vector3(),
        d = new THREE7.Vector3();
      for (var v = 0; v < count; v++) {
        p.set(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]);
        n.set(nrm[v * 3], nrm[v * 3 + 1], nrm[v * 3 + 2]);
        var c = skinC;
        var back = n.x,
          palmSide = -n.x;
        var nailK = -1;
        var nailOn = function nailOn(j, tip, r, face) {
          var axis = d.copy(tip).sub(j);
          var len = axis.length();
          axis.divideScalar(len);
          var rel = p.clone().sub(j);
          var along = rel.dot(axis) / len;
          var radial = rel.addScaledVector(axis, -rel.dot(axis));
          var dist = radial.length();
          if (along < 0.3 || along > 1.02 || dist < r * 0.55 || dist > r * 1.6) return -1;
          return radial.divideScalar(dist).dot(face) > 0.72 ? along : -1;
        };
        for (var i = 0; i < 4 && nailK < 0; i++) nailK = nailOn(tips[i][2], tips[i][3], FINGERS[i].r * 0.8, NAIL_FINGER);
        if (nailK < 0) nailK = nailOn(thumb[2], thumb[3], 85e-4, NAIL_THUMB);
        if (nailK >= 0) c = nailK > 0.93 ? nailTip : nailK < 0.36 ? mixCol(skinC, knuckle, 0.7) : nail;else if (back > 0.3 && p.y < -0.06 && p.y > -0.09) c = mixCol(skinC, knuckle, smoothstep(-0.06, -0.077, p.y) * 0.6);else if (palmSide > 0.35 && p.y < -4e-3 && p.y > -0.085) c = palmC;
        var X = s * p.x * sc,
          Z = p.z * sc;
        var Y = W0 + p.y * sc;
        var k = smoothstep(-0.02, 6e-3, p.y);
        var nx = s * n.x,
          ny = n.y,
          nz = n.z;
        if (k > 0) {
          var rz = FOREARM.at(Y) * m.w * 1.012,
            rx = rz * forearmFlat(Y);
          var e = Math.hypot(X / rx, Z / rz) || 1;
          X = lerp(X, X / e, k);
          Z = lerp(Z, Z / e, k);
          var ex = X / (rx * rx),
            ez = Z / (rz * rz),
            el = Math.hypot(ex, ez) || 1;
          nx = lerp(nx, ex / el, k);
          ny = lerp(ny, 0, k);
          nz = lerp(nz, ez / el, k);
          var nl = Math.hypot(nx, ny, nz) || 1;
          nx /= nl;
          ny /= nl;
          nz /= nl;
        }
        b.pos.push(x0 + X, Y, Z);
        b.nrm.push(nx, ny, nz);
        b.col.push(c.r, c.g, c.b);
        b.col2.push(c.r, c.g, c.b);
        b.kind.push(0);
        b.uv.push(BODY_UV[0], BODY_UV[1]);
        var wr = wristShare(W0 + p.y * sc);
        var w = [map[HB.el], 1 - wr];
        for (var k2 = 0; k2 < 4; k2++) {
          var wt = hand.skinWeight[v * 4 + k2];
          if (wt > 0) w.push(map[hand.skinIndex[v * 4 + k2]], wt * wr);
        }
        pushWeights(b, w);
      }
      var idx = hand.indices;
      for (var t = 0; t < idx.length; t += 3) {
        if (s === 1) b.idx.push(base + idx[t], base + idx[t + 1], base + idx[t + 2]);else b.idx.push(base + idx[t], base + idx[t + 2], base + idx[t + 1]);
      }
    };
    for (var _i74 = 0, _arr14 = [1, -1]; _i74 < _arr14.length; _i74++) {
      _loop13();
    }
  }
  function buildLegs(B, m, C, foot, hoseKind, showThigh, hose) {
    var lo = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : {};
    var _a;
    var w = m.w;
    var _loop14 = function _loop14() {
      var s = _arr15[_i75];
      var x0 = s * m.hipX;
      if (!lo.noHose) {
        var top2 = showThigh ? PELVIS_Y + 0.04 : KNEE_Y + 0.14;
        var leg = new Profile([[0.06, 0.036], [0.12, 0.04], [0.3, 0.056], [0.4, 0.053], [KNEE_Y, 0.052], [0.62, 0.064], [0.8, 0.074], [PELVIS_Y, 0.08], [PELVIS_Y + 0.05, 0.07]]);
        var knee = range(KNEE_Y - 0.08, KNEE_Y + 0.08, 12);
        var legRows = (showThigh ? [0.06, 0.12, 0.2, 0.28, 0.36].concat(_toConsumableArray(knee), [0.56, 0.64, 0.72, 0.8, 0.86, top2]) : [0.06, 0.12, 0.2, 0.28, 0.36].concat(_toConsumableArray(knee.filter(function (y) {
          return y < top2 - 0.01;
        })), [top2])).sort(function (a, b) {
          return a - b;
        });
        grid(B.garment, {
          us: around(12),
          vs: legRows,
          wrapU: true,
          flip: true,
          at: function at(th, y, out) {
            var r = leg.at(y) * (y > 0.5 ? w : 1);
            var wr = 1 + (y < 0.16 ? 0.05 * Math.sin(th * 5 + y * 90) : 0);
            return out.set(x0 + Math.sin(th) * r * wr - (y > 0.5 ? s * 4e-3 : 0), y, Math.cos(th) * r * 1.05 * wr + (y < 0.4 && y > 0.12 ? -6e-3 : 0));
          },
          paint: function paint() {
            return {
              c: hose,
              kind: hoseKind
            };
          },
          weights: function weights(p) {
            return footWeights(p, s);
          }
        });
        if (showThigh && s === 1) {
          grid(B.garment, {
            us: around(16),
            vs: range(0.8, PELVIS_Y + 0.08, 4),
            wrapU: true,
            flip: true,
            at: function at(th, y, out) {
              var k = smoothstep(0.8, 0.9, y);
              var rx = lerp(0.12, 0.165, k) * w;
              return out.set(Math.sin(th) * rx, y, Math.cos(th) * lerp(0.08, 0.12, k) * w);
            },
            paint: function paint() {
              return {
                c: hose,
                kind: hoseKind
              };
            },
            weights: function weights() {
              return [BI.pelvis, 1];
            }
          });
        }
      }
      var lowCut = foot === "shoes" || foot === "poulaines" || foot === "sneakers" || foot === "dress_shoes";
      var tall = foot === "tall_boots" ? 0.42 : foot === "boots" ? 0.3 : foot === "work_boots" ? 0.19 : 0.1;
      var lc = (_a = lo.upper) != null ? _a : foot === "poulaines" ? C.leatherDark : foot === "tall_boots" ? col("#2a1d16") : C.leather;
      var shaft = new Profile([[0.02, 0.046], [0.1, 0.044], [0.2, 0.058], [0.3, 0.064], [0.42, 0.06]]);
      if (!lowCut) {
        grid(B.shoes, {
          us: around(12),
          vs: range(0.03, tall, 6),
          wrapU: true,
          flip: true,
          at: function at(th, y, out) {
            var r = shaft.at(y) + 4e-3;
            return out.set(x0 + Math.sin(th) * r, y, Math.cos(th) * r * 1.06 - 4e-3);
          },
          paint: function paint(_t, y) {
            return {
              c: y < 0.045 ? shade(lc, 0.6) : lc,
              kind: KIND.leather
            };
          },
          weights: function weights(p) {
            return footWeights(p, s);
          }
        });
        var cuffC = foot === "work_boots" ? shade(lc, 0.7) : mixCol(lc, col("#a07048"), 0.35);
        if (foot === "work_boots") grid(B.shoes, {
          us: around(12),
          vs: [tall - 0.02, tall, tall + 6e-3, tall - 0.01],
          wrapU: true,
          flip: true,
          at: function at(th, y, out) {
            var r = shaft.at(tall) + 8e-3 + (y > tall ? 2e-3 : 0);
            return out.set(x0 + Math.sin(th) * r, y, Math.cos(th) * r * 1.06 - 4e-3);
          },
          paint: function paint() {
            return {
              c: cuffC,
              kind: KIND.leather
            };
          },
          weights: function weights(p) {
            return footWeights(p, s);
          }
        });else grid(B.shoes, {
          us: around(12),
          vs: [tall - 0.065, tall - 0.05, tall - 0.01, tall + 8e-3, tall + 2e-3, tall - 0.02],
          wrapU: true,
          flip: true,
          at: function at(th, y, out) {
            var k = (y - (tall - 0.065)) / 0.07;
            var r = shaft.at(tall) + 0.012 + Math.sin(Math.max(0, Math.min(1, k)) * Math.PI) * 4e-3 + (Math.cos(th) > 0.6 ? 4e-3 : 0);
            return out.set(x0 + Math.sin(th) * r, y, Math.cos(th) * r * 1.06 - 4e-3);
          },
          paint: function paint() {
            return {
              c: cuffC,
              kind: KIND.leather
            };
          },
          weights: function weights(p) {
            return footWeights(p, s);
          }
        });
      }
      var pointed = foot === "poulaines";
      var heelZ = -0.064,
        toeZ = pointed ? 0.2 : 0.138;
      var half = new Profile(pointed ? [[0, 0.018], [0.08, 0.029], [0.3, 0.033], [0.55, 0.039], [0.68, 0.04], [0.82, 0.028], [0.93, 0.013], [1, 4e-3]] : [[0, 0.016], [0.06, 0.028], [0.25, 0.032], [0.5, 0.037], [0.7, 0.044], [0.82, 0.041], [0.92, 0.031], [0.98, 0.016], [1, 6e-3]]);
      var upper = new Profile(pointed ? [[0, 0.04], [0.06, 0.078], [0.22, 0.1], [0.42, 0.088], [0.6, 0.058], [0.8, 0.036], [1, 0.024]] : [[0, 0.04], [0.06, 0.078], [0.25, 0.104], [0.45, 0.09], [0.66, 0.062], [0.85, 0.05], [0.96, 0.038], [1, 0.03]]);
      var sole = foot === "sneakers" ? 0.022 : foot === "work_boots" ? 0.018 : 0.012;
      var lift = function lift(v) {
        return smoothstep(0.86, 1, v) * (pointed ? 0.022 : 0.01);
      };
      var along = function along(v) {
        return heelZ + (toeZ - heelZ) * v;
      };
      var cxAt = function cxAt(v) {
        return x0 + s * 6e-3 * v;
      };
      var footVs = range(0, 1, 18);
      grid(B.shoes, {
        us: around(16),
        vs: footVs,
        wrapU: true,
        flip: true,
        at: function at(th, v, out) {
          var bot = sole + lift(v);
          var tp = Math.max(bot + 0.01, upper.at(v) + lift(v) * 0.5);
          var cy = (bot + tp) / 2,
            hh = (tp - bot) / 2;
          var cy2 = Math.cos(th);
          var ys = cy2 < 0 ? superCos(th, 4) : superCos(th, 2);
          var xs = superSin(th, cy2 < 0 ? 4 : 2);
          var endK = Math.sqrt(Math.max(0, 1 - Math.pow((v - 0.5) / 0.5, 6)));
          return out.set(cxAt(v) + xs * half.at(v) * endK, cy + ys * hh * Math.max(0.35, endK), along(v));
        },
        paint: function paint(th, v) {
          return {
            c: Math.cos(th) < -0.6 ? shade(lc, 0.75) : v > 0.82 && Math.cos(th) > 0.3 ? shade(lc, 1.08) : lc,
            kind: KIND.leather
          };
        },
        weights: function weights(p) {
          return footWeights(p, s);
        }
      });
      var heelBlock = foot === "boots" || foot === "tall_boots" || foot === "work_boots" ? 0.012 : foot === "dress_shoes" ? 8e-3 : 0;
      grid(B.shoes, {
        us: around(16),
        vs: footVs,
        wrapU: true,
        flip: true,
        at: function at(th, v, out) {
          var endK = Math.sqrt(Math.max(0, 1 - Math.pow((v - 0.5) / 0.5, 8)));
          var hb = heelBlock * (1 - smoothstep(0.24, 0.3, v));
          var yTop = sole + 2e-3 + lift(v) + hb * 0.2,
            yBot = lift(v) * 0.9;
          var c = Math.cos(th);
          var y = c > 0 ? yTop : yBot - (c < -0.2 ? hb : 0);
          return out.set(cxAt(v) + superSin(th, 6) * (half.at(v) + 4e-3) * endK, y, along(v) + (v < 0.02 ? -3e-3 : 0));
        },
        paint: function paint() {
          var _a2;
          return {
            c: (_a2 = lo.sole) != null ? _a2 : shade(lc, 0.45),
            kind: KIND.leather
          };
        },
        weights: function weights(p) {
          return footWeights(p, s);
        }
      });
      if (foot === "shoes" || foot === "poulaines") {
        grid(B.shoes, {
          us: around(14),
          vs: [0.05, 0.075, 0.1],
          wrapU: true,
          flip: true,
          at: function at(th, y, out) {
            var r = 0.043 + (y - 0.05) * 0.1;
            return out.set(x0 + Math.sin(th) * r, y, Math.cos(th) * r * 1.08 - 8e-3);
          },
          paint: function paint() {
            return {
              c: lc,
              kind: KIND.leather
            };
          },
          weights: function weights(p) {
            return footWeights(p, s);
          }
        });
      }
    };
    for (var _i75 = 0, _arr15 = [1, -1]; _i75 < _arr15.length; _i75++) {
      _loop14();
    }
  }
  function buildBareFeet(B, m, C) {
    var skinC = C.skin;
    var soleC = mixCol(skinC, col("#efc2b2"), 0.22);
    var knuckle = mixCol(skinC, col("#c07060"), 0.12);
    var nail = mixCol(skinC, col("#f2d4c8"), 0.32);
    var fs = Math.sqrt(m.w);
    var heelZ = -0.06,
      endZ = 0.094;
    var half = new Profile([[0, 0.014], [0.06, 0.027], [0.2, 0.034], [0.32, 0.034], [0.5, 0.032], [0.7, 0.038], [0.86, 0.042], [0.95, 0.04], [1, 0.03]]);
    var upper = new Profile([[0, 0.03], [0.07, 0.056], [0.2, 0.084], [0.32, 0.082], [0.55, 0.06], [0.78, 0.038], [0.92, 0.03], [1, 0.024]]);
    var _loop15 = function _loop15() {
      var s = _arr16[_i76];
      var x0 = s * m.hipX;
      var w = function w(p) {
        return footWeights(p, s);
      };
      var along = function along(v) {
        return heelZ + (endZ - heelZ) * v;
      };
      grid(B.feet, {
        us: around(20),
        vs: range(0, 1, 20),
        wrapU: true,
        flip: true,
        at: function at(th, v, out) {
          var c = Math.cos(th),
            sn = Math.sin(th);
          var inner = -sn * s > 0;
          var endK = Math.sqrt(Math.max(0, 1 - Math.pow((v - 0.5) / 0.5, 6)));
          var bot = 4e-3;
          if (inner && c < 0) bot += 0.011 * Math.abs(sn) * Math.sin(Math.PI * Math.min(1, Math.max(0, (v - 0.2) / 0.5)));
          var top2 = upper.at(v) * (inner ? 1.04 : 0.96);
          var cy = (bot + top2) / 2,
            hh = (top2 - bot) / 2;
          var ys = c < 0 ? superCos(th, 3.6) : superCos(th, 2.1);
          var xs = superSin(th, c < 0 ? 3.6 : 2.1);
          return out.set(x0 + s * 4e-3 * v + xs * half.at(v) * fs * endK, cy + ys * hh * Math.max(0.3, endK), along(v));
        },
        paint: function paint(th, v) {
          return {
            c: Math.cos(th) < -0.55 ? soleC : v > 0.82 && Math.cos(th) > 0.4 ? mixCol(skinC, knuckle, 0.5) : skinC
          };
        },
        weights: w,
        uv: function uv() {
          return BODY_UV;
        }
      });
      var toes = [{
        x: -0.0235,
        z: 0.082,
        L: 0.033,
        r: 0.0112
      }, {
        x: -65e-4,
        z: 0.084,
        L: 0.027,
        r: 78e-4
      }, {
        x: 75e-4,
        z: 0.08,
        L: 0.024,
        r: 74e-4
      }, {
        x: 0.0195,
        z: 0.073,
        L: 0.021,
        r: 7e-3
      }, {
        x: 0.0305,
        z: 0.063,
        L: 0.017,
        r: 66e-4
      }];
      var _iterator20 = _createForOfIteratorHelper(toes.entries()),
        _step20;
      try {
        var _loop16 = function _loop16() {
          var _step20$value = _slicedToArray(_step20.value, 2),
            i = _step20$value[0],
            t = _step20$value[1];
          var tx = x0 + s * t.x * fs;
          var r = t.r * fs;
          var z0 = t.z,
            L = t.L;
          var splay = s * (i - 1) * 12e-4;
          var pts = [new THREE7.Vector3(tx, 0.022, z0 - 0.02), new THREE7.Vector3(tx, 0.019, z0), new THREE7.Vector3(tx + splay * 0.5, 0.017, z0 + L * 0.5), new THREE7.Vector3(tx + splay, r * 0.95 + 1e-3, z0 + L)];
          tube(B.feet, new Path(pts, 14, new THREE7.Vector3(0, 1, 0)), {
            radius: function radius(u) {
              var k = lerp(1, 0.94, u) * Math.pow(capsuleR(u, 0.02, 0.42), 0.8) * (1 + 0.05 * Math.exp(-Math.pow((u - 0.5) / 0.08, 2)));
              return [r * k * 0.8, r * k * (i === 0 ? 1.1 : 1)];
            },
            paint: function paint(u, th) {
              return {
                c: u > 0.7 && u < 0.97 && Math.cos(th) > 0.6 ? nail : u > 0.44 && u < 0.56 && Math.cos(th) > 0.5 ? mixCol(skinC, knuckle, 0.4) : skinC
              };
            },
            weights: w,
            seg: 8,
            steps: 9,
            uv: function uv() {
              return BODY_UV;
            }
          });
        };
        for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
          _loop16();
        }
      } catch (err) {
        _iterator20.e(err);
      } finally {
        _iterator20.f();
      }
    };
    for (var _i76 = 0, _arr16 = [1, -1]; _i76 < _arr16.length; _i76++) {
      _loop15();
    }
  }
  function buildForearms(B, m, C, from) {
    var _loop17 = function _loop17() {
      var s = _arr17[_i77];
      var x0 = s * m.shX;
      var prof = FOREARM;
      grid(B.skin, {
        us: around(14),
        vs: [WRIST_Y - 0.02, WRIST_Y - 8e-3, WRIST_Y].concat(_toConsumableArray(_toConsumableArray(new Set([].concat(_toConsumableArray(range(WRIST_Y + 0.02, from, 9)), _toConsumableArray(range(EL_Y - 0.08, Math.min(from, EL_Y + 0.08), 12).filter(function (y) {
          return y < from - 5e-3;
        }))))).sort(function (a, b) {
          return a - b;
        }))),
        wrapU: true,
        flip: true,
        at: function at(th, y, out) {
          var r = prof.at(Math.max(WRIST_Y, y)) * m.w * (1 - 0.4 * smoothstep(WRIST_Y - 2e-3, WRIST_Y - 0.02, y));
          return out.set(x0 + Math.sin(th) * r * forearmFlat(y), y, Math.cos(th) * r);
        },
        paint: function paint() {
          return {
            c: C.skin
          };
        },
        weights: function weights(p) {
          var wr = wristShare(p.y);
          if (wr <= 0) return armWeights(p, s);
          return [s === 1 ? BI.elL : BI.elR, 1 - wr, s === 1 ? BI.wrL : BI.wrR, wr];
        },
        uv: function uv() {
          return BODY_UV;
        }
      });
    };
    for (var _i77 = 0, _arr17 = [1, -1]; _i77 < _arr17.length; _i77++) {
      _loop17();
    }
  }
  var SHAPE = {
    jaw: 0.5,
    nose: 0.5,
    female: true,
    child: 0,
    width: 0.5,
    length: 0.5,
    cheeks: 0.5,
    age: 0,
    lips: 0.5,
    eyeShape: 0.5,
    brow: 0.5,
    jawAngle: 0.5,
    chin: 0.5,
    chinWidth: 0.5,
    noseWidth: 0.5,
    noseBridge: 0.5,
    noseTip: 0.5,
    cheekFullness: 0.5
  };
  function hash(i, j, k) {
    var h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 2147483647);
    h = Math.imul(h ^ h >>> 13, 1274126177);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  }
  var Stroke = function () {
    function Stroke(pts, w, k) {
      _classCallCheck(this, Stroke);
      __publicField(this, "pts");
      __publicField(this, "w");
      __publicField(this, "k");
      __publicField(this, "lens", []);
      __publicField(this, "total", 0);
      __publicField(this, "box");
      this.pts = pts;
      this.w = w;
      this.k = k;
      for (var i = 0; i + 1 < pts.length; i++) {
        var l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        this.lens.push(l);
        this.total += l;
      }
      var m = w * 3;
      this.box = [Math.min.apply(Math, _toConsumableArray(pts.map(function (p) {
        return p[0];
      }))) - m, Math.max.apply(Math, _toConsumableArray(pts.map(function (p) {
        return p[0];
      }))) + m, Math.min.apply(Math, _toConsumableArray(pts.map(function (p) {
        return p[1];
      }))) - m, Math.max.apply(Math, _toConsumableArray(pts.map(function (p) {
        return p[1];
      }))) + m];
    }
    return _createClass(Stroke, [{
      key: "at",
      value: function at(px, py) {
        var taper = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0.25;
        var b = this.box;
        if (px < b[0] || px > b[1] || py < b[2] || py > b[3]) return 0;
        var best = 1e9;
        var along = 0;
        var acc = 0;
        var pts = this.pts;
        for (var i = 0; i + 1 < pts.length; i++) {
          var ax = pts[i][0];
          var ay = pts[i][1];
          var vx = pts[i + 1][0] - ax;
          var vy = pts[i + 1][1] - ay;
          var t = clamp012(((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy || 1));
          var d = Math.hypot(px - (ax + vx * t), py - (ay + vy * t));
          if (d < best) {
            best = d;
            along = (acc + t * this.lens[i]) / (this.total || 1);
          }
          acc += this.lens[i];
        }
        if (best > this.w * 3) return 0;
        return Math.exp(-Math.pow(best / this.w, 2)) * smoothstep(0, taper, along) * smoothstep(1, 1 - taper, along) * this.k;
      }
    }]);
  }();
  function paintFaceTexture(size, xAt) {
    var c = CANON;
    var L = lidsFor(SHAPE, c);
    var data = new Uint8Array(size * size * 4);
    var mW = c.mouthW;
    var outerX = c.eyeX + L.rho * Math.sin(EYE_OUT);
    var ageLines = [];
    for (var i = 0; i < 4; i++) {
      var ang = 0.55 - i * 0.36;
      var len = 0.0105 - Math.abs(i - 1.3) * 16e-4;
      var x0 = outerX + 18e-4;
      var y0 = c.eyeY + 12e-4 - i * 12e-4;
      ageLines.push(new Stroke([[x0, y0], [x0 + Math.cos(ang) * len * 0.5, y0 + Math.sin(ang) * len * 0.5 + 6e-4], [x0 + Math.cos(ang) * len, y0 + Math.sin(ang) * len]], 36e-5, 0.6));
    }
    for (var _i78 = 0; _i78 < 3; _i78++) {
      var y = c.browY + 0.021 + _i78 * 0.0105;
      var pts = [];
      for (var k = 0; k <= 8; k++) {
        var x = -0.042 + 0.084 * k / 8;
        pts.push([x, y + Math.cos(x * 60) * 12e-4 - x * x * 0.9 + Math.sin(x * 140 + _i78) * 4e-4]);
      }
      ageLines.push(new Stroke(pts, 55e-5, 0.65 - _i78 * 0.1));
    }
    ageLines.push(new Stroke([[42e-4, c.eyeY + 0.011], [47e-4, c.eyeY + 0.02], [58e-4, c.eyeY + 0.029]], 34e-5, 0.38));
    ageLines.push(new Stroke([[c.alaX + 35e-4, c.noseBaseY + 55e-4], [c.alaX + 68e-4, c.noseBaseY - 2e-3], [mW + 45e-4, c.mouthY - 2e-3], [mW + 68e-4, c.mouthY - 8e-3]], 85e-5, 0.45));
    ageLines.push(new Stroke([[mW + 12e-4, c.mouthY - 16e-4], [mW + 26e-4, c.mouthY - 8e-3], [mW + 4e-3, c.mouthY - 0.0145]], 55e-5, 0.38));
    for (var _i79 = 0, _arr18 = [[62e-4, 0.7], [92e-4, 0.4]]; _i79 < _arr18.length; _i79++) {
      var _arr18$_i = _slicedToArray(_arr18[_i79], 2),
        off = _arr18$_i[0],
        _k1 = _arr18$_i[1];
      var _pts4 = [];
      for (var _i80 = 0; _i80 <= 8; _i80++) {
        var a = EYE_IN + 0.15 + (EYE_OUT - EYE_IN - 0.35) * _i80 / 8;
        var e = L.lo(a) - off / L.rho;
        _pts4.push([c.eyeX + Math.sin(a) * L.rho, c.eyeY + Math.cos(a) * Math.sin(e) * L.rho]);
      }
      ageLines.push(new Stroke(_pts4, 45e-5, _k1));
    }
    for (var _i81 = 0, _arr19 = [36e-4, 74e-4, 0.0112]; _i81 < _arr19.length; _i81++) {
      var _x = _arr19[_i81];
      var _y = c.mouthY + c.lipUp * upperBorder(_x / mW) + 4e-4;
      ageLines.push(new Stroke([[_x, _y], [_x + 3e-4, _y + 22e-4 + _x * 0.1]], 22e-5, 0.12));
    }
    var creasePts = [];
    for (var _i82 = 0; _i82 <= 12; _i82++) {
      var _a1 = EYE_IN + 0.18 + (EYE_OUT - EYE_IN - 0.3) * _i82 / 12;
      var _e2 = L.up(_a1) + L.crease / L.rho;
      creasePts.push([c.eyeX + Math.sin(_a1) * L.rho, c.eyeY + Math.cos(_a1) * Math.sin(_e2) * L.rho]);
    }
    var crease = new Stroke(creasePts, 55e-5, 0.32);
    var thetas = new Float64Array(size);
    for (var _i83 = 0; _i83 < size; _i83++) thetas[_i83] = faceTheta((_i83 + 0.5) / size);
    data.fill(0);
    for (var o = 0; o < data.length; o += 4) data[o] = 255;
    for (var j = 0; j < size; j++) {
      var _y2 = faceY((j + 0.5) / size);
      if (_y2 <= -0.03 || _y2 >= 0.25) continue;
      for (var _i84 = 0; _i84 < size; _i84++) {
        var theta = thetas[_i84];
        if (Math.abs(theta) >= 1.3) continue;
        var _o2 = (j * size + _i84) * 4;
        var R = 1;
        var G = 0;
        var B = 0;
        var A = 0;
        var at = Math.abs(theta);
        {
          var _x2 = xAt(theta, _y2);
          var ax = Math.abs(_x2);
          var u = _x2 / mW;
          var nearMouth = Math.abs(_y2 - c.mouthY) < 0.022 && ax < mW * 1.7;
          var top2 = nearMouth ? c.mouthY + c.lipUp * upperBorder(u) : 0;
          var bot = nearMouth ? c.mouthY - c.lipLo * lowerBorder(u) : 0;
          if (nearMouth) {
            if (Math.abs(u) < 1.05) {
              var inLip = Math.min(smoothstep(top2 + 22e-5, top2 - 18e-5, _y2), smoothstep(bot - 25e-5, bot + 2e-4, _y2));
              G = inLip * smoothstep(1.02, 0.94, Math.abs(u));
              if (G > 0) {
                R *= 1 - G * (0.05 * Math.pow(Math.abs(Math.sin(_x2 * 2100 + Math.sin(_x2 * 600) * 1.5)), 6) + 0.12 * Math.exp(-Math.pow((_y2 - c.mouthY) / 18e-4, 2)));
              }
              var inner = smoothstep(17e-4, 11e-4, Math.abs(_y2 - c.mouthY)) * smoothstep(1, 0.8, Math.abs(u));
              R *= 1 - inner * 0.94;
              B = Math.max(B, smoothstep(-1e-4, 4e-4, _y2 - c.mouthY) * smoothstep(14e-4, 1e-3, _y2 - c.mouthY) * smoothstep(0.78, 0.55, Math.abs(u)));
            }
            R *= 1 - 0.38 * Math.exp(-(Math.pow((ax - mW * 1) / 17e-4, 2) + Math.pow((_y2 - c.mouthY) / 14e-4, 2)));
            R *= 1 - 0.1 * Math.exp(-(Math.pow(_x2 / (mW * 0.7), 2) + Math.pow((_y2 - (bot - 22e-4)) / 18e-4, 2)));
            R *= 1 - 0.07 * Math.exp(-Math.pow(_x2 / 16e-4, 2)) * smoothstep(top2, top2 + 3e-3, _y2) * smoothstep(c.noseBaseY, c.noseBaseY - 3e-3, _y2);
          }
          if (_y2 > c.noseBaseY - 8e-3 && _y2 < c.noseTipY + 0.01 && ax < 0.026) {
            var px = ax - c.alaX * 0.52;
            var py = _y2 - (c.noseTipY - 68e-4);
            var qx = px * 0.94 + py * 0.34;
            var qy = -px * 0.34 + py * 0.94;
            var taper = 1 - 0.45 * clamp012(qx / 26e-4 + 0.5);
            var nr = Math.hypot(qx / 27e-4, qy / (115e-5 * taper));
            R *= 1 - 0.6 * smoothstep(1.15, 0.3, nr);
            var aY = (c.noseTipY + c.noseBaseY) / 2;
            var ex = (ax - c.alaX * 0.88) / 55e-4;
            var ey = (_y2 - aY) / 5e-3;
            R *= 1 - 0.2 * Math.exp(-Math.pow((Math.hypot(ex, ey) - 1.1) / 0.13, 2)) * smoothstep(-0.5, 0.4, ex * 0.75 + ey * 0.66);
          }
          if (_y2 > c.eyeY - 0.07 && _y2 < c.eyeY + 0.04 && ax < 0.075) {
            R *= 1 - 0.07 * Math.exp(-(Math.pow((ax - 85e-4) / 4e-3, 2) + Math.pow((_y2 - (c.eyeY - 0.012)) / 0.016, 2)));
            R *= 1 - 0.12 * Math.exp(-(Math.pow((ax - (c.eyeX - 0.016)) / 45e-4, 2) + Math.pow((_y2 - (c.eyeY + 2e-3)) / 6e-3, 2)));
            R *= 1 - 0.065 * Math.exp(-(Math.pow((ax - (c.eyeX + 8e-3)) / 0.016, 2) + Math.pow((_y2 - (c.eyeY + 0.016)) / 7e-3, 2)));
            R *= 1 - crease.at(ax, _y2, 0.2);
            var _e3 = Math.abs(_y2 - c.eyeY) < 0.02 ? eyeParam(ax, _y2, c, L) : null;
            if (_e3 && _e3.e < (L.up(_e3.a) + L.lo(_e3.a)) / 2) R *= 1 - 0.1 * Math.exp(-Math.pow((_e3.dLo - 7e-4) / 11e-4, 2)) * smoothstep(4e-3, 0, _e3.dCorner);
          }
          if (G < 0.5) {
            var _iterator21 = _createForOfIteratorHelper(ageLines),
              _step21;
            try {
              for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
                var l = _step21.value;
                B = Math.max(B, l.at(ax, _y2));
              }
            } catch (err) {
              _iterator21.e(err);
            } finally {
              _iterator21.f();
            }
          }
          if (_y2 < c.mouthY + 0.04) {
            var cheekLine = c.mouthY + 0.026 - Math.max(0, at - 0.35) * 0.02 + Math.max(0, at - 0.95) * 0.06;
            var region = smoothstep(cheekLine + 3e-3, cheekLine - 4e-3, _y2) * smoothstep(1.5, 1.32, at);
            if (nearMouth) region *= 1 - smoothstep(1.14, 1, Math.abs(u)) * smoothstep(bot - 13e-4, bot - 4e-4, _y2) * smoothstep(top2 + 13e-4, top2 + 4e-4, _y2);
            region *= Math.min(1, smoothstep(c.noseBaseY + 1e-3, c.noseBaseY - 25e-4, _y2) + smoothstep(0.42, 0.6, at));
            if (region > 0.01) {
              var h = hash(_i84, j, 7);
              var dotv = h > 0.5 ? 0.55 + 0.45 * hash(_i84, j, 3) : 0.12 + 0.1 * h;
              A = clamp012(region) * dotv;
            }
          }
        }
        data[_o2] = Math.round(clamp012(R) * 255);
        data[_o2 + 1] = Math.round(clamp012(G) * 255);
        data[_o2 + 2] = Math.round(clamp012(B) * 255);
        data[_o2 + 3] = Math.round(clamp012(A) * 255);
      }
    }
    return data;
  }
  function dataTexture(size, fill) {
    var srgb = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    var data = new Uint8Array(size * size * 4);
    var px = [0, 0, 0, 255];
    for (var y = 0; y < size; y++) {
      for (var x = 0; x < size; x++) {
        px[3] = 255;
        fill(x / size, y / size, px);
        var i = (y * size + x) * 4;
        data[i] = px[0];
        data[i + 1] = px[1];
        data[i + 2] = px[2];
        data[i + 3] = px[3];
      }
    }
    var t = new THREE8.DataTexture(data, size, size, THREE8.RGBAFormat);
    t.wrapS = t.wrapT = THREE8.RepeatWrapping;
    t.magFilter = THREE8.LinearFilter;
    t.minFilter = THREE8.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = 4;
    t.colorSpace = srgb ? THREE8.SRGBColorSpace : THREE8.NoColorSpace;
    t.needsUpdate = true;
    return t;
  }
  var g2 = function g2(v) {
    return Math.max(0, Math.min(255, Math.round(v * 255)));
  };
  var garmentTex = null;
  function garmentDetail() {
    if (garmentTex) return garmentTex;
    garmentTex = dataTexture(256, function (u, v, o) {
      var twill = Math.sin((u * 64 + v * 64) * Math.PI * 2) * 0.5 + 0.5;
      var warp = Math.sin(u * 128 * Math.PI * 2) * 0.5 + 0.5;
      var slub = fbm(u, v, 16, 3, 41);
      o[0] = g2(0.3 + twill * 0.22 + warp * 0.08 + slub * 0.3);
      var lw = Math.sin(u * 96 * Math.PI * 2) * Math.sin(v * 96 * Math.PI * 2);
      var irregular = fbm(u, v, 32, 2, 43);
      o[1] = g2(0.38 + lw * 0.1 + irregular * 0.26 + fbm(u * 0.2, v, 8, 2, 44) * 0.1);
      var grain = fbm(u, v, 24, 3, 101);
      var crease = Math.abs(fbm(u, v, 6, 3, 103) - 0.5) < 0.03 ? 0.75 : 1;
      o[2] = g2((0.3 + grain * 0.4) * crease + 0.05);
      var tuft = fbm(u, v, 8, 4, 111);
      var hairs = Math.sin((u * 90 + fbm(u, v, 6, 2, 112) * 10) * Math.PI * 2) * 0.5 + 0.5;
      o[3] = g2(0.22 + tuft * 0.45 + hairs * 0.15);
    });
    return garmentTex;
  }
  var patternTex = null;
  function patternAtlas() {
    if (patternTex) return patternTex;
    var size = 512;
    var charge = drawCharge(size);
    patternTex = dataTexture(size, function (u, v, o) {
      var bu = u * 4 % 1;
      var edge = v < 0.1 || v > 0.9 ? 1 : v < 0.14 || v > 0.86 ? 0 : -1;
      var e = 0;
      if (edge === 1) e = 1;else if (edge === -1) {
        var cy = v - 0.5;
        var lozenge = Math.abs(bu - 0.5) * 1.3 + Math.abs(cy) * 1.6 < 0.42 && Math.abs(bu - 0.5) * 1.3 + Math.abs(cy) * 1.6 > 0.28;
        var core = Math.hypot(bu - 0.5, cy * 1.2) < 0.08;
        var dots = Math.hypot(bu - 0, cy) < 0.07 || Math.hypot(bu - 1, cy) < 0.07;
        var vine = Math.abs(cy - Math.sin(bu * Math.PI * 2) * 0.18) < 0.035 && Math.abs(bu - 0.5) > 0.3;
        e = lozenge || core || dots || vine ? 1 : 0;
      }
      o[0] = g2(e * (0.85 + fbm(u, v, 64, 2, 7) * 0.15));
      o[1] = charge[Math.floor(v * size) * size + Math.floor(u * size)];
      var eu = u * 6;
      var ev = v * 6;
      var row = Math.floor(ev);
      var cu = (eu + row % 2 * 0.5) % 1;
      var cv = ev % 1;
      var tail = Math.abs(cu - 0.5) < 0.06 * (1 - cv) + 0.02 && cv > 0.25 && cv < 0.75;
      var tips = Math.hypot(cu - 0.5, cv - 0.28) < 0.07;
      o[2] = tail || tips ? 255 : 0;
    });
    return patternTex;
  }
  function drawCharge(size) {
    var out = new Uint8Array(size * size);
    if (typeof document === "undefined") return out;
    var c = document.createElement("canvas");
    c.width = c.height = size;
    var ctx = c.getContext("2d", {
      willReadFrequently: true
    });
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, size, size);
    ctx.save();
    ctx.scale(size / 100, size / 100);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#fff";
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(38, 30);
    ctx.bezierCurveTo(46, 28, 56, 34, 58, 46);
    ctx.bezierCurveTo(60, 56, 58, 64, 54, 70);
    ctx.bezierCurveTo(50, 74, 44, 74, 40, 70);
    ctx.bezierCurveTo(36, 62, 34, 50, 34, 42);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(34, 26, 9, 8, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(27, 24);
    ctx.lineTo(18, 21);
    ctx.lineTo(22, 26);
    ctx.lineTo(17, 30);
    ctx.lineTo(28, 31);
    ctx.closePath();
    ctx.fill();
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      var a = -0.6 + i * 0.45;
      ctx.moveTo(38 + Math.cos(a) * 6, 27 + Math.sin(a) * 6);
      ctx.lineTo(44 + Math.cos(a) * 9, 28 + Math.sin(a) * 10);
      ctx.lineTo(38 + Math.cos(a + 0.3) * 6, 27 + Math.sin(a + 0.3) * 6);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(29, 18);
    ctx.lineTo(30, 11);
    ctx.lineTo(33, 15);
    ctx.lineTo(35, 9);
    ctx.lineTo(37, 15);
    ctx.lineTo(40, 11);
    ctx.lineTo(40, 19);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(40, 40);
    ctx.quadraticCurveTo(30, 40, 24, 36);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(42, 50);
    ctx.quadraticCurveTo(30, 52, 26, 46);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(48, 68);
    ctx.quadraticCurveTo(40, 78, 36, 90);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(54, 66);
    ctx.quadraticCurveTo(62, 78, 58, 90);
    ctx.stroke();
    ctx.lineWidth = 3;
    for (var _i85 = 0, _arr20 = [[24, 36], [26, 46], [36, 90], [58, 90]]; _i85 < _arr20.length; _i85++) {
      var _arr20$_i = _slicedToArray(_arr20[_i85], 2),
        x = _arr20$_i[0],
        y = _arr20$_i[1];
      for (var k = -1; k <= 1; k++) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 5, y + k * 3);
        ctx.stroke();
      }
    }
    ctx.beginPath();
    ctx.moveTo(56, 64);
    ctx.bezierCurveTo(74, 60, 64, 40, 76, 30);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(78, 27, 5, 7, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    var img = ctx.getImageData(0, 0, size, size).data;
    for (var _y3 = 0; _y3 < size; _y3++) for (var _x3 = 0; _x3 < size; _x3++) out[(size - 1 - _y3) * size + _x3] = img[(_y3 * size + _x3) * 4];
    return out;
  }
  var strandTex = null;
  function strandTexture() {
    if (strandTex) return strandTex;
    strandTex = dataTexture(256, function (u, v, o) {
      var clump = fbm(u, 0, 12, 3, 201) * 0.7 + fbm(u, v, 4, 2, 202) * 0.3;
      var fine = fbm(u, 0.5, 96, 2, 203) * 0.8 + fbm(u, v, 32, 2, 204) * 0.2;
      var streak = Math.sin((u * 40 + fbm(u, v, 2, 2, 205) * 2) * Math.PI * 2) * 0.5 + 0.5;
      var val = 0.66 + clump * 0.22 + fine * 0.16 + streak * 0.06 - 0.1;
      var x = g2(Math.min(1, val));
      o[0] = o[1] = o[2] = x;
    }, true);
    return strandTex;
  }
  var TRIPLANAR = "\n  vec4 kyndTri(sampler2D t, vec3 p, vec3 n) {\n    vec3 w = pow(abs(n), vec3(4.0));\n    w /= (w.x + w.y + w.z + 1e-5);\n    return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z;\n  }\n  float kyndHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\n  float kyndNoise(vec2 p) {\n    vec2 i = floor(p), f = fract(p);\n    f = f * f * (3.0 - 2.0 * f);\n    return mix(mix(kyndHash(i), kyndHash(i + vec2(1.0, 0.0)), f.x), mix(kyndHash(i + vec2(0.0, 1.0)), kyndHash(i + vec2(1.0, 1.0)), f.x), f.y);\n  }\n  vec3 kyndBump(vec3 pos, vec3 n, float h) {\n    vec3 sx = dFdx(pos);\n    vec3 sy = dFdy(pos);\n    vec3 r1 = cross(sy, n);\n    vec3 r2 = cross(n, sx);\n    float det = dot(sx, r1);\n    vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);\n    return normalize(abs(det) * n - grad);\n  }\n";
  function patchGarment(m) {
    var uniforms = {
      tGarment: {
        value: garmentDetail()
      },
      tPattern: {
        value: patternAtlas()
      }
    };
    m.onBeforeCompile = function (shader) {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\n        attribute float aKind;\n        attribute vec3 aCol2;\n        varying float vKind;\n        varying vec3 vCol2;\n        varying vec3 vRestPos;\n        varying vec3 vRestNrm;\n        varying vec2 vUv0;").replace("#include <begin_vertex>", "#include <begin_vertex>\n        vKind = aKind;\n        vCol2 = aCol2;\n        vRestPos = position;\n        vRestNrm = normal;\n        vUv0 = uv;");
      shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\n        uniform sampler2D tGarment;\n        uniform sampler2D tPattern;\n        varying float vKind;\n        varying vec3 vCol2;\n        varying vec3 vRestPos;\n        varying vec3 vRestNrm;\n        varying vec2 vUv0;\n        ".concat(TRIPLANAR)).replace("#include <color_fragment>", "#include <color_fragment>\n        float gK = floor(vKind + 0.5);\n        vec3 gN = normalize(vRestNrm);\n        float gScale = gK == 1.0 ? 9.0 : gK == 3.0 ? 5.0 : gK == 4.0 ? 7.0 : gK == 5.0 ? 5.0 : 6.0;\n        vec4 gD = kyndTri(tGarment, vRestPos * gScale, gN);\n        float gDet = gD.r;\n        float gStr = 0.24;\n        float gRough = 0.92;\n        float gSheen = 0.0;\n        if (gK == 1.0) { gDet = gD.g; gStr = 0.22; gRough = 0.88; }\n        else if (gK == 2.0) { gDet = gD.r; gStr = 0.18; gRough = 0.78; gSheen = 1.0; }\n        else if (gK == 3.0) { gDet = gD.b; gStr = 0.34; gRough = 0.64; }\n        else if (gK == 4.0) {\n          gDet = gD.a; gStr = 0.75; gRough = 1.0; gSheen = -1.0;\n          float spot = texture2D(tPattern, vUv0).b;\n          diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, spot);\n        }\n        else if (gK == 5.0) { gDet = gD.g; gStr = 0.8; gRough = 0.85; }\n        else if (gK == 6.0) {\n          float e = texture2D(tPattern, vUv0).r;\n          diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, e);\n          gDet = gD.g; gStr = 0.3; gRough = mix(0.8, 0.45, e);\n        }\n        else if (gK == 7.0) {\n          float ch = texture2D(tPattern, vUv0).g;\n          diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, ch);\n          gDet = gD.r; gStr = mix(0.18, 0.3, ch); gRough = mix(0.78, 0.55, ch); gSheen = 1.0 - ch;\n        }\n        diffuseColor.rgb *= mix(1.0, gDet * 2.0, gStr);\n        // Woven cloth (not leather, fur or straw) hangs: soft drape folds running down it, a\n        // little uneven dye, and the hem grubbier than the shoulders from brushing the floor.\n        float gCloth = (gK == 3.0 || gK == 4.0 || gK == 5.0) ? 0.0 : 1.0;\n        // (Round the body, a few folds a side, long down it; two octaves.)\n        vec2 gAround = vec2(atan(vRestPos.x, vRestPos.z) * 3.2, vRestPos.y * 2.2);\n        float gFold = kyndNoise(gAround) * 0.7 + kyndNoise(gAround * 2.3 + 5.1) * 0.3;\n        float gDye = kyndNoise(vRestPos.xy * 6.0 + vRestPos.z * 4.0 + 3.7);\n        diffuseColor.rgb *= 1.0 + gCloth * ((gFold - 0.5) * 0.22 + (gDye - 0.5) * 0.08);\n        float gHem = gCloth * smoothstep(0.75, 0.05, vRestPos.y);\n        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.8, 0.74, 0.66), gHem * 0.32);").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n        roughnessFactor = clamp(gRough + (0.5 - gDet) * 0.25, 0.08, 1.0);").replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n        normal = kyndBump(-vViewPosition, normal, gDet * (gK == 4.0 ? 0.004 : gK == 3.0 ? 0.0012 : 0.0008) + gCloth * gFold * 0.014);\n        float gNdv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);\n        if (gSheen > 0.5) diffuseColor.rgb *= mix(1.45, 0.72, pow(gNdv, 0.7));\n        else if (gSheen < -0.5) diffuseColor.rgb *= mix(1.3, 0.92, gNdv);\n        else diffuseColor.rgb *= mix(1.12, 1.0, gNdv);");
    };
    m.customProgramCacheKey = function () {
      return "kynd-garment";
    };
  }
  function patchSkin(m, u) {
    m.onBeforeCompile = function (shader) {
      Object.assign(shader.uniforms, u, {
        tFace: {
          value: faceTexture()
        }
      });
      shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\n        attribute vec3 aCol2;\n        varying vec3 vLip;\n        varying vec2 vFaceUv;").replace("#include <begin_vertex>", "#include <begin_vertex>\n        vLip = aCol2;\n        vFaceUv = uv;");
      shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\n        uniform sampler2D tFace;\n        uniform float uAge;\n        uniform float uStubble;\n        uniform float uFreckles;\n        uniform float uScar;\n        varying vec3 vLip;\n        varying vec2 vFaceUv;\n        float kHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\n        float kSeg(vec2 p, vec2 a, vec2 b) {\n          vec2 pa = p - a, ba = b - a;\n          float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);\n          return length(pa - ba * h);\n        }").replace("#include <map_fragment>", "\n        vec4 fT = texture2D(tFace, vFaceUv);").replace("#include <color_fragment>", "\n        vec3 skinC = mix(vColor, vLip, fT.g);\n        skinC *= mix(vec3(0.12, 0.045, 0.04), vec3(1.0), fT.r);\n        float inLips = step(0.5, fT.g);\n        skinC *= mix(vec3(1.0), vec3(0.66, 0.5, 0.46), fT.b * uAge * (1.0 - inLips));\n        // Closed lips meet in a dark crease (the teeth are real geometry, seen when the mouth opens).\n        skinC = mix(skinC, skinC * vec3(0.42, 0.3, 0.3), fT.b * inLips * 0.7);\n        skinC *= mix(vec3(1.0), vec3(0.38, 0.35, 0.33), fT.a * uStubble);\n        if (uFreckles > 0.5) {\n          vec2 q = vFaceUv * 240.0;\n          vec2 id = floor(q);\n          float h = kHash(id);\n          vec2 off = vec2(kHash(id + 7.1), kHash(id + 3.3)) - 0.5;\n          float dotm = smoothstep(0.36, 0.12, length(fract(q) - 0.5 - off * 0.45)) * step(0.55, h);\n          vec2 du = (vFaceUv - vec2(0.5, 0.41)) / vec2(0.24, 0.085);\n          float region = exp(-dot(du, du)) * (1.0 - fT.g);\n          skinC *= mix(vec3(1.0), vec3(0.74, 0.54, 0.42), dotm * region * (0.6 + 0.4 * h));\n        }\n        if (uScar > 0.5) {\n          vec2 sp = vec2(abs(vFaceUv.x - 0.5), vFaceUv.y);\n          float d = kSeg(sp * vec2(1.0, 1.04), vec2(0.135, 0.43), vec2(0.2, 0.31));\n          float scar = smoothstep(0.0035, 0.001, d) * step(0.5, vFaceUv.x);\n          skinC = mix(skinC, skinC * vec3(1.12, 0.86, 0.84), scar);\n        }\n        diffuseColor.rgb *= skinC;").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n        roughnessFactor = mix(roughnessFactor, 0.42, fT.g * 0.85) + (1.0 - fT.r) * 0.5;\n        float pore = kHash(floor(vFaceUv * 900.0));\n        roughnessFactor += (pore - 0.5) * 0.08;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n        // A little light scattered through the skin: warm, soft shadows instead of grey ones.\n        totalEmissiveRadiance += diffuseColor.rgb * vec3(0.10, 0.045, 0.03);").replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n        float sNdv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);\n        diffuseColor.rgb *= mix(vec3(1.08, 0.94, 0.9), vec3(1.0), sNdv);");
    };
    m.customProgramCacheKey = function () {
      return "kynd-skin2";
    };
  }
  function patchEye(m) {
    m.onBeforeCompile = function (shader) {
      shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\n        varying vec2 vEyeUv;").replace("#include <begin_vertex>", "#include <begin_vertex>\n        vEyeUv = uv;");
      shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\n        varying vec2 vEyeUv;\n        float eHash(float n) { return fract(sin(n) * 43758.5453); }\n        float eNoise(float x) { float i = floor(x); float f = fract(x); return mix(eHash(i), eHash(i + 1.0), f * f * (3.0 - 2.0 * f)); }").replace("#include <color_fragment>", "#include <color_fragment>\n        float eyeBall = step(5.0, vEyeUv.x);\n        vec2 ep = vec2(vEyeUv.x - (vEyeUv.x > 15.0 ? 20.0 : 10.0), vEyeUv.y);\n        float er = length(ep);\n        if (eyeBall > 0.5) {\n          float irisR = 0.56;\n          float pupilR = 0.18;\n          float ang = atan(ep.y, ep.x);\n          vec3 irisC = vColor;\n          // Radial fibres, a lighter collarette round the pupil, darker crypts, a limbal ring.\n          float t = clamp((er - pupilR) / (irisR - pupilR), 0.0, 1.0);\n          float fib = eNoise(ang * 22.0) * 0.6 + eNoise(ang * 57.0 + t * 3.0) * 0.4;\n          vec3 iris = irisC * (0.78 + fib * 0.42);\n          iris = mix(iris, irisC * 1.45 + vec3(0.025), smoothstep(0.32, 0.0, t) * 0.55);\n          iris *= 1.0 - 0.25 * smoothstep(0.55, 0.8, t) * eNoise(ang * 9.0);\n          iris *= mix(1.0, 0.32, smoothstep(0.7, 1.0, t));\n          vec3 white = vEyeUv.x > 15.0 ? vec3(0.78, 0.72, 0.6) : vec3(0.86, 0.82, 0.76);\n          // Whites: rosier toward the corners, shaded under the upper lid.\n          white = mix(white, vec3(0.8, 0.6, 0.56), smoothstep(0.62, 0.98, abs(ep.x)) * 0.45);\n          white *= mix(0.62, 1.0, smoothstep(0.62, 0.05, ep.y));\n          float inIris = smoothstep(irisR + 0.02, irisR - 0.012, er);\n          vec3 eyeC = mix(white, iris, inIris);\n          eyeC = mix(eyeC, vec3(0.012, 0.01, 0.01), smoothstep(pupilR + 0.018, pupilR - 0.012, er));\n          diffuseColor.rgb = eyeC;\n        }").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n        if (vColor.r > 1.5) totalEmissiveRadiance += vec3(0.9);\n        if (eyeBall > 0.5) {\n          // Catch-light: the reflection of a soft light above and beside the viewer, on the cornea.\n          vec3 vdir = normalize(vViewPosition);\n          vec3 hl = normalize(normalize(vec3(-0.45, 0.6, 1.0)) + vdir);\n          float spec = smoothstep(0.9965, 0.9988, dot(normal, hl)) * step(er, 0.62);\n          totalEmissiveRadiance += vec3(1.1) * spec;\n        }");
    };
    m.customProgramCacheKey = function () {
      return "kynd-eye2";
    };
  }
  function patchHair(m) {
    m.onBeforeCompile = function (shader) {
      shader.fragmentShader = shader.fragmentShader.replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n      float hNdv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);\n      diffuseColor.rgb *= mix(1.22, 0.96, hNdv);");
    };
    m.customProgramCacheKey = function () {
      return "kynd-hair";
    };
  }
  var shared = null;
  function kyndMaterials() {
    if (shared) return shared;
    var garment = new THREE8.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
      side: THREE8.DoubleSide
    });
    patchGarment(garment);
    var hair = new THREE8.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.76,
      map: strandTexture(),
      bumpMap: strandTexture(),
      bumpScale: 12e-4
    });
    patchHair(hair);
    var eye = new THREE8.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.12
    });
    patchEye(eye);
    var metal = new THREE8.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.3,
      metalness: 0.85
    });
    shared = {
      garment: garment,
      hair: hair,
      eye: eye,
      metal: metal
    };
    return shared;
  }
  function canonicalX() {
    var look = __spreadValues({
      sex: "female",
      jaw: 0.5,
      nose: 0.5,
      faceWidth: 0.5,
      faceLength: 0.5,
      cheekbones: 0.5,
      eyeSpacing: 0.5,
      eyeSize: 0.5,
      eyeShape: 0.5,
      mouthWidth: 0.5,
      lipFullness: 0.5,
      browShape: 0.5
    }, Object.fromEntries(_DETAIL_FIELDS.map(function (f) {
      return [f, 0.5];
    })));
    var head = new Head(look, "adult");
    var T = 1.32;
    var NT = 132;
    var Y0 = -0.032;
    var Y1 = 0.252;
    var NY = 142;
    var tab = new Float32Array((NT + 1) * (NY + 1));
    var p = new THREE8.Vector3();
    for (var j = 0; j <= NY; j++) {
      var y = Y0 + (Y1 - Y0) * j / NY;
      var front = head.phiAt(0, y);
      for (var i = 0; i <= NT; i++) {
        var th = T * i / NT;
        var w = smoothstep(1.35, 0.85, th);
        head.point(th, w > 0 ? front + (head.phiAt(th, y) - front) * w : front, p);
        tab[j * (NT + 1) + i] = p.x;
      }
    }
    return function (theta, y) {
      var fi = Math.min(NT - 1e-6, Math.abs(theta) / T * NT);
      var fj = Math.max(0, Math.min(NY - 1e-6, (y - Y0) / (Y1 - Y0) * NY));
      var i = Math.floor(fi);
      var j = Math.floor(fj);
      var a = fi - i;
      var b = fj - j;
      var r0 = tab[j * (NT + 1) + i] * (1 - a) + tab[j * (NT + 1) + i + 1] * a;
      var r1 = tab[(j + 1) * (NT + 1) + i] * (1 - a) + tab[(j + 1) * (NT + 1) + i + 1] * a;
      return Math.sign(theta) * (r0 * (1 - b) + r1 * b);
    };
  }
  var faceTex = null;
  function faceTexture() {
    if (faceTex) return faceTex;
    var size = 1024;
    faceTex = new THREE8.DataTexture(paintFaceTexture(size, canonicalX()), size, size, THREE8.RGBAFormat);
    faceTex.wrapS = faceTex.wrapT = THREE8.ClampToEdgeWrapping;
    faceTex.magFilter = THREE8.LinearFilter;
    faceTex.minFilter = THREE8.LinearMipmapLinearFilter;
    faceTex.generateMipmaps = true;
    faceTex.anisotropy = 8;
    faceTex.colorSpace = THREE8.NoColorSpace;
    faceTex.needsUpdate = true;
    return faceTex;
  }
  var skinCache = new Map();
  function skinMaterial(d) {
    var key = "".concat(d.age.toFixed(2), "|").concat(d.stubble.toFixed(2), "|").concat(d.freckles, "|").concat(d.scar);
    var m = skinCache.get(key);
    if (!m) {
      m = new THREE8.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.58
      });
      patchSkin(m, {
        uAge: {
          value: d.age
        },
        uStubble: {
          value: d.stubble
        },
        uFreckles: {
          value: d.freckles ? 1 : 0
        },
        uScar: {
          value: d.scar ? 1 : 0
        }
      });
      skinCache.set(key, m);
    }
    return m;
  }
  var THREE9 = __toESM(require_three());
  var ridingCoatPositions = [];
  var ridingCoatIndices = [];
  var courtDressPositions = [];
  var courtDressIndices = [];
  var blob = function blob(dx, dy, rx, ry) {
    return Math.exp(-Math.pow(dx / rx, 2) - Math.pow(dy / ry, 2));
  };
  var line = function line(d, r) {
    return Math.exp(-Math.pow(d / r, 2));
  };
  var nippleAt = function nippleAt(w) {
    return [0.086 * w, 1.322];
  };
  function anatomyRelief(p, front, o) {
    var w = o.w,
      female = o.female,
      mature = o.mature;
    var x = Math.abs(p.x),
      y = p.y;
    var fr = smoothstep(0.15, 0.6, front);
    var bk = smoothstep(0.15, 0.6, -front);
    var man = female ? 0 : mature;
    var r = 0;
    var clavY = 1.478 + 0.03 * smoothstep(0.02, 0.15 * w, x);
    var clavOn = smoothstep(0.012, 0.03, x) * smoothstep(0.17 * w, 0.12 * w, x);
    r += fr * clavOn * (42e-4 * line(y - clavY, 9e-3) - 3e-3 * line(y - clavY - 0.022, 0.012)) * (0.5 + 0.5 * mature);
    r -= fr * 6e-3 * blob(x, y - 1.505, 0.018, 0.016);
    r -= fr * 35e-4 * line(x, 0.012) * smoothstep(1.2, 1.26, y) * smoothstep(1.47, 1.42, y) * (0.4 + 0.6 * man);
    if (man > 0) {
      var pdx = x - 0.078 * w,
        pdy = y - 1.335;
      var plate = Math.exp(-Math.pow(pdx / (0.075 * w), 2)) * (pdy > 0 ? Math.exp(-Math.pow(pdy / 0.07, 2)) : Math.exp(-Math.pow(pdy / 0.042, 4)));
      r += fr * man * 0.011 * plate;
      var edgeY = 1.29 + 0.25 * Math.max(0, x - 0.09 * w);
      r -= fr * man * 16e-4 * line(y - edgeY, 0.013) * smoothstep(0.02, 0.05, x) * smoothstep(0.17 * w, 0.12 * w, x);
      var _nippleAt = nippleAt(w),
        _nippleAt2 = _slicedToArray(_nippleAt, 2),
        nx = _nippleAt2[0],
        ny = _nippleAt2[1];
      r += fr * man * 18e-4 * blob(x - nx, y - ny, 6e-3, 6e-3);
    }
    if (female && mature > 0) {
      var foldY = 1.215 + 0.12 * Math.max(0, x - 0.06 * w);
      r -= fr * mature * 3e-3 * line(y - foldY, 0.012) * smoothstep(0.015, 0.04, x) * smoothstep(0.15 * w, 0.11 * w, x);
    }
    var archY = 1.215 - 0.85 * Math.pow(Math.max(0, x - 0.015), 1.4);
    r -= fr * 24e-4 * line(y - archY, 0.014) * smoothstep(0.01, 0.03, x) * smoothstep(0.15 * w, 0.11 * w, x) * (0.4 + 0.6 * mature);
    r += fr * 4e-3 * blob(x, y - 1.06, 0.07 * w, 0.09) * mature;
    r -= fr * 22e-4 * line(x, 0.012) * smoothstep(1.06, 1.1, y) * smoothstep(1.21, 1.17, y) * (0.3 + 0.7 * man);
    if (man > 0) {
      var band = smoothstep(0.012, 0.02, x) * smoothstep(0.07 * w, 0.05 * w, x);
      r -= fr * man * band * 12e-4 * (line(y - 1.165, 0.011) + line(y - 1.115, 0.011));
    }
    var nav = blob(x, y - (female ? 1.025 : 1.035), 75e-4, 9e-3);
    r += fr * (-75e-4 * nav + 12e-4 * blob(x, y - (female ? 1.025 : 1.035), 0.016, 0.018));
    var hipLine = Math.abs(y - (0.885 + 0.9 * (x - 0.035)));
    r -= fr * 24e-4 * line(hipLine, 9e-3) * smoothstep(0.03, 0.05, x) * smoothstep(0.13 * w, 0.1 * w, x) * smoothstep(0.83, 0.88, y) * (0.3 + 0.7 * mature);
    var sbx = x - 0.072 * w,
      sby = y - 1.36;
    var blade = Math.exp(-Math.pow(sbx / (0.055 * w), 2) - Math.pow(sby / 0.075, 2));
    r += bk * 65e-4 * blade * (0.5 + 0.5 * mature);
    r -= bk * 18e-4 * line(x - 0.03 * w, 8e-3) * smoothstep(1.28, 1.32, y) * smoothstep(1.44, 1.4, y);
    var back = smoothstep(0.88, 0.95, y) * smoothstep(1.46, 1.38, y);
    r += bk * back * 4e-3 * line(x - 0.03 * w, 0.02);
    r -= bk * back * 5e-3 * line(x, 9e-3);
    r -= bk * 3e-3 * blob(x - 0.035 * w, y - 0.905, 0.011, 0.012);
    if (female) r -= bk * mature * 4e-3 * blob(x, y - 0.98, 0.1 * w, 0.06);
    return r;
  }
  function anatomyShade(p, front, o) {
    var w = o.w,
      female = o.female,
      mature = o.mature;
    var x = Math.abs(p.x),
      y = p.y;
    var fr = smoothstep(0.15, 0.6, front);
    var r = anatomyRelief(p, front, o);
    var k = 1 + Math.min(0, r + 18e-4) * 4;
    k -= fr * 0.35 * blob(x, y - (female ? 1.025 : 1.035), 5e-3, 6e-3);
    var nipple = 0;
    if (!female && mature > 0) {
      var _nippleAt3 = nippleAt(w),
        _nippleAt4 = _slicedToArray(_nippleAt3, 2),
        nx = _nippleAt4[0],
        ny = _nippleAt4[1];
      nipple = fr * mature * smoothstep(0.0105, 72e-4, Math.hypot(x - nx, (y - ny) * 1.05));
    }
    return {
      k: Math.max(0.72, k),
      nipple: nipple
    };
  }
  function deltoid(p, side, shX) {
    var out = smoothstep(0.55, 0.9, Math.abs(side)) * smoothstep(shX * 0.55, shX * 0.85, Math.abs(p.x));
    return out * smoothstep(1.28, 1.38, p.y) * smoothstep(1.52, 1.47, p.y);
  }
  var Shell = function () {
    function Shell(keys) {
      var folds = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
      var train = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
      _classCallCheck(this, Shell);
      __publicField(this, "rx");
      __publicField(this, "zf");
      __publicField(this, "zb");
      __publicField(this, "e");
      __publicField(this, "top");
      __publicField(this, "bottom");
      __publicField(this, "keyHeights");
      __publicField(this, "folds");
      __publicField(this, "train");
      __publicField(this, "flatFront", false);
      this.folds = folds;
      this.train = train;
      this.rx = new Profile(keys.map(function (k) {
        return [k.y, k.rx];
      }));
      this.zf = new Profile(keys.map(function (k) {
        return [k.y, k.zf];
      }));
      this.zb = new Profile(keys.map(function (k) {
        return [k.y, k.zb];
      }));
      this.e = new Profile(keys.map(function (k) {
        var _a;
        return [k.y, (_a = k.e) != null ? _a : 2.1];
      }));
      this.top = Math.max.apply(Math, _toConsumableArray(keys.map(function (k) {
        return k.y;
      })));
      this.bottom = Math.min.apply(Math, _toConsumableArray(keys.map(function (k) {
        return k.y;
      })));
      this.keyHeights = keys.map(function (k) {
        return k.y;
      });
    }
    return _createClass(Shell, [{
      key: "foldAt",
      value: function foldAt(theta, y) {
        if (!this.folds) return 0;
        var a = this.folds.amp.at(y);
        if (a <= 0) return 0;
        if (this.flatFront) a *= smoothstep(0.1, 0.4, Math.abs(Math.atan2(Math.sin(theta), Math.cos(theta))));
        var phase = theta * this.folds.n + this.folds.phase + y * 1.3;
        var gathered = phase + Math.sin(theta * 3 + this.folds.phase) * 0.22;
        return a * (Math.sin(gathered) * 0.82 + Math.sin(gathered * 2 + y * 2.4) * 0.14 + Math.sin(gathered * 3 - y * 1.7) * 0.04);
      }
    }, {
      key: "at",
      value: function at(theta, y, off, out) {
        var c = Math.cos(theta);
        var rz = lerp(this.zb.at(y), this.zf.at(y), smoothstep(-0.35, 0.35, c));
        var rx = this.rx.at(y);
        var _superR = superR(theta, rx, rz, this.e.at(y)),
          _superR2 = _slicedToArray(_superR, 2),
          x = _superR2[0],
          z = _superR2[1];
        var f = 1 + this.foldAt(theta, y);
        var nx = x / (rx * rx);
        var nz = z / (rz * rz);
        var l = Math.hypot(nx, nz) || 1;
        nx /= l;
        nz /= l;
        var zz = z * f + nz * off;
        var yy = y;
        if (this.train > 0 && c < 0) {
          var k = Math.pow(-c, 2) * smoothstep(0.45, 0.02, y);
          zz -= this.train * k;
          yy -= 0.015 * k;
        }
        return out.set(x * f + nx * off, yy, zz);
      }
    }]);
  }();
  function torsoKeys(m, ease2) {
    var loose = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
    var w = m.w;
    var e = ease2 + loose;
    if (m.female) {
      var b = m.mature;
      return [{
        y: 0.82,
        rx: (0.17 + 0.02 * b) * w + e,
        zf: 0.125 * w + e,
        zb: (0.13 + 0.02 * b) * w + e
      }, {
        y: 0.94,
        rx: (0.16 + 0.016 * b) * w + e,
        zf: 0.118 * w + e,
        zb: (0.125 + 0.018 * b) * w + e
      }, {
        y: 1.06,
        rx: (0.142 - 0.012 * b) * w + e,
        zf: 0.1 * w + e,
        zb: 0.098 * w + e
      }, {
        y: 1.16,
        rx: 0.144 * w + e,
        zf: (0.108 + 4e-3 * b) * w + e,
        zb: 0.1 * w + e
      }, {
        y: 1.27,
        rx: (0.15 + 8e-3 * b) * w + e,
        zf: (0.11 + 0.032 * b) * w + e,
        zb: 0.102 * w + e,
        e: 2.2
      }, {
        y: 1.36,
        rx: 0.168 * w + e,
        zf: (0.108 + 0.016 * b) * w + e,
        zb: 0.1 * w + e,
        e: 2.3
      }, {
        y: 1.43,
        rx: 0.19 * w + e,
        zf: 0.094 * w + e,
        zb: 0.094 * w + e,
        e: 2.7
      }, {
        y: 1.47,
        rx: 0.175 * w + e,
        zf: 0.086 * w + e,
        zb: 0.088 * w + e,
        e: 2.7
      }, {
        y: 1.5,
        rx: 0.128 + e,
        zf: 0.074 + e,
        zb: 0.076 + e,
        e: 2.3
      }, {
        y: 1.525,
        rx: 0.088 + e,
        zf: 0.062 + e,
        zb: 0.066 + e
      }, {
        y: 1.548,
        rx: 0.058 + e * 0.5,
        zf: 0.054 + e * 0.5,
        zb: 0.058 + e * 0.5
      }];
    }
    return [{
      y: 0.82,
      rx: 0.172 * w + e,
      zf: 0.128 * w + e,
      zb: 0.132 * w + e
    }, {
      y: 0.94,
      rx: 0.166 * w + e,
      zf: 0.12 * w + e,
      zb: 0.126 * w + e
    }, {
      y: 1.05,
      rx: 0.158 * w + e,
      zf: 0.118 * w + e + loose,
      zb: 0.114 * w + e
    }, {
      y: 1.18,
      rx: 0.166 * w + e,
      zf: 0.128 * w + e,
      zb: 0.116 * w + e
    }, {
      y: 1.3,
      rx: 0.176 * w + e,
      zf: 0.134 * w + e,
      zb: 0.118 * w + e,
      e: 2.3
    }, {
      y: 1.38,
      rx: 0.19 * w + e,
      zf: 0.126 * w + e,
      zb: 0.116 * w + e,
      e: 2.5
    }, {
      y: 1.44,
      rx: 0.205 * w + e,
      zf: 0.11 * w + e,
      zb: 0.106 * w + e,
      e: 2.9
    }, {
      y: 1.48,
      rx: 0.188 * w + e,
      zf: 0.097 * w + e,
      zb: 0.097 * w + e,
      e: 2.9
    }, {
      y: 1.51,
      rx: 0.14 + e,
      zf: 0.082 + e,
      zb: 0.084 + e,
      e: 2.4
    }, {
      y: 1.535,
      rx: 0.096 + e,
      zf: 0.07 + e,
      zb: 0.074 + e
    }, {
      y: 1.56,
      rx: 0.064 + e * 0.5,
      zf: 0.06 + e * 0.5,
      zb: 0.064 + e * 0.5
    }];
  }
  var V = new THREE9.Vector3();
  function rows(top2, bottom, step) {
    var seams = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];
    var n = Math.max(2, Math.round((top2 - bottom) / step));
    return withSeams(range(bottom, top2, n), seams.filter(function (s) {
      return s > bottom && s < top2;
    }));
  }
  function cols(n) {
    var seams = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
    return withSeams(around(n, -Math.PI), seams);
  }
  function sided(list, k) {
    var y = list[k].y;
    if (k + 1 < list.length && list[k + 1].y === y && !list[k + 1].inner === !list[k].inner) return y + 1e-4;
    if (k > 0 && list[k - 1].y === y && !list[k - 1].inner === !list[k].inner) return y - 1e-4;
    return y;
  }
  function shellMesh(d, shell, top2, hem, o) {
    var _a, _b, _c;
    var hemDepth = (_a = o.hemDepth) != null ? _a : 0.05;
    var profileRows = shell.keyHeights.filter(function (y) {
      return y > hem && y < top2;
    });
    var neckRows = top2 > 1.48 ? range(Math.max(hem, 1.48), top2, Math.max(2, Math.ceil((top2 - Math.max(hem, 1.48)) / 6e-3))) : [];
    var ys = withSeams(_toConsumableArray(new Set([].concat(_toConsumableArray(rows(top2, hem, o.step)), _toConsumableArray(profileRows), _toConsumableArray(neckRows)))).sort(function (a, b) {
      return a - b;
    }), ((_b = o.seams) != null ? _b : []).filter(function (y) {
      return y > hem && y < top2;
    }));
    var outer = _toConsumableArray(ys).reverse();
    var vs = [].concat(_toConsumableArray(outer.map(function (y) {
      return {
        y: y,
        inner: false
      };
    })), [{
      y: hem - 1e-4,
      inner: true
    }, {
      y: hem + hemDepth,
      inner: true
    }]);
    var off = (_c = o.off) != null ? _c : 0;
    grid(d.B.garment, {
      us: cols(o.n, o.colSeams),
      vs: vs.map(function (_v, i) {
        return i;
      }),
      wrapU: true,
      at: function at(theta, i, out) {
        var r = vs[Math.round(i)];
        if (!r.inner) return shell.at(theta, r.y, off, out);
        return shell.at(theta, r.y, off - 7e-3, out);
      },
      vKey: function vKey(i) {
        var r = vs[Math.round(i)];
        return r.inner ? -1e3 - Math.round(i) : r.y;
      },
      paint: function paint(theta, i) {
        var r = vs[Math.round(i)];
        if (r.inner) return {
          c: o.lining,
          kind: KIND.linen
        };
        var p = o.paint(theta, sided(vs, Math.round(i)));
        var f = shell.foldAt(theta, r.y);
        if (f !== 0) p.c = shade(p.c, 1 + f * 1.6);
        return p;
      },
      weights: function weights(p) {
        return trunkWeights(p, d.m, {
          skirt: o.skirt,
          belly: o.bellyOff ? false : true
        });
      },
      uv: function uv(theta, i) {
        return [theta / (Math.PI * 2) * 8, vs[Math.round(i)].y * 4];
      }
    });
  }
  function strip(d, shell, o) {
    var _a;
    var ys = rows(o.y1, o.y0, (_a = o.step) != null ? _a : 0.04);
    var hw = typeof o.halfW === "number" ? function () {
      return o.halfW;
    } : o.halfW;
    var us = [-1, -1, -0.5, 0, 0.5, 1, 1];
    grid(d.B.garment, {
      us: us.map(function (_u, i) {
        return i;
      }),
      vs: ys,
      flip: true,
      at: function at(i, y, out) {
        var u = us[Math.round(i)];
        var edge = Math.round(i) === 0 || Math.round(i) === us.length - 1;
        shell.at(o.theta0, y, 0, V);
        var r = Math.hypot(V.x, V.z) || 0.1;
        var theta = o.theta0 + u * hw(y) / r;
        return shell.at(theta, y, edge ? 5e-4 : o.lift, out);
      },
      paint: function paint() {
        return o.paint;
      },
      weights: function weights(p) {
        return o.weights ? o.weights(p) : trunkWeights(p, d.m, {
          skirt: p.y < 0.9
        });
      },
      uv: function uv(i, y) {
        var _a2;
        return [(y - o.y0) / ((_a2 = o.uvScale) != null ? _a2 : 0.06), (us[Math.round(i)] + 1) / 2];
      }
    });
  }
  function ring(d, shell, o) {
    var _a;
    var n = (_a = o.n) != null ? _a : 40;
    var vs = [o.y0, o.y0].concat(_toConsumableArray(range(o.y0, o.y1, Math.max(2, Math.ceil((o.y1 - o.y0) / 6e-3))).slice(1, -1)), [o.y1, o.y1]);
    grid(d.B.garment, {
      us: around(n, -Math.PI),
      vs: vs.map(function (_v, i) {
        return i;
      }),
      wrapU: true,
      flip: true,
      at: function at(theta, i, out) {
        var _a2;
        var k = Math.round(i);
        var y = vs[k];
        var edge = k === 0 || k === vs.length - 1;
        var t = (y - o.y0) / (o.y1 - o.y0);
        var lift = edge ? Math.min(o.lift, 15e-4) : o.lift + ((_a2 = o.bulge) != null ? _a2 : 0) * Math.sin(t * Math.PI);
        return shell.at(theta, y, lift, out);
      },
      paint: function paint() {
        return o.paint;
      },
      weights: function weights(p) {
        return o.weights ? o.weights(p) : trunkWeights(p, d.m, {
          skirt: p.y < 0.9
        });
      },
      uv: function uv(theta, i) {
        var _a2;
        return [(theta + Math.PI) / (Math.PI * 2) * ((_a2 = o.uvRepeat) != null ? _a2 : 10), (vs[Math.round(i)] - o.y0) / (o.y1 - o.y0)];
      }
    });
  }
  var ARM = new Profile([[WRIST_Y - 0.01, 0.03], [0.95, 0.034], [1.05, 0.042], [EL_Y, 0.045], [1.25, 0.05], [1.35, 0.056], [SH_Y, 0.062]]);
  function sleeve(d, s, sp) {
    var _a;
    var w = d.m.w;
    var x0 = s * d.m.shX;
    var top2 = SH_Y + 0.036;
    var ease2 = 7e-3 + ((_a = sp.ease) != null ? _a : 0) + (sp.type === "short" ? 6e-3 : 0);
    var end = WRIST_Y + 0.012;
    if (sp.type === "short") end = SH_Y - 0.15;
    if (sp.type === "rolled") end = EL_Y - 0.06;
    if (sp.type === "puff") end = EL_Y - 0.03;
    if (sp.type === "bell") end = 0.88;
    if (sp.type === "wide") end = 0.9;
    var slashes = 7;
    var radius = function radius(theta, y) {
      if (y > SH_Y) {
        var k = Math.min(1, (y - SH_Y) / (top2 - SH_Y));
        return (ARM.at(SH_Y) * w + ease2 + (sp.type === "slashed" || sp.type === "puff" ? 0.012 : 0)) * Math.sqrt(Math.max(0, 1 - k * k));
      }
      var r = ARM.at(y) * w + ease2;
      if (sp.type === "puff") {
        var _k10 = smoothstep(SH_Y, EL_Y - 0.03, y);
        r += 0.022 * Math.sin(Math.min(1, _k10 * 1.08) * Math.PI * 0.95 + 0.15) + 4e-3 * Math.sin(theta * 9);
      }
      if (sp.type === "slashed" && y > EL_Y + 0.02) {
        var _k11 = smoothstep(SH_Y + 0.01, EL_Y + 0.03, y);
        var puff = Math.sin(_k11 * Math.PI) * 0.02 + 0.01;
        var slash = Math.cos(theta * slashes) > 0.45 ? -0.012 : 4e-3 * Math.cos(theta * slashes * 2);
        r += puff + (_k11 > 0.08 && _k11 < 0.92 ? slash * Math.sin(_k11 * Math.PI) : 0);
      }
      if (sp.type === "rolled" && y < EL_Y + 0.02) r += 8e-3;
      if (sp.type === "bell" && y < EL_Y) r += Math.pow(smoothstep(EL_Y, end, y), 1.6) * 0.07;
      if (sp.type === "wide") r += Math.pow(smoothstep(SH_Y, end, y), 1.4) * 0.05;
      return r;
    };
    var cx = function cx(y) {
      return x0 + s * smoothstep(SH_Y, EL_Y, y) * 8e-3;
    };
    var seams = [];
    var cuffH = 0.035;
    if (sp.cuff && (sp.type === "fitted" || sp.type === "slashed")) seams.push(end + cuffH);
    if (sp.type === "slashed") seams.push(EL_Y + 0.02);
    var base = [].concat(_toConsumableArray(range(SH_Y - 0.02, top2, 4)), _toConsumableArray(range(EL_Y + 0.05, SH_Y - 0.02, 4)), _toConsumableArray(range(EL_Y - 0.05, EL_Y + 0.05, 4)), _toConsumableArray(range(end, EL_Y - 0.05, Math.max(2, Math.round((EL_Y - 0.05 - end) / 0.05)))));
    var uniq = _toConsumableArray(new Set(base.map(function (y) {
      return Math.round(y * 1e5) / 1e5;
    }))).filter(function (y) {
      return y >= end && y <= top2;
    }).sort(function (a, b) {
      return a - b;
    });
    var ys = withSeams(uniq, seams.filter(function (y) {
      return y > end && y < top2;
    }));
    var outer = _toConsumableArray(ys).reverse();
    var hasLining = sp.type === "bell" || sp.type === "wide";
    var vs = [].concat(_toConsumableArray(outer.map(function (y) {
      return {
        y: y,
        inner: false
      };
    })), [{
      y: end - 1e-4,
      inner: true
    }, {
      y: end + (hasLining ? 0.12 : 0.02),
      inner: true
    }]);
    var ang = withSeams(around(sp.type === "slashed" ? 21 : sp.type === "puff" ? 16 : 14, -Math.PI), []);
    grid(d.B.garment, {
      us: ang,
      vs: vs.map(function (_v, i) {
        return i;
      }),
      wrapU: true,
      at: function at(theta, i, out) {
        var r = vs[Math.round(i)];
        var rr = r.inner ? radius(theta, Math.max(r.y, end + 5e-3)) - 6e-3 : radius(theta, r.y);
        var back = hasLining && r.y < EL_Y ? -Math.pow(smoothstep(EL_Y, end, r.y), 2) * 0.03 : 0;
        return out.set(cx(r.y) + Math.sin(theta) * rr, r.y, Math.cos(theta) * rr * 1.04 + back);
      },
      vKey: function vKey(i) {
        var r = vs[Math.round(i)];
        return r.inner ? -1e3 - Math.round(i) : r.y;
      },
      paint: function paint(theta, i) {
        var _a2, _b, _c, _d2, _e;
        var k0 = Math.round(i);
        var r = __spreadProps(__spreadValues({}, vs[k0]), {
          y: sided(vs, k0)
        });
        if (r.inner) return {
          c: (_a2 = sp.c2) != null ? _a2 : shade(sp.c, 0.7),
          kind: KIND.linen
        };
        if (sp.cuff && (sp.type === "fitted" || sp.type === "slashed") && r.y < end + cuffH) {
          return sp.cuffKind === KIND.embroidery ? {
            c: sp.cuff,
            kind: KIND.embroidery,
            c2: col("#f0d27a")
          } : {
            c: sp.cuff,
            kind: (_b = sp.cuffKind) != null ? _b : sp.kind
          };
        }
        if (sp.type === "slashed" && r.y > EL_Y + 0.02 && r.y < SH_Y + 0.02) {
          var inSlash = Math.cos(theta * slashes) > 0.45;
          if (inSlash) return {
            c: (_c = sp.c2) != null ? _c : d.C.linen,
            kind: KIND.linen
          };
          return {
            c: (_d2 = sp.upper) != null ? _d2 : sp.c,
            kind: (_e = sp.upperKind) != null ? _e : sp.kind
          };
        }
        if (sp.type === "puff") return {
          c: shade(sp.c, 0.94 + 0.06 * Math.sin(theta * 9)),
          kind: sp.kind
        };
        if (sp.patch && r.y < SH_Y - 0.025 && r.y > SH_Y - 0.13) {
          var a = Math.atan2(Math.sin(theta - s * Math.PI / 2), Math.cos(theta - s * Math.PI / 2));
          var yy = (r.y - (SH_Y - 0.0775)) / 0.0525;
          var e = Math.pow(a / 0.75, 2) + yy * yy;
          if (e < 1) return {
            c: e > 0.62 ? sp.patch.edge : sp.patch.c,
            kind: KIND.embroidery,
            c2: sp.patch.edge
          };
        }
        return {
          c: sp.upper && r.y > EL_Y + 0.02 ? sp.upper : sp.c,
          kind: sp.kind
        };
      },
      weights: function weights(p) {
        var anchor = smoothstep(SH_Y - 0.035, SH_Y + 0.025, p.y) * (1 - smoothstep(d.m.shX - 0.025, d.m.shX + 0.025, Math.abs(p.x)));
        var arm = armWeights(p, s);
        return [BI.spine, anchor].concat(_toConsumableArray(arm.map(function (value, i) {
          return i % 2 ? value * (1 - anchor) : value;
        })));
      },
      uv: function uv(theta, i) {
        return [(theta + Math.PI) / (Math.PI * 2) * 3, vs[Math.round(i)].y * 6];
      }
    });
    if (sp.type === "rolled" || sp.type === "puff") {
      var y0 = end;
      var band = sp.type === "rolled" ? 0.028 : 0.014;
      grid(d.B.garment, {
        us: around(16),
        vs: range(0, Math.PI * 2, 8),
        wrapU: true,
        flip: true,
        at: function at(theta, a, out) {
          var rr = radius(theta, y0 + 0.02) + (sp.type === "rolled" ? 2e-3 : -0.012) + Math.cos(a) * (band * 0.35);
          var y = y0 + band * 0.5 + Math.sin(a) * band * 0.5;
          return out.set(cx(y) + Math.sin(theta) * rr, y, Math.cos(theta) * rr * 1.04);
        },
        paint: function paint() {
          return {
            c: shade(sp.c, 0.92),
            kind: sp.kind
          };
        },
        weights: function weights(p) {
          return armWeights(p, s);
        }
      });
    }
  }
  function belt(d, shell, y, o) {
    var _a;
    var lift = (_a = o.lift) != null ? _a : 4e-3;
    var beltW = function beltW(p) {
      return trunkWeights(p, d.m);
    };
    ring(d, shell, {
      y0: y - o.h / 2,
      y1: y + o.h / 2,
      lift: lift,
      paint: {
        c: o.c,
        kind: o.kind
      },
      n: 30,
      bulge: 3e-3,
      weights: beltW
    });
    var front = shell.at(0, y, lift + 6e-3, new THREE9.Vector3());
    var gold = d.C.gold;
    var metal = function metal(c, r) {
      var cc = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : gold;
      var rot = arguments.length > 3 ? arguments[3] : undefined;
      var seg = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 10;
      var rings = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 6;
      return ellipsoid(d.B.metal, c, r, function () {
        return {
          c: cc
        };
      }, beltW, seg, rings, rot);
    };
    if (o.buckle === "frame") {
      var pts = [];
      var bw = 0.022;
      var bh = o.h * 0.75;
      for (var i = 0; i <= 16; i++) {
        var a = i / 16 * Math.PI * 2;
        pts.push(new THREE9.Vector3(front.x + Math.cos(a) * bw, y + Math.sin(a) * bh, front.z + 2e-3));
      }
      tube(d.B.metal, new Path(pts, 32), {
        radius: function radius() {
          return [4e-3, 4e-3];
        },
        paint: function paint() {
          return {
            c: col("#c8b07a")
          };
        },
        weights: beltW,
        seg: 6,
        steps: 24
      });
    } else if (o.buckle === "round") {
      metal(new THREE9.Vector3(front.x, y, front.z + 2e-3), [0.03, 0.03, 9e-3]);
      ellipsoid(d.B.metal, new THREE9.Vector3(front.x, y, front.z + 0.01), [0.012, 0.012, 7e-3], function () {
        return {
          c: col("#1f7a4a")
        };
      }, beltW, 10, 8);
      for (var _i86 = 0; _i86 < 8; _i86++) {
        var _a10 = _i86 / 8 * Math.PI * 2;
        metal(new THREE9.Vector3(front.x + Math.cos(_a10) * 0.021, y + Math.sin(_a10) * 0.021, front.z + 9e-3), [4e-3, 4e-3, 3e-3], col("#f3e6b0"), void 0, 6, 4);
      }
    } else if (o.buckle === "plaques") {
      for (var _i87 = -4; _i87 <= 4; _i87++) {
        var th = _i87 * 0.3;
        var p = shell.at(th, y, lift + 4e-3, new THREE9.Vector3());
        ellipsoid(d.B.metal, p, [0.012, o.h * 0.42, 4e-3], function () {
          return {
            c: gold
          };
        }, beltW, 8, 5, new THREE9.Euler(0, th, 0));
      }
    } else {
      var k = shell.at(0.35, y, lift + 0.01, new THREE9.Vector3());
      ellipsoid(d.B.garment, k, [0.016, 0.014, 0.012], function () {
        return {
          c: o.c,
          kind: o.kind
        };
      }, beltW, 10, 7);
      for (var _i88 = 0, _arr21 = [-8e-3, 0.01]; _i88 < _arr21.length; _i88++) {
        var dx = _arr21[_i88];
        var _pts5 = [k.clone(), new THREE9.Vector3(k.x + dx, k.y - 0.1, k.z + 0.012), new THREE9.Vector3(k.x + dx * 1.4, k.y - o.hang, k.z + 0.016)];
        tube(d.B.garment, new Path(_pts5, 12), {
          radius: function radius(t) {
            return [7e-3 * capsuleR(t, 0, 0.1), 7e-3 * capsuleR(t, 0, 0.1)];
          },
          paint: function paint() {
            return {
              c: o.c,
              kind: o.kind
            };
          },
          weights: function weights(p) {
            return trunkWeights(p, d.m, {
              skirt: true
            });
          },
          seg: 7,
          steps: 8
        });
      }
    }
    if (o.hang && o.buckle !== "knot") {
      var p0 = shell.at(0.08, y, lift + 4e-3, new THREE9.Vector3());
      var _pts6 = [p0, shell.at(0.1, y - 0.1, lift + 0.01, new THREE9.Vector3()), shell.at(0.11, y - o.hang, lift + 0.012, new THREE9.Vector3())];
      tube(d.B.garment, new Path(_pts6, 16, new THREE9.Vector3(0, 0, 1)), {
        radius: function radius(t) {
          return [25e-4, 0.012 * (t > 0.95 ? 0.8 : 1)];
        },
        paint: function paint() {
          return {
            c: o.c,
            kind: o.kind
          };
        },
        weights: function weights(p) {
          return trunkWeights(p, d.m, {
            skirt: true
          });
        },
        seg: 6,
        steps: 10
      });
      metal(_pts6[2].clone().add(new THREE9.Vector3(0, -6e-3, 3e-3)), [9e-3, 0.012, 4e-3]);
    }
    if (o.pouch) {
      var _th6 = -0.95;
      var _p4 = shell.at(_th6, y - 0.06, lift + 0.02, new THREE9.Vector3());
      var pw = function pw(q) {
        return trunkWeights(q, d.m, {
          skirt: true
        });
      };
      ellipsoid(d.B.garment, _p4, [0.042, 0.05, 0.022], function (_q, n) {
        return {
          c: shade(d.C.leather, 0.9 + n.y * 0.1),
          kind: KIND.leather
        };
      }, pw, 12, 8, new THREE9.Euler(0, _th6, 0));
      ellipsoid(d.B.garment, _p4.clone().add(new THREE9.Vector3(0, 0.03, 0)).addScaledVector(new THREE9.Vector3(Math.sin(_th6), 0, Math.cos(_th6)), 6e-3), [0.045, 0.022, 0.022], function () {
        return {
          c: shade(d.C.leather, 0.75),
          kind: KIND.leather
        };
      }, pw, 10, 6, new THREE9.Euler(0, _th6, 0));
      metal(_p4.clone().add(new THREE9.Vector3(0, 0.012, 0)).addScaledVector(new THREE9.Vector3(Math.sin(_th6), 0, Math.cos(_th6)), 0.025), [6e-3, 6e-3, 4e-3]);
    }
    if (o.scabbard) {
      var _th7 = 1.35;
      var top2 = shell.at(_th7, y - 0.01, lift + 0.025, new THREE9.Vector3());
      var dir = new THREE9.Vector3(0.06, -1, -0.45).normalize();
      var tip = top2.clone().addScaledVector(dir, 0.78);
      var sw = function sw(p) {
        var t = Math.min(1, Math.max(0, (top2.y - p.y) / 0.7));
        return [BI.pelvis, 1 - t * 0.7, BI.skBL, t * 0.7];
      };
      tube(d.B.garment, new Path([top2, top2.clone().lerp(tip, 0.5), tip], 20, new THREE9.Vector3(1, 0, 0)), {
        radius: function radius(t) {
          return [9e-3 * (1 - t * 0.3), 0.026 * (1 - t * 0.45) * capsuleR(t, 0.02, 0.06)];
        },
        paint: function paint() {
          return {
            c: col("#2a1c14"),
            kind: KIND.leather
          };
        },
        weights: sw,
        seg: 10,
        steps: 12
      });
      for (var _i89 = 0, _arr22 = [0.04, 0.3]; _i89 < _arr22.length; _i89++) {
        var t = _arr22[_i89];
        var q = top2.clone().lerp(tip, t);
        ellipsoid(d.B.metal, q, [0.013, 6e-3, 0.03], function () {
          return {
            c: gold
          };
        }, sw, 8, 5, new THREE9.Euler(-0.42, 0, 0));
      }
      ellipsoid(d.B.metal, tip.clone().addScaledVector(dir, -0.03), [0.011, 0.035, 0.018], function () {
        return {
          c: gold
        };
      }, sw, 10, 6, new THREE9.Euler(-0.42, 0, 0));
      var up = dir.clone().negate();
      var guard = top2.clone().addScaledVector(up, 0.012);
      ellipsoid(d.B.metal, guard, [0.012, 9e-3, 0.075], function () {
        return {
          c: col("#b8b4a8")
        };
      }, sw, 10, 6, new THREE9.Euler(-0.42, 0, 0));
      var gripEnd = guard.clone().addScaledVector(up, 0.1);
      tube(d.B.garment, new Path([guard, gripEnd], 6), {
        radius: function radius() {
          return [0.011, 0.011];
        },
        paint: function paint() {
          return {
            c: col("#3a2418"),
            kind: KIND.leather
          };
        },
        weights: sw,
        seg: 8,
        steps: 4
      });
      ellipsoid(d.B.metal, gripEnd.clone().addScaledVector(up, 0.014), [0.017, 0.017, 0.017], function () {
        return {
          c: gold
        };
      }, sw, 10, 8);
    }
  }
  function lacing(d, shell, y0, y1, gap, c, lift, eyelets) {
    var n = Math.max(3, Math.round((y1 - y0) / 0.035));
    var pts = [];
    for (var i = 0; i <= n; i++) {
      var y = lerp(y1, y0, i / n);
      shell.at(0, y, 0, V);
      var r = Math.hypot(V.x, V.z);
      var side = i % 2 ? 1 : -1;
      pts.push(shell.at(side * gap / r, y, lift + 3e-3, new THREE9.Vector3()));
      if (eyelets) {
        for (var _i90 = 0, _arr23 = [-1, 1]; _i90 < _arr23.length; _i90++) {
          var s = _arr23[_i90];
          ellipsoid(d.B.metal, shell.at(s * gap / r, y, lift + 2e-3, new THREE9.Vector3()), [4e-3, 4e-3, 2e-3], function () {
            return {
              c: col("#c9b27a")
            };
          }, function (p) {
            return trunkWeights(p, d.m);
          }, 6, 4);
        }
      }
    }
    tube(d.B.garment, new Path(pts, n * 6), {
      radius: function radius() {
        return [22e-4, 22e-4];
      },
      paint: function paint() {
        return {
          c: c,
          kind: KIND.linen
        };
      },
      weights: function weights(p) {
        return trunkWeights(p, d.m);
      },
      seg: 5,
      steps: n * 5
    });
    var t = pts[0];
    for (var _i91 = 0, _arr24 = [-1, 1]; _i91 < _arr24.length; _i91++) {
      var _s4 = _arr24[_i91];
      var lp = [t, new THREE9.Vector3(t.x + _s4 * 0.018, t.y + 0.01, t.z + 4e-3), new THREE9.Vector3(t.x + _s4 * 0.01, t.y - 4e-3, t.z + 6e-3), t.clone()];
      tube(d.B.garment, new Path(lp, 12), {
        radius: function radius() {
          return [25e-4, 25e-4];
        },
        paint: function paint() {
          return {
            c: c,
            kind: KIND.linen
          };
        },
        weights: function weights(p) {
          return trunkWeights(p, d.m);
        },
        seg: 5,
        steps: 8
      });
    }
  }
  function buttons(d, shell, y0, y1, n, lift) {
    for (var i = 0; i < n; i++) {
      var y = lerp(y1, y0, i / Math.max(1, n - 1));
      var p = shell.at(0, y, lift + 3e-3, new THREE9.Vector3());
      ellipsoid(d.B.metal, p, [65e-4, 65e-4, 4e-3], function () {
        return {
          c: d.C.gold
        };
      }, function (q) {
        return trunkWeights(q, d.m);
      }, 8, 6);
    }
  }
  function necklace(d, shell, pendant) {
    var pts = [];
    for (var i = 0; i <= 16; i++) {
      var th = -Math.PI * 0.95 + i / 16 * Math.PI * 1.9;
      var front = Math.cos(th);
      var y = lerp(1.515, 1.37, Math.pow(Math.max(0, front), 1.5)) - (front < 0 ? 0 : 0);
      pts.push(shell.at(th, Math.max(y, 1.36), 6e-3, new THREE9.Vector3()));
    }
    var w = function w(p) {
      return trunkWeights(p, d.m, {
        belly: false
      });
    };
    tube(d.B.metal, new Path(pts, 48), {
      radius: function radius(t) {
        var bead = 24e-4 + 12e-4 * Math.abs(Math.sin(t * 160));
        return [bead, bead];
      },
      paint: function paint() {
        return {
          c: d.C.gold
        };
      },
      weights: w,
      seg: 5,
      steps: 44
    });
    var c = shell.at(0, 1.35, 0.012, new THREE9.Vector3());
    if (pendant === "medallion") {
      ellipsoid(d.B.metal, c, [0.026, 0.026, 6e-3], function (_p2, n) {
        return {
          c: shade(d.C.gold, 0.9 + n.z * 0.2)
        };
      }, w, 14, 6);
      ellipsoid(d.B.metal, c.clone().add(new THREE9.Vector3(0, 0, 5e-3)), [0.015, 0.015, 4e-3], function () {
        return {
          c: shade(d.C.gold, 0.75)
        };
      }, w, 12, 6);
    } else {
      ellipsoid(d.B.metal, c, [0.016, 0.02, 6e-3], function () {
        return {
          c: d.C.gold
        };
      }, w, 12, 8);
      ellipsoid(d.B.metal, c.clone().add(new THREE9.Vector3(0, 0, 5e-3)), [0.011, 0.014, 7e-3], function () {
        return {
          c: col("#1f8a52")
        };
      }, w, 12, 8);
    }
  }
  function cloak(d, c, lining, fur, kind) {
    var w = d.m.w;
    var sh = d.m.shX + 0.075 * w;
    var hemY = 0.38;
    var keys = new Profile([[hemY, sh + 0.16], [0.8, sh + 0.1], [1.2, sh + 0.05], [SH_Y, sh + 0.012], [1.5, sh - 0.06], [1.545, 0.09]]);
    var depth = new Profile([[hemY, 0.33 * w], [0.8, 0.26 * w], [1.2, 0.18 * w], [SH_Y, 0.15 * w], [1.5, 0.12], [1.545, 0.085]]);
    var open = function open(y) {
      return lerp(1.7, 0.25, smoothstep(1.36, 1.54, y));
    };
    var ys = rows(1.545, hemY, 0.065);
    var outer = _toConsumableArray(ys).reverse();
    var us = range(-1, 1, 16);
    var loop = [].concat(_toConsumableArray(us.map(function (u) {
      return {
        u: u,
        inner: false
      };
    })), _toConsumableArray(_toConsumableArray(us).reverse().map(function (u) {
      return {
        u: u,
        inner: true
      };
    })));
    var _at3 = function at(u, y, inner, out) {
      var o = open(y);
      var theta = Math.PI + u * (Math.PI - o);
      var rx = keys.at(y);
      var rz = depth.at(y);
      var k = smoothstep(1.3, hemY, y);
      var fold = 1 + 0.05 * k * Math.sin(u * 14);
      var inset = inner ? 7e-3 : 0;
      var nape = Math.pow(Math.max(0, -Math.cos(theta)), 2) * smoothstep(1.47, 1.545, y) * 0.045;
      return out.set(Math.sin(theta) * (rx * fold - inset), y - nape, Math.cos(theta) * (rz * fold - inset) - 0.01 - k * 0.04);
    };
    grid(d.B.garment, {
      us: loop.map(function (_l, i) {
        return i;
      }),
      vs: outer,
      wrapU: true,
      at: function at(i, y, out) {
        var l = loop[Math.round(i)];
        return _at3(l.u, y, l.inner, out);
      },
      paint: function paint(i, y) {
        var l = loop[Math.round(i)];
        if (l.inner) return {
          c: lining,
          kind: KIND.linen
        };
        var k = smoothstep(1.3, hemY, y);
        return {
          c: shade(c, 1 + 0.12 * k * Math.sin(l.u * 14)),
          kind: kind
        };
      },
      weights: function weights(p) {
        var k = smoothstep(1.53, 1.28, p.y);
        return [BI.spine, 1 - k, BI.cloak, k];
      }
    });
    for (var _i92 = 0, _arr25 = [-1, 1]; _i92 < _arr25.length; _i92++) {
      var s = _arr25[_i92];
      ellipsoid(d.B.metal, new THREE9.Vector3(s * 0.035, 1.505, 0.075), [0.012, 0.012, 5e-3], function () {
        return {
          c: d.C.gold
        };
      }, function () {
        return [BI.spine, 1];
      }, 10, 6);
    }
    if (fur !== "none") {
      var furC = fur === "ermine" ? col("#f2eee6") : col("#6a4a30");
      var spot = fur === "ermine" ? col("#141210") : col("#4a3220");
      var reach = d.m.shX + 0.06 * w;
      var mantle = function mantle(theta, t, out) {
        var side = Math.abs(Math.sin(theta));
        var front = Math.cos(theta);
        var k = Math.pow(Math.min(1, t / 0.62), 0.6);
        var rx = lerp(0.08, reach, k);
        var rz = lerp(0.075, 0.14 * w + 0.025, k) + (front > 0 ? 8e-3 : 0);
        var y = 1.558 - t * lerp(0.22, 0.17, side) - Math.max(0, front) * t * 0.04;
        var _superR3 = superR(theta, rx, rz, 2.4),
          _superR4 = _slicedToArray(_superR3, 2),
          x = _superR4[0],
          z = _superR4[1];
        return out.set(x, y, z);
      };
      grid(d.B.garment, {
        us: around(30, -Math.PI),
        vs: range(0, 1, 5),
        wrapU: true,
        at: function at(theta, t, out) {
          return mantle(theta, t, out);
        },
        paint: function paint() {
          return {
            c: furC,
            kind: KIND.fur,
            c2: spot
          };
        },
        weights: function weights(p) {
          return trunkWeights(p, d.m, {
            belly: false
          });
        },
        uv: function uv(theta, t) {
          return [(theta + Math.PI) * 2.2, t * 1.2];
        }
      });
      var hem = [];
      for (var i = 0; i <= 36; i++) hem.push(mantle(-Math.PI + i / 36 * Math.PI * 2, 1, new THREE9.Vector3()));
      hem[36] = hem[0].clone();
      tube(d.B.garment, new Path(hem, 72), {
        radius: function radius() {
          return [0.018, 0.018];
        },
        paint: function paint() {
          return {
            c: furC,
            kind: KIND.fur,
            c2: spot
          };
        },
        weights: function weights(p) {
          return trunkWeights(p, d.m, {
            belly: false
          });
        },
        seg: 7,
        steps: 36,
        uv: function uv(t, th) {
          return [t * 30, th];
        }
      });
    }
  }
  function collar(d, shell, y0, y1, body, edge) {
    var trimY = y1 - 0.014;
    var vs = [].concat(_toConsumableArray(range(y0, trimY, 3)), [trimY], _toConsumableArray(range(trimY, y1, 2).slice(1)), [y1, y1 - 0.02]);
    grid(d.B.garment, {
      us: around(28, -Math.PI),
      vs: vs.map(function (_v, i) {
        return i;
      }),
      wrapU: true,
      flip: true,
      at: function at(theta, i, out) {
        var k = Math.round(i);
        var y = vs[k];
        var inner = k === vs.length - 1;
        shell.at(theta, y0, 4e-3, V);
        var t = smoothstep(y0, y0 + 0.035, y);
        var r0 = Math.hypot(V.x, V.z);
        var r = lerp(r0, neckRadius(d.head.s, y) + 3e-3 + (y - y0) * 0.015, t) - (inner ? 4e-3 : 0);
        return out.set(Math.sin(theta) * r, y, lerp(Math.cos(theta) * r, Math.cos(theta) * r * 1.02 + neckZ(y), t));
      },
      paint: function paint(_theta, i) {
        var k = Math.round(i);
        return vs[k] >= trimY && k > 3 ? edge : body;
      },
      weights: function weights(p) {
        return neckWeights(p, y0, y1);
      },
      uv: function uv(theta, i) {
        return [(theta + Math.PI) / (Math.PI * 2) * 10, Math.min(1, Math.max(0, (vs[Math.round(i)] - trimY) / (y1 - trimY)))];
      }
    });
  }
  var EMB = function EMB(base) {
    return {
      c: base,
      kind: KIND.embroidery,
      c2: mixCol(base, col("#ffe9a8"), 0.6)
    };
  };
  function skirtShell(d, joinY, hem, flare, o) {
    var _a, _b, _c, _d2;
    var t = torsoKeys(d.m, 0.012 + ((_a = o.hipsEase) != null ? _a : 0));
    var tp = new Profile(t.map(function (k) {
      return [k.y, k.rx];
    }));
    var tzf = new Profile(t.map(function (k) {
      return [k.y, k.zf];
    }));
    var tzb = new Profile(t.map(function (k) {
      return [k.y, k.zb];
    }));
    var w = d.m.w;
    var fit = (_b = o.fit) != null ? _b : 0.9;
    var keys = [];
    var add = function add(y, rx, zf, zb) {
      return keys.push({
        y: y,
        rx: rx,
        zf: zf,
        zb: zb
      });
    };
    add(joinY, tp.at(joinY) + 4e-3, tzf.at(joinY) + 4e-3, tzb.at(joinY) + 4e-3);
    if (fit < joinY - 0.05) add(fit, tp.at(fit) + 6e-3, tzf.at(fit) + 6e-3, tzb.at(fit) + 6e-3);
    var hipR = tp.at(Math.min(fit, 0.9)) + 6e-3;
    var span = Math.min(fit, joinY) - hem;
    for (var _i93 = 0, _arr26 = [0.3, 0.62, 1]; _i93 < _arr26.length; _i93++) {
      var k = _arr26[_i93];
      var y = Math.min(fit, joinY) - span * k;
      var r = lerp(hipR, flare * w, Math.pow(k, 0.85));
      add(y, r, r * ((_c = o.zf) != null ? _c : 0.86), r * 0.9);
    }
    var amp = new Profile([[hem - 0.1, o.amp], [hem, o.amp], [lerp(hem, Math.min(fit, joinY), 0.6), o.amp * 0.4], [Math.min(fit, joinY) - 0.02, 0], [joinY + 0.1, 0]]);
    return new Shell(keys, {
      n: o.folds,
      amp: amp,
      phase: 0.4
    }, (_d2 = o.train) != null ? _d2 : 0);
  }
  function footwearFor(outfit, noble) {
    switch (outfit) {
      case "surcoat":
      case "riding_coat":
        return "tall_boots";
      case "doublet":
        return noble ? "tall_boots" : "poulaines";
      case "tunic":
      case "smock":
        return "boots";
      case "gown":
      case "court_dress":
      case "cotehardie":
        return "poulaines";
      default:
        return "shoes";
    }
  }
  function buildBareBody(d) {
    var m = d.m,
      C = d.C,
      B = d.B;
    var w = m.w;
    var keys = torsoKeys(m, 0).map(function (k) {
      if (m.female) return k;
      var waist = k.y >= 1.2 ? 1 : k.y >= 1 ? 0.9 + 0.1 * smoothstep(1, 1.2, k.y) : 0.9 + 0.04 * smoothstep(1, 0.82, k.y);
      return __spreadProps(__spreadValues({}, k), {
        rx: k.rx * waist,
        zf: k.zf * (k.y < 1.15 && k.y > 0.9 ? 0.93 : 1)
      });
    });
    var torso = new Shell([{
      y: 0.73,
      rx: 0.05 * w,
      zf: 0.04 * w,
      zb: 0.05 * w
    }, {
      y: 0.77,
      rx: 0.12 * w,
      zf: 0.085 * w,
      zb: 0.11 * w
    }].concat(_toConsumableArray(keys)));
    var skinC = C.skin;
    var ys = _toConsumableArray(new Set([].concat(_toConsumableArray(range(0.73, 1.548, 92)), _toConsumableArray(range(1, 1.07, 10)), _toConsumableArray(range(1.44, 1.52, 10)), _toConsumableArray(keys.map(function (k) {
      return k.y;
    }))))).sort(function (a, b) {
      return a - b;
    }).filter(function (y, i, all) {
      return i === 0 || y - all[i - 1] > 25e-4;
    });
    var anat = {
      w: w,
      female: m.female,
      mature: m.mature
    };
    var base = new THREE9.Vector3();
    var nippleC = mixCol(skinC, col("#8a4a3c"), 0.32);
    grid(B.bare, {
      us: around(96, -Math.PI),
      vs: _toConsumableArray(ys).reverse(),
      wrapU: true,
      at: function at(theta, y, out) {
        torso.at(theta, y, 0, base);
        var dl = deltoid(base, Math.sin(theta), m.shX) * Math.exp(-Math.pow((y - 1.4) / 0.058, 2)) * 0.034 * w;
        return torso.at(theta, y, anatomyRelief(base, Math.cos(theta), anat) + dl, out);
      },
      paint: function paint(theta, y) {
        torso.at(theta, y, 0, base);
        var _anatomyShade = anatomyShade(base, Math.cos(theta), anat),
          k = _anatomyShade.k,
          nipple = _anatomyShade.nipple;
        return {
          c: shade(mixCol(skinC, nippleC, nipple), k),
          kind: KIND.linen
        };
      },
      weights: function weights(p) {
        var tw = trunkWeights(p, m, {});
        var overArm = smoothstep(0.075 * w, 0.035 * w, Math.hypot(Math.abs(p.x) - m.shX, p.z)) * smoothstep(SH_Y - 0.06, SH_Y - 0.01, p.y);
        var dl = deltoid(p, Math.sign(p.x) * Math.min(1, Math.abs(p.x) / (Math.hypot(p.x, p.z) || 1)), m.shX) * overArm * 0.75;
        var front = p.z / (Math.hypot(p.x, p.z) || 1);
        var hp2 = smoothstep(0.95, 0.8, p.y) * smoothstep(5e-3, 0.05, Math.abs(p.x)) * lerp(0.35, 0.75, smoothstep(-0.6, 0.6, front));
        if (dl <= 0.01 && hp2 <= 0.01) return tw;
        var keep = 1 - dl - hp2;
        var out = tw.map(function (v, i) {
          return i % 2 ? v * keep : v;
        });
        if (dl > 0.01) out.push(p.x > 0 ? BI.shL : BI.shR, dl);
        if (hp2 > 0.01) out.push(p.x > 0 ? BI.hipL : BI.hipR, hp2);
        return out;
      },
      uv: function uv() {
        return [0.02, 0.5];
      }
    });
    var _loop18 = function _loop18() {
      var s = _arr27[_i94];
      var x0 = s * m.shX;
      var R0 = 0.03 * w;
      var top2 = SH_Y + R0 * 0.98;
      var tuck = function tuck(y) {
        return smoothstep(SH_Y - 0.07, SH_Y, y);
      };
      var radius = function radius(y) {
        if (y > SH_Y) return Math.sqrt(Math.max(0, R0 * R0 - Math.pow(y - SH_Y, 2)));
        var upper = ARM.at(y) * w * lerp(0.95, 0.9, smoothstep(SH_Y - 0.1, SH_Y, y)) + 5e-3 * w * Math.exp(-Math.pow((y - (SH_Y - 0.06)) / 0.05, 2));
        var lower = FOREARM.at(Math.max(WRIST_Y, y)) * m.w * 0.99 * (1 - 0.4 * smoothstep(WRIST_Y - 2e-3, WRIST_Y - 0.02, y));
        return lerp(lerp(lower, upper, smoothstep(EL_Y - 0.04, EL_Y + 0.06, y)), R0, tuck(y));
      };
      var cx = function cx(y) {
        return x0 + s * smoothstep(SH_Y, EL_Y, y) * smoothstep(WRIST_Y + 0.07, EL_Y - 0.04, y) * 8e-3;
      };
      var armYs = _toConsumableArray(new Set([WRIST_Y - 0.02, WRIST_Y - 8e-3, WRIST_Y].concat(_toConsumableArray(range(WRIST_Y + 0.02, SH_Y - 0.02, 12)), _toConsumableArray(range(EL_Y - 0.08, EL_Y + 0.08, 16)), _toConsumableArray(range(SH_Y - 0.06, SH_Y, 5)), _toConsumableArray(range(SH_Y, top2, 4))))).sort(function (a, b) {
        return b - a;
      }).filter(function (y, i, all) {
        return i === 0 || all[i - 1] - y > 4e-3;
      });
      grid(B.bare, {
        us: around(18, -Math.PI),
        vs: armYs,
        wrapU: true,
        at: function at(theta, y, out) {
          var r = radius(y);
          return out.set(cx(y) + Math.sin(theta) * r * (y < EL_Y ? forearmFlat(y) : lerp(0.92, 1, smoothstep(EL_Y, EL_Y + 0.06, y))), y, Math.cos(theta) * r);
        },
        paint: function paint() {
          return {
            c: skinC,
            kind: KIND.linen
          };
        },
        weights: function weights(p) {
          var wr = wristShare(p.y);
          if (wr > 0) return [s === 1 ? BI.elL : BI.elR, 1 - wr, s === 1 ? BI.wrL : BI.wrR, wr];
          return armWeights(p, s);
        },
        uv: function uv() {
          return [0.02, 0.5];
        }
      });
      var lx = s * m.hipX;
      grid(B.bare, {
        us: around(18, -Math.PI),
        vs: [PELVIS_Y + 0.05, PELVIS_Y, 0.86, 0.8, 0.72, 0.64, 0.58].concat(_toConsumableArray(range(KNEE_Y + 0.09, KNEE_Y - 0.09, 18)), [0.36, 0.28, 0.2, 0.12, 0.09, 0.075, 0.06, 0.04, 0.02]),
        wrapU: true,
        at: function at(theta, y, out) {
          var r = LEG.at(Math.max(0.06, y)) * (y > 0.5 ? w : 1) * lerp(1, 0.7, smoothstep(0.86, PELVIS_Y + 0.05, y));
          var sn = Math.sin(theta) * s;
          if (sn < 0) r += 5e-3 * Math.exp(-Math.pow((y - 0.078) / 0.012, 2)) * Math.exp(-Math.pow((theta * s + Math.PI / 2 - 0.3) / 0.55, 2));else r += 45e-4 * Math.exp(-Math.pow((y - 0.066) / 0.012, 2)) * Math.exp(-Math.pow((theta * s - Math.PI / 2 + 0.3) / 0.55, 2));
          r += 6e-3 * Math.exp(-Math.pow((y - (KNEE_Y + 0.012)) / 0.026, 2)) * Math.pow(Math.max(0, Math.cos(theta)), 2);
          var back = Math.cos(theta) < 0 && y > 0.15 && y < 0.45 ? 1 + 0.08 * -Math.cos(theta) * Math.sin((y - 0.15) / 0.3 * Math.PI) : 1;
          return out.set(lx + Math.sin(theta) * r - (y > 0.5 ? s * 4e-3 : 0), y, Math.cos(theta) * r * 1.05 * back);
        },
        paint: function paint() {
          return {
            c: skinC,
            kind: KIND.linen
          };
        },
        weights: function weights(p) {
          return footWeights(p, s);
        },
        uv: function uv() {
          return [0.02, 0.5];
        }
      });
    };
    for (var _i94 = 0, _arr27 = [1, -1]; _i94 < _arr27.length; _i94++) {
      _loop18();
    }
  }
  function buildOutfit(d) {
    var look = d.look,
      C = d.C,
      m = d.m;
    var outfit = look.outfit;
    if (_MODERN_OUTFITS.includes(outfit)) return modernOutfit(d);
    var noble = d.noble;
    var mainKind = noble || outfit === "gown" || outfit === "surcoat" ? KIND.velvet : outfit === "smock" ? KIND.linen : KIND.wool;
    var workApron = outfit === "apron_dress" && !m.female;
    var long = ["robe", "kirtle", "apron_dress", "cotehardie", "gown", "court_dress"].includes(outfit) && !workApron;
    var footwear = workApron ? "boots" : footwearFor(outfit, noble);
    var hoseKind = KIND.wool;
    var hoseColour = C.legs;
    if (outfit === "surcoat") hoseColour = shade(C.legs, 0.7);
    buildLegs(d.B, m, C, footwear, hoseKind, !long, hoseColour);
    switch (outfit) {
      case "tunic":
        return tunicOutfit(d, mainKind);
      case "smock":
        return smockOutfit(d);
      case "doublet":
        return doubletOutfit(d, mainKind);
      case "robe":
        return robeOutfit(d, mainKind);
      case "surcoat":
        return surcoatOutfit(d);
      case "kirtle":
        return kirtleOutfit(d, mainKind);
      case "apron_dress":
        return workApron ? workApronOutfit(d) : apronOutfit(d);
      case "cotehardie":
        return cotehardieOutfit(d, mainKind);
      case "gown":
        return gownOutfit(d);
      case "riding_coat":
        return authoredCourtOutfit(d, false);
      case "court_dress":
        return authoredCourtOutfit(d, true);
    }
  }
  function authoredCourtOutfit(d, dress) {
    var C = d.C,
      m = d.m;
    var kind = dress ? KIND.velvet : KIND.wool;
    var torso = new Shell(torsoKeys(m, 7e-3));
    if (!dress) {
      var shirt = new Shell([{
        y: 0.94,
        rx: 0.168 * m.w,
        zf: 0.124 * m.w,
        zb: 0.124 * m.w,
        e: 2
      }, {
        y: 1.02,
        rx: 0.143 * m.w,
        zf: 0.111 * m.w,
        zb: 0.111 * m.w,
        e: 2
      }, {
        y: 1.17,
        rx: 0.156 * m.w,
        zf: 0.122 * m.w,
        zb: 0.122 * m.w,
        e: 2
      }, {
        y: 1.32,
        rx: 0.178 * m.w,
        zf: 0.142 * m.w,
        zb: 0.142 * m.w,
        e: 2
      }, {
        y: 1.43,
        rx: 0.209 * m.w,
        zf: 0.115 * m.w,
        zb: 0.115 * m.w,
        e: 2
      }, {
        y: 1.48,
        rx: 0.184 * m.w,
        zf: 0.098 * m.w,
        zb: 0.098 * m.w,
        e: 2
      }, {
        y: 1.525,
        rx: 0.092 * m.w,
        zf: 0.074 * m.w,
        zb: 0.074 * m.w,
        e: 2
      }, {
        y: 1.555,
        rx: 0.059 * m.w,
        zf: 0.059 * m.w,
        zb: 0.059 * m.w,
        e: 2
      }]);
      grid(d.B.garment, {
        us: range(-0.18, 0.18, 8),
        vs: range(1.555, 0.94, 40),
        at: function at(theta, y, out) {
          return shirt.at(theta, y, 0, out);
        },
        paint: function paint() {
          return {
            c: C.accent,
            kind: KIND.linen
          };
        },
        weights: function weights(p) {
          return trunkWeights(p, m);
        },
        uv: function uv(theta, y) {
          return [theta * 2, y * 4];
        }
      });
    }
    appendAuthoredMesh(d.B.garment, dress ? courtDressPositions : ridingCoatPositions, dress ? courtDressIndices : ridingCoatIndices, function (p) {
      p.x *= m.w;
      p.z *= m.w;
      return p;
    }, function (p) {
      var angle = Math.abs(Math.atan2(p.x, p.z));
      var edging = p.y < (dress ? 0.11 : 0.52) || p.y > 1.535 || (dress ? angle < 0.095 : angle < 0.21);
      return {
        c: edging ? C.trim : C.tunic,
        kind: edging ? KIND.embroidery : kind,
        c2: C.accent
      };
    }, function (p) {
      return trunkWeights(p, m, {
        skirt: p.y < 0.95
      });
    });
    for (var _i95 = 0, _arr28 = [1, -1]; _i95 < _arr28.length; _i95++) {
      var side = _arr28[_i95];
      sleeve(d, side, {
        type: dress ? "bell" : "fitted",
        c: C.tunic,
        kind: kind,
        cuff: C.trim,
        cuffKind: KIND.embroidery,
        c2: C.accent
      });
    }
    var waist = new Shell([{
      y: 0.97,
      rx: 0.158 * m.w,
      zf: 0.125 * m.w,
      zb: 0.125 * m.w,
      e: 2
    }, {
      y: 1.065,
      rx: 0.155 * m.w,
      zf: 0.122 * m.w,
      zb: 0.122 * m.w,
      e: 2
    }]);
    belt(d, waist, 1.015, {
      h: dress ? 0.03 : 0.038,
      c: dress ? C.trim : shade(C.legs, 0.55),
      kind: dress ? KIND.embroidery : KIND.leather,
      buckle: dress ? "plaques" : "frame",
      pouch: !dress,
      lift: 5e-3
    });
    shirtCollar(d, torso, 1.548);
    if (dress) necklace(d, new Shell(torsoKeys(m, 0.026)), "gem");
    addCloak(d);
  }
  function shirtCollar(d, shell, y) {
    neckFacing(d, shell, y, {
      c: d.C.linen,
      kind: KIND.linen
    });
  }
  function neckFacing(d, shell, y, _paint2) {
    var y0 = y - 4e-3,
      y1 = y + 0.02;
    var vs = [y0].concat(_toConsumableArray(range(y0, y1, 6).slice(1)), [y1 - 0.016]);
    grid(d.B.garment, {
      us: around(48, -Math.PI),
      vs: vs.map(function (_v, i) {
        return i;
      }),
      wrapU: true,
      flip: true,
      at: function at(theta, i, out) {
        var k = Math.round(i);
        var inner = k === vs.length - 1;
        var yy = inner ? y1 - 0.016 : vs[k];
        shell.at(theta, y0, k === 0 ? 15e-4 : 35e-4, V);
        var r0 = Math.hypot(V.x, V.z);
        var t = inner ? 1 : smoothstep(y0, y0 + 0.016, yy);
        var r = lerp(r0, neckRadius(d.head.s, yy) + 28e-4 + (yy - y0) * 0.04, t) - (inner ? 3e-3 : 0) + Math.sin(t * Math.PI) * 2e-3;
        return out.set(Math.sin(theta) * r, yy, lerp(Math.cos(theta) * r, Math.cos(theta) * r * 1.02 + neckZ(yy), t));
      },
      paint: function paint() {
        return _paint2;
      },
      weights: function weights(p) {
        return neckWeights(p, y0, y1);
      },
      uv: function uv(theta, i) {
        return [(theta + Math.PI) / (Math.PI * 2) * 10, Math.min(1, Math.round(i) / (vs.length - 2))];
      }
    });
  }
  function neckWeights(p, y0, y1) {
    var n = lerp(smoothstep(1.52, 1.6, p.y), 1, smoothstep(y0 + 4e-3, y1, p.y));
    return [BI.spine, 1 - n, BI.neck, n];
  }
  function scoop(depth, width, top2) {
    return function (theta, y) {
      var a = Math.abs(Math.atan2(Math.sin(theta), Math.cos(theta)));
      var front = Math.max(0, Math.cos(Math.min(a, Math.PI / 2)));
      var edge = top2 - depth * Math.pow(front, 1.4) * (a < width ? 1 : Math.max(0, 1 - (a - width) * 2)) - (a > Math.PI * 0.7 ? 0.02 : 0);
      return y > edge;
    };
  }
  function neckTrim(d, shell, inside, top2, lowest, c) {
    var pts = [];
    for (var i = 0; i <= 32; i++) {
      var th = -Math.PI + i / 32 * Math.PI * 2;
      var lo = lowest;
      var hi = top2;
      for (var k = 0; k < 14; k++) {
        var mid = (lo + hi) / 2;
        if (inside(th, mid)) hi = mid;else lo = mid;
      }
      pts.push(shell.at(th, (lo + hi) / 2, 3e-3, new THREE9.Vector3()));
    }
    pts[pts.length - 1] = pts[0].clone();
    var path = new Path(pts, 64);
    tube(d.B.garment, path, {
      radius: function radius() {
        return [5e-3, 5e-3];
      },
      paint: function paint() {
        return c;
      },
      weights: function weights(p) {
        return trunkWeights(p, d.m, {
          belly: false
        });
      },
      seg: 6,
      steps: 60,
      uv: function uv(t, th) {
        return [t * 18, th / (Math.PI * 2)];
      }
    });
  }
  function tunicOutfit(d, kind) {
    var C = d.C,
      m = d.m;
    var torso = new Shell(torsoKeys(m, 0.012));
    var skirt = skirtShell(d, 1, 0.5, 0.25, {
      folds: 9,
      amp: 0.06,
      fit: 0.93
    });
    var hemBand = 0.035;
    shellMesh(d, torso, 1.55, 0.93, {
      n: 32,
      step: 0.04,
      paint: function paint() {
        return {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.6)
    });
    shellMesh(d, skirt, 1, 0.5, {
      n: 44,
      step: 0.05,
      skirt: true,
      seams: [0.5 + hemBand],
      paint: function paint(_t, y) {
        return y < 0.5 + hemBand ? {
          c: C.trim,
          kind: kind
        } : {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.55)
    });
    shirtCollar(d, torso, 1.554);
    ring(d, torso, {
      y0: 1.515,
      y1: 1.535,
      lift: 4e-3,
      paint: {
        c: C.trim,
        kind: kind
      },
      n: 32,
      weights: function weights(p) {
        return trunkWeights(p, m, {
          belly: false
        });
      }
    });
    strip(d, torso, {
      theta0: 0,
      halfW: 9e-3,
      y0: 1.42,
      y1: 1.52,
      lift: 2e-3,
      paint: {
        c: C.linen,
        kind: KIND.linen
      },
      step: 0.03
    });
    lacing(d, torso, 1.43, 1.51, 0.012, C.leather, 3e-3, false);
    for (var _i96 = 0, _arr29 = [1, -1]; _i96 < _arr29.length; _i96++) {
      var s = _arr29[_i96];
      sleeve(d, s, {
        type: "fitted",
        c: C.tunic,
        kind: kind,
        cuff: C.trim,
        cuffKind: kind
      });
    }
    belt(d, torso, 0.985, {
      h: 0.034,
      c: C.leather,
      kind: KIND.leather,
      buckle: "frame",
      pouch: true,
      hang: 0.16
    });
    addCloak(d);
  }
  function smockOutfit(d) {
    var C = d.C,
      m = d.m;
    var kind = KIND.linen;
    var torso = new Shell(torsoKeys(m, 0.018, 0.012));
    var skirt = skirtShell(d, 1, 0.53, 0.26, {
      folds: 11,
      amp: 0.075,
      fit: 0.95,
      hipsEase: 0.01
    });
    var vIn = function vIn(theta, y) {
      return Math.abs(theta) < 0.3 * smoothstep(1.4, 1.54, y) + 1e-3 && y > 1.4;
    };
    shellMesh(d, torso, 1.55, 0.93, {
      n: 32,
      step: 0.04,
      paint: function paint(th, y) {
        return vIn(th, y) ? {
          c: shade(C.skin, 0.95),
          kind: kind
        } : {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.6)
    });
    shellMesh(d, skirt, 1, 0.53, {
      n: 44,
      step: 0.05,
      skirt: true,
      paint: function paint() {
        return {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.6)
    });
    lacing(d, torso, 1.42, 1.5, 0.014, C.trim, 3e-3, false);
    ring(d, torso, {
      y0: 1.525,
      y1: 1.545,
      lift: 4e-3,
      paint: {
        c: shade(C.tunic, 0.85),
        kind: kind
      },
      n: 32,
      weights: function weights(p) {
        return trunkWeights(p, m, {
          belly: false
        });
      }
    });
    neckFacing(d, torso, 1.554, {
      c: shade(C.tunic, 0.85),
      kind: kind
    });
    for (var _i97 = 0, _arr30 = [1, -1]; _i97 < _arr30.length; _i97++) {
      var s = _arr30[_i97];
      sleeve(d, s, {
        type: "rolled",
        c: C.tunic,
        kind: kind,
        cuff: null
      });
    }
    buildForearms(d.B, m, C, EL_Y - 0.03);
    belt(d, torso, 0.99, {
      h: 0.02,
      c: C.trim,
      kind: KIND.straw,
      buckle: "knot",
      pouch: false,
      hang: 0.2,
      lift: 6e-3
    });
    addCloak(d);
  }
  function doubletOutfit(d, kind) {
    var C = d.C,
      m = d.m;
    var torso = new Shell(torsoKeys(m, 0.016, 4e-3));
    var skirt = skirtShell(d, 1, 0.76, 0.22, {
      folds: 12,
      amp: 0.05,
      fit: 0.97
    });
    shellMesh(d, torso, 1.555, 0.93, {
      n: 32,
      step: 0.04,
      paint: function paint() {
        return {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.6)
    });
    shellMesh(d, skirt, 1, 0.76, {
      n: 44,
      step: 0.05,
      skirt: true,
      seams: [0.785],
      paint: function paint(_t, y) {
        return y < 0.785 ? {
          c: C.trim,
          kind: kind
        } : {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.5)
    });
    collar(d, torso, 1.535, 1.6, {
      c: C.tunic,
      kind: kind
    }, d.fine ? EMB(C.trim) : {
      c: C.trim,
      kind: kind
    });
    strip(d, torso, {
      theta0: 0,
      halfW: 0.016,
      y0: 0.95,
      y1: 1.54,
      lift: 6e-3,
      paint: d.fine ? EMB(C.trim) : {
        c: C.trim,
        kind: kind
      },
      step: 0.04
    });
    buttons(d, torso, 1.02, 1.5, 7, 7e-3);
    for (var _i98 = 0, _arr31 = [1, -1]; _i98 < _arr31.length; _i98++) {
      var s = _arr31[_i98];
      sleeve(d, s, {
        type: "slashed",
        c: C.tunic,
        kind: kind,
        cuff: C.trim,
        cuffKind: d.fine ? KIND.embroidery : kind,
        c2: C.accent,
        upper: C.tunic
      });
    }
    belt(d, torso, 0.99, {
      h: 0.03,
      c: col("#241812"),
      kind: KIND.leather,
      buckle: "frame",
      pouch: true,
      hang: 0.1
    });
    if (d.noble) necklace(d, torso, "medallion");
    addCloak(d);
  }
  function robeOutfit(d, kind) {
    var C = d.C,
      m = d.m;
    var torso = new Shell(torsoKeys(m, 0.016, 6e-3));
    var skirt = skirtShell(d, 1.04, 0.022, 0.3, {
      folds: 12,
      amp: 0.06,
      fit: 0.95,
      hipsEase: 6e-3
    });
    shellMesh(d, torso, 1.55, 0.95, {
      n: 32,
      step: 0.04,
      paint: function paint() {
        return {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.6)
    });
    shellMesh(d, skirt, 1.04, 0.05, {
      n: 44,
      step: 0.06,
      skirt: true,
      paint: function paint() {
        return {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.legs, 0.8)
    });
    neckFacing(d, torso, 1.554, {
      c: C.tunic,
      kind: kind
    });
    for (var _i99 = 0, _arr32 = [-1, 1]; _i99 < _arr32.length; _i99++) {
      var s = _arr32[_i99];
      strip(d, torso, {
        theta0: s * 0.3,
        halfW: 0.028,
        y0: 1.08,
        y1: 1.54,
        lift: 4e-3,
        paint: {
          c: C.accent,
          kind: kind
        },
        step: 0.05
      });
    }
    for (var _i100 = 0, _arr33 = [-1, 1]; _i100 < _arr33.length; _i100++) {
      var _s5 = _arr33[_i100];
      strip(d, skirt, {
        theta0: _s5 * 0.22,
        halfW: 0.03,
        y0: 0.4,
        y1: 1.02,
        lift: 4e-3,
        paint: {
          c: C.accent,
          kind: kind
        },
        step: 0.08,
        weights: function weights(p) {
          return trunkWeights(p, m, {
            skirt: true
          });
        }
      });
    }
    ring(d, skirt, {
      y0: 0.05,
      y1: 0.09,
      lift: 3e-3,
      paint: EMB(C.trim),
      n: 54
    });
    for (var _i101 = 0, _arr34 = [1, -1]; _i101 < _arr34.length; _i101++) {
      var _s6 = _arr34[_i101];
      sleeve(d, _s6, {
        type: "wide",
        c: C.tunic,
        kind: kind,
        cuff: null,
        c2: C.legs
      });
    }
    belt(d, torso, 1.03, {
      h: 0.05,
      c: C.accent,
      kind: kind,
      buckle: "knot",
      pouch: false,
      hang: 0.34,
      lift: 6e-3
    });
    addCloak(d);
  }
  function kirtleOutfit(d, kind) {
    var C = d.C,
      m = d.m;
    var torso = new Shell(torsoKeys(m, 9e-3));
    var skirt = skirtShell(d, 1.07, 0.018, 0.36, {
      folds: 12,
      amp: 0.075,
      fit: 0.93
    });
    var chem = scoop(0.1, 0.9, 1.54);
    var slit = function slit(theta, y) {
      return Math.abs(theta) < 0.07 && y > 1.1 && y < 1.46;
    };
    shellMesh(d, torso, 1.545, 1.03, {
      n: 44,
      step: 0.028,
      colSeams: [-0.07, 0.07],
      paint: function paint(th, y) {
        return chem(th, y) || slit(th, y) ? {
          c: C.linen,
          kind: KIND.linen
        } : {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.6)
    });
    shellMesh(d, skirt, 1.07, 0.03, {
      n: 48,
      step: 0.06,
      skirt: true,
      seams: [0.075],
      paint: function paint(_t, y) {
        return y < 0.075 ? EMB(C.trim) : {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.legs, 0.9)
    });
    neckTrim(d, torso, chem, 1.545, 1.3, {
      c: C.trim,
      kind: kind
    });
    shirtCollar(d, torso, 1.549);
    lacing(d, torso, 1.12, 1.44, 0.013, C.trim, 2e-3, true);
    for (var _i102 = 0, _arr35 = [1, -1]; _i102 < _arr35.length; _i102++) {
      var s = _arr35[_i102];
      sleeve(d, s, {
        type: "fitted",
        c: C.tunic,
        kind: kind,
        cuff: C.trim,
        cuffKind: KIND.embroidery
      });
    }
    belt(d, torso, 1.06, {
      h: 0.026,
      c: C.accent,
      kind: KIND.leather,
      buckle: "frame",
      pouch: true,
      hang: 0.4
    });
    addCloak(d);
  }
  function apronOutfit(d) {
    var C = d.C,
      m = d.m;
    var kind = KIND.wool;
    var chemise = new Shell(torsoKeys(m, 6e-3));
    shellMesh(d, chemise, 1.54, 1.06, {
      n: 32,
      step: 0.04,
      paint: function paint() {
        return {
          c: C.linen,
          kind: KIND.linen
        };
      },
      lining: shade(C.linen, 0.7)
    });
    shirtCollar(d, chemise, 1.544);
    var bodiceC = mixCol(C.tunic, col("#1c1410"), 0.45);
    var bod = new Shell(torsoKeys(m, 0.016));
    var bodTop = function bodTop(theta) {
      var a = Math.abs(Math.atan2(Math.sin(theta), Math.cos(theta)));
      return a < 0.9 ? 1.33 + a * 0.02 : lerp(1.35, 1.43, smoothstep(0.9, 1.6, a));
    };
    var gap = 0.16;
    var us = range(gap, Math.PI * 2 - gap, 36);
    var loop = [].concat(_toConsumableArray(us.map(function (u) {
      return {
        u: u,
        inner: false
      };
    })), _toConsumableArray(_toConsumableArray(us).reverse().map(function (u) {
      return {
        u: u,
        inner: true
      };
    })));
    grid(d.B.garment, {
      us: loop.map(function (_l, i) {
        return i;
      }),
      vs: range(0, 1, 9),
      wrapU: true,
      flip: true,
      at: function at(i, t, out) {
        var l = loop[Math.round(i)];
        var y = lerp(1.03, bodTop(l.u), t);
        return bod.at(l.u, y, l.inner ? -4e-3 : 0, out);
      },
      paint: function paint(i) {
        return loop[Math.round(i)].inner ? {
          c: shade(bodiceC, 0.6),
          kind: KIND.linen
        } : {
          c: bodiceC,
          kind: KIND.leather
        };
      },
      weights: function weights(p) {
        return trunkWeights(p, m);
      }
    });
    for (var _i103 = 0, _arr36 = [-1, 1]; _i103 < _arr36.length; _i103++) {
      var s = _arr36[_i103];
      var pts = [bod.at(s * 0.5, 1.33, 0, new THREE9.Vector3()), chemise.at(s * 0.62, 1.42, 6e-3, new THREE9.Vector3()), chemise.at(s * 0.9, 1.5, 6e-3, new THREE9.Vector3()), chemise.at(s * 2.2, 1.5, 6e-3, new THREE9.Vector3()), chemise.at(s * 2.5, 1.41, 6e-3, new THREE9.Vector3()), bod.at(s * 2.6, 1.37, 0, new THREE9.Vector3())];
      tube(d.B.garment, new Path(pts, 24, new THREE9.Vector3(0, 0, 1)), {
        radius: function radius() {
          return [28e-4, 0.013];
        },
        paint: function paint() {
          return {
            c: bodiceC,
            kind: KIND.leather
          };
        },
        weights: function weights(p) {
          return trunkWeights(p, m, {
            belly: false
          });
        },
        seg: 8,
        steps: 14
      });
    }
    lacing(d, bod, 1.06, 1.32, 0.02, C.trim, 2e-3, true);
    var skirt = skirtShell(d, 1.07, 0.025, 0.35, {
      folds: 13,
      amp: 0.08,
      fit: 0.97,
      hipsEase: 0.012
    });
    shellMesh(d, skirt, 1.07, 0.06, {
      n: 48,
      step: 0.06,
      skirt: true,
      seams: [0.1],
      paint: function paint(_t, y) {
        return y < 0.1 ? {
          c: shade(C.tunic, 0.8),
          kind: kind
        } : {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.55)
    });
    var apronShell = skirtShell(d, 1.07, 0.25, 0.37, {
      folds: 7,
      amp: 0.035,
      fit: 0.97,
      hipsEase: 0.03
    });
    var aus = range(-1.05, 1.05, 20);
    var aloop = [].concat(_toConsumableArray(aus.map(function (u) {
      return {
        u: u,
        inner: false
      };
    })), _toConsumableArray(_toConsumableArray(aus).reverse().map(function (u) {
      return {
        u: u,
        inner: true
      };
    })));
    grid(d.B.garment, {
      us: aloop.map(function (_l, i) {
        return i;
      }),
      vs: rows(1.05, 0.25, 0.06).reverse(),
      wrapU: true,
      at: function at(i, y, out) {
        var l = aloop[Math.round(i)];
        return apronShell.at(l.u, y, l.inner ? 4e-3 : 0.01, out);
      },
      paint: function paint(i) {
        return {
          c: aloop[Math.round(i)].inner ? shade(C.accent, 0.7) : C.accent,
          kind: KIND.linen
        };
      },
      weights: function weights(p) {
        return trunkWeights(p, m, {
          skirt: true
        });
      }
    });
    ring(d, apronShell, {
      y0: 1.035,
      y1: 1.07,
      lift: 0.012,
      paint: {
        c: shade(C.accent, 0.92),
        kind: KIND.linen
      },
      n: 40,
      weights: function weights(p) {
        return trunkWeights(p, m);
      }
    });
    for (var _i104 = 0, _arr37 = [-1, 1]; _i104 < _arr37.length; _i104++) {
      var _s7 = _arr37[_i104];
      var k = apronShell.at(Math.PI, 1.05, 0.02, new THREE9.Vector3());
      var _pts7 = [k, new THREE9.Vector3(k.x + _s7 * 0.03, k.y - 0.08, k.z - 0.02), new THREE9.Vector3(k.x + _s7 * 0.02, k.y - 0.2, k.z - 0.03)];
      tube(d.B.garment, new Path(_pts7, 12), {
        radius: function radius() {
          return [3e-3, 0.012];
        },
        paint: function paint() {
          return {
            c: C.accent,
            kind: KIND.linen
          };
        },
        weights: function weights(p) {
          return trunkWeights(p, m, {
            skirt: true
          });
        },
        seg: 6,
        steps: 8
      });
    }
    for (var _i105 = 0, _arr38 = [1, -1]; _i105 < _arr38.length; _i105++) {
      var _s8 = _arr38[_i105];
      sleeve(d, _s8, {
        type: "puff",
        c: C.linen,
        kind: KIND.linen,
        cuff: null
      });
    }
    buildForearms(d.B, m, C, EL_Y - 0.01);
    belt(d, bod, 1.03, {
      h: 0.022,
      c: C.leather,
      kind: KIND.leather,
      buckle: "frame",
      pouch: true,
      lift: 4e-3
    });
    addCloak(d);
  }
  function workApronOutfit(d) {
    var C = d.C,
      m = d.m;
    var kind = KIND.wool;
    var torso = new Shell(torsoKeys(m, 0.014, 8e-3));
    var skirt = skirtShell(d, 1, 0.5, 0.25, {
      folds: 9,
      amp: 0.055,
      fit: 0.94
    });
    shellMesh(d, torso, 1.56, 0.93, {
      n: 32,
      step: 0.04,
      paint: function paint() {
        return {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.6)
    });
    shellMesh(d, skirt, 1, 0.5, {
      n: 44,
      step: 0.05,
      skirt: true,
      paint: function paint() {
        return {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.55)
    });
    shirtCollar(d, torso, 1.564);
    lacing(d, torso, 1.44, 1.52, 0.012, C.trim, 3e-3, false);
    for (var _i106 = 0, _arr39 = [1, -1]; _i106 < _arr39.length; _i106++) {
      var s = _arr39[_i106];
      sleeve(d, s, {
        type: "rolled",
        c: C.linen,
        kind: KIND.linen,
        cuff: null
      });
    }
    buildForearms(d.B, m, C, EL_Y - 0.03);
    var apronShell = skirtShell(d, 1.02, 0.3, 0.3, {
      folds: 5,
      amp: 0.025,
      fit: 0.96,
      hipsEase: 0.03
    });
    var aus = range(-1, 1, 16);
    var aloop = [].concat(_toConsumableArray(aus.map(function (u) {
      return {
        u: u,
        inner: false
      };
    })), _toConsumableArray(_toConsumableArray(aus).reverse().map(function (u) {
      return {
        u: u,
        inner: true
      };
    })));
    grid(d.B.garment, {
      us: aloop.map(function (_l, i) {
        return i;
      }),
      vs: rows(1.02, 0.3, 0.07).reverse(),
      wrapU: true,
      at: function at(i, y, out) {
        var l = aloop[Math.round(i)];
        return apronShell.at(l.u, y, l.inner ? 4e-3 : 0.01, out);
      },
      paint: function paint(i) {
        return {
          c: aloop[Math.round(i)].inner ? shade(C.accent, 0.7) : C.accent,
          kind: C.accent.r < 0.25 ? KIND.leather : KIND.linen
        };
      },
      weights: function weights(p) {
        return trunkWeights(p, m, {
          skirt: true
        });
      }
    });
    var bib = new Shell(torsoKeys(m, 0.03, 8e-3));
    var bus = range(-0.62, 0.62, 10);
    var bloop = [].concat(_toConsumableArray(bus.map(function (u) {
      return {
        u: u,
        inner: false
      };
    })), _toConsumableArray(_toConsumableArray(bus).reverse().map(function (u) {
      return {
        u: u,
        inner: true
      };
    })));
    grid(d.B.garment, {
      us: bloop.map(function (_l, i) {
        return i;
      }),
      vs: [1.36, 1.28, 1.18, 1.08, 1],
      wrapU: true,
      at: function at(i, y, out) {
        var l = bloop[Math.round(i)];
        return bib.at(l.u * (1 - (y - 1) * 0.8), y, l.inner ? -4e-3 : 0, out);
      },
      paint: function paint(i) {
        return {
          c: bloop[Math.round(i)].inner ? shade(C.accent, 0.7) : C.accent,
          kind: C.accent.r < 0.25 ? KIND.leather : KIND.linen
        };
      },
      weights: function weights(p) {
        return trunkWeights(p, m);
      }
    });
    var pts = [bib.at(-0.3, 1.36, 2e-3, new THREE9.Vector3()), bib.at(-0.55, 1.5, 4e-3, new THREE9.Vector3()), bib.at(Math.PI, 1.535, 4e-3, new THREE9.Vector3()), bib.at(0.55, 1.5, 4e-3, new THREE9.Vector3()), bib.at(0.3, 1.36, 2e-3, new THREE9.Vector3())];
    tube(d.B.garment, new Path(pts, 28), {
      radius: function radius() {
        return [3e-3, 9e-3];
      },
      paint: function paint() {
        return {
          c: shade(C.accent, 0.85),
          kind: KIND.linen
        };
      },
      weights: function weights(p) {
        return trunkWeights(p, m, {
          belly: false
        });
      },
      seg: 6,
      steps: 20
    });
    ring(d, apronShell, {
      y0: 0.985,
      y1: 1.015,
      lift: 0.012,
      paint: {
        c: shade(C.accent, 0.9),
        kind: KIND.linen
      },
      n: 32,
      weights: function weights(p) {
        return trunkWeights(p, m);
      }
    });
    belt(d, torso, 1.03, {
      h: 0.024,
      c: C.leather,
      kind: KIND.leather,
      buckle: "frame",
      pouch: true,
      hang: 0.08,
      lift: 0.02
    });
    addCloak(d);
  }
  function cotehardieOutfit(d, kind) {
    var C = d.C,
      m = d.m;
    var torso = new Shell(torsoKeys(m, 9e-3));
    var skirt = skirtShell(d, 0.9, 0.02, 0.39, {
      folds: 13,
      amp: 0.07,
      fit: 0.9,
      train: 0.05
    });
    var chem = scoop(0.07, 1.1, 1.54);
    shellMesh(d, torso, 1.545, 0.86, {
      n: 36,
      step: 0.036,
      paint: function paint(th, y) {
        return chem(th, y) ? {
          c: C.linen,
          kind: KIND.linen
        } : {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.6)
    });
    shellMesh(d, skirt, 0.9, 0.02, {
      n: 48,
      step: 0.06,
      skirt: true,
      seams: [0.07],
      paint: function paint(_t, y) {
        return y < 0.07 ? EMB(C.trim) : {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.legs, 0.9)
    });
    neckTrim(d, torso, chem, 1.545, 1.35, EMB(C.trim));
    shirtCollar(d, torso, 1.549);
    buttons(d, torso, 0.94, 1.44, 10, 3e-3);
    var _loop19 = function _loop19() {
      var s = _arr40[_i107];
      sleeve(d, s, {
        type: "fitted",
        c: C.tunic,
        kind: kind,
        cuff: C.trim,
        cuffKind: KIND.embroidery
      });
      var x0 = s * (m.shX + 0.012);
      var pts = [new THREE9.Vector3(x0 + s * 0.02, EL_Y + 0.03, -0.02), new THREE9.Vector3(x0 + s * 0.035, EL_Y - 0.1, -0.035), new THREE9.Vector3(x0 + s * 0.03, EL_Y - 0.4, -0.05)];
      tube(d.B.garment, new Path(pts, 16, new THREE9.Vector3(s, 0, 0)), {
        radius: function radius(t) {
          return [4e-3, 0.022 * (1 - t * 0.3) * capsuleR(t, 0, 0.05)];
        },
        paint: function paint() {
          return {
            c: C.trim,
            kind: kind
          };
        },
        weights: function weights() {
          return s === 1 ? [BI.shL, 1] : [BI.shR, 1];
        },
        seg: 8,
        steps: 10
      });
    };
    for (var _i107 = 0, _arr40 = [1, -1]; _i107 < _arr40.length; _i107++) {
      _loop19();
    }
    belt(d, torso, 0.9, {
      h: 0.04,
      c: shade(C.accent, 0.8),
      kind: KIND.leather,
      buckle: "plaques",
      pouch: true,
      lift: 4e-3
    });
    necklace(d, torso, "gem");
    addCloak(d);
  }
  function gownOutfit(d) {
    var C = d.C,
      m = d.m;
    var kind = KIND.velvet;
    var torso = new Shell(torsoKeys(m, 0.01));
    var skirt = skirtShell(d, 1.1, 0, 0.43, {
      folds: 14,
      amp: 0.085,
      fit: 1,
      train: 0.12,
      hipsEase: 0.01
    });
    skirt.flatFront = true;
    shellMesh(d, torso, 1.56, 1.06, {
      n: 36,
      step: 0.036,
      paint: function paint() {
        return {
          c: C.tunic,
          kind: kind
        };
      },
      lining: shade(C.tunic, 0.6)
    });
    shellMesh(d, skirt, 1.1, 0, {
      n: 52,
      step: 0.06,
      skirt: true,
      paint: function paint() {
        return {
          c: C.tunic,
          kind: kind
        };
      },
      lining: C.accent
    });
    collar(d, torso, 1.525, 1.605, {
      c: C.tunic,
      kind: kind
    }, EMB(C.trim));
    strip(d, torso, {
      theta0: 0,
      halfW: 0.026,
      y0: 1.08,
      y1: 1.56,
      lift: 7e-3,
      paint: EMB(C.trim),
      step: 0.03
    });
    strip(d, skirt, {
      theta0: 0,
      halfW: function halfW(y) {
        return lerp(0.05, 0.03, (y - 0) / 1.1);
      },
      y0: 0.08,
      y1: 1.1,
      lift: 5e-3,
      paint: EMB(C.trim),
      step: 0.06,
      weights: function weights(p) {
        return trunkWeights(p, m, {
          skirt: true
        });
      }
    });
    ring(d, skirt, {
      y0: 0,
      y1: 0.075,
      lift: 4e-3,
      paint: EMB(C.trim),
      n: 64,
      uvRepeat: 16
    });
    for (var _i108 = 0, _arr41 = [-1, 1]; _i108 < _arr41.length; _i108++) {
      var s = _arr41[_i108];
      var pts = [];
      for (var i = 0; i <= 6; i++) {
        var y = lerp(1.12, 1.34, i / 6);
        pts.push(torso.at(s * (Math.PI / 2 + (i % 2 ? 0.07 : -0.07)), y, 5e-3, new THREE9.Vector3()));
      }
      tube(d.B.garment, new Path(pts, 30), {
        radius: function radius() {
          return [2e-3, 2e-3];
        },
        paint: function paint() {
          return {
            c: C.trim,
            kind: KIND.linen
          };
        },
        weights: function weights(p) {
          return trunkWeights(p, m);
        },
        seg: 5,
        steps: 24
      });
    }
    for (var _i109 = 0, _arr42 = [1, -1]; _i109 < _arr42.length; _i109++) {
      var _s9 = _arr42[_i109];
      sleeve(d, _s9, {
        type: "slashed",
        c: C.tunic,
        kind: kind,
        cuff: C.trim,
        cuffKind: KIND.embroidery,
        c2: mixCol(C.accent, col("#f1e3bf"), 0.5),
        upper: C.tunic
      });
    }
    belt(d, torso, 1.1, {
      h: 0.048,
      c: shade(C.trim, 0.85),
      kind: KIND.embroidery,
      buckle: "round",
      pouch: false,
      lift: 6e-3
    });
    necklace(d, torso, "gem");
    addCloak(d);
  }
  function surcoatOutfit(d) {
    var C = d.C,
      m = d.m;
    var kind = KIND.velvet;
    var under = shade(C.legs, 0.9);
    var torso = new Shell(torsoKeys(m, 0.012, 6e-3));
    shellMesh(d, torso, 1.56, 0.93, {
      n: 32,
      step: 0.04,
      paint: function paint() {
        return {
          c: under,
          kind: KIND.wool
        };
      },
      lining: shade(under, 0.6)
    });
    var skirtU = skirtShell(d, 1, 0.62, 0.21, {
      folds: 10,
      amp: 0.03,
      fit: 0.95
    });
    shellMesh(d, skirtU, 1, 0.62, {
      n: 36,
      step: 0.06,
      skirt: true,
      paint: function paint() {
        return {
          c: under,
          kind: KIND.wool
        };
      },
      lining: shade(under, 0.6)
    });
    collar(d, torso, 1.535, 1.595, {
      c: under,
      kind: KIND.wool
    }, EMB(C.trim));
    for (var _i110 = 0, _arr43 = [1, -1]; _i110 < _arr43.length; _i110++) {
      var s = _arr43[_i110];
      sleeve(d, s, {
        type: "slashed",
        c: under,
        kind: KIND.wool,
        cuff: C.trim,
        cuffKind: KIND.embroidery,
        c2: mixCol(C.trim, col("#f1e3bf"), 0.4),
        upper: under
      });
    }
    var tab = new Shell(torsoKeys(m, 0.026, 0.01).filter(function (k) {
      return k.y > 0.9;
    }).concat([{
      y: 0.87,
      rx: 0.2 * m.w + 0.03,
      zf: 0.16 * m.w + 0.03,
      zb: 0.16 * m.w + 0.03
    }, {
      y: 0.7,
      rx: 0.25 * m.w,
      zf: 0.2 * m.w,
      zb: 0.2 * m.w
    }, {
      y: 0.42,
      rx: 0.27 * m.w,
      zf: 0.22 * m.w,
      zb: 0.22 * m.w
    }]), {
      n: 6,
      amp: new Profile([[0.4, 0.035], [0.8, 0.01], [0.95, 0]]),
      phase: 0
    });
    var panel = function panel(center, half, chargeOn) {
      var us = range(-1, 1, 12);
      var hem = 0.44;
      var ys = rows(1.52, hem, 0.07, [hem + 0.04]).reverse();
      var loop = [].concat(_toConsumableArray(us.map(function (u) {
        return {
          u: u,
          inner: false
        };
      })), _toConsumableArray(_toConsumableArray(us).reverse().map(function (u) {
        return {
          u: u,
          inner: true
        };
      })));
      grid(d.B.garment, {
        us: loop.map(function (_l, i) {
          return i;
        }),
        vs: ys,
        wrapU: true,
        at: function at(i, y, out) {
          var l = loop[Math.round(i)];
          var h = y > 1.36 ? lerp(half, 0.42, smoothstep(1.36, 1.52, y)) : half;
          return tab.at(center + l.u * h, y, l.inner ? -4e-3 : 0, out);
        },
        paint: function paint(i, y) {
          var l = loop[Math.round(i)];
          if (l.inner) return {
            c: shade(C.tunic, 0.55),
            kind: KIND.linen
          };
          if (y < hem + 0.04 || Math.abs(l.u) > 0.9) return EMB(C.trim);
          return {
            c: C.tunic,
            kind: kind
          };
        },
        weights: function weights(p) {
          return trunkWeights(p, m, {
            skirt: p.y < 0.9
          });
        }
      });
      if (chargeOn) {
        grid(d.B.garment, {
          us: range(-1, 1, 10),
          vs: range(1.08, 1.4, 10),
          flip: true,
          at: function at(u, y, out) {
            return tab.at(center + u * 0.62, y, 25e-4, out);
          },
          paint: function paint() {
            return {
              c: C.tunic,
              kind: KIND.charge,
              c2: C.accent
            };
          },
          weights: function weights(p) {
            return trunkWeights(p, m);
          },
          uv: function uv(u, y) {
            return [(u + 1) / 2, (y - 1.08) / 0.32];
          }
        });
      }
    };
    panel(0, 1.05, true);
    panel(Math.PI, 1.05, false);
    belt(d, tab, 1, {
      h: 0.036,
      c: col("#161110"),
      kind: KIND.leather,
      buckle: "round",
      pouch: true,
      scabbard: true,
      lift: 3e-3
    });
    necklace(d, tab, "medallion");
    addCloak(d);
  }
  function addCloak(d) {
    if (!d.look.cloak) return;
    var noble = d.noble || d.look.outfit === "surcoat" || d.look.outfit === "gown";
    cloak(d, col(d.look.cloak), d.C.accent, noble ? "ermine" : "none", noble ? KIND.velvet : KIND.wool);
  }
  function hairCoverFor(h) {
    switch (h) {
      case "hood":
        return "hood";
      case "veil":
      case "wimple":
        return "veil";
      case "coif":
        return "coif";
      case "straw_hat":
      case "felt_cap":
      case "ball_cap":
        return "hat";
      case "circlet":
      case "crown":
        return "band";
      default:
        return "none";
    }
  }
  var headW = function headW() {
    return [BI.head, 1];
  };
  function buildHeadwear(d) {
    var look = d.look,
      C = d.C,
      head = d.head;
    var hw = look.headwear;
    if (hw === "none") return;
    var crown = d.crown * (hw === "circlet" || hw === "crown" ? 2.2 : 1.15);
    var tmp = new THREE9.Vector3();
    var band = function band(y) {
      var pts = [];
      for (var i = 0; i < 24; i++) {
        var th = i / 24 * Math.PI * 2 - Math.PI;
        head.shell(th, head.phiAt(th, y), crown + 4e-3, tmp);
        pts.push(tmp.clone());
      }
      return pts;
    };
    var _at4 = function at(th, phi, off, out) {
      head.shell(th, phi, off, out);
      return hp(out.x, out.y, out.z, out);
    };
    if (hw === "circlet" || hw === "crown") {
      var tall = hw === "crown" ? 0.03 : 9e-3;
      var base = function base(th) {
        return 0.2 - Math.cos(th) * 0.012;
      };
      grid(d.B.metal, {
        us: around(40, -Math.PI),
        vs: [0, 0.2, 0.8, 1],
        wrapU: true,
        flip: true,
        at: function at(th, t, out) {
          var y = base(th) + t * tall;
          head.shell(th, head.phiAt(th, y), crown + 4e-3 + (t > 0.1 && t < 0.9 ? 2e-3 : 0) + t * (hw === "crown" ? 8e-3 : 0), out);
          return hp(out.x, out.y, out.z, out);
        },
        paint: function paint() {
          return {
            c: C.gold
          };
        },
        weights: headW
      });
      var gems = hw === "crown" ? 8 : 1;
      var _loop20 = function _loop20() {
        var th = i / gems * Math.PI * 2;
        var y = base(th) + tall * 0.5;
        head.shell(th, head.phiAt(th, y), crown + 9e-3 + (hw === "crown" ? 4e-3 : 0), tmp);
        var gc = [col("#a0182a"), col("#1c4aa0"), col("#1f8a52")][i % 3];
        ellipsoid(d.B.metal, hp(tmp.x, tmp.y, tmp.z), [6e-3, 8e-3, 4e-3], function () {
          return {
            c: gc
          };
        }, headW, 10, 6, new THREE9.Euler(0, th, 0));
        if (hw === "crown") {
          var yTop = base(th) + tall;
          head.shell(th, head.phiAt(th, yTop), crown + 0.012, tmp);
          var b0 = hp(tmp.x, tmp.y, tmp.z);
          var tip = b0.clone().add(new THREE9.Vector3(Math.sin(th) * 6e-3, 0.034, Math.cos(th) * 6e-3));
          tube(d.B.metal, new Path([b0, b0.clone().lerp(tip, 0.5), tip], 8, new THREE9.Vector3(Math.sin(th), 0, Math.cos(th))), {
            radius: function radius(t) {
              return [3e-3, 0.011 * (1 - t * 0.85)];
            },
            paint: function paint() {
              return {
                c: C.gold
              };
            },
            weights: headW,
            seg: 6,
            steps: 6
          });
          ellipsoid(d.B.metal, tip, [5e-3, 5e-3, 5e-3], function () {
            return {
              c: col("#f5e7b5")
            };
          }, headW, 8, 6);
        }
      };
      for (var i = 0; i < gems; i++) {
        _loop20();
      }
      return;
    }
    if (hw === "straw_hat") {
      var straw = col("#d6b56a");
      var seat = 0.215;
      var pts = band(seat);
      var rAvg = pts.reduce(function (s, p) {
        return s + Math.hypot(p.x, p.z);
      }, 0) / pts.length;
      grid(d.B.garment, {
        us: around(28, -Math.PI),
        vs: [0, 0.3, 0.6, 0.85, 1],
        wrapU: true,
        flip: true,
        at: function at(th, t, out) {
          var r = (rAvg + 6e-3) * (t < 0.85 ? 1 - t * 0.08 : Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.85) / 0.15, 2))) * 0.92);
          var y = seat + (t < 0.85 ? t * 0.085 : 0.072 + (t - 0.85) * 0.12);
          return hp(Math.sin(th) * r, y, Math.cos(th) * r * 1.08 - 6e-3, out);
        },
        paint: function paint(_th, t) {
          return t > 0.05 && t < 0.25 ? {
            c: C.accent,
            kind: KIND.linen
          } : {
            c: straw,
            kind: KIND.straw
          };
        },
        weights: headW
      });
      grid(d.B.garment, {
        us: around(36, -Math.PI),
        vs: [0, 0.5, 1, 1.02, 1.04],
        wrapU: true,
        at: function at(th, t, out) {
          var k = Math.min(1, t);
          var r = lerp(rAvg + 4e-3, rAvg + 0.1, k);
          var y = seat + 4e-3 - k * k * 0.03 - (t > 1 ? 6e-3 : 0) + Math.sin(th * 3) * 4e-3 * k;
          var rr = t > 1.03 ? r - 4e-3 : r;
          return hp(Math.sin(th) * rr, y, Math.cos(th) * rr * 1.08 - 6e-3, out);
        },
        paint: function paint() {
          return {
            c: straw,
            kind: KIND.straw
          };
        },
        weights: headW
      });
      grid(d.B.garment, {
        us: around(36, -Math.PI),
        vs: [0, 1],
        wrapU: true,
        flip: true,
        at: function at(th, t, out) {
          var r = lerp(rAvg + 4e-3, rAvg + 0.1, t);
          var y = seat - 2e-3 - t * t * 0.03 + Math.sin(th * 3) * 4e-3 * t;
          return hp(Math.sin(th) * r, y, Math.cos(th) * r * 1.08 - 6e-3, out);
        },
        paint: function paint() {
          return {
            c: shade(straw, 0.75),
            kind: KIND.straw
          };
        },
        weights: headW
      });
      return;
    }
    if (hw === "felt_cap") {
      var fancy = d.fine || d.noble;
      var _seat = 0.172;
      var _pts8 = band(_seat);
      var _rAvg = _pts8.reduce(function (s, p) {
        return s + Math.hypot(p.x, p.z);
      }, 0) / _pts8.length;
      var capC = fancy ? C.accent : shade(C.accent, 0.9);
      var brimC = fancy ? mixCol(C.linen, C.trim, 0.3) : shade(C.accent, 0.8);
      grid(d.B.garment, {
        us: around(32, -Math.PI),
        vs: range(0, Math.PI * 2, 8),
        wrapU: true,
        flip: true,
        at: function at(th, a, out) {
          var r = _rAvg + 9e-3 + Math.cos(a) * 9e-3;
          var y = _seat + 0.011 + Math.sin(a) * 0.011 - Math.cos(th) * 8e-3;
          return hp(Math.sin(th) * r, y, Math.cos(th) * r * 1.08 - 4e-3, out);
        },
        paint: function paint() {
          return {
            c: brimC,
            kind: fancy ? KIND.velvet : KIND.wool
          };
        },
        weights: headW
      });
      grid(d.B.garment, {
        us: around(32, -Math.PI),
        vs: range(0, 1, 9),
        wrapU: true,
        flip: true,
        at: function at(th, t, out) {
          var wide = fancy ? 0.3 : 0.1;
          var bulge = t < 0.7 ? 1 + wide * Math.sin(t / 0.7 * Math.PI * 0.5) : (1 + wide) * Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.7) / 0.3, 2)));
          var r = (_rAvg + 6e-3) * bulge;
          var tall = fancy ? 1 : 1.25;
          var y = _seat + 0.012 + (t < 0.7 ? t * 0.085 * tall : 0.06 * tall + (t - 0.7) * 0.1 * tall) - Math.cos(th) * 6e-3 * (1 - t);
          var lean = Math.pow(t, 1.5) * 0.035;
          return hp(Math.sin(th) * r - lean, y - lean * 0.5, Math.cos(th) * r * 1.05 - 0.01, out);
        },
        paint: function paint(_th, t) {
          return {
            c: shade(capC, 0.85 + t * 0.2),
            kind: fancy ? KIND.velvet : KIND.wool
          };
        },
        weights: headW
      });
      if (fancy) {
        var bp = [];
        for (var _i111 = 0; _i111 <= 24; _i111++) {
          var th = _i111 / 24 * Math.PI * 2 - Math.PI;
          bp.push(hp(Math.sin(th) * (_rAvg + 0.026), _seat + 0.028 - Math.cos(th) * 8e-3, Math.cos(th) * (_rAvg + 0.026) * 1.08 - 4e-3));
        }
        tube(d.B.metal, new Path(bp, 48), {
          radius: function radius() {
            return [28e-4, 28e-4];
          },
          paint: function paint() {
            return {
              c: C.gold
            };
          },
          weights: headW,
          seg: 6,
          steps: 40
        });
        var j = hp(0.075, _seat + 0.035, 0.05);
        ellipsoid(d.B.metal, j, [8e-3, 8e-3, 6e-3], function () {
          return {
            c: col("#a0182a")
          };
        }, headW, 10, 6);
        var fp = [j, hp(0.1, _seat + 0.1, 0), hp(0.11, _seat + 0.16, -0.08), hp(0.09, _seat + 0.18, -0.16)];
        tube(d.B.garment, new Path(fp, 20, new THREE9.Vector3(1, 0, 0)), {
          radius: function radius(t) {
            return [2e-3, 0.022 * Math.sin(Math.min(1, t * 1.1) * Math.PI) + 2e-3];
          },
          paint: function paint(t) {
            return {
              c: mixCol(col("#f4f0e6"), C.trim, t * 0.3),
              kind: KIND.fur
            };
          },
          weights: headW,
          seg: 8,
          steps: 14
        });
      }
      return;
    }
    if (hw === "ball_cap") {
      ballCap(d, band, crown);
      return;
    }
    var white = col("#f1ece0");
    if (hw === "coif") {
      var edge = function edge(th) {
        var a = Math.abs(th);
        var y = a < 0.6 ? 0.19 - a * 0.02 : a < 1.5 ? lerp(0.178, 0.06, smoothstep(0.6, 1.4, a)) : lerp(0.06, 0.05, smoothstep(1.5, 3.1, a));
        return head.phiAt(th, y);
      };
      grid(d.B.garment, {
        us: range(-Math.PI, Math.PI, 40),
        vs: range(0, 1, 12),
        at: function at(th, t, out) {
          return _at4(th, Math.max(1e-3, t) * edge(th), crown + 6e-3 + (1 - t) * 4e-3 + Math.max(0, Math.abs(th) - 1.2) * 8e-3, out);
        },
        paint: function paint(_th, t) {
          return {
            c: t > 0.93 ? shade(white, 0.92) : white,
            kind: KIND.linen
          };
        },
        weights: headW
      });
      var _pts9 = [];
      for (var _i112 = 0, _arr44 = [[1.45, 0.07], [1.1, 0.03], [0.4, -5e-3], [0, -0.01], [-0.4, -5e-3], [-1.1, 0.03], [-1.45, 0.07]]; _i112 < _arr44.length; _i112++) {
        var _arr44$_i = _slicedToArray(_arr44[_i112], 2),
          _th8 = _arr44$_i[0],
          y = _arr44$_i[1];
        head.shell(_th8, head.phiAt(_th8, y), 4e-3, tmp);
        _pts9.push(hp(tmp.x, tmp.y, tmp.z));
      }
      tube(d.B.garment, new Path(_pts9, 32), {
        radius: function radius() {
          return [35e-4, 35e-4];
        },
        paint: function paint() {
          return {
            c: white,
            kind: KIND.linen
          };
        },
        weights: headW,
        seg: 6,
        steps: 24
      });
      return;
    }
    if (hw === "hood") {
      hood(d);
      return;
    }
    if (hw === "veil" || hw === "wimple") {
      veil(d, hw === "wimple");
    }
  }
  function hood(d) {
    var C = d.C,
      head = d.head,
      m = d.m;
    var c = C.accent;
    var kind = KIND.wool;
    var crown = d.crown;
    var tmp = new THREE9.Vector3();
    var openAngle = function openAngle(y) {
      if (y > 0.215) return 0;
      if (y < -5e-3) return 0;
      var k = Math.sin((y + 5e-3) / 0.22 * Math.PI);
      return Math.pow(k, 0.55) * 1.02;
    };
    var vs = [].concat(_toConsumableArray(range(0.28, 0, 12)), _toConsumableArray(range(-0.03, -0.2, 4)));
    var pos = function pos(th, y, inner, out) {
      var off = inner ? -6e-3 : 0;
      if (y >= 0.02) {
        var yy = Math.min(y, 0.262);
        var phi = y > 0.262 ? 1e-4 : head.phiAt(th, yy);
        head.shell(th, phi, crown + 0.018 + off + Math.max(0, -Math.cos(th)) * 0.012, out);
        if (y > 0.262) out.y = 0.262 + crown + 0.02 + off;
        if (y < 0.11) {
          var k2 = smoothstep(0.11, 0.02, y);
          var r = Math.hypot(out.x, out.z);
          var tr = lerp(r, 0.105, k2);
          out.x *= tr / r;
          out.z *= tr / r;
        }
        return hp(out.x, out.y, out.z, out);
      }
      var k = smoothstep(0.02, -0.2, y);
      var reach = m.shX + 0.05 * m.w;
      var kk = Math.pow(Math.min(1, k / 0.6), 0.65);
      var ripple = 1 + 0.045 * k * Math.sin(th * 11);
      var rx = (lerp(0.095, reach, kk) + off) * ripple;
      var rz = (lerp(0.095, 0.14 * m.w + 0.03, kk) + off) * ripple;
      var _superR5 = superR(th, rx, rz, 2.3),
        _superR6 = _slicedToArray(_superR5, 2),
        x = _superR6[0],
        z = _superR6[1];
      var side = Math.abs(Math.sin(th));
      var point = Math.pow(Math.abs(Math.cos(th)), 4) * k * 0.05;
      return out.set(x, HEAD_Y + 0.01 - k * lerp(0.21, 0.17, side) - point, z);
    };
    var us = range(-1, 1, 24);
    var loop = [].concat(_toConsumableArray(us.map(function (u) {
      return {
        u: u,
        inner: false
      };
    })), _toConsumableArray(_toConsumableArray(us).reverse().map(function (u) {
      return {
        u: u,
        inner: true
      };
    })));
    grid(d.B.garment, {
      us: loop.map(function (_l, i) {
        return i;
      }),
      vs: vs.map(function (_v, i) {
        return i;
      }),
      wrapU: true,
      at: function at(i, j, out) {
        var l = loop[Math.round(i)];
        var y = vs[Math.round(j)];
        var oa = openAngle(y);
        var th = Math.PI + l.u * (Math.PI - oa);
        return pos(th, y, l.inner, out);
      },
      paint: function paint(i, j) {
        var l = loop[Math.round(i)];
        var y = vs[Math.round(j)];
        if (l.inner) return {
          c: shade(c, 0.55),
          kind: KIND.linen
        };
        var edge = Math.abs(l.u) > 0.93 && openAngle(y) > 0.05;
        return {
          c: edge ? shade(c, 0.85) : c,
          kind: kind
        };
      },
      weights: function weights(p) {
        var y = p.y - HEAD_Y;
        var k = smoothstep(0.04, -0.06, y);
        return [BI.head, 1 - k, BI.spine, k];
      }
    });
    head.shell(Math.PI, 0.35, crown + 0.02, tmp);
    var a = hp(tmp.x, tmp.y, tmp.z);
    var pts = [a, a.clone().add(new THREE9.Vector3(0, -0.06, -0.05)), a.clone().add(new THREE9.Vector3(0.01, -0.22, -0.1)), a.clone().add(new THREE9.Vector3(0.02, -0.45, -0.1))];
    tube(d.B.garment, new Path(pts, 24), {
      radius: function radius(t) {
        var r = lerp(0.03, 9e-3, Math.pow(t, 0.6)) * capsuleR(t, 0, 0.05);
        return [r, r];
      },
      paint: function paint() {
        return {
          c: shade(c, 0.95),
          kind: kind
        };
      },
      weights: function weights(p) {
        var y = p.y - HEAD_Y;
        var k = smoothstep(0.1, -0.12, y);
        return [BI.head, 1 - k, BI.spine, k];
      },
      seg: 10,
      steps: 14
    });
  }
  function veil(d, wimple) {
    var C = d.C,
      head = d.head,
      m = d.m;
    var white = col("#f1ece0");
    var c = wimple ? white : mixCol(C.accent, white, 0.35);
    var crown = d.crown;
    var us = range(-1, 1, 30);
    var loop = [].concat(_toConsumableArray(us.map(function (u) {
      return {
        u: u,
        inner: false
      };
    })), _toConsumableArray(_toConsumableArray(us).reverse().map(function (u) {
      return {
        u: u,
        inner: true
      };
    })));
    var vs = range(0, 1, 16);
    var frontEdge = function frontEdge(t) {
      return lerp(0, 1.35, smoothstep(0.18, 0.5, t));
    };
    var pos = function pos(u, t, inner, out) {
      var fe = frontEdge(t);
      var th = Math.PI + u * (Math.PI - fe);
      var off = (inner ? -4e-3 : 0) + crown + 0.01;
      if (t < 0.5) {
        var y2 = lerp(0.258, 0.1, t / 0.5);
        var phi = t < 0.02 ? 1e-3 : head.phiAt(th, Math.min(y2, 0.255));
        head.shell(th, phi, off + Math.max(0, -Math.cos(th)) * 0.01, out);
        if (y2 > 0.255) out.y = Math.max(out.y, y2 + off);
        return hp(out.x, out.y, out.z, out);
      }
      var k = (t - 0.5) / 0.5;
      var y0 = 0.1;
      head.shell(th, head.phiAt(th, y0), off + 0.01, out);
      var r0 = Math.hypot(out.x, out.z);
      var y = lerp(y0, -0.2 - Math.max(0, -Math.cos(th)) * 0.08, k);
      var r = r0 + Math.pow(k, 1.4) * (m.shX * 0.55) + k * 0.02 * Math.sin(u * 12);
      return out.set(Math.sin(th) * r, HEAD_Y + y, Math.cos(th) * r - k * 0.03);
    };
    grid(d.B.garment, {
      us: loop.map(function (_l, i) {
        return i;
      }),
      vs: vs,
      wrapU: true,
      at: function at(i, t, out) {
        var l = loop[Math.round(i)];
        return pos(l.u, t, l.inner, out);
      },
      paint: function paint(i) {
        return {
          c: loop[Math.round(i)].inner ? shade(c, 0.7) : c,
          kind: KIND.linen
        };
      },
      weights: function weights(p) {
        var y = p.y - HEAD_Y;
        var k = smoothstep(0.03, -0.12, y);
        return [BI.head, 1 - k, BI.spine, k];
      }
    });
    if (wimple) {
      grid(d.B.garment, {
        us: around(28, -Math.PI),
        vs: range(0, 1, 8),
        wrapU: true,
        at: function at(th, t, out) {
          var front = Math.max(0, Math.cos(th));
          var top2 = lerp(0.1, 0.012, Math.pow(front, 1.5));
          var y = lerp(top2, -0.13, t);
          var rx = lerp(0.09, 0.13, smoothstep(0, -0.13, y));
          var rzFront = lerp(0.098, 0.068, smoothstep(0.012, -0.035, y)) + smoothstep(-0.035, -0.13, y) * 0.05;
          var rzSide = lerp(0.078, 0.12, smoothstep(0, -0.13, y)) + 0.012;
          var rz = lerp(rzSide, rzFront, Math.pow(front, 2));
          return out.set(Math.sin(th) * rx, HEAD_Y + y - front * 0.02 * t, Math.cos(th) * rz);
        },
        paint: function paint() {
          return {
            c: white,
            kind: KIND.linen
          };
        },
        weights: function weights(p) {
          var y = p.y - HEAD_Y;
          var k = smoothstep(0.04, -0.1, y);
          return [BI.head, 1 - k, BI.spine, k];
        }
      });
    }
  }
  var DENIM_KIND = KIND.linen;
  function buildUpperArms(d, from) {
    var m = d.m,
      C = d.C;
    var _loop21 = function _loop21() {
      var s = _arr45[_i113];
      var x0 = s * m.shX;
      grid(d.B.skin, {
        us: around(14),
        vs: range(EL_Y + 0.02, from, 7),
        wrapU: true,
        flip: true,
        at: function at(th, y, out) {
          var r = ARM.at(y) * m.w * 0.94;
          return out.set(x0 + s * smoothstep(SH_Y, EL_Y, y) * 8e-3 + Math.sin(th) * r, y, Math.cos(th) * r * 1.03);
        },
        paint: function paint() {
          return {
            c: C.skin
          };
        },
        weights: function weights(p) {
          return armWeights(p, s);
        },
        uv: function uv() {
          return BODY_UV;
        }
      });
    };
    for (var _i113 = 0, _arr45 = [1, -1]; _i113 < _arr45.length; _i113++) {
      _loop21();
    }
    buildForearms(d.B, m, C, EL_Y + 0.05);
  }
  function bareLegs(d, top2) {
    var m = d.m,
      C = d.C;
    var _loop22 = function _loop22() {
      var s = _arr46[_i114];
      var x0 = s * m.hipX;
      var ys = _toConsumableArray(new Set([0.05, 0.1, 0.16, 0.24, 0.32].concat(_toConsumableArray(range(KNEE_Y - 0.08, Math.min(top2, KNEE_Y + 0.08), 10)), [top2]).map(function (y) {
        return Math.round(y * 1e4) / 1e4;
      }))).filter(function (y) {
        return y <= top2;
      }).sort(function (a, b) {
        return a - b;
      });
      grid(d.B.skin, {
        us: around(14),
        vs: ys,
        wrapU: true,
        flip: true,
        at: function at(th, y, out) {
          var r = LEG.at(y) * (y > 0.5 ? m.w : 1) * 0.97;
          return out.set(x0 + Math.sin(th) * r - (y > 0.5 ? s * 4e-3 : 0), y, Math.cos(th) * r * 1.05 + (y < 0.4 && y > 0.12 ? -6e-3 : 0));
        },
        paint: function paint() {
          return {
            c: C.skin
          };
        },
        weights: function weights(p) {
          return footWeights(p, s);
        },
        uv: function uv() {
          return BODY_UV;
        }
      });
    };
    for (var _i114 = 0, _arr46 = [1, -1]; _i114 < _arr46.length; _i114++) {
      _loop22();
    }
  }
  function trousers(d, o) {
    var _a;
    var m = d.m;
    var w = m.w;
    var top2 = (_a = o.top) != null ? _a : 1;
    var seat = new Shell(torsoKeys(m, o.under ? 6e-3 : 0.024));
    shellMesh(d, seat, top2, 0.86, {
      n: 32,
      step: 0.04,
      paint: function paint(th, y) {
        if (o.stitch && y > 0.83 && Math.abs(Math.abs(th) - 2.25) < 0.05 && y < 0.96) return {
          c: o.stitch,
          kind: o.kind
        };
        return {
          c: o.c,
          kind: o.kind
        };
      },
      lining: shade(o.c, 0.55),
      hemDepth: 0.02
    });
    ring(d, seat, {
      y0: top2 - 0.038,
      y1: top2 - 2e-3,
      lift: 2e-3,
      paint: {
        c: shade(o.c, 0.86),
        kind: o.kind
      },
      n: 32,
      weights: function weights(p) {
        return trunkWeights(p, m);
      }
    });
    var short = o.hem > 0.3;
    var _loop23 = function _loop23() {
      var s = _arr47[_i115];
      var x0 = s * m.hipX;
      var radius = function radius(th, y) {
        var r = Math.max(LEG.at(y) * (y > 0.5 ? w : 1), short ? 0 : LEG.at(KNEE_Y) * 1.02) + o.ease;
        if (short) r += 0.012 * smoothstep(0.8, o.hem, y);
        if (!short) r += 4e-3 * Math.sin(th * 4 + y * 70) * smoothstep(o.hem + 0.14, o.hem, y);
        return r;
      };
      var knee = range(KNEE_Y - 0.08, KNEE_Y + 0.08, 10);
      var base = short ? [o.hem].concat(_toConsumableArray(range(o.hem + 0.04, 0.96, 8))) : [o.hem, o.hem + 0.05, 0.16, 0.24, 0.32].concat(_toConsumableArray(knee), [0.6, 0.68, 0.76, 0.82, 0.88, 0.96]);
      var ys = _toConsumableArray(new Set(base.map(function (y) {
        return Math.round(y * 1e4) / 1e4;
      }))).filter(function (y) {
        return y >= o.hem;
      }).sort(function (a, b) {
        return a - b;
      });
      var outer = _toConsumableArray(ys).reverse();
      var vs = [].concat(_toConsumableArray(outer.map(function (y) {
        return {
          y: y,
          inner: false
        };
      })), [{
        y: o.hem - 1e-4,
        inner: true
      }, {
        y: o.hem + 0.035,
        inner: true
      }]);
      grid(d.B.garment, {
        us: around(16, -Math.PI),
        vs: vs.map(function (_v, i) {
          return i;
        }),
        wrapU: true,
        at: function at(th, i, out) {
          var r0 = vs[Math.round(i)];
          var r = radius(th, Math.max(r0.y, o.hem)) - (r0.inner ? 6e-3 : 0);
          return out.set(x0 + Math.sin(th) * r - (r0.y > 0.5 ? s * 4e-3 : 0), r0.y, Math.cos(th) * r * 1.05);
        },
        vKey: function vKey(i) {
          var r0 = vs[Math.round(i)];
          return r0.inner ? -1e3 - Math.round(i) : r0.y;
        },
        paint: function paint(th, i) {
          var r0 = vs[Math.round(i)];
          if (r0.inner) return {
            c: shade(o.c, 0.55),
            kind: o.kind
          };
          var side = Math.atan2(Math.sin(th - s * Math.PI / 2), Math.cos(th - s * Math.PI / 2));
          if (o.stripe && Math.abs(side) < 0.12) return {
            c: o.stripe,
            kind: o.kind
          };
          if (o.stitch && Math.abs(Math.abs(side) - 0.02) < 0.02) return {
            c: mixCol(o.c, o.stitch, 0.16),
            kind: o.kind
          };
          var fade = o.stitch ? 0.12 * Math.max(0, Math.cos(th)) * (Math.exp(-Math.pow((r0.y - 0.7) / 0.12, 2)) + 0.6 * Math.exp(-Math.pow((r0.y - KNEE_Y) / 0.05, 2))) : 0;
          return {
            c: fade > 0 ? mixCol(o.c, col("#c9d6e6"), fade) : o.c,
            kind: o.kind
          };
        },
        weights: function weights(p) {
          return footWeights(p, s);
        },
        uv: function uv(th, i) {
          return [(th + Math.PI) / (Math.PI * 2) * 3, vs[Math.round(i)].y * 5];
        }
      });
    };
    for (var _i115 = 0, _arr47 = [1, -1]; _i115 < _arr47.length; _i115++) {
      _loop23();
    }
    if (short) bareLegs(d, o.hem + 0.06);
  }
  function top(d, o) {
    var _a;
    var m = d.m,
      C = d.C;
    var torso = new Shell(torsoKeys(m, o.ease, o.ease > 0.02 ? 6e-3 : 0));
    var vDepth = o.neck === "v" ? 0.13 : o.neck === "open" ? 0.085 : 0;
    var vIn = function vIn(theta, y) {
      return vDepth > 0 && y > 1.55 - vDepth && Math.abs(theta) < 0.32 * smoothstep(1.55 - vDepth, 1.55, y) + 1e-3;
    };
    var ribH = 0.045;
    shellMesh(d, torso, 1.55, o.hem, {
      n: 32,
      step: 0.04,
      seams: o.rib ? [o.hem + ribH] : [],
      paint: function paint(th, y) {
        if (vIn(th, y)) return {
          c: shade(C.skin, 0.95)
        };
        if (o.rib && y < o.hem + ribH) return {
          c: shade(o.c, 0.85),
          kind: o.kind
        };
        return {
          c: o.c,
          kind: o.kind
        };
      },
      lining: shade(o.c, 0.6)
    });
    if (o.neck === "crew") {
      ring(d, torso, {
        y0: 1.53,
        y1: 1.552,
        lift: 4e-3,
        paint: {
          c: shade(o.c, 0.88),
          kind: o.kind
        },
        n: 32,
        weights: function weights(p) {
          return trunkWeights(p, m, {
            belly: false
          });
        }
      });
      neckFacing(d, torso, 1.554, {
        c: shade(o.c, 0.88),
        kind: o.kind
      });
    } else if (o.neck === "v") {
      neckTrim(d, torso, function (th, y) {
        return vIn(th, y) || y > 1.548;
      }, 1.552, 1.55 - vDepth - 0.01, {
        c: shade(o.c, 0.85),
        kind: o.kind
      });
      neckFacing(d, torso, 1.554, {
        c: shade(C.skin, 0.95)
      });
    } else if (o.neck === "collar") {
      collar(d, torso, 1.535, 1.6, {
        c: o.c,
        kind: o.kind
      }, {
        c: shade(o.c, 0.9),
        kind: o.kind
      });
    } else {
      neckFacing(d, torso, 1.554, {
        c: shade(C.skin, 0.95)
      });
      for (var _i116 = 0, _arr48 = [-1, 1]; _i116 < _arr48.length; _i116++) {
        var sd = _arr48[_i116];
        strip(d, torso, {
          theta0: sd * 0.36,
          halfW: 0.022,
          y0: 1.44,
          y1: 1.548,
          lift: 4e-3,
          paint: {
            c: shade(o.c, 0.95),
            kind: o.kind
          },
          step: 0.03
        });
      }
    }
    if (o.placket) strip(d, torso, {
      theta0: 0,
      halfW: 0.012,
      y0: o.hem + 0.01,
      y1: o.neck === "open" || o.neck === "v" ? 1.55 - vDepth : 1.535,
      lift: 3e-3,
      paint: {
        c: o.placket,
        kind: o.kind
      },
      step: 0.05
    });
    if (o.buttons) {
      var yTop = o.neck === "open" ? 1.55 - vDepth - 0.02 : 1.5;
      for (var i = 0; i < 6; i++) {
        var y = lerp(yTop, o.hem + 0.06, i / 5);
        if (y < o.hem + 0.04) continue;
        ellipsoid(d.B.metal, torso.at(0, y, 6e-3, new THREE9.Vector3()), [45e-4, 45e-4, 25e-4], function () {
          return {
            c: o.buttons
          };
        }, function (q) {
          return trunkWeights(q, m);
        }, 8, 5);
      }
    }
    var type = o.sleeves === "short" ? "short" : o.sleeves === "rolled" ? "rolled" : "fitted";
    for (var _i117 = 0, _arr49 = [1, -1]; _i117 < _arr49.length; _i117++) {
      var s = _arr49[_i117];
      sleeve(d, s, {
        type: type,
        c: o.c,
        kind: o.kind,
        cuff: o.sleeves === "long" ? (_a = o.cuff) != null ? _a : null : null,
        cuffKind: o.kind,
        patch: o.patch,
        ease: o.ease > 0.02 ? 8e-3 : 0
      });
    }
    if (o.sleeves === "short") buildUpperArms(d, SH_Y - 0.13);
    if (o.sleeves === "rolled") buildForearms(d.B, m, C, EL_Y - 0.03);
    return torso;
  }
  function roundBox(b, c, h, _paint3, _weights3, rot) {
    var q = new THREE9.Quaternion().setFromEuler(rot);
    var e = 0.3;
    var sp = function sp(x) {
      return Math.sign(x) * Math.pow(Math.abs(x), e);
    };
    var n = new THREE9.Vector3();
    grid(b, {
      us: around(16),
      vs: range(0, Math.PI, 9),
      wrapU: true,
      at: function at(u, v, out) {
        out.set(h[0] * sp(Math.sin(v)) * sp(Math.sin(u)), h[1] * sp(Math.cos(v)), h[2] * sp(Math.sin(v)) * sp(Math.cos(u)));
        return out.applyQuaternion(q).add(c);
      },
      paint: function paint(u, v) {
        return _paint3(n.set(Math.sin(v) * Math.sin(u), Math.cos(v), Math.sin(v) * Math.cos(u)).applyQuaternion(q));
      },
      weights: function weights(p) {
        return _weights3(p);
      }
    });
  }
  function gear(d, shell, th, y, size, c) {
    var kind = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : KIND.leather;
    var lift = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : 0.012;
    var p = shell.at(th, y, lift + size[2], new THREE9.Vector3());
    roundBox(d.B.garment, p, size, function (n) {
      return {
        c: shade(c, 0.8 + 0.3 * Math.max(0, n.y)),
        kind: kind
      };
    }, function (q) {
      return trunkWeights(q, d.m, {
        skirt: true
      });
    }, new THREE9.Euler(0, th, 0));
    return p;
  }
  function modernBelt(d, shell, y, h, c, buckle) {
    var lift = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 4e-3;
    ring(d, shell, {
      y0: y - h / 2,
      y1: y + h / 2,
      lift: lift,
      paint: {
        c: c,
        kind: KIND.leather
      },
      n: 32,
      bulge: 2e-3,
      weights: function weights(p) {
        return trunkWeights(p, d.m);
      }
    });
    var f = shell.at(0, y, lift + 6e-3, new THREE9.Vector3());
    ellipsoid(d.B.metal, f, [0.024, h * 0.48, 4e-3], function () {
      return {
        c: buckle
      };
    }, function (p) {
      return trunkWeights(p, d.m);
    }, 10, 6);
  }
  function modernOutfit(d) {
    var look = d.look,
      C = d.C,
      m = d.m;
    var o = look.outfit;
    var shoe = C.trim;
    var white = col("#f2f2ee");
    var female = m.female;
    switch (o) {
      case "tee_jeans":
      case "tee_shorts":
        {
          top(d, {
            c: C.tunic,
            kind: KIND.linen,
            ease: 0.016,
            hem: 0.86,
            neck: "crew",
            sleeves: "short",
            rib: false
          });
          if (o === "tee_jeans") trousers(d, {
            c: C.legs,
            kind: DENIM_KIND,
            hem: 0.075,
            ease: 0.014,
            stitch: col("#c8893a"),
            under: true
          });else trousers(d, {
            c: C.legs,
            kind: DENIM_KIND,
            hem: KNEE_Y + 0.07,
            ease: 0.02,
            under: true
          });
          buildLegs(d.B, m, C, "sneakers", KIND.wool, false, C.legs, {
            noHose: true,
            upper: shoe,
            sole: white
          });
          return;
        }
      case "hoodie":
        {
          var hc = C.accent;
          var torso = top(d, {
            c: hc,
            kind: KIND.wool,
            ease: 0.03,
            hem: 0.84,
            neck: "crew",
            sleeves: "long",
            cuff: shade(hc, 0.85),
            rib: true
          });
          strip(d, torso, {
            theta0: 0,
            halfW: function halfW(y) {
              return 0.1 + (1 - y) * 0.25;
            },
            y0: 0.9,
            y1: 1.02,
            lift: 5e-3,
            paint: {
              c: shade(hc, 0.93),
              kind: KIND.wool
            },
            step: 0.04
          });
          var nw = function nw(p) {
            return trunkWeights(p, m, {
              belly: false
            });
          };
          ellipsoid(d.B.garment, new THREE9.Vector3(0, 1.53, -0.085), [0.12, 0.055, 0.06], function (_q, n) {
            return {
              c: shade(hc, 0.8 + 0.2 * Math.max(0, n.y)),
              kind: KIND.wool
            };
          }, nw, 16, 10);
          for (var _i118 = 0, _arr50 = [-1, 1]; _i118 < _arr50.length; _i118++) {
            var sd = _arr50[_i118];
            ellipsoid(d.B.garment, new THREE9.Vector3(sd * 0.085, 1.52, -0.02), [0.04, 0.04, 0.07], function () {
              return {
                c: shade(hc, 0.86),
                kind: KIND.wool
              };
            }, nw, 12, 8);
          }
          for (var _i119 = 0, _arr51 = [-1, 1]; _i119 < _arr51.length; _i119++) {
            var _sd = _arr51[_i119];
            var a = torso.at(_sd * 0.12, 1.53, 6e-3, new THREE9.Vector3()),
              b = torso.at(_sd * 0.13, 1.38, 8e-3, new THREE9.Vector3());
            tube(d.B.garment, new Path([a, b], 6), {
              radius: function radius() {
                return [3e-3, 3e-3];
              },
              paint: function paint() {
                return {
                  c: col("#e6e2d8"),
                  kind: KIND.linen
                };
              },
              weights: nw,
              seg: 5,
              steps: 4
            });
          }
          trousers(d, {
            c: C.legs,
            kind: DENIM_KIND,
            hem: 0.075,
            ease: 0.014,
            stitch: col("#c8893a"),
            under: true
          });
          buildLegs(d.B, m, C, "sneakers", KIND.wool, false, C.legs, {
            noHose: true,
            upper: shoe,
            sole: white
          });
          return;
        }
      case "top_skirt":
      case "business_skirt":
        {
          var biz = o === "business_skirt";
          top(d, {
            c: C.tunic,
            kind: biz ? KIND.velvet : KIND.linen,
            ease: 0.012,
            hem: 0.95,
            neck: biz ? "open" : "crew",
            sleeves: biz ? "long" : "short",
            cuff: biz ? shade(C.tunic, 0.92) : null,
            buttons: biz ? col("#e8e4dc") : null
          });
          var hem = biz ? 0.5 : 0.47;
          var skirt = skirtShell(d, 1.02, hem, biz ? 0.17 : 0.22, {
            folds: biz ? 4 : 9,
            amp: biz ? 8e-3 : 0.025,
            fit: 0.88,
            hipsEase: 0.012
          });
          shellMesh(d, skirt, 1.02, hem, {
            n: 40,
            step: 0.05,
            skirt: true,
            paint: function paint() {
              return {
                c: C.legs,
                kind: biz ? KIND.wool : KIND.linen
              };
            },
            lining: shade(C.legs, 0.55)
          });
          ring(d, skirt, {
            y0: 0.985,
            y1: 1.02,
            lift: 2e-3,
            paint: {
              c: shade(C.legs, 0.85),
              kind: KIND.wool
            },
            n: 32
          });
          bareLegs(d, hem + 0.1);
          buildLegs(d.B, m, C, biz ? "dress_shoes" : "sneakers", KIND.wool, false, C.legs, {
            noHose: true,
            upper: shoe,
            sole: biz ? shade(shoe, 0.5) : white
          });
          return;
        }
      case "work_shirt":
        {
          var _torso = top(d, {
            c: C.tunic,
            kind: KIND.linen,
            ease: 0.016,
            hem: 0.95,
            neck: "collar",
            sleeves: "rolled",
            placket: shade(C.tunic, 0.92),
            buttons: col("#d8d2c4")
          });
          for (var _i120 = 0, _arr52 = [-1, 1]; _i120 < _arr52.length; _i120++) {
            var _sd2 = _arr52[_i120];
            strip(d, _torso, {
              theta0: _sd2 * 0.42,
              halfW: 0.05,
              y0: 1.29,
              y1: 1.33,
              lift: 4e-3,
              paint: {
                c: shade(C.tunic, 0.88),
                kind: KIND.linen
              },
              step: 0.04
            });
          }
          trousers(d, {
            c: C.legs,
            kind: DENIM_KIND,
            hem: 0.075,
            ease: 0.016,
            stitch: col("#c8893a")
          });
          modernBelt(d, new Shell(torsoKeys(m, 0.024)), 0.975, 0.035, col("#4a2e1c"), col("#b8b0a0"));
          buildLegs(d.B, m, C, "work_boots", KIND.wool, false, C.legs, {
            noHose: true,
            upper: shoe,
            sole: col("#2a2420")
          });
          return;
        }
      case "hivis":
        {
          top(d, {
            c: C.tunic,
            kind: KIND.linen,
            ease: 0.014,
            hem: 0.95,
            neck: "crew",
            sleeves: "short"
          });
          var vest = new Shell(torsoKeys(m, 0.032));
          var neon = col("#c6f018"),
            refl = col("#c9ccd0");
          var vIn = function vIn(th, y) {
            return y > 1.3 && Math.abs(th) < 0.42 * smoothstep(1.3, 1.52, y) + 1e-3;
          };
          shellMesh(d, vest, 1.5, 0.93, {
            n: 32,
            step: 0.04,
            seams: [1.04, 1.075, 1.16, 1.195],
            paint: function paint(th, y) {
              if (vIn(th, y)) return {
                c: C.tunic,
                kind: KIND.linen
              };
              var band = y > 1.04 && y < 1.075 || y > 1.16 && y < 1.195;
              var brace = y > 1.195 && Math.abs(Math.abs(th) - 0.62) < 0.13;
              return band || brace ? {
                c: refl,
                kind: KIND.leather
              } : {
                c: neon,
                kind: KIND.linen
              };
            },
            lining: shade(neon, 0.6)
          });
          trousers(d, {
            c: C.legs,
            kind: KIND.wool,
            hem: 0.075,
            ease: 0.018
          });
          buildLegs(d.B, m, C, "work_boots", KIND.wool, false, C.legs, {
            noHose: true,
            upper: shoe,
            sole: col("#2a2420")
          });
          return;
        }
      case "business":
        {
          var _torso2 = top(d, {
            c: C.tunic,
            kind: KIND.velvet,
            ease: 0.012,
            hem: 0.95,
            neck: female ? "open" : "collar",
            sleeves: "long",
            cuff: shade(C.tunic, 0.94),
            buttons: col("#e8e4dc")
          });
          if (!female) {
            var _nw = function _nw(p) {
              return trunkWeights(p, m, {
                belly: false
              });
            };
            strip(d, _torso2, {
              theta0: 0,
              halfW: function halfW(y) {
                return lerp(0.03, 0.014, smoothstep(1.02, 1.5, y));
              },
              y0: 1,
              y1: 1.5,
              lift: 6e-3,
              paint: {
                c: C.accent,
                kind: KIND.velvet
              },
              step: 0.04
            });
            ellipsoid(d.B.garment, _torso2.at(0, 1.515, 0.01, new THREE9.Vector3()), [0.016, 0.02, 0.012], function () {
              return {
                c: shade(C.accent, 0.9),
                kind: KIND.velvet
              };
            }, _nw, 10, 7);
          }
          trousers(d, {
            c: C.legs,
            kind: KIND.wool,
            hem: 0.07,
            ease: 0.016
          });
          modernBelt(d, new Shell(torsoKeys(m, 0.024)), 0.975, 0.03, col("#1c1612"), col("#c9c2b0"));
          buildLegs(d.B, m, C, "dress_shoes", KIND.wool, false, C.legs, {
            noHose: true,
            upper: shoe,
            sole: shade(shoe, 0.45)
          });
          return;
        }
      case "scrubs":
        {
          var _torso3 = top(d, {
            c: C.tunic,
            kind: KIND.linen,
            ease: 0.022,
            hem: 0.85,
            neck: "v",
            sleeves: "short"
          });
          strip(d, _torso3, {
            theta0: 0.42,
            halfW: 0.045,
            y0: 1.27,
            y1: 1.36,
            lift: 4e-3,
            paint: {
              c: shade(C.tunic, 0.9),
              kind: KIND.linen
            },
            step: 0.04
          });
          trousers(d, {
            c: C.tunic,
            kind: KIND.linen,
            hem: 0.08,
            ease: 0.024,
            under: true
          });
          buildLegs(d.B, m, C, "sneakers", KIND.wool, false, C.legs, {
            noHose: true,
            upper: shoe,
            sole: white
          });
          return;
        }
      case "police":
        {
          var navy = C.tunic;
          var gold = col("#d6b25a");
          var _torso4 = top(d, {
            c: navy,
            kind: KIND.wool,
            ease: 0.014,
            hem: 0.95,
            neck: "collar",
            sleeves: "short",
            placket: shade(navy, 0.9),
            buttons: col("#c9ccd2"),
            patch: {
              c: col("#2f57b8"),
              edge: gold
            }
          });
          for (var _i121 = 0, _arr53 = [-1, 1]; _i121 < _arr53.length; _i121++) {
            var _sd3 = _arr53[_i121];
            strip(d, _torso4, {
              theta0: _sd3 * 0.44,
              halfW: 0.052,
              y0: 1.2,
              y1: 1.33,
              lift: 3e-3,
              paint: {
                c: shade(navy, 0.96),
                kind: KIND.wool
              },
              step: 0.04
            });
            strip(d, _torso4, {
              theta0: _sd3 * 0.44,
              halfW: 0.056,
              y0: 1.31,
              y1: 1.345,
              lift: 6e-3,
              paint: {
                c: shade(navy, 0.82),
                kind: KIND.wool
              },
              step: 0.04
            });
          }
          var _nw2 = function _nw2(q) {
            return trunkWeights(q, m, {
              belly: false
            });
          };
          var bp = _torso4.at(0.44, 1.385, 0.012, new THREE9.Vector3());
          roundBox(d.B.metal, bp, [0.021, 0.027, 4e-3], function () {
            return {
              c: gold
            };
          }, _nw2, new THREE9.Euler(0, 0.44, 0));
          ellipsoid(d.B.metal, bp.clone().add(new THREE9.Vector3(Math.sin(0.44) * 4e-3, 2e-3, Math.cos(0.44) * 4e-3)), [0.01, 0.01, 3e-3], function () {
            return {
              c: col("#2a3f8a")
            };
          }, _nw2, 10, 6, new THREE9.Euler(0, 0.44, 0));
          ellipsoid(d.B.metal, _torso4.at(-0.44, 1.365, 8e-3, new THREE9.Vector3()), [0.034, 8e-3, 3e-3], function () {
            return {
              c: gold
            };
          }, _nw2, 10, 4, new THREE9.Euler(0, -0.44, 0));
          ellipsoid(d.B.garment, _torso4.at(0.75, 1.47, 0.03, new THREE9.Vector3()), [0.018, 0.026, 0.014], function () {
            return {
              c: col("#151618"),
              kind: KIND.leather
            };
          }, _nw2, 10, 6);
          trousers(d, {
            c: shade(navy, 0.92),
            kind: KIND.wool,
            hem: 0.075,
            ease: 0.016,
            stripe: shade(navy, 0.62)
          });
          var belt2 = new Shell(torsoKeys(m, 0.03));
          var black = col("#141416");
          ring(d, belt2, {
            y0: 0.945,
            y1: 1,
            lift: 4e-3,
            paint: {
              c: black,
              kind: KIND.leather
            },
            n: 32,
            bulge: 2e-3,
            weights: function weights(p) {
              return trunkWeights(p, m);
            }
          });
          ellipsoid(d.B.metal, belt2.at(0, 0.972, 0.012, new THREE9.Vector3()), [0.026, 0.022, 4e-3], function () {
            return {
              c: col("#c4c7cc")
            };
          }, function (p) {
            return trunkWeights(p, m);
          }, 10, 6);
          var gw = function gw(q) {
            return trunkWeights(q, m, {
              skirt: true
            });
          };
          var hol = gear(d, belt2, -1.62, 0.9, [0.022, 0.085, 0.045], black);
          roundBox(d.B.garment, hol.clone().add(new THREE9.Vector3(0, 0.1, 6e-3)), [0.014, 0.034, 0.02], function () {
            return {
              c: col("#232427"),
              kind: KIND.leather
            };
          }, gw, new THREE9.Euler(0, -1.62, 0.18));
          gear(d, belt2, 0.42, 0.955, [0.016, 0.04, 0.016], black);
          gear(d, belt2, 0.62, 0.955, [0.016, 0.04, 0.016], black);
          var tz = gear(d, belt2, 1.25, 0.93, [0.014, 0.055, 0.03], black);
          roundBox(d.B.garment, tz.clone().add(new THREE9.Vector3(0, 0.07, 0)), [0.012, 0.022, 0.026], function () {
            return {
              c: col("#d4b81c"),
              kind: KIND.leather
            };
          }, gw, new THREE9.Euler(0, 1.25, 0));
          var rad = gear(d, belt2, 2.15, 0.95, [0.02, 0.05, 0.026], col("#1c1d20"));
          tube(d.B.garment, new Path([rad.clone().add(new THREE9.Vector3(0, 0.045, 0)), rad.clone().add(new THREE9.Vector3(0, 0.13, 0))], 4), {
            radius: function radius() {
              return [4e-3, 4e-3];
            },
            paint: function paint() {
              return {
                c: black,
                kind: KIND.leather
              };
            },
            weights: gw,
            seg: 5,
            steps: 3
          });
          gear(d, belt2, Math.PI, 0.962, [0.035, 0.026, 0.016], black);
          gear(d, belt2, -2.35, 0.955, [0.018, 0.04, 0.02], black);
          buildLegs(d.B, m, C, "work_boots", KIND.wool, false, C.legs, {
            noHose: true,
            upper: col("#141414"),
            sole: col("#0c0c0c")
          });
          return;
        }
    }
  }
  function ballCap(d, band, _crown) {
    var C = d.C;
    var seat = 0.17;
    var pts = band(seat);
    var rAvg = pts.reduce(function (s, p) {
      return s + Math.hypot(p.x, p.z);
    }, 0) / pts.length;
    var capC = C.accent;
    var hw = function hw() {
      return [BI.head, 1];
    };
    grid(d.B.garment, {
      us: around(36, -Math.PI),
      vs: range(0, 1, 9),
      wrapU: true,
      flip: true,
      at: function at(th, t, out) {
        var a = t * Math.PI * 0.5;
        var r = (rAvg + 8e-3) * Math.cos(a * 0.96);
        var y = seat + Math.sin(a) * 0.088 + Math.cos(th) * 8e-3 * Math.sin(a);
        return hp(Math.sin(th) * r, y, Math.cos(th) * r * 1.08 - 6e-3, out);
      },
      paint: function paint(th, t) {
        return {
          c: shade(capC, (Math.abs(Math.sin(th * 3)) < 0.06 && t > 0.15 ? 0.82 : 1) * (0.9 + t * 0.12)),
          kind: KIND.linen
        };
      },
      weights: hw
    });
    var bill = function bill(lower) {
      return grid(d.B.garment, {
        us: range(-0.85, 0.85, 14),
        vs: [0, 0.5, 1],
        flip: lower,
        at: function at(th, t, out) {
          var r0 = rAvg + 8e-3;
          var bx = Math.sin(th) * r0,
            bz = Math.cos(th) * r0 * 1.08 - 6e-3;
          var reach = 0.078 * (0.55 + 0.45 * Math.cos(th * 1.3));
          var y = seat + 4e-3 - t * 0.014 - th * th * 0.012 * t - (lower ? 4e-3 : 0);
          return hp(bx * (1 - t * 0.06), y, bz + t * reach, out);
        },
        paint: function paint() {
          return {
            c: lower ? shade(capC, 0.55) : capC,
            kind: KIND.linen
          };
        },
        weights: hw
      });
    };
    bill(false);
    bill(true);
    ellipsoid(d.B.garment, hp(0, seat + 0.09, -6e-3), [9e-3, 5e-3, 9e-3], function () {
      return {
        c: shade(capC, 0.8),
        kind: KIND.linen
      };
    }, hw, 8, 5);
  }
  var THREE10 = __toESM(require_three());
  var LANCE_LEN = 3.3;
  function buildLance() {
    var paint = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "#8a2430";
    var band = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "#e8e2c8";
    var g3 = new THREE10.Group();
    var shaft = new THREE10.Group();
    var a = mat(paint, {
        rough: 0.6
      }),
      b = mat(band, {
        rough: 0.6
      });
    var segs = 6;
    var len = LANCE_LEN - 0.55;
    for (var i = 0; i < segs; i++) {
      var t0 = i / segs,
        t1 = (i + 1) / segs;
      var r = function r(t) {
        return 0.034 - t * 0.02;
      };
      var m = new THREE10.Mesh(new THREE10.CylinderGeometry(r(t1), r(t0), len / segs, 10), i % 2 ? b : a);
      m.position.y = 0.25 + (t0 + t1) / 2 * len;
      shaft.add(m);
    }
    var butt = new THREE10.Mesh(new THREE10.CylinderGeometry(0.034, 0.026, 0.55, 10), a);
    butt.position.y = -0.03;
    shaft.add(butt);
    var grip = new THREE10.Mesh(new THREE10.CylinderGeometry(0.03, 0.03, 0.16, 10), mat("#3a2418", {
      rough: 0.9,
      detail: "leather"
    }));
    grip.position.y = 0;
    shaft.add(grip);
    var steel = mat("#b8bcc4", {
      rough: 0.35,
      metal: 0.8
    });
    var vamplate = new THREE10.Mesh(new THREE10.ConeGeometry(0.15, 0.24, 16, 1, true), steel);
    vamplate.material = steel.clone();
    vamplate.material.side = THREE10.DoubleSide;
    vamplate.position.y = 0.2;
    shaft.add(vamplate);
    var coronel = new THREE10.Group();
    coronel.add(new THREE10.Mesh(new THREE10.CylinderGeometry(0.03, 0.02, 0.07, 8), steel));
    for (var _i122 = 0; _i122 < 3; _i122++) {
      var prong = new THREE10.Mesh(new THREE10.ConeGeometry(0.012, 0.06, 5), steel);
      var th = _i122 / 3 * Math.PI * 2;
      prong.position.set(Math.cos(th) * 0.025, 0.06, Math.sin(th) * 0.025);
      coronel.add(prong);
    }
    coronel.position.y = 0.25 + len + 0.02;
    shaft.add(coronel);
    shaft.rotation.x = Math.PI / 2;
    g3.add(shaft);
    g3.traverse(function (o) {
      o.castShadow = true;
    });
    return g3;
  }
  var THREE11 = __toESM(require_three());
  function clusterGeometry(g3, cell) {
    var P = g3.getAttribute("position");
    var N = g3.getAttribute("normal");
    var idx = g3.getIndex();
    if (!idx) return g3;
    var n = P.count;
    var map = new Int32Array(n);
    var keys = new Map();
    var sums = [];
    var counts = [];
    for (var i = 0; i < n; i++) {
      var x = P.getX(i),
        y = P.getY(i),
        z = P.getZ(i);
      var o = (N.getX(i) > 0 ? 1 : 0) | (N.getY(i) > 0 ? 2 : 0) | (N.getZ(i) > 0 ? 4 : 0);
      var k = Math.floor(x / cell) + "," + Math.floor(y / cell) + "," + Math.floor(z / cell) + "," + o;
      var c = keys.get(k);
      if (c === void 0) {
        c = counts.length;
        keys.set(k, c);
        counts.push(0);
        sums.push(0, 0, 0);
      }
      map[i] = c;
      counts[c]++;
      sums[c * 3] += x;
      sums[c * 3 + 1] += y;
      sums[c * 3 + 2] += z;
    }
    var m = counts.length;
    var rep = new Int32Array(m).fill(-1);
    var best = new Float64Array(m).fill(Infinity);
    for (var _i123 = 0; _i123 < n; _i123++) {
      var _c6 = map[_i123];
      var cx = sums[_c6 * 3] / counts[_c6],
        cy = sums[_c6 * 3 + 1] / counts[_c6],
        cz = sums[_c6 * 3 + 2] / counts[_c6];
      var _x4 = P.getX(_i123),
        _z2 = P.getZ(_i123),
        r = Math.hypot(_x4, _z2) || 1;
      var out2 = (N.getX(_i123) * _x4 + N.getZ(_i123) * _z2) / r;
      var d = Math.pow(_x4 - cx, 2) + Math.pow(P.getY(_i123) - cy, 2) + Math.pow(_z2 - cz, 2) - out2 * cell * cell * 4;
      if (d < best[_c6]) {
        best[_c6] = d;
        rep[_c6] = _i123;
      }
    }
    var out = new THREE11.BufferGeometry();
    for (var _i124 = 0, _Object$keys = Object.keys(g3.attributes); _i124 < _Object$keys.length; _i124++) {
      var name = _Object$keys[_i124];
      var a = g3.getAttribute(name);
      var size = a.itemSize;
      var Ctor = a.array.constructor;
      var arr = new Ctor(m * size);
      var avg = name === "position" || name === "normal";
      if (avg) {
        var acc = new Float64Array(m * size);
        for (var _i125 = 0; _i125 < n; _i125++) for (var s = 0; s < size; s++) acc[map[_i125] * size + s] += a.array[_i125 * size + s];
        for (var _c7 = 0; _c7 < m; _c7++) for (var _s10 = 0; _s10 < size; _s10++) arr[_c7 * size + _s10] = acc[_c7 * size + _s10] / counts[_c7];
        if (name === "normal") for (var _c8 = 0; _c8 < m; _c8++) {
          var l = Math.hypot(arr[_c8 * 3], arr[_c8 * 3 + 1], arr[_c8 * 3 + 2]) || 1;
          arr[_c8 * 3] /= l;
          arr[_c8 * 3 + 1] /= l;
          arr[_c8 * 3 + 2] /= l;
        }
      } else {
        for (var _c9 = 0; _c9 < m; _c9++) for (var _s11 = 0; _s11 < size; _s11++) arr[_c9 * size + _s11] = a.array[rep[_c9] * size + _s11];
      }
      out.setAttribute(name, new THREE11.BufferAttribute(arr, size, a.normalized));
    }
    var tri = [];
    var seen = new Set();
    var I = idx.array;
    for (var t = 0; t < I.length; t += 3) {
      var _a11 = map[I[t]],
        b = map[I[t + 1]],
        _c0 = map[I[t + 2]];
      if (_a11 === b || b === _c0 || _a11 === _c0) continue;
      var lo = Math.min(_a11, b, _c0),
        hi = Math.max(_a11, b, _c0),
        mid = _a11 + b + _c0 - lo - hi;
      var _k12 = lo + "," + mid + "," + hi + "," + (_a11 === lo ? b === mid ? 0 : 1 : _a11 === mid ? b === hi ? 2 : 3 : b === lo ? 4 : 5);
      if (seen.has(_k12)) continue;
      seen.add(_k12);
      tri.push(_a11, b, _c0);
    }
    out.setIndex(m > 65535 ? new THREE11.Uint32BufferAttribute(tri, 1) : new THREE11.Uint16BufferAttribute(tri, 1));
    return out;
  }
  var STAGE_SCALE = {
    infant: 1,
    child: 0.6,
    teen: 0.9,
    adult: 1,
    elder: 0.97
  };
  var HEAD_SCALE = {
    infant: 1,
    child: 1.3,
    teen: 1.06,
    adult: 1,
    elder: 1
  };
  var HEAD_BASE = 1.06;
  var JOINTS = ["pelvisY", "spine", "spineTwist", "neck", "neckTurn", "shLx", "shLy", "shLz", "elL", "shRx", "shRy", "shRz", "elR", "hipL", "kneeL", "hipR", "kneeR", "hipLz", "hipRz", "lie", "gripL", "gripR", "wristL", "wristR", "twistL", "twistR", "ankleL", "ankleR"];
  var STAND_HIP = 0.92;
  var LIE_NECK = 0.95;
  var SEAT_UNDER_HIP = 0.86;
  function basePose() {
    return {
      pelvisY: STAND_HIP,
      spine: 0,
      spineTwist: 0,
      neck: 0,
      neckTurn: 0,
      shLx: 0,
      shLy: 0,
      shLz: 0.08,
      elL: -0.12,
      shRx: 0,
      shRy: 0,
      shRz: 0.08,
      elR: -0.12,
      hipL: 0,
      kneeL: 0,
      hipR: 0,
      kneeR: 0,
      hipLz: 0,
      hipRz: 0,
      lie: 0,
      gripL: 0.1,
      gripR: 0.1,
      wristL: 0.05,
      wristR: 0.05,
      twistL: 0,
      twistR: 0,
      ankleL: 0,
      ankleR: 0
    };
  }
  var HAND_FOR = {
    eat: [0.2, 0.6],
    read: [0.3, 0.3],
    talk: [-0.3, -0.3],
    joke: [-0.35, -0.35],
    laugh: [-0.2, -0.2],
    flirt: [-0.15, -0.25],
    kiss: [-0.1, -0.1],
    argue: [0.75, 0.75],
    sulk: [0.55, 0.55],
    cook: [0.35, 0.65],
    wash: [0.15, 0.15],
    warm: [-0.4, -0.4],
    sleep: [0.3, 0.3],
    garden: [0.5, 0.55],
    hug: [-0.25, -0.25],
    think: [0.2, 0.55],
    reach: [-0.45, -0.45],
    watch: [0.15, 0.15],
    relax: [0.25, 0.25],
    play: [0.35, 0.35],
    tend: [0.45, 0.5],
    dance: [-0.15, -0.15],
    confused: [-0.1, -0.2],
    dress: [0.4, 0.4],
    fish: [0.85, 1]
  };
  var TWIST_FOR = {
    talk: [-0.35, -0.85],
    joke: [-0.7, -0.7],
    flirt: [-0.3, -0.45],
    confused: [-1.15, -1.15],
    dance: [-0.5, -0.5],
    argue: [0.3, 0.3],
    laugh: [-0.2, -0.2],
    hug: [0.15, 0.15],
    play: [-0.3, -0.3]
  };
  var CASCADE = [0.82, 0.95, 1.06, 1.18];
  var CUP_H = 0.1;
  var CUP_AT = new THREE12.Vector3(0.045, -0.02, 0.015);
  var BOOK_W = 0.13;
  var BOOK_H = 0.2;
  var BOOK_V = 0.2;
  var PAGE_EVERY = 9;
  var PAGE_TURN = 1.4;
  function pageTurn(t) {
    var f = t % PAGE_EVERY / PAGE_TURN;
    if (f >= 1) return {
      reach: 0,
      leaf: 0
    };
    var reach = Math.sin(Math.PI * Math.min(1, f * 1.15));
    var k = Math.max(0, Math.min(1, (f - 0.3) / 0.45));
    return {
      reach: reach,
      leaf: k * k * (3 - 2 * k)
    };
  }
  var TO_MOUTH = {
    bowl: {
      at: new THREE12.Vector3(0, 0.02, 0),
      offset: new THREE12.Vector3(0, -0.05, 0.07),
      spine: 0.07,
      neck: 0.23
    },
    cup: {
      at: new THREE12.Vector3(0, CUP_H / 2, 0.03),
      offset: new THREE12.Vector3(0, -6e-3, 0.028),
      spine: 0,
      neck: -0.22,
      axis: new THREE12.Vector3(0, -0.35, -1).normalize()
    },
    bread: {
      at: new THREE12.Vector3(0, 0, 0.05),
      offset: new THREE12.Vector3(0, -0.01, 0.04),
      spine: 0.07,
      neck: 0.23
    }
  };
  var CARRY_GRIP = {
    bowl: 0.5,
    bread: 0.6,
    book: 0.35,
    pot: 0.55,
    lute: 0.4,
    rod: 1,
    lance: 0.9,
    cup: 0.8
  };
  function handLayer(p, activity, carrying, t, seed) {
    var h = HAND_FOR[activity];
    if (h) {
      var talky = activity === "talk" || activity === "joke" || activity === "flirt" ? 0.18 * Math.sin(t * 3.1 + seed) : 0;
      p.gripL = h[0] + talky;
      p.gripR = h[1] - talky;
      var tw = TWIST_FOR[activity];
      if (tw) {
        p.twistL = tw[0] + 0.12 * Math.sin(t * 1.3 + seed);
        p.twistR = tw[1] - talky * 1.4 + 0.1 * Math.sin(t * 1.7 + seed * 2);
      }
    } else {
      p.gripL += 0.04 * Math.sin(t * 0.7 + seed);
      p.gripR += 0.04 * Math.sin(t * 0.6 + seed * 1.7);
    }
    if (carrying) {
      p.gripR = CARRY_GRIP[carrying];
      p.wristR = carrying === "pot" ? -0.15 : 0.1;
      if (carrying === "bowl") p.twistR = -Math.PI / 2;
    }
  }
  var THIGH = HIP_Y - KNEE_Y;
  function plantFeet(p) {
    var drop = Math.abs(STAND_HIP - p.pelvisY);
    p.pelvisY = STAND_HIP - drop;
    if (drop < 1e-4) return;
    var a = Math.acos(Math.max(-1, 1 - drop / (2 * THIGH)));
    p.hipL -= a;
    p.hipR -= a;
    p.kneeL += 2 * a;
    p.kneeR += 2 * a;
  }
  function rideLayer(p, moving, t) {
    var sway = moving ? Math.sin(t * 9) * 0.03 : 0;
    Object.assign(p, {
      pelvisY: 0.52,
      spine: -0.03 + sway,
      hipL: -0.95,
      kneeL: 1.2,
      hipR: -0.95,
      kneeR: 1.2,
      hipLz: 0.42,
      hipRz: 0.42,
      shLx: -0.22,
      shLz: 0.02,
      elL: -0.95,
      shRx: -0.22,
      shRz: 0.02,
      elR: -0.95
    });
  }
  function mountLayer(p, m) {
    var k = function k(a, b) {
      return Math.max(0, Math.min(1, (m - a) / (b - a)));
    };
    var reach = k(0, 0.3),
      spring = k(0.3, 0.7),
      settle = k(0.7, 1);
    Object.assign(p, {
      shLx: -1.5 * reach,
      elL: -0.5 * reach,
      shRx: -1.3 * reach,
      elR: -0.7 * reach,
      hipL: -1.25 * reach,
      kneeL: 1.5 * reach,
      pelvisY: p.pelvisY - 0.05 * reach,
      spine: 0.15 * reach
    });
    if (spring > 0) {
      p.hipR = -0.5 * spring;
      p.hipRz = 1.1 * Math.sin(Math.PI * Math.min(1, spring * 1.2));
      p.kneeR = 0.3 * spring;
      p.spine = 0.15 + 0.25 * spring;
      p.kneeL = 1.5 - 0.6 * spring;
    }
    if (settle > 0) {
      var ride = basePose();
      rideLayer(ride, false, 0);
      for (var _i126 = 0, _JOINTS = JOINTS; _i126 < _JOINTS.length; _i126++) {
        var j = _JOINTS[_i126];
        p[j] = p[j] + (ride[j] - p[j]) * settle;
      }
    }
  }
  function postureLayer(p, posture) {
    switch (posture) {
      case "sit":
        Object.assign(p, {
          pelvisY: 0.52,
          hipL: -1.5,
          kneeL: 1.5,
          hipR: -1.5,
          kneeR: 1.5,
          spine: -0.04
        });
        break;
      case "kneel":
        Object.assign(p, {
          pelvisY: 0.5,
          hipL: -0.06,
          kneeL: 1.55,
          hipR: -0.06,
          kneeR: 1.55,
          hipLz: 0.07,
          hipRz: 0.07,
          spine: 0.3
        });
        break;
      case "squat":
        Object.assign(p, {
          pelvisY: 0.36,
          hipL: -1.85,
          kneeL: 2.2,
          hipR: -1.85,
          kneeR: 2.2,
          spine: 0.25
        });
        break;
      case "bathe":
        Object.assign(p, {
          pelvisY: 0.32,
          hipL: -1.35,
          kneeL: 0.7,
          hipR: -1.35,
          kneeR: 0.7,
          spine: -0.15
        });
        break;
      case "lie":
        Object.assign(p, {
          lie: 1,
          neck: LIE_NECK,
          shLz: 0.12,
          shRz: 0.12,
          hipL: -0.05,
          hipR: -0.05,
          kneeL: 0.1,
          kneeR: 0.1
        });
        break;
      default:
        break;
    }
  }
  function hash01(n, k) {
    var v = Math.sin(n * 12.9898 + k * 78.233) * 43758.5453;
    return v - Math.floor(v);
  }
  function wander(t) {
    var k = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    return Math.sin(t * 0.37 + k) * 0.5 + Math.sin(t * 0.71 + k * 2.3) * 0.3 + Math.sin(t * 1.33 + k * 4.1) * 0.2;
  }
  var ease = function ease(x) {
    return x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  };
  function eatCycle(t) {
    var P = 4.4;
    var k = Math.floor(t / P),
      u = t / P - k;
    var r = hash01(k, 1),
      skip = hash01(k, 2) < 0.16;
    var a = 0.42 + 0.22 * r;
    var at = function at(x0, x1) {
      return ease((u - x0 * a) / ((x1 - x0) * a));
    };
    var look = skip ? Math.sin(Math.PI * Math.min(1, u / 0.8)) * (hash01(k, 3) < 0.5 ? -1 : 1) : 0;
    if (skip) return {
      reach: 0,
      lift: 0,
      chew: Math.max(0, 1 - u * 3) * 0.6,
      look: look
    };
    var reach = at(0, 0.14) * (1 - at(0.16, 0.34));
    var lift = at(0.18, 0.46) * (1 - at(0.62, 0.95));
    var chew = u > 0.46 * a ? Math.max(0, 1 - (u - 0.46 * a) / (1.05 - 0.46 * a)) : 0;
    return {
      reach: reach,
      lift: lift,
      chew: chew,
      look: 0
    };
  }
  function drinkCycle(t) {
    var P = 6.2;
    var k = Math.floor(t / P),
      u = t / P - k;
    if (hash01(k, 5) < 0.18) return {
      lift: 0,
      tilt: 0,
      swallow: 0
    };
    var long = hash01(k, 6) < 0.3 ? 1.5 : 1;
    var at = function at(x0, x1) {
      return ease((u - x0) / (x1 - x0));
    };
    var up = 0.14,
      hold = 0.14 + 0.2 * long;
    var lift = at(0.02, up) * (1 - at(hold + 0.04, hold + 0.18));
    var tilt = at(up, up + 0.06) * (1 - at(hold, hold + 0.06));
    var swallow = tilt > 0.5 ? Math.max(0, Math.sin(u * P * 5.5)) : 0;
    return {
      lift: lift,
      tilt: tilt,
      swallow: swallow
    };
  }
  function lifeLayer(p, t, standing) {
    var breath = Math.sin(t * 1.5);
    p.spine += breath * 8e-3;
    p.shLz += breath * 0.01;
    p.shRz += breath * 0.01;
    p.neck += wander(t, 1) * 0.03;
    p.neckTurn += wander(t * 0.8, 2) * 0.07;
    if (standing) {
      p.spineTwist += wander(t * 0.5, 3) * 0.035;
      var shift = wander(t * 0.35, 4) * 0.06;
      p.hipLz += shift;
      p.hipRz -= shift;
    }
  }
  function activityLayer(p, activity, t, posture) {
    var s = Math.sin;
    switch (activity) {
      case "idle":
        p.neckTurn += s(t * 0.35) * 0.3 * s(t * 0.13);
        break;
      case "eat":
        {
          var c = eatCycle(t);
          Object.assign(p, {
            shLx: -0.52 + 0.04 * c.reach,
            elL: -1.3,
            shLz: -0.06,
            shRx: -0.5 - 0.62 * c.lift + 0.14 * c.reach,
            elR: -1.15 - 0.95 * c.lift + 0.25 * c.reach,
            shRz: -0.06 - 0.12 * c.lift
          });
          p.spine += 0.05 + 0.05 * c.reach + 0.02 * c.lift;
          p.neck += 0.16 + 0.12 * c.reach + 0.07 * c.lift;
          p.neckTurn += c.look * 0.35;
          if (posture === "stand") Object.assign(p, {
            shLx: -0.06,
            elL: -0.32,
            shLz: 0.1
          });
          break;
        }
      case "drink":
        {
          var _c1 = drinkCycle(t);
          Object.assign(p, {
            shLx: -0.3,
            elL: -0.95,
            shLz: -0.04,
            shRx: -0.42,
            elR: -1.35,
            shRz: -0.04
          });
          if (posture === "stand") Object.assign(p, {
            shLx: -0.06,
            elL: -0.32,
            shLz: 0.1,
            shRx: -0.22,
            elR: -1.5
          });
          p.neck += 0.08 - 0.3 * _c1.tilt;
          p.spine += 0.02 - 0.03 * _c1.tilt;
          break;
        }
      case "read":
        Object.assign(p, {
          shLx: -0.75,
          elL: -1.15,
          shLz: -0.22,
          shRx: -0.75,
          elR: -1.15,
          shRz: -0.22
        });
        p.neck += 0.38;
        p.neckTurn += s(t * 0.25) * 0.08;
        break;
      case "talk":
        {
          var ph = speechPhrase(t, 0);
          p.neck += ph.stress * 0.12;
          p.shRx = -0.35 - 0.3 * Math.max(0, s(t * 2.7)) * (0.4 + 0.6 * ph.on);
          p.elR = -0.9 - 0.35 * s(t * 2.1);
          p.shLx = -0.1 - 0.15 * Math.max(0, s(t * 1.7 + 2));
          p.elL = -0.5;
          p.neck += s(t * 2.3) * 0.04;
          p.spine += s(t * 1.1) * 0.03;
          break;
        }
      case "joke":
        Object.assign(p, {
          shLx: -0.6 + 0.45 * s(t * 4.5),
          shLz: 0.45,
          elL: -1.1,
          shRx: -0.6 - 0.45 * s(t * 4.5),
          shRz: 0.45,
          elR: -1.1
        });
        p.spine += s(t * 3) * 0.08;
        break;
      case "laugh":
        Object.assign(p, {
          shLx: -0.35,
          elL: -1.45,
          shLz: -0.1,
          shRx: -0.35,
          elR: -1.45,
          shRz: -0.1
        });
        p.spine += -0.14 + s(t * 11) * 0.06;
        p.neck += -0.25;
        break;
      case "cook":
        {
          var busy = ease(0.5 + wander(t * 0.6, 5) * 1.4);
          var st = t * 3.5 + wander(t, 6) * 0.8;
          Object.assign(p, {
            shRx: -0.85 + 0.12 * s(st) * busy,
            shRz: 0.1 + 0.15 * Math.cos(st) * busy,
            elR: -0.7 - 0.1 * (1 - busy),
            shLx: -0.35 - 0.2 * (1 - busy),
            elL: -0.7 - 0.4 * (1 - busy)
          });
          p.neck += 0.12 + 0.12 * (1 - busy);
          p.spine += 0.04;
        }
        p.spine += 0.15;
        p.neck += 0.3;
        break;
      case "wash":
        {
          var scrub = 0.6 + 0.4 * ease(0.5 + wander(t * 0.7, 7));
          Object.assign(p, {
            shLx: -1.25,
            elL: -2.1,
            shLz: -0.28 + 0.08 * scrub * s(t * 7),
            shRx: -1.25,
            elR: -2.1,
            shRz: -0.28 + 0.08 * scrub * s(t * 7 + 1 + wander(t, 8))
          });
        }
        p.spine += 0.28;
        p.neck += 0.35;
        break;
      case "warm":
        Object.assign(p, {
          shLx: -1,
          elL: -0.35,
          shLz: -0.12 + 0.04 * s(t * 5),
          shRx: -1,
          elR: -0.35,
          shRz: -0.12 + 0.04 * s(t * 5 + 2)
        });
        p.spine += 0.06;
        break;
      case "sleep":
        p.spine += s(t * 1.2) * 0.02;
        p.neck += -0.08;
        p.neckTurn += 0.25;
        break;
      case "garden":
        {
          var rest = ease((wander(t * 0.3, 9) - 0.55) * 5);
          var _st2 = t * 3 + wander(t, 10) * 1.2;
          var k = 1 - rest;
          Object.assign(p, {
            shLx: -0.95 * k - 0.2 * rest + 0.3 * s(_st2) * k,
            elL: -0.4 - 0.5 * rest,
            shRx: -0.95 * k - 0.2 * rest + 0.3 * s(_st2 + 1.6) * k,
            elR: -0.4 - 0.5 * rest
          });
          p.spine += 0.06 * k * (1 + s(_st2));
          p.neck += 0.15 * k;
        }
        p.neck += 0.45;
        break;
      case "hug":
        Object.assign(p, {
          shLx: -1.35,
          shLz: 0.3,
          elL: -1,
          shRx: -1.35,
          shRz: 0.3,
          elR: -1
        });
        p.neck += 0.1;
        p.neckTurn += 0.35;
        break;
      case "think":
        {
          var move = s(t * 0.9) > 0.85;
          Object.assign(p, {
            shRx: -0.95,
            elR: -2.25,
            shRz: -0.2,
            shLx: move ? -1.1 : -0.55,
            elL: move ? -0.5 : -1.2
          });
          p.neck += 0.32;
          break;
        }
      case "reach":
        Object.assign(p, {
          shRx: -1.05 + 0.15 * s(t * 3 + wander(t, 11)),
          elR: -0.35 - 0.15 * ease(0.5 + wander(t * 0.5, 12)),
          shLx: -0.25 + 0.1 * wander(t * 0.4, 13),
          elL: -0.4
        });
        p.neckTurn += wander(t * 0.6, 14) * 0.12;
        p.spine += 0.22;
        p.neck += 0.2;
        break;
      case "fish":
        {
          var cycle = t % 14 / 14;
          var cast = cycle < 0.08 ? Math.sin(cycle / 0.08 * Math.PI) : 0;
          Object.assign(p, {
            shRx: -0.85 - cast * 1.2 + 0.04 * s(t * 0.8),
            elR: -0.55 + cast * 0.3,
            shRz: 0.05,
            shLx: -0.75 - cast * 0.6,
            elL: -1.05,
            shLz: 0.25
          });
          p.neck += 0.18;
          p.spine += 0.04;
          break;
        }
      case "watch":
        p.neckTurn += s(t * 0.4) * 0.55;
        p.neck += -0.05;
        if (posture === "sit") Object.assign(p, {
          shLx: -0.45,
          elL: -0.9,
          shRx: -0.45,
          elR: -0.9
        });
        break;
      case "bathe":
        Object.assign(p, {
          shLz: 0.55,
          shLx: -0.35,
          elL: -1.1,
          shRz: 0.55,
          shRx: -0.35,
          elR: -1.1
        });
        p.neck += -0.12;
        break;
      case "relax":
        Object.assign(p, {
          shLx: -2.7,
          elL: -1.9,
          shLz: 0.3,
          shRx: -2.7,
          elR: -1.9,
          shRz: 0.3
        });
        break;
      case "dress":
        {
          var up = 0.5 + 0.5 * s(t * 2.2);
          Object.assign(p, {
            shLx: -0.6 - 2.1 * up,
            elL: -0.4 - 1.2 * up,
            shRx: -0.6 - 2.1 * up,
            elR: -0.4 - 1.2 * up,
            shLz: 0.25,
            shRz: 0.25
          });
          p.spine += s(t * 4.4) * 0.05;
          p.neck += 0.1 * up;
          break;
        }
      case "flirt":
        Object.assign(p, {
          shRx: -2.3 + 0.15 * s(t * 2),
          elR: -2,
          shRz: 0.15,
          shLx: -0.2,
          elL: -0.4
        });
        p.spine += 0.1 + s(t * 1.3) * 0.04;
        p.neckTurn += s(t * 1.1) * 0.15;
        p.neck += -0.05;
        break;
      case "kiss":
        Object.assign(p, {
          shLx: -1.2,
          shLz: 0.15,
          elL: -1.3,
          shRx: -1.2,
          shRz: 0.15,
          elR: -1.3
        });
        p.spine += 0.18;
        p.neck += 0.05;
        p.neckTurn += 0.25;
        break;
      case "argue":
        Object.assign(p, {
          shRx: -1.1 - 0.35 * Math.max(0, s(t * 5)),
          elR: -0.3,
          shRz: -0.05,
          shLx: -0.2,
          shLz: 0.55,
          elL: -1.9
        });
        p.spine += 0.12 + s(t * 5) * 0.04;
        p.neck += -0.08 + s(t * 5) * 0.05;
        break;
      case "sulk":
        Object.assign(p, {
          shLx: -0.55,
          elL: -1.5,
          shLz: -0.25,
          shRx: -0.55,
          elR: -1.5,
          shRz: -0.25
        });
        p.neck += 0.35;
        p.spine += 0.1;
        break;
      case "play":
        Object.assign(p, {
          shLx: -0.95,
          shLy: 0.1,
          shLz: -0.28,
          elL: -1.45,
          shRx: -0.38 + 0.06 * s(t * 8),
          shRy: 0,
          shRz: -0.22,
          elR: -1.35
        });
        p.neck += 0.15;
        p.neckTurn += s(t * 0.8) * 0.2;
        p.spine += s(t * 2) * 0.03;
        break;
      case "tend":
        Object.assign(p, {
          shLx: -0.95,
          elL: -0.55,
          shLz: -0.1 + 0.06 * s(t * 1.8),
          shRx: -0.95,
          elR: -0.55,
          shRz: -0.1 - 0.06 * s(t * 1.8)
        });
        p.spine += 0.38 + s(t * 1.8) * 0.03;
        p.neck += 0.35;
        break;
      case "dance":
        {
          var beat = s(t * 4.4);
          p.pelvisY = STAND_HIP - 0.045 * Math.abs(beat);
          Object.assign(p, {
            shLx: -1.9 + 0.45 * beat,
            shLz: 0.5,
            elL: -0.7,
            shRx: -1.9 - 0.45 * beat,
            shRz: 0.5,
            elR: -0.7
          });
          p.spineTwist += s(t * 2.2) * 0.28;
          p.neckTurn += s(t * 2.2) * 0.22;
          p.hipL = 0.3 * Math.max(0, s(t * 2.2));
          p.hipR = 0.3 * Math.max(0, -s(t * 2.2));
          break;
        }
      case "confused":
        Object.assign(p, {
          shLz: 0.45,
          shLx: -0.35,
          elL: -1.2,
          shRz: 0.45,
          shRx: -0.35,
          elR: -1.2
        });
        p.neckTurn += s(t * 1.5) * 0.35;
        break;
    }
  }
  function walkLayer(p, phase, running, carrying) {
    var limp = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : false;
    if (limp) phase += 0.45 * Math.sin(phase);
    var amp = running ? 0.75 : 0.48;
    var s = Math.sin(phase);
    p.hipL = -amp * s;
    p.hipR = amp * s;
    p.kneeL = 0.12 + (running ? 1.1 : 0.7) * Math.max(0, Math.sin(phase + 1.9));
    p.kneeR = 0.12 + (running ? 1.1 : 0.7) * Math.max(0, Math.sin(phase + 1.9 + Math.PI));
    p.pelvisY = STAND_HIP - (running ? 0.05 : 0.035) + (running ? 0.055 : 0.035) * Math.abs(Math.cos(phase));
    p.spine = (running ? 0.18 : 0.03) + Math.cos(phase * 2) * (running ? 0.025 : 0.012);
    p.spineTwist = -s * (running ? 0.12 : 0.075);
    var push = running ? 0.55 : 0.38;
    p.ankleL = push * Math.max(0, Math.sin(phase + 1.9 + 0.55)) - 0.14 * Math.max(0, s);
    p.ankleR = push * Math.max(0, Math.sin(phase + 1.9 + 0.55 + Math.PI)) - 0.14 * Math.max(0, -s);
    p.neckTurn = s * (running ? 0.045 : 0.025);
    if (limp) {
      p.hipR = p.hipR < 0 ? p.hipR * 0.45 : p.hipR * 0.8;
      p.kneeR = 0.08 + 0.18 * Math.max(0, Math.sin(phase + 1.9 + Math.PI));
      p.hipRz = 0.1 * Math.max(0, -Math.sin(phase));
      p.pelvisY -= 0.03 * Math.max(0, Math.sin(phase));
      p.spine += 0.09 + 0.05 * Math.max(0, Math.sin(phase));
      p.spineTwist *= 1.6;
    }
    if (carrying) {
      Object.assign(p, {
        shLx: -0.5,
        elL: -1.15,
        shLz: -0.08,
        shRx: -0.5,
        elR: -1.15,
        shRz: -0.08
      });
    } else {
      p.shLx = amp * 0.95 * s;
      p.shRx = -amp * 0.95 * s;
      p.shLz = 0.09 - s * 0.04;
      p.shRz = 0.09 + s * 0.04;
      var bend = running ? 1.25 : 0.22;
      p.elL = -(bend + (running ? 0.2 : 0.38) * Math.max(0, -s));
      p.elR = -(bend + (running ? 0.2 : 0.38) * Math.max(0, s));
    }
  }
  function traitLayer(p, traits, t) {
    var has = function has(id) {
      return traits.includes(id);
    };
    var s = Math.sin;
    if (has("hotheaded")) {
      Object.assign(p, {
        shLz: 0.42,
        shRz: 0.42,
        elL: -1.65,
        elR: -1.65
      });
      p.spine -= 0.045;
      p.neckTurn += s(t * 1.7) * 0.12;
    } else if (has("lazy")) {
      p.spine += 0.11;
      p.neck += 0.12;
      p.shLz -= 0.08;
      p.shRz += 0.03;
      p.pelvisY -= 0.025;
    } else if (has("gloomy")) {
      p.spine += 0.08;
      p.neck += 0.22;
      p.shLz -= 0.05;
      p.shRz -= 0.05;
    } else if (has("hardworking")) {
      Object.assign(p, {
        shLx: -0.05,
        shLz: 0.13,
        elL: -0.42,
        shRx: -0.05,
        elR: -0.3
      });
      p.spine -= 0.025;
    } else if (has("bookish") || has("solitary")) {
      Object.assign(p, {
        shLx: -0.32,
        elL: -1.15,
        shLz: -0.08,
        shRx: -0.18,
        elR: -0.65
      });
      p.neck += 0.09;
      p.neckTurn += s(t * 0.23) * 0.16;
    } else if (has("social") || has("family")) {
      p.shLz += 0.13;
      p.shRz += 0.13;
      p.shRx -= Math.max(0, s(t * 0.8)) * 0.18;
      p.elR -= 0.25;
    } else if (has("romantic")) {
      p.shRx = -0.28;
      p.elR = -1.05;
      p.spine += s(t * 0.65) * 0.025;
      p.neckTurn += s(t * 0.5) * 0.12;
    }
    if (has("cheerful") || has("mischievous")) {
      p.pelvisY += Math.max(0, s(t * (has("mischievous") ? 3.4 : 2.1))) * 0.012;
      p.neckTurn += s(t * 0.9) * 0.09;
      p.spineTwist += s(t * 0.7) * 0.035;
    }
  }
  var HABITS = ["neck", "stretch", "shoulders", "scratch", "glance", "rubHands", "brushDown", "hips"];
  var HABIT_SLOT = 11;
  var HABIT_LEN = 3.2;
  function idleHabit(t) {
    var seated = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    var n = Math.floor(t / HABIT_SLOT);
    var r = function r(j) {
      var v = Math.sin(n * 78.233 + j * 12.9898) * 43758.5453;
      return v - Math.floor(v);
    };
    if (r(1) < 0.3) return null;
    var pool = seated ? ["neck", "stretch", "shoulders", "scratch", "glance", "rubHands"] : HABITS;
    var habit = pool[Math.floor(r(2) * pool.length)];
    var start = r(3) * (HABIT_SLOT - HABIT_LEN);
    var u = (t - n * HABIT_SLOT - start) / HABIT_LEN;
    if (u < 0 || u >= 1) return null;
    var k = Math.min(1, u / 0.22, (1 - u) / 0.22);
    return {
      habit: habit,
      k: k * k * (3 - 2 * k),
      u: u
    };
  }
  function habitLayer(p, t, seated) {
    var h = idleHabit(t, seated);
    if (!h) return;
    var k = h.k,
      u = h.u;
    var set = function set(o) {
      for (var _i127 = 0, _Object$entries = Object.entries(o); _i127 < _Object$entries.length; _i127++) {
        var _Object$entries$_i = _slicedToArray(_Object$entries[_i127], 2),
          j = _Object$entries$_i[0],
          v = _Object$entries$_i[1];
        p[j] += (v - p[j]) * k;
      }
    };
    var s = Math.sin;
    switch (h.habit) {
      case "neck":
        set({
          shRx: -2.67,
          shRy: 0.8,
          shRz: -0.15,
          elR: -2.2,
          wristR: 0.3,
          gripR: 0.25
        });
        p.neck += 0.22 * k;
        p.neckTurn += s(u * 18) * 0.05 * k;
        break;
      case "stretch":
        {
          var up = Math.sin(Math.PI * Math.min(1, u * 1.25));
          set({
            shLx: -2.7 * up,
            shRx: -2.7 * up,
            shLz: 0.25,
            shRz: 0.25,
            elL: -0.5 * up,
            elR: -0.5 * up,
            gripL: -0.4,
            gripR: -0.4
          });
          p.spine -= 0.12 * up * k;
          p.neck -= 0.25 * up * k;
          break;
        }
      case "shoulders":
        p.shLz += s(u * Math.PI * 4) * 0.12 * k;
        p.shRz += s(u * Math.PI * 4 + 1.5) * 0.12 * k;
        p.neckTurn += s(u * Math.PI * 2) * 0.3 * k;
        p.neck -= 0.08 * k;
        break;
      case "scratch":
        set({
          shLx: -2.15,
          shLy: -0.4,
          shLz: 0.05,
          elL: -2,
          wristL: 0.35,
          gripL: 0.55
        });
        p.neckTurn -= 0.18 * k;
        p.shLz += s(u * 30) * 0.03 * k;
        break;
      case "glance":
        p.neckTurn += 1 * k;
        p.spineTwist += 0.28 * k;
        break;
      case "rubHands":
        set({
          shLx: -0.55,
          shRx: -0.55,
          shLy: -0.55,
          shRy: 0.55,
          shLz: -0.05,
          shRz: -0.05,
          elL: -1.35,
          elR: -1.35,
          twistL: -0.8,
          twistR: -0.8,
          gripL: 0.15,
          gripR: 0.15
        });
        p.elL += s(u * 40) * 0.08 * k;
        p.elR -= s(u * 40) * 0.08 * k;
        break;
      case "brushDown":
        set({
          shLx: -0.45 + s(u * 22) * 0.25,
          shRx: -0.45 - s(u * 22) * 0.25,
          elL: -0.9,
          elR: -0.9,
          shLy: -0.3,
          shRy: 0.3,
          gripL: -0.2,
          gripR: -0.2,
          twistL: 0.6,
          twistR: 0.6
        });
        p.neck += 0.35 * k;
        p.spine += 0.06 * k;
        break;
      case "hips":
        set({
          shLx: 0.75,
          shRx: 0.75,
          shLy: -0.12,
          shRy: 0.12,
          shLz: 0.2,
          shRz: 0.2,
          elL: -1.4,
          elR: -1.4,
          twistL: 1.2,
          twistR: 1.2,
          gripL: 0.35,
          gripR: 0.35
        });
        p.hipLz += 0.06 * k;
        p.hipRz -= 0.06 * k;
        break;
    }
  }
  function emotionLayer(p, emotion, intensity, t) {
    var k = Math.min(1, intensity / 2);
    var s = Math.sin;
    switch (emotion) {
      case "happy":
      case "confident":
        p.spine -= 0.03 * k;
        p.neck -= 0.08 * k;
        p.pelvisY += Math.abs(s(t * 2.2)) * 0.012 * k;
        break;
      case "playful":
        p.pelvisY += Math.abs(s(t * 4)) * 0.02 * k;
        p.neckTurn += s(t * 2) * 0.2 * k;
        break;
      case "romantic":
        p.neckTurn += s(t * 0.8) * 0.25 * k;
        p.spine += s(t * 1.2) * 0.03;
        break;
      case "sad":
        p.neck += 0.4 * k;
        p.spine += 0.14 * k;
        p.shLz -= 0.05 * k;
        p.shRz -= 0.05 * k;
        break;
      case "angry":
        Object.assign(p, {
          shLx: -0.35 * k,
          shLy: -1.05 * k,
          shLz: 0.18 * k,
          elL: -1.75 * k,
          shRx: -0.35 * k,
          shRy: 1.05 * k,
          shRz: 0.18 * k,
          elR: -1.75 * k
        });
        p.neck -= 0.05 * k;
        break;
      case "embarrassed":
        Object.assign(p, {
          shRx: -2.5 * k,
          elR: -2.3 * k,
          shRz: 0.05
        });
        p.neck += 0.3 * k;
        break;
      case "tense":
      case "afraid":
        p.neckTurn += s(t * 3.1) * 0.25 * k;
        p.shLz -= 0.1 * k;
        p.shRz -= 0.1 * k;
        break;
      case "bored":
        p.neck += 0.15 * k;
        p.spine += 0.06 * k;
        p.neckTurn += s(t * 0.2) * 0.4 * k;
        break;
      default:
        break;
    }
  }
  function cloakClearance(p) {
    var PIVOT_Y = SPINE_Y + 0.5 - PELVIS_Y,
      THIGH2 = PELVIS_Y - KNEE_Y,
      SHIN = KNEE_Y - ANKLE_Y;
    var capeBack = function capeBack(yRel) {
      var y = yRel + PELVIS_Y;
      return 0.16 + 0.11 * Math.min(1, Math.max(0, (1.44 - y) / (1.44 - 0.38))) + 0.01;
    };
    var need = 0;
    var clear = function clear(yRel, back, margin) {
      var side = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
      var y = yRel + PELVIS_Y;
      if (y < 0.33 || y > 1.3) return;
      var lever = PIVOT_Y - yRel;
      var s = (back + margin - capeBack(yRel) * (1 - 0.35 * side)) / lever;
      if (s > 0) need = Math.max(need, Math.asin(Math.min(1, s)));
    };
    for (var _i128 = 0, _arr54 = [[p.hipL, p.kneeL], [p.hipR, p.kneeR]]; _i128 < _arr54.length; _i128++) {
      var _arr54$_i = _slicedToArray(_arr54[_i128], 2),
        hip = _arr54$_i[0],
        knee = _arr54$_i[1];
      var kz = THIGH2 * Math.sin(hip),
        ky = -THIGH2 * Math.cos(hip);
      var az = kz + SHIN * Math.sin(hip + knee),
        ay = ky - SHIN * Math.cos(hip + knee);
      clear(ky, kz, 0.07);
      clear((ky + ay) / 2, (kz + az) / 2, 0.06);
      clear(ay, az, 0.055);
      if (hip > 0) {
        clear(-0.2, 0.17 + 0.3 * Math.sin(hip), 0.04, 0.7);
        clear(-0.3, 0.17 + 0.36 * Math.sin(hip), 0.04, 0.7);
        clear(-0.42, 0.17 + 0.48 * Math.sin(hip), 0.03, 0.8);
      }
    }
    for (var _i129 = 0, _arr55 = [p.shLx, p.shRx]; _i129 < _arr55.length; _i129++) {
      var sh = _arr55[_i129];
      if (sh <= 0) continue;
      var ARM2 = SH_Y - WRIST_Y;
      clear(SH_Y - PELVIS_Y - ARM2 * Math.cos(sh), ARM2 * Math.sin(sh) + 0.05, 0.02, 1);
    }
    return need;
  }
  var blobTexture = null;
  function blobShadowTexture() {
    if (blobTexture) return blobTexture;
    var c = document.createElement("canvas");
    c.width = c.height = 64;
    var ctx = c.getContext("2d", {
      willReadFrequently: true
    });
    var g3 = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
    g3.addColorStop(0, "rgba(0,0,0,0.55)");
    g3.addColorStop(0.6, "rgba(0,0,0,0.25)");
    g3.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g3;
    ctx.fillRect(0, 0, 64, 64);
    blobTexture = new THREE12.CanvasTexture(c);
    return blobTexture;
  }
  var pickMaterial = new THREE12.MeshBasicMaterial({
    visible: false
  });
  var pickSphere = new THREE12.SphereGeometry(1, 8, 6);
  var pickCapsule = new THREE12.CapsuleGeometry(1, 1, 2, 8);
  var neutralFace = function neutralFace() {
    return {
      smile: 0.25,
      jaw: 0,
      brow: 0,
      inner: 0,
      asym: 0,
      lid: 1,
      pucker: 0,
      lookX: 0,
      lookY: 0
    };
  };
  function speechPhrase(t, seed) {
    var len = 2.4;
    var n = Math.floor((t + seed * 3.7) / len);
    var r = function r(k) {
      var v = Math.sin(n * 91.7 + seed * 13.1 + k) * 43758.5453;
      return v - Math.floor(v);
    };
    var local = t + seed * 3.7 - n * len;
    var speak = 1.1 + r(1) * 1;
    var on = smoothstepA(0, 0.12, local) * (1 - smoothstepA(speak - 0.15, speak, local));
    var w1 = 0.25 + r(2) * (speak - 0.5);
    var stress = on * Math.exp(-Math.pow((local - w1) / 0.13, 2));
    return {
      on: on,
      stress: stress
    };
  }
  function smoothstepA(a, b, x) {
    var k = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return k * k * (3 - 2 * k);
  }
  function expressionFor(state, t, seed) {
    var _a;
    var e = neutralFace();
    var k = 0.45 + 0.55 * Math.min(1, ((_a = state.emotionIntensity) != null ? _a : 0) / 2);
    switch (state.emotion) {
      case "happy":
      case "confident":
      case "inspired":
        e.smile = 0.75 * k;
        e.brow = 0.25 * k;
        break;
      case "playful":
        e.smile = 0.85 * k;
        e.asym = 0.4 * k;
        e.lid = 0.88;
        break;
      case "romantic":
        e.smile = 0.55 * k;
        e.lid = 0.78;
        e.brow = 0.15;
        break;
      case "sad":
        e.smile = -0.7 * k;
        e.inner = 0.9 * k;
        e.lid = 0.8;
        e.lookY = 0.12;
        break;
      case "angry":
        e.smile = -0.6 * k;
        e.inner = -1 * k;
        e.brow = -0.35 * k;
        e.lid = 0.84;
        break;
      case "embarrassed":
        e.smile = 0.3;
        e.inner = 0.45 * k;
        e.lid = 0.72;
        e.lookY = 0.2;
        e.lookX = 0.25;
        break;
      case "afraid":
      case "tense":
        e.smile = -0.35 * k;
        e.brow = 0.8 * k;
        e.inner = 0.6 * k;
        e.lid = 1.18;
        e.jaw = Math.max(e.jaw, 0.14 * k);
        break;
      case "uncomfortable":
        e.smile = -0.35 * k;
        e.inner = 0.35 * k;
        break;
      case "bored":
        e.smile = -0.1;
        e.lid = 0.66;
        e.brow = -0.1;
        break;
      default:
        break;
    }
    var s = Math.sin;
    var phrase = speechPhrase(t, seed);
    var talk = function talk() {
      return phrase.on * Math.max(0, s(t * 13.1 + seed) * 0.55 + s(t * 8.3 + seed * 2) * 0.45) * 0.62;
    };
    switch (state.activity) {
      case "talk":
      case "flirt":
        e.jaw = talk();
        e.brow += phrase.stress * 0.55;
        e.smile += phrase.on * 0.1;
        if (state.activity === "flirt") {
          e.smile = Math.max(e.smile, 0.6);
          e.lid = 0.85;
          e.lookX = 0.15 * s(t * 0.9);
        }
        break;
      case "argue":
        e.jaw = talk() * 1.2;
        e.inner -= phrase.stress * 0.3;
        e.smile = Math.min(e.smile, -0.5);
        e.inner = -0.9;
        break;
      case "joke":
      case "laugh":
        e.smile = 1;
        e.jaw = 0.45 + Math.abs(s(t * (state.activity === "laugh" ? 11 : 6))) * 0.4;
        e.lid = 0.55;
        e.brow = 0.3;
        break;
      case "eat":
        {
          var c = eatCycle(t + seed);
          e.jaw = Math.max(c.lift > 0.85 ? 0.3 * c.lift : 0, c.chew * Math.max(0, s((t + seed) * 7.4)) * 0.3);
          e.smile = Math.max(e.smile, 0.15);
          break;
        }
      case "drink":
        {
          var _c10 = drinkCycle(t + seed);
          e.jaw = _c10.lift > 0.8 ? 0.12 + _c10.swallow * 0.05 : 0;
          e.pucker = _c10.lift * 0.35;
          e.lid = Math.min(e.lid, 1 - 0.35 * _c10.tilt);
          break;
        }
      case "kiss":
        e.pucker = 1;
        e.smile = 0;
        e.lid = 0.1;
        break;
      case "sleep":
        e.lid = 0;
        e.smile = 0.05;
        e.jaw = 0.04;
        e.inner = 0;
        e.brow = 0;
        break;
      case "think":
        e.inner = -0.35;
        e.lookX = 0.35;
        e.lookY = -0.2;
        e.smile = Math.min(e.smile, 0);
        e.pucker = 0.25;
        break;
      case "confused":
        e.asym = 0.9;
        e.smile = -0.25;
        break;
      case "sulk":
        e.smile = -0.75;
        e.inner = 0.5;
        e.lookY = 0.25;
        break;
      case "read":
        e.lookY = 0.35;
        e.lookX = 0.12 * s(t * 1.7);
        break;
      case "relax":
      case "bathe":
        e.smile = Math.max(e.smile, 0.45);
        e.lid = 0.62;
        break;
      case "dance":
        e.smile = Math.max(e.smile, 0.85);
        break;
      case "tend":
      case "play":
        e.smile = Math.max(e.smile, 0.6);
        e.lookY = state.activity === "tend" ? 0.3 : 0.1;
        break;
      case "watch":
        e.lookX = 0.3 * s(t * 0.4);
        break;
      case "cook":
      case "wash":
      case "garden":
        e.lookY = 0.3;
        break;
      default:
        break;
    }
    return e;
  }
  var PARTS = ["skin", "garment", "shoes", "feet", "bare", "hat", "hair", "eye", "metal"];
  var bodyCache = new Map();
  var CACHE_LIMIT = 48;
  function acquireBody(L, stage) {
    var key = "".concat(stage, "|").concat(JSON.stringify(L));
    var b = bodyCache.get(key);
    if (b) {
      bodyCache.delete(key);
      bodyCache.set(key, b);
      b.refs++;
      return b;
    }
    var grown = stage === "adult" || stage === "elder";
    var _buildBodyBuckets = buildBodyBuckets(L, stage),
      B = _buildBodyBuckets.B,
      m = _buildBodyBuckets.m,
      head = _buildBodyBuckets.head,
      C = _buildBodyBuckets.C;
    var geos = {};
    var _iterator22 = _createForOfIteratorHelper(PARTS),
      _step22;
    try {
      for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
        var name = _step22.value;
        if (B[name].vertexCount > 0) geos[name] = B[name].toGeometry(name === "garment" || name === "shoes" || name === "hat", name === "skin" || name === "feet" || name === "bare");
      }
    } catch (err) {
      _iterator22.e(err);
    } finally {
      _iterator22.f();
    }
    var lum = C.hair.r * 0.3 + C.hair.g * 0.55 + C.hair.b * 0.15;
    var skin = {
      age: stage === "elder" ? 1 : grown ? 0.3 : 0,
      stubble: stubbleFor(L.beardStyle, lum, L.sex, grown),
      freckles: L.freckles,
      scar: L.scar
    };
    b = {
      key: key,
      geos: geos,
      m: m,
      face: head.f,
      skin: skin,
      refs: 1
    };
    bodyCache.set(key, b);
    if (bodyCache.size > CACHE_LIMIT) {
      var _iterator23 = _createForOfIteratorHelper(bodyCache),
        _step23;
      try {
        for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
          var _step23$value = _slicedToArray(_step23.value, 2),
            k = _step23$value[0],
            e = _step23$value[1];
          if (bodyCache.size <= CACHE_LIMIT) break;
          if (e.refs > 0 || e.pinned) continue;
          for (var _i130 = 0, _Object$values = Object.values(e.geos); _i130 < _Object$values.length; _i130++) {
            var g3 = _Object$values[_i130];
            g3 == null ? void 0 : g3.dispose();
          }
          bodyCache.delete(k);
        }
      } catch (err) {
        _iterator23.e(err);
      } finally {
        _iterator23.f();
      }
    }
    return b;
  }
  function buildBodyBuckets(L, stage) {
    var m = measure(L, stage);
    var head = new Head(L, stage);
    var C = palette(L);
    var B = {
      garment: new Bucket(),
      shoes: new Bucket(),
      feet: new Bucket(),
      bare: new Bucket(),
      hat: new Bucket(),
      skin: new Bucket(),
      hair: new Bucket(),
      eye: new Bucket(),
      metal: new Bucket()
    };
    buildHead(B, head, C, L, stage);
    buildHands(B, m, C);
    buildBareFeet(B, m, C);
    var noble = L.outfit === "surcoat" || L.outfit === "gown" || L.headwear === "crown" || L.headwear === "circlet";
    var fine = noble || L.outfit === "doublet" || L.outfit === "cotehardie";
    var dress = {
      B: B,
      m: m,
      C: C,
      look: L,
      head: head,
      crown: hairCrown(L.hairStyle),
      noble: noble,
      fine: fine
    };
    buildOutfit(dress);
    buildBareBody(dress);
    var under = new FrontProbe([B.garment, B.skin, B.bare], HEAD_Y - 0.09);
    buildHair(B, head, C, L, hairCoverFor(L.headwear), m, under);
    buildBeard(B, head, C, L.beardStyle);
    buildHeadwear(__spreadProps(__spreadValues({}, dress), {
      B: __spreadProps(__spreadValues({}, B), {
        garment: B.hat
      })
    }));
    return {
      B: B,
      m: m,
      head: head,
      C: C
    };
  }
  function releaseBody(key) {
    var b = bodyCache.get(key);
    if (b) b.refs = Math.max(0, b.refs - 1);
  }
  var skipFull = false;
  function setSkipFull(v) {
    skipFull = v;
  }
  function fullLookFor(look, stage) {
    var full = _normalizeAppearance(look);
    var grown = stage === "adult" || stage === "elder";
    return __spreadProps(__spreadValues({}, full), {
      hair: stage === "elder" ? greyed(full.hair, 0.8) : full.hair,
      beardStyle: grown ? full.beardStyle : "none"
    });
  }
  function _bodyKeyFor(look, stage) {
    return "".concat(stage, "|").concat(JSON.stringify(fullLookFor(look, stage)));
  }
  function _hasBody(look, stage) {
    var full = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    var b = bodyCache.get(_bodyKeyFor(look, stage));
    return !!b && (!full || Object.keys(b.geos).length > 0);
  }
  function _unpinBody(look, stage) {
    var fullOnly = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    var b = bodyCache.get(_bodyKeyFor(look, stage));
    if (!b) return;
    if (fullOnly) {
      if (b.refs > 0) return;
      for (var _i131 = 0, _Object$values2 = Object.values(b.geos); _i131 < _Object$values2.length; _i131++) {
        var g3 = _Object$values2[_i131];
        g3 == null ? void 0 : g3.dispose();
      }
      b.geos = {};
      return;
    }
    b.pinned = false;
  }
  var LITE_CELL = {
    skin: 0.02,
    garment: 0.028,
    shoes: 0.022,
    feet: 0,
    bare: 0,
    hat: 0.022,
    hair: 0.022,
    eye: 7e-3,
    metal: 0.014
  };
  var FAR_CELL = {
    skin: 0.046,
    garment: 0.056,
    shoes: 0.05,
    hat: 0.05,
    hair: 0.046,
    metal: 0.04
  };
  var FAR_ATTRS = ["position", "normal", "color", "skinIndex", "skinWeight"];
  function farGeometry(geos) {
    var parts = [];
    for (var _i132 = 0, _Object$keys2 = Object.keys(FAR_CELL); _i132 < _Object$keys2.length; _i132++) {
      var name = _Object$keys2[_i132];
      if (geos[name]) parts.push(clusterGeometry(geos[name], FAR_CELL[name]));
    }
    if (!parts.length) return null;
    var nv = 0,
      ni = 0;
    for (var _i133 = 0, _parts = parts; _i133 < _parts.length; _i133++) {
      var g3 = _parts[_i133];
      nv += g3.getAttribute("position").count;
      ni += g3.getIndex().count;
    }
    var out = new THREE12.BufferGeometry();
    var _iterator24 = _createForOfIteratorHelper(FAR_ATTRS),
      _step24;
    try {
      for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
        var _name7 = _step24.value;
        var a0 = parts[0].getAttribute(_name7);
        var arr = new a0.array.constructor(nv * a0.itemSize);
        var o = 0;
        var _iterator25 = _createForOfIteratorHelper(parts),
          _step25;
        try {
          for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
            var _g3 = _step25.value;
            var a = _g3.getAttribute(_name7);
            arr.set(a.array, o);
            o += a.array.length;
          }
        } catch (err) {
          _iterator25.e(err);
        } finally {
          _iterator25.f();
        }
        out.setAttribute(_name7, new THREE12.BufferAttribute(arr, a0.itemSize));
      }
    } catch (err) {
      _iterator24.e(err);
    } finally {
      _iterator24.f();
    }
    var idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
    var base = 0,
      io = 0;
    for (var _i134 = 0, _parts2 = parts; _i134 < _parts2.length; _i134++) {
      var _g2 = _parts2[_i134];
      var I = _g2.getIndex().array;
      for (var i = 0; i < I.length; i++) idx[io++] = I[i] + base;
      base += _g2.getAttribute("position").count;
    }
    out.setIndex(new THREE12.BufferAttribute(idx, 1));
    return out;
  }
  var farMat = null;
  function farMaterial() {
    if (!farMat) farMat = new THREE12.MeshLambertMaterial({
      vertexColors: true
    });
    return farMat;
  }
  function geoData(g3, transfer) {
    var attrs = {};
    for (var _i135 = 0, _Object$keys3 = Object.keys(g3.attributes); _i135 < _Object$keys3.length; _i135++) {
      var name = _Object$keys3[_i135];
      var a = g3.getAttribute(name);
      attrs[name] = {
        array: a.array,
        size: a.itemSize
      };
      transfer.push(a.array.buffer);
    }
    var index = g3.getIndex().array;
    transfer.push(index.buffer);
    return {
      attrs: attrs,
      index: index
    };
  }
  function _bakeBody(look, stage) {
    var full = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
    var L = fullLookFor(look, stage);
    var b = acquireBody(L, stage);
    var transfer = [];
    var parts = {},
      lite = {};
    var _iterator26 = _createForOfIteratorHelper(PARTS),
      _step26;
    try {
      for (_iterator26.s(); !(_step26 = _iterator26.n()).done;) {
        var name = _step26.value;
        var g3 = b.geos[name];
        if (!g3) continue;
        if (LITE_CELL[name] > 0) lite[name] = geoData(clusterGeometry(g3, LITE_CELL[name]), transfer);
        if (full && name !== "feet" && name !== "bare") parts[name] = geoData(g3, transfer);
      }
    } catch (err) {
      _iterator26.e(err);
    } finally {
      _iterator26.f();
    }
    var fg = farGeometry(b.geos);
    var far = fg ? geoData(fg, transfer) : void 0;
    bodyCache.delete(b.key);
    return {
      data: {
        key: b.key,
        parts: parts,
        lite: lite,
        far: far,
        m: b.m,
        face: b.face,
        skin: b.skin
      },
      transfer: transfer
    };
  }
  function fromData(d) {
    var g3 = new THREE12.BufferGeometry();
    for (var _i136 = 0, _Object$keys4 = Object.keys(d.attrs); _i136 < _Object$keys4.length; _i136++) {
      var name = _Object$keys4[_i136];
      g3.setAttribute(name, new THREE12.BufferAttribute(d.attrs[name].array, d.attrs[name].size));
    }
    g3.setIndex(new THREE12.BufferAttribute(d.index, 1));
    return g3;
  }
  function _primeBody(d) {
    var had = bodyCache.get(d.key);
    if (had) {
      if (!Object.keys(had.geos).length) for (var _i137 = 0, _Object$keys5 = Object.keys(d.parts); _i137 < _Object$keys5.length; _i137++) {
        var name = _Object$keys5[_i137];
        had.geos[name] = fromData(d.parts[name]);
      }
      return;
    }
    var geos = {},
      lite = {};
    for (var _i138 = 0, _Object$keys6 = Object.keys(d.parts); _i138 < _Object$keys6.length; _i138++) {
      var _name8 = _Object$keys6[_i138];
      geos[_name8] = fromData(d.parts[_name8]);
    }
    for (var _i139 = 0, _Object$keys7 = Object.keys(d.lite); _i139 < _Object$keys7.length; _i139++) {
      var _name9 = _Object$keys7[_i139];
      lite[_name9] = fromData(d.lite[_name9]);
    }
    bodyCache.set(d.key, {
      key: d.key,
      geos: geos,
      lite: lite,
      far: d.far ? fromData(d.far) : void 0,
      m: d.m,
      face: d.face,
      skin: d.skin,
      refs: 0,
      pinned: true
    });
  }
  function stubbleFor(beard, lum, sex, grown) {
    if (beard === "stubble") return lum < 0.3 ? 1 : 0.6;
    if (beard === "short" || beard === "full" || beard === "forked") return lum < 0.3 ? 0.85 : 0.5;
    if ((beard === "none" || beard === "moustache") && grown && sex === "male" && lum < 0.3) return lum < 0.12 ? 0.5 : 0.32;
    return 0;
  }
  var _KyndAvatar = function () {
    function _KyndAvatar(look) {
      var _this2 = this;
      var stage = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "adult";
      _classCallCheck(this, _KyndAvatar);
      __publicField(this, "root", new THREE12.Group());
      __publicField(this, "body");
      __publicField(this, "pelvis");
      __publicField(this, "spine");
      __publicField(this, "neck");
      __publicField(this, "head");
      __publicField(this, "shL");
      __publicField(this, "shR");
      __publicField(this, "elL");
      __publicField(this, "elR");
      __publicField(this, "hipL");
      __publicField(this, "hipR");
      __publicField(this, "kneeL");
      __publicField(this, "kneeR");
      __publicField(this, "bones", []);
      __publicField(this, "eyeTurn", 0);
      __publicField(this, "lastBeat", -1);
      __publicField(this, "doubleBlink", false);
      __publicField(this, "rest", []);
      __publicField(this, "handR", new THREE12.Group());
      __publicField(this, "handL", new THREE12.Group());
      __publicField(this, "openBook", new THREE12.Group());
      __publicField(this, "leaf", new THREE12.Group());
      __publicField(this, "bookGrips", new Map());
      __publicField(this, "reading", null);
      __publicField(this, "shadow");
      __publicField(this, "props", new Map());
      __publicField(this, "rodTip", new THREE12.Object3D());
      __publicField(this, "fishLine", null);
      __publicField(this, "pose", basePose());
      __publicField(this, "face", neutralFace());
      __publicField(this, "seed", Math.random() * 100);
      __publicField(this, "handClock", 0);
      __publicField(this, "nextBlink", 1 + Math.random() * 3);
      __publicField(this, "blinkT", -1);
      __publicField(this, "meshes", []);
      __publicField(this, "liteMeshes", []);
      __publicField(this, "lite", false);
      __publicField(this, "farMesh", null);
      __publicField(this, "lod", 0);
      __publicField(this, "bare", false);
      __publicField(this, "bareMat", null);
      __publicField(this, "censor", null);
      __publicField(this, "chestCensor", null);
      __publicField(this, "female", false);
      __publicField(this, "cacheKey", "");
      __publicField(this, "headAnchor", new THREE12.Object3D());
      __publicField(this, "stage");
      __publicField(this, "infant", null);
      __publicField(this, "cornersUp", 0);
      __publicField(this, "lastPosture");
      __publicField(this, "postureEase", 0);
      __publicField(this, "cloakVel", 0);
      __publicField(this, "cloakNeed", 0);
      __publicField(this, "reach", new Map());
      __publicField(this, "driveSol", null);
      var _a;
      this.stage = stage;
      var full = _normalizeAppearance(look);
      this.cornersUp = (full.mouthCorners - 0.5) * 42e-4;
      var grown = stage === "adult" || stage === "elder";
      var L = __spreadProps(__spreadValues({}, full), {
        hair: stage === "elder" ? greyed(full.hair, 0.8) : full.hair,
        beardStyle: grown ? full.beardStyle : "none"
      });
      if (stage === "infant") {
        this.shadow = new THREE12.Mesh();
        this.buildInfant(L);
        return;
      }
      this.shadow = new THREE12.Mesh(new THREE12.PlaneGeometry(0.9, 0.9), new THREE12.MeshBasicMaterial({
        map: blobShadowTexture(),
        transparent: true,
        depthWrite: false,
        opacity: 0.8
      }));
      this.shadow.rotation.x = -Math.PI / 2;
      this.shadow.position.y = 0.012;
      this.shadow.renderOrder = 1;
      this.root.add(this.shadow);
      var built = acquireBody(L, stage);
      this.cacheKey = built.key;
      var layout = boneLayout(built.m, built.face);
      var _iterator27 = _createForOfIteratorHelper(BONES),
        _step27;
      try {
        for (_iterator27.s(); !(_step27 = _iterator27.n()).done;) {
          var _b$position;
          var name = _step27.value;
          var b = new THREE12.Bone();
          b.name = name;
          var l = layout[name];
          (_b$position = b.position).set.apply(_b$position, _toConsumableArray(l.pos));
          this.bones.push(b);
          this.rest.push(b.position.clone());
        }
      } catch (err) {
        _iterator27.e(err);
      } finally {
        _iterator27.f();
      }
      var _iterator28 = _createForOfIteratorHelper(BONES),
        _step28;
      try {
        for (_iterator28.s(); !(_step28 = _iterator28.n()).done;) {
          var _name0 = _step28.value;
          var _l6 = layout[_name0];
          var _b10 = this.bones[BI[_name0]];
          if (_l6.parent) this.bones[BI[_l6.parent]].add(_b10);else this.root.add(_b10);
        }
      } catch (err) {
        _iterator28.e(err);
      } finally {
        _iterator28.f();
      }
      var bone = function bone(n) {
        return _this2.bones[BI[n]];
      };
      this.body = bone("body");
      this.body.rotation.order = "YXZ";
      this.pelvis = bone("pelvis");
      this.spine = bone("spine");
      this.neck = bone("neck");
      this.head = bone("head");
      this.shL = bone("shL");
      this.shR = bone("shR");
      this.elL = bone("elL");
      this.elR = bone("elR");
      this.hipL = bone("hipL");
      this.hipR = bone("hipR");
      this.kneeL = bone("kneeL");
      this.kneeR = bone("kneeR");
      this.root.updateMatrixWorld(true);
      var skeleton = new THREE12.Skeleton(this.bones);
      var mats = kyndMaterials();
      var skinMat = skinMaterial(built.skin);
      var materials = {
        skin: skinMat,
        garment: mats.garment,
        shoes: mats.garment,
        feet: skinMat,
        bare: skinMat,
        hat: mats.garment,
        hair: mats.hair,
        eye: mats.eye,
        metal: mats.metal
      };
      var cull = new THREE12.Sphere(new THREE12.Vector3(0, 0.9, -0.3), 2.1);
      var _iterator29 = _createForOfIteratorHelper(PARTS),
        _step29;
      try {
        for (_iterator29.s(); !(_step29 = _iterator29.n()).done;) {
          var _name1 = _step29.value;
          var geo = skipFull ? void 0 : built.geos[_name1];
          var lg = (_a = built.lite) == null ? void 0 : _a[_name1];
          if (lg) {
            var lm = new THREE12.SkinnedMesh(lg, materials[_name1]);
            lm.name = _name1 + ":lite";
            lm.castShadow = false;
            lm.boundingSphere = cull.clone();
            lm.raycast = function () {};
            lm.visible = false;
            this.root.add(lm);
            lm.bind(skeleton);
            this.liteMeshes.push(lm);
          }
          if (!geo) continue;
          var mesh = new THREE12.SkinnedMesh(geo, materials[_name1]);
          mesh.name = _name1;
          mesh.castShadow = _name1 !== "eye" && _name1 !== "metal";
          mesh.receiveShadow = true;
          mesh.boundingSphere = cull.clone();
          mesh.raycast = function () {};
          if (_name1 === "feet" || _name1 === "bare") mesh.visible = false;
          this.root.add(mesh);
          mesh.bind(skeleton);
          this.meshes.push(mesh);
        }
      } catch (err) {
        _iterator29.e(err);
      } finally {
        _iterator29.f();
      }
      if (!this.meshes.length) {
        this.lod = -1;
        this.setLod(1);
      }
      if (built.far) {
        var fm = new THREE12.SkinnedMesh(built.far, farMaterial());
        fm.name = "far";
        fm.castShadow = false;
        fm.boundingSphere = cull.clone();
        fm.raycast = function () {};
        fm.visible = false;
        this.root.add(fm);
        fm.bind(skeleton);
        this.farMesh = fm;
      }
      this.bareMat = new THREE12.MeshStandardMaterial({
        color: look.skin,
        roughness: 0.6,
        side: THREE12.DoubleSide
      });
      this.censor = censorMesh(look.skin);
      this.censor.position.set(0, 0.02, 0.05);
      this.censor.visible = false;
      this.censor.raycast = function () {};
      this.spine.add(this.censor);
      this.female = look.sex === "female" && stage !== "child";
      this.chestCensor = censorMesh(look.skin);
      this.chestCensor.scale.set(0.78, 0.36, 1);
      this.chestCensor.position.set(0, 0.29, 0.09);
      this.chestCensor.visible = false;
      this.chestCensor.raycast = function () {};
      this.spine.add(this.chestCensor);
      var proxy = function proxy(parent, geo, r, len, y) {
        var p = new THREE12.Mesh(geo, pickMaterial);
        p.scale.set(r, len > 0 ? (len + 2 * r) / 3 : r, r);
        p.position.y = y;
        parent.add(p);
      };
      proxy(this.head, pickSphere, 0.14, 0, 0.13);
      proxy(this.spine, pickCapsule, 0.19, 0.36, 0.26);
      proxy(this.hipL, pickCapsule, 0.09, 0.4, -0.22);
      proxy(this.hipR, pickCapsule, 0.09, 0.4, -0.22);
      proxy(this.kneeL, pickCapsule, 0.07, 0.4, -0.22);
      proxy(this.kneeR, pickCapsule, 0.07, 0.4, -0.22);
      this.head.add(this.headAnchor);
      this.headAnchor.position.y = 0.4;
      this.bones[BI.wrR].add(this.handR);
      this.handR.position.set(0, -0.3 - (WRIST_Y - EL_Y), 0.04);
      this.bones[BI.wrL].add(this.handL);
      this.handL.position.copy(this.handR.position);
      this.root.scale.setScalar(L.height * STAGE_SCALE[stage]);
      this.head.scale.setScalar(HEAD_BASE * HEAD_SCALE[stage]);
      this.buildProps();
      this.root.addEventListener("removed", function () {
        return _this2.dispose();
      });
    }
    return _createClass(_KyndAvatar, [{
      key: "setLite",
      value: function setLite(on) {
        return this.setLod(on ? 1 : 0) === 1;
      }
    }, {
      key: "hasFull",
      get: function get() {
        return this.meshes.length > 0;
      }
    }, {
      key: "setLod",
      value: function setLod(level) {
        if (level >= 2 && !this.farMesh) level = 1;
        if (level === 1 && !this.liteMeshes.length) level = 0;
        if (level === 0 && !this.meshes.length) level = this.liteMeshes.length ? 1 : 2;
        if (level === this.lod) return level;
        this.lod = level;
        this.lite = level === 1;
        var _iterator30 = _createForOfIteratorHelper(this.meshes),
          _step30;
        try {
          for (_iterator30.s(); !(_step30 = _iterator30.n()).done;) {
            var m = _step30.value;
            if (m.name !== "feet" && m.name !== "bare") m.visible = level === 0;
          }
        } catch (err) {
          _iterator30.e(err);
        } finally {
          _iterator30.f();
        }
        var _iterator31 = _createForOfIteratorHelper(this.liteMeshes),
          _step31;
        try {
          for (_iterator31.s(); !(_step31 = _iterator31.n()).done;) {
            var _m2 = _step31.value;
            _m2.visible = level === 1;
          }
        } catch (err) {
          _iterator31.e(err);
        } finally {
          _iterator31.f();
        }
        if (this.farMesh) this.farMesh.visible = level === 2;
        return level;
      }
    }, {
      key: "bone",
      value: function bone(name) {
        return this.bones[BI[name]];
      }
    }, {
      key: "hands",
      value: function hands() {
        return {
          left: this.handL,
          right: this.handR
        };
      }
    }, {
      key: "contactShadow",
      get: function get() {
        return this.shadow;
      }
    }, {
      key: "faceWorld",
      value: function faceWorld(out) {
        if (this.infant) {
          this.root.updateMatrixWorld(true);
          return this.infant.group.localToWorld(out.set(0, 0.13, 0.17));
        }
        this.root.updateMatrixWorld(true);
        return this.head.localToWorld(out.set(0, 0.12, 0.04));
      }
    }, {
      key: "setBare",
      value: function setBare(bare, changing, time) {
        var covered = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
        if (!this.censor || !this.bareMat) return;
        if (bare !== this.bare) {
          this.bare = bare;
          var mats = kyndMaterials();
          var _iterator32 = _createForOfIteratorHelper(this.meshes),
            _step32;
          try {
            for (_iterator32.s(); !(_step32 = _iterator32.n()).done;) {
              var m = _step32.value;
              if (m.name === "metal" || m.name === "shoes" || m.name === "garment") m.visible = !bare;
              if (m.name === "feet" || m.name === "bare") m.visible = bare;
            }
          } catch (err) {
            _iterator32.e(err);
          } finally {
            _iterator32.f();
          }
        }
        this.censor.visible = bare && !covered || changing;
        if (bare || changing) {
          this.censor.scale.set(changing ? 1.75 : 0.62, changing ? 2.6 : 0.48, 1);
          this.censor.position.set(0, changing ? -0.32 : -0.17, changing ? 0.05 : 0.07);
          this.censor.material.uniforms.uTime.value = time;
        }
        if (this.chestCensor) {
          this.chestCensor.visible = bare && !covered && this.female;
          if (this.chestCensor.visible) this.chestCensor.material.uniforms.uTime.value = time;
        }
      }
    }, {
      key: "dispose",
      value: function dispose() {
        var _a;
        (_a = this.bareMat) == null ? void 0 : _a.dispose();
        if (this.chestCensor) {
          this.chestCensor.geometry.dispose();
          this.chestCensor.material.dispose();
        }
        if (this.censor) {
          this.censor.geometry.dispose();
          this.censor.material.dispose();
        }
        var _iterator33 = _createForOfIteratorHelper(this.meshes),
          _step33;
        try {
          for (_iterator33.s(); !(_step33 = _iterator33.n()).done;) {
            var m = _step33.value;
            m.skeleton.dispose();
          }
        } catch (err) {
          _iterator33.e(err);
        } finally {
          _iterator33.f();
        }
        if (this.cacheKey) releaseBody(this.cacheKey);
        this.cacheKey = "";
        if (this.infant) {
          this.root.traverse(function (o) {
            var mesh = o;
            if (mesh.isMesh && mesh.geometry) mesh.geometry.dispose();
          });
        }
      }
    }, {
      key: "hangLine",
      value: function hangLine(on, time, waterBelow) {
        if (!on) {
          if (this.fishLine) this.fishLine.visible = false;
          return;
        }
        if (!this.fishLine) {
          var g4 = new THREE12.Group();
          var line2 = new THREE12.Mesh(new THREE12.CylinderGeometry(3e-3, 3e-3, 1, 4).translate(0, -0.5, 0), mat("#d8d0bc", {
            rough: 0.6
          }));
          line2.name = "line";
          var float = new THREE12.Mesh(new THREE12.SphereGeometry(0.035, 10, 8), mat("#c0442c", {
            rough: 0.5
          }));
          float.name = "float";
          g4.add(line2, float);
          g4.traverse(function (o) {
            return o.userData.keep = true;
          });
          this.root.add(g4);
          this.fishLine = g4;
        }
        this.root.updateMatrixWorld(true);
        var tip = this.rodTip.getWorldPosition(_KyndAvatar._v);
        this.root.worldToLocal(tip);
        var bottom = -waterBelow + Math.sin(time * 1.7) * 0.015;
        var len = Math.max(0.05, tip.y - bottom);
        var g3 = this.fishLine;
        g3.visible = true;
        g3.position.copy(tip);
        g3.getObjectByName("line").scale.y = len;
        g3.getObjectByName("float").position.y = -len;
      }
    }, {
      key: "buildProps",
      value: function buildProps() {
        var bowl = new THREE12.Group();
        var b = new THREE12.Mesh(new THREE12.SphereGeometry(0.08, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(COLORS.lightOak, {
          detail: "wood"
        }));
        b.rotation.x = Math.PI;
        bowl.add(b);
        var stew = new THREE12.Mesh(new THREE12.CircleGeometry(0.072, 20), mat("#8a5b2a"));
        stew.rotation.x = -Math.PI / 2;
        stew.position.y = -5e-3;
        bowl.add(stew);
        bowl.position.set(0.1, 0.012, -0.04);
        bowl.rotation.z = Math.PI / 2;
        var cup = new THREE12.Group();
        var cupBody = new THREE12.Mesh(new THREE12.CylinderGeometry(0.038, 0.032, CUP_H, 16, 1, true), mat(COLORS.lightOak, {
          detail: "wood"
        }));
        cupBody.material.side = THREE12.DoubleSide;
        cup.add(cupBody);
        var cupFoot = new THREE12.Mesh(new THREE12.CylinderGeometry(0.034, 0.036, 0.012, 16), mat(COLORS.lightOak, {
          detail: "wood"
        }));
        cupFoot.position.y = -CUP_H / 2;
        cup.add(cupFoot);
        var drink = new THREE12.Mesh(new THREE12.CircleGeometry(0.034, 16), mat("#5a3517", {
          rough: 0.3
        }));
        drink.rotation.x = -Math.PI / 2;
        drink.position.y = CUP_H / 2 - 0.018;
        cup.add(drink);
        var band = new THREE12.Mesh(new THREE12.TorusGeometry(0.0375, 3e-3, 4, 20), mat("#3a3a3a", {
          metal: 0.5
        }));
        band.rotation.x = Math.PI / 2;
        band.position.y = CUP_H / 2 - 0.01;
        cup.add(band);
        cup.position.copy(CUP_AT);
        var bread = new THREE12.Mesh(new THREE12.SphereGeometry(0.06, 16, 12), mat(COLORS.bread, {
          rough: 0.8
        }));
        bread.scale.set(1.3, 0.8, 1);
        var book = new THREE12.Group();
        book.add(new THREE12.Mesh(new THREE12.BoxGeometry(0.16, 0.035, 0.22), mat("#6a2a2a", {
          detail: "leather"
        })));
        var pages = new THREE12.Mesh(new THREE12.BoxGeometry(0.15, 0.028, 0.2), mat("#e8dcc0"));
        pages.position.set(4e-3, 0, 0);
        book.add(pages);
        book.position.set(-0.1, 0, 0.05);
        book.rotation.set(-0.9, 0, 0.1);
        var pot = new THREE12.Mesh(new THREE12.CylinderGeometry(0.15, 0.11, 0.18, 20), mat(COLORS.ceramic, {
          detail: "ceramic"
        }));
        pot.position.set(-0.12, -0.05, 0.1);
        var lute = new THREE12.Group();
        var outline = [[0, -0.17], [0.07, -0.155], [0.115, -0.11], [0.13, -0.05], [0.122, 0.02], [0.095, 0.08], [0.055, 0.125], [0.03, 0.15]];
        var bowlGeo = new THREE12.LatheGeometry(outline.map(function (_ref5) {
          var _ref6 = _slicedToArray(_ref5, 2),
            r = _ref6[0],
            y = _ref6[1];
          return new THREE12.Vector2(r, y);
        }), 18, Math.PI / 2, Math.PI);
        var body = new THREE12.Mesh(bowlGeo, mat("#9a6230", {
          rough: 0.45,
          detail: "wood"
        }));
        body.scale.set(1, 1, 0.5);
        lute.add(body);
        var shape = new THREE12.Shape();
        shape.moveTo(0, outline[0][1]);
        for (var _i140 = 0, _outline = outline; _i140 < _outline.length; _i140++) {
          var _outline$_i = _slicedToArray(_outline[_i140], 2),
            r = _outline$_i[0],
            y = _outline$_i[1];
          shape.lineTo(r, y);
        }
        var _iterator34 = _createForOfIteratorHelper([].concat(outline).reverse()),
          _step34;
        try {
          for (_iterator34.s(); !(_step34 = _iterator34.n()).done;) {
            var _step34$value = _slicedToArray(_step34.value, 2),
              _r2 = _step34$value[0],
              _y4 = _step34$value[1];
            shape.lineTo(-_r2, _y4);
          }
        } catch (err) {
          _iterator34.e(err);
        } finally {
          _iterator34.f();
        }
        var board = new THREE12.Mesh(new THREE12.ShapeGeometry(shape, 6), mat("#d8b27a", {
          rough: 0.55,
          detail: "wood"
        }));
        board.position.z = 1e-3;
        lute.add(board);
        var rose = new THREE12.Mesh(new THREE12.RingGeometry(0.012, 0.03, 20), mat("#3a2414", {
          rough: 0.8
        }));
        rose.position.set(0, 0.02, 3e-3);
        lute.add(rose);
        var bridge = new THREE12.Mesh(new THREE12.BoxGeometry(0.07, 8e-3, 8e-3), mat(COLORS.darkOak));
        bridge.position.set(0, -0.09, 5e-3);
        lute.add(bridge);
        var neckMesh = new THREE12.Mesh(new THREE12.BoxGeometry(0.038, 0.24, 0.02), mat(COLORS.darkOak, {
          detail: "wood"
        }));
        neckMesh.position.set(0, 0.26, 4e-3);
        lute.add(neckMesh);
        var pegbox = new THREE12.Mesh(new THREE12.BoxGeometry(0.03, 0.1, 0.018), mat(COLORS.darkOak, {
          detail: "wood"
        }));
        pegbox.position.set(0, 0.41, -0.02);
        pegbox.rotation.x = -1.1;
        lute.add(pegbox);
        lute.position.set(-0.05, 0.13, 0.19);
        lute.rotation.set(-0.25, 0.1, -0.9);
        var rod = new THREE12.Group();
        var pole = new THREE12.Mesh(new THREE12.CylinderGeometry(6e-3, 0.016, 2, 8), mat("#8a6a42", {
          rough: 0.7,
          detail: "wood"
        }));
        pole.position.y = 0.8;
        rod.add(pole);
        var grip = new THREE12.Mesh(new THREE12.CylinderGeometry(0.021, 0.021, 0.3, 10), mat("#4a3020", {
          rough: 0.9,
          detail: "leather"
        }));
        grip.position.y = -0.05;
        rod.add(grip);
        var winder = new THREE12.Mesh(new THREE12.TorusGeometry(0.035, 0.012, 6, 14), mat(COLORS.darkOak, {
          detail: "wood"
        }));
        winder.position.set(0.03, 0.12, 0);
        winder.rotation.y = Math.PI / 2;
        rod.add(winder);
        var ring2 = new THREE12.Mesh(new THREE12.TorusGeometry(8e-3, 2e-3, 4, 8), mat("#3a3a3a", {
          metal: 0.6
        }));
        ring2.position.y = 1.78;
        rod.add(ring2);
        this.rodTip.position.y = 1.8;
        rod.add(this.rodTip);
        rod.position.set(0, -0.03, 0.03);
        rod.rotation.set(2.25, 0, 0);
        var lance = buildLance();
        lance.position.set(-0.19, 0.3, 0.06);
        lance.rotation.set(-0.04, 0.2, 0);
        this.buildOpenBook(mat);
        for (var _i141 = 0, _arr56 = [["bowl", bowl], ["bread", bread], ["book", book], ["pot", pot], ["lute", lute], ["rod", rod], ["lance", lance], ["cup", cup]]; _i141 < _arr56.length; _i141++) {
          var _arr56$_i = _slicedToArray(_arr56[_i141], 2),
            k = _arr56$_i[0],
            o = _arr56$_i[1];
          o.visible = false;
          o.traverse(function (c) {
            c.castShadow = true;
            c.userData.keep = true;
          });
          (k === "lute" || k === "lance" ? this.spine : this.handR).add(o);
          this.props.set(k, o);
        }
      }
    }, {
      key: "buildOpenBook",
      value: function buildOpenBook(mat2) {
        var g3 = this.openBook;
        var leather = mat2("#6a2a2a", {
            detail: "leather"
          }),
          paper = mat2("#ece0c4"),
          ink = mat2("#5b4a3a");
        for (var _i142 = 0, _arr57 = [-1, 1]; _i142 < _arr57.length; _i142++) {
          var s = _arr57[_i142];
          var half = new THREE12.Group();
          half.rotation.y = -s * BOOK_V;
          var board = new THREE12.Mesh(new THREE12.BoxGeometry(BOOK_W, BOOK_H, 5e-3), leather);
          board.position.set(s * BOOK_W / 2, BOOK_H / 2, -4e-3);
          var block = new THREE12.Mesh(new THREE12.BoxGeometry(BOOK_W - 8e-3, BOOK_H - 0.01, 0.012), paper);
          block.position.set(s * (BOOK_W / 2 - 2e-3), BOOK_H / 2, 5e-3);
          half.add(board, block);
          for (var i = 0; i < 9; i++) {
            var line2 = new THREE12.Mesh(new THREE12.BoxGeometry(BOOK_W * (i % 4 === 3 ? 0.42 : 0.68), 35e-4, 6e-4), ink);
            line2.position.set(s * (BOOK_W / 2) - (i % 4 === 3 ? s * BOOK_W * 0.13 : 0), BOOK_H * (0.84 - i * 0.085), 0.0115);
            half.add(line2);
          }
          g3.add(half);
        }
        var page = new THREE12.Mesh(new THREE12.BoxGeometry(BOOK_W - 0.012, BOOK_H - 0.012, 12e-4), paper);
        page.position.set((BOOK_W - 0.012) / 2, BOOK_H / 2, 0.012);
        this.leaf.add(page);
        this.leaf.visible = false;
        g3.add(this.leaf);
        g3.visible = false;
        g3.traverse(function (c) {
          c.castShadow = true;
          c.userData.keep = true;
        });
        this.spine.add(g3);
      }
    }, {
      key: "bookGrip",
      value: function bookGrip(posture, base) {
        var _this3 = this;
        var known = this.bookGrips.get(posture);
        if (known) return known;
        var saved = __spreadValues({}, this.pose);
        var p = this.pose;
        Object.assign(p, base);
        var state = {
          posture: posture,
          tucked: false,
          lieHeight: 0
        };
        this.apply(state);
        this.root.updateMatrixWorld(true);
        var eye = this.head.localToWorld(new THREE12.Vector3(0, 0.12, 0.06));
        var inv = new THREE12.Matrix4().copy(this.root.matrixWorld).invert();
        var eyeR = eye.clone().applyMatrix4(inv);
        var at = new THREE12.Vector3(0, eyeR.y - 0.37, eyeR.z + 0.28);
        var n = new THREE12.Vector3(0, 0.78, -0.62).normalize(),
          up = new THREE12.Vector3(0, 0.62, 0.78).normalize();
        var x = new THREE12.Vector3().crossVectors(up, n);
        var qRoot = new THREE12.Quaternion().setFromRotationMatrix(new THREE12.Matrix4().makeBasis(x, up, n));
        var spineW = new THREE12.Matrix4().copy(this.spine.matrixWorld);
        var toSpine = new THREE12.Matrix4().copy(spineW).invert().multiply(this.root.matrixWorld);
        var bookM = new THREE12.Matrix4().compose(at.clone().sub(new THREE12.Vector3(0, BOOK_H / 2, 0).applyQuaternion(qRoot)), qRoot, new THREE12.Vector3(1, 1, 1));
        var local = new THREE12.Matrix4().multiplyMatrices(toSpine, bookM);
        var pos = new THREE12.Vector3(),
          quat = new THREE12.Quaternion(),
          scl = new THREE12.Vector3();
        local.decompose(pos, quat, scl);
        this.openBook.position.copy(pos);
        this.openBook.quaternion.copy(quat);
        this.openBook.scale.setScalar(1 / scl.x);
        this.openBook.updateWorldMatrix(true, true);
        var corner = function corner(s) {
          return new THREE12.Vector3(s * Math.cos(BOOK_V) * (BOOK_W - 0.012), BOOK_H * 0.32, Math.sin(BOOK_V) * BOOK_W - 4e-3);
        };
        var tip = new THREE12.Vector3(),
          goal = new THREE12.Vector3();
        var LIMITS = [[-2.6, 0.2], [-0.8, 0.8], [-0.9, 0.5], [-2.6, -0.1], [-1.7, 1.7], [-0.7, 0.7]];
        var solve = function solve(side, to, start) {
          var hand = side === "L" ? _this3.handL : _this3.handR;
          var grip2 = side === "L" ? CUP_AT.clone().setX(-CUP_AT.x) : CUP_AT;
          var keys = side === "L" ? ["shLx", "shLy", "shLz", "elL", "twistL", "wristL"] : ["shRx", "shRy", "shRz", "elR", "twistR", "wristR"];
          var err = function err(v) {
            keys.forEach(function (k, i) {
              return p[k] = v[i];
            });
            _this3.apply(state);
            hand.updateWorldMatrix(true, false);
            _this3.openBook.updateWorldMatrix(true, false);
            return hand.localToWorld(tip.copy(grip2)).distanceTo(_this3.openBook.localToWorld(goal.copy(to))) + Math.abs(v[1]) * 4e-3 + Math.abs(v[2]) * 4e-3;
          };
          var best = start.slice(),
            e0 = err(best);
          for (var _i143 = 0, _arr58 = [0.4, 0.2, 0.1, 0.05, 0.025, 0.012, 6e-3]; _i143 < _arr58.length; _i143++) {
            var step = _arr58[_i143];
            for (var improved = true, guard = 0; improved && guard < 40; guard++) {
              improved = false;
              for (var i = 0; i < 6; i++) for (var _i144 = 0, _arr59 = [-1, 1]; _i144 < _arr59.length; _i144++) {
                var d = _arr59[_i144];
                var c = best.slice();
                c[i] = Math.max(LIMITS[i][0], Math.min(LIMITS[i][1], c[i] + d * step));
                var e = err(c);
                if (e < e0 - 1e-6) {
                  e0 = e;
                  best = c;
                  improved = true;
                }
              }
            }
          }
          err(best);
          return {
            angles: best,
            miss: e0
          };
        };
        var L = solve("L", corner(-1), [-0.8, 0, -0.2, -1.4, 0, 0.1]);
        var R = solve("R", corner(1), [-0.8, 0, -0.2, -1.4, 0, 0.1]);
        var T = solve("R", new THREE12.Vector3(Math.cos(BOOK_V) * BOOK_W * 0.45, BOOK_H * 0.82, 0.03), R.angles);
        var grip = {
          pos: pos.clone(),
          quat: quat.clone(),
          scale: 1 / scl.x,
          L: L.angles,
          R: R.angles,
          turn: T.angles,
          miss: Math.max(L.miss, R.miss)
        };
        Object.assign(this.pose, saved);
        this.apply(state);
        this.bookGrips.set(posture, grip);
        return grip;
      }
    }, {
      key: "buildInfant",
      value: function buildInfant(look) {
        var g3 = new THREE12.Group();
        var C = palette(look);
        var skinC = C.skin;
        var wrapC = mixCol(C.tunic, col("#f2e6cc"), 0.55);
        var bonnetC = mixCol(C.trim, col("#fbf4e4"), 0.55);
        var B = {
          garment: new Bucket(),
          skin: new Bucket()
        };
        var none = function none() {
          return [0, 1];
        };
        grid(B.garment, {
          us: around(28),
          vs: range(0, 1, 16),
          wrapU: true,
          at: function at(th, t, out) {
            var r = 0.1 * capsuleR(t, 0.28, 0.2) * (1 + 0.04 * Math.sin(th * 7 + t * 9)) * (1 - t * 0.12);
            return out.set(Math.sin(th) * r * 1.05, 0.1 + Math.cos(th) * r * 0.85, -0.2 + t * 0.34);
          },
          paint: function paint(th, t) {
            return {
              c: shade(wrapC, 0.92 + 0.08 * Math.sin(th * 7 + t * 9)),
              kind: KIND.linen
            };
          },
          weights: none
        });
        grid(B.garment, {
          us: around(28),
          vs: range(0, 1, 4),
          wrapU: true,
          at: function at(th, t, out) {
            var r = 0.107 * (1 + 0.03 * Math.sin(th * 5));
            return out.set(Math.sin(th) * r * 1.05, 0.1 + Math.cos(th) * r * 0.86, -0.07 + t * 0.1 + Math.sin(th) * 0.02);
          },
          paint: function paint() {
            return {
              c: C.tunic,
              kind: KIND.wool
            };
          },
          weights: none
        });
        var hc = new THREE12.Vector3(0, 0.13, 0.17);
        var F = new THREE12.Vector3(0, 0.87, 0.5).normalize();
        var U = new THREE12.Vector3(0, -0.5, 0.87).normalize();
        var X = new THREE12.Vector3(1, 0, 0);
        var at = function at(f, u, x) {
          return hc.clone().addScaledVector(F, f).addScaledVector(U, u).addScaledVector(X, x);
        };
        ellipsoid(B.skin, hc, [0.074, 0.074, 0.074], function (_p2, n) {
          var front = n.dot(F);
          var cheek = Math.max(0, front) * Math.exp(-Math.pow((Math.abs(n.x) - 0.55) / 0.22, 2) - Math.pow((n.dot(U) + 0.25) / 0.3, 2));
          return {
            c: mixCol(skinC, col("#e8806e"), cheek * 0.45)
          };
        }, none, 22, 16);
        ellipsoid(B.skin, at(0.073, -0.012, 0), [0.011, 9e-3, 9e-3], function () {
          return {
            c: mixCol(skinC, col("#e8806e"), 0.15)
          };
        }, none, 10, 8);
        var Rb = 0.082;
        grid(B.garment, {
          us: around(28),
          vs: range(0, 1.95, 10),
          wrapU: true,
          at: function at(th, a, out) {
            var ring2 = X.clone().multiplyScalar(Math.cos(th)).addScaledVector(U, Math.sin(th));
            return out.copy(hc).addScaledVector(F, -Math.cos(a) * Rb).addScaledVector(ring2, Math.sin(a) * Rb);
          },
          paint: function paint() {
            return {
              c: bonnetC,
              kind: KIND.linen
            };
          },
          weights: none
        });
        grid(B.garment, {
          us: around(28),
          vs: range(0, Math.PI * 2, 6),
          wrapU: true,
          at: function at(th, a, out) {
            var ring2 = X.clone().multiplyScalar(Math.cos(th)).addScaledVector(U, Math.sin(th));
            var r = Rb * Math.sin(1.95) + 0.01 + Math.cos(a) * 8e-3 + Math.sin(th * 10) * 2e-3;
            return out.copy(hc).addScaledVector(F, -Math.cos(1.95) * Rb + Math.sin(a) * 8e-3).addScaledVector(ring2, r);
          },
          paint: function paint() {
            return {
              c: shade(bonnetC, 1.05),
              kind: KIND.linen
            };
          },
          weights: none
        });
        var open = new THREE12.Group();
        var closed = new THREE12.Group();
        var eyeB = new Bucket();
        var lidB = new Bucket();
        for (var _i145 = 0, _arr60 = [-1, 1]; _i145 < _arr60.length; _i145++) {
          var s = _arr60[_i145];
          ellipsoid(eyeB, at(0.066, 0.014, s * 0.027), [0.0105, 0.0105, 0.0105], function () {
            return {
              c: col("#1c120c")
            };
          }, none, 12, 8);
          ellipsoid(eyeB, at(0.075, 0.019, s * 0.027 - 4e-3), [28e-4, 28e-4, 28e-4], function () {
            return {
              c: new THREE12.Color(2, 2, 2)
            };
          }, none, 6, 4);
          var pts = [at(0.068, 0.016, s * 0.04), at(0.074, 0.01, s * 0.027), at(0.068, 0.016, s * 0.014)];
          tube(lidB, new Path(pts, 10), {
            radius: function radius() {
              return [24e-4, 24e-4];
            },
            paint: function paint() {
              return {
                c: col("#4a2a20")
              };
            },
            weights: none,
            seg: 6,
            steps: 8
          });
        }
        var plain = function plain(b, m, parent) {
          var extras = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
          var geo = b.toGeometry(extras);
          geo.deleteAttribute("skinIndex");
          geo.deleteAttribute("skinWeight");
          var mesh = new THREE12.Mesh(geo, m);
          mesh.castShadow = true;
          parent.add(mesh);
          return mesh;
        };
        var mats = kyndMaterials();
        var skinM = skinMaterial({
          age: 0,
          stubble: 0,
          freckles: false,
          scar: false
        });
        var bodyMesh = plain(B.garment, mats.garment, g3, true);
        plain(B.skin, skinM, g3);
        plain(eyeB, mats.eye, open);
        plain(lidB, mats.hair, closed);
        g3.add(open, closed);
        var hands = [-1, 1].map(function (sx) {
          var hb = new Bucket();
          ellipsoid(hb, new THREE12.Vector3(sx * 0.05, 0.2, 0.07), [0.022, 0.02, 0.022], function () {
            return {
              c: skinC
            };
          }, none, 12, 8);
          return plain(hb, skinM, g3);
        });
        g3.scale.setScalar(0.82);
        g3.add(this.headAnchor);
        this.headAnchor.position.set(0, 0.3, 0.16);
        this.root.add(g3);
        this.infant = {
          group: g3,
          body: bodyMesh,
          open: open,
          closed: closed,
          hands: hands
        };
      }
    }, {
      key: "animateInfant",
      value: function animateInfant(state, time) {
        var inf = this.infant;
        var asleep = state.activity === "sleep";
        inf.group.position.y = state.lieHeight;
        inf.body.scale.y = 1 + Math.sin(time * (asleep ? 1.6 : 2.6)) * 0.03;
        inf.group.rotation.z = asleep ? 0 : Math.sin(time * 1.3) * 0.06;
        var blink = !asleep && (time + this.seed) % 4.2 < 0.15;
        inf.open.visible = !asleep && !blink;
        inf.closed.visible = asleep || blink;
        inf.hands.forEach(function (h, i) {
          h.visible = !asleep;
          h.position.y = asleep ? 0 : Math.max(0, Math.sin(time * 3 + i * 2)) * 0.04;
        });
        this.root.visible = state.posture !== "hidden";
      }
    }, {
      key: "attach",
      value: function attach(part, obj) {
        (part === "head" ? this.head : this.spine).add(obj);
      }
    }, {
      key: "setLance",
      value: function setLance(lance) {
        var _a;
        var old = this.props.get("lance");
        if (!old) return;
        lance.position.copy(old.position);
        lance.rotation.copy(old.rotation);
        lance.visible = false;
        lance.traverse(function (c) {
          c.castShadow = true;
          c.userData.keep = true;
        });
        (_a = old.parent) == null ? void 0 : _a.add(lance);
        old.removeFromParent();
        this.props.set("lance", lance);
      }
    }, {
      key: "animate",
      value: function animate(state, time, dt) {
        var _a, _b, _c, _d2, _e, _f;
        this.handClock = time;
        if (this.infant) return this.animateInfant(state, time);
        var target = basePose();
        var walking = state.moving && state.posture === "stand" && !state.riding;
        if (state.mounting !== void 0 && state.mounting < 1) {
          mountLayer(target, Math.max(0, state.mounting));
        } else if (state.riding) {
          rideLayer(target, state.moving, time);
        } else if (walking) {
          walkLayer(target, state.distanceWalked * (state.running ? 3.1 : 4.4), state.running, state.carrying, state.limp);
        } else {
          postureLayer(target, state.posture);
          activityLayer(target, state.activity, state.activity === "dance" ? time : time + this.seed, state.posture);
          if (state.posture !== "lie" && state.activity !== "sleep") lifeLayer(target, time + this.seed, state.posture === "stand");
          if (state.activity === "idle" && state.posture === "stand") {
            traitLayer(target, (_a = state.traits) != null ? _a : [], time + this.seed);
            if (state.emotion) emotionLayer(target, state.emotion, (_b = state.emotionIntensity) != null ? _b : 0, time);
          }
          if (state.activity === "idle" && !state.carrying && (state.posture === "stand" || state.posture === "sit")) habitLayer(target, time + this.seed * 7, state.posture === "sit");
          if (state.carrying && state.activity === "idle") Object.assign(target, {
            shRx: -0.14,
            elR: -1.22,
            shRz: 0.14,
            twistR: state.carrying === "pot" || state.carrying === "bowl" ? -0.6 : 0
          });
          if (state.posture === "stand") plantFeet(target);
        }
        if (state.lookTurn !== void 0 && !walking && state.posture !== "lie") {
          var turn = Math.max(-1.1, Math.min(1.1, state.lookTurn));
          target.neckTurn += turn * 0.8;
          this.eyeTurn = (state.lookTurn - turn * 0.8) * 0.9;
          if (state.activity === "idle" || state.activity === "watch") {
            var nod = Math.sin(time * 1.9 + this.seed);
            target.neck += Math.max(0, nod - 0.75) * 0.5;
          }
        } else this.eyeTurn = 0;
        if (state.riding || state.mounting !== void 0 && state.mounting < 1) Object.assign(target, {
          gripL: 0.85,
          gripR: 0.85
        });else {
          handLayer(target, walking ? "idle" : state.activity, state.carrying, time, this.seed);
          var m = state.carrying ? TO_MOUTH[state.carrying] : void 0;
          if (m && !walking && (state.activity === "eat" || state.activity === "drink")) {
            var lift = state.activity === "eat" ? eatCycle(time + this.seed).lift : drinkCycle(time + this.seed).lift;
            if (lift > 0) {
              var way = this.reachFor(state.carrying, true),
                top2 = this.reachFor(state.carrying);
              var a = Math.min(1, lift * 2),
                b = Math.max(0, lift * 2 - 1);
              for (var _i146 = 0, _arr61 = ["shRx", "shRy", "shRz", "elR", "twistR", "wristR"]; _i146 < _arr61.length; _i146++) {
                var j = _arr61[_i146];
                var mid = target[j] + (way[j] - target[j]) * a;
                target[j] = mid + (top2[j] - mid) * b;
              }
            }
          }
          if (!walking && state.activity === "read" && state.carrying === "book" && state.posture !== "lie") {
            var g3 = this.bookGrip(state.posture, target);
            var _turn = pageTurn(time + this.seed * 3);
            var KL = ["shLx", "shLy", "shLz", "elL", "twistL", "wristL"],
              KR = ["shRx", "shRy", "shRz", "elR", "twistR", "wristR"];
            KL.forEach(function (j, i) {
              return target[j] = g3.L[i];
            });
            KR.forEach(function (j, i) {
              return target[j] = g3.R[i] + (g3.turn[i] - g3.R[i]) * _turn.reach;
            });
            target.gripL = 0.62;
            target.gripR = 0.62 - 0.3 * _turn.reach;
            this.reading = {
              grip: g3,
              leaf: _turn.leaf
            };
          } else this.reading = null;
          if (walking) {
            target.gripL = 0.38;
            if (!state.carrying) target.gripR = 0.38;
            target.wristL = target.wristR = 0.14;
          }
        }
        if (state.pose) state.pose(target, time, walking);
        target.neckTurn = Math.max(-0.45, Math.min(0.45, target.neckTurn));
        if (this.stage === "elder") {
          target.spine += 0.1;
          target.neck += 0.06;
        }
        if (state.posture !== this.lastPosture) {
          this.postureEase = this.lastPosture === void 0 ? 0 : 0.8;
          this.lastPosture = state.posture;
        }
        this.postureEase = Math.max(0, this.postureEase - dt);
        var k = 1 - Math.exp(-dt * (walking ? 22 : this.postureEase > 0 ? 5 : 9));
        for (var _i147 = 0, _JOINTS2 = JOINTS; _i147 < _JOINTS2.length; _i147++) {
          var _j12 = _JOINTS2[_i147];
          this.pose[_j12] += (target[_j12] - this.pose[_j12]) * k;
        }
        this.apply(state);
        this.animateFace(state, time, dt);
        this.setBare(state.activity === "bathe" || state.activity === "woohoo", state.activity === "dress", time, !!state.tucked);
        var _iterator35 = _createForOfIteratorHelper(this.props),
          _step35;
        try {
          for (_iterator35.s(); !(_step35 = _iterator35.n()).done;) {
            var _step35$value = _slicedToArray(_step35.value, 2),
              key = _step35$value[0],
              obj = _step35$value[1];
            obj.visible = state.carrying === key && !(key === "book" && this.reading);
          }
        } catch (err) {
          _iterator35.e(err);
        } finally {
          _iterator35.f();
        }
        var r = this.reading;
        this.openBook.visible = !!r;
        if (r) {
          this.openBook.position.copy(r.grip.pos);
          this.openBook.quaternion.copy(r.grip.quat);
          this.openBook.scale.setScalar(r.grip.scale);
          this.leaf.visible = r.leaf > 0 && r.leaf < 1;
          this.leaf.rotation.y = -BOOK_V - (Math.PI - 2 * BOOK_V) * r.leaf;
        }
        this.hangLine(state.carrying === "rod", time, (_c = state.waterBelow) != null ? _c : 0.3);
        this.root.visible = state.posture !== "hidden";
        this.shadow.visible = state.posture !== "lie" && !state.riding;
        var p = (_d2 = state.pregnancy) != null ? _d2 : 0;
        var bump = p > 0.3 ? Math.min(1, (p - 0.3) / 0.7) : 0;
        var belly = this.bones[BI.belly];
        belly.scale.set(1 + bump * 0.45, 1 + bump * 0.3, 1 + bump * 1.25);
        belly.position.z = this.rest[BI.belly].z + bump * 0.02;
        var cloak2 = this.bones[BI.cloak];
        var swing = walking ? (state.running ? 0.32 : 0.12) + Math.sin(state.distanceWalked * 8.8) * 0.03 : Math.sin(time * 1.1 + this.seed) * 0.012;
        var seated = state.posture === "sit" && !state.riding;
        var overBack = seated && !!state.seatBack;
        this.cloakNeed = Math.max(cloakClearance(this.pose), this.cloakNeed - dt * 0.5);
        var want = -(Math.max(swing, this.cloakNeed, overBack ? 0.4 : seated ? 0.12 : 0) + this.pose.spine * 0.8);
        if (dt > 0) {
          var h = Math.min(dt, 0.05);
          this.cloakVel += ((want - cloak2.rotation.x) * 70 - this.cloakVel * 11) * h;
          cloak2.rotation.x += this.cloakVel * h;
        }
        cloak2.position.z += (this.rest[BI.cloak].z + (overBack ? -0.08 : 0) - cloak2.position.z) * Math.min(1, dt * 6);
        cloak2.scale.y = this.squash();
        var _iterator36 = _createForOfIteratorHelper(["hairBack", "hairL", "hairR"].entries()),
          _step36;
        try {
          for (_iterator36.s(); !(_step36 = _iterator36.n()).done;) {
            var _step36$value = _slicedToArray(_step36.value, 2),
              i = _step36$value[0],
              name = _step36$value[1];
            var bone = this.bones[BI[name]];
            var velocity = (_f = (_e = bone.userData).hairVelocity) != null ? _f : _e.hairVelocity = new THREE12.Vector2();
            var targetX = walking ? Math.sin(state.distanceWalked * 7 + i) * 0.025 - (state.running ? 0.045 : 0.01) : 0;
            var targetZ = walking ? Math.sin(state.distanceWalked * 5 + i * 1.4) * 0.025 : Math.sin(time * 0.8 + i) * 4e-3;
            var remaining = Math.min(dt, 0.1);
            while (remaining > 0) {
              var _h2 = Math.min(remaining, 1 / 60);
              velocity.x += ((targetX - bone.rotation.x) * 48 - velocity.x * 13) * _h2;
              velocity.y += ((targetZ - bone.rotation.z) * 48 - velocity.y * 13) * _h2;
              bone.rotation.x = THREE12.MathUtils.clamp(bone.rotation.x + velocity.x * _h2, -0.065, 0.04);
              bone.rotation.z = THREE12.MathUtils.clamp(bone.rotation.z + velocity.y * _h2, -0.04, 0.04);
              remaining -= _h2;
            }
          }
        } catch (err) {
          _iterator36.e(err);
        } finally {
          _iterator36.f();
        }
      }
    }, {
      key: "squash",
      value: function squash() {
        var drop = STAND_HIP - this.pose.pelvisY;
        return Math.max(0.4, Math.min(1, 1 - drop * 1.12));
      }
    }, {
      key: "animateFace",
      value: function animateFace(state, time, dt) {
        var _this4 = this;
        var target = expressionFor(state, time, this.seed);
        var beat = Math.floor((time + this.seed) / 2.3);
        var r1 = Math.sin(beat * 12.9898 + this.seed) * 43758.5453;
        var r2 = Math.sin(beat * 78.233 + this.seed) * 12345.678;
        var wander2 = state.engaged || state.activity !== "idle" ? 0.18 : 1;
        target.lookX += (r1 - Math.floor(r1) - 0.5) * 0.35 * wander2 + Math.max(-0.5, Math.min(0.5, this.eyeTurn));
        target.lookY += (r2 - Math.floor(r2) - 0.5) * 0.12 * wander2;
        if (beat !== this.lastBeat) {
          this.lastBeat = beat;
          var r3 = Math.sin(beat * 39.3 + this.seed * 7) * 9631.17;
          var roll = r3 - Math.floor(r3);
          if (roll < 0.35 && this.blinkT < 0) this.nextBlink = 0.04;
          if (roll < 0.08) this.doubleBlink = true;
        }
        var kf = 1 - Math.exp(-dt * 10);
        var f = this.face;
        for (var _i148 = 0, _Object$keys8 = Object.keys(f); _i148 < _Object$keys8.length; _i148++) {
          var key = _Object$keys8[_i148];
          f[key] += (target[key] - f[key]) * kf;
        }
        this.nextBlink -= dt;
        if (this.nextBlink <= 0) {
          this.blinkT = 0;
          this.nextBlink = 2.2 + Math.random() * 4;
        }
        var lid = f.lid * (1 - Math.max(0, f.smile - 0.25) * 0.14);
        if (this.blinkT >= 0) {
          this.blinkT += dt;
          var b = this.blinkT / 0.16;
          if (b >= 1) {
            this.blinkT = -1;
            if (this.doubleBlink) {
              this.doubleBlink = false;
              this.nextBlink = 0.09;
            }
          } else lid = Math.min(lid, Math.abs(b - 0.5) * 2);
        }
        var bone = function bone(n) {
          return _this4.bones[BI[n]];
        };
        var rest = function rest(n) {
          return _this4.rest[BI[n]];
        };
        var lidTurn = Math.max(-0.14, Math.min(1.02, (1 - lid) * 0.98));
        bone("lids").rotation.x = lidTurn * LID_LEVELS[3];
        bone("lidsM").rotation.x = lidTurn * LID_LEVELS[2];
        bone("lidsE").rotation.x = lidTurn * LID_LEVELS[1];
        bone("jaw").rotation.x = f.jaw * 0.17;
        var sm = f.smile;
        var out = Math.max(0, sm) * 42e-4 - Math.max(0, -sm) * 12e-4 - f.pucker * 6e-3;
        var up = sm > 0 ? sm * 78e-4 : sm * 85e-4;
        for (var _i149 = 0, _arr62 = [["mouthL", 1], ["mouthR", -1]]; _i149 < _arr62.length; _i149++) {
          var _arr62$_i = _slicedToArray(_arr62[_i149], 2),
            n = _arr62$_i[0],
            s = _arr62$_i[1];
          var r = rest(n);
          bone(n).position.set(r.x + s * out, r.y + this.cornersUp + up - f.jaw * 2e-3, r.z - Math.abs(sm) * 3e-3 + f.pucker * 4e-3);
        }
        for (var _i150 = 0, _arr63 = [["browL", 1], ["browR", -1]]; _i150 < _arr63.length; _i150++) {
          var _arr63$_i = _slicedToArray(_arr63[_i150], 2),
            _n7 = _arr63$_i[0],
            _s12 = _arr63$_i[1];
          var _r3 = rest(_n7);
          var asym = _s12 === 1 ? f.asym : -f.asym * 0.3;
          bone(_n7).position.set(_r3.x, _r3.y + f.brow * 6e-3 + f.inner * 18e-4 + asym * 5e-3, _r3.z);
          bone(_n7).rotation.z = -_s12 * f.inner * 0.3;
        }
        for (var _i151 = 0, _arr64 = ["eyeL", "eyeR"]; _i151 < _arr64.length; _i151++) {
          var _n8 = _arr64[_i151];
          bone(_n8).rotation.set(f.lookY * 0.5, f.lookX * 0.6 + this.pose.neckTurn * -0.15, 0);
        }
      }
    }, {
      key: "reachFor",
      value: function reachFor(item) {
        var _this5 = this;
        var onTheWay = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
        var key = onTheWay ? "".concat(item, ":way") : item;
        var known = this.reach.get(key);
        if (known) return known;
        var to = TO_MOUTH[item];
        var m = onTheWay ? __spreadProps(__spreadValues({}, to), {
          offset: to.offset.clone().add(_KyndAvatar.WAY),
          axis: to.axis ? new THREE12.Vector3(0, 1, -0.25).normalize() : void 0
        }) : to;
        var prop = this.props.get(item);
        var saved = __spreadValues({}, this.pose);
        var p = this.pose;
        Object.assign(p, basePose(), {
          spine: m.spine,
          neck: m.neck
        });
        handLayer(p, "eat", item, 0, 0);
        var mouth = this.rest[BI.mouthL].clone().add(this.rest[BI.mouthR]).multiplyScalar(0.5).add(m.offset);
        var state = {
          posture: "sit",
          tucked: false,
          lieHeight: 0
        };
        var tip = new THREE12.Vector3(),
          goal = new THREE12.Vector3(),
          up = new THREE12.Vector3(),
          want = new THREE12.Vector3(),
          q = new THREE12.Quaternion();
        var LIMITS = [[-2.6, 0.2], [-0.8, 0.8], [-0.9, 0.5], [-2.6, -0.1], [-1.7, 1.7], [-0.7, 0.7]];
        var angle = function angle(v) {
          if (!m.axis) return 0;
          up.set(0, 1, 0).applyQuaternion(prop.getWorldQuaternion(q));
          want.copy(m.axis).applyQuaternion(_this5.head.getWorldQuaternion(q));
          return (1 - up.dot(want)) * 0.06 + (v.length ? 0 : 0);
        };
        var miss = function miss() {
          return prop.localToWorld(tip.copy(m.at)).distanceTo(_this5.head.localToWorld(goal.copy(mouth)));
        };
        var err = function err(v) {
          var _v2 = _slicedToArray(v, 6);
          p.shRx = _v2[0];
          p.shRy = _v2[1];
          p.shRz = _v2[2];
          p.elR = _v2[3];
          p.twistR = _v2[4];
          p.wristR = _v2[5];
          _this5.apply(state);
          prop.updateWorldMatrix(true, false);
          _this5.head.updateWorldMatrix(true, false);
          return miss() + angle(v);
        };
        var best = [-1.25, 0, -0.15, -2, p.twistR, p.wristR];
        var e0 = err(best);
        for (var _i152 = 0, _arr65 = [0.4, 0.2, 0.1, 0.05, 0.025, 0.012, 6e-3]; _i152 < _arr65.length; _i152++) {
          var step = _arr65[_i152];
          for (var improved = true, guard = 0; improved && guard < 40; guard++) {
            improved = false;
            for (var i = 0; i < (m.axis ? 6 : 4); i++) {
              for (var _i153 = 0, _arr66 = [-1, 1]; _i153 < _arr66.length; _i153++) {
                var d = _arr66[_i153];
                var c = best.slice();
                c[i] = Math.max(LIMITS[i][0], Math.min(LIMITS[i][1], c[i] + d * step));
                var e = err(c);
                if (e < e0 - 1e-6) {
                  e0 = e;
                  best = c;
                  improved = true;
                }
              }
            }
          }
        }
        err(best);
        var off = miss();
        Object.assign(this.pose, saved);
        this.apply(state);
        var r = {
          shRx: best[0],
          shRy: best[1],
          shRz: best[2],
          elR: best[3],
          twistR: best[4],
          wristR: best[5],
          miss: off
        };
        this.reach.set(key, r);
        return r;
      }
    }, {
      key: "solveTo",
      value: function solveTo(set, end, target, init, limits) {
        var _this6 = this;
        var w = new THREE12.Vector3();
        var err = function err(v) {
          set(v);
          _this6.root.updateMatrixWorld(true);
          return _this6.root.worldToLocal(end.getWorldPosition(w)).distanceTo(target);
        };
        var best = init.slice(),
          e0 = err(best);
        for (var _i154 = 0, _arr67 = [0.3, 0.15, 0.08, 0.04, 0.02, 0.01]; _i154 < _arr67.length; _i154++) {
          var step = _arr67[_i154];
          for (var improved = true, guard = 0; improved && guard < 30; guard++) {
            improved = false;
            for (var i = 0; i < best.length; i++) for (var _i155 = 0, _arr68 = [-1, 1]; _i155 < _arr68.length; _i155++) {
              var d = _arr68[_i155];
              var c = best.slice();
              c[i] = Math.max(limits[i][0], Math.min(limits[i][1], c[i] + d * step));
              var e = err(c);
              if (e < e0 - 1e-6) {
                e0 = e;
                best = c;
                improved = true;
              }
            }
          }
        }
        set(best);
        return best;
      }
    }, {
      key: "solveDriving",
      value: function solveDriving(gripL, gripR, centre, axis, footL, footR) {
        var _this7 = this;
        var recline = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : -0.12;
        var b = this.bones;
        var spine = recline;
        this.body.rotation.set(0, 0, 0);
        this.spine.rotation.set(spine, 0, 0);
        this.neck.rotation.set(-spine * 0.6, 0, 0);
        this.head.rotation.set(-spine * 0.3, 0, 0);
        var legLim = [[-2.2, 0.3], [-0.5, 0.5], [0, 2.4]];
        var legs = [];
        var _loop24 = function _loop24() {
          var _arr69$_i = _slicedToArray(_arr69[_i156], 6),
            hip = _arr69$_i[0],
            knee = _arr69$_i[1],
            kneeMid = _arr69$_i[2],
            an = _arr69$_i[3],
            foot = _arr69$_i[4],
            s = _arr69$_i[5];
          var v = _this7.solveTo(function (x) {
            hip.rotation.set(x[0], 0, s * x[1]);
            knee.rotation.set(x[2], 0, 0);
            kneeMid.rotation.set(x[2] * 0.5, 0, 0);
          }, an, foot, [-1.4, 0, 1.2], legLim);
          legs.push.apply(legs, _toConsumableArray(v));
        };
        for (var _i156 = 0, _arr69 = [[this.hipL, this.kneeL, b[BI.kneeMidL], b[BI.anL], footL, 1], [this.hipR, this.kneeR, b[BI.kneeMidR], b[BI.anR], footR, -1]]; _i156 < _arr69.length; _i156++) {
          _loop24();
        }
        var armLim = [[-2.6, 0.4], [-1.2, 1.2], [-1, 1], [-2.6, 0]];
        var arms = [];
        var q = new THREE12.Quaternion();
        for (var _i157 = 0, _arr70 = [-0.55, 0, 0.55]; _i157 < _arr70.length; _i157++) {
          var lock = _arr70[_i157];
          q.setFromAxisAngle(axis, lock);
          var gl = gripL.clone().sub(centre).applyQuaternion(q).add(centre),
            gr = gripR.clone().sub(centre).applyQuaternion(q).add(centre);
          var row = [];
          var _loop25 = function _loop25() {
            var _arr71$_i = _slicedToArray(_arr71[_i158], 6),
              sh = _arr71$_i[0],
              el = _arr71$_i[1],
              elMid = _arr71$_i[2],
              wr = _arr71$_i[3],
              g3 = _arr71$_i[4],
              s = _arr71$_i[5];
            var prev = arms.length ? arms[arms.length - 1].slice(s === 1 ? 0 : 4, s === 1 ? 4 : 8) : [-1.1, 0, s * 0.15, -0.9];
            var v = _this7.solveTo(function (x) {
              sh.rotation.set(x[0], x[1], x[2]);
              el.rotation.set(x[3], 0, 0);
              elMid.rotation.set(x[3] * 0.5, 0, 0);
            }, wr, g3, prev, armLim);
            row.push.apply(row, _toConsumableArray(v));
          };
          for (var _i158 = 0, _arr71 = [[this.shL, this.elL, b[BI.elMidL], b[BI.wrL], gl, 1], [this.shR, this.elR, b[BI.elMidR], b[BI.wrR], gr, -1]]; _i158 < _arr71.length; _i158++) {
            _loop25();
          }
          arms.push(row);
        }
        this.driveSol = {
          arms: arms,
          legs: legs,
          spine: spine
        };
      }
    }, {
      key: "applyDriving",
      value: function applyDriving(steer) {
        var d = this.driveSol;
        if (!d) return false;
        var b = this.bones;
        var k = Math.max(-1, Math.min(1, steer));
        var a0 = k < 0 ? d.arms[0] : d.arms[2],
          a1 = d.arms[1],
          t = Math.abs(k);
        var A = a1.map(function (v, i) {
          return v + (a0[i] - v) * t;
        });
        this.body.rotation.set(0, 0, 0);
        this.pelvis.position.y = PELVIS_Y;
        this.spine.rotation.set(d.spine, 0, 0);
        this.shL.rotation.set(A[0], A[1], A[2]);
        this.elL.rotation.set(A[3], 0, 0);
        b[BI.elMidL].rotation.set(A[3] * 0.5, 0, 0);
        this.shR.rotation.set(A[4], A[5], A[6]);
        this.elR.rotation.set(A[7], 0, 0);
        b[BI.elMidR].rotation.set(A[7] * 0.5, 0, 0);
        var L = d.legs;
        this.hipL.rotation.set(L[0], 0, L[1]);
        this.kneeL.rotation.set(L[2], 0, 0);
        b[BI.kneeMidL].rotation.set(L[2] * 0.5, 0, 0);
        this.hipR.rotation.set(L[3], 0, -L[4]);
        this.kneeR.rotation.set(L[5], 0, 0);
        b[BI.kneeMidR].rotation.set(L[5] * 0.5, 0, 0);
        b[BI.anL].rotation.set(-(L[0] + L[2]), 0, 0);
        b[BI.anR].rotation.set(-(L[3] + L[5]), 0, 0);
        for (var _i159 = 0, _arr72 = ["skFL", "skFR", "skKL", "skKR"]; _i159 < _arr72.length; _i159++) {
          var n = _arr72[_i159];
          b[BI[n]].rotation.set(0, 0, 0);
        }
        b[BI.skFL].rotation.x = L[0] * 0.8;
        b[BI.skFR].rotation.x = L[3] * 0.8;
        return true;
      }
    }, {
      key: "seatDrop",
      value: function seatDrop() {
        this.root.updateMatrixWorld(true);
        var hip = this.pelvis.getWorldPosition(new THREE12.Vector3()).y - this.root.getWorldPosition(new THREE12.Vector3()).y;
        return hip * SEAT_UNDER_HIP;
      }
    }, {
      key: "apply",
      value: function apply(state) {
        var _this8 = this;
        var p = this.pose;
        this.pelvis.position.y = p.pelvisY;
        this.spine.rotation.set(p.spine, p.spineTwist, 0);
        this.neck.rotation.set(p.neck * 0.6, p.neckTurn * 0.5, 0);
        this.head.rotation.set(p.neck * 0.4, p.neckTurn * 0.5, 0);
        this.shL.rotation.set(p.shLx, p.shLy, p.shLz);
        this.shR.rotation.set(p.shRx, p.shRy, -p.shRz);
        this.elL.rotation.set(p.elL, -p.twistL * 0.7, 0);
        this.elR.rotation.set(p.elR, p.twistR * 0.7, 0);
        this.hipL.rotation.set(p.hipL, 0, p.hipLz);
        this.hipR.rotation.set(p.hipR, 0, -p.hipRz);
        this.kneeL.rotation.x = p.kneeL;
        var b0 = this.bones;
        b0[BI.elMidL].rotation.set(p.elL * 0.5, -p.twistL * 0.35, 0);
        b0[BI.elMidR].rotation.set(p.elR * 0.5, p.twistR * 0.35, 0);
        b0[BI.kneeMidL].rotation.x = p.kneeL * 0.5;
        b0[BI.kneeMidR].rotation.x = p.kneeR * 0.5;
        this.kneeR.rotation.x = p.kneeR;
        for (var _i160 = 0, _arr73 = [[BI.anL, p.hipL, p.kneeL, p.ankleL], [BI.anR, p.hipR, p.kneeR, p.ankleR]]; _i160 < _arr73.length; _i160++) {
          var _arr73$_i = _slicedToArray(_arr73[_i160], 4),
            an = _arr73$_i[0],
            hip = _arr73$_i[1],
            knee = _arr73$_i[2],
            extra = _arr73$_i[3];
          var level = -(hip + knee);
          var kneelK = state.posture === "kneel" ? 1 : 0;
          var lieK = p.lie;
          var a = (level + extra) * (1 - kneelK) + 1.35 * kneelK;
          this.bones[an].rotation.x = a * (1 - lieK) + 0.5 * lieK;
        }
        var t = this.handClock;
        var _loop26 = function _loop26() {
          var _arr74$_i = _slicedToArray(_arr74[_i161], 4),
            s = _arr74$_i[0],
            g3 = _arr74$_i[1],
            wr = _arr74$_i[2],
            tw = _arr74$_i[3];
          var L2 = s === 1 ? "L" : "R";
          var bn = function bn(n) {
            return _this8.bones[BI["".concat(n).concat(L2)]];
          };
          bn("wr").rotation.set(0, tw * 0.3, -s * wr);
          var open = Math.max(0, -g3);
          for (var i = 0; i < 4; i++) {
            var k = "imrp"[i];
            var stir = 0.035 * Math.sin(t * (0.5 + i * 0.13) + _this8.seed * (i + 1.7) + s);
            var gi = g3 * CASCADE[i] + stir + (g3 > 0 ? 0.04 * i : 0);
            var base = bn("f".concat(k)),
              mid = bn("f".concat(k, "2"));
            base.rotation.set(-(1.5 - i) * open * 0.16, 0, -s * gi * 0.95);
            mid.rotation.z = -s * Math.max(-0.12, gi) * 1.2;
          }
          bn("th").rotation.set(Math.max(0, g3) * 0.5 - open * 0.25, 0, -s * g3 * 0.3);
          bn("th2").rotation.z = -s * Math.max(0, g3) * 0.55;
        };
        for (var _i161 = 0, _arr74 = [[1, p.gripL, p.wristL, -p.twistL], [-1, p.gripR, p.wristR, p.twistR]]; _i161 < _arr74.length; _i161++) {
          _loop26();
        }
        var b = this.bones;
        var sq = this.squash();
        b[BI.skFL].rotation.set(p.hipL, 0, p.hipLz);
        b[BI.skFR].rotation.set(p.hipR, 0, -p.hipRz);
        b[BI.skKL].rotation.x = p.kneeL;
        b[BI.skKR].rotation.x = p.kneeR;
        b[BI.skBL].rotation.x = p.hipL > 0 ? p.hipL : p.hipL * 0.25;
        b[BI.skBR].rotation.x = p.hipR > 0 ? p.hipR : p.hipR * 0.25;
        b[BI.skBL].scale.y = sq;
        b[BI.skBR].scale.y = sq;
        var flexL = Math.max(0, Math.min(1, (-p.hipL - 0.5) / 1));
        var flexR = Math.max(0, Math.min(1, (-p.hipR - 0.5) / 1));
        var L = p.lie;
        var flat = 1 - 0.45 * L,
          narrow = 1 - 0.3 * L;
        b[BI.skFL].scale.z = (1 - 0.55 * flexL) * flat;
        b[BI.skFR].scale.z = (1 - 0.55 * flexR) * flat;
        b[BI.skBL].scale.z = flat;
        b[BI.skBR].scale.z = flat;
        var seated = Math.max(flexL, flexR) * (1 - L);
        for (var _i162 = 0, _arr75 = [BI.skFL, BI.skFR, BI.skBL, BI.skBR]; _i162 < _arr75.length; _i162++) {
          var i = _arr75[_i162];
          b[i].scale.x = narrow * (1 - 0.32 * seated);
        }
        b[BI.skKL].rotation.x = p.kneeL * (1 - 0.15 * seated);
        b[BI.skKR].rotation.x = p.kneeR * (1 - 0.15 * seated);
        b[BI.skFL].scale.y = 1;
        b[BI.skFR].scale.y = 1;
        var gone = state.tucked ? 1e-3 : 1;
        this.hipL.scale.setScalar(gone);
        this.hipR.scale.setScalar(gone);
        if (state.tucked) for (var _i163 = 0, _arr76 = [BI.skFL, BI.skFR, BI.skBL, BI.skBR]; _i163 < _arr76.length; _i163++) {
          var _i164 = _arr76[_i163];
          b[_i164].scale.setScalar(gone);
        }
        this.body.rotation.set(-Math.PI / 2 * L, 0, 0);
        this.body.position.set(0, (state.lieHeight / this.root.scale.y + 0.1) * L, 0.88 * L);
      }
    }]);
  }();
  __publicField(_KyndAvatar, "_v", new THREE12.Vector3());
  __publicField(_KyndAvatar, "WAY", new THREE12.Vector3(0, -0.13, 0.17));
  var _KyndAvatar2 = _KyndAvatar;
  function censorMesh(skin) {
    var mat2 = new THREE12.ShaderMaterial({
      uniforms: {
        uSkin: {
          value: new THREE12.Color(skin)
        },
        uTime: {
          value: 0
        }
      },
      transparent: true,
      depthWrite: false,
      vertexShader: "\n      varying vec2 vUv;\n      void main() {\n        vUv = uv;\n        vec4 centre = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);\n        vec2 size = vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));\n        centre.xy += position.xy * size;\n        centre.z += 0.32;\n        gl_Position = projectionMatrix * centre;\n      }",
      fragmentShader: "\n      uniform vec3 uSkin;\n      uniform float uTime;\n      varying vec2 vUv;\n      float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\n      void main() {\n        vec2 cell = floor(vUv * vec2(7.0, 9.0));\n        float t = floor(uTime * 6.0);\n        float n = h(cell + t * 0.37);\n        vec2 d = (vUv - 0.5) * vec2(1.0, 1.15);\n        float edge = 1.0 - smoothstep(0.36, 0.5, length(d) + (h(cell + 3.0) - 0.5) * 0.08);\n        vec3 c = uSkin * (0.78 + 0.34 * n);\n        c = mix(c, vec3(0.92, 0.9, 0.86), 0.12 * h(cell * 1.7 + t));\n        gl_FragColor = vec4(c, edge * 0.97);\n      }"
    });
    return new THREE12.Mesh(new THREE12.PlaneGeometry(0.46, 0.5), mat2);
  }
  var SKIN = ["#f4d2b8", "#f0c7a4", "#e8b996", "#e0a882", "#d9a07a", "#c98e68", "#c48a64", "#b07550", "#9a6a4a", "#8a5a3c", "#6e452c", "#5a3824", "#4a2e1e"];
  var SKIN_W = [3, 5, 6, 6, 5, 5, 4, 4, 4, 4, 4, 3, 2];
  var HAIR_DARK = ["#16110e", "#1f1a17", "#2a1a14", "#3a2418", "#4a2c1a"];
  var HAIR_ANY = ["#16110e", "#1f1a17", "#2a1a14", "#4a2c1a", "#6b3a1e", "#8a6a3a", "#a8552b", "#d8b25a", "#e6cf8a", "#5a5048"];
  var TEES = ["#f2f2ee", "#1c1c1e", "#8a8f96", "#2b3d66", "#7a1f2a", "#3f6e5a", "#c46a2e", "#e8d26a", "#5a6b8c", "#6a3a7a", "#d98c9a", "#3a5a3a", "#b8b0a0", "#2f5a5a"];
  var DENIM = ["#2a3d63", "#34507e", "#1f2a40", "#4a6690", "#232327", "#5d7aa6"];
  var SHORTS = ["#2a3d63", "#c2b28c", "#5a5f66", "#3a4a3a", "#1c1c1e", "#8a7a5a"];
  var HOODIES = ["#2a2a2e", "#5a5f66", "#7a1f2a", "#1f3a66", "#3a5a3a", "#c9c3b6", "#6a3a7a", "#c46a2e"];
  var SNEAKERS = ["#f0f0ec", "#f0f0ec", "#1c1c1e", "#8a8f96", "#2b3d66", "#c03030"];
  var SKIRTS = ["#1c1c1e", "#2b3d66", "#8a7a5a", "#7a1f2a", "#c2b28c", "#3f6e5a", "#5a5f66"];
  var WORKSHIRT = ["#6b84a8", "#8aa0bc", "#b8a27a", "#7a6a4a", "#3a4a5a", "#8a3a2a"];
  var WORKPANTS = ["#2a3d63", "#6b5a40", "#4a4a44", "#34507e"];
  var BOOTS = ["#7a5230", "#5a3a22", "#8a6a42", "#3a2a1c"];
  var SHIRTS = ["#f4f4f0", "#dfe8f2", "#c8d8ec", "#f0e8f0", "#e8e4d8", "#c4c8cc"];
  var SLACKS = ["#2a2c30", "#3a3e46", "#1f2433", "#5a5650", "#6b6458"];
  var TIES = ["#7a1f2a", "#1f3a66", "#2b2b2f", "#5a2a6a", "#3a5a3a", "#8a6a2a"];
  var DRESS = ["#1a1412", "#3a2418", "#1c1c1e"];
  var SCRUBS = ["#2f6f8a", "#1f3a66", "#4a8ab0", "#6a2436", "#3a7a6a", "#6a6f76"];
  var CAPS = ["#1c1c1e", "#7a1f2a", "#1f3a66", "#c9c3b6", "#3a5a3a", "#c46a2e", "#8a8f96"];
  var _PD_NAVY = "#1b2540";
  var MALE_HAIR2 = ["short", "cropped", "fade", "buzz", "curly_top", "undercut", "short", "curly", "fade", "man_bun", "shaved", "wavy"];
  var FEMALE_HAIR2 = ["long", "ponytail", "bob", "shoulder", "bun", "wavy", "curly", "long", "half_up", "pixie", "high_pony", "braid"];
  var MALE_TEXTURED = ["fade", "buzz", "twists", "locs", "cornrows", "afro", "curly_top", "fade"];
  var FEMALE_TEXTURED = ["box_braids", "afro", "locs", "twists", "bun", "high_pony", "cornrows", "pixie", "curly"];
  var POLICE_F_HAIR = ["bun", "ponytail", "bun", "braid", "high_pony"];
  var POLICE_M_HAIR = ["cropped", "fade", "buzz", "short", "fade"];
  function _modernLook(seed, sex) {
    var role = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "casual";
    var r = new _Rng(seed * 7919 + 13);
    var look = _randomAppearance(new _Rng(seed), sex);
    look.skin = SKIN[r.weighted(SKIN_W)];
    var dark = SKIN.indexOf(look.skin) >= 8;
    look.hair = dark ? r.pick(HAIR_DARK) : r.pick(HAIR_ANY);
    var textured = dark && r.next() < 0.7;
    look.hairStyle = role === "police" ? sex === "male" ? r.pick(POLICE_M_HAIR) : r.pick(POLICE_F_HAIR) : sex === "male" ? r.pick(textured ? MALE_TEXTURED : MALE_HAIR2) : r.pick(textured ? FEMALE_TEXTURED : FEMALE_HAIR2);
    if (look.hairStyle === "box_braids" && r.next() < 0.3) look.hair = r.pick(["#4a2c1a", "#6b3a1e", "#8a6a3a"]);
    if (sex === "male") {
      var b = r.next();
      look.beardStyle = role === "police" || role === "business" ? b < 0.2 ? "moustache" : b < 0.35 ? "stubble" : "none" : b < 0.22 ? "short" : b < 0.32 ? "full" : b < 0.42 ? "moustache" : b < 0.62 ? "stubble" : "none";
      look.beard = look.beardStyle !== "none" && look.beardStyle !== "stubble";
    } else {
      look.beardStyle = "none";
      look.beard = false;
    }
    look.cloak = null;
    look.scar = false;
    look.headwear = "none";
    var outfit = "tee_jeans";
    switch (role) {
      case "police":
        outfit = "police";
        look.tunic = _PD_NAVY;
        look.legs = _PD_NAVY;
        look.trim = "#141414";
        look.accent = "#141414";
        break;
      case "medical":
        outfit = "scrubs";
        look.tunic = r.pick(SCRUBS);
        look.legs = look.tunic;
        look.trim = r.pick(SNEAKERS);
        look.accent = look.tunic;
        break;
      case "business":
        outfit = sex === "female" && r.next() < 0.45 ? "business_skirt" : "business";
        look.tunic = r.pick(SHIRTS);
        look.legs = r.pick(SLACKS);
        look.trim = r.pick(DRESS);
        look.accent = r.pick(TIES);
        break;
      case "work":
        outfit = r.next() < 0.45 ? "hivis" : "work_shirt";
        look.tunic = outfit === "hivis" ? r.pick(["#5a5f66", "#2a2a2e", "#f2f2ee", "#1f3a66"]) : r.pick(WORKSHIRT);
        look.legs = r.pick(WORKPANTS);
        look.trim = r.pick(BOOTS);
        look.accent = r.pick(CAPS);
        if (r.next() < 0.35) look.headwear = "ball_cap";
        break;
      default:
        {
          var roll = r.next();
          if (sex === "female" && roll < 0.22) outfit = "top_skirt";else if (roll < 0.5) outfit = "tee_jeans";else if (roll < 0.72) outfit = "tee_shorts";else outfit = "hoodie";
          look.tunic = r.pick(TEES);
          look.legs = outfit === "tee_shorts" ? r.pick(SHORTS) : outfit === "top_skirt" ? r.pick(SKIRTS) : r.pick(DENIM);
          look.trim = r.pick(SNEAKERS);
          look.accent = outfit === "hoodie" ? r.pick(HOODIES) : r.pick(CAPS);
          if (sex === "male" ? r.next() < 0.28 : r.next() < 0.08) look.headwear = "ball_cap";
        }
    }
    look.outfit = outfit;
    return look;
  }
  var CM = THREE13.__kyndCM;
  function _withKit(fn) {
    var was = CM.on;
    CM.on = true;
    try {
      return fn();
    } finally {
      CM.on = was;
    }
  }
  function _makeAvatar(look, stage) {
    var full = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
    return _withKit(function () {
      setSkipFull(!full);
      try {
        return new _KyndAvatar2(look, stage);
      } finally {
        setSkipFull(false);
      }
    });
  }
  function _warmup() {
    _withKit(function () {
      kyndMaterials();
      skinMaterial({
        age: 0.3,
        stubble: 0,
        freckles: false,
        scar: false
      });
    });
  }
  return __toCommonJS(index_exports);
}();
